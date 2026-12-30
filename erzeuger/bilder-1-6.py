"""Bilder für Modul 1.6 (Die Bienen-AG): Bienen und ihre Kundschaft, Titelbilder, Szenen und Zeichnungen für die Spiele.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-1-6.py              alles
                               python3 erzeuger/bilder-1-6.py i16-3 emsi   nur diese Bilder

Ergebnis:
  bilder/informatik/i16.svg, i16-1.svg …   Titelbilder der Kacheln
  bilder/bienen/*.svg                      Figuren, Szenen und Zeichnungen

Die kleinen Zeichnungen zu Excel (Mauszeiger, Symbole, Programmfenster) macht bilder-1-6-excel.py, die Diagramme bau-1-6.py.
Die Bausteine kommen aus bilder-1-9.py und den Dateien, die dort geladen werden. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Jede Figur steht mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab. Eine Biene ist etwa 145 hoch.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-1-9.py dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu16 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder19", Path(__file__).with_name("bilder-1-9.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu16
nur = _dazu16
ORDNER = Path("bilder/bienen")
TITEL, TEILE = {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=150, h=170: merke(TEILE, name, b, h)

BIENE, BRAUN, FLAUM, FLUEGEL = "#ffc62e", "#4b2f1e", "#fff0c4", "#d9f2fd"
HONIG, HONIG_D, HONIG_H, WABE, WACHS = "#f7a81b", "#cf7d0c", "#ffd15c", "#ffe3a0", "#fff4cf"


# ================= Bienen =================
BARM = {  # Wege der Arme für die rechte Seite: Pfad, Hand, vor dem Körper?
    "ab": ("M25 -61C42 -55 44 -41 36 -29", (35, -26), 0),
    "hoch": ("M25 -62C46 -64 52 -86 48 -104", (47, -108), 0),
    "huefte": ("M25 -60C50 -58 48 -36 31 -35", (29, -35), 1),
    "vorn": ("M25 -58C42 -48 32 -36 15 -41", (12, -42), 1),
    "zeigt": ("M25 -60C42 -56 54 -62 64 -70", (67, -72), 0),
    "haelt": ("M25 -58C40 -46 52 -50 54 -62", (54, -66), 0),
    "gruss": ("M25 -61C50 -62 52 -100 34 -112", (31, -114), 1),
    "kinn": ("M25 -58C48 -52 40 -74 20 -78", (17, -79), 1),
}


def fluegelpaar(b=1, w=0, farbe=FLUEGEL):
    """Zwei Paar Flügel hinter dem Körper"""
    o = ""
    for s in (-1, 1):
        o += Gr(
            f"scale({s} 1) translate(20 -66)",
            Gr(
                f"rotate({62 + w})",
                ell(0, -34 * b, 14 * b, 34 * b, farbe, 4) + L(f"M0 {-10 * b}V{-50 * b}", 2, "#9fcfe4"),
            )
            + Gr(f"rotate({96 + w})", ell(0, -24 * b, 11 * b, 25 * b, farbe, 4)),
        )
    return o


def fuehler(d=12, hoch_=22, weg_=12, farbe=BRAUN, y=-122):
    b = ""
    for s in (-1, 1):
        b += L(f"M{s * d * 0.7:.1f} {y}Q{s * d:.1f} {y - hoch_ * 0.8:.1f} {s * (d + weg_)} {y - hoch_}", 4.4, farbe)
        b += ci(s * (d + weg_), y - hoch_, 5.4, farbe, 0)
    return b


def mund16(art, y=-86, b=11):
    return {
        "froh": L(f"M{-b} {y - 3}Q0 {y + 8} {b} {y - 3}", 3.6),
        "offen": P(f"M{-b} {y - 4}Q0 {y + 14} {b} {y - 4}Z", "#8c1f14", 3.4),
        "ernst": L(f"M{-b * 0.8:.1f} {y + 1}H{b * 0.8:.1f}", 3.6),
        "traurig": L(f"M{-b * 0.9:.1f} {y + 4}Q0 {y - 6} {b * 0.9:.1f} {y + 4}", 3.6),
        "schief": L(f"M{-b * 0.8:.1f} {y + 2}Q2 {y + 4} {b} {y - 4}", 3.6),
        "ruft": ell(0, y + 3, b * 0.75, b * 0.95, "#8c1f14", 3.6),
        "zz": L(f"M{-b * 0.5:.1f} {y}q{b * 0.25:.1f} 3 {b * 0.5:.1f} 0t{b * 0.5:.1f} 0", 3.4),
    }[art]


def arme16(arme, haelt, farbe=BRAUN, tab_=None, hand="#fff"):
    """[hinter dem Kopf, davor]"""
    aus = ["", ""]
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if a == "":
            continue
        d, (hx, hy), da = (tab_ or BARM)[a]
        t = glied(d, 5, farbe, 4) + (Gr(f"translate({hx} {hy})", z) if z else "") + ci(hx, hy, 7, hand, 3.6)
        aus[da] += Gr("scale(-1 1)", t) if s < 0 else t
    return aus


def beine16(farbe=BRAUN, d=14, schuh=BRAUN):
    return "".join(L(f"M{s * d} -16V-5", 6.5, farbe) + ell(s * (d + 3), -3, 9, 5, schuh, 3) for s in (-1, 1))


def streifen(b, h, farbe=BRAUN, wo=((0.68, 12), (0.4, 12), (0.13, 11))):
    return "".join(
        L(f"M{-b - 8} {-h * t + 2:.1f}Q0 {-h * t + 13:.1f} {b + 8} {-h * t + 2:.1f}", d, farbe) for t, d in wo
    )


def biene(
    x,
    y,
    k=1,
    arme=("ab", "ab"),
    mund="froh",
    blick=(0, 1),
    haelt=("", ""),
    kopf="",
    vorn="",
    hinten="",
    zu=False,
    spiegel=False,
    braue=0,
    farbe=BIENE,
    b=31,
    h=72,
    wangen=True,
    flug=False,
    lid=0,
):
    """Eine Arbeiterin. kopf: was sie auf dem Kopf trägt, vorn: was sie am Bauch trägt, flug: ohne Beine"""
    a = arme16(arme, haelt)
    o = fluegelpaar() + hinten + ("" if flug else beine16()) + innen(b, h, rumpf(b, h, farbe, 0) + streifen(b, h))
    o += a[0]
    o += P(
        "M-25 -68Q-30 -62 -22 -61Q-18 -54 -10 -59Q0 -52 10 -59Q18 -54 22 -61Q30 -62 25 -68Q0 -80 -25 -68Z", FLAUM, 3.6
    )
    o += fuehler()
    o += ell(0, -98, 34, 29, farbe, 5)
    if wangen:
        o += "".join(ell(s * 23, -86, 6, 4, "#ff9b6b", 0) for s in (-1, 1))
    o += augen_(-101, 13.5, 12.5, blick, zu=(zu, zu))
    if lid:
        o += "".join(
            f'<clipPath id="lid{s}{lid}"><rect x="{s * 13.5 - 14}" y="-116" width="28" height="{lid}"/></clipPath><g clip-path="url(#lid{s}{lid})">{ci(s * 13.5, -101, 12.5, farbe, 4)}</g>'
            + L(f"M{s * 13.5 - 12} {-116 + lid}H{s * 13.5 + 12}", 3.6)
            for s in (-1, 1)
        )
    if braue:
        o += L(f"M-22 {-117 - braue}L-7 {-117 + braue * 0.3:.1f}M22 {-117 - braue}L7 {-117 + braue * 0.3:.1f}", 3.6)
    o += mund16(mund) + vorn + kopf + a[1]
    return an(x, y, k, o, spiegel)


def bleistift(w=30, farbe="#ff8a3c", k=1):
    b = r(-4.5, -26, 9, 34, farbe, 1, 3) + P("M-4.5 8H4.5L0 18Z", "#ffe6c4", 3) + r(-4.500, -31, 9, 7, "#f28ba8", 2, 3)
    return Gr(f"rotate({w}) scale({k})", b)


def emsi(x, y, k=1, stift=True, **o):
    """Emsi, die fleißigste Arbeiterin: Bleistift hinter dem Fühler, Haarschleife in Schulrot"""
    kopf = o.pop("kopf", "")
    s = Gr("translate(27 -121) scale(.8)", bleistift(62)) if stift else ""
    return biene(x, y, k, kopf=s + kopf, **o)


def krone16(y=-124, k=1, w=0):
    b = P("M-21 0L-25 -23L-11 -12L0 -29L11 -12L25 -23L21 0Q0 6 -21 0Z", GELB, 4.4)
    b += ci(-25, -24, 3.4, R_, 2.6) + ci(0, -30, 3.8, R_, 2.6) + ci(25, -24, 3.4, R_, 2.6)
    return Gr(f"translate(0 {y}) rotate({w}) scale({k})", b)


KARM = {  # Arme der Königin, die Schultern sitzen höher
    "ab": ("M28 -84C46 -78 48 -62 40 -48", (39, -45), 0),
    "hoch": ("M28 -86C50 -88 56 -110 52 -128", (51, -132), 0),
    "huefte": ("M28 -84C54 -82 52 -58 34 -56", (32, -56), 1),
    "vorn": ("M28 -82C46 -70 36 -58 18 -63", (15, -64), 1),
    "zeigt": ("M28 -84C46 -80 58 -86 68 -94", (71, -96), 0),
    "haelt": ("M28 -82C44 -70 56 -74 58 -86", (58, -90), 0),
    "stirn": ("M28 -84C58 -84 56 -128 34 -137", (30, -138), 1),
}


def honigunde(
    x,
    y,
    k=1,
    arme=("ab", "ab"),
    mund="froh",
    blick=(0, 1),
    haelt=("", ""),
    vorn="",
    spiegel=False,
    brille=True,
    braue=0,
    zu=False,
    krone_an=True,
):
    """Königin Honigunde: länger als die anderen, Krone, Brille, Umhang mit Pelzkragen"""
    b, h, F = 33, 98, "#f5b32a"
    a = arme16(arme, haelt, tab_=KARM)
    o = fluegelpaar(0.9, 6).replace("translate(20 -66)", "translate(20 -90)")
    o += P("M-30 -88C-52 -60 -52 -26 -46 -4Q0 8 46 -4C52 -26 52 -60 30 -88Z", R_, 4.6)
    o += beine16() + innen(b, h, rumpf(b, h, F, 0) + streifen(b, h, wo=((0.62, 11), (0.42, 11), (0.22, 11), (0.04, 9))))
    o += a[0]
    o += P(
        "M-31 -92Q-40 -84 -31 -79Q-26 -70 -16 -76Q-8 -67 0 -74Q8 -67 16 -76Q26 -70 31 -79Q40 -84 31 -92Q0 -106 -31 -92Z",
        "#fff",
        4,
    )
    o += "".join(P(f"M{u} {v}q3 3 0 7q-3 -4 0 -7Z", S, 0) for u, v in ((-24, -86), (-10, -82), (4, -83), (18, -84)))
    kopf = fuehler(y=-122) + ell(0, -98, 34, 29, F, 5)
    kopf += "".join(ell(s * 23, -85, 6, 4, "#ff8f7a", 0) for s in (-1, 1))
    kopf += augen_(-100, 14, 12, blick, zu=(zu, zu))
    if not zu:
        kopf += "".join(L(f"M{s * 25} -108l{s * 6} -5M{s * 21} -112l{s * 4} -6", 3) for s in (-1, 1))
    if brille:
        kopf += "".join(ci(s * 14, -99, 15.5, "none", 3.4, R_) for s in (-1, 1)) + L("M-2 -101Q0 -104 2 -101", 3.4, R_)
    if braue:
        kopf += L(f"M-24 {-119 - braue}L-8 {-118 + braue * 0.3:.1f}M24 {-119 - braue}L8 {-118 + braue * 0.3:.1f}", 3.6)
    kopf += mund16(mund, -83, 9)
    if krone_an:
        kopf += krone16(-121)
    return an(x, y, k, o + Gr("translate(0 -24)", kopf) + vorn + a[1], spiegel)


DARM = {  # Arme von Dirk, er ist breiter
    "ab": ("M34 -58C52 -52 54 -38 45 -25", (44, -22), 0),
    "hoch": ("M34 -60C58 -62 64 -86 58 -106", (57, -110), 0),
    "huefte": ("M34 -58C62 -54 58 -32 40 -31", (38, -31), 1),
    "vorn": ("M34 -56C54 -44 42 -30 22 -37", (19, -38), 1),
    "zeigt": ("M34 -58C52 -54 64 -60 74 -68", (77, -70), 0),
    "haelt": ("M34 -56C52 -42 64 -48 64 -62", (64, -66), 0),
    "kopf": ("M34 -58C66 -58 66 -96 42 -112", (39, -114), 1),
}


def dirk(
    x,
    y,
    k=1,
    arme=("ab", "ab"),
    mund="schief",
    blick=(0, 2),
    haelt=("", ""),
    vorn="",
    kopf="",
    spiegel=False,
    zu=False,
    muede=True,
    musik=True,
    hinten="",
):
    """Drohne Dirk: breit, riesige Augen (die haben Drohnen wirklich), Kapuzenpulli, Kopfhörer"""
    b, h, F, P_ = 41, 76, "#f2b13a", B_
    a = arme16(arme, haelt, tab_=DARM, farbe=P_)
    o = (
        fluegelpaar(1.02, 4)
        + hinten
        + beine16(d=18)
        + innen(b, h, rumpf(b, h, F, 0) + streifen(b, h, wo=((0.18, 11),)))
    )
    # Pullover mit Tasche
    o += f'<clipPath id="pulli"><rect x="-60" y="-80" width="120" height="55"/></clipPath><g clip-path="url(#pulli)">{rumpf(b, h, P_)}</g>'
    o += L("M-39 -25Q0 -13 39 -25", 5) + P("M-17 -40H17L22 -24Q0 -19 -22 -24Z", "#2f93bb", 3.4)
    o += a[0]
    o += P("M-33 -72Q-40 -60 -24 -56Q0 -46 24 -56Q40 -60 33 -72Q0 -84 -33 -72Z", "#2f93bb", 4)
    o += L("M-9 -52V-42M9 -52V-42", 3.4, "#fff")
    o += fuehler(10, 17, 13) + ell(0, -97, 38, 30, F, 5)
    if musik:
        o += L("M-38 -100C-40 -140 40 -140 38 -100", 6)
        o += "".join(r(s * 40 - 7, -112, 14, 25, R_, 6, 4) for s in (-1, 1))
    q, d = 17, 16.5
    o += augen_(-101, d, q, blick, zu=(zu, zu))
    if muede and not zu:
        o += "".join(
            f'<clipPath id="dlid{s}"><rect x="{s * d - 20}" y="-124" width="40" height="17"/></clipPath><g clip-path="url(#dlid{s})">{ci(s * d, -101, q, F, 4)}</g>'
            + L(f"M{s * d - 16} -107H{s * d + 16}", 3.8)
            for s in (-1, 1)
        )
    o += mund16(mund, -78, 10) + L("M-16 -72h.1M-9 -70h.1M10 -70h.1M17 -73h.1", 2.6, "#8a5a1c") + vorn + kopf + a[1]
    return an(x, y, k, o, spiegel)


def helga(x, y, k=1, arme=("ab", "ab"), mund="froh", blick=(0, 1), haelt=("", ""), kopf="", spiegel=False, zu=False):
    """Hummel Helga: rund, flauschig, Wollschal und warme Stiefel"""
    b, h, F = 44, 82, "#3b2a24"
    a = arme16(arme, haelt, tab_=DARM)
    o = fluegelpaar(0.86, 2) + beine16(d=18, schuh="#8a5a33")
    z = rumpf(b, h, F, 0) + L("M-54 -52Q0 -40 54 -52", 17, "#ffb21f") + P("M-60 -18Q0 -4 60 -18V6H-60Z", "#fff", 0)
    o += innen(b, h, z)
    o += L("M-43 -40l-6 -3M-44 -28l-7 0M43 -40l6 -3M44 -28l7 0M-38 -56l-6 -4M38 -56l6 -4M-34 -14l-6 4M34 -14l6 4", 3.8)
    o += a[0] + fuehler(12, 16, 12) + ell(0, -100, 36, 30, F, 5)
    o += L("M-24 -124l-4 -6M-12 -128l-2 -7M12 -128l2 -7M24 -124l4 -6M0 -130v-6", 3.8)
    o += P(
        "M0 -112C-10 -122 -31 -118 -29 -100C-28 -84 -14 -76 0 -76C14 -76 28 -84 29 -100C31 -118 10 -122 0 -112Z",
        "#ffb21f",
        3.4,
    )
    o += augen_(-101, 13.5, 11.5, blick, zu=(zu, zu)) + "".join(ell(s * 21, -87, 5, 3.4, "#ff7f5a", 0) for s in (-1, 1))
    o += mund16(mund, -85, 9)
    o += (
        P("M-31 -76Q0 -62 31 -76L33 -65Q0 -50 -33 -65Z", G, 4)
        + P("M12 -60L30 -57L27 -30L13 -32Z", G, 4)
        + L("M15 -31l-1 6M20 -30v6M25 -30l1 6", 3)
    )
    return an(x, y, k, o + kopf + a[1], spiegel)


def wilma(
    x,
    y,
    k=1,
    arme=("ab", "huefte"),
    mund="schief",
    blick=(0, 1),
    haelt=("", ""),
    spiegel=False,
    brille=True,
    megafon=False,
):
    """Wespe Wilma: schmale Taille, Zackenstreifen, Sonnenbrille, rotes Halstuch"""
    F = "#ffe23b"
    a = arme16(arme, haelt)
    o = fluegelpaar(0.96, -8, "#eef7fb") + beine16(d=10)
    # Hinterleib
    p = "M0 -58C14 -56 27 -42 26 -28C25 -14 12 -5 0 -5C-12 -5 -25 -14 -26 -28C-27 -42 -14 -56 0 -58Z"
    z = "".join(
        P(
            f"M-34 {v}L-22 {v + 8}L-11 {v}L0 {v + 9}L11 {v}L22 {v + 8}L34 {v}V{v + 9}L22 {v + 16}L11 {v + 8}L0 {v + 17}L-11 {v + 8}L-22 {v + 16}L-34 {v + 9}Z",
            S,
            0,
        )
        for v in (-50, -30)
    )
    o += f'<clipPath id="wespe">{P(p, S, 0)}</clipPath>{P(p, F, 0)}<g clip-path="url(#wespe)">{z}</g>{P(p, "none", 5)}'
    o += P("M-22 -78Q-18 -58 0 -56Q18 -58 22 -78Z", S, 4) + a[0]
    o += P("M-20 -76Q0 -64 20 -76L15 -64L4 -60L10 -48L0 -54L-10 -48L-4 -60L-15 -64Z", "#e8483b", 3.6)
    o += fuehler(10, 26, 9, S, -120)
    o += P("M0 -126C24 -128 37 -114 34 -98C31 -84 14 -74 0 -74C-14 -74 -31 -84 -34 -98C-37 -114 -24 -128 0 -126Z", F, 5)
    o += P("M-12 -124L0 -112L12 -124Z", S, 0)
    if brille:
        o += P("M-31 -108H-3Q-3 -88 -17 -88T-31 -108ZM31 -108H3Q3 -88 17 -88T31 -108Z", S, 3.4) + L("M-31 -107H31", 4.6)
        o += L("M-24 -103l5 8M10 -103l5 8", 2.8, "#8ea4b0")
    else:
        o += augen_(-101, 13.5, 11, blick) + L("M-24 -117L-8 -112M24 -117L8 -112", 3.8)
    o += mund16(mund, -81, 8)
    return an(x, y, k, o + a[1], spiegel)


BAER_ARM = {
    "ab": ("M48 -92C72 -80 74 -54 62 -38", (60, -34), 0),
    "hoch": ("M48 -96C80 -98 88 -128 80 -152", (79, -156), 0),
    "vorn": ("M48 -88C76 -70 60 -50 34 -58", (30, -59), 1),
    "haelt": ("M48 -88C70 -66 84 -72 84 -92", (84, -97), 0),
    "bauch": ("M48 -90C80 -78 66 -46 36 -48", (32, -48), 1),
    "zeigt": ("M48 -92C70 -86 84 -92 96 -102", (100, -104), 0),
    "mund": ("M48 -90C74 -88 62 -118 26 -118", (22, -118), 1),
}


def bruno(
    x, y, k=1, arme=("ab", "ab"), mund="froh", blick=(0, 1), haelt=("", ""), latz=True, spiegel=False, zu=False, kopf=""
):
    """Bär Bruno, der beste Kunde. Mit Serviette"""
    F, H, D = "#a86a38", "#e9c08f", "#7d4a22"
    aus = ["", ""]
    for s, a_, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        d, (hx, hy), da = BAER_ARM[a_]
        t = glied(d, 19, F, 9) + (Gr(f"translate({hx} {hy})", z) if z else "") + ci(hx, hy, 13, F, 4.4)
        aus[da] += Gr("scale(-1 1)", t) if s < 0 else t
    o = "".join(ell(s * 27, -6, 21, 11, F, 4.8) for s in (-1, 1))
    o += rumpf(58, 122, F) + bauch(58, 122, H, 0.66) + aus[0]
    o += "".join(ci(s * 34, -170, 14, F, 4.8) + ci(s * 34, -170, 6.5, H, 0) for s in (-1, 1))
    o += ell(0, -144, 47, 39, F, 5)
    o += augen_(-153, 17, 10.5, blick, zu=(zu, zu)) + ell(0, -128, 22, 16, H, 4) + ell(0, -136, 9, 6, S, 0)
    o += {
        "froh": L("M0 -131V-126M-10 -126Q-5 -120 0 -126Q5 -120 10 -126", 3.4),
        "offen": P("M-11 -128Q0 -108 11 -128Z", "#8c1f14", 3.4) + L("M0 -131V-128", 3.4),
        "traurig": L("M0 -131V-127M-9 -119Q0 -127 9 -119", 3.4),
        "leckt": L("M0 -131V-126M-10 -126Q0 -119 10 -126", 3.4) + P("M3 -122Q8 -110 14 -119L11 -125Z", "#f28b8b", 3),
    }[mund]
    if latz:
        o += P("M-30 -110Q0 -98 30 -110L22 -66Q0 -54 -22 -66Z", "#fff", 4)
        o += "".join(
            r(-15 + i * 12, -95 + j * 12, 6.5, 6.5, "#e8483b", 1, 0)
            for i in range(3)
            for j in range(3)
            if (i + j) % 2 == 0
        )
        o += P("M-30 -110Q0 -98 30 -110L22 -66Q0 -54 -22 -66Z", "none", 4)
    return an(x, y, k, o + kopf + aus[1], spiegel)


def larve(x, y, k=1, mund="offen", blick=(0, 1), spiegel=False, zu=False):
    """Bienenlarve: ein dickes, weißes Würmchen"""
    o = P(
        "M-34 -8C-48 -30 -40 -62 -10 -70C18 -78 40 -58 36 -34C34 -12 14 -2 -6 -2C-18 -2 -28 -4 -34 -8Z", "#fffaf0", 4.6
    )
    o += L("M-36 -30Q-26 -26 -22 -14M-26 -8Q-14 -12 -10 -4M4 -3Q4 -14 14 -16M24 -14Q22 -24 34 -28", 3, "#d9cdb4")
    o += (
        augen_(-46, 11.5, 9.5, blick, zu=(zu, zu))
        + ell(-20, -34, 4, 3, "#ffb39a", 0)
        + ell(20, -34, 4, 3, "#ffb39a", 0)
    )
    return an(x, y, k, o + mund16(mund, -32, 7), spiegel)


# ================= Sachen im Bienenstock =================
def sechseck(x, y, q, farbe="#fff", w=4, s=S):
    """Wabenzelle mit der Spitze nach oben, q ist der Radius"""
    p = "L".join(f"{x + q * math.sin(i * math.pi / 3):.1f} {y - q * math.cos(i * math.pi / 3):.1f}" for i in range(6))
    return P(f"M{p}Z", farbe, w, s)


_nr = [0]


def zelle(x, y, q, voll=1.0, w=4, farbe=HONIG, leer=WACHS):
    """Wabenzelle mit Honig bis zur Höhe voll (0 bis 1)"""
    _nr[0] += 1
    n = f"ze{_nr[0]}"
    o = y + q - 2 * q * voll
    b = f'<clipPath id="{n}">{sechseck(x, y, q, S, 0)}</clipPath>{sechseck(x, y, q, leer, 0)}'
    if voll > 0:
        b += f'<g clip-path="url(#{n})">' + P(
            f"M{x - q - 2} {o:.1f}q{q / 2:.1f} {-q * 0.16:.1f} {q:.1f} 0t{q + 4:.1f} 0V{y + q + 3}H{x - q - 2}Z",
            farbe,
            0,
        )
        b += (
            P(
                f"M{x - q * 0.62:.1f} {y - q * 0.2:.1f}q{q * 0.1:.1f} {-q * 0.3:.1f} {q * 0.42:.1f} {-q * 0.42:.1f}",
                "none",
                max(2.4, q * 0.12),
                "#fff6dc",
            )
            if voll > 0.8
            else ""
        )
        b += "</g>"
    return b + sechseck(x, y, q, "none", w)


def tapete(farbe="#ffdf94", linie="#f6c65a", b=390, h=251, q=26, x0=0, y0=0):
    """Wabenmuster als Hintergrund"""
    o = f'<rect x="-4" y="-4" width="{b + 8}" height="{h + 8}" fill="{farbe}"/>'
    dx, dy = q * math.sqrt(3), q * 1.5
    for j in range(-1, int(h / dy) + 2):
        for i in range(-1, int(b / dx) + 2):
            o += sechseck(x0 + i * dx + (dx / 2 if j % 2 else 0), y0 + j * dy, q, "none", 4, linie)
    return o


def stock(farbe="#ffdf94", linie="#f6c65a", y=212, boden_="#c98a45", b=390, h=251):
    """Im Bienenstock: Wabenwand und Holzboden"""
    return (
        tapete(farbe, linie, b, h)
        + f'<rect x="-4" y="{y}" width="{b + 8}" height="{h - y + 8}" fill="{boden_}"/>'
        + L(f"M-4 {y}H{b + 4}", 4.6)
    )


def glas(x, y, k=1, voll=1.0, etikett="HONIG", farbe=HONIG, g=9.6, w=0, deckel=GELB):
    """Honigglas, (x, y) ist die Mitte unten. Etwa 46 breit und 58 hoch"""
    _nr[0] += 1
    n = f"gl{_nr[0]}"
    p = "M-17 -44C-24 -40 -24 -34 -24 -28V-8Q-24 0 -16 0H16Q24 0 24 -8V-28C24 -34 24 -40 17 -44Z"
    o = -2 - 40 * voll
    b = f'<clipPath id="{n}">{P(p, S, 0)}</clipPath>{P(p, "#eef9fd", 0)}'
    b += (
        f'<g clip-path="url(#{n})"><rect x="-26" y="{o:.1f}" width="52" height="{-o + 2:.1f}" fill="{farbe}"/>'
        + L("M-18 -30V-12", 4, "#fff")
        + "</g>"
    )
    b += P(p, "none", 4.4) + r(-19, -55, 38, 11, deckel, 3, 4)
    if etikett:
        b += r(-19, -31, 38, 19, "#fff", 2, 3) + txt(0, -31 + 9.5 + g * 0.36, etikett, g)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def tropfen(x, y, k=1, farbe=HONIG, w=3.6):
    return Gr(f"translate({x} {y}) scale({k})", P("M0 -14Q12 2 9 9A10 10 0 0 1 -9 9Q-12 2 0 -14Z", farbe, w))


def blume(x, y, q=16, farbe="#fff", mitte=GELB, n=7, stiel=0, w=3.4, dreh=0):
    b = ""
    if stiel:
        b += L(f"M0 0Q4 {stiel / 2} 0 {stiel}", 8) + L(f"M0 0Q4 {stiel / 2} 0 {stiel}", 3.4, LAUB)
        b += P(f"M1 {stiel * 0.62:.0f}q14 -14 22 -4q-10 12 -22 4Z", LAUB, 3)
    b += "".join(
        Gr(f"rotate({dreh + i * 360 / n:.1f})", ell(0, -q * 0.72, q * 0.36, q * 0.52, farbe, w)) for i in range(n)
    )
    return Gr(f"translate({x} {y})", b + ci(0, 0, round(q * 0.42, 1), mitte, w))


def klee(x, y, q=13, stiel=40, farbe="#f3a6c8"):
    b = L(f"M0 0V{stiel}", 7) + L(f"M0 0V{stiel}", 3, LAUB)
    b += "".join(ci(s * q * 0.62, stiel * 0.72, q * 0.55, LAUB, 3) for s in (-1, 1))
    b += "".join(
        Gr(f"rotate({w})", ell(0, -q * 0.7, q * 0.24, q * 0.6, farbe, 2.8)) for w in (-100, -66, -33, 0, 33, 66, 100)
    )
    return Gr(f"translate({x} {y})", b)


def gras(x, y, b=20, farbe="#6fae45"):
    return P(f"M{x - b / 2} {y}q2 -14 -3 -20q9 6 9 14q0 -14 5 -20q1 10 1 20q4 -10 11 -13q-6 8 -4 19Z", farbe, 3)


def wiese16(himmel_="#cfeefc", gruen="#a9d977", y=196, sonne=True, huegel="#c4e39a"):
    b = f'<rect x="-4" y="-4" width="398" height="259" fill="{himmel_}"/>'
    if sonne:
        b += ci(342, 62, 24, GELB, 4.4)
    b += P(f"M-6 {y}Q70 {y - 40} 170 {y - 10}T396 {y - 26}V260H-6Z", huegel, 0)
    return b + P(f"M-6 {y + 4}Q100 {y - 8} 200 {y + 2}T396 {y - 4}V260H-6Z", gruen, 4.4)


def beute(x, y, k=1, farbe="#4fc0f5", n=2):
    """Bienenkasten aus Holz (so ein Kasten heißt wirklich Beute). n: Zahl der Zargen"""
    b = L("M-34 0V-10M34 0V-10", 8)
    for i in range(n):
        b += r(-46, -46 - i * 38, 92, 38, farbe, 2, 4.6) + r(-14, -34 - i * 38, 28, 8, "#fff", 4, 3)
    b += r(-30, -17, 60, 8, S, 2, 0) + P("M-38 -8H38L44 -2H-44Z", "#d9a05b", 3.6)
    h = 8 + n * 38
    return an(x, y, k, b + r(-53, -h - 12, 106, 13, "#c3ccd3", 2, 4.6))


def besen(x, y, k=1, w=0):
    b = L("M0 -8V-96", 10) + L("M0 -8V-96", 4.6, "#c98a4b") + P("M-20 22Q-20 -4 -7 -14H7Q20 -4 20 22Z", GELB, 4)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b + L("M-9 20V2M0 21V0M9 20V2M-15 -3H15", 3))


def eimer16(x, y, k=1, farbe="#4fc0f5", schaum=True):
    b = L("M-20 -34Q0 -58 20 -34", 4) + P("M-23 -34H23L17 0H-17Z", farbe, 4.4)
    if schaum:
        b += ci(-12, -36, 9, "#fff", 3.4) + ci(2, -40, 11, "#fff", 3.4) + ci(15, -35, 8, "#fff", 3.4)
    return an(x, y, k, b)


def flasche(x, y, k=1, w=0):
    b = (
        r(-10, -26, 20, 30, "#fff8e6", 5, 3.6)
        + r(-10, -10, 20, 14, "#ffe7a8", 4, 0)
        + r(-10, -26, 20, 30, "none", 5, 3.6)
    )
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        b + r(-8, -33, 16, 8, R_, 2, 3.4) + P("M-4 -33Q-5 -43 0 -43T4 -33Z", "#f3c08a", 3),
    )


def kapphut(farbe=B_, y=-120):
    """Dienstmütze der Wache"""
    b = P("M-32 0Q-36 -22 0 -24Q36 -22 32 0Q0 -10 -32 0Z", farbe, 4.4) + P(
        "M-30 -1Q0 -11 30 -1Q26 12 0 12T-30 -1Z", S, 0
    )
    return Gr(f"translate(0 {y})", b + sechseck(0, -13, 6, GELB, 2.8))


def fliegerbrille(y=-101):
    b = L("M-36 -4Q0 -14 36 -4", 7) + L("M-36 -4Q0 -14 36 -4", 2.6, "#8a5a33")
    b += "".join(ci(s * 13.5, 0, 15, "none", 4.6, "#8a5a33") + ci(s * 13.5, 0, 17.6, "none", 2.6) for s in (-1, 1))
    return Gr(f"translate(0 {y})", b)


def hoeschen():
    """Pollenhöschen: dicke gelbe Kugeln an den Hinterbeinen"""
    return "".join(
        ci(s * 30, -14, 11, "#ffb01f", 4)
        + L(f"M{s * 34 - 4} -20h.1M{s * 30 - 1} -14h.1M{s * 26 + 1} -9h.1M{s * 34 - 2} -11h.1", 2.8, "#c9780d")
        for s in (-1, 1)
    )


def putzbiene(x, y, k=1, spiegel=False):
    tuch = P("M-31 -112Q0 -140 31 -112Q0 -121 -31 -112Z", "#fff", 4) + P("M28 -113l13 -7v13Z", "#fff", 3.6)
    b = Gr("translate(-50 -34) rotate(8)", besen(0, 12, 0.78))
    return an(x, y, k, b + biene(0, 0, 1, ("haelt", "huefte"), "froh", kopf=tuch), spiegel)


def ammenbiene(x, y, k=1, spiegel=False):
    haube = P("M-24 -122Q-30 -142 0 -144Q30 -142 24 -122Q0 -130 -24 -122Z", "#fff", 4) + herz(0, -134, 0.36, R_, 0)
    return an(
        x,
        y,
        k,
        larve(50, -2, 0.62, "offen", (-3, -2))
        + biene(0, 0, 1, ("huefte", "haelt"), "froh", (2, 2), ("", flasche(4, -8, 0.8, 70)), kopf=haube),
        spiegel,
    )


def baubiene(x, y, k=1, spiegel=False):
    h = Gr(
        "translate(0 -117)",
        P("M-31 0Q-31 -27 0 -27T31 0Z", ORANGE, 4.4)
        + r(-37, -3, 74, 8, ORANGE, 4, 4)
        + L("M-10 -25V-4M10 -25V-4", 3.4),
    )
    b = biene(0, 0, 1, ("huefte", "hoch"), "froh", haelt=("", zelle(0, -14, 17, 0, 3.8)), kopf=h)
    return an(x, y, k, b, spiegel)


def wachbiene(x, y, k=1, spiegel=False, arme=("huefte", "hoch"), schild_=True, mund="ernst"):
    z = (
        Gr("translate(0 -24)", sechseck(0, 0, 19, R_, 4) + r(-11, -4, 22, 8, "#fff", 1, 0) + L("M0 19V34", 6))
        if schild_
        else ""
    )
    return an(x, y, k, biene(0, 0, 1, arme, mund, haelt=("", z), kopf=kapphut(), braue=3), spiegel)


def sammelbiene(x, y, k=1, spiegel=False, arme=("huefte", "hoch"), mund="offen", flug=False, haelt=("", "")):
    return an(
        x,
        y,
        k,
        biene(0, 0, 1, arme, mund, haelt=haelt, hinten="", vorn=hoeschen(), kopf=fliegerbrille(), flug=flug),
        spiegel,
    )


def netz16(x, y, bw, bh, sp, ze, f=None, t=None, kopf=True, g=15, w=2.6):
    """Tabellenblatt. f: Farben je (Spalte, Zeile), t: Texte je (Spalte, Zeile), auch als (Text, Farbe)"""
    f, t, o = f or {}, t or {}, ""
    if kopf:
        a, h = bw * 0.5, bh * 0.8
        o += r(x, y, a, h, "#cfd7dc", 0, w)
        o += "".join(
            r(x + a + i * bw, y, bw, h, "#cfd7dc", 0, w)
            + txt(x + a + (i + 0.5) * bw, y + h / 2 + g * 0.32, chr(65 + i), g * 0.88)
            for i in range(sp)
        )
        o += "".join(
            r(x, y + h + j * bh, a, bh, "#cfd7dc", 0, w)
            + txt(x + a / 2, y + h + (j + 0.5) * bh + g * 0.32, str(j + 1), g * 0.88)
            for j in range(ze)
        )
        x, y = x + a, y + h
    for j in range(ze):
        for i in range(sp):
            o += r(x + i * bw, y + j * bh, bw, bh, f.get((i, j), "#fff"), 0, w)
            if (i, j) in t:
                v = t[i, j] if isinstance(t[i, j], tuple) else (t[i, j], S)
                o += txt(round(x + (i + 0.5) * bw, 1), round(y + (j + 0.5) * bh + g * 0.36, 1), v[0], g, v[1])
    return o


def griff(x, y, q=6):
    """Das Ausfüllkästchen"""
    return r(x - q, y - q, 2 * q, 2 * q, G, 1, 3, "#fff")


def tafel_16(x, y, b, h, Z, g=15):
    """Kleine Tafel mit zwei Spalten"""
    o = r(x, y, b, h, "#fff", 5, 4.6)
    d = h / len(Z)
    for i, (l_, z) in enumerate(Z):
        o += (L(f"M{x} {y + i * d:.1f}H{x + b}", 2.6, "#b8c4cb") if i else "") + txt(
            x + 7, round(y + (i + 0.5) * d - 2, 1), l_, g * 0.84, "#5d6b73", anchor=0
        )
        o += txt(x + 7, round(y + (i + 0.5) * d + g * 0.86, 1), z, g, S, anchor=0)
    return o + r(x, y, b, h, "none", 5, 4.6)


def zettel(x, y, t="", w=0, farbe="#fff3a0", b=44, h=40, g=13):
    o = P(f"M{-b / 2} {-h / 2}H{b / 2}V{h / 2 - 9}L{b / 2 - 9} {h / 2}H{-b / 2}Z", farbe, 3.4)
    for i, z in enumerate(t.split("|")):
        o += txt(0, round(-h / 2 + g * 1.15 + i * g * 1.1, 1), z, g)
    return Gr(f"translate({x} {y}) rotate({w})", o)


def muenchen16(y=176, farbe="#9fc3da"):
    """Türme von München als Schatten am Horizont"""
    t = (
        L(f"M250 {y}V{y - 74}", 5, farbe)
        + ell(250, y - 52, 9, 6, farbe, 0)
        + r(243, y - 48, 14, 8, farbe, 2, 0)
        + L(f"M250 {y - 74}V{y - 90}", 2.4, farbe)
    )
    for x in (96, 118):
        t += r(x - 7, y - 50, 14, 50, farbe, 0, 0) + P(
            f"M{x - 7} {y - 50}Q{x - 9} {y - 64} {x} {y - 67}Q{x + 9} {y - 64} {x + 7} {y - 50}Z", farbe, 0
        )
    t += r(108, y - 28, 60, 28, farbe, 0, 0) + P(f"M106 {y - 28}L116 {y - 42}H158L170 {y - 28}Z", farbe, 0)
    t += (
        r(182, y - 26, 26, 26, farbe, 0, 0)
        + r(212, y - 38, 24, 38, farbe, 0, 0)
        + r(270, y - 30, 34, 30, farbe, 0, 0)
        + r(50, y - 24, 34, 24, farbe, 0, 0)
    )
    return t + r(308, y - 20, 40, 20, farbe, 0, 0)


# ================= Titelbilder =================
@titel("i16")
def _():
    b = stock()
    for i, (x, y, v) in enumerate(
        ((52, 62, 1), (104, 62, 1), (156, 62, 0.7), (208, 62, 0.35), (260, 62, 0), (78, 107, 1), (312, 62, 0))
    ):
        b += zelle(x, y, 28, v)
    return (
        b
        + honigunde(238, 232, 0.98, ("huefte", "zeigt"), "offen")
        + emsi(118, 232, 0.94, arme=("ab", "hoch"))
        + glas(330, 236, 1.15, etikett="AG", g=15)
        + glas(40, 238, 0.9)
    )


@titel("i16-1")
def _():
    b = stock("#ffe6a8", "#f8cf6e")
    for x, y, z, w, f in (
        (48, 54, "Honig|12 kg", -8, "#fff3a0"), (112, 36, "Bruno|zahlt?", 6, "#d9f2fd"), (330, 44, "34 Glas", 9, "#ffd3dc"), (272, 34, "Miete|Dach", -5, "#fff3a0"),
        (352, 104, "Dirk|krank", -7, "#d9f2fd"), (40, 116, "2 000|Eier", 7, "#ffd3dc"), (96, 98, "???", -10, "#fff3a0"), (290, 96, "wichtig!", 8, "#e3f6cf"),
    ):  # fmt: skip
        b += zettel(x, y, z, w, f, 58, 44, 14)
    b += honigunde(196, 226, 1.12, ("stirn", "stirn"), "traurig", braue=-3)
    b += zettel(196, 156, "SOS", -6, "#fff3a0", 40, 32, 15) + zettel(238, 178, "7,50", 14, "#d9f2fd", 40, 30, 13)
    return (
        b
        + emsi(64, 238, 0.72, arme=("ab", "zeigt"), mund="offen")
        + zettel(300, 226, "Glas 7|fehlt", 12, "#fff3a0", 58, 40)
        + zettel(352, 232, "Zucker", -14, "#ffd3dc", 54, 34)
    )


@titel("i16-2")
def _():
    b = W("#cfeefc") + f'<rect y="206" width="390" height="50" fill="#c98a45"/>' + L("M0 206H390", 4.4)
    f = {(i, 1): "#e3f0dc" for i in range(3)}
    b += netz16(
        166,
        40,
        68,
        32,
        3,
        5,
        f,
        {
            (0, 1): "Was?",
            (1, 1): "Zahl",
            (2, 1): "dabei",
            (0, 2): "Schleier",
            (1, 2): "6",
            (0, 3): "Besen",
            (1, 3): "1",
            (0, 4): "Eimer",
            (1, 4): "2",
        },
        kopf=False,
        g=16,
    )
    b += r(166, 40, 204, 32, "#ffd15c", 0, 3) + txt(268, 63, "Packliste", 21)
    b += r(162, 36, 212, 168, "none", 5, 5.4) + funkel(350, 56, 12) + funkel(352, 188, 10) + funkel(184, 56, 9)
    return b + putzbiene(74, 234, 1.04) + eimer16(196, 240, 0.86)


@titel("i16-3")
def _():
    b = W("#ffe9c7") + f'<rect y="212" width="390" height="44" fill="#d9a05b"/>' + L("M0 212H390", 4.4)
    z = random.Random(4)
    F_ = ["#ff9a9a", "#8ed6f8", "#ffe14d", "#b9e38c", "#cdbcf3", "#ffc078"]
    b += r(28, 34, 236, 166, "#fff", 6, 5) + r(28, 34, 236, 26, B_, 6, 5) + txt(146, 53, "Mein Stundenplan", 17, "#fff")
    for i, t in enumerate(("Mo", "Di", "Mi", "Do", "Fr")):
        b += txt(75 + i * 42, 77, t, 14)
    for j in range(5):
        b += txt(41, 100 + j * 23, ("1", "2", "3", "", "4")[j], 14)
        b += (
            r(54, 84 + 69, 210, 23, "#e9edf0", 0, 2.6) + txt(159, 170, "Pause", 14)
            if j == 3
            else "".join(r(54 + i * 42, 84 + j * 23, 42, 23, z.choice(F_), 0, 2.6) for i in range(5))
        )
    return (
        b
        + honigunde(322, 236, 1.08, ("zeigt", "huefte"), "offen", (-3, 1), (bleistift(-70, "#ff8a3c", 1.1), ""))
        + r(28, 34, 236, 166, "none", 6, 5)
    )


@titel("i16-4")
def _():
    b = wiese16(y=204, sonne=False) + ci(48, 48, 24, GELB, 4.4)
    for i, t in enumerate(("Mo", "Di", "Mi", "Do", "Fr")):
        b += r(262, 30 + i * 36, 92, 36, "#fff" if i else "#e3f0dc", 0, 4 if i else 5) + txt(
            308, 55 + i * 36, t, 21, S if i == 0 else "#7a8a92"
        )
    b += r(262, 30, 92, 36, "none", 0, 5.6, G) + L("M354 212Q330 236 250 222Q196 210 158 176", 4) + griff(354, 210, 9)
    # Liegestuhl
    b += (
        L("M66 236L170 160M92 236L60 150", 11)
        + L("M66 236L170 160M92 236L60 150", 5, "#c98a4b")
        + P("M58 152L88 226Q120 228 166 164L160 158Q118 200 100 196L70 146Z", R_, 4.4)
    )
    b += Gr("translate(116 206) rotate(-34)", dirk(0, 0, 0.98, ("kopf", "haelt"), "zz", zu=True, muede=False))
    return (
        b
        + r(16, 196, 34, 38, "#c98a4b", 3, 4)
        + Gr("translate(33 196)", P("M-9 -24H9L6 0H-6Z", "#ffd873", 3.4) + L("M4 -24L12 -38", 3.4, R_))
    )


@titel("i16-5")
def _():
    b = wiese16(y=206)
    b += r(30, 30, 236, 128, "#fff", 4, 5) + r(30, 30, 236, 24, G, 4, 5) + txt(148, 48, "Blühkalender", 17, "#fff")
    M_ = ("F", "M", "A", "M", "J", "J", "A", "S", "O")
    for i, m_ in enumerate(M_):
        b += txt(100 + i * 18.6, 70, m_, 12.5)
    D_ = (
        ("Krokus", "#a98be0", 0, 1),
        ("Apfel", "#f7b5cb", 2, 3),
        ("Linde", "#d5dc58", 4, 5),
        ("Klee", "#f3a6c8", 4, 7),
        ("Efeu", "#8fc46a", 7, 8),
    )
    for j, (t, f, a, e) in enumerate(D_):
        y = 77 + j * 16
        b += (
            txt(36, y + 12, t, 12.5, S, anchor=0)
            + L(f"M34 {y}H262", 1.8, "#cfd7dc")
            + r(91 + a * 18.6, y + 2, (e - a + 1) * 18.6, 12, f, 1, 2.6)
        )
    b += L("M60 158V208M236 158V208", 8) + L("M60 158V208M236 158V208", 3.6, "#c98a4b")
    b += (
        blume(96, 188, 17, "#fff", stiel=44)
        + klee(136, 190, 14, 40)
        + blume(178, 186, 18, "#a98be0", stiel=46)
        + blume(214, 196, 13, "#ff9a9a", stiel=36)
        + gras(116, 238)
        + gras(200, 240)
    )
    return (
        b
        + emsi(334, 238, 0.98, arme=("zeigt", "huefte"), mund="offen", blick=(-3, 1))
        + blume(26, 206, 14, "#ffd3dc", stiel=30)
    )


@titel("i16-6")
def _():
    b = stock("#d8f3ea", "#b9e4d5", 206)
    b += r(16, 118, 250, 11, "#b9773f", 2, 4.4) + L("M40 129V146M240 129V146", 6)
    for i, (t, f, g_) in enumerate((("3,50 €", HONIG, 9.6), ("25 %", "#e8663c", 12.5), ("12.03.", "#ffd15c", 10))):
        b += glas(56 + i * 82, 116, 1.42, 1, t, f, g_)
    b += dirk(322, 234, 1.08, ("huefte", "kopf"), "ernst", (-2, 2))
    b += P("M92 238Q82 176 104 166H176Q198 176 188 238Z", "#fff", 5) + P(
        "M104 166Q110 152 122 158Q140 148 158 158Q172 152 176 166Z", "#fff", 4.4
    )
    b += txt(140, 196, "ZUCKER", 18, B_) + r(103, 203, 74, 26, "#fff3a0", 2, 3.4) + txt(140, 222, "03. Mai", 17, R_)
    return b + txt(226, 206, "?", 46, R_)


@titel("i16-7")
def _():
    b = stock("#ffd9e2", "#f9bccb", 214)
    b += (
        r(60, 176, 188, 14, "#9aa7b0", 5, 4.6)
        + P("M84 190H224L240 232H68Z", "#dfe4e8", 5)
        + r(104, 200, 100, 26, "#c9f0a8", 4, 4)
        + txt(154, 220, "250 mg", 19)
    )
    b += honigunde(154, 180, 0.98, ("ab", "ab"), "ernst", (0, 3))
    b += tafel_16(264, 26, 112, 116, (("Arbeiterin", "90 mg"), ("Drohne", "180 mg"), ("Königin", "250 mg")))
    return b + emsi(322, 242, 0.62, arme=("huefte", "gruss"), blick=(-3, -2))


@titel("i16-8")
def _():
    b = stock(y=206)
    b += bruno(92, 246, 1.02, ("ab", "zeigt"), "leckt", (3, 0))
    b += r(196, 166, 200, 90, "#b9773f", 0, 5) + r(188, 156, 210, 14, "#d9a05b", 3, 4.6)
    b += (
        r(178, 28, 150, 40, "#fff", 5, 5)
        + r(178, 28, 40, 40, G, 5, 5)
        + txt(198, 55, "fx", 22, "#fff")
        + txt(228, 56, "=B2*C2", 22, "#1b44c4", anchor=0)
    )
    b += "".join(glas(214 + i * 38, 156, 0.74) for i in range(3)) + "".join(
        glas(233 + i * 38, 113, 0.74) for i in range(2)
    )
    return (
        b
        + emsi(352, 172, 0.76, arme=("huefte", "ab"), blick=(-3, 1))
        + r(208, 184, 160, 42, "#c9f0a8", 4, 4.4)
        + txt(288, 212, "12 · 7 € = 84 €", 17)
    )


def rohr(d, w=11):
    """Leitung, in der Honig fließt"""
    return L(d, w + 8) + L(d, w, HONIG) + L(d, 2.6, "#ffe9b0")


@titel("i16-9")
def _():
    b = stock("#dff0f8", "#c0e0ee", 214)
    b += rohr("M86 88V116Q86 128 98 128H132M242 88V116Q242 128 230 128H196M164 150V186")
    b += r(38, 46, 96, 44, "#fff", 4, 5) + txt(86, 65, "Preis", 15, "#5d6b73") + txt(86, 83, "7 €", 18)
    b += r(194, 46, 96, 44, "#fff", 4, 5) + txt(242, 65, "Anzahl", 15, "#5d6b73") + txt(242, 83, "12", 18)
    b += ell(164, 128, 40, 24, GELB, 5) + txt(164, 135, "mal", 21)
    b += r(116, 184, 96, 44, "#c9f0a8", 4, 5) + txt(164, 203, "Kosten", 15, "#4a6b3a") + txt(164, 221, "84 €", 18)
    return b + baubiene(318, 238, 0.96) + tropfen(164, 170, 0.7)


@titel("i16-10")
def _():
    b = stock(y=214)
    W_ = (4, 6, 3, 5)
    for i, v in enumerate(W_):
        b += zelle(48 + i * 58, 66, 31, 1) + txt(48 + i * 58, 76, str(v), 29, "#5a3206")
    b += P("M22 104Q22 118 40 118H122Q135 118 135 130Q135 118 148 118H230Q248 118 248 104", "none", 5)
    b += r(46, 138, 178, 40, "#fff", 6, 5) + txt(135, 166, "=SUMME(…)", 24, "#1b44c4")
    b += glas(135, 240, 1.0, 1, "18", g=17)
    b += (
        emsi(324, 240, 1.06, arme=("hoch", "hoch"), mund="offen")
        + txt(326, 34, "Summ, summ,", 17, R_)
        + txt(326, 56, "SUMME!", 23, R_)
    )
    return b


@titel("i16-11")
def _():
    b = stock("#e8dcff", "#d4c1fb", 226, "#8a6bc4")
    b += r(30, 178, 104, 54, "#ffc078", 0, 5) + r(143, 158, 104, 74, "#fff", 0, 5) + r(256, 128, 104, 104, G, 0, 5)
    b += txt(82, 214, "MIN", 27) + txt(195, 206, "Mittel", 26) + txt(308, 190, "MAX", 30, "#fff")
    return (
        b
        + larve(82, 180, 0.92)
        + emsi(195, 160, 0.92, arme=("huefte", "hoch"))
        + bruno(308, 131, 0.56, ("hoch", "hoch"), "froh", latz=False)
    )


@titel("i16-12")
def _():
    b = stock("#fff0c2", "#fbdf94", 216)
    b += r(24, 34, 232, 186, "#fff", 6, 5) + "".join(L(f"M50 {72 + i * 34}H244", 2.2, "#cfd7dc") for i in range(4))
    for i, (h, t) in enumerate(((50, "Raps"), (86, "Linde"), (128, "Blüte"), (68, "Wald"))):
        b += r(60 + i * 46, 204 - h, 32, h, HONIG if i != 2 else ORANGE, 2, 4.4) + r(
            57 + i * 46, 198 - h, 38, 9, GELB, 2, 3.8
        )
    b += L("M50 52V204H246", 5)
    b += L("M62 128Q104 96 118 104T166 56T232 40", 4, R_, 'stroke-dasharray="3 9"')
    return b + emsi(318, 238, 1.1, arme=("zeigt", "huefte"), mund="offen", blick=(-3, -1))


@titel("i16-13")
def _():
    b = stock("#d8ecd0", "#bfe0b2", 212)
    b += P("M96 60Q170 24 244 60V214H96Z", R_, 5) + P("M112 72Q170 44 228 72V160H112Z", "#c9443c", 3.6)
    b += Gr(
        "translate(170 218)",
        dirk(
            0,
            0,
            1.12,
            ("hoch", "kopf"),
            "schief",
            (0, -1),
            (bleistift(-20), ""),
            musik=False,
            kopf=Gr("translate(14 2) rotate(14)", krone16(-124, 0.9)),
        ),
    )
    for x, y, t, w in ((52, 96, "=B4+C4", -9), (50, 152, "=D9/3", 8), (290, 66, "=SUME(…)", 7)):
        b += zettel(x, y, t, w, "#ffd3cc", 84, 32, 14)
    return b + wachbiene(324, 238, 1.02, arme=("vorn", "ab"), schild_=False) + lupe(292, 192, 0.86)


def pfeil16(x1, y1, x2, y2, farbe=R_, w=6, bogen=0):
    """Pfeil mit Bogen"""
    mx, my = (x1 + x2) / 2 + (y2 - y1) * bogen, (y1 + y2) / 2 - (x2 - x1) * bogen
    a = math.atan2(y2 - my, x2 - mx)
    k_ = "L".join(f"{x2 - 15 * math.cos(a + s):.1f} {y2 - 15 * math.sin(a + s):.1f}" for s in (0.5, -0.5))
    d = f"M{x1} {y1}Q{mx:.1f} {my:.1f} {x2 - 8 * math.cos(a):.1f} {y2 - 8 * math.sin(a):.1f}"
    return L(d, w + 5) + L(d, w, farbe) + P(f"M{x2} {y2}L{k_}Z", farbe, 3.6)


@titel("i16-14")
def _():
    b = stock("#ffe0c4", "#fbc69a", 226)
    f = {(2, j): "#fff0a3" for j in range(4)} | {(0, 1): "#cfe6f5", (1, 1): "#ffd3cc"}
    b += netz16(
        20, 40, 74, 42, 3, 4, f, {(2, 0): "=A1*B1", (2, 1): "=A2*B2", (2, 2): "=A3*B3", (2, 3): "?"}, False, 17, 3
    )
    b += pfeil16(180, 92, 132, 98, R_, 4.4, 0.3) + pfeil16(176, 120, 62, 112, B_, 4.4, -0.22) + griff(242, 208, 7)
    b += "".join(L(f"M{x} {y}q{s * 10} -8 0 -18t0 -18", 4, "#c9780d") for x, y, s in ((258, 196, -1), (384, 196, 1)))
    return b + emsi(320, 240, 1.02, arme=("hoch", "zeigt"), mund="offen")


@titel("i16-15")
def _():
    b = stock(y=210)
    b += r(-6, 176, 402, 12, "#d9a05b", 0, 4.4)
    b += glas(74, 178, 1.7, etikett="7 %", g=16) + Gr(
        "translate(170 178)",
        r(-20, -84, 40, 84, "#ffd15c", 3, 4.6)
        + L("M-10 -66V-20M10 -58V-14", 3, "#e0a63a")
        + L("M0 -84V-94", 4)
        + P("M0 -122Q14 -104 0 -92Q-14 -104 0 -122Z", ORANGE, 3.8)
        + r(-26, -52, 52, 26, "#fff", 2, 3.6)
        + txt(0, -32, "19 %", 18),
    )
    b += honigunde(286, 238, 1.06, ("zeigt", "haelt"), "offen", (-2, 1), ("", ""))
    b += (
        r(330, 100, 52, 62, "#fff", 3, 4)
        + txt(356, 120, "Steuer", 13)
        + "".join(L(f"M338 {130 + i * 10}H{372 - i * 6}", 3.4, "#9fb0ba") for i in range(3))
    )
    return b


@titel("i16-16")
def _():
    b = stock("#ffd6dd", "#fab4c2", 220)
    b += Gr("rotate(-3 150 116)", r(40, 64, 216, 98, "#fff", 6, 6) + txt(148, 132, "$B$1", 56, "#1b44c4"))
    for x, y, w in ((44, 74, -10), (250, 62, 12), (48, 164, 8), (252, 156, -8)):
        b += Gr(
            f"translate({x} {y}) rotate({w})",
            P("M-26 -11Q-14 -18 0 -12Q16 -18 26 -9Q22 2 26 11Q10 17 -2 11Q-16 17 -26 10Q-21 0 -26 -11Z", "#8a4a16", 4.2)
            + L("M-14 -5h12", 3, "#c98a4b"),
        )
    b += emsi(
        322,
        238,
        1.1,
        arme=("zeigt", "huefte"),
        blick=(-3, 0),
        haelt=(
            Gr("rotate(-60)", L("M0 6V-22", 9) + L("M0 6V-22", 4, "#c98a4b") + r(-10, -42, 20, 20, "#8a4a16", 2, 3.6)),
            "",
        ),
    )
    return (
        b
        + eimer16(206, 240, 1.02, "#c98a4b", False)
        + P("M185 205H227L225 212Q206 218 187 212Z", "#8a4a16", 3.6)
        + txt(206, 230, "Propolis", 10.5, "#fff")
    )


@titel("i16-17")
def _():
    b = (
        wiese16(y=190, sonne=False)
        + muenchen16(178, "#b5d6e6")
        + wimpelkette(-4, 40, 200, 34, 8, 16, 20)
        + wimpelkette(200, 34, 396, 44, 8, 16, 20)
    )
    b += r(150, 112, 9, 116, "#c98a4b", 0, 4) + r(330, 112, 9, 116, "#c98a4b", 0, 4)
    b += emsi(214, 208, 0.74, arme=("ab", "hoch"), mund="offen") + honigunde(282, 206, 0.7, ("huefte", "ab"))
    b += "".join(
        P(
            f"M{140 + i * 42} 82H{182 + i * 42}V112Q{182 + i * 42} 124 {161 + i * 42} 124T{140 + i * 42} 112Z",
            "#fff" if i % 2 else GELB,
            4.4,
        )
        for i in range(5)
    ) + r(136, 72, 218, 13, "#b9773f", 3, 4.4)
    b += (
        r(144, 190, 202, 48, "#d9a05b", 0, 5)
        + r(178, 200, 134, 28, "#fff", 3, 4)
        + txt(245, 221, "HONIG", 22)
        + r(138, 182, 214, 12, "#fff", 2, 4.4)
    )
    b += "".join(glas(170 + i * 30, 183, 0.5, etikett="") for i in range(2)) + "".join(
        glas(306 + i * 26, 183, 0.5, etikett="") for i in range(2)
    )
    return b + bruno(66, 244, 0.86, ("vorn", "zeigt"), "leckt", (3, 0)) + tropfen(372, 214, 1)


@titel("i16-18")
def _():
    b = wiese16(y=212, sonne=False)
    b += (
        L("M52 206V236M212 206V236", 9)
        + r(22, 28, 220, 182, "#fff", 4, 5.4)
        + r(22, 28, 220, 34, R_, 4, 5.4)
        + txt(132, 52, "Wespen-GmbH: Rekord!", 18, "#fff")
    )
    b += L("M52 74V188H232", 5) + txt(40, 192, "95", 12) + txt(40, 84, "99", 12)
    b += "".join(
        r(70 + i * 52, 188 - h, 32, h, f, 1, 4.4)
        for i, (h, f) in enumerate(((28, "#ffe23b"), (60, "#ffe23b"), (102, "#ffe23b")))
    ) + pfeil16(62, 150, 212, 74, G, 5, 0.1)
    b += P("M44 170l14 -5M44 177l14 -5", "none", 3.4)
    b += Gr("translate(318 238)", wilma(0, 0, 1.18, ("huefte", "hoch"), "offen"))
    meg = (
        P("M-4 -7L26 -20V20L-4 7Z", R_, 4.2)
        + r(-14, -8, 11, 16, "#fff", 3, 3.8)
        + L("M34 -12l9 -5M36 0h11M34 12l9 5", 3.6)
    )
    return b + Gr("translate(262 104) rotate(190)", meg)


@titel("i16-19")
def _():
    b = wiese16(y=186) + muenchen16(170, "#b5d6e6")
    b += P("M-6 200Q190 186 396 198V238Q190 228 -6 242Z", "#e8804a", 4.4) + L(
        "M-6 220Q190 206 396 217", 3.4, "#fff", 'stroke-dasharray="16 12"'
    )
    nr_ = lambda n: r(-15, -52, 30, 24, "#fff", 2, 3.4) + txt(0, -34, str(n), 17)
    b += Gr(
        "rotate(6 296 214)",
        emsi(
            296,
            214,
            0.96,
            arme=("hoch", "vorn"),
            mund="offen",
            vorn=nr_(1),
            stift=False,
            kopf=Gr("translate(0 -118)", L("M-31 4Q0 -8 31 4", 7, R_)),
        ),
    )
    b += Gr("rotate(5 184 218)", helga(184, 218, 0.86, ("haelt", "hoch"))) + Gr(
        "translate(184 218) rotate(5) scale(.86)", nr_(2)
    )
    b += dirk(66, 230, 0.86, ("ab", "kopf"), "traurig", (2, 1)) + "".join(
        tropfen(x, y, 0.5, "#8ed6f8", 2.8) for x, y in ((26, 140), (112, 146), (20, 164))
    )
    return b + "".join(L(f"M{x} {y}h-16", 4) for x, y in ((246, 150), (242, 168), (246, 186)))


@titel("i16-20")
def _():
    b = (
        wiese16(y=196, sonne=False)
        + P("M-6 210H396V260H-6Z", "#6d7a83", 4.4)
        + L("M16 234H66M112 234H162M208 234H258M304 234H354", 5, "#fff")
    )
    # Dom und Steinerne Brücke von Regensburg
    b += "".join(
        r(x, 78, 20, 90, "#b9cdd8", 0, 0) + P(f"M{x - 3} 78L{x + 10} 30L{x + 23} 78Z", "#b9cdd8", 0) for x in (290, 324)
    ) + r(300, 112, 60, 56, "#b9cdd8", 0, 0)
    b += P(
        "M240 176H396V194H384Q376 180 366 194H344Q336 180 326 194H304Q296 180 286 194H264Q256 180 246 194H240Z",
        "#d8c8a8",
        3.4,
    )
    b += (
        P("M22 214V92Q22 66 50 66H226Q256 66 266 104L282 152V214Z", GELB, 5.4)
        + P("M22 156H282V176H22Z", BRAUN, 0)
        + L("M22 156H282M22 176H282", 3.6)
    )
    fen = (
        lambda x, i, z: f'<clipPath id="bf{i}"><rect x="{x}" y="84" width="54" height="60" rx="8"/></clipPath>'
        + r(x, 84, 54, 60, "#d9f2fd", 8, 0)
        + f'<g clip-path="url(#bf{i})">{z}</g>'
        + r(x, 84, 54, 60, "none", 8, 4.6)
    )
    b += (
        fen(36, 1, emsi(63, 194, 0.76, arme=("ab", "hoch"), mund="offen"))
        + fen(98, 2, dirk(125, 194, 0.72, ("ab", "ab"), "zz", zu=True, muede=False))
        + fen(160, 3, honigunde(187, 214, 0.76))
    )
    b += (
        f'<clipPath id="bf4"><path d="M224 84H244Q250 90 258 114L266 144H224Z"/></clipPath>'
        + P("M224 84H244Q250 90 258 114L266 144H224Z", "#d9f2fd", 0)
        + f'<g clip-path="url(#bf4)">{bruno(244, 214, 0.62, ("ab", "ab"), "froh", latz=False)}</g>'
        + P("M224 84H244Q250 90 258 114L266 144H224Z", "none", 4.6)
    )
    b += "".join(ci(x, 214, 20, "#2c363c", 5) + ci(x, 214, 8, "#dfe4e8", 3.6) for x in (76, 226)) + r(
        262, 184, 22, 12, "#fff", 3, 3.6
    )
    return b + txt(140, 173, "BIENEN-AG", 17, GELB) + r(60, 54, 70, 13, "#b9773f", 3, 4) + koffer(156, 66, 0.7)


@titel("i16-21")
def _():
    b = (
        f'<rect x="-4" y="-4" width="398" height="259" fill="#ffd9a8"/>'
        + ci(292, 150, 58, "#fff0b3", 0)
        + ci(292, 150, 40, GELB, 4.4)
    )
    b += muenchen16(188, "#d9a27c") + P("M-6 190Q100 176 210 190T396 184V260H-6Z", "#a9d977", 4.4)
    b += L("M96 166Q150 190 196 150T262 92", 4, "#fff", 'stroke-dasharray="3 10"')
    b += beute(64, 236, 1.12, B_)
    b += Gr(
        "rotate(14 250 140)",
        sammelbiene(
            250,
            176,
            0.98,
            arme=("haelt", "hoch"),
            flug=True,
            haelt=(
                Gr(
                    "translate(0 22)",
                    r(-17, -10, 34, 24, "#8a5a33", 3, 4) + L("M-7 -10V-16H7V-10", 4) + r(-4, -1, 8, 6, GELB, 1, 2.8),
                ),
                "",
            ),
        ),
    )
    b += honigunde(118, 238, 0.66, ("ab", "hoch"), "offen", (3, -2)) + emsi(
        166, 240, 0.6, arme=("ab", "hoch"), mund="offen", blick=(3, -3)
    )
    return b + klee(340, 206, 14, 36) + blume(370, 204, 15, "#fff", stiel=40) + blume(308, 214, 13, "#a98be0", stiel=30)


# ================= Figuren und Szenen =================
@teil("emsi", 190, 170)
def _():
    return emsi(95, 164, 1.02, arme=("huefte", "gruss"))


@teil("honigunde", 190, 170)
def _():
    return honigunde(95, 165, 0.9, ("huefte", "vorn"))


@teil("dirk", 190, 170)
def _():
    return dirk(95, 164, 1.06, ("ab", "huefte"))


@teil("bruno", 190, 170)
def _():
    return bruno(95, 164, 0.82, ("bauch", "ab"), "leckt")


@teil("wilma", 190, 170)
def _():
    return wilma(95, 164, 1.04)


@teil("helga", 190, 170)
def _():
    return helga(95, 164, 1.04, ("ab", "huefte"))


@teil("larve", 190, 170)
def _():
    return larve(95, 156, 1.45)


@teil("putzbiene", 190, 170)
def _():
    return putzbiene(100, 164, 0.98)


@teil("ammenbiene", 190, 170)
def _():
    return ammenbiene(86, 164, 0.98)


@teil("baubiene", 190, 170)
def _():
    return baubiene(90, 164, 0.98)


@teil("wachbiene", 190, 170)
def _():
    return wachbiene(88, 164, 0.98)


@teil("sammelbiene", 190, 170)
def _():
    return sammelbiene(95, 164, 0.98)


@teil("emsi-flug", 120, 110)
def _():
    """Emsi in der Luft, für die Spiele auf der Wiese und in der Tabelle"""
    return emsi(60, 112, 0.74, arme=("hoch", "hoch"), mund="offen", flug=True, stift=False)


@teil("dirk-schlaeft", 190, 170)
def _():
    return (
        dirk(95, 164, 1.06, ("ab", "ab"), "zz", zu=True, muede=False)
        + txt(136, 34, "z", 22, B_)
        + txt(150, 18, "z", 16, B_)
    )


@teil("dirk-zieht", 190, 170)
def _():
    return dirk(95, 164, 1.06, ("huefte", "zeigt"), "offen", (3, 2), muede=False)


@teil("wilma-sauer", 190, 170)
def _():
    return wilma(95, 164, 1.04, ("huefte", "huefte"), "traurig", brille=False)


@teil("honigunde-froh", 190, 170)
def _():
    return honigunde(95, 165, 0.9, ("hoch", "hoch"), "offen")


@teil("bruno-froh", 190, 170)
def _():
    return bruno(95, 164, 0.82, ("hoch", "hoch"), "offen")


BLUEMEN = (
    ("#fff", GELB, 8),
    ("#a98be0", GELB, 7),
    ("#ff8f8f", "#5a2f1e", 6),
    ("#8ed6f8", GELB, 7),
    (GELB, "#8a4a16", 11),
    ("#f7a9cf", "#fff3a0", 6),
)
for _i, (_f, _g, _n) in enumerate(BLUEMEN, 1):
    TEILE[f"blume-{_i}"] = ((lambda f=_f, g=_g, n=_n: blume(30, 31, 24, f, g, n)), 60, 62)


@teil("stock", 390, 234)
def _():
    """Wabenmuster für die Übersicht, lässt sich nebeneinander und untereinander wiederholen"""
    q = 26
    dx, dy = 390 / 9, 39
    o = '<rect width="390" height="234" fill="#ffdf94"/>'
    for j in range(-1, 8):
        for i in range(-1, 10):
            o += f'<path d="M{i * dx + (dx / 2 if j % 2 else 0):.2f} {j * dy - q}l{dx / 2:.2f} {q / 2}v{q}l{-dx / 2:.2f} {q / 2}l{-dx / 2:.2f} {-q / 2}v{-q}z" fill="none" stroke="#f8cd6c" stroke-width="4"/>'
    return o


@teil("zellen", 390, 190)
def _():
    """Wabenzelle und Tabellenzelle nebeneinander"""
    b = f'<rect width="390" height="190" fill="#fff"/>'
    for i, (x, y) in enumerate(((36, 50), (88, 50), (140, 50), (62, 95), (114, 95), (36, 140), (88, 140), (140, 140))):
        b += zelle(x, y, 28, 1 if i == 4 else 0)
    b += txt(186, 102, "=", 34) + netz16(212, 26, 46, 30, 3, 4, {(1, 1): HONIG}, {}, True, 15, 3)
    return b + emsi(114, 116, 0.36, stift=False)


@teil("bestellung", 390, 200)
def _():
    """Dirks Bestellung: aus 3.5 Kilo wird der 3. Mai"""
    b = stock("#d8f3ea", "#b9e4d5", 176, h=200)
    b += (
        r(150, 24, 226, 62, "#fff", 4, 5)
        + r(150, 24, 226, 22, G, 4, 5)
        + txt(160, 40, "Bestellung", 14, "#fff", anchor=0)
    )
    b += (
        txt(162, 72, "Zucker", 18, S, anchor=0)
        + r(256, 52, 108, 28, "#fff0a3", 0, 3.4)
        + txt(310, 72, "03. Mai", 18, R_)
    )
    b += dirk(74, 190, 0.98, ("huefte", "kopf"), "ernst", (3, -1))
    b += Gr(
        "translate(268 190)",
        r(-84, -70, 98, 58, "#fff", 4, 4.6)
        + P("M14 -54H46L64 -34V-12H14Z", B_, 4.6)
        + P("M24 -46H43L54 -33H24Z", "#d9f2fd", 3.4)
        + ci(-56, -8, 12, "#2c363c", 4.4)
        + ci(34, -8, 12, "#2c363c", 4.4)
        + txt(-35, -34, "ZUCKER", 17, R_),
    )
    return b + "".join(L(f"M{x} {y}h-16", 4) for x, y in ((172, 142), (166, 158), (172, 174)))


@teil("tanz", 412, 196)
def _():
    """Der Schwänzeltanz: zwei nach links, eins nach links. Farben wie im Spiel „tanz“"""
    b = '<rect width="412" height="196" fill="#fff"/>' + netz16(
        14,
        8,
        58,
        32,
        4,
        4,
        {(2, 1): "#fff0a3", (0, 1): "#cfe6f5", (1, 1): "#ffd3cc"},
        {(2, 1): "?", (0, 1): "4", (1, 1): "7"},
        True,
        17,
        3,
    )
    b += pfeil16(194, 98, 74, 101, B_, 5, 0.42) + pfeil16(178, 98, 134, 101, R_, 5, 0.42)
    b += txt(66, 185, "2 nach links", 16, B_) + txt(182, 185, "1 nach links", 16, R_)
    b += emsi(330, 182, 0.94, arme=("hoch", "zeigt"), mund="offen") + "".join(
        L(f"M{x} {y}q{s * 9} -8 0 -16t0 -16", 4, "#c9780d") for x, y, s in ((284, 172, -1), (378, 172, 1))
    )
    return b


def kasten16(x, y, b_, h, t, farbe="#fff", g=16):
    """Rechteck im Datenflussdiagramm"""
    return r(x - b_ / 2, y - h / 2, b_, h, farbe, 3, 4) + txt(x, y + g * 0.36, t, g)


def _fluss(x, y, a, b_, op, erg):
    o = L(f"M{x - 46} {y + 17}L{x - 14} {y + 54}M{x + 46} {y + 17}L{x + 14} {y + 54}M{x} {y + 92}V{y + 116}", 4.4)
    o += "".join(
        P(f"M{u} {v}l{c}Z", S, 0)
        for u, v, c in ((x - 11, y + 58, "-15 -5l10 -9"), (x + 11, y + 58, "15 -5l-10 -9"), (x, y + 122, "-8 -12h16"))
    )
    o += (
        kasten16(x - 48, y, 78, 34, a)
        + kasten16(x + 48, y, 78, 34, b_)
        + ell(x, y + 74, 36, 19, GELB, 4)
        + txt(x, y + 80, op, 17)
    )
    return o + kasten16(x, y + 139, 96, 34, erg, "#c9f0a8")


@teil("modell-fluss", 210, 190)
def _():
    return r(3, 3, 204, 184, "#fff", 8, 4) + _fluss(105, 27, "Preis", "Anzahl", "mal", "Kosten")


@teil("modell-struktogramm", 210, 190)
def _():
    b = r(3, 3, 204, 184, "#fff", 8, 4)
    Z = ("Preis eingeben", "Anzahl eingeben", "Preis mal Anzahl", "Kosten zeigen")
    return b + "".join(
        r(22, 19 + i * 38, 166, 38, "#eef6fb" if i % 2 else "#fff", 0, 4) + txt(105, 44 + i * 38, z, 16.5)
        for i, z in enumerate(Z)
    )


@teil("modell-aktivitaet", 210, 190)
def _():
    b = r(3, 3, 204, 184, "#fff", 8, 4) + ci(105, 17, 8, S, 0)
    for i, z in enumerate(("Werte eingeben", "malnehmen", "Kosten zeigen")):
        y = 48 + i * 46
        b += (
            L(f"M105 {y - 26 if i else 25}V{y - 16}", 4)
            + P(f"M105 {y - 13}l-6 -9h12Z", S, 0)
            + r(32, y - 14, 146, 29, "#e3f0dc", 14, 4)
            + txt(105, y + 6, z, 14.5)
        )
    return (
        b + L("M105 156V162", 4) + P("M105 167l-6 -9h12Z", S, 0) + ci(105, 175, 8, "#fff", 3) + ci(105, 175, 4.6, S, 0)
    )


@teil("formelbau", 390, 200)
def _():
    """Vom Diagramm zur Formel"""
    b = f'<rect width="390" height="200" fill="#fff"/>' + _fluss(108, 28, "B2", "C2", "mal", "D2")
    b += (
        pfeil16(188, 102, 226, 102, G, 6)
        + r(236, 78, 144, 48, "#fff0a3", 3, 4.6)
        + txt(308, 111, "=B2*C2", 25, "#1b44c4")
    )
    return b


@teil("ausflug", 390, 200)
def _():
    b = (
        f'<rect x="-4" y="-4" width="398" height="208" fill="#ffd9a8"/>'
        + ci(296, 106, 50, "#fff0b3", 0)
        + ci(296, 106, 34, GELB, 4.4)
    )
    b += (
        muenchen16(146, "#d9a27c")
        + P("M-6 148Q100 136 210 148T396 142V208H-6Z", "#a9d977", 4.4)
        + beute(48, 190, 0.96, B_)
    )
    b += Gr("rotate(12 246 96)", sammelbiene(246, 132, 0.86, arme=("hoch", "hoch"), flug=True)) + L(
        "M84 128Q130 142 164 112T206 70", 4, "#fff", 'stroke-dasharray="3 10"'
    )
    return (
        b
        + emsi(120, 192, 0.62, arme=("ab", "hoch"), mund="offen", blick=(3, -3))
        + helga(344, 192, 0.62, ("ab", "hoch"), "offen", (-3, -2))
        + klee(286, 160, 13, 32)
        + blume(256, 164, 13, "#fff", stiel=30)
    )


@teil("steuer", 390, 190)
def _():
    """Aus 6 Euro werden 6,42 Euro"""
    b = stock("#fff0c2", "#fbdf94", 160, h=190)
    b += (
        glas(70, 162, 1.5, etikett="6,00 €", g=10.5)
        + txt(136, 116, "+", 36)
        + "".join(ci(x, y, 13, GELB, 4) for x, y in ((176, 146), (190, 126), (204, 146)))
        + txt(190, 100, "7 %", 21, R_)
    )
    b += (
        txt(244, 116, "=", 36)
        + r(272, 74, 104, 62, "#c9f0a8", 5, 4.6)
        + txt(324, 98, "Kunde zahlt", 14, "#4a6b3a")
        + txt(324, 124, "6,42 €", 23)
    )
    return b


@teil("propolis", 430, 190)
def _():
    """Eine Adresse klebt, die andere fliegt mit"""
    b = f'<rect width="430" height="190" fill="#fff"/>' + netz16(
        8,
        10,
        72,
        32,
        3,
        4,
        {(1, 0): "#ffe0b0", (2, 1): "#fff0a3", (2, 2): "#fff0a3", (2, 3): "#fff0a3"},
        {
            (0, 0): "Preis",
            (1, 0): "7 €",
            (1, 1): "12",
            (1, 2): "5",
            (1, 3): "9",
            (2, 1): "=B2*$B$1",
            (2, 2): "=B3*$B$1",
            (2, 3): "=B4*$B$1",
        },
        True,
        12.6,
        3,
    )
    b += "".join(
        Gr(
            f"translate({x} {y}) rotate({w})",
            P("M-13 -6Q-6 -10 0 -7Q8 -10 13 -5Q11 1 13 6Q4 9 -2 6Q-8 9 -13 5Q-10 0 -13 -6Z", "#8a4a16", 3),
        )
        for x, y, w in ((118, 38, -12), (182, 64, 14))
    )
    return b + emsi(
        342,
        180,
        0.92,
        arme=("zeigt", "huefte"),
        blick=(-3, 0),
        haelt=(
            Gr("rotate(-60)", L("M0 6V-22", 9) + L("M0 6V-22", 4, "#c98a4b") + r(-10, -42, 20, 20, "#8a4a16", 2, 3.6)),
            "",
        ),
    )


@teil("zeugnis", 238, 200)
def _():
    b = honigunde(84, 192, 1.04, ("ab", "hoch"), "offen") + emsi(166, 194, 0.86, arme=("ab", "hoch"), mund="offen")
    return b + konfetti(16, 8, 10, 212, 70, 4)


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

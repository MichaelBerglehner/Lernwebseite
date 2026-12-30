"""Bilder für Modul 1.4 (Die Vogelpost): Vögel, Titelbilder und Zeichnungen für die Spiele.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-1-4.py              alles
                               python3 erzeuger/bilder-1-4.py i14-3 toni   nur diese Bilder

Ergebnis:
  bilder/informatik/i14.svg, i14-1.svg …   Titelbilder der Kacheln
  bilder/vogelpost/*.svg                   Vögel, Szenen und Zeichnungen

Alle Bausteine kommen aus bilder-1-8.py, bilder-1-5.py, bilder-1-3.py und muenchen.py. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Jeder Vogel steht mit der Mitte seiner Füße auf dem Punkt (x, y), k ist der Maßstab. Er ist etwa 130 hoch.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-1-8.py dazu)
import importlib.util
import sys
from pathlib import Path

_wahl = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder18", Path(__file__).with_name("bilder-1-8.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _wahl
nur = _wahl
ORDNER = Path("bilder/vogelpost")
TITEL, TEILE = {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=140, h=160: merke(TEILE, name, b, h)

S = "#11181b"
G, B_, R_ = SCHULGRUEN, SCHULBLAU, SCHULROT  # die Farben aus dem Schullogo
ORANGE, GELB, SCHNABEL, HELL = "#f39a2b", "#ffd21f", "#f7b32b", "#dfe5e8"


def ell(x, y, a, b, f="#fff", w=4, s=S, e=""):
    return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{s}" stroke-width="{w}" {e}/>'


# ================= Bausteine für Vögel. Der Ursprung liegt zwischen den Füßen =================
def rumpf(b, h, farbe, w=5):
    """Körper wie ein Ei, b ist die halbe Breite"""
    return P(
        f"M0 {-h}C{b * 0.74:.1f} {-h} {b * 0.98:.1f} {-h * 0.7:.1f} {b} {-h * 0.42:.1f}C{b} {-h * 0.14:.1f} {b * 0.56:.1f} -5 0 -5"
        f"C{-b * 0.56:.1f} -5 {-b} {-h * 0.14:.1f} {-b} {-h * 0.42:.1f}C{-b * 0.98:.1f} {-h * 0.7:.1f} {-b * 0.74:.1f} {-h} 0 {-h}Z",
        farbe,
        w,
    )


def innen(b, h, inhalt):
    """Zeichnet inhalt nur innerhalb des Körpers, danach den Umriss"""
    n = f"rumpf{b}-{h}"
    return f'<clipPath id="{n}">{rumpf(b, h, S, 0)}</clipPath><g clip-path="url(#{n})">{inhalt}</g>' + rumpf(
        b, h, "none"
    )


def bauch(b, h, farbe, oben=0.6):
    """Heller Fleck am Bauch, ohne Umriss"""
    o = -h * oben
    return P(
        f"M0 {o:.1f}C{b * 0.62:.1f} {o:.1f} {b * 0.74:.1f} {-h * 0.34:.1f} {b * 0.66:.1f} {-h * 0.2:.1f}C{b * 0.56:.1f} -10 {b * 0.3:.1f} -8.500 0 -8.500"
        f"C{-b * 0.3:.1f} -8.500 {-b * 0.56:.1f} -10 {-b * 0.66:.1f} {-h * 0.2:.1f}C{-b * 0.74:.1f} {-h * 0.34:.1f} {-b * 0.62:.1f} {o:.1f} 0 {o:.1f}Z",
        farbe,
        0,
    )


def auge(x, y, q=12.5, blick=(1.5, 1), weiss="#fff", zu=False, w=4):
    if zu:
        return L(f"M{x - q * 0.9:.1f} {y}Q{x} {y + q * 0.95:.1f} {x + q * 0.9:.1f} {y}", w)
    a, b = x + blick[0], y + blick[1]
    return (
        ci(x, y, q, weiss, w)
        + ell(a, b, round(q * 0.5, 1), round(q * 0.62, 1), S, 0)
        + ci(round(a + q * 0.18, 1), round(b - q * 0.24, 1), round(q * 0.19, 1), "#fff", 0)
    )


def augen_(y, d=15, q=12.5, blick=(0, 1), weiss="#fff", zu=(False, False)):
    """Zwei Augen nebeneinander, d ist der halbe Abstand"""
    return auge(-d, y, q, (blick[0] + 1, blick[1]), weiss, zu[0]) + auge(
        d, y, q, (blick[0] - 1, blick[1]), weiss, zu[1]
    )


def schnabel(y, b=10, h=15, farbe=SCHNABEL, offen=False, w=3.8):
    """Schnabel von vorn"""
    if offen:
        return P(
            f"M{-b * 0.8:.1f} {y + h * 0.4:.1f}Q0 {y + h * 1.7:.1f} {b * 0.8:.1f} {y + h * 0.4:.1f}Z", "#8c1f14", w
        ) + P(
            f"M{-b} {y + h * 0.42:.1f}Q0 {y - h * 0.62:.1f} {b} {y + h * 0.42:.1f}Q0 {y + h * 0.9:.1f} {-b} {y + h * 0.42:.1f}Z",
            farbe,
            w,
        )
    return P(
        f"M{-b} {y}Q0 {y - h * 0.62:.1f} {b} {y}Q{b * 0.4:.1f} {y + h * 0.62:.1f} 0 {y + h}Q{-b * 0.4:.1f} {y + h * 0.62:.1f} {-b} {y}Z",
        farbe,
        w,
    )


def fuesse(farbe=ORANGE, d=17, w=5.5, zehen=3):
    b = ""
    for s in (-1, 1):
        x = s * d
        z = f"M{x - 11} 3L{x} -2L{x + 11} 3" + (f"M{x} -2V5" if zehen == 3 else "")
        b += L(f"M{x} -12V-2" + z, w + 4.4) + L(f"M{x} -12V-2" + z, w - 0.6, farbe)
    return b


def ab(s, b, h, farbe, w=4.6, binden=""):
    """Flügel hängt herunter. s: -1 links, 1 rechts. binden: Farbe der Streifen"""
    x = lambda v: round(s * v, 1)
    f = P(
        f"M{x(b * 0.86)} {-h * 0.62:.1f}C{x(b + 20)} {-h * 0.52:.1f} {x(b + 21)} {-h * 0.22:.1f} {x(b - 1)} {-h * 0.09:.1f}C{x(b * 0.7)} {-h * 0.2:.1f} {x(b * 0.66)} {-h * 0.44:.1f} {x(b * 0.86)} {-h * 0.62:.1f}Z",
        farbe,
        w,
    )
    if binden:
        f += L(
            f"M{x(b * 0.8)} {-h * 0.3:.1f}Q{x(b + 4)} {-h * 0.25:.1f} {x(b + 12)} {-h * 0.29:.1f}M{x(b * 0.82)} {-h * 0.21:.1f}Q{x(b + 2)} {-h * 0.16:.1f} {x(b + 8)} {-h * 0.19:.1f}",
            4,
            binden,
        )
    return f


def hoch(s, b, h, farbe, w=4.6, weit=0):
    """Flügel ist erhoben wie ein Arm. Die Spitze liegt bei (s * (b + 32 + weit), -h * 0.92)"""
    x = lambda v: round(s * v, 1)
    e = b + 32 + weit
    return P(
        f"M{x(b * 0.8)} {-h * 0.3:.1f}C{x(b + 14)} {-h * 0.3:.1f} {x(e - 2)} {-h * 0.46:.1f} {x(e + 7)} {-h * 0.66:.1f}Q{x(e + 9)} {-h * 0.75:.1f} {x(e + 2)} {-h * 0.75:.1f}"
        f"Q{x(e + 9)} {-h * 0.86:.1f} {x(e - 1)} {-h * 0.86:.1f}Q{x(e + 2)} {-h * 0.97:.1f} {x(e - 9)} {-h * 0.93:.1f}C{x(e - 22)} {-h * 0.84:.1f} {x(b + 6)} {-h * 0.64:.1f} {x(b * 0.84)} {-h * 0.6:.1f}Z",
        farbe,
        w,
    )


def spitze(s, b, h, weit=0):
    """Wo der erhobene Flügel etwas festhält"""
    return round(s * (b + 32 + weit), 1), round(-h * 0.8, 1)


def umschlag(x, y, b=44, dreh=0, farbe="#fff", siegel=R_):
    h = round(b * 0.64, 1)
    return Gr(
        f"translate({x} {y}) rotate({dreh})",
        r(-b / 2, -h / 2, b, h, farbe, 2.5, 3.8)
        + L(f"M{-b / 2} {-h / 2}L0 {h * 0.12:.1f}L{b / 2} {-h / 2}", 3.4)
        + (ci(0, round(h * 0.1, 1), round(b * 0.1, 1), siegel, 2.6) if siegel else ""),
    )


def ringe(*Z):
    return "".join(Z)


# ================= Die Vögel =================
def muetze(x, y, k=1, farbe=B_, w=0):
    """Dienstmütze der Vogelpost mit Briefumschlag"""
    b = P("M-34 0C-44 -14 -36 -30 0 -32C36 -30 44 -14 34 0Q0 -9 -34 0Z", farbe, 4.6)
    b += P("M-33 -1Q0 -11 33 -1L32 8Q0 -2 -32 8Z", R_, 4)
    b += P("M-27 6Q0 -4 27 6Q22 19 0 19Q-22 19 -27 6Z", S, 0)
    b += umschlag(0, -15, 22, 0, "#fff", "")
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def tasche(x, y, k=1):
    b = r(-21, -15, 42, 31, "#b9773f", 5, 4) + P(
        "M-21 -11Q-21 -15 -17 -15H17Q21 -15 21 -11V-2Q0 11 -21 -2Z", "#d39256", 3.6
    )
    return Gr(f"translate({x} {y}) scale({k})", b + ci(0, 3, 3.4, GELB, 2.4))


def fluegel(b_, h, D, arme, haelt=("", ""), binden=""):
    """Beide Flügel. arme: ("ab", "hoch"), haelt: was sie festhalten"""
    b = ""
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        b += ab(s, b_, h, D, binden=binden) if a == "ab" else hoch(s, b_, h, D)
        if z:
            b += Gr("translate({} {})".format(*spitze(s, b_, h)), z)
    return b


def taube(
    x,
    y,
    k=1,
    arme=("ab", "ab"),
    hut=True,
    auf=False,
    blick=(0, 1),
    spiegel=False,
    haelt=("", ""),
    tasche_=True,
    zu=False,
):
    """Gurrtrud, die Brieftaube und Chefin der Vogelpost. auf: Schnabel offen, zu: Augen geschlossen"""
    F, H, D, BB = "#8ea6b8", "#6d8698", "#7b93a6", "#d3dee5"
    b_, h = 46, 122
    b = fuesse("#e8645a") + rumpf(b_, h, F)
    i = bauch(b_, h, BB, 0.42) + r(-60, -h - 4, 120, 56, H, 0, 0)
    i += P("M-60 -72Q0 -52 60 -72V-60Q0 -40 -60 -60Z", "#4fa56b", 0) + P(
        "M-60 -61Q0 -41 60 -61V-51Q0 -31 -60 -51Z", "#9a73cf", 0
    )
    b += innen(b_, h, i)
    if tasche_:
        b += L("M-37 -72Q4 -44 40 -26", 9) + L("M-37 -72Q4 -44 40 -26", 4, "#b9773f")
    b += fluegel(b_, h, D, arme, haelt, "#3f525f")
    if tasche_:
        b += tasche(34, -20, 0.8)
    b += augen_(-84, 15.5, 13, blick, "#ffb347", (zu, zu))
    if auf:
        b += P("M-6 -70Q0 -48 6 -70Z", "#8c1f14", 3)
    b += (
        P("M-7 -72Q0 -68 7 -72Q4 -61 0 -57Q-4 -61 -7 -72Z", "#4d5a63", 3.4)
        if not auf
        else P("M-8 -72Q0 -66 8 -72L0 -62Z", "#4d5a63", 3.2)
    )
    b += P("M-8 -73Q-9 -80 0 -80Q9 -80 8 -73Q0 -68 -8 -73Z", "#fff", 3)
    if hut:
        b += muetze(0, -110, 0.94)
    return an(x, y, k, b, spiegel)


def hahn(x, y, k=1, arme=("ab", "hoch"), offen=True, spiegel=False, haelt=("", "")):
    """Hahn Harald, der jeden Morgen kräht"""
    F, D = "#c8642a", "#9c4519"
    b_, h = 45, 124
    b = "".join(
        P(d, c, 4.2)
        for d, c in (
            ("M-26 -44C-64 -44 -86 -70 -84 -98C-74 -78 -52 -70 -30 -66Z", "#1f6b57"),
            ("M-28 -34C-66 -26 -92 -42 -98 -66C-80 -52 -56 -52 -32 -54Z", "#2f8f74"),
            ("M-26 -24C-58 -6 -88 -14 -98 -34C-78 -28 -54 -34 -32 -42Z", "#1f6b57"),
        )
    )
    b += P(
        "M-17 -112C-30 -122 -28 -140 -17 -138C-16 -150 -2 -152 -1 -140C6 -152 20 -148 17 -134C28 -134 28 -120 17 -112Z",
        "#e2362c",
        4.4,
    )
    b += fuesse(GELB) + rumpf(b_, h, F)
    b += P(
        "M-40 -78C-30 -58 -34 -46 -26 -40L-17 -50L-9 -36L0 -49L9 -36L17 -50L26 -40C34 -46 30 -58 40 -78Q0 -64 -40 -78Z",
        "#f0a53c",
        3.8,
    )
    b += fluegel(b_, h, D, arme, haelt)
    b += augen_(-94, 14.5, 12.5, (0, 1)) + (
        P(
            "M-8 -72C-14 -62 -12 -52 -5 -52C1 -52 1 -62 0 -72ZM8 -72C14 -62 12 -52 5 -52C-1 -52 -1 -62 0 -72Z",
            "#e2362c",
            3.6,
        )
    )
    return an(x, y, k, b + schnabel(-82, 11, 14, GELB, offen), spiegel)


def specht(x, y, k=1, spiegel=False, w=0, brille=False):
    """Toni, der Buntspecht, von der Seite. Er klammert sich nach rechts an einen Stamm: Der Punkt (x, y) ist sein Schwanzende"""
    b = P("M6 -4L-6 -34L10 -44L22 -14Z", S, 3.6)  # Schwanz
    b += P(
        "M10 -30C-10 -60 -6 -98 16 -112C30 -120 48 -112 50 -96C52 -80 40 -66 40 -50C40 -34 26 -22 10 -30Z", "#f4efe2", 5
    )
    b += P("M10.500 -30C22 -23 34 -30 38.500 -42C30 -48 20 -46 8 -42Z", "#e2362c", 0)
    b += P("M9 -33C-10 -60 -6 -96 14 -108C20 -96 18 -80 24 -68C28 -56 20 -42 9 -33Z", S, 0)
    b += P(
        "M-1 -66C4 -70 12 -70 17 -66C13 -60 5 -58 0 -60ZM3 -51C8 -54 15 -54 19 -51C15 -46 8 -44 5 -46Z", "#f4efe2", 0
    )
    # Kopf
    b += P("M8 -104C2 -128 18 -142 36 -140C54 -138 62 -124 58 -110C54 -96 14 -92 8 -104Z", "#f4efe2", 5)
    b += P(
        "M10.500 -111C8 -128 20 -139.500 36 -137.500C48 -136 55 -130 56.500 -121C44 -127 24 -126 10.500 -111Z",
        "#e2362c",
        0,
    )
    b += P("M12 -104C22 -96 34 -98 44 -108L56 -110C52 -99 40 -92 24 -94C17 -95 13 -99 12 -104Z", S, 0)
    b += P("M57 -124L96 -114L56 -108Q61 -116 57 -124Z", "#aab4bb", 4)
    b += auge(41, -118, 10.5, (3, 0))
    if brille:
        b += ci(
            41,
            -118,
            14,
            "none",
            3.6,
        ) + L("M27 -118L10 -114", 3.6)
    b += L("M30 -46L52 -44M54 -51L52 -44L55 -37M28 -34L49 -30M51 -37L49 -30L52 -23", 7.5) + L(
        "M30 -46L52 -44M28 -34L49 -30", 3.4, "#9aa7b0"
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({-k if spiegel else k} {k})", b)


def eule(
    x,
    y,
    k=1,
    offen=True,
    farbe="#a06a3c",
    spiegel=False,
    leer=False,
    arme=("ab", "ab"),
    haelt=("", ""),
    brille=False,
    blick=(0, 1),
):
    """Uhu Hugo und seine Familie. offen: Augen auf (1) oder zu (0). leer: ohne Augen, zum Hineinzeichnen"""
    D, H = "#7a4c26", "#e9cfa4"
    b_, h = 48, 116
    b = fuesse("#e8a13a", 16, 5)
    b += P(f"M-40 -92L-46 -132L-14 -114ZM40 -92L46 -132L14 -114Z", farbe, 4.6)
    b += rumpf(b_, h, farbe) + bauch(b_, h, H, 0.52)
    b += "".join(
        L(f"M{a - 5} {c - 3}L{a} {c + 3}L{a + 5} {c - 3}", 3, D)
        for a, c in ((-14, -48), (0, -48), (14, -48), (-8, -36), (8, -36), (-15, -25), (0, -25), (15, -25))
    )
    b += fluegel(b_, h, D, arme, haelt)
    b += ci(-19, -83, 21, H, 4) + ci(19, -83, 21, H, 4)
    if leer:
        farbe, D, H = "#fff", "#fff", "#fff"
        b = (
            P("M-40 -92L-46 -132L-14 -114ZM40 -92L46 -132L14 -114Z", "#fff", 4.6)
            + rumpf(b_, h, "#fff")
            + ci(-19, -83, 19, "#fff", 4)
            + ci(19, -83, 19, "#fff", 4)
        )
    elif offen:
        b += auge(-19, -83, 14, (blick[0] + 1, blick[1]), "#ffb32e") + auge(
            19, -83, 14, (blick[0] - 1, blick[1]), "#ffb32e"
        )
    else:
        b += auge(-19, -86, 14, zu=True, w=4.6) + auge(19, -86, 14, zu=True, w=4.6)
    b += P("M-7 -76Q0 -83 7 -76L0 -61Z", SCHNABEL, 3.6)
    if brille:
        b += ci(-19, -83, 19, "none", 4) + ci(19, -83, 19, "none", 4)
    return an(x, y, k, b, spiegel)


def erpel(x, y, k=1, arme=("ab", "ab"), offen=False, spiegel=False, haelt=("", ""), blick=(0, 1)):
    """Erpel Erwin. Er frisst alles, was übrig bleibt"""
    F, D, H = "#b9c0c4", "#8f999f", "#1f7a4d"
    b_, h = 50, 122
    b = P("M-34 -26C-56 -28 -66 -42 -60 -54C-54 -46 -44 -44 -34 -44Z", "#3d4a52", 4.4)
    b += P("M-16 -10H-2Q0 2 -12 3H-30Q-32 -4 -16 -10ZM16 -10H2Q0 2 12 3H30Q32 -4 16 -10Z", ORANGE, 4.4)
    b += rumpf(b_, h, F)
    b += innen(
        b_,
        h,
        P("M-60 -80V-46Q0 -12 60 -46V-80Z", "#8a5a33", 0)
        + P(f"M-60 {-h - 5}V-74Q0 -56 60 -74V{-h - 5}Z", H, 0)
        + L("M-60 -73Q0 -53 60 -73", 9, "#fff"),
    )
    b += fluegel(b_, h, D, arme, haelt, B_)
    b += augen_(-98, 14, 12, blick)
    if offen:
        b += P("M-13 -78Q0 -56 13 -78Z", "#8c1f14", 3.6)
    b += (
        P("M-10 -88Q0 -94 10 -88C14 -80 24 -80 22 -73Q0 -64 -22 -73C-24 -80 -14 -80 -10 -88Z", GELB, 4)
        + ci(-4, -83, 1.4, S, 0)
        + ci(4, -83, 1.4, S, 0)
    )
    return an(x, y, k, b, spiegel)


def pfau(x, y, k=1, werte=None, an_=(1, 1, 1, 1, 1), weit=68, rad=True):
    """Pfau Paul schlägt ein Rad. werte: Zahlen auf den Federn, an_: welche davon leuchten, weit: Winkel nach außen"""
    import math as m

    n = len(an_)
    b = ""
    for i in range(n if rad else 0):
        w = -weit + 2 * weit * i / (n - 1)
        a = an_[i]
        f = P("M-5 0L-20 -96C-30 -128 -16 -146 0 -146C16 -146 30 -128 20 -96L5 0Z", "#2f9e6e" if a else "#7d8b93", 4.4)
        f += ell(0, -116, 17, 19, GELB if a else "#aab4bb", 3.4) + ell(0, -113, 11, 12.5, B_ if a else "#8b979e", 0)
        b += Gr(f"translate(0 -44) rotate({w:.1f})", f)
    b += fuesse("#8b979e") + rumpf(35, 104, "#1f6fc4") + bauch(35, 104, "#58a5e8", 0.46)
    b += "".join(L(f"M0 -100L{dx} -122", 3) + ci(dx, -124, 4.6, "#2f9e6e", 2.6) for dx in (-13, 0, 13))
    b += augen_(-80, 12, 11) + schnabel(-70, 7, 11, "#c9d1d5")
    if werte:
        for i, z in enumerate(werte):
            w = m.radians(-weit + 2 * weit * i / (n - 1))
            X, Y = 113 * m.sin(w), -44 - 113 * m.cos(w)
            b += txt(round(X, 1), round(Y + 5.5, 1), str(z), 15, "#fff")
    return an(x, y, k, b)


def nachtigall(x, y, k=1, arme=("ab", "ab"), offen=True, kopfhoerer=False, haelt=("", ""), spiegel=False):
    """Nachtigall Nadja, sie hört jeden Ton"""
    b_, h = 39, 100
    b = P("M20 -22C36 -20 58 -30 64 -44L46 -46C40 -40 32 -38 24 -38Z", "#a4552b", 4.2)
    b += fuesse("#c98a5a", 14) + rumpf(b_, h, "#9b6a45") + innen(b_, h, bauch(b_, h, "#efe0c8", 0.6))
    b += (
        fluegel(b_, h, "#7d5233", arme, haelt)
        + augen_(-72, 12.5, 11.5, (0, 0))
        + schnabel(-62, 8, 11, "#5b4436", offen)
    )
    if kopfhoerer:
        b += L("M-37 -72C-40 -122 40 -122 37 -72", 9) + L("M-37 -72C-40 -122 40 -122 37 -72", 3.6, R_)
        b += r(-46, -84, 14, 28, R_, 6, 4) + r(32, -84, 14, 28, R_, 6, 4)
    return an(x, y, k, b, spiegel)


def adler(x, y, k=1, arme=("ab", "ab"), headset=False, haelt=("", ""), spiegel=False, blick=(0, 1)):
    """Adler Arnold sieht jedes Pixel"""
    b_, h = 50, 130
    F, D = "#6b4426", "#50311a"
    b = P("M-24 -20L-34 6L-14 -2L0 10L14 -2L34 6L24 -20Z", "#f4efe2", 4.2) + fuesse(GELB, 18)
    b += rumpf(b_, h, F)
    b += innen(
        b_,
        h,
        P(f"M-60 {-h - 5}V-78L-42 -64L-30 -76L-16 -60L0 -74L16 -60L30 -76L42 -64L60 -78V{-h - 5}Z", "#fbf7ec", 3.6),
    )
    b += "".join(
        L(f"M{a - 6} {c}L{a} {c + 5}L{a + 6} {c}", 3, D)
        for a, c in ((-14, -46), (0, -46), (14, -46), (-8, -32), (8, -32))
    )
    b += fluegel(b_, h, D, arme, haelt)
    b += augen_(-100, 16, 12, blick, "#ffd873")
    b += L("M-32 -117L-6 -106M32 -117L6 -106", 6.4)
    b += P("M-11 -90Q0 -100 11 -90Q12 -78 3 -70Q1 -62 -2 -60Q-3 -70 -7 -76Q-12 -82 -11 -90Z", GELB, 4)
    if headset:
        b += L(f"M-44 -96C-46 {-h - 20} 46 {-h - 20} 44 -96", 8) + L(
            f"M-44 -96C-46 {-h - 20} 46 {-h - 20} 44 -96", 3, HELL
        )
        b += (
            ci(-45, -92, 10, B_, 4)
            + ci(45, -92, 10, B_, 4)
            + L("M-45 -82Q-44 -62 -20 -64", 4)
            + ci(-18, -64, 4.6, S, 0)
        )
    return an(x, y, k, b, spiegel)


def rabe(x, y, k=1, arme=("ab", "ab"), haelt=("", ""), spiegel=False, blick=(0, 1), offen=False):
    """Rabe Rufus löst jedes Rätsel"""
    b_, h = 46, 122
    F, D = "#2b3a4a", "#1c2733"
    b = P(f"M-12 {-h + 6}L-20 {-h - 14}L-6 {-h - 2}L0 {-h - 20}L6 {-h - 2}L20 {-h - 14}L12 {-h + 6}Z", F, 4.4)
    b += fuesse("#7d8b93") + rumpf(b_, h, F) + innen(b_, h, bauch(b_, h, "#46586c", 0.5))
    b += fluegel(b_, h, D, arme, haelt) + augen_(-88, 15.5, 13, blick) + schnabel(-74, 12, 22, "#6c7a86", offen)
    return an(x, y, k, b, spiegel)


def strauss(x, y, k=1, arme=("ab", "ab"), spiegel=False, haelt=("", ""), blick=(0, 1)):
    """Straußin Traudl hat an jedem Fuß nur zwei Zehen. Etwa 190 hoch"""
    H, F = "#f2a7a0", "#2c363c"
    b = "".join(
        L(f"M{a} -58V-8", 15)
        + L(f"M{a} -58V-8", 6.5, H)
        + P(f"M{a - 15} 4Q{a - 17} -8 {a - 4} -10H{a + 4}Q{a + 13} -9 {a + 12} 4H{a + 2}V-3V4Z", H, 4)
        for a in (-19, 19)
    )
    b += P("M-46 -72C-70 -76 -78 -94 -68 -106C-60 -98 -50 -98 -44 -98Z", "#fff", 4.2) + P(
        "M46 -72C70 -76 78 -94 68 -106C60 -98 50 -98 44 -98Z", "#fff", 4.2
    )
    b += P("M0 -122C40 -122 58 -104 56 -82C54 -56 32 -46 0 -46C-32 -46 -54 -56 -56 -82C-58 -104 -40 -122 0 -122Z", F, 5)
    b += P("M-40 -56Q-30 -44 -20 -52Q-10 -40 0 -50Q10 -40 20 -52Q30 -44 40 -56Q0 -40 -40 -56Z", "#fff", 0)
    if arme[0] == "hoch" or arme[1] == "hoch":
        for s, a in ((-1, arme[0]), (1, arme[1])):
            if a == "hoch":
                b += Gr("translate(0 -40)", hoch(s, 46, 100, "#46525a")) + (
                    Gr(f"translate({s * 78} -122)", haelt[0 if s < 0 else 1])
                )
    b += (
        L("M0 -112V-160", 22)
        + L("M0 -112V-160", 13, H)
        + P("M-16 -114Q0 -100 16 -114Q14 -124 0 -124Q-14 -124 -16 -114Z", "#fff", 4)
    )
    b += "".join(L(f"M{d} -190L{d * 1.7} -204", 3.6) for d in (-10, 0, 10))
    b += P(
        "M0 -196C22 -196 32 -184 31 -170C30 -154 18 -148 0 -148C-18 -148 -30 -154 -31 -170C-32 -184 -22 -196 0 -196Z",
        H,
        5,
    )
    b += L("M-32 -183L-39 -188M-29 -188L-34 -195M32 -183L39 -188M29 -188L34 -195", 3.4)
    b += (
        augen_(-175, 14.5, 13, blick)
        + P("M-15 -161Q0 -169 15 -161Q12 -149 0 -148Q-12 -149 -15 -161Z", SCHNABEL, 4)
        + L("M-13 -157Q0 -152 13 -157", 2.8)
    )
    return an(x, y, k, b, spiegel)


def henne(x, y, k=1, arme=("ab", "ab"), farbe="#fbf7ec", spiegel=False, haelt=("", ""), blick=(0, 1), offen=False):
    """Henne Hilde legt Bits: weiße Eier sind 0, braune sind 1"""
    b_, h = 50, 112
    b = P("M-34 -40C-54 -44 -66 -62 -60 -78C-50 -70 -42 -68 -34 -68Z", farbe, 4.4)
    b += P("M-12 -104C-20 -112 -16 -124 -7 -120C-6 -130 6 -130 7 -120C16 -124 20 -112 12 -104Z", "#e2362c", 4.2)
    b += fuesse(GELB) + rumpf(b_, h, farbe) + innen(b_, h, bauch(b_, h, "#e9dfc8", 0.4))
    b += fluegel(b_, h, "#e4d8bd", arme, haelt) + augen_(-82, 14.5, 12.5, blick)
    b += P(
        "M-5 -62C-11 -54 -9 -46 -3 -46C1 -46 1 -54 0 -62ZM5 -62C11 -54 9 -46 3 -46C-1 -46 -1 -54 0 -62Z", "#e2362c", 3.4
    )
    return an(x, y, k, b + schnabel(-71, 9.5, 12, GELB, offen), spiegel)


def pinguin(x, y, k=1, arme=("ab", "ab"), schal=R_, spiegel=False, haelt=("", ""), blick=(0, 1), muetze_=False):
    """Pinguin Pit kann nicht fliegen, deshalb schreibt er E-Mails"""
    b_, h = 46, 126
    F = "#26323a"
    b = P("M-14 -8H-3Q0 2 -10 4H-28Q-32 -4 -14 -8ZM14 -8H3Q0 2 10 4H28Q32 -4 14 -8Z", ORANGE, 4.4)
    b += rumpf(b_, h, F)
    b += innen(
        b_,
        h,
        P(
            "M0 -96C-8 -112 -36 -108 -36 -82C-36 -72 -34 -66 -36 -52C-40 -20 -22 -7 0 -7C22 -7 40 -20 36 -52C34 -66 36 -72 36 -82C36 -108 8 -112 0 -96Z",
            "#fff",
            0,
        ),
    )
    b += augen_(-86, 14.5, 12, blick) + schnabel(-76, 10, 12, ORANGE)
    b += fluegel(b_, h, "#35444d", arme, haelt)
    if schal:
        b += (
            L("M-42 -54Q0 -38 42 -54", 15)
            + L("M-42 -54Q0 -38 42 -54", 8, schal)
            + P("M22 -48L38 -52L42 -20L26 -16Z", schal, 4)
        )
    if muetze_:
        b += (
            P("M-34 -102C-34 -134 34 -134 34 -102Z", schal or R_, 4.4)
            + r(-38, -108, 76, 13, "#fff", 6, 4.2)
            + ci(0, -132, 8, "#fff", 4)
        )
    return an(x, y, k, b, spiegel)


def laubenvogel(x, y, k=1, arme=("ab", "ab"), spiegel=False, haelt=("", ""), blick=(0, 1), hut=False):
    """Laubenvogel Lauro schmückt alles mit Blau"""
    b_, h = 42, 108
    F, D = "#27408f", "#1c2f6e"
    b = P("M-24 -24C-40 -20 -56 -28 -62 -42L-46 -46C-40 -40 -32 -38 -26 -38Z", D, 4.2)
    b += fuesse("#c9b27a", 15) + rumpf(b_, h, F) + innen(b_, h, bauch(b_, h, "#3f62c4", 0.5))
    b += fluegel(b_, h, D, arme, haelt) + augen_(-78, 14, 12.5, blick, "#b9a2f2") + schnabel(-67, 9, 12, "#e9e2c0")
    if hut:
        b += P("M-34 -96C-40 -118 14 -128 34 -108C38 -100 26 -96 14 -98C-4 -102 -20 -90 -34 -96Z", R_, 4.4) + L(
            "M4 -116l3 -9", 5
        )
    return an(x, y, k, b, spiegel)


def kakadu(x, y, k=1, arme=("ab", "ab"), offen=True, spiegel=False, haelt=("", ""), blick=(0, 1)):
    """Kakadu Kiki redet gern vor Publikum"""
    b_, h = 43, 114
    b = "".join(
        Gr(
            f"translate(0 {-h + 14}) rotate({w})",
            P(f"M-7 0C-15 {-l * 0.5} -10 {-l} 4 {-l - 4}C12 {-l * 0.7} 10 {-l * 0.3} 7 0Z", GELB, 4),
        )
        for w, l in ((-34, 34), (-15, 44), (6, 48), (27, 40))
    )
    b += fuesse("#7d8b93", 15) + rumpf(b_, h, "#fdfcf7") + innen(b_, h, bauch(b_, h, "#ece7d6", 0.42))
    b += fluegel(b_, h, "#f1ecdd", arme, haelt) + ci(-26, -64, 7, "#ffb3a7", 0) + ci(26, -64, 7, "#ffb3a7", 0)
    b += augen_(-82, 14.5, 12.5, blick)
    if offen:
        b += P("M-9 -64Q0 -40 9 -64Z", "#8c1f14", 3.6)
    b += P("M-13 -72Q0 -86 13 -72Q13 -60 3 -56Q0 -52 -3 -56Q-13 -60 -13 -72Z", "#5b6971", 4)
    return an(x, y, k, b, spiegel)


def elster(x, y, k=1, arme=("ab", "ab"), brille=False, spiegel=False, haelt=("", ""), blick=(0, 1)):
    """Elster Elli nimmt gern mit, was ihr gefällt"""
    b_, h = 42, 112
    F = "#1b242b"
    b = P("M18 -30C40 -28 78 -44 92 -76L74 -72C58 -56 40 -50 26 -50Z", "#1d6f8f", 4.4) + L(
        "M34 -40Q58 -48 76 -66", 3, "#3aa58a"
    )
    b += fuesse("#3f4b53", 15) + rumpf(b_, h, F)
    b += innen(b_, h, P("M-60 -54Q0 -40 60 -54V6H-60Z", "#fdfcf7", 0))
    for s, a, z in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        b += ab(s, b_, h, "#1d5f86") if a == "ab" else hoch(s, b_, h, "#1d5f86")
        if a == "ab":
            b += P(
                f"M{s * 35} -66C{s * 48} -64 {s * 56} -56 {s * 57} -46C{s * 48} -50 {s * 40} -52 {s * 33} -50Z",
                "#fdfcf7",
                3.4,
            )
        if z:
            b += Gr("translate({} {})".format(*spitze(s, b_, h)), z)
    if brille:
        b += (
            L("M-38 -82H38", 5)
            + P("M-31 -88H-3Q-2 -70 -16 -68Q-30 -69 -31 -88ZM3 -88H31Q30 -69 16 -68Q2 -70 3 -88Z", "#3f4b53", 4)
            + L("M-25 -83l6 8M9 -83l6 8", 3, "#9fb0ba")
        )
    else:
        b += augen_(-80, 14, 12.5, blick)
    return an(x, y, k, b + schnabel(-67, 9, 15, "#4d5a63"), spiegel)


def kuckuck(x, y, k=1, arme=("ab", "ab"), spiegel=False, haelt=("", ""), blick=(0, 1), maske=False):
    """Kuckuck Kasimir legt fremden Vögeln Eier ins Nest"""
    b_, h = 42, 114
    F, D = "#8d99a1", "#66737b"
    b = P("M-20 -24C-36 -18 -56 -22 -66 -36L-50 -42C-42 -36 -32 -36 -24 -38Z", D, 4.2)
    b += fuesse(GELB, 15) + rumpf(b_, h, F)
    b += innen(
        b_,
        h,
        P("M-60 -58Q0 -44 60 -58V6H-60Z", "#fbf7ec", 0)
        + L("M-60 -46Q0 -34 60 -46M-60 -34Q0 -22 60 -34M-60 -22Q0 -10 60 -22", 4, D),
    )
    b += fluegel(b_, h, D, arme, haelt)
    if maske:
        b += P("M-42 -92Q0 -104 42 -92V-70Q0 -62 -42 -70Z", S, 3)
    b += augen_(-82, 14.5, 12.5, blick, "#ffe07a") + L("M-29 -98L-6 -92M29 -98L6 -92", 4.6 if not maske else 0.1)
    return an(x, y, k, b + schnabel(-70, 9, 12, "#4d5a63"), spiegel)


def spatz(
    x, y, k=1, arme=("ab", "ab"), helm=False, spiegel=False, haelt=("", ""), blick=(0, 1), offen=False, hut=False
):
    """Spatz Xaver, der jüngste Bote. helm: mit Raumfahrerhelm"""
    b_, h = 38, 94
    b = P("M18 -20C32 -18 50 -26 58 -40L42 -42C36 -36 30 -34 22 -34Z", "#7a4c26", 4.2)
    b += fuesse("#c98a5a", 13) + rumpf(b_, h, "#d9c4a2")
    kopf = P(f"M-50 {-h - 5}V-50Q-32 -52 -30 -66Q-26 -82 0 -82Q26 -82 30 -66Q32 -52 50 -50V{-h - 5}Z", "#a8602c", 0)
    b += innen(
        b_,
        h,
        kopf
        + P(f"M-19 {-h - 5}H19Q22 -86 14 -79Q0 -72 -14 -79Q-22 -86 -19 {-h - 5}Z", "#8d99a1", 0)
        + P("M-15 -56Q0 -62 15 -56Q14 -36 0 -34Q-14 -36 -15 -56Z", "#26323a", 0),
    )
    b += (
        fluegel(b_, h, "#8a5227", arme, haelt)
        + augen_(-68, 12.5, 11.5, blick)
        + schnabel(-58, 8.5, 11, "#4d5a63", offen)
    )
    if hut:
        b += muetze(0, -84, 0.72)
    if helm:
        b += (
            ci(
                0,
                -64,
                47,
                "#dff3fd",
                0,
            ).replace('fill="#dff3fd"', 'fill="#dff3fd" opacity=".35"')
            + ci(0, -64, 47, "none", 5)
            + L("M-30 -84Q-24 -98 -10 -102", 5, "#fff")
        )
        b += (
            r(-30, -24, 60, 14, "#c9d3d8", 7, 4.4)
            + ci(-14, -17, 3, R_, 2)
            + ci(0, -17, 3, GELB, 2)
            + ci(14, -17, 3, G, 2)
        )
    return an(x, y, k, b, spiegel)


def rosti(x, y, k=1, spiegel=False, mast=True, freut=False):
    """Rover Rosti auf dem Mars. (x, y) ist der Boden in der Mitte, etwa 130 breit und 130 hoch"""
    b = L("M-46 -16L-30 -38H34L48 -16M2 -38L0 -16", 7) + L("M-46 -16L-30 -38H34L48 -16M2 -38L0 -16", 2.6, "#9aa7b0")
    b += "".join(ci(a, -13, 14, "#46525a", 5) + ci(a, -13, 5, "#c9d3d8", 3) for a in (-48, 0, 48))
    b += r(-52, -66, 104, 28, "#e8edef", 6, 5) + r(-52, -48, 104, 10, "#c9d3d8", 3, 3)
    b += "".join(r(-46 + i * 14, -61, 9, 8, c, 2, 2.4) for i, c in enumerate((R_, GELB, G)))
    b += P("M10 -66L62 -84L70 -76L22 -58Z", "#2f5fa8", 4) + L("M28 -72l8 6M44 -78l8 6", 2.4, "#9cc3f0")
    if mast:
        b += r(-34, -96, 9, 32, "#c9d3d8", 2, 4)
        b += r(-58, -130, 58, 38, "#f4f7f8", 10, 5) + auge(-42, -112, 11, (1, 1)) + auge(-16, -112, 11, (-1, 1))
        b += L("M-36 -97Q-29 -92 -22 -97" if not freut else "M-38 -98Q-29 -88 -20 -98", 3.4)
        b += L("M-6 -130L4 -148", 4) + ci(5, -151, 5, "#e2362c", 3.4)
    return an(x, y, k, b, spiegel)


def funkgeraet(x, y, k=1, zeilen_=("01001001", "01000011"), g=19):
    """Der alte Empfänger der Vogelpost. (x, y) ist die Mitte am Boden, etwa 170 breit und 120 hoch"""
    b = (
        L("M52 -104L78 -158", 6)
        + ci(79, -161, 6, "#e2362c", 3.6)
        + r(-66, -8, 22, 10, S, 3, 0)
        + r(44, -8, 22, 10, S, 3, 0)
    )
    b += r(-86, -106, 172, 102, "#a8602c", 14, 5) + r(-74, -94, 148, 78, "#e9cfa4", 8, 4)
    b += r(-66, -86, 98, 58, "#12301f", 5, 4) + "".join(
        txt(-17, -86 + (i + 1) * 58 / (len(zeilen_) + 1) + g * 0.36, z, g, "#8ff06a") for i, z in enumerate(zeilen_)
    )
    b += (
        ci(53, -72, 13, "#c9d3d8", 4)
        + L("M53 -72L59 -81", 4)
        + "".join(L(f"M40 {-50 + i * 7}H66", 3, "#7a4a21") for i in range(4))
    )
    return an(x, y, k, b)


# ================= Titelbilder, 390 mal 251. Oben links steht später der Titel =================
def himmel(farbe="#cfeefc", wiese="#a9d977", y=214):
    return W(farbe) + boden(y, wiese)


def nacht(sterne_=26, saat=4):
    import random

    z = random.Random(saat)
    return W("#1d2b4f") + "".join(
        ci(z.randrange(6, 386), z.randrange(6, 190), z.choice((1.4, 1.8, 2.4)), "#fff6d0", 0) for _ in range(sterne_)
    )


def briefkasten(x, y, k=1, farbe=R_):
    b = r(-7, -52, 14, 52, "#7a4a21", 1, 4) + P("M-32 -52V-88Q-32 -106 -14 -106H18Q34 -106 34 -88V-52Z", farbe, 4.6)
    b += r(-20, -90, 40, 7, S, 3, 0) + r(-16, -78, 32, 19, "#fff", 2, 3) + L("M-16 -78L0 -67L16 -78", 2.6)
    return an(x, y, k, b)


def mast(x, y, h=170, k=1, arme=(0.12, 0.3)):
    """Telegrafenmast mit Querhölzern"""
    b = r(-6, -h, 12, h, "#8a5a33", 2, 4.4)
    for a in arme:
        b += r(-40, -h + h * a - 5, 80, 10, "#a8713f", 2, 4) + "".join(
            r(s * 32 - 4, -h + h * a - 16, 8, 11, "#dff3fd", 2, 3) for s in (-1, -0.45, 0.45, 1)
        )
    return an(x, y, k, b)


def schluessel(x, y, k=1, w=0):
    d = "M9 0H40M32 0V11M40 0V13"
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        ci(0, 0, 11, "none", 9) + L(d, 9) + ci(0, 0, 11, "none", 4.4, GELB) + L(d, 4.4, GELB),
    )


def funk(x, y, q=(12, 22, 32), w=0, c=R_):
    """Funkwellen nach rechts, gedreht um w"""
    return Gr(
        f"translate({x} {y}) rotate({w})",
        "".join(L(f"M{a * 0.7:.1f} {-a * 0.7:.1f}A{a} {a} 0 0 1 {a * 0.7:.1f} {a * 0.7:.1f}", 4.6, c) for a in q),
    )


def bits(x, y, t, g=17, farbe=S, abstand=1.0):
    return txt(x, y, t, g, farbe)


def tafel(x, y, b, h, innen_="", farbe="#24584a"):
    return r(x, y, b, h, "#c98a4b", 5, 4.6) + r(x + 7, y + 7, b - 14, h - 14, farbe, 2, 3) + innen_


@titel("i14-1")
def _():
    b = himmel() + frauenkirche(94, 216, 0.92) + wolken((300, 60, 0.7), (214, 86, 0.5))
    b += briefkasten(350, 224, 0.86)
    return b + taube(232, 230, 1.12, ("ab", "hoch"), auf=True, haelt=("", umschlag(-4, -8, 42, -12)))


@titel("i14-2")
def _():
    b = himmel("#ffe3bd", "#e6b980", 210) + ci(196, 210, 88, "#ffd873", 0) + boden(210, "#e6b980")
    wecker = (
        L("M-24 26L-32 40M24 26L32 40", 7) + ci(-22, -34, 12, R_, 4.4) + ci(22, -34, 12, R_, 4.4) + uhr(0, 0, 36, 5, 0)
    )
    b += Gr("translate(46 184) scale(.9)", wecker)
    b += r(292, 158, 88, 56, "#2c363c", 9, 5) + r(301, 167, 70, 38, "#c9f0a4", 3, 3) + txt(336, 194, "05:00", 22)
    return b + hahn(206, 228, 1.1, ("ab", "ab"))


@titel("i14-3")
def _():
    b = himmel("#dff3e4") + L("M-6 74Q92 104 194 78T396 82M-6 104Q92 134 194 108T396 112", 3)
    b += mast(230, 224, 178)
    b += specht(166, 222, 1.14, w=-16)
    for i, (z, x) in enumerate(((".", 278), ("-", 300), ("-", 330), (".", 360))):
        b += ci(x, 172, 7, R_, 4) if z == "." else r(x - 11, 166, 23, 12, R_, 6, 4)
    return b + txt(320, 206, "P", 26)


@titel("i14-4")
def _():
    b = nacht() + ci(338, 62, 24, "#fff3c4", 0) + ci(347, 55, 21, "#1d2b4f", 0)
    b += P("M-6 190Q100 178 200 188T396 180V204Q300 202 200 208T-6 212Z", "#7a4a21", 5)
    for i, (x, a) in enumerate(((60, 1), (150, 0), (240, 1), (330, 1))):
        b += eule(x, 190, 0.78, bool(a), ("#a06a3c", "#8d99a1", "#b9773f", "#a06a3c")[i])
        b += txt(x, 236, str(a), 28, GELB if a else "#9cb0d6")
    return b


@titel("i14-5")
def _():
    b = himmel("#ffe0ea", "#f0b9c8") + tafel(
        242,
        92,
        142,
        112,
        txt(313, 128, "13 : 2 = 6", 21, "#fff") + txt(313, 156, "Rest 1", 21, GELB) + L("M270 166h86", 3, GELB),
    )
    b += (
        Gr("translate(44 218) rotate(-14)", breze(0, 0, 0.66))
        + ci(204, 220, 4.6, "#c98a4b", 3)
        + ci(218, 226, 3.4, "#c98a4b", 2.6)
    )
    return b + erpel(158, 228, 1.1, ("ab", "hoch"), offen=True, haelt=("", ci(0, -4, 8, "#c98a4b", 3.6)))


@titel("i14-6")
def _():
    b = himmel("#e3f2ff")
    return (
        b
        + pfau(150, 230, 0.92, (16, 8, 4, 2, 1), (1, 0, 1, 1, 0))
        + r(288, 154, 90, 50, "#fff", 8, 4.6)
        + txt(333, 190, "= 22", 28)
    )


@titel("i14-7")
def _():
    b = (
        nacht(30, 9)
        + ci(330, 60, 22, "#4fa8e0", 0)
        + P("M318 46q10-6 16 2t-6 10-12 2zM334 66q10-4 14 4t-10 8z", "#5fae57", 0)
    )
    b += (
        P("M-6 200Q80 176 170 196T396 186V260H-6Z", "#c4572f", 5)
        + ell(80, 226, 34, 8, "#9c3f1f", 0)
        + ell(330, 218, 24, 6, "#9c3f1f", 0)
    )
    b += rosti(150, 222, 1.12) + funk(172, 60, (12, 22, 32), -20, "#ffd21f")
    return b + txt(280, 118, "01010011", 23, "#fff") + txt(296, 146, "01010100", 23, "#9cc3f0")


@titel("i14-8")
def _():
    b = W("#26364f") + r(-6, 212, 402, 50, "#46525a", 0, 5)
    B8 = ("00100000", "01110000", "11110001", "01111111", "00111110", "00011100", "00010100", "00110110")
    b += r(196, 84, 176, 128, SEHR_DUNKEL, 10, 5) + r(206, 94, 156, 108, "#dff3fd", 3, 3)
    b += "".join(
        r(234 + i * 12.5, 98 + j * 12.5, 12.5, 12.5, S if z == "1" else "#fff", 0, 1.2, "#9aa7b0")
        for j, zz in enumerate(B8)
        for i, z in enumerate(zz)
    )
    return b + adler(102, 232, 1.16, ("ab", "hoch"), headset=True)


@titel("i14-9")
def _():
    b = W("#e2e6ee") + r(-6, 214, 402, 50, "#9aa7b0", 0, 5)
    b += (
        r(226, 58, 96, 156, "#8a3a2f", 4, 5)
        + r(238, 70, 72, 58, "#a5483b", 3, 3.4)
        + r(238, 140, 72, 62, "#a5483b", 3, 3.4)
    )
    b += r(292, 124, 22, 30, GELB, 4, 3.8) + ci(303, 135, 3.4, S, 0) + L("M303 136v8", 3.4)
    b += r(336, 92, 46, 122, SEHR_DUNKEL, 4, 4.6) + "".join(
        r(342, 100 + i * 18, 34, 12, "#5d6b73", 2, 2.4) + ci(370, 106 + i * 18, 2.6, (G, GELB, R_)[i % 3], 0)
        for i in range(6)
    )
    return b + rabe(124, 230, 1.12, ("ab", "hoch"), haelt=("", schluessel(2, 4, 0.95, 62) + schluessel(4, 2, 0.95, 18)))


@titel("i14-10")
def _():
    b = himmel("#fff1c9", "#e9c98a", 218)
    for i, z in enumerate(("0", "1", "10", "11", "100")):
        x = 186 + (i % 3) * 70
        y = 108 + (i // 3) * 56
        b += r(x - 31, y - 22, 62, 42, "#fff", 7, 4.4) + txt(x, y + 10, z, 26)
    b += r(295, 142, 62, 42, "#ffd873", 7, 4.4) + txt(326, 174, "?", 26)
    return b + strauss(80, 238, 1.02)


@titel("i14-11")
def _():
    b = W("#e6f5df") + r(-6, 206, 402, 60, "#c98a4b", 0, 5) + henne(92, 214, 1.12)
    for i, z in enumerate("01001000"):
        x, y = 184 + (i % 4) * 50, 142 + (i // 4) * 48
        b += ell(x, y, 17, 21, "#a8602c" if z == "1" else "#fffdf6", 4) + txt(
            x, y + 7, z, 19, "#fff" if z == "1" else S
        )
    b = b + P("M156 206L164 226H354L362 206Z", "#8d99a1", 4.6) + L("M160 216H358", 3, "#66737b")
    return b + txt(259, 112, "8 Bit = 1 Byte", 20)


@titel("i14-12")
def _():
    b = (
        W("#cfe6f7")
        + P("M210 120L262 60L300 98L330 66L396 130V200H210Z", "#fff", 4.4)
        + r(-6, 188, 402, 80, "#4fa8e0", 0, 4)
    )
    b += P("M24 206Q40 192 90 194H300Q352 192 366 208Q350 230 200 232T24 206Z", "#fff", 4.6)
    b += pinguin(136, 214, 1.1)
    b += r(212, 156, 92, 58, SEHR_DUNKEL, 6, 4.6) + r(220, 163, 76, 44, "#dff3fd", 2, 2.6) + txt(258, 198, "@", 38, B_)
    return b + P("M200 214H316L324 224H192Z", HELL, 4.4)


@titel("i14-13")
def _():
    # Lauro bemalt ein offenes Lapbook: in der Mitte Titel, Brief, Drehscheibe und Leporello, auf den Seiten Klappen
    b = W("#f3e3fa") + r(-6, 212, 402, 50, "#c9a8dc", 0, 5)
    b += P("M244 60L208 74V214L244 204Z", "#8ccbe0", 5) + P("M348 60L384 74V214L348 204Z", "#8ccbe0", 5)
    b += r(244, 60, 104, 144, "#5fb3d1", 0, 5) + r(252, 68, 88, 26, "#fff", 4, 4) + txt(296, 88, "E-Mail", 18, B_)
    b += umschlag(274, 119, 36, -6) + ci(321, 121, 16, GELB, 4) + P("M321 121V105A16 16 0 0 1 337 121Z", "#fff", 3.6)
    b += "".join(P(f"M{x} {150 + d}l13 {-4 * v}v40l-13 {4 * v}Z", "#fff", 3.6) for x, d, v in ((253, 4, 1), (266, 0, -1), (279, 4, 1)))
    b += r(304, 149, 34, 19, "#fff", 3, 3.8) + r(304, 175, 34, 19, GELB, 3, 3.8)
    b += P("M215 92L236 84V118L215 126Z", GELB, 3.8) + P("M215 146L236 140V176L215 183Z", "#fff", 3.8)
    b += P("M356 84L377 92V126L356 118Z", "#fff", 3.8) + P("M356 140L377 146V183L356 176Z", GELB, 3.8)
    pin = Gr("rotate(38)", r(-4, -34, 8, 44, "#b9773f", 3, 3.4) + P("M-7 -34H7L4 -52Q0 -58 -4 -52Z", "#4fa8e0", 3.4))
    return b + laubenvogel(108, 230, 1.2, ("ab", "hoch"), haelt=("", pin), hut=True)


@titel("i14-14")
def _():
    b = W("#ffe9c9") + P("M60 60H396V214H60Z", "#ffd873", 0) + r(-6, 196, 402, 70, "#a5483b", 0, 5)
    b += P("M60 -10V196H-6V-10ZM396 -10V196H340V-10Z", R_, 5) + L(
        "M20 -6V190M40 -6V190M360 -6V190M378 -6V190", 3.4, "#7a0f0a"
    )
    b += kakadu(190, 206, 1.12, ("hoch", "ab"))
    b += (
        P("M242 206L252 142H314L324 206Z", "#8a5a33", 5)
        + r(240, 132, 86, 14, "#b9773f", 3, 4.4)
        + L("M262 132Q256 108 244 104", 5)
        + ci(241, 102, 9, SEHR_DUNKEL, 4)
    )
    return b + "".join(
        P(f"M{x - 24} 256V{y + 24}Q{x - 24} {y} {x} {y}T{x + 24} {y + 24}V256Z", c, 4.6)
        for x, y, c in ((60, 214, "#2b3a4a"), (122, 222, "#8ea6b8"), (300, 220, "#1f7a4d"), (356, 214, "#a06a3c"))
    )


@titel("i14-15")
def _():
    b = W("#e3efe6") + r(-6, 212, 402, 50, "#b9a58b", 0, 5)
    b += (
        r(276, 88, 92, 74, "none", 2, 4, "#9aa7b0").replace("/>", ' stroke-dasharray="9 8"/>')
        + L("M322 78V88M308 88L322 76L336 88", 3, "#9aa7b0")
        + txt(322, 136, "?", 34, "#9aa7b0")
    )
    bild_ = Gr(
        "rotate(-10)",
        r(-38, -30, 76, 58, "#d9a114", 3, 4.6)
        + r(-29, -21, 58, 40, "#8ed6f8", 1, 3)
        + P("M-29 19L-10 -8L4 8L12 -2L29 19Z", "#4f9e45", 3)
        + ci(16, -11, 5, GELB, 0),
    )
    return b + elster(150, 230, 1.18, ("ab", "hoch"), brille=True, haelt=("", bild_))


@titel("i14-16")
def _():
    b = himmel("#e8e3f7", "#a9d977", 218) + P("M262 -6C268 80 262 150 256 224H312C304 150 306 80 316 -6Z", "#8a5a33", 5)
    b += (
        r(236, 74, 100, 112, "#d9a566", 5, 5)
        + P("M224 78L286 40L348 78Z", R_, 5)
        + ci(286, 114, 19, S, 4)
        + r(262, 146, 48, 20, "#fff", 3, 3.4)
        + txt(286, 161, "Xaver", 14)
    )
    b += (
        r(318, 142, 34, 30, GELB, 5, 4.4)
        + L("M325 142V132Q325 122 335 122T345 132V142", 5)
        + ci(335, 154, 4, S, 0)
        + L("M335 156v7", 3.4)
    )
    ei = Gr(
        "rotate(8)",
        ell(0, -8, 17, 22, "#b8e6c1", 4.4)
        + ci(-6, -14, 3, "#5fae57", 0)
        + ci(6, -4, 3.6, "#5fae57", 0)
        + ci(-3, 4, 2.6, "#5fae57", 0),
    )
    return b + kuckuck(118, 232, 1.16, ("ab", "hoch"), haelt=("", ei), blick=(2, 1))


@titel("i14")
def _():
    b = W("#ffe9c9") + r(-6, 210, 402, 50, "#c98a4b", 0, 5) + funkgeraet(286, 214, 1.12, ("01001001", "01000011"), 18)
    return (
        b
        + funk(384, 40, (12, 22, 32), 200)
        + taube(112, 232, 1.2, ("ab", "hoch"), auf=True, haelt=("", umschlag(-4, -8, 42, -12)))
    )


# ================= Vögel für die Leitung, alle 150 mal 170, Füße auf Höhe 158 =================
VOGEL = {
    "taube": lambda: taube(75, 158, 1.02),
    "hahn": lambda: hahn(91, 158, 0.86, ("ab", "ab")),
    "eule": lambda: eule(75, 158, 1.08),
    "eule-zu": lambda: eule(75, 158, 1.08, False),
    "eule-leer": lambda: eule(75, 158, 1.08, leer=True),
    "erpel": lambda: erpel(75, 158, 1.08),
    "pfau": lambda: pfau(75, 158, 0.62, weit=50),
    "pfau-vorn": lambda: pfau(75, 158, 1.2, rad=False),
    "nachtigall": lambda: nachtigall(70, 158, 1.2, kopfhoerer=True),
    "adler": lambda: adler(75, 158, 1.04, headset=True),
    "rabe": lambda: rabe(75, 158, 1.04),
    "strauss": lambda: strauss(75, 158, 0.72),
    "henne": lambda: henne(82, 158, 1.02),
    "pinguin": lambda: pinguin(75, 158, 1.1, muetze_=True),
    "laubenvogel": lambda: laubenvogel(80, 158, 1.1, hut=True),
    "kakadu": lambda: kakadu(75, 158, 1.02),
    "elster": lambda: elster(60, 158, 0.92),
    "kuckuck": lambda: kuckuck(82, 158, 1.06),
    "spatz": lambda: spatz(70, 158, 1.24, hut=True),
    "spatz-helm": lambda: spatz(70, 158, 1.24, helm=True),
    "rosti": lambda: rosti(75, 158, 0.98),
    "toni": lambda: r(100, 26, 17, 132, "#8a5a33", 3, 4.6) + specht(46, 158, 1.02, w=-16),
}
for _n, _f in VOGEL.items():
    TEILE[_n] = (_f, 150, 170)


@teil("himmel", 1080, 400)
def _():
    b = r(-10, -10, 1100, 420, "#d9f1fc", 0, 0) + wolken((150, 66, 0.9), (470, 40, 0.7), (760, 84, 1), (1000, 48, 0.8))
    stadt = "".join(
        (
            frauenkirche(300, 384, 0.8),
            rathaus(470, 384, 0.7),
            olympiaturm(930, 384, 0.9),
            zeltdach(790, 384, 0.5),
            chinaturm(110, 384, 0.7),
            nymphenburg(630, 384, 0.55),
        )
    )
    return b + f'<g opacity=".42">{stadt}</g>' + P("M-10 384H1090V410H-10Z", "#a9d977", 4)


@teil("empfang", 520, 400)
def _():
    b = r(-6, -6, 532, 412, "#ffe9c9", 0, 0) + r(-6, 330, 532, 80, "#c98a4b", 0, 5)
    b += (
        r(300, 34, 176, 116, "#cfeefc", 6, 6)
        + f'<clipPath id="fe"><rect x="303" y="37" width="170" height="110"/></clipPath><g clip-path="url(#fe)">{frauenkirche(392, 152, 0.62)}</g>'
        + L("M388 34V150M300 92H476", 4)
        + r(290, 148, 196, 14, "#a8713f", 3, 4.4)
    )
    b += r(34, 46, 190, 12, "#a8713f", 2, 4.4) + "".join(
        umschlag(66 + i * 44, 32, 38, (-6, 4, -3, 7)[i]) for i in range(4)
    )
    b += funkgeraet(362, 336, 1.62, ("01001001", "01000011", "01001000"), 17) + taube(
        136, 372, 1.86, ("ab", "hoch"), auf=True, blick=(3, 0)
    )
    return b


@teil("modell", 620, 300)
def _():
    """Kommunikationsmodell: Gurrtrud und Pit mit Funkgeräten, Nummern 1 bis 5"""
    geraet = lambda c, s: Gr(
        f"rotate({s * 8})",
        L("M8 -26V-50", 5)
        + r(-13, -26, 26, 46, c, 5, 4.4)
        + r(-7, -19, 14, 11, "#dff3fd", 2, 2.6)
        + L("M-6 0H6M-6 7H6", 2.8),
    )
    b = r(-6, -6, 632, 312, "#d9f1fc", 0, 0) + P("M-6 258H626V306H-6Z", "#a9d977", 5)
    b += taube(98, 268, 1.24, ("ab", "hoch"), auf=True, blick=(2, 0), tasche_=False, haelt=("", geraet("#ffd21f", 1)))
    b += pinguin(522, 268, 1.24, ("hoch", "ab"), blick=(-2, 0), haelt=(geraet("#6bbf3a", -1), ""))
    b += "".join(
        L(f"M{x} {150 - q}Q{x + q * 0.7:.0f} 150 {x} {150 + q}", 5, B_) for x, q in ((236, 14), (254, 24), (272, 34))
    ) + pfeil(306, 150, 372, 150, R_, 7)
    nummer = lambda x, y, n: ci(x, y, 18, GELB, 4.4) + txt(x, y + 8, str(n), 22)
    return b + nummer(98, 72, 1) + nummer(198, 82, 2) + nummer(310, 92, 3) + nummer(422, 82, 4) + nummer(522, 72, 5)


@teil("ankunft", 620, 400)
def _():
    """Auflösung: Spatz Xaver auf dem Mars"""
    b = r(-6, -6, 632, 412, "#1d2b4f", 0, 0)
    import random

    z = random.Random(12)
    b += "".join(ci(z.randrange(0, 620), z.randrange(0, 240), z.choice((1.6, 2, 2.8)), "#fff6d0", 0) for _ in range(46))
    b += ci(516, 78, 34, "#4fa8e0", 0) + P("M496 58q16-10 26 2t-10 16-20 4zM522 88q16-6 22 6t-16 12z", "#5fae57", 0)
    b += (
        P("M-6 290Q120 252 270 282T626 262V406H-6Z", "#c4572f", 5)
        + ell(120, 340, 50, 11, "#9c3f1f", 0)
        + ell(500, 316, 38, 9, "#9c3f1f", 0)
        + ell(350, 376, 30, 7, "#9c3f1f", 0)
    )
    b += rosti(420, 340, 1.5, freut=True) + spatz(
        180,
        356,
        1.7,
        ("ab", "hoch"),
        helm=True,
        offen=True,
        haelt=(
            "",
            Gr(
                "rotate(8)",
                L("M0 40V-40", 7)
                + L("M0 40V-40", 3, "#c9d3d8")
                + P("M2 -38H48V-8H2Z", "#fff", 3.8)
                + txt(25, -16, "XAVER", 13, B_),
            ),
        ),
    )
    return b


@teil("urkunde", 452, 150)
def _():
    b = L("M-6 136H458", 5)
    for f, x, k in (
        (hahn, 64, 0.62),
        (taube, 136, 0.74),
        (pinguin, 210, 0.66),
        (eule, 276, 0.68),
        (erpel, 342, 0.66),
        (spatz, 404, 0.76),
    ):
        b += f(x, 134, k)
    return b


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

"""Bilder für Modul 2.8.4 (Justina will zum Mond): die Mäuse der Weltraum-AG, Titelbilder, Übersicht mit Rakete.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-8-4-maeuse.py                  alles
                               python3 erzeuger/bilder-2-8-4-maeuse.py i284-3 justina   nur diese Bilder

Ergebnis:
  bilder/informatik/i284.svg, i284-1.svg …   Titelbilder der Kacheln
  bilder/maeuse/*.svg                        Himmel, Rakete, Szenen und Gegenstände
  bilder/figuren/justina.svg, flitz.svg …    die Mäuse einzeln

Die Bausteine kommen aus bilder-2-6-1.py und den Dateien, die dort geladen werden, Browserfenster und Programmtext aus
bilder-2-8-4.py. Dort stehen auch die Zeichnungen in den Stunden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Jede Maus steht mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu284 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder261", Path(__file__).with_name("bilder-2-6-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
# Browserfenster, Programmtext und Rakete aus dem Skript für die Zeichnungen in den Stunden
WEB = {}
exec(
    Path(__file__)
    .with_name("bilder-2-8-4.py")
    .read_text("utf-8")
    .split("# ================= Zeichnungen in den Stunden")[0],
    WEB,
)
fenster, mono, code, mb, strich, haken, nr = (
    WEB[n] for n in ("fenster", "mono", "code", "mb", "strich", "haken", "nr")
)
planet, geraeteinhalt, clip, tisch, strahl, stift = (
    WEB[n] for n in ("planet", "inhalt", "clip", "tisch", "strahl", "stift")
)
sys.argv = ["x"] + _dazu284
nur = _dazu284
ORDNER = Path("bilder/maeuse")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

KAESE, KAESE_D, KAESE_H = "#ffd23f", "#e0a21c", "#ffe98a"
ROSA, ROSA_D = "#f7a8b0", "#d97684"


# ================= Die Mäuse =================
# Fell, dunkler Schatten, heller Bauch, Ärmel
MAUS = {
    "justina": ("#d9c3a5", "#b0946f", "#f7ead6", SCHULBLAU),
    "flitz": ("#8d9aa5", "#66737d", "#d5dde2", "#ffd23f"),
    "klecks": ("#b98156", "#8e5c36", "#efd3b4", "#ffffff"),
    "ohrlando": ("#b9b4cf", "#8d86a8", "#e9e6f3", "#2f6f4a"),
    "kruemel": ("#f0c67a", "#c9974a", "#fff0cf", "#d8342a"),
}
MAUSARM = {
    "huefte": "M27 -66C52 -66 58 -42 36 -32",
    "winkt": "M27 -66C48 -68 64 -84 62 -110",
    "zeigt": "M27 -66C48 -72 64 -74 84 -84",
    "hoch": "M27 -68C46 -84 56 -108 54 -136",
    "vor": "M28 -64C46 -52 34 -38 14 -42",
    "haengt": "M28 -66C42 -52 42 -38 36 -24",
    "haelt": "M28 -64C46 -50 58 -54 68 -66",
    "jubel": "M27 -68C54 -74 76 -92 80 -122",
}


def handpunkt(pose):
    z = MAUSARM[pose].replace("C", " ").replace("M", " ").split()
    return float(z[-2]), float(z[-1])


def mausarm(d, farbe, ex, ey, stulpe=""):
    b = L(d, 18.5) + L(d, 10.5, farbe)
    return b + ci(ex, ey, 7.6, ROSA, 3.4)


def schuh(x, y, farbe, s=1):
    return Gr(
        f"translate({x} {y}) scale({s} 1)",
        P("M-13 -9C-14 -3 -14 3 -13 6H20C23 -2 10 -5 5 -10Z", farbe, 3.6)
        + P("M-14 5H20Q21 11 16 11H-10Q-15 11 -14 5Z", "#fff", 3)
        + L("M2 -5l6 3M-2 -2l6 3", 2.2, "#fff"),
    )


def mond(x, y, k=1, f=KAESE):
    """Mondsichel"""
    return Gr(f"translate({x} {y}) scale({k})", P("M4 -11A11.5 11.5 0 1 0 11 5A9 9 0 0 1 4 -11Z", f, 2.6))


def maus(
    x,
    y,
    k=1,
    wer="justina",
    arme=("huefte", "winkt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    spiegel=False,
    augen="auf",
    vorn="",
    hinten="",
    kopf=0,
    schwanz=True,
    fuesse=True,
    hut=True,
):
    """Eine Maus von vorne. arme: links und rechts im Bild, siehe MAUSARM. haelt: Zeichnung in der Hand"""
    f, fd, fh, aermel = MAUS[wer]
    b = hinten
    if schwanz:
        w = "M26 -12C62 -4 92 -22 82 -50C76 -68 88 -84 102 -78"
        b += L(w, 10) + L(w, 4.6, ROSA)
    # Körper
    k_ = "M-24 -84C-40 -62 -44 -30 -36 -8C-26 3 26 3 36 -8C44 -30 40 -62 24 -84Z"
    b += P(k_, f, 4.6)
    b += P("M-14 -70C-25 -52 -27 -26 -21 -7C-12 -1 12 -1 21 -7C27 -26 25 -52 14 -70Z", fh, 0)
    innen = lambda t: f'<clipPath id="k{wer}"><path d="{k_}"/></clipPath><g clip-path="url(#k{wer})">{t}</g>'
    if wer == "justina":
        # Jacke der Obermaus: Knöpfe und Kragen
        b += innen(P("M-60 -90H60V-16C30 -8 -30 -8 -60 -16Z", SCHULBLAU, 4.2)) + P(k_, "none", 4.6)
        b += L("M0 -74V-12", 3.4)
        b += "".join(ci(s * 9, q, 3.4, KAESE, 2) for s in (-1, 1) for q in (-56, -40, -24))
        b += P("M-26 -82L-4 -66L-14 -50L-30 -68ZM26 -82L4 -66L14 -50L30 -68Z", "#15607f", 3.2)
        b += P("M-22 -80C-10 -70 10 -70 22 -80L16 -68C8 -62 -8 -62 -16 -68Z", SCHULROT, 3.4)
        b += P("M-2 -66L8 -46L-1 -44L-8 -64Z", SCHULROT, 3)
    elif wer == "flitz":
        b += innen(P("M-60 -90H60V-22C30 -16 -30 -16 -60 -22Z", KAESE, 4.2)) + P(k_, "none", 4.6)
        b += P("M5 -66L-12 -42H-2L-7 -24L13 -50H2Z", "#e8483b", 3)
    elif wer == "klecks":
        kittel = P("M-60 -90H60V-6H-60Z", "#fff", 0) + ci(-20, -30, 8, "#e0527a", 0) + ci(17, -54, 6.5, "#4fa8ef", 0)
        kittel += ci(20, -20, 9, "#8ed32b", 0) + ci(-12, -58, 5, KAESE, 0) + ci(-4, -16, 5, "#8a5bd0", 0)
        b += innen(kittel + L("M-60 -6H60", 4)) + P(k_, "none", 4.6) + L("M0 -76V-6", 2.6, "#9aa7b0")
        b += "".join(ci(5, q, 2, "#5a666c", 0) for q in (-62, -46, -30))
    elif wer == "ohrlando":
        b += innen(P("M-60 -90H60V-18C30 -11 -30 -11 -60 -18Z", "#2f6f4a", 4.2)) + P(k_, "none", 4.6)
        b += L("M-15 -44v10M-7.5 -52v26M0 -58v38M7.5 -50v22M15 -43v8", 3.6, "#d8f0c8")
    elif wer == "kruemel":
        b += innen(P("M-60 -90H60V-14C30 -7 -30 -7 -60 -14Z", "#d8342a", 4.2)) + P(k_, "none", 4.6)
        b += P("M-17 -36H17L13 -18H-13Z", "#b3261d", 3) + L("M-7 -70V-54M7 -70V-54", 3, "#fff")
    # Füße
    if fuesse:
        if wer == "flitz":
            b += schuh(-19, -6, SCHULGRUEN, -1) + schuh(19, -6, SCHULGRUEN, 1)
        else:
            for s in (-1, 1):
                b += ell(s * 19, -3, 18, 8.5, ROSA, 3.8) + L(f"M{s * 24} -7v5M{s * 31} -5v4", 2.2, ROSA_D)
    # Arme: „vor“ liegt vor dem Bauch, die anderen hinter dem Kopf
    arm = {}
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if not a:
            continue
        ax, ay = handpunkt(a)
        z = (Gr(f"translate({s * ax} {ay})", h) if h else "") + Gr(f"scale({s} 1)", mausarm(MAUSARM[a], aermel, ax, ay))
        arm[a in ("vor", "haelt")] = arm.get(a in ("vor", "haelt"), "") + z
    b += arm.get(False, "")
    # Ohren
    gross = wer == "ohrlando"
    ox, oy, oq = (52, -152, 38) if gross else (40, -150, 27)
    t = ""
    for s in (-1, 1):
        t += ci(s * ox, oy, oq, f, 4.6) + ci(s * (ox - 1), oy + 1, oq * 0.62, ROSA, 0)
        if wer == "klecks" and s > 0:
            t += P("M46 -176C56 -178 66 -166 60 -158C54 -152 44 -160 46 -176Z", "#4fa8ef", 0) + ci(
                s * ox, oy, oq, "none", 4.6
            )
    # Kopf
    kopf_ = "M0 -156C26 -156 43 -138 45 -114C47 -90 26 -77 0 -77S-47 -90 -45 -114C-43 -138 -26 -156 0 -156Z"
    t += P(kopf_, f, 4.6)
    t += P("M0 -108C16 -108 28 -101 27 -92C25 -82 12 -79 0 -79S-25 -82 -27 -92C-28 -101 -16 -108 0 -108Z", fh, 0)
    if wer == "ohrlando":
        t += "".join(
            ci(s * 17, -119, 14.5, "#22303b", 4) + L(f"M{s * 17 - 7} -124l5 -4", 2.8, "#8b969b") for s in (-1, 1)
        )
        t += L("M-3 -121H3M-31 -122L-43 -126M31 -122L43 -126", 3.6)
    else:
        for s in (-1, 1):
            if augen == "zu":
                t += L(f"M{s * 16 - 9} -115Q{s * 16} -126 {s * 16 + 9} -115", 4)
                continue
            t += ell(s * 16, -119, 12, 14.5, "#fff", 3.6)
            t += ci(s * 15 + blick[0] * 3.6, -117 + blick[1] * 4, 6.6, "#160b05", 0)
            t += ci(s * 15 + blick[0] * 3.6 - 2, -120 + blick[1] * 4, 2.3, "#fff", 0)
            if wer == "justina":
                t += L(f"M{s * 25} -128l{s * 6} -4M{s * 27.500} -123l{s * 7} -1", 2.6)
            if wer == "flitz":
                t += L(f"M{s * 6} -134L{s * 26} -138", 4.4)
    # Schnauze
    t += L("M-24 -95L-50 -101M-24 -91L-50 -90M24 -95L50 -101M24 -91L50 -90", 2)
    zahn = P("M-6 -89H0V-80.500H-6ZM0 -89H6V-80.500H0Z", "#fff", 2.2)
    if mund == "offen":
        t += P("M-14 -95Q0 -90 14 -95Q14 -76 0 -76Q-14 -76 -14 -95Z", "#8c1f14", 3.2) + P(
            "M-6 -92.500H0V-85H-6ZM0 -92.500H6V-85H0Z", "#fff", 1.8
        )
    elif mund == "o":
        t += ell(0, -87, 6.5, 7.5, "#8c1f14", 3)
    elif mund == "streng":
        t += L("M-12 -86Q0 -93 12 -86", 3.4)
    elif mund == "denkt":
        t += L("M-9 -88Q1 -92 10 -86", 3.4)
    else:
        t += zahn + L("M-15 -94Q-8 -85 0 -91Q8 -85 15 -94", 3.4)
    t += P(
        "M-8 -106C-8 -112 8 -112 8 -106C7 -100 3 -97 0 -97S-7 -100 -8 -106Z", ROSA_D if wer != "ohrlando" else ROSA, 3
    )
    # Kopfbedeckung
    if hut:
        if wer == "justina":
            t += P("M-31 -146C-42 -170 -20 -182 0 -182S42 -170 31 -146C14 -154 -14 -154 -31 -146Z", "#fff", 4.2)
            t += P("M-32 -146C-14 -155 14 -155 32 -146L31 -137C14 -146 -14 -146 -31 -137Z", SCHULBLAU, 3.8)
            t += P("M-27 -139C-10 -147 10 -147 27 -139C20 -130 -20 -130 -27 -139Z", "#22303b", 3.4)
            t += mond(0, -166, 0.8)
        elif wer == "flitz":
            t += P("M-37 -143C-14 -156 14 -156 37 -143L41 -133C16 -147 -16 -147 -41 -133Z", SCHULGRUEN, 3.8)
        elif wer == "klecks":
            t += P(
                "M-34 -144C-50 -162 -22 -186 14 -178C42 -172 46 -152 32 -145C12 -154 -14 -154 -34 -144Z", "#8a5bd0", 4.2
            )
            t += L("M0 -181L4 -191", 6) + L("M0 -181L4 -191", 2, "#8a5bd0")
        elif wer == "ohrlando":
            t += L("M-44 -134C-36 -170 36 -170 44 -134", 11) + L("M-44 -134C-36 -170 36 -170 44 -134", 5, "#4d5b64")
            t += "".join(ell(s * 46, -124, 8.5, 14, "#39464e", 4) for s in (-1, 1))
            t += (
                L("M-47 -112C-46 -92 -36 -84 -22 -84", 6.5)
                + L("M-47 -112C-46 -92 -36 -84 -22 -84", 2.4, "#4d5b64")
                + ell(-18, -84, 6, 4.6, "#39464e", 3)
            )
    b += Gr(f"rotate({kopf} 0 -84)", t) + arm.get(True, "")
    return an(x, y, k, b + vorn, spiegel)


# ================= Was die Mäuse in der Pfote halten =================
def handy(x=0, y=0, k=1, w=0, innen="#cfeefc", b=""):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        r(-14, -25, 28, 50, "#22303b", 6, 4) + r(-10, -19, 20, 35, innen, 2, 0) + ci(0, 20.5, 2, "#8b969b", 0) + b,
    )


def pinsel(w=0, farbe="#e0527a", k=1):
    return Gr(
        f"rotate({w}) scale({k})",
        r(-4, -34, 8, 52, "#c98a4b", 4, 3.6)
        + r(-6.5, -46, 13, 14, "#c3ccd1", 2, 3.6)
        + P("M-7 -46H7C10 -58 4 -66 0 -74C-4 -66 -10 -58 -7 -46Z", farbe, 3.6),
    )


def stoppuhr(k=1, w=0):
    return Gr(
        f"rotate({w}) scale({k})",
        r(-4, -27, 8, 9, "#8b969b", 2, 3.4)
        + r(-8, -33, 16, 8, "#e8483b", 3, 3.4)
        + ci(0, 0, 19, KAESE, 4)
        + ci(0, 0, 12.5, "#fff", 3)
        + L("M0 1V-7M0 1L5 4", 3),
    )


def lupe_(k=1, w=0):
    return Gr(
        f"rotate({w}) scale({k})",
        L("M0 6V-10", 10)
        + L("M0 6V-10", 4.6, "#c98a4b")
        + ci(0, -28, 18, "#dff3fd", 5)
        + L("M-8 -34q3 -6 9 -6", 3, "#fff"),
    )


def kaese(x=0, y=0, k=1, w=0):
    """Ein Stück Käse mit Löchern"""
    b = P("M-30 10L18 -20Q32 -14 32 2V10Z", KAESE_H, 4) + r(-30, 10, 62, 20, KAESE, 2, 4)
    b += "".join(
        ell(cx, cy, a, c, KAESE_D, 0)
        for cx, cy, a, c in ((-14, 20, 5, 4.5), (6, 18, 4, 3.6), (22, 22, 4.5, 4), (12, -4, 4.5, 3))
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def laptop(x=0, y=0, k=1, zeichen_="</>"):
    """Aufgeklappt, man sieht die Rückseite mit dem Zeichen der Weltraum-AG"""
    b = P("M-34 -44H34L38 0H-38Z", "#5a666c", 4) + r(-44, -1, 88, 8, "#8b969b", 4, 3.8)
    return Gr(
        f"translate({x} {y}) scale({k})", b + (mono(0, -15, zeichen_, 19, KAESE, 0.5) if zeichen_ else mond(0, -22, 1))
    )


def fahne(farbe=SCHULROT, k=1):
    return Gr(
        f"scale({k})",
        L("M0 12V-62", 8)
        + L("M0 12V-62", 3.6, "#c98a4b")
        + P("M2 -62C16 -70 26 -54 42 -62V-34C26 -26 16 -42 2 -34Z", farbe, 3.8)
        + mond(20, -48, 0.7, "#fff"),
    )


def stock():
    """Langstock, wie ihn blinde Menschen benutzen"""
    return (
        L("M0 -30L16 46", 8)
        + L("M0 -30L16 46", 3.6, "#fff")
        + L("M13 32L16 46", 3.6, "#e8483b")
        + L("M0 -30L-2 -40", 8)
    )


# ================= Kater Ex: kommt immer unangekündigt =================
KATER, KATER_D, KATER_H = "#6b6a86", "#494860", "#c9c8dc"


def katerkopf(blick=(0, 0), mund="schlau"):
    """Mitte im Ursprung, etwa 120 breit"""
    b = ""
    for s in (-1, 1):
        b += P(f"M{s * 52} -16L{s * 50} -72L{s * 12} -46Z", KATER, 4.6) + P(
            f"M{s * 44} -30L{s * 43.500} -56L{s * 24} -44Z", ROSA, 0
        )
    kopf_ = "M0 -52C36 -52 60 -30 60 -2C60 28 34 44 0 44S-60 28 -60 -2C-60 -30 -36 -52 0 -52Z"
    b += P(kopf_, KATER, 4.6)
    b += "".join(
        P(d, KATER_D, 0)
        for d in (
            "M-9 -51L0 -26L9 -51Z",
            "M-27 -47L-18 -28L-13 -50Z",
            "M27 -47L18 -28L13 -50Z",
            "M-59 4L-40 6L-57 14Z",
            "M59 4L40 6L57 14Z",
        )
    )
    b += P("M0 6C22 6 34 14 32 25C28 38 14 41 0 41S-28 38 -32 25C-34 14 -22 6 0 6Z", KATER_H, 0) + P(kopf_, "none", 4.6)
    for s in (-1, 1):
        b += ell(s * 23, -10, 15, 13, "#d9e85a", 4)
        b += ell(s * 23 + blick[0] * 4, -9 + blick[1] * 3, 3.6, 10, "#111", 0)
        # müde Lider
        b += P(
            f"M{s * 23 - 17} -12C{s * 23 - 14} -28 {s * 23 + 14} -28 {s * 23 + 17} -12Q{s * 23} {-19 if s > 0 else -15} {s * 23 - 17} -12Z",
            KATER,
            3.8,
        )
    b += L("M-34 18L-68 12M-34 24L-68 26M34 18L68 12M34 24L68 26", 2)
    b += P("M-8 8C-8 3 8 3 8 8C7 14 3 17 0 17S-7 14 -8 8Z", "#d97684", 3)
    if mund == "schlau":
        b += L("M0 17V23M-22 21Q-10 32 0 24Q12 34 26 18", 3.6) + P("M11 27.500L14.500 36L18 25Z", "#fff", 2.4)
    else:
        b += L("M0 17V23M-16 31Q-8 23 0 24Q8 23 16 31", 3.6)
    return b


def kater(x, y, k=1, blatt="Ex", blick=(0, 0), mund="schlau", spiegel=False):
    """Er hält ein Blatt vor sich. (x, y) ist die Mitte der unteren Kante"""
    b = L("M34 -14C86 -10 96 -50 78 -80C70 -96 80 -112 96 -108", 21) + L(
        "M34 -14C86 -10 96 -50 78 -80C70 -96 80 -112 96 -108", 12.5, KATER
    )
    b += L("M80 -40l12 6M77 -64l12 -3", 5, KATER_D)
    b += P("M-40 0C-52 -40 -44 -84 -24 -100H24C44 -84 52 -40 40 0Z", KATER, 4.6)
    b += "".join(ell(s * 22, -4, 22, 10, KATER_H, 4) for s in (-1, 1))
    b += Gr("translate(0 -132)", katerkopf(blick, mund))
    if blatt:
        z = (
            r(-43, -92, 86, 76, "#fff", 4, 4.6)
            + txt(0, -62, blatt, 30 if len(blatt) < 4 else 25, SCHULROT)
            + strich(-31, -46, 62, "#9aa7b0", 4)
            + strich(-31, -35, 48, "#9aa7b0", 4)
        )
        b += Gr("rotate(-4 0 -54)", z)
        b += "".join(
            ell(s * 43, -56 - s * 3, 9, 13, KATER, 4.2) + L(f"M{s * 40} -62h{s * 6}M{s * 40} -55h{s * 6}", 2.4, KATER_D)
            for s in (-1, 1)
        )
    return an(x, y, k, b, spiegel)


# ================= Die Rakete =================
def flamme(k=1):
    return Gr(
        f"scale(1 {k})",
        P("M-17 0C-34 26 -14 44 -9 58C-6 46 -3 60 0 74C3 60 6 46 9 58C14 44 34 26 17 0Z", "#ff8a2b", 4.2)
        + P("M-9 0C-15 18 -5 28 0 46C5 28 15 18 9 0Z", KAESE_H, 0),
    )


def rakete(x, y, k=1, w=0, feuer=0, voll=0, wer="justina", fenster_=True, offen=False):
    """Die Rakete der Weltraum-AG. (x, y) ist die Mitte unten. voll: so viele von 14 Stücken Käse sind im Tank.
    offen: Der Tank ist ein Loch, die Webseite füllt ihn selbst"""
    b = Gr("translate(0 -6)", flamme(feuer)) if feuer else ""
    # Flossen
    b += P("M-30 -62C-56 -46 -62 -20 -60 4L-28 -14ZM30 -62C56 -46 62 -20 60 4L28 -14Z", SCHULROT, 4.8)
    rumpf = "M0 -204C34 -172 42 -128 40 -86C39 -52 34 -26 26 -6H-26C-34 -26 -39 -52 -40 -86C-42 -128 -34 -172 0 -204Z"
    tank = "M-12 -88H12Q19 -88 19 -81V-33Q19 -26 12 -26H-12Q-19 -26 -19 -33V-81Q-19 -88 -12 -88Z"
    b += P(rumpf + tank, "#fff", 5, e='fill-rule="evenodd"') if offen else P(rumpf, "#fff", 5)
    b += f'<clipPath id="rk"><path d="{rumpf}"/></clipPath>' + f'<g clip-path="url(#rk)">'
    b += P("M-60 -210H60V-160C20 -150 -20 -150 -60 -160Z", SCHULROT, 4.4) + P(
        "M18 -210C40 -150 44 -60 22 0H60V-210Z", "#0b2a3a", 0
    ).replace("/>", ' opacity=".09"/>')
    b += "</g>" + P(rumpf, "none", 5)
    # Fenster mit Pilotin
    if fenster_:
        b += ci(0, -124, 24, "#bfe6f7", 5)
        if wer:
            b += (
                f'<clipPath id="rf"><circle cx="0" cy="-124" r="21.500"/></clipPath><g clip-path="url(#rf)">'
                + maus(0, -64, 0.52, wer, ("", ""), schwanz=False, fuesse=False)
                + "</g>"
                + ci(0, -124, 24, "none", 5)
            )
    # Tank mit Käse
    b += P(tank, "none", 4.2) if offen else r(-19, -88, 38, 62, "#eaf6ff", 7, 4.2)
    if voll:
        h = 55 * voll / 14
        b += (
            f'<clipPath id="tk"><rect x="-16" y="-85" width="32" height="56" rx="5"/></clipPath><g clip-path="url(#tk)">'
            + r(-17, -29 - h, 34, h + 2, KAESE, 0, 0)
        )
        b += (
            "".join(
                ell(cx, cy, 3.6, 3, KAESE_D, 0)
                for cx, cy in ((-8, -36), (7, -42), (-4, -52), (9, -60), (-9, -67), (4, -76))
                if cy > -29 - h + 4
            )
            + L(f"M-17 {-29 - h:.1f}H17", 2.6, KAESE_D)
            + "</g>"
            + r(-19, -88, 38, 62, "none", 7, 4.2)
        )
    b += P("M-24 -6H24L18 4H-18Z", "#5a666c", 4.4)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


# ================= Figuren einzeln =================
K5 = (-96, -190, 206, 204)
M = lambda wer, *a, **o: lambda: maus(0, 0, 1, wer, *a, **o)
figur("justina", *K5)(M("justina"))
figur("justina-zeigt", *K5)(M("justina", ("huefte", "zeigt"), blick=(1, 0.2), mund="offen"))
figur("justina-denkt", *K5)(M("justina", ("huefte", "vor"), blick=(0.6, -1), mund="denkt"))
figur("justina-jubelt", *K5)(M("justina", ("jubel", "jubel"), blick=(0, -0.6), mund="offen"))
figur("justina-streng", *K5)(M("justina", ("huefte", "huefte"), mund="streng"))
figur("flitz", *K5)(M("flitz", ("huefte", "haelt"), ("", Gr("translate(4 -18)", stoppuhr(0.92, 12))), blick=(1, 0.3)))
figur("flitz-ruft", *K5)(M("flitz", ("huefte", "jubel"), blick=(1, 0), mund="offen"))
figur("klecks", -96, -196, 206, 210)(M("klecks", ("huefte", "winkt"), ("", pinsel(14))))
figur("klecks-denkt", -96, -196, 206, 210)(M("klecks", ("huefte", "vor"), blick=(0.8, -1), mund="denkt"))
figur("ohrlando", -100, -196, 214, 210)(M("ohrlando", ("vor", "haelt"), ("", Gr("translate(2 14)", stock()))))
figur("ohrlando-funkt", -100, -196, 214, 210)(M("ohrlando", ("huefte", "zeigt"), mund="offen"))
figur("kruemel", *K5)(M("kruemel", ("huefte", "haelt"), ("", handy(2, -20, 0.95, 10)), blick=(1, 0.5)))
figur("kruemel-kaese", *K5)(M("kruemel", ("vor", "vor"), vorn=kaese(0, -44, 0.9, -4), blick=(0, 1), mund="offen"))
figur("kater-ex", -84, -212, 200, 220)(lambda: kater(0, 0))


def crew(x, y, k=1):
    """Alle fünf nebeneinander, Justina in der Mitte, Krümel vorne"""
    b = maus(-154, 0, 0.94, "flitz", ("huefte", "jubel"), blick=(1, 0), schwanz=False)
    b += maus(152, 0, 0.94, "ohrlando", ("haengt", "huefte"), schwanz=False)
    b += maus(-76, 4, 0.94, "klecks", ("haengt", "winkt"), ("", pinsel(10, k=0.9)), schwanz=False)
    b += maus(0, 2, 1.04, "justina", ("huefte", "huefte"), schwanz=False)
    return an(x, y, k, b + maus(72, 14, 0.66, "kruemel", ("huefte", "jubel"), mund="offen", schwanz=False))


teil("crew", 480, 232)(lambda: crew(236, 208, 1))
teil("rakete", 150, 226)(lambda: rakete(75, 216, 1, offen=True))
teil("feuer", 70, 86)(lambda: Gr("translate(35 4)", flamme(1)))
teil("kaese", 72, 58)(lambda: kaese(35, 26, 1))
teil("kater", 150, 128)(lambda: Gr("translate(75 80)", katerkopf()))


# Kopf oder Körper? Die andere Hälfte der Maus ist blass
def haelfte(name, y, h):
    def zeichne():
        g = maus(78, 172, 0.9, "justina", ("huefte", "haengt"), schwanz=False)
        return f'<g opacity=".2">{g}</g>' + clip(name, f"M-10 {y}h160v{h}h-160Z", g)

    teil(name, 156, 180)(zeichne)


haelfte("kopf", -10, 110)
haelfte("koerper", 100, 90)


@teil("fallschirm", 160, 110)
def _():
    b = L("M12 58L74 106M56 62L78 106M104 62L82 106M148 58L86 106", 3)
    b += P("M8 58C10 6 150 6 152 58C140 48 122 48 112 58C100 48 60 48 48 58C38 48 20 48 8 58Z", KAESE, 4.6)
    return b + "".join(
        ell(x, y, a, c, KAESE_D, 0) for x, y, a, c in ((50, 34, 8, 6), (92, 28, 10, 7), (124, 42, 6, 5), (72, 46, 5, 4))
    )


# ================= Titelbilder =================
sterne_ = lambda *K: "".join(ci(x, y, q, "#fff", 0) for x, y, q in K)
NACHT = "#1c2a5e"


def kaesemond(
    x,
    y,
    q,
    loecher=(
        (-0.35, -0.3, 0.2),
        (0.3, -0.45, 0.13),
        (0.45, 0.1, 0.2),
        (-0.1, 0.3, 0.24),
        (-0.6, 0.25, 0.11),
        (0.1, -0.05, 0.09),
    ),
):
    b = ci(x, y, q, KAESE, 5) + clip(
        f"km{int(x)}",
        f"M{x - q} {y}a{q} {q} 0 1 0 {2 * q} 0a{q} {q} 0 1 0 {-2 * q} 0Z",
        ci(x + q * 0.35, y + q * 0.3, q * 1.15, "none", q * 0.34, KAESE_D).replace("/>", ' opacity=".35"/>'),
    )
    b += "".join(ell(x + a * q, y + c * q, d * q, d * q * 0.86, KAESE_D, 3) for a, c, d in loecher)
    return b + ci(x, y, q, "none", 5)


def grau(b):
    """Dieselbe Zeichnung ohne Farbe: eine graue Maus"""
    import re

    def f(m):
        q = [int(m[1][i : i + 2], 16) for i in (0, 2, 4)]
        g = round(0.3 * q[0] + 0.59 * q[1] + 0.11 * q[2])
        return m[0] if g < 40 else f"#{min(255, g + 18):02x}" + f"{min(255, g + 22):02x}{min(255, g + 26):02x}"

    b = re.sub(r"#([0-9a-fA-F]{6})\b", f, b)
    return re.sub(r'id="k(\w+)"|url\(#k(\w+)\)', lambda m: f'id="g{m[1]}"' if m[1] else f"url(#g{m[2]})", b)


def marke(x, y, s, g=17, f="#22303b", c=KAESE):
    """Schildchen mit Programmtext, (x, y) ist die Mitte"""
    w = mb(s, g) + 20
    return r(x - w / 2, y - g * 0.95, w, g * 1.7, f, 7, 4) + mono(x, y + g * 0.32, s, g, c, 0.5)


def loch(x, y, b=62, h=66):
    """Mauseloch, (x, y) ist die Mitte unten"""
    return f"M{x - b / 2} {y}V{y - h + b / 2}A{b / 2} {b / 2} 0 0 1 {x + b / 2} {y - h + b / 2}V{y}Z"


@titel("i284")
def _():
    """Links unten steht auf der Klassenseite das Schild mit dem Namen der Geschichte, oben links die Überschrift"""
    b = W(NACHT) + sterne_(
        (250, 40, 2), (226, 96, 2.5), (372, 60, 2.4), (384, 120, 2), (212, 150, 2), (20, 84, 2), (196, 70, 1.8)
    )
    b += kaesemond(298, 314, 158, ((-0.5, -0.62, 0.13), (0.42, -0.7, 0.12), (0.12, -0.52, 0.1), (-0.2, -0.45, 0.07)))
    b += Gr("translate(334 160)", fahne(SCHULROT, 0.95)) + maus(
        280, 166, 0.72, "justina", ("huefte", "jubel"), mund="offen", blick=(0, -0.6)
    )
    b += (
        fenster(22, 78, 166, 118, "#fff", tab=62, adr=False)
        + code(36, 126, [("<h1>", "t")], 16)
        + code(50, 148, [("Zum Mond!", "x")], 16)
    )
    return b + code(36, 170, [("</h1>", "t")], 16)


@titel("i284-1")
def _():
    b = strahl("#bfe3a4", "#cdeab6") + fenster(18, 74, 262, 172, NACHT, tab=100)
    b += clip(
        "a1",
        "M20 118H160L128 244H20Z",
        sterne_((36, 134, 2.5), (112, 140, 2), (44, 214, 2), (110, 224, 2.5)) + rakete(80, 236, 0.46, 12, 0.8),
    )
    b += clip(
        "a2",
        "M160 118H278V244H128Z",
        r(110, 110, 180, 150, "#fff", 0, 0)
        + code(168, 141, [("<h1>", "t")], 14)
        + code(176, 160, [("Rakete", "x")], 14)
        + code(160, 179, [("</h1>", "t")], 14)
        + code(154, 201, [("<img ", "t"), ("src", "a")], 14)
        + code(150, 222, [("=", "t"), ('"rakete.jpg"', "w")], 13.5),
    )
    b += L("M160 118L128 246", 5) + L("M20 117H278", 3.5) + r(18, 74, 262, 172, "none", 11, 5)
    return b + maus(
        326,
        246,
        0.86,
        "justina",
        ("haelt", "huefte"),
        (Gr("translate(-6 -16)", lupe_(1.25, -24)), ""),
        blick=(-1, 0.4),
        schwanz=False,
    )


@titel("i284-2")
def _():
    b = W("#cfe9ff") + P("M-9 226Q90 214 200 220T400 214V260H-9Z", "#7cc957", 4.5)
    b += "".join(
        L(d, 9) + L(d, 4, "#d9a05a")
        for d in ("M66 234V104", "M124 234V104", "M66 192H124", "M66 150H124", "M66 192L124 150", "M66 234L124 192")
    ) + r(56, 98, 84, 11, "#d9a05a", 2, 4)
    b += maus(96, 98, 0.0001, "kruemel") + rakete(204, 238, 0.9, wer="", fenster_=False)
    b += (
        mono(204, 94, "<head>", 12.5, "#fff", 0.5)
        + r(176, 110, 56, 22, "#fff", 0, 0)
        + mono(204, 130, "<body>", 14, "#0b5aa8", 0.5)
    )
    helm = P("M-34 -140C-36 -176 36 -176 34 -140Z", KAESE, 4.2) + r(-42, -145, 84, 10, KAESE, 5, 4)
    b += maus(84, 98, 0.36, "kruemel", ("huefte", "jubel"), hut=False, vorn=helm, schwanz=False)
    return b + maus(
        318, 246, 0.86, "justina", ("huefte", "zeigt"), blick=(1, -0.4), mund="offen", spiegel=True, schwanz=False
    )


@titel("i284-3")
def _():
    b = W("#ffe39a") + Gr(
        "rotate(-5 80 160)",
        r(20, 86, 98, 134, "#fff", 5, 5)
        + "".join(
            strich(30, y, w, "#6f7b82", 5)
            for y, w in zip(range(99, 216, 10), (78, 74, 78, 70, 78, 76, 68, 78, 73, 78, 74, 46))
        ),
    )
    b += P("M124 146H144V132L166 157L144 182V168H124Z", "#e8483b", 4.6)
    b += Gr(
        "rotate(4 224 160)",
        r(174, 82, 106, 146, "#fff", 5, 5)
        + r(184, 93, 66, 12, "#0b5aa8", 3, 0)
        + strich(184, 116, 84)
        + strich(184, 127, 60)
        + r(184, 139, 44, 9, "#0b5aa8", 3, 0)
        + "".join(ci(189, y, 4, "#e8483b", 0) + strich(200, y, w) for y, w in ((160, 62), (174, 46)))
        + "".join(
            txt(189, y + 5, str(i), 13, "#1f6b0f") + strich(200, y, w)
            for i, y, w in ((1, 191, 64), (2, 205, 52), (3, 219, 58))
        ),
    )
    return b + maus(
        332,
        246,
        0.86,
        "flitz",
        ("haelt", "huefte"),
        (Gr("translate(-4 -18)", stoppuhr(0.95, -12)), ""),
        blick=(-1, 0.3),
        schwanz=False,
    )


@titel("i284-4")
def _():
    b = W("#ffd2a8") + tisch(226, "#c98a4b")
    plan = (
        r(20, 82, 244, 160, "#2f6fb5", 4, 5)
        + "".join(L(f"M{x} 86V238", 1, "#5b93cf") for x in range(40, 264, 20))
        + "".join(L(f"M24 {y}H260", 1, "#5b93cf") for y in range(102, 240, 20))
    )
    plan += "".join(
        P(d, "none", 3.5, "#fff")
        for d in ("M38 98H246V122H38Z", "M38 132H122V204H38ZM38 132L122 204M122 132L38 204", "M38 214H246V228H38Z")
    )
    plan += "".join(
        L(f"M136 {y}H{x}", 3.5, "#fff") for y, x in ((138, 246), (152, 234), (166, 246), (180, 206), (196, 228))
    ) + L("M48 110H96M178 110H192M204 110H218M228 110H238", 3.5, "#fff")
    b += Gr("rotate(-3 140 160)", plan)
    return b + maus(
        326,
        248,
        0.88,
        "justina",
        ("haelt", "huefte"),
        (Gr("translate(-6 -6) rotate(-128)", L("M0 -14V46", 9) + L("M0 -14V46", 4, KAESE)), ""),
        blick=(-1, 0.6),
        schwanz=False,
    )


@titel("i284-5")
def _():
    """Links sind Mauselöcher: links hinein, rechts heraus"""
    b = W("#d9d3f7") + "".join(
        fenster(x, 80, 160, 158, "#fff", tab=58, kopf_=f, adr=False) for x, f in ((16, "#1a6fb8"), (214, "#e8483b"))
    )
    b += (
        r(30, 116, 70, 13, "#1a6fb8", 3, 0)
        + strich(30, 142, 116)
        + strich(30, 155, 90)
        + r(228, 116, 70, 13, "#e8483b", 3, 0)
        + strich(228, 142, 56)
        + strich(228, 155, 44)
    )
    b += P(loch(96, 236, 70, 66), "#22303b", 4.6)
    # Flitz verschwindet: Man sieht noch die Schuhe und den Schwanz
    b += L("M96 222C70 214 50 232 34 216C24 206 18 214 12 208", 10) + L(
        "M96 222C70 214 50 232 34 216C24 206 18 214 12 208", 4.6, ROSA
    )
    b += Gr("translate(88 226) rotate(150)", schuh(0, 0, SCHULGRUEN)) + Gr(
        "translate(108 224) rotate(208)", schuh(0, 0, SCHULGRUEN, -1)
    )
    b += P(loch(320, 236, 88, 96), "#22303b", 4.6)
    b += clip(
        "l5", "M258 60H400V234H258Z", maus(320, 262, 0.72, "flitz", ("huefte", "winkt"), mund="offen", schwanz=False)
    )
    return b + L("M180 96C190 70 204 70 212 92M203 86L212 95L221 85", 5)


@titel("i284-6")
def _():
    b = strahl("#ffd2dd", "#ffe0e8") + Gr(
        "rotate(4 300 140)",
        r(222, 78, 146, 118, "#c98a4b", 4, 5.5)
        + r(235, 91, 120, 92, NACHT, 2, 4)
        + clip(
            "b6",
            "M237 93H353V181H237Z",
            rakete(292, 196, 0.42, 14, 0.9)
            + ci(334, 112, 10, KAESE, 3)
            + sterne_((250, 108, 2), (262, 150, 2), (330, 160, 2)),
        ),
    )
    b += "".join(
        L(f"M{x} {y}Q{x - 12} {y + 13} {x} {y + 26}", 9) + L(f"M{x} {y}Q{x - 12} {y + 13} {x} {y + 26}", 3.6, KAESE)
        for x, y in ((214, 128), (198, 124))
    )
    b += P("M210 206H366V240H226L208 250L212 236Z", "#fff", 4.4) + "".join(
        L(f"M{x} {223 - h}V{223 + h}", 4.6, "#8a5bd0")
        for x, h in zip(range(226, 360, 9), (3, 7, 10, 5, 8, 11, 6, 3, 9, 11, 7, 4, 9, 6, 3))
    )
    return b + maus(104, 248, 0.88, "ohrlando", ("huefte", "vor"))


@titel("i284-7")
def _():
    b = W("#c9ecff")
    q = r(20, 82, 262, 156, "#fff", 6, 5.5) + P(
        "M22.500 90Q22.500 84.500 28 84.500H274Q279.500 84.500 279.500 90V112H22.500Z", "#1a6fb8", 0
    )
    q += (
        "".join(L(f"M20 {y}H282", 4) for y in (112, 154, 196))
        + L("M96 82V238M196 82V238", 4)
        + r(20, 82, 262, 156, "none", 6, 5.5)
    )
    q += txt(146, 105, "km", 18, "#fff") + txt(239, 105, "Tage", 18, "#fff") + kaese(57, 95, 0.55)
    q += (
        planet(58, 133, 13, "#4fa8ef", "e")
        + planet(58, 175, 10.5, "#e0663a", "m")
        + planet(58, 217, 16, "#f0d3a4", "j")
    )
    q += "".join(
        txt(x, y, t, 18)
        for x, y, t in (
            (146, 140, "12 756"),
            (239, 140, "365"),
            (146, 182, "6 792"),
            (239, 182, "687"),
            (146, 224, "142 984"),
            (239, 224, "4 331"),
        )
    )
    return (
        b
        + q
        + maus(
            334,
            248,
            0.8,
            "kruemel",
            ("vor", "vor"),
            vorn=kaese(0, -44, 0.95, -4),
            blick=(-1, 0.2),
            mund="offen",
            schwanz=False,
        )
    )


@titel("i284-8")
def _():
    """Das neugierige Formular hat eine Katze geschrieben"""
    b = W("#d3f0dc") + kater(112, 254, 0.96, blatt="")
    b += Gr(
        "rotate(-3 118 200)",
        r(56, 156, 128, 84, "#fff", 5, 4.8)
        + txt(66, 176, "Euer Mauseloch:", 13, anchor=0)
        + r(66, 182, 108, 16, "#eaf6ff", 4, 3)
        + txt(66, 213, "Wann allein?", 13, anchor=0)
        + r(66, 218, 72, 15, "#eaf6ff", 4, 3),
    )
    b += "".join(ell(x, 196, 9, 13, KATER, 4.2) for x in (56, 184))
    return b + maus(300, 248, 0.9, "justina", ("huefte", "huefte"), blick=(-1, 0), mund="streng")


@titel("i284-9")
def _():
    """Klecks streicht eine graue Maus an"""
    b = W("#ffe9f1") + r(-6, 226, 402, 40, "#f2c3d4", 0, 4.4)
    m = maus(286, 246, 0.9, "kruemel", ("huefte", "winkt"), blick=(-1, 0))
    b += grau(m) + clip("n9", "M200 60H290Q276 96 298 124T282 188T300 256H200Z", m)
    b += L("M290 66Q276 98 298 126T282 190T298 246", 4, "#e0527a")
    b += Gr(
        "translate(196 230) scale(.72)",
        P("M-32 -30H32L26 14H-26Z", "#c3ccd1", 5)
        + ell(0, -30, 32, 11, KAESE, 5)
        + P("M-20 -24Q-22 4 -14 4T-8 -20Z", KAESE, 3.5)
        + L("M-32 -32Q0 -84 32 -32", 4)
        + mono(0, 6, "{ }", 23, "#111", 0.5),
    )
    return b + maus(
        100,
        248,
        0.92,
        "klecks",
        ("huefte", "zeigt"),
        ("", Gr("translate(10 -6)", pinsel(78, KAESE, 1.05))),
        blick=(1, 0),
        schwanz=False,
    )


@titel("i284-10")
def _():
    b = (
        strahl("#bfe6f7", "#d3effb", 196, 170)
        + ci(196, 166, 72, "none", 4.5, "#e8483b").replace("/>", ' stroke-dasharray="13 10"/>')
        + L("M196 82V98M112 166H128M264 166H280", 5, "#e8483b")
    )
    b += (
        maus(70, 240, 0.74, "flitz", ("huefte", "huefte"), schwanz=False)
        + maus(322, 240, 0.74, "klecks", ("huefte", "huefte"), schwanz=False)
        + maus(196, 238, 0.74, "justina", ("huefte", "huefte"), schwanz=False)
    )
    return (
        b
        + marke(70, 230, ".crew", 18)
        + marke(322, 230, ".crew", 18)
        + marke(196, 230, "#justina", 18, SCHULROT, "#fff")
    )


@titel("i284-11")
def _():
    b = (
        W("#ffe39a")
        + tisch(228, "#d9a05a")
        + r(34, 84, 222, 150, "none", 4, 3.5, "#c8102e").replace("/>", ' stroke-dasharray="9 8"/>')
    )
    b += (
        r(60, 104, 170, 106, "#c98a4b", 5, 5.5)
        + r(74, 118, 142, 78, "#fff", 3, 4)
        + "".join(
            ci(x - 50, y, 8, "#dff1fb", 2.5)
            for x, y in [(134 + i * 19.5, 128) for i in range(7)]
            + [(134 + i * 19.5, 186) for i in range(7)]
            + [(134, 147), (134, 167), (251, 147), (251, 167)]
        )
    )
    b += r(98, 138, 90, 38, "#eaf6ff", 4, 4) + kaese(143, 152, 0.62)
    b += "".join(L(d, 4.5, "#c8102e") for d in ("M36 157H56", "M234 157H254", "M145 86V102", "M145 214V230")) + "".join(
        P(d, "#c8102e", 0) for d in ("M34 157l9 -6v12Z", "M58 157l-9 -6v12Z", "M232 157l9 -6v12Z", "M256 157l-9 -6v12Z")
    )
    b += Gr("rotate(-4 280 104)", r(256, 76, 60, 30, "#fff", 5, 4) + txt(286, 98, "20 px", 18, "#c8102e"))
    return b + maus(
        326, 248, 0.78, "kruemel", ("huefte", "zeigt"), blick=(1, 0.4), mund="offen", spiegel=True, schwanz=False
    )


@titel("i284-12")
def _():
    b = W("#cdeee0") + tisch(236, "#7cb96a") + fenster(20, 100, 232, 140, "#fff", tab=74, adr=False)
    b += r(32, 134, 208, 18, "#1a6fb8", 3, 3.5) + "".join(L(f"M{x} 143h20", 5, "#fff") for x in (46, 78, 110))
    b += "".join(
        r(x, 162, 60, 66, f, 4, 4) + kaese(x + 30, 194, 0.62) for x, f in ((32, "#ff9a2e"), (106, "#8ed32b"))
    ) + r(180, 162, 60, 66, "none", 4, 3.5).replace("/>", ' stroke-dasharray="8 7"/>')
    karte = r(-30, -33, 60, 66, "#e0527a", 4, 4) + kaese(0, -1, 0.62)
    return b + maus(
        322,
        248,
        0.88,
        "klecks",
        ("zeigt", "huefte"),
        (Gr("translate(-18 -14) rotate(-8)", karte), ""),
        blick=(-1, 0.4),
        schwanz=False,
    )


@titel("i284-13")
def _():
    b = (
        W("#ffd9b8")
        + tisch(230, "#c98a4b")
        + P("M106 202H146L152 230H100Z", "#8b969b", 4.5)
        + r(80, 228, 92, 10, "#8b969b", 4, 4)
    )
    b += (
        r(20, 80, 214, 124, "#2b3340", 9, 5)
        + geraeteinhalt(30, 90, 194, 104, 3)
        + r(196, 138, 76, 104, "#2b3340", 9, 5)
        + geraeteinhalt(205, 148, 58, 84, 2)
    )
    h = Gr("translate(0 -16) scale(1.5)", r(-14, -25, 28, 50, "#22303b", 6, 3.4) + geraeteinhalt(-10, -19, 20, 38, 1))
    return b + maus(332, 248, 0.86, "kruemel", ("haelt", "huefte"), (h, ""), blick=(-1, 0.4), schwanz=False)


@titel("i284-14")
def _():
    b = (
        W(NACHT)
        + sterne_(
            (36, 78, 2), (120, 70, 2.4), (250, 74, 2), (150, 130, 2), (376, 150, 2.4), (24, 140, 2), (276, 120, 2)
        )
        + kaesemond(334, 86, 36)
    )
    b += P("M-9 226H400V260H-9Z", "#5a666c", 4.6) + r(150, 218, 96, 14, "#8b969b", 3, 4.6)
    b += "".join(
        ci(x, y, q, "#dfe7eb", 4) for x, y, q in ((146, 226, 16), (252, 228, 15), (170, 234, 13), (228, 236, 13))
    )
    b += rakete(198, 214, 0.74, voll=14) + maus(
        74, 250, 0.84, "justina", ("jubel", "zeigt"), mund="offen", blick=(1, -0.4), schwanz=False
    )
    return b + maus(316, 250, 0.84, "flitz", ("jubel", "jubel"), mund="offen", blick=(-1, -0.4), schwanz=False)


@titel("i284-15")
def _():
    b = strahl("#bcdff7", "#d8edfb", 282, 150) + tisch(236, "#c98a4b") + kater(116, 256, 0.98, "Probe")
    x, y = 294, 158
    ku = lambda R, g: (x + R * math.sin(math.radians(g)), y - R * math.cos(math.radians(g)))
    b += (
        r(x - 9, y - 90, 18, 20, "#8b969b", 2, 4.5)
        + r(x - 18, y - 104, 36, 17, "#e8483b", 5, 5)
        + Gr(f"rotate(38 {x} {y})", r(x - 8, y - 88, 16, 18, "#8b969b", 3, 4.5))
    )
    b += ci(x, y, 70, KAESE, 6) + ci(x, y, 54, "#fff", 5)
    e = ku(51, 210)
    b += P(f"M{x} {y}V{y - 51}A51 51 0 1 1 {e[0]:.1f} {e[1]:.1f}Z", "#cdeebc", 0)
    b += "".join(
        L("M{:.1f} {:.1f}L{:.1f} {:.1f}".format(*ku(47, g), *ku(39 if g % 90 else 35, g)), 4 if g % 90 else 6)
        for g in range(0, 360, 30)
        if g != 90
    )
    return (
        b
        + L("M{} {}L{:.1f} {:.1f}".format(x, y, *ku(38, 210)), 7, "#c8102e")
        + ci(x, y, 7, "#111", 0)
        + mono(x + 23, y + 9, "35", 23, "#111", 0.5)
    )


# ================= Übersicht: Himmel, Landung, Zeichen =================
STUFE = 150  # so weit liegen zwei Höhen im Bild auseinander, siehe js/geschichten/justina.js
HOCH = 64 + 14 * STUFE + 200


def schild_(x, y, zeilen, dunkel=False):
    """Schildchen im Himmel, (x, y) ist die linke obere Ecke"""
    w = max(laenge(z, 14.5) for z in zeilen) + 18
    b = r(x, y, w, 9 + 19 * len(zeilen), "#fff", 7, 3.4)
    return b + "".join(txt(x + 9, y + 19 + i * 19, z, 14.5, anchor=0) for i, z in enumerate(zeilen))


def schulhaus(x, y, k=1):
    b = r(-108, -92, 216, 92, "#f3e3c3", 2, 4.6) + P("M-118 -92L-96 -128H96L118 -92Z", "#b4502a", 4.6)
    b += "".join(r(q, z, 22, 24, "#8ed6f8", 2, 3.6) for q in (-92, -58, 36, 70) for z in (-78, -42)) + r(
        -17, -46, 34, 46, "#7a4a21", 3, 4
    )
    b += (
        r(-27, -84, 54, 26, "#fff", 4, 3.6)
        + txt(-14, -65, "G", 17, SCHULGRUEN)
        + txt(0, -65, "B", 17, SCHULBLAU)
        + txt(14, -65, "R", 17, SCHULROT)
    )
    return an(x, y, k, b)


def satellit(x, y, k=1, w=0, schuessel=False):
    b = "".join(
        r(s * 62 - 34, -15, 68, 30, "#2f6fb5", 2, 4)
        + L("".join(f"M{s * 62 + q} -13V13" for q in (-17, 0, 17)) + f"M{s * 62 - 32} 0h64", 2, "#a9cdf0")
        for s in (-1, 1)
    )
    b += L("M-28 0H28", 7) + r(-20, -24, 40, 48, "#ffd9a0" if schuessel else "#dfe7eb", 4, 4.4)
    b += (
        (P("M-18 24C-14 44 14 44 18 24Z", "#fff", 4) + L("M0 38V50", 4) + ci(0, 52, 3.5, "#e8483b", 2.6))
        if schuessel
        else L("M-9 24V38M0 24V42M9 24V38", 4.4)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def berg(x, gipfel, breite_, fuss, f, d, schnee):
    b = P(
        f"M{x - breite_} {fuss}L{x - breite_ * 0.42} {gipfel + (fuss - gipfel) * 0.4}L{x - 40} {gipfel + 70}L{x} {gipfel}L{x + 46} {gipfel + 84}L{x + breite_ * 0.4} {gipfel + (fuss - gipfel) * 0.36}L{x + breite_} {fuss}Z",
        f,
        4.6,
    )
    b += P(
        f"M{x} {gipfel}L{x + 46} {gipfel + 84}L{x + breite_ * 0.4} {gipfel + (fuss - gipfel) * 0.36}L{x + breite_} {fuss}H{x + 40}L{x + 14} {gipfel + 190}Z",
        d,
        0,
    )
    return b + P(
        f"M{x} {gipfel}L{x + 46} {gipfel + 84}L{x + 26} {gipfel + 74}L{x + 8} {gipfel + 104}L{x - 14} {gipfel + 72}L{x - 30} {gipfel + 90}L{x - 40} {gipfel + 70}Z",
        schnee,
        4,
    )


@teil("himmel", 360, HOCH)
def _():
    """Der ganze Weg vom Schulhof bis zum Mond. Jede Stufe ist eine geschaffte Stunde"""
    boden_ = HOCH - 64
    h = lambda n: boden_ - n * STUFE
    farben = ((0, "#0b1230"), (0.3, "#121c44"), (0.4, "#24407f"), (0.5, "#4f95d6"), (0.68, "#8fcdf0"), (1, "#d6effb"))
    b = (
        '<linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">'
        + "".join(f'<stop offset="{o}" stop-color="{f}"/>' for o, f in farben)
        + "</linearGradient>"
    )
    b += f'<rect width="360" height="{HOCH}" fill="url(#hg)"/>'
    zufall = random.Random(4)
    b += "".join(
        ci(
            round(zufall.uniform(8, 352)),
            round(zufall.uniform(6, h(9.4))),
            round(zufall.uniform(1.2, 2.6), 1),
            "#fff",
            0,
        )
        for _ in range(90)
    )
    # 14 und 13: der Mond und die Umlaufbahn
    b += kaesemond(180, h(14) - 20, 150)
    b += L(f"M-10 {h(13) + 40}Q180 {h(13) - 60} 370 {h(13) + 40}", 3, "#8fd3f5").replace(
        "/>", ' stroke-dasharray="10 9"/>'
    )
    kapsel = (
        P("M-26 14L-14 -18H14L26 14Z", "#dfe7eb", 4.4)
        + r(-26, 14, 52, 30, "#c3ccd1", 4, 4.4)
        + P("M-9 44L-14 54H14L9 44Z", "#8b969b", 4)
        + ci(0, 0, 9, "#8ed6f8", 3.4)
    )
    b += Gr(f"translate(60 {h(13) - 6}) rotate(-70)", kapsel) + schild_(
        240, h(13) + 26, ["1972: fünf", "Mäuse in", "Apollo 17"]
    )
    # 12 bis 10
    b += satellit(292, h(12), 0.7, 14, True) + schild_(10, h(12) - 20, ["Fernsehen", "36 000 km"])
    b += satellit(68, h(11), 0.7, -16) + schild_(238, h(11) - 28, ["Galileo", "23 000 km"])
    iss = (
        L("M-86 0H86", 9)
        + L("M-86 0H86", 3.4, "#c3ccd1")
        + "".join(r(s * q - 9, z, 18, 40, "#e6a23c", 1, 3.6) for s in (-1, 1) for q in (54, 80) for z in (-47, 7))
    )
    iss += r(-22, -9, 44, 18, "#fff", 6, 4) + r(-8, -26, 16, 52, "#dfe7eb", 6, 4)
    b += Gr(f"translate(288 {h(10) + 6}) rotate(-12) scale(.74)", iss) + schild_(
        10, h(10) - 22, ["Raumstation", "ISS, 400 km"]
    )
    # 9: Hier beginnt der Weltraum
    b += L(f"M-6 {h(9)}H366", 4, "#fff").replace("/>", ' stroke-dasharray="15 10"/>') + schild_(
        10, h(9) - 62, ["Weltraum", "ab 100 km"]
    )
    # 8 und 7
    ballon = (
        P("M0 -64C36 -64 48 -34 38 -8C30 14 12 24 0 30C-12 24 -30 14 -38 -8C-48 -34 -36 -64 0 -64Z", "#fff", 4.6)
        + L("M0 30V72", 2.6)
        + r(-11, 72, 22, 18, "#e8483b", 3, 4)
    )
    b += Gr(f"translate(66 {h(8) + 20})", ballon) + schild_(240, h(8) - 12, ["Wetterballon", "30 km"])
    flieger = (
        P("M-74 4C-70 -12 -40 -14 50 -14C74 -14 86 -2 86 4C86 12 60 16 30 16H-50C-64 16 -74 12 -74 4Z", "#fff", 4.6)
        + P("M-70 -4L-86 -40H-66L-44 -12Z", SCHULBLAU, 4.4)
        + P("M-4 6L-40 46H-20L30 8Z", "#c3ccd1", 4.4)
    )
    flieger += "".join(r(q, -6, 8, 8, "#8ed6f8", 2, 2.4) for q in range(-34, 46, 14)) + P(
        "M62 -8H78L82 0H62Z", "#8ed6f8", 2.6
    )
    b += Gr(f"translate(286 {h(7) + 14}) rotate(-6) scale(.8)", flieger) + schild_(10, h(7) - 20, ["Flugzeug", "11 km"])
    for x, n, k in ((60, 6.6, 0.7), (322, 5.5, 0.62), (36, 5.2, 0.5)):
        b += wolke(x, h(n), k)
    # 6 und 5: Berge, dahinter der höchste
    b += Gr("", berg(268, h(6), 240, boden_, "#b9c9d8", "#a3b6c8", "#fff")) + schild_(
        10, h(6) - 4, ["Mount Everest", "8849 m"]
    )
    b += (
        berg(92, h(5), 250, boden_, "#8ea0ac", "#788b98", "#fff")
        + L(f"M92 {h(5)}V{h(5) - 30}M81 {h(5) - 20}H103", 8)
        + L(f"M92 {h(5)}V{h(5) - 30}M81 {h(5) - 20}H103", 3.6, KAESE)
    )
    b += schild_(246, h(5) - 6, ["Zugspitze", "2962 m"])
    b += P(f"M-6 {boden_ - 40}Q90 {boden_ - 76} 180 {boden_ - 52}T366 {boden_ - 60}V{boden_}H-6Z", "#6fae5a", 4.4)
    # 4 bis 1: München
    dunst = f'<linearGradient id="du" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeafa" stop-opacity="0"/><stop offset="1" stop-color="#cdeafa" stop-opacity=".62"/></linearGradient><rect y="{h(5)}" width="360" height="{5 * STUFE}" fill="url(#du)"/>'
    b += dunst + olympiaturm(318, boden_ - 10, (4 * STUFE - 10) / 226)
    b += frauenkirche(130, boden_ - 6, (3 * STUFE - 6) / 220) + dunst
    b += chinaturm(306, boden_, (2 * STUFE) / 166)
    b += f'<rect y="{h(2.2)}" width="360" height="{2.2 * STUFE}" fill="#d6effb" opacity=".34"/>' + schulhaus(
        84, boden_ + 2, 0.96
    )
    b += (
        schild_(10, h(4) - 2, ["Olympiaturm", "291 m"])
        + schild_(238, h(3) - 6, ["Frauenkirche", "99 m"])
        + schild_(10, h(2) - 10, ["Chinaturm", "25 m"])
    )
    b += P(f"M-6 {boden_}Q90 {boden_ - 12} 180 {boden_ - 2}T366 {boden_ - 4}V{HOCH + 6}H-6Z", "#7cc957", 4.6)
    return (
        b
        + r(112, boden_ + 6, 136, 20, "#8b969b", 4, 4.6)
        + L(f"M126 {boden_ + 16}h108", 4, KAESE).replace("/>", ' stroke-dasharray="12 9"/>')
    )


@teil("landung", 360, 440)
def _():
    """Der Mond ist aus Stein. Justina hat es ausprobiert"""
    b = r(-5, -5, 370, 450, "#0b1230", 0, 0) + sterne_(
        (30, 40, 2),
        (90, 90, 2.4),
        (150, 30, 1.8),
        (330, 60, 2.2),
        (210, 70, 2),
        (40, 170, 2),
        (320, 180, 2),
        (270, 24, 1.6),
    )
    erde = ci(268, 92, 40, "#4fa8ef", 4.6) + clip(
        "er",
        "M228 92a40 40 0 1 0 80 0a40 40 0 1 0 -80 0Z",
        P("M240 70Q258 50 272 66T262 98Q244 104 240 70Z", "#7cc957", 3)
        + P("M280 96q22 -8 30 8t-20 22Z", "#7cc957", 3)
        + L("M232 112q20 -8 44 2", 5, "#fff"),
    )
    b += erde + ci(268, 92, 40, "none", 4.6)
    b += P("M-8 292C60 270 120 284 190 276S320 270 368 288V448H-8Z", "#b9c3c9", 5)
    b += "".join(
        ell(x, y, a, a * 0.34, "#97a4ac", 3.6)
        for x, y, a in ((60, 318, 30), (318, 322, 26), (196, 422, 40), (28, 404, 24), (338, 408, 20))
    )
    b += rakete(94, 316, 0.98, voll=2, wer="ohrlando") + Gr("translate(300 334)", fahne(SCHULROT, 1.25))
    stein = P("M-20 -4C-22 -20 -4 -26 8 -20C24 -14 26 4 16 14C2 22 -18 16 -20 -4Z", "#97a4ac", 4) + P(
        "M-12 -21C-10 -12 -2 -14 0 -22", "#b9c3c9", 3.4
    )
    b += maus(
        236,
        410,
        0.94,
        "justina",
        ("haelt", "huefte"),
        (Gr("translate(-6 -14)", stein), ""),
        mund="streng",
        blick=(-1, 0.6),
        schwanz=False,
    )
    return b + maus(
        326, 424, 0.62, "kruemel", ("vor", "vor"), vorn=kaese(0, -44, 1, -4), blick=(-1, 0), mund="offen", schwanz=False
    )


@teil("zeichen", 100, 100)
def _():
    """Das Zeichen der Weltraum-AG"""
    b = (
        ci(50, 50, 45, NACHT, 5)
        + ci(50, 50, 38, "none", 2.6, KAESE)
        + clip("ze", "M12 50a38 38 0 1 0 76 0a38 38 0 1 0 -76 0Z", kaesemond(64, 74, 34))
    )
    return b + rakete(42, 68, 0.26, -18, 0.9, wer="", voll=14) + sterne_((70, 26, 2), (26, 38, 1.8), (58, 18, 1.4))


@teil("wand", 160, 80)
def _():
    """Ziegelwand hinter dem Physiksaal, wiederholt sich"""
    b = r(0, 0, 160, 80, "#4a5674", 0, 0)
    return b + L("M0 0H160M0 40H160M40 0V40M120 0V40M0 40V80M80 40V80M160 40V80", 3, "#3b4560")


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

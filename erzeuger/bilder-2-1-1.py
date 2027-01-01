"""Bilder für Modul 2.1.1 (Pola bleibt cool): die Eisdiele Kalte Flosse, ihre Leute, Titelbilder, Übersicht.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-1-1.py                alles
                               python3 erzeuger/bilder-2-1-1.py i211-3 pola    nur diese Bilder

Ergebnis:
  bilder/informatik/i211.svg, i211-1.svg …   Titelbilder der Kacheln
  bilder/pola/*.svg                          Laden, Kugeln, Gegenstände
  bilder/pola/*.png                          Bilder zum Einfügen in Word
  bilder/figuren/pola.svg, pit.svg …         die Figuren einzeln

Die Bausteine kommen aus bilder-2-8-4-maeuse.py und den Dateien, die dort geladen werden. Kurze Namen:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (x, y), k ist der Maßstab.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import math
import random
import sys
from pathlib import Path

_dazu211 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("maeuse", Path(__file__).with_name("bilder-2-8-4-maeuse.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu211
nur = _dazu211
ORDNER = Path("bilder/pola")
TITEL, TEILE, FIGUREN, WORD = {}, {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)
fuer_word = lambda name, b, h, mal=3: merke(WORD, name, b, h, mal)

FRACK, FRACK_H = "#22303b", "#3b4d5a"
SCHNABEL_O, SCHNABEL_D = "#ff9f1c", "#e07a0a"
GOLDWANGE = "#ffc83d"
EIS, EIS_D, EIS_H = "#bfe6f7", "#7cc4e4", "#e6f6fd"
WAFFEL, WAFFEL_D = "#e8b063", "#c0823a"


# ================= Die beiden Pinguine =================
# Flosse rechts im Bild (die linke ist gespiegelt) und der Punkt, an dem sie etwas hält
FLOSSE = {
    "ab": ("M47 -122C67 -114 82 -78 73 -40C61 -46 51 -64 48 -84Z", (70, -50)),
    "huefte": ("M47 -122C78 -116 92 -82 54 -54C50 -66 58 -80 46 -94Z", (60, -62)),
    "winkt": ("M45 -112C62 -120 84 -148 92 -184C72 -184 50 -160 42 -134Z", (86, -172)),
    "hoch": ("M43 -116C58 -128 70 -162 68 -200C50 -192 38 -164 38 -138Z", (64, -188)),
    "zeigt": ("M46 -124C70 -132 104 -134 128 -124C110 -108 76 -98 47 -98Z", (118, -120)),
    "vor": ("M50 -112C64 -94 46 -62 8 -60C12 -74 30 -92 44 -98Z", (12, -64)),
    "haelt": ("M49 -116C70 -104 82 -92 90 -74C74 -66 56 -76 46 -90Z", (82, -80)),
    "weg": ("", (0, 0)),
}


def flosse(s, pose, haelt="", farbe=FRACK_H):
    d, (hx, hy) = FLOSSE[pose]
    b = Gr(f"scale({s} 1)", P(d, farbe, 4.6)) if d else ""
    return (
        (Gr(f"translate({s * hx} {hy})", haelt) if haelt and pose not in ("vor",) else "")
        + b
        + (Gr(f"translate({s * hx} {hy})", haelt) if haelt and pose == "vor" else "")
    )


def schiffchen(w=0):
    """Papierhut der Eisverkäufer"""
    streifen = "".join(P(f"M{x} -12L{x + 5} -34H{x + 13}L{x + 8} -12Z", EIS_D, 0) for x in (-34, -14, 6, 26))
    form = "M-44 -10L-36 -31C-14 -44 14 -44 36 -31L44 -10C18 -19 -18 -19 -44 -10Z"
    return Gr(
        f"rotate({w})",
        f'<clipPath id="hut"><path d="{form}"/></clipPath>'
        + P(form, "#fff", 0)
        + f'<g clip-path="url(#hut)">{streifen}</g>'
        + P(form, "none", 4.4)
        + P("M-46 -9C-18 -20 18 -20 46 -9L43 2C16 -8 -16 -8 -43 2Z", "#fff", 4),
    )


def pinguinkopf(wer, blick=(0, 0), mund="froh", augen="auf", hut=True):
    """Gesicht von vorn, es gehört zum Körper aus pinguin_()"""
    b = ""
    if wer == "pola":
        b += "".join(ell(s * 40, -108, 11, 17, GOLDWANGE, 0) for s in (-1, 1))
    for s in (-1, 1):
        if augen == "zu":
            b += L(f"M{s * 18 - 10} -136Q{s * 18} -147 {s * 18 + 10} -136", 4.2)
        elif augen == "genervt":
            b += ell(s * 18, -138, 13, 14, "#fff", 3.8)
            b += ci(s * 17 + blick[0] * 4, -134 + blick[1] * 3, 6.4, "#160b05", 0)
            b += P(f"M{s * 18 - 14.5} -139C{s * 18 - 12} -157 {s * 18 + 12} -157 {s * 18 + 14.5} -139Z", FRACK, 3.4)
        else:
            b += ell(s * 18, -138, 13, 15, "#fff", 3.8)
            b += ci(s * 16.5 + blick[0] * 4.4, -136 + blick[1] * 5, 7.2, "#160b05", 0)
            b += ci(s * 16.5 + blick[0] * 4.4 - 2.2, -139 + blick[1] * 5, 2.5, "#fff", 0)
        if wer == "pola" and augen != "zu":
            b += L(f"M{s * 27.500} -148l{s * 7} -5M{s * 31} -142l{s * 8} -2", 2.8)
    x, y = 0, -121
    if mund == "offen":
        b += P("M-15 -120Q0 -98 15 -120Q12 -94 0 -92Q-12 -94 -15 -120Z", "#8c1f14", 3.4)
        b += P("M-9 -101Q0 -106 9 -101Q5 -94 0 -93Q-5 -94 -9 -101Z", "#f2798a", 0)
        b += P("M-17 -120C-10 -134 10 -134 17 -120C8 -112 -8 -112 -17 -120Z", SCHNABEL_O, 3.8)
    elif mund == "o":
        b += P("M-10 -116Q0 -96 10 -116Z", "#8c1f14", 3.2) + P(
            "M-13 -119C-8 -131 8 -131 13 -119C7 -113 -7 -113 -13 -119Z", SCHNABEL_O, 3.8
        )
    elif mund == "schief":
        b += P("M-16 -118C-8 -132 9 -131 15 -119C10 -106 -6 -106 -16 -118Z", SCHNABEL_O, 3.8) + L(
            "M-14 -115Q-2 -119 13 -112", 3
        )
    elif mund == "traurig":
        b += P("M-15 -116C-9 -131 9 -131 15 -116C9 -106 -9 -106 -15 -116Z", SCHNABEL_O, 3.8) + L(
            "M-13 -111Q0 -121 13 -111", 3
        )
    else:
        b += P("M-16 -120C-9 -133 9 -133 16 -120C9 -104 -9 -104 -16 -120Z", SCHNABEL_O, 3.8) + L(
            "M-15 -119Q0 -109 15 -119", 3
        )
    if not hut:
        return b
    if wer == "pola":
        return b + Gr("translate(0 -156)", schiffchen(-5))
    # Pits Bommelmütze
    return (
        b
        + P("M-43 -157C-43 -199 43 -199 43 -157Z", SCHULROT, 4.6)
        + L("M-20 -187Q-25 -175 -25 -165M0 -191V-165M20 -187Q25 -175 25 -165", 2.6, "#7c0f0a")
        + r(-48, -167, 96, 16, "#fff", 8, 4.4)
        + ci(0, -195, 10.5, "#fff", 4.2)
    )


def pinguin_(
    x,
    y,
    k=1,
    wer="pola",
    arme=("ab", "winkt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    augen="auf",
    spiegel=False,
    hut=True,
    vorn="",
    hinten="",
    kopf=0,
    fuesse_=True,
    schweiss=0,
):
    """Pola oder Pit von vorn, etwa 200 hoch. arme: links und rechts im Bild, siehe FLOSSE"""
    koerper = "M0 -178C34 -178 50 -154 50 -126C50 -106 60 -88 62 -58C64 -22 44 -4 0 -4S-64 -22 -62 -58C-60 -88 -50 -106 -50 -126C-50 -154 -34 -178 0 -178Z"
    bauch_ = "M0 -152C-10 -168 -41 -162 -41 -132C-41 -118 -36 -108 -42 -92C-50 -70 -50 -42 -44 -26C-34 -6 34 -6 44 -26C50 -42 50 -70 42 -92C36 -108 41 -118 41 -132C41 -162 10 -168 0 -152Z"
    b = hinten
    if fuesse_:
        for s in (-1, 1):
            b += Gr(
                f"translate({s * 23} -2) scale({s} 1)",
                P("M-15 -7H10C19 -4 24 3 22 8H11L6 4L1 9H-7L-10 4L-17 7C-20 1 -19 -5 -15 -7Z", SCHNABEL_O, 4.2),
            )
    b += P(koerper, FRACK, 5) + P(bauch_, "#fff", 0)
    arm = {True: "", False: ""}
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        arm[a == "vor"] += flosse(s, a, h)
    gesicht_ = pinguinkopf(wer, blick, mund, augen, hut)
    b += arm[False]
    if wer == "pit":
        b += L("M-49 -92Q0 -70 49 -92", 21) + L("M-49 -92Q0 -70 49 -92", 12.5, SCHULROT)
        b += P("M24 -84L44 -89L50 -46L30 -40Z", SCHULROT, 4.4) + L("M33 -50l-1 8M39 -52l1 8M45 -54l2 7", 2.6)
    else:
        # Fliege
        b += P("M0 -86L-22 -98V-74ZM0 -86L22 -98V-74Z", SCHULROT, 4) + ci(0, -86, 6, SCHULROT, 3.6)
    b += Gr(f"rotate({kopf} 0 -110)", gesicht_) if kopf else gesicht_
    b += arm[True]
    if schweiss:
        b += "".join(
            P(f"M{sx} {sy}c-6 9 -6 15 0 15s6 -6 0 -15Z", "#4fb3e8", 2.6)
            for sx, sy in ((-62, -160), (64, -150), (-70, -128), (72, -118))[:schweiss]
        )
    return an(x, y, k, b + vorn, spiegel)


pola = lambda x, y, k=1, *a, **o: pinguin_(x, y, k, "pola", *a, **o)
pit = lambda x, y, k=1, *a, **o: pinguin_(x, y, k, "pit", *a, **o)


# ================= Dora Medar, Alma Paka, Erik Isbär =================
KAMEL, KAMEL_D, KAMEL_H = "#d9a45f", "#b07c3c", "#f3d6a4"
WOLLE, WOLLE_D, WOLLE_H = "#f4ead9", "#d8c7a8", "#fffaf0"
BAER, BAER_D = "#f5fafc", "#c9dbe4"


def wolke_rand(punkte, q, f, w=4.6):
    """Flauschiger Umriss: Kreise auf den Punkten, innen gefüllt"""
    d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in punkte) + "Z"
    return "".join(ci(round(x, 1), round(y, 1), q, f, w) for x, y in punkte) + P(d, f, 0)


def rundum(cx, cy, a, b, n, dreh=0):
    return [
        (cx + a * math.cos(2 * math.pi * i / n + dreh), cy + b * math.sin(2 * math.pi * i / n + dreh)) for i in range(n)
    ]


def dora(
    x,
    y,
    k=1,
    arme=("huefte", "tasse"),
    blick=(0, 0),
    mund="friert",
    spiegel=False,
    haelt=("", ""),
    vorn="",
    muetze_=True,
    augen="halb",
):
    """Dora Medar, Dromedar und Hausverwalterin. Ihr ist immer kalt. Etwa 215 hoch. arme: huefte, tasse, zeigt, dreht, ab"""
    MANTEL, MANTEL_D = "#8a5bd0", "#6f44b3"
    # Höcker hinter dem Mantel
    b = P("M-80 -74C-84 -142 -40 -176 -18 -128L-10 -60H-70Z", KAMEL, 4.8)
    b += L("M-62 -120C-58 -134 -50 -142 -40 -144M-52 -152l-3 -9M-42 -155l1 -9", 3, KAMEL_D)
    # Beine
    for s in (-1, 1):
        b += (
            r(s * 20 - 11, -34, 22, 32, KAMEL, 6, 4.4)
            + P(f"M{s * 20 - 15} 2C{s * 20 - 16} -9 {s * 20 + 16} -9 {s * 20 + 15} 2Z", KAMEL_D, 4.2)
            + L(f"M{s * 20} -6V1", 3)
        )
    # Wintermantel
    b += P("M-30 -106C-54 -84 -58 -50 -52 -18C-30 -9 30 -9 52 -18C58 -50 54 -84 30 -106Z", MANTEL, 4.8)
    b += L("M0 -96V-14", 3.4, MANTEL_D) + "".join(ci(9, q, 4, KAESE, 2.4) for q in (-76, -54, -32))
    b += "".join(r(s * 32 - 11, -46, 22, 17, MANTEL_D, 3, 3.2) for s in (-1, 1))
    ARM = {
        "ab": ("M36 -92C58 -76 60 -56 56 -40", (56, -36)),
        "huefte": ("M36 -92C64 -80 66 -54 46 -46", (44, -46)),
        "tasse": ("M36 -92C62 -78 52 -58 26 -62", (20, -64)),
        "zeigt": ("M36 -92C58 -96 78 -98 96 -102", (102, -103)),
        "dreht": ("M36 -92C60 -84 78 -72 92 -60", (96, -58)),
        "hoch": ("M36 -92C58 -96 70 -118 72 -140", (73, -146)),
    }
    spaet = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if not a:
            continue
        d, (hx, hy) = ARM[a]
        t = Gr(f"scale({s} 1)", L(d, 23) + L(d, 14.5, MANTEL) + ci(hx, hy, 9, KAMEL, 3.8))
        t = (Gr(f"translate({s * hx} {hy})", h) if h else "") + t
        if a == "tasse":
            spaet += t
        else:
            b += t
    # Hals und Schal
    b += P("M-15 -98V-150H15V-98Z", KAMEL, 4.6)
    b += L("M-26 -108Q0 -92 26 -108", 24) + L("M-26 -108Q0 -92 26 -108", 15.5, "#3aa01e")
    b += L("M-24 -110Q0 -96 24 -110", 3, "#8fd06a")
    # Kopf: breite Schnauze, schwere Lider, lange Wimpern
    t = "".join(
        P(
            f"M{s * 27} -186C{s * 40} -200 {s * 52} -198 {s * 50} -186C{s * 47} -176 {s * 36} -174 {s * 28} -176Z",
            KAMEL,
            4.2,
        )
        for s in (-1, 1)
    )
    t += P(
        "M0 -206C24 -206 34 -192 33 -174C32 -160 38 -156 38 -144C38 -126 20 -120 0 -120S-38 -126 -38 -144C-38 -156 -32 -160 -33 -174C-34 -192 -24 -206 0 -206Z",
        KAMEL,
        4.8,
    )
    t += P(
        "M0 -158C20 -158 33 -154 33 -142C33 -130 18 -125 0 -125S-33 -130 -33 -142C-33 -154 -20 -158 0 -158Z", KAMEL_H, 0
    )
    t += L("M-11 -150q4 -5 7 1M11 -150q-4 -5 -7 1", 3.2)
    for s in (-1, 1):
        t += ell(s * 15, -176, 11.5, 12.5, "#fff", 3.6)
        t += ci(s * 14 + blick[0] * 3.4, -173 + blick[1] * 3, 6.2, "#160b05", 0)
        t += ci(s * 14 + blick[0] * 3.4 - 2, -175.5 + blick[1] * 3, 2, "#fff", 0)
        if augen == "halb":
            t += P(f"M{s * 15 - 12.5} -177C{s * 15 - 10} -192 {s * 15 + 10} -192 {s * 15 + 12.5} -177Z", KAMEL_D, 3.2)
        t += L(f"M{s * 24} -183l{s * 7} -5M{s * 27} -178l{s * 8} -2", 2.6)
    t += {
        "friert": L("M-13 -137l4 4 4 -4 5 4 4 -4 5 4 4 -4", 3),
        "froh": L("M-14 -140Q0 -130 14 -140", 3.4) + L("M0 -147V-136", 2.6),
        "offen": P("M-12 -141Q0 -146 12 -141Q10 -128 0 -128Q-10 -128 -12 -141Z", "#8c1f14", 3),
        "ernst": L("M-12 -136Q0 -141 12 -136", 3.4) + L("M0 -147V-139", 2.6),
    }[mund]
    if muetze_:
        t += P("M-33 -196C-34 -228 34 -228 33 -196Z", "#1d7ca1", 4.4) + r(-37, -204, 74, 13, "#8ed6f8", 6, 4)
        t += ci(0, -225, 8.5, "#8ed6f8", 3.8)
    else:
        t += P(
            "M-16 -202C-20 -216 -6 -214 -5 -220C0 -212 4 -218 8 -218C6 -210 18 -214 16 -202C6 -208 -8 -208 -16 -202Z",
            KAMEL_D,
            3.8,
        )
    return an(x, y, k, b + t + spaet + vorn, spiegel)


def alma(
    x,
    y,
    k=1,
    arme=("mappe", "mappe"),
    blick=(0, 0),
    mund="froh",
    spiegel=False,
    haelt=("", ""),
    mappe_=True,
    vorn="",
    augen="auf",
):
    """Alma Paka, Alpaka, 15 Jahre, mit dickem Fell. Etwa 205 hoch. arme: mappe, huefte, winkt, hoch, zeigt, ab"""
    PULLI, PULLI_D = "#3aa01e", "#2a7714"
    b = ""
    for s in (-1, 1):
        b += (
            wolke_rand([(s * 21, -34), (s * 21, -20)], 13, WOLLE)
            + P(f"M{s * 21 - 13} 3C{s * 21 - 14} -12 {s * 21 + 14} -12 {s * 21 + 13} 3Z", "#6b5137", 4.2)
            + L(f"M{s * 21} -6V2", 3)
        )
    # Bauch aus Wolle, darüber der Pulli
    b += wolke_rand(rundum(0, -56, 40, 30, 12, 0.26), 15, WOLLE)
    b += P("M-27 -112C-50 -100 -58 -70 -52 -46C-30 -38 30 -38 52 -46C58 -70 50 -100 27 -112Z", PULLI, 4.8)
    b += P("M-51 -53C-30 -45 30 -45 51 -53L52 -43C30 -35 -30 -35 -52 -43Z", PULLI_D, 3.6)
    ARM = {
        "ab": ("M36 -98C58 -84 62 -66 58 -48", (58, -43)),
        "huefte": ("M36 -98C66 -88 68 -62 47 -54", (45, -54)),
        "mappe": ("M36 -98C60 -84 56 -62 34 -62", (30, -62)),
        "winkt": ("M36 -98C58 -102 74 -120 74 -146", (74, -152)),
        "hoch": ("M34 -100C54 -116 64 -142 62 -168", (62, -174)),
        "zeigt": ("M36 -98C58 -102 78 -102 98 -104", (103, -104)),
        "haelt": ("M36 -98C56 -86 66 -84 78 -92", (82, -95)),
    }
    spaet = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if not a:
            continue
        d, (hx, hy) = ARM[a]
        t = Gr(f"scale({s} 1)", L(d, 23) + L(d, 14.5, PULLI) + ci(hx, hy, 8.5, WOLLE, 3.8))
        t = (Gr(f"translate({s * hx} {hy})", h) if h else "") + t
        if a == "mappe":
            spaet += t
        else:
            b += t
    if mappe_:
        spaet = (
            Gr(
                "translate(0 -70) rotate(-4)",
                r(-31, -27, 62, 52, "#1d7ca1", 4, 4.4)
                + r(-31, -27, 62, 12, "#15607f", 4, 0)
                + r(-31, -27, 62, 52, "none", 4, 4.4)
                + r(-20, -8, 40, 17, "#fff", 2, 2.6)
                + L("M-14 -2H14M-14 4H6", 2.6, "#8b969b"),
            )
            + spaet
        )
    # Hals aus Wolle
    b += wolke_rand([(-15, -116), (15, -116), (16, -130), (-16, -130)], 13, WOLLE)
    # Ohren
    t = "".join(
        P(
            f"M{s * 20} -184C{s * 20} -206 {s * 28} -220 {s * 35} -216C{s * 42} -208 {s * 42} -192 {s * 33} -178Z",
            WOLLE,
            4.4,
        )
        + P(
            f"M{s * 26} -188C{s * 26} -202 {s * 31} -210 {s * 34} -208C{s * 37} -202 {s * 36} -192 {s * 32} -184Z",
            ROSA,
            0,
        )
        for s in (-1, 1)
    )
    # Gesicht
    t += wolke_rand(rundum(0, -160, 31, 28, 11, 0.3), 11, WOLLE)
    t += P(
        "M0 -184C18 -184 28 -174 27 -160C26 -148 24 -138 17 -131C10 -126 -10 -126 -17 -131C-24 -138 -26 -148 -27 -160C-28 -174 -18 -184 0 -184Z",
        WOLLE_H,
        0,
    )
    t += P(
        "M0 -152C12 -152 20 -146 19 -138C18 -130 9 -127 0 -127S-18 -130 -19 -138C-20 -146 -12 -152 0 -152Z",
        "#e8d3b4",
        3.4,
    )
    for s in (-1, 1):
        if augen == "zu":
            t += L(f"M{s * 17 - 9} -162Q{s * 17} -173 {s * 17 + 9} -162", 4)
            continue
        t += ell(s * 17, -165, 10.5, 12.5, "#160b05", 0) + ci(
            s * 17 - 3 + blick[0] * 3, -169 + blick[1] * 3, 3.8, "#fff", 0
        )
        t += ci(s * 17 + 3 + blick[0] * 2, -160 + blick[1] * 2, 1.9, "#fff", 0) + L(
            f"M{s * 26} -172l{s * 7} -4M{s * 28} -166l{s * 7} -1", 2.6
        )
    t += P("M-6 -147C-6 -151 6 -151 6 -147C5 -142 2 -141 0 -141S-5 -142 -6 -147Z", "#5b4330", 2.6) + L(
        "M0 -141V-137", 2.6
    )
    t += {
        "froh": L("M-10 -138Q-5 -131 0 -137Q5 -131 10 -138", 3.2),
        "offen": P("M-9 -138Q0 -134 9 -138Q8 -128 0 -128Q-8 -128 -9 -138Z", "#8c1f14", 2.8),
        "nervoes": L("M-10 -134l4 -3 4 3 4 -3 4 3 4 -3", 2.8),
    }[mund]
    # Die Frisur
    t += wolke_rand(
        [(-23, -192), (-12, -202), (3, -206), (17, -201), (25, -191), (12, -189), (-1, -190), (-13, -188)], 12, WOLLE
    )
    t += L("M-16 -199q5 -8 11 -5M6 -206q7 -5 12 1M-4 -190q5 5 10 1", 2.8, WOLLE_D)
    return an(x, y, k, b + t + spaet + vorn, spiegel)


def erik(x, y, k=1, arme=("ab", "winkt"), blick=(0, 0), mund="froh", spiegel=False, haelt=("", ""), vorn=""):
    """Erik Isbär, Kühltransporte Nordpol. Etwa 220 hoch. arme: ab, winkt, traegt, zeigt"""
    HOSE = "#1a6fb8"
    b = "".join(ell(s * 30, -6, 25, 12, BAER, 4.6) for s in (-1, 1))
    b += P("M0 -150C50 -150 74 -112 74 -68C74 -26 50 -8 0 -8S-74 -26 -74 -68C-74 -112 -50 -150 0 -150Z", BAER, 5)
    b += P("M-70 -58C-40 -50 40 -50 70 -58C76 -28 52 -10 0 -10S-76 -28 -70 -58Z", HOSE, 4.4) + P(
        "M-32 -94H32V-54H-32Z", HOSE, 4.4
    )
    b += L("M-32 -92L-48 -132M32 -92L48 -132", 11) + L("M-32 -92L-48 -132M32 -92L48 -132", 5, HOSE)
    b += "".join(ci(s * 27, -87, 5, KAESE, 2.8) for s in (-1, 1)) + r(-16, -80, 32, 20, "#155a96", 3, 3)
    ARM = {
        "ab": ("M56 -118C84 -96 88 -66 78 -44", (76, -38)),
        "winkt": ("M56 -118C82 -126 96 -146 96 -174", (96, -182)),
        "zeigt": ("M56 -116C82 -122 104 -122 124 -122", (132, -122)),
        "traegt": ("M56 -116C86 -100 84 -74 50 -70", (44, -70)),
    }
    spaet = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        d, (hx, hy) = ARM[a]
        t = Gr(f"scale({s} 1)", L(d, 31) + L(d, 21.5, BAER) + ci(hx, hy, 13.5, BAER, 4.4))
        t = (Gr(f"translate({s * hx} {hy})", h) if h else "") + t
        if a == "traegt":
            spaet += t
        else:
            b += t
    t = "".join(ci(s * 34, -206, 14, BAER, 4.6) + ci(s * 34, -205, 7, BAER_D, 0) for s in (-1, 1))
    t += P(
        "M0 -216C32 -216 50 -196 50 -170C50 -146 30 -134 0 -134S-50 -146 -50 -170C-50 -196 -32 -216 0 -216Z", BAER, 4.8
    )
    t += P(
        "M0 -170C16 -170 25 -163 24 -153C23 -143 12 -139 0 -139S-23 -143 -24 -153C-25 -163 -16 -170 0 -170Z",
        "#fff",
        3.4,
        BAER_D,
    )
    for s in (-1, 1):
        t += ell(s * 19, -180, 7.5, 9, "#160b05", 0) + ci(s * 19 - 2 + blick[0] * 2, -183, 2.6, "#fff", 0)
    t += P("M-10 -165C-10 -171 10 -171 10 -165C9 -158 4 -155 0 -155S-9 -158 -10 -165Z", "#22303b", 0)
    t += {
        "froh": L("M0 -155V-151M-12 -152Q-6 -145 0 -150Q6 -145 12 -152", 3.4),
        "offen": L("M0 -155V-152", 3.2) + P("M-11 -152Q0 -149 11 -152Q9 -141 0 -141Q-9 -141 -11 -152Z", "#8c1f14", 3),
    }[mund]
    # Schirmmütze
    t += P("M-40 -192C-40 -230 40 -230 40 -192C18 -202 -18 -202 -40 -192Z", HOSE, 4.6) + P(
        "M-42 -190C-18 -203 18 -203 42 -190C34 -180 -34 -180 -42 -190Z", "#155a96", 4
    )
    t += L("M0 -221V-205M-7 -217L7 -209M7 -217L-7 -209", 3, "#fff")
    return an(x, y, k, b + t + spaet + vorn, spiegel)


# ================= Eis =================
# Die 14 Sorten: Name, Farbe, dunkler Ton, heller Ton, Zutat oben drauf
SORTEN = [
    ("Strgacciatella", "#fbf3e2", "#d9c7a3", "#ffffff", "splitter"),
    ("Tabulatte", "#c69a6c", "#966a3d", "#e3c19b", "bohne"),
    ("Bananenspalte", "#ffe169", "#dcb52c", "#fff3b5", "banane"),
    ("Textfeldbeere", "#f7839b", "#cf4f6b", "#ffb9c8", "beere"),
    ("Nummernuss", "#d2a06a", "#9b6b38", "#ecc89d", "nuss"),
    ("DINkelkeks", "#eac98d", "#b98f48", "#fbe6bd", "keks"),
    ("Umschlagsahne", "#fffdf6", "#d5d0c0", "#ffffff", "herz"),
    ("Betrüffel", "#7a4a33", "#4d2a1a", "#a8755a", "trueffel"),
    ("Infoblockschokolade", "#8f5a37", "#5d3519", "#bd8a66", "block"),
    ("Wassermailone", "#ff7f7a", "#d94f4f", "#ffb5b0", "kerne"),
    ("Bewerbeere", "#9a6fd1", "#6d44a6", "#c5a6ec", "heidel"),
    ("Lebkuchenslauf", "#b9763f", "#834a1d", "#dba777", "stern"),
    ("Deckblattminze", "#a8e6cf", "#63b898", "#d6f7ea", "blatt"),
    ("Wortmeister", "#8fd14f", "#5b9a24", "#c3ee95", "krone"),
]


def zutat(art):
    """Kleinigkeit oben auf der Kugel, Mitte im Ursprung"""
    return {
        "": "",
        "splitter": "".join(
            Gr(f"translate({a} {c}) rotate({w})", r(-5, -1.6, 10, 3.4, "#4a2a18", 1, 0))
            for a, c, w in ((-13, -3, 30), (1, -9, -20), (13, -1, 60), (-4, 5, 10), (9, 8, -40))
        ),
        "bohne": ell(0, -5, 7, 5, "#4a2a18", 2.4) + L("M-5 -5Q0 -2 5 -5", 1.8, "#9a7350"),
        "banane": P("M-13 -4C-6 4 7 4 13 -6C14 -1 9 8 0 8C-7 8 -12 3 -13 -4Z", "#fff3a8", 2.8),
        "beere": P("M0 7C-9 1 -10 -8 0 -9C10 -8 9 1 0 7Z", "#e0284a", 2.8) + P("M-6 -9L0 -13L6 -9L0 -6Z", "#3aa01e", 2),
        "nuss": P("M0 7C-9 5 -9 -6 0 -9C9 -6 9 5 0 7Z", "#a8683a", 2.8)
        + P("M-8 -4C-7 -11 7 -11 8 -4Z", "#e2c08f", 2.4),
        "keks": ci(0, -2, 8.500, "#d9a05a", 2.8)
        + "".join(ci(a, c, 1.5, "#7a4a22", 0) for a, c in ((-3, -5), (3, -3), (-1, 2))),
        "herz": P("M0 7C-14 -3 -8 -12 0 -5C8 -12 14 -3 0 7Z", "#e8483b", 2.8),
        "trueffel": ci(0, -3, 7.5, "#3b1f12", 2.8) + L("M-3 -6q2 -2 4 -1", 1.8, "#8a5a40"),
        "block": r(-9, -10, 18, 14, "#5d3519", 2, 2.8) + L("M0 -10V4M-9 -3H9", 1.8, "#8f5a37"),
        "kerne": "".join(ell(a, c, 1.9, 3, "#22303b", 0) for a, c in ((-11, -2), (0, -8), (11, -1), (-4, 4), (6, 6))),
        "heidel": ci(-5, -2, 5.5, "#3d4fb0", 2.4) + ci(5, -2, 5.5, "#3d4fb0", 2.4) + ci(0, -8, 5.5, "#4f63cc", 2.4),
        "stern": P("M0 -12L3 -5L11 -4L5 1L7 8L0 4L-7 8L-5 1L-11 -4L-3 -5Z", KAESE, 2.6),
        "blatt": P("M-12 2C-10 -10 4 -12 12 -8C10 2 -2 8 -12 2Z", "#3aa01e", 2.8)
        + L("M-9 1Q0 -2 9 -7", 1.8, "#1f6b0f"),
        "krone": P("M-11 5L-13 -8L-5 -2L0 -12L5 -2L13 -8L11 5Z", KAESE, 2.8),
    }[art]


def kugel_(x, y, nr=1, k=1, mit=True, oben=False):
    """Eine Kugel Eis mit Kragen. (x, y) ist die Mitte unten, sie ist 76 breit und 46 hoch. oben: mit Zutat darauf"""
    _, f, d, h, z = SORTEN[(nr - 1) % 14]
    b = P(
        "M-34 -9C-36 -36 -20 -50 0 -50S36 -36 34 -9C40 -8 40 2 31 2C27 6 19 6 16 1C12 6 3 6 0 1C-4 6 -13 6 -16 1C-20 6 -28 5 -31 2C-40 2 -40 -8 -34 -9Z",
        f,
        4.4,
    )
    b += L("M-29 -8Q-16 -3 -2 -8Q14 -3 29 -8", 2.6, d) + P(
        "M-24 -24C-22 -36 -12 -42 -3 -42C-12 -36 -17 -30 -18 -21C-20 -18 -24 -19 -24 -24Z", h, 0
    )
    if mit:
        b += Gr("translate(4 -52)" if oben else "translate(5 -25) scale(.82)", zutat(z))
    return an(x, y, k, b)


def waffel(x, y, k=1, h=92):
    """Eistüte, (x, y) ist die Spitze unten"""
    raster = "".join(
        L(f"M{a} {-h}L{a + 46} 0", 2.4, WAFFEL_D) + L(f"M{a + 46} {-h}L{a} 0", 2.4, WAFFEL_D)
        for a in range(-80, 60, 15)
    )
    form = f"M-32 {-h}H32L4 -4Q0 2 -4 -4Z"
    b = (
        f'<clipPath id="wf{h}"><path d="{form}"/></clipPath>'
        + P(form, WAFFEL, 0)
        + f'<g clip-path="url(#wf{h})">{raster}</g>'
        + P(form, "none", 4.6)
    )
    return an(x, y, k, b + r(-36, -h - 9, 72, 15, WAFFEL, 5, 4.4))


def eistuete(x, y, k=1, kugeln=(4, 3, 1), w=0):
    """Tüte mit Kugeln übereinander. (x, y) ist die Spitze"""
    b = "".join(
        kugel_(
            (-1) ** i * (1.5 if len(kugeln) > 2 else 0),
            -100 - i * 33,
            n,
            0.92,
            oben=i == len(kugeln) - 1,
            mit=i == len(kugeln) - 1,
        )
        for i, n in enumerate(kugeln)
    )
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", waffel(0, 0) + b)


def portionierer(k=1, w=0):
    """Eisportionierer, der Griff liegt im Ursprung"""
    return Gr(
        f"rotate({w}) scale({k})",
        L("M0 14V-26", 11)
        + L("M0 14V-26", 5, "#c3ccd1")
        + P("M-15 -28C-15 -50 15 -50 15 -28Z", "#dfe5e8", 4)
        + L("M-9 -33C-8 -42 4 -44 8 -38", 2.6, "#fff")
        + r(-5, 4, 10, 17, "#e8483b", 4, 3.4),
    )


# ================= Papier und Büro =================
def strich_(x, y, w, f="#9aa7b0", h=4):
    return r(x, y, w, h, f, 2, 0)


def brief_(x, y, b=96, h=132, w=0, innen_="", k=1, farbe="#fff"):
    """Ein Blatt Papier, (x, y) ist die Mitte"""
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        r(-b / 2, -h / 2, b, h, farbe, 3, 4.4) + Gr(f"translate({-b / 2} {-h / 2})", innen_),
    )


def umschlag(x, y, k=1, w=0, farbe="#fffdf4", marke_=True, fenster_=False):
    """Briefumschlag 110 mal 70, (x, y) ist die Mitte"""
    b = r(-55, -35, 110, 70, farbe, 4, 4.4)
    if marke_:
        b += r(33, -28, 15, 18, EIS, 1, 2.6) + Gr("translate(40.500 -12) scale(.2)", kugel_(0, -4, 4, 1, False))
    if fenster_:
        b += r(-45, -2, 48, 24, EIS_H, 3, 2.6) + "".join(
            strich_(-40, a, c, "#6f7b82", 3) for a, c in ((3, 34), (9, 28), (15, 36))
        )
    else:
        b += "".join(strich_(-12, a, c, "#6f7b82", 3.4) for a, c in ((2, 44), (10, 34), (18, 48)))
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", b)


def umschlag_zu(x, y, k=1, w=0, farbe="#fffdf4", siegel=SCHULROT):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        r(-46, -30, 92, 60, farbe, 4, 4.4)
        + P("M-45 -28L0 8L45 -28", "none", 4)
        + (ci(0, 6, 8.5, siegel, 3.4) if siegel else ""),
    )


def thermometer(x, y, k=1, t=19, lo=0, hi=40):
    """Zimmerthermometer, (x, y) ist die Mitte der Kugel"""
    h = 92 * (t - lo) / (hi - lo)
    b = r(-15, -116, 30, 128, "#fff", 15, 4.4) + ci(0, 0, 17, "#fff", 4.4) + r(-5, -108, 10, 104, "#e9eef1", 5, 2.6)
    b += r(-4, -12 - h, 8, h + 10, "#e8483b", 4, 0) + ci(0, 0, 11, "#e8483b", 2.6)
    b += "".join(L(f"M7 {-12 - 92 * i / 8}H13", 2.4) for i in range(9))
    return an(x, y, k, b)


def heizung(x, y, k=1, rippen=5):
    """Heizkörper, (x, y) ist die Mitte am Boden"""
    w = rippen * 20
    b = "".join(r(-w / 2 + i * 20, -74, 17, 70, "#f4f7f9", 6, 4) for i in range(rippen)) + L(
        f"M{-w / 2 - 6} -14H{w / 2 + 6}M{-w / 2 - 6} -62H{w / 2 + 6}", 3.4
    )
    b += r(w / 2 + 2, -70, 16, 16, "#e8483b", 5, 3.6)
    return an(x, y, k, b)


def theke(x, y, b_=200, h=86, k=1):
    """Ladentheke mit gestreifter Front, (x, y) ist die Mitte am Boden"""
    n = round(b_ / 22)
    s = b_ / n
    b = r(-b_ / 2, -h + 10, b_, h - 10, "#fff", 3, 0) + "".join(
        r(round(-b_ / 2 + i * s, 1), -h + 10, round(s, 1), h - 10, EIS, 0, 0) for i in range(0, n, 2)
    )
    b += r(-b_ / 2, -h + 10, b_, h - 10, "none", 3, 4.6) + r(-b_ / 2 - 9, -h, b_ + 18, 14, "#c98a4b", 5, 4.4)
    return an(x, y, k, b)


def markise(x, y, b_=240, n=8, f=SCHULROT, h=40):
    """Markise, (x, y) ist die Mitte oben"""
    s = b_ / n
    b = ""
    for i in range(n):
        a, c = -b_ / 2 + i * s, -b_ / 2 + (i + 1) * s
        u = lambda q: round(q * 1.08, 1)
        b += P(f"M{a:.1f} 0H{c:.1f}L{u(c)} {h}A{s * 0.54:.1f} 11 0 0 1 {u(a)} {h}Z", (f, "#fff")[i % 2], 4)
    return Gr(f"translate({x} {y})", b)


def ladenschild_(x, y, k=1, t="Kalte Flosse", b_=170):
    w = b_
    return an(
        x,
        y,
        k,
        r(-w / 2, -21, w, 42, SCHULBLAU, 9, 4.6)
        + txt(0, 8.5, t, 23, "#fff")
        + Gr(f"translate({-w / 2 + 2} 2) rotate(-14) scale(.42)", waffel(0, 42) + kugel_(0, -58, 4, 1, False)),
    )


def milchwagen(x, y, k=1, t="10.000 l"):
    """Tankwagen mit Milch, schaut nach links, (x, y) ist die Mitte am Boden, etwa 260 breit"""
    b = r(-34, -92, 160, 62, "#fff", 30, 5) + r(-34, -66, 160, 14, EIS, 0, 0) + r(-34, -92, 160, 62, "none", 30, 5)
    b += r(-42, -34, 172, 12, "#5a666c", 3, 4.4)
    b += (
        P("M-118 -22V-66Q-118 -72 -113 -74L-98 -98Q-96 -102 -90 -102H-46V-22Z", "#3aa01e", 5)
        + P("M-104 -72L-92 -92H-74V-72Z", EIS_H, 3.8)
        + L("M-60 -60V-44", 3.6)
    )
    b += "".join(ci(a, -12, 15, "#22303b", 4.4) + ci(a, -12, 6, "#c3ccd1", 0) for a in (-88, 4, 92))
    b += r(-120, -32, 14, 9, KAESE, 2, 3) + txt(48, -43, t, 25, "#1a4d80") + r(20, -101, 40, 10, "#c3ccd1", 4, 4)
    return an(x, y, k, b)


def schlips(t, x, y, g=22, f="#11181b", w=0):
    return Gr(f"translate({x} {y}) rotate({w})", txt(0, 0, t, g, f))


# ================= Figuren einzeln =================
# viewBox: x, y, Breite, Höhe. Alle Pinguine haben denselben Ausschnitt, damit sie nebeneinander gleich groß sind
PV = (-112, -218, 224, 232)


def blatt_in(b=62, h=84, w=0, zeilen=5, kopf_=SCHULBLAU, mehr=""):
    """Kleines Schriftstück in der Flosse, Mitte im Ursprung"""
    t = r(-b / 2, -h / 2, b, h, "#fff", 3, 4)
    if kopf_:
        t += r(-b / 2 + 8, -h / 2 + 9, b * 0.5, 8, kopf_, 2, 0)
    t += "".join(
        strich_(-b / 2 + 8, -h / 2 + 25 + i * 10.5, (b - 16) * (1, 0.86, 0.95, 0.7, 0.9, 0.5)[i % 6], "#9aa7b0", 4)
        for i in range(zeilen)
    )
    return Gr(f"rotate({w})", t + mehr)


def stift_(w=0, f="#ffd21f", k=1):
    """Bleistift, die Spitze zeigt nach oben"""
    return Gr(
        f"rotate({w}) scale({k})",
        r(-5, -30, 10, 50, f, 2, 3.6)
        + P("M-5 -30L0 -43L5 -30Z", "#f3d9b0", 3.2)
        + P("M-2 -37L0 -43L2 -37Z", "#22303b", 0)
        + r(-5, 15, 10, 8, "#f7839b", 3, 3.2),
    )


def tasse(k=1, f="#e8483b", dampf=True):
    b = P("M-14 -12H14V8Q14 15 7 15H-7Q-14 15 -14 8Z", f, 3.8) + L("M14 -6q11 0 11 8t-11 8", 3.8)
    if dampf:
        b += L("M-6 -20q-5 -6 0 -11t0 -10M6 -20q-5 -6 0 -11t0 -10", 3, "#8b969b")
    return Gr(f"scale({k})", b)


def waermflasche(k=1):
    return Gr(
        f"scale({k})",
        r(-7, -34, 14, 12, "#a5140d", 3, 3.4)
        + P("M-9 -24H9C12 -16 20 -14 20 -4V20Q20 27 12 27H-12Q-20 27 -20 20V-4C-20 -14 -12 -16 -9 -24Z", "#e8483b", 4)
        + L("M-11 -4H11M-11 6H11M-11 16H11", 3, "#b3261d"),
    )


@figur("pola", *PV)
def _():
    return pola(0, 0)


@figur("pola-zeigt", -112, -218, 252, 232)
def _():
    return pola(0, 0, 1, ("huefte", "zeigt"), mund="offen", blick=(1, 0))


@figur("pola-schreibt", -128, -218, 240, 232)
def _():
    brett = Gr("translate(-4 -6) rotate(8)", blatt_in(66, 84))
    return pola(0, 0, 1, ("haelt", "vor"), (brett, stift_(-40, "#ffd21f", 0.95)), blick=(-0.9, 0.7))


@figur("pola-denkt", *PV)
def _():
    return pola(0, 0, 1, ("huefte", "vor"), mund="schief", blick=(0.8, -0.9))


@figur("pola-streng", *PV)
def _():
    return pola(0, 0, 1, ("huefte", "huefte"), mund="schief", augen="genervt")


@figur("pola-jubelt", *PV)
def _():
    return pola(0, 0, 1, ("hoch", "hoch"), mund="offen", augen="zu")


@figur("pola-schwitzt", -104, -218, 244, 232)
def _():
    faecher = Gr(
        "rotate(18)",
        P("M0 6L-34 -30A48 48 0 0 1 34 -30Z", "#fff", 4) + L("M0 6L-18 -40M0 6V-44M0 6L18 -40", 2.6, "#8b969b"),
    )
    return pola(0, 0, 1, ("ab", "haelt"), ("", faecher), mund="traurig", schweiss=3, blick=(0, 0.4))


@figur("pola-brief", -112, -218, 246, 232)
def _():
    return pola(0, 0, 1, ("huefte", "haelt"), ("", Gr("translate(10 -8)", umschlag_zu(0, 0, 0.72, -8))), blick=(1, 0.3))


@figur("pola-eis", -112, -252, 262, 266)
def _():
    return pola(0, 0, 1, ("huefte", "haelt"), ("", eistuete(10, 32, 0.62, (13, 4, 3))), blick=(1, -0.3))


@figur("pola-laptop", -112, -218, 224, 232)
def _():
    lap = Gr(
        "translate(0 -46)",
        P("M-38 -42H38L42 2H-42Z", "#5a666c", 4.2)
        + r(-48, 1, 96, 9, "#8b969b", 4, 4)
        + Gr("translate(0 -17) scale(.34)", kugel_(0, 16, 4, 1, False)),
    )
    return pola(0, 0, 1, ("ab", "ab"), blick=(0, 1), vorn=lap)


@figur("pit", *PV)
def _():
    return pit(0, 0)


@figur("pit-stolz", -148, -222, 254, 236)
def _():
    zettel = Gr(
        "translate(-10 -14) rotate(-10)",
        blatt_in(74, 92, 0, 0, "")
        + txt(0, -18, "Eis Diele", 14, "#e8483b")
        + "".join(strich_(-26, -4 + i * 11, w, "#9aa7b0", 4) for i, w in enumerate((50, 30, 44)))
        + ci(18, 30, 6, WAFFEL, 0),
    )
    return pit(0, 0, 1, ("haelt", "hoch"), (zettel, ""), mund="offen", blick=(-0.6, 0.2))


@figur("pit-ratlos", -112, -222, 246, 236)
def _():
    frage = txt(94, -150, "?", 52, "#1a4d80")
    return pit(0, 0, 1, ("ab", "huefte"), mund="schief", blick=(0.6, -0.9), vorn=frage)


@figur("pit-erschrickt", *PV)
def _():
    return pit(0, 0, 1, ("hoch", "hoch"), mund="o", blick=(0, 0))


@figur("pit-kugel", -112, -262, 250, 276)
def _():
    return pit(
        0,
        0,
        1,
        ("huefte", "haelt"),
        ("", Gr("translate(8 4)", portionierer(1.1, 24))),
        mund="offen",
        vorn=kugel_(-2, -200, 4, 0.9, False) + P("M-26 -198q-3 14 2 20M16 -198q2 10 -1 16", "none", 0),
    )


def pit_rutscht_():
    """Pit rutscht auf dem Bauch nach rechts, von der Seite"""
    b = P("M-78 -18C-92 -30 -96 -34 -104 -30C-98 -22 -98 -14 -104 -6C-94 -2 -84 -4 -76 -8Z", SCHNABEL_O, 4)
    b += P("M-82 -14C-80 -52 -26 -62 20 -58C60 -56 84 -48 86 -28C88 -6 62 0 10 0C-40 0 -78 0 -82 -14Z", FRACK, 5)
    b += P("M-66 -8C-50 -30 10 -24 46 -30C72 -32 80 -20 72 -12C60 -2 0 -3 -66 -8Z", "#fff", 0)
    b += P("M-4 -44C-34 -66 -66 -66 -84 -58C-66 -46 -40 -34 -12 -32Z", FRACK_H, 4.4)
    b += ell(64, -35, 9.5, 10.5, "#fff", 3.6) + ci(67, -34, 5.2, "#160b05", 0) + ci(65.5, -36, 1.8, "#fff", 0)
    b += P("M82 -32C96 -34 104 -28 108 -22C98 -18 88 -18 80 -22Z", SCHNABEL_O, 3.8) + L("M82 -25L104 -23", 2.4)
    b += L("M30 -58C40 -40 40 -20 32 -3", 18) + L("M30 -58C40 -40 40 -20 32 -3", 10, SCHULROT)
    b += P("M28 -56C6 -72 -16 -74 -30 -84L-38 -70C-20 -62 2 -54 22 -46Z", SCHULROT, 4.2)
    return b + Gr(
        "translate(64 -51) rotate(16)",
        P("M-26 2C-28 -28 24 -30 26 0Z", SCHULROT, 4.4)
        + r(-30, -3, 60, 12, "#fff", 6, 4)
        + ci(-16, -24, 8, "#fff", 3.8),
    )


@figur("pit-rutscht", -112, -104, 226, 112)
def _():
    return pit_rutscht_()


@figur("dora", -112, -240, 224, 254)
def _():
    return dora(0, 0, 1, ("tasse", "tasse"), vorn=Gr("translate(0 -74)", tasse(1.1)))


@figur("dora-dreht", -112, -240, 262, 254)
def _():
    rad = Gr(
        "translate(112 -62)",
        ci(0, 0, 17, "#e8483b", 4.4) + L("M-9 -9L9 9M9 -9L-9 9", 4) + L("M17 0H34", 9) + L("M17 0H34", 4, "#c3ccd1"),
    )
    return dora(0, 0, 1, ("huefte", "dreht"), mund="froh", vorn=rad, blick=(1, 0.6))


@figur("dora-liest", -112, -240, 224, 254)
def _():
    return dora(
        0, 0, 1, ("tasse", "tasse"), mund="ernst", blick=(0, 1), vorn=Gr("translate(0 -78)", blatt_in(60, 62, -3, 3))
    )


@figur("alma", -112, -232, 224, 246)
def _():
    return alma(0, 0)


@figur("alma-winkt", -112, -232, 224, 246)
def _():
    return alma(0, 0, 1, ("huefte", "winkt"), mund="offen", mappe_=False)


@figur("alma-nervoes", -112, -232, 224, 246)
def _():
    return alma(0, 0, 1, mund="nervoes", blick=(-1, 0))


@figur("alma-jubelt", -112, -232, 224, 246)
def _():
    return alma(0, 0, 1, ("hoch", "hoch"), mund="offen", mappe_=False, augen="zu")


@figur("erik", -124, -240, 248, 254)
def _():
    return erik(0, 0)


@figur("erik-kiste", -124, -240, 248, 254)
def _():
    kiste = Gr(
        "translate(0 -74)",
        r(-46, -30, 92, 56, EIS, 5, 4.6)
        + L("M-46 -10H46", 3.4)
        + txt(0, 15, "EIS", 20, "#1a4d80")
        + L("M-30 -22l8 6M-12 -24l6 8", 3, "#fff"),
    )
    return erik(0, 0, 1, ("traegt", "traegt"), mund="offen", vorn=kiste)


# ================= Der Laden: Übersicht =================
KACHELN = ("#eef6f9", "#d5e8f0")
WAND, WAND_D = "#c9ecdf", "#b5e0d0"


def boden_laden(y, b_=390, h_=251, n=10, m=None):
    """Schachbrettboden in Schrägansicht. Bei x = m laufen die Fugen senkrecht, sonst in der Mitte"""
    m = m or b_ / 2
    t = r(-9, y, b_ + 18, h_ - y + 9, KACHELN[0], 0, 0)
    zeilen = 4
    for j in range(zeilen):
        a = y + (h_ - y + 4) * (j / zeilen) ** 1.25
        c = y + (h_ - y + 4) * ((j + 1) / zeilen) ** 1.25
        s = lambda q: 1 + 0.55 * (q - y) / (h_ - y)
        for i in range(-n, n):
            if (i + j) % 2:
                w = b_ / n * 0.9
                t += P(
                    f"M{m + i * w * s(a):.1f} {a:.1f}H{m + (i + 1) * w * s(a):.1f}L{m + (i + 1) * w * s(c):.1f} {c:.1f}H{m + i * w * s(c):.1f}Z",
                    KACHELN[1],
                    0,
                )
    return (
        f'<clipPath id="bo{y}"><rect x="-9" y="{y}" width="{b_ + 18}" height="{h_ - y + 9}"/></clipPath><g clip-path="url(#bo{y})">{t}</g>'
        + L(f"M-9 {y}H{b_ + 9}", 4.6)
    )


def wand_laden(b_=390, y=200, n=13, f=(WAND, WAND_D)):
    s = b_ / n
    return r(-9, -9, b_ + 18, y + 9, f[0], 0, 0) + "".join(
        r(round(i * s, 1), -9, round(s, 1), y + 9, f[1], 0, 0) for i in range(0, n, 2)
    )


@teil("laden", 1000, 460)
def _():
    """Der Laden von innen. Die linke Hälfte zeigt Theke und Eisturm, die rechte die Schlange.
    Am Handy stehen die Hälften untereinander, deshalb liegt nichts Wichtiges auf der Mitte (x = 500)"""
    b = wand_laden(1000, 318, 25) + boden_laden(318, 1000, 460, 16, 330)
    # Schild und Markise über der Theke
    b += markise(186, 20, 150, 5) + ladenschild_(188, 94, 0.8, "Kalte Flosse", 178)
    # Fenster mit Blick auf München
    himmel_ = r(620, 36, 250, 168, "#cfeefc", 0, 0) + Gr(
        "translate(0 -14)", ci(835, 84, 17, "#ffd23f", 0) + wolken((680, 84, 0.9), (770, 66, 0.6))
    )
    himmel_ += (
        r(620, 176, 250, 30, "#a9d977", 0, 0)
        + Gr("translate(700 184) scale(.72)", frauenkirche(0, 0, 1))
        + Gr("translate(800 186) scale(.6)", olympiaturm(0, 0, 1))
    )
    b += f'<clipPath id="fe"><rect x="620" y="36" width="250" height="168" rx="6"/></clipPath><g clip-path="url(#fe)">{himmel_}</g>'
    b += r(620, 36, 250, 168, "none", 6, 6) + L("M745 38V202", 5) + r(608, 202, 274, 12, "#fff", 4, 4.4)
    # Tür
    b += r(908, 92, 84, 226, "#a5140d", 4, 5) + r(920, 106, 60, 96, EIS_H, 3, 4) + ci(920, 226, 5, KAESE, 3)
    return b


@teil("theke", 290, 134)
def _():
    """Steht vor Pola, deshalb ein eigenes Bild"""
    return theke(145, 130, 262, 124)


@teil("staender", 104, 44)
def _():
    """Darin steckt die Tüte mit dem Eisturm"""
    return r(4, 22, 96, 18, "#c98a4b", 5, 4.6) + r(22, 5, 60, 18, "#e0a569", 5, 4.4)


@teil("kugel", 84, 56)
def _():
    """Leere Kugel: So sieht eine Sorte aus, die es noch nicht gibt"""
    d = "M8 42C6 15 22 1 42 1S78 15 76 42C82 43 82 53 73 53C69 57 61 57 58 52C54 57 45 57 42 52C38 57 29 57 26 52C22 57 14 56 11 53C2 53 2 43 8 42Z"
    return f'<path d="{d}" fill="#fff" fill-opacity=".55" stroke="#5a666c" stroke-width="2.6" stroke-dasharray="6 5"/>'


@teil("waffel", 84, 112)
def _():
    return waffel(42, 106, 1, 90)


@teil("panorama", 420, 297)
def _():
    """Innenseite des Flyers in Stunde 3. Wort und Rutsche gehen über alle drei Teile, daran erkennt man die Reihenfolge"""
    b = r(0, 0, 420, 297, "#cfeefc", 0, 0) + ci(372, 92, 20, "#ffd23f", 0) + wolken((56, 92, 0.8), (226, 88, 0.7))
    b += Gr("translate(258 232) scale(.66)", frauenkirche(0, 0, 1))
    b += P("M-10 300V150C60 140 92 158 128 186C186 232 262 250 430 250V300Z", "#fff", 5)
    b += P("M-10 300V176C50 168 84 180 120 208C180 252 262 270 430 272V300Z", "#a9dcf3", 0)
    b += alma(44, 146, 0.42, ("hoch", "hoch"), mund="offen")
    b += Gr("translate(146 196) rotate(33) scale(.62)", pit_rutscht_())
    b += pola(352, 262, 0.62, ("hoch", "hoch"), mund="offen")
    for x, t in ((70, "WILL"), (210, "KOM"), (350, "MEN")):
        b += txt(x, 56, t, 52, SCHULROT)
    return b


@teil("fenster", 384, 330)
def _():
    """Stunde 7: Im Brief und im Umschlag mit Fenster steht die Anschrift an derselben Stelle"""
    grau, gelb = "#9aa7b0", "#ffe15c"
    anschrift = lambda x, y, k=1: strich_(x, y, 46 * k, grau, 2.6 * k) + "".join(
        strich_(x, y + (8 + 10 * i) * k, w * k, "#22303b", 4.4 * k) for i, w in enumerate((62, 50, 42, 56))
    )
    blatt = r(0, 0, 186, 263, "#fff", 3, 4.6)
    blatt += "".join(strich_(128, 16 + 9 * i, w, grau) for i, w in enumerate((40, 32, 44)))
    blatt += r(15, 50, 84, 58, gelb, 4, 3.4) + anschrift(22, 57)
    blatt += strich_(136, 120, 34, grau) + strich_(20, 138, 104, "#22303b", 5) + strich_(20, 155, 64, grau)
    blatt += "".join(strich_(20, 170 + 10 * i, w, grau) for i, w in enumerate((146, 138, 92)))
    blatt += strich_(20, 216, 58, grau) + strich_(20, 240, 44, grau)
    # Hier wird gefaltet
    falz = '<path d="M-10 {0}H196" fill="none" stroke="#1d7ca1" stroke-width="2.600" stroke-dasharray="7 6"/>'
    blatt += falz.format(88 + 26) + falz.format(88 * 2 + 26)
    brief = r(-106, -54, 212, 108, "#f6dfae", 5, 4.8) + P("M-104 -52L0 12L104 -52", "none", 0)
    brief += r(-88, -14, 100, 56, "#fff", 6, 4) + r(-84, -10, 92, 48, gelb, 4, 0) + anschrift(-76, -4, 0.96)
    brief += r(66, -42, 26, 30, EIS, 1, 3) + Gr("translate(79 -16) scale(.34)", kugel_(0, -4, 4, 1, False))
    return (
        Gr("translate(16 14)", blatt)
        + Gr("translate(266 262) rotate(-3)", brief)
        + P("M122 92C186 92 214 120 218 178", "none", 6)
        + P("M205 170L219 188L231 169", "none", 6)
    )


for _i in range(14):
    merke(TEILE, f"kugel-{_i + 1}", 84, 56)(lambda i=_i: kugel_(42, 53, i + 1))
    merke(TEILE, f"eis-{_i + 1}", 84, 118)(lambda i=_i: eistuete(42, 114, 0.62, (i + 1,)))


# ================= Titelbilder =================
# Die Überschrift der Kachel verdeckt oben etwa 70 Punkte, links unten steht ein Schild, rechts unten das Abzeichen
def strahlen_(f, d, x=195, y=300, n=18):
    return W(f) + "".join(
        P(
            f"M{x} {y}L{x + 700 * math.cos(a):.1f} {y + 700 * math.sin(a):.1f}L{x + 700 * math.cos(a + math.pi / n):.1f} {y + 700 * math.sin(a + math.pi / n):.1f}Z",
            d,
            0,
        )
        for a in (2 * math.pi * i / n for i in range(n))
    )


def tl(x, y, t, g=15, f="#11181b"):
    """Text linksbündig"""
    return txt(round(x + laenge(t, g) / 2, 1), y, t, g, f)


def tr(x, y, t, g=15, f="#11181b"):
    """Text rechtsbündig"""
    return txt(round(x - laenge(t, g) / 2, 1), y, t, g, f)


def zeichen_(x, y, t, g=15, f="#4f9ccf", w=0):
    """Formatierungszeichen wie in Word: ¶, →, ·"""
    return Gr(f"translate({x} {y}) rotate({w})", txt(0, 0, t, g, f))


@titel("i211")
def _():
    """Klassenseite: oben links die Überschrift, unten links das Schild mit dem Namen der Geschichte"""
    b = wand_laden(390, 204, 13) + boden_laden(204)
    turm = eistuete(160, 204, 0.6, (13, 4, 3, 9))
    b += theke(262, 250, 210, 84)
    b += pola(
        286,
        218,
        0.72,
        ("huefte", "haelt"),
        ("", Gr("translate(16 2) scale(1.2)", umschlag_zu(0, 0, 0.66, -8))),
        mund="offen",
    )
    b += theke(262, 250, 210, 62)
    return b + Gr("translate(-4 -8)", turm) + r(138, 184, 34, 12, "#c98a4b", 4, 4)


@titel("i211-1")
def _():
    """Pits Aushang an der Ladentür"""
    b = W("#ffe2b8") + r(-9, 226, 420, 40, "#d9cbb8", 0, 0) + L("M-9 226H400", 4.6)
    b += r(150, 62, 150, 166, SCHULBLAU, 5, 5) + r(162, 74, 126, 142, EIS_H, 4, 4)
    b += markise(225, 50, 184, 7, SCHULROT, 26)
    t = (
        r(0, 0, 104, 118, "#fff", 3, 4.4)
        + zeichen_(16, 24, "····", 15)
        + txt(62, 25, "Eis Diele", 15, "#e8483b")
        + zeichen_(14, 42, "¶")
        + zeichen_(14, 58, "¶")
        + zeichen_(14, 74, "¶")
    )
    t += strich_(10, 84, 58) + zeichen_(78, 90, "¶") + strich_(10, 98, 74) + zeichen_(93, 104, "¶")
    b += Gr("translate(172 94) rotate(-7)", t) + "".join(
        Gr(f"translate({x} {y}) rotate({w})", r(-13, -5, 26, 10, "#ffe98a", 1, 2.6))
        for x, y, w in ((178, 96, -40), (270, 84, 32))
    )
    return (
        b
        + pit(74, 244, 0.78, ("huefte", "zeigt"), mund="offen", blick=(1, 0))
        + pola(342, 246, 0.78, ("ab", "huefte"), mund="schief", augen="genervt", blick=(-1, -0.2))
    )


@titel("i211-2")
def _():
    """Die Eiskarte mit Punkten bis zum Preis"""
    b = strahlen_("#d4f1e4", "#c3e9d9", 130, 320)
    zeile = (
        lambda y, n, p, f: tl(56, y, n, 15.5, "#fff")
        + "".join(
            ci(q, y - 3, 1.5, "#9fd9bf", 0) for q in range(56 + int(laenge(n, 15.5)) + 9, int(238 - laenge(p, 15.5)), 7)
        )
        + tr(246, y, p, 15.5, "#ffe169")
        + kugel_(39, y + 2, f, 0.3, False)
    )
    b += r(12, 76, 250, 166, "#8a5a35", 8, 5) + r(21, 85, 232, 148, "#26463a", 4, 4)
    b += (
        txt(137, 108, "Eiskarte", 20, "#ffffff")
        + zeile(136, "Vanille", "1,80 €", 3)
        + zeile(160, "Schoko", "1,80 €", 9)
        + zeile(184, "Hering", "0,90 €", 7)
        + zeile(208, "Südpol", "18,50 €", 13)
    )
    return b + pola(332, 246, 0.84, ("zeigt", "huefte"), mund="offen", blick=(-1, 0.1))


@titel("i211-3")
def _():
    """Der Wickelfalzflyer, halb aufgeklappt"""
    b = W("#e5dcfa") + tisch(228, "#c98a4b")
    b += (
        P("M52 92L128 76V226L52 242Z", "#fff", 5)
        + P("M128 76L204 92V242L128 226Z", "#eef6f9", 5)
        + P("M204 92L268 72V222L204 242Z", "#fff", 5)
    )
    b += Gr(
        "matrix(1 -.21 0 1 0 0)",
        strich_(62, 122, 44, SCHULROT, 9)
        + "".join(strich_(62, 142 + i * 13, w) for i, w in enumerate((54, 46, 54, 50, 38, 52, 30))),
    )
    b += Gr("matrix(1 .21 0 1 0 0)", Gr("translate(166 176) scale(.62)", eistuete(0, 0, 1, (13, 4))))
    b += Gr(
        "matrix(1 -.31 0 1 0 0)",
        strich_(214, 176, 34, SCHULBLAU, 9)
        + "".join(strich_(214, 196 + i * 13, w) for i, w in enumerate((44, 36, 44, 30, 40, 24))),
    )
    b += P("M138 74Q166 48 196 78", "none", 5, "#e8483b") + P("M186 68L198 82L202 64Z", "#e8483b", 3, "#e8483b")
    return b + pit(328, 246, 0.84, ("huefte", "hoch"), mund="schief", blick=(-1, 0))


@titel("i211-4")
def _():
    """Ein Textfeld mit Anfassern auf dem Flyer"""
    b = strahlen_("#ffd9e2", "#ffcbd7", 150, 320)
    b += Gr(
        "rotate(-3 140 160)",
        r(28, 74, 220, 168, "#1d7ca1", 5, 5)
        + Gr("translate(84 228) scale(.98)", eistuete(0, 0, 1, (4, 13)))
        + P("M28 214Q90 200 140 216T248 210V242H28Z", "#fff", 0)
        + r(28, 74, 220, 168, "none", 5, 5),
    )
    feld = (
        r(122, 100, 108, 62, "#fffdf4", 2, 3.4)
        + txt(176, 127, "Kalte", 23, SCHULROT)
        + txt(176, 151, "Flosse", 23, SCHULROT)
    )
    feld += "".join(ci(x, y, 5, "#fff", 3) for x in (122, 176, 230) for y in (100, 131, 162) if (x, y) != (176, 131))
    b += Gr("rotate(-3 140 160)", feld)
    b += Gr("translate(236 176)", P("M0 0V30L7.500 23L13 35L19 32L13.500 21H23Z", "#fff", 3.4))
    return b + pola(326, 246, 0.84, ("huefte", "ab"), mund="froh", blick=(-1, 0))


@titel("i211-5")
def _():
    """Das Küchenbuch mit Nummern und Punkten, Pit hat eine Kugel auf dem Kopf"""
    b = W("#ffeaa8") + tisch(226, "#c98a4b")
    b += P("M18 96Q76 78 134 98Q192 78 250 96V230Q192 214 134 234Q76 214 18 230Z", "#fffdf4", 5) + L("M134 98V234", 4)
    b += "".join(
        tl(32, 126 + i * 24, f"{i + 1}.", 17, SCHULROT) + strich_(56, 117 + i * 24, w, "#6f7b82", 5)
        for i, w in enumerate((62, 54, 64, 44))
    )
    b += "".join(
        ci(156 + e * 18, 118 + i * 20, 4.4, SCHULBLAU if not e else "#fff", 2.6)
        + strich_(168 + e * 18, 115 + i * 20, w, "#6f7b82", 5)
        for i, (e, w) in enumerate(((0, 62), (1, 40), (1, 46), (0, 54), (1, 36)))
    )
    return b + pit(
        326,
        250,
        0.8,
        ("haelt", "huefte"),
        (Gr("translate(-2 2)", portionierer(1.15, -24)), ""),
        mund="o",
        vorn=kugel_(-2, -196, 4, 0.9, False),
    )


@titel("i211-6")
def _():
    """Zehntausend Liter statt zehn"""
    b = himmel("#cfeefc", "#d9cbb8", 214) + milchwagen(250, 226, 0.98)
    b += pit(70, 250, 0.84, ("hoch", "hoch"), mund="o", blick=(1, 0))
    b += P("M-9 222Q20 212 48 222T110 222T170 226T250 232T330 230T400 232V260H-9Z", "#fff", 4.6)
    return b + L("M20 240q12 -6 24 0M120 244q12 -6 24 0M230 246q12 -6 24 0", 3, "#c9dbe4")


@titel("i211-7")
def _():
    """Pola in ihrer Wohnung: 19 Grad"""
    b = W("#ffd1b0") + r(-9, 214, 420, 50, "#b9773f", 0, 0) + L("M-9 214H400", 4.6)
    b += heizung(70, 218, 1.12, 5) + "".join(L(f"M{x} 128q-8 -10 0 -20t0 -18", 4.4, "#e8483b") for x in (36, 66, 96))
    b += thermometer(160, 176, 0.92, 19) + Gr(
        "translate(186 104)", r(-4, -19, 72, 34, "#fff", 9, 4) + txt(32, 7, "19 °C", 21, SCHULROT)
    )
    return b + pola(
        308,
        246,
        0.9,
        ("haelt", "hoch"),
        (Gr("translate(-10 -12)", blatt_in(60, 78, -8, 4)), ""),
        mund="traurig",
        schweiss=4,
        blick=(-0.8, 0.2),
    )


@titel("i211-8")
def _():
    """Frau Medar hat den Brief falsch verstanden und dreht auf"""
    b = W("#d9d3f7") + r(-9, 218, 420, 46, "#a98ad6", 0, 0) + L("M-9 218H400", 4.6)
    b += Gr(
        "translate(190 168)",
        r(-46, -62, 92, 44, "#fff", 9, 4.4) + txt(0, -31, "26 °C", 25, SCHULROT) + L("M0 -18V8", 7),
    )
    rad = Gr(
        "translate(112 -62)",
        ci(0, 0, 19, "#e8483b", 4.4)
        + L("M-10 -10L10 10M10 -10L-10 10", 4)
        + L("M19 0H56", 9)
        + L("M19 0H56", 4, "#c3ccd1"),
    )
    b += dora(74, 248, 0.84, ("huefte", "dreht"), mund="froh", vorn=rad, blick=(1, 0.6))
    return b + pola(318, 248, 0.84, ("huefte", "huefte"), mund="o", schweiss=4, blick=(-1, 0))


@titel("i211-9")
def _():
    """Geschäftsbrief mit Briefkopf, Infoblock und Preis, dahinter das Schulfest"""
    b = himmel("#cfeefc", "#a9d977", 206) + "".join(
        P(
            f"M{i * 30 - 6} {72 + (i % 2) * 3}L{i * 30 + 18} {73 + (i % 2) * 3}L{i * 30 + 6} {94 + (i % 2) * 3}Z",
            (SCHULROT, SCHULGRUEN, SCHULBLAU, KAESE)[i % 4],
            3.4,
        )
        for i in range(14)
    )
    b += L("M-9 72Q195 82 400 72", 3.4)
    brief = (
        r(0, 0, 148, 176, "#fff", 4, 5)
        + r(0, 0, 148, 26, SCHULBLAU, 4, 0)
        + r(0, 0, 148, 176, "none", 4, 5)
        + txt(74, 19, "Kalte Flosse", 14.5, "#fff")
    )
    brief += "".join(strich_(12, 40 + i * 9, w, "#9aa7b0", 4) for i, w in enumerate((44, 36, 46))) + "".join(
        strich_(98, 40 + i * 9, w, "#7cc4e4", 4) for i, w in enumerate((38, 30, 36, 26))
    )
    brief += strich_(12, 84, 84, "#22303b", 6) + "".join(strich_(12, 100 + i * 10, w) for i, w in enumerate((122, 108)))
    brief += (
        tl(12, 142, "300 Kugeln", 12.5) + tr(137, 142, "360,00 €", 12.5) + L("M12 148H136", 2.6) + strich_(12, 158, 58)
    )
    b += Gr("translate(84 78) rotate(-4)", brief)
    return (
        b
        + pola(312, 246, 0.86, ("zeigt", "huefte"), mund="offen", blick=(-1, 0))
        + Gr("translate(40 244)", eistuete(0, 0, 0.72, (4, 13, 3), -6))
    )


@titel("i211-10")
def _():
    """214 Antworten: Pit hat alle Adressen in „An“ geschrieben"""
    b = strahlen_("#c9e6ff", "#b9ddfc", 120, 320) + tisch(230, "#c98a4b")
    b += (
        P("M34 96H198L206 218H26Z", "#5a666c", 5)
        + P("M44 106H188L194 206H38Z", "#fff", 3.6)
        + r(10, 216, 212, 14, "#8b969b", 6, 4.6)
    )
    b += (
        tl(52, 132, "An:", 17, "#6f7b82")
        + "".join(
            r(86 + (i % 3) * 33, 119 + (i // 3) * 19, 28, 13, ("#bfe6f7", "#ffe169", "#ffb9c8")[i % 3], 6, 2.4)
            for i in range(9)
        )
        + strich_(56, 184, 120)
        + strich_(56, 194, 84)
    )
    b += "".join(
        umschlag_zu(x, y, 0.5, w)
        for x, y, w in ((226, 92, 18), (262, 128, -14), (236, 168, 8), (372, 96, -18), (380, 150, 12), (274, 84, -6))
    )
    b += pit(322, 252, 0.84, ("hoch", "hoch"), mund="o", blick=(-1, 0))
    return b + "".join(umschlag_zu(x, y, 0.6, w) for x, y, w in ((278, 232, -12), (324, 240, 6), (366, 232, 16)))


@titel("i211-11")
def _():
    """Stellenanzeige im Schaufenster, Alma mit Mappe"""
    b = wand_laden(390, 214, 13, ("#ffe2b8", "#ffd79f")) + boden_laden(214)
    anzeige = (
        r(0, 0, 178, 150, "#fff", 4, 5)
        + txt(89, 31, "Azubi gesucht!", 20, SCHULROT)
        + Gr("translate(29 122) scale(.42)", eistuete(0, 0, 1, (4, 13)))
    )
    anzeige += (
        "".join(
            r(54, 46 + i * 19, w, 11, f, 4, 0)
            for i, (w, f) in enumerate(((106, "#ffe98a"), (88, "#bfe8a8"), (100, "#ffe98a"), (70, "#bfe6f7")))
        )
        + "".join(strich_(56, 50 + i * 19, w, "#6f7b82", 4) for i, w in enumerate((100, 82, 94, 64)))
        + strich_(20, 130, 138)
    )
    b += Gr("translate(26 76) rotate(-2)", anzeige) + ci(34, 84, 5, "#e8483b", 3) + ci(194, 79, 5, "#e8483b", 3)
    return b + alma(304, 246, 0.86, blick=(-1, 0), mund="offen")


@titel("i211-12")
def _():
    """Der Lebenslauf als Blatt mit Tabstopps"""
    b = strahlen_("#dcd0f5", "#d1c3f1", 140, 320)
    cv = r(0, 0, 176, 172, "#fff", 4, 5) + tl(14, 27, "Lebenslauf", 18, SCHULBLAU) + r(124, 12, 40, 48, EIS_H, 3, 3.4)
    cv += (
        f'<clipPath id="cv"><rect x="124" y="12" width="40" height="48" rx="3"/></clipPath><g clip-path="url(#cv)">{alma(144, 104, 0.42, mappe_=False, arme=("ab", "ab"))}</g>'
        + r(124, 12, 40, 48, "none", 3, 3.4)
    )
    for i, (w, v) in enumerate(((34, 62), (40, 48))):
        cv += strich_(14, 42 + i * 13, w, "#22303b", 5) + strich_(62, 42 + i * 13, v - 14, "#9aa7b0", 5)
    cv += strich_(14, 74, 60, SCHULBLAU, 6)
    for i, (w, v) in enumerate(((38, 92), (38, 78), (30, 88))):
        cv += strich_(14, 88 + i * 13, w, "#22303b", 5) + strich_(62, 88 + i * 13, v, "#9aa7b0", 5)
    cv += strich_(14, 130, 70, SCHULBLAU, 6) + "".join(
        strich_(14, 144 + i * 13, w, "#22303b", 5) + strich_(62, 144 + i * 13, v, "#9aa7b0", 5)
        for i, (w, v) in enumerate(((38, 84), (32, 60)))
    )
    cv += L("M58 36V166", 2.4, "#e8483b", ' stroke-dasharray="5 5"')
    b += Gr("translate(36 74) rotate(-3)", cv)
    return b + alma(310, 246, 0.86, ("zeigt", "huefte"), mappe_=False, blick=(-1, 0))


@titel("i211-13")
def _():
    """Drei Blätter werden eine PDF-Datei"""
    b = strahlen_("#c6efdf", "#b6e8d4", 150, 320)
    b += (
        Gr("translate(66 160) rotate(-10)", blatt_in(74, 104, 0, 6, SCHULBLAU))
        + Gr("translate(92 152) rotate(2)", blatt_in(74, 104, 0, 5, SCHULROT))
        + Gr(
            "translate(118 158) rotate(11)",
            r(-37, -52, 74, 104, "#fff", 3, 4)
            + r(-37, -52, 74, 26, SCHULGRUEN, 3, 0)
            + r(-37, -52, 74, 104, "none", 3, 4)
            + ci(0, 0, 15, EIS, 3)
            + strich_(-22, 24, 44)
            + strich_(-14, 34, 28),
        )
    )
    b += P("M166 148H188V134L212 158L188 182V168H166Z", "#e8483b", 4.6)
    b += Gr(
        "translate(256 156)",
        P("M-34 -54H14L36 -32V54H-34Z", "#fff", 5)
        + P("M14 -54V-32H36Z", "#dfe5e8", 4)
        + r(-44, -10, 70, 32, SCHULROT, 5, 4.4)
        + txt(-9, 14, "PDF", 22, "#fff"),
    )
    return b + alma(338, 247, 0.72, ("hoch", "huefte"), mappe_=False, mund="offen", blick=(-1, 0))


@titel("i211-14")
def _():
    """Der große Becher zum Schluss"""
    b = strahlen_("#ffe98a", "#ffdf66", 195, 200) + tisch(232, "#c98a4b") + konfetti(38, 8, 66, 382, 190, 5)
    b += P("M150 168H240L224 224H166Z", EIS_H, 5) + r(184, 222, 22, 8, EIS_H, 0, 4) + r(166, 228, 58, 9, EIS_H, 4, 4.4)
    lagen = ((168, 168, 2), (196, 166, 5), (222, 168, 9), (176, 140, 4), (212, 140, 13), (194, 112, 14))
    b += "".join(kugel_(x, y, n, 0.72, i == 5, i == 5) for i, (x, y, n) in enumerate(lagen)) + P(
        "M146 166H244L241 178H149Z", EIS_H, 4.6
    )
    return (
        b
        + pola(74, 248, 0.84, ("hoch", "hoch"), mund="offen", augen="zu")
        + pit(318, 248, 0.84, ("hoch", "hoch"), mund="offen", augen="zu")
    )


# ================= Bilder zum Einfügen in Word =================
@fuer_word("logo", 420, 110)
def _():
    """Briefkopf der Kalten Flosse"""
    return (
        Gr("translate(50 105) rotate(-8)", eistuete(0, 0, 0.52, (4, 13)))
        + tl(104, 62, "Kalte Flosse", 46, SCHULBLAU)
        + tl(106, 92, "Eis vom Feinsten, serviert im Frack", 15.5, "#5a666c")
    )


@fuer_word("pola-mit-eis", 262, 266, 3)
def _():
    return Gr(
        "translate(112 252)",
        pola(0, 0, 1, ("huefte", "haelt"), ("", eistuete(10, 32, 0.62, (13, 4, 3))), blick=(1, -0.3)),
    )


@fuer_word("eisturm", 130, 330, 3)
def _():
    return eistuete(65, 322, 1, (13, 4, 3, 11, 9))


@fuer_word("pit-auf-dem-bauch", 230, 116, 3)
def _():
    return Gr("translate(114 108)", pit_rutscht_())


@fuer_word("gutschein-kugel", 90, 70, 4)
def _():
    return kugel_(45, 62, 4, 1.05, True, False)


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
    bilder = {n: w for n, w in WORD.items() if da(n)}
    if bilder:
        from playwright.sync_api import sync_playwright

        with sync_playwright() as p:
            br = p.chromium.launch(args=["--no-sandbox"])
            for n, (f, b, h, mal) in bilder.items():
                s = br.new_page(viewport=dict(width=b, height=h), device_scale_factor=mal)
                s.set_content(
                    f'<body style="margin:0">{svg(0, 0, b, h, f()).replace("<svg ", "<svg style=display:block ", 1)}'
                )
                s.screenshot(path=str(ORDNER / f"{n}.png"), omit_background=True)
                s.close()
            br.close()


if __name__ == "__main__":
    main()

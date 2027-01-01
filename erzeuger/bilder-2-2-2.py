"""Bilder für Modul 2.2.2 (Hulda passt auf): die Nachtwache, die Gäste, Titelbilder, Übersicht.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-2-2.py                  alles
                               python3 erzeuger/bilder-2-2-2.py i222-3 hulda     nur diese Bilder

Ergebnis:
  bilder/informatik/i222.svg, i222-1.svg …   Titelbilder der Kacheln
  bilder/hulda/*.svg                         die Isar bei Nacht, Bilder in den Stunden
  bilder/figuren/hulda.svg, hannes.svg …     die Figuren einzeln

Die Bausteine kommen aus bilder-2-2-1.py und den Dateien, die dort geladen werden. Kurze Namen:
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

_dazu222 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("wiebke221", Path(__file__).with_name("bilder-2-2-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu222
nur = _dazu222
ORDNER = Path("bilder/hulda")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
figur = lambda name, *k: merke(FIGUREN, name, *k)

HGELB, HORANGE, HROT, HBRAUN = "#ffbe2e", "#f59a1b", "#8f3a1a", "#4a2114"
HFLUEGEL = "#f0c987"
WESTE, WESTE_H = "#27365e", "#3c4f83"
NACHT, NACHT_H = "#1d2b4f", "#2f4374"
LICHT = "#ffe34d"

# Zusätzliche Armhaltungen: Daumen hoch, Halt, Arme verschränkt (nur als Zeichen, gezeichnet in hornisse)
ARME |= {
    "daumen": ("M0 0C16 16 34 16 42 -2", (43, -5)),
    "halt": ("M0 0C18 10 38 2 44 -24", (45, -28)),
    "salut": ("M0 0C30 6 44 -22 22 -46", (20, -47)),
    "ohr": ("M0 0C34 4 40 -28 18 -44", (17, -45)),
}


def hand(art, farbe):
    """Zeichen für die Hand, der Nullpunkt liegt in der Handmitte"""
    if art == "daumen":
        return P(
            "M-9 -4C-10 -10 -5 -12 -3 -20C-2 -27 6 -26 5 -18L4 -11H13C18 -11 18 8 13 9H-3C-9 9 -9 2 -9 -4Z", farbe, 3.6
        ) + L("M5 -4H13M5 2H13", 2)
    return P(
        "M-12 2C-16 -6 -18 -10 -13 -12C-10 -12 -9 -8 -7 -5V-21C-7 -27 0 -27 0 -21V-24C0 -30 7 -30 7 -24V-20C8 -25 14 -24 14 -18V2C14 12 6 16 0 14C-7 13 -9 8 -12 2Z",
        farbe,
        3.6,
    ) + L("M0 -20V-8M7 -20V-8", 2)


def headset(farbe="#33404a", mikro_=True, y=0):
    """Kopfhörer mit Mikrofon für einen Kopf, dessen Mitte bei (0, -160) liegt"""
    o = L(f"M-47 {-164 + y}C-50 {-222 + y} 50 {-222 + y} 47 {-164 + y}", 9) + L(
        f"M-47 {-164 + y}C-50 {-222 + y} 50 {-222 + y} 47 {-164 + y}", 4, "#9aa7b0"
    )
    o += "".join(r(s * 49 - 9, -176 + y, 18, 30, farbe, 7, 4) for s in (-1, 1))
    if mikro_:
        o += L(f"M-50 {-148 + y}C-50 {-126 + y} -38 {-121 + y} -24 {-123 + y}", 4.5) + ell(
            -21, -123 + y, 7, 5.5, farbe, 3
        )
    return o


# ================= Hornissen: Hulda, Hedwig, Hertha und Azubi Hannes =================
def hornisse(
    x,
    y,
    k=1,
    arme=("huefte", "huefte"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    spiegel=False,
    vorn="",
    kopf=0,
    fluegel=True,
    drohne=False,
    weste="WACHE",
    westenfarbe=None,
    westenhell=None,
    schmuck="",
    mikro_=True,
    fliegt=False,
):
    """Größer und breiter als eine Wespe, rotbraun und gelb. drohne: Männchen, ohne Stachel, mit langen Fühlern"""
    wf, wh = westenfarbe or WESTE, westenhell or WESTE_H
    breit_ = 0.88 if drohne else 1
    b = ""
    if fluegel:
        for s in (-1, 1):
            b += Gr(
                f"translate({s * 22} -118) scale({s} 1) rotate({-26 if fliegt else 4})",
                P("M0 0C26 -36 76 -44 92 -20C96 0 62 18 6 12Z", HFLUEGEL, 4, TINTE, ' fill-opacity=".92"')
                + L("M12 0C38 -16 62 -22 84 -16M16 7C40 4 58 0 74 -3", 2.2, "#c08d3f")
                + P("M4 8C30 14 60 32 58 48C50 62 24 42 4 18Z", HFLUEGEL, 3.8, TINTE, ' fill-opacity=".92"'),
            )
    # Beine
    for s in (-1, 1):
        b += glied(
            f"M{s * 24} -60C{s * 52} -58 {s * 50} -34 {s * 44} -20C{s * 42} -12 {s * 44} -8 {s * 42} -3H{s * 58}",
            HROT,
            10.5,
            5.4,
        )
    # Hinterleib: vorn rotbraun, hinten gelb mit Tropfen
    ende_ = "C22 -4 10 4 0 4C-10 4 -22 -4" if drohne else "C18 -8 8 -4 0 10C-8 -4 -18 -8"
    form = f"M-26 -76C-44 -66 -46 -38 -32 -20{ende_} -32 -20"
    form = (
        f"M-22 -76C-42 -66 -44 -38 -30 -18C-20 -6 -9 -3 0 {6 if drohne else 12}C9 -3 20 -6 30 -18C44 -38 42 -66 22 -76Z"
    )
    if drohne:
        form = "M-22 -76C-42 -66 -42 -38 -30 -18C-20 -4 -10 2 0 2C10 2 20 -4 30 -18C42 -38 42 -66 22 -76Z"
    tropfen = "".join(
        P(f"M-50 {yy}Q0 {yy + 15} 50 {yy}V{yy - 7}Q0 {yy + 7} -50 {yy - 7}Z", HBRAUN, 0)
        + "".join(ell(q, yy + 12 - abs(q) * 0.14, 3.6, 4.8, HBRAUN, 0) for q in (-20, -7, 7, 20))
        for yy in (-46, -27)
    )
    b += (
        f'<clipPath id="hl"><path d="{form}"/></clipPath>'
        + P(form, HGELB, 0)
        + f'<g clip-path="url(#hl)">{r(-50, -90, 100, 32, HROT, 0, 0)}{tropfen}</g>'
        + P(form, "none", 5)
    )
    # Arme hinter der Weste oder davor
    av = ""
    sx = 38 * breit_
    if arme[0] == "verschraenkt":
        av = (
            glied(f"M-{sx} -108C-58 -84 -28 -74 12 -84", HROT, 11, 6)
            + glied(f"M{sx} -108C58 -82 28 -70 -12 -76", HROT, 11, 6)
            + ci(14, -85, 7.5, HROT, 3.8)
            + ci(-14, -76, 7.5, HROT, 3.8)
        )
    else:
        for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
            zeichen = {"daumen": hand("daumen", HROT), "halt": hand("halt", HROT)}.get(a, "")
            t = arm(s, a, sx, -110, HROT, HROT, h, 7.5)
            if zeichen:
                hx, hy = ARME[a][1]
                t += Gr(f"translate({s * sx} -110) scale({s} 1) translate({hx} {hy})", zeichen)
            if a in ("vor", "denkt", "daumen", "salut", "ohr"):
                av += t
            else:
                b += t
    # Brust mit Weste
    w_ = 46 * breit_
    b += P(
        f"M-{28 * breit_:.1f} -130C-{w_ + 6:.1f} -122 -{w_ + 6:.1f} -88 -{w_ - 6:.1f} -64Q0 -52 {w_ - 6:.1f} -64C{w_ + 6:.1f} -88 {w_ + 6:.1f} -122 {28 * breit_:.1f} -130Q0 -138 -{28 * breit_:.1f} -130Z",
        wf,
        5,
    )
    b += P(f"M-{w_ - 1:.1f} -82Q0 -70 {w_ - 1:.1f} -82V-74Q0 -62 -{w_ - 1:.1f} -74Z", "#e7edf0", 0) + P(
        f"M-14 -132L0 -112L14 -132Q0 -138 -14 -132Z", HBRAUN, 3.6
    )
    b += P(f"M-{w_ - 8:.1f} -122L-{w_ - 12:.1f} -90", "none", 0) + txt(
        0, -90, weste, 15.5 if len(weste) < 6 else 13, "#ffffff"
    )
    b += L("M0 -112V-103", 2.4, wh)
    # Kopf
    F = ("M-12 -198C-22 -226 -44 -232 -62 -214", "M12 -198C22 -226 44 -232 62 -214")
    if drohne:
        F = ("M-12 -198C-20 -238 -52 -248 -74 -222", "M12 -198C20 -238 52 -248 74 -222")
    K = "".join(glied(f, HROT, 9, 4.8) for f in F)
    K += P(
        "M0 -206C34 -206 51 -188 50 -163C49 -137 29 -121 0 -121S-49 -137 -50 -163C-51 -188 -34 -206 0 -206Z", HGELB, 5
    )
    K += P(
        "M-47 -172C-45 -193 -27 -204 0 -204S45 -193 47 -172C33 -184 16 -180 0 -170C-16 -180 -33 -184 -47 -172Z", HROT, 0
    )
    K += ell(0, -184, 4.4, 4.4, HGELB, 0) + ell(-11, -190, 3.4, 3.4, HGELB, 0) + ell(11, -190, 3.4, 3.4, HGELB, 0)
    K += augen(0, -160, 14.5, 16, blick, augen_, HGELB, 19, 7.2, not drohne)
    K += mund_(0, -136, mund, 1.05)
    K += (headset(mikro_=mikro_) if mikro_ is not None else "") + schmuck
    b += Gr(f"rotate({kopf} 0 -124)", K) if kopf else K
    return an(x, y, k, b + av + vorn, spiegel)


hulda = lambda x, y, k=1, arme=("verschraenkt", ""), **o: hornisse(x, y, k, arme, **o)

# Hedwig trägt eine rote Mütze, Hertha ein blaues Kopftuch
MUETZE = P("M-36 -192C-34 -222 34 -222 36 -192Q0 -206 -36 -192Z", SCHULROT, 4.6) + P(
    "M-38 -192Q0 -208 38 -192Q62 -190 66 -182Q40 -186 0 -194Q-20 -192 -38 -186Z", SCHULROT, 4.2
)
TUCH = (
    P("M-48 -172C-50 -206 -26 -216 0 -216S50 -206 48 -172Q30 -192 0 -192T-48 -172Z", SCHULBLAU, 4.6)
    + "".join(ci(q, yy, 3.4, "#fff", 0) for q, yy in ((-30, -194), (-12, -203), (10, -204), (30, -195)))
    + P("M44 -178C60 -186 70 -178 72 -166C62 -168 54 -168 46 -170Z", SCHULBLAU, 3.8)
)


def hedwig(x, y, k=1, arme=("verschraenkt", ""), **o):
    return hornisse(x, y, k, arme, schmuck=MUETZE, mikro_=False, **o)


def hertha(x, y, k=1, arme=("verschraenkt", ""), **o):
    return hornisse(x, y, k, arme, schmuck=TUCH, mikro_=False, **o)


def hannes(x, y, k=1, arme=("ab", "winkt"), muetze=True, **o):
    """Azubi: schmaler, lange Fühler, kein Stachel, die Mütze sitzt schief"""
    kappe = (
        Gr(
            "translate(4 -4) rotate(10 0 -200)",
            P("M-34 -192C-32 -220 32 -220 34 -192Q0 -204 -34 -192Z", SCHULGRUEN, 4.4)
            + P("M-34 -193Q-62 -192 -66 -182Q-44 -184 -24 -189Z", SCHULGRUEN, 4),
        )
        if muetze
        else ""
    )
    o.setdefault("weste", "AZUBI")
    return hornisse(x, y, k, arme, drohne=True, schmuck=kappe, westenfarbe="#d9601a", westenhell="#f08a3c", **o)


# ================= Lumi Nös, ein Glühwürmchen, und ihre vierzehn Jungs =================
KAEFERB, KAEFERB_H = "#7b4a2b", "#b98350"


def schein(x, y, q, f=LICHT, o=0.5):
    return ci(x, y, q, f, 0).replace("/>", f' fill-opacity="{o * 0.45}"/>') + ci(x, y, q * 0.72, f, 0).replace(
        "/>", f' fill-opacity="{o}"/>'
    )


def megafon(k=1, w=0):
    return Gr(
        f"rotate({w}) scale({k})",
        P("M-4 -9L40 -28V28L-4 9Z", "#f2f5f6", 4.4)
        + P("M40 -28Q50 0 40 28Q34 0 40 -28Z", SCHULROT, 3.8)
        + r(-15, -9, 13, 18, SCHULROT, 3, 4)
        + P("M6 12L2 28H13L16 15Z", "#9aa7b0", 3.6),
    )


def lumi(
    x,
    y,
    k=1,
    arme=("huefte", "winkt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="froh",
    augen_="auf",
    spiegel=False,
    vorn="",
    kopf=0,
    an_=True,
):
    """Weibchen ohne Flügel, der Hinterleib leuchtet"""
    b = schein(0, -44, 72) if an_ else ""
    for s in (-1, 1):
        b += glied(f"M{s * 14} -16V-3H{s * 28}", KAEFERB, 9, 4.6)
    b += P(
        "M0 -100C-26 -98 -40 -74 -38 -46C-36 -20 -18 -8 0 -8S36 -20 38 -46C40 -74 26 -98 0 -100Z",
        "#fff59a" if an_ else "#cfc99a",
        5,
    )
    b += L("M-36 -62Q0 -50 36 -62M-37 -42Q0 -30 37 -42M-30 -24Q0 -14 30 -24", 3, "#c9a400" if an_ else "#8f8a66")
    av = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        t = arm(s, a, 24, -92, KAEFERB, KAEFERB_H, h, 6.5)
        av += t if a in ("vor", "denkt") else ""
        b += "" if a in ("vor", "denkt") else t
    b += P("M-28 -104Q0 -122 28 -104L22 -82Q0 -74 -22 -82Z", KAEFERB, 4.6)
    # Der Halsschild sitzt wie ein großer Hut hinter dem Kopf
    K = P("M-58 -132C-62 -182 -30 -204 0 -204S62 -182 58 -132Q30 -116 0 -116T-58 -132Z", "#e7b2c8", 5) + L(
        "M-44 -140C-46 -174 -24 -190 0 -190M44 -140C46 -174 24 -190 0 -190", 2.4, "#c27d9c"
    )
    K += glied("M-10 -170C-12 -194 -26 -210 -40 -214", KAEFERB, 7, 3.4) + glied(
        "M10 -170C12 -194 26 -210 40 -214", KAEFERB, 7, 3.4
    )
    K += P(
        "M0 -176C24 -176 36 -162 35 -142C34 -122 18 -108 0 -108S-34 -122 -35 -142C-36 -162 -24 -176 0 -176Z",
        "#f0d2a4",
        5,
    )
    K += augen(0, -146, 13, 14.5, blick, augen_, "#f0d2a4", 15, 6.4) + mund_(0, -124, mund, 0.85)
    K += P("M26 -186l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1Z", LICHT, 3)
    b += Gr(f"rotate({kopf} 0 -112)", K) if kopf else K
    return an(x, y, k, b + av + vorn, spiegel)


def leucht(x, y, k=1, an_=True, blick=(0, 0), w=0, augen_="auf"):
    """Einer der vierzehn Jungs: klein, mit Flügeln, der Nullpunkt liegt in der Mitte"""
    b = schein(0, 16, 40) if an_ else ""
    for s in (-1, 1):
        b += Gr(
            f"translate({s * 6} -6) scale({s} 1)",
            P("M0 0C14 -22 38 -26 42 -14C42 0 20 8 2 8Z", "#e4edf1", 3.2, TINTE, ' fill-opacity=".9"'),
        )
    b += P("M0 -6C-15 -4 -19 12 -14 26C-10 36 10 36 14 26C19 12 15 -4 0 -6Z", "#fff59a" if an_ else "#a99f7c", 3.8) + L(
        "M-16 10Q0 17 16 10M-14 21Q0 28 14 21", 2.2, "#c9a400" if an_ else "#756d52"
    )
    b += L("M-5 -31Q-8 -42 -17 -45M5 -31Q8 -42 17 -45", 3)
    b += P("M0 -34C15 -34 21 -25 20 -15C19 -4 10 2 0 2S-19 -4 -20 -15C-21 -25 -15 -34 0 -34Z", KAEFERB_H, 3.8)
    b += augen(0, -17, 7.4, 8.4, blick, augen_, KAEFERB_H, 8.5, 3.6, False).replace('r="2.3"', 'r="1.3"') + mund_(
        0, -6, "froh", 0.5
    )
    return an(x, y, k, Gr(f"rotate({w})", b))


# ================= Falter Ego, ein Nachtfalter mit Sonnenbrille =================
FALT, FALT_D, FALT_H = "#9a86b8", "#5d4b82", "#d8cbe8"


def ego(
    x,
    y,
    k=1,
    arme=("huefte", "zeigt"),
    haelt=("", ""),
    blick=(0, 0),
    mund="schief",
    brille=True,
    spiegel=False,
    vorn="",
    kopf=0,
    offen=True,
):
    b = ""
    for s in (-1, 1):
        o = P("M6 -104C40 -152 102 -158 112 -120C118 -88 84 -66 20 -70Z", FALT, 5)
        o += P("M104 -140C116 -128 114 -102 96 -86C102 -104 104 -122 104 -140Z", FALT_D, 0)
        o += P("M14 -74C64 -72 88 -44 70 -20C52 -2 24 -24 10 -56Z", FALT_H, 5)
        o += (
            ci(70, -112, 17, FALT_H, 4)
            + ci(70, -112, 10.5, "#f2a53c", 0)
            + ci(70, -112, 5.6, "#160b05", 0)
            + ci(67, -115, 1.9, "#fff", 0)
        )
        o += ci(52, -42, 9, FALT, 3.4) + L("M30 -96L50 -104M28 -84L50 -88M86 -96L98 -100", 2.6, FALT_D)
        b += Gr(f"scale({s if offen else s * 0.72} 1)", o)
    for s in (-1, 1):
        b += glied(f"M{s * 10} -16V-3H{s * 24}", FALT_D, 9, 4.6)
    b += P("M0 -96C-20 -92 -26 -66 -22 -38C-18 -14 -8 -6 0 -6S18 -14 22 -38C26 -66 20 -92 0 -96Z", "#efe6d2", 5) + L(
        "M-22 -60Q0 -50 22 -60M-22 -42Q0 -32 22 -42M-17 -24Q0 -15 17 -24", 3, "#b9a88a"
    )
    av = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        t = arm(s, a, 20, -92, FALT_D, FALT, h, 6.5)
        av += t if a in ("vor", "denkt") else ""
        b += "" if a in ("vor", "denkt") else t
    # Pelzkragen
    b += P(
        "M-38 -104C-46 -112 -38 -122 -30 -120C-28 -130 -12 -132 -6 -124C0 -132 14 -132 18 -124C28 -130 38 -122 36 -114C46 -108 42 -94 32 -94C30 -84 16 -82 10 -88C2 -80 -12 -80 -16 -88C-26 -82 -38 -90 -34 -98Z",
        "#fff6e2",
        4.6,
    ) + L("M-20 -112l-4 10M-6 -114l-2 12M8 -114l2 12M22 -112l4 10", 2.4, "#cdbb97")
    K = ""
    for s in (-1, 1):
        K += L(f"M{s * 9} -176C{s * 16} -198 {s * 32} -210 {s * 50} -214", 5) + "".join(
            L(f"M{s * a} {c}l{s * 5} -11M{s * a} {c}l{s * 11} 4", 3)
            for a, c in ((15, -191), (23, -201), (33, -208), (43, -212))
        )
    K += P(
        "M0 -184C26 -184 38 -170 37 -150C36 -130 20 -116 0 -116S-36 -130 -37 -150C-38 -170 -26 -184 0 -184Z", FALT_H, 5
    )
    if brille:
        K += L("M-37 -158H37", 4) + "".join(
            P(
                f"M{s * 17 - 15.500} -163H{s * 17 + 15.500}C{s * 17 + 16} -146 {s * 17 + 9} -139 {s * 17} -139S{s * 17 - 16} -146 {s * 17 - 15.500} -163Z",
                "#22262e",
                3.8,
            )
            + L(f"M{s * 17 - 8} -157L{s * 17 - 2} -149", 3, "#9aa7b0")
            for s in (-1, 1)
        )
    else:
        K += augen(0, -152, 13, 14.5, blick, "auf", None, 16, 6.4)
    K += mund_(0, -129, mund, 0.9)
    b += Gr(f"rotate({kopf} 0 -118)", K) if kopf else K
    return an(x, y, k, b + av + vorn, spiegel)


# ================= Kröte Knete =================
KROETE, KROETE_D, KROETE_H = "#8fa04a", "#5d6b2a", "#c9d28a"


def muenze(x, y, q=12, t="1"):
    return ci(x, y, q, "#f2c230", 3.6) + ci(x, y, q * 0.68, "#ffdf66", 2) + txt(x, y + q * 0.42, t, q * 1.1)


def knete(
    x, y, k=1, arme=("huefte", "haelt"), haelt=None, blick=(0, 0), mund="froh", spiegel=False, vorn="", schirm=True
):
    haelt = haelt or ("", muenze(0, -12, 14))
    b = ""
    for s in (-1, 1):
        b += P(f"M{s * 30} -40C{s * 74} -44 {s * 78} -6 {s * 50} -3H{s * 24}Z", KROETE, 5) + P(
            f"M{s * 22} -4C{s * 22} -14 {s * 66} -14 {s * 70} -3C{s * 60} 2 {s * 30} 2 {s * 22} -4Z", KROETE_D, 4.4
        )
    b += P("M0 -104C-40 -102 -54 -66 -50 -36C-46 -12 -22 -6 0 -6S46 -12 50 -36C54 -66 40 -102 0 -104Z", KROETE, 5)
    b += P("M0 -84C-24 -82 -34 -58 -31 -36C-28 -18 -14 -12 0 -12S28 -18 31 -36C34 -58 24 -82 0 -84Z", KROETE_H, 0)
    av = ""
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        t = arm(s, a, 40, -84, KROETE_D, KROETE, h, 8)
        av += t if a in ("vor", "denkt") else ""
        b += "" if a in ("vor", "denkt") else t
    K = P("M-34 -142C-40 -166 -12 -172 -10 -150M34 -142C40 -166 12 -172 10 -150", KROETE, 5)
    K += P("M0 -152C40 -152 62 -132 60 -112C58 -90 32 -82 0 -82S-58 -90 -60 -112C-62 -132 -40 -152 0 -152Z", KROETE, 5)
    K += "".join(
        ell(s * 23, -150, 15, 15, "#fff", 4)
        + ci(s * 23 + blick[0] * 4, -148 + blick[1] * 4, 7, "#160b05", 0)
        + ci(s * 23 + blick[0] * 4 - 2, -151 + blick[1] * 4, 2.2, "#fff", 0)
        for s in (-1, 1)
    )
    K += "".join(
        ell(a, c, q, q * 0.85, KROETE_D, 0)
        for a, c, q in ((-44, -124, 4), (-36, -112, 3), (44, -122, 4), (38, -110, 3), (0, -138, 3))
    )
    K += {
        "froh": L("M-40 -106Q0 -84 40 -106", 4.4),
        "offen": P("M-38 -108Q0 -98 38 -108Q32 -84 0 -84Q-32 -84 -38 -108Z", "#8c1f14", 4.2),
        "gerade": L("M-34 -102H34", 4.4),
    }[mund]
    if schirm:
        # Schirm wie an einer alten Kasse
        K += (
            P("M-44 -160Q0 -184 44 -160L60 -146Q0 -172 -60 -146Z", "#3aa01e", 4.4, TINTE, ' fill-opacity=".85"')
            + L("M-44 -160Q0 -184 44 -160", 7)
            + L("M-44 -160Q0 -184 44 -160", 3, "#f2f5f6")
        )
    return an(x, y, k, b + K + av + vorn, spiegel)


# ================= Grillhild von der Band Zirp Hop =================
GRILLE, GRILLE_D, GRILLE_H = "#7fb23c", "#47701d", "#c4e08f"


def gitarre(w=0, k=1):
    return Gr(
        f"rotate({w}) scale({k})",
        r(-5, -92, 10, 62, "#8a5a30", 2, 4)
        + r(-9, -106, 18, 17, "#5f3116", 4, 4)
        + P(
            "M-17 -34C-26 -30 -24 -18 -18 -12C-32 -4 -32 26 0 28C32 26 32 -4 18 -12C24 -18 26 -30 17 -34Q0 -42 -17 -34Z",
            "#e0a24e",
            4.6,
        )
        + ci(0, -4, 8, "#5f3116", 3)
        + L("M-2.500 -92V16M2.500 -92V16", 1.6)
        + r(-11, 14, 22, 6, "#5f3116", 2, 2.6),
    )


def grille(x, y, k=1, arme=("vor", "haelt"), blick=(0, 0), mund="offen", spiegel=False, vorn="", gitarre_=True):
    b = ""
    for s in (-1, 1):
        # Sprungbeine: das Knie ragt hoch hinaus
        b += glied(f"M{s * 16} -36C{s * 40} -66 {s * 58} -86 {s * 66} -94L{s * 52} -4H{s * 70}", GRILLE_D, 11, 5.8)
    b += P("M0 -104C-24 -102 -30 -70 -28 -40C-26 -14 -12 -6 0 -6S26 -14 28 -40C30 -70 24 -102 0 -104Z", GRILLE, 5)
    b += P("M0 -92C-14 -90 -18 -66 -17 -42C-15 -20 -7 -14 0 -14S15 -20 17 -42C18 -66 14 -90 0 -92Z", GRILLE_H, 0) + L(
        "M-16 -62Q0 -54 16 -62M-16 -42Q0 -34 16 -42", 2.6, GRILLE_D
    )
    for s in (-1, 1):
        b += glied(f"M{s * 10} -12V-3H{s * 24}", GRILLE_D, 9, 4.6)
    K = glied("M-9 -172C-20 -212 -52 -226 -84 -212", GRILLE_D, 6.6, 3) + glied(
        "M9 -172C20 -212 52 -226 84 -212", GRILLE_D, 6.6, 3
    )
    K += P(
        "M0 -180C25 -180 36 -164 34 -142C32 -120 18 -102 0 -102S-32 -120 -34 -142C-36 -164 -25 -180 0 -180Z", GRILLE, 5
    )
    K += augen(0, -146, 13, 15, blick, "auf", None, 16, 6.4) + mund_(0, -124, mund, 0.9)
    av = ""
    if gitarre_:
        av = (
            Gr("translate(8 -62) rotate(58)", gitarre(0, 0.86))
            + glied("M-24 -92C-42 -74 -28 -56 -4 -54", GRILLE_D, 8.5, 4.2)
            + glied("M24 -92C44 -92 56 -98 62 -104", GRILLE_D, 8.5, 4.2)
            + ci(-2, -54, 6.5, GRILLE, 3.6)
            + ci(64, -106, 6.5, GRILLE, 3.6)
        )
    else:
        for s, a in ((-1, arme[0]), (1, arme[1])):
            av += arm(s, a, 22, -92, GRILLE_D, GRILLE, "", 6.5)
    return an(x, y, k, b + K + av + vorn, spiegel)


# ================= Amtmann Weberknecht =================
def weberknecht(x, y, k=1, blick=(0, 0), mund="gerade", spiegel=False, vorn="", mappe=True):
    """Kleiner Körper, acht sehr lange Beine, Krawatte und Aktentasche"""
    b = ""
    for i, (kx, ky, fx) in enumerate(((58, -196, 92), (46, -214, 66), (34, -200, 40))):
        for s in (-1, 1):
            b += L(f"M{s * 22} -116L{s * kx} {ky}L{s * fx} -4h{s * 9}", 6) + L(
                f"M{s * 22} -116L{s * kx} {ky}L{s * fx} -4", 2.4, "#8a6a4a"
            )
    b += P(
        "M0 -142C30 -142 44 -126 42 -108C40 -88 22 -78 0 -78S-40 -88 -42 -108C-44 -126 -30 -142 0 -142Z", "#a98a63", 5
    )
    b += augen(0, -118, 12, 13, blick, "auf", None, 15, 5.8, False) + mund_(0, -97, mund, 0.8)
    b += "".join(r(s * 15 - 13, -130, 26, 23, "none", 6, 3.4, "#33404a") for s in (-1, 1)) + L(
        "M-3 -120H3", 3.4, "#33404a"
    )
    b += P("M-5 -80L5 -80L9 -48L0 -38L-9 -48Z", SCHULROT, 3.8) + P("M-7 -82H7L4 -72H-4Z", SCHULROT, 3.4)
    b += P("M-30 -138C-28 -166 28 -166 30 -138Q0 -148 -30 -138Z", "#4b5862", 4.4) + P(
        "M-46 -136Q0 -154 46 -136Q48 -129 40 -129Q0 -142 -40 -129Q-48 -129 -46 -136Z", "#4b5862", 4.2
    )
    if mappe:
        b += L("M30 -96C48 -92 56 -84 58 -72", 6) + Gr(
            "translate(60 -50)",
            r(-26, -18, 52, 36, "#8a5a30", 5, 4.4)
            + P("M-10 -18V-26H10V-18", "none", 4.4)
            + r(-7, -6, 14, 9, "#f2c230", 2, 3)
            + L("M-26 -2H-7M7 -2H26", 3),
        )
    return an(x, y, k, b + vorn, spiegel)


# ================= Kleine Dinge =================
def mond(x, y, q=26, f="#fff6c9"):
    return ci(x, y, q, f, 4) + "".join(
        ell(x + a * q, y + c * q, d * q, d * q * 0.9, "#ead98f", 0)
        for a, c, d in ((-0.3, -0.25, 0.2), (0.35, 0.1, 0.26), (-0.15, 0.45, 0.14))
    )


def sterne_(punkte, f="#fff"):
    return "".join(ci(a, c, q, f, 0) for a, c, q in punkte)


def nachthimmel(b_=390, h_=251, seed=3, n=26, oben=NACHT, unten=NACHT_H, bis=150):
    z = random.Random(seed)
    return (
        r(-5, -5, b_ + 10, h_ + 10, oben, 0, 0)
        + P(f"M-5 {bis - 50}Q{b_ / 2} {bis - 76} {b_ + 5} {bis - 50}V{h_ + 5}H-5Z", unten, 0)
        + sterne_([(z.uniform(4, b_ - 4), z.uniform(4, bis - 20), z.choice((1.3, 1.7, 2.3))) for _ in range(n)])
    )


def laterne(x, y, k=1, an_=True, f=LICHT):
    return an(
        x,
        y,
        k,
        (schein(0, 30, 44, f, 0.55) if an_ else "")
        + L("M0 -10V4", 3.4)
        + r(-9, 2, 18, 7, "#33404a", 2, 3.6)
        + P("M-15 10Q0 4 15 10Q21 30 15 48Q0 54 -15 48Q-21 30 -15 10Z", f if an_ else "#8b959b", 4)
        + L("M-17 22Q0 16 17 22M-18 36Q0 42 18 36", 2.2, "#c9a400" if an_ else "#5b676d")
        + r(-8, 48, 16, 6, "#33404a", 2, 3.4),
    )


def schild_(x, y, t, g=16, b_=None, h_=30, f="#ffd08a", w=0, farbe=TINTE):
    b_ = b_ or len(t) * g * 0.62 + 24
    return Gr(f"translate({x} {y}) rotate({w})", r(-b_ / 2, -h_ / 2, b_, h_, f, 5, 4.2) + txt(0, g * 0.36, t, g, farbe))


def funkgeraet(w=0, k=1):
    return Gr(
        f"rotate({w}) scale({k})",
        L("M8 -30V-50", 5)
        + r(-13, -30, 26, 46, "#33404a", 5, 4)
        + r(-8, -25, 16, 11, "#9ed37c", 2, 2.6)
        + L("M-6 -7H6M-6 -1H6M-6 5H6", 2.4, "#9aa7b0"),
    )


def taschenlampe_(w=0, k=1, strahl=0, f=LICHT):
    o = (
        P(f"M0 -15L{strahl} {-strahl * 0.42}V{strahl * 0.42}L0 15Z", f, 0).replace("/>", ' fill-opacity=".5"/>')
        if strahl
        else ""
    )
    return Gr(
        f"rotate({w}) scale({k})",
        o
        + r(-40, -8, 28, 16, "#33404a", 3, 4)
        + P("M-13 -9L0 -15V15L-13 9Z", "#9aa7b0", 4)
        + r(-31, -11, 8, 5, SCHULROT, 2, 2.6),
    )


def tastatur(x, y, k=1, w=0):
    b = P("M-86 -16H86L96 14H-96Z", "#dfe5e8", 5)
    for z in range(3):
        for i in range(11):
            b += r(-78 + i * 14.4 - z * 1.6 * (1 - i / 5), -12 + z * 8, 11.5, 5.6, "#fff", 1.6, 2)
    return an(x, y, k, Gr(f"rotate({w})", b))


def bildschirm(x, y, k=1, innen_="", b_=150, h_=96):
    return an(
        x,
        y,
        k,
        r(-14, -14, 28, 14, "#9aa7b0", 0, 4)
        + r(-34, -4, 68, 7, "#9aa7b0", 3, 4)
        + r(-b_ / 2, -h_ - 14, b_, h_, "#33404a", 8, 5)
        + r(-b_ / 2 + 8, -h_ - 7, b_ - 16, h_ - 14, "#fff", 3, 3)
        + Gr(f"translate({-b_ / 2 + 8} {-h_ - 7})", innen_),
    )


def schloss_(x, y, k=1, offen=False, f="#f2c230"):
    buegel = "M-17 -24V-40C-17 -62 17 -62 17 -40V-24" if not offen else "M-17 -24V-44C-17 -66 17 -66 17 -44"
    return an(
        x,
        y,
        k,
        L(buegel, 12)
        + L(buegel, 5, "#c3ccd1")
        + r(-28, -28, 56, 44, f, 7, 5)
        + ci(0, -10, 6, TINTE, 0)
        + P("M-4 -8L-6 6H6L4 -8Z", TINTE, 0),
    )


# ================= Das Leuchtbild: je Stunde ein Punkt, dieselben Zahlen stehen in js/geschichten/hulda.js =================
BILD = [
    (50, 97),
    (35, 72),
    (65, 72),
    (37, 50),
    (63, 50),
    (50, 38),
    (7, 30),
    (17, 56),
    (93, 30),
    (83, 56),
    (38, 20),
    (62, 20),
    (27, 3),
    (73, 3),
]
LINIEN = [
    (1, 2),
    (1, 3),
    (2, 3),
    (2, 4),
    (3, 5),
    (4, 5),
    (4, 6),
    (5, 6),
    (6, 7),
    (7, 8),
    (8, 4),
    (6, 9),
    (9, 10),
    (10, 5),
    (6, 11),
    (6, 12),
    (11, 12),
    (11, 13),
    (12, 14),
]


def leuchtbild(x, y, k, n=14, q=3.4, w=1.5):
    o = "".join(
        L(
            f"M{x + BILD[a - 1][0] * k:.1f} {y + BILD[a - 1][1] * k:.1f}L{x + BILD[c - 1][0] * k:.1f} {y + BILD[c - 1][1] * k:.1f}",
            w * k,
            "#ffe98a",
        ).replace("/>", ' stroke-opacity=".75"/>')
        for a, c in LINIEN
        if a <= n and c <= n
    )
    for a, c in BILD[:n]:
        o += schein(x + a * k, y + c * k, q * k * 2.3) + ci(x + a * k, y + c * k, q * k, "#fffbe0", 2.6, "#c9a400")
    return o


def isar(y=196, b_=390, h_=251):
    """Wiese und Fluss am unteren Bildrand"""
    return (
        P(f"M-5 {y}Q{b_ * 0.25} {y - 10} {b_ * 0.5} {y - 2}T{b_ + 5} {y - 6}V{h_ + 5}H-5Z", "#3d6b3a", 4)
        + P(
            f"M{b_ * 0.44} {y - 1}C{b_ * 0.5} {y + 18} {b_ * 0.3} {y + 26} {b_ * 0.38} {h_ + 5}H{b_ * 0.74}C{b_ * 0.62} {y + 30} {b_ * 0.66} {y + 12} {b_ * 0.56} {y - 2}Z",
            "#4d86a8",
            3.6,
        )
        + L(f"M{b_ * 0.47} {y + 14}h22M{b_ * 0.42} {y + 34}h34M{b_ * 0.5} {y + 46}h26", 2.4, "#bfe0ee")
    )


def tor(x, y, k=1, offen=False, text="LEUCHTFEST"):
    b = r(-88, -150, 14, 150, "#8a5a30", 2, 4.6) + r(74, -150, 14, 150, "#8a5a30", 2, 4.6)
    if not offen:
        b += (
            r(-74, -112, 72, 108, "#b98350", 2, 4.4)
            + r(2, -112, 72, 108, "#b98350", 2, 4.4)
            + L(
                "M-74 -80H-2M2 -80H74M-74 -36H-2M2 -36H74M-50 -112V-4M-26 -112V-4M26 -112V-4M50 -112V-4", 2.6, "#7a4a22"
            )
        )
    b += r(-98, -178, 196, 34, "#ffd08a", 6, 4.8) + txt(0, -154, text, 21)
    return an(x, y, k, b)


def abend(b_=390, h_=251):
    return (
        r(-5, -5, b_ + 10, h_ + 10, "#ffcf8f", 0, 0)
        + P(f"M-5 96Q{b_ / 2} 70 {b_ + 5} 96V{h_ + 5}H-5Z", "#ffb36b", 0)
        + P(f"M-5 142Q{b_ / 2} 120 {b_ + 5} 142V{h_ + 5}H-5Z", "#f58f5c", 0)
    )


def band(x, y, f, k=1, w=0):
    """Armband, offen"""
    return an(
        x,
        y,
        k,
        Gr(
            f"rotate({w})",
            P("M-44 -14C-20 -26 20 -26 44 -14V12C20 0 -20 0 -44 12Z", f, 4.6)
            + P("M-44 -14C-20 -4 20 -4 44 -14V12C20 22 -20 22 -44 12Z", f, 4.6)
            + ci(28, 5, 4, "#fff", 2.6)
            + L("M-26 8H6", 3, "#fff"),
        ),
    )


# ================= Titelbilder =================
@titel("i222")
def _():
    b = nachthimmel(seed=8, n=34, bis=190) + mond(338, 92, 24)
    b += leuchtbild(150, 52, 1.2, 14, 2.6, 1.1)
    b += isar(204)
    b += hulda(92, 240, 0.78, augen_="genervt", mund="gerade") + laterne(372, 150, 0.9)
    return b + hannes(300, 242, 0.62, ("ab", "salut"), mund="offen", blick=(-0.6, -0.6), spiegel=False)


@titel("i222-1")
def _():
    """18 Uhr: Materialkiste im Abendlicht"""
    b = abend() + ci(318, 128, 26, "#fff1b8", 0) + isar(190)
    b += hulda(86, 240, 0.72, ("huefte", "zeigt"), mund="offen", blick=(0.9, 0.2))
    kiste = (
        Gr("translate(-36 -50)", funkgeraet(-12, 0.8))
        + Gr("translate(6 -72)", taschenlampe_(-98, 0.86))
        + Gr("translate(42 -46) rotate(12)", r(-12, -22, 24, 34, "#fffdf4", 3, 3.6) + L("M-6 -13H6M-6 -6H6", 2.4))
    )
    kiste += r(-62, -40, 124, 44, "#c98a4b", 4, 4.8) + L("M-62 -18H62M-34 -40V4M34 -40V4", 3, "#8a5a30")
    return b + Gr("translate(214 236)", kiste) + hannes(322, 240, 0.6, ("ab", "salut"), mund="offen", blick=(-0.8, 0))


@titel("i222-2")
def _():
    """Zwei Wachen am Tor, zwei Antworten"""
    b = abend() + isar(196) + tor(195, 222, 0.82, text="EINLASS")
    b += hulda(76, 242, 0.68, ("huefte", "daumen"), mund="froh") + hedwig(
        314, 242, 0.68, ("halt", "huefte"), mund="gerade", augen_="genervt"
    )
    return (
        b + schild_(92, 226, "WAHR", 17, 74, 30, "#c9ecb6", -3) + schild_(296, 226, "FALSCH", 17, 88, 30, "#f9c8c3", 3)
    )


@titel("i222-3")
def _():
    """Falter Ego hat keine Karte, aber eine Sonnenbrille"""
    b = abend() + isar(196) + r(-5, 96, 92, 160, "#8a5a30", 0, 4.6) + L("M14 96V256M42 96V256M68 96V256", 3, "#6e4522")
    b += (
        L("M116 214C150 236 196 236 224 214", 9)
        + L("M116 214C150 236 196 236 224 214", 5, SCHULROT)
        + "".join(r(q - 5, 190, 10, 58, "#f2c230", 3, 4) + ci(q, 188, 8, "#f2c230", 4) for q in (114, 226))
    )
    b += hulda(76, 242, 0.74, ("huefte", "halt"), mund="gerade", augen_="genervt")
    return b + ego(302, 240, 0.72, ("huefte", "winkt"))


@titel("i222-4")
def _():
    b = abend() + isar(200)
    b += L("M-5 92C90 128 300 128 395 92", 4)
    b += "".join(
        L(f"M{a} {c}v16", 3.4) + band(a, c + 30, f, 0.86, w)
        for a, c, f, w in ((92, 110, "#ffe066", -6), (196, 118, "#ffb366", 2), (300, 110, "#b9e6a3", 7))
    )
    return b + hannes(118, 244, 0.5, ("ab", "ab"), mund="traurig", augen_="traurig") + grille(274, 244, 0.5)


@titel("i222-5")
def _():
    """Büfett: Nektar, Salat, Saft. Und ein hungriger Azubi"""
    b = nachthimmel(seed=5, n=18, oben="#3b3f7a", unten="#6a5794") + laterne(44, 78, 0.9) + laterne(346, 78, 0.9)
    b += hannes(196, 246, 0.78, ("ab", "ab"), mund="offen", blick=(0.3, 0.9))
    b += r(-5, 196, 400, 60, "#c98a4b", 0, 4.8) + P(
        "M-5 196H395V212Q360 226 325 212T255 212T185 212T115 212T45 212T-5 212Z", "#fff", 4
    )
    b += (
        P("M44 196L38 158H76L70 196Z", "#bfe6f7", 4.4, TINTE, ' fill-opacity=".8"')
        + P("M42 178H72L70 194H44Z", "#ffe066", 0)
        + P("M76 166C90 164 90 184 74 184", "none", 4.4)
    )
    b += P("M108 176H164C164 192 150 198 136 198S108 192 108 176Z", "#fff", 4.4) + "".join(
        ci(a, c, q, "#8fcf5a", 3) for a, c, q in ((118, 172, 9), (134, 168, 11), (151, 172, 10))
    )
    b += P("M300 196L295 160H331L326 196Z", "#f59a8c", 4.4) + L("M318 160L326 140", 4)
    return b + Gr("translate(246 178)", schild_(0, 0, "Regel 1", 14, 70, 28, "#ffd08a", -4))


@titel("i222-6")
def _():
    """Hannes sucht, und die Karten fliegen"""
    b = nachthimmel(seed=6, n=18, oben="#3a3468", unten="#55508c") + r(-5, 212, 400, 50, "#8a5a30", 0, 4.6)
    karten = ((44, 120, -24), (96, 92, 14), (330, 104, 18), (360, 152, -12), (300, 148, 30), (70, 168, 9))
    b += "".join(
        Gr(
            f"translate({a} {c}) rotate({w})",
            r(-24, -15, 48, 30, "#fffdf4", 3, 3.8) + L("M-16 -6H10M-16 2H16M-16 9H2", 2.4, "#8b959b"),
        )
        for a, c, w in karten
    )
    b += hannes(196, 246, 0.74, ("hoch", "hoch"), mund="o", blick=(0.2, -0.4))
    b += r(112, 188, 168, 58, "#b98350", 4, 5) + "".join(
        r(120 + i * 15, 178 - (i % 3) * 2, 12, 20, f, 2, 2.8)
        for i, f in enumerate(
            ["#fff", "#ffe066", "#fff", "#aed8f2", "#fff", "#f9c8c3", "#fff", "#b9e6a3", "#fff", "#ffe066"]
        )
    )
    return b + r(112, 194, 168, 52, "#c98a4b", 4, 5) + schild_(196, 220, "KARTEI", 18, 92, 30, "#fff3c4")


@titel("i222-7")
def _():
    b = nachthimmel(seed=9, n=16, oben="#2d3a66", unten="#46588c") + r(-5, 214, 400, 50, "#8a5a30", 0, 4.6)
    innen_ = (
        r(0, 0, 134, 20, "#1f7a3d", 0, 0)
        + txt(67, 15, "Anmeldung", 13, "#fff")
        + txt(67, 46, "Gäste: 3000", 19, SCHULROT)
        + L("M14 62H80M14 73H112", 3.4, "#b9c3c8")
    )
    b += bildschirm(286, 216, 1.12, innen_)
    b += hannes(112, 242, 0.76, ("weg", "weg"), mund="schief", blick=(0.8, 0.6)) + tastatur(128, 226, 0.72, -2)
    return (
        b
        + glied("M84 160C70 190 82 206 96 214", HROT, 9, 4.8)
        + glied("M138 160C158 186 156 206 148 214", HROT, 9, 4.8)
        + ci(97, 215, 6, HROT, 3.4)
        + ci(148, 215, 6, HROT, 3.4)
    )


@titel("i222-8")
def _():
    """Hannes ist auf der Tastatur eingeschlafen"""
    b = nachthimmel(seed=10, n=20) + mond(54, 110, 20) + r(-5, 206, 400, 56, "#8a5a30", 0, 4.6)
    innen_ = "".join(txt(67, 21 + i * 19, "jjjjjjjjjjjj", 17, "#5b676d") for i in range(4))
    b += bildschirm(266, 208, 1.1, innen_) + schloss_(266, 172, 0.9)
    b += tastatur(112, 222, 0.94, 2)
    kopf_ = hannes(0, 0, 1, ("weg", "weg"), mund="o", augen_="zu", fluegel=False)
    # Nur der Kopf liegt auf den Tasten, der Rest hängt hinter dem Tisch
    b += '<clipPath id="nurkopf"><path d="M-110 -260H110V-119H-110Z"/></clipPath>' + Gr(
        "translate(108 184) rotate(-76) scale(0.78) translate(0 162)", f'<g clip-path="url(#nurkopf)">{kopf_}</g>'
    )
    return b + txt(150, 138, "z", 20, "#fff") + txt(168, 118, "z", 27, "#fff")


@titel("i222-9")
def _():
    """Mitternacht"""
    b = nachthimmel(seed=12, n=34, bis=200) + isar(210)
    b += ci(196, 156, 78, "#fff6dc", 6) + "".join(
        L(
            f"M{196 + 70 * math.sin(a * math.pi / 6):.1f} {156 - 70 * math.cos(a * math.pi / 6):.1f}L{196 + (54 if a % 3 == 0 else 61) * math.sin(a * math.pi / 6):.1f} {156 - (54 if a % 3 == 0 else 61) * math.cos(a * math.pi / 6):.1f}",
            6 if a % 3 == 0 else 3.6,
        )
        for a in range(12)
    )
    b += L("M196 160V118", 9) + L("M196 160V98", 5.5, SCHULROT) + ci(196, 156, 8, TINTE, 0)
    b += hulda(60, 246, 0.54, ("huefte", "zeigt"), mund="offen", blick=(0.9, -0.3))
    return b + hannes(330, 246, 0.52, ("hoch", "hoch"), mund="o", blick=(-0.6, -0.5))


@titel("i222-10")
def _():
    """Die Laterne ist aus, nur Augen und ein Lichtkegel"""
    b = r(-5, -5, 400, 262, "#0f1730", 0, 0)
    b += P("M146 158L395 74V250Z", LICHT, 0).replace("/>", ' fill-opacity=".34"/>')
    b += L("M330 250V120C330 104 318 100 306 100", 9) + L("M330 250V120C330 104 318 100 306 100", 4, "#5b676d")
    b += Gr("translate(300 104) rotate(16)", laterne(0, 0, 1.05, False))
    b += "".join(P(f"M{x} {y}l9 -3 2 9 -8 3Z", "#8b959b", 2.6) for x, y in ((272, 196), (298, 214), (318, 200)))
    b += hulda(74, 246, 0.72, ("ab", "zeigt"), mund="gerade", blick=(0.9, -0.1)) + Gr(
        "translate(146 158)", taschenlampe_(0, 0.84)
    )
    for x, y, q in ((214, 210, 1), (248, 224, 0.8), (186, 232, 0.9), (372, 226, 0.9), (16, 224, 0.8)):
        b += "".join(
            ell(x + s * 9 * q, y, 7 * q, 8.5 * q, "#fff", 0) + ci(x + s * 9 * q + 1, y + 1, 3.6 * q, "#0f1730", 0)
            for s in (-1, 1)
        )
    return b


@titel("i222-11")
def _():
    """Siegertreppe, und Hannes schummelt mit der Taschenlampe"""
    b = nachthimmel(seed=15, n=22, bis=180) + isar(206)
    b += (
        r(60, 196, 60, 60, "#dfe5e8", 2, 4.6)
        + r(120, 176, 64, 80, "#f2c230", 2, 4.6)
        + r(184, 208, 60, 50, "#d98a4b", 2, 4.6)
    )
    b += txt(90, 232, "2", 26) + txt(152, 216, "1", 30) + txt(214, 240, "3", 24)
    b += leucht(90, 156, 1.0, blick=(0.6, 0)) + leucht(152, 134, 1.14) + leucht(214, 168, 1.0, blick=(0.6, 0))
    b += schein(366, 206, 62, "#fff6c9", 0.9)
    return (
        b
        + hannes(310, 242, 0.62, ("huefte", "ab"), mund="froh", augen_="zu")
        + Gr("translate(352 206)", taschenlampe_(0, 0.66))
    )


@titel("i222-12")
def _():
    b = nachthimmel(seed=18, n=16, oben="#2f3a5f", unten="#4a5a86") + r(-5, 210, 400, 50, "#8a5a30", 0, 4.6)
    b += knete(122, 236, 0.86, mund="offen")
    b += (
        P("M222 158L232 228H300L310 158Z", "#8fa9b8", 5)
        + ell(266, 158, 44, 12, "#5b676d", 4.6)
        + "".join(muenze(a, c, 11, "1") for a, c in ((240, 154), (262, 148), (286, 154), (252, 142), (276, 140)))
    )
    b += P("M222 158C226 112 306 112 310 158", "none", 4)
    return b + "".join(
        r(326 + i * 20, 172 + (i % 2) * 6, 16, 54 - (i % 2) * 6, "#ffdf66", 4, 4)
        + L(f"M{326 + i * 20} {190 + i % 2 * 6}h16M{326 + i * 20} {206 + i % 2 * 4}h16", 2.4, "#c9a400")
        for i in range(3)
    )


@titel("i222-13")
def _():
    """Weberknecht schaut in die Zentrale"""
    b = nachthimmel(seed=20, n=12, oben="#22304f", unten="#34486f")
    b += weberknecht(306, 262, 0.98, blick=(-0.8, 0.2), mappe=False)
    b += r(-5, 214, 400, 50, "#8a5a30", 0, 4.6)
    i1 = (
        r(0, 0, 134, 82, "#eaf6ff", 0, 0)
        + r(12, 46, 18, 30, "#9ed37c", 0, 2.6)
        + r(38, 28, 18, 48, "#ffe066", 0, 2.6)
        + r(64, 14, 18, 62, "#f59a8c", 0, 2.6)
        + r(90, 38, 18, 38, "#aed8f2", 0, 2.6)
    )
    b += bildschirm(188, 216, 0.84, i1)
    b += hornisse(72, 246, 0.74, ("huefte", "haelt"), ("", funkgeraet(8, 0.95)), mund="offen", blick=(0.9, 0))
    return b


@titel("i222-14")
def _():
    """Das fertige Leuchtbild"""
    b = nachthimmel(seed=23, n=40, bis=215)
    b += (
        '<g opacity=".3">'
        + Gr("translate(195 214)", hornisse(0, 0, 0.78, ("weg", "weg"), mikro_=None, weste=""))
        + "</g>"
    )
    b += leuchtbild(117, 66, 1.56, 14, 2.5, 1.0)
    b += P("M-5 226Q100 214 200 226T395 222V256H-5Z", "#14203c", 4)
    return (
        b
        + hulda(48, 250, 0.42, ("ab", "denkt"), blick=(0.6, -1), mund="froh")
        + lumi(350, 250, 0.44, ("hoch", "hoch"), blick=(-0.6, -1), mund="offen")
    )


# ================= Übersicht: Himmel, Wiese an der Isar, Leuchtbild =================
@teil("himmel", 1000, 560)
def _():
    """Nur Sterne, den Himmel färbt hulda.css"""
    z = random.Random(4)
    return sterne_([(z.uniform(4, 996), z.uniform(4, 420), z.choice((1.2, 1.5, 2, 2.6))) for _ in range(130)])


@teil("boden", 1000, 220)
def _():
    """Wiese an der Isar: links das Tor, rechts die Bühne, hinten die Stadt"""
    b = ""
    # Stadt und Auwald als Schattenriss
    b += P(
        "M-5 110V70H40V60H70V74H120V52H150V72H206V60H240V76H300V66H330V78H380V40Q386 22 394 22T408 40V78H420V40Q426 22 434 22T448 40V78H520V64H560V80H640V70H676V58H706V76H770V66H800V80H880V62H914V74H1005V110Z",
        "#1a2543",
        0,
    )
    b += P(
        "M-5 128C20 96 50 92 78 104C98 80 140 82 160 104C190 86 230 92 246 112C300 98 340 112 372 118H640C670 100 712 96 740 110C766 84 812 86 834 104C860 88 906 88 926 104C954 90 990 96 1005 112V150H-5Z",
        "#1f3a35",
        4,
    )
    b += P("M-5 128Q250 108 500 122T1005 116V225H-5Z", "#3d6b3a", 4.6)
    # Fluss mit Kiesbank
    b += P("M470 121C500 146 400 160 424 225H640C590 176 620 150 556 121Z", "#4d86a8", 4) + L(
        "M494 140h34M462 166h50M470 196h72M548 178h32M536 152h22", 3, "#bfe0ee"
    )
    b += P("M556 121C620 150 590 176 640 225H690C636 180 640 150 596 120Z", "#cfc4b2", 4) + "".join(
        ell(a, c, q, q * 0.7, "#e9e2d6", 2.4)
        for a, c, q in ((606, 150, 6), (626, 176, 7), (618, 162, 4.5), (652, 204, 8), (640, 190, 5))
    )
    b += L(
        "M30 150l4 -10 5 10M330 168l4 -10 5 10M760 166l4 -10 5 10M930 196l4 -10 5 10M200 204l4 -10 5 10M360 206l4 -10 5 10",
        3,
        "#67a052",
    )
    return b


@teil("tor", 240, 220)
def _():
    """Das Tor mit Lampions, links auf der Wiese"""
    return (
        tor(120, 214, 1.06, True, "LEUCHTFEST")
        + Gr("translate(66 64)", laterne(0, 6, 0.72))
        + Gr("translate(174 64)", laterne(0, 6, 0.72))
    )


@teil("buehne", 260, 200)
def _():
    b = P("M14 196V70Q130 20 246 70V196Z", "#3a3468", 5) + P("M14 70Q130 20 246 70L232 46Q130 0 28 46Z", SCHULROT, 5)
    b += P("M14 70C40 110 40 150 20 176H14ZM246 70C220 110 220 150 240 176H246Z", SCHULROT, 4.4)
    b += r(4, 172, 252, 26, "#8a5a30", 4, 5) + L("M60 174V196M120 174V196M180 174V196", 3, "#6e4522")
    return (
        b
        + Gr("translate(92 172)", grille(0, 0, 0.44))
        + Gr("translate(170 172)", grille(0, 0, 0.4, ("winkt", "hoch"), gitarre_=False, mund="offen"))
    )


@teil("leucht", 104, 116)
def _():
    return leucht(52, 50, 1.02)


@teil("sternbild", 400, 400)
def _():
    """Hornisse als blasser Umriss, liegt am Ende hinter dem Leuchtbild"""
    return Gr("translate(200 388)", hornisse(0, 0, 1.66, ("weg", "weg"), mikro_=None, weste=""))


@figur("hulda", -120, -236, 240, 250)
def _():
    return hulda(0, 0, 1, augen_="genervt", mund="gerade")


@figur("hulda-ja", -120, -236, 240, 250)
def _():
    return hornisse(0, 0, 1, ("huefte", "daumen"), mund="froh")


@figur("hulda-nein", -120, -236, 240, 250)
def _():
    return hornisse(0, 0, 1, ("huefte", "halt"), mund="gerade", augen_="genervt")


@figur("hulda-funk", -120, -236, 240, 250)
def _():
    return hornisse(0, 0, 1, ("huefte", "haelt"), ("", funkgeraet(8, 0.95)), mund="offen", blick=(0.8, 0))


@figur("hulda-zeigt", -120, -236, 240, 250)
def _():
    return hornisse(0, 0, 1, ("huefte", "zeigt"), mund="offen", blick=(0.9, 0))


@figur("hulda-lacht", -120, -236, 240, 250)
def _():
    return hornisse(0, 0, 1, ("hoch", "hoch"), mund="offen", augen_="zu")


@figur("hulda-geruehrt", -120, -236, 240, 250)
def _():
    traene = P("M28 -146C22 -138 24 -131 29 -131S36 -138 28 -146Z", "#7ec8ee", 2.8)
    return hornisse(0, 0, 1, ("denkt", "ab"), mund="froh", blick=(0, -1), vorn=traene)


@figur("hedwig", -120, -236, 240, 250)
def _():
    return hedwig(0, 0, 1)


@figur("hedwig-ja", -120, -236, 240, 250)
def _():
    return hedwig(0, 0, 1, ("daumen", "huefte"), mund="froh")


@figur("hedwig-nein", -120, -236, 240, 250)
def _():
    return hedwig(0, 0, 1, ("halt", "huefte"), mund="gerade", augen_="genervt")


@figur("hertha", -120, -236, 240, 250)
def _():
    return hertha(0, 0, 1, mund="froh")


@figur("hannes", -116, -248, 232, 262)
def _():
    return hannes(0, 0, 1, ("ab", "salut"), mund="offen", blick=(0.3, -0.2))


@figur("hannes-oje", -116, -248, 232, 262)
def _():
    return hannes(0, 0, 1, ("hoch", "hoch"), mund="o", blick=(0, 0.3))


@figur("hannes-stolz", -116, -248, 232, 262)
def _():
    orden = ci(20, -106, 8, "#f2c230", 3.4) + P("M14 -99L11 -86L20 -91L29 -86L26 -99Z", SCHULROT, 3)
    return hannes(0, 0, 1, ("huefte", "huefte"), mund="froh", augen_="zu", vorn=orden)


@figur("hannes-tippt", -116, -248, 232, 262)
def _():
    return (
        hannes(0, 0, 1, ("weg", "weg"), mund="schief", blick=(0, 0.9))
        + glied("M-34 -108C-50 -84 -44 -62 -30 -56", HROT, 11, 6)
        + glied("M34 -108C50 -84 44 -62 30 -56", HROT, 11, 6)
        + tastatur(0, -40, 0.98)
        + ci(-30, -56, 7.5, HROT, 3.8)
        + ci(30, -56, 7.5, HROT, 3.8)
    )


@figur("lumi", -92, -226, 184, 236)
def _():
    return lumi(0, 0, 1)


@figur("lumi-ruft", -92, -226, 246, 236)
def _():
    return lumi(
        0, 0, 1, ("huefte", "haelt"), ("", Gr("translate(4 -12)", megafon(0.95, -14))), mund="offen", blick=(0.9, -0.4)
    )


@figur("ego", -122, -230, 244, 240)
def _():
    return ego(0, 0, 1)


@figur("ego-oje", -122, -230, 244, 240)
def _():
    schief = Gr(
        "translate(26 -196) rotate(28)",
        L("M-37 -4H37", 4)
        + "".join(
            P(
                f"M{s * 17 - 15.500} -9H{s * 17 + 15.500}C{s * 17 + 16} 8 {s * 17 + 9} 15 {s * 17} 15S{s * 17 - 16} 8 {s * 17 - 15.500} -9Z",
                "#22262e",
                3.8,
            )
            for s in (-1, 1)
        ),
    )
    return ego(0, 0, 1, ("hoch", "ab"), mund="o", brille=False, blick=(0, -0.6), vorn=schief)


@figur("knete", -92, -190, 206, 200)
def _():
    return knete(0, 0, 1)


@figur("grillhild", -100, -232, 200, 242)
def _():
    return grille(0, 0, 1)


@figur("weberknecht", -106, -222, 212, 232)
def _():
    return weberknecht(0, 0, 1)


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

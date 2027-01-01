"""Die Crew der „Plusminus“ für Mathematik in Klasse 5: Alba Tross, Deka und Ham Ster.

Aufruf im Ordner der Webseite: python3 erzeuger/mathe-figuren.py              alle
                               python3 erzeuger/mathe-figuren.py alba deka    nur diese Bilder

Ergebnis: bilder/mathe/figuren/*.svg

Kurze Namen: P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, Gr Gruppe, rohr Arm oder Bein mit Rand.
Alle Figuren stehen mit der Mitte ihrer Füße auf dem Punkt (0, 0) und schauen nach rechts zur Aufgabe.
mathe-bilder-5.py benutzt sie für die Szenen.
"""

import sys
from pathlib import Path

INK = "#111"
ORDNER = Path("bilder/mathe/figuren")


def P(d, fill, sw=4.4, extra=""):
    return f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"{extra}/>'


def L(d, sw=4, farbe=INK, extra=""):
    return f'<path d="{d}" fill="none" stroke="{farbe}" stroke-width="{sw}"{extra}/>'


def ci(x, y, rad, fill, sw=4):
    return f'<circle cx="{x}" cy="{y}" r="{rad}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'


def ell(x, y, a, b, fill, sw=4):
    return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'


def r(x, y, b, h, fill, sw=4, rx=3):
    return f'<rect x="{x}" y="{y}" width="{b}" height="{h}" rx="{rx}" fill="{fill}" stroke="{INK}" stroke-width="{sw}"/>'


def Gr(tr, inhalt):
    return f'<g transform="{tr}">{inhalt}</g>'


def an(x, y, k, inhalt, w=0):
    """An eine Stelle setzen, k ist der Maßstab, w dreht"""
    return Gr(f"translate({x} {y})" + (f" rotate({w})" if w else "") + (f" scale({k})" if k != 1 else ""), inhalt)


def rohr(d, farbe, breit=18):
    return L(d, breit) + L(d, breit - 8, farbe)


def auge(x, y, rad=9.5, blick=(1.8, 0.8)):
    dx, dy = blick
    p = rad * 0.6
    return (
        ci(x, y, rad, "#fff", 3.2)
        + ci(x + dx, y + dy, round(p, 1), INK, 0)
        + ci(round(x + dx - p * 0.33, 1), round(y + dy - p * 0.42, 1), round(p * 0.34, 1), "#fff", 0)
    )


# ================= Alba Tross, die Kapitänin =================
FLUEGEL, FLUEGEL_H = "#46565f", "#6b7d87"
SCHNABEL = "#ffae85"
BLAU, BLAU_D = "#2b6ca3", "#1d4f7c"


def alba(pose="ruht"):
    hinten = P("M-34 -40L-74 -20L-66 -12L-32 -14Z", FLUEGEL)
    vorne = ""
    gefaltet = P("M-18 -112C-46 -104 -60 -62 -50 -14C-32 -24 -10 -54 -4 -92Z", FLUEGEL) + L(
        "M-44 -34Q-26 -52 -18 -78M-47 -56Q-34 -70 -27 -88", 3, FLUEGEL_H
    )
    if pose == "jubelt":
        hinten += P("M-20 -112C-48 -124 -80 -156 -92 -200C-60 -194 -26 -168 -8 -134Z", FLUEGEL)
        hinten += L("M-76 -180Q-52 -162 -34 -140", 3, FLUEGEL_H)
        hinten += P("M18 -108C50 -114 88 -140 106 -182C74 -182 36 -160 12 -130Z", FLUEGEL)
        hinten += L("M90 -164Q64 -152 44 -134", 3, FLUEGEL_H)
    elif pose == "zeigt":
        vorne = gefaltet + P("M22 -114C52 -122 90 -116 120 -98C100 -82 62 -76 26 -86Z", FLUEGEL)
        vorne += L("M98 -98Q72 -98 48 -100", 3, FLUEGEL_H)
    elif pose == "denkt":
        vorne = gefaltet + P("M10 -96C34 -92 56 -106 58 -130C40 -132 18 -124 6 -110Z", FLUEGEL)
    elif pose == "ruder":
        vorne = P("M14 -110C40 -112 64 -106 84 -90C66 -78 40 -78 18 -88Z", FLUEGEL)
    else:
        vorne = gefaltet
    fuss = lambda x: P(f"M{x - 4} -14L{x - 16} 0H{x + 14}L{x + 5} -14Z", SCHNABEL, 4)
    koerper = P(
        "M-28 -150C-28 -172 -14 -182 4 -182C22 -182 34 -168 34 -150C34 -138 30 -128 25 -118C37 -100 43 -78 41 -52"
        "C39 -22 20 -8 -3 -8C-30 -8 -44 -28 -44 -54C-44 -80 -35 -102 -24 -118C-27 -130 -28 -140 -28 -150Z",
        "#fff",
    )
    schatten = f'<path d="M-36 -40C-30 -20 -10 -12 6 -14C24 -16 34 -30 37 -50C26 -34 -8 -28 -36 -40Z" fill="#e3eaee"/>'
    tuch = P("M-25 -119Q0 -106 26 -119L24 -106Q0 -94 -24 -106Z", BLAU, 4) + P("M8 -104L24 -84L4 -88L-4 -102Z", BLAU, 4)
    schnabel = P("M30 -157C48 -161 70 -157 82 -148C87 -143 84 -134 77 -132C77 -138 72 -141 66 -140C54 -137 42 -137 32 -138Z", SCHNABEL)
    schnabel += L("M35 -147Q52 -144 70 -146", 3) + L("M50 -154l7 1", 3)
    gesicht = f'<ellipse cx="4" cy="-129" rx="7.5" ry="4.6" fill="#ffd0c2"/>' + auge(15, -146, 10.5)
    if pose == "jubelt":
        gesicht += L("M36 -138Q48 -130 62 -137", 3)
    muetze = P("M-33 -170C-47 -192 -21 -212 5 -210C31 -210 45 -192 35 -170Z", "#fff")
    muetze += P("M-33 -177Q1 -191 36 -176L35 -164Q1 -178 -32 -163Z", BLAU_D)
    muetze += P("M6 -171Q36 -177 57 -165Q40 -158 12 -162Z", "#17222a")
    muetze += ci(3, -193, 7, "#ffd21f", 3) + L("M3 -197V-189M-0.5 -192Q3 -188 6.5 -192", 2)
    return hinten + fuss(-16) + fuss(14) + koerper + schatten + tuch + schnabel + gesicht + muetze + vorne


# ================= Deka, die Krabbe mit zehn Beinen =================
KRABBE, KRABBE_D, KRABBE_H = "#f2643f", "#d8482a", "#ff9a72"


def schere(x, y, w=0, k=1.0, spiegeln=False):
    s = P(
        "M-9 8C-27 -4 -30 -34 -11 -49C-13 -34 -5 -23 3 -20C7 -31 10 -38 19 -45C33 -27 26 2 9 10C3 13 -4 12 -9 8Z",
        KRABBE,
    )
    s += L("M-19 -18Q-20 -26 -17 -33", 3.4, KRABBE_H)
    return Gr(f"translate({x} {y}) rotate({w}) scale({-k if spiegeln else k} {k})", s)


def stift(x, y, w=0, k=1.0):
    s = P("M-30 -6H16L30 0L16 6H-30Z", "#ffd21f", 3.4) + P("M16 -6L30 0L16 6Z", "#f7dcb4", 3.2)
    s += P("M25 -2L30 0L25 2Z", INK, 1.6) + r(-38, -6, 9, 12, "#f28ba8", 3, 3)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", s)


def logbuch(x, y, w=0, k=1.0):
    s = r(-27, -36, 54, 66, "#a5140d", 4, 5) + r(-20, -30, 45, 56, "#fffdf5", 3, 2)
    s += L("M-20 -18H25M-20 -6H25M-20 6H25M-20 18H25", 1.4, "#9cc3e6") + L("M-11 -24H12M-11 -12H16M-11 0H6", 3, BLAU)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", s)


def deka(pose="zeigt"):
    beine = ""
    for s in (-1, 1):
        for d in (
            (52, -58, 92, -72, 108, -42),
            (50, -46, 88, -48, 96, -14),
            (44, -36, 72, -32, 76, 0),
            (34, -30, 50, -20, 50, 0),
        ):
            x1, y1, x2, y2, x3, y3 = d
            beine += rohr(f"M{s * x1} {y1}Q{s * x2} {y2} {s * x3} {y3}", KRABBE_D, 13)
    arme, vorne = "", ""
    if pose == "jubelt":
        arme = rohr("M-50 -80Q-84 -88 -84 -116", KRABBE, 17) + rohr("M50 -80Q84 -88 84 -116", KRABBE, 17)
        vorne = schere(-84, -124, -8, 1.06, True) + schere(84, -124, 8, 1.06)
    elif pose == "schreibt":
        arme = rohr("M-48 -72Q-74 -70 -66 -54", KRABBE, 17) + rohr("M50 -80Q86 -84 82 -104", KRABBE, 17)
        vorne = logbuch(-62, -42, -8, 1) + schere(-82, -36, -62, 0.72, True)
        vorne += stift(84, -142, 62, 1.02) + schere(82, -112, 8, 0.98)
    elif pose == "denkt":
        arme = rohr("M-50 -76Q-76 -80 -84 -92", KRABBE, 17) + rohr("M52 -74Q84 -76 76 -96", KRABBE, 17)
        vorne = schere(-88, -98, -28, 0.98, True) + schere(70, -102, -50, 0.86)
    else:
        arme = rohr("M-50 -80Q-84 -88 -82 -112", KRABBE, 17) + rohr("M52 -78Q84 -72 100 -88", KRABBE, 17)
        vorne = schere(-82, -120, -10, 1.02, True) + schere(106, -92, 66, 1.02)
    stiele = rohr("M-20 -100Q-26 -112 -24 -124", KRABBE, 13) + rohr("M20 -100Q26 -112 24 -124", KRABBE, 13)
    panzer = P("M-64 -64C-64 -94 -34 -108 0 -108C34 -108 64 -94 64 -64C64 -38 36 -22 0 -22C-36 -22 -64 -38 -64 -64Z", KRABBE)
    panzer += L("M-46 -84Q-28 -97 -6 -98", 4, KRABBE_H)
    panzer += "".join(f'<circle cx="{x}" cy="{y}" r="{q}" fill="{KRABBE_D}"/>' for x, y, q in ((38, -88, 4), (48, -76, 3), (30, -96, 2.6), (-50, -50, 3.4), (-40, -42, 2.6)))
    mund = P("M-17 -64Q0 -38 17 -64Q0 -57 -17 -64Z", "#7d1a10", 3.4)
    if pose == "denkt":
        mund = L("M-10 -54Q2 -60 12 -52", 4)
    wangen = '<ellipse cx="-36" cy="-60" rx="8" ry="5" fill="#ffb19a"/><ellipse cx="36" cy="-60" rx="8" ry="5" fill="#ffb19a"/>'
    b = (2.4, 0.6) if pose != "denkt" else (2, -3)
    augen = auge(-25, -134, 13.5, b) + auge(25, -134, 13.5, b)
    brille = f'<g fill="none" stroke="{BLAU_D}" stroke-width="4"><circle cx="-25" cy="-134" r="18"/><circle cx="25" cy="-134" r="18"/><path d="M-7 -136Q0 -141 7 -136"/></g>'
    return beine + arme + stiele + panzer + wangen + mund + augen + brille + vorne


# ================= Ham Ster, der Koch =================
FELL, FELL_D, CREME, ROSA = "#eaa24c", "#c97f2c", "#fff2da", "#f7b0c4"


def kelle(x, y, w=0, k=1.0):
    s = L("M0 34V-26", 9) + L("M0 34V-26", 3.6, "#c3ccd1") + P("M-15 -30A15 15 0 0 0 15 -30Z", "#c3ccd1", 4)
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", s)


def ham(pose="zeigt"):
    ohren = ci(-33, -164, 13, FELL) + ci(-33, -163, 6.4, ROSA, 0) + ci(33, -164, 13, FELL) + ci(33, -163, 6.4, ROSA, 0)
    fuesse = ell(-19, -5, 17, 7.6, ROSA) + ell(19, -5, 17, 7.6, ROSA)
    koerper = P("M-44 -56C-46 -90 -26 -104 0 -104C26 -104 46 -90 44 -56C44 -22 28 -7 0 -7C-28 -7 -44 -22 -44 -56Z", FELL)
    schuerze = P("M-25 -94H25L35 -36Q0 -18 -35 -36Z", "#fff", 4) + L("M-29 -66H29M-32 -50H32", 3.4, "#8ed6f8")
    schuerze += P("M-13 -44H13V-31Q0 -25 -13 -31Z", "#fff", 3.2)
    arm_l, arm_r, vorne = "", "", ""
    if pose == "jubelt":
        arm_l = rohr("M-36 -84Q-62 -98 -66 -126", FELL, 19) + ci(-67, -130, 9, CREME)
        arm_r = rohr("M36 -84Q62 -98 66 -126", FELL, 19) + ci(67, -130, 9, CREME)
    elif pose == "ups":
        arm_l = rohr("M-38 -80Q-60 -68 -50 -48", FELL, 19) + ci(-48, -45, 9, CREME)
        vorne = rohr("M36 -82Q72 -94 58 -140", FELL, 19) + ci(56, -146, 9.5, CREME)
    elif pose == "denkt":
        arm_l = rohr("M-38 -80Q-60 -68 -46 -54", FELL, 19) + ci(-43, -52, 9, CREME)
        vorne = rohr("M36 -80Q58 -70 30 -92", FELL, 19) + ci(27, -95, 9.5, CREME)
    else:
        arm_l = rohr("M-38 -80Q-62 -72 -60 -96", FELL, 19)
        vorne = kelle(-62, -116, -8, 1.05) + ci(-61, -98, 9.5, CREME)
        arm_r = rohr("M37 -82Q66 -74 86 -92", FELL, 19) + ci(90, -95, 9.5, CREME)
    kopf = P(
        "M-37 -146C-35 -166 -19 -174 0 -174C19 -174 35 -166 37 -146C58 -139 66 -112 49 -99C36 -90 17 -94 0 -94"
        "C-17 -94 -36 -90 -49 -99C-66 -112 -58 -139 -37 -146Z",
        FELL,
    )
    kopf += f'<ellipse cx="-33" cy="-115" rx="20" ry="16" fill="{CREME}"/><ellipse cx="33" cy="-115" rx="20" ry="16" fill="{CREME}"/><ellipse cx="0" cy="-110" rx="17" ry="13" fill="{CREME}"/>'
    kopf += f'<ellipse cx="-42" cy="-112" rx="7" ry="4.6" fill="#ffb9a3"/><ellipse cx="42" cy="-112" rx="7" ry="4.6" fill="#ffb9a3"/>'
    blick = {"ups": (2.6, 2), "denkt": (2, -3)}.get(pose, (2, 0.6))
    kopf += auge(-15, -138, 10.5, blick) + auge(15, -138, 10.5, blick)
    if pose == "ups":
        kopf += L("M-27 -149Q-19 -155 -9 -156M27 -149Q19 -155 9 -156", 3.6) + L("M-9 -101Q0 -108 9 -101", 3.6)
        kopf += P("M-52 -158Q-43 -145 -52 -139Q-61 -145 -52 -158Z", "#8ed6f8", 3)
    elif pose == "jubelt":
        kopf += P("M-12 -109Q0 -106 12 -109Q10 -95 0 -94Q-10 -95 -12 -109Z", "#7d1a10", 3.2) + r(-4.5, -108, 9, 6, "#fff", 2, 1.5)
    else:
        kopf += r(-4.5, -106, 9, 9, "#fff", 2.4, 2) + L("M0 -115V-109M-11 -107Q-5 -102 0 -108Q5 -102 11 -107", 3.2)
    kopf += P("M-7 -122Q0 -128 7 -122Q5 -115 0 -114Q-5 -115 -7 -122Z", "#e8718d", 2.8)
    hut = P("M-26 -166C-50 -170 -46 -204 -22 -199C-16 -217 16 -217 22 -199C46 -204 50 -170 26 -166L26 -154Q0 -163 -26 -154Z", "#fff")
    hut += L("M-26 -166Q0 -175 26 -166M-11 -184Q-13 -192 -18 -196M11 -184Q13 -192 18 -196", 3)
    return ohren + fuesse + arm_l + arm_r + koerper + schuerze + kopf + hut + vorne


FIGUREN = {
    # Name: (Zeichnung, linke Kante, obere Kante, Breite, Höhe)
    "alba": (alba("zeigt"), -82, -218, 212, 224),
    "alba-ruht": (alba(), -82, -218, 176, 224),
    "alba-denkt": (alba("denkt"), -82, -218, 176, 224),
    "alba-jubelt": (alba("jubelt"), -100, -218, 214, 224),
    "deka": (deka(), -130, -182, 290, 190),
    "deka-schreibt": (deka("schreibt"), -126, -190, 252, 198),
    "deka-denkt": (deka("denkt"), -144, -178, 276, 186),
    "deka-jubelt": (deka("jubelt"), -126, -186, 252, 194),
    "ham": (ham(), -90, -218, 196, 224),
    "ham-ups": (ham("ups"), -78, -218, 160, 224),
    "ham-denkt": (ham("denkt"), -78, -218, 156, 224),
    "ham-jubelt": (ham("jubelt"), -86, -218, 172, 224),
}


def svg(inhalt, x, y, b, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {b} {h}"><g stroke-linecap="round" stroke-linejoin="round">{inhalt}</g></svg>\n'


if __name__ == "__main__":
    nur = sys.argv[1:]
    ORDNER.mkdir(parents=True, exist_ok=True)
    for name, (b, *kasten) in FIGUREN.items():
        if not nur or name in nur:
            (ORDNER / f"{name}.svg").write_text(svg(b, *kasten), encoding="utf-8")
            print(name)

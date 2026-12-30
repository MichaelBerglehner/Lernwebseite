"""Die Tiere, die in mehreren Modulen vorkommen, als einzelne Figuren.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-figuren.py              alles
                               python3 erzeuger/bilder-figuren.py karl frieda  nur diese Figuren

Ergebnis: bilder/figuren/*.svg. Alle Bilder sind 190 breit und 170 hoch, die Figur steht unten.
Auf der Webseite stehen sie links neben den Aufgaben, wenn bei einer Kachel figur: "bilder/figuren/karl.svg" steht.

Die Bausteine kommen aus bilder-1-8.py und den Dateien, die dort geladen werden, der Ardubot aus bilder-1-2.py.
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden der anderen Dateien dazu)
import importlib.util
import os
import sys
from pathlib import Path

_wunsch18 = sys.argv[1:]
sys.argv = ["x", "nichts"]


def _lade(name):
    s = importlib.util.spec_from_file_location(name.replace("-", ""), Path(__file__).with_name(f"{name}.py"))
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


_m18 = _lade("bilder-1-8")
globals().update({k: v for k, v in vars(_m18).items() if not k.startswith("__")})
FIGUREN = {}
B_FIG, H_FIG = 190, 170


def figur(name):
    def tu(f):
        FIGUREN[name] = f
        return f

    return tu


def bleistift(x, y, w=0, k=1):
    return Gr(
        f"translate({x} {y}) rotate({w}) scale({k})",
        P("M-26 -4H14L26 0L14 4H-26Z", "#ffb02e", 3)
        + P("M14 -4L26 0L14 4Z", "#f7dcb4", 3)
        + P("M22 -1.4L26 0L22 1.4Z", "#111", 1)
        + r(-32, -4, 8, 8, "#f28ba8", 2, 3),
    )


# ---------- Frieda ----------
def frieda_mit(vorne="", hinten="", sachen=("tuch",), y=165, k=0.74):
    """Frieda sitzt und schaut nach links. Ihre Pfote ist bei (61, 116)"""
    return hinten + sitzt(98, y, k, True, sachen) + vorne


def an_frieda(b):
    """Zeichnung in den Koordinaten von sitzt() in bilder-1-1.py: Auge bei (57, 73), Kopf oben bei (76, 24)"""
    return Gr("translate(98 165) scale(.74) translate(-96 -214)", b)


HUT = ("tuch", "muetze")


@figur("frieda")
def _():
    return frieda_mit()


@figur("frieda-karte")
def _():
    b = P("M-28-16L-10-22 10-16 28-22V12L10 18-10 12-28 18Z", "#fff", 3.4) + L("M-10-22V12M10-16V18", 2)
    b += L("M-22 8Q-12-12 0 0T21-8", 3, "#3aa01e") + L("M17-14l8 8M25-14l-8 8", 3, "#a5140d")
    return frieda_mit(Gr("translate(42 116) rotate(-8)", b))


@figur("frieda-stein")
def _():
    b = ell(95, 156, 90, 12, "#6fb8ec", 3.8) + L("M18 157h16M150 160h18M160 152h10", 3, "#fff")
    return frieda_mit(hinten=b + ell(94, 150, 50, 11, "#aab4ba", 3.8), y=151, k=0.68)


@figur("frieda-musik")
def _():
    glocke = P("M-9-10Q0-15 9-10L14 14H-14Z", GOLD, 3.4) + ci(0, 18, 4.5, "#7a4a21", 2.8) + L("M-5-13Q0-22 5-13", 3)
    b = Gr("translate(47 130) rotate(14)", glocke) + note(24, 62, 0.86) + note(20, 104, 0.6)
    return frieda_mit(b, sachen=HUT)


@figur("frieda-buch")
def _():
    b = P("M-37-15Q-18-25 0-13Q18-25 37-15V17Q18 7 0 19Q-18 7-37 17Z", "#a8642c", 4)
    b += P("M-32-19Q-16-28 0-16Q16-28 32-19V11Q16 2 0 14Q-16 2-32 11Z", "#fff", 3.2) + L("M0-16V14", 2.6)
    b += L("M-25-12q9-5 18-1M-25-3q9-5 18-1M7-13q9-4 18 0M7-4q9-4 18 0", 2.4, "#8b969b")
    return frieda_mit(Gr("translate(45 144)", b), sachen=HUT)


@figur("frieda-sonne")
def _():
    sonne = "".join(
        L(f"M0-22V-29", 4, GOLD).replace("<path", f'<path transform="rotate({w})"') for w in range(0, 360, 45)
    )
    b = Gr("translate(33 35)", sonne + ci(0, 0, 15, GOLD, 3.6))
    glas = L("M64 66L96 58", 5.5) + P("M42 65Q56 59 72 65Q73 80 60 82Q46 82 42 65Z", "#22303b", 3.4)
    glas += P("M27 69Q33 65 38 67Q38 78 31 79Q26 77 27 69Z", "#22303b", 3) + L("M49 69q5-3 9-2", 2.6, "#8ed6f8")
    return frieda_mit(b + an_frieda(glas))


@figur("frieda-seil")
def _():
    seil = "".join(
        f'<ellipse cx="{x}" cy="{y}" rx="17" ry="25" fill="none" stroke="#111" stroke-width="8"/><ellipse cx="{x}" cy="{y}" rx="17" ry="25" fill="none" stroke="#ff9a2e" stroke-width="4"/>'
        for x, y in ((104, 124), (108, 127))
    )
    haken = '<rect x="-7" y="-12" width="14" height="24" rx="7" fill="none" stroke="#111" stroke-width="7.6"/><rect x="-7" y="-12" width="14" height="24" rx="7" fill="none" stroke="#c3ccd1" stroke-width="3.4"/>'
    return frieda_mit(
        seil
        + L("M88 130Q70 142 55 128", 7)
        + L("M88 130Q70 142 55 128", 3.4, "#ff9a2e")
        + Gr("translate(50 116) rotate(24)", haken),
        sachen=HUT,
    )


@figur("frieda-schnee")
def _():
    m = P("M42 64Q38 30 70 24Q102 22 108 56Q74 44 42 64Z", "#d8342a", 4) + P(
        "M36 66Q72 42 112 56L111 66Q74 52 40 76Z", "#fff", 4
    )
    m += ci(70, 18, 10, "#fff", 4)
    fahne = (
        L("M52 156L33 34", 7)
        + L("M52 156L33 34", 3, "#c98a4b")
        + P("M33 34Q20 28 8 38L13 62Q26 52 37 60Z", "#e8483b", 3.6)
    )
    schnee = P("M4 168Q8 150 34 154Q60 142 96 152Q140 144 160 154Q184 152 186 168Z", "#fff", 3.8)
    return frieda_mit(an_frieda(m) + fahne, hinten=schnee)


@figur("frieda-brief")
def _():
    b = r(-29, -20, 58, 40, "#fff", 4, 3.8) + L("M-27-17L0 5 27-17", 3.2) + L("M-26 18L-8 0M26 18L8 0", 2.4)
    b += P("M0 3C-6-4-13 4 0 13C13 4 6-4 0 3Z", "#e8483b", 2.6)
    return frieda_mit(Gr("translate(40 118) rotate(-9)", b), sachen=HUT)


@figur("frieda-nuss")
def _():
    nuss = P("M-17-4Q-18 22 0 30Q18 22 17-4Z", GOLD, 3.4) + P("M-22-4Q-20-22 0-22Q20-22 22-4Q0 5-22-4Z", "#e39a12", 3.4)
    nuss += L("M0-22q0-9 7-13", 3.4) + L("M-8 4q0 9 5 15", 3, "#fff6c9")
    glanz = "".join(funkel(x, y, q) for x, y, q in ((18, 76, 10), (66, 88, 7), (14, 128, 7)))
    medaille = (
        L("M66 100L84 122L104 100", 5.5) + L("M66 100L84 122L104 100", 2.6, "#1a6fb8") + ci(84, 128, 9.5, GOLD, 3.2)
    )
    return frieda_mit(
        medaille
        + P(sternp(84, 128, 5.6, 2.5), "#fff", 0)
        + Gr("translate(41 106) rotate(-6) scale(1.06)", nuss)
        + glanz,
        sachen=HUT,
    )


@figur("frieda-chefin")
def _():
    """Modul 1.3: Frieda leitet das Studio GBR"""
    brett = r(-21, -30, 42, 52, "#c98a4b", 4, 3.6) + r(-16, -24, 32, 42, "#fff", 2, 2.6)
    brett += r(-8, -34, 16, 9, "#9aa7b0", 3, 2.8)
    brett += "".join(
        L(f"M-10 {y}H{e}", 2.6, c) for y, e, c in ((-13, 10, "#3aa01e"), (-4, 6, "#1d7ca1"), (5, 10, "#a5140d"))
    )
    return frieda_mit(bleistift(83, 58, 24, 0.62) + Gr("translate(44 122) rotate(-10)", brett))


@figur("frieda-pinsel")
def _():
    b = pinsel(22, 78, 0.56, 133, "#1d7ca1") + P("M10 60Q16 48 26 56Q34 66 24 72Q12 72 10 60Z", "#1d7ca1", 3)
    return frieda_mit(b + ci(78, 46, 4, "#1d7ca1", 2) + ci(108, 142, 5, "#a5140d", 2.2))


@figur("frieda-schere")
def _():
    return frieda_mit(schere(46, 108, 0.66, -28))


@figur("frieda-rotstift")
def _():
    return frieda_mit(rotstift(20, 148, 0.62, 42) + L("M8 158q5-6 10 0t10 0 10 0", 3, "#d8342a"))


# ---------- Karl ----------
def karl_mit(arm="", vorne="", hinten="", k=0.94):
    """Karl steht. Mit arm="zeigt" ist seine rechte Pfote bei (150, 56), mit k=0.86 bei (144, 65)"""
    return hinten + karl_steht(82, 165, k, arm) + vorne


pfoten = lambda *O: "".join(ci(x, y, 7, "#a9805a", 3.2) for x, y in O)
HOLZ_ = "#c98a4b"


@figur("karl")
def _():
    return karl_mit("zeigt")


@figur("karl-koffer")
def _():
    return karl_mit("koffer")


@figur("karl-karte")
def _():
    return karl_mit("karte")


@figur("karl-mikro")
def _():
    return karl_mit("mikro")


@figur("karl-lupe")
def _():
    return karl_mit("zeigt", lupe_klein(148, 60, 14, 1.2) + pfoten((149, 58)))


@figur("karl-schaufel")
def _():
    b = L("M150 34V124", 9) + L("M150 34V124", 4.4, HOLZ_) + L("M140 30H160", 9) + L("M140 30H160", 4.4, HOLZ_)
    b += P("M136 120H164V142Q162 158 150 164Q138 158 136 142Z", "#c3ccd1", 3.8) + L("M150 128V146", 3)
    b += "".join(ci(x, y, q, "#8a5a35", 2.6) for x, y, q in ((118, 158, 6), (174, 158, 7), (128, 164, 4)))
    return karl_mit("zeigt", b + pfoten((150, 58)))


@figur("karl-rotstift")
def _():
    return karl_mit("zeigt", rotstift(131, 92, 0.62, 30) + pfoten((150, 58)))


@figur("karl-muede")
def _():
    """Modul 1.7: Bei langen Texten schläft Karl ein"""
    zu = "".join(
        ci(82 + s * 16.4, 53, 8, "#a9805a", 0) + L(f"M{82 + s * 16.4 - 7:.1f} 53q7 7 14 0", 3) for s in (-1, 1)
    )
    m = P("M108 12C134 4 156 20 158 50L147 52C142 34 130 28 114 30Z", "#1d7ca1", 3.8)
    m += P("M46 38C46 8 74 0 92 4C112 8 120 20 120 38Q82 22 46 38Z", "#1d7ca1", 3.8)
    m += P("M42 40Q82 18 122 40L121 50Q82 30 44 50Z", "#fff", 3.6) + ci(153, 57, 9, "#fff", 3.4)
    m += "".join(ci(x, y, 3, "#fff", 0) for x, y in ((66, 16), (84, 12), (102, 18), (132, 20), (74, 25)))
    z = txt(150, 98, "Z", 26) + txt(168, 82, "Z", 19) + txt(180, 69, "Z", 14)
    return karl_mit("", zu + m + z, k=0.86)


@figur("karl-breze")
def _():
    h = P("M56 28Q56 4 76 5Q84 10 92 5Q110 4 110 28Q82 16 56 28Z", "#2f8a1f", 3.6)
    h += P("M40 36Q82 10 124 36Q124 42 118 42Q82 24 46 42Q40 42 40 36Z", "#1f6b0f", 3.6)
    h += P("M104 18Q114-1 131 4Q126 18 110 26Z", "#fff", 2.8)
    return karl_mit("zeigt", breze(150, 61, 0.74) + pfoten((144, 74)) + h, k=0.86)


@figur("karl-korb")
def _():
    """Modul 1.7: Auf dem Viktualienmarkt"""
    b = L("M56 104Q82 58 108 104", 8) + L("M56 104Q82 58 108 104", 3.6, HOLZ_)
    b += P("M52 92L66 104 60 108Z", "#ff9a2e", 3) + L("M52 92l-6-7M52 92l-9-1", 3.4, "#3aa01e")
    b += (
        ci(74, 98, 10, "#e8483b", 3.2)
        + L("M74 88q1-5 5-6", 3)
        + ci(92, 99, 9, "#7ab648", 3.2)
        + ci(106, 101, 7, "#7a3f8f", 3)
    )
    b += P("M46 104H118L109 140Q82 146 55 140Z", HOLZ_, 4) + L(
        "M49 116Q82 122 115 116M52 128Q82 134 112 128", 2.8, "#8a5a2c"
    )
    b += L("M66 108L70 141M82 109V143M98 108L94 141", 2.8, "#8a5a2c")
    return karl_mit("", b + pfoten((50, 108), (114, 108)))


@figur("karl-ball")
def _():
    """Modul 1.7: Fan vom FC Hellabrunn, mit Schal in den Schulfarben"""
    s = P("M98 82L118 78 126 122 106 126Z", "#3aa01e", 3.6) + P("M101 96L121 92 123 107 103 111Z", "#fff", 0)
    s += P("M46 70Q82 88 118 70L119 86Q82 106 45 86Z", "#3aa01e", 3.8)
    s += "".join(
        P(d, c, 0)
        for d, c in (("M60 77Q66 80 72 80V97Q66 96 60 94Z", "#fff"), ("M92 80Q98 79 104 77V94Q98 96 92 97Z", "#fff"))
    )
    s += L("M46 70Q82 88 118 70L119 86Q82 106 45 86ZM98 82L118 78 126 122 106 126Z", 3.6)
    return karl_mit("", s + ball(152, 146, 18))


@figur("karl-bild")
def _():
    b = r(38, 82, 88, 62, "#e0a526", 3, 4) + r(44, 88, 76, 50, "#f7cf5a", 2, 2.4) + r(49, 93, 66, 40, "#cfeefc", 0, 3)
    b += P("M49 133V122L66 104L78 118L92 100L115 124V133Z", "#6f9c52", 2.6) + ci(104, 102, 5.5, GOLD, 2.4)
    return karl_mit("", b + pfoten((37, 116), (127, 116)))


@figur("karl-helm")
def _():
    s = Gr(
        "translate(146 58) rotate(28)",
        L("M0-16V32", 13)
        + L("M0-16V32", 6, "#c3ccd1")
        + P("M-13-38Q-18-18 0-14Q18-18 13-38L6-28H-6Z", "#c3ccd1", 3.6)
        + ci(0, 34, 9, "#c3ccd1", 3.6)
        + ci(0, 34, 3.4, "#fff", 2.6),
    )
    return karl_mit("zeigt", s + pfoten((144, 66)) + helm(82, 42, 0.86), k=0.86)


@figur("karl-wedel")
def _():
    """Modul 1.7: Karl poliert die Präsentation"""
    w = L("M136 86L145 49", 9) + L("M136 86L145 49", 4.4, HOLZ_)
    farben = ("#e8483b", "#ffd21f", "#3aa01e", "#4fa8ef", "#c58af0")
    w += "".join(
        Gr(f"translate(146 49) rotate({-64 + 32 * i + 20})", P("M0 0C-14-14-11-34 0-42C11-34 14-14 0 0Z", c, 3.2))
        for i, c in enumerate(farben)
    )
    return karl_mit(
        "zeigt", w + pfoten((143, 68)) + funkel(28, 34, 10) + funkel(20, 68, 7) + funkel(172, 88, 8), k=0.86
    )


@figur("karl-popcorn")
def _():
    b = "".join(
        ci(x, y, q, "#fff6d8", 3)
        for x, y, q in ((62, 98, 8), (76, 92, 9), (91, 93, 9), (103, 99, 8), (84, 84, 8), (70, 86, 7))
    )
    b += P("M52 100H112L105 146H59Z", "#fff", 3.8) + "".join(
        P(f"M{52 + i * 12} 100H{58 + i * 12:.1f}L{63 + i * 9.4:.1f} 146H{58.5 + i * 9.4:.1f}Z", "#e8483b", 0)
        for i in range(5)
    )
    b += L("M52 100H112L105 146H59Z", 3.8) + ci(140, 34, 6, "#fff6d8", 2.8) + ci(30, 26, 5, "#fff6d8", 2.8)
    return karl_mit("", b + pfoten((52, 120), (112, 120)))


@figur("karl-drucker")
def _():
    """Modul 1.3: Karl steht am Drucker und ist voller Farbe"""
    b = karl_mit("zeigt")
    b += P("M56 96Q82 104 108 96L116 150Q82 160 48 150Z", "#1d7ca1", 3.8)
    b += L("M58 98C60 90 62 86 64 84M106 98C104 90 102 86 100 84", 3.6)
    b += r(66, 122, 32, 16, "#fff", 3, 2.8) + txt(82, 134.5, "GBR", 11.5)
    kleckse = (
        (60, 32, 5.4, "#3aa01e"),
        (107, 52, 4.4, "#a5140d"),
        (99, 24, 3.6, "#1d7ca1"),
        (54, 112, 4.6, "#a5140d"),
        (108, 114, 4, "#3aa01e"),
    )
    b += "".join(ci(x, y, q, c, 2.2) for x, y, q, c in kleckse)
    blatt_ = r(-19, -26, 38, 50, "#fff", 2, 3.4) + r(-12, -19, 24, 7, "#a5140d", 1, 0)
    blatt_ += "".join(L(f"M-12 {y}H{e}", 2.6, "#8b969b") for y, e in ((-4, 12), (4, 12), (12, 4)))
    return b + Gr("translate(150 46) rotate(8)", blatt_)


# ---------- Tiere aus der Blockwerkstatt ----------
for _name, _datei, _k, _x in (
    ("igel", "igel", 1.62, 90),
    ("wastl", "seite-wastl", 1.72, 94),
    ("heinz-dj", "heinz", 1.5, 90),
    ("willi", "willi", 1.62, 90),
    ("gisela", "gisela", 1.62, 90),
    ("susi", "seite-schnecke", 1.72, 92),
    ("fiona", "seite-fiona", 1.8, 94),
    ("fritz", "seite-fuchs", 1.72, 90),
    ("rosi", "rosi", 1.72, 92),
    ("rosi-ball", "rosi-spielt", 1.3, 90),
    ("ella", "elefant", 1.7, 94),
    ("gerda", "giraffe", 1.66, 78),
    ("loewe", "loewe", 1.68, 90),
    ("radler", "seite-rad", 1.72, 92),
):

    def _bild(d=_datei, k=_k, x=_x):
        y = 140 if d == "seite-fiona" else 165
        ball = tier("ball", x, 46, 0.62) if d == "rosi-spielt" else ""
        return tier(d, x, y, k) + ball

    figur(_name)(_bild)


# ---------- Figuren aus den Geschichten ----------
@figur("heinz")
def _():
    return meister(95, 163, 1.22)


@figur("dachs")
def _():
    return dachs(78, 163, 0.84, "zeigt")


@figur("ente")
def _():
    return ente(90, 163, 1.6)


@figur("dino")
def _():
    return Gr("translate(4 2) scale(.355)", SZENEN["s-dino"][0]())


@figur("wolpertinger")
def _():
    return wolpertinger(78, 163, 0.94)


@figur("ardubot")
def _():
    return _lade("bilder-1-2").ardubot(95, 163, 0.74, ohren="fuchs", farbe="#ff9a2e", rot=True, gruen=True)


# ---------- Baubüro in Modul 2.4.1 ----------
_b241 = {}


def aus_241():
    """Bausteine aus bilder-2-4-1.py, erst geladen, wenn man sie braucht"""
    if not _b241:
        _b241.update(vars(_lade("bilder-2-4-1")))
    return _b241


@figur("burgi")
def _():
    m = aus_241()
    return m["burgi"](88, 163, 0.8, ("huefte", "zeigt"), mund="offen")


@figur("burgi-stift")
def _():
    """Burgi mit einem Bleistift, der so groß ist wie sie"""
    m = aus_241()
    stift = Gr("translate(0 6) rotate(-86) scale(1.95)", m["riesenstift"]())
    return m["burgi"](80, 163, 0.8, ("huefte", "auf"), ("", stift), schwanz=70)


@figur("burgi-plan")
def _():
    m = aus_241()
    plan = P("M-50 -26Q-24 -32 0 -26T50 -26V30Q24 36 0 30T-50 30Z", "#dff0f7", 3.6)
    plan += m["holz"](m["quader"](60, 30, 40), -6, 24, 0.62, farbe="ohne", dick=2.6)
    return m["burgi"](88, 163, 0.8, ("vor", "vor"), vorn=Gr("translate(0 -42)", plan) + m["pfotenpaar"](50, -46))


@figur("burgi-saege")
def _():
    m = aus_241()
    return m["burgi"](80, 163, 0.8, ("huefte", "auf"), ("", Gr("translate(0 0) rotate(-62)", m["saege"]())), mund="offen")


@figur("burgi-truhe")
def _():
    m = aus_241()
    return m["burgi"](108, 160, 0.74, ("zeigt", "huefte"), mund="offen") + m["truhe"](46, 165, 0.6)


@figur("burgi-schluessel")
def _():
    m = aus_241()
    s = Gr("translate(2 6) rotate(-90) scale(.92)", m["schluessel"](0, 0, 1))
    return m["burgi"](80, 163, 0.8, ("huefte", "auf"), ("", s), mund="offen") + funkel(172, 40, 9) + funkel(134, 22, 6)


@figur("mauritz")
def _():
    return aus_241()["maulwurf"](95, 163, 1.0)


@figur("konrad")
def _():
    m = aus_241()
    last = L("M-84 -146V-122", 4) + L("M-84 -114L-94 -80M-84 -114L-75 -99", 3) + ci(-84, -118, 5, "#c3ccd1", 3)
    last += m["holz"](m["DACHKLOTZ"], -117, -44, 0.9, blick="kab", dick=4.2)
    return m["kranich"](108, 163, 0.8, vorn=last)


def main():
    os.chdir(SEITE)
    ordner = Path("bilder/figuren")
    ordner.mkdir(exist_ok=True)
    for n, f in FIGUREN.items():
        if not _wunsch18 or n in _wunsch18:
            t = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {B_FIG} {H_FIG}"><g stroke-linecap="round" stroke-linejoin="round">{f()}</g></svg>'
            (ordner / f"{n}.svg").write_text(rund(t) + "\n", "utf-8")


if __name__ == "__main__":
    main()

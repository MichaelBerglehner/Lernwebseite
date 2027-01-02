"""Kachelbilder zu „0: Grundwissen“ (bilder/mathe/jst-*.svg und gwt-*.svg).

Jahrgangsstufentest in Klasse 6 und 8, Grundwissentest in Klasse 7 und 9. Die meisten Themen darin haben schon ein Bild aus den
Lernbereichen, hier entstehen nur die übrigen: die vier Kacheln selbst, Gleichungen, Winkel, Prozent und Zinsen. Gezeichnet wird mit
den Helfern aus bilder-mathe-klasse-6-bis-10.py.
"""
from ort import *  # noqa: F403

exec(open(HIER + "bilder-mathe-klasse-6-bis-10.py", encoding="utf-8").read().split("# ---- Klasse 6")[0])  # noqa: S102,F405

ROT, BLAU, GRUEN = "#d8342a", "#1766b0", "#1b8a3a"


def bleistift(x, y, w, s=1.0):
    "Bleistift, die Spitze zeigt ohne Drehung nach unten"
    o = P("M-10-70H10V24L0 50-10 24Z", "#ffc021", 3.5) + L("M-3-70V26M4-70V26", 2, "#c98a00")
    o += P("M-10 24H10L0 50Z", "#ffe0c2", 3) + P("M-3.500 41 0 50 3.500 41Z", "#111", 1)
    o += P("M-10-70H10V-82H-10Z", "#c9d2d6", 3) + P("M-10-82H10V-90Q0-98-10-90Z", "#f58fb0", 3)
    return f'<g transform="translate({x} {y}) rotate({w}) scale({s})">{o}</g>'


# ---------- Die Kachel: Testblatt mit Nummern links und Punkten rechts, Stoppuhr, Bleistift ----------
def testblatt(name, titel, himmel, tisch, rechnung, figur, groesse=15.5):
    "figur: Zeichnung zur zweiten Aufgabe"
    b = W(himmel) + P("M0 214Q190 196 390 220V251H0Z", tisch, 0)
    blatt = '<rect x="-96" y="-88" width="192" height="206" rx="4" fill="#fff" stroke="#111" stroke-width="4"/>'
    blatt += '<rect x="-84" y="-76" width="168" height="30" fill="#c9ced1"/>' + txt(0, -54, titel, 15.5)
    for i, (n, y) in enumerate((("1", -36), ("2", 14), ("3", 64))):
        blatt += f'<rect x="-84" y="{y}" width="26" height="42" fill="#c9ced1"/>' + txt(-71, y + 27, n, 20)
        blatt += f'<rect x="52" y="{y + 3}" width="34" height="24" fill="#fff" stroke="#111" stroke-width="2"/>'
    blatt += txt(-3, -8, rechnung, groesse, BLAU) + figur
    blatt += L("M-46 82H30M-46 96H10", 3, "#9aa7b0")
    blatt += L("M60-20l7 9 15-20M60 30l7 9 15-20", 5.5, ROT)
    b += f'<g transform="translate(142 152) rotate(-5)">{blatt}</g>'
    # Stoppuhr mit 45 Minuten
    uhr = P("M-9-66H9V-52H-9Z", "#5d6b75", 3.5) + P("M-15-78H15V-66H-15Z", "#8b98a1", 3.5)
    uhr += f'<g transform="rotate(42)">{P("M-6-64H6V-52H-6Z", "#8b98a1", 3.5)}</g>' + ci(0, 0, 54, "#5d6b75", 4) + ci(0, 0, 43, "#fff", 3)
    uhr += P("M0 0V-43A43 43 0 1 1-43 0Z", "#ffb3a8", 0) + ci(0, 0, 43, "none", 3) + "".join(
        f'<g transform="rotate({g})">{L("M0-41V-35", 3)}</g>' for g in range(0, 360, 30)
    )
    uhr += txt(0, 15, "45", 42)
    b += f'<g transform="translate(316 146) scale(1.18)">{uhr}</g>'
    b += bleistift(196, 216, 112, 0.95)
    save(name, b)


testblatt("jst-8", "Jahrgangsstufentest", "#ffdf9e", "#f3c56f", "2³ · 2² = 32", L("M-46 50H-2L-16 22ZM-2 50H30", 3) + P("M-34 50A13 13 0 0 0-38 39", "none", 2.5, ROT))
# Klasse 6: Zahlengerade
testblatt("jst-6", "Jahrgangsstufentest", "#cdeafa", "#a9d6ea", "4 · (9 + 6) = 60", L("M-50 40H38M30 34L39 40 30 46", 3) + "".join(L(f"M{x} 34V46", 2.5) for x in range(-42, 30, 12)) + P("M-18 20V31M-22 27L-18 32-14 27", "none", 2.8, ROT), 14)
# Klasse 7: Parallelogramm mit Höhe
testblatt("gwt-7", "Grundwissentest", "#d9f0cf", "#b5dca4", "½ + ¼ = ¾", P("M-46 52H8L28 24H-26Z", "#cfe6f5", 3) + L("M-20 25V51", 2.4, ROT))
# Klasse 9: Gerade im Koordinatensystem
testblatt("gwt-9", "Grundwissentest", "#e6dcfa", "#cdbdf0", "(x + 3)² = …", L("M-44 46H28M-18 56V16", 2.6) + L("M-38 54L20 20", 3.2, BLAU))

# ---------- Gleichungen: Waage im Gleichgewicht, zwei Kisten x und 3 links, 9 rechts ----------
b = W("#dff3e6") + waage(0, lambda x, y: kiste(x - 24, y) + kiste(x + 14, y) + "", lambda x, y: gew(x - 17, y, "5") + gew(x + 17, y, "3"))
save("jst-gleichungen", b)

# ---------- Winkel: zwei Parallelen und eine schräge Gerade ----------
m = 1.04  # Steigung der schrägen Geraden
g = math.degrees(math.atan(m))  # noqa: F821


def bogen(x, y, r, a, e, f):
    q = lambda w: (x + r * math.cos(math.radians(w)), y - r * math.sin(math.radians(w)))  # noqa: E731,F821
    (x1, y1), (x2, y2), (xm, ym) = q(a), q(e), (x + r * 0.63 * math.cos(math.radians((a + e) / 2)), y - r * 0.63 * math.sin(math.radians((a + e) / 2)))  # noqa: F821
    return P(f"M{x} {y}L{x1:.1f} {y1:.1f}A{r} {r} 0 0 0 {x2:.1f} {y2:.1f}Z", f, 3) + txt(xm, ym + 7, "α", 25)


b = W("#fbf6e6") + bogen(244, 108, 66, 0, g, "#9fd8f0") + bogen(244, 108, 66, 180, 180 + g, "#ffb3a8") + bogen(148, 208, 66, 0, g, "#ffb3a8")
b += L("M14 108H376M14 208H376", 5) + L(f"M{148 - 42} {208 + 42 * m:.1f}L{244 + 52} {108 - 52 * m:.1f}", 5, BLAU)
b += txt(356, 98, "g", 26) + txt(356, 198, "h", 26)
save("jst-winkel", b)

# ---------- Prozent und Zinsen: Preisschild und Münzen ----------
b = W("#e9e0fb") + P("M0 222H390V251H0Z", "#c9b7ee", 0) + L("M0 222H390", 3)
schild = P("M-104-46H62L104 0 62 46H-104Q-112 46-112 38V-38Q-112-46-104-46Z", "#e8483b", 4.5) + ci(70, 0, 9, "#e9e0fb", 3.5)
schild += txt(-26, 17, "−20 %", 46, "#fff")
b += L("M262 116Q300 60 340 70", 3.5, "#7a5030") + f'<g transform="translate(160 140) rotate(-9)">{schild}</g>'
for i, (x, n) in enumerate(((306, 5), (358, 3))):
    for k in range(n):
        y = 218 - k * 14
        b += P(f"M{x - 25} {y - 8}V{y}A25 8 0 0 0 {x + 25} {y}V{y - 8}", "#e0a800", 3) + f'<ellipse cx="{x}" cy="{y - 8}" rx="25" ry="8" fill="#ffd21f" stroke="#111" stroke-width="3"/>'
save("jst-prozent", b)

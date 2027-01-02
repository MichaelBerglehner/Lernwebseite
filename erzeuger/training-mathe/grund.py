"""Zeichnungen für die Übungen zu „0: Grundwissen“ in Klasse 6 und 7: Zahlengerade, Geodreieck, Netze, Körper, Kästchen, Uhr.
Dazu kommt alles aus jst.py und gemeinsam.py."""
from jst import *  # noqa: F401,F403

GEO = "Papier, Bleistift und Geodreieck. Kein Taschenrechner!"
HELL, GELBL, ROSA, GRUENL = "#d3e9f1", "#fff3b8", "#f9d5d0", "#dff0d0"


# ---------- Zahlengerade ----------
def gerade(name, a, b, schritt, alt, zahlen=(), pfeile=(), breit=470, fest=0, ende=True):
    """Zahlengerade von a bis b, ein Strich je schritt. zahlen: Werte, die darunter stehen, auch (Wert, Text).
    pfeile: [(Wert, Name), ...] zeigen von oben auf die Stelle."""
    n = round((b - a) / schritt)
    u = (breit - 84) / (b - a)
    X = lambda x: 36 + (x - a) * u  # noqa: E731
    h = 64 if pfeile else 20
    y = h + 14
    o = P(f"M14 {y}H{breit - 14}" + (f"M{breit - 27} {y - 8}L{breit - 13} {y} {breit - 27} {y + 8}" if ende else ""), "none", 3.2)
    beschriftet = [z if isinstance(z, tuple) else (z, de(z, fest or 2)) for z in zahlen]
    werte = {round(z[0], 9) for z in beschriftet}
    for i in range(n + 1):
        x = a + i * schritt
        lang = round(x, 9) in werte
        o += P(f"M{X(x):.1f} {y - (13 if lang else 8)}V{y + (13 if lang else 8)}", "none", 3 if lang else 2.2)
    for w, t in beschriftet:
        assert abs((w - a) / schritt - round((w - a) / schritt)) < 1e-9, (name, w)
        o += text(X(w), y + 39, t, 21)
    for w, t in pfeile:
        o += P(f"M{X(w):.1f} 30V{y - 12}", "none", 4, BLAU) + P(f"M{X(w) - 8:.1f} {y - 22}L{X(w):.1f} {y - 10} {X(w) + 8:.1f} {y - 22}", "none", 4, BLAU)
        o += text(X(w), 22, t, 24, BLAU)
    return speicher(name, breit, y + 52, o, alt)


# ---------- Geodreieck ----------
def messen(name, grad_, alt, u=29):
    "Winkel mit angelegtem Geodreieck. Ein Schenkel liegt auf der langen Kante, der Scheitel bei der 0"
    H = 7.45  # halbe lange Kante in cm
    f = Winkelbild(-H, H, -0.45, H, u=u, rand=8)
    S = (0, 0)
    f.s((-H, 0), (H, 0), (0, H), zu=True, c="#5f8fa8", w=3, fill="#dff1f8")
    for g in range(0, 181, 1):
        r1, r2 = 5.15, 4.55 if g % 10 == 0 else 4.8 if g % 5 == 0 else 4.98
        f.s(strahl_ab(S, g, r1), strahl_ab(S, g, r2), c="#33525f", w=2.6 if g % 10 == 0 else 1.5 if g % 5 == 0 else 0.8)
    f.s(S, strahl_ab(S, 0, H - 0.25), w=5).s(S, strahl_ab(S, grad_, 6.9), w=5)
    for g in range(0, 181, 20):  # Zahlen über dem Schenkel, damit man sie immer lesen kann
        for r_, zahl, farbe, gr in ((3.98, g, INK, 20), (3.22, 180 - g, "#b3341f", 16)):
            x, y = strahl_ab(S, g, r_)
            f.o += text(f.X(x), f.Y(y), str(zahl), gr, farbe, halo="#dff1f8", rot=90 - g)
    f.winkel(S, 0, grad_, r=1.5, c=BLAU, fill="#8ed6f8aa")
    f.o += text(f.X(1.0 * cos(grad_ / 2)), f.Y(1.0 * sin(grad_ / 2)) + 7, "α", 23, BLAU) + kreis(f.X(0), f.Y(0), 6)
    return f.bild(name, alt)


# ---------- Figuren auf Kästchenpapier ----------
def kaestchen(name, figuren, b, h, alt, u=27, texte=()):
    """figuren: [(Ecken, Farbe), ...] in Kästchen, y nach oben. texte: [(x, y, Text, Farbe?), ...]"""
    X = lambda x: 12 + x * u  # noqa: E731
    Y = lambda y: 12 + (h - y) * u  # noqa: E731
    o = P("".join(f"M{X(i)} {Y(0)}V{Y(h)}" for i in range(b + 1)) + "".join(f"M{X(0)} {Y(j)}H{X(b)}" for j in range(h + 1)), "none", 1.3, "#b9cfe0")
    for E, f in figuren:
        o += P("M" + "L".join(f"{X(x):.1f} {Y(y):.1f}" for x, y in E) + "Z", f + "cc", 3.8)
    for t in texte:
        o += text(X(t[0]), Y(t[1]) + 7, t[2], 21, t[3] if len(t) > 3 else INK)
    return speicher(name, 24 + b * u, 24 + h * u, o, alt)


def flaeche(E):
    "Flächeninhalt eines Vielecks aus seinen Ecken"
    return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(E, E[1:] + E[:1]))) / 2


def umfang(E):
    return sum(math.dist(a, b) for a, b in zip(E, E[1:] + E[:1]))


def vieleck(name, E, masse, alt, u=40, rand=34, fill=HELL, extra=None, innen=()):
    """Vieleck mit beschrifteten Seiten, Ecken gegen den Uhrzeigersinn. masse: {Nummer der Seite: Text}, Seite 0 geht von Ecke 0
    zu Ecke 1. innen: Nummern der Seiten, deren Maß innen steht. extra: Funktion, die weiterzeichnet"""
    xs, ys = [p[0] for p in E], [p[1] for p in E]
    platz_ = [0, 0]  # für Maße links und rechts
    for i, t in masse.items():
        g = richtung(E[i], E[(i + 1) % len(E)]) - 90
        if i not in innen and abs(cos(g)) > 0.5:
            x = (E[i][0] + E[(i + 1) % len(E)][0]) / 2 + (breite(t, 20) + 14 - rand) / u * (1 if cos(g) > 0 else -1)
            platz_ = [max(platz_[0], min(xs) - x), max(platz_[1], x - max(xs))]
    f = Winkelbild(min(xs) - platz_[0], max(xs) + platz_[1], min(ys), max(ys), u=u, rand=rand)
    f.s(*E, zu=True, fill=fill, w=3.8)
    for i, t in masse.items():
        p, q = E[i], E[(i + 1) % len(E)]
        m, g = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), richtung(p, q) - 90
        senk = abs(cos(g))  # 1: Text steht neben einer senkrechten Seite
        d = (17 + (breite(t, 20) / 2 - 8) * senk) / u * (-1 if i in innen else 1)
        x, y = strahl_ab(m, g, d)
        f.o += text(f.X(x), f.Y(y) + 7, t, 20, BLAU if "?" in t else INK)
    if extra:
        extra(f)
    return f.bild(name, alt)


# ---------- Netze ----------
def netz_zellen(zellen, u=44, farbe=HELL, x0=12, y0=12, namen=None, farben=None):
    "Quadrate eines Netzes: [(Spalte, Zeile), ...], Zeile 0 oben"
    o = ""
    for i, (s, z) in enumerate(zellen):
        f = (farben or {}).get(i, farbe)
        o += P(f"M{x0 + s * u:.1f} {y0 + z * u:.1f}h{u}v{u}h-{u}z", f, 3)
        if namen and i < len(namen) and namen[i]:
            o += text(x0 + (s + 0.5) * u, y0 + (z + 0.5) * u + 8, str(namen[i]), 24, halo="")
    return o


def netz(name, zellen, alt, namen=None, u=56, farben=None):
    b, h = max(s for s, _ in zellen) + 1, max(z for _, z in zellen) + 1
    return speicher(name, b * u + 24, h * u + 24, netz_zellen(zellen, u, namen=namen, farben=farben), alt)


def falte(zellen):
    """Faltet ein Netz aus Quadraten zu einem Würfel. Zurück kommt zu jeder Zelle ihre Richtung (Normale). Wird es kein Würfel, ist es
    None."""
    zellen = list(map(tuple, zellen))
    if len(zellen) != 6:
        return None
    # Zu jeder Zelle: (rechts, unten, Normale) als Vektoren im Raum
    R = {zellen[0]: ((1, 0, 0), (0, 1, 0), (0, 0, 1))}
    minus = lambda v: tuple(-x for x in v)  # noqa: E731
    offen = [zellen[0]]
    while offen:
        s, z = offen.pop()
        r, t, n = R[(s, z)]
        for (ds, dz), lage in (((1, 0), (minus(n), t, r)), ((-1, 0), (n, t, minus(r))), ((0, 1), (r, minus(n), t)), ((0, -1), (r, n, minus(t)))):
            c = (s + ds, z + dz)
            if c in zellen and c not in R:
                R[c] = lage
                offen.append(c)
    if len(R) != 6:
        return None
    N = [R[c][2] for c in zellen]
    return N if len(set(N)) == 6 else None


def gegenueber(zellen, i):
    "Nummer der Fläche, die im fertigen Würfel der Fläche i gegenüberliegt"
    N = falte(zellen)
    return N.index(tuple(-x for x in N[i]))


# ---------- Körper ----------
def quaderbild(f, x, y, l, h, t, u=1.0, fill=HELL, w=3.4, versteckt=True):
    "Schrägbild eines Quaders in eine Figur, linke untere vordere Ecke (x | y), t: Tiefe in Wirklichkeit"
    k = t * 0.5 * cos(45)
    A_, B_, C, D = (x, y), (x + l, y), (x + l, y + h), (x, y + h)
    v = lambda p: (p[0] + k, p[1] + k)  # noqa: E731
    f.s(A_, B_, v(B_), v(C), v(D), D, zu=True, fill=fill, w=w)
    f.s(D, C, v(C), w=w).s(B_, C, w=w)
    if versteckt:
        f.s(A_, v(A_), v(D), w=2, e=STRICH).s(v(A_), v(B_), w=2, e=STRICH)
    return f


def prisma(name, E, t, masse, alt, u=38, extra=None):
    """Schrägbild eines Körpers, vorne das Vieleck E aus waagrechten und senkrechten Kanten (gegen den Uhrzeigersinn), t: Tiefe.
    masse: [(x, y, Text)] in cm"""
    k = t * 0.5 * cos(45)
    xs = [p[0] for p in E] + [m[0] + d * breite(m[2], 20) / 2 / u for m in masse for d in (-1, 1)]
    ys = [p[1] for p in E] + [m[1] for m in masse]
    f = Winkelbild(min(xs) - 0.2, max(max(xs), max(p[0] for p in E) + k) + 0.2, min(ys) - 0.1, max(ys) + k, u=u, rand=18)
    v = lambda p: (p[0] + k, p[1] + k)  # noqa: E731
    for p, q in zip(E, E[1:] + E[:1]):
        if q[0] < p[0]:  # Kante oben
            f.s(p, q, v(q), v(p), zu=True, fill="#eaf5fa", w=3.4)
        elif q[1] > p[1]:  # Kante rechts
            f.s(p, q, v(q), v(p), zu=True, fill="#8fc4dc", w=3.4)
    f.s(*E, zu=True, fill=HELL, w=3.8)
    for x, y, s in masse:
        f.o += text(f.X(x), f.Y(y) + 7, s, 20)
    if extra:
        extra(f)
    return f.bild(name, alt)


def bauten(name, hoehen, alt, u=40, farbe=("#eaf5fa", "#a9d6ea", "#6fb2d0")):
    """Gebäude aus Würfeln. hoehen: Zeilen von hinten nach vorne, jede Zahl ist die Höhe eines Turms. Zu sehen sind vorne, oben und
    rechts."""
    k = 0.42
    zeilen, spalten = len(hoehen), len(hoehen[0])
    hoch = max(h + (zeilen - 1 - z) * k for z, Z in enumerate(hoehen) for h in Z)
    X = lambda x, t: 14 + (x + t * k) * u  # noqa: E731  t: wie viele Reihen nach hinten
    Y = lambda y, t: 14 + (hoch + k - y - t * k) * u  # noqa: E731
    q = lambda f, *p: P("M" + "L".join(f"{X(x, t):.1f} {Y(y, t):.1f}" for x, y, t in p) + "Z", f, 2.6)  # noqa: E731
    o = ""
    for z, Z in enumerate(hoehen):
        t = zeilen - 1 - z
        for s, h in enumerate(Z):
            for y in range(h):
                o += q(farbe[2], (s + 1, y, t), (s + 1, y + 1, t), (s + 1, y + 1, t + 1), (s + 1, y, t + 1))
                o += q(farbe[1], (s, y, t), (s + 1, y, t), (s + 1, y + 1, t), (s, y + 1, t))
                o += q(farbe[0], (s, y + 1, t), (s + 1, y + 1, t), (s + 1, y + 1, t + 1), (s, y + 1, t + 1))
    return speicher(name, 28 + (spalten + zeilen * k) * u, 28 + (hoch + k) * u, o, alt)


def sechs_koerper(name, alt):
    "Würfel, Zylinder, Pyramide, Kugel, Quader und Kegel mit den Buchstaben A bis F"
    o = ""

    def el(x, y, rx, ry, f="none", teil=None, c=INK, e=""):
        if teil is None:
            return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}" stroke="{c}" stroke-width="3"/>'
        return P(f"M{x - rx} {y}A{rx} {ry} 0 0 {teil} {x + rx} {y}", "none", 3 if not e else 2, c, e)

    def wuerfel(x, y, b, h, t):
        d = t * 0.38
        return P(f"M{x} {y}h{b}l{d} {-d}v{-h}h{-b}l{-d} {d}z", HELL, 3) + P(f"M{x} {y - h}h{b}l{d} {-d}M{x + b} {y}v{-h}", "none", 3) + P(f"M{x} {y}l{d} {-d}h{b}M{x + d} {y - d}v{-h}", "none", 1.8, INK, STRICH)

    o += wuerfel(30, 118, 62, 62, 62)
    o += P("M184 50V112A34 11 0 0 0 252 112V50Z", GELBL, 3) + el(218, 50, 34, 11, "#fffbe3") + el(218, 112, 34, 11, teil=1, e=STRICH)
    o += P("M330 118H400L424 96 370 34Z", ROSA, 3) + P("M370 34L400 118M370 34L330 118", "none", 3) + P("M330 118L354 96H424M354 96L370 34", "none", 1.8, INK, STRICH)
    o += f'<circle cx="70" cy="214" r="39" fill="{GRUENL}" stroke="{INK}" stroke-width="3"/>' + el(70, 214, 39, 11, teil=0) + el(70, 214, 39, 11, teil=1, e=STRICH)
    o += wuerfel(168, 250, 88, 42, 56)
    o += P("M338 244A38 12 0 0 0 414 244L376 166Z", "#e3d3f5", 3) + el(376, 244, 38, 12, teil=1, e=STRICH)
    for (x, y), n in zip(((14, 30), (164, 30), (314, 30), (14, 176), (150, 176), (314, 176)), "ABCDEF"):
        o += P(f"M{x - 2} {y - 20}h30v30h-30z", INK, 0) + text(x + 13, y + 3, n, 20, "#fff", halo="")
    return speicher(name, 446, 272, o, alt)


# ---------- Uhr ----------
def uhr(name, h, m, alt, winkel=False, r=104):
    "Uhr mit Zeigern. winkel: der kleinere Winkel zwischen den Zeigern ist blau"
    M = r + 10
    q = lambda g, R: (M + R * sin(g), M - R * cos(g))  # noqa: E731
    o = kreis(M, M, r, "#fff", 4.5, INK)
    gm, gh = m * 6, (h % 12) * 30 + m / 2
    if winkel:
        a, b = sorted((gm, gh))
        if b - a > 180:
            a, b = b, a + 360
        (x1, y1), (x2, y2) = q(a, 44), q(b, 44)
        o += P(f"M{M} {M}L{x1:.1f} {y1:.1f}A44 44 0 0 1 {x2:.1f} {y2:.1f}Z", "#8ed6f8cc", 2.5, BLAU)
    for i in range(60):
        (x1, y1), (x2, y2) = q(i * 6, r - 5), q(i * 6, r - (13 if i % 5 == 0 else 9))
        o += P(f"M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}", "none", 3 if i % 5 == 0 else 1.3)
    for i in range(1, 13):
        x, y = q(i * 30, r - 27)
        o += text(x, y + 7, str(i), 20, halo="")
    for g, l, w in ((gh, 44, 8), (gm, 64, 5)):
        x, y = q(g, l)
        o += P(f"M{M} {M}L{x:.1f} {y:.1f}", "none", w)
    return speicher(name, 2 * M, 2 * M, o + kreis(M, M, 7), alt)


# ---------- Diagramme ----------
def balken(name, werte, namen, schritt, alt, bis=None, farbe="#3c8dc4", links=120, b=460, einheit=""):
    "Balkendiagramm, die Balken liegen waagrecht"
    bis = bis or max(werte)
    z = 40
    h = len(werte) * z + 14
    X = lambda x: links + x * (b - links - 24) / bis  # noqa: E731
    o = "".join(P(f"M{X(x):.1f} 8V{h}", "none", 1.4, "#c7d9ea") + text(X(x), h + 22, de(x), 18) for x in range(0, bis + 1, schritt))
    for i, (w, n) in enumerate(zip(werte, namen)):
        y = 14 + i * z
        if w:
            o += P(f"M{links} {y}H{X(w):.1f}V{y + z - 14}H{links}Z", farbe[i] if isinstance(farbe, (list, tuple)) else farbe, 2.6)
        o += text(links - 9, y + 19, n, 18, anchor=1)
    o += P(f"M{links} 6V{h}H{b - 10}", "none", 3)
    if einheit:
        o += text(b - 10, h + 42, einheit, 17, anchor=1)
    return speicher(name, b, h + (52 if einheit else 34), o, alt)


# ---------- Geraden und Winkel ----------
def kreuz(name, grad_, namen, alt):
    "Zwei Geraden schneiden sich. namen: Winkel rechts, oben, links, unten; None lässt ihn weg"
    f = Winkelbild(-3.6, 3.6, -2.4, 2.4, u=52, rand=16)
    O = (0, 0)  # noqa: E741
    ri = (0, grad_, 180, 180 + grad_, 360)
    for i, n in enumerate(namen):
        if n:
            f.w(O, ri[i], ri[i + 1], n, neu=not n[0].isdigit(), r=1.25, mass=(ri[i + 1] - ri[i]))
    f.s((-3.6, 0), (3.6, 0)).s(strahl_ab(O, grad_, 2.9), strahl_ab(O, grad_ + 180, 2.9))
    return f.bild(name, alt)


def drei_geraden(name, richtungen, felder, alt, l=3.3):
    """Drei Geraden durch einen Punkt. richtungen: drei Winkel zur Waagrechten, aufsteigend, unter 180. felder: {Nummer: Name}, Feld 0 liegt
    zwischen der ersten und der zweiten Richtung, dann gegen den Uhrzeigersinn bis 5. Ohne Name ist es ein rechter Winkel."""
    f = Winkelbild(-l, l, -2.5, 2.5, u=54, rand=14)
    O = (0, 0)  # noqa: E741
    ri = [*richtungen, *(g + 180 for g in richtungen), richtungen[0] + 360]
    for i, n in felder.items():
        f.w(O, ri[i], ri[i + 1], n, neu=bool(n) and not n[0].isdigit(), r=1.35, mass=ri[i + 1] - ri[i])
    for g in richtungen:
        k = min(l, 2.5 / max(abs(sin(g)), 1e-9))
        f.s(strahl_ab(O, g, k), strahl_ab(O, g + 180, k))
    return f.bild(name, alt)


def gitterbild(name, b, h, male, alt, u=34):
    "Kästchenpapier b mal h, darauf zeichnet male(X, Y)"
    X = lambda x: round(10 + x * u, 1)  # noqa: E731
    Y = lambda y: round(10 + (h - y) * u, 1)  # noqa: E731
    o = P("".join(f"M{X(i)} {Y(0)}V{Y(h)}" for i in range(b + 1)) + "".join(f"M{X(0)} {Y(j)}H{X(b)}" for j in range(h + 1)), "none", 1.3, "#b9cfe0")
    return speicher(name, 20 + b * u, 20 + h * u, o + male(X, Y), alt)


def linie(X, Y, p, q, c=INK, w=3.8):
    return P(f"M{X(p[0])} {Y(p[1])}L{X(q[0])} {Y(q[1])}", "none", w, c)


def quadernetz(name, l, b, h, alt, u=30, ohne=(), masse=(), karton="", farbe=HELL, namen=None):
    """Netz eines Quaders, der Boden (l mal b) liegt in der Mitte. Flächen: 0 links, 1 Boden, 2 rechts, 3 Deckel, 4 hinten, 5 vorne.
    ohne: Flächen, die fehlen. masse: [(x, y, Text)] in cm. karton: Farbe für das Rechteck, aus dem das Netz geschnitten wird"""
    F = [(0, h, h, b), (h, h, l, b), (h + l, h, h, b), (2 * h + l, h, l, b), (h, h + b, l, h), (h, 0, l, h)]
    B_, H = 2 * (l + h), 2 * h + b
    X = lambda x: 34 + x * u  # noqa: E731
    Y = lambda y: 30 + (H - y) * u  # noqa: E731
    o = P(f"M{X(0):.1f} {Y(0):.1f}H{X(B_):.1f}V{Y(H):.1f}H{X(0):.1f}Z", karton, 3) if karton else ""
    for i, (x, y, w, t) in enumerate(F):
        if i not in ohne:
            o += P(f"M{X(x):.1f} {Y(y):.1f}H{X(x + w):.1f}V{Y(y + t):.1f}H{X(x):.1f}Z", farbe, 3.2)
            if namen:
                o += text(X(x + w / 2), Y(y + t / 2) + 8, namen[i], 23, halo="")
    for x, y, t in masse:
        o += text(X(x), Y(y) + 7, t, 20, BLAU if "?" in t or t == "h" else INK)
    return speicher(name, 68 + B_ * u, 60 + H * u, o, alt)


def netztafeln(name, netze, alt, u=33):
    "Vier Netze aus Quadraten, A bis D"
    L = []
    for zellen in netze:
        b, h = max(s for s, _ in zellen) + 1, max(z for _, z in zellen) + 1
        L.append(netz_zellen(zellen, u, x0=18 + (232 - b * u) / 2, y0=20 + (160 - h * u) / 2))
    return tafeln(name, L, alt)

"""Helfer für die Übungen zu „0: Grundwissen“, dazu gemeinsam.py: Jahrgangsstufentest in Klasse 6 und 8 (j6-1.py bis
j6-9.py, j8-1.py bis j8-9.py), Grundwissentest in Klasse 7 und 9 (g7-1.py bis g7-9.py, g9-1.py bis g9-9.py).
Mehr Zeichnungen für Klasse 6 und 7 stehen in grund.py.

Kurzschreibweisen in allen Texten:
3^4, x^{12}, 10^{−3}   Potenzen
{3/4}                  Bruch
{3|7}                  Vektor
{AB}                   Pfeil von A nach B
{8 1; −2 6}            Determinante
$3^4 · 3^2$            Rechnung, groß in einer eigenen Zeile
In Auswahlantworten geht nur die Potenz.

Hinter den Tipps einer Frage darf ein fünfter Eintrag stehen, die Probe: der in Python ausgerechnete Wert. Passt er
nicht zur Lösung, bricht das Programm ab. Bei Termen ist es eine Funktion, bei Auswahlfragen eine wahre Aussage.
"""
import re

import gemeinsam
from gemeinsam import *  # noqa: F401,F403
from gemeinsam import Vk, Vp, B

# Kurze Namen wie A, B, C oder ja, nein bleiben in ihrer Reihenfolge, alles andere wird gemischt
_misch = gemeinsam.misch
gemeinsam.misch = lambda f, a: a if isinstance(a, list) and all(re.fullmatch(r"\*?([A-Za-z][₁-₉]?|ja|nein)", x) for x in a) else _misch(f, a)

OHNE = "Papier und Stift. Kein Taschenrechner!"
MIT = "Papier, Bleistift, Geodreieck und Zirkel. Kein Taschenrechner!"
ohne_probe = []


def _klammer(m):
    x = m[1]
    if re.fullmatch("[A-Z]{2}", x):
        return Vp(x)
    for zeichen, mach in (("/", B), ("|", Vk)):
        if x.count(zeichen) == 1:
            teile = [t.strip() for t in x.split(zeichen)]
            ohne = [re.sub(r"^\(([^()]*)\)$", r"\1", t) for t in teile]  # {3/(x + 1)}: im Bruch ohne Klammern, nur vorgelesen mit
            return mach(*ohne).replace(f'"{" durch ".join(ohne)}"', f'"{" durch ".join(teile)}"')
    if x.count(";") == 1 and re.fullmatch(r"\S+ \S+; ?\S+ \S+", x):
        return '<span class="det">' + "".join(f"<i>{t}</i>" for t in re.split(r";? ", x)) + "</span>"
    return m[0].replace(" ", "\u00a0")


def kurz(s):
    "Kurzschreibweisen in HTML übersetzen"
    s = re.sub(r"(?<=[\[\]])(\S+;) (\S+)(?=[\[\]])", "\\1\u00a0\\2", s)  # Intervalle nicht trennen
    s = re.sub(r"\^\{([^{}]*)\}", r"<sup>\1</sup>", s)
    s = re.sub(r"\^(−?[0-9a-z☐]+)", r"<sup>\1</sup>", s)
    s = re.sub(r"\(([^()]*\{[^{}/|]+/[^{}/|]+\}[^()]*)\)", "\x01\\1\x02", s)  # große Klammern um einen Bruch
    s = re.sub(r"\{([^{}]+)\}", _klammer, s)
    s = s.replace("\x01", '<span class="j-kl">(</span>').replace("\x02", '<span class="j-kl">)</span>')
    s = re.sub(r" ?\$([^$]+)\$", r'<span class="j-rechnung">\1</span>', s)
    assert "^" not in s, s
    assert not re.search(r"(?<![\w<=\"/.])-\d", re.sub(r"<[^>]*>", "", s)), ("Minus mit Bindestrich", s)
    return s


def wahl_kurz(s):
    s = re.sub(r"\^\{([^{}]*)\}", r"^(\1)", s)
    assert not re.search(r"<[\w/]|[^0-9a-z)]\^", s), ("geht in der Auswahl nicht", s)
    return s


def _zahl(s):
    s = s.replace(",", ".")
    if "/" in s:
        z, n = s.split("/")
        return float(z) / float(n)
    return float(s)


def _term(s):
    "Term aus einer Lösung als Funktion, zum Beispiel -0,5x²+3"
    s = s.replace(",", ".").replace("²", "**2").replace("³", "**3").replace("^", "**")
    s = re.sub(r"(?<=[0-9a-z)])(?=[a-z(])", "*", s)
    return lambda **v: eval(s, {}, v)  # noqa: S307  nur eigene Lösungen


def probe(frage, a, wert):
    "Passt der ausgerechnete Wert zur Lösung?"
    ok = False
    if isinstance(a, list):
        ok = wert is True
    elif a.startswith("§term:"):
        namen = wert.__code__.co_varnames[: wert.__code__.co_argcount]
        t = _term(a[6:])
        werte = [dict(zip(namen, w)) for w in ((1.7, 2.3), (-2.9, 0.7), (4, -3))]
        ok = all(abs(t(**v) - wert(**v)) < 1e-9 for v in werte)
    elif a.startswith("§("):
        x, y = a[2:].split("|")[:2]
        ok = abs(_zahl(x) - wert[0]) < 1e-9 and abs(_zahl(y.rstrip(")")) - wert[1]) < 1e-9
    else:
        teile = sorted(_zahl(x) for x in a[1:].split("|")[0].split(";"))
        soll = sorted(wert) if isinstance(wert, (tuple, list, set)) else [wert]
        ok = len(teile) == len(soll) and all(abs(x - y) < 1e-9 for x, y in zip(teile, soll))
    assert ok, ("Probe falsch", frage, a, wert)


def _frage(f):
    frage, a, weg, tipps, *rest = f
    assert tipps and len(f) <= 5, frage
    if rest:
        probe(frage, a, rest[0])
    else:
        ohne_probe.append(frage)
    if isinstance(a, list):
        assert sum(x[0] == "*" for x in a) == 1, frage
        a = [wahl_kurz(x) for x in a]
    m = re.fullmatch(r"§≈?(-?[\d,]+)(\|.*)?", a) if isinstance(a, str) else None
    if m:  # die Zahl muss im Lösungsweg stehen
        glatt = re.sub(r"[\u202f\u00a0]|(?<=\d) (?=\d{3}(?!\d))", "", weg).replace("−", "-")
        assert m[1] in glatt, ("Lösung fehlt im Weg", frage, m[1], weg)
    return [kurz(frage), a, kurz(weg), [kurz(t) for t in tipps]]


def T(info, fragen, bild="", titel=""):
    return gemeinsam.T(kurz(info), [_frage(f) for f in fragen], bild, titel)


def A(titel, minuten, info="", fragen=(), bild="", schritte=None):
    titel = titel.replace("Parallelogramm", "Parallelo\u00adgramm")  # Chrome trennt sonst Parallel-ogramm
    if schritte:
        return dict(titel=titel, min=minuten, schritte=schritte)
    return dict(titel=titel, min=minuten, **T(info, fragen, bild))


def S(art, titel, info, hilfe, **k):
    "Ein Schritt zum Zuordnen oder Ausfüllen: ordnen, paare, tabelle, luecke"
    for _, rechts in k.get("paare", ()):
        assert not re.search(r"[\^{]", rechts), ("Zur Auswahl steht nur einfacher Text", rechts)
    k = {n: _tief(v) for n, v in k.items()}
    return dict(art=art, titel=titel, info=kurz(info), **k, hilfe=[kurz(h) for h in hilfe])


def _tief(v):
    return [_tief(x) for x in v] if isinstance(v, (list, tuple)) else kurz(v) if isinstance(v, str) and "[[" not in v else v


def kachel(nummer_name, **k):
    "nummer_name: zum Beispiel jst-6/1-rechnen. Ohne Ordner ist es Klasse 8."
    k["wissen"]["text"] = [kurz(t) for t in k["wissen"]["text"]]
    gemeinsam.kachel(nummer_name if "/" in nummer_name else "jst-8/" + nummer_name, **k)
    n = sum(len(s.get("aufgaben", ())) for r in k["reihen"] for s in r.get("schritte", [r]))
    print(f"   {n} Fragen, davon {len(ohne_probe)} ohne Probe:")
    for f in ohne_probe:
        print("     ", re.sub(r"<[^>]*>", "", f)[:110])


def wertetafel(name, x, t, alt, kopf=("x", "T(x)")):
    "Wertetabelle als Bild"
    b, h, l = 56, 58, 76
    o = ""
    for i, (zeile, farbe) in enumerate(((x, "#d3e9f1"), (t, "#fff"))):
        y = 14 + i * h
        o += P(f"M14 {y}h{l}v{h}h-{l}z", "#d3e9f1" if i == 0 else "#eef6f9", 2.6) + text(14 + l / 2, y + 37, kopf[i], 24, halo="")
        for n, w in enumerate(zeile):
            X = 14 + l + n * b
            o += P(f"M{X} {y}h{b}v{h}h-{b}z", farbe, 2.6) + text(X + b / 2, y + 37, str(w).replace("-", "−").replace(".", ","), 24, halo="")
    return speicher(name, 28 + l + b * len(x), 28 + 2 * h, o, alt)


def strahl(name, a, b, grenze, rechts, dabei, alt):
    "Zahlenstrahl von a bis b, ab der Grenze nach rechts oder links rot. dabei: gehört die Grenze dazu?"
    u = 372 / (b - a)
    X = lambda x: 34 + (x - a) * u  # noqa: E731
    o = P(f"M14 60H424M412 52L426 60 412 68", "none", 3.2)
    o += "".join(P(f"M{X(i):.1f} 51V69", "none", 2.6) + text(X(i), 108, de(i), 31) for i in range(a, b + 1))
    ende = 424 if rechts else 14
    o += P(f"M{X(grenze):.1f} 60H{ende}", "none", 9, ROT) + kreis(X(grenze), 60, 10.5, ROT if dabei else "#fff", 4.5, ROT)
    return speicher(name, 440, 132, o, alt)


# ---------- Winkel ----------
def richtung(p, q):
    "Richtung von p nach q in Grad"
    return math.degrees(math.atan2(q[1] - p[1], q[0] - p[0])) % 360


def strahl_ab(p, g, l):
    "Punkt in der Richtung g, l entfernt von p"
    return (p[0] + l * cos(g), p[1] + l * sin(g))


def schnitt(p, a, q, b):
    "Schnittpunkt zweier Geraden: durch p in Richtung a und durch q in Richtung b"
    (x1, y1), (x2, y2) = p, q
    d = cos(a) * sin(b) - sin(a) * cos(b)
    t = ((x2 - x1) * sin(b) - (y2 - y1) * cos(b)) / d
    return (x1 + t * cos(a), y1 + t * sin(a))


class Winkelbild(Figur):
    """Figur mit Winkeln. Steht im Namen eine Gradzahl, wird geprüft, ob der gezeichnete Winkel stimmt."""

    def w(f, S, P_, Q_, name="", neu=False, r=1.1, nr=None, size=24, mass=None):
        "Winkel mit dem Scheitel S zwischen den Richtungen zu P_ und Q_. neu: gesuchter Winkel, blau"
        a, b = (x if isinstance(x, (int, float)) else richtung(S, x) for x in (P_, Q_))
        if (b - a) % 360 > 180:
            a, b = b, a
        g = (b - a) % 360
        m = re.fullmatch(r"(\d+)°", name)
        soll = mass if mass is not None else int(m[1]) if m else None
        assert soll is None or abs(g - soll) < 0.3, (name, g)
        farbe, fuell = (BLAU, "#8ed6f8cc") if neu else (ORANGE, "#ffd21faa")
        if abs(g - 90) < 0.01 and not name:
            return f.recht(S, a, r=0.5)
        if name:
            nr = nr or f.platz(a, g, name, size, r * 0.58)
            r = max(r, nr + 0.42)
        f.winkel(S, a, b, r=r, c=farbe, fill=fuell)
        if name:
            x, y = strahl_ab(S, a + g / 2, nr)
            f.o += text(f.X(x), f.Y(y) + size * 0.34, name, size, BLAU if neu else INK)
        return f

    def p(f, x, y, name="", dx=0, dy=0, c=INK, r=5.5):
        f.o += kreis(f.X(x), f.Y(y), r, c) + (text(f.X(x) + dx, f.Y(y) + dy, name, 23, c) if name else "")
        return f

    def kreis(f, M, r, c=BLAU, w=4, fill="none"):
        f.o += f'<circle cx="{f.X(M[0])}" cy="{f.Y(M[1])}" r="{r * f.u:.1f}" fill="{fill}" stroke="{c}" stroke-width="{w}"/>'
        return f

    def platz(f, a, g, name, size, d):
        "Wie weit muss die Schrift vom Scheitel weg sein, damit sie zwischen die Schenkel passt?"
        hw, hh = breite(name, size) / 2 / f.u + 0.05, size * 0.36 / f.u + 0.05
        while d < 2.4:
            x, y = strahl_ab((0, 0), a + g / 2, d)
            if all((math.degrees(math.atan2(y + j, x + i)) - a) % 360 < g for i in (-hw, hw) for j in (-hh, hh)):
                break
            d += 0.02
        return d

    def g(f, p, q, name="", vor=0.5, dx=0, dy=0, c=INK):
        "Gerade durch p und q, auf beiden Seiten um vor länger, mit Namen am Ende"
        a = richtung(p, q)
        e1, e2 = strahl_ab(p, a + 180, vor), strahl_ab(q, a, vor)
        f.s(e1, e2, c=c)
        if name:
            f.t(*e2, name, 24, c, dx=dx, dy=dy)
        return f


def dreieck(alpha, beta, c=6):
    "Ecken eines Dreiecks aus zwei Winkeln und der Grundseite c"
    return (0, 0), (c, 0), schnitt((0, 0), alpha, (c, 0), 180 - beta)


# ---------- Koordinatensystem ----------
class Gitter(Koord):
    """Koordinatensystem mit größeren Zahlen, auch am Handy lesbar. ohne: Zahlen auf der x-Achse, die wegbleiben.
    vorn=True: Die Zahlen liegen über den Geraden, wenn eine Gerade genau durch sie hindurchgeht."""

    def __init__(k, x0, x1, y0, y1, u=40, ohne=(), ohne_y=(), namen=("x", "y"), vorn=False):
        k.x0, k.x1, k.y0, k.y1, k.u = x0, x1, y0, y1, u
        k.l, unten = 17 if x0 < 0 else 42, 17 if y0 < 0 else 38  # Platz für die Zahlen an den Achsen
        k.b, k.h, k.v = (x1 - x0) * u + 17 + k.l, (y1 - y0) * u + 17 + unten, ""
        X, Y = k.X, k.Y
        o = P("".join(f"M{X(i)} {Y(y0)}V{Y(y1)}" for i in range(x0, x1 + 1)) + "".join(f"M{X(x0)} {Y(j)}H{X(x1)}" for j in range(y0, y1 + 1)), "none", 1.4, "#c7d9ea")
        o += P(f"M{X(x0) - 6} {Y(0)}H{X(x1) + 11}M{X(x1) + 1} {Y(0) - 7}L{X(x1) + 12} {Y(0)} {X(x1) + 1} {Y(0) + 7}M{X(0)} {Y(y0) + 6}V{Y(y1) - 11}M{X(0) - 7} {Y(y1) - 1}L{X(0)} {Y(y1) - 12} {X(0) + 7} {Y(y1) - 1}", "none", 2.8)
        k.z = ""
        for i in range(x0, x1):
            if i and i not in ohne:
                o += P(f"M{X(i)} {Y(0) - 5}V{Y(0) + 5}", "none", 2.2)
                t = text(X(i), Y(0) + 24, de(i), 17.5)
                o, k.z = (o, k.z + t) if vorn else (o + t, "")
        for i in range(y0, y1):
            if i and i not in ohne_y:
                o += P(f"M{X(0) - 5} {Y(i)}H{X(0) + 5}", "none", 2.2)
                t = text(X(0) - 10, Y(i) + 6, de(i), 17.5, anchor=1)
                o, k.z = (o, k.z + t) if vorn else (o + t, "")
        k.o = o + text(X(x1) + 10, Y(0) - 13, namen[0], 20, anchor=1) + text(X(0) + 11, Y(y1) + 2, namen[1], 20, anchor=0)

    def bild(k, name, alt=""):
        return speicher(name, k.b, k.h, k.o + k.v + k.z, alt)

    def X(k, x):
        return round(k.l + (x - k.x0) * k.u, 1)

    def Y(k, y):
        return round(17 + (k.y1 - y) * k.u, 1)

    def p(k, x, y, name="", dx=0, dy=-12, c=INK, r=5.5):
        k.v += kreis(k.X(x), k.Y(y), r, c) + (text(k.X(x) + dx, k.Y(y) + dy, name, 22, c) if name else "")
        return k

    def pf(k, p, q, name="", c=BLAU, dx=0, dy=0, w=4.5):
        "Pfeil von p nach q mit Namen neben der Mitte"
        pfeil(k, p, q, c, w)
        if name:
            k.v += text((k.X(p[0]) + k.X(q[0])) / 2 + dx, (k.Y(p[1]) + k.Y(q[1])) / 2 + dy, name, 23, c)
        return k

    def kreis(k, M, r, c=BLAU):
        k.v += f'<circle cx="{k.X(M[0])}" cy="{k.Y(M[1])}" r="{r * k.u}" fill="none" stroke="{c}" stroke-width="4"/>'
        return k


def tafeln(name, B_, alt, b=250, h=160, ab=20):
    """Vier Zeichnungen A, B, C, D in einem Bild. B_: Inhalt, gezeichnet mit dem Nullpunkt links oben. Zu sehen ist der
    Streifen von y = ab bis ab + h."""
    o = ""
    for i, t in enumerate(B_):
        x, y = 12 + (i % 2) * (b + 12), 12 + (i // 2) * (h + 12)
        o += f'<g transform="translate({x} {y})"><clipPath id="r{i}"><path d="M0 0H{b}V{h}H0Z"/></clipPath><g clip-path="url(#r{i})"><g transform="translate(0 {-ab})">{t}</g></g>'
        o += P(f"M0 0H{b}V{h}H0Z", "none", 2.6, "#7b868b") + P("M0 0H36V36H0Z", INK, 0) + text(18, 26, "ABCD"[i], 22, "#fff", halo="") + "</g>"
    return speicher(name, 2 * b + 36, 2 * h + 36, o, alt)


# ---------- Diagramme ----------
def saeulen(name, werte, namen, schritt, alt, bis=None, ab=0, einheit="", farbe="#3c8dc4", zahlen=False, b=440, h=330):
    "Säulendiagramm. ab: Zahl, bei der die Achse beginnt"
    bis = bis or max(werte)
    l, r, o_, u = 62, 12, 34 if einheit else 20, 46
    Y = lambda y: h - u - (y - ab) * (h - u - o_) / (bis - ab)  # noqa: E731
    o = "".join(P(f"M{l} {Y(y):.1f}H{b - r}", "none", 1.4, "#c7d9ea") + text(l - 9, Y(y) + 6, de(y), 18, anchor=1) for y in range(ab, bis + 1, schritt))
    d = (b - l - r) / len(werte)
    for i, (w, n) in enumerate(zip(werte, namen)):
        x = l + d * (i + 0.5)
        f = farbe[i] if isinstance(farbe, (list, tuple)) else farbe
        o += P(f"M{x - d * 0.31:.1f} {Y(ab):.1f}V{Y(w):.1f}H{x + d * 0.31:.1f}V{Y(ab):.1f}Z", f, 2.6) + text(x, h - u + 27, n, 19)
        if zahlen:
            o += text(x, Y(w) - 9, de(w), 19)
    o += P(f"M{l} {o_ - 14}V{h - u}H{b - r}", "none", 3)
    if einheit:
        o += text(l + 8, 20, einheit, 18, anchor=0)
    return speicher(name, b, h, o, alt)


def kreisteile(name, anteile, namen, farben, alt, r=150, drehung=90):
    "Kreisdiagramm. anteile in Prozent, der erste beginnt oben und geht im Uhrzeigersinn"
    assert abs(sum(anteile) - 100) < 1e-9
    M = r + 14
    o, a = "", drehung
    texte = ""
    for p, n, f in zip(anteile, namen, farben):
        g = p * 3.6
        q = lambda w, R=r: (M + R * cos(w), M - R * sin(w))  # noqa: E731
        (x1, y1), (x2, y2) = q(a), q(a - g)
        o += P(f"M{M} {M}L{x1:.1f} {y1:.1f}A{r} {r} 0 {int(g > 180)} 1 {x2:.1f} {y2:.1f}Z", f, 3)
        x, y = q(a - g / 2, r * (0.62 if p > 12 else 0.76))
        zeilen = n.split("/")
        for i, z in enumerate(zeilen):
            texte += text(x, y + 7 + (i - (len(zeilen) - 1) / 2) * 24, z, 20)
        a -= g
    return speicher(name, 2 * M, 2 * M, o + texte, alt)


def streifen(name, teile, oben, unten, alt, b=460):
    """Prozentstreifen. teile: [(Prozent, Farbe), ...], oben und unten: [(Prozent, Text), ...] an der Stelle des Streifens"""
    ganz = sum(p for p, _ in teile)
    X = lambda p: 20 + p * (b - 110) / ganz  # noqa: E731
    o, x = "", 0
    for p, f in teile:
        o += P(f"M{X(x):.1f} 66H{X(x + p):.1f}V122H{X(x):.1f}Z", f, 3)
        x += p
    for liste, y1, y2, yt in ((oben, 52, 66, 41), (unten, 122, 136, 162)):
        for i, (p, t) in enumerate(liste):
            # Zwei Beschriftungen nah beieinander: die linke endet am Strich, die rechte beginnt dort
            nah = lambda j: 0 <= j < len(liste) and abs(X(liste[j][0]) - X(p)) < 92  # noqa: E731,B023
            anker = 1 if nah(i + 1) else 0 if nah(i - 1) else 0.5
            o += P(f"M{X(p):.1f} {y1}V{y2}", "none", 2.8) + text(X(p) + (5 if anker == 1 else -5 if anker == 0 else 0), yt, t, 24 if t != "?" else 28, BLAU if t == "?" else INK, anchor=anker)
    return speicher(name, b, 180, o, alt)

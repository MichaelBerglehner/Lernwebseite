"""Helfer für das Prüfungstraining in Mathematik: Rechnen, Zeichnen, Schreiben.

Jede Kachel hat ein eigenes Programm (m1-1.py bis m1-7.py und m2-1.py bis m2-7.py). Es zeichnet die Bilder und
schreibt eine Datei in inhalte/pruefungen/mathe-1 oder mathe-2-3. Die Übungen zu „0: Grundwissen“ (j6-, g7-, j8- und
g9-….py) nutzen denselben Baukasten, ihre eigenen Helfer stehen in jst.py und grund.py.
"""
import json
import math
import os
from decimal import ROUND_HALF_UP, Decimal
import re
import sys
import zlib

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ort import *  # noqa: E402,F403
from zeichnen_mathe import *  # noqa: E402,F403

# ---------- Rechnen in Grad ----------
rad, grad, pi, W = math.radians, math.degrees, math.pi, math.sqrt
sin, cos, tan = (lambda f: (lambda g: f(rad(g))))(math.sin), (lambda g: math.cos(rad(g))), (lambda g: math.tan(rad(g)))
asin, acos, atan = (lambda x: grad(math.asin(x))), (lambda x: grad(math.acos(x))), (lambda x: grad(math.atan(x)))
log = lambda b, x: math.log(x) / math.log(b)  # noqa: E731


def gl(a, b, t=1e-9):
    "Probe: Beide Werte müssen gleich sein"
    assert abs(a - b) < t, (a, b)
    return True


# ---------- Schreibweisen ----------
N = "<sub>n</sub>"
U = lambda s: f'<span class="ueber">{s}</span>'  # noqa: E731  Länge einer Strecke
Vp = lambda s: f'<span class="vpf">{s}</span>'  # noqa: E731  Vektorpfeil
Vk = lambda a, b: f'<span class="vek"><i>{a}</i><i>{b}</i></span>'  # noqa: E731  Vektor mit Koordinaten


def rund(x, n=2):
    "Kaufmännisch runden: 5,625 wird 5,63"
    return float(Decimal(repr(round(x, 9))).quantize(Decimal(1).scaleb(-n), ROUND_HALF_UP))


g2 = lambda x: de(rund(x), 2, True)  # noqa: E731  auf zwei Stellen gerundet
g4 = lambda x: de(rund(x, 4), 4)  # noqa: E731


def ca(x, e=""):
    "Lösung, die gerundet wird"
    return f"§≈{rund(x):.2f}".replace(".", ",") + (f"|{e}" if e else "")


def ca2(*x, e=""):
    "Mehrere gerundete Lösungen"
    return "§≈" + ";".join(f"{rund(v):.2f}" for v in x).replace(".", ",") + (f"|{e}" if e else "")


PF = "Formelsammlung, Papier und Stift. Kein Taschenrechner!"
TR = "Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift"

# ---------- Eine Aufgabe ----------


def A(titel, minuten, info, fragen, bild="", schritte=None):
    """Eine Aufgabe der Auswahl. fragen: [Frage, Lösung, Lösungsweg, Tipps]. bild: Rückgabe einer Zeichnung.
    schritte statt fragen: mehrere Teile, jeder mit T(...) oder ein dict mit eigener art."""
    return dict(titel=titel, min=minuten, **({"schritte": schritte} if schritte else T(info, fragen, bild)))


def misch(frage, a):
    "In den Programmen steht die richtige Antwort oft zuerst. Hier bekommt sie eine andere Stelle, für jede Frage fest."
    if not isinstance(a, list) or a[0][0] != "*" or a[0].startswith("*ja"):
        return a
    n = zlib.crc32(frage.encode()) % len(a)
    return a[1 : n + 1] + a[:1] + a[n + 1 :]


def T(info, fragen, bild="", titel=""):
    "Teil einer Aufgabe mit eigener Angabe und eigenem Bild"
    r = {"titel": titel} if titel else {}
    if info:
        r["info"] = info
    if bild:
        m = re.fullmatch(r'<img class="fragebild" src="bilder/pruefung/([^"]+)" alt="([^"]*)">', bild)
        r["bild"], r["alt"] = m[1], m[2]
    r["aufgaben"] = [[f, misch(f, a), *rest] for f, a, *rest in fragen]
    return r


# ---------- Datei schreiben ----------
STUFE = ["leicht"] * 3 + ["mittel"] * 4 + ["schwer"] * 3
j = lambda v: json.dumps(v, ensure_ascii=False)  # noqa: E731


def _felder(s, e):
    o = ""
    for k, v in s.items():
        if k in ("aufgaben", "text", "dinge", "paare", "zeilen", "hilfe"):
            o += f"{e}{k}: [\n" + "".join(f"{e}  {j(z)},\n" for z in v) + f"{e}],\n"
        elif k in ("titel", "min", "bild", "alt", "art", "name"):
            continue
        elif k == "schritte":
            o += f"{e}schritte: [\n" + "".join(_block(z, e + "  ") for z in v) + f"{e}],\n"
        else:
            o += f"{e}{k}: {j(v)},\n"
    kopf = ", ".join(f"{k}: {j(s[k])}" for k in ("art", "name", "titel", "min") if k in s)
    bild = f"{e}bild: {j(s['bild'])},\n{e}alt: {j(s['alt'])},\n" if "bild" in s else ""
    return (f"{e}{kopf},\n" if kopf else "") + bild + o


def _block(s, e):
    return f"{e}{{\n{_felder(s, e + '  ')}{e}}},\n"


# Ordner: Name der Liste in JavaScript, Überschrift, Ort, wo die Anleitung steht
ORTE = {
    "mathe-1": ("PRUEFUNG_M1", "Prüfungstraining Mathematik I", "inhalte/pruefungen/mathe-1/", "im Ordner darüber"),
    "mathe-2-3": ("PRUEFUNG_M2", "Prüfungstraining Mathematik II/III", "inhalte/pruefungen/mathe-2-3/", "im Ordner darüber"),
    "jst-6": ("JST_UEBEN", "Jahrgangsstufentest Mathematik 6", "inhalte/mathe/jahrgangsstufentest-6/", "im Ordner inhalte/pruefungen"),
    "gwt-7": ("JST_UEBEN", "Grundwissentest Mathematik 7", "inhalte/mathe/grundwissentest-7/", "im Ordner inhalte/pruefungen"),
    "jst-8": ("JST_UEBEN", "Jahrgangsstufentest Mathematik 8 II/III", "inhalte/mathe/jahrgangsstufentest-8/", "im Ordner inhalte/pruefungen"),
    "gwt-9": ("JST_UEBEN", "Grundwissentest Mathematik 9", "inhalte/mathe/grundwissentest-9/", "im Ordner inhalte/pruefungen"),
}


def kachel(datei, **k):
    """Schreibt eine Kachel. datei: zum Beispiel "mathe-2-3/1-geraden-und-parabeln" """
    ordner, name = datei.split("/")
    nr = name[0]
    liste, fach, ziel, wo = ORTE[ordner]
    reihen = k["reihen"]
    assert len(reihen) == 10, (datei, len(reihen))
    videos = f"  videos: [\n" + "".join(f"    {j(v)},\n" for v in k["videos"]) + "  ],\n" if "videos" in k else ""
    o = f"""/* {fach}, Kachel {nr}: {k["titel"]}

   Zehn Aufgaben: 1 bis 3 leicht, 4 bis 7 mittel, 8 bis 10 schwer. Wie du etwas änderst oder eine neue Aufgabe
   schreibst, steht in der Datei README.md {wo}. */

{liste}.push({{
  titel: {j(k["titel"])},
  bild: {j(k["bild"])},
  info: {j(k["info"])},
  material: {j(k["material"])},
  start: {j(k["start"])},
{videos}
  wissen: {{
{_felder(k["wissen"], "    ")}  }},

  reihen: [
"""
    for i, r in enumerate(reihen):
        o += ("\n" if i else "") + f"    // ---------- {i + 1}: {r['titel']} ({STUFE[i]}) ----------\n" + _block(r, "    ")
    o += "  ],\n});\n"
    with open(f"{SEITE}{ziel}{name}.js", "w", encoding="utf-8") as f:
        f.write(o)
    n = sum(len(s.get("aufgaben", [0])) for r in reihen for s in r.get("schritte", [r]))
    print(f"{datei}: {n} Schritte, {sum(r['min'] for r in reihen)} min")


# ---------- Zeichnungen, die mehrere Kacheln brauchen ----------


def diagramm(name, alt, x1, y1, dx, dy, xname, yname, kurven=(), punkte=(), linien=(), b=440, h=330, links=58, xfein=None):
    """Diagramm mit eigener Teilung, zum Beispiel für Wachstum. x1, y1: Ende der Achsen, dx, dy: Abstand der Zahlen.
    kurven: (Funktion, Farbe, von, bis, Name, Stelle für den Namen, Versatz x, Versatz y)
    punkte: (x, y, Name, Versatz x, Versatz y), linien: ((x, y), (x, y), Farbe, Name)"""
    X = lambda x: links + x * (b - links - 28) / x1  # noqa: E731
    Y = lambda y: h - 44 - y * (h - 44 - 34) / y1  # noqa: E731
    r = lambda a, e, s: [a + i * s for i in range(int((e - a) / s + 1e-9) + 1)]  # noqa: E731
    o = "".join(P(f"M{X(i):.1f} {Y(0):.1f}V{Y(y1):.1f}", "none", 1.2, "#c7d9ea") for i in r(0, x1, xfein or dx))
    o += "".join(P(f"M{X(0):.1f} {Y(i):.1f}H{X(x1):.1f}", "none", 1.2, "#c7d9ea") for i in r(0, y1, dy))
    for p, q, c, n in linien:
        o += P(f"M{X(p[0]):.1f} {Y(p[1]):.1f}L{X(q[0]):.1f} {Y(q[1]):.1f}", "none", 2.6, c, STRICH)
        if n:
            links_ = q[0] < p[0]  # der Name steht immer am zweiten Punkt
            o += text(X(q[0]) + (10 if links_ else -4), Y(q[1]) - 8, n, 14, c, anchor=0 if links_ else 1)
    for f, c, von, bis, n, bei, vx, vy in kurven:
        T_ = [von + (bis - von) * i / 160 for i in range(161)]
        o += P("M" + "L".join(f"{X(t):.1f} {Y(f(t)):.1f}" for t in T_ if f(t) <= y1 * 1.02), "none", 4, c)
        if n:
            o += text(X(bei) + vx, Y(f(bei)) + vy, n, 17, c)
    xe, ye = X(x1) + 14, Y(y1) - 14
    o += P(f"M{X(0) - 6:.1f} {Y(0):.1f}H{xe:.1f}M{xe - 9:.1f} {Y(0) - 6:.1f}L{xe:.1f} {Y(0):.1f} {xe - 9:.1f} {Y(0) + 6:.1f}M{X(0):.1f} {Y(0) + 6:.1f}V{ye:.1f}M{X(0) - 6:.1f} {ye + 9:.1f}L{X(0):.1f} {ye:.1f} {X(0) + 6:.1f} {ye + 9:.1f}", "none", 2.6)
    o += "".join(P(f"M{X(i):.1f} {Y(0) - 4:.1f}v8", "none", 2) + text(X(i), Y(0) + 19, de(i), 12.5) for i in r(dx, x1, dx))
    o += "".join(P(f"M{X(0) - 4:.1f} {Y(i):.1f}h8", "none", 2) + text(X(0) - 8, Y(i) + 4.5, de(i), 12.5, anchor=1) for i in r(dy, y1, dy))
    o += text(xe - 2, Y(0) + 36, xname, 14, anchor=1) + text(X(0) + 12, ye + 6, yname, 14, anchor=0)
    for x, y, n, vx, vy in punkte:
        o += kreis(X(x), Y(y), 5.5) + (text(X(x) + vx, Y(y) + vy, n, 15.5) if n else "")
    return speicher(name, b, h, o, alt)


ACHSE = 'stroke-dasharray="12 6 2 6"'


def achse(f, a, b):
    "Drehachse einer Figur von Punkt a bis Punkt b"
    return f.s(a, b, c=ROT, w=2.4, e=ACHSE)


def pyr(name, AC=10, BD=8, h=8, AM=4, w=45, q=0.5, alt="", mehr=None, u=26, spitze="S", nur=None):
    """Schrägbild einer Pyramide über einem Drachenviereck: [AC] auf der Schrägbildachse, S über M.
    mehr: Funktion, die mit (f, A, B, C, D, M, S) weitere Linien und Punkte zeichnet"""
    A_, C, M, S = (0, 0), (AC, 0), (AM, 0), (AM, h)
    Bq, D = schraeg(AM, -BD / 2, 0, w, q), schraeg(AM, BD / 2, 0, w, q)
    f = Figur(min(0, Bq[0]), max(AC, D[0]), Bq[1], h, u, 30)
    f.s(A_, D, C, w=2.4, e=STRICH).s(A_, C, w=2.4, e=STRICH).s(Bq, D, w=2.4, e=STRICH).s(S, M, w=2.4, e=STRICH, c=ROT).s(S, D, w=2.4, e=STRICH)
    f.s(A_, Bq, C).s(A_, S, Bq).s(S, C)
    if mehr:
        mehr(f, A_, Bq, C, D, M, S)
    f.p(*A_, "A", -13, 6).p(*Bq, "B", 0, 20).p(*C, "C", 13, 6).p(*D, "D", 14, -6).p(*S, spitze, 0, -10).p(*M, "M", 14, 18)
    return f.bild(name, alt)


def n_(s):
    "Punkte einer Schar: aus An, Bn … wird A mit tiefgestelltem n"
    return re.sub(r"(?<![A-Za-zäöüÄÖÜ])((?:[A-Z]n)+)(?![a-zäöüß])", lambda m: re.sub(r"([A-Z])n", r"\1" + N, m[1]), s)


def nn(o):
    "n_ für alle Texte einer Liste"
    return n_(o) if isinstance(o, str) and not o.startswith("§") else [nn(x) for x in o] if isinstance(o, list) else o


def pfeil(k, p, q, c=BLAU, w=4.5):
    "Vektorpfeil von p nach q in ein Koordinatensystem"
    a = math.atan2(k.Y(q[1]) - k.Y(p[1]), k.X(q[0]) - k.X(p[0]))
    X, Y = k.X(q[0]), k.Y(q[1])
    k.s(p, q, c=c, w=w)
    k.v += P(f"M{X - 15 * math.cos(a - 0.4):.1f} {Y - 15 * math.sin(a - 0.4):.1f}L{X} {Y} {X - 15 * math.cos(a + 0.4):.1f} {Y - 15 * math.sin(a + 0.4):.1f}", "none", 4, c)
    return k


def bogen(k, x, y, r, a, b, name="", c=ORANGE, nr=0.62, w=3):
    "Winkelbogen um (x | y) von der Richtung a bis b in ein Koordinatensystem"
    q = lambda g, R: (k.X(x) + R * cos(g), k.Y(y) - R * sin(g))  # noqa: E731
    R = r * k.u
    (x1, y1), (x2, y2) = q(a, R), q(b, R)
    k.v += P(f"M{x1:.1f} {y1:.1f}A{R:.1f} {R:.1f} 0 {int((b - a) % 360 > 180)} 0 {x2:.1f} {y2:.1f}", "none", w, c)
    if name:
        X, Y = q((a + b) / 2, R * nr)
        k.v += text(X, Y + 5, name, 16)
    return k


def recht_k(k, x, y, a, r=0.42):
    "Zeichen für den rechten Winkel bei (x | y), Schenkel in den Richtungen a und a + 90 Grad"
    R = r * k.u
    q = lambda g, R: (k.X(x) + R * cos(g), k.Y(y) - R * sin(g))  # noqa: E731
    (x1, y1), (x2, y2), (x3, y3), m = q(a, R), q(a + 90, R), q(a + 45, R * 2**0.5), q(a + 45, R * 0.72)
    k.v += P(f"M{x1:.1f} {y1:.1f}L{x3:.1f} {y3:.1f} {x2:.1f} {y2:.1f}", "none", 2.2, ORANGE) + kreis(*m, 2.2, ORANGE)
    return k


def pyr_schar(name, AC, BD, h, x, alt, u=20):
    "Pyramide über einer Raute in Schwarz, dazu in Blau eine veränderte: [AC] links und rechts um x länger, S um x tiefer"
    m = AC / 2
    A_, C, M, S = (0, 0), (AC, 0), (m, 0), (m, h)
    Bq, D = schraeg(m, -BD / 2, 0), schraeg(m, BD / 2, 0)
    a, c, s = (-x, 0), (AC + x, 0), (m, h - x)
    f = Figur(-x - 0.8, AC + x + 0.8, Bq[1], h, u, 28)
    f.s(a, Bq, c, D, zu=True, c=BLAU, w=2.8, fill="#8ed6f833").s(a, s, c, c=BLAU, w=2.8).s(Bq, s, D, c=BLAU, w=2.8)
    f.p(*a, "A_n", -4, -13, BLAU).p(*c, "C_n", 5, -13, BLAU).p(*s, "S_n", 45, 0, BLAU)
    f.s(A_, D, C, w=2.2, e=STRICH).s(A_, C, w=2.2, e=STRICH).s(Bq, D, w=2.2, e=STRICH).s(S, M, w=2.2, e=STRICH, c=ROT).s(S, D, w=2.2, e=STRICH)
    f.s(A_, Bq, C, w=3).s(A_, S, Bq, w=3).s(S, C, w=3)
    f.p(*A_, "A", -3, 21).p(*Bq, "B", 0, 21).p(*C, "C", 4, 21).p(*D, "D", 13, -7).p(*S, "S", 0, -10).p(*M, "M", 13, 17)
    return f.bild(name, alt)

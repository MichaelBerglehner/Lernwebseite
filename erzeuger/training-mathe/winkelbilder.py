"""Zeichnungen mit Winkeln: Dreiecke, parallele Geraden, Außenwinkel, Vierecke. Für den Jahrgangsstufentest in Klasse 8 (j8-4.py) und den
Grundwissentest in Klasse 9 (g9-5.py). Dazu kommt alles aus jst.py und gemeinsam.py.

Steht im Namen eines Winkels eine Gradzahl, wird geprüft, ob er auch so gezeichnet ist. Namen ohne Zahl sind gesuchte Winkel, die
werden blau."""
from jst import *  # noqa: F401,F403

HELL = "#eef6f9"


def drei(name, alpha, beta, namen, neu, alt, c=6, u=46, r=1.15):
    "Dreieck mit drei beschrifteten Winkeln. neu: Nummer des gesuchten Winkels"
    A_, B_, C = dreieck(alpha, beta, c)
    x0, x1 = min(0, C[0]), max(c, C[0])
    f = Winkelbild(x0 - 0.15, x1 + 0.15, -0.1, C[1] + 0.1, u=u)
    f.s(A_, B_, C, zu=True, fill=HELL, w=0.01)
    masse = (alpha, beta, 180 - alpha - beta)
    for i, (S_, P_, Q_) in enumerate(((A_, B_, C), (B_, C, A_), (C, A_, B_))):
        f.w(S_, P_, Q_, namen[i], neu=i == neu, mass=masse[i], r=r)
    f.s(A_, B_, C, zu=True)
    return f.bild(name, alt)


def parallel(name, grad_, unten, oben, alt, grad2=None, namen=("g", "h")):
    """Zwei Geraden g (oben) und h (unten) und eine dritte, die beide schneidet. unten und oben: {Feld: Name}, Feld 0 rechts
    oben, 1 links oben, 2 links unten, 3 rechts unten am Schnittpunkt. grad2: dritte Gerade zu g, wenn g schräg liegt."""
    f = Winkelbild(-0.2, 7.2, -0.9, 4.5, u=46, rand=18)
    schief = 0 if grad2 is None else grad_ - grad2  # so viel ist g gedreht
    P1 = (2.55, 0.55)
    P2 = schnitt(P1, grad_, (3.5, 3.1), schief)
    for P_, felder, dreh in ((P1, unten, 0), (P2, oben, schief)):
        ri = (dreh, grad_, dreh + 180, grad_ + 180, dreh + 360)
        for i, n in felder.items():
            f.w(P_, ri[i], ri[i + 1], n, neu=not n[0].isdigit(), r=1.05, nr=0.68 if n in "ABCD" else None, size=23)
    f.g((0.1, 0.55), (6.4, 0.55), namen[1], vor=0.3, dx=16, dy=8)
    l, r_ = strahl_ab(P2, schief + 180, (P2[0] - 0.1) / cos(schief)), strahl_ab(P2, schief, (6.4 - P2[0]) / cos(schief))
    f.g(l, r_, namen[0], vor=0.3, dx=16, dy=8)
    f.s(strahl_ab(P1, grad_ + 180, 1.45 / sin(grad_)), strahl_ab(P2, grad_, 1.45 / sin(grad_)))
    return f.bild(name, alt)


def aussen(name, alpha, beta, a, c, aus, alt):
    "Dreieck, Grundseite nach rechts verlängert. a, c, aus: Namen der Winkel bei A, bei C und außen bei B"
    A_, B_, C = dreieck(alpha, beta, 5)
    f = Winkelbild(-0.15, 7.6, -0.25, C[1] + 0.1, u=45)
    f.s(A_, B_, C, zu=True, fill=HELL, w=0.01)
    for S_, P_, Q_, n, m in ((A_, B_, C, a, alpha), (C, A_, B_, c, 180 - alpha - beta), (B_, (9, 0), C, aus, 180 - beta)):
        if n:
            f.w(S_, P_, Q_, n, neu=not n[0].isdigit(), mass=m)
    f.s(A_, B_, C, zu=True).s(B_, (7.5, 0))
    return f.bild(name, alt)


def zwischen(name, alpha, beta, namen, alt, c=4.6):
    "Dreieck zwischen zwei Parallelen: C auf g, A und B auf h. namen: bei A, B, C, links und rechts von C an g"
    A_, B_, C = dreieck(alpha, beta, c)
    f = Winkelbild(c - 6.3, 6.5, -0.45, C[1] + 0.45, u=42, rand=18)
    f.s(A_, B_, C, zu=True, fill=HELL, w=0.01)
    L, R_ = (c - 5.9, C[1]), (5.9, C[1])
    for S_, P_, Q_, n, m in ((A_, B_, C, namen[0], alpha), (B_, C, A_, namen[1], beta), (C, A_, B_, namen[2], 180 - alpha - beta), (C, L, A_, namen[3], alpha), (C, B_, R_, namen[4], beta)):
        if n:
            f.w(S_, P_, Q_, n, neu=not n[0].isdigit(), mass=m, size=23)
    f.s(A_, B_, C, zu=True).g((c - 5.9, 0), (5.9, 0), "h", vor=0.2, dx=15, dy=8).g(L, R_, "g", vor=0.2, dx=15, dy=8)
    return f.bild(name, alt)


def eck4(name, E, winkel, alt, diag=None, parallel_=False, u=46):
    "Viereck aus vier Ecken. winkel: {Nummer der Ecke: Name}"
    xs, ys = [p[0] for p in E], [p[1] for p in E]
    f = Winkelbild(min(xs) - 0.15, max(xs) + 0.15, min(ys) - 0.1, max(ys) + 0.1, u=u)
    f.s(*E, zu=True, fill=HELL, w=0.01)
    for i, n in winkel.items():
        f.w(E[i], E[(i + 1) % 4], E[i - 1], n, neu=not n[0].isdigit())
    f.s(*E, zu=True)
    if diag:
        diag(f)
    return f.bild(name, alt)

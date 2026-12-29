"""Bilder für Modul 1.3 (Studio GBR): Motive für die Dokumente der Schüler, flächig und ohne schwarze Umrisse.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-1-3.py          alle Motive
                               python3 erzeuger/bilder-1-3.py buehne   nur dieses
Die Farben kommen vom Schullogo der Georg-Büchner-Realschule: Grün, Blau und Rot.
"""

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ZIEL = Path(__file__).resolve().parent.parent / "bilder" / "studio"
GRUEN, BLAU, ROT = "#3aa01e", "#1d7ca1", "#860a05"
TINTE = "#101b28"  # fast schwarzes Blau statt Schwarz
CREME = "#f6eedf"
GOLD = "#e3a83c"


def f(x):
    return f"{x:.1f}".rstrip("0").rstrip(".")


def punkte(P):
    return " ".join(f"{f(x)},{f(y)}" for x, y in P)


def verlauf(name, *stufen, x1=0, y1=0, x2=0, y2=1):
    """stufen: (Stelle in Prozent, Farbe, Deckkraft)"""
    s = "".join(f'<stop offset="{a}%" stop-color="{c}" stop-opacity="{o}"/>' for a, c, o in stufen)
    return f'<linearGradient id="{name}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{s}</linearGradient>'


def schein(name, farbe, *stufen):
    s = "".join(f'<stop offset="{a}%" stop-color="{farbe}" stop-opacity="{o}"/>' for a, o in stufen)
    return f'<radialGradient id="{name}">{s}</radialGradient>'


def mische(a, b, t):
    A, B = ([int(c[i : i + 2], 16) for i in (1, 3, 5)] for c in (a, b))
    return "#" + "".join(f"{round(p + (q - p) * t):02x}" for p, q in zip(A, B))


WEICH = "".join(
    f'<filter id="w{n}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="{n}"/></filter>'
    for n in (2, 5, 9, 16, 30, 60)
)
# Feines Korn wie bei einem Siebdruck
KORN = (
    '<filter id="korn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" '
    'numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  .9 0 0 0 -.28"/></filter>'
)


def bild(b, h, defs, inhalt, korn=True, grund=None):
    k = (
        f'<rect width="{b}" height="{h}" filter="url(#korn)" style="mix-blend-mode:overlay" opacity=".55"/>'
        if korn
        else ""
    )
    g = f'<rect width="{b}" height="{h}" fill="{grund}"/>' if grund else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}" width="{b}" height="{h}">'
        f"<defs>{WEICH}{KORN}{defs}</defs>{g}{inhalt}{k}</svg>"
    )


# ---------- Bühne ----------
def buehne():
    B, H = 1600, 1000
    r = random.Random(5)
    d = (
        verlauf("nacht", (0, "#0b1420", 1), (55, "#14283c", 1), (100, "#1d3d55", 1))
        + verlauf("boden", (0, "#28465c", 1), (100, "#0d1a27", 1))
        + verlauf("kasten", (0, "#26323e", 1), (100, "#0c131b", 1), x2=1, y2=0)
        + "".join(
            verlauf(f"s{i}", (0, c, 0.85), (35, c, 0.42), (100, c, 0))
            for i, c in enumerate(("#6fdc4c", "#5cc9f2", "#ff6a55", "#ffe2a6"))
        )
        + verlauf("saal", (0, "#050a10", 0), (45, "#050a10", 0.85), (100, "#050a10", 1))
        + schein("licht", "#ffffff", (0, 1), (30, 0.7), (100, 0))
        + schein("warm", "#ffd890", (0, 0.75), (50, 0.25), (100, 0))
    )
    t = '<rect width="1600" height="1000" fill="url(#nacht)"/>'
    # Rückwand mit drei großen Bannern in den Schulfarben
    t += (
        '<g opacity=".5">'
        + "".join(
            f'<path d="M{x} 210h210v390h-210z" fill="{c}" opacity=".55"/>'
            for x, c in ((420, GRUEN), (695, BLAU), (970, "#a3150d"))
        )
        + "</g>"
    )
    t += '<ellipse cx="800" cy="600" rx="620" ry="260" fill="url(#warm)" opacity=".6"/>'
    # Boden der Bühne
    t += '<path d="M170 700L330 590H1270L1430 700Z" fill="url(#boden)"/><path d="M170 700H1430V770H170Z" fill="#0a141e"/>'
    t += "".join(f'<path d="M{170 + i * 105} 700v70" stroke="#1a2c3c" stroke-width="3"/>' for i in range(1, 12))
    t += "".join(
        f'<path d="M{330 + i * 94} 590L{170 + i * 126} 700" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>'
        for i in range(11)
    )
    # Lichtkegel
    L = [(300, 470, 0), (480, 640, 1), (650, 330, 2), (800, 800, 3), (950, 1270, 0), (1120, 960, 1), (1300, 1130, 2)]
    t += (
        '<g style="mix-blend-mode:screen" filter="url(#w5)">'
        + "".join(
            f'<path d="M{x - 11} 150L{z - 125} 700H{z + 125}L{x + 11} 150Z" fill="url(#s{i})" opacity="{0.62 if i != 3 else 0.8}"/>'
            for x, z, i in L
        )
        + "</g>"
    )
    # Traverse
    t += (
        '<g stroke="#3b4f61" stroke-width="7" fill="none"><path d="M90 92H1510M90 138H1510"/><path d="M'
        + "L".join(f"{90 + i * 40.6:.0f} {138 if i % 2 else 92}" for i in range(36))
        + '" stroke-width="4"/></g>'
    )
    for x in (110, 1490):
        t += (
            f'<g stroke="#33475a" stroke-width="7" fill="none"><path d="M{x - 20} 92V770M{x + 20} 92V770"/><path d="M'
            + "L".join(f"{x + (20 if i % 2 else -20)} {92 + i * 34}" for i in range(21))
            + '" stroke-width="4"/></g>'
        )
    # Scheinwerfer
    farben = ("#8df06a", "#8adcff", "#ff9081", "#fff0cf")
    for x, z, i in L:
        w = math.degrees(math.atan2(z - x, 550)) * 0.8
        t += (
            f'<g transform="translate({x} 146) rotate({-w:.0f})"><path d="M-15-8h30l8 40h-46z" fill="#0a121a"/>'
            f'<ellipse cy="32" rx="23" ry="7" fill="{farben[i]}"/></g><circle cx="{x}" cy="176" r="62" fill="url(#licht)" opacity=".38"/>'
        )
    # Lautsprecher links und rechts, oben gekrümmt aufgehängt
    for s in (1, -1):
        t += f'<g transform="translate({800 - s * 545} 0) scale({s} 1)">'
        for i in range(5):
            y = 235 + i * 54
            x = -46 + i * i * 2.2
            t += f'<g transform="translate({x:.0f} {y}) rotate({i * 2.4:.0f})"><path d="M0 0h92l-7 50H7z" fill="url(#kasten)"/><path d="M12 8h68M13 17h66M14 26h64M15 35h62" stroke="#4a5b6a" stroke-width="2.5"/></g>'
        t += '<path d="M-52 610h108v90h-108z" fill="url(#kasten)"/><circle cx="2" cy="655" r="33" fill="#1b2733"/><circle cx="2" cy="655" r="14" fill="#0b1118"/></g>'
    # Mikrofon, Monitorboxen und Keyboard
    t += (
        '<g stroke="#070d14" stroke-width="8" stroke-linecap="round" fill="none"><path d="M800 432V680M752 690h96"/></g>'
        '<rect x="786" y="386" width="28" height="52" rx="14" fill="#dfe8ee"/><path d="M786 412h28" stroke="#8fa0ad" stroke-width="4"/>'
        '<path d="M560 692l26-44h92l26 44z" fill="#0a121a"/><path d="M896 692l26-44h92l26 44z" fill="#0a121a"/>'
        '<path d="M985 545h230v24H985z" fill="#0a121a"/><path d="M990 545h220v9H990z" fill="#dfe8ee"/>'
        '<path d="M1010 572l170 108M1180 572l-170 108" stroke="#0a121a" stroke-width="9"/>'
        '<g transform="translate(456 690) rotate(-7) scale(.72) translate(-450 -692)"><path d="M436 500l-2-190h26l-2 190z" fill="#2a1a12"/>'
        '<path d="M430 268h34v46h-34z" fill="#160d08"/><path d="M405 560q-8-70 40-72 44-2 40 60 0 42 26 60 24 20 6 52-20 30-66 28-50-2-66-32-14-30 6-52 18-18 14-44z" fill="#8d2417"/>'
        '<circle cx="449" cy="585" r="18" fill="#1a100b"/><path d="M428 640h42v9h-42z" fill="#1a100b"/><path d="M441 290v352M448 290v352M455 290v352" stroke="#d9c7a4" stroke-width="1.6" opacity=".7"/></g>'
        '<path d="M418 694l28-50M492 694l-24-50" stroke="#070d14" stroke-width="6"/>'
    )
    # Publikum
    t += '<path d="M0 1000V780H1600V1000Z" fill="url(#saal)"/>'
    for reihe, (y, g, c) in enumerate(((868, 34, "#0d1a27"), (912, 42, "#08111a"), (968, 52, "#04080d"))):
        x = -20 + reihe * 22
        while x < 1640:
            k = g * r.uniform(0.86, 1.1)
            yy = y + r.uniform(-14, 14)
            t += f'<circle cx="{f(x)}" cy="{f(yy)}" r="{f(k * 0.62)}" fill="{c}"/><path d="M{f(x - k * 1.15)} {f(yy + k * 2.3)}q0-{f(k * 1.55)} {f(k * 1.15)}-{f(k * 1.55)}t{f(k * 1.15)} {f(k * 1.55)}z" fill="{c}"/>'
            if r.random() < 0.26:
                s = r.choice((-1, 1))
                t += f'<path d="M{f(x + s * k * 0.9)} {f(yy + k * 1.5)}q{f(s * k * 0.5)}-{f(k * 1.6)} {f(s * k * 0.15)}-{f(k * 3)}" stroke="{c}" stroke-width="{f(k * 0.42)}" stroke-linecap="round" fill="none"/>'
            x += g * r.uniform(1.75, 2.3)
    return bild(B, H, d, t)


# ---------- Stand auf dem Weihnachtsbazar ----------
def stern(x, y, r, farbe, zacken=5, innen=0.42, dreh=0):
    P = []
    for i in range(zacken * 2):
        w = math.radians(dreh - 90 + i * 180 / zacken)
        k = r if i % 2 == 0 else r * innen
        P.append((x + k * math.cos(w), y + k * math.sin(w)))
    return f'<polygon points="{punkte(P)}" fill="{farbe}"/>'


def tanne(x, y, h, farbe):
    P = [(x, y - h)]
    b = h * 0.3
    for i in range(1, 5):
        yy = y - h + h * i / 4.2
        P += [(x + b * i / 4, yy), (x + b * i / 4 * 0.62, yy)]
    P += [(x, y - h + h * 4 / 4.2)]
    links = [(2 * x - a, c) for a, c in reversed(P[1:-1])]
    return f'<polygon points="{punkte(P + links)}" fill="{farbe}"/><path d="M{x - h * 0.02} {y - h * 0.06}h{h * 0.04}v{h * 0.06}h-{h * 0.04}z" fill="{farbe}"/>'


def stand():
    B, H = 1600, 1000
    r = random.Random(11)
    d = (
        verlauf("nacht", (0, "#0f1a29", 1), (70, "#24384e", 1), (100, "#36506a", 1))
        + verlauf("holz", (0, "#9a6538", 1), (100, "#5d381d", 1))
        + verlauf("innen", (0, "#7a3a12", 1), (100, "#f0a84a", 1))
        + verlauf("schnee", (0, "#eef4f8", 1), (100, "#a9bfcf", 1))
        + verlauf("rot", (0, "#a81a12", 1), (100, "#6d0803", 1))
        + verlauf("hell", (0, "#fff6e4", 1), (100, "#dfcdb0", 1))
        + schein("warm", "#ffce78", (0, 0.95), (45, 0.4), (100, 0))
        + schein("punkt", "#ffe9b8", (0, 1), (25, 0.85), (100, 0))
    )
    t = '<rect width="1600" height="1000" fill="url(#nacht)"/>'
    for x, h, c in ((90, 520, "#16283a"), (230, 380, "#1b3044"), (1390, 420, "#1b3044"), (1530, 560, "#16283a")):
        t += tanne(x, 800, h, c)
    # Unscharfe Lichter im Hintergrund
    for _ in range(26):
        x, y, k = r.uniform(0, 1600), r.uniform(400, 720), r.uniform(9, 30)
        t += f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(k)}" fill="{r.choice(("#ffcf7a", "#ffcf7a", "#ff9d5c", "#9fd8ee"))}" opacity="{r.uniform(0.1, 0.34):.2f}"/>'
    t += '<path d="M0 800q400-46 800-30t800 20v210H0z" fill="url(#schnee)"/>'
    t += '<ellipse cx="800" cy="860" rx="640" ry="120" fill="url(#warm)" opacity=".75"/>'
    t += '<ellipse cx="800" cy="884" rx="520" ry="34" fill="#27404f" opacity=".35" filter="url(#w16)"/>'
    # Hütte: Rückwand, Innenlicht, Pfosten
    t += '<path d="M340 330H1260V640H340Z" fill="url(#innen)"/><ellipse cx="800" cy="470" rx="470" ry="220" fill="url(#warm)"/>'
    t += "".join(
        f'<path d="M{340 + i * 92} 330V640" stroke="#6b3512" stroke-opacity=".35" stroke-width="3"/>'
        for i in range(1, 10)
    )
    # Regal mit Gläsern
    t += '<path d="M420 505H1180V518H420Z" fill="#6e4322"/>'
    for i, x in enumerate(range(452, 1160, 76)):
        c = (GRUEN, BLAU, "#b3231a", GOLD)[i % 4]
        t += (
            f'<g><path d="M{x} 446h44v52q0 7-7 7h-30q-7 0-7-7z" fill="#fff6dd" opacity=".62"/><path d="M{x + 4} 470h36v26q0 6-6 6h-24q-6 0-6-6z" fill="{c}" opacity=".9"/>'
            f'<path d="M{x - 2} 436h48v12h-48z" fill="{mische(c, "#ffffff", 0.35)}"/></g>'
        )
    # Sterne am Vordach
    for x, l, k in ((440, 92, 26), (560, 58, 19), (690, 104, 30), (910, 104, 30), (1040, 58, 19), (1160, 92, 26)):
        t += (
            f'<path d="M{x} 340v{l - k}" stroke="#fff3d6" stroke-width="2" opacity=".7"/>'
            + stern(x, 340 + l, k, "#fff3d6")
            + stern(x, 340 + l, k * 0.6, "#f4cf86")
        )
    # Theke
    t += '<path d="M290 640H1310V664H290Z" fill="#b77b48"/><path d="M290 664H1310V676H290Z" fill="#4c2c15"/>'
    t += '<path d="M320 676H1280V880H320Z" fill="url(#holz)"/>'
    t += "".join(
        f'<path d="M320 {y}H1280" stroke="#472a14" stroke-opacity=".6" stroke-width="4"/>' for y in (727, 778, 829)
    )
    t += '<path d="M300 300h34v580h-34zM1266 300h34v580h-34z" fill="#6a4223"/><path d="M300 300h12v580h-12zM1266 300h12v580h-12z" fill="#8f5d34"/>'
    # Schild an der Theke in den drei Schulfarben
    t += (
        '<g transform="translate(800 778)"><path d="M-190-54h380v108h-380z" fill="#fff8ea"/>'
        + "".join(f'<path d="M{-150 + i * 34}-30h24v60h-24z" fill="{c}"/>' for i, c in enumerate((GRUEN, BLAU, ROT)))
        + '<path d="M-28-22h180v12h-180zM-28 2h140v9h-140zM-28 20h104v9h-104z" fill="#4d5a66"/></g>'
    )
    # Waren auf der Theke
    t += "<g>"
    for x, b, h, c, s in ((392, 96, 62, "#b3231a", CREME), (470, 74, 44, BLAU, GOLD), (404, 60, 36, GRUEN, CREME)):
        y = 640 if x != 404 else 578
        t += f'<path d="M{x} {y - h}h{b}v{h}h-{b}z" fill="{c}"/><path d="M{x + b / 2 - 6} {y - h}h12v{h}h-12z" fill="{s}"/><path d="M{x} {y - h}h{b}v8h-{b}z" fill="#fff" opacity=".18"/>'
        t += f'<path d="M{x + b / 2} {y - h}q-26-26-30-4 0 10 30 4 26-26 30-4 0 10-30 4z" fill="{s}"/>'
    for i, (x, h) in enumerate(((610, 78), (660, 110), (708, 62))):
        t += f'<path d="M{x} {640 - h}h34v{h}h-34z" fill="{(CREME, "#d7382b", CREME)[i]}"/><path d="M{x + 17} {632 - h}q-12-16 0-36 12 20 0 36z" fill="#ffd166"/><circle cx="{x + 17}" cy="{618 - h}" r="58" fill="url(#punkt)" opacity=".55"/>'
    for i, x in enumerate((812, 872, 932)):
        t += f'<path d="M{x} 594h46v34q0 12-12 12h-22q-12 0-12-12z" fill="{("#fdf4e2", "#a81a12", "#fdf4e2")[i]}"/><path d="M{x + 46} 602q18 0 18 14t-18 14" stroke="{("#fdf4e2", "#a81a12", "#fdf4e2")[i]}" stroke-width="6" fill="none"/><path d="M{x + 14} 584q-9-14 0-26t0-26M{x + 32} 584q-9-14 0-26t0-26" stroke="#fff" stroke-opacity=".42" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#w2)"/>'
    t += (
        '<path d="M1034 640l14-46h150l14 46z" fill="#c08a4e"/>'
        + "".join(
            f'<circle cx="{x}" cy="{y}" r="24" fill="#a5622b"/><circle cx="{x}" cy="{y}" r="15" fill="none" stroke="#fff4dc" stroke-width="4" stroke-dasharray="5 5"/>'
            for x, y in ((1072, 582), (1122, 576), (1172, 582), (1096, 546), (1148, 544))
        )
        + "</g>"
    )
    # Dach mit gestreifter Markise und Schnee
    t += '<path d="M250 330L330 170H1270L1350 330Z" fill="url(#rot)"/>'
    n = 11
    for i in range(n):
        if i % 2 == 0:
            continue
        a, b = 330 + 940 * i / n, 330 + 940 * (i + 1) / n
        c, e = 250 + 1100 * i / n, 250 + 1100 * (i + 1) / n
        t += f'<path d="M{f(a)} 170H{f(b)}L{f(e)} 330H{f(c)}Z" fill="url(#hell)"/>'
    for i in range(n):
        c, w = 250 + 1100 * i / n, 1100 / n
        t += f'<path d="M{f(c)} 328h{f(w)}v18q0 {f(w / 2)}-{f(w / 2)} {f(w / 2)}t-{f(w / 2)}-{f(w / 2)}z" fill="{"#8f120b" if i % 2 == 0 else "#efe0c4"}"/>'
    t += '<path d="M318 194q-22-10-4-34 10-22 60-18 110-22 220-10 130-20 260-4 120-14 230 2 90-10 156 10 50 4 44 32 0 26-30 20-26 18-60 0-40 24-90 2-60 22-130 0-70 26-150 2-80 22-160 0-80 26-150 2-70 20-110-2-50 18-86-2z" fill="url(#schnee)"/>'
    # Lichterkette in drei Bögen
    bogen = 1100 / 3
    t += (
        '<path d="M250 372'
        + "".join(f"q{f(bogen / 2)} 88 {f(bogen)} 0" for _ in range(3))
        + '" stroke="#0c1520" stroke-width="4" fill="none"/>'
    )
    for i in range(27):
        a = (i + 0.5) / 9
        x, k = 250 + bogen * a, a % 1
        y = 372 + 176 * k * (1 - k) + 9
        t += f'<circle cx="{f(x)}" cy="{f(y)}" r="36" fill="url(#punkt)" opacity=".7"/><circle cx="{f(x)}" cy="{f(y)}" r="7.5" fill="#fffbe8"/>'
    # Schneeflocken
    for _ in range(120):
        k = r.uniform(1.6, 5)
        t += f'<circle cx="{f(r.uniform(0, 1600))}" cy="{f(r.uniform(0, 960))}" r="{f(k)}" fill="#fff" opacity="{r.uniform(0.35, 0.9):.2f}"/>'
    return bild(B, H, d, t)


# ---------- Tasse Punsch ----------
def punsch():
    B, H = 1600, 1000
    r = random.Random(3)
    d = (
        verlauf("wand", (0, "#5a0703", 1), (60, "#8b130b", 1), (100, "#a4261b", 1))
        + verlauf("tisch", (0, "#7d4a28", 1), (100, "#3e2211", 1))
        + verlauf("tasse", (0, "#fffaf0", 1), (55, "#f3e7d2", 1), (100, "#c9b596", 1), x2=1, y2=0)
        + verlauf("rand", (0, "#ffffff", 1), (100, "#d9c8ab", 1), x2=1, y2=0)
        + verlauf("trunk", (0, "#7a120a", 1), (100, "#b5321f", 1))
        + verlauf("orange", (0, "#ffb347", 1), (100, "#ee7f1a", 1))
        + verlauf("zimt", (0, "#a4622f", 1), (50, "#7c4218", 1), (100, "#4f270c", 1), x2=0, y2=1)
        + schein("warm", "#ffb866", (0, 0.75), (50, 0.28), (100, 0))
        + schein("punkt", "#ffdc9a", (0, 0.9), (60, 0.5), (100, 0))
        + "".join(
            f'<linearGradient id="b{i}"><stop offset="0" stop-color="{mische(c, "#ffffff", 0.12)}"/><stop offset=".55" stop-color="{c}"/><stop offset="1" stop-color="{mische(c, "#000000", 0.35)}"/></linearGradient>'
            for i, c in enumerate((GRUEN, BLAU, ROT))
        )
    )
    t = '<rect width="1600" height="1000" fill="url(#wand)"/>'
    for _ in range(22):
        x, y, k = r.uniform(0, 1600), r.uniform(40, 560), r.uniform(16, 62)
        t += f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(k)}" fill="url(#punkt)" opacity="{r.uniform(0.18, 0.5):.2f}"/>'
    t += '<ellipse cx="800" cy="560" rx="720" ry="420" fill="url(#warm)"/>'
    t += '<path d="M0 760H1600V1000H0Z" fill="url(#tisch)"/><path d="M0 760H1600V770H0Z" fill="#b77b48" opacity=".7"/>'
    t += "".join(f'<path d="M0 {y}H1600" stroke="#2b1609" stroke-opacity=".5" stroke-width="3"/>' for y in (822, 896))
    t += '<ellipse cx="810" cy="884" rx="330" ry="40" fill="#1d0d05" opacity=".55" filter="url(#w16)"/>'
    # Dampf
    t += '<g fill="none" stroke="#fff" stroke-linecap="round" filter="url(#w16)" opacity=".5">'
    for x, w in ((690, 26), (800, 34), (905, 24)):
        t += f'<path d="M{x} 330q-70-70 0-140t0-140" stroke-width="{w}"/>'
    t += "</g>"
    # Henkel, Tasse, Streifen
    t += '<path d="M1040 470q190-20 190 130T1020 760" fill="none" stroke="#c9b596" stroke-width="54"/><path d="M1040 470q190-20 190 130T1020 760" fill="none" stroke="#efe2cb" stroke-width="30"/>'
    t += '<path d="M520 380H1080V760q0 120-120 120H640q-120 0-120-120z" fill="url(#tasse)"/>'
    for i, y in enumerate((560, 624, 688)):
        t += f'<path d="M520 {y}q280 34 560 0v44q-280 34-560 0z" fill="url(#b{i})"/>'
    t += '<ellipse cx="800" cy="380" rx="280" ry="62" fill="url(#rand)"/><ellipse cx="800" cy="386" rx="252" ry="50" fill="url(#trunk)"/><ellipse cx="730" cy="374" rx="120" ry="16" fill="#fff" opacity=".14"/>'
    # Orangenscheibe und Zimtstangen in der Tasse
    t += '<g transform="translate(948 326) rotate(16)"><circle r="104" fill="url(#orange)"/><circle r="90" fill="#fff1d6"/>'
    for i in range(9):
        w = i * 40
        t += f'<path d="M0-10L-24-76Q0-92 24-76Z" fill="#ffa638" transform="rotate({w})"/>'
    t += "</g>"
    t += '<path d="M520 380a280 62 0 0 0 560 0v26a280 62 0 0 1-560 0z" fill="#fffaf0" opacity=".9"/>'
    t += '<path d="M572 350a280 62 0 0 0 0 60" fill="none"/>'
    # Zimt und Anis auf dem Tisch
    for x, y, w in ((250, 850, -14), (290, 884, 7), (1290, 878, -9)):
        t += f'<g transform="translate({x} {y}) rotate({w})"><rect width="230" height="34" rx="16" fill="url(#zimt)"/><path d="M14 17h200" stroke="#3a1c08" stroke-width="4"/><ellipse cx="226" cy="17" rx="8" ry="16" fill="#3a1c08"/></g>'
    for x, y, k in ((1240, 812, 1), (180, 800, 0.8), (1440, 842, 0.72)):
        t += (
            f'<g transform="translate({x} {y}) scale({k} {k * 0.62})">'
            + "".join(
                f'<path d="M0 0L-13-40Q0-74 13-40Z" fill="{"#6e3b17" if i % 2 else "#85491e"}" transform="rotate({i * 45})"/><ellipse cy="-42" rx="5" ry="10" fill="#d59a5c" transform="rotate({i * 45})"/>'
                for i in range(8)
            )
            + "</g>"
        )
    return bild(B, H, d, t)


# ---------- Papierstern aus Butterbrottüten, durchsichtig freigestellt ----------
def papierstern(farben=("#b3231a", "#8f120b"), hell="#ffd9a0", n=9):
    B = H = 1200
    d = (
        f'<linearGradient id="l" gradientUnits="userSpaceOnUse" x1="0" y1="-560" x2="0" y2="0"><stop offset="0" stop-color="{farben[0]}"/><stop offset=".6" stop-color="{mische(farben[0], hell, 0.35)}"/><stop offset="1" stop-color="{hell}"/></linearGradient>'
        f'<linearGradient id="r" gradientUnits="userSpaceOnUse" x1="0" y1="-560" x2="0" y2="0"><stop offset="0" stop-color="{farben[1]}"/><stop offset=".6" stop-color="{mische(farben[1], hell, 0.25)}"/><stop offset="1" stop-color="{mische(hell, farben[0], 0.12)}"/></linearGradient>'
        + schein("mitte", "#fff3cf", (0, 1), (40, 0.6), (100, 0))
    )
    halb = 180 / n
    x = 560 * math.tan(math.radians(halb)) * 0.62
    t = '<g transform="translate(600 600)">'
    for i in range(n):
        w = i * 360 / n
        t += f'<g transform="rotate({f(w)})"><path d="M0-570L{f(-x)}-330 0 0z" fill="url(#l)"/><path d="M0-570L{f(x)}-330 0 0z" fill="url(#r)"/></g>'
    for i in range(n):
        w = (i + 0.5) * 360 / n
        t += f'<g transform="rotate({f(w)})" opacity=".62"><path d="M0-385L{f(-x * 0.66)}-215 0 0z" fill="{mische(farben[0], hell, 0.55)}"/><path d="M0-385L{f(x * 0.66)}-215 0 0z" fill="{mische(farben[1], hell, 0.4)}"/></g>'
    t += "".join(
        f'<path d="M0-570V0" stroke="#fff" stroke-opacity=".28" stroke-width="2" transform="rotate({f(i * 360 / n)})"/>'
        for i in range(n)
    )
    t += '<circle r="210" fill="url(#mitte)"/></g>'
    return bild(B, H, d, t, korn=False)


# ---------- Torwand ----------
def fussball(x, y, k, dreh=0):
    """Ein Ball ohne Vorbild: weiß mit fünf dunklen Feldern"""
    t = f'<g transform="translate({x} {y}) rotate({dreh}) scale({k})"><circle r="100" fill="url(#ball)"/>'
    funf = punkte([(38 * math.sin(math.radians(i * 72)), -38 * math.cos(math.radians(i * 72))) for i in range(5)])
    t += f'<polygon points="{funf}" fill="#1c2833"/>'
    for i in range(5):
        t += f'<g transform="rotate({i * 72})"><path d="M0-38V-68" stroke="#1c2833" stroke-width="5"/><path d="M-22-74L0-66 22-74 15-98.5Q0-101-15-98.5Z" fill="#1c2833"/></g>'
        t += f'<path d="M0-68L36-50" stroke="#1c2833" stroke-width="5" transform="rotate({i * 72})"/><path d="M0-68L-36-50" stroke="#1c2833" stroke-width="5" transform="rotate({i * 72})"/>'
    return t + '<circle r="100" fill="url(#ballschatten)"/></g>'


def torwand():
    B, H = 1600, 1000
    r = random.Random(8)
    d = (
        verlauf("himmel", (0, "#6db7d3", 1), (70, "#d5ecf0", 1), (100, "#fdf3d8", 1))
        + verlauf("rasen", (0, "#4f9e35", 1), (100, "#2c6c1c", 1))
        + verlauf("wand", (0, "#fdfcf7", 1), (100, "#d9e1e4", 1))
        + verlauf("loch", (0, "#274a1c", 1), (100, "#437f2f", 1))
        + '<radialGradient id="ball" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe6ea"/></radialGradient>'
        + '<radialGradient id="ballschatten" cx=".34" cy=".28" r=".85"><stop offset=".55" stop-color="#0b1826" stop-opacity="0"/><stop offset="1" stop-color="#0b1826" stop-opacity=".45"/></radialGradient>'
        + schein("sonne", "#fff6d2", (0, 0.95), (35, 0.45), (100, 0))
    )
    t = '<rect width="1600" height="1000" fill="url(#himmel)"/><circle cx="1330" cy="180" r="330" fill="url(#sonne)"/><circle cx="1330" cy="180" r="62" fill="#fff8df"/>'
    # Bäume als Flächen
    for x, k, c in (
        (60, 250, "#5b9a5f"),
        (300, 190, "#74ad72"),
        (520, 150, "#8abb82"),
        (1120, 160, "#8abb82"),
        (1330, 210, "#74ad72"),
        (1560, 270, "#5b9a5f"),
    ):
        t += f'<path d="M{x - 7} 640h14v-{k}h-14z" fill="#5a4632"/><ellipse cx="{x}" cy="{640 - k * 1.05:.0f}" rx="{k * 0.62:.0f}" ry="{k * 0.8:.0f}" fill="{c}"/><path d="M{x} {640 - k * 1.85:.0f}a{k * 0.62:.0f} {k * 0.8:.0f} 0 0 1 0 {k * 1.6:.0f}z" fill="#1f4a2a" opacity=".14"/>'
    t += '<path d="M0 620q800-26 1600 0v400H0z" fill="url(#rasen)"/>'
    for i in range(8):
        if i % 2:
            t += f'<path d="M{i * 200} 612L{-900 + i * 425} 1000h425L{(i + 1) * 200} 612z" fill="#fff" opacity=".055"/>'
    # Torwand mit zwei Löchern: unten links und oben rechts
    t += '<ellipse cx="800" cy="782" rx="560" ry="40" fill="#0c2a10" opacity=".45" filter="url(#w9)"/>'
    t += '<path d="M330 190h22v600h-22zM1248 190h22v600h-22z" fill="#54636e"/>'
    loecher = "M560 588a92 92 0 1 0 184 0a92 92 0 1 0-184 0zM870 356a92 92 0 1 0 184 0a92 92 0 1 0-184 0z"
    t += '<path d="M568 594a92 92 0 1 0 184 0a92 92 0 1 0-184 0zM878 362a92 92 0 1 0 184 0a92 92 0 1 0-184 0z" fill="url(#loch)"/>'
    t += f'<path fill-rule="evenodd" d="M352 200H1248V770H352Z{loecher}" fill="url(#wand)"/>'
    t += f'<path d="M352 200H1248V236H352Z" fill="{GRUEN}"/><path d="M352 236H1248V272H352Z" fill="{BLAU}"/><path d="M352 734H1248V770H352Z" fill="{ROT}"/>'
    for x, y in ((652, 588), (962, 356)):
        t += f'<circle cx="{x}" cy="{y}" r="97" fill="none" stroke="{ROT}" stroke-width="11"/><path d="M{x - 90} {y - 18}a92 92 0 0 1 150-52" fill="none" stroke="#0c2a10" stroke-opacity=".35" stroke-width="9"/>'
    # Ball fliegt auf das obere Loch zu
    t += '<g fill="none" stroke="#fff" stroke-linecap="round" opacity=".75"><path d="M596 980Q690 760 812 640" stroke-width="9" stroke-dasharray="2 26"/></g>'
    t += fussball(868, 576, 0.74, 18)
    # Gras im Vordergrund
    for _ in range(150):
        x, h = r.uniform(-10, 1610), r.uniform(24, 74)
        t += f'<path d="M{f(x)} 1004q{f(r.uniform(-9, 9))}-{f(h * 0.6)} {f(r.uniform(-20, 20))}-{f(h)}" stroke="{r.choice(("#1f5414", "#2b6d1b", "#3b8a28"))}" stroke-width="{f(r.uniform(4, 8))}" stroke-linecap="round" fill="none"/>'
    return bild(B, H, d, t)


# ---------- Dosenwerfen ----------
def dosen():
    B, H = 1600, 1000
    d = (
        verlauf("wand", (0, "#1f6a86", 1), (100, "#123f52", 1))
        + verlauf("brett", (0, "#b98552", 1), (100, "#7b4d28", 1))
        + verlauf("blech", (0, "#8f9ca5", 1), (22, "#f4f7f8", 1), (55, "#c3ccd1", 1), (100, "#6c7a84", 1), x2=1, y2=0)
        + "".join(
            f'<linearGradient id="b{i}"><stop offset="0" stop-color="{mische(c, "#000000", 0.25)}"/><stop offset=".25" stop-color="{mische(c, "#ffffff", 0.22)}"/><stop offset=".6" stop-color="{c}"/><stop offset="1" stop-color="{mische(c, "#000000", 0.42)}"/></linearGradient>'
            for i, c in enumerate((GRUEN, "#2b93bd", "#b3231a"))
        )
        + schein("licht", "#ffe9b8", (0, 0.55), (60, 0.18), (100, 0))
        + '<radialGradient id="ball" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#c77f17"/></radialGradient>'
    )
    t = '<rect width="1600" height="1000" fill="url(#wand)"/>' + "".join(
        f'<path d="M{i * 160} 0V760" stroke="#0c2f3e" stroke-opacity=".5" stroke-width="4"/>' for i in range(1, 10)
    )
    t += '<ellipse cx="800" cy="420" rx="760" ry="460" fill="url(#licht)"/>'
    t += '<path d="M0 760H1600V1000H0Z" fill="url(#brett)"/><path d="M0 760H1600V776H0Z" fill="#dcae7c"/><path d="M0 850H1600M0 930H1600" stroke="#4f2e14" stroke-opacity=".4" stroke-width="4"/>'
    t += '<ellipse cx="800" cy="780" rx="400" ry="26" fill="#2a1607" opacity=".6" filter="url(#w9)"/>'

    def dose(x, y, i, dreh=0):
        return (
            f'<g transform="translate({x} {y}) rotate({dreh})"><path d="M-88-196V0a88 18 0 0 0 176 0V-196z" fill="url(#blech)"/>'
            f'<path d="M-88-158a88 18 0 0 0 176 0V-36a88 18 0 0 1-176 0z" fill="url(#b{i})"/><path d="M-88-110a88 18 0 0 0 176 0v26a88 18 0 0 1-176 0z" fill="#fff" opacity=".85"/>'
            f'<ellipse cy="-196" rx="88" ry="18" fill="#dfe6ea"/><ellipse cy="-196" rx="76" ry="13" fill="#a9b5bd"/></g>'
        )

    for x, y, i in ((612, 766, 0), (800, 766, 1), (988, 766, 2), (706, 560, 2), (894, 560, 0)):
        t += dose(x, y, i)
    t += dose(842, 338, 1, 24)
    t += '<g stroke="#fff" stroke-linecap="round" opacity=".6"><path d="M420 330L640 246" stroke-width="9"/><path d="M380 270L560 206" stroke-width="6"/><path d="M470 380L650 306" stroke-width="6"/></g>'
    t += '<circle cx="716" cy="214" r="54" fill="url(#ball)"/><path d="M670 190q46 34 92 14M672 238q40-26 86-12" fill="none" stroke="#8a4f0c" stroke-width="4"/>'
    return bild(B, H, d, t)


# ---------- Wimpelkette, freigestellt ----------
def wimpel():
    B, H = 2400, 460
    farben = (GRUEN, CREME, BLAU, CREME, "#a3150d", CREME)
    d = "".join(
        f'<linearGradient id="v{i}" x2="0" y2="1"><stop offset="0" stop-color="{mische(c, "#000000", 0.16)}"/><stop offset=".3" stop-color="{c}"/><stop offset="1" stop-color="{mische(c, "#ffffff", 0.12)}"/></linearGradient>'
        for i, c in enumerate(farben)
    )
    n, t = 17, ""

    def seil(a):
        k = (a * 2) % 1
        return a * 2400, 40 + 4 * 150 * k * (1 - k)

    P = [seil(i / 200 * 0.99999) for i in range(201)]
    for i in range(n):
        (x1, y1), (x2, y2) = seil((i + 0.14) / n), seil((i + 0.86) / n)
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        w = math.atan2(y2 - y1, x2 - x1)
        sx, sy = mx - math.sin(w) * 170, my + math.cos(w) * 170
        c = i % 6
        t += f'<path d="M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}Q{f((x2 + sx) / 2 + 6)} {f((y2 + sy) / 2)} {f(sx)} {f(sy)}Q{f((x1 + sx) / 2 - 6)} {f((y1 + sy) / 2)} {f(x1)} {f(y1)}Z" fill="url(#v{c})"/>'
        t += f'<path d="M{f(mx)} {f(my)}L{f(x2)} {f(y2)}L{f(sx)} {f(sy)}Z" fill="#0c1a28" opacity=".08"/>'
    t += f'<polyline points="{punkte(P)}" fill="none" stroke="#33424f" stroke-width="9" stroke-linecap="round"/>'
    return bild(B, H, d, t, korn=False)


# ---------- Anstoßen beim Abschlussfest ----------
def glaeser():
    B, H = 1600, 1000
    r = random.Random(21)
    d = (
        verlauf("wand", (0, "#0f3a4d", 1), (55, "#1d7ca1", 1), (100, "#0f4459", 1), x2=0.6)
        + verlauf("wein", (0, "#ffe7a0", 1), (100, "#e4a62f", 1))
        + verlauf(
            "glas",
            (0, "#ffffff", 0.75),
            (18, "#ffffff", 0.12),
            (80, "#ffffff", 0.1),
            (100, "#ffffff", 0.55),
            x2=1,
            y2=0,
        )
        + schein("warm", "#ffe3a1", (0, 0.8), (40, 0.32), (100, 0))
        + schein("punkt", "#dff4ff", (0, 0.8), (65, 0.4), (100, 0))
    )
    t = '<rect width="1600" height="1000" fill="url(#wand)"/>'
    for _ in range(30):
        t += f'<circle cx="{f(r.uniform(0, 1600))}" cy="{f(r.uniform(0, 1000))}" r="{f(r.uniform(18, 80))}" fill="url(#punkt)" opacity="{r.uniform(0.08, 0.32):.2f}"/>'
    t += '<ellipse cx="800" cy="330" rx="620" ry="420" fill="url(#warm)"/>'

    def glas(x, dreh, spiegel):
        g = f'<g transform="translate({x} 520) rotate({dreh}) scale({spiegel} 1)">'
        g += '<path d="M-74-330C-96-90-74 40-9 92V330H-96q-10 0-10 10t10 10H96q10 0 10-10t-10-10H9V92C74 40 96-90 74-330Z" fill="#fff" opacity=".2"/>'
        g += '<path d="M-84-196C-86-60-62 30 0 78 62 30 86-60 84-196Q40-180 0-196T-84-196Z" fill="url(#wein)"/>'
        for _ in range(26):
            y = r.uniform(-180, 50)
            b = 70 * (1 - max(0, (y + 60) / 150))
            g += f'<circle cx="{f(r.uniform(-b, b))}" cy="{f(y)}" r="{f(r.uniform(2.5, 7))}" fill="#fff" opacity="{r.uniform(0.35, 0.85):.2f}"/>'
        g += '<path d="M-74-330C-96-90-74 40-9 92V330H9V92C74 40 96-90 74-330Z" fill="url(#glas)"/><ellipse cy="-330" rx="74" ry="13" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="5"/><ellipse cy="342" rx="106" ry="14" fill="#fff" opacity=".5"/>'
        return g + "</g>"

    t += glas(622, 17, 1) + glas(978, -17, 1)
    # Funkeln, wo sich die Gläser berühren
    t += (
        '<g transform="translate(800 236)">'
        + "".join(
            f'<path d="M0-26L7-{l} 0-{l + 26}-7-{l}Z" fill="#fff6d8" transform="rotate({w})"/>'
            for w, l in ((0, 84), (45, 58), (-45, 58), (90, 66), (-90, 66))
        )
        + "</g>"
    )
    # Konfetti
    for _ in range(90):
        x, y, k = r.uniform(0, 1600), r.uniform(0, 1000), r.uniform(9, 22)
        t += f'<rect x="{f(x)}" y="{f(y)}" width="{f(k)}" height="{f(k * 0.46)}" fill="{r.choice(("#5cc23c", "#ffffff", "#d5382b", "#ffd166"))}" opacity="{r.uniform(0.6, 1):.2f}" transform="rotate({r.randint(0, 179)} {f(x)} {f(y)})"/>'
    return bild(B, H, d, t)


# ---------- Die Schule am Abend ----------
def schule():
    B, H = 1600, 1000
    r = random.Random(2)
    d = (
        verlauf("himmel", (0, "#12304a", 1), (45, "#2f6d8c", 1), (75, "#f0b684", 1), (100, "#fbe0b4", 1))
        + verlauf("putz", (0, "#e9e2d3", 1), (100, "#c9bda8", 1))
        + verlauf("fenster", (0, "#ffe9b0", 1), (100, "#f6b65b", 1))
        + verlauf("dunkel", (0, "#33566b", 1), (100, "#1d3a4d", 1))
        + verlauf("halle", (0, "#d6cebd", 1), (100, "#a89d89", 1), x2=1, y2=0)
        + verlauf("platz", (0, "#8c8374", 1), (100, "#4b4a4c", 1))
        + verlauf("laub", (0, "#c4301f", 1), (100, "#760d07", 1))
        + schein("warm", "#ffdc96", (0, 0.8), (45, 0.3), (100, 0))
    )
    t = '<rect width="1600" height="1000" fill="url(#himmel)"/>'
    for x, y, b, o in ((180, 190, 420, 0.16), (860, 130, 560, 0.13), (1190, 250, 360, 0.18)):
        t += f'<path d="M{x} {y}h{b}q26 0 26 16t-26 16h-{b * 0.7:.0f}q-20 0-20 12t-20 12h-{b * 0.24:.0f}q-26 0-26-28t26-28z" fill="#fff" opacity="{o}"/>'
    # Bäume dahinter
    for x, k, c in ((1310, 210, "#3f6b4a"), (1420, 250, "#35603f"), (1530, 230, "#2d5537"), (1610, 270, "#264a30")):
        t += f'<ellipse cx="{x}" cy="{720 - k * 0.8:.0f}" rx="{k * 0.5:.0f}" ry="{k * 0.78:.0f}" fill="{c}"/><path d="M{x - 6} 760v-{k * 0.6:.0f}h12v{k * 0.6:.0f}z" fill="#3b2c20"/>'
    # Turnhalle links
    t += '<path d="M0 300L330 372V760H0Z" fill="url(#halle)"/><path d="M0 272L336 350V378L0 304Z" fill="#5a5348"/>'
    t += '<path d="M0 520L330 548V716L0 720Z" fill="url(#dunkel)"/>' + "".join(
        f'<path d="M{x} {520 + x * 0.085:.0f}V720" stroke="#a89d89" stroke-width="7"/>'
        for x in (70, 138, 200, 256, 306)
    )
    t += '<path d="M20 720L70 524 100 526 50 720ZM150 720L190 536 206 538 168 720Z" fill="#fff" opacity=".12"/>'
    # Hauptgebäude: drei Stockwerke
    t += '<path d="M330 300H1220V760H330Z" fill="url(#putz)"/><path d="M1220 300L1330 344V760H1220Z" fill="#8f846f"/>'
    t += '<path d="M318 272H1226L1340 318V346L1220 302H318Z" fill="#4a443b"/>'
    an = {(0, 2), (0, 5), (1, 0), (1, 3), (1, 4), (1, 8), (2, 1), (0, 8), (1, 6)}
    for j, y in enumerate((326, 470)):
        t += f'<path d="M330 {y + 118}H1220v16H330Z" fill="#aba08b"/>'
        for i in range(9):
            x = 350 + i * 98
            if j == 0 and 6 <= i <= 7:
                continue
            hell = (j, i) in an
            t += f'<path d="M{x} {y}h74v100h-74z" fill="url(#{"fenster" if hell else "dunkel"})"/><path d="M{x + 34} {y}h6v100h-6z" fill="#efe8da"/>'
            if not hell:
                t += f'<path d="M{x + 6} {y + 100}l22-100h14l-22 100z" fill="#fff" opacity=".1"/>'
    # Schild mit den drei Schulfarben
    t += '<path d="M936 322h176v116H936Z" fill="#fff"/>' + "".join(
        f'<path d="M{964 + i * 44} 344h32v72h-32z" fill="{c}"/>' for i, c in enumerate((GRUEN, BLAU, ROT))
    )
    # Eingang
    t += '<path d="M330 616H1220V760H330Z" fill="#40515c"/>' + "".join(
        f'<path d="M{x} 616h10v144h-10z" fill="#efe8da"/>' for x in range(330, 1221, 89)
    )
    t += '<path d="M690 640H1000V760H690Z" fill="url(#fenster)"/>' + "".join(
        f'<path d="M{x} 640h7v120h-7z" fill="#5a4a34"/>' for x in range(690, 1001, 44)
    )
    t += (
        '<path d="M664 604H1026V638H664Z" fill="#fff"/>'
        + "".join(f'<path d="M{676 + i * 15} 611h11v20h-11z" fill="{c}"/>' for i, c in enumerate((GRUEN, BLAU, ROT)))
        + '<path d="M736 616h274v10H736z" fill="#22303b"/>'
    )
    # Vorplatz mit Lichtschein
    t += '<path d="M0 756H1600V1000H0Z" fill="url(#platz)"/>'
    t += "".join(
        f'<path d="M{845 + (i - 6) * 60} 760L{845 + (i - 6) * 260} 1000" stroke="#fff" stroke-opacity=".07" stroke-width="3"/>'
        for i in range(13)
    )
    t += '<path d="M690 762H1000L1190 1000H500Z" fill="#ffd994" opacity=".28" filter="url(#w16)"/><ellipse cx="845" cy="700" rx="330" ry="150" fill="url(#warm)" opacity=".7"/>'
    # Roter Baum
    t += '<ellipse cx="470" cy="862" rx="150" ry="20" fill="#0f1a24" opacity=".35" filter="url(#w9)"/>'
    t += '<path d="M446 860q14-150 2-250l-92-96 14-12 90 72 4-130h20l0 124 84-88 14 12-88 116q-12 110 6 252z" fill="#3a2419"/>'
    for x, y, k in ((330, 430, 98), (430, 340, 120), (545, 360, 112), (625, 450, 88), (470, 440, 128)):
        t += f'<circle cx="{x}" cy="{y}" r="{k}" fill="url(#laub)"/>'
    for x, y, k in ((400, 300, 66), (520, 320, 60), (318, 400, 48), (600, 418, 42)):
        t += f'<circle cx="{x}" cy="{y}" r="{k}" fill="#e2563f" opacity=".5"/>'
    for _ in range(16):
        x, y = r.uniform(260, 900), r.uniform(800, 970)
        t += f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="9" ry="5" fill="#b3271a" transform="rotate({r.randint(-40, 40)} {f(x)} {f(y)})"/>'
    # Laternen
    for x in (1120, 1420):
        t += f'<circle cx="{x}" cy="560" r="120" fill="url(#warm)"/><path d="M{x - 4} 560h8v280h-8z" fill="#18242e"/><circle cx="{x}" cy="556" r="20" fill="#fff6dc"/>'
    return bild(B, H, d, t)


MOTIVE = {
    "buehne": (buehne, 1600, 1000, "jpg"),
    "stand": (stand, 1600, 1000, "jpg"),
    "punsch": (punsch, 1600, 1000, "jpg"),
    "papierstern": (papierstern, 800, 800, "png"),
    "torwand": (torwand, 1600, 1000, "jpg"),
    "dosen": (dosen, 1600, 1000, "jpg"),
    "wimpel": (wimpel, 2400, 460, "png"),
    "glaeser": (glaeser, 1600, 1000, "jpg"),
    "schule": (schule, 1600, 1000, "jpg"),
}


def abgeleitet():
    """Zwei Bilder zum Üben: torwand-mit-rand (zum Zuschneiden) und glaeser-pixel (zu wenige Bildpunkte)"""
    t = Image.open(ZIEL / "torwand.jpg").convert("RGB").resize((1200, 750), Image.LANCZOS)
    r = Image.new("RGB", (1440, 1020), "#6b7278")
    r.paste(t, (120, 135))
    schrift = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf", 40)
    ImageDraw.Draw(r).text((1155, 950), "BILD 0817", "#f0a53c", schrift)
    r.save(ZIEL / "torwand-mit-rand.jpg", quality=86)
    g = Image.open(ZIEL / "glaeser.jpg").convert("RGB").resize((100, 62), Image.LANCZOS)
    g.resize((640, 400), Image.NEAREST).save(ZIEL / "glaeser-pixel.jpg", quality=80)


def main():
    ZIEL.mkdir(parents=True, exist_ok=True)
    namen = sys.argv[1:] or list(MOTIVE)
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for n in namen:
            bau, b, h, art = MOTIVE[n]
            s = br.new_page(viewport={"width": b, "height": h})
            s.set_content(
                f"<style>*{{margin:0}}body{{background:transparent}}svg{{display:block;width:{b}px;height:{h}px}}</style>{bau()}"
            )
            wohin = str(ZIEL / f"{n}.{art}")
            if art == "png":
                s.screenshot(path=wohin, omit_background=True)
            else:
                s.screenshot(path=wohin, type="jpeg", quality=86)
            s.close()
            print(n, Path(wohin).stat().st_size // 1024, "kB")
        br.close()
    if {"torwand", "glaeser"} & set(namen):
        abgeleitet()


if __name__ == "__main__":
    main()

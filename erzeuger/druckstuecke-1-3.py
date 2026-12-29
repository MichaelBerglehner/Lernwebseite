"""Titelbilder, Vorschaubilder und Erklärbilder für Modul 1.3 (Studio GBR).

Vorher muss erzeuger/word-1-3.py gelaufen sein: Es legt die fertigen Musterseiten in /tmp/studio-gbr ab.
Aufruf im Ordner der Webseite: python3 erzeuger/druckstuecke-1-3.py             alles
                               python3 erzeuger/druckstuecke-1-3.py titel 3 9   nur diese Titelbilder
                               python3 erzeuger/druckstuecke-1-3.py ziel        Ziel- und Schaukastenbilder
                               python3 erzeuger/druckstuecke-1-3.py zeichnungen die fünf SVG-Dateien

Ergebnis in bilder/studio:
  k-0 bis k-14.jpg   Titelbilder der Kacheln (k-0 ist die Kachel des ganzen Moduls)
  ziel-N.jpg         „So kann es aussehen“ neben den Aufträgen
  s-N.jpg            kleine Bilder für den Schaukasten
  blick-1, blick-2   Plakate für den Drei-Sekunden-Test
  *.svg              Objektkarte, Absatzmarken, Tabelle, Formen, Korrekturhilfen
"""

import subprocess
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image
from playwright.sync_api import sync_playwright

SEITE = Path(__file__).resolve().parent.parent
ZIEL = SEITE / "bilder" / "studio"
MUSTER = Path("/tmp/studio-gbr")
GRUEN, BLAU, ROT, GOLD, TINTE = "#3aa01e", "#1d7ca1", "#860a05", "#e3a83c", "#17212b"
B, H = 1170, 789


def blatt(n, seite=1):
    """Musterseite groß als PNG (200 dpi)"""
    z = MUSTER / f"gross-{n:02}-{seite}.png"
    if not z.exists():
        subprocess.run(
            ["pdftoppm", "-png", "-r", "200", "-f", str(seite), "-l", str(seite), "-singlefile"]
            + [str(MUSTER / f"fertig-{n:02}.pdf"), str(z.with_suffix(""))],
            check=True,
        )
    return z


# ---------- Titelbilder ----------
CSS = f"""
*{{margin:0;box-sizing:border-box}}
body{{width:{B}px;height:{H}px;overflow:hidden;position:relative;font-family:Poppins;color:{TINTE}}}
body>*{{position:absolute}}
.rot{{background:radial-gradient(120% 130% at 24% 8%,#a81710 0,#860a05 46%,#5c0502 100%)}}
.gruen{{background:radial-gradient(120% 130% at 24% 8%,#4db52f 0,#33901a 46%,#1f5f0e 100%)}}
.blau{{background:radial-gradient(120% 130% at 24% 8%,#2b93bc 0,#1d7ca1 44%,#0f4f69 100%)}}
.nacht{{background:radial-gradient(110% 120% at 50% 34%,#2a3b4b 0,#17212b 55%,#0d141b 100%)}}
.papier{{background:#fff;box-shadow:0 1px 2px #0003,0 18px 30px #0000004d,0 50px 90px #00000040}}
.korn{{inset:0;opacity:.32;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='k'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 .9 0 0 0 -.25'/></filter><rect width='260' height='260' filter='url(%23k)'/></svg>")}}
.raum{{inset:0;perspective:2200px}}
.raum *{{position:absolute;transform-style:preserve-3d}}
.serif{{font-family:Gelasio}}
"""


def bogen(n, breite, stil, seite=1, oben=0, hoch=None):
    """Musterseite als Papierblatt. hoch: nur so viele Pixel der Höhe zeigen, oben: Beginn des Ausschnitts"""
    h = hoch or round(breite * 1.4142)
    return (
        f'<div class="papier" style="width:{breite}px;height:{h}px;overflow:hidden;{stil}">'
        f'<img src="file://{blatt(n, seite)}" style="position:absolute;left:0;top:{-oben}px;width:{breite}px"></div>'
    )


def taste(text, x, y, b=230, h=220, gross=74, dreh=0):
    return (
        f'<div style="position:absolute;left:{x}px;top:{y}px;width:{b}px;height:{h}px;border-radius:34px;transform:rotate({dreh}deg);'
        'background:linear-gradient(#efe6d6,#c9bca6 70%,#a89a83);box-shadow:0 2px 0 #fff8 inset,0 16px 26px #0000005c,0 46px 70px #00000045">'
        f'<div style="position:absolute;left:19px;right:19px;top:9px;bottom:36px;border-radius:24px;display:grid;place-items:center;'
        "background:radial-gradient(120% 120% at 50% 20%,#fffdf8,#f3ebdd 60%,#e6dbc8);box-shadow:0 0 0 1px #fff9 inset,0 1px 3px #0002;"
        f'font:700 {gross}px Poppins;color:{ROT};letter-spacing:-.02em">{text}</div></div>'
    )


def t1():
    # Vier Tasten: Kopieren und Einfügen
    innen = taste("Strg", 0, 0, b=310) + taste("C", 334, 0) + taste("Strg", 88, 246, b=310) + taste("V", 422, 246)
    return (
        "rot",
        f'<div style="left:262px;top:96px;width:700px;height:500px;transform:rotate(-9deg) scale(1.08)">{innen}</div>',
    )


def t2():
    # Schriftmuster: drei Zeichen in Georgia mit Maßlinien (Grundlinie, x-Höhe, Höhe der Großbuchstaben)
    g, unten = 500, 498
    kasten = schriftmasse("georgia")
    oben, mitte = unten - kasten["gross"] * g, unten - kasten["klein"] * g
    linien = "".join(
        f'<div style="left:0;right:0;top:{y:.0f}px;height:2px;background:#ffffff66"></div>'
        for y in (oben, mitte, unten)
    )
    mass = (
        f'<div style="left:98px;top:{oben:.0f}px;width:3px;height:{unten - oben:.0f}px;background:#ffc21f"></div>'
        + "".join(
            f'<div style="left:84px;top:{y:.0f}px;width:31px;height:3px;background:#ffc21f"></div>'
            for y in (oben, unten - 1)
        )
    )
    # Die Schrift kommt als Umriss, dann stimmt die Höhe auf den Punkt genau
    wort = f'<svg viewBox="0 0 {B} {H}" style="left:0;top:0;width:{B}px;filter:drop-shadow(0 18px 26px #0005)">{text(620, unten, "Aag", "georgia", g, "#fff", "m")}</svg>'
    return "rot", linien + mass + wort


def t3():
    # Der Elternbrief mit Lineal, daneben ein Füller
    brief = bogen(3, 700, "left:0;top:0", hoch=640)
    stift = (
        '<svg viewBox="0 0 90 760" style="position:absolute;left:806px;top:10px;width:78px;filter:drop-shadow(0 22px 20px #0007)">'
        '<defs><linearGradient id="a" x2="1" y2="0"><stop offset="0" stop-color="#0e161d"/><stop offset=".32" stop-color="#4a5a68"/>'
        '<stop offset=".5" stop-color="#1c2833"/><stop offset="1" stop-color="#0a1016"/></linearGradient>'
        '<linearGradient id="b" x2="1" y2="0"><stop offset="0" stop-color="#a9771d"/><stop offset=".35" stop-color="#ffe3a0"/><stop offset="1" stop-color="#9a6a17"/></linearGradient></defs>'
        '<rect x="12" y="0" width="66" height="330" rx="24" fill="url(#a)"/><rect x="10" y="318" width="70" height="20" rx="4" fill="url(#b)"/>'
        '<path d="M58 34h12v190l-6 12-6-12z" fill="url(#b)"/>'
        '<path d="M15 338h60l-6 250H21z" fill="url(#a)"/><rect x="20" y="584" width="50" height="16" rx="3" fill="url(#b)"/>'
        '<path d="M24 600h42l-10 96-11 56-11-56z" fill="url(#b)"/><path d="M45 640v108" stroke="#5a3d0c" stroke-width="2.4"/><circle cx="45" cy="640" r="5" fill="#5a3d0c"/></svg>'
    )
    return "rot", f'<div style="left:156px;top:86px;transform:rotate(-7deg)">{brief}{stift}</div>'


def t4():
    # Satzzeichen als Plakat
    z = lambda t, x, y, g, farbe="#fff", d=0: (
        f'<div class="serif" style="left:{x}px;top:{y}px;font-size:{g}px;font-weight:700;line-height:1;color:{farbe};transform:rotate({d}deg)">{t}</div>'
    )
    return "rot", (
        z("„", 66, -72, 520, "#fff")
        + z("“", 868, 78, 520, "#fff")
        + z("!", 372, 62, 560, "#ffc21f")
        + z("?", 552, 62, 560, "#f0a59d")
    )


def t5():
    # Tischaufsteller mit der Speisekarte
    vorn = (
        f'<div style="left:0;top:0;width:560px;height:640px;overflow:hidden;background:#fff;box-shadow:0 0 1px #0006">'
        f'<img src="file://{blatt(5)}" style="position:absolute;left:-52px;top:-28px;width:664px"></div>'
        '<div style="left:0;top:0;width:560px;height:640px;background:linear-gradient(180deg,#0000 55%,#0002)"></div>'
    )
    return "rot", (
        '<div style="left:250px;top:600px;width:760px;height:90px;border-radius:50%;background:#0009;filter:blur(30px)"></div>'
        f'<div class="raum" style="perspective:1700px;perspective-origin:50% 42%"><div style="left:290px;top:58px;width:560px;height:640px;transform:rotateY(-24deg) rotateX(7deg)">'
        '<div style="left:0;top:0;width:560px;height:640px;background:#c9c3ba;transform-origin:50% 0;transform:rotateX(-24deg)"></div>'
        f"{vorn}</div></div>"
    )


def t6():
    # Tabelle aus Papierkärtchen, eine Zelle schwebt
    k = ""
    text = {
        (0, 0): "Stand",
        (0, 1): "Klasse",
        (0, 2): "Angebot",
        (0, 3): "Ort",
        (1, 0): "1",
        (1, 1): "5a",
        (1, 2): "Dosenwerfen",
        (1, 3): "Pausenhof",
        (2, 0): "2",
        (2, 1): "6b",
        (2, 2): "Sackhüpfen",
        (2, 3): "Wiese",
        (3, 0): "3",
        (3, 1): "7c",
        (3, 2): "Torwand",
        (3, 3): "Wiese",
    }
    B4 = [170, 190, 330, 250]
    for z in range(4):
        x = 0
        for s in range(4):
            hoch = (z, s) == (2, 2)
            farbe = "#17212b" if z == 0 else "#ffffff"
            schrift = "#fff" if z == 0 else TINTE
            k += (
                f'<div style="left:{x}px;top:{z * 124}px;width:{B4[s] - 8}px;height:116px;background:{"#ffd45c" if hoch else farbe};color:{schrift};'
                f"display:grid;place-items:center;font:700 34px Poppins;transform:translateZ({130 if hoch else 0}px);"
                f'box-shadow:{"0 90px 60px #0006" if hoch else "0 6px 10px #0004"}">{text[z, s]}</div>'
            )
            x += B4[s]
    return (
        "gruen",
        f'<div class="raum" style="perspective:1800px"><div style="left:128px;top:112px;width:940px;height:500px;transform:rotateX(38deg) rotateZ(-16deg)">{k}</div></div>',
    )


def t7():
    # Klemmbrett mit dem Schichtplan
    brett = (
        '<div style="position:absolute;left:0;top:0;width:640px;height:820px;border-radius:26px;background:linear-gradient(120deg,#6b4a2f,#8a6340 40%,#5d3f27);box-shadow:0 2px 0 #fff3 inset,0 24px 40px #0006,0 60px 90px #0004"></div>'
        f'<div style="position:absolute;left:34px;top:70px;width:572px;height:730px;overflow:hidden;background:#fff;box-shadow:0 2px 6px #0006"><img src="file://{blatt(7)}" style="position:absolute;left:-58px;top:-60px;width:690px"></div>'
        '<div style="position:absolute;left:192px;top:-20px;width:256px;height:104px;border-radius:18px 18px 10px 10px;background:linear-gradient(#f4f6f8,#aab4bd 42%,#e6eaed 60%,#8a959f);box-shadow:0 8px 14px #0006"></div>'
        '<div style="position:absolute;left:292px;top:-4px;width:56px;height:56px;border-radius:50%;background:#33901a;box-shadow:0 3px 5px #0006 inset"></div>'
    )
    return "gruen", f'<div style="left:262px;top:92px;transform:rotate(7deg)">{brett}</div>'


def griffe(b, h):
    P = [(x, y) for y in (0, 0.5, 1) for x in (0, 0.5, 1) if (x, y) != (0.5, 0.5)]
    return f'<div style="position:absolute;inset:0;border:2px solid #17212b"></div>' + "".join(
        f'<div style="position:absolute;left:{x * b - 15}px;top:{y * h - 15}px;width:30px;height:30px;border-radius:50%;background:#fff;border:3px solid #17212b;box-shadow:0 3px 6px #0005"></div>'
        for x, y in P
    )


def t8():
    # Bild mit Ziehpunkten vor dem fertigen Plakat
    return "gruen", (
        bogen(8, 560, "left:120px;top:44px;transform:rotate(-6deg)")
        + f'<div style="left:470px;top:150px;width:590px;height:369px;transform:rotate(3deg);box-shadow:0 24px 44px #0007"><img src="file://{ZIEL}/torwand.jpg" style="width:100%;height:100%;object-fit:cover;display:block">{griffe(590, 369)}</div>'
    )


def t9():
    # Drei Ebenen übereinander
    def ebene(z, inhalt, deck=".20"):
        return f'<div style="left:0;top:0;width:760px;height:500px;transform:translateZ({z}px);border-radius:14px;background:rgba(255,255,255,{deck});border:2px solid #ffffff8c">{inhalt}</div>'

    form = lambda x, y, b, h, f, r=6, t="": (
        f'<div style="left:{x}px;top:{y}px;width:{b}px;height:{h}px;border-radius:{r}px;background:{f};display:grid;place-items:center;color:#fff;font:700 40px Poppins">{t}</div>'
    )
    schatten = '<div style="left:10px;top:20px;width:760px;height:500px;border-radius:20px;background:#0008;filter:blur(34px)"></div>'
    unten = form(60, 46, 430, 84, "#dfe5ea") + form(60, 176, 130, 250, "#dfe5ea")
    mitte = form(236, 214, 230, 150, BLAU) + "".join(
        form(520 + 74 * (i % 3), 214 + 86 * (i // 3), 58, 58, GRUEN, 5, i + 1) for i in range(6)
    )
    stern = '<svg viewBox="0 0 100 100" style="left:286px;top:222px;width:130px;filter:drop-shadow(0 6px 6px #0005)"><path d="M50 6l13 29 31 3-23 21 7 31-28-16-28 16 7-31L6 38l31-3z" fill="#ffc21f"/></svg>'
    kreuz = f'<svg viewBox="0 0 100 100" style="left:604px;top:52px;width:88px"><path d="M36 8h28v28h28v28H64v28H36V64H8V36h28z" fill="{ROT}" stroke="#fff" stroke-width="5"/></svg>'
    return "gruen", (
        '<div class="raum" style="perspective:2600px"><div style="left:206px;top:190px;width:760px;height:500px;transform:rotateX(56deg) rotateZ(-34deg)">'
        + schatten
        + ebene(0, unten, ".34")
        + ebene(120, mitte, ".16")
        + ebene(240, stern + kreuz, ".12")
        + "</div></div>"
    )


def t10():
    # Vier Seiten des Programmhefts als Fächer
    s = "".join(
        bogen(
            10,
            390,
            f"left:{96 + i * 196}px;top:{70 + abs(i - 1.5) * 16:.0f}px;transform:rotate({(i - 1.5) * 5:.1f}deg);z-index:{9 - i}",
            seite=i + 1,
        )
        for i in range(4)
    )
    return "gruen", s


def t11():
    # Beleuchtetes Plakat bei Nacht
    return "blau nachts", (
        '<div style="inset:0;background:linear-gradient(#0d2c3b,#123f54 60%,#0a2430 60.2%,#0d3345)"></div>'
        '<div style="left:120px;top:-120px;width:930px;height:980px;border-radius:50%;background:radial-gradient(#7fd0ee66,#7fd0ee00 68%)"></div>'
        '<div style="left:300px;top:610px;width:570px;height:200px;border-radius:50%;background:radial-gradient(#bfe9fa88,#bfe9fa00 70%)"></div>'
        '<div style="left:344px;top:26px;width:482px;height:690px;border-radius:16px;background:linear-gradient(90deg,#2a3640,#5c6b77 12%,#2f3c47 50%,#1b252d);box-shadow:0 30px 60px #000a"></div>'
        f'<div style="left:366px;top:48px;width:438px;height:622px;overflow:hidden;background:#fff;box-shadow:0 0 60px #bfe9fa99,0 0 2px #0009 inset"><img src="file://{blatt(11)}" style="width:438px;display:block"></div>'
        '<div style="left:366px;top:48px;width:438px;height:622px;background:linear-gradient(112deg,#ffffff55 0,#ffffff22 30%,#ffffff00 30.2%)"></div>'
    )


def t12():
    # Text mit Korrekturen in Rot
    z = [
        ("Unsere Schule trägt den Namen eines Mannes, der", ""),
        ("nur 23 Jahre alt wurde. Georg Büchner kahm am", "kahm"),
        ("17. Oktober 1813 in Goddelau zur Welt, einem Dorf", ""),
        ("in Hessen. Er studierte Medizin, doch bekant wurde", "bekant"),
        ("er durch seine Texte. Im Jahr 1834 schrieb er mit", ""),
        ("Friedrich Ludwig Weidig eine Flugschrift.", ""),
    ]
    rot = f"text-decoration:underline wavy #d62b1f 4px;text-underline-offset:9px"
    p = "<br>".join(t.replace(w, f'<span style="{rot}">{w}</span>') if w else t for t, w in z)
    stift = (
        '<svg viewBox="0 0 700 70" style="position:absolute;left:566px;top:372px;width:700px;transform:rotate(31deg);transform-origin:0 50%;filter:drop-shadow(0 24px 16px #0006)">'
        '<defs><linearGradient id="r" y2="1" x2="0"><stop offset="0" stop-color="#e2473a"/><stop offset=".4" stop-color="#b3140c"/><stop offset="1" stop-color="#6d0803"/></linearGradient></defs>'
        '<path d="M0 35l96-31v62z" fill="#efd3a6"/><path d="M0 35l34-11v22z" fill="#c2180f"/><path d="M96 4h604v62H96z" fill="url(#r)"/><path d="M96 25h604M96 45h604" stroke="#0002" stroke-width="2"/></svg>'
    )
    return "blau", (
        f'<div style="left:150px;top:96px;width:900px;height:700px;transform:rotate(-5deg)"><div class="papier" style="position:absolute;inset:0;padding:58px 64px;font:400 33px/1.78 Carlito">'
        f'<div style="font-weight:700;color:{BLAU};font-size:40px;line-height:1.3;margin-bottom:16px">Wer war Georg Büchner?</div>{p}</div>{stift}</div>'
    )


def t13():
    # Stapel mit Festprogrammen
    s = "".join(
        f'<div class="papier" style="position:absolute;left:{-i * 5}px;top:{i * 7}px;width:600px;height:850px;transform:rotate({w}deg);box-shadow:0 2px 6px #0004"></div>'
        for i, w in ((5, 3), (4, -2.4), (3, 1.6), (2, -1), (1, 0.6))
    )
    return (
        "blau",
        f'<div style="left:292px;top:70px;transform:rotate(-8deg)">{s}{bogen(13, 600, "position:absolute;left:0;top:0")}</div>',
    )


def t14():
    # Das fertige Programm als Klappkarte, davor ein goldener Stern
    vorn = f'<div style="left:0;top:0;width:470px;height:664px;overflow:hidden;background:#fff"><img src="file://{blatt(14)}" style="width:470px;display:block"></div>'
    return "blau", (
        '<div style="left:240px;top:676px;width:760px;height:70px;border-radius:50%;background:#0009;filter:blur(26px)"></div>'
        '<div class="raum" style="perspective:1900px;perspective-origin:46% 44%"><div style="left:372px;top:34px;width:470px;height:664px;transform:rotateY(-19deg)">'
        '<div style="left:0;top:0;width:470px;height:664px;background:linear-gradient(90deg,#b9c4cc,#e9eef1);transform-origin:0 50%;transform:rotateY(38deg)"></div>'
        f'{vorn}<div style="left:0;top:0;width:470px;height:664px;background:linear-gradient(90deg,#0003,#0000 16%)"></div></div></div>'
        '<svg viewBox="0 0 100 100" style="left:168px;top:300px;width:300px;transform:rotate(-14deg);filter:drop-shadow(0 26px 22px #0008)">'
        '<defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#fff0bf"/><stop offset=".45" stop-color="#f0b83e"/><stop offset="1" stop-color="#a86f10"/></linearGradient></defs>'
        '<path d="M50 5l13 30 32 3-24 22 7 32-28-17-28 17 7-32L5 38l32-3z" fill="url(#g)"/>'
        '<path d="M50 5v49M50 54l45-16M50 54l28 38M50 54L22 92M50 54L5 38" stroke="#8a5a0c" stroke-width=".8" opacity=".55"/>'
        '<path d="M50 5l13 30-13 19zM95 38L71 60 50 54zM78 92L50 75V54zM22 92l7-32 21-6zM5 38l32-3 13 19z" fill="#fff" opacity=".22"/></svg>'
    )


def t0():
    # Kachel des Moduls: drei Druckstücke in den drei Schulfarben
    tafel = lambda x, farbe, n, d, o=0: (
        f'<div style="left:{x}px;top:0;width:390px;height:{H}px;background:{farbe};overflow:hidden">'
        f'<div style="position:absolute;left:30px;top:{330 + o}px;transform:rotate({d}deg)">{bogen(n, 330, "position:absolute;left:0;top:0")}</div></div>'
    )
    return "nacht", (
        tafel(0, "linear-gradient(#a81710,#6e0703)", 2, -6, 14)
        + tafel(390, "linear-gradient(#4db52f,#26710f)", 8, 4, -8)
        + tafel(780, "linear-gradient(#2b93bc,#125a77)", 11, -3, 10)
    )


TITEL = {
    0: t0,
    1: t1,
    2: t2,
    3: t3,
    4: t4,
    5: t5,
    6: t6,
    7: t7,
    8: t8,
    9: t9,
    10: t10,
    11: t11,
    12: t12,
    13: t13,
    14: t14,
}


def titelbilder(p, welche):
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    s = br.new_page(viewport={"width": B, "height": H}, device_scale_factor=2)
    for n in welche:
        klasse, innen = TITEL[n]()
        html = MUSTER / "titel.html"
        html.write_text(
            f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body class="{klasse}">{innen}<div class="korn"></div>',
            "utf-8",
        )
        s.goto(f"file://{html}")
        s.wait_for_timeout(250)
        roh = MUSTER / "titel.png"
        s.screenshot(path=str(roh))
        z = ZIEL / f"k-{n}.jpg"
        Image.open(roh).convert("RGB").resize((B, H), Image.LANCZOS).save(
            z, quality=84, optimize=True, progressive=True
        )
        print(z.name, z.stat().st_size // 1024, "kB")
    br.close()


# ---------- Zielbilder und Schaukasten ----------
def ohne_rand(bild, rand=70):
    """Leeren Platz unten abschneiden, aber mindestens so hoch wie breit lassen"""
    g = bild.convert("L").point(lambda v: 255 if v < 246 else 0)
    unten = (g.getbbox() or (0, 0, 0, bild.height))[3]
    return bild.crop((0, 0, bild.width, min(bild.height, max(unten + rand, round(bild.width * 0.72)))))


def speichere(bild, name, breite, q=84):
    bild = bild.convert("RGB").resize((breite, round(bild.height * breite / bild.width)), Image.LANCZOS)
    z = ZIEL / f"{name}.jpg"
    bild.save(z, quality=q, optimize=True, progressive=True)
    print(z.name, bild.size, z.stat().st_size // 1024, "kB")


def nebeneinander(bilder, spalten, abstand, farbe="#d5dbe0"):
    b, h = bilder[0].size
    z = (len(bilder) + spalten - 1) // spalten
    g = Image.new("RGB", (spalten * b + (spalten - 1) * abstand, z * h + (z - 1) * abstand), farbe)
    for i, x in enumerate(bilder):
        g.paste(x, ((i % spalten) * (b + abstand), (i // spalten) * (h + abstand)))
    return g


def naeher(bild):
    """Für den Schaukasten: Steht unten nichts, wird das Blatt etwas größer gezeigt, damit man mehr erkennt"""
    g = bild.convert("L").point(lambda v: 255 if v < 246 else 0)
    unten = g.getbbox()[3] / bild.height
    if unten > 0.78 or bild.width > bild.height:
        return bild
    b, h = bild.size
    return bild.crop((round(b * 0.09), round(h * 0.015), round(b * 0.91), round(h * 0.835)))


def ziele():
    for n in (1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14):
        x = Image.open(blatt(n)).convert("RGB")
        speichere(ohne_rand(x) if n != 9 else x, f"ziel-{n}", 1000)
        speichere(naeher(x), f"s-{n}", 256 if n != 9 else 362)
    heft = [Image.open(blatt(10, i)).convert("RGB") for i in (1, 2, 3, 4)]
    speichere(nebeneinander(heft, 2, 40), "ziel-10", 1100)
    speichere(nebeneinander(heft[:2], 2, 14), "s-10", 362)
    speichere(naeher(Image.open(blatt(12)).convert("RGB")), "s-12", 256)


# ---------- Plakate für den Drei-Sekunden-Test ----------
SCHLECHT = """<div style="width:700px;height:990px;background:#fdfbd8;padding:34px 40px;text-align:center;font-size:30px;line-height:1.3">
<p style="font-family:'Comic Relief';color:#d600a8;text-align:left">Die Schulband der GBR spielt für euch und</p>
<p style="font-family:'Liberation Mono';font-size:25px;color:#1a9a1a;text-align:right">alle sind ganz herzlich eingeladen zum</p>
<p style="font-family:Gelasio;color:#e08a00;font-size:33px">Konzert der Schulband</p>
<p style="font-family:'Liberation Serif';font-weight:700;color:#5b2ad0">mit vielen neuen Liedern aus aller Welt</p>
<div style="display:flex;justify-content:space-between;margin:8px 0"><img src="BUEHNE" style="width:190px;height:110px;object-fit:fill"><img src="BUEHNE" style="width:120px;height:150px;object-fit:fill"><img src="BUEHNE" style="width:220px;height:90px;object-fit:fill"></div>
<p style="font-family:Carlito;color:#c01414;text-align:left">Getränke gibt es von Montag bis Freitag</p>
<p style="font-family:'Comic Relief';color:#0a7fd6;text-align:right">an der Theke im Pausenhof um 17 oder 19 Uhr</p>
<p style="font-family:Gelasio;color:#8a8a8a;font-style:italic">Beginn ist am Donnerstag um 18 Uhr</p>
<p style="font-family:'Liberation Mono';font-size:25px;color:#d600a8">Einlass eine halbe Stunde vorher in der</p>
<p style="font-family:'Liberation Serif';font-weight:700;color:#1a9a1a;text-align:left">Aula und bitte nicht zu spät kommen!!!</p>
<div style="display:flex;justify-content:center;gap:40px;margin:8px 0"><img src="BUEHNE" style="width:240px;height:80px;object-fit:fill"><img src="BUEHNE" style="width:90px;height:120px;object-fit:fill"></div>
<p style="font-family:Carlito;color:#e08a00;text-align:right">Der Eintritt ist frei aber wir freuen uns</p>
<p style="font-family:'Comic Relief';color:#c01414">sehr über Spenden für neue Mikrofone</p>
<p style="font-family:Gelasio;color:#5b2ad0;text-align:left">Alle Klassen dürfen kommen auch Eltern</p>
<p style="font-family:'Liberation Mono';font-size:25px;color:#0a7fd6">und Geschwister sind immer willkommen</p>
<p style="font-family:'Liberation Serif';font-weight:700;color:#8a8a8a;text-align:right">Eure Schulband und das Technikteam</p></div>"""

GUT = f"""<div style="width:700px;height:990px;background:#fff;position:relative">
<div style="height:470px;background:{BLAU};position:relative;overflow:hidden">
<svg viewBox="0 0 700 470" style="position:absolute;inset:0"><rect x="70" y="70" width="230" height="290" fill="#fff"/><rect x="92" y="92" width="186" height="246" fill="{ROT}"/><circle cx="185" cy="190" r="62" fill="{GOLD}"/><path d="M92 338V270q46-44 93 0t93-6v74z" fill="#5e0603"/>
<rect x="340" y="110" width="290" height="210" fill="#fff"/><rect x="362" y="132" width="246" height="166" fill="{GRUEN}"/><path d="M362 298l78-104 54 62 40-44 74 86z" fill="#1f5f0e"/><circle cx="556" cy="176" r="22" fill="#fff"/></svg></div>
<div style="padding:44px 56px"><h1 style="font:700 74px/1 Gelasio;color:{TINTE};margin:0">Ausstellung</h1><p style="font:500 30px/1.3 Poppins;margin:10px 0 40px;color:#46525c">Kunst aus den 8. und 9. Klassen</p>
<p style="font:700 46px/1.25 Poppins;color:{BLAU}">Mittwoch, 15:00 Uhr</p><p style="font:500 30px/1.4 Poppins">im Foyer der Schule</p></div></div>"""


def blick(p):
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    s = br.new_page(viewport={"width": 700, "height": 990}, device_scale_factor=1.5)
    for i, t in ((1, SCHLECHT.replace("BUEHNE", f"file://{ZIEL}/buehne.jpg")), (2, GUT)):
        html = MUSTER / "blick.html"
        html.write_text(
            f'<!doctype html><meta charset="utf-8"><style>*{{margin:0;box-sizing:border-box}}</style>{t}', "utf-8"
        )
        s.goto(f"file://{html}")
        s.wait_for_timeout(200)
        s.screenshot(path=str(MUSTER / "blick.png"))
        speichere(Image.open(MUSTER / "blick.png"), f"blick-{i}", 700)
    br.close()


# ---------- Zeichnungen (SVG, Schrift als Umrisse) ----------
G = "/usr/share/fonts/truetype/google-fonts/"
DATEIEN = {"fett": G + "Poppins-Bold.ttf", "normal": G + "Poppins-Medium.ttf"}
_schriften = {}


def schrift(name):
    if name not in _schriften:
        pfad = DATEIEN.get(name)
        if not pfad or not Path(pfad).exists():
            muster = {
                "fett": "Poppins:bold",
                "normal": "Poppins:medium",
                "calibri": "Carlito",
                "calibrifett": "Carlito:bold",
                "georgia": "Gelasio:bold",
            }[name]
            pfad = subprocess.run(
                ["fc-match", "-f", "%{file}", muster], capture_output=True, text=True, check=True
            ).stdout
        t = TTFont(pfad)
        if "fvar" in t:
            from fontTools.varLib.instancer import instantiateVariableFont

            t = instantiateVariableFont(
                t, {a.axisTag: (700 if a.axisTag == "wght" else a.defaultValue) for a in t["fvar"].axes}
            )
        _schriften[name] = t, t.getGlyphSet(), t.getBestCmap(), t["head"].unitsPerEm
    return _schriften[name]


def schriftmasse(name):
    """Höhe von H und x, gemessen an den Umrissen, als Anteil der Schriftgröße"""
    from fontTools.pens.boundsPen import BoundsPen

    f, gs, cm, u = schrift(name)
    m = {}
    for k, z in (("gross", "H"), ("klein", "x")):
        pen = BoundsPen(gs)
        gs[cm[ord(z)]].draw(pen)
        m[k] = pen.bounds[3] / u
    return m


def breite(text, name, g):
    t, gs, cm, u = schrift(name)
    return sum(gs[cm[ord(z)]].width for z in text) * g / u


def text(x, y, t, name="normal", g=20, farbe=TINTE, anker="l"):
    f, gs, cm, u = schrift(name)
    k = g / u
    x -= breite(t, name, g) * {"l": 0, "m": 0.5, "r": 1}[anker]
    d = ""
    for z in t:
        n = cm[ord(z)]
        pen = SVGPathPen(gs, lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
        gs[n].draw(TransformPen(pen, (k, 0, 0, -k, x, y)))
        d += pen.getCommands()
        x += gs[n].width * k
    return f'<path fill="{farbe}" d="{d}"/>'


def svg(name, b, h, innen):
    (ZIEL / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}">{innen}</svg>\n', "utf-8"
    )
    print(f"{name}.svg", (ZIEL / f"{name}.svg").stat().st_size // 1024, "kB")


GRAU, LINIE = "#5d6973", "#b9c2ca"


def welle(x, y, b, farbe):
    n = round(b / 10)
    return (
        f'<path d="M{x:.1f} {y}'
        + "".join(f"q2.5 {-4 if i % 2 else 4} 5 0" for i in range(n * 2))
        + f'" fill="none" stroke="{farbe}" stroke-width="2.4"/>'
    )


def zeichnungen():
    # Objektkarte
    t = ""
    for y in (101, 330):
        t += f'<path d="M20 {y}H300" stroke="{LINIE}" stroke-width="1.6" stroke-dasharray="6 5"/>'
    t += text(160, 330, "E", "georgia", 330, ROT, "m")
    t += f'<path d="M300 212C350 212 330 150 372 150" fill="none" stroke="{GRAU}" stroke-width="2"/><circle cx="300" cy="212" r="5" fill="{GRAU}"/>'
    t += f'<rect x="372" y="42" width="376" height="338" rx="26" fill="#fff" stroke="{ROT}" stroke-width="2.6"/><path d="M372 112H748" stroke="{ROT}" stroke-width="2.6"/>'
    t += text(560, 86, "Zeichen „E“", "fett", 27, TINTE, "m")
    for i, (a, w) in enumerate(
        (("Schriftart", "Georgia"), ("Schriftgröße", "48 Punkt"), ("Schriftfarbe", "Rot"), ("Schriftschnitt", "fett"))
    ):
        y = 160 + i * 62
        t += text(398, y, a, "normal", 22, GRAU) + text(570, y, "=", "normal", 22, GRAU) + text(596, y, w, "fett", 22)
    t += text(485, 414, "Attribut", "normal", 19, GRAU, "m") + text(650, 414, "Wert", "normal", 19, GRAU, "m")
    svg("objektkarte", 768, 430, t)

    # Absatzmarken
    t = f'<rect x="1" y="1" width="718" height="438" rx="4" fill="#fff" stroke="{LINIE}" stroke-width="2"/>'
    marke = "#1d7ca1"

    def zeile(x, y, s, name="calibri", g=26, farbe=TINTE, ende=True, mitte=False):
        if mitte:
            x -= (breite(s, name, g) + 14) / 2
        o = ""
        for i, w in enumerate(s.split(" ")):
            if i:
                o += f'<circle cx="{x + 3.4:.1f}" cy="{y - 7}" r="2" fill="{marke}"/>'
                x += breite(" ", name, g)
            o += text(x, y, w, name, g, farbe)
            x += breite(w, name, g)
        return o + (text(x + 6, y, "¶", "calibrifett", g, marke) if ende else "")

    t += zeile(360, 66, "Basteltag für den Weihnachtsbazar", "calibrifett", 31, ROT, mitte=True)
    t += zeile(48, 128, "Liebe Eltern,")
    t += zeile(48, 184, "am Dienstag, 30. November, basteln alle 5. Klassen für den", ende=False)
    t += zeile(48, 220, "Weihnachtsbazar. Damit viele schöne Geschenke", ende=False)
    t += zeile(48, 256, "entstehen, brauchen wir Material von zu Hause.")
    t += zeile(48, 312, "Viele Grüße") + zeile(48, 366, "Ihre Klasse 5b")
    t += f'<path d="M700 160v106" stroke="{ROT}" stroke-width="3"/><path d="M690 160h10M690 266h10" stroke="{ROT}" stroke-width="3"/>'
    t += (
        f'<rect x="452" y="296" width="250" height="112" rx="8" fill="#f8eeec"/>'
        + text(470, 330, "¶", "calibrifett", 26, marke)
        + text(496, 330, "Absatzmarke", "normal", 19)
    )
    t += (
        f'<circle cx="477" cy="356" r="3" fill="{marke}"/>'
        + text(496, 362, "Leerzeichen", "normal", 19)
        + f'<path d="M477 379v18" stroke="{ROT}" stroke-width="3"/>'
        + text(496, 395, "ein Absatz", "normal", 19)
    )
    svg("absatzmarken", 720, 440, t)

    # Tabelle
    x0, y0, z = 150, 92, 64
    sp = [(0, 90, "Stand"), (90, 110, "Klasse"), (200, 200, "Angebot"), (400, 160, "Ort")]
    R = [
        ("Stand", "Klasse", "Angebot", "Ort"),
        ("1", "5a", "Dosenwerfen", "Pausenhof"),
        ("2", "6b", "Sackhüpfen", "Wiese"),
        ("3", "7c", "Torwand", "Wiese"),
    ]
    t = f'<rect x="{x0}" y="{y0}" width="560" height="{z * 4}" fill="#fff"/>'
    t += f'<rect x="{x0 + 200}" y="{y0}" width="200" height="{z * 4}" fill="#d9ecf4"/><rect x="{x0}" y="{y0 + 2 * z}" width="560" height="{z}" fill="#dbefd3"/><rect x="{x0 + 200}" y="{y0 + 2 * z}" width="200" height="{z}" fill="#ffd45c"/>'
    for i, r in enumerate(R):
        for (x, _, _), w in zip(sp, r):
            t += text(x0 + x + 14, y0 + i * z + 41, w, "calibrifett" if i == 0 else "calibri", 25)
    t += "".join(f'<path d="M{x0} {y0 + i * z}h560" stroke="{TINTE}" stroke-width="1.8"/>' for i in range(5))
    t += "".join(
        f'<path d="M{x0 + x} {y0}v{z * 4}" stroke="{TINTE}" stroke-width="1.8"/>' for x in (0, 90, 200, 400, 560)
    )
    t += (
        text(118, y0 + 2 * z + 41, "Zeile", "fett", 24, "#256f13", "r")
        + f'<path d="M124 {y0 + 2 * z + 32}h16m-8-7l8 7-8 7" fill="none" stroke="#256f13" stroke-width="3.4"/>'
    )
    t += (
        text(x0 + 300, 46, "Spalte", "fett", 24, "#17698a", "m")
        + f'<path d="M{x0 + 300} 58v20m-7-8l7 8 7-8" fill="none" stroke="#17698a" stroke-width="3.4"/>'
    )
    t += (
        text(x0 + 364, y0 + 4 * z + 62, "Zelle", "fett", 24, "#8a5a00", "m")
        + f'<path d="M{x0 + 364} {y0 + 4 * z + 36}V{y0 + 3 * z + 4}m-7 9l7-9 7 9" fill="none" stroke="#8a5a00" stroke-width="3.4"/>'
    )
    svg("tabelle", 730, 420, t)

    # Formen
    F = [
        ("Rechteck", f'<rect x="-74" y="-42" width="148" height="84" fill="{BLAU}"/>'),
        ("Quadrat", f'<rect x="-46" y="-46" width="92" height="92" fill="{GRUEN}"/>'),
        ("Kreis", f'<circle r="50" fill="{ROT}"/>'),
        ("Stern", f'<path d="M0-54l15 34 37 4-28 25 8 37L0 27l-32 19 8-37-28-25 37-4z" fill="{GOLD}"/>'),
        ("Kreuz", f'<path d="M-17-50h34v33h33v34H17v33h-34V17h-33v-34h33z" fill="{ROT}"/>'),
        ("Pfeil", f'<path d="M0-54l44 46H20v60h-40V-8h-24z" fill="{TINTE}"/>'),
    ]
    t = ""
    for i, (n, f) in enumerate(F):
        x, y = 120 + (i % 3) * 240, 96 + (i // 3) * 210
        t += f'<g transform="translate({x} {y})">{f}</g>' + text(x, y + 92, n, "normal", 21, TINTE, "m")
        if i == 1:
            P = [(a, c) for a in (-46, 0, 46) for c in (-46, 0, 46) if a or c]
            t += f'<rect x="{x - 46}" y="{y - 46}" width="92" height="92" fill="none" stroke="{TINTE}" stroke-width="1.6"/>'
            t += "".join(
                f'<circle cx="{x + a}" cy="{y + c}" r="6" fill="#fff" stroke="{TINTE}" stroke-width="1.8"/>'
                for a, c in P
            )
    svg("formen", 720, 420, t)

    # Rechtschreibhilfe
    t = f'<rect x="1" y="1" width="718" height="438" rx="4" fill="#fff" stroke="{LINIE}" stroke-width="2"/>'

    def satz(x, y, teile, g=27):
        o = ""
        for w, art in teile:
            b = breite(w, "calibri", g)
            o += text(x, y, w, "calibri", g)
            if art == "rot":
                o += welle(x, y + 7, b, "#d62b1f")
            if art == "blau":
                o += (
                    f'<path d="M{x:.1f} {y + 6}h{b:.1f}M{x:.1f} {y + 11}h{b:.1f}" stroke="#1d6fd1" stroke-width="2.2"/>'
                )
            x += b
        return o

    t += satz(44, 66, [("Zum Sommerfest bauten fast alle ", ""), ("Klasen", "rot"), (" einen Stand auf.", "")])
    t += satz(44, 336, [("Am Torwandstand ", ""), ("bildeten sich", "blau"), (" eine lange Schlange.", "")])
    x, y = 380, 86
    t += f'<rect x="{x + 4}" y="{y + 6}" width="292" height="196" rx="6" fill="#17212b" opacity=".14"/><rect x="{x}" y="{y}" width="292" height="196" rx="6" fill="#fff" stroke="{LINIE}" stroke-width="1.6"/>'
    t += f'<rect x="{x + 6}" y="{y + 8}" width="280" height="42" rx="4" fill="#d9ecf4"/>'
    for i, w in enumerate(("Klassen", "Kassen")):
        t += text(x + 24, y + 37 + i * 44, w, "calibrifett", 25)
    t += (
        f'<path d="M{x + 10} {y + 104}h272" stroke="{LINIE}" stroke-width="1.6"/>'
        + text(x + 24, y + 136, "Alle ignorieren", "calibri", 23)
        + text(x + 24, y + 176, "Zum Wörterbuch hinzufügen", "calibri", 21)
    )
    t += f'<path d="M{x + 178} {y + 22}l24 22-11 1 6 13-6 3-6-13-7 7z" fill="{TINTE}" stroke="#fff" stroke-width="2"/>'
    t += text(44, 400, "Rot: Wort unbekannt", "normal", 19, "#b3180d") + text(
        676, 400, "Blau: Grammatik prüfen", "normal", 19, "#1a5fb4", "r"
    )
    svg("korrektur", 720, 440, t)


def main():
    a = sys.argv[1:]
    was = a[0] if a else ""
    with sync_playwright() as p:
        if was in ("", "ziel"):
            ziele()
            blick(p)
        if was in ("", "zeichnungen"):
            zeichnungen()
        if was in ("", "titel"):
            titelbilder(p, [int(x) for x in a[1:]] or list(TITEL))


if __name__ == "__main__":
    main()

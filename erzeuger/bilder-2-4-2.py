"""Bilder für Modul 2.4.2 (Filomena spinnt): Filomena, Titelbilder und Szenen am Olympiaberg.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-4-2.py               alles
                               python3 erzeuger/bilder-2-4-2.py i242-3 dach   nur diese Bilder

Ergebnis:
  bilder/informatik/i242.svg, i242-1.svg …   Titelbilder der Kacheln
  bilder/filomena/*.svg                      Szenen und Gegenstände
  bilder/figuren/filomena*.svg               Filomena einzeln

Die Bausteine kommen aus bilder-2-4-1.py und den Dateien, die dort geladen werden. Kurze Namen von dort:
P Pfad, L Linie, ci Kreis, ell Ellipse, r Rechteck, txt Text, Gr Gruppe, an(x, y, k, …) an eine Stelle setzen.
Jedes Tier steht mit der Mitte seiner Füße auf dem Punkt (x, y), k ist der Maßstab.
modell(…) malt ein 3D-Modell mit demselben Programm wie die Webseite (js/modell).
"""

# ruff: noqa: F821 (viele Namen kommen erst beim Laden von bilder-2-4-1.py dazu)
import base64
import importlib.util
import json
import math
import sys
from pathlib import Path

_dazu242 = sys.argv[1:]
sys.argv = ["x", "nichts"]
_s = importlib.util.spec_from_file_location("bilder241", Path(__file__).with_name("bilder-2-4-1.py"))
_m = importlib.util.module_from_spec(_s)
_s.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.argv = ["x"] + _dazu242
nur = _dazu242
ORDNER = Path("bilder/filomena")
TITEL, TEILE, FIGUREN = {}, {}, {}

titel = lambda name: merke(TITEL, name)
teil = lambda name, b=520, h=420: merke(TEILE, name, b, h)
# Figuren einzeln: Ausschnitt x, y, Breite, Höhe
figur = lambda name, *k: merke(FIGUREN, name, *k)

ROT_X, GRUEN_Y, BLAU_Z = "#d3261b", "#2f8f17", "#1763c6"  # Achsen x, y, z wie in Onshape
FADEN = "#35a7d8"


# ================= Filomena, die Koordinatenkreuzspinne =================
SPINNE, SPINNE_D, SPINNE_H, SPINNE_B = "#f59a2f", "#c96a14", "#ffd59a", "#8f4710"
SCHUHE = (SCHULGRUEN, SCHULROT, SCHULBLAU)


def turnschuh(x, y, farbe, s=1, w=0, k=1):
    """Turnschuh, die Spitze zeigt nach s, (x, y) ist der Knöchel"""
    b = P("M-6 -8C-7 -3 -8 2 -8 6H15C17 0 9 -2 6 -8Z", farbe, 3.2)
    b += P("M-9 5H16Q17 11 12 11H-6Q-10 11 -9 5Z", "#fff", 2.8) + L("M3 -4l5 3M0 -1l5 3", 2, "#fff")
    return Gr(f"translate({x} {y}) rotate({w}) scale({s * k} {k})", b)


def spinnenbein(d, dick=7.5):
    """Bein mit hellen Ringen"""
    return L(d, dick + 6) + L(d, dick, SPINNE) + L(d, dick, SPINNE_H, 'stroke-dasharray="5 15" stroke-linecap="butt"')


def achsenkreuz(k=1, w=3.4):
    """Kreuz auf dem Rücken: x rot, y grün, z blau, so wie in Onshape bei der isometrischen Ansicht"""
    b = ""
    for (x, y), f in (((25, 14.4), ROT_X), ((25, -14.4), GRUEN_Y), ((0, -30), BLAU_Z)):
        q = math.hypot(x, y)
        ux, uy = x / q, y / q
        pf = f"M{x + ux * 7:.1f} {y + uy * 7:.1f}L{x - uy * 5.5:.1f} {y + ux * 5.5:.1f}L{x + uy * 5.5:.1f} {y - ux * 5.5:.1f}Z"
        b += L(f"M0 0L{x} {y}", w + 5, "#fff") + P(pf, "#fff", 5, "#fff")
        b += L(f"M0 0L{x} {y}", w, f) + P(pf, f, 1, f)
    b += ci(0, 0, 4.4, "#fff", 2.4)
    return Gr(f"scale({k})", b)


# Arme (vorderes Beinpaar): Weg von der Schulter bis zur Spitze für die rechte Seite im Bild
SPINNENARM = {
    "winkt": "M30 -70C52 -78 70 -90 66 -116Q64 -132 76 -142",
    "zeigt": "M30 -68C52 -84 70 -88 82 -80Q94 -72 110 -84",
    "hoch": "M30 -74C52 -86 66 -108 60 -134Q58 -148 66 -160",
    "vor": "M34 -62C60 -74 72 -56 58 -42Q50 -34 34 -36",
    "huefte": "M30 -66C60 -90 82 -66 66 -46Q58 -36 46 -40",
    "haelt": "M30 -66C54 -84 72 -80 78 -64Q82 -54 94 -58",
}


def armende(pose):
    z = SPINNENARM[pose].replace("Q", " ").replace("C", " ").replace("M", " ").split()
    return float(z[-2]), float(z[-1])


def filomena(x, y, k=1, arme=("huefte", "winkt"), haelt=("", ""), blick=(0, 0), mund="froh", spiegel=False, vorn="", hinten="", band=True, brille=False, seil=0, beine=True, kopf=0):
    """Filomena von vorne. arme: links und rechts im Bild, siehe SPINNENARM. haelt: Zeichnung an der Spitze des Arms.
    seil: So lang ist der Faden, an dem sie hängt (0 = sie steht)."""
    b = hinten
    if seil:
        b += L(f"M0 -168V{-168 - seil}", 6, "#fff") + L(f"M0 -168V{-168 - seil}", 2.6, FADEN)
    # Hinterleib mit Achsenkreuz
    b += P("M0 -172C34 -172 56 -146 55 -114C54 -84 30 -66 0 -66S-54 -84 -55 -114C-56 -146 -34 -172 0 -172Z", SPINNE, 4.6)
    b += P("M-52 -104C-50 -132 -40 -156 -18 -167C-40 -164 -55 -142 -55 -114C-55 -108 -54 -106 -52 -104Z", SPINNE_D, 0)
    b += "".join(ell(sx, sy, a, c, SPINNE_H, 0) for sx, sy, a, c in ((-32, -132, 5, 7), (-38, -112, 4, 6), (38, -146, 4, 5.5), (44, -112, 3.4, 5)))
    b += Gr("translate(-9 -124)", achsenkreuz(0.98))
    # Drei Beinpaare zum Stehen, von hinten nach vorne
    if beine:
        for i, (d, fx, fy) in enumerate(
            (
                ("M30 -66C62 -106 92 -92 94 -52Q95 -26 98 -14", 98, -11),
                ("M28 -56C54 -84 74 -72 74 -42Q74 -20 72 -12", 72, -9),
                ("M20 -46C38 -60 50 -50 48 -32Q46 -18 42 -10", 42, -7),
            )
        ):
            for s in (-1, 1):
                b += Gr(f"scale({s} 1)", spinnenbein(d))
                b += turnschuh(s * fx, fy, SCHUHE[(i + (s > 0)) % 3], s, 0, 0.94 + i * 0.04)
    else:
        # Beim Hängen baumeln die Beine
        for i, d in enumerate(("M30 -66C66 -92 84 -70 78 -44", "M28 -56C58 -66 66 -44 56 -22", "M20 -46C38 -44 40 -24 30 -6")):
            for s in (-1, 1):
                z = d.replace("C", " ").replace("M", " ").split()
                b += Gr(f"scale({s} 1)", spinnenbein(d)) + turnschuh(s * float(z[-2]), float(z[-1]) + 3, SCHUHE[(i + (s > 0)) % 3], s, 24, 0.9)
    # Arme: hinter dem Kopf angesetzt, nur beim Halten vor dem Bauch liegen sie davor
    arm = {}
    for s, a, h in ((-1, arme[0], haelt[0]), (1, arme[1], haelt[1])):
        if not a:
            continue
        ax, ay = armende(a)
        z = Gr(f"scale({s} 1)", spinnenbein(SPINNENARM[a]))
        z += (Gr(f"translate({s * ax} {ay})", h) if h else "") + ci(s * ax, ay, 6, SPINNE_D, 3)
        arm[a == "vor"] = arm.get(a == "vor", "") + z
    b += arm.get(False, "")
    # Kopf
    t = P("M0 -100C28 -100 43 -82 42 -62C41 -40 22 -28 0 -28S-41 -40 -42 -62C-43 -82 -28 -100 0 -100Z", SPINNE, 4.6)
    t += P("M0 -58C18 -58 30 -52 29 -44C27 -34 14 -31 0 -31S-27 -34 -29 -44C-30 -52 -18 -58 0 -58Z", SPINNE_H, 0)
    for s in (-1, 1):
        t += ci(s * 33, -76, 5.2, "#fff", 2.6) + ci(s * 33 + s, -76, 2.5, "#160b05", 0)
        t += ci(s * 15, -69, 14.5, "#fff", 3.6)
        t += ci(s * 15 + blick[0] - s * 2, -68 + blick[1], 7.6, "#160b05", 0) + ci(s * 15 + blick[0] - s * 2 - 2.4, -71 + blick[1], 2.6, "#fff", 0)
    if mund == "offen":
        t += P("M-13 -48Q0 -43 13 -48Q13 -33 0 -32Q-13 -33 -13 -48Z", "#8c1f14", 3) + P("M-8 -46.500L-5.500 -40L-3 -45.500ZM8 -46.500L5.500 -40L3 -45.500Z", "#fff", 1.6)
    elif mund == "streng":
        t += L("M-10 -42Q0 -47 10 -42", 3.2)
    elif mund == "denkt":
        t += L("M-6 -42Q2 -46 9 -41", 3.2)
    else:
        t += L("M-13 -47Q0 -34 13 -47", 3.4) + P("M-6.500 -42L-4.500 -36L-2 -40.500ZM6.500 -42L4.500 -36L2 -40.500Z", "#fff", 1.8)
    t += "".join(ell(s * 28, -53, 5, 3.4, "#f06b3c", 0) for s in (-1, 1))
    if band:
        t += P("M-36 -89Q0 -105 36 -89L38 -80Q0 -96 -38 -80Z", SCHULBLAU, 3.6) + P("M-9 -97.500Q0 -99.500 9 -97.500L9 -89.500Q0 -91.500 -9 -89.500Z", "#fff", 0)
    if brille:
        t += "".join(ci(s * 15, -69, 16.5, "none", 3, SCHULROT) for s in (-1, 1)) + L("M-32 -73L-41 -78M32 -73L41 -78", 3, SCHULROT)
    b += Gr(f"rotate({kopf} 0 -40)", t) + arm.get(True, "")
    return an(x, y, k, b + vorn, spiegel)


def filomena_druckt(x, y, k=1, faden=FADEN, seil=0, blick=(0, 0)):
    """Filomena bei der Arbeit, von der Seite. Der Faden kommt aus der Spitze des Hinterleibs, sie liegt bei (x, y)."""
    b = L(f"M6 -92V{-92 - seil}", 2.6, faden) if seil else ""
    for d in ("M22 -58C40 -86 62 -80 66 -56", "M28 -52C52 -66 66 -50 62 -32", "M8 -66C10 -96 -8 -104 -26 -96", "M-2 -60C-12 -86 -34 -88 -46 -72"):
        b += spinnenbein(d, 5.6)
    # Hinterleib wie ein Tropfen, die Spitze zeigt nach unten
    b += L("M0 0V-12", 4, faden)
    b += P("M0 -8C-6 -14 -30 -24 -33 -48C-35 -70 -16 -84 4 -82C24 -80 34 -62 28 -44C22 -26 8 -14 0 -8Z", SPINNE, 4)
    b += P("M-4 -13C-12 -20 -29 -30 -30 -50C-30 -62 -24 -72 -14 -77C-24 -62 -24 -34 -4 -13Z", SPINNE_D, 0)
    b += Gr("translate(-6 -44)", achsenkreuz(0.62, 3.6))
    # Kopf rechts, schaut nach unten auf die Arbeit
    b += P("M34 -84C50 -84 58 -72 56 -58C54 -44 42 -38 30 -42C18 -46 14 -58 18 -70C21 -80 27 -84 34 -84Z", SPINNE, 4)
    b += P("M20 -78Q36 -92 53 -78L56 -70Q38 -84 18 -70Z", SCHULBLAU, 3)
    for ax in (30, 46):
        b += ci(ax, -62, 8, "#fff", 2.8) + ci(ax + blick[0], -59 + blick[1], 4.2, "#160b05", 0) + ci(ax - 1.4 + blick[0], -60.500 + blick[1], 1.4, "#fff", 0)
    b += L("M34 -49Q39 -45 44 -49", 2.6)
    for i, (d, fx, fy) in enumerate((("M18 -50C34 -34 34 -18 24 -8", 24, -8), ("M-10 -44C-34 -40 -44 -22 -38 -8", -38, -8))):
        b += spinnenbein(d, 5.6)
    for i, (fx, fy, w) in enumerate(((66, -54, 30), (62, -30, 24), (24, -10, 0), (-38, -10, 0), (-46, -70, -20), (-27, -95, -30))):
        s = 1 if fx > 0 else -1
        b += turnschuh(fx, fy + 2, SCHUHE[i % 3], s, w, 0.62)
    return an(x, y, k, b)


@figur("filomena", -124, -180, 248, 188)
def _():
    return filomena(0, 0)


@figur("filomena-druckt", -62, -112, 144, 118)
def _():
    return filomena_druckt(0, 0)


@figur("filomena-zeigt", -124, -180, 248, 188)
def _():
    return filomena(0, 0, 1, ("huefte", "zeigt"), blick=(2, 1), mund="offen")


@figur("filomena-denkt", -124, -180, 248, 188)
def _():
    return filomena(0, 0, 1, ("huefte", "vor"), blick=(3, -5), mund="denkt", brille=True)


@figur("filomena-haengt", -100, -250, 200, 262)
def _():
    return filomena(0, 0, 1, ("winkt", "hoch"), seil=90, beine=False, mund="offen")


# ================= 3D-Modelle: gemalt mit js/modell, so wie auf der Webseite =================
_SEITE3D = None


def _maler():
    """Öffnet einmal einen unsichtbaren Browser mit den Programmen der Webseite"""
    global _SEITE3D
    if _SEITE3D is None:
        import atexit

        from playwright.sync_api import sync_playwright

        pw = sync_playwright().start()
        br = pw.chromium.launch(channel="chrome", args=["--no-sandbox"])
        atexit.register(lambda: (br.close(), pw.stop()))
        _SEITE3D = br.new_page()
        _SEITE3D.set_content("<canvas id='c'></canvas>")
        _SEITE3D.add_script_tag(content="var THEMEN={i242:{}};")
        for f in ("js/modell/bauen.js", "js/modell/maler.js", "inhalte/informatik/modul-2-4-2.js"):
            _SEITE3D.add_script_tag(content=(Path(SEITE) / f).read_text("utf-8"))
        _SEITE3D.evaluate(
            """() => { window.bild = o => {
          const T = THEMEN.i242.teile;
          const plan = o.js ? new Function("T", "return " + o.js)(T) : o.plan || T[o.teil].plan;
          const m = BAUEN.baue(plan, { bis: o.bis ?? undefined, fein: o.fein || 96 });
          if (o.platte) {
            // So hinlegen wie druckteile-2-4-2.py: auf Wunsch auf den Rücken, dann mit der Mitte auf den Nullpunkt
            const um = o.platte == "liegt" ? ([x, y, z]) => [x, z, -y] : p => p;
            m.flaechen = m.flaechen.map(f => ({ ...f, p: f.p.map(um), n: um(f.n), N: f.N && f.N.map(um) }));
            const g = BAUEN.grenzen(m);
            const d = [(g[0][0] + g[0][1]) / 2, (g[1][0] + g[1][1]) / 2, g[2][0]];
            m.flaechen = m.flaechen.map(f => {
              const p = f.p.map(q => q.map((v, i) => v - d[i]));
              return { ...f, p, w: f.n[0] * p[0][0] + f.n[1] * p[0][1] + f.n[2] * p[0][2] };
            });
          }
          const art = f => (o.art ? o.art[f.s.i] ?? 0 : 0);
          const netz = BAUEN.netz(m, art);
          const blick = { dreh: o.dreh, kipp: o.kipp };
          const { r, u } = MALER.kamera(blick);
          const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
          const g = BAUEN.grenzen(m);
          const E = [];
          for (const x of g[0]) for (const y of g[1]) for (const z of g[2]) {
            E.push([x, y, z]);
            if (o.schatten) E.push([x + (z - g[2][0]) * 0.42, y + (z - g[2][0]) * 0.3, g[2][0]]);
          }
          const X = E.map(p => mal(p, r)), Y = E.map(p => -mal(p, u));
          const rand = 9 / o.s;
          const [x0, x1, y0, y1] = [Math.min(...X) - rand, Math.max(...X) + rand, Math.min(...Y) - rand, Math.max(...Y) + rand];
          const s = o.s * o.scharf;
          const c = document.createElement('canvas');
          c.width = Math.ceil((x1 - x0) * s); c.height = Math.ceil((y1 - y0) * s);
          MALER.male(c.getContext('2d'), netz, { b: c.width, h: c.height, blick, mitte: [0, 0, 0], s, ort: [-x0 * s, -y0 * s], farben: o.farben, boden: o.schatten ? g[2][0] : null, bisZ: o.bisZ ?? undefined, dick: o.dick * o.scharf });
          return [c.toDataURL('image/png'), x0 * o.s, y0 * o.s, (x1 - x0) * o.s, (y1 - y0) * o.s];
        }; }"""
        )
    return _SEITE3D


BLAU3 = "#35a7d8"
_MODELLE = {}


class Modell:
    """3D-Modell als Bild. teil: Name aus inhalte/informatik/modul-2-4-2.js oder plan: eigener Bauplan.
    js: Bauplan als JavaScript, T sind alle Teile. platte: "steht" oder "liegt" (auf dem Rücken), so wie auf der Druckplatte
    s: Bildpunkte je mm, dreh und kipp wie in js/modell/maler.js, farben: Liste, art: zu jedem Schritt die Nummer der Farbe.
    m.bild(x, y) setzt den Ursprung des Modells auf (x, y), m.p((x, y, z)) rechnet einen Punkt im Raum um."""

    def __init__(self, teil=None, s=1.6, dreh=45, kipp=35.264, farben=None, farbe=BLAU3, schatten=False, plan=None, bis=None, bisZ=None, art=None, dick=3.6, scharf=3, fein=96, **dazu):
        self.o = dict(teil=teil, plan=plan, s=s, dreh=dreh, kipp=kipp, farben=farben or [farbe], schatten=schatten, bis=bis, bisZ=bisZ, art=list(art) if art else None, dick=dick, scharf=scharf, fein=fein, **dazu)
        a, b = math.radians(dreh), math.radians(kipp)
        self.r = (math.cos(a), math.sin(a), 0)
        self.u = (-math.sin(b) * math.sin(a), math.sin(b) * math.cos(a), math.cos(b))

    def p(self, q):
        s = self.o["s"]
        return s * sum(i * j for i, j in zip(q, self.r)), -s * sum(i * j for i, j in zip(q, self.u))

    def daten(self):
        k = json.dumps(self.o, sort_keys=True)
        if k not in _MODELLE:
            import io

            from PIL import Image

            url, *lage = _maler().evaluate("o => bild(o)", self.o)
            m = Image.open(io.BytesIO(base64.b64decode(url.split(",")[1]))).convert("RGBA")
            aus = io.BytesIO()
            m.save(aus, "WEBP", lossless=True, quality=100, method=6)
            _MODELLE[k] = ("data:image/webp;base64," + base64.b64encode(aus.getvalue()).decode(), *lage)
        return _MODELLE[k]

    def bild(self, x=0, y=0, w=0):
        url, a, b, c, d = self.daten()
        z = f' transform="rotate({w} {x} {y})"' if w else ""
        return f'<image href="{url}" x="{x + a:.1f}" y="{y + b:.1f}" width="{c:.1f}" height="{d:.1f}"{z}/>'

    def mitte(self, x, y, w=0):
        """Die Mitte des Bildes kommt auf (x, y)"""
        _, a, b, c, d = self.daten()
        return self.bild(x - a - c / 2, y - b - d / 2, w)

    def steht(self, x, y, w=0):
        """Das Bild steht mit seiner Unterkante auf y, die Mitte liegt bei x"""
        _, a, b, c, d = self.daten()
        return self.bild(x - a - c / 2, y - b - d, w)

    def ab(self, x, y):
        """Wie steht(), gibt aber eine Funktion zurück, die Punkte im Raum in Bildpunkte umrechnet"""
        _, a, b, c, d = self.daten()
        ox, oy = x - a - c / 2, y - b - d
        return lambda *q: (self.p(q)[0] + ox, self.p(q)[1] + oy)


def modell(teil, x, y, **o):
    return Modell(teil, **o).steht(x, y)


# ================= Bausteine für die Szenen =================
GRUEN3, ROT3, GOLD3, ORANGE3 = "#4fb12f", "#d8443a", "#ffd21f", "#ff7f2e"


def park(y=206, turm_=None, dach=None, huegel=True):
    """Olympiapark: Himmel, Hügel, dazu auf Wunsch Olympiaturm (x, Größe) und Zeltdach (x, Größe)"""
    b = W(HIMMEL_)
    if huegel:
        b += P(f"M-10 {y - 18}Q70 {y - 66} 170 {y - 44}T400 {y - 30}V{y + 20}H-10Z", "#c2e3a4", 3)
    if turm_:
        b += olympiaturm(turm_[0], y - 22, turm_[1])
    if dach:
        b += zeltdach(dach[0], y - 8, dach[1])
    return b + boden(y, WIESE_)


def platte3(x, y, B=150, T=90, s=1, n=6):
    """Druckplatte in Schrägansicht, (x, y) ist die Mitte"""
    ux, uy, vx, vy = 0.707 * s, 0.408 * s, 0.707 * s, -0.408 * s
    q = lambda a, c: f"{x + a * ux + c * vx:.1f} {y + a * uy + c * vy:.1f}"
    b = P(f"M{q(-B / 2, -T / 2)}L{q(B / 2, -T / 2)}L{q(B / 2, T / 2)}L{q(-B / 2, T / 2)}Z", "#4b565c", 4)
    g = "".join(f"M{q(-B / 2 + i * B / n, -T / 2)}L{q(-B / 2 + i * B / n, T / 2)}" for i in range(1, n))
    m = round(n * T / B)
    g += "".join(f"M{q(-B / 2, -T / 2 + i * T / m)}L{q(B / 2, -T / 2 + i * T / m)}" for i in range(1, m))
    return b + L(g, 1.4, "#7d8a91")


def spule(x, y, k=1, farbe=FADEN):
    """Rolle mit Faden für den Drucker"""
    b = ell(17, 0, 13, 34, "#33424b", 4) + r(-2, -34, 20, 68, "#33424b", 0, 0)
    b += P("M-2 -27H16V27H-2Z", farbe, 0) + L("M2 -27V27M7 -27V27M12 -27V27", 1.6, "#1b6f96")
    b += ell(-2, 0, 13, 34, "#4b5f6b", 4) + ell(-2, 0, 5, 12, "#fff", 3.4)
    return an(x, y, k, b)


def welle3(x, y, n=3, a=8):
    return "".join(L(f"M{x + i * a} {y}q{a / 2} -5 {a} 0", 3, "#111") for i in range(n))


def schwung(x, y, q, w1, w2, c="#111", w=3.4):
    """Bogen als Bewegungslinie, Winkel in Grad"""
    p1, p2 = [(x + q * math.cos(math.radians(a)), y + q * math.sin(math.radians(a))) for a in (w1, w2)]
    return L(f"M{p1[0]:.1f} {p1[1]:.1f}A{q} {q} 0 0 1 {p2[0]:.1f} {p2[1]:.1f}", w, c)


def zeichen_plus(x, y, q=22, minus=False):
    f = ROT3 if minus else GRUEN3
    b = ci(x, y, q, "#fff", 4.4) + L(f"M{x - q * 0.5} {y}H{x + q * 0.5}" + ("" if minus else f"M{x} {y - q * 0.5}V{y + q * 0.5}"), q * 0.42 + 5)
    return b + L(f"M{x - q * 0.5} {y}H{x + q * 0.5}" + ("" if minus else f"M{x} {y - q * 0.5}V{y + q * 0.5}"), q * 0.42, f)


def podest_bunt(s=1.1, **o):
    """Podest in den Schulfarben. Drei eigene Körper, damit jede Fläche ihre Farbe behält."""
    plan = [
        {"tu": "austragen", "auf": "oben", "form": {"rechteck": [a, 0, a + 30, 30]}, "tiefe": h, "was": "neu"}
        for a, h in ((30, 30), (0, 20), (60, 12))
    ]
    return Modell(plan=plan, s=s, farben=[SCHULGRUEN, "#2b8fb8", "#c4302a"], art=[0, 1, 2], **o)



# ================= Titelbilder =================
@titel("i242")
def _():
    b = park(206) + zeltdach(292, 92, 1.1)
    m = Modell("tor", 1.75, bisZ=41, farbe=FADEN, schatten=True)
    w = m.ab(176, 226)
    b += platte3(*w(30, -10, 0), 128, 78) + m.steht(176, 226)
    b += filomena(316, 246, 0.72, ("zeigt", "winkt"), blick=(-3, 3), mund="offen")
    d = f"M238 186Q216 136 {w(36, -10, 41)[0]:.0f} {w(36, -10, 41)[1]:.0f}"
    return b + L(d, 6, "#fff") + L(d, 3, FADEN)


@titel("i242-1")
def _():
    b = W("#fdf0d2") + tischplatte(200)
    b += spule(66, 166, 1.02)
    b += L("M66 132Q110 74 206 88Q236 92 246 104", 7, "#fff") + L("M66 132Q110 74 206 88Q236 92 246 104", 3.4, FADEN)
    m = Modell("startklotz", 1.7, bisZ=26, schatten=True)
    b += platte3(*m.ab(262, 222)(30, 15, 0), 124, 86) + m.steht(262, 222)
    return b + filomena_druckt(262, 160, 0.98)


@titel("i242-2")
def _():
    b = karopapier(farbe="#f7fbfd")
    # Karls Pfeil: noch blau und ganz schief
    p = "M26 150L128 142L122 110L206 164L134 220L132 184L30 190Z"
    b += P(p, "#d3dde3", 0) + L(p, 5.5, "#1763e0")
    b += "".join(ci(x, y, 6, "#fff", 3, "#1763e0") for x, y in ((128, 142), (122, 110), (206, 164), (134, 220), (132, 184), (30, 190))) + ci(26, 150, 7, GOLD, 3)
    b += L("M12 144q-6 6 0 12M12 184q-6 6 0 12M216 150q8 10 2 24M108 104q8 -8 20 -6", 3)
    b += txt(76, 134, "?", 24, "#1763e0") + txt(184, 226, "?", 24, "#1763e0")
    return b + filomena(306, 246, 0.8, ("zeigt", "huefte"), blick=(-3, 2), mund="streng")


@titel("i242-3")
def _():
    b = W("#e3f3e0") + tischplatte(212, "#d8b98f")
    m = Modell("rampe", 2.0, schatten=True)
    # Links die flache Skizze auf ihrer Ebene, rechts daneben der Körper
    b += P("M16 112L96 158V238L16 192Z", "#cfe8c4", 3.4, GRUEN_Y) + P("M28 132V184L84 216Z", "#9fb3bd", 4.4)
    b += pfeil(102, 186, 128, 172, "#ff9d2e", 7) + m.steht(212, 238)
    x, y = m.ab(212, 238)(4, -15, 25)
    b += murmel(x + 4, y - 9, 11) + L(f"M{x - 16} {y - 22}q7 -6 14 -2M{x - 20} {y - 11}q6 -5 11 -2", 3)
    return b + filomena(330, 246, 0.66, ("huefte", "vor"), blick=(-3, -4), mund="denkt", brille=True)


@titel("i242-4")
def _():
    b = W("#fdeccb") + boden(214, "#e5b87c")
    for l, y, f in ((120, 162, FADEN), (80, 203, ORANGE3), (45, 243, GRUEN3)):
        plan = [{"tu": "austragen", "auf": "rechts", "form": {"punkte": [[0, 0], [24, 0], [24, 12], [21, 12], [21, 3], [3, 3], [3, 12], [0, 12]]}, "tiefe": l}]
        m = Modell(plan=plan, s=1.5, dreh=14, kipp=30, farbe=f)
        _, a, c, B, H = m.daten()
        b += m.bild(20 - a, y - c - H) + r(30 + B, y - 30, 50, 27, "#fff", 8, 3.6) + txt(55 + B, y - 10, str(l), 19, "#1763e0")
    return b + burgi(328, 248, 0.84, ("huefte", "hoch"), blick=(-3, 2), mund="offen")


@titel("i242-5")
def _():
    b = park(210, (356, 0.5))
    b += Modell("tor", 2.05, schatten=True).steht(188, 238)
    # Das herausgeschnittene Stück
    k = Modell(plan=[{"tu": "austragen", "auf": "oben", "form": {"rechteck": [0, 0, 24, 20]}, "tiefe": 28}], s=1.75, farbe="#f0655a")
    b += k.steht(58, 238, -14) + pfeil(128, 210, 98, 206, "#ff9d2e", 6) + zeichen_plus(278, 124, 20) + zeichen_plus(50, 142, 20, True)
    return b + filomena(326, 246, 0.6, ("zeigt", "winkt"), blick=(-3, 0), mund="offen")


@titel("i242-6")
def _():
    b = park(196, (352, 0.62), (250, 0.6))
    for x, y, s, f in ((92, 214, 1.5, ORANGE3), (304, 236, 1.75, GRUEN3), (200, 242, 2.1, FADEN)):
        m = Modell("pyramide", s, farbe=f, schatten=True)
        b += m.steht(x, y)
        u, v = m.ab(x, y)(0, 0, 45)
        b += L(f"M{u:.0f} {v:.0f}v-20", 3.6) + P(f"M{u + 1:.0f} {v - 20:.0f}l20 6l-20 7Z", ROT3, 2.8)
    return b + karl_steht(118, 246, 0.6, "zeigt") + murmel(262, 238, 8, GRUEN_)


@titel("i242-7")
def _():
    b = W("#ffe6d0") + boden(208, "#8f9aa1")
    b += L("M-6 240H400", 5, "#fff", 'stroke-dasharray="34 22"')
    for x, y, s in ((44, 196, 1.25), (112, 214, 1.75), (196, 240, 2.5)):
        b += Modell("huetchen", s, dreh=30, kipp=20, farbe=ORANGE3, schatten=True).steht(x, y)
    b += filomena(318, 232, 0.7, ("winkt", "hoch"), seil=150, beine=False, mund="offen")
    return b + "".join(schwung(318, 178, q, a, c) for q, a, c in ((64, 150, 200), (76, 158, 192), (64, -20, 30), (76, -12, 22)))


@titel("i242-8")
def _():
    b = W("#e2ecf7") + tischplatte(206)
    b += "".join(funkel(x, y, q) for x, y, q in ((76, 134, 11), (206, 122, 13), (52, 186, 8), (222, 184, 8)))
    m = Modell("pokal", 2.35, dreh=30, kipp=16, farbe=GOLD3, schatten=True)
    x, y = m.ab(150, 240)(0, 0, 60)
    b += murmel(x, y - 12, 19) + m.steht(150, 240)
    return b + burgi(312, 246, 0.92, ("zeigt", "hoch"), blick=(-3, 0), mund="offen")


@titel("i242-9")
def _():
    b = park(188)
    b += aus_figuren("heinz", 296, 214, 0.92)
    m = Modell("startblock", 1.85, dreh=30, kipp=30, schatten=True)
    b += m.steht(176, 240)
    ox, oy = 0, 0
    _, a, c, B, H = m.daten()
    ux, uy = 176 - a - B / 2, 240 - c - H
    for i, f in enumerate(("#e8483b", BLAU_, GRUEN_, "#8a4fc4")):
        px, py = m.p((15 + 22 * i, -12, 20))
        b += murmel(ux + px, uy + py, 14.6, f)
    return b


@titel("i242-10")
def _():
    b = W("#fff3cf") + "".join(P(f"M200 236L{200 + 420 * math.cos(math.radians(a))} {236 + 420 * math.sin(math.radians(a))}L{200 + 420 * math.cos(math.radians(a + 9))} {236 + 420 * math.sin(math.radians(a + 9))}Z", "#ffe7a3", 0) for a in range(180, 360, 18))
    b += boden(214, WIESE_)
    m = podest_bunt(2.0, dreh=18, kipp=16)
    _, a, c, B, H = m.daten()
    ux, uy = 206 - a - B / 2, 246 - c - H
    b += m.bild(ux, uy)
    wo = lambda x, z: tuple(p + q for p, q in zip((ux, uy), m.p((x, 14, z))))
    q = wo(15, 20)
    b += burgi(q[0], q[1] + 2, 0.44, ("huefte", "hoch"), mund="offen")
    q = wo(45, 30)
    b += karl_steht(q[0], q[1] + 2, 0.5, "zeigt")
    q = wo(75, 12)
    b += filomena(q[0] + 4, q[1] + 3, 0.42, ("hoch", "winkt"), mund="offen")
    for x, h, z in ((15, 20, "2"), (45, 30, "1"), (75, 12, "3")):
        px, py = m.p((x, 0, h / 2))
        b += Gr(f"translate({ux + px:.1f} {uy + py + 7:.1f}) skewY(5)", txt(0, 0, z, 23 if h > 12 else 18, "#fff"))
    return b + konfetti(26, 210, 14, 384, 70, 4)


@titel("i242-11")
def _():
    b = W("#e3eff6") + tischplatte(216)
    # Zeichenblatt mit den drei Ansichten des Podests
    b += P("M18 116H232V242H18Z", "#fff", 4.6)
    k = 0.96
    b += P(f"M30 166v{-20 * k}h{30 * k}v{-10 * k}h{30 * k}v{18 * k}h{30 * k}v{12 * k}Z", "none", 3.4)
    b += r(154, 166 - 30 * k, 30 * k, 30 * k, "none", 0, 3.4) + L(f"M154 {166 - 20 * k}h{30 * k}", 3.4) + L(f"M154 {166 - 12 * k}h{30 * k}", 2.4, "#111", 'stroke-dasharray="6 5"')
    b += r(30, 190, 90 * k, 30 * k, "none", 0, 3.4) + L(f"M{30 + 30 * k} 190v{30 * k}M{30 + 60 * k} 190v{30 * k}", 3.4)
    b += podest_bunt(0.8).steht(182, 236)
    return b + filomena(320, 246, 0.72, ("zeigt", "huefte"), blick=(-3, 2), mund="offen")


@titel("i242-12")
def _():
    b = W("#dff3ea") + tischplatte(196)
    b += platte3(150, 192, 190, 120)
    e = dict(s=1.62, schatten=True)
    b += Modell("anhaenger", farben=[ORANGE3, "#fff3cf"], art=[0, 1], **e).steht(96, 208)
    b += Modell("anhaenger", farben=[FADEN, GOLD3], art=[0, 1], bisZ=2.2, **e).steht(196, 214)
    b += L("M284 -10V20", 0) + filomena_druckt(214, 176, 0.86)
    # Fertig am Ring
    b += L("M330 -8V96", 6) + L("M330 -8V96", 2.8, "#c3ccd1") + ci(330, 110, 14, "none", 8.5) + ci(330, 110, 14, "none", 4, "#ffd21f")
    plan = [
        {"tu": "austragen", "auf": "oben", "form": {"rechteck": [0, 0, 28, 48], "rund": 13.9}, "loch": {"kreis": [14, 41, 2.8]}, "tiefe": 3},
        {"tu": "austragen", "auf": "oben", "ab": 3, "form": {"punkte": [[4, 10], [11, 26], [14.5, 20], [18, 25], [24, 10]]}, "tiefe": 1.2, "was": "dazu"},
    ]
    m = Modell(plan=plan, s=2, dreh=0, kipp=90, farben=[SCHULGRUEN, "#fff"], art=[0, 1])
    return b + m.steht(330, 214) + ci(330, 110, 14, "none", 0) + L("M322 122A14 14 0 0 0 338 122", 8.5) + L("M322 122A14 14 0 0 0 338 122", 4, "#ffd21f")


@titel("i242-13")
def _():
    b = W("#e6f1d9") + tischplatte(214, "#d8b98f")
    s = 1.38
    m = Modell("beispielteil", s)
    ux, uy = m.p((60, 0, 0))
    vx, vy = m.p((0, 60, 0))
    ox, oy = 22, 184
    # Von hinten nach vorne: oben links, oben rechts, unten links, unten rechts
    for i, j, teil_, f in ((0, 1, "beispielteil", FADEN), (1, 1, "rohling", GRUEN3), (0, 0, "beispielteil", GOLD3), (1, 0, "beispielteil", ORANGE3)):
        b += Modell(teil_, s, farbe=f).bild(ox + i * ux + j * vx, oy + i * uy + j * vy)
        if (i, j) == (0, 1):
            px, py = m.p((32, 56, 12))
            b += murmel(ox + vx + px, oy + vy + py, 11)
    return b + karl_steht(338, 246, 0.8, "karte")


@titel("i242-14")
def _():
    b = park(190, (188, 0.36), (110, 0.55))
    b += wimpelkette(210, 60, 400, 46, 7, 10)
    # Die Strecke läuft von rechts oben nach links unten
    b += P("M396 128L118 214L132 246H396Z", "#e5b87c", 4.4)
    b += L("M396 142L134 224", 18) + L("M396 142L134 224", 10.5, FADEN)
    b += "".join(murmel(x, y, 11.5, f) for x, y, f in ((160, 206, "#e8483b"), (216, 189, BLAU_), (262, 175, GRUEN_), (330, 154, "#8a4fc4")))
    b += "".join(L(f"M{x} {y}l15 -5M{x + 3} {y + 8}l12 -4", 3) for x, y in ((178, 191), (234, 174)))
    b += Modell("tor", 1.5, dreh=60).steht(96, 240) + karl_steht(236, 252, 0.44, "zeigt", True)
    b += burgi(300, 252, 0.44, ("hoch", "huefte"), mund="offen") + filomena(360, 250, 0.44, ("hoch", "hoch"), mund="offen")
    return b + konfetti(18, 214, 74, 386, 116, 9)


# ================= Szenen und Zeichnungen =================
def mass3(p1, p2, text, farbe="#11181b", w=3, g=21, vor=-1, kreis=False):
    """Maßlinie zwischen zwei Punkten im Bild, die Zahl steht daneben. vor: Seite, auf der sie steht"""
    (x1, y1), (x2, y2) = p1, p2
    a = math.atan2(y2 - y1, x2 - x1)
    c, s = math.cos(a), math.sin(a)
    pf = lambda x, y, q: f"M{x:.1f} {y:.1f}L{x - q * 12 * c - 4.4 * s:.1f} {y - q * 12 * s + 4.4 * c:.1f}L{x - q * 12 * c + 4.4 * s:.1f} {y - q * 12 * s - 4.4 * c:.1f}Z"
    b = L(f"M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}", w, farbe) + P(pf(x2, y2, 1) + pf(x1, y1, -1), farbe, 0)
    d = math.degrees(a)
    if d > 89.9:
        d -= 180
    if d < -90.1:
        d += 180
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    return b + Gr(f"translate({mx:.1f} {my:.1f}) rotate({d:.1f})", txt(0, -7 if vor < 0 else g * 1.02, text, g, farbe))


def hilf(p, q, farbe="#11181b"):
    return L(f"M{p[0]:.1f} {p[1]:.1f}L{q[0]:.1f} {q[1]:.1f}", 1.8, farbe)


def freihand(P_, zu=True, saat=3, w=4.4, farbe="#2f3a40", wackel=2.2):
    """Linienzug wie mit der Hand gezogen: jede Linie leicht krumm und etwas zu lang"""
    import random

    z = random.Random(saat)
    b = ""
    for a, c in zip(P_, P_[1:] + (P_[:1] if zu else [])):
        l = math.hypot(c[0] - a[0], c[1] - a[1]) or 1
        ux, uy = (c[0] - a[0]) / l, (c[1] - a[1]) / l
        e = z.uniform(1, 5)
        q = [z.uniform(-wackel, wackel) for _ in range(4)]
        b += f"M{a[0] - ux * e:.1f} {a[1] - uy * e:.1f}C{a[0] + ux * l * 0.33 + q[0] * 1.6:.1f} {a[1] + uy * l * 0.33 + q[1] * 1.6:.1f} {a[0] + ux * l * 0.66 + q[2] * 1.6:.1f} {a[1] + uy * l * 0.66 + q[3] * 1.6:.1f} {c[0] + ux * e:.1f} {c[1] + uy * e:.1f}"
    return L(b, w, farbe)


def bleistift(x, y, w=0, k=1):
    return Gr(f"translate({x} {y}) rotate({w}) scale({k})", riesenstift())


def zettel(b=520, h=420, kariert=True):
    """Blatt Papier für Skizzen"""
    g = P(f"M10 12H{b - 12}V{h - 14}H10Z", "#fffdf4", 5)
    if kariert:
        g += L("".join(f"M{x} 14V{h - 16}" for x in range(38, b - 14, 28)) + "".join(f"M12 {y}H{b - 14}" for y in range(40, h - 16, 28)), 1.4, "#d3e4ea")
    return g


@teil("ankunft", 520, 440)
def _():
    b = r(-6, -6, 532, 452, HIMMEL_, 0, 0) + P("M-10 352Q120 292 270 330T540 318V450H-10Z", "#c2e3a4", 3.4)
    b += olympiaturm(66, 352, 1.02)
    b += zeltdach(300, 128, 2.0) + P("M-6 392H526V446H-6Z", WIESE_, 4.4)
    b += filomena(262, 330, 0.98, ("winkt", "hoch"), seil=60, beine=False, mund="offen")
    # Burgis Rad mit acht Ecken
    rad = P("M" + "L".join(f"{34 * math.cos(math.radians(22.5 + 45 * i)):.1f} {34 * math.sin(math.radians(22.5 + 45 * i)):.1f}" for i in range(8)) + "Z", HOLZ_M, 4.6) + ci(0, 0, 9, HOLZ_D, 3.6)
    b += burgi(432, 430, 0.98, ("zeigt", "huefte"), (Gr("translate(-10 -6)", rad), ""), blick=(-3, -3), mund="offen")
    return b + karl_steht(102, 434, 0.86, "zeigt")


@teil("einheiten", 520, 420)
def _():
    b = r(8, 10, 504, 400, "#fff", 14, 5) + P("M8 58V24Q8 10 22 10H498Q512 10 512 24V58Z", "#dfe7eb", 5)
    b += "".join(ci(34 + i * 24, 34, 7, f, 2.6) for i, f in enumerate(("#f0655a", GOLD, "#6bbf3a")))
    b += f'<text x="260" y="43" font-family="Poppins,sans-serif" font-weight="700" font-size="23" text-anchor="middle" fill="#11181b">Voreinstellungen</text>'
    T = lambda x, y, s, w=500, g=21, f="#11181b": f'<text x="{x}" y="{y}" font-family="Poppins,sans-serif" font-weight="{w}" font-size="{g}" fill="{f}">{s}</text>'
    for i, (n, w, wichtig) in enumerate((("Sprache", "Deutsch", 0), ("Länge", "Millimeter", 1), ("Winkel", "Grad", 0), ("Masse", "Gramm", 1))):
        y = 84 + i * 62
        b += T(34, y + 31, n, 700) + r(176, y, 210, 46, "#fff3b8" if wichtig else "#fff", 8, 4 if wichtig else 2.6) + T(192, y + 31, w, 700 if wichtig else 500) + P(f"M358 {y + 19}h14l-7 10Z", "#33424b", 0)
    b += L("M34 336H300", 2, "#d0d8dc") + r(34, 352, 176, 40, GRUEN3, 8, 3.4) + T(56, 379, "Speichern", 700, 20, "#fff")
    return b + filomena(436, 408, 0.62, ("zeigt", "huefte"), blick=(-3, -4), mund="offen")


@teil("planskizze", 520, 420)
def _():
    b = zettel()
    o, u, v, h = (96, 268), (222, 88), (118, -60), 124
    q = lambda i, j, k: (o[0] + i * u[0] + j * v[0], o[1] + i * u[1] + j * v[1] - k * h)
    # Standfläche angemalt
    b += P("M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in (q(0, 0, 0), q(1, 0, 0), q(1, 1, 0), q(0, 1, 0))) + "Z", "#ffd96a", 0)
    b += freihand([q(0, 1, 0), q(0, 0, 0)], False, 2, 2.6, "#8a9aa3") + freihand([q(0, 1, 0), q(1, 1, 0)], False, 5, 2.6, "#8a9aa3") + freihand([q(0, 1, 0), q(0, 1, 1)], False, 6, 2.6, "#8a9aa3")
    b += freihand([q(0, 0, 0), q(1, 0, 0), q(1, 0, 1), q(0, 0, 1)], True, 11) + freihand([q(1, 0, 0), q(1, 1, 0), q(1, 1, 1), q(1, 0, 1)], True, 7) + freihand([q(0, 0, 1), q(0, 1, 1), q(1, 1, 1)], False, 9)
    z = lambda p, dx, dy: (p[0] + dx, p[1] + dy)
    rot = "#c4302a"
    b += mass3(z(q(0, 0, 0), -12, 26), z(q(1, 0, 0), -12, 26), "60", rot, 3, 30, 1) + mass3(z(q(1, 0, 0), 16, 26), z(q(1, 1, 0), 16, 26), "30", rot, 3, 30, 1) + mass3(z(q(0, 0, 0), -26, -2), z(q(0, 0, 1), -26, -2), "40", rot, 3, 30)
    b += txt(150, 62, "Startklotz", 32)
    return b + bleistift(420, 92, 128, 2.3)


def kleine_skizze(x, y, farbe, B=190, H=104, wackel=False, saat=2):
    P_ = [(x, y), (x + B, y), (x + B, y - H), (x, y - H)]
    if wackel:
        P_ = [(x, y), (x + B + 6, y - 9), (x + B - 12, y - H - 10), (x + 9, y - H + 7)]
    b = P("M" + "L".join(f"{a} {c}" for a, c in P_) + "Z", "#ccd6db", 0) + L("M" + "L".join(f"{a} {c}" for a, c in P_) + "Z", 6.5, farbe)
    return b + "".join(ci(a, c, 6, "#fff", 3, farbe) for a, c in P_[1:]) + ci(x, y, 8, GOLD, 3.4)


@teil("linienfarben", 860, 250)
def _():
    b = ""
    b += kleine_skizze(48, 178, "#1763e0", wackel=True) + L("M252 40q12 8 8 24M30 96q-9 12 0 26M150 196q14 9 28 0M130 44q10 -9 24 -4", 3.6)
    b += kleine_skizze(344, 178, "#11181b") + mass3((344, 206), (534, 206), "60", g=26, vor=1) + mass3((560, 178), (560, 74), "30", g=26, vor=1)
    b += kleine_skizze(640, 178, "#d3261b") + mass3((640, 206), (830, 206), "60", "#d3261b", g=26, vor=1) + mass3((640, 50), (736, 50), "35", "#d3261b", g=24) + mass3((736, 50), (830, 50), "30", "#d3261b", g=24)
    return b


def pfeilumriss(x, y, k=3.4):
    return [(x + a * k, y - c * k) for a, c in ((0, 0), (35, 0), (35, -8), (60, 7), (35, 22), (35, 14), (0, 14))]


@teil("skizze-offen", 420, 300)
def _():
    P_ = pfeilumriss(52, 186, 5)
    b = r(6, 6, 408, 288, "#f3f9fc", 14, 4)
    d = "M" + "L".join(f"{a} {c}" for a, c in P_[1:] + P_[:1])
    b += L(d + f"L{P_[1][0] - 42} {P_[1][1] + 9}", 6.5, "#1763e0")
    b += "".join(ci(a, c, 6, "#fff", 3, "#1763e0") for a, c in P_[1:] + [(P_[1][0] - 42, P_[1][1] + 9)]) + ci(*P_[0], 8, GOLD, 3.4)
    return b


@teil("skizze-ueber", 420, 300)
def _():
    b = r(6, 6, 408, 288, "#f3f9fc", 14, 4) + P("M70 224H300V92H70Z", "#ccd6db", 0)
    b += L("M70 224V92H372M300 224V92M70 224H300", 6.5) + "".join(ci(a, c, 6, "#fff", 3) for a, c in ((300, 224), (300, 92), (70, 92), (372, 92))) + ci(70, 224, 8, GOLD, 3.4)
    return b


@teil("skizze-rot", 420, 300)
def _():
    b = r(6, 6, 408, 288, "#f3f9fc", 14, 4) + kleine_skizze(84, 214, "#d3261b", 250, 112)
    b += ci(219, 102, 6, "#fff", 3, "#d3261b")
    return b + mass3((84, 248), (334, 248), "60", "#d3261b", g=27, vor=1) + mass3((84, 72), (219, 72), "35", "#d3261b", g=27) + mass3((219, 72), (334, 72), "30", "#d3261b", g=27)


@teil("skizze-lose", 420, 300)
def _():
    b = r(6, 6, 408, 288, "#f3f9fc", 14, 4) + L("M54 20V282M20 246H400", 2, "#b7c4cb") + ci(54, 246, 8, GOLD, 3.4)
    P_ = [(140, 192), (330, 192), (330, 96), (140, 96)]
    b += P("M" + "L".join(f"{a} {c}" for a, c in P_) + "Z", "#ccd6db", 0) + L("M" + "L".join(f"{a} {c}" for a, c in P_) + "Z", 6.5, "#1763e0") + "".join(ci(a, c, 6, "#fff", 3, "#1763e0") for a, c in P_)
    return b + mass3((140, 66), (330, 66), "40", g=27) + mass3((364, 192), (364, 96), "20", g=27, vor=1)


def ebene3(m, a, art, R=(0, 60, 0, 40), farbe=GRUEN_Y, ab=0):
    """Ebene in Schrägansicht. a: Funktion aus m.ab(). art: vorn, rechts, oben. R: von, bis nach rechts, von, bis nach oben"""
    q = {"vorn": lambda u, v: a(u, -ab, v), "rechts": lambda u, v: a(ab, u, v), "oben": lambda u, v: a(u, v, ab)}[art]
    E = [q(R[0], R[2]), q(R[1], R[2]), q(R[1], R[3]), q(R[0], R[3])]
    return P("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in E) + "Z", farbe + "2b", 3.4, farbe), q


@teil("austragen", 860, 270)
def _():
    m = Modell("rampe", 3.0, schatten=True, dick=4.4)
    b = ""
    a = lambda *q: (m.p(q)[0] + 66, m.p(q)[1] + 116)
    e, q = ebene3(m, a, "vorn", (-6, 66, -5, 33))
    b += e + P("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in (q(0, 0), q(60, 0), q(0, 25))) + "Z", "#9fb3bd", 5)
    b += f'<text transform="translate({q(20, 27)[0]:.0f} {q(20, 27)[1]:.0f}) skewY(30)" font-family="Poppins,sans-serif" font-weight="700" font-size="17" fill="{GRUEN_Y}">Front</text>'
    b += pfeil(262, 140, 330, 140, "#ff9d2e", 12)
    a = lambda *q: (m.p(q)[0] + 404, m.p(q)[1] + 120)
    b += m.bild(404, 120)
    p1, p2 = a(60, -30, 0), a(60, 0, 0)
    z = lambda p, dx, dy: (p[0] + dx, p[1] + dy)
    b += hilf(p1, z(p1, 26, 15)) + hilf(p2, z(p2, 26, 15)) + mass3(z(p1, 20, 12), z(p2, 20, 12), "Tiefe", "#1763e0", 3.4, 24, 1)
    m2 = Modell(plan=[{"tu": "austragen", "auf": "vorn", "form": {"kreis": [16, 16, 16]}, "tiefe": 46}], s=2.3, farbe=ORANGE3, schatten=True, dick=4.4)
    return b + m2.steht(764, 236)


@teil("objektkarte", 520, 470)
def _():
    b = ""
    T = lambda x, y, s, w=500, g=22, f="#11181b": f'<text x="{x}" y="{y}" font-family="Poppins,sans-serif" font-weight="{w}" font-size="{g}" fill="{f}">{s}</text>'
    b += r(14, 14, 380, 204, "#fff", 20, 5) + P("M14 70V34Q14 14 34 14H374Q394 14 394 34V70Z", "#ffe14d", 5) + T(34, 53, "rinne: LINEAR AUSTRAGEN", 700, 23)
    for i, (n, w) in enumerate((("ebene", "Right"), ("skizze", "U-Profil"), ("tiefe", "80 mm"))):
        b += T(34, 108 + i * 42, n) + T(150, 108 + i * 42, "=") + T(182, 108 + i * 42, w, 700, 22, "#1763e0" if i == 2 else "#11181b")
    b += r(172, 164, 106, 40, "none", 10, 3.6, "#1763e0")
    for l, y, f in ((120, 330, FADEN), (80, 394, ORANGE3), (45, 456, GRUEN3)):
        plan = [{"tu": "austragen", "auf": "rechts", "form": {"punkte": [[0, 0], [24, 0], [24, 12], [21, 12], [21, 3], [3, 3], [3, 12], [0, 12]]}, "tiefe": l}]
        m = Modell(plan=plan, s=2.3, dreh=14, kipp=30, farbe=f, dick=4.4)
        _, a, c, B, H = m.daten()
        b += m.bild(40 - a, y - c - H) + T(58 + B, y - 20, f"{l} mm", 700, 24, "#1763e0")
    return b + L("M282 184Q470 190 462 300", 4, "#1763e0", 'stroke-dasharray="3 9"')


@teil("plusminus", 860, 240)
def _():
    o = dict(s=1.9, dick=4.2, schatten=True)
    t_ = {"tu": "austragen", "auf": "oben"}
    kl = lambda B, h, f: Modell(plan=[{**t_, "form": {"rechteck": [0, 0, B, 20]}, "tiefe": h}], farbe=f, **o)
    b = kl(60, 50, FADEN).steht(90, 214) + zeichen_plus(190, 118, 22, True) + kl(24, 28, "#f0655a").steht(272, 184) + txt(336, 134, "=", 46)
    b += Modell("tor", bis=2, **o).steht(434, 214) + zeichen_plus(530, 118, 22) + kl(12, 10, GRUEN3).steht(594, 108) + kl(12, 10, GRUEN3).steht(594, 172)
    return b + txt(650, 134, "=", 46) + Modell("tor", **o).steht(756, 222)


@teil("torskizze", 520, 440)
def _():
    b = zettel(520, 440)
    k, x, y = 4.7, 124, 352
    q = lambda a, c: (x + a * k, y - c * k)
    fl = lambda a, c, e, f, farbe: P("M" + "L".join(f"{u:.0f} {v:.0f}" for u, v in (q(a, c), q(e, c), q(e, f), q(a, f))) + "Z", farbe, 0)
    b += fl(0, 0, 60, 50, "#b9e0f2") + fl(18, 0, 42, 28, "#fff3f0") + fl(18, 0, 42, 28, "#f7b4ab") + fl(0, 50, 12, 60, "#bfe3a8") + fl(48, 50, 60, 60, "#bfe3a8")
    b += freihand([q(0, 0), q(18, 0), q(18, 28), q(42, 28), q(42, 0), q(60, 0), q(60, 60), q(48, 60), q(48, 50), q(12, 50), q(12, 60), q(0, 60)], True, 4)
    rot = "#c4302a"
    z = lambda p, dx, dy: (p[0] + dx, p[1] + dy)
    b += mass3(z(q(0, 0), 0, 34), z(q(60, 0), 0, 34), "60", rot, 3, 27, 1) + mass3(z(q(0, 60), 0, -20), z(q(12, 60), 0, -20), "12", rot, 3, 27)
    b += mass3(z(q(60, 0), 34, 0), z(q(60, 60), 34, 0), "60", rot, 3, 27, 1) + mass3(z(q(0, 0), -26, 0), z(q(0, 50), -26, 0), "50", rot, 3, 27)
    b += mass3(z(q(18, 28), 6, 24), z(q(42, 28), -6, 24), "24", rot, 3, 27, 1) + mass3(z(q(42, 0), 22, -4), z(q(42, 28), 22, 4), "28", rot, 3, 27, 1)
    return b + txt(262, 202, "Tiefe 20", 27) + bleistift(74, 76, 62, 2)


@teil("ausformung", 860, 270)
def _():
    m = Modell("pyramide", 2.7, dreh=35, kipp=24, dick=4.4, schatten=True)
    b = ""
    a = lambda *q: (m.p(q)[0] + 118, m.p(q)[1] + 212)
    e, _q = ebene3(m, a, "oben", (-26, 26, -26, 26), BLAU_Z, 45)
    E = [a(x, y, 0) for x, y in ((-20, -20), (20, -20), (20, 20), (-20, 20))]
    b += P("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in E) + "Z", "#9fb3bd", 5) + e
    s = a(0, 0, 45)
    b += "".join(L(f"M{x:.1f} {y:.1f}L{s[0]:.1f} {s[1]:.1f}", 2.6, "#5b6b74", 'stroke-dasharray="5 7"') for x, y in E) + ci(*s, 8, GOLD, 4)
    b += pfeil(216, 140, 254, 140, "#ff9d2e", 11) + m.steht(342, 250)
    m = Modell("sockel", 2.7, dreh=35, kipp=24, dick=4.4, schatten=True, farbe=ORANGE3)
    a = lambda *q: (m.p(q)[0] + 550, m.p(q)[1] + 212)
    E, F = [[a(x * w, y * w, h) for x, y in ((-20, -20), (20, -20), (20, 20), (-20, 20))] for w, h in ((1, 0), (0.5, 30))]
    e, _q = ebene3(m, a, "oben", (-26, 26, -26, 26), BLAU_Z, 30)
    b += P("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in E) + "Z", "#9fb3bd", 5) + e
    b += "".join(L(f"M{x:.1f} {y:.1f}L{u:.1f} {v:.1f}", 2.6, "#5b6b74", 'stroke-dasharray="5 7"') for (x, y), (u, v) in zip(E, F))
    b += P("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in F) + "Z", "#9fb3bd", 5)
    return b + pfeil(648, 140, 686, 140, "#ff9d2e", 11) + m.steht(774, 250)


def achse3(x, y1, y2):
    return L(f"M{x} {y1}V{y2}", 4.4, ROT_X, 'stroke-dasharray="20 7 4 7"')


@teil("rotieren", 860, 290)
def _():
    k = 5.0
    b = achse3(90, 18, 272) + P(f"M90 246H{90 + 15 * k * 1.3:.0f}L90 {246 - 40 * k}Z", "#9fb3bd", 5.5) + pfeil(208, 150, 252, 150, "#ff9d2e", 11)
    m = Modell(plan=[{"tu": "rotieren", "auf": "vorn", "form": {"punkte": [[0, 0], [19.5, 0], [0, 40]]}, "winkel": 215}], s=k * 0.98, dreh=6, kipp=20, dick=4.6)
    x = 398
    _, a, c, B, H = m.daten()
    b += m.bild(x, 262 - 22) + achse3(x, 18, 38) + f'<path d="M{x - 82} 74A84 26 0 0 0 {x + 60} 84" fill="none" stroke="#111" stroke-width="11"/><path d="M{x - 82} 74A84 26 0 0 0 {x + 60} 84" fill="none" stroke="#ff9d2e" stroke-width="5.5"/>' + P(f"M{x + 80} 68L{x + 52} 72L{x + 66} 96Z", "#ff9d2e", 3.4)
    b += pfeil(556, 150, 600, 150, "#ff9d2e", 11)
    m = Modell(plan=[{"tu": "rotieren", "auf": "vorn", "form": {"punkte": [[0, 0], [19.5, 0], [0, 40]]}}], s=k * 0.98, dreh=6, kipp=20, dick=4.6, schatten=True)
    return b + m.bild(716, 240)


@teil("drehteile", 860, 250)
def _():
    T = (
        ([[0, 0], [12, 0], [12, 3], [16, 20], [8, 34], [6, 40], [9, 46], [7, 46], [4, 40], [6, 33], [13, 20], [10, 5], [0, 5]], FADEN),
        ([[0, 0], [20, 16], [20, 22], [3, 26], [3, 44], [0, 44]], ORANGE3),
        ([[0, 0], [16, 0], [16, 4], [4, 9], [4, 28], [9, 33], [9, 40], [6, 40], [6, 35], [0, 35]], GOLD3),
        ([[8, 0], [17, 0], [20, 3], [20, 9], [17, 12], [8, 12]], GRUEN3),
    )
    b = ""
    for i, (p, f) in enumerate(T):
        x = 24 + i * 216
        s = 3.3
        h = max(z for _, z in p)
        b += achse3(x, 214 - h * s, 240) + P("M" + "L".join(f"{x + a * s:.1f} {226 - z * s:.1f}" for a, z in p) + "Z", "#9fb3bd", 4.4)
        b += Modell(plan=[{"tu": "rotieren", "auf": "vorn", "form": {"punkte": p}}], s=2.25, dreh=30, kipp=18, farbe=f, dick=4.2, schatten=True).steht(x + 138, 232)
    return b


@teil("lage", 520, 400)
def _():
    k = 4.6
    x, y = 40, 262
    d = f"M{x} {y}V{y - 20 * k}"
    for c in (15, 37, 59, 81):
        d += f"H{x + (c - 9) * k:.1f}A{9 * k} {9 * k} 0 0 0 {x + (c + 9) * k:.1f} {y - 20 * k}"
    b = P(d + f"H{x + 96 * k}V{y}Z", FADEN, 5)
    o = y - 20 * k
    X = [x + c * k for c in (0, 15, 37, 59, 81)]
    for a in X[1:]:
        b += L(f"M{a} {o + 14}V{o - 66}", 2, "#e06a00", 'stroke-dasharray="14 5 3 5"')
    b += hilf((x, o), (x, o - 66), "#e06a00") + "".join(mass3((a, o - 52), (c, o - 52), s, "#e06a00", 3, 25) for a, c, s in zip(X, X[1:], ("15", "22", "22", "22")))
    a, c = X[2] - 9 * k, X[2] + 9 * k
    b += hilf((c, o), (c, y + 66), "#1763e0") + hilf((a, o), (a, y + 66), "#1763e0") + mass3((a, y + 52), (c, y + 52), "Ø 18", "#1763e0", 3, 25, 1)
    return b + txt(150, 60, "Wo?", 34, "#e06a00") + txt(400, 352, "Wie groß?", 34, "#1763e0")


@teil("aussehen", 520, 440)
def _():
    o = dict(s=2.0, dreh=32, kipp=24, dick=4.2, schatten=True)
    b = podest_bunt(**o).steht(196, 150)
    b += Modell("podest", farbe="#b9824a", **o).steht(300, 290) + Modell("podest", farbe="#ffcf2e", **o).steht(196, 430)
    b += "".join(funkel(x, y, q) for x, y, q in ((78, 336, 13), (312, 352, 11), (250, 318, 8)))
    T = lambda x, y, s: f'<text x="{x}" y="{y}" font-family="Poppins,sans-serif" font-weight="700" font-size="25" fill="#11181b">{s}</text>'
    return b + T(330, 96, "PLA: 70 g") + T(30, 232, "Eiche: 43 g") + T(330, 398, "Gold: 1078 g")


@teil("podest-bunt", 520, 400)
def _():
    m = podest_bunt(3.9, dreh=20, kipp=22, dick=5, schatten=True)
    b = m.steht(262, 372)
    a = m.ab(262, 372)
    # Zahlen auf den Vorderseiten, leicht erhaben
    for x, h, z, g in ((15, 20, "2", 62), (45, 30, "1", 74), (75, 12, "3", 40)):
        u, v = a(x, 0, h / 2)
        n = Gr(f"translate({u:.1f} {v + g * 0.36:.1f}) matrix({math.cos(math.radians(20)):.3f} {math.sin(math.radians(20)) * math.sin(math.radians(22)):.3f} 0 1 0 0)", txt(5, 3, z, g, "#11181b") + txt(0, 0, z, g, "#fff"))
        b += n
    return b + konfetti(16, 40, 20, 480, 90, 3, g=10)


def blatt3(k=1.0, bunt=True):
    """Zeichenblatt A4 quer mit Dreitafelbild und Raumbild des Podests, 620 × 440"""
    b = r(6, 6, 608, 428, "#fff", 4, 5) + r(24, 24, 572, 392, "none", 0, 2.6)
    e = 2.35
    x, y = 72, 168
    st = 'stroke-dasharray="9 7"'
    b += P(f"M{x} {y}v{-20 * e}h{30 * e}v{-10 * e}h{30 * e}v{18 * e}h{30 * e}v{12 * e}Z", "#fff", 4.4) + L(f"M{x + 30 * e} {y - 20 * e}V{y}M{x + 60 * e} {y - 12 * e}V{y}", 0)
    sx = 372
    b += r(sx, y - 30 * e, 30 * e, 30 * e, "#fff", 0, 4.4) + L(f"M{sx} {y - 20 * e}h{30 * e}", 4.4) + L(f"M{sx} {y - 12 * e}h{30 * e}", 2.8, "#111", st)
    dy = 252
    b += r(x, dy, 90 * e, 30 * e, "#fff", 0, 4.4) + L(f"M{x + 30 * e} {dy}v{30 * e}M{x + 60 * e} {dy}v{30 * e}", 4.4)
    g = 19
    b += "".join(hilf((x + a * e, dy + 30 * e), (x + a * e, dy + 30 * e + 28)) for a in (0, 90)) + mass3((x, dy + 30 * e + 22), (x + 90 * e, dy + 30 * e + 22), "90", w=2.2, g=g, vor=1)
    b += mass3((x + 90 * e + 22, dy + 30 * e), (x + 90 * e + 22, dy), "30", w=2.2, g=g, vor=1) + mass3((x - 16, y), (x - 16, y - 20 * e), "20", w=2.2, g=g)
    b += mass3((x + 90 * e + 22, y), (x + 90 * e + 22, y - 12 * e), "12", w=2.2, g=g - 1, vor=1) + mass3((sx + 30 * e + 22, y), (sx + 30 * e + 22, y - 30 * e), "30", w=2.2, g=g, vor=1)
    b += "".join(hilf((a, y - c), (a + 28, y - c)) for a, c in ((x + 90 * e, 0), (x + 90 * e, 12 * e), (sx + 30 * e, 0), (sx + 30 * e, 30 * e))) + "".join(hilf((x + 90 * e, dy + c), (x + 90 * e + 28, dy + c)) for c in (0, 30 * e))
    b += podest_bunt(1.55, dick=3.6).steht(446, 334)
    # Schriftfeld
    b += L("M356 416V352H596M356 384H596M476 352V416", 2.6)
    T = lambda x, y, s, w=500, g=16: f'<text x="{x}" y="{y}" font-family="Poppins,sans-serif" font-weight="{w}" font-size="{g}" fill="#11181b">{s}</text>'
    return b + T(366, 374, "Podest", 700, 18) + T(486, 374, "Maßstab 1:1") + T(366, 406, "Maße in mm") + T(486, 406, "ISO, A4")


@teil("zeichnung", 620, 440)
def _():
    return blatt3()


@teil("ableiten", 520, 440)
def _():
    b = podest_bunt(2.35, dick=4.4, schatten=True).steht(150, 176) + pfeil(256, 112, 306, 152, "#ff9d2e", 12)
    b += Gr("translate(120 176) scale(.6)", blatt3())
    return b + filomena(436, 176, 0.62, ("zeigt", "winkt"), blick=(-3, 2), mund="offen")


@teil("drucker", 520, 440)
def _():
    T = lambda x, y, s, a="start": f'<text x="{x}" y="{y}" font-family="Poppins,sans-serif" font-weight="700" font-size="22" text-anchor="{a}" fill="#11181b">{s}</text>'
    b = spule(74, 92, 1.5)
    b += L("M76 42Q150 4 228 26T286 96", 9) + L("M76 42Q150 4 228 26T286 96", 5, FADEN)
    # Düse
    b += r(252, 96, 68, 74, "#aeb9bf", 6, 5) + "".join(L(f"M252 {y}H320", 3) for y in (114, 132, 150)) + r(244, 170, 84, 34, "#f0655a", 5, 5) + P("M262 204H310L294 236H278Z", GOLD3, 5)
    b += L("M286 236V262", 7, FADEN)
    # Schichten von der Seite, die oberste wächst noch
    for i in range(5):
        w = 300 if i < 4 else 196
        b += r(90, 352 - i * 18 - 18, w, 18, FADEN if i % 2 else "#5bb9e2", 9, 3.6)
    b += r(46, 354, 400, 24, "#4b565c", 4, 5) + "".join(L(f"M{x} 378l-10 14", 3) for x in range(70, 446, 34))
    b += T(140, 112, "Filament") + T(346, 142, "Düse") + T(346, 196, "über 200 °C") + T(400, 292, "Schichten") + T(246, 424, "Druckplatte", "middle") + L("M396 290L370 304", 3.4)
    return b


@teil("anhaenger-ideen", 520, 420)
def _():
    b = zettel(520, 420)
    f = dict(w=4.6, wackel=1.8)
    st = lambda x, y, k: [(x + k * a, y + k * c) for a, c in ((0, -40), (11, -13), (40, -12), (17, 6), (26, 34), (0, 17), (-26, 34), (-17, 6), (-40, -12), (-11, -13))]
    # Berg
    b += P("M52 176L108 78 136 118 158 92 226 176Z", "#bfe3a8", 0) + freihand([(52, 176), (108, 78), (136, 118), (158, 92), (226, 176)], True, 3, **f) + ci(108, 106, 9, "#fffdf4", 4)
    # Pfote
    b += ell(366, 154, 44, 36, "#ffd7a3", 4.6) + "".join(ell(x, y, 15, 19, "#ffd7a3", 4.6) for x, y in ((312, 112), (346, 86), (386, 86), (420, 112))) + ci(366, 132, 8, "#fffdf4", 4)
    # Blitz und Stern
    b += P("M142 218L82 318H122L102 392 184 282H140L176 218Z", "#ffe14d", 0) + freihand([(142, 218), (82, 318), (122, 318), (102, 392), (184, 282), (140, 282), (176, 218)], True, 8, **f) + ci(150, 238, 8, "#fffdf4", 4)
    S = st(366, 304, 2.0)
    b += P("M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in S) + "Z", "#a9d8ee", 0) + freihand(S, True, 6, **f) + ci(366, 258, 8, "#fffdf4", 4)
    return b + bleistift(240, 208, 140, 1.9)


def teile_von_oben(nr, x, y, k, farbe=FADEN, w=3.6):
    """Bahnteil von oben mit verschiedenen Hindernissen, (x, y) ist die Ecke links oben, k Bildpunkte je mm"""
    q = lambda u, v: (x + u * k, y + (60 - v) * k)
    v = lambda *P_: "M" + "L".join(f"{a:.1f} {c:.1f}" for a, c in (q(*p) for p in P_)) + "Z"
    dunkel = {FADEN: "#1f7fae", ORANGE3: "#c9540f", GRUEN3: "#2f7d17", GOLD3: "#d39a00"}[farbe]
    b = P(v((0, 0), (60, 0), (60, 60), (0, 60)), farbe, w)
    b += P(v((0, 0), (20, 0), (20, 3), (3, 15), (3, 57), (20, 57), (20, 60), (0, 60)), dunkel, w) + P(v((60, 0), (40, 0), (40, 3), (57, 15), (57, 57), (40, 57), (40, 60), (60, 60)), dunkel, w)
    H = {
        0: [],
        1: [((3, 50), (29, 41), (29, 38), (3, 45)), ((57, 30), (33, 21), (33, 18), (57, 25))],
        2: [((3, 52), (20, 40), (20, 37), (3, 48)), ((57, 52), (57, 48), (40, 37), (40, 40))],
        3: [((3, 46), (38, 32), (38, 29), (3, 41))],
        4: [],
    }[nr]
    b += "".join(P(v(*h), dunkel, w) for h in H)
    if nr == 4:
        b += ci(*q(30, 34), 6 * k, dunkel, w)
    return b


def bahnweg(x, y, k, *P_):
    q = [(x + u * k, y + (60 - v) * k) for u, v in P_]
    return L("M" + "L".join(f"{a:.1f} {c:.1f}" for a, c in q), 4, "#fff", 'stroke-dasharray="2 9"')


@teil("hindernisse", 520, 440)
def _():
    k = 3.2
    b = ""
    for (x, y), n, f, w in (
        ((36, 12), 1, FADEN, ((30, 60), (30, 52), (42, 38), (42, 33), (24, 22), (24, 12), (30, 0))),
        ((288, 12), 2, ORANGE3, ((30, 60), (30, 0))),
        ((36, 232), 3, GRUEN3, ((30, 60), (31, 45), (45, 39), (48, 30), (47, 18), (33, 9), (30, 0))),
        ((288, 232), 4, GOLD3, ((30, 60), (31, 50), (42, 41), (45, 32), (45, 20), (33, 9), (30, 0))),
    ):
        b += teile_von_oben(n, x, y, k, f) + bahnweg(x, y, k, *w) + murmel(x + 30 * k, y + 5 * k, 8 * k * 0.86)
    return b


@teil("klassenbahn", 520, 440)
def _():
    # Brett, schräg von vorn gesehen
    b = P("M96 26H424L500 398H20Z", "#e5b87c", 5) + P("M20 398H500V420H20Z", "#b9824a", 5)
    b += P("M60 420L44 438M460 420L476 438", "none", 0)
    farben = (FADEN, ORANGE3, GRUEN3, GOLD3)
    import random

    z = random.Random(5)
    inhalt = ""
    for r_ in range(5):
        for c in range(4):
            inhalt += teile_von_oben(z.choice((1, 2, 3, 4)), c * 60, r_ * 60, 1, farben[(r_ + c * 3) % 4], 1.5)
    # Trapez: jede Reihe wird etwas breiter, das genügt für den Eindruck
    for r_ in range(5):
        k = 1.18 + r_ * 0.105
        y = 40 + sum((1.18 + i * 0.105) * 60 * 0.86 for i in range(r_))
        b += f'<svg x="{260 - 120 * k:.1f}" y="{y:.1f}" width="{240 * k:.1f}" height="{60 * k * 0.86:.1f}" viewBox="0 {r_ * 60} 240 60" preserveAspectRatio="none">{inhalt}</svg>'
    return b + murmel(334, 236, 12) + murmel(180, 96, 10, BLAU_) + L("M326 214q6 -7 14 -3M172 78q6 -6 12 -3", 3.4)


@teil("rennen", 860, 300)
def _():
    b = r(-6, -6, 872, 312, HIMMEL_, 0, 0) + P("M-10 220Q160 130 380 178T870 150V310H-10Z", "#c2e3a4", 3.4)
    b += olympiaturm(790, 206, 0.86) + zeltdach(640, 200, 1.05) + P("M-10 236H870V310H-10Z", WIESE_, 4.4)
    b += wimpelkette(20, 26, 500, 18, 12, 16)
    m = Modell("startblock", 2.3, dreh=30, kipp=30, schatten=True, dick=4.4)
    b += m.steht(176, 284)
    a = m.ab(176, 284)
    b += "".join(murmel(*a(15 + 22 * i, -12, 20), 18, f) for i, f in enumerate(("#e8483b", BLAU_, GRUEN_, "#8a4fc4")))
    b += Modell("pokal", 1.5, dreh=30, kipp=14, farbe=GOLD3, dick=4, schatten=True).steht(330, 262)
    b += karl_steht(414, 292, 0.86, "zeigt", True) + burgi(516, 292, 0.8, ("huefte", "hoch"), mund="offen") + aus_figuren("heinz", 622, 296, 0.84)
    return b + filomena(738, 292, 0.72, ("hoch", "winkt"), blick=(-3, 0), mund="offen") + konfetti(26, 60, 50, 700, 130, 8, g=9)


def druckplatte(satz, s, breite, mitte):
    """Die Teile einer 3MF-Datei, so wie sie auf der Druckplatte liegen. mitte: Mitte der Platte im Bild"""
    q = importlib.util.spec_from_file_location("druck242", Path(__file__).with_name("druckteile-2-4-2.py"))
    d = importlib.util.module_from_spec(q)
    q.loader.exec_module(d)
    M = d.bauen()
    liste = d.STRECKE if satz == "strecke" else d.BAHN + d.BAHN[::-1]
    lage, _ = d.dreimf("/tmp/probe242", "", [M[z[0]] for z in liste], breite)
    rand = [[f(l[i] + v * d.groesse(M[z[0]][1])[i] / 2 for l, z in zip(lage, liste)) for f, v in ((min, -1), (max, 1))] for i in (0, 1)]
    mx, my = [(a + b) / 2 for a, b in rand]
    B, T = [b - a + 24 for a, b in rand]
    bild = platte3(*mitte, B, T, s, round(B / 25))
    farben = (FADEN, ORANGE3, GRUEN3, GOLD3, ROT3)
    # Von hinten nach vorn malen
    for i in sorted(range(len(liste)), key=lambda i: lage[i][0] - lage[i][1]):
        _, _, js, ruecken = liste[i]
        x, y = lage[i][0] - mx, lage[i][1] - my
        m = Modell(js=js, platte="liegt" if ruecken else "steht", s=s, farbe=farben[(i * 2 + i // 5) % 5], dick=3, scharf=2)
        bild += m.bild(mitte[0] + s * 0.7071 * (x + y), mitte[1] + s * 0.4082 * (x - y))
    return bild


@teil("druck-strecke", 560, 420)
def _():
    return druckplatte("strecke", 1.52, 250, (280, 224))


@teil("druck-klassenbahn", 560, 300)
def _():
    return druckplatte("klassenbahn", 1.62, 300, (280, 152))


# Kleine Bilder der Körper für Zuordnungen
KOERPERBILDER = {
    "m-treppe": dict(teil="treppe"),
    "m-pyramide": dict(teil="pyramide"),
    "m-rinne": dict(teil="rinne"),
    "m-tor": dict(teil="tor"),
    "m-huetchen": dict(teil="huetchen", dreh=30, kipp=20),
    "m-lochplatte": dict(teil="lochplatte"),
    "m-sockel": dict(teil="sockel"),
    "m-pfeil": dict(teil="pfeil"),
    "m-turmspitze": dict(plan=[{"tu": "ausformung", "auf": "oben", "form": {"vieleck": [0, 0, 16, 6]}, "spitze": [0, 0], "tiefe": 46}]),
}


def koerperbilder():
    for n, o in KOERPERBILDER.items():
        m = Modell(**{"s": 2.4, "dick": 4.4, "scharf": 1.5, **o})
        url, *_ = m.daten()
        (ORDNER / f"{n}.webp").write_bytes(base64.b64decode(url.split(",")[1]))


# ================= Übersicht: Rennstrecke am Olympiaberg =================
# Derselbe Weg steht in js/geschichten/filomena.js bei WEG
WEG = "M176 150C262 152 300 190 400 186S640 128 800 132S1090 150 1096 204S960 262 840 258S560 236 430 268S108 276 96 340S220 416 330 408S600 372 720 410S820 440 880 436"


def tannen(*P_):
    return "".join(an(x, y, k, P("M0 0V-12M0 -60L-18 -34H-9L-23 -10H23L9 -34H18Z", "#6fae5a", 3.4)) for x, y, k in P_)


@teil("olympiaberg", 1180, 520)
def _():
    b = r(-6, -6, 1192, 532, HIMMEL_, 0, 0) + wolke(210, 44, 0.6) + wolke(560, 34, 0.44) + wolke(860, 50, 0.5)
    b += P("M-10 170Q160 96 330 118T720 96T1190 122V530H-10Z", "#c9e8b4", 3.4)
    b += olympiaturm(706, 114, 0.42) + zeltdach(950, 104, 0.98) + zeltdach(1130, 108, 0.7)
    b += P("M-10 214Q120 100 300 104Q520 104 640 118T940 112Q1100 118 1190 170V530H-10Z", WIESE_, 4.4)
    b += "".join(L(f"M{x} {y}q5 -8 10 0q5 -8 10 0", 2.6, "#7dbb4c") for x, y in ((330, 226), (520, 330), (840, 196), (690, 340), (150, 226), (1010, 340), (250, 340), (930, 500), (430, 470), (600, 210), (1130, 300), (40, 440), (560, 490)))
    b += tannen((1158, 262, 0.86), (30, 474, 0.8), (62, 492, 0.6), (1160, 400, 0.7), (1010, 330, 0.6))
    b += L(WEG, 52) + L(WEG, 45, "#f0ddb4") + L(WEG, 2.6, "#d3b985", 'stroke-dasharray="9 12"')
    return b


S1 = dict(dick=3.4, schatten=True)


@teil("strecke-1", 200, 170)
def _():
    m = Modell("startklotz", 1.08, **S1)
    x, y = m.ab(100, 160)(30, 15, 40)
    b = m.steht(100, 160) + karl_steht(x, y + 6, 0.52, "zeigt")
    return b + L(f"M{x + 40} {y - 52}l12 -22", 4) + P(f"M{x + 52} {y - 74}l20 12l-24 12Z", ROT3, 3)


@teil("strecke-2", 200, 170)
def _():
    m = Modell(plan=[{"tu": "austragen", "auf": "vorn", "form": {"punkte": [[0, 0], [35, 0], [35, -8], [60, 7], [35, 22], [35, 14], [0, 14]]}, "tiefe": 4}], s=2.1, dreh=20, kipp=18, **{**S1, "schatten": False})
    return r(86, 60, 9, 100, "#a8703c", 1, 3.4) + m.steht(100, 112) + P("M66 160Q90 148 116 160Z", "#8fc65a", 3)


@teil("strecke-3", 200, 170)
def _():
    b = Modell("rampe", 1.35, **S1).steht(76, 118)
    return b + Modell("rinne", 1.35, farbe="#5bb9e2", **S1).steht(136, 162)


@teil("strecke-4", 200, 170)
def _():
    b = ""
    for l, x, y, f in ((120, 100, 96, FADEN), (80, 92, 128, "#5bb9e2"), (45, 84, 160, "#8fd0ee")):
        plan = [{"tu": "austragen", "auf": "rechts", "form": {"punkte": [[0, 0], [24, 0], [24, 12], [21, 12], [21, 3], [3, 3], [3, 12], [0, 12]]}, "tiefe": l}]
        b += Modell(plan=plan, s=1.25, dreh=14, kipp=30, farbe=f, **S1).steht(x, y)
    return b


@teil("strecke-5", 200, 170)
def _():
    return Modell("tor", 1.75, dreh=-42, kipp=28, **S1).steht(104, 162)


@teil("strecke-6", 200, 170)
def _():
    b = ""
    for x, y, s, f in ((56, 120, 1.0, ORANGE3), (146, 126, 1.05, GRUEN3), (98, 160, 1.3, FADEN)):
        m = Modell("pyramide", s, farbe=f, **S1)
        b += m.steht(x, y)
        u, v = m.ab(x, y)(0, 0, 45)
        b += L(f"M{u:.0f} {v:.0f}v-13", 3) + P(f"M{u + 1:.0f} {v - 13:.0f}l14 4l-14 5Z", ROT3, 2.4)
    return b


@teil("strecke-7", 200, 170)
def _():
    h = dict(dreh=30, kipp=22, farbe=ORANGE3, **S1)
    b = Modell("huetchen", 1.2, **h).steht(42, 124) + Modell("huetchen", 1.5, **h).steht(94, 158)
    for i in range(3):
        b += Modell("reifen", 1.9, dreh=30, kipp=22, farbe="#4b5f6b", dick=3.4, schatten=not i).steht(154, 156 - i * 9)
    return b


@teil("strecke-8", 200, 170)
def _():
    m = Modell("sockel", 1.32, dreh=35, kipp=20, farbe="#8a97a0", **S1)
    x, y = m.ab(100, 164)(0, 0, 30)
    p_ = Modell("pokal", 1.5, dreh=30, kipp=16, farbe=GOLD3, dick=3.4)
    return m.steht(100, 164) + p_.steht(x, y + 15) + funkel(48, 40, 10) + funkel(150, 58, 8)


@teil("strecke-9", 200, 170)
def _():
    return Modell("startblock", 1.45, dreh=-52, kipp=34, **S1).steht(100, 162)


@teil("strecke-10", 200, 170)
def _():
    m = podest_bunt(1.55, dreh=18, kipp=18, schatten=True, dick=3.4)
    a = m.ab(100, 160)
    b = m.steht(100, 160)
    for x, h, z, g in ((15, 20, "2", 22), (45, 30, "1", 27), (75, 12, "3", 15)):
        u, v = a(x, 0, h / 2)
        b += Gr(f"translate({u:.1f} {v + g * 0.36:.1f}) skewY(5)", txt(0, 0, z, g, "#fff"))
    return b


@teil("strecke-11", 200, 170)
def _():
    b = L("M44 60L30 160M136 60L150 160M90 40V150", 8) + L("M44 60L30 160M136 60L150 160M90 40V150", 3.4, "#a8703c")
    b += Gr("translate(16 30) scale(.24)", blatt3())
    return b + burgi(160, 164, 0.42, ("hoch", "huefte"), mund="offen")


@teil("strecke-12", 200, 170)
def _():
    b = "".join(r(x, 40, 8, 120, "#a8703c", 1, 3.4) for x in (16, 176)) + L("M20 50Q100 82 180 50", 3.4)
    for x, y, f, w in ((58, 62, GRUEN3, 0), (100, 67, FADEN, 0), (142, 62, ORANGE3, 0)):
        plan = [
            {"tu": "austragen", "auf": "oben", "form": {"rechteck": [0, 0, 28, 48], "rund": 13.9}, "loch": {"kreis": [14, 41, 2.8]}, "tiefe": 3},
            {"tu": "austragen", "auf": "oben", "ab": 3, "form": {"punkte": [[4, 10], [11, 26], [14.5, 20], [18, 25], [24, 10]]}, "tiefe": 1.2, "was": "dazu"},
        ]
        m = Modell(plan=plan, s=1.15, dreh=0, kipp=90, farben=[f, "#fff"], art=[0, 1], dick=3.2)
        b += m.steht(x, y + 62) + ci(x, y + 4, 6, "none", 5) + ci(x, y + 4, 6, "none", 2.4, GOLD)
    return b


@teil("strecke-13", 200, 170)
def _():
    m = Modell("beispielteil", 1.28, farbe=FADEN)
    ux, uy = m.p((0, 60, 0))
    b = Modell("beispielteil", 1.28, farbe=GRUEN3).bild(26 + ux, 134 + uy) + m.bild(26, 134)
    return b


@teil("strecke-14", 200, 170)
def _():
    b = "".join(r(x, 30, 9, 124, "#e8edf0", 1, 3.6) for x in (14, 176))
    b += r(8, 20, 184, 44, "#fff", 3, 4)
    b += "".join(r(12 + i * 16, 24 + ((i + j) % 2) * 0 + j * 9, 8, 9, "#11181b" if (i + j) % 2 else "#fff", 0, 0) + r(20 + i * 16, 24 + j * 9, 8, 9, "#fff" if (i + j) % 2 else "#11181b", 0, 0) for i in range(11) for j in range(4))
    b += r(58, 24, 84, 36, "#fff", 3, 3) + txt(100, 52, "ZIEL", 28, SCHULROT)
    b += "".join(P(f"M{x} 26V-8l{s * 20} 7l{-s * 20} 8", c, 3) for x, s, c in ((18, 1, SCHULGRUEN), (181, -1, SCHULBLAU)))
    return Gr("translate(0 12)", b)


@teil("netz", 200, 170)
def _():
    """Filomena mit ihrem Fangnetz am Ende der fertigen Strecke"""
    n = ""
    for q_ in (18, 34, 50):
        n += "M" + "L".join(f"{40 + q_ * math.cos(math.radians(a)):.1f} {92 + q_ * 1.15 * math.sin(math.radians(a)):.1f}" for a in range(0, 360, 45)) + "Z"
    n += "".join(f"M40 92L{40 + 56 * math.cos(math.radians(a)):.1f} {92 + 64 * math.sin(math.radians(a)):.1f}" for a in range(0, 360, 45))
    b = Gr("translate(18 4) scale(.92)", L(n, 7, "#5b6b74") + L(n, 3.4, "#fff"))
    return b + filomena(134, 164, 0.6, ("zeigt", "winkt"), blick=(-3, 1), mund="offen")


@teil("urkunde", 760, 200)
def _():
    b = boden(168, WIESE_, 760, 200) + zeltdach(560, 164, 0.8) + olympiaturm(700, 164, 0.6)
    b += Modell("tor", 1.5, **S1).steht(330, 186) + Modell("huetchen", 1.3, dreh=30, kipp=20, farbe=ORANGE3, **S1).steht(230, 184)
    b += Modell("pokal", 1.6, dreh=30, kipp=14, farbe=GOLD3, **S1).steht(442, 188)
    b += filomena(110, 192, 0.84, ("winkt", "zeigt"), mund="offen") + karl_steht(540, 192, 0.7, "zeigt", True) + burgi(636, 192, 0.7, ("huefte", "hoch"), mund="offen")
    return b + konfetti(30, 180, 6, 620, 70, 5)


# ================= Zeichen für die Befehle in Onshape, selbst gezeichnet (32 × 32) =================
BEFEHLE = {}


def befehl(name, *teile):
    BEFEHLE[name] = "".join(teile)


_K = "#33424b"
_B = "#35a7d8"
_f = lambda d, f, w=2: P(d, f, w, _K)
_l = lambda d, w=2, s=_K, e="": L(d, w, s, e)
befehl("skizze", _f("M4 27H28", "none", 2.4), _f("M8 22L10 16L22 4L27 9L15 21Z", "#ffd21f"), _f("M8 22L10 16L15 21Z", "#fff"), _l("M19 7L24 12"))
befehl("austragen", _f("M4 13L13 8L22 13L13 18Z", "#fff"), _f("M4 13V23L13 28V18ZM22 13V23L13 28V18Z", _B), _l("M26 18V5M22.500 8.500L26 4.500L29.500 8.500", 2.4, "#e06a00"))
befehl("rotieren", _f("M9 9V25Q16 30 23 25V9Q16 14 9 9Z", _B), ell(16, 9, 7, 3, "#fff", 2, _K), _l("M16 2V6M16 28V31", 2, "#d3261b"), _l("M5 13Q1 18 6 22M27 13Q31 18 26 22M3 22.500L6.500 22.500L6.500 19", 2.2, "#e06a00"))
befehl("ausformung", _f("M16 5L4 22L15 28L28 20Z", _B), _l("M16 5L15 28"), ci(16, 5, 2.4, "#ffd21f", 1.8, _K))
befehl("ebene", _f("M4 20L18 26L28 14L14 8Z", "#bfe3f4"), _l("M4 13L14 3M28 7L22 4", 1.8, "#8a9aa3", 'stroke-dasharray="2.5 3"'))
befehl("verrunden", _f("M5 27V14Q5 5 14 5H27V27Z", _B), _l("M5 5H9M5 5V9", 1.8, "#8a9aa3"))
befehl("fase", _f("M5 27V14L14 5H27V27Z", _B), _l("M5 5H9M5 5V9", 1.8, "#8a9aa3"))
befehl("spiegeln", _f("M4 24L13 24L13 8Z", _B), _f("M28 24L19 24L19 8Z", "#fff"), _l("M16 3V29", 2, "#e06a00", 'stroke-dasharray="4 3"'))
befehl("text", _l("M7 7H25M16 7V26M12 26H20M7 7V11M25 7V11", 3))
befehl("linie", _l("M6 25L26 7", 2.6), ci(6, 25, 3, "#fff", 2, _K), ci(26, 7, 3, "#fff", 2, _K))
befehl("rechteck", r(6, 9, 20, 14, "#dcecf4", 0, 2.4, _K), ci(6, 23, 3, "#ffd21f", 2, _K), ci(26, 9, 3, "#ffd21f", 2, _K))
befehl("mittelrechteck", r(6, 9, 20, 14, "#dcecf4", 0, 2.4, _K), _l("M6 9L26 23M26 9L6 23", 1.4, "#8a9aa3"), ci(16, 16, 3, "#ffd21f", 2, _K))
befehl("kreis", ci(16, 16, 11, "#dcecf4", 2.4, _K), ci(16, 16, 2.8, "#ffd21f", 2, _K))
befehl("bogen", _l("M5 24Q9 6 27 9", 2.6), ci(5, 24, 3, "#fff", 2, _K), ci(27, 9, 3, "#fff", 2, _K), ci(12, 11.5, 2.6, "#ffd21f", 2, _K))
befehl("vieleck", _f("M16 4L26.400 10V22L16 28L5.600 22V10Z", "#dcecf4", 2.4), ci(16, 16, 2.6, "#ffd21f", 2, _K))
befehl("mass", _l("M5 7V25M27 7V25", 2), _l("M6 16H26", 2.2, "#e06a00"), P("M5 16l6 -3.500v7ZM27 16l-6 -3.500v7Z", "#e06a00", 0))
befehl("trimmen", _l("M4 8L28 24", 2.4), _l("M4 24L14 17", 2.4), _l("M18 14.500L28 8", 2, "#8a9aa3", 'stroke-dasharray="2.500 3.500"'), ci(9, 27, 0.1, "none", 0))
befehl("haken", r(3, 3, 26, 26, "#2f9e2f", 4, 2, _K), _l("M9 16.500L14 21.500L23.500 10.500", 3.6, "#fff"))
befehl("waage", _l("M16 6V26M9 26H23M6 10H26", 2.4), _f("M2 18L6 10L10 18Q6 23 2 18ZM22 18L26 10L30 18Q26 23 22 18Z", "#ffd21f"))
befehl("wuerfel", _f("M16 4L27 10V22L16 28L5 22V10Z", "#fff", 2.2), _l("M5 10L16 16L27 10M16 16V28", 2.2))
befehl("aussehen", _f("M16 4C24 4 29 9 29 15C29 20 25 20 22 20C19 20 19 23 20 25C21 28 18 28 16 28C9 28 3 23 3 16C3 9 9 4 16 4Z", "#fff"), ci(10, 11, 2.6, "#d3261b", 0), ci(18, 9, 2.6, "#2f8f17", 0), ci(24, 14, 2.6, "#1763c6", 0), ci(8.500, 18.500, 2.6, "#ffd21f", 0))
befehl("material", _f("M4 11L16 5L28 11V22L16 28L4 22Z", "#d8a05c"), _l("M4 11L16 17L28 11M16 17V28"), _l("M8 15.500V20M12 17.500V22", 1.6, "#8f5a22"))
befehl("export", _f("M8 4H19L25 10V28H8Z", "#fff"), _l("M19 4V10H25"), _l("M16.500 13V22M12.500 18.500L16.500 22.500L20.500 18.500", 2.6, "#e06a00"))
befehl("zeichnung", _f("M4 5H28V27H4Z", "#fff"), _l("M8 9H14V14H8ZM18 9H23V14H18ZM8 18H14V23H8ZM18 20L21 18L24 20V23L21 25L18 23Z", 1.7))
befehl("punkt", _l("M16 4V11M16 21V28M4 16H11M21 16H28", 2, "#8a9aa3"), ci(16, 16, 4.5, "#ffd21f", 2.2, _K))
befehl(
    "variable",
    r(3, 6, 26, 20, "#fff", 4, 2, _K),
    _l("M13 10L11 22M20 10L18 22M8 13.5H24M7 18.5H23", 2.2, _B),
)
befehl(
    "version",
    _l("M10 9V23M10 18Q22 18 22 11", 2.4),
    ci(10, 7, 3.4, "#fff", 2, _K),
    ci(10, 25, 3.4, "#fff", 2, _K),
    ci(22, 8, 3.4, _B, 2, _K),
)
befehl("wandung", _f("M4 10L16 4L28 10V22L16 28L4 22Z", _B), _f("M9 11L16 7.500L23 11L16 14.500Z", "#33424b", 1.6), _l("M16 16V28"))
befehl("muster", r(4, 12, 7, 9, _B, 1, 2, _K), r(13, 12, 7, 9, "#bfe3f4", 1, 2, _K), r(22, 12, 7, 9, "#bfe3f4", 1, 2, _K))


# ================= Schreiben =================
def main():
    import os

    os.chdir(SEITE)
    ORDNER.mkdir(exist_ok=True)
    da = lambda n: not nur or n in nur
    gruppe = '<g stroke-linecap="round" stroke-linejoin="round">'
    svg = lambda x, y, b, h, i: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {b} {h}">{gruppe}{i}</g></svg>'
    for n, (f,) in TITEL.items():
        if da(n):
            save(n, rund(f()))
    for n, (f, b, h) in TEILE.items():
        if da(n):
            (ORDNER / f"{n}.svg").write_text(rund(svg(0, 0, b, h, f())) + "\n", "utf-8")
    if not nur or "koerper" in nur:
        koerperbilder()
    if not nur or "befehle" in nur:
        (ORDNER / "befehle").mkdir(exist_ok=True)
        for n, i in BEFEHLE.items():
            (ORDNER / "befehle" / f"{n}.svg").write_text(rund(svg(0, 0, 32, 32, i)) + "\n", "utf-8")
    for n, (f, *k) in FIGUREN.items():
        if da(n):
            (Path("bilder/figuren") / f"{n}.svg").write_text(rund(svg(*k, f())) + "\n", "utf-8")


if __name__ == "__main__":
    main()

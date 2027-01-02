"""Vorschaubilder und Skizze für Modul 2.8.1, gezeichnet aus inhalte/informatik/vorlagen-2-8-1.js.

Aufruf im Ordner der Webseite: python3 erzeuger/bilder-2-8-1-vorschau.py

Ergebnis:
  bilder/informatik/i281-ampel.svg …      kleine Bilder neben den Aufträgen für die Vektorwerkstatt
  bilder/informatik/i281-op-plus.svg …    Ergebnisse der vier Verknüpfungen
  bilder/informatik/i281-motivbau.svg     vier Schritte beim Bau des Beispielmotivs, i281-motivvergleich.svg: gut und überladen
  bilder/werkstatt/beispiel-motiv.svg     das Beispielmotiv allein
  bilder/werkstatt/skizze-kuh.png         Bleistiftskizze für Kapitel 10, passend zur Vorlage kuhKoerper
Ändert sich eine Vorlage, dieses Programm neu starten.
"""

import base64
import math
import re

import cv2
import numpy as np
from ort import SEITE
from playwright.sync_api import sync_playwright

ZIEL = f"{SEITE}bilder/informatik/i281-"

# Zeichnet eine Vorlage mit den Rechenwegen der Vektorwerkstatt als SVG
JS = r"""() => {
  const alle = o => (o.o ? o.o.flatMap(alle) : [o]);
  window.svg = (D, kasten, x = 0) => {
    const L = D.ebenen.filter(e => !e.vor).flatMap(e => e.o).flatMap(alle).filter(o => o.art != "bild");
    const b = kasten || [0, 0, D.b, D.h];
    const innen = L.map(o => `<path d="${PFADE.d(VEKTOR.umriss(o), 1)}"${o.fuell ? ` fill="${o.fuell}" fill-rule="evenodd"` : ' fill="none"'}${o.rand && o.dicke ? ` stroke="${o.rand}" stroke-width="${o.dicke}" stroke-linejoin="round"${o.rund ? ' stroke-linecap="round"' : ""}` : ""}/>`).join("");
    return x ? innen : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.join(" ")}">${innen}</svg>\n`;
  };
  window.lies = v => VEKTOR.einlesen(typeof v == "string" ? VORLAGEN[v] : v);
  window.form = o => VEKTOR.umriss(lies({ ebenen: [{ o: [o] }] }).ebenen[0].o[0]);
}"""


def vorschau():
    with sync_playwright() as p:
        br = p.chromium.launch(args=["--allow-file-access-from-files"])
        s = br.new_page()
        s.on("pageerror", lambda e: print("JS", e))
        s.goto(f"file://{SEITE}werkstatt.html")
        for name, datei in (
            ("WERKSTATT", "js/werkstatt/werkstatt.js"),
            ("PFADE", "js/werkstatt/pfade.js"),
            ("VEKTOR", "js/werkstatt/vektor.js"),
            ("PIXEL", "js/werkstatt/pixel.js"),
            ("VORLAGEN", "inhalte/informatik/vorlagen-2-8-1.js"),
        ):
            if s.evaluate(f"typeof {name} == 'undefined'"):
                s.add_script_tag(url=f"file://{SEITE}{datei}")
        s.wait_for_timeout(600)
        s.evaluate(JS)

        def w(n, t):
            with open(f"{ZIEL}{n}.svg", "w", encoding="utf-8") as f:
                f.write(t)

        for (
            k
        ) in "herzVektor ampel bluete fliese boden tropfen herzPfad blatt schluessel hausWelle wal motivGut".split():
            w(k, s.evaluate("k => svg(lies(k))", k))
        w("halbe", s.evaluate("() => svg(lies('kuhHalb'), [70, 110, 250, 440])"))
        w("kuh", s.evaluate("() => svg(lies('kuh'), [50, 10, 500, 560])"))
        w(
            "formen",
            s.evaluate("""() => svg(lies({ b: 600, h: 400, ebenen: [{ o: [
            { art: "rechteck", x: 330, y: 150, b: 200, h: 200, fuell: "#1a6fb8" },
            { art: "ellipse", x: 180, y: 190, b: 200, h: 200, fuell: "#ffb81c", rand: "#000000", dicke: 10 },
            { art: "stern", x: 480, y: 280, n: 6, innen: 0.5, b: 170, h: 190, fuell: "#c8102e" }] }] }))"""),
        )
        w(
            "flaggen",
            s.evaluate("""() => {
            const teil = (k, x) => `<g transform="translate(${x} 15)">${svg(lies(k), null, 1)}<path d="M0 0H300V200H0Z" fill="none" stroke="#11181b" stroke-width="4"/></g>`;
            return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 230">${teil("japan", 15)}${teil("tschechien", 345)}</svg>\\n`;
        }"""),
        )
        # Verknüpfungen: unten ein blauer Kreis, darüber ein zweiter
        s.evaluate("""() => {
            const k = (x, y, d) => form({ art: "ellipse", x, y, b: d, h: d });
            const r = (x, y, b, h, r) => form({ art: "rechteck", x, y, b, h, r });
            const [A, B] = [k(105, 100, 130), k(190, 100, 130)];
            const g = (T, c) => `<path d="${PFADE.d(T, 1)}" fill="${c}" fill-rule="evenodd" stroke="#11181b" stroke-width="5"/>`;
            const geist = `<g fill="none" stroke="#9aa7b0" stroke-width="3" stroke-dasharray="8 7"><path d="${PFADE.d(A, 1)}"/><path d="${PFADE.d(B, 1)}"/></g>`;
            const um = (i, b, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${h}">${i}</svg>\\n`;
            window.op = art => um(art == "teilen"
                ? g(PFADE.abbilden(PFADE.verbinde(A, B, "minus"), [1, 0, 0, 1, -14, 0]), "#8ed6f8") + g(PFADE.abbilden(PFADE.verbinde(A, B, "schnitt"), [1, 0, 0, 1, 14, 0]), "#8ed6f8")
                : geist + g(PFADE.verbinde(A, B, art), "#8ed6f8"), 300, 200);
            const plus = (...L) => L.reduce((a, b) => PFADE.verbinde(a, b, "plus"));
            window.mond = um([
                [PFADE.verbinde(k(150, 150, 200), k(200, 115, 170), "minus"), "#ffb81c"],
                [plus(k(340, 165, 110), k(410, 130, 140), k(480, 170, 100), r(410, 195, 250, 60, 30)), "#8ed6f8"],
                [PFADE.verbinde(k(660, 190, 190), r(660, 255, 220, 130, 0), "minus"), "#e868a2"],
            ].map(([T, c]) => `<path d="${PFADE.d(T, 1)}" fill="${c}"/>`).join(""), 800, 300);
        }""")
        for k in ("plus", "minus", "schnitt", "teilen"):
            w("op-" + k, s.evaluate("k => op(k)", k))
        w("mond", s.evaluate("() => mond"))
        # Vier Schritte beim Bau des Beispielmotivs: links oben beginnen
        w(
            "motivbau",
            s.evaluate("""() => {
            const D = lies("motivGut"), O = D.ebenen[0].o;
            const bis = [[0, 1], [0, 1, 2, 3], [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6]];
            const grau = (o, n) => n ? o : { ...o, fuell: "#9fb0b8" };
            return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1240 1240">${bis.map((I, n) => `<g transform="translate(${n % 2 * 620} ${(n >> 1) * 620})">${svg({ b: 600, h: 600, ebenen: [{ o: I.map(i => grau(O[i], n)) }] }, null, 1)}</g>`).join("")}</svg>\\n`;
        }"""),
        )
        w(
            "motivvergleich",
            s.evaluate(
                """() => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1230"><g transform="translate(200 0)">${svg(lies("motivGut"), null, 1)}</g><g transform="translate(200 630)">${svg(lies("motivVoll"), null, 1)}</g></svg>\\n`"""
            ),
        )
        with open(f"{SEITE}bilder/werkstatt/beispiel-motiv.svg", "w", encoding="utf-8") as f:
            f.write(
                s.evaluate(
                    "() => svg(lies('motivGut'), [40, 40, 520, 520]).replace('<svg ', '<svg width=\"520\" height=\"520\" ')"
                )
            )
        for k, g in (("anton", 56), ("crimson", 68), ("comic", 54), ("montserrat", 54)):
            w(
                "schrift-" + k,
                s.evaluate(
                    """([k, gr]) => svg(lies({ ebenen: [{ o: [{ art: "text", x: 210, y: 54, text: "Endlich 2027", schrift: k, gr, lauf: 0, bogen: 0, fuell: "#11181b" }] }] }), [0, 0, 420, 108])""",
                    [k, g],
                ),
            )
        d = s.evaluate("""async () => {
            const c = await PIXEL.zusammen(VORLAGEN.herzPixel), k = document.createElement("canvas");
            k.width = k.height = 320;
            const g = k.getContext("2d");
            g.imageSmoothingEnabled = false;
            g.drawImage(c, 0, 0, 320, 320);
            return k.toDataURL("image/png").split(",")[1];
        }""")
        with open(f"{ZIEL}herzPixel.png", "wb") as f:
            f.write(base64.b64decode(d))
        br.close()


# ---------- Bleistiftskizze ----------
def skizze():
    with open(f"{SEITE}inhalte/informatik/vorlagen-2-8-1.js", encoding="utf-8") as f:
        ganz = re.search(r'const GANZ =\s*"(M300 140.*?)"', f.read())[1]
    rng = np.random.default_rng(5)
    S = 2
    pap = np.full((600 * S, 600 * S), 247, np.float32)

    def kurve(d):
        p = np.array([float(x) for x in re.findall(r"[\d.]+", d)]).reshape(-1, 2)
        o, a = [], p[0]
        for i in range(1, len(p) - 2, 3):
            b, c, e = p[i : i + 3]
            t = np.linspace(0, 1, 40)[:, None]
            o += list((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t**3 * e)
            a = e
        return np.array(o)

    def strich(P, stark=1.0, mal=2, zittern=1.6, dick=2.2):
        nonlocal pap
        for k in range(mal):
            n = len(P)
            f = cv2.GaussianBlur(np.cumsum(rng.normal(0, 1, (n, 2)), 0).astype(np.float32), (1, 31), 0)
            f = (f - f.mean(0)) / (np.abs(f).max() + 1e-6) * zittern * 1.6 + rng.normal(0, zittern * 0.5, 2)
            q = (P + f) * S
            lage = np.zeros_like(pap)
            for i in range(n - 1):
                cv2.line(
                    lage,
                    tuple(int(v * 16) for v in q[i]),
                    tuple(int(v * 16) for v in q[i + 1]),
                    float(stark * (95 + 38 * math.sin(i * 0.13 + k) + rng.normal(0, 14))),
                    max(1, int(round(dick + rng.normal(0, 0.4)))),
                    cv2.LINE_AA,
                    4,
                )
            pap -= lage

    def ring(x, y, a, b, n=70):
        return np.array([[x + a * math.cos(t), y + b * math.sin(t)] for t in np.linspace(-0.3, 2 * math.pi, n)])

    gerade = lambda a, b, n=40: np.array(
        [[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] for t in np.linspace(0, 1, n)]
    )
    strich(gerade((300, 26), (300, 584), 60), 0.45, 1, 1)  # Spiegelachse
    strich(ring(300, 330, 150, 214), 0.2, 2, 4)
    strich(gerade((110, 262), (490, 262), 50), 0.22, 1, 1.4)
    strich(kurve(ganz), 1.05, 3, 1.5, 2.6)
    for s in (-1, 1):
        x = lambda v: 300 + s * v
        strich(np.array([[x(104), 158], [x(118), 100], [x(124), 46], [x(80), 84], [x(40), 138]]), 0.95, 3, 1.4)
        strich(ring(x(48), 262, 46, 46), 0.95, 3, 1.4)
        strich(ring(x(40), 268, 20, 20), 1, 2, 1)
        for i in range(-17, 18, 3):
            w = math.sqrt(max(0, 18**2 - i * i))
            strich(np.array([[x(40) - w, 268 + i - 3], [x(40), 268 + i], [x(40) + w, 268 + i + 2]]), 0.8, 1, 0.8)
        strich(ring(x(48), 418, 13, 17), 0.9, 2, 1)
        for k in range(6):
            strich(gerade((x(178 - k * 15), 196 + k * 3), (x(160 - k * 13), 232 + k * 3), 12), 0.4, 1, 1)
    strich(ring(300, 434, 118, 75), 0.8, 2, 2)
    strich(np.array([[262, 474], [282, 486], [300, 489], [318, 486], [338, 474]]), 0.9, 2, 1.2)
    # Kreuze: Hier kommen die fünf Knoten hin
    for x, y in ((300, 140), (92, 200), (206, 264), (176, 424), (300, 524)):
        strich(gerade((x - 11, y - 11), (x + 11, y + 11), 12), 1.3, 2, 0.5, 3)
        strich(gerade((x - 11, y + 11), (x + 11, y - 11), 12), 1.3, 2, 0.5, 3)
    rausch = lambda s: cv2.GaussianBlur(rng.normal(0, 1, pap.shape).astype(np.float32), (0, 0), s)
    pap += rausch(1.1) * 7 + rausch(40) * 60
    b = cv2.resize(pap.clip(40, 252).astype(np.uint8), (900, 900), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f"{SEITE}bilder/werkstatt/skizze-kuh.png", b // 6 * 6, [cv2.IMWRITE_PNG_COMPRESSION, 9])


if __name__ == "__main__":
    vorschau()
    skizze()

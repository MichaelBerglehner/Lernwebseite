"""Zeichnet aus fertigen Excel-Dateien die Bilder „So sieht es fertig aus“ für die Module 2.2.1 und 2.2.2, als SVG.

Aufruf im Ordner der Webseite: python3 erzeuger/excelbilder.py            alle Bilder
                               python3 erzeuger/excelbilder.py ziel-4     nur diese

Vorher müssen die Lösungen gebaut sein (excel-2-2-1.py und excel-2-2-2.py legen sie in /tmp ab).
Werte, Zahlenformate und bedingte Formatierungen rechnet die Webseite selbst aus (js/tabelle/), damit Bild und Excel-Check
zusammenpassen. BILDER: Name des Bildes → (Datei, Blatt, Bereich, Ordner). Diagramme kommen von allein dazu, wenn sie im
Bereich liegen.
"""

import base64
import html
import os
import sys
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter, range_boundaries
from playwright.sync_api import sync_playwright

from ort import SEITE

W, H = "/tmp/wiebke/wiebke-", "/tmp/hulda/hulda-"
BILDER = {
    "bilder/wiebke": {
        "ziel-1": (W + "01-buffet", "Buffet", "A1:G14"),
        "ziel-1b": (W + "01-buffet", "Helferpreise", "A1:D12"),
        "ziel-2": (W + "02-flugrechner", "Flugrechner", "A1:C16"),
        "ziel-2b": (W + "02-flugrechner", "Andere Beute", "A1:C11"),
        "ziel-3": (W + "03-kruemel", "Krümelwaage", "A1:F18"),
        "ziel-4": (W + "04-zeugen", "Zeugen", "A1:J16"),
        "ziel-5": (W + "05-wenn", "Fundstücke", "A1:C14"),
        "ziel-5b": (W + "05-wenn", "Steckbrief", "A1:E13"),
        "ziel-6": (W + "06-beutebuch", "Beutebuch", "A1:G18"),
        "ziel-7": (W + "07-alibi", "Flugbuch", "A1:H16"),
        "ziel-8": (W + "08-kartei", "Arten", "A1:E13"),
        "ziel-9": (W + "09-spur", "Hofplan", "A3:M9"),
        "ziel-9b": (W + "09-spur", "Ampel", "A1:E17"),
        "ziel-9c": (W + "09-spur", "Ganze Zeile", "A1:E17"),
        "ziel-10": (W + "10-labor", "Labor", "A1:G10"),
        "ziel-11": (W + "11-akte", "Deckblatt", "A1:D15"),
        "ziel-12": (W + "12-bilder", "Aussagen", "A1:H16"),
        "ziel-13": (W + "13-verdacht", "Verdächtige", "A1:L12"),
        "ziel-14": (W + "14-himbeereis", "Auswertung", "A1:F21"),
        "ziel-14b": (W + "14-himbeereis", "Verkauf", "A1:G17"),
    },
    "bilder/hulda": {
        "ziel-1": (H + "01-material", "Material", "A1:H22"),
        "ziel-2": (H + "02-probe", "Probe", "A1:I14"),
        "ziel-3": (H + "03-einlass", "Einlass", "A1:I21"),
        "ziel-4": (H + "04-baendchen", "Bändchen", "A4:E29"),
        "ziel-5": (H + "05-essen", "Theke", "A1:F16"),
        "ziel-5b": (H + "05-essen", "Kürzel", "A1:C14"),
        "ziel-6": (H + "06-kartei", "Schalter", "A1:D18"),
        "ziel-6b": (H + "06-kartei", "Bändchen", "A1:C19"),
        "ziel-7": (H + "07-anmeldung", "Anmeldung", "A1:H12"),
        "ziel-8": (H + "08-kasse", "Kasse", "A1:D12"),
        "ziel-9": (H + "09-nacht", "Flugbuch", "A1:F13"),
        "ziel-9b": (H + "09-nacht", "Kalender", "A1:D15"),
        "ziel-11": (H + "11-leuchten", "Wettbewerb", "A1:K14"),
        "ziel-12": (H + "12-kasse", "Kröten", "A1:F13"),
        "ziel-12b": (H + "12-kasse", "Scheinwerfer", "A1:D11"),
        "ziel-12c": (H + "12-kasse", "Tombola", "A1:C9"),
        "ziel-13": (H + "13-zentrale", "Notruf", "A1:E10"),
        "ziel-13b": (H + "13-zentrale", "Bericht", "A1:D13"),
        "ziel-14": (H + "14-pruefung", "Ausgang", "A1:E22"),
        "ziel-14b": (H + "14-pruefung", "Hannes", "A1:H13"),
        "ziel-14c": (H + "14-pruefung", "Leuchtbild", "A3:U15"),
    },
}

LIES = r"""async ([datei, blatt, zellen]) => {
  const d = await EXCELDATEI.lies(new File([Uint8Array.from(atob(datei), c => c.charCodeAt(0))], "x.xlsx"));
  const B = EXCELDATEI.blatt(d, blatt);
  const mix = (a, b, p) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - p) + parseInt(b.slice(i, i + 2), 16) * p).toString(16).padStart(2, "0")).join("");
  const skala = B.bedingt.filter(r => r.art == "colorScale");
  const Z = {};
  for (const a of zellen) {
    const o = TABELLE.ort(a);
    const s = EXCELDATEI.stil(d, B, a);
    const v = d.werk.roh(B.name, o.s, o.z);
    const t = TABELLE.zeig(v, s.code, true);
    let f = s.fuellung;
    let sf = t.farbe || s.farbe;
    const g = EXCELCHECK.gefaerbt(d, B, a);
    if (g?.regel.stil.fuellung) f = g.regel.stil.fuellung;
    for (const r of skala) if (EXCELCHECK.deckt(r.bereiche, a) && typeof v == "number") {
      const L = r.bereiche.flatMap(TABELLE.zellen).map(x => TABELLE.ort(x)).map(x => d.werk.roh(B.name, x.s, x.z)).filter(x => typeof x == "number");
      const [lo, hi] = [Math.min(...L), Math.max(...L)];
      const p = (v - lo) / (hi - lo);
      f = r.farben.length == 2 ? mix(r.farben[0], r.farben[1], p) : p < 0.5 ? mix(r.farben[0], r.farben[1], p * 2) : mix(r.farben[1], r.farben[2], p * 2 - 1);
    }
    Z[a] = { t: t.t, f, sf, fett: s.fett, g: s.groesse, waag: s.waag || (typeof v == "number" ? "right" : ""), r: Object.keys(s.rahmen || {}).length > 2 };
  }
  return { Z, D: B.diagramme };
}"""

esc = lambda t: html.escape(str(t), quote=True)
SCHRIFT = "Calibri, Carlito, Arial, sans-serif"


def diagramm(w, c, art, x, y, b, h):
    """Säulen oder Linie in den Farben von Excel. c: Diagramm aus openpyxl"""
    R = c.series[0]
    hol = lambda ref: [
        z.value for reihe in w.parent[ref.split("!")[0].strip("'")][ref.split("!")[1].replace("$", "")] for z in reihe
    ]
    V = hol(R.val.numRef.f)
    N = hol((R.cat.strRef or R.cat.numRef).f)
    text = lambda t: "".join(r.t for p in t.tx.rich.p for r in (p.r or [])) if t else ""
    titel, xt, yt = text(c.title), text(c.x_axis.title), text(c.y_axis.title)
    hi = max(V)
    schritt = next(s for s in (1, 2, 5, 10, 20, 50, 100, 200, 500, 1000) if hi / s <= 6)
    oben = (int(hi / schritt) + 1) * schritt if hi % schritt else hi
    l, r, o, u = x + 62, x + b - 18, y + 46, y + h - 58
    yy = lambda v: u - (u - o) * v / oben
    S = [f'<rect x="{x}" y="{y}" width="{b}" height="{h}" fill="#fff" stroke="#c3ccd1" stroke-width="1.5"/>']
    S.append(
        f'<text x="{x + b / 2}" y="{y + 30}" font-size="18" text-anchor="middle" fill="#40484d">{esc(titel)}</text>'
    )
    v = 0
    while v <= oben:
        S.append(
            f'<path d="M{l} {yy(v):.1f}H{r}" stroke="#d9dfe2"/><text x="{l - 8}" y="{yy(v) + 5:.1f}" font-size="14" text-anchor="end" fill="#40484d">{v}</text>'
        )
        v += schritt
    br = (r - l) / len(V)
    if art == "bar":
        for i, v in enumerate(V):
            f = "#2f8a3a" if v == hi else "#8fb7d6"
            S.append(
                f'<rect x="{l + br * (i + 0.2):.1f}" y="{yy(v):.1f}" width="{br * 0.6:.1f}" height="{u - yy(v):.1f}" fill="{f}"/>'
            )
    else:
        P = " ".join(f"{l + br * (i + 0.5):.1f},{yy(v):.1f}" for i, v in enumerate(V))
        S.append(f'<polyline points="{P}" fill="none" stroke="#2f6fa8" stroke-width="4" stroke-linejoin="round"/>')
    for i, n in enumerate(N):
        S.append(
            f'<text x="{l + br * (i + 0.5):.1f}" y="{u + 20}" font-size="14" text-anchor="middle" fill="#40484d">{esc(n if isinstance(n, str) else n.strftime("%H:%M"))}</text>'
        )
    S.append(
        f'<text x="{(l + r) / 2}" y="{y + h - 14}" font-size="14" text-anchor="middle" fill="#40484d">{esc(xt)}</text>'
    )
    S.append(
        f'<text transform="translate({x + 20} {(o + u) / 2}) rotate(-90)" font-size="14" text-anchor="middle" fill="#40484d">{esc(yt)}</text>'
    )
    return "".join(S)


def bild(seite, datei, blatt, bereich, titel):
    wb = load_workbook(datei + ".xlsx")
    wbv = load_workbook(datei + ".xlsx", data_only=True)
    w = wb[blatt]
    s1, z1, s2, z2 = range_boundaries(bereich)
    adr = lambda s, z: f"{get_column_letter(s)}{z}"
    alle = [adr(s, z) for z in range(z1, z2 + 1) for s in range(s1, s2 + 1)]
    E = seite.evaluate(LIES, [base64.b64encode(Path(datei + ".xlsx").read_bytes()).decode(), blatt, alle])
    KX, KY = 34, 26
    # Breite einer Spalte in Zeichen → Punkte
    xs = [KX]
    for s in range(s1, s2 + 1):
        xs.append(xs[-1] + round((w.column_dimensions[get_column_letter(s)].width or 11) * 8.6))
    ys = [KY]
    for z in range(z1, z2 + 1):
        ys.append(ys[-1] + round((w.row_dimensions[z].height or 18) * 1.45))
    b, h = xs[-1] + 2, ys[-1] + 2
    S = [f'<rect width="{b}" height="{h}" fill="#fff"/>']
    for i in range(len(xs) - 1):
        S.append(
            f'<rect x="{xs[i]}" y="0" width="{xs[i + 1] - xs[i]}" height="{KY}" fill="#e9edef" stroke="#b9c3c8"/><text x="{(xs[i] + xs[i + 1]) / 2}" y="18" font-size="14" text-anchor="middle" fill="#4a555b">{get_column_letter(s1 + i)}</text>'
        )
    for i in range(len(ys) - 1):
        S.append(
            f'<rect x="0" y="{ys[i]}" width="{KX}" height="{ys[i + 1] - ys[i]}" fill="#e9edef" stroke="#b9c3c8"/><text x="{KX / 2}" y="{(ys[i] + ys[i + 1]) / 2 + 5}" font-size="14" text-anchor="middle" fill="#4a555b">{z1 + i}</text>'
        )
    S.append(f'<rect width="{KX}" height="{KY}" fill="#dfe4e7" stroke="#b9c3c8"/>')
    flaechen, linien, texte = [], [], []
    for i in range(len(xs) - 1):
        for j in range(len(ys) - 1):
            q = E["Z"][adr(s1 + i, z1 + j)]
            x, y, br, ho = xs[i], ys[j], xs[i + 1] - xs[i], ys[j + 1] - ys[j]
            f = q["f"] or "#fff"
            flaechen.append(
                f'<rect x="{x}" y="{y}" width="{br}" height="{ho}" fill="{f}" stroke="{"#98a4ab" if q["r"] else "#e3e8ea"}"/>'
            )
            if not q["t"]:
                continue
            g = round((q["g"] or 12) * 1.36)
            links = q["waag"] not in ("right", "center")
            tx = x + 7 if links else x + br - 8 if q["waag"] == "right" else x + br / 2
            an = "" if links else f' text-anchor="{"end" if q["waag"] == "right" else "middle"}"'
            farbe = q["sf"] or "#1d2529"
            # Lange Überschriften auf zwei Zeilen
            T = [q["t"]]
            kopf = q["fett"] and q["waag"] == "center"
            if kopf and len(q["t"]) * g * 0.5 > br - 8 and " " in q["t"]:
                wo = q["t"].split(" ")
                T = [""]
                for teil in wo:
                    if T[-1] and len(T[-1] + " " + teil) * g * 0.5 > br - 8:
                        T.append(teil)
                    else:
                        T[-1] = (T[-1] + " " + teil).strip()
            # Ein langer Text läuft über die leeren Nachbarzellen und verdeckt deren Linien
            lang = len(q["t"]) * g * 0.5 + 12
            if (
                links
                and lang > br
                and not kopf
                and not any(E["Z"][adr(s, z1 + j)]["t"] for s in range(s1 + i + 1, s2 + 1) if xs[s - s1] < x + lang)
            ):
                linien.append(
                    f'<rect x="{x + 1}" y="{y + 1}" width="{round(min(lang, b - x - 4))}" height="{ho - 2}" fill="{f}"/>'
                )
            for n, t in enumerate(T):
                ty = y + ho / 2 + g * 0.34 + (n - (len(T) - 1) / 2) * g * 1.1
                texte.append(
                    f'<text x="{tx:g}" y="{ty:.1f}" font-size="{g}"{an} fill="{farbe}"{" font-weight=" + chr(34) + "700" + chr(34) if q["fett"] else ""}>{esc(t)}</text>'
                )
    S += flaechen + linien + texte
    for c in w._charts:
        a = c.anchor._from
        if not (s1 <= a.col + 1 <= s2 and z1 <= a.row + 1 <= z2):
            continue
        art = type(c).__name__
        x, y = xs[a.col + 1 - s1] + 6, ys[a.row + 1 - z1] + 6
        S.append(
            diagramm(
                wbv[blatt],
                c,
                "bar" if art == "BarChart" else "line",
                x,
                y,
                round(min(c.width * 38, b - x - 8)),
                round(min(c.height * 38, h - y - 8)),
            )
        )
    S.append(f'<rect x="1" y="1" width="{b - 2}" height="{h - 2}" fill="none" stroke="#11181b" stroke-width="2"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}" font-family="{SCHRIFT}" role="img" aria-label="{esc(titel)}">{"".join(S)}</svg>\n'


def main():
    os.chdir(SEITE)
    nur = sys.argv[1:]
    with sync_playwright() as p:
        br = p.chromium.launch(args=["--no-sandbox", "--allow-file-access-from-files"])
        s = br.new_page()
        s.goto("file://" + str(Path(SEITE) / "informatik.html"))
        s.wait_for_timeout(400)
        for ordner, L in BILDER.items():
            Path(ordner).mkdir(exist_ok=True)
            for n, (datei, blatt, bereich) in L.items():
                if nur and n not in nur:
                    continue
                t = bild(s, datei, blatt, bereich, f"Excel, Blatt {blatt}")
                Path(ordner, n + ".svg").write_text(t, "utf-8")
                print(ordner, n, len(t) // 1024, "KB")
        br.close()


if __name__ == "__main__":
    main()

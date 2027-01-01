"""Steht irgendwo ein Wort über den Rand seines Kastens hinaus? Der Test blättert jede Seite durch und misst jeden Text.

Aufruf im Ordner der Webseite:
  NUR=i18 python3 tests/text-im-kasten.py             ein Modul oder ein Lernbereich, sechs Bildschirmgrößen
  NUR=i18 python3 tests/text-im-kasten.py 1024x690    nur diese Größe
  python3 tests/text-im-kasten.py 1366x700            die ganze Webseite

Ausgabe: Seite, Text, Kasten und wie viele Pixel links, rechts, oben und unten noch frei sind (minus heißt: ragt hinaus).
"""

import os
import sys

from playwright.sync_api import sync_playwright

from seite import SEITE

GROESSEN = [(1366, 700), (1280, 585), (1180, 820), (1024, 690), (960, 900), (390, 800)]

MISS = """() => {
  const aus = [];
  const f = document.querySelector(".folie:not([hidden])");
  if (!f) return aus;
  const texte = document.createTreeWalker(f, NodeFilter.SHOW_TEXT);
  while (texte.nextNode()) {
    const n = texte.currentNode;
    const e = n.parentElement;
    if (!n.data.trim() || e.closest("svg, option, textarea, .dm-pfad, .dw-nurton, .ma-rad .fenster")) continue;
    // Zugeklappt sieht man nur die Überschrift
    if (e.closest("details:not([open])") && !e.closest("summary")) continue;
    const s = getComputedStyle(e);
    if (s.visibility == "hidden" || s.opacity == "0") continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    const R = [...r.getClientRects()].filter(q => q.width > 1 && q.height > 1);
    if (!R.length) continue;
    // nächster Kasten: etwas mit Rand, ein Knopf oder etwas, das Überstehendes abschneidet
    let k = e;
    let ks = s;
    while (k != f && !(parseFloat(ks.borderLeftWidth) > 0 || k.tagName == "BUTTON" || ks.overflowX != "visible")) {
      k = k.parentElement;
      ks = getComputedStyle(k);
    }
    if (k == f || ks.overflowX == "auto" || ks.overflowX == "scroll" || ks.textOverflow == "ellipsis") continue;
    const b = k.getBoundingClientRect();
    const frei = [
      Math.min(...R.map(q => q.left)) - b.left - parseFloat(ks.borderLeftWidth),
      b.right - parseFloat(ks.borderRightWidth) - Math.max(...R.map(q => q.right)),
      Math.min(...R.map(q => q.top)) - b.top,
      b.bottom - Math.max(...R.map(q => q.bottom)),
    ];
    if (frei[0] < 0 || frei[1] < 0 || frei[2] < -3 || frei[3] < -3)
      aus.push(`„${n.data.trim().slice(0, 40)}“ in ${(k.className || k.tagName).toString()}: ${frei.map(x => Math.round(x)).join(" / ")}`);
  }
  return [...new Set(aus)];
}"""

SEITEN = """nur => {
  const aus = [], fertig = new Set();
  for (const k in KLASSEN)
    for (const x of KLASSEN[k]) {
      const i = Array.isArray(x) ? x[0] : x;
      if (fertig.has(i) || THEMEN[i].zu || (nur && i != nur)) continue;
      fertig.add(i);
      (THEMEN[i].kapitel || []).forEach((kachel, j) =>
        (kachel.stunden || [kachel]).forEach((c, st) =>
          (c.schritte || []).forEach((s, m) => {
            const n = s.art == "aufgaben" ? s.aufgaben.length : 1;
            for (let q = 1; q <= n; q++)
              aus.push(`#${k}-${i}-${j + 1}${st ? "-" + (st + 1) : ""}/${m + 1}${q > 1 ? "." + q : ""}`);
          }),
        ),
      );
    }
  return aus;
}"""

if __name__ == "__main__":
    groessen = [tuple(map(int, a.split("x"))) for a in sys.argv[1:]] or GROESSEN
    zahl = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for w, h in groessen:
            s = b.new_page(viewport={"width": w, "height": h}, reduced_motion="reduce")
            s.route("https://**", lambda r: r.abort())
            for fach in ("informatik", "mathe"):
                s.goto(f"file://{SEITE}{fach}.html")
                seiten = s.evaluate(SEITEN, os.environ.get("NUR", ""))
                for anker in seiten:
                    s.evaluate("a => { location.hash = a }", anker)
                    s.wait_for_timeout(60)
                    s.evaluate("() => document.fonts.ready")
                    for zeile in s.evaluate(MISS):
                        zahl += 1
                        print(f"{w}x{h} {anker} {zeile}", flush=True)
                if seiten:
                    print(f"{w}x{h}: {len(seiten)} Seiten in {fach} angesehen", flush=True)
            s.close()
        b.close()
    print("Alles passt." if not zahl else f"{zahl} Texte ragen hinaus.")

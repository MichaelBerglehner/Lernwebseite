"""Spielt alle Aufgaben der Blockwerkstatt in Modul 1.2 im Browser durch.

Jede Stufe bekommt ihre Musterlösung. Danach muss es Sterne geben, auf allen Karten. Geprüft werden auch Vorhersagen,
Klicks, Tasten, das gemeinsame Spiel in Stunde 10, alle Tipps und die Umwandlung in Python und zurück.
Aufruf: python3 tests/blockwerkstatt.py [Nummer der Stunde ...]
Die Uhr im Browser läuft im Zeitraffer, sonst würde der Test eine halbe Stunde dauern.
"""

import sys

from playwright.sync_api import sync_playwright
from seite import SEITE

NUR = [int(x) for x in sys.argv[1:]] or range(1, 15)
VORN = ".folie:not([hidden]) "
fehler = 0


def sag(wo, text):
    global fehler
    fehler += 1
    print("FEHLER", wo, "–", text)


# Läuft in der Seite: Stufe öffnen, Musterlösung laden, Start drücken
STARTE = """([st]) => {
  const el = document.querySelector('.folie:not([hidden]) .bw'), b = el.stand();
  if (b.st != st) b.stufe(st);
  const B = el.stand(), s = window.SCHRITT, t = { ...s, ...s.stufen[st] };
  const F = s.welt.figuren ? Object.keys(s.welt.figuren) : ['ich'];
  if (s.modus != 'vorhersage') {
    const l = typeof t.loesung == 'string' ? { [F[0]]: t.loesung } : t.loesung;
    B.E.lade(Object.fromEntries(Object.entries(l).map(([f, x]) => [f, SPRACHE.ausPython(x, s.welt.art, { liste: BLOCKSTAND.liste })])));
    // Bausteine -> Python -> Bausteine muss dasselbe ergeben
    for (const f in B.E.prog) {
      const p = SPRACHE.pythonText(B.E.prog[f], BLOCKSTAND.liste);
      const q = SPRACHE.pythonText(SPRACHE.ausPython(p, s.welt.art, { liste: BLOCKSTAND.liste }), BLOCKSTAND.liste);
      if (p != q) return 'Python stimmt nicht: ' + p + ' / ' + q;
    }
  } else {
    // Vorhersage: ausrechnen, wo das Tier stehen bleibt, und das Feld anklicken
    const W = WELTEN.raster({ ...s.welt, ...t }, {}, 0);
    LAUF.sofort({ figuren: { ich: SPRACHE.ausPython(t.programm, 'raster', { liste: BLOCKSTAND.liste }) }, welt: W });
    const [x, y] = W.ort();
    const r = el.querySelector(`.bw-felder [data-x="${x}"][data-y="${y}"]`);
    if (!r) return 'Feld zum Anklicken fehlt';
    r.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
  el.querySelector('.bw-tempo input').value = 4;
  el.querySelector('.bw-tempo input').oninput();
  el.querySelector('.bw-start').click();
  // Bühne: Eingaben aus den Zielen oder aus probe, Spiele steuert der eingebaute Spieler
  if (s.welt.art != 'buehne') return '';
  const E = t.probe || (t.ziele || s.welt.ziele || []).flatMap((z, i) => Array.from({ length: z.mal || 1 }, (_, k) => {
    const zeit = 400 + i * 2600 + k * 300;
    return z.durch == 'klick' ? [[zeit, 'klick', '', z.figur]] : z.durch == 'taste' ? [[zeit, 'taste', z.taste || 'leer'], [zeit + 60, 'los', z.taste || 'leer']] : [];
  }).flat());
  const TASTE = { leer: ' ', links: 'ArrowLeft', rechts: 'ArrowRight', hoch: 'ArrowUp', runter: 'ArrowDown' };
  const druck = (art, k) => document.body.dispatchEvent(new KeyboardEvent(art, { key: TASTE[k], bubbles: true, cancelable: true }));
  E.forEach(([zeit, art, w, f]) => setTimeout(() => {
    if (art == 'klick') el.querySelector(`.bw-spieler[data-n="${f}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    else druck(art == 'taste' ? 'keydown' : 'keyup', w);
  }, zeit));
  if (t.bot) {
    const danebenAb = /BOT\\(2, true\\)/.test(window.BOTTEXT || '') ? 2 : 0;
    const uhr = setInterval(() => {
      const { W, L } = el.stand();
      if (!L?.laeuft) return clearInterval(uhr);
      const Z = W.zustand(), n = Z.log.filter(x => x.b == 'hoch').length;
      const d = Z.F.ball.x - Z.F.rosi.x + (Z.F.ball.x > 0 ? 9 : -9), ruhe = window.DANEBEN && n >= 2;
      W.taste('rechts', ruhe ? Z.F.ball.x < 0 : d > 9);
      W.taste('links', ruhe ? Z.F.ball.x >= 0 : d < -9);
    }, 16);
  }
  return '';
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    g = browser.new_page(viewport={"width": 1366, "height": 768})
    g.route("https://**", lambda r: r.abort())
    g.on("pageerror", lambda e: sag(g.url.split("#")[-1], str(e)))
    g.clock.install()
    stufen = 0
    for n in NUR:
        g.goto(f"file://{SEITE}informatik.html#7-i12-{n}")
        g.clock.run_for(600)
        for i in range(g.evaluate(f"THEMEN.i12.kapitel[{n - 1}].schritte.length")):
            s = g.evaluate(
                f"(()=>{{const s=window.SCHRITT=THEMEN.i12.kapitel[{n - 1}].schritte[{i}];return s.art=='bloecke'&&{{titel:s.titel,n:s.stufen.length,arena:s.welt.art=='arena'}}}})()"
            )
            if not s:
                continue
            g.evaluate(f"location.hash='7-i12-{n}/{i + 1}'")
            for _ in range(50):
                g.clock.run_for(100)
                if g.evaluate("!!document.querySelector('.folie:not([hidden]) .bw')?.stand"):
                    break
                g.wait_for_timeout(20)
            # Alle Tipps einmal öffnen, der letzte zeigt die ganze Lösung
            for _ in range(5):
                g.locator(VORN + ".hilfe").click()
                g.clock.run_for(60)
            if g.locator(VORN + ".tippfeld:not([hidden])").count():
                g.locator(VORN + ".hilfe").click()
            for st in range(s["n"]):
                stufen += 1
                wo = f"{n}/{i + 1} {s['titel']} {'*' * (st + 1)}"
                g.evaluate(f"window.DANEBEN={'true' if 'vorbei' in s['titel'] else 'false'}")
                e = g.evaluate(STARTE, [st])
                if e:
                    sag(wo, e)
                    continue
                gut = False
                for _ in range(140):
                    g.clock.run_for(1000)
                    m = g.evaluate(
                        "(()=>{const m=document.querySelector('.folie:not([hidden]) .bw-meldung');return m.hidden?null:[m.className,m.textContent]})()"
                    )
                    if m:
                        gut = "gut" in m[0]
                        if not gut:
                            sag(wo, m[1])
                        break
                else:
                    sag(wo, "Es passiert nichts. " + g.inner_text(VORN + ".bw-ziele"))
                if gut and g.evaluate(f"BLOCKSTAND.sterne[THEMEN.i12.kapitel[{n - 1}].titel+{i}]") != st + 1:
                    sag(wo, "Stern fehlt")
        print(f"Stunde {n} fertig, bisher {stufen} Stufen, {fehler} Fehler", flush=True)
    browser.close()
sys.exit(1 if fehler else 0)

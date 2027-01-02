"""Gemeinsames der Tests für Klasse 8 (mathe-8-dv.py, mathe-8-te.py): Handgriffe in den Werkstätten, die Übersicht mit dem Bild aus
Teilen (bauplan.js), die Sterne, das Merken im Browser und der Ablauf.

Angaben beim Aufruf, zum Beispiel  python3 tests/mathe-8-te.py 1180x820 2 5-2:
  (nichts)     alles auf einem Laptop (1366x768)
  1180x820     Größe des Bildschirms
  2 5-2        nur diese Kacheln (Nummer aus der Adresse, 5 ist 1.5 oder 3.5), 5-2 nur die 2. Stunde
  bilder       dazu Bilder von jedem Zwischenstand in /tmp/w/mathe8
  texte        keine Kachel, nur die Rechnungen in den Texten und die Übersicht
  safari       rechnet wie ältere Safari-Versionen: Stimmt die Stelle unter dem Finger?"""

import json
import os
import re
import sys

from playwright.sync_api import sync_playwright

from mathe_hand import *

WAS = sys.argv[1:]
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
NUR = [x for x in WAS if re.fullmatch(r"\d+(-\d+)?", x)]
TEXTE = "texte" in WAS
ORT = "/tmp/w/mathe8/"
os.makedirs(ORT, exist_ok=True)


# ---------- Handgriffe in den Werkstätten ----------
def waehle(h, richtig, falsch=True, platz=""):
    """Eine Antwort mit diesem Anfang antippen, vorher eine falsche"""
    K = h.g.locator(F + f"{platz} .ma-wahl button")
    T = [t.replace("\u00a0", " ") for t in K.all_inner_texts()]
    r = next((i for i, t in enumerate(T) if t.startswith(richtig)), None)
    h.soll(r is not None, f"Antwort „{richtig}“ fehlt in {T}")
    if r is None:
        return
    if falsch:
        K.nth(1 if r == 0 else 0).click()
        h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"falsche Antwort statt „{richtig}“ zählt")
        h.schau(f"{richtig[:20]} falsch")
    K.nth(r).click()
    h.schau(richtig[:20])


def regler(h, wert, i=0):
    """Schieberegler auf einen Wert stellen"""
    h.g.evaluate(
        """([s, i, w]) => {
          const r = document.querySelectorAll(s)[i];
          r.value = w;
          r.dispatchEvent(new Event("input", { bubbles: true }));
          r.dispatchEvent(new Event("change", { bubbles: true }));
        }""",
        [F + ".mg-regler input", i, wert],
    )
    h.g.wait_for_timeout(40)


def knoepfe(h):
    """Die Knöpfe − und + an jedem Schieberegler: einen Schritt vor und wieder zurück"""
    R = h.g.locator(F + ".mg-regler")
    for i in range(R.count()):
        r = R.nth(i)
        if r.locator("input").is_disabled():
            continue
        wert = lambda: float(r.locator("input").input_value())
        v, schritt = wert(), float(r.locator("input").get_attribute("step"))
        r.locator("button").nth(1).click()
        h.soll(abs(wert() - v - schritt) < 0.001, f"Knopf + am Regler {i + 1}: {v} wird zu {wert()}")
        r.locator("button").nth(0).click()
        h.soll(abs(wert() - v) < 0.001, f"Knopf − am Regler {i + 1}: {wert()} statt {v}")


def mehrfach(h, falsch, richtig):
    """Mehrere Antworten antippen, zuerst die falschen, dann die richtigen Nummern"""
    K = h.g.locator(F + ".ma-antwort [data-i]")
    for i, L in enumerate((falsch, richtig)):
        for j in range(K.count()):
            if (K.nth(j).get_attribute("aria-pressed") == "true") != (j in L):
                K.nth(j).click()
        h.klick(".ma-antwort button[type=submit]")
        if not i:
            h.soll(h.g.locator(F + ".ma-hinweis.falsch").count() == 1, f"Auswahl {L} zählt")
            h.schau("Auswahl falsch")


# ---------- Übersicht: Kacheln, Bild aus Teilen, Sterne, Merken ----------
def uebersicht(h, K, o):
    g = h.g
    h.wo = "Übersicht"
    basis = "#" + o["adresse"]

    def auf(hash=basis):
        g.goto("about:blank")
        g.goto(SEITE_M + hash)
        g.locator(".mb-bild").wait_for()

    auf()
    g.evaluate("localStorage.clear()")
    auf()
    gibt = [k for k in K if fertig(k)]
    h.soll(len(K) == sum(o["gruppen"]), f"{len(K)} Kacheln statt {sum(o['gruppen'])}")
    h.soll(sum(len(stunden(k)) for k in gibt) == o["stunden"], f"{sum(len(stunden(k)) for k in gibt)} Stunden statt {o['stunden']}")
    T = g.locator(".themen li h3").all_inner_texts()
    h.soll(T == [re.sub(r"<[^>]*>", "", k["titel"]) for k in K], f"Kacheln: {T}")
    h.soll([t.split(" ")[0] for t in T] == [f"{o['nr']}.{i}" for i in range(1, len(K) + 1)], "falsche Nummern")
    h.soll([g.locator(".themen").nth(i).locator("li").count() for i in range(g.locator(".themen").count())] == o["gruppen"], "Gruppen stimmen nicht")
    h.soll(g.locator(".themen .bald").count() == len(K) - len(gibt), "offene Kacheln ohne Inhalt")
    h.soll(g.locator(".mb-bild img").count() == len(gibt) + 1 and g.locator(".mb-bild .da").count() == 0, "Bild am Anfang nicht leer")
    # Jedes Bild einmal laden, auch wenn es weiter unten steht und deshalb noch wartet
    fehlt = g.evaluate("""Promise.all([...document.querySelectorAll(".mb-bild img, .themen img")].map(b => new Promise(ja => {
      const i = new Image();
      i.onload = () => ja("");
      i.onerror = () => ja(b.src);
      i.src = b.src;
    }))).then(L => L.filter(Boolean))""")
    h.soll(not fehlt, f"Bilder fehlen: {fehlt}")
    h.soll(g.evaluate("document.documentElement.scrollWidth <= innerWidth"), "zu breit")
    # Der Knopf „Als Nächstes“ führt zur ersten Übung
    g.locator(".mb-stand a").click()
    g.wait_for_timeout(100)
    erste = next(s for s in stunden(K[0])[0]["schritte"] if s["art"] == "training")
    h.soll(h.text("h2") == erste["titel"], f"„Als Nächstes“ führt zu {h.text('h2')}")
    auf()

    # Jede Stunde hat ihren Knopf, und er führt zu ihr
    for i, k in enumerate(K):
        for j, st in enumerate(k.get("stunden", [])):
            auf()
            g.locator(".themen li").nth(i).locator(".mr-stunden a").nth(j).click()
            g.wait_for_timeout(80)
            h.soll(h.text("h2") == f"{j + 1}. Stunde: {st['titel']}", f"{k['titel']}: Knopf {j + 1} führt zu {h.text('h2')}")

    # Eine Kachel ohne Inhalt führt zurück zur Übersicht
    bald = [i for i, k in enumerate(K, 1) if not fertig(k)]
    if bald:
        auf(f"{basis}-{bald[0]}")
        h.soll(g.evaluate("location.hash") == basis, "leere Kachel geht auf")

    # Mit jedem Stern wächst das Bild. Ohne Häkchen ist nach dem Neuladen alles weg, mit Häkchen bleibt es
    alle = lambda ks: [s["was"] for k in ks for st in stunden(k) for s in st["schritte"] if s["art"] == "training"]
    setze = """([L, n]) => {
      L.forEach(id => (TRAINING.stand[id] = [n, 0, 0].map(x => Math.min(x, TRAINING.zielVon(id)))));
      dispatchEvent(new Event("uebung"));
    }"""
    auf()
    g.evaluate(setze, [alle(K[:1]), 9])
    g.evaluate(f"location.hash = '{basis}-1/ende'")
    g.wait_for_timeout(100)
    h.soll(o["erstes"] in h.text(".mb-neu"), f"letzte Seite: {h.text('.mb-neu')}")
    g.evaluate(f"location.hash = '{basis}'")
    g.wait_for_timeout(100)
    h.soll(g.locator(".mb-bild .da").count() == 1, "erster Teil steht nicht")
    h.soll(f"1 von {len(gibt)}" in g.locator(".mb-stand").inner_text(), "falsch gezählt")
    h.soll(o["zweites"] in g.locator(".mb-stand").inner_text(), "nächster Teil fehlt")
    h.soll(g.evaluate("localStorage.length") == 0, "ohne Häkchen gespeichert")
    auf()
    h.soll(g.locator(".mb-bild .da").count() == 0, "Sterne ohne Häkchen gemerkt")
    g.locator(".li-merk input").check()
    g.evaluate(setze, [alle(gibt), 9])
    auf()
    d = json.loads(g.evaluate(f"localStorage.{o['ort']}"))
    h.soll(set(d) == {"stand"} and set(d["stand"]) == set(alle(gibt)), f"gespeichert: {list(d)}")
    h.soll(g.evaluate("Object.keys(localStorage).join()") == o["ort"], "anderer Name im Browser")
    h.soll(g.locator(".mb-bild .da").count() == len(gibt), f"{g.locator('.mb-bild .da').count()} von {len(gibt)} Teilen stehen")
    h.soll(o["voll"] in g.locator(".mb-stand").inner_text(), "kein Lob am Ende")
    g.locator(".mr-neu").click()
    g.locator(".mr-neu").click()
    g.wait_for_timeout(400)
    g.locator(".mb-bild").wait_for()
    h.soll(g.locator(".mb-bild .da").count() == 0 and not g.evaluate(f"localStorage.{o['ort']}"), "„Neu anfangen“ löscht nicht alles")

    # Die Dateien kommen erst, wenn jemand den Lernbereich öffnet. Andere Klassen sehen die alten Figuren
    g.goto("about:blank")
    g.goto(SEITE_M + "#8")
    g.wait_for_timeout(200)
    h.soll(g.evaluate("typeof BAUPLAN") == "undefined", "Dateien sind schon vorher geladen")
    g.goto(SEITE_M + "#5-nat-2/2")
    g.wait_for_timeout(300)
    h.soll("/figuren/" in (g.locator(F + "img").first.get_attribute("src") or ""), "Klasse 5 zeigt Bilder von Klasse 8")


# ---------- Ablauf ----------
def los(o, werke):
    """o: thema (Kürzel), adresse, ort (Name im Browser), nr (Nummer des Lernbereichs), gruppen (Kacheln je Abschnitt), stunden,
    erstes, zweites, voll (Texte der Übersicht), abschnitte (erste Kachel jedes Teils mit eigenem Zirkel), texte (so viele
    Rechnungen stehen mindestens in den Texten), terme: Texte mit Variablen, falsch: Diese Rechnungen stehen absichtlich da"""

    def entdecken(h, s):
        h.schau("Anfang")
        h.soll(not h.bereit(), "schon gelöst")
        h.g.locator(F + ".hilfe").click()
        h.schau("Hilfe")
        {**werke, "kette": kette}[s["was"]](h, s)
        h.soll(h.bereit(), "Pfeil nicht bereit")
        h.schau("Ende")

    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
        g = b.new_page(viewport={"width": B, "height": H}, reduced_motion="reduce")
        g.route("https://**", lambda r: r.abort())
        if "safari" in WAS:
            g.add_init_script(SAFARI)
        g.set_default_timeout(4000)
        h = Hand(g, o["adresse"], [], ORT if "bilder" in WAS else "")
        h.abschnitte = o["abschnitte"]
        g.on("pageerror", lambda e: h.fehler.append(f"{h.wo}: {e}"))
        g.goto(SEITE_M + "#" + o["adresse"])
        g.locator(".mb-bild").wait_for()
        h.alle = json.loads(g.evaluate(f"JSON.stringify(THEMEN.{o['thema']}.kapitel)"))
        if not NUR:
            rechnungen(h, h.alle, o.get("falsch", ()), o["texte"], o.get("terme", False))
            uebersicht(h, h.alle, o)
        if not TEXTE:
            spiele(h, {**ARTEN, "entdecken": entdecken}, NUR)
        b.close()
        sys.exit(bericht(h, f"{B}x{H}"))

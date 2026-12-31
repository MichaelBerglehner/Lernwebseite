"""Modul 2.6.1 (Pythia versteht dich): Ein erfundener Schüler arbeitet alle 14 Stunden im Browser durch. Jedes Programm
wird erst so gestartet, wie es dasteht (das darf noch nicht reichen), dann mit der Musterlösung. Vorhersagen, Struktogramme
und Spiele werden zuerst falsch und dann richtig gelöst. Danach kommen Projekt, Projektmappe, Merken und Hilfen dran.
Übersicht und Urkunde prüft geschichten.py, die Python-Werkstatt selbst python-werkstatt.py. Dauert etwa vier Minuten.

python3 tests/modul-2-6-1.py             alles
python3 tests/modul-2-6-1.py 5 9         nur Stunde 5 und 9
python3 tests/modul-2-6-1.py projekt     nur die Projektmappe mit Drucken und Speichern
python3 tests/modul-2-6-1.py merken      nur das Merken der Programme
python3 tests/modul-2-6-1.py halt        nur Haltepunkte und Schritt für Schritt
python3 tests/modul-2-6-1.py texte       nur Minuten, Tipps und Musterlösungen, geht schnell
python3 tests/modul-2-6-1.py bilder 5    dazu ein Bild von jeder Seite in /tmp/w/py261
python3 tests/modul-2-6-1.py 1024x690 5  anderer Bildschirm
"""

import json
import os
import re
import subprocess
import sys

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
BILDER = "bilder" in WAS
STUNDEN = [int(x) for x in WAS if x.isdigit()]
TEILE = [x for x in WAS if x in ("projekt", "merken", "texte", "halt")]
B, H = next((map(int, x.split("x")) for x in WAS if re.fullmatch(r"\d+x\d+", x)), (1366, 768))
ORT = "/tmp/w/py261"
os.makedirs(ORT, exist_ok=True)
gut = schlecht = 0


def pr(name, ok, dazu=""):
    global gut, schlecht
    if ok:
        gut += 1
    else:
        schlecht += 1
        print("FEHLER", name, str(dazu)[:400])


# ---------- Ohne Browser: Zeiten, Tipps, Musterlösungen ----------
NODE = r"""
const fs = require("fs"), vm = require("vm");
const u = vm.createContext({ console, performance, setTimeout, clearTimeout, MessageChannel });
const lies = f => vm.runInContext(fs.readFileSync(f, "utf8"), u, { filename: f });
["lesen", "laufen", "wortschatz", "fahren", "pythia", "plan", "buehne", "pruefen"].forEach(f => lies(`js/python/${f}.js`));
u.THEMEN = { i261: {} };
u.PYSTAND = { prog: {}, sterne: {}, kaefer: {} };
lies("inhalte/informatik/projekte-2-6-1.js");
lies("inhalte/informatik/modul-2-6-1.js");
console.log(JSON.stringify(vm.runInContext(`(() => {
  const A = [];
  let stufen = 0;
  const klag = (wo, t) => A.push([wo, t]);
  const nackt = t => String(t).replace(/<[^>]+>/g, "");
  THEMEN.i261.kapitel.forEach((K, k) => {
    const zeit = K.schritte.filter(s => !s.zusatz).reduce((a, s) => a + s.min, 0);
    if (!(zeit >= 40 && zeit <= 45)) klag(K.titel, "dauert " + zeit + " Minuten");
    K.schritte.forEach((s, n) => {
      const wo = (k + 1) + "/" + (n + 1) + " " + s.titel;
      if (s.zusatz && s.min) klag(wo, "Zusatz hat Minuten");
      if (s.art == "planer" && s.loesung) [s.loesung].flat().forEach(t => PLAN.struktogramm(PLAN.ausPython(PY.lies(t), t)));
      if (s.art == "spiel" && s.name == "pythia-kaefer")
        s.daten.programme.forEach((P, i) => {
          // Syntaxfehler: Pythia meldet genau diese Zeile. Laufzeitfehler auch. Logikfehler: läuft durch oder hört nie auf
          const r = PY.sofort(P.code, { ein: ["14", "14"], ohneFrage: true, grenze: 20000 });
          const art = !r.fehler ? "logik" : r.fehler.art == "SyntaxError" || r.fehler.art == "IndentationError" ? "syntax" : r.fehler.art == "Endlos" ? "logik" : "laufzeit";
          if (r.fehler && art != "logik" && r.fehler.zeile != P.zeile) klag(wo + " Käfer " + (i + 1), "Zeile " + r.fehler.zeile + " statt " + P.zeile);
          if (art != P.art && !(P.kaefer == "endlosraupe")) klag(wo + " Käfer " + (i + 1), art + " statt " + P.art);
          if (!PY.KAEFER[P.kaefer]) klag(wo, "Käfer " + P.kaefer);
        });
      if (s.art == "spiel" && s.name == "pythia-kiste")
        s.daten.runden.forEach((R, i) => {
          const D = Array.from({ length: 60 }, (_, x) => x).filter(x => PY.sofort(R.programm, { ein: ["" + x], ohneFrage: true }).aus != PY.sofort(R.soll, { ein: ["" + x], ohneFrage: true }).aus);
          if (D.length != 1) klag(wo + " Kiste " + (i + 1), "falsch bei " + D);
        });
      if (s.art != "python") return;
      let davor = "";
      s.stufen.forEach((T, i) => {
        stufen++;
        const hier = wo + " ★" + (i + 1);
        if (T.hilfe?.length != 2) klag(hier, "braucht zwei Tipps");
        if (s.modus == "vorhersage") {
          const N = Object.keys(T.werte || {});
          const L = N.length ? T.werte[N[0]].map((_, j) => Object.fromEntries(N.map(a => [a, T.werte[a][j % T.werte[a].length]]))) : [{}];
          L.forEach(w => {
            const r = PY.sofort(T.programm.replace(/«(\\w+)»/g, (_, a) => w[a]), { ein: T.ein || [], ohneFrage: true });
            if (r.fehler) klag(hier, r.fehler.original);
            if (r.aus.trimEnd().split("\\n").length > T.zeilen) klag(hier, "mehr als " + T.zeilen + " Zeilen");
          });
          return;
        }
        if (s.frei) {
          const r = T.anfang && PY.sofort(T.anfang, { eigeneKarte: true, grenze: 400000 });
          if (r?.fehler) klag(hier, r.fehler.original);
          return;
        }
        const r = PRUEFE(T, T.loesung);
        if (r.fehler) klag(hier, "Musterlösung: " + r.fehler.original);
        [...r.ziele, ...r.proben].filter(z => !z.ok).forEach(z => klag(hier, "Musterlösung: " + nackt(z.t || z.ein) + ": " + nackt(z.w)));
        if (!r.ziele.length && !r.proben.length) klag(hier, "nichts wird geprüft");
        if (PRUEFE(T, T.anfang ?? davor).alles) klag(hier, "Der Anfang reicht schon");
        davor = T.loesung;
      });
    });
  });
  Object.entries(PROJEKTE_261).forEach(([k, P]) => {
    const r = PY.sofort(P.start, { ein: { kunst: ["red", "5"], futter: ["Kai", "3"], abenteuer: ["links"] }[k] || ["Kai"], ohneFrage: true, grenze: 200000 });
    if (r.fehler || r.offen) klag("Projekt " + k, r.fehler?.original || "wartet auf Eingaben");
    if (P.eva.length != 3 || !P.mehr.length) klag("Projekt " + k, "unvollständig");
  });
  return [stufen, A];
})()`, u)));
"""


def texte():
    r = subprocess.run(["node", "-e", NODE], cwd=SEITE, capture_output=True, text=True)
    pr("Node", r.returncode == 0, r.stderr)
    if r.returncode:
        return
    n, A = json.loads(r.stdout)
    for wo, t in A:
        pr(wo, False, t)
    pr("Stufen", n > 100, n)
    print(f"Texte: {n} Stufen nachgerechnet, {len(A)} Fehler")


# ---------- Im Browser ----------
F = ".folie:not([hidden])"


class Seite:
    def __init__(self, br, url, **kontext):
        self.c = br.new_context(viewport={"width": B, "height": H}, accept_downloads=True, **kontext)
        self.g = self.c.new_page()
        self.fehler = []
        self.g.on("pageerror", lambda e: self.fehler.append(str(e)))
        self.g.on(
            "console", lambda m: self.fehler.append(m.text) if m.type == "error" and "404" not in m.text else None
        )
        self.g.on("dialog", lambda d: d.accept())
        self.url = url
        self.g.goto(url + "informatik.html#9-i-i261-1/1")
        self.g.wait_for_timeout(500)

    def geh(self, st, i):
        self.g.evaluate(f"location.hash='#9-i-i261-{st}/{i}'")
        self.g.wait_for_timeout(120)
        self.g.wait_for_function(f"!document.querySelector('{F} .pyw-warten')")
        self.g.wait_for_timeout(120)

    def l(self, x):
        return self.g.locator(f"{F} {x}")

    def js(self, t, *a):
        return self.g.evaluate(t, *a)

    def bild(self, n):
        if BILDER:
            self.g.screenshot(path=f"{ORT}/{n}.png")

    def fertig(self):
        """Der Pfeil nach rechts heißt „Weiter“, sobald ein Schritt gelöst ist"""
        return "Überspringen" not in self.g.inner_text(".vor")


HOL = "([k,n])=>{const s=THEMEN.i261.kapitel[k].schritte[n];return JSON.parse(JSON.stringify(s))}"


def starte(s, ein=(), geduld=20):
    """Startet das Programm und füllt alle Eingaben aus"""
    E = [str(x) for x in ein]
    s.l(".pyw-start").click()
    for _ in range(geduld * 20):
        lage = s.js(f"document.querySelector('{F} .pyw').dataset.lage")
        if s.l(".pyw-aus form").count():
            if not E:
                s.l(".pyw-start").click()  # Stopp
                return "wartet"
            s.l(".pyw-aus form input").fill(E.pop(0))
            s.l(".pyw-aus form button").click()
        elif lage == "aus":
            return "aus"
        s.g.wait_for_timeout(30)
    s.l(".pyw-start").click()
    return "läuft noch"


def python(s, wo, x, k, n):
    S = x["stufen"]
    tempo = "document.querySelector('%s .pyw-tempo input')" % F
    s.js(f"(()=>{{const t={tempo};t.value=t.max;t.dispatchEvent(new Event('input',{{bubbles:true}}))}})()")
    for i, T in enumerate(S):
        hier = f"{wo} ★{i + 1}"
        if len(S) > 1:
            s.l(".pyw-stufen button").nth(i).click()
            s.g.wait_for_timeout(60)
        if x.get("modus") == "vorhersage":
            f = s.l(".pyw-vorher textarea")
            pr(f"{hier}: Start erst nach der Vorhersage", s.l(".pyw-start").is_disabled())
            f.fill("Quatsch")
            starte(s, T.get("ein", []))
            pr(f"{hier}: falsche Vorhersage", s.l(".pyw-vergleich .p-nein").count() > 0)
            s.l(".pyw-blase button").click()
            soll = s.js(
                f"PY.sofort(document.querySelector('{F} .pyw').werk.E.text,{{ein:{json.dumps(T.get('ein', []))},ohneFrage:true}}).aus"
            )
            s.l(".pyw-vorher textarea").fill(soll)
            starte(s, T.get("ein", []))
            pr(
                f"{hier}: richtige Vorhersage",
                s.l(".pyw-stufen .ok").count() > i or (len(S) == 1 and s.fertig()),
                s.l(".pyw-blase").inner_text(),
            )
            s.bild(f"{k}-{n}-{i + 1}")
            continue
        ein = T.get("beispiel") or (T.get("proben") or [[]])[0]
        setz = f"t=>document.querySelector('{F} .pyw').werk.E.setz(t)"
        if x.get("frei"):
            s.js(setz, T["anfang"] if "import" in T["anfang"] else 'print("Hallo")')
            lage = starte(s, [])
            pr(
                f"{hier}: läuft",
                lage == "aus" and s.l(".pyw-blase.gut").count() == 1,
                (lage, s.l(".pyw-blase").inner_text()),
            )
            continue
        if T.get("anfang") and "hört nie auf" not in str(T["text"]) and "Schafe" not in str(T["text"]):
            s.js(setz, T["anfang"])
            starte(s, list(ein) + ["1"] * 9)
            pr(f"{hier}: Anfang reicht nicht", not s.l(".pyw-stufen .ok").count() > i, s.l(".pyw-blase").inner_text())
            if s.js(f"!!PYFARBEN.luecke({json.dumps(T['anfang'])})"):
                pr(
                    f"{hier}: Pythia zeigt zuerst auf die Lücke",
                    "Lücke" in s.l(".pyw-blase").inner_text(),
                    s.l(".pyw-blase").inner_text(),
                )
            s.bild(f"{k}-{n}-{i + 1}-anfang")
        s.js(setz, T["loesung"])
        lage = starte(s, ein)
        s.g.wait_for_timeout(60)
        geschafft = s.js(f"PYSTAND.sterne[{json.dumps(x['ort'])}]||0")
        pr(
            f"{hier}: Musterlösung",
            geschafft > i,
            (lage, s.l(".pyw-blase").inner_text(), s.l(".pyw-aus").inner_text()[-200:]),
        )
        pr(f"{hier}: alle Häkchen", not s.l(".pyw-ziele .p-nein").count())
        s.bild(f"{k}-{n}-{i + 1}")
    pr(f"{wo}: gelöst", s.fertig() or x.get("zusatz"), s.g.inner_text(".vor"))


def tipps(s, wo, x):
    """Vier Tipps: zwei Hinweise, dann die Zeilen zum Ordnen, dann die Lösung. Danach ist das eigene Programm wieder da"""
    if x.get("modus") or x.get("frei"):
        return
    s.js(f"document.querySelector('{F} .pyw').werk.E.setz('# mein Programm')")
    h = s.l(".hilfe")
    for i in range(4):
        h.click()
        s.g.wait_for_timeout(60)
        t = s.l(".tippfeld").inner_text()
        pr(f"{wo}: Tipp {i + 1}", len(t) > 15 and "undefined" not in t, t)
        if i == 2:
            pr(
                f"{wo}: Zeilen zum Ordnen",
                s.l(".pyw-puzzle").is_visible() and s.l(".pyz li, .pyz [data-i]").count() > 0,
            )
    h.click()
    s.g.wait_for_timeout(60)
    pr(
        f"{wo}: eigenes Programm wieder da",
        s.js(f"document.querySelector('{F} .pyw').werk.E.text") == "# mein Programm",
    )


def planer(s, wo, x):
    if x.get("frei"):
        return
    s.l(".pr").click()
    pr(f"{wo}: leerer Plan", "nichts" in s.l(".pyp-unten .antwort").inner_text())
    # den ersten Baustein antippen und einsetzen, dann herausfinden, ob er falsch ist
    s.l(".pyp-stein").first.click()
    s.l(".pyp-luecke").first.click(force=True)
    s.l(".pr").click()
    pr(f"{wo}: unfertiger Plan", not s.l(".pyp-unten .gut").count())
    for _ in range(25):
        if "Prüfen" in s.js(f"document.querySelector('{F} .pyp-bau').tipp()"):
            break
    s.l(".pr").click()
    pr(
        f"{wo}: fertiger Plan",
        s.l(".pyp-unten .gut").count() == 1 and s.fertig(),
        s.l(".pyp-unten .antwort").inner_text(),
    )
    for a in ("ablauf", "pseudo", "struktogramm"):
        s.l(f'[data-v="{a}"]').click()
        pr(f"{wo}: Ansicht {a}", len(s.l(".pyp-feld").inner_text()) > 20)
    with s.g.expect_download() as d:
        s.l(".pyp-bild").click()
    pr(f"{wo}: Bild", d.value.suggested_filename.endswith(".png"))


def spiel(s, wo, x):
    n = x["name"]
    d = x.get("daten", {})
    w = s.g.wait_for_timeout
    if n == "pythia-woertlich":
        L = [
            [
                "Geh zum Eimer.",
                "Mach den Deckel auf.",
                "Nimm einen Fisch heraus.",
                "Geh zu Kai.",
                "Gib Kai den Fisch.",
            ],
            [
                "Schalte den Strom aus.",
                "Warte fünf Minuten.",
                "Schraub die alte Birne heraus.",
                "Schraub die neue Birne hinein.",
                "Schalte den Strom ein.",
            ],
            ["Sperr die Tür auf.", "Mach die Tür auf.", "Geh hinaus.", "Mach die Tür zu.", "Sperr die Tür ab."],
        ]
        sag = lambda t: s.l(".g6-karten button").filter(has_text=t).click()
        liste = lambda: [t.strip() for t in s.l(".g6-liste li").all_inner_texts()]

        def los():
            """Pythia arbeitet die Liste ab. Danach ist der Knopf wieder frei, nach einem Erfolg ist er weg"""
            s.l(".los").click()
            for _ in range(150):
                w(100)
                if not s.l(".los").count() or s.l(".los").is_enabled():
                    return

        for r in range(3):
            da = 1 if r == 0 else 0  # im ersten Auftrag steht Schritt 1 schon da
            hier = f"{wo}: Auftrag {r + 1}"
            pr(f"{hier}, Anfang", liste()[:da] == L[r][:da] and "Was kommt jetzt?" in liste()[da], liste())
            sag(L[r][4])
            los()
            pr(
                f"{hier}, zu früh",
                s.l(".satz.nein").count() == 1 and s.l(".g6-liste .falsch").count() == 1,
                s.l(".satz").inner_text(),
            )
            s.l(".g6-liste .falsch button").click()
            pr(f"{hier}, Platz wieder frei", "Was kommt jetzt?" in liste()[da], liste())
            for t in L[r][da : da + 2]:
                sag(t)
            los()
            pr(
                f"{hier}, halbe Liste",
                s.l(".g6-liste .gut").count() == da + 2 and not s.l(".satz.nein").count(),
                s.l(".satz").inner_text(),
            )
            s.l(".zurueck").click()
            pr(f"{hier}, geleert", s.l(".g6-liste button").count() == da)
            for t in L[r][da:]:
                sag(t)
            los()
            pr(hier, s.l(".satz.ja").count() == 1, s.l(".satz").inner_text())
            fehlt = s.js(
                f"[...document.querySelectorAll('{F} .g6-szene img')].filter(b=>!b.naturalWidth).map(b=>b.src)"
            )
            pr(f"{hier}, Bilder", not fehlt, fehlt)
            if r < 2:
                s.l(".weiter").click()
    elif n == "pythia-funk":
        for r in range(2):
            pr(f"{wo}: Bild {r + 1} ist erst zugedeckt", s.l(".g6-schirm.zu").count() == 1)
            s.l(".g6-schirm button").click()
            pr(f"{wo}: Bild {r + 1} offen", s.l(".g6-schirm.offen svg").count() == 1)
            s.l(".weiter").click()
            if not r:
                s.l(".weiter").click()
    elif n == "pythia-typen":
        W = {a[0]: a[1] for a in d["werte"]}
        for i in range(len(W)):
            t = s.l(".g6-wert").inner_text().strip()
            pr(f"{wo}: {t} ist bekannt", t in W, list(W))
            if i == 0:
                falsch = next(a for a in ("int", "float", "str", "bool") if a != W[t])
                s.l(f'.g6-arten [data-a="{falsch}"]').click()
                w(60)
                pr(f"{wo}: Fehler gemeldet", s.l(".satz.nein").count() == 1)
            s.l(f'.g6-arten [data-a="{W[t]}"]').click()
            pr(f"{wo}: {t} ist {W[t]}", s.l(".satz.ja").count() == 1)
            for _ in range(60):
                if s.l(".g6-wert").inner_text().strip() != t:
                    break
                w(40)
    elif n == "pythia-range":
        for r in d["runden"]:
            for j in (2, 0, 1):
                for _ in range(40):
                    ist = int(s.l(f'[data-w="{j}"]').inner_text().replace("−", "-"))
                    if ist == r[j] or s.l(".satz.ja").count():
                        break
                    s.l(f'[data-j="{j}"][data-d="{1 if ist < r[j] else -1}"]').click()
            pr(f"{wo}: range{tuple(r)}", s.l(".satz.ja").count() == 1, s.l(".satz").inner_text())
            if s.l(".weiter").count():
                s.l(".weiter").click()
    elif n == "pythia-kaefer":
        for i, P in enumerate(d["programme"]):
            if i == 0:
                s.l(f'.g6-code button[data-n="{P["zeile"] % 3 + 1}"]').click()
                pr(f"{wo}: falsche Zeile", s.l(".satz.nein").count() == 1)
            s.l(f'.g6-code button[data-n="{P["zeile"]}"]').click()
            if i == 0:
                s.l(f'[data-a="{"logik" if P["art"] != "logik" else "syntax"}"]').click()
                pr(f"{wo}: falsche Art", s.l(".satz.nein").count() == 1)
            s.l(f'[data-a="{P["art"]}"]').click()
            pr(f"{wo}: Käfer {i + 1}", s.l(".satz.ja").count() == 1)
            if s.l(".weiter").count():
                s.l(".weiter").click()
        pr(f"{wo}: Käfer in der Sammlung", len(s.js("Object.keys(PYSTAND.kaefer)")) >= 4)
    elif n == "pythia-kiste":
        for i, R in enumerate(d["runden"]):
            soll = lambda z: s.js("([t,z])=>PY.sofort(t,{ein:[''+z],ohneFrage:true}).aus.trim()", [R["soll"], z])
            teste = lambda z, w_: (
                s.l("form input").fill(str(z)),
                s.l("form select").select_option(w_),
                s.l("form button").click(),
            )
            if "beispiel" in R:
                teste(R["beispiel"], soll(R["beispiel"]))
                pr(f"{wo}: Beispiel steht schon da", "schon" in s.l(".satz").inner_text())
            falsch = next(a for a in R["wahl"] if a != soll(3))
            teste(3, falsch)
            pr(f"{wo}: Regel falsch gelesen", s.l(".satz.nein").count() == 1)
            teste(3, soll(3))
            z = next(
                z
                for z in range(60)
                if s.js(
                    "([a,b,z])=>PY.sofort(a,{ein:[''+z],ohneFrage:true}).aus!=PY.sofort(b,{ein:[''+z],ohneFrage:true}).aus",
                    [R["programm"], R["soll"], z],
                )
            )
            teste(z, soll(z))
            pr(
                f"{wo}: Kiste {i + 1}",
                s.l(".satz.ja").count() == 1 and s.l(".g6-code .fund").count() == 1,
                s.l(".satz").inner_text(),
            )
            if s.l(".weiter").count():
                s.l(".weiter").click()
    elif n == "pythia-einlass":
        s.js("PYSTAND.lade()")
        for i in range(10):
            bed = s.l(".g6-wert").inner_text()
            paare = s.js(
                f"[...document.querySelectorAll('{F} .g6-werte .pyw-var')].map(x=>[x.querySelector('b').textContent,x.querySelector('i').textContent])"
            )
            # Die Werkstatt rechnet nach, ob Otto recht hat
            wahr = (
                s.js("t=>PY.sofort(t).aus.trim()", "\n".join(f"{a} = {b}" for a, b in paare) + f"\nprint({bed})")
                == "True"
            )
            falsch = i == 1
            s.l(f'[data-w="{int(wahr != falsch)}"]').click()
            pr(
                f"{wo}: {bed} mit {paare}",
                s.l(".satz.nein" if falsch else ".satz.ja").count() == 1,
                s.l(".satz").inner_text(),
            )
            if falsch:
                s.l(".weiter").click()
            else:
                s.g.wait_for_function(
                    "([f,b])=>!document.querySelector(f+' .g6-ja button').disabled||!/True|False/.test(document.querySelector(f+' .satz').textContent)",
                    arg=[F, bed],
                )
    elif n == "pythia-projekt":
        for p in s.js("Object.keys(PROJEKTE_261)"):
            s.l(f'[data-p="{p}"]').click()
            pr(f"{wo}: {p}", s.js("PYSTAND.prog.projektwahl") == p and s.l(".g6-projekt h4").count() == 1)
        s.l('[data-p="rennen"]').click()
    elif n == "pythia-mappe":
        return
    w(80)
    pr(f"{wo}: gelöst", s.fertig(), s.l(".satz").inner_text())


def stunden(br, url):
    s = Seite(br, url)
    K = s.js("THEMEN.i261.kapitel.map(k=>[k.titel,k.schritte.length])")
    for k, (titel, zahl) in enumerate(K):
        if STUNDEN and k + 1 not in STUNDEN:
            continue
        for n in range(zahl):
            x = s.js(HOL, [k, n])
            wo = f"{k + 1}/{n + 1} {x['titel']}"
            s.geh(k + 1, n + 1)
            pr(
                f"{wo}: richtige Seite",
                s.l("h2").first.inner_text().replace("\u00ad", "") == x["titel"].replace("&amp;", "&"),
                s.l("h2").first.inner_text(),
            )
            s.bild(f"{k + 1}-{n + 1}")
            x["ort"] = titel + str(n)
            if x["art"] == "python":
                python(s, wo, x, k + 1, n + 1)
                tipps(s, wo, x)
            elif x["art"] == "planer":
                planer(s, wo, x)
            elif x["art"] == "spiel":
                spiel(s, wo, x)
            s.bild(f"{k + 1}-{n + 1}-fertig")
        print(f"Stunde {k + 1} {titel}: bis hier {gut} gut, {schlecht} Fehler")
    pr("Keine Fehler auf der Seite", not s.fehler, s.fehler[:3])
    s.c.close()


def haltepunkt(br, url):
    """Haltepunkt setzen, anhalten, ins Gedächtnis schauen, weiterlaufen lassen, dann Schritt für Schritt"""
    s = Seite(br, url)
    s.geh(10, 4)
    lage = lambda: s.js(f"document.querySelector('{F} .pyw').dataset.lage")
    summen = []
    s.l(".pye-nummern > *").nth(4).click()
    s.l(".pyw-start").click()
    for _ in range(9):
        s.g.wait_for_timeout(250)
        if lage() != "haelt":
            break
        summen.append(re.sub(r"\s+", " ", s.l(".pyw-speicher").inner_text()))
        s.l(".pyw-start").click()
    pr("Haltepunkt hält siebenmal", len(summen) == 7 and all("summe 0" in t for t in summen), summen)
    s.bild("haltepunkt")
    s.l(".pye-nummern > *").nth(4).click()
    n = 0
    s.l(".pyw-schritt").click()
    s.g.wait_for_timeout(120)
    while lage() == "haelt" and n < 60:
        pr("Pythia erklärt den Schritt", "Zeile" in s.l(".pyw-blase").inner_text())
        s.l(".pyw-schritt").click()
        s.g.wait_for_timeout(60)
        n += 1
    pr("Schritt für Schritt bis zum Ende", 20 < n < 50, n)
    pr("Keine Fehler auf der Seite", not s.fehler, s.fehler[:3])
    s.c.close()


def projekt(br, url):
    """Stunde 13 und 14: Projekt wählen, planen, Gerüst übernehmen, Starthilfe, testen, abgeben"""
    s = Seite(br, url)
    s.geh(13, 1)
    s.l('[data-p="rennen"]').click()
    s.geh(13, 2)
    s.l(".hilfe").click()
    pr("Tipp passt zum Projekt", "Käferrennen" in s.l(".tippfeld").inner_text(), s.l(".tippfeld").inner_text())
    s.l("input").first.fill("Käfer/Derby?")
    for i, t in enumerate(("Tipp: rot oder blau", "würfeln & vorrücken <b>", "Bahn und Sieger")):
        s.l("textarea").nth(i).fill(t)
    pr("Idee fertig", s.fertig())
    s.geh(13, 3)

    def stein(a, wo, text):
        s.l(f'.pyp-stein[data-a="{a}"]').click()
        s.l(f'.pyp-luecke[data-wo="{wo}"]').click(force=True)
        s.l(".pyp-wahl input").fill(text)
        s.l(".pyp-wahl input").press("Enter")

    stein("ein", "0.0", "Eingabe: tipp")
    stein("solange", "0.1", "Solange rot < 20")
    stein("tu", "0.1.S.0", "Würfle")
    stein("aus", "0.1.S.1", "Ausgabe: Bahn")
    stein("wenn", "0.2", "rot > blau")
    stein("aus", "0.2.ja.0", "Ausgabe: Rot")
    stein("aus", "0.2.nein.0", "Ausgabe: Blau")
    stein("tu", "0.3", "Ende")
    S = json.loads(s.js("PYSTAND.prog['plan:projekt']"))
    pr(
        "Plan stimmt",
        [k["a"] for k in S] == ["ein", "solange", "wenn", "tu"]
        and [k["t"] for k in S[1]["S"]] == ["Würfle", "Ausgabe: Bahn"],
        S,
    )
    pr("Plan reicht", s.fertig())
    s.l(".pyp-weiter").click()
    s.geh(13, 4)
    text = s.js(f"document.querySelector('{F} .pyw').werk.E.text")
    pr("Gerüst steht im Editor", text.startswith("tipp = input(") and "while ___:" in text, text)
    pr("Name der Datei", s.l(".pyw-datei").inner_text() == "Käfer Derby.py", s.l(".pyw-datei").inner_text())
    s.l(".hilfe").click()
    s.l(".hilfe").click()
    s.l(".pyw-nimm").click()
    text = s.js(f"document.querySelector('{F} .pyw').werk.E.text")
    pr("Startprogramm", text == s.js("PROJEKTE_261.rennen.start"), text)
    s.l(".pyw-zurueck").click()
    pr("Rückgängig holt das Gerüst", "while ___:" in s.js(f"document.querySelector('{F} .pyw').werk.E.text"))
    s.l(".pyw-vor").click()
    starte(s)
    pr("Startprogramm läuft", s.fertig())
    s.geh(14, 1)
    pr(
        "Programm ist in Stunde 14 da",
        s.js(f"document.querySelector('{F} .pyw').werk.E.text").startswith("# Käferrennen"),
    )
    s.geh(14, 2)
    for n in range(3):
        for x, t in (("e", "rot"), ("s", "läuft"), ("i", "<i>läuft</i>")):
            s.l(f'[data-x="{x}"][data-n="{n}"]').fill(t)
        s.l(f'[data-n="{n}"][data-ok="{1 if n else ""}"]').click()
    pr("Tests fertig", s.fertig())
    s.geh(14, 4)
    s.g.wait_for_function(f"document.querySelector('{F} .g6-blatt h1')")
    s.l(".g6-wege input").fill("Toni Test")
    blatt = s.l(".g6-blatt").inner_text()
    for t in (
        "Käfer/Derby?",
        "Toni Test",
        "würfeln & vorrücken <b>",
        "from random import randint",
        "<i>läuft</i>",
        "✗",
    ):
        pr(f"Blatt enthält {t}", t in blatt, blatt[:300])
    pr("Plan auf dem Blatt", s.js(f"document.querySelector('{F} .g6-blatt .g6-plan')?.naturalWidth>300"))
    s.bild("abgabe")
    for w, ende in (("mappe", "Käfer Derby Toni Test.html"), ("py", "Käfer Derby.py")):
        with s.g.expect_download() as d:
            s.l(f'[data-w="{w}"]').click()
        pr(f"Datei {ende}", d.value.suggested_filename == ende, d.value.suggested_filename)
        d.value.save_as(f"{ORT}/{w}")
    t = open(f"{ORT}/mappe", encoding="utf-8").read()
    pr(
        "Mappe ist eine ganze Seite ohne Skript",
        t.startswith("<!DOCTYPE html>") and "<script" not in t and "&lt;i&gt;läuft" in t,
    )
    pr("Programm als Datei", open(f"{ORT}/py", encoding="utf-8").read().startswith("# Käferrennen"))
    pr("Name wird nicht gemerkt", "Toni" not in s.js("JSON.stringify(PYSTAND.prog)"))
    s.l('[data-w="druck"]').click()
    s.g.emulate_media(media="print")
    s.g.pdf(path=f"{ORT}/mappe.pdf", format="A4")
    s.g.emulate_media(media="screen")
    r = subprocess.run(["pdftotext", "-layout", f"{ORT}/mappe.pdf", "-"], capture_output=True, text=True).stdout
    pr(
        "Ausdruck ist vollständig",
        all(t in r for t in ("Struktogramm", "from random import randint", "Testprotokoll")) and "Drucken" not in r,
        r[:300],
    )
    s.g.locator(".g6-druck .zu").click()
    pr("Keine Fehler auf der Seite", not s.fehler, s.fehler[:3])
    s.c.close()
    print(f"Projekt: bis hier {gut} gut, {schlecht} Fehler")


def merken(br, url):
    """Ohne Häkchen bleibt nichts übrig, mit Häkchen sind Programme, Sterne und Käfer nach dem Neuladen wieder da"""
    for haken in (False, True):
        s = Seite(br, url)
        if haken:
            s.js("location.hash='#9-i-i261'")
            s.g.wait_for_timeout(300)
            s.g.locator(".ge-merk input").check()
        s.geh(1, 5)
        s.l(".pyw-editor textarea").fill("# mein Weg\nvor(")
        starte(s)
        s.g.wait_for_timeout(900)
        s.g.reload()
        s.g.wait_for_timeout(500)
        s.geh(1, 5)
        text = s.js(f"document.querySelector('{F} .pyw').werk.E.text")
        pr(f"Programm nach dem Neuladen, Häkchen {haken}", text.startswith("# mein Weg") == haken, text)
        pr(f"Käfer nach dem Neuladen, Häkchen {haken}", bool(s.js("Object.keys(PYSTAND.kaefer).length")) == haken)
        if haken:
            s.js("location.hash='#9-i-i261'")
            s.g.wait_for_timeout(300)
            s.g.locator(".ge-merk input").uncheck()
            s.g.reload()
            s.g.wait_for_timeout(400)
            pr("Häkchen weg: alles gelöscht", s.js("localStorage.getItem('python261')") is None)
        pr("Keine Fehler auf der Seite", not s.fehler, s.fehler[:3])
        s.c.close()
    print(f"Merken: bis hier {gut} gut, {schlecht} Fehler")


if not STUNDEN and not TEILE or "texte" in TEILE:
    texte()
if STUNDEN or TEILE != ["texte"]:
    with sync_playwright() as p:
        br = p.chromium.launch()
        url = server()
        if STUNDEN or not TEILE:
            stunden(br, url)
        if "projekt" in TEILE or not (STUNDEN or TEILE):
            projekt(br, url)
        if "halt" in TEILE or not (STUNDEN or TEILE):
            haltepunkt(br, url)
        if "merken" in TEILE or not (STUNDEN or TEILE):
            merken(br, url)
        br.close()
print(f"\n{gut} Prüfungen in Ordnung, {schlecht} Fehler")
sys.exit(bool(schlecht))

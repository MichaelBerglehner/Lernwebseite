"""Die Python-Werkstatt (Ordner js/python) für sich allein: Macht Pythia dasselbe wie das echte Python?

python3 tests/python-werkstatt.py              alles, dauert etwa zwei Minuten
python3 tests/python-werkstatt.py programme    Vergleich mit dem echten Python und deutsche Erklärungen, geht schnell
python3 tests/python-werkstatt.py zufall 7     dazu 1500 zufällige Programme. 7 ist die Startzahl, dieselbe Zahl gibt
                                               dieselben Programme
python3 tests/python-werkstatt.py seite        nur pythonwerkstatt.html im Browser

Die Programme zum Vergleichen stehen in python-programme.txt. Ein neues Programm einfach unten anhängen.

Das kann Pythia mit Absicht nicht: async, nonlocal, := und Typangaben als Werte wie list[0]. Die Wurzel aus einer
negativen Zahl ist bei ihr ein Fehler, das echte Python rechnet mit komplexen Zahlen weiter.
Mengen gibt sie der Größe nach geordnet aus, das echte Python durcheinander.
"""

import contextlib
import io
import json
import random
import re
import subprocess
import sys
import traceback
import warnings

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
gut = schlecht = 0


def pr(name, ok, dazu=""):
    global gut, schlecht
    if ok:
        gut += 1
    else:
        schlecht += 1
        print("FEHLER", name, str(dazu)[:600])


# ---------- Vergleich mit dem echten Python ----------
NODE = r"""
const fs = require("fs"), vm = require("vm");
const u = vm.createContext({ console, performance, setTimeout, clearTimeout, MessageChannel });
["lesen", "laufen", "wortschatz", "fahren", "pythia"].forEach(f =>
  vm.runInContext(fs.readFileSync(`js/python/${f}.js`, "utf8"), u, { filename: f + ".js" }));
u.L = JSON.parse(fs.readFileSync(0, "utf8"));
process.stdout.write(vm.runInContext(`JSON.stringify(L.map(([q, ein]) => {
  try {
    const r = PY.sofort(q, { ein, grenze: 3e6 });
    const f = r.fehler;
    const e = f && PY.erklaere(f, q);
    return { aus: r.aus, offen: !!r.offen, art: f?.art || "", zeile: f?.zeile || 0, text: f?.original || "", t: e?.t || "", h: e?.h || "" };
  } catch (e) {
    return { aus: "", offen: false, art: "ABSTURZ", zeile: 0, text: String(e.stack).slice(0, 500), t: "", h: "" };
  }
}))`, u));
"""


def echt(programm, eingaben):
    """Führt das Programm mit dem echten Python aus. Es kommen nur Programme aus diesem Ordner hierher."""
    aus, E = io.StringIO(), list(eingaben)

    def eingabe(frage=""):
        aus.write(str(frage))
        if not E:
            raise EOFError
        return E.pop(0)

    def d(art="", text="", zeile=0, offen=False):
        return dict(aus=aus.getvalue(), offen=offen, art=art, zeile=zeile, text=text)

    warnings.simplefilter("ignore")
    try:
        code = compile(programm, "<p>", "exec")
    except SyntaxError as e:
        return d(type(e).__name__, e.msg, e.lineno or 0)
    except ValueError as e:
        return d("SyntaxError", str(e))
    try:
        with contextlib.redirect_stdout(aus):
            exec(code, {"__name__": "__main__", "input": eingabe})
    except SystemExit:
        pass
    except EOFError:
        return d(offen=True)
    except BaseException as e:
        zeile = [z for f, z in traceback.walk_tb(e.__traceback__) if f.f_code.co_filename == "<p>"][-1]
        letzte = list(traceback.TracebackException.from_exception(e).format_exception_only())[-1].strip()
        return d(type(e).__name__, letzte.partition(": ")[2], zeile)
    return d()


def vergleiche(name, P, erklaert=False):
    r = subprocess.run(["node", "-e", NODE], cwd=SEITE, input=json.dumps(P), capture_output=True, text=True, check=True)
    wortlaut = 0
    for (q, ein), w in zip(P, json.loads(r.stdout)):
        if "Aus negativen Zahlen" in w["text"] or w["text"] == "'type' object is not subscriptable":
            continue  # kann Pythia mit Absicht nicht, siehe oben
        s = echt(q, ein)
        anders = {k: (w[k], s[k]) for k in ("aus", "art", "zeile", "offen") if w[k] != s[k]}
        pr(f"{name}: nicht wie im echten Python (Werkstatt, Python)\n{q}\n", not anders, anders)
        wortlaut += not anders and w["text"] != s["text"]
        if erklaert and w["art"]:
            okay = w["t"] and not re.search(r"undefined|NaN|\[object", w["t"] + w["h"])
            pr(f"{name}: Erklärung zu\n{q}\n", okay, (w["t"], w["h"]))
    print(f"{name}: {len(P)} Programme, davon {wortlaut} Fehlermeldungen mit anderem Wortlaut")


def programme():
    T = re.split(r"^=====(.*)\n", open(SEITE + "tests/python-programme.txt", encoding="utf-8").read(), flags=re.M)[1:]
    P = []
    for kopf, text in zip(T[::2], T[1::2]):
        text = text.removesuffix("\n")
        if kopf.strip() == "jede Zeile":
            P += [(z, []) for z in text.split("\n")]
        else:
            P.append((text, json.loads(kopf) if kopf.strip() else []))
    vergleiche("Programme", P, True)

    # Zu jedem Kürzel, das im Programmtext vorkommt, gibt es eine deutsche Erklärung
    lies = lambda d: open(f"{SEITE}js/python/{d}.js", encoding="utf-8").read()
    kurz = set()
    for d in ("lesen", "laufen", "wortschatz", "fahren"):
        t = lies(d)
        kurz |= set(re.findall(r'fehler\(\s*"([a-z0-9-]+)"', t)) | set(re.findall(r'code[:=]\s*"([a-z0-9-]+)"', t))
    t = lies("pythia")
    da = set(re.findall(r'^    "?([a-zäöü0-9-]+)"?: ', t[t.index("const ERKLAERT") :], re.M))
    pr("Meldungen ohne deutsche Erklärung", not kurz - da, sorted(kurz - da))


# ---------- Zufällige Programme ----------
def zufall(start, anzahl=1500):
    R = random.Random(start)
    V = list("abcdx")
    zahl = lambda: R.choice("0 1 2 3 5 7 10 -1 -4 100 2.5 0.5 -1.5 3.0 1e3 0.1".split())
    text = lambda: R.choice(['"a"', '"Hallo"', '"5"', '"3.5"', '""', '"xyz"', '"a b c"', '"Äpfel"', '" 7 "'])
    liste = lambda t: "[" + ", ".join(ausdruck(t + 1) for _ in range(R.randint(0, 3))) + "]"

    def ausdruck(t=0):
        if t > 3 or R.random() < 0.25:
            return R.choice(
                [zahl, zahl, text, *[lambda: R.choice(V)] * 2, lambda: R.choice(["True", "False", "None"])]
            )()
        a = lambda: ausdruck(t + 1)
        k = R.random()
        if k < 0.35:
            return (
                f"({a()} {R.choice('+ - * / // % ** + *'.split())} {a()})"
                if R.random() < 0.6
                else f"{a()} {R.choice('+-*')} {a()}"
            )
        if k < 0.5:
            return f"({a()} {R.choice(['<', '>', '==', '!=', '<=', '>=', 'in', 'not in'])} {a()})"
        if k < 0.58:
            return f"({a()} {R.choice(['and', 'or'])} {a()})"
        if k < 0.61:
            return f"(not {a()})"
        if k < 0.65:
            return f"({a()} if {a()} else {a()})"
        if k < 0.72:
            return liste(t)
        if k < 0.76:
            return f"{a()}[{R.choice(['0', '1', '-1', '5', R.choice(V), '1:', '::-1', ':2'])}]"
        if k < 0.92:
            return (
                f"{R.choice('len int float str abs bool round sum max min sorted list type repr tuple'.split())}({a()})"
            )
        if k < 0.96:
            teil = R.choice(
                [
                    "upper()",
                    "lower()",
                    "split()",
                    "strip()",
                    "count(1)",
                    "isdigit()",
                    "title()",
                    'replace("a", "b")',
                    "append(3)",
                    "pop()",
                ]
            )
            return f"({a()}).{teil}"
        return "f'{" + R.choice(V) + R.choice(["", ":.2f", ":5", ":>6", "!r"]) + "}'"

    def block(t, e, schleife=False):
        Z = []
        for _ in range(R.randint(1, 3)):
            k = R.random()
            tiefer = lambda s=schleife: block(t + 1, e + "    ", s)
            if k < 0.45 or t > 2:
                Z.append(e + f"{R.choice(V)} = {ausdruck(1)}")
            elif k < 0.6:
                Z.append(e + f"print({ausdruck(1)}, {ausdruck(2)})")
            elif k < 0.7:
                Z.append(e + f"{R.choice(V)} {R.choice('+-*')}= {ausdruck(2)}")
            elif k < 0.82:
                Z += [e + f"if {ausdruck(1)}:", *tiefer()]
                if R.random() < 0.4:
                    Z += [e + f"elif {ausdruck(1)}:", *tiefer()]
                if R.random() < 0.5:
                    Z += [e + "else:", *tiefer()]
            elif k < 0.94:
                worin = R.choice(["range(3)", "range(1, 6, 2)", "[1, 2.5]", ausdruck(2), "enumerate([4, 5])"])
                Z += [e + f"for {R.choice(V)} in {worin}:", *tiefer(True)]
            elif schleife:
                Z.append(e + R.choice(["break", "continue"]))
            else:
                art = R.choice(["Exception", "TypeError", "(ValueError, TypeError)", "ZeroDivisionError"])
                Z += [e + "try:", *tiefer(), e + f"except {art} as fehler:", e + "    print(type(fehler).__name__)"]
        return Z

    P = []
    for _ in range(anzahl):
        kopf = [f"{v} = {R.choice([zahl, text, lambda: liste(2)])()}" for v in V]
        P.append(("\n".join([*kopf, *block(0, ""), *block(0, ""), f"print({', '.join(V)})"]), []))
    vergleiche(f"Zufall {start}", P)


# ---------- Die freie Seite im Browser ----------
BOESE = '<img src=x onerror="document.title=1">'
FALLEN = [
    f"print('{BOESE}')",
    f"x = '{BOESE}'\ny = [x, x]\nd = {{x: x}}\nprint(y, d)",
    f"name = input('{BOESE}')",
    f"raise ValueError('{BOESE}')",
    f"int('{BOESE}')",
    f"import turtle\nturtle.write('{BOESE}')\nturtle.pencolor('{BOESE}')",
    f"# {BOESE}\nif x == '{BOESE}':\n    print('{BOESE}')",
]


def seite(br, url):
    c = br.new_context(viewport={"width": 1366, "height": 768})
    c.grant_permissions(["clipboard-read", "clipboard-write"])
    F, dialog = [], [None]

    def neu(anker="", geduld=8000):
        g = c.new_page()
        g.on("pageerror", lambda e: F.append(str(e)))
        g.on("console", lambda m: F.append(m.text) if m.type == "error" else None)
        g.on("dialog", lambda d: d.accept() if dialog[0] else d.dismiss())
        g.goto(url + "pythonwerkstatt.html" + anker)
        g.wait_for_selector(".pyw-start", timeout=geduld, state="attached")
        g.wait_for_timeout(150)
        return g

    text = lambda g: g.evaluate("document.querySelector('.pyw').werk.E.text")
    sagt = lambda g: g.inner_text(".pyw-blase")

    def starte(g, ein=(), geduld=9):
        """Startet und antwortet auf Fragen. Hasentempo, damit es schnell geht"""
        g.evaluate(
            "(()=>{const t=document.querySelector('.pyw-tempo input');t.value=t.max;t.dispatchEvent(new Event('input',{bubbles:true}))})()"
        )
        E = list(ein)
        g.click(".pyw-start")
        for _ in range(geduld * 20):
            g.wait_for_timeout(50)
            if g.locator(".pyw-aus form").count():
                if not E:
                    g.click(".pyw-start")
                    return "wartet"
                g.fill(".pyw-aus form input", E.pop(0))
                g.press(".pyw-aus form input", "Enter")
            elif g.evaluate("document.querySelector('.pyw').dataset.lage") == "aus":
                return "aus"
        g.click(".pyw-start")
        return "läuft noch"

    g = neu()
    n = g.locator(".pyf-gruppe button").count()
    pr("Seite: 14 Beispiele", n == 14, n)
    EIN = {
        "Steckbrief": ["Kim", "Otter", "15"],
        "Schere, Stein, Papier": ["Stein"] * 9,
        "Wurzeln ziehen": ["2"],
        "Sparschwein": ["100", "3"],
    }
    for i in range(n):
        g.click(".pyw-reiter [data-r=aufgabe]")
        k = g.locator(".pyf-gruppe button").nth(i)
        name = k.inner_text()
        k.click()
        lage = starte(g, EIN.get(name, ["Hallo", "3", "Haus", "Katze", "Hund", "4"]))
        pr(
            f"Beispiel {name}",
            lage == "aus" and not g.locator(".pyw-blase.schlecht, .pyw-blase.fehler").count(),
            (lage, sagt(g)),
        )

    # Link: kopieren, öffnen, fremdes Programm startet nicht von allein
    probe = 'print("Grüße aus dem Gehege 🦎")\nfor i in range(3):\n    print(i, "~", 7 // 2)\n'
    g.evaluate("t => document.querySelector('.pyw').werk.E.setz(t)", probe)
    g.click(".pyw-reiter [data-r=aufgabe]")
    g.click("text=Als Link kopieren")
    g.wait_for_timeout(200)
    adresse = g.evaluate("navigator.clipboard.readText()")
    pr("Link: ohne Umwege in der Adresse", "#p=" in adresse and "?" not in adresse, adresse)
    h = neu("#" + adresse.partition("#")[2])
    pr("Link: gleiches Programm", text(h).strip() == probe.strip(), text(h))
    pr(
        "Link: startet nicht von allein",
        h.evaluate("document.querySelector('.pyw').dataset.lage||'aus'") == "aus" and "Link" in sagt(h),
        sagt(h),
    )
    starte(h)
    pr(
        "Link: läuft nach dem Start",
        "Gehege 🦎" in h.inner_text(".pyw-aus") and "2 ~ 3" in h.inner_text(".pyw-aus"),
        h.inner_text(".pyw-aus"),
    )
    h.close()
    for kaputt in ("#p=a", "#p=%F0%9F", "#p=_____", "#p=", "#plan", "#sonstwas"):
        h = neu(kaputt)
        pr(f"Kaputter Link {kaputt}", "Hallo, Pythia!" in text(h), text(h))
        pr(f"Ansicht bei {kaputt}", h.locator("#plan").is_visible() == (kaputt == "#plan"))
        h.close()

    # Nichts aus einem Programm wird zu einem Teil der Seite
    for i, t in enumerate(FALLEN):
        g.evaluate("t => document.querySelector('.pyw').werk.E.setz(t)", t)
        starte(g, geduld=3)
        g.click(".pyw-reiter [data-r=plan]")
        g.wait_for_timeout(120)
        pr(
            f"Falle {i + 1}: Zeichen bleiben Zeichen",
            not g.locator("img[src=x], image[href=x]").count() and g.title() != "1",
            t,
        )
    g.click(".pyw-reiter [data-r=aufgabe]")

    # Merken nur mit Häkchen
    speicher = lambda g: g.evaluate("Object.keys(localStorage).join()")
    pr("Merken: ohne Häkchen bleibt nichts", speicher(g) == "", speicher(g))
    g.fill(".pye textarea", "print('meins')\n")
    g.check(".pyf input[type=checkbox]")
    g.wait_for_timeout(700)
    pr("Merken: mit Häkchen", speicher(g) == "pythonfrei", speicher(g))
    g.close()
    g = neu()
    pr("Merken: beim nächsten Mal wieder da", "meins" in text(g) and g.is_checked(".pyf input[type=checkbox]"), text(g))
    g.close()
    g = neu("#" + adresse.partition("#")[2])
    pr("Merken: Link fragt, bevor er etwas ersetzt", "meins" in text(g), text(g))
    g.close()
    dialog[0] = True
    g = neu("#" + adresse.partition("#")[2])
    pr("Merken: nach „Okay“ kommt das Programm aus dem Link", "Gehege" in text(g), text(g))
    g.uncheck(".pyf input[type=checkbox]")
    g.wait_for_timeout(700)
    pr("Merken: Häkchen weg, alles gelöscht", speicher(g) == "", speicher(g))

    # Struktogramm
    g.click('[data-w="plan"]')
    g.wait_for_timeout(200)
    mitte = lambda l: (lambda r: (r["x"] + r["width"] / 2, r["y"] + r["height"] / 2))(l.bounding_box())
    for i, k in enumerate(("Zählschleife", "Ausgabe")):
        g.mouse.move(*mitte(g.locator("#plan .pyp-stein", has_text=k).first))
        g.mouse.down()
        g.mouse.move(700, 300)
        g.mouse.move(*mitte(g.locator("#plan .pyp-luecke").nth(i).locator("rect")), steps=6)
        g.mouse.up()
        g.wait_for_timeout(120)
        if g.locator("#plan .pyp-wahl").is_visible():
            g.keyboard.press("Enter")
    n = g.locator("#plan .pyp[data-p]").count()
    pr("Struktogramm: zwei Bausteine gesetzt", n == 2, (n, g.evaluate("PYSTAND.prog['plan:frei']")))
    g.click("text=Als Python-Gerüst übernehmen")
    g.wait_for_timeout(200)
    pr("Struktogramm: Gerüst im Editor", g.locator("#programm").is_visible() and "for" in text(g), text(g))

    # Tippen
    g.evaluate("document.querySelector('.pyw').werk.E.setz('')")
    g.click(".pye textarea")
    g.keyboard.type("if True:\nprint(1)")
    pr("Editor: rückt nach dem Doppelpunkt ein", text(g) == "if True:\n    print(1)", repr(text(g)))
    g.keyboard.press("Enter")
    g.keyboard.press("Backspace")
    g.keyboard.type("x = 2")
    pr("Editor: Rücktaste nimmt vier Leerzeichen weg", text(g) == "if True:\n    print(1)\nx = 2", repr(text(g)))
    for _ in range(30):
        g.keyboard.press("Control+z")
    pr("Editor: Rückgängig bis zum Anfang", text(g).strip() == "" or "for" in text(g), repr(text(g)))
    g.close()

    # Tablet quer: Die Bildschirmtastatur verdeckt die untere Hälfte. Nachgestellt, einen echten Versuch ersetzt das nicht
    k = br.new_context(viewport={"width": 1180, "height": 740}, has_touch=True, is_mobile=True)
    g = k.new_page()
    g.on("pageerror", lambda e: F.append(str(e)))
    sicht = """f => { Object.defineProperty(visualViewport, "height", { configurable: true, get: () => f });
      visualViewport.dispatchEvent(new Event("resize")) }"""
    unten = lambda x: g.locator(x).evaluate("e => e.getBoundingClientRect().bottom")
    for wo in ("pythonwerkstatt.html", "informatik.html#9-i-i261-5/4"):
        g.goto(url + wo)
        S = "" if "python" in wo else ".folie:not([hidden]) "
        g.wait_for_selector(S + ".pyw-start")
        g.tap(S + ".pye textarea")
        g.evaluate(sicht, 340)
        g.wait_for_timeout(200)
        lage = [round(unten(S + x)) for x in (".pye-tasten", ".pyw-knoepfe", ".pye-rolle")]
        pr(
            f"Tastatur in {wo}: alles Nötige ist zu sehen",
            max(lage) <= 340 and g.locator(S + ".pye-rolle").bounding_box()["height"] > 180,
            lage,
        )
        g.tap(S + ".pyw-start")
        g.wait_for_timeout(100)
        pr(
            f"Tastatur in {wo}: geht beim Start zu",
            not g.evaluate("document.documentElement.classList.contains('tastatur')")
            or "Lücke" in g.inner_text(S + ".pyw-blase"),
        )
        g.evaluate(sicht, 740)
    k.close()

    # Alle Bildschirme
    for b, h_ in ((1920, 1080), (1366, 768), (1180, 740), (1024, 690), (820, 1106), (390, 664)):
        g = neu()
        g.set_viewport_size({"width": b, "height": h_})
        g.wait_for_timeout(250)
        for w in ("programm", "plan"):
            g.click(f'[data-w="{w}"]')
            g.wait_for_timeout(120)
            breite, hoehe = g.evaluate(
                "[document.documentElement.scrollWidth-innerWidth, document.documentElement.scrollHeight-innerHeight]"
            )
            pr(f"{b}x{h_} {w}: nichts ragt seitlich heraus", breite <= 0, breite)
            if b >= 900:
                pr(f"{b}x{h_} {w}: kein Scrollen", hoehe <= 0, hoehe)
        g.close()
    pr("Seite: keine Fehlermeldungen im Browser", not F, F[:5])
    c.close()


def main():
    alles = not WAS
    if alles or "programme" in WAS:
        programme()
    if alles or "zufall" in WAS:
        zufall(next((int(x) for x in WAS if x.isdigit()), 1))
    if alles or "seite" in WAS:
        with sync_playwright() as p:
            br = p.chromium.launch()
            seite(br, server())
            br.close()
    print(f"{gut} in Ordnung, {schlecht} Fehler")
    sys.exit(schlecht > 0)


main()

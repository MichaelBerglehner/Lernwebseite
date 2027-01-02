# Seite „Jahrgangsstufentest“: alle echten Tests (Punkte, Erklärungen, Videofenster, Merken, Links) und jede Übungsaufgabe
# mit falscher und richtiger Antwort. YouTube und das ISB werden dabei nicht aufgerufen.
# Aufruf: mathe-jahrgangsstufentest.py [tests] [ueben] [Nummer der Kachel ...] [1024x690 ...]
import re
import sys

from playwright.sync_api import sync_playwright
from seite import *

GR = [(1366, 620), (1024, 690), (1920, 940), (820, 1106), (390, 664)]
wahl = [a for a in sys.argv[1:]]
GR = [tuple(map(int, a.split("x"))) for a in wahl if re.fullmatch(r"\d+x\d+", a)] or GR
NUR = [int(a) for a in wahl if a.isdigit()]
TEIL = [a for a in wahl if a in ("tests", "ueben")] or (["ueben"] if NUR else ["tests", "ueben"])
BASIS = "file://" + SEITE + "jahrgangsstufentest.html"
fehler = []


def ok(b, *t):
    if not b:
        fehler.append(" ".join(map(str, t)))


sek = lambda t: sum(int(x) * 60**i for i, x in enumerate(reversed(t.split(":"))))  # noqa: E731


def inhalte(g):
    "Stimmen Punkte, Themen und Zeiten in tests.js?"
    T = g.evaluate("TESTS")
    ok(len(T) >= 10, "weniger als zehn Tests")
    for j, t in T.items():
        A = [a for s in t["seiten"] for a in s]
        ok(len(A) == 21, j, "hat", len(A), "statt 21 Punkte")
        ok(len(t["seiten"]) == 4, j, "Seiten")
        ok(len({a[0] for a in A}) == 21, j, "Nummer doppelt")
        ok(j in t["angabe"] and j in t["loesung"], j, "falsches Jahr im Link")
        ok(all(a[1] in (*range(1, 10), "z") or (a[1] == 0 and t.get("alt")) for a in A), j, "Thema")
        for a in A:
            ok((len(a) == 4) == bool(t.get("video")), j, a[0], "Stelle im Video fehlt oder ist zu viel")
            ok(a[1] == 0 or a[2].rstrip()[-1] in ".…0123456789", j, a[0], "Satzende", a[2][-12:])
        if t.get("video"):
            L = [min(sek(a[3]) for a in s) for s in t["seiten"]]
            ok(L == sorted(L), j, "Seiten nicht der Reihe nach", L)
            ok(re.fullmatch(r"[\w-]{11}", t["video"][0]), j, "Nummer des Videos")
    return T


def tests(g, T, gr):
    for j in sorted(T, reverse=True):
        t = T[j]
        g.goto("about:blank")
        g.goto(f"{BASIS}#m8/{j}")
        ok(g.evaluate("document.querySelector('.p-jahre [aria-current]').dataset.jahr") == j, gr, j, "falsches Jahr offen")
        ok(g.evaluate("document.documentElement.scrollWidth<=innerWidth"), gr, j, "zu breit")
        links = g.eval_on_selector_all(".j-weg > li > p > a", "L=>L.map(a=>a.href)")
        ok(len(links) == 2 and links[0].endswith(t["angabe"]) and links[1].endswith(t["loesung"]), gr, j, links)
        A = [a for s in t["seiten"] for a in s]
        for n, a in enumerate(A):
            g.click(f'.j-seite p button[data-nr="{a[0]}"]')
            d = g.evaluate("""()=>{const k=document.querySelector('#erklaert'),b=document.querySelector('#bilanz');return{da:!k.hidden,kopf:k.querySelector('h4').textContent,text:k.textContent,breit:k.scrollWidth-k.clientWidth,bilanz:b.textContent,doch:!!k.querySelector('.j-doch'),eng:[...document.querySelectorAll('.j-seite button:not([aria-pressed=true]),.j-tun *')].filter(x=>x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).display!='inline').map(x=>x.textContent)}}""")
            ok(d["da"] and d["kopf"].startswith(f"Aufgabe {a[0]} "), gr, j, a[0], d["kopf"])
            ok(d["breit"] <= 0 and not d["eng"], gr, j, a[0], "ragt heraus", d["breit"], d["eng"])
            ok(not re.search(r"undefined|NaN|\{[^{}]*[/|;][^{}]*\}", d["text"]), gr, j, a[0], "Text", d["text"][:80])
            ok(d["doch"] == (a[1] != 0), gr, j, a[0], "Knopf War doch richtig")
            weg = len([x for x in A[: n + 1] if x[1] != 0])
            voll = len([x for x in A if x[1] != 0])
            ok(f"{voll - weg} von {voll} Punkten" in d["bilanz"] or not weg, gr, j, a[0], d["bilanz"][:60])
            if not t.get("alt"):
                p = voll - weg
                note = next(n_ for ab, n_ in ((17, 1), (14, 2), (11, 3), (8, 4), (5, 5), (0, 6)) if p >= ab)
                ok(f"das wäre eine {note}." in d["bilanz"], gr, j, a[0], "Note", p, d["bilanz"][:60])
        # Zurücknehmen
        erste = next(a[0] for a in A if a[1] != 0)
        g.click(f'.j-seite p button[data-nr="{erste}"]')
        g.click(".j-doch")
        ok(g.get_attribute(f'.j-seite p button[data-nr="{erste}"]', "aria-pressed") == "false", gr, j, "nicht zurückgenommen")
        ok(g.evaluate("document.querySelector('#erklaert').hidden"), gr, j, "Erklärung noch da")
        if not t.get("video"):
            ok(g.locator(".j-film").count() == 0, gr, j, "Videoknopf ohne Video")
            continue
        # Videofenster: jede Seite, dann eine einzelne Aufgabe
        for i, s in enumerate(t["seiten"]):
            g.locator(".j-seite .j-film").nth(i).click()
            d = g.evaluate("""()=>{const k=document.querySelector('.kino');return{offen:k.open,h:k.querySelector('h2').textContent,direkt:k.querySelector('.k-direkt').href,an:k.querySelector('[aria-pressed=true]').textContent,breit:k.scrollWidth-k.clientWidth,tafel:(t=>t?t.scrollHeight-t.clientHeight:-1)(k.querySelector('.k-tafel')),frame:k.querySelector('iframe')?.src||''}}""")
            a = s[0]
            ok(d["offen"] and d["h"] == "Aufgabe " + a[0] and d["an"] == a[0], gr, j, "Fenster", d)
            ok(d["direkt"].endswith(f"{t['video'][0]}&t={sek(a[3])}s"), gr, j, "Stelle", d["direkt"])
            ok(d["breit"] <= 0 and d["tafel"] <= 0, gr, j, "Fenster ragt heraus", d["breit"], d["tafel"])
            if i == 0 and g.locator(".k-los").count():
                ok(not d["frame"], gr, j, "YouTube vor dem Klick")
                g.click(".k-los")
            ok(f"start={sek(a[3])}" in g.get_attribute(".kino iframe", "src"), gr, j, "Film läuft nicht an der Stelle")
            if i % 2:
                g.go_back()
            else:
                g.click(".k-zu")
            g.wait_for_timeout(60)
            ok(not g.evaluate("document.querySelector('.kino').open") and g.evaluate("location.hash").startswith("#m8"), gr, j, "Fenster geht nicht zu", g.evaluate("location.href")[-20:])


def merken(g):
    "Nur mit Häkchen gespeichert, ohne Häkchen sofort weg"
    alles = "JSON.stringify(Object.entries(localStorage))"
    g.goto("about:blank")
    g.goto(f"{BASIS}#m8/2024")
    g.evaluate("localStorage.clear()")
    g.goto("about:blank")
    g.goto(f"{BASIS}#m8/2024")
    g.click('.j-seite p button[data-nr="4"]')
    ok(g.evaluate(alles) == "[]", "Merken: gespeichert ohne Häkchen")
    g.check("#bilanz input")
    g.click('.j-seite p button[data-nr="7"]')
    ok("m8-0-2024" in g.evaluate(alles), "Merken: nichts gespeichert")
    g.goto("about:blank")
    g.goto(f"{BASIS}#m8/2024")
    ok(g.locator('.j-seite [aria-pressed="true"]').count() == 2, "Merken: nach dem Neuladen nicht da")
    ok(g.inner_text('.p-jahre a[data-jahr="2024"]').split() == ["2024", "19", "P."], "Merken: Punkte am Jahr", g.inner_text('.p-jahre a[data-jahr="2024"]'))
    g.click('.j-seite p button[data-nr="7"]')
    g.click(".j-doch")
    ok('\\"7\\"' not in g.evaluate(alles), "Merken: zurückgenommene Aufgabe noch gespeichert")
    g.uncheck("#bilanz input")
    ok(g.evaluate(alles) == "[]", "Merken: nach dem Abwählen nicht gelöscht")


def kacheln(g, gr):
    "Übersicht, Videofenster jeder Kachel und die Empfehlung nach einem Test"
    g.goto("about:blank")
    g.goto(BASIS)
    K = g.evaluate("JST_UEBEN.map(t=>({titel:t.titel,videos:t.videos,bild:t.bild}))")
    ok(len(K) == 9 and g.locator(".themen a").count() == 9, gr, "nicht neun Kacheln")
    ok(g.evaluate("document.documentElement.scrollWidth<=innerWidth"), gr, "Übersicht zu breit")
    ok(len({v[1] for k in K for v in k["videos"]}) == sum(len(k["videos"]) for k in K), gr, "Video doppelt")
    for i, k in enumerate(K):
        ok(all(re.fullmatch(r"[\w-]{11}", v[1]) and re.fullmatch(r"\d+:\d\d", v[2]) for v in k["videos"]), gr, k["titel"], "Videoangaben")
        g.goto("about:blank")
        g.goto(f"{BASIS}#m8-{i + 1}")
        g.click(".a-film")
        d = g.evaluate("""()=>{const k=document.querySelector('.kino');return{n:k.querySelectorAll('[data-n]').length,h:k.querySelector('h2').textContent,eng:[...k.querySelectorAll('[data-n]')].filter(b=>b.scrollWidth>b.clientWidth+1).length,breit:k.scrollWidth-k.clientWidth,frame:!!k.querySelector('iframe')}}""")
        ok(d["n"] == len(k["videos"]) and d["h"] == k["videos"][0][0] and not d["eng"] and d["breit"] <= 0 and not d["frame"], gr, k["titel"], "Videofenster", d)
        g.locator(".kino [data-n]").last.click()
        ok(k["videos"][-1][1] in g.get_attribute(".kino .k-direkt", "href"), gr, k["titel"], "falsches Video")
        g.go_back()
        g.wait_for_timeout(60)
        ok(not g.evaluate("document.querySelector('.kino').open") and g.evaluate("location.hash") == f"#m8-{i + 1}", gr, k["titel"], "Zurück schließt nicht nur das Fenster")
    g.goto("about:blank")
    g.goto(f"{BASIS}#m8/2025")
    for nr in ("1b", "4", "6"):
        g.click(f'.j-seite p button[data-nr="{nr}"]')
    ok(g.eval_on_selector_all("#bilanz a", "L=>L.map(a=>a.getAttribute('href')).join()") == "#m8-6,#m8-4", gr, "Empfehlung", g.inner_text("#bilanz"))
    g.click("#bilanz a")
    g.wait_for_selector(".a-karte")
    g.go_back()
    g.wait_for_selector(".j-weg")
    ok(g.locator('.j-seite [aria-pressed="true"]').count() == 3 and g.evaluate("location.hash").startswith("#m8/2025"), gr, "Zurück vom Üben: Test nicht mehr da", g.evaluate("location.hash"))


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    LAUF = re.search(r"LAUF = r'''(.*?)'''", open(SEITE + "tests/pruefungstraining.py", encoding="utf-8").read(), re.S)[1]
    LAUF = LAUF.replace("{ m1: PRUEFUNG_M1, m2: PRUEFUNG_M2, it: PRUEFUNG_IT }[id]", "JST_UEBEN")
    LAUF = LAUF.replace("for (let k = 0; k < T.length; k++) {", "for (let k = 0; k < T.length; k++) {\n if (NUR.length && !NUR.includes(k + 1)) continue;", 1)
    for w, h in GR:
        hand = w < 1100
        c = b.new_context(viewport={"width": w, "height": h}, has_touch=hand, is_mobile=w < 700)
        g = c.new_page()
        aus = []
        g.on("pageerror", lambda e: aus.append(str(e)))
        g.on("request", lambda r: aus.append("Anfrage " + r.url) if r.url.startswith("http") and "youtube-nocookie" not in r.url else None)
        c.route(re.compile(r"^https?://"), lambda r: r.fulfill(status=200, content_type="text/html", body="<body>Video</body>"))
        g.goto(BASIS)
        if "tests" in TEIL:
            T = inhalte(g)
            tests(g, T, f"{w}x{h}")
            merken(g)
            print(f"{w}x{h}", "echte Tests fertig, Fehler bis jetzt:", len(fehler))
        if "ueben" in TEIL:
            if not NUR:
                kacheln(g, f"{w}x{h}")
            g.goto("about:blank")
            g.goto(BASIS)
            r = g.evaluate(LAUF.replace("async nur => {", f"async nur => {{ const NUR = {NUR};", 1), ["m8"])
            print(f"{w}x{h}", r["stat"], "Fehler:", r["zahl"])
            for x in r["bad"]:
                print("   ", *x)
            for x in r["zu"]:
                print("    klein", *x)
            fehler += [str(x) for x in r["bad"]]
        fehler += aus
        c.close()
    b.close()
print("Fehler:", len(fehler))
for f in fehler[:60]:
    print("  ", f)
sys.exit(1 if fehler else 0)

# Die Seiten zu „0: Grundwissen“ (Jahrgangsstufentest in Klasse 6 und 8, Grundwissentest in Klasse 7 und 9): alle echten Tests
# (Punkte, Erklärungen, Videofenster, Merken, Links) und jede Übungsaufgabe mit falscher und richtiger Antwort. YouTube und das
# ISB werden dabei nicht aufgerufen.
# Aufruf: mathe-jahrgangsstufentest.py [seite=6] [tests] [ueben] [Nummer der Kachel ...] [1024x690 ...]
# Seiten: 6, 7, 8, 9-i und 9-ii, ohne Angabe alle nacheinander
import os
import re
import subprocess
import sys

from playwright.sync_api import sync_playwright
from seite import *

GR = [(1366, 620), (1024, 690), (1920, 940), (820, 1106), (390, 664)]
wahl = [a for a in sys.argv[1:]]
GR = [tuple(map(int, a.split("x"))) for a in wahl if re.fullmatch(r"\d+x\d+", a)] or GR
NUR = [int(a) for a in wahl if a.isdigit()]
TEIL = [a for a in wahl if a in ("tests", "ueben")] or (["ueben"] if NUR else ["tests", "ueben"])
SEITEN = {"6": "jahrgangsstufentest-6.html", "7": "grundwissentest-7.html", "8": "jahrgangsstufentest.html", "9-i": "grundwissentest-9-i.html", "9-ii": "grundwissentest-9-ii.html"}
welche = [a[6:] for a in wahl if a.startswith("seite=")]
if len(welche) != 1:  # jede Seite für sich
    L = [n for n in welche or SEITEN if os.path.exists(SEITE + SEITEN[n])]
    sys.exit(max(subprocess.run([sys.executable, __file__, "seite=" + n, *(a for a in wahl if not a.startswith("seite="))]).returncode for n in L))
BASIS = "file://" + SEITE + SEITEN[welche[0]]
P = {}  # Angaben aus JST
fehler = []


def ok(b, *t):
    if not b:
        fehler.append(" ".join(map(str, t)))


sek = lambda t: sum(int(x) * 60**i for i, x in enumerate(reversed(t.split(":"))))  # noqa: E731


def inhalte(g):
    "Stimmen Punkte, Themen und Zeiten in tests.js?"
    T = g.evaluate("TESTS")
    N = g.evaluate("JST_UEBEN.length")
    ok(len(T) >= 10, "weniger als zehn Tests")
    for j, t in T.items():
        A = [a for s in t["seiten"] for a in s]
        ok(len(A) in (P["gesamt"], P["gesamt"] - 1), j, "hat", len(A), "Punkte")
        if len(A) != P["gesamt"]:
            print("   ", j, "hat nur", len(A), "Punkte")
        ok(len(t["seiten"]) == 4, j, "Seiten")
        ok(len({a[0] for a in A}) == len(A), j, "Nummer doppelt")
        ok(j in t["angabe"] and j in t["loesung"], j, "falsches Jahr im Link")
        ok(all(a[1] in (*range(1, N + 1), *(P["sonst"] or {})) or (a[1] == 0 and t.get("alt")) for a in A), j, "Thema")
        F = filme(t)
        ohne = [a[0] for a in A if len(a) < 4]
        if F and ohne:
            print("   ", j, "nicht im Video:", ", ".join(ohne))
        for a in A:
            ok(bool(F) or len(a) == 3, j, a[0], "Stelle ohne Video")
            ok(len(a) < 4 or re.fullmatch(r"\d?\d:\d\d", a[3]), j, a[0], "Stelle im Video", a[3:])
            ok(len(a) < 5 or 1 <= a[4] <= len(F), j, a[0], "welches Video", a[4:])
            ok(a[1] == 0 or a[2].rstrip()[-1] in ".…0123456789", j, a[0], "Satzende", a[2][-12:])
        if F:
            L = [min(((a[4] if len(a) > 4 else 1), sek(a[3])) for a in s if len(a) > 3) for s in t["seiten"] if any(len(a) > 3 for a in s)]
            ok(L == sorted(L), j, "Seiten nicht der Reihe nach", L)
            ok(all(re.fullmatch(r"[\w-]{11}", f[0]) for f in F), j, "Nummer des Videos")
    return T


def filme(t):
    v = t.get("video")
    return [] if not v else v if isinstance(v[0], list) else [v]


def note(p, voll):
    "Was die Seite zu den Punkten schreibt"
    n = next(n for ab, n in P["noten"] if int(p * P["gesamt"] / voll + 0.5) >= ab)
    return f"das wäre {'' if voll == P['gesamt'] else 'ungefähr '}eine {n}."


def tests(g, T, gr):
    for j in sorted(T, reverse=True):
        t = T[j]
        g.goto("about:blank")
        g.goto(f"{BASIS}#{P['id']}/{j}")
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
                ok(note(voll - weg, voll) in d["bilanz"], gr, j, a[0], "Note", voll - weg, d["bilanz"][:60])
        # Zurücknehmen
        erste = next(a[0] for a in A if a[1] != 0)
        g.click(f'.j-seite p button[data-nr="{erste}"]')
        g.click(".j-doch")
        ok(g.get_attribute(f'.j-seite p button[data-nr="{erste}"]', "aria-pressed") == "false", gr, j, "nicht zurückgenommen")
        ok(g.evaluate("document.querySelector('#erklaert').hidden"), gr, j, "Erklärung noch da")
        F = filme(t)
        if not F:
            ok(g.locator(".j-film").count() == 0, gr, j, "Videoknopf ohne Video")
            continue
        # Videofenster: jede Seite
        S = [[a for a in s if len(a) > 3] for s in t["seiten"]]
        S = [s for s in S if s]
        ok(g.locator(".j-seite .j-film").count() == len(S), gr, j, "Videoknöpfe")
        for i, s in enumerate(S):
            g.locator(".j-seite .j-film").nth(i).click()
            d = g.evaluate("""()=>{const k=document.querySelector('.kino');return{offen:k.open,h:k.querySelector('h2').textContent,direkt:k.querySelector('.k-direkt').href,an:k.querySelector('[aria-pressed=true]').textContent,breit:k.scrollWidth-k.clientWidth,tafel:(t=>t?t.scrollHeight-t.clientHeight:-1)(k.querySelector('.k-tafel')),frame:k.querySelector('iframe')?.src||''}}""")
            a = s[0]
            ok(d["offen"] and d["h"] == "Aufgabe " + a[0] and d["an"] == a[0], gr, j, "Fenster", d)
            ok(d["direkt"].endswith(f"{F[(a[4] if len(a) > 4 else 1) - 1][0]}&t={sek(a[3])}s"), gr, j, "Stelle", d["direkt"])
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
            ok(not g.evaluate("document.querySelector('.kino').open") and g.evaluate("location.hash").startswith("#" + P["id"]), gr, j, "Fenster geht nicht zu", g.evaluate("location.href")[-20:])


def merken(g):
    "Nur mit Häkchen gespeichert, ohne Häkchen sofort weg"
    alles = "JSON.stringify(Object.entries(localStorage))"
    g.goto("about:blank")
    g.goto(f"{BASIS}#{P['id']}/2024")
    g.evaluate("localStorage.clear()")
    g.goto("about:blank")
    g.goto(f"{BASIS}#{P['id']}/2024")
    n1, n2 = (S[-1][0] for S in g.evaluate("TESTS[2024].seiten")[:2])  # die letzte Aufgabe auf den ersten beiden Seiten
    g.click(f'.j-seite p button[data-nr="{n1}"]')
    ok(g.evaluate(alles) == "[]", "Merken: gespeichert ohne Häkchen")
    g.check("#bilanz input")
    g.click(f'.j-seite p button[data-nr="{n2}"]')
    ok(f"{P['id']}-0-2024" in g.evaluate(alles), "Merken: nichts gespeichert")
    g.goto("about:blank")
    g.goto(f"{BASIS}#{P['id']}/2024")
    ok(g.locator('.j-seite [aria-pressed="true"]').count() == 2, "Merken: nach dem Neuladen nicht da")
    ok(g.inner_text('.p-jahre a[data-jahr="2024"]').split() == ["2024", str(P["gesamt"] - 2), "P."], "Merken: Punkte am Jahr", g.inner_text('.p-jahre a[data-jahr="2024"]'))
    g.click(f'.j-seite p button[data-nr="{n2}"]')
    g.click(".j-doch")
    ok(f'\\"{n2}\\"' not in g.evaluate(alles), "Merken: zurückgenommene Aufgabe noch gespeichert")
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
        g.goto(f"{BASIS}#{P['id']}-{i + 1}")
        g.click(".a-film")
        d = g.evaluate("""()=>{const k=document.querySelector('.kino');return{n:k.querySelectorAll('[data-n]').length,h:k.querySelector('h2').textContent,eng:[...k.querySelectorAll('[data-n]')].filter(b=>b.scrollWidth>b.clientWidth+1).length,breit:k.scrollWidth-k.clientWidth,frame:!!k.querySelector('iframe')}}""")
        ok(d["n"] == len(k["videos"]) and d["h"] == k["videos"][0][0] and not d["eng"] and d["breit"] <= 0 and not d["frame"], gr, k["titel"], "Videofenster", d)
        g.locator(".kino [data-n]").last.click()
        ok(k["videos"][-1][1] in g.get_attribute(".kino .k-direkt", "href"), gr, k["titel"], "falsches Video")
        g.go_back()
        g.wait_for_timeout(60)
        ok(not g.evaluate("document.querySelector('.kino').open") and g.evaluate("location.hash") == f"#{P['id']}-{i + 1}", gr, k["titel"], "Zurück schließt nicht nur das Fenster")
    # Drei Fehler, zwei davon zum selben Thema: Das steht in der Empfehlung vorne
    A = [a for s in g.evaluate("TESTS[2025].seiten") for a in s]
    x = next(a[1] for n, a in enumerate(A) if a[1] > 0 and sum(b[1] == a[1] for b in A) > 1)
    y = next(a for a in A if a[1] != x and a[1] > 0)
    g.goto("about:blank")
    g.goto(f"{BASIS}#{P['id']}/2025")
    for nr in (y[0], *[a[0] for a in A if a[1] == x][:2]):
        g.click(f'.j-seite p button[data-nr="{nr}"]')
    ok(g.eval_on_selector_all("#bilanz a", "L=>L.map(a=>a.getAttribute('href')).join()") == f"#{P['id']}-{x},#{P['id']}-{y[1]}", gr, "Empfehlung", g.inner_text("#bilanz"))
    g.click("#bilanz a")
    g.wait_for_selector(".a-karte")
    g.go_back()
    g.wait_for_selector(".j-weg")
    ok(g.locator('.j-seite [aria-pressed="true"]').count() == 3 and g.evaluate("location.hash").startswith(f"#{P['id']}/2025"), gr, "Zurück vom Üben: Test nicht mehr da", g.evaluate("location.hash"))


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
        P.update(g.evaluate("({id: JST.id, gesamt: JST.gesamt, noten: JST.noten, sonst: JST.sonst || null, titel: document.title})"))
        print(P["titel"])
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
            r = g.evaluate(LAUF.replace("async nur => {", f"async nur => {{ const NUR = {NUR};", 1), [P["id"]])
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

"""Die Geschichten in den Modulen 1.4 (Vogelpost), 1.6 (Bienen-AG), 1.9 (Dschungel), 2.1.1 (Pola bleibt cool),
2.2.1 (Wiebke ist unschuldig), 2.2.2 (Hulda passt auf), 2.3.1 (Kein Hahn kräht), 2.4.1 (Murmelbahn), 2.4.2 (Filomena spinnt),
2.4.6 (Edi erfindet),
2.5.1 (Meer Netz!), 2.6.1 (Pythia versteht dich), 2.7.3 (Sitz, Platz, KI!), 2.8.1 (Das ist Kuhnst!), 2.8.2 (Filmpalast),
2.8.3 (Sei kein Frosch!), 2.8.4 (Justina will zum Mond) und 2.8.5 (Vier im Bau): spielt alle Spiele durch, zuerst mit Fehlern, dann richtig. Danach sind Übersicht, Code, Merken und
Urkunde dran. Die Spiele der Module, die mit 2 anfangen, prüfen modul-2-1-1.py, modul-2-2-1.py, modul-2-2-2.py und so
weiter, hier ist nur ihre Übersicht dran.

python3 tests/geschichten.py               alle
python3 tests/geschichten.py 1.4           nur dieses Modul
python3 tests/geschichten.py 1.4 5 11      nur die Spiele in Kachel 5 und 11
python3 tests/geschichten.py 1.4 uebersicht
python3 tests/geschichten.py 1.4 bilder    dazu nach jedem Spiel ein Bild in /tmp/w/geschichten
"""

import os
import re
import subprocess
import sys

from playwright.sync_api import sync_playwright

from seite import *

WAS = sys.argv[1:]
MODULE = {
    "1.4": ("i14", "VOGELPOST", "vogelpost14", ".vp-leitung .da"),
    "1.6": ("i16", "BIENEN", "bienen16", ".ba-wabe .da"),
    "1.9": ("i19", "DSCHUNGEL", "dschungel19", ".dj-weg .da"),
    "2.1.1": ("i211", "POLA", "pola211", ".pola-turm a.da"),
    "2.2.1": ("i221", "WIEBKE", "wiebke221", ".wk-regal a.da"),
    "2.2.2": ("i222", "HULDA", "hulda222", ".hk-bild a.da"),
    "2.3.1": ("i231", "ABE", "abe231", ".ew-wand a.da"),
    "2.4.1": ("i241", "MURMELBAHN", "murmelbahn241", ".mb-szene a.da"),
    "2.4.2": ("i242", "FILOMENA", "filomena242", ".fo-szene a.da"),
    "2.4.6": ("i246", "EDI", "edi246", ".ei-szene a.da"),
    "2.5.1": ("i251", "ANNETTE", "annette251", ".nt-szene a.da"),
    "2.6.1": ("i261", "PYTHIA", "pythia261", ".g6-regal a.da"),
    "2.7.3": ("i273", "KILIAN", "kilian273", ".hs-szene a.da"),
    "2.8.1": ("i281", "KUHNST", "kuhnst281", ".kn-alm a.da"),
    "2.8.2": ("i282", "PALAST", "palast282", ".as-baum a.da"),
    "2.8.3": ("i283", "PAULA", "paula283", ".ts-see a.da"),
    "2.8.4": ("i284", "JUSTINA", "justina284", ".j8-kaese a.da"),
    "2.8.5": ("i285", "BAU", "bau285", ".vb-szene a.da"),
}
DA = [m for m in MODULE if os.path.exists(SEITE + f"js/geschichten/{MODULE[m][1].lower()}.js")]
WELCHE = [m for m in WAS if m in MODULE] or DA
KLASSE = {
    "i211": "9-i",
    "i221": "9-i",
    "i222": "9-i",
    "i231": "10-ii",
    "i246": "9-i",
    "i251": "9-ii",
    "i261": "9-i",
    "i273": "10-i",
    "i281": "10-iiib",
    "i282": "10-iiib",
    "i283": "10-i",
    "i284": "9-i",
}  # alle anderen Module gibt es in Klasse 8, Zweig I
KACHELN = [int(x) for x in WAS if x.isdigit()]
AUS = "/tmp/w/geschichten/"
FEHLER = []


def pruef(name, ist, soll=True):
    ok = ist == soll
    if not ok:
        FEHLER.append(name)
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"), flush=True)


def loeser(name):
    """Datei aus tests/ als Ausdruck: alles nach den Kommentarzeilen am Anfang"""
    t = open(SEITE + "tests/" + name, encoding="utf-8").read().split("\n")
    while t[0].startswith("//"):
        t.pop(0)
    return "\n".join(t).rstrip().rstrip(";")


def neue_seite(b, breite=1366, hoehe=650):
    s = b.new_page(viewport={"width": breite, "height": hoehe})
    s.on("pageerror", lambda e: FEHLER.append(str(e)) or print("FEHLER  ", e))
    s.on("response", lambda r: r.status >= 400 and (FEHLER.append(r.url) or print("FEHLT   ", r.url)))
    return s


# Spiele aus Modul 1.5, die hier wieder vorkommen
BERATUNG = """async ([name, d]) => {
  const F = document.querySelector('.folie:not([hidden])'), q = s => F.querySelector(s), M = [];
  const satz = () => M.push(q('.satz').textContent);
  for (const k of d.kunden) {
    const b = i => F.querySelector(`.w15-wahl [data-w="${i}"]`), n = (k.wahl || d.wahl).length;
    b((k.richtig + 1) % n).click(); satz(); b(k.richtig).click(); satz();
    if (k.gruende) { b((k.grund + 1) % k.gruende.length).click(); satz(); b(k.grund).click(); satz(); }
    if (q('.weiter')) q('.weiter').click();
  }
  return M;
}"""
WEG = {"beratung": "BERATUNG", "reihe": "LOESE17", "entdecke": "LOESE17"}
AUS_18 = (
    "fliessband",
    "bord",
    "postfach",
    "stationen",
    "schaetzen",
    "backup",
    "wurm",
    "knacker",
    "merksatz",
    "passwortspiel",
)


def spiele(b, modul):
    kurz = MODULE[modul][0]
    s = neue_seite(b)
    s.goto(BASIS + f"informatik.html#{KLASSE.get(kurz, '8-i')}-{kurz}")
    s.wait_for_timeout(400)
    n = s.evaluate(f"THEMEN.{kurz}.kapitel.length")
    for k in KACHELN or range(1, n + 1):
        s.goto(BASIS + f"informatik.html#{KLASSE.get(kurz, '8-i')}-{kurz}-{k}")
        s.wait_for_timeout(200)
        s.evaluate(
            f"void (window.LOESE17={loeser('loese-1-7.js')}, window.LOESE18={loeser('loese-1-8.js')}, window.LOESE={loeser('loese-geschichten.js')}, window.BERATUNG={BERATUNG}, window.TEST17={{}})"
        )
        S = s.evaluate(
            f"THEMEN.{kurz}.kapitel[{k - 1}].schritte.map((x,i)=>[i+1,x.art,x.name,x.titel]).filter(x=>x[1]=='spiel')"
        )
        for nr, _, name, titel in S:
            s.evaluate(f"location.hash='{KLASSE.get(kurz, "8-i")}-{kurz}-{k}/{nr}'")
            s.wait_for_timeout(150)
            d = f"THEMEN.{kurz}.kapitel[{k - 1}].schritte[{nr - 1}]"
            wo = f"{modul} {k}/{nr} {name}: {titel}"
            bereit = lambda: s.evaluate("document.querySelector('.vor').classList.contains('bereit')")
            if bereit():
                pruef(wo + ": noch nicht gelöst", False)
            weg = WEG.get(name) or ("LOESE18" if name in AUS_18 else "LOESE")
            try:
                M = s.evaluate(f"window.{weg}([{d}.name,{d}.daten])")
            except Exception as e:
                M = None
                print("        ", str(e).split("\n")[0][:300])
            s.wait_for_timeout(150)
            pruef(wo, bool(M) and bereit())
            if M is None:
                continue
            leer = [m for m in M if "undefined" in m or "NaN" in m or not m.strip()]
            if leer:
                pruef(wo + ": Meldungen", leer, [])
            lang = s.evaluate("window.ZU_LANG||[]")
            if lang:
                pruef(wo + ": passt auf die Seite", lang[:3], [])
            if "bilder" in WAS:
                s.screenshot(path=f"{AUS}{kurz}-{k:02}-{nr:02}-{name}.png")
            if "texte" in WAS:
                print("\n".join("           " + m for m in M))
    s.close()


# Zufällige Stände: Code erzeugen, lesen, dann ein Zeichen ändern und zählen, wie oft das nicht auffällt
CODES = """N=>{const G=eval(N),S=G.S,merk=[...S.fertig],Z='BCDFGHJKLMNPQRSTVWXYZ23456789';let gut=0,falsch=0;
  for(let i=0;i<400;i++){S.fertig=S.fertig.map(()=>Math.random()<.5);const v=JSON.stringify(S),c=G.code();S.fertig=S.fertig.map(()=>false);gut+=G.lies(c)&&JSON.stringify(S)==v;
    const p=[0,1,2,4,5,6,7][i%7],d=c.split('');d[p]=Z[(Z.indexOf(d[p])+1+i%27)%29];falsch+=G.lies(d.join(''))}
  S.fertig=merk;return [gut,falsch]}"""


def uebersicht(b, modul):
    kurz, name, ort, platz = MODULE[modul]
    s = neue_seite(b, 1366, 760)
    wo = f"{KLASSE.get(kurz, '8-i')}-{kurz}"
    U = BASIS + "informatik.html#" + wo
    s.goto(U)
    s.evaluate("localStorage.clear()")
    s.reload()
    s.wait_for_timeout(400)
    n = s.evaluate(f"THEMEN.{kurz}.kapitel.length")
    da = lambda: s.locator(platz).count()

    def geh(anker):
        s.evaluate("h=>{location.hash=h}", anker)
        s.wait_for_timeout(250)

    def stand(F):
        s.evaluate(f"F=>{{{name}.S.fertig={name}.S.fertig.map((_,i)=>F.includes(i+1))}}", F)
        geh("#7-i15")
        geh(f"#{wo}")

    pruef(f"{modul}: Am Anfang ist nichts geschafft", [da(), s.locator(".ge-druck").count()], [0, 0])
    pruef(f"{modul}: Zu jeder Kachel gibt es ein Bild", s.locator(".themen img").count(), n)

    # Kachel 1: alles lösen, was sich auf der Seite prüfen lässt
    geh(f"#{wo}-1/ende")
    pruef(f"{modul}: Zu wenig gelöst", "Aufgaben" in s.inner_text(".folie:not([hidden]) .ge-ende"))
    stand([1])
    pruef(f"{modul}: Kachel 1 geschafft", [da(), s.locator(".themen small").count()], [1, 1])
    geh(f"#{wo}-1/ende")
    code = s.evaluate(name + ".code()")
    ende = s.inner_text(".folie:not([hidden]) .ge-ende")
    pruef(f"{modul}: Letzte Seite zeigt den Code", code in ende and "undefined" not in ende)
    for k in range(1, n + 1):
        s.evaluate(f"{name}.S.fertig[{k - 1}]=true")
        geh(f"#{wo}-{k}/ende")
        t = s.inner_text(".folie:not([hidden]) .ge-ende")
        if "undefined" in t or len(t) < 60:
            pruef(f"{modul}: Letzte Seite von Kachel {k}", t)
        s.evaluate(f"{name}.S.fertig[{k - 1}]=false")
        t = s.evaluate(f"THEMEN.{kurz}.extras.schluss({k},{{geloest:0,von:10}})")
        if "undefined" in t:
            pruef(f"{modul}: Meldung „fehlen noch“ in Kachel {k}", t)
    stand([1])

    # Merken und Code
    s.check(".ge-merk input")
    s.reload()
    s.wait_for_timeout(400)
    pruef(f"{modul}: Gemerkt", da(), 1)
    s.uncheck(".ge-merk input")
    pruef(f"{modul}: Nicht mehr gemerkt", s.evaluate(f"localStorage.getItem('{ort}')"), None)
    s.reload()
    s.wait_for_timeout(400)
    pruef(f"{modul}: Nach dem Neuladen leer", da(), 0)
    for falsch in ("XXX-XXXX", code[:-1] + ("B" if code[-1] != "B" else "C"), "", "abc"):
        s.fill("#ge-ein", falsch)
        s.click(".ge-code button")
        pruef(f"{modul}: Falscher Code „{falsch}“ abgelehnt", "stimmt nicht" in s.inner_text(".ge-meldung"))
    s.fill("#ge-ein", code.lower().replace("-", " "))
    s.click(".ge-code button")
    s.wait_for_timeout(300)
    pruef(f"{modul}: Richtiger Code geladen", [da(), "Willkommen zurück" in s.inner_text(".ge-meldung")], [1, True])
    r = s.evaluate(CODES, name)
    pruef(f"{modul}: 400 zufällige Codes richtig gelesen", r[0], 400)
    pruef(f"{modul}: Tippfehler im Code erkannt ({r[1]} von 400 übersehen)", r[1] <= 12)

    # Urkunde
    ab = s.evaluate(
        f"(()=>{{for(let i=1;i<={n};i++){{{name}.S.fertig={name}.S.fertig.map((_,j)=>j<i);if({name}.urkundenknopf())return i}}}})()"
    )
    print(f"         Urkunde ab {ab} von {n} Kacheln")
    stand(list(range(1, ab)))
    pruef(f"{modul}: Noch keine Urkunde", s.locator(".ge-druck").count(), 0)
    stand(list(range(1, n + 1)))
    pruef(f"{modul}: Alles geschafft", da(), n)
    s.screenshot(path=f"{AUS}{kurz}-fertig.png", full_page=True)
    s.click(".ge-druck")
    s.fill(".ge-name input", "Mia Muster")
    s.wait_for_timeout(200)
    s.screenshot(path=f"{AUS}{kurz}-urkunde.png")
    s.emulate_media(media="print")
    s.pdf(path=f"{AUS}{kurz}-urkunde.pdf", format="A4", print_background=True)
    seiten = len(re.findall(rb"/Type\s*/Page[^s]", open(f"{AUS}{kurz}-urkunde.pdf", "rb").read()))
    # Die Zeile für die Unterschrift muss ganz auf dem Blatt stehen, mit Platz für den Rahmen darunter
    text = subprocess.run(
        ["pdftotext", "-bbox", f"{AUS}{kurz}-urkunde.pdf", "-"], capture_output=True, text=True
    ).stdout
    hoch = float(re.search(r'<page [^>]*height="([\d.]+)"', text)[1])
    unten = [float(y) for y in re.findall(r'yMax="([\d.]+)">Unterschrift', text)]
    pruef(f"{modul}: Urkunde passt auf ein Blatt", [seiten, bool(unten) and unten[0] < 0.96 * hoch], [1, True])
    s.close()


os.makedirs(AUS, exist_ok=True)
BASIS = server()
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required"])
    for m in WELCHE:
        if "uebersicht" not in WAS and m[0] == "1":
            spiele(b, m)
        if not KACHELN:
            uebersicht(b, m)
    b.close()
print("Fehler:", FEHLER or "keine")
sys.exit(bool(FEHLER))

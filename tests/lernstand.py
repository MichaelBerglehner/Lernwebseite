"""Der Lernstand (js/lernen/lernstand.js) und die Lernpakete für ByCS (erzeuger/lernpakete.py).

Zuerst im Browser: Angefangene Stunden bleiben nur mit Häkchen gemerkt. Danach mit einer nachgebauten Lernplattform, die
sich wie der SCORM-Player von Moodle verhält: öffnen, Aufgaben lösen, schließen, an einem anderen Computer weitermachen.
Dazu alle Module, wenig Speicherplatz, Vorschau, Störungen und das Packen.

python3 tests/lernstand.py            alles
python3 tests/lernstand.py bilder     dazu Bilder in /tmp/w/lernstand
"""

import json
import os
import shutil
import subprocess
import sys
import zipfile

from playwright.sync_api import sync_playwright

from seite import *

AUS = "/tmp/w/lernstand/"
FEHLER = []

# So ähnlich sieht der Player von Moodle aus: Die Seite hat ein Objekt API, darunter steckt das Lernpaket. Gespeichert
# wird im Browser unter "db". PLATZ ist die Länge, die für cmi.suspend_data erlaubt ist.
PLAYER = """<!DOCTYPE html><meta charset="utf-8"><title>Lernplattform</title>
<style>body{margin:0;font-family:sans-serif}header{height:56px;background:#eee;padding:10px 16px;box-sizing:border-box}iframe{width:100%;height:calc(100vh - 60px);min-height:680px;border:0}</style>
<header>Kurs 8a: Lernpaket</header>
<script>
const P=new URLSearchParams(location.search),PLATZ=+(P.get('platz')||64000);
const db=JSON.parse(localStorage.getItem('db')||'{}'),S={...db};
const fertig=['completed','passed','failed'].includes(db['cmi.core.lesson_status']);
const modus=P.get('vorschau')?'browse':fertig?'review':'normal';
window.PROTOKOLL=[];let an=false,fehler=0;
const erlaubt={'cmi.suspend_data':v=>v.length<=PLATZ,'cmi.core.lesson_location':v=>v.length<=255,'cmi.core.score.raw':v=>/^\\d{1,3}$/.test(v)&&v<=100,
 'cmi.core.score.min':v=>v=='0','cmi.core.score.max':v=>v=='100','cmi.core.exit':v=>['time-out','suspend','logout',''].includes(v),
 'cmi.core.lesson_status':v=>['passed','completed','failed','incomplete','browsed'].includes(v)};
const sichern=()=>{if(modus=='normal'&&!P.get('kaputt'))localStorage.setItem('db',JSON.stringify(S))};
if(!P.get('ohne'))window.API={
 LMSInitialize(x){if(an)return 'false';an=true;PROTOKOLL.push('start');return 'true'},
 LMSGetValue(k){if(!an){fehler=301;return ''}if(k=='cmi.core.lesson_mode')return modus;return S[k]??''},
 LMSSetValue(k,v){if(!an||!(k in erlaubt)||typeof v!='string'||!erlaubt[k](v)){fehler=405;PROTOKOLL.push('abgelehnt '+k);return 'false'}S[k]=v;return 'true'},
 LMSCommit(x){if(!an)return 'false';if(P.get('kaputt')||window.STOERUNG){PROTOKOLL.push('commit scheitert');return 'false'}sichern();PROTOKOLL.push('commit');return 'true'},
 LMSFinish(x){if(!an)return 'false';if(!S['cmi.core.lesson_status'])S['cmi.core.lesson_status']='completed';sichern();an=false;PROTOKOLL.push('ende');return 'true'},
 LMSGetLastError(){return String(fehler)},LMSGetErrorString(){return ''},LMSGetDiagnostic(){return ''}};
</script><iframe id="scorm_object" src="PAKET" allowfullscreen allow="fullscreen"></iframe>"""


def pruef(name, ist, soll=True):
    ok = ist == soll
    if not ok:
        FEHLER.append(name)
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"), flush=True)


def neu(b, db=None, breite=1366, hoehe=768):
    """Ein anderer Computer: leerer Browser, nur der Speicher der Lernplattform kommt mit"""
    k = b.new_context(viewport={"width": breite, "height": hoehe})
    s = k.new_page()
    s.on("pageerror", lambda e: FEHLER.append(str(e)) or print("FEHLER  ", e))
    if db is not None:
        s.goto(PLATTFORM + "leer.html")
        s.evaluate("d=>localStorage.setItem('db',JSON.stringify(d))", db)
    return s


def oeffne(s, was, zusatz=""):
    """Lernpaket im Player öffnen. Zurück kommen der Rahmen des Pakets und der Rahmen der Webseite."""
    s.goto(PLATTFORM + f"{was}.html{zusatz}")
    paket = s.frame_locator("#scorm_object")
    paket.locator(".leiste").wait_for()
    for _ in range(100):
        web = next((f for f in s.frames if f.url.startswith(WEB)), None)
        if web and web.evaluate("document.readyState=='complete' && !!document.querySelector('#inhalt>*')"):
            break
        s.wait_for_timeout(50)
    s.wait_for_timeout(300)
    return paket, web


DB = "JSON.parse(localStorage.getItem('db')||'{}')"
LOESE = """async wieviele=>{ // löst Aufgaben, die man mit „Lösung zeigen“ füllen kann, und zählt sie
  const w=t=>new Promise(r=>setTimeout(r,t)); let n=0;
  for(let i=0;i<60&&n<wieviele;i++){
    const F=document.querySelector('.folie:not([hidden])'),lo=F.querySelector('.lo'),pr=F.querySelector('.pr'),v=document.querySelector('.vor');
    if(lo&&pr&&!F.querySelector('.marke.schon')){lo.click();pr.click();await w(20);n+=v.classList.contains('bereit')}
    if(n>=wieviele||v.hidden||v.disabled)break; v.click(); await w(20);
  }
  return n}"""
# Was liegt wirklich im Browser? Ein leerer Rahmen sieht den echten Speicher, auch wenn die Seite ihren eigenen hat
MERKER = """()=>{const i=document.createElement('iframe');document.body.append(i);
  const k=Object.keys(i.contentWindow.localStorage);i.remove();return k}"""


def im_browser(b):
    print("\n--- im Browser, ohne Lernpaket")
    s = neu(b)
    s.goto(WEB + "informatik.html#8-i-i14-1")
    n = s.evaluate(LOESE, 2)
    pruef("zwei Aufgaben gelöst", n, 2)
    pruef("ohne Häkchen bleibt nichts im Browser", s.evaluate(MERKER), [])
    ort = s.evaluate("location.hash")
    s.evaluate("location.hash='8-i-i14'")
    s.wait_for_timeout(100)
    von = s.evaluate("STUNDE.anzahl({schritte:THEMEN.i14.kapitel[0].schritte.filter(s=>!s.zusatz)})")
    pruef(
        "Übersicht zeigt die angefangene Stunde",
        s.locator(".themen small.halb").all_inner_texts(),
        [f"2 von {von} gelöst"],
    )
    s.evaluate("location.hash='8-i-i14-1'")
    s.wait_for_timeout(100)
    pruef("erste Seite bietet das Weitermachen an", s.locator(".schon-da button").count(), 1)
    s.click(".schon-da button")
    pruef("der Knopf führt zur letzten Seite", s.evaluate("location.hash"), ort)
    s.evaluate("location.hash='8-i-i14'")
    s.wait_for_timeout(100)
    s.check(".li-merk input")
    s.wait_for_timeout(50)
    pruef("mit Häkchen gemerkt", sorted(s.evaluate(MERKER)), ["lernstand", "vogelpost14"])
    s.evaluate("location.hash='8-i-i16-1'")
    s.wait_for_timeout(100)
    s.evaluate(LOESE, 1)
    pruef(
        "andere Module nur mit eigenem Häkchen",
        s.evaluate("Object.keys(JSON.parse(localStorage.lernstand))"),
        ["i14.1"],
    )
    s.goto(WEB + "leer.html")
    s.goto(WEB + "informatik.html#8-i-i14")
    s.wait_for_timeout(100)
    pruef("nach dem Neuladen noch da", s.locator(".themen small.halb").all_inner_texts(), [f"2 von {von} gelöst"])
    s.click(".themen li:first-child a")
    s.wait_for_timeout(100)
    s.click(".schon-da button")
    pruef("und wieder zur letzten Seite", s.evaluate("location.hash"), ort)
    pruef("gelöste Seite ist gekennzeichnet", s.locator(".marke.schon").count(), 2)
    s.evaluate("location.hash='8-i-i14'")
    s.wait_for_timeout(100)
    s.uncheck(".li-merk input")
    s.wait_for_timeout(50)
    pruef("Häkchen weg, alles weg", s.evaluate(MERKER), [])
    # Stunde wurde inzwischen geändert
    s.evaluate(
        "localStorage.vogelpost14='{}';localStorage.lernstand=JSON.stringify({'i14.1':[3,'0,1',2,'2'],x:1,'i14.2':['a'],'i14.3':[1,2,3,4]})"
    )
    s.reload()
    s.wait_for_timeout(100)
    pruef("Stand einer geänderten Stunde zählt nicht", s.locator(".themen small").count(), 0)
    s.evaluate("localStorage.lernstand='kaputt'")
    s.reload()
    s.wait_for_timeout(100)
    pruef("kaputter Eintrag stört nicht", s.locator(".themen li").count() > 10)
    # Mathematik: im Browser wie bisher nur, solange die Seite offen ist
    s.goto(WEB + "mathe.html#8-ii")
    s.wait_for_timeout(100)
    pruef("Mathematik geht auf", s.locator(".themen li").count() > 5)
    s.context.close()


def im_kurs(b):
    print("\n--- im Lernpaket")
    s = neu(b)
    paket, web = oeffne(s, "i14")
    pruef("Leiste", paket.locator(".leiste p").inner_text(), "Dein Stand wird in ByCS gespeichert.")
    pruef(
        "nur das Modul ist zu sehen",
        web.evaluate(
            "[...document.querySelectorAll('header,.zur,.li-merk,footer')].filter(e=>e.offsetHeight).map(e=>e.localName)"
        ),
        ["footer"],
    )
    pruef("alter Code lässt sich eingeben", web.locator(".ge-code").is_visible())
    if "bilder" in sys.argv:
        s.screenshot(path=AUS + "1-uebersicht.png")
    web.click(".themen li:first-child a")
    s.wait_for_timeout(200)
    pruef(
        "Kopfzeile einer Stunde ohne Weg nach draußen",
        web.evaluate("[...document.querySelectorAll('.oben>a')].filter(e=>e.offsetHeight).length"),
        0,
    )
    web.evaluate(LOESE, 2)
    s.wait_for_timeout(1100)
    d = s.evaluate(DB)
    pruef("Leiste meldet das Speichern", "ist in ByCS gespeichert" in paket.locator(".leiste p").inner_text())
    if "bilder" in sys.argv:
        s.screenshot(path=AUS + "2-stunde.png")
    von = web.evaluate("STUNDE.anzahl({schritte:THEMEN.i14.kapitel[0].schritte.filter(s=>!s.zusatz)})")
    pruef("Bericht für die Lehrkraft", d["cmi.core.lesson_location"], f"Angefangen: 1 (2 von {von})")
    pruef("Prozent", d["cmi.core.score.raw"], str(round(100 * 2 / von / N)))
    pruef("nie abgeschlossen", d["cmi.core.lesson_status"], "incomplete")
    pruef("auf dem Computer bleibt nichts", web.evaluate(MERKER), [])
    ort = web.evaluate("location.hash")
    web.evaluate("location.reload()")
    s.wait_for_timeout(900)
    web = next(f for f in s.frames if f.url.startswith(WEB))
    pruef(
        "Neuladen im Rahmen verliert nichts",
        web.evaluate(
            "LERNSTAND.liste('i14.1',2+THEMEN.i14.kapitel[0].schritte.reduce((n,s)=>n+(s.aufgaben?.length||1),0)).length"
        ),
        2,
    )
    s.goto(PLATTFORM + "leer.html")
    d = s.evaluate(DB)
    s.context.close()

    s = neu(b, d)
    paket, web = oeffne(s, "i14")
    pruef("anderer Computer: Stunde ist angefangen", len(web.locator(".themen small.halb").all_inner_texts()), 1)
    web.click(".themen li:first-child a")
    s.wait_for_timeout(200)
    if "bilder" in sys.argv:
        s.screenshot(path=AUS + "3-weiter.png")
    web.click(".schon-da button")
    pruef("weiter auf derselben Seite", web.evaluate("location.hash"), ort)
    # Stunde fertig machen
    web.evaluate("LERNSTAND.geloest['i14.1'] && THEMEN.i14.extras && 0")
    web.evaluate(
        "()=>{const S=LERNSTAND.geloest['i14.1'],K=THEMEN.i14.kapitel[0];K.schritte.forEach((s,i)=>s.aufgaben?s.aufgaben.forEach((_,j)=>S.add(i+'.'+j)):S.add(i));location.hash='8-i-i14'}"
    )
    s.wait_for_timeout(150)
    web.evaluate("location.hash='8-i-i14-1/ende'")
    s.wait_for_timeout(1000)
    if "bilder" in sys.argv:
        s.screenshot(path=AUS + "4-ende.png")
    pruef(
        "am Ende steht kein Code zum Aufschreiben",
        web.evaluate("[...document.querySelectorAll('.ge-zeichen')].filter(e=>e.offsetHeight).length"),
        0,
    )
    d = s.evaluate(DB)
    pruef(
        "Stunde 1 geschafft",
        (d["cmi.core.lesson_location"], d["cmi.core.score.raw"]),
        ("Geschafft: 1", str(round(100 / N))),
    )
    s.close(run_before_unload=False)

    s = neu(b, d)
    paket, web = oeffne(s, "i14")
    pruef("Schild auf der geschafften Kachel", web.locator(".themen li:first-child small:not(.halb)").count(), 1)
    # Alles geschafft: 100 Prozent, trotzdem kann man weiter üben
    web.evaluate("()=>{VOGELPOST.S.fertig.fill(true);localStorage.setItem('vogelpost14',JSON.stringify(VOGELPOST.S))}")
    s.wait_for_timeout(900)
    d = s.evaluate(DB)
    pruef("alles geschafft", (d["cmi.core.score.raw"], d["cmi.core.lesson_status"]), ("100", "incomplete"))
    if "bilder" in sys.argv:
        s.screenshot(path=AUS + "5-fertig.png")
    # Verbindung weg: später noch einmal versuchen
    s.evaluate("window.STOERUNG=true")
    web.evaluate(
        "()=>{VOGELPOST.S.fertig.fill(false,1);localStorage.setItem('vogelpost14',JSON.stringify(VOGELPOST.S))}"
    )
    s.wait_for_timeout(900)
    pruef("Störung wird gemeldet", "nicht geklappt" in paket.locator(".leiste.nein p").inner_text())
    s.evaluate("window.STOERUNG=false")
    s.wait_for_timeout(15200)
    pruef(
        "danach klappt es von selbst",
        (s.evaluate(DB)["cmi.core.score.raw"], paket.locator(".leiste.nein").count()),
        (str(round(100 / N)), 0),
    )
    # Links nach draußen: neuer Tab, das Modul bleibt stehen
    with s.context.expect_page() as n:
        web.click("footer a:has-text('Datenschutz')")
    pruef(
        "andere Seiten öffnen einen neuen Tab",
        (n.value.url.endswith("datenschutz.html"), "informatik.html" in web.url),
        (True, True),
    )
    s.context.close()


def sonderfaelle(b):
    print("\n--- Sonderfälle")
    s = neu(b)
    paket, web = oeffne(s, "i14", "?vorschau=1")
    pruef("Vorschau", paket.locator(".leiste.leer p").inner_text(), "Vorschau: Hier wird nichts gespeichert.")
    paket, web = oeffne(s, "i14", "?ohne=1")
    pruef(
        "ohne Lernplattform",
        paket.locator(".leiste.leer p").inner_text(),
        "Ohne ByCS wird dein Stand hier nicht gespeichert.",
    )
    s.evaluate(
        "localStorage.setItem('db',JSON.stringify({'cmi.suspend_data':'L1.kaputt!','cmi.core.lesson_status':'incomplete'}))"
    )
    paket, web = oeffne(s, "i14")
    pruef("unlesbarer Stand: das Modul geht trotzdem auf", web.locator(".themen li").count(), N)
    # Ein Browser, der seinen Speicher nicht austauschen lässt
    s.context.close()
    s = neu(b, {})
    s.context.add_init_script(
        "const L=localStorage;Object.defineProperty(window,'localStorage',{configurable:false,get:()=>L})"
    )
    paket, web = oeffne(s, "i14")
    web.click(".themen li:first-child a")
    web.wait_for_timeout(200)
    web.evaluate(LOESE, 1)
    s.wait_for_timeout(1000)
    pruef(
        "Browser mit festem Speicher: trotzdem in der Lernplattform gespeichert",
        (s.evaluate(DB).get("cmi.core.lesson_location", "")[:13], web.evaluate("sessionStorage.length")),
        ("Angefangen: 1", 0),
    )
    s.context.close()
    s = neu(b)
    # Webseite nicht erreichbar: Knopf für ein neues Fenster
    s.route(WEB + "**", lambda r: r.abort())
    s.goto(PLATTFORM + "i14.html")
    paket = s.frame_locator("#scorm_object")
    paket.locator("#hilfe").wait_for(timeout=15000)
    if "bilder" in sys.argv:
        s.screenshot(path=AUS + "6-hilfe.png")
    s.unroute(WEB + "**")
    s.evaluate("localStorage.removeItem('db')")
    with s.context.expect_page() as n:
        paket.locator("#fenster").click()
    f = n.value
    f.wait_for_load_state()
    f.click(".themen li:first-child a")
    f.wait_for_timeout(200)
    f.evaluate(LOESE, 1)
    s.wait_for_timeout(1000)
    pruef(
        "im neuen Fenster wird auch gespeichert",
        s.evaluate(DB).get("cmi.core.lesson_location", "")[:13],
        "Angefangen: 1",
    )
    s.context.close()


VOLL = """was=>{ // so voll wie möglich
  const T=THEMEN[was];
  T.kapitel.forEach((c,j)=>{const F=STUNDE.folien(c,FRAGEN),S=LERNSTAND.oeffne(was+'.'+(j+1),[{anker:'start'},...F,{anker:'ende'}]);
    F.forEach(f=>f.pruefbar&&S.add(f.key));S.weit=F.length;S.seite='ende'});
  if(was=='i11')for(let e=1;e<15;e++)for(let i=1;i<6;i++)TIPPSTAND.setze(e+'-'+i,{sterne:3,tempo:60+(e*37+i*11)%90,genau:85+(e*i)%15,blitz:true});
  if(was=='i12'){T.kapitel.forEach(c=>c.schritte.forEach((s,i)=>s.stufen?.forEach((_,j)=>{BLOCKSTAND.sterne[c.titel+i]=3;BLOCKSTAND.prog[c.titel+i+'.'+j]=('wenn ziel erreicht '+c.titel+j+i+' schritt links rechts ').repeat(5+j)})))}
  LERNSTAND.merke('start')}"""


def alle_module(b):
    print("\n--- alle Module, auch mit wenig Platz")
    s = b.new_page()
    s.goto(WEB + "informatik.html")
    pruef(
        "jedes ausgebaute Modul hat ein Lernpaket",
        s.evaluate("Object.keys(THEMEN).filter(m=>THEMEN[m].kapitel).sort()"),
        sorted(MODULE),
    )
    s.close()
    for was in MODULE:
        s = neu(b)
        paket, web = oeffne(s, was, "?platz=4096")
        n = web.locator(".themen li").count()
        web.evaluate(VOLL, was)
        if was == "i12":
            web.evaluate(
                "localStorage.setItem('ardubot12',JSON.stringify({feld:Array(14).fill(2),ohren:1,farbe:1,sterne:BLOCKSTAND.sterne,prog:BLOCKSTAND.prog}))"
            )
        s.wait_for_timeout(900)
        d = s.evaluate(DB)
        l = len(d.get("cmi.suspend_data", ""))
        ok = "gespeichert, " in paket.locator(".leiste p").inner_text()
        s.context.close()
        s = neu(b, d)
        paket, web = oeffne(s, was)
        gleich = web.evaluate(
            "was=>THEMEN[was].kapitel.every((c,j)=>LERNSTAND.liste(was+'.'+(j+1),2+c.schritte.reduce((n,s)=>n+(s.aufgaben?.length||1),0)).length==STUNDE.anzahl(c))",
            was,
        )
        merkt = web.evaluate("was=>THEMEN[was].extras?.merkt?.()??true", was)
        pruef(
            f"{was}: {n} Kacheln, {l} Zeichen, {d.get('cmi.core.score.raw')} Prozent",
            (n > 5, ok, 0 < l <= 4096, gleich, merkt),
            (True,) * 5,
        )
        s.context.close()


os.makedirs(AUS, exist_ok=True)
WEB = server()
B = "/tmp/w/lernplattform/"
shutil.rmtree(B, ignore_errors=True)
os.makedirs(B)
subprocess.run(
    [sys.executable, SEITE + "erzeuger/lernpakete.py", B + "zip"],
    env={**os.environ, "SEITE": WEB},
    check=True,
    stdout=subprocess.DEVNULL,
)
MODULE = {}
N = 16  # Kacheln in Modul 1.4
for z in sorted(os.listdir(B + "zip")):
    with zipfile.ZipFile(B + "zip/" + z) as p:
        t = p.read("index.html").decode()
        was = t.split('var WAS = "')[1].split('"')[0]
        p.extractall(B + was)
        MODULE[was] = z
    with open(B + was + ".html", "w", encoding="utf-8") as f:
        f.write(PLAYER.replace("PAKET", was + "/index.html"))
open(B + "leer.html", "w").write("<!DOCTYPE html><title>leer</title>")
PLATTFORM = server(B)

# Die fertigen Pakete im Ordner lernpakete/ passen zum Erzeuger, und die Anleitung nennt jedes davon
subprocess.run([sys.executable, SEITE + "erzeuger/lernpakete.py", B + "neu"], check=True, stdout=subprocess.DEVNULL)


def lies(d):
    """Inhalt aller Lernpakete in einem Ordner"""
    aus = {}
    for n in sorted(os.listdir(d)):
        if n.endswith(".zip"):
            with zipfile.ZipFile(d + n) as z:
                aus[n] = {x: z.read(x) for x in z.namelist()}
    return aus


pruef("Ordner lernpakete ist aktuell", lies(SEITE + "lernpakete/") == lies(B + "neu/"))
text = open(SEITE + "lernpakete/README.md", encoding="utf-8").read()
pruef("Anleitung nennt jedes Paket", [n for n in lies(B + "neu/") if text.count(f"lernpakete/{n})") != 1], [])

with sync_playwright() as p:
    b = p.chromium.launch(ignore_default_args=["--hide-scrollbars"])
    im_browser(b)
    im_kurs(b)
    sonderfaelle(b)
    alle_module(b)
    b.close()
print("\nFehler:", len(FEHLER), *FEHLER, sep="\n  " if FEHLER else " ")
sys.exit(bool(FEHLER))

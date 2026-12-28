# Lösungsvideos: jeder Jahrgang, jedes Fenster, jeder Knopf und jeder Link in sieben Bildschirmgrößen. YouTube wird dabei nicht wirklich geladen.
# Aufruf: loesungsvideos.py [pc gross quer hoch handy hquer klein]
import sys,re,json
from seite import *
from playwright.sync_api import sync_playwright
BASIS="file://"+SEITE+"pruefungen.html"
GR={"pc":(1366,768),"gross":(1920,1080),"quer":(1024,690),"hoch":(768,1024),"handy":(390,844),"hquer":(844,390),"klein":(320,640)}
VOLL=("pc","handy") # hier wird jedes Fenster geoeffnet, in den anderen Groessen nur in einigen Jahrgaengen
JAHRE=[str(j) for j in range(2026,2009,-1)]
WURZEL="https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/"
def isb(alt,f,j,t):
    "Links zu Aufgaben und Loesungen beim ISB"
    a=alt[f].get(j)
    if isinstance(a,str):return [WURZEL+a]
    if a:return [WURZEL+x for x in (a[:2] if t=="h" else a[2:])]
    return [WURZEL+f"{j}/{j}_{'mi' if f=='m1' else 'mii'}_{t}t{l}.pdf" for l in ("","_l")]
def kurze(V):
    "Nummern der kurzen Videos zu Teilaufgaben"
    e=V.get("einzeln") or {}
    return [n for x in ([e] if isinstance(e,str) else e.values()) for n in x.split()[::2]]
teile=lambda j:["A","B1","B2","B3","B4"] if int(j)>2022 else ["A1","A2","A3","B1","B2"]
gibt=lambda V,k:bool(V.get(k)) or any((n.split(".")[0]==k) if len(k)>1 else n[0]==k for n in kurze(V))
fehl=[]
def ok(b,*t):
    if not b:fehl.append(" ".join(map(str,t)))
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    zahl=dict(teile=0,knoepfe=0,lesen=0)
    for g,(w,h) in ([(x,GR[x]) for x in sys.argv[1:]] or GR.items()):
        c=b.new_context(viewport={"width":w,"height":h});p=c.new_page();err=[];ruf=[]
        p.on("pageerror",lambda e:err.append(str(e)))
        p.on("request",lambda r:ruf.append(r.url) if not r.url.startswith(("file:","data:","blob:")) else None)
        c.route(re.compile(r"^https?://"),lambda r:r.fulfill(status=200,content_type="text/html",body="<body style='background:#123;color:#fff'>Video</body>"))
        for f in ("m1","m2"):
            ruf.clear()
            p.goto("about:blank");p.goto(BASIS+"#"+f);p.wait_for_timeout(150);alt,VI,SE=p.evaluate("[ALTE_DATEIEN,VIDEOS,SERLO]")
            J=p.eval_on_selector_all(".p-jahre a","L=>L.map(a=>a.textContent)");ok(J==JAHRE,g,f,"Jahrgänge",J)
            for j in J:
                p.click(f".p-jahre a:text-is('{j}')")
                ok(p.evaluate("document.querySelector('.p-jahre [aria-current]').textContent")==j,g,f,j,"Reiter");ok(p.evaluate("location.hash")==f"#{f}/{j}",g,f,j,"Adresse")
                ueb=p.evaluate("document.documentElement.scrollWidth-innerWidth");ok(ueb<=0,g,f,j,"zu breit",ueb)
                info=p.evaluate("""()=>[...document.querySelectorAll('.p-termine section')].map(s=>({n:s.querySelector('h3').textContent,isb:[...s.querySelectorAll('.p-weg li:nth-child(-n+2) a')].map(a=>a.href),film:[...s.querySelectorAll('.p-filme a')].map(a=>[a.textContent,a.getAttribute('href'),a.className,a.getAttribute('aria-label')]),text:[...s.querySelectorAll('small a')].map(a=>a.href),klein:[...s.querySelectorAll('.p-filme a,.p-weg p a')].filter(a=>a.scrollWidth>a.clientWidth+1||a.getBoundingClientRect().height<44).length}))""")
                ok(len(info)==2,g,f,j,"Termine")
                for s,t in zip(info,"hn"):
                    ok(s["isb"]==isb(alt,f,j,t),g,f,j,t,s["isb"])
                    ok(s["klein"]==0,g,f,j,t,"Knopf zu klein oder abgeschnitten")
                    V=VI[f][j][t.upper()];sl=(SE[f].get(j) or [0]*4)[0 if t=="h" else 2:][:2];lies_=lambda k:bool(sl[k[0]=="B"]);da=[k for k in teile(j) if gibt(V,k)];soll=len([k for k in teile(j) if k in da or lies_(k)]) if da else len([k for k in "AB" if lies_(k)]);ok(len(s["film"])==soll,g,f,j,t,"Knöpfe",len(s["film"]),soll)
                    for txt,href,kl,al in s["film"]:
                        if kl=="p-text":ok(re.match(r"https://de\.serlo\.org/mathe/\d{4,6}/(nachtermin-)?teil-[ab]$",href) and ("nachtermin" in href)==(t=="n") and href[-1]==txt.replace("Teil\xa0","")[0].lower(),g,f,j,t,txt,href);zahl["lesen"]+=1
                        else:ok(href==f"#{f}/{j}-{t}-{txt.replace('Teil','').replace(chr(160),'').lower()}",g,f,j,t,txt,href)
            # Fenster: jede Aufgabe einmal öffnen
            for j in J if g in VOLL else ["2024","2018","2012","2010"]:
                p.click(f".p-jahre a:text-is('{j}')")
                for i in range(p.locator(".p-filme a:not(.p-text)").count()):
                    a=p.locator(".p-filme a:not(.p-text)").nth(i);ziel=a.get_attribute("href");a.click()
                    try:p.wait_for_function("z=>location.hash==z&&document.querySelector('.kino[open] h2')?.textContent",arg=ziel,timeout=3000)
                    except Exception as e:ok(False,g,ziel,"Fenster öffnet nicht");continue
                    ok(p.evaluate("document.querySelector('.kino').open"),g,ziel,"Fenster nicht offen");zahl["teile"]+=1
                    d=p.evaluate("""()=>{const k=document.querySelector('.kino');return {h:k.querySelector('h2').textContent,u:k.querySelector('.k-kopf p').textContent,ub:k.scrollWidth-k.clientWidth,wer:[...k.querySelectorAll('.k-wer button')].map(b=>b.textContent),teil:[...k.querySelectorAll('.k-einzeln button')].map(b=>b.textContent),ab:[...k.querySelectorAll('button,a')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent),tafel:(t=>t&&(t.scrollHeight-t.clientHeight))(k.querySelector('.k-tafel')),direkt:k.querySelector('.k-direkt').href,hoch:k.scrollHeight-k.clientHeight}}""")
                    if d["tafel"] is None:ok(p.locator(".kino iframe").count()==1,g,ziel,"kein Video")
                    else:ok(d["tafel"]<=0,g,ziel,"Tafel läuft über",d["tafel"]);ok(not any("youtube" in r for r in ruf),g,"YouTube vor dem Klick geladen",ruf[:3])
                    ok(d["ub"]<=0,g,ziel,"Fenster zu breit",d["ub"]);ok(not d["ab"],g,ziel,"abgeschnitten",d["ab"]);zahl["knoepfe"]+=len(d["wer"])+len(d["teil"])
                    if g=="pc" and d["hoch"]>0:ok(False,g,ziel,"Fenster muss gescrollt werden",d["hoch"])
                    teil=ziel.split("-")[-1].upper();hh=d["h"].replace(chr(160)," ");name="Teil A" if teil=="A" else f"Aufgabe {teil[0]} {teil[1]}";_,t_,_k=ziel.split("-") if ziel.count("-")==2 else (0,0,0);nurkurz=not VI[f][j][t_.upper()].get(teil) and teil not in kurze(VI[f][j][t_.upper()]);ok(hh.startswith(f"Aufgabe {teil[0]}") if nurkurz else hh==name,g,ziel,d["h"])
                    if g=="pc":
                        # jedes Video einmal anwählen, nach dem ersten Klick laufen alle sofort
                        if p.locator(".k-los").count():p.click(".k-los")
                        n=p.locator(".kino [data-n]").count()
                        for m in range(n):
                            p.locator(".kino [data-n]").nth(m).click();src=p.get_attribute(".kino iframe","src");dir_=p.get_attribute(".k-direkt","href")
                            ident=re.search(r"embed/([\w-]{11})\?",src);ok(ident and ident[1] in dir_,g,ziel,m,src,dir_)
                            st=re.search(r"start=(\d+)",src);tt=re.search(r"t=(\d+)s",dir_);ok((st and st[1])==(tt and tt[1]),g,ziel,m,"Startzeit",src)
                    p.keyboard.press("Escape");p.wait_for_timeout(20)
                    for _ in range(40):
                        if p.evaluate("location.hash")==f"#{f}/{j}":break
                        p.wait_for_timeout(20)
                    ok(not p.evaluate("document.querySelector('.kino').open"),g,ziel,"Fenster nicht zu");ok(p.evaluate("location.hash")==f"#{f}/{j}",g,ziel,"Adresse nach dem Schließen",p.evaluate("location.hash"))
        ok(not err,g,"Fehler",err[:3]);c.close();print(g,"fertig",len(fehl))
    if len(sys.argv)>1:print(len(fehl),fehl[:5]);b.close();sys.exit()
    # Zurück-Knopf, direkter Link, vor und zurück im Fenster, Kachel und zurück
    c=b.new_context(viewport={"width":1366,"height":768});p=c.new_page();c.route(re.compile(r"^https?://"),lambda r:r.fulfill(status=200,content_type="text/html",body="x"))
    p.goto(BASIS+"#m2");p.click(".p-jahre a:text-is('2023')");p.evaluate("document.querySelector('#echte').scrollIntoView()");y=p.evaluate("scrollY")
    p.locator(".p-filme a").nth(3).click();p.wait_for_timeout(100);ok(p.evaluate("location.hash")=="#m2/2023-h-b3","Link im Fenster");p.click(".k-weiter a:has-text('B 4')");p.wait_for_timeout(100);ok(p.evaluate("location.hash")=="#m2/2023-h-b4","weiter",p.evaluate("location.hash"));ok(p.locator(".k-weiter a").count()==1,"letzter Teil hat nur einen Pfeil")
    p.go_back();p.wait_for_timeout(150);ok(not p.evaluate("document.querySelector('.kino').open"),"Zurück schließt das Fenster");ok(p.evaluate("location.hash")=="#m2/2023","Zurück: Adresse",p.evaluate("location.hash"));ok(abs(p.evaluate("scrollY")-y)<3,"Seite springt",y,p.evaluate("scrollY"))
    p.goto("about:blank");p.goto(BASIS+"#m1/2024-N-B4");p.wait_for_timeout(200);ok(p.evaluate("document.querySelector('.kino').open"),"direkter Link");p.click(".k-zu");p.wait_for_timeout(100);ok(p.evaluate("location.hash")=="#m1/2024","direkter Link: Schließen",p.evaluate("location.hash"))
    p.goto("about:blank");p.goto(BASIS+"#m1/2026-h-a");p.wait_for_timeout(200);ok(not p.evaluate("!!document.querySelector('.kino')?.open"),"ohne Video kein Fenster");ok(p.evaluate("document.querySelector('.p-jahre [aria-current]').textContent")=="2026","Jahr")
    p.goto("about:blank");p.goto(BASIS+"#m2-1/2");p.wait_for_timeout(200);ok(p.evaluate("document.body.classList.contains('folien')"),"Kachel");p.evaluate("location.hash='#m2/2020-n-a2'");p.wait_for_timeout(200);ok(p.evaluate("document.querySelector('.kino').open"),"aus Kachel ins Fenster");p.keyboard.press("Escape");p.wait_for_timeout(150);print("nach Schließen:",p.evaluate("location.hash"),p.evaluate("document.body.classList.contains('folien')"))
    p.goto("about:blank");p.goto(BASIS+"#it");p.wait_for_timeout(200);ok(p.locator(".echte li").count()==5,"IT",p.locator(".echte li").count());ok(p.locator(".p-jahre").count()==0,"IT ohne Reiter");p.click("#pruefwahl a:nth-child(2)");p.wait_for_timeout(150);ok(p.locator(".p-jahre").count()==1,"Wechsel zu M II/III")
    p.click(".p-filme a:nth-child(2)");p.wait_for_timeout(100);p.evaluate("document.querySelector('.kino').dispatchEvent(new MouseEvent('click',{bubbles:true}))");p.wait_for_timeout(100);ok(not p.evaluate("document.querySelector('.kino').open"),"Klick neben das Fenster schließt")
    b.close()
print(zahl);print("FEHLER",len(fehl));print("\n".join(fehl[:40]))

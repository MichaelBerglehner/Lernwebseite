# Alle Lernspiele komplett durchspielen
from seite import *
import sys
from playwright.sync_api import sync_playwright
U=('file://'+SEITE+'spiele.html')
ok=bad=0
def pr(n,x,z=''):
    global ok,bad
    if x:ok+=1
    else:bad+=1;print('FEHLER',n,str(z)[:300])
G=[(1366,650,False),(1920,940,False),(1024,690,True),(820,1106,True),(390,664,True)]
nur=sys.argv[1].split(',') if len(sys.argv)>1 else ['duell','nuss','winkel','sterne','rover','binaer','tippen']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    for w,h,t in G:
        c=b.new_context(viewport=dict(width=w,height=h),has_touch=t,is_mobile=t,reduced_motion='reduce');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));gr=(w,h)
        def lage(wo,frei=0):
            x=g.evaluate('()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight,[...document.querySelectorAll(".rechts,.links,.spieler,.bildfeld")].filter(e=>e.scrollHeight-e.clientHeight>2||e.scrollWidth-e.clientWidth>2).map(e=>e.className+(e.scrollHeight-e.clientHeight)+"/"+(e.scrollWidth-e.clientWidth))]')
            pr('breit '+wo,x[0]<=0,(gr,x))
            if w>=900:pr('Höhe '+wo,x[1]<=0 and not x[2],(gr,x))
            elif w>600:pr('Höhe '+wo,x[1]<=frei,(gr,x))
        g.goto(U);g.wait_for_timeout(200);pr('8 Kacheln',len(g.query_selector_all('.themen a'))==8);pr('Bilder da',g.evaluate('()=>[...document.images].every(i=>i.naturalWidth>0)'))
        def auf(s):g.goto(U+'#'+s);g.reload();g.wait_for_timeout(150);lage(s+' Start')
        if 'duell' in nur:
            for st in '012':
                auf('duell');g.evaluate('()=>{const s=window.setTimeout;window.setTimeout=(f,t,...a)=>s(f,Math.min(t,40),...a)}');g.check(f'[name=stufe][value="{st}"]',force=True);g.click('.los')
                for r in range(40):
                    if g.query_selector('.stand-gross'):break
                    L=g.evaluate('()=>[...document.querySelectorAll("[data-p=\\"0\\"]")].map(x=>x.innerText.replace(/\\n.*/s,""))');pr('4 verschiedene',len(set(L))==4,(st,L,g.inner_text('.frage')))
                    if r==0:lage('duell')
                    f=g.inner_text('.frage');pr('Frage ok','undefined' not in f and 'NaN' not in f+' '.join(L),(f,L))
                    pr('passt in den Knopf',g.evaluate('()=>[...document.querySelectorAll("[data-p]")].every(b=>b.scrollWidth<=b.clientWidth+1)'),(gr,L))
                    # Spieler 1 raet falsch, dann trifft einer
                    for k in range(4):
                        e=g.query_selector(f'[data-p="{r%2}"][data-k="{k}"]')
                        if e.get_attribute('class') or e.is_disabled():continue
                        e.dispatch_event('pointerdown');
                        if 'ja' in (e.get_attribute('class') or ''):break
                        break
                    e=g.query_selector_all(f'[data-p="{1-r%2}"]')
                    for x in e:
                        if g.query_selector('.ja'):break
                        x.dispatch_event('pointerdown')
                    pr('Lösung gezeigt',g.query_selector('.ja') is not None);t0=g.inner_text('.frage')
                    g.wait_for_function('()=>!document.querySelector(".ja")||document.querySelector(".stand-gross")',timeout=6000)
                g.evaluate('()=>0')
            # allein: abwarten, bis das Eichhoernchen gewinnt
            auf('duell');g.check('[name=wer][value="1"]',force=True);g.check('[name=tempo][value="schnell"]',force=True);g.click('.los');lage('duell allein');g.evaluate('()=>{const s=window.setTimeout;window.setTimeout=(f,t,...a)=>s(f,Math.min(t,30),...a)}')
            g.evaluate("""()=>{const iv=setInterval(()=>{if(document.querySelector(".stand-gross"))return clearInterval(iv);if(/verrechnet/.test(document.querySelector(".p2 .ruf")?.textContent)&&!document.querySelector(".ja")){const r=document.querySelectorAll("[data-p]");for(const b of r)if(!document.querySelector(".nein"))b.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,cancelable:true}))}},60)}""");g.wait_for_selector('.stand-gross',timeout=90000);pr('Eichhörnchen gewinnt','schneller' in g.inner_text('h2'),g.inner_text('.rechts'));lage('duell Ende');g.click('.los');pr('Revanche',g.query_selector('.vier') is not None)
            if not t:
                g.keyboard.press('1');pr('Taste 1',g.query_selector('.ja') is not None or g.query_selector('.nein') is not None)
        if 'nuss' in nur:
            for st in range(6):
                auf('nuss') if st==0 else None
                if st:g.click('.aus')
                g.check(f'[name=stufe][value="{st}"]',force=True);g.click('.los')
                for r in range(8):
                    if r==0:lage(f'nuss {st}')
                    g.click('.hilfe') if r==1 else None;x=g.evaluate('()=>{const a=document.querySelector("input[type=range]");a.value=Math.random()*200;a.oninput();return a.value}')
                    g.click('.weiter');m=g.inner_text('.meldung');pr('Nuss Meldung',len(m)>5 and 'undefined' not in m and 'NaN' not in m,m);pr('Fund im Bild',g.evaluate('()=>{const f=document.querySelector(".fundwort").getBoundingClientRect(),w=document.querySelector(".wiese").getBoundingClientRect();return f.left>=w.left-1&&f.right<=w.right+1&&f.bottom<=w.bottom+1}'),(gr,st,r));lage(f'nuss {st} danach',40);g.click('.weiter')
                pr('Nuss Ende','von 24' in g.inner_text('.gross-text'))
            # genau treffen
            g.click('.aus');g.check('[name=stufe][value="0"]',force=True);g.click('.los')
            for r in range(8):
                g.evaluate('()=>{const z=+document.querySelector(".riesenzahl").textContent.replace(",","."),a=document.querySelector("input[type=range]");a.value=z/1000*200;a.oninput()}');g.click('.weiter');pr('genau',('Genau' in g.inner_text('.meldung')),g.inner_text('.meldung'));g.click('.weiter')
            pr('24 Nüsse','24 von 24' in g.inner_text('.gross-text'),g.inner_text('.gross-text'))
        if 'winkel' in nur:
            for st in range(3):
                auf('winkel');g.check(f'[name=stufe][value="{st}"]',force=True);g.click('.los')
                for r in range(8):
                    raten=g.inner_text('.nummer')=='Schätzen';lage(f'winkel {r}') if r<2 else None
                    if r<2:g.click('.hilfe');lage('winkel hilfe',30)
                    soll=g.evaluate('()=>{const m=document.querySelector(".oberkiefer").getAttribute("transform").match(/rotate\\(-?(\\d+)/);return +m[1]}') if raten else int(g.inner_text('.riesenzahl')[:-1])
                    g.evaluate(f'()=>{{const a=document.querySelector("input[type=range]");a.value={soll};a.oninput()}}');g.click('.weiter');pr('Winkel genau','Volltreffer' in g.inner_text('.meldung'),g.inner_text('.meldung'));lage('winkel danach',30);g.click('.weiter')
                pr('Winkel Ende','24 von 24' in g.inner_text('.gross-text'),g.inner_text('.gross-text'));
            if not t:
                auf('winkel');g.click('.los');g.click('.weiter');g.click('.weiter');B=g.evaluate('()=>{const s=document.querySelector(".kroko"),m=s.getScreenCTM(),q=(x,y)=>{const p=new DOMPoint(x,y).matrixTransform(m);return [p.x,p.y]};return [q(560,250),q(300,40)]}')
                g.mouse.move(*B[0]);g.mouse.down();g.mouse.move(*B[1],steps=5);g.mouse.up();pr('Ziehen',g.input_value('input[type=range]')=='90',g.input_value('input[type=range]'))
        if 'sterne' in nur:
            for a in('gerade','parabel'):
                auf('sterne');g.check(f'[name=art][value="{a}"]',force=True);g.click('.los')
                for r in range(6):
                    P=g.evaluate('()=>[...document.querySelectorAll(".st")].map(e=>{const m=e.getAttribute("transform").match(/([\\d.-]+) ([\\d.-]+)/);return [m[1]/40-6.5,5.5-m[2]/40]})');P=[(round(x,3),round(y,3)) for x,y in P];lage(f'sterne {a}',20) if r==0 else None
                    # loesen: alle Einstellungen durchprobieren
                    if a=='gerade':S=[dict(m=m/2,t=u) for m in range(-6,7) for u in range(-5,6) if all(abs(m/2*x+u-y)<1e-6 for x,y in P)]
                    else:S=[dict(a=m/2,u=u,v=v) for m in range(-4,5) for u in range(-5,6) for v in range(-5,6) if m and all(abs(m/2*(x-u)**2+v-y)<1e-6 for x,y in P)]
                    pr('eindeutig lösbar',len(S)==1,(a,P,S))
                    if r==0:   # erst daneben starten
                        g.click('.weiter');g.wait_for_function('()=>!document.querySelector(".weiter").disabled');pr('daneben','falsch' in g.get_attribute('.meldung','class'),g.inner_text('.meldung'));g.click('.hilfe');lage('sterne Hilfe',30)
                    for k,v in S[0].items():
                        for _ in range(30):
                            x=float(g.inner_text(f'[data-w="{k}"]').replace('−','-').replace(',','.'))
                            if abs(x-v)<1e-9:break
                            g.query_selector_all(f'[data-k="{k}"]')[1 if v>x else 0].click()
                    g.click('.weiter');g.wait_for_function('()=>!document.querySelector(".weiter").disabled');pr('gefangen','Alle Sterne' in g.inner_text('.meldung'),(a,P,S,g.inner_text('.gleichung'),g.inner_text('.meldung')));lage('sterne danach',30);g.click('.weiter')
                pr('Sterne Ende','16 von 18' in g.inner_text('.gross-text'),g.inner_text('.gross-text'))
        if 'rover' in nur:
            auf('rover');g.click('[data-l="0"]')
            v,li,r_=['vor'],['links'],['rechts'];m=lambda z,*i:('mal',z,i);f=lambda *i:('frei',0,i)
            X=['v']*0
            L=[['vor']*3,['vor']*3+['links']+['vor']*2,['vor']*3+['links']+['vor']*2+['rechts']+['vor']*2,[m(7,'vor')],[m(3,'vor','rechts','vor','links')],[m(4,m(4,'vor'),'links')],[m(5,'vor'),'links','vor','vor','links',m(4,'vor')],[f('vor')],[f('vor'),'links',f('vor'),'links',f('vor')],[m(3,f('vor'),'links')]]
            def leg(P,weg=()):
                for x in P:
                    if isinstance(x,str):g.click(f'.bs[data-n="{x}"]');continue
                    g.click(f'.bs[data-n="{x[0]}"]')
                    leg(x[2])
                    if x[0]=='mal':
                        # Zahl der zuletzt gefuellten Wiederholung einstellen: die, in der die aktive Stelle liegt
                        while int(g.evaluate('()=>parseInt(document.querySelector(".hier").closest(".b-mal").querySelector("b").textContent)'))<x[1]:g.evaluate('()=>document.querySelector(".hier").closest(".b-mal").querySelectorAll(".kl")[1].click()')
                    # eine Ebene hinaus
                    g.evaluate('()=>{const li=document.querySelector(".hier").closest(".bs");[...li.parentElement.children].at(-1).querySelector("button").click()}')
            for i,P in enumerate(L):
                pr('Auftrag',f'Auftrag {i+1} von 10' in g.inner_text('.stand'),g.inner_text('.stand'));lage(f'rover {i+1}',400)
                if i==0:   # falsches Programm: zu weit
                    leg(['vor','vor','vor']);g.click('.bs[data-n="vor"]');pr('zu viele','brauchst du nicht' in g.inner_text('.meldung'),g.inner_text('.meldung'));g.click('.leeren')
                if i==1:
                    leg(['links','vor','vor','vor']);g.click('.weiter');g.wait_for_selector('.meldung.falsch',timeout=20000);pr('Rums','Rums' in g.inner_text('.meldung') and 'Rand' in g.inner_text('.meldung'),g.inner_text('.meldung'));pr('Fehler markiert',g.query_selector('.programm .fehler') is not None);g.click('.leeren')
                if i==3:
                    g.click('.bs[data-n="mal"]');g.click('.weiter');pr('leer','leer' in g.inner_text('.meldung'),g.inner_text('.meldung'));g.click('.leeren')
                leg(P);lage(f'rover {i+1} gelegt',900);g.click('.weiter');g.wait_for_function('()=>document.querySelector(".meldung.gut,.meldung.falsch")',timeout=60000);pr('gelöst','Alle Kristalle' in g.inner_text('.meldung'),(i+1,g.inner_text('.meldung'),g.inner_text('.programm')));g.evaluate('()=>document.querySelector("details").open=true');pr('Python','()' in g.inner_text('pre'));g.click('.weiter')
            pr('Übersicht, 10 fertig',len(g.query_selector_all('.levelwahl .fertig'))==10)
        if 'binaer' in nur:
            for st in range(4):
                auf('binaer');g.check(f'[name=stufe][value="{st}"]',force=True);g.click('.los')
                for r in range(10):
                    lage(f'binaer {st} {r}',10) if r<2 else None
                    if r%2==0:
                        x=int(g.inner_text('.riesenzahl'))
                        if r==2:g.click('.weiter');pr('falsch','fehlen' in g.inner_text('.meldung'),g.inner_text('.meldung'))
                        for e in g.query_selector_all('[data-w]'):
                            if x&int(e.get_attribute('data-w')):e.click()
                        g.click('.weiter')
                    else:
                        x=g.evaluate('()=>[...document.querySelectorAll("[data-w][aria-pressed=true]")].reduce((s,e)=>s+ +e.dataset.w,0)')
                        if r==3:g.fill('form input','999');g.click('form button');pr('falsch','Tipp' in g.inner_text('.meldung'),g.inner_text('.meldung'))
                        if t:
                            g.evaluate('()=>{document.querySelector("form input").value=""}')
                            for z in str(x):g.tap(f'.tasten [data-t="{z}"]')
                        else:g.fill('form input',str(x))
                        g.click('form button')
                    pr('richtig',g.query_selector('.meldung.gut') is not None,g.inner_text('.meldung'));g.click('.weiter')
                pr('Binär Ende','8 von 10' in g.inner_text('.gross-text'),g.inner_text('.gross-text'));lage('binaer Ende')
        if 'tippen' in nur:
            for l in range(12):
                auf('tippen');g.click(f'[data-l="{l}"]');lage(f'tippen {l}') if l in(0,9) else None
                n=0
                while g.query_selector('.jetzt') and n<200:
                    ch=g.evaluate('()=>document.querySelector(".jetzt").textContent').replace('\xa0',' ')
                    pr('Taste leuchtet',g.evaluate('()=>document.querySelectorAll(".tastatur [data-c].an").length')==1,ch)
                    if n in(1,5) and l==0:g.evaluate('()=>dispatchEvent(new KeyboardEvent("keydown",{key:"7",bubbles:true,cancelable:true}))')
                    g.evaluate('c=>dispatchEvent(new KeyboardEvent("keydown",{key:c,bubbles:true,cancelable:true}))',ch);n+=1
                pr('Tippen Ende','Anschläge pro Minute' in g.inner_text('.gross-text'),g.inner_text('.rechts'));lage('tippen Ende')
                if l==0:pr('schwere Tasten',g.query_selector('.schwer') is not None);g.wait_for_timeout(950);g.click('.schwer');pr('Drill',g.query_selector('.jetzt') is not None)
        pr('keine Fehler',not er,er);c.close();print(gr,ok,bad)
    b.close()
print(ok,'ok,',bad,'falsch')

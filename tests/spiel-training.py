# 10-Minuten-Training: ganze Runden durchspielen (alles richtig, alles falsch, gemischt, Zeit abgelaufen)
from seite import *
from playwright.sync_api import sync_playwright
U=('file://'+SEITE+'spiele.html'+'#training')
ok=bad=0
def pr(n,x,z=''):
    global ok,bad
    if x:ok+=1
    else:bad+=1;print('FEHLER',n,z)
MIT='()=>{const n=ZUFALL.neu,r=ZUFALL.runde;window.Q=[];ZUFALL.neu=(...a)=>{const q=n(...a);Q.push(q);return q};ZUFALL.runde=(...a)=>{const L=r(...a);window.Q=[...L];return L}}'
def ein(a):   # Loesung als Eingabe
    if isinstance(a,(int,float)):return (f'{a:.6f}'.rstrip('0').rstrip('.') if isinstance(a,float) else str(a)).replace('.',',')
    a=a.replace('!','');return a[5:] if a.startswith('term:') else a
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    for touch,gr in ((False,(1366,650)),(True,(1024,690)),(True,(390,664))):
        c=b.new_context(viewport=dict(width=gr[0],height=gr[1]),has_touch=touch,is_mobile=touch);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto(U);g.wait_for_timeout(200);g.evaluate(MIT)
        def loese(i,richtig=True,tast=False):
            q=g.evaluate(f'()=>{{const q=Q[{i}];return {{a:q.a,w:q.w||null,id:q.id}}}}')
            if q['w']:
                g.click(f'[data-w="{q["a"] if richtig else (q["a"]+1)%len(q["w"])}"]')
                if not richtig:g.click('[data-w]:not([disabled]):not(.nein)'+f':not([data-w="{q["a"]}"])')
                return q
            T=ein(q['a']).split(';') if richtig else ['98765','4'][:len(ein(q['a']).split(';'))]
            for r in range(1 if richtig else 2):
                E=g.query_selector_all('form input')
                for j,t in enumerate(T):
                    if tast and richtig:
                        E[j].tap()
                        for ch in t.replace('-','−').replace(' ',''):
                            k=g.query_selector(f'.tasten [data-t="{ch}"]')
                            if not k:pr('Taste fehlt',False,ch+' '+t);break
                            k.tap()
                    else:E[j].fill(t)
                g.keyboard.press('Enter') if not tast else g.tap('form button')
                if g.query_selector('.weiter:not([hidden])'):break
            return q
        rolle=lambda:g.evaluate('()=>{const r=document.querySelector(".rechts");return [r.scrollHeight-r.clientHeight,document.documentElement.scrollWidth-innerWidth]}')
        for k in ('5','6','7','8-i','8-ii','9-i','9-ii','10-i','10-ii'):
            g.click(f'[data-k="{k}"]');zu=0
            for i in range(10):
                r=rolle();zu=max(zu,r[0]);pr('quer rollen',r[1]<=0,(gr,k,i,r))
                pr('Zähler',g.inner_text('.nummer b')==f'Aufgabe {i+1} von 10',g.inner_text('.nummer b'))
                loese(i,True,touch and k in('5','8-i','10-i'));m=g.inner_text('.meldung')
                pr('richtig',any(x in m for x in('Richtig','Stimmt','Genau','Sehr gut')),(k,g.evaluate(f'()=>JSON.stringify(Q[{i}])'),m))
                pr('Stufe',g.evaluate('()=>document.querySelector(".brett").style.getPropertyValue("--n")')==str(i+1))
                g.click('.weiter')
            pr('Schluss','Geschafft' in g.inner_text('h2') and '10 von 10' in g.inner_text('.gross-text'),g.inner_text('.rechts')[:120])
            if gr[0]>=900:pr('Rollen im Brett',zu<=1,(gr,k,zu))
            g.click('[data-a]')
        # alles falsch: 20 Aufgaben, Liste der Themen, wieder dran
        g.click('[data-k="7"]')
        for i in range(20):
            loese(i,False);m=g.inner_text('.meldung');pr('Lösung gezeigt','Lösung' in m,m)
            pr('Hinweis nochmal',('noch einmal' in m)==(i<10),(i,m));r=rolle();pr('Rollen Lösung',gr[0]<900 or r[0]<=1,(gr,i,r));g.click('.weiter')
        t=g.inner_text('.rechts');pr('0 von 10','0 von 10' in t,t[:200]);pr('6 Links',len(g.query_selector_all('.ziele a'))==6)
        alt=g.evaluate('()=>[...new Set(Q.map(q=>q.id))]');g.click('.weiter');neu=g.evaluate('()=>Q.map(q=>q.id)');pr('kommt wieder',len(set(alt)&set(neu))>=4,(alt,neu))
        # Tipp, leer, Loesung zeigen
        while g.query_selector('[data-w]'):loese(int(g.inner_text('.nummer b').split()[1])-1);g.click('.weiter')
        n=int(g.inner_text('.nummer b').split()[1])-1
        g.click('form button');pr('leer','zuerst' in g.inner_text('.meldung') or 'beide' in g.inner_text('.meldung'),g.inner_text('.meldung'))
        g.click('.hilfe');pr('Tipp','Tipp' in g.inner_text('.meldung'));loese(n);pr('nach Tipp richtig',bool(g.query_selector('.meldung.gut')))
        g.click('.weiter');g.click('.hilfe');g.click('.hilfe');pr('Lösung zeigen','Lösung' in g.inner_text('.meldung'));g.click('.weiter')
        # Zeit abgelaufen
        g.evaluate('()=>{const n=Date.now;Date.now=()=>n()+11*6e4}');i=int(g.inner_text('.nummer b').split()[1])-1;loese(i);g.click('.weiter');pr('Zeit um','Minuten sind um' in g.inner_text('h2'),g.inner_text('h2'));g.click('.weiter');pr('weiter geht es','Aufgabe' in g.inner_text('.nummer b'))
        g.goto(U.split('#')[0]);g.wait_for_timeout(150);pr('Übersicht',len(g.query_selector_all('.themen a'))>=1)
        pr('keine Fehler',not er,er);c.close()
    b.close()
print(ok,'ok,',bad,'falsch')

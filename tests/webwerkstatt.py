# Spielt alle Aufträge der Webwerkstatt (Modul 2.8.4) mit den Lösungen aus loesungen-2-8-4.json durch. Dauert etwa fünf Minuten.
# Aufruf: python3 tests/webwerkstatt.py [Kapitel ...]
# In den Lösungen steht zu jedem Auftrag, was nacheinander zu tun ist: [Datei, alter Text, neuer Text], ["=Datei", ganzer Text],
# ["+Datei", Text zum Anhängen] oder ["tat", "lupe:img"]. Alle Taten stehen unten in mach().
from seite import *
import json,sys,re
from playwright.sync_api import sync_playwright
U=server()+'informatik.html';L=json.load(open(SEITE+'tests/loesungen-2-8-4.json'));NUR=set(sys.argv[1:]);ok=0;schlecht=[];zeit=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);c=b.new_context(viewport={'width':1366,'height':650},accept_downloads=True);s=c.new_page()
    s.on('pageerror',lambda e:(schlecht.append('JS'),print('   JS',e)))
    def rahmen():
        s.wait_for_timeout(120)
        for f in s.frames:
            if f!=s.main_frame:
                try:
                    if f.frame_element().evaluate("e=>e.classList.contains('da')"):return f
                except Exception:pass
    def menue(a,x):s.click(f'[data-k={a}]');s.click(f'[data-k={x}]');s.wait_for_timeout(150)
    text=lambda f:s.evaluate("f=>WEB.innen().P.find(d=>d.n==f)?.t",f)
    def setze(f,t):
        if text(f) is None:   # neue Datei wie ein Schüler über das Menü anlegen
            menue('m-datei','d-css' if f.endswith('.css') else 'd-seite');s.fill('.ws-dialog input[type=text]',f)
            if f.endswith('.html'):s.check('.ws-dialog input[value=leer]')
            s.click('.ws-dialog button:has-text("Anlegen")');s.wait_for_timeout(200);assert text(f) is not None,f
        if t!='':s.evaluate("([f,t])=>WEB.setze(f,t)",[f,t])
    def beispiel(n,f):
        D=s.evaluate("n=>WEBVORLAGEN[n]",n)
        for d,t in D.items():
            if f not in('*',d):continue
            if t[0]=='@':
                if s.evaluate("d=>WEB.innen().P.some(x=>x.n==d)",d):continue
                s.click('[data-k=neu-bild]');s.wait_for_timeout(200);s.click(f'.wb-sammlung button:has(img[src="{t[1:]}"])');s.click('.ws-dialog button:has-text("Hinzufügen")');s.wait_for_timeout(300)
            else:setze(d,t);s.wait_for_timeout(60)
    def mach(o):
        a=o[0]
        if a=='warte':s.wait_for_timeout(1300);return
        if a in('beispiel','ziel'):return beispiel('beispiel%d'%o[1] if a=='beispiel' else o[1],o[2])
        if a!='tat':
            if a[0]=='=':return setze(a[1:],o[1])
            if a[0]=='+':return setze(a[1:],text(a[1:])+o[1])
            t=text(a);assert t is not None and o[1] in t,('nicht gefunden',a,o[1]);setze(a,t.replace(o[1],o[2],1));return
        x,_,z=o[1].partition(':')
        if x=='speichern':
            s.wait_for_timeout(1000);s.keyboard.press('Control+s');s.wait_for_timeout(120)
            with s.expect_download():s.click('.ws-dialog button:has-text("Speichern")')
        elif x=='oeffnen':
            menue('m-datei','d-ersatz')
            if s.is_visible('.ws-dialog button:has-text("Trotzdem")'):s.click('.ws-dialog button:has-text("Trotzdem")')
            s.wait_for_timeout(700)
        elif x=='lupe':s.click('[data-k=lupe]');rahmen().click(z);s.click('[data-k=lupe]')
        elif x=='geraet':
            if s.get_attribute(f'[data-k=g-{z}]','aria-pressed')=='true':s.click(f'[data-k=g-{z}]')
            s.click(f'[data-k=g-{z}]');s.wait_for_timeout(120)
        elif x=='klick':s.wait_for_timeout(500);rahmen().click(z);s.wait_for_timeout(700)
        elif x=='spiel':s.wait_for_timeout(700);rahmen().evaluate("z=>{const e=document.querySelector(z);e.muted=true;return e.play().then(()=>1).catch(e=>String(e))}",z)
        elif x=='vorlesen':
            s.click('[data-k=vorlesen]');s.wait_for_timeout(150);t=s.inner_text('.br-vorlesen');assert len(t)>150;s.click('[data-k=vorlesen]')
        elif x=='aufraeumen':menue('m-bearbeiten','b-ordnen')
        elif x=='absenden':
            if z:s.click(f'[data-k="f-{z}"]')
            s.wait_for_timeout(600);f=rahmen()
            f.evaluate("()=>document.querySelectorAll('[required]').forEach(e=>e.value=e.type=='email'?'mia@example.org':'Mia')");f.click('form button');s.wait_for_timeout(200);assert 'an den Server geschickt' in s.inner_text('.br-info');s.click('.br-info .zu')
        elif x=='testen':menue('m-testen','t-test');s.wait_for_selector('.wb-test');s.keyboard.press('Escape')
        else:raise Exception(x)
    s.goto(U);s.wait_for_timeout(300)
    for ort,loes in L.items():
        k,titel=ort.split(': ',1);k=int(k)
        if NUR and str(k) not in NUR:continue
        i=s.evaluate("([k,t])=>THEMEN.i284.kapitel[k-1].schritte.findIndex(s=>s.titel==t)",[k,titel]);assert i>=0,ort
        s.goto('about:blank');s.goto(U+f'#9-i-i284-{k}/{i+1}');s.wait_for_timeout(350);titel=s.inner_text('.folie:not([hidden]) h2')
        s.click('.folie:not([hidden]) .auf');s.wait_for_selector('.ws-web');s.wait_for_timeout(900)
        A=s.evaluate("WERKSTATT.p().auftraege");eigen=s.evaluate("WERKSTATT.p().datei=='meine-seite'");print(f'{ort} {titel}: {len(A)}')
        for n,(a,l) in enumerate(zip(A,loes)):
            if eigen and n==1:   # Ist im Beispiel aus dem Kapitel davor noch nichts vorweg erfuellt?
                for a2 in A[1:]:
                    if a2.get('p') and s.evaluate("async a=>(await WEB.wasFehlt(a,{taten:[]})).every(x=>x[1])",a2):print('   ## im alten Stand schon erfüllt:',a2['k'])
            st=lambda:s.evaluate("n=>!!WERKSTATT.p().stand.ok[n]",n)
            for w in [s.inner_text('.ws-auftrag .at')]:
                if re.search(r'undefined|null|NaN|\\"',w):print('   ## Text',w)
            if a.get('p'):
                s.wait_for_timeout(250)
                if st():
                    if not eigen and not any(o[0]=='ziel' for o in (loes[n-1] or [])):schlecht.append((ort,n));print('   ## schon am Anfang gelöst:',a['k'])
                else:
                    s.click('.wf');s.wait_for_timeout(450)
                    if not st():
                        W=s.eval_on_selector_all('.tippwolke.fehlt li','L=>L.map(x=>[x.className,x.textContent])')
                        if not any(w[0]=='nein' for w in W) or any(not w[1] or re.search('undefined|null|NaN',w[1]) for w in W):print('   ## Was fehlt?',a['k'],W)
                        s.click('.wf');s.wait_for_timeout(200)
                    try:
                        for o in l or []:mach(o);s.wait_for_timeout(60)
                    except Exception as e:schlecht.append((ort,n));print('   ## Lösung klappt nicht:',a['k'],str(e)[:300])
                    for _ in range(24):
                        if st():break
                        s.wait_for_timeout(250)
                    if st():ok+=1
                    else:
                        schlecht.append((ort,n));print('   ## nicht gelöst:',a['k']);
                        if s.is_visible('.wf'):s.click('.wf');s.wait_for_timeout(600);print('     ',s.eval_on_selector_all('.tippwolke li','L=>L.map(x=>x.className+": "+x.textContent)'),'| Prüfer:',s.inner_text('.ed-pruefer')[:200])
            else:ok+=1
            if n<len(A)-1:s.click('.ws-auftrag .we');s.wait_for_timeout(200)
        F=s.evaluate("WEB.innen().P.filter(d=>d.t!=null).flatMap(d=>WEBCODE.pruefe(d,WEB.innen().P).map(f=>d.n+' '+f.l+': '+f.t.replace(/<[^>]*>/g,'')))")
        if F:print('   Prüfer am Ende:',F)
        z=s.evaluate("""()=>{const z=WERKSTATT.p().ziel;if(!z)return null;const V=WEBVORLAGEN[z],P=WEB.innen().P,g=t=>t.replace(/\\s+/g,' ').replace(/> </g,'><').trim(),o=[];for(const d in V)if(V[d][0]!='@'){const a=P.find(x=>x.n==d)?.t;if(a==null)o.push(d+' fehlt');else if(g(a)!=g(V[d])){const x=g(a),y=g(V[d]);let i=0;while(x[i]==y[i])i++;o.push(d+': …'+x.slice(Math.max(0,i-20),i+60)+' ≠ …'+y.slice(Math.max(0,i-20),i+60))}}return o}""")
        if z:print('   anders als das Ziel:',z)
        s.screenshot(path=f'/tmp/w/t284-{k}-{i}.png')
        s.click('.ws-weg');s.wait_for_timeout(200);v=s.evaluate("[...document.querySelectorAll('.folie:not([hidden]) .auftraege li')].map(l=>l.classList.contains('ok'))")
        if not all(v[:len(A)-(0 if A[-1].get('p') else 1)]):print('   Haken auf der Seite:',v)
    print('gelöst',ok,'schlecht',schlecht);b.close()

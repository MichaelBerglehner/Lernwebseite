# Prüft die Seitenansicht: passt jede Seite auf den Bildschirm? (ohne und mit geöffneter Lösung)
# Die Bildlaufleisten sind an wie in Windows, denn auch sie brauchen Platz.
from seite import *
import sys,json,os
from playwright.sync_api import sync_playwright
U=('file://'+SEITE)
G=[(1366,620),(1280,585),(1024,690),(1180,740),(1920,940),(820,1106),(390,664)]
if len(sys.argv)>1:G=[tuple(map(int,a.split('x'))) for a in sys.argv[1:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'],ignore_default_args=['--hide-scrollbars'])
    for w,h in G:
        g=b.new_page(viewport={'width':w,'height':h});g.route('https://**',lambda r:r.abort());g.add_init_script('window.NUR='+json.dumps(os.environ.get('NUR','')));E=[];g.on('pageerror',lambda e:E.append(str(e)));res=[];zahl=0
        for f in('informatik','mathe'):
            g.goto(U+f+'.html');g.wait_for_timeout(250)
            r=g.evaluate('''async()=>{const w=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r))),aus=[],ohne=[],fertig=new Set;let n=0;await document.fonts.ready;
             const gross=innerWidth>=900&&innerHeight>=520;
             const schau=(art)=>{const f=document.querySelector('.folie:not([hidden])'),a=f.querySelector('.feld'),s=f.querySelector('.seite'),z=+a.firstElementChild.style.zoom||1,zs=+s.firstElementChild.style.zoom||1,h2=f.querySelector('h2'),max=Math.min(1.45,Math.max(1,Math.min(innerWidth/1366,innerHeight/680)));const m=[];
               if(document.documentElement.scrollWidth>innerWidth)m.push('breit');
               if(gross){if(document.documentElement.scrollHeight>innerHeight)m.push('Seite rollt');if(a.scrollHeight>a.clientHeight)m.push('Feld '+a.scrollHeight+'/'+a.clientHeight);const tippt=f.matches('.f-tippen'),sd=f.querySelector('.tb-schild');/* dort liegt die Hilfe ueber der Seite */if(sd&&(sd.scrollHeight>sd.clientHeight+1||sd.scrollWidth>sd.clientWidth+1))m.push('Schild '+sd.scrollWidth+'x'+sd.scrollHeight+' statt '+sd.clientWidth+'x'+sd.clientHeight);if(!tippt&&s.scrollHeight>s.clientHeight)m.push('Leiste '+s.scrollHeight+'/'+s.clientHeight);if(!tippt&&z/max<.89)m.push('klein '+(z/max).toFixed(2));if(!tippt&&zs/max<.89)m.push('Leiste klein '+(zs/max).toFixed(2))}
               else{const y=document.documentElement.scrollHeight;if(y>innerHeight*1.02)m.push('lang '+(y/innerHeight).toFixed(2))}
               if(m.length)aus.push([location.hash+art,m.join(', ')])};
             for(const k in KLASSEN)for(const x of KLASSEN[k]){const i=Array.isArray(x)?x[0]:x;if(fertig.has(i)||THEMEN[i].zu||window.NUR&&i!=window.NUR)continue;fertig.add(i);
              for(const c of (THEMEN[i].kapitel?.flatMap((k,j)=>(k.stunden||[0]).map((_,s)=>j+1+(s?'-'+(s+1):'')))||[0])){location.hash=k+'-'+i+(c?'-'+c:'');await w();await w();
               const N=document.querySelectorAll('.folie').length;
               for(let j=0;j<N;j++){n++;for(let i=0;i<200&&document.querySelector('.folie:not([hidden]) .pyw-warten');i++)await new Promise(r=>setTimeout(r,25));/* Python-Werkstatt lädt */await Promise.all([...document.querySelectorAll('.folie:not([hidden]) img')].map(i=>i.decode().catch(()=>0)));schau('');
                 const d=[...document.querySelectorAll('.folie:not([hidden]) details')];if(d.length){d.forEach(e=>e.open=true);await w();await w();schau(' offen');d.forEach(e=>e.open=false);await w()}
                 const hk=document.querySelector('.folie:not([hidden]) .hilfe');if(hk){let q=0;const name=hk.textContent;while(q++<6){hk.click();await w();if(hk.textContent==name)break;const tf=document.querySelector('.folie:not([hidden]) .tippfeld');if(!tf.textContent.trim()||/undefined|null|NaN/.test(tf.textContent))aus.push([location.hash,'Tipp leer']);schau(' Tipp '+q)}if(q>6)aus.push([location.hash,'Hilfe schließt nicht'])}else ohne.push(location.hash);const v=document.querySelector('.vor');if(j<N-1){if(v.disabled){const I=document.querySelector('.folie:not([hidden]) .q input');const A=THEMEN[i].kapitel[c-1].schritte.find(s=>s.art=='schloesser').aufgaben[+(location.hash.split('.')[1]||1)-1];if(Array.isArray(A[1])){const r=A[1].find(x=>x[0]=='*').slice(1);[...document.querySelectorAll('.folie:not([hidden]) button')].find(b=>b.textContent.trim()==r).click()}else{I.value=A[1].split('~')[0];I.form.requestSubmit()}}v.click();await w()}}}}
             return [n,aus,ohne]}''');zahl+=r[0];res+=r[1];ohne=r[2] if f=='informatik' else ohne;om=r[2]
        print(f'{w}x{h}: {zahl} Seiten, Fehler {E}, Hinweise {len(res)}, ohne Hilfe {len(ohne)+len(om)}')
        print('  ohne Hilfe:',[x for x in ohne+om if '/' in x and 'ende' not in x and 'start' not in x][:40])
        for r in res[:int(os.environ.get('MAX','70'))]:print('  ',*r)
        g.close()

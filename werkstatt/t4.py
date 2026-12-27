# Prüft alle Aufgaben beider Fächer in der Seitenansicht: leere und falsche Antworten, richtige Lösung, Pfeile, Schlösser, Berg
from playwright.sync_api import sync_playwright
U='file:///home/claude/lernwebseite/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required'])
    for f in('mathe','informatik'):
        g=b.new_page(viewport={'width':1366,'height':650});g.route('https://**',lambda r:r.abort());er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+f+'.html');g.wait_for_timeout(200)
        r=g.evaluate('''async()=>{const w=()=>new Promise(r=>setTimeout(r,2)),bad=[],erledigt=new Set;let n=0,seiten=0,kacheln=0;const da=()=>document.querySelector('.folie:not([hidden])'),vor=()=>document.querySelector('.vor');
        const L=/\\[\\[(.*?)\\]\\]/g;
        for(const k in KLASSEN)for(const x of KLASSEN[k]){const i=Array.isArray(x)?x[0]:x;for(const c of (THEMEN[i].kapitel?.map((_,j)=>j+1)||[0])){
          const T=c?THEMEN[i].kapitel[c-1]:THEMEN[i],ort=k+'-'+i+(c?'-'+c:'');location.hash=ort;await w();await w();kacheln++;
          const F=document.querySelectorAll('.folie').length;if(!F){bad.push([ort,'keine Seiten']);continue}
          for(let j=0;j<F;j++){seiten++;const e=da(),h=location.hash.split('/')[1]||'start',art=[...e.classList].find(z=>/^f-/.test(z)).slice(2),m=[ort,h];
            if(document.querySelectorAll('.folie:not([hidden])').length!=1)bad.push([...m,'nicht genau eine Seite']);
            const s=T.schritte?.[parseInt(h)-1],A=s?.aufgaben?s.aufgaben[+(h.split('.')[1]||1)-1]:!T.schritte&&T.aufgaben&&+h?T.aufgaben[h-1]:null,out=()=>e.querySelector('.antwort').className,offen=()=>!vor().classList.contains('bereit');
            
            if(A){n++;const a=A[1];if(s?.art=='schloesser'&&!vor().disabled&&!erledigt.has(i+c))bad.push([...m,'Schloss offen']);
              if(Array.isArray(a)){if(a.filter(z=>z[0]=='*').length!=1)bad.push([...m,'Stern']);e.querySelector('.wahl button:not([data-r])').click();if(!/falsch/.test(out()))bad.push([...m,'falsch ok']);e.querySelector('[data-r]').click();if(!/gut/.test(out()))bad.push([...m,'r'])}
              else for(const v of a.split('~')){const I=e.querySelector('.q input'),B=e.querySelector('.q form button');I.value='99999';B.click();if(!/falsch/.test(out()))bad.push([...m,'falsch ok']);I.value=v;B.click();if(!/gut/.test(out()))bad.push([...m,v])}
              if(offen())bad.push([...m,'Pfeil nicht bereit'])}
            const lo=e.querySelector('.lo');if(lo){n++;const pr=e.querySelector('.pr');if(!offen()&&!erledigt.has(i+c))bad.push([...m,'schon bereit']);pr.click();if(!/falsch/.test(out()))bad.push([...m,'leer ok']);lo.click();if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Lösung zeigen zählt']);pr.click();if(!/gut/.test(out())||offen())bad.push([...m,'Lösung falsch'])}
            if(art=='finde'){n++;e.querySelectorAll('.profil button').forEach(b=>b.click());if(offen())bad.push([...m,'finde'])}
            if(art=='memo'){n++;const B=[...e.querySelectorAll('.memo button')];B[0].click();B.find(z=>z.className!=B[0].className&&z.dataset.i!=B[0].dataset.i).click();s.paare.forEach((_,q)=>B.filter(z=>z.dataset.i==q).forEach(z=>z.click()));if(offen())bad.push([...m,'memo'])}
            if(s?.kontrolle){const I=e.querySelector('.kontrolle input'),B=e.querySelector('.kontrolle button');I.value='1';B.click();if(!e.querySelector('.loesung').hidden)bad.push([...m,'Kontrolle zu früh']);I.value=s.kontrolle.code;B.click();if(e.querySelector('.loesung').hidden)bad.push([...m,'Kontrolle'])}
            if(art=='werkzeug')e.querySelectorAll('.wz button').forEach(b=>{if(!b.disabled)b.click()});
            if(art=='ende'){const t=e.querySelector('.inhalt').textContent,z=t.match(/(\\d+) von (\\d+)/);if(!z||z[1]!=z[2]||e.querySelector('h2').textContent!='Geschafft!')bad.push([...m,t.slice(0,60)])}
            if(j<F-1){vor().click();await w();if(da()==e)bad.push([...m,'Pfeil geht nicht'])}}erledigt.add(i+c)
        }}
        location.hash=document.body.classList.contains('mathe')?'5':'8-i-i14';await w();await w();return {Kacheln:kacheln,Seiten:seiten,Aufgaben:n,bad:bad.slice(0,20),folien:document.body.className,stand:[...document.querySelectorAll('.themen small')].map(e=>e.textContent).join('; ')}}''');print(f,r,er)
    # Tastatur, Adresse, Schloss überspringen, Zurück im Browser
    g=b.new_page(viewport={'width':1366,'height':650});g.route('https://**',lambda r:r.abort());H=lambda:g.evaluate('location.hash');g.goto(U+'informatik.html#8-i-i14');g.wait_for_timeout(200)
    g.click('.themen li:nth-child(9) a');g.wait_for_timeout(100);print('Kapitel',H());g.keyboard.press('ArrowRight');g.keyboard.press('ArrowRight');print('Pfeiltaste',H());g.keyboard.press('ArrowRight');print('Schloss hält',H())
    g.fill('.folie:not([hidden]) .q input','licht');g.keyboard.press('Enter');g.wait_for_timeout(50);print('Fokus',g.evaluate('document.activeElement.className'),H());g.keyboard.press('Enter');print('Enter weiter',H())
    g.goto(U+'informatik.html#8-i-i14-9/2.7');g.wait_for_timeout(200);print('Direkt auf Schloss 7',H());g.locator('.berg button').nth(3).click();print('Berg',H());g.go_back();g.wait_for_timeout(100);print('Zurück',H())
    g.goto(U+'informatik.html#8-i-i14-3/4');g.reload();g.wait_for_timeout(200);print('Neu laden',H(),g.inner_text('.folie:not([hidden]) h2'))
    g.goto(U+'informatik.html#8-i-i14-3/ende');g.wait_for_timeout(200);g.click('.offen button');print('Offene Aufgabe',H());g.goto(U+'mathe.html#10-i-apa/pruefungen');g.wait_for_timeout(200);print('Prüfungen, Pfeil versteckt:',not g.is_visible('.vor'))

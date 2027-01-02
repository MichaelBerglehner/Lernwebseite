# Prüft alle Aufgaben beider Fächer in der Seitenansicht: leere und falsche Antworten, richtige Lösung, Pfeile, Schlösser, Berg
# Nur ein Modul: NUR=i211 python3 tests/alle-aufgaben.py
# „Natürliche Zahlen“ in Mathematik 5 prüft mathe-5-nat.py, in Klasse 8 II/III „Dreiecke und Vierecke“ mathe-8-dv.py und „Terme und Gleichungen“ mathe-8-te.py
# Die Werkzeuge von Modul 1.3 prüft modul-1-3.py, die Spiele der Module 1.5 und 1.8 prüfen modul-1-5.py und modul-1-8.py, die der Module 1.4, 1.6 und 1.9 geschichten.py, die aller Module ab 2.1.1 modul-2-1-1.py, modul-2-2-1.py, modul-2-2-2.py und so weiter
import os
from seite import *
from playwright.sync_api import sync_playwright
U=('file://'+SEITE)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required'])
    for f in('mathe','informatik'):
        g=b.new_page(viewport={'width':1366,'height':650});g.route('https://**',lambda r:r.abort());er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+f+'.html');g.wait_for_timeout(200);g.evaluate('void (window.LOESE17='+open(SEITE+'tests/loese-1-7.js',encoding='utf-8').read().split('\n',1)[1]+')')
        r=g.evaluate('''async NUR=>{const w=()=>new Promise(r=>setTimeout(r,2)),bad=[],erledigt=new Set;let n=0,seiten=0,kacheln=0;const da=()=>document.querySelector('.folie:not([hidden])'),vor=()=>document.querySelector('.vor');
        const L=/\\[\\[(.*?)\\]\\]/g;
        for(const k in KLASSEN)for(const x of KLASSEN[k]){const i=Array.isArray(x)?x[0]:x;if(THEMEN[i].zu||NUR&&i!=NUR)continue;if(['nat','dv8','ter8b'].includes(i))continue;for(const c of (THEMEN[i].kapitel?.map((_,j)=>j+1)||[0])){
          const T=c?THEMEN[i].kapitel[c-1]:THEMEN[i],ort=k+'-'+i+(c?'-'+c:'');location.hash=ort;await w();await w();kacheln++;
          const F=document.querySelectorAll('.folie').length;if(!F){bad.push([ort,'keine Seiten']);continue}
          for(let j=0;j<F;j++){seiten++;const e=da(),h=location.hash.split('/')[1]||'start',art=[...e.classList].find(z=>/^f-/.test(z)).slice(2),m=[ort,h];
            if(document.querySelectorAll('.folie:not([hidden])').length!=1)bad.push([...m,'nicht genau eine Seite']);
            const s=T.schritte?.[parseInt(h)-1],A=s?.aufgaben?s.aufgaben[+(h.split('.')[1]||1)-1]:!T.schritte&&T.aufgaben&&+h?T.aufgaben[h-1]:null,out=()=>e.querySelector('.antwort').className,offen=()=>!vor().classList.contains('bereit');
            
            if(A){n++;const a=A[1];if(s?.art=='schloesser'&&!vor().disabled&&!erledigt.has(i+c))bad.push([...m,'Schloss offen']);
              if(Array.isArray(a)){if(a.filter(z=>z[0]=='*').length!=1)bad.push([...m,'Stern']);e.querySelector('.wahl button:not([data-r])').click();if(!/falsch/.test(out()))bad.push([...m,'falsch ok']);e.querySelector('[data-r]').click();if(!/gut/.test(out()))bad.push([...m,'r'])}
              else for(const v of a.split('~')){if(v[0]!='§'&&v.includes('|'))bad.push([...m,'| in der Lösung, gemeint ist ~']);const I=e.querySelector('.q input'),B=e.querySelector('.q form button');I.value='99999';B.click();if(!/falsch/.test(out()))bad.push([...m,'falsch ok']);I.value=v[0]=='§'?v.slice(1).split('|')[0].replace(/^≈/,''):v;B.click();if(!/gut/.test(out()))bad.push([...m,v])}
              if(offen())bad.push([...m,'Pfeil nicht bereit'])}
            const lo=e.querySelector('.lo');if(lo){n++;const pr=e.querySelector('.pr');if(!offen()&&!erledigt.has(i+c))bad.push([...m,'schon bereit']);pr.click();if(!/falsch/.test(out()))bad.push([...m,'leer ok']);lo.click();if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Lösung zeigen zählt']);pr.click();if(!/gut/.test(out())||offen())bad.push([...m,'Lösung falsch'])}
            if(art=='finde'){n++;e.querySelectorAll('.profil button').forEach(b=>b.click());if(offen())bad.push([...m,'finde'])}
            const tb=e.querySelector('.tb')?.tb,tt=e.querySelector('.tt-ort');if(tb||tt){n++;if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Level schon bereit']);
              if(tb)tb.gut();else{e.querySelector('.los').click();e.querySelector('textarea').value=s.text;e.querySelector('.tt-fertig').click();e.querySelector('.tt-fertig').click()}if(offen())bad.push([...m,'Level'])}
            if(art=='memo'){n++;const B=[...e.querySelectorAll('.memo button')];B[0].click();B.find(z=>z.className!=B[0].className&&z.dataset.i!=B[0].dataset.i).click();s.paare.forEach((_,q)=>B.filter(z=>z.dataset.i==q).forEach(z=>z.click()));if(offen())bad.push([...m,'memo'])}
            if(art=='rechenblatt'){n++;const rb=e.querySelector('.rb').rb,ber=b=>{const [x,y=x]=b.split(':');const r=[];for(let z=+x.slice(1);z<=+y.slice(1);z++)for(let q=x.charCodeAt(0);q<=y.charCodeAt(0);q++)r.push(String.fromCharCode(q)+z);return r};
              s.auftraege.forEach((a,q)=>{const b=a[1],p=a[2],C=ber(b),e1=C[C.length-1];if(rb.liste[q]&&!/chen|Wechsle/.test(a[0]))bad.push([...m,q,'schon erfüllt']);
                if(p.l!=null){if(typeof p.l=='string'&&p.l[0]=='='){rb.tu(C[0],'123,456');if(C.length>1)rb.fuelle(C[0]+':'+C[0],e1);if(rb.liste[q])bad.push([...m,q,'Zahl statt Formel ok']);rb.tu(C[0],p.l);if(C.length>1){const eck=C[0][0]+e1.slice(1);if(eck!=C[0])rb.fuelle(C[0]+':'+C[0],eck);if(eck!=e1)rb.fuelle(C[0]+':'+eck,e1)}}
                  else if(Array.isArray(p.l)){rb.tu(C[0],p.l[0]);rb.fuelle(C[0]+':'+C[0],e1);if(!rb.liste[q]){rb.tu(C[0],p.l[0]);rb.tu(C[1],p.l[1]);rb.fuelle(C[0]+':'+C[1],e1)}}else rb.tu(C[0],p.l)}
                if(p.fmt){rb.waehle(b);p.fmt.split(' ').forEach(x=>rb.klick(x=='farbe'?'f-gelb':x))}
                if(p.zf){rb.waehle(b);const [f,x]=p.zf.split(':');if(f=='eigen'){e.querySelector('[data-k=einheit]').value=x;rb.klick('eigen')}else{rb.klick('zf',f);if(x=='3')rb.klick('mehr')}}
                if(p.dia){rb.waehle(b);rb.klick('dia',p.dia)}
                if(!rb.liste[q])bad.push([...m,q,'nicht erfüllt',a[0]])});if(offen())bad.push([...m,'Rechenblatt'])}
            if(s?.kontrolle){const I=e.querySelector('.kontrolle input'),B=e.querySelector('.kontrolle button');I.value='1';B.click();if(!e.querySelector('.loesung').hidden)bad.push([...m,'Kontrolle zu früh']);I.value=s.kontrolle.code;B.click();if(e.querySelector('.loesung').hidden)bad.push([...m,'Kontrolle'])}
            if(art=='vektor'||art=='pixel'||art=='web'){n++;if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Werkstatt schon bereit']);if(typeof WERKSTATT=='undefined'||!WERKSTATT.probe){e.querySelector('.auf').click();for(let q=0;q<200&&!document.querySelector('.ws');q++)await new Promise(r=>setTimeout(r,20));if(!document.querySelector('.ws')){bad.push([...m,'Werkstatt öffnet nicht'])}WERKSTATT.schliesse(true);history.replaceState(null,'',location.href);for(let q=0;q<100&&e.querySelector('.auf').disabled;q++)await new Promise(r=>setTimeout(r,20));WERKSTATT.probe=true;WERKSTATT.oeffne=async p=>{p.standNeu({ok:p.auftraege.map(()=>true)});p.gut();p.zu?.()}}
              e.querySelector('.auf').click();for(let q=0;q<100&&offen();q++)await new Promise(r=>setTimeout(r,25));if(offen())bad.push([...m,'Werkstatt gelöst, Pfeil nicht bereit']);if(e.querySelectorAll('.auftraege li:not(.ok)').length)bad.push([...m,'Haken fehlen'])}
            if(s?.art=='spiel'&&!['i13','i14','i15','i16','i18','i19','i211','i221','i222','i231','i241','i242','i246','i251','i261','i273','i281','i282','i283','i284','i285'].includes(i)){n++;if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Werkzeug schon bereit']);await LOESE17([s.name,s.daten]);if(offen())bad.push([...m,'Werkzeug gelöst, Pfeil nicht bereit'])}
            if(art=='bloecke'){n++;const B=e.querySelector('.bw');for(let q=0;q<200&&!B.stand;q++)await new Promise(r=>setTimeout(r,25));if(!B.stand)bad.push([...m,'Blockwerkstatt lädt nicht']);else{if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Blockaufgabe schon bereit']);if(!B.querySelector('.bw-stein')&&s.modus!='vorhersage')bad.push([...m,'keine Bausteine']);B.stand().gut();if(offen())bad.push([...m,'Blockaufgabe gelöst, Pfeil nicht bereit'])}}
            if(['powerpoint','word','pdf','arbeitsmappe'].includes(s?.art)){n++;if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Datei-Check schon bereit']);const O=[...e.querySelectorAll('.pp-ok')];O[0].click();if(!offen()&&!erledigt.has(i+c))bad.push([...m,'Haken ohne Prüfung']);e.querySelector('.pp-hand').click();O.forEach(b=>b.click());if(offen())bad.push([...m,'Alles abgehakt, Pfeil nicht bereit'])}
            if(art=='werkzeug'&&s?.art!='spiel')e.querySelectorAll('.wz button').forEach(b=>{if(!b.disabled)b.click()});
            if(art=='ende'&&!['i13','i14','i15','i16','i18','i19','i211','i221','i222','i231','i241','i242','i246','i251','i261','i273','i281','i282','i283','i284','i285'].includes(i)){const t=e.querySelector('.inhalt').textContent,z=t.match(/(\\d+) von (\\d+)/);if((z?z[1]!=z[2]:!/noch Zeit/.test(t))||e.querySelector('h2').textContent!='Geschafft!')bad.push([...m,t.slice(0,60)])}
            if(j<F-1){vor().click();await w();if(da()==e)bad.push([...m,'Pfeil geht nicht'])}}erledigt.add(i+c)
        }}
        location.hash=document.body.classList.contains('mathe')?'5':'8-i-i14';await w();await w();return {Kacheln:kacheln,Seiten:seiten,Aufgaben:n,bad:bad.slice(0,20),folien:document.body.className,stand:[...document.querySelectorAll('.themen small')].map(e=>e.textContent).join('; ')}}''',os.environ.get('NUR'));print(f,r,er)
    # Tastatur, Adresse, Schloss überspringen, Zurück im Browser
    g=b.new_page(viewport={'width':1366,'height':650});g.route('https://**',lambda r:r.abort());H=lambda:g.evaluate('location.hash');g.goto(U+'informatik.html#8-i-i14');g.wait_for_timeout(200)
    g.click('.themen li:nth-child(9) a');g.wait_for_timeout(100);print('Kapitel',H());g.keyboard.press('ArrowRight');g.keyboard.press('ArrowRight');print('Pfeiltaste',H());g.keyboard.press('ArrowRight');print('Schloss hält',H())
    g.fill('.folie:not([hidden]) .q input','licht');g.keyboard.press('Enter');g.wait_for_timeout(50);print('Fokus',g.evaluate('document.activeElement.className'),H());g.keyboard.press('Enter');print('Enter weiter',H())
    g.goto(U+'informatik.html#8-i-i14-9/2.7');g.wait_for_timeout(200);print('Direkt auf Schloss 7',H());g.locator('.berg button').nth(3).click();print('Berg',H());g.go_back();g.wait_for_timeout(100);print('Zurück',H())
    g.goto(U+'informatik.html#8-i-i14-3/4');g.reload();g.wait_for_timeout(200);print('Neu laden',H(),g.inner_text('.folie:not([hidden]) h2'))
    g.goto(U+'informatik.html#8-i-i14-3/ende');g.wait_for_timeout(200);g.click('.offen button');print('Offene Aufgabe',H());g.goto(U+'mathe.html#10-i-apa/pruefungen');g.wait_for_timeout(200);print('Prüfungen, Pfeil versteckt:',not g.is_visible('.vor'))

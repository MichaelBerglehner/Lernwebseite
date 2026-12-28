# Prueft das ganze Pruefungstraining: jede Aufgabe mit richtiger und falscher Antwort, Pfeile, Tipps, Hoehe der Seiten
from seite import *
import sys,json
from playwright.sync_api import sync_playwright
nur=sys.argv[1].split(',') if len(sys.argv)>1 else ['m1','m2','it']
GR=[(1366,650,False),(1024,690,True),(1920,940,False),(820,1106,True),(390,664,True)]
if len(sys.argv)>2:GR=GR[:int(sys.argv[2])]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    for w,h,t in GR:
        c=b.new_context(viewport=dict(width=w,height=h),has_touch=t,is_mobile=t);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(('file://'+SEITE+'pruefungen.html'));g.wait_for_timeout(300)
        r=g.evaluate('''async nur=>{const w=()=>new Promise(r=>setTimeout(r,3)),bad=[],L=/\\[\\[(.*?)\\]\\]/g;let n=0,seiten=0,kacheln=0,klein=9,zu=[];const da=()=>document.querySelector('.folie:not([hidden])'),vor=()=>document.querySelector('.vor');
        for(const id of nur){const T={m1:typeof PRUEFUNG_M1=='undefined'?[]:PRUEFUNG_M1,m2:typeof PRUEFUNG_M2=='undefined'?[]:PRUEFUNG_M2,it:typeof PRUEFUNG_IT=='undefined'?[]:PRUEFUNG_IT}[id];
         for(let k=0;k<T.length;k++){location.hash=id+'-'+(k+1);await w();await w();kacheln++;const F=document.querySelectorAll('.folie').length;if(!F){bad.push([id,k+1,'leer']);continue}
          await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.loading='eager';i.onload=i.onerror=r})));
          for(let j=0;j<F;j++){seiten++;const e=da(),ort=location.hash.slice(1),h=(location.hash.split('/')[1]||'start'),s=T[k].schritte[parseInt(h)-1],A=s?.aufgaben?s.aufgaben[+(h.split('.')[1]||1)-1]:null,out=()=>e.querySelector('.antwort')?.className||'',offen=()=>!vor().classList.contains('bereit');
            dispatchEvent(new Event('resize'));await w();
            if(innerWidth>=900){for(const t of e.querySelectorAll(':scope>.seite,:scope>.feld')){const z=+t.firstElementChild.style.zoom;klein=Math.min(klein,z);if(z<.9)zu.push([ort,t.className,z]);if(t.scrollHeight>t.clientHeight+2||t.scrollWidth>t.clientWidth+2)bad.push([ort,t.className,'zu hoch oder breit',t.scrollHeight-t.clientHeight,t.scrollWidth-t.clientWidth])}}
            if(document.documentElement.scrollWidth>innerWidth)bad.push([ort,'breit']);
            for(const i of e.querySelectorAll('img'))if(!i.naturalWidth)bad.push([ort,'Bild fehlt',i.getAttribute('src')]);
            if(/undefined|NaN|\\bnan\\b/.test(e.textContent))bad.push([ort,'Text',e.textContent.match(/.{20}(undefined|NaN|nan).{10}/)?.[0]]);
            if(A){n++;const a=A[1];if(Array.isArray(a)){if(a.filter(z=>z[0]=='*').length!=1||new Set(a).size<a.length)bad.push([ort,'Stern']);e.querySelector('.wahl button:not([data-r])').click();if(!/falsch/.test(out()))bad.push([ort,'falsch ok']);e.querySelector('[data-r]').click();if(!/gut/.test(out()))bad.push([ort,'r'])}
              else{const I=e.querySelector('.q input'),B=e.querySelector('.q form button');I.value=a[0]=='§'&&/^§(y|term)/.test(a)?'7x-99':'98765';B.click();if(!/falsch/.test(out()))bad.push([ort,'falsch ok',a]);for(const v of a[0]=='§'?[(/^§\\(/.test(a)?a.slice(1).replace(/≈/g,''):a.slice(1).split('|')[0].replace(/^(term:|≈)/,''))]:a.split('~')){I.value=v;B.click();if(!/gut/.test(out()))bad.push([ort,v,e.querySelector('.antwort').textContent]);if(out()&&/Unterschied/.test(e.querySelector('.antwort').textContent))bad.push([ort,'ungenau'])}
                if(a[0]=='§'&&/^§≈?-?[\\d,]+(\\||$)/.test(a)){const s=a.slice(1).split('|')[0].replace('≈','');if(!A[2].replace(/[\\u202f]/g,'').replace(/(\\d) (?=\\d{3}(?!\\d))/g,'$1').replace(/−/g,'-').includes(s))bad.push([ort,'Lösung nicht im Weg',s,A[2].slice(0,90)])}}
              if(offen())bad.push([ort,'Pfeil nicht bereit'])}
            const hi=e.querySelector('.hilfe');if(hi)for(let q=0;q<6;q++){hi.click();if(/schließen/.test(hi.textContent))break}
            if(hi&&innerWidth>=900){await w();for(const t of e.querySelectorAll(':scope>.seite'))if(t.scrollHeight>t.clientHeight+40)bad.push([ort,'Hilfe zu hoch',t.scrollHeight-t.clientHeight])}
            const lo=e.querySelector('.lo');if(lo){n++;const pr=e.querySelector('.pr');lo.click();if(!offen())bad.push([ort,'Lösung zählt']);pr.click();if(offen())bad.push([ort,'nicht gelöst'])}
            if(s?.art=='finde'){n++;e.querySelectorAll('.profil button').forEach(b=>b.click());if(offen())bad.push([ort,'finde'])}
            if(s?.art=='memo'){n++;const B=[...e.querySelectorAll('.memo button')];s.paare.forEach((_,q)=>B.filter(z=>z.dataset.i==q).forEach(z=>z.click()));if(offen())bad.push([ort,'memo'])}
            if(s?.art=='rechenblatt'&&typeof window.loeseBlatt=='function'){n++;await window.loeseBlatt(e,s);if(offen())bad.push([ort,'Rechenblatt'])}
            if(s?.art=='werkzeug'){const r=e.querySelector('input[type=range]');if(r)for(const v of [r.min,r.max,(+r.min+ +r.max)/2]){r.value=v;r.oninput?.();r.dispatchEvent(new Event('input',{bubbles:true}));if(/NaN/.test(e.innerHTML))bad.push([ort,'NaN'])}}
            if(e.classList.contains('f-ende')){const t=e.querySelector('.inhalt').textContent,z=t.match(/(\\d+) von (\\d+)/);if(z&&z[1]!=z[2])bad.push([ort,t.slice(0,80)])}
            if(j<F-1){if(vor().disabled)bad.push([ort,'Pfeil aus']);vor().click();await w();if(da()==e){bad.push([ort,'Pfeil geht nicht']);break}}}
         }}
        return {kacheln,seiten,n,klein,zu:zu.slice(0,14),bad:bad.slice(0,25)}}''',nur)
        print((w,h),{k:v for k,v in r.items() if k not in('bad','zu')},er);[print('   ',x) for x in r['bad']];[print('    klein',x) for x in r['zu']];c.close()
    b.close()

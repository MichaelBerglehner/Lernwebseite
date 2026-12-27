from playwright.sync_api import sync_playwright
from PIL import Image
U='file:///home/claude/lernwebseite/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    for f in('mathe','informatik'):
        g=b.new_page(viewport={'width':390,'height':800});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+f+'.html');g.wait_for_timeout(200)
        r=g.evaluate('''async()=>{const w=()=>new Promise(r=>setTimeout(r,15)),bad=[];let n=0,th=0,breit=[];
        for(const k in KLASSEN)for(const x of KLASSEN[k])for(const c of (THEMEN[Array.isArray(x)?x[0]:x].kapitel?.map((_,j)=>j+1)||[0])){const i=Array.isArray(x)?x[0]:x;location.hash=k+'-'+i+(c?'-'+c:'');await w();if(c&&THEMEN[i].kapitel[c-1].schritte){th++;if(document.documentElement.scrollWidth>innerWidth)breit.push(k+i+c);continue}const A=c?THEMEN[i].kapitel[c-1].aufgaben:THEMEN[i].aufgaben;th++;
          if(!A||A.length<3||document.querySelectorAll('.q').length!=A.length){bad.push(k+i);continue}
          if(document.documentElement.scrollWidth>innerWidth)breit.push(k+i);
          A.forEach(([q,a,l],j)=>{n++;const e=document.querySelectorAll('.q')[j],o=()=>e.querySelector('.antwort').className;
            if(Array.isArray(a)){if(a.filter(z=>z[0]=='*').length!=1)bad.push([i,j,'Stern']);e.querySelector('button:not([data-r])').click();if(!/falsch/.test(o())&&!/gut/.test(o()))bad.push([i,j]);e.querySelector('[data-r]').click();if(!/gut/.test(o()))bad.push([i,j,'r'])}
            else for(const v of a.split('~')){const I=e.querySelector('input'),B=e.querySelector('form button');I.value='99999';B.click();if(!/falsch/.test(o()))bad.push([i,j,'falsch ok']);I.value=v;B.click();if(!/gut/.test(o()))bad.push([i,j,v])}})}
        location.hash='6';await w();return {Seiten:th,Aufgaben:n,bad,breit,themen:Object.keys(THEMEN).length,bald:Object.values(THEMEN).filter(t=>!t.merke&&!t.kapitel).length}}''');print(f,r,er)
    I=[]
    for h in('mathe.html#10-i-tri10','informatik.html#9-i-i222'):
        g=b.new_page(viewport={'width':1100,'height':800});g.goto(U+h);g.wait_for_timeout(300);g.screenshot(path='/tmp/x.png',full_page=True);I.append(Image.open('/tmp/x.png').convert('RGB').copy())
    r=Image.new('RGB',(2210,max(i.height for i in I)));r.paste(I[0],(0,0));r.paste(I[1],(1110,0));r.save('/home/claude/v.png')

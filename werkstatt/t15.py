from playwright.sync_api import sync_playwright
from PIL import Image
U='file:///home/claude/lernwebseite/informatik.html#8-i-i14'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required']);E=[]
    for w in(1000,360):
        g=b.new_page(viewport={'width':w,'height':900});g.on('pageerror',lambda e:E.append(str(e)));g.goto(U);g.wait_for_timeout(300)
        n=g.evaluate('THEMEN.i14.kapitel.length')
        for k in range(1,n+1):
            g.goto(U+f'-{k}');g.wait_for_timeout(120);sw=g.evaluate('document.documentElement.scrollWidth')
            r=g.evaluate('''async()=>{const f=[],K=THEMEN.i14.kapitel[+location.hash.split('-').pop()-1];const S=[...document.querySelectorAll('.schritt')];if(S.length!=K.schritte.length)f.push('Anzahl');
             S.forEach((el,i)=>{const s=K.schritte[i],lo=el.querySelector('.lo'),pr=el.querySelector('.pr');
              if(lo){pr.click();if(!/falsch/.test(el.querySelector('.antwort').className))f.push([i,'leer ok']);lo.click();pr.click();if(!el.classList.contains('fertig'))f.push([i,'Lösung falsch'])}
              if(s.aufgaben)el.querySelectorAll('.q').forEach((q,j)=>{const c=s.aufgaben[j],I=q.querySelector('input');if(q.hidden)f.push([i,j,'verdeckt']);if(I){I.value='zzz';q.querySelector('form button').click();if(!/falsch/.test(q.querySelector('.antwort').className))f.push([i,j,'falsch ok']);I.value=c[1].split('~')[0];q.querySelector('form button').click()}else q.querySelector('[data-r]').click();if(!/gut/.test(q.querySelector('.antwort').className))f.push([i,j,'Aufgabe'])});
              if(s.art=='schloesser'&&el.querySelector('.ende').hidden)f.push([i,'Ende']);
              if(s.art=='finde'){el.querySelectorAll('.profil button').forEach(b=>b.click());if(!el.classList.contains('fertig'))f.push([i,'finde'])}
              if(s.kontrolle){const I=el.querySelector('.kontrolle input'),B=el.querySelector('.kontrolle button');I.value='1';B.click();if(!el.querySelector('.loesung').hidden)f.push([i,'Kontrolle zu früh']);I.value=s.kontrolle.code;B.click();if(el.querySelector('.loesung').hidden)f.push([i,'Kontrolle'])}
              if(s.art=='memo'){const B=[...el.querySelectorAll('.memo button')];B[0].click();B.find(x=>x.className!=B[0].className&&x.dataset.i!=B[0].dataset.i).click();s.paare.forEach((_,j)=>B.filter(x=>x.dataset.i==j).forEach(x=>x.click()));if(!el.classList.contains('fertig'))f.push([i,'memo'])}
              if(s.art=='werkzeug')el.querySelectorAll('.wz button').forEach(b=>{if(!b.disabled)b.click()})});
             const l=document.querySelector('.laden');if(l){const x=await fetch(l.href).catch(()=>0)}return f}''')
            if r or sw>w:print(k,w,sw,r)
            g.goto(U);g.wait_for_timeout(50)
        if w==1000:g.evaluate('document.querySelectorAll("img").forEach(i=>i.loading="eager")');g.wait_for_timeout(300);print(g.evaluate('[...document.querySelectorAll(".themen small")].map(e=>e.textContent)'));g.screenshot(path='/home/claude/x1.png',full_page=True)
        g.close()
    print(E)
    def bogen(L,w,out,H=3800):
        I=[]
        for k in L:
            g=b.new_page(viewport={'width':w,'height':900});g.goto(U+f'-{k}');g.wait_for_timeout(400);g.screenshot(path='/tmp/x.png',full_page=True);I.append(Image.open('/tmp/x.png').convert('RGB').copy());g.close()
        r=Image.new('RGB',(len(I)*(w+10),min(H,max(i.height for i in I))),'#888')
        for n,i in enumerate(I):r.paste(i,(n*(w+10),0))
        r.save(out)
    bogen((2,3,5,6),900,'/home/claude/s1.png');bogen((9,10,11,16),900,'/home/claude/s2.png');bogen((1,2,3,6,8,10),360,'/home/claude/s3.png',5200)

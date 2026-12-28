# Macht von den fertigen Seiten der Webwerkstatt kleine Bilder fuer die Lernseiten (braucht den lokalen Server auf Port 8765)
import io
from PIL import Image
from playwright.sync_api import sync_playwright
exec(open('/home/claude/kap284a.py').read());exec(open('/home/claude/kap284b.py').read())
import os;ges=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);s=b.new_page(viewport={'width':900,'height':700},device_scale_factor=1);s.on('pageerror',lambda e:print('JS',e))
    s.goto('http://localhost:8765/werkstatt.html');s.wait_for_timeout(300)
    for t in sorted(BILDER):
        br=900 if t in('layout1','handy1','handy2','galerie1','beispiel12','beispiel13','beispiel14') else 640;s.set_viewport_size({'width':br,'height':br*2//3+100})
        s.evaluate("t=>WERKSTATT.oeffne({art:'web',schluessel:'s-'+t,start:t})",t);s.wait_for_timeout(700);d={'beispiel7':'rezepte','beispiel8':'kontakt','beispiel11':'rezepte','beispiel12':'rezepte','beispiel13':'rezepte','links1':'raketen'}.get(t)
        if d:s.evaluate('d=>document.querySelector(`[data-k="f-${d}.html"]`).click()',d);s.wait_for_timeout(500)
        s.evaluate("document.querySelector('.ws').classList.add('vorschau-gross','zeigt-seite');document.querySelectorAll('.br-breite,.br-lupe').forEach(e=>e.hidden=true);document.querySelector('.br-breite').style.display='none'");s.wait_for_timeout(500)
        e=s.query_selector('.br-schirm');i=Image.open(io.BytesIO(e.screenshot())).convert('RGB');h=min(i.height,br*2//3);i=i.crop((0,0,br,h)).resize((600,h*600//br),Image.LANCZOS)
        f=f'/home/claude/lernwebseite/{B}w-{t}.jpg';i.save(f,quality=80,optimize=True,progressive=True);ges+=os.path.getsize(f)
    b.close()
print(len(BILDER),'Bilder',ges//1000,'kB')

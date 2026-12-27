# Ton und Video fuer Modul 2.8.4: Countdown (MP3) und Raketenstart im Comicstil (MP4). Beides selbst erzeugt.
import numpy as np,wave,subprocess,os,math
from playwright.sync_api import sync_playwright
Z='/home/claude/lernwebseite/medien/';T='/tmp/w/film/';os.makedirs(Z,exist_ok=True);os.makedirs(T,exist_ok=True)
R=44100;rng=np.random.default_rng(4)
def ton(f,d,a=.35,ab=.02):t=np.arange(int(R*d))/R;h=np.minimum(1,np.minimum(t/.006,(d-t)/ab));return a*h*(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t))
def glatt(x,n):k=np.ones(n)/n;return np.convolve(x,k,'same')
def grollen(d):
    n=int(R*d);w=rng.normal(0,1,n);tief=glatt(glatt(w,90),60);tief/=np.abs(tief).max();mid=glatt(w,9);mid/=np.abs(mid).max();t=np.arange(n)/R
    h=np.minimum(1,(t/.35)**1.4)*np.where(t>d-1.8,np.clip((d-t)/1.8,0,1)**1.3,1);return h*(.62*tief+.2*mid)*(1+.18*np.sin(2*np.pi*7*t))
def spur(beeps,ende,dauer):
    s=np.zeros(int(R*dauer))
    for z,f in beeps:b=ton(f,.16 if f<1000 else .5);i=int(z*R);s[i:i+len(b)]+=b
    g=grollen(dauer-ende);i=int(ende*R);s[i:i+len(g)]+=g[:len(s)-i];return np.clip(s,-.98,.98)
def wav(n,s):
    with wave.open(n,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((s*32000).astype('<i2').tobytes())
wav(T+'c.wav',spur([(i*.9+.2,880) for i in range(5)]+[(4.7,1320)],4.9,9.0));subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T+'c.wav','-ac','1','-b:a','80k','-metadata','title=Countdown','-metadata','artist=Lernwebseite Herr Berglehner',Z+'countdown.mp3'],check=True)
wav(T+'v.wav',spur([(.3,880),(1.2,880),(2.1,880)],3.0,9.0))
SEITE='''<body style="margin:0;background:#1c2a5e"><svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360" id="s"></svg><script>
const S=[];let z=7;const zu=()=>(z=(z*16807)%2147483647)/2147483647;for(let i=0;i<90;i++)S.push([zu()*640,zu()*1500-1140,1+zu()*2]);const Q=[];for(let i=0;i<70;i++)Q.push([zu(),zu(),zu(),zu()]);
const f=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a))),e=x=>x*x*(3-2*x);
window.bild=t=>{const lauf=Math.max(0,t-3.4),hoch=lauf<=0?0:26*lauf*lauf+4*lauf*lauf*lauf*.9,kam=Math.max(0,hoch-70),wackel=t>3&&t<4.6?Math.sin(t*70)*1.6:0,ry=214-hoch+kam*1,rx=320+wackel,an=f(3,3.3,t);let o='<g stroke-linecap="round" stroke-linejoin="round">';
const h=Math.min(1,kam/900);o+=`<rect width="640" height="360" fill="rgb(${28-12*h},${42-24*h},${94-40*h})"/>`;
for(const [x,y,r] of S){const yy=y+kam*.45;if(yy>-5&&yy<365)o+=`<circle cx="${x}" cy="${yy}" r="${r}" fill="#fff"/>`}
o+=`<g transform="translate(0 ${kam*.7})"><circle cx="540" cy="70" r="34" fill="#ffe98a" stroke="#111" stroke-width="4"/><circle cx="528" cy="60" r="7" fill="#e6c95e"/><circle cx="552" cy="82" r="5" fill="#e6c95e"/></g>`;
o+=`<g transform="translate(0 ${kam})"><path d="M-10 316Q90 296 200 304T450 300 650 306V380H-10Z" fill="#2f7d4a" stroke="#111" stroke-width="4"/><rect x="250" y="296" width="140" height="22" rx="4" fill="#8b969b" stroke="#111" stroke-width="4"/>`;
o+='<path d="M392 296V108M424 296V108M392 296L424 260M424 296L392 260M392 260L424 224M424 260L392 224M392 224L424 188M424 224L392 188M392 188L424 152M424 188L392 152M392 152L424 116M392 108H424" fill="none" stroke="#111" stroke-width="7"/><path d="M392 296V108M424 296V108M392 296L424 260M424 296L392 260M392 260L424 224M424 260L392 224M392 224L424 188M424 224L392 188M392 188L424 152M424 188L392 152M392 152L424 116M392 108H424" fill="none" stroke="#e8483b" stroke-width="3"/>';
const arm=1-e(f(2.6,3.1,t));o+=`<path d="M392 ${170}H${392-46*arm}" stroke="#111" stroke-width="9"/><path d="M392 170H${392-46*arm}" stroke="#ffe14d" stroke-width="4"/></g>`;
// Rauch
if(t>3)for(const [a,b,c,d] of Q){const st=3+a*2.6,al=t-st;if(al<0||al>3.4)continue;const s=b<.5?-1:1,x=320+s*(20+al*(60+150*c)*Math.min(1,.4+al)),y=300-al*(6+22*d)+kam,r=(10+26*d)*Math.min(1,al*2.2)*(1+al*.35);if(y-r<370)o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c<.4?'#fff':c<.7?'#eef1f3':'#d9dfe3'}" stroke="#111" stroke-width="3" opacity="${Math.min(1,(3.4-al)*1.2)}"/>`}
const fl=an*(1+.16*Math.sin(t*61)+.1*Math.sin(t*37));
o+=`<g transform="translate(${rx} ${ry}) scale(1.05)">`;if(fl>0)o+=`<path d="M-17 62Q${-32*fl} ${62+40*fl} ${-9*fl} ${62+62*fl} ${-8*fl} ${62+46*fl} 0 ${62+88*fl} ${8*fl} ${62+46*fl} ${9*fl} ${62+62*fl} ${32*fl} ${62+40*fl} 17 62Z" fill="#ff9a2e" stroke="#111" stroke-width="4"/><path d="M-9 62Q${-13*fl} ${62+28*fl} 0 ${62+48*fl} ${13*fl} ${62+28*fl} 9 62Z" fill="#ffe14d"/>`;
o+='<path d="M-24 20L-46 56V70L-22 58ZM24 20L46 56V70L22 58Z" fill="#e8483b" stroke="#111" stroke-width="4.5"/><path d="M0-78Q30-44 28 14L22 64H-22L-28 14Q-30-44 0-78Z" fill="#fff" stroke="#111" stroke-width="5"/><path d="M0-78Q18-60 24-32H-24Q-18-60 0-78Z" fill="#e8483b" stroke="#111" stroke-width="4.5"/><circle cx="0" cy="-6" r="13" fill="#8ed6f8" stroke="#111" stroke-width="5"/><path d="M-20 46H20" fill="none" stroke="#111" stroke-width="4"/></g>';
const n=t<.3?"":t<1.2?"3":t<2.1?"2":t<3?"1":"";if(n){const a=(t-.3)%.9,k=1+.5*Math.max(0,.18-a)/.18;o+=`<text x="120" y="200" transform="translate(120 170) scale(${k}) translate(-120 -170)" text-anchor="middle" font-family="Pop" font-weight="700" font-size="120" fill="#ffe14d" stroke="#111" stroke-width="10" paint-order="stroke">${n}</text>`}
const w=e(f(7.0,7.5,t));if(w>0)o+=`<g opacity="${w}"><text x="320" y="334" text-anchor="middle" font-family="Pop" font-weight="700" font-size="48" fill="#fff" stroke="#111" stroke-width="10" paint-order="stroke">Weltraum-AG</text></g>`;
document.getElementById('s').innerHTML=o+'</g>'};</script><style>@font-face{font-family:Pop;font-weight:700;src:url(file:///home/claude/lernwebseite/schriften/poppins-fett.woff)}</style><p style="font:700 20px Pop;position:absolute;top:400px">Start</p>'''
open(T+'f.html','w').write('<!doctype html><meta charset="utf-8">'+SEITE)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);s=b.new_page(viewport={'width':640,'height':360});s.goto('file://'+T+'f.html');s.wait_for_timeout(300)
    for i in range(225):s.evaluate(f'bild({i/25})');s.screenshot(path=f'{T}{i:03d}.jpg',type='jpeg',quality=94)
    b.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','25','-i',T+'%03d.jpg','-i',T+'v.wav','-c:v','libx264','-preset','slow','-crf','24','-pix_fmt','yuv420p','-profile:v','main','-c:a','aac','-b:a','80k','-ac','1','-shortest','-movflags','+faststart','-metadata','title=Raketenstart',Z+'start.mp4'],check=True)
print(subprocess.run(f'ls -la {Z}; ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv {Z}start.mp4 {Z}',shell=True,capture_output=True,text=True).stdout)

# Fotos, Montagen und Skizze fuer die Werkstaetten (Modul 2.8.1). Fotos: scikit-image, CC0 bzw. gemeinfrei
from ort import *;import cv2,numpy as np,math,os,re
D='/usr/local/lib/python3.13/dist-packages/skimage/data/';Z=(SEITE+'bilder/werkstatt/');os.makedirs(Z,exist_ok=True)
J=lambda n,b,q=88:cv2.imwrite(Z+n,b,[cv2.IMWRITE_JPEG_QUALITY,q,cv2.IMWRITE_JPEG_PROGRESSIVE,1,cv2.IMWRITE_JPEG_OPTIMIZE,1])
katze=cv2.imread(D+'chelsea.png');kaffee=cv2.imread(D+'coffee.png');rakete=cv2.imread(D+'rocket.jpg');all_=cv2.imread(D+'hubble_deep_field.jpg')
J('katze.jpg',katze,90);J('kaffee.jpg',kaffee);J('rakete.jpg',cv2.resize(rakete[0:427,0:640],(600,400),interpolation=cv2.INTER_AREA))
w=(all_[322:722,400:1000].astype(np.float32)*1.3).clip(0,255).astype(np.uint8);J('weltall.jpg',w,90)
# Misslungenes Foto: zu dunkel, blaustichig, unten links ein Finger vor der Linse
f=katze.astype(np.float32);m=np.zeros(f.shape[:2],np.float32);cv2.ellipse(m,(18,292),(96,120),28,0,360,1,-1,cv2.LINE_AA);m=cv2.GaussianBlur(m,(0,0),13)[...,None];f=f*(1-m)+np.array([120,140,205],np.float32)*m*(.85+.15*cv2.GaussianBlur(m,(0,0),20)[...,None])
f=255*np.power(f/255,1.25)*.62;f=f*np.array([1.28,1.0,.80],np.float32)+np.array([10,2,0],np.float32);J('katze-misslungen.jpg',np.clip(f,0,255).astype(np.uint8),92)
# Aufkleber auf dem Holz
def klebe(b,cx,cy,r,dreh):
    o=cv2.resize(b,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC);c=(cx*4,cy*4);s=o.copy();cv2.circle(s,(c[0]+10,c[1]+14),r*4,(20,30,60),-1,cv2.LINE_AA);o=cv2.addWeighted(o,.55,cv2.GaussianBlur(s,(0,0),8),.45,0)
    cv2.circle(o,c,r*4,(250,250,250),-1,cv2.LINE_AA);cv2.circle(o,c,r*4-10,(190,150,20),-1,cv2.LINE_AA);P=[]
    for i in range(10):
        q=(r*4*.62) if i%2==0 else r*4*.27;a=dreh+math.pi*i/5;P.append([c[0]+q*math.sin(a),c[1]-q*math.cos(a)])
    cv2.fillPoly(o,[np.array(P,np.int32)],(60,220,255),cv2.LINE_AA);return cv2.resize(o,(b.shape[1],b.shape[0]),interpolation=cv2.INTER_AREA)
J('kaffee-aufkleber.jpg',klebe(kaffee,545,300,34,.2),91)
# Montage mit Spuren: Loeffel doppelt, Rakete ohne Schatten mit hellem Rand und blauem Licht
t=kaffee.copy();lo=np.zeros(t.shape[:2],np.uint8);cv2.ellipse(lo,(366,281),(44,48),0,0,360,255,-1,cv2.LINE_AA);lo=cv2.GaussianBlur(lo,(0,0),1.2);h=np.float32([[1,0,-222],[0,1,52]]);L=cv2.warpAffine(kaffee,h,(600,400));M=cv2.warpAffine(lo,h,(600,400)).astype(np.float32)[...,None]/255;t=(t*(1-M)+L*M).astype(np.uint8)
ro=cv2.resize(rakete[118:408,296:348],None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC);mk=np.zeros(ro.shape[:2],np.uint8);cv2.ellipse(mk,(26*4-2,60),(46,58),0,180,360,255,-1);cv2.rectangle(mk,(26*4-48,60),(26*4+44,ro.shape[0]),255,-1);ro=(ro*np.array([1.15,1.02,.95])).clip(0,255).astype(np.uint8)
rand=cv2.dilate(mk,np.ones((9,9),np.uint8));flach=ro.copy();flach[(rand>0)&(mk==0)]=(255,235,210);g=cv2.getRotationMatrix2D((104,ro.shape[0]/2),-24,.205);g[:,2]+=np.array([505-104,120-ro.shape[0]/2]);R=cv2.warpAffine(flach,g,(600,400),flags=cv2.INTER_AREA);A=cv2.warpAffine(rand,g,(600,400),flags=cv2.INTER_AREA).astype(np.float32)[...,None]/255;t=(t*(1-A)+R*A).clip(0,255).astype(np.uint8);J('montage-spuren.jpg',t,92)
# Bleistiftskizze der Eule, passend zur Vorlage in inhalte/informatik/vorlagen-2-8-1.js
q=open(SEITE+'inhalte/informatik/vorlagen-2-8-1.js').read();GANZ=re.search(r'GANZ\s*=\s*"(.*?)"',q)[1]
rng=np.random.default_rng(5);S=2;pap=np.full((600*S,600*S),247,np.float32)
def kurve(d):
    n=[float(x) for x in re.findall(r'[\d.]+',d)];p=np.array(n).reshape(-1,2);o=[];a=p[0]
    for i in range(1,len(p)-2,3):
        b,c,e=p[i:i+3];t=np.linspace(0,1,40)[:,None];o+=list((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*e);a=e
    return np.array(o)
def strich(P,st=1.0,mal=2,z=1.6,dick=2.2):
    global pap
    for k in range(mal):
        n=len(P);f=np.cumsum(rng.normal(0,1,(n,2)),0);f=cv2.GaussianBlur(f.astype(np.float32),(1,0) if False else (1,31),0);f=(f-f.mean(0))/(np.abs(f).max()+1e-6)*z*1.6+rng.normal(0,z*.5,2);Q=((P+f)*S);l=np.zeros_like(pap)
        for i in range(n-1):
            cv2.line(l,tuple(int(v*16) for v in Q[i]),tuple(int(v*16) for v in Q[i+1]),float(st*(95+38*math.sin(i*.13+k)+rng.normal(0,14))),max(1,int(round(dick+rng.normal(0,.4)))),cv2.LINE_AA,4)
        pap-=l
ell=lambda x,y,a,b,n=70:np.array([[x+a*math.cos(t),y+b*math.sin(t)] for t in np.linspace(-.3,2*math.pi,n)])
strich(np.array([[300,y] for y in np.linspace(20,585,60)]),.35,1,1);strich(ell(300,300,196,262),.22,2,4);strich(np.array([[x,225] for x in np.linspace(120,480,50)]),.25,1,1.4)
strich(kurve(GANZ),1.05,3,1.5,2.6)
for x in(232,368):strich(ell(x,225,65,65),.95,3,1.6)
for x in(244,356):
    strich(ell(x,230,28,28),1,2,1)
    for i in range(-24,25,3):
        w=math.sqrt(max(0,26**2-i*i));strich(np.array([[x-w,230+i-4],[x,230+i],[x+w,230+i+3]]),.8,1,.8)
strich(np.array([[300,330],[285,302],[270,275],[300,275],[330,275],[315,302],[300,330]]),1,3,1.2);strich(ell(300,430,95,100),.7,2,2)
for y in range(370,520,34):
    for x in range(240,370,34):
        if ((x-300)/86)**2+((y-430)/90)**2<1:strich(np.array([[x-11,y],[x-6,y+9],[x+2,y+11],[x+9,y+5],[x+12,y-2]]),.55,1,.9)
for s in(-1,1):
    for k in range(7):strich(np.array([[300+s*(165-k*3),300+k*26],[300+s*(150-k*4),322+k*24],[300+s*(128-k*5),330+k*22]]),.5,1,1.2)
pap+=cv2.GaussianBlur(rng.normal(0,1,pap.shape).astype(np.float32),(0,0),1.1)*7+cv2.GaussianBlur(rng.normal(0,1,pap.shape).astype(np.float32),(0,0),40)*60
b=cv2.resize(pap.clip(40,252).astype(np.uint8),(900,900),interpolation=cv2.INTER_AREA);cv2.imwrite(Z+'skizze-eule.png',(b//6*6),[cv2.IMWRITE_PNG_COMPRESSION,9])
for n in sorted(os.listdir(Z)):print(n,os.path.getsize(Z+n)//1024,'KB')
o=np.full((1010,1830,3),255,np.uint8)
for i,n in enumerate(('katze-misslungen.jpg','kaffee-aufkleber.jpg','montage-spuren.jpg','weltall.jpg','rakete.jpg')):
    b=cv2.imread(Z+n);y,x=(i//3)*410,(i%3)*610;o[y:y+b.shape[0],x:x+b.shape[1]]=b
k=cv2.resize(cv2.imread(Z+'skizze-eule.png'),(590,590));o[415:1005,1225:1815]=k;cv2.imwrite('/tmp/w/fotos.png',o)

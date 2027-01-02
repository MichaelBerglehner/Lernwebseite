# Fotos und Montagen fuer die Werkstaetten (Modul 2.8.1). Fotos: scikit-image, CC0 bzw. gemeinfrei. Die Skizze der Kuh zeichnet bilder-2-8-1-vorschau.py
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
for n in sorted(os.listdir(Z)):print(n,os.path.getsize(Z+n)//1024,'KB')

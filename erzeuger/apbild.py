# Zeichnungen fuer das Pruefungstraining: Koordinatensysteme, Dreiecke, Schraegbilder, Baumdiagramme. Schrift wird in Pfade umgewandelt.
import math,re,os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
_F=TTFont('/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf');_G=_F.getGlyphSet();_C=_F.getBestCmap();_U=_F['head'].unitsPerEm
_F2=TTFont('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf');_G2=_F2.getGlyphSet();_C2=_F2.getBestCmap();_U2=_F2['head'].unitsPerEm
ZIEL='/home/claude/lernwebseite/bilder/pruefung/'
INK,BLAU,ROT,GRUEN,LILA,ORANGE,GELB='#11181b','#1766b0','#d8342a','#1f7a2e','#6a3d9a','#e0720c','#ffd21f'
def _teil(ch):
    if ord(ch) in _C:g=_G[_C[ord(ch)]];return g,_G,_U
    g=_G2[_C2[ord(ch)]];return g,_G2,_U2
def text(x,y,s,size=17,c=INK,anchor=.5,halo='#fff',rot=0):
    "Text als Pfad. A_n setzt n tief, die Klammern in A_{12} halten mehrere Zeichen zusammen"
    L=[];i=0
    while i<len(s):
        if s[i]=='_' and i+1<len(s):
            if s[i+1]=='{':j=s.index('}',i);L+=[(z,1) for z in s[i+2:j]];i=j+1
            else:L.append((s[i+1],1));i+=2
        else:L.append((s[i],0));i+=1
    w=0;T=[]
    for z,t in L:
        g,G,U=_teil(z);k=size/U*(.68 if t else 1);p=SVGPathPen(G,ntos=lambda v:f'{v:.0f}');g.draw(p);T.append((w,size*.17 if t else 0,k,p.getCommands()));w+=g.width*k
    x0=-w*anchor
    o=''.join(f'<path transform="translate({x0+a:.1f} {b:.1f}) scale({k:.4f} {-k:.4f})" d="{d}"/>' for a,b,k,d in T if d)
    r=f' rotate({rot})' if rot else ''
    h=f'<g fill="none" stroke="{halo}" stroke-width="{4.5/(size/_U):.0f}" stroke-linejoin="round">{o}</g>' if halo else ''
    return f'<g transform="translate({x:.1f} {y:.1f}){r}">{h}<g fill="{c}">{o}</g></g>'
breite=lambda s,size=17:sum((lambda g,G,U:g.width*size/U)(*_teil(z)) for z in s if z not in '_{}')
P=lambda d,f='none',w=3,s=INK,e='':f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" {e}/>'
kreis=lambda x,y,r=5,f=INK,w=0,s=INK:f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{f}" stroke="{s}" stroke-width="{w}"/>'
STRICH='stroke-dasharray="8 7"'
def speicher(name,b,h,s,alt=''):
    os.makedirs(ZIEL,exist_ok=True)
    t=re.sub(r'(?<![\d.])([1-9]\d*\.\d\d)\d+',r'\1',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b:.0f} {h:.0f}"><g stroke-linecap="round" stroke-linejoin="round"><rect width="{b:.0f}" height="{h:.0f}" fill="#fff"/>{s}</g></svg>\n')
    open(ZIEL+name+'.svg','w').write(t)
    return f'<img class="fragebild" src="bilder/pruefung/{name}.svg" alt="{alt}">'
class Koord:
    "Koordinatensystem mit Kaestchen. u = Pixel je Einheit"
    def __init__(k,x0,x1,y0,y1,u=34,zahlen=1,ecke=True):
        k.x0,k.x1,k.y0,k.y1,k.u=x0,x1,y0,y1,u;k.b=(x1-x0)*u+30;k.h=(y1-y0)*u+30;k.o='';k.v=''
        X,Y=k.X,k.Y;g=''.join(f'M{X(i)} {Y(y0)-0}V{Y(y1)}' for i in range(math.ceil(x0),math.floor(x1)+1))+''.join(f'M{X(x0)} {Y(j)}H{X(x1)}' for j in range(math.ceil(y0),math.floor(y1)+1))
        k.o+=P(g,'none',1.2,'#c7d9ea')
        k.o+=P(f'M{X(x0)-6} {Y(0)}H{X(x1)+10}M{X(x1)+1} {Y(0)-6}L{X(x1)+11} {Y(0)} {X(x1)+1} {Y(0)+6}M{X(0)} {Y(y0)+6}V{Y(y1)-10}M{X(0)-6} {Y(y1)-1}L{X(0)} {Y(y1)-11} {X(0)+6} {Y(y1)-1}','none',2.6)
        for i in range(math.ceil(x0),math.floor(x1)+1):
            if i and i%zahlen==0 and i<x1:k.o+=P(f'M{X(i)} {Y(0)-4}V{Y(0)+4}','none',2)+text(X(i),Y(0)+19,str(i).replace('-','−'),12.5)
        for j in range(math.ceil(y0),math.floor(y1)+1):
            if j and j%zahlen==0 and j<y1:k.o+=P(f'M{X(0)-4} {Y(j)}H{X(0)+4}','none',2)+text(X(0)-9,Y(j)+4.5,str(j).replace('-','−'),12.5,anchor=1)
        k.o+=text(X(x1)+6,Y(0)-10,'x',15)+text(X(0)+14,Y(y1)-2,'y',15)
    def X(k,x):return round(15+(x-k.x0)*k.u,1)
    def Y(k,y):return round(15+(k.y1-y)*k.u,1)
    def f(k,fn,c=BLAU,w=4,a=None,b=None,name=None,bei=None,dx=0,dy=0,e=''):
        a=k.x0 if a is None else a;b=k.x1 if b is None else b;d='';an=False;n=240
        for i in range(n+1):
            x=a+(b-a)*i/n;y=fn(x)
            if k.y0-.25<=y<=k.y1+.25:d+=('L' if an else 'M')+f'{k.X(x)} {k.Y(y)}';an=True
            else:an=False
        k.v+=P(d,'none',w,c,e)
        if name:k.v+=text(k.X(bei)+dx,k.Y(fn(bei))+dy,name,17,c)
        return k
    def p(k,x,y,name='',dx=0,dy=-10,c=INK,r=5):
        k.v+=kreis(k.X(x),k.Y(y),r,c)+(text(k.X(x)+dx,k.Y(y)+dy,name,16,c) if name else '');return k
    def s(k,*q,c=INK,w=3.5,f='none',e='',zu=False):
        k.v+=P('M'+'L'.join(f'{k.X(x)} {k.Y(y)}' for x,y in q)+('Z' if zu else ''),f,w,c,e);return k
    def t(k,x,y,s,size=15,c=INK,**a):k.v+=text(k.X(x),k.Y(y),s,size,c,**a);return k
    def bild(k,name,alt=''):return speicher(name,k.b,k.h,k.o+k.v,alt)
class Figur:
    "Freie Figur: Punkte in cm, y nach oben"
    def __init__(f,x0,x1,y0,y1,u=36,rand=26):f.x0,f.y1,f.u,f.r=x0,y1,u,rand;f.b=(x1-x0)*u+2*rand;f.h=(y1-y0)*u+2*rand;f.o=''
    def X(f,x):return round(f.r+(x-f.x0)*f.u,1)
    def Y(f,y):return round(f.r+(f.y1-y)*f.u,1)
    def s(f,*q,c=INK,w=3.5,fill='none',e='',zu=False):f.o+=P('M'+'L'.join(f'{f.X(x)} {f.Y(y)}' for x,y in q)+('Z' if zu else ''),fill,w,c,e);return f
    def p(f,x,y,name='',dx=0,dy=0,c=INK,r=4.5):f.o+=kreis(f.X(x),f.Y(y),r,c)+(text(f.X(x)+dx,f.Y(y)+dy,name,18,c) if name else '');return f
    def t(f,x,y,s,size=15,c=INK,dx=0,dy=0,**a):f.o+=text(f.X(x)+dx,f.Y(y)+dy,s,size,c,**a);return f
    def winkel(f,S,a,b,r=.9,name='',c=ORANGE,fill='#ffd21f88',nr=None,size=15):
        "Winkelbogen um S von Richtung a bis b in Grad, gegen den Uhrzeigersinn"
        R=r*f.u;x,y=f.X(S[0]),f.Y(S[1]);q=lambda g,R:(x+R*math.cos(math.radians(g)),y-R*math.sin(math.radians(g)));x1,y1=q(a,R);x2,y2=q(b,R);g=(b-a)%360
        f.o+=P(f'M{x:.1f} {y:.1f}L{x1:.1f} {y1:.1f}A{R:.1f} {R:.1f} 0 {int(g>180)} 0 {x2:.1f} {y2:.1f}Z',fill,2.2,c)
        if name:mx,my=q(a+g/2,(nr or r*.62)*f.u);f.o+=text(mx,my+5,name,size)
        return f
    def recht(f,S,a,r=.38):
        "Rechter Winkel bei S, Schenkel in Richtung a und a+90 Grad"
        x,y=f.X(S[0]),f.Y(S[1]);R=r*f.u;q=lambda g,R:(x+R*math.cos(math.radians(g)),y-R*math.sin(math.radians(g)));x1,y1=q(a,R);x2,y2=q(a+90,R);x3,y3=q(a+45,R*2**.5);f.o+=P(f'M{x1:.1f} {y1:.1f}L{x3:.1f} {y3:.1f} {x2:.1f} {y2:.1f}','none',2.2,ORANGE);xm,ym=q(a+45,R*.72);f.o+=kreis(xm,ym,2.2,ORANGE);return f
    def bogen(f,M,r,a,b,c=INK,w=3.5,fill='none',e='',zu=False):
        x,y=f.X(M[0]),f.Y(M[1]);R=r*f.u;q=lambda g:(x+R*math.cos(math.radians(g)),y-R*math.sin(math.radians(g)));x1,y1=q(a);x2,y2=q(b);g=(b-a)%360
        f.o+=P(f'M{x1:.1f} {y1:.1f}A{R:.1f} {R:.1f} 0 {int(g>180)} 0 {x2:.1f} {y2:.1f}'+(f'L{x:.1f} {y:.1f}Z' if zu else ''),fill,w,c,e);return f
    def mass(f,a,b,s,ab=.45,size=15):
        "Beschriftung neben der Strecke ab"
        mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2;dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy);f.o+=text(f.X(mx-dy/l*ab),f.Y(my+dx/l*ab)+5,s,size);return f
    def bild(f,name,alt=''):return speicher(name,f.b,f.h,f.o,alt)
def schraeg(x,y,z,w=45,q=.5):
    "Schraegbild: x nach rechts (auf der Achse), y nach hinten, z nach oben"
    return (x+y*q*math.cos(math.radians(w)),z+y*q*math.sin(math.radians(w)))
def baum(name,stufen,b=430,h=330,alt=''):
    """Baumdiagramm nach rechts. stufen = [(Name, Wahrscheinlichkeit, [(Name, Wahrscheinlichkeit), ...]), ...]"""
    o='';n=sum(len(s[2]) for s in stufen);dy=(h-24)/n;y=12+dy/2;W=(34,b*.43,b-60);M=[]
    for nm,pr,K in stufen:
        ys=[y+i*dy for i in range(len(K))];y+=len(K)*dy;ym=sum(ys)/len(ys);M.append((nm,pr,K,ys,ym))
    y0=h/2
    def ast(xa,ya,xb,yb,t):
        l=math.hypot(xb-xa,yb-ya);r=math.degrees(math.atan2(yb-ya,xb-xa));mx,my=xa+(xb-xa)*.48,ya+(yb-ya)*.48;return P(f'M{xa:.1f} {ya:.1f}L{xb:.1f} {yb:.1f}','none',3)+text(mx-6,my+(-9 if yb<=ya else 21),t,15.5,LILA)
    for nm,pr,K,ys,ym in M:
        o+=ast(W[0],y0,W[1]-20,ym,pr)
        for (k,pk),yy in zip(K,ys):o+=ast(W[1]+20,ym,W[2]-20,yy,pk)
    o+=kreis(W[0],y0,6)
    for nm,pr,K,ys,ym in M:
        o+=kreis(W[1],ym,20,'#e3d3f5',2.8)+text(W[1],ym+6,nm,16,halo='')
        for (k,pk),yy in zip(K,ys):o+=kreis(W[2],yy,20,'#fff3b8',2.8)+text(W[2],yy+6,k,16,halo='')
    return speicher(name,b,h,o,alt)
B=lambda z,n:f'<span class="br" role="img" aria-label="{z} durch {n}"><i>{z}</i><i>{n}</i></span>'
def de(x,n=2,fest=False):
    s=f'{abs(x):.{n}f}';s=s if fest else (s.rstrip('0').rstrip('.') if '.' in s else s);g,_,k=s.partition('.')
    if len(g)>4:g=re.sub(r'(?<=\d)(?=(\d{3})+$)','\u202f',g)
    return ('−' if x<0 and float(f'{abs(x):.{n}f}') else '')+g+(','+k if k else '')

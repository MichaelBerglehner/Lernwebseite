# Zeichnungen in den Stunden von Modul 2.8.4 Webdesign. Die Titelbilder und die Maeuse zeichnet bilder-2-8-4-maeuse.py,
# es holt sich von hier Browserfenster, Programmtext und Planeten.
from ort import *;import os,math,re;os.chdir(SEITE)
_q=open(HIER+'bilder-2-8-1.py').read().split('\n');exec('\n'.join(_q[:next(i for i,z in enumerate(_q) if z.startswith('# 1 Herz'))]))
sv=lambda n,b:save(f'i284-{n}',b)
from fontTools.ttLib import TTFont;from fontTools.pens.svgPathPen import SVGPathPen
MF=TTFont('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf');MG=MF.getGlyphSet();MC=MF.getBestCmap();MU=MF['head'].unitsPerEm
def mono(x,y,s,size,fill='#111',anchor=0,w=0,rand='#fff'):
    k=size/MU;o='';cx=-len(s)*MG['a'].width*k*anchor
    for ch in s:
        if ch!=' ':p=SVGPathPen(MG,ntos=lambda v:f'{v:.0f}');MG[MC[ord(ch)]].draw(p);o+=f'<path transform="translate({cx:.1f} 0) scale({k:.4f} {-k:.4f})" d="{p.getCommands()}"/>'
        cx+=MG['a'].width*k
    return f'<g transform="translate({x} {y})" fill="{fill}"'+(f' stroke="{rand}" stroke-width="{w/k:.0f}" paint-order="stroke"' if w else '')+f'>{o}</g>'
mb=lambda s,size:len(s)*MG['a'].width*size/MU
def code(x,y,T,size,dunkel=False):
    "Farbiger Code: T = [(Text, Farbe), ...]"
    o='';F=dict(t='#7cc4ff' if dunkel else '#0b5aa8',a='#eaa9f5' if dunkel else '#8a2c93',w='#a6e08a' if dunkel else '#1f6b0f',x='#fff' if dunkel else '#111')
    for s,f in T:o+=mono(x,y,s,size,F[f]);x+=mb(s,size)
    return o
svg=lambda n,b,h,s:open(f'bilder/informatik/i284-{n}.svg','w').write(re.sub(r'(?<![\d.])([1-9]\d*\.\d\d)\d+',r'\1',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"><g stroke-linecap="round" stroke-linejoin="round">{s}</g></svg>\n'))
def nr(x,y,n,c='#ffe14d',q=17):return ci(x,y,q,c,3.5)+txt(x,y+q*.42,str(n),q*1.25)
def fenster(x,y,w,h,innen='#fff',tab=None,kopf_='#5a666c',adr=True):
    "Browserfenster"
    t=tab or 92
    return r(x,y,w,h,kopf_,11,5)+P(f'M{x+12} {y+24}V{y+14}Q{x+12} {y+7} {x+19} {y+7}H{x+t-6}Q{x+t+2} {y+7} {x+t+2} {y+14}V{y+24}Z','#fff',0)+(r(x+2.5,y+24,w-5,19,'#fff',0,0)+r(x+12,y+27,w-24,12,'#e3e6e8',6,0) if adr else '')+P(f'M{x+2.5} {y+(43 if adr else 24)}H{x+w-2.5}V{y+h-13}Q{x+w-2.5} {y+h-2.5} {x+w-13} {y+h-2.5}H{x+13}Q{x+2.5} {y+h-2.5} {x+2.5} {y+h-13}Z',innen,0)+L(f'M{x} {y+(43 if adr else 24)}H{x+w}',3.5)+r(x,y,w,h,'none',11,5)
stern_=lambda x,y,R,c='#ffe14d',w=4:P(sternp(x,y,R,R*.45),c,w)
zeiger=lambda x,y,s=1:maus(x,y,s)
rakete=lambda x,y,s=1,w=0:Gr(f'translate({x} {y}) rotate({w}) scale({s})',P('M-16 62Q-30 92-10 108-8 96 0 122 8 96 10 108 30 92 16 62Z','#ff9a2e',4)+P('M-8 62Q-12 82 0 98 12 82 8 62Z','#ffe14d',0)+P('M-24 20L-46 56V70L-22 58ZM24 20L46 56V70L22 58Z','#e8483b',4.5)+P('M0-78Q30-44 28 14L22 64H-22L-28 14Q-30-44 0-78Z','#fff',5)+P('M0-78Q18-60 24-32H-24Q-18-60 0-78Z','#e8483b',4.5)+ci(0,-6,13,'#8ed6f8',5)+L('M-20 46H20',4))
haken=lambda x,y,s=1,c='#2f8a1f':Gr(f'translate({x} {y}) scale({s})',L('M-10 0L-3 8 11-9',11)+L('M-10 0L-3 8 11-9',5.5,c))
strich=lambda x,y,w,c='#9aa7b0',d=6:L(f'M{x} {y}H{x+w}',d,c)

clip=lambda i,d,b:f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{b}</g>'
def planet(x,y,q,c,k):
    o=ci(x,y,q,c,4)
    if k=='e':o+=P(f'M{x-q*.8:.0f} {y-q*.3:.0f}Q{x-q*.2:.0f} {y-q:.0f} {x+q*.1:.0f} {y-q*.5:.0f}T{x-q*.3:.0f} {y+q*.2:.0f}Z','#7cc957',2.5)+P(f'M{x+q*.1:.0f} {y+q*.1:.0f}q{q*.6:.0f} {-q*.2:.0f} {q*.7:.0f} {q*.2:.0f}t{-q*.6:.0f} {q*.4:.0f}Z','#7cc957',2.5)
    if k=='m':o+=ci(x-q*.3,y-q*.2,q*.2,'#b8431f',2.5)+ci(x+q*.35,y+q*.3,q*.25,'#b8431f',2.5)
    if k=='j':o+=clip(f'j{int(x)}',f'M{x-q} {y}a{q} {q} 0 1 0 {2*q} 0a{q} {q} 0 1 0 {-2*q} 0Z',''.join(L(f'M{x-q} {y+d}H{x+q}',5,'#c9804a') for d in(-q*.45,q*.05,q*.55)))+ci(x,y,q,'none',4)
    return o
def inhalt(x,y,w,h,sp):
    o=r(x,y,w,h,'#123a7a',2,0)+r(x+w*.07,y+h*.09,w*.5,max(6,h*.09),'#ffe14d',2,0);k=['#ff9a2e','#8ed32b','#4fc0f5'];n=sp
    if sp==1:o+=''.join(r(x+w*.1,y+h*(.27+i*.24),w*.8,h*.19,k[i],2.5,2.5) for i in range(3))
    else:o+=''.join(r(x+w*(.07+i*(.86/n+.01)),y+h*.32,w*(.86/n-.03),h*.5,k[i],3,3) for i in range(n))
    return o

# ================= Zeichnungen in den Stunden =================
# Baum
def kn(x,y,t,c_='#fff',w=None):
    w=w or max(74,mb(t,20)+26);return r(x-w/2,y-19,w,38,c_,9,3.5)+mono(x,y+7,t,20,'#0b5aa8',.5)
linie=lambda x1,y1,x2,y2:L(f'M{x1} {y1+19}V{(y1+y2)/2}H{x2}V{y2-19}',3.5)
b=''.join(linie(*q) for q in((260,30,130,108),(260,30,390,108),(130,108,130,186),(390,108,320,186),(390,108,460,186)))+kn(260,30,'html','#ffe14d')+kn(130,108,'head','#d9f0ff')+kn(390,108,'body','#d9f0ff')+kn(130,186,'title')+kn(320,186,'h1')+kn(460,186,'p')
svg('baum',520,216,b)
# Teile einer Webseite, Nummern 1 bis 7
b=r(20,10,640,380,'#5a666c',14,5)+P('M40 46V26Q40 18 48 18H214Q222 18 222 26V46Z','#fff',0)+txt(131,40,'Bergverein',18)+r(22.500,46,635,34,'#fff',0,0)+r(40,51,560,24,'#e3e6e8',12,0)+txt(56,69,'www.bergverein.example',16,'#4c575c',anchor=0)+P('M22.500 80H657.500V376Q657.500 387.500 646 387.500H34Q22.500 387.500 22.500 376Z','#fff',0)+L('M20 80H660',4)
b+=txt(52,124,'Raus in die Berge',32,anchor=0)+r(22.500,142,635,34,'#1a6fb8',0,0)+''.join(txt(x,165,t,18,'#fff',anchor=0) for x,t in((52,'Start'),(130,'Touren'),(224,'Hütten'),(318,'Kontakt')))
b+=Gr('translate(52 192)',r(0,0,220,136,'#bfe6f7',5,4)+P('M2 120L64 40 104 88 150 26 218 118V134H2Z','#7f95a6',4)+P('M150 26L126 58 142 54 152 64 166 54 176 60Z','#fff',3)+ci(192,28,13,'#ffd21f',3))
b+=''.join(L(f'M296 {y}H{x}',6,'#b9c2c7') for y,x in((208,612),(226,590),(244,604),(262,520)))+txt(296,300,'Zu den Terminen im Mai',20,'#1a4fd0',anchor=0)+L('M296 306H507',2.5,'#1a4fd0')+P('M22.500 342H657.500V376Q657.500 387.500 646 387.500H34Q22.500 387.500 22.500 376Z','#e3e6e8',0)+txt(52,372,'Impressum     Datenschutz',17,'#39444a',anchor=0)+r(20,10,640,380,'none',14,5)
b+=nr(244,32,1)+nr(624,63,2)+nr(368,112,3)+nr(424,159,4)+nr(252,310,5)+nr(556,294,6)+nr(300,366,7)
svg('teile',680,400,b)
# Schlechte Seite
b=r(8,8,464,384,'#fff45a',10,5)+r(10.500,10.500,459,42,'#ff2fae',0,0)+txt(240,42,'Pizzeria Volcano',30,'#27e05c',anchor=.5)
b+=Gr('rotate(-3 120 110)',txt(28,96,'WILLKOMMEN!!!',34,'#ff3b1f',anchor=0))+''.join(L(f'M30 {y}H{x}',5,'#cfd4c4') for y,x in((120,250),(133,236),(146,254),(159,214)))
b+=r(270,72,184,104,'#1fc7ff',4,5,'#ff2fae')+txt(362,118,'GEWINNE!',32,'#fff600')+txt(362,150,'Nur heute!!',22,'#ff1f1f')+''.join(P(sternp(x,y,16,7,8),'#ff7a00',2.5) for x,y in((272,74),(452,76),(270,176),(454,174)))
b+=r(64,182,216,26,'#8a5bd0',0,3)+''.join(txt(x,201,t,16,'#c9b6ec') for x,t in((106,'Start'),(170,'Karte'),(236,'Infos')))+''.join(L(f'M30 {y}H{x}',5,'#cfd4c4') for y,x in((226,220),(239,206),(252,224)))
b+=Gr('translate(376 270)',ci(0,0,58,'#c98a4b',4.5)+ci(0,0,49,'#ffcf4a',3)+''.join(ci(x,y,9,'#d9412e',3) for x,y in((-20,-20),(18,-24),(28,10),(-6,6),(-26,20),(8,30))))
b+=r(40,274,176,44,'#e8e8e8',3,4)+txt(128,303,'Hier klicken',24,'#1a1aff')+L('M56 310H200',2.5,'#1a1aff')+txt(30,346,'Eine Webseite von 2003',13,'#ff7a00',anchor=0)+txt(30,378,'Offen: Di bis So, 17 bis 22 Uhr',11,'#b9bd7e',anchor=0)
svg('schlecht',480,400,b)
# Wireframe
def bildk(x,y,w,h):return r(x,y,w,h,'#eef1f3',3,3)+L(f'M{x} {y}L{x+w} {y+h}M{x+w} {y}L{x} {y+h}',2.5,'#8b969b')
zz=lambda x,y,w,n,d=13:''.join(L(f'M{x} {y+i*d}H{x+w*(1 if i<n-1 else .6):.0f}',4,'#8b969b') for i in range(n))
b=r(8,8,430,300,'#fff',8,4.5)+r(22,22,120,28,'#fff',3,3)+txt(82,43,'Logo',19)+''.join(r(x,24,64,24,'#fff',12,3) for x in(212,284,356))+''.join(txt(x+32,42,t,15) for x,t in((212,'Start'),(284,'Seite 2'),(356,'Seite 3')))+bildk(22,64,190,130)+r(228,64,150,14,'#39444a',2,0)+zz(228,94,196,7)+r(22,210,130,12,'#39444a',2,0)+zz(22,236,190,2)+r(228,210,130,12,'#39444a',2,0)+zz(228,236,196,2)+r(22,266,402,30,'#eef1f3',3,3)+txt(223,287,'Fußbereich',17)
b+=r(470,8,142,300,'#fff',16,6)+txt(541,40,'Logo',18)+''.join(r(484,y,114,18,'#fff',9,2.5) for y in(50,72,94))+bildk(484,120,114,66)+r(484,196,80,10,'#39444a',2,0)+zz(484,218,114,4,11)+r(484,270,114,24,'#eef1f3',3,2.5)+txt(541,287,'Fuß',14)
svg('wireframe',620,316,b)
# Box mit vier Nummern
b=r(10,10,560,280,'#f8cba4',0,3.5).replace('/>',' stroke-dasharray="10 8"/>')+r(60,50,460,200,'#ffd21f',0,4)+r(84,74,412,152,'#bfe3a4',0,4)+r(136,112,308,76,'#9ed0f7',0,4)+nr(35,150,1,'#fff')+nr(72,150,2,'#fff',14)+nr(111,150,3,'#fff')+nr(290,150,4,'#fff')
svg('box',580,300,b)

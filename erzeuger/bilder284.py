# Titelbilder und Zeichnungen fuer Modul 2.8.4 Webdesign
import os,math,re;os.chdir('/home/claude/lernwebseite')
_q=open('/home/claude/bilder281.py').read().split('\n');exec('\n'.join(_q[:next(i for i,z in enumerate(_q) if z.startswith('# 1 Herz'))]))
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

# ================= Titelbilder =================
# 1 Vorhang auf: hinter der Seite steckt Code
clip=lambda i,d,b:f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{b}</g>'
b=strahl('#bfe3a4','#cdeab6')+fenster(50,74,290,176,'#1c2a5e',tab=104)
b+=clip('a1','M52 118H205L172 248H52Z',''.join(ci(x,y,q,'#fff',0) for x,y,q in((70,134,2.5),(150,140,2),(84,214,2),(160,224,2.5),(120,130,1.8)))+rakete(118,176,.56,14))
b+=clip('a2','M205 118H338V248H172Z',r(150,110,200,150,'#fff',0,0)+code(212,140,[('<h1>','t')],15)+code(222,160,[('Rakete','x')],15)+code(206,180,[('</h1>','t')],15)+code(200,201,[('<img ','t'),('src','a'),('=','t')],14)+code(210,220,[('"rakete.jpg"','w')],14)+code(192,240,[('<p>','t'),('3, 2, 1','x'),('</p>','t')],14))
b+=L('M205 119L172 248',5)+L('M52 117H338',3.5)
b+=ci(300,196,0,'#fff',0)+L('M322 214L352 246',17)+L('M322 214L352 246',8,'#c98a4b')+ci(298,190,33,'#eaf6ff',7)+mono(298,201,'</>',27,'#0b5aa8',.5)
sv(1,b)
# 2 Haus: html umschliesst head und body
b=W('#cfe9ff')+P('M-9 232Q90 218 200 226T400 220V260H-9Z','#7cc957',4.5)
b+=P('M88 142L196 76 304 142Z','#e8483b',5.5)+r(106,142,180,92,'#ffe39a',0,5.5)+mono(196,130,'<head>',25,'#fff',.5,5,'#111')+mono(196,185,'<body>',30,'#0b5aa8',.5)
b+=r(126,196,34,38,'#7a4a21',3,4.5)+ci(152,216,2.5,'#ffd21f',0)+r(226,196,40,26,'#8ed6f8',3,4.5)+L('M246 196V222M226 209H266',3)
b+=''.join(L(d,8)+L(d,3,'#d9a05a') for d in('M46 236V96','M78 236V96','M46 196H78','M46 156H78','M46 116H78','M46 196L78 156M46 156L78 116','M46 236L78 196'))+r(36,90,54,10,'#d9a05a',2,4)
b+=kopf(338,206,P('M311 200Q308 172 338 172T365 200Q352 190 338 190T311 200Z','#ffd21f',4)+r(304,196,68,8,'#ffd21f',4,4),'#ff9a2e')
sv(2,b)
# 3 Aus der Textwueste wird eine Liste
b=W('#ffe39a')+Gr('rotate(-5 100 160)',r(34,82,124,156,'#fff',5,5)+''.join(strich(46,y,w,'#6f7b82',5.5) for y,w in zip(range(98,232,11),(100,96,100,92,100,98,88,100,95,100,97,62,30))))
b+=P('M172 146H200V130L226 158 200 186V170H172Z','#e8483b',5)
b+=Gr('rotate(4 296 160)',r(236,80,124,160,'#fff',5,5)+r(248,92,76,13,'#0b5aa8',3,0)+strich(248,118,98)+strich(248,130,70)+r(248,143,52,9,'#0b5aa8',3,0)+''.join(ci(254,y,4.5,'#e8483b',0)+strich(266,y,w) for y,w in((165,70),(180,54)))+''.join(txt(254,y+5,str(i),15,'#1f6b0f')+strich(266,y,w) for i,y,w in((1,199,74),(2,214,60),(3,229,68))))
sv(3,b)
# 4 Bauplan mit Wireframe und Bleistift
b=W('#ffd2a8')+tisch(226,'#c98a4b')+Gr('rotate(-3 180 160)',r(50,78,250,164,'#2f6fb5',4,5)+''.join(L(f'M{x} 82V238',1,'#5b93cf') for x in range(70,300,20))+''.join(L(f'M54 {y}H296',1,'#5b93cf') for y in range(98,240,20))
 +''.join(P(d,'none',3.5,'#fff') for d in('M70 96H280V122H70Z','M70 132H156V206H70ZM70 132L156 206M156 132L70 206','M70 216H280V230H70Z'))+''.join(L(f'M168 {y}H{x}',3.5,'#fff') for y,x in((138,280),(152,268),(166,280),(180,240),(196,262)))+L('M80 109H130M210 109H224M236 109H250M260 109H272',3.5,'#fff'))
b+=stift(322,232,24,1.35)+Gr('rotate(-3 180 160)',r(262,60,64,24,'#ffe14d',3,4)+txt(294,78,'Plan',19))
sv(4,b)
# 5 Drei Seiten an einer Kette
def glied(x,y,w):return Gr(f'translate({x} {y}) rotate({w})','<rect x="-19" y="-9.500" width="38" height="19" rx="9.500" fill="none" stroke="#111" stroke-width="11"/><rect x="-19" y="-9.500" width="38" height="19" rx="9.500" fill="none" stroke="#c3ccd1" stroke-width="5"/>')
def blatt_(x,y,w,h,c,t):return fenster(x,y,w,h,'#fff',tab=40,kopf_=c,adr=False)+t
b=W('#d9d3f7')+blatt_(26,84,116,92,'#1a6fb8',r(38,118,46,12,'#1a6fb8',3,0)+strich(38,142,86)+strich(38,154,64))+blatt_(248,84,116,92,'#e8483b',r(260,118,46,12,'#e8483b',3,0)+strich(260,142,86)+strich(260,154,60))+blatt_(136,160,118,88,'#2f8a1f',r(148,194,46,12,'#2f8a1f',3,0)+strich(148,218,86)+strich(148,230,58))
b+=''.join(glied(x,y,w) for x,y,w in((160,112,4),(188,114,-3),(216,112,3),(238,110,-4)))+''.join(glied(x,y,w) for x,y,w in((94,190,52),(114,212,40)))+''.join(glied(x,y,w) for x,y,w in((300,190,128),(280,212,142)))
b+=zeiger(206,196,1.05)
sv(5,b)
# 6 Bild, Ton, Film
b=strahl('#ffd2dd','#ffe0e8')+Gr('rotate(-6 100 150)',r(34,86,130,108,'#c98a4b',4,5.5)+r(47,99,104,82,'#1c2a5e',2,4)+ci(132,116,9,'#ffe98a',3)+rakete(96,142,.34,16))
b+=Gr('translate(292 122)',P('M-52 -18H-28L4 -44V44L-28 18H-52Z','#8a5bd0',5)+L('M18-18Q30 0 18 18M34-32Q56 0 34 32',7)+L('M18-18Q30 0 18 18M34-32Q56 0 34 32',2.5,'#ffd21f'))
b+=Gr('rotate(3 210 212)',r(132,174,156,72,'#2b3340',6,5)+P('M132 174L286 152 290 170 136 192Z','#fff',5)+''.join(P(f'M{x} {188-(x-136)*.143:.0f}l14-18 18-2.500-14 18Z','#2b3340',0) for x in(146,182,218,254))+P('M196 200L232 219 196 238Z','#ffd21f',4.5))
sv(6,b)
# 7 Tabelle mit Planeten
def planet(x,y,q,c,k):
    o=ci(x,y,q,c,4)
    if k=='e':o+=P(f'M{x-q*.8:.0f} {y-q*.3:.0f}Q{x-q*.2:.0f} {y-q:.0f} {x+q*.1:.0f} {y-q*.5:.0f}T{x-q*.3:.0f} {y+q*.2:.0f}Z','#7cc957',2.5)+P(f'M{x+q*.1:.0f} {y+q*.1:.0f}q{q*.6:.0f} {-q*.2:.0f} {q*.7:.0f} {q*.2:.0f}t{-q*.6:.0f} {q*.4:.0f}Z','#7cc957',2.5)
    if k=='m':o+=ci(x-q*.3,y-q*.2,q*.2,'#b8431f',2.5)+ci(x+q*.35,y+q*.3,q*.25,'#b8431f',2.5)
    if k=='j':o+=clip(f'j{int(x)}',f'M{x-q} {y}a{q} {q} 0 1 0 {2*q} 0a{q} {q} 0 1 0 {-2*q} 0Z',''.join(L(f'M{x-q} {y+d}H{x+q}',5,'#c9804a') for d in(-q*.45,q*.05,q*.55)))+ci(x,y,q,'none',4)
    return o
b=W('#c9ecff')+r(50,80,290,166,'#fff',6,5.5)+P('M52.500 88Q52.500 82.500 58 82.500H332Q337.500 82.500 337.500 88V112H52.500Z','#1a6fb8',0)+''.join(L(f'M50 {y}H340',4) for y in(112,156,200))+L('M130 80V246M240 80V246',4)+r(50,80,290,166,'none',6,5.5)
b+=txt(185,104,'km',19,'#fff')+txt(290,104,'Tage',19,'#fff')+stern_(90,97,10,'#ffe14d',3)
b+=planet(90,134,14,'#4fa8ef','e')+planet(90,178,11,'#e0663a','m')+planet(90,223,18,'#f0d3a4','j')
b+=''.join(txt(x,y,t,19) for x,y,t in((185,141,'12 756'),(290,141,'365'),(185,185,'6 792'),(290,185,'687'),(185,230,'142 984'),(290,230,'4 331')))
sv(7,b)
# 8 Formular auf dem Klemmbrett
b=W('#d3f0dc')+Gr('rotate(-3 180 165)',r(88,84,176,176,'#c98a4b',10,5.5)+r(102,100,148,170,'#fff',3,4.5)+r(146,74,60,26,'#9aa7b0',6,5)+ci(176,80,6,'#fff',4)
 +txt(114,124,'Name',16,anchor=0)+r(114,130,124,20,'#eaf6ff',4,3.5)+txt(119,146,'Mia',15,'#1a6fb8',anchor=0)+txt(114,170,'Gäste',16,anchor=0)+r(168,156,40,20,'#eaf6ff',4,3.5)+txt(188,172,'3',16,'#1a6fb8')
 +r(114,186,19,19,'#fff',3,3.5)+haken(124,196,.85)+txt(141,202,'Fernglas',16,anchor=0)+r(114,216,124,26,'#2f8a1f',13,4.5)+txt(176,235,'Anmelden',17,'#fff'))
b+=stift(300,222,28,1.3,'#4fa8ef')+Gr('translate(312 112)',ci(0,0,24,'#24316b',4)+P('M6-16A17 17 0 1 0 14 10 14 14 0 0 1 6-16Z','#ffe98a',3))+stern_(50,122,14)+stern_(350,170,9)
sv(8,b)
# 9 Farbe kommt auf die Seite
b=W('#ffe9f1')+fenster(44,84,232,164,'#fff',tab=84)
b+=clip('n1','M47 128H160Q148 160 166 190T150 246H47Z',r(40,120,140,140,'#e3e6e8',0,0)+r(60,142,72,13,'#8b969b',2,0)+strich(60,170,84,'#b9c2c7')+strich(60,184,70,'#b9c2c7')+r(60,198,62,36,'#c9d0d4',3,0))
b+=clip('n2','M160 128Q148 160 166 190T150 246H273V128Z',r(140,120,140,140,'#123a7a',0,0)+r(124,142,122,15,'#ffe14d',3,0)+strich(140,170,120,'#fff')+strich(140,184,96,'#fff')+r(176,198,74,36,'#e0527a',10,0)+strich(188,216,50,'#fff'))
b+=L('M160 128Q148 160 166 190T150 246',4)+L('M44 127H276',3.5)+r(44,84,232,164,'none',11,5)
b+=Gr('translate(196 168) rotate(38)',r(-9,-104,18,72,'#c98a4b',5,4.5)+r(-15,-36,30,16,'#c3ccd1',2,4.5)+P('M-15-20H15L11 6Q6 20 0 24-7 18-11 6Z','#ffe14d',4.5))
b+=Gr('translate(326 204)',P('M-32-30H32L26 40H-26Z','#c3ccd1',5)+f'<ellipse cx="0" cy="-30" rx="32" ry="11" fill="#ffe14d" stroke="#111" stroke-width="5"/>'+P('M-20-24Q-22 4-14 4T-8-20Z','#ffe14d',3.5)+L('M-32-32Q0-84 32-32',4)+mono(0,22,'{ }',23,'#111',.5))
sv(9,b)
# 10 Zielscheibe: genau treffen
b=strahl('#bfe6f7','#d3effb',150,170)+''.join(ci(138,168,q,c_,5 if q==78 else 3.5) for q,c_ in((78,'#fff'),(60,'#e8483b'),(42,'#fff'),(24,'#ffe14d')))+ci(138,168,8,'#111',0)
b+=L('M144 162L262 92',12)+L('M144 162L262 92',5,'#c98a4b')+P('M246 88L282 66 288 78 264 104Z','#8ed32b',4.5)+P('M138 168L158 148 164 158Z','#c3ccd1',3.5)
b+=Gr('rotate(3 300 190)',r(222,168,150,46,'#24316b',9,5)+mono(297,199,'.genau',28,'#ffe14d',.5))+mono(42,110,'p',26,'#7b8b96',.5)+mono(330,146,'h1',26,'#7b8b96',.5)
sv(10,b)
# 11 Paket: Polster, Karton, Abstand
b=W('#ffe39a')+tisch(228,'#d9a05a')+r(84,82,222,150,'none',4,3.5,'#c8102e').replace('/>',' stroke-dasharray="9 8"/>')
b+=r(110,104,170,106,'#c98a4b',5,5.5)+r(124,118,142,78,'#fff',3,4)+''.join(ci(x,y,8,'#dff1fb',2.5) for x,y in [(134+i*19.500,128) for i in range(7)]+[(134+i*19.500,186) for i in range(7)]+[(134,147),(134,167),(251,147),(251,167)])+r(148,138,90,38,'#8ed6f8',4,4)+rakete(193,152,.2,60)
b+=''.join(L(d,4.5,'#c8102e') for d in('M86 157H106','M284 157H304','M195 84V100','M195 214V228'))+''.join(P(d,'#c8102e',0) for d in('M84 157l9-6v12Z','M108 157l-9-6v12Z','M282 157l9-6v12Z','M306 157l-9-6v12Z'))
b+=Gr('rotate(-4 330 110)',r(318,86,60,30,'#fff',5,4)+txt(348,108,'20 px',18,'#c8102e'))+Gr('rotate(4 44 200)',r(14,184,58,30,'#fff',5,4)+txt(43,206,'5 px',18))
sv(11,b)
# 12 Kran setzt Kacheln in ein Raster
b=W('#cdeee0')+tisch(236,'#7cb96a')+fenster(40,98,216,140,'#fff',tab=74,adr=False)
b+=r(52,132,192,18,'#1a6fb8',3,3.5)+''.join(L(f'M{x} 141h20',5,'#fff') for x in(66,98,130))+r(52,160,56,66,'#ff9a2e',4,4)+r(120,160,56,66,'#8ed32b',4,4)+r(188,160,56,66,'none',4,3.5).replace('/>',' stroke-dasharray="8 7"/>')
b+=L('M330 238V84',15)+L('M330 238V84',7,'#ffd21f')+''.join(L(f'M326 {y}l8 14',2.5) for y in range(96,232,18))+L('M360 88H196',14)+L('M360 88H196',6,'#ffd21f')+r(344,84,28,28,'#8b969b',3,4.5)+r(312,236,36,10,'#8b969b',2,4)
b+=L('M216 92V112',3.5)+P('M208 112H224L216 122Z','#111',0)+Gr('rotate(6 216 152)',r(188,124,56,58,'#e0527a',4,4.5)+L('M200 142h32M200 156h24',5,'#fff'))
sv(12,b)
# 13 Drei Geraete, dieselbe Seite
def inhalt(x,y,w,h,sp):
    o=r(x,y,w,h,'#123a7a',2,0)+r(x+w*.07,y+h*.09,w*.5,max(6,h*.09),'#ffe14d',2,0);k=['#ff9a2e','#8ed32b','#4fc0f5'];n=sp
    if sp==1:o+=''.join(r(x+w*.1,y+h*(.27+i*.24),w*.8,h*.19,k[i],2.5,2.5) for i in range(3))
    else:o+=''.join(r(x+w*(.07+i*(.86/n+.01)),y+h*.32,w*(.86/n-.03),h*.5,k[i],3,3) for i in range(n))
    return o
b=W('#ffd9b8')+tisch(230,'#c98a4b')+P('M150 206H194L200 230H144Z','#8b969b',4.5)+r(122,228,100,10,'#8b969b',4,4)+r(44,78,256,132,'#2b3340',9,5)+inhalt(54,88,236,112,3)
b+=r(236,140,88,104,'#2b3340',9,5)+inhalt(245,150,70,84,2)+r(316,160,52,86,'#2b3340',9,4.5)+inhalt(322,170,40,64,1)
sv(13,b)
# 14 Fertig: Haken und Pokal
b=strahl('#ffe39a','#ffefc2',285,160)+fenster(28,82,196,166,'#fff',tab=78,adr=False)+''.join(r(46,y,22,22,'#fff',4,4)+haken(57,y+11,.95)+strich(80,y+11,w,'#6f7b82',6) for y,w in((118,120),(150,96),(182,126),(214,80)))
b+=P('M246 98Q222 98 226 124T264 156','none',12)+P('M246 98Q222 98 226 124T264 156','none',5,'#ffb52e')+P('M326 98Q350 98 346 124T308 156','none',12)+P('M326 98Q350 98 346 124T308 156','none',5,'#ffb52e')+P('M242 84H330Q330 166 286 174 242 166 242 84Z','#ffd21f',5.5)+P('M278 172H294L298 212H274Z','#ffb52e',5)+r(252,212,68,26,'#7a4a21',4,5)+mono(286,136,'</>',27,'#111',.5)+L('M254 96Q254 128 264 144',5,'#fff7c9')
sv(14,b)

# 15 Probeprüfung: Aufgabenblatt und Stoppuhr
ku=lambda x,y,R,g:(x+R*math.sin(math.radians(g)),y-R*math.cos(math.radians(g)))
b=strahl('#bcdff7','#d8edfb',282,150)+tisch(236,'#c98a4b')
b+=Gr('rotate(-5 120 150)',r(34,40,176,192,'#fff',5,5.5)+r(50,56,104,18,'#2c7a16',4,0)+mono(102,70,'PROBE',15,'#fff',.5)+r(166,54,30,22,'#fff',4,3.5)+mono(181,70,'/40',11,'#111',.5)
  +''.join(nr(62,y,i+1,'#ffe14d',12)+strich(84,y-5,w,'#6f7b82',5)+strich(84,y+8,w*.7,'#b9c3c9',5)+(haken(190,y,.85) if i<2 else r(181,y-9,18,18,'#fff',3,3)) for i,(y,w) in enumerate(((100,82),(134,74),(168,86),(202,66)))))
X,Y=284,154;b+=r(X-9,Y-94,18,20,'#8b969b',2,4.5)+r(X-18,Y-108,36,17,'#e8483b',5,5)+Gr(f'rotate(38 {X} {Y})',r(X-8,Y-92,16,18,'#8b969b',3,4.5))
b+=ci(X,Y,74,'#ffd21f',6)+ci(X,Y,57,'#fff',5);e=ku(X,Y,54,210);b+=P(f'M{X} {Y}V{Y-54}A54 54 0 1 1 {e[0]:.1f} {e[1]:.1f}Z','#cdeebc',0)
b+=''.join(L('M{:.1f} {:.1f}L{:.1f} {:.1f}'.format(*ku(X,Y,50,g),*ku(X,Y,42 if g%90 else 38,g)),4 if g%90 else 6) for g in range(0,360,30) if g!=90)+L('M{} {}L{:.1f} {:.1f}'.format(X,Y,*ku(X,Y,40,210)),7,'#c8102e')+ci(X,Y,7,'#111',0)+mono(X+24,Y+9,'35',24,'#111',.5)
sv(15,b)

# ================= Zeichnungen in den Stunden =================
# Element mit fuenf Nummern
T=[('<p ','t'),('lang','a'),('=','t'),('"en"','w'),('>','t'),('Hello','x'),('</p>','t')];x0=34;s=34;m=MG['a'].width*s/MU
b=r(8,8,504,206,'#fff',14,4)+code(x0,120,T,s)
pos=lambda a,n:(x0+a*m,x0+(a+n)*m)
def klammer(a,n,oben,num,xm=None):
    u,v=pos(a,n);y=84 if oben else 134;d=-14 if oben else 14;mm=xm or (u+v)/2;return L(f'M{u+2:.0f} {y}V{y+d}H{v-2:.0f}V{y}M{mm:.0f} {y+d}V{y+2*d}',3.5)+nr(mm,y+2*d+(-17 if oben else 17),num)
b+=klammer(0,13,True,1,x0+1.5*m)+klammer(3,4,False,2)+klammer(8,4,False,3)+klammer(13,5,True,4)+klammer(18,4,True,5)
svg('element',520,222,b)
# CSS-Regel mit vier Nummern
b=r(8,8,464,216,'#fff',14,4)+code(96,72,[('h1 ','t'),('{','x')],34)+code(96,124,[('  color','a'),(': ','x'),('gold','w'),(';','x')],34)+code(96,176,[('}','x')],34)
m=MG['a'].width*34/MU;b+=nr(48,60,1)+L('M67 60H88',3.5)+L(f'M{96+4.5*m:.0f} 134V160',3.5)+nr(96+4.5*m,177,2)+L(f'M{96+11*m:.0f} 134V160',3.5)+nr(96+11*m,177,3)+L(f'M{96+14*m:.0f} 112H{96+15.500*m:.0f}',3.5)+nr(96+15.500*m+17,112,4)
svg('regel',480,232,b)
# Baum
def kn(x,y,t,c_='#fff',w=None):
    w=w or max(74,mb(t,20)+26);return r(x-w/2,y-19,w,38,c_,9,3.5)+mono(x,y+7,t,20,'#0b5aa8',.5)
linie=lambda x1,y1,x2,y2:L(f'M{x1} {y1+19}V{(y1+y2)/2}H{x2}V{y2-19}',3.5)
b=''.join(linie(*q) for q in((260,30,130,108),(260,30,390,108),(130,108,130,186),(390,108,320,186),(390,108,460,186)))+kn(260,30,'html','#ffe14d')+kn(130,108,'head','#d9f0ff')+kn(390,108,'body','#d9f0ff')+kn(130,186,'title')+kn(320,186,'h1')+kn(460,186,'p')
svg('baum',520,216,b)
# Bereiche
def feld(x,y,w,h,c_,t,o=''):return r(x,y,w,h,c_,7,3.5)+mono(x+14,y+26,t,18,'#111')+o
b=r(6,6,588,308,'#fff',10,4)+feld(18,18,564,44,'#ffe14d','<header>')+feld(18,70,564,40,'#ffc9a8','<nav>')+feld(18,118,564,134,'#dff2d3','<main>',r(34,156,258,84,'#fff',6,3)+mono(46,180,'<section>',16,'#111')+L('M46 196H250M46 210H270M46 224H210',4,'#b9c2c7')+r(308,156,258,84,'#fff',6,3)+mono(320,180,'<section>',16,'#111')+L('M320 196H530M320 210H500M320 224H540',4,'#b9c2c7'))+feld(18,260,564,42,'#d9d3f7','<footer>')
svg('bereiche',600,320,b)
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

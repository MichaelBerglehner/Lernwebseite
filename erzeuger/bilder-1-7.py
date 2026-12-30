# Bilder fuer Modul 1.7: Titelbilder, Linie 1.7, Bilder zum Einfuegen in PowerPoint. Aufruf: bilder-1-7.py [Name ...]
import os,re
from muenchen import *
os.chdir(SEITE)
def nimm(n):return not nur or n in nur
def titel(n,b):
    if nimm(f'i17-{n}' if n else 'i17'):save(f'i17-{n}' if n else 'i17',rund(b))
HIMMEL='#cfeefc'
F=lambda x,y,w,h,b='',c='#fff':r(x,y,w,h,c,3,4)+b     # Folie

# ---------- Titelbilder ----------
titel(0,W(HIMMEL)+frauenkirche(322,206,.86)+rathaus(196,206,.62)+olympiaturm(92,206,.72)+boden(204,'#d9d2c0')+gleis(-4,396,240)+tram_mit(140,247,.92)+haltestelle(304,253,.9))
b=W('#f3e6cf')+''.join(L(f'M{a} -4L{a+40} 44',5,'#b9a87e') for a in range(-30,420,60))+L('M-5 44H395',5,'#8a6f4d')+boden(212,'#c3ccd1')+L('M-5 224H395',3,'#fff')
titel(1,b+leinwand(34,94,196,106,'#1a6fb8',frauenkirche(178,194,.4)+txt(48,144,'München',23,'#fff',anchor=0)+L('M50 162H128',5,'#9fd0f5'))+karl_steht(298,220,.86,'koffer'))
titel(2,W(HIMMEL)+rathaus(290,214,.82)+boden(212,'#d9d2c0')+F(26,78,160,122,txt(38,106,'Marienplatz',20,anchor=0)+zeilen(40,128,122,4,17,'#5a666c'))+sitzt(206,236,.34,False)+aus_figuren('karl-muede',330,244,.5))
titel(3,W(HIMMEL)+achterbahn(270,214,.86)+boden(212)+riesenrad(120,216,.84)+pfeil(196,84,162,104,GOLD,6)+r(196,68,84,26,'#fff',5,3.4)+txt(238,87,'Riesenrad',14.5)+pfeil(330,106,322,136,GOLD,6)+r(284,84,98,26,'#fff',5,3.4)+txt(333,103,'Achterbahn',14.5)+aus_figuren('karl-breze',256,245,.52))
titel(4,W(HIMMEL)+maibaum(212,214,.7)+boden(212,'#d9d2c0')+marktstand(104,218,.98)+F(250,92,118,88,txt(309,116,'3 Äpfel',17)+''.join(ci(280+i*29,146,12,ROT,3)+L(f'M{280+i*29} 135q1-6 6-8',2.6,'#4f8a3a') for i in range(3)))+haken(368,88,1.1)+aus_figuren('karl-korb',300,246,.52))
titel(5,W('#2c3f63')+''.join(ci(a,c,2,'#fff',0) for a,c in((40,84),(120,70),(262,62),(330,92),(366,60),(204,84)))+boden(212,'#3f7a4a')+arena(195,214,1.22,'#e8483b','#fff')+''.join(L(f'M{a} {c}h{l}',4,'#8ed6f8') for a,c,l in((14,224,30),(6,234,26)))+ci(60,232,12,'#fff',3.4)+P('M60 226l5 4-2 6h-6l-2-6Z','#111',0)+aus_figuren('karl-ball',326,246,.52))
titel(6,W(HIMMEL)+boden(212,'#d9d2c0')+stachus(130,216,.96)+brunnen(262,226,.72)+''.join(F(x,y,66,44,b_) for x,y,b_ in((292,70,riesenrad(325,110,.2,8)),(292,140,elefant(328,179,.21))))+pfeil(206,124,286,94,ROT,6,-10)+pfeil(206,146,286,162,ROT,6,10)+aus_figuren('karl-karte',72,246,.52))
titel(7,W(HIMMEL)+bibliothek(134,212,1.04)+boden(210,'#d9d2c0')+r(150,94,214,38,'#fff',19,4.5)+txt(172,120,'Tierpark',20,anchor=0)+L('M262 103v20',3)+lupe(306,162,1.05,'#dff3fd',txt(0,12,'?',34))+aus_figuren('karl',50,246,.52))
titel(8,W('#e9dcc0')+boden(212,'#b9773f')+rahmen(30,86,92,72,'#dff3fd',Gr('translate(76 156) scale(.42)',baum(-50,0,1.2)+baum(60,0,1)))+wolpertinger(212,222,1.1)+lupe(318,132,.95,'#fff',txt(0,15,'?',42,ROT)))
titel(9,W('#a3473a')+boden(214,'#c98a4b')+rahmen(36,84,122,84,HIMMEL,Gr('translate(97 167)',frauenkirche(-4,0,.36)+rathaus(38,0,.3)))+rahmen(208,88,78,94,'#fff6cc',Gr('translate(247 182)',sitzt(0,0,.4)))+ci(336,130,30,'#fff',5)+L('M347 119A15 15 0 1 0 347 141',7)+aus_figuren('karl-bild',336,246,.48))
b=W(HIMMEL)+boden(212)+chinaturm(76,214,.92)+P('M236 214C242 176 238 160 226 140M240 176Q262 168 276 142M238 190Q214 182 200 166M242 186Q288 188 322 160','none',12)+P('M236 214C242 176 238 160 226 140M240 176Q262 168 276 142M238 190Q214 182 200 166M242 186Q288 188 322 160','none',6,'#7a4a21')
titel(10,b+''.join(ci(a,c,q,f_,4)+txt(a,c+6,s,16) for a,c,q,f_,s in((222,112,28,GOLD,'Was?'),(284,120,26,'#9fd36a','Wo?'),(178,152,25,'#8ed6f8','Wer?'),(344,150,31,ROSA,'Wann?')))+frieda(300,232,.4))
titel(11,W(HIMMEL)+deutsches_museum(122,212,1.06)+boden(210,'#d9d2c0')+''.join(F(248+i*16,132-i*22,94,64,b_) for i,b_ in enumerate((zeilen(258,150,60,3,14),zeilen(274,128,60,3,14),rakete(318,106,.36,20)+zeilen(286,104,16,1))))+karl_steht(232,222,.42,'zeigt'))
titel(12,W(HIMMEL)+boden(204)+P('M-5 224Q195 208 395 224V256H-5Z','#8ed6f8',4)+nymphenburg(150,206,1.08)+schwan(98,240,.5)+F(282,82,84,112,''.join(L(f'M318 {104+i*22}h36',5,'#8b969b')+haken(301,102+i*22,.72) for i in range(4)))+funkel(270,84,13)+funkel(204,92,9)+funkel(376,200,10)+aus_figuren('karl-wedel',212,247,.52))
titel(13,W('#f1e6cd')+vorhang(24,68,342,146)+boden(212,'#b9773f')+karl_steht(196,226,.82,'mikro')+P('M246 98H322Q332 98 332 108V136Q332 146 322 146H268L252 160 254 146H246Q236 146 236 136V108Q236 98 246 98Z','#fff',4)+txt(284,129,'Servus!',20))
titel(14,W('#8ed6f8')+olympiaturm(58,206,.66)+zeltdach(214,206,1.14)+boden(204)+leinwand(176,118,84,54,'#1a6fb8',txt(218,152,'Fertig!',18,'#fff'))+''.join(ci(20+i*25,232+(i%2)*5,11,c,3) for i,c in enumerate((KF,'#f4c39a',FELL,'#e0ac7a','#f4c39a',KF,'#8a5a3c','#f4c39a',FELL,'#c98a5a',KF,'#f4c39a','#8a5a3c',FELL,'#f4c39a')))+''.join(P(f'M{a} {c}l8 3-3 7-8-3Z',f_,0) for a,c,f_ in((110,84,ROT),(150,72,GOLD),(268,78,'#7cc04b'),(320,92,ROT),(356,76,GOLD),(300,116,BLAU),(128,112,BLAU),(376,120,'#7cc04b')))+aus_figuren('karl-popcorn',218,248,.5))

# ---------- Uebersicht: Linie 1.7 mit 14 Haltestellen. Die Punkte stehen auch in js/praesentation/linie.js ----------
def grafik(n,b,h,s,ordner='muenchen',hg=''):
    if nimm(n):open(f'bilder/{ordner}/{n}.svg','w',encoding='utf-8').write(rund(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}">{hg}<g stroke-linecap="round" stroke-linejoin="round">{s}</g></svg>\n'))
Y1,Y2,Y3=150,316,482
H=[(130,Y1),(355,Y1),(580,Y1),(805,Y1),(1030,Y1),(1040,Y2),(820,Y2),(595,Y2),(365,Y2),(150,Y2),(170,Y3),(430,Y3),(690,Y3),(960,Y3)]
b=r(-5,-5,1210,560,'#dfeecb',0,0)
b+=P('M-5 -5H1205V60Q900 96 600 60T-5 74Z',HIMMEL,0)
for a,c,q in((60,238,1),(470,226,.8),(700,232,.9),(930,222,.8),(1160,250,1),(40,404,.9),(560,398,.8),(300,398,1),(840,396,.9),(1150,420,1),(1100,508,.8),(560,512,.8),(290,520,.7)):b+=Gr(f'translate({a} {c}) scale({q*.62})',P('M0 22C-40 24-46-8-16-12C-12-34 24-34 26-12C52-10 46 24 0 22Z','#b7dc97',0))
# Isar
b+=P('M716-5C700 70 742 120 700 190S600 250 610 330 560 430 516 560H562C612 450 664 400 656 330 660 276 742 236 752 176 760 90 770 60 776-5Z','#8ed6f8',0)
def weg(d):return L(d,20,'#f7f1e3')+L(d,13,'#111')+L(d,8,'#c3ccd1')
S=f'M40 {Y1+14}H1090Q1168 {Y1+14} 1168 {(Y1+Y2)//2+14}T1090 {Y2+14}H100Q36 {Y2+14} 36 {(Y2+Y3)//2+14}T100 {Y3+14}H1090'
b+=L(S,26,'#c9bfa5')+''.join('')+f'<path d="{S}" fill="none" stroke="#8a6f4d" stroke-width="20" stroke-dasharray="5 11" stroke-linecap="butt"/>'+L(S,13)+L(S,8,'#e9edef')+L(S,3)
G=[lambda x,y:Gr(f'translate({x} {y}) scale(.62)',r(-92,-64,184,64,'#e9dcc0',2,4)+P('M-104-64Q0-150 104-64Z','#8ed6f8',4.4)+''.join(L(f'M{i} -64V{-107+abs(i)*.42:.0f}',2.6) for i in(-66,-33,0,33,66))+ci(0,-34,16,'#fff',3.6)+L('M0-34V-45M0-34L8-29',2.8)+''.join(P(f'M{i-9} 0V-20Q{i}-32 {i+9}-20V0Z','#6b4f35',2.8) for i in(-68,-38,38,68))),
 lambda x,y:rathaus(x,y,.5),lambda x,y:riesenrad(x-24,y,.52)+zelt(x+48,y,.62),lambda x,y:marktstand(x-14,y,.72)+maibaum(x+62,y,.46),lambda x,y:arena(x,y,.68),
 lambda x,y:stachus(x,y,.74)+brunnen(x+72,y,.5),lambda x,y:bibliothek(x,y,.66)+Gr(f'translate({x+58} {y-58}) scale(.5)',L('M24 24L54 54',19)+L('M24 24L54 54',11,'#8a5a2c')+ci(0,0,34,'#dff3fd',6.5)),lambda x,y:wolpertinger(x,y,.66),lambda x,y:rahmen(x-62,y-66,66,50,HIMMEL,Gr(f'translate({x-30} {y-17}) scale(.24)',frauenkirche(0,0)))+rahmen(x+22,y-62,38,48,'#fff6cc',Gr(f'translate({x+42} {y-15}) scale(.2)',sitzt(0,0,1))),lambda x,y:chinaturm(x-18,y,.62)+baum(x+44,y,.9)+baum(x-70,y,.7),
 lambda x,y:deutsches_museum(x,y,.66),lambda x,y:nymphenburg(x,y,.68),lambda x,y:theater(x,y,.66),lambda x,y:olympiaturm(x-92,y,.5)+zeltdach(x+10,y,.8)]
for (x,y),g in zip(H,G):b+=g(x,y-14)
grafik('linie',1200,548,b)
def tramfigur():return tram_mit(130,130,1)
grafik('tram',266,138,tramfigur())

# ---------- Bilder zum Einfuegen in PowerPoint (PNG, 1200 mal 800 Punkte; Stadtplan 1600 mal 900) ----------
def foto(n,b,h,s,k=2,leer=False):    # leer: durchsichtiger Hintergrund
    if not nimm(n):return
    from playwright.sync_api import sync_playwright
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"><g stroke-linecap="round" stroke-linejoin="round">{s}</g></svg>'
    with sync_playwright() as p:
        br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=br.new_page(viewport={'width':b,'height':h},device_scale_factor=k)
        g.set_content('<style>body{margin:0}svg{display:block}</style>'+svg);g.screenshot(path=f'bilder/muenchen/{n}.png',omit_background=leer);br.close()
    if leer:return
    from PIL import Image
    Image.open(f'bilder/muenchen/{n}.png').convert('RGB').quantize(200,dither=Image.Dither.NONE).save(f'bilder/muenchen/{n}.png',optimize=True)
wolk=lambda *K:''.join(wolke(x,y,k) for x,y,k in K)
foto('rathaus',600,400,r(-5,-5,610,410,HIMMEL,0,0)+wolk((100,90,.8),(510,70,.9))+rathaus(300,344,1.32)+P('M-5 340H605V405H-5Z','#d9d2c0',5)+''.join(L(f'M{a} 344L{(a-300)*1.6+300:.0f} 404',2,'#b8b09c') for a in range(20,600,70))+karl_steht(70,382,.62)+sitzt(530,384,.44,False))
foto('oktoberfest',600,400,r(-5,-5,610,410,HIMMEL,0,0)+wolk((300,60,.8),(560,110,.7))+achterbahn(445,336,1.18)+P('M-5 330H605V405H-5Z','#a9d977',5)+riesenrad(150,338,1.62,12)+zelt(300,372,1.1)+zelt(420,384,.9,BLAU)+breze(530,378,.8))
foto('tierpark',600,400,r(-5,-5,610,410,HIMMEL,0,0)+wolk((120,70,.8),(430,60,1))+P('M-5 250Q120 220 280 244T605 236V405H-5Z','#7cb95a',0)+baum(70,276,1.7)+baum(540,270,1.8,'#6aa84f','#83bf5f')+baum(470,262,1.2)+P('M-5 290Q300 268 605 290V405H-5Z','#dcc48c',5)+elefant(290,366,1.5)+karl_steht(500,386,.62,'zeigt',True)+''.join(L(f'M{a} 404V330',7)+L(f'M{a} 404V330',3.4,HOLZ) for a in(20,60,100))+L('M0 350H120',7)+L('M0 350H120',3.4,HOLZ))
foto('arena',600,400,r(-5,-5,610,410,'#22365c',0,0)+''.join(ci(a,c,2.2,'#fff',0) for a,c in((40,40),(120,84),(210,36),(300,70),(390,30),(470,86),(560,44),(580,130),(20,140)))+P('M-5 300H605V405H-5Z','#3f7a4a',5)+arena(300,316,2.1,'#e8483b','#f7938a')+P('M190 404L262 320H338L410 404Z','#c3ccd1',4)+ci(470,372,17,'#fff',4)+P('M470 363l8 6-3 9h-10l-3-9Z','#111',0))
# Stadtplan: Lage nur ungefaehr. Norden ist oben.
b=r(-5,-5,810,460,'#eef3df',0,0)+P('M300 455C330 400 380 380 392 330S420 250 452 214 520 150 540 90 560 30 556-5H592C594 40 574 110 548 160S492 240 470 272 440 340 420 380 372 420 352 455Z','#8ed6f8',0)
b+=P('M452 196C470 168 520 130 526 84S520 50 508 60 478 128 440 176Z','#a9d977',3.4)+P('M236 108Q300 84 330 112T316 160Q262 172 240 146Z','#a9d977',3.4)+P('M268 140Q292 128 312 140T290 154Z','#8ed6f8',2.4)
for d in('M-5 300Q200 262 392 240T805 196','M360-5Q392 120 400 230T330 455','M140-5Q180 120 260 190T400 238','M-5 180Q140 190 252 222T398 240','M402 240Q520 300 660 330T805 380'):b+=L(d,9,'#c9c2ae')+L(d,5.5,'#fff')
b+=f'<ellipse cx="398" cy="238" rx="250" ry="142" fill="none" stroke="#c9c2ae" stroke-width="11"/><ellipse cx="398" cy="238" rx="250" ry="142" fill="none" stroke="#ffe9a8" stroke-width="7"/>'
b+=ci(400,238,33,'#f7e3c4',3.4)
def halo(x,y,s,g,c='#111'):return re.sub(r'stroke-width="(\d+)"',lambda m:f'stroke-width="{int(m[1])*2}"',txt(x,y,s,g,c,'#fff'),count=1)
def ort(x,y,n,dx=0,dy=31):return P(f'M{x} {y}C{x-15} {y-17} {x-13} {y-33} {x} {y-33}S{x+15} {y-17} {x} {y}Z',ROT,3.2)+ci(x,y-21,4.4,'#fff',2)+halo(x+dx,y+dy-8,n,19)
b+=ort(400,238,'Marienplatz')+ort(318,292,'Theresienwiese',-10)+ort(290,134,'Olympiapark',0)+ort(448,366,'Tierpark Hellabrunn',12)+ort(470,52,'Allianz Arena',-76,0)+ort(484,150,'Englischer Garten',100,2)+ort(110,206,'Schloss Nymphenburg',0)
b+=txt(700,52,'München',34,BLAU)+L('M744 92V132',5)+P('M744 78L734 98H754Z','#111',2)+txt(744,154,'Norden',16)+txt(612,30,'Isar',18,BLAU)
foto('stadtplan',800,450,b)
foto('karl',400,400,r(-5,-5,410,410,'#ffe9a8',0,0)+P('M-5 330Q200 310 405 330V405H-5Z','#7cb95a',5)+karl_steht(200,372,1.9,'koffer'))
# Karls eigene Bilder fuer die Beispiel-Praesentation
def berg(x,y,b,h,c='#a3b7c2'):return P(f'M{x-b} {y}L{x-b*.2:.0f} {y-h}L{x} {y-h*.86:.0f}L{x+b*.16:.0f} {y-h*.93:.0f}L{x+b} {y}Z',c,5)+P(f'M{x-b*.44:.0f} {y-h*.7:.0f}L{x-b*.2:.0f} {y-h}L{x} {y-h*.86:.0f}L{x+b*.16:.0f} {y-h*.93:.0f}L{x+b*.4:.0f} {y-h*.66:.0f}L{x+b*.2:.0f} {y-h*.72:.0f}L{x} {y-h*.6:.0f}L{x-b*.2:.0f} {y-h*.72:.0f}Z','#fff',3.4)
foto('murmelwiese',600,400,r(-5,-5,610,410,HIMMEL,0,0)+wolk((90,60,.8),(520,80,.9))+berg(440,300,230,250,'#b9c9d2')+berg(190,310,240,230)+P('M-5 296Q160 256 330 290T605 280V405H-5Z','#7cb95a',5)+''.join(ci(a,c,5,f_,2)+L(f'M{a} {c+5}v12',2.6,'#3f7a4a') for a,c,f_ in((60,350,'#fff'),(110,376,GOLD),(300,382,'#fff'),(470,370,ROSA),(550,350,'#fff'),(400,340,GOLD)))+karl_steht(210,372,1.05)+karl_steht(360,350,.7)+karl_(500,346,.55))
foto('winterschlaf',600,400,r(-5,-5,610,410,'#b9d6e8',0,0)+''.join(ci(a,c,4,'#fff',0) for a,c in((60,40),(130,90),(220,30),(300,80),(390,40),(470,96),(540,50),(170,130),(430,140),(30,120)))+P('M-5 190Q150 130 320 170T605 160V405H-5Z','#fff',5)+P('M-5 230Q150 176 320 212T605 200V405H-5Z','#9a6b43',5)+L('M470 178Q500 250 420 290',58)+L('M470 178Q500 250 420 290',48,'#5b3a26')+f'<ellipse cx="300" cy="308" rx="190" ry="72" fill="#5b3a26" stroke="#111" stroke-width="5"/>'+P('M130 346Q300 400 470 346L440 366Q300 404 160 366Z','#e0c878',4)+karl_(300,356,1.05)+ci(210,295,8.5,KF,0)+L('M202 295Q210 301 218 294',3)+txt(236,268,'Z',30,'#fff')+txt(268,250,'Z',22,'#fff')+txt(292,240,'z',16,'#fff'))
foto('tram',266,138,tramfigur(),4,True)

# ---------- Bilder zu den Erklaerungen ----------
def kasten(x,y,w,h,s='',g=15,c='#111'):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="none" stroke="{c}" stroke-width="2.4" stroke-dasharray="6 4"/>'+(txt(x+w/2,y+h/2+g*.36,s,g,c) if s else '')
def liste(x,y,w,n=3,d=15,c='#5a666c'):return ''.join(ci(x,y+i*d,2.8,'#111',0)+L(f'M{x+9} {y+i*d}h{w-(i%2)*w*.25:.0f}',4,c) for i in range(n))
berge=lambda x,y,k:Gr(f'translate({x} {y}) scale({k})',P('M0 0L26-40 40-20 56-46 90 0Z','#8aa1b0',4)+ci(14,-42,7,GOLD,3))
b=''
for x,y,n,f_,i in((4,4,'Titelfolie','#1a6fb8',kasten(26,34,170,34,'Titel',19,'#fff')+kasten(26,78,170,22,'Untertitel',14,'#fff')),
 (270,4,'Titel und Inhalt','#fff',kasten(16,12,190,26,'Titel',16)+kasten(16,46,190,68)+liste(32,62,120)),
 (4,176,'Zwei Inhalte','#fff',kasten(16,12,190,26,'Titel',16)+kasten(16,46,90,68)+liste(30,62,50)+kasten(116,46,90,68)+berge(128,106,.72)),
 (270,176,'Nur Titel','#fff',kasten(16,12,190,26,'Titel',16))):
    b+=Gr(f'translate({x} {y})',r(0,0,222,126,f_,6,4)+i+txt(111,150,n,18))
grafik('i17-layouts',496,334,b,'informatik')
def blatt_(x,y,s,f_='#fff',w=76,h=50):return Gr(f'translate({x} {y})',r(0,0,w,h,f_,5,4)+(txt(w/2,h/2+8,s,22) if s else ''))
b=''.join(blatt_(4+i*92,96,str(i+1),w=64) for i in range(4))+''.join(P(f'M{75+i*92} 114l14 7-14 7Z',ROT,2.8) for i in range(3))+txt(174,182,'Reihe',22)
def hinher(x,y,u,v):return L(f'M{x} {y}L{u} {v}',9)+L(f'M{x} {y}L{u} {v}',4,ROT)+''.join(Gr(f'translate({p} {q}) rotate({math.degrees(math.atan2(d,c)):.0f})',P('M3 0L-9-8V8Z',ROT,2.8)) for p,q,c,d in((u,v,u-x,v-y),(x,y,x-u,y-v)))
b+=Gr('translate(400 4)',''.join(blatt_(x,y,s) for x,y,s in((0,0,'A'),(236,0,'B'),(0,176,'C'),(236,176,'D')))
 +r(104,78,104,70,'#eef3df',5,4)+L('M158 80Q146 110 164 146',8,'#8ed6f8')+''.join(ci(a,c,5.5,ROT,2.4) for a,c in((126,98),(186,100),(130,128),(188,130)))
 +hinher(70,58,96,76)+hinher(242,58,216,76)+hinher(70,168,96,150)+hinher(242,168,216,150)+txt(156,222,'Stern',22))
grafik('i17-wege',716,234,b,'informatik')
FI=((76,196,'Was?',GOLD,34,166),(116,92,'Wer?','#8ed6f8',92,54),(176,66,'Wo?','#9fd36a',176,30),(236,88,'Wann?',ROSA,262,52),(284,142,'Wie frei?','#cdbcf3',322,112))
W0=((134,250),(146,220),(178,214),(208,220),(226,246))
b=''.join(L(f'M{a} {c}L{x} {y}',49) for (x,y,*_),(a,c) in zip(FI,W0))+P('M112 226Q180 180 250 226L238 316Q180 344 130 316Z','#f4c39a',14)
b+=''.join(L(f'M{a} {c}L{x} {y}',39,'#f4c39a') for (x,y,*_),(a,c) in zip(FI,W0))+P('M112 226Q180 180 250 226L238 316Q180 344 130 316Z','#f4c39a',0)+L('M146 262Q182 240 218 260',3.4,'#c98a5a')+P('M122 306H246V344H122Z','#1a6fb8',5)
b+=''.join(ci(x,y,15,c,3.4)+txt(x,y+7,str(i+1),19)+txt(tx,ty,n,21) for i,(x,y,n,c,tx,ty) in enumerate(FI))
grafik('i17-hand',372,344,b,'informatik')

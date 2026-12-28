# Titelbilder, Zeichnungen und fertige Fotos fuer Modul 2.8.1
import os,math,re,cv2,numpy as np;os.chdir('/home/claude/lernwebseite')
_q=open('/home/claude/bilder19.py').read().split('\n');exec('\n'.join(_q[:next(i for i,z in enumerate(_q) if z.startswith('sv='))]))
sv=lambda n,b:save(f'i281-{n}',b)
INK='#111'
def birne(x,y,an):return (''.join(L(f'M{x+38*math.cos(a):.0f} {y+38*math.sin(a):.0f}L{x+47*math.cos(a):.0f} {y+47*math.sin(a):.0f}',4,'#ffd21f') for a in(-2.6,-2.05,-1.57,-1.1,-.55)) if an else '')+ci(x,y,30,'#ffd21f' if an else '#5d6b86',4)+L(f'M{x-8} {y+6}L{x-4} {y-8} {x} {y+2} {x+4} {y-8} {x+8} {y+6}',2.5)+r(x-12,y+26,24,18,'#aab4bf',3,3)
maus=lambda x,y,s=1,c='#fff':Gr(f'translate({x} {y}) scale({s})',P('M0 0L0 36L9 28L15 42L22 39L16 25L28 24Z',c,3.6))
griff=lambda x,y,a=11:r(x-a/2,y-a/2,a,a,'#fff',1,3)
rahmen=lambda x,y,w,h:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="#1766b0" stroke-width="3" stroke-dasharray="8 6"/>'+''.join(griff(x+i*w/2,y+j*h/2) for i in(0,1,2) for j in(0,1,2) if (i,j)!=(1,1))
raute=lambda x,y,a=13,c='#ffd21f':Gr(f'rotate(45 {x} {y})',r(x-a/2,y-a/2,a,a,c,1,3))
quad=lambda x,y,a=13,c='#ffd21f':r(x-a/2,y-a/2,a,a,c,1,3)
kreisg=lambda x,y,c='#8ed6f8':ci(x,y,7,c,3)
stift=lambda x,y,w,s=1,c='#ffd21f':Gr(f'translate({x} {y}) rotate({w}) scale({s})',r(-9,-78,18,64,c,2,4)+P('M-9-14L0 6L9-14Z','#ffe0c2',4)+P('M-3-1L0 6L3-1Z','#111',2)+r(-9,-90,18,13,'#f28ba8',3,4))
def sternp(x,y,R,ri,n=5,w=0):return 'M'+'L'.join(f'{x+(R if i%2==0 else ri)*math.sin(w+math.pi*i/n):.1f} {y-(R if i%2==0 else ri)*math.cos(w+math.pi*i/n):.1f}' for i in range(2*n))+'Z'
berg=lambda x,y,s=1,c='#3e6f8e':Gr(f'translate({x} {y}) scale({s})',P('M-70 40L-22-38L4 0L22-22L72 40Z',c,4.5)+P('M-22-38L-3-9L-15-14L-23-2L-34-17Z','#fff',3.5))
def tasse(x,y,s,innen):
    return Gr(f'translate({x} {y}) scale({s})',f'<ellipse cx="0" cy="66" rx="112" ry="26" fill="#a83a1f" stroke="#111" stroke-width="5"/>'+P('M70 0Q112-4 108 24T66 42',w=15)+P('M70 0Q112-4 108 24T66 42',w=6,s='#c9472a')+P('M-76-28Q-74 58-36 68H36Q74 58 76-28Z','#c9472a',5)+f'<ellipse cx="0" cy="-28" rx="76" ry="27" fill="#fff" stroke="#111" stroke-width="5"/>'+innen)
# 1 Herz: links Pixel, rechts glatt
Z=["..rrr....rrr..",".rrrrr..rrrrr.",".rrrrrrrrrrrr.",".rrrrrrrrrrrr.",".rrrrrrrrrrrr.","..rrrrrrrrrr..","...rrrrrrrr...","....rrrrrr....",".....rrrr.....","......rr......"]
k=15;x0,y0=195-7*k,84
px=''.join(f'<rect x="{x0+i*k}" y="{y0+j*k}" width="{k}" height="{k}" fill="{"#e8483b" if (i+j)%2 else "#f2685c"}" stroke="#111" stroke-width="1.6"/>' for j,z in enumerate(Z) for i,c in enumerate(z[:7]) if c=='r')
rand='';
for j,z in enumerate(Z):
    for i,c in enumerate(z[:7]):
        if c!='r':continue
        for a,b,p in((-1,0,f'M{x0+i*k} {y0+j*k}v{k}'),(0,-1,f'M{x0+i*k} {y0+j*k}h{k}'),(0,1,f'M{x0+i*k} {y0+(j+1)*k}h{k}')):
            n=(Z[j+b][i+a] if 0<=j+b<len(Z) and 0<=i+a<14 else '.')
            if n!='r':rand+=p
sv(1,strahl('#ffe39a','#ffeebb')+px+L(rand,5)+P(f'M195 {y0+30}C205 {y0-14} 300 {y0-16} 300 {y0+50}C300 {y0+90} 240 {y0+116} 195 {y0+150}Z','#e8483b',5)+L('M282 118Q268 100 246 104',6,'#fff')+L(f'M195 76V240',4,INK,'stroke-dasharray="10 8"'))
# 2 Lupe ueber dem Boot
def boot(x,y,s):return Gr(f'translate({x} {y}) scale({s})',P('M146 26h7v122h-7z','#7a4a21',3)+P('M160 32q58 42 66 98q-34 10-66 6z','#e8483b',4)+P('M140 44v90q-32 4-58-6q18-50 58-84z','#fff',4)+P('M70 146h168q-10 34-40 40h-92q-26-8-36-40z','#8a3d12',4))
pix=[(0,0,'#e8483b'),(1,0,'#bfe6fb'),(2,0,'#bfe6fb'),(3,0,'#bfe6fb'),(0,1,'#e8483b'),(1,1,'#e8483b'),(2,1,'#d9a5a5'),(3,1,'#bfe6fb'),(0,2,'#e8483b'),(1,2,'#e8483b'),(2,2,'#e8483b'),(3,2,'#d9a5a5'),(0,3,'#c93c30'),(1,3,'#e8483b'),(2,3,'#e8483b'),(3,3,'#e8483b')]
sv(2,W('#cdeedd')+Gr('rotate(-4 140 160)',r(30,82,214,152,'#fff',4,5)+r(42,94,190,118,'#bfe6fb',2,3.5)+P('M42 184q24-10 48 0t48 0 48 0 46 0v28H42Z','#2f7fb5',3)+boot(38,84,.66))+L('M306 196L350 244',20)+L('M306 196L350 244',10,'#c98a4b')+f'<clipPath id="l"><circle cx="262" cy="150" r="58"/></clipPath><g clip-path="url(#l)">'+''.join(f'<rect x="{204+i*29}" y="{92+j*29}" width="29" height="29" fill="{c}" stroke="#fff" stroke-width="1.5"/>' for i,j,c in pix)+'</g>'+ci(262,150,58,'none',9))
# 3 Lichtkreise und Farbtopf
sv(3,W('#2b3357')+'<g style="mix-blend-mode:normal"><circle cx="118" cy="128" r="46" fill="#ff2a2a"/><circle cx="92" cy="176" r="46" fill="#1fd23b"/><circle cx="146" cy="176" r="46" fill="#2a5bff"/>'+'<clipPath id="ca"><circle cx="118" cy="128" r="46"/></clipPath><clipPath id="cb"><circle cx="92" cy="176" r="46"/></clipPath><g clip-path="url(#ca)"><circle cx="92" cy="176" r="46" fill="#ffe92a"/><circle cx="146" cy="176" r="46" fill="#ff4df0"/></g><g clip-path="url(#cb)"><circle cx="146" cy="176" r="46" fill="#35f0ff"/><g clip-path="url(#ca)"><circle cx="146" cy="176" r="46" fill="#fff"/></g></g></g>'+''.join(ci(x,y,46,'none',4) for x,y in((118,128),(92,176),(146,176)))
 +''.join(Gr(f'translate({x} {y}) rotate({w})',P('M-20-26H20L16 26H-16Z',c,4.5)+f'<ellipse cx="0" cy="-26" rx="20" ry="7" fill="{d}" stroke="#111" stroke-width="4.5"/>') for x,y,w,c,d in((236,196,-6,'#fff','#00aeef'),(286,200,4,'#fff','#ec008c'),(336,192,8,'#fff','#ffe000')))+Gr('translate(300 128) rotate(38)',r(-5,-46,10,54,'#c98a4b',4,4)+r(-9,6,18,12,'#9aa7b0',2,4)+P('M-9 18H9Q10 36 0 46-10 36-9 18Z','#8a5bd0',4)))
# 4 Foto vorher und nachher
def katze(x,y,s,c1,c2,c3,w):
    return Gr(f'translate({x} {y}) scale({s})',P('M-40-8L-44-50L-16-32Q0-38 16-32L44-50L40-8Q46 30 0 38-46 30-40-8Z',c1,4.5)+P('M-6 18Q0 24 6 18L0 13Z',c3,3)+L('M0 22V28M-8 32Q0 34 8 32',3)+''.join(f'<ellipse cx="{q}" cy="-2" rx="10" ry="12" fill="{c2}" stroke="#111" stroke-width="3.5"/><ellipse cx="{q}" cy="-2" rx="3" ry="9" fill="#111"/>' for q in(-18,18))+L('M-22 18L-56 12M-22 24L-54 28M22 18L56 12M22 24L54 28',2.6,w)+L('M-8-30V-18M0-32V-16M8-30V-18',4))
sv(4,W('#f7d7c4')+r(56,82,278,152,'#fff',5,5)+f'<clipPath id="v"><rect x="68" y="94" width="127" height="128"/></clipPath><clipPath id="n"><rect x="195" y="94" width="127" height="128"/></clipPath><g clip-path="url(#v)">'+W('#36406b')+katze(195,160,1.62,'#5b5a74','#6d7a63','#54415a','#8f95b8')+P('M60 230Q60 176 100 184 132 192 126 236Z','#8a6d86',4)+'</g><g clip-path="url(#n)">'+W('#a7dcf5')+katze(195,160,1.62,'#f0a860','#9ee04f','#e8736b','#fff')+'</g>'+r(68,94,254,128,'none',2,4)+L('M195 90V226',6,'#fff')+L('M195 90V226',2.5)+ci(195,226,14,'#ffd21f',4.5)+L('M190 220L184 226L190 232M200 220L206 226L200 232',3.2))
# 5 Weltall in der Tasse
stars=''.join(P(sternp(x,y,R,R*.35,4),c,0) for x,y,R,c in((-40,-34,8,'#fff'),(-10,-24,6,'#ffd21f'),(22,-36,9,'#fff'),(46,-26,6,'#ff9ad0'),(4,-42,5,'#8ed6f8')))
sv(5,W('#e8c39a')+''.join(L(f'M0 {y}Q120 {y+d} 210 {y}T390 {y+d}',3,'#c79a62') for y,d in((92,8),(124,-7),(160,9),(200,-8),(234,7)))+tasse(168,152,1.05,'<ellipse cx="0" cy="-25" rx="65" ry="20" fill="#1c1f4a" stroke="#111" stroke-width="4"/>'+stars+Gr('translate(16 -22) rotate(-18)','<ellipse cx="0" cy="0" rx="24" ry="6" fill="none" stroke="#c9a8ff" stroke-width="4"/>'))+Gr('translate(326 170)',P('M-30 38H30V52H-30Z','#4a5568',4.5)+P('M-11 38Q-9 12-14 4A17 17 0 1 1 14 4Q9 12 11 38Z','#8a5bd0',4.5))+Gr('translate(250 98) rotate(28)',P('M-11 26V-4Q-11-26 0-36Q11-26 11-4V26Z','#fff',4)+P('M-11 8L-22 28H-11ZM11 8L22 28H11Z','#e8483b',4)+ci(0,-8,5,'#8ed6f8',3)+P('M-6 28Q0 48 6 28Z','#ffb81c',3.5)))
# 6 Formen mit Auswahlrahmen
sv(6,W('#dbe6ff')+''.join(L(f'M{x} 0V251',1.4,'#b3c6ee') for x in range(15,390,30))+''.join(L(f'M0 {y}H390',1.4,'#b3c6ee') for y in range(11,251,30))+r(42,120,96,96,'#1f86d6',2,5)+ci(195,158,54,'#ffb81c',5)+P(sternp(312,162,60,27),'#e8483b',5)+rahmen(135,98,120,120)+maus(246,206,1.05))
# 7 Fliesen
def fl(x,y,a):
    v=a*.35
    return f'<rect x="{x}" y="{y}" width="{a}" height="{a}" fill="#123a7a"/>'+f'<path d="M{x} {y}h{v}a{v} {v} 0 0 1-{v} {v}zM{x+a} {y}v{v}a{v} {v} 0 0 1-{v}-{v}zM{x+a} {y+a}h-{v}a{v} {v} 0 0 1 {v}-{v}zM{x} {y+a}v-{v}a{v} {v} 0 0 1 {v} {v}z" fill="#ffe14d"/>'+f'<circle cx="{x+a/2}" cy="{y+a/2}" r="{a*.15}" fill="#8ed6f8"/>'
bl=''.join(Gr(f'rotate({i*45})','<ellipse cx="0" cy="-34" rx="14" ry="30" fill="#f28ba8" stroke="#111" stroke-width="4"/>') for i in range(8))+ci(0,0,17,'#ffb81c',4)
sv(7,''.join(fl(i*65,-9+j*65,65) for i in range(6) for j in range(4))+ci(195,160,84,'#fff',5)+Gr('translate(195 160) scale(1.12)',bl))
# 8 Auto aus Kurven
auto='M52 206Q48 172 78 168L112 164C138 118 226 112 262 160C304 162 338 172 338 206Z'
sv(8,strahl('#d6f0c4','#e4f7d6')+P(auto,'#e8483b',5.5)+P('M130 162C146 138 172 134 184 134V162ZM196 134C222 134 236 146 246 162H196Z','#dff3fd',4)+ci(112,206,24,'#2b3340',5)+ci(112,206,9,'#c9d0d4',3)+ci(278,206,24,'#2b3340',5)+ci(278,206,9,'#c9d0d4',3)+L('M130 104L112 164L98 184M226 92L262 160L276 186',3,'#1766b0')+raute(112,164)+raute(262,160)+kreisg(130,104)+kreisg(98,184)+kreisg(226,92)+kreisg(276,186)+maus(230,97,.9)+L('M30 230H360',5))
# 9 Formen-Rechnung: Mond
mond='M103 100A52 52 0 1 0 146 172A44 44 0 0 1 103 100Z'
sv(9,W('#3a3f78')+ci(76,150,48,'#ffd21f',5)+txt(143,166,'−',46,'#fff')+f'<circle cx="206" cy="150" r="40" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>'+txt(264,166,'=',46,'#fff')+Gr('translate(14 0)',P('M322 107A45 45 0 1 0 358 174A38 38 0 0 1 322 107Z','#ffd21f',5))+''.join(P(sternp(x,y,R,R*.38),'#fff',0) for x,y,R in((40,92,5),(140,226,6),(232,92,5),(300,222,5),(170,86,3.5))))
# 10 Eule: links Bleistift, rechts farbig
g='M0-82C-26-84-50-98-68-122C-66-84-84-52-84 4C-84 72-58 128 0 130'
def eule(voll):
    f=('#8a5a2b','#e2b070','#fff','#111','#f58220') if voll else ('#fff',)*5;s='#111' if voll else '#6b7276';w=5 if voll else 3
    b=g+'C58 128 84 72 84 4C84-52 66-84 68-122C50-98 26-84 0-82Z'
    return P(b,f[0],w,s)+f'<ellipse cx="0" cy="72" rx="46" ry="48" fill="{f[1]}" stroke="{s}" stroke-width="{w-1}"/>'+''.join(ci(q*34,-30,31,f[2],w,s)+ci(q*28,-28,13,f[3],w-1,s) for q in(-1,1))+P('M0 24L-14-4H14Z',f[4],w-1,s)
sv(10,W('#f3ead6')+'<clipPath id="li"><rect x="0" y="0" width="195" height="251"/></clipPath><clipPath id="re"><rect x="195" y="0" width="195" height="251"/></clipPath>'+f'<rect x="195" y="0" width="195" height="251" fill="#9fdcc0"/><g clip-path="url(#li)">'+Gr('translate(195 176) scale(.72)',eule(False)+L('M-70 40L-52 56M-74 20L-54 38M-60 66L-44 78',3,'#9aa2a6'))+'</g><g clip-path="url(#re)">'+Gr('translate(195 176) scale(.72)',eule(True))+'</g>'+L('M195 78V248',3.5,INK,'stroke-dasharray="9 7"')+stift(120,176,-38,.98)+quad(255.5,179,13)+raute(244,88))
# 11 Skizzen auf der Serviette
def feld(x,y,i):return r(x,y,66,56,'#fff',3,3.5)+Gr(f'translate({x+33} {y+28})',i)
sv(11,W('#ffd9a8')+tisch(226,'#d99a5b')+Gr('rotate(-3 160 160)',P('M30 82H262L268 236H26Z','#fffdf6',4.5)+feld(44,92,L('M-20 14L-6-12L4 4L10-4L20 14Z',4))+feld(118,92,ci(0,0,17,'none',4)+L('M-10 4Q0 14 10 4M-6-5v1M6-5v1',4))+feld(192,92,L('M0 18V2M0 4Q-18 0-12-16Q0-24 12-14Q18 2 0 4',4))+feld(44,160,L(sternp(0,0,19,8),4))+feld(118,160,L('M-20 12V-8Q-8-14 0-6Q8-14 20-8V12Q8 6 0 14Q-8 6-20 12ZM0-6V14',4))+feld(192,160,L('M-16 16V-4L0-18L16-4V16ZM-5 16V4H5V16',4))+ci(77,120,34,'none',4,'#e8483b'))+birne(320,136,1)+stift(296,226,64,.8,'#4fc0f5'))
# 12 Bildschirm mit Logo im Bau
sv(12,W('#cfe0ff')+tisch(230,'#8fa3d6')+r(66,80,258,142,'#2b3340',9,5)+r(76,90,238,122,'#fff',3,3)+r(176,222,38,10,'#9aa7b0',2,4)+r(76,90,22,122,'#e9edf2',0,3)+''.join(q for q in(P('M83 98l8 7-4 .5 2 5-2 1-2-5-2.500 3z',INK,0),r(82,118,10,8,'#fff',1,2.5),ci(87,138,5.5,'#fff',2.5),P(sternp(87,156,7,3),'#fff',2.2),L('M82 178Q84 168 92 168',2.6)))+ci(205,152,50,'#1f4f8f',4)+'<clipPath id="kr"><circle cx="205" cy="152" r="48"/></clipPath><g clip-path="url(#kr)">'+Gr('translate(205 158) scale(.62)',P('M-80 46L-22-38L4 0L22-22L84 46Z','#fff',5))+'</g>'+ci(236,124,9,'#ffb81c',3)+rahmen(153,100,104,104)+raute(192,135,11)+raute(218,145,11)+maus(224,152,.8))
# 13 Logo auf Sachen
def lg(x,y,s,c='#1f4f8f',m='#fff'):return Gr(f'translate({x} {y}) scale({s})',ci(0,0,50,c,5/s**.5)+P('M-32 18L-9-20L4 2L11-7L34 18Z',m,0)+ci(16,-22,7,'#ffb81c' if c!='#fff' else '#111',0))
sv(13,strahl('#ffd0dc','#ffdfe7')+P('M64 104L98 86Q116 104 134 86L168 104L156 138L142 132V226H90V132L76 138Z','#2b3340',5)+lg(116,156,.42,'#1f4f8f')+handy(196,92,72,138,'#fff')+lg(232,136,.44)+L('M214 176H250M214 188H242',4,'#9aa7b0')+Gr('translate(326 164) rotate(24)',r(-15,-62,30,96,'#ffd21f',9,4.5)+P('M-15 34L0 60L15 34Z','#c9d0d4',4)+lg(0,-8,.2)+L('M15-52H24V-14',5)))
# 14 Galerie
bl2=lambda x,y,b,w=0:Gr(f'rotate({w} {x} {y})',r(x-37,y-32,74,64,'#fff',2,4.5)+b)
sv(14,W('#e4d8f7')+bl2(82,118,lg(82,118,.46),-3)+bl2(195,114,ci(195,114,24,'#3f9b46',4)+P('M195 128V108M195 116Q180 112 184 100Q195 92 206 100Q210 112 195 116','#8ed32b',3.5),2)+bl2(308,118,P('M283 104Q296 98 308 106Q320 98 333 104V134Q320 128 308 136Q296 128 283 134Z','#e8483b',4)+L('M308 106V136',3.5),-2)+kopf(92,208,kurz(92,208),'#4fc0f5')+kopf(168,204,lang(168,204),'#e0527a')+kopf(244,206,kurz(244,206,'#8a4b1f'),'#8ed32b')+''.join(P(sternp(x,y,9,4),c,2.5) for x,y,c in((132,178,'#ffd21f'),(208,172,'#ffd21f'),(290,186,'#ffd21f'))))

# ---------- Zeichnungen fuer Schritte und Arbeitsblaetter ----------
def svg(n,b,h,i):open(f'bilder/informatik/i281-{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}"><g stroke-linecap="round" stroke-linejoin="round">{i}</g></svg>\n')
T=lambda x,y,s,g=17,a='middle',c='#111':f'<text x="{x}" y="{y}" font-family="Poppins,Verdana,sans-serif" font-weight="700" font-size="{g}" text-anchor="{a}" fill="{c}">{s}</text>'
def knoten(mit):
    b='<path d="M60 230C90 90 190 60 260 120C330 180 420 190 460 70" fill="none" stroke="#1766b0" stroke-width="7"/>'+L('M60 230L90 90M190 60L330 180M460 70L420 190',3,'#1766b0')+raute(60,230,20)+quad(260,120,20)+raute(460,70,20)+ci(90,90,9,'#8ed6f8',3)+ci(190,60,9,'#8ed6f8',3)+ci(330,180,9,'#8ed6f8',3)+ci(420,190,9,'#8ed6f8',3)
    if mit:b+=T(60,268,'Ecke')+T(284,112,'runder Knoten',17,'start')+T(76,74,'Griff',17,'middle')+T(330,212,'Griff')+T(190,40,'Griff')+T(420,222,'Griff')+T(460,44,'Ecke')
    return b
svg('knoten',520,280,knoten(1));svg('knoten-leer',520,280,knoten(0))
U=[('M130 40A80 80 0 1 0 186 158A66 66 0 0 1 130 40Z',),('M250 190C240 90 320 30 420 30C430 120 360 200 250 190Z',),('M470 110C470 60 520 40 575 48C640 56 660 90 650 130C642 176 590 190 540 180C496 172 470 150 470 110Z',)]
grund=''.join(P(u[0],'#e3f0dc',4) for u in U)
svg('umrisse',690,220,grund)
svg('umrisse-loesung',690,220,grund+raute(130,40,18)+raute(186,158,18)+quad(42.5,125,18)+quad(111,116,18)+raute(250,190,18)+raute(420,30,18)+quad(470,110,18)+quad(560,46,18)+quad(652,112,18)+quad(556,182,18))
svg('halb-umriss',360,540,Gr('translate(-110 -30)',P('M300 130C250 125 200 100 160 50C165 130 130 190 130 300C130 430 180 540 300 545Z','#f3ead6',5)+L('M300 60V560',2.5,'#c8102e','stroke-dasharray="10 8"')))
# Koordinatensystem: Loesung zu "Zeichne nach Plan"
g=''.join(L(f'M{x*20} 0V240',1.2,'#a9bac6') for x in range(21))+''.join(L(f'M0 {y*20}H400',1.2,'#a9bac6') for y in range(13))+''.join(T(x*20,-8,x*10,11) for x in range(0,21,2))+''.join(T(-8,y*20+4,y*10,11,'end') for y in range(0,13,2))
svg('plan',452,270,Gr('translate(32 24)',g+ci(80,80,40,'#ffd21f99',4)+r(160,40,120,80,'#8ed6f899',0,4)+ci(320,160,60,'#f28ba899',4)+r(40,160,160,60,'#b9e38c99',0,4)))
F=[(2,1),(3,1),(1,2),(4,2),(4,3),(1,3),(2,4),(3,4),(5,5),(6,5),(4,6),(6,6),(5,7),(3,8),(2,7),(1,8),(7,2),(7,3),(6,3),(7,8),(6,8)]
svg('symmetrie',484,304,Gr('translate(2 2)',''.join(f'<path d="M{x*30} {y*30}h30v30h-30z" fill="{c}"/>' for a,b in F for x,y,c in((a,b,'#8fbf7f'),(15-a,b,'#c9e3bd')))+''.join(L(f'M{x*30} 0V300',1.2,'#a9bac6') for x in range(17))+''.join(L(f'M0 {y*30}H480',1.2,'#a9bac6') for y in range(11))+L('M240 0V300',4,'#c8102e')))
# Formen-Rechnung: vier Felder
Q='M10 10H110V110H10Z';KR=(110,110,50)
def feld4(voll):
    o=''
    for i,(t,art) in enumerate((('A und B vereinigt','plus'),('A ohne B','minus'),('B ohne A','minus2'),('nur, wo A und B liegen','schnitt'))):
        k=f'<circle cx="110" cy="110" r="50"';f='#8ed6f8'
        b=f'<clipPath id="q{i}"><path d="{Q}"/></clipPath><mask id="m{i}"><rect width="180" height="180" fill="#fff"/>{k} fill="#000"/></mask><mask id="o{i}"><rect width="180" height="180" fill="#fff"/><path d="{Q}" fill="#000"/></mask>'
        if voll:b+={'plus':f'<path d="{Q}" fill="{f}"/>{k} fill="{f}"/>','minus':f'<path d="{Q}" fill="{f}" mask="url(#m{i})"/>','minus2':f'{k} fill="{f}" mask="url(#o{i})"/>','schnitt':f'{k} fill="{f}" clip-path="url(#q{i})"/>'}[art]
        b+=f'<path d="{Q}" fill="none" stroke="#111" stroke-width="3"/>{k} fill="none" stroke="#111" stroke-width="3"/>'+T(34,38,'A',18)+T(140,146,'B',18)+T(86,186,t,14.5)
        o+=Gr(f'translate({10+i*186} 6)',b)
    return o
svg('rechnung',750,205,feld4(0));svg('rechnung-loesung',750,205,feld4(1))
# ---------- Fertige Fotos ----------
Wk='bilder/werkstatt/';katze_=cv2.imread(Wk+'katze.jpg').astype(np.float32);kaf=cv2.imread(Wk+'kaffee.jpg').astype(np.float32);al=cv2.imread(Wk+'weltall.jpg').astype(np.float32)
m=np.zeros(katze_.shape[:2],np.uint8);cv2.ellipse(m,(171,116),(32,28),8,0,360,255,-1,cv2.LINE_AA);cv2.ellipse(m,(319,137),(21,25),0,0,360,255,-1,cv2.LINE_AA);m=cv2.GaussianBlur(m,(0,0),1.6).astype(np.float32)[...,None]/255
gr=(katze_@np.array([.114,.587,.299],np.float32))[...,None];cv2.imwrite('bilder/informatik/i281-katzenauge.jpg',(katze_*m+gr*(1-m)).clip(0,255).astype(np.uint8),[1,88])
m=np.zeros(kaf.shape[:2],np.uint8);cv2.ellipse(m,(286,145),(82,48),3,0,360,255,-1,cv2.LINE_AA);m=cv2.GaussianBlur(m,(0,0),3).astype(np.float32)[...,None]/255
sc=al;cv2.imwrite('bilder/informatik/i281-tasse.jpg',(kaf*(1-m)+sc*m).clip(0,255).astype(np.uint8),[1,88])

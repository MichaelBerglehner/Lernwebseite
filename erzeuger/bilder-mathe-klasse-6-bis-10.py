from ort import *;exec(open(HIER+'bilder-mathe-klasse-5.py').read().split('# 0 Zahlenmonster')[0])
s0=open(HIER+'bilder-mathe-klasse-6-bis-10.py').read()
W=lambda c:f'<rect width="390" height="251" fill="{c}"/>'
def gitter(c='#fff',l='#cfe0ee',k=20):
    return W(c)+P(''.join(f'M{x} 0V251' for x in range(10,390,k))+''.join(f'M0 {y}H390' for y in range(11,251,k)),'none',1.2,l)
L=lambda d,w=3,s='#111',e='':P(d,'none',w,s,e)
dash='stroke-dasharray="7 7"'
def achsen(x0,y0):return L(f'M14 {y0}H378M368 {y0-6} 378 {y0} 368 {y0+6}M{x0} 244V74M{x0-6} 84 {x0} 74 {x0+6} 84',3.5)
def mann(x,y,s=1,arme='M0-40-14-26M0-40 14-28',beine='M0-18-9 0M0-18 9 0'):
    return f'<g transform="translate({x} {y}) scale({s})">'+L('M0-18V-46'+arme+beine,4)+ci(0,-58,12,'#fff',3.5)+ci(-4,-60,1.8,'#111',0)+ci(4,-60,1.8,'#111',0)+L('M-4-54Q0-50 4-54',2)+'</g>'
def bruch(x,y,a,b,s,c='#111'):return txt(x,y-6,a,s,c)+L(f'M{x-s*.42} {y+4}H{x+s*.42}',5,c)+txt(x,y+s*.88,b,s,c)
def iso(x,y,k,c):
    a=k*.87;h=k*.5
    return P(f'M{x} {y}l{a} {-h} {a} {h} {-a} {h}Z',c[0],2.5)+P(f'M{x} {y}l{a} {h}v{k}l{-a} {-h}Z',c[1],2.5)+P(f'M{x+a} {y+h}l{a} {-h}v{k}l{-a} {h}Z',c[2],2.5)
def waage(kipp,li,re_):
    y1,y2=112+kipp,112-kipp
    return P('M150 238H240L214 224H176Z','#7a5a3a')+P('M190 224V104H200V224Z','#b98a55')+L(f'M80 {y1}L195 104 310 {y2}',6)+ci(195,104,7,'#ffd21f')+''.join(L(f'M{x} {y}L{x-44} {y+66}M{x} {y}L{x+44} {y+66}',2)+P(f'M{x-54} {y+66}H{x+54}Q{x+44} {y+88} {x} {y+88}Q{x-44} {y+88} {x-54} {y+66}Z','#9fb3c2')+f for x,y,f in((80,y1,li(80,y1+66)),(310,y2,re_(310,y2+66))))
kiste=lambda x,y,t='x':P(f'M{x-18} {y}v-36h36v36Z','#e2653a')+txt(x,y-8,t,30,'#fff')
gew=lambda x,y,t:P(f'M{x-15} {y}l5-26h20l5 26Z','#5d6b75')+txt(x,y-5,t,19,'#fff')
def haus(x,y):return P(f'M{x} {y}h40v-36l-20-20-20 20Z','#f0c08a')
# ---- Klasse 6
b=W('#4fc0f5')+ci(215,150,96,'#8ed6f8',4,'#fff')+ci(228,138,74,'#b4e4fb',4,'#fff')+ci(243,128,50,'#dcf3ff',4,'#fff')
for x,y,n,z,c in((139,158,'Z',30,'#8a5a00'),(172,150,'N',26,'#0d7a5f'),(188,157,'0',16,'#0d7a5f'),(212,136,'N',28,'#1b44c4'),(246,112,'1',22,'#111'),(270,138,'17',22,'#111'),(244,160,'2',22,'#111'),(214,196,'0',22,'#111'),(150,194,'−1',22,'#111'),(182,226,'−21',22,'#111'),(250,232,'−99',22,'#111')):b+=txt(x,y,n,z,c)
save('gw6',b)
b=W('#9a6a42')+''.join(L(f'M0 {y}H390',2.5,'#7a5030') for y in(50,100,150,200))
def stueck(a0,dx=0,dy=0):
    q=lambda t,r:(250+dx+r*math.cos(math.radians(t)),146+dy+r*math.sin(math.radians(t)));o=''
    for r,c in((100,'#d9913f'),(86,'#ffd45e')):
        x1,y1=q(a0,r);x2,y2=q(a0+45,r);o+=P(f'M{250+dx} {146+dy}L{x1:.0f} {y1:.0f}A{r} {r} 0 0 1 {x2:.0f} {y2:.0f}Z',c)
    for r,t,z in((64,12,10),(66,33,9),(40,23,9)):
        x,y=q(a0+t,r);o+=ci(round(x),round(y),z,'#d8342a',2.5)
    x,y=q(a0+22,56);return o+ci(round(x),round(y),3.5,'#4f9e3a',1.5)
b+=ci(250,146,108,'#c98a4a',4)+''.join(stueck(i*45) for i in range(8) if i!=3)
b+=stueck(135,-34,14)+bruch(62,164,'1','8',60,'#fff')
save('rat',b)
f='M195 128Q230 60 300 78Q340 92 318 138Q300 160 250 158Q306 170 296 208Q280 240 240 226Q208 212 195 172Z'
fl=P(f,'#ff9a2e')+ci(278,112,17,'#ffe14d')+ci(256,192,13,'#8ed6f8')
b=W('#cdeefc')+fl+f'<g transform="translate(390 0) scale(-1 1)">{fl}</g>'+P('M188 120Q195 108 202 120V196Q195 212 188 196Z','#3b2a20')+L('M193 112Q180 92 168 92M197 112Q210 92 222 92')+L('M195 72V248',3,'#c4281c',dash);save('achs',b)
K,X,Y=17,212,176
pl=lambda c,*q:P('M'+'L'.join(f'{X+x*K:.0f} {Y+y*K:.0f}' for x,y in q)+'Z',c)
b=W('#fff')+pl('#00c9a0',(5,-3),(7,-1),(7,-5),(5,-7))+pl('#ff8a1f',(0,0),(8,0),(4,-4))+pl('#5cb8ea',(0,4),(8,4),(4,0))+pl('#23a023',(0,0),(4,0),(0,4))+pl('#1f55e0',(4,0),(8,0),(6,2))+pl('#ffe11f',(8,0),(8,4),(6,2))+pl('#d81bb8',(-6,4),(-3.17,4),(-3.17,1.17),(-6,1.17))+L('M20 244H370',3)
save('fla6',b)
b=W('#e6f1d8');F6=['#ff8a1f','#e53935','#ffffff','#44b81f','#ffd21f','#1e88e5'];R2=random.Random(11);k=46;ax,ay=k*.87,k*.5;ox,oy=195,40
for i_ in range(3):
    for j in range(3):
        for d in((ox+(i_-j)*ax,oy+(i_+j)*ay,ax,ay,-ax,ay),(ox-3*ax+i_*ax,oy+3*ay+i_*ay+j*k,ax,ay,0,k),(ox+i_*ax,oy+6*ay-i_*ay+j*k,ax,-ay,0,k)):
            x,y,u,v,w_,z=d;b+=P(f'M{x:.0f} {y:.0f}l{u:.0f} {v:.0f} {w_:.0f} {z:.0f} {-u:.0f} {-v:.0f}Z',R2.choice(F6),4.5)
save('raum6',b.replace('</g>','</g>'))
f=lambda u,v,h=0:f'{62+u*.9+v*.52:.0f} {142-u*.33+v*.42+h:.0f}'
q4=lambda c,*q:P('M'+'L'.join(f(*z) for z in q)+'Z',c,3.5)
b=W('#f3e3c8')+q4('#a9743f',(0,0),(0,130),(0,130,40),(0,0,40))+q4('#c98f52',(0,130),(120,130),(120,130,40),(0,130,40))+q4('#6b4423',(0,0),(120,0),(120,130),(0,130))
for i in range(8):
    v=13+i*15;b+=P(f'M{f(14,v)}L{f(118,v)}','none',9)+P(f'M{f(14,v)}L{f(118,v)}','none',5,'#ffdf9e');x,y=f(14,v).split();b+=ci(x,y,7,'#d8342a',2.5)
b+=q4('#5a3a22',(110,132),(270,132),(270,132,44),(110,132,44))+q4('#ffd93b',(110,-2,-3),(270,-2,-3),(270,132,-3),(110,132,-3))+q4('#fff4c2',(122,10,-3),(258,10,-3),(258,120,-3),(122,120,-3))
x,y=f(190,65,-3).split();b+=f'<g transform="matrix(.9 -.33 .52 .42 {x} {y})">'+txt(0,34,'x',120,'#c4281c')+'</g>'
save('ter6',b)
b=W('#e9f7df')+'<rect y="218" width="390" height="33" fill="#c79a62"/>'+L('M0 218H390')
def apfel(x,y,k=1):return f'<g transform="translate({x} {y}) scale({k})">'+P('M0-14Q-20-24-20-6Q-18 14 0 10Q18 14 20-6Q20-24 0-14Z','#e53935')+L('M0-14q2-8 8-10',3)+P('M4-20q10-10 16-2q-8 8-16 2Z','#6bbf3a',2)+L('M-12-8q0-6 5-7',2.5,'#fff')+'</g>'
for x,y in((236,88),(200,104),(272,104),(166,122),(236,116),(306,122),(202,132),(270,132)):b+=apfel(x,y,1.25)
b+=P('M134 134H338L312 226H160Z','#dca85c',4)+''.join(L(f'M{138+i*7} {134+i*23}H{334-i*7}',2.5,'#9a6a2c') for i in(1,2,3))+''.join(L(f'M{154+i*27} 138L{170+i*22} 224',2.5,'#9a6a2c') for i in range(7))+P('M126 124H346V142H126Z','#c98a3a',4)
b+=apfel(352,226,1.2)+L('M66 160V234',6,'#7a4a28')+'<rect x="18" y="112" width="96" height="58" rx="6" fill="#fff" stroke="#111" stroke-width="3.5"/>'+txt(66,137,'1 kg',22)+txt(66,162,'3 €',22,'#c4281c')
save('pro6',b)
# ---- Klasse 7
b=W('#fff1c9');lv=[[(40,166)],[(130,126),(130,206)],[(220,104),(220,146),(220,186),(220,228)],[(310,92+i*21) for i in range(8)]]
for i in range(3):
    for j,(x,y) in enumerate(lv[i]):
        for q_ in lv[i+1][2*j:2*j+2]:b+=L(f'M{x} {y}L{q_[0]} {q_[1]}',3)
for i,g in enumerate(lv):
    for x,y in g:b+=ci(x,y,(20,16,12,9)[i],('#c4281c','#ff9a2e','#4fb3e8','#6bbf3a')[i])
save('pot7',b+txt(355,178,'2³',38))
def rak(x,y,o=1):return f'<g transform="translate({x} {y}) rotate(56)" opacity="{o}">'+P('M0-44Q20-22 16 16H-16Q-20-22 0-44Z','#fff')+P('M-16 2-28 22H-14ZM16 2 28 22H14Z','#c4281c')+ci(0,-10,7,'#4fb3e8')+P('M-9 18 0 38 9 18Z','#ff9a2e',2.5)+'</g>'
save('ver7',gitter('#eaf3fb')+rak(80,196,.45)+rak(292,116)+L('M112 176L236 129M222 124 238 128 229 142',5,'#1b44c4'))
b=W('#cdeefc')+'<rect y="200" width="390" height="51" fill="#3f9fd6"/>'+L('M10 224q12-8 24 0t24 0M150 232q12-8 24 0t24 0M280 220q12-8 24 0t24 0',3,'#fff')+P('M0 176H46V251H0ZM344 176H390V251H344Z','#9a9484')
b+=''.join(P(f'M{45+i*60} 172 {75+i*60} 112 {105+i*60} 172Z',('#ffc93b','#ff9a2e','#e2653a')[i%3],5) for i in range(5))+L('M75 112H315M0 174H390',7);save('dre7',b)
b=gitter('#fbf7ea','#e3dcc4')+P('M70 236V150L125 104 180 150V236Z','#ffd98a',3.5)+P('M125 104 215 62 270 108 180 150Z','#e2653a',3.5)+P('M180 150 270 108V194L180 236Z','#f0b45a',3.5)+L('M70 236 160 194V108M160 194H270M160 108 215 62',2.5,'#111',dash);save('rau7',b)
b=W('#9fd46b')+f'<ellipse cx="215" cy="164" rx="150" ry="78" fill="#c3e88f" stroke="#111" stroke-width="3" {dash}/>'+P('M211 164V136H219V164Z','#7a5a3a')+L('M215 142Q264 150 300 176',3)
b+=L('M308 196V214M330 196V214',5)+P('M296 176Q288 160 304 158Q312 146 324 154Q340 150 342 164Q352 174 340 184Q334 198 320 192Q304 198 296 176Z','#fff')+P('M340 156Q360 150 362 168Q358 182 344 178Z','#3b3b3b')+ci(352,164,2.5,'#fff',0)+txt(256,140,'r',28);save('ort7',b)
save('ter7',W('#e4def7')+waage(18,lambda x,y:kiste(x-30,y)+kiste(x+10,y)+gew(x+42,y,'2')if 0 else kiste(x-26,y)+kiste(x+14,y),lambda x,y:gew(x,y,'8')))
b=W('#ffd7e2')+P('M150 170Q146 112 222 108Q290 106 302 146L326 150V186L304 194Q296 208 282 214V236H260V220H206V236H184V212Q154 200 150 170Z','#f58fb0',4)+P('M276 116 306 100 304 136Z','#e2708f')+ci(292,150,4,'#111',0)+ci(314,166,2.5,'#111',0)+ci(320,174,2.5,'#111',0)+L('M150 160Q132 158 136 142Q146 136 146 152',4)+L('M208 110H244',6)+ci(226,78,25,'#ffd21f',4)+txt(226,90,'%',32)+ci(76,218,22,'#ffd21f')+ci(88,190,22,'#ffd21f')+txt(88,200,'€',26);save('pro7',b)
b=W('#fff')+''.join(L(f'M24 {y}H372',1.5,'#d5dce0') for y in range(100,230,30))
for i,h in enumerate((60,100,76,128,96,68)):b+=f'<rect x="{44+i*54}" y="{230-h}" width="36" height="{h}" fill="{("#4fb3e8","#ff9a2e","#6bbf3a","#c4281c","#b45be0","#ffc93b")[i]}" stroke="#111" stroke-width="3"/>'
save('dat7',b+L('M24 92V230H376',4)+L('M26 142H372',4,'#111',dash)+txt(360,132,'Ø',30))
# ---- Klasse 8
b=W('#8ed6f8')+P('M0 251Q100 206 200 228T390 214V251Z','#6bbf3a')+P('M30 190q-8-22 18-22q10-20 30-6q22-4 18 20Z','#fff')
b+=P('M282 66 318 116 282 210 246 116Z','#ffc93b',4)+P('M282 66 318 116H282Z','#e53935')+P('M282 116H246L282 210Z','#4fb3e8')+L('M282 66V210M246 116H318',3)+L('M282 210Q262 226 232 214T190 226',3)+P('M228 206l-8 14 14 2ZM200 214l-4 16 14-4Z','#e53935',2.5);save('vie8',b)
b=W('#cdeefc')+'<rect y="204" width="390" height="47" fill="#3f9fd6"/>'+P('M80 196H330L296 236H118Z','#8a5a34',4)+P('M206 184V66L300 184Z','#fff',4)+P('M196 184V88L116 184Z','#ff9a2e',4)+L('M201 196V56',6)+P('M201 56H236L228 66 236 76H201Z','#e53935')+L('M8 226q12-8 24 0t24 0M330 238q12-8 24 0t24 0',3,'#fff');save('dv8',b)
b=W('#ffe9d6')+P('M236 156 190 246H282Z','none',6)+''
for i in range(8):
    a=math.radians(i*45+12);x,y=236+82*math.cos(a),150+82*math.sin(a);b+=L(f'M236 150L{x:.0f} {y:.0f}',3)
b+=ci(236,150,82,'none',5,'#c4281c')
for i in range(8):
    a=math.radians(i*45+12);x,y=236+82*math.cos(a),150+82*math.sin(a);b+=P(f'M{x-11:.0f} {y:.0f}h22l-4 16h-14Z',('#4fb3e8','#ffc93b','#6bbf3a','#b45be0')[i%4],2.5)
save('dre8',b+ci(236,150,10,'#ffd21f')+L('M92 216A62 62 0 0 1 98 132M84 142 100 130 106 148',5,'#1b44c4'))
b=W('#e3f3ea')+P('M54 150 88 240 122 150Z','#e0a55a',4)+ci(88,130,34,'#f58fb0',4)+L('M66 168 100 208M110 168 76 208',2)+P('M158 120V222Q196 246 234 222V120Z','#e53935',4)+'<ellipse cx="196" cy="120" rx="38" ry="14" fill="#dfe6ea" stroke="#111" stroke-width="4"/>'+P('M158 156Q196 178 234 156V188Q196 210 158 188Z','#fff')+ci(318,184,48,'#ffc93b',4)+L('M272 172Q318 206 364 172M318 136Q290 184 318 232',3);save('rau8',b)
b=W('#eaf3fb')+P('M200 84H296V180H200Z','#ffc93b',4)+P('M296 84H348V180H296Z','#4fb3e8',4)+P('M200 180H296V232H200Z','#4fb3e8',4)+P('M296 180H348V232H296Z','#f58fb0',4)+txt(248,144,'a²',38)+txt(322,142,'ab',26)+txt(248,214,'ab',26)+txt(322,214,'b²',26)+txt(92,180,'(a + b)²',40);save('ter8',b)
b=W('#e8d5b5')+P('M40 74H350V226H40Z','#2d5a45',9,'#8a5a34')+bruch(140,152,'6','x',46,'#fff')+txt(228,168,'= 2',46,'#fff')+P('M300 226h34v8h-34Z','#fff',2.5)+mann(368,248,.9,'M0-40-20-58M0-40 12-26');save('bru8',b)
b=gitter()+achsen(50,221)+L('M20 238 350 78',6,'#c4281c')+L('M190 156H260V122',3,'#1b44c4',dash)+txt(228,180,'1',22)+txt(274,146,'m',24)+mann(150,175,.85,'M0-40-13-30M0-40 15-36','M0-18-10-1M0-18 9-9');save('fun8',b)
def wuerfel(x,y,k,rot,n,c):
    pos={1:[(0,0)],3:[(-1,-1),(0,0),(1,1)],5:[(-1,-1),(1,-1),(0,0),(-1,1),(1,1)],6:[(-1,-1),(-1,0),(-1,1),(1,-1),(1,0),(1,1)]}[n]
    return f'<g transform="translate({x} {y}) rotate({rot})"><rect x="{-k}" y="{-k}" width="{2*k}" height="{2*k}" rx="{k*.25}" fill="{c}" stroke="#111" stroke-width="4"/>'+''.join(ci(a*k*.52,d*k*.52,k*.15,'#111',0) for a,d in pos)+'</g>'
save('dat8',W('#2f8f6b')+wuerfel(118,178,46,-14,5,'#fff')+wuerfel(270,152,54,12,6,'#ffd21f'))
# ---- Klasse 9
b=W('#fff1c9')+L('M14 196H376M364 188 376 196 364 204',4)+''.join(L(f'M{x} 186V206',4)+txt(x,236,str(i),28) for i,x in enumerate((40,140,240,340)))+ci(181,152,56,'#d8f0fc',7)+L('M222 192 262 230',12,'#7a4a28')+L('M130 172H232M181 164V180',4)+txt(181,154,'√2',40,'#c4281c');save('ree9',b)
def baum(x,y,k):return P(f'M{x-3*k} {y}V{y-14*k}H{x+3*k}V{y}Z','#7a4a28')+P(f'M{x-15*k} {y-12*k} {x} {y-46*k} {x+15*k} {y-12*k}Z','#4f9e3a')
b=W('#fdf0d8')+L('M22 226 376 74M22 226H376',3,'#c4281c')+baum(140,226,1.1)+baum(292,226,2.5)+ci(22,226,6,'#111')+txt(26,210,'Z',26);save('str9',b)
b=W('#dfeef7')+P('M280 0H390V251H280Z','#d98a5a')+''.join(L(f'M280 {y}H390M{310+(i%2)*28} {y}v26',2,'#a65f35') for i,y in enumerate(range(12,251,26)))+'<rect y="232" width="390" height="19" fill="#8bbf57"/>'+L('M0 232H390')+L('M120 232 268 86M138 232 280 92',5,'#7a4a28')
b+=''.join(L(f'M{134+i*24} {218-i*24}l16 6',4,'#7a4a28') for i in range(6))+L('M280 206H254V232',3)+txt(168,150,'c',34)+txt(212,226,'a',30)+txt(262,172,'b',30);save('rec9',b)
b=W('#d9f0d0')+'<rect y="226" width="390" height="25" fill="#8a8f94"/>'+ci(232,146,80,'none',11)+ci(232,146,68,'none',4,'#8a9299')+''.join(L(f'M232 146L{232+66*math.cos(i*math.pi/6):.0f} {146+66*math.sin(i*math.pi/6):.0f}',2) for i in range(12))+ci(232,146,10,'#c4281c')+L('M232 146H300',5,'#1b44c4')+txt(272,138,'r',30,'#1b44c4')+txt(74,196,'π',90);save('kre9',b)
b=W('#ffd98a')+ci(320,66,28,'#ff9a2e')+P('M0 210Q120 186 220 208T390 200V251H0Z','#e8b860')+P('M130 226 222 88 262 236Z','#f0c878',4)+P('M222 88 262 236 318 216Z','#c89445',4)+P('M34 222 88 142 112 230Z','#f0c878')+P('M88 142 112 230 146 216Z','#c89445')+L('M158 184H250M178 154H242M200 122H232',2,'#a87a30');save('rau9',b)
b=gitter()+achsen(60,216)+L('M40 230 330 84',6,'#c4281c')+L('M80 92 340 224',6,'#1b44c4')+ci(200,150,11,'#ffd21f',4)+L('M200 162V216M190 150H60',2.5,'#111',dash);save('lgs9',b)
b=W('#ffe9d6')+'<rect y="230" width="390" height="21" fill="#d59a55"/>'+L('M0 230H390')+P('M340 84H352V230H340Z','#8a8f94')+P('M318 62H340V132H318Z','#fff',4)+L('M284 122H318',6,'#c4281c')+L('M286 124 292 152H312L317 124M296 124 300 152M308 124 306 152',2)+L('M84 158Q206-10 300 116',4,'#111',dash)+mann(66,230,1.15,'M0-40 14-62M0-40 5-64')+''.join('' for _ in(0,))+ci(261,80,18,'#ff8a2a',3.5)+L('M243 80H279M261 62V98M249 67Q261 80 249 93M273 67Q261 80 273 93',2);save('qua9',b)
b=W('#cfe6f7')+P('M118 110H282Q296 172 268 236H132Q104 172 118 110Z','#ffffffaa',4)+'<ellipse cx="200" cy="110" rx="82" ry="15" fill="#ffffff" stroke="#111" stroke-width="4"/>'
for i,(x,y) in enumerate(((148,216),(180,218),(212,216),(244,218),(140,186),(172,186),(204,186),(236,186),(258,190),(188,156))):b+=ci(x,y,16,('#e53935','#1e88e5','#1e88e5')[i%3])
save('dat9',b+ci(322,90,18,'#e53935')+L('M300 72Q276 58 250 92',4,'#111',dash))
# ---- Klasse 10
b=W('#cdeefc')+'<rect y="214" width="390" height="37" fill="#3f9fd6"/>'+P('M288 224Q330 196 390 206V251H280Z','#7d8a6a')+P('M316 206 324 92H356L364 206Z','#fff',4)+P('M321 168 323 136H357L359 168Z','#e53935')+P('M320 92V72H360V92Z','#ffd21f',4)+P('M316 72 340 50 364 72Z','#e53935',4)+P('M22 206H104L92 228H38Z','#8a5a34',4)+P('M60 202V152L92 202Z','#fff')
b+=L('M96 206 320 82M96 206H316',3.5,'#c4281c',dash)+L('M152 206A56 56 0 0 0 146 178',4)+txt(178,198,'α',32);save('tri10',b)
fisch=lambda t,c:f'<g transform="{t}">'+P('M0 0Q24-28 56-4L74-20V24L56 8Q24 28 0 0Z',c,3.5)+ci(16,-4,3,'#111',0)+'</g>'
b=gitter('#eaf7fb')+L('M200 70V250M30 160H372',3.5)+fisch('translate(224 124)','#ff9a2e')+fisch('translate(176 124) scale(-1 1)','#4fb3e8')+fisch('translate(176 200) scale(-1 -1)','#6bbf3a')+fisch('translate(224 200) scale(1 -1)','#f58fb0');save('abb10',b)
f_=lambda fn,x0,k:'M'+'L'.join(f'{x0+t*k/10:.1f} {fn(t/10):.1f}' for t in range(-20,21))
b=gitter()+achsen(200,196)
b+=L('M'+'L'.join(f'{200+t*4.4:.1f} {196-(t/10)**2*30:.1f}' for t in range(-19,20)),6,'#c4281c')+L('M'+'L'.join(f'{200+t*4.4:.1f} {196-(t/10)**3*22:.1f}' for t in range(-13,18)),6,'#1b44c4')+txt(92,160,'x²',34,'#c4281c')+txt(318,130,'x³',34,'#1b44c4');save('pot10',b)
b=W('#e8f7d8')+L('M24 84V230H376',4)+L('M'+'L'.join(f'{30+t*11:.0f} {226-5*1.128**t:.1f}' for t in range(0,28)),6,'#c4281c')
def bak(x,y,c):return P(f'M{x-13} {y}a11 11 0 0 1 11-11h6a11 11 0 0 1 0 22h-6a11 11 0 0 1-11-11Z',c,2.5)+ci(x-3,y-2,2,'#111',0)+ci(x+6,y-2,2,'#111',0)
for i,n in enumerate((1,2,4,8)):
    for k in range(n):b+=bak((44,112,204,334)[i]+(k%2)*30-(15 if n>1 else 0),214-(k//2)*25,('#6bbf3a','#4fb3e8','#ffc93b','#f58fb0')[i])
save('exp10',b)
b=W('#f1e6fa');n0=(60,156);A=[(180,112),(180,200)];B_=[(310,86),(310,132),(310,178),(310,224)]
for i,a in enumerate(A):
    b+=L(f'M{n0[0]} {n0[1]}L{a[0]} {a[1]}',4)
    for c in B_[2*i:2*i+2]:b+=L(f'M{a[0]} {a[1]}L{c[0]} {c[1]}',4)
b+=ci(*n0,9,'#111')+''.join(ci(x,y,19,c,3.5) for (x,y),c in zip(A+B_,('#e53935','#1e88e5','#e53935','#1e88e5')+('#e53935','#1e88e5')));save('dat10',b)

# ---- Klasse 7 nach den Motiven des Kurses
E_=lambda x,y,rx,ry,c:f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" stroke="#fff" stroke-width="4"/>'
b=W('#4fc0f5')+E_(200,154,172,92,'#6fcbf7')+E_(228,154,130,74,'#93d8f9')+E_(254,154,92,56,'#b9e6fc')+E_(284,154,54,38,'#e0f5ff')
for x,y,n,z,c in((58,146,'Q',30,'#8c1d5a'),(62,180,'½',24,'#111'),(106,216,'¾',24,'#111'),(126,146,'Z',30,'#8a5a00'),(130,178,'−4',22,'#111'),(160,214,'−21',21,'#111'),(186,150,'N',26,'#0d7a5f'),(202,157,'0',16,'#0d7a5f'),(198,184,'0',22,'#111'),(254,152,'N',27,'#1b44c4'),(284,142,'1',22,'#111'),(310,162,'17',22,'#111'),(278,180,'2',22,'#111')):b+=txt(x,y,n,z,c)
save('gw7',b)
def schild(x,y,w,t,c,f='#111'):return f'<rect x="{x-w/2}" y="{y-15}" width="{w}" height="30" rx="5" fill="{c}" stroke="#111" stroke-width="3"/>'+txt(x,y+7,t,20,f)
b=W('#fdf3b4')+L('M92 150H70V206M112 122V92H150M340 128V92',3)+'<rect x="66" y="118" width="58" height="62" rx="6" fill="#d7efb2" stroke="#4f9e3a" stroke-width="4"/>'
b+='<rect x="72" y="130" width="30" height="42" rx="4" fill="#ffc021"/><rect x="101" y="122" width="19" height="26" rx="4" fill="#4fc0f5"/><rect x="314" y="126" width="56" height="50" rx="6" fill="#f2685f" stroke="#111" stroke-width="3"/>'
b+=txt(87,168,'4',44)+txt(110,142,'3',24)+txt(142,166,'=',34)+txt(222,164,'4 · 4 · 4',25)+txt(298,166,'=',34)+txt(342,164,'64',36)
b+=L('M164 182Q164 192 176 192H212Q222 192 222 202Q222 192 232 192H268Q280 192 280 182',3.5,'#1e88e5')+txt(222,228,'3-mal',26,'#1766b0')
b+=schild(188,92,108,'Exponent','#4fc0f5')+schild(334,92,100,'Potenzwert','#f2685f').replace('width="100"','width="116"').replace('x="284.0"','x="272"').replace('translate(334 99)','translate(330 99)')+schild(62,216,70,'Basis','#ffc021')
save('pot7',b)
U_,X0,Y0=27,236,186
g=lambda x,y:(X0+x*U_,Y0-y*U_)
dre=lambda q,c,st:P('M'+'L'.join('%d %d'%g(*z) for z in q)+'Z',c,3.5,st)
A1=[(-4,0),(-1,-2),(-3,2)];A2=[(x+3,y+2) for x,y in A1]
b=W('#fff')+P(''.join(f'M{X0+i*U_} 0V251' for i in range(-9,6))+''.join(f'M0 {Y0+i*U_}H390' for i in range(-7,3)),'none',1.3,'#d5dfe8')+L(f'M14 {Y0}H376M366 {Y0-6} 376 {Y0} 366 {Y0+6}M{X0} 248V20',3)
b+=dre(A1,'#4fc0f5aa','#1766b0')+dre(A2,'#b79cf2aa','#6f3cc4')
for a_,c_ in zip(A1,A2):
    x,y=g(*a_);u,v=g(*c_);w_=math.atan2(v-y,u-x);u-=8*math.cos(w_);v-=8*math.sin(w_)
    b+=L(f'M{x} {y}L{u:.0f} {v:.0f}M{u-12*math.cos(w_-.45):.0f} {v-12*math.sin(w_-.45):.0f}L{u:.0f} {v:.0f} {u-12*math.cos(w_+.45):.0f} {v-12*math.sin(w_+.45):.0f}',4,'#d81b60')
for q,c in((A1,'#1766b0'),(A2,'#6f3cc4')):
    for z in q:b+=ci(*g(*z),6,c,2.5)
for t,(x,y),dx,dy,c in(('A',A1[0],-16,-6,'#1766b0'),('B',A1[1],-18,4,'#1766b0'),('C',A1[2],-18,2,'#1766b0'),("A'",A2[0],-15,-8,'#6f3cc4'),("B'",A2[1],20,-9,'#6f3cc4'),("C'",A2[2],22,8,'#6f3cc4')):
    x,y=g(x,y);b+=txt(x+dx,y+dy,t,22,c)
save('ver7',b)
A,B,Cc=(66,222),(362,222),(290,66)
la,lb,lc=math.dist(B,Cc),math.dist(A,Cc),math.dist(A,B);um=la+lb+lc
I=[(la*A[i]+lb*B[i]+lc*Cc[i])/um for i in(0,1)];ri=A[1]-I[1]
def ecke(p,q,r_,c,k=34):
    a=math.atan2(q[1]-p[1],q[0]-p[0]);e=math.atan2(r_[1]-p[1],r_[0]-p[0])
    if (e-a)%(2*math.pi)>math.pi:a,e=e,a
    return P(f'M{p[0]} {p[1]}L{p[0]+k*math.cos(a):.1f} {p[1]+k*math.sin(a):.1f}A{k} {k} 0 0 1 {p[0]+k*math.cos(e):.1f} {p[1]+k*math.sin(e):.1f}Z',c,2.5)
b=W('#eaf7e2')+P(f'M{A[0]} {A[1]}L{B[0]} {B[1]} {Cc[0]} {Cc[1]}Z','#fff',0)+ecke(A,B,Cc,'#8fe08a')+ecke(B,A,Cc,'#f7a3a3')+ecke(Cc,A,B,'#b9b0f7')+ci(round(I[0],1),round(I[1],1),round(ri,1),'#ffe9a8',4,'#d8342a')
for p_ in(A,B,Cc):b+=L(f'M{p_[0]} {p_[1]}L{I[0]+(I[0]-p_[0])*.32:.0f} {I[1]+(I[1]-p_[1])*.32:.0f}',2.5,'#111',dash)
t=((I[0]-B[0])*(Cc[0]-B[0])+(I[1]-B[1])*(Cc[1]-B[1]))/la**2;F_=[B[i]+t*(Cc[i]-B[i]) for i in(0,1)]
b+=P(f'M{A[0]} {A[1]}L{B[0]} {B[1]} {Cc[0]} {Cc[1]}Z','none',4)+L(f'M{I[0]:.0f} {I[1]:.0f}V{A[1]}M{I[0]:.0f} {I[1]:.0f}L{F_[0]:.0f} {F_[1]:.0f}',4,'#1b44c4')+ci(round(I[0]),round(I[1]),5,'#111')
b+=txt(I[0]+13,I[1]+40,'r',24,'#1b44c4')+txt((I[0]+F_[0])/2-2,(I[1]+F_[1])/2-8,'r',24,'#1b44c4')+txt(46,230,'A',26)+txt(379,232,'B',26)+txt(318,88,'C',26)
save('ort7',b)
i=s0.index("f=lambda u,v,h=0");exec(s0[i:s0.index("save('ter6',b)")])
b=b.replace('#ffd93b','#4fc0f5').replace('#fff4c2','#e4f5ff').replace('#f3e3c8','#e4def7').replace('#c4281c','#1b44c4')
save('ter7',b)
def person(x,y,c):return P(f'M{x-13} {y+20}Q{x-13} {y+12} {x-5} {y+12}H{x+5}Q{x+13} {y+12} {x+13} {y+20}V{y+38}H{x+7}V{y+62}H{x+1}V{y+42}H{x-1}V{y+62}H{x-7}V{y+38}H{x-13}Z',c,2.5)+ci(x,y,9,c,2.5)
def melone(x,y,k):return f'<g transform="translate({x} {y}) scale({k:.3f})">'+P('M-36 0Q0 26 36 0L32-8Q0 14-32-8Z','#3f9e3a',3)+P('M-32-8Q0 14 32-8L0-60Z','#f4525c',3)+''.join(P(f'M{u} {v}v5','none',4) for u,v in((0,-40),(-10,-24),(9,-22),(-17,-9),(1,-8),(17,-9)))+'</g>'
FA=['#ff9a2e','#6bbf3a','#4fa3e8','#e2453a','#ffc93b','#b45be0']
b=W('#fff8e6')+''.join(person(32+i*42,78,FA[i]) for i in range(3))+''.join(person(262+i*21,(74,88)[i%2],FA[i]) for i in range(6))
b+=melone(74,196,.95)+melone(44,232,.95)+melone(104,232,.95)
for i in range(3):b+=melone(270+i*46,196,.95*.707)
for i in range(3):b+=melone(270+i*46,236,.95*.707)
for y,t,c in((120,'· 2','#1b44c4'),(214,': 2','#c4281c')):b+=L(f'M160 {y}H232M220 {y-9} 232 {y} 220 {y+9}',5,c)+txt(195,y-10,t,28,c)
save('pro7',b)
b=W('#fff');H7=[104,64,82,140,50];m=sum(H7)/5
for i,(h,c) in enumerate(zip(H7,('#f2566b','#ffc93b','#7cc142','#4f9be0','#9b51b8'))):b+=f'<rect x="{84+i*48}" y="{228-h}" width="32" height="{h}" rx="3" fill="{c}" stroke="#111" stroke-width="3"/>'
save('dat7',b+L('M62 78V228H352M340 219 352 228 340 237',4.5)+L(f'M66 {228-m:.0f}H340',4,'#111',dash)+txt(360,236-m,'Ø',28))

# ---- Klasse 8 I und 9 II nach den Motiven des Kurses
nk=lambda q,c,w=3,s='#111':P('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in q)+'Z',c,w,s)
KN={'V':(215,34),'D':(150,84),'T':(290,84),'P':(245,134),'G':(345,134),'R':(180,184),'E':(300,184),'Q':(240,229)}
FO={'V':[(-15,-8),(8,-12),(17,9),(-11,11)],'D':[(-17,0),(-5,-11),(17,0),(-5,11)],'T':[(-9,-9),(5,-9),(17,10),(-16,10)],'P':[(-8,-10),(18,-10),(8,10),(-18,10)],'G':[(-9,-10),(9,-10),(17,10),(-17,10)],'R':[(-18,0),(0,-12),(18,0),(0,12)],'E':[(-17,-9),(17,-9),(17,9),(-17,9)],'Q':[(-11,-11),(11,-11),(11,11),(-11,11)]}
b=W('#fff')+''.join(L('M%d %dL%d %d'%(*KN[a],*KN[c]),4,'#2b3fd0') for a,c in('VD','VT','TP','TG','DR','PR','PE','GE','RQ','EQ'))
for k_,(x,y) in KN.items():b+=f'<rect x="{x-27}" y="{y-19}" width="54" height="38" rx="5" fill="#d8f0fc" stroke="#111" stroke-width="2.5"/>'+nk([(x+u,y+v) for u,v in FO[k_]],'#ffc021',2.5)
save('vie8',b)
Z_=(200,86);dr=lambda q,w:(q[0]*math.cos(w)-q[1]*math.sin(w),q[0]*math.sin(w)+q[1]*math.cos(w));w0=-math.radians(130)
T1=[(-75,15),(-120,100),(-35,95)];T2=[dr(q,w0) for q in T1];ab=lambda q:(Z_[0]+q[0],Z_[1]+q[1])
b=W('#fff')
for p_,q_ in zip(T1,T2):
    r_=math.hypot(*p_);x,y=ab(p_);u,v=ab(q_);b+=L(f'M{x:.1f} {y:.1f}A{r_:.1f} {r_:.1f} 0 0 0 {u:.1f} {v:.1f}',2.5,'#666',dash)
b+=ecke(Z_,ab(T1[0]),ab(T2[0]),'#ffe14d',46)+L('M%.0f %.0fL%d %dL%.0f %.0f'%(*ab(T1[0]),*Z_,*ab(T2[0])),2.5,'#111',dash)
b+=nk([ab(q) for q in T1],'#4fc0f5',3.5)+nk([ab(q) for q in T2],'#ff9a2e',3.5)+ci(*Z_,6,'#d8342a')+txt(200,78,'Z',22,'#c4281c')+txt(196,120,'130°',19)
for q,t,dx,dy in((T1[0],'A',-6,-8),(T1[1],'B',-14,8),(T1[2],'C',12,16),(T2[0],"A'",2,24),(T2[1],"B'",17,8),(T2[2],"C'",18,2)):
    x,y=ab(q);b+=ci(round(x),round(y),4.5,'#111')+txt(x+dx,y+dy,t,21)
save('dre8',b)
t1,t2,t3,t4='#7fe3dc','#3fc4bd','#249a95','#15716d'
b=W('#ded8f5')+'<ellipse cx="92" cy="226" rx="78" ry="14" fill="#b9b0dd"/><ellipse cx="228" cy="236" rx="66" ry="11" fill="#b9b0dd"/><ellipse cx="338" cy="196" rx="48" ry="10" fill="#b9b0dd"/>'
b+=nk([(20,122),(84,96),(146,124),(82,154)],t1,3.5)+nk([(20,122),(82,154),(82,232),(26,196)],t2,3.5)+nk([(82,154),(146,124),(140,198),(82,232)],t3,3.5)
b+=nk([(216,112),(164,214),(222,242)],t2,3.5)+nk([(216,112),(222,242),(290,212)],t3,3.5)
b+=nk([(338,76),(286,134),(326,150)],t1,3.5)+nk([(338,76),(326,150),(382,130)],t2,3.5)+nk([(338,202),(286,134),(326,150)],t3,3.5)+nk([(338,202),(326,150),(382,130)],t4,3.5)
save('rau8',b)
i=s0.index("f=lambda u,v,h=0");exec(s0[i:s0.index("save('ter6',b)")].replace("txt(0,34,'x',120","txt(0,32,'x²',96"))
save('ter8',b.replace('#ffd93b','#6bbf3a').replace('#fff4c2','#eefbe0').replace('#f3e3c8','#ffe9d6').replace('#c4281c','#1b6b2a'))
b=W('#fff8e6')+L('M126 146 252 196M126 196 252 146',6,'#4f8fe0')+ci(189,171,25,'#fff8e6',0)+L('M175 164H203M175 178H203',7)
b+=txt(88,156,'3',58)+L('M52 171H124',6)+txt(88,222,'x',58)+txt(300,156,'2',58)+L('M240 171H360',6)+txt(300,222,'x − 1',50)
save('bru8',b)
U_,X0,Y0=27,72,216
b=W('#fff')+P(''.join(f'M{X0+i*U_} 0V251' for i in range(-2,12))+''.join(f'M0 {Y0+i*U_}H390' for i in range(-8,2)),'none',1.3,'#d5dfe8')
for m_,t_,c in((0,5,'#ff8a1f'),(2,0,'#2b3fd0'),(2,-5,'#8e2a8e'),(.6,1,'#7fae00'),(-1/3,3,'#1d6f8f')):b+=L('M%.0f %.1fL%.0f %.1f'%(*g(-2.7,m_*-2.7+t_),*g(11.8,m_*11.8+t_)),4.5,c)
b+=L(f'M8 {Y0}H380M370 {Y0-6} 380 {Y0} 370 {Y0+6}M{X0} 251V20',3.5)
for i in range(1,11,1):b+=L(f'M{X0+i*U_} {Y0-4}v8',2.5)+(txt(X0+i*U_,Y0+22,str(i),17) if i<11 else '')
for i in range(1,6):b+=L(f'M{X0-4} {Y0-i*U_}h8',2.5)+txt(X0-15,Y0-i*U_+6,str(i),17)
save('fun8',b)
herz=lambda x,y,k,c='#e2283a':f'<g transform="translate({x} {y}) scale({k})">'+P('M0 12Q-16 0-14-9Q-8-18 0-8Q8-18 14-9Q16 0 0 12Z',c,0)+'</g>'
karo=lambda x,y,k:f'<g transform="translate({x} {y}) scale({k})">'+P('M0-15 11 0 0 15-11 0Z','#e2283a',0)+'</g>'
def karte(x,y,rot,t,sym):return f'<g transform="translate({x} {y}) rotate({rot})"><rect x="-40" y="-56" width="80" height="112" rx="8" fill="#fff" stroke="#111" stroke-width="3.5"/>'+txt(-26,-32,t,26,'#e2283a')+sym(-26,-16,.6)+sym(4,8,1.9)+'</g>'
def chip(x,y,c):return ci(x,y,31,c,3.5)+f'<circle cx="{x}" cy="{y}" r="25" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="13.1 13.1" stroke-linecap="butt"/>'+ci(x,y,18,c,2.5)
b=W('#7a5238')+''.join(L(f'M0 {y}H390',2.5,'#5e3d28') for y in(48,98,148,198))+chip(300,106,'#1e88e5')+chip(352,128,'#d8342a')+chip(308,158,'#2c9a4b')+chip(358,196,'#6f3cc4')
b+=karte(150,186,-24,'A',herz)+karte(226,196,10,'7',karo)
def wf(x,y,k,rot,n):return wuerfel(x,y,k,rot,n,'#e2283a').replace('fill="#111"','fill="#fff"').replace('<circle ','<circle ')
b+=wf(56,112,28,-12,6)+wf(122,102,24,14,5)+wf(58,190,30,9,3)
save('dat8',b)
def mengen(R_):
    k=.8 if R_ else 1;cx,cy=195,156 if not R_ else 152
    b=W('#fff')
    if R_:b+=f'<ellipse cx="{cx+8}" cy="{cy}" rx="180" ry="94" fill="#e6f7dc" stroke="#4fae2a" stroke-width="4.5"/>'
    rx,ry=(142,72) if R_ else(180,90)
    b+=f'<ellipse cx="{cx-(6 if R_ else 0)}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#fde4e2" stroke="#b3261e" stroke-width="4.5"/>'
    ex,ey=(96,48) if R_ else(118,62);x0=cx-(24 if R_ else 26)
    b+=f'<ellipse cx="{x0}" cy="{cy}" rx="{ex}" ry="{ey}" fill="#e0ebff" stroke="#2456d6" stroke-width="4.5"/>'+P(f'M{x0} {cy-ey+5}A{ex-6} {ey-5} 0 0 0 {x0} {cy+ey-5}Z','#fff3c9',4,'#d99a00')+f'<rect x="{x0-10}" y="{cy-13}" width="20" height="26" fill="#fff3c9"/>'
    z=17 if R_ else 21;h=(lambda x,y,t,c='#111',q=1:txt(x0+x*k,cy+y*k,t,z*q,c))
    b+=h(0,7,'0')+h(-52,9,'N','#b87900',1.5)+h(56,9,'Z','#2456d6',1.5)+h(-24,-27,'35')+h(-82,-10,'8')+h(-84,18,'1')+h(-34,41,'27')+h(30,-27,'−10')+h(90,-6,'−1')+h(36,41,'−417')
    if R_:
        b+=txt(306,159,'Q',26,'#b3261e')+txt(355,159,'R',27,'#3b8a1e')
        b+=txt(288,124,'½',19)+txt(212,217,'0,6',16)+txt(160,218,'−1,2',16)+txt(262,199,'¾',18)+txt(300,97,'√5',18)+txt(300,221,'√2',18)+txt(97,98,'−√8',16)+txt(94,221,'π',23)
    else:b+=txt(330,164,'Q',34,'#b3261e')+txt(306,112,'½',26)+txt(268,226,'0,6',21)+txt(89,222,'¾',23)+txt(196,239,'−1,2',20)
    return b
save('gw9',mengen(0));save('ree9',mengen(1))
U_,X0,Y0=33,92,204
b=W('#fff')+P(''.join(f'M{X0+i*U_} 0V251' for i in range(-2,10))+''.join(f'M0 {Y0+i*U_}H390' for i in range(-6,2)),'none',1.3,'#d5dfe8')
for m_,t_,c in((-1,3.5,'#1766b0'),(2,-1,'#5fa52a')):b+=L('M%.0f %.1fL%.0f %.1f'%(*g(-2,m_*-2+t_),*g(6,m_*6+t_)),5,c)
b+=L(f'M8 {Y0}H380M370 {Y0-6} 380 {Y0} 370 {Y0+6}M{X0} 251V20',3.5)+''.join(L(f'M{X0+i*U_} {Y0-4}v8',2.5)+txt(X0+i*U_,Y0+23,str(i),18) for i in range(1,9))+''.join(L(f'M{X0-4} {Y0-i*U_}h8',2.5)+txt(X0-15,Y0-i*U_+6,str(i),18) for i in(1,2))
b+=ci(*[round(v) for v in g(1.5,2)],8,'#e2447a',3.5)+txt(214,146,'S(1,5 | 2)',22,'#c41f5b')+txt(258,92,'y = 2x − 1',22,'#3f7a14')+txt(290,184,'y = −x + 3,5',22,'#1766b0')
save('lgs9',b)
b=W('#1a1d21')+ci(200,150,122,'#fff',4)+txt(170,186,'πr',104)+txt(264,146,'2',62);save('kre9',b)
o=lambda x,y:(150+x*1.04,170+y*1.04)
Cc,Aa,Bb=o(0,0),o(76,0),o(0,-57);q1=[o(76,0),o(0,-57),o(57,-133),o(133,-76)]
b=W('#fff')+nk([o(0,0),o(0,-57),o(-57,-57),o(-57,0)],'#bfe8b0',4)+nk([o(0,0),o(76,0),o(76,76),o(0,76)],'#bcd0ff',4)+nk(q1,'#ffd0b8',4)+nk([Cc,Aa,Bb],'#fff3c9',4)
b+=P('M%.0f %.0fv-20a20 20 0 0 1 20 20Z'%Cc,'#ffc021',2.5)+ci(round(Cc[0])+7,round(Cc[1])-7,2,'#111',0)
for t,p_ in(('a²',(-28,-20)),('b²',(39,48)),('c²',(68,-58))):x,y=o(*p_);b+=txt(x,y,t,31)
b+=txt(315,204,'a² + b² = c²',21);save('rec9',b)
def puppe(x,k,c,c2):
    return f'<g transform="translate({x:.1f} 238) scale({k})">'+P('M-34 0Q-62-52-34-92Q-40-160 0-165Q40-160 34-92Q62-52 34 0Z',c,3.5/max(k,.45))+P('M-28 0Q-42-46 0-82Q42-46 28 0Z',c2,2.5/max(k,.45))+ci(0,-120,24,'#ffe0c2',2.5/max(k,.45))+P('M-23-126Q-14-146 0-142Q14-146 23-126Q12-134 0-136Q-12-134-23-126Z','#6b3a1c',0)+ci(-8,-119,2.8,'#111',0)+ci(8,-119,2.8,'#111',0)+L('M-6-109Q0-103 6-109',2.5,'#c4281c')+''.join(ci(12*math.cos(t*1.2566),-36+12*math.sin(t*1.2566),7,'#fff',1.5) for t in range(5))+ci(0,-36,6,'#ffc021',1.5)+'</g>'
b=W('#dfeef7')+'<rect y="238" width="390" height="13" fill="#c79a62"/>'+L('M0 238H390')
for f_1,c,c2 in((1,'#e2453a','#ffc021'),(.68,'#2c9a4b','#e2453a'),(.46,'#ff8a1f','#1e88e5'),(.31,'#1e88e5','#ffc021'),(.2,'#b45be0','#6bbf3a')):b+=puppe(380-320*f_1,f_1,c,c2)
b+=L('M380 238 40 62.7',3,'#c4281c',dash)+ci(380,238,5,'#c4281c')+txt(372,222,'Z',22,'#c4281c');save('str9',b)
import os;os.remove("bilder/mathe/dat9.svg")

# ---- Klasse 10 II/III nach den Motiven des Kurses
A,B,H3=(70,216),(330,216),(262,68)
b=W('#fff')+ecke(A,B,H3,'#ffd0c4',46)+ecke(B,A,H3,'#ffd9a8',42)+ecke(H3,A,B,'#bfe8b0',36)
b+=L('M70 216H330',6,'#1b7a2a')+L('M70 216 262 68',6,'#f07a12')+L('M330 216 262 68',6,'#c4281c')
for x,y in(A,B,H3):b+=ci(x,y,6,'#111')
b+=txt(100,208,'α',24)+txt(306,208,'β',24)+txt(256,94,'γ',22)+txt(150,140,'b',30,'#c85f00')+txt(312,140,'a',30,'#c4281c')+txt(200,243,'c',28,'#1b7a2a')+txt(50,232,'A',26)+txt(350,232,'B',26)+txt(286,72,'C',26)
save('tri10',b)
U_,X0,Y0=28,60,122
b=W('#fff')+P(''.join(f'M{X0+i*U_} 0V251' for i in range(-2,12))+''.join(f'M0 {Y0+i*U_}H390' for i in range(-4,5)),'none',1.3,'#d5dfe8')+L(f'M8 {Y0}H380M370 {Y0-6} 380 {Y0} 370 {Y0+6}M{X0} 251V20',3.5)
kv=lambda fn,a,e,c,w=5:L('M'+'L'.join('%.1f %.1f'%g(a+(e-a)*i/60,fn(a+(e-a)*i/60)) for i in range(61)),w,c)
b+=kv(lambda x:-(x-2)**2+1,-.4,4.4,'#6f3cc4')+kv(lambda x:(x-6)*(x-10),5.3,10.7,'#1b8a3a')
for x in(6,10):p_=g(x,0);b+=ci(p_[0],p_[1],7,'#e2447a',3)+txt(p_[0]+(-14 if x==6 else 16),p_[1]+24,str(x),20)
b+=ci(*g(8,-4),7,'#ffd21f',3)+txt(g(8,0)[0],g(8,-4)[1]-14,'S',24)
save('qua9',b)
b=W('#eaf7fb')+P('M34 100V206A72 26 0 0 0 178 206V100Z','#7fdcea',4)+L('M34 206A72 26 0 0 1 178 206',2.5,'#111',dash)+'<ellipse cx="106" cy="100" rx="72" ry="26" fill="#d5e88a" stroke="#111" stroke-width="4"/>'+L('M106 100V206',3,'#c4281c',dash)+L('M106 100H178',4,'#1b44c4')+ci(106,100,4,'#111')
b+=txt(142,119,'r',24,'#1b44c4')+txt(122,166,'h',26,'#c4281c')+txt(290,112,'G = r² · π',25)+txt(290,158,'V = G · h',25)+txt(288,204,'M = 2 · r · π · h',18)
save('rau9',b)
U_,X0,Y0=34,150,196
b=W('#fff')+P(''.join(f'M{X0+i*U_} 0V251' for i in range(-5,8))+''.join(f'M0 {Y0+i*U_}H390' for i in range(-6,2)),'none',1.3,'#d5dfe8')+L(f'M8 {Y0}H380M370 {Y0-6} 380 {Y0} 370 {Y0+6}M{X0} 251V20',3.5)
for ba,c in((10,'#c4281c'),(math.e,'#1766b0'),(2,'#1b8a3a')):
    b+=kv(lambda x:ba**x,-4.3,math.log(5.6)/math.log(ba),c,4)+kv(lambda x:math.log(x)/math.log(ba),max(ba**-1.8,.02),6.8,c,4)
b+=ci(*g(0,1),6,'#ffd21f',3)+ci(*g(1,0),6,'#ffd21f',3)
save('exp10',b)
b=W('#1b8a5a')+nk([(210,8),(372,150),(210,292),(48,150)],'#fff',5)
b+='<g transform="rotate(-6 200 160)">'+'<rect x="146" y="84" width="118" height="150" rx="5" fill="#fffdf2" stroke="#111" stroke-width="4"/>'+txt(222,114,'Mathe',22)
for i in range(4):
    y=138+i*24;b+=f'<rect x="158" y="{y-9}" width="16" height="16" rx="3" fill="#fff" stroke="#111" stroke-width="2.5"/>'+L(f'M184 {y}H250',3,'#8a98a3')+(L(f'M161 {y-1}l5 6 10-14',4,'#1b8a3a') if i<3 else '')
b+='</g>'+'<g transform="translate(284 176) rotate(28)">'+P('M-9-66H9V26L0 48-9 26Z','#ffc021',3.5)+P('M-9 26H9L0 48Z','#ffe0c2',3)+P('M-3 40 0 48 3 40Z','#111',1)+P('M-9-66H9V-78Q0-84-9-78Z','#f58fb0',3)+'</g>'
b+=P('M94 116V142Q122 160 150 142V116Z','#2b3340',3.5)+nk([(122,84),(176,108),(122,132),(68,108)],'#3c4657',3.5)+L('M122 108 78 116V146',3.5,'#ffc021')+ci(78,150,6,'#ffc021',2.5)
save('ap10',b)
for n_ in('dat10',):os.remove(f'bilder/mathe/{n_}.svg')

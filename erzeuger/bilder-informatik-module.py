from ort import *;import base64,io
from PIL import Image
exec(open(HIER+'bilder-mathe-klasse-5.py').read().split('# 0 Zahlenmonster')[0])
def save(n,b):open(f'bilder/informatik/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 251" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n')
W=lambda c:f'<rect width="390" height="251" fill="{c}"/>'
L=lambda d,w=3,s='#111',e='':P(d,'none',w,s,e)
def r(x,y,w,h,f='#fff',rx=5,sw=3.5,s='#111'):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{f}" stroke="{s}" stroke-width="{sw}"/>'
Gr=lambda t,b:f'<g transform="{t}">{b}</g>'
dash='stroke-dasharray="7 7"'
tisch=lambda y,c='#c79a62':f'<rect y="{y}" width="390" height="{251-y}" fill="{c}"/>'+L(f'M0 {y}H390')
def logo(f,x,y,w):
    i=Image.open(f'bilder/{f}').convert('RGBA');i.thumbnail((w*2,w*2));o=io.BytesIO();i.save(o,'PNG');h=w*i.height/i.width
    return f'<image x="{x}" y="{y}" width="{w}" height="{h:.0f}" href="data:image/png;base64,{base64.b64encode(o.getvalue()).decode()}"/>'
def tabelle(x,y,sp,ze,bw,bh,kopf='#6bbf3a'):
    b=r(x,y,sp*bw+24,(ze+1)*bh,'#fff',4)+f'<rect x="{x+1.5}" y="{y+1.5}" width="{sp*bw+21}" height="{bh-2}" fill="{kopf}"/><rect x="{x+1.5}" y="{y+bh}" width="22" height="{ze*bh-2}" fill="#e6ecef"/>'
    b+=''.join(L(f'M{x+24+i*bw} {y}V{y+(ze+1)*bh}',2) for i in range(sp))+''.join(L(f'M{x} {y+i*bh}H{x+sp*bw+24}',2) for i in range(1,ze+1))
    return b+''.join(txt(x+24+(i+.5)*bw,y+bh-6,'ABCDE'[i],17,'#fff') for i in range(sp))+''.join(txt(x+12,y+(i+1)*bh+bh-6,str(i),15) for i in range(1,ze+1) if 0)+''.join(txt(x+12,y+i*bh+bh-6,str(i),15) for i in range(1,ze+1))
def zelle(x,y,bw,bh,i,z,t,f=None,c='#111',s=16):
    return (f'<rect x="{x+25+i*bw}" y="{y+z*bh+1}" width="{bw-2}" height="{bh-2}" fill="{f}"/>' if f else '')+txt(x+24+(i+.5)*bw,y+z*bh+bh-7,t,s,c)
# 1.1 Texterfassung
b=W('#ffe9a8')+r(18,92,354,146,'#3c4657',14,4)
R1=['QWERTZUIOP','ASDFGHJKLÖ','YXCVBNM,.-']
fa=['#f58fb0','#ff9a2e','#ffe14d','#8ed32b','#8ed32b','#4fc0f5','#4fc0f5','#7fdcea','#b79cf2','#f58fb0']
for z,t in enumerate(R1):
    for i,c in enumerate(t):
        g=z==1 and i not in(4,5);x=30+i*33+z*6-(3 if z else 3);y=102+z*33
        b+=r(x,y,29,28,fa[i] if g else '#fff',5,2.5)+txt(x+14.5,y+(20 if c not in ',.-' else 17),c,17)+(L(f'M{x+10} {y+24}h9',2.5) if c in 'FJ' else '')
save('i11',b+r(110,204,170,25,'#fff',5,2.5))
# 1.2 Programmierung mit Scratch
def block(x,y,w,t,c):return P(f'M{x} {y}h14l5 7h14l5-7H{x+w}V{y+32}H{x+38}l-5 7h-14l-5-7H{x}Z',c,3)+txt(x+12,y+24,t,17,'#fff',anchor=0)
b=W('#d8f0fc')+P('M30 150H196V182H60V214H196V242H30Z','#f0a020',3)+block(30,114,166,'Wenn Start','#e0b000')+txt(42,173,'wiederhole 4-mal',15,'#fff',anchor=0)+block(60,182,140,'gehe 10','#3f86f0')
b+=logo('scratch-logo.png',222,102,150)+L('M270 236V186H330V236Z',5,'#1766b0','stroke-dasharray="9 8"')+P('M258 236 270 222 282 236 270 246Z','#ff9a2e',3)
save('i12',b)
# 1.3 Textverarbeitung
b=W('#dfe9fb')+r(212,72,150,240,'#fff',3)+txt(287,102,'Überschrift',21,'#1766b0')+''.join(L(f'M228 {y}H{e}',4,'#8a98a3') for y,e in((116,346),(128,338),(140,300)))+r(228,146,54,46,'#8ed6f8',2,2.5)+P('M230 190 246 166 258 180 266 170 280 190Z','#6bbf3a',2)+''.join(L(f'M292 {y}H346',4,'#8a98a3') for y in(154,170,186))+''.join(L(f'M228 {y}H{e}',4,'#8a98a3') for y,e in((210,346),(226,330)))
for i,(t,c) in enumerate((('F','#ffe14d'),('K','#ff9a2e'),('U','#8ed32b'))):
    x=22+i*58;b+=r(x,122,48,48,c,8)+(Gr(f'translate({x+24} 157) skewX(-14)',txt(0,0,t,34)) if t=='K' else txt(x+24,157,t,34))+(L(f'M{x+12} 162H{x+36}',3) if t=='U' else '')
for i in range(3):
    x=22+i*58;b+=r(x,184,48,44,'#fff',8)
    for k,w in enumerate((30,18,30,18)):
        x0=x+9 if i==0 else x+24-w/2 if i==1 else x+39-w
        b+=L(f'M{x0} {195+k*8}h{w}',3)
save('i13',b)
# 1.4 Informationsaustausch
kopf=lambda x,y,haar,c:P(f'M{x-34} 251Q{x-34} {y+34} {x} {y+30}Q{x+34} {y+34} {x+34} 251Z',c,3.5)+ci(x,y,27,'#ffe0c2',3.5)+haar+ci(x-9,y+1,3,'#111',0)+ci(x+9,y+1,3,'#111',0)+L(f'M{x-9} {y+11}Q{x} {y+19} {x+9} {y+11}',3)
b=W('#e4f7da')+kopf(58,164,P('M30 170Q24 132 58 132Q92 132 86 170Q82 148 62 148Q40 150 30 170Z','#7a3f1d'),'#e2653a')+kopf(332,164,P('M306 156Q304 128 334 130Q362 130 358 158Q344 146 330 148Q316 146 306 156Z','#2f2620'),'#4f8fe0')
b+=r(108,74,96,46,'#fff',14)+P('M112 112 92 134 128 119Z','#fff',3.5)+f'<rect x="112" y="106" width="22" height="11" fill="#fff"/>'+txt(156,106,'Hallo!',25)
b+=L('M106 170H278M266 160 278 170 266 180',5,'#1b8a3a')+txt(192,160,'01001000',25,'#1b6b2a')+txt(192,206,'··· − ···',26,'#6f3cc4')if 0 else P('M122 74H190Q204 74 204 88V106Q204 120 190 120H146L94 136 122 120Q108 120 108 106V88Q108 74 122 74Z','#fff',3.5)+txt(156,106,'Hallo!',25)+L('M106 172H282M270 162 282 172 270 182',5,'#1b8a3a')+txt(194,162,'01001000',25,'#1b6b2a')+''.join(ci(142+i*18,204,5,'#6f3cc4',0) for i in range(4))+txt(238,212,'= H',24,'#6f3cc4')
save('i14',b)
# 1.5 Bildbearbeitung: Berg wird zu Pixeln
b=W('#fde3ec')+r(150,72,216,166,'#8ed6f8',4,6)
def farbe(x,y):
    if (x-330)**2+(y-112)**2<340:return '#ffd21f'
    if y>212:return '#6bbf3a'
    h=abs(x-232)*1.12+98
    if y>h:return '#fff' if y<128 else '#7d8797'
    return '#8ed6f8'
b+=P('M153 212 232 98 334 212Z','#7d8797',3)+P('M232 98 211 128 224 122 233 132 243 121 258 128Z','#fff',2.5)+'<rect x="153" y="212" width="210" height="23" fill="#6bbf3a"/>'
for i in range(11):
    for k in range(13):
        x=258+i*12-3*0;y=75+k*12.4
        if x+12<=364:b+=f'<rect x="{x}" y="{y:.1f}" width="12.2" height="12.6" fill="{farbe(x+6,y+6)}" stroke="#11111130" stroke-width="1"/>'
b+=r(150,72,216,166,'none',4,6)+L('M258 75V235',4,'#fff',dash)+Gr('translate(84 178) rotate(32)',P('M-9-78H9V6H-9Z','#ff9a2e')+P('M-12 4H12V22H-12Z','#c3ccd3')+P('M-12 22H12Q14 44 0 60Q-14 44-12 22Z','#e2447a'))
save('i15',b)
# 1.6 Tabellenkalkulation
x,y,bw,bh=20,104,62,27
b=W('#e6f5da')+tabelle(x,y,3,4,bw,bh)
for z,(a,m,p) in enumerate((('Eis','2','4 €'),('Saft','3','6 €'),('Pizza','1','8 €')),1):b+=zelle(x,y,bw,bh,0,z,a)+zelle(x,y,bw,bh,1,z,m)+zelle(x,y,bw,bh,2,z,p)
b+=zelle(x,y,bw,bh,2,4,'18 €','#ffe14d')+r(x+24+2*bw,y+4*bh,bw,bh,'none',2,4,'#c4281c')
cx,cy=310,158
for a,e,c in((-90,-10,'#4fc0f5'),(-10,110,'#ff9a2e'),(110,270,'#e2453a')):
    p=lambda t:f'{cx+56*math.cos(math.radians(t)):.1f} {cy+56*math.sin(math.radians(t)):.1f}'
    b+=P(f'M{cx} {cy}L{p(a)}A56 56 0 0 1 {p(e)}Z',c,3.5)
save('i16',b)
# 1.7 Informationen beschaffen
b=W('#dcecff')+r(28,86,232,150,'#fff',8,4)+P('M28 110V94Q28 86 36 86H252Q260 86 260 94V110Z','#4f8fe0',4)+''.join(ci(42+i*13,98,4,c,1.5) for i,c in enumerate(('#e2453a','#ffd21f','#6bbf3a')))+r(48,122,150,24,'#fff',12,3)+txt(60,140,'Wer? Wann?',15,'#555',anchor=0)
b+=''.join(r(48,y,34,24,c,3,2)+L(f'M94 {y+7}H{e}M94 {y+17}H{e-30}',4,'#8a98a3') for y,c,e in((160,'#ffe14d',200),(194,'#f58fb0',180)))
b+=L('M302 192 352 240',15)+L('M302 192 352 240',8,'#ff9a2e')+ci(270,158,46,'#e3f6ffcc',7)+txt(270,175,'?',54,'#c4281c')
save('i17',b)
# 1.8 EVA
b=W('#efe6fb')+tisch(212)
b+=r(16,186,92,28,'#dfe4e8',5)+''.join(r(23+i*13,191+k*9,9,6,'#fff',1,1.5) for i in range(6) for k in range(2))
b+=r(152,108,72,106,'#4a5568',7)+r(163,120,50,10,'#aab4bf',2,2)+ci(188,190,8,'#6bbf3a',2.5)+r(168,142,40,30,'#ffd21f',4,2.5)+txt(188,163,'CPU',15)+r(270,114,104,72,'#2b3340',6)+r(278,121,88,57,'#8ed6f8',2,2)+P('M314 186h16v18h20v9h-56v-9h20Z','#4a5568')+txt(322,158,'Hallo',22)
for x1,x2 in((114,146),(230,264)):b+=L(f'M{x1} 160H{x2}M{x2-9} 151 {x2} 160 {x2-9} 169',5,'#c4281c')
b+=''.join(txt(x,242,t,17,'#fff','#111') if 0 else txt(x,239,t,16) for x,t in((62,'Eingabe'),(188,'Verarbeitung'),(322,'Ausgabe')))+txt(62,168,'E',40,'#6f3cc4')
save('i18',b)
# 1.9 Digitale Medien
b=W('#d7f3f0')+Gr('rotate(-8 110 160)',r(64,74,92,170,'#2b3340',14,4)+r(72,90,76,132,'#fff',4,2.5)+ci(110,232,5,'#8a98a3',0)+r(80,100,44,20,'#8ed6f8',8,2)+r(98,128,44,20,'#c9f0a8',8,2)+r(80,156,44,20,'#8ed6f8',8,2)+P('M122 202Q104 188 113 181Q120 178 122 186Q124 178 131 181Q140 188 122 202Z','#e2453a',2.5))
b+=P('M232 150Q206 148 212 124Q218 106 238 110Q248 80 282 86Q308 90 312 112Q346 108 350 132Q350 150 326 150Z','#fff',4)+L('M280 158V182M240 158 226 182M322 158 336 182',4,'#4f8fe0',dash)
b+=L('M264 200V188Q264 172 281 172Q298 172 298 188V200',7)+r(252,198,58,44,'#ffc021',7,4)+ci(281,215,6,'#111',0)+L('M281 216V230',5)
save('i19',b)
# 2.1.1 Brief
b=W('#ffe5d6')+Gr('rotate(4 270 160)',r(190,66,164,220,'#fff',3)+txt(204,90,'Anna Muster',14,anchor=0)+L('M206 106H270M206 118H258',3.5,'#8a98a3')+txt(340,136,'27.12.',13,anchor=1)+txt(204,160,'Bewerbung',19,'#1766b0',anchor=0)+''.join(L(f'M206 {y}H{e}',3.5,'#8a98a3') for y,e in((178,336),(192,340),(206,328),(220,300)))+L('M206 238q8-16 12 0t12-4 12 2 16-4',3,'#1b44c4'))
b+=r(22,132,146,96,'#fff6d6',5,4)+L('M24 136 95 188 166 136',4)+r(130,196,0,0,'none',0,0)+Gr('translate(150 96) rotate(38)',P('M-7-34H7V34L0 50-7 34Z','#1e88e5')+P('M-7 34H7L0 50Z','#ffe0c2',2.5))
save('i211',b)
# 2.2.1 WENN
x,y,bw,bh=26,82,78,30
b=W('#fff1c9')+tabelle(x,y,2,4,bw,bh,'#2c9a4b')
for z,(p,e,c) in enumerate((('62','ja','#bfe8a0'),('35','nein','#f9b4b0'),('81','ja','#bfe8a0'),('48','nein','#f9b4b0')),1):b+=zelle(x,y,bw,bh,0,z,p,s=19)+zelle(x,y,bw,bh,1,z,e,c,s=19)
b+=P('M300 80 358 124 300 168 242 124Z','#ffd21f',4)+txt(300,131,'≥ 50?' if ord('≥') in C else '50?',20)+L('M256 136 240 192M344 136 360 192',4)+r(212,192,60,34,'#bfe8a0',8)+txt(242,216,'ja',22)+r(318,192,64,34,'#f9b4b0',8)+txt(350,216,'nein',21)
save('i221',b)
# 2.2.2 Filter
b=W('#dff0ff')
for i,(c,x0) in enumerate((('#e2453a',26),('#ffd21f',58),('#e2453a',90),('#6bbf3a',122),('#4f8fe0',154),('#6bbf3a',186))):b+=r(x0+60,[72,84,70,86,72,84][i],26,20,c,3,2.5)
b+=P('M70 118H266L190 184V232L146 214V184Z','#c3ccd3',4)+'<ellipse cx="168" cy="118" rx="98" ry="13" fill="#e9eef1" stroke="#111" stroke-width="4"/>'+P('M196 222Q230 222 246 214','none',3.5,'#111',dash)
b+=r(262,150,106,84,'#fff',4)+''.join(L(f'M262 {150+i*28}H368',2.5) for i in(1,2))+''.join(r(272,155+i*28,24,18,'#6bbf3a',3,2.5)+L(f'M308 {164+i*28}H356',4,'#8a98a3') for i in range(3))
save('i222',b)
# 2.3.1 Datenbank
b=W('#e8e0fa')
for i,c in enumerate(('#7a5cd6','#9178e6','#ab96f2')):
    y=196-i*42;b+=P(f'M36 {y-14}V{y+18}A62 18 0 0 0 160 {y+18}V{y-14}Z',c,4)+f'<ellipse cx="98" cy="{y-14}" rx="62" ry="18" fill="{c}" stroke="#111" stroke-width="4"/>'+ci(142,y+14,4,'#8ed32b',1.5)
b+=L('M170 160H200M190 150 200 160 190 170',5,'#c4281c')+r(212,92,164,134,'#fff',4)+f'<rect x="214" y="94" width="160" height="30" fill="#7a5cd6"/>'+f'<rect x="214" y="159" width="160" height="32" fill="#ffe14d"/>'+''.join(L(f'M212 {y}H376',2.5) for y in(125,158,192))+L('M256 92V226',2.5)
for i,(a,n) in enumerate((('Nr','Name'),('1','Ali'),('2','Mia'),('3','Leon'))):
    b+=txt(234,116+i*33.5,a,19,'#fff' if i==0 else '#111')+txt(316,116+i*33.5,n,19,'#fff' if i==0 else '#111')
save('i231',b)
# 2.4.1 Dreitafelbild eines L-Koerpers
b=W('#fbf7ea')+P(''.join(f'M{x} 0V251' for x in range(10,390,20))+''.join(f'M0 {y}H390' for y in range(11,251,20)),'none',1,'#e3dcc4')
lk=P('M40 104V172H112V138H74V104Z','#8ed6f8',4)
b+=lk+r(140,104,42,68,'#8ed6f8',0,4)+L('M140 138H182',3,'#111','stroke-dasharray="7 6"')+r(40,192,72,42,'#8ed6f8',0,4)+L('M74 192V234',4)+L('M20 182H196M126 96V242',2,'#c4281c','stroke-dasharray="12 5 2 5"')
b+=P('M230 126V210H314V168H272V126Z','#ffc93b',4)+P('M230 126 266 100H308L272 126Z','#ffe88a',4)+P('M272 126 308 100V142L272 168Z','#e09e1a',4)+P('M272 168 308 142H350L314 168Z','#ffe88a',4)+P('M314 168 350 142V184L314 210Z','#e09e1a',4)+L('M230 220V240M314 220V240M230 232H314M238 227 230 232 238 237M306 227 314 232 306 237',2.5)+txt(272,228,'40',16)
save('i241',b)
# 2.4.2 CAD: Extrusion
b=W('#243248')+P(''.join(f'M{x} 0V251' for x in range(10,390,26))+''.join(f'M0 {y}H390' for y in range(9,251,26)),'none',1,'#3a4b66')
b+=P('M22 196 82 166 150 196 90 228Z','#4fc0f555',4,'#7fdcff')+'<ellipse cx="86" cy="197" rx="20" ry="10" fill="#243248" stroke="#7fdcff" stroke-width="4"/>'+L('M160 172H200M188 161 200 172 188 183',6,'#ffd21f')
b+=P('M216 138V196L292 232V174Z','#2f93cf',4)+P('M292 174V232L366 196V138Z','#1f6fa3',4)+P('M216 138 290 106 366 138 292 174Z','#8ed6f8',4)+'<ellipse cx="291" cy="139" rx="24" ry="12" fill="#17324a" stroke="#111" stroke-width="4"/>'+L('M291 96V66M281 78 291 64 301 78',5,'#8ed32b')
save('i242',b)
# 2.4.6 3D-Drucker und Gluehbirne
b=W('#fff3d1')+tisch(222)+ci(70,132,40,'#ffd21f',4)+P('M54 168H86V186Q86 194 78 194H62Q54 194 54 186Z','#aab4bf',4)+L('M58 178H82M58 150 64 134 70 146 76 134 82 150',3)+''.join(L(f'M{70+52*math.cos(a):.0f} {132+52*math.sin(a):.0f}L{70+64*math.cos(a):.0f} {132+64*math.sin(a):.0f}',4,'#ff9a2e') for a in(-2.9,-2.3,-.8,-.2))
b+=L('M132 152H168M157 141 168 152 157 163',5,'#c4281c')+r(190,66,176,156,'#dfe4e8',8,5)+r(204,80,148,116,'#fff',3,3.5)+L('M204 104H352',6,'#8a98a3')+r(262,94,34,22,'#e2653a',4)+P('M270 116H288L279 130Z','#4a5568')+r(214,184,128,10,'#4a5568',2,2.5)
for i in range(6):b+=r(244+i*2.5,176-i*8,70-i*5,8,('#6bbf3a','#7ed04a')[i%2],2,2)
save('i246',b)
# 2.5.1 Datennetze
b=W('#dff3e4')+L('M195 150 66 118M195 150 72 214M195 150 324 114M195 150 318 212',4,'#1b8a3a',dash)
b+=r(26,88,78,50,'#2b3340',5)+r(32,94,66,38,'#8ed6f8',2,2)+r(20,138,90,8,'#c3ccd3',3,2.5)+r(52,182,40,64,'#2b3340',7)+r(57,190,30,44,'#ffe14d',2,2)+r(284,84,84,54,'#c3ccd3',5)+r(296,72,60,18,'#fff',2,2.5)+L('M298 120H354',4)+r(292,176,60,68,'#4a5568',5)+''.join(L(f'M302 {y}H332',4,'#fff')+ci(342,y,3,'#8ed32b',0) for y in(190,206,222))
b+=r(148,136,94,40,'#ff9a2e',9,4)+L('M162 136V104M228 136V104',5)+''.join(ci(166+i*15,157,4.5,c,1.5) for i,c in enumerate(('#8ed32b','#8ed32b','#ffd21f')))+L('M180 116Q195 102 210 116M172 104Q195 82 218 104',4,'#c4281c')+txt(195,206,'192.168.0.1',17)
save('i251',b)
# 2.6.1 Algorithmen
b=W('#e3ecfb')+r(20,108,188,128,'#fff',2,4)+txt(32,132,'summe = 0',17,anchor=0)+L('M20 142H208',3)+txt(32,166,'für i = 1 bis 4',17,anchor=0)+L('M46 176H208M46 176V206',3)+txt(54,197,'erhöhe summe um i',14.5,'#1766b0',anchor=0)+L('M20 207H208',3)+txt(32,228,'Ausgabe: 10',17,anchor=0)
b=b.replace('M46 176V206','M46 176V207')+ci(302,166,64,'#fff',4)+logo('python-logo.png',246,112,112) if Image.open('bilder/python-logo.png').width<=Image.open('bilder/python-logo.png').height*1.4 else b.replace('M46 176V206','M46 176V207')+r(226,130,150,66,'#fff',10,4)+logo('python-logo.png',233,140,136)
save('i261',b)
# 2.7.3 KI
b=W('#d9d4f7')
kn=[[(44,112),(44,164),(44,216)],[(112,92),(112,138),(112,184),(112,230)],[(176,138),(176,190)]]
for a_,c_ in zip(kn,kn[1:]):
    for p_ in a_:
        for q_ in c_:b+=L('M%d %dL%d %d'%(*p_,*q_),2,'#6f5fc0')
for l_,c in zip(kn,('#4fc0f5','#ffd21f','#8ed32b')):b+=''.join(ci(*p_,11,c,3) for p_ in l_)
b+=L('M292 92V72',5)+ci(292,68,7,'#e2453a')+r(230,92,124,98,'#c9d3dc',18,4.5)+r(218,126,14,32,'#8a98a3',4,3)+r(352,126,14,32,'#8a98a3',4,3)+ci(266,134,15,'#fff',3.5)+ci(318,134,15,'#fff',3.5)+ci(269,136,6,'#1b44c4',0)+ci(321,136,6,'#1b44c4',0)+r(264,162,56,14,'#fff',5,3)+L('M278 162V176M292 162V176M306 162V176',2.5)+P('M250 251V212Q250 200 262 200H322Q334 200 334 212V251Z','#8a98a3',4)+r(278,190,28,10,'#5d6b75',2,3)+txt(292,238,'KI',28,'#fff')
save('i273',b)
# 2.8.1 Computergrafik
b=W('#1b2130')+'<g style="isolation:isolate">'+''.join(f'<circle cx="{x}" cy="{y}" r="50" fill="{c}" style="mix-blend-mode:screen"/>' for x,y,c in((108,118,'#ff0000'),(78,170,'#00ff00'),(138,170,'#0000ff')))+'</g>'+txt(108,100,'R',24,'#fff')+txt(56,192,'G',24)+txt(160,192,'B',24,'#fff')
b+=Gr('rotate(6 290 160)',P('M290 84Q222 86 216 152Q214 214 270 218Q292 218 284 198Q280 180 302 180H334Q364 178 362 146Q356 86 290 84Z','#e0b07a',4)+''.join(ci(x,y,12,c,3) for x,y,c in((250,122,'#00aeef'),(286,108,'#ec008c'),(322,124,'#ffe600'),(238,160,'#222'),(338,154,'#6bbf3a'))))
save('i281',b)
# 2.8.2 Animation
b=W('#ffe0ea')+tisch(218,'#8ecf6a')
pt=[(40,200),(92,140),(148,106),(204,134),(256,196)]
b+=L('M40 200Q92 100 148 106Q210 108 256 196',3,'#c4281c',dash)
for i,(x,y) in enumerate(pt):b+=f'<g opacity="{.3+.7*i/4:.2f}">'+(f'<ellipse cx="{x}" cy="{y+5}" rx="21" ry="13" fill="#ff9a2e" stroke="#111" stroke-width="3.5"/>' if i in(0,4) else ci(x,y,17,'#ff9a2e',3.5))+'</g>'
for i in range(5):b+=Gr(f'translate({300+i*3} {112-i*3})',r(0,0,66,84,'#fff',2,2.5))
b+=ci(345,134,13,'#ff9a2e',3)+L('M322 170H368',3,'#6bbf3a')+L('M300 206H372',0)
save('i282',b)
# 2.8.3 Audio und Video
b=W('#d6f0f7')+r(26,136,160,100,'#2b3340',6,4)+Gr('rotate(-12 28 132)','<clipPath id="k"><rect x="26" y="106" width="160" height="26"/></clipPath>'+r(26,106,160,26,'#fff',3,4)+'<g clip-path="url(#k)">'+''.join(P(f'M{x} 106h20l-14 26h-20Z','#2b3340',0) for x in range(36,200,40))+'</g>'+r(26,106,160,26,'none',3,4))+P('M86 160V214L130 187Z','#ffd21f',3.5)
b+=L('M238 176V152Q238 98 292 98Q346 98 346 152V176',9)+r(222,164,32,54,'#e2453a',10,4)+r(330,164,32,54,'#e2453a',10,4)+''.join(L(f'M{266+i*10} {188-h}V{188+h}',5,'#1766b0') for i,h in enumerate((8,20,30,16,26,10)))
save('i283',b)
# 2.8.4 Webdesign
b=W('#ffe7c2')+r(24,72,226,166,'#fff',9,4)+P('M24 98V81Q24 72 33 72H241Q250 72 250 81V98Z','#e2653a',4)+''.join(ci(40+i*14,85,4.5,c,1.5) for i,c in enumerate(('#fff','#ffd21f','#8ed32b')))+r(36,108,202,34,'#8ed6f8',3,2.5)+txt(137,133,'Meine Seite',22)+r(36,152,92,74,'#c9f0a8',3,2.5)+P('M42 222 72 182 92 204 104 192 122 222Z','#6bbf3a',2)+ci(108,168,8,'#ffd21f',2)+''.join(L(f'M140 {y}H{e}',4,'#8a98a3') for y,e in((160,236),(174,228),(188,236)))+r(140,202,62,24,'#e2653a',8,2.5)+txt(171,220,'Klick',15,'#fff')
b+=r(226,120,144,104,'#243248',8,4)+txt(238,150,'<h1>',23,'#8ed32b',anchor=0)+txt(256,179,'Hallo!',21,'#fff',anchor=0)+txt(238,208,'</h1>',23,'#8ed32b',anchor=0)
save('i284',b)
# 2.8.5 IT-Projekt
b=W('#e7dccb')+r(22,74,346,164,'#fff',6,6,'#8a5a34')+L('M137 78V234M253 78V234',2.5,'#b9b9b9')+''.join(txt(x,100,t,18) for x,t in((80,'Plan'),(195,'In Arbeit'),(310,'Fertig')))
for x,y,c,a in((38,112,'#ffe14d',-3),(84,120,'#f7a3c0',4),(52,172,'#8ed6f8',2),(152,116,'#c9f0a8',3),(198,152,'#ffc078',-4),(268,112,'#ffe14d',-2),(316,126,'#8ed6f8',3),(286,176,'#c9f0a8',-3)):
    b+=Gr(f'rotate({a} {x+20} {y+20})',r(x,y,42,42,c,2,2.5)+(L(f'M{x+11} {y+21}l8 9 13-18',4.5,'#1b8a3a') if x>260 else L(f'M{x+8} {y+14}h26M{x+8} {y+24}h20',3,'#555')))
save('i285',b)

# ---- Kapitel von Modul 1.4
def fg(x,y,c,sp=0):return r(x-17,y-26,34,56,c,7,3.5)+L(f'M{x+9} {y-26}V{y-56}',5)+r(x-10,y-18,20,12,'#d8f0fc',2,2)+''.join(L(f'M{x-9} {y+k}H{x+9}',2.5) for k in(4,11,18))
b=W('#d7f3e4')+kopf(66,172,P('M38 178Q32 140 66 140Q100 140 94 178Q90 156 70 156Q48 158 38 178Z','#7a3f1d'),'#ff9a2e')+kopf(324,172,P('M298 164Q296 136 326 138Q354 138 350 166Q336 154 322 156Q308 154 298 164Z','#2f2620'),'#6f3cc4')+fg(116,190,'#ffd21f')+fg(274,190,'#8ed32b')
b+=''.join(L(f'M{140+k*13} {158-k*5}Q{150+k*13} {172} {140+k*13} {186+k*5}',4,'#1766b0') for k in(0,1,2))+L('M196 172H238M227 162 238 172 227 182',5,'#c4281c')+txt(195,232,'Kanal',24,'#1766b0')
save('i14-1',b)
b=W('#ffe7c2')+ci(108,158,72,'#fff',6)+''.join(L(f'M{108+60*math.sin(a*math.pi/6):.0f} {158-60*math.cos(a*math.pi/6):.0f}L{108+(50 if a%3 else 44)*math.sin(a*math.pi/6):.0f} {158-(50 if a%3 else 44)*math.cos(a*math.pi/6):.0f}',4) for a in range(12))+L(f'M108 158L{108+30*math.cos(math.radians(-55)):.0f} {158+30*math.sin(math.radians(-55)):.0f}M108 158L{108+46*math.cos(math.radians(-30)):.0f} {158+46*math.sin(math.radians(-30)):.0f}',6)+L('M108 158 84 196',3,'#c4281c')+ci(108,158,6,'#c4281c',2)
b+=r(212,106,154,92,'#2b3340',14,5)+r(224,120,130,64,'#c9f0a8',5,3)+txt(289,168,'13:10',42)+r(234,198,20,12,'#2b3340',2,3)+r(324,198,20,12,'#2b3340',2,3)
save('i14-2',b)
b=W('#e8dcc8')+tisch(206,'#a9713f')+r(48,180,230,28,'#7a4a28',5,4)+L('M86 166H238',9,'#d9a441')+L('M84 162H240M84 171H240',2.5)+r(140,158,18,24,'#d9a441',3,3)+L('M228 160V140',8)+P('M206 140Q206 122 228 122Q250 122 250 140Z','#2b3340',4)+r(78,172,14,10,'#d9a441',2,2.5)+L('M278 194Q330 196 330 150V120',4,'#c4281c')
for x,c in((60,0),(82,0),(104,0),(140,1),(186,1),(232,1),(276,0),(298,0),(320,0)):b+=ci(x,92,8,'#1766b0',2.5) if not c else r(x-14,84,32,16,'#1766b0',8,2.5)
save('i14-3',b)
def birne(x,y,an):return (''.join(L(f'M{x+38*math.cos(a):.0f} {y+38*math.sin(a):.0f}L{x+47*math.cos(a):.0f} {y+47*math.sin(a):.0f}',4,'#ffd21f') for a in(-2.6,-2.05,-1.57,-1.1,-.55)) if an else '')+ci(x,y,30,'#ffd21f' if an else '#5d6b86',4)+L(f'M{x-8} {y+6}L{x-4} {y-8} {x} {y+2} {x+4} {y-8} {x+8} {y+6}',2.5)+r(x-12,y+26,24,18,'#aab4bf',3,3)
b=W('#24304a')+''.join(birne(56+i*93,132,a)+txt(56+i*93,206,str(a),34,'#fff')+txt(56+i*93,238,w,22,'#8ed6f8') for i,(a,w) in enumerate(((1,'8'),(0,'4'),(1,'2'),(1,'1'))))
save('i14-4',b)
b=W('#ffdfe8')+r(24,120,84,70,'#fff',10,4)+txt(66,170,'13',48)+r(144,92,102,126,'#4f8fe0',12,5)+r(158,106,74,34,'#d8f0fc',4,3)+txt(195,132,': 2',26)+ci(172,176,17,'#ffd21f',3.5)+ci(216,180,21,'#ffd21f',3.5)+ci(172,176,5,'#111')+ci(216,180,6,'#111')+r(282,120,92,70,'#fff',10,4)+txt(328,168,'1101',37,'#1b6b2a')+L('M112 155H138M130 146 138 155 130 164M250 155H276M268 146 276 155 268 164',5,'#c4281c')
save('i14-5',b)
b=W('#e3f0ff')+txt(66,176,'A',88,'#c4281c')
SM=['00111100','01111110','11011011','11111111','11011011','11100111','01111110','00111100']
b+=r(126,94,132,132,'#fff',2,4)+''.join(f'<rect x="{128+x*16}" y="{96+y*16}" width="16" height="16" fill="{"#ffc021" if z=="1" else "#fff"}" stroke="#9aa7b0" stroke-width="1"/>' for y,l in enumerate(SM) for x,z in enumerate(l))
b+=L('M300 190V108L350 96V178',7)+f'<ellipse cx="286" cy="192" rx="17" ry="12" fill="#6f3cc4" stroke="#111" stroke-width="4"/><ellipse cx="336" cy="180" rx="17" ry="12" fill="#6f3cc4" stroke="#111" stroke-width="4"/>'+L('M300 124 350 112',6)+txt(66,222,'0100…',22)+txt(320,226,'1011…',22)
save('i14-6',b)
b=W('#e4f5d6')+tisch(226)
for x,s_,t,c,z in((22,30,'Bit','#4fc0f5',14),(66,56,'Byte','#8ed32b',20),(136,88,'KB','#ffc93b',34),(238,132,'MB','#ff8a5c',50)):b+=r(x,226-s_,s_,s_,c,5,4)+P(f'M{x} {226-s_}l{s_*.16:.0f} {-s_*.16:.0f}h{s_*.94:.0f}l{-s_*.1:.0f} {s_*.16:.0f}Z',c,3)+txt(x+s_/2,226-s_/2+z*.35,t,z if t!='Bit' else 13)
save('i14-7',b)
b=W('#dfe6ff')+r(150,66,92,172,'#2b3340',15,5)+r(158,84,76,136,'#fff',4,2.5)+ci(196,229,5,'#8a98a3',0)
b+=''.join(r(166 if i%2==0 else 182,y,44,20,c,8,2) for i,(y,c) in enumerate(((94,'#8ed6f8'),(120,'#c9f0a8'),(146,'#8ed6f8'),(172,'#c9f0a8'))))
b+=r(24,112,96,62,'#fff6d6',6,4)+L('M26 114 72 150 118 114',4)+ci(120,112,15,'#e2453a',3.5)+txt(120,119,'1',20,'#fff')+P('M274 176Q270 132 296 134H346Q372 132 368 176Q364 204 346 186L338 176H304L296 186Q278 204 274 176Z','#6f3cc4',4)+L('M296 146V166M286 156H306',5,'#fff')+ci(338,150,5,'#ffd21f',2)+ci(350,162,5,'#8ed32b',2)
save('i14-8',b)
b=W('#ffe9a8')+r(26,112,150,106,'#4a5568',12,5)+r(68,96,48,20,'#4a5568',5,4)+ci(101,166,38,'#d8f0fc',6)+ci(101,166,21,'#1766b0',4)+ci(93,157,6,'#fff',0)+r(142,122,22,13,'#ffd21f',3,3)+ci(286,158,66,'#fff',7)+P('M311 137A34 34 0 1 0 311 179','none',12)
save('i14-9',b)
b=W('#d3f1ec')+r(22,108,160,108,'#fff',10,4)+r(36,124,50,60,'#8ed6f8',4,3)+ci(61,146,12,'#ffe0c2',3)+P('M41 183Q43 162 61 162Q79 162 81 183Z','#e2653a',3)+r(98,126,68,12,'#2b3340',2,0)+r(98,148,56,12,'#2b3340',2,0)+r(98,170,62,12,'#2b3340',2,0)+L('M36 200H120',4,'#8a98a3')
b+=P('M286 84Q322 104 358 102Q362 194 286 232Q210 194 214 102Q250 104 286 84Z','#2c9a4b',6)+r(258,150,56,44,'#ffd21f',7,4)+L('M268 150V136Q268 118 286 118Q304 118 304 136V150',7)+ci(286,168,6,'#111',0)+L('M286 168V182',5)
save('i14-10',b)
b=W('#2b2144')+f'<rect y="224" width="390" height="27" fill="#4a3a6b"/>'+P('M40 224V76H176V224Z','#8a98a3',5)+r(54,90,108,64,'#aab4bf',4,3)+r(54,162,108,54,'#aab4bf',4,3)+ci(150,160,7,'#ffd21f',3)
b+=r(206,96,160,98,'#111827',10,5,'#8ed32b')+txt(286,132,'CODE',24,'#8ed32b')+''.join(r(219+i*28,146,23,34,'#243248',4,2.5,'#8ed32b')+txt(230.5+i*28,172,z,24,'#ffd21f') for i,z in enumerate('1?0?0'))+P('M96 106H120V130Q120 142 108 142Q96 142 96 130Z','#111',0)
b=b.replace(P('M96 106H120V130Q120 142 108 142Q96 142 96 130Z','#111',0),''.join(ci(80+i*28,122,8,c,3) for i,c in enumerate(('#e2453a','#ffd21f','#e2453a'))))
save('i14-11',b)
# Kommunikationsmodell mit Nummern, Zaehlhand
nr=lambda x,y,n:ci(x,y,16,'#ffd21f',3.5)+txt(x,y+8,str(n),23)
b=W('#d7f3e4')+kopf(66,172,P('M38 178Q32 140 66 140Q100 140 94 178Q90 156 70 156Q48 158 38 178Z','#7a3f1d'),'#ff9a2e')+kopf(324,172,P('M298 164Q296 136 326 138Q354 138 350 166Q336 154 322 156Q308 154 298 164Z','#2f2620'),'#6f3cc4')+fg(116,190,'#ffd21f')+fg(274,190,'#8ed32b')
b+=L('M144 180H242M230 169 242 180 230 191',5,'#c4281c')+''.join(L(f'M{158+k*24} 150q8 9 0 18',4,'#1766b0') for k in range(3))
b+=nr(60,112,1)+nr(125,104,2)+nr(195,122,3)+nr(265,104,4)+nr(330,112,5)
save('i14-modell',b)
# Zaehlhand: erst alle Teile schwarz und dick, dann dieselben Teile in Hautfarbe darueber, so entsteht ein sauberer Umriss
H='#ffcf9f';HD='#eeb27c'
b=W('#8fd3ff')+''.join(P(f'M150 175L{150+420*math.cos(math.radians(a)):.0f} {175+420*math.sin(math.radians(a)):.0f}L{150+420*math.cos(math.radians(a+10)):.0f} {175+420*math.sin(math.radians(a+10)):.0f}Z','#a9deff',0) for a in range(0,360,20))
teile=[('M134 180L196 184L184 214H136Z',34),('M154 210V262',56),('M132 176L118 104',29),('M160 172L161 90',29),('M136 216Q98 206 74 158',29)]
b+=''.join(P(d,'#111',w+9) for d,w in teile)+''.join(P(d,H,w,H) for d,w in teile)
b+=L('M146 172L144 145',4.5)+L('M124 192Q142 198 144 218',3.5,HD)+L('M168 222Q186 220 196 208',3.5,HD)
for d,w,z,x,y,g in(('M189 160V186',27,'8',189,182,22),('M213 172V190',23,'16',213,187,16)):b+=P(d,'none',w+9)+P(d,'none',w,H)+txt(x,y,z,g,'#93592a')
b+=txt(116,113,'2',26)+txt(161,99,'4',26)+txt(81,171,'1',26)
# Aermel
b+=r(114,234,84,30,'#2c9a4a',7,4.5)+L('M124 243V251M140 243V251M156 243V251M172 243V251M186 243V251',3,'#1d6e33')
# kleine Strahlen an den ausgestreckten Fingern
b+=L('M94 74 87 64M112 70 111 60M132 74 137 66M181 72 188 63M190 88 201 85M52 136 43 129M46 154 35 153M66 132 63 121',4.5,'#ffd21f')
b+=P('M268 86H364Q378 86 378 100V194Q378 208 364 208H268Q254 208 254 194V160L234 148L254 138V100Q254 86 268 86Z','#fff',4.5)+txt(308,140,'111',50,'#1b44c4')+txt(354,148,'2',24,'#1b44c4')+txt(316,192,'= 7',44)
save('i14-12',b)
# ---- weitere Kapitelbilder 1.4
b=W('#dff0ff')+r(24,120,92,70,'#fff',10,4)+txt(70,168,'1101',37,'#1b6b2a')+r(144,92,102,126,'#ff9a2e',12,5)+r(156,106,78,34,'#fff8e6',4,3)+txt(195,129,'8+4+1',18)+ci(172,176,17,'#ffd21f',3.5)+ci(216,180,21,'#ffd21f',3.5)+ci(172,176,5,'#111')+ci(216,180,6,'#111')+r(282,120,84,70,'#fff',10,4)+txt(324,170,'13',48)+L('M120 155H138M130 146 138 155 130 164M250 155H276M268 146 276 155 268 164',5,'#c4281c')
save('i14-13',b)
b=W('#3a1f3f')+''.join(ci(x,y,2,'#fff',0) for x,y in((30,88),(80,72),(150,96),(210,70),(260,92),(350,78),(372,120)))+P('M0 206Q90 188 190 208T390 200V251H0Z','#c1592f',3.5)
b+=r(60,150,124,34,'#c9d3dc',8,4)+L('M88 150V128',5)+r(66,106,46,26,'#c9d3dc',6,4)+ci(80,119,7,'#4fc0f5',2.5)+ci(98,119,7,'#4fc0f5',2.5)+L('M160 150V126',4)+P('M138 126Q160 98 182 126Z','#fff',3.5)+''.join(ci(x,200,15,'#4a5568',4)+ci(x,200,5,'#c9d3dc',2) for x in(76,122,168))
b+=L('M196 110q10 10 0 22M208 102q18 18 0 38',4,'#ffd21f')+''.join(f'<rect x="{250+x*14}" y="{98+y*14}" width="14" height="14" fill="{"#111" if z=="1" else "#fff"}" stroke="#8a98a3" stroke-width="1"/>' for y,l in enumerate(("0011000","0111100","1111110","0111100","0111100","1111110","1000010")) for x,z in enumerate(l))+r(249,97,100,100,'none',2,4)
save('i14-14',b)
b=W('#ffe9d6')+P('M40 108 118 96V226L40 238Z','#e2653a',4)+P('M350 108 272 96V226L350 238Z','#e2653a',4)+r(118,96,154,130,'#ff9a5c',2,4)+Gr('rotate(-4 160 130)',r(130,106,58,44,'#fff',2,3)+L('M138 118H178M138 128H170M138 138H176',3,'#8a98a3'))+r(202,108,58,40,'#8ed6f8',2,3)+P('M206 144 222 122 234 136 242 126 256 144Z','#6bbf3a',2)+r(130,164,58,50,'#ffe14d',2,3)+txt(159,196,'@',30)+Gr('rotate(5 230 188)',r(202,162,56,52,'#c9f0a8',2,3)+P('M230 204Q212 190 221 181Q228 178 230 186Q232 178 239 181Q248 190 230 204Z','#e2453a',2.5))+P('M52 128 104 120V160L52 168Z','#fff',3)+P('M286 120 338 128V168L286 160Z','#fff',3)
save('i14-15',b)
b=W('#e6ecfb')+tisch(224)+r(150,72,218,124,'#fff',5,5)+r(164,88,52,42,'#8ed6f8',3,2.5)+L('M230 96H350M230 110H336M230 124H346',4,'#8a98a3')+''.join(r(172+i*42,186-h,28,h,c,2,2.5) for i,(h,c) in enumerate(((24,'#ffc021'),(42,'#6bbf3a'),(32,'#e2653a'),(46,'#6f3cc4'))))+kopf(74,150,P('M46 156Q40 118 74 118Q108 118 102 156Q98 134 78 134Q56 136 46 156Z','#7a3f1d'),'#2c9a4b')+L('M104 200 148 168',9,'#2c9a4b')+L('M104 200 148 168',0)+ci(150,166,7,'#ffe0c2',3)
save('i14-16',b)

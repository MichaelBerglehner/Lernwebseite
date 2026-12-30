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
# 1.1 Texterfassung entsteht in bilder-1-1.py
# 1.2 Programmierung mit Scratch entsteht in bilder-1-2.py
# 1.3 Textverarbeitung entsteht in bilder-1-3.py
# 1.4 Informationsaustausch entsteht in bilder-1-4.py
# 1.5 Bildbearbeitung: Berg wird zu Pixeln entsteht in bilder-1-5.py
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
# 1.7 Informationen beschaffen entsteht in bilder-1-7.py
# 1.8 EVA entsteht in bilder-1-8.py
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

# Titelbilder und Zeichnungen fuer Modul 1.6
from ort import *;import os;os.chdir(SEITE)
_s=open(HIER+'bilder-informatik-module.py').read();_z=_s.split('\n');exec('\n'.join(_z[:next(i for i,l in enumerate(_z) if l.startswith('save('))-1]) if 0 else '\n'.join(_z[:10])+'\n'+'\n'.join(l for l in _z if l.startswith('kopf=')))
GR,GD,HG='#2c9a4a','#1d6e33','#e9edf0'
def netz(x,y,bw,bh,sp,ze,f={},t={},kopf=True,sz=15,sw=2.5):
    """Tabellenblatt: f = Farben, t = Texte je (Spalte, Zeile)"""
    o=''
    if kopf:
        o+=r(x,y,bw*.55,bh*.75,'#cfd7dc',0,sw)
        for i in range(sp):o+=r(x+bw*.55+i*bw,y,bw,bh*.75,'#cfd7dc',0,sw)+txt(x+bw*(1.05+i),y+bh*.57,chr(65+i),sz*.85)
        for j in range(ze):o+=r(x,y+bh*(.75+j),bw*.55,bh,'#cfd7dc',0,sw)+txt(x+bw*.275,y+bh*(1.25+j)+sz*.3,str(j+1),sz*.85)
        x+=bw*.55;y+=bh*.75
    for j in range(ze):
        for i in range(sp):
            o+=r(x+i*bw,y+j*bh,bw,bh,f.get((i,j),'#fff'),0,sw)
            if (i,j) in t:
                a=t[i,j];a=a if isinstance(a,tuple) else (a,'#111');o+=txt(x+(i+.5)*bw,y+(j+.5)*bh+sz*.36,a[0],sz,a[1])
    return o
kreuz=lambda x,y,s=16,c='#111':L(f'M{x-s} {y}H{x+s}M{x} {y-s}V{y+s}',9,'#fff')+L(f'M{x-s} {y}H{x+s}M{x} {y-s}V{y+s}',5,c)
def strahl(c1,c2,x=195,y=150):
    import math
    return W(c1)+''.join(P(f'M{x} {y}L{x+500*math.cos(math.radians(a)):.0f} {y+500*math.sin(math.radians(a)):.0f}L{x+500*math.cos(math.radians(a+11)):.0f} {y+500*math.sin(math.radians(a+11)):.0f}Z',c2,0) for a in range(0,360,22))
sv=lambda n,b:save(f'i16-{n}',b)
# 1 Fenster mit markierter Zelle
sv(1,W('#d3f0dc')+r(116,104,262,170,'#fff',10,4.5)+P('M116 128V114q0-10 10-10h242q10 0 10 10v14Z',GR,4.5)+ci(134,116,4,'#fff',0)+ci(148,116,4,'#fff',0)+netz(124,134,69,30,3,3,{(2,1):'#ffe14d'},{(2,1):'C2',(0,0):'Stück',(1,0):'34',(0,1):'Preis'},sz=18)+r(124+38+138,134+22.5+30,69,30,'none',0,6,'#c4281c')+Gr('translate(58 190) scale(1.15)',P('M0 44q-46-30-44-58 2-24 24-24 14 0 20 14 6-14 20-14 22 0 24 24 2 28-44 58Z','#ffcf6b',4.5)+L('M-36 0L6 38M-34-26L26 26M-10-34L38 8M36 0L-6 38M34-26L-26 26M10-34L-38 8',3,'#c98a2d')))
# 2 Rucksack und Liste
sv(2,W('#bfe6f7')+tisch(222,'#7fbf5a')+P('M50 226V136q0-44 44-44t44 44v90Z','#e8663c',5)+P('M74 96V84q0-14 20-14t20 14v12','none',6)+r(64,168,60,46,'#f59a6a',10,4.5)+L('M64 186H124',4)+r(86,180,16,12,'#ffd21f',3,3)+r(66,122,56,26,'#f59a6a',8,4)+Gr('rotate(4 270 160)',r(186,82,170,156,'#fff',8,4.5)+r(186,82,170,32,'#8ed32b',8,4.5)+txt(271,106,'Packliste',21)+''.join(r(200,126+k*27,17,17,'#fff',3,3)+txt(226,140+k*27,t,16,anchor=0) for k,t in enumerate(('Schlafsack','Lampe','Socken','Zahnbürste')))+''.join(L(f'M203 {134+k*27}l5 6 9-13',4.5,GR) for k in(0,1,2))))
# 3 Stundenplan
FA=['#ff9a9a','#8ed6f8','#ffe14d','#b9e38c','#cdbcf3','#ffc078'];import random;_r=random.Random(4)
b=W('#ffe9c7')+r(96,70,276,172,'#fff',8,5)+r(96,70,276,28,'#1a6f8e',8,5)+txt(234,91,'Mein Stundenplan',18,'#fff')
for j in range(5):
    for i in range(5):b+=(r(134+i*47,122+j*23,47,23,_r.choice(FA),0,2.5) if j!=3 else '')
b+=r(134,122+69,235,23,HG,0,2.5)+txt(251,208,'Pause',16)+''.join(txt(157+i*47,117,t,15) for i,t in enumerate(('Mo','Di','Mi','Do','Fr')))+''.join(txt(116,139+j*23,t,14) for j,t in enumerate(('1','2','3','','4')))
sv(3,b+Gr('rotate(-32 52 180)',r(40,112,24,96,'#ffd21f',2,4.5)+P('M40 208l12 26 12-26Z','#ffe0c2',4.5)+P('M48 225l4 9 4-9Z','#111',2)+r(40,100,24,16,'#f28ba8',4,4.5)))
# 4 Ausfuellen
sv(4,W('#dcd3fb')+r(58,86,120,38,'#fff',0,4)+txt(118,112,'Montag',21)+''.join(r(58,124+k*38,120,38,'#f3effe',0,3,'#8a7bc4')+txt(118,150+k*38,t,21,'#6f5cb8') for k,t in enumerate(('Dienstag','Mittwoch','Donnerst.')))+r(58,86,120,38,'none',0,6,GR)+r(170,116,15,15,GR,1,3,'#fff')+L('M206 126V214M192 200l14 15 14-15',6,'#c4281c')+''.join(r(252,86+k*38,78,38,'#fff' if k<2 else '#f3effe',0,3.5 if k<2 else 3,'#111' if k<2 else '#8a7bc4')+txt(291,113+k*38,str(5*k+5),23,'#111' if k<2 else '#6f5cb8') for k in range(4))+r(252,86,78,76,'none',0,6,GR)+r(322,154,15,15,GR,1,3,'#fff')+kreuz(348,184,15))
# 5 Fundkiste
sv(5,W('#ffe08a')+tisch(226)+P('M116 132q2-44 44-46 40 0 44 46Z','#e0527a',4.5)+ci(160,82,11,'#fff',4)+r(112,124,96,18,'#fff',8,4.5)+r(226,78,40,70,'#4fc0f5',10,4.5)+r(236,60,20,20,'#2a78c2',4,4.5)+P('M282 144V104h26l6 14 34 6q12 4 12 20Z','#8ed32b',4.5)+L('M312 112l-6 8M320 116l-5 8',3)+P('M76 140H352L334 232H94Z','#c98a4b',5)+L('M84 170H346M90 200H340',4,'#8f5a28')+r(150,158,128,46,'#fff',6,4.5)+txt(214,189,'Fundkiste',23))
# 6 Etiketten
def tag(x,y,t,c,d,s=25):return Gr(f'rotate({d} {x} {y})',P(f'M{x-60} {y}l24-26h84q10 0 10 10v32q0 10-10 10h-84Z',c,4.5)+ci(x-38,y,6,'#fff',3.5)+txt(x+12,y+9,t,s))
sv(6,W('#c9f0e6')+L('M20 70Q190 104 380 66',4,'#7a4a28')+L('M66 82L64 138M190 94L186 170M318 80L322 132',3,'#7a4a28')+tag(104,144,'9,50 €','#ffe14d',-5,23)+tag(222,190,'25 %','#ff9a7a',4,29)+tag(308,132,'12.03.','#8ed6f8',6,24)+tag(92,218,'Text','#cdbcf3',4,27))
# 7 Waage
sv(7,W('#ffd9e2')+tisch(230)+P('M110 154H282L300 226H92Z','#dfe4e8',5)+r(146,172,100,38,'#c9f0a8',6,4.5)+txt(196,199,'0,18 kg',23)+r(86,140,220,16,'#9aa7b0',8,5)+P('M196 138q-40 2-40-34 0-28 28-26 8 0 12 5 4-5 12-5 28-2 28 26 0 36-40 34Z','#e8483b',5)+L('M196 84q0-12 8-18',5,'#7a4a28')+P('M204 74q12-14 26-6-8 14-26 6Z','#8ed32b',3.5)+r(318,92,54,34,'#fff',4,3.5)+txt(345,116,'"kg"',19,GD))
# 8 Formel
sv(8,strahl('#ffe9a6','#fff2c4')+r(34,74,322,46,'#fff',6,5)+r(34,74,58,46,GR,6,5)+txt(63,105,'fx',28,'#fff')+txt(108,107,'=B2*C2',30,'#1b44c4',anchor=0)+netz(56,136,88,36,3,2,{(0,0):'#8ed6f8',(1,0):'#8ed6f8',(2,0):'#b9e38c'},{(0,0):'0,90',(1,0):'12',(2,0):('10,80',GD),(0,1):'1,50',(1,1):'8'},kopf=False,sz=22)+L('M100 200q44 30 86 6',0)+txt(195,240,'B2 mal C2',21,'#7a5a10'))
# 9 Wiederholung
sv(9,W('#bfe6f7')+Gr('translate(0 6)',L('M114 150A82 82 0 0 1 262 104',14,'#111')+L('M114 150A82 82 0 0 1 262 104',7,'#ff9a2e')+P('M250 84l28 24-34 14Z','#ff9a2e',4.5)+L('M276 150A82 82 0 0 1 128 196',14,'#111')+L('M276 150A82 82 0 0 1 128 196',7,'#8ed32b')+P('M140 216l-28-24 34-14Z','#8ed32b',4.5)+netz(149,116,46,24,2,3,{(0,0):'#ffe14d',(1,0):'#ffe14d'},{},kopf=False))+Gr('rotate(8 336 170)',r(306,120,62,92,'#fff',6,4)+''.join(L(f'M314 {140+k*24}l6 7 9-14',4.5,GR)+L(f'M336 {140+k*24}h22',4,'#9aa7b0') for k in range(3)))+Gr('rotate(-8 50 170)',r(20,124,60,84,'#ffe14d',6,4)+txt(50,184,'?',52)))
# 10 Summe
sv(10,strahl('#2a4f8f','#345c9f',120,150)+P('M68 74H182V104H122L156 148 122 196H184V228H66V200L108 148 66 100Z','#ffe14d',6)+''.join(r(236,82+k*28,96,28,'#fff',0,3.5)+txt(284,103+k*28,t,21) for k,t in enumerate(('48','61','55','39')))+r(236,200,96,34,'#8ed32b',0,4.5)+txt(284,226,'203',26)+L('M214 88Q202 88 202 100V130Q202 140 192 141 202 142 202 152V178Q202 192 214 192',0))
# 11 Podest
sv(11,W('#e6dcff')+tisch(228,'#b39ddb')+r(56,164,86,64,'#ffc078',0,5)+r(152,136,86,92,'#ffe14d',0,5)+r(248,116,86,112,'#8ed32b',0,5)+txt(99,206,'MIN',25)+txt(195,190,'Ø',34)+txt(291,182,'MAX',27)+ci(99,140,20,'#fff',4)+txt(99,148,'2',24)+ci(195,112,20,'#fff',4)+txt(195,120,'6',24)+ci(291,92,20,'#fff',4)+txt(291,100,'9',24))
# 12 Diagramme
sv(12,W('#fff0c2')+r(28,76,190,160,'#fff',8,5)+L('M50 92V214H204',5)+''.join(r(62+k*36,214-h,26,h,c,2,4) for k,(h,c) in enumerate(((52,'#4fc0f5'),(98,'#ff9a2e'),(74,'#8ed32b'),(116,'#e0527a'))))+ci(300,156,70,'#4fc0f5',5)+P('M300 156V86A70 70 0 0 1 366.500 177.600Z','#ffe14d',5)+P('M300 156L366.500 177.600A70 70 0 0 1 266 217.200Z','#ff7a6b',5))
# 13 Lupe ueber Tabelle
sv(13,W('#d8ecd0')+netz(40,72,76,34,3,4,{(i,0):'#cfe0f5' for i in range(3)}|{(2,2):'#ffb0a8'},{(0,0):'Ware',(1,0):'Preis',(2,0):'Kosten',(0,1):'Saft',(1,1):'1,50',(2,1):'12,00',(0,2):'Brezel',(1,2):'0,90',(0,3):'Apfel',(1,3):'0,60'},kopf=False,sz=17)+L('M296 200L352 242',18)+L('M296 200L352 242',9,'#c98a4b')+ci(248,164,48,'#eaf6ff',8)+txt(248,176,'7,8?',34,'#c4281c')+txt(332,112,'!',74,'#ff9a2e',st='#111'))
# 14 Relative Bezuege
sv(14,W('#ffd6b8')+''.join(r(110,78+k*52,176,42,c,6,4.5)+txt(198,108+k*52,t,26,f) for k,(t,c,f) in enumerate((('=B2+C2','#fff','#111'),('=B3+C3','#fff4cc','#a05a00'),('=B4+C4','#fff4cc','#a05a00'))))+''.join(P(f'M290 {98+k*52}q42 4 40 28 0 20-30 24','none',6)+P(f'M312 {138+k*52}l-14 13 16 10','none',6) for k in(0,1))+r(278,111,15,15,GR,1,3,'#fff')+kreuz(76,108,14)+L('M76 136V214M62 200l14 15 14-15',6,'#c4281c'))
# 15 Training
sv(15,W('#cfe8ff')+tisch(228,'#7aa7d0')+Gr('rotate(-10 195 160)',r(60,146,270,20,'#9aa7b0',8,5)+r(74,100,30,112,'#2b3340',8,5)+r(52,118,22,76,'#e8483b',8,5)+r(286,100,30,112,'#2b3340',8,5)+r(316,118,22,76,'#e8483b',8,5)+netz(134,122,41,23,3,3,{(0,0):'#b9e38c',(1,0):'#b9e38c',(2,0):'#b9e38c'},{(0,1):'3',(1,1):'7',(2,1):'9',(0,2):'4',(1,2):'8',(2,2):'2'},kopf=False,sz=17)))
# 16 Festgenagelt
sv(16,strahl('#ffd0dc','#ffdfe7',195,160)+Gr('rotate(-4 195 170)',r(76,120,238,96,'#fff',8,6)+txt(195,190,'$B$1',62,'#1b44c4'))+''.join(P(f'M{x-20} {y}q20-16 40 0l-9 12v18h11v10h-44v-10h11v-18Z',c,4.5)+L(f'M{x} {y+40}v18',5) for x,y,c in((92,82,'#e8483b'),(306,68,'#e8483b'))))
# 17 Sommerfest
b=W('#a9dcff')+P('M0 206Q100 180 200 204T390 196V251H0Z','#7fc65a',4.5)+L('M0 74Q100 118 200 84T390 78',3.5)
for k,(x,y) in enumerate(((22,85),(62,96),(104,101),(146,97),(188,89),(230,82),(272,81),(314,84),(356,83))):b+=P(f'M{x} {y}h26l-13 24Z',['#e8483b','#ffd21f','#8ed32b','#8e5cc4'][k%4],3.5)
b+=P('M60 164L130 112 200 164Z','#fff',5)+P('M95 138L130 112 118 164H60Z','#e8483b',4)+P('M130 112L165 138 200 164H146Z','#e8483b',4)+r(70,164,120,60,'#fff3dc',0,5)+r(82,192,96,32,'#c98a4b',3,4.5)+''.join(ci(x,186,8,'#ffcf6b',3) for x in(100,122,144,164))
sv(17,b+''.join(r(240+k*32,226-h,24,h,c,2,4.5) for k,(h,c) in enumerate(((44,'#4fc0f5'),(84,'#ff9a2e'),(62,'#e0527a'),(100,'#ffe14d')))))
# 18 Linie mit Lupe
sv(18,W('#e2f3d2')+r(40,74,250,164,'#fff',8,5)+''.join(L(f'M66 {106+k*28}H276',2,'#c3cbd0') for k in range(4))+L('M66 88V218H276',5)+L('M78 200L112 176 146 184 180 136 214 146 262 96',7,'#c4281c')+''.join(ci(x,y,7,'#fff',4,'#c4281c') for x,y in((78,200),(112,176),(146,184)))+L('M312 196L354 238',18)+L('M312 196L354 238',9,'#c98a4b')+ci(268,146,54,'#eaf6ff',8)+L('M222 158L256 162 306 112',9,'#c4281c')+ci(256,162,11,'#fff',5,'#c4281c')+txt(286,178,'28',26))
# 19 Spendenlauf
sv(19,W('#ffe3a3')+P('M-10 251Q190 196 400 222V260H-10Z','#e8663c',4.5)+L('M10 246Q190 212 390 234',3,'#fff')+P('M70 196V128q0-12 14-10 16 24 40 18l20-6 34 30q12 9 44 12 30 4 28 32Z','#4fc0f5',5.5)+P('M64 196H256q8 0 8 10 0 14-16 14H80q-16 0-16-24Z','#fff',5.5)+L('M134 142l22-14M150 156l22-14M168 168l20-13',5)+P('M84 150q34 24 74 40','none',5,'#fff')+L('M44 140H14M50 164H8M44 188H18',6,'#fff')+P('M316 142q-34-26-32-48 2-18 18-18 10 0 14 10 4-10 14-10 16 0 18 18 2 22-32 48Z','#e8483b',5)+txt(316,114,'€',26,'#fff'))
# 20 Bus
sv(20,W('#bfe9ff')+P('M0 190Q70 120 140 182 220 90 310 176 350 140 400 176V251H0Z','#9bcf7c',4)+r(0,212,390,39,'#69747d',0,0)+L('M0 212H390',4.5)+L('M20 234H70M110 234H160M200 234H250M290 234H340',4.5,'#fff')+P('M62 212V120q0-18 18-18H300q24 0 32 26l12 40v44Z','#ffd21f',5.5)+''.join(r(80+k*52,118,42,36,'#d8f0fc',5,4.5) for k in range(4))+P('M290 118h16q10 0 14 14l7 24h-37Z','#d8f0fc',4.5)+L('M62 174H346',5,'#e8663c')+txt(180,200,'Klasse 8',24)+''.join(ci(x,214,20,'#2b3340',5)+ci(x,214,8,'#cfd7dc',3) for x in(112,292))+ci(340,190,5,'#fff',3))
# 21 Schuelerfirma
b=W('#ffdcc0')+tisch(232,'#c79a62')+r(96,132,206,100,'#fff',0,5)+''.join(P(f'M{84+k*46} 100h46v32q0 12-23 12t-23-12Z',['#2c9a4a','#fff'][k%2],4.5) for k in range(5))+r(84,86,230,18,'#7a4a28',4,5)
sv(21,b+r(112,160,80,72,'#c98a4b',0,4.5)+ci(180,198,4,'#ffd21f',2.5)+r(206,158,82,44,'#d8f0fc',3,4.5)+''.join(r(214+k*24,h,16,202-h,c,2,3.5) for k,(h,c) in enumerate(((184,'#e0527a'),(174,'#ffd21f'),(166,'#8ed32b'))))+Gr('rotate(5 344 190)',r(320,150,54,70,'#fff',4,4)+txt(347,180,'neu',20,'#c4281c')+L('M330 196h34M330 208h24',3.5,'#9aa7b0'))+kopf(46,188,P('M18 190Q12 154 46 154Q80 154 74 190Q70 170 48 170Q28 172 18 190Z','#7a3f1d'),'#6f3cc4'))
# ---- kleine Zeichnungen
def klein(n,b,w=60,h=60):open(f'bilder/informatik/i16-{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n')
klein('zeiger-1',P('M23 8h14v15h15v14H37v15H23V37H8V23h15Z','#fff',4))
klein('zeiger-2',L('M30 8V52M8 30H52',5)+P('M30 4l8 11H22ZM30 56l8-11H22ZM4 30l11-8v16ZM56 30l-11-8v16Z','#111',1))
klein('zeiger-3',L('M30 10V50',5)+L('M8 30H22M38 30H52',5)+P('M4 30l11-8v16ZM56 30l-11-8v16Z','#111',1))
klein('zeiger-4',L('M30 12V48M12 30H48',6))
klein('w-fett',r(4,4,52,52,'#fff',8,3)+txt(30,45,'F',42))
klein('w-farbe',r(4,4,52,52,'#fff',8,3)+P('M20 14l20 18-14 12-17-14Z','#cfd7dc',3)+P('M44 32q6 8 0 11-6-3 0-11Z','#ffd21f',2)+r(12,46,36,6,'#ffd21f',1,2))
klein('w-rahmen',r(4,4,52,52,'#fff',8,3)+r(14,14,32,32,'#fff',0,4.5)+L('M30 14V46M14 30H46',3.5))
klein('w-mitte',r(4,4,52,52,'#fff',8,3)+L('M14 17H46M20 27H40M14 37H46M22 47H38',4))
klein('w-verbinden',r(4,4,52,52,'#fff',8,3)+r(11,18,38,24,'#bfe4f8',0,3.5)+L('M17 30H25M43 30H35M21 26l4 4-4 4M39 26l-4 4 4 4',3))
klein('w-euro',r(4,4,52,52,'#fff',8,3)+txt(30,44,'€',38,GD))
# Programmfenster mit Nummern
nr=lambda x,y,n:ci(x,y,13,'#ffd21f',3)+txt(x,y+7,str(n),19)
b=r(3,3,554,344,'#fff',10,4)+P('M3 30V13q0-10 10-10h534q10 0 10 10v17Z',GR,4)+txt(280,23,'Mappe1',15,'#fff')+''.join(txt(34+k*68,48,t,14,GD if k==1 else '#111') for k,t in enumerate(('Datei','Start','Einfügen','Formeln','Daten')))+L('M84 54H120',3,GR)+r(12,60,536,44,'#f1f4f5',6,2.5)
for k in range(9):b+=r(24+k*56,69,26,26,['#fff','#ffe14d','#fff','#bfe4f8'][k%4],4,2.5)
b+=txt(37,89,'F',20)+r(12,112,64,26,'#fff',2,2.5)+txt(44,131,'C3',16)+txt(94,131,'fx',17,GR)+r(110,112,438,26,'#fff',2,2.5)+txt(126,131,'Hallo',15,anchor=0)
b+=netz(12,146,72,24,7,6,{(2,2):'#fff'}|{(4,j):'#d9efdf' for j in range(6)}|{(i,4):'#d8ebf7' for i in range(7) if i!=4},{(2,2):'Hallo'},sz=15,sw=1.6)+r(12+39.6+144,146+18+48,72,24,'none',0,4.5,GR)
b+=r(12,316,84,24,'#fff',4,3,GR)+txt(54,333,'Tabelle1',14,GD)+txt(112,334,'+',20)
b+=nr(392,43,1)+nr(530,82,2)+nr(62,152,3)+nr(330,125,4)+nr(376,176,5)+nr(92,274,6)+nr(278,214,7)+nr(140,326,8)
klein('fenster',b,560,350)
# fertige Packliste
klein('packliste',netz(4,4,104,30,3,7,{(i,1):'#d8f0c4' for i in range(3)},{(0,1):'Was?',(1,1):'Wie viele?',(2,1):'Eingepackt',(0,2):'Schlafsack',(1,2):'1',(0,3):'Socken',(1,3):'6',(0,4):'Taschenlampe',(1,4):'1',(0,5):'Zahnbürste',(1,5):'1',(0,6):'…'},sz=15,sw=2)+r(4+57.2,4+22.5,312,30,'#8ed32b',0,2)+txt(4+57.2+156,48,'Packliste',20),378,242)
# Teile eines Diagramms
b=r(2,2,516,346,'#fff',8,3)+txt(230,38,'Bücher in der Klasse',22)+''.join(L(f'M80 {84+k*44}H400',2,'#c3cbd0')+txt(66,90+k*44,str(20-5*k),16) for k in range(5))+L('M80 260H400',4)
for k,(v,t) in enumerate(((8,'8a'),(15,'8b'),(11,'8c'))):b+=r(110+k*98,260-v*8.8,58,v*8.8,'#4fc0f5',0,3)+txt(139+k*98,252-v*8.8,str(v),17)+txt(139+k*98,282,t,18)
b+=txt(240,312,'Klassen',18)+r(420,160,16,16,'#4fc0f5',0,2.5)+txt(444,174,'Anzahl',16,anchor=0)
klein('dia-aufbau',b+nr(372,31,1)+nr(386,84,2)+nr(262,110,3)+nr(112,277,4)+nr(196,306,5)+nr(450,142,6),520,350)

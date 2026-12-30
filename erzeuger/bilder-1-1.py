# Titelbilder, Bergkarte und Figuren fuer Modul 1.1 (Tippberg). Aufruf: bilder-1-1.py [Name ...]
from ort import *;import os,math,re,sys;os.chdir(SEITE)
_q=open(HIER+'bilder-2-8-4.py').read().split('# ================= Titelbilder')[0];exec(_q)
import importlib.util
_s=importlib.util.spec_from_file_location('h',(HIER+'bilder-eichhoernchen.py'));H=importlib.util.module_from_spec(_s);_s.loader.exec_module(H)
nur=sys.argv[1:]
rund=lambda s:re.sub(r'(?<![\d.])([1-9]\d*\.\d\d)\d+',r'\1',s)
def figur(n,box,b,strich='#111'):
    if nur and n not in nur:return
    open(f'bilder/tippen/{n}.svg','w').write(rund(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" stroke="{strich}" stroke-linejoin="round" stroke-linecap="round">{b}</svg>\n'))
FELL,DUNKEL,HELL,BAUCH,STRICH=H.FELL,H.DUNKEL,H.HELL,H.BAUCH,H.STRICH
nuss_=P('M-17-4Q-18 22 0 30Q18 22 17-4Z','#d98b2b',3.5)+P('M-22-4Q-20-22 0-22Q20-22 22-4Q0 5-22-4Z','#7a4a22',3.5)+L('M0-22q0-9 7-13',3.5)+L('M-8 4q0 9 5 15',3,'#f7c777')
gold_=P('M-17-4Q-18 22 0 30Q18 22 17-4Z','#ffd21f',3.5)+P('M-22-4Q-20-22 0-22Q20-22 22-4Q0 5-22-4Z','#e39a12',3.5)+L('M0-22q0-9 7-13',3.5)+L('M-8 4q0 9 5 15',3,'#fff6c9')
figur('nuss','-27 -40 54 74',nuss_)
figur('nuss-gold','-27 -40 54 74',gold_)

# ---------- Frieda rennt: Nase links, wie auf der Titelseite. Jede Sache ist ein eigenes Bild zum Drueberlegen ----------
BOX='-30 -28 286 134'
TUCH=P('M52 46Q64 52 72 47L70 85Q60 86 50 79Q56 62 52 46Z','#d8342a',3)+P('M70 50Q84 46 96 54Q88 58 90 66Q78 62 70 60Z','#d8342a',3)+''.join(ci(x,y,1.9,'#fff',0) for x,y in((57,58),(64,66),(58,72),(66,54),(66,78),(80,55)))
MUETZE=P('M22 45Q22 22 42 20Q58 20 60 38Q42 36 22 45Z','#2f8a1f',3)+P('M12 50Q34 34 66 40Q66 45 62 46Q36 40 15 54Z','#1f6b0f',3)+P('M54 26Q62 6 78 2Q74 18 60 30Z','#fff',2.4)+L('M57 28L71 9',1.6)
RUCKSACK=P('M96 41Q90 8 106 2Q132-6 142 10Q148 26 143 47Q118 36 96 41Z','#1a6fb8',3.2)+P('M99 14Q120 4 143 14L141 24Q120 14 98 24Z','#4fa8ef',2.6)+r(113,12,8,12,'#ffd21f',2,2.2)+P('M92 41Q80 60 90 84L98 86Q90 62 101 42Z','#174f86',2.6)
BRILLE=P('M22 43Q40 33 60 37L59 30Q40 26 22 37Z','#222f38',2.2)+P('M17 34Q26 25 41 27Q46 32 43 38Q30 41 21 43Q15 40 17 34Z','#ffd21f',2.8)+P('M21 35Q28 29 38 31Q41 33 39 36Q29 38 23 39.500Q20 38 21 35Z','#8ed6f8',1.8)+L('M26 37l3-4M31 36l3-4',1.500,'#fff')
SEIL=''.join(f'<ellipse cx="{x}" cy="{y}" rx="16" ry="20" fill="none" stroke="#111" stroke-width="7.5"/><ellipse cx="{x}" cy="{y}" rx="16" ry="20" fill="none" stroke="#ff9a2e" stroke-width="3.6"/>' for x,y in((126,42),(130,44)))+L('M118 30Q128 38 142 34',7)+L('M118 30Q128 38 142 34',3.4,'#ff9a2e')
LAMPE=P('M8 49L-28 40V78L8 58Z','#fff3a8',0).replace('fill=','opacity=".8" fill=')+Gr('rotate(-22 14 52)',r(6,45,15,14,'#c3ccd1',4,2.8)+ci(7,52,4.6,'#fff',2))
MEDAILLE=L('M55 52Q50 70 58 86',5.5)+L('M55 52Q50 70 58 86',2.6,'#1a6fb8')+ci(58,93,10,'#ffd21f',3)+P(sternp(58,93,6,2.6),'#fff',0)
FIG=dict(tuch=TUCH,muetze=MUETZE,rucksack=RUCKSACK,brille=BRILLE,seil=SEIL,lampe=LAMPE,medaille=MEDAILLE)
figur('frieda-rennt',BOX,H.tier(),STRICH)
for n,b in FIG.items():figur('frieda-rennt-'+n,BOX,b)

# ---------- Karl, das Murmeltier (Nase links) ----------
KF,KD,KH,KB='#a9805a','#6f4e33','#cfa67c','#f0dfc4'
def karl():
    o='stroke-width="3.2"';n='stroke="none"'
    t=f'<path d="M196 70C214 62 232 66 244 78C250 84 246 92 238 92C224 92 208 92 194 88Z" fill="{KD}" {o}/>'
    t+=f'<path d="M66 82C60 92 48 96 38 97C31 98 30 104 36 105L56 104C66 102 74 98 80 92Z" fill="{KD}" {o}/><path d="M176 86C180 96 188 98 197 99C204 100 204 105 197 105L176 105C168 104 164 98 164 90Z" fill="{KD}" {o}/>'
    t+=f'<path d="M14 58C15 44 27 33 43 31C56 29 68 32 78 38C96 30 122 26 148 30C178 34 200 50 203 72C205 88 192 96 172 97C150 99 128 100 108 98C92 98 78 95 68 90C58 86 50 82 44 80C30 80 13 74 14 58Z" fill="{KF}" {o}/>'
    t+=f'<path d="M78 40C98 32 124 29 148 32C174 36 194 50 199 66C182 52 158 45 134 45C112 45 94 50 78 40Z" fill="{KD}" {n}/>'
    t+=f'<path d="M17 63C28 68 42 68 54 74C70 84 96 92 126 94L108 97C92 97 78 94 68 89C58 85 50 81 44 79C33 79 20 74 17 63Z" fill="{KB}" {n}/>'
    t+=f'<path d="M96 58l9-2M112 54l9-1M102 68l9-1M122 64l9 0M142 58l8 2M136 72l9 1M88 66l6-1" fill="none" stroke="{KD}" stroke-width="2"/>'
    t+=f'<path d="M150 92C142 80 148 66 162 64C178 62 190 74 188 86C186 96 178 100 168 101L146 105C139 106 136 101 141 98C146 96 150 96 151 94Z" fill="{KF}" stroke="none"/><path d="M188 84C187 95 178 100 168 101L146 105C139 106 136 101 141 98C146 96 150 96 151 94C143 84 146 73 154 67" fill="none" {o}/>'
    t+=f'<path d="M78 74C78 86 70 92 60 96C54 98 48 100 46 102C44 106 48 107 53 106L68 104C82 101 94 95 100 84Z" fill="{KF}" stroke="none"/><path d="M78 78C76 88 70 92 60 96C54 98 48 100 46 102C44 106 48 107 53 106L68 104C80 101 92 96 98 87" fill="none" {o}/>'
    t+=f'<path d="M58 34C56 26 62 20 69 22C76 24 77 32 73 38Z" fill="{KF}" stroke-width="3"/><path d="M62 33C61 28 65 25 69 27C72 29 72 32 70 35Z" fill="{KD}" {n}/>'
    t+=f'<path d="M36 48C38 42 46 41 49 47C47 52 40 53 36 48Z" fill="#160b05" stroke="{KB}" stroke-width="1.700"/><circle cx="41" cy="46" r="1.500" fill="#fff" {n}/>'
    t+='<path d="M13 56C12 51 17 48 22 50C24 54 21 58 16 59Z" fill="#160b05" stroke="none"/><path d="M19 65C24 68 30 68 35 65" fill="none" stroke-width="1.800"/><path d="M22 66L22 73H28L28 67" fill="#fff" stroke-width="1.600"/><path d="M28 58L8 64M29 61L12 72" fill="none" stroke-width=".9"/>'
    return t
figur('karl-rennt','-30 -8 286 120',karl(),STRICH)
figur('fahne','0 0 90 120',L('M20 116V8',9)+L('M20 116V8',4,'#c98a4b')+P('M22 10L80 27 22 46Z','#e8483b',4)+P('M2 118Q20 96 40 118Z','#8b969b',3.5))

# ---------- Buehnen der Spiele ----------
def krone(K,c='#5f9e45',c2='#76b456'):return ''.join(ci(x,y,q,c,7) for x,y,q in K)+''.join(ci(x,y,q,c if i%2 else c2,0) for i,(x,y,q) in enumerate(K))
def tanne(x,y,k,c='#3f7a4a',w=3):return Gr(f'translate({x} {y}) scale({k})',r(-5,-10,10,16,'#7a4a21',0,w)+''.join(P(f'M{-a} {b}L0 {b-h} {a} {b}Z',c,w) for a,b,h in((32,-6,40),(26,-30,36),(19,-52,32))))
def buehne(n,b,h,s):
    if nur and n not in nur:return
    open(f'bilder/tippen/{n}.svg','w').write(rund(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {h}" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round">{s}</g></svg>\n'))
b=r(-10,-10,820,560,'#cfeefc',0,0)+ci(690,120,40,'#ffd21f',4)
b+=P('M-10 420L120 250 200 330 330 200 470 340 560 260 700 400 820 330V560H-10Z','#a9c9d8',0)+P('M330 200l34 34-16-3-16 14-14-14-18 4ZM120 250l22 22-12-2-12 10-10-10-10 2Z','#fff',0)
b+=P('M-10 470Q120 400 280 440T560 430 820 450V560H-10Z','#a9d977',0)+''.join(tanne(x,y,k,c,0) for x,y,k,c in((60,452,1,'#6aa06a'),(130,446,.8,'#7ab07a'),(620,446,.9,'#6aa06a'),(740,452,1.1,'#7ab07a'),(520,440,.7,'#7ab07a')))
b+=P('M-10 508Q200 486 420 500T820 496V560H-10Z','#7cb95a',4.5)+''.join(L(f'M{x} {y}l5-10M{x+7} {y}l-1-9',3,'#4f8a3a') for x,y in((90,524),(260,518),(470,530),(610,520),(720,534)))
b+=P('M-10-10H820V60Q700 96 560 72 420 100 300 74 160 104 60 78 20 84-10 70Z','#4f8a3a',0)+krone([(20,30,58),(120,40,52),(220,26,56),(330,40,50),(430,24,58),(540,36,52),(650,22,58),(760,36,56)],'#5f9e45','#76b456')+L('M-10 20Q200 60 420 26T820 30',12)+L('M-10 20Q200 60 420 26T820 30',6,'#7a4a21')
buehne('wald',800,540,b)
# Felswand: laesst sich nach oben und unten wiederholen
b=r(0,0,480,480,'#c9b79b',0,0)
import random;random.seed(4)
for x,y,w,h,c in((20,30,150,90,'#d6c6ac'),(230,20,190,110,'#bfab8c'),(60,170,180,100,'#bda98a'),(300,180,150,120,'#d6c6ac'),(20,320,170,110,'#d2c1a6'),(250,340,200,100,'#bfab8c')):
    b+=P(f'M{x} {y+h*.3:.0f}L{x+w*.25:.0f} {y}L{x+w*.8:.0f} {y+h*.1:.0f}L{x+w} {y+h*.55:.0f}L{x+w*.7:.0f} {y+h}L{x+w*.15:.0f} {y+h*.85:.0f}Z',c,0)
b+=L('M30 70l40 24 14 36M250 60l30 30 60 4 20 34M100 200l50 20 10 40M330 220l36 18 50-10M50 360l40 30 60-6M290 370l44 10 28 34M180 130l20 26M440 130l14 40M210 290l24 22',3,'#a18d6f')
if not nur or 'fels' in nur:open('bilder/tippen/fels.svg','w').write(rund(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" width="480" height="480"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n'))
# Tal unter der Seilbahn
b=r(-10,-10,1420,420,'#dff3fd',0,0)+P('M-10 300L160 120 260 220 420 70 600 250 720 160 900 300 1060 130 1230 270 1420 150V420H-10Z','#b7d3e0',0)+P('M420 70l44 44-20-4-20 18-18-18-24 6ZM1060 130l36 36-18-4-16 14-16-14-20 4ZM160 120l30 30-16-2-14 12-14-12-14 2Z','#fff',0)
b+=P('M-10 330Q200 270 420 310T860 300 1420 320V420H-10Z','#a9d977',0)+''.join(tanne(x,y,k,c,0) for x,y,k,c in((70,336,.9,'#6aa06a'),(120,330,.7,'#7ab07a'),(330,318,.8,'#6aa06a'),(560,322,.9,'#7ab07a'),(690,316,.7,'#6aa06a'),(980,316,.9,'#6aa06a'),(1160,322,.7,'#7ab07a'),(1330,330,1,'#6aa06a')))
buehne('tal',1400,400,b)

# ---------- Bergkarte: Die Punkte stehen auch in js/tippen/karte.js ----------
STATION=[(92,486),(222,462),(352,490),(484,458),(612,482),(738,450),(868,462),(1012,428),(1092,348),(962,326),(826,306),(858,222),(950,176),(1012,100)]
def huette(x,y,k,dach='#b4502a',wand='#c98a4b',laden='#d8342a'):
    return Gr(f'translate({x} {y}) scale({k})',r(-40,-34,80,40,wand,2,4)+L('M-38-22H38M-38-10H38',2,'#9b6433')+P('M-52-32L0-70 52-32Z',dach,4)+r(-9,-20,18,26,'#7a4a21',2,3)+''.join(r(x_,-24,15,14,'#8ed6f8',1,3)+r(x_-6,-25,6,16,laden,0,2)+r(x_+15,-25,6,16,laden,0,2) for x_ in(-32,17))+r(18,-66,10,18,'#8b969b',1,3))
def wolke(x,y,k):return Gr(f'translate({x} {y}) scale({k})',P('M-60 20Q-82 18-78-2T-46-18Q-36-44-6-38T34-22Q64-30 70-6T48 20Z','#fff',0))
def zug(P_):
    "Weicher Weg durch alle Punkte"
    o=f'M{P_[0][0]} {P_[0][1]}'
    for i in range(len(P_)-1):
        p0=P_[max(0,i-1)];p1=P_[i];p2=P_[i+1];p3=P_[min(len(P_)-1,i+2)]
        o+=f'C{p1[0]+(p2[0]-p0[0])/6:.0f} {p1[1]+(p2[1]-p0[1])/6:.0f} {p2[0]-(p3[0]-p1[0])/6:.0f} {p2[1]-(p3[1]-p1[1])/6:.0f} {p2[0]} {p2[1]}'
    return o
b=r(-10,-10,1220,580,'#cfeefc',0,0)+ci(640,70,34,'#ffd21f',4)+wolke(560,150,.8)+wolke(760,84,.62)+wolke(1130,60,.7)
b+=P('M-10 420L70 330 130 372 230 270 330 366 400 310 520 400 640 300 760 420V560H-10Z','#b7d3e0',0)+P('M230 270l34 33-16-3-16 14-14-14-18 4ZM640 300l26 26-14-3-12 10-12-10-14 4ZM70 330l18 13-10-1-8 7-8-7-8 2Z','#fff',0)
# Tippberg: Fels, Schatten, Schnee
FELS='M600 440L690 352 726 330 770 262 800 250 846 176 880 168 930 112 962 104 1012 44 1046 84 1070 92 1118 162 1150 178 1220 268V460H600Z'
b+=P(FELS,'#a9bcc6',0)+P('M1012 44L1000 130 1040 190 1010 262 1070 330 1050 440H1220V268L1150 178 1118 162 1070 92 1046 84Z','#8fa7b3',0)+P('M770 262l40 40-20 50 40 60H690l50-60ZM880 168l20 60-40 40 60 50 30-70-20-60Z','#98aeb9',0)
b+=P('M846 176L880 168 930 112 962 104 1012 44 1046 84 1070 92 1106 144 1084 158 1066 140 1046 172 1022 150 1000 186 972 160 950 196 924 178 896 218 876 196 846 236 822 214Z','#fff',0)+P('M1012 44L1046 84 1070 92 1106 144 1084 158 1066 140 1046 172 1022 150 1008 176 1014 110Z','#dbe8ee',0)+P(FELS,'none',4.5)
b+=L('M846 236L822 214M846 236L876 196 896 218 924 178 950 196 972 160 1000 186 1022 150 1046 172 1066 140 1084 158 1106 144',2.5,'#6f8794')
# Almwiesen
b+=P('M-10 452Q120 392 260 412T520 400Q640 372 720 398T900 392Q1010 372 1080 384T1220 360V580H-10Z','#8cc46a',4.5)
b+=P('M-10 520Q160 470 330 504T660 500 900 498 1220 470V580H-10Z','#a9d977',0)
# Bach mit Bruecke
b+=P('M402 402Q372 430 388 452T356 500Q340 530 352 580H398Q386 536 398 508T424 452Q412 428 422 402Z','#6bb9e8',3.5)+L('M392 430q8 10 2 22M376 500q-8 16-4 34M386 544q-4 12 0 22',2.5,'#fff')
# Weg
W_=zug(STATION)
b+=P(W_,'none',19)+P(W_,'none',12.5,'#f3e2b8')
b+=''.join(L(f'M{x} 470L{x+3} 512',9)+L(f'M{x} 470L{x+3} 512',5,'#b9834a') for x in range(338,392,9))+L('M330 466Q362 456 396 466M332 504Q364 496 400 506',8)+L('M330 466Q362 456 396 466M332 504Q364 496 400 506',4,'#7a4a21')
# 1 Zelt, 2 Wald
b+=P('M28 452L70 384 118 452Z','#ff9a2e',4)+P('M70 384L58 452H86Z','#8a3d12',3)+L('M70 384l0-10',4)+P('M134 452q-10-16 2-28 0 10 6 8 0-10 6-14 8 14 4 20 8-2 6-8 8 14-4 22Z','#e8483b',2.5)+L('M128 456l34-8M130 448l32 8',5,'#7a4a21')
b+=''.join(tanne(x,y,k,c) for x,y,k,c in((186,424,.72,'#3f8a4a'),(258,420,.82,'#3f8a4a'),(222,428,.95,'#4f9e52'),(290,434,.66,'#4f9e52'),(170,440,.6,'#4f9e52'),(24,528,.9,'#4f9e52'),(150,540,.75,'#3f8a4a')))
# 4 Alm mit Kuh
b+=huette(470,424,.72)+Gr('translate(546 430) scale(.62)',P('M-34-6Q-36-30-14-30H26Q44-30 44-8V24H34V6H-18V24H-28V4Z','#fff',4.5)+P('M-10-30Q-6-14 8-16T18-30ZM30-30Q28-16 44-12V-20Q42-30 30-30Z','#5b4636',0)+P('M-34-20Q-52-28-58-14L-62 2Q-52 12-42 4L-32-4Z','#fff',4.5)+P('M-62 2Q-52 12-42 4L-44-4H-60Z','#f7b0c4',3)+L('M-50-22l-6-10M-40-22l2-10',4)+ci(-50,-12,2.4,'#111',0)+P('M-38 6h10l2 12h-14Z','#ffd21f',3))
# 5 Felsentreppe
b+=''.join(r(570+i*15,446-i*8,60-i*3,12,'#b9c2c7',2,3) for i in range(5))+P('M642 452l10-22 18-6 14 14 2 16Z','#a9b4b9',3.5)+P('M560 520l8-16 16-2 10 18Z','#a9b4b9',3)
# 6 Murmeltierwiese
b+=P('M676 428Q690 396 718 398T756 428Z','#8a5a35',4)+f'<ellipse cx="716" cy="420" rx="22" ry="12" fill="#3a2414" stroke="#111" stroke-width="3"/>'+f'<g stroke="{STRICH}" transform="translate(692 379) scale(.42)">{karl()}</g>'+''.join(ci(x,y,4,c,2)+L(f'M{x} {y+4}v8',2,'#3f7a2a') for x,y,c in((664,436,'#ffe14d'),(778,420,'#f7b0c4'),(790,434,'#fff'),(650,520,'#fff'),(690,528,'#f7b0c4')))
# 7 Berghuette mit Fahne
b+=huette(868,426,1.02,'#d8342a','#d9a05a','#2f8a1f')+L('M930 428V366',5)+P('M930 368l24 6-24 9Z','#1a6fb8',3)
# 8 Seilbahn
b+=L('M1002 372L1190 196',5)+r(978,364,44,30,'#8b969b',3,4)+P('M970 366L1000 346 1030 366Z','#5a666c',4)+Gr('translate(1092 292)',L('M0-5V10',4)+r(-15,10,30,24,'#e8483b',5,3.5)+r(-10,14,9,10,'#dff1fb',1,2)+r(2,14,9,10,'#dff1fb',1,2))
# 9 Wasserfall
b+=P('M1136 286Q1160 276 1184 288L1192 404H1128Z','#7f97a4',3.5)+P('M1146 286Q1160 280 1174 288L1180 398H1140Z','#6bb9e8',3.5)+L('M1154 300v40M1166 312v52M1152 360v30',3,'#fff')+P('M1112 408Q1120 388 1160 390T1206 410Q1200 428 1160 428T1112 408Z','#6bb9e8',3.5)+''.join(ci(x,y,q,'#fff',2.5) for x,y,q in((1136,396,8),(1152,402,9),(1170,400,9),(1186,396,7)))
# 10 Bergsee
b+=P('M900 330Q908 306 960 308T1034 326Q1036 348 980 350T900 330Z','#4fa8ef',4)+L('M926 326h26M968 336h30M986 320h18',2.5,'#dff1fb')
# 11 Klettersteig
b+=''.join(L(f'M{772+i*10} {330-i*17}l18 5',7)+L(f'M{772+i*10} {330-i*17}l18 5',3,'#c3ccd1') for i in range(5))+L('M764 334L812 250M782 340L832 256',2.5,'#5a666c')
# 12 Schneemann
b+=Gr('translate(38 -40)',ci(806,210,13,'#fff',3.5)+ci(806,190,9.5,'#fff',3.5)+r(798,172,16,10,'#222',1,2)+L('M794 182h24',4)+P('M806 190l12 3-12 2Z','#ff9a2e',1.5)+ci(803,187,1.3,'#111',0)+ci(809,187,1.3,'#111',0))
# 13 Wegweiser
b+=Gr('translate(0 -34)',L('M902 182V136',6)+L('M902 182V136',3,'#c98a4b')+P('M888 138H920L930 145 920 152H888Z','#ffd21f',3))
# 14 Truhe und Fahne auf dem Gipfel
b+=L('M1040 86V14',7)+L('M1040 86V14',3.5,'#c98a4b')+P('M1041 16L1086 29 1041 42Z','#e8483b',4)+Gr('translate(946 97)',r(-19,-10,38,22,'#a8642c',2,3.5)+P('M-19-10Q-18-26 0-26T19-10Z','#c98a4b',3.5)+r(-5,-13,10,11,'#ffd21f',2,2.5))
if not nur or 'karte' in nur:open('bilder/tippen/karte.svg','w').write(rund(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 560"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n'))

# ================= Titelbilder =================
kachel=lambda n,b:(None if nur and f'i11-{n}' not in nur else save(f'i11-{n}',b))
FF=['#cbb2ea','#a9cdf5','#b5dfa0','#ffe08a','#ffc39a']
FARBE={**{c:FF[0] for c in 'AÖQPÜÄY-ß'},**{c:FF[1] for c in 'SLWOX.'},**{c:FF[2] for c in 'DKEIC,'},**{c:FF[3] for c in 'FJRUGHTNVMBZ'}}
def taste(x,y,t,a=40,w=0,c=None,b=None):
    "Eine Taste, x und y sind die Mitte"
    b=b or a;c=c or FARBE.get(t,'#fff')
    g=a*(.62 if len(t)==1 else .3)
    return Gr(f'translate({x} {y}) rotate({w})',r(-b/2,-a/2+4,b,a,'#11181b',a*.2,4)+r(-b/2,-a/2,b,a,c,a*.2,4)+(txt(0,g*.36,t,g) if t!=' ' else ''))
def frieda(x,y,k,links=True,sachen=(),w=0):
    "x und y: Boden unter der Mitte"
    return f'<g stroke="{STRICH}" transform="translate({x} {y}) scale({k if links else -k} {k}) rotate({w}) translate(-128 -101)">{H.tier()}{"".join(FIG[s] for s in sachen)}</g>'
karl_=lambda x,y,k,links=True:f'<g stroke="{STRICH}" transform="translate({x} {y}) scale({k if links else -k} {k}) translate(-128 -105)">{karl()}</g>'
# Kachel des ganzen Moduls: Tastatur mit den Fingerfarben der Grundreihe, Frieda läuft darüber
if not nur or 'i11' in nur:
    b=W('#ffe9a8')+r(18,92,354,146,'#3c4657',14,4)
    for z,t in enumerate(('QWERTZUIOP','ASDFGHJKLÖ','YXCVBNM,.-')):
        for i,c in enumerate(t):
            x=27+i*33+z*6;y=102+z*33
            b+=r(x,y,29,28,FARBE[c] if c in 'ASDFJKLÖ' else '#fff',5,2.5)+txt(x+14.5,y+(20 if c not in ',.-' else 17),c,17)+(L(f'M{x+10} {y+24}h9',2.5) if c in 'FJ' else '')
    save('i11',b+r(110,204,170,25,'#fff',5,2.5)+frieda(318,93,.42,False,('tuch',)))
def sitzt(x,y,k,links=True,sachen=()):
    "Frieda sitzt aufrecht, x und y: Boden unter dem Bauch"
    o='stroke-width="4"';n='stroke="none"'
    t=f'<path d="M124 196C168 204 200 166 192 116C186 82 164 66 166 40C167 24 180 14 196 20C178-2 140 2 134 38C129 70 150 92 148 124C146 150 134 164 116 172Z" fill="{FELL}" {o}/><path d="M140 186C166 180 180 150 174 116C168 88 150 70 152 42" fill="none" stroke="{HELL}" stroke-width="5"/><path d="M152 184C174 172 188 148 183 116" fill="none" stroke="{DUNKEL}" stroke-width="3"/>'
    t+=f'<path d="M72 48L70 22M76 46L82 20" fill="none" stroke-width="3"/><path d="M64 56C60 42 66 30 76 24C84 32 86 44 82 56Z" fill="{DUNKEL}" {o}/>'
    t+=f'<path d="M74 92C98 88 124 104 134 134C142 160 140 186 124 206H64C54 194 54 176 60 158C66 138 64 114 74 92Z" fill="{FELL}" {o}/><path d="M72 100C64 122 68 142 62 162C58 180 60 194 68 204H90C78 186 86 164 86 144C86 126 82 110 72 100Z" fill="{BAUCH}" {n}/>'
    t+=f'<path d="M92 206C82 180 96 158 118 162C140 168 142 194 128 206Z" fill="{FELL}" {n}/><path d="M92 204C84 180 96 158 118 162C138 168 142 192 130 206" fill="none" {o}/><path d="M56 203C44 203 42 215 54 216H116C122 214 120 204 112 203Z" fill="{DUNKEL}" {o}/>'
    t+=f'<path d="M26 76C30 62 44 52 62 49C86 45 106 58 106 80C106 100 90 109 70 107C54 107 38 100 29 91C23 86 24 81 26 76Z" fill="{FELL}" {o}/><path d="M28 86C40 88 54 88 66 94C74 98 84 102 94 99C86 106 78 108 70 107C54 107 38 100 28 86Z" fill="{BAUCH}" {n}/>'
    t+=f'<path d="M92 48L98 20M96 48L110 24M89 46L89 24" fill="none" stroke-width="3"/><path d="M84 62C80 46 86 32 98 24C108 34 108 50 101 62Z" fill="{FELL}" {o}/><path d="M91 56C90 46 92 40 97 34C101 42 101 50 97 57Z" fill="{DUNKEL}" {n}/>'
    t+=f'<path d="M48 74C50 66 61 65 65 73C61 80 52 81 48 74Z" fill="#160b05" stroke="{BAUCH}" stroke-width="2"/><circle cx="54" cy="71" r="1.800" fill="#fff" {n}/><path d="M25 79C24 74 28 72 32 74C33 78 30 82 26 82Z" fill="#160b05" {n}/><path d="M30 86C35 89 40 88 44 86" fill="none" stroke-width="2"/><path d="M40 84L20 94M41 86L28 102" fill="none" stroke-width="1"/>'
    if 'tuch' in sachen:t+=P('M66 104Q84 114 108 96L112 108Q92 126 68 118Z','#d8342a',3.5)+P('M104 102Q120 104 126 122Q114 120 106 112Z','#d8342a',3.5)+''.join(ci(x_,y_,2.2,'#fff',0) for x_,y_ in((76,113),(88,114),(100,107)))
    if 'muetze' in sachen:t+=Gr('translate(34 14) scale(1.05)',P('M22 45Q22 22 42 20Q58 20 60 38Q42 36 22 45Z','#2f8a1f',3)+P('M8 52Q34 32 72 40Q70 46 64 46Q36 40 13 56Z','#1f6b0f',3)+P('M54 26Q62 6 78 2Q74 18 60 30Z','#fff',2.4))
    if 'rucksack' in sachen:t+=''
    arm=f'<path d="M96 124C82 134 66 140 50 140C40 140 38 152 48 155C70 158 92 150 106 136Z" fill="{FELL}" {o}/><path d="M46 143l-6 6M50 145l-3 8" fill="none" stroke-width="2"/>'
    return f'<g stroke="{STRICH}" transform="translate({x} {y}) scale({k if links else -k} {k}) translate(-96 -214)">{t}{arm}</g>'
figur('frieda-sitzt','14 -6 190 226',f'<g transform="translate(96 214)">{sitzt(0,0,1)}</g>',STRICH)
def tastatur(x,y,k=1,w=0,an='',T=('QWERTZUIOPÜ','ASDFGHJKLÖÄ','YXCVBNM,.-')):
    b=r(-8,-8,404,146,'#11181b',14,0)
    for j,z in enumerate(T):
        for i,c in enumerate(z):b+=r(4+[0,8,22][j]+i*35,2+j*34,31,30,(FARBE[c] if not an or c in an else '#fff'),6,0)+txt(19.5+[0,8,22][j]+i*35,23+j*34,c,17)
    return Gr(f'translate({x} {y}) rotate({w}) scale({k})',b+r(90,104,210,26,'#dfe4e6',6,0))
boden=lambda y=214,c='#8cc46a':P(f'M-9 {y}Q100 {y-14} 210 {y-2}T400 {y-6}V275H-9Z',c,4.5)
himmel=lambda c='#cfeefc':W(c)
berge=lambda y=200,c='#b7d3e0':P(f'M-9 {y}L60 {y-70} 110 {y-30} 180 {y-96} 250 {y-26} 310 {y-76} 400 {y-10}V275H-9Z',c,0)+P(f'M180 {y-96}l24 24-13-2-11 10-11-10-13 2ZM60 {y-70}l18 16-10-1-8 7-8-7-8 1Z','#fff',0)

# 1 Basislager: Zelt, Frieda, die ersten vier Tasten
b=himmel()+berge(196)+boden(202)
b+=P('M22 206L92 98 172 206Z','#ff9a2e',5)+P('M92 98L70 206H122Z','#8a3d12',4)+L('M92 98V88',5)+L('M22 206l-14 12M172 206l12 12',4)
b+=''.join(tanne(x,y,k,c) for x,y,k,c in((348,196,.95,'#3f8a4a'),(376,206,1.1,'#4f9e52')))
b+=sitzt(268,212,.64,True,('tuch',))+''.join(taste(x,226,t,40) for x,t in((44,'D'),(88,'F'),(132,'J'),(176,'K')))
kachel(1,b)
# 2 Tannenwald: Tasten haengen am Ast
b=himmel('#d6f0dc')+boden(214)+''.join(tanne(x,y,k,c) for x,y,k,c in((22,222,1.5,'#3f8a4a'),(74,214,1.15,'#4f9e52'),(338,216,1.35,'#3f8a4a'),(378,226,1.6,'#4f9e52')))
b+=L('M96 108Q200 88 306 112',13)+L('M96 108Q200 88 306 112',6.5,'#7a4a21')
b+=''.join(L(f'M{x} {y}V{y+34}',3)+taste(x,y+52,t,40,w) for x,y,t,w in((126,104,'A',-4),(176,99,'S',3),(228,100,'L',-3),(278,106,'Ö',4)))
b+=frieda(204,236,.62,False,('tuch',))
kachel(2,b)
# 3 Bach: Trittsteine e und i
b=himmel()+berge(168)+boden(178)+P('M-9 196Q100 184 210 194T400 188V275H-9Z','#6bb9e8',4.5)+''.join(L(d,3,'#fff') for d in('M30 214h34','M300 204h40','M210 250h30','M340 244h26','M60 246h24'))
for x,y,t in((140,214,'E'),(236,214,'I')):b+=f'<ellipse cx="{x}" cy="{y+20}" rx="44" ry="13" fill="#8b969b" stroke="#111" stroke-width="4.500"/>'+taste(x,y,t,48)
b+=L('M96 188Q160 92 236 150',4,'#111','stroke-dasharray="2 12"')+Gr('translate(6 0)',frieda(188,150,.6,False,('tuch',),10))+P('M4 178Q20 150 60 160T96 186L70 206H-9V180Z','#8cc46a',4.5)+P('M400 168Q352 156 326 176L322 196 400 214Z','#8cc46a',4.5)+tanne(372,176,.8,'#4f9e52')
kachel(3,b)
# 4 Alm: Kuh mit Glocke
b=himmel()+berge(184)+boden(196)+huette(326,196,1.02)
b+=Gr('translate(170 186) scale(1.18)',P('M-34-6Q-36-30-14-30H26Q44-30 44-8V24H34V6H-18V24H-28V4Z','#fff',4)+P('M-10-30Q-6-14 8-16T18-30ZM30-30Q28-16 44-12V-20Q42-30 30-30Z','#5b4636',0)+L('M44-10q12 6 8 24',3)+P('M-34-20Q-52-28-58-14L-62 2Q-52 12-42 4L-32-4Z','#fff',4)+P('M-62 2Q-52 12-42 4L-44-4H-60Z','#f7b0c4',2.5)+L('M-50-22l-6-10M-40-22l2-10',3.5)+ci(-50,-12,2.2,'#111',0)+P('M-40 6h12l3 14h-18Z','#ffd21f',2.6)+ci(-34,22,2.6,'#111',0))
b+=''.join(L(d,3.5,'#e8a33a') for d in('M104 214q-9 7-9 17','M92 210q-14 9-14 25'))+txt(70,150,'♪',30) if False else b
b+=L('M60 128V104M60 104L82 98V122',4)+ci(54,129,6.5,'#111',0)+ci(76,123,6.5,'#111',0)+L('M260 122V100M260 100L280 95V116',4)+ci(254,123,6,'#111',0)+ci(274,117,6,'#111',0)
b+=taste(262,220,'R',46,-3)+taste(316,222,'U',46,4)+frieda(74,244,.42,False,('tuch','muetze'))
kachel(4,b)
# 5 Fehlerdetektiv: Karl mit Lupe auf der Treppe
b=himmel('#ffe9c2')+''.join(r(40+i*62,228-i*24,400,60,c,2,4.5) for i,c in enumerate(('#c3ccd1','#b3bec4','#c3ccd1','#b3bec4','#c3ccd1')))
b+=karl_(128,204,.72,False)+Gr('translate(196 128)',L('M-14 20L-32 46',12)+L('M-14 20L-32 46',5.5,'#c98a4b')+ci(0,0,25,'#eaf6ff',6)+mono(0,11,'dei',22,'#c8102e',.5))
b+=Gr('translate(118 140) scale(.95)',P('M-28 8Q-26-22 0-24T30 6Z','#8a6a4a',4)+P('M-42 8Q0-6 44 8Q42 16 30 14Q0 6-30 16Q-42 16-42 8Z','#6b4e33',4)) if False else ''
b+=taste(270,116,'C',42,-6)+taste(318,96,',',42,4,FF[2])+taste(356,132,'.',42,-3,FF[1])
kachel(5,b)
# 6 Murmelwiese: Karl schaut aus dem Bau, Ruecktaste
b=himmel()+berge(168)+boden(180)+P('M26 238Q50 150 134 150T246 238Z','#8a5a35',5)+f'<ellipse cx="136" cy="212" rx="62" ry="36" fill="#3a2414" stroke="#111" stroke-width="4.500"/>'+f'<clipPath id="bau"><path d="M60 100H400V214Q136 262 60 214Z"/></clipPath><g clip-path="url(#bau)">'+karl_(168,232,.72,True)+'</g>'
b+=taste(286,128,'G',44,-5)+taste(340,132,'H',44,5)+Gr('translate(312 212)',r(-58,-20,116,44,'#11181b',10,4)+r(-58,-24,116,44,'#dfe4e6',10,4)+L('M34-2H-32M-14-16L-32-2-14 12',6))
b+=''.join(ci(x,y,5,c,2.5)+L(f'M{x} {y+5}v10',2.5,'#3f7a2a') for x,y,c in((30,206,'#ffe14d'),(262,186,'#fff'),(16,236,'#f7b0c4'),(372,186,'#ffe14d')))
kachel(6,b)
# 7 Berghuette und Huettenbuch
b=himmel()+berge(176)+boden(200)+huette(112,206,1.6,'#d8342a','#d9a05a','#2f8a1f')
b+=Gr('translate(282 196) rotate(-4)',P('M-76-38Q-38-54 0-36 38-54 76-38V40Q38 24 0 42-38 24-76 40Z','#fff',5)+L('M0-36V42',4)+''.join(strich(-62,y,w_,'#9aa7b0',4.5) for y,w_ in((-20,46),(-6,52),(8,40)))+txt(38,6,'Aa',34)+P('M-84-34V48Q-40 34 0 52 40 34 84 48V-34L76-38V40Q38 24 0 42-38 24-76 40V-38Z','#a8642c',4))
b+=Gr('translate(330 118)',r(-34,-18,68,42,'#11181b',9,4)+r(-34,-22,68,42,'#dfe4e6',9,4)+P('M0-16L15 0H7V12H-7V0H-15Z','#fff',3.5))+aus_figuren('frieda',106,101,.42)
kachel(7,b)
# 8 Seilbahn mit Drucker
b=himmel()+berge(210)+boden(236)+L('M-10 84L400 132',6)+Gr('translate(190 108)',L('M0 0V34',7)+r(-74,34,148,96,'#e8483b',14,5.5)+r(-60,48,54,46,'#dff1fb',5,4)+r(6,48,54,46,'#dff1fb',5,4)+r(-74,104,148,12,'#b8362c',0,0)+r(-14,-10,28,14,'#5a666c',4,4))
b+=f'<clipPath id="fen"><path d="M132 158H184V200H132ZM198 158H248V200H198Z"/></clipPath><g clip-path="url(#fen)">'+frieda(192,214,.46,True,('tuch','muetze'))+karl_(258,214,.46,True)+'</g>'
b+=taste(62,196,'T',46,-6)+taste(326,190,'N',46,5)+tanne(30,250,.8,'#4f9e52')+tanne(366,252,.9,'#3f8a4a')
kachel(8,b)
# 9 Wasserfall, rote Schlangenlinie
b=himmel()+P('M-9 70H104L120 230H-9ZM400 70H214L200 230H400Z','#8fa7b3',5)+P('M104 66H214L206 216H114Z','#6bb9e8',4.5)+''.join(L(d,4,'#fff') for d in('M128 84V130','M150 100V180','M176 76V126','M192 130V190','M130 160V196'))
b+=P('M-9 224Q80 204 160 214T400 214V275H-9Z','#6bb9e8',5)+''.join(ci(x,y,q,'#fff',4) for x,y,q in((114,216,15),(140,222,18),(172,222,17),(202,214,14)))
b+=Gr('rotate(-3 300 150)',r(232,108,140,60,'#fff',8,5)+mono(302,142,'Berrg',34,'#111',.5)+L('M250 154q6-8 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 6-4',4,'#e02418'))
b+=''.join(taste(x,y,t,36,w) for x,y,t,w in((30,120,'V',-4),(74,128,'M',4),(30,172,'B',4),(74,180,'Z',-4)))+aus_figuren('karl-rotstift',314,247,.5)
kachel(9,b)
# 10 Bergsee: Boot mit Kochloeffel
b=himmel()+ci(326,104,26,'#ffd21f',4.5)+berge(180)+P('M-9 176Q100 168 210 176T400 172V275H-9Z','#4fa8ef',4.5)+''.join(L(d,3.5,'#dff1fb') for d in('M20 200h36','M320 194h44','M40 244h30','M300 248h40','M200 256h26'))
b+=frieda(146,206,.5,True,('tuch','muetze'))+karl_(236,208,.46,False)+P('M74 200H312Q300 240 262 240H122Q84 240 74 200Z','#a8642c',5.5)+L('M88 214H298',3.5,'#7a4a21')+L('M282 150L330 232',10)+L('M282 150L330 232',5,'#d9a05a')+Gr('translate(334 240) rotate(-30)','<ellipse cx="0" cy="0" rx="12" ry="17" fill="#d9a05a" stroke="#111" stroke-width="4"/>')
b+=taste(44,142,'W',42,-6)+taste(94,130,'O',42,5)
kachel(10,b)
# 11 Klettersteig: Schriftart und Schriftgrad
b=himmel()+P('M108-10L70 90 96 160 60 275H400V-10Z','#b9a88e',5)+''.join(L(d,3.5,'#8f7d62') for d in('M150 90l30 26 8 30','M320 110l-26 30 10 34','M230 220l36 14','M130 200l24 20'))
b+=L('M206-10Q214 80 196 140T204 275',7)+L('M206-10Q214 80 196 140T204 275',3.5,'#ff9a2e')+f'<g stroke="{STRICH}" transform="translate(170 258) rotate(90) scale(.66) translate(-250 -36)">{H.tier()}{FIG["tuch"]}{FIG["rucksack"]}{FIG["muetze"]}</g>'
b+=''.join(taste(x,y,t,40,w) for x,y,t,w in((262,122,'P',-5),(330,142,'Ü',5),(250,190,'Q',4),(318,206,'Ä',-4)))+txt(36,160,'A',30)+txt(34,206,'A',44)+txt(36,254,'A',58)
kachel(11,b)
# 12 Schneefeld: Schneemaenner und Farben
b=himmel('#bfe2f5')+berge(176,'#9fc3d6')+P('M-9 192Q100 172 210 186T400 178V275H-9Z','#fff',4.5)
def mann(x,y,k,h):return Gr(f'translate({x} {y}) scale({k})',ci(0,-24,28,'#fff',5)+ci(0,-66,20,'#fff',5)+(r(-15,-104,30,22,'#222',2,3)+L('M-24-84H24',7) if h else P('M-16-82Q-14-100 0-100T16-82Z','#e8483b',4))+P('M0-66l24 6-24 5Z','#ff9a2e',3)+ci(-7,-72,2.5,'#111',0)+ci(7,-72,2.5,'#111',0)+ci(0,-34,2.6,'#111',0)+ci(0,-22,2.6,'#111',0))
b+=mann(66,234,1.1,True)+mann(138,240,.72,False)+L('M156 204l20-14M156 208l22-4',3.5,'#7a4a21')
b+=''.join(taste(x,y,t,38,w) for x,y,t,w in((206,212,'Y',-5),(252,220,'X',4),(298,210,'ß',-3),(344,220,':',5)))
b+=Gr('translate(292 130)',txt(-46,14,'A',44,'#1f6b0f')+r(-64,20,36,7,'#1f6b0f',1,0)+txt(2,14,'F',44)+txt(46,14,'K',42)+L('M34 24H60',0))
b+=''.join(ci(x,y,3.5,'#fff',0) for x,y in((30,110),(110,96),(180,130),(230,100),(360,96),(200,150),(330,166),(20,160),(100,150)))
kachel(12,b)
# 13 Grat: Brief und Briefkasten
b=himmel()+berge(190)+P('M-9 236L60 210 120 222 200 196 280 214 340 196 400 210V275H-9Z','#a9bcc6',5)+P('M-9 236L60 210 120 222 200 196 280 214 340 196 400 210V222L340 208 280 226 200 208 120 234 60 222-9 248Z','#fff',0)
b+=L('M322 214V166',9)+L('M322 214V166',4,'#c98a4b')+P('M284 168V132Q284 112 304 112H344Q364 112 364 132V168Z','#ffd21f',5)+r(300,132,46,8,'#111',3,0)+P('M324 150q-12-8-16 0 2 10 16 6 14 4 16-6-4-8-16 0Z','#111',0)
b+=Gr('rotate(-7 170 160)',r(98,104,142,104,'#fff',5,5)+txt(169,128,'Liebe Oma,',19)+''.join(strich(114,y,w_,'#9aa7b0',5) for y,w_ in((144,108),(158,96),(172,104),(186,58))))
b+=frieda(66,214,.5,False,('tuch','muetze','rucksack'))
kachel(13,b)
# 14 Gipfel: Truhe, Goldene Nuss, Fahne
b=strahl('#ffe39a','#ffeebb',196,150)+P('M-9 275L60 226 150 214 250 212 330 226 400 262V275Z','#a9bcc6',5)+P('M60 226L150 214 250 212 330 226 300 236 260 226 220 240 180 226 130 240 100 228Z','#fff',0)
b+=L('M344 236V92',9)+L('M344 236V92',4,'#c98a4b')+P('M346 94L394 112 346 130Z','#e8483b',5)
b+=Gr('translate(196 150)',P('M-72 20L-60-20Q0-34 60-20L72 20Z','#7a4a21',5)+P('M-60-20Q0-34 60-20L54-34Q0-48-54-34Z','#c98a4b',5)+Gr('translate(0 -36) rotate(-10) scale(1.5)',gold_)+r(-72,18,144,58,'#a8642c',6,5.5)+L('M-68 40H68',4,'#7a4a21')+r(-54,18,14,58,'#ffd21f',0,4)+r(40,18,14,58,'#ffd21f',0,4)+r(-13,12,26,28,'#ffd21f',4,4.5)+ci(0,24,4.5,'#111',0)+L('M0 26v8',4))
b+=frieda(70,230,.52,False,('tuch','muetze','rucksack','seil','brille','medaille'))+karl_(296,232,.44,True)
b+=''.join(L(d,5,'#ff9a2e') for d in('M150 88l-10-10','M242 88l10-10','M138 112h-14','M254 112h14'))
kachel(14,b)

# ---------- Zeichnungen fuer die Aufgaben ----------
def bild(n,box,b):
    if nur and n not in nur:return
    open(f'bilder/informatik/{n}.svg','w').write(rund(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n'))
HAUT='#f4c39a'
glied=lambda d,w,c:L(d,w+7)+L(d,w,c)
# Hand von der Seite: Der Finger tippt kurz und kommt zurueck
b=r(0,0,440,340,'#dff3fd',0,0)+P('M20 296H420V320Q420 328 412 328H28Q20 328 20 320Z','#11181b',0)
for i,x in enumerate((40,96,152,208,264,320)):
    t=i==1;b+=P(f'M{x} {288+(8 if t else 0)}L{x+5} {262+(8 if t else 0)}H{x+43}L{x+48} {288+(8 if t else 0)}Z','#2c7a16' if t else '#fff',4)
b+=glied('M432 178L300 176',52,'#1a6fb8')+glied('M330 176L238 168',50,HAUT)
b+=f'<circle cx="212" cy="226" r="40" fill="#ffe2c2" stroke="#ff9a2e" stroke-width="4" stroke-dasharray="9 9"/>'
b+=''.join(glied(d,w,c) for d,w,c in(('M250 182Q262 222 246 250',21,'#e9b083'),('M236 172Q176 164 176 250',22,'#eab58a')))
b+=glied('M232 164Q124 142 122 254',23,HAUT)+P('M300 151L236 146Q222 152 224 168T248 194L300 200Z',HAUT,0)
b+=L('M66 236V178',5,'#e8483b')+P('M56 226L66 246 76 226Z','#e8483b',3)+L('M88 240V186',5,'#1a6fb8')+P('M78 196L88 176 98 196Z','#1a6fb8',3)
b+=txt(78,160,'kurz!',30)
bild('i11-anschlag','0 0 440 340',b)
# Zimmer mit neun Fehlern
b=r(0,0,680,470,'#f3e6cf',0,0)+r(0,392,680,78,'#c9a878',0,0)+L('M0 392H680',4.5)
b+=r(214,26,236,176,'#cfeefc',4,6)+ci(382,72,28,'#ffd21f',4)+''.join(L(f'M{382+38*math.cos(a):.0f} {72+38*math.sin(a):.0f}L{382+50*math.cos(a):.0f} {72+50*math.sin(a):.0f}',4.5,'#ffb81c') for a in[i*math.pi/4 for i in range(8)])+P('M217 200V168Q270 140 330 164T447 156V200Z','#8cc46a',3)+L('M332 26V202',6)+r(200,200,264,12,'#fff',3,4.5)
b+=P('M262 128H322V26','none',0)
# Tisch
b+=r(56,262,540,18,'#c98a4b',4,5)+r(74,280,18,150,'#a8642c',2,4.5)+r(560,280,18,150,'#a8642c',2,4.5)
# Papierkorb unter dem Tisch
b+=P('M338 352H414L404 430H348Z','#9aa7b0',4.5)+L('M352 366L358 420M376 366V420M400 366L394 420',3)+P('M346 352l12-18 18 10 16-14 14 22Z','#fff',4)
# Buecherstapel, Bildschirm viel zu hoch
b+=''.join(r(x,y,w,17,c,2,4) for x,y,w,c in((250,245,150,'#1a6fb8'),(262,228,130,'#e8483b'),(254,211,142,'#2f8a1f'),(268,194,118,'#ffd21f')))
b+=r(312,168,30,28,'#8b969b',0,4)+r(248,74,158,98,'#2b3340',7,5)+r(257,83,140,78,'#eaf6ff',2,0)+L('M270 100h70M270 116h100M270 132h54',5,'#9aa7b0')
# Tastatur schief am Rand
b+=Gr('rotate(13 208 262)',r(128,248,150,26,'#5a666c',5,4.5)+''.join(r(134+i*12.5,253,9,6,'#fff',1,0)+r(137+i*12.5,262,9,6,'#fff',1,0) for i in range(11)))
# Saft
b+=P('M424 214H456L450 262H430Z','#eaf6ff',4)+P('M427 232H453L449 259H431Z','#ff9a2e',0)+P('M424 214H456L450 262H430Z','none',4)+L('M444 230L452 196',4,'#e8483b')
# Lampe aus
b+=r(80,252,54,10,'#5a666c',3,4)+L('M106 252L92 196L136 166',7)+L('M106 252L92 196L136 166',2.5,'#c3ccd1')+P('M118 146L160 170 138 196 108 172Z','#5a666c',4.5)
# Unordnung
b+=r(476,238,84,24,'#8a5bd0',2,4)+r(484,220,70,18,'#ff9a2e',2,4)+Gr('rotate(-8 520 208)',r(480,200,78,17,'#e0527a',2,4))+f'<ellipse cx="522" cy="190" rx="30" ry="9" fill="#fff" stroke="#111" stroke-width="4"/>'+P('M506 188Q510 168 524 168T540 188Z','#c98a4b',3.5)
# Kabel und Steckdose
b+=r(622,322,34,34,'#fff',5,4)+ci(639,339,8,'#c3ccd1',3)+L('M639 340Q600 360 590 412T440 446 250 440 96 452',9)+L('M639 340Q600 360 590 412T440 446 250 440 96 452',3,'#5a666c')
# Kuechenstuhl
b+=L('M150 300V452M236 340V452M150 344H236',9)+L('M150 300V452M236 340V452',3.5,'#c98a4b')+r(140,334,104,16,'#d9a05a',5,4.5)+r(140,262,17,76,'#d9a05a',4,4.5)+L('M150 398H236',7)+L('M150 398H236',2.5,'#c98a4b')
# Pflanze
b+=P('M596 392L590 440H650L644 392Z','#c9603a',4.5) if False else ''
b+=r(20,92,96,10,'#a8642c',2,4)+P('M48 66H88L82 92H54Z','#c9603a',4.5)+''.join(P(d,'#4f9e52',3.5) for d in('M68 66Q36 54 34 24Q64 32 68 66Z','M68 66Q100 54 104 22Q72 32 68 66Z','M68 66Q56 32 70 8Q84 34 68 66Z'))
b+=''.join(nr(x,y,n,q=15) for x,y,n in((236,46,1),(388,94,2),(136,232,3),(470,214,4),(132,356,5),(520,452,6),(166,140,7),(112,52,8),(574,206,9),(424,392,10)))
bild('i11-zimmer','0 0 680 470',b)

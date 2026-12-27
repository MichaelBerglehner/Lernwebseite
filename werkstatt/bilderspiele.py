# Titelbilder der Lernspiele (bilder/spiele/*.svg) im Comicstil. Aufruf: bilderspiele.py [Name ...]
import os,math,re,sys;os.chdir('/home/claude/lernwebseite')
_q=open('/home/claude/bilder284.py').read().split('# ================= Titelbilder')[0];exec(_q)
import importlib.util
_s=importlib.util.spec_from_file_location('h','/home/claude/hoernchen.py');H=importlib.util.module_from_spec(_s);_s.loader.exec_module(H)
nur=sys.argv[1:]
def sp(n,b):
    if nur and n not in nur:return
    open(f'bilder/spiele/{n}.svg','w').write(re.sub(r'(?<![\d.])([1-9]\d*\.\d\d)\d+',r'\1',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 251" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n'))
hoernchen=lambda x,y,k,hoch=True,links=False:f'<g stroke="{H.STRICH}" transform="translate({x+100*k if hoch else x} {y}) '+(f'rotate(90) scale({k})' if hoch else f'scale({k if links else -k} {k}) translate(0 -100)')+f'">{H.tier()}</g>'
nuss=lambda x,y,k=1:Gr(f'translate({x} {y}) scale({k})',P('M-17-4Q-18 22 0 30Q18 22 17-4Z','#d98b2b',3.5)+P('M-22-4Q-20-22 0-22Q20-22 22-4Q0 5-22-4Z','#7a4a22',3.5)+L('M0-22q0-9 7-13',3.5)+L('M-8 4q0 9 5 15',3,'#f7c777'))
ahorn=lambda x,y,w,k=1,c='#d8432b':Gr(f'translate({x} {y}) rotate({w}) scale({k})',P('M0-19L4.5-9 10-13 8.5-3 17-6 13 3 15.5 6.5 4 9.5 1.5 9 1.5 19H-1.5L-1.5 9-4 9.5-15.5 6.5-13 3-17-6-8.5-3-10-13-4.5-9Z',c,2.5))
def krone(K,c='#f7c548',c2='#f9cf5c'):return ''.join(ci(x,y,q,c,7) for x,y,q in K)+''.join(ci(x,y,q,c if i%2 else c2,0) for i,(x,y,q) in enumerate(K))
# 10-Minuten-Training: Eichhoernchen am Stamm, Stoppuhr
b=W('#cfeefc')+P('M-10 214Q120 176 400 206V260H-10Z','#a9d977',0)+krone([(330,-8,70),(392,40,60),(270,6,50),(226,-14,46),(150,-22,50)])
b+=P('M274 262Q288 160 284-10H344Q342 160 358 262Z','#7a4f33',4.5)+L('M300 236Q306 190 302 150M328 190Q330 140 326 100M306 110Q308 70 304 30',4,'#5b3a29')
b+=''.join(ci(314,212-i*37,14,'#ffd21f' if i<2 else '#fff4d6',3)+txt(314,219-i*37,str(i+1),20) for i in range(6))
b+=f'<g transform="translate(558 0) scale(-1 1)">{hoernchen(276,92,.6)}</g>'+''.join(ahorn(*a) for a in((226,50,20,1),(372,92,-30,1.1),(182,232,40,.9,'#e8702a'),(26,60,-20,.8)))
# Stoppuhr
b+=P('M88 74h28v16H88Z','#5a666c',4)+r(82,62,40,14,'#8b969b',5,4)+Gr('rotate(40 102 156)',r(94,72,16,14,'#5a666c',3,4))+ci(102,160,72,'#e8483b',5)+ci(102,160,57,'#fff',4)+P('M102 160V108A52 52 0 1 1 57 134Z','#ffd21f',0)+ci(102,160,57,'none',4)
b+=''.join(L(f'M{102+48*math.sin(math.radians(g)):.0f} {160-48*math.cos(math.radians(g)):.0f}L{102+54*math.sin(math.radians(g)):.0f} {160-54*math.cos(math.radians(g)):.0f}',4) for g in range(0,360,30))+L('M102 160V122M102 160L74 143',6)+ci(102,160,6,'#111',0)
sp('training',b)
# Kopfrechen-Duell: zwei Eichhoernchen auf einem Ast, eine Nuss
b=W('#fbd9d3')+P('M0 0H195V251H0Z','#cfe8f6',0)+P('M-10 214Q100 200 200 208T400 204V262H-10Z','#7a4f33',4.5)+L('M20 232H120M250 226H372M150 244H240',4,'#5b3a29')
b+=''.join(L(f'M{195+34*math.cos(math.radians(g)):.0f} {168+34*math.sin(math.radians(g)):.0f}L{195+46*math.cos(math.radians(g)):.0f} {168+46*math.sin(math.radians(g)):.0f}',5,'#f0a23a') for g in(-150,-120,-60,-30,0,180))+nuss(195,172,1.15)
b+=hoernchen(162,210,.62,hoch=False)+hoernchen(228,208,.62,hoch=False,links=True)
b+=''.join(r(x-24,y-20,48,40,'#fff',9,4)+txt(x,y+11,t,27) for x,y,t in((40,92,'56'),(350,92,'54')))+r(125,74,140,48,'#ffe14d',10,4.5)+txt(195,109,'7·8 = ?',29)
sp('duell',b)
# Nuesse vergraben: Eichhoernchen auf dem Zahlenstrahl, Nuss in der Erde
b=W('#cfeefc')+P('M-10 120Q120 96 260 112T400 104V170H-10Z','#a9d977',0)+P('M-10 164H400V262H-10Z','#8a5a35',0)+L('M14 164H376',7)+''.join(L(f'M{28+i*48} 152V176',5) for i in range(8))
b+=''.join(txt(28+i*48,204,t,22,'#fff') for i,t in((0,'0'),(7,'1')))+hoernchen(150,160,.66,hoch=False,links=True)+P('M150 146L140 128H160Z','#d8342a',3.5)+nuss(196,208,.9)+L('M162 198l-12-8M160 214h-14M230 198l12-8M232 214h14',4,'#f0c08a')+txt(76,206,'0,7?',24,'#ffe14d')+ci(340,72,24,'#ffd21f',4)
sp('nuss',b)
# Krokodilwinkel
X_,Y_=196,176
pz=lambda q,g:(X_+q*math.cos(math.radians(g)),Y_-q*math.sin(math.radians(g)))
zahn=lambda x,y,h:P(f'M{x-7} {y}L{x} {y+h} {x+7} {y}Z','#fff',2.5)
b=W('#cfeefc')+P('M-10 224Q120 210 220 220T400 214V262H-10Z','#e9cf8f',0)
b+=P(f'M-20 170Q50 130 110 132Q160 134 {X_} {Y_}V218Q150 234 90 232Q30 230-20 222Z','#6fb23a',4.5)+P('M2 152l10-16 10 10 10-16 10 12 11-14 10 13 12-13 9 13 12-11 9 14','#4e8f27',4)+P('M34 222Q32 246 20 254H60Q68 240 68 226ZM130 226Q130 248 120 256H158Q164 240 164 222Z','#5da030',4)
b+=P(f'M{X_-24} {Y_+4}Q{X_-14} {Y_-4} {X_} {Y_}H{X_+158}Q{X_+176} {Y_+3} {X_+172} {Y_+18}Q{X_+168} {Y_+32} {X_+140} {Y_+34}Q{X_+50} {Y_+46} {X_-22} {Y_+48}Z','#6fb23a',4.5)+''.join(zahn(X_+d,Y_+2,-15) for d in(48,76,104,132))
ob=''.join(zahn(X_+d,Y_-2,15) for d in(62,90,118))+P(f'M{X_} {Y_}Q{X_-20} {Y_-12} {X_-14} {Y_-34}Q{X_-3} {Y_-64} {X_+30} {Y_-56}Q{X_+45} {Y_-52} {X_+52} {Y_-37}Q{X_+100} {Y_-33} {X_+130} {Y_-31}Q{X_+137} {Y_-44} {X_+152} {Y_-40}Q{X_+176} {Y_-32} {X_+173} {Y_-10}Q{X_+170} {Y_} {X_+160} {Y_}Z','#7dbf45',4.5)+ci(X_+20,Y_-40,12,'#fff',4)+ci(X_+24,Y_-39,5.5,'#111',0)+ci(X_+154,Y_-29,3.5,'#111',0)
b+=f'<g transform="rotate(-48 {X_} {Y_})">{ob}</g>'
x1,y1=pz(56,0);x2,y2=pz(56,48);b+=P(f'M{X_} {Y_}L{x1:.0f} {y1:.0f}A56 56 0 0 0 {x2:.0f} {y2:.0f}Z','#ffd21f',4)+txt(X_+40,Y_-9,'?',26)
sp('winkel',b)
# Sternenfaenger: Rakete auf einer Parabel durch drei Sterne
b=W('#17294f')+''.join(ci((i*173)%390,(i*97)%251,1+i%3*.5,'#ffffff66',0) for i in range(30))+L(''.join(f'M{x} 0V251' for x in range(15,390,30))+''.join(f'M0 {y}H390' for y in range(11,251,30)),1.5,'#ffffff2e')
b+=L('M4 191H384M374 184l11 7-11 7M165 248V66M158 76l7-11 7 11',4,'#fff')
fp=lambda x:221-0.0098*0+((x-225)/30)**2*-1*0+0
kurve=[(x,236-(1.35*(5.2-((x-215)/33)**2))*22) for x in range(108,325,4)]
b+=L('M'+'L'.join(f'{x} {y:.1f}' for x,y in kurve[:44]),6,'#ffb199','stroke-dasharray="2 11"')
b+=''.join(stern_(x,236-(1.35*(5.2-((x-215)/33)**2))*22,20) for x in(149,215))+rakete(298,146,.52,154)
b+=stern_(281,236-(1.35*(5.2-((281-215)/33)**2))*22,20) if False else ''
sp('sterne',b)
# Mars-Rover auf rotem Sand mit Kristall und Bausteinen
b=W('#f0b27a')+ci(330,44,15,'#fbe3c4',0)+P('M-10 150Q70 112 150 140T300 126 400 142V262H-10Z','#dd8f56',4)+P('M-10 206Q120 178 240 200T400 194V262H-10Z','#c9743f',4)
b+=''.join(f'<ellipse cx="{x}" cy="{y}" rx="{q}" ry="{q*.32:.1f}" fill="#a85a2c" stroke="#111" stroke-width="3"/>' for x,y,q in((60,232,22),(330,172,18)))
b+=Gr('translate(322 190)',P('M-22-6L-9-34H10L23-6 0 24Z','#7fe3ff',4)+L('M-22-6H23M-9-34L-4-6 0 24 8-6 10-34',2.5))
rv=''.join(ci(x,56,19,'#3a4247',5)+ci(x,56,7,'#c3ccd1',3) for x in(-58,0,58))+L('M-58 56L-34 26H34L58 56M0 56V26',7,'#111')+L('M-58 56L-34 26H34L58 56M0 56V26',2.5,'#c3ccd1')
rv+=P('M-62-6H58L46 28H-48Z','#f3f5f7',4.5)+P('M-78-20L52-20 60-8H-70Z','#2f6fb5',4)+L('M-38-20l5 12M0-20l3 12M34-20l5 12',2.5,'#9fd0ff')+L('M26-20V-62',8)+L('M26-20V-62',3,'#c3ccd1')+r(4,-88,44,27,'#f3f5f7',6,4.5)+ci(18,-74,6.5,'#8ed6f8',3)+ci(36,-74,6.5,'#8ed6f8',3)+L('M-46-20V-52M-46-52l-12-9M-46-52l12-9',4)
b+=Gr('translate(196 176) scale(.92)',rv)
for i,(t,c,d) in enumerate((('vor','#1a6f8e',0),('3 mal','#b4530a',0),('links','#0d6b5c',12))):b+=r(18+d,72+i*36,88-d,31,c,7,3.5)+txt(62+d/2,94+i*36,t,20,'#fff')
sp('rover',b)
# Binaer-Blitz: Roboter mit vier Lampen auf der Brust
b=W('#c9f0e4')+''.join(txt(x,y,t,q,'#8fd3bd') for x,y,t,q in((36,112,'1',44),(82,166,'0',36),(30,226,'0',46),(330,100,'0',40),(362,170,'1',50),(318,226,'1',36),(290,64,'1',30)))
rob=L('M200 84V62',5)+ci(200,56,8,'#e8483b',4)+r(140,82,120,78,'#c3ccd1',16,5)+r(152,95,96,48,'#22343c',10,4)+ci(180,115,9,'#7fe3ff',0)+ci(220,115,9,'#7fe3ff',0)+L('M186 131Q200 141 214 131',4.5,'#7fe3ff')+r(127,104,13,30,'#8b969b',4,4)+r(260,104,13,30,'#8b969b',4,4)
rob+=P('M112 166H288Q300 166 300 178V262H100V178Q100 166 112 166Z','#dfe5e8',5)+''.join(ci(128+i*48,200,17,'#ffd21f' if v else '#5d6b75',4.5)+txt(128+i*48,240,str(v),24) for i,v in enumerate((1,0,1,1)))
rob+=''.join(L(f'M{128+i*48} {200-22}V{200-29}M{128+i*48-20} {200-14}l-5-5M{128+i*48+20} {200-14}l5-5',3.5,'#f0a23a') for i in(0,2,3))
b+=Gr('translate(-26 0)',rob)
sp('binaer',b)
# Tipptrainer: zwei Haende auf bunten Tasten
b=W('#ffe6a8')+r(-14,86,418,190,'#5a666c',18,5)
FB=['#ff9fb2','#ffc27a','#ffe45c','#a8e07f','#a8e07f','#7fdccb','#7fdccb','#8ed0ff','#b9b4ff','#f0a8f0']
for z_,(zeile,x0,y) in enumerate((('QWERTZUIOP',6,98),('ASDFGHJKLÖ',16,138))):
    for i,c in enumerate(zeile):b+=r(x0+i*38,y,33,33,FB[i],7,3.5)+txt(x0+16.5+i*38,y+24,c,20)
b+=''.join(r(28+i*38,178,33,33,FB[i],7,3.5) for i in range(9))
def hand(m):
    q=''.join(r(x-9,y,18,96-y+90,'#f2c49b',9,4) for x,y in((-46,52),(-21,36),(4,30),(30,42)))
    return Gr(m,q+P('M-55 118Q-58 90-37 92H39Q44 96 44 110L62 92Q74 84 78 94 80 102 70 114L48 152V190H-48V152Z','#f2c49b',4)+P('M-53 100H37V126H-53Z','#f2c49b',0)+L('M-34 100v14M-9 98v14M17 100v14',3,'#c98a5a'))
b+=hand('translate(84 118)')+hand('translate(310 118) scale(-1 1)')
sp('tippen',b)

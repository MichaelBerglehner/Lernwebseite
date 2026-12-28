# Titelbilder der Kacheln im Pruefungstraining (bilder/pruefung/k-*.svg) im Comicstil. Aufruf: bilderap.py [Name ...]
import os,math,re,sys;os.chdir('/home/claude/lernwebseite')
_q=open('/home/claude/bilder284.py').read().split('# ================= Titelbilder')[0];exec(_q)
nur=sys.argv[1:]
def kp(n,b):
    if nur and n not in nur:return
    open(f'bilder/pruefung/k-{n}.svg','w').write(re.sub(r'(?<![\d.])([1-9]\d*\.\d\d)\d+',r'\1',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 251" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n'))
karopapier=lambda c='#fdfdf6',l='#cfe0ee':W(c)+L(''.join(f'M{x} 0V251' for x in range(15,390,30))+''.join(f'M0 {y}H390' for y in range(11,251,30)),1.6,l)
kurve=lambda fn,a,b,w,c,e='':L('M'+'L'.join(f'{x:.1f} {fn(x):.1f}' for x in [a+(b-a)*i/70 for i in range(71)]),w,c,e)
ax=lambda x0,y0:L(f'M10 {y0}H380M369 {y0-8}L381 {y0} 369 {y0+8}M{x0} 247V66M{x0-8} 78L{x0} 66 {x0+8} 78',4)
bleistift=lambda x,y,w,s=1:stift(x,y,w,s)
rechner=lambda x,y,s=1,aus=True:Gr(f'translate({x} {y}) scale({s})',r(-38,-54,76,108,'#5a666c',10,5)+r(-28,-44,56,24,'#cdeab6',4,4)+''.join(r(-28+i*20,-10+j*20,15,14,'#ff9a2e' if i==2 else '#fff',3,3) for i in range(3) for j in range(3))+(L('M-54-58L54 58M54-58L-54 58',17)+L('M-54-58L54 58M54-58L-54 58',9,'#e8483b') if aus else ''))
# ---------- Mathematik II/III ----------
kp('m2-1',karopapier()+ax(135,191)+L('M12 214L330 84',6.5,'#d8342a')+kurve(lambda x:233-((x-225)/28)**2*-1*0-0+((x-225)/27.5)**2*-14+0 if False else 236-((x-225)/27.5)**2*14,150,300,7,'#1766b0')+ci(225,236,8,'#ffd21f',4)+Gr('translate(330 176)',bleistift(0,0,28,.95)))
b=W('#e6f1d8')+rechner(304,154,1.12)+r(34,82,176,150,'#fffdf2',6,4.5)+L(''.join(f'M50 {y}H194' for y in range(112,226,24)),2.2,'#cfe0ee')+txt(122,132,'π ≈ 3',38,'#1766b0')+txt(122,176,'(x − 2)²',30)+txt(122,216,'9² + 12²',30,'#1f7a2e')
kp('m2-2',b)
b=W('#fff1d6')
def bz(x,y,x2,y2):return L(f'M{x} {y}L{x2} {y2}',5)
b+=bz(40,150,118,108)+bz(40,150,118,196)+bz(118,108,196,84)+bz(118,108,196,130)+bz(118,196,196,174)+bz(118,196,196,220)+ci(40,150,8,'#111',0)
for x,y,c_ in((118,108,'#1766b0'),(118,196,'#e8483b'),(196,84,'#1766b0'),(196,130,'#e8483b'),(196,174,'#1766b0'),(196,220,'#e8483b')):b+=ci(x,y,16,c_,4.5)
b+=L('M240 226H378M368 218l11 8-11 8M246 236V78M238 90l8-13 8 13',4)+kurve(lambda x:214-12*2.718281828**((x-250)/52),250,366,8,'#1f7a2e')
kp('m2-3',b)
b=W('#cfeefc')+Gr('translate(218 0)',P('M-52 128L0 246 52 128Z','#f2c98a',5)+L('M-38 160L18 206M-20 134L34 168M38 160L-18 206M20 134L-34 168',3,'#c98a4b')+P('M-58 128A58 58 0 0 1 58 128Z','#ff9db4',5)+L('M-30 100q8-18 24-22',5,'#fff')+L('M0 56V34M0 246V250',3.5,'#d8342a','stroke-dasharray="9 7"'))
b+=L('M120 150Q104 196 170 214',7,'#6a3d9a')+P('M160 200L186 218 158 228Z','#6a3d9a',0)+L('M318 150Q334 104 272 88',7,'#6a3d9a')+P('M282 102L254 84 284 74Z','#6a3d9a',0)
kp('m2-4',b)
gx=lambda x:226-(x-20)*.33;pa=lambda x:92+((x-215)/36)**2*13
b=karopapier()+ax(75,206)+P(f'M170 {pa(170):.0f}V{gx(170):.0f}L278 {(pa(170)+gx(170))/2:.0f}Z','#ffd21fcc',5,'#e0720c')+kurve(pa,86,344,7,'#1766b0')+L(f'M20 226L372 {gx(372):.0f}',6.5,'#d8342a')
b+=''.join(ci(x,y,7.5,'#fff',4.5) for x,y in((170,pa(170)),(170,gx(170)),(278,(pa(170)+gx(170))/2)))
kp('m2-5',b)
b=W('#fff6d8')+P('M50 226L116 92H262L346 226Z','#ffe9a8',0)+P('M50 226L116 92A149 149 0 0 1 199 226Z','#ffb1a8',0)+P('M50 226L116 92H262L346 226Z','none',6)+L('M116 92A149 149 0 0 1 199 226',7,'#d8342a')+L('M116 92L346 226',4,'#1766b0','stroke-dasharray="10 9"')+P('M50 226L68 189A41 41 0 0 1 91 226Z','#ffd21f',4)
b+=''.join(ci(x,y,7.5,'#fff',4.5) for x,y in((50,226),(116,92),(262,92),(346,226)))
kp('m2-6',b)
b=W('#fbe3b8')+ci(332,62,24,'#ffd21f',4)+P('M-10 206Q180 188 400 210V262H-10Z','#eac27a',4)+P('M200 68L78 206 156 238Z','#f3cf86',5)+P('M200 68L156 238 316 198Z','#d9a452',5)+L('M78 206L232 172 316 198M200 68L232 172',3.5,'#7a4a21','stroke-dasharray="9 8"')+L('M200 68V206',5,'#d8342a','stroke-dasharray="11 9"')+ci(200,206,6.5,'#d8342a',3.5)+ci(262,136,8,'#1766b0',4)+L('M200 206L262 136',4.5,'#1766b0')
kp('m2-7',b)
# ---------- Freiwillige Prüfung in Informationstechnologie ----------
# 1 Textverarbeitung: Brief mit Absatzzeichen, Lineal und Bleistift
b=W('#e3ecfb')+r(20,20,350,30,'#fff',4,4.5)+''.join(L(f'M{x} 50V{36 if i%2 else 30}',3) for i,x in enumerate(range(40,360,20)))
b+=Gr('rotate(-4 180 160)',r(74,72,216,196,'#fff',4,5)+L('M98 100H176M98 118H160M212 100H266M98 146H222',6,'#111')+L('M98 146H222',9,'#1766b0')+L('M98 170H262M98 187H256M98 204H264M98 221H210',4.5,'#9aa7b0')+P('M238 243V213M250 243V213M254 213H234','none',4.5,'#d8342a')+P('M238 213A9 9 0 0 0 238 231Z','#d8342a',2,'#d8342a'))
b+=Gr('translate(326 168)',bleistift(0,0,24,1.05))
kp('it-1',b)
# 2 Tabellenkalkulation: Tabelle mit Formel und Säulen
b=W('#def3e4')+r(18,24,244,206,'#fff',6,5)+P('M18 30Q18 24 24 24H256Q262 24 262 30V54H18Z','#1f7a2e',0)+P('M18 54H52V230H18Z','#dfe4e8',0)+L(''.join(f'M18 {y}H262' for y in range(54,230,35))+''.join(f'M{x} 24V230' for x in (52,122,192)),3,'#111')
b+=''.join(txt(x,46,t,18,'#fff') for x,t in((87,'A'),(157,'B'),(227,'C')))+''.join(txt(35,79+i*35,str(i+1),17,'#46535a') for i in range(5))
b+=L('M66 72H104M66 107H98M66 142H108M66 177H92',6,'#9aa7b0')+''.join(txt(157,79+i*35,t,19) for i,t in enumerate(('12','8','15','10')))+r(192,194,70,36,'#ffe14d',0,4.5)+r(192,54,70,140,'#bfe8a8',0,3)+''.join(txt(227,79+i*35,t,19) for i,t in enumerate(('18','16','15','25')))+txt(227,220,'74',21)
b+=''.join(r(x,226-h,24,h,c,3,4.5) for x,h,c in((284,92,'#1766b0'),(314,70,'#ff9a2e'),(344,142,'#e8483b')))+L('M274 226H378',5)
kp('it-2',b)
# 3 Datenbanken: Datenspeicher mit Hund und Katze
hund=Gr('translate(292 150)',P('M-46-14Q-60-52-36-56-22-56-18-40Q0-48 18-40 22-56 36-56 60-52 46-14Q52 30 0 38-52 30-46-14Z','#d99a55',5)+P('M-46-14Q-60-52-36-56-22-56-18-40-34-30-46-14ZM46-14Q60-52 36-56 22-56 18-40 34-30 46-14Z','#8a5a2f',4.5)+P('M-20 8Q0-6 20 8 24 34 0 34-24 34-20 8Z','#fff3dd',3.5)+ci(-16,-12,5.5,'#111',0)+ci(16,-12,5.5,'#111',0)+P('M-9 8H9L0 18Z','#111',2)+L('M0 18V24M-10 25Q0 32 10 25',3.5)+P('M-4 28Q0 46 6 28Z','#ff7d8a',3))
katze_=Gr('translate(98 158)',P('M-42 4L-44-48-18-30Q0-36 18-30L44-48 42 4Q40 40 0 42-40 40-42 4Z','#9aa7b0',5)+P('M-36-34L-26-24-34-14ZM36-34L26-24 34-14Z','#f9c7d0',2.5)+P('M-24-6Q-15-16-6-6-15 4-24-6ZM24-6Q15-16 6-6 15 4 24-6Z','#cdf08a',3)+L('M-15-11V-1M15-11V-1',4)+P('M-5 10H5L0 16Z','#ff7d8a',2.5)+L('M0 16V21M-9 24Q-3 27 0 21 3 27 9 24M-20 15L-46 10M-20 21L-45 26M20 15L46 10M20 21L45 26',3)+L('M-8-31V-20M0-33V-19M8-31V-20',4,'#5a666c'))
b=W('#fbe3b8')+P('M112 62V196Q112 226 195 226T278 196V62Z','#5aa9d6',5)+'<ellipse cx="195" cy="62" rx="83" ry="26" fill="#a9dcf5" stroke="#111" stroke-width="5"/>'+L('M112 108Q112 136 195 136T278 108M112 154Q112 182 195 182T278 154',4.5)+katze_+hund
kp('it-3',b)
# 4 Technisches Zeichnen: Haltewinkel, Geodreieck und Maß
import sys;sys.path.insert(0,'/home/claude')
C3,S3=math.cos(math.pi/6),.5;q_=lambda a,b_,c:f'{140+(a-b_)*C3*1.72:.1f} {232-(a+b_)*S3*1.72-c*1.72:.1f}';Fl=lambda T,f:P('M'+'L'.join(q_(*t) for t in T)+'Z',f,4.5)
b=karopapier('#eef6fd','#cfe0ee')
b+=Fl([(0,35,20),(0,35,50),(10,35,60),(70,35,60),(80,35,50),(80,35,20),(50,35,20),(50,35,12),(30,35,12),(30,35,20)],'#ffc93c')+Fl([(40+9*math.cos(a/20*math.pi),35,40+9*math.sin(a/20*math.pi)) for a in range(40)],'#8a5a00')+Fl([(0,0,0),(0,0,20),(0,35,20),(0,35,50),(0,50,50),(0,50,0)],'#e0920c')+Fl([(0,35,50),(10,35,60),(10,50,60),(0,50,50)],'#ffdf8a')+Fl([(10,35,60),(70,35,60),(70,50,60),(10,50,60)],'#ffe9a8')+Fl([(30,0,12),(50,0,12),(50,35,12),(30,35,12)],'#ffe9a8')+Fl([(50,0,12),(50,35,12),(50,35,20),(50,0,20)],'#e0920c')+Fl([(50,0,20),(80,0,20),(80,35,20),(50,35,20)],'#ffe9a8')+Fl([(0,0,20),(30,0,20),(30,35,20),(0,35,20)],'#ffe9a8')+Fl([(0,0,0),(80,0,0),(80,0,20),(50,0,20),(50,0,12),(30,0,12),(30,0,20),(0,0,20)],'#ffc93c')
b+=L('M154 241L272 173M272 173l-14 1M272 173l-7 12M154 241l14-1M154 241l7-12',3.5,'#1766b0')
b+=Gr('translate(318 124) rotate(24)',P('M-62 40H62L0-22Z','#cfeefccc',4.5)+P('M-30 28H30L0-3Z','#eef6fd',3)+L(''.join(f'M{x} 40V{33 if x%20 else 29}' for x in range(-50,51,10)),2.5))
kp('it-4',b)
# 5 Datennetze: Rechner, Switch und Weltkugel
def pc(x,y,s=1,f='#cfeefc'):return Gr(f'translate({x} {y}) scale({s})',r(-38,-34,76,52,f,6,5)+P('M-11 18h22l5 14h-32z','#c3ccd2',4.5)+L('M-24 32h48',5))
b=W('#e6dcf7')+L('M78 118L190 150M78 204L190 150M190 150H316',11)+L('M78 118L190 150M78 204L190 150M190 150H316',5,'#ff9a2e')
b+=pc(72,116,.94)+pc(72,206,.94,'#d8f5c4')+L('M55 109q17 15 34 0M59 96v4M85 96v4',4.5)+L('M52 192h40M52 203h28',5,'#1f7a2e')+r(138,128,104,44,'#5aa9d6',8,5)+''.join(r(x,142,14,15,'#fff',2,3) for x in range(148,232,19))
b+=Gr('translate(0 22)',ci(320,128,50,'#8ed6f8',5)+f'<clipPath id="gl"><circle cx="320" cy="128" r="48"/></clipPath><g clip-path="url(#gl)">'+P('M276 96Q300 84 312 100 330 104 318 124 300 128 298 144 276 140 268 120Z','#7cc957',3.5)+P('M338 82Q360 88 372 108L364 128Q346 122 344 106Z','#7cc957',3.5)+P('M326 142Q352 134 360 150 350 172 334 180 320 164 326 142Z','#7cc957',3.5)+'</g>'+ci(320,128,50,'none',5))
kp('it-5',b)
# 6 Programmieren: Struktogramm und Schlange
b=W('#fff1b8')+r(28,28,216,196,'#fff',3,5)+L('M28 66H244M28 66L136 126 244 66M28 126H244M136 126V166M28 166H244',4.5)+P('M30 68L136 126 242 68Z','#ffe9a8',0)+L('M28 66L136 126 244 66',4.5)+P('M30 168H54V222H30Z','#d6ecfb',0)+L('M54 224V194M54 194H244M28 166H244',4.5)
b+=L('M46 47H150M110 82H162M44 147H104M152 147H214M46 180H140M70 209H180',5.5,'#9aa7b0')+txt(44,118,'ja',15,'#1f7a2e')+txt(222,118,'nein',15,'#d8342a')
sl='M262 214Q300 232 330 212T346 160 296 138 268 92 306 58'
b+=L(sl,38)+L(sl,29,'#5cb85c')+L(sl,6,'#ffe14d','stroke-dasharray="2 17"')+Gr('translate(318 52) rotate(14)',P('M-30-14Q-24-32 8-28 40-24 40-4 40 14 10 18-26 22-30-14Z','#5cb85c',5)+ci(10,-13,8,'#fff',3.5)+ci(12,-12,3.6,'#111',0)+L('M20 6Q30 6 36 0',4)+L('M40-2h14m0 0l8-6m-8 6l8 5',4,'#e8483b'))
kp('it-6',b)
# ---------- Mathematik I ----------
def kaefer(x,y,w=0,s=1):
    "Marienkäfer als wandernder Punkt, Blick nach oben"
    return Gr(f'translate({x} {y}) rotate({w}) scale({s})',L('M-13-4L-21-9M-14 5H-23M-11 12L-19 18M13-4L21-9M14 5H23M11 12L19 18M-5-17Q-8-26-14-27M5-17Q8-26 14-27',3)+ci(0,-14,8.5,'#111',0)+P('M0-14C14-14 17 2 13 11 9 20-9 20-13 11-17 2-14-14 0-14Z','#e8483b',4)+L('M0-13V17',3)+''.join(ci(a,b,3.2,'#111',0) for a,b in((-6.5,-4),(6.5,-4),(-7,7),(7,7)))+ci(-3.4,-17,2,'#fff',0)+ci(3.4,-17,2,'#fff',0))
def pfeil_(x0,y0,x1,y1,c,w=8):
    a=math.atan2(y1-y0,x1-x0);q=lambda d,l:(x1-l*math.cos(a+d),y1-l*math.sin(a+d));(p1,p2),(p3,p4)=q(.45,20),q(-.45,20);return L(f'M{x0} {y0}L{x1} {y1}M{p1:.1f} {p2:.1f}L{x1} {y1} {p3:.1f} {p4:.1f}',w,c)
b=W('#e6f1d8')+rechner(318,166,.98)+P('M40 226H190L40 82Z','#ffe9a8',6)+L('M40 204H62V226',4,'#e0720c')+P('M190 226H152A38 38 0 0 1 161.5 199Z','#ffd21f',4)+P('M40 82V122A40 40 0 0 0 67.6 108.500Z','#ffd21f',4)+txt(126,216,'45°',19)+txt(112,248,'1',22)+txt(24,164,'1',22)+txt(150,140,'√2',28,'#d8342a')
kp('m1-1',b)
b=karopapier()+ax(135,191)+L('M30 251L345 -64',3.5,'#8b969b','stroke-dasharray="11 9"')+kurve(lambda x:191-26*2**((x-135)/30),20,252,7.5,'#1766b0')+kurve(lambda x:191-30*math.log2(max(x-135,.01)/26) if x>135 else 260,142,372,7.5,'#d8342a')
b=re.sub(r'L345 -64','L300 26',b);kp('m1-2',b)
fo=lambda x:92+((x-175)/54)**2*15;un=lambda x:214-.10*(x-60)
b=karopapier()+ax(60,214 if False else 236)+P(f'M150 {fo(150):.0f}L222 {(fo(150)+un(150))/2:.0f} 150 {un(150):.0f} 78 {(fo(150)+un(150))/2:.0f}Z','#cfe8f8cc',5,'#6a3d9a')+kurve(fo,30,330,7,'#1766b0')+kurve(un,20,375,7,'#d8342a')+P(f'M292 {fo(292):.0f}L346 {(fo(292)+un(292))/2-6:.0f} 292 {un(292):.0f}Z','#ffd21fcc',5,'#e0720c')+''.join(ci(x,y,7,'#fff',4.5) for x,y in((150,fo(150)),(150,un(150)),(292,fo(292)),(292,un(292))))
kp('m1-3',b)
b=W('#e3ecfb')+Gr('translate(150 212)',P('M-104 0A104 104 0 0 1 104 0Z','#ffffffcc',5)+L(''.join(f'M{104*math.cos(math.radians(g)):.1f} {-104*math.sin(math.radians(g)):.1f}L{(88 if g%30 else 80)*math.cos(math.radians(g)):.1f} {-(88 if g%30 else 80)*math.sin(math.radians(g)):.1f}' for g in range(10,180,10)),3))+pfeil_(150,212,336,150,'#1766b0',9)+pfeil_(150,212,104,74,'#d8342a',9)+L('M182 201L171 169 139 180',5,'#e0720c')+ci(160,190,4,'#e0720c',0)+ci(150,212,7,'#111',0)
kp('m1-4',b)
b=karopapier()+P('M96 236L196 236 196 136 96 136Z','#d6ecfb',6)+Gr('rotate(-38 96 236)',P('M96 236L196 236 196 136 96 136Z','#ffd21fcc',6,'#e0720c'))+L('M222 224A128 128 0 0 0 208 172',7,'#6a3d9a')+P('M194 176L203 152 220 170Z','#6a3d9a',0)+L('M262 238L372 96',6.5,'#d8342a')+ci(290,202,7,'#fff',4.5)+ci(330,150,7,'#fff',4.5)+ci(96,236,9,'#111',0)
kp('m1-5',b)
b=W('#fff6d8')+P('M34 226H350L262 88Z','#d6ecfb',6.5)+L('M34 226L286 126',5.5,'#e8483b','stroke-dasharray="13 9"')+L('M34 226L324 186',4,'#e8483b','stroke-dasharray="7 8"')+P('M34 226H92A58 58 0 0 0 88 204.600Z','#ffd21f',4)+txt(116,218,'φ',26)+kaefer(286,122,-24,1.12)
kp('m1-6',b)
b=W('#fbe3b8')+P('M-10 214Q180 196 400 218V262H-10Z','#eac27a',4)+P('M196 74L64 212 152 240Z','#cfe8f8',5.5)+P('M196 74L152 240 326 204Z','#8ecdf0',5.5)+L('M64 212L236 178 326 204M196 74L236 178',3.5,'#1766b0','stroke-dasharray="9 8"')+L('M196 74V208',4.5,'#111','stroke-dasharray="10 8"')+L('M196 208L268 146',6,'#e8483b')+ci(196,208,6,'#111',0)+kaefer(272,140,-40,.98)
kp('m1-7',b)

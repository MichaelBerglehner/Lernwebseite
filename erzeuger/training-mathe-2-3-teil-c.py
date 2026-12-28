# ================= 5 Teil B: Parabel und Gerade =================
p5=lambda x:-.25*x*x+x+4;g5=lambda x:.5*x-3
def fam(name,xs,alt,punkte=True):
    k=Koord(-5,9,-6,6,27);k.f(p5,name='p',bei=-3.3,dx=-13).f(g5,ROT,name='g',bei=8.1,dy=22)
    for i,(x,n) in enumerate(xs):
        m=(p5(x)+g5(x))/2;k.s((x,p5(x)),(x,g5(x)),(x+4,m),zu=True,f=['#ffd21f66','#7fdc4a55'][i%2],c=[ORANGE,GRUEN][i%2],w=3).p(x,p5(x),f'A_{n}',-14 if x<2 else 10,-9).p(x,g5(x),f'C_{n}',-14 if x<2 else 6,20).p(x+4,m,f'B_{n}',17,-9 if x<0 else 6)
    return k.bild(name,alt)
b5a=fam('m2-5a',[(-1,'1')],'Parabel p und Gerade g, dazu das Dreieck A1B1C1 für x = −1')
b5b=fam('m2-5b',[(-1,'1'),(3,'2')],'Parabel p und Gerade g mit zwei Dreiecken der Schar')
xmax=1+W(29);w1=2*atan(3.625/4)
n_=lambda s:re.sub(r'([ABCDM])n(?![a-zäöüß])',r'\1<sub>n</sub>',s)
p6=lambda x:.5*x*x-2*x-1;g6=lambda x:-.5*x+6
k=Koord(-4,8,-4,10,25,zahlen=2);k.f(p6,GRUEN,name='p',bei=5.95,dx=17).f(g6,ROT,name='g',bei=-3.2,dy=-12);x=1;k.s((x,p6(x)),(x+3,p6(x)),(x+3,g6(x)),(x,g6(x)),zu=True,f='#8ed0ff66',c=BLAU,w=3).p(x,p6(x),'P_1',-14,18).p(x+3,p6(x),'Q_1',16,16).p(x+3,g6(x),'R_1',16,-8).p(x,g6(x),'S_1',-15,17)
b5c=k.bild('m2-5c','Parabel p, Gerade g und das Rechteck P1Q1R1S1 für x = 1')
xa,xb=(1.5-W(2.25+14)),(1.5+W(2.25+14))
K.append(dict(titel='Teil B: Parabel und Gerade',bild='bilder/pruefung/k-m2-5.svg',info='Dreiecke zwischen zwei Graphen, Länge und Fläche mit x',material=TR,
start='Zwischen einer Parabel und einer Geraden wandern Dreiecke hin und her. Diese Aufgabe kommt fast jedes Jahr und bringt viele Punkte. Der Ablauf ist immer gleich, und genau den lernst du hier.',schritte=[
dict(art='aufgaben',titel='Zuerst die Gleichung',min=7,info='<b>Angabe:</b> Die Parabel p hat die Gleichung y = −0,25x² + bx + c. Sie geht durch P(−2 | 1) und Q(4 | 4).',aufgaben=[
 ['Setz P(−2 | 1) ein. Welche Gleichung entsteht?',['*−2b + c = 2','2b + c = 2','−2b + c = 0','−2b + c = 1'],'1 = −0,25 · 4 − 2b + c, also 1 = −1 − 2b + c und −2b + c = 2',['(−2)² = 4 und −0,25 · 4 = −1','Bring die −1 auf die andere Seite.']],
 ['Setz Q(4 | 4) ein. Welche Gleichung entsteht?',['*4b + c = 8','4b + c = 0','16b + c = 8','4b + c = 4'],'4 = −0,25 · 16 + 4b + c, also 4 = −4 + 4b + c und 4b + c = 8',['4² = 16 und −0,25 · 16 = −4']],
 ['Löse das Gleichungssystem. Wie groß ist b?','§1','Zweite minus erste Gleichung: 6b = 6, also b = 1',['Zieh die erste Gleichung von der zweiten ab. Dann fällt c weg.']],
 ['Und wie groß ist c?','§4','4 · 1 + c = 8, also c = 4. Die Parabel hat die Gleichung y = −0,25x² + x + 4.',['Setz b = 1 in 4b + c = 8 ein.']]]),
dict(art='werkzeug',titel='Zieh das Dreieck über die Graphen',min=4,name='dreieckschar',info='A und C haben immer dieselbe x-Koordinate. B liegt 4 Einheiten weiter rechts. Wo ist die Strecke AC am längsten? Wo hört es auf?',daten=dict(p=[-.25,1,4],g=[.5,-3],x=[-4.3,6.3,-1],b=4,fenster=[-5,11,-6,6]),hilfe=['Beweg den Regler langsam nach rechts und schau auf die Länge.','Wenn A und C zusammenfallen, gibt es kein Dreieck mehr. Dort schneiden sich p und g.']),
dict(art='aufgaben',titel='Die Länge der Strecke',min=11,info=n_('<b>Angabe:</b> p: y = −0,25x² + x + 4 und g: y = 0,5x − 3. Punkte An auf p und Cn auf g haben dieselbe x-Koordinate x. Die Punkte Bn liegen 4 Einheiten rechts von der Strecke [AnCn].'),aufgaben=[
 [b5a+'Berechne die y-Koordinate von A<sub>1</sub> für x = −1.','§2,75','y = −0,25 · 1 − 1 + 4 = 2,75',['Setz x = −1 in die Gleichung von p ein.']],
 [b5a+'Berechne die y-Koordinate von C<sub>1</sub> für x = −1.','§-3,5','y = 0,5 · (−1) − 3 = −3,5',['Setz x = −1 in die Gleichung von g ein.']],
 [b5a+f'Wie lang ist die Strecke [A<sub>1</sub>C<sub>1</sub>]?','§6,25','2,75 − (−3,5) = 6,25',['Oberer y-Wert minus unterer y-Wert']],
 [b5b+n_(f'Stell die Länge {U("AnCn")} in Abhängigkeit von x auf und fasse zusammen.'),'§term:-0,25x²+0,5x+7','−0,25x² + x + 4 − (0,5x − 3) = −0,25x² + 0,5x + 7',['Oben minus unten, genau wie bei x = −1: Term von p minus Term von g','−0,25x² + x + 4 − (0,5x − 3). Achte auf die Klammer.']],
 [b5b+n_('Für welchen Wert von x ist die Strecke [AnCn] am längsten?'),'§1','−0,25(x² − 2x) + 7 = −0,25(x − 1)² + 7,25. Der größte Wert liegt bei x = 1.',['Bring den Term in die Scheitelform.','Klammere −0,25 aus: −0,25(x² − 2x) + 7']],
 [b5b+'Wie lang ist sie dann?','§7,25','−0,25 + 0,5 + 7 = 7,25',['Setz x = 1 in den Term ein.']]]),
dict(art='aufgaben',titel='Der Flächeninhalt',min=9,info=n_(f'Die Strecke {U("AnCn")} = (−0,25x² + 0,5x + 7) LE ist die Grundlinie. Die Höhe ist immer 4 LE.'),aufgaben=[
 [b5b+'Stell den Flächeninhalt A der Dreiecke in Abhängigkeit von x auf.','§term:-0,5x²+x+14','A(x) = ½ · (−0,25x² + 0,5x + 7) · 4 = 2 · (−0,25x² + 0,5x + 7) = −0,5x² + x + 14',['A = ½ · Grundlinie · Höhe','½ · 4 = 2. Multipliziere jedes Glied mit 2.']],
 [b5b+'Für welche Werte von x ist der Flächeninhalt 10 FE groß? Gib beide an.','§-2;4','−0,5x² + x + 14 = 10, also x² − 2x − 8 = 0 und x = 1 ± √9, damit x = 4 oder x = −2',['Setz −0,5x² + x + 14 = 10 und bring alles auf eine Seite.','Mal −2: x² − 2x − 8 = 0. Dann die Lösungsformel.']],
 [b5b+'Es gibt nur Dreiecke, solange A über C liegt. Bis zu welchem größten x-Wert geht das?',ca(xmax),f'−0,25x² + 0,5x + 7 = 0, also x² − 2x − 28 = 0 und x = 1 + √29 = {g2(xmax)}',['Am Rand ist die Strecke 0 lang.','x² − 2x − 28 = 0. Du brauchst die größere Lösung.']],
 [b5b+f'Für x = 1 ist das Dreieck gleichschenklig, B liegt auf halber Höhe. Wie groß ist der Winkel bei B?',ca(w1,'°'),f'Halbe Grundlinie: 7,25 : 2 = 3,625. tan = 3,625 : 4, also {g2(w1/2)}°. Verdoppelt: {g2(w1)}°',['Halbiere das Dreieck. Dann entsteht ein rechtwinkliges Dreieck mit den Katheten 3,625 und 4.','Berechne den halben Winkel mit tan und verdopple ihn.']]]),
dict(art='aufgaben',titel='Jetzt allein: Rechtecke',min=11,info=n_('<b>Angabe:</b> p: y = 0,5x² − 2x − 1 und g: y = −0,5x + 6. Punkte P')+'<sub>n</sub>(x | 0,5x² − 2x − 1) auf p und S<sub>n</sub>(x | −0,5x + 6) auf g sind mit Q<sub>n</sub> und R<sub>n</sub> Eckpunkte von Rechtecken, die 3 LE breit sind.',aufgaben=[
 [b5c+'Welchen y-Wert hat der Scheitel von p?','§-3','0,5(x² − 4x) − 1 = 0,5(x − 2)² − 3, also S(2 | −3)',['Bring p in die Scheitelform.']],
 [b5c+f'Stell die Länge {U("P<sub>n</sub>S<sub>n</sub>")} in Abhängigkeit von x auf.','§term:-0,5x²+1,5x+7','−0,5x + 6 − (0,5x² − 2x − 1) = −0,5x² + 1,5x + 7',['Hier liegt die Gerade oben: Term von g minus Term von p']],
 [b5c+'Stell den Flächeninhalt der Rechtecke in Abhängigkeit von x auf.','§term:-1,5x²+4,5x+21','3 · (−0,5x² + 1,5x + 7) = −1,5x² + 4,5x + 21',['Länge mal Breite, die Breite ist 3']],
 [b5c+'Für welchen Wert von x ist der Flächeninhalt am größten?','§1,5','−1,5(x² − 3x) + 21 = −1,5(x − 1,5)² + 24,375',['Scheitelform: Halbiere die Zahl vor dem x in der Klammer.']],
 [b5c+'Für welche Werte von x ist das Rechteck ein Quadrat? Gib beide auf zwei Stellen gerundet an.',f'§{(1.5-W(2.25+8)):.2f};{(1.5+W(2.25+8)):.2f}'.replace('.',','),f'Quadrat: Länge = 3. −0,5x² + 1,5x + 7 = 3, also x² − 3x − 8 = 0 und x = 1,5 ± √10,25. Damit x = {g2(1.5-W(10.25))} oder x = {g2(1.5+W(10.25))}',['Beim Quadrat ist die Länge genauso groß wie die Breite, also 3.','x² − 3x − 8 = 0']]]),
dict(art='aufgaben',titel='Ein Dreieck mit rechtem Winkel',zusatz='Für Schnelle',info=n_('Wieder die Dreiecke AnBnCn mit der Grundlinie −0,25x² + 0,5x + 7 und der Höhe 4. Bn liegt auf halber Höhe zwischen An und Cn.'),aufgaben=[
 [n_('Wie lang muss die Grundlinie [AnCn] sein, damit der Winkel bei Bn genau 90° groß ist?'),'§8','Dann ist das halbe Dreieck gleichschenklig-rechtwinklig: halbe Grundlinie = Höhe = 4, also 8.',['Halber Winkel: 45°. Wie lang ist dann die halbe Grundlinie?']],
 ['Gibt es in der Schar ein solches Dreieck?',['ja, eines','ja, zwei','*nein'],'Die Grundlinie ist höchstens 7,25 lang, gebraucht werden 8.',['Wie lang ist die Grundlinie höchstens?']]])]))
# ================= 6 Teil B: Trapez und Kreisbogen =================
A,Bq=(0,0),(11,0);D=(6*cos(65),6*sin(65));C=(D[0]+5,D[1]);h6=D[1];bd=W(36+121-132*cos(65));wB=asin(6*sin(65)/bd);F6=(11+5)/2*h6;sek=65/360*pi*36;bog=65/360*2*pi*6;bc=W((11-C[0])**2+h6**2)
def trap(name,mehr,alt):
    f=Figur(-.2,11.2,-.2,5.7,34,26)
    if mehr>1:f.bogen(A,6,0,65,c=ROT,w=2,fill='#ffb1a855',zu=True)
    f.winkel(A,0,65,1.15,'65°').s(A,Bq,C,D,zu=True)
    if mehr:f.s(D,Bq,c=BLAU,w=2.6,e=STRICH)
    if mehr>1:f.bogen(A,6,0,65,ROT).p(6,0,'E',4,20,ROT)
    f.t(5.5 if mehr<2 else 8.6,0,'11 cm',15,dy=23).mass(A,D,'6 cm',.8).mass(D,C,'5 cm',.4);f.p(*A,'A',-14,14).p(*Bq,'B',14,14).p(*C,'C',14,-6).p(*D,'D',-12,-8);return f.bild(name,alt)
b6a=trap('m2-6a',1,'Trapez ABCD mit AB = 11 cm, AD = 6 cm, CD = 5 cm und 65 Grad bei A, dazu die Diagonale BD')
b6b=trap('m2-6b',2,'Dasselbe Trapez mit einem Kreisbogen um A durch D, der AB in E schneidet')
a7,b7,c7=7,8,9;beta=acos((81+49-64)/126);F7=.5*9*7*sin(beta);r7=2*F7/8;s7=beta/360*pi*r7**2
Bv=(0,0);Ad=(9,0);Cv=(7*cos(beta),7*sin(beta));al=acos((81+64-49)/144);t=W(81-r7**2)/8;Fp=(Ad[0]+(Cv[0]-Ad[0])*t,Ad[1]+(Cv[1]-Ad[1])*t)
f=Figur(-.2,9.2,-.2,6.4,37,26);f.bogen(Bv,r7,0,beta,c=ROT,w=2,fill='#ffb1a855',zu=True).s(Bv,Ad,Cv,zu=True).bogen(Bv,r7,0,beta,ROT).s(Bv,Fp,c=ROT,w=2.4,e=STRICH);f.recht(Fp,al*0+math.degrees(math.atan2(Ad[1]-Fp[1],Ad[0]-Fp[0]))+90-0+0,.36) if False else None
wi=math.degrees(math.atan2(Bv[1]-Fp[1],Bv[0]-Fp[0]));f.recht(Fp,wi,.36);f.winkel(Bv,0,beta,.95,'β');f.mass(Bv,Ad,'9 cm',-.5).mass(Bv,Cv,'7 cm',.75).mass(Cv,Ad,'8 cm',.55);f.p(*Bv,'B',-14,14).p(*Ad,'A',14,14).p(*Cv,'C',0,-12).p(*Fp,'F',15,-6,ROT)
b6c=f.bild('m2-6c','Dreieck ABC mit AB = 9 cm, BC = 7 cm und AC = 8 cm. Ein Kreisbogen um B berührt die Seite AC in F.')
um=5+bc+5+bog
K.append(dict(titel='Teil B: Trapez und Kreis',bild='bilder/pruefung/k-m2-6.svg',info='Sinussatz, Kosinussatz, Kreissektor',material=TR,
start='Ein Viereck, ein Kreisbogen und viele kleine Teilaufgaben: Hier brauchst du Sinus, Kosinus und Tangens, den Sinussatz, den Kosinussatz und den Kreissektor.',schritte=[
dict(art='lies',titel='Welche Formel wann?',min=3,text=['<b>Rechtwinkliges Dreieck:</b> sin = Gegenkathete : Hypotenuse, cos = Ankathete : Hypotenuse, tan = Gegenkathete : Ankathete','<b>Kosinussatz:</b> Du kennst zwei Seiten und den Winkel dazwischen, oder alle drei Seiten. a² = b² + c² − 2bc · cos α','<b>Sinussatz:</b> Du kennst eine Seite und den Winkel gegenüber, dazu noch etwas. a : sin α = b : sin β','<b>Fläche:</b> A = ½ · b · c · sin α. <b>Kreissektor:</b> A = φ : 360° · r²π, Bogen b = φ : 360° · 2rπ']),
dict(art='ordnen',titel='Sinussatz oder Kosinussatz?',min=4,info='Was ist im Dreieck gegeben? Entscheide, womit du anfängst.',gruppen=['Kosinussatz','Sinussatz'],dinge=[['zwei Seiten und der Winkel dazwischen',0],['alle drei Seiten',0],['eine Seite und zwei Winkel',1],['zwei Seiten und der Winkel gegenüber der längeren',1]],hilfe=['Kennst du ein Paar aus Seite und gegenüberliegendem Winkel? Dann passt der Sinussatz.']),
dict(art='aufgaben',titel='Das Trapez ABCD',min=12,info=f'<b>Angabe:</b> Im Trapez ABCD mit [AB] ∥ [CD] gilt: {U("AB")} = 11 cm, {U("AD")} = 6 cm, {U("CD")} = 5 cm, Winkel BAD = 65°. Runde auf zwei Stellen nach dem Komma.',aufgaben=[
 [b6a+'Wie hoch ist das Trapez?',ca(h6,'cm'),f'h = 6 · sin 65° = {g2(h6)}',['Fäll von D das Lot auf [AB]. Dann hast du ein rechtwinkliges Dreieck mit der Hypotenuse 6 cm.']],
 [b6a+f'Wie lang ist die Diagonale [BD]?',ca(bd,'cm'),f'Kosinussatz: {U("BD")}² = 6² + 11² − 2 · 6 · 11 · cos 65°, also {U("BD")} = √{g2(bd*bd)} = {g2(bd)}',['Im Dreieck ABD kennst du zwei Seiten und den Winkel dazwischen.',f'{U("BD")}² = 6² + 11² − 2 · 6 · 11 · cos 65°. Wurzel nicht vergessen.']],
 [b6a+'Wie groß ist der Winkel ABD?',ca(wB,'°'),f'Sinussatz: sin β : 6 = sin 65° : {g2(bd)}, also sin β = {de(6*sin(65)/bd,4)} und β = {g2(wB)}°',['Jetzt kennst du ein Paar: 65° liegt [BD] gegenüber.','sin β = 6 · sin 65° : '+g2(bd)]],
 [b6a+'Wie groß ist der Flächeninhalt des Trapezes?',ca(F6,'cm²'),f'A = ½ · (11 + 5) · {g2(h6)} = {g2(F6)}',['A = ½ · (a + c) · h']]]),
dict(art='aufgaben',titel='Der Kreisbogen kommt dazu',min=12,info='<b>Angabe:</b> Der Kreis um A mit dem Radius 6 cm geht durch D und schneidet [AB] in E.',aufgaben=[
 [b6b+'Wie lang ist der Bogen von E nach D?',ca(bog,'cm'),f'b = 65 : 360 · 2 · 6 · π = {g2(bog)}',['b = φ : 360° · 2rπ mit φ = 65° und r = 6 cm']],
 [b6b+'Wie groß ist der Flächeninhalt des Kreissektors AED?',ca(sek,'cm²'),f'A = 65 : 360 · 6² · π = {g2(sek)}',['A = φ : 360° · r²π']],
 [b6b+'Wie viel Prozent der Trapezfläche liegen außerhalb des Sektors?',ca(100*(F6-sek)/F6,'%'),f'({g2(F6)} − {g2(sek)}) : {g2(F6)} = {de((F6-sek)/F6,4)} = {g2(100*(F6-sek)/F6)} %',['Zieh zuerst die Sektorfläche von der Trapezfläche ab.','Teile den Rest durch die ganze Trapezfläche.']],
 [b6b+'Wie lang ist die Seite [BC]?',ca(bc,'cm'),f'Waagrecht: 11 − 5 − 6 · cos 65° = {g2(11-C[0])}. Senkrecht: {g2(h6)}. Pythagoras: {U("BC")} = {g2(bc)}',['Fäll von C das Lot auf [AB]. Wie lang ist das Stück bis B?','11 − 5 − 6 · cos 65°. Dann Pythagoras mit der Höhe.']],
 [b6b+'Wie lang ist der Umfang der Figur, die von [EB], [BC], [CD] und dem Bogen begrenzt wird?',ca(um,'cm'),f'5 + {g2(bc)} + 5 + {g2(bog)} = {g2(um)}',[f'{U("EB")} = 11 cm − 6 cm. Zähl alle vier Stücke zusammen.']]]),
dict(art='aufgaben',titel='Jetzt allein: Dreieck mit Kreis',min=12,info=f'<b>Angabe:</b> Im Dreieck ABC gilt: {U("AB")} = 9 cm, {U("BC")} = 7 cm, {U("AC")} = 8 cm. Der Kreis um B berührt die Seite [AC] im Punkt F.',aufgaben=[
 [b6c+'Wie groß ist der Winkel β?',ca(beta,'°'),f'cos β = (9² + 7² − 8²) : (2 · 9 · 7) = {de(66/126,4)}, also β = {g2(beta)}°',['Alle drei Seiten sind bekannt: Kosinussatz nach cos β umstellen.','8² = 9² + 7² − 2 · 9 · 7 · cos β']],
 [b6c+'Wie groß ist der Flächeninhalt des Dreiecks?',ca(F7,'cm²'),f'A = ½ · 9 · 7 · sin {g2(beta)}° = {g2(F7)}',['A = ½ · a · c · sin β']],
 [b6c+'Wie groß ist der Radius des Kreises?',ca(r7,'cm'),f'[BF] ist die Höhe auf [AC]: {g2(F7)} = ½ · 8 · r, also r = {g2(r7)}',['Der Radius zum Berührpunkt steht senkrecht auf [AC]. Er ist also eine Höhe im Dreieck.','Stell A = ½ · 8 · r nach r um.']],
 [b6c+'Wie viel Fläche des Dreiecks liegt außerhalb des Kreissektors?',ca(F7-s7,'cm²'),f'Sektor: {g2(beta)} : 360 · {g2(r7)}² · π = {g2(s7)}. Rest: {g2(F7)} − {g2(s7)} = {g2(F7-s7)}',['Berechne zuerst den Sektor mit dem Winkel β und dem Radius r.']]]),
dict(art='aufgaben',titel='Weiter gedacht',zusatz='Für Schnelle',info='Noch einmal das Trapez mit 11 cm, 6 cm, 5 cm und 65°.',aufgaben=[
 [b6a+'Wie groß ist der Winkel BDC?',ca(wB,'°'),'[AB] und [CD] sind parallel. Der Winkel BDC ist Wechselwinkel zu ABD, also auch '+g2(wB)+'° groß.',['Schau auf die Parallelen [AB] und [CD] und die Diagonale [BD].']],
 [b6a+'Welchen Flächeninhalt hat das Dreieck BCD?',ca(.5*5*h6,'cm²'),f'½ · 5 · {g2(h6)} = {g2(.5*5*h6)}',['Grundlinie [CD], Höhe wie im Trapez']]])]))
# ================= 7 Teil B: Pyramide =================
def mitP(x,fuss=True,nr=''):
    def z(f,A,Bq,C,D,M,S):
        l=math.hypot(C[0]-S[0],C[1]-S[1]);t=x/10;P_=(C[0]+(S[0]-C[0])*t,C[1]+(S[1]-C[1])*t);f.s(P_,M,c=BLAU,w=3)
        f.p(*P_,'P'+nr,17,-3,BLAU)
    return z
pf=lambda n,extra=None,alt='':pyr(n,ACx=10,BDx=8,hx=8,fuss=.4,extra=extra,alt=alt)
b7a=pf('m2-7a',alt='Schrägbild der Pyramide ABCDS, die Grundfläche ist ein Drachenviereck')
b7b=pf('m2-7b',mitP(5,nr='_n'),'Schrägbild der Pyramide mit einem Punkt Pn auf der Kante CS')
K.append(dict(titel='Teil B: Pyramide',bild='bilder/pruefung/k-m2-7.svg',info='Schrägbild, Winkel im Raum, Volumen mit x',material=TR,
start='Bei der Pyramide geht es immer um rechtwinklige Dreiecke, die im Raum versteckt sind. Wenn du sie findest, ist der Rest wie in der Ebene.',schritte=[
dict(art='aufgaben',titel='Die Pyramide verstehen',min=9,info=f'<b>Angabe:</b> Die Grundfläche der Pyramide ABCDS ist das Drachenviereck ABCD mit der Symmetrieachse AC. {U("AC")} = 10 cm, {U("BD")} = 8 cm, {U("AM")} = 4 cm. Die Spitze S liegt senkrecht über M, {U("MS")} = 8 cm.',aufgaben=[
 [b7a+'Im Schrägbild liegt [AC] auf der Schrägbildachse, q = 0,5 und ω = 45°. Wie lang zeichnest du [BD]?','§4|cm','[BD] verläuft nach hinten: 8 cm · 0,5 = 4 cm',['Alles, was nach hinten geht, wird mit q = 0,5 verkürzt.']],
 [b7a+'Wie lang ist [MC]?','§6|cm','10 cm − 4 cm = 6 cm',[]],
 [b7a+'Welches Dreieck ist rechtwinklig, weil [MS] die Höhe ist?',['*Dreieck MCS mit dem rechten Winkel bei M','Dreieck ACS mit dem rechten Winkel bei S','Dreieck BCS mit dem rechten Winkel bei C'],'[MS] steht senkrecht auf der Grundfläche, also auch auf [MC].',['Wo steht die Höhe auf?']],
 [b7a+'Wie groß ist der Flächeninhalt der Grundfläche?','§40|cm²','A = ½ · 10 · 8 = 40',['Drachenviereck: ½ · e · f']]]),
dict(art='aufgaben',titel='Längen, Winkel, Volumen',min=9,info=f'<b>Weiter:</b> {U("MC")} = 6 cm, {U("MS")} = 8 cm, Grundfläche 40 cm². Runde auf zwei Stellen nach dem Komma.',aufgaben=[
 [b7a+'Wie lang ist die Kante [CS]?','§10|cm','√(6² + 8²) = √100 = 10',['Satz des Pythagoras im Dreieck MCS']],
 [b7a+'Wie groß ist der Winkel SCM?',ca(atan(8/6),'°'),f'tan = 8 : 6, also {g2(atan(8/6))}°',['Der Winkel liegt bei C. Gegenkathete ist [MS], Ankathete ist [MC].']],
 [b7a+'Wie groß ist das Volumen der Pyramide?',ca(40*8/3,'cm³'),f'V = ⅓ · 40 · 8 = {g2(320/3)}',['V = ⅓ · G · h']],
 [b7a+'Wie lang ist die Kante [BS]?',ca(W(16+64),'cm'),f'{U("BM")} = 4 cm, also √(4² + 8²) = √80 = {g2(W(80))}',['Im Dreieck BMS ist bei M ein rechter Winkel. [BM] ist halb so lang wie [BD].']]]),
dict(art='werkzeug',titel='P wandert auf der Kante',min=4,name='pyramide',info='Der Punkt P läuft auf der Kante [CS]. x ist die Länge der Strecke [CP]. Wann ist [MP] am kürzesten? Was passiert mit dem Volumen der Pyramide BCDP?',daten=dict(ac=10,bd=8,am=4,h=8,x=[0,10,5]),hilfe=['Beobachte die Länge [MP], während du den Regler von links nach rechts ziehst.','Am kürzesten ist der Weg, wenn [MP] senkrecht auf [CS] steht.']),
dict(art='aufgaben',titel='Rechnen mit x',min=13,info=f'<b>Angabe:</b> Punkte P<sub>n</sub> liegen auf der Kante [CS] mit {U("CP<sub>n</sub>")} = x cm. Es gilt {U("CS")} = 10 cm, {U("MC")} = 6 cm und {U("MS")} = 8 cm.',aufgaben=[
 [b7b+'Wie hoch liegt P<sub>n</sub> über der Grundfläche? Stell einen Term mit x auf.','§term:0,8x','sin C = 8 : 10 = 0,8. Also h = x · 0,8 = 0,8x',['Der Winkel bei C ist immer derselbe. Wie groß ist sein Sinus?','sin C = [MS] : [CS] = 8 : 10. Und h = x · sin C.']],
 [b7b+'Das Dreieck BCD ist die Grundfläche der Pyramiden BCDP<sub>n</sub>. Wie groß ist sein Flächeninhalt?','§24|cm²','½ · 8 · 6 = 24',['Grundlinie [BD], Höhe [MC]']],
 [b7b+'Stell das Volumen der Pyramiden BCDP<sub>n</sub> in Abhängigkeit von x auf.','§term:6,4x','V(x) = ⅓ · 24 · 0,8x = 6,4x',['V = ⅓ · G · h mit G = 24 und h = 0,8x']],
 [b7b+'Für welches x ist das Volumen 32 cm³ groß?','§5','6,4x = 32, also x = 5',['Setz den Term gleich 32.']],
 [b7b+'Wie lang ist [MP] für x = 5?','§5|cm','Kosinussatz mit cos C = 6 : 10 = 0,6: √(6² + 5² − 2 · 6 · 5 · 0,6) = √25 = 5',['Im Dreieck MCP kennst du 6 cm, 5 cm und den Winkel dazwischen.','cos C = 6 : 10 = 0,6']],
 [b7b+'Für welches x ist [MP<sub>n</sub>] am kürzesten?','§3,6','Dann steht [MP] senkrecht auf [CS]. Im rechtwinkligen Dreieck MCP gilt x = 6 · cos C = 6 · 0,6 = 3,6',['Der kürzeste Weg zu einer Strecke steht senkrecht darauf.','x = 6 · cos C']]]),
dict(art='aufgaben',titel='Jetzt allein',min=8,info='<b>Angabe:</b> Eine Pyramide hat als Grundfläche ein Quadrat mit 9 cm Seitenlänge. Die Spitze S liegt 11 cm senkrecht über dem Mittelpunkt M des Quadrats.',aufgaben=[
 ['Wie lang ist die Diagonale des Quadrats?',ca(9*W(2),'cm'),f'√(9² + 9²) = {g2(9*W(2))}',['Pythagoras in einer Hälfte des Quadrats']],
 ['Wie lang ist eine Seitenkante, zum Beispiel [AS]?',ca(W(121+40.5),'cm'),f'{U("AM")} ist die halbe Diagonale: {g2(4.5*W(2))}. Also √({g2(4.5*W(2))}² + 11²) = {g2(W(161.5))}',['Du brauchst die halbe Diagonale und die Höhe.']],
 ['Welchen Winkel schließt eine Seitenkante mit der Grundfläche ein?',ca(atan(11/(4.5*W(2))),'°'),f'tan = 11 : {g2(4.5*W(2))}, also {g2(atan(11/(4.5*W(2))))}°',['Der Winkel liegt bei A im Dreieck AMS.']],
 ['Wie groß ist das Volumen?','§297|cm³','V = ⅓ · 81 · 11 = 297',['V = ⅓ · G · h']]]),
dict(art='aufgaben',titel='Pyramide durchgeschnitten',zusatz='Für Schnelle',info='<b>Angabe:</b> In die große Pyramide (Grundfläche 40 cm², Höhe 8 cm) wird eine Ebene parallel zur Grundfläche gelegt. Der Schnitt liegt y cm über der Grundfläche.',aufgaben=[
 ['Auf welche Fläche ist die Grundfläche bei y = 4 geschrumpft?','§10|cm²','Auf halber Höhe sind alle Längen halb so groß, die Fläche also ein Viertel: 40 : 4 = 10',['Auf halber Höhe sind alle Längen halb so groß. Und die Fläche?']],
 ['Wie viel Prozent vom Volumen der großen Pyramide hat die kleine Pyramide über dem Schnitt?','§12,5|%','Längenfaktor 0,5, Volumenfaktor 0,5³ = 0,125 = 12,5 %',['Das Volumen wächst mit k³.']]])]))

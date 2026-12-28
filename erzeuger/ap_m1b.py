# ================= 3 Figuren zwischen zwei Graphen =================
p_=lambda x:.25*x*x-x+5;g_=lambda x:.5*x-1
k=Koord(-2,9,-3,8,u=31);k.f(p_,name='p',bei=-1.1,dx=20,dy=-2,b=6.6).f(g_,ROT,name='g',bei=8.2,dy=-16)
for x,m in((1,1),):k.s((x,g_(x)),(x+3,g_(x)+2),(x,p_(x)),zu=True,f='#ffe9a8aa',c=ORANGE,w=3).p(x,g_(x),'A_1',-4,20).p(x+3,g_(x)+2,'B_1',18,14).p(x,p_(x),'C_1',4,-12)
b3a=k.bild('m1-3a','Nach oben geöffnete Parabel p, darunter die steigende Gerade g. Das Dreieck A1 B1 C1 hat eine senkrechte Seite von g nach p, die Ecke B1 liegt rechts davon.')
f_=lambda x:log(2,x+4)-2;h_=lambda x:2**(x-2)+3
k=Koord(-4,7,-4,8,u=30);k.f(f_,ROT,a=-3.93,name='f',bei=6.4,dy=20).f(h_,name='h',bei=-3,dy=-12);x=4
k.s((4,f_(4)),(6,4),(4,h_(4)),(2,4),zu=True,f='#cfe8f8aa',c=LILA,w=3).p(4,1,'A_1',14,18).p(6,4,'B_1',14,18).p(4,7,'C_1',-18,-4).p(2,4,'D_1',-18,14);gl(f_(4),1);gl(h_(4),7)
b3b=k.bild('m1-3b','Oben der Graph h, unten der Graph f. Dazwischen liegt die Raute A1 B1 C1 D1. Die Ecke A1 liegt auf f, C1 liegt senkrecht darüber auf h.')
r_=lambda x:6/(x+1)+1;t_=lambda x:-.5*x-2
k=Koord(-2,8,-7,8,u=27);k.f(r_,a=-.17,name='r',bei=6.6,dy=-14).f(t_,ROT,name='t',bei=-1.2,dy=-13).s((-1,-7),(-1,8),c=BLAU,w=2,e=STRICH).s((-2,1),(8,1),c=BLAU,w=2,e=STRICH).s((2,r_(2)),(2,t_(2)),c=ORANGE,w=4).p(2,3,'P_1',14,-8).p(2,-3,'Q_1',16,18)
b3c=k.bild('m1-3c','Oben der Graph r, eine Hyperbel mit zwei gestrichelten Asymptoten. Unten die fallende Gerade t. Die Strecke P1 Q1 verläuft senkrecht dazwischen.')
w3=2*atan(2/1.625);gl(p_(3)-g_(3),3.75);gl(r_(2)-t_(2),6);gl(r_(3)-t_(3),6)
PZ=f'A{N}'
K.append(dict(titel='Figuren zwischen Graphen',bild='bilder/pruefung/k-m1-3.svg',info='Längen, Flächen und Extremwerte in Abhängigkeit von x',material=TR,
start='Auf zwei Graphen wandern Punkte. Dazwischen entstehen Dreiecke und Rauten, die sich mit x verändern. Du findest die kleinste Fläche und besondere Figuren.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,text=['<b>Zwei Punkte übereinander:</b> Der Abstand ist der obere y-Wert minus der untere y-Wert. Setz um den unteren Term eine Klammer.','<b>Dreieck mit senkrechter Seite:</b> A = ½ · senkrechte Seite · waagrechter Abstand der dritten Ecke','<b>Raute und Drachenviereck:</b> A = ½ · e · f mit den Diagonalen e und f','<b>Kleinster oder größter Wert:</b> Den quadratischen Term in die Scheitelform bringen. Zum Beispiel ist 0,5(x − 2)² + 7 am kleinsten für x = 2, der kleinste Wert ist 7.']),
dict(art='aufgaben',titel='Dreiecke zwischen Parabel und Gerade',min=13,info=f'<b>Angabe:</b> A{N} liegt auf g: y = 0,5x − 1. C{N} liegt senkrecht darüber auf p: y = 0,25x² − x + 5. Außerdem gilt immer {Vp(f"A{N}B{N}")} = {Vk(3,2)}.',aufgaben=[
 [b3a+f'Für x = 0: Wie lang ist die Strecke [A{N}C{N}]?','§6|LE','A(0 | −1) und C(0 | 5), also 5 − (−1) = 6',['Setz x = 0 in beide Gleichungen ein.']],
 [b3a+f'Wie lang ist [A{N}C{N}] in Abhängigkeit von x? Fasse zusammen.','§term:0,25x²-1,5x+6','0,25x² − x + 5 − (0,5x − 1) = 0,25x² − 1,5x + 6',['Oben minus unten: 0,25x² − x + 5 − (0,5x − 1)','Beim Auflösen der Klammer wird aus −(… − 1) ein + 1.']],
 [b3a+'Für x = 2: Welche Koordinaten hat die Ecke B?','§(5|2)','A(2 | 0) und B = (2 + 3 | 0 + 2) = (5 | 2)',['Zuerst A ausrechnen, dann den Vektor addieren.']],
 [b3a+'Wie groß ist die Fläche der Dreiecke in Abhängigkeit von x?','§term:0,375x²-2,25x+9','½ · (0,25x² − 1,5x + 6) · 3 = 0,375x² − 2,25x + 9',[f'Die senkrechte Seite ist die Grundseite. B{N} liegt immer 3 weiter rechts.','½ · 3 = 1,5. Multipliziere jeden Teil damit.']],
 [b3a+'Für welches x ist die Fläche am kleinsten?','§3','0,25x² − 1,5x + 6 = 0,25(x − 3)² + 3,75, also x = 3',['Klammere 0,25 aus: 0,25(x² − 6x) + 6','Ergänze in der Klammer 9.']],
 [b3a+'Wie groß ist die kleinste Fläche?',ca(5.625,'FE').replace('5,62','5,63'),'½ · 3,75 · 3 = 5,625, gerundet 5,63',['Die kleinste senkrechte Seite ist 3,75 lang.']],
 [b3a+f'Für welche x sind die Dreiecke gleichschenklig mit der Basis [A{N}C{N}]? Es gibt zwei Lösungen.','§2;4',f'B{N} muss auf halber Höhe liegen: 2 = ½ · (0,25x² − 1,5x + 6), also 0,25(x − 3)² + 3,75 = 4. Damit (x − 3)² = 1 und x = 2 oder x = 4.',[f'B{N} liegt immer 2 höher als A{N}. Bei einem gleichschenkligen Dreieck ist das genau die Hälfte der Basis.','Die Basis muss 4 lang sein.']]]),
dict(art='aufgaben',titel='Rauten zwischen Logarithmus und Exponentialkurve',min=10,info=f'<b>Angabe:</b> A{N} liegt auf f: y = log₂ (x + 4) − 2, C{N} senkrecht darüber auf h: y = 2<sup>x − 2</sup> + 3. In den Rauten A{N}B{N}C{N}D{N} ist {U(f"B{N}D{N}")} = 4 LE.',aufgaben=[
 [b3b+'Für x = 4: Wie lang ist die senkrechte Diagonale?','§6|LE','C(4 | 7) und A(4 | 1), also 7 − 1 = 6',['h: 2² + 3 und f: log₂ 8 − 2']],
 [b3b+'Wie groß ist die Fläche dieser Raute?','§12|FE','½ · 6 · 4 = 12',['A = ½ · e · f']],
 [b3b+'Welche Koordinaten hat die rechte Ecke B₁?','§(6|4)','Der Mittelpunkt ist (4 | 4). Von dort geht es 2 nach rechts: (6 | 4)',['Die Diagonalen halbieren sich. Wo ist die Mitte zwischen A₁ und C₁?']],
 [b3b+f'Wie lang ist [A{N}C{N}] in Abhängigkeit von x?',['*2^(x − 2) − log₂ (x + 4) + 5','2^(x − 2) − log₂ (x + 4) + 1','2^(x − 2) + log₂ (x + 4) + 1','log₂ (x + 4) − 2^(x − 2) − 5'],'2<sup>x − 2</sup> + 3 − (log₂ (x + 4) − 2) = 2<sup>x − 2</sup> − log₂ (x + 4) + 5',['Oben minus unten. Achte auf das Minus vor der Klammer.']],
 [b3b+'Für x = 0: Wie groß ist der Winkel bei A?',ca(w3,'°'),f'A(0 | 0) und C(0 | 3,25). Die halben Diagonalen sind 1,625 und 2 lang: tan (½α) = 2 : 1,625, also α = {g2(w3)}°',['Die Diagonale halbiert den Winkel und steht senkrecht auf der anderen.','tan (½α) = halbe waagrechte Diagonale : halbe senkrechte Diagonale']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=12,info=f'<b>Angabe:</b> P{N} liegt auf r: y = {B(6,"x + 1")} + 1 (für x > −1). Q{N} liegt senkrecht darunter auf t: y = −0,5x − 2.',aufgaben=[
 [b3c+'Welche Asymptoten hat der Graph zu r?',['*x = −1 und y = 1','x = 1 und y = −1','x = 1 und y = 1','x = −1 und y = 6'],'Der Nenner wird bei x = −1 null. Für große x bleibt y = 1.',['Für welches x wird der Nenner 0?']],
 [b3c+f'Für x = 2: Wie lang ist [P{N}Q{N}]?','§6|LE','P(2 | 3) und Q(2 | −3), also 6',['Setz x = 2 in beide Gleichungen ein.']],
 [b3c+'Für x = 5: Wie lang ist die Strecke dann?','§6,5|LE','P(5 | 2) und Q(5 | −4,5), also 6,5',['6 : 6 + 1 und −2,5 − 2']],
 [b3c+f'Wie lang ist [P{N}Q{N}] in Abhängigkeit von x?',['*6 : (x + 1) + 0,5x + 3','6 : (x + 1) − 0,5x − 1','6 : (x + 1) + 0,5x − 1','6 : (x + 1) − 0,5x + 3'],'6 : (x + 1) + 1 − (−0,5x − 2) = 6 : (x + 1) + 0,5x + 3',['Oben minus unten, mit Klammer um den unteren Term']],
 [b3c+f'Für zwei Werte von x ist [P{N}Q{N}] genau 6 LE lang. Welche?','§2;3','6 : (x + 1) + 0,5x + 3 = 6. Mit (x + 1) malnehmen: 6 + 0,5x(x + 1) = 3(x + 1), also x² − 5x + 6 = 0 und x = 2 oder x = 3.',['Bring die 3 auf die andere Seite und multipliziere mit (x + 1).','x² − 5x + 6 = 0']],
 [b3c+f'R{N} liegt immer 4 LE rechts von der Strecke [P{N}Q{N}]. Wie groß ist die Fläche des Dreiecks P{N}Q{N}R{N} für x = 5?','§13|FE','½ · 6,5 · 4 = 13',['Die Strecke ist die Grundseite, 4 ist die Höhe.']]]),
dict(art='aufgaben',titel='Fläche mit Vektoren',zusatz='Für Schnelle',info=f'<b>Angabe:</b> A(1 | 0) ist fest. B{N}(x + 2 | 1) und C{N}(x | 0,5x² + 1) wandern.',aufgaben=[
 [f'Welche Koordinaten hat der Vektor {Vp(f"AB{N}")}?',['*(x + 1 | 1)','(x + 3 | 1)','(x + 1 | −1)','(x − 1 | 1)'],'x + 2 − 1 = x + 1 und 1 − 0 = 1',['Spitze minus Fuß']],
 [f'Wie groß ist die Fläche der Dreiecke AB{N}C{N}? Fasse so weit wie möglich zusammen.','§term:0,25x³+0,25x²+1',f'½ · ((x + 1)(0,5x² + 1) − (x − 1) · 1) = ½ · (0,5x³ + 0,5x² + x + 1 − x + 1) = 0,25x³ + 0,25x² + 1',[f'{Vp(f"AC{N}")} = (x − 1 | 0,5x² + 1)','A = ½ · (a · d − c · b)']],
 ['Wie groß ist die Fläche für x = 2?','§4|FE','0,25 · 8 + 0,25 · 4 + 1 = 4',['Setz x = 2 ein.']]])]))
# ================= 4 Skalarprodukt =================
k=Koord(-4,6,-1,6,u=33);k.s((0,0),(4,2),c=BLAU,w=4.5).s((0,0),(-1,3),c=ROT,w=4.5);
def spitze(k,x,y,x0,y0,c):
    w=math.atan2(k.Y(y)-k.Y(y0),k.X(x)-k.X(x0));X,Y=k.X(x),k.Y(y);k.v+=P(f'M{X-15*math.cos(w-.4):.1f} {Y-15*math.sin(w-.4):.1f}L{X} {Y} {X-15*math.cos(w+.4):.1f} {Y-15*math.sin(w+.4):.1f}','none',4,c)
def bogen(k,x,y,r,a,b,name='',c=ORANGE):
    q=lambda g,R:(k.X(x)+R*math.cos(rad(g)),k.Y(y)-R*math.sin(rad(g)));R=r*k.u;x1,y1=q(a,R);x2,y2=q(b,R);k.v+=P(f'M{x1:.1f} {y1:.1f}A{R:.1f} {R:.1f} 0 0 0 {x2:.1f} {y2:.1f}','none',3,c);X,Y=q((a+b)/2,R*.62);k.v+=text(X,Y+5,name,16) if name else ''
spitze(k,4,2,0,0,BLAU);spitze(k,-1,3,0,0,ROT);bogen(k,0,0,1.5,atan(.5),180-atan(3),'φ');k.t(2.6,.8,'a',20,BLAU).t(-1.1,1.6,'b',20,ROT)
k.bild('m1-4a')
k=Koord(-2,8,-3,7,u=32);g4=lambda x:.5*x-1;k.f(g4,ROT,name='g',bei=7.3,dy=-14).p(1,6,'A(1 | 6)',38,-4)
for x in(1,6):k.s((1,6),(x,g4(x)),c='#8b969b',w=2.2).p(x,g4(x),'',0,0,r=4)
k.s((1,6),(3.6,.8),c=BLAU,w=4).p(3.6,.8,'P_0',6,24);k.t(6.1,3.2,'P_n',16)
b4b=k.bild('m1-4b','Punkt A(1 | 6) und die Gerade g mit y = 0,5x − 1. Von A gehen drei Strecken zu Punkten auf g, die kürzeste ist blau.')
g5=lambda x:-.5*x+7
k=Koord(-4,9,-1,9,u=30);k.f(g5,ROT,name='g',bei=8.2,dy=-14).s((-3,1),(7,1),(2,6),zu=True,f='#eaf6e4aa').s((-3,1),(6,4),(7,1),c='#8b969b',w=2.4).p(-3,1,'A',-10,20).p(7,1,'B',10,20).p(2,6,'C_1',0,-12).p(6,4,'C_2',18,-6)
b4c=k.bild('m1-4c','Punkte A(−3 | 1) und B(7 | 1) und die fallende Gerade g mit y = −0,5x + 7. Auf g liegen die Punkte C1 und C2.')
k=Koord(-3,8,-5,10,u=26);g6=lambda x:-.5*x-1;k.f(g6,ROT,name='g',bei=7.2,dy=-13).s((-1,2),(4,-3),(5,4),(0,9),zu=True,f='#fff0c8aa').s((-1,2),(5,4),c=BLAU,w=2.4).s((4,-3),(0,9),c=BLAU,w=2.4).p(-1,2,'A',-14,4).p(4,-3,'B_n',18,16).p(5,4,'C',14,4).p(0,9,'D_n',20,-2).p(2,3,'M',14,18)
b4d=k.bild('m1-4d','Parallelogramm mit den festen Ecken A(−1 | 2) und C(5 | 4). Die Ecke B n liegt auf der Geraden g mit y = −0,5x − 1. M ist der Schnittpunkt der Diagonalen.')
ab4=W(2.6**2+5.2**2);w4=acos(2/W(200));gl(2*(3.6-1)+(.5*3.6-7),0);gl(1.25*4-20+15,0);gl(1.25*36-60+15,0)
K.append(dict(titel='Skalarprodukt',bild='bilder/pruefung/k-m1-4.svg',info='Winkel, kürzester Abstand, besondere Vierecke',material=TR,
start='Mit dem Skalarprodukt findest du rechte Winkel, ohne zu messen. Damit bestimmst du den kürzesten Abstand, rechtwinklige Dreiecke und Rauten.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,neben=True,bild='bilder/pruefung/m1-4a.svg',alt='Zwei Vektoren a = (4 | 2) und b = (−1 | 3) beginnen im Ursprung und schließen den Winkel φ ein.',text=[f'<b>Skalarprodukt:</b> {Vk("a","b")} ∘ {Vk("c","d")} = a · c + b · d',f'<b>Länge:</b> Der Vektor {Vk("a","b")} ist √(a² + b²) lang.','<b>Winkel:</b> cos φ = Skalarprodukt : (Länge · Länge)','<b>Rechter Winkel:</b> Das Skalarprodukt ist genau dann 0, wenn die Vektoren senkrecht aufeinander stehen.']),
dict(art='aufgaben',titel='Rechnen mit Vektoren',min=8,info='Achte auf die Vorzeichen: x mal x plus y mal y.',aufgaben=[
 [f'Berechne {Vk(3,4)} ∘ {Vk("−4",3)}.','§0','3 · (−4) + 4 · 3 = 0. Die Vektoren stehen senkrecht aufeinander.',['3 · (−4) + 4 · 3']],
 [f'Wie lang ist der Vektor {Vk(3,4)}?','§5|LE','√(3² + 4²) = √25 = 5',['Satz des Pythagoras']],
 [f'Welchen Winkel schließen {Vk(2,1)} und {Vk(1,3)} ein?','§45|°','cos φ = 5 : (√5 · √10) = 0,7071…, also φ = 45°',['Skalarprodukt: 2 · 1 + 1 · 3 = 5','Längen: √5 und √10']],
 [f'Welchen Winkel schließen {Vk(4,2)} und {Vk("−1",3)} ein?',ca(w4,'°'),f'cos φ = 2 : (√20 · √10) = {de(2/W(200),4)}, also φ = {g2(w4)}°',['Skalarprodukt: 4 · (−1) + 2 · 3 = 2','Längen: √20 und √10']],
 [f'Für welche Zahl k steht {Vk("k",2)} senkrecht auf {Vk(3,"−6")}?','§4','3k − 12 = 0, also k = 4',['Das Skalarprodukt muss 0 sein: k · 3 + 2 · (−6) = 0']]]),
dict(art='aufgaben',titel='Der kürzeste Abstand',min=9,info=f'<b>Angabe:</b> A(1 | 6) ist fest, P{N}(x | 0,5x − 1) wandert auf der Geraden g. Gesucht ist der Punkt P₀, der am nächsten bei A liegt.',aufgaben=[
 [b4b+f'Welche Koordinaten hat der Vektor {Vp(f"AP{N}")}?',['*(x − 1 | 0,5x − 7)','(x + 1 | 0,5x + 5)','(1 − x | 7 − 0,5x)','(x − 1 | 0,5x + 5)'],'x − 1 und 0,5x − 1 − 6 = 0,5x − 7',[f'Spitze minus Fuß: P{N} minus A']],
 [b4b+'Welcher Vektor zeigt in die Richtung von g?',['*(2 | 1)','(1 | 2)','(−1 | 2)','(0,5 | −1)'],'g hat die Steigung 0,5: 2 nach rechts und 1 nach oben',['Steigung 0,5 heißt: 1 nach rechts, 0,5 nach oben.']],
 [b4b+f'Berechne das Skalarprodukt von {Vp(f"AP{N}")} und {Vk(2,1)}. Fasse zusammen.','§term:2,5x-9','2(x − 1) + (0,5x − 7) = 2,5x − 9',['(x − 1) · 2 + (0,5x − 7) · 1']],
 [b4b+f'Für welches x steht [AP{N}] senkrecht auf g?','§3,6','2,5x − 9 = 0, also x = 3,6',['Setz das Skalarprodukt gleich 0.']],
 [b4b+'Wie weit ist A von der Geraden g entfernt?',ca(ab4,'LE'),f'P₀(3,6 | 0,8) und AP₀ = (2,6 | −5,2). Die Länge ist √(2,6² + 5,2²) = {g2(ab4)}',['Berechne zuerst P₀ und dann die Länge des Vektors von A nach P₀.']]]),
dict(art='aufgaben',titel='Rechtwinklige Dreiecke',min=10,info=f'<b>Angabe:</b> A(−3 | 1) und B(7 | 1) sind fest, C{N}(x | −0,5x + 7) wandert auf g.',aufgaben=[
 [b4c+f'Welche Koordinaten hat der Vektor {Vp(f"C{N}B")}?',['*(7 − x | 0,5x − 6)','(x − 7 | −0,5x + 6)','(7 − x | −0,5x + 6)','(7 + x | 0,5x + 8)'],'7 − x und 1 − (−0,5x + 7) = 0,5x − 6',[f'B minus C{N}, mit Klammer um den y-Wert von C{N}']],
 [b4c+f'{Vp(f"C{N}A")} ist (−3 − x | 0,5x − 6). Berechne das Skalarprodukt mit {Vp(f"C{N}B")} und fasse zusammen.','§term:1,25x²-10x+15','(−3 − x)(7 − x) + (0,5x − 6)² = x² − 4x − 21 + 0,25x² − 6x + 36 = 1,25x² − 10x + 15',['(−3 − x)(7 − x) = x² − 4x − 21','(0,5x − 6)² = 0,25x² − 6x + 36']],
 [b4c+f'Für welche x hat das Dreieck bei C{N} einen rechten Winkel?','§2;6','1,25x² − 10x + 15 = 0, also x² − 8x + 12 = 0 und x = 2 oder x = 6',['Teile die Gleichung durch 1,25.']],
 [b4c+f'Für welche x ist der Winkel bei C{N} größer als 90°?',['*2 < x < 6','x < 2','x > 6','x < 2 oder x > 6'],f'Zwischen C₁ und C₂ liegt C{N} näher an [AB], dort ist der Winkel stumpf. Das Skalarprodukt ist dann negativ.',['Setz zum Beispiel x = 4 ein: Ist das Skalarprodukt positiv oder negativ?']],
 [b4c+'Wie groß ist die Fläche des Dreiecks ABC₁?','§25|FE','C₁(2 | 6): Grundseite 10, Höhe 5, also ½ · 10 · 5 = 25',['[AB] ist waagrecht. Wie hoch liegt C₁ darüber?']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=10,info=f'<b>Angabe:</b> In den Parallelogrammen AB{N}CD{N} sind A(−1 | 2) und C(5 | 4) fest. B{N}(x | −0,5x − 1) wandert auf g.',aufgaben=[
 [b4d+'Welche Koordinaten hat der Schnittpunkt M der Diagonalen?','§(2|3)','M ist die Mitte von [AC]: ((−1 + 5) : 2 | (2 + 4) : 2) = (2 | 3)',['Die Diagonalen halbieren sich.']],
 [b4d+f'Für x = 0: Welche Koordinaten hat D?','§(4|7)','B(0 | −1). M ist auch die Mitte von [BD], also D = (2 · 2 − 0 | 2 · 3 − (−1)) = (4 | 7)',['Von B nach M ist es genauso weit wie von M nach D.']],
 [b4d+f'Welche Koordinaten hat der Vektor {Vp(f"MB{N}")}?',['*(x − 2 | −0,5x − 4)','(x − 2 | −0,5x + 2)','(x + 2 | −0,5x − 4)','(2 − x | −0,5x − 4)'],'x − 2 und −0,5x − 1 − 3 = −0,5x − 4',[f'B{N} minus M']],
 [b4d+'Für welches x ist das Parallelogramm eine Raute?','§4',f'{Vp("AC")} = (6 | 2). 6(x − 2) + 2(−0,5x − 4) = 5x − 20 = 0, also x = 4',['Bei einer Raute stehen die Diagonalen senkrecht aufeinander.',f'{Vp("AC")} ∘ {Vp(f"MB{N}")} = 0']],
 [b4d+'Welchen Flächeninhalt hat diese Raute?','§40|FE',f'{U("AC")} = √40 und {U("BD")} = 2 · √(2² + 6²) = 2 · √40, also ½ · √40 · 2 · √40 = 40',['A = ½ · e · f','B(4 | −3): Wie lang ist [MB]?']]]),
dict(art='aufgaben',titel='Gibt es ein Rechteck?',zusatz='Für Schnelle',info='Bei einem Rechteck sind beide Diagonalen gleich lang. Benutze die Angabe von eben: M(2 | 3), A(−1 | 2).',aufgaben=[
 [f'Berechne {U("MA")}².','§10','(−3)² + (−1)² = 10',['M minus A oder A minus M']],
 [f'Berechne {U(f"MB{N}")}² in Abhängigkeit von x und fasse zusammen.','§term:1,25x²+20','(x − 2)² + (0,5x + 4)² = x² − 4x + 4 + 0,25x² + 4x + 16 = 1,25x² + 20',['(x − 2)² + (−0,5x − 4)²']],
 ['Kann eines der Parallelogramme ein Rechteck sein?',['ja, eines','ja, zwei','*nein, keines'],'1,25x² + 20 ist mindestens 20, für ein Rechteck müsste es 10 sein.',['Wie klein kann 1,25x² + 20 werden?']]])]))
# ================= 5 Abbildungen und Traegergraphen =================
k=Koord(-3,6,-1,7,u=34);k.p(1,2,'Z(1 | 2)',34,20);k.s((1,2),(5,3),c=BLAU,w=4.5).s((1,2),(0,6),c=ROT,w=4.5);spitze(k,5,3,1,2,BLAU);spitze(k,0,6,1,2,ROT);bogen(k,1,2,1.3,atan(.25),90+atan(.25),'90°');k.p(5,3,'P',14,16,c=BLAU).p(0,6,"P'",-16,2,c=ROT)
k.bild('m1-5a')
k=Koord(-6,7,-3,9,u=28);g7=lambda x:.5*x+2;k.f(g7,ROT,name='g',bei=6,dy=-13).s((1,-1),(4,4),(-1,7),(-4,2),zu=True,f='#e3d3f5aa',c=LILA).p(1,-1,'A(1 | −1)',38,12).p(4,4,'B_n',18,16).p(-1,7,'C_n',0,-12).p(-4,2,'D_n',-20,8)
b5b=k.bild('m1-5b','Quadrat A B n C n D n. A(1 | −1) ist fest, B n liegt auf der steigenden Geraden g mit y = 0,5x + 2.')
gl((-1.4)**2+2.8**2,9.8)
K.append(dict(titel='Abbildungen und Trägergraphen',bild='bilder/pruefung/k-m1-5.svg',info='Drehen, spiegeln, verschieben, Parameter eliminieren',material=TR,
start='Wenn ein Punkt auf einem Graphen wandert, wandern seine Bildpunkte mit. Du drehst und verschiebst Punkte und findest heraus, auf welcher Linie sie sich bewegen.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,neben=True,bild='bilder/pruefung/m1-5a.svg',alt='Der Punkt P(5 | 3) wird um Z(1 | 2) um 90° gedreht. Der Bildpunkt ist (0 | 6).',text=[f'<b>Drehen um 90°</b> (gegen den Uhrzeigersinn): Aus {Vk("x","y")} wird {Vk("−y","x")}.',f'<b>Drehen um φ:</b> Aus {Vk("x","y")} wird {Vk("x · cos φ − y · sin φ","x · sin φ + y · cos φ")}.',f'<b>Drehzentrum Z:</b> Dreh den Vektor {Vp("ZP")} und addiere ihn danach zu Z.','<b>Trägergraph:</b> Lös die x-Koordinate nach dem Parameter auf und setz ihn in die y-Koordinate ein.']),
dict(art='aufgaben',titel='Punkte abbilden',min=8,info='Gedreht wird gegen den Uhrzeigersinn, wenn der Winkel positiv ist.',aufgaben=[
 [f'Der Vektor {Vk(4,1)} wird um 90° gedreht. Welcher Vektor entsteht?','§(-1|4)','Aus (x | y) wird (−y | x), also (−1 | 4)',['Koordinaten tauschen, dann bekommt die neue x-Koordinate das andere Vorzeichen.']],
 [f'Der Vektor {Vk(4,1)} wird um −90° gedreht. Welcher Vektor entsteht?','§(1|-4)','Im Uhrzeigersinn wird aus (x | y) der Vektor (y | −x), also (1 | −4)',['Mach dir eine Skizze. −90° heißt im Uhrzeigersinn.']],
 [f'Der Vektor {Vk(6,2)} wird um 60° gedreht. Welcher Vektor entsteht? Runde auf zwei Stellen.','§(≈{}|≈{})'.format(*[f'{v:.2f}'.replace('.',',') for v in (6*cos(60)-2*sin(60),6*sin(60)+2*cos(60))]),f'x: 6 · cos 60° − 2 · sin 60° = {g2(6*cos(60)-2*sin(60))} und y: 6 · sin 60° + 2 · cos 60° = {g2(6*sin(60)+2*cos(60))}',['x · cos φ − y · sin φ','x · sin φ + y · cos φ']],
 ['P(5 | 3) wird um Z(1 | 2) um 90° gedreht. Welche Koordinaten hat der Bildpunkt?','§(0|6)',f'{Vp("ZP")} = (4 | 1) wird zu (−1 | 4). Mit Z: (1 − 1 | 2 + 4) = (0 | 6)',[f'Zuerst der Vektor {Vp("ZP")}, dann drehen, dann zu Z addieren.']],
 ['P(5 | 2) wird an der Geraden y = x gespiegelt. Welche Koordinaten hat der Bildpunkt?','§(2|5)','Beim Spiegeln an y = x tauschen x und y die Plätze.',['Denk an die Umkehrfunktion.']]]),
dict(art='aufgaben',titel='Den Parameter eliminieren',min=8,info='Zuerst die x-Koordinate: Löse x′ = … nach x auf. Dann setz das in die y-Koordinate ein.',aufgaben=[
 [f'Auf welcher Linie liegen alle Punkte C{N}(2x + 1 | x − 3)?','§y=0,5x-3,5','x′ = 2x + 1, also x = 0,5x′ − 0,5. Eingesetzt: y = 0,5x′ − 0,5 − 3 = 0,5x′ − 3,5',['x = (x′ − 1) : 2','Setz das in x − 3 ein.']],
 [f'Auf welcher Linie liegen alle Punkte C{N}(x − 2 | x² − 4x + 1)?','§y=x²-3','x = x′ + 2. Eingesetzt: (x′ + 2)² − 4(x′ + 2) + 1 = x′² + 4x′ + 4 − 4x′ − 8 + 1 = x′² − 3',['x = x′ + 2','(x′ + 2)² = x′² + 4x′ + 4']],
 [f'Auf welcher Linie liegen alle Punkte C{N}(4 − x | 2<sup>x</sup> − 1)?','§y=2^(4-x)-1','x = 4 − x′, also y = 2<sup>4 − x′</sup> − 1',['x = 4 − x′']],
 [f'Auf welcher Linie liegen alle Punkte C{N}(2x | log₂ x + 3)?','§y=log2(x)+2','x = x′ : 2, also y = log₂ (x′ : 2) + 3 = log₂ x′ − 1 + 3 = log₂ x′ + 2',['x = x′ : 2','log₂ (x′ : 2) = log₂ x′ − log₂ 2']]]),
dict(art='aufgaben',titel='Quadrate an einer Geraden',min=13,info=f'<b>Angabe:</b> A(1 | −1) ist fest, B{N}(x | 0,5x + 2) wandert auf g. Die Quadrate heißen AB{N}C{N}D{N}, gegen den Uhrzeigersinn.',aufgaben=[
 [b5b+f'Für x = 4: Welche Koordinaten hat der Vektor {Vp("AB")}?','§(3|5)','B(4 | 4), also (4 − 1 | 4 + 1) = (3 | 5)',['Berechne zuerst B.']],
 [b5b+'Für x = 4: Welche Koordinaten hat die Ecke D?','§(-4|2)',f'{Vp("AB")} = (3 | 5) um 90° gedreht: (−5 | 3). D = (1 − 5 | −1 + 3) = (−4 | 2)',[f'{Vp("AD")} entsteht aus {Vp("AB")} durch eine Drehung um 90°.']],
 [b5b+'Für x = 4: Welche Koordinaten hat die Ecke C?','§(-1|7)','C = B + (−5 | 3) = (4 − 5 | 4 + 3) = (−1 | 7)',[f'{Vp("BC")} = {Vp("AD")}']],
 [b5b+f'Welche Koordinaten hat D{N} in Abhängigkeit von x?',['*(−0,5x − 2 | x − 2)','(0,5x + 4 | x)','(−0,5x − 3 | x − 1)','(−0,5x + 4 | −x)'],f'{Vp(f"AB{N}")} = (x − 1 | 0,5x + 3) wird zu (−0,5x − 3 | x − 1). Mit A: (−0,5x − 2 | x − 2)',[f'{Vp(f"AB{N}")} = (x − 1 | 0,5x + 3)','Drehen und dann A(1 | −1) addieren.']],
 [b5b+f'Welche Gleichung hat der Trägergraph der Punkte D{N}?','§y=-2x-6','x′ = −0,5x − 2, also x = −2x′ − 4 und y = −2x′ − 4 − 2 = −2x′ − 6',['x = −2x′ − 4','Zur Probe: D(−4 | 2) muss darauf liegen.']],
 [b5b+f'Für welches x ist das Quadrat am kleinsten?','§-0,4',f'[AB{N}] muss senkrecht auf g stehen: 2(x − 1) + (0,5x + 3) = 2,5x + 1 = 0, also x = −0,4',['Das Quadrat ist am kleinsten, wenn die Seite am kürzesten ist.','Skalarprodukt mit (2 | 1) gleich 0 setzen.']],
 [b5b+'Welchen Flächeninhalt hat dieses kleinste Quadrat?','§9,8|FE',f'{Vp("AB")} = (−1,4 | 2,8), also A = 1,4² + 2,8² = 9,8',['Seitenlänge zum Quadrat: Du brauchst keine Wurzel.']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=9,info=f'<b>Angabe:</b> A{N}(x | 2<sup>x</sup> − 1) wandert auf dem Graphen zu f: y = 2<sup>x</sup> − 1. Jeder Punkt wird mit dem Vektor (3 | −2) verschoben und dann an der x-Achse gespiegelt. So entsteht P{N}.',aufgaben=[
 ['Welche Koordinaten hat der Punkt nach dem Verschieben?',['*(x + 3 | 2^x − 3)','(x − 3 | 2^x + 1)','(x + 3 | 2^x + 1)','(x + 3 | 2^(x − 2) − 1)'],'x + 3 und 2<sup>x</sup> − 1 − 2 = 2<sup>x</sup> − 3',['Addiere den Vektor.']],
 [f'Welche Koordinaten hat P{N} nach dem Spiegeln?',['*(x + 3 | −2^x + 3)','(−x − 3 | 2^x − 3)','(x + 3 | −2^x − 3)','(x + 3 | 2^(−x) + 3)'],'Beim Spiegeln an der x-Achse wechselt nur die y-Koordinate das Vorzeichen: −(2<sup>x</sup> − 3)',['x bleibt gleich, y bekommt das andere Vorzeichen.']],
 [f'Welche Koordinaten hat P für x = 3?','§(6|-5)','x + 3 = 6 und −2³ + 3 = −5',['Setz x = 3 ein.']],
 [f'Welche Gleichung hat der Trägergraph der Punkte P{N}?','§y=-2^(x-3)+3','x = x′ − 3, also y = −2<sup>x′ − 3</sup> + 3',['x′ = x + 3. Löse nach x auf.']],
 ['Welche Wertemenge hat dieser Trägergraph?',['*y < 3','y > 3','y > −3','y ≤ 3'],'−2<sup>x − 3</sup> ist immer negativ, also ist y immer kleiner als 3.',['2 hoch irgendwas ist immer positiv.']]]),
dict(art='aufgaben',titel='Schwerpunkt auf Wanderschaft',zusatz='Für Schnelle',info=f'<b>Angabe:</b> In den Dreiecken ABC{N} sind A(0 | 0) und B(6 | 0) fest. C{N}(x | 0,5x + 3) wandert auf einer Geraden.',aufgaben=[
 ['Welche Koordinaten hat der Schwerpunkt für x = 3?','§(3|1,5)','C(3 | 4,5): x: (0 + 6 + 3) : 3 = 3 und y: 4,5 : 3 = 1,5',['Addiere die drei Koordinaten und teile durch 3.']],
 [f'Welche Gleichung hat der Trägergraph der Schwerpunkte S{N}?','§y=0,5x','x′ = (6 + x) : 3, also x = 3x′ − 6. y = (0,5(3x′ − 6) + 3) : 3 = 0,5x′',[f'S{N}((6 + x) : 3 | (0,5x + 3) : 3)','x = 3x′ − 6']],
 ['Mit welchem Faktor k wird die Gerade der Punkte C beim Übergang zu den Schwerpunkten gestreckt?','§1/3','Der Schwerpunkt liegt von der Mitte M der Seite [AB] aus bei einem Drittel des Weges nach C. Es ist eine zentrische Streckung mit k = 1/3.',['Der Schwerpunkt teilt die Seitenhalbierende im Verhältnis 2 : 1.']]])]))

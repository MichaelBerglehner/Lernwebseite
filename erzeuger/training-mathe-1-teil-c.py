# ================= 6 Dreiecke mit veraenderlichem Winkel =================
AC6=W(100+49-140*cos(50));al6=acos((100+AC6**2-49)/(20*AC6));k6=10*sin(50);AP=lambda ph:k6/sin(130-ph)
C6=(10-7*cos(50),7*sin(50));P6_=(AP(20)*cos(20),AP(20)*sin(20));ph8=130-(180-asin(k6/8));gl(AP(ph8),8,1e-6);assert ph8<al6<130-asin(k6/8)
f=Figur(0,10,0,5.6,u=33,rand=28);f.s((0,0),(10,0),C6,zu=True,fill='#eaf4fc').s((0,0),P6_,c=ROT,w=4).winkel((0,0),0,20,2.3,'φ',nr=1.75).winkel((10,0),180-50,180,1.2,'50°',nr=.72,size=14).p(0,0,'A',-9,18).p(10,0,'B',9,18).p(*C6,'C',0,-11).p(*P6_,'P_n',18,-4,c=ROT).mass((10,0),(0,0),'10 cm',ab=.5).mass(C6,(10,0),'',ab=.4).t(8.9,3.55,'7 cm',15)
b6a=f.bild('m1-6a','Dreieck ABC mit AB = 10 cm, BC = 7 cm und 50° bei B. Von A geht die Strecke AP n zu einem Punkt auf BC. Der Winkel zwischen AB und AP n heißt φ.')
f=Figur(-6,6,0,6,u=28,rand=28);cq=(6*cos(70),6*sin(70));f.bogen((0,0),6,0,180,fill='#fff6d8',zu=True).s((-6,0),(6,0),cq,zu=True,f='none') if False else None
f.bogen((0,0),6,0,180,fill='#fff6d8').s((-6,0),(6,0)).s((-6,0),cq,c=BLAU,w=4).s((6,0),cq,c=ROT,w=4).s((0,0),cq,c='#5b6469',w=2.4,e=STRICH).winkel((-6,0),0,35,1.7,'φ',nr=1.25).p(-6,0,'A',-9,18).p(6,0,'B',9,18).p(0,0,'M',0,22).p(*cq,'C_n',8,-11).mass((0,0),(-6,0),'6 cm',ab=.55)
b6b=f.bild('m1-6b','Halbkreis über der Strecke AB mit dem Mittelpunkt M und dem Radius 6 cm. C n liegt auf dem Halbkreis, der Winkel bei A heißt φ.')
be=atan(6/4);k7=9*sin(be);AE=lambda ph:k7/sin(180-be-ph);phm=atan(6/5);E7=(AE(30)*cos(30),AE(30)*sin(30))
f=Figur(0,9,0,6,u=34,rand=28);f.s((0,0),(9,0),(5,6),(0,6),zu=True,fill='#eaf6e4').s((0,0),E7,c=ROT,w=4).recht((0,0),0).recht((0,6),270).winkel((0,0),0,30,1.7,'φ',nr=1.28).p(0,0,'A',-9,18).p(9,0,'B',9,18).p(5,6,'C',10,-6).p(0,6,'D',-9,-6).p(*E7,'E_n',18,0,c=ROT).mass((9,0),(0,0),'9 cm',ab=.55).mass((0,6),(5,6),'5 cm',ab=.25).t(0,3,'6 cm',15,dx=30,dy=5)
b6c=f.bild('m1-6c','Trapez ABCD mit rechten Winkeln bei A und D, AB = 9 cm, CD = 5 cm, AD = 6 cm. Von A geht die Strecke AE n zu einem Punkt auf BC. Der Winkel zwischen AB und AE n heißt φ.')
ko=lambda s:s.replace('.',',')
K.append(dict(titel='Dreiecke mit Winkel φ',bild='bilder/pruefung/k-m1-6.svg',info='Sinussatz, Kosinussatz, kürzeste Strecke, Gleichungen mit Winkeln',material=TR,
start='Ein Punkt wandert auf einer Seite und ein Winkel φ ändert sich mit. Du beschreibst Längen und Flächen mit φ und findest die kürzeste Strecke.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,text=['<b>Sinussatz:</b> Seite : Sinus des Winkels gegenüber ist in einem Dreieck immer gleich groß.','<b>Kosinussatz:</b> a² = b² + c² − 2 · b · c · cos α. Du brauchst ihn, wenn du zwei Seiten und den Winkel dazwischen kennst.','<b>Kürzeste Strecke:</b> Von einem Punkt zu einer Geraden ist der Weg am kürzesten, wenn er senkrecht darauf steht.','<b>Zwei Lösungen:</b> Zu sin φ = 0,8 gehören 53,13° und 180° − 53,13° = 126,87°. Prüfe immer, welche davon möglich ist.']),
dict(art='aufgaben',titel='Eine Strecke im Dreieck',min=14,info=f'<b>Angabe:</b> {U("AB")} = 10 cm, {U("BC")} = 7 cm, ∢CBA = 50°. P{N} wandert auf [BC]. Der Winkel P{N}AB heißt φ.',aufgaben=[
 [b6a+'Wie lang ist [AC]?',ca(AC6,'cm'),f'{U("AC")}² = 10² + 7² − 2 · 10 · 7 · cos 50°, also {U("AC")} = {g2(AC6)} cm',['Zwei Seiten und der Winkel dazwischen: Kosinussatz']],
 [b6a+'Wie groß ist der Winkel BAC? Weiter kann φ nicht wachsen.',ca(al6,'°'),f'sin ∢BAC = 7 · sin 50° : {g2(AC6)}, also ∢BAC = {g2(al6)}°',['Sinussatz: 7 cm liegt gegenüber vom gesuchten Winkel.']],
 [b6a+f'Wie groß ist der Winkel AP{N}B?',['*130° − φ','50° + φ','180° − φ','90° − φ'],'180° − 50° − φ = 130° − φ',[f'Winkelsumme im Dreieck ABP{N}']],
 [b6a+f'Wie lang ist [AP{N}] in Abhängigkeit von φ?',['10 : sin (130° − φ)','*7,66 : sin (130° − φ)','7,66 · sin (130° − φ)','7,66 : sin φ'],f'10 · sin 50° : sin (130° − φ) = {g2(k6)} : sin (130° − φ)',[f'[AP{N}] liegt gegenüber von 50°, [AB] gegenüber von 130° − φ.']],
 [b6a+f'Wie lang ist [AP{N}] für φ = 20°?',ca(AP(20),'cm'),f'10 · sin 50° : sin 110° = {g2(AP(20))} cm',['Setz φ = 20° ein: sin (130° − 20°)']],
 [b6a+f'Für welchen Winkel φ ist [AP{N}] am kürzesten?','§40|°',f'sin (130° − φ) = 1, also 130° − φ = 90° und φ = 40°. Dann ist {U(f"AP{N}")} = {g2(k6)} cm.',['Wie groß muss der Winkel AP<sub>n</sub>B dann sein?']],
 [b6a+f'Für welchen Winkel φ ist {U(f"AP{N}")} = 8 cm?',ca(ph8,'°'),f'sin (130° − φ) = {de(k6/8,4)}, also 130° − φ = {g2(asin(k6/8))}° oder {g2(180-asin(k6/8))}°. Damit φ = {g2(130-asin(k6/8))}° oder φ = {g2(ph8)}°. Weil φ höchstens {g2(al6)}° sein kann, bleibt φ = {g2(ph8)}°',['Löse nach sin (130° − φ) auf. Dazu gehören zwei Winkel.','φ darf nicht größer als der Winkel BAC sein.']]]),
dict(art='aufgaben',titel='Gleichungen mit Winkeln',min=7,info='Alle Winkel liegen zwischen 0° und 180°. Runde auf zwei Stellen nach dem Komma.',aufgaben=[
 ['Für welche Winkel gilt sin φ = 0,8? Gib beide an.',ko(f'§≈{asin(.8):.2f};{180-asin(.8):.2f}|°'),f'φ = {g2(asin(.8))}° oder φ = 180° − {g2(asin(.8))}° = {g2(180-asin(.8))}°',['Der Taschenrechner zeigt nur einen Winkel. Der zweite ist 180° minus dieser Winkel.']],
 ['Für welchen Winkel gilt cos φ = −0,3?',ca(acos(-.3),'°'),f'φ = {g2(acos(-.3))}°. Beim Kosinus gibt es zwischen 0° und 180° nur eine Lösung.',['Der Kosinus ist negativ, also ist φ stumpf.']],
 ['Für welchen Winkel gilt 2 · sin φ = cos φ?',ca(atan(.5),'°'),f'Teile durch cos φ: 2 · tan φ = 1, also tan φ = 0,5 und φ = {g2(atan(.5))}°',['sin φ : cos φ = tan φ']],
 ['Es gilt 2 · cos² φ + 3 · sin φ = 3. Ersetze cos² φ durch 1 − sin² φ. Welche zwei Werte kann sin φ haben?','§0,5;1','2 − 2 · sin² φ + 3 · sin φ = 3, also 2 · sin² φ − 3 · sin φ + 1 = 0. Lösungen: sin φ = 1 oder sin φ = 0,5',['Setz u = sin φ: 2u² − 3u + 1 = 0']]]),
dict(art='aufgaben',titel='Dreiecke im Halbkreis',min=8,info=f'<b>Angabe:</b> C{N} wandert auf dem Halbkreis über [AB]. Der Radius ist 6 cm, der Winkel C{N}AB heißt φ.',aufgaben=[
 [b6b+f'Wie groß ist der Winkel bei C{N}?','§90|°','Satz des Thales: Der Winkel ist immer 90°.',['Der Punkt liegt auf dem Thaleskreis über [AB].']],
 [b6b+f'Wie lang ist [AC{N}] in Abhängigkeit von φ?',['*12 · cos φ cm','12 · sin φ cm','6 · cos φ cm','12 : cos φ cm'],f'[AB] ist die Hypotenuse und 12 cm lang: {U(f"AC{N}")} = 12 · cos φ',['Ankathete = Hypotenuse · cos φ']],
 [b6b+f'Wie groß ist die Fläche des Dreiecks ABC{N}?',['*72 · sin φ · cos φ cm²','144 · sin φ · cos φ cm²','36 · sin φ · cos φ cm²','72 · sin φ cm²'],'½ · 12 cos φ · 12 sin φ = 72 · sin φ · cos φ',['½ · Kathete · Kathete']],
 [b6b+'Für φ = 35°: Wie groß ist diese Fläche?',ca(72*sin(35)*cos(35),'cm²'),f'72 · sin 35° · cos 35° = {g2(72*sin(35)*cos(35))} cm²',['Einsetzen']],
 [b6b+f'Wie groß ist der Winkel BMC{N} in Abhängigkeit von φ?',['*2 · φ','φ','180° − φ','90° + φ'],'Der Mittelpunktswinkel ist doppelt so groß wie der Randwinkel über demselben Bogen.',['Das Dreieck AMC<sub>n</sub> ist gleichschenklig.']],
 [b6b+f'Für φ = 35°: Wie lang ist der Kreisbogen von B nach C{N}?',ca(2*pi*6*70/360,'cm'),f'70° : 360° · 2 · π · 6 = {g2(2*pi*6*70/360)} cm',['Der Mittelpunktswinkel ist 2 · 35° = 70°.']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=9,info=f'<b>Angabe:</b> Im Trapez ABCD sind bei A und D rechte Winkel. {U("AB")} = 9 cm, {U("AD")} = 6 cm, {U("CD")} = 5 cm. E{N} wandert auf [BC], der Winkel E{N}AB heißt φ.',aufgaben=[
 [b6c+'Wie groß ist der Winkel CBA?',ca(be,'°'),f'tan ∢CBA = 6 : (9 − 5) = 1,5, also {g2(be)}°',['Zeichne von C aus senkrecht nach unten. So entsteht ein rechtwinkliges Dreieck.']],
 [b6c+'Bis zu welchem Winkel kann φ wachsen?',ca(phm,'°'),f'Bei C ist Schluss: tan φ = 6 : 5, also φ = {g2(phm)}°',[f'Der letzte Punkt E{N} ist C. Wie groß ist dann der Winkel CAB?']],
 [b6c+f'Wie lang ist [AE{N}] in Abhängigkeit von φ?',['*7,49 : sin (123,69° − φ)','7,49 · sin (123,69° − φ)','9 : sin (123,69° − φ)','7,49 : sin (56,31° − φ)'],f'9 · sin {g2(be)}° : sin (180° − {g2(be)}° − φ) = {g2(k7)} : sin ({g2(180-be)}° − φ)',[f'Sinussatz im Dreieck ABE{N}. Der Winkel bei E{N} ist 180° − {g2(be)}° − φ.']],
 [b6c+f'Wie lang ist [AE{N}] für φ = 30°?',ca(AE(30),'cm'),f'{g2(k7)} : sin {g2(150-be)}° = {g2(AE(30))} cm',['Einsetzen: 123,69° − 30°']],
 [b6c+f'Für welchen Winkel φ ist [AE{N}] am kürzesten?',ca(90-be,'°'),f'123,69° − φ = 90°, also φ = {g2(90-be)}°',[f'Am kürzesten ist der Weg, wenn bei E{N} ein rechter Winkel ist.']],
 [b6c+f'Wie groß ist die Fläche des Dreiecks ABE{N} für φ = 30°?',ca(.5*9*AE(30)*.5,'cm²'),f'½ · 9 · {g2(AE(30))} · sin 30° = {g2(.5*9*AE(30)*.5)} cm²',['A = ½ · b · c · sin φ mit den Seiten, die φ einschließen']]]),
dict(art='aufgaben',titel='Größte Fläche',zusatz='Für Schnelle',info=f'Zurück zum Halbkreis: Die Fläche ist A(φ) = 72 · sin φ · cos φ cm². Es gilt 2 · sin φ · cos φ = sin 2φ.',aufgaben=[
 ['Schreib A(φ) mit sin 2φ. Welche Zahl steht davor?','§36','72 · sin φ · cos φ = 36 · (2 · sin φ · cos φ) = 36 · sin 2φ',['Klammere 36 aus.']],
 ['Für welchen Winkel φ ist die Fläche am größten?','§45|°','sin 2φ = 1, also 2φ = 90° und φ = 45°',['Wie groß kann ein Sinus höchstens werden?']],
 ['Für welche zwei Winkel φ ist die Fläche genau 18 cm²?','§15;75|°','sin 2φ = 0,5, also 2φ = 30° oder 2φ = 150° und φ = 15° oder φ = 75°',['sin 2φ = 0,5 hat zwei Lösungen für 2φ.']]])]))
# ================= 7 Koerper mit veraenderlichem Winkel =================
e7=atan(8/6);k8=6*sin(e7);MP=lambda ph:k8/sin(180-e7-ph);gl(k8,4.8)
def pyrbild(name,pts,kanten,extra=None,alt='',u=30):
    "Schraegbild: AC waagrecht auf der Achse, q = 0,5, w = 45 Grad"
    q={n:schraeg(*c) for n,c in pts.items()};X=[p[0] for p in q.values()];Y=[p[1] for p in q.values()];f=Figur(min(X),max(X),min(Y),max(Y),u=u,rand=34);return f,q
pt=dict(A=(-6,0,0),C=(6,0,0),B=(0,-4,0),D=(0,4,0),S=(0,0,8),M=(0,0,0));ph=45;pt['P']=(MP(ph)*cos(ph),0,MP(ph)*sin(ph))
f,q=pyrbild('m1-7a',pt,None);s=lambda a,b,**k_:f.s(q[a],q[b],**k_)
f.s(q['A'],q['B'],q['C'],q['D'],zu=True,fill='#fbeccb',w=0);f.s(q['B'],q['P'],q['D'],zu=True,fill='#f9c7d088',w=0)
for a,b in ('AD','DC','DS','AC','BD','MS'):s(a,b,w=2.4,e=STRICH)
for a,b in ('AB','BC','AS','BS','CS'):s(a,b)
s('M','P',c=ROT,w=4);s('B','P',c=ROT,w=2.4);s('D','P',c=ROT,w=2.4,e=STRICH);f.winkel(q['M'],0,45,1.5,'φ',nr=1.05)
for n,dx,dy in (('A',-14,6),('B',-4,24),('C',15,8),('D',14,-8),('S',0,-12),('M',-14,18)):f.p(*q[n],n,dx,dy)
f.p(*q['P'],'P_n',18,-4,c=ROT);b7a=f.bild('m1-7a','Pyramide ABCDS mit einer Raute als Grundfläche. Die Spitze S liegt senkrecht über dem Schnittpunkt M der Diagonalen. Auf der Kante CS liegt P n. Der Winkel zwischen MC und MP n heißt φ.')
f=Figur(-4.2,4.2,-.3,5.3,u=38,rand=28);al=50;h=4*tan(al);f.s((-4,0),(4,0),(0,h),zu=True,fill='#cfe8f8').s((0,-.4),(0,h+.3),w=1.8,c=ROT,e='stroke-dasharray="14 5 3 5"').s((-4,.0),(4,0),w=3.5).winkel((-4,0),0,50,1.0,'α').p(-4,0,'A',-8,20).p(4,0,'B',8,20).p(0,h,'C_n',18,-8).p(0,0,'M',14,20).t(2,0,'4 cm',15,dy=20)
b7b=f.bild('m1-7b','Gleichschenkliges Dreieck ABC n mit der Basis AB. M ist die Mitte, MB ist 4 cm lang. Der Winkel bei A heißt α. Die rote Achse geht durch M und C n.')
am=3*W(2);e9=atan(8/am);k9=am*sin(e9);AQ=lambda ph:k9/sin(180-e9-ph)
pt=dict(A=(0,0,0),M=(am,0,0),B=(am,-am,0),C=(am,am,0),S=(0,0,8));ph=40;pt['P']=(AQ(ph)*cos(ph),0,AQ(ph)*sin(ph));f,q=pyrbild('m1-7c',pt,None,u=36);s=lambda a,b,**k_:f.s(q[a],q[b],**k_)
f.s(q['A'],q['B'],q['C'],zu=True,fill='#fbeccb',w=0)
for a,b in ('AC','AM'):s(a,b,w=2.4,e=STRICH)
for a,b in ('AB','BC','AS','BS','CS','MS'):s(a,b,w=3.5 if a+b!='MS' else 2.6)
s('A','P',c=ROT,w=4);f.winkel(q['A'],0,40,1.3,'φ',nr=.95)
for n,dx,dy in (('A',-14,8),('B',4,24),('C',16,2),('S',0,-12),('M',16,12)):f.p(*q[n],n,dx,dy)
f.p(*q['P'],'P_n',18,-2,c=ROT);b7c=f.bild('m1-7c','Pyramide ABCS. Bei A ist ein rechter Winkel, S liegt senkrecht über A. M ist die Mitte von BC. Auf der Strecke MS liegt P n. Der Winkel zwischen AM und AP n heißt φ.')
V7=24*MP(45)*sin(45)/3;kv=64/3*pi;V9=18*AQ(40)*sin(40)/3
K.append(dict(titel='Körper mit Winkel φ',bild='bilder/pruefung/k-m1-7.svg',info='Pyramiden, Rotationskörper, Volumen in Abhängigkeit von φ',material=TR,
start='Auch in Körpern wandern Punkte und Winkel. Der Trick ist immer derselbe: Such das ebene Dreieck, in dem der Winkel liegt.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,text=['<b>Such das Dreieck:</b> Zeichne die Ebene, in der φ liegt, noch einmal in wahrer Größe daneben. Dort gelten Sinussatz und Kosinussatz.','<b>Pyramide und Kegel:</b> V = ⅓ · G · h','<b>Kegel:</b> Mantelfläche M = π · r · s mit der Mantellinie s','<b>Höhe eines wandernden Punkts:</b> Liegt P<sub>n</sub> unter dem Winkel φ über der Grundfläche, ist seine Höhe h = Strecke · sin φ.']),
dict(art='aufgaben',titel='Ein Punkt auf der Kante',min=15,info=f'<b>Angabe:</b> Pyramide ABCDS mit einer Raute als Grundfläche: {U("AC")} = 12 cm, {U("BD")} = 8 cm, {U("MS")} = 8 cm. P{N} wandert auf [CS]. Der Winkel CMP{N} heißt φ.',aufgaben=[
 [b7a+'Wie lang ist die Kante [CS]?','§10|cm','√(6² + 8²) = 10 cm',['Das Dreieck MCS hat bei M einen rechten Winkel.']],
 [b7a+'Wie groß ist der Winkel SCM?',ca(e7,'°'),f'tan ∢SCM = 8 : 6, also {g2(e7)}°',['Gegenkathete 8 cm, Ankathete 6 cm']],
 [b7a+'Welches Volumen hat die Pyramide?','§128|cm³','⅓ · ½ · 12 · 8 · 8 = 128 cm³',['Grundfläche der Raute: ½ · e · f']],
 [b7a+f'Wie lang ist [MP{N}] in Abhängigkeit von φ?',['*4,80 : sin (126,87° − φ)','4,80 · sin (126,87° − φ)','6 : sin (126,87° − φ)','4,80 : sin (53,13° − φ)'],f'Im Dreieck MCP{N}: 6 · sin {g2(e7)}° : sin (180° − {g2(e7)}° − φ) = 4,80 : sin (126,87° − φ)',[f'Sinussatz im Dreieck MCP{N}. Du kennst {U("MC")} = 6 cm.']],
 [b7a+f'Wie lang ist [MP{N}] für φ = 45°?',ca(MP(45),'cm'),f'4,80 : sin 81,87° = {g2(MP(45))} cm',['Einsetzen: 126,87° − 45°']],
 [b7a+f'Für welchen Winkel φ ist [MP{N}] am kürzesten?',ca(90-e7,'°'),f'126,87° − φ = 90°, also φ = {g2(90-e7)}°. Die Strecke ist dann 4,80 cm lang.',['Dann steht die Strecke senkrecht auf [CS].']],
 [b7a+f'Wie groß ist die Fläche des Dreiecks BDP{N} für φ = 45°?',ca(4*MP(45),'cm²'),f'[MP{N}] steht senkrecht auf [BD]: ½ · 8 · {g2(MP(45))} = {g2(4*MP(45))} cm²',[f'[BD] ist die Grundseite, [MP{N}] die Höhe.']],
 [b7a+f'Welches Volumen hat die Pyramide BCDP{N} für φ = 45°?',ca(V7,'cm³'),f'Grundfläche BCD: ½ · 8 · 6 = 24 cm². Höhe: {g2(MP(45))} · sin 45° = {g2(MP(45)*sin(45))} cm. V = ⅓ · 24 · {g2(MP(45)*sin(45))} = {g2(V7)} cm³',['Die Grundfläche ist die halbe Raute BCD.',f'Die Höhe von P{N} über der Grundfläche ist {U(f"MP{N}")} · sin φ.']]]),
dict(art='aufgaben',titel='Kegel durch Drehung',min=10,info=f'<b>Angabe:</b> Gleichschenklige Dreiecke ABC{N} haben die Basis {U("AB")} = 8 cm und den Basiswinkel α. Sie drehen sich um die Achse MC{N}.',aufgaben=[
 [b7b+'Wie hoch ist der Kegel in Abhängigkeit von α?',['*4 · tan α cm','8 · tan α cm','4 · sin α cm','4 : tan α cm'],f'Im Dreieck AMC{N}: tan α = h : 4 cm',['Das rechtwinklige Dreieck hat die Kathete 4 cm.']],
 [b7b+'Welches Volumen hat der Kegel in Abhängigkeit von α?',['201,06 · tan α cm³','*67,02 · tan α cm³','67,02 : tan α cm³','21,33 · tan α cm³'],f'⅓ · 4² · π · 4 · tan α = {g2(kv)} · tan α',['V = ⅓ · r² · π · h']],
 [b7b+'Welches Volumen hat der Kegel für α = 50°?',ca(kv*tan(50),'cm³'),f'{g2(kv)} · tan 50° = {g2(kv*tan(50))} cm³',['Einsetzen']],
 [b7b+'Für welchen Winkel α ist das Volumen 100 cm³?',ca(atan(100/kv),'°'),f'tan α = 100 : {g2(kv)}, also α = {g2(atan(100/kv))}°',['Löse nach tan α auf.']],
 [b7b+'Wie lang ist eine Mantellinie in Abhängigkeit von α?',['*4 : cos α cm','4 · cos α cm','4 : sin α cm','4 · tan α cm'],'cos α = 4 cm : s, also s = 4 : cos α',['s ist die Hypotenuse.']],
 [b7b+'Für welchen Winkel α ist die Mantelfläche doppelt so groß wie die Grundfläche?','§60|°','π · 4 · 4 : cos α = 2 · π · 4², also 1 : cos α = 2 und cos α = 0,5. Damit α = 60°',['M = π · r · s und G = π · r²','Es bleibt 1 : cos α = 2 übrig.']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=12,info=f'<b>Angabe:</b> Pyramide ABCS: {U("AB")} = {U("AC")} = 6 cm, bei A ein rechter Winkel, S liegt 8 cm senkrecht über A. M ist die Mitte von [BC]. P{N} wandert auf [MS]. Der Winkel MAP{N} heißt φ.',aufgaben=[
 [b7c+'Wie lang ist [AM]?',ca(am,'cm'),f'{U("BC")} = √72 cm, [AM] ist halb so lang: {g2(am)} cm',['Das Dreieck ABC ist rechtwinklig und gleichschenklig.','Im rechtwinkligen Dreieck ist die Mitte der Hypotenuse von allen Ecken gleich weit entfernt.']],
 [b7c+'Wie groß ist der Winkel SMA?',ca(e9,'°'),f'tan ∢SMA = 8 : {g2(am)}, also {g2(e9)}°',['Das Dreieck AMS hat bei A einen rechten Winkel.']],
 [b7c+f'Wie lang ist [AP{N}] in Abhängigkeit von φ?',[ko(f'*{k9:.2f} : sin ({180-e9:.2f}° − φ)'),ko(f'{k9:.2f} · sin ({180-e9:.2f}° − φ)'),ko(f'4,24 : sin ({180-e9:.2f}° − φ)'),ko(f'{k9:.2f} : sin ({e9:.2f}° − φ)')],f'Im Dreieck AMP{N}: {g2(am)} · sin {g2(e9)}° : sin ({g2(180-e9)}° − φ)',[f'Sinussatz im Dreieck AMP{N}']],
 [b7c+f'Wie lang ist [AP{N}] für φ = 40°?',ca(AQ(40),'cm'),f'{g2(k9)} : sin {g2(140-e9)}° = {g2(AQ(40))} cm',['Einsetzen']],
 [b7c+f'Welches Volumen hat die Pyramide ABCP{N} für φ = 40°?',ca(V9,'cm³'),f'Höhe: {g2(AQ(40))} · sin 40° = {g2(AQ(40)*sin(40))} cm. V = ⅓ · 18 · {g2(AQ(40)*sin(40))} = {g2(V9)} cm³',['Grundfläche: ½ · 6 · 6 = 18 cm²',f'Höhe: {U(f"AP{N}")} · sin φ']],
 [b7c+f'Für welchen Winkel φ ist [AP{N}] am kürzesten?',ca(90-e9,'°'),f'{g2(180-e9)}° − φ = 90°, also φ = {g2(90-e9)}°',['Dann steht die Strecke senkrecht auf [MS].']]]),
dict(art='aufgaben',titel='Ein Zylinder im Kegel',zusatz='Für Schnelle',info='<b>Angabe:</b> Ein Kegel hat den Radius 6 cm und die Höhe 12 cm. In ihm stehen Zylinder mit dem Radius x cm, die oben den Kegelmantel berühren.',aufgaben=[
 ['Wie hoch ist der Zylinder in Abhängigkeit von x?','§term:12-2x','Strahlensatz: (12 − h) : 12 = x : 6, also 12 − h = 2x und h = 12 − 2x',['Über dem Zylinder sitzt ein kleiner Kegel mit dem Radius x. Er hat dieselbe Form wie der große.']],
 ['Wie groß ist die Mantelfläche des Zylinders? Welche Zahl gehört in das Kästchen: M(x) = 4π · (☐ · x − x²)','§6','M = 2 · π · x · (12 − 2x) = 4π · (6x − x²)',['M = 2 · π · r · h']],
 ['Für welches x ist die Mantelfläche am größten?','§3','6x − x² = −(x − 3)² + 9, also x = 3',['Bring 6x − x² in die Scheitelform.']]])]))

# Pruefungstraining Mathematik I: erzeugt pruefung-m1.js und die Zeichnungen in bilder/pruefung/
import sys,math;sys.path.insert(0,'/home/claude')
from apbild import *
from apjs import datei
rad=math.radians;grad=math.degrees
sin=lambda g:math.sin(rad(g));cos=lambda g:math.cos(rad(g));tan=lambda g:math.tan(rad(g));asin=lambda x:grad(math.asin(x));acos=lambda x:grad(math.acos(x));atan=lambda x:grad(math.atan(x));pi=math.pi;W=math.sqrt;log=lambda b,x:math.log(x)/math.log(b)
U=lambda s:f'<span class="ueber">{s}</span>'      # Laenge einer Strecke
Vp=lambda s:f'<span class="vpf">{s}</span>'        # Vektorpfeil
Vk=lambda a,b:f'<span class="vek"><i>{a}</i><i>{b}</i></span>'
g2=lambda x:de(x,2,True)
ca=lambda x,e='':f'§≈{x:.2f}'.replace('.',',')+(f'|{e}' if e else '')
def gl(a,b,t=1e-9):assert abs(a-b)<t,(a,b)
PF='Formelsammlung, Papier und Stift. Kein Taschenrechner!';TR='Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift'
N='<sub>n</sub>'
K=[]
# ================= 1 Teil A: ohne Taschenrechner =================
f=Figur(-.45,7.1,-.35,3.75,u=62,rand=12);s3=2*W(3)
f.s((0,0),(2,0),(0,s3),zu=True,fill='#eaf4fc').recht((0,0),0).winkel((2,0),120,180,.5).winkel((0,s3),270,300,.75).t(1.3,.2,'60°',16).t(.27,2.35,'30°',16).mass((2,0),(0,0),'1',ab=.25,size=22).mass((0,0),(0,s3),'√3',ab=.27,size=22).mass((0,s3),(2,0),'2',ab=.27,size=22)
f.s((3.4,0),(6.6,0),(3.4,3.2),zu=True,fill='#fff6d8').recht((3.4,0),0).winkel((6.6,0),135,180,.62).winkel((3.4,3.2),270,315,.62).t(5.62,.2,'45°',16).t(3.72,2.3,'45°',16).mass((6.6,0),(3.4,0),'1',ab=.25,size=22).mass((3.4,0),(3.4,3.2),'1',ab=.22,size=22).mass((3.4,3.2),(6.6,0),'√2',ab=.32,size=22)
f.bild('m1-1a')
k=Koord(-4,6,-3,7,u=31);k.s((-2,-1),(4,1),(1,6),zu=True,f='#cfe8f8').p(-2,-1,'A(−2 | −1)',-2,22).p(4,1,'B(4 | 1)',26,20).p(1,6,'C(1 | 6)',36,2)
b1b=k.bild('m1-1b','Dreieck ABC im Koordinatensystem mit A(−2 | −1), B(4 | 1) und C(1 | 6)')
b1c=baum('m1-1c',[('r','1/4',[('r','1/4'),('b','3/4')]),('b','3/4',[('r','1/4'),('b','3/4')])],b=390,h=290,alt='Baumdiagramm: Zweimal drehen, jedes Mal rot mit der Wahrscheinlichkeit ein Viertel und blau mit drei Vierteln')
f=Figur(0,8,0,5,u=38);al=72;b_=8*sin(30)/sin(30+al);Bq=(b_*cos(al),b_*sin(al))
f.s((0,0),(8,0),Bq,zu=True,fill='#eaf6e4').winkel((0,0),0,al,.9,'α').winkel((8,0),150,180,1.5,'30°',nr=1.05).p(0,0,'A',-8,20).p(8,0,'C',8,20).p(*Bq,'B_n',-2,-10).mass((8,0),(0,0),'8 cm',ab=.5)
b1d=f.bild('m1-1d','Dreieck mit den Ecken A, C und B n. AC ist 8 cm lang, der Winkel bei C misst 30°, der Winkel bei A heißt α.')
f=Figur(-3.4,4.2,-.4,8,u=34);h_=3*tan(50)
f.s((-3,0),(3,0),(3,4),(0,4+h_),(-3,4),fill='#fff6d8',zu=True).s((-3,4),(3,4),w=2.4,e=STRICH).s((0,-.35),(0,4+h_+.3),w=1.8,e='stroke-dasharray="14 5 3 5"',c=ROT).winkel((-3,4),0,50,.95,'α').mass((3,0),(-3,0),'',ab=.4).t(-1.5,0,'3 cm',16,dy=18).t(3,2,'4 cm',16,dx=26,dy=5)
b1e=f.bild('m1-1e','Achsenschnitt: ein Rechteck, 4 cm hoch, darauf ein gleichschenkliges Dreieck. Der Radius ist 3 cm, der Winkel zwischen Mantellinie und Kreisfläche heißt α.')
gl((6*7-3*2)/2,18)
K.append(dict(titel='Teil A: ohne Taschenrechner',bild='bilder/pruefung/k-m1-1.svg',info='Dreiecke, genaue Werte, Zufall, Winkel',material=PF,
start='In Teil A geht es um schnelles, sicheres Rechnen: Flächen, besondere Winkel, Logarithmen und Wahrscheinlichkeiten. Alles ohne Taschenrechner.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,neben=True,bild='bilder/pruefung/m1-1a.svg',alt='Links ein halbes gleichseitiges Dreieck mit den Seiten 1, Wurzel 3 und 2 und den Winkeln 60° und 30°. Rechts ein halbes Quadrat mit den Seiten 1, 1 und Wurzel 2 und zwei Winkeln von 45°.',text=['Aus diesen Dreiecken liest du ab: <b>sin 30° = ½</b>, <b>cos 30° = ½√3</b>, <b>sin 45° = ½√2</b>, <b>tan 45° = 1</b>, <b>tan 60° = √3</b>','<b>sin (180° − φ) = sin φ</b> und <b>cos (180° − φ) = −cos φ</b>',f'<b>Fläche aus zwei Vektoren:</b> Ist {Vp("AB")} = {Vk("a","b")} und {Vp("AC")} = {Vk("c","d")}, dann gilt A = ½ · (a · d − c · b).','<b>Logarithmus:</b> log₂ 8 = 3, weil 2³ = 8 ist.']),
dict(art='aufgaben',titel='Ein Dreieck im Koordinatensystem',min=9,info='Lies die Punkte ab und rechne. Ein Vektor ist immer Spitze minus Fuß.',aufgaben=[
 [b1b+f'Welche Koordinaten hat der Vektor {Vp("AB")}?','§(6|2)','4 − (−2) = 6 und 1 − (−1) = 2, also (6 | 2)',['Spitze minus Fuß: Koordinaten von B minus Koordinaten von A']],
 [b1b+f'Welche Koordinaten hat der Vektor {Vp("AC")}?','§(3|7)','1 − (−2) = 3 und 6 − (−1) = 7, also (3 | 7)',['C minus A']],
 [b1b+'Wie groß ist der Flächeninhalt des Dreiecks ABC?','§18|FE','A = ½ · (6 · 7 − 3 · 2) = ½ · 36 = 18',['½ · (a · d − c · b) mit den Vektoren (6 | 2) und (3 | 7)']],
 [b1b+'Welche Koordinaten hat der Schwerpunkt S?','§(1|2)','x: (−2 + 4 + 1) : 3 = 1 und y: (−1 + 1 + 6) : 3 = 2',['Addiere die drei x-Koordinaten und teile durch 3. Bei y genauso.']],
 [b1b+'M ist der Mittelpunkt von [AB]. In welchem Verhältnis teilt S die Strecke [CM]?',['1 : 1','*2 : 1','3 : 1','3 : 2'],'Der Schwerpunkt teilt jede Seitenhalbierende von der Ecke aus im Verhältnis 2 : 1.',['Der Schwerpunkt liegt näher an der Seite als an der Ecke.']],
 [b1b+f'Berechne das Skalarprodukt von {Vp("AB")} und {Vp("AC")}.','§32','6 · 3 + 2 · 7 = 32. Das ist nicht 0, also ist bei A kein rechter Winkel.',['x mal x plus y mal y']]]),
dict(art='aufgaben',titel='Genaue Werte',min=8,info='Denk an die zwei besonderen Dreiecke von vorhin.',aufgaben=[
 ['Ein rechtwinkliges Dreieck hat eine 10 cm lange Hypotenuse und einen Winkel von 30°. Wie lang ist die Seite gegenüber von diesem Winkel?','§5|cm','10 cm · sin 30° = 10 cm · ½ = 5 cm',['Gegenkathete = Hypotenuse · sin 30°']],
 ['Wie hoch ist ein gleichseitiges Dreieck mit 6 cm Seitenlänge?',['*3√3 cm','6√3 cm','3√2 cm','3 cm'],'h = 6 cm · sin 60° = 6 cm · ½√3 = 3√3 cm',['Die Höhe teilt das Dreieck in zwei Hälften mit den Winkeln 30° und 60°.']],
 ['Zwei Seiten eines Dreiecks sind 10 cm und 8 cm lang. Dazwischen liegt ein Winkel von 150°. Wie groß ist der Flächeninhalt?','§20|cm²','A = ½ · 10 · 8 · sin 150° = 40 · ½ = 20 cm²',['A = ½ · b · c · sin α','sin 150° = sin 30°']],
 ['Für welche Winkel φ zwischen 0° und 180° gilt sin φ = ½? Gib beide an.','§30;150|°','sin 30° = ½ und sin (180° − 30°) = sin 150° = ½',['Einen Winkel kennst du. Der andere ist 180° minus dieser Winkel.']],
 ['Für welchen Winkel φ zwischen 0° und 180° gilt cos φ = −½?','§120|°','cos 60° = ½, also cos (180° − 60°) = cos 120° = −½',['Für welchen Winkel ist der Kosinus +½?']],
 ['Berechne log₃ 81.','§4','3⁴ = 81, also log₃ 81 = 4',['Drei hoch wie viel ist 81?']],
 ['Löse die Gleichung 2<sup>x − 1</sup> = 32.','§6','32 = 2⁵, also x − 1 = 5 und x = 6',['Schreib 32 als Potenz von 2.']]]),
dict(art='aufgaben',titel='Schloss und Glücksrad',min=7,info='Ein Zahlenschloss hat vier Ringe mit den Ziffern 0 bis 9. Das Glücksrad zeigt mit der Wahrscheinlichkeit ¼ rot, sonst blau. Es wird zweimal gedreht.',aufgaben=[
 ['Wie viele Einstellungen hat das Zahlenschloss?','§10000','10 · 10 · 10 · 10 = 10 000',['Für jeden Ring gibt es 10 Möglichkeiten.']],
 ['Wie viele Einstellungen haben vier verschiedene Ziffern?','§5040','10 · 9 · 8 · 7 = 5040',['Für den zweiten Ring bleiben nur noch 9 Ziffern übrig.']],
 [b1c+'Wie wahrscheinlich ist zweimal rot?','§1/16','¼ · ¼ = 1/16',['Entlang eines Pfades wird malgenommen.']],
 [b1c+'Wie wahrscheinlich ist genau einmal rot?','§3/8','¼ · ¾ + ¾ · ¼ = 6/16 = 3/8',['Es gibt zwei Pfade: rot blau und blau rot.']],
 [b1c+'Wie wahrscheinlich ist mindestens einmal rot?','§7/16','1 − ¾ · ¾ = 1 − 9/16 = 7/16',['Das Gegenteil ist: zweimal blau.']]]),
dict(art='aufgaben',titel='Ein Winkel, der sich ändert',min=8,info=f'<b>Angabe:</b> In den Dreiecken AB{N}C ist {U("AC")} = 8 cm. Der Winkel bei C misst 30°, der Winkel bei A heißt α.',aufgaben=[
 [b1d+f'Wie groß ist der Winkel bei B{N}?',['*150° − α','180° − α','30° + α','60° − α'],'Winkelsumme: 180° − 30° − α = 150° − α',['Alle drei Winkel ergeben zusammen 180°.']],
 [b1d+'sin (150° − α) ist dasselbe wie …',['*sin (30° + α)','cos (30° + α)','−sin (30° + α)','sin (60° + α)'],'sin (180° − x) = sin x mit x = 30° + α',['180° − (150° − α) = ?']],
 [b1d+f'Wie lang ist [B{N}C] in Abhängigkeit von α?',['8 · sin 30° : sin α','*8 · sin α : sin (30° + α)','8 · sin (30° + α) : sin α','8 · sin α : sin 30°'],f'Sinussatz: {U(f"B{N}C")} : sin α = 8 cm : sin (150° − α)',[f'[B{N}C] liegt gegenüber von α. Welche Seite liegt gegenüber von B{N}?']],
 [b1d+f'Wie lang ist [AB{N}] in Abhängigkeit von α?',['8 : sin (30° + α)','4 · sin (30° + α)','*4 : sin (30° + α)','4 : sin α'],'8 · sin 30° : sin (30° + α) = 8 · ½ : sin (30° + α) = 4 : sin (30° + α)',[f'[AB{N}] liegt gegenüber von 30° und sin 30° = ½.']],
 [b1d+f'Für welchen Winkel α ist [AB{N}] am kürzesten?','§60|°',f'4 : sin (30° + α) ist am kleinsten, wenn sin (30° + α) = 1 ist, also bei 30° + α = 90° und α = 60°. Dann ist {U(f"AB{N}")} = 4 cm.',['Der Bruch wird klein, wenn der Nenner groß ist. Wie groß kann ein Sinus höchstens werden?']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=7,info='<b>Angabe:</b> Auf einem Zylinder sitzt ein Kegel. Beide haben den Radius 3 cm, der Zylinder ist 4 cm hoch. Der Winkel zwischen Mantellinie und Kreisfläche heißt α.',aufgaben=[
 [b1e+'Welches Volumen hat der Zylinder?',['*36π cm³','12π cm³','24π cm³','36 cm³'],'V = r² · π · h = 9 · π · 4 = 36π cm³',['V = r² · π · h']],
 [b1e+'Wie hoch ist der Kegel in Abhängigkeit von α?',['3 · sin α cm','*3 · tan α cm','6 · tan α cm','3 : tan α cm'],'tan α = h : 3 cm, also h = 3 · tan α cm',['Such das rechtwinklige Dreieck mit der Kathete 3 cm.']],
 [b1e+'Welches Volumen hat der ganze Körper?',['*9π · (4 + tan α) cm³','36π · tan α cm³','9π · (4 + 3 · tan α) cm³','3π · (12 + tan α) cm³'],'36π + ⅓ · 9π · 3 · tan α = 36π + 9π · tan α = 9π · (4 + tan α)',['Kegel: ⅓ · r² · π · h. Zähl beide Volumen zusammen und klammere 9π aus.']],
 [b1e+'Für α = 45° ist das Volumen ein Vielfaches von π. Welche Zahl steht vor π?','§45','9π · (4 + tan 45°) = 9π · 5 = 45π',['tan 45° = 1']],
 [b1e+'Für welchen Winkel α ist das Volumen 9π · (4 + √3) cm³?','§60|°','tan α = √3, also α = 60°',['Vergleiche mit 9π · (4 + tan α).']]]),
dict(art='aufgaben',titel='Ohne Taschenrechner knobeln',zusatz='Für Schnelle',info='Hier brauchst du mehr als einen Schritt.',aufgaben=[
 ['φ ist ein stumpfer Winkel mit sin φ = 0,6. Wie groß ist cos φ?','§-0,8','cos² φ = 1 − 0,36 = 0,64. Im stumpfen Bereich ist der Kosinus negativ: −0,8',['sin² φ + cos² φ = 1','Welches Vorzeichen hat der Kosinus zwischen 90° und 180°?']],
 ['Für welche Zahl x gilt log₂ (x − 1) = 3?','§9','x − 1 = 2³ = 8, also x = 9',['Schreib die Gleichung als Potenz.']],
 ['Ein gleichseitiges Dreieck hat den Flächeninhalt 9√3 cm². Wie lang ist eine Seite?','§6|cm','A = ½ · a · a · sin 60° = ¼√3 · a², also a² = 36 und a = 6 cm',['A = ½ · a · a · sin 60°']]])]))
# ================= 2 Exponential- und Logarithmusfunktionen =================
k=Koord(-4,6,-4,6,u=32);k.s((-3.8,-3.8),(5.8,5.8),c='#8b969b',w=2,e=STRICH).f(lambda x:2**x,name='y = 2ˣ',bei=1.2,dx=-40,dy=-14).f(lambda x:log(2,x),ROT,a=.0665,name='y = log_2 x',bei=4.2,dx=10,dy=30).t(4.9,5.5,'y = x',14,'#5b6469')
k.bild('m1-2a')
k=Koord(-6,6,-5,6,u=30);k.f(lambda x:2**(x-1)-3,name='f',bei=3.6,dx=-14).f(lambda x:log(2,x+4)-1,ROT,a=-3.94,name='g',bei=5.2,dy=-14).s((-6,-3),(6,-3),c=BLAU,w=2,e=STRICH).s((-4,-5),(-4,6),c=ROT,w=2,e=STRICH)
b2b=k.bild('m1-2b','Koordinatensystem mit den Graphen f und g. f nähert sich der waagrechten Geraden y = −3, g nähert sich der senkrechten Geraden x = −4.')
z_=lambda t:50*.5**(t/8);x_s=-2+W(33);gl(log(2,x_s+3)-1,-log(2,x_s+1)+4)
K.append(dict(titel='Exponential und Logarithmus',bild='bilder/pruefung/k-m1-2.svg',info='Graphen, Gleichungen, Umkehrfunktion, Wachstum',material=TR,
start='Diese Funktionen gehören zusammen wie zwei Seiten einer Münze. Du liest Graphen, löst Gleichungen, bildest Umkehrfunktionen und rechnest mit Wachstum.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,neben=True,bild='bilder/pruefung/m1-2a.svg',alt='Die Graphen von y = 2 hoch x und y = log zur Basis 2 von x. Sie liegen spiegelbildlich zur Geraden y = x.',text=['<b>y = a · b<sup>x + c</sup> + d</b> nähert sich der waagrechten Geraden y = d. Für x darf man alles einsetzen.','<b>y = log<sub>b</sub> (x + c) + d</b> nähert sich der senkrechten Geraden x = −c. Die Klammer muss größer als 0 sein.','<b>Umkehrfunktion:</b> x und y vertauschen, dann nach y auflösen. Aus 2<sup>y</sup> = x wird y = log₂ x.','<b>Logarithmen zusammenfassen:</b> log₂ a + log₂ b = log₂ (a · b)']),
dict(art='aufgaben',titel='Graphen und Gleichungen',min=8,info='<b>Angabe:</b> f: y = 2<sup>x − 1</sup> − 3 und g: y = log₂ (x + 4) − 1',aufgaben=[
 [b2b+'Welche Gerade ist die Asymptote des Graphen zu f?',['*y = −3','x = −3','y = 1','x = 1'],'2<sup>x − 1</sup> wird für kleine x fast 0. Dann bleibt y = −3 übrig.',['Welcher Geraden kommt der blaue Graph links immer näher?']],
 [b2b+'Welche Wertemenge hat f?',['*y > −3','y ≥ −3','y < −3','alle reellen Zahlen'],'2<sup>x − 1</sup> ist immer größer als 0, also ist y immer größer als −3.',['Wird die Asymptote jemals erreicht?']],
 [b2b+'Der Punkt P(4 | y) liegt auf dem Graphen zu f. Wie groß ist y?','§5','y = 2³ − 3 = 8 − 3 = 5',['Setz x = 4 ein.']],
 [b2b+'Wo schneidet der Graph zu f die x-Achse?',ca(1+log(2,3)),f'2<sup>x − 1</sup> = 3, also x − 1 = log₂ 3 und x = {g2(1+log(2,3))}',['Setz y = 0 und bring die 3 auf die andere Seite.','2<sup>x − 1</sup> = 3. Jetzt hilft der Logarithmus.']],
 [b2b+'Welche Definitionsmenge hat g?',['*x > −4','x ≥ −4','x > 4','x < −4'],'x + 4 muss größer als 0 sein, also x > −4.',['Den Logarithmus gibt es nur von positiven Zahlen.']],
 [b2b+'Wo schneidet der Graph zu g die x-Achse?','§-2','log₂ (x + 4) = 1, also x + 4 = 2 und x = −2',['Setz y = 0: log₂ (x + 4) = 1']]]),
dict(art='aufgaben',titel='Gleichungen lösen',min=9,info='Bring zuerst die Potenz oder den Logarithmus allein auf eine Seite. Runde auf zwei Stellen nach dem Komma.',aufgaben=[
 ['Löse 3<sup>x + 2</sup> − 5 = 40.',ca(log(3,45)-2),f'3<sup>x + 2</sup> = 45, also x + 2 = log₃ 45 und x = {g2(log(3,45)-2)}',['Zuerst + 5 auf beiden Seiten.','x + 2 = log₃ 45']],
 ['Löse 2 · 1,5<sup>x − 1</sup> = 20.',ca(1+log(1.5,10)),f'1,5<sup>x − 1</sup> = 10, also x − 1 = log<sub>1,5</sub> 10 und x = {g2(1+log(1.5,10))}',['Teile zuerst durch 2.']],
 ['Löse log₄ (x + 6) + 1 = 3.','§10','log₄ (x + 6) = 2, also x + 6 = 4² = 16 und x = 10',['Zuerst − 1. Dann als Potenz schreiben: x + 6 = 4²']],
 ['Löse 3 · log₂ (3x − 1) = 9.','§3','log₂ (3x − 1) = 3, also 3x − 1 = 8 und x = 3',['Teile zuerst durch 3.']],
 ['Löse log₂ x + log₂ (x − 2) = 3.','§4','log₂ (x · (x − 2)) = 3, also x² − 2x = 8 und x = 4 oder x = −2. Für x = −2 gibt es log₂ x nicht. Also x = 4',['Fasse zusammen: log₂ (x · (x − 2)) = 3','x² − 2x = 8 hat zwei Lösungen. Eine davon darf man nicht einsetzen.']]]),
dict(art='aufgaben',titel='Umkehrfunktion',min=6,info='Vertausche x und y und löse dann nach y auf.',aufgaben=[
 ['Welche Umkehrfunktion hat f: y = 2<sup>x</sup> − 3?',['*y = log₂ (x + 3)','y = log₂ x + 3','y = log₂ (x − 3)','y = 2^(−x) + 3'],'x = 2<sup>y</sup> − 3, also 2<sup>y</sup> = x + 3 und y = log₂ (x + 3)',['x = 2<sup>y</sup> − 3. Bring zuerst die 3 auf die andere Seite.']],
 ['Welche Umkehrfunktion hat g: y = log₂ (x − 1)?','§y=2^x+1','x = log₂ (y − 1), also y − 1 = 2<sup>x</sup> und y = 2<sup>x</sup> + 1',['x = log₂ (y − 1). Schreib das als Potenz: 2<sup>x</sup> = …']],
 ['P(3 | 5) liegt auf dem Graphen von f: y = 2<sup>x</sup> − 3. Welcher Punkt liegt dann auf dem Graphen der Umkehrfunktion?','§(5|3)','Beim Umkehren werden die Koordinaten vertauscht: (5 | 3)',['x und y tauschen ihre Plätze.']],
 ['Welche Umkehrfunktion hat h: y = 2<sup>x − 1</sup> + 4?','§y=log2(x-4)+1','x = 2<sup>y − 1</sup> + 4, also y − 1 = log₂ (x − 4) und y = log₂ (x − 4) + 1',['x − 4 = 2<sup>y − 1</sup>','y − 1 = log₂ (x − 4)']]]),
dict(art='aufgaben',titel='Wachstum und Zerfall',min=7,info='<b>Angabe:</b> Jod-131 hat eine Halbwertszeit von 8 Tagen. Am Anfang sind es 50 mg. Nach t Tagen sind noch m = 50 · 0,5<sup>t : 8</sup> mg übrig.',aufgaben=[
 ['Wie viel Jod ist nach 24 Tagen noch da?','§6,25|mg','24 Tage sind drei Halbwertszeiten: 50 → 25 → 12,5 → 6,25 mg',['Wie viele Halbwertszeiten sind 24 Tage?']],
 ['Wie viel Jod ist nach 30 Tagen noch da?',ca(z_(30),'mg'),f'50 · 0,5<sup>30 : 8</sup> = {g2(z_(30))} mg',['Setz t = 30 ein. Der ganze Bruch 30 : 8 gehört in den Exponenten.']],
 ['Nach wie vielen Tagen sind es nur noch 10 mg?',ca(8*log(2,5),'Tage'),f'0,5<sup>t : 8</sup> = 0,2, also t : 8 = log<sub>0,5</sub> 0,2 und t = {g2(8*log(2,5))} Tage',['Teile zuerst durch 50.','t : 8 = log<sub>0,5</sub> 0,2']],
 ['Um wie viel Prozent wird es jeden Tag weniger?',ca((1-.5**(1/8))*100,'%'),f'0,5<sup>1 : 8</sup> = {de(.5**(1/8),4)}. Es bleiben also {g2(.5**(1/8)*100)} %, weg sind {g2((1-.5**(1/8))*100)} %',['Mit welcher Zahl wird jeden Tag malgenommen? Setz t = 1 ein.']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=8,info='<b>Angabe:</b> Der Graph zu f: y = log₂ (x + 3) − 1 wird an der x-Achse gespiegelt und dann mit dem Vektor (2 | 3) verschoben. So entsteht der Graph zu h.',aufgaben=[
 ['Welche Gleichung hat der gespiegelte Graph?',['*y = −log₂ (x + 3) + 1','y = −log₂ (x + 3) − 1','y = log₂ (−x + 3) − 1','y = log₂ (x + 3) + 1'],'Beim Spiegeln an der x-Achse wechselt der ganze Term das Vorzeichen: −(log₂ (x + 3) − 1)',['y wird zu −y. Setz eine Klammer um den ganzen Term.']],
 ['Welche Gleichung hat h?',['y = −log₂ (x + 5) + 4','*y = −log₂ (x + 1) + 4','y = −log₂ (x + 1) − 2','y = log₂ (x + 1) + 4'],'Um 2 nach rechts: x wird zu x − 2, also x − 2 + 3 = x + 1. Um 3 nach oben: 1 + 3 = 4',['Nach rechts verschieben heißt: x durch x − 2 ersetzen.']],
 ['Welche Definitionsmenge hat h?',['*x > −1','x > −3','x > 1','x < −1'],'x + 1 > 0, also x > −1',['Was darf in der Klammer eines Logarithmus stehen?']],
 ['Die Graphen zu f und h schneiden sich in T. Berechne die x-Koordinate von T.',ca(x_s),f'log₂ (x + 3) − 1 = −log₂ (x + 1) + 4 führt zu log₂ ((x + 3)(x + 1)) = 5 und x² + 4x − 29 = 0. Größer als −1 ist nur x = {g2(x_s)}',['Bring beide Logarithmen auf eine Seite und fasse zusammen.','(x + 3)(x + 1) = 2⁵ = 32']],
 ['Berechne die y-Koordinate von T.',ca(log(2,x_s+3)-1),f'y = log₂ ({g2(x_s)} + 3) − 1 = {g2(log(2,x_s+3)-1)}',['Setz x in f ein.']]]),
dict(art='aufgaben',titel='Noch mehr Potenzen',zusatz='Für Schnelle',info='Manchmal hilft ein Ersatz: Setz u = 2<sup>x</sup>.',aufgaben=[
 ['Löse 4<sup>x</sup> − 6 · 2<sup>x</sup> + 8 = 0. Es gibt zwei Lösungen.','§1;2','Mit u = 2<sup>x</sup> ist u² − 6u + 8 = 0, also u = 2 oder u = 4 und x = 1 oder x = 2.',['4<sup>x</sup> = (2<sup>x</sup>)² = u²']],
 ['Ein Kapital wächst jedes Jahr um 3 %. Nach wie vielen Jahren hat es sich verdoppelt?',ca(log(1.03,2),'Jahre'),f'1,03<sup>n</sup> = 2, also n = log<sub>1,03</sub> 2 = {g2(log(1.03,2))} Jahre',['Das Startkapital ist egal: 1,03<sup>n</sup> = 2']],
 ['Eine Funktion y = a · b<sup>x</sup> geht durch (0 | 3) und (2 | 12). Wie groß ist b?','§2','a = 3 und 3 · b² = 12, also b² = 4 und b = 2',['Setz x = 0 ein, dann kennst du a.']]])]))

for n in ('b','c','d'):
    try:q=open(f'/home/claude/ap_m1{n}.py').read()
    except FileNotFoundError:continue
    exec(q)
datei('/home/claude/lernwebseite/pruefung-m1.js','PRUEFUNG_M1','Prüfungstraining Mathematik I. Jede Aufgabe: [Frage, Lösung, Lösungsweg, Tipps]. Wie Lösungen aussehen dürfen, steht oben in fragen.js und antworten.js.',K)

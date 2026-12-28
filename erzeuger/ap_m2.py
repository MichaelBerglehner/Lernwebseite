# Pruefungstraining Mathematik II/III: erzeugt pruefung-m2.js und die Zeichnungen in bilder/pruefung/
import sys,math;sys.path.insert(0,'/home/claude')
from apbild import *
from apjs import datei
sin=lambda g:math.sin(math.radians(g));cos=lambda g:math.cos(math.radians(g));tan=lambda g:math.tan(math.radians(g));asin=lambda x:math.degrees(math.asin(x));acos=lambda x:math.degrees(math.acos(x));atan=lambda x:math.degrees(math.atan(x));pi=math.pi;W=math.sqrt
U=lambda s:f'<span class="ueber">{s}</span>'      # Laenge einer Strecke
g2=lambda x:de(x,2,True)                            # auf zwei Stellen gerundet
ca=lambda x,e='':f'§≈{x:.2f}'.replace('.',',')+(f'|{e}' if e else '')
PF='Formelsammlung, Papier und Stift. Kein Taschenrechner!';TR='Formelsammlung, Taschenrechner, Geodreieck, Papier und Stift'
K=[]
# ================= 1 Teil A: Geraden und Parabeln =================
k=Koord(-3,6,-4,5);k.f(lambda x:(x-2)**2-3,name='p',bei=4.55,dx=17).p(2,-3,'S(2 | −3)',-38,19);k.s((2,-3),(3,-3),(3,-2),c=ORANGE,w=3).t(2.55,-3.5,'1',14,ORANGE).t(3.28,-2.62,'a',15,ORANGE).p(0,1,'c = 1',34,-3)
b1a=k.bild('m2-1a','Parabel mit Scheitel S(2 | −3), einem Schritt nach rechts und einem Schritt nach oben')
k=Koord(-4,6,-5,5);k.f(lambda x:(x-1)**2-4,name='p',bei=-1.72,dx=-15).f(lambda x:.5*x+2,ROT,name='g',bei=-3.6,dy=-14)
b1b=k.bild('m2-1b','Koordinatensystem mit der nach oben geöffneten Parabel p und der steigenden Geraden g')
k=Koord(-6,4,-5,5);k.f(lambda x:-.5*(x+1)**2+4,GRUEN,name='q',bei=2.6,dx=16,dy=6)
b1c=k.bild('m2-1c','Koordinatensystem mit der nach unten geöffneten Parabel q')
K.append(dict(titel='Teil A: Geraden und Parabeln',bild='bilder/pruefung/k-m2-1.svg',info='Ablesen, umformen, Gleichungen aufstellen',material=PF,
start='In Teil A geht es fast immer auch um Parabeln und Geraden. Hier übst du alles, was dabei vorkommt, ohne Taschenrechner.',schritte=[
dict(art='lies',titel='Das hilft dir',min=3,neben=True,bild='bilder/pruefung/m2-1a.svg',alt='Parabel mit Scheitel S(2 | −3)',text=['<b>Scheitelform:</b> y = a(x − x<sub>S</sub>)² + y<sub>S</sub>. Den Scheitel S(x<sub>S</sub> | y<sub>S</sub>) liest du direkt ab. Achte auf das Minus in der Klammer.','<b>Den Faktor a ablesen:</b> Geh vom Scheitel 1 nach rechts. So viel, wie es dann bis zur Parabel nach oben geht, ist a. Geht es nach unten, ist a negativ.','<b>Allgemeine Form:</b> y = ax² + bx + c. Bei c schneidet die Parabel die y-Achse.','<b>Gerade:</b> y = mx + t mit der Steigung m und dem y-Achsenabschnitt t.']),
dict(art='aufgaben',titel='Aus dem Graphen ablesen',min=8,info='Lies die Punkte genau ab. In der Prüfung liegen sie auf den Gitterpunkten.',aufgaben=[
 [b1b+'Wo liegt der Scheitel der Parabel p?',['*S(1 | −4)','S(−4 | 1)','S(−1 | −4)','S(1 | 4)'],'Der tiefste Punkt liegt bei x = 1 und y = −4. Zuerst kommt immer die x-Koordinate.',['Such den tiefsten Punkt der Parabel. Geh von dort senkrecht zur x-Achse.']],
 [b1b+'Geh vom Scheitel 1 nach rechts. Wie groß ist der Faktor a?','§1','Von S(1 | −4) kommst du zu (2 | −3). Es geht 1 nach oben, also a = 1.',['Der Punkt neben dem Scheitel hat die x-Koordinate 2. Welche y-Koordinate liest du ab?']],
 [b1b+'Gib die Gleichung von p an.','§y=(x-1)²-4','Scheitelform mit S(1 | −4) und a = 1: y = (x − 1)² − 4',['Setz S in y = a(x − x<sub>S</sub>)² + y<sub>S</sub> ein. a = 1 schreibt man nicht hin.']],
 [b1b+'Welche Wertemenge hat p?',['*y ≥ −4','y ≤ −4','y ≥ 1','x ≥ 1'],'Die Parabel ist nach oben offen. Der kleinste y-Wert ist der vom Scheitel, also −4.',['Welche y-Werte kommen vor? Wo ist der kleinste?']],
 [b1b+'Lies die Steigung der Geraden g ab.','§0,5','Von (0 | 2) geht es 2 nach rechts und 1 nach oben: m = 1 : 2 = 0,5',['Such zwei Gitterpunkte auf der Geraden, zum Beispiel (0 | 2) und (2 | 3).']],
 [b1b+'Gib die Gleichung von g an.','§y=0,5x+2','m = 0,5 und t = 2, also y = 0,5x + 2',['t ist die Stelle, an der g die y-Achse schneidet.']]]),
dict(art='aufgaben',titel='Nach unten geöffnet',min=4,info='Jetzt ist die Parabel breiter und nach unten offen. Lies wieder zuerst den Scheitel ab.',aufgaben=[
 [b1c+'Vom Scheitel S(−1 | 4) geht es 2 nach rechts und 2 nach unten bis zur Parabel. Wie groß ist a?','§-0,5','Setz den Punkt (1 | 2) ein: 2 = a · (1 + 1)² + 4, also −2 = 4a und a = −0,5.',['Setz den Punkt (1 | 2) in y = a(x + 1)² + 4 ein.','2 = a · 4 + 4. Löse nach a auf.']],
 [b1c+'Gib die Gleichung von q an.','§y=-0,5(x+1)²+4','y = −0,5(x + 1)² + 4. In der Klammer steht +, weil x<sub>S</sub> = −1 ist.',['x − (−1) ist dasselbe wie x + 1.']]]),
dict(art='aufgaben',titel='Von einer Form in die andere',min=10,info='Binomische Formeln: (a + b)² = a² + 2ab + b² und (a − b)² = a² − 2ab + b²',aufgaben=[
 ['Bring y = (x − 3)² − 4 in die allgemeine Form.','§term:x²-6x+5','(x − 3)² = x² − 6x + 9, also y = x² − 6x + 9 − 4 = x² − 6x + 5',['Löse zuerst nur die Klammer auf: (x − 3)² = x² − 6x + …','Ziehe danach die 4 ab.']],
 ['Bring y = −2(x + 1)² + 5 in die allgemeine Form.','§term:-2x²-4x+3','(x + 1)² = x² + 2x + 1. Mal −2: −2x² − 4x − 2. Dann + 5: y = −2x² − 4x + 3',['Zuerst die Klammer ausrechnen, dann mit −2 malnehmen, zum Schluss 5 addieren.']],
 ['Jetzt rückwärts: Welche Zahl macht aus x² + 6x + ☐ eine binomische Formel?','§9','Die Hälfte von 6 ist 3 und 3² = 9: x² + 6x + 9 = (x + 3)²',['Halbiere die Zahl vor dem x und quadriere das Ergebnis.']],
 ['Es gilt y = x² + 6x + 4 = (x + 3)² + ☐. Welche Zahl gehört in das Kästchen?','§-5','(x + 3)² = x² + 6x + 9. Du brauchst aber nur + 4, also 4 − 9 = −5.',['Du hast 9 ergänzt. Wie kommst du von 9 zu 4?']],
 ['Wo liegt der Scheitel von y = 0,5x² − 2x − 1?',['*S(2 | −3)','S(−2 | −3)','S(2 | −1)','S(4 | −1)'],'0,5(x² − 4x) − 1 = 0,5(x² − 4x + 4) − 2 − 1 = 0,5(x − 2)² − 3',['Klammere zuerst 0,5 aus: 0,5(x² − 4x) − 1','Ergänze in der Klammer 4. Wie viel hast du damit wirklich dazugezählt?']]]),
dict(art='ordnen',titel='Welche Wertemenge?',min=4,info='Schau auf das Vorzeichen von a und auf den Scheitel.',gruppen=['y ≥ 3','y ≤ 3','y ≥ −3'],dinge=[['y = 2(x − 1)² + 3',0],['y = −x² + 3',1],['y = 0,5(x + 3)² − 3',2],['y = 4x² + 3',0],['y = −0,25(x − 3)² + 3',1],['y = x² − 3',2]],hilfe=['a positiv: Die Parabel ist nach oben offen, der Scheitel ist der tiefste Punkt.']),
dict(art='aufgaben',titel='Gleichungen aufstellen',min=9,info='Setz die Punkte in die passende Form ein und rechne aus, was noch fehlt.',aufgaben=[
 ['Eine Parabel hat den Scheitel S(1 | 2) und geht durch P(3 | 10). Wie groß ist a?','§2','10 = a · (3 − 1)² + 2, also 8 = 4a und a = 2',['Setz S und P in die Scheitelform ein: 10 = a(3 − 1)² + 2']],
 ['Eine nach unten geöffnete Normalparabel hat den Scheitel S(−4 | 1). Gib ihre Gleichung an.','§y=-(x+4)²+1','Normalparabel nach unten: a = −1. Also y = −(x + 4)² + 1',['Bei einer Normalparabel ist a = 1 oder a = −1.']],
 ['Eine Gerade geht durch A(−2 | 1) und B(4 | 4). Wie groß ist ihre Steigung?','§0,5','m = (4 − 1) : (4 − (−2)) = 3 : 6 = 0,5',['Unterschied der y-Werte geteilt durch Unterschied der x-Werte']],
 ['Gib die Gleichung der Geraden AB an.','§y=0,5x+2','1 = 0,5 · (−2) + t, also t = 2 und y = 0,5x + 2',['Setz A(−2 | 1) in y = 0,5x + t ein.']],
 ['Die Gerade h steht senkrecht auf AB und geht durch P(1 | 3). Gib ihre Gleichung an.','§y=-2x+5','m₁ · m₂ = −1, also m = −2. Mit P: 3 = −2 · 1 + t, also t = 5.',['Für senkrechte Geraden gilt m₁ · m₂ = −1.','m = −2. Setz jetzt P ein.']]]),
dict(art='aufgaben',titel='Wie in der Prüfung',min=6,info='<b>Angabe:</b> Die Parabel p hat die Gleichung y = −x² + bx + c. Die Punkte A(0 | −1) und B(4 | −1) liegen auf p.',aufgaben=[
 ['Setz A(0 | −1) ein. Wie groß ist c?','§-1','−1 = −0² + b · 0 + c, also c = −1',['Für x = 0 bleibt nur c übrig.']],
 ['Setz B(4 | −1) ein. Wie groß ist b?','§4','−1 = −16 + 4b − 1, also 4b = 16 und b = 4',['−1 = −(4²) + b · 4 − 1']],
 ['p hat also die Gleichung y = −x² + 4x − 1. Welchen y-Wert hat der Scheitel?','§3','A und B sind gleich hoch, also liegt der Scheitel genau in der Mitte bei x = 2: y = −4 + 8 − 1 = 3',['A und B liegen gleich hoch. Welche x-Koordinate hat dann der Scheitel?','Setz x = 2 in die Gleichung ein.']],
 ['Welche Wertemenge hat p?',['y ≥ 3','*y ≤ 3','y ≤ 2','y ≤ −1'],'Die Parabel ist nach unten offen, ihr höchster y-Wert ist 3.',[]]]),
dict(art='aufgaben',titel='Schnittpunkte ohne Taschenrechner',zusatz='Für Schnelle',info='Setz gleich und löse die Gleichung.',aufgaben=[
 ['Wo schneidet y = (x − 1)² − 4 die x-Achse? Gib beide x-Werte an.','§-1;3','(x − 1)² = 4, also x − 1 = 2 oder x − 1 = −2. Damit x = 3 oder x = −1.',['Setz y = 0 und zieh die Wurzel. Es gibt zwei Lösungen.']],
 ['Die Parabel y = x² − 2 und die Gerade y = x schneiden sich. Gib beide x-Werte an.','§-1;2','x² − 2 = x, also x² − x − 2 = 0 und (x − 2)(x + 1) = 0.',['Setz gleich: x² − x − 2 = 0','Welche zwei Zahlen ergeben mal −2 und plus −1?']],
 ['Für welchen Wert von k berührt die Parabel y = x² + k die Gerade y = 2x in genau einem Punkt?','§1','x² − 2x + k = 0 hat genau eine Lösung, wenn die Diskriminante 0 ist: 4 − 4k = 0, also k = 1.',['Berühren heißt: genau eine Lösung. Was muss für die Diskriminante gelten?']]])]))
# ================= 2 Teil A: Rechnen, Schaetzen, Begruenden =================
def silo():
    o=P('M0 330H440V362H0Z','#d9c79c',0)+P('M0 330H440','none',3)
    o+=P('M250 64V322Q250 338 318 338T386 322V64','#dfe8ee',4)+'<ellipse cx="318" cy="64" rx="68" ry="18" fill="#c3d2dc" stroke="#11181b" stroke-width="4"/>'+''.join(P(f'M250 {y}Q250 {y+16} 318 {y+16}T386 {y}','none',2.4,'#8fa3b0') for y in (140,220))
    # Person, 88 Pixel gross; Silo 264 hoch und 136 breit
    o+=kreis(150,254,12,'#f2c49b',3)+P('M138 270H162Q168 270 168 278V300H161V336H139V300H132V278Q132 270 138 270Z','#1766b0',3)+P('M150 306V336','none',2.4)+P('M139 251Q140 240 151 240 161 241 162 251 156 246 150 247 144 247 139 251Z','#4a2f1d',2)
    return speicher('m2-2a',440,362,o,'Ein Erwachsener steht neben einem runden Silo. Der Silo ist etwa dreimal so hoch wie der Mensch.')
b2a=silo()
k=Koord(-4,4,-3,3,40);k.s((-3,0),(0,-2),(3,0),(0,2),zu=True,f='#8ed6f855',c=BLAU).s((-3,0),(3,0),c=INK,w=2.2,e=STRICH).s((0,-2),(0,2),c=INK,w=2.2,e=STRICH);k.p(-3,0,'A',-14,-8).p(0,-2,'B',16,12).p(3,0,'C',14,-10).p(0,2,'D',16,-4)
b2b=k.bild('m2-2b','Viereck ABCD im Koordinatensystem mit A(−3 | 0), B(0 | −2), C(3 | 0) und D(0 | 2)')
b2c=baum('m2-2c',[('b','3/5',[('b','2/4'),('r','?')]),('r','2/5',[('b','3/4'),('r','1/4')])],alt='Baumdiagramm: 3/5 blau und 2/5 rot, danach 2/4 blau und Fragezeichen rot sowie 3/4 blau und 1/4 rot')
def pyr(name,ACx=6,BDx=4,hx=5,w=45,q=.5,punkt=None,alt='',fuss=.4,extra=None,titel=None):
    "Schraegbild einer Pyramide ueber einem Drachenviereck mit AC auf der Achse, M teilt AC im Verhaeltnis fuss"
    m=ACx*fuss;A,C=(0,0),(ACx,0);Bq,D=schraeg(m,-BDx/2,0,w,q),schraeg(m,BDx/2,0,w,q);M=(m,0);S=(m,hx)
    f=Figur(min(0,Bq[0]),max(ACx,D[0]),Bq[1],hx,30,30)
    f.s(A,D,C,w=2.4,e=STRICH).s(A,C,w=2.4,e=STRICH).s(Bq,D,w=2.4,e=STRICH).s(S,M,w=2.4,e=STRICH,c=ROT).s(S,D,w=2.4,e=STRICH).s(A,Bq,C).s(A,S,Bq).s(S,C)
    if extra:extra(f,A,Bq,C,D,M,S)
    f.p(*A,'A',-13,6).p(*Bq,'B',0,20).p(*C,'C',13,6).p(*D,'D',14,-6).p(*S,'S',0,-10).p(*M,'M',13,-7)
    return f.bild(name,alt)
b2d=pyr('m2-2d',alt='Schrägbild einer Pyramide mit der Diagonalen AC auf der Schrägbildachse und der Höhe MS')
K.append(dict(titel='Teil A: Rechnen und Schätzen',bild='bilder/pruefung/k-m2-2.svg',info='Terme, Schätzaufgabe, Pythagoras, Raute, Baumdiagramm',material=PF,
start='Teil A ist bunt gemischt: ein Term, eine Schätzaufgabe, eine kleine Begründung, ein Baumdiagramm. Hier kommt von allem etwas.',schritte=[
dict(art='lies',titel='So holst du in Teil A Punkte',min=2,text=['Du hast <b>35 Minuten</b> und keinen Taschenrechner. Die Zahlen sind so gewählt, dass du sie im Kopf oder schriftlich schaffst.','Rechne beim Schätzen mit einfachen Zahlen: <b>π ≈ 3</b> genügt.','Schreib jeden Zwischenschritt auf. Auch wenn das Ergebnis nicht stimmt, bekommst du dafür Punkte.','Kommst du bei einer Aufgabe nicht weiter, nimm die nächste und komm am Ende zurück.']),
dict(art='aufgaben',titel='Terme und Gleichungen',min=9,info='Alles ohne Taschenrechner. Achte auf Vorzeichen vor Klammern.',aufgaben=[
 ['Vereinfache: (x − 2)² − (x + 1)(x − 1)','§term:-4x+5','x² − 4x + 4 − (x² − 1) = x² − 4x + 4 − x² + 1 = −4x + 5',['(x − 2)² = x² − 4x + 4 und (x + 1)(x − 1) = x² − 1','Das Minus vor der Klammer dreht beide Vorzeichen um.']],
 ['Löse die Gleichung: 2(x − 3) = 5x + 9','§-5','2x − 6 = 5x + 9, also −3x = 15 und x = −5',['Löse zuerst die Klammer auf. Bring dann alle x auf eine Seite.']],
 ['Löse die Gleichung: x² − 5x + 6 = 0. Gib beide Lösungen an.','§2;3','x = (5 ± √(25 − 24)) : 2 = (5 ± 1) : 2, also x = 3 oder x = 2',['Setz a = 1, b = −5 und c = 6 in die Lösungsformel ein.','Unter der Wurzel steht 25 − 24 = 1.']],
 ['Berechne: 3 · 10⁴ · 2 · 10⁻²','§600','3 · 2 · 10⁴⁻² = 6 · 10² = 600',['Zahlen zusammen, Zehnerpotenzen zusammen: Exponenten addieren.']],
 ['Welche Zahl ist gleich √50 + √8?',['*7√2','√58','10√2','29'],'√50 = √(25 · 2) = 5√2 und √8 = √(4 · 2) = 2√2, zusammen 7√2.',['Zieh aus 50 und aus 8 eine Quadratzahl heraus.']],
 ['Ein Preis steigt um 20 % und sinkt danach um 20 %. Wie viel Prozent vom alten Preis sind es am Ende?','§96|%','1,2 · 0,8 = 0,96, also 96 %. Der Preis ist etwas niedriger als am Anfang.',['Rechne mit 100 €: Zuerst 20 % dazu, dann 20 % vom neuen Preis weg.']]]),
dict(art='aufgaben',titel='Schätzen mit Bild',min=8,info='<b>Angabe:</b> Schätze, wie viele Liter in den Silo passen. Du musst zeigen, wie du auf die Größen kommst.',aufgaben=[
 [b2a+'Was nimmst du als Vergleich?',['*den Erwachsenen, etwa 1,8 m groß','den Erwachsenen, etwa 2,5 m groß','die Bildbreite, etwa 1 m'],'Ein Erwachsener ist etwa 1,8 m groß. Das ist der Maßstab für das ganze Bild.',['Von welcher Sache im Bild kennst du die Größe?']],
 [b2a+'Der Silo ist etwa dreimal so hoch wie der Mensch. Wie hoch ist er ungefähr?',['1,8 m','3,6 m','*5,4 m','18 m'],'3 · 1,8 m = 5,4 m',[]],
 [b2a+'Rechne mit gerundeten Werten: Radius 1,5 m, Höhe 5 m und π ≈ 3. Wie groß ist das Volumen?','§33,75|m³','V = r² · π · h ≈ 1,5² · 3 · 5 = 2,25 · 15 = 33,75',['V = r² · π · h','1,5² = 2,25. Dann mal 3 und mal 5.']],
 [b2a+'Runde auf 34 m³. Wie viele Liter sind das?','§34000|Liter','1 m³ = 1000 Liter, also 34 · 1000 = '+de(34000)+' Liter',['In einen Würfel mit 1 m Kantenlänge passen 1000 Liter.']]]),
dict(art='aufgaben',titel='Rechtwinklig oder nicht?',min=5,info='Der Satz des Pythagoras gilt auch umgekehrt: Stimmt a² + b² = c², dann ist das Dreieck rechtwinklig.',aufgaben=[
 ['Ein Dreieck hat die Seiten 9 cm, 12 cm und 15 cm. Ist es rechtwinklig?',['*ja, weil 9² + 12² = 15²','ja, weil 9 + 12 > 15','nein, weil 9 + 12 ≠ 15'],'81 + 144 = 225 = 15²',['Quadriere alle drei Seiten.']],
 ['Ein Dreieck hat die Seiten 5 cm, 7 cm und 9 cm. Ist es rechtwinklig?',['ja, weil 5² + 7² = 9²','*nein, weil 5² + 7² ≠ 9²','nein, weil 5 + 7 > 9'],'25 + 49 = 74, aber 9² = 81.',[]],
 ['Im Dreieck ABC gilt a² + b² = c². Wo liegt der rechte Winkel?',['bei A','bei B','*bei C'],'Der rechte Winkel liegt der längsten Seite gegenüber. Gegenüber von c liegt C.',['c ist die längste Seite. Welche Ecke liegt ihr gegenüber?']]]),
dict(art='aufgaben',titel='Begründen: Ist das eine Raute?',min=5,info='<b>Angabe:</b> Begründe, dass das Viereck ABCD eine Raute ist.',aufgaben=[
 [b2b+'Welche Begründung ist richtig und vollständig?',['*Die Diagonalen halbieren sich und stehen senkrecht aufeinander.','Die Diagonalen sind gleich lang.','Zwei Seiten sind parallel.','Alle Winkel sind gleich groß.'],'Beide Diagonalen schneiden sich in (0 | 0), werden dort halbiert und liegen auf den Achsen, die senkrecht aufeinander stehen.',['Schau dir die gestrichelten Diagonalen an. Wo schneiden sie sich?']],
 [b2b+'Wie groß ist der Flächeninhalt der Raute (in Flächeneinheiten)?','§12','A = ½ · e · f = ½ · 6 · 4 = 12',['A = ½ · e · f mit den Längen der Diagonalen']],
 ['Wann ist eine Raute sogar ein Quadrat?',['Wenn alle Seiten gleich lang sind','*Wenn sie einen rechten Winkel hat','Wenn sich die Diagonalen halbieren'],'Gleich lange Seiten hat jede Raute. Mit einem rechten Winkel sind alle vier Winkel 90° groß.',[]]]),
dict(art='aufgaben',titel='Baumdiagramm ergänzen',min=8,info='<b>Angabe:</b> In einer Schachtel liegen 3 blaue (b) und 2 rote (r) Stifte. Lea nimmt nacheinander zwei Stifte heraus und legt sie nicht zurück.',aufgaben=[
 [b2c+'Welche Wahrscheinlichkeit gehört an die Stelle des Fragezeichens?','§1/2','Ein blauer Stift ist weg. Von den 4 übrigen sind 2 rot: 2/4 = 1/2.',['Nach dem ersten Zug sind noch 4 Stifte da. Wie viele davon sind rot?']],
 [b2c+'Wie groß ist die Wahrscheinlichkeit, dass beide Stifte blau sind?','§3/10',f'Entlang des Pfads multiplizieren: {B(3,5)} · {B(2,4)} = {B(6,20)} = {B(3,10)}',['1. Pfadregel: Entlang eines Pfads wird multipliziert.']],
 [b2c+'Wie groß ist die Wahrscheinlichkeit für zwei verschiedene Farben?','§3/5',f'b-r und r-b: {B(3,5)} · {B(2,4)} + {B(2,5)} · {B(3,4)} = {B(6,20)} + {B(6,20)} = {B(12,20)} = {B(3,5)}',['Es gibt zwei Pfade: zuerst blau, dann rot. Und umgekehrt.','2. Pfadregel: Die Wahrscheinlichkeiten der Pfade werden addiert.']]]),
dict(art='aufgaben',titel='Schrägbild zeichnen',min=5,info='<b>Angabe:</b> Zeichne ein Schrägbild der Pyramide ABCDS. [AC] liegt auf der Schrägbildachse, q = 0,5 und ω = 45°.',aufgaben=[
 [b2d+'Die Diagonale BD ist in Wirklichkeit 8 cm lang und verläuft nach hinten. Wie lang zeichnest du sie?','§4|cm','Strecken nach hinten werden mit q multipliziert: 8 cm · 0,5 = 4 cm',['q sagt dir, wie stark Strecken nach hinten verkürzt werden.']],
 [b2d+'Die Höhe MS ist 7 cm lang. Wie lang zeichnest du sie?','§7|cm','Strecken nach oben und Strecken auf der Schrägbildachse bleiben gleich lang, also 7 cm.',[]],
 [b2d+'Welche Kanten zeichnest du gestrichelt?',['*die Kanten, die man von vorne nicht sieht','alle Kanten der Grundfläche','die Kanten zur Spitze'],'Verdeckte Kanten sind gestrichelt, hier [AD], [DC] und [DS].',[]]]),
dict(art='aufgaben',titel='Noch mehr aus Teil A',zusatz='Für Schnelle',aufgaben=[
 ['Wie viele zweistellige Zahlen kannst du aus den Ziffern 1, 2, 3, 4 und 5 bilden, wenn keine Ziffer doppelt vorkommt?','§20','Für die erste Stelle gibt es 5 Möglichkeiten, für die zweite noch 4: 5 · 4 = 20',['Wie viele Möglichkeiten hast du für die erste Ziffer? Wie viele bleiben für die zweite?']],
 ['Eine Kugel und ein Zylinder haben beide den Radius r. Der Zylinder ist 2r hoch. Welcher Bruchteil vom Zylindervolumen ist die Kugel?','§2/3','Zylinder: r²π · 2r = 2πr³. Kugel: 4/3 · πr³. Geteilt: 4/3 : 2 = 2/3',['Stell beide Volumenformeln auf und teile.']],
 ['Löse nach h auf: V = ⅓ · G · h. Was ist h?',['*3V : G','V : (3G)','G : (3V)','⅓ · V · G'],'Mal 3: 3V = G · h. Durch G: h = 3V : G',[]]])]))
exec(open('/home/claude/ap_m2b.py').read())
datei('/home/claude/lernwebseite/pruefung-m2.js','PRUEFUNG_M2','Prüfungstraining Mathematik II/III: Kacheln mit Schritten, Aufbau wie in stunde.js. Aufgabe = [Frage, Lösung, Lösungsweg, Tipps], siehe fragen.js.',K)

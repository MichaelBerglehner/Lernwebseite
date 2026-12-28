# ================= 3 Teil B: Zufall und Wachstum =================
from ort import *;b3a=baum('m2-3a',[('J','64 %',[('o','75 %'),('k','25 %')]),('M','?',[('o','85 %'),('k','15 %')])],alt='Baumdiagramm: Jungen 64 Prozent, Mädchen Fragezeichen, dahinter jeweils o für Licht in Ordnung und k für kaputt')
pk=.64*.25+.36*.15
k=Koord(-1,13,-1,11,30,zahlen=2);k.f(lambda x:40*1.15**x/20,GRUEN,a=0,name='',b=13)
# Wachstumskurve mit eigener Beschriftung: 1 Kaestchen = 1 Woche und 20 m²
def algen():
    b,h=430,340;X=lambda x:52+x*28;Y=lambda y:296-y*1.05;o=''.join(P(f'M{X(i)} {Y(0)}V{Y(250)}','none',1.2,'#c7d9ea') for i in range(0,13))+''.join(P(f'M{X(0)} {Y(j)}H{X(12.6)}','none',1.2,'#c7d9ea') for j in range(0,251,50))
    o+=P('M'+'L'.join(f'{X(i/10):.1f} {Y(40*1.15**(i/10)):.1f}' for i in range(0,126)),'none',4,GRUEN)+P(f'M{X(0)} {Y(200)}H{X(12.6)}','none',2.6,ROT,STRICH)
    o+=P(f'M{X(0)-6} {Y(0)}H{X(12.9)}M{X(12.9)-9} {Y(0)-6}L{X(12.9)} {Y(0)} {X(12.9)-9} {Y(0)+6}M{X(0)} {Y(0)+6}V{Y(262)}M{X(0)-6} {Y(262)+9}L{X(0)} {Y(262)} {X(0)+6} {Y(262)+9}','none',2.6)
    o+=''.join(text(X(i),Y(0)+19,str(i),12.5) for i in range(2,13,2))+''.join(text(X(0)-8,Y(j)+4.5,str(j),12.5,anchor=1) for j in range(50,251,50))+text(X(12.4),Y(0)+36,'Wochen',13,anchor=1)+text(X(0)+10,Y(262)+8,'Fläche in m²',13,anchor=0)
    return speicher('m2-3b',b,h,o,'Wachstumskurve: Die Algenfläche beginnt bei 40 Quadratmetern und wächst immer schneller. Eine rote Linie markiert 200 Quadratmeter.')
b3b=algen();q1=1.15;w200=math.log(5)/math.log(q1);h2=math.log(.5)/math.log(.88);j1000=math.log(1000/3200)/math.log(.82);q4=(1500/3200)**.25
K.append(dict(titel='Teil B: Zufall und Wachstum',bild='bilder/pruefung/k-m2-3.svg',info='Baumdiagramm mit Prozent, Wachstum und Zerfall',material=TR,
start='Die beiden kürzeren Aufgaben in Teil B drehen sich oft um ein Baumdiagramm und um Wachstum. Hier rechnest du beides mit dem Taschenrechner durch.',schritte=[
dict(art='lies',titel='Das brauchst du',min=3,text=['<b>Pfadregeln:</b> Entlang eines Pfads multiplizieren. Mehrere passende Pfade addieren. An jeder Verzweigung ergeben die Wahrscheinlichkeiten zusammen 100 %.','<b>Wachstum in Prozent:</b> y = y₀ · q<sup>x</sup>. Bei 15 % Zunahme ist q = 1 + 0,15 = 1,15. Bei 15 % Abnahme ist q = 1 − 0,15 = 0,85.','<b>Nach x auflösen:</b> Aus q<sup>x</sup> = 5 wird x = log 5 : log q.','<b>Runden:</b> Rechne im Taschenrechner mit allen Stellen weiter und runde erst am Ende auf zwei Stellen nach dem Komma.']),
dict(art='aufgaben',titel='Fahrradkontrolle',min=10,info='<b>Angabe:</b> Bei einer Fahrradkontrolle gehören 64 % der Räder Jungen (J), der Rest Mädchen (M). Bei 25 % der Jungenräder und bei 15 % der Mädchenräder ist das Licht kaputt (k).',aufgaben=[
 [b3a+'Wie groß ist der Anteil der Mädchenräder?','§36|%','100 % − 64 % = 36 %',['Die beiden Äste ergeben zusammen 100 %.']],
 [b3a+'Wie viel Prozent aller Räder sind Jungenräder mit kaputtem Licht?','§16|%','0,64 · 0,25 = 0,16 = 16 %',['Pfad J und k: Multipliziere 0,64 und 0,25.']],
 [b3a+'Mit welcher Wahrscheinlichkeit ist das Licht bei einem zufällig gewählten Rad kaputt?',ca(100*pk,'%'),f'0,64 · 0,25 + 0,36 · 0,15 = 0,16 + 0,054 = 0,214 = {g2(100*pk)} %',['Es gibt zwei Pfade, die mit k enden.','0,64 · 0,25 + 0,36 · 0,15']],
 [b3a+'Es werden 350 Räder kontrolliert. Mit etwa wie vielen kaputten Lichtern ist zu rechnen?','§75','350 · 0,214 = 74,9, also rund 75',['Multipliziere die Anzahl mit der Wahrscheinlichkeit. Runde auf eine ganze Zahl.']]]),
dict(art='aufgaben',titel='Algen im See',min=12,info='<b>Angabe:</b> Eine Algenfläche ist am Anfang 40 m² groß. Sie wächst jede Woche um 15 %. x ist die Zahl der Wochen, y die Fläche in m².',aufgaben=[
 [b3b+'Mit welchem Faktor q wächst die Fläche jede Woche?','§1,15','q = 1 + 15/100 = 1,15',['Nach einer Woche sind es 115 % der alten Fläche.']],
 [b3b+'Gib die Gleichung der Funktion an.','§y=40·1,15^x','y = 40 · 1,15<sup>x</sup>. Der Anfangswert steht vorne, der Faktor wird mit x hoch genommen.',['y = Anfangswert · Faktor hoch x']],
 [b3b+'Wie groß ist die Fläche nach 6 Wochen? Runde auf zwei Stellen nach dem Komma.',ca(40*q1**6,'m²'),f'y = 40 · 1,15⁶ = {g2(40*q1**6)}',['Setz x = 6 ein. Im Taschenrechner: 40 · 1,15 hoch 6']],
 [b3b+'Nach wie vielen ganzen Wochen sind es zum ersten Mal mehr als 200 m²?','§12|Wochen',f'40 · 1,15<sup>x</sup> = 200, also 1,15<sup>x</sup> = 5 und x = log 5 : log 1,15 ≈ {g2(w200)}. Nach 12 vollen Wochen sind es zum ersten Mal mehr.',['Teile 200 durch 40: 1,15<sup>x</sup> = 5','x = log 5 : log 1,15. Überleg dann, ob du auf- oder abrunden musst.']],
 [b3b+'Um wie viel Prozent ist die Fläche nach 4 Wochen insgesamt gewachsen?',ca(100*(q1**4-1),'%'),f'1,15⁴ = {de(q1**4,4)}, also sind es {g2(100*q1**4)} % der Anfangsfläche. Zuwachs: {g2(100*(q1**4-1))} %. Einfach 4 · 15 % zu rechnen, wäre falsch.',['Berechne zuerst 1,15⁴.','Zieh 1 ab (das ist die Anfangsfläche) und rechne in Prozent um.']]]),
dict(art='aufgaben',titel='Luftdruck in den Bergen',min=9,info='<b>Angabe:</b> Auf Meereshöhe beträgt der Luftdruck etwa 1013 hPa. Mit jedem Kilometer Höhe sinkt er um etwa 12 %. x ist die Höhe in km.',aufgaben=[
 ['Mit welchem Faktor q ändert sich der Luftdruck pro Kilometer?','§0,88','q = 1 − 0,12 = 0,88',['Es bleiben 88 % übrig.']],
 ['Wie hoch ist der Luftdruck auf der Zugspitze, also in rund 3 km Höhe?',ca(1013*.88**3,'hPa'),f'y = 1013 · 0,88³ = {g2(1013*.88**3)}',['y = 1013 · 0,88<sup>x</sup> mit x = 3']],
 ['In welcher Höhe ist der Luftdruck nur noch halb so groß?',ca(h2,'km'),f'0,88<sup>x</sup> = 0,5, also x = log 0,5 : log 0,88 = {g2(h2)}',['Die Hälfte heißt: 0,88<sup>x</sup> = 0,5','x = log 0,5 : log 0,88']]]),
dict(art='aufgaben',titel='Jetzt allein',min=8,info='<b>Angabe:</b> Ein E-Bike kostet neu 3200 €. Es verliert jedes Jahr 18 % an Wert.',aufgaben=[
 ['Wie viel ist es nach 5 Jahren noch wert?',ca(3200*.82**5,'€'),f'y = 3200 · 0,82⁵ = {g2(3200*.82**5)}',['q = 1 − 0,18']],
 ['Nach wie vielen vollen Jahren ist es zum ersten Mal weniger als 1000 € wert?','§6|Jahre',f'0,82<sup>x</sup> = 1000 : 3200 = 0,3125, also x = log 0,3125 : log 0,82 ≈ {g2(j1000)}. Also nach 6 Jahren.',['3200 · 0,82<sup>x</sup> = 1000. Teile zuerst durch 3200.']],
 ['Ein anderes E-Bike für 3200 € ist nach 4 Jahren noch 1500 € wert. Um wie viel Prozent sinkt der Wert jedes Jahr?',ca(100*(1-q4),'%'),f'q⁴ = 1500 : 3200 = 0,46875, also q = ⁴√0,46875 ≈ {de(q4,4)}. Der Wert sinkt um {g2(100*(1-q4))} %.',['3200 · q⁴ = 1500. Löse zuerst nach q⁴ auf.','Zieh die vierte Wurzel. Dann ist der Verlust 1 − q.']]]),
dict(art='aufgaben',titel='Noch eine Kontrolle',zusatz='Für Schnelle',info='<b>Angabe:</b> Bei 21,4 % aller Räder ist das Licht kaputt. 16 % aller Räder sind Jungenräder mit kaputtem Licht.',aufgaben=[
 ['Ein Rad hat ein kaputtes Licht. Mit welcher Wahrscheinlichkeit gehört es einem Jungen?',ca(100*.16/pk,'%'),f'16 von 21,4 Prozent: 0,16 : 0,214 = {de(.16/pk,4)} = {g2(100*.16/pk)} %',['Du betrachtest nur noch die Räder mit kaputtem Licht. Welcher Teil davon sind Jungenräder?']],
 ['Zwei Räder werden zufällig ausgewählt. Mit welcher Wahrscheinlichkeit ist bei beiden das Licht in Ordnung? Rechne mit 78,6 % für jedes Rad.',ca(100*.786**2,'%'),f'0,786 · 0,786 = {de(.786**2,4)} = {g2(100*.786**2)} %',['Wieder entlang des Pfads multiplizieren.']]])]))
# ================= 4 Teil B: Drehkoerper =================
def eis():
    f=Figur(-3.6,3.6,-3.3,11.4,24,22);f.s((-3,11-0),(0,0),(3,11),zu=True,fill='#f5cf95') if False else None
    return f
def achse(f,y0,y1):f.s((0,y0),(0,y1),c=ROT,w=2.4,e='stroke-dasharray="12 6 2 6"');return f
f=Figur(-4.6,4.6,-.8,14.8,22,14);f.s((-3,11),(0,0),(3,11),zu=True,fill='#f2c98a');f.bogen((0,11),3,0,180,fill='#ffd9e2');f.s((-3,11),(3,11),w=2.4,e=STRICH);achse(f,-.8,14.8);f.p(0,0,'S',16,8).p(0,11,'M',-14,18).p(3,11,'B',16,8);f.t(1.5,11,'3 cm',14,dy=-8).t(0,8.3,'11 cm',14,dx=-26).t(2.2,5.2,'s',16,ORANGE,dx=6)
b4a=f.bild('m2-4a','Achsenschnitt einer Eistüte: Dreieck mit Radius 3 cm und Höhe 11 cm, darauf ein Halbkreis')
f=Figur(-5.4,5.4,-.6,10.8,27,16);f.s((-4,0),(4,0),(4,10),(0,4),(-4,10),zu=True,fill='#cfe3f5');f.s((-4,10),(4,10),w=2.2,e=STRICH);achse(f,-.6,10.8);f.p(0,4,'S',14,18).p(0,10,'M',14,-9);f.t(2,0,'4 cm',14,dy=19).t(-4,5,'10 cm',14,dx=-29).t(0,7.3,'6 cm',14,dx=24).t(-2.5,7.2,'s',16,ORANGE,dx=-9)
b4b=f.bild('m2-4b','Achsenschnitt: Zylinder mit Radius 4 cm und Höhe 10 cm, aus dem oben ein Kegel mit Tiefe 6 cm herausgebohrt ist')
hk=5/tan(40);f=Figur(-6.6,6.6,-.6,8+hk+.7,23,16);f.s((-5,0),(5,0),(5,8),(0,8+hk),(-5,8),zu=True,fill='#e8d5b0');f.s((-5,8),(5,8),w=2.2,e=STRICH);achse(f,-.6,8+hk+.7);f.winkel((0,8+hk),230,310,2.1,'80°',nr=1.45,size=14);f.p(-5,0,'A',-13,10).p(5,0,'B',13,10).p(5,8,'C',14,4).p(0,8+hk,'S',16,0).p(-5,8,'D',-14,4);f.t(2.6,0,'5 cm',14,dy=19).t(5,4,'8 cm',14,dx=26)
b4c=f.bild('m2-4c','Fünfeck ABCSD als Achsenschnitt: unten ein Rechteck mit 10 cm Breite und 8 cm Höhe, oben ein Dreieck mit 80 Grad an der Spitze')
s1=W(9+121);Vk=9*pi*11/3;Vh=2/3*27*pi;s2=W(16+36);Vz=160*pi;Vb=16*pi*6/3;OK=2*4*pi*10+16*pi+4*pi*s2;V3=25*pi*8+25*pi*hk/3;rk=(3*(Vk+Vh)/(4*pi))**(1/3)
K.append(dict(titel='Teil B: Drehkörper',bild='bilder/pruefung/k-m2-4.svg',info='Zylinder, Kegel und Kugel zusammengesetzt',material=TR,
start='Eine Figur dreht sich um eine Achse, und es entsteht ein Körper aus Zylinder, Kegel und Kugel. Du zerlegst ihn, suchst die fehlenden Längen und rechnest Volumen und Oberfläche aus.',schritte=[
dict(art='lies',titel='Das steht in deiner Formelsammlung',min=3,text=['<b>Zylinder:</b> V = r²πh, Mantel M = 2rπh','<b>Kegel:</b> V = ⅓ · r²πh, Mantel M = rπs. Die Mantellinie s bekommst du mit dem Satz des Pythagoras: s² = r² + h²','<b>Kugel:</b> V = ⁴⁄₃ · r³π, Oberfläche O = 4r²π. Bei einer Halbkugel nimmst du jeweils die Hälfte.','<b>Achtung bei der Oberfläche:</b> Zähl nur Flächen, die man von außen anfassen kann. Flächen zwischen zwei Teilen gehören nicht dazu.']),
dict(art='paare',titel='Was entsteht beim Drehen?',min=3,info='Stell dir vor, die Figur dreht sich schnell um die angegebene Achse.',paare=[['Rechteck um eine Seite','Zylinder'],['Rechtwinkliges Dreieck um eine Kathete','Kegel'],['Halbkreis um seinen Durchmesser','Kugel'],['Viertelkreis um einen Radius','Halbkugel']]),
dict(art='aufgaben',titel='Eistüte mit einer halben Kugel',min=13,info='<b>Angabe:</b> Das Bild zeigt den Achsenschnitt einer Eistüte (Kegel) mit einer halben Kugel Eis. Radius 3 cm, Höhe der Tüte 11 cm. Runde auf zwei Stellen nach dem Komma.',aufgaben=[
 [b4a+'Wie lang ist die Mantellinie s?',ca(s1,'cm'),f's = √(3² + 11²) = √130 = {g2(s1)}',['Im rechtwinkligen Dreieck SBM sind 3 cm und 11 cm die Katheten.']],
 [b4a+'Wie groß ist das Volumen des Kegels?',ca(Vk,'cm³'),f'V = ⅓ · 3² · π · 11 = 33π = {g2(Vk)}',['V = ⅓ · r² · π · h']],
 [b4a+'Wie groß ist das Volumen der halben Kugel?',ca(Vh,'cm³'),f'V = ½ · ⁴⁄₃ · 3³ · π = 18π = {g2(Vh)}',['Die ganze Kugel hat ⁴⁄₃ · r³ · π. Nimm davon die Hälfte.']],
 [b4a+'Wie groß ist die Oberfläche der gefüllten Eistüte?',ca(3*pi*s1+18*pi,'cm²'),f'Kegelmantel: 3 · π · √130 = {g2(3*pi*s1)}. Halbe Kugeloberfläche: 2 · 3² · π = {g2(18*pi)}. Zusammen {g2(3*pi*s1+18*pi)}',['Von außen siehst du nur den Kegelmantel und die halbe Kugeloberfläche. Der Kreis dazwischen zählt nicht.','M = r · π · s und ½ · 4r²π']],
 [b4a+'Wie groß ist der Winkel an der Spitze S?',ca(2*atan(3/11),'°'),f'Der halbe Winkel: tan = 3 : 11, also {g2(atan(3/11))}°. Ganzer Winkel: {g2(2*atan(3/11))}°',['Betrachte nur das halbe Dreieck SBM: tan = Gegenkathete durch Ankathete.','Vergiss am Ende nicht zu verdoppeln.']]]),
dict(art='aufgaben',titel='Zylinder mit Bohrung',min=13,info='<b>Angabe:</b> Aus einem Zylinder (r = 4 cm, h = 10 cm) wird oben ein Kegel mit demselben Radius herausgebohrt. Die Bohrung ist 6 cm tief.',aufgaben=[
 [b4b+'Wie groß ist das Volumen des ganzen Zylinders?',ca(Vz,'cm³'),f'V = 4² · π · 10 = 160π = {g2(Vz)}',['V = r² · π · h']],
 [b4b+'Wie groß ist das Volumen der Bohrung?',ca(Vb,'cm³'),f'V = ⅓ · 4² · π · 6 = 32π = {g2(Vb)}',['Die Bohrung ist ein Kegel mit h = 6 cm.']],
 [b4b+'Wie viel Prozent des Zylinders fallen beim Bohren weg?','§20|%','32π : 160π = 0,2 = 20 %. π kürzt sich weg.',['Teile das Volumen der Bohrung durch das Volumen des Zylinders.']],
 [b4b+'Wie groß ist die Oberfläche des Körpers, der übrig bleibt?',ca(OK,'cm²'),f'Boden 16π = {g2(16*pi)}, Zylindermantel 2 · 4 · π · 10 = {g2(80*pi)}, Kegelmantel 4 · π · √52 = {g2(4*pi*s2)}. Zusammen {g2(OK)}',['Drei Flächen: Boden, Zylindermantel und innen der Kegelmantel','Für den Kegelmantel brauchst du s = √(4² + 6²).']]]),
dict(art='aufgaben',titel='Jetzt allein: Fünfeck',min=11,info='<b>Angabe:</b> Das achsensymmetrische Fünfeck ABCSD dreht sich um seine Symmetrieachse. Der Winkel DSC ist 80° groß. Der Körper ist aus Holz: 1 cm³ wiegt 0,7 g.',aufgaben=[
 [b4c+'Wie hoch ist der Kegel?',ca(hk,'cm'),f'Halber Winkel: 40°. tan 40° = 5 : h, also h = 5 : tan 40° = {g2(hk)}',['Halbiere zuerst den Winkel an der Spitze.','tan 40° = 5 : h. Löse nach h auf.']],
 [b4c+'Wie groß ist das Volumen des ganzen Körpers?',ca(V3,'cm³'),f'Zylinder: 5² · π · 8 = {g2(200*pi)}. Kegel: ⅓ · 5² · π · {g2(hk)} = {g2(25*pi*hk/3)}. Zusammen {g2(V3)}',['Zylinder plus Kegel, beide mit r = 5 cm']],
 [b4c+'Wie viel wiegt der Körper?',ca(V3*.7,'g'),f'{g2(V3)} · 0,7 g = {g2(V3*.7)} g',['Masse = Volumen · Dichte']]]),
dict(art='aufgaben',titel='Schmilzt das Eis?',zusatz='Für Schnelle',info='Zurück zur Eistüte: Kegel und Halbkugel zusammen haben ein Volumen von '+g2(Vk+Vh)+' cm³.',aufgaben=[
 ['Passt die halbe Kugel Eis geschmolzen in die leere Tüte?',['*ja, die Tüte fasst mehr','nein, das Eis läuft über'],f'Die Tüte fasst {g2(Vk)} cm³, das Eis hat nur {g2(Vh)} cm³. Beim Schmelzen wird es sogar noch weniger.',[]],
 ['Welchen Radius hätte eine Kugel mit demselben Volumen wie Tüte und Eis zusammen?',ca(rk,'cm'),f'r³ = 3V : (4π) = {g2(3*(Vk+Vh)/(4*pi))}, also r = {g2(rk)}',['Löse V = ⁴⁄₃ · r³ · π nach r³ auf.','Zieh am Ende die dritte Wurzel.']]])]))
exec(open(HIER+'training-mathe-2-3-teil-c.py').read())

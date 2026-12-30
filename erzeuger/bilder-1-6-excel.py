# Kleine Zeichnungen aus Excel fuer Modul 1.6: Mauszeiger, Symbole, Programmfenster, Packliste und Teile eines Diagramms.
# Die Figuren und Titelbilder der Bienen-AG zeichnet bilder-1-6.py.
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
klein('packliste',netz(4,4,104,30,3,7,{(i,1):'#d8f0c4' for i in range(3)},{(0,1):'Was?',(1,1):'Wie viele?',(2,1):'Eingepackt',(0,2):'Schleier',(1,2):'6',(0,3):'Handschuhe',(1,3):'12',(0,4):'Besen',(1,4):'1',(0,5):'Eimer',(1,5):'2',(0,6):'…'},sz=15,sw=2)+r(4+57.2,4+22.5,312,30,'#8ed32b',0,2)+txt(4+57.2+156,48,'Packliste',20),378,242)
# Teile eines Diagramms
b=r(2,2,516,346,'#fff',8,3)+txt(230,38,'Verkaufte Honiggläser',22)+''.join(L(f'M80 {84+k*44}H400',2,'#c3cbd0')+txt(66,90+k*44,str(20-5*k),16) for k in range(5))+L('M80 260H400',4)
for k,(v,t) in enumerate(((8,'8a'),(15,'8b'),(11,'8c'))):b+=r(110+k*98,260-v*8.8,58,v*8.8,'#4fc0f5',0,3)+txt(139+k*98,252-v*8.8,str(v),17)+txt(139+k*98,282,t,18)
b+=txt(240,312,'Klassen',18)+r(420,160,16,16,'#4fc0f5',0,2.5)+txt(444,174,'Anzahl',16,anchor=0)
klein('dia-aufbau',b+nr(372,31,1)+nr(386,84,2)+nr(262,110,3)+nr(112,277,4)+nr(187,306,5)+nr(450,142,6),520,350)

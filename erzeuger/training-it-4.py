# ================= 4 Technisches Zeichnen und CAD =================
from ort import *;from zeichnen_technik import *
def pfeil(x,y,w,l=13):
    "Masspfeil mit der Spitze bei (x,y), w = Richtung in Grad"
    a=math.radians(w);d=.17;return f'<path d="M{x:.1f} {y:.1f}L{x-l*math.cos(a-d):.1f} {y-l*math.sin(a-d):.1f} {x-l*math.cos(a+d):.1f} {y-l*math.sin(a+d):.1f}Z" fill="{INK}"/>'
def mass(x0,y0,x1,y1,t,seite=0,z=17,dick=1.5,dreh=None,kante=None):
    "Masslinie von (x0,y0) nach (x1,y1), waagrecht oder senkrecht. kante = (a,b): wo die Hilfslinien am Koerper beginnen"
    waag=abs(y0-y1)<.1;o=P(f'M{x0} {y0}L{x1} {y1}','none',dick);kurz=abs(x1-x0)+abs(y1-y0)<34
    if waag:
        if kante is not None:o+=''.join(P(f'M{x} {kk+(3 if y0>kk else -3)}V{y0+(7 if y0>kk else -7)}','none',1.5) for x,kk in zip((x0,x1),kante))
        if kurz:o+=P(f'M{x0-24} {y0}H{x1+24}','none',dick)+pfeil(x0,y0,0)+pfeil(x1,y0,180)
        else:o+=pfeil(x0,y0,180)+pfeil(x1,y0,0)
        o+=text((x0+x1)/2 if not kurz or len(t)<3 else x1+30,y0-6,t,z,anchor=.5 if not kurz or len(t)<3 else 0,halo='#fff')
    else:
        a,b=min(y0,y1),max(y0,y1)
        if kante is not None:o+=''.join(P(f'M{kk+(3 if x0>kk else -3)} {y}H{x0+(7 if x0>kk else -7)}','none',1.5) for y,kk in zip((a,b),kante))
        if kurz:o+=P(f'M{x0} {a-24}V{b+24}','none',dick)+pfeil(x0,a,90)+pfeil(x0,b,-90)
        else:o+=pfeil(x0,a,-90)+pfeil(x0,b,90)
        r=-90 if dreh is None else dreh;o+=text(x0-6 if r==-90 else x0+6,(a+b)/2,t,z,rot=r)
    return o
nr=lambda x,y,n,c=ROT:kreis(x,y,13,c)+text(x,y+5.7,str(n),16,'#fff',halo=None)
STRP='stroke-dasharray="16 4 3 4"'
# ---------- Anordnung der Ansichten ----------
KA=koerper(4,3,3,('+',0,4,0,3,0,1),('+',0,1,0,3,1,3),('-',0,1,0,1,2,3))
def dreiansichten(name,k,u,alt,namen=True,bild=True):
    G=groesse(k,'v');T=groesse(k,'d');b,h,l=isogroesse(k,u*.62);W0=30;o=''
    o+=zeichne(k,'v',W0,40+G[1]*u,u)+zeichne(k,'s',W0+G[0]*u+46,40+G[1]*u,u)+zeichne(k,'d',W0,40+G[1]*u+52+T[1]*u,u)
    if namen:o+=text(W0,26,'Vorderansicht',15,BLAU,anchor=0)+text(W0+G[0]*u+46,26,'Seitenansicht von links',15,BLAU,anchor=0)+text(W0,40+G[1]*u+40,'Draufsicht',15,BLAU,anchor=0)
    X=W0+G[0]*u+46+max(T[1]*u,170);Y=40+G[1]*u+52+T[1]*u
    if bild:o+=iso(k,W0+G[0]*u+60+l,Y+2,u*.62,w=2.8);X=max(X,W0+G[0]*u+60+b)
    return speicher(name,X+14,Y+16,o,alt)
dreiansichten('it-4a',KA,34,'')
# ---------- Linienarten ----------
def linien():
    u=4;x,y=70,210;L=lambda a,b:f'{x+a*u} {y-b*u}'
    o=P(f'M{L(0,0)}L{L(70,0)} {L(70,20)} {L(35,20)} {L(35,40)} {L(0,40)}Z','#fff',4.4)+P(f'M{L(10,0)}V{y-40*u}M{L(25,0)}V{y-40*u}','none',2.2,INK,'stroke-dasharray="11 7"')+P(f'M{x+17.5*u} {y+14}V{y-40*u-14}','none',1.7,INK,STRP)
    o+=mass(x,y+44,x+70*u,y+44,'70',kante=(y,y))
    o+=P(f'M{x+52*u} {y-20*u}L{x+58*u} {y-36*u}M{x+25*u} {y-30*u}L{x+41*u} {y-46*u+20}M{x+17.5*u} {y-40*u-8}L{x+27*u} {y-40*u-24}M{x+60*u} {y+44}L{x+70*u} {y+76}','none',1.6,ROT)
    o+=nr(x+58*u+3,y-36*u-10,1)+nr(x+41*u+9,y-46*u+12,2)+nr(x+27*u+9,y-40*u-30,3)+nr(x+70*u+6,y+84,4)
    return speicher('it-4b',400,312,o,'')
linien()
# ---------- Aufgaben zu Ansichten ----------
def gl(a):return tuple(sorted(tuple(sorted(s)) for s in a[0])),tuple(sorted(tuple(sorted(s)) for s in a[1]))
def frage_ansicht(name,k,art,falsch,r):
    "Links der Koerper, rechts vier Ansichten A bis D, die richtige an Stelle r. falsch = Liste (Koerper, Ansicht)"
    C=falsch[:];C.insert(r,(k,art));S=[gl(ansicht(*c)) for c in C];assert len(set(S))==4,name
    u=30;b,h,l=isogroesse(k,u);o=iso(k,24+l,30+h,u);v=(24+l+3.1*C30*u,30+h+6)
    vx,vy=24+l+(k.shape[0]-2)/2*C30*u,30+h-(k.shape[0]-2)/2*.5*u;o+=P(f'M{vx+44} {vy+26}L{vx+12} {vy+7}','none',5,ROT)+P(f'M{vx+4} {vy+2}L{vx+20} {vy+1.5} {vx+12} {vy+15}Z',ROT,1,ROT)+text(vx+50,vy+42,'von vorne',15,ROT,anchor=0)
    X0=max(b+24,vx+116)+26;z=30;gx=max(groesse(*c)[0] for c in C)*z+50;gy=max(groesse(*c)[1] for c in C)*z+34
    for i,c in enumerate(C):
        x=X0+(i%2)*gx;y=14+(i//2)*gy;G=groesse(*c);o+=text(x+8,y+20,'ABCD'[i],22,BLAU)+zeichne(c[0],c[1],x+26,y+6+G[1]*z,z,w=3.4)
    w={'v':'Vorderansicht','s':'Seitenansicht von links','d':'Draufsicht'}[art]
    return speicher(name,X0+2*gx-2,max(30+h+40,14+2*gy-10),o,f'Links ein Körper im Schrägbild, rechts vier Zeichnungen A bis D. Gesucht ist die {w}.')
def frage_koerper(name,K4,r):
    "Links drei Ansichten des Koerpers K4[r], rechts vier Koerper"
    S=[tuple(gl(ansicht(k,a)) for a in 'vsd') for k in K4];assert len(set(S))==4,name
    k=K4[r];u=27;G=groesse(k,'v');T=groesse(k,'d');o=zeichne(k,'v',14,20+G[1]*u,u)+zeichne(k,'s',14+G[0]*u+22,20+G[1]*u,u)+zeichne(k,'d',14,20+G[1]*u+22+T[1]*u,u);X0=14+G[0]*u+22+T[1]*u+30;z=21;gx=max(isogroesse(k,z)[0] for k in K4)+38;gy=max(isogroesse(k,z)[1] for k in K4)+16
    for i,k in enumerate(K4):b,h,l=isogroesse(k,z);x=X0+(i%2)*gx;y=10+(i//2)*gy;o+=text(x+4,y+18,'ABCD'[i],21,BLAU)+iso(k,x+18+l,y+10+h,z,w=2.4)
    return speicher(name,X0+2*gx-6,max(36+(G[1]+T[1])*u+22,10+2*gy+6),o,'Links drei Ansichten: Vorderansicht, Seitenansicht von links und Draufsicht. Rechts vier Körper A bis D.')
sp=lambda k:k[::-1].copy();hi=lambda k:k[:,::-1].copy()
B1=koerper(4,2,3,('+',0,4,0,2,0,1),('+',0,2,0,2,1,2),('+',0,1,0,2,2,3))
B2=koerper(4,3,3,('+',0,4,0,3,0,3),('-',1,3,0,3,2,3),('-',0,4,0,1,1,3))
B3=koerper(4,3,3,('+',0,4,0,3,0,3),('-',1,3,0,3,0,1),('-',2,4,0,2,2,3))
B4=koerper(4,3,3,('+',0,4,0,3,0,1),('+',1,3,1,3,1,3))
B5=koerper(4,3,3,('+',0,4,0,3,0,2),('+',0,1,0,3,2,3),('-',2,4,0,1,1,2))
f1=frage_ansicht('it-4c',B1,'v',[(sp(B1),'v'),(koerper(4,2,3,('+',0,4,0,2,0,1),('+',1,3,0,2,1,2),('+',1,2,0,2,2,3)),'v'),(koerper(4,2,3,('+',0,4,0,2,0,2),('+',0,1,0,2,2,3)),'v')],2)
f2=frage_ansicht('it-4d',B4,'d',[(koerper(4,3,3,('+',0,4,0,3,0,1),('+',1,3,0,2,1,3)),'d'),(koerper(4,3,3,('+',0,4,0,3,0,1),('+',0,2,1,3,1,3)),'d'),(koerper(4,3,3,('+',0,4,0,3,0,1),('+',1,3,0,3,1,3)),'d')],1)
f3=frage_ansicht('it-4e',B2,'s',[(hi(B2),'s'),(koerper(4,3,3,('+',0,4,0,3,0,3),('-',0,4,0,1,1,3)),'s'),(koerper(4,3,3,('+',0,4,0,3,0,3),('-',0,3,0,3,2,3),('-',0,4,0,1,1,3)),'s')],0)
f4=frage_ansicht('it-4f',B3,'v',[(sp(B3),'v'),(koerper(4,3,3,('+',0,4,0,3,0,3),('-',2,4,0,2,2,3)),'v'),(koerper(4,3,3,('+',0,4,0,3,0,3),('-',1,3,0,3,0,1),('-',2,4,0,3,2,3)),'v')],3)
f5=frage_koerper('it-4g',[B5,sp(B5),koerper(4,3,3,('+',0,4,0,3,0,2),('+',0,1,0,3,2,3),('-',2,4,2,3,1,2)),koerper(4,3,3,('+',0,4,0,3,0,2),('+',0,1,0,3,2,3))],0)
B6=koerper(3,3,3,('+',0,3,0,3,0,3),('-',1,3,0,2,1,3))
f6=frage_koerper('it-4h',[koerper(3,3,3,('+',0,3,0,3,0,3),('-',1,3,0,2,2,3)),koerper(3,3,3,('+',0,3,0,3,0,3),('-',0,2,0,2,1,3)),koerper(3,3,3,('+',0,3,0,3,0,3),('-',1,3,0,3,1,3)),B6],3)
# ---------- Fehler in der Bemassung ----------
def fehlerbild():
    u=4.2;x,y=92,284;X=lambda a:x+a*u;Y=lambda b:y-b*u
    o=P(f'M{X(0)} {Y(0)}H{X(60)}V{Y(25)}H{X(35)}V{Y(40)}H{X(0)}Z','#fff',4.4)+f'<circle cx="{X(15)}" cy="{Y(20)}" r="{6*u}" fill="none" stroke="{INK}" stroke-width="4.4"/>'+P(f'M{X(15)-6*u-10} {Y(20)}H{X(15)+6*u+10}M{X(15)} {Y(20)-6*u-10}V{Y(20)+6*u+10}','none',1.6,INK,'stroke-dasharray="14 4 2 4"')
    o+=mass(X(0),y+70,X(60),y+70,'60 mm',kante=(y,y))+nr(X(42),y+88,1)
    o+=mass(X(0),y+34,X(15),y+34,'15',kante=(y,Y(20)+6*u+10))+nr(X(22),y+30,2)
    o+=mass(X(0)-40,Y(0),X(0)-40,Y(40),'40',kante=(X(0),X(0)))+nr(X(0)-60,Y(32),3)
    o+=mass(X(0),Y(40)-34,X(35),Y(40)-34,'35',kante=(Y(40),Y(40)),dick=4.4)+nr(X(27),Y(40)-52,4)
    o+=mass(X(0),Y(40)-72,X(60),Y(40)-72,'60',kante=(Y(40),Y(25)))+nr(X(42),Y(40)-90,5)
    o+=mass(X(60)+38,Y(0),X(60)+38,Y(25),'25',kante=(X(60),X(60)),dreh=90)+nr(X(60)+62,Y(20),6)
    o+=P(f'M{X(15)+4.24*u} {Y(20)+4.24*u}L{X(15)+13*u} {Y(20)+13*u}H{X(15)+20*u}','none',1.5)+pfeil(X(15)+4.24*u,Y(20)+4.24*u,-135)+text(X(15)+16.5*u,Y(20)+13*u-6,'12',17)+nr(X(15)+25*u,Y(20)+12*u,7)
    return speicher('it-4i',430,392,o,'')
fehlerbild()
# ---------- Haltewinkel ----------
def winkel_zeichnung():
    u=4;o='';h=[]
    x,y=52,304;X=lambda a:x+a*u;Y=lambda b:y-b*u                                                       # Vorderansicht
    o+=P(f'M{X(0)} {Y(0)}H{X(80)}V{Y(50)}L{X(70)} {Y(60)}H{X(10)}L{X(0)} {Y(50)}Z','none',4.2)+P(f'M{X(0)} {Y(20)}H{X(30)}V{Y(12)}H{X(50)}V{Y(20)}H{X(80)}','none',4.2)+f'<circle cx="{X(40)}" cy="{Y(40)}" r="{8*u}" fill="none" stroke="{INK}" stroke-width="4.2"/>'
    o+=P(f'M{X(40)-8*u-12} {Y(40)}H{X(40)+8*u+12}M{X(40)} {Y(60)-14}V{Y(0)+10}','none',1.6,INK,'stroke-dasharray="14 4 2 4"')
    o+=mass(X(0)-32,Y(0),X(0)-32,Y(60),'60',kante=(X(10),X(0)))+mass(X(0),y+72,X(80),y+72,'80',kante=(y,y))+mass(X(30),y+36,X(50),y+36,'20',kante=(Y(12),Y(12)))
    o+=mass(X(62),Y(12),X(62),Y(20),'8',kante=(X(50),X(50)))
    o+=P(f'M{X(40)+5.66*u} {Y(40)-5.66*u}L{X(40)+12*u} {Y(40)-12*u}H{X(40)+20*u}','none',1.5)+pfeil(X(40)+5.66*u,Y(40)-5.66*u,135)+text(X(40)+16.5*u,Y(40)-12*u-6,'Ø16',17)
    o+=P(f'M{X(5)} {Y(55)}L{X(9.5)} {Y(68)}H{X(29)}','none',1.5)+pfeil(X(5),Y(55),110)+text(X(19.5),Y(68)-6,'2x 10 × 45°',17)
    sx,sy=x+80*u+86,y;SX=lambda a:sx+a*u                                                                # Seitenansicht von links: hinten links, vorne rechts
    o+=P(f'M{SX(0)} {sy}H{SX(50)}V{Y(20)}H{SX(15)}V{Y(60)}H{SX(0)}ZM{SX(0)} {Y(50)}H{SX(15)}','none',4.2)+P(f'M{SX(15)} {Y(12)}H{SX(50)}M{SX(0)} {Y(48)}H{SX(15)}M{SX(0)} {Y(32)}H{SX(15)}','none',2.2,INK,'stroke-dasharray="11 7"')+P(f'M{SX(0)-10} {Y(40)}H{SX(15)+10}','none',1.6,INK,'stroke-dasharray="14 4 2 4"')
    o+=mass(SX(0),y+36,SX(50),y+36,'50',kante=(y,y))+mass(SX(0),Y(60)-30,SX(15),Y(60)-30,'15',kante=(Y(60),Y(60)))+mass(SX(50)+34,Y(0),SX(50)+34,Y(20),'20',kante=(SX(50),SX(50)))+mass(SX(0)-34,Y(0),SX(0)-34,Y(40),'40',kante=(SX(0)-10,SX(0)))
    dx,dy=x,y+98+50*u;D=lambda b:dy-b*u                                                               # Draufsicht
    o+=P(f'M{X(0)} {D(0)}H{X(80)}V{D(50)}H{X(0)}ZM{X(0)} {D(35)}H{X(80)}M{X(30)} {D(0)}V{D(35)}M{X(50)} {D(0)}V{D(35)}M{X(10)} {D(35)}V{D(50)}M{X(70)} {D(35)}V{D(50)}','none',4.2)+P(f'M{X(32)} {D(35)}V{D(50)}M{X(48)} {D(35)}V{D(50)}','none',2.2,INK,'stroke-dasharray="11 7"')+P(f'M{X(40)} {D(35)+10}V{D(50)-10}','none',1.6,INK,'stroke-dasharray="14 4 2 4"')
    # Schraegbild
    ix,iy,s=sx+44*1.6,dy-6,2.05;q=lambda a,b,c:f'{ix+(a-b)*C30*s:.1f} {iy-(a+b)*S30*s-c*s:.1f}';F=lambda pts,f:f'<path d="M'+'L'.join(q(*p) for p in pts)+f'Z" fill="{f}" stroke="{INK}" stroke-width="2.6"/>'
    v,l,t='#8ecdf0','#5fa9d6','#d3eefc'
    o+=F([(0,35,20),(0,35,50),(10,35,60),(70,35,60),(80,35,50),(80,35,20),(50,35,20),(50,35,12),(30,35,12),(30,35,20)],v)+F([(40+8*math.cos(a/20*math.pi),35,40+8*math.sin(a/20*math.pi)) for a in range(40)],'#2f6f99')
    o+=F([(0,0,0),(0,0,20),(0,35,20),(0,35,50),(0,50,50),(0,50,0)],l)+F([(0,35,50),(10,35,60),(10,50,60),(0,50,50)],'#aedcf5')+F([(10,35,60),(70,35,60),(70,50,60),(10,50,60)],t)+F([(30,0,12),(50,0,12),(50,35,12),(30,35,12)],t)+F([(50,0,12),(50,35,12),(50,35,20),(50,0,20)],l)+F([(50,0,20),(80,0,20),(80,35,20),(50,35,20)],t)+F([(0,0,20),(30,0,20),(30,35,20),(0,35,20)],t)+F([(0,0,0),(80,0,0),(80,0,20),(50,0,20),(50,0,12),(30,0,12),(30,0,20),(0,0,20)],v)
    return o,SX(50)+56,dy+16
_o,_b,_h=winkel_zeichnung();speicher('it-4j',_b,_h,_o,'')
VOL=80*50*20+80*15*40-20*8*35-math.pi*64*15-2*50*15;MASSE=VOL/1000*2.7
print('Haltewinkel',VOL,MASSE)
ABC=lambda r:[('*' if i==r else '')+c for i,c in enumerate('ABCD')]
K.append(dict(titel='Technisches Zeichnen',bild='bilder/pruefung/k-it-4.svg',info='Module 2.4.1 und 2.4.2',material='Papier, Bleistift, Geodreieck und Taschenrechner, am Ende einen Computer mit Solid Edge, FreeCAD oder MegaCAD. FreeCAD ist kostenlos.',
start='Zuerst trainierst du dein räumliches Denken und die Regeln für Zeichnungen. Dann konstruierst du einen Haltewinkel im CAD-Programm.',schritte=[
dict(art='lies',titel='Drei Ansichten',min=3,neben=True,bild='bilder/pruefung/it-4a.svg',alt='Ein Körper in drei Ansichten: links oben die Vorderansicht, rechts daneben die Seitenansicht von links, unter der Vorderansicht die Draufsicht. Rechts unten der Körper im Schrägbild.',text=['Rechts neben der Vorderansicht steht die <b>Seitenansicht von links</b>, darunter die <b>Draufsicht</b>.','Jede Kante, die man sieht, ist eine breite Volllinie. Kanten, die verdeckt sind, zeichnet man gestrichelt.','<b>Bemaßen:</b> jedes Maß nur einmal, ohne „mm“. Vor einen Durchmesser gehört das Zeichen Ø.']),
dict(art='paare',titel='Vier Linienarten',min=2,bild='bilder/pruefung/it-4b.svg',alt='Zeichnung eines Winkels mit vier Nummern. 1: dicke durchgezogene Linie am Rand, 2: gestrichelte Linie, 3: Linie aus Strichen und Punkten, 4: dünne Linie mit Pfeilen und der Zahl 70.',paare=[['1','sichtbare Kante'],['2','verdeckte Kante'],['3','Mittellinie'],['4','Maßlinie']],hilfe=['Die Strichpunktlinie zeigt immer die Mitte, zum Beispiel von einer Bohrung.']),
dict(art='aufgaben',titel='Körper und Ansichten',min=9,info='Der rote Pfeil zeigt, wo vorne ist. Stell dir vor, du schaust genau in dieser Richtung auf den Körper.',aufgaben=[
 [f1+'Welche Zeichnung ist die Vorderansicht?',ABC(2),'Von vorne siehst du eine Treppe: links 3 hoch, in der Mitte 2, rechts 1.',['Wo ist der Körper am höchsten, links oder rechts?']],
 [f2+'Welche Zeichnung ist die Draufsicht?',ABC(1),'Der hohe Block steht in der Mitte und reicht bis ganz nach hinten. Hinten ist in der Draufsicht oben.',['Hinten liegt in der Draufsicht oben, vorne unten.','Berührt der hohe Block die hintere oder die vordere Kante?']],
 [f3+'Welche Zeichnung ist die Seitenansicht von links?',ABC(0),'Von links gesehen ist vorne rechts, dort ist die Stufe. Den Boden der Nut sieht man von der Seite nicht, also ist er gestrichelt.',['Von links gesehen liegt vorne auf der rechten Seite.','Der Boden der Nut ist verdeckt. Wie zeichnet man verdeckte Kanten?']],
 [f4+'Welche Zeichnung ist die Vorderansicht?',ABC(3),'Unten in der Mitte ist ein Tunnel. Oben rechts fehlt vorne ein Stück, dahinter geht der Körper aber hoch bis zur vollen Höhe.',['Schau oben rechts: Ist da hinten noch etwas vom Körper zu sehen?']],
 [f5+'Zu welchem Körper gehören die drei Ansichten?',ABC(0),'In der Vorderansicht ist links oben ein schmaler Block. In der Draufsicht fehlt unten rechts ein Stück, also vorne.',['Wo steht in der Vorderansicht der höchste Teil?','Unten in der Draufsicht heißt vorne am Körper.']],
 [f6+'Zu welchem Körper gehören die drei Ansichten?',ABC(3),'Links und hinten ist der Körper überall 3 hoch, vorne rechts nur 1 hoch.',['Wie hoch ist der niedrige Teil? Schau in die Vorderansicht.','In der Draufsicht siehst du, welcher Teil hoch ist: ein L.']]]),
dict(art='finde',titel='Fünf Fehler in der Bemaßung',min=3,bild='bilder/pruefung/it-4i.svg',alt='Zeichnung mit sieben nummerierten Maßen. 1: Breite 60 mm mit Einheit. 2: Abstand der Bohrung 15. 3: Höhe 40. 4: Breite 35 mit dicker Maßlinie. 5: noch einmal die Breite 60. 6: Höhe 25, die Zahl steht andersherum als bei 3. 7: Bohrung mit der Zahl 12 ohne Durchmesserzeichen.',info='Klick die Nummern an, bei denen eine Regel verletzt ist.',teile=[['1','Die Einheit mm schreibt man nicht dazu. Technische Zeichnungen sind immer in Millimetern.'],['2',''],['3',''],['4','Maßlinien sind schmal, nicht so breit wie Körperkanten.'],['5','Jedes Maß steht nur einmal in der Zeichnung. Die Breite 60 gibt es schon.'],['6','Maßzahlen müssen von unten oder von rechts lesbar sein.'],['7','Vor dem Durchmesser fehlt das Zeichen Ø.']],hilfe=['Vergleiche 3 und 6: Wie stehen die Zahlen?','Wie dick ist die Maßlinie bei 4?']),
dict(art='aufgaben',titel='Maßstab und Volumen',min=5,info='Maßstab 1:2 heißt: 1 mm in der Zeichnung sind 2 mm in Wirklichkeit. Bei 2:1 ist die Zeichnung doppelt so groß.',aufgaben=[
 ['Eine Kante ist in Wirklichkeit 80 mm lang. Wie lang zeichnest du sie im Maßstab 1:2?','§40|mm','80 mm : 2 = 40 mm',['1:2 ist eine Verkleinerung.']],
 ['Eine kleine Schraube ist im Maßstab 5:1 gezeichnet. In der Zeichnung ist sie 60 mm lang. Wie lang ist sie wirklich?','§12|mm','60 mm : 5 = 12 mm',['5:1 ist eine Vergrößerung. In Wirklichkeit ist die Schraube kleiner.']],
 ['Ein Zimmer ist 4,50 m lang. Wie lang ist es im Plan im Maßstab 1:50?','§9|cm','4,50 m = 450 cm und 450 cm : 50 = 9 cm',['Rechne zuerst in Zentimeter um.']],
 ['Ein Quader ist 60 mm lang, 40 mm breit und 30 mm hoch. Welches Volumen hat er in cm³?','§72|cm³','6 cm · 4 cm · 3 cm = 72 cm³',['Rechne die Längen zuerst in cm um.']]]),
dict(art='paare',titel='In der richtigen Reihenfolge',min=2,info='Du konstruierst im CAD-Programm eine Platte mit Bohrung. Was machst du nacheinander?',paare=[['Die Skizze zu einem Körper ausprägen (extrudieren)','3.'],['Eine Ebene auswählen','1.'],['Die Bohrung auf die Oberfläche setzen','4.'],['Ein Rechteck skizzieren und bemaßen','2.'],['Die Kanten mit Fasen versehen','5.']],hilfe=['Bevor ein Körper entsteht, brauchst du eine Skizze, und jede Skizze liegt auf einer Ebene.']),
dict(art='auftrag',titel='Wie in der Prüfung: a) Haltewinkel (12 Punkte)',name='Arbeite im CAD-Programm',min=11,text=['<img class="auftrag-bild gross" src="bilder/pruefung/it-4j.svg" alt="Haltewinkel in drei Ansichten: Grundplatte 80 mal 50 mal 20, hinten eine Wand 15 dick, Gesamthöhe 60. In der Platte eine Nut, 20 breit und 8 tief, von vorne bis zur Wand. In der Wand mittig eine Bohrung mit Durchmesser 16 in 40 Höhe. Die oberen Ecken der Wand haben Fasen 10 mal 45 Grad.">'],dateien=[['Zeichnung groß öffnen (PDF)','uebung/pruefung/Haltewinkel.pdf']],liste=['Konstruiere den Haltewinkel als 3D-Modell. Alle Maße sind in mm.','Speichere das Modell unter <b>Haltewinkel</b> mit deinem Namen.'],hilfe=['Fang mit dem L-Profil aus der Seitenansicht an und präge es 80 mm weit aus.','Danach kommen die Nut (20 breit, 8 tief), die Bohrung Ø16 und zuletzt die zwei Fasen.','Die Bohrung sitzt genau in der Mitte: 40 mm vom Rand und 40 mm über dem Boden.']),
dict(art='aufgaben',titel='b) Prüfe dein Modell (2 Punkte)',name='Arbeite im CAD-Programm',min=2,info='Lass dir vom Programm das Volumen anzeigen. In Solid Edge findest du es bei „Prüfen“ in den physikalischen Eigenschaften.',aufgaben=[
 ['Welches Volumen hat dein Haltewinkel?',f'§≈{VOL:.0f}|mm³',f'Platte 80 000 + Wand 48 000 − Nut 5 600 − Bohrung 3 016 − zwei Fasen 1 500 = {VOL:.0f} mm³',['Zu groß? Dann fehlt noch ein Ausschnitt. Nut: 5 600 mm³, Bohrung: 3 016 mm³, jede Fase: 750 mm³.']],
 ['Der Winkel ist aus Aluminium. 1 cm³ wiegt 2,7 g. Wie schwer ist er?',f'§≈{MASSE:.1f}|g'.replace('.',','),f'{VOL:.0f} mm³ = {VOL/1000:.1f} cm³ und {VOL/1000:.1f} · 2,7 = {MASSE:.1f} g'.replace('.',','),['1 cm³ sind 1000 mm³.']]]),
dict(art='auftrag',titel='c) Zeichnung ableiten (6 Punkte)',name='Arbeite im CAD-Programm',min=4,liste=['Erstelle aus deinem Modell eine <b>technische Zeichnung</b> auf A4 im Maßstab 1:1.','Sie zeigt Vorderansicht, Seitenansicht von links und Draufsicht, dazu das Schrägbild.','Bemaße den Winkel vollständig. Kein Maß kommt doppelt vor.','Fülle das Schriftfeld aus: Bauteil, Maßstab, Werkstoff, Name und Datum.'],hilfe=['Neue Zeichnungsdatei öffnen, Modell einfügen, zuerst die Vorderansicht ablegen. Die anderen Ansichten ziehst du daraus nach rechts und nach unten.','Verdeckte Kanten kannst du bei jeder Ansicht ein- und ausschalten.']),
dict(art='punkte',titel='Zähl deine Punkte',min=1,info='Vergleiche mit der Vorlage und den Lösungen aus b).',liste=[['Grundkörper: Platte und Wand haben die richtigen Maße',4],['Die Nut stimmt',3],['Die Bohrung sitzt richtig',3],['Beide Fasen sind da',2],['Volumen und Masse stimmen',2],['Drei Ansichten stehen an der richtigen Stelle',2],['Die Bemaßung ist vollständig, kein Maß ist doppelt',3],['Das Schriftfeld ist ausgefüllt',1]]),
dict(art='blatt',titel='Mit der Zeichenplatte',zusatz='Für Schnelle',name='Zeichne auf Papier',text=['Zeichne den Haltewinkel als <b>Schnitt</b>: Stell dir vor, du sägst ihn genau in der Mitte von vorne nach hinten durch und schaust von links auf die Schnittfläche.','Schraffiere, was du durchgesägt hast. Maßstab 1:1.'],loesung='<img class="fragebild" src="bilder/pruefung/it-4k.svg" alt="Schnitt durch die Mitte: Die Grundplatte ist vorne nur 12 hoch, weil die Nut durchgeschnitten wird. Die Wand ist schraffiert, dazwischen liegt die Bohrung ohne Schraffur.">',hilfe=['Genau in der Mitte liegen die Nut und die Bohrung.','Schraffiert wird im Winkel von 45 Grad, aber nur dort, wo Material ist.'])]))
def schnitt():
    u=4;x,y=30,270;X=lambda a:x+a*u;Y=lambda b:y-b*u
    F=f'M{X(0)} {Y(0)}H{X(50)}V{Y(12)}H{X(15)}V{Y(32)}H{X(0)}ZM{X(0)} {Y(48)}H{X(15)}V{Y(60)}H{X(0)}Z'
    o=f'<clipPath id="s"><path d="{F}"/></clipPath><g clip-path="url(#s)">'+P(''.join(f'M{a} {y}l300 -300' for a in range(-300,300,15)),'none',1.6)+'</g>'+P(F,'none',4.2)+P(f'M{X(0)} {Y(32)}V{Y(48)}M{X(15)} {Y(32)}V{Y(48)}M{X(50)} {Y(12)}V{Y(20)}H{X(15)}','none',4.2)+P(f'M{X(0)-12} {Y(40)}H{X(15)+12}','none',1.6,INK,'stroke-dasharray="14 4 2 4"')
    return speicher('it-4k',260,290,o,'')
schnitt()
def blatt_pdf():
    "Haltewinkel im Massstab 1:1 auf A4 quer mit Rahmen und Schriftfeld"
    from playwright.sync_api import sync_playwright
    r=f'<rect x="80" y="40" width="1068" height="760" fill="none" stroke="{INK}" stroke-width="3"/>'
    sf=''.join(P(d,'none',2) for d in ('M748 720H1148','M748 720V800','M748 760H1148','M900 720V800','M1030 760V800'))+text(756,714,'',12)+text(758,735,'Bauteil',11,'#46535a',anchor=0)+text(758,753,'Haltewinkel',17,anchor=0)+text(910,735,'Werkstoff',11,'#46535a',anchor=0)+text(910,753,'Aluminium',17,anchor=0)+text(758,775,'Maßstab',11,'#46535a',anchor=0)+text(758,793,'1:1',17,anchor=0)+text(910,775,'Name',11,'#46535a',anchor=0)+text(1040,775,'Datum',11,'#46535a',anchor=0)
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1188 840" style="width:297mm;height:210mm;display:block"><g stroke-linecap="round" stroke-linejoin="round">{r}{sf}<g transform="translate(236 70)">{_o}</g></g></svg>'
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page();g.set_content(f'<title>Haltewinkel</title><style>@page{{size:A4 landscape;margin:0}}body{{margin:0}}</style>{svg}');g.pdf(path=(SEITE+'uebung/pruefung/Haltewinkel.pdf'),width='297mm',height='210mm',print_background=True);b.close()
blatt_pdf()

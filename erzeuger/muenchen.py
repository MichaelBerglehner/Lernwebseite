"""Zeichnungen von München für Modul 1.7: Sehenswürdigkeiten, Straßenbahn, Folien.

Jede Zeichnung steht mit der Mitte ihres Bodens auf dem Punkt (x, y), k ist der Maßstab.
Die Figuren Frieda und Karl kommen aus bilder-1-1.py.
"""
import math,sys
from ort import *
_arg=sys.argv;sys.argv=['x','__nichts__']
exec(open(HIER+'bilder-1-1.py',encoding='utf-8').read())
sys.argv=_arg
nur=sys.argv[1:]
def an(x,y,k,b,spiegel=False):return Gr(f'translate({x} {y}) scale({-k if spiegel else k} {k})',b)
ZIEGEL,DACH,STEIN,GOLD,BLAU,GRUEN,ROT,HOLZ='#c96f4a','#b4502a','#e9dcc0','#ffd21f','#1a6fb8','#4f8a3a','#e8483b','#b9773f'
ROSA='#f7a8b8'

def frauenkirche(x,y,k=1):
    b=P('M-34 0V-96L62-96V0Z',ZIEGEL,4)+P('M-34-96L-22-132H50L62-96Z',DACH,4)
    for i in(0,1,2):b+=P(f'M{-6+i*22} 0V-52Q{2+i*22}-70 {10+i*22}-52V0Z','#7fc4ee',3)
    for a in(-62,-20):
        b+=P(f'M{a-18} 0V-150H{a+18}V0Z','#d98560',4)+''.join(P(f'M{a-6} {-28-q}V{-46-q}Q{a}-{56+q} {a+6} {-46-q}V{-28-q}Z','#5b3a2c',2.4) for q in(0,40))
        b+=ci(a,-124,9,'#fff',3)+L(f'M{a}-124V-130M{a}-124L{a+4}-121',2.2)+P(f'M{a-15}-150V-164H{a+15}V-150Z','#d98560',3.5)
        b+=P(f'M{a-15}-164C{a-26}-186 {a-10}-198 {a}-202C{a+10}-198 {a+26}-186 {a+15}-164Z','#6fb7a0',4)+L(f'M{a}-202V-214',4)+ci(a,-216,4,GOLD,2.4)
    return an(x,y,k,b)

def rathaus(x,y,k=1):
    S='#d9c7a0';D='#8a6f4d'
    b=P('M-92 0V-74H92V0Z',S,4)+P('M-92-74L-80-104H80L92-74Z',D,4)
    for i in range(8):
        a=-80+i*23
        if abs(a)>18:b+=P(f'M{a-7} 0V-22Q{a}-34 {a+7}-22V0Z','#6b4f35',2.6)+P(f'M{a-5}-42V-56Q{a}-64 {a+5}-56V-42Z','#7fc4ee',2.4)
    b+=''.join(P(f'M{a-9}-74V-96L{a}-112L{a+9}-96V-74Z',S,3)+L(f'M{a}-112V-120',3) for a in(-64,64))
    b+=P('M-24 0V-150H24V0Z','#e6d6b2',4)+P('M-13 0V-26Q0-44 13-26V0Z','#6b4f35',3)
    b+=P('M-19-66V-100Q0-114 19-100V-66Z','#2f5f86',3)+L('M-19-83H19',3)+''.join(ci(a,-88-6*0,3.4,c,1.6)+P(f'M{a-4}-84h8l-1 0Z',c,1.6)+L(f'M{a}-84v0',1) for a,c in((-11,ROT),(0,GOLD),(11,'#fff')))+''.join(ci(a,-73,3.2,c,1.5) for a,c in((-12,'#fff'),(-4,ROT),(4,GOLD),(12,'#9fd36a')))
    b+=ci(0,-130,13,'#fff',3.4)+L('M0-130V-139M0-130L6-126',2.6)
    b+=P('M-27-150H27L20-168H-20Z',D,3.5)+P('M-14-168V-184H14V-168Z','#e6d6b2',3.2)+P('M-15-184L0-226L15-184Z','#6fb7a0',3.8)+L('M0-226V-234',3)
    b+=''.join(P(f'M{a-5}-150L{a}-170L{a+5}-150Z','#e6d6b2',2.8) for a in(-24,24))
    return an(x,y,k,b)

def riesenrad(x,y,k=1,gondeln=10):
    b=L('M0-92L-46 0M0-92L46 0',9)+L('M0-92L-46 0M0-92L46 0',4.5,'#fff')+f'<circle cx="0" cy="-92" r="74" fill="none" stroke="#111" stroke-width="9"/><circle cx="0" cy="-92" r="74" fill="none" stroke="#fff" stroke-width="4"/>'
    F=[ROT,GOLD,BLAU,'#7cc04b',ROSA]
    for i in range(gondeln):
        w=2*math.pi*i/gondeln;b+=L(f'M0-92L{74*math.sin(w):.1f} {-92-74*math.cos(w):.1f}',2.4)
    b+=ci(0,-92,11,GOLD,3.6)
    for i in range(gondeln):
        w=2*math.pi*i/gondeln;a,c=74*math.sin(w),-92-74*math.cos(w)
        b+=P(f'M{a-11:.1f} {c+7:.1f}H{a+11:.1f}Q{a+10:.1f} {c+20:.1f} {a:.1f} {c+20:.1f}T{a-11:.1f} {c+7:.1f}Z',F[i%5],2.8)+P(f'M{a-12:.1f} {c+1:.1f}Q{a:.1f} {c-11:.1f} {a+12:.1f} {c+1:.1f}Z',F[i%5],2.8)+L(f'M{a-9:.1f} {c+1:.1f}v6M{a+9:.1f} {c+1:.1f}v6',2.2)
    return an(x,y,k,b+P('M-60 0H60V8H-60Z','#8b969b',3.4))

def achterbahn(x,y,k=1):
    w='M-120-8C-92-8-90-84-66-84S-52-20-30-20C-8-20 4-34 4-58C4-82-10-94-26-94S-56-80-56-58C-56-34-40-20-18-20H34C62-20 62-70 84-70S108-8 124-8'
    b=''.join(L(f'M{a} 0V{c}',4.5,'#8b969b') for a,c in((-88,-50),(-66,-84),(-26,-20),(20,-20),(60,-44),(84,-70),(104,-40)))
    return an(x,y,k,b+L(w,10)+L(w,5,ROT)+Gr('translate(84 -78) rotate(-4)',''.join(r(-26+i*18,-8,16,11,c,3,2.6)+ci(-18+i*18,-13,4.4,'#f4c39a',2) for i,c in enumerate((GOLD,BLAU,'#7cc04b')))))

def zelt(x,y,k=1,c=ROT):
    b=P('M-60 0V-34H60V0Z','#fff',4)+''.join(P(f'M{-60+i*24} 0V-34H{-48+i*24}V0Z',c,0) for i in range(5))+P('M-60 0V-34H60V0Z','none',4)+P('M-12 0V-24Q0-34 12-24V0Z','#5b3a2c',3)
    b+=P('M-70-34Q-30-46 0-78Q30-46 70-34Z',c,4)+P('M-34-34Q-14-48 0-78Q14-48 34-34Z','#fff',3)+P('M-12-34Q-4-50 0-78Q4-50 12-34Z',c,2.4)+L('M0-78V-94',3.4)+P('M1-94L20-88L1-82Z',GOLD,2.6)
    return an(x,y,k,b)

def breze(x,y,k=1):
    d='M-18 14C-44 4-40-34-16-32C6-30 8-2 22 14M18 14C44 4 40-34 16-32C-6-30-8-2-22 14'
    return an(x,y,k,L(d,17)+L(d,10,'#b9682a')+''.join(L(f'M{a} {c}h.1',4,'#fff') for a,c in((-30,-12),(-22,-28),(28,-14),(20,-29),(0,-8),(-8,-22),(10,-2),(-13,6),(33,2))))

def marktstand(x,y,k=1):
    b=L('M-64-30V-104M64-30V-104',7)+L('M-64-30V-104M64-30V-104',3,HOLZ)+P('M-72-34H72V0H-72Z',HOLZ,4)+L('M-72-17H72',2.6)
    F=[('#e8483b',-54),('#e8483b',-42),('#e8483b',-48),('#ff9a2e',-18),('#ff9a2e',-6),('#ff9a2e',-12),('#7cc04b',20),('#7cc04b',32),('#ffd21f',50),('#ffd21f',58)]
    b+=P('M-64-34L-58-46H-36L-30-34ZM-26-34L-22-46H0L6-34ZM12-34L16-46H36L42-34ZM44-34L48-46H62L66-34Z','#d9a066',3)
    b+=''.join(ci(a,-50-(9 if i in(2,5) else 0),7.5,c,2.6) for i,(c,a) in enumerate(F))
    b+=''.join(P(f'M{-78+i*26}-104H{-52+i*26}V-92Q{-65+i*26}-80 {-78+i*26}-92Z',ROT if i%2==0 else '#fff',3.2) for i in range(6))+P('M-78-104L-66-126H66L78-104Z','#fff',3.6)+''.join(P(f'M{-78+i*26}-104L{-66+i*22}-126H{-44+i*22}L{-52+i*26}-104Z',ROT if i%2==0 else '#fff',3) for i in range(6))
    return an(x,y,k,b)

def maibaum(x,y,k=1):
    b=P('M-6 0V-200H6V0Z','#fff',3.6)+''.join(P(f'M-6 {-6-i*32}L6 {-20-i*32}V{-36-i*32}L-6 {-22-i*32}Z','#4fa8ef',0) for i in range(6))+P('M-6 0V-200H6V0Z','none',3.6)
    for j,c in enumerate((-60,-92,-124)):
        b+=L(f'M-34 {c}H34',4,HOLZ)+''.join(r(a-9,c-20,18,17,F,2,2.6) for a,F in((-25,(GOLD,ROT,'#7cc04b')[j]),(25,(BLAU,GOLD,ROSA)[j])))
    b+=f'<ellipse cx="0" cy="-164" rx="26" ry="8" fill="none" stroke="#111" stroke-width="10"/><ellipse cx="0" cy="-164" rx="26" ry="8" fill="none" stroke="{GRUEN}" stroke-width="5"/>'+L('M-20-168L0-190L20-168',2.4)+P('M-13-200L0-232L13-200Z','#3f7a4a',3.2)
    return an(x,y,k,b)

def arena(x,y,k=1,c='#e8483b',c2='#f0766b'):
    um='M-128-38C-128-70-92-88 0-88S128-70 128-38C128-10 96 0 0 0S-128-10-128-38Z'
    b=P(um,c,5)+f'<clipPath id="ar{int(x)}{int(y)}"><path d="{um}"/></clipPath><g clip-path="url(#ar{int(x)}{int(y)})">'
    for z in range(6):
        for s in range(12):
            a=-132+s*24+(12 if z%2 else 0);h=-88+z*16
            b+=P(f'M{a} {h+8}L{a+12} {h-8}L{a+24} {h+8}L{a+12} {h+24}Z',c2 if (s+z)%3==0 else 'none',2)
    return an(x,y,k,b+'</g>'+P(um,'none',5)+f'<ellipse cx="0" cy="-74" rx="74" ry="10" fill="#fff" stroke="#111" stroke-width="3.4"/>')

def stachus(x,y,k=1):
    "Karlstor mit Brunnen"
    b=''
    for a in(-52,52):b+=P(f'M{a-20} 0V-104H{a+20}V0Z',STEIN,4)+P(f'M{a-24}-104V-116H{a-14}V-110H{a-6}V-116H{a+6}V-110H{a+14}V-116H{a+24}V-104Z',STEIN,3.4)+P(f'M{a-7}-58V-78Q{a}-88 {a+7}-78V-58Z','#6b4f35',2.8)+P(f'M{a-9} 0V-26Q{a}-38 {a+9}-26V0Z','#6b4f35',2.8)
    b+=P('M-32 0V-76H32V0Z','#f1e6cd',4)+P('M-32-76V-88H-22V-82H-12V-88H-4V-82H4V-88H12V-82H22V-88H32V-76Z','#f1e6cd',3.2)+P('M-22 0V-36Q0-66 22-36V0Z','#cfeefc',3.6)
    return an(x,y,k,b)

def brunnen(x,y,k=1):
    b=''.join(L(f'M{a*4} -10Q{a*9} -52 {a*17} -12',4.5,'#4fa8ef') for a in(-3,-2,-1,1,2,3))+L('M0-10V-52',4.5,'#4fa8ef')
    return an(x,y,k,b+f'<ellipse cx="0" cy="-6" rx="62" ry="13" fill="#8ed6f8" stroke="#111" stroke-width="4"/>'+P('M-62-6V4Q0 24 62 4V-6Q0 14-62-6Z','#c3ccd1',3.6))

def bibliothek(x,y,k=1):
    b=P('M-104 0V-84H104V0Z','#e0a06a',4)+r(-110,-94,220,12,'#f1e0c0',2,3.6)
    b+=''.join(P(f'M{a-8}-46V-64Q{a}-76 {a+8}-64V-46Z','#7fc4ee',2.8) for a in range(-88,96,22))
    b+=''.join(P(f'M{a-9} 0V-22Q{a}-36 {a+9}-22V0Z','#6b4f35',2.8) for a in(-84,-60,-24,0,24,60,84))
    b+=P('M-46 0L-38-8H38L46 0Z','#d9d2c0',3)
    return an(x,y,k,b)

def buch(x,y,w,h,c,t=''):return r(x,y,w,h,c,2,3)+(L(f'M{x+w/2} {y+8}v{h*.35:.0f}',3,'#fff') if t else '')+L(f'M{x+3} {y+h-7}h{w-6}',2,'#fff')

def wolpertinger(x,y,k=1):
    F,D,B='#b98a5a','#8a6340','#f0dfc4'
    b=P('M46-52C78-92 104-84 116-60C98-64 100-52 104-46C90-52 84-44 86-36C72-44 62-38 58-26Z','#fff',3.6)+L('M66-56L92-66M66-46L88-50',2.4)
    b+=P('M-34-4C-44-40-20-66 16-62C52-58 66-28 54-2Z',F,4)+P('M-18-4C-24-30-8-46 6-44C22-40 26-16 18-2Z',B,0)
    b+=ci(62,-14,12,'#fff',3.6)+P('M-36 0C-46-12-26-20-12-12L-8 0ZM30 0C24-20 52-22 60-6L56 0Z',D,3.6)
    b+=P('M-46-76C-56-104-54-122-46-130C-34-122-30-100-32-80ZM-18-80C-18-106-10-122 0-126C6-112 0-92-8-76Z',F,3.8)+P('M-44-84C-48-102-48-114-45-119C-38-112-36-98-37-84Z',ROSA,0)+P('M-13-84C-12-102-7-112-3-115C-1-106-5-94-10-82Z',ROSA,0)
    b+=''.join(L(d,8)+L(d,4,'#d9b382') for d in('M-32-88C-40-104-66-108-70-128M-50-107C-60-104-72-106-78-112M-62-114C-60-122-56-128-58-136','M-14-90C-4-106 20-108 26-128M4-106C14-104 24-104 32-110M16-112C16-120 12-126 14-134'))
    b+=P('M-60-62C-62-84-44-94-24-94S12-84 10-60C8-44-10-38-26-38S-58-46-60-62Z',F,4)+ci(-40,-68,6,'#160b05',0)+ci(-42,-70,2,'#fff',0)+ci(-14,-68,6,'#160b05',0)+ci(-16,-70,2,'#fff',0)+P('M-32-58h10l-5 6Z','#160b05',1.5)+P('M-31-46V-36H-23V-46Z','#fff',2)+L('M-27-52v4',2.2)
    return an(x,y,k,b)

def rahmen(x,y,w,h,innen='#cfeefc',b=''):
    "Goldener Bilderrahmen, (x,y) ist die linke obere Ecke"
    return r(x-9,y-9,w+18,h+18,'#e0a526',3,4.5)+r(x-4,y-4,w+8,h+8,'#f7cf5a',2,2.4)+r(x,y,w,h,innen,0,3)+b

def chinaturm(x,y,k=1):
    b=''
    for i,(w,h) in enumerate(((58,34),(48,28),(40,26),(32,24),(24,22))):
        o=-sum((34,28,26,24,22)[:i])-0;m=o-h
        b+=''.join(L(f'M{a:.0f} {o}V{m+8}',4.4,HOLZ) for a in(-w*.62,-w*.2,w*.2,w*.62))+L(f'M{-w*.7:.0f} {o-9}H{w*.7:.0f}',3,HOLZ)
        b+=P(f'M{-w} {m+13}Q{-w*.7:.0f} {m+6} {-w*.5:.0f} {m-6}H{w*.5:.0f}Q{w*.7:.0f} {m+6} {w} {m+13}Q0 {m+4} {-w} {m+13}Z','#5a666c',3.4)
        b+=''.join(ci(s*w,m+17,2.8,GOLD,1.8) for s in(-1,1))
    return an(x,y,k,P('M-52 0H52V6H-52Z','#c3ccd1',3)+b+L('M0-140V-154',3.6)+ci(0,-156,4,GOLD,2.4))

def deutsches_museum(x,y,k=1):
    b=P('M-112 0V-56H112V0Z','#eadfc6',4)+P('M-112-56L-104-70H104L112-56Z','#a3aeb5',3.6)+''.join(r(a,-44,12,16,'#7fc4ee',1,2.4)+r(a,-20,12,16,'#7fc4ee',1,2.4) for a in(-100,-78,-56,44,66,88))
    b+=P('M-24-56V-84Q0-112 24-84V-56Z','#a3aeb5',3.6)+P('M-30 0V-60H30V0Z','#f4ead4',4)+P('M-12 0V-28Q0-42 12-28V0Z','#6b4f35',3)
    b+=P('M54-56V-132H86V-56Z','#f4ead4',4)+ci(70,-112,12,'#fff',3.4)+L('M70-112V-120M70-112L76-109',2.4)+P('M52-132L70-152L88-132Z','#6fb7a0',3.6)
    return an(x,y,k,b)

def nymphenburg(x,y,k=1):
    D='#d86a45'
    b=''
    for a,w in((-104,44),(104,44)):b+=P(f'M{a-w/2} 0V-48H{a+w/2}V0Z','#f7efdc',3.8)+P(f'M{a-w/2-4}-48L{a-w/2+8}-70H{a+w/2-8}L{a+w/2+4}-48Z',D,3.6)+''.join(r(a+c,q,8,13,'#7fc4ee',1,2.2) for c in(-15,-4,7) for q in(-40,-20))
    b+=P('M-82 0V-30H82V0Z','#f7efdc',3.6)+''.join(P(f'M{a-6} 0V-12Q{a}-22 {a+6}-12V0Z','#b9a87e',2.4) for a in(-70,-54,54,70))
    b+=P('M-40 0V-82H40V0Z','#fffaf0',4)+P('M-46-82L-34-104H34L46-82Z',D,3.8)+''.join(r(a,q,10,16,'#7fc4ee',1,2.4) for a in(-32,-17,7,22) for q in(-72,-46))+P('M-8 0V-22Q0-32 8-22V0Z','#6b4f35',2.8)+r(-5,-72,10,16,'#7fc4ee',1,2.4)
    return an(x,y,k,b)

def schwan(x,y,k=1,links=True):
    b=P('M-34-8C-30-26-10-28 6-24L38-34C36-10 24 2 4 2C-16 2-34 2-34-8Z','#fff',3.4)+L('M-26-14C-44-26-26-44-36-58',11)+L('M-26-14C-44-26-26-44-36-58',5.5,'#fff')+ci(-38,-60,7.5,'#fff',3)+P('M-44-62L-58-56L-43-54Z','#ff9a2e',2.4)+ci(-40,-62,1.6,'#111',0)+L('M4-14Q18-14 26-22',2.4)
    return an(x,y,k,b,not links)

def theater(x,y,k=1):
    b=P('M-96 0L-88-10H88L96 0Z','#d9d2c0',3.4)+P('M-80-10V-84H80V-10Z','#f1e6cd',3.8)+''.join(r(a-6,-82,12,72,'#fff',2,3) for a in(-70,-42,-14,14,42,70))+r(-88,-94,176,13,'#fff',2,3.6)+P('M-90-94L0-132L90-94Z','#f1e6cd',4)+P('M-60-99L0-124L60-99Z','#4f7fb0',2.8)+ci(0,-108,6,GOLD,2.4)
    b+=P('M-62-132L0-160L62-132V-124L0-150L-62-124Z','#d86a45',3.4) if 0 else ''
    return an(x,y,k,b)

def vorhang(x,y,w,h):
    "Buehne mit rotem Vorhang, (x,y) ist die linke obere Ecke"
    b=r(x,y,w,h,'#5b2a3a',4,4.5);f=w*.2
    for s in(0,1):
        a=x if s==0 else x+w;v=1 if s==0 else -1
        b+=P(f'M{a} {y+10}H{a+v*f*1.25:.0f}Q{a+v*f*1.1:.0f} {y+h*.55:.0f} {a+v*f*.55:.0f} {y+h}H{a}Z','#d8342a',4)+''.join(L(f'M{a+v*f*q:.0f} {y+14}Q{a+v*f*q*.92:.0f} {y+h*.5:.0f} {a+v*f*q*.5:.0f} {y+h-4}',2.6,'#a3180f') for q in(.35,.7,1))
    n=7;d=w/n
    return b+''.join(P(f'M{x+i*d:.1f} {y}H{x+(i+1)*d:.1f}V{y+12}Q{x+(i+.5)*d:.1f} {y+34} {x+i*d:.1f} {y+12}Z','#e8483b',3.2) for i in range(n))+L(f'M{x} {y}H{x+w}',6)

def olympiaturm(x,y,k=1):
    b=P('M-7 0L-4-150H4L7 0Z','#d5dbde',3.6)+P('M-15-150Q-19-160-13-166H13Q19-160 15-150Z','#e9edef',3.4)+r(-18,-176,36,10,'#c3ccd1',3,3.2)+r(-12,-186,24,10,'#e9edef',3,3)+P('M-3-186L-2-226H2L3-186Z',ROT,2.8)+''.join(L(f'M-3 {q}H3',2,'#fff') for q in(-198,-210))
    return an(x,y,k,b)

def zeltdach(x,y,k=1):
    b=''.join(L(f'M{a} 0L{c} {h}',6)+L(f'M{a} 0L{c} {h}',2.6,'#fff') for a,c,h in((-86,-74,-92),(-14,-6,-112),(62,70,-96)))
    b+=P('M-128-14Q-96-34-74-84Q-58-50-40-46Q-20-56-6-104Q12-58 34-48Q56-52 70-88Q88-40 128-16Q96-22 70-10Q40-26 0-12Q-40-28-72-10Q-100-22-128-14Z','#bfe3f2',4)+L('M-74-84Q-76-40-72-10M-6-104Q-4-50 0-12M70-88Q70-44 70-10M-40-46Q-38-30-36-20M34-48Q34-32 36-20',2)+L('M-108-24Q-70-36-38-34T34-34 110-24',1.8)
    return an(x,y,k,b)

def elefant(x,y,k=1,links=True):
    G,D='#9fb0ba','#7f929d'
    b=L('M70-62Q86-56 84-34',7)+L('M70-62Q86-56 84-34',3,G)+''.join(P(f'M{a} 0V-34H{a+24}V0Z',c,3.8) for a,c in((-22,D),(26,D)))+P('M-52-50C-56-92-20-104 22-100C62-96 80-72 76-40C74-20 60-18 50-18H-20C-40-18-50-30-52-50Z',G,4.4)+''.join(P(f'M{a} 0V-38H{a+24}V0Z',G,3.8)+L(f'M{a+4}-3h3M{a+11}-3h3M{a+18}-3h3',2.2) for a in(-44,44))
    b+=P('M-46-52C-60-44-96-50-94-82C-92-108-64-116-44-108C-26-100-22-78-28-62Z',G,4.2)+L('M-88-70C-112-60-116-34-104-18C-98-10-88-14-90-22',19)+L('M-88-70C-112-60-116-34-104-18C-98-10-88-14-90-22',11.5,G)+P('M-40-104C-14-118 8-96 4-70C2-50-22-46-34-60C-44-72-46-92-40-104Z',D,3.8)+P('M-76-54Q-84-46-94-46Q-86-58-78-62Z','#fff',2.6)+ci(-72,-86,3.6,'#160b05',0)+ci(-73,-87,1.2,'#fff',0)
    return an(x,y,k,b,not links)

def tram(x,y,k=1,schild='17',leute=''):
    "Strassenbahn von der Seite, faehrt nach rechts"
    b=L('M-34-104L-14-126H14M-24-126H30',4)+r(-124,-100,248,84,'#fff',14,5)+P('M-124-46H124V-30Q124-16 110-16H-110Q-124-16-124-30Z',BLAU,4.5)+P('M96-94Q118-92 120-70V-52H96Z','#8ed6f8',3.6)
    b+=''.join(r(a,-88,40,36,'#8ed6f8',4,3.4) for a in(-112,-64,48))+r(-14,-90,54,72,'#e9edef',3,3.6)+L('M13-90V-18',3.2)+''.join(r(a,-84,18,40,'#8ed6f8',2,2.6) for a in(-9,17))
    b+=leute+''.join(ci(a,-10,11,'#3a454c',4)+ci(a,-10,4,'#c3ccd1',2) for a in(-88,-60,60,88))+r(-116,-20,232,6,'#3a454c',2,2.4)+ci(114,-38,5.5,GOLD,2.6)
    b+=r(98,-116,34,20,'#111',4,2)+txt(115,-101,schild,15,GOLD)
    return an(x,y,k,b)

def bildschirm(x,y,w,h,innen='#fff',b='',fuss=True):
    "Bildschirm mit Fuss, (x,y) ist die linke obere Ecke der Anzeige"
    return (P(f'M{x+w*.42:.0f} {y+h+8}L{x+w*.38:.0f} {y+h+24}H{x+w*.62:.0f}L{x+w*.58:.0f} {y+h+8}Z','#8b969b',3.6)+r(x+w*.3,y+h+22,w*.4,7,'#5a666c',3,3) if fuss else '')+r(x-8,y-8,w+16,h+16,'#2b353b',8,4.5)+r(x,y,w,h,innen,2,2.6)+b

def leinwand(x,y,w,h,innen='#fff',b=''):
    return L(f'M{x-10} {y-7}H{x+w+10}',11)+L(f'M{x-10} {y-7}H{x+w+10}',5,'#c3ccd1')+r(x,y,w,h,innen,0,4.5)+b

def zeilen(x,y,w,n,d=13,c='#8b969b',punkt=True,s=5):
    o=''
    for i in range(n):
        l=w*(1,.78,.9,.66,.84)[i%5]
        o+=(ci(x+3,y+i*d,3,c,0) if punkt else '')+L(f'M{x+(12 if punkt else 0)} {y+i*d}H{x+l:.0f}',s,c)
    return o
def haltestelle(x,y,k=1):
    b=L('M0 0V-104',8)+L('M0 0V-104',3.6,'#c3ccd1')+ci(0,-116,20,'#ffd21f',4.4)+txt(0,-108,'H',25,GRUEN)+r(-13,-88,26,30,'#fff',2,3)+''.join(L(f'M-8 {q}H8',2.2,'#8b969b') for q in(-81,-74,-67))
    return an(x,y,k,b)
def gleis(x1,x2,y):return ''.join(L(f'M{a} {y-1}v8',5,'#8a6f4d') for a in range(int(x1),int(x2),17))+L(f'M{x1} {y}H{x2}',6)+L(f'M{x1} {y}H{x2}',2.4,'#c3ccd1')

def karl_steht(x,y,k=1,arm='',links=False):
    "Karl steht aufrecht wie ein Murmeltier, das Wache haelt. arm: 'koffer', 'zeigt', 'karte', 'mikro' oder leer"
    n='stroke="none"'
    t=f'<path d="M34-14C52-14 66-22 70-34C74-42 64-46 58-38C52-30 44-26 34-26Z" fill="{KD}" stroke-width="3.4"/>'
    t+=f'<path d="M-38-6C-50-36-48-76-32-100C-22-112 22-112 32-100C48-76 50-36 38-6C30 2-30 2-38-6Z" fill="{KF}" stroke-width="4"/><path d="M-20-6C-30-34-28-70-16-90C-8-98 10-98 18-90C30-70 32-34 22-6C14-2-12-2-20-6Z" fill="{KB}" {n}/>'
    t+=f'<path d="M-40-2C-44-14-18-16-8-4C-8 4-36 6-40-2ZM40-2C44-14 18-16 8-4C8 4 36 6 40-2Z" fill="{KD}" stroke-width="3.4"/>'
    t+=''.join(f'<path d="M{s*28}-150C{s*30}-164 {s*46}-164 {s*46}-150C{s*46}-140 {s*38}-136 {s*32}-138Z" fill="{KF}" stroke-width="3.4"/><path d="M{s*33}-149C{s*35}-156 {s*42}-156 {s*41}-149C{s*40}-144 {s*36}-143 {s*34}-144Z" fill="{KD}" {n}/>' for s in(-1,1))
    t+=f'<path d="M-42-118C-46-146-28-166 0-166S46-146 42-118C40-98 22-90 0-90S-40-98-42-118Z" fill="{KF}" stroke-width="4"/><path d="M-30-150C-18-164 18-164 30-150C16-142 10-132 6-124H-6C-10-132-16-142-30-150Z" fill="{KD}" {n}/>'
    t+=f'<path d="M0-122C-14-124-30-120-30-108C-28-96-12-93 0-93S28-96 30-108C30-120 14-124 0-122Z" fill="{KB}" {n}/>'+''.join(f'<circle cx="{s*19}" cy="-130" r="5.6" fill="#160b05" {n}/><circle cx="{s*19-1.6}" cy="-132" r="1.8" fill="#fff" {n}/>' for s in(-1,1))
    t+=f'<path d="M-9-122C-9-128 9-128 9-122C8-115 3-113 0-113S-8-115-9-122Z" fill="#160b05" {n}/><path d="M0-113V-107M-11-108Q-5-103 0-107Q5-103 11-108" fill="none" stroke-width="2.4"/><path d="M-6-105V-95H0V-105ZM0-105V-95H6V-105Z" fill="#fff" stroke-width="2"/><path d="M-26-112L-44-116M-26-107L-44-104M26-112L44-116M26-107L44-104" fill="none" stroke-width="1.2"/>'
    A=lambda d:f'<path d="{d}" fill="none" stroke-width="20"/><path d="{d}" fill="none" stroke="{KF}" stroke-width="12.5"/>'
    if arm=='koffer':t+=A('M34-82C46-70 50-58 50-46')+A('M-32-80C-24-66-14-62-6-62')+Gr('translate(56 0)',L('M-10-40V-48H10V-40',4.5)+r(-24,-40,48,34,'#d8342a',4,3.8)+L('M-14-40V-6M14-40V-6',2.6,'#8a1f18'))
    elif arm=='zeigt':t+=A('M32-82C48-90 62-102 72-116')+A('M-32-80C-24-66-14-62-6-62')
    elif arm=='mikro':t+=A('M32-80C30-66 22-66 16-74')+A('M-32-80C-44-68-46-56-44-46')+L('M14-72L20-92',7)+L('M14-72L20-92',3,'#5a666c')+ci(21,-97,7,'#3a454c',3)
    elif arm=='karte':t+=P('M-30-82L-10-76 10-82 30-76V-44L10-50-10-44-30-50Z','#fff',3.4)+L('M-10-76V-44M10-82V-50',2)+L('M-24-60Q-8-72 4-60T26-62',3,'#4fa8ef')+A('M-34-82C-40-70-36-62-30-60')+A('M34-82C40-70 36-62 30-60')
    else:t+=A('M34-82C32-68 20-62 10-64')+A('M-34-82C-32-68-20-62-10-64')
    return f'<g stroke="{STRICH}" transform="translate({x} {y}) scale({-k if links else k} {k})">{t}</g>'

def fenster_mit(x,y,w,h,b,i):return f'<clipPath id="{i}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4"/></clipPath><g clip-path="url(#{i})">{b}</g>'
def tram_mit(x,y,k=1):
    "Die Strassenbahn mit Karl und Frieda am Fenster"
    l=fenster_mit(-64,-88,40,36,karl_steht(-44,-18,.42),'tk')+r(-64,-88,40,36,'none',4,3.4)+fenster_mit(48,-88,40,36,sitzt(66,-28,.3,False),'tf')+r(48,-88,40,36,'none',4,3.4)
    return tram(x,y,k,'1.7',l)
def lupe(x,y,k=1,innen='#dff3fd',b=''):
    return an(x,y,k,L('M24 24L54 54',19)+L('M24 24L54 54',11,'#8a5a2c')+ci(0,0,34,innen,6.5)+b+f'<path d="M-20-10Q-16-22-4-24" fill="none" stroke="#fff" stroke-width="5"/>')
def pfeil(x1,y1,x2,y2,c=ROT,w=6,bogen=0):
    a=math.atan2(y2-y1,x2-x1);mx,my=(x1+x2)/2-bogen*math.sin(a),(y1+y2)/2+bogen*math.cos(a);e=math.atan2(y2-my,x2-mx);s=w*2.1
    k=f'M{x2+math.cos(e)*s*.4:.1f} {y2+math.sin(e)*s*.4:.1f}L{x2-s*math.cos(e-.55):.1f} {y2-s*math.sin(e-.55):.1f}L{x2-s*math.cos(e+.55):.1f} {y2-s*math.sin(e+.55):.1f}Z'
    d=f'M{x1} {y1}Q{mx:.1f} {my:.1f} {x2-math.cos(e)*s*.7:.1f} {y2-math.sin(e)*s*.7:.1f}'
    return L(d,w+5)+L(d,w,c)+P(k,c,3)
def baum(x,y,k=1,c='#5f9e45',c2='#76b456'):return an(x,y,k,P('M-7 0C-4-20-6-34-12-46L0-40 12-46C6-34 4-20 7 0Z','#7a4a21',3.4)+krone([(-22,-58,20),(20,-60,21),(0,-78,24),(-8,-54,18),(12,-50,16)],c,c2))
def boden(y,c='#a9d977',b=390,h=251):return P(f'M-5 {y}H{b+5}V{h+5}H-5Z',c,4)
def koffer(x,y,k=1):return an(x,y,k,L('M-10-34V-42H10V-34',4.5)+r(-24,-34,48,34,'#d8342a',4,3.8)+L('M-14-34V0M14-34V0',2.6,'#8a1f18'))
def stern(x,y,q=12,c=GOLD):return P(sternp(x,y,q,q*.45),c,2.6)
def funkel(x,y,q=12):return P(f'M{x} {y-q}Q{x+q*.18:.1f} {y-q*.18:.1f} {x+q} {y}Q{x+q*.18:.1f} {y+q*.18:.1f} {x} {y+q}Q{x-q*.18:.1f} {y+q*.18:.1f} {x-q} {y}Q{x-q*.18:.1f} {y-q*.18:.1f} {x} {y-q}Z','#fff',2.6)

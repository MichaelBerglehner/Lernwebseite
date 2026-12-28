# Eichhoernchen klettert am Ahorn der Titelseite hoch. Gezeichnet liegend (Nase links, Baumrinde unten bei y=100), dann um 90 Grad gedreht.
# Aufruf: bilder-eichhoernchen.py            setzt es in index.html ein (zwischen die beiden Marken)
#         bilder-eichhoernchen.py probe      schreibt nur /tmp/w/probe.svg (gross, zum Ansehen)
from ort import *;import re,sys,math
P=(SEITE+'index.html')
FELL,DUNKEL,HELL,BAUCH,STRICH='#c65c20','#8f3d12','#e88f4b','#f8ebd6','#1f0f07'
f=lambda x:(f'{x:.1f}'.rstrip('0').rstrip('.') if abs(x)>=.05 else '0')
# Der Schwanz ist in der Lage auf der Seite gezeichnet (x: Abstand zur Rinde, y: nach unten) und wird hier umgerechnet
um=lambda p:(p[1],100-p[0])
def teile(B,t):   # Kurve an der Stelle t teilen
    m=lambda a,b:(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);a,b,c,d=B;e,g,h=m(a,b),m(b,c),m(c,d);i,j=m(e,g),m(g,h);k=m(i,j);return [a,e,i,k],[k,j,h,d]
def kante(S,B,seite):   # S: Kurven, B: {Nummer: [Stellen]} mit Haarbuescheln, seite: +1 oder -1 (wohin sie zeigen)
    o=''
    for n,K in enumerate(S):
        rest=K;weg=0
        for t,breit in B.get(n,[]):
            v,rest=teile(rest,(t-weg)/(1-weg));weg=t;x,y=v[3];o+='C'+' '.join(f(c) for q in v[1:] for c in um(q))
            v,rest=teile(rest,breit/(1-weg));weg+=breit;zx,zy=v[3];dx,dy=zx-x,zy-y;l=math.hypot(dx,dy) or 1;dx/=l;dy/=l;nx,ny=-dy*seite,dx*seite   # das Bueschel ragt ueber das naechste Stueck hinaus
            sp=(zx+dx*2+nx*4.2,zy+dy*2+ny*4.2);m=((x+sp[0])/2+nx*1.6,(y+sp[1])/2+ny*1.6);o+=f'Q{" ".join(f(c) for q in (m,sp) for c in um(q))}L{" ".join(f(c) for c in um((zx,zy)))}'
        o+='C'+' '.join(f(c) for q in rest[1:] for c in um(q))
    return o
AUSSEN=[[(25,140),(9,160),(7,198),(26,223)],[(26,223),(43,245),(82,249),(104,231)],[(104,231),(118,219),(124,201),(119,182)]]
INNEN=[[(119,182),(112,197),(97,205),(83,198)],[(83,198),(67,189),(64,172),(60,160)],[(60,160),(57,150),(53,146),(45,140)]]
def schwanz():
    a=um(AUSSEN[0][0]);return f'M{f(a[0])} {f(a[1])}'+kante(AUSSEN,{0:[(.42,.16),(.74,.15)],1:[(.08,.13),(.34,.13),(.6,.13),(.84,.12)],2:[(.2,.2),(.6,.2)]},1)+kante(INNEN,{0:[],1:[],2:[]},-1)+'Z'
def linie(S,farbe,w):return f'<path d="M{" ".join(f(c) for c in um(S[0]))}'+''.join('C'+' '.join(f(c) for q in S[i:i+3] for c in um(q)) for i in range(1,len(S),3))+f'" fill="none" stroke="{farbe}" stroke-width="{w}"/>'
def tier():
    o='stroke-width="3.2"';n='stroke="none"';t=''
    # hintere Beine (vom Betrachter weg), dunkler
    t+=f'<path d="M60 74C50 84 36 88 21 90C13 91 10 97 15 101L36 101C50 98 62 93 70 85Z" fill="{DUNKEL}" {o}/>'
    t+=f'<path d="M132 80C138 90 149 92 161 92C170 92 173 99 166 102L142 101C130 100 122 94 120 86Z" fill="{DUNKEL}" {o}/>'
    # Schwanz mit Haarlinien
    t+=f'<path d="{schwanz()}" fill="{FELL}" {o}/>'
    t+=linie([(52,150),(58,176),(68,204),(90,210),(104,212),(113,205),(117,196)],DUNKEL,6)+linie([(40,152),(36,180),(44,212),(70,222),(86,228),(98,224),(106,216)],DUNKEL,2.4)
    t+=linie([(28,150),(16,178),(18,206),(36,224),(44,232),(56,237),(68,238)],HELL,4)+linie([(33,162),(28,186),(34,210),(50,222)],HELL,2)+linie([(78,238),(92,237),(104,228),(111,216)],HELL,2.6)
    # hinteres Ohr mit Pinsel
    t+=f'<path d="M43 27L46 14M42 28L41 15" fill="none" stroke-width="2.4"/><path d="M35 46C34 38 37 31 43 26C47 32 48 39 47 45Z" fill="{DUNKEL}" stroke-width="3"/>'
    # Kopf und Rumpf in einem Stueck
    t+=f'<path d="M13 65C15 57 23 51 32 47C39 43.5 48 43 55 46C62 49 67 49 74 46C85 41 99 38 112 39C131 40 145 49 149 63C152 74 146 85 134 88C122 90 112 86 104 86C92 89 78 88 68 84C58 81 50 79 43 77C34 78 25 77 19 74C14 72 12 69 13 65Z" fill="{FELL}" {o}/>'
    # Bauch, Kehle und Kinn hell
    t+=f'<path d="M16 69C24 68 33 68 42 70C55 73 64 75 75 77C87 79 97 79 108 82L104 84.4C92 87 79 86.500 69 82.500C59 79.500 51 77.500 43 75.500C34 76.500 25 75.500 20 72.500Z" fill="{BAUCH}" {n}/>'
    # Ruecken dunkler
    t+=f'<path d="M57 48C64 51 70 50.500 77 47.500C87 43 100 39.700 112 40.600C130 41.600 143 50 147 62C139 55 127 51 114 50C98 49 86 54 76 57C67 59.500 60 56 57 48Z" fill="{DUNKEL}" {n}/>'
    # Haarstriche
    t+=f'<path d="M82 63l8 -2.500M93 59l8 -1.500M88 69l8 -1.500M100 65l7 -.5M68 64l6 -1.500M60 60l6 1M106 72l5 .5" fill="none" stroke="{DUNKEL}" stroke-width="1.800"/><path d="M84 74C92 70 100 69 108 71M50 56C56 60 62 62 68 60" fill="none" stroke="{HELL}" stroke-width="2.600"/>'
    # Hinterbein vorne: Schenkel und langer Fuss
    t+=f'<path d="M111 88C105 76 110 63 124 60C139 57 150 68 147 80C145 90 139 95 131 97L108 101.500C101 102.500 98 98 102 95C107 92 111 92 113 90Z" fill="{FELL}" stroke="none"/><path d="M147 78C145 90 139 95 131 97L108 101.500C101 102.500 98 98 102 95C107 92 111 92 113 90" fill="none" {o}/><path d="M113 90C106 81 107 70 115 64" fill="none" stroke-width="2.600"/><path d="M124 65C133 64 141 70 141 79" fill="none" stroke="{HELL}" stroke-width="3"/><path d="M118 72l6 1M121 80l6 1M130 74l5 2" fill="none" stroke="{DUNKEL}" stroke-width="1.800"/>'
    # Vorderbein vorne
    t+=f'<path d="M67 66C65 77 57 84 47 89C41 92 35 94 32 97C29 101 33 103.500 38 102.500L52 100.500C67 97 80 91 86 78Z" fill="{FELL}" stroke="none"/><path d="M66.500 70C64 79 56 85 47 89C41 92 35 94 32 97C29 101 33 103.500 38 102.500L52 100.500C65 97.500 77 92 84 82" fill="none" {o}/><path d="M73 74C71 82 63 88 54 92" fill="none" stroke="{HELL}" stroke-width="2.600"/>'
    # Zehen
    t+='<path d="M23 91.500l-4 6M29 91l-3 6M41 93.500l-4 6M47 92l-3 6M110 94l-4 5M117 92.500l-3 5M160 94l3 5M153 94l2 5" fill="none" stroke-width="1.800"/>'
    # vorderes Ohr mit Pinsel
    t+=f'<path d="M55 28L61 12M54 27L54 13M56 29L66 17" fill="none" stroke-width="2.600"/><path d="M43 47C42 39 46 31 54 25C59 32 60 41 57 49Z" fill="{FELL}" stroke-width="3"/><path d="M48 44C47.500 39 50 34 53.500 30.500C56 35 56 40 54 45Z" fill="{DUNKEL}" {n}/>'
    # Auge, Nase, Maul, Barthaare
    t+=f'<path d="M26 58C28 51.500 37 50.500 40.500 57C37 63 29 63.500 26 58Z" fill="#160b05" stroke="{BAUCH}" stroke-width="1.700"/><circle cx="31.500" cy="55.300" r="1.500" fill="#fff" {n}/>'
    t+='<path d="M12.500 65.500C12 62 15 60.500 18 62C18.500 65 16 67.500 13.500 67.500Z" fill="#160b05" stroke="none"/><path d="M15.500 69.500C19 71 22 71 25 69.500" fill="none" stroke-width="1.600"/><path d="M22 67L7 77M23 68.500L13 83M23 66L5 69" fill="none" stroke-width=".8"/>'
    return re.sub(r'(\.\d*?[1-9])0+(?=\D)|\.0+(?=\D)',lambda m:m[1] or '',t)
if __name__=='__main__':
    if sys.argv[1:2]==['probe']:
        open('/tmp/w/probe.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-150 -10 320 270" width="1120" height="945" stroke="{STRICH}" stroke-linejoin="round" stroke-linecap="round"><rect x="-150" y="-10" width="320" height="270" fill="#dfe8ea" stroke="none"/><rect x="-150" y="-10" width="150" height="270" fill="#5b3a29"/><g transform="translate(96 0) rotate(90)">{tier()}</g></svg>');sys.exit()
    x,y,k=(float(v) for v in (sys.argv[1:4] or (276,211,.41)))
    neu=f'<!-- Eichhörnchen -->\n<g transform="translate({f(x+96*k)} {f(y)}) rotate(90) scale({k:g})" stroke="{STRICH}">{tier()}</g>\n<!-- Ende Eichhörnchen -->\n'
    s=open(P).read();s=re.sub(r'<!-- Eichhörnchen -->.*?<!-- Ende Eichhörnchen -->\n','',s,flags=re.S)
    i=s.index('<path d="M219 120A15 15',s.index('<path d="M232 432Q246 330'));s=s[:i]+neu+s[i:]   # nach dem Stamm, vor den Blaettern
    s=re.sub(r'rotem Ahorn(, auf dem ein Eichhörnchen sitzt|, an dem ein Eichhörnchen hochklettert)?"','rotem Ahorn, an dem ein Eichhörnchen hochklettert"',s);open(P,'w').write(s)

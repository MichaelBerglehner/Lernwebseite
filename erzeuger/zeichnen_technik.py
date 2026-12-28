# Technische Zeichnungen aus Wuerfelkoerpern: Schraegbild (von vorne links oben) und drei Ansichten mit verdeckten Kanten
import numpy as np
from zeichnen_it import *
def koerper(nx,ny,nz,*T):
    "T: ('+'/'-',x0,x1,y0,y1,z0,z1). x nach rechts, y nach hinten, z nach oben"
    k=np.zeros((nx+2,ny+2,nz+2),bool)
    for v,a,b,c,d,e,f in T:k[a+1:b+1,c+1:d+1,e+1:f+1]=v=='+'
    return k
def _kanten(k,ax):
    "Alle Kanten entlang der Achse ax: Menge (i,j,l) mit Gitterpunkt (i,j) in den beiden anderen Achsen und Zelle l"
    m=np.moveaxis(k,ax,2);a,b,c,d=m[:-1,:-1],m[1:,:-1],m[:-1,1:],m[1:,1:];n=a.astype(int)+b+c+d
    return (n==1)|(n==3)|((n==2)&(a==d)&(b==c)&(a!=b))
def ansicht(k,art):
    "art: 'v' Vorderansicht, 's' Seitenansicht von links, 'd' Draufsicht. Gibt sichtbare und verdeckte Strecken ((u0,v0),(u1,v1)) zurueck, v nach oben"
    if art=='v':m=np.transpose(k,(0,2,1))                       # u=x, v=z, Tiefe y
    elif art=='s':m=np.transpose(k,(1,2,0))[::-1]               # von links gesehen: hinten ist links, vorne rechts
    else:m=np.transpose(k,(0,1,2))[:,:,::-1]                    # von oben: u=x, v=y (hinten oben), Tiefe von oben
    U,V,D=m.shape;erst=np.where(m.any(2),m.argmax(2),99);sich,verd=[],[]
    def geh(M,E,F,dreh):
        for i in range(M.shape[0]-1):
            for lauf,ziel in ((lambda j:E[i,j]!=E[i+1,j],sich),(lambda j:E[i,j]==E[i+1,j] and F[i,j],verd)):
                j=0
                while j<M.shape[1]:
                    if lauf(j):
                        j0=j
                        while j<M.shape[1] and lauf(j):j+=1
                        a,b=(i,j0-1),(i,j-1);ziel.append((a,b) if not dreh else (a[::-1],b[::-1]))
                    else:j+=1
    # Kanten senkrecht zur u-Richtung: Zellen (i,j) und (i+1,j)
    def irgend(M):
        A,B=M[:-1],M[1:];a,b,c,d=A[:,:,:-1],B[:,:,:-1],A[:,:,1:],B[:,:,1:];n=a.astype(int)+b+c+d
        return ((n==1)|(n==3)|((n==2)&(a==d)&(b==c)&(a!=b))).any(2)
    geh(m,erst,irgend(m),False);m2=np.transpose(m,(1,0,2));geh(m2,erst.T,irgend(m2),True);return sich,verd
def groesse(k,art):x,y,z=[n-2 for n in k.shape];return {'v':(x,z),'s':(y,z),'d':(x,y)}[art]
def zeichne(k,art,x,y,u,w=3.4,bohr=(),mitte=True):
    "Ansicht mit linker unterer Ecke bei (x,y). bohr: (achse,u,v,d) mit achse 'v','s' oder 'd' = Ansicht, in der man den Kreis sieht"
    S,Vd=ansicht(k,art);p=lambda q:f'{x+q[0]*u:.1f} {y-q[1]*u:.1f}';G,H=groesse(k,art);o=''
    o+=P(''.join(f'M{p(a)}L{p(b)}' for a,b in Vd),'none',w*.55,INK,f'stroke-dasharray="{2.6*w:.1f} {1.9*w:.1f}"') if Vd else ''
    for ax,a,b,d in bohr:
        M=lambda s:P(s,'none',1.6,INK,'stroke-dasharray="14 4 2 4"')
        if ax==art:o+=f'<circle cx="{x+a*u:.1f}" cy="{y-b*u:.1f}" r="{d*u/2:.1f}" fill="none" stroke="{INK}" stroke-width="{w}"/>'+(M(f'M{x+a*u-d*u/2-8:.1f} {y-b*u:.1f}h{d*u+16:.1f}M{x+a*u:.1f} {y-b*u-d*u/2-8:.1f}v{d*u+16:.1f}') if mitte else '')
    o+=P(''.join(f'M{p(a)}L{p(b)}' for a,b in S),'none',w);return o
C30,S30=math.cos(math.pi/6),.5
def iso(k,x,y,u,farben=('#8ecdf0','#5fa9d6','#d3eefc'),w=3.4):
    "Schraegbild, vordere untere linke Ecke bei (x,y): Vorderseite rechts, linke Seite links"
    q=lambda a,b,c:(x+(a-b)*C30*u,y-(a+b)*S30*u-c*u);F=[]
    N=np.argwhere(k);vorne,links,oben=farben
    for a,b,c in sorted(map(tuple,N),key=lambda t:(-(t[0]+t[1]),t[2])):
        i,j,l=a-1,b-1,c-1
        for leer,E,f in ((not k[a,b-1,c],((i,j,l),(i+1,j,l),(i+1,j,l+1),(i,j,l+1)),vorne),(not k[a-1,b,c],((i,j,l),(i,j+1,l),(i,j+1,l+1),(i,j,l+1)),links),(not k[a,b,c+1],((i,j,l+1),(i+1,j,l+1),(i+1,j+1,l+1),(i,j+1,l+1)),oben)):
            if leer:F.append((E,f))
    o=''.join(f'<path d="M'+'L'.join('%.1f %.1f'%q(*e) for e in E)+f'Z" fill="{f}" stroke="{f}" stroke-width="1"/>' for E,f in F)
    # sichtbare Kanten: Strahl zum Auge
    def frei(p):
        s=.05
        while s<sum(k.shape):
            z=(int(math.floor(p[0]-s))+1,int(math.floor(p[1]-s))+1,int(math.floor(p[2]+s))+1)
            if all(0<=z[t]<k.shape[t] for t in range(3)):
                if k[z]:return False
            elif z[0]<0 or z[1]<0 or z[2]>=k.shape[2]:return True
            s+=.05
        return True
    d='';ST=[]
    for ax in range(3):
        E=_kanten(k,ax)
        for i,j,l in np.argwhere(E):
            # Gitterpunkt (i,j) in den beiden anderen Achsen, Zelle l entlang ax
            r=[ (l-1,i,j),(i,l-1,j),(i,j,l-1)][ax];r=[r[0],r[1],r[2]]
            a=list(r);b=list(r);b[ax]+=1;m=[(s+t)/2 for s,t in zip(a,b)]
            if any(frei([m[0]+e[0],m[1]+e[1],m[2]+e[2]]) for e in ((.03,-.03,0),(-.03,.03,0),(.02,.02,.04),(-.02,-.02,-.04),(.03,0,.03),(0,.03,.03),(-.03,0,-.03),(0,-.03,-.03))):ST.append((tuple(a),tuple(b)))
    return o+P(''.join('M%.1f %.1fL%.1f %.1f'%(*q(*a),*q(*b)) for a,b in ST),'none',w)
def isogroesse(k,u):x,y,z=[n-2 for n in k.shape];return (x+y)*C30*u,(x+y)*S30*u+z*u,y*C30*u   # Breite, Hoehe, Abstand der vorderen Ecke vom linken Rand

# Zeichnungen fuer das Training zur IT-Pruefung: Struktogramme, Netzplaene, technische Zeichnungen
from apbild import *
BL='#e8f2fb';GE='#fff6cc';GN='#e6f4e0'
_W=lambda s,z:breite(s,z)
def _block(L,x,y,w,z=16):
    "Bloecke untereinander: 'Text' oder ('wenn',Bedingung,[ja],[nein]) oder ('schleife',Kopf,[Inhalt]). Gibt (SVG, Hoehe) zurueck"
    o='';y0=y;R=lambda x,y,w,h,f='#fff':f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" stroke="{INK}" stroke-width="2.4"/>'
    for b in L:
        if isinstance(b,str):
            h=34;o+=R(x,y,w,h)+text(x+11,y+22.5,b,z,anchor=0,halo=None);y+=h
        elif b[0]=='wenn':
            h=62;t=b[4] if len(b)>4 else .5;m=x+w*t;o+=R(x,y,w,h,GE)+P(f'M{x} {y}L{m} {y+h}L{x+w} {y}','none',2.4)+text(m,y+20,b[1],z,halo=None)+text(x+9,y+h-9,'ja',z-2,GRUEN,anchor=0,halo=None)+text(x+w-9,y+h-9,'nein',z-2,ROT,anchor=1,halo=None);y+=h
            A,ha=_block(b[2],x,y,w*t,z);B_,hb=_block(b[3],m,y,w*(1-t),z);hh=max(ha,hb);o+=R(x,y,w*t,hh)+R(m,y,w*(1-t),hh)+A+B_;y+=hh
        else:
            I,hi=_block(b[2],x+26,y+34,w-26,z);o+=R(x,y,w,34+hi,BL)+text(x+11,y+22.5,b[1],z,anchor=0,halo=None)+I;y+=34+hi
    return o,y-y0
def stru(name,L,w,alt,z=16):
    o,h=_block(L,3,3,w,z);return speicher(name,w+6,h+6,o,alt)
# ---------- Netzplaene: gleiche Symbole wie in netz.js ----------
_js=open('/home/claude/lernwebseite/netz.js').read()
GERAET={}
for _n in ('pc','laptop','server','drucker','router'):GERAET[_n]=re.search(rf"^{_n}:'(.*?)',?(?:}};)?$",_js,re.M)[1]
GERAET['switch']='<rect x="-44" y="-15" width="88" height="30" rx="5" fill="#5aa9d6"/><g fill="#fff" stroke-width="2.4">'+''.join(f'<rect x="{x}" y="-5" width="11" height="11"/>' for x in (-34,-20,-6,8,22))+'</g>'
def geraet(art,x,y,s=1):return f'<g transform="translate({x} {y}) scale({s})" stroke="{INK}" stroke-width="3.6" fill="none">{GERAET[art]}</g>'
def netzplan(name,b,h,G,K,alt,extra='',vor=''):
    "G = {id:(art,x,y,[Zeilen unter dem Geraet])}, K = [(id,id)]"
    o=vor+''.join(P(f'M{G[a][1]} {G[a][2]}L{G[c][1]} {G[c][2]}','none',5,'#7d8b93') for a,c in K)
    for i,(art,x,y,T) in G.items():
        o+=geraet(art,x,y)+''.join(text(x,y+(38 if art=='switch' else 50)+k*18,t,15.5 if k==0 else 14,INK if k==0 else BLAU) for k,t in enumerate(T))
    return speicher(name,b,h,o+extra,alt)

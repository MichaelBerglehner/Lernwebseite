# Helfer fuer Zeichnungen zur Computergrafik: Gluehbirne, Mauszeiger, Griffe, Stift, Stern, Berg, Tasse. Gebraucht von bilder-2-8-4.py und allem, was darauf aufbaut
from ort import *;import os,math,re,cv2,numpy as np;os.chdir(SEITE)
exec(open(HIER+'zeichnen_titelbilder.py').read())
sv=lambda n,b:save(f'i281-{n}',b)
INK='#111'
def birne(x,y,an):return (''.join(L(f'M{x+38*math.cos(a):.0f} {y+38*math.sin(a):.0f}L{x+47*math.cos(a):.0f} {y+47*math.sin(a):.0f}',4,'#ffd21f') for a in(-2.6,-2.05,-1.57,-1.1,-.55)) if an else '')+ci(x,y,30,'#ffd21f' if an else '#5d6b86',4)+L(f'M{x-8} {y+6}L{x-4} {y-8} {x} {y+2} {x+4} {y-8} {x+8} {y+6}',2.5)+r(x-12,y+26,24,18,'#aab4bf',3,3)
maus=lambda x,y,s=1,c='#fff':Gr(f'translate({x} {y}) scale({s})',P('M0 0L0 36L9 28L15 42L22 39L16 25L28 24Z',c,3.6))
griff=lambda x,y,a=11:r(x-a/2,y-a/2,a,a,'#fff',1,3)
rahmen=lambda x,y,w,h:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="#1766b0" stroke-width="3" stroke-dasharray="8 6"/>'+''.join(griff(x+i*w/2,y+j*h/2) for i in(0,1,2) for j in(0,1,2) if (i,j)!=(1,1))
raute=lambda x,y,a=13,c='#ffd21f':Gr(f'rotate(45 {x} {y})',r(x-a/2,y-a/2,a,a,c,1,3))
quad=lambda x,y,a=13,c='#ffd21f':r(x-a/2,y-a/2,a,a,c,1,3)
kreisg=lambda x,y,c='#8ed6f8':ci(x,y,7,c,3)
stift=lambda x,y,w,s=1,c='#ffd21f':Gr(f'translate({x} {y}) rotate({w}) scale({s})',r(-9,-78,18,64,c,2,4)+P('M-9-14L0 6L9-14Z','#ffe0c2',4)+P('M-3-1L0 6L3-1Z','#111',2)+r(-9,-90,18,13,'#f28ba8',3,4))
def sternp(x,y,R,ri,n=5,w=0):return 'M'+'L'.join(f'{x+(R if i%2==0 else ri)*math.sin(w+math.pi*i/n):.1f} {y-(R if i%2==0 else ri)*math.cos(w+math.pi*i/n):.1f}' for i in range(2*n))+'Z'
berg=lambda x,y,s=1,c='#3e6f8e':Gr(f'translate({x} {y}) scale({s})',P('M-70 40L-22-38L4 0L22-22L72 40Z',c,4.5)+P('M-22-38L-3-9L-15-14L-23-2L-34-17Z','#fff',3.5))
def tasse(x,y,s,innen):
    return Gr(f'translate({x} {y}) scale({s})',f'<ellipse cx="0" cy="66" rx="112" ry="26" fill="#a83a1f" stroke="#111" stroke-width="5"/>'+P('M70 0Q112-4 108 24T66 42',w=15)+P('M70 0Q112-4 108 24T66 42',w=6,s='#c9472a')+P('M-76-28Q-74 58-36 68H36Q74 58 76-28Z','#c9472a',5)+f'<ellipse cx="0" cy="-28" rx="76" ry="27" fill="#fff" stroke="#111" stroke-width="5"/>'+innen)

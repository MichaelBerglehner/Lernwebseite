import math,random
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
F=TTFont('/usr/share/fonts/truetype/google-fonts/ofl/comicrelief/ComicRelief-Bold.ttf');G=F.getGlyphSet();C=F.getBestCmap();U=F['head'].unitsPerEm
def txt(x,y,s,size,fill='#111',st='',rot=0,anchor=.5):
    k=size/U;w=sum(G[C[ord(c)]].width for c in s)*k;o='';cx=-w*anchor
    for c in s:
        g=G[C[ord(c)]];p=SVGPathPen(G,ntos=lambda v:f'{v:.0f}');g.draw(p);o+=f'<path transform="translate({cx:.1f} 0) scale({k:.4f} {-k:.4f})" d="{p.getCommands()}"/>';cx+=g.width*k
    return f'<g transform="translate({x} {y}) rotate({rot})" fill="{fill}" stroke="{st or "none"}" stroke-width="{3/k if st else 0:.0f}" stroke-linejoin="round" paint-order="stroke">{o}</g>'
def P(d,f='none',w=3,s='#111',e=''):return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" {e}/>'
def ci(x,y,r,f='none',w=3,s='#111'):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{s}" stroke-width="{w}"/>'
def save(n,b):open(f'bilder/mathe/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 251" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n')
R=random.Random(3)
# 0 Zahlenmonster
b='<rect width="390" height="251" fill="#14284f"/>'
for _ in range(26):b+=ci(R.randint(0,390),R.randint(0,251),R.choice([2,3]),'#ffffff55',0)
def auge(x,y,r=11):return ci(x,y,r,'#fff',2.5)+ci(x+2,y+2,r*.45,'#111',0)
b+=txt(62,236,'3',150,'#ff7a1a','#111',-8)+auge(48,150)+auge(76,146)+P('M44 172Q60 186 78 168Z','#fff',2.5)
b+=txt(196,246,'8',200,'#b45be0','#111',4)+auge(184,142,13)+auge(216,144,13)+P('M184 168Q202 182 220 169','none',4)
b+=txt(328,236,'5',160,'#8ed32b','#111',9)+auge(318,152)+auge(346,156)+P('M314 174Q330 192 350 178Z','#e2447a',2.5)
save('gw5',b)
# 1 Zahlenschloss
b='<rect width="390" height="251" fill="#fdf6e3"/>'
for i,(c,d,n) in enumerate((('#f59aa8','#dd7586','2'),('#e53935','#b8231f','5'),('#ff9a2e','#db7612','7'),('#ffd93b','#dfb513','4'))):
    x=30+i*80;z=int(n)
    b+=P(f'M{x} 100Q{x} 66 {x+34} 66Q{x+68} 66 {x+68} 100V204Q{x+68} 238 {x+34} 238Q{x} 238 {x} 204Z',c)+P(f'M{x+52} 70Q{x+68} 76 {x+68} 100V204Q{x+68} 230 {x+52} 235Z',d,0)
    b+=txt(x+32,108,str((z-1)%10),40,'#11111199')+txt(x+32,236,str((z+1)%10),40,'#11111199')
b+=P('M12 122H350L378 134V184L350 192H12Z','#8fa3b5',4)+P('M350 122 378 134V184L350 192Z','#6d8194',3)
for i,(c,n) in enumerate((('#ffc2cb','2'),('#ff6b66','5'),('#ffb660','7'),('#ffe878','4'))):
    x=30+i*80;b+=f'<rect x="{x+3}" y="132" width="60" height="50" rx="5" fill="{c}" stroke="#111" stroke-width="3"/>'+txt(x+33,173,n,46)
save('nat',b)
# 2 Zahlenmengen
b='<rect width="390" height="251" fill="#4fc0f5"/>'+f'<ellipse cx="205" cy="152" rx="160" ry="92" fill="#8ed6f8" stroke="#fff" stroke-width="4"/><ellipse cx="236" cy="152" rx="116" ry="70" fill="#b4e4fb" stroke="#fff" stroke-width="4"/><ellipse cx="270" cy="150" rx="70" ry="48" fill="#dcf3ff" stroke="#fff" stroke-width="4"/>'
b+=txt(74,140,'Z',34,'#8a5a00')+txt(146,142,'N',32,'#0d7a5f')+txt(166,150,'0',19,'#0d7a5f')+txt(222,142,'N',32,'#1b44c4')
for x,y,n in((74,182,'−4'),(98,212,'−15'),(160,190,'0'),(262,142,'1'),(302,160,'17'),(264,182,'3')):b+=txt(x,y,n,25)
save('ganz',b)
# 3 Schatzkarte
b='<rect width="390" height="251" fill="#ecd9ad"/>'+P('M0 0H390V251H0Z','none',10,'#c9a869')
for x in range(15,390,30):b+=P(f'M{x} 0V251','none',1,'#c2a56b')
for y in range(11,251,30):b+=P(f'M0 {y}H390','none',1,'#c2a56b')
b+=P('M8 191H380M372 185 382 191 372 197','none',3.5)+P('M45 246V20M39 28 45 18 51 28','none',3.5)
for i in range(1,11):b+=P(f'M{45+30*i} 187V195','none',2.5)
for i in(2,4,6,8,10):b+=txt(45+30*i,214,str(i),18)
b+=P('M75 161Q120 120 165 161T255 131T345 71','none',4,'#8a5a2b','stroke-dasharray="3 10"')
for x,y in((75,161),(255,131)):b+=P(f'M{x-8} {y-8} {x+8} {y+8}M{x+8} {y-8} {x-8} {y+8}','none',6,'#c4281c')
b+=P('M333 59 357 83M357 59 333 83','none',9,'#c4281c')
for x,y in((285,184),(306,180),(180,186),(200,182)):b+=P(f'M{x} {y}V{y-10}','none',4,'#6d4a31')+P(f'M{x-13} {y-9} {x} {y-40} {x+13} {y-9}Z','#5b8f4a',2.5)
b+=P('M96 238 116 210 136 238Z','#d9792b',3)+P('M109 238 116 221 123 238Z','#5b3a1c',2)
save('geo5',b)
# 4 Groessen: zwei Kinder messen
b='<rect width="390" height="251" fill="#dfeef7"/><rect y="226" width="390" height="25" fill="#c79a62"/>'+P('M0 226H390','none',3)
b+='<rect x="184" y="34" width="30" height="192" fill="#ffd93b" stroke="#111" stroke-width="3"/>'
for i in range(1,19):b+=P(f'M184 {226-i*10}h{16 if i%5==0 else 9}','none',2)
def kind(x,top,h,t,haar,rechts,arm):
    r=25;y=top+r;s=1 if rechts else -1
    o=P(f'M{x-8} {y+r+58}V224h-9M{x+8} {y+r+58}V224h9','none',5,'#23507c')+P(f'M{x-16} {y+r+4}Q{x} {y+r-4} {x+16} {y+r+4}L{x+19} {y+r+62}H{x-19}Z',t)
    o+=arm+ci(x,y,r,'#ffe0c2')+haar(x,y,r)+ci(x-8,y+2,2.8,'#111',0)+ci(x+8,y+2,2.8,'#111',0)+P(f'M{x-8} {y+11}Q{x} {y+18} {x+8} {y+11}','none',2.6);return o
h1=lambda x,y,r:P(f'M{x-r-1} {y+16}Q{x-r-8} {y-30} {x} {y-r-6}Q{x+r+8} {y-30} {x+r+1} {y+16}Q{x+r-2} {y-6} {x+8} {y-14}Q{x-8} {y-6} {x-r+2} {y-4}Z','#7a3f1d')
h2=lambda x,y,r:P(f'M{x-r} {y-4}Q{x-r-3} {y-26} {x-8} {y-r-7}L{x} {y-r-2}L{x+9} {y-r-8}Q{x+r+5} {y-24} {x+r} {y-4}Q{x+10} {y-14} {x-6} {y-12}Q{x-18} {y-10} {x-r} {y-4}Z','#3b2a20')
b+=kind(118,94,0,'#e2653a',h1,1,P('M104 152Q86 168 92 186M132 152Q150 166 146 184','none',5))
b+=kind(284,50,0,'#5a9a4b',h2,0,P('M270 108Q232 104 208 92M298 108Q318 126 312 150','none',5))
b+=P('M118 88H184','none',3,'#c4281c','stroke-dasharray="6 6"')+P('M214 44H284','none',3,'#c4281c','stroke-dasharray="6 6"')
save('groe',b)
# 5 Tangram
b='<rect width="390" height="251" fill="#fff"/>'
T=[([(0,0),(8,0),(4,4)],'#1e88e5'),([(0,0),(0,8),(4,4)],'#d81b60'),([(8,0),(8,4),(6,2)],'#f4511e'),([(4,4),(6,2),(8,4),(6,6)],'#2eac2e'),([(4,4),(6,6),(2,6)],'#00a3a3'),([(0,8),(2,6),(6,6),(4,8)],'#ff9800'),([(4,8),(8,8),(8,4)],'#6f3cc4')]
def poly(p,c,ox,oy,k):return P('M'+'L'.join(f'{ox+x*k:.0f} {oy+y*k:.0f}' for x,y in p)+'Z',c,2.5)
for p,c in T:b+=poly(p,c,232,98,17.5)
hx=[([(0,4),(4,0),(8,4)],'#1e88e5'),([(0,4),(4,4),(4,8),(0,8)],None)]
# Haus aus denselben sieben Teilen
H=[([(0,3),(4,-1),(8,3)],'#1e88e5'),([(1,3),(1,7),(5,7)],None)]
for p,c in ([(0,0),(8,0),(4,-4)],'#1e88e5'),([(1.17,0),(6.83,0),(6.83,0)],'#fff'):pass
for p,c in T:
    m=(sum(x for x,_ in p)/len(p),sum(y for _,y in p)/len(p));q=[(x+(m[0]-4)*.28,y+(m[1]-4)*.28) for x,y in p];b+=poly(q,c,42,110,14)
save('umf',b)
# 6 Daten
b='<rect width="390" height="251" fill="#fff"/>'
for y in range(100,221,30):b+=P(f'M22 {y}H190','none',1.5,'#cfd6da')
for i,(h,c) in enumerate(((112,'#c4281c'),(84,'#ff9800'),(66,'#2f6b2a'),(46,'#8ed32b'),(20,'#e88a94'))):b+=f'<rect x="{32+i*32}" y="{220-h}" width="22" height="{h}" fill="{c}" stroke="#111" stroke-width="2.5"/>'
b+=P('M22 90V220H194','none',3.5)
a=-90;cx,cy,r=292,156,74
for v,c in((34,'#c4281c'),(26,'#ff9800'),(20,'#2f6b2a'),(14,'#8ed32b'),(6,'#e88a94')):
    e=a+v*3.6;p=lambda t:f'{cx+r*math.cos(math.radians(t)):.1f} {cy+r*math.sin(math.radians(t)):.1f}'
    b+=P(f'M{cx} {cy}L{p(a)}A{r} {r} 0 0 1 {p(e)}Z',c,2.5);a=e
save('dat5',b)

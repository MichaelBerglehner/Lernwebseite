# Titelbilder der Kacheln im Pruefungstraining (bilder/pruefung/k-*.svg) im Comicstil. Aufruf: bilderap.py [Name ...]
import os,math,re,sys;os.chdir('/home/claude/lernwebseite')
_q=open('/home/claude/bilder284.py').read().split('# ================= Titelbilder')[0];exec(_q)
nur=sys.argv[1:]
def kp(n,b):
    if nur and n not in nur:return
    open(f'bilder/pruefung/k-{n}.svg','w').write(re.sub(r'(?<![\d.])([1-9]\d*\.\d\d)\d+',r'\1',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 251" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n'))
karopapier=lambda c='#fdfdf6',l='#cfe0ee':W(c)+L(''.join(f'M{x} 0V251' for x in range(15,390,30))+''.join(f'M0 {y}H390' for y in range(11,251,30)),1.6,l)
kurve=lambda fn,a,b,w,c,e='':L('M'+'L'.join(f'{x:.1f} {fn(x):.1f}' for x in [a+(b-a)*i/70 for i in range(71)]),w,c,e)
ax=lambda x0,y0:L(f'M10 {y0}H380M369 {y0-8}L381 {y0} 369 {y0+8}M{x0} 247V66M{x0-8} 78L{x0} 66 {x0+8} 78',4)
bleistift=lambda x,y,w,s=1:stift(x,y,w,s)
rechner=lambda x,y,s=1,aus=True:Gr(f'translate({x} {y}) scale({s})',r(-38,-54,76,108,'#5a666c',10,5)+r(-28,-44,56,24,'#cdeab6',4,4)+''.join(r(-28+i*20,-10+j*20,15,14,'#ff9a2e' if i==2 else '#fff',3,3) for i in range(3) for j in range(3))+(L('M-54-58L54 58M54-58L-54 58',17)+L('M-54-58L54 58M54-58L-54 58',9,'#e8483b') if aus else ''))
# ---------- Mathematik II/III ----------
kp('m2-1',karopapier()+ax(135,191)+L('M12 214L330 84',6.5,'#d8342a')+kurve(lambda x:233-((x-225)/28)**2*-1*0-0+((x-225)/27.5)**2*-14+0 if False else 236-((x-225)/27.5)**2*14,150,300,7,'#1766b0')+ci(225,236,8,'#ffd21f',4)+Gr('translate(330 176)',bleistift(0,0,28,.95)))
b=W('#e6f1d8')+rechner(304,154,1.12)+r(34,82,176,150,'#fffdf2',6,4.5)+L(''.join(f'M50 {y}H194' for y in range(112,226,24)),2.2,'#cfe0ee')+txt(122,132,'π ≈ 3',38,'#1766b0')+txt(122,176,'(x − 2)²',30)+txt(122,216,'9² + 12²',30,'#1f7a2e')
kp('m2-2',b)
b=W('#fff1d6')
def bz(x,y,x2,y2):return L(f'M{x} {y}L{x2} {y2}',5)
b+=bz(40,150,118,108)+bz(40,150,118,196)+bz(118,108,196,84)+bz(118,108,196,130)+bz(118,196,196,174)+bz(118,196,196,220)+ci(40,150,8,'#111',0)
for x,y,c_ in((118,108,'#1766b0'),(118,196,'#e8483b'),(196,84,'#1766b0'),(196,130,'#e8483b'),(196,174,'#1766b0'),(196,220,'#e8483b')):b+=ci(x,y,16,c_,4.5)
b+=L('M240 226H378M368 218l11 8-11 8M246 236V78M238 90l8-13 8 13',4)+kurve(lambda x:214-12*2.718281828**((x-250)/52),250,366,8,'#1f7a2e')
kp('m2-3',b)
b=W('#cfeefc')+Gr('translate(218 0)',P('M-52 128L0 246 52 128Z','#f2c98a',5)+L('M-38 160L18 206M-20 134L34 168M38 160L-18 206M20 134L-34 168',3,'#c98a4b')+P('M-58 128A58 58 0 0 1 58 128Z','#ff9db4',5)+L('M-30 100q8-18 24-22',5,'#fff')+L('M0 56V34M0 246V250',3.5,'#d8342a','stroke-dasharray="9 7"'))
b+=L('M120 150Q104 196 170 214',7,'#6a3d9a')+P('M160 200L186 218 158 228Z','#6a3d9a',0)+L('M318 150Q334 104 272 88',7,'#6a3d9a')+P('M282 102L254 84 284 74Z','#6a3d9a',0)
kp('m2-4',b)
gx=lambda x:226-(x-20)*.33;pa=lambda x:92+((x-215)/36)**2*13
b=karopapier()+ax(75,206)+P(f'M170 {pa(170):.0f}V{gx(170):.0f}L278 {(pa(170)+gx(170))/2:.0f}Z','#ffd21fcc',5,'#e0720c')+kurve(pa,86,344,7,'#1766b0')+L(f'M20 226L372 {gx(372):.0f}',6.5,'#d8342a')
b+=''.join(ci(x,y,7.5,'#fff',4.5) for x,y in((170,pa(170)),(170,gx(170)),(278,(pa(170)+gx(170))/2)))
kp('m2-5',b)
b=W('#fff6d8')+P('M50 226L116 92H262L346 226Z','#ffe9a8',0)+P('M50 226L116 92A149 149 0 0 1 199 226Z','#ffb1a8',0)+P('M50 226L116 92H262L346 226Z','none',6)+L('M116 92A149 149 0 0 1 199 226',7,'#d8342a')+L('M116 92L346 226',4,'#1766b0','stroke-dasharray="10 9"')+P('M50 226L68 189A41 41 0 0 1 91 226Z','#ffd21f',4)
b+=''.join(ci(x,y,7.5,'#fff',4.5) for x,y in((50,226),(116,92),(262,92),(346,226)))
kp('m2-6',b)
b=W('#fbe3b8')+ci(332,62,24,'#ffd21f',4)+P('M-10 206Q180 188 400 210V262H-10Z','#eac27a',4)+P('M200 68L78 206 156 238Z','#f3cf86',5)+P('M200 68L156 238 316 198Z','#d9a452',5)+L('M78 206L232 172 316 198M200 68L232 172',3.5,'#7a4a21','stroke-dasharray="9 8"')+L('M200 68V206',5,'#d8342a','stroke-dasharray="11 9"')+ci(200,206,6.5,'#d8342a',3.5)+ci(262,136,8,'#1766b0',4)+L('M200 206L262 136',4.5,'#1766b0')
kp('m2-7',b)

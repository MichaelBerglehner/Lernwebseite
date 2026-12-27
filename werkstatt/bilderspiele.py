# Titelbilder der Lernspiele (bilder/spiele/*.svg) im Comicstil. Aufruf: bilderspiele.py [Name ...]
import os,math,re,sys;os.chdir('/home/claude/lernwebseite')
_q=open('/home/claude/bilder284.py').read().split('# ================= Titelbilder')[0];exec(_q)
import importlib.util
_s=importlib.util.spec_from_file_location('h','/home/claude/hoernchen.py');H=importlib.util.module_from_spec(_s);_s.loader.exec_module(H)
nur=sys.argv[1:]
def sp(n,b):
    if nur and n not in nur:return
    open(f'bilder/spiele/{n}.svg','w').write(re.sub(r'(?<![\d.])([1-9]\d*\.\d\d)\d+',r'\1',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 251" preserveAspectRatio="xMidYMax slice"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>\n'))
hoernchen=lambda x,y,k,hoch=True,links=False:f'<g stroke="{H.STRICH}" transform="translate({x+100*k if hoch else x} {y}) '+(f'rotate(90) scale({k})' if hoch else f'scale({k if links else -k} {k}) translate(0 -100)')+f'">{H.tier()}</g>'
nuss=lambda x,y,k=1:Gr(f'translate({x} {y}) scale({k})',P('M-17-4Q-18 22 0 30Q18 22 17-4Z','#d98b2b',3.5)+P('M-22-4Q-20-22 0-22Q20-22 22-4Q0 5-22-4Z','#7a4a22',3.5)+L('M0-22q0-9 7-13',3.5)+L('M-8 4q0 9 5 15',3,'#f7c777'))
ahorn=lambda x,y,w,k=1,c='#d8432b':Gr(f'translate({x} {y}) rotate({w}) scale({k})',P('M0-19L4.5-9 10-13 8.5-3 17-6 13 3 15.5 6.5 4 9.5 1.5 9 1.5 19H-1.5L-1.5 9-4 9.5-15.5 6.5-13 3-17-6-8.5-3-10-13-4.5-9Z',c,2.5))
def krone(K,c='#f7c548',c2='#f9cf5c'):return ''.join(ci(x,y,q,c,7) for x,y,q in K)+''.join(ci(x,y,q,c if i%2 else c2,0) for i,(x,y,q) in enumerate(K))
# 10-Minuten-Training: Eichhoernchen am Stamm, Stoppuhr
b=W('#cfeefc')+P('M-10 214Q120 176 400 206V260H-10Z','#a9d977',0)+krone([(330,-8,70),(392,40,60),(270,6,50),(226,-14,46),(150,-22,50)])
b+=P('M274 262Q288 160 284-10H344Q342 160 358 262Z','#7a4f33',4.5)+L('M300 236Q306 190 302 150M328 190Q330 140 326 100M306 110Q308 70 304 30',4,'#5b3a29')
b+=''.join(ci(314,212-i*37,14,'#ffd21f' if i<2 else '#fff4d6',3)+txt(314,219-i*37,str(i+1),20) for i in range(6))
b+=f'<g transform="translate(558 0) scale(-1 1)">{hoernchen(276,92,.6)}</g>'+''.join(ahorn(*a) for a in((226,50,20,1),(372,92,-30,1.1),(182,232,40,.9,'#e8702a'),(26,60,-20,.8)))
# Stoppuhr
b+=P('M88 74h28v16H88Z','#5a666c',4)+r(82,62,40,14,'#8b969b',5,4)+Gr('rotate(40 102 156)',r(94,72,16,14,'#5a666c',3,4))+ci(102,160,72,'#e8483b',5)+ci(102,160,57,'#fff',4)+P('M102 160V108A52 52 0 1 1 57 134Z','#ffd21f',0)+ci(102,160,57,'none',4)
b+=''.join(L(f'M{102+48*math.sin(math.radians(g)):.0f} {160-48*math.cos(math.radians(g)):.0f}L{102+54*math.sin(math.radians(g)):.0f} {160-54*math.cos(math.radians(g)):.0f}',4) for g in range(0,360,30))+L('M102 160V122M102 160L74 143',6)+ci(102,160,6,'#111',0)
sp('training',b)

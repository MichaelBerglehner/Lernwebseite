const P=require(__dirname+'/../js/pruefungen/python.js');const {execFileSync}=require('child_process');const fs=require('fs');let ok=0,bad=0;
// Vergleich mit echtem Python
const PROG=[
["x=3\ny=4\nprint(x+y, x*y, x/y, x//y, x%y, x**y)\nprint(-7//2, -7%3, 7.5//2, 2**-1, 10/5)\n"],
["name=input('Name? ')\nalter=int(input('Alter? '))\nprint('Hallo',name)\nprint(f'In 5 Jahren bist du {alter+5}.')\nprint('a'+str(alter)+'b')\n",["Mia","14"]],
["for i in range(1,11,3):\n    print(i,end=' ')\nprint()\nfor i in range(5,0,-1):\n    print(i)\n"],
["n=10\nwhile n>0:\n    n-=3\n    if n==4:\n        continue\n    print(n)\nelse_=1\nprint(else_)\n"],
["L=[3,1,2]\nL.append(5)\nL.sort()\nprint(L,len(L),L[0],L[-1],sum(L),max(L),min(L))\nL[1]=9\nprint(L[1:3])\nfor x in L:\n    if x%2==0 or x>8:\n        print(x)\n"],
["def f(a,b=2):\n    '''hilfe'''\n    if a>b:\n        return a-b\n    elif a==b:\n        return 0\n    else:\n        return b-a\nprint(f(5),f(2),f(1,7),f(b=1,a=4))\n".replace("    '''hilfe'''\n","")],
["import math\nprint(round(4.35,1),round(0.125,2),round(1.005,2),round(-2.5),round(-1.255,2),round(1234.5678,1),round(math.pi,2),math.sqrt(16),round(2.5),round(3.5),round(2.675,2))\nprint(1e3,0.1+0.2,1/3,100000000000000000.0,1.5e-7)\n"],
["s='Informatik'\nprint(s[0],s[-1],s[2:5],s.upper(),len(s),'form' in s)\nfor b in s:\n    if b in 'aeiou':\n        print(b,end='-')\nprint()\nprint(s*2,'x'*3)\n"],
["print(True and False, not True, 3<5<4, 1==1.0, 'a'<'b')\nx=5\nprint('groß' if x>3 else 'klein')\n"],
["def fak(n):\n    if n<=1:\n        return 1\n    return n*fak(n-1)\nprint(fak(10))\nq=[i*i for i in range(6) if i%2]\nprint(q)\n"],
["d={'a':1,'b':2}\nd['c']=3\nfor k,v in d.items():\n    print(k,v)\nprint(d)\na,b=3,4\na,b=b,a\nprint(a,b,(1,2))\n"],
["summe=0\nfor zahl in [2.5,3,4]:\n    summe=summe+zahl\nprint(summe/3)\nprint(f'{summe:.2f} {7:03d} {0.256:.1%} {12:5}|')\n"],
["z=0\ndef plus():\n    global z\n    z+=1\nplus()\nplus()\nprint(z)\n"],
["x=7\nif x>5:\n    if x>6:\n        print('A')\n    print('B')\nprint('C')\n"],
["i=0\nwhile True:\n    i=i+1\n    if i>=5:\n        break\nprint(i)\n# Kommentar\nprint(  'fertig'  ) # Ende\n"],
["print(int('12')+float('1.5'),str(3.0),int(7.9),abs(-3),bool(0))\nprint('a','b',sep='-')\nprint('eins\\nzwei')\n"],
["w='Haus Boot Auto'.split()\nprint(w,sorted(w),'-'.join(w))\nw.remove('Boot')\nw.insert(0,'Zug')\nprint(w,w.index('Auto'),w.count('Zug'))\n"],
];
for(const [c,e=[]] of PROG){const real=execFileSync('python3',['-I','-c',"import builtins\nE=iter("+JSON.stringify(e)+")\nbuiltins.input=lambda p='':next(E)\n"+c]).toString();let mine;try{mine=P.still(c,e).aus}catch(x){mine='FEHLER '+x.zeile+' '+x.message+' '+(x.stack||'')}if(mine===real)ok++;else{bad++;console.log('ANDERS\n'+c+'--- echt\n'+real+'--- hier\n'+mine)}}
// Fehlermeldungen
const F=[["if 3>2\n    print(1)",1,/Doppelpunkt/],["if 3>2:\nprint(1)",2,/eingerückt/],["print(x)",1,/gibt es noch nicht/],["Print(1)",1,/Meinst du print/],["a=input('')\nprint(a+1)",2,/Zahl/],["print('a)",1,/Anführungs/],["print(1",1,/Klammer/],["x=5\nprint('Wert: '+x)",2,/str/],["L=[1,2]\nprint(L[2])",2,/Stellen 0 bis 1/],["print(5/0)",1,/teilen/],["while True:\n    x=1",0,/lange/],["int('3,5')",1,/Punkt/],["x=3,5\nprint(x)",1,/Punkt/],["if x=3:\n    print(1)",1,/zwei Gleichheits/],["  x=1",1,/erste Zeile/],["for i in 5:\n    print(i)",1,/range/],["def f(x):\n    return x\nprint(f())",3,/fehlt ein Wert/],["else:\n    print(1)",1,/fehlt ein if/],["print(„Hallo“)",1,/gerade/],["zahl = 5\nif zahl > 3:\n  print('a')\n    print('b')",4,/eingerückt/],["x=5\nprint x",2,/Hier fehlt/],["print",1,/Klammern/]];
for(const [c,z,re] of F){try{P.still(c,["7"]);bad++;console.log('kein Fehler bei',c)}catch(e){if(re.test(e.message)&&(!z||e.zeile==z))ok++;else{bad++;console.log('Fehlertext',JSON.stringify(c),e.zeile,e.message)}}}
// Tests
const T=[["a=int(input())\nprint(a*2)",[{ein:["4"],aus:["8"]}],1],["a=int(input())\nprint(a*3)",[{ein:["4"],aus:["8"]}],0],["print(18)",[{aus:["8"]}],0],["print(8.0)",[{aus:["8"]}],1],["print(8.5)",[{aus:["8"]}],0],["def f(x):\n    return x*x",[{fn:"f",mit:[3],gibt:9}],1],["def f(x):\n    print(x*x)",[{fn:"f",mit:[3],gibt:9}],0],["print('Gerade')",[{aus:["gerade"],nicht:["ungerade"]}],1],["print(2.50)",[{aus:["2.5"]}],1],["print(12.345)",[{aus:["12.34"]}],0]];
for(const [c,t,s] of T){const r=P.teste(c,t);if(!!r.ok==!!s)ok++;else{bad++;console.log('Test',c,r)}}
console.log(ok,'ok',bad,'falsch');console.log(P.teste("a=int(input())\nprint(a*3)",[{ein:["4"],aus:["8"]}]).m);

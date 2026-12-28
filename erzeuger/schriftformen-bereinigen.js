// Zeichen, deren Teile sich überlappen, zu einer Form vereinigen (danach reicht überall die Füllregel "evenodd")
const fs=require('fs'),PFADE=require('../js/werkstatt/pfade.js'),D=__dirname+'/../js/werkstatt/schriftformen.js';let q=fs.readFileSync(D,'utf8');
const S=eval(q.replace('const SCHRIFTEN=','globalThis.X=')+';X');let n=0,neu=[];
for(const [k,s] of Object.entries(S))for(const [z,[b,d]] of Object.entries(s.z)){if(!d)continue;const T=PFADE.lies(d),[x0,y0,x1,y1]=PFADE.rahmen(T);let anders=false;
  const G=26;for(let i=0;i<G&&!anders;i++)for(let j=0;j<G&&!anders;j++){const x=x0+(i+.37)/G*(x1-x0),y=y0+(j+.61)/G*(y1-y0);anders=PFADE.innen(T,x,y,"evenodd")!=PFADE.innen(T,x,y,"nonzero")}
  if(anders){const R=PFADE.saubern(T);let f=0,g=0;for(let i=0;i<60;i++)for(let j=0;j<60;j++){const x=x0+(i+.43)/60*(x1-x0),y=y0+(j+.57)/60*(y1-y0);g++;f+=PFADE.innen(R,x,y,"evenodd")!=PFADE.innen(T,x,y,"nonzero")}if(f/g>.004)console.log('ungenau',k,z,f,g);s.z[z][1]=PFADE.d(R,0);n++;neu.push(k+':'+z)}}
const kopf=q.slice(0,q.indexOf('const SCHRIFTEN'));fs.writeFileSync(D,kopf+'const SCHRIFTEN={\n'+Object.entries(S).map(([k,s])=>`${k}:{name:${JSON.stringify(s.name)},gross:${s.gross},z:${JSON.stringify(s.z)}}`).join(',\n')+'\n};\n');console.log(n,'Zeichen bereinigt',neu.join(' '))

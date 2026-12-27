/* Übungstabelle für Modul 1.6: eine kleine Tabellenkalkulation im Browser. Sie rechnet wie Excel (deutsche Schreibweise) und prüft Aufträge.
   Ein Schritt mit art "rechenblatt" hat: tabelle {spalten, zeilen, breiten {A: 120}, zellen {A1: "Text", B2: "3,5", C2: "=B2*2"}, format {"A1:C1": "fett mitte grau"}, leiste "schrift zahl dia"}
   und auftraege [[Text, Bereich, Prüfung], ...]. Prüfung: l = Lösung (Eingabe in die erste Zelle, bei Formeln für den ganzen Bereich nach unten und rechts kopiert, oder eine Liste),
   fn = diese Funktion muss vorkommen, fmt = Formate ("fett mitte farbe rahmen verbunden"), zf = Zahlenformat ("euro", "prozent", "datum", "eigen:Stück"), dia = Diagrammart, tipp = Hinweis.
   Formeln vergleicht das Programm nicht als Text: Es rechnet beide mit veränderten Zahlen nach. Jeder richtige Weg zählt. */
const RECHENBLATT = (() => {
const S=n=>String.fromCharCode(65+n),nr=z=>{const m=/^\$?([A-Z])\$?(\d+)$/.exec(z);return m&&[m[1].charCodeAt(0)-65,m[2]-1]},name=(s,z)=>S(s)+(z+1);
const bereich=b=>{const [a,e=a]=b.split(":"),p=nr(a),q=nr(e),r=[];for(let z=Math.min(p[1],q[1]);z<=Math.max(p[1],q[1]);z++)for(let s=Math.min(p[0],q[0]);s<=Math.max(p[0],q[0]);s++)r.push(name(s,z));return r};
const TAGE=["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"],MON=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const LISTEN=[TAGE,TAGE.map(t=>t.slice(0,2)),MON,MON.map(m=>m.slice(0,3))];
class Fehler extends Error{}
const TAG=864e5,NULL=Date.UTC(1899,11,30),datum=(t,m,j)=>{const d=new Date(Date.UTC(j,m-1,t));return d.getUTCMonth()==m-1?Math.round((d-NULL)/TAG):null};
// Was wurde eingetippt? Ergebnis: Zahl, Text oder Formel und dazu das passende Zahlenformat
function lies(e){
  const x=e.trim();let m;if(!x)return {};if(x[0]=="=")return {f:x};if(x[0]=="'")return {v:x.slice(1),zf:"text"};
  if(m=/^([+-]?)(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?\s*(€|%)?$/.exec(x)){const v=+(m[1]+m[2].replace(/\./g,"")+(m[3]||"").replace(",","."));return m[4]=="%"?{v:v/100,zf:"prozent",n:m[3]?m[3].length-1:0}:m[4]?{v,zf:"euro"}:{v}}
  if(m=/^(\d{1,2})[./](\d{1,2})[./]?(\d{4}|\d{2})?$/.exec(x)){const j=m[3]?(+m[3]<100?2000+ +m[3]:+m[3]):new Date().getFullYear(),v=datum(+m[1],+m[2],j);if(v!=null)return {v,zf:m[3]?"datum":"tagmonat"}}
  if(m=/^(\d{1,2}):(\d{2})$/.exec(x))if(m[1]<24&&m[2]<60)return {v:(+m[1]+m[2]/60)/24,zf:"zeit"};
  return {v:e};
}
// Formel in Stücke zerlegen und ausrechnen
const WORT=/\s*(?:(\d+(?:,\d+)?)|"([^"]*)"|(\$?[A-Za-z]\$?\d{1,3})(?![A-Za-z0-9(])|([A-Za-zÄÖÜäöü][A-Za-zÄÖÜäöü.]*)|([-+*/^&():;%]))/y;
function stuecke(f){const r=[];WORT.lastIndex=1;while(WORT.lastIndex<f.length){if(!f.slice(WORT.lastIndex).trim())break;const m=WORT.exec(f);if(!m)throw new Fehler("#NAME?");r.push(m[1]!=null?["n",+m[1].replace(",",".")]:m[2]!=null?["s",m[2]]:m[3]?["z",m[3].toUpperCase().replace(/\$/g,"")]:m[4]?["w",m[4].toUpperCase()]:["o",m[5]])}return r}
const FN={SUMME:a=>a.reduce((x,y)=>x+y,0),ANZAHL:a=>a.length,MITTELWERT:a=>{if(!a.length)throw new Fehler("#DIV/0!");return a.reduce((x,y)=>x+y,0)/a.length},MIN:a=>a.length?Math.min(...a):0,MAX:a=>a.length?Math.max(...a):0};
function rechne(f,hol){
  const T=stuecke(f);let i=0;const o=x=>T[i]?.[0]=="o"&&T[i][1]==x&&++i,z=v=>{if(v==null)return 0;if(typeof v!="number")throw new Fehler("#WERT!");return v};
  const summe=()=>{let a=mal();for(;;){if(o("+"))a=z(a)+z(mal());else if(o("-"))a=z(a)-z(mal());else return a}};
  const mal=()=>{let a=hoch();for(;;){if(o("*"))a=z(a)*z(hoch());else if(o("/")){const b=z(hoch());if(!b)throw new Fehler("#DIV/0!");a=z(a)/b}else return a}};
  const hoch=()=>{let a=vor();while(o("^"))a=z(a)**z(vor());return a};
  const vor=()=>{if(o("-"))return -z(vor());if(o("+"))return vor();let a=teil();while(o("%"))a=z(a)/100;return a};
  const teil=()=>{const t=T[i++];if(!t)throw new Fehler("FORMEL");if(t[0]=="n"||t[0]=="s")return t[1];if(t[0]=="z"){if(T[i]?.[1]==":")throw new Fehler("#WERT!");return hol(t[1])}
    if(t[0]=="w"){if(!FN[t[1]]||!o("("))throw new Fehler("#NAME?");const W=[];if(!o(")"))for(;;){if(T[i]?.[0]=="z"&&T[i+1]?.[1]==":"&&T[i+2]?.[0]=="z"){bereich(T[i][1]+":"+T[i+2][1]).forEach(c=>{const v=hol(c);if(typeof v=="number")W.push(v)});i+=3}else if(T[i]?.[0]=="z"&&/^[;)]$/.test(T[i+1]?.[1])){const v=hol(T[i++][1]);if(typeof v=="number")W.push(v)}else W.push(z(summe()));if(o(")"))break;if(!o(";"))throw new Fehler("FORMEL")}return FN[t[1]](W)}
    if(t[1]=="("){const a=summe();if(!o(")"))throw new Fehler("FORMEL");return a}throw new Fehler("FORMEL")};
  const a=summe();if(i<T.length)throw new Fehler("FORMEL");return a??0;
}
// Alle Zellen ausrechnen. dreh=true verändert vorher alle eingetippten Zahlen (für die Prüfung)
function werte(Z,dreh){
  const W={},auf=new Set,hol=c=>{if(c in W)return W[c]instanceof Fehler?(()=>{throw W[c]})():W[c];const q=Z[c];if(!q)return null;if(!q.f){const p=nr(c);return W[c]=dreh&&typeof q.v=="number"?q.v*(1+(p[1]*7+p[0]*13)%5/9)+(p[0]+p[1])%3+1:q.v}
    if(auf.has(c))throw new Fehler("#BEZUG!");auf.add(c);try{return W[c]=rechne(q.f,hol)}catch(e){if(!(e instanceof Fehler))throw e;W[c]=e;throw e}finally{auf.delete(c)}};
  for(const c in Z)try{hol(c)}catch(e){}return W;
}
// Formel beim Kopieren anpassen: Alles ohne $ wandert mit
const schieb=(f,ds,dz)=>f.replace(/"[^"]*"|(\$?)([A-Za-z])(\$?)(\d{1,3})(?![A-Za-z0-9(])/g,(m,a,s,b,z)=>{if(!s)return m;const x=s.toUpperCase().charCodeAt(0)-65+(a?0:ds),y=+z+(b?0:dz);return x<0||y<1?"#BEZUG!":a+S(x)+b+y});
const zwei=n=>String(n).padStart(2,"0"),komma=(v,n)=>v.toLocaleString("de-DE",{minimumFractionDigits:n,maximumFractionDigits:n});
function zeig(v,q={}){
  if(v instanceof Fehler)return v.message=="FORMEL"?"#NAME?":v.message;if(v==null)return "";if(typeof v!="number")return v;const n=q.n,d=()=>new Date(NULL+Math.round(v*TAG));
  switch(q.zf){case"euro":return komma(v,n??2)+" €";case"prozent":return komma(v*100,n??0)+" %";case"zahl":return v.toFixed(n??2).replace(".",",");case"datum":{const t=d();return `${zwei(t.getUTCDate())}.${zwei(t.getUTCMonth()+1)}.${t.getUTCFullYear()}`}case"tagmonat":{const t=d();return `${zwei(t.getUTCDate())}. ${MON[t.getUTCMonth()].slice(0,3)}`}case"zeit":{const m=Math.round(v*1440)%1440;return `${zwei(Math.floor(m/60))}:${zwei(m%60)}`}case"eigen":return (n==null?String(+v.toPrecision(10)).replace(".",","):v.toFixed(n).replace(".",","))+" "+q.einheit}
  return n==null?String(+v.toPrecision(10)).replace(".",","):v.toFixed(n).replace(".",",");
}
// Reihe fortsetzen wie mit dem Ausfüllkästchen
function reihe(Q,k,ds,dz){
  const n=Q.length,q=Q[k%n];if(!q||q.f==null&&q.v==null)return null;
  if(q.f){const w=Math.floor(k/n)*n;return {...q,f:schieb(q.f,ds?w:0,dz?w:0)}}
  const Z=Q.map(x=>x?.v);
  if(Z.every(x=>typeof x=="number")){const zeit=q.zf=="zeit",tag=q.zf=="datum"||q.zf=="tagmonat",st=n>1?(Z[n-1]-Z[0])/(n-1):tag?1:zeit?1/24:0;return {...q,v:+(Z[0]+st*k).toPrecision(14)}}
  if(typeof q.v=="string"){for(const L of LISTEN){const I=Z.map(x=>L.findIndex(y=>y.toLowerCase()==String(x).toLowerCase()));if(I.every(x=>x>=0)){const st=n>1?I[1]-I[0]:1;return {...q,v:L[((I[0]+st*k)%L.length+L.length)%L.length]}}}
    const m=/^(\d+)(\..*)$|^(.*?)(\d+)$/.exec(q.v);if(m){const p=Math.floor(k/n)*(n>1?n:1);return {...q,v:m[1]?+m[1]+p+m[2]:m[3]+(+m[4]+p)}}}
  return {...q};
}
// Diagramme zeichnen
const FARBE=["#2a78c2","#f0803c","#3fa34d","#f4c430","#8e5cc4","#e0527a","#2bb3b1","#8a6d4b"],esc=s=>String(s).replace(/[&<>]/g,c=>"&#"+c.charCodeAt(0)+";");
function diagramm(art,K,V,titel="",o={}){
  const B=520,H=300,t=(x,y,s,a="middle",g=15,e="")=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${g}" ${e}>${esc(s)}</text>`,kopf=titel?t(B/2,24,titel,"middle",19,'font-weight="700"'):"",f=v=>zeig(+v.toPrecision(6));let r="";
  if(art=="kreis"){const g=V.reduce((a,b)=>a+b,0)||1;let w=-Math.PI/2;V.forEach((v,i)=>{const e=w+v/g*2*Math.PI,m=(w+e)/2,P=(a,q)=>`${(180+q*Math.cos(a)).toFixed(1)} ${(165+q*Math.sin(a)).toFixed(1)}`;r+=`<path d="M180 165L${P(w,118)}A118 118 0 ${e-w>Math.PI?1:0} 1 ${P(e-1e-4,118)}Z" fill="${FARBE[i%8]}" stroke="#fff" stroke-width="2"/>`;if(v/g>.05){const [x,y]=P(m,80).split(" ");r+=t(x,+y+5,Math.round(v/g*100)+" %","middle",15,'fill="#fff" font-weight="700"')}r+=`<rect x="336" y="${66+i*27}" width="16" height="16" fill="${FARBE[i%8]}"/>`+t(360,80+i*27,K[i],"start");w=e})}
  else{const mx=Math.max(...V,1),st=[1,2,5,10,20,25,50,100,200,500,1e3,2e3,5e3,1e4].find(s=>mx/s<=6)||mx/5,top=Math.ceil(mx/st)*st,n=V.length;
    if(art=="balken"){const h=226/n;for(let v=0;v<=top;v+=st){const x=130+v/top*360;r+=`<path d="M${x} 40V268" stroke="#d5dbe0"/>`+t(x,287,f(v),"middle",13)}V.forEach((v,i)=>{const y=42+i*h;r+=`<rect x="130" y="${y+h*.16}" width="${v/top*360}" height="${h*.68}" fill="${FARBE[0]}"/>`+t(122,y+h/2+5,K[i],"end",14)+(o.werte?t(136+v/top*360,y+h/2+5,f(v),"start",13):"")});r+='<path d="M130 40V268" stroke="#111" stroke-width="2"/>'}
    else{const b=430/n,Y=v=>262-v/top*216;for(let v=0;v<=top;v+=st)r+=`<path d="M62 ${Y(v)}H494" stroke="#d5dbe0"/>`+t(54,Y(v)+5,f(v),"end",13);const X=i=>64+b*(i+.5);V.forEach((v,i)=>{if(art=="saeule")r+=`<rect x="${X(i)-b*.34}" y="${Y(v)}" width="${b*.68}" height="${262-Y(v)}" fill="${FARBE[0]}"/>`+(o.werte?t(X(i),Y(v)-6,f(v),"middle",13):"");r+=t(X(i),282,K[i],"middle",n>7?12:14)});
      if(art=="linie")r+=`<polyline points="${V.map((v,i)=>X(i)+","+Y(v)).join(" ")}" fill="none" stroke="${FARBE[0]}" stroke-width="4" stroke-linejoin="round"/>`+V.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="${FARBE[0]}"/>`).join("");r+='<path d="M62 262H494" stroke="#111" stroke-width="2"/>'}}
  return `<svg class="dia" viewBox="0 0 ${B} ${H}" role="img" aria-label="Diagramm ${esc(titel)}" font-family="Poppins,Verdana,sans-serif" fill="#11181b">${kopf}${r}</svg>`;
}
const DIA={saeule:"Säulendiagramm",balken:"Balkendiagramm",linie:"Liniendiagramm",kreis:"Kreisdiagramm"},FUELL={gelb:"#ffe98a",gruen:"#cdebb8",blau:"#c4e3f8",grau:"#dfe4e8",rot:"#f9c9c4"},ZF={standard:"Standard",zahl:"Zahl",euro:"Währung (€)",prozent:"Prozent",datum:"Datum",zeit:"Uhrzeit",text:"Text"};
const WOMIT={fett:"auf <b>F</b> (fett)",mitte:"auf „zentriert“",links:"auf „linksbündig“",rechts:"auf „rechtsbündig“",farbe:"auf eine Füllfarbe",rahmen:"auf „Rahmen“",verbunden:"auf „Verbinden und zentrieren“"};
// Lösung eines Auftrags in Worten
function loesung([,b,p]){const Z=bereich(b||"A1"),e=Z[0],l=Z[Z.length-1];
  if(p.dia)return `Markiere ${b} und wähle bei „Diagramm einfügen“ das ${DIA[p.dia]}.`;if(p.fmt)return `Markiere ${b} und klicke ${p.fmt.split(" ").map(x=>WOMIT[x]).join(", dann ")}.`;
  if(p.zf)return p.zf.startsWith("eigen")?`Markiere ${b}, tippe bei „Einheit“ das Wort ${p.zf.slice(6)} ein und klicke auf „Anhängen“.`:`Markiere ${b} und wähle bei „Datentyp“ ${ZF[p.zf.split(":")[0]]}${p.zf.includes(":")?`. Stelle dann ${p.zf.split(":")[1]} Nachkommastellen ein`:""}.`;
  if(Array.isArray(p.l))return p.l.length>4?`Schreib in ${Z[0]} ${p.l[0]} und in ${Z[1]} ${p.l[1]}. Markiere beide Zellen und zieh das Ausfüllkästchen bis ${l}.`:p.l.map((x,i)=>`${Z[i]}: ${x}`).join(", ");
  return `Schreib in ${e}: <b>${esc(p.l)}</b>${Z.length>1?`. Zieh das Ausfüllkästchen dann bis ${l}`:""}`}
function erfuellt(Z,B,D,[,b,p]){
  const C=b?bereich(b):[];
  if(p.dia)return D&&D.art==p.dia&&(!b||D.b==b);
  if(p.fmt)return p.fmt.split(" ").every(x=>x=="verbunden"?B.verb.includes(b):x=="farbe"?C.every(c=>Z[c]?.farbe||B.teil[c]&&Z[B.teil[c]]?.farbe):x=="fett"||x=="rahmen"?C.every(c=>Z[c]?.[x]||B.teil[c]&&Z[B.teil[c]]?.[x]):C.every(c=>Z[c]?.lage==x||B.teil[c]));
  if(p.zf){const [f,e]=p.zf.split(":");return C.every(c=>Z[c]?.zf==f&&(f=="eigen"?Z[c].einheit?.trim().toLowerCase()==e.toLowerCase():e==null||(Z[c].n??(f=="prozent"?0:2))==+e))}
  const soll={};C.forEach((c,i)=>{if(Array.isArray(p.l))soll[c]=lies(p.l[i]);else{const q=lies(p.l),a=nr(C[0]),z=nr(c);soll[c]=q.f?{f:schieb(q.f,z[0]-a[0],z[1]-a[1])}:q}});
  const gl=(x,y)=>x instanceof Fehler||y instanceof Fehler?x?.message==y?.message:typeof x=="number"&&typeof y=="number"?Math.abs(x-y)<1e-7*Math.max(1,Math.abs(y)):typeof x=="string"&&typeof y=="string"&&x.trim().toLowerCase()==y.trim().toLowerCase();
  if(!C.every(c=>Z[c]&&(Z[c].f||Z[c].v!=null)&&(!soll[c].f||Z[c].f&&(!p.fn||p.fn.split("+").every(n=>Z[c].f.toUpperCase().includes(n+"("))))))return false;
  const S2={...Z,...soll};return [false,true].every(d=>{const a=werte(Z,d&&!!soll[C[0]].f),s=werte(S2,d&&!!soll[C[0]].f);return C.every(c=>gl(a[c],s[c]))});
}
function bau(el,t,auftraege,liste,gut){
  const ns=t.spalten||5,nz=t.zeilen||8,Z={},B={verb:[],teil:{}};let akt="A1",bis="A1",edit=null,D=null,done=(auftraege||[]).map(()=>false),W={},stufe=[];
  const setze=(c,e,alt=Z[c]||{})=>{const q=lies(e),n={...alt};delete n.f;delete n.v;if(alt.zf=="text"&&!q.f)Object.assign(n,{v:e});else{Object.assign(n,q.f?{f:q.f}:{v:q.v});if(q.zf&&!alt.zf){n.zf=q.zf;if(q.n)n.n=q.n}if(q.f&&!alt.zf){const r=/\$?[A-Za-z]\$?\d+/.exec(q.f);if(r&&Z[r[0].toUpperCase().replace(/\$/g,"")]?.zf=="euro"&&!/ANZAHL/i.test(q.f))n.zf="euro"}}Z[c]=n};
  const stil=(c,w)=>{const n=Z[c]={...Z[c]};for(const x of w.split(" "))if(x=="fett"||x=="rahmen")n[x]=true;else if(FUELL[x])n.farbe=x;else if(/^(links|mitte|rechts)$/.test(x))n.lage=x;else if(x.startsWith("eigen:")){n.zf="eigen";n.einheit=x.slice(6)}else if(ZF[x.split(":")[0]]){n.zf=x.split(":")[0];if(x.includes(":"))n.n=+x.split(":")[1]}else if(x=="gross")n.gross=true};
  const verbinde=b=>{const C=bereich(b);B.verb=B.verb.filter(v=>!bereich(v).some(c=>C.includes(c)));B.verb.push(b);teile()},teile=()=>{B.teil={};B.verb.forEach(v=>bereich(v).slice(1).forEach(c=>B.teil[c]=bereich(v)[0]))};
  const start=()=>{for(const c in Z)delete Z[c];B.verb=[];teile();D=null;for(const c in t.zellen||{})setze(c,String(t.zellen[c]));for(const b in t.format||{}){const w=t.format[b];if(/verbunden/.test(w)){verbinde(b);bereich(b).forEach(c=>stil(c,w.replace(/ ?verbunden ?/," ").trim()+" mitte"))}else bereich(b).forEach(c=>stil(c,w))}};start();
  const L=t.leiste||"",btn=(k,txt,l)=>`<button type="button" data-k="${k}" aria-label="${l}" title="${l}">${txt}</button>`;
  const lage=a=>`<svg viewBox="0 0 20 18" aria-hidden="true"><path d="M2 3h16M${a}h10M2 13h16"/></svg>`;
  el.innerHTML=`${L?`<div class="rb-leiste">${/schrift/.test(L)?`<span>${btn("fett","<b>F</b>","Fett")}${btn("links",lage("2 8"),"Linksbündig")}${btn("mitte",lage("5 8"),"Zentriert")}${btn("rechts",lage("8 8"),"Rechtsbündig")}</span><span>${Object.keys(FUELL).map(f=>btn("f-"+f,`<i style="background:${FUELL[f]}"></i>`,"Füllfarbe "+f)).join("")}</span><span>${btn("rahmen",'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3h14v14H3zM10 3v14M3 10h14"/></svg>',"Rahmen")}${btn("verbunden","Verbinden und zentrieren","Verbinden und zentrieren")}</span>`:""}${/zahl/.test(L)?`<span><label>Datentyp <select data-k="zf">${Object.entries(ZF).map(([a,b])=>`<option value="${a}">${b}</option>`).join("")}<option value="eigen" hidden>Benutzerdefiniert</option></select></label>${btn("mehr",",0 +","Eine Nachkommastelle mehr")}${btn("weniger",",0 −","Eine Nachkommastelle weniger")}</span>`:""}${/eigen/.test(L)?`<span><label>Einheit <input data-k="einheit" size="7" autocomplete="off"></label>${btn("eigen","Anhängen","Einheit an die Zahlen anhängen")}</span>`:""}${/dia/.test(L)?`<span><label>Diagramm einfügen <select data-k="dia"><option value="">…</option>${Object.entries(DIA).map(([a,b])=>`<option value="${a}">${b}</option>`).join("")}</select></label></span>`:""}</div>`:""}
  <div class="rb-zeile"><output class="rb-name">A1</output><i>fx</i><input class="rb-ein" type="text" aria-label="Bearbeitungsleiste" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
  <div class="rb-mitte"><div class="rb-feld" tabindex="0" role="group" aria-label="Tabelle"><table><thead><tr><th></th>${[...Array(ns)].map((_,s)=>`<th scope="col">${S(s)}</th>`).join("")}</tr></thead><tbody></tbody></table></div>
  <div class="rb-dia"></div></div><div class="rb-fuss"><button type="button" class="hell" data-k="weg">Zurücksetzen</button><p role="status"></p></div>`;
  const $=s=>el.querySelector(s),feld=$(".rb-feld"),ein=$(".rb-ein"),tb=$("tbody"),fuss=$(".rb-fuss p"),zelle=c=>tb.querySelector(`[data-c="${c}"]`);
  const auswahl=()=>{const a=nr(akt),b=nr(bis);return name(Math.min(a[0],b[0]),Math.min(a[1],b[1]))+":"+name(Math.max(a[0],b[0]),Math.max(a[1],b[1]))};
  function male(){
    W=werte(Z);const A=new Set(bereich(auswahl())),ende=auswahl().split(":")[1];
    tb.innerHTML=[...Array(nz)].map((_,z)=>`<tr><th scope="row">${z+1}</th>${[...Array(ns)].map((_,s)=>{const c=name(s,z);if(B.teil[c])return "";const q=Z[c]||{},v=W[c],vb=B.verb.find(x=>x.startsWith(c+":")),bb=vb&&nr(vb.split(":")[1]),num=typeof v=="number";
      return `<td data-c="${c}"${vb?` colspan="${bb[0]-s+1}" rowspan="${bb[1]-z+1}"`:""} class="${[c==akt?"akt":"",A.has(c)?"rb-wahl":"",num&&q.zf!="text"?"zahl":"",q.fett?"fett":"",q.gross?"gross":"",q.rahmen?"rahmen":"",q.lage||"",v instanceof Fehler?"fehler":"",c==ende||vb&&vb.split(":")[1]==ende?"rb-ecke":""].filter(Boolean).join(" ")}"${q.farbe?` style="background:${FUELL[q.farbe]}"`:""}><span>${esc(zeig(v,q))}</span></td>`}).join("")}</tr>`).join("");
    const g=tb.querySelector(".rb-ecke");if(g)g.insertAdjacentHTML("beforeend",'<b class="griff" title="Ausfüllkästchen"></b>');
    $(".rb-name").textContent=akt;if(edit==null)ein.value=roh(akt);const s=$('[data-k="zf"]');if(s)s.value=Z[akt]?.zf&&(ZF[Z[akt].zf]||Z[akt].zf=="eigen")?Z[akt].zf:"standard";
    $(".rb-dia").innerHTML=D?zeichne():"";
  }
  const roh=c=>{const q=Z[c];return !q?"":q.f||(q.v==null?"":typeof q.v!="number"?q.v:q.zf=="prozent"?zeig(q.v*100)+"%":/datum|tagmonat|zeit/.test(q.zf)?zeig(q.v,q.zf=="tagmonat"?{zf:"datum"}:q):zeig(q.v))};
  function zeichne(){const C=D.b.split(":").map(nr),K=[],V=[];const quer=C[1][1]-C[0][1]<C[1][0]-C[0][0]&&C[1][1]-C[0][1]==1;for(let i=0;i<=(quer?C[1][0]-C[0][0]:C[1][1]-C[0][1]);i++){const k=quer?name(C[0][0]+i,C[0][1]):name(C[0][0],C[0][1]+i),v=W[quer?name(C[0][0]+i,C[1][1]):name(C[1][0],C[0][1]+i)];if(typeof v=="number"){K.push(zeig(W[k],Z[k]));V.push(v)}}return V.length?diagramm(D.art,K,V,D.titel||t.titel||""):"<p>Markiere zuerst die Beschriftungen und die Zahlen.</p>"}
  function pruefe(){if(!auftraege)return;let neu=false;auftraege.forEach((a,i)=>{if(!done[i]&&erfuellt(Z,B,D,a)){done[i]=neu=true;liste?.children[i]?.classList.add("ok")}});const n=done.filter(Boolean).length;fuss.className=n==done.length?"gut":"";fuss.textContent=n==done.length?"Alles richtig!":n||neu?`${n} von ${done.length} erledigt.`:"";if(neu&&n==done.length)gut?.()}
  const fertig=(ds,dz)=>{const e0=edit!=null&&akt;if(edit!=null){const e=edit;edit=null;stufe.push(JSON.stringify(Z));if(e=="")delete (Z[akt]||{}).v,delete (Z[akt]||{}).f;else setze(akt,e);ausEin()}if(ds||dz){const a=nr(akt);akt=bis=name(Math.min(ns-1,Math.max(0,a[0]+ds)),Math.min(nz-1,Math.max(0,a[1]+dz)));if(B.teil[akt])akt=bis=B.teil[akt]}male();pruefe();if(e0&&W[e0]instanceof Fehler&&W[e0].message=="FORMEL"){fuss.className="falsch";fuss.textContent=`In der Formel in ${e0} fehlt etwas. Prüfe Klammern, Rechenzeichen und Strichpunkte.`}};
  const ausEin=()=>{const i=tb.querySelector("td input");if(i)i.remove()};
  // In der Zelle schreiben: Das Feld liegt über der Zelle, die Bearbeitungsleiste zeigt dasselbe
  function schreib(txt,inZelle=true){edit=txt;ein.value=txt;if(!inZelle)return;const c=zelle(akt);if(!c)return;c.insertAdjacentHTML("beforeend",'<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Zelle bearbeiten">');const i=c.lastElementChild;i.value=txt;i.focus();i.setSelectionRange(txt.length,txt.length);i.oninput=()=>{edit=ein.value=i.value};i.onkeydown=tasten;i.onblur=e=>{setTimeout(()=>{if(edit!=null&&!el.contains(document.activeElement))fertig()})}}
  function tasten(e){e.stopPropagation();if(e.key=="Enter"){e.preventDefault();fertig(0,1);feld.focus({preventScroll:true})}else if(e.key=="Tab"){e.preventDefault();fertig(1,0);feld.focus({preventScroll:true})}else if(e.key=="Escape"){edit=null;male();feld.focus({preventScroll:true})}}
  ein.onfocus=()=>{if(edit==null)edit=ein.value};ein.oninput=()=>{edit=ein.value;const i=tb.querySelector("td input");if(i)i.value=edit};ein.onkeydown=tasten;ein.onblur=()=>setTimeout(()=>{if(edit!=null&&!el.contains(document.activeElement))fertig()});
  feld.onkeydown=e=>{if(e.target!=feld)return;const P={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(P||e.key=="Enter"||e.key=="Tab"||e.key=="Delete"||e.key=="Backspace"||e.key=="F2"||e.key.length==1)e.stopPropagation();
    if(P){e.preventDefault();if(e.shiftKey){const b=nr(bis);bis=name(Math.min(ns-1,Math.max(0,b[0]+P[0])),Math.min(nz-1,Math.max(0,b[1]+P[1])));male()}else fertig(...P)}else if(e.key=="Enter"){e.preventDefault();fertig(0,1)}else if(e.key=="Tab"&&!e.shiftKey&&nr(akt)[0]<ns-1){e.preventDefault();fertig(1,0)}
    else if(e.key=="Delete"||e.key=="Backspace"){e.preventDefault();stufe.push(JSON.stringify(Z));bereich(auswahl()).forEach(c=>{if(Z[c]){delete Z[c].v;delete Z[c].f}});male();pruefe()}else if(e.key=="F2"){e.preventDefault();schreib(roh(akt))}else if((e.ctrlKey||e.metaKey)&&e.key=="z"&&stufe.length){e.preventDefault();const a=JSON.parse(stufe.pop());for(const c in Z)delete Z[c];Object.assign(Z,a);male()}else if(e.key.length==1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();schreib(e.key)}};
  // Maus und Finger: auswählen, Zellbezug in eine Formel einfügen, Ausfüllkästchen ziehen
  let zieh=null;const unter=e=>{const x=document.elementFromPoint(e.clientX,e.clientY)?.closest?.("td[data-c]");return x&&tb.contains(x)?x.dataset.c:null};
  const kannBezug=()=>edit!=null&&edit[0]=="="&&/[=(+\-*/^;:]\s*$/.test(edit.slice(0,(tb.querySelector("td input")||ein).selectionStart));
  tb.onpointerdown=e=>{const c=e.target.closest("td")?.dataset.c;if(!c||e.target.tagName=="INPUT")return;
    if(e.target.className=="griff"){e.preventDefault();if(edit!=null)fertig();zieh={art:"griff",von:auswahl(),zu:null};tb.setPointerCapture(e.pointerId);return}
    if(kannBezug()){e.preventDefault();const f=tb.querySelector("td input")||ein,p=f.selectionStart;zieh={art:"bezug",von:c,p,q:p,f,rest:edit.slice(p)};bezug(c);tb.setPointerCapture(e.pointerId);return}
    e.preventDefault();const war=akt==c&&bis==c&&edit==null;if(edit!=null)fertig();if(e.shiftKey)bis=c;else akt=bis=c;male();feld.focus({preventScroll:true});zieh={art:"wahl",war:war&&e.pointerType!="mouse"};tb.setPointerCapture(e.pointerId)};
  const bezug=c=>{const t0=zieh.von==c?c:zieh.von+":"+c,a=edit.slice(0,zieh.p);edit=ein.value=a+t0+zieh.rest;zieh.f.value=edit;zieh.f.focus();zieh.f.setSelectionRange(a.length+t0.length,a.length+t0.length)};
  tb.onpointermove=e=>{if(!zieh)return;const c=unter(e);if(!c||c==zieh.letzte)return;zieh.letzte=c;if(zieh.art=="wahl"){if(c!=bis){bis=c;zieh.war=false;male()}}else if(zieh.art=="bezug")bezug(c);else{const [a,b]=zieh.von.split(":").map(nr),p=nr(c),dz=p[1]-b[1],ds=p[0]-b[0];zieh.zu=dz>0&&dz>=ds?name(b[0],p[1]):ds>0?name(p[0],b[1]):null;tb.querySelectorAll(".zug").forEach(x=>x.classList.remove("zug"));if(zieh.zu)bereich(name(...a)+":"+zieh.zu).forEach(x=>zelle(x)?.classList.add("zug"))}};
  tb.onpointerup=tb.onpointercancel=()=>{const g=zieh;zieh=null;if(!g)return;if(g.art=="griff"&&g.zu)fuelle(g.von,g.zu);if(g.art=="wahl"&&g.war)schreib(roh(akt))};
  tb.ondblclick=e=>{const c=e.target.closest("td")?.dataset.c;if(!c||edit!=null)return;if(e.target.className=="griff"){// Doppelklick: so weit füllen, wie die Spalte links gefüllt ist
      const [a,b]=auswahl().split(":").map(nr);let z=b[1];while(a[0]&&z+1<nz&&W[name(a[0]-1,z+1)]!=null)z++;if(z>b[1])fuelle(auswahl(),name(b[0],z));return}schreib(roh(c))};
  function fuelle(von,zu){const [a,b]=von.split(":").map(nr),p=nr(zu),dz=p[1]>b[1];stufe.push(JSON.stringify(Z));if(dz)for(let s=a[0];s<=b[0];s++){const Q=[];for(let z=a[1];z<=b[1];z++)Q.push(Z[name(s,z)]);for(let z=b[1]+1;z<=p[1];z++){const q=reihe(Q,z-a[1],0,1);if(q)Z[name(s,z)]=q}}else for(let z=a[1];z<=b[1];z++){const Q=[];for(let s=a[0];s<=b[0];s++)Q.push(Z[name(s,z)]);for(let s=b[0]+1;s<=p[0];s++){const q=reihe(Q,s-a[0],1,0);if(q)Z[name(s,z)]=q}}akt=name(...a);bis=zu;male();pruefe()}
  // Werkzeugleiste
  const an=f=>{if(edit!=null)fertig();stufe.push(JSON.stringify(Z));bereich(auswahl()).forEach(c=>f(Z[c]={...Z[c]}));male();pruefe()};
  function klick(k,w){
    if(k=="fett"||k=="rahmen"){const x=bereich(auswahl()).every(c=>Z[c]?.[k]);an(q=>q[k]=!x)}else if(/^(links|mitte|rechts)$/.test(k))an(q=>q.lage=k);else if(k.startsWith("f-")){const x=k.slice(2),g=bereich(auswahl()).every(c=>Z[c]?.farbe==x);an(q=>q.farbe=g?null:x)}
    else if(k=="verbunden"){const b=auswahl(),[x,y]=b.split(":");if(x==y)return fuss.textContent="Markiere zuerst mehrere Zellen.";if(B.verb.includes(b))B.verb=B.verb.filter(v=>v!=b);else verbinde(b);teile();akt=x;bis=B.verb.includes(b)?x:y;stil(x,"mitte");male();pruefe()}
    else if(k=="zf")an(q=>{if(w=="standard"){delete q.zf}else{if(w=="text"&&typeof q.v=="number")q.v=zeig(q.v,q);q.zf=w}delete q.n});else if(k=="mehr"||k=="weniger")an(q=>{const std=/euro|zahl/.test(q.zf)?2:q.zf=="prozent"?0:typeof q.v=="number"?(String(q.v).split(".")[1]||"").length:0;q.n=Math.max(0,Math.min(6,(q.n??std)+(k=="mehr"?1:-1)))});
    else if(k=="eigen"){const x=$('[data-k="einheit"]').value.trim();if(!x)return fuss.textContent="Tippe zuerst eine Einheit ein.";an(q=>{q.zf="eigen";q.einheit=x})}
    else if(k=="dia"){if(!w){D=null}else D={art:w,b:auswahl()};male();pruefe()}else if(k=="weg"){edit=null;akt=bis="A1";start();male()}
  }
  el.querySelectorAll("button[data-k]").forEach(b=>{b.onpointerdown=e=>{if(b.dataset.k!="weg")e.preventDefault()};b.onclick=()=>klick(b.dataset.k)});el.querySelectorAll("select[data-k]").forEach(s=>s.onchange=()=>klick(s.dataset.k,s.value));const eh=$('[data-k="einheit"]');if(eh)eh.onkeydown=e=>{e.stopPropagation();if(e.key=="Enter")klick("eigen")};
  male();
  // Breiten als Anteile, damit die Tabelle auch auf das Handy passt
  const br=[...Array(ns)].map((_,s)=>t.breiten?.[S(s)]||96),ges=br.reduce((a,b)=>a+b,38);
  $("table").insertAdjacentHTML("afterbegin",`<colgroup>${[38,...br].map(x=>`<col style="width:${(x/ges*100).toFixed(2)}%">`).join("")}</colgroup>`);
  return el.rb={tu:(c,e)=>{akt=bis=c;edit=e;fertig(0,0)},waehle:b=>{[akt,bis=akt]=b.split(":");male()},klick,fuelle,wert:c=>zeig(W[c],Z[c]),zellen:Z,liste:done,B};
}
return {bau,loesung,diagramm,werte,lies,zeig,DIA};
})();

# Bilder fuer die Schritte aus den Vorlagen der Vektorwerkstatt erzeugen (kleine SVG-Dateien)
import base64
from playwright.sync_api import sync_playwright
Z='/home/claude/lernwebseite/bilder/informatik/i281-'
JS=r'''()=>{
const alle=o=>o.o?o.o.flatMap(alle):[o],f=v=>+(+v).toFixed(1);
window.EX=(d,k,rahmen)=>{const L=d.ebenen.filter(e=>!e.vor).flatMap(e=>e.o).flatMap(alle),b=k||[0,0,d.b,d.h];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.join(" ")}">`+(rahmen?`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="${rahmen}"/>`:"")+L.filter(o=>o.art!="bild").map(o=>`<path d="${PFADE.d(VEKTOR.umriss(o),1)}"${o.fuell?` fill="${o.fuell}" fill-rule="evenodd"`:' fill="none"'}${o.rand&&o.dicke?` stroke="${o.rand}" stroke-width="${o.dicke}"${o.rund?' stroke-linejoin="round" stroke-linecap="round"':""}`:""}/>`).join("")+"</svg>\n"};
window.D=v=>VEKTOR.einlesen(typeof v=="string"?VORLAGEN[v]:v);
const kr=(x,y,d,c)=>({art:"ellipse",x,y,b:d,h:d,fuell:c}),A=()=>VEKTOR.umriss(D({ebenen:[{o:[kr(105,100,130,"#000")]}]}).ebenen[0].o[0]),B=()=>VEKTOR.umriss(D({ebenen:[{o:[kr(190,100,130,"#000")]}]}).ebenen[0].o[0]);
window.OP=(art)=>{const g=(T,c)=>`<path d="${PFADE.d(T,1)}" fill="${c}" fill-rule="evenodd" stroke="#11181b" stroke-width="5"/>`,geist=`<g fill="none" stroke="#9aa7b0" stroke-width="3" stroke-dasharray="8 7"><path d="${PFADE.d(A(),1)}"/><path d="${PFADE.d(B(),1)}"/></g>`;let i;if(art=="teilen"){const a=PFADE.abbilden(PFADE.verbinde(A(),B(),"minus"),[1,0,0,1,-14,0]),b=PFADE.abbilden(PFADE.verbinde(A(),B(),"schnitt"),[1,0,0,1,14,0]);i=g(a,"#8ed6f8")+g(b,"#8ed6f8")}else i=geist+g(PFADE.verbinde(A(),B(),art),"#8ed6f8");return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">${i}</svg>\n`};
}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);s=b.new_page();s.on('pageerror',lambda e:print('JS',e));s.goto('file:///tmp/w/probe2.html');s.evaluate(JS)
    w=lambda n,t:open(Z+n+'.svg','w').write(t)
    for k in('herzVektor','ampel','bluete','fliese','boden','linien','tropfen','herzPfad','blatt','schluessel','hausWelle','wal','logoGut'):w(k,s.evaluate('k=>EX(D(k))',k))
    w('halbe',s.evaluate('()=>EX(D("euleHalb"),[90,20,420,560])'));w('eule',s.evaluate('()=>EX(D("eule"),[80,10,440,580])'))
    for k in('plus','minus','schnitt','teilen'):w('op-'+k,s.evaluate('k=>OP(k)',k))
    w('formen',s.evaluate('''()=>EX(D({b:600,h:400,ebenen:[{o:[{art:"rechteck",x:330,y:150,b:200,h:200,fuell:"#1a6fb8"},{art:"ellipse",x:180,y:190,b:200,h:200,fuell:"#ffb81c",rand:"#000000",dicke:10},{art:"stern",x:480,y:280,n:6,innen:.5,b:170,h:190,fuell:"#c8102e"}]}]}))'''))
    w('flaggen',s.evaluate('''()=>{const j=VORLAGEN.japan.ebenen[0].o,t=VORLAGEN.tschechien.ebenen[0].o,v=(o,x,y)=>{const k=VEKTOR.einlesen({ebenen:[{o:[o]}]}).ebenen[0].o[0];return {art:"pfad",T:PFADE.abbilden(VEKTOR.umriss(k),[1,0,0,1,x,y]),fuell:k.fuell}},r=(x)=>({art:"rechteck",x:x+150,y:115,b:300,h:200,rand:"#11181b",dicke:4});return EX(D({b:660,h:230,ebenen:[{o:[...j.map(o=>v(o,15,15)),...t.map(o=>v(o,345,15)),r(15),r(345)]}]}))}'''))
    w('mond',s.evaluate('''()=>{const k=(x,y,d)=>VEKTOR.umriss(D({ebenen:[{o:[{art:"ellipse",x,y,b:d,h:d}]}]}).ebenen[0].o[0]),r=(x,y,b,h,r)=>VEKTOR.umriss(D({ebenen:[{o:[{art:"rechteck",x,y,b,h,r}]}]}).ebenen[0].o[0]),V=(...L)=>L.reduce((a,b)=>PFADE.verbinde(a,b,"plus"));const f="#ffb81c",o=(T,c)=>({art:"pfad",T,fuell:c});return EX(D({b:800,h:300,ebenen:[{o:[o(PFADE.verbinde(k(150,150,200),k(200,115,170),"minus"),f),o(V(k(340,165,110),k(410,130,140),k(480,170,100),r(410,195,250,60,30)),"#8ed6f8"),o(PFADE.verbinde(k(670,190,200),r(670,240,300,100,0),"minus"),"#e868a2")]}]}))}'''))
    # Vier Schritte beim Bau des Logos
    w('logobau',s.evaluate('''()=>{const L=VORLAGEN.logoGut.ebenen[0].o,S=[[0],[0,1],[0,1,2,3],[0,1,2,3,4]],O=[];S.forEach((I,n)=>{const x=(n%2)*620,y=n>1?620:0;I.forEach(i=>{const o=VEKTOR.einlesen({ebenen:[{o:[L[i]]}]}).ebenen[0].o[0];O.push({art:"pfad",T:PFADE.abbilden(VEKTOR.umriss(o),[1,0,0,1,x+20,y+20]),fuell:n<2&&i==0?"#8a98a3":o.fuell})})});return EX(D({b:1260,h:1260,ebenen:[{o:O}]}),[0,0,1260,1260])}'''))
    w('logovergleich',s.evaluate('''()=>{const v=(k,x)=>VORLAGEN[k].ebenen[0].o.map(o=>{const q=VEKTOR.einlesen({ebenen:[{o:[o]}]}).ebenen[0].o[0];return {art:"pfad",T:PFADE.abbilden(VEKTOR.umriss(q),[1,0,0,1,x,0]),fuell:q.fuell,rand:q.rand,dicke:q.dicke}});return EX(D({b:1260,h:600,ebenen:[{o:[...v("logoGut",0),...v("logoVoll",660)]}]}))}'''))
    for k,t in(('anton','SPORTFEST'),('crimson','Urkunde'),('comic','Lade dich ein'),('montserrat','Bergrad')):
        t={'anton':'Hallo Schule','crimson':'Hallo Schule','comic':'Hallo Schule','montserrat':'Hallo Schule'}[k]
        w('schrift-'+k,s.evaluate('''([k,t])=>{const o=D({ebenen:[{o:[{art:"text",x:210,y:54,text:t,schrift:k,gr:k=="anton"?56:k=="crimson"?68:54,lauf:0,bogen:0,fuell:"#11181b"}]}]});return EX(o,[0,0,420,108])}''',[k,t]))
    open('/home/claude/lernwebseite/bilder/werkstatt/beispiel-logo.svg','w').write(s.evaluate('()=>EX(D("logoGut"),[30,30,540,540])'))
    d=s.evaluate('''async()=>{const c=await PIXEL.zusammen(VORLAGEN.herzPixel),k=document.createElement("canvas");k.width=k.height=320;const g=k.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(c,0,0,320,320);return k.toDataURL("image/png").split(",")[1]}''');open(Z+'herzPixel.png','wb').write(base64.b64decode(d));b.close()

/* Funktionen der Fachseiten: Klassenauswahl, Themen, Aufgaben prüfen */
{
const $=s=>document.querySelector(s),haupt=$('#inhalt');
const {esc,frage,tipps}=FRAGEN;
const id=x=>Array.isArray(x)?x[0]:x,titel=x=>Array.isArray(x)?x[1]:THEMEN[x].titel;
const mathe=document.body.classList.contains("mathe");
// Nummer des Lernbereichs. Grundwissen (Kürzel beginnt mit "gw") hat die Nummer 0.
const nummer=(p,i)=>i+(id(KLASSEN[p][0]).startsWith("gw")?0:1);
// Kacheln ohne Nummer: Abschlussprüfungen (Kürzel beginnt mit "ap")
const mitNr=x=>mathe&&!id(x).startsWith("ap");
// Klassen, für die es Inhalte gibt (steht in KLASSEN)
const STUFEN=[...new Set(Object.keys(KLASSEN).map(k=>parseInt(k)))].sort((a,b)=>a-b);
// Zweige der Fachseite. In KLASSEN steht der Zweig hinter der Klasse, zum Beispiel "8-iiib".
const ZWEIGE=mathe?{i:"Zweig I",ii:"Zweig II / III"}:{i:"I",ii:"II",iiia:"IIIa",iiib:"IIIb"};
// Zweige mit genau denselben Modulen werden zu einem Knopf zusammengefasst, zum Beispiel "I / IIIb".
const gruppen=k=>Object.keys(ZWEIGE).reduce((r,z)=>{const l=JSON.stringify(KLASSEN[k+"-"+z]),g=!mathe&&r.find(g=>JSON.stringify(KLASSEN[k+"-"+g[0]])==l);g?g.push(z):r.push([z]);return r},[]);
const vor=(p,i,x)=>mathe?(mitNr(x)?nummer(p,i)+": ":""):THEMEN[id(x)].nr+": ";
const lang=z=>z.replace(/<[^>]*>|&\w+;/g,"-").length>11?" lang":"";
const bild=(t,i)=>t.bild?`<img class="foto" src="${esc(t.bild)}" alt="" loading="lazy">`:`<span class="zeichen f${i%6}${lang(t.zeichen||"")}" aria-hidden="true">${t.zeichen||""}</span>`;
const geloest={};let zweig='i';            // Fortschritt gilt nur, solange die Seite offen ist
// Wie viele Aufgaben sind gelöst? Bei Modulen mit Kapiteln werden alle Kapitel gezählt.
const umfang=c=>c.schritte?STUNDE.anzahl(c):c.aufgaben.length;
const stand=(k,t)=>t.kapitel?t.kapitel.reduce(([n,g],c,i)=>[n+(geloest[k+"."+(i+1)]?.size||0),g+umfang(c)],[0,0]):[geloest[k]?.size||0,t.aufgaben?.length];
function kapitel(p,i){
  const x=KLASSEN[p][i],m=id(x),t=THEMEN[m];
  haupt.innerHTML=`<a class="zur" href="#${p}">← Übersicht Klasse ${parseInt(p)}</a><p class="nr">Modul ${t.nr}</p><div class="zeile"><h2>${titel(x)}</h2></div>
  <ul class="themen">${t.kapitel.map((c,j)=>{const n=geloest[m+"."+(j+1)]?.size;return `<li><a href="#${p}-${m}-${j+1}">${bild(c,j)}<h3><span>${c.ohne?"":j+1+": "}${c.titel}</span></h3>${n?`<small>${n} von ${umfang(c)} gelöst</small>`:""}</a></li>`}).join('')}</ul>`;
}
function liste(k){
  const p=KLASSEN[k+"-i"]?k+'-'+zweig:String(k);
  haupt.innerHTML=`<div class="zeile"><h2>${mathe?"Lernbereiche":"Module"} in Klasse ${k}</h2>${KLASSEN[k+"-i"]?`<nav class="zweig" aria-label="Wahlpflichtfächergruppe">${mathe?"":"<span>Zweig</span>"}${gruppen(k).map(g=>`<a href="#${k}-${g[0]}"${g.includes(zweig)?' aria-current="true"':''}${mathe?'':` aria-label="Zweig ${g.map(z=>ZWEIGE[z]).join(' und ')}"`}>${g.map(z=>ZWEIGE[z]).join(' / ')}</a>`).join('')}</nav>`:''}</div>
  <ul class="themen">${KLASSEN[p].map((x,i)=>{const t=THEMEN[id(x)],[n,g]=t.zu?[0,0]:stand(id(x),t),da=t.merke||t.kapitel||t.zu,
    innen=`${bild(t,i)}<h3><span>${vor(p,i,x)}${titel(x)}</span></h3>${n?`<small>${n} von ${g} gelöst</small>`:da?"":"<small>Kommt bald</small>"}`;
    return `<li>${da?`<a href="${t.zu||`#${p}-${id(x)}`}">${innen}</a>`:`<div class="bald">${innen}</div>`}</li>`}).join('')}</ul>${KLASSEN[p].length?'':`<p class="leer">Im Zweig ${ZWEIGE[zweig]} gibt es in Klasse ${k} keine Module.</p>`}`;
}
// Inhalt einer Kachel: Die Seiten zusammenstellen, gezeigt werden sie von folien.js. "anker" ist die Seite aus der Adresse (hinter dem "/").
function thema(p,i,c,anker){
  const r=KLASSEN[p],x=r[i],m=id(x),K=c>=0&&THEMEN[m].kapitel,t=K?K[c]:THEMEN[m],key=K?m+"."+(c+1):m,name=K?t.titel:titel(x),wort=K?"Nächstes Kapitel":mathe?"Nächstes Thema":"Nächstes Modul";
  const danach=K?K[c+1]&&[`#${p}-${m}-${c+2}`,K[c+1].titel,wort]:r[i+1]&&(THEMEN[id(r[i+1])].merke||THEMEN[id(r[i+1])].kapitel)?[`#${p}-${id(r[i+1])}`,titel(r[i+1]),wort]:null;
  const heft=`<div class="heft"><div><h3>Hefteintrag</h3><ul>${t.merke?.map(m=>`<li>${m}</li>`).join('')}</ul></div>${t.beispiel?`<div class="bsp"><b>Beispiel: ${t.beispiel[0]}</b><ol>${t.beispiel.slice(1).map(m=>`<li>${m}</li>`).join('')}</ol></div>`:''}</div>`;
  const erste={art:"start",g:"start",anker:"start",titel:name,bild:t.bild,info:mathe?t.info:""},n=t.aufgaben?.length;
  const F=[t.schritte?{...erste,html:STUNDE.start(t)}:mathe?{...erste,art:"heft",html:heft}:{...erste,html:`<p class="gross-text">${t.info||""}</p><p>Auf dich warten ${n} Aufgaben.</p>`}];
  if(t.schritte)F.push(...STUNDE.folien(t,FRAGEN));
  else F.push(...t.aufgaben.map((a,j)=>({art:"aufgaben",name:"Löse",titel:`Aufgabe ${j+1}`,g:"a"+j,anker:String(j+1),zaehl:`Aufgabe ${j+1} von ${n}`,kurz:"Offen",key:j,pruefbar:true,html:frage(a,j),tipps:tipps(a),aktiv:(el,gut)=>FRAGEN.aktiv(el.querySelector('.q'),a,gut)})));
  const e={art:"ende",g:"ende",anker:"ende",titel:"Geschafft!"},z=F.findIndex(f=>f.zusatz);z<0?F.push(e):F.splice(z,0,e);
  FOLIEN.bau({basis:`#${p}-${m}${K?"-"+(c+1):""}`,titel:K?(t.ohne?"":c+1+": ")+name:vor(p,i,x)+name,zur:[`#${p}${K?"-"+m:""}`,K?"Alle Kapitel":"Klasse "+parseInt(p)],folien:F,danach,fertig:geloest[key]=geloest[key]||new Set,
    schluss:(t.arbeitsblatt&&!t.blattname?"<p>Speichere jetzt dein Arbeitsblatt auf dem Tablet.</p>":"")+(t.videos?.length?`<p>Videos zum Thema: ${t.videos.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(", ")}</p>`:"")},anker);
}
function zeige(e){
  const [adresse,anker]=location.hash.slice(1).split('/'),h=adresse.split('-');let k=+h.shift();if(!STUFEN.includes(k))k=STUFEN[0];
  if(h[0] in ZWEIGE)zweig=h.shift();
  $('#klassen').innerHTML=STUFEN.map((n,i)=>`<a href="#${n}" style="height:${56+i*9}px" aria-label="Klasse ${n}"${n==k?' aria-current="page"':''}>${n}</a>`).join('');
  const p=KLASSEN[k+"-i"]?k+'-'+zweig:String(k),i=KLASSEN[p].findIndex(x=>id(x)==h[0]);
  const c=h[1]-1,T=i>=0&&THEMEN[h[0]];
  if(T?.zu)return location.replace(T.zu);
  FOLIEN.weg();
  T?.kapitel?T.kapitel[c]?thema(p,i,c,anker):kapitel(p,i):T?.merke?thema(p,i,-1,anker):liste(k);
  if(e)scrollTo(0,0);
}
addEventListener('hashchange',zeige);zeige();
}

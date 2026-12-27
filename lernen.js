/* Funktionen der Fachseiten: Klassenauswahl, Themen, Aufgaben prüfen */
{
const $=s=>document.querySelector(s),haupt=$('#inhalt');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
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
const norm=s=>s.toLowerCase().replace(/[−–]/g,'-').replace(/[\s€°]/g,'').replace(/,/g,'.');
const zahl=s=>{s=s.replace(/^x=|^y=/,'');const m=s.match(/^([+-]?\d*\.?\d+)(?:\/(\d+))?/);return m&&(s==m[0]||/^(%|[a-zäöü]+[²³23]?)$/.test(s.slice(m[0].length)))?{v:m[1]/(m[2]||1),pc:s.endsWith('%'),br:!!m[2]}:null};
function stimmt(ein,soll){
  const roh=norm(ein);if(!roh)return false;
  const v=[roh];if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(roh))v.push(roh.replace(/\./g,''));
  return soll.split('~').some(a=>{a=norm(a);return v.some(e=>{if(e==a)return true;const p=zahl(e),q=zahl(a);return p&&q&&p.br==q.br&&p.pc==q.pc&&Math.abs(p.v-q.v)<1e-9})});
}
// Wie viele Aufgaben sind gelöst? Bei Modulen mit Kapiteln werden alle Kapitel gezählt.
const umfang=c=>c.schritte?STUNDE.anzahl(c):c.aufgaben.length;
const stand=(k,t)=>t.kapitel?t.kapitel.reduce(([n,g],c,i)=>[n+(geloest[k+"."+(i+1)]?.size||0),g+umfang(c)],[0,0]):[geloest[k]?.size||0,t.aufgaben?.length];
function kapitel(p,i){
  const x=KLASSEN[p][i],m=id(x),t=THEMEN[m];
  haupt.innerHTML=`<a class="zur" href="#${p}">← Übersicht Klasse ${parseInt(p)}</a><p class="nr">Modul ${t.nr}</p><div class="zeile"><h2>${titel(x)}</h2></div>
  <ul class="themen">${t.kapitel.map((c,j)=>{const n=geloest[m+"."+(j+1)]?.size;return `<li><a href="#${p}-${m}-${j+1}">${bild(c,j)}<h3><span>${j+1}: ${c.titel}</span></h3>${n?`<small>${n} von ${umfang(c)} gelöst</small>`:""}</a></li>`}).join('')}</ul>`;
}
function liste(k){
  const p=KLASSEN[k+"-i"]?k+'-'+zweig:String(k);
  haupt.innerHTML=`<div class="zeile"><h2>${mathe?"Lernbereiche":"Module"} in Klasse ${k}</h2>${KLASSEN[k+"-i"]?`<nav class="zweig" aria-label="Wahlpflichtfächergruppe">${mathe?"":"<span>Zweig</span>"}${gruppen(k).map(g=>`<a href="#${k}-${g[0]}"${g.includes(zweig)?' aria-current="true"':''}${mathe?'':` aria-label="Zweig ${g.map(z=>ZWEIGE[z]).join(' und ')}"`}>${g.map(z=>ZWEIGE[z]).join(' / ')}</a>`).join('')}</nav>`:''}</div>
  <ul class="themen">${KLASSEN[p].map((x,i)=>{const t=THEMEN[id(x)],[n,g]=stand(id(x),t),
    innen=`${bild(t,i)}<h3><span>${vor(p,i,x)}${titel(x)}</span></h3>${n?`<small>${n} von ${g} gelöst</small>`:t.merke||t.kapitel?"":"<small>Kommt bald</small>"}`;
    return `<li>${t.merke||t.kapitel?`<a href="#${p}-${id(x)}">${innen}</a>`:`<div class="bald">${innen}</div>`}</li>`}).join('')}</ul>${KLASSEN[p].length?'':`<p class="leer">Im Zweig ${ZWEIGE[zweig]} gibt es in Klasse ${k} keine Module.</p>`}`;
}
// Eine Aufgabe zeichnen und zum Leben erwecken
const frage=([f,a,l],n)=>`<div class="q"><p id="f${n}">${f}</p>${Array.isArray(a)?`<div class="wahl" role="group" aria-labelledby="f${n}">${a.map(o=>`<button type="button"${/^\*?[·−]+$/.test(o)?' class="mo"':''}${o[0]=='*'?' data-r':''}>${esc(o.replace(/^\*/,''))}</button>`).join('')}</div>`:`<form><input type="text" id="a${n}" aria-labelledby="f${n}" autocomplete="off" autocapitalize="off" placeholder="Deine Antwort"><button>Prüfen</button></form>`}<div class="antwort" role="status"></div><details><summary>Lösungsweg zeigen</summary><p>${l}</p></details></div>`;
function frageAktiv(q,auf,fertigDamit){
    const a=auf[1],out=q.querySelector('.antwort'),
      gut=()=>{q.classList.add('fertig');out.className='antwort gut';out.textContent='Richtig!';q.querySelector('[data-r]')?.classList.add('ja');fertigDamit()},
      nein=m=>{if(q.classList.contains('fertig'))return;out.className='antwort falsch';out.textContent=m};
    q.querySelector('form')?.addEventListener('submit',e=>{e.preventDefault();const w=q.querySelector('input').value;if(!w.trim())return nein('Schreib zuerst eine Antwort hinein.');stimmt(w,a)?gut():(q.classList.remove('fertig'),nein('Noch nicht richtig. Versuch es noch einmal.'))});
    q.querySelectorAll('.wahl button').forEach(b=>b.addEventListener('click',()=>{if('r' in b.dataset)gut();else if(!q.classList.contains('fertig')){b.classList.add('nein');nein('Das stimmt nicht. Versuch es noch einmal.')}}));
}
function thema(p,i,c){
  const r=KLASSEN[p],x=r[i],m=id(x),K=c>=0&&THEMEN[m].kapitel,t=K?K[c]:THEMEN[m],k=parseInt(p),key=K?m+"."+(c+1):m,fertig=geloest[key]=geloest[key]||new Set,name=K?t.titel:titel(x);
  const nb=j=>K?K[j]&&[`#${p}-${m}-${j+1}`,K[j].titel]:r[j]&&(THEMEN[id(r[j])].merke||THEMEN[id(r[j])].kapitel)?[`#${p}-${id(r[j])}`,titel(r[j])]:null,[vorher,danach]=K?[nb(c-1),nb(c+1)]:[nb(i-1),nb(i+1)];
  haupt.innerHTML=`<a class="zur" href="#${p}${K?"-"+m:""}">← ${K?"Alle Kapitel":"Übersicht Klasse "+k}</a>${K?`<p class="nr">Modul ${THEMEN[m].nr}, Kapitel ${c+1}</p>`:mitNr(x)?`<p class="nr">${nummer(p,i)?"Lernbereich "+nummer(p,i):"Grundwissen"}</p>`:t.nr?`<p class="nr">Modul ${t.nr}</p>`:""}${t.start?`<div class="start"><h2>${name}</h2><p>${t.start}</p></div>`:""}<div class="lernen${mathe||t.links||t.raetsel?"":" schmal"}">
  ${t.schritte?`<div class="stunde"></div>`:`${!mathe&&!t.links&&!t.raetsel?"":`<section><h2>${t.links?"So läuft die Prüfung":t.raetsel?"Dein Spickzettel":"Hefteintrag"}</h2><div class="heft"><h3>${t.raetsel?"Diese Codes helfen dir":name}</h3><ul>${t.merke.map(m=>`<li>${m}</li>`).join('')}</ul>${t.beispiel?`<div class="bsp"><b>Beispiel: ${t.beispiel[0]}</b><ol>${t.beispiel.slice(1).map(m=>`<li>${m}</li>`).join('')}</ol></div>`:''}</div>${t.auftrag?`<div class="auftrag"><h3>Auftrag für die Gruppe</h3><ol>${t.auftrag.map(m=>`<li>${m}</li>`).join('')}</ol></div>`:''}</section>
  `}${t.links?`<section><h2>Prüfungen zum Üben</h2>${t.links.map(([n,l])=>`<div class="q pruef"><h3>${esc(n)}</h3>${l.map(([a,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}</a>`).join('')}</div>`).join('')}<p class="quelle">Die Links öffnen die Seiten des ISB, des Staatsinstituts für Schulqualität und Bildungsforschung.</p></section>`:`<section><h2>${t.raetsel?"Die Schlösser":"Aufgaben"}</h2>${t.aufgaben.map(frage).join('')}${t.ende?`<p class="ende" hidden>${t.ende}</p>`:''}</section>
  ${K&&!t.videos?.length?'':`<section class="video"><h2>Videos</h2>${t.videos?.length?t.videos.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(''):'<p>Zu diesem Thema gibt es noch kein Video.</p>'}</section>`}`}
  `}<nav class="weiter" aria-label="Weitere Themen">${vorher?`<a href="${vorher[0]}">← ${vorher[1]}</a>`:'<span></span>'}${danach?`<a href="${danach[0]}">${danach[1]} →</a>`:''}</nav></div>`;
  if(t.schritte)STUNDE.bau(haupt.querySelector('.stunde'),t,fertig,{frage,aktiv:frageAktiv,stimmt});
  // Rätsel: Das nächste Schloss erscheint erst, wenn das vorige gelöst ist.
  const Q=[...haupt.querySelectorAll('.q')],weiter=()=>{if(!t.raetsel)return;let n=Q.findIndex((_,j)=>!fertig.has(j));if(n<0)n=Q.length;Q.forEach((q,j)=>{q.hidden=j>n});haupt.querySelector('.ende').hidden=n<Q.length};
  if(t.raetsel)fertig.clear();weiter();
  t.aufgaben&&haupt.querySelectorAll('.q').forEach((q,n)=>frageAktiv(q,t.aufgaben[n],()=>{fertig.add(n);weiter()}));
}
function zeige(e){
  const h=location.hash.slice(1).split('-');let k=+h.shift();if(!STUFEN.includes(k))k=STUFEN[0];
  if(h[0] in ZWEIGE)zweig=h.shift();
  $('#klassen').innerHTML=STUFEN.map((n,i)=>`<a href="#${n}" style="height:${56+i*9}px" aria-label="Klasse ${n}"${n==k?' aria-current="page"':''}>${n}</a>`).join('');
  const p=KLASSEN[k+"-i"]?k+'-'+zweig:String(k),i=KLASSEN[p].findIndex(x=>id(x)==h[0]);
  const c=h[1]-1,T=i>=0&&THEMEN[h[0]];
  T?.kapitel?T.kapitel[c]?thema(p,i,c):kapitel(p,i):T?.merke?thema(p,i):liste(k);
  if(e){const y=haupt.getBoundingClientRect().top+scrollY;i>=0&&!(T.kapitel&&!T.kapitel[c])?scrollTo(0,y):scrollTo(0,0)}
}
addEventListener('hashchange',zeige);zeige();
}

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
  <ul class="themen">${t.kapitel.map((c,j)=>{const n=geloest[m+"."+(j+1)]?.size;return `<li><a href="#${p}-${m}-${j+1}">${bild(c,j)}<h3><span>${c.ohne?"":j+1+": "}${c.titel}</span></h3>${n?`<small>${n} von ${umfang(c)} gelöst</small>`:""}</a></li>`}).join('')}</ul>`;
}
function liste(k){
  const p=KLASSEN[k+"-i"]?k+'-'+zweig:String(k);
  haupt.innerHTML=`<div class="zeile"><h2>${mathe?"Lernbereiche":"Module"} in Klasse ${k}</h2>${KLASSEN[k+"-i"]?`<nav class="zweig" aria-label="Wahlpflichtfächergruppe">${mathe?"":"<span>Zweig</span>"}${gruppen(k).map(g=>`<a href="#${k}-${g[0]}"${g.includes(zweig)?' aria-current="true"':''}${mathe?'':` aria-label="Zweig ${g.map(z=>ZWEIGE[z]).join(' und ')}"`}>${g.map(z=>ZWEIGE[z]).join(' / ')}</a>`).join('')}</nav>`:''}</div>
  <ul class="themen">${KLASSEN[p].map((x,i)=>{const t=THEMEN[id(x)],[n,g]=stand(id(x),t),
    innen=`${bild(t,i)}<h3><span>${vor(p,i,x)}${titel(x)}</span></h3>${n?`<small>${n} von ${g} gelöst</small>`:t.merke||t.kapitel?"":"<small>Kommt bald</small>"}`;
    return `<li>${t.merke||t.kapitel?`<a href="#${p}-${id(x)}">${innen}</a>`:`<div class="bald">${innen}</div>`}</li>`}).join('')}</ul>${KLASSEN[p].length?'':`<p class="leer">Im Zweig ${ZWEIGE[zweig]} gibt es in Klasse ${k} keine Module.</p>`}`;
}
// Eine Aufgabe zeichnen und zum Leben erwecken
// Beginnt eine Frage mit einem Bild oder einem Stück Code, steht es links und die Frage rechts daneben
const frage=([F,a,l],n)=>{const m=/^(<pre[\s\S]*?<\/pre>|<img[^>]*>)([\s\S]*)$/.exec(F),f=m?m[2]:F;return `<div class="q${m?' zwei':''}">${m?`<div>${m[1]}</div><div>`:''}<p id="f${n}">${f}</p>${Array.isArray(a)?`<div class="wahl" role="group" aria-labelledby="f${n}">${a.map(o=>`<button type="button"${/^\*?[·−]+$/.test(o)?' class="mo"':''}${o[0]=='*'?' data-r':''}>${esc(o.replace(/^\*/,''))}</button>`).join('')}</div>`:`<form><input type="text" id="a${n}" aria-labelledby="f${n}" autocomplete="off" autocapitalize="off" placeholder="Deine Antwort"><button>Prüfen</button></form>`}<div class="antwort" role="status"></div><details><summary>Lösungsweg zeigen</summary><p>${l}</p></details>${m?'</div>':''}</div>`};
// Hilfe zu einer Aufgabe: bei Auswahlfragen eine falsche Antwort streichen, sonst den Lösungsweg mit Lücke zeigen
function tippsZu([f,a,l]){
  if(Array.isArray(a))return a.length<3?[]:[e=>{const b=[...e.querySelectorAll('.wahl button:not([data-r]):not(.nein)')];if(b.length<2)return 'Jetzt sind nur noch zwei Antworten übrig.';b[Math.floor(Math.random()*b.length)].classList.add('nein');return 'Eine falsche Antwort ist durchgestrichen.'}];
  let t=l;a.split('~').forEach(x=>{const m=/^\d{4,}$/.test(x)?x.split('').join('[ .\\u00a0]?'):x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/-/g,'[-−]');t=t.replace(new RegExp('(<[^>]*>)|(?<![\\wäöüß,.])'+m+'(?![\\wäöüß]|[.,]\\d)','gi'),(z,tag)=>tag||'<i class="loch"></i>')});
  return ['So kannst du rechnen oder denken: '+t];
}
function frageAktiv(q,auf,fertigDamit){
    const a=auf[1],out=q.querySelector('.antwort'),
      gut=()=>{q.classList.add('fertig');out.className='antwort gut';out.textContent='Richtig!';q.querySelector('[data-r]')?.classList.add('ja');fertigDamit()},
      nein=m=>{if(q.classList.contains('fertig'))return;out.className='antwort falsch';out.textContent=m};
    q.querySelector('form')?.addEventListener('submit',e=>{e.preventDefault();const w=q.querySelector('input').value;if(!w.trim())return nein('Schreib zuerst eine Antwort hinein.');stimmt(w,a)?gut():(q.classList.remove('fertig'),nein('Noch nicht richtig. Versuch es noch einmal.'))});
    q.querySelectorAll('.wahl button').forEach(b=>b.addEventListener('click',()=>{if('r' in b.dataset)gut();else if(!q.classList.contains('fertig')){b.classList.add('nein');nein('Das stimmt nicht. Versuch es noch einmal.')}}));
}
// Inhalt einer Kachel: Die Seiten zusammenstellen, gezeigt werden sie von folien.js. "anker" ist die Seite aus der Adresse (hinter dem "/").
function thema(p,i,c,anker){
  const r=KLASSEN[p],x=r[i],m=id(x),K=c>=0&&THEMEN[m].kapitel,t=K?K[c]:THEMEN[m],key=K?m+"."+(c+1):m,name=K?t.titel:titel(x),wort=K?"Nächstes Kapitel":mathe?"Nächstes Thema":"Nächstes Modul";
  const danach=K?K[c+1]&&[`#${p}-${m}-${c+2}`,K[c+1].titel,wort]:r[i+1]&&(THEMEN[id(r[i+1])].merke||THEMEN[id(r[i+1])].kapitel)?[`#${p}-${id(r[i+1])}`,titel(r[i+1]),wort]:null;
  const heft=`<div class="heft"><div><h3>${t.links?"So läuft die Prüfung":"Hefteintrag"}</h3><ul>${t.merke?.map(m=>`<li>${m}</li>`).join('')}</ul></div>${t.beispiel?`<div class="bsp"><b>Beispiel: ${t.beispiel[0]}</b><ol>${t.beispiel.slice(1).map(m=>`<li>${m}</li>`).join('')}</ol></div>`:''}</div>`;
  const erste={art:"start",g:"start",anker:"start",titel:name,bild:t.bild,info:mathe?t.info:""},n=t.aufgaben?.length;
  const F=[t.schritte?{...erste,html:STUNDE.start(t)}:t.links?{...erste,art:"heft",html:heft}:mathe?{...erste,art:"heft",html:heft}:{...erste,html:`<p class="gross-text">${t.info||""}</p><p>Auf dich warten ${n} Aufgaben.</p>`}];
  if(t.schritte)F.push(...STUNDE.folien(t,{frage,aktiv:frageAktiv,stimmt,tipps:tippsZu}));
  else if(t.links)F.push({art:"links",name:"Prüfungen",titel:"Prüfungen zum Üben",g:"links",anker:"pruefungen",info:"Die Links öffnen die Seiten des ISB, des Staatsinstituts für Schulqualität und Bildungsforschung.",html:t.links.map(([n,l])=>`<div class="pruef"><h3>${esc(n)}</h3>${l.map(([a,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(a)}</a>`).join('')}</div>`).join('')});
  else F.push(...t.aufgaben.map((a,j)=>({art:"aufgaben",name:"Löse",titel:`Aufgabe ${j+1}`,g:"a"+j,anker:String(j+1),zaehl:`Aufgabe ${j+1} von ${n}`,kurz:"Offen",key:j,pruefbar:true,html:frage(a,j),tipps:tippsZu(a),aktiv:(el,gut)=>frageAktiv(el.querySelector('.q'),a,gut)})));
  if(!t.links){const e={art:"ende",g:"ende",anker:"ende",titel:"Geschafft!"},z=F.findIndex(f=>f.zusatz);z<0?F.push(e):F.splice(z,0,e)}
  FOLIEN.bau({basis:`#${p}-${m}${K?"-"+(c+1):""}`,titel:K?(t.ohne?"":c+1+": ")+name:vor(p,i,x)+name,zur:[`#${p}${K?"-"+m:""}`,K?"Alle Kapitel":"Klasse "+parseInt(p)],folien:F,danach,fertig:geloest[key]=geloest[key]||new Set,
    schluss:(t.arbeitsblatt&&!t.blattname?"<p>Speichere jetzt dein Arbeitsblatt auf dem Tablet.</p>":"")+(t.videos?.length?`<p>Videos zum Thema: ${t.videos.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(", ")}</p>`:"")},anker);
}
function zeige(e){
  const [adresse,anker]=location.hash.slice(1).split('/'),h=adresse.split('-');let k=+h.shift();if(!STUFEN.includes(k))k=STUFEN[0];
  if(h[0] in ZWEIGE)zweig=h.shift();
  $('#klassen').innerHTML=STUFEN.map((n,i)=>`<a href="#${n}" style="height:${56+i*9}px" aria-label="Klasse ${n}"${n==k?' aria-current="page"':''}>${n}</a>`).join('');
  const p=KLASSEN[k+"-i"]?k+'-'+zweig:String(k),i=KLASSEN[p].findIndex(x=>id(x)==h[0]);
  const c=h[1]-1,T=i>=0&&THEMEN[h[0]];
  FOLIEN.weg();
  T?.kapitel?T.kapitel[c]?thema(p,i,c,anker):kapitel(p,i):T?.merke?thema(p,i,-1,anker):liste(k);
  if(e)scrollTo(0,0);
}
addEventListener('hashchange',zeige);zeige();
}

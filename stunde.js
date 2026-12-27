/* Baut eine Unterrichtsstunde aus Schritten. Jeder Schritt in informatik-inhalte.js hat eine art:
   lies (Text), luecke (Lückentext mit [[Lösung]]), paare ([[links, rechts], ...]), ordnen (gruppen + dinge [[Name, Gruppe], ...]),
   tabelle (kopf + zeilen, Lücken als [[Lösung]]), frei (Felder [[Frage, Beispiel-Lösung], ...]), finde (teile [[Text, Grund oder ""], ...]),
   aufgaben (wie bei den Themen), werkzeug (name, daten), auftrag (Liste), blatt (Aufgabe auf dem Arbeitsblatt, mit loesung oder kontrolle),
   memo (Kartenpaare [[blau, gelb], ...]), schloesser (Aufgaben nacheinander, ende), check (Liste zum Abhaken).
   Dazu bei jedem Schritt möglich: min (Minuten), blatt (Nummer der Aufgabe auf dem Arbeitsblatt), stopp (Hinweis zum Besprechen),
   zusatz ("Für Schnelle" oder "Hausaufgabe", zählt nicht zur Zeit). Beim Kapitel: arbeitsblatt (PDF) und material (was man braucht). */
const STUNDE = (() => {
const misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wahl=(liste,name)=>`<select aria-label="${name}"><option value="">…</option>${misch([...new Set(liste)]).map(w=>`<option>${w}</option>`).join("")}</select>`;
const L=/\[\[(.*?)\]\]/g;
const pruefen='<div class="knoepfe"><button type="button" class="pr">Prüfen</button><button type="button" class="hell lo">Lösung zeigen</button></div><div class="antwort" role="status"></div>';
const zahl={luecke:()=>1,paare:()=>1,ordnen:()=>1,tabelle:()=>1,finde:()=>1,memo:()=>1,schloesser:s=>s.aufgaben.length,aufgaben:s=>s.aufgaben.length};
const anzahl=k=>k.schritte.reduce((n,s)=>n+(zahl[s.art]?.(s)||0),0);
const html={
lies:s=>`${s.bild?`<img class="gross-bild" src="${s.bild}" alt="${s.alt||""}">`:""}${s.text.map(t=>/^<(div|ul)/.test(t)?t:`<p>${t}</p>`).join("")}`,
luecke:s=>{const w=[...s.text.matchAll(L)].map(m=>m[1]);let i=0;return `<p class="luecke">${s.text.replace(L,()=>wahl(w,"Lücke "+ ++i))}</p>`+pruefen},
paare:s=>`${s.bild?`<img class="gross-bild" src="${s.bild}" alt="${s.alt||""}">`:""}<ul class="paare">${s.paare.map(([a])=>`<li><b${s.gross?' class="riesig"':''}>${a}</b>${wahl(s.paare.map(p=>p[1]),"Passt zu "+a.replace(/<[^>]*>/g,""))}</li>`).join("")}</ul>`+pruefen,
ordnen:s=>`<ul class="ordnen">${s.dinge.map(([a],i)=>`<li><b>${a}</b><span role="group" aria-label="${a}">${s.gruppen.map((g,j)=>`<button type="button" data-g="${j}" aria-pressed="false">${g}</button>`).join("")}</span></li>`).join("")}</ul>`+pruefen,
tabelle:s=>{let i=0;const feld=c=>String(c).replace(L,()=>`<input type="text" autocomplete="off" autocapitalize="off" aria-label="Feld ${++i}">`);return `<div class="tabelle"><table>${s.kopf?`<thead><tr>${s.kopf.map(k=>`<th scope="col">${feld(k)}</th>`).join("")}</tr></thead>`:""}<tbody>${s.zeilen.map(z=>`<tr>${z.map((c,j)=>`<${j?"td":'th scope="row"'}>${feld(c)}</${j?"td":"th"}>`).join("")}</tr>`).join("")}</tbody></table></div>`+pruefen},
frei:s=>`${s.felder.map(([f,m],i)=>`<label class="frei"><b>${f}</b><textarea rows="${s.zeilen||2}"></textarea></label>`).join("")}${s.felder.some(f=>f[1])?`<details><summary>Beispiel-Lösung zeigen</summary><ul>${s.felder.filter(f=>f[1]).map(([f,m])=>`<li>${m}</li>`).join("")}</ul></details>`:""}<p class="quelle">Deine Texte werden nicht gespeichert. Schreib sie ab oder drucke die Seite.</p><div class="knoepfe"><button type="button" class="hell druck">Seite drucken</button></div>`,
finde:s=>`<div class="profil">${s.teile.map(([t],i)=>`<button type="button" aria-pressed="false">${t}</button>`).join("")}</div><p class="stand" role="status"></p><ul class="gruende"></ul>`,
aufgaben:(s,h)=>s.aufgaben.map((a,n)=>h.frage(a,h.nr+"-"+n)).join(""),
werkzeug:()=>'<div class="wz"></div>',
blatt:s=>`${s.text.map(t=>/^<(div|ul|ol)/.test(t)?t:`<p>${t}</p>`).join("")}${s.kontrolle?`<form class="kontrolle"><label><b>${s.kontrolle.frage}</b><input type="text" inputmode="numeric" autocomplete="off"></label><button>Lösung öffnen</button></form><div class="antwort" role="status"></div><div class="loesung" hidden>${s.loesung}</div>`:s.loesung?`<details><summary>Lösung vergleichen</summary><div class="loesung">${s.loesung}</div></details>`:""}`,
memo:s=>`<div class="memo">${misch(s.paare.flatMap(([a,b],i)=>[[a,i,"a"],[b,i,"b"]])).map(([t,i,k])=>`<button type="button" class="${k}" data-i="${i}" aria-pressed="false">${t}</button>`).join("")}</div><p class="stand" role="status"></p>`,
schloesser:(s,h)=>s.aufgaben.map((a,n)=>h.frage(a,h.nr+"-"+n)).join("")+`<p class="ende" hidden>${s.ende}</p>`,
check:s=>`<ul class="check">${s.liste.map(m=>`<li><label><input type="checkbox"> ${m}</label></li>`).join("")}</ul>`,
auftrag:s=>`<ol>${s.liste.map(m=>`<li>${m}</li>`).join("")}</ol>`,
};
const NAME={lies:"Lies",luecke:"Lückentext",paare:"Ordne zu",ordnen:"Entscheide",tabelle:"Fülle aus",frei:"Schreib auf",finde:"Finde die Fehler",aufgaben:"Löse",werkzeug:"Probier aus",auftrag:"Auftrag",blatt:"Arbeitsblatt",memo:"Finde die Paare",schloesser:"Knacke die Schlösser",check:"Hake ab"};
// Felder vergleichen und einfärben
function felder(el,F,soll,gleich,gut){
  const out=el.querySelector(".antwort"),wert=f=>f.value;
  el.querySelector(".pr").onclick=()=>{let ok=0,leer=0;F.forEach((f,i)=>{const w=wert(f).trim(),r=w&&gleich(w,soll[i]);f.classList.toggle("ja",!!r);f.classList.toggle("nein",!!w&&!r);ok+=!!r;leer+=!w});
    if(ok==F.length){out.className="antwort gut";out.textContent="Alles richtig!";gut()}else{out.className="antwort falsch";out.textContent=`${ok} von ${F.length} richtig.`+(leer?" Fülle auch die leeren Felder aus.":" Verbessere die rot markierten Felder.")}};
  el.querySelector(".lo").onclick=()=>{F.forEach((f,i)=>{f.value=soll[i].split("~")[0];f.classList.remove("nein");f.classList.add("ja")});out.className="antwort";out.textContent="So lautet die Lösung."};
}
function aktiv(el,s,h,gut){
  if(s.art=="luecke")felder(el,[...el.querySelectorAll("select")],[...s.text.matchAll(L)].map(m=>m[1]),(a,b)=>a==b,gut);
  if(s.art=="paare")felder(el,[...el.querySelectorAll("select")],s.paare.map(p=>p[1]),(a,b)=>a==b,gut);
  if(s.art=="tabelle")felder(el,[...el.querySelectorAll("input")],[...[...(s.kopf||[]),...s.zeilen.flat()].join("|").matchAll(L)].map(m=>m[1]),h.stimmt,gut);
  if(s.art=="ordnen"){const Z=[...el.querySelectorAll("li")],out=el.querySelector(".antwort"),setze=(z,j)=>z.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.g==j)),wahlVon=z=>z.querySelector("[aria-pressed=true]")?.dataset.g;
    Z.forEach(z=>z.querySelectorAll("button").forEach(b=>b.onclick=()=>{z.className="";setze(z,b.dataset.g)}));
    el.querySelector(".pr").onclick=()=>{let ok=0;Z.forEach((z,i)=>{const r=wahlVon(z)==s.dinge[i][1];z.className=wahlVon(z)==null?"":r?"ja":"nein";ok+=r});if(ok==Z.length){out.className="antwort gut";out.textContent="Alles richtig!";gut()}else{out.className="antwort falsch";out.textContent=`${ok} von ${Z.length} richtig.`}};
    el.querySelector(".lo").onclick=()=>{Z.forEach((z,i)=>{setze(z,s.dinge[i][1]);z.className="ja"});out.className="antwort";out.textContent="So lautet die Lösung."}}
  if(s.art=="frei")el.querySelector(".druck").onclick=()=>print();
  if(s.art=="finde"){const alle=s.teile.filter(t=>t[1]).length,st=el.querySelector(".stand"),li=el.querySelector(".gruende");let n=0;const zeig=x=>st.textContent=`${n} von ${alle} gefunden. ${x||""}`;zeig();
    el.querySelectorAll(".profil button").forEach((b,i)=>b.onclick=()=>{if(b.classList.contains("ja"))return;const g=s.teile[i][1];if(!g)return zeig("Diese Stelle ist in Ordnung. Such weiter!");b.classList.add("ja");b.setAttribute("aria-pressed",true);n++;li.insertAdjacentHTML("beforeend",`<li>${g}</li>`);zeig(n==alle?"Super, du hast alles entdeckt!":"");if(n==alle)gut()})}
  if(s.art=="werkzeug")WERKZEUGE[s.name].bau(el.querySelector(".wz"),s.daten);
  if(s.art=="blatt"&&s.kontrolle){const out=el.querySelector(".antwort"),lo=el.querySelector(".loesung");let n=0;el.querySelector("form").onsubmit=e=>{e.preventDefault();const w=el.querySelector("input").value;if(!w.trim())return;
    if(h.stimmt(w,s.kontrolle.code)){out.className="antwort gut";out.textContent="Die Kontrollzahl stimmt. Vergleiche jetzt genau.";lo.hidden=false}
    else if(++n<3){out.className="antwort falsch";out.textContent="Diese Kontrollzahl passt nicht. Rechne noch einmal nach."}
    else{out.className="antwort falsch";out.textContent="Schau dir die Lösung an und finde deinen Fehler.";lo.hidden=false}}}
  if(s.art=="memo"){const st=el.querySelector(".stand");let offen=null,n=0;const zeig=x=>st.textContent=`${n} von ${s.paare.length} Paaren. ${x||""}`;zeig("Klicke immer eine blaue und eine gelbe Karte an.");
    el.querySelectorAll(".memo button").forEach(b=>b.onclick=()=>{if(!offen||offen==b||offen.className==b.className){offen?.setAttribute("aria-pressed",false);offen=offen==b?null:b;offen?.setAttribute("aria-pressed",true);return}
      if(s.paare[offen.dataset.i][offen.className=="a"?0:1]==s.paare[b.dataset.i][offen.className=="a"?0:1]||offen.dataset.i==b.dataset.i){n++;[offen,b].forEach(k=>{k.disabled=true;k.setAttribute("aria-pressed",false)});offen=null;zeig(n==s.paare.length?"Alle gefunden!":"Passt!");if(n==s.paare.length)gut()}
      else{offen.setAttribute("aria-pressed",false);offen=null;zeig("Das passt nicht zusammen.")}})}
  if(s.art=="schloesser"){const Q=[...el.querySelectorAll(".q")],auf=new Set,weiter=()=>{let n=Q.findIndex((_,j)=>!auf.has(j));if(n<0)n=Q.length;Q.forEach((q,j)=>q.hidden=j>n);el.querySelector(".ende").hidden=n<Q.length};Q.forEach((q,n)=>h.aktiv(q,s.aufgaben[n],()=>{auf.add(n);gut(n);weiter()}));weiter()}
  if(s.art=="aufgaben")el.querySelectorAll(".q").forEach((q,n)=>h.aktiv(q,s.aufgaben[n],()=>gut(n)));
}
const zeit=k=>k.schritte.reduce((n,s)=>n+(s.zusatz?0:s.min||0),0);
return {anzahl,bau(ziel,k,fertig,h){
  const kopf=`<section class="material"><div><p><b>Zeit:</b> etwa ${zeit(k)} Minuten</p>${k.material?`<p><b>Du brauchst:</b> ${k.material}</p>`:""}${k.arbeitsblatt?`<p><a class="laden" href="arbeitsblaetter/${k.arbeitsblatt}.pdf" target="_blank" rel="noopener">Arbeitsblatt öffnen (PDF)</a></p><p class="quelle">Fülle es mit dem Stift auf dem Tablet aus oder drucke es. Speichere es am Ende in deinen Dateien.</p>`:""}</div>${k.arbeitsblatt?`<figure><img src="arbeitsblaetter/${k.arbeitsblatt}.svg" alt="QR-Code zum Arbeitsblatt" width="132" height="132"><figcaption>Mit dem Tablet scannen</figcaption></figure>`:""}</section>`;
  ziel.innerHTML=kopf+k.schritte.map((s,i)=>`${s.zusatz&&k.schritte[i-1]?.zusatz!=s.zusatz?`<h2 class="zusatz">${s.zusatz}</h2>`:""}<section class="schritt s-${s.art}"><p class="art"><span>${i+1}</span> ${NAME[s.art]}${s.min?`<i>${s.min} min</i>`:""}${s.blatt?`<i class="ab">Arbeitsblatt, Aufgabe ${s.blatt}</i>`:""}</p><h3>${s.titel}</h3>${s.info?`<p>${s.info}</p>`:""}<div class="inhalt">${html[s.art](s,{...h,nr:i})}</div>${s.stopp?`<p class="stopp"><b>Stopp!</b> ${s.stopp}</p>`:""}</section>`).join("");
  ziel.querySelectorAll(".schritt").forEach((el,i)=>{const s=k.schritte[i];aktiv(el,s,h,n=>{fertig.add(i+(n==null?"":"."+n));if(n==null)el.classList.add("fertig")})});
}};
})();

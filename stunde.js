/* Baut eine Unterrichtsstunde aus Schritten. Jeder Schritt in informatik-inhalte.js hat eine art:
   lies (Text), luecke (Lückentext mit [[Lösung]]), paare ([[links, rechts], ...]), ordnen (gruppen + dinge [[Name, Gruppe], ...]),
   tabelle (kopf + zeilen, Lücken als [[Lösung]]), frei (Felder [[Frage, Beispiel-Lösung], ...]), finde (teile [[Text, Grund oder ""], ...]),
   aufgaben (wie bei den Themen), werkzeug (name), auftrag (Liste). */
const STUNDE = (() => {
const misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wahl=(liste,name)=>`<select aria-label="${name}"><option value="">…</option>${misch([...new Set(liste)]).map(w=>`<option>${w}</option>`).join("")}</select>`;
const L=/\[\[(.*?)\]\]/g;
const pruefen='<div class="knoepfe"><button type="button" class="pr">Prüfen</button><button type="button" class="hell lo">Lösung zeigen</button></div><div class="antwort" role="status"></div>';
const zahl={luecke:()=>1,paare:()=>1,ordnen:()=>1,tabelle:()=>1,finde:()=>1,aufgaben:s=>s.aufgaben.length};
const anzahl=k=>k.schritte.reduce((n,s)=>n+(zahl[s.art]?.(s)||0),0);
const html={
lies:s=>`${s.bild?`<img class="gross-bild" src="${s.bild}" alt="${s.alt||""}">`:""}${s.text.map(t=>/^<(div|ul)/.test(t)?t:`<p>${t}</p>`).join("")}`,
luecke:s=>{const w=[...s.text.matchAll(L)].map(m=>m[1]);let i=0;return `<p class="luecke">${s.text.replace(L,()=>wahl(w,"Lücke "+ ++i))}</p>`+pruefen},
paare:s=>`${s.bild?`<img class="gross-bild" src="${s.bild}" alt="${s.alt||""}">`:""}<ul class="paare">${s.paare.map(([a])=>`<li><b${s.gross?' class="riesig"':''}>${a}</b>${wahl(s.paare.map(p=>p[1]),"Passt zu "+a.replace(/<[^>]*>/g,""))}</li>`).join("")}</ul>`+pruefen,
ordnen:s=>`<ul class="ordnen">${s.dinge.map(([a],i)=>`<li><b>${a}</b><span role="group" aria-label="${a}">${s.gruppen.map((g,j)=>`<button type="button" data-g="${j}" aria-pressed="false">${g}</button>`).join("")}</span></li>`).join("")}</ul>`+pruefen,
tabelle:s=>{let i=0;return `<div class="tabelle"><table>${s.kopf?`<thead><tr>${s.kopf.map(k=>`<th scope="col">${k}</th>`).join("")}</tr></thead>`:""}<tbody>${s.zeilen.map(z=>`<tr>${z.map((c,j)=>`<${j?"td":'th scope="row"'}>${String(c).replace(L,()=>`<input type="text" autocomplete="off" autocapitalize="off" aria-label="Feld ${++i}">`)}</${j?"td":"th"}>`).join("")}</tr>`).join("")}</tbody></table></div>`+pruefen},
frei:s=>`${s.felder.map(([f,m],i)=>`<label class="frei"><b>${f}</b><textarea rows="${s.zeilen||2}"></textarea></label>`).join("")}${s.felder.some(f=>f[1])?`<details><summary>Beispiel-Lösung zeigen</summary><ul>${s.felder.filter(f=>f[1]).map(([f,m])=>`<li>${m}</li>`).join("")}</ul></details>`:""}<p class="quelle">Deine Texte werden nicht gespeichert. Schreib sie ab oder drucke die Seite.</p><div class="knoepfe"><button type="button" class="hell druck">Seite drucken</button></div>`,
finde:s=>`<div class="profil">${s.teile.map(([t],i)=>`<button type="button" aria-pressed="false">${t}</button>`).join("")}</div><p class="stand" role="status"></p><ul class="gruende"></ul>`,
aufgaben:(s,h)=>s.aufgaben.map((a,n)=>h.frage(a,h.nr+"-"+n)).join(""),
werkzeug:()=>'<div class="wz"></div>',
auftrag:s=>`<ol>${s.liste.map(m=>`<li>${m}</li>`).join("")}</ol>`,
};
const NAME={lies:"Lies",luecke:"Lückentext",paare:"Ordne zu",ordnen:"Entscheide",tabelle:"Fülle aus",frei:"Schreib auf",finde:"Finde die Fehler",aufgaben:"Löse",werkzeug:"Probier aus",auftrag:"Auftrag"};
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
  if(s.art=="tabelle")felder(el,[...el.querySelectorAll("input")],[...s.zeilen.flat().join("|").matchAll(L)].map(m=>m[1]),h.stimmt,gut);
  if(s.art=="ordnen"){const Z=[...el.querySelectorAll("li")],out=el.querySelector(".antwort"),setze=(z,j)=>z.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.g==j)),wahlVon=z=>z.querySelector("[aria-pressed=true]")?.dataset.g;
    Z.forEach(z=>z.querySelectorAll("button").forEach(b=>b.onclick=()=>{z.className="";setze(z,b.dataset.g)}));
    el.querySelector(".pr").onclick=()=>{let ok=0;Z.forEach((z,i)=>{const r=wahlVon(z)==s.dinge[i][1];z.className=wahlVon(z)==null?"":r?"ja":"nein";ok+=r});if(ok==Z.length){out.className="antwort gut";out.textContent="Alles richtig!";gut()}else{out.className="antwort falsch";out.textContent=`${ok} von ${Z.length} richtig.`}};
    el.querySelector(".lo").onclick=()=>{Z.forEach((z,i)=>{setze(z,s.dinge[i][1]);z.className="ja"});out.className="antwort";out.textContent="So lautet die Lösung."}}
  if(s.art=="frei")el.querySelector(".druck").onclick=()=>print();
  if(s.art=="finde"){const alle=s.teile.filter(t=>t[1]).length,st=el.querySelector(".stand"),li=el.querySelector(".gruende");let n=0;const zeig=x=>st.textContent=`${n} von ${alle} gefunden. ${x||""}`;zeig();
    el.querySelectorAll(".profil button").forEach((b,i)=>b.onclick=()=>{if(b.classList.contains("ja"))return;const g=s.teile[i][1];if(!g)return zeig("Diese Stelle ist in Ordnung. Such weiter!");b.classList.add("ja");b.setAttribute("aria-pressed",true);n++;li.insertAdjacentHTML("beforeend",`<li>${g}</li>`);zeig(n==alle?"Super, du hast alles entdeckt!":"");if(n==alle)gut()})}
  if(s.art=="werkzeug")WERKZEUGE[s.name].bau(el.querySelector(".wz"));
  if(s.art=="aufgaben")el.querySelectorAll(".q").forEach((q,n)=>h.aktiv(q,s.aufgaben[n],()=>gut(n)));
}
return {anzahl,bau(ziel,k,fertig,h){
  ziel.innerHTML=k.schritte.map((s,i)=>`<section class="schritt s-${s.art}"><p class="art"><span>${i+1}</span> ${NAME[s.art]}</p><h3>${s.titel}</h3>${s.info?`<p>${s.info}</p>`:""}<div class="inhalt">${html[s.art](s,{...h,nr:i})}</div></section>`).join("");
  ziel.querySelectorAll(".schritt").forEach((el,i)=>{const s=k.schritte[i];aktiv(el,s,h,n=>{fertig.add(i+(n==null?"":"."+n));if(n==null)el.classList.add("fertig")})});
}};
})();

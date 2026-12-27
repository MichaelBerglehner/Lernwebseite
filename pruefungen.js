/* Seite "Abschlussprüfungen": Auswahl der Prüfung, Termin, Ablauf und Links. Die Inhalte stehen in pruefung-inhalte.js. */
{
const $=s=>document.querySelector(s),haupt=$("#inhalt");
const TAG=864e5,heute=()=>{const d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())},tag=t=>Date.UTC(...t.split("-").map((x,i)=>i==1?x-1:+x));
const wort=(t,o)=>new Date(tag(t)).toLocaleDateString("de-DE",{timeZone:"UTC",...o});
const symbol=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M20 6h22v22M42 6L20 28M34 28v14H6V14h14"/></svg>`;
function termin(P){
  const t=P.termine.find(t=>tag(t)>=heute())||P.termine.at(-1),n=Math.round((tag(t)-heute())/TAG);
  const zaehler=n>1?`<b class="tage">Noch ${n} Tage</b>`:n==1?`<b class="tage">Morgen ist es so weit</b>`:n==0?`<b class="tage">Heute ist Prüfung</b>`:`<b class="tage">Schon vorbei</b><span>Der nächste Termin steht noch nicht hier.</span>`;
  return `<div class="termin"><div class="kalender" aria-hidden="true"><i>${wort(t,{month:"long"})}</i><b>${wort(t,{day:"numeric"})}</b><span>${wort(t,{year:"numeric"})}</span></div><p>${zaehler}<span>${wort(t,{weekday:"long",day:"numeric",month:"long",year:"numeric"}).replace(/ (\d{4})$/,"\u00A0$1")}</span><span>${P.zeit}</span></p></div>`;
}
function zeige(){
  const P=PRUEFUNGEN.find(p=>p.id==location.hash.slice(1).split("-")[0])||PRUEFUNGEN[0];
  $("#pruefwahl").innerHTML=PRUEFUNGEN.map(p=>`<a href="#${p.id}"${p==P?' aria-current="page"':""}>${p.titel.replace("onstech","ons\u00ADtech").replace("II / III","II\u00A0/\u00A0III")}</a>`).join("");
  haupt.innerHTML=`<section class="ablauf">${termin(P)}<div class="plan"><p>${P.wer}</p><h2>So läuft die Prüfung</h2>
  <div class="zeitband" role="img" aria-label="${P.dauer} Minuten: ${P.teile.map(t=>`${t[0]} ${t[1]} Minuten, ${t[2]}`).join("; ")}">${P.teile.map(([n,m,x])=>`<div style="flex:${m}"><b>${n}</b><span>${m} min</span><small>${x}</small></div>`).join("")}</div>
  <ul>${P.punkte.filter(x=>!Array.isArray(x)||tag(x[0])>=heute()).map(x=>`<li>${Array.isArray(x)?x[1]:x}</li>`).join("")}</ul></div></section>
  <h2 class="zwischen">Echte Prüfungen der letzten Jahre</h2><p>Die Links öffnen die Seiten des ISB, das die Prüfungen in Bayern erstellt. Stell dir eine Uhr und vergleiche erst danach mit den Lösungen.</p>
  <ul class="echte">${P.echte.map(([n,l])=>`<li><h3>${n}</h3><p>${l.map(([a,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}: ${a}">${a}${symbol}</a>`).join("")}</p></li>`).join("")}</ul>`;
}
addEventListener("hashchange",()=>{zeige();scrollTo(0,0)});zeige();
}

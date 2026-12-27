/* Werkzeuge zum Ausprobieren auf den Lernseiten. Ein Kapitel bekommt eines mit werkzeug: "morse" (oder "schalter", "training", "pixel"). */
const WERKZEUGE = (() => {
const MORSE={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..","Ä":".-.-","Ö":"---.","Ü":"..--","0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----."};
const zeige=c=>c.replace(/\./g,"·").replace(/-/g,"−");
const zufall=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
let ton=null;const stopp=()=>{if(ton){ton.close();ton=null}};addEventListener("hashchange",stopp);

return {
morse:{titel:"Morse-Übersetzer",bau(el){
  el.innerHTML=`<label for="mo">Schreib ein Wort oder deinen Vornamen:</label><input id="mo" type="text" maxlength="24" value="HALLO" autocomplete="off">
  <p class="gross" id="moaus" aria-live="polite"></p><div class="knoepfe"><button type="button" id="moan">Anhören</button><button type="button" id="moaus2" class="hell">Stopp</button></div>
  <details><summary>Morse-Tabelle zeigen</summary><ul class="tab">${Object.entries(MORSE).map(([b,c])=>`<li><b>${b}</b> ${zeige(c)}</li>`).join("")}</ul></details>`;
  const ein=el.querySelector("#mo"),aus=el.querySelector("#moaus"),wort=()=>[...ein.value.replace(/ß/g,"ss").toUpperCase()].map(b=>b==" "?"/":MORSE[b]||"").filter(Boolean);
  const neu=()=>{aus.textContent=wort().map(zeige).join("   ")||"…"};ein.addEventListener("input",neu);neu();
  el.querySelector("#moaus2").onclick=stopp;
  el.querySelector("#moan").onclick=()=>{stopp();ton=new AudioContext;const o=ton.createOscillator(),g=ton.createGain(),e=.09;let t=ton.currentTime+.05;o.frequency.value=620;g.gain.value=0;o.connect(g).connect(ton.destination);o.start();
    for(const z of wort()){if(z=="/"){t+=4*e;continue}for(const s of z){const d=s=="."?e:3*e;g.gain.setTargetAtTime(.25,t,.004);g.gain.setTargetAtTime(0,t+d,.004);t+=d+e}t+=2*e}o.stop(t+.1);const ich=ton;o.onended=()=>{if(ton==ich)stopp()}};
}},
schalter:{titel:"Zahlen einschalten",bau(el){
  let bits=Array(8).fill(0),ziel=zufall(5,60);
  el.innerHTML=`<p>Schalte die Lampen an und aus. Jede Lampe hat einen Stellenwert.</p><div class="lampen">${bits.map((_,i)=>`<button type="button" aria-pressed="false" aria-label="Stellenwert ${2**(7-i)}"><i></i><b>0</b><span>${2**(7-i)}</span></button>`).join("")}</div><p class="gross" id="scsum" aria-live="polite"></p><p id="scziel" aria-live="polite"></p><div class="knoepfe"><button type="button" id="scneu">Neue Aufgabe</button></div>`;
  const L=[...el.querySelectorAll(".lampen button")],neu=()=>{const s=bits.reduce((a,b,i)=>a+b*2**(7-i),0);L.forEach((l,i)=>{l.setAttribute("aria-pressed",!!bits[i]);l.querySelector("b").textContent=bits[i]});
    el.querySelector("#scsum").textContent=(bits.map((b,i)=>b?2**(7-i):0).filter(Boolean).join(" + ")||"0")+(bits.filter(Boolean).length>1?" = "+s:"");
    const z=el.querySelector("#scziel");z.innerHTML=s==ziel?`<b class="gut">Richtig! ${ziel} ist im Dualsystem ${ziel.toString(2)}.</b>`:`Deine Aufgabe: Stelle die Zahl <b>${ziel}</b> ein.`};
  L.forEach((l,i)=>l.onclick=()=>{bits[i]^=1;neu()});el.querySelector("#scneu").onclick=()=>{const alt=ziel;while(ziel==alt)ziel=zufall(5,200);bits.fill(0);neu()};neu();
}},
training:{titel:"Endlos-Training",bau(el){
  let z,dual,ok=0;
  el.innerHTML=`<p class="gross" id="trf" aria-live="polite"></p><form><input type="text" aria-labelledby="trf" inputmode="numeric" autocomplete="off" placeholder="Deine Antwort"><button>Prüfen</button></form><p id="tra" aria-live="polite"></p><div class="knoepfe"><button type="button" class="hell" id="trl">Lösung zeigen</button><button type="button" id="trn">Nächste Zahl</button></div><p id="trz"></p>`;
  const $=s=>el.querySelector(s),I=$("input");let fertig;
  const neu=()=>{z=zufall(3,63);dual=Math.random()<.5;fertig=false;$("#trf").textContent=dual?`${z.toString(2)}₂ = ? (dezimal)`:`${z}₁₀ = ? (dual)`;I.value="";$("#tra").textContent=""};
  const soll=()=>dual?String(z):z.toString(2);
  $("form").onsubmit=e=>{e.preventDefault();const w=I.value.replace(/\s/g,"").replace(/^0+(?=\d)/,"");if(!w)return;const g=w==soll();if(g&&!fertig){ok++;fertig=true;$("#trz").textContent=`Schon ${ok} richtig!`}$("#tra").innerHTML=g?'<b class="gut">Richtig!</b>':'<b class="falsch">Noch nicht richtig. Versuch es noch einmal.</b>'};
  $("#trl").onclick=()=>{fertig=true;const w=[...z.toString(2)].map((b,i,a)=>+b?2**(a.length-1-i):0).filter(Boolean).join(" + ");$("#tra").textContent=`${w} = ${z}, also ${z}₁₀ = ${z.toString(2)}₂`};
  $("#trn").onclick=()=>{neu();I.focus()};neu();
}},
pixel:{titel:"Pixelbild und sein Code",bau(el){
  const HERZ=["00000000","01100110","11111111","11111111","01111110","00111100","00011000","00000000"];let b=HERZ.map(z=>[...z].map(Number));
  el.innerHTML=`<p>Klicke auf die Kästchen und male ein eigenes Bild. Rechts siehst du, was der Computer speichert.</p><div class="pixel">${b.map((z,y)=>`<div>${z.map((_,x)=>`<button type="button" aria-label="Zeile ${y+1}, Spalte ${x+1}"></button>`).join("")}<code></code></div>`).join("")}</div><p>8 · 8 = 64 Pixel, also 64 Bit oder 8 Byte.</p><div class="knoepfe"><button type="button" id="pxl">Leeren</button><button type="button" class="hell" id="pxh">Herz</button></div>`;
  const Z=[...el.querySelectorAll(".pixel div")],neu=()=>Z.forEach((d,y)=>{d.querySelectorAll("button").forEach((k,x)=>k.setAttribute("aria-pressed",!!b[y][x]));d.querySelector("code").textContent=b[y].join("")});
  Z.forEach((d,y)=>d.querySelectorAll("button").forEach((k,x)=>k.onclick=()=>{b[y][x]^=1;neu()}));
  el.querySelector("#pxl").onclick=()=>{b=b.map(z=>z.map(()=>0));neu()};el.querySelector("#pxh").onclick=()=>{b=HERZ.map(z=>[...z].map(Number));neu()};neu();
}},
melodie:{titel:"Melodie",bau(el){
  const T=["C","D","E","F","G","A","H","C’"],Hz=[262,294,330,349,392,440,494,523],M=[4,2,4,2,5,4,2,0],code=M.map(t=>t.toString(2).padStart(3,"0"));
  el.innerHTML=`<p>Rostis Nachricht: <code class="funk">${code.join("")}</code></p><p>Teile sie in 3er-Blöcke und wähle zu jedem Block den Ton.</p><ul class="tab">${T.map((t,i)=>`<li><b>${t}</b> ${i.toString(2).padStart(3,"0")}</li>`).join("")}</ul>
  <div class="toene">${M.map((_,i)=>`<label>Ton ${i+1}<select><option value="">…</option>${T.map((t,j)=>`<option value="${j}">${t}</option>`).join("")}</select></label>`).join("")}</div><div class="knoepfe"><button type="button" id="mep">Prüfen</button><button type="button" class="hell" id="meh">Anhören</button></div><p id="mea" aria-live="polite"></p>`;
  const S=[...el.querySelectorAll("select")],aus=el.querySelector("#mea");
  el.querySelector("#mep").onclick=()=>{let ok=0;S.forEach((x,i)=>{const r=x.value!==""&&+x.value==M[i];x.classList.toggle("ja",r);x.classList.toggle("nein",x.value!==""&&!r);ok+=r});aus.innerHTML=ok==M.length?'<b class="gut">Richtig! Hör dir die Melodie an.</b>':`<b class="falsch">${ok} von ${M.length} Tönen stimmen.</b>`};
  el.querySelector("#meh").onclick=()=>{const W=S.filter(x=>x.value!=="").map(x=>+x.value);if(!W.length){aus.textContent="Wähle zuerst Töne aus.";return}stopp();ton=new AudioContext;const ich=ton;let t=ton.currentTime+.05,o;for(const n of W){o=ton.createOscillator();const g=ton.createGain();o.type="triangle";o.frequency.value=Hz[n];g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.42);o.connect(g).connect(ton.destination);o.start(t);o.stop(t+.45);t+=.45}o.onended=()=>{if(ton==ich)stopp()}};
}},
bildcode:{titel:"Bildnachricht",bau(el){
  const Z=["00011000","00111100","01111110","00111100","00111100","00111100","01111110","01000010"],b=Z.map(()=>Array(8).fill(0));
  el.innerHTML=`<div class="pixel">${Z.map((z,y)=>`<div>${[...z].map((_,x)=>`<button type="button" aria-label="Zeile ${y+1}, Spalte ${x+1}"></button>`).join("")}<code>${z}</code></div>`).join("")}</div><div class="knoepfe"><button type="button" id="bip">Prüfen</button></div><p id="bia" aria-live="polite"></p>`;
  el.querySelectorAll(".pixel div").forEach((d,y)=>d.querySelectorAll("button").forEach((k,x)=>{k.setAttribute("aria-pressed",false);k.onclick=()=>{b[y][x]^=1;k.setAttribute("aria-pressed",!!b[y][x])}}));
  el.querySelector("#bip").onclick=()=>{const f=b.map((z,y)=>z.join("")==Z[y]?0:y+1).filter(Boolean);el.querySelector("#bia").innerHTML=f.length?`<b class="falsch">Schau noch einmal in Zeile ${f.join(", ")}.</b>`:'<b class="gut">Richtig! Rosti schickt eine Rakete.</b>'};
}},
finger:{titel:"Fingerzählen",bau(el){
  const F=[["Daumen",1],["Zeigefinger",2],["Mittelfinger",4],["Ringfinger",8],["Kleiner Finger",16]],an=F.map(()=>0);let ziel=19;
  el.innerHTML=`<div class="hand">${F.map(([n,w])=>`<button type="button" aria-pressed="false" aria-label="${n}, Wert ${w}"><i></i><span>${w}</span></button>`).join("")}</div><p class="gross" id="fis" aria-live="polite"></p><p id="fiz" aria-live="polite"></p><div class="knoepfe"><button type="button" id="fin">Neue Aufgabe</button></div>`;
  const B=[...el.querySelectorAll(".hand button")],neu=()=>{const s=an.reduce((a,b,i)=>a+b*F[i][1],0);B.forEach((k,i)=>k.setAttribute("aria-pressed",!!an[i]));el.querySelector("#fis").textContent=`${[...an].reverse().join("")}₂ = ${s}`;el.querySelector("#fiz").innerHTML=s==ziel?`<b class="gut">Richtig! So zeigst du die ${ziel}.</b>`:`Deine Aufgabe: Zeige die Zahl <b>${ziel}</b>.`};
  B.forEach((k,i)=>k.onclick=()=>{an[i]^=1;neu()});el.querySelector("#fin").onclick=()=>{const a=ziel;while(ziel==a)ziel=zufall(3,31);an.fill(0);neu()};neu();
}},
};
})();

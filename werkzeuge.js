/* Werkzeuge zum Ausprobieren auf den Lernseiten. Ein Kapitel bekommt eines mit werkzeug: "morse" (oder "schalter", "training", "pixel", "geschichte" …). */
const WERKZEUGE = (() => {
const MORSE={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..","Ä":".-.-","Ö":"---.","Ü":"..--","0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----."};
const zeige=c=>c.replace(/\./g,"·").replace(/-/g,"−");
const zufall=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
let ton=null;const stopp=()=>{if(ton){ton.close();ton=null}};["hashchange","folie"].forEach(e=>addEventListener(e,stopp));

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
training:{titel:"Endlos-Training",bau(el,modus){
  let z,dual,ok=0;
  el.innerHTML=`<p class="gross" id="trf" aria-live="polite"></p><form><input type="text" aria-labelledby="trf" inputmode="numeric" autocomplete="off" placeholder="Deine Antwort"><button>Prüfen</button></form><p id="tra" aria-live="polite"></p><div class="knoepfe"><button type="button" class="hell" id="trl">Lösung zeigen</button><button type="button" id="trn">Nächste Zahl</button></div><p id="trz"></p>`;
  const $=s=>el.querySelector(s),I=$("input");let fertig;
  const neu=()=>{z=zufall(3,63);dual=modus=="dezimal"||modus!="dual"&&Math.random()<.5;fertig=false;$("#trf").textContent=dual?`${z.toString(2)}₂ = ? (dezimal)`:`${z}₁₀ = ? (dual)`;I.value="";$("#tra").textContent=""};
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
melodie:{titel:"Melodie",bau(el,d={}){
  const T=["C","D","E","F","G","A","H","C’"],Hz=[262,294,330,349,392,440,494,523],M=d.toene||[4,2,4,2,5,4,2,0],code=M.map(t=>t.toString(2).padStart(3,"0"));
  el.innerHTML=`<p>Rostis Nachricht: <code class="funk">${code.join("")}</code></p><p>Teile sie in 3er-Blöcke und wähle zu jedem Block den Ton.</p><ul class="tab">${T.map((t,i)=>`<li><b>${t}</b> ${i.toString(2).padStart(3,"0")}</li>`).join("")}</ul>
  <div class="toene">${M.map((_,i)=>`<label>Ton ${i+1}<select><option value="">…</option>${T.map((t,j)=>`<option value="${j}">${t}</option>`).join("")}</select></label>`).join("")}</div><div class="knoepfe"><button type="button" id="mep">Prüfen</button><button type="button" class="hell" id="meh">Anhören</button></div><p id="mea" aria-live="polite"></p>`;
  const S=[...el.querySelectorAll("select")],aus=el.querySelector("#mea");
  el.querySelector("#mep").onclick=()=>{let ok=0;S.forEach((x,i)=>{const r=x.value!==""&&+x.value==M[i];x.classList.toggle("ja",r);x.classList.toggle("nein",x.value!==""&&!r);ok+=r});aus.innerHTML=ok==M.length?'<b class="gut">Richtig! Hör dir die Melodie an.</b>':`<b class="falsch">${ok} von ${M.length} Tönen stimmen.</b>`};
  el.querySelector("#meh").onclick=()=>{const W=S.filter(x=>x.value!=="").map(x=>+x.value);if(!W.length){aus.textContent="Wähle zuerst Töne aus.";return}stopp();ton=new AudioContext;const ich=ton;let t=ton.currentTime+.05,o;for(const n of W){o=ton.createOscillator();const g=ton.createGain();o.type="triangle";o.frequency.value=Hz[n];g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.42);o.connect(g).connect(ton.destination);o.start(t);o.stop(t+.45);t+=.45}o.onended=()=>{if(ton==ich)stopp()}};
}},
bildcode:{titel:"Bildnachricht",bau(el,d={}){
  const Z=d.zeilen||["00011000","00111100","01111110","00111100","00111100","00111100","01111110","01000010"],b=Z.map(z=>Array(z.length).fill(0));
  el.innerHTML=`<div class="pixel">${Z.map((z,y)=>`<div>${[...z].map((_,x)=>`<button type="button" aria-label="Zeile ${y+1}, Spalte ${x+1}"></button>`).join("")}<code>${d.versteckt?"":z}</code></div>`).join("")}</div><div class="knoepfe"><button type="button" id="bip">Prüfen</button></div><p id="bia" aria-live="polite"></p>`;
  el.querySelectorAll(".pixel div").forEach((d,y)=>d.querySelectorAll("button").forEach((k,x)=>{k.setAttribute("aria-pressed",false);k.onclick=()=>{b[y][x]^=1;k.setAttribute("aria-pressed",!!b[y][x])}}));
  el.querySelector("#bip").onclick=()=>{const f=b.map((z,y)=>z.join("")==Z[y]?0:y+1).filter(Boolean);el.querySelector("#bia").innerHTML=f.length?`<b class="falsch">Schau noch einmal in Zeile ${f.join(", ")}.</b>`:`<b class="gut">${d.gut||"Richtig! Rosti schickt eine Rakete."}</b>`};
}},
finger:{titel:"Fingerzählen",bau(el){
  const F=[["Daumen",1],["Zeigefinger",2],["Mittelfinger",4],["Ringfinger",8],["Kleiner Finger",16]],an=F.map(()=>0);let ziel=19;
  el.innerHTML=`<div class="hand">${F.map(([n,w])=>`<button type="button" aria-pressed="false" aria-label="${n}, Wert ${w}"><i></i><span>${w}</span></button>`).join("")}</div><p class="gross" id="fis" aria-live="polite"></p><p id="fiz" aria-live="polite"></p><div class="knoepfe"><button type="button" id="fin">Neue Aufgabe</button></div>`;
  const B=[...el.querySelectorAll(".hand button")],neu=()=>{const s=an.reduce((a,b,i)=>a+b*F[i][1],0);B.forEach((k,i)=>k.setAttribute("aria-pressed",!!an[i]));el.querySelector("#fis").textContent=`${[...an].reverse().join("")}₂ = ${s}`;el.querySelector("#fiz").innerHTML=s==ziel?`<b class="gut">Richtig! So zeigst du die ${ziel}.</b>`:`Deine Aufgabe: Zeige die Zahl <b>${ziel}</b>.`};
  B.forEach((k,i)=>k.onclick=()=>{an[i]^=1;neu()});el.querySelector("#fin").onclick=()=>{const a=ziel;while(ziel==a)ziel=zufall(3,31);an.fill(0);neu()};neu();
}},
uhren:{titel:"Zwei Uhren",bau(el){
  const zf=[...Array(12)].map((_,i)=>`<line x1="0" y1="-88" x2="0" y2="${i%3?-80:-74}" stroke="#111" stroke-width="4" transform="rotate(${i*30})"/>`).join("");
  el.innerHTML=`<div class="uhren"><svg viewBox="-104 -104 208 208" role="img" aria-label="Zeigeruhr"><circle r="96" fill="#fff" stroke="#111" stroke-width="7"/>${zf}<line id="us" y2="-46" stroke="#111" stroke-width="9" stroke-linecap="round"/><line id="um" y2="-68" stroke="#111" stroke-width="7" stroke-linecap="round"/><line id="uk" y1="14" y2="-78" stroke="#c4281c" stroke-width="3"/><circle r="7" fill="#c4281c"/></svg><div class="digital" id="ud" aria-live="off"></div></div><div class="knoepfe"><button type="button" id="uh">Anhalten</button></div>`;
  let lauf=true;const $=s=>el.querySelector(s),dreh=(e,g)=>e.setAttribute("transform",`rotate(${g})`);
  const tick=()=>{if(!el.isConnected)return;if(lauf){const d=new Date,s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;dreh($("#uk"),s*6);dreh($("#um"),m*6);dreh($("#us"),h*30);$("#ud").textContent=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}requestAnimationFrame(tick)};tick();
  $("#uh").onclick=e=>{lauf=!lauf;e.target.textContent=lauf?"Anhalten":"Weiterlaufen"};
}},
abtasten:{titel:"Eine Welle digitalisieren",bau(el){
  el.innerHTML=`<svg class="welle" viewBox="0 0 640 260" role="img" aria-label="Analoge Welle und digitale Stufen"></svg><div class="regler"><label>Messungen: <b id="abn"></b><input type="range" id="abm" min="4" max="64" value="8"></label><label>Stufen: <b id="abt"></b><input type="range" id="abs" min="2" max="16" value="4"></label></div><p id="abi" aria-live="polite"></p>`;
  const $=s=>el.querySelector(s),f=x=>.5+.3*Math.sin(x*7)+.16*Math.sin(x*17+1),neu=()=>{const n=+$("#abm").value,k=+$("#abs").value,b=640/n;let g="";for(let j=0;j<k;j++){const y=240-j*220/(k-1);g+=`<path d="M0 ${y}H640" stroke="#cfd8de"/>`}
    let r="",e=0;for(let i=0;i<n;i++){const v=Math.round(f((i+.5)/n)*(k-1))/(k-1),y=240-v*220;e+=Math.abs(v-f((i+.5)/n));r+=`<rect x="${i*b}" y="${y}" width="${b}" height="${240-y}" fill="#8ed6f8" stroke="#1766b0"/>`}
    let p="M";for(let x=0;x<=160;x++)p+=(x?"L":"")+x*4+" "+(240-f(x/160)*220).toFixed(1);
    $(".welle").innerHTML=g+r+`<path d="${p}" fill="none" stroke="#c4281c" stroke-width="4"/>`;$("#abn").textContent=n;$("#abt").textContent=k;const bit=Math.ceil(Math.log2(k));$("#abi").textContent=`Gespeichert werden ${n} Zahlen mit je ${bit} Bit, zusammen ${n*bit} Bit. Rot ist die echte Welle, blau das, was der Computer kennt.`};
  el.querySelectorAll("input").forEach(i=>i.oninput=neu);neu();
}},
taste:{titel:"Morsetaste",bau(el){
  const R=Object.fromEntries(Object.entries(MORSE).map(([a,b])=>[b,a]));let z="",text="",ab=0,t1,o,g;
  el.innerHTML=`<p>Halte die Taste kurz für einen Punkt und lang für einen Strich. Nach einer kurzen Pause erscheint der Buchstabe.</p><button type="button" class="morse">Morsetaste</button><p class="gross" id="tz">…</p><p class="gross" id="tt" aria-live="polite"></p><div class="knoepfe"><button type="button" class="hell" id="tp">Leerzeichen</button><button type="button" class="hell" id="tl">Löschen</button></div>`;
  const $=s=>el.querySelector(s),k=$(".morse"),neu=()=>{$("#tz").textContent=zeige(z)||"…";$("#tt").textContent=text||" "};
  const an=e=>{if(e.repeat||ab)return;e.preventDefault();clearTimeout(t1);ab=performance.now();k.classList.add("an");if(!ton)ton=new AudioContext;if(o)o.stop();o=ton.createOscillator();g=ton.createGain();o.frequency.value=620;g.gain.value=.2;o.connect(g).connect(ton.destination);o.start()};
  const aus=()=>{if(!ab)return;z+=performance.now()-ab<220?".":"-";ab=0;k.classList.remove("an");if(o){o.stop();o=null}neu();t1=setTimeout(()=>{text+=R[z]||"?";z="";neu()},900)};
  k.addEventListener("pointerdown",an);k.addEventListener("pointerup",aus);k.addEventListener("pointerleave",aus);k.addEventListener("keydown",e=>{if(e.key==" "||e.key=="Enter")an(e)});k.addEventListener("keyup",e=>{if(e.key==" "||e.key=="Enter")aus()});k.addEventListener("contextmenu",e=>e.preventDefault());
  $("#tp").onclick=()=>{text+=" ";neu()};$("#tl").onclick=()=>{z=text="";neu()};neu();
}},
caesar:{titel:"Geheimschrift mit Verschiebung",bau(el){
  el.innerHTML=`<label for="cat">Dein Text:</label><input type="text" id="cat" maxlength="60" value="TREFFPUNKT PAUSENHOF" autocomplete="off"><div class="regler"><label>Verschiebung: <b id="can"></b><input type="range" id="cav" min="0" max="25" value="3"></label></div><p class="gross" id="caa" aria-live="polite"></p><p id="cab"></p>`;
  const $=s=>el.querySelector(s),neu=()=>{const v=+$("#cav").value;$("#can").textContent=v;const u=$("#cat").value.toUpperCase().replace(/Ä/g,"AE").replace(/Ö/g,"OE").replace(/Ü/g,"UE").replace(/ß/g,"SS");$("#caa").textContent=u.replace(/[A-Z]/g,b=>String.fromCharCode((b.charCodeAt(0)-65+v)%26+65))||"…";$("#cab").textContent=`Aus A wird ${String.fromCharCode(65+v)}. Zum Entschlüsseln verschiebst du um ${(26-v)%26} weiter.`};
  $("#cat").oninput=$("#cav").oninput=neu;neu();
}},
teilen:{titel:"Schritt für Schritt teilen",bau(el){
  let z,rest,zeilen;
  el.innerHTML=`<form><input type="text" inputmode="numeric" value="37" aria-label="Dezimalzahl von 1 bis 255" autocomplete="off"><button>Diese Zahl nehmen</button></form><div class="tabelle"><table><thead><tr><th>Rechnung</th><th>Ergebnis</th><th>Rest</th></tr></thead><tbody></tbody></table></div><p class="gross" id="tea" aria-live="polite"></p><div class="knoepfe"><button type="button" id="ten">Nächster Schritt</button></div>`;
  const $=s=>el.querySelector(s),start=()=>{const n=Math.floor(+$("input").value);if(!(n>=1&&n<=255)){$("#tea").textContent="Nimm eine Zahl von 1 bis 255.";return}z=rest=n;zeilen=[];neu()};
  const neu=()=>{$("tbody").innerHTML=zeilen.map(([a,b,c])=>`<tr><td>${a} : 2</td><td>${b}</td><td><b>${c}</b></td></tr>`).join("");$("#ten").disabled=!rest;$("#tea").textContent=rest?(zeilen.length?"Rechne mit "+rest+" weiter.":"Überlege zuerst selbst, dann klicke."):`Von unten nach oben gelesen: ${z}₁₀ = ${z.toString(2)}₂`};
  $("form").onsubmit=e=>{e.preventDefault();start()};$("#ten").onclick=()=>{zeilen.push([rest,Math.floor(rest/2),rest%2]);rest=Math.floor(rest/2);neu()};start();
}},
zaehler:{titel:"Zählwerk",bau(el){
  let n=0,t=null;el.innerHTML=`<div class="werk"></div><p class="gross" id="zad" aria-live="polite"></p><p id="zai"></p><div class="knoepfe"><button type="button" id="zap">Eins weiter</button><button type="button" class="hell" id="zaa">Automatisch</button><button type="button" class="hell" id="zar">Auf null</button></div>`;
  const $=s=>el.querySelector(s),neu=alt=>{const a=alt==null?null:alt.toString(2).padStart(6,"0"),b=n.toString(2).padStart(6,"0");$(".werk").innerHTML=[...b].map((x,i)=>`<b class="${a&&a[i]!=x?"neu":""}">${x}</b>`).join("");$("#zad").textContent="Dezimal: "+n;$("#zai").textContent=a?`${[...b].filter((x,i)=>a[i]!=x).length} Stelle(n) haben sich geändert.`:"Klicke auf „Eins weiter“ und achte darauf, welche Stellen umspringen."};
  const plus=()=>{if(!el.isConnected)return clearInterval(t);const a=n;n=(n+1)%64;neu(a)},halt=()=>{clearInterval(t);t=null;$("#zaa").textContent="Automatisch"};
  $("#zap").onclick=()=>{halt();plus()};$("#zaa").onclick=()=>{if(t)return halt();t=setInterval(plus,900);$("#zaa").textContent="Anhalten"};$("#zar").onclick=()=>{halt();n=0;neu()};neu();
}},
einheiten:{titel:"Speicher-Umrechner",bau(el){
  const E=[["Byte",1],["KB",1e3],["MB",1e6],["GB",1e9],["TB",1e12]];
  el.innerHTML=`<form><input type="text" inputmode="decimal" value="64" aria-label="Zahl" autocomplete="off"><select aria-label="Einheit">${E.map(([n],i)=>`<option value="${i}"${i==3?" selected":""}>${n}</option>`).join("")}</select></form><div class="tabelle"><table><tbody></tbody></table></div>`;
  const $=s=>el.querySelector(s),fmt=x=>x.toLocaleString("de-DE",{maximumFractionDigits:9}),neu=()=>{const z=parseFloat($("input").value.replace(/\./g,"").replace(",","."));$("tbody").innerHTML=isNaN(z)?"":[["Bit",z*E[$("select").value][1]*8],...E.map(([n,f])=>[n,z*E[$("select").value][1]/f])].map(([n,v])=>`<tr><th scope="row">${n}</th><td>${fmt(v)}</td></tr>`).join("")};
  $("form").onsubmit=e=>e.preventDefault();$("input").oninput=$("select").onchange=neu;neu();
}},
passwort:{titel:"Wie stark ist ein Passwort?",bau(el){
  el.innerHTML=`<p><b>Gib hier nie dein echtes Passwort ein.</b> Denk dir Beispiele aus.</p><label for="pwi">Ausgedachtes Beispiel:</label><input type="text" id="pwi" maxlength="60" value="Pizza12" autocomplete="off"><div class="balken"><i></i></div><p id="pwa" aria-live="polite"></p>`;
  const I=el.querySelector("#pwi"),neu=()=>{const w=I.value;let a=0;if(/[a-zäöüß]/.test(w))a+=26;if(/[A-ZÄÖÜ]/.test(w))a+=26;if(/\d/.test(w))a+=10;if(/[^a-zA-Z0-9äöüÄÖÜß]/.test(w))a+=33;const e=w.length*Math.log10(a||1),s=e-10,T=[["sofort geknackt",0],["Sekunden",60],["Minuten",3600],["Stunden",86400],["Tage",2.6e6],["Monate",3.2e7],["Jahre",3.2e9],["Jahrhunderte",Infinity]],d=T.find(t=>10**s<(t[1]||.5));
    el.querySelector(".balken i").style.cssText=`width:${Math.min(100,e*4)}%;background:${e<11?"#c4281c":e<17?"#ff9a2e":"#2c7a16"}`;el.querySelector("#pwa").innerHTML=w?`${w.length} Zeichen aus ${a} möglichen. Reines Durchprobieren dauert mit 10 Milliarden Versuchen pro Sekunde: <b>${d[0]}</b>. Bekannte Wörter und Namen werden aber zuerst probiert und sind viel schneller geknackt.`:"…"};
  I.oninput=neu;neu();
}},
// ---------- Modul 1.9: Digitale Medien. Alles läuft nur im Browser, nichts wird gespeichert oder verschickt. ----------
tagebuch:{titel:"Meine Medienzeit",bau(el){
  const Z=["Schreiben und telefonieren","Social Media, kurze Videos","Spiele","Filme, Serien, Musik","Schule und Lernen"],B=[35,70,40,45,30];
  el.innerHTML=`<div class="zeiten">${Z.map((z,i)=>`<label for="ze${i}">${z}</label><input id="ze${i}" type="number" min="0" max="1440" step="5" inputmode="numeric" placeholder="Minuten"><span class="balken"><i></i></span>`).join("")}</div><p class="gross" aria-live="polite"></p><p class="mehr"></p><div class="knoepfe"><button type="button" class="hell" data-b>Beispiel einsetzen</button><button type="button" class="hell" data-l>Leeren</button></div>`;
  const I=[...el.querySelectorAll("input")],neu=()=>{const W=I.map(i=>Math.max(0,parseInt(i.value)||0)),s=W.reduce((a,b)=>a+b,0),m=Math.max(60,...W);
    el.querySelectorAll(".balken i").forEach((b,i)=>b.style.cssText=`width:${W[i]/m*100}%;background:${["#4fc0f5","#e0527a","#8a5bd0","#ff9a2e","#2c9a4a"][i]}`);
    el.querySelector(".gross").textContent=s>1440?"Ein Tag hat nur 1440 Minuten.":`Zusammen: ${s>=60?Math.floor(s/60)+" h ":""}${s%60} min am Tag`;
    el.querySelector(".mehr").textContent=s&&s<=1440?`Wäre jeder Tag so, kämen in einem Jahr etwa ${Math.round(s*365/1440)} volle Tage zusammen, mit je 24 Stunden.`:"Trag für jede Zeile die Minuten eines Tages ein."};
  I.forEach(i=>i.oninput=neu);el.querySelector("[data-b]").onclick=()=>{I.forEach((x,i)=>x.value=B[i]);neu()};el.querySelector("[data-l]").onclick=()=>{I.forEach(x=>x.value="");neu()};neu();
}},
feed:{titel:"Die App lernt dich kennen",bau(el){
  const T={Sport:["⚽",["Traumtor aus 40 Metern","Der verrückteste Skate-Trick","So hältst du jeden Elfmeter","Weltrekord im Seilspringen"],"Turnschuhe, nur heute 20 % billiger"],Tiere:["🐶",["Hund klaut Pausenbrot","Katze gegen Staubsauger","Otter hält Händchen","Papagei lacht wie Oma"],"Hundekörbchen in 12 Farben"],Spiele:["🎮",["Geheimer Gang entdeckt","Level 50 ohne Leben zu verlieren","Die fünf besten Baupläne","Endgegner in 30 Sekunden"],"Leuchtende Gaming-Tastatur"],Musik:["🎧",["Lied des Tages zum Mitsingen","Schlagzeug auf Mülltonnen","So klingt ein Alphorn-Rap","Gitarre lernen in 3 Minuten"],"Kabellose Kopfhörer im Angebot"],Kochen:["🍝",["Nudeln aus dem Wasserkocher","Riesenpizza für 20 Leute","Brot backen ohne Ofen","Die schärfste Soße der Welt"],"Pfannen-Set für Anfänger"],Wissen:["🔭",["Warum ist der Himmel blau?","So schläft eine Giraffe","Ein Tag auf dem Mars","Was ist im Erdkern?"],"Teleskop für Einsteiger"]};
  let G,n,alt,jetzt,seh;
  el.innerHTML=`<div class="zweispaltig"><div><div class="handy" aria-live="polite"></div><div class="knoepfe"><button type="button" data-a>Anschauen</button><button type="button" class="hell" data-w>Weiterwischen</button></div></div><div><p><b>Das vermutet die App über dich:</b></p><div class="denkt"></div><p class="mehr" aria-live="polite"></p><button type="button" class="hell" data-n>Von vorn</button></div></div>`;
  const $=s=>el.querySelector(s),spitze=()=>Object.keys(G).sort((a,b)=>G[b]-G[a])[0],zieh=()=>{const s=Object.values(G).reduce((a,b)=>a+b,0);let z=Math.random()*s;for(const k in G)if((z-=G[k])<=0)return k;return spitze()};
  const zeig=()=>{const w=n&&n%6==0&&!jetzt?.ad,k=w?spitze():zieh();let t;if(w)t=T[k][2];else{do t=T[k][1][Math.floor(Math.random()*4)];while(t==alt)}alt=t;jetzt={k,ad:w};
      $(".handy").innerHTML=`<small>${w?"Anzeige":"Video "+(n+1)}</small><span>${T[k][0]}</span><b>${t}</b>`;
      const m=Math.max(...Object.values(G)),s=Object.values(G).reduce((a,b)=>a+b,0);$(".denkt").innerHTML=Object.keys(G).map(k=>`<div><span>${k}</span><span class="balken"><i style="width:${G[k]/m*100}%;background:${G[k]==m&&n?"#e0527a":"#8aa4b0"}"></i></span></div>`).join("");
      $(".mehr").innerHTML=n<10?`Sieh dir an, was dir gefällt, und wisch den Rest weg. Noch ${10-n} Videos bis zur Auswertung.`:`Die Chance, dass als Nächstes „${spitze()}“ kommt, liegt jetzt bei <b>${Math.round(G[spitze()]/s*100)} %</b>. Am Anfang waren es 17 %.`};
  const tu=f=>{if(!jetzt.ad){G[jetzt.k]=Math.min(30,Math.max(.12,G[jetzt.k]*f));n++}else jetzt={ad:1};zeig()},neu=()=>{G=Object.fromEntries(Object.keys(T).map(k=>[k,1]));n=0;jetzt=null;zeig()};
  $("[data-a]").onclick=()=>tu(1.8);$("[data-w]").onclick=()=>tu(.55);$("[data-n]").onclick=neu;neu();
}},
cookies:{titel:"Das Notizbuch der Werbefirma",bau(el){
  const S=[["Schuhladen","👟","Schuhe","Sneaker"],["Kochblog","🍝","Kochen","Nudelmaschine"],["Spieleseite","🎮","Spiele","Spielkonsole"],["Fahrradshop","🚲","Radfahren","Fahrradhelm"],["Tierheim","🐶","Hunde","Hundefutter"],["Klettergarten","🧗","Klettern","Kletterschuhe"]];
  let id,B,letzte;const nr=()=>zufall(1000,9999);
  el.innerHTML=`<label class="haken"><input type="checkbox" checked> Tracking-Cookies erlauben</label><p>Auf allen sechs Seiten steckt dieselbe Werbefirma. Besuche ein paar davon:</p><div class="knoepfe seiten">${S.map((s,i)=>`<button type="button" class="hell" data-i="${i}">${s[1]} ${s[0]}</button>`).join("")}</div><div class="zweispaltig"><div class="fenster" aria-live="polite"></div><div class="notizbuch"><b>Notizbuch der Werbefirma</b><ul></ul></div></div><div class="knoepfe"><button type="button" class="hell" data-l>Cookies löschen</button><button type="button" class="hell" data-n>Von vorn</button></div>`;
  const $=s=>el.querySelector(s),an=()=>$("input").checked,liste=()=>$(".notizbuch ul").innerHTML=B.length?B.slice(-5).map(b=>`<li><b>Besucher ${b.id}</b> ${b.s.map(i=>S[i][1]).join(" ")}<br>${b.s.length>1?"mag: "+b.s.map(i=>S[i][2]).join(", "):"nur ein einzelner Besuch"}</li>`).join(""):"<li>Noch leer.</li>";
  const neu=()=>{id=nr();B=[];letzte=null;$(".fenster").innerHTML="Klicke auf eine Seite.";liste()};
  el.querySelectorAll("[data-i]").forEach(k=>k.onclick=()=>{const i=+k.dataset.i;let ad="Waschmittel";
    if(an()){let b=B.find(b=>b.id==id);const v=b?.s.filter(x=>x!=i);if(v?.length)ad=S[v[v.length-1]][3]+" (weil du vorher auf „"+S[v[v.length-1]][0]+"“ warst)";if(!b)B.push(b={id,s:[]});if(!b.s.includes(i))b.s.push(i)}else B.push({id:nr(),s:[i]});
    $(".fenster").innerHTML=`<b>${S[i][1]} ${S[i][0]}</b><p>Werbung auf dieser Seite: ${ad}</p>`;liste()});
  $("[data-l]").onclick=()=>{id=nr();$(".fenster").innerHTML="Deine Cookies sind weg. Beim nächsten Besuch bekommst du eine neue Nummer. Die alten Notizen bleiben bei der Firma."};$("[data-n]").onclick=neu;neu();
}},
browser:{titel:"Was dein Browser verrät",bau(el){
  const u=navigator.userAgent,t=navigator.maxTouchPoints||0,os=/Windows/.test(u)?"Windows":/Android/.test(u)?"Android":/iPhone/.test(u)?"iPhone":/iPad/.test(u)||/Mac/.test(u)&&t>1?"iPad":/Mac/.test(u)?"Mac":/CrOS/.test(u)?"Chromebook":/Linux/.test(u)?"Linux":"unbekannt",br=/Edg/.test(u)?"Edge":/Firefox|FxiOS/.test(u)?"Firefox":/Chrome|CriOS/.test(u)?"Chrome":/Safari/.test(u)?"Safari":"unbekannt",d=new Date;
  const D=[["Gerät und System",os,"welches Gerät du nutzt"],["Browser",br,"welches Programm du nutzt"],["Bildschirm",`${screen.width} × ${screen.height} Punkte`,"ob Handy, Tablet oder Computer"],["Sprachen",(navigator.languages||[navigator.language]).slice(0,3).join(", "),"welche Sprachen du sprichst"],["Zeitzone",Intl.DateTimeFormat().resolvedOptions().timeZone||"unbekannt","in welcher Gegend du bist"],["Touchscreen",t?"ja":"nein","wie du dein Gerät bedienst"],["Prozessorkerne",navigator.hardwareConcurrency||"unbekannt","wie stark dein Gerät ist"],["Design",matchMedia("(prefers-color-scheme:dark)").matches?"dunkel":"hell","welche Einstellung du magst"]];
  let h=7;for(const c of D.map(x=>x[1]).join("|"))h=(h*31+c.charCodeAt(0))>>>0;
  el.innerHTML=`<div class="tabelle verrat"><table><thead><tr><th scope="col">Angabe</th><th scope="col">bei dir gerade</th><th scope="col">verrät</th></tr></thead><tbody>${D.map(x=>`<tr><th scope="row">${x[0]}</th><td><b>${x[1]}</b></td><td>${x[2]}</td></tr>`).join("")}</tbody></table></div><p>Aus allen Angaben zusammen entsteht dein <b>Fingerabdruck</b>: <code class="funk">${h.toString(16).toUpperCase().padStart(8,"0")}</code></p><p class="quelle">Das zeigt dir nur dein eigener Browser an. Diese Seite schickt nichts davon weiter.</p>`;
}},
selbsttest:{titel:"Selbstcheck",bau(el,d){
  let n,s;const frage=()=>{const f=d.fragen[n];el.innerHTML=`<p class="stand">Frage ${n+1} von ${d.fragen.length}</p><p class="gross" aria-live="polite">${f[0]}</p><div class="wege">${f[1].map((a,i)=>`<button type="button" data-p="${i}">${a}</button>`).join("")}</div><p class="quelle">Nur du siehst deine Antworten. Sie werden nicht gespeichert.</p>`;
      el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{s+=+b.dataset.p;n++;n<d.fragen.length?frage():ende()})},
  ende=()=>{const e=d.stufen.find(x=>s<=x[0]);el.innerHTML=`<p class="gross">${e[1]}</p><p>${e[2]}</p><p class="quelle">${d.hinweis}</p><div class="knoepfe"><button type="button" class="hell">Noch einmal</button></div>`;el.querySelector("button").onclick=los},los=()=>{n=s=0;frage()};los();
}},
geschichte:{titel:"Entscheide selbst",bau(el,d){
  const E=Object.keys(d).filter(k=>d[k].ende),da=new Set;
  const zeig=k=>{const s=d[k];if(s.ende)da.add(k);el.innerHTML=`<div class="szene" aria-live="polite">${s.t}</div>${s.ende?`<p class="ausgang ${s.ende}">${{gut:"Gut gelöst!",mittel:"Das geht noch besser.",schlecht:"So wird es schlimmer."}[s.ende]}</p><p>${s.w}</p><div class="knoepfe"><button type="button" data-z="start">Noch einmal entscheiden</button><span>Enden entdeckt: ${da.size} von ${E.length}</span></div>`:`<div class="wege">${s.w.map(([t,z])=>`<button type="button" data-z="${z}">${t}</button>`).join("")}</div>`}`;
    el.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{zeig(b.dataset.z);dispatchEvent(new Event("resize"))})};zeig("start");
}},
wortmaschine:{titel:"Die Wortmaschine",bau(el,d){
  const N={},satz=d.texte.map(t=>[...t.replace(/([.?!])$/," $1").split(" ")]);
  for(const s of satz)for(let i=0;i<s.length;i++)for(const k of [s.slice(Math.max(0,i-2),i).join(" "),"~"+(s[i-1]||"")]){N[k]??={};N[k][s[i]]=(N[k][s[i]]||0)+1}
  let W=[];const naechste=()=>Object.entries(N[W.slice(-2).join(" ")]||N["~"+(W[W.length-1]||"")]||{".":1}).sort((a,b)=>b[1]-a[1]),fertig=()=>/^[.?!]$/.test(W[W.length-1]||"")||W.length>25;
  el.innerHTML=`<p class="gross satz" aria-live="polite"></p><p class="frag"></p><div class="wege quer"></div><div class="knoepfe"><button type="button" data-a>Maschine schreiben lassen</button><button type="button" class="hell" data-n>Neuer Satz</button></div><details><summary>Daraus hat die Maschine gelernt</summary><p class="lern">${d.texte.join(" ")}</p></details>`;
  const $=s=>el.querySelector(s),zeig=()=>{$(".satz").textContent=(W.join(" ")||"…").replace(/ ([.?!])$/,"$1");const K=naechste(),s=K.reduce((a,b)=>a+b[1],0);
    $(".frag").textContent=fertig()?"Der Satz ist fertig. Stimmt er auch?":W.length?"Welches Wort kommt als Nächstes? So oft stand es in den Lerntexten an dieser Stelle:":"Womit soll der Satz beginnen?";
    $(".wege").innerHTML=fertig()?"":K.slice(0,5).map(([w,z])=>`<button type="button">${w=="."?"Punkt, Satz zu Ende":w} <small>${Math.round(z/s*100)} %</small></button>`).join("");$(".wege").querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{W.push(K[i][0]);zeig()});$("[data-a]").disabled=fertig()};
  $("[data-a]").onclick=()=>{while(!fertig()){const K=naechste();let z=Math.random()*K.reduce((a,b)=>a+b[1],0);W.push(K.find(k=>(z-=k[1])<=0)[0])}zeig()};$("[data-n]").onclick=()=>{W=[];zeig()};zeig();
}},
post:{titel:"Post-Werkstatt",bau(el){
  const M=["Lama im Klassenzimmer","Ufo über der Schule","Blaue Nudeln in der Mensa","Aufzug zum Strand"];let bild=null;
  el.innerHTML=`<div class="werkstatt"><canvas width="900" height="1180" role="img" aria-label="Vorschau deines Posts"></canvas><div>
  <label>Erfundener Kanalname<input type="text" maxlength="22" data-f="kanal" value="Pausenfunk 24"></label><label>Euer Text<textarea rows="3" maxlength="140" data-f="text">Unglaublich! Seit heute wohnt ein Lama in der 8. Klasse. 9 von 10 Experten sagen: Es kann besser rechnen als wir!</textarea></label>
  <label>Zwei erfundene Kommentare<input type="text" maxlength="42" data-f="k1" value="Wusste ich schon immer!"></label><input type="text" maxlength="42" data-f="k2" value="SOFORT TEILEN!!!" aria-label="Zweiter Kommentar">
  <label>Bild<select data-f="motiv">${M.map((m,i)=>`<option value="${i+1}">${m}</option>`).join("")}</select></label><label>oder ein eigenes Bild<input type="file" accept="image/*"></label>
  <div class="knoepfe"><button type="button" data-s>Bild speichern</button></div><p class="quelle" role="status">Dein Bild bleibt auf deinem Gerät. Der Stempel gehört fest dazu.</p></div></div>`;
  const $=s=>el.querySelector(s),c=$("canvas"),x=c.getContext("2d"),w=n=>$(`[data-f=${n}]`).value,F=(g,f)=>{x.font=`${g} ${f}px Poppins, sans-serif`};
  const um=(t,b,z)=>{const Z=[];let a="";for(const o of t.split(/\s+/)){const v=a?a+" "+o:o;if(x.measureText(v).width>b&&a){Z.push(a);a=o}else a=v}Z.push(a);return Z.slice(0,z)};
  const male=()=>{x.fillStyle="#fff";x.fillRect(0,0,900,1180);x.fillStyle="#8a5bd0";x.beginPath();x.arc(70,62,40,0,7);x.fill();x.fillStyle="#fff";x.textAlign="center";F(700,44);x.fillText((w("kanal").trim()[0]||"?").toUpperCase(),70,78);x.textAlign="left";x.fillStyle="#111";F(700,36);x.fillText(w("kanal"),130,60);x.fillStyle="#5d6b75";F(500,26);x.fillText("vor 5 Minuten",130,96);
    x.fillStyle="#d8e6ee";x.fillRect(0,125,900,560);if(bild){const f=Math.max(900/bild.width,560/bild.height),b=900/f,h=560/f;x.drawImage(bild,(bild.width-b)/2,(bild.height-h)/2,b,h,0,125,900,560)}
    x.save();x.translate(610,585);x.rotate(-.16);x.strokeStyle=x.fillStyle="#c4281c";x.lineWidth=10;F(700,76);const s=x.measureText("ERFUNDEN").width;x.globalAlpha=.85;x.fillStyle="#fff";x.fillRect(-s/2-26,-70,s+52,104);x.globalAlpha=1;x.fillStyle="#c4281c";x.strokeRect(-s/2-26,-70,s+52,104);x.textAlign="center";x.fillText("ERFUNDEN",0,10);x.restore();
    x.fillStyle="#111";F(500,34);um(w("text"),830,5).forEach((z,i)=>x.fillText(z,36,738+i*45));x.fillStyle="#5d6b75";x.fillRect(36,965,828,2);x.fillStyle="#111";["k1","k2"].forEach((k,i)=>{F(700,29);const n=["pausenbrot_7","nudelfan"][i];x.fillText(n,36,1010+i*46);const b=x.measureText(n+" ").width;F(500,29);x.fillText(w(k),36+b+6,1010+i*46,830-b)});
    x.fillStyle="#c4281c";x.fillRect(0,1105,900,75);x.fillStyle="#fff";F(700,30);x.textAlign="center";x.fillText("Erfundene Meldung aus dem Unterricht. Nicht teilen!",450,1153);x.textAlign="left"};
  const motiv=()=>{const b=new Image;b.onload=()=>{bild=b;male()};b.src=`bilder/informatik/i19-motiv-${w("motiv")}.svg`};
  el.querySelectorAll("[data-f]").forEach(f=>f.addEventListener(f.tagName=="SELECT"?"change":"input",()=>f.dataset.f=="motiv"?motiv():male()));
  $("[type=file]").onchange=e=>{const f=e.target.files[0];if(!f)return;const b=new Image;b.onload=()=>{bild=b;male()};b.onerror=()=>$(".quelle").textContent="Dieses Bild lässt sich nicht öffnen. Versuch es mit einer JPG- oder PNG-Datei.";b.src=URL.createObjectURL(f)};
  $("[data-s]").onclick=()=>{male();c.toBlob(b=>{const a=document.createElement("a"),d=new Date;a.href=URL.createObjectURL(b);a.download=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}_FakeNews_EureNamen.png`;a.click();$(".quelle").textContent="Gespeichert. Das Bild liegt bei deinen Downloads."})};
  motiv();document.fonts?.ready.then(male);
}},
};
})();

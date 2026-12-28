/* Vergleicht Antworten aus Eingabefeldern mit der Lösung. Genutzt von training.js, spiele.js und den Abschlussprüfungen.
   ANTWORT.passt(Eingabe, Lösung) liefert {ok: richtig?, m: Hinweis, wenn fast alles stimmt}. Eine Lösung ist
   eine Zahl (12.5), ein Bruch "3/4" (gleichwertige Brüche und Dezimalzahlen gelten auch, "!3/4" verlangt den gekürzten Bruch),
   ein Term "term:5x+4" (fertig zusammengefasst, Reihenfolge egal), eine Funktionsgleichung "y=0,5x²-2x-5" (mit oder ohne y=, jede Form),
   mehrere Zahlen "2;-3" (Reihenfolge egal), eine gerundete Zahl "≈5,39" (kleine Abweichungen durch Zwischenrunden gelten auch), mehrere gerundete Zahlen "≈53,13;126,87",
   ein Punkt oder Vektor "(3|-1)" (Reihenfolge wichtig, auch "(≈1,27|≈6,2)") oder eine Liste davon (eine genügt). Logarithmen schreibt man log2(x+3), für die Basis 1,5 log1,5(x). */
const ANTWORT=(()=>{
const HOCH="⁰¹²³⁴⁵⁶⁷⁸⁹",glatt=s=>String(s).trim().toLowerCase().replace(/[−–—]/g,"-").replace(/[\u00a0\u202f\u2009]/g," ").replace(/[·×∙]/g,"*").replace(/÷/g,":");
// Zahl, Bruch oder gemischte Zahl. Einheiten dahinter werden überlesen. Punkt und Leerzeichen als Tausendertrennung sind erlaubt: Dann gibt es zwei Lesarten.
function zahlen(s){
  s=glatt(s).replace(/^(x|y|v|a|u|p|m|l|α|β|γ|φ)\s*=\s*/,"").replace(/\s*(%|°|€|cent|ct|[a-zäöü]+[²³]?|[a-zäöü]+\d?)\.?$/,"").trim();let m;
  if(m=/^(-?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s))return +m[4]?[{v:(m[1]?-1:1)*(+m[2]+m[3]/m[4]),z:+m[3],n:+m[4]}]:[];
  if(m=/^(-?)\s*(\d+(?:[.,]\d+)?)\s*[\/:]\s*(-?)(\d+(?:[.,]\d+)?)$/.exec(s)){const z=+m[2].replace(",","."),n=+m[4].replace(",",".");return n?[{v:(m[1]?-1:1)*(m[3]?-1:1)*z/n,z,n}]:[]}
  const R=[],t=s.replace(/^-\s+/,"-").replace(/^\+/,"");
  if(/^-?\d{1,3}([. ]\d{3})+(,\d+)?$/.test(t))R.push({v:+t.replace(/[. ]/g,"").replace(",",".")});
  if(/^-?\d*[.,]?\d+$/.test(t))R.push({v:+t.replace(",",".")});return R;
}
const nah=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b));
const ggt=(a,b)=>b?ggt(b,a%b):Math.abs(a);
/* Terme: 0,5x²-2(x+1), x^2, x2, √2, 3/4x. Ergebnis ist eine Funktion der Variablen oder null bei einem Schreibfehler */
function term(s){
  s=glatt(s).replace(/[₀-₉]/g,c=>"₀₁₂₃₄₅₆₇₈₉".indexOf(c)).replace(/log\s*_?\s*\(?(\d+(?:[.,]\d+)?)\)?\s*(?=[(a-z])/g,"ℓ$1ℓ").replace(/lg\s*(?=[(a-z])/g,"ℓ10ℓ").replace(/\s+/g,"").replace(/[⁰¹²³⁴-⁹]+/g,h=>"^"+[...h].map(c=>HOCH.indexOf(c)).join("")).replace(/([a-zα-ω])(\d+)/g,"$1^$2").replace(/\*\*/g,"^");let i=0;
  const da=c=>s[i]==c&&(i++,true);
  const summe=()=>{let a=produkt();for(;;){if(da("+")){const l=a,r=produkt();a=v=>l(v)+r(v)}else if(da("-")){const l=a,r=produkt();a=v=>l(v)-r(v)}else return a}};
  const produkt=()=>{let a=vorzeichen();for(;;){if(da("*")){const l=a,r=vorzeichen();a=v=>l(v)*r(v)}else if(s[i]=="/"||s[i]==":"){i++;const l=a,r=vorzeichen();a=v=>l(v)/r(v)}else if(i<s.length&&/[\da-zα-ω(√ℓ]/.test(s[i])){const l=a,r=potenz();a=v=>l(v)*r(v)}else return a}};
  const vorzeichen=()=>{if(da("-")){const r=vorzeichen();return v=>-r(v)}if(da("+"))return vorzeichen();return potenz()};
  const potenz=()=>{const b=atom();if(da("^")){const e=da("(")?(()=>{const r=summe();if(!da(")"))throw 0;return r})():vorzeichen();return v=>Math.pow(b(v),e(v))}return b};
  const atom=()=>{let m;if(da("(")){const r=summe();if(!da(")"))throw 0;return r}if(da("√")){const r=da("(")?(()=>{const r=summe();if(!da(")"))throw 0;return r})():atom();return v=>Math.sqrt(r(v))}
    if(m=/^ℓ([\d.,]+)ℓ/.exec(s.slice(i))){i+=m[0].length;const B=Math.log(+m[1].replace(",",".")),r=atom();return v=>Math.log(r(v))/B}
    if(m=/^\d+(?:[.,]\d+)?|^[.,]\d+/.exec(s.slice(i))){i+=m[0].length;const z=+m[0].replace(",",".");return()=>z}if(m=/^(log|lg|sin|cos|tan)/.exec(s.slice(i)))throw 0;if(/[a-zα-ω]/.test(s[i]||"")){const n=s[i++];return v=>{if(!(n in v))throw 0;return v[n]}}throw 0};
  try{const r=summe();return i==s.length?r:null}catch(e){return null}
}
const WERTE=[1.7,-2.3,.6,3.1,-.45,6.35,11.2],namen=s=>[...new Set(glatt(s).replace(/log|lg/g,"").match(/[a-zα-ω]/g)||[])];
function gleich(a,b){const f=term(a),g=term(b);if(!f||!g)return null;const N=[...new Set([...namen(a),...namen(b)])];try{return WERTE.every((w,k)=>{const v=Object.fromEntries(N.map((n,j)=>[n,w+j*1.37+k*.11]));const x=f(v),y=g(v);return nah(x,y)||Number.isNaN(x)&&Number.isNaN(y)})}catch(e){return false}}
const glieder=s=>glatt(s).replace(/\s+/g,"").replace(/^-/,"").split(/(?<!\^|\*|\/|\()[+-]/).length;
function passt(ein,soll){
  if(Array.isArray(soll)){let r={ok:false};for(const s of soll){const x=passt(ein,s);if(x.ok)return x;if(x.m)r=x}return r}
  if(!String(ein).trim())return {ok:false,m:"Schreib zuerst eine Antwort hinein."};
  if(typeof soll=="number")return {ok:zahlen(ein).some(z=>nah(z.v,soll))};
  if(/^\(.*\|.*\)$/.test(soll)){const S=soll.slice(1,-1).split("|"),E=glatt(ein).replace(/^[a-z]+[₀-₉\d'′]*\s*[=(]?\s*\(?|[()]/g,"").split(/\s*[|;]\s*|,\s+/);if(E.length!=2||E.some(e=>!zahlen(e).length))return {ok:false,m:`Schreib zwei Zahlen, zum Beispiel (3 | −1) oder 3 ; −1`};const R=S.map((s,i)=>passt(E[i],s));if(R.every(r=>r.ok))return {ok:true,m:R.find(r=>r.m)?.m};return {ok:false,m:S.every((s,i)=>passt(E[1-i],s).ok)?"Die Zahlen stimmen, aber x und y sind vertauscht.":R.some(r=>r.ok)?`Die ${R[0].ok?"erste":"zweite"} Zahl stimmt schon.`:""}}
  if(soll[0]=="≈"&&soll.includes(";")){const S=soll.slice(1).split(";"),E=glatt(ein).replace(/[{}]/g,"").split(/\s*(?:;|und|oder|\|)\s*|,\s+/).filter(Boolean),R=S.map(s=>E.find(e=>passt(e,"≈"+s).ok));if(E.length<S.length)return {ok:false,m:`${R.some(Boolean)?"Eine stimmt. ":""}Gesucht sind ${S.length} Zahlen, getrennt mit einem Strichpunkt.`};return {ok:R.every(Boolean)&&E.length==S.length}}
  if(soll[0]=="≈"){const S=+soll.slice(1).replace("-","-").replace(",","."),d=(soll.split(",")[1]||"").length,T=zahlen(ein).map(z=>z.v).sort((a,b)=>Math.abs(a-S)-Math.abs(b-S))[0];if(T==null)return {ok:false,m:"Schreib eine Zahl, zum Beispiel 12,34"};const ab=Math.abs(T-S);
    if(ab<=.5000001*10**-d)return {ok:true};if(ab<=Math.max(1.5*10**-d,Math.abs(S)*.004))return {ok:true,m:"Kleiner Unterschied: Rechne im Taschenrechner mit allen Stellen weiter und runde erst am Ende."};
    if(nah(T,-S))return {ok:false,m:"Der Betrag stimmt, aber achte auf das Vorzeichen."};return {ok:false,m:ab<=Math.abs(S)*.03?"Ganz knapp daneben. Hast du zwischendurch gerundet oder dich vertippt?":""}}
  if(soll.startsWith("term:")){ein=String(ein).replace(/^[^=]*=\s*(?=[^=]*$)/,"");const t=soll.slice(5),r=gleich(ein,t);if(r==null)return {ok:false,m:"Das kann ich nicht lesen. Schreib den Term zum Beispiel so: 3x − 5"};if(!r)return {ok:false};
    if(glieder(ein)>glieder(t)||/\(/.test(ein)&&!/\(/.test(t))return {ok:false,m:/\(/.test(ein)&&!/\(/.test(t)?"Der Wert stimmt, aber löse die Klammer noch auf.":"Der Wert stimmt, aber fasse noch weiter zusammen."};return {ok:true}}
  if(/^[yf]\S*\s*=/.test(glatt(soll))){const o=s=>glatt(s).replace(/^\s*[a-z][\wₐ-ₜ]*(\(x\))?\s*[:=]\s*(y\s*=)?/,""),r=gleich(o(ein),o(soll));return r==null?{ok:false,m:"Das kann ich nicht lesen. Schreib zum Beispiel: y = 2x² − 3"}:{ok:r}}
  if(soll.includes(";")){const S=soll.split(";").map(x=>zahlen(x)[0].v),E=glatt(ein).replace(/x\s*[₁₂12]?\s*=/g," ").replace(/[{}]/g,"").split(/\s*(?:;|und|oder|\||\/(?=\s))\s*|,\s+/).filter(Boolean).map(zahlen);if(E.some(e=>!e.length))return {ok:false,m:"Trenne die Zahlen mit einem Strichpunkt, zum Beispiel: 2 ; −3"};if(E.length<S.length)return {ok:false,m:E.some(e=>S.some(s=>e.some(z=>nah(z.v,s))))?`Eine stimmt. Gesucht sind ${S.length} Zahlen, getrennt mit einem Strichpunkt.`:`Gesucht sind ${S.length} Zahlen, getrennt mit einem Strichpunkt.`};const rest=[...S];for(const e of E){const k=rest.findIndex(s=>e.some(z=>nah(z.v,s)));if(k<0)return {ok:false};rest.splice(k,1)}return {ok:!rest.length}}
  const streng=soll[0]=="!",S=zahlen(streng?soll.slice(1):soll)[0],T=zahlen(ein).find(z=>nah(z.v,S.v));if(!T)return {ok:false};
  if(streng&&T.n&&(ggt(T.z,T.n)>1||T.n==1))return {ok:false,m:"Der Wert stimmt. Kürze den Bruch noch."};if(streng&&!T.n&&S.n>1&&!Number.isInteger(S.v))return {ok:false,m:"Der Wert stimmt. Schreib ihn als Bruch, zum Beispiel 3/4."};return {ok:true};
}
// Zahl für die Anzeige: Komma, echtes Minuszeichen, ab 10 000 mit Abstand. n = höchstens so viele Nachkommastellen
const de=(x,n=6)=>{const r=Math.round(Math.abs(x)*10**n+1e-7)/10**n,[g,k]=String(r).split(".");return (x<0&&r?"−":"")+(g.length>4?g.replace(/\B(?=(\d{3})+$)/g,"\u202f"):g)+(k?","+k:"")};
const bruch=(z,n)=>`<span class="br" role="img" aria-label="${z} durch ${n}"><i>${z}</i><i>${n}</i></span>`;
const loesung=s=>{if(Array.isArray(s))s=s[0];if(typeof s=="number")return de(s);if(s.startsWith("term:"))return s.slice(5);if(s.includes(";"))return s.replace("≈","").replace(/-/g,"−").replace(/;/g," und ");if(/^\(.*\|/.test(s))return s.replace(/≈/g,"").replace(/-/g,"−").replace("|"," | ");return s.replace(/^!/,"").replace(/-/g,"−").replace(/^(−?)(\d+)\/(\d+)$/,(m,v,z,n)=>v+(n==1?z:bruch(z,n)))};
// Lösung mit Einheit: 4,80 €, 27°, 12 cm
const mitEinheit=(a,e)=>{const t=e=="€"&&typeof a=="number"&&!Number.isInteger(a)?a.toFixed(2).replace(".",","):loesung(a);return e?t+(e=="°"?"":" ")+e:t};
return {passt,zahlen,term,gleich,de,bruch,ggt,loesung,mitEinheit};
})();
if(typeof module!="undefined")module.exports=ANTWORT;

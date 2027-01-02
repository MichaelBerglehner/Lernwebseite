/* Potenzen: schreiben, ausrechnen und die Reihenfolge Klammer, Potenz, Punkt, Strich.

   In den Aufgaben steht eine Potenz als 3^2. So lässt sie sich ausrechnen und wird erst beim Anzeigen hochgestellt.

   Rechnen, ohne Webseite:
     POTENZ.wert("4 + 3^2 · 2")      22
     POTENZ.zeilen("4 + 3^2 · 2")    ["4 + 3^2 · 2", "4 + 9 · 2", "4 + 18", "22"], in jeder Zeile ein Schritt
     POTENZ.mal(3, 4)                "3 · 3 · 3 · 3"
     POTENZ.html("4 + 3^2")          "4 + 3<sup>2</sup>", ein Fragezeichen wie in 2^? wird ein leeres Kästchen

   Bilder:
     POTENZ.steine(5)                Quadrat aus 5 mal 5 Steinen, der letzte Winkel ist farbig. bunt: true färbt jeden
                                     zweiten Winkel, bunt: false keinen
     POTENZ.papier(3)                ein Blatt, dreimal gefaltet: von oben und von der Seite
     POTENZ.namen(3, 4)              3 hoch 4 mit Pfeilen zu Basis, Exponent und Potenzwert, für den Hefteintrag

   Antwortfeld für die Übungen:
     hoch   eine Potenz eintippen, unten groß die Basis, oben klein der Exponent. a ist "7^3". Mit basis: 10 oder
            exponent: 3 steht ein Teil schon da. davor und danach stehen daneben, zum Beispiel danach: "= 343". Mit gleich: true zählt jede Potenz mit
            demselben Wert, 64 zum Beispiel als 2^6, 4^3 oder 8^2. */
const POTENZ = (() => {
  const Z = typeof MZ == "undefined" ? require("./zahl.js") : MZ;
  const { de, lies } = Z;
  const zahl = s => +String(s).replace(/[\s\u00a0]/g, "");

  /* ---------- Rechnen ---------- */
  const mal = (a, n) => Array(n).fill(a).join(" · ");

  function wert(s) {
    const T = String(s).match(/\d[\d\u00a0]*|[()[\]+−·:^]/g);
    let i = 0;
    const klammer = () => {
      const t = T[i++];
      if (t != "(" && t != "[") return zahl(t);
      const w = strich();
      i++; // Klammer zu
      return w;
    };
    const potenz = () => {
      const a = klammer();
      if (T[i] != "^") return a;
      i++;
      return a ** klammer();
    };
    const punkt = () => {
      let a = potenz();
      while (T[i] == "·" || T[i] == ":") a = T[i++] == "·" ? a * potenz() : a / potenz();
      return a;
    };
    const strich = () => {
      let a = punkt();
      while (T[i] == "+" || T[i] == "−") a = T[i++] == "+" ? a + punkt() : a - punkt();
      return a;
    };
    return strich();
  }

  // Ein Schritt ohne Klammern: erst alle Potenzen, dann alle Punktrechnungen, dann der Rest
  const schritt = t =>
    t.includes("^")
      ? t.replace(/(\d[\d\u00a0]*)\^(\d+)/g, x => de(wert(x)))
      : /[·:]/.test(t) && /[+−]/.test(t)
        ? t.replace(/\d[\d\u00a0]*(?: [·:] \d[\d\u00a0]*)+/g, x => de(wert(x)))
        : de(wert(t));

  function zeilen(s) {
    const L = [s];
    while (/[+−·:^]/.test(s)) {
      s = /[([]/.test(s)
        ? s.replace(/[([]([^()[\]]+)[)\]]/g, (k, x) => {
            const y = schritt(x);
            return /[+−·:^]/.test(y) ? k[0] + y + k.slice(-1) : y;
          })
        : schritt(s);
      L.push(s);
    }
    return L;
  }

  const LEER = '<span class="ma-kaestchen">?</span>';
  const html = s =>
    String(s)
      .replace(/(\d+)\^\?/g, `<span class="ma-fest">$1<sup>${LEER}</sup></span>`)
      .replace(/\^(\d+)/g, "<sup>$1</sup>");

  /* ---------- Bilder ---------- */
  // Steine in Reihen. Der Stein in Zeile i und Spalte j gehört zum Winkel Nummer max(i, j)
  const steine = (n, { bunt } = {}) =>
    `<div class="ma-steinquadrat" style="--n:${n}" role="img" aria-label="${n} Reihen mit je ${n} Steinen">${Array.from(
      { length: n * n },
      (_, k) => {
        const w = Math.max(Math.floor(k / n), k % n);
        const neu = bunt ? w % 2 : bunt == null && w == n - 1 && n > 1;
        return `<i class="${neu ? "neu" : ""}"></i>`;
      },
    ).join("")}</div>`;

  // Ein Blatt, n-mal gefaltet. Von oben wird es immer kleiner, von der Seite immer dicker
  function papier(n) {
    const b = 190 / 2 ** Math.ceil(n / 2);
    const h = 134 / 2 ** Math.floor(n / 2);
    const lagen = 2 ** n;
    const d = Math.max(1.6, Math.min(9, 104 / lagen));
    return `<svg class="ma-papier" viewBox="0 0 430 186" role="img" aria-label="Papier, ${n}-mal gefaltet, ${lagen} ${lagen == 1 ? "Lage" : "Lagen"}"><rect class="rest" x="10" y="16" width="190" height="134"/><rect class="blatt" x="10" y="${(150 - h).toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}"/><g class="lagen">${Array.from({ length: lagen }, (_, i) => `<path d="M250 ${(150 - d * (i + 0.5)).toFixed(1)}H410" style="stroke-width:${(d * 0.72).toFixed(2)}"/>`).join("")}</g><path class="tisch" d="M232 152H424"/><text x="105" y="178">von oben</text><text x="330" y="178">von der Seite</text></svg>`;
  }

  // Farben wie im Hefteintrag: Basis blau, Exponent pink, Potenzwert grün. Die Basis hat eine Ziffer.
  const namen = (a, n) => {
    const x = 166 + n * 26 + (n - 1) * 30.4; // hier ist die Malaufgabe zu Ende
    const pfeil = m => `<path d="M${m} 138V111M${m - 9} 119L${m} 110L${m + 9} 119"/>`;
    return `<svg class="ma-namen" viewBox="0 0 ${Math.round(x + 140)} 166" role="img" aria-label="${a} hoch ${n} ist ${a ** n}. ${a} ist die Basis, ${n} der Exponent und ${a ** n} der Potenzwert."><text class="gross b" x="40" y="98">${a}</text><text class="klein p" x="68" y="72">${n}</text><text class="gross" x="112" y="98">= ${mal(a, n)} =</text><text class="gross g" x="${x + 44}" y="98">${a ** n}</text><g class="p"><text x="122" y="28">Exponent</text><path d="M114 21Q84 19 79 43M70 34L79 45L89 37"/></g><g class="b"><text x="23" y="160">Basis</text>${pfeil(53)}</g><g class="g"><text x="${x + 2}" y="160">Potenzwert</text>${pfeil(x + 65)}</g></svg>`;
  };

  return { wert, zeilen, mal, html, steine, papier, namen, zahl };
})();

/* ---------- Antwortfeld ---------- */
if (typeof TRAINING != "undefined") {
  const { lies } = MZ;
  const feld = (k, was) =>
    `<input type="text" inputmode="numeric" autocomplete="off" class="${k}" aria-label="${was}">`;
  TRAINING.FELDER.hoch = {
    html: t =>
      `<form class="ma-form ma-hochform"><span class="ma-hochfeld">${t.davor ? `<b class="davor">${t.davor}</b>` : ""}<span>${t.basis ? `<b class="unten">${t.basis}</b>` : feld("unten", "Basis, unten und groß")}${t.exponent ? `<b class="oben">${t.exponent}</b>` : feld("oben", "Exponent, oben und klein")}${t.danach ? `<b class="danach">${t.danach}</b>` : ""}</span></span><button type="submit">Prüfen</button></form>`,
    an(el, t, pruef) {
      const I = [...el.querySelectorAll("input")];
      I.forEach(i => (i.oninput = () => i.classList.remove("nein", "ja")));
      // Von der Basis geht es mit ^, Leertaste oder Pfeil nach oben zum Exponenten
      if (I.length > 1)
        I[0].onkeydown = e => {
          if (!["^", "Dead", " ", "ArrowUp"].includes(e.key)) return;
          e.preventDefault();
          I[1].focus();
        };
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const leer = I.find(i => !i.value.trim());
        if (leer) {
          leer.focus();
          const was = leer.matches(".oben") ? "den Exponenten" : "die Basis";
          return pruef(null, I.length > 1 ? "Fülle beide Felder aus." : `Schreib ${was} hinein.`);
        }
        const W = I.map(i => lies(i.value));
        if (W.some(isNaN)) return pruef(null, "Schreib hier nur Ziffern hinein.");
        const a = t.basis || W.shift();
        const n = t.exponent || W.shift();
        const w = `${a}^${n}`;
        pruef(t.gleich ? n > 1 && a ** n == POTENZ.wert(t.a) : w == t.a, w);
      };
    },
    zeig(el, t, w) {
      const S = String(t.a).split("^");
      const W = String(w).split("^");
      el.querySelectorAll("input").forEach(i => {
        const k = i.matches(".oben") ? 1 : 0;
        const gut = !t.gleich && W[k] == S[k];
        i.classList.toggle("ja", gut);
        i.classList.toggle("nein", !gut);
      });
      const i = el.querySelector("input.nein");
      i?.focus({ preventScroll: true });
      i?.select();
    },
    loese(el, t) {
      const S = String(t.a).split("^");
      const I = [...el.querySelectorAll("input")];
      // Bei mehreren richtigen Antworten bleibt stehen, was das Kind geschrieben hat
      const w = I.map(i => +i.value);
      const passt = t.gleich && w[1] > 1 && w[0] ** w[1] == POTENZ.wert(t.a);
      I.forEach(i => {
        if (!passt) i.value = S[i.matches(".oben") ? 1 : 0];
        i.classList.remove("nein");
        i.classList.add("ja");
      });
    },
  };
}

if (typeof module != "undefined") module.exports = POTENZ;

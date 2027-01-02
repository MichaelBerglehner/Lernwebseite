/* Teiler, Vielfache und Primzahlen.

   Rechnen, ohne Webseite:
     TEILER.alle(12)                 [1, 2, 3, 4, 6, 12]
     TEILER.prim(7)                  true
     TEILER.zerlegt(60)              [2, 2, 3, 5]
     TEILER.ggt(18, 24)              6
     TEILER.kgv(6, 8)                24

   Schreiben:
     TEILER.mal([2, 2, 3])           "2 · 2 · 3"
     TEILER.hoch([2, 2, 3])          "2<sup>2</sup> · 3"
     TEILER.menge("T", 12)           T₁₂ = {1; 2; 3; 4; 6; 12}. menge("V", 12) hört nach vier Zahlen mit drei Punkten auf.
                                     Mit einer dritten Angabe steht an dieser Stelle ein Fragezeichen.

   Bilder:
     TEILER.steine([2, 2, 3])        bunte Bausteine, jede Primzahl hat ihre eigene Farbe
     TEILER.tafel({ bis, knopf })    Hundertertafel, zehn Zahlen in jeder Reihe. Mit knopf: true lässt sich jede Zahl antippen,
                                     klasse(n) gibt einer Zahl eine Farbe
     TEILER.quadrate(15, 6)          ein Blatt mit 15 mal 6 Kästchen, von dem immer das größte Quadrat abgeschnitten wird. Die Seite
                                     der letzten Quadrate ist der ggT.

   Antwortfeld für die Übungen:
     primsteine   ein Produkt aus Primzahlen bauen. a ist die Zahl, kette: [2, 3, 5] sind die Steine zur Auswahl. Die Reihenfolge ist
                  egal. */
const TEILER = (() => {
  const Z = typeof MZ == "undefined" ? require("./zahl.js") : MZ;
  const { de } = Z;

  /* ---------- Rechnen ---------- */
  const bis = n => Array.from({ length: n }, (_, i) => i + 1);
  const alle = n => bis(n).filter(d => n % d == 0);
  const prim = n => alle(n).length == 2;
  const zerlegt = n => {
    const L = [];
    for (let p = 2; n > 1; p++) for (; n % p == 0; n /= p) L.push(p);
    return L;
  };
  const ggt = (a, b) => (b ? ggt(b, a % b) : a);
  const kgv = (a, b) => (a / ggt(a, b)) * b;

  /* ---------- Schreiben ---------- */
  const mal = L => L.join(" · ");
  const hoch = L =>
    [...new Set(L)]
      .map(p => {
        const n = L.filter(x => x == p).length;
        return n > 1 ? `${p}<sup>${n}</sup>` : p;
      })
      .join(" · ");
  const LOCH = '<span class="ma-kaestchen">?</span>';
  const menge = (name, n, loch = -1) => {
    const L = name == "T" ? alle(n) : bis(4).map(k => k * n);
    return `<span class="ma-teilmenge"><span class="ma-fest">${name}<sub>${n}</sub> =</span> {${L.map((x, i) => (i == loch ? LOCH : de(x))).join("; ")}${name == "T" ? "" : "; …"}}</span>`;
  };

  /* ---------- Bilder ---------- */
  const steine = (L, { knopf } = {}) =>
    `<span class="ma-primsteine">${L.map(p => (knopf ? `<button type="button" class="ma-primstein p${p}" data-p="${p}" aria-label="Stein mit der ${p}">${p}</button>` : `<b class="ma-primstein p${p}">${p}</b>`)).join("")}</span>`;

  const tafel = ({ von = 1, bis: ende = 100, knopf = false, klasse = () => "" } = {}) =>
    `<div class="ma-hunderter" role="group" aria-label="Zahlen von ${von} bis ${ende}">${bis(ende)
      .slice(von - 1)
      .map(n =>
        knopf
          ? `<button type="button" data-n="${n}" class="${klasse(n)}">${n}</button>`
          : `<span data-n="${n}" class="${klasse(n)}">${n}</span>`,
      )
      .join("")}</div>`;

  const quadrate = (b, h) => {
    const M = Math.min(26, 520 / b);
    const Q = [];
    let [x, y, w, k] = [0, 0, b, h];
    while (w && k) {
      const s = Math.min(w, k);
      Q.push([x, y, s]);
      if (w > k) [x, w] = [x + s, w - s];
      else [y, k] = [y + s, k - s];
    }
    const groessen = [...new Set(Q.map(q => q[2]))];
    const FARBEN = ["#8ed6f8", "#ffd98a", "#b7e39b", "#f7a08f"];
    const netz = `${bis(b - 1).map(i => `M${i * M} 0V${h * M}`).join("")}${bis(h - 1).map(i => `M0 ${i * M}H${b * M}`).join("")}`; // prettier-ignore
    return `<svg class="ma-quadrate" viewBox="-3 -3 ${b * M + 6} ${h * M + 6}" style="width:${Math.round(b * M + 6)}px" role="img" aria-label="Blatt mit ${b} mal ${h} Kästchen, zerschnitten in Quadrate mit den Seiten ${Q.map(q => q[2]).join(", ")}">${Q.map(([x, y, s]) => `<rect x="${x * M}" y="${y * M}" width="${s * M}" height="${s * M}" style="fill:${FARBEN[groessen.indexOf(s) % 4]}"/>`).join("")}<path d="${netz}"/></svg>`;
  };

  return { alle, prim, zerlegt, ggt, kgv, mal, hoch, menge, steine, tafel, quadrate };
})();

/* ---------- Antwortfeld ---------- */
if (typeof TRAINING != "undefined") {
  const { de } = MZ;
  const wert = L => L.reduce((p, x) => p * x, 1);
  TRAINING.FELDER.primsteine = {
    html: t =>
      `<form class="ma-form ma-primform"><p class="ma-primbau" aria-live="polite"></p><p class="ma-primwahl">${TEILER.steine(t.kette, { knopf: true })}<button type="button" class="hell" data-weg aria-label="Letzten Stein wegnehmen"><svg viewBox="0 0 32 24" aria-hidden="true"><path d="M11 3H29V21H11L3 12ZM16 8L24 16M24 8L16 16"/></svg></button></p><button type="submit">Prüfen</button></form>`,
    an(el, t, pruef) {
      const L = (el.bau = []);
      el.soll = t.a;
      const bau = el.querySelector(".ma-primbau");
      el.zeigBau = (klasse = "") => {
        bau.className = `ma-primbau ${klasse}`;
        bau.innerHTML = L.length
          ? `${L.map(p => TEILER.steine([p])).join("<i>·</i>")}<span>= ${de(wert(L))}</span>`
          : "<em>Tippe auf die Steine.</em>";
        el.querySelector("[data-weg]").disabled = !L.length;
        dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
      };
      el.querySelectorAll("[data-p]").forEach(
        b =>
          (b.onclick = () => {
            if (L.length < 9) L.push(+b.dataset.p);
            el.zeigBau();
          }),
      );
      el.querySelector("[data-weg]").onclick = () => {
        L.pop();
        el.zeigBau();
      };
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        if (!L.length) return pruef(null, "Tippe unten auf die Steine, die du brauchst.");
        pruef(wert(L) == t.a, wert(L));
      };
      el.zeigBau();
    },
    zeig: el => el.zeigBau("nein"),
    tipp: (el, w) => {
      const t = el.soll;
      return w > t
        ? `Das sind schon ${de(w)}. Nimm einen Stein weg.`
        : t % w
          ? `${de(w)} ist kein Teiler von ${de(t)}. Ein Stein passt nicht.`
          : `Bis jetzt sind es ${de(w)}. Wie oft passt das in die ${de(t)}? Diese Steine fehlen noch.`;
    },
    loese(el, t) {
      const S = TEILER.zerlegt(t.a);
      // Die Reihenfolge des Kindes bleibt stehen, wenn sie stimmt
      if (wert(el.bau) != t.a) el.bau.splice(0, 99, ...S);
      el.zeigBau("ja");
    },
  };
}

if (typeof module != "undefined") module.exports = TEILER;

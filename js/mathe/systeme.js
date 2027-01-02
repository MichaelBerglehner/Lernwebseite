/* Andere Zahlensysteme für die Insel Röm: Dualzahlen und römische Zahlen umrechnen und zeichnen.

   SYSTEME.dual(13)             "1101"
   SYSTEME.vonDual("1101")      13
   SYSTEME.zwei("1101")         die Dualzahl mit der kleinen 2 dahinter, als HTML
   SYSTEME.summe("1101")        "1 · 8 + 1 · 4 + 0 · 2 + 1 · 1"
   SYSTEME.packen(13)           [8, 4, 1]
   SYSTEME.rom(1764)            "MDCCLXIV"
   SYSTEME.vonRom("MDCCLXIV")   1764. NaN, wenn man es so nicht schreiben darf
   SYSTEME.teile("XLIX")        [["XL", 40], ["IX", 9]]
   SYSTEME.R("XLIX")            römische Zahl in eigener Schrift, als HTML
   SYSTEME.lampen("1101")       Zeichnung: Lampen, die an oder aus sind, darunter ihr Wert
   SYSTEME.birne()              eine einzelne Lampe für Knöpfe. Ob sie an ist, steht im CSS (aria-pressed).
   SYSTEME.uhr()                Zifferblatt mit römischen Zahlen
   SYSTEME.tor("MDCCLXIV")      Hafentor mit Inschrift
   SYSTEME.hoelzer("XI + I = X") eine Rechnung, aus Zahnstochern gelegt */
const SYSTEME = (() => {
  const dual = n => n.toString(2);
  const vonDual = s => [...s].reduce((n, c) => 2 * n + +c, 0);
  const zwei = s => `<span class="ma-dual">${s}<sub>2</sub></span>`;
  const werte = s => [...s].map((_, i) => 2 ** (s.length - 1 - i));
  const summe = s => [...s].map((c, i) => `${c} · ${werte(s)[i]}`).join(" + ");
  const packen = n => werte(dual(n)).filter((_, i) => dual(n)[i] == "1");

  const ROEM = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  const WERT = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  const rom = n =>
    ROEM.reduce((s, [w, z]) => {
      while (n >= w) {
        s += z;
        n -= w;
      }
      return s;
    }, "");
  // Immer abziehen, wenn rechts ein größeres Zeichen steht. Stimmt die Schreibweise, kommt beim Zurückschreiben dasselbe heraus.
  const vonRom = s => {
    const Z = [...s].map(c => WERT[c]);
    const n = Z.reduce((a, w, i) => a + (w < (Z[i + 1] || 0) ? -w : w), 0);
    return n > 0 && n < 4000 && rom(n) == s ? n : NaN;
  };
  // Gleiche Zeichen und Paare wie IX gehören zusammen
  const teile = s =>
    (s.match(/CM|CD|XC|XL|IX|IV|M+|D|C+|L|X+|V|I+/g) || []).map(t => [
      t,
      t.length == 2 && t[0] != t[1] ? WERT[t[1]] - WERT[t[0]] : t.length * WERT[t[0]],
    ]);
  const R = s => `<span class="ma-roem">${s}</span>`;

  /* ---------- Zeichnungen ---------- */
  const STRAHLEN = [-60, -30, 0, 30, 60]
    .map(g => `<path transform="rotate(${g} 32 36)" d="M32 8V1"/>`)
    .join("");
  const birne = () =>
    `<svg class="ma-birne" viewBox="0 0 64 76" aria-hidden="true"><g class="strahlen">${STRAHLEN}</g><circle class="glas" cx="32" cy="36" r="22"/><path class="glanz" d="M20 32Q22 22 31 21"/><path class="fuss" d="M22 57H42V68Q32 76 22 68Z"/></svg>`;

  function lampen(s, { ziffern = false } = {}) {
    const W = werte(s);
    const b = 74;
    const name = W.map((w, i) => `${w} ${s[i] == "1" ? "an" : "aus"}`).join(", ");
    return `<svg class="ma-lampen" viewBox="0 0 ${W.length * b + 20} ${ziffern ? 150 : 118}" role="img" aria-label="Lampen: ${name}"><rect class="brett" x="2" y="2" width="${W.length * b + 16}" height="84" rx="14"/>${W.map(
      (w, i) =>
        `<g class="${s[i] == "1" ? "an" : ""}" transform="translate(${10 + i * b + b / 2 - 32} 7)"><g class="strahlen">${STRAHLEN}</g><circle class="glas" cx="32" cy="36" r="22"/><path class="glanz" d="M20 32Q22 22 31 21"/></g><text x="${10 + i * b + b / 2}" y="111">${w}</text>${ziffern ? `<text class="ziffer" x="${10 + i * b + b / 2}" y="144">${s[i]}</text>` : ""}`,
    ).join("")}</svg>`;
  }

  const uhr = () =>
    `<svg class="ma-uhrbild" viewBox="0 0 240 240" role="img" aria-label="Uhr mit römischen Zahlen von I bis XII"><circle class="rand" cx="120" cy="120" r="114"/><circle class="blatt" cx="120" cy="120" r="100"/>${Array.from(
      { length: 12 },
      (_, i) => {
        const w = ((i + 1) * Math.PI) / 6;
        const x = 120 + 80 * Math.sin(w);
        const y = 120 - 80 * Math.cos(w);
        return `<text x="${x.toFixed(1)}" y="${(y + 8).toFixed(1)}">${rom(i + 1)}</text>`;
      },
    ).join(
      "",
    )}<path class="zeiger dick" d="M120 120L87 94"/><path class="zeiger" d="M120 120L170 91"/><circle class="mitte" cx="120" cy="120" r="7"/></svg>`;

  const tor = s =>
    `<svg class="ma-tor" viewBox="0 0 520 190" role="img" aria-label="Hafentor mit der Inschrift ${s}"><path class="stein" d="M14 188V34H506V188H368V150Q368 110 260 110T152 150V188Z"/><path class="sims" d="M2 12H518V38H2Z"/><path class="fugen" d="M14 112H150M14 150H150M370 112H506M370 150H506M80 112V150M50 150V186M112 150V186M440 112V150M408 150V186M470 150V186"/><text x="260" y="88">${s}</text></svg>`;

  // Breite und Striche der Zeichen, jeder Strich ist ein Zahnstocher
  const HOLZ = {
    I: [18, ["M9 4V60"]],
    V: [42, ["M4 4L19 60", "M38 4L23 60"]],
    X: [42, ["M5 4L37 60", "M37 4L5 60"]],
    "+": [44, ["M4 32H40", "M22 14V50"]],
    "−": [44, ["M4 32H40"]],
    "=": [44, ["M4 23H40", "M4 41H40"]],
    " ": [16, []],
  };
  function hoelzer(text) {
    let x = 8;
    const teile = [...text].map(c => {
      const [b, striche] = HOLZ[c];
      const g = striche.map(d => `<path transform="translate(${x} 4)" d="${d}"/>`).join("");
      x += b;
      return g;
    });
    return `<svg class="ma-roemholz" viewBox="0 0 ${x + 8} 72" role="img" aria-label="Aus Hölzchen gelegt: ${text}"><g class="rand">${teile.join("")}</g><g class="holz">${teile.join("")}</g></svg>`;
  }

  return {
    dual,
    vonDual,
    zwei,
    summe,
    packen,
    werte,
    rom,
    vonRom,
    teile,
    R,
    WERT,
    lampen,
    birne,
    uhr,
    tor,
    hoelzer,
  };
})();

if (typeof module != "undefined") module.exports = SYSTEME;

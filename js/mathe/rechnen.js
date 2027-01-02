/* Addieren und Subtrahieren: Rechenausdrücke mit Klammern, schriftliches Rechnen in Kästchen, Zahlenmauern, Rechenbäume.

   Rechnen, ohne Webseite:
     RECHNEN.wert("75 − (18 − 8)")       65. Kennt +, −, ·, : und runde oder eckige Klammern
     RECHNEN.schritte("75 − (18 − 8)")   ["75 − (18 − 8)", "75 − 10", "65"], Zeile für Zeile wie im Heft
     RECHNEN.geklammert("50 − 20 − 8", 1, 2)   "50 − (20 − 8)", Klammer von der zweiten bis zur dritten Zahl
     RECHNEN.merk([862, 1751])           Überträge: merk[i] gehört zur Stelle i, 0 sind die Einer
     RECHNEN.geholt(412, 157)            true bei jeder Stelle, von der für die Stelle rechts daneben etwas geholt wird
     RECHNEN.fehler(Z, op, n)            Was ist bei der falschen Antwort n passiert? Ein Satz für den Tipp
     RECHNEN.ganzeMauer([3, 8, 4])       alle Reihen der Zahlenmauer, zuerst der Deckstein

   Bilder:
     RECHNEN.schrift({ z: [862, 1751], op: "+" })   fertige Rechnung mit Überträgen, op "−" mit Entbündeln
     RECHNEN.neben({ z: [862, 1751], op: "+" })     dieselbe Rechnung in einer Zeile
     RECHNEN.mauer({ m, offen })                    Zahlenmauer, offene Steine bleiben leer. Mit quadrat: true ein Quadrat
     RECHNEN.pfeile(36, 45)                         36 und 81 mit den Pfeilen + 45 und − 45. Mit true als drittem
                                                    Wert mal und geteilt: RECHNEN.pfeile(17, 8, true)
     RECHNEN.baum("(783 + 157) − 811", { leer: 1 }) Rechenbaum

   Antwortfelder für die Übungen, anzugeben als art:
     schrift   Ergebnis Ziffer für Ziffer, von rechts nach links. z sind die Zahlen, op das Rechenzeichen, a das Ergebnis.
               offen: ["0,2", ...] lässt Ziffern in den Zahlen weg (Zeile, Stelle). Das Ergebnis steht dann schon da,
               Lücken darin heißen ["e,1", ...].
     neben     dasselbe nebeneinander in einer Zeile
     mauer     leere Steine ausfüllen: m alle Reihen, offen ["0,0", ...] die leeren Steine
     klammer   ein Klammerpaar setzen: d ist der Ausdruck ohne Klammern, a das Ergebnis, das herauskommen soll */
const RECHNEN = (() => {
  const Z = typeof MZ == "undefined" ? require("./zahl.js") : MZ;
  const { de, ziffer, STELLEN } = Z;
  const lang = n => String(n).length;
  const zahl = s => +String(s).replace(/[\s\u00a0]/g, "");
  const name = i => STELLEN[i][1];
  const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  /* ---------- Rechenausdrücke ---------- */
  const INNEN = /[([]([^()[\]]+)[)\]]/g; // Klammern, in denen keine weitere steckt

  // Ohne Klammern: erst Punkt, dann Strich, sonst von links nach rechts. Zwischenergebnisse dürfen auch negativ oder
  // krumm sein, dann stehen sie wie in JavaScript da: -4 oder 3.5
  function flach(s) {
    const T = s.match(/-?\d[\d\u00a0]*(?:\.\d+)?(?:e-\d+)?|[+−·:]/g);
    const L = [zahl(T[0])];
    for (let i = 1; i < T.length; i += 2) {
      const b = zahl(T[i + 1]);
      if (T[i] == "·") L.push(L.pop() * b);
      else if (T[i] == ":") L.push(L.pop() / b);
      else L.push(T[i] == "+" ? b : -b);
    }
    return L.reduce((a, b) => a + b);
  }

  function wert(s) {
    while (/[([]/.test(s)) s = s.replace(INNEN, (_, x) => String(flach(x)));
    return flach(s);
  }

  function schritte(s) {
    const L = [s];
    while (/[([]/.test(s)) L.push((s = s.replace(INNEN, (_, x) => de(flach(x)))));
    if (/[+−·:]/.test(s)) L.push(de(flach(s)));
    return L;
  }

  // Aus "50 − 20 − 8 + 5" und dem Bereich 1 bis 2 wird "50 − (20 − 8) + 5"
  const geklammert = (d, von, bis) => {
    const T = d.split(" ");
    if (von == null) return d;
    T[2 * von] = "(" + T[2 * von];
    T[2 * bis] += ")";
    return T.join(" ");
  };

  /* ---------- Schriftlich rechnen ---------- */
  const summe = L => L.reduce((a, b) => a + b, 0);
  const ergebnis = (L, op) => (op == "+" ? summe(L) : L[0] - summe(L.slice(1)));

  // merk[i] ist der Übertrag, der bei der Stelle i dazukommt
  function merk(L) {
    const M = [0];
    for (let i = 0; i < lang(summe(L)); i++)
      M.push(Math.floor((summe(L.map(n => ziffer(n, i))) + M[i]) / 10));
    return M;
  }

  // geholt[i]: Von der Stelle i ist einer für die Stelle rechts daneben geholt worden
  function geholt(a, b) {
    const G = [false];
    for (let i = 0; i < lang(a); i++) G.push(ziffer(a, i) - G[i] < ziffer(b, i));
    return G;
  }

  // Stand der oberen Zahl nach dem Entbündeln, zum Beispiel 304 − 128: [14, 9, 2]
  const entbuendelt = (a, b) => {
    const G = geholt(a, b);
    return reihe(lang(a), i => ziffer(a, i) - G[i] + 10 * G[i + 1]);
  };

  // Erste falsche Stelle von rechts, -1 wenn alles stimmt
  const falsch = (a, n) =>
    reihe(Math.max(lang(a), lang(n)), i => i).findIndex(i => ziffer(a, i) != ziffer(n, i));

  function fehler(L, op, n) {
    const a = ergebnis(L, op);
    const i = falsch(a, n);
    if (i < 0) return "";
    const g = ziffer(n, i);
    const bei = `Bei den ${name(i)}n`;
    if (op == "+") {
      const M = merk(L)[i];
      const S = summe(L.map(x => ziffer(x, i)));
      if (i >= Math.max(...L.map(lang)))
        return "Ganz links ist noch ein Übertrag übrig. Auch er gehört zum Ergebnis.";
      if (M && g == S % 10) return `${bei} fehlt etwas: der Übertrag von rechts.`;
      if (!M && g == (S + 1) % 10) return `${bei} kommt kein Übertrag dazu. Rechne die Spalte noch einmal.`;
      return `${bei} stimmt es noch nicht. Zähle die Spalte noch einmal zusammen${M ? ", und denk an den Übertrag" : ""}.`;
    }
    const o = ziffer(L[0], i);
    const u = summe(L.slice(1).map(x => ziffer(x, i)));
    const G = geholt(L[0], summe(L.slice(1)));
    if (L.length == 2) {
      if (G[i + 1] && g == u - o)
        return `${bei} hast du ${u} − ${o} gerechnet. Oben steht aber die ${o}. Hol dir einen ${name(i + 1)} dazu.`;
      if (G[i] && g == (o - u + 10) % 10)
        return `Von den ${name(i)}n hast du schon einen hergegeben. Oben ist es dort einer weniger.`;
    }
    return `${bei} stimmt es noch nicht. Reicht die Ziffer oben, oder musst du einen ${name(i + 1)} holen?`;
  }

  /* ---------- Bilder ---------- */
  const plus = { "+": "plus", "−": "minus", "·": "mal", ":": "geteilt durch" };
  const gesprochen = (L, op) => `${L.join(` ${plus[op]} `)}`;

  // Gerüst für Bild und Eingabe. feld(zeile, i) liefert den Inhalt eines Kästchens, sonst steht dort die Ziffer.
  function gitter({ z: L, op, kopf = true }, n, { oben, unten, feld, erg }) {
    const von = lang(Math.max(...L));
    const spalten = f => reihe(n, k => f(n - 1 - k)).join("");
    const zelle = (inhalt, k = "") => `<span${k ? ` class="${k}"` : ""}>${inhalt}</span>`;
    const zf = (x, i) => (i < lang(x) ? ziffer(x, i) : "");
    const Zn = L.map(
      (x, r) =>
        zelle(r == L.length - 1 ? op : "", "z") +
        spalten(i => feld?.(r, i) ?? zelle(zf(x, i), oben && !r && oben(i) ? "weg" : "")),
    );
    return (
      (kopf ? zelle("", "kopf") + spalten(i => zelle(i < von || erg ? STELLEN[i][0] : "", "kopf")) : "") +
      (oben ? zelle("", "klein") + spalten(i => zelle(oben(i) || "", "klein")) : "") +
      Zn.join("") +
      (unten ? zelle("", "klein") + spalten(i => unten(i)) : "")
    );
  }

  // Fertige Rechnung. merken: false lässt Überträge weg, leer: true auch das Ergebnis. da ist ein anderes Ergebnis, zum
  // Beispiel ein falsches
  function schrift({ z: L, op, kopf = true, merken = true, leer = false, da }) {
    const a = da ?? ergebnis(L, op);
    const n = Math.max(lang(a), ...L.map(lang));
    const M = op == "+" ? merk(L) : [];
    const E = op == "−" && L.length == 2 ? entbuendelt(L[0], L[1]) : [];
    const o = i => (E[i] != null && E[i] != ziffer(L[0], i) ? E[i] : "");
    return `<div class="ma-schrift" style="--n:${n + 1}" role="img" aria-label="${gesprochen(L, op)}${leer ? "" : ` ist gleich ${a}`}">${gitter(
      { z: L, op, kopf },
      n,
      {
        erg: true,
        oben: op == "−" && merken && !leer ? o : null,
        unten: op == "+" && merken && !leer ? i => `<span class="klein">${M[i] || ""}</span>` : null,
      },
    )}<hr>${`<span class="z"></span>${reihe(n, k => `<span class="erg">${!leer && n - 1 - k < lang(a) ? ziffer(a, n - 1 - k) : ""}</span>`).join("")}`}</div>`;
  }

  // In einer Zeile: unter jeder Stelle ein Punkt in ihrer Farbe
  const wort = (n, f) => `<span class="wort">${reihe(lang(n), k => f(lang(n) - 1 - k)).join("")}</span>`;
  function neben({ z: L, op, leer = false }) {
    const a = ergebnis(L, op);
    const M = op == "+" ? merk(L) : [];
    const G = op == "−" && L.length == 2 ? geholt(L[0], L[1]) : [];
    return `<div class="ma-nebenrechnung" role="img" aria-label="${gesprochen(L, op)}${leer ? "" : ` ist gleich ${a}`}">${L.map(
      (x, r) =>
        `${r ? `<b>${op}</b>` : ""}${wort(x, i => `<span data-s="${i}">${!leer && ((op == "+" && r == L.length - 1 && M[i]) || (op == "−" && !r && G[i])) ? `<small>${op == "+" ? M[i] : "|"}</small>` : ""}${ziffer(x, i)}</span>`)}`,
    ).join("")}<b>=</b>${leer ? "" : wort(a, i => `<span class="erg">${ziffer(a, i)}</span>`)}</div>`;
  }

  /* ---------- Zahlenmauer ---------- */
  function ganzeMauer(unten) {
    const M = [unten];
    while (M[0].length > 1) M.unshift(M[0].slice(1).map((x, i) => M[0][i] + x));
    return M;
  }

  const steine = (M, f, quadrat) =>
    `<div class="ma-mauer${quadrat ? " ma-quadrat" : ""}" style="--n:${M[M.length - 1].length}">${M.map((R, r) => `<div>${R.map((x, c) => f(x, r, c)).join("")}</div>`).join("")}</div>`;
  // quadrat: gleich lange Reihen ohne Versatz, für magische Quadrate
  const mauer = ({ m, offen = [], quadrat }) =>
    steine(m, (x, r, c) => `<span>${offen.includes(`${r},${c}`) ? "" : de(x)}</span>`, quadrat);

  // Umkehrung: oben führt ein Pfeil mit + d nach rechts, unten einer mit − d zurück. Mit punkt: true mal und geteilt
  const pfeile = (a, d, punkt) => {
    const e = punkt ? a * d : a + d;
    const [hin, her] = punkt ? ["·", ":"] : ["+", "−"];
    return `<svg class="ma-pfeile" viewBox="0 0 330 150" role="img" aria-label="${a} ${plus[hin]} ${d} ist ${e}, und ${e} ${plus[her]} ${d} ist wieder ${a}"><g class="hin"><path d="M62 62Q165 6 268 62M259.5 48.3L268 62L251.9 62.3"/><text x="165" y="25">${hin} ${d}</text></g><g class="her"><path d="M268 92Q165 148 62 92M70.5 105.7L62 92L78.1 91.7"/><text x="165" y="145">${her} ${d}</text></g><text x="36" y="87">${a}</text><text x="${e > 99 ? 303 : 294}" y="87">${e}</text></svg>`;
  };

  /* ---------- Rechenbaum ---------- */
  // Ausdruck in einen Baum verwandeln: { n } oder { op, l, r }
  function lesen(s) {
    const T = s.match(/\d[\d\u00a0]*|[+−·:()[\]]/g);
    let i = 0;
    const atom = () => {
      if (/[([]/.test(T[i])) {
        i++;
        const k = strich();
        i++;
        return k;
      }
      return { n: zahl(T[i++]) };
    };
    const ebene = (ops, tiefer) => () => {
      let l = tiefer();
      while (i < T.length && ops.includes(T[i])) l = { op: T[i++], l, r: tiefer() };
      return l;
    };
    const punkt = ebene("·:", atom);
    const strich = ebene("+−", punkt);
    return strich();
  }

  // leer: Zwischenergebnisse und Ergebnis bleiben offen
  function baum(s, { leer = false } = {}) {
    const B = 86;
    const H = 40;
    const L = [];
    let t = "";
    let x = B / 2 + 4;
    const kasten = (mx, y, text, k) =>
      `<g class="${k}"><rect x="${mx - B / 2}" y="${y}" width="${B}" height="${H}" rx="8"/><text x="${mx}" y="${y + 27}">${text}</text></g>`;
    // gibt Mitte, untere Kante und Wert zurück
    const male = k => {
      if (k.n != null) {
        const mx = x;
        x += B + 16;
        t += kasten(mx, 4, de(k.n), "zahl");
        return { mx, y: 4 + H, w: k.n };
      }
      const l = male(k.l);
      const r = male(k.r);
      const mx = (l.mx + r.mx) / 2;
      const y = Math.max(l.y, r.y) + 26;
      const w = { "+": l.w + r.w, "−": l.w - r.w, "·": l.w * r.w, ":": l.w / r.w }[k.op];
      L.push(`<path d="M${l.mx} ${l.y}V${y}H${r.mx}V${r.y}M${mx} ${y}V${y + 30}"/>`);
      t += `<g class="op"><circle cx="${mx}" cy="${y}" r="14"/><text x="${mx}" y="${y + 7}">${k.op}</text></g>${kasten(mx, y + 30, leer ? "" : de(w), "erg")}`;
      return { mx, y: y + 30 + H, w };
    };
    const ende = male(lesen(s));
    const b = x - B / 2 - 8;
    return `<svg class="ma-baum" viewBox="0 0 ${b} ${ende.y + 4}" style="--b:${b}px" role="img" aria-label="Rechenbaum zu ${s}"><g class="ast">${L.join("")}</g>${t}</svg>`;
  }

  return {
    wert,
    schritte,
    geklammert,
    merk,
    geholt,
    entbuendelt,
    fehler,
    falsch,
    ergebnis,
    gitter,
    schrift,
    neben,
    wort,
    ganzeMauer,
    steine,
    mauer,
    pfeile,
    lesen,
    baum,
    lang,
    name,
  };
})();

if (typeof module != "undefined") module.exports = RECHNEN;

/* Multiplizieren und Dividieren: schriftlich rechnen Schritt für Schritt, typische Fehler, fertige Rechnungen als Bild.

   Rechnen, ohne Webseite:
     PUNKT.malweg(217, 508)      der Rechenweg: { z: [217, 508], a: 110236, zeilen: [...] }
                                 Eine Zeile je Ziffer des 2. Faktors, vorn angefangen. Für eine 0 gibt es keine eigene
                                 Zeile, sie wird an die Zeile davor angehängt: 217 · 50 = 10850, dann 217 · 8 = 1736.
     PUNKT.teilweg(629, 37)      der Rechenweg: { z: [629, 37], a: 17, rest: 0, schritte: [{ t: 62, q: 1, p: 37, r: 25, ende: 1 }, ...] }
                                 t ist die Zahl, in die der Divisor gerade passen soll, q wie oft, p das Produkt, r der
                                 Rest, ende die Stelle im Dividenden (0 ist ganz links).
     PUNKT.maltipp(W, s, n)      Was ist in der Zeile s bei der falschen Antwort n passiert? Ein Satz für den Tipp
     PUNKT.teiltipp(W, s, was, n)   dasselbe beim Dividieren, was ist "q", "p" oder "r"
     PUNKT.malMauer([3, 8, 4])   alle Reihen einer Mauer, auf der malgenommen wird
     PUNKT.zeilen("5 + 3 · (9 − 2)")   ["5 + 3 · (9 − 2)", "5 + 3 · 7", "5 + 21", "26"], Punkt vor Strich

   Bilder:
     PUNKT.malbild(217, 508)             fertige Rechnung in Kästchen. leer: true nur die Aufgabe, falsch: [...] eigene
                                         Zeilen, zum Beispiel mit einem Fehler, luecke: true ohne 2. Faktor und Ergebnis
     PUNKT.teilbild(629, 37)             fertige Rechnung. bis: 1 zeigt nur den ersten Schritt
     PUNKT.kreuz({ x: [20, 4], y: [10, 3] })   Malkreuz mit Feldern und Randsummen

   Antwortfelder für die Übungen stehen in punkt-felder.js. */
const PUNKT = (() => {
  const knoten = typeof MZ == "undefined";
  const Z = knoten ? require("./zahl.js") : MZ;
  const R = knoten ? require("./rechnen.js") : RECHNEN;
  const { de, ziffer, STELLEN } = Z;
  const { lang, merk, falsch } = R;
  const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const name = i => STELLEN[i][1];
  const { wert } = R;
  const ziffern = n => [...String(n)].map(Number); // von links nach rechts

  /* ---------- Ausdrücke ausrechnen, Zeile für Zeile ---------- */
  function zeilen(s) {
    const L = [s];
    const OP = /[+−·:]/;
    // ein Schritt ohne Klammern: erst alle Punktrechnungen, dann der Rest
    const schritt = t =>
      /[·:]/.test(t) && /[+−]/.test(t)
        ? t.replace(/\d[\d\u00a0]*(?: [·:] \d[\d\u00a0]*)+/g, x => de(wert(x)))
        : de(wert(t));
    while (OP.test(s)) {
      s = /[([]/.test(s)
        ? s.replace(/[([]([^()[\]]+)[)\]]/g, (m, x) => {
            const y = schritt(x);
            return OP.test(y) ? m[0] + y + m.slice(-1) : y;
          })
        : schritt(s);
      L.push(s);
    }
    return L;
  }

  /* ---------- Multiplizieren ---------- */
  // zeilen: d Ziffer, nullen angehängte Nullen, w was in der Zeile steht, ende Spalte der letzten Ziffer
  function malweg(a, b) {
    const D = ziffern(b);
    const zeilen = [];
    D.forEach((d, i) => {
      if (d) zeilen.push({ d, nullen: 0, w: a * d, ende: lang(a) + 1 + i });
      else {
        const Zl = zeilen[zeilen.length - 1];
        Zl.nullen++;
        Zl.w *= 10;
        Zl.ende++;
      }
    });
    return { z: [a, b], a: a * b, zeilen, spalten: lang(a) + 1 + lang(b) };
  }

  // Was jede Zeile wirklich wert ist, für die Überträge beim Zusammenzählen
  const werte = W => W.zeilen.map(Zl => Zl.w * 10 ** (W.spalten - 1 - Zl.ende));

  // Überträge beim Malnehmen mit einer Ziffer: U[i] kommt bei der Stelle i dazu
  function uebertrag(a, d) {
    const U = [0];
    for (let i = 0; i < lang(a); i++) U.push(Math.floor((ziffer(a, i) * d + U[i]) / 10));
    return U;
  }

  function maltipp(W, s, n) {
    const [a, b] = W.z;
    const Zl = W.zeilen[s];
    // Die Zeilen zusammenzählen
    if (!Zl) {
      const i = falsch(W.a, n);
      const V = werte(W);
      const M = merk(V);
      const S = V.reduce((x, y) => x + ziffer(y, i), 0);
      if (M[i] && ziffer(n, i) == S % 10) return "Beim Zusammenzählen fehlt ein Übertrag.";
      return `Beim Zusammenzählen stimmt es bei den ${name(i)}n noch nicht.`;
    }
    const i = falsch(Zl.w, n);
    if (i < Zl.nullen)
      return `In der ${de(b)} steckt eine 0. ${de(a)} · 0 = 0, also schreibst du hier eine 0 hin.`;
    const k = i - Zl.nullen; // Stelle im 1. Faktor
    const U = uebertrag(a, Zl.d);
    const g = ziffer(n, i);
    if (k >= lang(a)) return "Ganz links fehlt noch der letzte Übertrag.";
    const p = ziffer(a, k) * Zl.d;
    if (U[k] && g == p % 10)
      return `${Zl.d} · ${ziffer(a, k)} = ${p}. Aber du hast dir noch ${U[k]} gemerkt, die ${U[k] == 1 ? "kommt" : "kommen"} dazu.`;
    return `Rechne noch einmal ${Zl.d} · ${ziffer(a, k)}${U[k] ? ` und zähle die gemerkte ${U[k]} dazu` : ""}.`;
  }

  /* ---------- Dividieren ---------- */
  function teilweg(a, d) {
    const A = ziffern(a);
    const schritte = [];
    let i = 0;
    let t = A[i++];
    while (t < d && i < A.length) t = t * 10 + A[i++];
    for (;;) {
      const q = Math.floor(t / d);
      const r = t - q * d;
      schritte.push({ t, q, p: q * d, r, ende: i - 1 });
      if (i == A.length) break;
      t = r * 10 + A[i++];
    }
    return { z: [a, d], a: Math.floor(a / d), rest: a % d, schritte };
  }

  function teiltipp(W, s, was, n) {
    const d = W.z[1];
    const S = W.schritte[s];
    if (was == "q") {
      if (!S.q)
        return `Die ${de(d)} passt nicht in die ${de(S.t)}. Dann kommt eine <b>0</b> ins Ergebnis${s < W.schritte.length - 1 ? ", und du holst die nächste Ziffer" : ""}.`;
      if (n > S.q) return `${n} · ${de(d)} = ${de(n * d)}, das ist mehr als ${de(S.t)}. Probier es kleiner.`;
      return `${n} · ${de(d)} = ${de(n * d)}. Dann bleiben noch ${de(S.t - n * d)} übrig, da passt die ${de(d)} noch einmal hinein.`;
    }
    if (was == "p") return `Rechne noch einmal ${S.q} · ${de(d)}.`;
    return `Rechne noch einmal ${de(S.t)} − ${de(S.p)}.`;
  }

  /* ---------- Bilder ---------- */
  // Alles steht in Kästchen wie im Heft. Zeile und Spalte zählen ab 1, ein Strich liegt unten in seiner Zeile.
  const kasten = (z, s, inhalt, k = "") =>
    `<span style="grid-area:${z}/${s}"${k ? ` class="${k}"` : ""}>${inhalt}</span>`;
  const strich = (z, von, bis, k = "") =>
    `<hr${k ? ` class="${k}"` : ""} style="grid-area:${z}/${von}/${z + 1}/${bis + 1}">`;
  // Zahl so hinschreiben, dass ihre letzte Ziffer in der Spalte ende steht
  const zahl = (z, ende, n, k) =>
    ziffern(n)
      .map((c, i, L) => kasten(z, ende - L.length + 1 + i, c, k))
      .join("");
  const rahmen = (n, zeilen, text, h, k = "") =>
    `<div class="ma-punktrechnung${k}" style="--n:${n};--z:${zeilen}" ${k ? "" : `role="img" aria-label="${text}"`}>${h}</div>`;

  // Mal: Spalte 1 ist für das Pluszeichen frei, die Spalten aus malweg stehen deshalb zwei weiter
  const V = 2;
  const malkopf = ([a, b], luecke) =>
    zahl(1, V + lang(a) - 1, a) +
    kasten(1, V + lang(a), "·", "op") +
    (luecke
      ? ziffern(b)
          .map((_, i) => kasten(1, V + lang(a) + 1 + i, "?", "ma-fragefeld"))
          .join("")
      : zahl(1, V + lang(a) + lang(b), b)) +
    strich(1, V, V + lang(a) + lang(b));

  // Überträge beim Zusammenzählen der Zeilen: [[Spalte, Ziffer], ...]
  const malmerk = W =>
    merk(werte(W))
      .map((m, i) => [V + W.spalten - 1 - i, m])
      .filter(([, m]) => m);

  function malbild(a, b, { leer = false, falsch: F, erg, merken = true, luecke = false } = {}) {
    const W = malweg(a, b);
    const e = erg ?? W.a;
    const text = luecke
      ? `${de(a)} mal eine unbekannte Zahl`
      : `${de(a)} mal ${de(b)}${leer ? "" : ` ist gleich ${de(e)}`}`;
    const L = F || W.zeilen.map(Zl => [Zl.w, Zl.ende]); // F: eigene Zeilen [[Zahl, Spalte der letzten Ziffer], ...]
    let h = malkopf(W.z, luecke);
    if (leer) return rahmen(W.spalten + 1, 1, text, h);
    if (L.length == 1) return rahmen(W.spalten + 1, 2, text, h + zahl(2, V + W.spalten - 1, e, "erg"));
    L.forEach(([n, ende], i) => {
      h += zahl(2 + i, V + ende, n) + (i == L.length - 1 ? kasten(2 + i, 1, "+", "op") : "");
    });
    let z = 2 + L.length;
    if (luecke) return rahmen(W.spalten + 1, z - 1, text, h + strich(z - 1, 1, V + W.spalten - 1));
    const M = F || !merken ? [] : malmerk(W);
    if (M.length) {
      h += M.map(([c, m]) => kasten(z, c, m, "klein")).join("");
      z++;
    }
    h += strich(z - 1, 1, V + W.spalten - 1) + zahl(z, V + W.spalten - 1, e, "erg");
    return rahmen(W.spalten + 1, z, text, h);
  }

  // Geteilt: Spalte 1 ist für das Minuszeichen frei, die Aufgabe steht ab Spalte 2
  const teilkopf = ([a, d]) =>
    zahl(1, lang(a) + 1, a) +
    kasten(1, lang(a) + 2, ":", "op") +
    zahl(1, lang(a) + 2 + lang(d), d) +
    kasten(1, lang(a) + 3 + lang(d), "=", "op");
  // Spalte der ersten Ziffer vom Ergebnis und Breite der ganzen Rechnung
  const teilerg = W => lang(W.z[0]) + lang(W.z[1]) + 4;
  const teilspalten = W => teilerg(W) - 1 + W.schritte.length + (W.rest ? 1 + lang(W.rest) : 0);

  // In welchen Zeilen stehen Produkt und Rest? Schritte mit q = 0 haben keine eigenen, da wandert nur die nächste
  // Ziffer herunter.
  function teilzeilen(W) {
    let r = 1;
    return W.schritte.map(S => {
      if (S.q) r += 2;
      return { p: r - 1, r };
    });
  }

  function teilbild(a, d, { bis = Infinity } = {}) {
    const W = teilweg(a, d);
    const Zn = teilzeilen(W);
    const A = ziffern(a);
    const q0 = teilerg(W);
    let h = teilkopf(W.z);
    W.schritte.slice(0, bis).forEach((S, i) => {
      const ende = S.ende + 2;
      h += kasten(1, q0 + i, S.q, "erg");
      if (S.q)
        h +=
          kasten(Zn[i].p, ende - lang(S.p), "−", "op") +
          zahl(Zn[i].p, ende, S.p) +
          strich(Zn[i].p, ende - lang(S.p), ende) +
          zahl(Zn[i].r, ende, S.r);
      if (i < W.schritte.length - 1) h += kasten(Zn[i].r, ende + 1, A[S.ende + 1], "geholt");
    });
    if (W.rest && bis >= W.schritte.length)
      h +=
        kasten(1, q0 + W.schritte.length, "R", "op") +
        zahl(1, q0 + W.schritte.length + lang(W.rest), W.rest, "erg");
    const text = `${de(a)} geteilt durch ${de(d)} ist gleich ${de(W.a)}${W.rest ? ` Rest ${W.rest}` : ""}`;
    return rahmen(teilspalten(W), Zn[Zn.length - 1].r, text, h);
  }

  /* ---------- Malkreuz ---------- */
  // x und y sind die zerlegten Faktoren. offen: ["1,1", ...] lässt Felder frei (Zeile, Spalte, 0 ist der Rand)
  function kreuz({ x, y, offen = [], feld }) {
    const s = L => L.reduce((a, b) => a + b, 0);
    const X = x.length > 1 ? [...x, s(x)] : x; // nur ein Teil braucht keine Randsumme
    const Y = y.length > 1 ? [...y, s(y)] : y;
    const zelle = (r, c) => {
      const rand = !r || !c;
      const unten = y.length > 1 && r == Y.length;
      const rechts = x.length > 1 && c == X.length;
      const n = !r ? X[c - 1] : !c ? Y[r - 1] : Y[r - 1] * X[c - 1];
      const k = rand
        ? unten || rechts
          ? "frei"
          : "rand"
        : unten && rechts
          ? "ganz"
          : unten || rechts
            ? "summe"
            : "";
      const offenes = offen.includes(`${r},${c}`);
      const innen = !r && !c ? "·" : k == "frei" ? "" : !offenes ? de(n) : feld ? feld(r, c, n) : "";
      return `<${rand ? "th" : "td"}${k ? ` class="${k}"` : ""}>${innen}</${rand ? "th" : "td"}>`;
    };
    return `<table class="ma-kreuz"><tbody>${reihe(Y.length + 1, r => `<tr>${reihe(X.length + 1, c => zelle(r, c)).join("")}</tr>`).join("")}</tbody></table>`;
  }

  /* ---------- Mauer, auf der malgenommen wird ---------- */
  function malMauer(unten) {
    const M = [unten];
    while (M[0].length > 1) M.unshift(M[0].slice(1).map((x, i) => M[0][i] * x));
    return M;
  }

  return {
    zeilen,
    malweg,
    werte,
    uebertrag,
    maltipp,
    teilweg,
    teiltipp,
    teilzeilen,
    teilerg,
    teilspalten,
    teilkopf,
    malkopf,
    malmerk,
    malbild,
    teilbild,
    kreuz,
    malMauer,
    ziffern,
    kasten,
    strich,
    rahmen,
    V,
  };
})();

if (typeof module != "undefined") module.exports = PUNKT;

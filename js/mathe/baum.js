/* Baumdiagramme: alle Möglichkeiten in einem Bild, jeder Weg bis zum Ende ist eine.

   Ein Baum ist eine Liste von Ästen { t: "Becher", k: [ … weitere Äste … ] }.
     BAUM.aus([["Becher", "Waffel"], ["Vanille", "Schoko"]])   jede Entscheidung mit jeder
     BAUM.ohne(["R", "G", "B"])                                jedes nur einmal, in allen Reihenfolgen
     BAUM.ohne(["1", "2", "3"], 2)                             dasselbe mit nur zwei Entscheidungen
     BAUM.wege(baum)                                           [["Becher", "Vanille"], ["Becher", "Schoko"], …]
     BAUM.svg(baum, { rot: 3, leer: "1,0" })                   das Bild. rot färbt den Weg mit dieser Nummer, leer macht
                                                               aus einem Ast ein Fragezeichen: 2. Ast, darunter der 1.
   Auf dem Handy wächst der Baum von links nach rechts, sonst von oben nach unten. In niedrigen Fenstern rücken die
   Reihen enger zusammen, und ein Baum mit drei Entscheidungen steht neben der Antwort (ma-baumhoch). */
const BAUM = (() => {
  const aus = ([S, ...rest]) => (S ? S.map(t => ({ t, k: aus(rest) })) : []);
  const ohne = (L, n = L.length) =>
    n
      ? L.map(t => ({
          t,
          k: ohne(
            L.filter(x => x != t),
            n - 1,
          ),
        }))
      : [];
  const wege = B => B.flatMap(({ t, k }) => (k.length ? wege(k).map(w => [t, ...w]) : [[t]]));

  const FARBEN = ["#8ed6f8", "#b7e39b", "#ffd98a", "#f9c2a0"]; // für jede Entscheidung eine
  const breit = t => Math.max(36, [...t].length * 12 + 20);

  function svg(baum, { rot = -1, leer = "", quer = innerWidth < 640 } = {}) {
    // Knoten sammeln: p ist der Platz in der Reihe der Enden, e die wievielte Entscheidung
    const K = [];
    let enden = 0;
    const setze = (L, e, eltern) =>
      L.map((o, i) => {
        const pfad = eltern ? `${eltern.pfad},${i}` : `${i}`;
        const k = { t: pfad == leer ? "?" : o.t, e, eltern, pfad };
        K.push(k);
        const unten = setze(o.k, e + 1, k);
        k.ende = unten.length ? -1 : enden;
        k.p = unten.length ? (unten[0].p + unten[unten.length - 1].p) / 2 : enden++;
        return k;
      });
    const oben = setze(baum, 0);
    for (let k = K.find(k => k.ende == rot); rot >= 0 && k; k = k.eltern) k.rot = true;

    const tief = Math.max(...K.map(k => k.e)) + 1;
    const spalte = Array.from({ length: tief }, (_, e) =>
      Math.max(...K.filter(k => k.e == e).map(k => breit(k.t))),
    );
    const mitte = (oben[0].p + oben[oben.length - 1].p) / 2;
    let W, H, start, ort, kante;
    if (quer) {
      const zeile = 37;
      const x = spalte.map((b, e) => 34 + spalte.slice(0, e).reduce((s, c) => s + c + 30, 0) + b / 2);
      [W, H] = [x[tief - 1] + spalte[tief - 1] / 2 + 6, enden * zeile + 4];
      ort = k => [x[k.e], (k.p + 0.5) * zeile + 2];
      start = [8, (mitte + 0.5) * zeile + 2];
      kante = ([x1, y1], [x2, y2], a, b) =>
        `M${x1 + (a ? breit(a.t) / 2 : 0)} ${y1}L${x2 - breit(b.t) / 2} ${y2}`;
    } else {
      // So weit auseinander, dass sich auch die langen Wörter in den oberen Reihen nicht berühren
      const platz = Math.max(
        ...spalte.map((b, e) => {
          const R = K.filter(k => k.e == e).map(k => k.p);
          const eng = Math.min(...R.slice(1).map((p, i) => p - R[i]), Infinity);
          return eng < Infinity ? (b + 10) / eng : 0;
        }),
        46,
      );
      const stufe = innerHeight < 720 ? 58 : 76;
      [W, H] = [Math.max(enden * platz, 180) + 8, tief * stufe + 4];
      const rand = (W - enden * platz) / 2;
      ort = k => [rand + (k.p + 0.5) * platz, (k.e + 1) * stufe - 16];
      start = [rand + (mitte + 0.5) * platz, 8];
      kante = ([x1, y1], [x2, y2], a) => `M${x1} ${y1 + (a ? 16 : 0)}L${x2} ${y2 - 16}`;
    }
    const r1 = n => Math.round(n * 10) / 10;
    const linie = k => {
      const d = kante(k.eltern ? ort(k.eltern) : start, ort(k), k.eltern, k);
      return `<path d="${d.replace(/\d+\.\d+/g, r1)}"${k.rot ? ' class="rot"' : ""}/>`;
    };
    const knoten = k => {
      const [x, y] = ort(k).map(r1);
      const b = breit(k.t);
      const art = [k.rot && "rot", k.t == "?" && "ma-fehlt"].filter(Boolean).join(" ");
      return `<g${art ? ` class="${art}"` : ""}><rect x="${r1(x - b / 2)}" y="${y - 16}" width="${b}" height="32" rx="16" style="fill:${FARBEN[k.e % 4]}"/><text x="${x}" y="${y + 7}">${k.t}</text></g>`;
    };
    // Erst die normalen Linien, dann die roten darüber
    const reihe = [...K].sort((a, b) => !!a.rot - !!b.rot);
    const weg = k => (k.eltern ? `${weg(k.eltern)} ${k.t}` : k.t);
    const name = K.filter(k => k.ende >= 0)
      .map(weg)
      .join(", ");
    return `<svg class="ma-baumdia${!quer && tief > 2 ? " ma-baumhoch" : ""}" viewBox="0 0 ${r1(W)} ${r1(H)}" style="width:${Math.round(W * 1.05)}px" role="img" aria-label="Baumdiagramm mit ${enden} Enden: ${name}"><circle cx="${r1(start[0])}" cy="${r1(start[1])}" r="6"/>${reihe.map(linie).join("")}${K.map(knoten).join("")}</svg>`;
  }

  return { aus, ohne, wege, svg, FARBEN };
})();

if (typeof module != "undefined") module.exports = BAUM;

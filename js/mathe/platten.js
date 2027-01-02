/* Platten: Rechtecke aus x²-Platten, Streifen und kleinen Einern, wie Plättchen zum Legen. Damit sieht man, warum
   (x + 3)(x + 2) = x² + 5x + 6 ist.

   PLATTEN.bild({ breit: { x: 1, 1: 3 }, hoch: { x: 1, 1: 2 } })     Rechteck (x + 3) mal (x + 2), zurück kommt ein SVG
     breit, hoch    wie viele Stücke x, y und 1 nebeneinander und untereinander liegen, in dieser Reihenfolge
     x, y           Längen zum Zeichnen, sonst 4,4 und 3,1. Mit einem Regler darf man sie ändern.
     masse          false: ohne Beschriftung am Rand. Sonst steht oben „x + 3“ in Stücken, links genauso.
     leer           (i, j, art) => true, wenn an dieser Stelle noch keine Platte liegt
     rot            (i, j, art) => true: diese Platte ist weggenommen, sie wird rot schraffiert
     breite, hoehe  größte Maße des Bildes in Bildpunkten
     namen          { x: "a", y: "b" }: andere Namen für die Längen
     text           Beschreibung für alle, die das Bild nicht sehen
   PLATTEN.haufen([["x²", 3], ["x", 2], ["1", 4]], opt)     einzelne Platten nebeneinander, zum Abzählen
   PLATTEN.art("x", "1")     "x": Name der Platte mit diesen Seiten
   PLATTEN.kreuz(["x", "3"], ["x", "2"], [["x²", "3x"], ["2x", "6"]])     Malkreuz für (x + 3)(x + 2) */
const PLATTEN = (() => {
  const ARTEN = {
    "x²": ["f-pxx", "x²"],
    "y²": ["f-pyy", "y²"],
    xy: ["f-pxy", "xy"],
    x: ["f-px", "x"],
    y: ["f-py", "y"],
    1: ["f-p1", "1"],
  };
  const art = (a, b) => (a == b ? (a == "1" ? "1" : a + "²") : a == "1" ? b : b == "1" ? a : "xy");
  const SORTEN = ["x", "y", "1"];
  const stuecke = o => SORTEN.flatMap(s => Array(o[s] || 0).fill(s));
  const r1 = n => Math.round(n * 10) / 10;
  const schrift = (x, y, t, s, k = "") =>
    `<text x="${r1(x)}" y="${r1(y + s * 0.35)}" font-size="${s}" class="mg-t ${k}">${t}</text>`;
  function platte(x, y, b, h, name, k = "", ohneText = false, nenne = t => t) {
    const f = ARTEN[name][0];
    const t = nenne(ARTEN[name][1]);
    const s = Math.min(22, Math.max(b, h) * 0.34, Math.min(b, h) * 0.72);
    return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(b)}" height="${r1(h)}" class="mp ${k || f}"/>${ohneText || s < 7 ? "" : schrift(x + b / 2, y + h / 2, t, r1(s), "t-platte")}`;
  }

  // Gleiche Stücke nebeneinander bekommen zusammen eine Klammer mit der Länge
  const gruppen = S => {
    const G = [];
    S.forEach((s, i) => (G.length && G[G.length - 1][0] == s ? (G[G.length - 1][2] = i) : G.push([s, i, i])));
    return G.map(([s, a, b]) => [s == "1" ? String(b - a + 1) : (b > a ? b - a + 1 : "") + s, a, b]);
  };

  function bild(o) {
    const {
      breit,
      hoch,
      x = 4.4,
      y = 3.1,
      breite = 440,
      hoehe = 300,
      masse = true,
      leer,
      rot,
      text = "",
      namen = {},
    } = o;
    const nenne = t => t.replace(/[xy]/g, c => namen[c] || c);
    const L = { x, y, 1: 1 };
    const [B, H] = [stuecke(breit), stuecke(hoch)];
    const weit = S => S.reduce((n, s) => n + L[s], 0);
    const rand = masse ? 34 : 4; // oben
    const links = masse ? 22 + 11 * Math.max(...gruppen(H).map(g => g[0].length)) : 4; // genug Platz für „2x“
    const [gb, gh] = [o.gb || weit(B), o.gh || weit(H)]; // gb, gh: fester Ausschnitt, auch wenn noch nicht alles daliegt
    const u = Math.min((breite - links - 6) / gb, (hoehe - rand - 6) / gh, o.u || 99);
    const W = Math.round(gb * u + links + 6);
    const V = Math.round(gh * u + rand + 6);
    const X = B.reduce((A, s) => [...A, A[A.length - 1] + L[s] * u], [links]);
    const Y = H.reduce((A, s) => [...A, A[A.length - 1] + L[s] * u], [rand]);
    let h = "";
    H.forEach((b, j) =>
      B.forEach((a, i) => {
        const n = art(a, b);
        const k = leer?.(i, j, n) ? "mp-leer" : rot?.(i, j, n) ? "mp-rot" : "";
        h += platte(X[i], Y[j], X[i + 1] - X[i], Y[j + 1] - Y[j], n, k, k == "mp-leer", nenne);
      }),
    );
    if (masse) {
      for (const [t, a, b] of gruppen(B)) {
        const [p, q] = [X[a] + 2, X[b + 1] - 2];
        h += `<path d="M${r1(p)} 27V21H${r1(q)}V27" class="mp-mass"/>${schrift((p + q) / 2, 10, nenne(t), 17, "t-ecke")}`;
      }
      for (const [t, a, b] of gruppen(H)) {
        const [p, q] = [Y[a] + 2, Y[b + 1] - 2];
        h += `<path d="M${links - 7} ${r1(p)}H${links - 13}V${r1(q)}H${links - 7}" class="mp-mass"/>${schrift((links - 15) / 2, (p + q) / 2, nenne(t), 17, "t-ecke")}`;
      }
    }
    return `<svg viewBox="0 0 ${W} ${V}" class="mg mp-bild" style="--mb:${W}px" role="img" aria-label="${text}">${h}</svg>`;
  }

  function haufen(L, { x = 3.6, y = 2.6, u = 15, breite = 440, text = "" } = {}) {
    const M = { x, y, 1: 1 };
    const seiten = n =>
      n[1] == "²" ? [n[0], n[0]] : n == "xy" ? ["x", "y"] : n == "1" ? ["1", "1"] : ["1", n];
    let [px, py, zeile] = [3, 3, 0];
    let h = "";
    let weit = 0;
    for (const [n, zahl] of L) {
      const [b, k] = seiten(n).map(s => M[s] * u);
      for (let i = 0; i < zahl; i++) {
        if (px + b > breite) [px, py, zeile] = [3, py + zeile + 9, 0];
        h += platte(px, py, b, k, n);
        zeile = Math.max(zeile, k);
        px += b + 7;
        weit = Math.max(weit, px);
      }
      px += 9;
    }
    return `<svg viewBox="0 0 ${Math.round(weit)} ${Math.round(py + zeile + 4)}" class="mg mp-bild" style="--mb:${Math.round(weit)}px" role="img" aria-label="${text || L.map(([n, k]) => `${k} Platten ${n}`).join(", ")}">${h}</svg>`;
  }

  // Malkreuz: oben und links die Faktoren, in den Feldern die Produkte. Ein Feld darf eine Lücke sein: "[[6x]]"
  const kreuz = (oben, links, felder) =>
    `<table class="mt-kreuz"><tbody><tr>${["·", ...oben].map(t => `<th>${t}</th>`).join("")}</tr>${links.map((l, i) => `<tr><th>${l}</th>${felder[i].map(t => `<td>${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

  return { bild, haufen, art, platte, kreuz };
})();

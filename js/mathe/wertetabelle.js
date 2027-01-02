/* Wertetabellen: als Zahlen und als Pfeile im Koordinatensystem, so wie im Buch. Jeder Pfeil beginnt auf der x-Achse und zeigt
   zum Termwert.

   WERTE.tabelle([0, 1, 2], [5, 2, 1], { name: "T(x)", mark: 2 })     zwei Zeilen, x oben. mark: diese Spalte ist hervorgehoben
   WERTE.pfeile([0, 1, 2], [5, 2, 1], { ... })                        Zeichnung als SVG
     kurve    Funktion, sie wird als feine Linie dazugezeichnet
     mark     dieses x ist rot
     von, bis, unten, oben      Ausschnitt, sonst passt er sich an
     breite, hoehe              größte Maße in Bildpunkten
     yk       Schrittweite der Zahlen an der y-Achse, sonst von selbst
     offen    (x) => true: Hier steht noch kein Pfeil
     text     Beschreibung für alle, die das Bild nicht sehen */
const WERTE = (() => {
  const de = n =>
    String(Math.round(n * 100) / 100)
      .replace(".", ",")
      .replace("-", "−");
  const r1 = n => Math.round(n * 10) / 10;

  const tabelle = (X, W, { name = "T(x)", mark } = {}) => {
    const zelle = (t, i, art) =>
      `<${art}${X[i] === mark ? ' class="mark"' : ""}>${typeof t == "number" ? de(t) : t}</${art}>`;
    return `<table class="mt-wt"><tbody><tr><th scope="row">x</th>${X.map((x, i) => zelle(x, i, "td")).join("")}</tr><tr><th scope="row">${name}</th>${W.map((w, i) => zelle(w, i, "td")).join("")}</tr></tbody></table>`;
  };

  function pfeile(X, W, o = {}) {
    const von = o.von ?? Math.min(0, ...X) - 1;
    const bis = o.bis ?? Math.max(0, ...X) + 1;
    const unten = o.unten ?? Math.min(0, ...W) - (Math.min(...W) < 0 ? 1 : 0);
    const oben = o.oben ?? Math.max(0, ...W) + 1;
    const { breite = 360, hoehe = 280 } = o;
    const ux = Math.min(44, (breite - 30) / (bis - von + 0.8));
    const uy = Math.min(ux, (hoehe - 46) / (oben - unten + 0.5));
    const [B, H] = [Math.round((bis - von + 0.8) * ux + 32), Math.round((oben - unten + 0.5) * uy + 46)];
    const px = x => r1(20 + (x - von) * ux);
    const py = y => r1(28 + (oben + 0.5 - y) * uy);
    const yk = o.yk || (uy > 16 ? 1 : uy > 9 ? 2 : 5);
    let h = "";
    for (let x = Math.ceil(von); x <= bis; x++)
      h += `<path d="M${px(x)} ${py(unten)}V${py(oben)}" class="mw-gitter"/>`;
    for (let y = Math.ceil(unten / yk) * yk; y <= oben; y += yk)
      h += `<path d="M${px(von)} ${py(y)}H${px(bis)}" class="mw-gitter"/>`;
    const spitze = (x, y, [a, b], k = "mw-achse") =>
      `<path d="M${x - a - b} ${y - b - a}L${x} ${y}L${x - a + b} ${y - b + a}" class="${k}"/>`;
    h += `<path d="M${px(von)} ${py(0)}H${px(bis) + ux * 0.6}" class="mw-achse"/>${spitze(r1(px(bis) + ux * 0.6), py(0), [7, 0])}`;
    h += `<path d="M${px(0)} ${py(unten)}V${py(oben) - 9}" class="mw-achse"/>${spitze(px(0), py(oben) - 9, [0, -7])}`;
    const t = (x, y, s, k = "") =>
      `<text x="${r1(x)}" y="${r1(y)}" font-size="15" class="mg-t ${k}">${s}</text>`;
    // Zeigt ein Pfeil nach unten, steht die Zahl über der Achse
    for (let x = Math.ceil(von); x <= bis; x++)
      if (x) h += t(px(x), py(0) + (W[X.indexOf(x)] < 0 && !o.offen?.(x) ? -7 : 18), de(x));
    for (let y = Math.ceil(unten / yk) * yk; y <= oben; y += yk) if (y) h += t(px(0) - 13, py(y) + 5, de(y));
    h +=
      t(px(bis) + ux * 0.6, py(0) + 18, "x") +
      t(Math.max(4, px(0) - 14), py(oben) - 15, o.name || "T(x)", "mw-links");
    if (o.kurve) {
      const P = [];
      for (let i = 0; i <= 120; i++) {
        const x = von + ((bis - von) * i) / 120;
        const y = o.kurve(x);
        if (y <= oben + 0.3 && y >= unten - 0.3) P.push(`${px(x)} ${py(y)}`);
      }
      h += `<path d="M${P.join("L")}" class="mw-kurve"/>`;
    }
    X.forEach((x, i) => {
      if (o.offen?.(x)) return;
      const w = W[i];
      if (w > oben + 0.3 || w < unten - 0.3) return;
      const k = `mw-pfeil${x === o.mark ? " rot" : ""}`;
      const [a, b] = [py(0), py(w)];
      h +=
        Math.abs(a - b) < 4
          ? `<circle cx="${px(x)}" cy="${a}" r="5" class="${k} punkt"/>`
          : `<path d="M${px(x)} ${a}V${b}" class="${k}"/>${spitze(px(x), b, [0, a > b ? -6 : 6], k)}`;
    });
    return `<svg viewBox="0 0 ${B} ${H}" class="mg mp-bild mw" style="--mb:${B}px" role="img" aria-label="${o.text || `Wertetabelle als Pfeile: ${X.map((x, i) => `bei ${de(x)} der Wert ${de(W[i])}`).join(", ")}`}">${h}</svg>`;
  }

  return { tabelle, pfeile, de };
})();

if (typeof module != "undefined") module.exports = WERTE;

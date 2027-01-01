/* Viele Dinge streuen und mit einem Zählgitter zeichnen, für das Schätzen.

   RASTER.streue(n, spalten, zeilen, dichte)   liefert { P, F, spalten, zeilen, W, H }
     P         Punkte [[x, y], ...], mit Abstand zueinander und zu den Gitterlinien
     F         wie viele in jedem Feld liegen, Reihe für Reihe
     dichte    dichte(x, y) zwischen 0 und 1 sagt, wie voll es dort ist. x und y gehen von 0 bis 1.

   RASTER.bild(B, { gitter, gelb, vogel, tippen })   Zeichnung als Text
     gitter    [spalten, zeilen] oder false, ohne Angabe das Gitter aus B
     gelb      Nummer des Felds, das gelb ist
     vogel     true zeichnet Vögel am Himmel statt Punkte im Sand
     tippen    true macht jedes Feld zu einem Knopf mit data-f */
const RASTER = (() => {
  function streue(n, spalten, zeilen, dichte = () => 1, { W = 640, H = 320, abstand = 17 } = {}) {
    const P = [];
    const [b, h] = [W / spalten, H / zeilen];
    const rand = (v, s) => Math.min(v % s, s - (v % s));
    for (let versuch = 0; P.length < n && versuch < 60000; versuch++) {
      const x = 8 + Math.random() * (W - 16);
      const y = 8 + Math.random() * (H - 16);
      if (rand(x, b) < 7.5 || rand(y, h) < 7.5 || Math.random() > dichte(x / W, y / H)) continue;
      if (P.some(([a, c]) => Math.hypot(a - x, c - y) < abstand)) continue;
      P.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
    }
    const F = Array(spalten * zeilen).fill(0);
    P.forEach(([x, y]) => F[Math.floor(y / h) * spalten + Math.floor(x / b)]++);
    return { P, F, spalten, zeilen, W, H };
  }

  function bild(B, { gitter, gelb = -1, vogel, tippen } = {}) {
    const { P, W, H } = B;
    const [s, z] = gitter || [B.spalten, B.zeilen];
    const [b, h] = [W / s, H / z];
    const feld = (i, mehr) =>
      `<rect x="${(i % s) * b}" y="${Math.floor(i / s) * h}" width="${b}" height="${h}" ${mehr}/>`;
    let linien = "";
    for (let i = 1; i < s; i++) linien += `M${Math.round(i * b * 10) / 10} 0V${H}`;
    for (let i = 1; i < z; i++) linien += `M0 ${Math.round(i * h * 10) / 10}H${W}`;
    const ding = ([x, y]) =>
      vogel
        ? `<path class="vogel" d="M${x - 8} ${y - 3}q4 -4 8 3q4 -7 8 -3"/>`
        : `<circle cx="${x}" cy="${y}" r="5.6"/>`;
    const knoepfe = tippen
      ? Array.from({ length: s * z }, (_, i) =>
          feld(i, `class="feld" data-f="${i}" role="button" tabindex="0" aria-label="Feld ${i + 1}"`),
        ).join("")
      : "";
    return `<svg class="ma-gitter${vogel ? " himmel" : ""}" viewBox="-3 -3 ${W + 6} ${H + 6}" role="${tippen ? "group" : "img"}" aria-label="${vogel ? "Ein Vogelschwarm" : "Viele Punkte"}${gitter === false ? "" : `, darüber ein Gitter mit ${s * z} Feldern`}"><rect width="${W}" height="${H}" rx="4" class="grund"/>${gelb >= 0 ? feld(gelb, 'fill="#ffe14d"') : ""}${P.map(ding).join("")}${gitter === false ? "" : `<path class="linien" d="${linien}"/>`}<rect width="${W}" height="${H}" rx="4" class="rand"/>${knoepfe}</svg>`;
  }

  return { streue, bild };
})();

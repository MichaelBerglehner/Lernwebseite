/* KI-Labor: Hunde zeichnen. KI.hund(merkmale) gibt ein SVG zurück, von der Seite, der Kopf schaut nach rechts.
   Für die Baumschule reichen die Merkmale auf den Karten, für den Bilderkenner gibt es Rassen mit kleinen Unterschieden */
KI.FELL = ["#b9763f", "#e2b06a", "#8d6a4f", "#6f7a84", "#d9a566", "#a85c32", "#f0d9ae", "#57493f"];
KI.hund = (m = {}) => {
  const o = {
    laenge: 54, // Rumpf
    dicke: 25,
    bein: m.beine == "kurz" ? 12 : 27,
    farbe: "#b9763f",
    bauch: "",
    maske: "", // Farbe der Schnauze
    schnauze: 15,
    kopf: 15,
    ohren: "schlapp",
    schwanz: "gerade",
    fell: "glatt",
    ...m,
  };
  const S = 'stroke="#1b1210" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  const weg = (d, f, mehr = "") => `<path d="${d}" fill="${f}" ${S} ${mehr}/>`;
  const dunkel = KI.mische(o.farbe, "#000000", 0.28);
  const hell = KI.mische(o.farbe, "#ffffff", 0.35);
  const x1 = 60 - o.laenge / 2,
    x2 = 60 + o.laenge / 2;
  const unten = 104; // Boden
  const ub = unten - o.bein, // Unterkante Bauch
    ob = ub - o.dicke;
  const locken = (x, y, r, f = o.farbe) => {
    const n = 9;
    let d = "";
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * 2 * Math.PI;
      const [px, py] = [x + r * Math.cos(a), y + r * Math.sin(a)];
      d += i
        ? `A${(r * 0.42).toFixed(1)} ${(r * 0.42).toFixed(1)} 0 0 1 ${px.toFixed(1)} ${py.toFixed(1)}`
        : `M${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    return weg(d + "Z", f);
  };
  // Zotteliger Rand unten an einer Linie
  const fransen = (a, b, y, h, f) => {
    const n = Math.max(3, Math.round((b - a) / 7));
    let d = `M${a} ${y - 5}`;
    for (let i = 0; i < n; i++) {
      const l = (b - a) / n;
      d += `L${(a + l * (i + 0.5)).toFixed(1)} ${y + h}L${(a + l * (i + 1)).toFixed(1)} ${y}`;
    }
    return weg(d + `V${y - 5}Z`, f);
  };
  let s = "";
  // Schwanz
  const sy = ob + 7;
  const strich = (d, b) =>
    `<path d="${d}" fill="none" stroke="#1b1210" stroke-width="${b + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.schwanzfarbe || o.farbe}" stroke-width="${b}" stroke-linecap="round"/>`;
  if (o.schwanz == "ringel")
    s += strich(
      `M${x1 + 4} ${sy}C${x1 - 12} ${sy - 2} ${x1 - 14} ${sy - 20} ${x1 - 3} ${sy - 20}C${x1 + 6} ${sy - 20} ${x1 + 5} ${sy - 9} ${x1 - 3} ${sy - 10}`,
      4.5,
    );
  else if (o.schwanz == "buschig")
    s += weg(
      `M${x1 + 6} ${sy - 2}C${x1 - 16} ${sy - 4} ${x1 - 24} ${sy + 12} ${x1 - 19} ${sy + 34}C${x1 - 8} ${sy + 30} ${x1 - 2} ${sy + 16} ${x1 + 6} ${sy + 10}Z`,
      o.schwanzfarbe || o.farbe,
    );
  else if (o.schwanz == "kringel")
    s += weg(
      `M${x1 + 8} ${sy + 4}C${x1 - 12} ${sy + 2} ${x1 - 16} ${sy - 26} ${x1 + 6} ${sy - 24}C${x1 + 16} ${sy - 20} ${x1 + 8} ${sy - 10} ${x1 + 2} ${sy - 11}C${x1 + 1} ${sy - 7} ${x1 + 5} ${sy - 5} ${x1 + 9} ${sy - 4}Z`,
      o.schwanzfarbe || o.farbe,
    );
  else s += strich(`M${x1 + 4} ${sy}C${x1 - 8} ${sy - 4} ${x1 - 10} ${sy - 14} ${x1 - 12} ${sy - 24}`, 4.5);
  if (o.pompon) s += locken(x1 - 11, sy - 24, 8);
  // Hintere Beine dunkler
  const bein = (x, f) =>
    `<rect x="${x - 4.5}" y="${ub - 8}" width="9" height="${o.bein + 8}" rx="4" fill="${f}" ${S}/>` +
    (o.pompon ? locken(x, unten - 7, 8, f) : "");
  s += bein(x1 + 15, dunkel) + bein(x2 - 6, dunkel);
  // Hals, Rumpf, vordere Beine
  const kx = x2 + 9,
    ky = ob - 9;
  s += weg(`M${x2 - 16} ${ob + 4}L${kx - 8} ${ky - 2}L${kx + 6} ${ky + 12}L${x2 + 1} ${ob + 20}Z`, o.farbe);
  if (o.fell == "zottelig") s += fransen(x1 + 3, x2 - 2, ub, 8, o.farbe);
  s += `<rect x="${x1}" y="${ob}" width="${o.laenge}" height="${o.dicke}" rx="${Math.min(12, o.dicke / 2)}" fill="${o.farbe}" ${S}/>`;
  s += `<path d="M${x2 - 14} ${ob + 6}L${kx - 6} ${ky + 1}L${kx + 2} ${ky + 9}L${x2 - 3} ${ob + 15}Z" fill="${o.farbe}"/>`;
  if (o.bauch)
    s += `<path d="M${x1 + 8} ${ub - 2}C${x1 + 16} ${ub - 12} ${x2 - 12} ${ub - 12} ${x2 - 4} ${ub - 4}L${x2 - 6} ${ub - 1.5}H${x1 + 9}Z" fill="${o.bauch}"/>`;
  if (o.flecken)
    s += [
      [0.24, 0.36, 7, 6],
      [0.55, 0.58, 8, 5.5],
      [0.8, 0.28, 5, 4],
    ]
      .map(
        ([a, b, c, d]) =>
          `<ellipse cx="${x1 + o.laenge * a}" cy="${ob + o.dicke * b}" rx="${c}" ry="${d}" fill="${o.fleckfarbe || KI.mische(o.farbe, "#2a1a12", 0.72)}"/>`,
      )
      .join("");
  if (o.fell == "zottelig")
    s += [0.2, 0.42, 0.64, 0.84]
      .map(
        a =>
          `<path d="M${x1 + o.laenge * a - 4} ${ob + 7}l4 7l4 -6" fill="none" stroke="${dunkel}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
      )
      .join("");
  s += bein(x1 + 7, o.pfote || o.farbe) + bein(x2 - 14, o.pfote || o.farbe);
  if (o.pompon) s += locken(x2 - 6, ob + 11, 14) + locken(x1 + 9, ob + 12, 12);
  if (o.halsband)
    s += `<path d="M${x2 - 7} ${ob - 3}L${x2 + 6} ${ob + 12}" stroke="#1b1210" stroke-width="9" stroke-linecap="round"/><path d="M${x2 - 7} ${ob - 3}L${x2 + 6} ${ob + 12}" stroke="#e03131" stroke-width="5" stroke-linecap="round"/><circle cx="${x2 + 6}" cy="${ob + 16}" r="3.4" fill="#ffd21f" ${S}/>`;
  // Kopf
  const ohrf = o.ohrfarbe || dunkel;
  if (o.ohren == "steh")
    s +=
      weg(`M${kx - 9} ${ky - 8}L${kx - 10} ${ky - 27}L${kx + 1} ${ky - 14}Z`, ohrf) +
      weg(`M${kx - 1} ${ky - 11}L${kx + 2} ${ky - 29}L${kx + 10} ${ky - 11}Z`, ohrf);
  const sl = o.schnauze;
  s += weg(
    `M${kx + 6} ${ky - 5}H${kx + 8 + sl}C${kx + 13 + sl} ${ky - 4} ${kx + 13 + sl} ${ky + 9} ${kx + 7 + sl} ${ky + 9}H${kx + 4}Z`,
    o.maske || hell,
  );
  s += `<circle cx="${kx}" cy="${ky}" r="${o.kopf - 1}" fill="${o.farbe}" ${S}/>`;
  if (o.gesicht)
    s += `<path d="M${kx + 12} ${ky - 6}C${kx + 4} ${ky - 9} ${kx - 2} ${ky + 2} ${kx + 2} ${ky + 12}C${kx + 8} ${ky + 13} ${kx + 13} ${ky + 7} ${kx + 13} ${ky - 2}Z" fill="${o.gesicht}"/>`;
  s += `<path d="M${kx + 11} ${ky - 3.5}H${kx + 7 + sl}C${kx + 11 + sl} ${ky - 3} ${kx + 11 + sl} ${ky + 7.5} ${kx + 6 + sl} ${ky + 7.5}H${kx + 9}Z" fill="${o.maske || hell}"/>`;
  s += `<ellipse cx="${kx + 9 + sl}" cy="${ky - 3}" rx="3.800" ry="3.300" fill="#1b1210"/><path d="M${kx + 7 + sl} ${ky + 4}Q${kx + 3 + sl} ${ky + 7} ${kx + sl - 2} ${ky + 4}" fill="none" stroke="#1b1210" stroke-width="2" stroke-linecap="round"/>`;
  s += `<circle cx="${kx + 4}" cy="${ky - 4}" r="${o.auge ? 3.6 : 2.7}" fill="${o.auge || "#1b1210"}" ${o.auge ? 'stroke="#1b1210" stroke-width="1.500"' : ""}/>${o.auge ? `<circle cx="${kx + 4.4}" cy="${ky - 4}" r="1.500" fill="#1b1210"/>` : `<circle cx="${kx + 4.8}" cy="${ky - 5}" r=".9" fill="#fff"/>`}`;
  const ox = kx - (o.kopf - 15) * 2; // Bei großen Köpfen sitzt das Ohr weiter hinten
  if (o.ohren == "schlapp")
    s += weg(
      `M${ox - 8} ${ky - 12}C${ox - 18} ${ky - 8} ${ox - 16} ${ky + 14} ${ox - 7} ${ky + 15}C${ox - 1} ${ky + 12} ${ox - 1} ${ky - 2} ${ox - 2} ${ky - 11}Z`,
      ohrf,
    );
  if (o.fell == "zottelig")
    s += weg(
      `M${kx - 7} ${ky - 12}L${kx - 5} ${ky - 19}L${kx} ${ky - 14}L${kx + 4} ${ky - 20}L${kx + 7} ${ky - 12}L${kx + 9} ${ky - 7}L${kx + 2} ${ky - 9}Z`,
      o.farbe,
    );
  if (o.pompon) s += locken(kx - 1, ky - 13, 11) + locken(kx - 9, ky + 5, 9, ohrf);
  return s;
};
// Zwei Farben mischen, t: Anteil der zweiten
KI.mische = (a, b, t) => {
  const z = f => [1, 3, 5].map(i => parseInt(f.slice(i, i + 2), 16));
  const [A, B] = [z(a), z(b)];
  return (
    "#" +
    A.map((x, i) =>
      Math.round(x + (B[i] - x) * t)
        .toString(16)
        .padStart(2, "0"),
    ).join("")
  );
};
KI.hundebild = (m, mehr = "") =>
  `<svg viewBox="12 14 112 96" class="ki-hund" ${mehr} role="img" aria-label="${m.name || "Hund"}">${KI.hund(m)}</svg>`;

/* Rassen für den Bilderkenner. KI.rasse("dackel", zufall) gibt immer wieder einen anderen Hund derselben Rasse */
KI.RASSEN = {
  dackel: z => ({
    laenge: 62 + z() * 8,
    dicke: 20 + z() * 3,
    bein: 10 + z() * 3,
    schnauze: 17 + z() * 4,
    kopf: 13.5,
    ohren: "schlapp",
    schwanz: "gerade",
    farbe: KI.waehle(["#9a4f22", "#7d3f1a", "#a85c32", "#4a2f22"], z),
  }),
  pudel: z => {
    const f = KI.waehle(["#f4efe6", "#8c8f98", "#d8a878", "#4b4f5c"], z);
    return {
      laenge: 44 + z() * 5,
      dicke: 19,
      bein: 29 + z() * 4,
      schnauze: 14 + z() * 3,
      kopf: 13,
      ohren: "",
      schwanz: "gerade",
      pompon: true,
      farbe: f,
      maske: f,
      ohrfarbe: KI.mische(f, "#000000", 0.12),
    };
  },
  mops: z => ({
    laenge: 46 + z() * 5,
    dicke: 30 + z() * 3,
    bein: 14 + z() * 3,
    schnauze: 4 + z() * 2,
    kopf: 18,
    ohren: "schlapp",
    schwanz: "ringel",
    farbe: KI.waehle(["#e6c38c", "#dcb478", "#efd3a2"], z),
    maske: "#2e2624",
    gesicht: "#3a302d",
    auge: "#f3e6d2",
    ohrfarbe: "#2e2624",
  }),
  husky: z => ({
    laenge: 54 + z() * 5,
    dicke: 25,
    bein: 24 + z() * 4,
    schnauze: 12 + z() * 3,
    kopf: 14.5,
    ohren: "steh",
    schwanz: "kringel",
    farbe: KI.waehle(["#7f8a94", "#6d7780", "#8f989f"], z),
    bauch: "#ffffff",
    pfote: "#f4f6f7",
    maske: "#ffffff",
    gesicht: "#ffffff",
    auge: "#7cc8ee",
  }),
  wolf: z => ({
    laenge: 56 + z() * 5,
    dicke: 25,
    bein: 26 + z() * 4,
    schnauze: 14 + z() * 3,
    kopf: 14.5,
    ohren: "steh",
    schwanz: "buschig",
    farbe: KI.waehle(["#857d74", "#776f68", "#938a80"], z),
    bauch: "#cfc8bd",
    maske: "#d8d2c8",
    gesicht: "#cfc8bd",
    auge: "#e0a92e",
  }),
};
KI.GRUND = {
  wiese: z =>
    `<rect width="128" height="128" fill="${KI.waehle(["#cfeaf7", "#bfe3f2", "#dcf0f8"], z)}"/><path d="M0 ${(78 + z() * 8).toFixed(0)}Q64 ${(70 + z() * 12).toFixed(0)} 128 ${(78 + z() * 8).toFixed(0)}V128H0Z" fill="${KI.waehle(["#8cc63f", "#79b53a", "#9bd055"], z)}"/>`,
  schnee: z =>
    `<rect width="128" height="128" fill="${KI.waehle(["#b9d3e6", "#a9c6dc", "#c8dcea"], z)}"/><path d="M0 ${(72 + z() * 8).toFixed(0)}Q64 ${(62 + z() * 14).toFixed(0)} 128 ${(72 + z() * 8).toFixed(0)}V128H0Z" fill="#fbfdff"/>${Array.from({ length: 12 }, () => `<circle cx="${(z() * 128).toFixed(0)}" cy="${(z() * 68).toFixed(0)}" r="2.200" fill="#fff"/>`).join("")}`,
  zimmer: z =>
    `<rect width="128" height="128" fill="${KI.waehle(["#f5e3c4", "#e9d6ec", "#d5e6e0", "#f6d9cf"], z)}"/><path d="M0 92H128V128H0Z" fill="${KI.waehle(["#b98a5a", "#a9774a", "#c79c6e"], z)}"/>`,
};
// Ein ganzes Bild, 128 mal 128: Rasse, Hintergrund, jedes Mal ein wenig anders. spiegel: nach links schauen
KI.hundefoto = (rasse, grund = "wiese", z = Math.random) => {
  const g = KI.GRUND[grund](z);
  const m = KI.RASSEN[rasse](z);
  const k = 0.8 + z() * 0.14;
  const spiegel = z() < 0.5;
  const dx = (z() - 0.5) * 10,
    dy = (z() - 0.5) * 6;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">${g}<g transform="translate(${(64 + dx).toFixed(1)} ${(66 + dy).toFixed(1)}) scale(${((spiegel ? -1 : 1) * k).toFixed(3)} ${k.toFixed(3)}) translate(-67 -66)">${KI.hund(m)}</g></svg>`;
};

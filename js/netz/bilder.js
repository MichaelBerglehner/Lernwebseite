/* Netzlabor, Teil 5: Bilder der Geräte, gezeichnet mit der Mitte bei 0|0 und etwa 90 breit.
   NETZ.bild("laptop", { an: true, wer: "ada" }). wer setzt ein Gesicht aus bilder/netz auf den Bildschirm. */
{
  const VERSION =
    typeof document == "undefined" ? "" : (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const stelle = n =>
    (typeof NETZSTAND != "undefined" && NETZSTAND.bild?.(n)) || `bilder/netz/${n}.svg${VERSION}`;
  const S = 'stroke="#11181b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const gesicht = (o, x, y, b) =>
    o.wer && o.an !== false
      ? `<image href="${stelle("kopf-" + o.wer)}" x="${x - b / 2}" y="${y - b / 2}" width="${b}" height="${b}"/>`
      : "";
  const schirm = o => (o.an === false ? "#4a5a63" : "#d8f3ff");
  const led = (x, y, an = true, f = "#3ddc4b") =>
    `<circle cx="${x}" cy="${y}" r="3" fill="${an ? f : "#6b7a82"}"/>`;
  const B = {
    pc: o => `<path d="M24-30h18a4 4 0 0 1 4 4v54a4 4 0 0 1-4 4H24z" fill="#8fa3ad" ${S}/><path d="M31-20h9M31-12h9" ${S} stroke-width="3"/>${led(37, 20, o.an !== false)}
      <path d="M-22 16h18l4 14h-26z" fill="#b9c7ce" ${S}/><rect x="-46" y="-36" width="66" height="52" rx="6" fill="#33444e" ${S}/><rect x="-40" y="-30" width="54" height="40" rx="3" fill="${schirm(o)}"/>${gesicht(o, -13, -10, 40)}<path d="M-32 32h38" ${S} stroke-width="5"/>`,
    laptop: o =>
      `<path d="M-36-36h72a5 5 0 0 1 5 5v43h-82v-43a5 5 0 0 1 5-5z" fill="#33444e" ${S}/><rect x="-35" y="-30" width="70" height="38" rx="3" fill="${schirm(o)}"/>${gesicht(o, 0, -11, 38)}<path d="M-41 12h82l10 17a3 3 0 0 1-3 4h-96a3 3 0 0 1-3-4z" fill="#b9c7ce" ${S}/><path d="M-32 18h64M-36 24h72" stroke="#5b6b75" stroke-width="3" stroke-dasharray="5 3"/>`,
    tablet: o =>
      `<rect x="-36" y="-28" width="72" height="56" rx="8" fill="#33444e" ${S}/><rect x="-29" y="-22" width="58" height="44" rx="3" fill="${schirm(o)}"/>${gesicht(o, 0, 0, 42)}`,
    handy: o =>
      `<rect x="-20" y="-36" width="40" height="70" rx="8" fill="#33444e" ${S}/><rect x="-15" y="-29" width="30" height="50" rx="3" fill="${schirm(o)}"/>${gesicht(o, 0, -4, 30)}<circle cx="0" cy="27" r="2.5" fill="#d8f3ff"/>`,
    server: o =>
      `<rect x="-28" y="-40" width="56" height="76" rx="6" fill="#4b6b7a" ${S}/>${[-30, -10, 10].map(y => `<rect x="-20" y="${y}" width="40" height="14" rx="3" fill="#cfdde3" ${S} stroke-width="3"/>${led(13, y + 7, o.an !== false)}<path d="M-14 ${y + 7}h16" stroke="#5b6b75" stroke-width="3"/>`).join("")}${o.wer ? `<g transform="translate(-30 -34)"><circle r="19" fill="#fff" ${S} stroke-width="3"/>${gesicht({ ...o, an: true }, 0, 0, 32)}</g>` : ""}`,
    drucker: o =>
      `<path d="M-22-36h44v24h-44z" fill="#fff" ${S}/><path d="M-14-28h28M-14-20h20" stroke="#8fa3ad" stroke-width="3"/><rect x="-40" y="-14" width="80" height="36" rx="7" fill="#8fa3ad" ${S}/><path d="M-26 8h52l5 24h-62z" fill="#fff" ${S}/><path d="M-18 17h34M-19 24h26" stroke="#8fa3ad" stroke-width="3"/>${led(29, -4, o.an !== false)}`,
    // Die Pfeile auf Switch und Router sehen aus wie auf Netzplänen
    switch: o =>
      `<path d="M-46-10 -34-28h68l12 18z" fill="#7fd0ee" ${S}/><path d="M-22-14l-8-5 8-5M-28-19h18M22-14l8-5-8-5M28-19H10" fill="none" ${S} stroke-width="3"/><rect x="-46" y="-10" width="92" height="30" rx="4" fill="#1d7ca1" ${S}/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${-39 + i * 10}" y="2" width="7" height="9" fill="#0d2b38"/>${led(-35.5 + i * 10, -4, o.ports ? o.ports[i] : false)}`).join("")}${o.wer ? `<g transform="translate(0 -36)"><circle r="17" fill="#fff" ${S} stroke-width="3"/>${gesicht({ ...o, an: true }, 0, 0, 29)}</g>` : ""}`,
    hub: o =>
      `<path d="M-46-10 -34-28h68l12 18z" fill="#f6d58a" ${S}/><path d="M-14-19h28m-6-6 7 6-7 6M-20-19h.1" fill="none" ${S} stroke-width="3"/><rect x="-46" y="-10" width="92" height="30" rx="4" fill="#c98a1b" ${S}/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${-39 + i * 10}" y="2" width="7" height="9" fill="#4a3108"/>${led(-35.5 + i * 10, -4, o.ports ? o.ports[i] : false)}`).join("")}`,
    router: o =>
      `<path d="M-42-10v18c0 11 19 20 42 20s42-9 42-20v-18z" fill="#a5140d" ${S}/><ellipse cy="-10" rx="42" ry="20" fill="#f08a80" ${S}/><path d="M-26-10h15m-5-5 6 5-6 5M26-10H11m5-5-6 5 6 5M0-16v-11m-5 4 5-5 5 5M0-4V7m-5-4 5 5 5-5" fill="none" ${S} stroke-width="3"/>${[0, 1, 2, 3].map(i => led(-15 + i * 10, 17, o.ports ? o.ports[i] : false)).join("")}${o.wer ? `<g transform="translate(-36 -30)"><circle r="18" fill="#fff" ${S} stroke-width="3"/>${gesicht({ ...o, an: true }, 0, 0, 31)}</g>` : ""}`,
    ap: o =>
      `<path d="M-34 20c0-22 14-32 34-32s34 10 34 32z" fill="#3aa01e" ${S}/><path d="M-40 20h80v9h-80z" fill="#cfe8c4" ${S}/>${led(0, 8, o.an !== false)}<path d="M-9-20a13 13 0 0 1 18 0M-18-29a26 26 0 0 1 36 0M-27-38a39 39 0 0 1 54 0" fill="none" ${S} stroke="${o.an === false ? "#9aa9b0" : "#11181b"}"/>${o.wer ? `<g transform="translate(-36 4)"><circle r="17" fill="#fff" ${S} stroke-width="3"/>${gesicht({ ...o, an: true }, 0, 0, 29)}</g>` : ""}`,
  };
  NETZ.bild = (art, o = {}) => B[art](o);
  NETZ.symbol = (art, o) =>
    `<svg class="nl-sym" viewBox="${o?.wer ? "-58 -56 112 98" : "-54 -46 108 92"}" aria-hidden="true">${B[art](o || { ports: [1, 1, 0, 0, 0, 0, 0, 0] })}</svg>`;
}

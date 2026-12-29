/* So sieht der Ardubot aus: von vorne für die Übersicht und den Führerschein, von oben für die Arena.
   Ohren und Farbe sucht man sich im Führerschein aus (fuehrerschein.js). */
const ARDUBOT_BILD = (() => {
  const S = "#11181b";
  const HOLZ = "#eed6a4";
  const KANTE = "#8a6334";
  const wahl = { ohren: "keine", farbe: "#e8483b" };
  const FARBEN = ["#e8483b", "#ff9a2e", "#ffd21f", "#5fb34a", "#3f9fe0", "#8e5bd6", "#f58ab8", "#5a666c"];
  // Ohren von vorne: Der Kopf ist bei (0, -84) am höchsten. Rechts und links werden gespiegelt
  const OHREN = {
    keine: { name: "ohne", vorne: () => "", oben: () => "" },
    hase: {
      name: "Hase",
      vorne: f =>
        `<path d="M-30-72Q-54-120-40-150Q-20-158-16-122L-12-80Z" fill="${f}"/><path d="M-30-86Q-40-118-34-138Q-24-136-22-90Z" fill="#fff" fill-opacity=".55" stroke="none"/>`,
      oben: f => `<path d="M16-6Q-6-10-24-22Q-26-12-10-3L14 0Z" fill="${f}"/>`,
    },
    fuchs: {
      name: "Fuchs",
      vorne: f =>
        `<path d="M-48-52L-52-112L-10-80Z" fill="${f}"/><path d="M-43-68L-45-96L-24-81Z" fill="#fff" fill-opacity=".6" stroke="none"/>`,
      oben: f => `<path d="M18-20L-4-26L10-6Z" fill="${f}"/>`,
    },
    baer: {
      name: "Bär",
      vorne: f =>
        `<circle cx="-40" cy="-76" r="21" fill="${f}"/><circle cx="-40" cy="-76" r="11" fill="#fff" fill-opacity=".5" stroke="none"/>`,
      oben: f => `<circle cx="8" cy="-17" r="8" fill="${f}"/>`,
    },
    igel: {
      name: "Igel",
      vorne: f =>
        `<path d="M-58-30L-84-44L-60-54L-76-82L-46-74L-50-106L-24-88L-18-120L0-92V-60Z" fill="${f}"/>`,
      oben: f => `<path d="M18-22L-2-32L4-20L-14-22L-2-12L-20-8L-4 0H16Z" fill="${f}"/>`,
    },
    hirsch: {
      name: "Hirsch",
      vorne: f =>
        `<path d="M-20-78Q-26-104-50-116M-38-108L-34-134M-48-115L-72-112M-30-98L-52-94" stroke="${S}" stroke-width="14" fill="none"/><path d="M-20-78Q-26-104-50-116M-38-108L-34-134M-48-115L-72-112M-30-98L-52-94" stroke="${f}" stroke-width="7.5" fill="none"/>`,
      oben: f =>
        `<path d="M14-6L-8-16L-22-14M-8-16L-12-28" stroke="${S}" stroke-width="7" fill="none"/><path d="M14-6L-8-16L-22-14M-8-16L-12-28" stroke="${f}" stroke-width="3.4" fill="none"/>`,
    },
    hahn: {
      name: "Hahn",
      vorne: f =>
        `<path d="M0-70L-30-78Q-34-102-16-98Q-16-124 0-122Z" fill="${f}" stroke="none"/><path d="M0-122Q-16-124-16-98Q-34-102-30-78" fill="none"/>`,
      oben: f => `<path d="M20 0Q18-8 8-6Q-2-10-6-3Q-16-6-18 0Z" fill="${f}"/>`,
    },
    einhorn: {
      name: "Einhorn",
      vorne: f =>
        `<path d="M-46-56L-50-92L-20-80Z" fill="#fff"/><path d="M0-150L-13-82H0Z" fill="${f}" stroke="none"/><path d="M0-150L-13-82M-4-124L0-120M-8-104L0-98" fill="none"/>`,
      oben: f => `<path d="M34 0L12-6V0Z" fill="${f}"/><path d="M12-18L-4-20L6-8Z" fill="#fff"/>`,
    },
  };
  const spiegel = b => b + `<g transform="scale(-1 1)">${b}</g>`;
  const spiegelY = b => b + `<g transform="scale(1 -1)">${b}</g>`;

  // o: { ohren, farbe, augen: false (schläft), rot, gruen (LEDs an) }
  function vorne(o = {}) {
    const w = { ...wahl, augen: true, ...o };
    const auge = `<circle cx="-24" cy="-16" r="22" fill="#c3ccd1"/><circle cx="-24" cy="-16" r="15.5" fill="#37424a" stroke-width="3"/>${
      w.augen
        ? '<circle cx="-24" cy="-16" r="9" fill="#11181b" stroke="none"/><circle cx="-20" cy="-21" r="4.6" fill="#fff" stroke="none"/><circle cx="-27.5" cy="-11.5" r="2" fill="#fff" stroke="none"/>'
        : `<path d="M-45-16H-3A22 22 0 0 0-45-16Z" fill="${HOLZ}"/>`
    }`;
    // Das zweite Auge bekommt den Lichtpunkt auf derselben Seite
    const augen = auge + `<g transform="translate(48 0)">${auge}</g>`;
    return `<g stroke="${S}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">${spiegel(
      '<rect x="-104" y="24" width="28" height="74" rx="11" fill="#2a343a"/><path d="M-104 38h28M-104 52h28M-104 66h28M-104 80h28" stroke-width="2.6"/><rect x="-80" y="48" width="22" height="24" rx="3" fill="#3f6fd8"/>',
    )}<path d="M-82 98L-68 66H-36Q-30 40 0 40T36 66H68L82 98H46Q38 62 0 62T-46 98Z" fill="${KANTE}"/>${spiegel(OHREN[w.ohren].vorne(w.farbe))}<path d="M-66 72Q-66-62 0-86Q66-62 66 72H38Q34 34 0 34T-38 72Z" fill="${HOLZ}"/><path d="M-52 62Q-50-40 0-68" fill="none" stroke="#d8b87c" stroke-width="3"/>${augen}<ellipse cx="0" cy="4" rx="7.5" ry="5" fill="${S}" stroke="none"/><path d="M-32 11Q0 38 32 11Q0 25-32 11Z" fill="#5b3a17" stroke-width="3"/><circle class="led-rot${w.rot ? " an" : ""}" cx="-50" cy="37" r="7" stroke-width="3.4"/><circle class="schein" cx="-50" cy="37" r="15" fill="#ff2a1a" stroke="none"/><circle class="led-gruen${w.gruen ? " an" : ""}" cx="50" cy="37" r="7" stroke-width="3.4"/><circle class="schein" cx="50" cy="37" r="15" fill="#2fd32a" stroke="none"/><text x="0" y="-52" font-family="Poppins,sans-serif" font-weight="700" font-size="10.5" letter-spacing=".3" text-anchor="middle" fill="${KANTE}" stroke="none">ARDUBOT</text></g>`;
  }

  // Blick nach rechts, die Achse der Räder liegt auf (0, 0). Maß: Zentimeter. strich: Dicke der Linien
  function oben(o = {}) {
    const w = { ...wahl, ...o };
    return `<g transform="scale(.2)" stroke="${S}" stroke-width="${o.strich || 3.6}" stroke-linecap="round" stroke-linejoin="round">${spiegelY(
      '<rect x="-15" y="-41" width="32" height="13" rx="4" fill="#2a343a"/><path d="M-8-41v13M0-41v13M8-41v13" stroke-width="2"/>',
    )}<path d="M-50-22Q-50-30-42-30H14Q24-30 26-22L20-14Q8-8 8 0T20 14L26 22Q24 30 14 30H-42Q-50 30-50 22Z" fill="${HOLZ}"/><path d="M-43-23v46M-6-24h12M-6 24h12" stroke="#d8b87c" stroke-width="3"/><path d="M-6 8Q-14 20-24 14M-6-8Q-16-20-26-14" fill="none" stroke="#e8483b" stroke-width="2.6"/><rect x="-38" y="-15" width="32" height="30" rx="3" fill="#c8342a"/><rect x="-33" y="-7" width="22" height="14" rx="2" fill="#23323b" stroke-width="2.6"/><path d="M-30-11h16M-30 11h16" stroke="#ffd21f" stroke-width="2.4" stroke-dasharray="1 4"/>${spiegelY(OHREN[w.ohren].oben(w.farbe))}<path d="M14-24Q26 0 14 24L22 25Q36 0 22-25Z" fill="${HOLZ}"/>${spiegelY('<rect x="21" y="-14.500" width="13" height="11" rx="3" fill="#c3ccd1" stroke-width="3"/>')}<rect x="16" y="20" width="16" height="6.500" rx="2" fill="#2f7fd0" stroke-width="2.600" transform="rotate(40 16 23)"/><circle class="led-gruen" cx="24" cy="-20" r="4.600" stroke-width="2.600"/><circle class="schein" cx="24" cy="-20" r="13" fill="#2fd32a" stroke="none"/><circle class="led-rot" cx="24" cy="19" r="4.600" stroke-width="2.600"/><circle class="schein" cx="24" cy="19" r="13" fill="#ff2a1a" stroke="none"/><path class="hupt" d="M-58-12q-7 12 0 24M-68-19q-11 19 0 38M-78-26q-15 26 0 52" fill="none" stroke-width="5"/></g>`.replace(
      /(\.\d)00(?=\D)/g,
      "$1",
    );
  }
  // Beide Ansichten nebeneinander, 520 mal 290. Der Liniensensor sitzt unten und ist deshalb gestrichelt
  const beide = () =>
    `<rect width="520" height="290" rx="16" fill="#eef4f6"/><g transform="translate(128 156) scale(1.04)">${vorne({ ohren: "keine", rot: true, gruen: true })}</g><g transform="translate(396 145) scale(11.5)">${oben({ ohren: "keine", strich: 2 })}</g><g transform="translate(396 145) scale(2.3)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><circle cx="2" cy="-15" r="6.5" fill="#37424a"/><circle cx="2" cy="-15" r="1.8" fill="${S}" stroke="none"/><rect x="7" y="-7" width="11" height="14" rx="2" fill="#fff" fill-opacity=".8" stroke-width="1.6" stroke-dasharray="3 2.2"/></g><g font-family="Poppins,sans-serif" font-weight="700" font-size="15" text-anchor="middle" fill="${S}"><text x="128" y="280">von vorne</text><text x="396" y="280">von oben</text></g>`;
  return { vorne, oben, beide, OHREN, FARBEN, wahl };
})();

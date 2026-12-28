/* Vorlagen, Schablonen und Ziele für die Aufträge in der Vektorwerkstatt und der Pixelwerkstatt (Modul
   2.8.1).
   Vektor: {b, h, ebenen: [{name, zu: gesperrt, vor: Vorlage (zählt beim Prüfen nicht mit), deck, o:
   [Objekte]}]}, siehe js/werkstatt/vektor.js.
   Pixel: {b, h, farben: {Buchstabe: Farbe}, ebenen: [{name, farbe, pixel: [Zeilen], bild: Adresse}]}, siehe
   js/werkstatt/pixel.js. */
const VORLAGEN = (() => {
  const INK = "#11181b";
  const kreis = (x, y, d, fuell, r = {}) => ({ art: "ellipse", x, y, b: d, h: d, fuell, ...r });
  const oval = (x, y, b, h, fuell, r = {}) => ({ art: "ellipse", x, y, b, h, fuell, ...r });
  const eckig = (x, y, b, h, fuell, r = {}) => ({ art: "rechteck", x, y, b, h, fuell, ...r });
  const pfad = (d, fuell, r = {}) => ({ art: "pfad", d, fuell, ...r });

  const stern = (x, y, n, innen, b, h, fuell, r = {}) => ({
    art: "stern",
    x,
    y,
    n,
    innen,
    b,
    h,
    fuell,
    ...r,
  });

  const nur = (b, h, ...o) => ({ b, h, ebenen: [{ name: "Ebene 1", o }] });

  // Gestrichelte Schablone auf einer gesperrten Ebene, darüber eine leere Ebene (oder schon etwas darauf)
  const schablone = (b, h, D, o = []) => ({
    b,
    h,
    ebenen: [
      {
        name: "Schablone",
        zu: true,
        vor: true,
        o: [].concat(D).map(d => pfad(d, null, { rand: "#d6246e", dicke: 2.5, strich: 1 })),
      },
      { name: "Zeichnung", o },
    ],
  });

  const V = {};

  /* Kapitel 1 */
  V.herzVektor = nur(
    400,
    400,
    eckig(200, 230, 160, 160, "#c8102e", { w: 45 }),
    kreis(143.4, 173.4, 160, "#c8102e"),
    kreis(256.6, 173.4, 160, "#c8102e"),
  );

  const HERZ = [
    "................",
    "..rrr....rrr....",
    ".rrrrr..rrrrr...",
    ".rrrrrrrrrrrr...",
    ".rrrrrrrrrrrr...",
    ".rrrrrrrrrrrr...",
    ".rrrrrrrrrrrr...",
    "..rrrrrrrrrr....",
    "...rrrrrrrr.....",
    "....rrrrrr......",
    ".....rrrr.......",
    "......rr........",
    "................",
  ].map(z => "." + z.slice(0, 15));

  V.herzPixel = {
    b: 16,
    h: 16,
    farben: { r: "#c8102e" },
    ebenen: [{ name: "Hintergrund", farbe: "#ffffff", pixel: HERZ, y0: 1 }],
  };

  V.herzRand = {
    b: 16,
    h: 16,
    farben: { r: "#c8102e" },
    ebenen: [
      {
        name: "Hintergrund",
        farbe: "#ffffff",
        y0: 1,
        pixel: HERZ.map((z, y) =>
          [...z]
            .map((k, x) =>
              k == "r" &&
              [
                [0, 1],
                [0, -1],
                [1, 0],
                [-1, 0],
              ].some(([u, v]) => (HERZ[y + v] || "")[x + u] != "r")
                ? "r"
                : ".",
            )
            .join(""),
        ),
      },
    ],
  };

  V.leer16 = { b: 16, h: 16, farbe: "#ffffff" };
  V.leer32 = { b: 32, h: 32, farbe: "#ffffff" };

  /* Kapitel 6: Ampel und Flaggen */
  V.ampel = nur(
    400,
    500,
    eckig(200, 250, 180, 420, "#4d4d4d", { r: 40 }),
    kreis(200, 120, 110, "#c8102e"),
    kreis(200, 250, 110, "#ffb81c"),
    kreis(200, 380, 110, "#4caf50"),
  );

  V.japan = nur(300, 200, eckig(150, 100, 300, 200, "#ffffff"), kreis(150, 100, 120, "#c8102e"));

  V.schweiz = nur(
    320,
    320,
    eckig(160, 160, 320, 320, "#c8102e"),
    eckig(160, 160, 200, 60, "#ffffff"),
    eckig(160, 160, 60, 200, "#ffffff"),
  );

  V.tschechien = nur(
    300,
    200,
    eckig(150, 50, 300, 100, "#ffffff"),
    eckig(150, 150, 300, 100, "#c8102e"),
    pfad("M0 0L150 100L0 200Z", "#123a7a"),
  );

  /* Kapitel 7: Blüte und Fliese */
  const blatt = i => ({
    art: "ellipse",
    x: 250 + 90 * Math.sin((i * Math.PI) / 4),
    y: 250 - 90 * Math.cos((i * Math.PI) / 4),
    b: 80,
    h: 180,
    w: i * 45,
    fuell: "#e868a2",
    rand: INK,
    dicke: 4,
  });

  V.bluete = nur(
    500,
    500,
    ...[0, 1, 2, 3, 4, 5, 6, 7].map(blatt),
    kreis(250, 250, 100, "#ffb81c", { rand: INK, dicke: 4 }),
  );

  const viertel = (x, y, von) => ({
    art: "ellipse",
    x,
    y,
    b: 280,
    h: 280,
    von,
    bis: von + 90,
    fuell: "#ffe14d",
  });

  const fliese = (x = 0, y = 0) => [
    eckig(x + 200, y + 200, 400, 400, "#123a7a"),
    viertel(x, y, 0),
    viertel(x + 400, y, 90),
    viertel(x + 400, y + 400, 180),
    viertel(x, y + 400, 270),
    kreis(x + 200, y + 200, 120, "#8ed6f8"),
  ];

  V.fliese = nur(400, 400, ...fliese());

  V.flieseStart = {
    b: 800,
    h: 800,
    ebenen: [
      { name: "Ebene 1", o: fliese().map(o => ({ ...o, x: o.x / 2, y: o.y / 2, b: o.b / 2, h: o.h / 2 })) },
    ],
  };

  V.boden = nur(
    800,
    800,
    ...[0, 1, 2, 3].flatMap(i =>
      [0, 1, 2, 3].flatMap(j =>
        fliese(i * 400, j * 400).map(o => ({ ...o, x: o.x / 2, y: o.y / 2, b: o.b / 2, h: o.h / 2 })),
      ),
    ),
  );

  /* Kapitel 8: Kurven, Tropfen, Herz, Blatt */
  const L3 = [
    ["M60 210C60 40 360 40 360 210", "M60 210C160 180 260 180 360 210"],
    ["M440 210C440 20 740 400 740 210", "M440 210C540 180 640 180 740 210"],
    ["M250 440C480 260 320 260 550 440", "M250 440C350 410 450 410 550 440"],
  ];

  L3.forEach(
    ([d], i) => (V["linie" + (i + 1)] = nur(800, 500, pfad(d, null, { rand: "#1a6fb8", dicke: 6 }))),
  );
  V.linien = nur(800, 500, ...L3.map(([d]) => pfad(d, null, { rand: "#1a6fb8", dicke: 6 })));

  V.linienStart = schablone(
    800,
    500,
    L3.map(l => l[0]),
    L3.map(l => pfad(l[1], null, { rand: "#1a6fb8", dicke: 6 })),
  );

  const TROPFEN =
    "M200 60C225 170 310 220 310 320C310 380.75 260.75 430 200 430C139.25 430 90 380.75 90 320C90 220 175 170 200 60Z";
  V.tropfen = nur(400, 500, pfad(TROPFEN, "#1a6fb8"));
  V.tropfenStart = schablone(400, 500, TROPFEN);
  const HERZP =
    "M250 160C290 70 420 80 420 190C420 290 300 350 250 430C200 350 80 290 80 190C80 80 210 70 250 160Z";
  V.herzPfad = nur(500, 500, pfad(HERZP, "#c8102e"));
  V.herzStart = schablone(500, 500, HERZP);
  const BLATT = "M70 430C60 210 210 70 430 70C440 290 290 440 70 430Z";

  V.blatt = nur(
    500,
    500,
    pfad(BLATT, "#4caf50"),
    pfad("M70 430C170 330 260 240 360 140", null, { rand: "#1f6b0f", dicke: 8, rund: true }),
  );

  V.blattStart = schablone(500, 500, [BLATT, "M70 430C170 330 260 240 360 140"]);
  /* Kapitel 9: Verknüpfungen zum Ansehen */
  const kr = (x, f, r = {}) => kreis(x, 130, 160, f, r);
  const KD =
    "M130 50C174.2 50 210 85.8 210 130C210 174.2 174.2 210 130 210C85.8 210 50 174.2 50 130C50 85.8 85.8 50 130 50Z";

  V.beide = nur(
    340,
    260,
    kr(130, "#8ed6f8", { rand: INK, dicke: 4 }),
    kr(210, "#ffb81c", { rand: INK, dicke: 4 }),
  );

  void KD;

  /* Schlüssel, Haus, Welle, Fisch, Wal */
  const RING =
    "M70 200C70 144.77 114.77 100 170 100C225.23 100 270 144.77 270 200C270 255.23 225.23 300 170 300C114.77 300 70 255.23 70 200ZM120 200C120 227.61 142.39 250 170 250C197.61 250 220 227.61 220 200C220 172.39 197.61 150 170 150C142.39 150 120 172.39 120 200Z";

  V.schluessel = nur(
    700,
    400,
    { art: "pfad", d: RING, fuell: "#ffb81c" },
    eckig(430, 200, 360, 50, "#ffb81c"),
    eckig(490, 250, 40, 70, "#ffb81c"),
    eckig(570, 260, 40, 90, "#ffb81c"),
  );

  V.schluesselStart = schablone(700, 400, [RING, "M250 175H610V305H550V225H510V285H470V225H250Z"]);
  const WELLE = "M360 220C400 130 450 130 490 220C530 310 580 310 620 220C660 130 710 130 750 220";
  const FISCH = "M80 220C140 90 330 90 430 210L520 120V310L430 225C330 340 140 340 80 220Z";
  V.haus = nur(820, 420, pfad("M160 60L290 180V370H30V180Z", "#f58220"));
  V.welle = nur(820, 420, pfad(WELLE, null, { rand: "#1a6fb8", dicke: 8 }));

  V.hausWelle = nur(
    820,
    420,
    pfad("M160 60L290 180V370H30V180Z", "#f58220"),
    pfad(WELLE, null, { rand: "#1a6fb8", dicke: 8 }),
  );

  V.hausWelleStart = schablone(820, 420, ["M160 60L290 180V370H30V180Z", WELLE]);
  V.fisch = nur(600, 420, pfad(FISCH, "#4fc3d9"));
  V.fischStart = schablone(600, 420, FISCH);
  const WAL =
    "M70 300C60 170 190 110 330 130C440 145 500 230 560 230C590 200 590 160 570 120C610 130 640 140 660 170C690 145 720 140 750 145C735 190 700 220 650 235C640 340 520 400 360 400C180 405 80 380 70 300Z";
  V.wal = nur(800, 460, pfad(WAL, "#1a6fb8"), kreis(150, 270, 26, "#ffffff"));
  V.walStart = schablone(800, 460, WAL);
  /* Kapitel 10: Eule */
  const HALB = "M300 130C250 125 200 100 160 50C165 130 130 190 130 300C130 430 180 540 300 545Z";
  const GANZ =
    "M300 130C250 125 200 100 160 50C165 130 130 190 130 300C130 430 180 540 300 545C420 540 470 430 470 300C470 190 435 130 440 50C400 100 350 125 300 130Z";

  const gesicht = [
    oval(300, 430, 190, 200, "#d9a066"),
    kreis(232, 225, 130, "#ffffff", { rand: INK, dicke: 8 }),
    kreis(368, 225, 130, "#ffffff", { rand: INK, dicke: 8 }),
    kreis(244, 230, 56, INK),
    kreis(356, 230, 56, INK),
    pfad("M300 330L270 275H330Z", "#f58220", { rand: INK, dicke: 6, rund: true }),
  ];

  const skizze = { art: "bild", q: "bilder/werkstatt/skizze-eule.png", x: 300, y: 300, b: 600, h: 600 };
  V.euleHalb = nur(600, 600, pfad(HALB, "#7a4a21"));
  V.euleKoerper = nur(600, 600, pfad(GANZ, "#7a4a21"));

  V.eule = nur(
    600,
    600,
    pfad(GANZ, "#ffe14d", { rand: "#ffe14d", dicke: 40, rund: true }),
    pfad(GANZ, "#7a4a21"),
    ...gesicht,
  );

  V.skizze = { b: 600, h: 600, ebenen: [{ name: "Ebene 1", o: [skizze] }] };

  V.euleStart = {
    b: 600,
    h: 600,
    ebenen: [
      { name: "Skizze", zu: true, vor: true, deck: 0.45, o: [skizze] },
      { name: "Zeichnung", o: [] },
    ],
  };

  V.euleFertig = {
    b: 600,
    h: 600,
    ebenen: [
      { name: "Skizze", zu: true, vor: true, deck: 0.45, o: [skizze] },
      { name: "Zeichnung", o: [pfad(GANZ, "#7a4a21")] },
    ],
  };

  /* Kapitel 11 bis 14: Beispiel-Logos (erfunden) */
  const MONT = "montserrat";

  const text = (x, y, t, gr, fuell, r = {}) => ({
    art: "text",
    x,
    y,
    text: t,
    schrift: MONT,
    gr,
    lauf: 0,
    bogen: 0,
    fuell,
    ...r,
  });

  V.logoGut = nur(
    600,
    600,
    kreis(300, 300, 520, "#123a7a"),
    pfad("M130 400L255 215L320 305L370 240L470 400Z", "#ffffff"),
    pfad("M255 215L292 266L262 258L246 286L226 258Z", "#8ed6f8"),
    kreis(400, 175, 70, "#ffb81c"),
    text(300, 470, "BERGRAD", 58, "#ffffff", { lauf: 4 }),
  );

  V.logoVoll = nur(
    600,
    600,
    eckig(300, 300, 560, 560, "#b9e38c", { rand: "#c8102e", dicke: 12 }),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i =>
      stern(70 + i * 58, 80, 7, 0.4, 46, 46, ["#f04e3e", "#6a4bc4", "#ffb81c"][i % 3], {
        rand: INK,
        dicke: 1,
      }),
    ),
    kreis(180, 250, 150, "#8ed6f8", { rand: INK, dicke: 2 }),
    kreis(420, 250, 150, "#e868a2", { rand: INK, dicke: 2 }),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => eckig(180, 250, 4, 140, INK, { w: i * 22.5 })),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => eckig(420, 250, 4, 140, INK, { w: i * 22.5 })),
    pfad("M180 250L270 170L390 170L420 250M270 170L300 250L390 170", null, { rand: "#6a4bc4", dicke: 6 }),
    text(300, 385, "Fahrradverein der Freunde des Radsports", 22, "#4caf50", { schrift: "crimson" }),
    text(300, 430, "und des Bergwanderns im Tal gegr. 1987", 20, "#f58220", { schrift: "comic" }),
    oval(300, 510, 420, 70, "#ffe14d", { rand: INK, dicke: 1 }),
    text(300, 510, "Komm vorbei! Jeden Dienstag 18 Uhr", 18, "#c8102e", { schrift: "fein" }),
  );

  /* Fotos und Montagen für die Pixelwerkstatt */
  const P = "bilder/werkstatt/";
  V.katzeFertig = P + "katze.jpg";
  V.katzenaugeZiel = "bilder/informatik/i281-katzenauge.jpg";
  V.tasseZiel = "bilder/informatik/i281-tasse.jpg";
  V.kaffee = P + "kaffee.jpg";

  V.montage = {
    b: 600,
    h: 400,
    ebenen: [
      { name: "Kaffee", bild: P + "kaffee.jpg" },
      { name: "Weltall", bild: P + "weltall.jpg" },
    ],
  };

  V.rakete = {
    b: 600,
    h: 400,
    ebenen: [
      { name: "Kaffee", bild: P + "kaffee.jpg" },
      { name: "Rakete", bild: P + "rakete.jpg" },
    ],
  };

  return V;
})();

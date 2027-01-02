/* Bewegte Bilder für Modul 2.8.2 (Filmpalast): kleine Animationen für die Spiele, für „Filme nebeneinander“ und als Anfang der
   Aufgaben im Keyframe-Studio. In den Inhalten steht nur der Name, zum Beispiel werk: "pendel" oder start: WERKE282.ball.

   Aufbau eines Werks: siehe oben in js/trick/tween.js. Bühne 960 × 540, Zeiten in Sekunden. Bei jedem Schlüsselbild genügt, was sich
   gegenüber dem vorigen ändert. Übergänge (z): gleich, los (wird schneller), stopp (wird langsamer), weich, feder, halt. */
const WERKE282 = (() => {
  const form = (n, form, keys, o = {}) => ({
    n,
    art: "form",
    ...o,
    keys: [{ form, ...keys[0] }, ...keys.slice(1)],
  });
  const pfad = (n, d, keys, o = {}) => ({ n, art: "text", pfad: d, ...o, keys }); // ein eigener Umriss
  const faul = (n, c, dazu, keys, o = {}) => ({ n, art: "figur", f: "faultier", look: { dazu, ...o.look }, keys: [{ c, ...keys[0] }, ...keys.slice(1)] }); // prettier-ignore
  const strich = (n, keys) => ({ n, art: "figur", f: "strich", keys });
  const W = {};

  /* ---------- Stunde 1 ---------- */
  // Ein Ball springt hin und her, Stillfried winkt ihm nach
  W.testfilm = {
    dauer: 2.4,
    ebenen: [
      faul("Stillfried", "#a8865f", ["kappe"], [{ x: 480, y: 330, b: 1.2, h: 1.2, pose: { aR: [120, 0.92, -1], bx: -1 }, z: "weich" }, ...[1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ t: i * 0.3, pose: { aR: [i % 2 ? 168 : 120, 0.92, -1], bx: [-1, -0.4, 0.2, 0.7, 1, 0.5, 0, -0.5, -1][i] }, z: "weich" }))]), // prettier-ignore
      form("Ball", "kreis", [{ x: 90, y: 410, b: 0.9, h: 0.9, c: "#e2432f", g: [0, -270] }, { t: 1.2, x: 870, g: [0, -270] }, { t: 2.4, x: 90 }]), // prettier-ignore
    ],
  };
  // Für den Bildersalat: sechs Bilder, jedes etwas weiter
  W.huepf = {
    dauer: 1,
    ebenen: [form("Ball", "kreis", [{ x: 130, y: 404, b: 1.2, h: 1.2, c: "#f0a01c", g: [0, -270] }, { t: 1, x: 830 }])], // prettier-ignore
  };
  W.winkt = {
    dauer: 1,
    grund: "ast",
    ebenen: [faul("Stillfried", "#a8865f", ["kappe"], [{ x: 480, y: 290, b: 1.9, h: 1.9, pose: { aR: [14, 0.95, 1], zu: 0.95, mund: 0, auf: 0 } }, { t: 1, pose: { aR: [172, 0.95, -1], zu: 0.1, mund: 1, auf: 0.9 } }])], // prettier-ignore
  };
  // Aus dem Ei schlüpft jemand, mit dem niemand rechnet
  const OBEN = "M-92 0L-62 -22L-34 4L-4 -24L26 4L58 -20L92 0C88 -84 50 -142 0 -142C-50 -142 -88 -84 -92 0Z";
  const UNTEN = "M-92 0L-62 -22L-34 4L-4 -24L26 4L58 -20L92 0C96 74 52 112 0 112C-52 112 -96 74 -92 0Z";
  W.ei = {
    dauer: 1.2,
    ebenen: [
      faul("Theo", "#7a6a5a", ["zylinder", "fliege"], [{ x: 480, y: 352, b: 0.8, h: 0.8, pose: { zu: 0.2, mund: 1 } }, { t: 0.8, z: "stopp" }, { t: 1.2, y: 262, pose: { zu: 0, mund: 1, aL: [150, 0.9, -1], aR: [150, 0.9, -1], auf: 0.9 } }]), // prettier-ignore
      pfad("Ei unten", UNTEN, [{ x: 480, y: 330, c: "#fdf3dc", w: 0 }, { t: 0.2, w: -9 }, { t: 0.4, w: 9 }, { t: 0.6, w: 0 }, { t: 1.2 }]), // prettier-ignore
      pfad("Ei oben", OBEN, [{ x: 480, y: 330, c: "#fdf3dc", w: 0 }, { t: 0.2, w: -9 }, { t: 0.4, w: 9 }, { t: 0.6, w: 0 }, { t: 0.8, y: 300, w: 10 }, { t: 1, x: 560, y: 170, w: 40 }, { t: 1.2, x: 700, y: 250, w: 130 }]), // prettier-ignore
      pfad("Riss", "M-92 0L-62 -22L-34 4L-4 -24L26 4L58 -20L92 0", [{ x: 480, y: 330, c: "#fdf3dc", d: 0, z: "halt" }, { t: 0.6, d: 1, z: "halt" }, { t: 0.8, d: 0 }]), // prettier-ignore
    ],
  };

  /* ---------- Stunde 2 und 10: schwer, leicht, mit und ohne Stauchen ---------- */
  const B = 430; // hier liegt ein Ball mit der Größe 1 auf dem Boden auf
  W.kugel = {
    dauer: 2,
    ebenen: [form("Kugel", "kreis", [{ x: 480, y: 90, c: "#4a5560", b: 1.2, h: 1.2, z: "los" }, { t: 0.5, y: B - 10, z: "stopp" }, { t: 0.62, y: B - 34, z: "los" }, { t: 0.74, y: B - 10 }, { t: 2 }])], // prettier-ignore
  };
  W.ballon = {
    dauer: 3,
    ebenen: [form("Ballon", "kreis", [{ x: 440, y: 90, c: "#ef8fb0", b: 1.2, h: 1.3, z: "weich" }, { t: 0.9, x: 520, y: 210, z: "weich" }, { t: 1.7, x: 450, y: 320, z: "weich" }, { t: 2.5, x: 490, y: B - 20 }, { t: 3 }])], // prettier-ignore
  };
  W.stein = {
    dauer: 1.2,
    ebenen: [form("Ball", "kreis", [{ x: 480, y: B - 6, c: "#e2432f", z: "stopp" }, { t: 0.6, y: 130, z: "los" }, { t: 1.2, y: B - 6 }])], // prettier-ignore
  };
  W.gummi = {
    dauer: 1.2,
    ebenen: [
      form("Ball", "kreis", [
        { x: 480, y: B + 12, b: 1.4, h: 0.71, c: "#e2432f", z: "los" },
        { t: 0.1, y: B - 40, b: 0.87, h: 1.15, z: "stopp" },
        { t: 0.6, y: 130, b: 1, h: 1, z: "los" },
        { t: 1.1, y: B - 40, b: 0.87, h: 1.15, z: "los" },
        { t: 1.2, y: B + 12, b: 1.4, h: 0.71 },
      ]),
    ],
  };

  /* ---------- Stunde 3: Schleifen, zwölf Bilder in der Sekunde ---------- */
  // Eine Kugel pendelt am Ast. Nach 16 Bildern ist sie wieder dort, wo sie war
  const P16 = 16 / 12;
  W.pendel = {
    dauer: 3,
    grund: "ast",
    ebenen: [pfad("Kugel", "M-4 0H4V260A62 62 0 1 1 -4 260Z", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => ({ t: (i * P16) / 4, x: 480, y: 66, w: [0, -38, 0, 38][i % 4], c: "#a5140d", z: i % 2 ? "los" : "stopp" })))], // prettier-ignore
  };
  W.kreisel = {
    dauer: 3,
    grund: "buehne",
    ebenen: [form("Stern", "stern", [{ x: 480, y: 260, b: 2.6, h: 2.6, c: "#ffc629", w: 0 }, { t: 3, w: 216 }]), form("Mitte", "kreis", [{ x: 480, y: 260, b: 0.6, h: 0.6, c: "#a5140d" }])], // prettier-ignore
  };
  // Erst hebt Lou den Arm, dann winkt sie regelmäßig: Der Anfang der Schleife muss mit
  W.hebtwinkt = {
    dauer: 3.2,
    ebenen: [faul("Lou", "#c98d5b", ["band"], [{ x: 480, y: 320, b: 1.7, h: 1.7, pose: { aR: [10, 0.95, 1], auf: 0 }, z: "weich" }, { t: 0.5, pose: { aR: [120, 0.92, -1], auf: 0.5 }, z: "weich" }, ...[1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ t: 0.5 + i / 3, pose: { aR: [i % 2 ? 170 : 120, 0.92, -1], auf: 0.5 }, z: "weich" }))])], // prettier-ignore
  };
  // Der Prüfling für die GIF-Presse
  W.lousticker = {
    dauer: 1.6,
    grund: "buehne",
    ebenen: [
      form(
        "Strahl",
        "stern",
        [
          { x: 480, y: 270, b: 4.6, h: 4.6, c: "#ffd766", w: 0 },
          { t: 1.6, w: 72 },
        ],
        { u: false },
      ),
      form("Ball", "kreis", [{ x: 180, y: 380, b: 0.8, h: 0.8, c: "#1d7ca1", g: [0, -240] }, { t: 0.8, x: 780, c: "#a5140d", g: [0, -240] }, { t: 1.6, x: 180, c: "#1d7ca1" }]), // prettier-ignore
      faul("Lou", "#c98d5b", ["band"], [0, 1, 2, 3, 4].map(i => ({ t: i * 0.4, x: 480, y: i % 2 ? 260 : 320, b: 1.7, h: 1.7, pose: { aL: [i % 2 ? 160 : 100, 0.95, -1], aR: [i % 2 ? 160 : 100, 0.95, -1], auf: i % 2, kopf: [0, 10, 0, -10, 0][i] }, z: "weich" }))), // prettier-ignore
    ],
  };

  /* ---------- Stunde 7: der Gag mit der Schale, fünf Bilder bei t = 0, 1, 2, 3, 4 ---------- */
  const SCHALE =
    "M0 -16C14 -46 44 -36 62 -6C40 -18 24 -8 12 6C20 18 24 28 18 38C6 30 -2 22 -6 8C-22 12 -42 16 -58 6C-44 -6 -20 -12 0 -16Z";
  W.schale = {
    dauer: 5,
    ebenen: [
      pfad("Schale", SCHALE, [{ x: 640, y: 428, b: 1.1, h: 1.1, c: "#ffd21f", z: "halt" }, { t: 2, x: 652, w: 14, z: "halt" }, { t: 3, x: 840, y: 250, w: 150, z: "halt" }, { t: 4, x: 590, y: 300, w: 20 }]), // prettier-ignore
      faul("Tim", "#8a7a6c", ["uhr", "haare"], [
        { x: 260, y: 312, b: 1.35, h: 1.35, pose: { kx: 0.8, bx: 1, by: -0.6, mund: 1, bL: [22, 0.95, 1], bR: [-10, 0.95, 1], aL: [30, 0.9, 1], aR: [-6, 0.9, 1] }, z: "halt" },
        { t: 1, x: 470, pose: { kx: 0.7, bx: 1, by: 1, zu: 0, mund: -0.2, kopf: 12, aL: [60, 0.7, 1], aR: [60, 0.7, 1] }, z: "halt" },
        { t: 2, x: 600, y: 306, w: -20, pose: { zu: 0, mund: -0.6, auf: 0.9, bR: [46, 0.98, 1], bL: [10, 0.96, 1], aL: [120, 0.95, -1], aR: [120, 0.95, -1] }, z: "halt" },
        { t: 3, x: 600, y: 200, w: -88, pose: { zu: 0, mund: -0.6, auf: 1, bL: [30, 0.95, 1], bR: [30, 0.95, 1], aL: [140, 0.95, -1], aR: [140, 0.95, -1] }, z: "halt" },
        { t: 4, x: 590, y: 400, w: -90, pose: { zu: 0.9, mund: 0.2, bL: [20, 0.9, 1], bR: [30, 0.9, 1], aL: [70, 0.9, -1], aR: [70, 0.9, -1] } },
      ]), // prettier-ignore
      form("Stern 1", "stern", [
        { x: 420, y: 280, b: 0.4, h: 0.4, c: "#ffd21f", d: 0, z: "halt" },
        { t: 4, d: 1 },
      ]),
      form("Stern 2", "stern", [
        { x: 500, y: 240, b: 0.5, h: 0.5, c: "#ffd21f", d: 0, z: "halt" },
        { t: 4, d: 1 },
      ]),
      form("Stern 3", "stern", [
        { x: 340, y: 340, b: 0.35, h: 0.35, c: "#ffd21f", d: 0, z: "halt" },
        { t: 4, d: 1 },
      ]),
    ],
  };

  /* ---------- Stunde 9 und 10: Übergänge ---------- */
  const hin = (z, c) => ({ dauer: 2, grund: "raster", ebenen: [form("Ball", "kreis", [{ x: 110, y: 270, c, z }, { t: 1.4, x: 850 }, { t: 2 }])] }); // prettier-ignore
  W.zuggleich = hin("gleich", "#e2432f");
  W.zuglos = hin("los", "#1d7ca1");
  W.zugstopp = hin("stopp", "#3aa01e");
  W.zugweich = hin("weich", "#f0a01c");

  /* ---------- Stunde 11: Formen verwandeln ---------- */
  W.verwandlung = {
    dauer: 3,
    grund: "nacht",
    ebenen: [form("Zauber", "stern", [{ x: 480, y: 270, b: 2.2, h: 2.2, c: "#ffd21f", z: "weich" }, { t: 1.2, form: "herz", c: "#e2432f", z: "halt" }, { t: 1.6, z: "weich" }, { t: 2.8, form: "stern", c: "#ffd21f" }, { t: 3 }])], // prettier-ignore
  };

  /* ---------- Stunde 12: Laufzyklus von der Seite und sechs Prinzipien ---------- */
  const SCHRITT = [
    { bR: [32, 0.97, -1], bL: [-30, 0.97, -1], aR: [-34, 0.96, 1], aL: [32, 0.96, 1] }, // Kontakt
    { bR: [20, 0.9, -1], bL: [-40, 0.86, -1], aR: [-24, 0.94, 1], aL: [22, 0.94, 1] }, // Gewicht
    { bR: [2, 0.99, -1], bL: [-10, 0.66, -1], aR: [-4, 0.96, 1], aL: [4, 0.96, 1] }, // Vorbei
    { bR: [-16, 0.99, -1], bL: [26, 0.76, -1], aR: [16, 0.95, 1], aL: [-18, 0.95, 1] }, // Hoch
  ];
  const tausch = ({ bR, bL, aR, aL }) => ({ bR: bL, bL: bR, aR: aL, aL: aR });
  const ACHT = [...SCHRITT, ...SCHRITT.map(tausch)].map(p => ({ ...p, rumpf: 6, kopf: 0 }));
  W.laufzyklus = {
    dauer: 0.96,
    grund: "raster",
    ebenen: [strich("Läufer", ACHT.map((pose, i) => ({ t: i * 0.12, x: 480, y: [318, 326, 312, 304][i % 4], b: 2, h: 2, pose, z: "halt" })))], // prettier-ignore
  };
  W.SCHRITTE = { kontakt: ACHT[0], vorbei: ACHT[2], kontakt2: ACHT[4], vorbei2: ACHT[6] };
  W.stauchen = W.gummi;
  W.ausholen = {
    dauer: 2,
    ebenen: [form("Kiste", "quadrat", [{ x: 260, y: 400, c: "#c98f55", z: "weich" }, { t: 0.7, x: 190, b: 1.25, h: 0.8, y: 410, z: "los" }, { t: 1, x: 760, b: 0.9, h: 1.1, y: 395, z: "feder" }, { t: 1.4, x: 740, b: 1, h: 1, y: 400 }, { t: 2 }])], // prettier-ignore
  };
  W.nachziehen = {
    dauer: 2,
    ebenen: [
      pfad("Antenne", "M-4 0V-150H4V0Z", [{ x: 180, y: 360, c: "#11181b", w: 0, z: "los" }, { t: 0.25, x: 250, w: -28, z: "gleich" }, { t: 0.8, x: 660, w: -28, z: "stopp" }, { t: 1, x: 700, w: 34, z: "weich" }, { t: 1.2, w: -22, z: "weich" }, { t: 1.4, w: 12, z: "weich" }, { t: 1.6, w: 0 }, { t: 2 }]), // prettier-ignore
      form("Wagen", "quadrat", [{ x: 180, y: 396, b: 1.5, h: 0.8, c: "#1d7ca1", z: "los" }, { t: 0.25, x: 250, z: "gleich" }, { t: 0.8, x: 660, z: "stopp" }, { t: 1, x: 700 }, { t: 2 }]), // prettier-ignore
    ],
  };
  W.boegen = {
    dauer: 1.6,
    grund: "raster",
    ebenen: [form("Hand", "stern", [{ x: 160, y: 400, c: "#a5140d", z: "weich", g: [0, -260] }, { t: 0.8, x: 800, z: "weich", g: [0, -260] }, { t: 1.6, x: 160 }])], // prettier-ignore
  };
  W.bremsen = {
    dauer: 2.6,
    ebenen: [form("Bus", "quadrat", [{ x: 150, y: 384, b: 2, h: 1, c: "#a5140d", z: "weich" }, { t: 1.3, x: 800, z: "halt" }, { t: 1.6, z: "weich" }, { t: 2.6, x: 150 }])], // prettier-ignore
  };
  W.uebertreiben = {
    dauer: 2.2,
    ebenen: [
      faul("Anne", "#9c8f88", ["schleife"], [{ x: 380, y: 330, b: 1.4, h: 1.4, pose: { zu: 0.5, bx: 1 }, z: "halt" }, { t: 0.7, z: "stopp" }, { t: 0.85, y: 250, b: 1.1, h: 1.9, pose: { zu: 0, bx: 1, auf: 1, mund: 1, aL: [165, 0.98, -1], aR: [165, 0.98, -1] }, z: "weich" }, { t: 1.2, y: 330, b: 1.55, h: 1.25, z: "weich" }, { t: 1.5, b: 1.4, h: 1.4, pose: { zu: 0.1, bx: 1, auf: 0.8, mund: 1, aL: [120, 0.9, -1], aR: [120, 0.9, -1] }, z: "halt" }, { t: 2.2 }], { look: { wimpern: 1 } }), // prettier-ignore
      form("Torte", "quadrat", [
        { x: 760, y: 410, b: 1.5, h: 0.6, c: "#ef8fb0", d: 0, z: "halt" },
        { t: 0.6, d: 1 },
      ]),
      form("Kirsche", "kreis", [
        { x: 760, y: 368, b: 0.32, h: 0.32, c: "#c8231b", d: 0, z: "halt" },
        { t: 0.6, d: 1 },
      ]),
    ],
  };

  /* ---------- Stunde 13: drei Intros zum Vergleichen ---------- */
  const wort = (text, schrift, keys) => ({ n: text, art: "text", text, schrift, keys });
  W.introwild = {
    dauer: 2,
    grund: "buehne",
    ebenen: [
      ...[0, 1, 2, 3, 4, 5, 6].map(i => form("Ding " + i, ["stern", "herz", "blitz", "kreis", "mond", "pfeil", "wolke"][i], [{ x: 100 + i * 125, y: 100 + (i % 3) * 150, b: 1.2, h: 1.2, w: 0, c: ["#e2432f", "#1d7ca1", "#3aa01e", "#f0a01c", "#6a4fc4", "#ef8fb0", "#11181b"][i] }, { t: 1, x: 900 - i * 125, y: 400 - (i % 3) * 140, w: 360 }, { t: 2, x: 100 + i * 125, y: 100 + (i % 3) * 150, w: 720 }])), // prettier-ignore
      wort("FILMPALAST", "anton", [{ x: 480, y: 270, c: "#ffd21f", w: 0 }, { t: 0.5, w: 180 }, { t: 1, w: 360 }, { t: 1.5, w: 540, b: 0.5, h: 0.5 }, { t: 2, w: 720, b: 1, h: 1 }]), // prettier-ignore
    ],
  };
  W.introkurz = {
    dauer: 3,
    grund: "nacht",
    ebenen: [
      wort("FILMPALAST", "anton", [{ x: 480, y: 230, b: 1.5, h: 1.5, c: "#ffd21f", d: 0, z: "halt" }, { t: 1, d: 1, z: "halt" }, { t: 1.25, d: 0 }]), // prettier-ignore
      wort("Kino für Langsame", "poppins", [{ x: 480, y: 360, b: 0.6, h: 0.6, c: "#ffffff", d: 0, z: "halt" }, { t: 1.05, d: 1, z: "halt" }, { t: 1.25, d: 0 }]), // prettier-ignore
    ],
  };
  W.introgut = {
    dauer: 4,
    grund: "nacht",
    ebenen: [
      form("Mond", "kreis", [
        { x: 480, y: 640, b: 2.6, h: 2.6, c: "#ffe38a", z: "stopp" },
        { t: 1.2, y: 190 },
        { t: 4 },
      ]),
      wort("FILMPALAST", "anton", [{ x: -400, y: 340, b: 1.5, h: 1.5, c: "#e2432f", z: "halt" }, { t: 0.8, z: "stopp" }, { t: 1.5, x: 480 }, { t: 4 }]), // prettier-ignore
      wort("Kino für Langsame", "poppins", [{ x: 480, y: 440, b: 0.55, h: 0.55, c: "#ffffff", d: 0, z: "halt" }, { t: 1.6, z: "weich" }, { t: 2.1, d: 1 }, { t: 4 }]), // prettier-ignore
    ],
  };
  return W;
})();

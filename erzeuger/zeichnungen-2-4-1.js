/* Technische Zeichnungen für Modul 2.4.1: Erklärbilder, Lösungen und Würfelbauten als SVG in bilder/murmelbahn.

   Aufruf im Ordner der Webseite: node erzeuger/zeichnungen-2-4-1.js            alle
                                  node erzeuger/zeichnungen-2-4-1.js isometrie  nur diese

   Die Körper kommen aus inhalte/informatik/modul-2-4-1.js, gezeichnet wird mit js/zeichnen. Ändert man dort ein Teil,
   muss man dieses Programm und zeichenblaetter-2-4-1.py noch einmal starten. */
const fs = require("fs");
const path = require("path");
const SEITE = path.join(__dirname, "..") + "/";
const K = require(SEITE + "js/zeichnen/koerper.js");
const B = require(SEITE + "js/zeichnen/blatt.js");
const THEMEN = { i241: {} };
new Function("THEMEN", fs.readFileSync(SEITE + "inhalte/informatik/modul-2-4-1.js", "utf8"))(THEMEN);
const { teile: T, wuerfel: WUERFEL } = THEMEN.i241;

const { va: GRUEN, sa: BLAU, ds: ROT } = B.SEITE;
const TINTE = B.TINTE;
const quader = (b, h, t, ...weg) => ({ da: [["q", 0, b, 0, t, 0, h]], weg });
const plus = (a, b) => a.map((x, i) => x + b[i]);
const dick = { dick: 1.1 };
const L = {};

const nummer = (Z, x, y, n, farbe = TINTE) => {
  Z.kreis(x, y, 4.4, { fuell: farbe, farbe: "#fff", breite: 0.8 });
  Z.text(x, y - 1.95, n, { gross: 5.6, fett: true, farbe: "#fff" });
};
const bogen = (Z, x, y, r, a, b, text, farbe = "#1d62c9", weit = 9) => {
  const p = g => [x + r * Math.cos((g * Math.PI) / 180), y + r * Math.sin((g * Math.PI) / 180)];
  const W = Array.from({ length: 21 }, (_, i) => p(a + ((b - a) * i) / 20));
  W.forEach((q, i) => i && Z.linie(...W[i - 1], ...q, "duenn", { farbe, breite: 0.9 }));
  const m = (((a + b) / 2) * Math.PI) / 180;
  Z.text(x + (r + weit) * Math.cos(m), y + (r + weit) * Math.sin(m) - 2.2, text, {
    gross: 6.4,
    fett: true,
    farbe,
  });
};

/* ---------- Stunde 2 ---------- */
// Werkstück mit Nummern, die vier Linienarten einzeln daneben im Text
L.linienarten = () => {
  const Z = B.zeichnung();
  const f = [
    [0, 0],
    [70, 0],
    [70, 52],
    [48, 52],
    [48, 30],
    [22, 30],
    [22, 52],
    [0, 52],
  ];
  Z.flaeche(f, "#ffdf9e");
  f.forEach((p, i) => Z.linie(...p, ...f[(i + 1) % 8], "voll", { breite: 1.5 }));
  Z.linie(0, 14, 70, 14, "strich", { breite: 0.8, mal: 1.2 });
  Z.linie(35, -7, 35, 60, "punkt", { breite: 0.8, mal: 1.2 });
  Z.mass(0, 0, 70, 0, [0, -16], "70", { gross: 6.4 });
  nummer(Z, 0, 36, "1");
  nummer(Z, 14, -16, "2");
  nummer(Z, 58, 14, "3");
  nummer(Z, 35, 62, "4");
  return Z.svg({ rand: 2 });
};
["voll", "duenn", "strich", "punkt"].forEach(a => {
  L["linie-" + a] = () => {
    const Z = B.zeichnung();
    Z.linie(1.5, 0, 44.5, 0, a, { breite: a == "voll" ? 2 : 1, mal: 1.35 });
    return Z.svg({ rand: 0, box: [0, -4, 46, 4] });
  };
});
L.zaun = () =>
  B.flach({
    ...T.zaun,
    mass: [
      [0, 0, 100, 0, [0, -9]],
      [0, 0, 0, 30, [-8, 0]],
      [0, 30, 10, 30, [0, 8]],
    ],
    gross: 5,
  });

/* ---------- Stunde 3 ---------- */
const WM = [
  [0, 0, 90, 0, [0, -19]],
  [0, 0, 65, 0, [0, -9]],
  [0, 0, 0, 50, [-10, 0]],
  [0, 40, 10, 40, [0, 21]],
  [10, 40, 20, 40, [0, 21]],
  [20, 10, 20, 40, [10, 0]],
  [0, 0, 0, 10, [-3.5, 0], ""],
].slice(0, 6);
L.wegweiser = () =>
  B.flach({ ...T.wegweiser, mass: WM, gross: 5.4, text: [[46, 42, "t = 5", { gross: 5.4 }]], dick: 1 });
L.flach = () => {
  const Z = B.zeichnung();
  const brett = {
    da: [
      [
        "v",
        [
          [0, 0],
          [50, 0],
          [68, 19],
          [50, 38],
          [0, 38],
        ],
        0,
        5,
      ],
    ],
  };
  B.male(Z, brett, { blick: "iso", ort: [6, 62], ...dick });
  Z.pfeil(34, 62, 34, 46, "#f0ab4a");
  const f = [
    [0, 0],
    [50, 0],
    [68, 19],
    [50, 38],
    [0, 38],
  ];
  Z.flaeche(f, "#ffdf9e");
  f.forEach((p, i) => Z.linie(...p, ...f[(i + 1) % 5], "voll", { breite: 1.1 }));
  Z.mass(0, 0, 68, 0, [0, -9], "68", { gross: 6 });
  Z.mass(0, 0, 0, 38, [-8, 0], "38", { gross: 6 });
  Z.text(28, 16, "t = 5", { gross: 7, fett: true });
  return Z.svg({ rand: 3 });
};

/* ---------- Stunde 5 ---------- */
L.beschreiben = () => {
  const Z = B.zeichnung();
  const k = quader(60, 40, 30, ["q", 40, 60, 0, 30, 25, 40], ["q", 10, 25, 0, 30, 30, 40]);
  const p = B.male(Z, k, { blick: "iso", ...dick });
  B.masse(
    Z,
    p,
    [
      [
        [0, 0, 0],
        [60, 0, 0],
        [0, -10, 0],
      ],
      [
        [60, 0, 0],
        [60, 0, 40],
        [13, 0, 0],
      ],
      [
        [0, 0, 0],
        [0, 30, 0],
        [-10, 0, 0],
      ],
    ],
    6,
  );
  nummer(Z, ...p([32, 0, 14]), "1", GRUEN.farbe);
  nummer(Z, ...plus(p([50, 15, 25]), [0, 0]), "3", ROT.farbe);
  nummer(Z, ...p([17.5, 15, 30]), "3", ROT.farbe);
  Z.text(p([60, 30, 40])[0] - 48, p([60, 30, 40])[1] + 8, "zwei Veränderungen", { gross: 6, anker: "start" });
  nummer(Z, p([60, 30, 40])[0] - 55, p([60, 30, 40])[1] + 10, "2", BLAU.farbe);
  return Z.svg({ rand: 3 });
};
L.symmetrie = () => {
  const Z = B.zeichnung();
  const l = [
    [0, 0],
    [-34, 0],
    [-34, 22],
    [-24, 22],
    [-24, 44],
    [-12, 44],
    [-12, 30],
    [0, 30],
  ];
  const r = l.map(([x, y]) => [-x, y]);
  Z.flaeche(l, "#ffdf9e").flaeche(r, "#ffefcf");
  const zug = (P, o) => P.slice(1).forEach((p, i) => Z.linie(...P[i], ...p, "voll", { breite: 1.1, ...o }));
  zug(l);
  zug(r, { farbe: "#8a7a5c" });
  Z.linie(0, -9, 0, 52, "punkt", { breite: 0.9, mal: 1.1, farbe: "#a5140d" });
  // gleiche Abstände
  [
    [24, 36],
    [34, 10],
  ].forEach(([x, y]) => {
    Z.linie(-x, y, x, y, "duenn", { farbe: "#1d62c9", breite: 0.6 });
    [-1, 1].forEach(s => Z.kreis(s * x, y, 1.6, { fuell: "#1d62c9", farbe: "#fff", breite: 0.5 }));
  });
  Z.text(0, 55, "Symmetrielinie", { gross: 6.4, fett: true, farbe: "#a5140d" });
  Z.text(-17, -8, "Original", { gross: 5.6 });
  Z.text(19, -8, "Spiegelbild", { gross: 5.6 });
  return Z.svg({ rand: 4 });
};

/* ---------- Raumbilder erklären: Stunde 6, 7, 9 ---------- */
const erklaert = (blick, winkel, texte) => () => {
  const Z = B.zeichnung();
  const k = quader(...(blick == "kab" ? [50, 40, 50] : [56, 36, 44]));
  const p = B.male(Z, k, { blick, farbe: "seiten", verdeckt: blick == "kab", ...dick });
  const S = p([0, 0, 0]);
  if (blick != "kab") Z.linie(S[0] - 48, S[1], S[0] + 60, S[1], "duenn", { farbe: "#7b8a92", breite: 0.6 });
  winkel.forEach(w => bogen(Z, ...(w[4] ? p(w[4]) : S), ...w.slice(0, 4), undefined, w[5]));
  // Beschriftung direkt auf den Flächen, parallel zur Kante von a nach b. v rückt sie ins Innere.
  // Beschriftung direkt auf den Flächen, parallel zur Kante von a nach b. v rückt sie ins Innere.
  texte.forEach(([a, b, v, t, seite]) => {
    const [A, C] = [p(plus(a, v)), p(plus(b, v))];
    let w = (Math.atan2(C[1] - A[1], C[0] - A[0]) * 180) / Math.PI;
    if (w > 90.1 || w < -90) w -= 180;
    Z.text((A[0] + C[0]) / 2, (A[1] + C[1]) / 2, t, {
      gross: 5,
      fett: true,
      dreh: w,
      hof: seite == "links" ? BLAU.hell : seite == "rechts" ? "#c9ced1" : GRUEN.hell,
    });
  });
  return Z.svg({ rand: 3 });
};
L.schraegbild = erklaert(
  "kab",
  [[21, 0, 45, "45°", [50, 0, 0], 9]],
  [
    [[0, 0, 0], [50, 0, 0], [0, 0, 3.6], "volle Länge"],
    [[50, 0, 4], [50, 0, 40], [-3.4, 0, 0], "volle Länge"],
    [[50, 4, 0], [50, 54, 0], [0, 0, 4], "halbe", "rechts"],
  ],
);
L.isometrie = erklaert(
  "iso",
  [
    [22, 0, 30, "30°"],
    [22, 150, 180, "30°"],
  ],
  [
    [[0, 0, 0], [54, 0, 0], [0, 0, 5], "volle Länge"],
    [[0, 0, 0], [0, 42, 0], [0, 0, 5], "volle Länge", "links"],
    [[56, 0, 0], [56, 0, 37], [-4, 0, 0], "volle Länge"],
  ],
);
L.dimetrie = erklaert(
  "dim",
  [
    [50, 0, 7, "7°", null, 7],
    [19, 138, 180, "42°", null, 10],
  ],
  [
    [[0, 0, 0], [52, 0, 0], [0, 0, 5], "volle Länge"],
    [[0, 3, 0], [0, 46, 0], [0, 0, 7], "halbe", "links"],
    [[56, 0, 0], [56, 0, 37], [-4, 0, 0], "volle Länge"],
  ],
);

/* Geodreieck mit der Null auf (x, y). seite 1: Die lange Seite steigt nach rechts, -1: nach links. grad: der Winkel */
const geodreieck = (Z, x, y, grad, seite, halb = 62) => {
  const p = (r, g) => [x + seite * r * Math.cos((g * Math.PI) / 180), y + r * Math.sin((g * Math.PI) / 180)];
  // Der Körper des Geodreiecks liegt unter der langen Seite. w zählt wie auf der Winkelskala ab der langen Seite.
  const s = (r, w) => p(r, grad - w);
  Z.flaeche([s(halb, 0), s(halb, 180), s(halb, 90)], "#cfe9f3", { rand: TINTE, breite: 1.1 });
  Z.flaeche([[x, y], ...Array.from({ length: 13 }, (_, i) => s(39, (grad * i) / 12))], "#f7c9c4");
  for (let w = 5; w < 180; w += 5)
    Z.linie(...s(39 - (w % 10 ? 2.6 : 4.5), w), ...s(39, w), "duenn", { breite: 0.45 });
  for (let w = 30; w < 180; w += 30)
    if (w != grad) Z.text(...plus(s(31, w), [0, -1.7]), Math.min(w, 180 - w), { gross: 4.8 });
  for (let i = -5; i <= 5; i++)
    Z.linie(
      ...s(Math.abs(i) * 10, i < 0 ? 180 : 0),
      ...plus(
        s(Math.abs(i) * 10, i < 0 ? 180 : 0),
        s(4.5, 90).map((v, j) => v - [x, y][j]),
      ),
      "duenn",
      { breite: 0.5 },
    );
  Z.linie(...s(9, 90), ...s(halb - 7, 90), "duenn", { breite: 0.45, farbe: "#7b8a92" });
};
const winkel30 =
  (...S) =>
  () => {
    const Z = B.zeichnung();
    S.forEach(([x, seite]) => {
      geodreieck(Z, x, 0, 30, seite);
      Z.linie(x - seite * 30, 0, x + seite * 68, 0, "duenn", { breite: 0.8 });
      Z.linie(x, 0, x + seite * 68 * Math.cos(Math.PI / 6), 34, "voll", { breite: 1.7, farbe: "#1d62c9" });
      Z.kreis(x, 0, 2, { fuell: "#d8342a", farbe: "#fff", breite: 0.6 });
      Z.text(x - seite * 8, 5, "S", { gross: 7, fett: true, farbe: "#d8342a" });
      const m = [x + seite * 24.5 * Math.cos(Math.PI / 12), 24.5 * Math.sin(Math.PI / 12) - 2.2];
      Z.text(...m, "30°", { gross: 7, fett: true, farbe: "#a5140d", hof: "#f7c9c4" });
    });
    return Z.svg({ rand: 3 });
  };
L.winkel30 = winkel30([70, 1], [216, -1]);
L["winkel30-rechts"] = winkel30([70, 1]);

/* ---------- Lösungen fürs Zeichenbrett ---------- */
const hilfe =
  (k, blick) =>
  (Z, dx = 0, dy = 0) => {
    // der dünn vorgezeichnete Quader
    const b = K.BLICK[blick];
    const [[x0, x1], [y0, y1], [z0, z1]] = B.groesse(B.hol(k));
    const e = [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y1, z0],
      [x0, y1, z0],
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ].map(q => plus(K.papier(b, q), [dx, dy]));
    [
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [3, 7],
      [0, 1],
      [3, 0],
    ].forEach(([i, j]) => Z.linie(...e[i], ...e[j], "hilf"));
  };
L["loesung-6"] = () => {
  const Z = B.zeichnung();
  B.male(Z, T.saeule, { blick: "kab", verdeckt: true, farbe: "ohne", dick: 0.9 });
  B.male(Z, T.dach, { blick: "kab", verdeckt: true, farbe: "ohne", ort: [78, 0], dick: 0.9 });
  return Z.svg({ rand: 3 });
};
L["loesung-7"] = () => B.bild(T.startklotz, { blick: "iso", farbe: "ohne", dick: 0.9 });
L["loesung-8"] = () =>
  B.bild(T.weiche, { blick: "iso", farbe: "ohne", dick: 0.9, unter: hilfe(T.weiche, "iso") });
L["loesung-9"] = () =>
  B.bild(T.bruecke, { blick: "dim", farbe: "ohne", dick: 0.9, unter: hilfe(T.bruecke, "dim") });
L["loesung-9b"] = () =>
  B.bild(T.weiche, { blick: "dim", farbe: "ohne", dick: 0.9, unter: hilfe(T.weiche, "dim") });
L["loesung-13"] = () => B.bild(T.tor, { blick: "iso", farbe: "ohne", dick: 0.9, unter: hilfe(T.tor, "iso") });
const tafelLoesung = k => () => B.dreitafel(k, { dick: 0.9, gross: 5.6 });
L["loesung-11"] = tafelLoesung(T.tribuene);
L["loesung-12"] = tafelLoesung(T.geheimgang);

/* ---------- Stunde 7 ---------- */
WUERFEL.forEach((P, i) => {
  L[`wuerfel-${i + 1}`] = () => {
    // Jeder Würfel mit eigenen Kanten, von hinten nach vorne gemalt
    const Z = B.zeichnung();
    const t = P.length;
    const W = [];
    P.forEach((z, r) =>
      [...z].forEach((h, x) => {
        for (let q = 0; q < +h; q++) W.push([x, t - 1 - r, q]);
      }),
    );
    W.sort((a, b) => b[0] + b[1] - a[0] - a[1] || a[2] - b[2]);
    W.forEach(([x, y, z]) =>
      B.male(
        Z,
        { da: [["q", x * 10, x * 10 + 10, y * 10, y * 10 + 10, z * 10, z * 10 + 10]] },
        { blick: "iso", dick: 0.7 },
      ),
    );
    return Z.svg({ rand: 2 });
  };
});
L.unmoeglich = () => {
  const s = 3;
  const Z = B.zeichnung();
  const c = Math.cos(Math.PI / 6);
  const ort = ([a, b]) => [a * c * 10, (a / 2 + b) * 10];
  const rot = ([a, b]) => [b, s - a - b];
  let F = [
    [-1, -2],
    [-2, -1],
    [-2, s + 3],
    [s + 1, 0],
    [s, 0],
    [-1, s + 1],
  ];
  ["#ffe2a8", "#e8a94f", "#b9742c"].forEach(f => {
    Z.flaeche(F.map(ort), f, { rand: TINTE, breite: 1.1 });
    F = F.map(rot);
  });
  return Z.svg({ rand: 3 });
};

/* ---------- Stunde 11 ---------- */
L.tafelbild = () => {
  const Z = B.zeichnung();
  const k = quader(60, 40, 40, ["q", 0, 20, 0, 40, 20, 40]);
  const o = B.lage(B.hol(k), 12);
  const feld = { va: [-72, 12, 60, 40], sa: [12, 12, 40, 40], ds: [-72, -52, 60, 40] };
  Object.entries(feld).forEach(([a, [x, y, b, h]]) => {
    Z.flaeche(
      [
        [x - 6, y - 6],
        [x + b + 6, y - 6],
        [x + b + 6, y + h + 6],
        [x - 6, y + h + 6],
      ],
      B.SEITE[a].hell + "55",
    );
  });
  B.kreuz(Z, k, { ab: 12, weit: 10 });
  // Hilfslinien, die die Ansichten verbinden
  const h = { farbe: "#7b8a92", breite: 0.5 };
  [-72, -52, -12].forEach(x => Z.linie(x, 12, x, -12, "duenn", h));
  [12, 32, 52].forEach(y => Z.linie(-12, y, 12, y, "duenn", h));
  [-12, -52].forEach(y => Z.linie(-12, y, -y, y, "duenn", h).linie(-y, y, -y, 12, "duenn", h));
  ["va", "sa", "ds"].forEach(a =>
    B.male(Z, k, { blick: a, ort: o[a], verdeckt: true, farbe: "seiten", ...dick }),
  );
  Z.text(-42, 62, "Vorderansicht", { gross: 6.4, fett: true, farbe: GRUEN.farbe });
  Z.text(38, 62, "Seitenansicht von links", { gross: 6.4, fett: true, farbe: BLAU.farbe });
  Z.text(-42, -67, "Draufsicht", { gross: 6.4, fett: true, farbe: ROT.farbe });
  Z.text(47, -40, "45°", { gross: 6.4, fett: true });
  return Z.svg({ rand: 3 });
};
L.methode3 = () => {
  const Z = B.zeichnung();
  const k = quader(40, 30, 26, ["q", 0, 14, 0, 26, 15, 30]);
  const setz = (x, y, oben, titel) => {
    const m = (a, dx, dy) =>
      B.male(Z, k, { blick: a, ort: [x + dx, y + dy], verdeckt: true, farbe: "seiten", ...dick });
    m("va", 0, 0);
    if (oben) {
      m("ds", 0, 38);
      m("sa", -12, 0);
    } else {
      m("ds", 0, -34);
      m("sa", 52 + 26, 0);
    }
    const mitte = oben ? x + 2 : x + 39;
    Z.text(mitte, 74, titel, { gross: 7, fett: true });
    // Zeichen für die Projektionsmethode: Kegelstumpf und zwei Kreise
    const [a, b] = oben ? [mitte + 14, mitte - 9] : [mitte - 12, mitte + 11];
    const v = -52;
    [
      [a - 8, v - 4, a + 8, v - 7.5],
      [a + 8, v - 7.5, a + 8, v + 7.5],
      [a + 8, v + 7.5, a - 8, v + 4],
      [a - 8, v + 4, a - 8, v - 4],
    ].forEach(l => Z.linie(...(oben ? l : l), "voll", { breite: 0.9 }));
    Z.kreis(b, v, 7.5, { breite: 0.9 }).kreis(b, v, 4, { breite: 0.9 });
    Z.linie(Math.min(a, b) - 12, v, Math.max(a, b) + 12, v, "punkt", { breite: 0.5 });
  };
  setz(0, 0, false, "Europa");
  setz(150, 0, true, "USA");
  return Z.svg({ rand: 4 });
};

/* ---------- Stunde 13 ---------- */
L["plan-lesen"] = () => {
  const Z = B.zeichnung();
  const k = quader(60, 40, 40, ["q", 0, 20, 0, 40, 20, 40]);
  // vergilbtes Blatt mit Eselsohr
  Z.flaeche(
    [
      [-84, -64],
      [62, -64],
      [66, 60],
      [54, 66],
      [-80, 64],
    ],
    "#f3dfae",
    { rand: TINTE, breite: 1.1 },
  );
  Z.flaeche(
    [
      [54, 66],
      [55, 57],
      [66, 60],
    ],
    "#dcc07e",
    { rand: TINTE, breite: 1.1 },
  );
  const o = B.lage(B.hol(k), 8);
  B.kreuz(Z, k, { ab: 8, weit: 5 });
  ["va", "sa", "ds"].forEach(a =>
    B.male(Z, k, { blick: a, ort: o[a], verdeckt: true, farbe: "ohne", ...dick }),
  );
  // daneben in drei Schritten der Körper
  const klein = f => ({
    da: k.da.map(([q, ...m]) => [q, ...m.map(x => x * f)]),
    weg: k.weg.map(([q, ...m]) => [q, ...m.map(x => x * f)]),
  });
  const huelle = klein(0.62);
  Z.pfeil(74, 0, 90, 0, "#f0ab4a");
  B.male(Z, { da: huelle.da }, { blick: "iso", ort: [120, 14], farbe: "ohne", dick: 0.8, tinte: "#1d62c9" });
  B.male(Z, huelle, { blick: "iso", ort: [120, -60], ...dick });
  nummer(Z, 100, 58, "1");
  nummer(Z, 100, -14, "2");
  return Z.svg({ rand: 3 });
};

/* ---------- Bilder neben den Aufgaben auf dem Zeichenblatt ---------- */
// Maße an ein Raumbild, wie masse(…) in modul-2-4-1.js
const kette = (A, f, v) => A.slice(1).map((b, i) => [f(A[i]), f(b), v]);
const masse = (b, h, t, x = [], z = []) => [
  ...(x.length ? kette([0, ...x, b], a => [a, 0, 0], [0, -9, 0]) : []),
  [
    [0, 0, 0],
    [b, 0, 0],
    [0, x.length ? -21 : -9, 0],
  ],
  ...(z.length ? kette([0, ...z, h], a => [b, 0, a], [8, 0, 0]) : []),
  [
    [b, 0, 0],
    [b, 0, h],
    [z.length ? 20 : 9, 0, 0],
  ],
  [
    [0, 0, 0],
    [0, t, 0],
    [-9, 0, 0],
  ],
];
const zug = (Z, P, art, o) => P.slice(1).forEach((p, i) => Z.linie(...P[i], ...p, art, o));
const punkt = (Z, x, y, farbe = "#1d62c9") =>
  Z.kreis(x, y, 1.7, { fuell: farbe, farbe: "#fff", breite: 0.4 });

L.aufwaermen = () => {
  const Z = B.zeichnung();
  [
    [8, 74, 78, 82],
    [8, 62, 78, 66],
  ].forEach(l => {
    Z.linie(...l, "skizze", { breite: 1 });
    punkt(Z, l[0], l[1], "#3aa01e");
    punkt(Z, l[2], l[3], "#d8342a");
  });
  const quadrat = [
    [8, 6],
    [48, 6],
    [48, 46],
    [8, 46],
    [8, 6],
  ];
  zug(Z, quadrat, "skizze", { breite: 1 });
  Z.kreis(28, 26, 19.6, { breite: 1.6, farbe: "#2b3338" });
  [
    [28, 6],
    [48, 26],
    [28, 46],
    [8, 26],
  ].forEach(p => punkt(Z, ...p));
  zug(
    Z,
    quadrat.map(([x, y]) => [x + 46, y]),
    "skizze",
    { breite: 1 },
  );
  [
    [74, 6],
    [94, 26],
    [74, 46],
    [54, 26],
  ].forEach(p => punkt(Z, ...p));
  return Z.svg({ rand: 3 });
};
L.rampe = () => {
  const Z = B.zeichnung();
  zug(
    Z,
    [
      [0, 0],
      [60, 0],
      [60, 40],
      [0, 40],
      [0, 0],
    ],
    "skizze",
    { breite: 0.6 },
  );
  [
    [20, 38, 20, 42],
    [40, 38, 40, 42],
    [58, 10, 62, 10],
    [58, 20, 62, 20],
    [58, 30, 62, 30],
  ].forEach(l => Z.linie(...l, "skizze", { breite: 0.6 }));
  zug(
    Z,
    [
      [0, 0],
      [60, 0],
      [60, 10],
      [20, 40],
      [0, 40],
      [0, 0],
    ],
    "skizzeDick",
    { breite: 1.4 },
  );
  zug(
    Z,
    [
      [6, 40],
      [6, 62],
      [20, 57],
      [6, 52],
    ],
    "skizzeDick",
    { breite: 1.4 },
  );
  Z.kreis(12, 44.4, 4, { breite: 1.3, farbe: "#2b3338" });
  return Z.svg({ rand: 3 });
};
L.traumbahn = () => {
  const Z = B.zeichnung();
  const s = (P, o) => zug(Z, P, "skizzeDick", { breite: 1.2, ...o });
  // Trichter, Looping, Tunnel, Treppe, Korb
  s([
    [2, 96],
    [12, 82],
    [12, 74],
  ]);
  s([
    [28, 96],
    [18, 82],
    [18, 74],
  ]);
  s([
    [15, 70],
    [52, 60],
  ]);
  Z.kreis(64, 72, 13, { breite: 1.2, farbe: "#2b3338" });
  s([
    [60, 59],
    [96, 52],
  ]);
  Z.flaeche(
    [
      [86, 44],
      [118, 44],
      [118, 58],
      [110, 66],
      [94, 66],
      [86, 58],
    ],
    "#e9eef0",
    { rand: "#2b3338", breite: 1.2 },
  );
  s([
    [108, 40],
    [122, 32],
  ]);
  s([
    [118, 28],
    [104, 28],
    [104, 20],
    [90, 20],
    [90, 12],
    [76, 12],
    [76, 4],
    [60, 4],
  ]);
  s([
    [56, 2],
    [52, -14],
    [30, -14],
    [26, 2],
  ]);
  Z.kreis(15, 90, 3.6, { breite: 1.1, farbe: "#2b3338", fuell: "#e8483b" });
  Z.kreis(41, -8, 3.6, { breite: 1.1, farbe: "#2b3338", fuell: "#e8483b" });
  const t = (x, y, w) => Z.text(x, y, w, { gross: 6.2, fett: true, farbe: "#1d62c9" });
  t(44, 92, "Trichter");
  t(98, 80, "Looping");
  t(137, 50, "Tunnel");
  t(80, 32, "Treppe");
  t(14, -10, "Korb");
  return Z.svg({ rand: 3 });
};
L["linien-ueben"] = () => {
  const Z = B.zeichnung();
  const feld = (x, y, t) => {
    zug(
      Z,
      [
        [x, y],
        [x + 40, y],
        [x + 40, y + 30],
        [x, y + 30],
        [x, y],
      ],
      "duenn",
      { breite: 0.5, farbe: "#7b8a92" },
    );
    Z.text(x + 20, y - 6.5, t, { gross: 5 });
  };
  feld(0, 46, "waagrecht");
  feld(48, 46, "senkrecht");
  feld(0, 0, "schräg");
  feld(48, 0, "gestrichelt");
  [0, 1, 2].forEach(i => {
    const f = i ? {} : { farbe: "#1d62c9" };
    Z.linie(5, 70 - i * 6, 35, 70 - i * 6, "voll", { breite: 1.2, ...f });
    Z.linie(55 + i * 6, 51, 55 + i * 6, 71, "voll", { breite: 1.2, ...f });
    Z.linie(4 + i * 8, 4, 24 + i * 8 - (i == 2 ? 6 : 0), 24 - (i == 2 ? 6 : 0), "duenn", {
      breite: 0.8,
      ...f,
    });
    Z.linie(53, 24 - i * 6, 83, 24 - i * 6, "strich", { breite: 0.8, ...f });
  });
  return Z.svg({ rand: 2 });
};
L["zaun-anfang"] = () => {
  const Z = B.zeichnung();
  zug(
    Z,
    [
      [0, 0],
      [100, 0],
      [100, 30],
      [0, 30],
      [0, 0],
    ],
    "hilf",
    { breite: 0.6 },
  );
  for (let i = 1; i < 10; i++) Z.linie(i * 10, -1.6, i * 10, 1.6, "hilf", { breite: 0.6 });
  [10, 20, 30].forEach(x => Z.linie(x, 0, x, 30, "hilf", { breite: 0.6 }));
  Z.mass(0, 0, 100, 0, [0, -20], "100", { gross: 6.4 });
  Z.mass(0, 0, 30, 0, [0, -10], "30", { gross: 6.4 });
  Z.mass(0, 30, 10, 30, [0, 7], "10", { gross: 6.4 });
  punkt(Z, 0, 0, "#d8342a");
  Z.text(-7, -3, "S", { gross: 7, fett: true, farbe: "#d8342a" });
  return Z.svg({ rand: 2 });
};
L.rauten = () => {
  const Z = B.zeichnung();
  const a = 10;
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 6; j++) {
      const [x, y] = [i * a, j * a];
      if ((i + j) % 2) continue;
      if (!j || j == 5 || !i || i == 8) continue;
      Z.flaeche(
        [
          [x - a, y],
          [x, y - a],
          [x + a, y],
          [x, y + a],
        ],
        i % 2 ? "#4fa8ef" : "#ffffff",
        { rand: TINTE, breite: 0.8 },
      );
    }
  return Z.svg({ rand: 2 });
};
const mitMass =
  (k, m, o = {}) =>
  () =>
    B.bild(k, { blick: "iso", mass: m, gross: 6.4, dick: 1.1, rand: 2, ...o });
L["aufgabe-6"] = () => {
  const Z = B.zeichnung();
  const p = B.male(Z, T.saeule, { blick: "iso", ort: [0, 0], ...dick });
  const m = (b, h, t) => [
    [
      [0, 0, 0],
      [b, 0, 0],
      [0, -11, 0],
    ],
    [
      [b, 0, 0],
      [b, 0, h],
      [11, 0, 0],
    ],
    [
      [0, 0, 0],
      [0, t, 0],
      [-11, 0, 0],
    ],
  ];
  B.masse(Z, p, m(40, 60, 30), 8.4);
  const d = {
    da: [
      [
        "v",
        [
          [0, 0],
          [50, 0],
          [25, 40],
        ],
        0,
        60,
      ],
    ],
  };
  const q = B.male(Z, d, { blick: "iso", ort: [110, 0], ...dick });
  B.masse(
    Z,
    q,
    [
      ...m(50, 40, 60).filter((_, i) => i != 1),
      [
        [25, 0, 0],
        [25, 0, 40],
        [36, 0, 0],
      ],
    ],
    8.4,
  );
  return Z.svg({ rand: 2 });
};
L["aufgabe-8"] = mitMass(T.weiche, masse(70, 40, 50, [15, 35, 50], [20, 30]));
L["aufgabe-9"] = mitMass(T.bruecke, masse(80, 40, 50, [25, 55], [25]));
L["aufgabe-11"] = mitMass(T.tribuene, masse(60, 45, 40, [20, 40], [15, 30]), { farbe: "seiten" });
L["aufgabe-12"] = () => {
  const Z = B.zeichnung();
  const p = B.male(Z, T.geheimgang, { blick: "iso", verdeckt: true, ...dick });
  B.masse(
    Z,
    p,
    [
      ...kette([0, 20, 40, 60], a => [a, 0, 0], [0, -9, 0]),
      [
        [0, 0, 0],
        [60, 0, 0],
        [0, -21, 0],
      ],
      [
        [60, 0, 0],
        [60, 0, 25],
        [8, 0, 0],
      ],
      [
        [60, 0, 25],
        [60, 0, 40],
        [8, 0, 0],
      ],
      [
        [60, 0, 0],
        [60, 0, 40],
        [20, 0, 0],
      ],
      ...kette([0, 15, 25, 40], a => [0, a, 0], [-8, 0, 0]),
      [
        [0, 0, 0],
        [0, 40, 0],
        [-20, 0, 0],
      ],
      [
        [0, 40, 0],
        [0, 40, 5],
        [0, 8, 0],
      ],
      [
        [0, 40, 5],
        [0, 40, 15],
        [0, 8, 0],
      ],
    ],
    5.6,
  );
  return Z.svg({ rand: 2 });
};
L["aufgabe-13"] = () => {
  const Z = B.zeichnung();
  Z.flaeche(
    [
      [-84, -64],
      [64, -64],
      [68, 60],
      [56, 66],
      [-82, 64],
    ],
    "#f3dfae",
    { rand: TINTE, breite: 1.1 },
  );
  Z.flaeche(
    [
      [56, 66],
      [57, 57],
      [68, 60],
    ],
    "#dcc07e",
    { rand: TINTE, breite: 1.1 },
  );
  const o = B.lage(B.hol(T.tor), 10);
  B.kreuz(Z, T.tor, { ab: 10, weit: 5 });
  ["va", "sa", "ds"].forEach(a =>
    B.male(Z, T.tor, { blick: a, ort: o[a], verdeckt: true, farbe: "ohne", ...dick }),
  );
  return Z.svg({ rand: 2 });
};
// Stunde 10: Tafelschwamm und drei Skizzen
L.pult = () => {
  const Z = B.zeichnung();
  B.male(Z, quader(52, 18, 30), { blick: "iso", ort: [40, 48], farbe: ["#c98a10", "#ffe27a"], ...dick });
  [
    [48, 58],
    [58, 68],
    [70, 71],
    [64, 62],
    [76, 80],
    [32, 60],
    [22, 70],
    [27, 64],
  ].forEach(([x, y]) => Z.kreis(x, y, 1.3, { fuell: "#c98a10", farbe: "#c98a10", breite: 0 }));
  const skizze = (x, y, b, h, t, f) => {
    zug(
      Z,
      [
        [x, y],
        [x + b, y],
        [x + b, y + h],
        [x, y + h],
        [x, y],
      ],
      "skizzeDick",
      { breite: 1.2 },
    );
    Z.text(x + b / 2, y - 8, t, { gross: 6, fett: true, farbe: f });
  };
  skizze(-2, 14, 39, 13.5, "vorne", GRUEN.farbe);
  skizze(48, 14, 22.5, 13.5, "links", BLAU.farbe);
  skizze(82, 14, 39, 22.5, "oben", ROT.farbe);
  return Z.svg({ rand: 2 });
};
// Stunde 14: drei Ideen, Rasterskizze, Dreitafelbild
const HAUS = T.anhaenger.da[0][1];
L.ideen = () => {
  const Z = B.zeichnung();
  const s = (P, dx, dy) =>
    zug(
      Z,
      [...P, P[0]].map(([x, y]) => [x + dx, y + dy]),
      "skizzeDick",
      { breite: 1.2 },
    );
  s(
    [
      [0, 8],
      [26, 8],
      [26, 0],
      [46, 18],
      [26, 36],
      [26, 28],
      [0, 28],
    ],
    0,
    48,
  );
  s(
    [
      [5, 14],
      [11, 14],
      [11, 21],
      [5, 21],
    ],
    0,
    48,
  );
  s(HAUS, 58, 46);
  s(
    [
      [17, 24],
      [23, 24],
      [23, 30],
      [17, 30],
    ],
    58,
    46,
  );
  s(
    [
      [0, 0],
      [30, 0],
      [30, 10],
      [10, 10],
      [10, 16],
      [24, 16],
      [24, 25],
      [10, 25],
      [10, 30],
      [30, 30],
      [30, 40],
      [0, 40],
    ],
    34,
    -4,
  );
  s(
    [
      [2.5, 32],
      [8, 32],
      [8, 37.5],
      [2.5, 37.5],
    ],
    34,
    -4,
  );
  // Haken bei der Lieblingsidee
  Z.linie(100, 78, 105, 72, "skizzeDick", { breite: 1.8, farbe: "#3aa01e" }).linie(
    105,
    72,
    115,
    86,
    "skizzeDick",
    { breite: 1.8, farbe: "#3aa01e" },
  );
  return Z.svg({ rand: 3 });
};
const karo = (Z, x0, y0, x1, y1) => {
  for (let x = x0; x <= x1; x += 5) Z.linie(x, y0, x, y1, "duenn", { breite: 0.3, farbe: "#b9d3dd" });
  for (let y = y0; y <= y1; y += 5) Z.linie(x0, y, x1, y, "duenn", { breite: 0.3, farbe: "#b9d3dd" });
};
L["anhaenger-raster"] = () => {
  const Z = B.zeichnung();
  karo(Z, -20, -20, 60, 55);
  zug(Z, [...HAUS, HAUS[0]], "voll", { breite: 1.4 });
  zug(
    Z,
    [
      [15, 25],
      [25, 25],
      [25, 30],
      [15, 30],
      [15, 25],
    ],
    "voll",
    { breite: 1.4 },
  );
  Z.linie(20, -5, 20, 48, "punkt", { breite: 0.8, mal: 1.1, farbe: "#a5140d" });
  Z.mass(0, 0, 40, 0, [0, -13], "40", { gross: 6.4 });
  Z.mass(40, 0, 40, 40, [13, 0], "40", { gross: 6.4 });
  return Z.svg({ rand: 1 });
};
L["anhaenger-tafel"] = () => B.dreitafel(T.anhaenger, { dick: 1.1, gross: 6, ab: 10, rand: 2 });
L["anhaenger-raum"] = () => {
  const Z = B.zeichnung();
  [
    ["kab", 0, 62, "Schrägbild"],
    ["iso", 72, 56, "Isometrie"],
    ["dim", 34, -8, "Dimetrie"],
  ].forEach(([b, x, y, t]) => {
    B.male(Z, T.anhaenger, { blick: b, ort: [x, y], ...dick });
    Z.text(x + 20, y - 10, t, { gross: 6, fett: true });
  });
  return Z.svg({ rand: 2 });
};

/* ---------- Seite murmelbahn.html: die Teile für den 3D-Drucker, nebeneinander aufgestellt ---------- */
const aufgestellt =
  (teile, spalten, farbe = "holz", dick = 1.3) =>
  () => {
    const Z = B.zeichnung();
    const kasten = k => {
      const P = B.hol(k).E.map(p => K.papier(K.BLICK.iso, p));
      const [x, y] = [0, 1].map(i => P.map(p => p[i]));
      return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
    };
    const M = teile.map(([k, name]) => ({ k, name, q: kasten(k) }));
    const weit = Math.max(...M.map(({ q }) => q[2] - q[0])) + 14;
    let y = 0;
    for (let i = 0; i < M.length; i += spalten) {
      const R = M.slice(i, i + spalten);
      y -= Math.max(...R.map(({ q }) => q[3] - q[1])) + 26;
      R.forEach(({ k, name, q }, j) => {
        const m = weit * (j + (spalten - R.length) / 2);
        B.male(Z, k, { blick: "iso", farbe, ort: [m - (q[0] + q[2]) / 2, y - q[1]], dick });
        if (name) Z.text(m, y - 14, name, { gross: 10, fett: true });
      });
    }
    return Z.svg({ rand: 2 });
  };
const WAHL = THEMEN.i241.kapitel[3].schritte[0].daten.teile;
const KARTEN = THEMEN.i241.kapitel[4].schritte[3].daten.karten;
const WEGWEISER = { da: [["v", T.wegweiser.form, 0, 5]], weg: [["v", T.wegweiser.loch[0], 0, 5]] };
L["druck-zeichenbrett"] = aufgestellt(
  [
    [WEGWEISER, "Wegweiser"],
    [T.saeule, "Säule"],
    [T.dach, "Dach"],
    [T.startklotz, "Startklotz"],
    [T.weiche, "Weiche"],
    [T.bruecke, "Brücke"],
    [T.tribuene, "Tribüne"],
    [T.geheimgang, "Geheimgang"],
    [T.tor, "Walburgas Tor"],
  ],
  3,
);
L["druck-veraenderungen"] = aufgestellt(
  WAHL.map(t => [t.k, t.name]),
  2,
);
L["druck-geheimkarten"] = aufgestellt(
  KARTEN.map((t, i) => [t.k, String(i + 1)]),
  3,
);
L["druck-tribuene"] = aufgestellt([[T.tribuene]], 1, "seiten", 0.7);
L["druck-anhaenger"] = aufgestellt([[T.anhaenger]], 1, "holz", 0.5);

const nur = process.argv.slice(2);
Object.entries(L).forEach(([n, f]) => {
  if (nur.length && !nur.includes(n)) return;
  fs.writeFileSync(`${SEITE}bilder/murmelbahn/${n}.svg`, f() + "\n");
});

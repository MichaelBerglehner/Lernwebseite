/* Informatik, Modul 2.4.2: Grundlagen des Computer Aided Design (Filomena spinnt). 14 Kacheln für Klasse 8.

   Jede Kachel dauert etwa 45 Minuten und besteht aus Schritten. Ein Schritt ist eine Bildschirmseite (oder mehrere, wenn er mehrere Aufgaben hat).
   Bei art steht, was für ein Schritt es ist, bei min die Zeit in Minuten, bei hilfe stehen die Tipps. zusatz: "Für Schnelle" zählt nicht zur Zeit.
   Alle Arten von Schritten sind in der Anleitung erklärt: README.md in diesem Ordner.

   art "spiel": Welche es gibt und welche daten sie brauchen, steht oben in js/werkzeuge/werkzeuge-2-4-2.js.
   {Skizze} oder {Linear austragen} wird im Text zu einem kleinen Schild mit dem Zeichen des Befehls. Welche es gibt, steht hier bei BEFEHLE.
   Ändert Onshape einen Namen, reicht es, ihn in den Texten zu ändern und bei BEFEHLE einzutragen.
   Die Bilder der Teile werden nicht von Hand gezeichnet: Man beschreibt den Bauplan, und js/modell/bauen.js berechnet jede Ansicht. */
{
  const M = "bilder/filomena/";
  const FIG = "bilder/figuren/";

  // Befehle in Onshape und ihr Zeichen aus bilder/filomena/befehle
  const BEFEHLE = {
    Skizze: "skizze", "Linear austragen": "austragen", Rotieren: "rotieren", Ausformung: "ausformung", Ebene: "ebene", Verrundung: "verrunden", Fase: "fase", Spiegeln: "spiegeln",
    Text: "text", Linie: "linie", "Ecken-Rechteck": "rechteck", Mittelpunktrechteck: "mittelrechteck", Mittelpunktkreis: "kreis", "3-Punkt-Bogen": "bogen", Vieleck: "vieleck", Punkt: "punkt", Wandung: "wandung",
    Bemaßung: "mass", Trimmen: "trimmen", "grüner Haken": "haken", "grünen Haken": "haken", Waage: "waage", Ansichtswürfel: "wuerfel", "Aussehen bearbeiten …": "aussehen",
    Variable: "variable", Muster: "muster", "Version erstellen": "version", "Material zuweisen …": "material", "Exportieren …": "export", "Zeichnung erstellen von …": "zeichnung",
  };

  // Maße: masse(60, 30, 40) misst Breite, Tiefe und Höhe eines Körpers, dessen Ecke links vorne unten bei (x, y, 0) liegt
  const masse = (B, T, H, x = 0, y = 0) => [
    [[x, y, 0], [x + B, y, 0], [0, -9, 0]],
    [[x + B, y, 0], [x + B, y + T, 0], [9, 0, 0]],
    [[x, y, 0], [x, y, H], [-9, 0, 0]],
  ];

  /* ---------- Die Teile für das Rennen ----------
     plan: Bauplan wie in js/modell/bauen.js, masse: Maße am fertigen Modell, volumen: genauer Wert bei runden Teilen.
     mass bei einem Schritt sind die Maße in der Skizze: [von, bis, Versatz, Text]. */
  const PFEIL = [[0, 0], [35, 0], [35, -8], [60, 7], [35, 22], [35, 14], [0, 14]];
  const RINNE = (l, b = 24, h = 12, w = 3) => ({
    plan: [{ tu: "austragen", auf: "rechts", form: { punkte: [[0, 0], [b, 0], [b, h], [b - w, h], [b - w, w], [w, w], [w, h], [0, h]] }, tiefe: l, name: "Rinne", mass: [[[0, 0], [b, 0], [0, -4]], [[b, 0], [b, h], [4, 0]], [[w, h], [b - w, h], [0, 3.5]], [[b / 2, 0], [b / 2, w], [0, 0]], [[0, h], [w, h], [0, 3.5]]] }],
    masse: [[[0, 0, 0], [l, 0, 0], [0, -9, 0]], [[l, 0, 0], [l, b, 0], [10, 0, 0]], [[l, b, 0], [l, b, h], [8, 0, 0]], [[l, w, h], [l, b - w, h], [0, 0, 6]]],
  });
  const TEILE = {
    startklotz: {
      plan: [{ tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 60, 30] }, tiefe: 40, name: "Klotz", mass: [[[0, 0], [60, 0], [0, -6]], [[60, 0], [60, 30], [6, 0]]] }],
      masse: masse(60, 30, 40),
    },
    turm: {
      plan: [{ tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 40, 40] }, tiefe: 90, name: "Turm" }],
      masse: masse(40, 40, 90).slice(0, 2),
    },
    pfeil: {
      plan: [{ tu: "austragen", auf: "oben", form: { punkte: PFEIL }, tiefe: 4, name: "Pfeil", mass: [[[0, 14], [35, 14], [0, 7]], [[0, 0], [0, 14], [-6, 0]], [[0, -8], [60, -8], [0, -7]], [[35, -8], [35, 0], [-6, 0]], [[60, -8], [60, 7], [6, 0]], [[60, -8], [60, 22], [16, 0]]] }],
      masse: [[[0, 14, 4], [35, 14, 4], [0, 7, 0]], [[0, 0, 4], [0, 14, 4], [-6, 0, 0]], [[0, -8, 4], [60, -8, 4], [0, -7, 0]], [[35, -8, 4], [35, 0, 4], [-6, 0, 0]], [[60, -8, 4], [60, 7, 4], [6, 0, 0]], [[60, -8, 4], [60, 22, 4], [16, 0, 0]]],
    },
    doppelpfeil: {
      plan: [{ tu: "austragen", auf: "oben", form: { punkte: [[0, 15], [25, 0], [25, 8], [65, 8], [65, 0], [90, 15], [65, 30], [65, 22], [25, 22], [25, 30]] }, tiefe: 4, name: "Doppelpfeil" }],
      masse: [[[0, 0, 4], [90, 0, 4], [0, -9, 0]], [[25, 30, 4], [65, 30, 4], [0, 7, 0]], [[90, 0, 4], [90, 30, 4], [8, 0, 0]], [[45, 8, 4], [45, 22, 4], [0, 0, 0]]],
    },
    rampe: {
      plan: [{ tu: "austragen", auf: "vorn", form: { punkte: [[0, 0], [60, 0], [0, 25]] }, tiefe: 30, name: "Rampe", mass: [[[0, 0], [60, 0], [0, -6]], [[0, 0], [0, 25], [-6, 0]]] }],
      masse: masse(60, 30, 25, 0, -30),
    },
    rinne: RINNE(80),
    treppe: {
      plan: [{ tu: "austragen", auf: "rechts", form: { punkte: [[0, 0], [45, 0], [45, 45], [30, 45], [30, 30], [15, 30], [15, 15], [0, 15]] }, tiefe: 50, name: "Tribüne" }],
      masse: [[[0, 0, 0], [50, 0, 0], [0, -9, 0]], [[50, 0, 0], [50, 45, 0], [9, 0, 0]], [[50, 45, 0], [50, 45, 45], [9, 0, 0]], [[50, 0, 0], [50, 0, 15], [0, -8, 0]]],
    },
    tor: {
      plan: [
        { tu: "austragen", auf: "vorn", form: { rechteck: [0, 0, 60, 50] }, tiefe: 20, name: "Block", mass: [[[0, 0], [60, 0], [0, -6]], [[60, 0], [60, 50], [6, 0]]] },
        { tu: "austragen", auf: "vorn", ab: 20, form: { rechteck: [18, 0, 42, 28] }, alles: true, was: "weg", dazu: { alles: false, gegen: true, tiefe: 20 }, name: "Durchfahrt", mass: [[[18, 28], [42, 28], [0, 5]], [[42, 0], [42, 28], [5, 0]], [[0, 0], [18, 0], [0, -6]]] },
        { tu: "austragen", auf: "vorn", form: [{ rechteck: [0, 50, 12, 60] }, { rechteck: [48, 50, 60, 60] }], tiefe: 20, was: "dazu", name: "Zinnen", mass: [[[0, 60], [12, 60], [0, 5]], [[60, 50], [60, 60], [6, 0]], [[48, 60], [60, 60], [0, 5]]] },
      ],
      masse: [[[0, -20, 0], [60, -20, 0], [0, -11, 0]], [[60, -20, 0], [60, 0, 0], [9, 0, 0]], [[60, 0, 0], [60, 0, 60], [10, 0, 0]], [[0, -20, 0], [0, -20, 50], [-9, 0, 0]], [[18, -20, 28], [42, -20, 28], [0, 0, 6]], [[42, -20, 0], [42, -20, 28], [6, 0, 0]], [[0, -20, 60], [12, -20, 60], [0, 0, 6]]],
    },
  };
  TEILE.torfenster = {
    plan: [...TEILE.tor.plan, { tu: "austragen", auf: "vorn", ab: 20, form: [{ rechteck: [6, 32, 12, 42] }, { rechteck: [48, 32, 54, 42] }], alles: true, was: "weg", name: "Fenster" }],
    masse: [[[6, -20, 42], [12, -20, 42], [0, 0, 6]], [[12, -20, 32], [12, -20, 42], [5, 0, 0]], [[0, -20, 32], [6, -20, 32], [0, 0, -6]], [[54, -20, 0], [54, -20, 32], [0, 0, 0]]],
  };
  // Drehteil aus einem Profil: Punkte [Abstand von der Achse, Höhe]. Das genaue Volumen wird ausgerechnet, denn das Modell hier besteht aus kurzen Strecken.
  const dreh = (P, mass, masse) => ({
    plan: [{ tu: "rotieren", auf: "vorn", form: { punkte: P }, name: "Drehteil", mass }],
    volumen: Math.abs(P.reduce((s, a, i) => {
      const b = P[(i + 1) % P.length];
      return s + ((b[1] - a[1]) * (a[0] * a[0] + a[0] * b[0] + b[0] * b[0]) * Math.PI) / 3;
    }, 0)),
    masse,
  });
  const quadrat = a => ({ rechteck: [-a / 2, -a / 2, a / 2, a / 2] });
  const hoehe = (a, h) => [[-a / 2, -a / 2, 0], [-a / 2, -a / 2, h], [-9, 0, 0]];
  Object.assign(TEILE, {
    pyramide: {
      plan: [{ tu: "ausformung", auf: "oben", form: quadrat(40), spitze: [0, 0], tiefe: 45, name: "Pyramide", mass: [[[-20, -20], [20, -20], [0, -5]], [[20, -20], [20, 20], [5, 0]]], hoch: [hoehe(40, 45)] }],
      masse: [[[-20, -20, 0], [20, -20, 0], [0, -9, 0]], [[20, -20, 0], [20, 20, 0], [9, 0, 0]], hoehe(40, 45)],
    },
    sockel: {
      plan: [{ tu: "ausformung", auf: "oben", form: quadrat(40), oben: quadrat(20), tiefe: 30, name: "Sockel", mass: [[[-20, -20], [20, -20], [0, -5]], [[20, -20], [20, 20], [5, 0]]], hoch: [hoehe(40, 30)], mass2: [[[-10, -10], [10, -10], [0, -5]]] }],
      masse: [[[-20, -20, 0], [20, -20, 0], [0, -9, 0]], [[20, -20, 0], [20, 20, 0], [9, 0, 0]], hoehe(40, 30), [[-10, 10, 30], [10, 10, 30], [0, 0, 7]]],
    },
    obelisk: {
      plan: [
        { tu: "austragen", auf: "oben", form: quadrat(20), tiefe: 50, name: "Säule" },
        { tu: "ausformung", auf: "oben", ab: 50, form: quadrat(20), spitze: [0, 0], tiefe: 15, was: "dazu", name: "Spitze" },
      ],
      masse: [[[-10, -10, 0], [10, -10, 0], [0, -7, 0]], [[10, -10, 0], [10, 10, 0], [7, 0, 0]], [[-10, -10, 0], [-10, -10, 50], [-7, 0, 0]], [[-10, -10, 50], [-10, -10, 65], [-7, 0, 0]]],
    },
    kegel: dreh([[0, 0], [15, 0], [0, 40]], [[[0, 0], [15, 0], [0, -4]], [[0, 0], [0, 40], [-5, 0]]], [[[-15, 0, 0], [15, 0, 0], [0, 0, -7], "Ø 30"], [[-15, 0, 0], [-15, 0, 40], [-7, 0, 0]]]),
    huetchen: dreh([[0, 0], [18, 0], [18, 3], [12, 3], [3, 40], [0, 40]],
      [[[0, 0], [18, 0], [0, -4]], [[18, 0], [18, 3], [4, 0]], [[0, 0], [0, 40], [-5, 0]], [[0, 3], [12, 3], [0, 4]], [[0, 40], [3, 40], [0, 4]]],
      [[[-18, 0, 0], [18, 0, 0], [0, 0, -7], "Ø 36"], [[-12, 0, 3], [12, 0, 3], [0, 0, 7], "Ø 24"], [[-3, 0, 40], [3, 0, 40], [0, 0, 5], "Ø 6"], [[-18, 0, 0], [-18, 0, 40], [-7, 0, 0]], [[18, 0, 0], [18, 0, 3], [7, 0, 0]]]),
    reifen: dreh([[10, 0], [15, 0], [15, 5], [10, 5]],
      [[[0, 0], [10, 0], [0, -3]], [[0, 0], [15, 0], [0, -6.5]], [[15, 0], [15, 5], [3, 0]]],
      [[[-15, 0, 0], [15, 0, 0], [0, -22, 0], "Ø 30"], [[-10, 0, 5], [10, 0, 5], [0, 0, 0], "Ø 20"], [[15, 0, 0], [15, 0, 5], [10, 0, 0]]]),
    murmel: {
      plan: [{ tu: "rotieren", auf: "vorn", form: { punkte: [[0, 0], { bis: [0, 16], mitte: [0, 8], links: true }] }, name: "Murmel" }],
      volumen: (4 / 3) * Math.PI * 512,
      masse: [[[-8, 0, 8], [8, 0, 8], [0, 0, -13], "Ø 16"]],
    },
    pokal: dreh([[0, 0], [16, 0], [16, 4], [5, 15], [5, 28], [14, 38], [14, 60], [11, 60], [11, 42], [0, 38]],
      [[[0, 0], [16, 0], [0, -5]], [[16, 0], [16, 4], [6, 0]], [[0, 15], [5, 15], [0, -3.5]], [[0, 60], [14, 60], [0, 9]], [[0, 60], [11, 60], [0, 4]], [[0, 0], [0, 38], [-6, 0]], [[0, 0], [0, 60], [-13, 0]]],
      [[[-16, 0, 0], [16, 0, 0], [0, 0, -8], "Ø 32"], [[-5, 0, 22], [5, 0, 22], [0, 0, 0], "Ø 10"], [[-14, 0, 60], [14, 0, 60], [0, 0, 6], "Ø 28"], [[-16, 0, 0], [-16, 0, 60], [-7, 0, 0]]]),
    kreisel: dreh([[0, 0], [20, 16], [20, 22], [3, 26], [3, 44], [0, 44]], null,
      [[[-20, 0, 16], [20, 0, 16], [0, 0, -20], "Ø 40"], [[-20, 0, 16], [-20, 0, 22], [-6, 0, 0]], [[20, 0, 0], [20, 0, 16], [6, 0, 0]], [[20, 0, 0], [20, 0, 44], [15, 0, 0]], [[-3, 0, 44], [3, 0, 44], [0, 0, 5], "Ø 6"], [[20, 0, 0], [20, 0, 26], [24, 0, 0]]]),
  });
  // Startblock: n Rinnen mit Durchmesser d, die erste bei a, dann immer s weiter. r: Radius der Ecken
  const STARTBLOCK = (B, n, d = 18, a = 15, s = 22, r = 5) => {
    const M = Array.from({ length: n }, (_, i) => a + i * s);
    const ecke = (x, y, dx, dy) => ({ punkte: [[x, y], [x + dx * r, y], { bis: [x, y + dy * r], mitte: [x + dx * r, y + dy * r], links: dx * dy < 0 }] });
    return {
      plan: [
        { tu: "austragen", auf: "vorn", form: { rechteck: [0, 0, B, 20] }, tiefe: 30, name: "Block", mass: [[[0, 0], [B, 0], [0, -6]], [[B, 0], [B, 20], [6, 0]]] },
        { tu: "austragen", auf: "vorn", ab: 30, form: M.map(x => ({ kreis: [x, 20, d / 2] })), alles: true, was: "weg", name: "Rinnen", mass: [[[0, 20], [a, 20], [0, 12]], ...M.slice(1).map((x, i) => [[M[i], 20], [x, 20], [0, 12]]), [[a - d / 2, 20], [a + d / 2, 20], [0, -14], "Ø " + d]] },
        ...(r ? [{ tu: "austragen", auf: "oben", form: [ecke(0, -30, 1, 1), ecke(B, -30, -1, 1), ecke(0, 0, 1, -1), ecke(B, 0, -1, -1)], tiefe: 20, was: "weg", name: "Verrundung" }] : []),
      ],
      volumen: B * 600 - (n * Math.PI * d * d * 30) / 8 - (r ? 4 * r * r * (1 - Math.PI / 4) * 20 : 0),
      masse: [[[0, -30, 0], [B, -30, 0], [0, -11, 0]], [[B, -30, 0], [B, 0, 0], [9, 0, 0]], [[B, 0, 0], [B, 0, 20], [9, 0, 0]], [[0, 0, 20], [a, 0, 20], [0, 0, 7]], [[M[0], 0, 20], [M[1], 0, 20], [0, 0, 7]], [[M[n - 1] - d / 2, -30, 20], [M[n - 1] + d / 2, -30, 20], [0, 0, 0], "Ø " + d]],
    };
  };
  Object.assign(TEILE, {
    startblock: STARTBLOCK(96, 4),
    startblock5: STARTBLOCK(118, 5),
    podest: {
      plan: [
        { tu: "austragen", auf: "oben", form: { rechteck: [30, 0, 60, 30] }, tiefe: 30, name: "Platz 1", skizze: [0, 30, 60].map(x => ({ rechteck: [x, 0, x + 30, 30] })), mass: [[[0, 0], [30, 0], [0, -6]], [[30, 0], [60, 0], [0, -6]], [[60, 0], [90, 0], [0, -6]], [[90, 0], [90, 30], [6, 0]]] },
        { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 30, 30] }, tiefe: 20, was: "dazu", name: "Platz 2", mass: [[[0, 0], [30, 0], [0, -5]]] },
        { tu: "austragen", auf: "oben", form: { rechteck: [60, 0, 90, 30] }, tiefe: 12, was: "dazu", name: "Platz 3", mass: [[[60, 0], [90, 0], [0, -5]]] },
      ],
      masse: [[[0, 0, 0], [30, 0, 0], [0, -8, 0]], [[30, 0, 0], [60, 0, 0], [0, -8, 0]], [[60, 0, 0], [90, 0, 0], [0, -8, 0]], [[90, 0, 0], [90, 30, 0], [9, 0, 0]], [[90, 30, 0], [90, 30, 12], [8, 0, 0]], [[0, 0, 0], [0, 0, 20], [-8, 0, 0]], [[30, 0, 0], [30, 0, 30], [0, 0, 0]]],
    },
    siegerpyramide: {
      plan: [
        { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 60, 60] }, tiefe: 10, name: "Stufe 1" },
        { tu: "austragen", auf: "oben", ab: 10, form: { rechteck: [10, 10, 50, 50] }, tiefe: 10, was: "dazu", name: "Stufe 2" },
        { tu: "austragen", auf: "oben", ab: 20, form: { rechteck: [20, 20, 40, 40] }, tiefe: 10, was: "dazu", name: "Stufe 3" },
      ],
    },
    fahnenhalter: {
      plan: [
        { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 50, 40] }, tiefe: 16, name: "Sockel" },
        { tu: "austragen", auf: "oben", ab: 16, form: { rechteck: [12, 7, 38, 33] }, tiefe: 22, was: "dazu", name: "Turm" },
        { tu: "austragen", auf: "oben", form: { kreis: [25, 20, 7] }, alles: true, was: "weg", dazu: { alles: false, tiefe: 38 }, name: "Loch" },
      ],
    },
    brunnen: {
      plan: [
        { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 60, 60] }, tiefe: 6, name: "Platte" },
        { tu: "austragen", auf: "oben", ab: 6, form: { kreis: [30, 30, 26] }, tiefe: 18, was: "dazu", name: "Becken" },
        { tu: "austragen", auf: "oben", ab: 10, form: { kreis: [30, 30, 22] }, tiefe: 14, was: "weg", name: "Mulde" },
        { tu: "austragen", auf: "oben", ab: 10, form: { kreis: [30, 30, 6] }, tiefe: 28, was: "dazu", name: "Säule" },
      ],
    },
    lochplatte: { plan: [{ tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 60, 40], rund: 6 }, loch: { kreis: [30, 20, 10] }, tiefe: 10, name: "Platte" }] },
  });
  // Der Rohling für die Bahnteile: 60 × 60 mm, oben und unten in der Mitte ein 20 mm breiter Durchlass
  const ROHLING = [
    { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 60, 60] }, tiefe: 4, name: "Platte", mass: [[[0, 0], [60, 0], [0, -6]], [[60, 0], [60, 60], [6, 0]]] },
    { tu: "austragen", auf: "oben", ab: 4, form: { rechteck: [0, 0, 60, 60] }, loch: { rechteck: [3, 3, 57, 57] }, tiefe: 8, was: "dazu", name: "Bande", mass: [[[0, 30], [3, 30], [0, 0]], [[30, 57], [30, 60], [0, 0]]] },
    { tu: "austragen", auf: "oben", ab: 4, form: [{ rechteck: [20, 0, 40, 3] }, { rechteck: [20, 57, 40, 60] }], tiefe: 8, was: "weg", name: "Durchlässe", mass: [[[20, 60], [40, 60], [0, 5]], [[0, 0], [20, 0], [0, -5]], [[20, 0], [40, 0], [0, -5]]] },
    { tu: "austragen", auf: "oben", ab: 4, form: [{ punkte: [[3, 3], [20, 3], [3, 15]] }, { punkte: [[57, 3], [57, 15], [40, 3]] }], tiefe: 8, was: "dazu", name: "Trichter", mass: [[[3, 3], [3, 15], [-9, 0]]] },
  ];
  Object.assign(TEILE, {
    anhaenger: {
      plan: [
        { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 50, 24], rund: 11.9 }, loch: { kreis: [9, 12, 2.5] }, tiefe: 3, name: "Platte" },
        { tu: "austragen", auf: "oben", ab: 3, form: { punkte: [[17, 6], [27, 18], [31, 13], [35, 17], [43, 6]] }, tiefe: 1.2, was: "dazu", name: "Berg" },
      ],
      masse: [[[0, 0, 0], [50, 0, 0], [0, -8, 0]], [[50, 0, 0], [50, 24, 0], [8, 0, 0]], [[9, 9.5, 3], [9, 14.5, 3], [-16, 0, 0], "Ø 5"]],
    },
    rohling: {
      plan: ROHLING,
      masse: [[[0, 0, 0], [60, 0, 0], [0, -12, 0]], [[60, 0, 0], [60, 60, 0], [12, 0, 0]], [[60, 60, 0], [60, 60, 12], [9, 0, 0]], [[20, 60, 12], [40, 60, 12], [0, 0, 8]], [[0, 0, 0], [0, 0, 4], [-8, 0, 0]], [[0, 60, 12], [3, 60, 12], [0, 0, 8]]],
    },
    beispielteil: {
      plan: [
        ...ROHLING,
        { tu: "austragen", auf: "oben", ab: 4, form: { punkte: [[3, 50], [29, 41], [29, 38], [3, 45]] }, tiefe: 8, was: "dazu", name: "Schanze links" },
        { tu: "austragen", auf: "oben", ab: 4, form: { punkte: [[57, 30], [33, 21], [33, 18], [57, 25]] }, tiefe: 8, was: "dazu", name: "Schanze rechts" },
      ],
    },
  });
  // Dieselben Teile für die Spiele aus Modul 2.4.1, die drei Ansichten zeichnen: ["q", x0, x1, y0, y1, z0, z1]
  const ECKIG = {
    podest: { da: [["q", 30, 60, 0, 30, 0, 30], ["q", 0, 30, 0, 30, 0, 20], ["q", 60, 90, 0, 30, 0, 12]] },
    podestVerkehrt: { da: [["q", 30, 60, 0, 30, 0, 30], ["q", 60, 90, 0, 30, 0, 20], ["q", 0, 30, 0, 30, 0, 12]] },
    podestGleich: { da: [["q", 30, 60, 0, 30, 0, 30], ["q", 60, 90, 0, 30, 0, 12], ["q", 0, 30, 0, 30, 0, 12]] },
    tor: { da: [["q", 0, 60, 0, 20, 0, 50], ["q", 0, 12, 0, 20, 50, 60], ["q", 48, 60, 0, 20, 50, 60]], weg: [["q", 18, 42, 0, 20, 0, 28]] },
    torOhne: { da: [["q", 0, 60, 0, 20, 0, 50]], weg: [["q", 18, 42, 0, 20, 0, 28]] },
    torZu: { da: [["q", 0, 60, 0, 20, 0, 50], ["q", 0, 12, 0, 20, 50, 60], ["q", 48, 60, 0, 20, 50, 60]] },
    rinne: { da: [["q", 0, 80, 0, 24, 0, 12]], weg: [["q", 0, 80, 3, 21, 3, 12]] },
    balken: { da: [["q", 0, 80, 0, 24, 0, 12]] },
    winkel: { da: [["q", 0, 80, 0, 24, 0, 12]], weg: [["q", 0, 80, 3, 24, 3, 12]] },
  };
  THEMEN.i242.teile = TEILE;

  // Zahl und Einheit bleiben in einer Zeile zusammen. {Befehl} wird zu einem Schild. Antworten zum Eintippen (mit ~) bleiben, wie sie sind.
  const satz = t =>
    t
      .replace(/(\d) (mm|cm|g|m)\b(?!³)/g, "$1\u00a0$2")
      .replace(/(\d) (mm³|cm³)/g, "$1\u00a0$2")
      .replace(/(\d) × (?=\d)/g, "$1\u00a0×\u00a0")
      .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
      .replace(/Ø (?=\d)/g, "Ø\u00a0")
      .replace(/\{([^{}<>]+)\}/g, (_, b) => `<span class="cmd"${BEFEHLE[b] ? ` style="--z:url(../${M}befehle/${BEFEHLE[b]}.svg)"` : ""}>${b}</span>`);
  const fest = w =>
    typeof w == "string" ? (w.includes("~") ? w : satz(w))
    : Array.isArray(w) ? w.map(fest)
    : w && typeof w == "object" ? Object.fromEntries(Object.entries(w).map(([k, v]) => [k, fest(v)]))
    : w;
  // Modul 2.4.6 arbeitet auch mit Onshape und benutzt dieselben Schilder
  Object.assign(THEMEN.i242, { satz, fest });
  // Wo schneidet eine waagrechte Linie in der Höhe z das Profil? Antwort: Abstände von der Achse, der kleinste zuerst
  const schnitt = (P, z) => P.flatMap((a, i) => {
    const b = P[(i + 1) % P.length];
    return a[1] <= z == b[1] <= z ? [] : [a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])];
  }).sort((a, b) => a - b);
  // Kleines Bild in einer Frage
  const bild = (n, alt) => `<img class="fragebild" src="${M}${n}.svg" alt="${alt}">`;
  // Kleines Modell mit Namen für „ordnen“, erzeugt von erzeuger/bilder-2-4-2.py
  const klein = (n, name) => `<img class="m3d-klein" src="${M}m-${n}.webp" alt="">${name}`;

THEMEN.i242.kapitel = fest([
  // ---------- 1: Faden rein, Modell raus ----------
  {
    titel: "Faden rein, Modell raus", bild: "bilder/informatik/i242-1.svg", figur: FIG + "filomena.svg", info: "Onshape starten, der erste Körper",
    material: "Computer mit Maus, dein Konto bei Onshape, Papier und Bleistift",
    start: "Die Murmelbahn ist ein Riesenerfolg. Jetzt plant Karl etwas Größeres: das <b>Murmelrennen am Olympiaberg</b>, mit Startblock, Starttor, Hütchen und Pokal. Nur wer soll das alles bauen?",
    schritte: [
      { art: "lies", titel: "Filomena spinnt", min: 3, bild: M + "ankunft.svg", alt: "Eine orange Spinne mit blauem Stirnband seilt sich vom Zeltdach ab. Burgi hält ein Rad mit acht Ecken in den Pfoten", neben: true,
        text: [
          "Burgi nagt alles, was Ecken hat. Aber ihr Pokal ist eckig, ihr Reifen auch, und Karl verzweifelt.",
          "Da seilt sich jemand vom Zeltdach des Olympiastadions ab. „<b>Filomena</b>, Koordinatenkreuzspinne. Faden rein, Modell raus! Ihr baut es am Computer, und ich drucke es.“",
          "Modelle am Computer bauen heißt <b>CAD</b>. Das ist die Abkürzung für <i>Computer Aided Design</i>, auf Deutsch: Konstruieren mit Hilfe des Computers. Unser Programm heißt <b>Onshape</b> und läuft im Browser.",
        ],
        hilfe: ["CAD spricht man wie „Käd“. Architektinnen, Maschinenbauer und Zahntechnikerinnen arbeiten jeden Tag damit."],
      },
      { art: "spiel", titel: "Filomena hat Hunger", min: 5, wort: "Dreh das Modell", name: "fliege", info: "In einem CAD-Programm schaust du dein Modell von allen Seiten an.",
        daten: { runden: [
          { plan: TEILE.startklotz.plan, t: "Auf dem Klotz sitzen <b>vier Fliegen</b>. Zieh mit der Maus oder dem Finger, bis du eine siehst. Dann klick sie an.",
            fliegen: [[60, 15, 26, "rechts"], [20, 30, 22, "hinten"], [0, 14, 12, "links"], [40, 12, 0, "unten"]], danach: "Die erste Portion ist verputzt." },
          { plan: TEILE.tor.plan, t: "Vier Fliegen verstecken sich im <b>Starttor</b>. Ein Klick auf den Würfel oben rechts dreht das Modell genau auf eine Seite.",
            fliegen: [[54, -10, 60, "oben"], [50, 0, 15, "hinten"], [30, -10, 28, "unten", "Sie saß unter der <b>Decke</b> der Durchfahrt."], [42, -11, 13, "links", "Sie saß <b>innen</b> an der rechten Wand."]], danach: "Filomena ist satt und kann loslegen." },
        ] },
        hilfe: ["Mit dem Mausrad kommst du näher heran.", "Schau auch von unten und von hinten. Unter dem Modell gibt es genau vier Knöpfe, aber der Würfel kennt sechs Seiten."],
      },
      { art: "auftrag", titel: "Starte Onshape", min: 9, wort: "In Onshape", zeichen: "onshape", bild: M + "einheiten.svg", alt: "Nachgezeichnetes Fenster mit den Voreinstellungen: Sprache Deutsch, Länge Millimeter, Masse Gramm", info: "Diese Einstellungen brauchst du nur ein einziges Mal.",
        liste: [
          "Melde dich an: <a href=\"https://cad.onshape.com/signin\" target=\"_blank\" rel=\"noopener\">cad.onshape.com</a>",
          "Klick oben rechts auf deinen Namen, dann auf <b>Mein Konto</b> und <b>Voreinstellungen</b>.",
          "Sprache: <b>Deutsch</b>. Danach einmal ab- und wieder anmelden.",
          "Einheiten: Länge <b>Millimeter</b>, Masse <b>Gramm</b>.",
          "Zurück zur Startseite: <b>Erstellen</b>, dann <b>Dokument</b>. Nenne es <b>Murmelrennen</b>.",
        ],
        hilfe: ["Ist noch alles auf Englisch? Dann heißen die Knöpfe <i>My account</i>, <i>Preferences</i> und <i>Create</i>.", "Ganz wichtig sind die <b>Millimeter</b>. Voreingestellt ist Zoll, und ein Zoll ist 25,4 mm lang.", "Du hast kein Konto? Bei jedem Auftrag gibt es den Knopf <b>Ohne Konto bauen</b>."],
      },
      { art: "spiel", titel: "Wo ist was?", min: 5, wort: "Zeig es", name: "bedienfeld", info: "Das Fenster ist nachgebaut. In Onshape gibt es noch viel mehr Knöpfe, aber diese hier brauchst du immer.",
        daten: { plan: TEILE.startklotz.plan, name: "Murmelrennen", fragen: [
          ["skizze", "Fast jeder Körper beginnt mit einer flachen Zeichnung. Wo klickst du?"],
          ["austragen", "Deine Zeichnung ist fertig. Jetzt soll sie eine Tiefe bekommen."],
          ["liste", "Wo stehen alle Schritte, die du schon gemacht hast?"],
          ["ebenen", "Wo findest du die Ebenen Top, Front und Right?"],
          ["wuerfel", "Du willst dein Modell genau von vorn sehen."],
          ["waage", "Wie groß ist das Volumen? Wo liest du das ab?"],
          ["teile", "Dein Bauteil soll später zum Drucker. Wo klickst du es mit der rechten Maustaste an?"],
        ] },
        hilfe: ["Links steht, was du gebaut hast: oben die Schritte, unten die fertigen Teile. In der Leiste darüber sind die Werkzeuge.", "Neben dem Modell gibt es rechts oben und rechts unten noch zwei kleine Helfer."],
      },
      { art: "auftrag", titel: "Erst der Stift, dann die Maus", min: 4, wort: "Auf Papier", bild: M + "planskizze.svg", alt: "Freihändige Skizze des Startklotzes mit den Maßen 60, 30 und 40", info: "Eine Planskizze darf krumm sein. Sie muss nur alles Wichtige enthalten.",
        text: ["Wer sofort losklickt, verheddert sich. Skizziere den <b>Startklotz</b> freihändig auf Papier:"],
        liste: ["Zeichne einen Klotz als Raumbild.", "Schreib die Maße dazu: <b>60 mm</b> breit, <b>30 mm</b> tief, <b>40 mm</b> hoch.", "Mal die Fläche an, auf der er steht. Sie wird gleich deine erste Skizze in Onshape."],
        hilfe: ["Schräge Linien nach hinten zeichnest du alle in dieselbe Richtung, genau wie in Modul 2.4.1."],
      },
      { art: "spiel", titel: "Der Startklotz", min: 14, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Vom Klotz aus rollen alle Murmeln los.",
        daten: { ...TEILE.startklotz, kurz: "Baue einen Klotz: 60 mm breit, 30 mm tief, 40 mm hoch.",
          auftrag: ["Baue einen Klotz: <b>60 mm breit, 30 mm tief, 40 mm hoch</b>.", "Klick danach unten rechts auf die {Waage} und lies das <b>Volumen</b> ab."],
          schritte: [
            [0, "ebene", "Klick auf {Skizze} und dann auf die Ebene <b>Top</b>. Drück die Taste <b>N</b>: Jetzt schaust du genau von oben darauf."],
            [0, "form", "Wähle {Ecken-Rechteck}. Klick zuerst auf den <b>Ursprung</b> in der Mitte, dann schräg rechts darüber."],
            [0, "mass", "Wähle {Bemaßung}. Klick auf die untere Linie, zieh die Zahl nach unten, klick noch einmal und tippe <b>60</b>. Enter!", 1],
            [0, "mass", "Genauso rechts: <b>30</b>. Alle Linien sind jetzt schwarz. Bestätige mit dem {grünen Haken}."],
            [0, "fertig", "Klick auf {Linear austragen}. Tippe bei Tiefe <b>40</b> und bestätige mit dem {grünen Haken}. Dein erster Körper!"],
          ],
        },
        hilfe: ["„Schritt für Schritt“ zeigt dir jeden Klick.", "Vertippt? <b>Strg + Z</b> macht den letzten Schritt rückgängig.", "Das Volumen eines Quaders kannst du nachrechnen: Breite mal Tiefe mal Höhe."],
      },
      { art: "aufgaben", titel: "Kurz gefragt", min: 5,
        aufgaben: [
          ["Karl hat vergessen, Zoll auf Millimeter umzustellen. Sein Klotz ist jetzt 60 Zoll breit. Wie breit ist das ungefähr?", ["6 cm", "60 cm", "*1,5 m"], "Ein Zoll sind 25,4 mm. 60 · 25,4 mm = 1524 mm, also gut anderthalb Meter."],
          ["Welches Volumen hat ein Klotz mit 50 mm × 20 mm × 10 mm? Antworte in mm³.", "10000~10.000~10 000~10000 mm³", "50 · 20 · 10 = 10 000"],
          ["Warum zeichnest du zuerst auf Papier, obwohl du am Computer baust?", ["Weil das Programm die Skizze einscannt.", "*Weil du vorher klärst, aus welchen Formen und Maßen das Teil besteht.", "Weil man am Computer keine Maße eingeben kann."], "Auf dem Papier planst du. Wer weiß, was er bauen will, braucht am Computer viel weniger Klicks."],
          ["Welcher Schritt kommt in Onshape zuerst?", ["*Skizze auf einer Ebene", "Linear austragen", "Exportieren"], "Erst die flache Skizze, dann die Tiefe."],
        ],
      },
      { art: "spiel", titel: "Der Aussichtsturm", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Leg dafür unten mit dem Plus ein neues Part Studio an.",
        daten: { ...TEILE.turm, kurz: "Baue einen Turm mit 40 mm × 40 mm Grundfläche. Er hat doppelt so viel Volumen wie der Startklotz.",
          auftrag: ["Karl will einen Turm mit einer Grundfläche von <b>40 mm × 40 mm</b>.", "Er soll genau <b>doppelt so viel Volumen</b> haben wie der Startklotz. Wie hoch wird er?"],
          fallen: [[72000, "Das ist das Volumen des Startklotzes. Der Turm braucht das Doppelte."]],
        },
        hilfe: ["Der Startklotz hat 72 000 mm³. Das Doppelte teilst du durch die Grundfläche."],
      },
    ],
  },

  // ---------- 2: Blau ist noch nicht fertig ----------
  {
    titel: "Blau ist noch nicht fertig", bild: "bilder/informatik/i242-2.svg", figur: FIG + "filomena-zeigt.svg", info: "Skizzen genau festlegen",
    material: "Computer mit Maus",
    start: "Für die Strecke braucht Karl einen Richtungspfeil. Er zeichnet ihn freihändig in Onshape, Filomena druckt ihn, und heraus kommt etwas, das eher nach Regenschirm aussieht. „Lauter blaue Linien!“, schimpft sie. „Die machen doch, was sie wollen.“",
    schritte: [
      { art: "lies", titel: "Blau, schwarz, rot", min: 3, bild: M + "linienfarben.svg", alt: "Drei Skizzen: ein blaues Rechteck mit wackelnden Linien, ein schwarzes mit den Maßen 60 und 30, ein rotes mit einem Maß zu viel",
        text: [
          "<b class=\"blaul\">Blau</b>: Hier fehlt noch etwas. Du kannst die Linie mit der Maus verschieben.<br><b>Schwarz</b>: Größe und Lage stehen fest.<br><b class=\"rotl\">Rot</b>: Zwei Angaben widersprechen sich, oder eine ist zu viel.",
          "Austragen kann man auch blaue Skizzen. Aber dann verrutscht beim nächsten Klick vielleicht alles. Deshalb gilt: <b>Erst wenn alles schwarz ist, ist die Skizze fertig.</b>",
        ],
        hilfe: ["Stell dir die Linien als Stäbe vor. Blaue Stäbe liegen lose auf dem Tisch, schwarze sind festgeschraubt."],
      },
      { art: "spiel", titel: "Mach alles schwarz", min: 9, wort: "Bemaße", name: "skizzenprofi", info: "Jedes Maß hält etwas fest. Nimm so wenige wie möglich.",
        daten: { runden: [
          { t: "Ein <b>Rechteck</b>. Eine Ecke sitzt schon fest im Ursprung.", x: [0, 60], y: [0, 30], zug: [[0, 0], [1, 0], [1, 1], [0, 1]],
            masse: [["x", 0, 1, 0, -34], ["x", 0, 1, 1, 34], ["y", 0, 1, 0, -40], ["y", 0, 1, 1, 40]], danach: "Zwei Maße genügen: Breite und Höhe." },
          { t: "Eine <b>Stufe</b>. Wie viele Maße braucht sie?", x: [0, 25, 60], y: [0, 18, 40], zug: [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]],
            masse: [["x", 0, 2, 0, -34], ["x", 0, 1, 2, 30], ["x", 1, 2, 1, 26], ["y", 0, 2, 0, -40], ["y", 0, 1, 2, 40], ["y", 1, 2, 1, 34]], danach: "Vier Maße. Das fünfte wäre schon zu viel." },
          { t: "Karls <b>Richtungspfeil</b>. Er braucht genau sechs Maße.", x: [0, 35, 60], y: [-8, 0, 7, 14, 22], fest: [0, 1], zug: [[0, 1], [1, 1], [1, 0], [2, 2], [1, 4], [1, 3], [0, 3]],
            masse: [["x", 0, 2, 0, -30], ["x", 0, 1, 3, 30], ["x", 1, 2, 4, 26], ["y", 1, 3, 0, -40], ["y", 0, 1, 1, -36], ["y", 0, 2, 2, 34], ["y", 0, 4, 2, 90], ["y", 3, 4, 1, -36]], danach: "Jetzt sitzt jede Ecke fest. Diesen Pfeil baust du gleich." },
        ] },
        hilfe: ["Ein Maß ist überflüssig, wenn du es aus den anderen ausrechnen kannst.", "Bei der Stufe: 60 − 25 = 35. Kennst du zwei davon, steht das dritte schon fest.", "Ein Maß, das du doch nicht willst, verschwindet mit einem zweiten Klick."],
      },
      { art: "paare", titel: "Unsichtbare Helfer", min: 5, info: "Nicht alles braucht eine Zahl. Zwangsbedingungen halten Linien an ihrem Platz. Viele davon setzt Onshape von selbst.",
        paare: [
          ["waagrecht", "Die Linie liegt wie der Horizont."],
          ["senkrecht zueinander", "Zwei Linien bilden einen rechten Winkel."],
          ["deckungsgleich", "Zwei Punkte liegen genau aufeinander."],
          ["parallel", "Zwei Linien haben überall denselben Abstand."],
          ["gleich", "Zwei Linien sind genau gleich lang."],
          ["symmetrisch", "Links und rechts sieht es aus wie im Spiegel."],
        ],
        hilfe: ["Kleine Zeichen neben den Linien verraten in Onshape, welche Bedingungen gerade gelten."],
      },
      { art: "spiel", titel: "Der Richtungspfeil", min: 17, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Einmal außen herum, dann festschrauben.",
        daten: { ...TEILE.pfeil, blick: { dreh: 0, kipp: 90 }, kurz: "Baue den Pfeil auf Top. Beginne bei 0 | 0. Er ist 4 mm dick.",
          auftrag: ["Zeichne den Pfeil mit {Linie} auf die Ebene <b>Top</b>. Beginne im Ursprung, links unten am Schaft.", "Bemaße ihn, bis alles <b>schwarz</b> ist.", "Trage ihn <b>4 mm</b> tief aus."],
          schritte: [
            [0, "ebene", "Neues Part Studio anlegen, {Skizze} wählen, auf <b>Top</b> klicken, Taste <b>N</b>."],
            [0, "form", "{Linie}: Beginne im Ursprung und klick dich einmal um den Pfeil herum, bis du wieder am Start bist. Schöne Maße kommen erst später."],
            [0, "mass", "{Bemaßung}: Zuerst der Schaft, <b>35</b> lang und <b>14</b> hoch.", 2],
            [0, "mass", "Jetzt die ganze Länge: Klick auf die <b>Spitze</b> und auf die linke Linie. Es sind <b>60</b>.", 3],
            [0, "mass", "Dann die Spitze: <b>8</b> unter den Schaft, <b>15</b> bis zur Mitte und <b>30</b> insgesamt. Alles schwarz?"],
            [0, "fertig", "{Linear austragen}, Tiefe <b>4</b>, {grüner Haken}. Volumen ablesen!"],
          ],
          fallen: [[3460 * 2.5, "Die Skizze stimmt. Der Pfeil soll aber nur 4 mm dick werden."]],
        },
        hilfe: ["Hängt eine Linie schief, obwohl sie waagrecht sein soll? Klick sie an und drück die Taste <b>H</b>. Senkrecht geht mit <b>V</b>.", "Lässt sich die Skizze nicht austragen, ist sie irgendwo offen. Zoome an die Ecken heran.", "Den Abstand zwischen einem Punkt und einer Linie misst du genauso: erst den Punkt anklicken, dann die Linie."],
      },
      { art: "aufgaben", titel: "Warum geht das nicht?", min: 7, wort: "Fehlersuche",
        aufgaben: [
          [bild("skizze-offen", "Pfeil, dessen Umriss rechts unten nicht geschlossen ist") + "Filomena will diesen Pfeil austragen, aber die Fläche wird nicht grau. Woran liegt das?", ["*Der Umriss ist an einer Stelle offen.", "Es sind zu wenige Farben.", "Pfeile kann man nicht austragen."], "Nur eine geschlossene Fläche lässt sich austragen. Rechts unten fehlt die Verbindung."],
          [bild("skizze-ueber", "Rechteck, bei dem eine Linie über die Ecke hinausragt") + "Eine Linie ragt über die Ecke hinaus. Mit welchem Werkzeug schneidest du das Stück ab?", ["Bemaßung", "*Trimmen", "Rotieren"], "Trimmen schneidet überstehende Stücke bis zur nächsten Linie ab."],
          [bild("skizze-rot", "Rechteck mit den roten Maßen 60 unten, 35 und 30 oben") + "Plötzlich ist alles rot. Was ist hier los?", ["Das Rechteck ist zu klein.", "*Die Maße widersprechen sich: 35 + 30 sind nicht 60.", "Der Ursprung fehlt."], "35 + 30 = 65. Lösch eines der drei Maße, dann rechnet Onshape es selbst aus."],
          [bild("skizze-lose", "Blaues Rechteck mit den Maßen 40 und 20, das neben dem Ursprung liegt") + "Breite und Höhe stehen da, trotzdem ist das Rechteck blau. Was fehlt noch?", ["die Farbe", "die Tiefe", "*seine Lage, also wo es liegt"], "Das Rechteck kann noch herumrutschen. Hänge eine Ecke an den Ursprung oder bemaße den Abstand."],
        ],
      },
      { art: "luecke", titel: "Dein Merksatz", min: 4,
        text: "Blaue Linien sind noch [[beweglich]]. Mit jedem [[Maß]] wird mehr davon schwarz. Eine schwarze Linie kennt ihre Größe und ihre [[Lage]]. Ist etwas doppelt festgelegt, wird es [[rot]]. Austragen kann man nur eine [[geschlossene]] Fläche.",
      },
      { art: "spiel", titel: "Der Doppelpfeil", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Hier rollen die Murmeln in beide Richtungen.",
        daten: { ...TEILE.doppelpfeil, blick: { dreh: 0, kipp: 90 }, kurz: "Baue den Doppelpfeil, 4 mm dick.",
          auftrag: ["Baue den Doppelpfeil, <b>4 mm</b> dick. Links und rechts, oben und unten ist er gleich.", "Schaffst du es mit nur <b>vier Maßen</b>? Nimm dafür Zwangsbedingungen wie „gleich“ und „symmetrisch“."],
        },
        hilfe: ["Zeichne eine senkrechte und eine waagrechte Hilfslinie durch die Mitte. Die Taste <b>Q</b> macht aus einer Linie eine Konstruktionslinie."],
      },
    ],
  },

  // ---------- 3: Fläche mit Tiefgang ----------
  {
    titel: "Fläche mit Tiefgang", bild: "bilder/informatik/i242-3.svg", figur: FIG + "filomena-denkt.svg", info: "Linear austragen auf drei Ebenen",
    material: "Computer mit Maus",
    start: "„Eine Skizze ist flach wie ein Pfannkuchen“, sagt Filomena. „Ich will Höhe spinnen!“ Karl braucht zwei Dinge für die Strecke: eine Rampe zum Beschleunigen und eine Rinne, in der die Murmel nicht davonläuft.",
    schritte: [
      { art: "lies", titel: "Aus Fläche wird Körper", min: 3, bild: M + "austragen.svg", alt: "Ein graues Dreieck auf der Ebene Front, daneben die fertige Rampe mit einem Pfeil in die Tiefe",
        text: [
          "Beim {Linear austragen} zieht Onshape deine Fläche gerade aus ihrer Ebene heraus. Das heißt auch <b>Extrusion</b>. Aus einem Rechteck wird ein Quader, aus einem Kreis ein Zylinder, aus einem Dreieck eine Rampe.",
          "Der Trick dabei: Such zuerst die Seite, auf der man die <b>besondere Form</b> sieht. Dorthin gehört die Skizze. Die Tiefe ist dann nur noch eine Zahl.",
        ],
        hilfe: ["Stell dir eine Keksform vor: Von oben siehst du den Umriss, und die Tiefe ist die Dicke vom Teig."],
      },
      { art: "spiel", titel: "Welche Skizze war das?", min: 9, wort: "Kombiniere", name: "profilwahl", info: "Drei Fragen vor jedem Körper: Welche Ebene? Welche Form? Wie tief?",
        daten: { runden: [
          { plan: TEILE.rampe.plan, masse: TEILE.rampe.masse, tiefen: [60, 25], falsch: [[{ rechteck: [0, 0, 60, 25] }, "Das ergibt einen Quader. Von vorn siehst du aber eine Schräge."], [{ punkte: [[0, 0], [60, 0], [60, 25]] }, "Die Schräge fällt in die falsche Richtung."], [{ punkte: [[0, 0], [30, 0], [0, 25]] }, "Die Rampe ist 60 mm lang und nicht 30."]],
            ebenen: { oben: "Von oben siehst du nur ein Rechteck. Wo erkennst du die Schräge?", rechts: "Von rechts siehst du nur ein Rechteck. Wo erkennst du die Schräge?" }, danach: "Ein Dreieck, 30 mm tief: fertig ist die Rampe." },
          { plan: TEILE.pfeil.plan, tiefen: [60, 14], falsch: [[{ punkte: [[0, 0], [60, 0], [60, 14], [0, 14]] }, "Da fehlt die Spitze."], [{ punkte: PFEIL.map(([x, y]) => [60 - x, y]) }, "Die Spitze zeigt nach rechts, nicht nach links."], [{ punkte: [[0, 0], [35, 0], [60, 7], [35, 14], [0, 14]] }, "Die Spitze ist breiter als der Schaft."]],
            masse: [[[0, 14, 0], [0, 14, 4], [-9, 0, 0]], [[0, -8, 0], [60, -8, 0], [0, -9, 0]]],
            ebenen: { vorn: "Von vorn ist der Pfeil nur ein dünner Strich.", rechts: "Von rechts siehst du nur einen schmalen Streifen." }, danach: "Der Pfeil liegt flach. Seine Form siehst du nur von oben." },
          { plan: [{ tu: "austragen", auf: "rechts", form: { punkte: [[0, 0], [40, 0], [40, 18], [20, 36], [0, 18]] }, tiefe: 56, name: "Zelt" }], tiefen: [40, 36], masse: [[[0, 0, 0], [56, 0, 0], [0, -9, 0]], [[56, 0, 0], [56, 40, 0], [9, 0, 0]], [[56, 40, 0], [56, 40, 18], [9, 0, 0]]],
            falsch: [[{ punkte: [[0, 0], [40, 0], [20, 36]] }, "Unten hat das Zelt gerade Wände."], [{ punkte: [[0, 0], [40, 0], [40, 18], [0, 18]] }, "Da fehlt das Dach."], [{ punkte: [[0, 0], [40, 0], [40, 30], [20, 36], [0, 30]] }, "Die Wände sind nur 18 mm hoch."]],
            ebenen: { vorn: "Von vorn siehst du nur Rechtecke. Wo erkennst du das Spitzdach?", oben: "Von oben siehst du nur Rechtecke. Wo erkennst du das Spitzdach?" }, danach: "Das Zelt für die Rennleitung steht." },
          { plan: TEILE.rinne.plan, masse: TEILE.rinne.masse, tiefen: [24, 12], falsch: [[{ punkte: [[0, 0], [24, 0], [24, 12], [0, 12]] }, "Das ist ein voller Balken. Wo soll die Murmel rollen?"], [{ punkte: [[0, 0], [24, 0], [24, 12], [21, 12], [21, 3], [0, 3]] }, "Links fehlt die Wand."], [{ punkte: [[0, 0], [24, 0], [24, 12], [18, 12], [18, 6], [6, 6], [6, 12], [0, 12]] }, "So dicke Wände brauchen viel zu viel Faden."]],
            ebenen: { oben: "Von oben siehst du nur Streifen. Wo erkennst du das U?", vorn: "Von vorn siehst du nur ein Rechteck. Wo erkennst du das U?" }, danach: "Ein U, 80 mm tief. Diese Rinne baust du gleich selbst." },
        ] },
        hilfe: ["Dreh das Modell mit den Knöpfen <b>Vorn</b>, <b>Rechts</b> und <b>Oben</b>. Auf einer Seite siehst du die besondere Form.", "Die Tiefe ist das Maß, das in der Skizze <b>nicht</b> vorkommt."],
      },
      { art: "spiel", titel: "Die Rampe", min: 9, wort: "In Onshape", zeichen: "onshape", name: "onshape",
        daten: { ...TEILE.rampe, kurz: "Baue die Rampe: 60 mm lang, 25 mm hoch, 30 mm tief.",
          auftrag: ["Baue die Rampe: <b>60 mm lang, 25 mm hoch, 30 mm tief</b>.", "Von welcher Seite siehst du das Dreieck? Dort beginnt deine Skizze."],
          schritte: [
            [0, "ebene", "{Skizze} auf die Ebene <b>Front</b>. Taste <b>N</b>."],
            [0, "form", "Drei Klicks mit {Linie}, beginnend im Ursprung, und zurück zum Start."],
            [0, "mass", "{Bemaßung}: unten <b>60</b>, links <b>25</b>."],
            [0, "fertig", "{Linear austragen}, Tiefe <b>30</b>."],
          ],
          fallen: [[45000, "Das ist ein ganzer Quader. Deine Rampe ist nur halb so groß."]],
        },
        hilfe: ["Achte darauf, dass die linke Linie senkrecht und die untere waagrecht ist."],
      },
      { art: "spiel", titel: "Die Rinne", min: 14, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Die Murmeln sind 16 mm dick. In der Rinne haben sie auf jeder Seite 1 mm Luft.",
        daten: { ...TEILE.rinne, kurz: "Baue die Rinne auf Right: außen 24 × 12 mm, Wände und Boden 3 mm dick, 80 mm lang.",
          auftrag: ["Baue eine Rinne: außen <b>24 mm breit</b> und <b>12 mm hoch</b>.", "Boden und Wände sind überall <b>3 mm</b> dick.", "Die Rinne ist <b>80 mm</b> lang."],
          schritte: [
            [0, "ebene", "Das U siehst du von rechts. Also: {Skizze} auf die Ebene <b>Right</b>, Taste <b>N</b>."],
            [0, "form", "Zeichne das U mit {Linie}. Es hat acht Ecken. Beginne im Ursprung."],
            [0, "mass", "Bemaße außen: <b>24</b> breit und <b>12</b> hoch.", 2],
            [0, "mass", "Jetzt innen: <b>18</b> mm Platz für die Murmel, der Boden ist <b>3</b> dick und die linke Wand auch. Ist die rechte Wand oben noch blau? Dann zieh beide Wände auf dieselbe Höhe."],
            [0, "fertig", "{Linear austragen}, Tiefe <b>80</b>."],
          ],
          fallen: [[23040, "Das ist ein voller Balken. Innen muss noch Platz für die Murmel sein."]],
        },
        hilfe: ["Du kannst auch zwei Rechtecke zeichnen, ein großes und ein kleines. Wähle beim Austragen dann nur das U aus.", "18 + 3 + 3 = 24. Eines dieser Maße brauchst du nicht einzutragen."],
      },
      { art: "ordnen", titel: "Reicht eine einzige Skizze?", min: 5, info: "Stell dir vor, du schneidest den Körper in Scheiben. Sehen alle Scheiben gleich aus?",
        gruppen: ["ja", "nein"],
        dinge: [
          [klein("treppe", "Tribüne"), 0], [klein("pyramide", "Pyramide"), 1], [klein("rinne", "Rinne"), 0],
          [klein("tor", "Starttor"), 0], [klein("huetchen", "Hütchen"), 1], [klein("lochplatte", "Lochplatte"), 0],
        ],
        hilfe: ["Beim Starttor schau genau von vorn: Türme, Durchfahrt und Zinnen gehen alle gerade nach hinten durch."],
      },
      { art: "aufgaben", titel: "Rechne nach", min: 5,
        aufgaben: [
          ["Die Rampe hat 22 500 mm³. Ein Quader mit denselben Maßen hat 45 000 mm³. Welcher Bruchteil ist die Rampe?", "1/2~die Hälfte~Hälfte~0,5~50 %~50%", "Die Schräge teilt den Quader genau in zwei gleiche Hälften."],
          ["Du trägst einen Kreis 50 mm aus. Welcher Körper entsteht?", ["Kegel", "*Zylinder", "Kugel"], "Alle Scheiben sind gleich große Kreise: ein Zylinder."],
          ["Die Fläche deiner Rinne ist 126 mm² groß. Welches Volumen hat eine 100 mm lange Rinne in mm³?", "12600~12.600~12 600~12600 mm³", "Grundfläche mal Tiefe: 126 · 100 = 12 600"],
        ],
      },
      { art: "spiel", titel: "Die Tribüne", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape",
        daten: { ...TEILE.treppe, kurz: "Baue die Tribüne: drei gleiche Stufen, 45 mm tief, 45 mm hoch, 50 mm breit.",
          auftrag: ["Eine Tribüne mit <b>drei gleichen Stufen</b>. Insgesamt ist sie 45 mm tief, 45 mm hoch und 50 mm breit.", "Wie wenige Maße genügen dir, bis alles schwarz ist?"],
        },
        hilfe: ["Mach alle kurzen Linien mit der Zwangsbedingung „gleich“ gleich lang. Dann reicht in der Skizze ein einziges Maß."],
      },
    ],
  },
  // ---------- 4: Eine Zahl, neue Rinne ----------
  {
    titel: "Eine Zahl, neue Rinne", bild: "bilder/informatik/i242-4.svg", figur: FIG + "filomena.svg", info: "Maße ändern, Varianten bauen",
    material: "Computer mit Maus, deine Rinne aus Stunde 3",
    start: "Karl hat nachgemessen. Eine Rinne soll länger werden, eine kürzer, und für die dicke Murmel von Heinz braucht er eine breite. „Alles noch mal zeichnen?“, stöhnt Burgi. Filomena kichert so, dass ihr Faden wackelt.",
    schritte: [
      { art: "lies", titel: "Objekt, Attribut, Wert", min: 4, bild: M + "objektkarte.svg", alt: "Objektkarte der Rinne mit den Attributen Ebene, Form und Tiefe, daneben drei verschieden lange Rinnen", neben: true,
        text: [
          "Jeder Schritt in der Feature-Liste ist ein <b>Objekt</b>. Es hat <b>Attribute</b>, zum Beispiel eine Tiefe. Und jedes Attribut hat einen <b>Wert</b>, zum Beispiel 80 mm.",
          "Änderst du einen Wert, rechnet Onshape alles neu, was danach kommt. So entstehen aus einem einzigen Modell viele <b>Varianten</b>.",
          "Deshalb hat CAD das Zeichenbrett in den Fabriken abgelöst: Ändern dauert Sekunden.",
        ],
        hilfe: ["Das kennst du schon: In der Textverarbeitung hat ein Zeichen das Attribut Schriftgröße mit dem Wert 12 Punkt."],
      },
      { art: "spiel", titel: "Dreh an den Reglern", min: 8, wort: "Stell ein", name: "varianten", info: "Boden und Wände bleiben immer 3 mm dick.",
        daten: { raum: [[0, 125], [0, 40], [0, 20]], regler: [{ n: "Länge", k: "l", von: 40, bis: 120, schritt: 5, start: 80 }, { n: "Breite außen", k: "b", von: 20, bis: 40, start: 24 }, { n: "Höhe", k: "h", von: 8, bis: 20, start: 12 }],
          plan: w => RINNE(w.l, w.b, w.h).plan, masse: w => RINNE(w.l, w.b, w.h).masse.slice(0, 3),
          auftraege: [
            { t: "Vom Startblock bis zum Tor sind es <b>120 mm</b>. Genau so lang soll die Rinne werden.", gut: w => w.l == 120, danach: "Nur eine Zahl geändert, und die Rinne passt." },
            { t: "Heinz bringt eine dicke Murmel mit: <b>24 mm</b>. Sie braucht links und rechts <b>2 mm</b> Luft. Wie breit muss die Rinne außen sein?", gut: w => w.b == 34, rat: w => `Innen sind jetzt ${w.b - 6} mm Platz. Es müssen 24 + 2 + 2 sein.`, danach: "Innen 28 mm und zwei Wände mit je 3 mm: zusammen 34 mm." },
            { t: "Die Murmel springt heraus! Mach die Wände höher: Die Rinne soll außen <b>18 mm</b> hoch sein.", gut: w => w.h == 18, danach: "Jetzt bleibt sie drin." },
            { t: "Filomena hat nur noch <b>4 m</b> Faden. Kürze die Rinne, bis er gerade noch reicht. Breite und Höhe bleiben.", gut: (w, V, m) => w.b == 34 && w.h == 18 && m <= 4 && m > 3.6, rat: (w, V, m) => (w.b != 34 || w.h != 18 ? "Breite 34 und Höhe 18 sollen so bleiben." : m > 4 ? "So viel Faden hat Filomena nicht mehr." : "Da geht noch etwas. Die Rinne darf länger sein."), danach: "Kein Zentimeter Faden zu viel." },
          ],
        },
        hilfe: ["Außen gemessen gehören die beiden Wände dazu: zweimal 3 mm.", "Unter den Reglern steht, wie viel Faden die Rinne gerade braucht."],
      },
      { art: "spiel", titel: "Drei Varianten in Onshape", min: 15, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Öffne deine Rinne aus Stunde 3. Neu zeichnen gilt nicht!",
        daten: { start: TEILE.rinne.plan, folge: [
          { ...RINNE(120), kurz: "Mach die Rinne 120 mm lang.", auftrag: ["Mach einen Doppelklick auf <b>Linear austragen 1</b> in der Feature-Liste.", "Ändere die Tiefe von 80 auf <b>120 mm</b>. Bestätigen, Volumen ablesen."], fallen: [[RINNE(80).plan, "Das ist noch die alte Rinne mit 80 mm."]] },
          { ...RINNE(45), kurz: "Mach die Rinne 45 mm lang.", auftrag: ["Die Kurve braucht ein kurzes Stück: <b>45 mm</b>.", "Welches Volumen erwartest du? Schätze, bevor du nachsiehst."], start: RINNE(120).plan },
          { ...RINNE(80, 34), kurz: "Außen 34 mm breit, 80 mm lang. Boden und Wände bleiben 3 mm dick.", auftrag: ["Jetzt die Rinne für Heinz: wieder <b>80 mm</b> lang, aber außen <b>34 mm</b> breit.", "Die Breite steht in der <b>Skizze</b>. Mach einen Doppelklick auf Skizze 1."], start: RINNE(45).plan,
            fallen: [[RINNE(45, 34).plan, "Die Breite stimmt. Jetzt noch die Länge auf 80 mm."]] },
        ] },
        hilfe: ["Ein Doppelklick auf ein Maß in der Skizze reicht, dann tippst du die neue Zahl.", "Verzieht sich die Rinne komisch? Dann war die Skizze noch nicht ganz schwarz.", "Rinne verloren? Bau sie in Stunde 3 mit „Schritt für Schritt“ schnell noch einmal."],
      },
      { art: "auftrag", titel: "Gib den Dingen Namen", min: 4, wort: "In Onshape", zeichen: "onshape", info: "„Skizze 14“ findet später niemand wieder. „Profil Rinne“ schon.",
        liste: [
          "Klick in der Feature-Liste mit der rechten Maustaste auf <b>Skizze 1</b> und dann auf <b>Umbenennen</b>. Neuer Name: <b>Profil Rinne</b>",
          "Nenne <b>Linear austragen 1</b> jetzt <b>Länge Rinne</b>.",
          "Auch <b>Part 1</b> in der Teileliste und das <b>Part Studio</b> ganz unten bekommen einen Namen, der zum Teil passt.",
        ],
        hilfe: ["Auf dem Tablet tippst du mit zwei Fingern, um das Menü zu öffnen."],
      },
      { art: "tabelle", titel: "Objektkarten", min: 6, info: "Schau in deinen Modellen nach, wenn du dir nicht sicher bist.",
        kopf: ["Attribut", "Startklotz", "Rampe", "Rinne"],
        zeilen: [["Ebene", "Top", "[[Front]]", "[[Right]]"], ["Form der Skizze", "[[Rechteck]]", "[[Dreieck]]", "U"], ["Tiefe in mm", "[[40]]", "30", "[[80]]"], ["Volumen in mm³", "72 000", "[[22500~22.500~22 500]]", "[[10080~10.080~10 080]]"]],
        hilfe: ["Die Ebene heißt in Onshape Top, Front oder Right.", "Ein Dreieck ist halb so groß wie das Rechteck mit derselben Breite und Höhe."],
      },
      { art: "aufgaben", titel: "Was passiert, wenn …", min: 7,
        aufgaben: [
          ["Du verdoppelst nur die <b>Länge</b> der Rinne. Was macht das Volumen?", ["Es bleibt gleich.", "*Es wird doppelt so groß.", "Es wird viermal so groß."], "Volumen = Fläche mal Tiefe. Doppelte Tiefe heißt doppeltes Volumen."],
          ["Ein Quadrat mit 10 mm Seitenlänge wird 5 mm tief ausgetragen. Dann machst du die <b>Seitenlänge doppelt</b> so groß. Was macht das Volumen?", ["Es wird doppelt so groß.", "*Es wird viermal so groß.", "Es wird achtmal so groß."], "Vorher 10 · 10 · 5 = 500. Nachher 20 · 20 · 5 = 2000. Die Fläche wächst in zwei Richtungen."],
          ["In der Zeile „Tiefe = 80 mm“: Was ist hier der <b>Wert</b>?", ["Tiefe", "*80 mm", "die Rinne"], "Das Objekt ist das Austragen, das Attribut ist die Tiefe, der Wert ist 80 mm."],
          ["Eine Firma stellt Schrauben in 40 Längen her. Warum zeichnet sie im CAD nur eine einzige?", ["Weil alle Schrauben gleich aussehen müssen.", "*Weil sich nur der Wert für die Länge ändert.", "Weil 40 Zeichnungen nicht in einen Computer passen."], "Das nennt man Variantenkonstruktion: ein Modell, viele Werte."],
        ],
      },
      { art: "spiel", titel: "Der letzte Faden", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "1 m Faden hat ein Volumen von etwa 2405 mm³.",
        daten: { ...RINNE(100), masse: RINNE(100).masse.slice(1), werkbank: true, kurz: "Baue die schmale Rinne (24 × 12) so lang, dass sie 12 600 mm³ Faden verbraucht.",
          auftrag: ["Filomena findet noch einen Rest Faden: genau <b>12 600 mm³</b>.", "Wie lang wird die schmale Rinne (24 mm × 12 mm) damit? Rechne zuerst, dann baue sie."], start: TEILE.rinne.plan },
        hilfe: ["Die Rinne mit 80 mm hat 10 080 mm³. Wie viel sind das je Millimeter?"],
      },
    ],
  },

  // ---------- 5: Plus und minus ----------
  {
    titel: "Plus und minus", bild: "bilder/informatik/i242-5.svg", figur: FIG + "filomena-zeigt.svg", info: "Material hinzufügen und entfernen",
    material: "Computer mit Maus, Papier und Bleistift",
    start: "Ein Rennen ohne Starttor? Undenkbar, sagt Karl. Burgi will schon losnagen, da ruft Filomena: „Erst ein Klotz, dann ein Loch, dann zwei Zinnen. Plus und minus, mehr ist da nicht dran!“",
    schritte: [
      { art: "lies", titel: "Hinzufügen, Entfernen, Neu", min: 3, bild: M + "plusminus.svg", alt: "Ein Block minus ein kleiner Quader ergibt ein Tor. Das Tor plus zwei kleine Quader ergibt ein Tor mit Zinnen",
        text: [
          "<b>Hinzufügen</b> klebt neues Material an deinen Körper. Das heißt <b>additiv</b>.<br><b>Entfernen</b> schneidet Material heraus. Das heißt <b>subtraktiv</b>.<br><b>Neu</b> macht ein eigenes, loses Bauteil. Das brauchst du nur für den ersten Körper.",
          "Fast jedes Werkstück ist eine Rechnung aus Grundkörpern: Block − Durchfahrt + Zinnen = Starttor.",
        ],
        hilfe: ["Die Wörter stehen in Onshape oben im Fenster von {Linear austragen} nebeneinander."],
      },
      { art: "spiel", titel: "Bring Ordnung in die Liste", min: 9, wort: "Sortiere", name: "bauliste", info: "Die Feature-Liste wird von oben nach unten abgearbeitet. Die Reihenfolge ist wichtig!",
        daten: { runden: [
          { plan: TEILE.tor.plan, start: [[0, "neu"], [1, "dazu"], [2, "weg"]], blick: { dreh: 38, kipp: 20 }, t: "Das <b>Starttor</b>: Alle drei Schritte sind da, aber jemand hat Plus und Minus verwechselt.", danach: "Block minus Durchfahrt plus Zinnen. Stimmt!" },
          { plan: TEILE.fahnenhalter.plan, start: [[0, "neu"], [2, "weg"], [1, "dazu"]], t: "Der <b>Fahnenhalter</b>: Das Loch ist da, aber oben kommt keine Fahne hinein. Verschiebe einen Schritt.", danach: "Erst der Turm, dann das Loch. So geht es durch beide Teile." },
          { plan: TEILE.brunnen.plan, start: [[0, "neu"], [1, "dazu"], [3, "dazu"], [2, "dazu"]], t: "Der <b>Brunnen</b> für durstige Zuschauer: Hier stimmen Reihenfolge und Zeichen nicht.", danach: "Erst die Mulde, dann die Säule. Sonst wird die Säule wieder weggeschnitten." },
        ] },
        hilfe: ["Vergleiche beide Bilder: Fehlt etwas, oder ist etwas zu viel?", "Was ein Schritt entfernt, betrifft nur Material, das <b>schon da ist</b>."],
      },
      { art: "auftrag", titel: "Zerlege das Starttor", min: 4, wort: "Auf Papier", bild: M + "torskizze.svg", alt: "Freihandskizze des Starttors von vorn mit allen Maßen", info: "Zuerst planen, dann klicken.",
        liste: ["Skizziere das Starttor freihändig <b>von vorn</b> und schreib alle Maße dazu.", "Mal die Grundkörper bunt an: <b>Block</b>, <b>Durchfahrt</b>, <b>Zinnen</b>.", "Schreib daneben die Rechnung mit Plus und Minus."],
        hilfe: ["Alle Maße: 60 mm breit, 20 mm tief, bis oben 60 mm hoch. Die Durchfahrt ist 24 mm breit und 28 mm hoch, die Zinnen sind 12 mm breit und 10 mm hoch."],
      },
      { art: "spiel", titel: "Das Starttor", min: 18, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Drei Skizzen, dreimal austragen.",
        daten: { ...TEILE.tor, kurz: "Baue das Starttor: Block 60 × 20 × 50, Durchfahrt 24 × 28 in der Mitte, zwei Zinnen 12 × 10.",
          auftrag: ["<b>Block:</b> 60 mm breit, 20 mm tief, 50 mm hoch", "<b>Minus Durchfahrt:</b> 24 mm breit, 28 mm hoch, genau in der Mitte", "<b>Plus zwei Zinnen:</b> 12 mm breit, 10 mm hoch, ganz außen"],
          schritte: [
            [0, "mass", "{Skizze} auf <b>Front</b>: ein {Ecken-Rechteck}, das im Ursprung beginnt, <b>60</b> breit und <b>50</b> hoch."],
            [0, "fertig", "{Linear austragen}, Tiefe <b>20</b>. Der Block steht."],
            [1, "ebene", "Jetzt kommt das Loch. Wähle {Skizze} und klick auf die <b>vordere Fläche</b> des Blocks. Auch eine Fläche kann eine Skizzenebene sein."],
            [1, "mass", "Zeichne die Durchfahrt: <b>24</b> breit, <b>28</b> hoch und <b>18</b> vom linken Rand. Unten schließt sie mit dem Block ab."],
            [1, "fertig", "{Linear austragen}: Wähle oben <b>Entfernen</b> und statt Blind <b>Durch alles</b>. Der Pfeil muss in den Block zeigen."],
            [2, "mass", "Neue {Skizze}, wieder auf die vordere Fläche: zwei Rechtecke oben auf dem Block, <b>12</b> breit und <b>10</b> hoch."],
            [2, "fertig", "{Linear austragen}, Tiefe <b>20</b>, <b>Hinzufügen</b>. Zeigt der Pfeil nach hinten? Dann sitzen die Zinnen genau auf dem Block."],
          ],
        },
        hilfe: ["Bleibt beim Austragen der Zinnen etwas in der Luft hängen? Klick auf den Pfeil, dann dreht sich die Richtung um.", "Du kannst beide Zinnen in einer einzigen Skizze zeichnen."],
      },
      { art: "spiel", titel: "Was ging schief?", min: 6, wort: "Finde den Fehler", name: "panne", info: "Burgi hat das Starttor auch gebaut. Dreimal.",
        daten: { runden: [
          { soll: { plan: TEILE.tor.plan, blick: { dreh: 38, kipp: 20 } }, ist: { plan: TEILE.tor.plan.map((s, i) => (i == 1 ? { ...s, was: "dazu", ...s.dazu } : s)), blick: { dreh: 38, kipp: 20 } }, wahl: ["*Beim zweiten Schritt war Hinzufügen gewählt statt Entfernen.", "Die Durchfahrt wurde auf der falschen Ebene gezeichnet.", "Die Zinnen sind zu groß."], rat: "Wo müsste die Durchfahrt sein? Was ist dort jetzt?", danach: "Wo schon Material ist, sieht man vom Hinzufügen nichts. Ein Klick auf Entfernen, und das Tor geht auf." },
          { soll: { plan: TEILE.tor.plan, blick: { dreh: 38, kipp: 20 } }, ist: { plan: TEILE.tor.plan.map((s, i) => (i == 1 ? { ...s, alles: false, gegen: true, tiefe: 7 } : s)), blick: { dreh: 38, kipp: 20 } }, wahl: ["Die Durchfahrt ist zu schmal.", "*Statt „Durch alles“ war nur eine kleine Tiefe eingestellt.", "Der Block fehlt."], rat: "Schau in die Durchfahrt hinein. Kommt man durch?", danach: "Mit „Durch alles“ kann das nicht passieren, auch wenn der Block später dicker wird." },
          { soll: { plan: TEILE.tor.plan, blick: { dreh: 38, kipp: 20 } }, ist: { plan: TEILE.tor.plan.map((s, i) => (i == 2 ? { ...s, gegen: true } : s)), blick: { dreh: 38, kipp: 20 } }, wahl: ["Die Zinnen haben die falsche Farbe.", "Bei den Zinnen war Entfernen gewählt.", "*Die Zinnen wurden in die falsche Richtung ausgetragen."], rat: "Die Zinnen sind da. Aber wo sitzen sie?", danach: "Ein Klick auf den Pfeil neben der Tiefe dreht die Richtung um." },
        ] },
        hilfe: ["Vergleiche beide Bilder Stück für Stück: Block, Durchfahrt, Zinnen. Was ist anders?", "Überleg dann, was man bei diesem Schritt einstellen kann: Hinzufügen oder Entfernen, die Tiefe und die Richtung."],
      },
      { art: "aufgaben", titel: "Rechne mit Körpern", min: 5,
        aufgaben: [
          ["Der Block hat 60 000 mm³, die Durchfahrt 13 440 mm³ und jede Zinne 2400 mm³. Welches Volumen hat das ganze Tor in mm³?", "51360~51.360~51 360~51360 mm³", "60 000 − 13 440 + 2 · 2400 = 51 360"],
          ["Karl will zwei Fenster ins Tor schneiden. Welche Verknüpfung ist das?", ["additiv", "*subtraktiv", "neutral"], "Material kommt weg, also subtraktiv."],
          ["Du hast beim Austragen dreimal <b>Neu</b> gewählt. Was steht in der Teileliste?", ["ein einziges Bauteil", "*drei lose Bauteile", "gar nichts"], "Neu macht jedes Mal ein eigenes Teil. Beim Drucken fällt dann alles auseinander."],
        ],
      },
      { art: "spiel", titel: "Fenster für die Rennleitung", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape",
        daten: { ...TEILE.torfenster, blick: { dreh: 22, kipp: 16 }, start: TEILE.tor.plan, kurz: "Schneide in jeden Turm ein Fenster: 6 mm breit, 10 mm hoch, außen 6 mm Abstand, 32 mm über dem Boden.",
          auftrag: ["Schneide in jeden Turm ein Fenster: <b>6 mm</b> breit und <b>10 mm</b> hoch, ganz durch.", "Zum äußeren Rand sind es 6 mm, bis zum Boden 32 mm."] },
        hilfe: ["Ein Fenster zeichnen, das zweite mit „gleich“ und „waagrecht“ daran hängen."],
      },
    ],
  },

  // ---------- 6: Spitze! ----------
  {
    titel: "Spitze!", bild: "bilder/informatik/i242-6.svg", figur: FIG + "filomena.svg", info: "Pyramiden mit der Ausformung",
    material: "Computer mit Maus",
    start: "Die Zuschauer wollen am Olympiaberg zelten. Doch was man austrägt, ist oben immer genauso breit wie unten, und so wird aus keinem Klotz ein Zelt. „Dann muss oben eben ein Punkt hin“, sagt Filomena. „Spitze Idee!“, ruft Karl.",
    schritte: [
      { art: "lies", titel: "Von der Fläche zum Punkt", min: 3, bild: M + "ausformung.svg", alt: "Links ein Quadrat und darüber ein Punkt, rechts die fertige Pyramide. Darunter zwei Quadrate und der Pyramidenstumpf",
        text: [
          "Die {Ausformung} verbindet <b>zwei Skizzen</b>, die übereinander liegen. Ist die obere nur ein Punkt, entsteht eine <b>Pyramide</b>. Ist sie eine kleinere Fläche, entsteht ein <b>Pyramidenstumpf</b>.",
          "Die obere Skizze braucht eine eigene {Ebene}. Du bekommst sie, indem du eine vorhandene Ebene nach oben versetzt.",
        ],
        hilfe: ["Denk an ein Zelt: Unten ist die Bodenplane, oben die Spitze der Stange. Die Ausformung spannt den Stoff dazwischen."],
      },
      { art: "spiel", titel: "Das Zuschauerzelt", min: 16, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Vier Schritte: Skizze, Ebene, Skizze, Ausformung.",
        daten: { ...TEILE.pyramide, kurz: "Baue eine Pyramide mit der Ausformung: Grundfläche 40 × 40 mm, Höhe 45 mm. Tipp: Die Ecke liegt bei −20 | −20.",
          auftrag: ["Baue eine Pyramide: Grundfläche <b>40 mm × 40 mm</b>, Höhe <b>45 mm</b>.", "Die Spitze sitzt genau über der Mitte."],
          schritte: [
            [0, "ebene", "{Skizze} auf <b>Top</b>. Diesmal hilft das {Mittelpunktrechteck}: Erster Klick auf den <b>Ursprung</b>, zweiter Klick an eine Ecke."],
            [0, "mass", "Bemaße <b>40</b> und <b>40</b>. Skizze bestätigen."],
            [0, "ebene2", "Klick auf {Ebene} und dann links in der Liste auf <b>Top</b>. Gib als Abstand <b>45</b> ein und bestätige."],
            [0, "form2", "Neue {Skizze} auf diese obere Ebene. Setze mit {Punkt} einen einzigen Punkt genau auf den <b>Ursprung</b>. Bestätigen!"],
            [0, "fertig", "Klick auf {Ausformung}. Wähle zuerst das Quadrat und dann den Punkt. Bestätigen: Das Zelt steht."],
          ],
          fallen: [[72000, "Das ist ein ganzer Quader. Du brauchst die Ausformung, nicht das Austragen."]],
        },
        hilfe: ["Die neue Ebene liegt unter dem Boden? Klick auf den Pfeil neben dem Abstand.", "Der Punkt lässt sich schlecht treffen? Such ihn in der Feature-Liste: Es ist die zweite Skizze.", "Das Volumen ist hier kleiner, als man denkt. In Schritt 6 kommst du dahinter."],
      },
      { art: "spiel", titel: "Der Sockel für den Pokal", min: 9, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Dieselben Schritte, nur oben kommt ein Quadrat hin.",
        daten: { ...TEILE.sockel, kurz: "Baue einen Pyramidenstumpf: unten 40 × 40, oben 20 × 20, Höhe 30 mm.",
          auftrag: ["Der Pokal bekommt einen Sockel: unten <b>40 mm × 40 mm</b>, oben <b>20 mm × 20 mm</b>, Höhe <b>30 mm</b>.", "Beide Quadrate liegen genau übereinander."],
          schritte: [
            [0, "mass", "Unten wie beim Zelt: {Mittelpunktrechteck} vom Ursprung aus, <b>40</b> mal <b>40</b>."],
            [0, "ebene2", "{Ebene}: Versetze Top um <b>30</b> nach oben."],
            [0, "form2", "{Skizze} darauf: noch ein {Mittelpunktrechteck} vom Ursprung aus, <b>20</b> mal <b>20</b>."],
            [0, "fertig", "{Ausformung}: erst das große, dann das kleine Quadrat anklicken."],
          ],
        },
        hilfe: ["Verdreht sich der Sockel wie ein Handtuch? Klick beide Quadrate an derselben Ecke an."],
      },
      { art: "spiel", titel: "Zeltpannen", min: 5, wort: "Finde den Fehler", name: "panne",
        daten: { runden: [
          { soll: TEILE.pyramide.plan, ist: [{ ...TEILE.pyramide.plan[0], spitze: [20, 20] }], wahl: ["*Der Punkt liegt nicht über der Mitte.", "Die Grundfläche ist zu groß.", "Es wurde Entfernen gewählt."], danach: "Der Punkt sitzt über einer Ecke. Hänge ihn an den Ursprung, dann steht das Zelt gerade." },
          { soll: { plan: TEILE.pyramide.plan, blick: { dreh: 35, kipp: 14 } }, ist: { plan: [{ tu: "ausformung", auf: "oben", ab: -45, form: quadrat(0.2), oben: quadrat(40), tiefe: 45 }], blick: { dreh: 35, kipp: 14 } }, wahl: ["Die Pyramide ist zu klein.", "*Die neue Ebene liegt unter dem Boden statt darüber.", "Der Punkt fehlt."], danach: "Die Spitze zeigt nach unten. Ein Klick auf den Pfeil dreht die Richtung der Ebene um." },
          { soll: TEILE.sockel.plan, ist: [{ ...TEILE.sockel.plan[0], oben: { rechteck: [-20, -20, 20, 20] } }], wahl: ["Die Höhe stimmt nicht.", "*Das obere Quadrat ist genauso groß wie das untere.", "Statt der Ausformung wurde Rotieren benutzt."], danach: "Zwei gleich große Flächen ergeben nur einen Quader. Das geht mit Linear austragen schneller." },
        ] },
        hilfe: ["Eine Ausformung braucht drei Dinge: die untere Fläche, die Höhe der neuen Ebene und die obere Skizze. Was davon passt nicht?"],
      },
      { art: "ordnen", titel: "Welcher Befehl?", min: 4, info: "Ist der Körper oben anders als unten?",
        gruppen: ["Linear austragen", "Ausformung"],
        dinge: [
          [klein("pyramide", "Zelt"), 1], [klein("rinne", "Rinne"), 0], [klein("sockel", "Sockel"), 1],
          [klein("treppe", "Tribüne"), 0], [klein("pfeil", "Pfeil"), 0], [klein("turmspitze", "Turmspitze"), 1],
        ],
      },
      { art: "aufgaben", titel: "Das Geheimnis der Pyramide", min: 8, info: "Das lernst du in Mathe erst später. Mit CAD kannst du es jetzt schon messen.",
        aufgaben: [
          ["Welches Volumen hat ein <b>Quader</b> mit 40 mm × 40 mm Grundfläche und 45 mm Höhe in mm³?", "72000~72.000~72 000~72000 mm³", "40 · 40 · 45 = 72 000"],
          ["Deine Pyramide passt genau in diesen Quader. Sie hat 24 000 mm³. Welcher Bruchteil ist das?", "1/3~ein Drittel~Drittel~ein drittel", "72 000 : 24 000 = 3. Die Pyramide ist genau ein Drittel des Quaders."],
          ["Mach die Probe: Ändere den Abstand der Ebene auf <b>60 mm</b>. Welches Volumen zeigt die Waage jetzt in mm³?", "32000~32.000~32 000~32000 mm³", "40 · 40 · 60 = 96 000, und ein Drittel davon sind 32 000. Die Regel gilt immer."],
          ["Der Sockel hat 28 000 mm³. Wie viel wäre es, wenn er oben genauso breit wäre wie unten? Antworte in mm³.", "48000~48.000~48 000~48000 mm³", "40 · 40 · 30 = 48 000. Durch die Schräge spart Filomena 20 000 mm³ Faden."],
        ],
      },
      { art: "spiel", titel: "Der Obelisk", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Zwei Befehle in einem Teil.",
        daten: { ...TEILE.obelisk, kurz: "Säule 20 × 20 × 50 mm, darauf eine 15 mm hohe Pyramide.",
          auftrag: ["An der Ziellinie steht ein Obelisk: eine Säule mit <b>20 mm × 20 mm</b> und <b>50 mm</b> Höhe, oben drauf eine <b>15 mm</b> hohe Pyramide.", "Beides soll ein einziges Bauteil sein."],
          fallen: [[20000, "Die Säule steht. Es fehlt noch die Spitze."]] },
        hilfe: ["Als untere Skizze der Ausformung kannst du direkt die obere Fläche der Säule anklicken."],
      },
    ],
  },
  // ---------- 7: Dreh dich! ----------
  {
    titel: "Dreh dich!", bild: "bilder/informatik/i242-7.svg", figur: FIG + "filomena-haengt.svg", info: "Rotationskörper: Kegel, Hütchen, Reifen",
    material: "Computer mit Maus",
    start: "Eine Rennstrecke braucht Hütchen, sagt Karl. Burgi schielt auf ihr letztes Werk: ein Hütchen mit sechzehn Ecken. Filomena hängt sich an einen Faden, holt Schwung, dreht sich im Kreis und ruft: „Soooo geht rund!“",
    schritte: [
      { art: "lies", titel: "Ein Profil dreht sich", min: 3, bild: M + "rotieren.svg", alt: "Ein Dreieck an einer roten Achse, dasselbe Dreieck halb herumgedreht und der fertige Kegel",
        text: [
          "Beim {Rotieren} dreht sich eine Skizze um eine <b>Achse</b>. Du zeichnest nur die <b>halbe</b> Seitenansicht, das <b>Profil</b>. Einmal herum, und fertig ist der <b>Rotationskörper</b>.",
          "Zwei Regeln: Das Profil muss <b>geschlossen</b> sein. Und es darf die Achse berühren, aber niemals über sie <b>hinausragen</b>.",
        ],
        hilfe: ["Denk an eine Tür: Die Angel ist die Achse, das Türblatt ist das Profil. Dreht sich die Tür ganz herum, streift sie durch einen Zylinder."],
      },
      { art: "spiel", titel: "Welches Profil war das?", min: 7, wort: "Kombiniere", name: "drehprofil",
        daten: { runden: [
          { soll: [[0, 0], [15, 0], [0, 40]], falsch: [[[0, 0], [15, 0], [15, 40], [0, 40]], [[0, 0], [15, 40], [0, 40]], [[4, 0], [19, 0], [4, 40]]], danach: "Ein rechtwinkliges Dreieck wird zum Kegel." },
          { soll: [[10, 0], [18, 0], [18, 12], [10, 12]], falsch: [[[0, 0], [18, 0], [18, 12], [0, 12]], [[10, 0], [18, 6], [10, 12]], [[0, 0], [8, 0], [8, 12], [0, 12]]], danach: "Ein Rechteck mit Abstand zur Achse wird zum Ring." },
          { soll: [[0, 0], [18, 0], [18, 3], [12, 3], [3, 40], [0, 40]], falsch: [[[0, 0], [12, 0], [3, 40], [0, 40]], [[0, 0], [18, 0], [18, 3], [3, 3], [3, 40], [0, 40]], [[0, 0], [18, 0], [18, 20], [12, 20], [3, 40], [0, 40]]], danach: "Unten eine flache Platte, darüber ein spitzer Kegel: das Hütchen." },
          { soll: [[0, 0], [14, 0], [5, 14], [5, 24], [14, 38], [0, 38]], falsch: [[[0, 0], [5, 0], [14, 14], [14, 24], [5, 38], [0, 38]], [[0, 0], [14, 0], [14, 38], [0, 38]], [[0, 0], [14, 0], [5, 19], [0, 19]]], danach: "In der Mitte schmal: eine Garnrolle für Filomena." },
        ] },
        hilfe: ["Schau dir den Körper genau von vorn an und denk dir die linke Hälfte weg.", "Berührt das Profil die Achse nicht, bleibt in der Mitte ein Loch."],
      },
      { art: "spiel", titel: "Zum Aufwärmen: ein Kegel", min: 8, wort: "In Onshape", zeichen: "onshape", name: "onshape",
        daten: { ...TEILE.kegel, blick: { dreh: 0, kipp: 12 }, kurz: "Baue einen Kegel mit Rotieren: Durchmesser 30 mm, Höhe 40 mm.",
          auftrag: ["Baue einen Kegel: unten <b>Durchmesser 30 mm</b>, <b>40 mm</b> hoch.", "Du brauchst nur ein Dreieck. Wie breit muss es sein?"],
          schritte: [
            [0, "ebene", "{Skizze} auf <b>Front</b>, Taste <b>N</b>."],
            [0, "form", "Zeichne mit {Linie} ein Dreieck. Die senkrechte Seite steht genau auf dem <b>Ursprung</b>. Sie wird gleich zur Achse."],
            [0, "mass", "Unten <b>15</b>, denn das ist der halbe Durchmesser. Links <b>40</b>."],
            [0, "fertig", "{Rotieren}: Das Dreieck ist schon ausgewählt. Klick bei <b>Rotationsachse</b> auf die senkrechte Linie. Bestätigen!"],
          ],
          fallen: [[37699.11, "Du hast 30 mm als Radius genommen. Das Profil ist nur halb so breit wie der Kegel."]],
        },
        hilfe: ["Steht am Ende nur ein halber Kegel da? Dann ist „Vollständig rotieren“ ausgeschaltet."],
      },
      { art: "spiel", titel: "Das Hütchen", min: 13, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Es steht an jeder Kurve. Karl braucht vierzig Stück davon.",
        daten: { ...TEILE.huetchen, blick: { dreh: 0, kipp: 0 }, kurz: "Baue das Hütchen mit Rotieren. Punkte des Profils: 0 | 0, 18 | 0, 18 | 3, 12 | 3, 3 | 40, 0 | 40",
          auftrag: ["Baue das Hütchen. Alle Maße stehen in der Zeichnung.", "Das Zeichen <b>Ø</b> bedeutet Durchmesser. Für dein Profil brauchst du immer die Hälfte."],
          schritte: [
            [0, "form", "{Skizze} auf <b>Front</b>. Zeichne das Profil mit {Linie}: sechs Ecken, links die Achse, genau über dem Ursprung."],
            [0, "mass", "Zuerst die Platte: <b>18</b> breit und <b>3</b> hoch.", 2],
            [0, "mass", "Dann der Kegel: insgesamt <b>40</b> hoch, unten <b>12</b> und oben <b>3</b> breit."],
            [0, "fertig", "{Rotieren}, die senkrechte Linie ist die Rotationsachse."],
          ],
          fallen: [[[{ tu: "rotieren", auf: "vorn", form: { punkte: [[0, 0], [36, 0], [36, 3], [24, 3], [6, 40], [0, 40]] } }], "Dein Hütchen ist doppelt so dick wie geplant. Du hast die Durchmesser statt der halben Maße genommen."]],
        },
        hilfe: ["Ø 36 heißt: von der Achse bis zum Rand sind es 18 mm.", "Die Punkte des Profils: (0 | 0), (18 | 0), (18 | 3), (12 | 3), (3 | 40) und (0 | 40)."],
      },
      { art: "spiel", titel: "Der Reifen", min: 7, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Reifenstapel federn die Murmeln in der Kurve ab.",
        daten: { ...TEILE.reifen, kurz: "Baue einen Reifen mit Rotieren: außen Ø 30, innen Ø 20, 5 mm hoch. Rechteck von 10 | 0 bis 15 | 5",
          auftrag: ["Baue einen Reifen: außen <b>Ø 30</b>, innen <b>Ø 20</b>, <b>5 mm</b> hoch.", "Diesmal berührt das Profil die Achse nicht. Zeichne deshalb eine eigene Linie als Achse."],
          schritte: [
            [0, "form", "{Skizze} auf <b>Front</b>. Zeichne eine senkrechte {Linie} durch den Ursprung und drück <b>Q</b>. Sie wird gestrichelt, denn sie ist jetzt eine Hilfslinie. Rechts daneben kommt ein kleines {Ecken-Rechteck}."],
            [0, "mass", "Innen <b>10</b>, außen <b>15</b> von der Achse, <b>5</b> hoch."],
            [0, "fertig", "{Rotieren}: Das Rechteck ist die Fläche, die Hilfslinie ist die Rotationsachse."],
          ],
          fallen: [[3534.29, "Das ist eine volle Scheibe. In die Mitte gehört ein Loch."]],
        },
        hilfe: ["Du kannst auch eine Scheibe austragen und ein Loch herausschneiden. Vergleiche: Welcher Weg ist kürzer?"],
      },
      { art: "aufgaben", titel: "Rund gedacht", min: 6,
        aufgaben: [
          ["Welches Profil brauchst du für eine <b>Kugel</b>?", ["einen ganzen Kreis", "*einen Halbkreis, dessen gerade Seite auf der Achse liegt", "ein Quadrat"], "Der halbe Kreis dreht sich einmal herum. Ein ganzer Kreis würde über die Achse ragen."],
          ["Ein Rechteck liegt mit einer Seite an der Achse und dreht sich. Was entsteht?", ["*ein Zylinder", "ein Quader", "ein Kegel"], "Denselben Zylinder bekommst du auch, wenn du einen Kreis austrägst."],
          ["Ein Punkt deines Profils ist 9 mm von der Achse entfernt. Wie groß ist dort der Durchmesser in mm?", "18~18 mm", "Der Durchmesser ist doppelt so groß wie der Abstand zur Achse."],
          ["Welches Teil geht <b>nicht</b> mit Rotieren?", ["Tasse ohne Henkel", "Kerze", "*Treppe"], "Eine Treppe ist nicht rund. Auch der Henkel einer Tasse ginge nicht, denn er sitzt nur auf einer Seite."],
        ],
      },
      { art: "spiel", titel: "Die Murmel", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Endlich! Die Hauptperson des Rennens.",
        daten: { ...TEILE.murmel, blick: { dreh: 0, kipp: 20 }, werkbank: false, auftrag: ["Baue eine Murmel mit <b>16 mm</b> Durchmesser.", "Zeichne einen Kreis und eine Linie durch seine Mitte. Mit {Trimmen} schneidest du eine Hälfte weg."] },
        hilfe: ["In Onshape gibst du beim Kreis den Durchmesser ein, also 16.", "Nach dem Trimmen muss die gerade Seite noch da sein. Sie ist die Achse."],
      },
    ],
  },

  // ---------- 8: Der Pokal ----------
  {
    titel: "Der Pokal", bild: "bilder/informatik/i242-8.svg", figur: FIG + "filomena-zeigt.svg", info: "Ein eigenes Profil entwerfen",
    material: "Computer mit Maus, Papier und Bleistift",
    start: "Wer gewinnt, bekommt einen Pokal. „Aber keinen von der Stange“, sagt Karl. Oben soll die Siegermurmel hineinpassen, und umfallen darf er auch nicht. „Dann ran an die Drehbank“, sagt Filomena.",
    schritte: [
      { art: "lies", titel: "Lauter halbe Sachen", min: 3, bild: M + "drehteile.svg", alt: "Vase, Kreisel, Kerzenständer und Schachtel mit Reifen, daneben jeweils das halbe Profil mit roter Achse",
        text: [
          "Vasen, Flaschen, Felgen, Kreisel: Alles, was rund ist, steckt in einem halben Profil. In der Werkstatt spannt man solche Teile in eine <b>Drehbank</b>. Sie dreht das Werkstück, und ein Messer nimmt außen Material weg.",
          "Bei Filomena wächst der Pokal dagegen von unten nach oben. Deshalb darf die Schale nicht flach zur Seite ragen. Bis zu einer Schräge von <b>45 Grad</b> hält jede Schicht auf der darunter.",
        ],
        hilfe: ["45 Grad heißt: Für jeden Millimeter zur Seite geht es mindestens einen Millimeter nach oben."],
      },
      { art: "spiel", titel: "Deine Drehbank", min: 12, wort: "Entwirf", name: "drehbank", info: "Links ziehst du am Profil, daneben dreht es sich mit.",
        daten: { feld: [30, 65], start: [[0, 0], [10, 0], [10, 40], [0, 40]],
          auftraege: [
            { t: "genau <b>60 mm</b> hoch", p: P => Math.max(...P.map(p => p[1])) == 60 },
            { t: "Fuß mindestens <b>30 mm</b> breit", p: P => Math.max(...P.filter(p => !p[1]).map(p => p[0])) >= 15 },
            { t: "Stiel höchstens <b>14 mm</b> dick", p: P => Array.from({ length: 40 }, (_, i) => i + 6.5).some(z => { const s = schnitt(P, z); return s.length && s[s.length - 1] <= 7; }) },
            { t: "oben Platz für eine Murmel: <b>16 mm</b> breit, <b>10 mm</b> tief", p: P => P[P.length - 1][1] <= 50 && [52, 56, 59.5].every(z => { const s = schnitt(P, z); return s.length > 1 && s[0] >= 8; }) },
            { t: "keine Unterseite flacher als <b>45 Grad</b>", p: (P, m) => m && PRUEFEN.ueberhang(m.flaechen).reduce((s, f) => s + BAUEN.oberflaeche({ flaechen: [f] }), 0) < 12 },
          ],
          danach: "Was für ein Pokal! Schreib dir die Punkte ab.",
        },
        hilfe: ["Mit <b>Punkt dazu</b> teilst du die Linie nach dem orangen Punkt. Zieh den neuen Punkt dorthin, wo du ihn brauchst.", "Für die Schale oben brauchst du zwei Punkte auf 60 mm Höhe: einen außen und einen innen. Der letzte Punkt auf der Achse ist der Boden der Schale.", "So sieht das Profil von Karls Pokal aus: (0 | 0), (16 | 0), (16 | 4), (5 | 15), (5 | 28), (14 | 38), (14 | 60), (11 | 60), (11 | 42), (0 | 38)."],
      },
      { art: "spiel", titel: "Der Pokal in Onshape", min: 18, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Links siehst du Karls Pokal. Deiner darf ganz anders aussehen.",
        daten: { ...TEILE.pokal, blick: { dreh: 0, kipp: 8 }, frei: true, regeln: { hoechstens: [60, 60, 70] }, kurz: "Baue deinen Pokal mit Rotieren: Gib die Punkte deines Profils ein. Er darf höchstens 60 × 60 × 70 mm groß sein.",
          auftrag: ["Baue <b>dein Profil</b> aus der Drehbank nach und lass es rotieren.", "Klick in der Teileliste mit rechts auf dein Bauteil: <b>Exportieren …</b>, Format <b>STL</b>, Einheiten <b>Millimeter</b>.", "Öffne die Datei hier."],
          schritte: [
            [0, "form", "So geht Karls Pokal: {Skizze} auf <b>Front</b>, dann mit {Linie} einmal um das Profil herum. Beginne im Ursprung und ende auf der Achse."],
            [0, "mass", "Der Fuß ist <b>16</b> breit und <b>4</b> hoch, der Stiel <b>5</b> breit. Er beginnt in <b>15</b> und endet in <b>28</b> mm Höhe.", 3],
            [0, "mass", "Die Schale: außen <b>14</b>, innen <b>11</b> breit. Ihr Boden liegt <b>38</b> mm hoch, der Rand <b>60</b> mm."],
            [0, "fertig", "{Rotieren} um die senkrechte Linie. Danach exportieren."],
          ],
        },
        hilfe: ["Alle Maße gehen von der Achse aus: Klick zuerst auf die Achse, dann auf den Punkt.", "Du kannst die Punkte auch grob zeichnen und danach Maß für Maß an die richtige Stelle rücken."],
      },
      { art: "spiel", titel: "Pokal verdreht", min: 6, wort: "Finde den Fehler", name: "panne",
        daten: { runden: [
          { soll: { plan: TEILE.pokal.plan, blick: { dreh: 30, kipp: 28 } }, ist: { plan: [{ ...TEILE.pokal.plan[0], form: { punkte: [[0, 0], [16, 0], [16, 4], [5, 15], [5, 28], [14, 38], [14, 60], [11, 60], [11, 42], [0, 38]].map(([r, z]) => [r + 5, z]) } }], blick: { dreh: 30, kipp: 28 } }, wahl: ["*Das Profil berührt die Achse nicht.", "Das Profil ist nicht geschlossen.", "Der Winkel ist zu klein."], rat: "Schau von oben in den Pokal hinein.", danach: "Zwischen Profil und Achse war Luft. Deshalb geht jetzt ein Loch durch den ganzen Pokal." },
          { soll: { plan: TEILE.pokal.plan, blick: { dreh: 30, kipp: 22 } }, ist: { plan: [{ ...TEILE.pokal.plan[0], winkel: 180 }], blick: { dreh: 210, kipp: 22 } }, wahl: ["Die Achse war falsch.", "*Das Profil hat sich nur halb herumgedreht.", "Es fehlt ein Punkt."], danach: "180 Grad sind nur eine halbe Drehung. Schalte „Vollständig rotieren“ wieder ein." },
          { soll: { plan: TEILE.pokal.plan, blick: { dreh: 30, kipp: 22 } }, ist: { plan: [{ ...TEILE.pokal.plan[0], achse: "u" }], blick: { dreh: 30, kipp: 22 } }, wahl: ["*Es wurde die waagrechte Linie als Achse gewählt.", "Das Profil ist zu groß.", "Der Pokal ist umgefallen."], danach: "Dasselbe Profil, aber eine andere Achse. So wird aus dem Pokal ein Autoreifen." },
        ] },
        hilfe: ["Beim Rotieren kann dreierlei schiefgehen: Das Profil liegt falsch, die Achse ist falsch oder der Winkel stimmt nicht."],
      },
      { art: "aufgaben", titel: "Kurz gefragt", min: 6,
        aufgaben: [
          ["Eine Schräge geht 10 mm zur Seite und 6 mm nach oben. Kann Filomena sie ohne Stützen drucken?", ["ja, das ist steil genug", "*nein, das ist zu flach"], "Für 10 mm zur Seite müsste es mindestens 10 mm nach oben gehen."],
          ["Dein Pokal kippt leicht um. Was hilft am besten?", ["*den Fuß breiter machen", "den Stiel länger machen", "die Schale schwerer machen"], "Je breiter der Fuß und je tiefer das Gewicht, desto sicherer steht er."],
          ["Der Punkt (11 | 60) liegt im Profil von Karls Pokal. Was sagt er aus?", ["11 mm hoch, 60 mm breit", "*In 60 mm Höhe ist die Schale innen 22 mm weit.", "Der Pokal wiegt 60 g."], "11 mm von der Achse entfernt, 60 mm hoch. Der Durchmesser ist doppelt so groß: 22 mm."],
        ],
      },
      { art: "spiel", titel: "Der Kreisel", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Zum Drucken stellst du ihn auf den Kopf. Warum wohl?",
        daten: { ...TEILE.kreisel, blick: { dreh: 0, kipp: 0 }, kurz: "Baue den Kreisel mit Rotieren. Punkte: 0 | 0, 20 | 16, 20 | 22, 3 | 26, 3 | 44, 0 | 44",
          auftrag: ["Baue den Kreisel nach der Zeichnung.", "Wer fertig ist, ändert zwei Maße und überlegt: Läuft er dann ruhiger oder wilder?"] },
        hilfe: ["Das Profil hat sechs Ecken: (0 | 0), (20 | 16), (20 | 22), (3 | 26), (3 | 44) und (0 | 44)."],
      },
    ],
  },

  // ---------- 9: Am richtigen Fleck ----------
  {
    titel: "Am richtigen Fleck", bild: "bilder/informatik/i242-9.svg", figur: FIG + "filomena.svg", info: "Lage bestimmen, Kanten verrunden",
    material: "Computer mit Maus, Papier und Bleistift",
    start: "Vier Murmeln, ein Start: Alle sollen gleichzeitig loslegen, und keine darf der anderen in die Quere kommen. Burgis erster Startblock hat drei Rinnen nebeneinander und eine in der Ecke. Wastl bellt vor Lachen.",
    schritte: [
      { art: "lies", titel: "Wie groß und wo?", min: 3, bild: M + "lage.svg", alt: "Startblock von vorn: blaue Maße für die Größe der Rinnen, orange Maße für ihre Lage", neben: true,
        text: [
          "Jede Form in einer Skizze braucht zwei Arten von Maßen:",
          "<b>Größenmaße</b> sagen, wie groß sie ist, zum Beispiel Ø 18.<br><b>Lagemaße</b> sagen, wo sie sitzt, zum Beispiel 15 mm vom linken Rand.",
          "Bei Kreisen misst man die Lage immer bis zur <b>Mitte</b>.",
        ],
        hilfe: ["Stell dir ein Bild an der Wand vor. Der Rahmen hat eine Größe, und der Nagel hat eine Lage."],
      },
      { art: "spiel", titel: "Vier Bahnen, ein Block", min: 9, wort: "Stell ein", name: "varianten", info: "Der Block ist 96 mm breit.",
        daten: { raum: [[0, 96], [-30, 0], [0, 20]], regler: [{ n: "Durchmesser der Rinnen", k: "d", von: 12, bis: 22, start: 18 }, { n: "Lage der ersten Mitte", k: "a", von: 6, bis: 30, start: 22 }, { n: "Abstand der Mitten", k: "s", von: 12, bis: 28, start: 18 }],
          plan: w => STARTBLOCK(96, 4, w.d, w.a, w.s, 0).plan, masse: w => STARTBLOCK(96, 4, w.d, w.a, w.s, 0).masse.slice(3, 5),
          werte: w => `Zwischen zwei Rinnen: <b>${w.s - w.d} mm</b><br>Rand links: <b>${w.a - w.d / 2} mm</b>, rechts: <b>${96 - w.a - 3 * w.s - w.d / 2} mm</b>`,
          auftraege: [
            { t: "Zwischen zwei Rinnen sollen genau <b>4 mm</b> stehen bleiben. Der Durchmesser bleibt bei 18 mm.", gut: w => w.d == 18 && w.s == 22, rat: w => (w.d != 18 ? "Stell den Durchmesser wieder auf 18 mm." : "Rechne: halbe Rinne + 4 mm + halbe Rinne."), danach: "9 + 4 + 9 = 22. So weit sind die Mitten auseinander." },
            { t: "Jetzt soll links und rechts <b>gleich viel Rand</b> bleiben.", gut: w => w.d == 18 && w.s == 22 && w.a == 15, rat: () => "Unter den Reglern steht, wie breit die Ränder gerade sind.", danach: "Genau diese Maße nimmst du gleich in Onshape: erste Mitte bei 15 mm, dann immer 22 mm weiter." },
            { t: "Für dicke Murmeln sollen die Rinnen <b>20 mm</b> breit sein. Dazwischen bleiben wieder 4 mm, und links und rechts ist der Rand gleich.", gut: w => w.d == 20 && w.s == 24 && w.a == 12, rat: w => (w.d != 20 ? "Zuerst der Durchmesser: 20 mm." : w.s != 24 ? "Der Abstand der Mitten ist wieder: halbe Rinne + 4 mm + halbe Rinne." : "Jetzt nur noch die erste Mitte verschieben."), danach: "Da bleiben am Rand nur noch 2 mm. Mehr geht nicht." },
          ],
        },
        hilfe: ["Der Abstand von Mitte zu Mitte ist die Hälfte der einen Rinne, dann die Lücke, dann die Hälfte der nächsten."],
      },
      { art: "auftrag", titel: "Plane den Startblock", min: 6, wort: "Auf Papier", info: "Wer hier rechnet, spart sich am Computer viele Klicks.",
        liste: ["Skizziere den Block <b>von vorn</b>: 96 mm breit, 20 mm hoch, oben vier halbrunde Rinnen.", "Trag alle vier Lagemaße vom linken Rand aus ein. Die erste Mitte liegt bei 15 mm, danach geht es immer 22 mm weiter.", "Rechne nach: Wie viel Rand bleibt rechts neben der letzten Rinne?"],
        hilfe: ["Die Mitten liegen bei 15, 37, 59 und 81 mm.", "Rechts: 96 − 81 − 9 = 6 mm. Links sind es genauso viele."],
      },
      { art: "spiel", titel: "Der Startblock", min: 20, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Zum Schluss bekommt er runde Ecken, damit sich niemand wehtut.",
        daten: { ...TEILE.startblock, kurz: "Baue den Block 96 × 30 × 20 mm mit vier Rinnen Ø 18 (Mitten bei 15, 37, 59 und 81, in 20 mm Höhe) und runden Ecken mit Radius 5.",
          auftrag: ["<b>Block:</b> 96 mm × 30 mm × 20 mm", "<b>Vier Rinnen Ø 18:</b> Die Mitten liegen genau auf der oberen Kante, die erste 15 mm vom Rand, dann immer 22 mm weiter.", "<b>Verrundung</b> der vier senkrechten Kanten: Radius <b>5 mm</b>"],
          schritte: [
            [0, "mass", "{Skizze} auf <b>Front</b>: ein {Ecken-Rechteck} vom Ursprung aus, <b>96</b> breit und <b>20</b> hoch."],
            [0, "fertig", "{Linear austragen}, Tiefe <b>30</b>."],
            [1, "form", "{Skizze} auf die <b>vordere Fläche</b>. Zeichne vier Kreise mit dem {Mittelpunktkreis}. Ihre Mitten liegen genau auf der <b>oberen Kante</b>."],
            [1, "mass", "Bemaße einen Kreis mit <b>Ø 18</b> und setz die anderen auf „gleich“. Dann die Lage: <b>15</b> und dreimal <b>22</b>."],
            [1, "fertig", "{Linear austragen}: <b>Entfernen</b>, <b>Durch alles</b>. Wähle nur die unteren Hälften der Kreise aus."],
            [2, "fertig", "{Verrundung}: Klick die vier senkrechten Kanten an, Radius <b>5</b>. Bestätigen!"],
          ],
          fallen: [[STARTBLOCK(96, 4, 18, 15, 22, 0).volumen, "Block und Rinnen stimmen! Jetzt fehlt nur noch die <b>Verrundung</b> mit Radius 5."], [57600 - 4 * 25 * (1 - Math.PI / 4) * 20, "Es fehlen noch die Rinnen."], [57600, "Der Block steht. Jetzt kommen die Rinnen dran."], [STARTBLOCK(96, 4, 36, 15, 22, 5).volumen, "Prüfe die Kreise: Ø 18 ist der Durchmesser."]],
        },
        hilfe: ["Die Verrundung findest du neben den großen Befehlen. Die Tastenkombination ist <b>Umschalt + F</b>.", "Statt vier Kreise zu bemaßen, reicht einer: Die anderen bekommen die Zwangsbedingung „gleich“.", "Dreh das Modell, damit du auch die hinteren Kanten anklicken kannst."],
      },
      { art: "aufgaben", titel: "Größe oder Lage?", min: 7,
        aufgaben: [
          ["Welche Angabe ist ein <b>Lagemaß</b>?", ["Ø 18", "Höhe 20 mm", "*Die Mitte liegt 15 mm vom linken Rand."], "Lagemaße sagen, wo etwas sitzt."],
          ["Die Mitten liegen bei 15 mm, 37 mm und 59 mm. Wo liegt die vierte in mm?", "81~81 mm~bei 81 mm", "Immer 22 mm weiter: 59 + 22 = 81."],
          ["Ein Block ist 80 mm breit und bekommt genau in der Mitte ein Loch. Wie groß ist das Lagemaß vom linken Rand in mm?", "40~40 mm", "Die Hälfte von 80 mm sind 40 mm."],
          ["Was macht eine <b>Fase</b>?", ["Sie rundet eine Kante ab.", "*Sie schneidet eine Kante schräg ab.", "Sie höhlt den Körper aus."], "Rund wird die Kante mit der Verrundung, schräg mit der Fase."],
        ],
      },
      { art: "spiel", titel: "Fünf Bahnen", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Heinz will auch mitmachen. Er hat ja genug Arme.",
        daten: { ...TEILE.startblock5, start: STARTBLOCK(96, 4, 18, 15, 22, 0).plan, kurz: "Mach aus dem Startblock einen mit fünf Rinnen. Abstände und Ränder bleiben gleich. Ecken mit Radius 5.",
          auftrag: ["Mach aus deinem Startblock einen mit <b>fünf Bahnen</b>. Abstände und Ränder bleiben, wie sie sind.", "Wie breit muss der Block werden?"],
          masse: STARTBLOCK(118, 5).masse.slice(1) },
        hilfe: ["Eine Bahn mehr heißt: 22 mm mehr Breite."],
      },
    ],
  },
  // ---------- 10: Farbe bekennen ----------
  {
    titel: "Farbe bekennen", bild: "bilder/informatik/i242-10.svg", figur: FIG + "filomena-zeigt.svg", info: "Aussehen, Material und Masse",
    material: "Computer mit Maus",
    start: "Das Siegerpodest soll leuchten: Grün, Blau und Rot, wie das Logo eurer Schule. Heinz schlägt vor, es gleich aus Gold zu machen. „Weißt du, was das wiegt?“, fragt Filomena. „Nö“, sagt Heinz. „Aber das sagt uns bestimmt der Computer.“",
    schritte: [
      { art: "lies", titel: "Aussehen und Material", min: 3, bild: M + "aussehen.svg", alt: "Dreimal dasselbe Podest: in Schulfarben, aus Holz und aus Gold", neben: true,
        text: [
          "Auch die Farbe ist ein <b>Attribut</b>. In Onshape heißt es <b>Aussehen</b>. Du kannst ein ganzes Bauteil färben oder nur eine einzelne Fläche.",
          "Das <b>Material</b> ist mehr als Farbe. Aus Volumen und Dichte berechnet Onshape die <b>Masse</b>. So weißt du vor dem Bauen, was ein Teil wiegt und wie viel Material du kaufen musst.",
        ],
        hilfe: ["Die <b>Dichte</b> sagt, wie viel ein Würfel mit 1 cm Kantenlänge wiegt. Bei Wasser ist es genau 1 g."],
      },
      { art: "spiel", titel: "Das Siegerpodest", min: 12, wort: "In Onshape", zeichen: "onshape", name: "onshape",
        daten: { ...TEILE.podest, kurz: "Baue das Podest: drei Klötze mit 30 × 30 mm nebeneinander, in der Mitte 30 mm hoch, links 20 mm, rechts 12 mm.",
          auftrag: ["Drei Plätze nebeneinander, jeder <b>30 mm × 30 mm</b> groß.", "Platz 1 in der Mitte ist <b>30 mm</b> hoch, Platz 2 links <b>20 mm</b>, Platz 3 rechts <b>12 mm</b>.", "Alles zusammen ist <b>ein</b> Bauteil."],
          schritte: [
            [0, "mass", "{Skizze} auf <b>Top</b>: Zeichne gleich alle drei Quadrate nebeneinander, jedes <b>30</b> mal <b>30</b>. Eine Skizze reicht!"],
            [0, "fertig", "{Linear austragen}: Klick nur das mittlere Quadrat an. Tiefe <b>30</b>."],
            [1, "fertig", "Noch einmal {Linear austragen}, jetzt das linke Quadrat aus derselben Skizze. Tiefe <b>20</b>, <b>Hinzufügen</b>."],
            [2, "fertig", "Und das rechte: Tiefe <b>12</b>, <b>Hinzufügen</b>."],
          ],
          fallen: [[81000, "Alle drei Plätze sind gleich hoch. Trage sie einzeln aus."]],
        },
        hilfe: ["Ist die Skizze nach dem ersten Austragen verschwunden? Mit dem Auge in der Feature-Liste blendest du sie wieder ein."],
      },
      { art: "auftrag", titel: "Farbe und Zahlen", min: 11, wort: "In Onshape", zeichen: "onshape", bild: M + "podest-bunt.svg", alt: "Podest mit den erhabenen Zahlen 2, 1 und 3 in den Farben Blau, Grün und Rot", info: "Das ist dein Podest. Andere Farben sind natürlich auch erlaubt.",
        liste: [
          "Klick mit rechts auf die <b>Vorderseite</b> von Platz 1, dann auf <b>Aussehen bearbeiten</b>. Such dir im <b>Mischer</b> eine Farbe aus.",
          "Färbe auch Platz 2 und Platz 3 ein.",
          "Lege eine {Skizze} auf die Vorderseite und schreib mit {Text} eine <b>1</b> hinein.",
          "Trage die Zahl <b>1,5 mm</b> aus: <b>Hinzufügen</b>, und der Pfeil zeigt nach vorn.",
          "Mach dasselbe mit der <b>2</b> und der <b>3</b>.",
        ],
        hilfe: ["Auf dem Tablet geht das Aussehen nur eingeschränkt. Dann beginnst du mit den Zahlen und färbst sie später am Computer.", "Klickst du statt auf eine Fläche auf das Bauteil in der Liste, wird alles auf einmal bunt.", "Der Text ist zu groß? Zieh seinen Rahmen an einer Ecke kleiner."],
      },
      { art: "spiel", titel: "Was steckt dahinter?", min: 8, wort: "Rechne", name: "materialwaage", info: "Karl hat Proben nachbauen lassen. Leider hat er nicht dazugeschrieben, woraus.",
        daten: {
          materialien: [["Kork", 0.24, "#c99a5b"], ["Eiche", 0.77, "#a8743a"], ["PLA", 1.25, "#35a7d8"], ["Glas", 2.5, "#c9ecec"], ["Stahl", 7.85, "#9aa7ae"], ["Silber", 10.49, "#dfe5e8"], ["Gold", 19.32, "#ffcf2e"], ["Balsaholz", 0.16, "#ecd9ae"]],
          runden: [
            { plan: TEILE.startklotz.plan, material: "Eiche", t: "Der <b>Startklotz</b> liegt links auf der Waage. Aus welchem Material ist er?", danach: "72 cm³ mal 0,77 g sind gut 55 g. Der Klotz ist aus Eiche und schwimmt sogar." },
            { plan: TEILE.pyramide.plan, material: "Gold", t: "Die <b>Pyramide</b> ist winzig, aber Karl kann sie kaum heben.", danach: "Fast ein halbes Kilo! So schwer ist nur Gold." },
            { plan: TEILE.tor.plan, material: "Glas", t: "Durch dieses <b>Tor</b> kann man hindurchsehen.", danach: "Schön, aber beim Rennen ziemlich gefährlich." },
            { plan: TEILE.podest.plan, material: "PLA", t: "Das <b>Podest</b> hat jemand gedruckt.", danach: "PLA ist Filomenas Lieblingsfaden. Man macht ihn aus Pflanzenstärke." },
          ],
        },
        hilfe: ["Teile die Masse durch das Volumen. Beim Klotz: 55,4 : 72 = 0,77", "Such dann das Material, bei dem 1 cm³ genau so viel wiegt."],
      },
      { art: "aufgaben", titel: "Heinz und das Gold", min: 8, wort: "In Onshape", zeichen: "onshape", info: "Klick mit rechts auf dein Podest in der Teileliste: Material zuweisen …",
        aufgaben: [
          ["Blende die drei Zahlen aus oder nimm ein Podest ohne Zahlen. Weise ihm das Material <b>PLA</b> zu und klick auf die Waage. Welche Masse zeigt sie in Gramm? Runde auf ganze Gramm.", "70~70 g~69,75~69,75 g~69,8~69,8 g", "55,8 cm³ · 1,25 g = 69,75 g, also rund 70 g."],
          ["Jetzt <b>Gold</b>! Wie schwer wird das kleine Podest?", ["etwa 100 g", "etwa 500 g", "*mehr als 1 kg"], "55,8 cm³ · 19,32 g = 1078 g. So schwer wie eine Packung Milch."],
          ["Was ändert sich <b>nicht</b>, wenn du ein anderes Material zuweist?", ["die Masse", "*das Volumen", "die Dichte"], "Die Form bleibt gleich, also auch das Volumen."],
          ["Ein Teil schwimmt, wenn seine Dichte kleiner ist als die von Wasser (1 g je cm³). Welches Podest schwimmt?", ["das aus PLA", "das aus Glas", "*das aus Kork"], "Kork hat nur 0,24 g je cm³."],
        ],
      },
      { art: "check", titel: "Podest fertig?", min: 2, liste: ["Alle drei Plätze haben die richtige Höhe.", "Jeder Platz hat eine Farbe und eine Zahl.", "In der Teileliste steht genau ein Bauteil.", "Das Bauteil und das Part Studio haben einen passenden Namen."] },
      { art: "spiel", titel: "Die Siegerpyramide", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Drei quadratische Stufen, eine über der anderen.",
        daten: { ...TEILE.siegerpyramide, masse: [[[0, 0, 0], [60, 0, 0], [0, -9, 0]], [[60, 0, 0], [60, 60, 0], [9, 0, 0]], [[60, 60, 0], [60, 60, 10], [9, 0, 0]], [[0, 0, 10], [10, 0, 10], [0, 0, 6]]], kurz: "Baue drei quadratische Stufen übereinander: 60, 40 und 20 mm breit, jede 10 mm hoch, immer genau in der Mitte.",
          auftrag: ["Baue eine Stufenpyramide: unten 60 mm, dann 40 mm, dann 20 mm breit. Jede Stufe ist <b>10 mm</b> hoch.", "Wie schwer wäre sie aus Silber? Lass Onshape rechnen."] },
        hilfe: ["Die nächste Skizze legst du immer auf die obere Fläche der letzten Stufe.", "Ein {Mittelpunktrechteck} vom Ursprung aus sitzt von selbst in der Mitte."],
      },
    ],
  },

  // ---------- 11: Drei Ansichten auf Knopfdruck ----------
  {
    titel: "Drei Ansichten auf Knopfdruck", bild: "bilder/informatik/i242-11.svg", figur: FIG + "karl-karte.svg", info: "Zeichnungen aus dem Modell ableiten",
    material: "Computer mit Maus (auf dem Tablet geht das Ableiten nicht)",
    start: "Burgi mag Filomena, aber Holz mag sie noch lieber. „Das Podest kann ich auch nagen“, sagt sie. „Gebt mir eine ordentliche Zeichnung mit drei Ansichten.“ Karl greift schon seufzend zum Zeichenbrett. Da räuspert sich Filomena: „Ein Klick reicht.“",
    schritte: [
      { art: "lies", titel: "Modell zuerst, Zeichnung danach", min: 3, bild: M + "ableiten.svg", alt: "Links das Podest als Modell, ein Pfeil, rechts ein Zeichenblatt mit drei Ansichten und einem Raumbild", neben: true,
        text: [
          "In Modul 2.4.1 hast du aus einem Körper drei Ansichten gezeichnet, Linie für Linie. Im CAD ist es umgekehrt: Du baust das Modell, und das Programm <b>leitet die Ansichten daraus ab</b>.",
          "Verdeckte Kanten, Maße, Raumbild: Alles kommt aus dem Modell. Änderst du das Modell, ändert sich auch die Zeichnung.",
          "Lesen können musst du die Zeichnung trotzdem. Die Werkstatt bekommt oft nur das Blatt.",
        ],
        hilfe: ["Zur Erinnerung: Die Draufsicht liegt unter der Vorderansicht, die Seitenansicht von links rechts daneben."],
      },
      { art: "spiel", titel: "Weißt du es noch?", min: 8, wort: "Ordne zu", name: "ansichten", info: "Zum Aufwärmen: Welche drei Karten gehören zum Körper?",
        daten: { runden: [
          { k: ECKIG.podest, farbe: "seiten", falsch: [[ECKIG.podestVerkehrt, "va"], [ECKIG.podestGleich, "va"], [ECKIG.balken, "ds"]], danach: "Von links sieht man nur Platz 2 und dahinter Platz 1. Platz 3 versteckt sich." },
          { k: ECKIG.tor, falsch: [[ECKIG.torOhne, "va"], [ECKIG.torZu, "va"], [ECKIG.torOhne, "ds"]], danach: "Die Durchfahrt siehst du nur von vorn. In den anderen Ansichten ist sie gestrichelt." },
          { k: ECKIG.rinne, falsch: [[ECKIG.balken, "sa"], [ECKIG.winkel, "sa"], [ECKIG.balken, "va"]], danach: "Von vorn verdeckt die Wand den Boden der Rinne. Deshalb die gestrichelte Linie." },
        ] },
      },
      { art: "auftrag", titel: "Leite die Zeichnung ab", min: 14, wort: "In Onshape", zeichen: "onshape", bild: M + "zeichnung.svg", alt: "Fertiges Zeichenblatt: Vorderansicht, Seitenansicht von links, Draufsicht und Raumbild des Podests mit Schriftfeld", info: "Nimm dein Siegerpodest aus Stunde 10.",
        liste: [
          "Klick in der Teileliste mit rechts auf dein Podest und dann auf <b>Zeichnung erstellen von …</b>",
          "Links im Fenster: <b>Onshape</b>. Wähle eine Vorlage, bei der <b>ISO</b> und <b>A4</b> steht.",
          "Unten: <b>Vorgeschlagene Ansichten</b>. Dann <b>OK</b>.",
          "Schieb die Ansichten zurecht. Sie bleiben dabei genau untereinander und nebeneinander.",
          "Trag mit <b>Bemaßung</b> (Taste <b>D</b>) diese Maße ein: 90, 30, 30, 20 und 12.",
        ],
        hilfe: ["Sind die Ansichten winzig? Klick eine an und wähle einen größeren <b>Maßstab</b>, zum Beispiel 1:1.", "Liegt die Draufsicht <b>oben</b>? Dann hast du eine amerikanische Vorlage erwischt. Nimm eine mit ISO.", "Kein Konto oder nur ein Tablet? Setzt euch zu zweit an einen Computer: Eine Person klickt, die andere sagt an."],
      },
      { art: "aufgaben", titel: "Lies dein Blatt", min: 7,
        aufgaben: [
          [bild("zeichnung", "Zeichenblatt mit drei Ansichten und Raumbild des Podests") + "In welcher Ansicht siehst du alle drei Höhen auf einmal?", ["*in der Vorderansicht", "in der Draufsicht", "in der Seitenansicht von links"], "Von vorn stehen die drei Plätze nebeneinander."],
          [bild("zeichnung", "Zeichenblatt mit drei Ansichten und Raumbild des Podests") + "Wie breit ist das Podest insgesamt in mm?", "90~90 mm", "Dreimal 30 mm sind 90 mm."],
          [bild("zeichnung", "Zeichenblatt mit drei Ansichten und Raumbild des Podests") + "In der Seitenansicht von links gibt es eine gestrichelte Linie. Wozu gehört sie?", ["zu Platz 1", "zu Platz 2", "*zu Platz 3"], "Platz 3 ist nur 12 mm hoch und liegt ganz rechts. Von links verdecken ihn die anderen beiden."],
          ["Der Maßstab ist 1:2. Eine Kante ist auf dem Blatt 45 mm lang. Wie lang ist sie in Wirklichkeit in mm?", "90~90 mm", "1:2 heißt: halb so groß gezeichnet. In Wirklichkeit ist alles doppelt so lang."],
        ],
      },
      { art: "spiel", titel: "Der Drucker spinnt", min: 6, wort: "Finde den Fehler", name: "fehler", info: "Beim Ausdrucken ist etwas schiefgegangen. Klick auf die falsche Stelle.",
        daten: { runden: [
          { k: ECKIG.podest, tafel: true, falsch: [{ l: [["sa", [0, 0, 12]], ["sa", [0, 30, 12]]], art: "voll", soll: "strich", warum: "Platz 3 steht hinter den anderen. Von links ist seine Oberkante verdeckt." }] },
          { k: ECKIG.tor, tafel: true, falsch: [{ l: [["ds", [18, 0, 0]], ["ds", [18, 20, 0]]], art: null, soll: "strich", warum: "In der Draufsicht fehlt die linke Kante der Durchfahrt." }] },
          { k: ECKIG.rinne, tafel: true, falsch: [{ l: [["va", [0, 0, 3]], ["va", [80, 0, 3]]], art: "voll", soll: "strich", warum: "Der Boden der Rinne liegt hinter der Wand. Von vorn gehört er gestrichelt." }] },
        ] },
      },
      { art: "aufgaben", titel: "Ein Klick, alles neu", min: 6, wort: "In Onshape", zeichen: "onshape", info: "Lass die Zeichnung offen und wechsle unten zum Part Studio.",
        aufgaben: [
          ["Ändere die Höhe von Platz 1 im Modell von 30 mm auf <b>36 mm</b>. Geh zurück zur Zeichnung und klick auf <b>Aktualisieren</b>. Wie viele Ansichten haben sich verändert? Das Raumbild zählt mit.", "3~3 Ansichten~drei", "Vorderansicht, Seitenansicht und Raumbild zeigen die Höhe. In der Draufsicht sieht man sie nicht."],
          ["Was wäre am Zeichenbrett passiert?", ["Nichts, die Zeichnung ändert sich dort auch von selbst.", "*Du müsstest radieren und in mehreren Ansichten neu zeichnen.", "Die Höhe hätte man weglassen können."], "Genau deshalb leiten Firmen ihre Zeichnungen heute aus dem Modell ab."],
          ["Exportiere die Zeichnung als <b>PDF</b>. Welcher Dateiname ist am besten?", ["Zeichnung 1.pdf", "asdf.pdf", "*Podest-Dreitafelbild.pdf"], "Ein guter Name sagt, was drin ist. Stell die Höhe danach wieder auf 30 mm."],
        ],
      },
      { art: "auftrag", titel: "Das Rätselblatt", zusatz: "Für Schnelle", wort: "Zu zweit", info: "Wer liest am besten?",
        text: ["Baue einen eigenen Körper aus höchstens <b>vier Quadern</b> und leite eine Zeichnung davon ab."],
        liste: ["Lösche das <b>Raumbild</b> aus der Zeichnung und trag alle Maße ein.", "Tausche das Blatt mit einem anderen schnellen Team.", "Baut das fremde Teil nur nach der Zeichnung nach.", "Vergleicht am Ende die Volumen. Stimmen sie überein?"],
        hilfe: ["Fehlt ein Maß, lässt sich das Teil nicht nachbauen. Prüfe deshalb zuerst selbst, ob alles dasteht."],
      },
    ],
  },
  // ---------- 12: Dein Anhänger geht in Druck ----------
  {
    titel: "Dein Anhänger geht in Druck", bild: "bilder/informatik/i242-12.svg", figur: FIG + "filomena.svg", info: "Entwerfen, prüfen, für den 3D-Drucker speichern",
    arbeitsblatt: "IT-2-4-2-12", blattname: "Planungsblatt Anhänger", blatttext: "Hier skizzierst du deinen Anhänger in Originalgröße. Druck das Blatt aus oder zeichne mit dem Stift auf dem Tablet.",
    material: "Computer mit Maus, Planungsblatt, Bleistift",
    start: "Alle Helferinnen und Helfer bekommen einen Anhänger für die Schultasche. Und zwar nicht irgendeinen: Jeder entwirft seinen selbst. „Und diesmal drucken wir wirklich“, sagt Filomena und knackt mit allen acht Beinen.",
    schritte: [
      { art: "lies", titel: "Schicht für Schicht", min: 3, bild: M + "drucker.svg", alt: "Schnitt durch einen 3D-Drucker: Rolle mit Faden, heiße Düse, Druckplatte und ein halb fertiger Anhänger mit sichtbaren Schichten", neben: true,
        text: [
          "Ein 3D-Drucker arbeitet wie Filomena: Er schmilzt einen Kunststofffaden, das <b>Filament</b>, und legt ihn durch eine heiße Düse Bahn für Bahn auf die Platte.",
          "Eine Schicht ist oft nur <b>0,2 mm</b> dick. Ist sie fertig, kommt die nächste darauf. In die leere Luft drucken kann er nicht.",
          "Vorher zerlegt ein Programm dein Modell in Schichten. Es heißt <b>Slicer</b>, vom englischen Wort <i>slice</i> für Scheibe.",
        ],
        hilfe: ["Denk an eine Heißklebepistole, die von einer Maschine sehr genau geführt wird."],
      },
      { art: "spiel", titel: "Wie herum?", min: 7, wort: "Kippe", name: "druckplatte", info: "Unter jeder Stelle muss schon etwas liegen: die Platte oder die Schicht davor.",
        daten: { runden: [
          { plan: TEILE.tor.plan, t: "Das <b>Starttor</b> steht aufrecht. Worauf soll die Decke der Durchfahrt liegen?", danach: "Auf dem Rücken liegend ist unter jeder Stelle Material." },
          { plan: TEILE.pokal.plan, start: [0, 0], t: "Der <b>Pokal</b> steht auf dem Kopf.", danach: "Mit dem Fuß auf der Platte ist alles gut. Alle Schrägen sind steil genug." },
          { plan: TEILE.rinne.plan, start: [0, 0], t: "Die <b>Rinne</b> hat jemand umgedreht.", danach: "Offen nach oben: So wächst sie sauber in die Höhe." },
        ] },
        hilfe: ["Jeder Klick kippt das Modell um 90 Grad. Wenn du viermal klickst, liegt es wieder wie am Anfang."],
      },
      { art: "blatt", blatt: 1, titel: "Plane deinen Anhänger", min: 6, wort: "Planungsblatt", bild: M + "anhaenger-ideen.svg", alt: "Vier Ideen für Anhänger: Berg, Pfote, Blitz und Stern, jeweils mit Loch",
        text: [
          "Zeichne deinen Anhänger auf das Planungsblatt, in <b>Originalgröße</b>. Hast du deinen Entwurf aus Modul 2.4.1 noch? Dann nimm ihn! Diese Regeln gelten:",
          "<ul><li>höchstens <b>60 mm × 40 mm</b> groß und <b>6 mm</b> dick</li><li>überall mindestens <b>1,2 mm</b> dick</li><li>ein Loch mit mindestens <b>Ø 4</b> für den Ring</li><li>rund um das Loch mindestens <b>2 mm</b> Rand</li></ul>",
        ],
        hilfe: ["Einfache Umrisse sehen gedruckt am besten aus: ein Tier von der Seite, ein Buchstabe, ein Ball, ein Berg.", "Schreib keine Telefonnummer und keine Adresse auf den Anhänger. Geht er verloren, weiß sonst jeder, wo du wohnst.", "Bekannte Figuren und Vereinswappen sind geschützt. Erfinde lieber etwas Eigenes."],
      },
      { art: "spiel", titel: "Dein Anhänger", min: 20, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Links siehst du nur ein Beispiel.",
        daten: { ...TEILE.anhaenger, frei: true, regeln: { hoechstens: [60, 40, 6], mindestens: 1.2, loch: 4, rand: 2 }, kurz: "Baue deinen Anhänger flach auf der Ebene Top: höchstens 60 × 40 × 6 mm, mindestens 1,2 mm dick, mit einem Loch ab Ø 4.",
          auftrag: ["Baue auf <b>Top</b> zuerst die Platte mit Loch, dann alles, was erhaben ist.", "Exportiere ihn als <b>STL</b> in <b>Millimetern</b>.", "Öffne die Datei hier."],
          schritte: [
            [0, "form", "{Skizze} auf <b>Top</b>: der Umriss deiner Platte und ein Kreis für das Loch. Beides in einer Skizze."],
            [0, "fertig", "{Linear austragen}, Tiefe <b>3</b>. Klick dabei neben das Loch, damit es offen bleibt."],
            [1, "form", "Neue {Skizze} auf die <b>obere Fläche</b>: dein Bild oder mit {Text} ein paar Buchstaben."],
            [1, "fertig", "{Linear austragen}, Tiefe <b>1,2</b>, <b>Hinzufügen</b>. Runde die Kanten zum Schluss mit der {Verrundung} ab."],
          ],
        },
        hilfe: ["Exportieren: in der Teileliste mit rechts auf dein Bauteil klicken, dann <b>Exportieren …</b>, Format <b>STL</b>, Einheiten <b>Millimeter</b>.", "Runde Umrisse zeichnest du mit dem {3-Punkt-Bogen}: Anfang, Ende, dann ein Punkt dazwischen.", "Willst du die Schrift vertieft haben? Dann wählst du statt Hinzufügen <b>Entfernen</b> und eine kleine Tiefe."],
      },
      { art: "check", titel: "Ab in die Druckerei", min: 3, liste: [
        "Der Modell-Check zeigt überall einen grünen Haken.",
        "Die Datei hat einen Namen, der sofort verrät, was drin ist, zum Beispiel <b>8e-Anhaenger-Lena.stl</b>",
        "Die Datei liegt dort, wo eure Lehrkraft sie abholt.",
        "Farbwunsch? Den hast du dazugeschrieben.",
      ] },
      { art: "aufgaben", titel: "Drucken mit Köpfchen", min: 6,
        aufgaben: [
          ["Dein Anhänger ist 4,2 mm dick. Jede Schicht ist 0,2 mm dick. Wie viele Schichten legt der Drucker?", "21~21 Schichten", "4,2 : 0,2 = 21"],
          ["Ein Anhänger hat 4 cm³. 1 cm³ PLA wiegt etwa 1,25 g. Wie viele solcher Anhänger schafft eine Rolle mit 1000 g?", "200", "4 · 1,25 g = 5 g je Anhänger. 1000 : 5 = 200"],
          ["Warum dauert ein hohes, dünnes Teil oft länger als ein flaches mit demselben Volumen?", ["Weil hohe Teile schwerer sind.", "*Weil der Drucker mehr Schichten braucht und zwischen den Schichten jedes Mal neu ansetzen muss.", "Weil der Faden nach oben klettern muss."], "Viele Schichten bedeuten viele Wege. Leg Teile möglichst flach auf die Platte."],
          ["Was gehört <b>nicht</b> auf einen Anhänger, der außen an der Schultasche hängt?", ["dein Lieblingstier", "*deine Adresse", "ein Blitz"], "Mit Schlüssel und Adresse zusammen käme jeder in eure Wohnung."],
        ],
      },
      { art: "auftrag", titel: "Zwei Farben", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", info: "Unser Drucker kann in einem Teil zwei Farben drucken.",
        liste: ["Färbe die Platte und das Bild darauf in zwei verschiedenen Farben ein.", "Exportiere noch einmal, diesmal im Format <b>3MF</b>. Anders als STL kann diese Datei Farben mitnehmen.", "Gib beide Dateien ab."],
        hilfe: ["Färbe dafür nicht einzelne Flächen, sondern bau das Bild als eigenes Bauteil: Wähle beim Austragen <b>Neu</b> statt Hinzufügen."],
      },
    ],
  },

  // ---------- 13: Dein Bahnteil ----------
  {
    titel: "Dein Bahnteil", bild: "bilder/informatik/i242-13.svg", figur: FIG + "karl-karte.svg", info: "Ein Stück Strecke, das zu allen anderen passt",
    arbeitsblatt: "IT-2-4-2-13", blattname: "Planungsblatt Bahnteil", blatttext: "Der Rohling in Originalgröße, dazu Murmeln zum Ausschneiden.",
    material: "Computer mit Maus, Planungsblatt, Bleistift, wenn möglich eine Murmel mit 16 mm",
    start: "Karl rollt den großen Plan aus: Die Rennstrecke besteht aus lauter kleinen Teilen, und jede und jeder von euch baut eines davon. „Und wenn sie nicht zusammenpassen?“, fragt Burgi. „Sie passen“, sagt Karl. „Weil sich alle an dieselben Maße halten.“",
    schritte: [
      { art: "lies", titel: "Alle gleich und alle anders", min: 3, bild: M + "klassenbahn.svg", alt: "Schräg gestelltes Brett mit zwanzig quadratischen Bahnteilen in fünf Reihen, über die eine Murmel rollt", neben: true,
        text: [
          "Jedes Bahnteil ist <b>60 mm × 60 mm</b> groß. Oben rollt die Murmel hinein, unten wieder hinaus, immer genau <b>in der Mitte</b>.",
          "Solche Verabredungen heißen <b>Schnittstellen</b>. Sie machen es möglich, dass Teile von ganz verschiedenen Leuten zusammenpassen. Das ist wie bei Steckdosen: Jeder Stecker passt, egal, wer ihn gebaut hat.",
          "Was dazwischen passiert, bestimmst du allein.",
        ],
        hilfe: ["Die fertigen Teile klebt ihr auf ein Zeichenbrett und stellt es schräg. Dann rollt eine Murmel über alle Teile hinweg nach unten."],
      },
      { art: "spiel", titel: "Der Rohling", min: 16, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Diese Maße sind für alle gleich. Hier zählt jeder Millimeter.",
        daten: { ...TEILE.rohling, kurz: "Baue den Rohling: Platte 60 × 60 × 4, ringsum eine Bande 3 mm breit und 8 mm hoch, oben und unten in der Mitte ein 20 mm breiter Durchlass, unten zwei Dreiecke als Trichter.",
          auftrag: ["<b>Platte:</b> 60 mm × 60 mm, 4 mm dick", "<b>Bande</b> ringsum: 3 mm breit und 8 mm hoch", "<b>Durchlässe</b> oben und unten: 20 mm breit, genau in der Mitte", "<b>Trichter:</b> unten links und rechts ein Dreieck, 12 mm hoch, damit nichts liegen bleibt"],
          schritte: [
            [0, "mass", "{Skizze} auf <b>Top</b>: {Ecken-Rechteck} vom Ursprung aus, <b>60</b> mal <b>60</b>."],
            [0, "fertig", "{Linear austragen}, Tiefe <b>4</b>."],
            [1, "mass", "{Skizze} auf die <b>obere Fläche</b>: außen ein Rechteck auf den Rand, innen eines mit <b>3 mm</b> Abstand. Am schnellsten geht das mit dem Werkzeug <b>Versatz</b>."],
            [1, "fertig", "Trage nur den schmalen Rahmen aus: Tiefe <b>8</b>, <b>Hinzufügen</b>."],
            [2, "mass", "Neue {Skizze} auf die Platte: oben und unten ein Rechteck über der Bande, <b>20</b> breit und <b>20</b> vom Rand entfernt."],
            [2, "fertig", "{Linear austragen}: <b>Entfernen</b>, Tiefe <b>8</b>. Der Pfeil zeigt nach oben."],
            [3, "mass", "Noch eine {Skizze} auf die Platte: zwei Dreiecke in den unteren Ecken. Sie beginnen am Durchlass und reichen an der Seite <b>12 mm</b> weit hinauf."],
            [3, "fertig", "Tiefe <b>8</b>, <b>Hinzufügen</b>. Der Rohling ist fertig!"],
          ],
          fallen: [[14400 + 684 * 8, "Platte und Bande stimmen. Es fehlen noch Durchlässe und Trichter."], [18912, "Fast fertig! Es fehlen nur noch die beiden Dreiecke für den Trichter."]],
        },
        hilfe: ["Du kannst auch einen Klotz mit 12 mm Höhe nehmen und innen 54 mm × 54 mm herausschneiden. Beide Wege sind richtig.", "Die Dreiecke haben ihre Ecken bei (3 | 3), (20 | 3), (3 | 15) und bei (57 | 3), (57 | 15), (40 | 3)."],
      },
      { art: "blatt", blatt: 1, titel: "Plane den Weg", min: 6, wort: "Planungsblatt", bild: M + "hindernisse.svg", alt: "Vier Bahnteile von oben: zwei Schanzen, ein Trichter, eine lange Rampe und ein runder Pfosten. Punkte zeigen den Weg der Murmel",
        text: [
          "Zeichne deine Hindernisse in den Rohling auf dem Planungsblatt. Schneide die Papiermurmel aus und schieb sie den Weg entlang.",
          "<ul><li>Jede Lücke ist mindestens <b>18 mm</b> breit, denn die Murmel misst 16 mm.</li><li>Kein Hindernis liegt <b>waagrecht</b>. Sonst bleibt die Murmel darauf liegen.</li><li>Hindernisse sind <b>8 mm</b> hoch oder höher, aber zusammen mit der Platte höchstens <b>24 mm</b>.</li></ul>",
        ],
        hilfe: ["Zwei schräge Schanzen sind ein guter Anfang: eine von links, eine von rechts.", "Ein runder Pfosten in der Mitte sieht lustig aus. Zwei davon stehen schnell zu eng: Zwischen ihnen bleibt die Murmel stecken."],
      },
      { art: "spiel", titel: "Dein Teil", min: 17, wort: "In Onshape", zeichen: "onshape", name: "onshape", info: "Links siehst du ein Beispiel mit zwei Schanzen. Denk dir etwas Eigenes aus!",
        daten: { ...TEILE.beispielteil, masse: [], frei: true, bahn: true, ablage: "bahnteil", start: TEILE.rohling.plan, kurz: "Setze deine Hindernisse auf den Rohling: Skizze auf Top, 4 mm Abstand, mindestens 8 mm hoch. Jede Lücke ist mindestens 18 mm breit.",
          auftrag: ["Zeichne alle Hindernisse in <b>eine</b> Skizze auf der Platte.", "Trage sie mindestens <b>8 mm</b> aus: <b>Hinzufügen</b>.", "Exportiere es als <b>STL</b> und öffne es hier."],
          schritte: [
            [4, "form", "Zum Beispiel so: {Skizze} auf die <b>Platte</b>, dann mit {Linie} eine Schanze, die links an der Bande beginnt und schräg nach unten läuft."],
            [4, "fertig", "{Linear austragen}, Tiefe <b>8</b>, <b>Hinzufügen</b>."],
            [5, "form", "Die zweite Schanze kommt von rechts und liegt tiefer. Zwischen beiden müssen <b>18 mm</b> Platz bleiben."],
            [5, "fertig", "Fertig ist ein Bahnteil. Deines wird bestimmt spannender!"],
          ],
        },
        hilfe: ["Prüfe die Lücken mit dem Messwerkzeug: Klick zwei Kanten an, dann steht rechts unten ihr Abstand.", "Lass die Durchlässe frei, auch in der Höhe."],
      },
      { art: "aufgaben", titel: "Passt das?", min: 3,
        aufgaben: [
          ["Eine Lücke ist 15 mm breit, die Murmel hat Ø 16. Was passiert?", ["Sie rollt langsamer.", "*Sie bleibt stecken.", "Sie springt darüber."], "Eine Lücke muss breiter sein als die Murmel. Mit 18 mm bist du auf der sicheren Seite."],
          ["20 Teile sollen auf ein Brett, das 25 cm breit ist. Wie viele Teile passen nebeneinander?", "4~4 Teile", "4 · 60 mm = 240 mm. Ein fünftes Teil bräuchte 300 mm."],
        ],
      },
      { art: "auftrag", titel: "Mehr Tempo, mehr Trubel", zusatz: "Für Schnelle", wort: "In Onshape", zeichen: "onshape", info: "Alles ist erlaubt, solange die Schnittstelle stimmt.",
        liste: ["Baue ein Hindernis mit {Rotieren}: einen runden Pfosten, an dem die Murmel abprallt.", "Baue eine <b>Brücke</b>, unter der die Murmel durchrollt. Innen braucht sie mindestens 18 mm Breite und 17 mm Höhe.", "Setze deinen Namen oder euer Klassenkürzel erhaben auf die Bande."],
        hilfe: ["Eine Brücke mit flacher Decke hängt beim Drucken in der Luft. Mach die Decke spitz wie ein Dach, dann klappt es ohne Stützen."],
      },
    ],
  },

  // ---------- 14: Das große Murmelrennen ----------
  {
    titel: "Das große Murmelrennen", bild: "bilder/informatik/i242-14.svg", figur: FIG + "filomena-druckt.svg", info: "Testen, verbessern, drucken, starten",
    material: "Computer mit Maus, dein Bahnteil aus Stunde 13",
    start: "Morgen ist es so weit. Karl läuft die Strecke zum hundertsten Mal ab, Burgi poliert den Startblock, und Filomena hat schon den Faden eingelegt. „Halt!“, ruft Karl. „Zuerst wird getestet. Eine Murmel, die hängen bleibt, blamiert uns vor ganz München.“",
    schritte: [
      { art: "spiel", titel: "Testlauf", min: 12, wort: "Teste", name: "testlauf", info: "Die Murmel rollt nach den Regeln der Physik, aber viermal langsamer. So siehst du, wo es hakt.",
        daten: { rohling: TEILE.rohling.plan, beispiel: TEILE.beispielteil.plan, ablage: "bahnteil", neigung: 10, danach: "Dein Teil darf in die Bahn!" },
        hilfe: ["Öffne die STL-Datei deines Bahnteils. Hast du noch keine, schau dir zuerst das Beispiel an.", "Bleibt die Murmel hängen? Mach das Hindernis steiler oder die Lücke breiter. Dann exportierst du neu.", "Mit dem Regler stellst du das Brett steiler. Beim echten Rennen sind es etwa 10 Grad."],
      },
      { art: "frei", titel: "Was hast du verbessert?", min: 6, info: "Ingenieurinnen und Ingenieure schreiben jede Änderung auf. Sonst macht man denselben Fehler zweimal.",
        felder: [
          ["Was ist beim ersten Testlauf passiert?", "Zum Beispiel: Die Murmel ist auf der unteren Schanze liegen geblieben."],
          ["Was hast du geändert und warum?", "Zum Beispiel: Die Schanze ist jetzt steiler, weil die Murmel auf flachen Stellen keinen Schwung hat."],
        ],
        hilfe: ["Lief gleich alles glatt? Dann schreib auf, was dein Bahnteil gut macht, zum Beispiel die Breite der Lücken oder die Neigung der Schanzen."],
      },
      { art: "check", titel: "Fertig für die Druckerei", min: 4, liste: [
        "Alle drei Testmurmeln sind unten angekommen.",
        "Die Datei heißt zum Beispiel <b>8e-Bahnteil-Lena.stl</b>",
        "In Onshape haben Dokument, Skizzen und Bauteil verständliche Namen.",
        "Die Datei ist abgegeben. Auf eine einzige Druckplatte passen 16 Teile.",
      ] },
      { art: "schloesser", titel: "Alles auf eine Strecke", min: 15, wort: "Quiz", info: "Jede richtige Antwort öffnet das nächste Tor.",
        aufgaben: [
          ["Karl will eine runde Säule. Welche zwei Befehle führen zum Ziel?", ["*Kreis austragen oder Rechteck rotieren", "Rechteck austragen oder Dreieck rotieren", "Punkt austragen oder Kreis ausformen"], "Beides ergibt einen Zylinder."],
          ["Deine Skizze ist blau. Was bedeutet das?", ["Sie ist fertig.", "*Es fehlen noch Maße oder Bedingungen.", "Sie ist kaputt."], "Schwarz heißt fertig, blau heißt beweglich."],
          ["Welcher Körper entsteht, wenn du ein Quadrat und einen Punkt darüber mit der Ausformung verbindest?", ["Quader", "Kegel", "*Pyramide"], "Unten eine Fläche, oben ein Punkt."],
          ["Ein Block mit 40 mm × 20 mm × 10 mm bekommt eine quadratische Durchfahrt mit 10 mm × 10 mm, die 20 mm lang ist. Welches Volumen bleibt in mm³?", "6000~6.000~6 000~6000 mm³", "40 · 20 · 10 = 8000 und 10 · 10 · 20 = 2000. Es bleiben 8000 − 2000 = 6000."],
          ["Du änderst eine Länge in einer Skizze. Was passiert mit allem, was darauf aufbaut?", ["Es verschwindet.", "*Es wird neu berechnet und passt sich an.", "Es bleibt, wie es war."], "So entstehen Varianten."],
          ["Der Abstand eines Profilpunkts von der Achse beträgt 12 mm. Welchen Durchmesser hat der Drehkörper dort in mm?", "24~24 mm", "Der Durchmesser ist doppelt so groß."],
          ["Welche Ansicht siehst du, wenn du im Ansichtswürfel auf <b>Oben</b> klickst?", ["Vorderansicht", "*Draufsicht", "Seitenansicht"], "Von oben sieht man die Draufsicht."],
          ["Ein Teil hat 20 cm³ und ist aus PLA (1,25 g je cm³). Wie schwer ist es in Gramm?", "25~25 g", "20 · 1,25 = 25"],
          ["Welche Datei braucht der 3D-Drucker?", ["PDF", "*STL", "MP3"], "STL oder 3MF enthalten das Modell, ein PDF enthält nur die Zeichnung."],
          ["Du hast alles in Zoll gebaut. Was passiert beim Drucken?", ["*Das Teil wird 25,4-mal so groß.", "Das Teil wird winzig.", "Der Drucker merkt es und rechnet um."], "Deshalb prüfst du die Einheit immer zuerst."],
        ],
        ende: "Das letzte Tor ist offen. Die Strecke ist frei!",
      },
      { art: "check", titel: "Das kann ich jetzt", min: 5, info: "Ehrlich ankreuzen. Alles ohne Haken wiederholst du mit einem Klick auf die passende Kachel.", liste: [
        "Ich plane ein Werkstück mit einer Skizze auf Papier.",
        "Ich lege Skizzen mit Maßen und Bedingungen genau fest.",
        "Ich baue Körper mit Linear austragen, Rotieren und Ausformung.",
        "Ich füge Material hinzu und entferne es wieder.",
        "Ich ändere Maße, Lage, Farbe und Material.",
        "Ich leite aus einem Modell ein Dreitafelbild und ein Raumbild ab.",
        "Ich prüfe ein Modell und speichere es für den 3D-Drucker.",
      ] },
      { art: "lies", titel: "Alle an den Start!", min: 2, bild: M + "rennen.svg", alt: "Karl, Burgi, Heinz und Filomena stehen vor der Rennstrecke am Olympiaberg, vier Murmeln liegen im Startblock",
        text: ["Die Strecke steht, die Murmeln liegen im Block, und auf dem Podest glänzt dein Pokal. Klick auf <b>Alle Kapitel</b> und starte das Rennen!"],
      },
      { art: "auftrag", titel: "Das Klassenrennen", zusatz: "Für Schnelle", wort: "Zusammen", info: "Sobald alle Teile gedruckt sind.",
        liste: ["Legt die Teile auf dem Zeichenbrett aus, immer Durchlass an Durchlass.", "Überlegt, in welcher Reihenfolge es am spannendsten wird. Schnelle Teile gehören nach oben, trickreiche nach unten.", "Klebt sie mit doppelseitigem Klebeband fest und stellt das Brett schräg.", "Messt mit dem Handy oder Tablet die Zeit: Welche Bahn ist die schnellste, welche die langsamste?"],
        hilfe: ["Rollt die Murmel nicht weiter, schaut an den Übergängen nach. Kein Teil darf höher liegen als das davor."],
      },
    ],
  },
]);
}

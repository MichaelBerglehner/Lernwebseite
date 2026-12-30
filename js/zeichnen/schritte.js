/* Zerlegt eine fertige Zeichnung in die Schritte, in denen man sie am Zeichenbrett zeichnet (Modul 2.4.1).
   Gezeigt werden die Schritte vom Werkzeug „vormachen“ in js/werkzeuge/werkzeuge-2-4-1.js.

   SCHRITTE.raum(koerper, { blick, verdeckt })   Raumbild: Achsen, Maße, Quader, Veränderungen, Nachziehen
   SCHRITTE.dreitafel(koerper)                   Dreitafelbild: Achsenkreuz, Vorderansicht, Draufsicht, Seitenansicht

   Ein Schritt ist { t: Text, neu: [[x1, y1, x2, y2, Linienart], …], zeig(Z) }. Was bei neu steht, bleibt in den
   nächsten Schritten stehen. zeig zeichnet etwas dazu, das nur in diesem Schritt zu sehen ist, zum Beispiel Winkel.
   In den Inhalten geht das auch mit start: [x, y] und masse: [[x1, y1, x2, y2, [vx, vy], Text], …].
   Bei fertig: true erscheinen am Ende die sichtbaren Kanten breit und die verdeckten als Strichlinie. */
const SCHRITTE = (() => {
  const K = typeof KOERPER != "undefined" ? KOERPER : require("./koerper.js");
  const B = typeof BLATT != "undefined" ? BLATT : require("./blatt.js");
  const FARBE = "#1d62c9";
  const mm = x => `${Math.round(x)} mm`;
  const gleich = (a, b) => Math.abs(a - b) < 1e-4;

  // Winkelbogen bei (x, y) von Winkel a bis b (Grad), mit Beschriftung
  function winkel(Z, x, y, r, a, b, text) {
    const p = g => [x + r * Math.cos((g * Math.PI) / 180), y + r * Math.sin((g * Math.PI) / 180)];
    const n = 14;
    const W = Array.from({ length: n + 1 }, (_, i) => p(a + ((b - a) * i) / n));
    W.forEach((q, i) => i && Z.linie(...W[i - 1], ...q, "duenn", { farbe: FARBE, breite: 0.6 }));
    const m = (((a + b) / 2) * Math.PI) / 180;
    Z.text(x + (r + 8.5) * Math.cos(m), y + (r + 8.5) * Math.sin(m) - 2, text, {
      gross: 6,
      fett: true,
      farbe: FARBE,
    });
  }

  const BLICKE = {
    iso: {
      achsen:
        "Zeichne vom Startpunkt S aus drei dünne Linien: nach rechts oben im Winkel von <b>30°</b>, nach links oben im Winkel von <b>30°</b> und genau senkrecht nach oben.",
      tief: 1,
      winkel: [
        [0, 30, "30°"],
        [150, 180, "30°"],
      ],
    },
    dim: {
      achsen:
        "Zeichne vom Startpunkt S aus drei dünne Linien: nach rechts im Winkel von <b>7°</b>, nach links oben im Winkel von <b>42°</b> und genau senkrecht nach oben.",
      tief: 0.5,
      winkel: [
        [0, 7, "7°"],
        [138, 180, "42°"],
      ],
    },
    kab: {
      achsen:
        "Zeichne vom Startpunkt S aus eine dünne Linie waagrecht nach rechts und eine senkrecht nach oben. Die schräge Linie nach hinten bekommt einen Winkel von <b>45°</b>.",
      tief: 0.5,
      winkel: [[0, 45, "45°"]],
    },
  };

  function raum(koerper, o = {}) {
    const k = B.hol(koerper);
    const blick = o.blick || "iso";
    const W = BLICKE[blick];
    const b = K.BLICK[blick];
    const [[x0, x1], [y0, y1], [z0, z1]] = B.groesse(k);
    const [br, ti, ho] = [x1 - x0, y1 - y0, z1 - z0];
    const p = q => K.papier(b, q);
    const S = p([x0, y0, z0]);
    const strecke = (a, c, art = "hilf") => [...p(a), ...p(c), art];
    // Achsen ein Stück länger als nötig
    const weit = 1.18;
    const achsen = [
      strecke([x0, y0, z0], [x0 + br * weit, y0, z0]),
      strecke([x0, y0, z0], [x0, y0 + ti * weit, z0]),
      strecke([x0, y0, z0], [x0, y0, z0 + ho * weit]),
    ];
    const punkt = Z => {
      Z.kreis(...S, 1.3, { fuell: FARBE, farbe: "#fff", breite: 0.3 });
      Z.text(S[0], S[1] - 7, "S", { gross: 5.4, fett: true, farbe: FARBE });
    };
    const messen = Z => {
      punkt(Z);
      const F = { farbe: FARBE, gross: 4.6 };
      const masse = [
        [[x0, y0, z0], [x1, y0, z0], [0, -0.14 * (br + ti) - (W.tief < 1 ? 8 : 0), 0], mm(br)],
        [[x0, y0, z0], [x0, y1, z0], [-0.09 * (br + ti) - 3, 0, 0], mm(ti * W.tief)],
        [[x0, y0, z0], [x0, y0, z1], [-7, 0, 0], mm(ho)],
      ];
      // Beim Schrägbild liegt die Tiefe rechts
      if (blick == "kab") {
        masse[0][2] = [0, 0, -9];
        masse[1] = [[x1, y0, z0], [x1, y1, z0], [9, 0, 0], mm(ti / 2)];
      }
      masse.forEach(([a, c, v, t]) => {
        const [A, C, D] = [p(a), p(c), p(a.map((x, i) => x + v[i]))];
        Z.mass(...A, ...C, [D[0] - A[0], D[1] - A[1]], t, F);
      });
    };
    const E = [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y1, z0],
      [x0, y1, z0],
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ];
    const kante = L => L.map(([i, j]) => strecke(E[i], E[j]));
    // Welche Ecke liegt verborgen? Ihre drei Kanten zeichnet man nur, wenn verdeckte Kanten gefragt sind.
    const fern = blick == "kab" ? 3 : 2;
    const quader = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ].filter(L => o.verdeckt || !L.includes(fern));
    const aufQuader = ([a, c]) =>
      [
        [x0, x1],
        [y0, y1],
        [z0, z1],
      ].filter((g, i) => g.some(w => gleich(a[i], w) && gleich(c[i], w))).length > 1;
    // Neue Kanten nach Lage sortieren: vorne, in die Tiefe, hinten
    const teile = { vorne: [], tiefe: [], hinten: [] };
    K.stuecke(k, b).forEach(([a1, b1, a2, b2, s, i]) => {
      const e = k.K[i];
      if (aufQuader(e) || !(s || o.verdeckt)) return;
      const wo =
        gleich(e[0][1], y0) && gleich(e[1][1], y0) ? "vorne" : gleich(e[0][1], e[1][1]) ? "hinten" : "tiefe";
      teile[wo].push([a1, b1, a2, b2, true]);
    });
    const duenn = L => K.fasse(L).map(l => [...l.slice(0, 4), "hilf"]);
    return [
      {
        t: W.achsen,
        neu: achsen,
        zeig: Z => {
          Z.linie(S[0] - (blick == "kab" ? 8 : 42), S[1], S[0] + 42, S[1], "duenn", { farbe: "#a9b4ba" });
          W.winkel.forEach(w => winkel(Z, ...S, blick == "dim" && w[1] == 7 ? 34 : 17, ...w));
          punkt(Z);
        },
      },
      {
        t: `Miss vom Startpunkt aus: Breite <b>${mm(br)}</b>, Höhe <b>${mm(ho)}</b> und Tiefe ${W.tief < 1 ? `<b>nur ${mm(ti / 2)}</b>, denn die Tiefe wird halbiert` : `<b>${mm(ti)}</b>. Alle drei in voller Länge`}.`,
        neu: [],
        zeig: messen,
      },
      {
        t: `Ergänze die Parallelen. ${teile.vorne.length + teile.tiefe.length ? "Jetzt steht der Quader, aus dem das Teil entsteht. Er bleibt noch ganz dünn." : "Der Quader steht, aber noch ganz dünn."}`,
        neu: kante(quader),
        zeig: punkt,
      },
      teile.vorne.length && {
        t: `Zeichne die ${o.was || "Veränderung"} auf der <b>Vorderseite</b> ein. Miss dafür an den Kanten des Quaders entlang.`,
        neu: duenn(teile.vorne),
      },
      teile.tiefe.length && {
        t: `Führe von den neuen Ecken dünne Linien <b>in die Tiefe</b>, parallel zu den anderen Tiefenlinien.`,
        neu: duenn(teile.tiefe),
      },
      teile.hinten.length && {
        t: "Verbinde die Linien auch <b>hinten</b>. Dort sieht es genauso aus wie vorne.",
        neu: duenn(teile.hinten),
      },
      {
        t: `Prüfe alles noch einmal. Dann ziehst du die <b>sichtbaren Kanten</b> breit nach${o.verdeckt ? " und machst aus den verdeckten Kanten <b>Strichlinien</b>" : ""}. Die dünnen Hilfslinien dürfen bleiben.`,
        neu: [],
        fertig: true,
      },
    ]
      .filter(Boolean)
      .map(s => ({ ...s, koerper: k, blick, verdeckt: o.verdeckt }));
  }

  function dreitafel(koerper, o = {}) {
    const k = B.hol(koerper);
    const ab = o.ab || 10;
    const L = B.lage(k, ab);
    const [br, ti, ho] = B.groesse(k).map(([a, b]) => b - a);
    const e = 8;
    const von = (a, art = "hilf") =>
      K.linien(k, K.BLICK[a]).map(([x1, y1, x2, y2]) => [
        x1 + L[a][0],
        y1 + L[a][1],
        x2 + L[a][0],
        y2 + L[a][1],
        art,
      ]);
    const werte = (a, i) =>
      [...new Set(von(a).flatMap(l => [l[i], l[i + 2]].map(x => +x.toFixed(3))))].sort((x, y) => x - y);
    const [VA, DS, SA] = [von("va"), von("ds"), von("sa")];
    const huelle = (x, y, b, h) =>
      [
        [x, y, x + b, y],
        [x + b, y, x + b, y + h],
        [x + b, y + h, x, y + h],
        [x, y + h, x, y],
      ].map(l => [...l, "hilf"]);
    const xs = werte("va", 0);
    const zs = werte("va", 1);
    const ys = werte("ds", 1);
    const F = { farbe: FARBE, gross: 4.6 };
    const schild = (x, y, a) => Z =>
      Z.text(x, y, B.SEITE[a].name, { gross: 5.2, fett: true, farbe: B.SEITE[a].farbe });
    return [
      {
        t: "Zeichne dünn das <b>Achsenkreuz</b>. In das Feld rechts unten kommt eine Linie im Winkel von <b>45°</b>.",
        neu: [
          [-ab - br - e, 0, ab + ti + e, 0, "duenn"],
          [0, -ab - ti - e, 0, ab + ho + e, "duenn"],
          [0, 0, ab + ti + e, -ab - ti - e, "duenn"],
        ],
        zeig: Z => winkel(Z, 0, 0, 14, -45, 0, "45°"),
      },
      {
        t: `Links oben entsteht die <b>Vorderansicht</b>: ${ab} mm Abstand von beiden Achsen, dann ein Rechteck mit ${mm(br)} Breite und ${mm(ho)} Höhe.`,
        neu: huelle(-ab - br, ab, br, ho),
        zeig: Z => {
          Z.mass(-ab - br, ab, -ab, ab, [0, ho + 8], mm(br), F);
          Z.mass(-ab - br, ab, -ab - br, ab + ho, [-7, 0], mm(ho), F);
          Z.mass(-ab, ab, 0, ab, [0, -4], ab, { ...F, gross: 4 });
          Z.mass(-ab, 0, -ab, ab, [4, 0], ab, { ...F, gross: 4 });
        },
      },
      VA.length > 4 && {
        t: `Trage ${o.was ? `die ${o.was}` : "alle Kanten"} in die Vorderansicht ein.`,
        neu: VA,
        zeig: schild(-ab - br / 2, ab + ho + 5, "va"),
      },
      {
        t: "Ziehe von <b>jeder Ecke</b> der Vorderansicht eine dünne Linie senkrecht nach unten. So musst du die Breiten nicht noch einmal messen.",
        neu: xs.map(x => [x, ab, x, -ab - ti - 4, "hilf"]),
      },
      {
        t: `Darunter entsteht die <b>Draufsicht</b>: ${ab} mm Abstand von der Achse, dann die Tiefe ${mm(ti)} abmessen.`,
        neu: DS,
        zeig: Z => {
          Z.mass(-ab - br, -ab - ti, -ab - br, -ab, [-7, 0], mm(ti), F);
          schild(-ab - br / 2, -ab - ti - 10, "ds")(Z);
        },
      },
      {
        t: "Jetzt geht es um die Ecke: von der Draufsicht waagrecht bis zur <b>45°-Linie</b>, dann senkrecht nach oben.",
        neu: ys.flatMap(y => [
          [-ab, y, -y, y, "hilf"],
          [-y, y, -y, ab + ho + 4, "hilf"],
        ]),
      },
      {
        t: "Ziehe von jeder Ecke der Vorderansicht eine dünne Linie waagrecht nach rechts. Wo sich die Linien treffen, entsteht die <b>Seitenansicht von links</b>, ganz ohne Messen.",
        neu: [...zs.map(z => [-ab, z, ab + ti + 4, z, "hilf"]), ...SA],
        zeig: schild(ab + ti / 2, ab + ho + 5, "sa"),
      },
      {
        t: "Prüfe alle drei Ansichten. Dann ziehst du die <b>sichtbaren Kanten</b> breit nach. Verdeckte Kanten werden <b>Strichlinien</b>.",
        neu: [],
        fertig: true,
      },
    ]
      .filter(Boolean)
      .map(s => ({ ...s, koerper: k, tafel: ab }));
  }

  // Schritte aus den Inhalten dürfen start (Startpunkt) und masse haben. Daraus wird hier zeig.
  const eigene = s =>
    s.zeig || !(s.start || s.masse)
      ? s
      : {
          ...s,
          zeig: Z => {
            (s.masse || []).forEach(m => Z.mass(...m, { farbe: FARBE, gross: 4.6 }));
            if (!s.start) return;
            Z.kreis(...s.start, 1.3, { fuell: FARBE, farbe: "#fff", breite: 0.3 });
            Z.text(s.start[0] - 5, s.start[1] - 5, "S", { gross: 5.4, fett: true, farbe: FARBE });
          },
        };

  // Zeichnet Schritt n einer Liste: Altes grau, Neues blau, am Ende die fertige Zeichnung
  function bild(L, n, o = {}) {
    L = L.map(eigene);
    const Z = B.zeichnung();
    // Alle Schritte bekommen denselben Ausschnitt, damit nichts springt
    L.forEach(s => {
      const M = B.zeichnung();
      s.neu.forEach(l => M.linie(...l));
      s.zeig?.(M);
      s.unter?.(M);
      if (s.fertig) fertig(M, s);
      if (M.box[0] < Infinity) {
        Z.nimm(M.box[0], M.box[1]);
        Z.nimm(M.box[2], M.box[3]);
      }
    });
    const s = L[n];
    s.unter?.(Z);
    L.slice(0, n).forEach(a => a.neu.forEach(l => Z.linie(...l)));
    if (s.fertig) fertig(Z, s);
    s.neu.forEach(l =>
      Z.linie(...l, { farbe: FARBE, breite: 0.75, klasse: "neu", daten: ' pathLength="1"' }),
    );
    s.zeig?.(Z);
    return Z.svg({ rand: 2, ...o });
  }
  function fertig(Z, s) {
    if (s.tafel) {
      const L = B.lage(s.koerper, s.tafel);
      ["va", "sa", "ds"].forEach(a =>
        B.male(Z, s.koerper, { blick: a, ort: L[a], verdeckt: true, farbe: "ohne" }),
      );
    } else if (s.koerper) {
      B.male(Z, s.koerper, { blick: s.blick, verdeckt: s.verdeckt, farbe: "ohne" });
    }
    (s.linien || []).forEach(l => Z.linie(...l));
  }

  return { raum, dreitafel, bild, winkel, FARBE };
})();
if (typeof module != "undefined") module.exports = SCHRITTE;

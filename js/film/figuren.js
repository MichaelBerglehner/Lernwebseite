/* Filmstudio, Teil 2: wer und was im Filmset steht. Gebaut aus Eiern, Stäben, Kisten und Flächen, siehe raum.js.

   Jede Figur schaut nach vorn, also zur Kamera (-y), und steht mit den Füßen auf dem Boden (z = 0).
   FIGUR.axel(b, pose)   b ist der Baukasten, pose bewegt die Figur:
     arm   [links, rechts] in Grad: 0 hängt herunter, 90 zur Seite, 170 nach oben
     vorn  [links, rechts] in Grad: so weit nach vorn gestreckt
     lauf  Schritt: -1 bis 1, hoch: über dem Boden, quetsch: 1 normal, kleiner = flacher
     mund  0 zu bis 1 offen, zu: Augen geschlossen, kopf: [nicken, drehen] in Grad, traurig, froh
   DING.…  Requisiten, SET.…  ganze Schauplätze: Brunnen im Wald und Schlosssaal */
const FIGUR = {};
const DING = {};
const SET = {};
{
  const T = RAUM.TINTE;
  const G = Math.PI / 180;
  const A = (pose, k, i) => pose[k]?.[i] || 0;
  // Richtung eines Arms: a zur Seite, v nach vorn, s = -1 links, 1 rechts
  const richtung = (a, v, s) => [
    s * Math.sin(a * G) * Math.cos(v * G),
    -Math.sin(v * G),
    -Math.cos(a * G) * Math.cos(v * G),
  ];
  const glied = (b, p, d, l, r, f, o = {}) => {
    const m = p.map((x, i) => x + d[i] * l * 0.52 + (i == 2 ? -0.03 : 0));
    const h = p.map((x, i) => x + d[i] * l);
    b.schlauch([p, m, h], [r * 1.05, r, r * 0.92], f, o);
    return h;
  };
  const auge = (b, p, r, { zu, blick = [0, 0], weiss = "#fff", pupille = 0.55, lid = "#fff" } = {}) => {
    if (zu)
      return b.ei(p, r, lid).strich(
        [-1, -0.5, 0, 0.5, 1].map(x => [
          p[0] + x * r * 0.8,
          p[1] - r * 1.02 * Math.cos(x),
          p[2] - r * 0.25 * (1 - x * x),
        ]),
        r * 0.24,
        T,
        { vor: r * 1.6 },
      );
    b.ei(p, r, weiss, { glatt: true });
    b.ei(
      [p[0] + blick[0] * r * 0.45, p[1] - r * 0.72, p[2] + blick[1] * r * 0.45],
      [r * pupille, r * 0.36, r * pupille * 1.1],
      T,
      { vor: r * 0.9, rand: false, glatt: true },
    );
    return b.ei(
      [p[0] + blick[0] * r * 0.45 - r * 0.2, p[1] - r * 1.04, p[2] + blick[1] * r * 0.45 + r * 0.22],
      r * 0.17,
      "#ffffff",
      { vor: r * 1.5, rand: false, glatt: true },
    );
  };
  // Mund als Bogen auf einer Rundung: m Mitte, w halbe Breite, t wie weit gebogen
  const bogen = (b, [x, y, z], w, t, d, tief = 0.2, vor = 0.12) =>
    b.strich(
      [-1, -0.66, -0.33, 0, 0.33, 0.66, 1].map(i => [x + i * w, y + tief * i * i * w, z + t * i * i]),
      d,
      T,
      { sicht: [0, -1, 0], vor },
    );
  const offen = (b, [x, y, z], w, h) =>
    b
      .ei([x, y, z], [w, 0.03, h], "#5a1420", { vor: 0.12, glatt: true })
      .ei([x, y - 0.015, z - h * 0.45], [w * 0.62, 0.025, h * 0.42], "#ff7f8e", {
        vor: 0.15,
        rand: false,
        glatt: true,
      });
  const schattenfleck = (b, r, r2 = r * 0.75, hoch = 0) =>
    b.kreis([0, 0, 0.004], [r * (1 - hoch * 0.25), r2 * (1 - hoch * 0.25)], "rgba(17,24,27,.22)", {
      rand: false,
      vor: -3,
      n: 22,
    });
  // Rahmen für alle Figuren: Schatten, hüpfen, quetschen, eine gemeinsame Gruppe
  const koerper = (b, pose, r, f) => {
    schattenfleck(b, r, r * 0.8, pose.hoch || 0);
    const q = pose.quetsch || 1;
    b.in(
      [0, 0, pose.hoch || 0],
      () => b.gruppe(() => b.in([0, 0, 0], () => f(), { x: pose.neig || 0, y: pose.kipp || 0 })),
      { k: [1 / Math.sqrt(q), 1 / Math.sqrt(q), q] },
    );
  };

  /* ---------- Axel Lotl, das Double. Mit kostuem: true im Froschanzug ---------- */
  FIGUR.axel = (b, pose = {}) => {
    const K = pose.kostuem;
    const ROSA = "#f8a9ba";
    const haut = K ? "#62b83b" : ROSA;
    const bauch = K ? "#f2e9a6" : "#fdd3dc";
    koerper(b, pose, 0.3, () => {
      for (const s of [-1, 1]) {
        const l = (pose.lauf || 0) * s * 34;
        const h = glied(b, [s * 0.13, 0, 0.44], richtung(6, l, s), 0.38, 0.085, haut);
        b.ei([h[0], h[1] - 0.05, Math.max(0.05, h[2])], [0.1, 0.16, 0.055], haut);
        const a = glied(
          b,
          [s * 0.21, 0, 0.84],
          richtung(pose.arm ? A(pose, "arm", (s + 1) / 2) : 22, A(pose, "vorn", (s + 1) / 2), s),
          0.36,
          0.062,
          haut,
        );
        b.ei(a, 0.082, K ? "#62b83b" : "#fcbccb");
      }
      // Schwanz
      b.schlauch(
        [
          [0, 0.15, 0.5],
          [0, 0.42, 0.26],
          [0, 0.66, 0.24],
        ],
        [0.12, 0.07, 0.02],
        haut,
      );
      b.ei([0, 0, 0.68], [0.235, 0.19, 0.32], haut);
      b.ei([0, -0.075, 0.66], [0.165, 0.13, 0.25], bauch, { rand: false, vor: 0.05 });
      if (K) {
        // Reißverschluss
        b.strich(
          [
            [0, -0.2, 0.84],
            [0, -0.215, 0.66],
            [0, -0.19, 0.48],
          ],
          0.016,
          "#8d8a5c",
          { sicht: [0, -1, 0], vor: 0.3 },
        );
      } else {
        // Halstuch: So sieht man gut, wo die Schultern sind
        b.ei([0, 0, 0.93], [0.2, 0.17, 0.06], "#1d7ca1", { vor: 0.02 });
        b.stab([0.05, -0.15, 0.92], 0.035, [0.1, -0.19, 0.78], 0.02, "#1d7ca1", { vor: 0.14 });
      }
      b.in(
        [0, 0, 0.94],
        () => {
          // Kiemen, drei auf jeder Seite
          for (const s of [-1, 1])
            [
              [0.5, 0.34],
              [0.56, 0.16],
              [0.52, -0.02],
            ].forEach(([x, z], i) => {
              const w = (pose.wind || 0) * (i + 1) * 0.02;
              b.stab(
                [s * 0.26, 0.05, 0.25],
                0.055,
                [s * (x - 0.02), 0.1 + w, 0.25 + z + w],
                0.022,
                "#d8436d",
              );
              b.ei([s * (x - 0.02), 0.1 + w, 0.25 + z + w], 0.045, "#ee6a8f");
            });
          if (K) {
            b.ei([0, 0.07, 0.3], [0.37, 0.27, 0.29], haut);
            for (const s of [-1, 1]) {
              b.ei([s * 0.17, 0.02, 0.56], 0.12, haut);
              b.ei([s * 0.17, -0.06, 0.57], 0.085, "#ffffff", { glatt: true });
              b.ei([s * 0.17, -0.13, 0.57], [0.04, 0.03, 0.045], T, { vor: 0.06, rand: false, glatt: true });
            }
          }
          b.ei([0, K ? -0.05 : 0, 0.24], K ? [0.31, 0.22, 0.2] : [0.36, 0.26, 0.24], ROSA);
          const yy = K ? -0.235 : -0.225;
          for (const s of [-1, 1]) {
            if (pose.zu)
              b.strich(
                [-1, 0, 1].map(i => [s * 0.17 + i * 0.045, yy - 0.01, 0.27 - 0.02 * (1 - i * i)]),
                0.018,
                T,
                { vor: 0.14, sicht: [0, -1, 0] },
              );
            else {
              b.ei([s * 0.17, yy + 0.02, 0.28], [0.042, 0.03, 0.052], T, {
                vor: 0.06,
                rand: false,
                glatt: true,
              });
              b.ei([s * 0.17 - 0.012, yy + 0.0, 0.3], 0.014, "#ffffff", {
                vor: 0.12,
                rand: false,
                glatt: true,
              });
            }
            b.ei([s * 0.245, yy + 0.05, 0.2], [0.05, 0.02, 0.03], "#f57f99", {
              vor: 0.05,
              rand: false,
              glatt: true,
            });
          }
          if (pose.mund > 0.08) offen(b, [0, yy - 0.02, 0.17], 0.075, 0.02 + 0.06 * pose.mund);
          else
            bogen(b, [0, yy - 0.02, pose.traurig ? 0.185 : 0.165], 0.12, pose.traurig ? -0.03 : 0.035, 0.018);
        },
        { x: -(pose.kopf?.[0] || 0), z: pose.kopf?.[1] || 0 },
      );
    });
  };

  /* ---------- Paula Quappe, ausgewachsen: ein Laubfrosch ---------- */
  FIGUR.paula = (b, pose = {}) => {
    const GR = "#69c22f";
    const BA = "#f6f0c4";
    koerper(b, pose, 0.28, () => {
      for (const s of [-1, 1]) {
        const l = (pose.lauf || 0) * s * 30;
        b.ei([s * 0.19, 0.04, 0.24], [0.13, 0.2, 0.15], GR);
        const h = glied(b, [s * 0.2, -0.05, 0.26], richtung(14, 10 + l, s), 0.22, 0.05, GR);
        b.ei([h[0] + s * 0.03, h[1] - 0.06, 0.035], [0.1, 0.13, 0.035], GR);
        for (const z of [-1, 0, 1]) b.ei([h[0] + s * 0.03 + z * 0.07, h[1] - 0.17, 0.035], 0.034, GR);
        const a = glied(
          b,
          [s * 0.19, -0.02, 0.58],
          richtung(pose.arm ? A(pose, "arm", (s + 1) / 2) : 24, A(pose, "vorn", (s + 1) / 2), s),
          0.33,
          0.045,
          GR,
        );
        for (const z of [-1, 0, 1]) b.ei([a[0] + z * 0.045, a[1] - 0.02, a[2] - 0.02], 0.032, GR);
      }
      b.ei([0, 0, 0.44], [0.22, 0.18, 0.28], GR);
      b.ei([0, -0.07, 0.42], [0.16, 0.13, 0.22], BA, { rand: false, vor: 0.05 });
      // Schal der Regie
      b.ei([0, 0, 0.67], [0.17, 0.15, 0.05], "#a5140d", { vor: 0.02 });
      b.in(
        [0, 0, 0.68],
        () => {
          b.ei([0, 0, 0.16], [0.33, 0.24, 0.17], GR);
          b.ei([0, -0.05, 0.1], [0.27, 0.2, 0.1], BA, { rand: false, vor: 0.04 });
          for (const s of [-1, 1]) {
            b.ei([s * 0.17, 0, 0.3], 0.1, GR);
            auge(b, [s * 0.17, -0.05, 0.31], 0.075, {
              zu: pose.zu,
              blick: pose.blick,
              lid: GR,
              weiss: "#fff6c9",
            });
            b.ei([s * 0.045, -0.235, 0.19], [0.012, 0.01, 0.012], T, { vor: 0.06, rand: false, glatt: true });
          }
          if (pose.mund > 0.08) offen(b, [0, -0.22, 0.1], 0.14, 0.02 + 0.06 * pose.mund);
          else
            bogen(b, [0, -0.235, pose.traurig ? 0.13 : 0.1], 0.21, pose.traurig ? -0.03 : 0.045, 0.016, 0.34);
        },
        { x: -(pose.kopf?.[0] || 0), z: pose.kopf?.[1] || 0 },
      );
    });
  };

  /* ---------- Grazia Ös, Schwan, spielt die Prinzessin ---------- */
  FIGUR.grazia = (b, pose = {}) => {
    const W = "#fbfcfe";
    koerper(b, pose, 0.36, () => {
      for (const s of [-1, 1]) {
        const l = (pose.lauf || 0) * s * 0.12;
        b.stab([s * 0.12, 0, 0.3], 0.032, [s * 0.13, -l, 0.05], 0.03, "#39474f");
        b.ei([s * 0.13, -0.08 - l, 0.03], [0.09, 0.14, 0.03], "#39474f");
      }
      b.stab([0, 0.3, 0.55], 0.14, [0, 0.58, 0.72], 0.03, W);
      b.ei([0, 0.04, 0.5], [0.3, 0.38, 0.25], W);
      // Halskette
      b.ei([0, -0.2, 0.66], [0.13, 0.12, 0.05], "#1d7ca1", { vor: 0.03 });
      for (const s of [-1, 1]) {
        const a = A(pose, "arm", (s + 1) / 2);
        const v = A(pose, "vorn", (s + 1) / 2);
        if (a || v) {
          const d = richtung(a, v, s);
          b.stab(
            [s * 0.24, 0, 0.6],
            0.1,
            [s * 0.24 + d[0] * 0.42, d[1] * 0.42, 0.6 + d[2] * 0.42],
            0.05,
            "#eef3f8",
            { vor: 0.03 },
          );
        } else
          b.ei([s * 0.27, 0.1, 0.52], [0.08, 0.3, 0.19], "#eef3f8", { vor: 0.02 }).strich(
            [
              [s * 0.35, 0.3, 0.5],
              [s * 0.36, 0.1, 0.44],
            ],
            0.014,
            "#aebbc6",
            { sicht: [s, 0, 0], vor: 0.1 },
          );
      }
      const k = pose.kopf || [0, 0];
      const S = [
        [0, -0.2, 0.62],
        [0, -0.3, 0.8],
        [0, -0.24, 0.98],
        [0, -0.14, 1.12],
        [0, -0.16, 1.26],
      ];
      b.schlauch(S, [0.1, 0.092, 0.084, 0.076, 0.07], W);
      b.in(
        [0, -0.16, 1.3],
        () => {
          b.ei([0, -0.03, 0.06], [0.12, 0.15, 0.12], W);
          b.stab([0, -0.15, 0.05], 0.055, [0, -0.33, 0.0], 0.03, "#f08a1d");
          if (pose.mund > 0.08)
            b.stab([0, -0.15, 0.0], 0.03, [0, -0.3, -0.04 - 0.07 * pose.mund], 0.018, "#d9720c");
          b.ei([0, -0.16, 0.11], [0.04, 0.04, 0.035], T, { vor: 0.03, glatt: true, rand: false });
          for (const s of [-1, 1]) {
            if (pose.zu || pose.traurig)
              b.strich(
                [-1, 0, 1].map(i => [s * 0.098, -0.09 + i * 0.03, 0.085 - 0.014 * (1 - i * i)]),
                0.016,
                T,
                { vor: 0.1, sicht: [s, -0.5, 0] },
              );
            else
              b.ei([s * 0.1, -0.09, 0.085], [0.018, 0.026, 0.032], T, { vor: 0.03, rand: false, glatt: true })
                .ei([s * 0.112, -0.1, 0.095], 0.009, "#ffffff", { vor: 0.07, rand: false, glatt: true })
                .strich(
                  [
                    [s * 0.108, -0.06, 0.115],
                    [s * 0.13, -0.03, 0.14],
                  ],
                  0.012,
                  T,
                  { vor: 0.08 },
                );
            if (pose.traurig)
              b.ei(
                [s * 0.12, -0.1, 0.02 - ((pose.traene || 0) % 1) * 0.2],
                [0.016, 0.016, 0.026],
                "#7fd0f5",
                {
                  vor: 0.1,
                  dick: 0.5,
                },
              );
          }
          // Krone
          for (let i = 0; i < 5; i++) {
            const w = (i * 2 * Math.PI) / 5 - Math.PI / 2;
            const [x, y] = [Math.cos(w) * 0.075, 0.0 + Math.sin(w) * 0.075];
            b.stab([x, y, 0.16], 0.028, [x * 1.25, y * 1.25, 0.25], 0.012, "#ffd21f", { dick: 0.8 });
          }
        },
        { x: -k[0], z: k[1] },
      );
    });
  };

  /* ---------- Adebar, der Klapperstorch: Er hält die Klappe ---------- */
  FIGUR.adebar = (b, pose = {}) => {
    koerper(b, pose, 0.3, () => {
      for (const s of [-1, 1]) {
        const l = (pose.lauf || 0) * s * 0.16;
        b.schlauch(
          [
            [s * 0.1, 0.02, 0.78],
            [s * 0.11, 0.05 - l * 0.4, 0.42],
            [s * 0.11, -l, 0.03],
          ],
          [0.03, 0.036, 0.024],
          "#e23b22",
        );
        b.stab([s * 0.11, -l, 0.025], 0.022, [s * 0.14, -l - 0.15, 0.02], 0.016, "#e23b22");
      }
      b.stab([0, 0.2, 0.95], 0.1, [0, 0.45, 0.82], 0.04, "#1f2b33");
      b.ei([0, 0.02, 0.98], [0.2, 0.28, 0.23], "#fbfcfe");
      for (const s of [-1, 1]) {
        if (pose.klappe != null)
          b.stab([s * 0.17, -0.02, 1.02], 0.07, [s * 0.16, -0.32, 1.0], 0.05, "#1f2b33", { vor: 0.02 });
        else b.ei([s * 0.19, 0.08, 0.95], [0.06, 0.26, 0.16], "#1f2b33", { vor: 0.02 });
      }
      b.schlauch(
        [
          [0, -0.14, 1.1],
          [0, -0.19, 1.34],
          [0, -0.14, 1.52],
        ],
        [0.09, 0.065, 0.06],
        "#fbfcfe",
      );
      b.in(
        [0, -0.14, 1.56],
        () => {
          b.ei([0, 0, 0.03], [0.1, 0.12, 0.1], "#fbfcfe");
          const m = (pose.mund || 0) * 0.07;
          b.stab([0, -0.08, 0.02], 0.045, [0, -0.44, 0.0 + m], 0.012, "#e23b22");
          b.stab([0, -0.08, -0.01], 0.036, [0, -0.42, -0.035 - m], 0.012, "#c52d18");
          for (const s of [-1, 1])
            b.ei([s * 0.082, -0.05, 0.05], [0.014, 0.022, 0.024], T, { vor: 0.03, rand: false, glatt: true });
        },
        { x: -(pose.kopf?.[0] || 0), z: pose.kopf?.[1] || 0 },
      );
      if (pose.klappe != null) b.in([0, -0.36, 1.02], () => DING.klappe(b, pose.klappe, pose.schild));
    });
  };

  /* ---------- Gerd Äusch, der Stör: immer da, wenn aufgenommen wird ---------- */
  FIGUR.gerd = (b, pose = {}) => {
    const GR = "#7c8f9c";
    const HE = "#d5dde2";
    koerper(b, pose, 0.3, () => {
      for (const s of [-1, 1])
        b.ei([s * 0.11, -0.04 - (pose.lauf || 0) * s * 0.1, 0.05], [0.09, 0.16, 0.05], "#5d6f7b");
      b.stab([0, 0.1, 0.3], 0.14, [0, 0.45, 0.14], 0.03, GR);
      b.ei([0, 0, 0.62], [0.24, 0.21, 0.55], GR);
      b.ei([0, -0.07, 0.56], [0.18, 0.16, 0.43], HE, { rand: false, vor: 0.05 });
      for (let i = 0; i < 4; i++)
        b.stab([0, 0.16, 0.4 + i * 0.18], 0.05, [0, 0.25, 0.44 + i * 0.18], 0.01, "#55656f", { vor: 0.02 });
      const v = pose.vorn || [40, 70];
      for (const s of [-1, 1])
        glied(
          b,
          [s * 0.2, -0.02, 0.76],
          richtung(A(pose, "arm", (s + 1) / 2) || 14, v[(s + 1) / 2], s),
          0.3,
          0.055,
          GR,
        );
      // Tüte Chips
      b.in([0.06, -0.3, 0.66], () => {
        b.kiste([0, 0, 0], [0.24, 0.1, 0.3], "#f0a81c");
        b.kiste([0, -0.001, 0.02], [0.245, 0.102, 0.1], "#a5140d");
        b.ei([-0.04, 0, 0.16], [0.06, 0.03, 0.05], "#ffe08a").ei(
          [0.05, 0, 0.17],
          [0.05, 0.03, 0.05],
          "#ffe08a",
        );
      });
      b.in(
        [0, -0.02, 1.02],
        () => {
          b.ei([0, 0, 0.08], [0.2, 0.2, 0.17], GR);
          b.stab([0, -0.14, 0.08], 0.1, [0, -0.48, 0.1], 0.025, GR);
          for (const s of [-1, 1]) {
            b.stab([s * 0.05, -0.28, 0.02], 0.012, [s * 0.07, -0.33, -0.1], 0.008, "#55656f", { dick: 0.7 });
            auge(b, [s * 0.14, -0.1, 0.16], 0.05, { zu: pose.zu });
          }
          if (pose.mund > 0.08) offen(b, [0, -0.2, -0.02], 0.06, 0.02 + 0.04 * pose.mund);
          else bogen(b, [0, -0.19, 0.0], 0.06, 0.015, 0.014, 0.2);
        },
        { x: -(pose.kopf?.[0] || 0), z: pose.kopf?.[1] || 0 },
      );
    });
  };

  /* ---------- Requisiten ---------- */
  DING.kugel = (b, r = 0.13) => {
    b.ei([0, 0, r], r, "#ffc81a");
    b.ei([-r * 0.35, -r * 0.55, r * 1.5], [r * 0.22, r * 0.1, r * 0.16], "#fff7c9", {
      vor: r,
      rand: false,
      glatt: true,
    });
  };
  // Filmklappe: auf 0 = zu, 1 = weit offen
  DING.klappe = (b, auf = 0, schild = "1/1") => {
    b.kiste([0, 0, 0], [0.5, 0.03, 0.34], "#263238");
    for (const z of [0.08, -0.02, -0.11])
      b.strich(
        [
          [-0.21, -0.02, z],
          [0.21, -0.02, z],
        ],
        0.009,
        "#e8eef1",
        { sicht: [0, -1, 0], vor: 0.1 },
      );
    const leiste = (z, w) =>
      b.in(
        [-0.25, 0, z],
        () => {
          b.kiste([0.25, 0, 0.03], [0.5, 0.035, 0.06], "#ffffff", { glatt: true });
          for (let i = 0; i < 4; i++)
            b.flaeche(
              [
                [0.04 + i * 0.125, -0.0185, 0.001],
                [0.1 + i * 0.125, -0.0185, 0.001],
                [0.07 + i * 0.125, -0.0185, 0.059],
                [0.01 + i * 0.125, -0.0185, 0.059],
              ],
              "#11181b",
              { rand: false, vor: 0.05 },
            );
        },
        { y: w },
      );
    leiste(0.17, 0);
    leiste(0.232, -38 * auf);
  };
  DING.seerose = (b, f = "#ff9ec4") => {
    b.flaeche(
      Array.from({ length: 20 }, (_, i) => {
        const w = (0.35 + (i * 5.6) / 19) * 1;
        return [0.3 * Math.cos(w), 0.24 * Math.sin(w), 0.02];
      }).concat([[0, 0, 0.02]]),
      "#3f9a3a",
      { vor: -0.5 },
    );
    if (!f) return;
    for (let i = 0; i < 7; i++) {
      const w = (i * 2 * Math.PI) / 7;
      b.stab([0, 0, 0.06], 0.04, [0.13 * Math.cos(w), 0.13 * Math.sin(w), 0.15], 0.018, f, { dick: 0.7 });
    }
    b.ei([0, 0, 0.11], 0.045, "#ffd21f", { dick: 0.7, vor: 0.05 });
  };
  DING.schilf = (b, h = 1.3, w = 0) => {
    b.stab([0, 0, 0], 0.018, [w, 0, h], 0.012, "#4f9a3c", { dick: 0.7 });
    b.stab([w * 0.9, 0, h * 0.82], 0.045, [w, 0, h], 0.04, "#7a4a24", { dick: 0.8 });
    b.stab([0.02, 0, 0], 0.03, [0.16 - w, 0, h * 0.7], 0.004, "#63b04a", { dick: 0.7 });
  };
  DING.baum = (b, h = 3, f = "#4fa63d") => {
    b.stab([0, 0, 0], h * 0.055, [0, 0, h * 0.5], h * 0.04, "#8a5a30");
    b.ei([-h * 0.16, 0, h * 0.56], [h * 0.2, h * 0.18, h * 0.16], f);
    b.ei([h * 0.17, 0.02, h * 0.58], [h * 0.19, h * 0.18, h * 0.16], f);
    b.ei([0, -0.04, h * 0.76], [h * 0.23, h * 0.2, h * 0.21], f);
  };
  DING.busch = (b, f = "#5bb148") => {
    b.ei([-0.25, 0, 0.18], [0.28, 0.22, 0.22], f).ei([0.25, 0.03, 0.2], [0.3, 0.24, 0.24], f);
    b.ei([0, -0.05, 0.3], [0.28, 0.24, 0.26], f);
  };
  DING.stuhl = b => {
    for (const s of [-1, 1]) {
      b.stab([s * 0.24, -0.16, 0], 0.02, [s * 0.24, 0.16, 0.46], 0.02, "#c98d4e");
      b.stab([s * 0.24, 0.16, 0], 0.02, [s * 0.24, -0.16, 0.46], 0.02, "#c98d4e");
      b.stab([s * 0.24, 0.16, 0.46], 0.02, [s * 0.24, 0.18, 0.95], 0.02, "#c98d4e");
      b.kiste([s * 0.24, 0, 0.64], [0.05, 0.38, 0.03], "#c98d4e");
    }
    b.kiste([0, 0, 0.46], [0.46, 0.34, 0.03], "#1d7ca1");
    b.kiste([0, 0.18, 0.84], [0.48, 0.02, 0.2], "#1d7ca1");
  };
  DING.scheinwerfer = (b, an = true) => {
    for (const w of [30, 150, 270])
      b.stab([0, 0, 0.55], 0.018, [0.28 * Math.cos(w * G), 0.28 * Math.sin(w * G), 0], 0.018, "#39474f");
    b.stab([0, 0, 0.5], 0.022, [0, 0, 1.6], 0.022, "#39474f");
    b.in(
      [0, 0, 1.68],
      () => {
        b.stab([0, 0.12, 0], 0.11, [0, -0.1, 0], 0.15, "#39474f");
        b.ei([0, -0.18, 0], [0.13, 0.05, 0.13], an ? "#fff3a8" : "#c9d6de", { vor: 0.1, glatt: true });
      },
      { x: 14 },
    );
  };
  /* Brunnen: ein Ring aus Steinen, darüber zwei Pfosten mit Dach. Vier Gruppen, damit jemand darin stehen kann: Wasser mit
     den hinteren Steinen, die vorderen Steine, Pfosten, Dach */
  DING.stein = (b, i, z) => {
    const w = (i + (z % 2) * 0.5) * 30;
    b.in(
      [0.68 * Math.cos(w * G), 0.68 * Math.sin(w * G), 0.1 + z * 0.2],
      () => b.kiste([0, 0, 0], [0.19, 0.355, 0.195], ["#b9b4a8", "#c9c4b8", "#aaa598"][(i * 7 + z * 5) % 3]),
      { z: w },
    );
  };
  DING.brunnen = (b, { dach = true, wasser = 0 } = {}) => {
    const ring = vorn => {
      for (let z = 0; z < 3; z++)
        for (let i = 0; i < 12; i++)
          if (Math.sin((i + (z % 2) * 0.5) * 30 * G) < -0.01 == vorn) DING.stein(b, i, z);
    };
    b.gruppe(() => {
      b.kreis([0, 0, 0.44], 0.6, "#3c9fca", { vor: -0.3, n: 28 });
      if (wasser)
        for (let i = 0; i < 2; i++) {
          const r = ((wasser + i * 0.5) % 1) * 0.5 + 0.06;
          b.kreis([0, 0, 0.45], r, "none", { rand: "#c8ecfa", vor: -0.1, n: 24, dick: 0.8 });
        }
      ring(false);
    }, [0, 0.4, 0.3]);
    b.gruppe(() => ring(true), [0, -0.55, 0.3]);
    if (!dach) return;
    b.gruppe(() => {
      for (const s of [-1, 1]) b.stab([s * 0.7, 0, 0.5], 0.045, [s * 0.7, 0, 1.72], 0.045, "#9a6a3c");
      b.stab([-0.72, 0, 1.42], 0.035, [0.72, 0, 1.42], 0.035, "#b07f4c");
      b.stab([0, 0, 1.4], 0.008, [0, 0, 1.12], 0.008, "#6b4a2a", { dick: 0.6 });
      b.stab([0, 0, 0.98], 0.08, [0, 0, 1.1], 0.1, "#c98d4e");
    }, [0, 0.2, 1.2]);
    b.gruppe(() => {
      for (const s of [-1, 1])
        b.flaeche(
          [
            [-0.95, s * 0.5, 1.68],
            [0.95, s * 0.5, 1.68],
            [0.95, 0, 2.12],
            [-0.95, 0, 2.12],
          ],
          s < 0 ? "#c7553a" : "#a8432c",
          { vor: 0.1 },
        );
    }, [0, -0.1, 1.9]);
  };
  /* Monopteros: runder Tempel auf einem Hügel im Englischen Garten */
  DING.monopteros = b => {
    b.ei([0, 0, -0.6], [4.4, 4, 2.1], "#79c25a");
    b.stab([0, 0, 1.45], 1.15, [0, 0, 1.5], 1.15, "#e9e2d0");
    for (let i = 0; i < 8; i++) {
      const w = (i * 45 + 22) * G;
      b.stab([Math.cos(w), Math.sin(w), 1.5], 0.1, [Math.cos(w), Math.sin(w), 3.2], 0.09, "#f6f1e4");
    }
    b.in([0, 0, 3.35], () => b.ei([0, 0, 0.25], [1.25, 1.25, 0.85], "#8fb9a3"));
    b.ei([0, 0, 4.6], 0.12, "#f2c53d");
  };

  /* ---------- Schauplätze ---------- */
  const zufall = s => () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  // Wiese am See, rundherum Bäume. set: mit Scheinwerfer und Regiestuhl, weit: Die Bäume lassen der Kamera mehr Platz
  SET.wald = (b, { set = false, t = 0, brunnen = {}, weit = false } = {}) => {
    b.kreis([0, 0, -0.01], 60, "#8fd06a", { rand: false, vor: -900, n: 40 });
    b.flaeche(
      Array.from({ length: 30 }, (_, i) => {
        const w = (i * 2 * Math.PI) / 30;
        const r = 1 + 0.12 * Math.sin(3 * w) + 0.07 * Math.sin(5 * w + 1);
        return [-9 + 6.4 * r * Math.cos(w), 9 + 4.6 * r * Math.sin(w), 0];
      }),
      "#4fb4dc",
      { vor: -700 },
    );
    b.flaeche(
      [
        [-1.4, -14, 0],
        [1.6, -14, 0],
        [1.3, -5, 0],
        [0.9, -1.4, 0],
        [-0.9, -1.4, 0],
        [-1.2, -5, 0],
      ],
      "#e9d5a1",
      { rand: false, vor: -600 },
    );
    const z = zufall(77);
    for (let i = 0; i < 30; i++) {
      const w = i * 12 + z() * 7;
      const r = (weit ? 25 : 15) + z() * 7;
      const [x, y] = [r * Math.sin(w * G), r * Math.cos(w * G)];
      if (Math.hypot(x + 9, y - 9) < 7.4 || (y > 0 && Math.abs(x - y * 0.3) < 2.9)) continue;
      b.in([x, y, 0], () =>
        b.gruppe(() => DING.baum(b, (weit ? 5 : 3.6) + z() * 2.2, ["#4fa63d", "#5bb148", "#3f9338"][i % 3])),
      );
    }
    b.in([9.6, 30, 0], () => b.gruppe(() => DING.monopteros(b)), { k: 1.15 });
    for (const [x, y, k] of [
      [3.1, 2.6, 1],
      [-3.4, 1.9, 0.8],
      [4.6, -2.6, 1.1],
      [-4.8, -3.2, 1],
    ])
      b.in([x, y, 0], () => b.gruppe(() => DING.busch(b)), { k });
    for (const [x, y] of [
      [-3.2, 6.4],
      [-3.7, 6.9],
      [-2.9, 7.4],
      [-4.4, 5.6],
    ])
      b.in([x, y, 0], () => b.gruppe(() => DING.schilf(b, 1.4, 0.06 * Math.sin(t * 1.3 + x))));
    for (const [x, y] of [
      [-6.2, 7.6],
      [-7.6, 6.9],
    ])
      b.in([x, y, 0], () => b.gruppe(() => DING.seerose(b)), { k: 1.6 });
    if (brunnen) b.in([0, 1.2, 0], () => DING.brunnen(b, brunnen));
    if (set) {
      b.in([-2.3, -0.6, 0], () => b.gruppe(() => DING.scheinwerfer(b)), { z: -58 });
      b.in([2.4, -1.5, 0], () => b.gruppe(() => DING.stuhl(b)), { z: 118 });
    }
  };
  // Saal im Schloss: Wand mit Tür, Fenster, langer Tisch mit goldenem Teller. tuer: 0 zu bis 1 offen
  SET.saal = (b, { tuer = 0, tisch = true } = {}) => {
    b.flaeche(
      [
        [-7, -7, 0],
        [7, -7, 0],
        [7, 3, 0],
        [-7, 3, 0],
      ],
      "#d9b384",
      { rand: false, vor: -900 },
    );
    for (let i = -6; i <= 6; i += 1.5)
      b.flaeche(
        [
          [i - 0.012, -6.9, 0.001],
          [i + 0.012, -6.9, 0.001],
          [i + 0.012, 3, 0.001],
          [i - 0.012, 3, 0.001],
        ],
        "#b98f5d",
        { rand: false, vor: -800 },
      );
    b.flaeche(
      [
        [-7, 3, 0],
        [7, 3, 0],
        [7, 3, 4.4],
        [-7, 3, 4.4],
      ],
      "#8c6fb0",
      { vor: -500 },
    );
    b.flaeche(
      [
        [-7, 2.98, 0],
        [7, 2.98, 0],
        [7, 2.98, 0.9],
        [-7, 2.98, 0.9],
      ],
      "#6c5191",
      { vor: -400 },
    );
    for (const x of [-4.6, 3.6]) {
      b.flaeche(
        [
          [x - 0.7, 2.97, 1.3],
          [x + 0.7, 2.97, 1.3],
          [x + 0.7, 2.97, 2.9],
          [x + 0.45, 2.97, 3.35],
          [x, 2.97, 3.5],
          [x - 0.45, 2.97, 3.35],
          [x - 0.7, 2.97, 2.9],
        ],
        "#bfe8fb",
        { vor: -300 },
      );
      b.strich(
        [
          [x, 2.96, 1.3],
          [x, 2.96, 3.5],
        ],
        0.05,
        T,
        { vor: -200 },
      ).strich(
        [
          [x - 0.7, 2.96, 2.2],
          [x + 0.7, 2.96, 2.2],
        ],
        0.05,
        T,
        { vor: -200 },
      );
    }
    // Die Tür, links angeschlagen
    b.flaeche(
      [
        [-1.05, 2.96, 0],
        [1.05, 2.96, 0],
        [1.05, 2.96, 2.5],
        [-1.05, 2.96, 2.5],
      ],
      tuer ? "#bfe8fb" : "#3b2a22",
      { vor: -300, dick: 2.4 },
    );
    if (tuer)
      b.flaeche(
        [
          [-1.03, 2.95, 0.01],
          [1.03, 2.95, 0.01],
          [1.03, 2.95, 0.95],
          [0.3, 2.95, 1.08],
          [-1.03, 2.95, 0.9],
        ],
        "#8fd06a",
        { vor: -290, rand: false },
      );
    b.in(
      [-0.95, 2.94, 0],
      () =>
        b.gruppe(() => {
          b.kiste([0.95, 0, 1.2], [1.88, 0.08, 2.36], "#b5773d");
          for (const x of [0.5, 0.97, 1.44])
            b.strich(
              [
                [x, -0.05, 0.05],
                [x, -0.05, 2.34],
              ],
              0.03,
              "#7a4a24",
              { vor: 0.5, sicht: [0, -1, 0] },
            );
          b.ei([1.66, -0.08, 1.12], 0.07, "#ffd21f", { vor: 0.6 });
        }),
      { z: -78 * tuer },
    );
    if (tisch)
      b.in([3.3, 0.9, 0], () =>
        b.gruppe(() => {
          for (const x of [-1.1, 1.1])
            for (const y of [-0.4, 0.4]) b.stab([x, y, 0], 0.05, [x, y, 0.78], 0.06, "#8a5a30");
          b.kiste([0, 0, 0.82], [2.6, 1.1, 0.09], "#a87140", { vor: 0.3 });
          b.ei([-0.6, -0.2, 0.89], [0.24, 0.2, 0.03], "#ffd21f", { vor: 0.9 });
          b.stab([0.3, 0, 0.87], 0.07, [0.3, 0, 0.9], 0.07, "#ffd21f", { vor: 0.9 }).stab(
            [0.3, 0, 0.9],
            0.02,
            [0.3, 0, 1.12],
            0.08,
            "#ffd21f",
            { vor: 0.9 },
          );
        }),
      );
  };
}
if (typeof module != "undefined") module.exports = { FIGUR, DING, SET };

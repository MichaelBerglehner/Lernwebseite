/* Filmstudio, Teil 3: das Drehmaterial zum „Froschkönig“. Jeder Klipp ist ein kleines Programm: Für jeden Zeitpunkt t sagt er, wer wo
   steht und was die Kamera macht. So bleibt er beim Schneiden scharf und braucht kaum Speicher.

   KLIPPS.brunnen = {
     name, groesse (Einstellungsgröße), ort, text (was passiert)
     dauer   Länge in Sekunden
     nutz    [von, bis]: Das gehört in den Film
     muell   [[von, bis, "Klappe"], …]: Das gehört heraus
     bild(t) → { K: Kamera, dinge, o }   für RAUM.male
   }
   KLIPP.male(ctx, b, h, name, t)   malt ein Bild daraus. Der Ton dazu liegt in medien/film/<name>.mp3 (erzeuger/klang-2-8-3.py),
   als Videodateien fürs Handy gibt es die Klipps in medien/film/<name>.mp4 (erzeuger/klipps-2-8-3.py) */
const KLIPPS = {};
const KLIPP = (() => {
  const zw = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const weich = x => x * x * (3 - 2 * x);
  const ueb = (t, a, b, x, y) => x + (y - x) * weich(zw(t, a, b)); // von x nach y zwischen a und b
  const puls = (t, a, b) => Math.sin(Math.PI * zw(t, a, b)); // 0 → 1 → 0
  const WIESE = { boden: "#8fd06a" };
  const SAAL = { boden: "#d9b384", himmel: ["#8c6fb0", "#8c6fb0"] };
  const KAM = (x, y, z, dreh, neig, weite = 34, roll = 0) => ({ x, y, z, dreh, neig, weite, roll });
  // Kamera bei (x, y, z), sie schaut auf einen Punkt
  const auf = (x, y, z, p, weite = 34) =>
    KAM(
      x,
      y,
      z,
      Math.atan2(p[0] - x, p[1] - y) / RAUM.G,
      Math.atan2(p[2] - z, Math.hypot(p[0] - x, p[1] - y)) / RAUM.G,
      weite,
    );
  const stell = (b, wer, ort, dreh, pose) => b.in(ort, () => FIGUR[wer](b, pose || {}), { z: dreh });
  const ding = (b, was, ort, o = {}, ...a) => b.in(ort, () => b.gruppe(() => DING[was](b, ...a)), o);
  const plapper = (t, a, b, s = 1) =>
    t < a || t > b ? 0 : Math.max(0, Math.sin(t * 17 * s) * 0.6 + Math.sin(t * 11.3 * s + 1) * 0.5);

  /* Die Klappe am Anfang: Adebar kommt von links ins Bild, schlägt bei „schlag“ zu und geht. Gebaut wird vor der Kamera,
     egal wohin sie schaut. */
  const klappe = (b, K, t, schlag, schild) => {
    const raus = weich(zw(t, schlag + 0.25, schlag + 0.75));
    if (raus >= 1) return;
    const A = RAUM.achsen(K);
    const d = 0.62 / Math.tan((K.weite * RAUM.G) / 2);
    const o = [0, 1, 2].map(i => A.o[i] + A.v[i] * d + A.r[i] * (-0.16 - raus * 1.7) + A.u[i] * -0.16);
    b.in(
      o,
      () => {
        b.gruppe(
          () => {
            DING.klappe(b, 1 - zw(t, schlag - 0.1, schlag), schild);
            b.schlauch(
              [
                [-0.95, 0.06, -0.3],
                [-0.5, 0.05, -0.12],
                [-0.2, 0.03, -0.1],
              ],
              [0.12, 0.11, 0.06],
              "#1f2b33",
            );
          },
          null,
          3,
        );
      },
      { z: -K.dreh, x: K.neig, k: 0.9 },
    );
  };

  const neu = (name, o) => (KLIPPS[name] = { kuerzel: name, muell: [], ...o });

  neu("brunnen", {
    name: "Kugel weg",
    groesse: "Totale",
    ort: "Brunnen",
    text: "Grazia spielt mit der goldenen Kugel. Sie fällt in den Brunnen.",
    dauer: 8,
    nutz: [1.7, 7.9],
    muell: [[0, 1.55, "Klappe"]],
    bild(t) {
      const b = RAUM.bau();
      const K = KAM(0, -6.6, 1.55, 0, -4, 34);
      SET.wald(b, { t, brunnen: { wasser: t > 6 ? (t - 6) * 0.9 : 0 } });
      const wirf = zw(t, 2.2, 3.5);
      const noch = zw(t, 3.9, 6);
      const oben = t > 2.2 && t < 3.5 ? 4 * wirf * (1 - wirf) : 0;
      stell(b, "grazia", [1.15, -0.3, 0], -70, {
        arm: [
          30 + 60 * puls(t, 2, 3.6) + 50 * puls(t, 3.8, 5),
          30 + 60 * puls(t, 2, 3.6) + 50 * puls(t, 3.8, 5),
        ],
        vorn: [55, 55],
        kopf: [ueb(t, 2.2, 2.8, -6, 26) - ueb(t, 3.2, 3.6, 0, 26) - 24 * zw(t, 5.9, 6.3), 0],
        mund: t > 6.05 ? 0.9 : 0,
        hoch: 0.1 * puls(t, 6.05, 6.5),
      });
      if (t < 6)
        ding(b, "kugel", [
          ueb(t, 3.9, 6, 0.68, 0.02),
          ueb(t, 3.9, 6, -0.45, 1.05),
          0.72 + 1.05 * oben + (noch ? 4 * 0.95 * noch * (1 - noch) - 0.32 * noch : 0),
        ]);
      else
        for (let i = 0; i < 6; i++) {
          const w = zw(t, 6, 6.9);
          const r = (i * Math.PI) / 3;
          if (w < 1)
            b.ei(
              [Math.cos(r) * 0.4 * w, 1.1 + Math.sin(r) * 0.3 * w, 0.5 + 4 * 0.6 * w * (1 - w)],
              0.055 * (1 - w * 0.5),
              "#a9e2f7",
              { dick: 0.7 },
            );
        }
      klappe(b, K, t, 0.9, "1/1");
      return { K, dinge: b.teile, o: WIESE };
    },
  });

  neu("kugel", {
    name: "Blubb",
    groesse: "Detail",
    ort: "Brunnen",
    text: "Die Kugel sinkt. Blasen steigen auf.",
    dauer: 4.5,
    nutz: [0.3, 4.2],
    bild(t) {
      const b = RAUM.bau();
      const K = KAM(0, 0.35, 2.05, 0, -62, 30);
      b.kreis([0, 1.2, 0.44], 0.62, "#2f8ab8", { rand: false, vor: -1, n: 30 });
      b.kreis([0, 1.2, 0.441], 0.5, "#3c9fca", { rand: false, vor: -0.95, n: 30 });
      const s = zw(t, 0.2, 3.2);
      if (s < 1)
        b.ei(
          [0.02, 1.12, 0.41 - s * 0.06],
          0.13 * (1 - s * 0.62),
          ["#ffc81a", "#d3b85f", "#8fae8f"][Math.min(2, Math.floor(s * 3))],
          {
            vor: 0.1,
            glatt: s > 0.3,
            rand: s > 0.35 ? "#2f7fa6" : undefined,
          },
        );
      for (let i = 0; i < 9; i++) {
        const a = 0.5 + i * 0.38;
        const w = zw(t, a, a + 0.9);
        if (w > 0 && w < 1)
          b.ei(
            [0.02 + 0.1 * Math.sin(i * 2.4), 1.12 + 0.08 * Math.cos(i * 3.1), 0.45],
            0.02 + 0.03 * w,
            "#d9f3fd",
            { vor: 0.3, dick: 0.6, glatt: true },
          );
      }
      for (let i = 0; i < 3; i++) {
        const r = ((t * 0.35 + i / 3) % 1) * 0.5;
        b.kreis([0, 1.14, 0.443], r + 0.05, "none", { rand: "#a9dcf2", vor: 0.05, dick: 0.8 });
      }
      b.in([0, 1.2, 0], () =>
        b.gruppe(() => {
          for (let z = 1; z < 3; z++) for (let i = 0; i < 12; i++) DING.stein(b, i, z);
        }),
      );
      return { K, dinge: b.teile, o: WIESE };
    },
  });

  neu("weint", {
    name: "Tränen",
    groesse: "Nah",
    ort: "Brunnen",
    text: "Grazia weint. Und zwar mit Blick zur Kamera.",
    dauer: 5,
    nutz: [1.4, 4.9],
    muell: [[0, 1.25, "Klappe"]],
    bild(t) {
      const b = RAUM.bau();
      const K = KAM(0.1, -2.05, 1.32, 0, -2, 26);
      SET.wald(b, { t });
      stell(b, "grazia", [0.1, -0.1, 0], -14, {
        traurig: t > 0.8,
        traene: t * 0.9,
        kopf: [-10 + 5 * Math.sin(t * 9) * zw(t, 1, 1.3), 8],
        mund: t > 1.2 ? 0.35 + 0.35 * Math.abs(Math.sin(t * 4.5)) : 0,
      });
      klappe(b, K, t, 0.65, "1/3");
      return { K, dinge: b.teile, o: WIESE };
    },
  });

  neu("quak", {
    name: "Quak!",
    groesse: "Halbnah",
    ort: "Brunnen",
    text: "Der Frosch taucht auf und hat die Kugel.",
    dauer: 6,
    nutz: [1.6, 5.9],
    muell: [[0, 1.45, "Klappe"]],
    bild(t) {
      const b = RAUM.bau();
      const K = KAM(0.2, -1.9, 1.2, 0, -2, 32);
      SET.wald(b, { t, brunnen: { dach: true, wasser: t > 1.9 ? t * 0.8 : 0 } });
      const auf_ = ueb(t, 1.9, 2.5, -1.45, -0.35) + 0.05 * Math.sin(t * 5) * zw(t, 2.5, 2.8);
      if (t > 1.85)
        stell(b, "axel", [0, 1.1, auf_ + 0.05], 0, {
          kostuem: true,
          arm: [150, ueb(t, 3, 3.5, 40, 96)],
          vorn: [0, 20],
          mund: plapper(t, 3.5, 5.4),
          kopf: [0, 8 * Math.sin(t * 2.2)],
          wind: Math.sin(t * 6),
        });
      if (t > 1.85) ding(b, "kugel", [-0.27, 1.05, auf_ + 1.3]);
      if (t > 1.9 && t < 2.8)
        for (let i = 0; i < 7; i++) {
          const w = zw(t, 1.9, 2.8);
          const r = (i * 2 * Math.PI) / 7;
          b.ei(
            [Math.cos(r) * (0.25 + 0.5 * w), 0.9 + Math.sin(r) * 0.4 * w, 0.5 + 4 * 0.7 * w * (1 - w)],
            0.05 * (1 - w * 0.4),
            "#a9e2f7",
            { dick: 0.7, vor: 0.8 },
          );
        }
      klappe(b, K, t, 0.8, "1/4");
      return { K, dinge: b.teile, o: WIESE };
    },
  });

  neu("deal", {
    name: "Der Handel",
    groesse: "Halbtotale",
    ort: "Brunnen",
    text: "Kugel gegen Freundschaft. In der Mitte läuft Gerd durchs Bild.",
    dauer: 10,
    nutz: [0.3, 9.8],
    muell: [[3.9, 6.5, "Gerd"]],
    bild(t) {
      const b = RAUM.bau();
      const K = KAM(0, -4.1, 1.15, 0, -5.5, 33);
      SET.wald(b, { t });
      const starr = t > 4.1 && t < 6.5; // beide schauen Gerd an
      const gx = ueb(t, 3.9, 6.5, -3.1, 3.3);
      const schau = x => Math.max(-50, Math.min(50, (x - gx) * 26));
      stell(b, "axel", [-0.82, -0.35, 0], starr ? 20 : 52, {
        kostuem: true,
        arm: [30, 40 + 40 * puls(t, 0.5, 3.2)],
        vorn: [10, t > 7.6 ? 60 : 30 * puls(t, 0.5, 3.4)],
        mund: plapper(t, 0.6, 2.3),
        kopf: [0, starr ? schau(-0.82) : 0],
      });
      stell(b, "grazia", [0.92, -0.3, 0], starr ? -24 : -62, {
        mund: plapper(t, 2.5, 3.7) || plapper(t, 7, 8.6) * 0.9,
        kopf: [-14 * puls(t, 7, 7.5) - 14 * puls(t, 7.6, 8.1), starr ? schau(0.92) : 0],
        vorn: [0, t > 7.8 ? 60 : 0],
        arm: [0, t > 7.8 ? 20 : 0],
      });
      ding(
        b,
        "kugel",
        t < 8.4
          ? [-0.42, -0.62, 0.62 + 0.04 * Math.sin(t * 3)]
          : [ueb(t, 8.4, 9.2, -0.42, 0.55), -0.62, 0.66 + 0.25 * puls(t, 8.4, 9.2)],
      );
      if (t > 3.8 && t < 6.6)
        stell(b, "gerd", [gx, -1.3, 0], 70, {
          lauf: Math.sin(t * 9),
          hoch: 0.03 * Math.abs(Math.sin(t * 9)),
          mund: plapper(t, 4, 6.4, 1.4),
          kopf: [0, -40 * puls(t, 4.6, 5.9)],
        });
      return { K, dinge: b.teile, o: WIESE };
    },
  });

  neu("flucht", {
    name: "Nix wie weg",
    groesse: "Totale",
    ort: "Brunnen",
    text: "Grazia läuft mit der Kugel davon. Der Frosch hüpft hinterher.",
    dauer: 6,
    nutz: [0.3, 5.4],
    muell: [],
    bild(t) {
      const b = RAUM.bau();
      const gx = ueb(t, 0.5, 5.6, 0.9, 8.2);
      const fx = ueb(t, 1.2, 6.2, -0.7, 6.4);
      const mitte = (gx + fx) / 2;
      const K = auf(mitte * 0.55, -6.4, 1.5, [mitte, 0.2, 0.9], 34);
      SET.wald(b, { t });
      const hop = Math.abs(Math.sin(t * 4.6));
      stell(b, "grazia", [gx, -0.6, 0.05 * Math.abs(Math.sin(t * 10))], 84, {
        lauf: Math.sin(t * 10),
        arm: [60, 60],
        vorn: [20, 20],
        kopf: [-4, 0],
      });
      ding(b, "kugel", [gx + 0.42, -0.72, 0.62]);
      stell(b, "axel", [fx, -0.4, 0], 80, {
        kostuem: true,
        hoch: t > 1.3 ? hop * 0.45 : 0,
        quetsch: t > 1.3 ? 0.82 + 0.26 * hop : 1,
        arm: [60 + 50 * hop, 60 + 50 * hop],
        mund: plapper(t, 1.1, 4.5),
      });
      return { K, dinge: b.teile, o: WIESE };
    },
  });

  neu("tuer", {
    name: "Klopf, klopf",
    groesse: "Halbtotale",
    ort: "Schloss",
    text: "Die Tür geht auf. Davor steht der Frosch.",
    dauer: 6.5,
    nutz: [0.3, 6.2],
    bild(t) {
      const b = RAUM.bau();
      const K = KAM(0, ueb(t, 3.4, 6, -2.2, -1.2), 1.25, 0, -2, 36);
      const offen = ueb(t, 2.4, 3.3, 0, 1);
      if (offen > 0)
        stell(b, "axel", [0.05, 3.3, 0], 0, {
          kostuem: true,
          arm: [20, ueb(t, 3.3, 3.7, 20, 150 + 14 * Math.sin(t * 14))],
          mund: plapper(t, 3.9, 5.8),
          hoch: 0.1 * puls(t, 3.5, 3.9),
        });
      SET.saal(b, { tuer: offen, tisch: false });
      return { K, dinge: b.teile, o: SAAL };
    },
  });

  neu("teller", {
    name: "Mahlzeit",
    groesse: "Halbnah",
    ort: "Schloss",
    text: "Der Frosch schlürft vom goldenen Teller. Grazia ist nicht begeistert.",
    dauer: 6,
    nutz: [0.3, 5.7],
    bild(t) {
      const b = RAUM.bau();
      const K = KAM(3.1, -2.4, 1.35, 0, -5, 32);
      SET.saal(b, { tisch: true });
      const iss = Math.sin(t * 5);
      stell(b, "axel", [2.55, 1.75, 0], 0, {
        kostuem: true,
        kopf: [-16 - 12 * Math.max(0, iss), 0],
        mund: Math.max(0, iss),
        arm: [30, 30],
        vorn: [60, 60],
      });
      stell(b, "grazia", [4.15, 1.7, 0], -34, {
        kopf: [4, 16 * Math.sin(t * 7) * zw(t, 2.4, 2.8) * (1 - zw(t, 3.8, 4.2))],
        mund: plapper(t, 2.5, 4.2) * 0.8,
        zu: t > 4.6,
      });
      return { K, dinge: b.teile, o: SAAL };
    },
  });

  neu("wurf", {
    name: "An die Wand",
    groesse: "Halbtotale",
    ort: "Schloss",
    text: "Wie bei den Brüdern Grimm: kein Kuss, sondern eine Wand.",
    dauer: 6,
    nutz: [0.3, 5.7],
    bild(t) {
      const b = RAUM.bau();
      const wack = t > 2.5 && t < 2.9 ? 0.05 * Math.sin(t * 90) : 0;
      const K = KAM(-0.85 + wack, -4.1, 1.5 + wack, 0, -3, 36);
      SET.saal(b, { tisch: false });
      stell(b, "grazia", [1.1, 0.7, 0], ueb(t, 1.4, 2.1, -50, -95), {
        arm: [ueb(t, 0.8, 1.6, 20, 100), ueb(t, 0.8, 1.6, 20, 100)],
        vorn: [50, 50],
        mund: t > 1.2 && t < 2.6 ? 0.9 : 0,
        kopf: [6 * puls(t, 1.5, 2.3), 0],
      });
      const flug = zw(t, 1.9, 2.5);
      const rutsch = weich(zw(t, 3.2, 4.6));
      const platt = t > 2.5 ? 0.55 + 0.45 * zw(t, 4.7, 5.1) : 1;
      b.in(
        flug < 1
          ? [0.5 - 3.6 * flug, 0.5 + 2.2 * flug, 0.5 + 4 * 0.5 * flug * (1 - flug) + 0.9 * flug]
          : [-3.1, 2.72, 1.35 * (1 - rutsch)],
        () =>
          FIGUR.axel(b, {
            kostuem: true,
            arm: [flug > 0 ? 120 : 30, flug > 0 ? 120 : 30],
            mund: flug > 0 && t < 4.6 ? 0.9 : 0,
            zu: t > 2.5 && t < 4.9,
            lauf: flug > 0 && flug < 1 ? Math.sin(t * 25) : 0,
          }),
        {
          z: flug < 1 ? 60 - 60 * flug : 0,
          x: flug > 0 && flug < 1 ? -50 * puls(t, 1.9, 2.5) : 0,
          k: [1.1, platt, 1],
        },
      );
      if (t > 2.5 && t < 4.4)
        for (let i = 0; i < 5; i++) {
          const w = t * 3 + (i * 2 * Math.PI) / 5;
          b.ei([-3.1 + Math.cos(w) * 0.55, 2.3 + Math.sin(w) * 0.16, 2.95 - 1.35 * rutsch], 0.06, "#ffd21f", {
            vor: 1,
          });
        }
      return { K, dinge: b.teile, o: SAAL };
    },
  });

  neu("doch", {
    name: "Doch.",
    groesse: "Groß",
    ort: "Brunnen",
    text: "Paula spielt den Frosch selbst. Sei kein Frosch? Doch.",
    dauer: 6,
    nutz: [0.3, 5.8],
    bild(t) {
      const b = RAUM.bau();
      const K = auf(0.05, ueb(t, 1, 4.5, -2.3, -1.62), ueb(t, 1, 4.5, 0.75, 0.9), [0, 0, 0.88], 30);
      SET.wald(b, { t });
      stell(b, "paula", [0, -0.35, 0], 0, {
        blick: [0.5 * Math.sin(t * 1.3) * (1 - zw(t, 2, 2.3)), 0.1],
        zu: (t > 1.7 && t < 1.85) || (t > 5 && t < 5.15),
        mund: t > 3.4 && t < 3.95 ? 0.9 * puls(t, 3.4, 3.95) : 0,
        kopf: [-5 * puls(t, 3.3, 4), 0],
      });
      return { K, dinge: b.teile, o: WIESE };
    },
  });

  function male(ctx, b, h, name, t) {
    const k = KLIPPS[name];
    const { K, dinge, o } = k.bild(Math.max(0, Math.min(k.dauer, t)));
    RAUM.male(ctx, b, h, K, dinge, o);
  }
  /* ---------- Randlochung ----------
     Die Videodateien fürs Handy haben oben einen Filmstreifen mit 32 Löchern. Weiße und schwarze Löcher sind ein Code: welcher
     Klipp, welche Zeit. So erkennt der Film-Check (check.js) nach dem Schneiden, was wo gelandet ist. Der Code steht zweimal da,
     falls jemand einen Titel darüberlegt. */
  const LOECHER = 32;
  const STREIFEN = 0.038; // Höhe im Verhältnis zum Bild
  const NUMMERN = ["brunnen", "kugel", "weint", "quak", "deal", "flucht", "tuer", "teller", "wurf", "doch"];
  const TAKT = 0.2; // Sekunden
  const pruefziffer = x => (x ^ (x >> 3) ^ (x >> 6) ^ (x >> 9) ^ 5) & 7;
  const lochbild = (name, t) => {
    const x = ((NUMMERN.indexOf(name) + 1) << 6) | Math.min(63, Math.floor(t / TAKT + 1e-6));
    const bits = ((x << 3) | pruefziffer(x)).toString(2).padStart(13, "0");
    return "10" + bits + "01" + bits + "01";
  };
  function lochung(ctx, b, h, name, t) {
    const H = h * STREIFEN;
    const B = b / LOECHER;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, b, H);
    ctx.fillStyle = "#fff";
    [...lochbild(name, t)].forEach(
      (z, i) => z == "1" && ctx.fillRect((i + 0.16) * B, H * 0.16, B * 0.68, H * 0.68),
    );
  }
  // Liest die Lochung aus einem Bild. hell(i): Helligkeit in der Mitte von Loch i, 0 bis 255. Ergebnis: [Name, Zeit] oder null
  function lies(hell) {
    const H = Array.from({ length: LOECHER }, (_, i) => hell(i));
    const [weiss, schwarz] = [(H[0] + H[31]) / 2, (H[1] + H[30]) / 2];
    if (weiss - schwarz < 60) return null;
    const grenze = (weiss + schwarz) / 2;
    for (const ab of [2, 17]) {
      const T = H.slice(ab, ab + 13);
      // Mitten in einer Überblendung sind die Löcher grau
      if (T.some(v => Math.abs(v - grenze) < (weiss - schwarz) * 0.2)) continue;
      const z = parseInt(T.map(v => +(v > grenze)).join(""), 2);
      const x = z >> 3;
      const name = NUMMERN[(x >> 6) - 1];
      if (name && pruefziffer(x) == (z & 7)) return [name, (x & 63) * TAKT];
    }
    return null;
  }

  /* Fertige Filme: [Klipp, von, bis, Übergang davor]. Übergang: "" hart, "weich" Überblendung, "schwarz" Schwarzblende */
  const FILME = {
    // So kann der Film am Ende von Stunde 5 aussehen
    fertig: [
      ["brunnen", 1.7, 7.4],
      ["kugel", 0.3, 3.6],
      ["weint", 1.4, 4.4],
      ["quak", 1.7, 5.7],
      ["deal", 0.3, 3.85],
      ["deal", 6.6, 9.6],
      ["flucht", 0.4, 5.2],
      ["tuer", 0.3, 5.8, "schwarz"],
      ["teller", 0.3, 4.9],
      ["wurf", 1.1, 5.4],
    ],
    premiere: [
      ["brunnen", 1.9, 7.2, "schwarz"],
      ["kugel", 0.3, 3.2],
      ["weint", 1.5, 4.2],
      ["quak", 1.8, 5.6],
      ["deal", 0.4, 3.8],
      ["deal", 6.7, 9.5],
      ["flucht", 0.5, 4.8],
      ["tuer", 0.3, 5.7, "schwarz"],
      ["teller", 0.4, 4.6],
      ["wurf", 1.1, 5.2],
      ["doch", 0.6, 5.6, "weich"],
    ],
  };
  return {
    male,
    zw,
    weich,
    ueb,
    puls,
    auf,
    KAM,
    klappe,
    WIESE,
    SAAL,
    FILME,
    lochung,
    lochbild,
    lies,
    LOECHER,
    STREIFEN,
    TAKT,
  };
})();
if (typeof module != "undefined") module.exports = { KLIPPS, KLIPP };

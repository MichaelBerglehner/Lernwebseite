/* Filmstudio, Teil 1: der Maler für das Filmset. Er zeichnet einen Raum mit echter Perspektive, aber im Comicstil: Farbflächen mit
   schwarzem Rand, ohne Grafikkarte und ohne fremde Bibliothek.

   Der Trick: Alle Figuren bestehen aus Eiern, Stäben, Kisten und Flächen. Der Umriss eines Eis ist im Bild immer eine Ellipse,
   und die lässt sich ausrechnen (RAUM.ellipse). Was weiter hinten ist, wird zuerst gemalt.

   Maße: 1 Einheit ist ungefähr ein Meter. x nach rechts, y nach hinten, z nach oben. Winkel in Grad.
   Kamera: { x, y, z, dreh, neig, weite }   dreh 0 = Blick nach hinten (+y), 90 = nach rechts. neig > 0 = Blick nach oben.
                                            weite = Bildwinkel von oben nach unten, kleiner bedeutet: näher herangezoomt

   RAUM.male(ctx, b, h, kamera, dinge, o)   malt ein Bild. dinge: Liste aus RAUM.bau(), o: { himmel: [oben, unten], boden,
                                            leer: true (ohne Himmel und Boden, der Hintergrund bleibt durchsichtig) }
   RAUM.punkt(kamera, b, h, [x, y, z])      wo liegt dieser Punkt im Bild? [x, y, Entfernung] oder null, wenn hinter der Kamera
   RAUM.bau()                               Baukasten für eine Figur, siehe unten */
const RAUM = (() => {
  const G = Math.PI / 180;
  const TINTE = "#11181b";
  const plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const kreuz = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const laenge = a => Math.hypot(a[0], a[1], a[2]);

  /* ---------- Matrizen: drei Achsen und ein Ort ---------- */
  const EINS = { a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, 1], o: [0, 0, 0] };
  const auf = (M, p) => [
    M.a[0] * p[0] + M.b[0] * p[1] + M.c[0] * p[2] + M.o[0],
    M.a[1] * p[0] + M.b[1] * p[1] + M.c[1] * p[2] + M.o[1],
    M.a[2] * p[0] + M.b[2] * p[1] + M.c[2] * p[2] + M.o[2],
  ];
  const richtung = (M, p) => [
    M.a[0] * p[0] + M.b[0] * p[1] + M.c[0] * p[2],
    M.a[1] * p[0] + M.b[1] * p[1] + M.c[1] * p[2],
    M.a[2] * p[0] + M.b[2] * p[1] + M.c[2] * p[2],
  ];
  const mische = (M, N) => ({
    a: richtung(M, N.a),
    b: richtung(M, N.b),
    c: richtung(M, N.c),
    o: auf(M, N.o),
  });
  const drehung = (achse, w) => {
    const [s, c] = [Math.sin(w * G), Math.cos(w * G)];
    return {
      x: { a: [1, 0, 0], b: [0, c, s], c: [0, -s, c], o: [0, 0, 0] },
      y: { a: [c, 0, -s], b: [0, 1, 0], c: [s, 0, c], o: [0, 0, 0] },
      z: { a: [c, s, 0], b: [-s, c, 0], c: [0, 0, 1], o: [0, 0, 0] },
    }[achse];
  };

  /* ---------- Farben ---------- */
  const merk = new Map();
  const zahlen = f => [1, 3, 5].map(i => parseInt(f.slice(i, i + 2), 16));
  const schatten = (f, k = 0.8) => {
    const s = f + k;
    if (!merk.has(s))
      merk.set(
        s,
        "#" +
          zahlen(f)
            .map((x, i) =>
              Math.round(Math.min(255, k < 1 ? x * k + [4, 6, 16][i] * (1 - k) * 2 : x + (255 - x) * (k - 1)))
                .toString(16)
                .padStart(2, "0"),
            )
            .join(""),
      );
    return merk.get(s);
  };

  /* ---------- Der Baukasten ----------
     b.ei([x, y, z], [rx, ry, rz], farbe, o)          Ei: Mitte und drei Halbmesser
     b.stab([x, y, z], r1, [x, y, z], r2, farbe, o)   Stab mit runden Enden, zum Beispiel Arm, Hals, Schnabel
     b.schlauch([[x, y, z], …], [r1, r2, …], farbe, o)   mehrere Stäbe hintereinander ohne Naht, zum Beispiel ein Schwanenhals
     b.kiste([x, y, z], [b, t, h], farbe, o)          Kiste um ihre Mitte
     b.flaeche([[x, y, z], …], farbe, o)              ebene Fläche, o.eine: nur von vorn zu sehen
     b.strich([[x, y, z], …], dicke, farbe, o)        Linie, o.sicht: nur zu sehen, wenn diese Richtung zur Kamera zeigt
     b.in(ort, f, { x, y, z (Drehung), k (Maßstab) })   f(b) baut in einem gedrehten und verschobenen Raum
     o: { rand (false: keiner), vor (so viel näher an der Kamera), glatt (ohne Schatten) }
     Alles in einem b.gruppe(f) bleibt beisammen: Erst werden die Gruppen nach Entfernung geordnet, dann ihre Teile. */
  function bau() {
    const T = [];
    let M = EINS;
    let gruppe = null;
    const dazu = t => {
      if (gruppe) gruppe.teile.push(t);
      else T.push({ mitte: t.mitte, teile: [t], vor: t.vor || 0 });
    };
    const b = {
      teile: T,
      ei(p, r, f, o = {}) {
        if (typeof r == "number") r = [r, r, r];
        dazu({
          art: "ei",
          mitte: auf(M, p),
          A: [richtung(M, [r[0], 0, 0]), richtung(M, [0, r[1], 0]), richtung(M, [0, 0, r[2]])],
          f,
          ...o,
        });
        return b;
      },
      stab(p, r1, q, r2, f, o = {}) {
        const k = laenge(M.a);
        const [P, Q] = [auf(M, p), auf(M, q)];
        dazu({ art: "stab", mitte: plus(P, plus(Q, P, -1), 0.5), P, Q, r1: r1 * k, r2: r2 * k, f, ...o });
        return b;
      },
      schlauch(P, R, f, o = {}) {
        const k = laenge(M.a);
        const Q = P.map(p => auf(M, p));
        const mitte = Q.reduce((s, e) => plus(s, e, 1 / Q.length), [0, 0, 0]);
        dazu({ art: "schlauch", mitte, P: Q, R: R.map(r => r * k), f, ...o });
        return b;
      },
      kiste(p, g, f, o = {}) {
        const [x, y, z] = g.map(n => n / 2);
        const E = [
          [-x, -y, -z],
          [x, -y, -z],
          [x, y, -z],
          [-x, y, -z],
          [-x, -y, z],
          [x, -y, z],
          [x, y, z],
          [-x, y, z],
        ].map(e => auf(M, plus(p, e)));
        dazu({ art: "kiste", mitte: auf(M, p), E, f, ...o });
        return b;
      },
      flaeche(E, f, o = {}) {
        const P = E.map(e => auf(M, e));
        const mitte = P.reduce((s, e) => plus(s, e, 1 / P.length), [0, 0, 0]);
        dazu({ art: "flaeche", mitte, P, f, ...o });
        return b;
      },
      strich(E, d, f = TINTE, o = {}) {
        const P = E.map(e => auf(M, e));
        const mitte = P.reduce((s, e) => plus(s, e, 1 / P.length), [0, 0, 0]);
        dazu({
          art: "strich",
          mitte,
          P,
          d: d * laenge(M.a),
          f,
          ...o,
          sicht: o.sicht && richtung(M, o.sicht),
        });
        return b;
      },
      kreis(p, r, f, o = {}) {
        const n = o.n || 32;
        return b.flaeche(
          Array.from({ length: n }, (_, i) => [
            p[0] + (r[0] ?? r) * Math.cos((2 * Math.PI * i) / n),
            p[1] + (r[1] ?? r) * Math.sin((2 * Math.PI * i) / n),
            p[2],
          ]),
          f,
          o,
        );
      },
      in(ort, f, { x = 0, y = 0, z = 0, k = 1 } = {}) {
        const alt = M;
        M = mische(M, { ...EINS, o: ort });
        if (z) M = mische(M, drehung("z", z));
        if (x) M = mische(M, drehung("x", x));
        if (y) M = mische(M, drehung("y", y));
        if (k != 1) {
          const s = typeof k == "number" ? [k, k, k] : k;
          M = mische(M, { a: [s[0], 0, 0], b: [0, s[1], 0], c: [0, 0, s[2]], o: [0, 0, 0] });
        }
        f(b);
        M = alt;
        return b;
      },
      gruppe(f, mitte, vor = 0) {
        if (gruppe) {
          f(b);
          return b;
        }
        gruppe = { teile: [], vor };
        f(b);
        const g = gruppe;
        gruppe = null;
        if (g.teile.length) {
          g.mitte = mitte
            ? auf(M, mitte)
            : g.teile.reduce((s, t) => plus(s, t.mitte, 1 / g.teile.length), [0, 0, 0]);
          T.push(g);
        }
        return b;
      },
    };
    return b;
  }

  /* ---------- Kamera ---------- */
  function achsen(K) {
    const [d, n] = [K.dreh * G, K.neig * G];
    const v = [Math.sin(d) * Math.cos(n), Math.cos(d) * Math.cos(n), Math.sin(n)];
    const r = [Math.cos(d), -Math.sin(d), 0];
    const R = { r, u: kreuz(r, v), v, o: [K.x, K.y, K.z] };
    if (K.roll) {
      const [s, c] = [Math.sin(K.roll * G), Math.cos(K.roll * G)];
      [R.r, R.u] = [
        plus(
          R.r.map(x => x * c),
          R.u,
          s,
        ),
        plus(
          R.u.map(x => x * c),
          R.r,
          -s,
        ),
      ];
    }
    return R;
  }
  const NAH = 0.06;
  const sicht = (R, p) => {
    const q = plus(p, R.o, -1);
    return [mal(q, R.r), mal(q, R.u), mal(q, R.v)];
  };
  const brenn = (K, h) => h / 2 / Math.tan((K.weite * G) / 2);
  function punkt(K, b, h, p) {
    const q = sicht(achsen(K), p);
    const F = brenn(K, h);
    return q[2] < NAH ? null : [b / 2 + (F * q[0]) / q[2], h / 2 - (F * q[1]) / q[2], q[2]];
  }

  /* Umriss eines Eis im Bild: { x, y, a, b, w } oder null. m: Mitte, A: die drei Halbachsen, beides aus Sicht der Kamera.
     S = A·Aᵀ − m·mᵀ ist die Ellipse, geschrieben als Matrix für ihre Tangenten. */
  function ellipse(m, A) {
    const S = (i, j) => A[0][i] * A[0][j] + A[1][i] * A[1][j] + A[2][i] * A[2][j] - m[i] * m[j];
    const n = -S(2, 2);
    if (m[2] < NAH || n <= 1e-6) return null; // ragt bis zur Kamera
    const [x, y] = [-S(0, 2) / n, -S(1, 2) / n];
    const [p, q, r] = [S(0, 0) / n + x * x, S(0, 1) / n + x * y, S(1, 1) / n + y * y];
    const wurzel = Math.sqrt(Math.max(0, ((p - r) / 2) ** 2 + q * q));
    const [l1, l2] = [(p + r) / 2 + wurzel, (p + r) / 2 - wurzel];
    if (l2 <= 0) return null;
    return { x, y, a: Math.sqrt(l1), b: Math.sqrt(l2), w: Math.atan2(l1 - p, q || 1e-12) };
  }

  const huelle = P => {
    P.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const halb = L => {
      const H = [];
      for (const p of L) {
        while (H.length > 1) {
          const [a, b] = [H[H.length - 2], H[H.length - 1]];
          if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
          H.pop();
        }
        H.push(p);
      }
      H.pop();
      return H;
    };
    return [...halb(P), ...halb([...P].reverse())];
  };

  // Flächen, die hinter die Kamera reichen, vorn abschneiden
  const schneide = P => {
    const Q = [];
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length];
      if (p[2] >= NAH) Q.push(p);
      if (p[2] >= NAH != q[2] >= NAH) Q.push(plus(p, plus(q, p, -1), (NAH - p[2]) / (q[2] - p[2])));
    });
    return Q;
  };

  const LICHT = [-0.45, 0.62]; // von links oben, im Bild
  const SEITEN = [
    [0, 1, 5, 4],
    [1, 2, 6, 5],
    [2, 3, 7, 6],
    [3, 0, 4, 7],
    [4, 5, 6, 7],
    [3, 2, 1, 0],
  ];

  function male(ctx, b, h, K, dinge, o = {}) {
    const R = achsen(K);
    const F = brenn(K, h);
    const dick = o.dick ?? h / 230;
    const X = x => b / 2 + F * x;
    const Y = y => h / 2 - F * y;
    ctx.save();
    ctx.lineJoin = ctx.lineCap = "round";
    // Himmel: Der Horizont liegt dort, wo die Kamera geradeaus schauen würde
    const horizont = h / 2 + F * Math.tan(K.neig * G);
    const [oben, unten] = o.himmel || ["#8fd3f5", "#e6f7ff"];
    const v = ctx.createLinearGradient(0, horizont - h * 1.1, 0, horizont);
    v.addColorStop(0, oben);
    v.addColorStop(1, unten);
    ctx.fillStyle = v;
    if (!o.leer) ctx.fillRect(0, 0, b, h);
    if (o.boden && !o.leer) {
      ctx.fillStyle = o.boden;
      if (horizont < h) ctx.fillRect(0, Math.max(0, horizont), b, h);
      if (K.neig < -80) ctx.fillRect(0, 0, b, h);
    }

    const umriss = t => {
      const m = sicht(R, t.mitte);
      const E = ellipse(
        m,
        t.A.map(a => [mal(a, R.r), mal(a, R.u), mal(a, R.v)]),
      );
      return E && { ...E, tief: m[2] };
    };
    const fuelle = (pfad, t, gr) => {
      // gr: Größe im Bild, danach richtet sich die Schattenkante
      pfad(0, 0);
      if (t.rand !== false) {
        ctx.lineWidth = 2 * Math.min(dick * (t.dick || 1), Math.max(0.6, gr * 0.35));
        ctx.strokeStyle = t.rand || TINTE;
        ctx.stroke();
      }
      const [f1, f2] = [t.f, t.glatt ? t.f : schatten(t.f, 0.8)];
      ctx.fillStyle = f2;
      ctx.fill();
      if (f1 != f2 && gr > 5) {
        ctx.save();
        ctx.clip();
        pfad(LICHT[0] * gr * 0.3, -LICHT[1] * gr * 0.3);
        ctx.fillStyle = f1;
        ctx.fill();
        ctx.restore();
      } else if (f1 != f2) {
        ctx.fillStyle = f1;
        ctx.fill();
      }
    };
    const MALT = {
      ei(t) {
        const E = umriss(t);
        if (!E) return;
        const [x, y] = [X(E.x), Y(E.y)];
        const [a, c] = [E.a * F, E.b * F];
        if (x + a < 0 || x - a > b || y + a < 0 || y - a > h) return;
        fuelle(
          (dx, dy) => {
            ctx.beginPath();
            ctx.ellipse(x + dx, y + dy, a, c, -E.w, 0, 7);
          },
          t,
          c,
        );
      },
      stab(t) {
        MALT.schlauch({ ...t, P: [t.P, t.Q], R: [t.r1, t.r2] });
      },
      // Jedes Stück ist die Hülle um zwei Kugeln. Erst der Rand um alle, dann die Farbe darüber: So bleibt keine Naht
      schlauch(t) {
        const K = [];
        let gr = 0;
        for (let j = 0; j < t.P.length; j++) {
          const r = t.R[j];
          const E = ellipse(sicht(R, t.P[j]), [
            [r, 0, 0],
            [0, r, 0],
            [0, 0, r],
          ]);
          if (!E) return;
          gr = Math.max(gr, E.b * F);
          K.push(
            Array.from({ length: 20 }, (_, i) => {
              const w = (i * Math.PI) / 10;
              const [c, s] = [Math.cos(w) * E.a, Math.sin(w) * E.b];
              return [
                X(E.x + c * Math.cos(E.w) - s * Math.sin(E.w)),
                Y(E.y + c * Math.sin(E.w) + s * Math.cos(E.w)),
              ];
            }),
          );
        }
        const H = K.slice(1).map((k, i) => huelle([...K[i], ...k]));
        fuelle(
          (dx, dy) => {
            ctx.beginPath();
            for (const h of H) {
              h.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](p[0] + dx, p[1] + dy));
              ctx.closePath();
            }
          },
          t,
          gr,
        );
      },
      kiste(t) {
        const E = t.E.map(e => sicht(R, e));
        SEITEN.forEach((S, i) => {
          const P = S.map(j => E[j]);
          const n = kreuz(plus(P[1], P[0], -1), plus(P[2], P[0], -1));
          if (mal(n, P[0]) >= 0) return; // Rückseite
          const k = i == 4 ? 1.18 : i == 5 ? 0.66 : [1, 0.84, 0.92, 0.84][i];
          polygon(P, t.glatt ? t.f : k == 1 ? t.f : schatten(t.f, k), t);
        });
      },
      flaeche(t) {
        const P = t.P.map(e => sicht(R, e));
        if (t.eine) {
          const n = kreuz(plus(P[1], P[0], -1), plus(P[2], P[0], -1));
          if (mal(n, P[0]) >= 0) return;
        }
        polygon(P, t.f, t);
      },
      strich(t) {
        if (t.sicht && mal(t.sicht, plus(R.o, t.mitte, -1)) <= 0) return;
        const P = t.P.map(e => sicht(R, e)).filter(p => p[2] > NAH);
        if (P.length < 2) return;
        ctx.beginPath();
        P.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](X(p[0] / p[2]), Y(p[1] / p[2])));
        ctx.lineWidth = Math.max(0.8, (t.d * F) / sicht(R, t.mitte)[2]);
        ctx.strokeStyle = t.f;
        ctx.stroke();
      },
    };
    function polygon(P, f, t) {
      const Q = schneide(P);
      if (Q.length < 3) return;
      ctx.beginPath();
      Q.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](X(p[0] / p[2]), Y(p[1] / p[2])));
      ctx.closePath();
      if (f != "none") {
        ctx.fillStyle = f;
        ctx.fill();
      }
      if (t.rand !== false) {
        ctx.lineWidth = dick * (t.dick || 1);
        ctx.strokeStyle = t.rand || TINTE;
        ctx.stroke();
      }
    }
    // Von hinten nach vorn
    const fern = t => laenge(plus(t.mitte, R.o, -1)) - (t.vor || 0);
    dinge
      .map(g => [fern(g), g])
      .sort((a, c) => c[0] - a[0])
      .forEach(([, g]) => {
        if (g.teile.length == 1) return MALT[g.teile[0].art](g.teile[0]);
        g.teile
          .map(t => [fern(t), t])
          .sort((a, c) => c[0] - a[0])
          .forEach(([, t]) => MALT[t.art](t));
      });
    ctx.restore();
  }

  return { bau, male, punkt, achsen, sicht, ellipse, brenn, schatten, TINTE, G, plus, laenge };
})();
if (typeof module != "undefined") module.exports = RAUM;

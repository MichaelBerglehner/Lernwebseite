/* Rechnen mit Pfaden für die Vektorwerkstatt: Kurven teilen, Rahmen berechnen, Formen vereinigen und
   ausschneiden, Freihandlinien glätten.
   Ein Pfad ist eine Liste von Teilpfaden {zu: geschlossen?, k: [Knoten, ...]}.
   Ein Knoten ist {x, y, a, e, t}: a = Griff davor [x, y] oder null, e = Griff danach, t = "e" (Ecke), "r"
   (rund) oder "s" (symmetrisch).
   Zwischen zwei Knoten ohne Griffe liegt eine gerade Linie, sonst eine Bézierkurve. */
const PFADE = (() => {
  const P = (p, t) => {
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]];
  };

  const dP = (p, t) => {
    const u = 1 - t;
    const a = 3 * u * u;
    const b = 6 * u * t;
    const c = 3 * t * t;
    return [
      a * (p[2] - p[0]) + b * (p[4] - p[2]) + c * (p[6] - p[4]),
      a * (p[3] - p[1]) + b * (p[5] - p[3]) + c * (p[7] - p[5]),
    ];
  };

  // Stück einer Kurve von t=v bis t=w (auch rückwärts)
  const stueck = (p, v, w) => {
    const B = (a, b, c) =>
      [0, 1].map(i => {
        const q = [p[i], p[i + 2], p[i + 4], p[i + 6]];
        [a, b, c].forEach((t, n) => {
          for (let j = 0; j < 3 - n; j++) q[j] += (q[j + 1] - q[j]) * t;
        });
        return q[0];
      });
    return [...B(v, v, v), ...B(v, v, w), ...B(v, w, w), ...B(w, w, w)];
  };

  const seg = (p, q, gerade) => {
    const g = gerade || (!p.e && !q.a);
    const X = (q.x - p.x) / 3;
    const Y = (q.y - p.y) / 3;
    return {
      g,
      p: g
        ? [p.x, p.y, p.x + X, p.y + Y, q.x - X, q.y - Y, q.x, q.y]
        : [p.x, p.y, ...(p.e || [p.x, p.y]), ...(q.a || [q.x, q.y]), q.x, q.y],
    };
  };

  // Alle Abschnitte eines Pfads. voll: offene Teilpfade werden wie beim Füllen mit einer Geraden geschlossen
  const segmente = (T, voll) =>
    T.flatMap(({ k, zu }, i) =>
      k.length < 2
        ? []
        : k
            .map((p, j) =>
              j < k.length - 1 || zu
                ? { ...seg(p, k[(j + 1) % k.length]), i, j }
                : voll
                  ? { ...seg(p, k[0], true), i, j }
                  : null,
            )
            .filter(Boolean),
    );

  // Stellen, an denen die Kurve in einer Richtung (0 = x, 1 = y) umkehrt
  function umkehr(p, i) {
    const a = -p[i] + 3 * p[i + 2] - 3 * p[i + 4] + p[i + 6];
    const b = 2 * (p[i] - 2 * p[i + 2] + p[i + 4]);
    const c = p[i + 2] - p[i];
    const R = [];
    if (Math.abs(a) * 3 < 1e-9) {
      if (Math.abs(b) > 1e-9) R.push(-c / b);
    } else {
      const D = b * b - 4 * a * c;
      if (D >= 0) {
        const w = Math.sqrt(D);
        R.push((-b + w) / (2 * a), (-b - w) / (2 * a));
      }
    }
    return R.filter(t => t > 1e-9 && t < 1 - 1e-9).sort((x, y) => x - y);
  }

  function rahmenVon(s) {
    const p = s.p;
    const k = [Math.min(p[0], p[6]), Math.min(p[1], p[7]), Math.max(p[0], p[6]), Math.max(p[1], p[7])];
    if (!s.g) {
      for (const i of [0, 1]) {
        for (const t of umkehr(p, i)) {
          const v = P(p, t)[i];
          k[i] = Math.min(k[i], v);
          k[i + 2] = Math.max(k[i + 2], v);
        }
      }
    }
    return k;
  }

  // Rahmen [links, oben, rechts, unten] eines ganzen Pfads
  function rahmen(T) {
    const R = [1e9, 1e9, -1e9, -1e9];
    const n = k => {
      R[0] = Math.min(R[0], k[0]);
      R[1] = Math.min(R[1], k[1]);
      R[2] = Math.max(R[2], k[2]);
      R[3] = Math.max(R[3], k[3]);
    };
    for (const { k } of T) {
      for (const p of k) n([p.x, p.y, p.x, p.y]);
    }
    for (const s of segmente(T)) {
      if (!s.g) n(rahmenVon(s));
    }
    return R;
  }

  // Nächster Punkt auf einer Kurve
  function nah(p, x, y, n = 20) {
    let b = 1e18;
    let t = 0;
    const d = t => {
      const q = P(p, t);
      return (q[0] - x) ** 2 + (q[1] - y) ** 2;
    };
    for (let i = 0; i <= n; i++) {
      const w = d(i / n);
      if (w < b) {
        b = w;
        t = i / n;
      }
    }
    for (let s = 1 / n, i = 0; i < 90 && s > 1e-10; i++) {
      const l = t > s ? t - s : 0;
      const r = t + s < 1 ? t + s : 1;
      const dl = d(l);
      const dr = d(r);
      if (dl < b && dl <= dr) {
        b = dl;
        t = l;
      } else if (dr < b) {
        b = dr;
        t = r;
      } else {
        s /= 2;
      }
    }
    return { t, d: Math.sqrt(b) };
  }

  // Nächster Punkt auf einem ganzen Pfad: Teilpfad i, Abschnitt j, Stelle t, Abstand d
  function naechster(T, x, y) {
    let B = null;
    for (const s of segmente(T)) {
      const k = rahmenVon(s);
      const f = Math.hypot(Math.max(k[0] - x, 0, x - k[2]), Math.max(k[1] - y, 0, y - k[3]));
      if (B && f > B.d) continue;
      const n = nah(s.p, x, y);
      if (!B || n.d < B.d) B = { ...n, i: s.i, j: s.j, p: P(s.p, n.t) };
    }
    return B;
  }

  // Umlaufzahl: Wie oft läuft der Pfad um den Punkt (x, y) herum? 0 = Punkt liegt außerhalb
  function umlauf(S, x, y) {
    let w = 0;
    for (const s of S) {
      const p = s.p;
      const k = s.k;
      if (y < k[1] || y > k[3] || x > k[2]) continue;
      const M = s.m || (s.m = s.g ? [0, 1] : [0, ...umkehr(p, 1), 1]);
      for (let i = 0; i < M.length - 1; i++) {
        const ya = P(p, M[i])[1];
        const yb = P(p, M[i + 1])[1];
        if (!((ya <= y && yb > y) || (yb <= y && ya > y))) continue;
        let a = M[i];
        let b = M[i + 1];
        if (s.g) {
          a = b = (y - ya) / (yb - ya);
        } else {
          for (let n = 0; n < 44; n++) {
            const m = (a + b) / 2;
            if (P(p, m)[1] > y == yb > ya) {
              b = m;
            } else {
              a = m;
            }
          }
        }
        if (P(p, a)[0] > x) w += yb > ya ? 1 : -1;
      }
    }
    return w;
  }

  const vorbereitet = T => segmente(T, true).map(s => ({ ...s, k: rahmenVon(s) }));
  const regel = (w, r) => (r == "nonzero" ? w != 0 : w % 2 != 0);
  const innen = (T, x, y, r) => regel(umlauf(vorbereitet(T), x, y), r);

  /* ---------- Formen verknüpfen: plus (Vereinigung), minus (Differenz), schnitt (Überschneidung), xor
     ----------
   1. Alle Schnittpunkte suchen und die Kurven dort teilen. 2. Für jedes Stück prüfen, ob links und rechts
   davon das Ergebnis verschieden ist: Dann ist es ein Stück vom neuen Rand.
   3. Die Randstücke zu geschlossenen Linien zusammensetzen. */
  const NAHE = 0.01;

  function schnitte(A, B) {
    const a = A.k;
    const b = B.k;
    if (a[0] > b[2] + NAHE || b[0] > a[2] + NAHE || a[1] > b[3] + NAHE || b[1] > a[3] + NAHE) return [];
    const R = [];
    const p = A.p;
    const q = B.p;
    const drin = (k, x, y) => x >= k[0] - NAHE && x <= k[2] + NAHE && y >= k[1] - NAHE && y <= k[3] + NAHE;
    const dazu = (t, u) => {
      const [x, y] = P(p, t);
      if (!R.some(r => Math.hypot(r[2] - x, r[3] - y) < 0.05 && Math.abs(r[0] - t) < 0.1)) {
        R.push([t, u, x, y]);
      }
    };
    // Endpunkte, die auf der anderen Kurve liegen
    for (const t of [0, 1]) {
      const x = p[6 * t];
      const y = p[6 * t + 1];
      if (drin(b, x, y)) {
        const n = nah(q, x, y);
        if (n.d < NAHE) dazu(t, n.t < 1e-4 ? 0 : n.t > 1 - 1e-4 ? 1 : n.t);
      }
    }
    for (const u of [0, 1]) {
      const x = q[6 * u];
      const y = q[6 * u + 1];
      if (drin(a, x, y)) {
        const n = nah(p, x, y);
        if (n.d < NAHE) dazu(n.t < 1e-4 ? 0 : n.t > 1 - 1e-4 ? 1 : n.t, u);
      }
    }
    // Liegen die beiden Kurven ein Stück weit genau aufeinander, reichen die Endpunkte
    if (R.length > 1) {
      R.sort((r, s) => r[0] - s[0]);
      for (let i = 0; i + 1 < R.length; i++) {
        const m = [0.35, 0.65].map(f => P(p, R[i][0] + (R[i + 1][0] - R[i][0]) * f));
        if (m.every(([x, y]) => nah(q, x, y).d < NAHE)) return R;
      }
    }
    if (A.g && B.g) {
      const X = p[6] - p[0];
      const Y = p[7] - p[1];
      const U = q[6] - q[0];
      const V = q[7] - q[1];
      const D = X * V - Y * U;
      if (Math.abs(D) > 1e-9 * Math.hypot(X, Y) * Math.hypot(U, V)) {
        const x = q[0] - p[0];
        const y = q[1] - p[1];
        const t = (x * V - y * U) / D;
        const u = (x * Y - y * X) / D;
        if (t > 0 && t < 1 && u > 0 && u < 1) dazu(t, u);
      }
      return R;
    }
    // Kurven in kurze Stücke teilen, Stücke schneiden, dann genau nachrechnen
    const n = A.g ? 1 : 28;
    const m = B.g ? 1 : 28;
    const pp = [];
    const qq = [];
    for (let i = 0; i <= n; i++) pp.push(P(p, i / n));
    for (let i = 0; i <= m; i++) qq.push(P(q, i / m));
    for (let i = 0; i < n; i++) {
      const [x0, y0] = pp[i];
      const [x1, y1] = pp[i + 1];
      if (
        Math.max(x0, x1) < b[0] - 1 ||
        Math.min(x0, x1) > b[2] + 1 ||
        Math.max(y0, y1) < b[1] - 1 ||
        Math.min(y0, y1) > b[3] + 1
      ) {
        continue;
      }
      for (let j = 0; j < m; j++) {
        const [x2, y2] = qq[j];
        const [x3, y3] = qq[j + 1];
        const X = x1 - x0;
        const Y = y1 - y0;
        const U = x3 - x2;
        const V = y3 - y2;
        const D = X * V - Y * U;
        if (Math.abs(D) < 1e-12) continue;
        let t = ((x2 - x0) * V - (y2 - y0) * U) / D;
        let u = ((x2 - x0) * Y - (y2 - y0) * X) / D;
        if (t < -0.08 || t > 1.08 || u < -0.08 || u > 1.08) continue;
        t = (i + t) / n;
        u = (j + u) / m;
        for (let z = 0; z < 14; z++) {
          const [ax, ay] = P(p, t);
          const [bx, by] = P(q, u);
          const [tx, ty] = dP(p, t);
          const [ux, uy] = dP(q, u);
          const E = tx * -uy + ty * ux;
          if (Math.abs(E) < 1e-9) break;
          const fx = bx - ax;
          const fy = by - ay;
          const dt = (fx * -uy + fy * ux) / E;
          const du = (tx * fy - ty * fx) / E;
          t += dt;
          u += du;
          if (Math.abs(dt) + Math.abs(du) < 1e-13) break;
        }
        if (!(t >= -1e-7 && t <= 1 + 1e-7 && u >= -1e-7 && u <= 1 + 1e-7)) continue;
        t = Math.min(1, Math.max(0, t));
        u = Math.min(1, Math.max(0, u));
        const [ax, ay] = P(p, t);
        const [bx, by] = P(q, u);
        if (Math.hypot(ax - bx, ay - by) < 1e-3) dazu(t, u);
      }
    }
    return R;
  }

  // Eine einzelne Kurve kann sich selbst kreuzen (Schleife): Stellen t1 und t2 mit demselben Punkt
  function schleife(s) {
    if (s.g) return [];
    const p = s.p;
    const v = f => [f(0), f(1)];
    const a = v(i => p[6 + i] - 3 * p[4 + i] + 3 * p[2 + i] - p[i]);
    const b = v(i => 3 * (p[4 + i] - 2 * p[2 + i] + p[i]));
    const c = v(i => 3 * (p[2 + i] - p[i]));
    const X = (u, w) => u[0] * w[1] - u[1] * w[0];
    const D = (u, w) => u[0] * w[0] + u[1] * w[1];
    const n = X(b, a);
    if (Math.abs(n) < 1e-6) return [];
    const S = -X(c, a) / n;
    const q = S * S + (D(b, a) * S + D(c, a)) / D(a, a);
    const W = S * S - 4 * q;
    if (!(W > 1e-8)) return [];
    const t = [(S - Math.sqrt(W)) / 2, (S + Math.sqrt(W)) / 2];
    return t[0] > 1e-6 && t[1] < 1 - 1e-6 ? t : [];
  }

  const ERGEBNIS = {
    plus: (a, b) => a || b,
    minus: (a, b) => a && !b,
    schnitt: (a, b) => a && b,
    xor: (a, b) => a != b,
  };

  function verbinde(A, B, art, rA, rB, versuch = 0) {
    const SA = vorbereitet(A);
    const SB = vorbereitet(B);
    const S = [...SA, ...SB];
    const f = ERGEBNIS[art];
    S.forEach(s => (s.ts = [0, 1, ...schleife(s)]));
    for (let i = 0; i < S.length; i++) {
      for (let j = i + 1; j < S.length; j++) {
        for (const [t, u] of schnitte(S[i], S[j])) {
          S[i].ts.push(t);
          S[j].ts.push(u);
        }
      }
    }
    // Eckpunkte sammeln: Punkte, die fast gleich liegen, sind derselbe Punkt
    const V = [];
    const H = new Map();
    const ecke = (x, y) => {
      const X = Math.round(x / 0.1);
      const Y = Math.round(y / 0.1);
      for (let i = -1; i < 2; i++) {
        for (let j = -1; j < 2; j++) {
          for (const n of H.get(X + i + "|" + (Y + j)) || []) {
            if (Math.hypot(V[n][0] - x, V[n][1] - y) < 0.03) return n;
          }
        }
      }
      V.push([x, y]);
      const s = X + "|" + Y;
      if (H.has(s)) {
        H.get(s).push(V.length - 1);
      } else {
        H.set(s, [V.length - 1]);
      }
      return V.length - 1;
    };
    const boegen = [];
    const paar = new Map();
    S.forEach((s, n) => {
      const T = [...new Set(s.ts)].sort((x, y) => x - y);
      let v = 0;
      for (let i = 1; i < T.length; i++) {
        const p = stueck(s.p, T[v], T[i]);
        if (
          Math.hypot(p[0] - p[6], p[1] - p[7]) < 0.02 &&
          Math.hypot(p[0] - p[2], p[1] - p[3]) + Math.hypot(p[4] - p[2], p[5] - p[3]) < 0.05
        ) {
          if (i == T.length - 1 && boegen.length && boegen.at(-1).n == n) boegen.at(-1).bis = 1;
          continue;
        }
        boegen.push({ n, von: T[v], bis: T[i], p });
        v = i;
      }
    });
    const rand = [];
    const liste = [];
    for (const b of boegen) {
      const s = S[b.n];
      b.p = stueck(s.p, b.von, b.bis);
      b.a = ecke(b.p[0], b.p[1]);
      b.b = ecke(b.p[6], b.p[7]);
      b.g = s.g;
      b.probe = 0.001;
      // Liegt schon ein Bogen genau an dieser Stelle? Dann reicht einer davon
      const m = P(b.p, 0.5);
      const schl = Math.min(b.a, b.b) + "|" + Math.max(b.a, b.b);
      const L = paar.get(schl) || [];
      const o = L.find(o => nah(o.p, ...m).d < NAHE * 1.5 && nah(b.p, ...P(o.p, 0.5)).d < NAHE * 1.5);
      if (o) {
        if (nah(o.p, ...m).d > 2e-4) o.probe = 0.03;
        continue;
      }
      L.push(b);
      paar.set(schl, L);
      liste.push(b);
    }
    const w = (x, y) => f(regel(umlauf(SA, x, y), rA), regel(umlauf(SB, x, y), rB));
    for (const b of liste) {
      let li = 0;
      let re = 0;
      for (const t of b.g ? [0.5] : [0.5, 0.31, 0.69]) {
        const m = P(b.p, t);
        let [dx, dy] = dP(b.p, t);
        if (Math.hypot(dx, dy) < 1e-6) {
          const q = P(b.p, t + 0.01);
          dx = q[0] - m[0];
          dy = q[1] - m[1];
        }
        const l = Math.hypot(dx, dy) || 1;
        const nx = (-dy / l) * b.probe;
        const ny = (dx / l) * b.probe;
        const x = w(m[0] + nx, m[1] + ny);
        const y = w(m[0] - nx, m[1] - ny);
        if (x != y) {
          if (x) {
            li++;
          } else {
            re++;
          }
        }
      }
      const n = b.g ? 0.5 : 1.5;
      if (li < n && re < n) continue;
      rand.push(
        li > re
          ? { n: b.n, von: b.von, bis: b.bis, a: b.a, b: b.b, g: b.g, p: b.p }
          : { n: b.n, von: b.bis, bis: b.von, a: b.b, b: b.a, g: b.g, p: stueck(b.p, 1, 0) },
      );
    }
    // Geht der Rand an einem Punkt nicht auf, liegen Linien ungünstig dicht beieinander: noch einmal mit
    // winzig verschobener Form
    const bilanz = new Map();
    rand.forEach(r => {
      bilanz.set(r.a, (bilanz.get(r.a) || 0) + 1);
      bilanz.set(r.b, (bilanz.get(r.b) || 0) - 1);
    });
    if (versuch < 4 && B.length && [...bilanz.values()].some(v => v)) {
      const v = 0.004 * (versuch + 1);
      return verbinde(
        A,
        abbilden(B, [1 + v / 900, 0, 0, 1 - v / 700, v * 0.7, -v]),
        art,
        rA,
        rB,
        versuch + 1,
      );
    }
    // Richtung eines Bogens kurz nach dem Anfang (oder kurz vor dem Ende)
    const winkel = (p, ende) => {
      const o = ende ? [p[6], p[7]] : [p[0], p[1]];
      for (const t of [0.02, 0.1, 0.3, 0.5, 1]) {
        const q = P(p, ende ? 1 - t : t);
        if (Math.hypot(q[0] - o[0], q[1] - o[1]) > 0.4 || t == 1) return Math.atan2(q[1] - o[1], q[0] - o[0]);
      }
    };
    const aus = new Map();
    rand.forEach(r => {
      r.w = winkel(r.p);
      if (aus.has(r.a)) {
        aus.get(r.a).push(r);
      } else {
        aus.set(r.a, [r]);
      }
    });
    const T = [];
    for (const r0 of rand) {
      if (r0.weg) continue;
      const L = [];
      let r = r0;
      while (r) {
        r.weg = true;
        L.push(r);
        if (r.b == r0.a) break;
        const w = winkel(r.p, true);
        let best = null;
        let bw = 9;
        for (const c of aus.get(r.b) || []) {
          if (!c.weg) {
            const d = (((w - c.w) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
            if ((d < bw && d > 1e-6) || !best) {
              bw = d;
              best = c;
            }
          }
        }
        r = best;
      }
      if (L.at(-1).b != r0.a) continue;
      // Überflüssige Knoten wieder entfernen
      const passt = (x, y) =>
        (x.n == y.n && Math.abs(x.bis - y.von) < 1e-9 && x.bis > x.von == y.bis > y.von) ||
        (x.g &&
          y.g &&
          (() => {
            const [ax, ay] = V[x.a];
            const [mx, my] = V[x.b];
            const [bx, by] = V[y.b];
            const l = Math.hypot(bx - ax, by - ay);
            return (
              l > 1e-6 &&
              Math.abs((mx - ax) * (by - ay) - (my - ay) * (bx - ax)) / l < 0.004 &&
              (mx - ax) * (bx - mx) + (my - ay) * (by - my) > 0
            );
          })());
      const zus = (x, y) => (x.n == y.n ? { ...x, bis: y.bis, b: y.b } : { ...x, b: y.b, n: -1 });
      for (let i = 0; i < L.length && L.length > 2;) {
        if (passt(L[i], L[(i + 1) % L.length]) && L[i].a != L[(i + 1) % L.length].b) {
          L[i] = zus(L[i], L[(i + 1) % L.length]);
          L.splice((i + 1) % L.length, 1);
          i = Math.max(0, i - 1);
        } else {
          i++;
        }
      }
      const k = L.map(b => ({ x: V[b.a][0], y: V[b.a][1], a: null, e: null, t: "e" }));
      let fl = 0;
      L.forEach((b, i) => {
        const j = (i + 1) % L.length;
        if (b.g) {
          fl += k[i].x * k[j].y - k[j].x * k[i].y;
          return;
        }
        const p = stueck(S[b.n].p, b.von, b.bis);
        k[i].e = [p[2], p[3]];
        k[j].a = [p[4], p[5]];
        let v = [k[i].x, k[i].y];
        for (let t = 1; t <= 8; t++) {
          const q = t < 8 ? P(p, t / 8) : [k[j].x, k[j].y];
          fl += v[0] * q[1] - q[0] * v[1];
          v = q;
        }
      });
      if (Math.abs(fl) < 0.4) continue;
      k.forEach(art_);
      T.push({ zu: true, k });
    }
    return T;
  }

  // Erkennt an den Griffen, ob ein Knoten rund oder eine Ecke ist
  function art_(q) {
    q.t = "e";
    for (const g of ["a", "e"]) {
      if (q[g] && Math.hypot(q[g][0] - q.x, q[g][1] - q.y) < 0.01) q[g] = null;
    }
    if (q.a && q.e) {
      const ax = q.x - q.a[0];
      const ay = q.y - q.a[1];
      const ex = q.e[0] - q.x;
      const ey = q.e[1] - q.y;
      const l = Math.hypot(ax, ay);
      const m = Math.hypot(ex, ey);
      if (Math.abs(ax * ey - ay * ex) < 0.012 * l * m && ax * ex + ay * ey > 0) {
        q.t = Math.abs(l - m) < 0.01 * (l + m) ? "s" : "r";
      }
    }
    return q;
  }

  const saubern = (T, r = "nonzero") => verbinde(T, [], "plus", r);

  /* ---------- Pfade verändern ---------- */
  const kopie = T =>
    T.map(s => ({ zu: s.zu, k: s.k.map(p => ({ ...p, a: p.a && [...p.a], e: p.e && [...p.e] })) }));
  // Abbildung [a,b,c,d,e,f] wie in SVG auf alle Knoten anwenden
  const mal = (M, x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];

  const abbilden = (T, M) =>
    T.map(s => ({
      zu: s.zu,
      k: s.k.map(p => {
        const [x, y] = mal(M, p.x, p.y);
        return { ...p, x, y, a: p.a && mal(M, ...p.a), e: p.e && mal(M, ...p.e) };
      }),
    }));

  const verkette = (A, B) => [
    A[0] * B[0] + A[2] * B[1],
    A[1] * B[0] + A[3] * B[1],
    A[0] * B[2] + A[2] * B[3],
    A[1] * B[2] + A[3] * B[3],
    A[0] * B[4] + A[2] * B[5] + A[4],
    A[1] * B[4] + A[3] * B[5] + A[5],
  ];

  // Knoten auf dem Abschnitt j einfügen, ohne die Form zu ändern
  function einfuegen(s, j, t) {
    const k = s.k;
    const p = k[j];
    const q = k[(j + 1) % k.length];
    const { g, p: c } = seg(p, q);
    const n = { x: 0, y: 0, a: null, e: null, t: "e" };
    [n.x, n.y] = P(c, t);
    if (!g) {
      const l = stueck(c, 0, t);
      const r = stueck(c, t, 1);
      p.e = [l[2], l[3]];
      n.a = [l[4], l[5]];
      n.e = [r[2], r[3]];
      q.a = [r[4], r[5]];
      n.t = "r";
      if (p.t == "s") p.t = "r";
      if (q.t == "s") q.t = "r";
    }
    k.splice(j + 1, 0, n);
    return n;
  }

  // Text für das Attribut d in SVG
  function d(T, n = 2) {
    const f = v => +v.toFixed(n);
    let s = "";
    for (const { k, zu } of T) {
      if (!k.length) continue;
      s += `M${f(k[0].x)} ${f(k[0].y)}`;
      const L = zu ? k.length : k.length - 1;
      for (let i = 0; i < L; i++) {
        const p = k[i];
        const q = k[(i + 1) % k.length];
        if (p.e || q.a) {
          const a = p.e || [p.x, p.y];
          const b = q.a || [q.x, q.y];
          s += `C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(q.x)} ${f(q.y)}`;
        } else if (!zu || i < L - 1) {
          s += `L${f(q.x)} ${f(q.y)}`;
        }
      }
      if (zu) s += "Z";
    }
    return s;
  }

  // Liest das Attribut d aus einer SVG-Datei
  function lies(text) {
    const T = [];
    const Z = text.match(/[a-df-z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [];
    let i = 0;
    let c = "";
    let x = 0;
    let y = 0;
    let s = null;
    let sx = 0;
    let sy = 0;
    let lx, ly;
    let vor = "";
    const zahl = () => +Z[i++];
    const flag = () => {
      const w = Z[i];
      if (/^[01]/.test(w) && w.length > 1 && !/^[01]\.?$/.test(w) && !/^[01]\./.test(w)) {
        Z[i] = w.slice(1);
        return +w[0];
      }
      i++;
      return +w;
    };
    const neu = (X, Y) => ({ x: X, y: Y, a: null, e: null, t: "e" });
    const linie = (X, Y) => {
      s.k.push(neu(X, Y));
      x = X;
      y = Y;
    };
    const kurve = (a, b, e, f, X, Y) => {
      s.k.at(-1).e = [a, b];
      const n = neu(X, Y);
      n.a = [e, f];
      s.k.push(n);
      x = X;
      y = Y;
      lx = e;
      ly = f;
    };
    while (i < Z.length) {
      if (/[a-z]/i.test(Z[i])) {
        c = Z[i++];
      } else if (!c) {
        break;
      } else if (c == "M") {
        c = "L";
      } else if (c == "m") {
        c = "l";
      }
      const r = c == c.toLowerCase();
      const C = c.toUpperCase();
      const dx = r ? x : 0;
      const dy = r ? y : 0;
      if (C != "M" && C != "Z" && !s) T.push((s = { zu: false, k: [neu(x, y)] }));
      if (C == "M") {
        x = zahl() + dx;
        y = zahl() + dy;
        sx = x;
        sy = y;
        T.push((s = { zu: false, k: [neu(x, y)] }));
      } else if (C == "Z") {
        if (s) {
          s.zu = true;
          const a = s.k[0];
          const b = s.k.at(-1);
          if (s.k.length > 1 && Math.hypot(a.x - b.x, a.y - b.y) < 1e-3) {
            a.a = b.a;
            s.k.pop();
          }
        }
        x = sx;
        y = sy;
        s = null;
      } else if (C == "L") {
        linie(zahl() + dx, zahl() + dy);
      } else if (C == "H") {
        linie(zahl() + dx, y);
      } else if (C == "V") {
        linie(x, zahl() + dy);
      } else if (C == "C") {
        kurve(zahl() + dx, zahl() + dy, zahl() + dx, zahl() + dy, zahl() + dx, zahl() + dy);
      } else if (C == "S") {
        const w = "CS".includes(vor);
        kurve(w ? 2 * x - lx : x, w ? 2 * y - ly : y, zahl() + dx, zahl() + dy, zahl() + dx, zahl() + dy);
      } else if (C == "Q" || C == "T") {
        let a, b;
        if (C == "Q") {
          a = zahl() + dx;
          b = zahl() + dy;
        } else {
          const w = "QT".includes(vor);
          a = w ? 2 * x - lx : x;
          b = w ? 2 * y - ly : y;
        }
        const X = zahl() + dx;
        const Y = zahl() + dy;
        kurve(
          x + (2 / 3) * (a - x),
          y + (2 / 3) * (b - y),
          X + (2 / 3) * (a - X),
          Y + (2 / 3) * (b - Y),
          X,
          Y,
        );
        lx = a;
        ly = b;
      } else if (C == "A") {
        const rx = Math.abs(zahl());
        const ry = Math.abs(zahl());
        const w = (zahl() * Math.PI) / 180;
        const gr = flag();
        const ri = flag();
        const X = zahl() + dx;
        const Y = zahl() + dy;
        bogen(rx, ry, w, gr, ri, X, Y);
      } else {
        i++;
      }
      vor = C;
    }
    function bogen(rx, ry, w, gr, ri, X, Y) {
      if (!rx || !ry || (x == X && y == Y)) return linie(X, Y);
      const co = Math.cos(w);
      const si = Math.sin(w);
      const mx = (x - X) / 2;
      const my = (y - Y) / 2;
      const a = co * mx + si * my;
      const b = -si * mx + co * my;
      const l = (a * a) / (rx * rx) + (b * b) / (ry * ry);
      if (l > 1) {
        rx *= Math.sqrt(l);
        ry *= Math.sqrt(l);
      }
      const q =
        Math.sqrt(
          Math.max(
            0,
            (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a),
          ),
        ) * (gr == ri ? -1 : 1);
      const cx = (q * rx * b) / ry;
      const cy = (-q * ry * a) / rx;
      const ox = co * cx - si * cy + (x + X) / 2;
      const oy = si * cx + co * cy + (y + Y) / 2;
      let v = Math.atan2((b - cy) / ry, (a - cx) / rx);
      let e = Math.atan2((-b - cy) / ry, (-a - cx) / rx) - v;
      if (ri && e < 0) e += 2 * Math.PI;
      if (!ri && e > 0) e -= 2 * Math.PI;
      const n = Math.ceil(Math.abs(e) / (Math.PI / 2) - 1e-6);
      const st = e / n;
      const h = (4 / 3) * Math.tan(st / 4);
      const pt = (u, m) => [ox + co * rx * u - si * ry * m, oy + si * rx * u + co * ry * m];
      for (let i = 0; i < n; i++) {
        const u = v + st;
        const A = pt(Math.cos(v) - h * Math.sin(v), Math.sin(v) + h * Math.cos(v));
        const B = pt(Math.cos(u) + h * Math.sin(u), Math.sin(u) - h * Math.cos(u));
        const E = i == n - 1 ? [X, Y] : pt(Math.cos(u), Math.sin(u));
        kurve(...A, ...B, ...E);
        v = u;
      }
    }
    T.forEach(s => s.k.forEach(art_));
    return T.filter(s => s.k.length > 1);
  }

  /* ---------- Freihandlinie: aus vielen Punkten wenige Knoten machen (Verfahren von Philip J. Schneider)
     ---------- */
  function glaette(L, fehler = 4) {
    const p = [L[0]];
    for (const q of L) {
      if (Math.hypot(q[0] - p.at(-1)[0], q[1] - p.at(-1)[1]) > 1) p.push(q);
    }
    if (p.length < 2) return [];
    // Spitze Ecken suchen: Dort wird die Linie geteilt
    const E = [0];
    for (let i = 3; i < p.length - 3; i++) {
      const w = n => {
        const a = p[i - n];
        const b = p[i + n];
        if (!a || !b) return 0;
        const u = Math.atan2(p[i][1] - a[1], p[i][0] - a[0]);
        const v = Math.atan2(b[1] - p[i][1], b[0] - p[i][0]);
        return Math.abs(Math.atan2(Math.sin(v - u), Math.cos(v - u)));
      };
      if (w(3) > 1.1 && w(2) > 0.7 && i - E.at(-1) > 4) E.push(i);
    }
    E.push(p.length - 1);
    const S = [];
    for (let i = 0; i + 1 < E.length; i++) anpassen(p.slice(E[i], E[i + 1] + 1), null, null, S);
    const k = [{ x: p[0][0], y: p[0][1], a: null, e: null, t: "e" }];
    for (const c of S) {
      k.at(-1).e = [c[2], c[3]];
      k.push({ x: c[6], y: c[7], a: [c[4], c[5]], e: null, t: "e" });
    }
    k.forEach(art_);
    return k;
    function anpassen(q, v, h, S, tiefe = 0) {
      const n = q.length;
      const norm = (x, y) => {
        const l = Math.hypot(x, y) || 1;
        return [x / l, y / l];
      };
      const m = Math.min(4, n - 1);
      v = v || norm(q[m][0] - q[0][0], q[m][1] - q[0][1]);
      h = h || norm(q[n - 1 - m][0] - q[n - 1][0], q[n - 1 - m][1] - q[n - 1][1]);
      const A = q[0];
      const B = q[n - 1];
      const D = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const gerade = l => [
        A[0],
        A[1],
        A[0] + v[0] * l,
        A[1] + v[1] * l,
        B[0] + h[0] * l,
        B[1] + h[1] * l,
        B[0],
        B[1],
      ];
      if (n < 3) {
        S.push(gerade(D / 3));
        return;
      }
      let u = [0];
      for (let i = 1; i < n; i++) u.push(u[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
      u = u.map(x => x / u[n - 1]);
      let c, mx, mi;
      for (let r = 0; r < 6; r++) {
        let a = 0;
        let b = 0;
        let e = 0;
        let f = 0;
        let g = 0;
        for (let i = 0; i < n; i++) {
          const t = u[i];
          const w = 1 - t;
          const b0 = w * w * w;
          const b1 = 3 * w * w * t;
          const b2 = 3 * w * t * t;
          const b3 = t * t * t;
          const X = q[i][0] - A[0] * (b0 + b1) - B[0] * (b2 + b3);
          const Y = q[i][1] - A[1] * (b0 + b1) - B[1] * (b2 + b3);
          a += b1 * b1;
          b += b1 * b2 * (v[0] * h[0] + v[1] * h[1]);
          e += b2 * b2;
          f += b1 * (v[0] * X + v[1] * Y);
          g += b2 * (h[0] * X + h[1] * Y);
        }
        const det = a * e - b * b;
        let l1 = det ? (f * e - g * b) / det : 0;
        let l2 = det ? (a * g - b * f) / det : 0;
        if (l1 < D * 1e-3 || l2 < D * 1e-3 || !isFinite(l1 + l2)) l1 = l2 = D / 3;
        c = [A[0], A[1], A[0] + v[0] * l1, A[1] + v[1] * l1, B[0] + h[0] * l2, B[1] + h[1] * l2, B[0], B[1]];
        mx = 0;
        mi = n >> 1;
        for (let i = 1; i < n - 1; i++) {
          const w = P(c, u[i]);
          const d = (w[0] - q[i][0]) ** 2 + (w[1] - q[i][1]) ** 2;
          if (d > mx) {
            mx = d;
            mi = i;
          }
        }
        if (mx < fehler * fehler) {
          S.push(c);
          return;
        }
        u = u.map((t, i) => {
          const w = P(c, t);
          const e = dP(c, t);
          const x = w[0] - q[i][0];
          const y = w[1] - q[i][1];
          const s = (x * e[0] + y * e[1]) / (e[0] * e[0] + e[1] * e[1] || 1);
          return Math.min(1, Math.max(0, t - s));
        });
      }
      if (tiefe > 12) {
        S.push(c);
        return;
      }
      mi = Math.min(n - 2, Math.max(1, mi));
      const a = q[Math.max(0, mi - 3)];
      const b = q[Math.min(n - 1, mi + 3)];
      const w = norm(a[0] - b[0], a[1] - b[1]);
      anpassen(q.slice(0, mi + 1), v, w, S, tiefe + 1);
      anpassen(q.slice(mi), [-w[0], -w[1]], h, S, tiefe + 1);
    }
  }

  return {
    P,
    dP,
    stueck,
    seg,
    segmente,
    rahmen,
    nah,
    naechster,
    innen,
    verbinde,
    saubern,
    kopie,
    abbilden,
    mal,
    verkette,
    einfuegen,
    d,
    lies,
    glaette,
    art: art_,
  };
})();

if (typeof module != "undefined") module.exports = PFADE;

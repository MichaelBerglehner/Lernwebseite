/* Rechnet mit eckigen Körpern (Modul 2.4.1): Körper bauen, Teile wegnehmen, von jeder Seite ansehen.
   Gezeichnet wird in blatt.js.

   Maße in mm. x ist die Breite (nach rechts), y die Tiefe (nach hinten), z die Höhe (nach oben).
   Die Vorderansicht zeigt also die Seite y = 0, die Seitenansicht von links die Seite x = 0.

   Ein Körper ist ein Objekt { da: [Teile], weg: [Teile] }: Alle Teile bei da werden zusammengesetzt, alle bei weg
   abgezogen. Ein Teil ist eine Liste, vorne steht ein Buchstabe:
     ["q", x0, x1, y0, y1, z0, z1]           Quader von … bis
     ["v", [[x, z], …], y0, y1]              Form, die man von vorne sieht, reicht von y0 bis y1 in die Tiefe
     ["l", [[y, z], …], x0, x1]              Form, die man von links sieht, reicht von x0 bis x1
     ["o", [[x, y], …], z0, z1]              Form, die man von oben sieht, reicht von z0 bis z1
     ["s", [[x, y], …], z0, [x, y, z]]       Pyramide: Grundfläche, Höhe der Grundfläche, Spitze
     ["k", [[x, y], …], z0, [[x, y], …], z1] Pyramidenstumpf: untere und obere Fläche
   Beispiel, Quader 60 × 40 × 30 (Breite, Höhe, Tiefe) mit einer Nut in der Mitte:
     { da: [["q", 0, 60, 0, 30, 0, 40]], weg: [["q", 20, 40, 0, 30, 25, 40]] }

   KOERPER.baue(o)          → fertiger Körper mit Flächen und Kanten
   KOERPER.linien(k, blick) → alle Kanten als Striche [x1, y1, x2, y2, sichtbar] auf dem Papier, y nach oben
   KOERPER.flaechen(k, blick) → Flächen von hinten nach vorne, zum Ausmalen
   KOERPER.zaehle(k)        → { ecken, kanten, flaechen }
   KOERPER.BLICK            → va, sa, ds, iso, dim, kab … Mit KOERPER.dreh(links, oben) jeder andere Blick. */
const KOERPER = (() => {
  const NULL = 1e-5;
  const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const eins = a => {
    const l = Math.hypot(...a);
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const zwischen = (a, b, t) => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];

  /* ---------- Flächen: Ecken p gegen den Uhrzeigersinn von außen, n zeigt nach außen, w = n · p ---------- */
  const flaeche = p => {
    const n = eins(kreuz(minus(p[1], p[0]), minus(p[2], p[0])));
    return { p, n, w: mal(n, p[0]) };
  };
  const umdrehen = f => ({ p: [...f.p].reverse(), n: f.n.map(x => -x), w: -f.w });

  /* ---------- Körper zusammensetzen und abziehen: Jeder Körper wird an seinen Flächen in vorne und hinten
     zerlegt, immer weiter, bis man für jeden Punkt weiß, ob er innen oder außen liegt (BSP-Baum). ---------- */
  function teile(e, f, vorn, hinten, gleichVorn, gleichHinten) {
    const d = f.p.map(p => mal(e.n, p) - e.w);
    const art = d.map(x => (x > NULL ? 1 : x < -NULL ? 2 : 0));
    const alle = art.reduce((a, b) => a | b, 0);
    if (!alle) return (mal(e.n, f.n) > 0 ? gleichVorn : gleichHinten).push(f);
    if (alle == 1) return vorn.push(f);
    if (alle == 2) return hinten.push(f);
    const V = [];
    const H = [];
    f.p.forEach((a, i) => {
      const j = (i + 1) % f.p.length;
      const b = f.p[j];
      if (art[i] != 2) V.push(a);
      if (art[i] != 1) H.push(a);
      if ((art[i] | art[j]) == 3) {
        const m = zwischen(a, b, d[i] / (d[i] - d[j]));
        V.push(m);
        H.push(m);
      }
    });
    if (V.length > 2) vorn.push({ p: V, n: f.n, w: f.w });
    if (H.length > 2) hinten.push({ p: H, n: f.n, w: f.w });
  }
  function baum(F, k = {}) {
    if (!F.length) return k;
    k.e = k.e || { n: F[0].n, w: F[0].w };
    k.F = k.F || [];
    const V = [];
    const H = [];
    F.forEach(f => teile(k.e, f, V, H, k.F, k.F));
    if (V.length) k.v = baum(V, k.v);
    if (H.length) k.h = baum(H, k.h);
    return k;
  }
  const alle = k => (k?.e ? [...k.F, ...alle(k.v), ...alle(k.h)] : []);
  const negativ = k =>
    k?.e && {
      e: { n: k.e.n.map(x => -x), w: -k.e.w },
      F: k.F.map(umdrehen),
      v: negativ(k.h),
      h: negativ(k.v),
    };
  // Schneidet alles weg, was im Inneren des Baumes liegt
  function stutze(F, k) {
    if (!k?.e) return F;
    const V = [];
    const H = [];
    F.forEach(f => teile(k.e, f, V, H, V, H));
    return [...stutze(V, k.v), ...(k.h?.e ? stutze(H, k.h) : [])];
  }
  const stutzeBaum = (a, b) =>
    a?.e && { e: a.e, F: stutze(a.F, b), v: stutzeBaum(a.v, b), h: stutzeBaum(a.h, b) };
  function vereinige(F, G) {
    if (!F.length || !G.length) return F.length ? F : G;
    const a = stutzeBaum(baum(F), baum(G));
    let b = stutzeBaum(baum(G), a);
    b = negativ(stutzeBaum(negativ(b), a));
    return [...alle(a), ...alle(b)];
  }
  function ziehAb(F, G) {
    let a = negativ(baum(F));
    let b = baum(G);
    a = stutzeBaum(a, b);
    b = stutzeBaum(b, a);
    b = negativ(stutzeBaum(negativ(b), a));
    return [...alle(a), ...alle(b)].map(umdrehen);
  }

  /* ---------- Einzelne Teile ---------- */
  // Zerlegt ein Vieleck in Dreiecke. Es darf auch Einbuchtungen haben.
  function dreiecke(P) {
    const f = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let I = P.map((_, i) => i);
    const D = [];
    while (I.length > 3) {
      const k = I.findIndex((i, j) => {
        const [a, b, c] = [P[I.at(j - 1)], P[i], P[I[(j + 1) % I.length]]];
        return (
          f(a, b, c) > NULL &&
          !I.some(q => {
            const x = P[q];
            return ![a, b, c].includes(x) && f(a, b, x) >= 0 && f(b, c, x) >= 0 && f(c, a, x) >= 0;
          })
        );
      });
      if (k < 0) break;
      D.push([I.at(k - 1), I[k], I[(k + 1) % I.length]]);
      I = I.filter((_, j) => j != k);
    }
    return [...D, I];
  }
  const inhalt = P =>
    P.reduce((s, a, i) => s + a[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * a[1], 0);
  const konvex = P =>
    P.every((b, i) => {
      const a = P.at(i - 1);
      const c = P[(i + 1) % P.length];
      return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) >= -NULL;
    });
  // Körper zwischen zwei gleich langen Vielecken. ort macht aus einem Punkt der Form einen Punkt im Raum.
  function saeule(P, Q, unten, oben) {
    if (inhalt(P) < 0) {
      P = [...P].reverse();
      Q = [...Q].reverse();
    }
    const D = konvex(P) ? [P.map((_, i) => i)] : dreiecke(P);
    const F = [
      ...D.map(d => d.map(i => unten(P[i])).reverse()),
      ...D.map(d => d.map(i => oben(Q[i]))),
      ...P.map((a, i) => {
        const j = (i + 1) % P.length;
        return [unten(a), unten(P[j]), oben(Q[j]), oben(Q[i])];
      }),
    ];
    // Zeigen die Flächen nach innen, werden alle umgedreht
    const G = F.map(flaeche);
    const v = G.reduce(
      (s, f) => s + f.p.slice(2).reduce((t, c, i) => t + mal(f.p[0], kreuz(f.p[i + 1], c)), 0),
      0,
    );
    return v < 0 ? G.map(umdrehen) : G;
  }
  const FORM = {
    q: (x0, x1, y0, y1, z0, z1) =>
      FORM.o(
        [
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1],
        ],
        z0,
        z1,
      ),
    v: (P, y0, y1) =>
      saeule(
        P,
        P,
        ([x, z]) => [x, y0, z],
        ([x, z]) => [x, y1, z],
      ),
    l: (P, x0, x1) =>
      saeule(
        P,
        P,
        ([y, z]) => [x0, y, z],
        ([y, z]) => [x1, y, z],
      ),
    o: (P, z0, z1) =>
      saeule(
        P,
        P,
        ([x, y]) => [x, y, z0],
        ([x, y]) => [x, y, z1],
      ),
    k: (P, z0, Q, z1) =>
      saeule(
        P,
        Q,
        ([x, y]) => [x, y, z0],
        ([x, y]) => [x, y, z1],
      ),
    s: (P, z0, S) => {
      if (inhalt(P) < 0) P = [...P].reverse();
      const p = P.map(([x, y]) => [x, y, z0]);
      const F = [
        ...(konvex(P) ? [[...p].reverse()] : dreiecke(P).map(d => d.map(i => p[i]).reverse())),
        ...p.map((a, i) => [a, p[(i + 1) % p.length], S]),
      ].map(flaeche);
      return S[2] < z0 ? F.map(umdrehen) : F;
    },
  };
  const teil = ([art, ...a]) => FORM[art](...a);

  /* ---------- Echte Kanten: Wo zwei Stücke derselben Ebene aneinanderstoßen, ist keine Kante. ---------- */
  function kanten(F) {
    const E = [];
    const nr = new Map();
    const ecke = p => {
      const s = p.map(x => Math.round(x * 1e3)).join();
      if (!nr.has(s)) {
        nr.set(s, E.length);
        E.push(p);
      }
      return nr.get(s);
    };
    F.forEach(f => (f.i = f.p.map(ecke).filter((x, j, I) => x != I.at(j - 1))));
    const K = new Map();
    F.forEach((f, fi) =>
      f.i.forEach((a, j) => {
        const b = f.i[(j + 1) % f.i.length];
        const r = minus(E[b], E[a]);
        const l = mal(r, r);
        // Liegt eine andere Ecke auf dieser Strecke, wird sie dort geteilt
        const T = E.map((p, i) => {
          if (i == a || i == b) return null;
          const q = minus(p, E[a]);
          const t = mal(q, r) / l;
          if (t <= 0 || t >= 1) return null;
          const x = minus(q, [r[0] * t, r[1] * t, r[2] * t]);
          return mal(x, x) < 1e-6 ? [t, i] : null;
        })
          .filter(Boolean)
          .sort((x, y) => x[0] - y[0])
          .map(x => x[1]);
        [a, ...T, b].forEach((x, i, L) => {
          if (!i) return;
          const s = [L[i - 1], x].sort((p, q) => p - q).join();
          if (!K.has(s)) K.set(s, []);
          K.get(s).push(fi);
        });
      }),
    );
    const gleich = (a, b) => mal(F[a].n, F[b].n) > 1 - 1e-6;
    const echt = [];
    const naht = [];
    K.forEach((L, s) => {
      const rest = [];
      L.forEach(f => {
        const i = rest.findIndex(g => gleich(f, g));
        if (i < 0) return rest.push(f);
        naht.push([f, rest[i]]);
        rest.splice(i, 1);
      });
      if (rest.length) echt.push({ a: +s.split(",")[0], b: +s.split(",")[1], f: rest });
    });
    return { E, echt, naht };
  }

  function baue(o) {
    if (o.F) return o;
    let F = o.da.map(teil).reduce((a, b) => vereinige(a, b));
    (o.weg || []).forEach(t => (F = ziehAb(F, teil(t))));
    const { E, echt, naht } = kanten(F);
    return { F, E, echt, naht, K: echt.map(k => [E[k.a], E[k.b]]), baum: baum(F), von: o };
  }

  function zaehle(k) {
    const gruppe = k.F.map((_, i) => i);
    const kopf = i => (gruppe[i] == i ? i : (gruppe[i] = kopf(gruppe[i])));
    k.naht.forEach(([a, b]) => (gruppe[kopf(a)] = kopf(b)));
    // Stücke einer Kante, die gerade weiterlaufen und dieselben Flächen trennen, sind eine Kante
    const an = k.E.map(() => []);
    k.echt.forEach(x => [x.a, x.b].forEach(e => an[e].push(x)));
    const durch = an.filter(
      L =>
        L.length == 2 &&
        L[0].f.map(kopf).sort().join() == L[1].f.map(kopf).sort().join() &&
        Math.abs(mal(...L.map(x => eins(minus(k.E[x.a], k.E[x.b]))))) > 1 - 1e-6,
    ).length;
    return {
      ecken: an.filter(L => L.length).length - durch,
      kanten: k.echt.length - durch,
      flaechen: new Set(k.F.map((_, i) => kopf(i))).size,
    };
  }

  /* ---------- Blickrichtungen. r und h sagen, wohin Breite, Tiefe und Höhe auf dem Papier laufen: r nach rechts,
     h nach oben. v zeigt vom Körper zum Auge. ---------- */
  const blick = (r, h) => {
    const v = kreuz(r, h);
    const l = mal(v, v);
    const det = l;
    // Umkehrung: Zu einem Punkt (X, Y) auf dem Papier und einer Tiefe s gehört der Raumpunkt X·a + Y·b + s·c
    const a = kreuz(h, v).map(x => x / det);
    const b = kreuz(v, r).map(x => x / det);
    return { r, h, v, a, b, c: v.map(x => x / l) };
  };
  const G = Math.PI / 180;
  const c = g => Math.cos(g * G);
  const s = g => Math.sin(g * G);
  const BLICK = {
    va: blick([1, 0, 0], [0, 0, 1]),
    sa: blick([0, -1, 0], [0, 0, 1]),
    ds: blick([1, 0, 0], [0, 1, 0]),
    iso: blick([c(30), -c(30), 0], [s(30), s(30), 1]),
    dim: blick([c(7), -c(42) / 2, 0], [s(7), s(42) / 2, 1]),
    kab: blick([1, c(45) / 2, 0], [0, s(45) / 2, 1]),
    // gespiegelt: rechte statt linke Seite sichtbar
    isoR: blick([c(30), c(30), 0], [-s(30), s(30), 1]),
    dimR: blick([c(7), c(42) / 2, 0], [-s(7), s(42) / 2, 1]),
    kabL: blick([1, -c(45) / 2, 0], [0, s(45) / 2, 1]),
    // Schrägbild auf Karopapier: Die Tiefe läuft über die Diagonalen der Kästchen
    karo: blick([1, 0.5, 0], [0, 0.5, 1]),
  };
  // Blick von einer Stelle auf einer Kugel: links = 0 heißt genau von vorne, oben = 90 genau von oben
  const dreh = (links, oben) =>
    blick([c(links), -s(links), 0], [s(links) * s(oben), c(links) * s(oben), c(oben)]);
  const papier = (b, p) => [mal(b.r, p), mal(b.h, p)];

  /* ---------- Welche Kanten sieht man? Jede Kante wird dort geteilt, wo sie auf dem Papier eine andere kreuzt.
     Für jedes Stück wird geprüft, ob auf beiden Seiten daneben eine Fläche davorliegt.
     Ergebnis: [x1, y1, x2, y2, sichtbar, Nummer der Kante in k.K] ---------- */
  function stuecke(k, b) {
    const Z = k.F.filter(f => Math.abs(mal(f.n, b.v)) > 1e-7).map(f => ({
      f,
      p: f.p.map(q => papier(b, q)),
      A: mal(f.n, b.a),
      B: mal(f.n, b.b),
      C: mal(f.n, b.c),
    }));
    Z.forEach(z => {
      z.x0 = Math.min(...z.p.map(q => q[0]));
      z.x1 = Math.max(...z.p.map(q => q[0]));
      z.y0 = Math.min(...z.p.map(q => q[1]));
      z.y1 = Math.max(...z.p.map(q => q[1]));
      const u = z.p.reduce(
        (t, q, i) => t + q[0] * z.p[(i + 1) % z.p.length][1] - z.p[(i + 1) % z.p.length][0] * q[1],
        0,
      );
      if (u < 0) z.p.reverse();
    });
    const drin = (z, x, y) =>
      x >= z.x0 &&
      x <= z.x1 &&
      y >= z.y0 &&
      y <= z.y1 &&
      z.p.every((q, i) => {
        const n = z.p[(i + 1) % z.p.length];
        return (n[0] - q[0]) * (y - q[1]) - (n[1] - q[1]) * (x - q[0]) >= -1e-9;
      });
    const S = k.K.map(([p, q], i) => {
      const [a, e] = [papier(b, p), papier(b, q)];
      return { i, p, q, a, r: [e[0] - a[0], e[1] - a[1]], s0: mal(b.v, p), s1: mal(b.v, q) };
    }).filter(x => Math.hypot(...x.r) > 1e-4);
    const aus = [];
    S.forEach(x => {
      const T = [0, 1];
      const l2 = x.r[0] ** 2 + x.r[1] ** 2;
      S.forEach(y => {
        if (y == x) return;
        const n = x.r[0] * y.r[1] - x.r[1] * y.r[0];
        const d = [y.a[0] - x.a[0], y.a[1] - x.a[1]];
        if (Math.abs(n) > 1e-7) {
          const t = (d[0] * y.r[1] - d[1] * y.r[0]) / n;
          const u = (d[0] * x.r[1] - d[1] * x.r[0]) / n;
          if (t > 0 && t < 1 && u > -1e-6 && u < 1 + 1e-6) T.push(t);
        } else {
          [d, [d[0] + y.r[0], d[1] + y.r[1]]].forEach(e => {
            const t = (e[0] * x.r[0] + e[1] * x.r[1]) / l2;
            if (t > 0 && t < 1) T.push(t);
          });
        }
      });
      T.sort((p, q) => p - q);
      const l = Math.sqrt(l2);
      const neben = [(-x.r[1] / l) * 1e-4, (x.r[0] / l) * 1e-4];
      const vor = Z.filter(
        z => Math.abs(mal(z.f.n, x.p) - z.f.w) > 1e-4 || Math.abs(mal(z.f.n, x.q) - z.f.w) > 1e-4,
      );
      T.forEach((t, i) => {
        if (!i || t - T[i - 1] < 1e-7) return;
        const m = (t + T[i - 1]) / 2;
        const tief = x.s0 + (x.s1 - x.s0) * m;
        const frei = [1, -1].some(v => {
          const X = x.a[0] + x.r[0] * m + neben[0] * v;
          const Y = x.a[1] + x.r[1] * m + neben[1] * v;
          return !vor.some(z => (z.f.w - X * z.A - Y * z.B) / z.C > tief + 1e-3 && drin(z, X, Y));
        });
        const ort = u => [x.a[0] + x.r[0] * u, x.a[1] + x.r[1] * u];
        aus.push([...ort(T[i - 1]), ...ort(t), frei, x.i]);
      });
    });
    return aus;
  }
  const linien = (k, b) => fasse(stuecke(k, b));

  // Striche auf derselben Geraden zusammenfassen. Wo eine sichtbare Kante liegt, zeichnet man die verdeckte nicht.
  function fasse(L) {
    const G = [];
    L.forEach(([x1, y1, x2, y2, s]) => {
      const l = Math.hypot(x2 - x1, y2 - y1);
      let u = [(x2 - x1) / l, (y2 - y1) / l];
      if (u[0] < -1e-6 || (Math.abs(u[0]) < 1e-6 && u[1] < 0)) u = [-u[0], -u[1]];
      const w = u[0] * y1 - u[1] * x1;
      let g = G.find(
        g => Math.abs(g.u[0] - u[0]) + Math.abs(g.u[1] - u[1]) < 1e-5 && Math.abs(g.w - w) < 1e-3,
      );
      if (!g) G.push((g = { u, w, ja: [], nein: [] }));
      const t = [x1 * g.u[0] + y1 * g.u[1], x2 * g.u[0] + y2 * g.u[1]].sort((a, b) => a - b);
      g[s ? "ja" : "nein"].push(t);
    });
    const eins = T =>
      T.sort((a, b) => a[0] - b[0]).reduce((R, t) => {
        const v = R.at(-1);
        if (v && t[0] <= v[1] + 1e-4) v[1] = Math.max(v[1], t[1]);
        else R.push([...t]);
        return R;
      }, []);
    const ohne = (T, W) =>
      W.reduce(
        (R, w) =>
          R.flatMap(t =>
            w[1] <= t[0] || w[0] >= t[1]
              ? [t]
              : [
                  [t[0], w[0]],
                  [w[1], t[1]],
                ].filter(x => x[1] - x[0] > 1e-3),
          ),
        T,
      );
    return G.flatMap(g => {
      const ja = eins(g.ja);
      const ort = t => [g.u[0] * t - g.u[1] * g.w, g.u[1] * t + g.u[0] * g.w];
      const strich = (t, s) => [...ort(t[0]), ...ort(t[1]), s];
      return [...ohne(eins(g.nein), ja).map(t => strich(t, false)), ...ja.map(t => strich(t, true))];
    }).sort((a, b) => a[4] - b[4]);
  }

  // Sichtbare Flächen von hinten nach vorne: [{ n, p: [[x, y], …] }]
  function flaechen(k, b) {
    const aus = [];
    (function geh(t) {
      if (!t?.e) return;
      const vorne = mal(t.e.n, b.v) > 0;
      geh(vorne ? t.h : t.v);
      t.F.forEach(f => {
        if (mal(f.n, b.v) > 1e-6) aus.push({ n: f.n, p: f.p.map(q => papier(b, q)) });
      });
      geh(vorne ? t.v : t.h);
    })(k.baum);
    return aus;
  }

  // Rauminhalt in mm³. Damit lässt sich prüfen, ob zwei Körper gleich viel Holz haben.
  const volumen = k =>
    k.F.reduce((s, f) => s + f.p.slice(2).reduce((t, q, i) => t + mal(f.p[0], kreuz(f.p[i + 1], q)), 0), 0) /
    6;

  return { baue, linien, stuecke, flaechen, zaehle, volumen, fasse, papier, dreh, BLICK, blick, mal };
})();
if (typeof module != "undefined") module.exports = KOERPER;

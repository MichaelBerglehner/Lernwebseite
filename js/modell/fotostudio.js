/* Das Fotostudio (Modul 2.4.6) macht aus einem 3D-Modell ein Foto, das es noch gar nicht gibt. Es arbeitet wie ein
   richtiges Renderprogramm: Für jeden Bildpunkt verfolgt es Lichtstrahlen, die am Modell und am Boden abprallen, bis
   sie eine Lampe treffen. Am Anfang rauscht das Bild, mit jedem Durchgang wird es klarer.
   Gerechnet wird im Browser, auf mehreren Kernen gleichzeitig (Worker). Nichts wird verschickt.

   FOTOSTUDIO.foto(o)     o: { modell, b, h, blick: { dreh, kipp }, lupe, farbe, stoff, licht, seite, grund, boden, schichten,
                           gaenge: so viele Durchgänge, bild(canvas, n) nach jedem Durchgang, fertig() }
                      → { halt() } bricht ab
   FOTOSTUDIO.film(o)     dieselben Angaben, dazu bilder: Anzahl. Das Modell dreht sich einmal ganz herum.
                      schritt(i, canvas) nach jedem Bild, fertig([ImageData, …])
   FOTOSTUDIO.gif(L, ms)  macht aus den Bildern eine GIF-Datei (Blob), ms: so lange steht jedes Bild
   FOTOSTUDIO.STOFFE, LICHTER, GRUENDE   was man wählen kann: { kürzel: [Name, …] } */
const FOTOSTUDIO = (() => {
  const STOFFE = {
    matt: ["PLA matt", { glanz: 0.35, rau: 0.5 }],
    seide: ["PLA glänzend", { glanz: 1, rau: 0.16 }],
    metall: ["Metall", { metall: true, rau: 0.22 }],
    holz: ["Holz", { glanz: 0.25, rau: 0.45, holz: true }],
  };
  /* Lampen: [Richtung von der Kamera aus gesehen (rechts, nach vorn zur Kamera, oben), halbe Breite, halbe Höhe, Helligkeit, Farbe]
     himmel: Licht von überall */
  const LICHTER = {
    studio: [
      "Studio",
      {
        himmel: [0.5, 0.5, 0.52],
        lampen: [
          [[-1, 0.75, 1.1], 0.55, 0.4, 9, [1, 0.98, 0.95]],
          [[1.3, 0.5, 0.5], 0.35, 0.5, 2.6, [0.9, 0.95, 1]],
          [[0.5, -1.2, 0.9], 0.5, 0.22, 5, [1, 1, 1]],
        ],
      },
    ],
    fenster: [
      "Fenster",
      { himmel: [0.3, 0.33, 0.38], lampen: [[[-1.3, 0.15, 0.75], 0.42, 0.55, 17, [0.95, 0.98, 1]]] },
    ],
    abend: [
      "Abendsonne",
      { himmel: [0.34, 0.42, 0.62], lampen: [[[-1.4, 0.55, 0.52], 0.07, 0.07, 420, [1, 0.7, 0.38]]] },
    ],
  };
  const GRUENDE = {
    weiss: ["Weiß", "#fbfcfc"],
    tuerkis: ["Türkis", "#58c3cc"],
    orange: ["Orange", "#f7a54a"],
    gruen: ["Grün", "#9bd07c"],
    rosa: ["Rosa", "#f3b7c0"],
    nacht: ["Dunkel", "#2b3238"],
  };

  /* ---------- Das läuft im Hintergrund. Hier darf nichts von außen benutzt werden. ---------- */
  function KERN() {
    let S = null;
    const klemm = (x, a, b) => (x < a ? a : x > b ? b : x);
    // Zufall
    let z = 1;
    const zufall = () => {
      z ^= z << 13;
      z ^= z >>> 17;
      z ^= z << 5;
      return (z >>> 0) / 4294967296;
    };

    /* Dreiecke in Kisten sortieren (BVH): So muss ein Strahl nur wenige Dreiecke prüfen */
    function baum(P) {
      const n = P.length / 9;
      const idx = new Int32Array(n);
      const mitte = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        idx[i] = i;
        for (let k = 0; k < 3; k++)
          mitte[i * 3 + k] = (P[i * 9 + k] + P[i * 9 + 3 + k] + P[i * 9 + 6 + k]) / 3;
      }
      const K = new Float32Array(Math.max(1, 2 * n) * 6);
      const A = new Int32Array(Math.max(1, 2 * n) * 2); // [erstes Kind oder erstes Dreieck, Zahl der Dreiecke]
      let anzahl = 1;
      const stapel = [[0, 0, n]];
      const lo = [0, 0, 0];
      const hi = [0, 0, 0];
      while (stapel.length) {
        const [k, von, bis] = stapel.pop();
        const [kl, kh] = [
          [Infinity, Infinity, Infinity],
          [-Infinity, -Infinity, -Infinity],
        ];
        for (let a = 0; a < 3; a++) [lo[a], hi[a]] = [Infinity, -Infinity];
        for (let i = von; i < bis; i++) {
          const t = idx[i];
          for (let a = 0; a < 3; a++) {
            for (let e = 0; e < 3; e++) {
              const v = P[t * 9 + e * 3 + a];
              if (v < lo[a]) lo[a] = v;
              if (v > hi[a]) hi[a] = v;
            }
            const m = mitte[t * 3 + a];
            if (m < kl[a]) kl[a] = m;
            if (m > kh[a]) kh[a] = m;
          }
        }
        for (let a = 0; a < 3; a++) [K[k * 6 + a], K[k * 6 + 3 + a]] = [lo[a] - 1e-4, hi[a] + 1e-4];
        let achse = 0;
        for (let a = 1; a < 3; a++) if (kh[a] - kl[a] > kh[achse] - kl[achse]) achse = a;
        if (bis - von <= 4 || kh[achse] - kl[achse] < 1e-6) {
          A[k * 2] = von;
          A[k * 2 + 1] = bis - von;
          continue;
        }
        // In 12 Fächer einteilen und die beste Stelle zum Teilen suchen
        const F = 12;
        const zahl = new Int32Array(F);
        const fl = new Float32Array(F * 6);
        for (let f = 0; f < F; f++)
          for (let a = 0; a < 3; a++) [fl[f * 6 + a], fl[f * 6 + 3 + a]] = [1e9, -1e9];
        const s = (F * 0.9999) / (kh[achse] - kl[achse]);
        const fach = t => ((mitte[t * 3 + achse] - kl[achse]) * s) | 0;
        for (let i = von; i < bis; i++) {
          const t = idx[i];
          const f = fach(t);
          zahl[f]++;
          for (let a = 0; a < 3; a++)
            for (let e = 0; e < 3; e++) {
              const v = P[t * 9 + e * 3 + a];
              if (v < fl[f * 6 + a]) fl[f * 6 + a] = v;
              if (v > fl[f * 6 + 3 + a]) fl[f * 6 + 3 + a] = v;
            }
        }
        const kosten = (ab, stop, dir) => {
          const [l, h] = [
            [1e9, 1e9, 1e9],
            [-1e9, -1e9, -1e9],
          ];
          let c = 0;
          const L = [];
          for (let f = ab; f != stop; f += dir) {
            c += zahl[f];
            for (let a = 0; a < 3; a++) {
              l[a] = Math.min(l[a], fl[f * 6 + a]);
              h[a] = Math.max(h[a], fl[f * 6 + 3 + a]);
            }
            const [x, y, w] = [h[0] - l[0], h[1] - l[1], h[2] - l[2]];
            L.push(c ? c * (x * y + y * w + w * x) : 0);
          }
          return L;
        };
        const links = kosten(0, F - 1, 1);
        const rechts = kosten(F - 1, 0, -1).reverse();
        let [best, wo] = [Infinity, 0];
        for (let f = 0; f < F - 1; f++)
          if (links[f] + rechts[f] < best) [best, wo] = [links[f] + rechts[f], f];
        let [i, j] = [von, bis - 1];
        while (i <= j) {
          if (fach(idx[i]) <= wo) i++;
          else [idx[i], idx[j--]] = [idx[j], idx[i]];
        }
        if (i == von || i == bis) i = (von + bis) >> 1;
        const l = anzahl;
        anzahl += 2;
        A[k * 2] = l;
        A[k * 2 + 1] = 0;
        stapel.push([l, von, i], [l + 1, i, bis]);
      }
      return { K, A, idx };
    }

    /* Trifft der Strahl ein Dreieck? T: { t, n: Nummer, u, v } */
    const stapel = new Int32Array(96);
    const T = { t: 0, n: -1, u: 0, v: 0 };
    function triff(ox, oy, oz, dx, dy, dz, weit, nurOb) {
      const { P, K, A, idx } = S;
      const [ix, iy, iz] = [1 / dx, 1 / dy, 1 / dz];
      T.t = weit;
      T.n = -1;
      let sp = 0;
      stapel[sp++] = 0;
      while (sp) {
        const k = stapel[--sp];
        const b = k * 6;
        const x1 = (K[b] - ox) * ix;
        const x2 = (K[b + 3] - ox) * ix;
        const y1 = (K[b + 1] - oy) * iy;
        const y2 = (K[b + 4] - oy) * iy;
        const z1 = (K[b + 2] - oz) * iz;
        const z2 = (K[b + 5] - oz) * iz;
        const nah = Math.max(Math.min(x1, x2), Math.min(y1, y2), Math.min(z1, z2), 0);
        const fern = Math.min(Math.max(x1, x2), Math.max(y1, y2), Math.max(z1, z2), T.t);
        if (!(nah <= fern)) continue;
        const c = A[k * 2 + 1];
        const l = A[k * 2];
        if (!c) {
          // Das nähere Kind zuerst
          const m = l * 6;
          const n = m + 6;
          const dl =
            (K[m] + K[m + 3] - 2 * ox) * dx +
            (K[m + 1] + K[m + 4] - 2 * oy) * dy +
            (K[m + 2] + K[m + 5] - 2 * oz) * dz;
          const dr =
            (K[n] + K[n + 3] - 2 * ox) * dx +
            (K[n + 1] + K[n + 4] - 2 * oy) * dy +
            (K[n + 2] + K[n + 5] - 2 * oz) * dz;
          if (dl < dr) {
            stapel[sp++] = l + 1;
            stapel[sp++] = l;
          } else {
            stapel[sp++] = l;
            stapel[sp++] = l + 1;
          }
          continue;
        }
        for (let i = l; i < l + c; i++) {
          const p = idx[i] * 9;
          const ax = P[p];
          const ay = P[p + 1];
          const az = P[p + 2];
          const e1x = P[p + 3] - ax;
          const e1y = P[p + 4] - ay;
          const e1z = P[p + 5] - az;
          const e2x = P[p + 6] - ax;
          const e2y = P[p + 7] - ay;
          const e2z = P[p + 8] - az;
          const px = dy * e2z - dz * e2y;
          const py = dz * e2x - dx * e2z;
          const pz = dx * e2y - dy * e2x;
          const det = e1x * px + e1y * py + e1z * pz;
          if (det > -1e-12 && det < 1e-12) continue;
          const f = 1 / det;
          const tx = ox - ax;
          const ty = oy - ay;
          const tz = oz - az;
          const u = (tx * px + ty * py + tz * pz) * f;
          if (u < 0 || u > 1) continue;
          const qx = ty * e1z - tz * e1y;
          const qy = tz * e1x - tx * e1z;
          const qz = tx * e1y - ty * e1x;
          const v = (dx * qx + dy * qy + dz * qz) * f;
          if (v < 0 || u + v > 1) continue;
          const t = (e2x * qx + e2y * qy + e2z * qz) * f;
          if (t > 1e-3 && t < T.t) {
            T.t = t;
            T.n = idx[i];
            T.u = u;
            T.v = v;
            if (nurOb) return true;
          }
        }
      }
      return T.n >= 0;
    }

    /* Licht aus dem Himmel. Mit lampen sieht man auch die Lampen selbst, zum Beispiel als Spiegelung. */
    const H = [0, 0, 0];
    function himmel(dx, dy, dz, lampen) {
      // Spiegelungen brauchen einen Verlauf, sonst sieht Metall aus wie graue Pappe
      const g = lampen ? 0.35 + 1.35 * Math.max(0, dz) ** 0.7 : 0.75 + 0.25 * dz;
      for (let c = 0; c < 3; c++) H[c] = S.himmel[c] * g;
      if (!lampen) return;
      for (const l of S.lampen) {
        const k = dx * l.d[0] + dy * l.d[1] + dz * l.d[2];
        if (k <= 0) continue;
        const x = (dx * l.u[0] + dy * l.u[1] + dz * l.u[2]) / k;
        const y = (dx * l.v[0] + dy * l.v[1] + dz * l.v[2]) / k;
        if (Math.abs(x) < l.a && Math.abs(y) < l.b) for (let c = 0; c < 3; c++) H[c] += l.f[c];
      }
    }

    // Halbkugel um die Richtung n, senkrecht am häufigsten
    const R = [0, 0, 0];
    function streu(nx, ny, nz, a, b) {
      const r = Math.sqrt(a);
      const w = 6.283185307 * b;
      const x = r * Math.cos(w);
      const y = r * Math.sin(w);
      const h = Math.sqrt(Math.max(0, 1 - a));
      const s = nz < 0 ? -1 : 1;
      const p = -1 / (s + nz);
      const q = nx * ny * p;
      R[0] = x * (1 + s * nx * nx * p) + y * q + h * nx;
      R[1] = x * s * q + y * (s + ny * ny * p) + h * ny;
      R[2] = -x * s * nx - y * ny + h * nz;
    }

    const holzton = (x, y, zz) => {
      const [cx, cy] = [S.mitte[0] - S.R * 0.7, S.mitte[1] - S.R * 0.9];
      const w = 0.5 * Math.sin(x * 0.11 + zz * 0.05) + 0.35 * Math.sin(y * 0.23 + 1.7);
      const r = Math.hypot(x - cx + w, (y - cy) * 0.8 + 0.12 * zz) * 0.62 + w * 0.4;
      const f = r - Math.floor(r);
      return 0.72 + 0.34 * Math.pow(1 - f, 2.2) - 0.05 * Math.sin(zz * 2.1 + x * 0.6);
    };

    const L = [0, 0, 0];
    function strahl(ox, oy, oz, dx, dy, dz, zahlen) {
      L[0] = L[1] = L[2] = 0;
      let [tr, tg, tb] = [1, 1, 1];
      let spiegel = true; // kommt der Strahl von der Kamera oder von einer Spiegelung?
      let ersteR = true;
      let d = 0;
      const za = i => (d == 0 ? zahlen[i] : zufall());
      for (; d < 5; d++) {
        const da = triff(ox, oy, oz, dx, dy, dz, 1e9, false);
        const tb0 = dz < -1e-6 ? (S.boden - oz) / dz : Infinity;
        const boden = tb0 > 1e-3 && tb0 < T.t;
        if (!da && !boden) {
          if (ersteR) {
            L[0] += tr * S.grund[0];
            L[1] += tg * S.grund[1];
            L[2] += tb * S.grund[2];
            return;
          }
          himmel(dx, dy, dz, spiegel);
          L[0] += tr * H[0];
          L[1] += tg * H[1];
          L[2] += tb * H[2];
          return;
        }
        let nx, ny, nz, gx, gy, gz, x, y, zz, cr, cg, cb, f0, rau, metall;
        const t = boden ? tb0 : T.t;
        x = ox + dx * t;
        y = oy + dy * t;
        zz = oz + dz * t;
        if (boden) {
          nx = ny = gx = gy = 0;
          nz = gz = 1;
          [cr, cg, cb] = S.grund;
          // Weit weg geht der Boden ohne Kante in den Hintergrund über
          const w = klemm((Math.hypot(x - S.mitte[0], y - S.mitte[1]) / S.R - 3.2) / 6, 0, 1);
          if (w > 0) {
            L[0] += tr * w * cr;
            L[1] += tg * w * cg;
            L[2] += tb * w * cb;
            tr *= 1 - w;
            tg *= 1 - w;
            tb *= 1 - w;
            if (w >= 1) return;
          }
          f0 = S.spiegelboden ? 0.09 : 0;
          rau = 0.05;
          metall = false;
        } else {
          const n = T.n * 9;
          const { P, N } = S;
          const w = 1 - T.u - T.v;
          nx = N[n] * w + N[n + 3] * T.u + N[n + 6] * T.v;
          ny = N[n + 1] * w + N[n + 4] * T.u + N[n + 7] * T.v;
          nz = N[n + 2] * w + N[n + 5] * T.u + N[n + 8] * T.v;
          const [ax, ay, az] = [P[n + 3] - P[n], P[n + 4] - P[n + 1], P[n + 5] - P[n + 2]];
          const [bx, by, bz] = [P[n + 6] - P[n], P[n + 7] - P[n + 1], P[n + 8] - P[n + 2]];
          gx = ay * bz - az * by;
          gy = az * bx - ax * bz;
          gz = ax * by - ay * bx;
          let l = 1 / Math.hypot(gx, gy, gz);
          gx *= l;
          gy *= l;
          gz *= l;
          if (gx * dx + gy * dy + gz * dz > 0) [gx, gy, gz] = [-gx, -gy, -gz];
          if (nx * gx + ny * gy + nz * gz < 0) [nx, ny, nz] = [-nx, -ny, -nz];
          if (S.schichten) nz += 0.6 * (1 - gz * gz) * Math.sin((zz * 6.283185307) / S.schichten);
          l = 1 / Math.hypot(nx, ny, nz);
          nx *= l;
          ny *= l;
          nz *= l;
          if (nx * dx + ny * dy + nz * dz > -0.02) [nx, ny, nz] = [gx, gy, gz];
          [cr, cg, cb] = S.farbe;
          if (S.holz) {
            const k = holzton(x, y, zz);
            cr *= k;
            cg *= k * k;
            cb *= k * k * k;
          }
          f0 = 0.045 * S.glanz;
          rau = S.rau;
          metall = S.metall;
        }
        ersteR = false;
        const cos = klemm(-(nx * dx + ny * dy + nz * dz), 0, 1);
        const f5 = Math.pow(1 - cos, 5);
        const F = metall ? 1 : f0 ? f0 + (S.glanz * (boden ? 1 : 0.8) - f0) * f5 * (1 - rau * 0.8) : 0;
        const wahl = metall ? 1 : klemm(F * 2.2, 0, 0.85);
        const eps = S.R * 2e-4;
        [ox, oy, oz] = [x + gx * eps, y + gy * eps, zz + gz * eps];
        if (metall || za(2) < wahl) {
          // Spiegelung, je rauer, desto breiter gestreut
          const k = 2 * (dx * nx + dy * ny + dz * nz);
          let [rx, ry, rz] = [dx - k * nx, dy - k * ny, dz - k * nz];
          if (rau > 0) {
            streu(rx, ry, rz, za(3) * rau * rau * 0.9, za(4));
            [rx, ry, rz] = R;
          }
          if (rx * gx + ry * gy + rz * gz <= 0) return;
          [dx, dy, dz] = [rx, ry, rz];
          const s = metall ? 1 : F / wahl;
          tr *= metall ? cr + (1 - cr) * f5 : s;
          tg *= metall ? cg + (1 - cg) * f5 : s;
          tb *= metall ? cb + (1 - cb) * f5 : s;
          spiegel = true;
          continue;
        }
        const s = (1 - F) / (1 - wahl);
        tr *= cr * s;
        tg *= cg * s;
        tb *= cb * s;
        // Eine Lampe anschauen: Steht etwas im Weg?
        const lw = za(5) * S.summe;
        let l = S.lampen[0];
        for (const q of S.lampen) if (lw >= q.ab) l = q;
        const a = (za(6) * 2 - 1) * l.a;
        const b = (za(7) * 2 - 1) * l.b;
        let [lx, ly, lz] = [0, 1, 2].map(i => l.d[i] + l.u[i] * a + l.v[i] * b);
        const e = Math.hypot(lx, ly, lz);
        lx /= e;
        ly /= e;
        lz /= e;
        const c = lx * nx + ly * ny + lz * nz;
        if (c > 0 && lx * gx + ly * gy + lz * gz > 0 && !triff(ox, oy, oz, lx, ly, lz, 1e9, true)) {
          const g = ((c * 4 * l.a * l.b) / (e * e * e) / 3.14159265) * (S.summe / l.w);
          L[0] += Math.min(6, tr * l.f[0] * g);
          L[1] += Math.min(6, tg * l.f[1] * g);
          L[2] += Math.min(6, tb * l.f[2] * g);
        }
        streu(nx, ny, nz, za(8), za(9));
        [dx, dy, dz] = R;
        if (dx * gx + dy * gy + dz * gz <= 0) return;
        spiegel = false;
        if (d > 1) {
          const q = Math.max(tr, tg, tb);
          if (zufall() > q) return;
          tr /= q;
          tg /= q;
          tb /= q;
        }
      }
    }

    const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const eins = a => {
      const l = Math.hypot(...a);
      return a.map(x => x / l);
    };
    function szene(o) {
      const { K, A, idx } = baum(o.P);
      S = { ...o, K, A, idx };
      stell(o.kamera);
    }
    // Lampen hängen an der Kamera: Dreht man das Modell, bleibt das Licht, wo es ist
    function stell(k) {
      S.k = k;
      const vor = eins([k.c[0], k.c[1], 0].some(Math.abs) ? [k.c[0], k.c[1], 0] : [-k.u[0], -k.u[1], 0]);
      const rechts = [-vor[1], vor[0], 0];
      let summe = 0;
      S.lampen = S.licht.lampen.map(([r, a, b, hell, f]) => {
        const d = eins([0, 1, 2].map(i => rechts[i] * r[0] + vor[i] * r[1] + (i == 2 ? r[2] : 0)));
        const u = eins(kreuz([0, 0, 1], d));
        const l = { d, u, v: kreuz(d, u), a, b, f: f.map(x => x * hell), w: hell * a * b, ab: summe };
        summe += l.w;
        return l;
      });
      S.summe = summe;
      // So hell einstellen, dass der leere Boden genau die Farbe des Hintergrunds hat
      const boden = S.lampen.map(l => (l.d[2] * 4 * l.a * l.b) / 3.14159265);
      const E = [0, 1, 2].map(
        c => S.licht.himmel[c] * 0.917 + S.lampen.reduce((s, l, i) => s + l.f[c] * boden[i], 0),
      );
      const m = (E[0] + E[1] + E[2]) / 3;
      S.himmel = S.licht.himmel.map(x => x / m);
      for (const l of S.lampen) l.f = l.f.map(x => x / m);
    }

    const PHI = [
      0.7548776662, 0.5698402909, 0.8191725134, 0.6710436067, 0.5497004779, 0.8566748838, 0.7338918566,
      0.628706721, 0.8812714616, 0.776639389,
    ];
    const streuung = (x, y, i) => {
      let h = Math.imul(x + 1, 374761393) + Math.imul(y + 1, 668265263) + Math.imul(i + 1, 1274126177);
      h = Math.imul(h ^ (h >>> 13), 1103515245);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    };
    // Ein Durchgang über das ganze Bild. merk: Richtung und Farbe an der ersten Stelle für das Glätten
    function gang(b, h, nr, viele, merk) {
      const B = new Float32Array(b * h * 3);
      const { r, u, c, ort, f } = S.k;
      const Z = new Float32Array(10);
      z = (nr * 2654435761 + 1013904223) | 0 || 1;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < b; x++) {
          const i = (y * b + x) * 3;
          for (let g = 0; g < viele; g++) {
            const q = nr * viele + g + 1;
            for (let k = 0; k < 10; k++) {
              const v = streuung(x, y, k) + q * PHI[k];
              Z[k] = Math.min(0.9999999, v - Math.floor(v)); // beim Runden darf nie 1 herauskommen
            }
            const sx = ((x + 0.5 + (Z[0] - 0.5) * 1.3 - b / 2) / h) * f;
            const sy = -((y + 0.5 + (Z[1] - 0.5) * 1.3 - h / 2) / h) * f;
            let dx = r[0] * sx + u[0] * sy - c[0];
            let dy = r[1] * sx + u[1] * sy - c[1];
            let dz = r[2] * sx + u[2] * sy - c[2];
            const l = 1 / Math.hypot(dx, dy, dz);
            strahl(ort[0], ort[1], ort[2], dx * l, dy * l, dz * l, Z);
            // Ein einziger unmöglicher Wert würde beim Glätten zu einem schwarzen Kästchen
            if (!(L[0] + L[1] + L[2] < 1e6)) continue;
            B[i] += L[0] / viele;
            B[i + 1] += L[1] / viele;
            B[i + 2] += L[2] / viele;
          }
          if (merk) {
            const sx = ((x + 0.5 - b / 2) / h) * f;
            const sy = -((y + 0.5 - h / 2) / h) * f;
            const D = [0, 1, 2].map(j => r[j] * sx + u[j] * sy - c[j]);
            const l = 1 / Math.hypot(...D);
            const da = triff(...ort, D[0] * l, D[1] * l, D[2] * l, 1e9, false);
            const tb = D[2] < 0 ? (S.boden - ort[2]) / (D[2] * l) : Infinity;
            const o = (y * b + x) * 4;
            if (da && T.t < tb) {
              const n = T.n * 9;
              const w = 1 - T.u - T.v;
              for (let j = 0; j < 3; j++)
                merk[o + j] = S.N[n + j] * w + S.N[n + 3 + j] * T.u + S.N[n + 6 + j] * T.v;
              merk[o + 3] = T.t;
            } else if (tb < Infinity) {
              merk[o + 2] = 1;
              merk[o + 3] = -tb;
            }
          }
        }
      return B;
    }

    self.onmessage = ({ data: a }) => {
      if (a.szene) szene(a.szene);
      if (a.kamera) stell(a.kamera);
      if (a.gang == null) return;
      const merk = a.merk ? new Float32Array(a.b * a.h * 4) : null;
      const bild = gang(a.b, a.h, a.gang, a.viele || 1, merk);
      self.postMessage({ nr: a.gang, bild, merk }, [bild.buffer, ...(merk ? [merk.buffer] : [])]);
    };
  }

  /* ---------- Vorbereiten ---------- */
  const linear = hex => {
    const n = parseInt(hex.slice(1), 16);
    return [n >> 16, (n >> 8) & 255, n & 255].map(x => Math.pow(x / 255, 2.2));
  };
  function kamera(o, g) {
    const { r, u, c } = MALER.kamera(o.blick);
    const mitte = g.map(([a, b]) => (a + b) / 2);
    const R = Math.max(1, Math.hypot(...g.map(([a, b]) => b - a)) / 2);
    const winkel = 26;
    const f = 2 * Math.tan((winkel * Math.PI) / 360);
    // So weit weg, dass das Modell ins Bild passt: Alle acht Ecken der Hülle anschauen
    const E = [0, 1, 2, 3, 4, 5, 6, 7].map(i => g.map((x, j) => x[(i >> j) & 1] - mitte[j]));
    const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    let weit = 0;
    for (const e of E) {
      const [x, y, z] = [mal(e, r), mal(e, u), mal(e, c)];
      weit = Math.max(weit, z + (Math.abs(y) * 2) / f, z + (Math.abs(x) * 2 * o.h) / (f * o.b));
    }
    weit = (weit * 1.22) / (o.lupe || 1);
    return { r, u, c, f, ort: mitte.map((x, i) => x + c[i] * weit), mitte, R };
  }
  function szene(o) {
    const { flaechen } = o.modell;
    const D = [];
    for (const F of flaechen)
      for (let i = 2; i < F.p.length; i++)
        D.push([F.p[0], F.p[i - 1], F.p[i], ...(F.N ? [F.N[0], F.N[i - 1], F.N[i]] : [F.n, F.n, F.n])]);
    const P = new Float32Array(D.length * 9);
    const N = new Float32Array(D.length * 9);
    D.forEach((d, i) => {
      for (let e = 0; e < 3; e++)
        for (let j = 0; j < 3; j++) [P[i * 9 + e * 3 + j], N[i * 9 + e * 3 + j]] = [d[e][j], d[e + 3][j]];
    });
    const g = BAUEN.grenzen(o.modell);
    const k = kamera(o, g);
    const [, stoff] = STOFFE[o.stoff] || STOFFE.matt;
    const licht = structuredClone((LICHTER[o.licht] || LICHTER.studio)[1]);
    if (o.seite) for (const l of licht.lampen) l[0][0] *= -1;
    return {
      P,
      N,
      kamera: k,
      mitte: k.mitte,
      R: k.R,
      boden: g[2][0],
      grund: linear((GRUENDE[o.grund] || GRUENDE.weiss)[1]),
      farbe: linear(o.stoff == "holz" ? "#d9a566" : o.farbe).map(x => Math.min(0.9, Math.max(0.02, x))),
      glanz: 0,
      ...stoff,
      licht,
      spiegelboden: !!o.boden,
      schichten: o.schichten ? 1 : 0,
    };
  }
  const leute = () => Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 4) - 1));
  function truppe(o) {
    const u = URL.createObjectURL(new Blob([`(${KERN})()`], { type: "text/javascript" }));
    const S = szene(o);
    const W = Array.from({ length: leute() }, () => new Worker(u));
    W.forEach(w => w.postMessage({ szene: S }));
    return {
      W,
      S,
      g: BAUEN.grenzen(o.modell),
      ende: () => (W.forEach(w => w.terminate()), URL.revokeObjectURL(u)),
    };
  }

  /* ---------- Rauschen glätten: Nachbarn mitteln, aber nicht über Kanten hinweg ---------- */
  function glaette(A, M, b, h, runden, kraft) {
    let B = A;
    for (let r = 0; r < runden; r++) {
      const C = new Float32Array(A.length);
      const s = 1 << r;
      const k = kraft / (1 + r);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < b; x++) {
          const i = y * b + x;
          const [n0, n1, n2, t] = [M[i * 4], M[i * 4 + 1], M[i * 4 + 2], M[i * 4 + 3]];
          const [c0, c1, c2] = [B[i * 3], B[i * 3 + 1], B[i * 3 + 2]];
          let [s0, s1, s2, w] = [c0, c1, c2, 1];
          for (let v = -1; v < 2; v++)
            for (let q = -1; q < 2; q++) {
              if (!v && !q) continue;
              const [X, Y] = [x + q * s, y + v * s];
              if (X < 0 || Y < 0 || X >= b || Y >= h) continue;
              const j = Y * b + X;
              const T = M[j * 4 + 3];
              if (T > 0 != t > 0 || !T != !t) continue;
              const e = n0 * M[j * 4] + n1 * M[j * 4 + 1] + n2 * M[j * 4 + 2];
              if (t && e < 0.9) continue;
              const [d0, d1, d2] = [B[j * 3], B[j * 3 + 1], B[j * 3 + 2]];
              const u = Math.abs(d0 - c0) + Math.abs(d1 - c1) + Math.abs(d2 - c2);
              const g = (v && q ? 0.35 : 0.6) * Math.exp(-u / k) * (t ? Math.pow(e, 24) : 1);
              s0 += d0 * g;
              s1 += d1 * g;
              s2 += d2 * g;
              w += g;
            }
          C[i * 3] = s0 / w;
          C[i * 3 + 1] = s1 / w;
          C[i * 3 + 2] = s2 / w;
        }
      B = C;
    }
    return B;
  }
  // Aus Helligkeiten werden Farben. Sehr Helles wird sanft begrenzt.
  const TAFEL = Uint8ClampedArray.from({ length: 4097 }, (_, i) => 255 * Math.pow(i / 4096, 1 / 2.2) + 0.5);
  function entwickle(S, n, b, h) {
    const I = new ImageData(b, h);
    for (let i = 0, j = 0; i < b * h * 3; i += 3, j += 4) {
      for (let c = 0; c < 3; c++) {
        let x = S[i + c] / n;
        if (x > 0.66) x = 0.66 + 0.34 * (1 - Math.exp((0.66 - x) / 0.34));
        I.data[j + c] = TAFEL[(x * 4096) | 0];
      }
      I.data[j + 3] = 255;
    }
    return I;
  }

  function foto(o) {
    const { b, h } = o;
    const T = truppe(o);
    const S = new Float32Array(b * h * 3);
    let [da, los, M] = [0, 0, null];
    const c = document.createElement("canvas");
    [c.width, c.height] = [b, h];
    const x = c.getContext("2d");
    const auftrag = w => {
      if (los >= o.gaenge) return;
      w.postMessage({ gang: los, b, h, merk: !los });
      los++;
    };
    T.W.forEach(w => {
      w.onmessage = ({ data }) => {
        for (let i = 0; i < S.length; i++) S[i] += data.bild[i];
        M ||= data.merk;
        da++;
        const ende = da >= o.gaenge;
        const A =
          ende && M
            ? glaette(
                S.map(v => v / da),
                M,
                b,
                h,
                2,
                0.16,
              )
            : S;
        x.putImageData(entwickle(A, A == S ? da : 1, b, h), 0, 0);
        o.bild?.(c, da);
        if (ende) {
          T.ende();
          return o.fertig?.(c);
        }
        auftrag(w);
      };
      auftrag(w);
    });
    return { halt: T.ende };
  }

  function film(o) {
    const { b, h } = o;
    const T = truppe(o);
    const L = [];
    let [los, da] = [0, 0];
    const auftrag = w => {
      if (los >= o.bilder) return;
      const i = los++;
      w.i = i;
      const k = kamera({ ...o, blick: { ...o.blick, dreh: o.blick.dreh + (360 * i) / o.bilder } }, T.g);
      // Beim Drehen soll das Modell nicht größer und kleiner werden
      const d = Math.hypot(...k.ort.map((x, j) => x - k.mitte[j]));
      k.ort = k.mitte.map((x, j) => x + (k.c[j] * d * weit) / d);
      w.postMessage({ kamera: k, gang: 0, viele: o.strahlen || 10, b, h, merk: true });
    };
    const weit = Math.max(
      ...Array.from({ length: 12 }, (_, i) => {
        const k = kamera({ ...o, blick: { ...o.blick, dreh: i * 15 } }, T.g);
        return Math.hypot(...k.ort.map((x, j) => x - k.mitte[j]));
      }),
    );
    T.W.forEach(w => {
      w.onmessage = ({ data }) => {
        const I = entwickle(glaette(data.bild, data.merk, b, h, 4, 0.55), 1, b, h);
        L[w.i] = I;
        da++;
        o.schritt?.(da, I);
        if (da >= o.bilder) {
          T.ende();
          return o.fertig?.(L);
        }
        auftrag(w);
      };
      auftrag(w);
    });
    return { halt: T.ende };
  }

  /* ---------- GIF: höchstens 256 Farben für den ganzen Film, dann packen (LZW) ---------- */
  function palette(L, n) {
    const Z = new Map();
    for (const I of L)
      for (let i = 0; i < I.data.length; i += 52) {
        const [r, g, b] = [I.data[i], I.data[i + 1], I.data[i + 2]];
        const s = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
        const e = Z.get(s) || [0, 0, 0, 0];
        e[0] += r;
        e[1] += g;
        e[2] += b;
        e[3]++;
        Z.set(s, e);
      }
    // Kiste mit der größten Farbspanne immer wieder teilen
    const spanne = K => {
      let [best, achse] = [-1, 0];
      for (let a = 0; a < 3; a++) {
        let [lo, hi] = [255, 0];
        for (const e of K) [lo, hi] = [Math.min(lo, e[a] / e[3]), Math.max(hi, e[a] / e[3])];
        if (hi - lo > best) [best, achse] = [hi - lo, a];
      }
      return {
        K,
        best:
          best *
          Math.pow(
            K.reduce((s, e) => s + e[3], 0),
            0.25,
          ),
        achse,
      };
    };
    let B = [spanne([...Z.values()])];
    while (B.length < n) {
      B.sort((a, b) => b.best - a.best);
      const { K, achse } = B[0];
      if (K.length < 2) break;
      K.sort((a, b) => a[achse] / a[3] - b[achse] / b[3]);
      const halb = K.reduce((s, e) => s + e[3], 0) / 2;
      let [s, i] = [0, 0];
      while (i < K.length - 1 && s < halb) s += K[i++][3];
      B.splice(0, 1, spanne(K.slice(0, Math.max(1, i))), spanne(K.slice(Math.max(1, i))));
    }
    return B.map(({ K }) => {
      const s = K.reduce((a, e) => a.map((x, i) => x + e[i]), [0, 0, 0, 0]);
      return [0, 1, 2].map(i => Math.round(s[i] / s[3]));
    });
  }
  function gif(L, ms) {
    const [b, h] = [L[0].width, L[0].height];
    const F = palette(L, 256);
    while (F.length < 256) F.push([0, 0, 0]);
    const nah = new Int16Array(32768).fill(-1);
    const naechste = (r, g, b) => {
      const s = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      if (nah[s] >= 0) return nah[s];
      const [x, y, z] = [(r & 248) + 4, (g & 248) + 4, (b & 248) + 4];
      let [best, w] = [Infinity, 0];
      F.forEach((f, i) => {
        const d = 3 * (f[0] - x) ** 2 + 5 * (f[1] - y) ** 2 + 2 * (f[2] - z) ** 2;
        if (d < best) [best, w] = [d, i];
      });
      return (nah[s] = w);
    };
    let aus = new Uint8Array(1 << 20);
    let o = 0;
    const byte = x => {
      if (o == aus.length) {
        const n = new Uint8Array(aus.length * 2);
        n.set(aus);
        aus = n;
      }
      aus[o++] = x;
    };
    const wort = x => (byte(x & 255), byte(x >> 8));
    const text = t => [...t].forEach(z => byte(z.charCodeAt(0)));
    text("GIF89a");
    wort(b);
    wort(h);
    [0xf7, 0, 0].forEach(byte);
    F.flat().forEach(byte);
    [0x21, 0xff, 11].forEach(byte);
    text("NETSCAPE2.0");
    [3, 1, 0, 0, 0].forEach(byte);
    // Feines Muster gegen Streifen in Farbverläufen
    const MUSTER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(x => (x - 7.5) * 0.55);
    for (const I of L) {
      [0x21, 0xf9, 4, 4].forEach(byte);
      wort(Math.round(ms / 10));
      [0, 0, 0x2c].forEach(byte);
      [0, 0, b, h].forEach(wort);
      byte(0);
      byte(8);
      let D = new Map();
      let [next, breite, puffer, voll] = [258, 9, 0, 0];
      let block = [];
      const raus = c => {
        puffer |= c << voll;
        for (voll += breite; voll > 7; voll -= 8) {
          block.push(puffer & 255);
          puffer >>>= 8;
          if (block.length == 255) {
            byte(255);
            block.forEach(byte);
            block = [];
          }
        }
      };
      raus(256);
      let w = -1;
      const k8 = x => (x < 0 ? 0 : x > 255 ? 255 : x | 0);
      for (let i = 0, y = 0; y < h; y++)
        for (let x = 0; x < b; x++, i += 4) {
          const m = MUSTER[(y & 3) * 4 + (x & 3)];
          const f = naechste(k8(I.data[i] + m), k8(I.data[i + 1] + m), k8(I.data[i + 2] + m));
          if (w < 0) {
            w = f;
            continue;
          }
          const s = w * 256 + f;
          const da = D.get(s);
          if (da != null) {
            w = da;
            continue;
          }
          raus(w);
          if (next < 4096) {
            D.set(s, next++);
            if (next > 1 << breite && breite < 12) breite++;
          } else {
            raus(256);
            D = new Map();
            [next, breite] = [258, 9];
          }
          w = f;
        }
      raus(w);
      raus(257);
      if (voll) block.push(puffer & 255);
      if (block.length) {
        byte(block.length);
        block.forEach(byte);
      }
      byte(0);
    }
    byte(0x3b);
    return new Blob([aus.subarray(0, o)], { type: "image/gif" });
  }

  return { foto, film, gif, STOFFE, LICHTER, GRUENDE, leute };
})();

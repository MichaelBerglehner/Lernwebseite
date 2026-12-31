/* Malt 3D-Modelle im Comicstil: klare Farbflächen, schwarze Kanten (Modul 2.4.2). Es braucht dafür keine Grafikkarte:
   Jeder Bildpunkt wird hier ausgerechnet.

   Blick: { dreh, kipp } in Grad. dreh 0 = von vorne, 90 = von rechts, 180 = von hinten, 270 = von links.
          kipp 0 = genau von der Seite, 90 = von oben. 45 und 35,3 ergeben die isometrische Ansicht wie in Onshape.

   MALER.kamera(blick)            → { r, u, c }: Richtung nach rechts, nach oben und zum Betrachter
   MALER.male(ctx, netz, o)       malt das Netz aus BAUEN.netz() auf ein Canvas
     o: { b, h        Größe in Bildpunkten
          blick, mitte, s, ort   Modellpunkt mitte liegt bei ort [x, y] im Bild, s Bildpunkte pro mm
          farben      Liste mit Farben, netz.C sagt, welche gilt
          boden       Höhe, auf der ein Schatten liegt (weglassen: kein Schatten)
          bisZ        nur bis zu dieser Höhe malen, darüber sieht man den Schnitt mit dem Füllmuster (für den Druck-Film)
          dick        Strichstärke der Kanten in Bildpunkten
          grob        true: schneller, solange man dreht
          offen       true: Das Netz hat Löcher, auch die Rückseiten werden gemalt } */
const MALER = (() => {
  const TOENE = 64;
  const TINTE = [17, 24, 27];
  const grad = Math.PI / 180;

  function kamera({ dreh = 45, kipp = 35.264 }) {
    const [sd, cd, sk, ck] = [
      Math.sin(dreh * grad),
      Math.cos(dreh * grad),
      Math.sin(kipp * grad),
      Math.cos(kipp * grad),
    ];
    return { r: [cd, sd, 0], u: [-sk * sd, sk * cd, ck], c: [ck * sd, -ck * cd, sk] };
  }

  const zahl = f => {
    const h = f.replace("#", "");
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
  };
  // Zu jeder Farbe eine Leiter von dunkel nach hell
  const leiter = new Map();
  function toene(f) {
    if (leiter.has(f)) return leiter.get(f);
    const g = zahl(f);
    const dunkel = g.map((x, i) => x * 0.5 + [10, 14, 26][i]);
    const hell = g.map(x => x + (255 - x) * 0.5);
    const T = new Uint8Array(TOENE * 3);
    for (let i = 0; i < TOENE; i++) {
      const t = i / (TOENE - 1);
      for (let k = 0; k < 3; k++)
        T[i * 3 + k] =
          t < 0.55
            ? dunkel[k] + ((g[k] - dunkel[k]) * t) / 0.55
            : g[k] + ((hell[k] - g[k]) * (t - 0.55)) / 0.45;
    }
    leiter.set(f, T);
    return T;
  }

  // Speicher für die Bildpunkte, wird immer wieder benutzt
  let G = 0;
  let Z, I, C, K, S;
  const speicher = n => {
    if (n > G) {
      G = n;
      Z = new Float32Array(n);
      I = new Uint16Array(n);
      C = new Uint16Array(n);
      K = new Uint8Array(n);
      S = new Uint8Array(n);
    }
    Z.fill(-1e9, 0, n);
    I.fill(0, 0, n);
    K.fill(0, 0, n);
    S.fill(0, 0, n);
  };

  let leinwand = null;
  function male(ctx, netz, o) {
    const ss = o.grob ? 1 : 2;
    const [B, H] = [Math.round(o.b) * ss, Math.round(o.h) * ss];
    if (B < 2 || H < 2) return;
    speicher(B * H);
    const { r, u, c } = kamera(o.blick);
    const s = o.s * ss;
    const [ox, oy] = [o.ort[0] * ss, o.ort[1] * ss];
    const m = o.mitte;
    // Das Licht kommt von links oben hinter dem Betrachter
    const licht = [0, 1, 2].map(i => -0.42 * r[i] + 0.62 * u[i] + 0.66 * c[i]);
    const { P, N, G: GR, C: FA, rund } = netz;
    const n = GR.length;
    const oben = o.bisZ ?? Infinity;
    const [X, Y, T, L] = [new Float64Array(4), new Float64Array(4), new Float64Array(4), new Float64Array(4)];
    let [minX, minY, maxX, maxY] = [B, H, 0, 0];

    // Ein Dreieck Zeile für Zeile füllen
    const fuelle = (a, b, d, setz) => {
      const y0 = Math.max(0, Math.ceil(Math.min(Y[a], Y[b], Y[d]) - 0.5));
      const y1 = Math.min(H - 1, Math.ceil(Math.max(Y[a], Y[b], Y[d]) - 0.5) - 1);
      if (y1 < y0) return;
      const E = [a, b, d];
      for (let y = y0; y <= y1; y++) {
        const yc = y + 0.5;
        let [xa, xb] = [1e9, -1e9];
        for (let e = 0; e < 3; e++) {
          const [p, q] = [E[e], E[(e + 1) % 3]];
          if (Y[p] <= yc == Y[q] <= yc) continue;
          const x = X[p] + ((yc - Y[p]) * (X[q] - X[p])) / (Y[q] - Y[p]);
          if (x < xa) xa = x;
          if (x > xb) xb = x;
        }
        const x0 = Math.max(0, Math.ceil(xa - 0.5));
        const x1 = Math.min(B - 1, Math.ceil(xb - 0.5) - 1);
        if (x1 < x0) continue;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (x0 < minX) minX = x0;
        if (x1 > maxX) maxX = x1;
        setz(y, x0, x1);
      }
    };

    /* ---------- Schatten auf dem Boden ---------- */
    if (o.boden != null && c[2] > 0.05) {
      const b = o.boden;
      for (let i = 0; i < n; i++) {
        for (let k = 0; k < 3; k++) {
          const j = 9 * i + 3 * k;
          const h = Math.max(0, Math.min(oben, P[j + 2]) - b);
          const p = [P[j] + h * 0.42 - m[0], P[j + 1] + h * 0.3 - m[1], b - m[2]];
          X[k] = ox + s * (p[0] * r[0] + p[1] * r[1] + p[2] * r[2]);
          Y[k] = oy - s * (p[0] * u[0] + p[1] * u[1] + p[2] * u[2]);
        }
        fuelle(0, 1, 2, (y, x0, x1) => S.fill(1, y * B + x0, y * B + x1 + 1));
      }
    }

    /* ---------- Modell ---------- */
    let [g, f, innen, zx, zy, z0, lx, ly, l0] = [0, 0, false, 0, 0, 0, 0, 0, 0];
    const zeile = (y, x0, x1) => {
      let z = z0 + zx * (x0 + 0.5) + zy * (y + 0.5);
      let l = l0 + lx * (x0 + 0.5) + ly * (y + 0.5);
      for (let p = y * B + x0, e = y * B + x1; p <= e; p++, z += zx, l += lx)
        if (z > Z[p]) {
          Z[p] = z;
          I[p] = innen ? 65000 : g;
          C[p] = innen ? 65535 : f + (l < 0 ? 0 : l > TOENE - 1 ? TOENE - 1 : rund[g] ? (l & 56) + 4 : l);
        }
    };
    const V = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    for (let i = 0; i < n; i++) {
      const j = 9 * i;
      let anz = 3;
      const [h0, h1, h2] = [P[j + 2], P[j + 5], P[j + 8]];
      const licht3 = k => N[j + 3 * k] * licht[0] + N[j + 3 * k + 1] * licht[1] + N[j + 3 * k + 2] * licht[2];
      if (h0 <= oben && h1 <= oben && h2 <= oben) {
        for (let k = 0; k < 3; k++) {
          V[k][0] = P[j + 3 * k];
          V[k][1] = P[j + 3 * k + 1];
          V[k][2] = P[j + 3 * k + 2];
          V[k][3] = licht3(k);
        }
      } else {
        // Der Film ist noch nicht so weit: Dreieck an der Druckhöhe abschneiden
        anz = 0;
        for (let k = 0; k < 3; k++) {
          const [a, b] = [j + 3 * k, j + 3 * ((k + 1) % 3)];
          const [za, zb] = [P[a + 2], P[b + 2]];
          if (za <= oben) V[anz++] = [P[a], P[a + 1], za, licht3(k)];
          if (za <= oben != zb <= oben) {
            const t = (oben - za) / (zb - za);
            const [la, lb] = [licht3(k), licht3((k + 1) % 3)];
            V[anz++] = [
              P[a] + (P[b] - P[a]) * t,
              P[a + 1] + (P[b + 1] - P[a + 1]) * t,
              oben,
              la + (lb - la) * t,
            ];
          }
        }
        if (anz < 3) continue;
      }
      for (let k = 0; k < anz; k++) {
        const [x, y, z] = [V[k][0] - m[0], V[k][1] - m[1], V[k][2] - m[2]];
        X[k] = ox + s * (x * r[0] + y * r[1] + z * r[2]);
        Y[k] = oy - s * (x * u[0] + y * u[1] + z * u[2]);
        T[k] = x * c[0] + y * c[1] + z * c[2];
        L[k] = (0.36 + 0.6 * V[k][3]) * (TOENE - 1);
      }
      g = GR[i];
      f = FA[i] * TOENE;
      for (let k = 2; k < anz; k++) {
        const [a, b, d] = [0, k - 1, k];
        const det = (X[b] - X[a]) * (Y[d] - Y[a]) - (X[d] - X[a]) * (Y[b] - Y[a]);
        if (Math.abs(det) < 1e-9) continue;
        innen = det > 0;
        // Rückseiten sieht man nur beim Schnitt und bei offenen Modellen
        if (innen && o.bisZ == null && !o.offen) continue;
        const wert = Q => {
          const gx = ((Q[b] - Q[a]) * (Y[d] - Y[a]) - (Q[d] - Q[a]) * (Y[b] - Y[a])) / det;
          const gy = ((Q[d] - Q[a]) * (X[b] - X[a]) - (Q[b] - Q[a]) * (X[d] - X[a])) / det;
          return [gx, gy, Q[a] - gx * X[a] - gy * Y[a]];
        };
        [zx, zy, z0] = wert(T);
        [lx, ly, l0] = wert(L);
        if (o.offen && innen) {
          innen = false;
          l0 = l0 * 0.5;
        }
        fuelle(a, b, d, zeile);
      }
    }

    /* ---------- Schwarze Kanten: überall, wo eine andere Fläche beginnt ---------- */
    const dick = (o.dick || 2.2) * ss;
    const stempel = w => {
      const R = [];
      const k = Math.floor(w / 2 + 0.5);
      for (let y = -k; y <= k; y++)
        for (let x = -k; x <= k; x++) if (x * x + y * y <= (w / 2) ** 2 + 0.3) R.push(y * B + x);
      return R;
    };
    const fein = stempel(dick * 0.72);
    const breit = stempel(dick * 1.25);
    const rand = Math.ceil(dick) + 1;
    const sprung = ((o.sprung || 2) * s) / s;
    for (let y = Math.max(rand, minY - 1), ye = Math.min(H - 1 - rand, maxY + 1); y < ye; y++)
      for (
        let x = Math.max(rand, minX - 1), xe = Math.min(B - 1 - rand, maxX + 1), p = y * B + x;
        x < xe;
        x++, p++
      ) {
        const a = I[p];
        for (const q of [p + 1, p + B]) {
          const b = I[q];
          if (a != b) for (const d of a && b ? fein : breit) K[p + d] = 1;
          else if (a && a < 65000 && rund[a] && Math.abs(Z[p] - Z[q]) > sprung)
            for (const d of fein) K[p + d] = 1;
        }
      }

    /* ---------- Bildpunkte zusammenfassen und auf das Canvas legen ---------- */
    const [bb, hh] = [B / ss, H / ss];
    leinwand ||= document.createElement("canvas");
    if (leinwand.width != bb || leinwand.height != hh) {
      leinwand.width = bb;
      leinwand.height = hh;
    }
    const lc = leinwand.getContext("2d");
    const bild = lc.createImageData(bb, hh);
    const D = bild.data;
    const TON = o.farben.map(toene);
    const schnitt = toene(o.schnittfarbe || "#ffd98a");
    // Weltkoordinaten eines Punktes in der Schnittebene, für das Füllmuster
    const muster = (x, y) => {
      const [a, b] = [(x - ox) / s, (oy - y) / s];
      const q = [0, 1, 2].map(i => m[i] + r[i] * a + u[i] * b);
      const t = c[2] ? (oben - q[2]) / c[2] : 0;
      const [wx, wy] = [q[0] + c[0] * t, q[1] + c[1] * t];
      const rest = v => ((v % 4) + 4) % 4;
      return rest(wx + wy) < 0.9 || rest(wx - wy) < 0.9;
    };
    const teil = 1 / (ss * ss);
    for (let y = 0; y < hh; y++)
      for (let x = 0; x < bb; x++) {
        let [R, GG, BB, A] = [0, 0, 0, 0];
        for (let j = 0; j < ss; j++)
          for (let i = 0; i < ss; i++) {
            const p = (y * ss + j) * B + x * ss + i;
            if (K[p]) {
              R += TINTE[0];
              GG += TINTE[1];
              BB += TINTE[2];
              A++;
            } else if (I[p]) {
              const k = C[p];
              let [t, w] = [schnitt, 34];
              if (k == 65535) w = muster(x * ss + i, y * ss + j) ? 22 : 50;
              else {
                t = TON[(k / TOENE) | 0] || TON[0];
                w = k % TOENE;
              }
              R += t[w * 3];
              GG += t[w * 3 + 1];
              BB += t[w * 3 + 2];
              A++;
            } else if (S[p]) {
              R += TINTE[0] * 0.17;
              GG += TINTE[1] * 0.17;
              BB += TINTE[2] * 0.17;
              A += 0.17;
            }
          }
        if (!A) continue;
        const q = (y * bb + x) * 4;
        D[q] = R / A;
        D[q + 1] = GG / A;
        D[q + 2] = BB / A;
        D[q + 3] = A * teil * 255;
      }
    lc.putImageData(bild, 0, 0);
    ctx.drawImage(leinwand, 0, 0);
  }

  return { kamera, male, toene };
})();

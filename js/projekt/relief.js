/* Macht aus einem Bild einen Körper für den 3D-Drucker (Prägewerk in Modul 2.8.5). Hier wird nur gerechnet, die
   Bedienung steht in praegewerk.js.

   So geht es: Das Bild liegt auf einem feinen Raster. An jedem Rasterpunkt steht eine Zahl, die sagt, wie weit er
   innen (positiv) oder außen (negativ) liegt. Mit solchen Feldern lassen sich Formen leicht vergrößern, verbinden und
   ausschneiden. Danach wird die Grenze bei 0 als Linie nachgezeichnet, mit Dreiecken gefüllt und hochgezogen.
   Alle Flächen benutzen dieselben Ecken, deshalb ist das Netz dicht.

   Maße in mm, y zeigt nach oben, die Mitte ist (0, 0).

   RELIEF.raster(b, h, q)       Raster für ein Feld b × h, q mm je Punkt
   RELIEF.feld(R, f)            Feld aus einer Funktion f(x, y)
   RELIEF.FORM                  Abstände für Kreis, Rechteck …
   RELIEF.abstand(R, F)         genauer Abstand zum Rand der Form F (innen positiv)
   RELIEF.und, oder, ohne       zwei Felder verbinden, RELIEF.breiter(F, mm) vergrößert eine Form
   RELIEF.linien(R, F, klein)   geschlossene Linien [[x, y], …], außen gegen den Uhrzeigersinn, Löcher andersherum
   RELIEF.koerper(teile)        Flächen für FENSTER und STL. Ein Teil:
        { art: "auf", platte, motiv, innen, z1, z2 }   Motiv steht auf der Platte. innen: Fläche ohne erhabenen Rand
        { art: "ein", platte, motiv, z1, z2 }          Motiv ist eingeprägt
        { art: "glatt", platte, z2 }                   einfach hochgezogen, zum Beispiel eine Schablone
        dazu weg: [x, y] verschiebt das Teil, farbe: Nummer der Farbe */
const RELIEF = (() => {
  function raster(b, h, q) {
    // Zwei Punkte Rand, damit jede Linie geschlossen ist
    const nx = Math.ceil(b / q) + 5;
    const ny = Math.ceil(h / q) + 5;
    return { nx, ny, q, x0: (-(nx - 1) / 2) * q, y0: (-(ny - 1) / 2) * q };
  }
  function feld(R, f) {
    const F = new Float32Array(R.nx * R.ny);
    for (let j = 0, k = 0; j < R.ny; j++)
      for (let i = 0; i < R.nx; i++, k++) F[k] = f(R.x0 + i * R.q, R.y0 + j * R.q);
    return F;
  }
  const FORM = {
    kreis:
      (r, cx = 0, cy = 0) =>
      (x, y) =>
        r - Math.hypot(x - cx, y - cy),
    // abgerundetes Rechteck um die Mitte (cx, cy)
    rechteck:
      (b, h, r = 0, cx = 0, cy = 0) =>
      (x, y) => {
        const [u, v] = [Math.abs(x - cx) - b / 2 + r, Math.abs(y - cy) - h / 2 + r];
        return r - Math.hypot(Math.max(u, 0), Math.max(v, 0)) - Math.min(Math.max(u, v), 0);
      },
    vieleck:
      (r, n, dreh = 0) =>
      (x, y) => {
        const w = Math.atan2(y, x) - dreh;
        const s = (2 * Math.PI) / n;
        const a = w - s * Math.round(w / s);
        return r * Math.cos(Math.PI / n) - Math.hypot(x, y) * Math.cos(a);
      },
  };
  const beide = f => (A, B) => {
    const F = new Float32Array(A.length);
    for (let k = 0; k < F.length; k++) F[k] = f(A[k], B[k]);
    return F;
  };
  const oder = beide(Math.max);
  const und = beide(Math.min);
  const ohne = beide((a, b) => Math.min(a, -b));
  const breiter = (A, d) => A.map(a => a + d);

  /* ---------- Abstand zum Rand ----------
     Erst in jeder Spalte, dann in jeder Zeile: Für jeden Punkt zählt der nächste Punkt der anderen Seite. */
  function quadrat(nx, ny, ist) {
    const FERN = 1e12;
    const G = new Float64Array(nx * ny);
    for (let k = 0; k < G.length; k++) G[k] = ist(k) ? 0 : FERN;
    const n = Math.max(nx, ny);
    const [f, d, v, z] = [
      new Float64Array(n),
      new Float64Array(n),
      new Int32Array(n),
      new Float64Array(n + 1),
    ];
    const reihe = (L, ab, schritt) => {
      for (let i = 0; i < L; i++) f[i] = G[ab + i * schritt];
      let k = 0;
      v[0] = 0;
      z[0] = -FERN;
      z[1] = FERN;
      for (let i = 1; i < L; i++) {
        let s = (f[i] + i * i - (f[v[k]] + v[k] * v[k])) / (2 * i - 2 * v[k]);
        while (s <= z[k]) {
          k--;
          s = (f[i] + i * i - (f[v[k]] + v[k] * v[k])) / (2 * i - 2 * v[k]);
        }
        k++;
        v[k] = i;
        z[k] = s;
        z[k + 1] = FERN;
      }
      k = 0;
      for (let i = 0; i < L; i++) {
        while (z[k + 1] < i) k++;
        d[i] = (i - v[k]) ** 2 + f[v[k]];
      }
      for (let i = 0; i < L; i++) G[ab + i * schritt] = d[i];
    };
    for (let i = 0; i < nx; i++) reihe(ny, i, nx);
    for (let j = 0; j < ny; j++) reihe(nx, j * nx, 1);
    return G;
  }
  function abstand(R, F) {
    const aussen = quadrat(R.nx, R.ny, k => F[k] > 0);
    const innen = quadrat(R.nx, R.ny, k => F[k] <= 0);
    const A = new Float32Array(F.length);
    // Die Grenze liegt einen halben Punkt neben dem letzten Punkt
    for (let k = 0; k < A.length; k++)
      A[k] = F[k] > 0 ? (Math.sqrt(innen[k]) - 0.5) * R.q : (0.5 - Math.sqrt(aussen[k])) * R.q;
    return A;
  }

  /* ---------- Linie bei 0 nachzeichnen ---------- */
  const flaeche = L => {
    let s = 0;
    for (let i = 0, j = L.length - 1; i < L.length; j = i++) s += L[j][0] * L[i][1] - L[i][0] * L[j][1];
    return s / 2;
  };
  function linien(R, F, klein = 0.35, genau = 0.035) {
    const { nx, ny, q, x0, y0 } = R;
    const wohin = new Map(); // Kante des Rasters → nächste Kante
    const E = [0, 0, 0, 0];
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const k = j * nx + i;
        const [a, b, c, d] = [F[k] > 0, F[k + 1] > 0, F[k + nx + 1] > 0, F[k + nx] > 0];
        if (a == b && b == c && c == d) continue;
        // Kanten der Zelle: unten, rechts, oben, links. Waagrechte haben gerade Nummern, senkrechte ungerade.
        E[0] = 2 * k;
        E[1] = 2 * (k + 1) + 1;
        E[2] = 2 * (k + nx);
        E[3] = 2 * k + 1;
        const raus = [a && !b, b && !c, c && !d, d && !a];
        const rein = [!a && b, !b && c, !c && d, !d && a];
        const n = raus.filter(Boolean).length;
        if (n == 1) wohin.set(E[raus.indexOf(true)], E[rein.indexOf(true)]);
        else {
          // Zwei gegenüberliegende Ecken sind innen. Der Mittelwert entscheidet, ob sie zusammenhängen.
          const mitte = F[k] + F[k + 1] + F[k + nx] + F[k + nx + 1] > 0;
          for (let r = 0; r < 4; r++) if (raus[r]) wohin.set(E[r], E[(r + (mitte ? 1 : 3)) % 4]);
        }
      }
    const ort = e => {
      const k = e >> 1;
      const m = e & 1 ? k + nx : k + 1;
      const t = Math.min(0.97, Math.max(0.03, F[k] / (F[k] - F[m])));
      const [i, j] = [k % nx, (k / nx) | 0];
      return e & 1 ? [x0 + i * q, y0 + (j + t) * q] : [x0 + (i + t) * q, y0 + j * q];
    };
    const Z = [];
    while (wohin.size) {
      const [start] = wohin.keys();
      const L = [];
      let e = start;
      do {
        L.push(ort(e));
        const f = wohin.get(e);
        wohin.delete(e);
        e = f;
      } while (e != start && e != null);
      if (Math.abs(flaeche(L)) >= klein) Z.push(glaette(L, genau));
    }
    return Z.filter(L => L.length > 2);
  }
  // Punkte weglassen, die kaum von der geraden Linie abweichen
  function glaette(L, t) {
    const n = L.length;
    if (n < 8) return L;
    let b = 0;
    let weit = 0;
    L.forEach((p, i) => {
      const w = (p[0] - L[0][0]) ** 2 + (p[1] - L[0][1]) ** 2;
      if (w > weit) [weit, b] = [w, i];
    });
    const M = [...L, L[0]];
    const bleibt = new Uint8Array(n + 1);
    bleibt[0] = bleibt[b] = bleibt[n] = 1;
    const S = [
      [0, b],
      [b, n],
    ];
    while (S.length) {
      const [i, j] = S.pop();
      if (j - i < 2) continue;
      const [p, r] = [M[i], M[j]];
      const l = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1e-9;
      let [m, w] = [0, t];
      for (let k = i + 1; k < j; k++) {
        const d = Math.abs((r[0] - p[0]) * (M[k][1] - p[1]) - (r[1] - p[1]) * (M[k][0] - p[0])) / l;
        if (d > w) [m, w] = [k, d];
      }
      if (m) ((bleibt[m] = 1), S.push([i, m], [m, j]));
    }
    return L.filter((_, i) => bleibt[i]);
  }

  /* ---------- Fläche mit Löchern in Dreiecke zerlegen ----------
     Jedes Loch wird durch einen Schnitt mit dem Rand verbunden, danach werden Ecken abgeschnitten („Ohren“). */
  const kreuz = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const gleich = (a, b) => a.x == b.x && a.y == b.y;
  function kette(L) {
    let erste = null;
    let letzte = null;
    for (const [x, y] of L) {
      const k = { x, y, v: letzte, n: null };
      if (letzte) letzte.n = k;
      else erste = k;
      letzte = k;
    }
    erste.v = letzte;
    letzte.n = erste;
    return erste;
  }
  const alle = (s, f) => {
    let p = s;
    do {
      f(p);
      p = p.n;
    } while (p != s);
  };
  // Zeigt die Richtung von p nach m in die Fläche hinein?
  const hinein = (p, m) =>
    kreuz(p.v, p, p.n) >= 0
      ? kreuz(p, p.n, m) >= 0 && kreuz(p.v, p, m) >= 0
      : kreuz(p, p.n, m) >= 0 || kreuz(p.v, p, m) >= 0;
  function verbinde(start, loch) {
    let m = loch;
    alle(loch, p => p.x > m.x && (m = p));
    let nah = Infinity;
    let z = null;
    // Welche Kante liegt genau rechts vom rechten Punkt des Lochs?
    alle(start, p => {
      const r = p.n;
      if (p.y > m.y || r.y < m.y || p.y == r.y) return;
      const x = p.x + ((m.y - p.y) * (r.x - p.x)) / (r.y - p.y);
      if (x >= m.x - 1e-9 && x < nah) [nah, z] = [x, p.x > r.x ? p : r];
    });
    if (!z) return;
    // Steht dazwischen eine andere Ecke im Weg? Dann nimm die mit dem flachsten Winkel.
    const i = { x: nah, y: m.y };
    const oben = z.y > m.y;
    const [a, b, c] = oben ? [m, i, z] : [m, z, i];
    let flach = Infinity;
    let ziel = null;
    alle(start, p => {
      if (p.x < m.x - 1e-9) return;
      if (kreuz(a, b, p) < -1e-12 || kreuz(b, c, p) < -1e-12 || kreuz(c, a, p) < -1e-12) return;
      if (!hinein(p, m)) return;
      const w = Math.abs(p.y - m.y) / (p.x - m.x || 1e-9);
      if (w < flach || (w == flach && p.x < ziel.x)) [flach, ziel] = [w, p];
    });
    ziel ||= z;
    const [z2, m2] = [
      { x: ziel.x, y: ziel.y },
      { x: m.x, y: m.y },
    ];
    const [zn, mv] = [ziel.n, m.v];
    ziel.n = m;
    m.v = ziel;
    mv.n = m2;
    m2.v = mv;
    m2.n = z2;
    z2.v = m2;
    z2.n = zn;
    zn.v = z2;
  }
  function dreiecke(aussen, loecher = []) {
    const s0 = kette(aussen);
    loecher
      .map(L => [Math.max(...L.map(p => p[0])), L])
      .sort((a, b) => b[0] - a[0])
      .forEach(([, L]) => verbinde(s0, kette(L)));
    // Ecken in Kästchen einsortieren, damit nur die in der Nähe geprüft werden
    let [n, x0, y0, x1, y1] = [0, Infinity, Infinity, -Infinity, -Infinity];
    alle(s0, p => {
      n++;
      x0 = Math.min(x0, p.x);
      y0 = Math.min(y0, p.y);
      x1 = Math.max(x1, p.x);
      y1 = Math.max(y1, p.y);
    });
    const g = Math.max((x1 - x0) / 60, (y1 - y0) / 60, 1e-6);
    const breit = Math.floor((x1 - x0) / g) + 1;
    const K = new Map();
    alle(s0, p => {
      const k = Math.floor((p.y - y0) / g) * breit + Math.floor((p.x - x0) / g);
      if (K.has(k)) K.get(k).push(p);
      else K.set(k, [p]);
    });
    const frei = (a, p, c) => {
      const [i0, i1] = [Math.min(a.x, p.x, c.x), Math.max(a.x, p.x, c.x)].map(x => Math.floor((x - x0) / g));
      const [j0, j1] = [Math.min(a.y, p.y, c.y), Math.max(a.y, p.y, c.y)].map(y => Math.floor((y - y0) / g));
      for (let j = j0; j <= j1; j++)
        for (let i = i0; i <= i1; i++)
          for (const q of K.get(j * breit + i) || [])
            if (
              !q.weg &&
              q != a &&
              q != p &&
              q != c &&
              !gleich(q, a) &&
              !gleich(q, p) &&
              !gleich(q, c) &&
              kreuz(a, p, q) >= 0 &&
              kreuz(p, c, q) >= 0 &&
              kreuz(c, a, q) >= 0
            )
              return false;
      return true;
    };
    const D = [];
    let p = s0;
    let ende = p;
    let streng = 2;
    while (n > 3) {
      const [a, c] = [p.v, p.n];
      const f = kreuz(a, p, c);
      const ok =
        streng == 2 ? f > 1e-9 && frei(a, p, c) : streng == 1 ? f >= -1e-9 && frei(a, p, c) : f >= -1e-6;
      if (ok || streng < 0) {
        D.push([a, p, c]);
        a.n = c;
        c.v = a;
        p.weg = true;
        n--;
        p = ende = c.n;
        streng = 2;
        continue;
      }
      p = c;
      if (p == ende) streng--;
    }
    D.push([p.v, p, p.n]);
    return D.map(d => d.map(k => [k.x, k.y]));
  }

  /* ---------- Linien sortieren: Welches Loch gehört in welche Fläche? ---------- */
  const drin = ([x, y], L) => {
    let d = false;
    for (let i = 0, j = L.length - 1; i < L.length; j = i++)
      if (
        L[i][1] > y != L[j][1] > y &&
        x < ((L[j][0] - L[i][0]) * (y - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]
      )
        d = !d;
    return d;
  };
  function stuecke(Z) {
    const A = Z.map(L => [flaeche(L), L]);
    const S = A.filter(([f]) => f > 0)
      .sort((a, b) => a[0] - b[0])
      .map(([f, aussen]) => ({ f, aussen, loecher: [] }));
    for (const [f, L] of A)
      if (f < 0) (S.find(s => s.f > -f && drin(L[0], s.aussen)) || S.at(-1))?.loecher.push(L);
    return S;
  }
  const umgekehrt = Z => Z.map(L => [...L].reverse());

  /* ---------- Körper aufbauen ---------- */
  let nummer = 0;
  function koerper(teile) {
    const F = [];
    nummer = 0;
    for (const t of teile) {
      const [vx, vy] = t.weg || [0, 0];
      const farbe = t.farbe || 0;
      const decke = (Z, z, hoch, i = farbe) => {
        const s = { name: "d" + nummer++, rund: false, i };
        for (const { aussen, loecher } of stuecke(Z))
          for (const d of dreiecke(aussen, loecher)) {
            const p = (hoch ? d : [...d].reverse()).map(([x, y]) => [x + vx, y + vy, z]);
            F.push({ p, n: [0, 0, hoch ? 1 : -1], w: hoch ? z : -z, N: null, s });
          }
      };
      // Seitenwand: Die Fläche liegt links der Linie, außen ist also rechts
      const wand = (Z, u, o, i = farbe) => {
        for (const L of Z) {
          const n = L.length;
          const R = L.map((a, k) => {
            const b = L[(k + 1) % n];
            const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
            return [(b[1] - a[1]) / l, (a[0] - b[0]) / l];
          });
          // An einer spitzen Ecke beginnt eine neue Fläche, dann bekommt sie eine schwarze Kante
          const knick = R.map((r, k) => {
            const v = R[(k + n - 1) % n];
            return r[0] * v[0] + r[1] * v[1] < 0.82;
          });
          let s = { name: "w" + nummer++, rund: true, i };
          const ab = Math.max(0, knick.indexOf(true));
          for (let m = 0; m < n; m++) {
            const k = (ab + m) % n;
            if (m && knick[k]) s = { name: "w" + nummer++, rund: true, i };
            const [a, b] = [L[k], L[(k + 1) % n]];
            const mittel = (e, f) => {
              const l = Math.hypot(e[0] + f[0], e[1] + f[1]) || 1;
              return [(e[0] + f[0]) / l, (e[1] + f[1]) / l, 0];
            };
            const na = knick[k] ? [...R[k], 0] : mittel(R[k], R[(k + n - 1) % n]);
            const nb = knick[(k + 1) % n] ? [...R[k], 0] : mittel(R[k], R[(k + 1) % n]);
            const p = [
              [a[0] + vx, a[1] + vy, u],
              [b[0] + vx, b[1] + vy, u],
              [b[0] + vx, b[1] + vy, o],
              [a[0] + vx, a[1] + vy, o],
            ];
            F.push({ p, n: [...R[k], 0], w: R[k][0] * p[0][0] + R[k][1] * p[0][1], N: [na, nb, nb, na], s });
          }
        }
      };
      const { platte: P, motiv: M = [], innen: I, z1, z2 } = t;
      decke(P, 0, false);
      if (t.art == "glatt" || !M.length) {
        const h = t.art == "auf" ? (I ? z2 : z1) : z2;
        if (I && t.art == "auf") {
          wand(P, 0, z2);
          decke([...P, ...umgekehrt(I)], z2, true, 1);
          wand(umgekehrt(I), z1, z2, 1);
          decke(I, z1, true);
        } else {
          wand(P, 0, h);
          decke(P, h, true);
        }
      } else if (t.art == "ein") {
        wand(P, 0, z2);
        decke([...P, ...umgekehrt(M)], z2, true);
        wand(umgekehrt(M), z1, z2, 1);
        decke(M, z1, true, 1);
      } else if (I) {
        wand(P, 0, z2);
        decke([...P, ...umgekehrt(I)], z2, true, 1);
        wand(umgekehrt(I), z1, z2, 1);
        decke([...I, ...umgekehrt(M)], z1, true);
        wand(M, z1, z2, 1);
        decke(M, z2, true, 1);
      } else {
        wand(P, 0, z1);
        decke([...P, ...umgekehrt(M)], z1, true);
        wand(M, z1, z2, 1);
        decke(M, z2, true, 1);
      }
    }
    return F;
  }

  // Punkte einer Form, die dünner als d mm sind: Wird sie erst schmaler und dann wieder breiter, sind sie weg
  function duenn(R, F, d) {
    const A = abstand(R, F);
    const kern = abstand(R, breiter(A, -d / 2 + R.q * 0.5));
    let n = 0;
    const M = new Uint8Array(F.length);
    for (let k = 0; k < M.length; k++)
      if (F[k] > 0 && kern[k] < -d / 2 - R.q) {
        M[k] = 1;
        n++;
      }
    return { M, mm2: n * R.q * R.q };
  }

  return {
    raster,
    feld,
    FORM,
    oder,
    und,
    ohne,
    breiter,
    abstand,
    linien,
    flaeche,
    stuecke,
    dreiecke,
    koerper,
    duenn,
  };
})();

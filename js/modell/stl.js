/* Liest und schreibt Dateien für den 3D-Druck (Modul 2.4.2). Alles passiert im Browser, nichts wird hochgeladen.

   STL.lies(puffer)            → Dreiecke aus einer .stl- oder .3mf-Datei: Promise mit { flaechen, art, einheit }
                                 flaechen passt zu BAUEN und MALER. Benachbarte Dreiecke mit fast gleicher Richtung
                                 gehören zu einer runden Fläche, sonst entsteht eine Kante.
   STL.schreib(flaechen, Name) → Inhalt einer .stl-Datei in mm (ArrayBuffer)
   STL.koerper(flaechen)       → Liste der einzelnen Körper, wenn das Modell aus mehreren Teilen besteht */
const STL = (() => {
  const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const lang = a => Math.hypot(a[0], a[1], a[2]);

  /* ---------- STL ---------- */
  function liesStl(u8) {
    const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const D = [];
    if (u8.length >= 84 && u8.length == 84 + 50 * v.getUint32(80, true)) {
      const n = v.getUint32(80, true);
      for (let i = 0; i < n; i++) {
        const o = 84 + 50 * i + 12;
        D.push([0, 1, 2].map(k => [0, 1, 2].map(j => v.getFloat32(o + 12 * k + 4 * j, true))));
      }
      return D;
    }
    const t = new TextDecoder().decode(u8);
    if (!/^\s*solid/.test(t)) throw new Error("keine STL-Datei");
    const Z = [...t.matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].map(m => [+m[1], +m[2], +m[3]]);
    for (let i = 0; i + 2 < Z.length; i += 3) D.push(Z.slice(i, i + 3));
    return D;
  }

  /* ---------- 3MF: ein ZIP-Archiv mit einer XML-Datei ---------- */
  async function auspacken(u8) {
    const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    let e = u8.length - 22;
    while (e >= 0 && v.getUint32(e, true) != 0x06054b50) e--;
    if (e < 0) throw new Error("keine 3MF-Datei");
    const D = {};
    let p = v.getUint32(e + 16, true);
    for (let i = v.getUint16(e + 10, true); i > 0; i--) {
      const [art, gr, nl, xl, kl, ort] = [
        v.getUint16(p + 10, true),
        v.getUint32(p + 20, true),
        v.getUint16(p + 28, true),
        v.getUint16(p + 30, true),
        v.getUint16(p + 32, true),
        v.getUint32(p + 42, true),
      ];
      const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
      const ab = ort + 30 + v.getUint16(ort + 26, true) + v.getUint16(ort + 28, true);
      const roh = u8.subarray(ab, ab + gr);
      D[name] = () =>
        art
          ? new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()
          : Promise.resolve(new TextDecoder().decode(roh));
      p += 46 + nl + xl + kl;
    }
    return D;
  }
  const EINHEIT = { micron: 0.001, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1000 };
  async function lies3mf(u8) {
    const Z = await auspacken(u8);
    const D = [];
    for (const n of Object.keys(Z).filter(n => /\.model$/i.test(n))) {
      const x = new DOMParser().parseFromString(await Z[n](), "text/xml");
      const f = EINHEIT[x.documentElement.getAttribute("unit") || "millimeter"] || 1;
      for (const m of x.getElementsByTagNameNS("*", "mesh")) {
        const E = [...m.getElementsByTagNameNS("*", "vertex")].map(e =>
          ["x", "y", "z"].map(k => +e.getAttribute(k) * f),
        );
        for (const t of m.getElementsByTagNameNS("*", "triangle"))
          D.push(["v1", "v2", "v3"].map(k => E[+t.getAttribute(k)]));
      }
    }
    return D;
  }

  /* ---------- Aus Dreiecken werden Flächen ---------- */
  function flaechen(D, grad = 28) {
    // Gleiche Ecken zusammenfassen
    const nr = new Map();
    const E = [];
    const groesse = Math.max(1e-6, ...D.flat(2).map(Math.abs));
    const r = groesse * 2e-6;
    const nummer = p => {
      const s = p.map(x => Math.round(x / r) || 0).join();
      if (!nr.has(s)) {
        nr.set(s, E.length);
        E.push(p);
      }
      return nr.get(s);
    };
    const F = [];
    for (const d of D) {
      const L = d.map(nummer);
      if (L[0] == L[1] || L[1] == L[2] || L[2] == L[0]) continue;
      const k = kreuz(minus(E[L[1]], E[L[0]]), minus(E[L[2]], E[L[0]]));
      const l = lang(k);
      if (!l) continue;
      F.push({ L, n: k.map(x => x / l), a: l / 2 });
    }
    // Welche Dreiecke liegen nebeneinander?
    const kante = new Map();
    let offen = 0;
    F.forEach((f, i) =>
      f.L.forEach((a, j) => {
        const b = f.L[(j + 1) % 3];
        const s = a < b ? a * 1e7 + b : b * 1e7 + a;
        if (!kante.has(s)) kante.set(s, []);
        kante.get(s).push(i);
      }),
    );
    const nachbar = F.map(() => []);
    for (const K of kante.values()) {
      if (K.length % 2) offen++;
      if (K.length == 2) (nachbar[K[0]].push(K[1]), nachbar[K[1]].push(K[0]));
    }
    // Vom ersten Dreieck aus weiterlaufen, solange der Knick klein ist
    const cos = Math.cos((grad * Math.PI) / 180);
    const cosEben = Math.cos((0.6 * Math.PI) / 180);
    const gruppe = new Int32Array(F.length).fill(-1);
    const S = [];
    F.forEach((f, i) => {
      if (gruppe[i] >= 0) return;
      const s = { rund: false, i: 0, name: "f" + S.length };
      S.push(s);
      const W = [i];
      gruppe[i] = S.length - 1;
      while (W.length) {
        const a = W.pop();
        for (const b of nachbar[a]) {
          const c = mal(F[a].n, F[b].n);
          if (gruppe[b] >= 0 || c < cos) continue;
          // Eine große ebene Fläche neben einer Rundung bleibt eine eigene Fläche
          if (c < cosEben) s.rund = true;
          gruppe[b] = gruppe[a];
          W.push(b);
        }
      }
    });
    // Ebene Flächen bekommen eine gemeinsame Ebene. Die Zahlen in der Datei sind gerundet, sonst passt nichts zusammen.
    const ebene = S.map(() => ({ n: [0, 0, 0], w: 0, z: 0 }));
    F.forEach((f, i) => {
      const e = ebene[gruppe[i]];
      e.n = e.n.map((x, j) => x + f.n[j] * f.a);
    });
    for (const e of ebene) {
      const l = lang(e.n) || 1;
      e.n = e.n.map(x => x / l);
    }
    F.forEach((f, i) => {
      const e = ebene[gruppe[i]];
      for (const k of f.L) {
        e.w += mal(e.n, E[k]);
        e.z++;
      }
    });
    // Richtung an den Ecken: Mittelwert aller Dreiecke derselben Fläche
    const N = new Map();
    F.forEach((f, i) => {
      if (!S[gruppe[i]].rund) return;
      for (const e of f.L) {
        const s = gruppe[i] * 1e7 + e;
        const n = N.get(s) || [0, 0, 0];
        N.set(
          s,
          n.map((x, j) => x + f.n[j] * f.a),
        );
      }
    });
    const G = F.map((f, i) => {
      const s = S[gruppe[i]];
      const p = f.L.map(e => E[e]);
      const e = ebene[gruppe[i]];
      return {
        p,
        n: s.rund ? f.n : e.n,
        w: s.rund ? mal(f.n, p[0]) : e.w / e.z,
        s,
        N: s.rund
          ? f.L.map(e => {
              const n = N.get(gruppe[i] * 1e7 + e);
              const l = lang(n) || 1;
              return n.map(x => x / l);
            })
          : null,
      };
    });
    return Object.assign(G, { offen });
  }

  async function lies(puffer) {
    const u8 = new Uint8Array(puffer);
    const zip = u8[0] == 0x50 && u8[1] == 0x4b;
    const D = zip ? await lies3mf(u8) : liesStl(u8);
    if (!D.length) throw new Error("leer");
    return { flaechen: flaechen(D), art: zip ? "3mf" : "stl" };
  }

  // Zusammenhängende Körper trennen: Ein Bauteil aus einem Guss ergibt genau einen. Zwei Klötze, die sich nur
  // berühren, sind zwei: An ihrer gemeinsamen Kante treffen sich vier Flächen und nicht zwei.
  function koerper(F) {
    const nr = new Map();
    const nummer = p => {
      const s = p.map(x => Math.round(x * 500) || 0).join();
      if (!nr.has(s)) nr.set(s, nr.size);
      return nr.get(s);
    };
    const wurzel = F.map((_, i) => i);
    const hol = a => {
      while (wurzel[a] != a) a = wurzel[a] = wurzel[wurzel[a]];
      return a;
    };
    const kante = new Map();
    F.forEach((f, i) => {
      const L = f.p.map(nummer);
      L.forEach((a, j) => {
        const b = L[(j + 1) % L.length];
        if (a == b) return;
        const s = a < b ? a * 1e7 + b : b * 1e7 + a;
        if (!kante.has(s)) kante.set(s, []);
        kante.get(s).push(i);
      });
    });
    for (const K of kante.values()) if (K.length == 2) wurzel[hol(K[0])] = hol(K[1]);
    const T = new Map();
    F.forEach((f, i) => {
      const w = hol(i);
      if (!T.has(w)) T.set(w, []);
      T.get(w).push(f);
    });
    return [...T.values()];
  }

  function schreib(F, name = "Modell") {
    const D = [];
    for (const f of F) for (let i = 2; i < f.p.length; i++) D.push([f.n, f.p[0], f.p[i - 1], f.p[i]]);
    const b = new ArrayBuffer(84 + 50 * D.length);
    const v = new DataView(b);
    [...`${name} - Lernwebseite Herr Berglehner`.slice(0, 79)].forEach((c, i) =>
      v.setUint8(i, c.charCodeAt(0) & 127),
    );
    v.setUint32(80, D.length, true);
    D.forEach((d, i) =>
      d.forEach((p, k) => p.forEach((x, j) => v.setFloat32(84 + 50 * i + 12 * k + 4 * j, x, true))),
    );
    return b;
  }

  return { lies, flaechen, koerper, schreib };
})();

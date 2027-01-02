/* GIF-Presse: macht aus einer Folge von Bildern ein animiertes GIF. Kommt ohne Browser aus, tests/trick.js und Pillow prüfen es.

   await GIFBAU.bau({
     b, h          Breite und Höhe in Pixeln
     bilder        [{ d: RGBA-Werte wie aus getImageData().data, cs: so lange steht das Bild, in Hundertstelsekunden }]
     farben        2 bis 256 Farben in der Farbtafel
     streuen       true: Zwischentöne durch gestreute Punkte nachahmen, gut für Fotos
     endlos        true: läuft immer wieder von vorn
     melde(x)      Fortschritt von 0 bis 1 (muss nicht sein)
   })  →  { bytes: Uint8Array, tafel: [[r, g, b], …] }

   Zwei Dinge halten die Datei klein: Alle Bilder teilen sich eine Farbtafel, und von jedem Bild wird nur das Rechteck gespeichert,
   in dem sich etwas geändert hat. Was darin gleich geblieben ist, wird durchsichtig. */
const GIFBAU = (() => {
  /* ---------- Farbtafel: Der Farbraum wird so lange an der längsten Seite geteilt, bis es genug Kästen gibt ---------- */
  function tafel(bilder, n) {
    const H = new Uint32Array(32768);
    const S = new Float64Array(32768 * 3);
    const punkte = bilder.reduce((s, x) => s + x.d.length / 4, 0);
    const sprung = Math.max(1, Math.floor(punkte / 900000)) * 4;
    for (const { d } of bilder)
      for (let i = 0; i < d.length; i += sprung) {
        const k = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3);
        H[k]++;
        S[k * 3] += d[i];
        S[k * 3 + 1] += d[i + 1];
        S[k * 3 + 2] += d[i + 2];
      }
    const alle = [];
    for (let k = 0; k < 32768; k++)
      if (H[k]) alle.push({ n: H[k], f: [S[k * 3] / H[k], S[k * 3 + 1] / H[k], S[k * 3 + 2] / H[k]] });
    const kasten = L => {
      let [weit, achse] = [-1, 0];
      for (let a = 0; a < 3; a++) {
        let [u, o] = [255, 0];
        for (const x of L) {
          if (x.f[a] < u) u = x.f[a];
          if (x.f[a] > o) o = x.f[a];
        }
        const w = (o - u) * [0.9, 1.15, 0.75][a]; // Grün sieht das Auge am genauesten
        if (w > weit) [weit, achse] = [w, a];
      }
      const menge = L.reduce((s, x) => s + x.n, 0);
      return { L, achse, wert: L.length > 1 ? weit * Math.pow(menge, 0.35) : -1 };
    };
    const K = [kasten(alle)];
    while (K.length < n) {
      let g = 0;
      for (let i = 1; i < K.length; i++) if (K[i].wert > K[g].wert) g = i;
      if (K[g].wert <= 0) break;
      const { L, achse } = K[g];
      L.sort((a, b) => a.f[achse] - b.f[achse]);
      const halb = L.reduce((s, x) => s + x.n, 0) / 2;
      let s = 0;
      let m = 0;
      while (m < L.length - 1 && s + L[m].n <= halb) s += L[m++].n;
      m = Math.max(1, m);
      K.splice(g, 1, kasten(L.slice(0, m)), kasten(L.slice(m)));
    }
    return K.map(({ L }) => {
      const m = L.reduce((s, x) => s + x.n, 0);
      return [0, 1, 2].map(a => Math.round(L.reduce((s, x) => s + x.f[a] * x.n, 0) / m));
    });
  }
  // Nächste Farbe der Tafel. Gemerkt wird sie für Gruppen von 8 × 8 × 8 Farben
  function sucher(P) {
    const M = new Int16Array(32768).fill(-1);
    return (r, g, b) => {
      const k = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
      if (M[k] >= 0) return M[k];
      let [best, nr] = [Infinity, 0];
      const [R, G, B] = [(r & 248) + 4, (g & 248) + 4, (b & 248) + 4];
      for (let i = 0; i < P.length; i++) {
        const [x, y, z] = [P[i][0] - R, P[i][1] - G, P[i][2] - B];
        const w = x * x * 0.9 + y * y * 1.3 + z * z * 0.6;
        if (w < best) [best, nr] = [w, i];
      }
      return (M[k] = nr);
    };
  }

  /* ---------- LZW: Was sich wiederholt, bekommt eine kurze Nummer ---------- */
  function lzw(pixel, bits, aus) {
    const CLEAR = 1 << bits;
    const GROSS = 5003;
    const wort = new Int32Array(GROSS).fill(-1);
    const nummer = new Uint16Array(GROSS);
    let [breite, frei] = [bits + 1, CLEAR + 2];
    let [rest, voll] = [0, 0];
    let block = [];
    const byte = b => {
      block.push(b);
      if (block.length == 255) leeren();
    };
    const leeren = () => {
      if (block.length) aus.push(block.length, ...block);
      block = [];
    };
    const schreib = c => {
      rest |= c << voll;
      voll += breite;
      while (voll >= 8) {
        byte(rest & 255);
        rest >>>= 8;
        voll -= 8;
      }
    };
    aus.push(bits);
    schreib(CLEAR);
    let vorn = pixel[0];
    for (let i = 1; i < pixel.length; i++) {
      const p = pixel[i];
      const k = (p << 12) | vorn;
      let j = ((p << 4) ^ vorn) % GROSS;
      while (wort[j] >= 0 && wort[j] != k) j = (j + 1) % GROSS;
      if (wort[j] == k) {
        vorn = nummer[j];
        continue;
      }
      schreib(vorn);
      vorn = p;
      if (frei < 4096) {
        // Die Bitzahl wächst erst, wenn die neue Nummer nicht mehr hineinpasst
        if (frei == 1 << breite && breite < 12) breite++;
        wort[j] = k;
        nummer[j] = frei++;
      } else {
        schreib(CLEAR);
        wort.fill(-1);
        [breite, frei] = [bits + 1, CLEAR + 2];
      }
    }
    schreib(vorn);
    if (frei == 1 << breite && breite < 12) breite++;
    schreib(CLEAR + 1);
    if (voll > 0) byte(rest & 255);
    leeren();
    aus.push(0);
  }

  const pause = () => new Promise(r => setTimeout(r));
  async function bau({ b, h, bilder, farben = 256, streuen = false, endlos = true, melde = () => {} }) {
    const n = Math.max(2, Math.min(255, farben)); // eine Nummer bleibt für „durchsichtig“ frei
    const P = tafel(bilder, n);
    const KLAR = P.length;
    const bits = Math.max(2, Math.ceil(Math.log2(P.length + 1)));
    const nah = sucher(P);
    const aus = [];
    const zwei = x => aus.push(x & 255, (x >> 8) & 255);
    const text = t => aus.push(...[...t].map(c => c.charCodeAt(0)));
    text("GIF89a");
    zwei(b);
    zwei(h);
    aus.push(0x80 | 0x70 | (bits - 1), 0, 0);
    for (let i = 0; i < 1 << bits; i++) aus.push(...(P[i] || [0, 0, 0]));
    if (endlos) {
      aus.push(0x21, 0xff, 11);
      text("NETSCAPE2.0");
      aus.push(3, 1, 0, 0, 0);
    }
    const da = new Uint8Array(b * h); // was gerade zu sehen ist, als Nummern der Tafel
    let alt = null;
    let t0 = Date.now();
    for (let z = 0; z < bilder.length; z++) {
      const { d, cs } = bilder[z];
      const neu = new Uint8Array(b * h);
      let [x0, y0, x1, y1] = [b, h, -1, -1];
      const gleich = i =>
        alt &&
        Math.abs(d[i] - alt[i]) + Math.abs(d[i + 1] - alt[i + 1]) + Math.abs(d[i + 2] - alt[i + 2]) < 9;
      // Gestreut wird nach Floyd und Steinberg: Der Fehler eines Punkts geht an seine Nachbarn
      let [E, F] = [new Float32Array((b + 2) * 3), new Float32Array((b + 2) * 3)];
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < b; x++) {
          const i = (y * b + x) * 4;
          const j = y * b + x;
          if (gleich(i)) {
            neu[j] = KLAR;
            continue;
          }
          let k;
          if (streuen) {
            const e = (x + 1) * 3;
            const f = [0, 1, 2].map(a => Math.max(0, Math.min(255, d[i + a] + E[e + a] * 0.85)));
            k = nah(f[0], f[1], f[2]);
            for (let a = 0; a < 3; a++) {
              const q = (f[a] - P[k][a]) / 16;
              E[e + 3 + a] += q * 7;
              F[e - 3 + a] += q * 3;
              F[e + a] += q * 5;
              F[e + 3 + a] += q;
            }
          } else k = nah(d[i], d[i + 1], d[i + 2]);
          if (alt && da[j] == k) {
            neu[j] = KLAR;
            continue;
          }
          neu[j] = da[j] = k;
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
        [E, F] = [F, E];
        F.fill(0);
      }
      if (x1 < 0) [x0, y0, x1, y1] = [0, 0, 0, 0]; // nichts hat sich geändert
      const [w, v] = [x1 - x0 + 1, y1 - y0 + 1];
      aus.push(0x21, 0xf9, 4, 0x04 | (alt ? 1 : 0));
      zwei(Math.max(2, Math.round(cs)));
      aus.push(KLAR, 0);
      aus.push(0x2c);
      [x0, y0, w, v].forEach(zwei);
      aus.push(0);
      const teil = new Uint8Array(w * v);
      for (let y = 0; y < v; y++) teil.set(neu.subarray((y + y0) * b + x0, (y + y0) * b + x0 + w), y * w);
      lzw(teil, bits, aus);
      alt = d;
      melde((z + 1) / bilder.length);
      if (Date.now() - t0 > 30) {
        await pause();
        t0 = Date.now();
      }
    }
    aus.push(0x3b);
    return { bytes: Uint8Array.from(aus), tafel: P };
  }
  return { bau, tafel };
})();
if (typeof module != "undefined") module.exports = GIFBAU;

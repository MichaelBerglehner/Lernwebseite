/* ZIP-Dateien schreiben und lesen, ohne Verdichtung. Fotos sind als JPG schon klein, da spart Packen nichts mehr.
   Für die Projektdateien (.trick) und die Einzelbilder aus dem Trickstudio. Kommt ohne Browser aus, tests/trick.js prüft es.

   ZIPBAU.packe([{ name, daten: Uint8Array }])   → Liste von Uint8Array, daraus macht new Blob(liste) die Datei
   ZIPBAU.lies(Uint8Array)                       → { Name: Uint8Array }, Fehler bei einer kaputten Datei */
const ZIPBAU = (() => {
  const T = new Uint32Array(256).map((_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n;
  });
  const crc = U => {
    let c = -1;
    for (let i = 0; i < U.length; i++) c = T[(c ^ U[i]) & 255] ^ (c >>> 8);
    return (c ^ -1) >>> 0;
  };
  // Felder hintereinander: [Länge in Bytes, Wert]
  const felder = L => {
    const n = L.reduce((s, [b]) => s + b, 0);
    const d = new DataView(new ArrayBuffer(n));
    let o = 0;
    for (const [b, w] of L) {
      if (b == 2) d.setUint16(o, w, true);
      else d.setUint32(o, w, true);
      o += b;
    }
    return new Uint8Array(d.buffer);
  };
  const jetzt = () => {
    const z = new Date();
    return [
      (z.getHours() << 11) | (z.getMinutes() << 5) | (z.getSeconds() >> 1),
      (Math.max(0, z.getFullYear() - 1980) << 9) | ((z.getMonth() + 1) << 5) | z.getDate(),
    ];
  };
  function packe(D) {
    const aus = [];
    const inhalt = [];
    const [uhr, tag] = jetzt();
    let ort = 0;
    for (const { name, daten } of D) {
      const N = new TextEncoder().encode(name);
      const gemein = [
        [2, 20],
        [2, 0x0800], // Namen in UTF-8
        [2, 0],
        [2, uhr],
        [2, tag],
        [4, crc(daten)],
        [4, daten.length],
        [4, daten.length],
        [2, N.length],
        [2, 0],
      ];
      const kopf = felder([[4, 0x04034b50], ...gemein]);
      aus.push(kopf, N, daten);
      inhalt.push(felder([[4, 0x02014b50], [2, 20], ...gemein, [2, 0], [2, 0], [2, 0], [4, 0], [4, ort]]), N); // prettier-ignore
      ort += kopf.length + N.length + daten.length;
    }
    const lang = inhalt.reduce((s, x) => s + x.length, 0);
    return [...aus, ...inhalt, felder([[4, 0x06054b50], [2, 0], [2, 0], [2, D.length], [2, D.length], [4, lang], [4, ort], [2, 0]])]; // prettier-ignore
  }
  function lies(U) {
    const d = new DataView(U.buffer, U.byteOffset, U.byteLength);
    let e = U.length - 22;
    while (e >= 0 && d.getUint32(e, true) != 0x06054b50) e--;
    if (e < 0) throw new Error("kein ZIP");
    const aus = {};
    let o = d.getUint32(e + 16, true);
    for (let i = d.getUint16(e + 10, true); i; i--) {
      if (d.getUint32(o, true) != 0x02014b50) throw new Error("Verzeichnis kaputt");
      const [art, lang, n, x, k] = [10, 24, 28, 30, 32].map((s, j) => (j == 1 ? d.getUint32(o + s, true) : d.getUint16(o + s, true))); // prettier-ignore
      const name = new TextDecoder().decode(U.subarray(o + 46, o + 46 + n));
      const ab = d.getUint32(o + 42, true);
      if (art) throw new Error("verdichtet: " + name);
      const von = ab + 30 + d.getUint16(ab + 26, true) + d.getUint16(ab + 28, true);
      if (von + lang > U.length) throw new Error("abgeschnitten: " + name);
      aus[name] = U.subarray(von, von + lang);
      o += 46 + n + x + k;
    }
    return aus;
  }
  return { packe, lies, crc };
})();
if (typeof module != "undefined") module.exports = ZIPBAU;

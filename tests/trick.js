/* Rechnet das Trickstudio und die Zahlen aus Modul 2.8.2 ohne Browser nach: node tests/trick.js
   Zwischenbilder, Übergänge, Schneiden, GIF (mit einem eigenen Leser), ZIP, Werke für die Spiele, Klänge und Rechnungen in den Texten */
const fs = require("fs"),
  vm = require("vm"),
  path = require("path");
const ORT = path.join(__dirname, "..");
const hol = f => fs.readFileSync(path.join(ORT, f), "utf8");
const da = f => fs.existsSync(path.join(ORT, f));
const K = vm.createContext({ console, Uint8Array, Uint8ClampedArray, TextEncoder, TextDecoder, DataView, ArrayBuffer, setTimeout }); // prettier-ignore
K.globalThis = K;
const lade = f => vm.runInContext(hol(f), K, { filename: f });
["tween", "puppen", "gif", "zip", "kern", "buchstaben"].forEach(f => lade(`js/trick/${f}.js`));
vm.runInContext("const THEMEN = { i282: {} };", K);
["werke-2-8-2.js", "modul-2-8-2.js", "modul-2-8-2-vektor.js"].forEach(f => lade("inhalte/informatik/" + f));
const [TWEEN, TRICK, GIFBAU, ZIPBAU, WERKE, M] = ["TWEEN", "TRICK", "GIFBAU", "ZIPBAU", "WERKE282", "THEMEN.i282.kapitel"].map(x => vm.runInContext(x, K)); // prettier-ignore

let [gut, fehler] = [0, 0];
const ok = (was, x, zusatz = "") => {
  if (x) return gut++;
  fehler++;
  console.log(`FEHLER ${was} ${zusatz}`);
};
const ist = (was, a, b) => ok(was, JSON.stringify(a) === JSON.stringify(b), `\n   ist:  ${JSON.stringify(a)?.slice(0, 600)}\n   soll: ${JSON.stringify(b)?.slice(0, 600)}`); // prettier-ignore
const nah = (was, a, b, wie = 0.01) => ok(was, Math.abs(a - b) <= wie, `${a} statt ${b}`);
// Immer derselbe Zufall
let saat = 282;
const zufall = n => Math.floor(((saat = (saat * 16807) % 2147483647) / 2147483647) * n);

// ---------- Übergänge ----------
{
  const z = (n, u) => TWEEN.zug(n, u);
  for (const n of Object.keys(TWEEN.ZUEGE)) {
    nah(n + " beginnt bei 0", z(n, 0), 0);
    nah(n + " endet bei 1", z(n, 1), 1);
  }
  for (let u = 0; u <= 1.001; u += 0.05) {
    nah("gleich " + u, z("gleich", u), u, 1e-3);
    nah("los ist freier Fall, s = t² bei " + u, z("los", u), u * u, 2e-3);
    nah("stopp ist die Umkehrung bei " + u, z("stopp", u), 1 - (1 - u) ** 2, 2e-3);
    nah("weich ist vorn wie hinten bei " + u, z("weich", u) + z("weich", 1 - u), 1, 2e-3);
    ok("halt bleibt stehen bei " + u, u >= 1 || z("halt", u) === 0);
  }
  const F = Array.from({ length: 101 }, (_, i) => z("feder", i / 100));
  ok("feder schießt über das Ziel hinaus", Math.max(...F) > 1.03 && Math.min(...F) > -0.01, Math.max(...F));
}

// ---------- Zwischenwerte ----------
{
  const W = TWEEN.werk({
    dauer: 4,
    ebenen: [
      { n: "A", keys: [{ x: 100, y: 400, c: "#000000", d: 1 }, { t: 2, x: 300, y: 400, w: 360, b: 2, c: "#ffffff", d: 0 }, { t: 3, z: "halt" }, { t: 4, x: 500 }] }, // prettier-ignore
      {
        n: "Bogen",
        keys: [
          { x: 100, y: 400, g: [0, -200] },
          { t: 1, x: 300 },
        ],
      },
    ],
  });
  const [A, E] = W.ebenen;
  const w = t => TWEEN.wert(A, t);
  ist("Schlüsselbild 1", [w(0).x, w(0).y, w(0).b], [100, 400, 1]);
  ist("genau in der Mitte", [w(1).x, w(1).w, w(1).b, w(1).d], [200, 180, 1.5, 0.5]);
  ist("Grau liegt zwischen Schwarz und Weiß", w(1).c, "#808080");
  ist("zwei gleiche Schlüsselbilder: Stillstand", [w(2).x, w(2.5).x, w(3).x], [300, 300, 300]);
  ist("halt: steht bis zum nächsten Schlüsselbild", [w(3.9).x, w(4).x], [300, 500]);
  ist("danach bleibt alles, wie es war", w(9).x, 500);
  nah("Bogen: in der Mitte 200 höher", TWEEN.wert(E, 0.5).y, 200, 0.5);
  nah("Bogen: am Ende am Ziel", TWEEN.wert(E, 1).y, 400, 0.5);
  // Bei gleichmäßigem Übergang sind alle Schritte gleich lang
  const X = Array.from({ length: 11 }, (_, i) => w(i * 0.2).x);
  ok(
    "gleichmäßig: lauter Schritte von 20",
    X.slice(1).every((x, i) => Math.abs(x - X[i] - 20) < 0.01),
    X,
  );
}

// ---------- Alle Werke: keine kaputten Zahlen, als SVG lesbar, Länge stimmt ----------
{
  const offen = t => {
    // Jedes Element wird wieder geschlossen, und zwar in der richtigen Reihenfolge
    const S = [];
    for (const [, zu, n, , selbst] of t
      .replace(/<\?.*?\?>/g, "")
      .matchAll(/<(\/?)([a-zA-Z]+)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g))
      // prettier-ignore
      if (zu) {
        if (S.pop() != n) return n;
      } else if (!selbst) S.push(n);
    return S.join();
  };
  for (const [n, roh] of Object.entries(WERKE)) {
    if (!roh?.ebenen) continue;
    const W = TWEEN.werk(roh);
    const T = Array.from({ length: 13 }, (_, i) => TWEEN.svg(W, (W.dauer * i) / 12));
    ok(n + ": keine kaputten Zahlen", !T.some(t => /NaN|undefined|Infinity/.test(t)));
    ok(n + ": etwas bewegt sich", new Set(T).size > 1);
    for (const o of [{}, { takt: 6 }]) {
      const f = TWEEN.film(W, o);
      ok(`${n}: Film ${JSON.stringify(o)} ist vollständig`, !/NaN|undefined|Infinity/.test(f) && f.includes("<animate") && !offen(f), offen(f)); // prettier-ignore
    }
    ok(n + ": letztes Schlüsselbild liegt im Film", W.ebenen.every(E => E.keys.every(k => k.t <= W.dauer + 1e-6)), W.dauer); // prettier-ignore
  }
  // Der Bewegungszyklus: erste und letzte Haltung sind gleich, sonst ruckt es
  const S = WERKE.SCHRITTE;
  ok(
    "vier verschiedene Schritte",
    new Set(Object.values(S).map(x => JSON.stringify(x))).size == 4,
    Object.keys(S),
  );
  const [a, b] = [S.kontakt, S.kontakt2];
  ist("Schritt 3 ist Schritt 1 mit vertauschten Beinen", [a.bL, a.bR], [b.bR, b.bL]);
}

// ---------- Schneiden: zufällige Filme, mit eigenem Rechenweg verglichen ----------
{
  for (let n = 0; n < 400; n++) {
    const L = Array.from({ length: 1 + zufall(9) }, (_, i) => ({ f: "f" + i, h: 1 + zufall(4) }));
    const a = zufall(L.length);
    const b = a + zufall(L.length - a);
    const N = X => X.map(x => x.f).join(" ");
    const [vorn, mitte, hinten] = [L.slice(0, a), L.slice(a, b + 1), L.slice(b + 1)];
    const soll = {
      kopieren: [...vorn, ...mitte, ...mitte, ...hinten],
      zurueck: [...vorn, ...mitte, ...mitte.slice(0, -1).reverse(), ...hinten],
      drehen: [...vorn, ...[...mitte].reverse(), ...hinten],
      loeschen: [...vorn, ...hinten],
    };
    const vorher = JSON.stringify(L);
    for (const [k, S] of Object.entries(soll)) {
      const [R, u, v] = TRICK.AENDERN[k](L, a, b);
      if (N(R) != N(S)) ok(`${k} ${a} bis ${b}`, false, N(R) + " statt " + N(S));
      else gut++;
      if (R.length && (u < 0 || v >= R.length || u > v)) ok(`${k}: Auswahl im Film`, false, [u, v, R.length]);
    }
    for (const k of ["vor", "nach"]) ok(k + ": kein Bild geht verloren", N(TRICK.AENDERN[k](L, a, b)[0]).split(" ").sort().join() == N(L).split(" ").sort().join()); // prettier-ignore
    const [l, k] = ["laenger", "kuerzer"].map(k => TRICK.AENDERN[k](L, a, b)[0]);
    ok("länger und kürzer: um einen Takt", l.every((x, i) => x.h == L[i].h + (i >= a && i <= b)) && k.every((x, i) => x.h == Math.max(1, L[i].h - (i >= a && i <= b)))); // prettier-ignore
    ok("Das Original bleibt unverändert", JSON.stringify(L) == vorher);
    // Welches Bild ist wann dran?
    const F = { fps: 6 + zufall(20), bilder: L };
    const folge = L.flatMap((x, i) => Array(x.h).fill(i));
    ok("bei(t) trifft jeden Takt", folge.every((i, t) => TRICK.bei(F, (t + 0.5) / F.fps) == i && TRICK.bei(F, t / F.fps) == i)); // prettier-ignore
    nah("Dauer", TRICK.dauer(F), folge.length / F.fps, 1e-9);
    const cs = TRICK.hundertstel(L.map(x => x.h), F.fps); // prettier-ignore
    nah(
      "GIF-Zeiten ergeben zusammen die Dauer",
      cs.reduce((s, x) => s + x, 0),
      (folge.length / F.fps) * 100,
      0.51,
    );
  }
}

// ---------- GIF: mit einem eigenen Leser wieder auspacken ----------
function liesGif(U) {
  const t = (i, n) => String.fromCharCode(...U.slice(i, i + n));
  const zwei = i => U[i] | (U[i + 1] << 8);
  const g = { kopf: t(0, 6), b: zwei(6), h: zwei(8), bilder: [], endlos: false };
  let p = 13;
  const farben = n => Array.from({ length: n }, (_, i) => [U[p + i * 3], U[p + i * 3 + 1], U[p + i * 3 + 2]]);
  let T = [];
  if (U[10] & 128) {
    T = farben(2 << (U[10] & 7));
    p += T.length * 3;
  }
  const teile = () => {
    const A = [];
    while (U[p]) {
      A.push(...U.slice(p + 1, p + 1 + U[p]));
      p += U[p] + 1;
    }
    p++;
    return A;
  };
  let flaeche = Array(g.b * g.h).fill(null);
  let gce = { cs: 0, durch: -1, weg: 0 };
  while (U[p] != 0x3b) {
    if (p >= U.length) throw new Error("kein Ende");
    if (U[p] == 0x21) {
      const art = U[p + 1];
      p += 2;
      if (art == 0xff && t(p + 1, 11) == "NETSCAPE2.0") g.endlos = zwei(p + 14) == 0;
      if (art == 0xf9)
        gce = { cs: zwei(p + 2), durch: U[p + 1] & 1 ? U[p + 4] : -1, weg: (U[p + 1] >> 2) & 7 };
      teile();
    } else if (U[p] == 0x2c) {
      const [x, y, b, h, m] = [zwei(p + 1), zwei(p + 3), zwei(p + 5), zwei(p + 7), U[p + 9]];
      p += 10;
      if (m & 128) throw new Error("eigene Farbtafel nicht erwartet");
      if (x + b > g.b || y + h > g.h) throw new Error("Bild ragt hinaus");
      const klein = U[p++];
      const D = teile();
      // LZW auspacken
      const [leer, ende] = [1 << klein, (1 << klein) + 1];
      let [W, breite, bits, n, i, alt] = [[], klein + 1, 0, 0, 0, null];
      const neu = () => {
        W = Array.from({ length: leer }, (_, k) => [k]);
        W.push([], []);
        breite = klein + 1;
        alt = null;
      };
      neu();
      const aus = [];
      for (;;) {
        while (n < breite) {
          if (i >= D.length) throw new Error("LZW zu kurz");
          bits |= D[i++] << n;
          n += 8;
        }
        const c = bits & ((1 << breite) - 1);
        bits >>>= breite;
        n -= breite;
        if (c == leer) {
          neu();
          continue;
        }
        if (c == ende) break;
        const w = c < W.length ? W[c] : alt && c == W.length ? [...alt, alt[0]] : null;
        if (!w) throw new Error("LZW kaputt");
        for (const q of w) aus.push(q);
        if (alt && W.length < 4096) {
          W.push([...alt, w[0]]);
          if (W.length == 1 << breite && breite < 12) breite++;
        }
        alt = w;
      }
      if (aus.length != b * h) throw new Error(`${aus.length} statt ${b * h} Pixel`);
      aus.forEach((c, j) => c != gce.durch && (flaeche[(y + Math.floor(j / b)) * g.b + x + (j % b)] = T[c]));
      g.bilder.push({ cs: gce.cs, P: flaeche.slice() });
      if (gce.weg > 1) throw new Error("Aufräumen nicht erwartet");
    } else throw new Error("unbekannter Block " + U[p]);
  }
  return g;
}
const gif = async () => {
  let n = 0;
  for (const [b, h] of [
    [1, 1],
    [3, 2],
    [40, 30],
    [97, 61],
  ])
    // prettier-ignore
    for (const farben of [2, 7, 32, 256])
      for (const art of ["flach", "verlauf", "rauschen"]) {
        const bilder = Array.from({ length: 4 }, (_, z) => {
          const d = new Uint8ClampedArray(b * h * 4);
          for (let i = 0; i < b * h; i++) {
            const [x, y] = [i % b, Math.floor(i / b)];
            const f = art == "flach" ? (Math.hypot(x - 8 - z * 6, y - h / 2) < 6 ? [220, 50, 40] : [190, 225, 245]) : art == "verlauf" ? [(x * 255) / b, (y * 255) / h, 90 + z * 20] : [zufall(256), zufall(256), zufall(256)]; // prettier-ignore
            d.set([...f, 255], i * 4);
          }
          return { d, cs: 5 + z };
        });
        const was = `GIF ${b} × ${h}, ${farben} Farben, ${art}`;
        try {
          const r = await GIFBAU.bau({ b, h, bilder, farben, streuen: false });
          const g = liesGif(r.bytes);
          n++;
          ok(was + ": Kopf", g.kopf == "GIF89a" && g.b == b && g.h == h && g.endlos);
          ok(was + ": höchstens so viele Farben", r.tafel.length <= farben, r.tafel.length);
          // Gleiche Bilder dürfen zusammengefasst sein, die Zeit muss trotzdem stimmen
          ist(was + ": Zeit", g.bilder.reduce((s, x) => s + x.cs, 0), 5 + 6 + 7 + 8);
          // Jedes Pixel bekommt eine Farbe, die fast so gut passt wie die beste in der Tafel
          let [t, schlecht] = [0, 0];
          // Das Auge sieht Grün am genauesten, deshalb zählt Grün mehr (wie in gif.js)
          const ab = (p, q) => Math.sqrt((p[0] - q[0]) ** 2 * 0.9 + (p[1] - q[1]) ** 2 * 1.3 + (p[2] - q[2]) ** 2 * 0.6);
          bilder.forEach((x, z) => {
            let u = 0;
            const G = g.bilder.find(y => (u += y.cs) > t);
            t += x.cs;
            for (let i = 0; i < b * h; i += 1 + Math.floor((b * h) / 300)) {
              const soll = [x.d[i * 4], x.d[i * 4 + 1], x.d[i * 4 + 2]];
              const beste = Math.min(...r.tafel.map(f => ab(f, soll)));
              if (!G.P[i] || ab(G.P[i], soll) > beste + 20) schlecht++;
            }
            if (art == "flach" && !z && farben > 2) ok(was + ": Farben fast genau", ab(G.P[0], [190, 225, 245]) < 6, G.P[0]); // prettier-ignore
          });
          ok(was + ": Bild stimmt", !schlecht, schlecht + " Pixel falsch");
        } catch (e) {
          ok(was, false, e.message);
        }
      }
  ok("48 GIFs gelesen", n == 48, n);
};

// ---------- ZIP ----------
{
  const T = t => new TextEncoder().encode(t);
  const D = [{ name: "projekt.json", daten: T('{"ä": 1}') }, { name: "bilder/0001.jpg", daten: Uint8Array.from({ length: 5000 }, () => zufall(256)) }, { name: "leer.txt", daten: T("") }, { name: "zahlen", daten: T("123456789") }]; // prettier-ignore
  const Z = Uint8Array.from(ZIPBAU.packe(D).flatMap(x => [...x]));
  const R = ZIPBAU.lies(Z);
  ok(
    "ZIP hin und zurück",
    D.every(x => Buffer.compare(Buffer.from(R[x.name]), Buffer.from(x.daten)) == 0),
  );
  // Prüfsumme von „123456789“ ist bei CRC-32 immer cbf43926
  const hex = Buffer.from(Z).toString("hex");
  ok("Prüfsumme nach der Norm", hex.includes("2639f4cb"));
  const kaputt = f => {
    try {
      f();
      return false;
    } catch (e) {
      return true;
    }
  };
  ok(
    "Datei ohne Ende wird bemerkt",
    kaputt(() => ZIPBAU.lies(Z.slice(0, Z.length - 30))),
  );
  ok(
    "Irgendeine Datei ist kein ZIP",
    kaputt(() => ZIPBAU.lies(T("Hallo, ich bin ein Aufsatz."))),
  );
  ok(
    "Leere Datei ist kein ZIP",
    kaputt(() => ZIPBAU.lies(new Uint8Array(0))),
  );
  const krumm = Z.slice();
  krumm[60] ^= 255;
  ok("Ein gekipptes Byte stürzt nicht ab", (kaputt(() => ZIPBAU.lies(krumm)), true));
}

// ---------- Klänge und Bilder sind da ----------
{
  const regal = hol("js/trick/kern.js").match(/const REGAL = \{[\s\S]*?\n  \};/)[0];
  const q = [...regal.matchAll(/\["([\w-]+)", "([^"]+)"/g)];
  ok("Regal gefunden", q.length > 15, q.length);
  q.forEach(([, f]) => ok("Klang " + f, da(`medien/film/${f}.mp3`)));
  const T = hol("inhalte/informatik/modul-2-8-2.js") + hol("inhalte/informatik/modul-2-8-2-vektor.js");
  const orte = { B: T.match(/const B = "([^"]+)"/)?.[1], F: T.match(/const F = "([^"]+)"/)?.[1] };
  const alle = new Set([...T.matchAll(/\b([BF]) \+ "([\w.-]+\.svg)"/g)].map(x => orte[x[1]] + x[2]));
  for (const x of T.matchAll(/"((?:bilder|arbeitsblaetter|medien)\/[\w./-]+\.\w+)"/g)) alle.add(x[1]);
  ok("viele Bilder gefunden", alle.size > 30, alle.size);
  alle.forEach(f => ok("Bild " + f, da(f)));
}

// ---------- Jede Rechnung in den Texten nachrechnen: 24 × 60 × 90 = 129 600 ----------
{
  const texte = [];
  const sammle = (x, wo) => {
    if (typeof x == "string") texte.push([x, wo]);
    else if (x && typeof x == "object") for (const k of Object.keys(x)) sammle(x[k], wo);
  };
  M.forEach((k, i) => k.schritte.forEach((s, j) => sammle(s, `${i + 1}/${j + 1}`)));
  texte.push([hol("erzeuger/blaetter-2-8-2.py"), "Spickzettel"]);
  const zahl = t => +t.replace(/<[^>]+>/g, "").replace(/(\d)[ .](?=\d{3}\b)/g, "$1").replace(",", "."); // prettier-ignore
  const Z =
    "(?:<b>)?\\d+(?:[ .]\\d{3})*(?:,\\d+)?(?:</b>)?(?: ?(?:s|Bilder|Sekunden|Fotos|Takte|Byte|kB|cm|Minuten|fps))?";
  const R = new RegExp(`${Z}(?: ?[×·:+−] ?${Z})+ ?= ?(?:nur |etwa )?${Z}`, "g");
  let n = 0;
  for (const [t, wo] of texte)
    for (const [r] of t.matchAll(R)) {
      const [links, rechts] = r.split("=");
      const W = [...links.matchAll(/\d+(?:[ .]\d{3})*(?:,\d+)?/g)].map(x => zahl(x[0]));
      const O = [...links.matchAll(/[×·:+−]/g)].map(x => x[0]);
      if (W.length != O.length + 1) continue;
      // Punkt vor Strich
      const P = [W[0]];
      const S = [];
      O.forEach((o, i) => (/[×·:]/.test(o) ? P.push(o == ":" ? P.pop() / W[i + 1] : P.pop() * W[i + 1]) : (S.push(o), P.push(W[i + 1])))); // prettier-ignore
      const soll = P.slice(1).reduce((a, x, i) => (S[i] == "+" ? a + x : a - x), P[0]);
      const ist = zahl(rechts.match(/\d+(?:[ .]\d{3})*(?:,\d+)?/)[0]);
      nah(`${wo}: ${r}`, ist, soll, /≈|etwa/.test(r) ? soll * 0.05 : 0.006);
      n++;
    }
  ok("mindestens zehn Rechnungen gefunden", n >= 10, n);
}

// ---------- Zahlen, die in Aufgaben stecken ----------
{
  const schritt = (k, n) => M[k - 1].schritte[n - 1];
  const frage = (k, n, i) => schritt(k, n).aufgaben[i];
  ist("1/4: Bilder = Bildrate mal Sekunden", frage(1, 4, 0)[1], String(12 * 20));
  ist("1/4: Blätter durch Bildrate", frage(1, 4, 1)[1], String(60 / 12));
  ok(
    "1/4: Annis Film",
    frage(1, 4, 2)[1]
      .split("~")
      .includes(String(24 * 60 * 90)),
  );
  // 9/4: zwei Sekunden mit 25 Bildern, drei davon selbst gemacht
  const z = schritt(9, 4).ziele.find(x => x.antwort);
  ok("9/4: 50 Bilder, 3 sind Schlüsselbilder", z.antwort.includes(String(2 * 25 - 3)));
  // Die Marken des springenden Balls liegen auf einer Parabel, oben eng und unten weit
  const B = schritt(2, 4).daten.marken;
  const d = B.slice(1).map((p, i) => Math.hypot(p[0] - B[i][0], p[1] - B[i][1]));
  ok("2/4: oben eng, unten weit", d[0] > d[1] && d[1] > d[2] && d[2] > d[3] && Math.abs(d[0] - d[7]) < 2, d.map(Math.round)); // prettier-ignore
  for (const k of M) {
    const min = k.schritte.filter(s => !s.zusatz).reduce((s, x) => s + (x.min || 0), 0);
    ok(`${k.titel}: 40 bis 45 Minuten`, min >= 40 && min <= 45, min);
  }
  ist("14 Stunden", M.length, 14);
}

gif().then(() => {
  console.log(`${gut} gut, ${fehler} Fehler`);
  process.exit(fehler ? 1 : 0);
});

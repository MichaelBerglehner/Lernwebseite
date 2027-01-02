/* Prüft js/mathe/geo.js: Schnittpunkte, Dreiecke und Vierecke aus Bestimmungsstücken. Start: node tests/mathe-geo.js */
const GEO = require("../js/mathe/geo.js");
let n = 0;
let fehler = 0;
const pruef = (was, ok) => {
  n++;
  if (!ok) {
    fehler++;
    console.log("FEHLER", was);
  }
};
const nah = (a, b, e = 1e-6) => Math.abs(a - b) < e;

// Bekannte Dreiecke
const d345 = GEO.dreiecke({ a: 3, b: 4, c: 5 });
pruef("3-4-5", d345.satz == "SSS" && d345.D.length == 1 && nah(d345.D[0].γ, 90));
pruef("flach", GEO.dreiecke({ a: 3, b: 5, c: 8 }).D.length == 0);
pruef("zu kurz", GEO.dreiecke({ a: 1, b: 2, c: 5 }).D.length == 0);
pruef("WWW", GEO.dreiecke({ α: 50, β: 60, γ: 70 }).viele);
pruef("WWW falsch", !GEO.dreiecke({ α: 50, β: 60, γ: 80 }).viele);
pruef("zu wenig", GEO.dreiecke({ a: 5, β: 60 }).viele);
pruef("190 Grad", GEO.dreiecke({ c: 5, α: 100, β: 90 }).D.length == 0);
// Arbeitsheft S. 28, Nr. 2: nein, ja, nein, ja, nein
const S28 = [
  [{ a: 5, b: 6, α: 60 }, 0],
  [{ b: 6, c: 8, γ: 73 }, 1],
  [{ b: 4, c: 3, γ: 97 }, 0],
  [{ a: 9, c: 7, α: 45 }, 1],
  [{ b: 5, c: 8, β: 83 }, 0],
];
S28.forEach(([s, soll]) => pruef(JSON.stringify(s), GEO.dreiecke(s).D.length == soll));
pruef("zwei Lösungen", GEO.dreiecke({ a: 4, c: 6, α: 35 }).D.length == 2);
pruef("rechter Winkel, eine", GEO.dreiecke({ a: 3, c: 6, α: 30 }).D.length == 1);

// Zufällige Dreiecke: aus je drei Stücken muss dasselbe Dreieck wieder herauskommen
const S = ["a", "b", "c"];
const W = ["α", "β", "γ"];
const SAETZE = {};
for (let i = 0; i < 4000; i++) {
  const a = 2 + Math.random() * 8;
  const b = 2 + Math.random() * 8;
  const w = 15 + Math.random() * 140;
  const d = GEO.dreiecke({ a, b, γ: w }).D[0];
  pruef("Winkelsumme", nah(d.α + d.β + d.γ, 180));
  const alle = [...S, ...W];
  const k = alle.sort(() => Math.random() - 0.5).slice(0, 3);
  const r = GEO.dreiecke(Object.fromEntries(k.map(x => [x, d[x]])));
  SAETZE[r.satz] = (SAETZE[r.satz] || 0) + 1;
  if (r.satz == "WWW") pruef("viele", r.viele);
  else {
    pruef(
      r.satz + k,
      r.D.some(x => alle.every(y => nah(x[y], d[y], 1e-4))),
    );
    pruef("eindeutig " + r.satz, r.satz == "SSW" ? r.D.length <= 2 : r.D.length == 1);
  }
  // Ecken gegen den Uhrzeigersinn, Seiten stimmen
  S.forEach(u => {
    const E = GEO.ecken(d, u);
    const { A, B, C } = E;
    pruef("Seite a", nah(GEO.weit(B, C), d.a) && nah(GEO.weit(A, C), d.b) && nah(GEO.weit(A, B), d.c));
    const um = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
    pruef("Umlauf", um > 0);
    pruef("Winkel", nah(GEO.winkel(A, B, C), d.α) && nah(GEO.winkel(C, A, B), d.γ));
  });
  // Schnittpunkte: Kreis um A mit b und um B mit a treffen sich in C
  const { A, B, C } = GEO.ecken(d, "c");
  const P = GEO.kreise(A, d.b, B, d.a);
  pruef("Kreise", P.length == 2 && GEO.weit(P[0], C) < 1e-6 && GEO.weit(P[1], GEO.spiegel(C, A, B)) < 1e-6);
  const Q = GEO.kreisGerade(B, d.a, A, C);
  pruef(
    "Kreis und Gerade",
    Q.some(q => GEO.weit(q, C) < 1e-6),
  );
  const X = GEO.geraden(A, GEO.ab(A, d.α, 1), B, GEO.ab(B, 180 - d.β, 1));
  pruef("Geraden", GEO.weit(X, C) < 1e-6);
}
/* ---------- Vierecke ---------- */
const ALLE4 = ["a", "b", "c", "d", "e", "f", "α", "β", "γ", "δ"];
const nur = (m, K) => Object.fromEntries([...K].map(k => [k, m[k]]));
const gleich = (E, F) => {
  const [x, y] = [GEO.stuecke(E), GEO.stuecke(F)];
  return ALLE4.every(k => nah(x[k], y[k], 1e-4));
};
const arten = L => GEO.arten(Object.fromEntries(["A", "B", "C", "D"].map((X, i) => [X, L[i]]))).join();
pruef(
  "Quadrat auf der Ecke",
  arten([
    [0, -2],
    [2, 0],
    [0, 2],
    [-2, 0],
  ]).endsWith("Raute,Rechteck,Quadrat"),
);
pruef(
  "Rechteck",
  arten([
    [0, 0],
    [5, 0],
    [5, 2],
    [0, 2],
  ]) == "Viereck,Trapez,gleichschenkliges Trapez,Parallelogramm,Rechteck",
);
pruef(
  "Raute",
  arten([
    [0, -3],
    [2, 0],
    [0, 3],
    [-2, 0],
  ]) == "Viereck,Trapez,Drachenviereck,Parallelogramm,Raute",
);
pruef(
  "Drachen",
  arten([
    [0, -4],
    [2, 0],
    [0, 2],
    [-2, 0],
  ]) == "Viereck,Drachenviereck",
);
pruef(
  "Parallelogramm",
  arten([
    [0, 0],
    [5, 0],
    [7, 3],
    [2, 3],
  ]) == "Viereck,Trapez,Parallelogramm",
);
pruef(
  "Trapez",
  arten([
    [0, 0],
    [7, 0],
    [5, 3],
    [1, 3],
  ]) == "Viereck,Trapez",
);
pruef(
  "Trapez, AD parallel BC",
  arten([
    [0, 0],
    [3, 1],
    [3, 6],
    [0, 4],
  ]) == "Viereck,Trapez",
);
pruef(
  "gleichschenklig",
  arten([
    [0, 0],
    [7, 0],
    [5, 3],
    [2, 3],
  ]) == "Viereck,Trapez,gleichschenkliges Trapez",
);
pruef(
  "gleichschenklig, gedreht",
  arten([
    [0, 0],
    [3, 2],
    [3, 5],
    [0, 7],
  ]) == "Viereck,Trapez,gleichschenkliges Trapez",
);
pruef(
  "allgemein",
  arten([
    [0, 0],
    [6, 1],
    [5, 5],
    [1, 3],
  ]) == "Viereck",
);
pruef(
  "konkav",
  arten([
    [0, 0],
    [6, 0],
    [1, 1],
    [0, 6],
  ]) == "",
);
pruef(
  "im Uhrzeigersinn",
  arten([
    [0, 0],
    [0, 2],
    [2, 2],
    [2, 0],
  ]) == "",
);

// Vier Seiten reichen nicht, vier Winkel mit einer Seite auch nicht
pruef("vier Seiten", GEO.vierecke({ a: 5, b: 4, c: 6, d: 3 }).offen);
pruef("Winkel", GEO.vierecke({ a: 5, α: 80, β: 90, γ: 100, δ: 90 }).offen);
pruef(
  "geht nicht zu",
  GEO.vierecke({ a: 3, b: 3, e: 9, c: 4, d: 4 }).V.length == 0 &&
    !GEO.vierecke({ a: 4, b: 4, e: 7, c: 2, d: 3 }).offen,
);

// Zufällige konvexe Vierecke: aus fünf passenden Stücken kommt dasselbe wieder heraus
const PAKETE4 = [
  "abecd",
  "abβcd",
  "abβαγ",
  "abβcγ",
  "abβdα",
  "adfbc",
  "daαcβ",
  "bcγaβ",
  "cdδab",
  "abeαd",
  "abfβd",
  "abcβγ",
  "aαβbd",
];
let ein = 0;
let zwei = 0;
for (let i = 0; i < 3000; i++) {
  const P = () => [Math.random() * 9, Math.random() * 7];
  let L;
  do L = [P(), P(), P(), P()];
  while (!GEO.konvex(L) || L.some((p, j) => L.some((q, k) => k > j && GEO.weit(p, q) < 1.5)));
  const E = { A: L[0], B: L[1], C: L[2], D: L[3] };
  const m = GEO.stuecke(E);
  pruef("Winkelsumme 360", nah(m.α + m.β + m.γ + m.δ, 360, 1e-5));
  const K = PAKETE4[i % PAKETE4.length];
  const r = GEO.vierecke(nur(m, K));
  pruef("wieder da " + K, !r.offen && r.V.some(F => gleich(E, F)));
  pruef("höchstens zwei " + K, r.V.length <= 2);
  r.V.forEach(F =>
    pruef(
      "Stücke stimmen " + K,
      GEO.konvex(["A", "B", "C", "D"].map(X => F[X])) &&
        [...K].every(k => nah(GEO.stuecke(F)[k], m[k], 1e-4)),
    ),
  );
  if (r.V.length == 1) ein++;
  else zwei++;
}
console.log("Vierecke aus fünf Stücken: eindeutig", ein, "zwei Lösungen", zwei);

console.log(SAETZE);
console.log(`${n} Prüfungen, Fehler: ${fehler}`);
process.exit(fehler ? 1 : 0);

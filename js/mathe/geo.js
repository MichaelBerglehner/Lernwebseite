/* Ebene Geometrie: rechnet Dreiecke und Vierecke aus und zeichnet sie mit Maßen, Winkeln und Namen.
   Beim Rechnen kommt die Datei ohne Webseite aus, tests/mathe-geo.js prüft sie mit node.

   Punkte sind [x, y] in Zentimetern, y zeigt nach oben. Winkel sind Grad. Die Stücke eines Dreiecks heißen wie im Heft:
   { a: 5, b: 4, c: 6, α: 55.8, β: 41.4, γ: 82.8 }

   GEO.dreiecke({ a: 5, b: 4, c: 6 })   alle Dreiecke mit diesen Stücken: { satz: "SSS", viele: false, D: [{ a, b, c, α, β, γ }] }
                                        satz: SSS, SWS, WSW, SWW, SSWg, SSW (Gegenwinkel der kleineren Seite), WWW oder ""
                                        viele: true, wenn unendlich viele passen
   GEO.ecken(d, "c")                    Eckpunkte { A, B, C } dazu, die Seite c liegt unten
   GEO.vierecke({ a, b, β, c, d })      alle konvexen Vierecke mit diesen Stücken: { offen: false, V: [{ A, B, C, D }] }. Erlaubt
                                        sind die Seiten a = AB bis d = DA, die Diagonalen e = AC und f = BD und die vier Winkel.
                                        offen: true, wenn man damit nicht über ein Teildreieck zur vierten Ecke kommt
   GEO.stuecke(E)                       alle zehn Stücke eines Vierecks mit den Ecken E = { A, B, C, D }
   GEO.arten(E)                         alle Namen, die zu einem Viereck passen, der genaueste steht zuletzt
   GEO.bild({ breite, hoehe }, f => { ... }, "Beschreibung")
                                        Zeichnung als SVG. Die Größe passt sich von selbst an, um: [P, Q] hält sie größer,
                                        fest: true richtet sie nur nach um. Zum Ziehen mit dem Finger: szene.js. f kann:
     flaeche(E, art)                    Vieleck ohne Rand, art ist "hell", "gelb", "blau", "rot", "gruen", "grau"
     vieleck(E, art)                    Vieleck mit Rand
     strecke(P, Q, art)                 art: "", "duenn", "strich", "blau", "rot", "gelb"
     kreis(M, r, art)                   bogen(M, r, von, bis, art)
     punkt(P, art)
     ecke(P, "A", M, art, d)            Name außen neben der Ecke, weg von M. d ist der Abstand in Bildpunkten
     mass(P, Q, "6 cm", M, art, weg)    Beschriftung neben der Strecke, weg von M, weg ist der Abstand in Bildpunkten
     winkel(S, P, Q, "α", art)          Winkel zwischen [SP und [SQ. art: "geg" gelb, "neu" blau, "recht" mit Punkt
     gleich(P, Q, n)                    n kleine Striche: gleich lang
     parallel(P, Q, n)                  n kleine Pfeile: parallel
     text(P, "Text", art)               art: "klein", "fett"
     pfeil(P, Q, art)
   GEO.figur(E, o, "Beschreibung")      fertiges Bild eines Dreiecks oder Vierecks mit den Ecken E = { A, B, C }. o kann haben:
                                        seiten: { a: "5 cm" }, winkel: { α: "50°", β: ["β", "neu"], γ: ["", "recht"] },
                                        gleich: { a: 1, b: 1 }, parallel: { a: 1, c: 1 }, namen: "PQR", ecken: false, art: "gelb",
                                        betont: { a: "rot" }, diagonalen: { e: "e" }, achse: [P, Q], dazu(f), breite, hoehe
   GEO.koordinaten(f, x0, x1, y0, y1)   Koordinatensystem mit Gitter in einer Zeichnung, nur: "gitter" ohne Achsen
   GEO.strecke("CA"), GEO.laenge("CA")  Schreibweise wie im Schulbuch: AC mit Strich darüber, dazu |…| für die Länge.
                                        In Prüfungen steht für die Strecke oft [AC].
   GEO.de(4.5)                          "4,5", höchstens eine Nachkommastelle, GEO.de(x, 2) zwei */
const GEO = (() => {
  const RAD = Math.PI / 180;
  const weit = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const richtung = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / RAD;
  const ab = (p, grad, r) => [p[0] + r * Math.cos(grad * RAD), p[1] + r * Math.sin(grad * RAD)];
  const mitte = (...L) => [0, 1].map(i => L.reduce((s, p) => s + p[i], 0) / L.length);
  const modulo = g => ((g % 360) + 360) % 360;
  const winkel = (S, P, Q) => {
    const d = modulo(richtung(S, P) - richtung(S, Q));
    return d > 180 ? 360 - d : d;
  };
  const dreh = (P, M, grad) => (weit(P, M) ? ab(M, richtung(M, P) + grad, weit(M, P)) : [...P]);
  const schieb = (P, v) => [P[0] + v[0], P[1] + v[1]];
  const fuss = (P, A, B) => {
    const d = [B[0] - A[0], B[1] - A[1]];
    const t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
    return [A[0] + t * d[0], A[1] + t * d[1]];
  };
  const spiegel = (P, A, B) => {
    const F = fuss(P, A, B);
    return [2 * F[0] - P[0], 2 * F[1] - P[1]];
  };

  /* ---------- Schnittpunkte ---------- */
  // Zwei Kreise: zuerst der Punkt links vom Pfeil M1 -> M2, also oben, wenn M1 links liegt
  function kreise(M1, r1, M2, r2) {
    const d = weit(M1, M2);
    if (!d || d > r1 + r2 + 1e-9 || d < Math.abs(r1 - r2) - 1e-9) return [];
    const x = (d * d + r1 * r1 - r2 * r2) / (2 * d);
    const h = Math.sqrt(Math.max(0, r1 * r1 - x * x));
    const g = richtung(M1, M2);
    const F = ab(M1, g, x);
    return h < 1e-6 ? [F] : [ab(F, g + 90, h), ab(F, g - 90, h)];
  }
  // Kreis und Gerade AB, der Reihe nach von A aus
  function kreisGerade(M, r, A, B) {
    const F = fuss(M, A, B);
    const h = weit(M, F);
    if (h > r + 1e-9) return [];
    const s = Math.sqrt(Math.max(0, r * r - h * h));
    const g = richtung(A, B);
    return s < 1e-6 ? [F] : [ab(F, g + 180, s), ab(F, g, s)];
  }
  function geraden(A, B, C, D) {
    const d1 = [B[0] - A[0], B[1] - A[1]];
    const d2 = [D[0] - C[0], D[1] - C[1]];
    const n = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(n) < 1e-9) return null;
    const t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / n;
    return [A[0] + t * d1[0], A[1] + t * d1[1]];
  }

  /* ---------- Dreiecke aus Bestimmungsstücken ---------- */
  const SEITEN = ["a", "b", "c"];
  const WINKEL = ["α", "β", "γ"];
  const acos = x => Math.acos(Math.max(-1, Math.min(1, x))) / RAD;
  const sin = g => Math.sin(g * RAD);
  const ausSeiten = (a, b, c) => ({
    a,
    b,
    c,
    α: acos((b * b + c * c - a * a) / (2 * b * c)),
    β: acos((a * a + c * c - b * b) / (2 * a * c)),
    γ: acos((a * a + b * b - c * c) / (2 * a * b)),
  });
  const ganz = o => ausSeiten(o.a, o.b, o.c);

  function dreiecke(s) {
    const S = SEITEN.filter(k => s[k] != null);
    const W = WINKEL.filter(k => s[k] != null);
    const passt = d => ([...S, ...W].every(k => Math.abs(d[k] - s[k]) < 1e-6 * Math.max(1, s[k])) ? [d] : []);
    const gut = (satz, D) => ({ satz, viele: false, D });
    if (S.length + W.length < 3) return { satz: "", viele: true, D: [] };
    const wsum = W.reduce((n, k) => n + s[k], 0);
    if (wsum > 180 + 1e-9 || (wsum > 180 - 1e-9 && W.length < 3))
      return gut(S.length ? (S.length == 1 ? "WSW" : "SSW") : "WWW", []);
    if (S.length == 3) {
      const [x, y, z] = S.map(k => s[k]).sort((p, q) => p - q);
      return gut("SSS", x + y > z + 1e-9 ? passt(ausSeiten(s.a, s.b, s.c)) : []);
    }
    if (S.length == 2) {
      const dritte = SEITEN.findIndex(k => !S.includes(k));
      const zwischen = WINKEL[dritte];
      const [p, q] = S.map(k => s[k]);
      const fertig = r => ganz({ ...s, [SEITEN[dritte]]: r });
      if (W.includes(zwischen))
        return gut("SWS", passt(fertig(Math.sqrt(p * p + q * q - 2 * p * q * Math.cos(s[zwischen] * RAD)))));
      // Der Winkel liegt einer der beiden Seiten gegenüber: g ist diese Seite, n die andere
      const w = W[0];
      const g = s[SEITEN[WINKEL.indexOf(w)]];
      const n = s[S.find(k => k != SEITEN[WINKEL.indexOf(w)])];
      const satz = g >= n - 1e-9 ? "SSWg" : "SSW";
      const wurzel = g * g - (n * sin(s[w])) ** 2;
      if (wurzel < -1e-9) return gut(satz, []);
      const m = n * Math.cos(s[w] * RAD);
      const r = Math.sqrt(Math.max(0, wurzel));
      const L = (r < 1e-7 ? [m] : [m + r, m - r]).filter(x => x > 1e-7);
      return gut(
        satz,
        L.flatMap(x => passt(fertig(x))),
      );
    }
    if (S.length == 1) {
      const d = { ...s };
      const offen = WINKEL.find(k => d[k] == null);
      if (offen) d[offen] = 180 - wsum;
      else if (Math.abs(wsum - 180) > 1e-6) return gut("WSW", []);
      const i = SEITEN.indexOf(S[0]);
      const k = s[S[0]] / sin(d[WINKEL[i]]);
      SEITEN.forEach((x, j) => (d[x] = k * sin(d[WINKEL[j]])));
      return gut(W.includes(WINKEL[i]) && W.length == 2 ? "SWW" : "WSW", passt(ganz(d)));
    }
    return { satz: "WWW", viele: Math.abs(wsum - 180) < 1e-6, D: [] };
  }

  // Ecken eines Dreiecks gegen den Uhrzeigersinn. Die Seite unten beginnt links im Nullpunkt.
  function ecken(d, unten = "c") {
    const i = SEITEN.indexOf(unten);
    const [L, R, O] = [
      ["B", "C", "A"],
      ["C", "A", "B"],
      ["A", "B", "C"],
    ][i];
    const w = { A: d.α, B: d.β, C: d.γ };
    const links = { A: d.c, B: d.a, C: d.b }[L]; // Seite von der linken Ecke zur rechten
    const schenkel = { A: d.b, B: d.c, C: d.a }[L]; // und von der linken Ecke nach oben
    return { [L]: [0, 0], [R]: [links, 0], [O]: ab([0, 0], w[L], schenkel) };
  }
  // Gegenstücke: Seite a gehört zu den Ecken B und C
  const ENDEN = { a: "BC", b: "CA", c: "AB" };
  const ECKE = { α: "A", β: "B", γ: "C", δ: "D" };

  /* ---------- Vierecke ----------
     Die Ecken stehen gegen den Uhrzeigersinn. a = AB, b = BC, c = CD, d = DA, e und f sind die Diagonalen */
  const SEITEN4 = { a: "AB", b: "BC", c: "CD", d: "DA", e: "AC", f: "BD" };
  const ECKEN4 = ["A", "B", "C", "D"];
  const WINKEL4 = ["α", "β", "γ", "δ"];
  const seite4 = (X, Y) => Object.keys(SEITEN4).find(k => SEITEN4[k] == X + Y || SEITEN4[k] == Y + X);

  // Biegt der Weg durch alle Ecken immer nach links ab?
  const konvex = L =>
    L.every((p, i) => {
      const q = L[(i + 1) % L.length];
      const r = L[(i + 2) % L.length];
      return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]) > 1e-6;
    });

  const stuecke = E => ({
    ...Object.fromEntries(Object.entries(SEITEN4).map(([k, [X, Y]]) => [k, weit(E[X], E[Y])])),
    ...Object.fromEntries(
      WINKEL4.map((w, i) => [w, winkel(E[ECKEN4[i]], E[ECKEN4[(i + 1) % 4]], E[ECKEN4[(i + 3) % 4]])]),
    ),
  });

  function vierecke(o) {
    const s = { ...o };
    const offen = WINKEL4.filter(w => s[w] == null);
    if (offen.length == 1) s[offen[0]] = 360 - WINKEL4.reduce((n, w) => n + (s[w] || 0), 0);
    const K = Object.keys(o);
    const V = [];
    let gefunden = false;
    ECKEN4.forEach((U, i) => {
      // Teildreieck UVW mit dem ganzen Winkel bei V, es fehlt die Ecke X
      const [V1, W, X] = [1, 2, 3].map(n => ECKEN4[(i + n) % 4]);
      const w = Y => s[WINKEL4[ECKEN4.indexOf(Y)]];
      const t = { c: s[seite4(U, V1)], a: s[seite4(V1, W)], b: s[seite4(U, W)], β: w(V1) };
      Object.keys(t).forEach(k => t[k] == null && delete t[k]);
      if (Object.keys(t).length < 3) return;
      dreiecke(t).D.forEach(d => {
        const E = ecken(d);
        const P = { [U]: E.A, [V1]: E.B, [W]: E.C };
        // Kreise und Schenkel, auf denen X liegt
        const L = [U, V1, W].filter(Y => s[seite4(Y, X)] != null).map(Y => ({ M: P[Y], r: s[seite4(Y, X)] }));
        if (w(U) != null) L.push({ S: P[U], g: richtung(P[U], P[V1]) + w(U) });
        if (w(W) != null) L.push({ S: P[W], g: richtung(P[W], P[V1]) - w(W) });
        if (L.length < 2) return;
        gefunden = true;
        const [l, m] = L;
        const ger = x => [x.S, ab(x.S, x.g, 1)];
        const Q = l.M
          ? m.M
            ? kreise(l.M, l.r, m.M, m.r)
            : kreisGerade(l.M, l.r, ...ger(m))
          : [geraden(...ger(l), ...ger(m))].filter(Boolean);
        Q.forEach(q => {
          const E4 = { ...P, [X]: q };
          if (!konvex(ECKEN4.map(Y => E4[Y]))) return;
          const m4 = stuecke(E4);
          if (!K.every(k => Math.abs(m4[k] - s[k]) < 1e-6 * Math.max(1, s[k]))) return;
          // Dasselbe Viereck über ein anderes Teildreieck zählt nur einmal
          const neu = Object.values(m4);
          if (V.some(v => Object.values(stuecke(v)).every((x, j) => Math.abs(x - neu[j]) < 1e-5))) return;
          V.push(Object.fromEntries(ECKEN4.map(Y => [Y, E4[Y]])));
        });
      });
    });
    return { offen: !gefunden, V };
  }

  function arten(E) {
    if (!konvex(ECKEN4.map(X => E[X]))) return [];
    const m = stuecke(E);
    const gl = (...L) => L.every(x => Math.abs(x - L[0]) < 1e-6 * Math.max(1, L[0]));
    const ac = gl(m.α + m.δ, 180);
    const bd = gl(m.α + m.β, 180);
    const rechteck = gl(m.α, m.β, m.γ, m.δ);
    const raute = gl(m.a, m.b, m.c, m.d);
    return [
      ["Viereck", true],
      ["Trapez", ac || bd],
      ["gleichschenkliges Trapez", (ac && gl(m.α, m.β)) || (bd && gl(m.α, m.δ))],
      ["Drachenviereck", (gl(m.a, m.b) && gl(m.c, m.d)) || (gl(m.a, m.d) && gl(m.b, m.c))],
      ["Parallelogramm", ac && bd],
      ["Raute", raute],
      ["Rechteck", rechteck],
      ["Quadrat", raute && rechteck],
    ]
      .filter(([, ja]) => ja)
      .map(([n]) => n);
  }

  const de = (x, n = 1) =>
    String(Math.round(x * 10 ** n + 1e-9) / 10 ** n)
      .replace("-", "−")
      .replace(".", ",");

  /* ---------- Zeichnen ---------- */
  const r1 = x => Math.round(x * 10) / 10;
  const breit = (t, size) => {
    const roh = String(t).replace(/<[^>]*>/g, "");
    return (
      [...roh].reduce((n, c) => n + (/[ilj.,' |]/.test(c) ? 0.33 : /[mwMW—]/.test(c) ? 0.9 : 0.6), 0) * size
    );
  };

  function bild(
    { breite = 420, hoehe = 260, rand = 30, u: einheit, klasse = "", size = 20, um, fest, merke },
    malen,
    alt = "",
  ) {
    const [rx, ry] = Array.isArray(rand) ? rand : [rand, rand];
    let u = 1;
    let messen = true;
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    let fx = 0;
    let fy = 0;
    let L = [];
    const nimm = ([x, y]) => {
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    };
    const p = P => {
      if (messen) nimm(P);
      return [fx + P[0] * u, fy - P[1] * u];
    };
    const z = P => p(P).map(r1).join(" ");
    // Punkt, der nur eine Richtung angibt und nicht mit aufs Bild muss
    const still = P => [fx + P[0] * u, fy - P[1] * u];
    const kl = (...k) => ` class="${k.filter(Boolean).join(" ")}"`;
    // Winkel auf dem Bildschirm: y zeigt dort nach unten
    const einheitsvektor = (A, B) => {
      const n = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
      return [(B[0] - A[0]) / n, (B[1] - A[1]) / n];
    };
    const schrift = (x, y, t, k = "", s = size) =>
      L.push(`<text x="${r1(x)}" y="${r1(y + s * 0.35)}" font-size="${s}"${kl("mg-t", k)}>${t}</text>`);

    const f = {
      u: () => u,
      flaeche: (E, art = "hell") => L.push(`<path d="M${E.map(z).join("L")}Z"${kl("mg-f", "f-" + art)}/>`),
      vieleck(E, art = "hell", linie = "") {
        L.push(`<path d="M${E.map(z).join("L")}Z"${kl("mg-v", "f-" + art, linie && "l-" + linie)}/>`);
      },
      strecke: (P, Q, art = "") => L.push(`<path d="M${z(P)}L${z(Q)}"${kl("mg-l", art && "l-" + art)}/>`),
      kreis(M, r, art = "") {
        if (messen) [0, 90, 180, 270].forEach(g => nimm(ab(M, g, r)));
        const [x, y] = p(M);
        L.push(`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * u)}"${kl("mg-l", art && "l-" + art)}/>`);
      },
      bogen(M, r, von, bis, art = "") {
        L.push(
          `<path d="M${z(ab(M, von, r))}A${r1(r * u)} ${r1(r * u)} 0 ${modulo(bis - von) > 180 ? 1 : 0} 0 ${z(ab(M, bis, r))}"${kl("mg-l", art && "l-" + art)}/>`,
        );
      },
      punkt(P, art = "") {
        const [x, y] = p(P);
        L.push(`<circle cx="${r1(x)}" cy="${r1(y)}" r="5"${kl("mg-p", art && "p-" + art)}/>`);
      },
      text(P, t, art = "") {
        const [x, y] = p(P);
        schrift(x, y, t, art && "t-" + art);
      },
      ecke(P, t, M, art = "", d = 15) {
        const e = einheitsvektor(still(M), p(P));
        const [x, y] = p(P);
        schrift(x + e[0] * (d + breit(t, size) * 0.18), y + e[1] * d, t, art || "t-ecke");
      },
      mass(P, Q, t, M, art = "", weg = 7) {
        const A = p(P);
        const B = p(Q);
        const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        const e = einheitsvektor(A, B);
        let n = [-e[1], e[0]];
        const innen = still(M);
        if ((innen[0] - m[0]) * n[0] + (innen[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
        const d = (Math.abs(n[0]) * breit(t, size)) / 2 + Math.abs(n[1]) * size * 0.45 + weg;
        schrift(m[0] + n[0] * d, m[1] + n[1] * d, t, art && "t-" + art);
      },
      winkel(S, P, Q, t = "", art = "geg", r) {
        let a = richtung(S, P);
        let b = richtung(S, Q);
        if (modulo(b - a) > 180) [a, b] = [b, a];
        const w = modulo(b - a);
        const kurz = Math.min(weit(S, P), weit(S, Q)) * u;
        const tb = t ? breit(t, size - 1) : 0;
        // So weit muss die Schrift von der Spitze weg, damit sie zwischen die Schenkel passt
        const h = (size - 1) * 0.42;
        const halb = (w / 2) * RAD;
        const m = (a + b) / 2 + (b < a ? 180 : 0);
        const quer = Math.abs(Math.sin(m * RAD)) * (tb / 2) + Math.abs(Math.cos(m * RAD)) * h;
        let platz = t ? (quer + 3) / Math.sin(Math.min(Math.PI / 2, halb)) : 0;
        const laengs = Math.abs(Math.cos(m * RAD)) * (tb / 2) + Math.abs(Math.sin(m * RAD)) * h;
        let R = r ?? Math.max(30, Math.min(64, platz + laengs + 5));
        let draussen = false;
        if (r == null && platz + laengs + 5 > 64) {
          // Spitzer Winkel: kleiner Bogen, die Schrift steht dahinter
          R = Math.min(40, Math.max(28, kurz * 0.35));
          platz = Math.max(platz, R + laengs + 5);
          draussen = true;
        }
        R = Math.min(R, kurz * 0.62);
        const A = ab([0, 0], a, R);
        const B = ab([0, 0], b, R);
        const [x, y] = p(S);
        L.push(
          `<path d="M${r1(x)} ${r1(y)}l${r1(A[0])} ${r1(-A[1])}A${r1(R)} ${r1(R)} 0 ${w > 180 ? 1 : 0} 0 ${r1(x + B[0])} ${r1(y - B[1])}Z"${kl("mg-w", "w-" + art)}/>`,
        );
        if (art == "recht") {
          const c = ab([0, 0], m, R * 0.55);
          L.push(`<circle cx="${r1(x + c[0])}" cy="${r1(y - c[1])}" r="3.2"${kl("mg-wp")}/>`);
        } else if (t) {
          const d = draussen ? platz : Math.max(Math.min(platz, R * 0.66 + 4), R * 0.58);
          const c = ab([0, 0], m, d);
          schrift(x + c[0], y - c[1], t, "t-winkel", size - 1);
        }
      },
      gleich(P, Q, n = 1, art = "") {
        const A = p(P);
        const B = p(Q);
        const e = einheitsvektor(A, B);
        for (let i = 0; i < n; i++) {
          const s = (i - (n - 1) / 2) * 7;
          const x = (A[0] + B[0]) / 2 + e[0] * s;
          const y = (A[1] + B[1]) / 2 + e[1] * s;
          L.push(
            `<path d="M${r1(x - e[1] * 8)} ${r1(y + e[0] * 8)}L${r1(x + e[1] * 8)} ${r1(y - e[0] * 8)}"${kl("mg-l", "l-marke", art && "l-" + art)}/>`,
          );
        }
      },
      parallel(P, Q, n = 1, art = "") {
        const A = p(P);
        const B = p(Q);
        const e = einheitsvektor(A, B);
        for (let i = 0; i < n; i++) {
          const s = (i - (n - 1) / 2) * 9 + 4;
          const x = (A[0] + B[0]) / 2 + e[0] * s;
          const y = (A[1] + B[1]) / 2 + e[1] * s;
          const k = v => [x - e[0] * 9 - e[1] * v, y - e[1] * 9 + e[0] * v].map(r1).join(" ");
          L.push(
            `<path d="M${k(7)}L${r1(x)} ${r1(y)}L${k(-7)}"${kl("mg-l", "l-marke", art && "l-" + art)}/>`,
          );
        }
      },
      // Pfeil von P nach Q
      pfeil(P, Q, art = "") {
        const A = p(P);
        const B = p(Q);
        const e = einheitsvektor(A, B);
        const k = v => [B[0] - e[0] * 11 - e[1] * v, B[1] - e[1] * 11 + e[0] * v].map(r1).join(" ");
        L.push(
          `<path d="M${r1(A[0])} ${r1(A[1])}L${r1(B[0])} ${r1(B[1])}M${k(6)}L${r1(B[0])} ${r1(B[1])}L${k(-6)}"${kl("mg-l", art && "l-" + art)}/>`,
        );
      },
      // Kleine Zahl an einer Achse, [Text, nach rechts, nach unten] in Bildpunkten
      zahl(P, [t, dx, dy]) {
        const [x, y] = p(P);
        schrift(x + dx, y + dy, t, "t-zahl", 14);
      },
      roh: s => L.push(s),
      p,
    };

    malen(f);
    if (fest) {
      x0 = y0 = Infinity;
      x1 = y1 = -Infinity;
    }
    if (um) um.forEach(nimm);
    u = einheit || Math.min((breite - 2 * rx) / (x1 - x0 || 1), (hoehe - 2 * ry) / (y1 - y0 || 1));
    fx = breite / 2 - ((x0 + x1) / 2) * u;
    fy = hoehe / 2 + ((y0 + y1) / 2) * u;
    messen = false;
    L = [];
    merke?.({ u, fx, fy });
    malen(f);
    return `<svg viewBox="0 0 ${breite} ${hoehe}" class="mg ${klasse}" style="--mb:${breite}px"${alt ? ` role="img" aria-label="${alt}"` : ' aria-hidden="true"'}>${L.join("")}</svg>`;
  }

  function figur(E, o = {}, alt = "") {
    const R = Object.keys(E);
    const S = R.length == 3 ? ENDEN : SEITEN4;
    const P = R.map(X => E[X]);
    const M = mitte(...P);
    const nach = X => E[R[(R.indexOf(X) + 1) % R.length]];
    const vor = X => E[R[(R.indexOf(X) + R.length - 1) % R.length]];
    const name = X => (o.namen ? o.namen[R.indexOf(X)] : X);
    return bild(
      { rand: o.seiten ? [54, 34] : 34, ...o },
      f => {
        f.flaeche(P, o.art || "hell");
        for (const [w, x] of Object.entries(o.winkel || {})) {
          const [t, art] = Array.isArray(x) ? x : [x, "geg"];
          f.winkel(E[ECKE[w]], nach(ECKE[w]), vor(ECKE[w]), t, art);
        }
        for (const [d, t] of Object.entries(o.diagonalen || {})) {
          const [U, V] = [...S[d]].map(X => E[X]);
          f.strecke(U, V, "duenn");
          if (t) f.mass(U, V, t, [M[0] - 0.01, M[1] - 1], "blau");
        }
        if (o.achse) f.strecke(...o.achse, "achse");
        f.vieleck(P, "ohne");
        for (const [s, art] of Object.entries(o.betont || {})) f.strecke(...[...S[s]].map(X => E[X]), art);
        for (const [s, n] of Object.entries(o.gleich || {})) f.gleich(...[...S[s]].map(X => E[X]), n);
        for (const [s, n] of Object.entries(o.parallel || {})) {
          const [U, V] = [...S[s]].map(X => E[X]);
          if (n > 0) f.parallel(U, V, n);
          else f.parallel(V, U, -n);
        }
        for (const [s, t] of Object.entries(o.seiten || {})) {
          const [x, art] = Array.isArray(t) ? t : [t, ""];
          f.mass(...[...S[s]].map(X => E[X]), x, M, art);
        }
        if (o.ecken !== false) R.forEach(X => f.ecke(E[X], name(X), M));
        o.dazu?.(f);
      },
      alt,
    );
  }

  function koordinaten(f, x0, x1, y0, y1, nur) {
    const G = [];
    for (let x = x0; x <= x1; x++)
      G.push([
        [x, y0],
        [x, y1],
      ]);
    for (let y = y0; y <= y1; y++)
      G.push([
        [x0, y],
        [x1, y],
      ]);
    G.forEach(([P, Q]) => f.strecke(P, Q, "gitter"));
    if (nur) return;
    f.pfeil([x0, 0], [x1 + 0.8, 0], "achsen");
    f.pfeil([0, y0], [0, y1 + 0.8], "achsen");
    const px = (x, y, t) => f.zahl([x, y], t);
    for (let x = x0; x <= x1; x++) if (x && (x1 - x0 < 9 || x % 2 == 0)) px(x, 0, [de(x), 0, 15]);
    for (let y = y0; y <= y1; y++) if (y && (y1 - y0 < 9 || y % 2 == 0)) px(0, y, [de(y), -13, 0]);
    f.zahl([x1 + 0.8, 0], ["x", -2, 16]);
    f.zahl([0, y1 + 0.8], ["y", -14, 4]);
  }

  const strecke = X => `<span class="ueber">${[...X].sort().join("")}</span>`;
  const laenge = X => `|${strecke(X)}|`;

  return {
    de,
    strecke,
    laenge,
    figur,
    koordinaten,
    SEITEN4,
    weit,
    richtung,
    ab,
    mitte,
    modulo,
    winkel,
    dreh,
    schieb,
    fuss,
    spiegel,
    kreise,
    kreisGerade,
    geraden,
    dreiecke,
    ausSeiten,
    ecken,
    vierecke,
    stuecke,
    arten,
    konvex,
    bild,
    breit,
    SEITEN,
    WINKEL,
    ENDEN,
    ECKE,
  };
})();

if (typeof module != "undefined") module.exports = GEO;

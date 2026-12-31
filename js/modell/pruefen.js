/* Der Modell-Check (Modul 2.4.2): vergleicht das Modell aus Onshape mit dem Auftrag. Alles passiert im Browser.

   PRUEFEN.vergleich(soll, ist, o)   Liegt das Modell anders da oder verschoben, wird es passend gedreht.
       → { gut, text: [Sätze], gemein, zuviel, fehlt }   die letzten drei sind Flächen zum Anzeigen
       o: { volumen, fallen } wie unten, fest: true, wenn das Modell schon richtig liegt und nicht gedreht werden soll
   PRUEFEN.volumen(text, auftrag)    → { gut, text } für die Zahl aus Onshape.
       auftrag: { plan, volumen, fallen }  volumen: genauer Wert, wenn runde Teile dabei sind
                fallen: [[Volumen oder Bauplan, Rat], …] typische Fehler
   PRUEFEN.druck(ist, regeln)        Kann man das drucken? → [{ ok, text }], dazu .ueberhang (Flächen in der Luft)
       regeln: { hoechstens: [60, 40, 10], mindestens: 1.2, loch: 4, rand: 2, teile: 1, gramm: true }
   PRUEFEN.hoehen(flaechen, n, x0, y0, seite)  Höhenkarte von oben, n × n Felder
   PRUEFEN.wand(flaechen)            Dicke der dünnsten Wand in mm
   PRUEFEN.faden(mm3)                → { gramm, meter } Filament aus PLA, 1,75 mm dick */
const PRUEFEN = (() => {
  const zoll = 25.4 ** 3;
  const komma = (x, n = 1) =>
    (+x.toFixed(n)).toLocaleString("de-DE", { maximumFractionDigits: n }).replace(/\./g, "\u00a0");
  const fast = (a, b, t) => Math.abs(a - b) <= t;

  /* ---------- Säulen: Auf einem Raster von N × N Punkten wird gemessen, wo das Material anfängt und aufhört ---------- */
  const N = 44;
  function saeulen(F, mitte, achse, R) {
    const [a, b] = [(achse + 1) % 3, (achse + 2) % 3];
    const S = Array.from({ length: N * N }, () => []);
    const schritt = (2 * R) / N;
    // Ein Hauch daneben, damit kein Punkt genau auf einer Kante zwischen zwei Dreiecken liegt
    const [ex, ey] = [R * 4.1e-5, R * 2.3e-5];
    for (const f of F)
      for (let i = 2; i < f.p.length; i++) {
        const D = [f.p[0], f.p[i - 1], f.p[i]].map(p => [
          p[a] - mitte[a],
          p[b] - mitte[b],
          p[achse] - mitte[achse],
        ]);
        const [[x0, y0, z0], [x1, y1, z1], [x2, y2, z2]] = D;
        const det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
        if (Math.abs(det) < 1e-9) continue;
        const von = (e, ...L) => Math.max(0, Math.ceil((Math.min(...L) + R - e) / schritt - 0.5));
        const bis = (e, ...L) => Math.min(N - 1, Math.floor((Math.max(...L) + R - e) / schritt - 0.5));
        for (let j = von(ey, y0, y1, y2); j <= bis(ey, y0, y1, y2); j++)
          for (let k = von(ex, x0, x1, x2); k <= bis(ex, x0, x1, x2); k++) {
            const [x, y] = [-R + (k + 0.5) * schritt + ex, -R + (j + 0.5) * schritt + ey];
            const u = ((x - x0) * (y2 - y0) - (x2 - x0) * (y - y0)) / det;
            const v = ((x1 - x0) * (y - y0) - (x - x0) * (y1 - y0)) / det;
            if (u >= 0 && v >= 0 && u + v < 1) S[j * N + k].push(z0 + u * (z1 - z0) + v * (z2 - z0));
          }
      }
    for (const s of S) s.sort((x, y) => x - y);
    return S;
  }
  // Wie viel Länge unterscheidet zwei Säulen? [nur in a, nur in b]
  function unterschied(A, B) {
    const M = [...A.map((z, i) => [z, 0, i]), ...B.map((z, i) => [z, 1, i])].sort((x, y) => x[0] - y[0]);
    let [ina, inb, za, zb, vor] = [false, false, 0, 0, 0];
    for (const [z, w] of M) {
      if (ina && !inb) za += z - vor;
      if (inb && !ina) zb += z - vor;
      if (w) inb = !inb;
      else ina = !ina;
      vor = z;
    }
    return [za, zb];
  }

  // Alle 24 Lagen eines Körpers, dazu 24 gespiegelte. Jede ist eine Liste [[Achse, Vorzeichen], …] für x, y, z
  const LAGEN = [];
  for (const P of [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
    [0, 2, 1],
    [2, 1, 0],
    [1, 0, 2],
  ])
    for (let v = 0; v < 8; v++) {
      const V = [v & 1 ? -1 : 1, v & 2 ? -1 : 1, v & 4 ? -1 : 1];
      const gerade = "012,120,201".includes(P.join("")) ? 1 : -1;
      LAGEN.push({ L: P.map((p, i) => [p, V[i]]), spiegel: gerade * V[0] * V[1] * V[2] < 0 });
    }

  function lage(sollS, istS, R) {
    const flaeche = ((2 * R) / N) ** 2;
    // Viele Körper sehen im Spiegel genauso aus. Gespiegelt gilt nur, wenn es deutlich besser passt.
    const V = sollS.reduce((s, S) => s + S.reduce((a, z, i) => a + (i % 2 ? z : -z), 0), 0) * flaeche;
    let best = null;
    for (const { L, spiegel } of LAGEN) {
      // Ziel-z liegt auf der Achse L[2] des anderen Modells
      const [[ax, vx], [ay, vy], [az, vz]] = L;
      const S = istS[az];
      const [a] = [(az + 1) % 3];
      let [zuviel, fehlt] = [0, 0];
      for (let j = 0; j < N; j++)
        for (let k = 0; k < N; k++) {
          // Rasterpunkt (x = k, y = j) im Soll-Modell gehört zu welchem Punkt im anderen?
          const x = vx > 0 ? k : N - 1 - k;
          const y = vy > 0 ? j : N - 1 - j;
          const [p, q] = ax == a ? [x, y] : [y, x];
          let s = S[q * N + p];
          if (vz < 0) s = s.map(z => -z).reverse();
          const t = sollS[j * N + k];
          if (!s.length && !t.length) continue;
          const [n1, n2] = unterschied(s, t);
          zuviel += n1;
          fehlt += n2;
        }
      const w = (zuviel + fehlt) * flaeche + (spiegel ? V * 0.004 : 0);
      if (!best || w < best.w * 0.999 - 1e-9)
        best = { w, L, spiegel, zuviel: zuviel * flaeche, fehlt: fehlt * flaeche };
    }
    return best;
  }

  // Rauminhalt, in dem sich zwei Modelle unterscheiden, so wie sie gerade liegen
  function ohneDrehen(A, B, m, R) {
    const S = saeulen(B, m, 2, R);
    const summe = saeulen(A, m, 2, R).reduce(
      (s, a, i) => s + unterschied(a, S[i]).reduce((x, y) => x + y),
      0,
    );
    return summe * ((2 * R) / N) ** 2;
  }

  // Bei sehr feinen Modellen dauert die genaue Rechnung zu lange. Dann zeigen kleine Klötze, wo etwas nicht stimmt.
  function kloetze(G, S, m, R) {
    const [A, B] = [saeulen(G, m, 2, R), saeulen(S, m, 2, R)];
    const h = R / N;
    const stueck = (von, bis) => {
      const L = [];
      for (let i = 0; i < N * N; i++) {
        const M = [...von[i].map(z => [z, 0]), ...bis[i].map(z => [z, 1])].sort((x, y) => x[0] - y[0]);
        let [a, b, ab] = [false, false, null];
        for (const [z, w] of M) {
          if (w) b = !b;
          else a = !a;
          if (a && !b && ab == null) ab = z;
          else if (!(a && !b) && ab != null) {
            if (z - ab > 0.7) L.push([i % N, (i / N) | 0, ab, z]);
            ab = null;
          }
        }
      }
      return L.flatMap(([x, y, z0, z1]) => {
        const [mx, my] = [m[0] - R + (2 * x + 1) * h, m[1] - R + (2 * y + 1) * h];
        const d = h + 0.12;
        // Alle Klötze gelten als eine einzige runde Fläche, dann entstehen dazwischen keine schwarzen Kanten
        return BAUEN.koerper({
          auf: "oben",
          ab: m[2] + z0 - 0.12,
          form: { rechteck: [mx - d, my - d, mx + d, my + d] },
          tiefe: z1 - z0 + 0.24,
        }).map(f => ({ ...f, s: { ...f.s, rund: true, name: "klotz" } }));
      });
    };
    return [stueck(A, B), stueck(B, A)];
  }

  const spanne = F => BAUEN.grenzen({ flaechen: F });
  const masse = g => g.map(([a, b]) => b - a);
  const mitteVon = g => g.map(([a, b]) => (a + b) / 2);
  const NAMEN = ["Breite", "Tiefe", "Höhe"];

  function vergleich(soll, ist, o = {}) {
    const F = ist.flaechen;
    const [gs, gi] = [spanne(soll.flaechen), spanne(F)];
    const [ms, mi] = [masse(gs), masse(gi)];
    const T = [];
    const aus = x => ({ gut: false, ...x, text: T });

    // 1. Falsche Einheit?
    const faktor = Math.cbrt((mi[0] * mi[1] * mi[2]) / (ms[0] * ms[1] * ms[2]));
    const art = [
      [
        25.4,
        "Dein Modell ist 25,4-mal so groß wie gewünscht. Dein Dokument rechnet in <b>Zoll</b>. Stelle im Dokumentmenü bei <b>Einheiten …</b> Millimeter ein und prüfe danach alle Maße.",
      ],
      [
        1 / 25.4,
        "Dein Modell ist winzig: Beim Exportieren war <b>Zoll</b> eingestellt. Wähle bei Einheiten <b>Millimeter</b>.",
      ],
      [
        10,
        "Dein Modell ist zehnmal so groß wie gewünscht. Beim Dokument oder beim Exportieren war <b>Zentimeter</b> eingestellt.",
      ],
      [0.1, "Dein Modell ist zehnmal zu klein. Wähle beim Exportieren <b>Millimeter</b>."],
      [
        0.001,
        "Dein Modell ist tausendmal zu klein: Beim Exportieren war <b>Meter</b> eingestellt. Wähle <b>Millimeter</b>.",
      ],
    ].find(([f]) => Math.abs(faktor / f - 1) < 0.04);
    if (art) {
      T.push(art[1]);
      return aus({ einheit: true });
    }

    const [vs, vi] = [o.volumen ?? BAUEN.volumen(soll), Math.abs(BAUEN.volumen({ flaechen: F }))];
    const [os, oi] = [BAUEN.oberflaeche(soll), BAUEN.oberflaeche({ flaechen: F })];
    const rund = soll.flaechen.some(f => f.N);
    const K = STL.koerper(F);

    // 2. In welcher Lage passt es am besten?
    const R = (Math.max(...ms, ...mi) / 2) * 1.0137;
    const [cs, ci] = [mitteVon(gs), mitteVon(gi)];
    // saeulen() legt bei Achse 2 zuerst x, dann y ab. Das passt zu den Rasterpunkten in lage().
    const L = o.fest
      ? { ...LAGEN[0], w: ohneDrehen(soll.flaechen, F, cs, R * 1.4) }
      : lage(
          saeulen(soll.flaechen, cs, 2, R),
          [0, 1, 2].map(a => saeulen(F, ci, a, R)),
          R,
        );
    const neu = L.L.map(([a]) => mi[a]);
    // Stimmt eine Länge nicht, liegt das Modell vielleicht links, rechts oder in der Mitte am besten an
    const schieb = o.fest ? ci.map((x, i) => x - cs[i]) : [0, 0, 0];
    const lagern = () => p => L.L.map(([a, v], i) => cs[i] + v * (p[a] - ci[a]) + schieb[i]);
    if (!L.spiegel && !o.fest)
      for (let i = 0; i < 3; i++) {
        const d = (neu[i] - ms[i]) / 2;
        if (Math.abs(d) < 0.02) continue;
        let best = Infinity;
        let wahl = 0;
        // Im Zweifel liegen beide links und unten gleich auf
        for (const x of [d, 0, -d]) {
          schieb[i] = x;
          const D = lagern();
          const S = saeulen(
            F.map(f => ({ p: f.p.map(D) })),
            cs,
            2,
            R * 1.4,
          );
          const Z = saeulen(soll.flaechen, cs, 2, R * 1.4);
          const w = S.reduce((s, a, k) => s + unterschied(a, Z[k]).reduce((x, y) => x + y), 0);
          if (w < best - 1e-6) [best, wahl] = [w, x];
        }
        schieb[i] = wahl;
      }
    const dreh = lagern();
    const wende = n => L.L.map(([a, v]) => v * n[a]);
    const G = F.map(f => {
      const p = f.p.map(dreh);
      const g = { ...f, p, n: wende(f.n), N: f.N && f.N.map(wende) };
      if (L.spiegel) {
        g.p = [...p].reverse();
        g.N = g.N && [...g.N].reverse();
      }
      g.w = g.n[0] * g.p[0][0] + g.n[1] * g.p[0][1] + g.n[2] * g.p[0][2];
      return g;
    });

    // Runde Flächen bestehen in der Datei aus vielen kleinen Ebenen. Je gröber sie gespeichert wurden, desto mehr fehlt.
    const tol = !rund
      ? 0.0012
      : o.volumen
        ? 0.0015 + 4.5 * Math.abs(BAUEN.volumen(soll) / o.volumen - 1)
        : 0.006;
    const daneben = L.w / vs;
    const gut =
      !L.spiegel &&
      K.length == 1 &&
      fast(vi / vs, 1, tol) &&
      fast(oi / os, 1, tol * 2.5) &&
      daneben < (rund ? Math.max(0.02, tol) : 0.008);
    if (gut) return { gut, text: ["Passt genau!"], gemein: G, zuviel: [], fehlt: [], volumen: vi };

    // 3. Was stimmt nicht?
    if (K.length > soll.teile.length)
      T.push(
        `Dein Modell besteht aus <b>${K.length} einzelnen Bauteilen</b>. Beim Austragen war <b>Neu</b> gewählt. Nimm <b>Hinzufügen</b>, dann wird alles ein Stück.`,
      );
    const falsch = [0, 1, 2].filter(i => !fast(neu[i], ms[i], rund ? 0.12 : 0.03));
    for (const i of falsch)
      T.push(
        `${NAMEN[i]}: Es sollen <b>${komma(ms[i])} mm</b> sein, bei dir sind es ${komma(neu[i], 2)} mm.`,
      );
    if (L.spiegel && daneben < 0.02)
      T.push("Dein Modell ist <b>spiegelverkehrt</b>. Links und rechts sind vertauscht.");
    for (const [w, rat] of o.fallen || []) if (fast(vi / wert(w), 1, 0.003)) T.push(rat);

    let [zuviel, fehlt, gemein] = [[], [], G];
    if (F.length + soll.flaechen.length < 700) {
      // Echte Differenz ausrechnen. Hauchdünne Reste entstehen beim Runden, sie zählen nicht.
      const S = BAUEN.baueFlach(soll.flaechen);
      const grob = X =>
        STL.koerper(X)
          .filter(k => BAUEN.volumen({ flaechen: k }) > Math.max(vs * 0.002, 1.5))
          .flat();
      zuviel = grob(BAUEN.weg(G, S));
      fehlt = grob(BAUEN.weg(S, G));
      gemein = BAUEN.schnitt(G, S);
    } else [zuviel, fehlt] = kloetze(G, soll.flaechen, cs, R * 1.2);
    const [vz, vf] = [zuviel, fehlt].map(x => (x.length ? BAUEN.volumen({ flaechen: x }) : 0));
    if (vz > 0 && vf > 0) T.push("<b class='rot'>Rot</b> ist zu viel, <b class='gruen'>Grün</b> fehlt noch.");
    else if (vz > 0) T.push("Das <b class='rot'>rote</b> Stück ist zu viel. Da muss noch etwas weg.");
    else if (vf > 0) T.push("Das <b class='gruen'>grüne</b> Stück fehlt noch.");
    if (!T.length) T.push("Fast! Vergleiche noch einmal jedes Maß mit dem Auftrag.");
    return aus({ gemein, zuviel, fehlt, volumen: vi });
  }

  /* ---------- Kontrollvolumen: die Zahl, die in Onshape bei der Waage steht ---------- */
  function wert(w) {
    return typeof w == "number" ? w : BAUEN.volumen(BAUEN.baue(w));
  }
  // „72.000“, „72 000 mm³“, „72000,000“ oder „7.2e+4“: Was könnte gemeint sein?
  function lesarten(text) {
    const t = text
      .replace(/mm\s*(³|\^?3)?|cm\s*(³|\^?3)?|in\s*(³|\^?3)?/gi, "")
      .replace(/[\s\u00a0'’]/g, "")
      .toLowerCase();
    if (!/^\d[\d.,]*(e[+-]?\d+)?$/.test(t)) return [];
    const Z = new Set();
    const nimm = s => /^\d+(\.\d+)?(e[+-]?\d+)?$/.test(s) && Z.add(+s);
    nimm(t);
    nimm(t.replace(/\./g, "").replace(",", "."));
    nimm(t.replace(/,/g, ""));
    nimm(t.replace(/[.,]/g, ""));
    nimm(t.replace(",", "."));
    return [...Z].filter(z => z > 0);
  }
  function volumen(text, a) {
    const Z = lesarten(text);
    if (!Z.length)
      return { gut: false, leer: true, text: "Hier gehört nur die Zahl hin, zum Beispiel 72000." };
    const V = a.volumen ?? wert(a.plan);
    const trifft = (v, t = 0.0025) => Z.some(z => fast(z / v, 1, t));
    if (trifft(V)) return { gut: true, text: "Passt genau!" };
    if (trifft(V / zoll, 0.004))
      return {
        gut: false,
        fast: true,
        text: "Deine Form stimmt! Die Zahl steht aber in <b>Kubikzoll</b> da. Stelle im Dokumentmenü bei <b>Einheiten …</b> Millimeter ein und lies noch einmal ab.",
      };
    if (trifft(V * zoll, 0.004))
      return {
        gut: false,
        text: "Riesig! Du hast in <b>Zoll</b> gebaut. Stelle im Dokumentmenü bei <b>Einheiten …</b> Millimeter ein und prüfe alle Maße.",
      };
    if (trifft(V / 1000, 0.004))
      return {
        gut: true,
        text: "Passt! Du hast in Kubikzentimetern abgelesen. 1&nbsp;cm³ sind 1000&nbsp;mm³.",
      };
    const P = a.plan;
    // Runde Teile werden hier aus kurzen Strecken zusammengesetzt, deshalb darf es etwas mehr danebenliegen
    const nah = /kreis|mitte|rotieren/.test(JSON.stringify(P || "")) ? 0.005 : 0.0025;
    for (const [w, rat] of a.fallen || []) if (trifft(wert(w), nah)) return { gut: false, text: rat };
    // Typische Fehler, die sich aus dem Bauplan ergeben
    if (P) {
      for (let i = P.length - 1; i > 0; i--) {
        const ohne = P.filter((_, j) => j != i);
        const name = P[i].name ? `: <b>${P[i].name}</b>` : "";
        if (trifft(wert(ohne), nah)) return { gut: false, text: `Es fehlt noch ein Schritt${name}.` };
        const anders = P.map((s, j) => (j == i ? { ...s, was: s.was == "weg" ? "dazu" : "weg" } : s));
        if (trifft(wert(anders), nah))
          return {
            gut: false,
            text:
              P[i].was == "weg"
                ? `Hier soll Material weg${name}. Stelle von Hinzufügen auf <b>Entfernen</b> um.`
                : `Hier soll Material dazu${name}. Stelle von Entfernen auf <b>Hinzufügen</b> um.`,
          };
      }
      const kreis = f => {
        const um = (x, k) =>
          Array.isArray(x)
            ? x.map(y => um(y, k))
            : x.kreis
              ? { ...x, kreis: [x.kreis[0], x.kreis[1], x.kreis[2] * k] }
              : x;
        return P.map(s => ({ ...s, form: um(s.form, f), ...(s.loch ? { loch: um(s.loch, f) } : {}) }));
      };
      if (JSON.stringify(P).includes('"kreis"'))
        for (const f of [2, 0.5])
          if (trifft(wert(kreis(f)), nah))
            return {
              gut: false,
              text: "Prüfe die Kreise: In Onshape gibst du immer den <b>Durchmesser</b> ein, nicht den Radius.",
            };
      if (P.length == 1 && P[0].tiefe && (P[0].tu || "austragen") == "austragen") {
        const f = V / P[0].tiefe;
        const t = Z.map(z => z / f).find(t => t > 0.5 && t < 400 && fast(t, Math.round(t * 2) / 2, 0.02));
        if (t)
          return {
            gut: false,
            text: `Die Skizze könnte stimmen. Du hast aber <b>${komma(t)} mm</b> tief ausgetragen, es sollen ${komma(P[0].tiefe)} mm sein.`,
          };
      }
    }
    const v = Z.sort((x, y) => Math.abs(Math.log(x / V)) - Math.abs(Math.log(y / V)))[0];
    return {
      gut: false,
      text:
        v > V
          ? "Das ist zu viel. Vergleiche jedes Maß mit dem Auftrag. Fehlt vielleicht ein Ausschnitt?"
          : "Das ist zu wenig. Vergleiche jedes Maß mit dem Auftrag. Fehlt vielleicht noch ein Stück?",
    };
  }

  /* ---------- Drucken ---------- */
  const DICHTE = 1.25; // PLA in g/cm³, derselbe Wert wie in Onshape
  const faden = mm3 => ({ gramm: (mm3 / 1000) * DICHTE, meter: mm3 / (Math.PI * 0.875 ** 2) / 1000 });

  function hoehen(F, n, x0, y0, seite) {
    const H = new Float32Array(n * n).fill(-1);
    const z0 = Math.min(...F.flatMap(f => f.p.map(p => p[2])));
    const s = seite / n;
    for (const f of F) {
      if (f.n[2] <= 1e-6) continue;
      for (let i = 2; i < f.p.length; i++) {
        const [a, b, c] = [f.p[0], f.p[i - 1], f.p[i]];
        const det = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
        if (Math.abs(det) < 1e-9) continue;
        const von = (k, o) => Math.max(0, Math.ceil((Math.min(a[k], b[k], c[k]) - o) / s - 0.5));
        const bis = (k, o) => Math.min(n - 1, Math.floor((Math.max(a[k], b[k], c[k]) - o) / s - 0.5));
        for (let y = von(1, y0); y <= bis(1, y0); y++)
          for (let x = von(0, x0); x <= bis(0, x0); x++) {
            const [px, py] = [x0 + (x + 0.5) * s, y0 + (y + 0.5) * s];
            const u = ((px - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (py - a[1])) / det;
            const v = ((b[0] - a[0]) * (py - a[1]) - (px - a[0]) * (b[1] - a[1])) / det;
            if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue;
            const z = a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]) - z0;
            if (z > H[y * n + x]) H[y * n + x] = z;
          }
      }
    }
    return H;
  }

  // Flächen, unter denen nichts ist: steiler als 45 Grad nach unten geneigt und nicht auf der Druckplatte
  function ueberhang(F) {
    const z0 = Math.min(...F.flatMap(f => f.p.map(p => p[2])));
    return F.filter(f => f.n[2] < -0.72 && Math.max(...f.p.map(p => p[2])) > z0 + 0.25);
  }
  const groesse = F => BAUEN.oberflaeche({ flaechen: F });

  function druck(ist, r = {}) {
    const F = ist.flaechen;
    const g = spanne(F);
    const m = masse(g);
    const A = [];
    const K = STL.koerper(F);
    const V = Math.abs(BAUEN.volumen({ flaechen: F }));
    const sag = (ok, text) => A.push({ ok, text });
    if (Math.max(...m) < 4) {
      sag(false, "Dein Modell ist winzig. Wähle beim Exportieren <b>Millimeter</b>.");
      return Object.assign(A, { ueberhang: [] });
    }
    if (r.hoechstens) {
      // Drehen auf der Platte ist erlaubt, deshalb zählt bei Breite und Tiefe nur, ob es überhaupt passt
      const [a, b] = [Math.max(m[0], m[1]), Math.min(m[0], m[1])];
      const [x, y] = [Math.max(r.hoechstens[0], r.hoechstens[1]), Math.min(r.hoechstens[0], r.hoechstens[1])];
      const ok = a <= x + 0.05 && b <= y + 0.05 && m[2] <= r.hoechstens[2] + 0.05;
      sag(
        ok,
        ok
          ? `Größe passt: ${m.map(v => komma(v)).join(" × ")} mm`
          : `Zu groß: ${m.map(v => komma(v)).join(" × ")} mm. Erlaubt sind höchstens ${r.hoechstens.join(" × ")} mm.`,
      );
    }
    sag(
      K.length <= (r.teile || 1),
      K.length <= (r.teile || 1)
        ? "alles hängt zusammen"
        : `Dein Modell besteht aus ${K.length} losen Teilen. Nimm beim Austragen <b>Hinzufügen</b>.`,
    );
    if (r.mindestens || r.loch) {
      const n = 160;
      const seite = Math.max(m[0], m[1]) + 4;
      const [x0, y0] = [g[0][0] - (seite - m[0]) / 2, g[1][0] - (seite - m[1]) / 2];
      const H = hoehen(F, n, x0, y0, seite);
      const s = seite / n;
      const leer = [...H].map(h => h < 0);
      if (r.mindestens) {
        const duenn = Math.min(...[...H].filter(h => h > 0.01));
        sag(
          duenn >= r.mindestens - 0.02,
          duenn >= r.mindestens - 0.02
            ? `überall mindestens ${komma(duenn)} mm dick`
            : `An einer Stelle ist es nur ${komma(duenn)} mm dick. Es sollten mindestens ${komma(r.mindestens)} mm sein.`,
        );
      }
      if (r.loch) {
        // Leere Felder, die nicht mit dem Rand verbunden sind, gehören zu einem Loch
        const art = new Int16Array(n * n);
        const L = [];
        for (let i = 0; i < n * n; i++) {
          if (!leer[i] || art[i]) continue;
          const nr = L.length + 1;
          const W = [i];
          art[i] = nr;
          let [zahl, aussen] = [0, false];
          const wo = [];
          while (W.length) {
            const p = W.pop();
            zahl++;
            wo.push(p);
            const [x, y] = [p % n, (p / n) | 0];
            if (!x || !y || x == n - 1 || y == n - 1) aussen = true;
            for (const [dx, dy] of [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1],
            ]) {
              const [u, v] = [x + dx, y + dy];
              if (u < 0 || v < 0 || u >= n || v >= n) continue;
              const q = v * n + u;
              if (leer[q] && !art[q]) ((art[q] = nr), W.push(q));
            }
          }
          L.push({ zahl, aussen, wo });
        }
        const loecher = L.filter(l => !l.aussen && l.zahl * s * s > 1.5).map(l => ({
          ...l,
          d: Math.sqrt((l.zahl * s * s * 4) / Math.PI),
        }));
        const gross = loecher.filter(l => l.d >= r.loch - 0.25);
        if (!loecher.length) sag(false, "Es fehlt ein Loch für den Schlüsselring.");
        else if (!gross.length)
          sag(
            false,
            `Das Loch ist nur etwa ${komma(Math.max(...loecher.map(l => l.d)))} mm groß. Der Ring braucht mindestens ${komma(r.loch)} mm.`,
          );
        else {
          sag(true, `Loch: etwa ${komma(Math.max(...gross.map(l => l.d)))} mm`);
          if (r.rand) {
            const aussen = [];
            for (let i = 0; i < n * n; i++)
              if (art[i] && L[art[i] - 1].aussen) aussen.push([i % n, (i / n) | 0]);
            const abstand = l => {
              let d = 1e9;
              for (const p of l.wo) {
                const [x, y] = [p % n, (p / n) | 0];
                if (leer[p + 1] && leer[p - 1] && leer[p + n] && leer[p - n]) continue;
                for (const [u, v] of aussen) d = Math.min(d, (u - x) ** 2 + (v - y) ** 2);
              }
              return (Math.sqrt(d) - 1) * s;
            };
            const d = Math.max(...gross.map(abstand));
            sag(
              d >= r.rand - 0.35,
              d >= r.rand - 0.35
                ? `Rand am Loch: etwa ${komma(d)} mm`
                : `Neben dem Loch sind nur etwa ${komma(Math.max(0, d))} mm übrig. Dort reißt der Anhänger aus. Es sollten ${komma(r.rand)} mm sein.`,
            );
          }
        }
      }
    }
    const U = ueberhang(F);
    const u = groesse(U);
    sag(
      u < 12,
      u < 12
        ? "ohne Stützen druckbar"
        : `Etwa ${komma(u / 100)} cm² hängen in der Luft. Drehe das Modell oder ändere die Form.`,
    );
    return Object.assign(A, { ueberhang: U, faden: faden(V), volumen: V, masse: m });
  }

  /* Wie dünn ist die dünnste Wand? Von vielen Stellen der Oberfläche geht es senkrecht nach innen bis zur anderen Seite.
     Es zählen nur Stellen, an denen sich zwei Flächen gegenüberliegen. Ergebnis in mm, ohne Wand: Infinity */
  function wand(F, proben = 260) {
    const D = [];
    let summe = 0;
    for (const f of F)
      for (let i = 2; i < f.p.length; i++) {
        const [a, b, c] = [f.p[0], f.p[i - 1], f.p[i]];
        const [u, v] = [b, c].map(p => p.map((x, j) => x - a[j]));
        const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const l = Math.hypot(...n);
        if (l < 1e-9) continue;
        summe += l;
        D.push({ a, u, v, n: n.map(x => x / l), bis: summe });
      }
    // Immer dieselben Stellen, damit derselbe Körper dasselbe Ergebnis hat
    let z = 7;
    const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647;
    const L = [];
    for (let k = 0; k < proben; k++) {
      const s = zufall() * summe;
      let [von, bis] = [0, D.length - 1];
      while (von < bis) {
        const m = (von + bis) >> 1;
        if (D[m].bis < s) von = m + 1;
        else bis = m;
      }
      const d = D[von];
      let [p, q] = [zufall(), zufall()];
      if (p + q > 1) [p, q] = [1 - p, 1 - q];
      const o = d.a.map((x, j) => x + d.u[j] * p + d.v[j] * q - d.n[j] * 1e-3);
      const r = d.n.map(x => -x);
      let [best, gegen] = [Infinity, 0];
      for (const e of D) {
        const w = e.n[0] * r[0] + e.n[1] * r[1] + e.n[2] * r[2];
        if (Math.abs(w) < 1e-6) continue;
        const t = ((e.a[0] - o[0]) * e.n[0] + (e.a[1] - o[1]) * e.n[1] + (e.a[2] - o[2]) * e.n[2]) / w;
        if (t < 1e-4 || t >= best) continue;
        // Liegt der Punkt im Dreieck?
        const h = [0, 1, 2].map(j => o[j] + r[j] * t - e.a[j]);
        const mal = (x, y) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2];
        const [uu, uv, vv, hu, hv] = [mal(e.u, e.u), mal(e.u, e.v), mal(e.v, e.v), mal(h, e.u), mal(h, e.v)];
        const det = uu * vv - uv * uv;
        const x = (vv * hu - uv * hv) / det;
        const y = (uu * hv - uv * hu) / det;
        if (x >= -1e-6 && y >= -1e-6 && x + y <= 1 + 1e-6) [best, gegen] = [t, w];
      }
      if (gegen > 0.85) L.push(best);
    }
    L.sort((a, b) => a - b);
    return L[Math.floor(L.length * 0.02)] ?? Infinity;
  }

  return { vergleich, volumen, druck, hoehen, faden, ueberhang, wand, lesarten, komma, wert };
})();

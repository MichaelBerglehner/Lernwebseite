/* Baut Modelle so, wie man es in Onshape macht (Modul 2.4.2): Skizze auf eine Ebene, dann austragen, rotieren oder
   ausformen, neu, dazu oder weg. Gezeichnet wird in maler.js und fenster.js, verglichen in pruefen.js.

   Maße in mm. x (rot) geht nach rechts, y (grün) nach hinten, z (blau) nach oben.

   Ein Bauplan ist eine Liste von Schritten, einer nach dem anderen wie in der Feature-Liste:
     { tu: "austragen",  auf: "oben", form: {…}, tiefe: 40 }
     { tu: "austragen",  auf: "vorn", form: {…}, tiefe: 20, was: "weg" }      was: "neu", "dazu" oder "weg"
     { tu: "rotieren",   auf: "vorn", form: {…}, winkel: 360 }                Drehachse: senkrechte Linie bei 0
     { tu: "ausformung", auf: "oben", form: {…}, spitze: [20, 20], tiefe: 45 }  oder oben: {Form} statt spitze
   auf      Ebene der Skizze: "oben" (Top, x y), "vorn" (Front, x z) oder "rechts" (Right, y z)
   ab       Abstand der Skizze von der Ebene, in Blickrichtung zum Betrachter gemessen. "vorn" zählt also nach vorne.
   gegen    true: in die andere Richtung austragen. alles: true: durch das ganze Bauteil
   achse    beim Rotieren: "v" senkrecht (Standard) oder "u" waagrecht, bei: Lage der Achse
   form     eine Form oder eine Liste von Formen, löcher in der Skizze bei loch:
     { rechteck: [x1, y1, x2, y2], rund: 5 }     rund: Radius der Ecken, muss nicht sein
     { kreis: [x, y, radius] }
     { vieleck: [x, y, radius, ecken, drehung] }
     { punkte: [[x, y], [x, y, radius], { bis: [x, y], mitte: [x, y], links: true }] }   Ecken, runde Ecken, Bögen

   BAUEN.baue(plan, { bis, fein })  → fertiges Modell { flaechen, teile }. bis: nur die ersten n Schritte
   BAUEN.volumen(m), oberflaeche(m), grenzen(m), schwerpunkt(m)
   BAUEN.netz(m)                    → Dreiecke für maler.js
   BAUEN.dicht(flaechen)            → { ecken, dreiecke } ohne Lücken für den 3D-Drucker
   BAUEN.luecken(BAUEN.dicht(…))    → 0, wenn das Netz wirklich dicht ist */
const BAUEN = (() => {
  const NULL = 1e-5;
  const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const lang = a => Math.hypot(a[0], a[1], a[2]);
  const eins = a => {
    const l = lang(a) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const misch = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const summe = (o, ...T) => T.reduce((s, [a, k]) => [s[0] + a[0] * k, s[1] + a[1] * k, s[2] + a[2] * k], o);

  // Die drei Ebenen wie in Onshape: u nach rechts und v nach oben auf dem Skizzenblatt, n zeigt zum Betrachter
  const EBENEN = {
    oben: { u: [1, 0, 0], v: [0, 1, 0], n: [0, 0, 1], name: "Top" },
    vorn: { u: [1, 0, 0], v: [0, 0, 1], n: [0, -1, 0], name: "Front" },
    rechts: { u: [0, 1, 0], v: [0, 0, 1], n: [1, 0, 0], name: "Right" },
  };

  /* ---------- Skizze: Jede Form wird zu einem geschlossenen Zug aus kurzen Strecken ----------
     Eine Strecke ist { a, b, g, m }: von a nach b, g ist die Nummer der Linie, zu der sie gehört, m bei Bögen die Mitte. */
  let FEIN = 48;
  function bogen(a, b, m, links, g) {
    const r = Math.hypot(a[0] - m[0], a[1] - m[1]);
    const w0 = Math.atan2(a[1] - m[1], a[0] - m[0]);
    let w = Math.atan2(b[1] - m[1], b[0] - m[0]) - w0;
    if (links && w <= NULL) w += 2 * Math.PI;
    if (!links && w >= -NULL) w -= 2 * Math.PI;
    const n = Math.max(2, Math.ceil((Math.abs(w) / (2 * Math.PI)) * FEIN));
    const P = Array.from({ length: n + 1 }, (_, i) => [
      m[0] + r * Math.cos(w0 + (w * i) / n),
      m[1] + r * Math.sin(w0 + (w * i) / n),
    ]);
    P[0] = a.slice(0, 2);
    P[n] = b.slice(0, 2);
    return P.slice(1).map((p, i) => ({ a: P[i], b: p, g, m }));
  }
  function zugAus(E) {
    // Runde Ecken: Vor und nach der Ecke bleibt eine gerade Linie, dazwischen kommt ein Bogen
    const n = E.length;
    const ort = e => (e.bis ? e.bis : e);
    const ecke = E.map((e, i) => {
      const r = Array.isArray(e) ? e[2] : 0;
      if (!r) return null;
      const p = ort(e);
      const v = ort(E[(i + n - 1) % n]);
      const w = ort(E[(i + 1) % n]);
      const zu = q => {
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
        return [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
      };
      const [d1, d2] = [zu(v), zu(w)];
      const halb = Math.acos(Math.max(-1, Math.min(1, d1[0] * d2[0] + d1[1] * d2[1]))) / 2;
      const t = r / Math.tan(halb);
      const s = [d1[0] + d2[0], d1[1] + d2[1]];
      const l = Math.hypot(...s);
      const k = r / Math.sin(halb);
      return {
        an: [p[0] + d1[0] * t, p[1] + d1[1] * t],
        ab: [p[0] + d2[0] * t, p[1] + d2[1] * t],
        m: [p[0] + (s[0] / l) * k, p[1] + (s[1] / l) * k],
        links: d1[0] * d2[1] - d1[1] * d2[0] < 0,
      };
    });
    const L = [];
    let g = 0;
    E.forEach((e, i) => {
      const von = ecke[(i + n - 1) % n]?.ab || ort(E[(i + n - 1) % n]);
      const bis = ecke[i]?.an || ort(e);
      if (e.bis && e.mitte) L.push(...bogen(von, e.bis, e.mitte, e.links, g++));
      else if (Math.hypot(von[0] - bis[0], von[1] - bis[1]) > NULL)
        L.push({ a: von.slice(0, 2), b: bis.slice(0, 2), g: g++ });
      if (ecke[i]) L.push(...bogen(ecke[i].an, ecke[i].ab, ecke[i].m, ecke[i].links, g++));
    });
    return L;
  }
  const inhalt = Z => Z.reduce((s, { a, b }) => s + a[0] * b[1] - b[0] * a[1], 0) / 2;
  const umdrehen = Z => [...Z].reverse().map(s => ({ ...s, a: s.b, b: s.a }));
  function zug(f) {
    let Z;
    if (f.rechteck) {
      const [x1, y1, x2, y2] = f.rechteck;
      const r = f.rund || 0;
      Z = zugAus([
        [x1, y1, r],
        [x2, y1, r],
        [x2, y2, r],
        [x1, y2, r],
      ]);
    } else if (f.kreis) {
      const [x, y, r] = f.kreis;
      Z = bogen([x + r, y], [x + r, y], [x, y], true, 0);
    } else if (f.vieleck) {
      const [x, y, r, n, d = 0] = f.vieleck;
      Z = zugAus(
        Array.from({ length: n }, (_, i) => {
          const w = ((d + (360 * i) / n) * Math.PI) / 180;
          return [x + r * Math.cos(w), y + r * Math.sin(w)];
        }),
      );
    } else Z = zugAus(f.punkte);
    return inhalt(Z) < 0 ? umdrehen(Z) : Z;
  }
  const liste = f => (f ? (Array.isArray(f) ? f : [f]) : []);
  // Alle Züge einer Skizze: außen gegen den Uhrzeigersinn, Löcher im Uhrzeigersinn
  const skizze = s =>
    liste(s.form).map(f => ({
      aussen: zug(f),
      innen: [...liste(f.loch), ...liste(s.loch)].map(l => umdrehen(zug(l))),
    }));

  /* ---------- Fläche mit Löchern in Dreiecke zerlegen (Ohren abschneiden) ---------- */
  const seite = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  // Liegt h von der Ecke p aus gesehen innen? a und c sind die Nachbarn von p
  const innenwinkel = (a, p, c, h) => {
    const [vor, nach] = [seite(a, p, h) > 1e-9, seite(p, c, h) > 1e-9];
    return seite(a, p, c) > 0 ? vor && nach : vor || nach;
  };
  function dreiecke({ aussen, innen }) {
    let P = aussen.map(s => s.a);
    // Jedes Loch wird mit einem Schnitt nach außen verbunden, von rechts nach links
    const L = innen
      .map(z => z.map(s => s.a))
      .sort((a, b) => Math.max(...b.map(p => p[0])) - Math.max(...a.map(p => p[0])));
    for (const H of L) {
      const i = H.reduce((m, p, j) => (p[0] > H[m][0] ? j : m), 0);
      const h = H[i];
      let ziel = -1;
      let nah = Infinity;
      P.forEach((p, j) => {
        const d = Math.hypot(p[0] - h[0], p[1] - h[1]);
        // Wirklich weiter rechts: Auf gleicher Höhe könnte der Schnitt an der Kante des Lochs selbst entlanglaufen
        if (d >= nah || p[0] < h[0] + 1e-4) return;
        // Wo schon ein Schnitt ankommt, gibt es dieselbe Ecke zweimal. Nur eine davon schaut zu diesem Loch.
        if (!innenwinkel(P[(j + P.length - 1) % P.length], p, P[(j + 1) % P.length], h)) return;
        const frei = P.every((q, k) => {
          const r = P[(k + 1) % P.length];
          if (q == p || r == p || (q[0] == p[0] && q[1] == p[1]) || (r[0] == p[0] && r[1] == p[1]))
            return true;
          return seite(h, p, q) * seite(h, p, r) > 0 || seite(q, r, h) * seite(q, r, p) > 0;
        });
        if (frei) [ziel, nah] = [j, d];
      });
      P = [...P.slice(0, ziel + 1), ...H.slice(i), ...H.slice(0, i + 1), ...P.slice(ziel)];
    }
    const D = [];
    const I = P.map((_, i) => i);
    let sperre = 0;
    while (I.length > 3 && sperre++ < 20000) {
      let bestes = -1;
      let guete = -1;
      for (let k = 0; k < I.length; k++) {
        const [a, b, c] = [P[I[(k + I.length - 1) % I.length]], P[I[k]], P[I[(k + 1) % I.length]]];
        const f = seite(a, b, c);
        if (f <= 1e-9) continue;
        const drin = I.some(i => {
          const p = P[i];
          if (p == a || p == b || p == c) return false;
          const gleich = q => Math.abs(p[0] - q[0]) < 1e-9 && Math.abs(p[1] - q[1]) < 1e-9;
          if (gleich(a) || gleich(b) || gleich(c)) return false;
          return seite(a, b, p) >= -1e-9 && seite(b, c, p) >= -1e-9 && seite(c, a, p) >= -1e-9;
        });
        if (drin) continue;
        const l = Math.max(
          Math.hypot(a[0] - c[0], a[1] - c[1]),
          Math.hypot(a[0] - b[0], a[1] - b[1]),
          Math.hypot(b[0] - c[0], b[1] - c[1]),
        );
        const q = f / (l * l);
        if (q > guete) [bestes, guete] = [k, q];
        if (q > 0.35) break;
      }
      if (bestes < 0) break;
      const k = bestes;
      D.push([P[I[(k + I.length - 1) % I.length]], P[I[k]], P[I[(k + 1) % I.length]]]);
      I.splice(k, 1);
    }
    if (I.length == 3) D.push(I.map(i => P[i]));
    return D;
  }

  /* ---------- Flächen im Raum: { p: Ecken gegen den Uhrzeigersinn von außen, n, w, N: Richtungen an den Ecken bei
     runden Flächen, s: die Fläche, zu der das Stück gehört } ---------- */
  function flaeche(p, s, N) {
    let n;
    for (let i = 1; i + 1 < p.length; i++) {
      n = kreuz(minus(p[i], p[0]), minus(p[i + 1], p[0]));
      if (lang(n) > 1e-12) break;
    }
    if (!n || lang(n) <= 1e-12) return null;
    n = eins(n);
    return { p, n, w: mal(n, p[0]), N, s };
  }
  const wenden = f => ({
    ...f,
    p: [...f.p].reverse(),
    N: f.N && [...f.N].reverse().map(n => n.map(x => -x)),
    n: f.n.map(x => -x),
    w: -f.w,
  });

  /* ---------- Austragen, Rotieren, Ausformen ---------- */
  const ort = (E, u, v, h) => summe([0, 0, 0], [E.u, u], [E.v, v], [E.n, h]);
  function austragen(s, art) {
    const E = EBENEN[s.auf || "oben"];
    const ab = s.ab || 0;
    let [a, b] = s.alles ? [-5000, 5000] : s.gegen ? [ab - s.tiefe, ab] : [ab, ab + s.tiefe];
    if (s.mittig) [a, b] = [ab - s.tiefe / 2, ab + s.tiefe / 2];
    const F = [];
    for (const z of skizze(s)) {
      for (const d of dreiecke(z)) {
        F.push(
          flaeche(
            d.map(p => ort(E, ...p, b)),
            art("deckel"),
          ),
        );
        F.push(
          flaeche(
            [...d].reverse().map(p => ort(E, ...p, a)),
            art("boden"),
          ),
        );
      }
      [z.aussen, ...z.innen].forEach((Z, k) =>
        Z.forEach(e => {
          const f = art(`${k}-${e.g}`, !!e.m);
          const P = [ort(E, ...e.a, a), ort(E, ...e.b, a), ort(E, ...e.b, b), ort(E, ...e.a, b)];
          let N = null;
          if (e.m) {
            const r = p => {
              const n = eins(summe([0, 0, 0], [E.u, p[0] - e.m[0]], [E.v, p[1] - e.m[1]]));
              // Bei Löchern und Einrundungen zeigt die Fläche zur Mitte
              const d = seite(e.a, e.b, e.m) > 0 ? 1 : -1;
              return n.map(x => x * d);
            };
            N = [r(e.a), r(e.b), r(e.b), r(e.a)];
          }
          F.push(flaeche(P, f, N));
        }),
      );
    }
    return F.filter(Boolean);
  }

  function rotieren(s, art) {
    const E = EBENEN[s.auf || "vorn"];
    const bei = s.bei || 0;
    const quer = s.achse == "u";
    // Eigene Richtungen: R vom Mittelpunkt weg, T entlang der Achse, W in Drehrichtung
    const [R, T] = quer ? [E.v, E.u] : [E.u, E.v];
    const W = kreuz(T, R);
    const A = summe([0, 0, 0], [E.n, s.ab || 0], [quer ? E.v : E.u, bei]);
    const um = p => (quer ? [p[1] - bei, p[0]] : [p[0] - bei, p[1]]);
    const voll = (s.winkel || 360) >= 360;
    const n = Math.max(3, Math.round((FEIN * (voll ? 360 : s.winkel)) / 360));
    const w = i => (((voll ? 360 : s.winkel) * Math.PI) / 180 / n) * (voll ? i % n : i);
    const raum = ([r, t], i) => summe(A, [R, r * Math.cos(w(i))], [W, r * Math.sin(w(i))], [T, t]);
    const F = [];
    for (const z of skizze(s)) {
      const Z = [z.aussen, ...z.innen].map(L =>
        L.map(e => ({ ...e, a: um(e.a), b: um(e.b), m: e.m && um(e.m) })),
      );
      const dreh = quer ? Z.map(umdrehen) : Z;
      dreh.forEach((L, k) =>
        L.forEach(e => {
          const [[r1, t1], [r2, t2]] = [e.a, e.b];
          if (Math.abs(r1) < NULL && Math.abs(r2) < NULL) return;
          const eben = !e.m && Math.abs(t1 - t2) < NULL;
          const f = art(`r${k}-${e.g}`, !eben);
          const l = Math.hypot(r2 - r1, t2 - t1);
          const nn = p => {
            if (!e.m) return [(t2 - t1) / l, -(r2 - r1) / l];
            const d = Math.hypot(p[0] - e.m[0], p[1] - e.m[1]);
            const v = seite(e.a, e.b, e.m) > 0 ? 1 : -1;
            return [((p[0] - e.m[0]) / d) * v, ((p[1] - e.m[1]) / d) * v];
          };
          const dir = (p, i) => {
            const [a, b] = nn(p);
            return summe([0, 0, 0], [R, a * Math.cos(w(i))], [W, a * Math.sin(w(i))], [T, b]);
          };
          for (let i = 0; i < n; i++) {
            const Q = [
              [e.a, i],
              [e.a, i + 1],
              [e.b, i + 1],
              [e.b, i],
            ].filter(([p], j) => Math.abs(p[0]) > NULL || j == 0 || j == 2);
            // Auf der Achse fallen zwei Ecken zusammen: Dreieck statt Viereck
            const P =
              Math.abs(r1) < NULL ? [Q[0], Q.at(-2), Q.at(-1)] : Math.abs(r2) < NULL ? [Q[0], Q[1], Q[2]] : Q;
            F.push(
              flaeche(
                P.map(([p, j]) => raum(p, j)),
                f,
                eben ? null : P.map(([p, j]) => dir(p, j)),
              ),
            );
          }
        }),
      );
      if (!voll)
        for (const d of dreiecke({ aussen: dreh[0], innen: dreh.slice(1) })) {
          F.push(
            flaeche(
              d.map(p => raum(p, 0)),
              art("anfang"),
            ),
          );
          F.push(
            flaeche(
              [...d].reverse().map(p => raum(p, n)),
              art("ende"),
            ),
          );
        }
    }
    return F.filter(Boolean);
  }

  function ausformung(s, art) {
    const E = EBENEN[s.auf || "oben"];
    const ab = s.ab || 0;
    const h = ab + (s.gegen ? -s.tiefe : s.tiefe);
    const [z] = skizze(s);
    const U = z.aussen.map(e => e.a);
    const F = [];
    const dreh = s.gegen ? p => [...p].reverse() : p => p;
    for (const d of dreiecke(z))
      F.push(
        flaeche(
          dreh([...d].reverse()).map(p => ort(E, ...p, ab)),
          art("boden"),
        ),
      );
    if (s.spitze) {
      U.forEach((p, i) =>
        F.push(
          flaeche(
            dreh([ort(E, ...p, ab), ort(E, ...U[(i + 1) % U.length], ab), ort(E, ...s.spitze, h)]),
            art("s" + i),
          ),
        ),
      );
      return F.filter(Boolean);
    }
    const O = skizze({ form: s.oben })[0];
    const V = O.aussen.map(e => e.a);
    for (const d of dreiecke(O))
      F.push(
        flaeche(
          dreh(d).map(p => ort(E, ...p, h)),
          art("deckel"),
        ),
      );
    U.forEach((p, i) => {
      const j = (i + 1) % U.length;
      const Q = [ort(E, ...p, ab), ort(E, ...U[j], ab), ort(E, ...V[j], h), ort(E, ...V[i], h)];
      const f = flaeche(dreh(Q), art("s" + i));
      if (Math.abs(mal(f.n, Q[3]) - f.w) < 1e-4 && Math.abs(mal(f.n, Q[2]) - f.w) < 1e-4) F.push(f);
      else
        F.push(
          flaeche(dreh([Q[0], Q[1], Q[2]]), art("s" + i)),
          flaeche(dreh([Q[0], Q[2], Q[3]]), art("s" + i)),
        );
    });
    return F.filter(Boolean);
  }

  /* ---------- Dazu und weg: Jeder Körper wird an seinen Flächen in vorne und hinten zerlegt, immer weiter, bis man
     für jedes Stück weiß, ob es innen oder außen liegt (BSP-Baum). ---------- */
  function teile(e, f, vorn, hinten, gleichVorn, gleichHinten) {
    const d = f.p.map(p => mal(e.n, p) - e.w);
    const art = d.map(x => (x > NULL ? 1 : x < -NULL ? 2 : 0));
    const alle = art.reduce((a, b) => a | b, 0);
    if (!alle) return (mal(e.n, f.n) > 0 ? gleichVorn : gleichHinten).push(f);
    if (alle == 1) return vorn.push(f);
    if (alle == 2) return hinten.push(f);
    const V = [[], []];
    const H = [[], []];
    f.p.forEach((a, i) => {
      const j = (i + 1) % f.p.length;
      const na = f.N?.[i];
      if (art[i] != 2) (V[0].push(a), V[1].push(na));
      if (art[i] != 1) (H[0].push(a), H[1].push(na));
      if ((art[i] | art[j]) == 3) {
        const t = d[i] / (d[i] - d[j]);
        const p = misch(a, f.p[j], t);
        const n = f.N && eins(misch(na, f.N[j], t));
        (V[0].push(p), V[1].push(n), H[0].push(p), H[1].push(n));
      }
    });
    const neu = ([p, N]) => ({ ...f, p, N: f.N && N });
    if (V[0].length > 2) vorn.push(neu(V));
    if (H[0].length > 2) hinten.push(neu(H));
  }
  // Der Baum wird ohne Rekursion aufgebaut, damit auch feine Rundungen keinen Stapelüberlauf auslösen
  function baum(F, k = {}) {
    const S = [[k, [...F]]];
    while (S.length) {
      const [k, F] = S.pop();
      if (!F.length) continue;
      if (!k.e) {
        // Große ebene Flächen zuerst: Dann wird weniger zerschnitten
        const f = F.find(f => !f.N) || F[F.length >> 1];
        k.e = { n: f.n, w: f.w };
        // Die Fläche selbst gehört immer hierher. Sonst käme man wegen winziger Rundungsfehler nie ans Ende.
        k.F = [f];
        F.splice(F.indexOf(f), 1);
      }
      const V = [];
      const H = [];
      for (const f of F) teile(k.e, f, V, H, k.F, k.F);
      if (V.length) S.push([(k.v ||= {}), V]);
      if (H.length) S.push([(k.h ||= {}), H]);
    }
    return k;
  }
  const alleF = k => {
    const L = [];
    const S = [k];
    while (S.length) {
      const k = S.pop();
      if (!k) continue;
      if (k.F) L.push(...k.F);
      S.push(k.v, k.h);
    }
    return L;
  };
  const kehre = k => {
    const S = [k];
    while (S.length) {
      const k = S.pop();
      if (!k?.e) continue;
      k.F = k.F.map(wenden);
      k.e = { n: k.e.n.map(x => -x), w: -k.e.w };
      [k.v, k.h] = [k.h, k.v];
      S.push(k.v, k.h);
    }
    return k;
  };
  // Alles wegwerfen, was im Körper k liegt
  function stutze(k, F) {
    const L = [];
    const S = [[k, F]];
    while (S.length) {
      const [k, F] = S.pop();
      if (!k?.e) {
        L.push(...F);
        continue;
      }
      const V = [];
      const H = [];
      for (const f of F) teile(k.e, f, V, H, V, H);
      if (V.length) S.push([k.v, V]);
      if (H.length && k.h?.e) S.push([k.h, H]);
    }
    return L;
  }
  const stutzeBaum = (k, durch) => {
    const S = [k];
    while (S.length) {
      const k = S.pop();
      if (!k?.e) continue;
      k.F = stutze(durch, k.F);
      S.push(k.v, k.h);
    }
  };
  function plus(F, G) {
    const a = baum(F);
    const b = baum(G);
    stutzeBaum(a, b);
    stutzeBaum(b, a);
    kehre(b);
    stutzeBaum(b, a);
    kehre(b);
    return [...alleF(a), ...alleF(b)];
  }
  function weg(F, G) {
    const a = baum(F);
    const b = baum(G);
    kehre(a);
    stutzeBaum(a, b);
    stutzeBaum(b, a);
    kehre(b);
    stutzeBaum(b, a);
    kehre(b);
    return [...alleF(a).map(wenden), ...alleF(b).map(wenden)];
  }
  const schnitt = (F, G) => {
    const a = baum(F);
    const b = baum(G);
    kehre(a);
    stutzeBaum(b, a);
    kehre(b);
    stutzeBaum(a, b);
    stutzeBaum(b, a);
    return [...alleF(a).map(wenden), ...alleF(b).map(wenden)];
  };

  /* ---------- Aufräumen ----------
     Nach dem Zerlegen besteht jede Fläche aus vielen Streifen. Hier werden Stücke, die in derselben Ebene liegen,
     wieder zu einer Fläche verbunden und danach mit wenigen Dreiecken gefüllt. Alle Nachbarn benutzen dieselben Ecken,
     deshalb ist das Modell danach dicht, so wie es der 3D-Drucker braucht. ---------- */
  const R = 4e-5;
  function ecken() {
    const E = [];
    const gitter = new Map();
    const nummer = p => {
      const [a, b, c] = p.map(x => Math.floor(x / R));
      for (let i = -1; i < 2; i++)
        for (let j = -1; j < 2; j++)
          for (let k = -1; k < 2; k++)
            for (const n of gitter.get(`${a + i},${b + j},${c + k}`) || [])
              if (lang(minus(E[n], p)) < R / 2) return n;
      E.push(p);
      const s = `${a},${b},${c}`;
      if (!gitter.has(s)) gitter.set(s, []);
      gitter.get(s).push(E.length - 1);
      return E.length - 1;
    };
    return { E, nummer };
  }
  // Findet alle Ecken, die mitten auf einer Kante liegen
  function aufKante(E) {
    const G = 6;
    const grob = new Map();
    E.forEach((p, n) => {
      const s = p.map(x => Math.floor(x / G)).join();
      if (!grob.has(s)) grob.set(s, []);
      grob.get(s).push(n);
    });
    return (a, b) => {
      const [p, q] = [E[a], E[b]];
      const d = minus(q, p);
      const l = lang(d);
      const von = i => Math.floor((Math.min(p[i], q[i]) - R) / G);
      const bis = i => Math.floor((Math.max(p[i], q[i]) + R) / G);
      const T = [];
      for (let i = von(0); i <= bis(0); i++)
        for (let j = von(1); j <= bis(1); j++)
          for (let k = von(2); k <= bis(2); k++)
            for (const n of grob.get(`${i},${j},${k}`) || []) {
              if (n == a || n == b) continue;
              const v = minus(E[n], p);
              const t = mal(v, d) / (l * l);
              if (t > 0 && t < 1 && lang(summe(v, [d, -t])) < R) T.push([t, n]);
            }
      return T.sort((x, y) => x[0] - y[0]).map(x => x[1]);
    };
  }
  const lage = f => f.n.map(x => Math.round(x * 2000) || 0).join() + "|" + Math.round(f.w * 100);
  function raeumAuf(flaechen) {
    const { E, nummer } = ecken();
    const F = flaechen.map(f => ({ f, L: f.p.map(nummer) }));
    const zwischen = aufKante(E);
    const gruppen = new Map();
    for (const { f, L } of F) {
      // Fast gleiche Lagen zählen als eine, sonst bleiben beim Runden Nähte stehen
      const k = (f.s.rund ? f.s.name : "") + lage(f);
      if (!gruppen.has(k)) gruppen.set(k, { f, K: new Map(), N: new Map() });
      const g = gruppen.get(k);
      L.forEach((a, i) => {
        if (f.N) g.N.set(a, f.N[i]);
        const M = [a, ...zwischen(a, L[(i + 1) % L.length]), L[(i + 1) % L.length]];
        for (let j = 1; j < M.length; j++) {
          const [x, y] = [M[j - 1], M[j]];
          if (x == y) continue;
          const gegen = g.K.get(y)?.indexOf(x) ?? -1;
          if (gegen >= 0) g.K.get(y).splice(gegen, 1);
          else g.K.set(x, [...(g.K.get(x) || []), y]);
        }
        if (f.N) for (const m of M) if (!g.N.has(m)) g.N.set(m, null);
      });
    }
    // Ränder zu geschlossenen Zügen verbinden
    const alle = [];
    for (const g of gruppen.values()) {
      const n = g.f.n;
      const hilf = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      const u = eins(kreuz(hilf, n));
      const v = kreuz(n, u);
      g.flach = i => [mal(E[i], u), mal(E[i], v)];
      g.Z = [];
      for (const [start, Z] of g.K)
        while (Z.length) {
          const zug = [start];
          let [vor, jetzt] = [start, Z.pop()];
          let sperre = 0;
          while (jetzt != start && sperre++ < 100000) {
            zug.push(jetzt);
            const W = g.K.get(jetzt);
            if (!W?.length) return null;
            let j = 0;
            if (W.length > 1) {
              // Treffen sich mehrere Ränder in einer Ecke, geht es scharf links weiter
              const [a, b] = [g.flach(vor), g.flach(jetzt)];
              const r = Math.atan2(b[1] - a[1], b[0] - a[0]);
              const w = W.map(x => {
                const c = g.flach(x);
                return (Math.atan2(c[1] - b[1], c[0] - b[0]) - r + 5 * Math.PI) % (2 * Math.PI);
              });
              j = w.indexOf(Math.max(...w));
            }
            [vor, jetzt] = [jetzt, W.splice(j, 1)[0]];
          }
          if (jetzt != start) return null;
          g.Z.push(zug);
        }
      alle.push(g);
    }
    // Ecken auf einer geraden Kante fallen weg, aber nur, wenn kein Nachbar dort abbiegt
    const biegt = new Set();
    for (const g of alle)
      for (const Z of g.Z)
        Z.forEach((b, i) => {
          const [a, c] = [E[Z[(i + Z.length - 1) % Z.length]], E[Z[(i + 1) % Z.length]]];
          const [d, e] = [minus(E[b], a), minus(c, E[b])];
          // Abstand der Ecke von der Linie zwischen ihren Nachbarn
          if (lang(kreuz(d, e)) > 6e-5 * lang(minus(c, a)) || mal(d, e) < 0) biegt.add(b);
        });
    const aus = [];
    for (const g of alle) {
      const Z = g.Z.map(z => z.filter(i => biegt.has(i))).filter(z => z.length > 2);
      const M = Z.map(z => {
        const P = z.map(i => Object.assign(g.flach(i), { i }));
        return {
          P,
          A:
            P.reduce((s, p, i) => s + p[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * p[1], 0) /
            2,
        };
      });
      const drin = ([x, y], P) =>
        P.reduce((d, a, i) => {
          const b = P[(i + 1) % P.length];
          return a[1] > y != b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] ? !d : d;
        }, false);
      const AUS = M.filter(m => m.A > 1e-9).map(m => ({ ...m, H: [] }));
      for (const h of M.filter(m => m.A < -1e-9)) {
        // Ein Punkt knapp innerhalb des Lochrandes entscheidet, zu welcher Fläche das Loch gehört
        const [a, b] = h.P;
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const q = [
          (a[0] + b[0]) / 2 - ((b[1] - a[1]) / l) * -1e-4,
          (a[1] + b[1]) / 2 - ((b[0] - a[0]) / l) * 1e-4,
        ];
        const wo = AUS.filter(m => drin(q, m.P)).sort((x, y) => x.A - y.A)[0] || AUS[0];
        wo?.H.push(h.P);
      }
      for (const m of AUS) {
        const strich = P => P.map((p, i) => ({ a: p, b: P[(i + 1) % P.length] }));
        for (const d of dreiecke({ aussen: strich(m.P), innen: m.H.map(strich) })) {
          const f = flaeche(
            d.map(p => E[p.i]),
            g.f.s,
            g.f.N && d.map(p => g.N.get(p.i) || g.f.n),
          );
          if (f) aus.push({ ...f, n: g.f.n, w: g.f.w });
        }
      }
    }
    return aus;
  }
  // Klappt das Aufräumen einmal nicht, bleibt das Modell, wie es ist
  const sauber = F => raeumAuf(F) || F;

  /* ---------- Bauplan ausführen ---------- */
  const TUN = { austragen, rotieren, ausformung };
  function koerper(s, i = 0) {
    const S = {};
    const art = (name, rund = false) => (S[name] ||= { rund, i, farbe: s.farbe, name: `${i}-${name}` });
    return TUN[s.tu || "austragen"](s, art);
  }
  // Mehrere Formen in einer Skizze kommen nacheinander dran. Das geht viel schneller als alle auf einmal.
  const einzeln = (s, i) => {
    const F = liste(s.form);
    return F.map((form, j) => {
      const K = koerper({ ...s, form }, i);
      if (j) for (const f of K) f.s.name = `${j}.${f.s.name.replace(/^\d+\./, "")}`;
      return K;
    });
  };
  function baue(plan, o = {}) {
    const alt = FEIN;
    FEIN = o.fein || 48;
    let T = [];
    try {
      plan.slice(0, o.bis ?? plan.length).forEach((s, i) => {
        const was = s.was || (i ? "dazu" : "neu");
        for (const F of einzeln(s, i)) {
          if (was == "neu" || !T.length) T.push(sauber(F));
          else if (was == "dazu") {
            const j = s.zu ?? T.length - 1;
            T[j] = sauber(plus(T[j], F));
          } else T = T.map(t => sauber((was == "weg" ? weg : schnitt)(t, F)));
        }
      });
    } finally {
      FEIN = alt;
    }
    return { teile: T, flaechen: T.flat() };
  }

  /* ---------- Messen ---------- */
  const volumen = m =>
    m.flaechen.reduce(
      (v, f) => v + f.p.slice(2).reduce((s, p, i) => s + mal(f.p[0], kreuz(f.p[i + 1], p)), 0),
      0,
    ) / 6;
  const oberflaeche = m =>
    m.flaechen.reduce(
      (s, f) =>
        s +
        mal(
          f.n,
          f.p
            .slice(2)
            .reduce(
              (s, p, i) => summe(s, [kreuz(minus(f.p[i + 1], f.p[0]), minus(p, f.p[0])), 0.5]),
              [0, 0, 0],
            ),
        ),
      0,
    );
  const grenzen = m =>
    [0, 1, 2].map(i =>
      m.flaechen.reduce(
        ([a, b], f) => [Math.min(a, ...f.p.map(p => p[i])), Math.max(b, ...f.p.map(p => p[i]))],
        [Infinity, -Infinity],
      ),
    );
  const schwerpunkt = m => {
    let v = 0;
    let s = [0, 0, 0];
    for (const f of m.flaechen)
      for (let i = 2; i < f.p.length; i++) {
        const d = mal(f.p[0], kreuz(f.p[i - 1], f.p[i])) / 6;
        v += d;
        s = summe(s, [f.p[0], d / 4], [f.p[i - 1], d / 4], [f.p[i], d / 4]);
      }
    return s.map(x => x / v);
  };

  /* ---------- Dreiecke für den Maler: Ecken, Richtungen, Nummer der Fläche (für die schwarzen Kanten), Farbe ---------- */
  function netz(m, farbe = () => 0) {
    const P = [];
    const N = [];
    const G = [];
    const C = [];
    const nr = new Map();
    const rund = [0];
    const gruppe = f => {
      const k = f.s.rund
        ? "r" + f.s.name
        : f.n.map(x => Math.round(x * 500) || 0).join() + "|" + Math.round(f.w * 50);
      if (!nr.has(k)) {
        nr.set(k, nr.size + 1);
        rund.push(f.s.rund ? 1 : 0);
      }
      return nr.get(k);
    };
    for (const f of m.flaechen) {
      const g = gruppe(f);
      const c = farbe(f);
      for (let i = 2; i < f.p.length; i++)
        for (const j of [0, i - 1, i]) {
          P.push(...f.p[j]);
          N.push(...(f.N ? f.N[j] : f.n));
        }
      for (let i = 2; i < f.p.length; i++) {
        G.push(g);
        C.push(c);
      }
    }
    return {
      P: Float32Array.from(P),
      N: Float32Array.from(N),
      G: Uint16Array.from(G),
      C: Uint8Array.from(C),
      rund: Uint8Array.from(rund),
    };
  }

  /* ---------- Ecken und Dreiecke für die Druckdatei ---------- */
  function dicht(flaechen) {
    const { E, nummer } = ecken();
    const D = [];
    for (const f of flaechen) {
      const L = f.p.map(nummer);
      for (let i = 2; i < L.length; i++)
        if (L[0] != L[i - 1] && L[i - 1] != L[i] && L[i] != L[0]) D.push([L[0], L[i - 1], L[i]]);
    }
    return { ecken: E, dreiecke: D };
  }
  // Wie viele Kanten haben kein passendes Gegenstück? 0 heißt: Das Modell ist dicht.
  function luecken({ dreiecke }) {
    const K = new Map();
    for (const d of dreiecke)
      d.forEach((a, i) => {
        const b = d[(i + 1) % 3];
        const s = a < b ? `${a},${b}` : `${b},${a}`;
        K.set(s, (K.get(s) || 0) + (a < b ? 1 : -1));
      });
    return [...K.values()].filter(Boolean).length;
  }

  // Fertige Flächen für eine weitere Rechnung kopieren
  const baueFlach = F => F.map(f => ({ ...f }));

  return {
    EBENEN,
    baue,
    baueFlach,
    koerper,
    skizze,
    zug,
    plus: (a, b) => sauber(plus(a, b)),
    weg: (a, b) => sauber(weg(a, b)),
    schnitt: (a, b) => sauber(schnitt(a, b)),
    volumen,
    oberflaeche,
    grenzen,
    schwerpunkt,
    netz,
    dicht,
    luecken,
    ort,
  };
})();

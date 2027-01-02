/* Keyframe-Studio, der Rechenteil: Aus wenigen Schlüsselbildern werden alle Bilder dazwischen. Kommt ohne Browser aus,
   tests/trick.js rechnet alles nach. Auch die Bilder zu Modul 2.8.2 sind damit gemacht (erzeuger/bilder-2-8-2.js).

   Ein Werk W:
     { dauer: 4 (Sekunden), fps: 25, grund: "himmel", ebenen: [E, …] }   Bühne 960 × 540, die erste Ebene liegt ganz hinten
   Eine Ebene E:
     { id, n: "Ball", art: "form" | "text" | "figur" | "bild", keys: [K, …],
       u: false      ohne Umriss
       pfad          bei art "text": die Buchstaben als Pfad
       f             bei art "figur": welche Puppe (puppen.js), look: ihre Kleider
       daten, b, h   bei art "bild": Adresse und Größe des Bilds }
   Ein Schlüsselbild K:
     { t,            Zeitpunkt in Sekunden
       x, y,         Mitte
       b, h,         Breite und Höhe, 1 ist die Ausgangsgröße
       w, d,         Winkel in Grad, Deckkraft 0 bis 1
       c, form,      Farbe und Form (bei art "form"), pose: Haltung (bei art "figur")
       z: "gleich",  Übergang zum nächsten Schlüsselbild, siehe ZUEGE
       g: [dx, dy] } Bogen: So weit liegt die Mitte des Wegs neben der geraden Strecke

   TWEEN.wert(E, t)        Zustand einer Ebene zur Zeit t
   TWEEN.liste(W, t)       alles, was zur Zeit t zu sehen ist, als Zeichenliste. Daraus machen
   TWEEN.svg(W, t)           … ein SVG-Bild und
   TWEEN.male(ctx, W, t, { b, h, bilder })   … eine Zeichnung auf der Leinwand
   TWEEN.film(W, { takt })   ein bewegtes SVG mit <animate>. takt: 6 → ruckelt mit sechs Bildern in der Sekunde */
const TWEEN = (() => {
  const [B, H] = [960, 540];
  const S = "#11181b";

  /* ---------- Pfade: Jeder wird einmal gelesen und besteht danach nur noch aus M, L, C und Z ---------- */
  const gelesen = new Map();
  function lies(d) {
    if (gelesen.has(d)) return gelesen.get(d);
    const T = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) || [];
    const P = [];
    let [i, x, y, mx, my, bef, vor] = [0, 0, 0, 0, 0, "", null];
    const zahl = () => +T[i++];
    while (i < T.length) {
      if (/[a-zA-Z]/.test(T[i])) bef = T[i++];
      const r = bef == bef.toLowerCase();
      const X = () => zahl() + (r ? x : 0);
      const Y = () => zahl() + (r ? y : 0);
      const B_ = bef.toUpperCase();
      let griff = null;
      if (B_ == "Z") {
        P.push(["Z"]);
        [x, y] = [mx, my];
      } else if (B_ == "M") {
        const p = [X(), Y()];
        [x, y] = [mx, my] = p;
        P.push(["M", x, y]);
        bef = r ? "l" : "L";
      } else if (B_ == "L" || B_ == "H" || B_ == "V") {
        const p = B_ == "H" ? [X(), y] : B_ == "V" ? [x, Y()] : [X(), Y()];
        [x, y] = p;
        P.push(["L", x, y]);
      } else if (B_ == "C" || B_ == "S") {
        const a = B_ == "C" ? [X(), Y()] : vor?.[0] == "C" ? [2 * x - vor[1], 2 * y - vor[2]] : [x, y];
        const b = [X(), Y()];
        const p = [X(), Y()];
        P.push(["C", ...a, ...b, ...p]);
        griff = ["C", ...b];
        [x, y] = p;
      } else if (B_ == "Q" || B_ == "T") {
        const a = B_ == "Q" ? [X(), Y()] : vor?.[0] == "Q" ? [2 * x - vor[1], 2 * y - vor[2]] : [x, y];
        const p = [X(), Y()];
        P.push(["C", x + ((a[0] - x) * 2) / 3, y + ((a[1] - y) * 2) / 3, p[0] + ((a[0] - p[0]) * 2) / 3, p[1] + ((a[1] - p[1]) * 2) / 3, ...p]); // prettier-ignore
        griff = ["Q", ...a];
        [x, y] = p;
      } else if (B_ == "A") {
        const A = [zahl(), zahl(), zahl(), zahl(), zahl()];
        const p = [X(), Y()];
        P.push(...bogen(x, y, ...A, ...p));
        [x, y] = p;
      } else throw new Error("Pfad: " + bef);
      vor = griff;
    }
    if (gelesen.size > 4000) gelesen.clear();
    gelesen.set(d, P);
    return P;
  }
  // Ein Bogen einer Ellipse als Kurven, Rechenweg aus dem SVG-Standard
  function bogen(x1, y1, rx, ry, w, gross, rechts, x2, y2) {
    if (!rx || !ry) return [["L", x2, y2]];
    const f = (w * Math.PI) / 180;
    const [c, s] = [Math.cos(f), Math.sin(f)];
    const [dx, dy] = [(x1 - x2) / 2, (y1 - y2) / 2];
    const [px, py] = [c * dx + s * dy, -s * dx + c * dy];
    const l = (px / rx) ** 2 + (py / ry) ** 2;
    if (l > 1) [rx, ry] = [rx * Math.sqrt(l), ry * Math.sqrt(l)];
    const q = Math.sqrt(
      Math.max(0, (rx * rx * ry * ry - rx * rx * py * py - ry * ry * px * px) / (rx * rx * py * py + ry * ry * px * px)),
    ) * (!!gross == !!rechts ? -1 : 1); // prettier-ignore
    const [mx, my] = [(q * rx * py) / ry, (-q * ry * px) / rx];
    const [cx, cy] = [c * mx - s * my + (x1 + x2) / 2, s * mx + c * my + (y1 + y2) / 2];
    const a1 = Math.atan2((py - my) / ry, (px - mx) / rx);
    let da = Math.atan2((-py - my) / ry, (-px - mx) / rx) - a1;
    if (rechts && da < 0) da += 2 * Math.PI;
    if (!rechts && da > 0) da -= 2 * Math.PI;
    const n = Math.ceil(Math.abs(da) / (Math.PI / 2) - 1e-6);
    const k = (4 / 3) * Math.tan(da / n / 4);
    const P = (u, v) => [cx + c * rx * u - s * ry * v, cy + s * rx * u + c * ry * v];
    return Array.from({ length: n }, (_, i) => {
      const [a, b] = [a1 + (da * i) / n, a1 + (da * (i + 1)) / n];
      const [ca, sa, cb, sb] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)];
      return ["C", ...P(ca - k * sa, sa + k * ca), ...P(cb + k * sb, sb - k * cb), ...P(cb, sb)];
    });
  }
  // m = [a, b, c, d, e, f] wie in SVG: x' = ax + cy + e, y' = bx + dy + f
  const mal = (m, n) => [
    m[0] * n[0] + m[2] * n[1],
    m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3],
    m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4],
    m[1] * n[4] + m[3] * n[5] + m[5],
  ];
  const lage = (x = 0, y = 0, w = 0, b = 1, h = b) => {
    const f = (w * Math.PI) / 180;
    const [c, s] = [Math.cos(f), Math.sin(f)];
    return [c * b, s * b, -s * h, c * h, x, y];
  };
  const punkt = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const setze = (P, m) =>
    P.map(z => {
      const a = [z[0]];
      for (let i = 1; i < z.length; i += 2)
        a.push(m[0] * z[i] + m[2] * z[i + 1] + m[4], m[1] * z[i] + m[3] * z[i + 1] + m[5]);
      return a;
    });
  const rund = x => +x.toFixed(1);
  const text = P => P.map(z => z[0] + z.slice(1).map(rund).join(" ")).join("");

  // n Punkte im gleichen Abstand auf dem Umriss, im Uhrzeigersinn, Beginn ganz oben
  function umriss(P, n) {
    const R = [];
    let [x, y] = [0, 0];
    for (const z of P) {
      if (z[0] == "M" && R.length) break; // nur der erste Umriss zählt
      if (z[0] == "M" || z[0] == "L") {
        [x, y] = [z[1], z[2]];
        R.push([x, y]);
      } else if (z[0] == "C") {
        for (let i = 1; i <= 16; i++) {
          const [t, s] = [i / 16, 1 - i / 16];
          const f = j => s * s * s * (j ? y : x) + 3 * s * s * t * z[1 + j] + 3 * s * t * t * z[3 + j] + t * t * t * z[5 + j]; // prettier-ignore
          R.push([f(0), f(1)]);
        }
        [x, y] = [z[5], z[6]];
      }
    }
    R.push(R[0]);
    const weg = [0];
    for (let i = 1; i < R.length; i++)
      weg.push(weg[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
    const ganz = weg[weg.length - 1];
    let j = 1;
    let Q = Array.from({ length: n }, (_, i) => {
      const s = (ganz * i) / n;
      while (j < weg.length - 1 && weg[j] < s) j++;
      const u = (s - weg[j - 1]) / Math.max(1e-9, weg[j] - weg[j - 1]);
      return [R[j - 1][0] + (R[j][0] - R[j - 1][0]) * u, R[j - 1][1] + (R[j][1] - R[j - 1][1]) * u];
    });
    const flaeche = Q.reduce((s, p, i) => s + p[0] * Q[(i + 1) % n][1] - Q[(i + 1) % n][0] * p[1], 0);
    if (flaeche < 0) Q.reverse();
    let o = 0;
    Q.forEach((p, i) => {
      if (Math.atan2(p[0], -p[1]) ** 2 < Math.atan2(Q[o][0], -Q[o][1]) ** 2) o = i;
    });
    return [...Q.slice(o), ...Q.slice(0, o)];
  }
  const vieleck = Q => Q.map((p, i) => [i ? "L" : "M", ...p]).concat([["Z"]]);

  /* ---------- Formen: etwa 120 breit und hoch, die Mitte liegt bei 0 | 0 ---------- */
  const zacken = (n, a, i, w = -90) =>
    "M" + Array.from({ length: n * 2 }, (_, k) => {
      const [r, f] = [k % 2 ? i : a, ((w + (k * 180) / n) * Math.PI) / 180];
      return `${(r * Math.cos(f)).toFixed(1)} ${(r * Math.sin(f)).toFixed(1)}`;
    }).join("L") + "Z"; // prettier-ignore
  const FORMEN = {
    kreis: ["Kreis", "M0 -60A60 60 0 0 1 60 0A60 60 0 0 1 0 60A60 60 0 0 1 -60 0A60 60 0 0 1 0 -60Z"],
    quadrat: ["Quadrat", "M-54 -54H54V54H-54Z"],
    dreieck: ["Dreieck", "M0 -62L64 50H-64Z"],
    sechseck: ["Sechseck", "M0 -62L54 -31V31L0 62L-54 31V-31Z"],
    stern: ["Stern", zacken(5, 66, 29)],
    herz: ["Herz", "M0 -34C-8 -52 -24 -60 -38 -56C-66 -48 -68 -6 0 56C68 -6 66 -48 38 -56C24 -60 8 -52 0 -34Z"],
    tropfen: ["Tropfen", "M0 -66C14 -34 46 -8 46 22A46 46 0 0 1 -46 22C-46 -8 -14 -34 0 -66Z"],
    blatt: ["Blatt", "M0 -66C54 -34 58 30 0 62C-58 30 -54 -34 0 -66Z"],
    wolke: ["Wolke", "M14 -28C36 -44 64 -22 55 2C82 4 80 36 50 36H-44C-80 36 -82 -8 -48 -10C-50 -48 0 -58 14 -28Z"],
    blitz: ["Blitz", "M12 -66L-38 10H-6L-14 66L40 -16H6Z"],
    mond: ["Mond", "M22 -58A60 60 0 1 0 22 58A48 48 0 1 1 22 -58Z"],
    pfeil: ["Pfeil", "M62 0L10 48V19H-60V-19H10V-48Z"],
  }; // prettier-ignore
  const ECKEN = 72;
  const umrisse = {};
  const ring = f => (umrisse[f] ||= umriss(lies((FORMEN[f] || FORMEN.kreis)[1]), ECKEN));

  /* ---------- Übergänge: Kurve mit zwei Griffen wie cubic-bezier in CSS und keySplines in SVG ---------- */
  const D = 1 / 3;
  const ZUEGE = {
    gleich: ["gleichmäßig", [D, D, 2 * D, 2 * D]],
    los: ["langsam los", [D, 0, 2 * D, D]], // genau die Parabel s = t², also freier Fall
    stopp: ["langsam stopp", [D, 2 * D, 2 * D, 1]], // rückwärts: ein Wurf nach oben
    weich: ["weich", [0.42, 0, 0.58, 1]],
    feder: ["federt nach", null],
    halt: ["bleibt stehen", null],
  };
  function zug(z, u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    if (z == "halt") return 0;
    if (z == "gleich" || !ZUEGE[z]) return u;
    if (z == "feder") return 1 - Math.cos(3 * Math.PI * u) * (1 - u) ** 2.2;
    const [a, b, c, d] = ZUEGE[z][1];
    const f = (p, q, s) => 3 * p * s * (1 - s) ** 2 + 3 * q * s * s * (1 - s) + s ** 3;
    let [u0, u1] = [0, 1];
    for (let i = 0; i < 24; i++) {
      const m = (u0 + u1) / 2;
      if (f(a, c, m) < u) u0 = m;
      else u1 = m;
    }
    return f(b, d, (u0 + u1) / 2);
  }

  /* ---------- Zwischenwerte ---------- */
  const GRUND = { x: B / 2, y: H / 2, b: 1, h: 1, w: 0, d: 1, c: "#e2432f", form: "kreis", z: "gleich" };
  const neu = o => ({ t: 0, ...GRUND, ...o });
  const misch = (a, b, e) => a + (b - a) * e;
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const farbe = (a, b, e) => {
    if (a == b) return a;
    const [p, q] = [rgb(a), rgb(b)];
    return "#" + p.map((x, i) => Math.round(Math.max(0, Math.min(255, misch(x, q[i], e)))).toString(16).padStart(2, "0")).join(""); // prettier-ignore
  };
  // Haltungen bestehen nur aus Zahlen und Listen von Zahlen
  const haltung = (p = {}, q = {}, e) => {
    const z = {};
    for (const k of new Set([...Object.keys(p), ...Object.keys(q)])) {
      const [a, b] = [p[k] ?? q[k], q[k] ?? p[k]];
      z[k] = Array.isArray(a) ? a.map((x, i) => misch(x, b[i], e)) : misch(a, b, e);
    }
    return z;
  };
  /* Text → Umriss der Buchstaben, Mitte bei 0 | 0, Großbuchstaben etwa 90 hoch. Die Schriften kommen aus buchstaben.js */
  function textpfad(t, schrift = "poppins") {
    const Z = ALLES.schriften?.[schrift] || ALLES.schriften?.poppins;
    if (!Z) return "";
    const P = [];
    let x = 0;
    for (const c of t) {
      const [breit, d] = Z.z[c] || Z.z[" "];
      if (d) P.push(...setze(lies(d), [0.13, 0, 0, 0.13, x, 0]));
      x += breit * 0.13;
    }
    return text(setze(P, [1, 0, 0, 1, -x / 2, Z.gross * 0.065]));
  }
  /* Aus kurzen Angaben ein vollständiges Werk machen: Bei Schlüsselbildern genügt, was sich gegenüber dem vorigen ändert */
  function werk(q) {
    const W = JSON.parse(JSON.stringify({ dauer: 3, fps: 25, grund: "himmel", ebenen: [], ...q }));
    W.ebenen = W.ebenen.map((E, i) => {
      const e = { id: i + 1, art: "form", n: "Objekt", ...E };
      if (e.art == "text" && !e.pfad) e.pfad = textpfad(e.text || "Text", e.schrift);
      let war = e.art == "figur" ? { pose: {}, c: puppen[e.f]?.farbe } : {};
      e.keys = (e.keys?.length ? e.keys : [{}]).map(k => {
        const { g, z, ...rest } = k; // Bogen und Übergang gelten nur für ein Stück
        war = { ...war, ...rest };
        return neu({ ...war, ...(z ? { z } : {}), ...(g ? { g } : {}) });
      });
      return e;
    });
    return W;
  }
  // Zwischen welchen Schlüsselbildern liegt t? [Nummer, Anteil der Zeit]
  function wo(E, t) {
    const K = E.keys;
    if (t <= K[0].t) return [0, 0];
    for (let i = 0; i < K.length - 1; i++)
      if (t < K[i + 1].t) return [i, (t - K[i].t) / Math.max(1e-6, K[i + 1].t - K[i].t)];
    return [K.length - 1, 0];
  }
  function zwischen(E, p, q, e) {
    const k = { ...p };
    const [gx, gy] = p.g || [0, 0];
    const s = e < 0 || e > 1 ? 0 : 4 * e * (1 - e); // so weit ist der Bogen an dieser Stelle ausgelenkt
    k.x = misch(p.x, q.x, e) + gx * s;
    k.y = misch(p.y, q.y, e) + gy * s;
    for (const a of ["b", "h", "w"]) k[a] = misch(p[a], q[a], e);
    k.d = Math.max(0, Math.min(1, misch(p.d, q.d, e)));
    k.c = farbe(p.c, q.c, e);
    if (E.art == "figur") k.pose = haltung(p.pose, q.pose, e);
    if (p.form != q.form) k.form = [p.form, q.form, e];
    return k;
  }
  function wert(E, t) {
    const [i, u] = wo(E, t);
    const p = E.keys[i];
    const q = E.keys[i + 1];
    if (!u || !q || p.z == "halt") return { ...p };
    return zwischen(E, p, q, zug(p.z, u));
  }

  /* ---------- Zeichenliste: { id, d (Deckkraft), m (Lage), teile: [{ p (Pfad), f (Fläche), s (Strich), w (Dicke) }] } ---------- */
  const flaeche = (p, f, w = 5, s = S) => ({ p: typeof p == "string" ? lies(p) : p, f, s: w ? s : "", w });
  const formpfad = f =>
    Array.isArray(f)
      ? vieleck(ring(f[0]).map((p, i) => [misch(p[0], ring(f[1])[i][0], f[2]), misch(p[1], ring(f[1])[i][1], f[2])]))
      : lies((FORMEN[f] || FORMEN.kreis)[1]); // prettier-ignore
  const puppen = {};
  const kulissen = {
    weiss: { n: "Weiß", teile: () => [flaeche("M0 0H960V540H0Z", "#ffffff", 0)] },
    klar: { n: "durchsichtig", teile: () => [] },
  };
  function teile(E, k) {
    const w = E.u === false ? 0 : 5;
    if (E.art == "form") return [flaeche(formpfad(k.form), k.c, w)];
    if (E.art == "text") return [flaeche(E.pfad || "M0 0Z", k.c, w ? 4 : 0)];
    if (E.art == "figur") return (puppen[E.f]?.bau || (() => []))(k.pose || {}, E.look || {}, k.c);
    return [];
  }
  const eintrag = (E, k) => ({
    id: E.id,
    d: k.d,
    m: lage(k.x, k.y, k.w, k.b, k.h),
    teile: teile(E, k),
    ...(E.art == "bild" ? { bild: E.daten, b: E.b, h: E.h } : {}),
  });
  const hinten = W => (kulissen[W.grund] || kulissen.weiss).teile();
  function liste(W, t, { nur, ohneGrund } = {}) {
    const L = ohneGrund ? [] : [{ id: 0, d: 1, m: lage(), teile: hinten(W) }];
    for (const E of W.ebenen) if (!E.aus && (!nur || nur.includes(E.id))) L.push(eintrag(E, wert(E, t)));
    return L;
  }

  /* ---------- Ausgabe als SVG ---------- */
  const matrix = m => m.map(x => +x.toFixed(3)).join(" ");
  const strich = q => (q.w ? ` stroke="${q.s}" stroke-width="${rund(q.w)}"` : "");
  const pfad = (q, innen = "") =>
    `<path d="${text(q.p)}" fill="${q.f || "none"}"${strich(q)}${q.o == null ? "" : ` opacity="${rund(q.o)}"`}${innen ? `>${innen}</path>` : "/>"}`;
  const sicher = t => String(t).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");
  const bild = L =>
    `<image href="${sicher(L.bild)}" x="${-L.b / 2}" y="${-L.h / 2}" width="${L.b}" height="${L.h}"/>`;
  const gruppe = L =>
    `<g data-e="${L.id}"${L.d < 1 ? ` opacity="${+L.d.toFixed(3)}"` : ""} transform="matrix(${matrix(L.m)})">${L.bild ? bild(L) : L.teile.map(q => pfad(q)).join("")}</g>`;
  const innen = (W, t, o) => liste(W, t, o).map(gruppe).join("");
  const huelle = (x, b = B, h = H, dazu = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${h}" stroke-linejoin="round" stroke-linecap="round"${dazu}>${x}</svg>`;
  const svg = (W, t, o) => huelle(innen(W, t, o));

  /* ---------- Ausgabe auf die Leinwand ---------- */
  function spur(x, P) {
    x.beginPath();
    for (const z of P)
      if (z[0] == "M") x.moveTo(z[1], z[2]);
      else if (z[0] == "L") x.lineTo(z[1], z[2]);
      else if (z[0] == "C") x.bezierCurveTo(z[1], z[2], z[3], z[4], z[5], z[6]);
      else x.closePath();
  }
  function male(x, W, t, { b = B, h = H, bilder = {}, ...o } = {}) {
    x.save();
    x.lineJoin = x.lineCap = "round";
    for (const L of liste(W, t, o)) {
      x.setTransform(b / B, 0, 0, h / H, 0, 0);
      x.transform(...L.m);
      x.globalAlpha = L.d;
      if (L.bild && bilder[L.bild]) x.drawImage(bilder[L.bild], -L.b / 2, -L.h / 2, L.b, L.h);
      for (const q of L.teile) {
        x.globalAlpha = L.d * (q.o ?? 1);
        spur(x, q.p);
        if (q.f) {
          x.fillStyle = q.f;
          x.fill();
        }
        if (q.w) {
          x.strokeStyle = q.s;
          x.lineWidth = q.w;
          x.stroke();
        }
      }
    }
    x.restore();
  }

  /* ---------- Ausgabe als bewegtes SVG: Gespeichert werden nur die Schlüsselbilder, gerechnet wird beim Ansehen ---------- */
  function film(W, { takt = 0, b = B, h = H, dazu = "", kasten } = {}) {
    const Z = W.dauer;
    const zeiten = T => T.map(t => +(t / Z).toFixed(4)).join(";");
    /* Eine Eigenschaft im Lauf der Zeit. f(k) macht aus einem Zustand den Text für SVG.
       genau(p, q): true, wenn SVG dieses Stück selbst rechnen kann. Sonst werden fein Zwischenwerte eingefügt */
    const lauf = (E, f, genau = () => true) => {
      const [T, V, K] = [[], [], []];
      const dazu_ = (t, v, k = "0 0 1 1") => {
        if (T.length) K.push(k);
        T.push(t);
        V.push(v);
      };
      if (takt) {
        for (let i = 0; i < Math.round(Z * takt); i++) dazu_(i / takt, f(wert(E, i / takt)));
        return { T, V, ruck: true };
      }
      const A = E.keys;
      dazu_(0, f(A[0]));
      if (A[0].t > 0) dazu_(A[0].t, f(A[0]));
      for (let i = 0; i < A.length - 1; i++) {
        const [p, q] = [A[i], A[i + 1]];
        if (p.z == "halt") dazu_(q.t, f(p));
        const z = ZUEGE[p.z]?.[1];
        if (p.z == "halt" || (z && genau(p, q)))
          dazu_(q.t, f(q), p.z == "halt" ? undefined : z.map(x => +x.toFixed(3)).join(" "));
        else {
          const n = Math.max(4, Math.min(24, Math.round((q.t - p.t) * 14)));
          for (let j = 1; j <= n; j++) dazu_(p.t + ((q.t - p.t) * j) / n, f(j == n ? q : zwischen(E, p, q, zug(p.z, j / n)))); // prettier-ignore
        }
      }
      const e = A[A.length - 1];
      if (e.t < Z) dazu_(Z, f(e));
      return { T, V, K };
    };
    const ruhig = L => L.V.every(v => v == L.V[0]);
    const schleife = `dur="${Z}s" repeatCount="indefinite"`;
    const rest = L => `values="${L.V.join(";")}" keyTimes="${zeiten(L.T)}" ${L.ruck ? 'calcMode="discrete"' : L.K.some(k => k != "0 0 1 1") ? `calcMode="spline" keySplines="${L.K.join(";")}"` : ""} ${schleife}`.replace(/ +/g, " "); // prettier-ignore
    const animiere = (was, L) => (ruhig(L) ? "" : `<animate attributeName="${was}" ${rest(L)}/>`);
    const drehe = (art, L, x) =>
      `<g transform="${art}(${L.V[0]})">${ruhig(L) ? "" : `<animateTransform attributeName="transform" type="${art}" ${rest(L)}/>`}${x}</g>`;
    const ebene = E => {
      const eben = (p, q) => !p.g || (!p.g[0] && !p.g[1]);
      const ort = lauf(E, k => `${rund(k.x)} ${rund(k.y)}`, eben);
      const w = lauf(E, k => `${rund(k.w)}`);
      const g = lauf(E, k => `${+k.b.toFixed(3)} ${+k.h.toFixed(3)}`);
      const d = lauf(E, k => `${+k.d.toFixed(2)}`);
      let x;
      if (E.art == "bild") x = bild(eintrag(E, E.keys[0]));
      else if (E.art == "figur") {
        // Die Puppe besteht immer aus gleich vielen Teilen, jedes bekommt seinen eigenen Pfad
        const L = lauf(E, k => teile(E, k), (p, q) => JSON.stringify(p.pose) == JSON.stringify(q.pose) && p.c == q.c); // prettier-ignore
        const je = (i, f) => ({ ...L, V: L.V.map(v => f(v[i])) });
        x = L.V[0].map((q, i) => pfad(q, animiere("d", je(i, v => text(v.p))) + (q.f ? animiere("fill", je(i, v => v.f)) : "") + (q.w ? animiere("stroke", je(i, v => v.s)) : ""))).join(""); // prettier-ignore
      } else {
        const wandelt = E.art == "form" && E.keys.some(k => k.form != E.keys[0].form);
        const eck = k => text(Array.isArray(k.form) ? formpfad(k.form) : vieleck(ring(k.form)));
        const c = lauf(E, k => k.c);
        const q = teile(E, E.keys[0])[0];
        x = pfad(q, (wandelt ? animiere("d", lauf(E, eck)) : "") + animiere("fill", c));
        if (wandelt) x = x.replace(/ d="[^"]*"/, ` d="${eck(E.keys[0])}"`);
      }
      const kern = drehe("translate", ort, drehe("rotate", w, drehe("scale", g, x)));
      return d.V[0] == "1" && ruhig(d) ? kern : `<g opacity="${d.V[0]}">${animiere("opacity", d)}${kern}</g>`;
    };
    const alles =
      hinten(W).map(q => pfad(q)).join("") + W.ebenen.filter(E => !E.aus).map(ebene).join("\n"); // prettier-ignore
    return huelle(dazu + alles, b, h, kasten ? ` ${kasten}` : "");
  }

  const ALLES = {
    B, H, S, FORMEN, ZUEGE, GRUND, puppen, kulissen, lies, text, setze, mal, lage, punkt, umriss, ring, vieleck, flaeche, formpfad,
    zug, neu, werk, textpfad, misch, farbe, haltung, wo, wert, teile, eintrag, liste, gruppe, innen, huelle, svg, spur, male, film,
  }; // prettier-ignore
  return ALLES;
})();
if (typeof module != "undefined") module.exports = TWEEN;

/* Zeichnet die Körper aus koerper.js als SVG: Raumbilder, einzelne Ansichten, Dreitafelbilder, flache Werkstücke.
   Alle Maße sind Millimeter. Auf Papier gedruckt stimmt jede Länge genau, am Bildschirm wird das Bild vergrößert.

   Linienarten (DIN EN ISO 128-2, Liniengruppe 0,7): Schlüssel in STRICH
     voll      breite Volllinie 0,7        sichtbare Kanten
     hilf      schmale Volllinie 0,35      Hilfslinien beim Vorzeichnen
     duenn     schmale Volllinie 0,35      Maßlinien und Maßhilfslinien
     strich    schmale Strichlinie 0,35    verdeckte Kanten, Strich 4 mm, Lücke 1 mm
     punkt     schmale Strichpunktlinie    Symmetrielinien, Strich 8 mm
     skizze, skizzeDick                    wie mit der Hand gezeichnet

   BLATT.bild(koerper, {...})       ein Raumbild oder eine Ansicht
     blick      "iso", "dim", "kab", "va", "sa", "ds" … oder ein eigener Blick aus KOERPER.dreh
     farbe      "holz" (Vorgabe), "seiten" (vorne grün, links blau, oben rot), "weiss" oder "ohne"
     verdeckt   true zeigt auch die verdeckten Kanten
     mass       Maße: [[von, bis, versatz, Text], …] mit Punkten im Raum. Der Text darf fehlen.
     pfeile     true zeigt, woher man für VA, SA und DS schaut, schild: false lässt die Abkürzung weg
     punkte     [[Punkt im Raum, "A"], …] markierte Ecken
     alt        Beschreibung für Vorleseprogramme
   BLATT.dreitafel(koerper, {...})  drei Ansichten mit Achsenkreuz und 45°-Linie
   BLATT.flach({...})               flaches Werkstück mit Maßen, siehe dort
   BLATT.zeichnung()                leeres Blatt zum Selberzeichnen: linie, text, mass, pfeil, svg … */
const BLATT = (() => {
  const K = typeof KOERPER != "undefined" ? KOERPER : require("./koerper.js");
  const TINTE = "#11181b";
  // Farben der drei Ansichten: die Farben der Schule
  const SEITE = {
    va: { name: "Vorderansicht", kurz: "VA", farbe: "#3aa01e", hell: "#b4e2a3" },
    sa: { name: "Seitenansicht von links", kurz: "SAvl", farbe: "#1d7ca1", hell: "#a9d9ea" },
    ds: { name: "Draufsicht", kurz: "DS", farbe: "#a5140d", hell: "#f3b3ac" },
  };
  const STRICH = {
    voll: { b: 0.7, f: TINTE },
    hilf: { b: 0.3, f: "#7b8a92" },
    duenn: { b: 0.35, f: TINTE },
    strich: { b: 0.35, f: TINTE, a: 4.2, l: 1.05 },
    punkt: { b: 0.35, f: TINTE, a: 8.4, l: 1.2, p: 0.8 },
    skizze: { b: 0.6, f: "#59656c", hand: 1 },
    skizzeDick: { b: 1.3, f: "#2b3338", hand: 1 },
  };
  // Freihandlinie: leicht gebogen und ein bisschen zu lang. Dieselbe Linie sieht immer gleich aus.
  function hand(x1, y1, x2, y2) {
    const l = Math.hypot(x2 - x1, y2 - y1);
    const w = i => {
      const s = Math.sin(x1 * 12.9 + y1 * 78.2 + x2 * 37.7 + y2 * 11.3 + i * 53.1) * 43758.5;
      return (s - Math.floor(s)) * 2 - 1;
    };
    const [u, v] = [(x2 - x1) / l, (y2 - y1) / l];
    const q = Math.min(0.9, l * 0.016);
    const p = (t, i, a = 0) => {
      const n = w(i) * q;
      return [x1 + u * (l * t + a) - v * n, y1 + v * (l * t + a) + u * n].map(z);
    };
    const e = Math.min(1.1, l * 0.03);
    const [A, B, C, D, F] = [p(0, 1, -e), p(0.25, 2), p(0.5, 3), p(0.75, 4), p(1, 5, e)];
    return `M${A[0]} ${-A[1]}Q${B[0]} ${-B[1]} ${C[0]} ${-C[1]}Q${D[0]} ${-D[1]} ${F[0]} ${-F[1]}`;
  }
  const z = x => +x.toFixed(2);
  // Jede Strichlinie beginnt und endet mit einem Strich. Dafür werden die Striche ein wenig gestreckt.
  // mal vergrößert das Muster, wenn auch die ganze Zeichnung größer ist.
  function muster({ a, l, p }, lang, mal = 1) {
    if (!a) return "";
    [a, l, p] = [a * mal, l * mal, p && p * mal];
    const luecke = p ? 2 * l + p : l;
    const n = Math.max(2, Math.round((lang + luecke) / (a + luecke)));
    const s = Math.max(0.6, (lang - (n - 1) * luecke) / n);
    return ` stroke-dasharray="${(p ? [s, l, p, l] : [s, l]).map(z).join(" ")}"`;
  }

  const LICHT = [-0.38, -0.52, 0.765];
  const misch = (a, b, t) =>
    "#" +
    [1, 3, 5]
      .map(i =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
  const HOLZ = ["#b9742c", "#ffe2a8"];
  // Farbe einer Fläche: oben hell, vorne mittel, links dunkler
  const ton = (n, [dunkel, hell]) =>
    misch(dunkel, hell, Math.min(1, Math.max(0, (K.mal(n, LICHT) + 0.3) / 1.065)));
  function malfarbe(n, farbe) {
    if (farbe == "weiss") return "#fff";
    if (Array.isArray(farbe)) return ton(n, farbe);
    if (farbe == "seiten") {
      if (n[1] < -0.999) return SEITE.va.hell;
      if (n[0] < -0.999) return SEITE.sa.hell;
      if (n[2] > 0.999) return SEITE.ds.hell;
      return ton(n, ["#c9ced1", "#ffffff"]);
    }
    return ton(n, HOLZ);
  }

  /* ---------- Ein Blatt. y zeigt nach oben, erst beim Schreiben der SVG wird umgedreht. ---------- */
  function zeichnung() {
    const b = [Infinity, Infinity, -Infinity, -Infinity];
    const T = [];
    const nimm = (x, y, r = 0) => {
      b[0] = Math.min(b[0], x - r);
      b[1] = Math.min(b[1], y - r);
      b[2] = Math.max(b[2], x + r);
      b[3] = Math.max(b[3], y + r);
    };
    const Z = {
      box: b,
      nimm,
      roh(t) {
        T.push(t);
        return Z;
      },
      // art: Schlüssel aus STRICH. o: { farbe, breite, klasse, mal }
      linie(x1, y1, x2, y2, art = "voll", o = {}) {
        const s = STRICH[art];
        nimm(x1, y1, 0.5);
        nimm(x2, y2, 0.5);
        T.push(
          `<path d="${s.hand ? hand(x1, y1, x2, y2) : `M${z(x1)} ${z(-y1)}L${z(x2)} ${z(-y2)}`}" fill="none" stroke="${o.farbe || s.f}" stroke-width="${o.breite || s.b}" stroke-linecap="${s.a ? "butt" : "round"}"${muster(s, Math.hypot(x2 - x1, y2 - y1), o.mal)}${o.klasse ? ` class="${o.klasse}"` : ""}${o.daten || ""}/>`,
        );
        return Z;
      },
      flaeche(P, farbe, o = {}) {
        P.forEach(p => nimm(...p));
        T.push(
          `<path d="M${P.map(([x, y]) => `${z(x)} ${z(-y)}`).join("L")}Z" fill="${farbe}"${o.rand ? ` stroke="${o.rand}" stroke-width="${o.breite || 0.2}" stroke-linejoin="round"` : ""}${o.klasse ? ` class="${o.klasse}"` : ""}/>`,
        );
        return Z;
      },
      kreis(x, y, r, o = {}) {
        nimm(x, y, r);
        T.push(
          `<circle cx="${z(x)}" cy="${z(-y)}" r="${r}" fill="${o.fuell || "none"}" stroke="${o.farbe || TINTE}" stroke-width="${o.breite ?? 0.35}"/>`,
        );
        return Z;
      },
      // o: { gross, farbe, fett, anker, dreh (Grad gegen den Uhrzeigersinn), hof (Farbe eines Rands um die Buchstaben) }
      text(x, y, t, o = {}) {
        const g = o.gross || 4;
        const w = String(t).replace(/<[^>]*>/g, "").length * g * 0.31 + 0.5;
        const d = ((o.dreh || 0) * Math.PI) / 180;
        const m = o.anker == "start" ? w : o.anker == "end" ? -w : 0;
        const [cx, cy] = [
          x + Math.cos(d) * m - Math.sin(d) * g * 0.35,
          y + Math.sin(d) * m + Math.cos(d) * g * 0.35,
        ];
        nimm(cx - Math.cos(d) * w, cy - Math.abs(Math.sin(d)) * w, g * 0.4);
        nimm(cx + Math.cos(d) * w, cy + Math.abs(Math.sin(d)) * w, g * 0.4);
        T.push(
          `<text x="${z(x)}" y="${z(-y)}" font-family="Poppins,Pop,sans-serif" font-size="${g}"${o.fett ? ' font-weight="700"' : ""} fill="${o.farbe || TINTE}" text-anchor="${o.anker || "middle"}"${o.hof ? ` stroke="${o.hof}" stroke-width="${z(g * 0.42)}" stroke-linejoin="round" paint-order="stroke"` : ""}${o.dreh ? ` transform="rotate(${z(-o.dreh)} ${z(x)} ${z(-y)})"` : ""}>${t}</text>`,
        );
        return Z;
      },
      spitze(x, y, r, o = {}) {
        // Pfeilspitze bei (x, y), zeigt in Richtung r
        const l = o.lang || 2.8;
        const q = (o.dick || 0.95) / 2;
        const n = Math.hypot(...r);
        const [a, c] = [r[0] / n, r[1] / n];
        return Z.flaeche(
          [
            [x, y],
            [x - a * l - c * q, y - c * l + a * q],
            [x - a * l + c * q, y - c * l - a * q],
          ],
          o.farbe || TINTE,
        );
      },
      // Maß von (x1, y1) bis (x2, y2). v ist der Versatz der Maßlinie, t der Text.
      mass(x1, y1, x2, y2, v, t, o = {}) {
        const f = o.farbe || TINTE;
        const l = Math.hypot(x2 - x1, y2 - y1);
        const u = [(x2 - x1) / l, (y2 - y1) / l];
        const n = Math.hypot(...v);
        const e = [v[0] / n, v[1] / n];
        [
          [x1, y1],
          [x2, y2],
        ].forEach(([x, y]) =>
          Z.linie(x + e[0], y + e[1], x + v[0] + e[0] * 1.6, y + v[1] + e[1] * 1.6, "duenn", {
            farbe: f,
            breite: 0.25,
          }),
        );
        const [a, c] = [
          [x1 + v[0], y1 + v[1]],
          [x2 + v[0], y2 + v[1]],
        ];
        const g = o.gross || 4;
        // Zu kurze Strecken bekommen die Pfeile von außen
        const eng = l < 9;
        const aus = eng ? 6 : 0;
        Z.linie(a[0] - u[0] * aus, a[1] - u[1] * aus, c[0] + u[0] * aus, c[1] + u[1] * aus, "duenn", {
          farbe: f,
          breite: 0.25,
        });
        Z.spitze(...a, eng ? u : [-u[0], -u[1]], { farbe: f });
        Z.spitze(...c, eng ? [-u[0], -u[1]] : u, { farbe: f });
        // Lesen kann man von unten oder von rechts
        let w = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
        while (w > 90.01) w -= 180;
        while (w <= -89.99) w += 180;
        const r = (w * Math.PI) / 180;
        const auf = o.unter ? -g * 0.95 : 1;
        const m =
          eng && o.neben
            ? [c[0] + u[0] * (aus + 3), c[1] + u[1] * (aus + 3)]
            : [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
        return Z.text(m[0] - Math.sin(r) * auf, m[1] + Math.cos(r) * auf, t ?? Math.round(l), {
          gross: g,
          dreh: w,
          farbe: f,
        });
      },
      // Breiter Pfeil mit Schild, zum Beispiel „VA“ für die Blickrichtung
      pfeil(x1, y1, x2, y2, farbe, schild = "") {
        const l = Math.hypot(x2 - x1, y2 - y1);
        const [a, c] = [(x2 - x1) / l, (y2 - y1) / l];
        const P = (t, q) => [x1 + a * t - c * q, y1 + c * t + a * q];
        const k = Math.min(6, l * 0.55);
        Z.flaeche(
          [P(0, -1.4), P(l - k, -1.4), P(l - k, -3.6), P(l, 0), P(l - k, 3.6), P(l - k, 1.4), P(0, 1.4)],
          farbe,
          {
            rand: TINTE,
            breite: 0.6,
          },
        );
        if (schild) {
          const w = schild.length * 2.7 + 5;
          const [x, y] = P(-(Math.abs(a) * w * 0.5 + Math.abs(c) * 3.6) - 0.2, 0);
          nimm(x, y, w / 2);
          T.push(
            `<rect x="${z(x - w / 2)}" y="${z(-y - 3.7)}" width="${z(w)}" height="7.4" rx="2" fill="${farbe}" stroke="${TINTE}" stroke-width=".6"/>`,
          );
          Z.text(x, y - 1.6, schild, { gross: 4.6, fett: true, farbe: "#fff" });
        }
        return Z;
      },
      // Fertige SVG. o: { rand, alt, klasse, fest: true (Breite in mm, zum Drucken), box }
      svg(o = {}) {
        const r = o.rand ?? 1.5;
        const [x0, y0, x1, y1] = o.box || b;
        const [w, h] = [x1 - x0 + 2 * r, y1 - y0 + 2 * r];
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${z(x0 - r)} ${z(-y1 - r)} ${z(w)} ${z(h)}"${o.fest ? ` width="${z(w)}mm" height="${z(h)}mm"` : ""}${o.klasse ? ` class="${o.klasse}"` : ""}${o.alt ? ` role="img" aria-label="${o.alt}"` : ' aria-hidden="true"'}>${T.join("")}</svg>`;
      },
      inhalt: () => T.join(""),
    };
    return Z;
  }

  /* ---------- Raumbild oder Ansicht ---------- */
  const hol = k => (k.F ? k : K.baue(k));
  const groesse = k => {
    const M = [0, 1, 2].map(i => k.E.map(p => p[i]));
    return M.map(m => [Math.min(...m), Math.max(...m)]);
  };

  // Malt einen Körper auf das Blatt Z. dx, dy verschieben ihn. Gibt die Funktion zurück, die Raumpunkte aufs Papier bringt.
  function male(Z, k, o = {}) {
    k = hol(k);
    const b = typeof o.blick == "object" ? o.blick : K.BLICK[o.blick || "iso"];
    const [dx, dy] = o.ort || [0, 0];
    const p = q => {
      const [x, y] = K.papier(b, q);
      return [x + dx, y + dy];
    };
    if (o.farbe != "ohne") {
      K.flaechen(k, b).forEach(f => {
        const c = malfarbe(f.n, o.farbe);
        Z.flaeche(
          f.p.map(([x, y]) => [x + dx, y + dy]),
          c,
          { rand: c, breite: 0.25 },
        );
      });
    }
    K.linien(k, b).forEach(([x1, y1, x2, y2, s]) => {
      if (s)
        Z.linie(x1 + dx, y1 + dy, x2 + dx, y2 + dy, o.sichtbar || "voll", { breite: o.dick, farbe: o.tinte });
      else if (o.verdeckt) Z.linie(x1 + dx, y1 + dy, x2 + dx, y2 + dy, "strich", { farbe: o.tinte });
    });
    return p;
  }

  const plus = (a, b) => a.map((x, i) => x + b[i]);

  function masse(Z, p, L, gross) {
    L.forEach(([a, b, v, t]) => {
      const [A, B, C] = [p(a), p(b), p(plus(a, v))];
      Z.mass(
        ...A,
        ...B,
        [C[0] - A[0], C[1] - A[1]],
        t ?? Math.round(Math.hypot(...a.map((x, i) => x - b[i]))),
        { gross },
      );
    });
  }

  // Pfeile für die drei Blickrichtungen
  function pfeile(Z, k, p, welche = ["va", "sa", "ds"], schild = true) {
    const [[x0, x1], [y0, y1], [z0, z1]] = groesse(k);
    const m = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    // Der grüne Pfeil sitzt etwas weiter oben, damit er keine Maße verdeckt
    const v = [x0 + (x1 - x0) * 0.36, z0 + (z1 - z0) * 0.7];
    const W = {
      va: [
        [v[0], y0 - 26, v[1]],
        [v[0], y0 - 8, v[1]],
      ],
      sa: [
        [x0 - 26, m[1], m[2]],
        [x0 - 9, m[1], m[2]],
      ],
      ds: [
        [m[0], m[1], z1 + 21],
        [m[0], m[1], z1 + 5],
      ],
    };
    welche.forEach(a => Z.pfeil(...p(W[a][0]), ...p(W[a][1]), SEITE[a].farbe, schild ? SEITE[a].kurz : ""));
  }

  function bild(koerper, o = {}) {
    const k = hol(koerper);
    const Z = zeichnung();
    if (o.unter) o.unter(Z);
    const p = male(Z, k, o);
    if (o.mass) masse(Z, p, o.mass, o.gross);
    if (o.pfeile) pfeile(Z, k, p, Array.isArray(o.pfeile) ? o.pfeile : undefined, o.schild);
    (o.punkte || []).forEach(([q, t, v = [0, 0]]) => {
      const [x, y] = p(q);
      Z.kreis(x, y, 1.3, { fuell: "#d8342a", farbe: "#fff", breite: 0.4 });
      if (t) Z.text(x + v[0], y + v[1], t, { gross: 5.4, fett: true, farbe: "#d8342a" });
    });
    if (o.dazu) o.dazu(Z, p);
    return Z.svg(o);
  }

  /* ---------- Dreitafelbild ----------
     Das Achsenkreuz liegt bei (0, 0). Die Vorderansicht steht links oben, die Seitenansicht rechts daneben, die
     Draufsicht darunter. ab ist der Abstand von den Achsen (10 mm). */
  function lage(k, ab = 10) {
    const [[x0, x1], [y0, y1], [z0]] = groesse(hol(k));
    return {
      va: [-ab - x1, ab - z0],
      sa: [ab + y1, ab - z0],
      ds: [-ab - x1, -ab - y1],
      x0: -ab - x1 + x0,
      t: y1 - y0,
    };
  }
  function kreuz(Z, k, o = {}) {
    const g = groesse(hol(k));
    const [B, T, H] = g.map(([a, b]) => b - a);
    const ab = o.ab ?? 10;
    const f = { farbe: o.achse || TINTE };
    const e = o.weit ?? 8;
    Z.linie(-ab - B - e, 0, ab + T + e, 0, "duenn", f);
    Z.linie(0, -ab - T - e, 0, ab + H + e, "duenn", f);
    if (o.schraeg !== false) Z.linie(0, 0, ab + T + e, -ab - T - e, "duenn", f);
  }
  function dreitafel(koerper, o = {}) {
    const k = hol(koerper);
    const Z = zeichnung();
    const L = lage(k, o.ab);
    if (o.unter) o.unter(Z, L);
    if (o.kreuz !== false) kreuz(Z, k, o);
    ["va", "sa", "ds"].forEach(a => {
      if (o.nur && !o.nur.includes(a)) return;
      male(Z, k, { verdeckt: true, farbe: "ohne", ...o, blick: a, ort: L[a] });
    });
    if (o.namen !== false) namen(Z, k, o);
    if (o.dazu) o.dazu(Z, L);
    return Z.svg(o);
  }
  function namen(Z, k, o = {}) {
    const [B, T, H] = groesse(hol(k)).map(([a, b]) => b - a);
    const ab = o.ab ?? 10;
    const e = (o.weit ?? 8) - 1;
    const s = { gross: o.gross || 4.4, fett: true };
    Z.text(-ab - B - e, ab + H + 4, "VA", { ...s, anker: "start", farbe: SEITE.va.farbe });
    Z.text(ab + T + e, ab + H + 4, "SAvl", { ...s, anker: "end", farbe: SEITE.sa.farbe });
    Z.text(-ab - B - e, -ab - T - e, "DS", { ...s, anker: "start", farbe: SEITE.ds.farbe });
  }

  /* ---------- Flaches Werkstück ----------
     { form: [[x, y], …], loch: [[[x, y], …], …], kreise: [[x, y, r], …], strich: [[x1, y1, x2, y2, art], …],
       mass: [[x1, y1, x2, y2, [vx, vy], Text], …], text: [[x, y, Text, {…}], …], farbe } */
  function flach(o) {
    const Z = zeichnung();
    if (o.unter) o.unter(Z);
    if (o.farbe != "ohne") {
      const d = P => `M${P.map(([x, y]) => `${z(x)} ${z(-y)}`).join("L")}Z`;
      const r = ([x, y, q]) =>
        `M${z(x - q)} ${z(-y)}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0Z`;
      o.form.forEach(p => Z.nimm(...p));
      Z.roh(
        `<path d="${[o.form, ...(o.loch || [])].map(d).join("")}${(o.kreise || []).map(r).join("")}" fill="${o.farbe || "#ffdf9e"}" fill-rule="evenodd"/>`,
      );
    }
    const rund = P =>
      P.forEach((p, i) => Z.linie(...p, ...P[(i + 1) % P.length], o.art || "voll", { breite: o.dick }));
    if (o.art != "ohne") [o.form, ...(o.loch || [])].forEach(rund);
    (o.kreise || []).forEach(([x, y, q]) => Z.kreis(x, y, q, { breite: 0.7 }));
    (o.strich || []).forEach(l => Z.linie(...l));
    (o.mass || []).forEach(([x1, y1, x2, y2, v, t, m]) =>
      Z.mass(x1, y1, x2, y2, v, t, { gross: o.gross, ...m }),
    );
    (o.text || []).forEach(([x, y, t, m]) => Z.text(x, y, t, { gross: o.gross, ...m }));
    if (o.dazu) o.dazu(Z);
    return Z.svg(o);
  }

  return {
    zeichnung,
    bild,
    dreitafel,
    flach,
    male,
    masse,
    pfeile,
    kreuz,
    lage,
    namen,
    groesse,
    hol,
    malfarbe,
    SEITE,
    STRICH,
    TINTE,
  };
})();
if (typeof module != "undefined") module.exports = BLATT;

/* Vektorwerkstatt: Zeichenprogramm für Vektorgrafiken im Browser. Begriffe und Tasten sind wie in Inkscape.
   Eine Zeichnung D = {b, h, ebenen: [{id, name, sichtbar, zu (gesperrt), deck, vor (Vorlage, zählt nicht
   mit), o: [Objekte von hinten nach vorne]}], akt: aktive Ebene}.
   Ein Objekt hat art (rechteck, ellipse, stern, text, bild, pfad, gruppe), fuell und rand (Farbe oder null),
   dicke, strich, rund, deck.
   Formen haben Mittelpunkt x, y, Größe b, h, Winkel w und sp (gespiegelt). Pfade haben T (siehe pfade.js),
   Gruppen haben o. */
const VEKTOR = (() => {
  const {
    sym,
    mach,
    sauber,
    knopf,
    zahl,
    zahlText,
    regler,
    farbwahl,
    speichere,
    groesse,
    ladeBild,
    dateiwahl,
  } = WERKSTATT;

  const NS = "http://www.w3.org/2000/svg";
  const KK = 0.5522847;
  const RAD = Math.PI / 180;
  let W, D, F, p0;
  let A = [];
  let werk = "auswahl";
  let S = { z: 1, x: 0, y: 0 };
  let KN = new Set();
  let zug = null;
  let linie = null;
  let dreh = null;
  let kreuzAn = false;
  let hilfen = [];
  let band = null;
  let ablage = [];
  let leertaste = false;
  let seitlich = true;
  let stil = { fuell: "#8ed6f8", rand: "#11181b", dicke: 3, strich: 0, rund: false, deck: 1 };
  let rasterAn = true;
  let rasterWeite = 10;
  let magnetAn = true;
  let ziel = "fuell";
  let glatt = 5;
  let sternArt = { n: 5, innen: 0.5 };

  /* ---------- Objekte ---------- */
  let nr = 1;
  const neueId = () => "o" + nr++;
  const kn = (x, y, a, e, t) => ({ x, y, a: a || null, e: e || null, t: t || "e" });
  const klon = o => ({ ...o, ...(o.T ? { T: PFADE.kopie(o.T) } : {}), ...(o.o ? { o: o.o.map(klon) } : {}) });

  const frisch = o => {
    const k = klon(o);
    const f = x => {
      x.id = neueId();
      x.o?.forEach(f);
    };
    f(k);
    return k;
  };

  const GRUND = { fuell: null, rand: null, dicke: 1, strich: 0, rund: false, deck: 1 };

  // Vorlage oder gespeicherte Zeichnung einlesen: fehlende Angaben ergänzen
  function einlesen(v) {
    const obj = o => {
      const n = {
        ...GRUND,
        ...(o.art == "pfad" || o.art == "gruppe" ? {} : { x: 0, y: 0, b: 100, h: 100, w: 0, sp: false }),
        ...o,
        id: neueId(),
      };
      if (o.d) {
        n.T = PFADE.lies(o.d);
        delete n.d;
      } else if (o.T) {
        n.T = PFADE.kopie(o.T);
      }
      if (o.o) n.o = o.o.map(obj);
      if (o.art == "stern") {
        n.n = o.n || 5;
        n.innen = o.innen ?? 0.5;
      }
      if (o.art == "text") messen(n);
      return n;
    };
    const d = {
      b: v.b || 800,
      h: v.h || 600,
      ebenen: (v.ebenen || [{ name: "Ebene 1", o: [] }]).map(e => ({
        id: neueId(),
        name: e.name || "Ebene",
        sichtbar: e.sichtbar !== false,
        zu: !!e.zu,
        deck: e.deck ?? 1,
        vor: !!e.vor,
        o: (e.o || []).map(obj),
      })),
    };
    d.akt = (d.ebenen.filter(e => !e.zu).at(-1) || d.ebenen.at(-1)).id;
    return d;
  }

  // Umriss einer Form um den Mittelpunkt (0|0)
  const einheit = {};

  function sternform(n, innen) {
    const k = n + "|" + innen;
    if (einheit[k]) return einheit[k];
    const viel = innen >= 1;
    const m = viel ? n : 2 * n;
    const P = Array.from({ length: m }, (_, j) => {
      const r = viel || j % 2 == 0 ? 1 : innen;
      const a = ((viel ? 2 : 1) * Math.PI * j) / n;
      return [r * Math.sin(a), -r * Math.cos(a)];
    });
    const X = P.map(p => p[0]);
    const Y = P.map(p => p[1]);
    const x0 = Math.min(...X);
    const x1 = Math.max(...X);
    const y0 = Math.min(...Y);
    const y1 = Math.max(...Y);
    return (einheit[k] = {
      b: x1 - x0,
      h: y1 - y0,
      P: P.map(([x, y]) => [(x - (x0 + x1) / 2) / (x1 - x0), (y - (y0 + y1) / 2) / (y1 - y0)]),
    });
  }

  function form(o) {
    const b = o.b / 2;
    const h = o.h / 2;
    if (o.art == "ellipse") {
      const von = o.von || 0;
      const bis = o.bis ?? 360;
      if (bis - von >= 360 || bis == von) {
        return [
          {
            zu: true,
            k: [
              kn(b, 0, [b, -h * KK], [b, h * KK], "s"),
              kn(0, h, [b * KK, h], [-b * KK, h], "s"),
              kn(-b, 0, [-b, h * KK], [-b, -h * KK], "s"),
              kn(0, -h, [-b * KK, -h], [b * KK, -h], "s"),
            ],
          },
        ];
      }
      let w = (((bis - von) % 360) + 360) % 360;
      const n = Math.max(1, Math.ceil(w / 90 - 1e-6));
      const st = (w / n) * RAD;
      const q = (4 / 3) * Math.tan(st / 4);
      const k = [];
      for (let i = 0; i <= n; i++) {
        const a = von * RAD + i * st;
        const c = Math.cos(a);
        const s = Math.sin(a);
        k.push(
          kn(
            b * c,
            h * s,
            i ? [b * (c + q * s), h * (s - q * c)] : null,
            i < n ? [b * (c - q * s), h * (s + q * c)] : null,
            i && i < n ? "s" : "e",
          ),
        );
      }
      if (o.schluss != "sehne" && Math.abs(w - 180) > 0.01) k.push(kn(0, 0));
      return [{ zu: true, k }];
    }
    if (o.art == "stern") {
      return [{ zu: true, k: sternform(o.n, o.innen).P.map(([x, y]) => kn(x * o.b, y * o.h)) }];
    }
    if (o.art == "text") return textform(o).T;
    const r = Math.min(o.r || 0, b, h);
    if (!r) return [{ zu: true, k: [kn(-b, -h), kn(b, -h), kn(b, h), kn(-b, h)] }];
    const q = r * (1 - KK);
    const k = [];
    for (const [x, y, ux, uy] of [
      [b, -h, 0, 1],
      [b, h, -1, 0],
      [-b, h, 0, -1],
      [-b, -h, 1, 0],
    ]) {
      const vx = -uy;
      const vy = ux;
      k.push(
        kn(x + vx * r, y + vy * r, null, [x + vx * q, y + vy * q], "r"),
        kn(x + ux * r, y + uy * r, [x + ux * q, y + uy * q], null, "r"),
      );
    }
    return [{ zu: true, k }];
  }

  const zeichen = {};
  const texte = new Map();

  function textform(o) {
    const s = SCHRIFTEN[o.schrift] || SCHRIFTEN.poppins;
    const f = o.gr / 1000;
    const key = [o.schrift, o.gr, o.lauf, o.bogen, o.text].join("|");
    if (texte.has(key)) return texte.get(key);
    let x = 0;
    const L = [];
    for (const z of o.text || " ") {
      const g = s.z[z] || s.z["?"];
      const k = o.schrift + z;
      L.push([x + (g[0] * f) / 2, g[0] * f, zeichen[k] || (zeichen[k] = g[1] ? PFADE.lies(g[1]) : [])]);
      x += g[0] * f + (o.lauf || 0);
    }
    const B = Math.max(1, x - (o.lauf || 0));
    const bg = (o.bogen || 0) * RAD;
    let T = [];
    for (const [m, b, g] of L) {
      const u = m - B / 2;
      if (!bg) {
        T.push(...PFADE.abbilden(g, [f, 0, 0, f, u - b / 2, (s.gross * f) / 2]));
      } else {
        const R = B / bg;
        const w = u / R;
        const c = Math.cos(w);
        const n = Math.sin(w);
        T.push(
          ...PFADE.abbilden(g, [f * c, f * n, -f * n, f * c, R * n - (b / 2) * c, R - R * c - (b / 2) * n]),
        );
      }
    }
    let b = B;
    let h = s.gross * f;
    if (bg && T.length) {
      const k = PFADE.rahmen(T);
      b = k[2] - k[0];
      h = k[3] - k[1];
      T = PFADE.abbilden(T, [1, 0, 0, 1, -(k[0] + k[2]) / 2, -(k[1] + k[3]) / 2]);
    }
    const r = { T, b, h };
    if (texte.size > 60) texte.delete(texte.keys().next().value);
    texte.set(key, r);
    return r;
  }

  const messen = o => {
    const t = textform(o);
    o.b = t.b;
    o.h = t.h;
    return o;
  };

  const lage = o => {
    const c = Math.cos(o.w * RAD);
    const s = Math.sin(o.w * RAD);
    const f = o.sp ? -1 : 1;
    return [c * f, s * f, -s, c, o.x, o.y];
  };

  const umriss = o => (o.art == "pfad" ? o.T : PFADE.abbilden(form(o), lage(o)));
  const blaetter = o => (o.o ? o.o.flatMap(blaetter) : [o]);

  const vereint = L =>
    L.reduce(
      (a, k) => [Math.min(a[0], k[0]), Math.min(a[1], k[1]), Math.max(a[2], k[2]), Math.max(a[3], k[3])],
      [1e9, 1e9, -1e9, -1e9],
    );

  const kasten = o =>
    o.o
      ? vereint(o.o.map(kasten))
      : o.art != "pfad" &&
          o.w % 90 == 0 &&
          (o.art != "ellipse" || (o.bis ?? 360) - (o.von || 0) >= 360) &&
          o.art != "text"
        ? o.w % 180
          ? [o.x - o.h / 2, o.y - o.b / 2, o.x + o.h / 2, o.y + o.b / 2]
          : [o.x - o.b / 2, o.y - o.h / 2, o.x + o.b / 2, o.y + o.h / 2]
        : o.art == "text"
          ? PFADE.rahmen(
              PFADE.abbilden(
                [
                  {
                    zu: true,
                    k: [
                      kn(-o.b / 2, -o.h / 2),
                      kn(o.b / 2, -o.h / 2),
                      kn(o.b / 2, o.h / 2),
                      kn(-o.b / 2, o.h / 2),
                    ],
                  },
                ],
                lage(o),
              ),
            )
          : PFADE.rahmen(umriss(o));

  function bewege(o, dx, dy) {
    if (o.o) {
      o.o.forEach(k => bewege(k, dx, dy));
    } else if (o.T) {
      o.T = PFADE.abbilden(o.T, [1, 0, 0, 1, dx, dy]);
    } else {
      o.x += dx;
      o.y += dy;
    }
  }

  const zuPfad = o => {
    const T = umriss(o);
    for (const k of [
      "x",
      "y",
      "b",
      "h",
      "w",
      "sp",
      "r",
      "n",
      "innen",
      "von",
      "bis",
      "schluss",
      "text",
      "schrift",
      "gr",
      "lauf",
      "bogen",
    ]) {
      delete o[k];
    }
    o.art = "pfad";
    o.T = PFADE.kopie(T);
    return o;
  };

  // Abbildung M auf ein Objekt anwenden. Formen bleiben Formen, solange es geht
  function wandle(o, M) {
    if (o.o) {
      o.o.forEach(k => wandle(k, M));
      return;
    }
    if (o.T) {
      o.T = PFADE.abbilden(o.T, M);
      return;
    }
    const [a, b, c, d] = M;
    const l = Math.hypot(a, b);
    const m = Math.hypot(c, d);
    const det = a * d - b * c;
    const skal = s => {
      o.b *= s;
      o.h *= s;
      if (o.r) o.r *= s;
      if (o.gr) {
        o.gr *= s;
        messen(o);
      }
    };
    if (Math.abs(a * c + b * d) < 1e-6 * l * m && Math.abs(l - m) < 1e-6 * (l + m)) {
      [o.x, o.y] = PFADE.mal(M, o.x, o.y);
      if (det > 0) {
        o.w += Math.atan2(b, a) / RAD;
      } else {
        o.w = Math.atan2(-b, -a) / RAD - o.w;
        o.sp = !o.sp;
      }
      o.w = norm(o.w);
      skal(l);
      return;
    }
    if (b == 0 && c == 0) {
      if (a < 0 || d < 0) {
        wandle(o, a < 0 && d < 0 ? [-1, 0, 0, -1, 0, 0] : a < 0 ? [-1, 0, 0, 1, 0, 0] : [1, 0, 0, -1, 0, 0]);
        return wandle(o, [Math.abs(a), 0, 0, Math.abs(d), M[4], M[5]]);
      }
      if (o.w % 90 == 0 && o.art != "text") {
        [o.x, o.y] = PFADE.mal(M, o.x, o.y);
        if (o.w % 180) {
          o.b *= d;
          o.h *= a;
        } else {
          o.b *= a;
          o.h *= d;
        }
        return;
      }
    }
    if (o.art == "bild") {
      [o.x, o.y] = PFADE.mal(M, o.x, o.y);
      skal(Math.sqrt(Math.abs(det)));
      return;
    }
    zuPfad(o);
    o.T = PFADE.abbilden(o.T, M);
  }

  const norm = w => {
    w = ((w % 360) + 360) % 360;
    return w > 359.995 ? 0 : Math.round(w * 1000) / 1000;
  };

  const mitteM = (M, x, y) => PFADE.verkette([1, 0, 0, 1, x, y], PFADE.verkette(M, [1, 0, 0, 1, -x, -y]));

  const drehM = (w, x, y) => {
    const c = Math.cos(w * RAD);
    const s = Math.sin(w * RAD);
    return mitteM([c, s, -s, c, 0, 0], x, y);
  };

  // Objekt suchen: Liste, in der es steckt, Platz darin und Ebene
  function finde(id) {
    for (const e of D.ebenen) {
      const r = in_(e.o, id, e);
      if (r) return r;
    }
    function in_(L, id, e, eltern) {
      for (let i = 0; i < L.length; i++) {
        if (L[i].id == id) return { o: L[i], L, i, e, eltern };
        if (L[i].o) {
          const r = in_(L[i].o, id, e, L[i]);
          if (r) return r;
        }
      }
    }
  }

  const frei = () => D.ebenen.filter(e => e.sichtbar && !e.zu);
  const alle = () => frei().flatMap(e => e.o);

  // Ausgewählte Objekte von hinten nach vorne
  const G = () => {
    const s = new Set(A);
    const R = [];
    const g = L =>
      L.forEach(o => {
        if (s.has(o.id)) {
          R.push(o);
        } else if (o.o) {
          g(o.o);
        }
      });
    D.ebenen.forEach(e => g(e.o));
    return R;
  };

  const akt = () => D.ebenen.find(e => e.id == D.akt) || D.ebenen.at(-1);

  function aktFrei() {
    const e = akt();
    if (e.zu) {
      W.melde(`Die Ebene „${e.name}“ ist gesperrt. Wähle bei „Ebenen“ eine andere aus.`);
      return null;
    }
    if (!e.sichtbar) {
      W.melde(`Die Ebene „${e.name}“ ist unsichtbar. Blende sie bei „Ebenen“ ein.`);
      return null;
    }
    return e;
  }

  const neuesObj = o => ({
    ...GRUND,
    ...stil,
    ...(o.art == "pfad" ? {} : { w: 0, sp: false }),
    ...o,
    id: neueId(),
  });

  const STRICH = [null, d => [d * 3, d * 2], d => [0.01, d * 2]];

  /* ---------- Auf eine Leinwand zeichnen (für PNG, Vergleich mit dem Ziel, Vorschau) ---------- */
  const BILDER = {};

  const bildVon = q =>
    BILDER[q] ||
    (BILDER[q] = {
      src: q,
      laden: ladeBild(q)
        .then(b => {
          BILDER[q].img = b;
          return b;
        })
        .catch(() => null),
    });

  const wartet = d =>
    Promise.all(
      d.ebenen
        .flatMap(e => e.o)
        .flatMap(blaetter)
        .filter(o => o.art == "bild")
        .map(o => bildVon(o.q).laden),
    );

  function zeichne(g, d, { nurForm, ohneVorlage } = {}) {
    for (const e of d.ebenen) {
      if ((!e.sichtbar && !nurForm) || (ohneVorlage && e.vor)) continue;
      const m = (o, al) => {
        al *= o.deck;
        if (o.o) return o.o.forEach(k => m(k, al));
        g.save();
        g.globalAlpha = nurForm ? 1 : al;
        if (o.art == "bild") {
          const b = bildVon(o.q).img;
          if (b && !nurForm) {
            g.transform(...lage(o));
            g.drawImage(b, -o.b / 2, -o.h / 2, o.b, o.h);
          }
        } else {
          const q = new Path2D(PFADE.d(umriss(o), 3));
          if (o.fuell) {
            g.fillStyle = nurForm ? "#000" : o.fuell;
            g.fill(q, "evenodd");
          }
          if (o.rand && o.dicke) {
            g.strokeStyle = nurForm ? "#000" : o.rand;
            g.lineWidth = o.dicke;
            g.lineJoin = o.rund ? "round" : "miter";
            g.lineCap = o.rund || o.strich == 2 ? "round" : "butt";
            g.miterLimit = 4;
            g.setLineDash(STRICH[o.strich]?.(o.dicke) || []);
            g.stroke(q);
          }
        }
        g.restore();
      };
      e.o.forEach(o => m(o, nurForm ? 1 : e.deck));
    }
  }

  function leinwand(d, b, h, { weiss, ausschnitt, ...r } = {}) {
    const c = document.createElement("canvas");
    const k = ausschnitt || [0, 0, d.b, d.h];
    c.width = Math.round(b);
    c.height = Math.round(h);
    const g = c.getContext("2d", { willReadFrequently: true });
    if (weiss) {
      g.fillStyle = "#fff";
      g.fillRect(0, 0, c.width, c.height);
    }
    g.scale(b / (k[2] - k[0]), h / (k[3] - k[1]));
    g.translate(-k[0], -k[1]);
    zeichne(g, d, r);
    return c;
  }

  const mitRand = (o, a = 0) => {
    const k = kasten(o);
    const d = blaetter(o).reduce((m, x) => Math.max(m, x.rand ? x.dicke / 2 : 0), 0) + a;
    return [k[0] - d, k[1] - d, k[2] + d, k[3] + d];
  };

  /* ---------- Auf den Bildschirm zeichnen: ein SVG-Element je Objekt, nur Geändertes wird erneuert ----------
   */
  let svg, welt, blatt, gitter, lagen, ober;
  const EL = new Map();

  function attribute(o) {
    if (o.o) return { opacity: o.deck };
    if (o.art == "bild") {
      return {
        href: bildVon(o.q).src,
        x: -o.b / 2,
        y: -o.h / 2,
        width: o.b,
        height: o.h,
        transform: `matrix(${lage(o)})`,
        opacity: o.deck,
        preserveAspectRatio: "none",
      };
    }
    return {
      d: PFADE.d(umriss(o), 3),
      fill: o.fuell || "none",
      "fill-rule": "evenodd",
      stroke: o.rand && o.dicke ? o.rand : "none",
      "stroke-width": o.dicke,
      "stroke-linejoin": o.rund ? "round" : "miter",
      "stroke-linecap": o.rund || o.strich == 2 ? "round" : "butt",
      "stroke-dasharray": (STRICH[o.strich]?.(o.dicke) || ["none"]).join(" "),
      opacity: o.deck,
    };
  }

  function elementVon(o, da) {
    const tag = o.o ? "g" : o.art == "bild" ? "image" : "path";
    let n = EL.get(o.id);
    if (!n || n.tagName != tag) {
      n = document.createElementNS(NS, tag);
      n.dataset.id = o.id;
      n.alt_ = {};
      EL.set(o.id, n);
    }
    const a = attribute(o);
    for (const k in a) {
      if (n.alt_[k] !== a[k]) {
        n.setAttribute(k, a[k]);
        n.alt_[k] = a[k];
      }
    }
    da.add(o.id);
    if (o.o) {
      ordne(
        n,
        o.o.map(k => elementVon(k, da)),
      );
    }
    return n;
  }

  function ordne(g, L) {
    L.forEach((n, i) => {
      if (g.children[i] !== n) g.insertBefore(n, g.children[i] || null);
    });
    while (g.children.length > L.length) g.lastElementChild.remove();
  }

  function male() {
    const da = new Set();
    ordne(
      lagen,
      D.ebenen.map(e => {
        let g = EL.get(e.id);
        if (!g) {
          g = document.createElementNS(NS, "g");
          EL.set(e.id, g);
        }
        da.add(e.id);
        g.setAttribute("opacity", e.deck);
        g.setAttribute("display", e.sichtbar ? "inline" : "none");
        g.setAttribute("pointer-events", e.zu ? "none" : "auto");
        ordne(
          g,
          e.o.map(o => elementVon(o, da)),
        );
        return g;
      }),
    );
    for (const k of EL.keys()) {
      if (!da.has(k)) EL.delete(k);
    }
    griffe();
  }

  function sicht() {
    welt.setAttribute("transform", `translate(${S.x} ${S.y}) scale(${S.z})`);
    blatt.setAttribute("width", D.b);
    blatt.setAttribute("height", D.h);
    blatt.setAttribute("stroke-width", 1.5 / S.z);
    let w = rasterWeite;
    while (w * S.z < 7) w *= (w * 2) % 50 == 0 || (w % 20 == 0 && w < 100) ? 2.5 : 2;
    let d = "";
    if (rasterAn) {
      for (let x = w; x < D.b; x += w) d += `M${x} 0V${D.h}`;
      for (let y = w; y < D.h; y += w) d += `M0 ${y}H${D.b}`;
    }
    gitter.setAttribute("d", d);
    gitter.setAttribute("stroke-width", 0.6 / S.z);
    W.zoomText.textContent = Math.round(S.z * 100) + " %";
    griffe();
  }

  function einpassen(k) {
    const b = W.buehne.clientWidth;
    const h = W.buehne.clientHeight;
    if (!b || !h) return;
    k = k || [0, 0, D.b, D.h];
    const r = Math.min(26, b * 0.04);
    S.z = Math.min(
      8,
      Math.min((b - 2 * r) / (k[2] - k[0]), (h - 2 * r - (W.tasten.offsetParent ? 18 : 0)) / (k[3] - k[1])),
    );
    S.x = (b - (k[0] + k[2]) * S.z) / 2;
    S.y = (h - (W.tasten.offsetParent ? 18 : 0) - (k[1] + k[3]) * S.z) / 2;
    seitlich = true;
    sicht();
  }

  function zoome(f, cx = W.buehne.clientWidth / 2, cy = W.buehne.clientHeight / 2) {
    const z = Math.min(40, Math.max(0.05, S.z * f));
    f = z / S.z;
    S.x = cx - (cx - S.x) * f;
    S.y = cy - (cy - S.y) * f;
    S.z = z;
    seitlich = false;
    sicht();
    WERKSTATT.tat("zoom");
  }

  /* ---------- Rahmen und Griffe der Auswahl ---------- */
  const schirm = (x, y) => [x * S.z + S.x, y * S.z + S.y];

  function rahmenA() {
    const L = G();
    if (!L.length) return null;
    if (
      L.length == 1 &&
      !L[0].o &&
      !L[0].T &&
      !(L[0].art == "ellipse" && (L[0].bis ?? 360) - (L[0].von || 0) < 360)
    ) {
      const o = L[0];
      return { x: o.x, y: o.y, b: o.b, h: o.h, w: o.w, o };
    }
    const k = vereint(L.map(kasten));
    return {
      x: (k[0] + k[2]) / 2,
      y: (k[1] + k[3]) / 2,
      b: k[2] - k[0],
      h: k[3] - k[1],
      w: zug?.dreht || 0,
      ...(zug?.dreht != null ? zug.r0 : {}),
    };
  }

  const ortR = (r, hx, hy, aus = 0) => {
    const c = Math.cos(r.w * RAD);
    const s = Math.sin(r.w * RAD);
    const x = hx * (r.b / 2 + aus / S.z);
    const y = hy * (r.h / 2 + aus / S.z);
    return [r.x + c * x - s * y, r.y + s * x + c * y];
  };

  const ZIEHER = [
    [-1, -1],
    [0, -1],
    [1, -1],
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
  ];

  const drehpunkt = r => dreh || [r.x, r.y];

  function griffListe() {
    const r = rahmenA();
    if (!r || werk != "auswahl") return [];
    const nurEcken = r.o?.art == "text";
    const L = ZIEHER.filter(
      ([x, y]) => !(nurEcken && (!x || !y)) && !(x == 0 && r.b * S.z < 34) && !(y == 0 && r.h * S.z < 34),
    ).map(([hx, hy]) => ({ art: "gross", hx, hy, p: ortR(r, hx, hy, 8) }));
    const [tx, ty] = ortR(r, 0, -1, 8);
    const c = Math.cos(r.w * RAD);
    const s = Math.sin(r.w * RAD);
    L.push({ art: "dreh", p: [tx + (s * 26) / S.z, ty - (c * 26) / S.z] });
    if (kreuzAn || dreh) L.push({ art: "mitte", p: drehpunkt(r) });
    return L;
  }

  const sonderListe = () => {
    // Griffe der Formen beim Knotenwerkzeug
    const L = G();
    const o = L.length == 1 && L[0];
    if (werk != "knoten" || !o || o.T || o.o) return [];
    const M = lage(o);
    const q = (x, y) => PFADE.mal(M, x, y);
    const R = [];
    if (o.art == "rechteck") {
      R.push({ art: "rundung", p: q(o.b / 2 - Math.min(o.r || 0, o.b / 2, o.h / 2), -o.h / 2) });
    }
    if (o.art == "ellipse") {
      const v = (o.von || 0) * RAD;
      const b = (o.bis ?? 360) * RAD;
      R.push(
        { art: "von", p: q((o.b / 2) * Math.cos(v), (o.h / 2) * Math.sin(v)) },
        { art: "bis", p: q((o.b / 2) * Math.cos(b), (o.h / 2) * Math.sin(b)) },
      );
    }
    if (o.art == "stern" && o.innen < 1) {
      const [x, y] = sternform(o.n, o.innen).P[1];
      R.push({ art: "innen", p: q(x * o.b, y * o.h) });
    }
    return R.map(g => ({ ...g, o }));
  };

  function griffe() {
    if (!ober) return;
    let s = "";
    const P = (x, y) =>
      schirm(x, y)
        .map(v => v.toFixed(1))
        .join(" ");
    for (const [art, w, a, b] of hilfen) {
      s +=
        art == "x"
          ? `<path class="magnet" d="M${P(w, a)}L${P(w, b)}"/>`
          : `<path class="magnet" d="M${P(a, w)}L${P(b, w)}"/>`;
    }
    const r = rahmenA();
    if (r && werk != "kurve" && werk != "freihand") {
      const L = G();
      if (L.length > 1 && L.length < 60) {
        L.forEach(o => {
          const k = kasten(o);
          s += `<path class="teil" d="M${P(k[0], k[1])}L${P(k[2], k[1])}L${P(k[2], k[3])}L${P(k[0], k[3])}Z"/>`;
        });
      }
      if (!(werk == "knoten" && L.length == 1 && L[0].T)) {
        s += `<path class="rahmen" d="M${[
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]
          .map(([x, y]) => P(...ortR(r, x, y)))
          .join("L")}Z"/>`;
      }
    }
    for (const g of griffListe()) {
      const [x, y] = schirm(...g.p);
      if (g.art == "gross") {
        s += `<rect class="griff" x="${x - 5.5}" y="${y - 5.5}" width="11" height="11" transform="rotate(${r.w} ${x} ${y})"/>`;
      } else if (g.art == "dreh") {
        s += `<path class="stab" d="M${P(...ortR(r, 0, -1, 8))}L${x} ${y}"/><circle class="griff" cx="${x}" cy="${y}" r="8.500"/><path class="pfeil" d="M${x - 3.5} ${y + 1.5}a4 4 0 1 1 5 2.200m.6-3.400l-.8 3.600-3.400-1"/>`;
      } else {
        s += `<path class="kreuz${dreh ? " fest" : ""}" d="M${x - 7} ${y}h14M${x} ${y - 7}v14"/>`;
      }
    }
    for (const g of sonderListe()) {
      const [x, y] = schirm(...g.p);
      s +=
        g.art == "innen"
          ? `<rect class="knoten da" x="${x - 6}" y="${y - 6}" width="12" height="12" transform="rotate(45 ${x} ${y})"/>`
          : `<circle class="hebel" cx="${x}" cy="${y}" r="7.500"/>`;
    }
    if (werk == "knoten") {
      const o = pfadObj();
      if (o) s += knotenBild(o);
    }
    if (linie) {
      const k = linie.k;
      s += `<path class="spur" d="${PFADE.d(abSchirm([{ zu: !!linie.schluss, k: linie.maus && !linie.schluss ? [...k, kn(linie.maus.x, linie.maus.y)] : k }]))}"/>`;
      const l = k.at(-1);
      for (const g of ["a", "e"]) {
        if (l[g]) {
          const [x, y] = schirm(...l[g]);
          s += `<path class="stab" d="M${P(l.x, l.y)}L${x} ${y}"/><circle class="hebel" cx="${x}" cy="${y}" r="5"/>`;
        }
      }
      k.forEach((q, i) => {
        const [x, y] = schirm(q.x, q.y);
        s += `<rect class="knoten${i == 0 && k.length > 1 ? " anfang" : ""}" x="${x - 5}" y="${y - 5}" width="10" height="10"/>`;
      });
    }
    if (band) {
      s += `<rect class="band" x="${Math.min(band[0], band[2])}" y="${Math.min(band[1], band[3])}" width="${Math.abs(band[2] - band[0])}" height="${Math.abs(band[3] - band[1])}"/>`;
    }
    ober.innerHTML = s;
  }

  const abSchirm = T => PFADE.abbilden(T, [S.z, 0, 0, S.z, S.x, S.y]);

  /* ---------- Magnet: Kanten, Mitten und Raster ziehen Punkte an ---------- */
  function magnetLinien(ohne = []) {
    const X = [
      [0, 0, D.h],
      [D.b / 2, 0, D.h],
      [D.b, 0, D.h],
    ];
    const Y = [
      [0, 0, D.b],
      [D.h / 2, 0, D.b],
      [D.h, 0, D.b],
    ];
    const s = new Set(ohne);
    for (const e of D.ebenen) {
      if (e.sichtbar && !e.vor) {
        for (const o of e.o) {
          if (!s.has(o.id) && X.length < 240) {
            const k = kasten(o);
            for (const x of [k[0], (k[0] + k[2]) / 2, k[2]]) X.push([x, k[1], k[3]]);
            for (const y of [k[1], (k[1] + k[3]) / 2, k[3]]) Y.push([y, k[0], k[2]]);
          }
        }
      }
    }
    return { X, Y };
  }

  // Verschiebung, die einen der Werte genau auf eine Linie bringt. [art, Lage, von, bis] kommt in die
  // Hilfslinien
  function fange(werte, L, art, quer) {
    if (!magnetAn) return 0;
    let b = null;
    const r = 7 / S.z;
    for (const w of werte) {
      for (const l of L) {
        const d = l[0] - w;
        if (Math.abs(d) <= r && (!b || Math.abs(d) < Math.abs(b.d) - 1e-9)) b = { d, l };
      }
    }
    if (b) {
      hilfen.push([art, b.l[0], Math.min(b.l[1], ...quer) - 12 / S.z, Math.max(b.l[2], ...quer) + 12 / S.z]);
      return b.d;
    }
    if (rasterAn) {
      let g = null;
      for (const w of werte.length > 2 ? [werte[0], werte.at(-1)] : werte) {
        const d = Math.round(w / rasterWeite) * rasterWeite - w;
        if (g == null || Math.abs(d) < Math.abs(g)) g = d;
      }
      if (
        Math.abs(g) <= Math.min(rasterWeite / 2, 8 / S.z) ||
        (rasterWeite * S.z >= 8 && Math.abs(g) <= rasterWeite / 2)
      ) {
        return g;
      }
    }
    return 0;
  }

  function fangPunkt(p, L, e) {
    hilfen = [];
    if (e?.altKey) return { ...p };
    const x = p.x + fange([p.x], L.X, "x", [p.y]);
    const y = p.y + fange([p.y], L.Y, "y", [p.x]);
    return { x, y };
  }

  const strg = e => W.strg || e.ctrlKey || e.metaKey;
  const shift = e => W.shift || e.shiftKey;

  /* ---------- Werkzeuge. ab(punkt, ereignis) liefert {bewege, ende, abbruch} für das Ziehen mit der Maus
     ---------- */
  function treffer(e) {
    let n = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.dataset?.id && svg.contains(x));
    if (n) {
      while (n.parentNode.dataset?.id) n = n.parentNode;
      return n.dataset.id;
    }
    const p = punkt(e);
    const r = (e.pointerType == "mouse" ? 6 : 14) / S.z;
    let b = null;
    let innen = null;
    for (const o of alle()) {
      for (const q of blaetter(o)) {
        if (q.art == "bild") continue;
        const k = kasten(q);
        if (p.x < k[0] - r || p.x > k[2] + r || p.y < k[1] - r || p.y > k[3] + r) continue;
        const T = umriss(q);
        const d = PFADE.naechster(T, p.x, p.y);
        if (d && d.d <= r + (q.rand ? q.dicke / 2 : 0) && (!b || d.d < b.d)) b = { d: d.d, id: o.id };
        if (q.T?.every(t => t.zu) !== false && PFADE.innen(T, p.x, p.y)) innen = o.id;
      }
    }
    return b?.id || innen;
  }

  const nahGriff = (L, e) => {
    const [x, y] = ort(e);
    const r = e.pointerType == "mouse" ? 11 : 22;
    let b = null;
    for (const g of L) {
      const [u, v] = schirm(...g.p);
      const d = Math.hypot(u - x, v - y) - (g.art == "mitte" ? -3 : 0);
      if (d < r && (!b || d < b.d)) b = { d, g };
    }
    return b?.g;
  };

  const ort = e => {
    const r = W.buehne.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const punkt = e => {
    const [x, y] = ort(e);
    return { x: (x - S.x) / S.z, y: (y - S.y) / S.z };
  };

  function verschieben(p, e, id, klickWahl) {
    const L = G();
    const alt = L.map(klon);
    const k = vereint(L.map(kasten));
    const lin = magnetLinien(A);
    const d0 = dreh;
    let los = false;
    return {
      bewege(q, e) {
        let dx = q.x - p.x;
        let dy = q.y - p.y;
        if (!los && Math.hypot(dx, dy) * S.z < 4) return;
        los = true;
        hilfen = [];
        if (strg(e)) {
          if (Math.abs(dx) > Math.abs(dy)) {
            dy = 0;
          } else {
            dx = 0;
          }
        }
        if (!e.altKey) {
          const y = [k[1] + dy, k[3] + dy];
          const x = [k[0] + dx, k[2] + dx];
          if (dx || !strg(e)) dx += fange([k[0] + dx, (k[0] + k[2]) / 2 + dx, k[2] + dx], lin.X, "x", y);
          if (dy || !strg(e)) dy += fange([k[1] + dy, (k[1] + k[3]) / 2 + dy, k[3] + dy], lin.Y, "y", x);
        }
        L.forEach((o, i) => {
          Object.assign(o, klon(alt[i]));
          bewege(o, dx, dy);
        });
        if (d0) dreh = [d0[0] + dx, d0[1] + dy];
        male();
        werte();
      },
      ende() {
        hilfen = [];
        if (los) {
          tat("verschieben");
        } else {
          klickWahl?.();
        }
      },
      abbruch() {
        L.forEach((o, i) => Object.assign(o, alt[i]));
        dreh = d0;
        hilfen = [];
        male();
      },
    };
  }

  function skalieren(g) {
    const r0 = rahmenA();
    const L = G();
    const alt = L.map(klon);
    const lin = magnetLinien(A);
    const c = Math.cos(r0.w * RAD);
    const s = Math.sin(r0.w * RAD);
    const nach = (o, sx, sy, fx, fy) => {
      // fx, fy: Punkt, der liegen bleibt (im Rahmen, von -1 bis 1)
      const b = r0.b * sx;
      const h = r0.h * sy;
      const vx = (fx * (r0.b - b)) / 2;
      const vy = (fy * (r0.h - h)) / 2;
      if (r0.o) {
        const q = alt[0];
        if (q.art == "text") {
          o.gr = q.gr * sx;
          messen(o);
        } else {
          o.b = b;
          o.h = h;
        }
        if (q.r) o.r = q.r;
        o.x = r0.x + c * vx - s * vy;
        o.y = r0.y + s * vx + c * vy;
      } else {
        wandle(o, [sx, 0, 0, sy, r0.x + vx - r0.x * sx, r0.y + vy - r0.y * sy]);
      }
    };
    return {
      bewege(q, e) {
        hilfen = [];
        let { x, y } = q;
        if (!e.altKey && r0.w % 90 == 0) {
          const [ox, oy] = ortR(r0, g.hx, g.hy, 8);
          const [kx, ky] = ortR(r0, g.hx, g.hy);
          x += kx - ox;
          y += ky - oy;
          const f = fangPunkt({ x, y }, lin);
          if (r0.w % 180 ? g.hy : g.hx) {
            x = f.x;
          } else {
            hilfen = hilfen.filter(l => l[0] != "x");
          }
          if (r0.w % 180 ? g.hx : g.hy) {
            y = f.y;
          } else {
            hilfen = hilfen.filter(l => l[0] != "y");
          }
        } else {
          const [ox, oy] = ortR(r0, g.hx, g.hy, 8);
          const [kx, ky] = ortR(r0, g.hx, g.hy);
          x += kx - ox;
          y += ky - oy;
        }
        const mi = shift(e);
        const lx = c * (x - r0.x) + s * (y - r0.y);
        const ly = -s * (x - r0.x) + c * (y - r0.y);
        let sx = g.hx ? (mi ? (lx * g.hx) / (r0.b / 2) : (lx * g.hx + r0.b / 2) / r0.b) : 1;
        let sy = g.hy ? (mi ? (ly * g.hy) / (r0.h / 2) : (ly * g.hy + r0.h / 2) / r0.h) : 1;
        const min = 1;
        sx = Math.max(min / Math.max(r0.b, 0.01), sx);
        sy = Math.max(min / Math.max(r0.h, 0.01), sy);
        if (strg(e) || r0.o?.art == "text") {
          const m =
            g.hx && g.hy ? (Math.abs(sx - 1) * r0.b > Math.abs(sy - 1) * r0.h ? sx : sy) : g.hx ? sx : sy;
          sx = sy = m;
          if (!e.altKey) hilfen = [];
        }
        if (!isFinite(sx) || r0.b < 0.01) sx = 1;
        if (!isFinite(sy) || r0.h < 0.01) sy = 1;
        L.forEach((o, i) => {
          Object.assign(o, klon(alt[i]));
          nach(o, sx, sy, mi ? 0 : -g.hx, mi ? 0 : -g.hy);
        });
        male();
        werte();
      },
      ende() {
        hilfen = [];
        tat("groesse");
      },
      abbruch() {
        L.forEach((o, i) => {
          for (const k in o) delete o[k];
          Object.assign(o, alt[i]);
        });
        hilfen = [];
        male();
      },
    };
  }

  function drehen(p) {
    const r0 = rahmenA();
    const [mx, my] = drehpunkt(r0);
    const L = G();
    const alt = L.map(klon);
    const a0 = Math.atan2(p.y - my, p.x - mx) / RAD;
    const z = {
      r0,
      dreht: 0,
      bewege(q, e) {
        let w = Math.atan2(q.y - my, q.x - mx) / RAD - a0;
        if (strg(e) || shift(e)) {
          w = Math.round((r0.w + w) / 15) * 15 - r0.w;
        } else if (!e.altKey) {
          const n = Math.round((r0.w + w) / 90) * 90 - r0.w;
          if (Math.abs(n - w) < 2) w = n;
        }
        const M = drehM(w, mx, my);
        L.forEach((o, i) => {
          for (const k in o) delete o[k];
          Object.assign(o, klon(alt[i]));
          wandle(o, M);
        });
        if (!r0.o) {
          z.dreht = w;
          [z.r0.x, z.r0.y] = PFADE.mal(M, z.x0, z.y0);
        }
        male();
        werte(w);
      },
      ende() {
        z.dreht = null;
        tat("drehen");
      },
      abbruch() {
        z.dreht = null;
        L.forEach((o, i) => {
          for (const k in o) delete o[k];
          Object.assign(o, alt[i]);
        });
        male();
      },
    };
    z.x0 = r0.x;
    z.y0 = r0.y;
    z.r0 = { ...r0 };
    if (r0.o) z.dreht = null;
    return z;
  }

  function rahmenZiehen(e, fertig) {
    const [x, y] = ort(e);
    const plus = shift(e);
    return {
      bewege(q, e) {
        const [u, v] = ort(e);
        band = [x, y, u, v];
        griffe();
      },
      ende() {
        const b = band;
        band = null;
        if (b && Math.hypot(b[2] - b[0], b[3] - b[1]) > 5) {
          const f = (x, y) => [(x - S.x) / S.z, (y - S.y) / S.z];
          const [x0, y0] = f(Math.min(b[0], b[2]), Math.min(b[1], b[3]));
          const [x1, y1] = f(Math.max(b[0], b[2]), Math.max(b[1], b[3]));
          fertig([x0, y0, x1, y1], plus);
        } else {
          fertig(null, plus);
        }
        griffe();
      },
      abbruch() {
        band = null;
        griffe();
      },
    };
  }

  // Eine Form mit der Maus aufziehen. Strg: gleichmäßig, Umschalt: aus der Mitte
  function aufziehen(art, p, e) {
    const eb = aktFrei();
    if (!eb) return null;
    const lin = magnetLinien();
    const s = e.altKey ? p : fangPunkt(p, lin);
    let o = null;
    const extra = art == "stern" ? { n: sternArt.n, innen: sternArt.innen } : {};
    const nat = art == "stern" ? sternform(sternArt.n, sternArt.innen) : { b: 1, h: 1 };
    return {
      bewege(q, e) {
        q = fangPunkt(q, lin, e);
        let dx = q.x - s.x;
        let dy = q.y - s.y;
        if (!o && Math.hypot(dx, dy) * S.z < 4) return;
        if (strg(e) || art == "stern") {
          const m = Math.max(Math.abs(dx) / nat.b, Math.abs(dy) / nat.h);
          dx = (dx < 0 ? -1 : 1) * m * nat.b;
          dy = (dy < 0 ? -1 : 1) * m * nat.h;
          hilfen = [];
        }
        const mi = shift(e);
        if (!o) {
          o = neuesObj({ art, x: 0, y: 0, b: 1, h: 1, ...extra });
          eb.o.push(o);
          A = [o.id];
          dreh = null;
        }
        Object.assign(
          o,
          mi
            ? { x: s.x, y: s.y, b: Math.max(1, 2 * Math.abs(dx)), h: Math.max(1, 2 * Math.abs(dy)) }
            : {
                x: s.x + dx / 2,
                y: s.y + dy / 2,
                b: Math.max(1, Math.abs(dx)),
                h: Math.max(1, Math.abs(dy)),
              },
        );
        male();
        werte();
      },
      ende() {
        hilfen = [];
        if (!o) {
          const id = treffer(e);
          if (id) {
            waehle([id]);
            werkzeug("auswahl");
            return;
          }
          o = neuesObj({
            art,
            x: s.x,
            y: s.y,
            b: (100 * nat.b) / Math.max(nat.b, nat.h),
            h: (100 * nat.h) / Math.max(nat.b, nat.h),
            ...extra,
          });
          eb.o.push(o);
          A = [o.id];
        }
        werkzeug("auswahl");
        tat("zeichnen:" + art);
      },
      abbruch() {
        hilfen = [];
        if (o) {
          eb.o.splice(eb.o.indexOf(o), 1);
          A = [];
        }
        male();
      },
    };
  }

  const WERK = {
    auswahl: {
      name: "Auswahl",
      s: "auswahl",
      taste: "S",
      strg: "gleichmäßig, 15°",
      shift: "mehrere, aus der Mitte",
      cur: "default",
      ab(p, e) {
        const g = nahGriff(griffListe(), e);
        if (g?.art == "gross") return skalieren(g);
        if (g?.art == "dreh") return drehen(p);
        if (g?.art == "mitte") {
          const v = dreh;
          const r = rahmenA();
          const L = magnetLinien();
          return {
            bewege(q, e) {
              dreh = Object.values(fangPunkt(q, L, e));
              if (Math.hypot(dreh[0] - r.x, dreh[1] - r.y) * S.z < 7) dreh = null;
              griffe();
            },
            ende() {
              hilfen = [];
              griffe();
            },
            abbruch() {
              dreh = v;
              griffe();
            },
          };
        }
        let id = treffer(e);
        const mehr = shift(e);
        if (!id) {
          return rahmenZiehen(e, (k, plus) => {
            const L = k
              ? alle()
                  .filter(o => {
                    const q = kasten(o);
                    return q[0] >= k[0] && q[1] >= k[1] && q[2] <= k[2] && q[3] <= k[3];
                  })
                  .map(o => o.id)
              : [];
            waehle(plus ? [...new Set([...A, ...L])] : L);
          });
        }
        const innen = A.find(
          a =>
            finde(a)?.eltern &&
            document.elementsFromPoint(e.clientX, e.clientY).some(x => x.dataset?.id == a),
        );
        if (innen) id = innen;
        if (mehr) {
          const da = A.includes(id);
          if (!da) waehle([...A, id]);
          return verschieben(p, e, id, () => {
            if (da) waehle(A.filter(a => a != id));
          });
        }
        if (!A.includes(id)) {
          waehle([id]);
          return verschieben(p, e, id);
        }
        return verschieben(p, e, id, () => {
          if (A.length > 1) return waehle([id]);
          kreuzAn = !kreuzAn;
          if (!kreuzAn) dreh = null;
          griffe();
          if (kreuzAn) WERKSTATT.tat("drehpunkt");
        });
      },
      doppelt(p, e) {
        const n = document
          .elementsFromPoint(e.clientX, e.clientY)
          .find(x => x.dataset?.id && svg.contains(x));
        const id = n?.dataset.id || treffer(e);
        if (!id) return;
        const r = finde(id);
        if (r.eltern && !A.includes(id)) {
          waehle([id]);
          return;
        }
        waehle([id]);
        if (r.o.art == "text") {
          W.opt.querySelector("[data-k=text] input")?.focus();
        } else if (r.o.art != "bild" && !r.o.o) {
          werkzeug("knoten");
        }
      },
    },

    knoten: {
      name: "Knoten",
      s: "knoten",
      taste: "N",
      strg: "in 15°-Schritten",
      shift: "mehrere",
      cur: "default",
      ab: knotenAb,
      doppelt: knotenDoppelt,
    },

    rechteck: {
      name: "Rechteck",
      s: "rechteck",
      taste: "R",
      strg: "Quadrat",
      shift: "aus der Mitte",
      ab: (p, e) => aufziehen("rechteck", p, e),
    },

    ellipse: {
      name: "Ellipse",
      s: "ellipse",
      taste: "E",
      strg: "Kreis",
      shift: "aus der Mitte",
      ab: (p, e) => aufziehen("ellipse", p, e),
    },

    stern: {
      name: "Stern",
      s: "stern",
      taste: "*",
      shift: "aus der Mitte",
      ab: (p, e) => aufziehen("stern", p, e),
    },

    kurve: {
      name: "Kurve",
      s: "kurve",
      taste: "B",
      strg: "15°-Schritte",
      ab: kurveAb,
      ueber(p, e) {
        if (!linie) return;
        linie.maus = kurvenPunkt(p, e);
        linie.schluss = false;
        griffe();
      },
      doppelt() {
        if (linie?.k.length > 1) {
          linie.k.pop();
          kurveFertig(false);
        }
      },
    },

    freihand: {
      name: "Freihand",
      s: "freihand",
      taste: "P",
      ab(p) {
        const eb = aktFrei();
        if (!eb) return null;
        const L = [[p.x, p.y]];
        return {
          bewege(q, e) {
            for (const c of e.getCoalescedEvents?.() || []) {
              const r = punkt(c);
              L.push([r.x, r.y]);
            }
            L.push([q.x, q.y]);
            ober.innerHTML = `<path class="spur" d="M${L.map(([x, y]) =>
              schirm(x, y)
                .map(v => v.toFixed(1))
                .join(" "),
            ).join("L")}"/>`;
          },
          ende() {
            if (L.length < 4) return griffe();
            const zu = Math.hypot(L[0][0] - L.at(-1)[0], L[0][1] - L.at(-1)[1]) < 16 / S.z && L.length > 12;
            if (zu) L.push([...L[0]]);
            const k = PFADE.glaette(L, Math.max(0.4, (glatt * 0.8) / S.z));
            if (k.length < 2) return griffe();
            if (zu) {
              const l = k.pop();
              k[0].a = l.a;
              PFADE.art(k[0]);
            }
            linieFertig(eb, k, zu);
            tat("zeichnen:freihand");
          },
          abbruch() {
            griffe();
          },
        };
      },
    },

    text: {
      name: "Text",
      s: "text",
      taste: "T",
      ab(p, e) {
        const id = treffer(e);
        const r = id && finde(id);
        return {
          ende() {
            if (r?.o.art == "text") {
              waehle([id]);
            } else {
              const eb = aktFrei();
              if (!eb) return;
              const hell = c => !c || WERKSTATT.rgb(c).reduce((s, v) => s + v) > 480;
              const f = !hell(stil.fuell) ? stil.fuell : "#11181b";
              const o = messen(
                neuesObj({
                  art: "text",
                  x: p.x,
                  y: p.y,
                  b: 1,
                  h: 1,
                  text: "Text",
                  schrift: "poppins",
                  gr: WERKSTATT.p()?.textgroesse || Math.max(12, Math.round(D.h / 10)),
                  lauf: 0,
                  bogen: 0,
                  fuell: f,
                  rand: null,
                }),
              );
              eb.o.push(o);
              waehle([o.id]);
              tat("zeichnen:text");
            }
            werkzeug("auswahl");
            const f = W.opt.querySelector("[data-k=text] input");
            f?.focus();
            f?.select();
          },
        };
      },
    },

    pipette: {
      name: "Pipette",
      s: "pipette",
      taste: "D",
      shift: "Farbe für die Kontur",
      ab(p, e) {
        const c = farbeBei(p);
        const z = shift(e) ? "rand" : ziel;
        return {
          ende() {
            if (!c) return W.melde("Hier ist keine Farbe.");
            setzeStil({ [z]: c });
            tat("pipette");
          },
        };
      },
    },

    hand: { name: "Hand", s: "hand", taste: "Leertaste", cur: "grab", ab: (p, e) => schieben(e) },
  };

  function schieben(e) {
    const x = e.clientX - S.x;
    const y = e.clientY - S.y;
    svg.style.cursor = "grabbing";
    return {
      bewege(q, e) {
        S.x = e.clientX - x;
        S.y = e.clientY - y;
        seitlich = false;
        sicht();
      },
      ende() {
        zeiger();
      },
      abbruch() {
        zeiger();
      },
    };
  }

  function farbeBei(p) {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const g = c.getContext("2d");
    g.translate(-p.x + 0.5, -p.y + 0.5);
    zeichne(g, D);
    const d = g.getImageData(0, 0, 1, 1).data;
    return d[3] ? WERKSTATT.hex([...d].slice(0, 3).map(v => v)) : null;
  }

  const zeiger = () => (svg.style.cursor = leertaste ? "grab" : WERK[werk].cur || "crosshair");

  /* ---------- Kurvenwerkzeug: Klick = Ecke, Klick und Ziehen = Rundung ---------- */
  function kurvenPunkt(p, e) {
    const l = linie?.k.at(-1);
    if (l && strg(e)) {
      hilfen = [];
      const w = Math.round(Math.atan2(p.y - l.y, p.x - l.x) / RAD / 15) * 15 * RAD;
      const d = Math.hypot(p.x - l.x, p.y - l.y);
      return { x: l.x + d * Math.cos(w), y: l.y + d * Math.sin(w) };
    }
    const L = linie?.lin || magnetLinien();
    if (linie) {
      linie.k.forEach(q => {
        L.X.push([q.x, q.y, q.y]);
        L.Y.push([q.y, q.x, q.x]);
      });
    }
    const r = fangPunkt(p, { X: L.X.slice(0, 300), Y: L.Y.slice(0, 300) }, e);
    return r;
  }

  function kurveAb(p, e) {
    if (!linie && !aktFrei()) return null;
    if (linie) {
      const [x, y] = schirm(linie.k[0].x, linie.k[0].y);
      const [u, v] = ort(e);
      if (linie.k.length > 1 && Math.hypot(x - u, y - v) < (e.pointerType == "mouse" ? 11 : 20)) {
        linie.schluss = true;
        linie.maus = null;
        const a = linie.k[0];
        return {
          bewege(q) {
            if (Math.hypot(q.x - a.x, q.y - a.y) * S.z > 5) {
              a.a = [2 * a.x - q.x, 2 * a.y - q.y];
              if (a.e) PFADE.art(a);
            }
            griffe();
          },
          ende() {
            kurveFertig(true);
          },
          abbruch() {},
        };
      }
    }
    const q = kurvenPunkt(p, e);
    const k = kn(q.x, q.y);
    if (linie) {
      linie.k.push(k);
    } else {
      linie = { k: [k] };
      A = [];
      zeigOptionen();
    }
    linie.maus = null;
    griffe();
    return {
      bewege(r, e) {
        hilfen = [];
        let x = r.x;
        let y = r.y;
        if (Math.hypot(x - k.x, y - k.y) * S.z < 5) {
          k.a = k.e = null;
          k.t = "e";
        } else {
          if (strg(e)) {
            const w = Math.round(Math.atan2(y - k.y, x - k.x) / RAD / 15) * 15 * RAD;
            const d = Math.hypot(x - k.x, y - k.y);
            x = k.x + d * Math.cos(w);
            y = k.y + d * Math.sin(w);
          }
          k.e = [x, y];
          k.a = [2 * k.x - x, 2 * k.y - y];
          k.t = "s";
        }
        griffe();
      },
      ende() {
        hilfen = [];
        griffe();
      },
      abbruch() {
        linie.k.pop();
        if (!linie.k.length) linie = null;
        griffe();
      },
    };
  }

  function linieFertig(eb, k, zu) {
    const s = { ...stil };
    if (!zu) {
      s.rand = stil.rand || stil.fuell || "#11181b";
      s.fuell = null;
      if (!stil.rand) s.dicke = 4;
    } else if (!s.fuell && !s.rand) {
      s.rand = "#11181b";
    }
    const o = neuesObj({ art: "pfad", T: [{ zu, k }], ...s });
    eb.o.push(o);
    waehle([o.id]);
    return o;
  }

  function kurveFertig(zu, still) {
    const l = linie;
    linie = null;
    hilfen = [];
    if (!l) return;
    if (l.k.length < 2) {
      griffe();
      zeigOptionen();
      return;
    }
    if (!zu) {
      l.k[0].a = null;
      l.k.at(-1).e = null;
    }
    const eb = aktFrei();
    if (!eb) return;
    linieFertig(eb, l.k, zu);
    if (!still) werkzeug("auswahl");
    tat("zeichnen:kurve");
  }

  /* ---------- Knotenwerkzeug ---------- */
  const pfadObj = () => {
    const L = G();
    return L.length == 1 && L[0].T ? L[0] : null;
  };

  const gewaehlt = o => [...KN].map(k => k.split("|").map(Number)).filter(([i, j]) => o.T[i]?.k[j]);

  function knotenBild(o) {
    let s = `<path class="umriss" d="${PFADE.d(abSchirm(o.T))}"/>`;
    const zeig = hebelListe(o);
    for (const h of zeig) {
      const q = o.T[h.i].k[h.j];
      const [x, y] = schirm(q.x, q.y);
      const [u, v] = schirm(...q[h.g]);
      s += `<path class="stab" d="M${x} ${y}L${u} ${v}"/>`;
    }
    o.T.forEach((t, i) =>
      t.k.forEach((q, j) => {
        const [x, y] = schirm(q.x, q.y);
        s += `<rect class="knoten${KN.has(i + "|" + j) ? " da" : ""}" x="${x - 6}" y="${y - 6}" width="12" height="12"${q.t == "e" ? ` transform="rotate(45 ${x} ${y})"` : ""}/>`;
      }),
    );
    for (const h of zeig) {
      const [u, v] = schirm(...o.T[h.i].k[h.j][h.g]);
      s += `<circle class="hebel" cx="${u}" cy="${v}" r="6"/>`;
    }
    return s;
  }

  // Sichtbare Griffe: die der gewählten Knoten und die zugewandten Griffe der Nachbarn
  function hebelListe(o) {
    const R = new Map();
    const z = (i, j, g) => {
      const q = o.T[i].k[j];
      if (q?.[g] && Math.hypot(q[g][0] - q.x, q[g][1] - q.y) * S.z > 2) {
        R.set(i + "|" + j + g, { i, j, g, p: q[g] });
      }
    };
    for (const [i, j] of gewaehlt(o)) {
      const n = o.T[i].k.length;
      const zu = o.T[i].zu;
      z(i, j, "a");
      z(i, j, "e");
      if (zu || j > 0) z(i, (j - 1 + n) % n, "e");
      if (zu || j < n - 1) z(i, (j + 1) % n, "a");
    }
    return [...R.values()];
  }

  // Nach dem Bewegen eines Griffs den gegenüberliegenden anpassen
  function gleiche(q, g) {
    const o = g == "a" ? "e" : "a";
    if (q.t == "e" || !q[g]) return;
    const x = q.x - q[g][0];
    const y = q.y - q[g][1];
    const l = Math.hypot(x, y);
    if (l < 1e-6) return;
    if (q.t == "s") {
      q[o] = [q.x + x, q.y + y];
    } else if (q[o]) {
      const m = Math.hypot(q[o][0] - q.x, q[o][1] - q.y);
      q[o] = [q.x + (x / l) * m, q.y + (y / l) * m];
    }
  }

  function knotenAb(p, e) {
    const sg = nahGriff(sonderListe(), e);
    if (sg) return sonderZug(sg);
    const o = pfadObj();
    const mehr = shift(e);
    if (o) {
      const h = nahGriff(hebelListe(o), e);
      if (h) return griffZug(o, h);
      const alleK = o.T.flatMap((t, i) => t.k.map((q, j) => ({ i, j, p: [q.x, q.y] })));
      const k = nahGriff(alleK, e);
      if (k) {
        const s = k.i + "|" + k.j;
        const da = KN.has(s);
        if (mehr) {
          if (da) {
            0;
          } else {
            KN.add(s);
          }
        } else if (!da) {
          KN = new Set([s]);
        }
        griffe();
        zeigOptionen();
        return knotenZug(o, k, p, () => {
          if (mehr && da) {
            KN.delete(s);
          } else if (!mehr) {
            KN = new Set([s]);
          }
          griffe();
          zeigOptionen();
        });
      }
      const n = PFADE.naechster(o.T, p.x, p.y);
      if (n && n.d * S.z < (e.pointerType == "mouse" ? 8 : 16)) {
        const m = o.T[n.i].k.length;
        KN = new Set([...(mehr ? KN : []), n.i + "|" + n.j, n.i + "|" + ((n.j + 1) % m)]);
        griffe();
        zeigOptionen();
        return biegeZug(o, n, p);
      }
    }
    const id = treffer(e);
    if (id && !A.includes(id)) {
      KN.clear();
      waehle([id]);
      return null;
    }
    return rahmenZiehen(e, (k, plus) => {
      if (!o || !k) {
        if (!plus) KN.clear();
        if (!k && !id) {
          waehle([]);
        }
      } else {
        if (!plus) KN.clear();
        o.T.forEach((t, i) =>
          t.k.forEach((q, j) => {
            if (q.x >= k[0] && q.x <= k[2] && q.y >= k[1] && q.y <= k[3]) KN.add(i + "|" + j);
          }),
        );
      }
      zeigOptionen();
    });
  }

  function knotenZug(o, k, p, klick) {
    const alt = PFADE.kopie(o.T);
    const L = magnetLinien([o.id]);
    o.T.forEach((t, i) =>
      t.k.forEach((q, j) => {
        if (!KN.has(i + "|" + j)) {
          L.X.push([q.x, q.y, q.y]);
          L.Y.push([q.y, q.x, q.x]);
        }
      }),
    );
    const q0 = alt[k.i].k[k.j];
    let los = false;
    return {
      bewege(q, e) {
        let dx = q.x - p.x;
        let dy = q.y - p.y;
        if (!los && Math.hypot(dx, dy) * S.z < 4) return;
        los = true;
        hilfen = [];
        if (strg(e)) {
          if (Math.abs(dx) > Math.abs(dy)) {
            dy = 0;
          } else {
            dx = 0;
          }
        } else {
          const f = fangPunkt({ x: q0.x + dx, y: q0.y + dy }, L, e);
          dx = f.x - q0.x;
          dy = f.y - q0.y;
        }
        o.T = PFADE.kopie(alt);
        for (const [i, j] of gewaehlt(o)) {
          const n = o.T[i].k[j];
          n.x += dx;
          n.y += dy;
          for (const g of ["a", "e"]) {
            if (n[g]) n[g] = [n[g][0] + dx, n[g][1] + dy];
          }
        }
        male();
        werte();
      },
      ende() {
        hilfen = [];
        if (los) {
          tat("knoten:bewegen");
        } else {
          klick();
        }
      },
      abbruch() {
        o.T = alt;
        hilfen = [];
        male();
      },
    };
  }

  function griffZug(o, h) {
    const alt = PFADE.kopie(o.T);
    return {
      bewege(p, e) {
        const q = o.T[h.i].k[h.j];
        let x = p.x;
        let y = p.y;
        if (strg(e)) {
          const w = Math.round(Math.atan2(y - q.y, x - q.x) / RAD / 15) * 15 * RAD;
          const d = Math.hypot(x - q.x, y - q.y);
          x = q.x + d * Math.cos(w);
          y = q.y + d * Math.sin(w);
        }
        q[h.g] = [x, y];
        if (shift(e)) {
          if (q.t == "e") {
            0;
          } else {
            q.t = "e";
          }
        }
        gleiche(q, h.g);
        male();
      },
      ende() {
        tat("knoten:griff");
      },
      abbruch() {
        o.T = alt;
        male();
      },
    };
  }

  // Ein Stück der Linie anfassen und biegen
  function biegeZug(o, n, p) {
    const alt = PFADE.kopie(o.T);
    let los = false;
    const t = Math.min(0.9, Math.max(0.1, n.t));
    return {
      bewege(q) {
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        if (!los && Math.hypot(dx, dy) * S.z < 4) return;
        los = true;
        o.T = PFADE.kopie(alt);
        const s = o.T[n.i];
        const a = s.k[n.j];
        const b = s.k[(n.j + 1) % s.k.length];
        if (!a.e) a.e = [a.x + (b.x - a.x) / 3, a.y + (b.y - a.y) / 3];
        if (!b.a) b.a = [b.x - (b.x - a.x) / 3, b.y - (b.y - a.y) / 3];
        const g =
          t <= 1 / 6
            ? 0
            : t <= 0.5
              ? Math.pow((6 * t - 1) / 2, 3) / 2
              : t <= 5 / 6
                ? (1 - Math.pow((6 * (1 - t) - 1) / 2, 3)) / 2 + 0.5
                : 1;
        const f0 = (1 - g) / (3 * t * (1 - t) * (1 - t));
        const f1 = g / (3 * t * t * (1 - t));
        a.e = [a.e[0] + f0 * dx, a.e[1] + f0 * dy];
        b.a = [b.a[0] + f1 * dx, b.a[1] + f1 * dy];
        gleiche(a, "e");
        gleiche(b, "a");
        male();
      },
      ende() {
        if (los) {
          tat("knoten:biegen");
        } else {
          griffe();
          zeigOptionen();
        }
      },
      abbruch() {
        o.T = alt;
        male();
      },
    };
  }

  function knotenDoppelt(p, e) {
    const o = pfadObj();
    if (!o) {
      const id = treffer(e);
      if (id) waehle([id]);
      return;
    }
    const n = PFADE.naechster(o.T, p.x, p.y);
    if (!n || n.d * S.z > 14 || o.T[n.i].k.some(q => Math.hypot(q.x - p.x, q.y - p.y) * S.z < 9)) return;
    PFADE.einfuegen(o.T[n.i], n.j, n.t);
    KN = new Set([n.i + "|" + (n.j + 1)]);
    tat("knoten:einfuegen");
  }

  function sonderZug(g) {
    const o = g.o;
    const alt = klon(o);
    const M = lage(o);
    const lokal = q => {
      const c = Math.cos(o.w * RAD);
      const s = Math.sin(o.w * RAD);
      const x = q.x - o.x;
      const y = q.y - o.y;
      return [(c * x + s * y) * (o.sp ? -1 : 1), -s * x + c * y];
    };
    return {
      bewege(q, e) {
        const [x, y] = lokal(q);
        if (g.art == "rundung") {
          o.r = Math.max(0, Math.min(o.b / 2, o.h / 2, Math.round(o.b / 2 - x)));
        } else if (g.art == "innen") {
          const a = Math.PI / o.n;
          const u = sternform(o.n, alt.innen);
          const r = Math.hypot((x / o.b) * u.b, (y / o.h) * u.h);
          o.innen = Math.round(Math.min(0.98, Math.max(0.05, r)) * 100) / 100;
        } else {
          let w = norm(Math.atan2(y / o.h, x / o.b) / RAD);
          if (strg(e)) {
            w = Math.round(w / 15) * 15;
          } else if (Math.abs(w - Math.round(w / 90) * 90) < 3) {
            w = Math.round(w / 90) * 90;
          }
          if (g.art == "von") {
            o.von = w;
          } else {
            o.bis = w;
          }
          if ((o.von || 0) % 360 == (o.bis ?? 360) % 360) {
            o.von = 0;
            o.bis = 360;
          } else if ((o.bis ?? 360) <= (o.von || 0)) {
            o.bis += 360;
          }
          if (o.von >= 360) {
            o.von -= 360;
            o.bis -= 360;
          }
        }
        male();
        werte();
      },
      ende() {
        tat("form:" + g.art);
      },
      abbruch() {
        Object.assign(o, alt);
        male();
      },
    };
  }

  // Befehle für gewählte Knoten
  function knotenTat(art) {
    const o = pfadObj();
    if (!o) return W.melde("Wähle zuerst einen Pfad aus. Formen musst du vorher in einen Pfad umwandeln.");
    let L = gewaehlt(o);
    if (!L.length && art != "alle") return W.melde("Klicke zuerst einen Knoten an.");
    const nachbar = () =>
      L.filter(([i, j]) => {
        const t = o.T[i];
        const n = (j + 1) % t.k.length;
        return (t.zu || j < t.k.length - 1) && KN.has(i + "|" + n);
      });
    if (["ecke", "rund", "symm"].includes(art)) {
      for (const [i, j] of L) {
        const t = o.T[i];
        const q = t.k[j];
        const n = t.k.length;
        const v = t.zu || j > 0 ? t.k[(j - 1 + n) % n] : null;
        const r = t.zu || j < n - 1 ? t.k[(j + 1) % n] : null;
        if (art == "ecke") {
          q.t = "e";
          continue;
        }
        if (!v || !r) {
          q.t = "e";
          continue;
        }
        let x, y;
        if (q.a && q.e) {
          x = q.e[0] - q.a[0];
          y = q.e[1] - q.a[1];
        } else if (q.e) {
          x = q.e[0] - q.x;
          y = q.e[1] - q.y;
        } else if (q.a) {
          x = q.x - q.a[0];
          y = q.y - q.a[1];
        } else {
          x = r.x - v.x;
          y = r.y - v.y;
        }
        const l = Math.hypot(x, y) || 1;
        x /= l;
        y /= l;
        let a = q.a ? Math.hypot(q.a[0] - q.x, q.a[1] - q.y) : Math.hypot(v.x - q.x, v.y - q.y) / 3;
        let b = q.e ? Math.hypot(q.e[0] - q.x, q.e[1] - q.y) : Math.hypot(r.x - q.x, r.y - q.y) / 3;
        if (art == "symm") a = b = (a + b) / 2;
        q.a = [q.x - x * a, q.y - y * a];
        q.e = [q.x + x * b, q.y + y * b];
        q.t = art == "symm" ? "s" : "r";
      }
    }
    if (art == "einfuegen") {
      const N = nachbar();
      if (!N.length) {
        for (const [i, j] of L) {
          const t = o.T[i];
          if (t.zu || j < t.k.length - 1) N.push([i, j]);
        }
      }
      KN.clear();
      N.sort((a, b) => b[1] - a[1]).forEach(([i, j]) => {
        PFADE.einfuegen(o.T[i], j, 0.5);
        KN = new Set(
          [...KN].map(s => {
            const [a, b] = s.split("|").map(Number);
            return a == i && b > j ? a + "|" + (b + 1) : s;
          }),
        );
        KN.add(i + "|" + (j + 1));
      });
    }
    if (art == "loeschen") {
      L.sort((a, b) => b[1] - a[1]).forEach(([i, j]) => o.T[i].k.splice(j, 1));
      o.T = o.T.filter(t => t.k.length > 1);
      KN.clear();
      if (!o.T.length) {
        const r = finde(o.id);
        r.L.splice(r.i, 1);
        A = [];
      }
    }
    if (art == "gerade" || art == "biegen") {
      const N = nachbar();
      if (!N.length) return W.melde("Klicke auf ein Stück der Linie zwischen zwei Knoten.");
      for (const [i, j] of N) {
        const t = o.T[i];
        const a = t.k[j];
        const b = t.k[(j + 1) % t.k.length];
        if (art == "gerade") {
          a.e = null;
          b.a = null;
          if (a.t != "e") a.t = "e";
          if (b.t != "e") b.t = "e";
        } else {
          const x = (b.x - a.x) / 3;
          const y = (b.y - a.y) / 3;
          a.e = a.e || [a.x + x, a.y + y];
          b.a = b.a || [b.x - x, b.y - y];
        }
      }
    }
    if (art == "trennen") {
      for (const [i, j] of L.sort((a, b) => b[0] - a[0] || b[1] - a[1])) {
        const t = o.T[i];
        const q = t.k[j];
        if (t.zu) {
          t.k = [...t.k.slice(j), ...t.k.slice(0, j)];
          t.k.push({ ...q, e: null, t: "e" });
          t.k[0] = { ...q, a: null, t: "e" };
          t.zu = false;
        } else if (j > 0 && j < t.k.length - 1) {
          o.T.splice(
            i,
            1,
            { zu: false, k: [...t.k.slice(0, j), { ...q, e: null, t: "e" }] },
            { zu: false, k: [{ ...q, a: null, t: "e" }, ...t.k.slice(j + 1)] },
          );
        }
      }
      KN.clear();
    }
    if (art == "verbinden") {
      const E = L.filter(([i, j]) => !o.T[i].zu && (j == 0 || j == o.T[i].k.length - 1));
      if (E.length != 2) {
        return W.melde(
          "Wähle genau zwei Endknoten aus: Klick auf den ersten, Umschalt und Klick auf den zweiten.",
        );
      }
      let [[i, j], [m, n]] = E;
      const s = o.T[i];
      const t = o.T[m];
      if (i == m) {
        const a = s.k[0];
        const b = s.k.at(-1);
        const nah = Math.hypot(a.x - b.x, a.y - b.y) * S.z < 14;
        if (nah) {
          a.x = (a.x + b.x) / 2;
          a.y = (a.y + b.y) / 2;
          a.a = b.a;
          s.k.pop();
          PFADE.art(a);
        }
        s.zu = true;
      } else {
        const dreheUm = q => {
          q.k.reverse().forEach(x => {
            [x.a, x.e] = [x.e, x.a];
          });
        };
        if (j == 0) dreheUm(s);
        if (n != 0) dreheUm(t);
        const a = s.k.at(-1);
        const b = t.k[0];
        if (Math.hypot(a.x - b.x, a.y - b.y) * S.z < 14) {
          a.x = (a.x + b.x) / 2;
          a.y = (a.y + b.y) / 2;
          a.e = b.e;
          t.k.shift();
          PFADE.art(a);
        }
        s.k.push(...t.k);
        o.T.splice(m, 1);
      }
      KN.clear();
    }
    tat("knoten:" + art);
    zeigOptionen();
  }

  /* ---------- Befehle ---------- */
  const brauch = (n, t) => {
    const L = G();
    if (L.length < n) {
      W.melde(
        t ||
          (n == 1
            ? "Wähle zuerst ein Objekt aus."
            : `Wähle zuerst mindestens ${n} Objekte aus. Halte dabei Umschalt gedrückt oder ziehe einen Rahmen.`),
      );
      return null;
    }
    return L;
  };

  const ersetze = (alt, neu) => {
    const { L, i: platz } = finde(alt.at(-1).id);
    let i = platz;
    for (const o of alt) {
      const q = finde(o.id);
      if (q.L === L && q.i < i) i--;
      q.L.splice(q.i, 1);
    }
    L.splice(i, 0, ...neu);
    waehle(neu.map(o => o.id));
  };

  const stilVon = o => {
    const q = blaetter(o)[0];
    return { fuell: q.fuell, rand: q.rand, dicke: q.dicke, strich: q.strich, rund: q.rund, deck: q.deck };
  };

  const flaeche = o => {
    const B = blaetter(o);
    if (B.some(q => q.art == "bild")) return null;
    return B.map(q => PFADE.kopie(umriss(q))).reduce((a, b) => (a ? PFADE.verbinde(a, b, "plus") : b), null);
  };

  // Zusammengehörende Teile: Löcher bleiben bei der Form, in der sie liegen
  function inseln(T) {
    const zu = T.filter(t => t.zu);
    const R = T.filter(t => !t.zu).map(t => [t]);
    const tiefe = zu.map((t, i) => zu.filter((u, j) => j != i && PFADE.innen([u], ...mittePunkt(t))).length);
    const aussen = zu.filter((_, i) => tiefe[i] % 2 == 0).map(t => [t]);
    zu.forEach((t, i) => {
      if (tiefe[i] % 2) {
        const k = aussen
          .filter(a => PFADE.innen([a[0]], ...mittePunkt(t)))
          .sort(
            (a, b) =>
              PFADE.rahmen([a[0]])[2] -
              PFADE.rahmen([a[0]])[0] -
              (PFADE.rahmen([b[0]])[2] - PFADE.rahmen([b[0]])[0]),
          )[0];
        if (k) {
          k.push(t);
        } else {
          aussen.push([t]);
        }
      }
    });
    return [...aussen, ...R];
    function mittePunkt(t) {
      const s = PFADE.segmente([t])[0];
      const q = PFADE.P(s.p, 0.37);
      return q;
    }
  }

  function verknuepfe(art) {
    const L = brauch(2);
    if (!L) return;
    const Fl = L.map(flaeche);
    if (Fl.some(f => !f)) {
      return W.melde("Bilder kann man nicht verknüpfen. Wähle nur gezeichnete Objekte aus.");
    }
    if (art == "minus" && L.length > 2 && L.length > 12) return;
    const s = stilVon(L[0]);
    let T;
    if (art == "teilen") {
      if (L.length != 2) return W.melde("Wähle genau zwei Objekte aus.");
      const N = [
        ...inseln(PFADE.verbinde(Fl[0], Fl[1], "minus")),
        ...inseln(PFADE.verbinde(Fl[0], Fl[1], "schnitt")),
      ].map(t => neuesObj({ art: "pfad", ...s, T: t }));
      if (!N.length) return;
      ersetze(L, N);
      return tat("teilen");
    }
    T = Fl.reduce((a, b) => PFADE.verbinde(a, b, art));
    if (!T.length) {
      return W.melde(
        art == "schnitt" ? "Die Objekte überschneiden sich nicht." : "Davon würde nichts übrig bleiben.",
      );
    }
    ersetze(L, [neuesObj({ art: "pfad", ...s, T })]);
    tat(art);
  }

  const BEFEHL = {
    inpfad() {
      const L = brauch(1);
      if (!L) return;
      let n = 0;
      L.flatMap(blaetter).forEach(o => {
        if (!o.T && o.art != "bild") {
          zuPfad(o);
          n++;
        }
      });
      W.melde(
        n
          ? "Umgewandelt. Mit dem Knotenwerkzeug kannst du jetzt jeden Punkt bewegen."
          : "Das ist schon ein Pfad.",
      );
      if (n) tat("inpfad");
    },

    plus: () => verknuepfe("plus"),
    minus: () => verknuepfe("minus"),
    schnitt: () => verknuepfe("schnitt"),
    xor: () => verknuepfe("xor"),
    teilen: () => verknuepfe("teilen"),

    kombinieren() {
      const L = brauch(2);
      if (!L) return;
      const B = L.flatMap(blaetter);
      if (B.some(o => o.art == "bild")) return W.melde("Bilder kann man nicht kombinieren.");
      ersetze(L, [neuesObj({ art: "pfad", ...stilVon(L[0]), T: B.flatMap(o => PFADE.kopie(umriss(o))) })]);
      tat("kombinieren");
    },

    zerlegen() {
      const L = brauch(1);
      if (!L) return;
      let n = 0;
      const neu = [];
      for (const o of L) {
        if (o.o || o.art == "bild") {
          neu.push(o);
          continue;
        }
        const I = inseln(PFADE.kopie(umriss(o)));
        if (I.length < 2) continue;
        n += I.length;
        const N = I.map(T => neuesObj({ art: "pfad", ...stilVon(o), T }));
        const r = finde(o.id);
        r.L.splice(r.i, 1, ...N);
        neu.push(...N);
      }
      if (!n) return W.melde("Dieses Objekt besteht nur aus einem Teil.");
      waehle(neu.map(o => o.id));
      tat("zerlegen");
    },

    vereinfachen() {
      const L = brauch(1);
      if (!L) return;
      let v = 0;
      let m = 0;
      for (const o of L.flatMap(blaetter)) {
        if (o.T) {
          v += o.T.reduce((s, t) => s + t.k.length, 0);
          o.T = o.T.map(t => {
            const S1 = PFADE.segmente([t]);
            const P = [];
            S1.forEach(s => {
              const n = s.g ? Math.max(2, Math.ceil(Math.hypot(s.p[6] - s.p[0], s.p[7] - s.p[1]) / 4)) : 24;
              for (let i = 0; i < n; i++) P.push(PFADE.P(s.p, i / n));
            });
            P.push(PFADE.P(S1.at(-1).p, 1));
            const k = PFADE.glaette(P, 1.6);
            if (t.zu && k.length > 2) {
              const l = k.pop();
              k[0].a = l.a;
              PFADE.art(k[0]);
            }
            return k.length > 1 && k.length < t.k.length ? { zu: t.zu, k } : t;
          });
          m += o.T.reduce((s, t) => s + t.k.length, 0);
        }
      }
      W.melde(v ? `Vorher ${v} Knoten, jetzt ${m}.` : "Vereinfachen geht nur bei Pfaden.");
      if (m < v) tat("vereinfachen");
    },

    doppelt() {
      const L = brauch(1);
      if (!L) return;
      const N = L.map(frisch);
      N.forEach((k, i) => {
        const r = finde(L[i].id);
        r.L.splice(r.L.length, 0, k);
      });
      waehle(
        N.map(o => o.id),
        true,
      );
      W.melde("Die Kopie liegt genau über dem Original. Verschiebe sie.");
      tat("doppelt");
    },

    loeschen() {
      if (werk == "knoten" && KN.size) return knotenTat("loeschen");
      const L = brauch(1);
      if (!L) return;
      L.forEach(o => {
        const r = finde(o.id);
        r.L.splice(r.i, 1);
      });
      waehle([]);
      tat("loeschen");
    },

    gruppe() {
      const L = brauch(2);
      if (!L) return;
      const g = { ...GRUND, art: "gruppe", id: neueId(), o: L.map(klon) };
      ersetze(L, [g]);
      tat("gruppe");
    },

    einzeln() {
      const L = brauch(1);
      if (!L) return;
      const Gr = L.filter(o => o.o);
      if (!Gr.length) return W.melde("Das ist keine Gruppe.");
      const neu = [];
      Gr.forEach(g => {
        const r = finde(g.id);
        g.o.forEach(k => (k.deck *= g.deck));
        r.L.splice(r.i, 1, ...g.o);
        neu.push(...g.o.map(o => o.id));
      });
      waehle(neu);
      tat("einzeln");
    },

    spiegelh: () => spiegle([-1, 0, 0, 1, 0, 0], "spiegelh"),
    spiegelv: () => spiegle([1, 0, 0, -1, 0, 0], "spiegelv"),
    drehl: () => dreheUm(-90),
    drehr: () => dreheUm(90),
    hoch: () => stapel("hoch"),
    runter: () => stapel("runter"),
    oben: () => stapel("oben"),
    unten: () => stapel("unten"),
    links: () => richte("x", 0),
    mitteh: () => richte("x", 0.5),
    rechts: () => richte("x", 1),
    obenan: () => richte("y", 0),
    mittev: () => richte("y", 0.5),
    untenan: () => richte("y", 1),
    verteilh: () => verteile(0),
    verteilv: () => verteile(1),

    kranz() {
      const L = brauch(1);
      if (!L) return;
      const f = zahl({ k: "anzahl", name: "Anzahl", wert: 6, min: 2, max: 36, breit: 52 }, () => {});
      const wo = mach(
        `<label class="wzahl"><span>Drehpunkt</span><select><option value="kreuz">Kreuz im Objekt</option><option value="blatt">Mitte des Blatts</option></select></label>`,
      );
      if (!dreh) wo.querySelector("select").value = "blatt";
      W.dialog({
        titel: "Im Kreis anordnen",
        inhalt: [
          `<p>Das ausgewählte Objekt wird mehrmals kopiert und um einen Punkt gedreht. Das Kreuz in der Mitte des Objekts kannst du vorher mit der Maus an eine andere Stelle ziehen.</p>`,
          f,
          wo,
        ],
        knoepfe: [
          [
            "Anordnen",
            () => {
              const n = Math.round(parseFloat(f.querySelector("input").value)) || 6;
              const r = rahmenA();
              const [x, y] = wo.querySelector("select").value == "blatt" ? [D.b / 2, D.h / 2] : drehpunkt(r);
              const neu = [];
              for (let i = 1; i < Math.min(36, n); i++) {
                for (const o of L) {
                  const k = frisch(o);
                  wandle(k, drehM((360 / n) * i, x, y));
                  finde(o.id).L.push(k);
                  neu.push(k.id);
                }
              }
              waehle([...A, ...neu]);
              tat("kranz");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    rueck() {
      if (linie) {
        linie.k.pop();
        if (!linie.k.length) linie = null;
        griffe();
        return;
      }
      zurueck(-1);
    },

    vor: () => zurueck(1),

    alles() {
      if (werk == "knoten" && pfadObj()) {
        pfadObj().T.forEach((t, i) => t.k.forEach((_, j) => KN.add(i + "|" + j)));
        griffe();
        return zeigOptionen();
      }
      waehle(akt().zu || !akt().sichtbar ? alle().map(o => o.id) : akt().o.map(o => o.id));
      WERKSTATT.tat("alles");
    },

    kopieren() {
      ablage = G().map(klon);
      if (ablage.length) W.melde("Kopiert.");
    },

    einfuegen() {
      const e = ablage.length && aktFrei();
      if (!e) return;
      const N = ablage.map(frisch);
      N.forEach(o => bewege(o, 20, 20));
      ablage = N.map(klon);
      e.o.push(...N);
      waehle(N.map(o => o.id));
      tat("einfuegen");
    },
  };

  function spiegle(M, name) {
    const L = brauch(1);
    if (!L) return;
    const r = rahmenA();
    const [x, y] = dreh || [r.x, r.y];
    L.forEach(o => wandle(o, mitteM(M, x, y)));
    tat("spiegeln:" + name);
  }

  function dreheUm(w) {
    const L = brauch(1);
    if (!L) return;
    const [x, y] = drehpunkt(rahmenA());
    L.forEach(o => wandle(o, drehM(w, x, y)));
    tat("drehen");
  }

  function stapel(art) {
    const L = brauch(1);
    if (!L) return;
    const s = new Set(L.map(o => o.id));
    for (const Li of new Set(L.map(o => finde(o.id).L))) {
      if (art == "oben" || art == "unten") {
        const a = Li.filter(o => s.has(o.id));
        const b = Li.filter(o => !s.has(o.id));
        Li.splice(0, Li.length, ...(art == "oben" ? [...b, ...a] : [...a, ...b]));
      } else if (art == "hoch") {
        for (let i = Li.length - 2; i >= 0; i--) {
          if (s.has(Li[i].id) && !s.has(Li[i + 1].id)) [Li[i], Li[i + 1]] = [Li[i + 1], Li[i]];
        }
      } else {
        for (let i = 1; i < Li.length; i++) {
          if (s.has(Li[i].id) && !s.has(Li[i - 1].id)) [Li[i], Li[i - 1]] = [Li[i - 1], Li[i]];
        }
      }
    }
    tat("stapel:" + art);
  }

  let richtAn = "auto";

  function richte(a, f) {
    const L = brauch(1);
    if (!L) return;
    const i = a == "x" ? 0 : 1;
    const blattk = [0, 0, D.b, D.h];
    const z = richtAn == "blatt" || (L.length == 1 && richtAn != "auswahl") ? blattk : vereint(L.map(kasten));
    for (const o of L) {
      const k = kasten(o);
      const d = z[i] + (z[i + 2] - z[i]) * f - (k[i] + (k[i + 2] - k[i]) * f);
      bewege(o, a == "x" ? d : 0, a == "y" ? d : 0);
    }
    dreh = null;
    tat("ausrichten:" + a);
  }

  function verteile(i) {
    const L = brauch(3);
    if (!L) return;
    const Q = L.map(o => ({ o, k: kasten(o) })).sort((a, b) => a.k[i] + a.k[i + 2] - b.k[i] - b.k[i + 2]);
    const v = Q[0].k[i];
    const b = Q.at(-1).k[i + 2];
    const s = Q.reduce((n, q) => n + q.k[i + 2] - q.k[i], 0);
    const l = (b - v - s) / (Q.length - 1);
    let x = v;
    for (const q of Q) {
      const d = x - q.k[i];
      bewege(q.o, i ? 0 : d, i ? d : 0);
      x += q.k[i + 2] - q.k[i] + l;
    }
    tat("verteilen");
  }

  function setzeStil(s, fertig = true) {
    Object.assign(stil, s);
    const L = G()
      .flatMap(blaetter)
      .filter(o => o.art != "bild" || "deck" in s);
    for (const o of L) {
      if (o.art == "bild") {
        o.deck = s.deck;
      } else {
        Object.assign(o, s);
      }
    }
    male();
    zeigFarbe();
    if (fertig && L.length) tat("farbe:" + Object.keys(s)[0]);
  }

  /* ---------- Verlauf (Rückgängig), Auswahl, Anzeigen auffrischen ---------- */
  function tat(name) {
    const s = JSON.stringify(D);
    const neu = s != F.v[F.n];
    if (neu) {
      F.v.length = F.n + 1;
      F.v.push(s);
      if (F.v.length > 100) F.v.shift();
      F.n = F.v.length - 1;
    }
    male();
    zeig();
    WERKSTATT.tat(name, neu);
  }

  function zurueck(n) {
    if (!F.v[F.n + n]) return;
    F.n += n;
    D = F.D = JSON.parse(F.v[F.n]);
    A = A.filter(id => finde(id));
    KN.clear();
    dreh = null;
    hilfen = [];
    sicht();
    male();
    zeig();
    WERKSTATT.tat(n < 0 ? "rueckgaengig" : "wiederholen", true);
  }

  function waehle(L, ruhig) {
    A = L.filter(id => finde(id));
    KN.clear();
    dreh = null;
    kreuzAn = false;
    const o = G()[0];
    if (o && !o.o && o.art != "bild" && A.length == 1) {
      for (const k of ["fuell", "rand", "dicke", "strich", "rund", "deck"]) stil[k] = o[k];
    } else if (A.length != 1) {
      stil.deck = 1;
    }
    griffe();
    zeig();
    if (!ruhig) WERKSTATT.tat("auswahl");
  }

  function werkzeug(w) {
    if (W.nur && werk && !W.nur.has(w)) return;
    if (linie && w != "kurve") kurveFertig(false, true);
    const alt = werk;
    werk = w;
    if (w == "knoten") {
      const o = pfadObj();
      if (o) KN.clear();
    }
    hilfen = [];
    W.werkzeuge.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k == w));
    W.tastenText(WERK[w].strg, WERK[w].shift);
    zeiger();
    griffe();
    zeigOptionen();
    if (alt != w) WERKSTATT.tat("werkzeug:" + w);
  }

  function zeig() {
    zeigOptionen();
    zeigFarbe();
    if (W.offenerReiter == "ebenen") zeigEbenen();
    if (W.offenerReiter == "code") zeigCode();
    W.kn.rueck.disabled = !F.n && !linie;
    W.kn.vor.disabled = F.n >= F.v.length - 1;
  }

  // Leiste oben: passt zum Werkzeug und zur Auswahl. Sie wird nur neu gebaut, wenn sich die Art ändert
  let optArt = "";
  let optF = {};

  function zeigOptionen() {
    const L = G();
    const o = L.length == 1 ? L[0] : null;
    const art = [
      werk,
      L.length ? (o ? o.art + (o.T ? (KN.size ? (KN.size > 1 ? "v" : "k") : "") : "") : "viele") : "leer",
      linie ? "l" : "",
      o?.art == "stern" ? o.innen >= 1 : "",
    ].join("|");
    if (art != optArt || (o?.art == "text" && optF.id != o.id)) {
      optArt = art;
      optF = { id: o?.id };
      const Q = [];
      bauOptionen(o, L, Q);
      W.optInhalt.replaceChildren(...Q);
    }
    werte();
  }

  const feldZ = (k, name, tu, x = {}) => (optF[k] = zahl({ k, name, ...x }, tu));

  const kb = (k, name, taste, text) => {
    const b = knopf({ k, s: SY[k] || k, name, taste, text });
    b.onclick = () => BEFEHL[k]();
    return b;
  };

  const hinweis = t => mach(`<p class="hinw">${t}</p>`);

  const geaendert = (name, tu) => w => {
    const o = G()[0];
    if (!o) return;
    tu(o, w);
    if (o.art == "text") messen(o);
    male();
    tat(name);
  };

  function bauOptionen(o, L, Q) {
    const formFelder = () => {
      if (o?.art == "rechteck") {
        Q.push(
          feldZ(
            "rundung",
            "Rundung",
            geaendert("form:rundung", (o, w) => (o.r = Math.max(0, w))),
            { min: 0, einheit: "px" },
          ),
        );
      }
      if (o?.art == "ellipse") {
        Q.push(
          feldZ(
            "anfang",
            "Anfang",
            geaendert("form:von", (o, w) => winkelSetzen(o, w, o.bis ?? 360)),
            { einheit: "°", breit: 44 },
          ),
          feldZ(
            "ende",
            "Ende",
            geaendert("form:bis", (o, w) => winkelSetzen(o, o.von || 0, w)),
            { einheit: "°", breit: 44 },
          ),
        );
      }
      if (o?.art == "stern") {
        Q.push(
          ...sternFelder(
            geaendert("form:ecken", (o, w) => formErhalten(o, () => (o.n = Math.round(w)))),
            geaendert("form:innen", (o, w) => formErhalten(o, () => (o.innen = w))),
            o,
          ),
        );
      }
    };
    if (werk == "kurve") {
      return Q.push(
        hinweis(
          linie
            ? "Klick: Ecke. Klick und Ziehen: Rundung. Klick auf den ersten Punkt: Form schließen."
            : "Klicke auf das Blatt, um den ersten Punkt zu setzen.",
        ),
        ...(linie
          ? [
              Object.assign(
                mach('<button type="button" class="wk mit"><span>Linie beenden</span></button>'),
                { onclick: () => kurveFertig(false) },
              ),
              Object.assign(
                mach('<button type="button" class="wk mit"><span>Letzter Punkt weg</span></button>'),
                {
                  onclick: () => {
                    linie.k.pop();
                    if (!linie.k.length) {
                      linie = null;
                      zeigOptionen();
                    }
                    griffe();
                  },
                },
              ),
            ]
          : []),
      );
    }
    if (werk == "freihand") {
      return Q.push(
        hinweis("Zeichne mit gedrückter Maus, dem Stift oder dem Finger."),
        regler({ k: "glatt", name: "Glättung", wert: glatt, min: 1, max: 20 }, w => (glatt = w)),
      );
    }
    if (werk == "text") return Q.push(hinweis("Klicke auf das Blatt, wo dein Text stehen soll."));
    if (werk == "pipette") {
      return Q.push(hinweis("Klicke auf eine Farbe in deiner Zeichnung. Sie wird übernommen."));
    }
    if (werk == "hand") return Q.push(hinweis("Ziehe das Blatt an eine andere Stelle."));
    if (werk == "stern") {
      return Q.push(
        hinweis("Ziehe mit der Maus einen Stern auf."),
        ...sternFelder(
          w => {
            sternArt.n = Math.round(w);
          },
          w => {
            sternArt.innen = w;
            zeigOptionen();
          },
          { n: sternArt.n, innen: sternArt.innen },
        ),
      );
    }
    if (werk == "rechteck" || werk == "ellipse") {
      return Q.push(
        hinweis(
          `Ziehe mit der Maus ${werk == "ellipse" ? "eine Ellipse" : "ein Rechteck"} auf. Mit gedrückter Strg-Taste wird es ein ${werk == "ellipse" ? "Kreis" : "Quadrat"}.`,
        ),
      );
    }
    if (werk == "knoten") {
      if (!o) return Q.push(hinweis("Klicke auf ein Objekt, dessen Punkte du verändern möchtest."));
      if (!o.T) {
        if (o.o || o.art == "bild") {
          return Q.push(
            hinweis(
              o.o
                ? "Das ist eine Gruppe. Klicke doppelt auf ein Objekt darin oder hebe die Gruppe auf."
                : "Ein Bild hat keine Knoten.",
            ),
          );
        }
        Q.push(hinweis("Das ist noch eine fertige Form."));
        const b = knopf({
          k: "inpfad",
          s: "inpfad",
          name: "Objekt in Pfad umwandeln",
          text: "In Pfad umwandeln",
        });
        b.onclick = BEFEHL.inpfad;
        Q.push(b);
        if (o.art != "text") formFelder();
        return;
      }
      const K = (k, s, name, taste) => {
        const b = knopf({ k, s, name, taste });
        b.onclick = () => knotenTat(k.slice(2));
        return b;
      };
      Q.push(
        K("k-einfuegen", "kplus", "Knoten einfügen", "Einfg oder Doppelklick auf die Linie"),
        K("k-loeschen", "kminus", "Knoten löschen", "Entf"),
        K("k-trennen", "kteil", "Pfad am Knoten trennen"),
        K("k-verbinden", "kzusammen", "Zwei Endknoten verbinden"),
        mach("<hr>"),
        K("k-ecke", "kecke", "Knoten zur Ecke machen", "Umschalt+C"),
        K("k-rund", "krund", "Knoten abrunden", "Umschalt+S"),
        K("k-symm", "ksymm", "Knoten symmetrisch abrunden", "Umschalt+Y"),
        mach("<hr>"),
        K("k-gerade", "sgerade", "Linie gerade machen", "Umschalt+L"),
        K("k-biegen", "skurve", "Linie zur Kurve machen", "Umschalt+U"),
      );
      if (KN.size == 1) {
        Q.push(
          mach("<hr>"),
          ...["x", "y"].map(a =>
            feldZ("k" + a, a.toUpperCase(), w => {
              const o = pfadObj();
              const [i, j] = gewaehlt(o)[0] || [];
              if (i == null) return;
              const q = o.T[i].k[j];
              const d = w - q[a];
              q[a] = w;
              for (const g of ["a", "e"]) {
                if (q[g]) q[g][a == "x" ? 0 : 1] += d;
              }
              male();
              tat("knoten:bewegen");
            }),
          ),
        );
      } else if (!KN.size) {
        Q.push(hinweis("Klicke einen Knoten an."));
      }
      return;
    }
    if (!L.length) return Q.push(hinweis("Klicke ein Objekt an oder ziehe einen Rahmen um mehrere Objekte."));
    if (o?.art == "text") {
      const t = mach(
        `<label class="wzahl" data-k="text"><span>Text</span><input type="text" maxlength="60" autocomplete="off" style="width:190px"></label>`,
      );
      const f = t.querySelector("input");
      optF.text = t;
      f.value = o.text;
      f.oninput = () => {
        const q = G()[0];
        q.text = f.value || " ";
        messen(q);
        male();
      };
      f.onchange = () => tat("text");
      f.onkeydown = e => {
        if (e.key == "Enter" || e.key == "Escape") {
          f.blur();
          W.e.focus({ preventScroll: true });
        }
        e.stopPropagation();
      };
      const s = mach(
        `<label class="wzahl" data-k="schrift"><span>Schrift</span><select>${Object.entries(SCHRIFTEN)
          .map(([k, s]) => `<option value="${k}"${k == o.schrift ? " selected" : ""}>${s.name}</option>`)
          .join("")}</select></label>`,
      );
      s.querySelector("select").onchange = e => {
        const q = G()[0];
        q.schrift = e.target.value;
        messen(q);
        tat("schrift");
      };
      Q.push(
        t,
        s,
        feldZ(
          "gr",
          "Größe",
          geaendert("groesse", (o, w) => (o.gr = w)),
          { min: 4, max: 2000, breit: 46 },
        ),
        (optF.bogen = regler(
          { k: "bogen", name: "Biegen", wert: o.bogen || 0, min: -360, max: 360, schritt: 5, einheit: "°" },
          (w, fertig) => {
            const q = G()[0];
            q.bogen = Math.abs(w) < 8 ? 0 : w;
            messen(q);
            male();
            if (fertig) tat("form:bogen");
          },
        )),
        feldZ(
          "lauf",
          "Abstand",
          geaendert("form:lauf", (o, w) => (o.lauf = w)),
          { breit: 40 },
        ),
        kb("doppelt", "Duplizieren", "Strg+D"),
        kb("loeschen", "Löschen", "Entf"),
      );
    } else {
      Q.push(
        ...["x", "y", "b", "h"].map(k =>
          feldZ(k, k.toUpperCase(), w => setzeKasten({ [k]: w }), { min: k == "b" || k == "h" ? 0.1 : -1e5 }),
        ),
      );
      const s = knopf({ k: "fest", s: fest ? "schloss" : "offen", name: "Breite und Höhe gemeinsam ändern" });
      s.setAttribute("aria-pressed", fest);
      s.onclick = () => {
        fest = !fest;
        s.innerHTML = sym(fest ? "schloss" : "offen");
        s.setAttribute("aria-pressed", fest);
      };
      Q.push(
        s,
        feldZ("w", "Winkel", w => setzeKasten({ w }), { einheit: "°", breit: 48 }),
      );
      if (o) formFelder();
      Q.push(
        mach("<hr>"),
        kb("doppelt", "Duplizieren", "Strg+D"),
        kb("spiegelh", "Horizontal spiegeln", "H"),
        kb("spiegelv", "Vertikal spiegeln", "V"),
        kb("loeschen", "Löschen", "Entf"),
      );
    }
  }

  let fest = false;

  const winkelSetzen = (o, v, b) => {
    v = norm(v);
    b = b >= 360 && v == 0 ? 360 : norm(b);
    if (v == b) {
      v = 0;
      b = 360;
    }
    if (b <= v) b += 360;
    o.von = v;
    o.bis = b;
  };

  // Beim Ändern der Zackenzahl bleibt der Stern gleichmäßig
  function formErhalten(o, tu) {
    const a = sternform(o.n, o.innen);
    const s = Math.sqrt(((o.b / a.b) * o.h) / a.h);
    const v = o.b / a.b / (o.h / a.h);
    tu();
    const n = sternform(o.n, o.innen);
    o.b = n.b * s * Math.sqrt(v);
    o.h = (n.h * s) / Math.sqrt(v);
  }

  function sternFelder(n, i, o) {
    const viel = o.innen >= 1;
    const b = mach(
      `<span class="wahl2" role="group" aria-label="Art" data-k="sternart"><button type="button" aria-pressed="${!viel}">Stern</button><button type="button" aria-pressed="${viel}">Vieleck</button></span>`,
    );
    b.children[0].onclick = () => i(0.5);
    b.children[1].onclick = () => i(1);
    return [
      b,
      feldZ("ecken", viel ? "Ecken" : "Zacken", n, { wert: o.n, min: 3, max: 40, breit: 40 }),
      ...(viel
        ? []
        : [
            feldZ("innen", "Tiefe", w => i(Math.min(0.98, Math.max(0.05, 1 - w / 100))), {
              wert: Math.round((1 - o.innen) * 100),
              min: 2,
              max: 95,
              einheit: "%",
              breit: 40,
            }),
          ]),
    ];
  }

  // Zahlen in der Leiste auffrischen
  function werte(dw) {
    const r = rahmenA();
    if (!r) return;
    const o = r.o;
    const f = optF;
    const k = o ? [o.x - o.b / 2, o.y - o.h / 2] : [r.x - r.b / 2, r.y - r.h / 2];
    f.x?.setze(k[0]);
    f.y?.setze(k[1]);
    f.b?.setze(r.b);
    f.h?.setze(r.h);
    f.w?.setze(o ? o.w : (dw ?? 0));
    const q = G()[0];
    f.rundung?.setze(q.r || 0);
    f.anfang?.setze(q.von || 0);
    f.ende?.setze(q.bis ?? 360);
    if (q.art == "stern") {
      f.ecken?.setze(q.n);
      f.innen?.setze((1 - q.innen) * 100);
    }
    f.gr?.setze(q.gr);
    f.lauf?.setze(q.lauf);
    if (f.bogen && !f.bogen.contains(document.activeElement)) f.bogen.setze(q.bogen || 0);
    if (f.text) {
      const t = f.text.querySelector("input");
      if (document.activeElement != t && t.value != q.text) t.value = q.text;
    }
    const p = pfadObj();
    if (f.kx && p) {
      const [i, j] = gewaehlt(p)[0] || [];
      if (i != null) {
        f.kx.setze(p.T[i].k[j].x);
        f.ky.setze(p.T[i].k[j].y);
      }
    }
  }

  function setzeKasten(n) {
    const r = rahmenA();
    const L = G();
    if (!r) return;
    const o = r.o;
    const x0 = r.x - r.b / 2;
    const y0 = r.y - r.h / 2;
    if ("w" in n) {
      const [x, y] = drehpunkt(r);
      const M = drehM(n.w - (o ? o.w : 0), x, y);
      L.forEach(k => wandle(k, M));
      if (o) o.w = norm(n.w);
      return tat("drehen");
    }
    let b = n.b ?? r.b;
    let h = n.h ?? r.h;
    if (fest || (o?.art == "stern" && fest)) {
      if ("b" in n) h = (r.h * b) / r.b;
      if ("h" in n) b = (r.b * h) / r.h;
    }
    const x = n.x ?? x0;
    const y = n.y ?? y0;
    if (o) {
      o.b = b;
      o.h = h;
      o.x = x + b / 2;
      o.y = y + h / 2;
    } else {
      L.forEach(k =>
        wandle(k, [b / r.b || 1, 0, 0, h / r.h || 1, x - x0 * (b / r.b || 1), y - y0 * (h / r.h || 1)]),
      );
    }
    male();
    tat("b" in n || "h" in n ? "groesse" : "verschieben");
  }

  /* ---------- Seitenleiste ---------- */
  let FT = {};

  function bauFarbe() {
    const e = mach(
      `<div class="farbtafel"><div class="wahl2 gross" role="group" aria-label="Was färben?"><button type="button" data-k="fuellung"><i></i>Füllung</button><button type="button" data-k="kontur"><i></i>Kontur</button></div></div>`,
    );
    const [bf, bk] = e.firstElementChild.children;
    bf.onclick = () => {
      ziel = "fuell";
      zeigFarbe();
    };
    bk.onclick = () => {
      ziel = "rand";
      zeigFarbe();
    };
    const w = farbwahl({ keine: "Keine" }, (f, fertig) =>
      setzeStil({ [ziel]: f, ...(ziel == "rand" && f && !stil.dicke ? { dicke: 3 } : {}) }, fertig),
    );
    const d = zahl({ k: "dicke", name: "Breite", einheit: "px", wert: 3, min: 0, max: 200, breit: 46 }, x =>
      setzeStil({ dicke: x, ...(stil.rand ? {} : { rand: "#11181b" }) }),
    );
    const s = mach(
      `<span class="wahl2" role="group" aria-label="Linienart" data-k="strich"><button type="button" title="Durchgezogen"><svg viewBox="0 0 40 10"><path d="M2 5h36"/></svg></button><button type="button" title="Gestrichelt"><svg viewBox="0 0 40 10"><path d="M2 5h36" stroke-dasharray="9 5"/></svg></button><button type="button" title="Gepunktet"><svg viewBox="0 0 40 10"><path d="M4 5h34" stroke-dasharray="0 7" stroke-linecap="round"/></svg></button></span>`,
    );
    const r = mach(
      `<label class="haken" data-k="runde"><input type="checkbox"> Ecken und Enden abrunden</label>`,
    );
    [...s.children].forEach((b, i) => (b.onclick = () => setzeStil({ strich: i })));
    r.firstElementChild.onchange = x => setzeStil({ rund: x.target.checked });
    const z = mach('<div class="konturteil"><div class="wreihe"></div></div>');
    z.firstElementChild.append(d, s);
    z.append(r);
    const dk = regler({ k: "deck", name: "Deckkraft", wert: 100, einheit: " %" }, (x, fertig) =>
      setzeStil({ deck: x / 100 }, fertig),
    );
    e.append(w, z, dk);
    FT = { e, w, d, s, r: r.firstElementChild, dk, z, bf, bk };
    return e;
  }

  function zeigFarbe() {
    const { w, d, s, r, dk, z, bf, bk } = FT;
    if (!w) return;
    bf.setAttribute("aria-pressed", ziel == "fuell");
    bk.setAttribute("aria-pressed", ziel == "rand");
    const F1 = (b, f, rand) => {
      b.firstElementChild.className = f ? (rand ? "rand" : "") : "ohne";
      b.firstElementChild.style.setProperty("--f", f || "#fff");
    };
    F1(bf, stil.fuell);
    F1(bk, stil.rand, true);
    w.setze(stil[ziel]);
    z.hidden = ziel != "rand";
    d.setze(stil.dicke);
    [...s.children].forEach((b, i) => b.setAttribute("aria-pressed", stil.strich == i));
    r.checked = stil.rund;
    dk.setze(Math.round(stil.deck * 100));
  }

  const raster = (titel, K, spalten, hoch) => {
    const e = mach(
      `<section class="block"><h3>${titel}</h3><div class="gitter s${spalten || 2}${hoch ? " hochkant" : ""}"></div></section>`,
    );
    for (const [k, name, taste, kurz] of K) {
      const b = knopf({ k, s: SY[k] || k, name, taste, text: kurz === undefined ? name : kurz });
      b.onclick = () => {
        BEFEHL[k]();
        W.e.focus({ preventScroll: true });
      };
      e.lastElementChild.append(b);
    }
    return e;
  };

  const SY = {
    loeschen: "muell",
    plus: "plusform",
    minus: "minusform",
    schnitt: "schnittform",
    xor: "xorform",
    teilen: "teilform",
    kombinieren: "kombi",
    vereinfachen: "einfach",
  };

  function bauAnordnen() {
    const z = mach(
      `<label class="wzahl breit"><span>Ausrichten an</span><select data-k="richtan"><option value="auto">automatisch</option><option value="auswahl">Auswahl</option><option value="blatt">Blatt</option></select></label>`,
    );
    z.querySelector("select").onchange = e => (richtAn = e.target.value);
    const a = raster(
      "Ausrichten",
      [
        ["links", "Linke Kanten", , ""],
        ["mitteh", "Mitten übereinander", , ""],
        ["rechts", "Rechte Kanten", , ""],
        ["obenan", "Obere Kanten", , ""],
        ["mittev", "Mitten nebeneinander", , ""],
        ["untenan", "Untere Kanten", , ""],
        ["verteilh", "Gleiche Abstände nebeneinander", , ""],
        ["verteilv", "Gleiche Abstände übereinander", , ""],
      ],
      4,
    );
    a.append(z);
    return [
      raster("Reihenfolge", [
        ["hoch", "Anheben", "Bild auf"],
        ["runter", "Absenken", "Bild ab"],
        ["oben", "Ganz nach oben", "Pos1"],
        ["unten", "Ganz nach unten", "Ende"],
      ]),
      raster(
        "Drehen und spiegeln",
        [
          ["spiegelh", "Horizontal spiegeln", "H", ""],
          ["spiegelv", "Vertikal spiegeln", "V", ""],
          ["drehl", "Nach links drehen", "Strg+Ö", ""],
          ["drehr", "Nach rechts drehen", "Strg+Ä", ""],
        ],
        4,
      ),
      a,
      raster("Gruppen und Kopien", [
        ["gruppe", "Gruppieren", "Strg+G"],
        ["einzeln", "Gruppe aufheben", "Strg+Umschalt+G"],
        ["doppelt", "Duplizieren", "Strg+D"],
        ["kranz", "Im Kreis anordnen"],
      ]),
    ];
  }

  const bauPfad = () => [
    raster(
      "Formen verknüpfen",
      [
        ["plus", "Vereinigung", "Strg++"],
        ["minus", "Differenz", "Strg+-"],
        ["schnitt", "Überschneidung", "Strg+*"],
        ["xor", "Exklusion", "Strg+^"],
        ["teilen", "Division", "Strg+/"],
        ["zerlegen", "Zerlegen", "Strg+Umschalt+K"],
        ["kombinieren", "Kombinieren", "Strg+K"],
      ],
      3,
      true,
    ),
    raster(
      "Pfad",
      [
        ["inpfad", "In Pfad umwandeln", "Strg+Umschalt+C"],
        ["vereinfachen", "Vereinfachen", "Strg+L"],
      ],
      2,
      true,
    ),
    mach(
      '<p class="klein">Bei der <b>Differenz</b> wird das obere Objekt aus dem unteren ausgeschnitten.</p>',
    ),
  ];

  let ET;

  function zeigEbenen() {
    const L = [...D.ebenen].reverse();
    ET.replaceChildren(
      ...L.map(e => {
        const z = mach(
          `<div class="ebene${e.id == D.akt ? " da" : ""}"><button type="button" class="wk" title="${e.sichtbar ? "Ausblenden" : "Einblenden"}">${sym(e.sichtbar ? "auge" : "augezu")}</button><button type="button" class="wk" title="${e.zu ? "Entsperren" : "Sperren"}">${sym(e.zu ? "schloss" : "offen")}</button><button type="button" class="name" aria-pressed="${e.id == D.akt}"><span></span><small>${e.o.length} ${e.o.length == 1 ? "Objekt" : "Objekte"}</small></button><button type="button" class="wk" title="Umbenennen">${sym("stift")}</button></div>`,
        );
        const [a, s, n, u] = z.children;
        n.firstElementChild.textContent = e.name;
        a.onclick = () => {
          e.sichtbar = !e.sichtbar;
          A = A.filter(id => finde(id).e.sichtbar);
          tat("ebene:sicht");
        };
        s.onclick = () => {
          e.zu = !e.zu;
          A = A.filter(id => !finde(id).e.zu);
          tat("ebene:sperre");
        };
        n.onclick = () => {
          D.akt = e.id;
          zeigEbenen();
          WERKSTATT.tat("ebene:wahl");
        };
        u.onclick = () => {
          const f = mach(`<input type="text" maxlength="30" aria-label="Name der Ebene">`);
          f.value = e.name;
          n.replaceWith(f);
          f.focus();
          f.select();
          let ok = false;
          const fertig = () => {
            if (ok) return;
            ok = true;
            if (f.value.trim()) e.name = f.value.trim();
            tat("ebene:name");
          };
          f.onblur = fertig;
          f.onkeydown = x => {
            if (x.key == "Enter") f.blur();
            x.stopPropagation();
          };
        };
        return z;
      }),
    );
    ET.dk.setze(Math.round(akt().deck * 100));
  }

  const ebenenTat = {
    neu() {
      const n = D.ebenen.reduce((m, e) => Math.max(m, +(/^Ebene (\d+)$/.exec(e.name) || [])[1] || 0), 0) + 1;
      const e = { id: neueId(), name: "Ebene " + n, sichtbar: true, zu: false, deck: 1, o: [] };
      D.ebenen.splice(D.ebenen.indexOf(akt()) + 1, 0, e);
      D.akt = e.id;
      tat("ebene:neu");
    },

    hoch() {
      tausch(1);
    },
    runter() {
      tausch(-1);
    },

    weg() {
      if (D.ebenen.length < 2) return W.melde("Eine Ebene muss übrig bleiben.");
      const e = akt();
      if (e.zu) return W.melde("Diese Ebene ist gesperrt.");
      const i = D.ebenen.indexOf(e);
      D.ebenen.splice(i, 1);
      D.akt = D.ebenen[Math.min(i, D.ebenen.length - 1)].id;
      A = A.filter(id => finde(id));
      tat("ebene:weg");
    },

    hierher() {
      const L = brauch(1);
      const e = L && aktFrei();
      if (!e) return;
      L.forEach(o => {
        const r = finde(o.id);
        r.L.splice(r.i, 1);
        e.o.push(o);
      });
      tat("ebene:hierher");
    },
  };

  const tausch = d => {
    const i = D.ebenen.indexOf(akt());
    const j = i + d;
    if (!D.ebenen[j]) return;
    [D.ebenen[i], D.ebenen[j]] = [D.ebenen[j], D.ebenen[i]];
    tat("ebene:reihe");
  };

  function bauEbenen() {
    const e = mach(`<div class="ebenen"></div>`);
    ET = e;
    const K = mach('<div class="gitter s2"></div>');
    for (const [k, s, t] of [
      ["neu", "plus", "Neue Ebene"],
      ["weg", "muell", "Ebene löschen"],
      ["hoch", "hoch", "Nach vorne"],
      ["runter", "runter", "Nach hinten"],
    ]) {
      const b = knopf({ k: "e-" + k, s, name: t, text: t });
      b.onclick = ebenenTat[k];
      K.append(b);
    }
    const h = knopf({
      k: "e-hierher",
      name: "Die Auswahl in die markierte Ebene verschieben",
      text: "Auswahl hierher verschieben",
    });
    h.classList.add("breit");
    h.onclick = ebenenTat.hierher;
    ET.dk = regler({ k: "e-deck", name: "Deckkraft", wert: 100, einheit: " %" }, (w, fertig) => {
      akt().deck = w / 100;
      male();
      if (fertig) tat("ebene:deck");
    });
    return [e, ET.dk, K, h];
  }

  let CT;

  const bauCode = () => {
    CT = mach('<pre class="code" tabindex="0"></pre>');
    return [
      mach(
        '<p class="klein">So beschreibt eine SVG-Datei das ausgewählte Objekt. Ändere Größe oder Farbe und beobachte die Zahlen.</p>',
      ),
      CT,
    ];
  };

  function zeigCode() {
    const L = G();
    CT.textContent = L.length ? L.map(o => svgVon(o, { kurz: true })).join("\n") : "Wähle ein Objekt aus.";
  }

  /* ---------- SVG schreiben und lesen ---------- */
  const z2 = v => +(+v).toFixed(2);

  function svgVon(o, { kurz, ein = "" } = {}) {
    const br = kurz ? "\n  " : " ";
    const A1 = [];
    const s = () => {
      A1.push(`fill="${o.fuell || "none"}"`);
      if (o.rand && o.dicke) {
        A1.push(`stroke="${o.rand}"`, `stroke-width="${z2(o.dicke)}"`);
        if (o.rund) {
          A1.push('stroke-linejoin="round"', 'stroke-linecap="round"');
        } else if (o.strich == 2) {
          A1.push('stroke-linecap="round"');
        }
        if (o.strich) A1.push(`stroke-dasharray="${STRICH[o.strich](o.dicke).map(z2).join(" ")}"`);
      }
      if (o.deck < 1) A1.push(`opacity="${z2(o.deck)}"`);
    };
    const dr = () => {
      if (o.sp) {
        A1.push(
          `transform="matrix(${lage(o)
            .map(v => +v.toFixed(5))
            .join(" ")})"`,
        );
      } else if (o.w) {
        A1.push(`transform="rotate(${z2(o.w)} ${z2(o.x)} ${z2(o.y)})"`);
      }
    };
    const daten = () => {
      if (!kurz) {
        const { id, T, ...r } = o;
        for (const k in r) {
          if (typeof r[k] == "number") r[k] = +r[k].toFixed(4);
        }
        A1.push(`data-vw="${sauber(JSON.stringify(r))}"`);
      }
    };
    const el = (n, i) => `${ein}<${n}${br}${A1.join(br)}${i != null ? `>${i}</${n}>` : "/>"}`;
    if (o.o) {
      if (o.deck < 1) A1.push(`opacity="${z2(o.deck)}"`);
      return `${ein}<g${A1.length ? " " + A1.join(" ") : ""}>\n${o.o.map(k => svgVon(k, { kurz, ein: ein + "  " })).join("\n")}\n${ein}</g>`;
    }
    if (o.art == "bild") {
      const b = bildVon(o.q);
      A1.push(
        `x="${z2(o.sp ? -o.b / 2 : o.x - o.b / 2)}"`,
        `y="${z2(o.sp ? -o.h / 2 : o.y - o.h / 2)}"`,
        `width="${z2(o.b)}"`,
        `height="${z2(o.h)}"`,
        'preserveAspectRatio="none"',
      );
      if (o.deck < 1) A1.push(`opacity="${z2(o.deck)}"`);
      dr();
      A1.push(`href="${kurz ? "data:image/… (Pixelbild)" : b.daten || b.src}"`);
      return el("image");
    }
    if (o.art == "rechteck" && !o.sp) {
      A1.push(
        `x="${z2(o.x - o.b / 2)}"`,
        `y="${z2(o.y - o.h / 2)}"`,
        `width="${z2(o.b)}"`,
        `height="${z2(o.h)}"`,
      );
      if (o.r) A1.push(`rx="${z2(o.r)}"`);
      s();
      dr();
      daten();
      return el("rect");
    }
    if (o.art == "ellipse" && (o.bis ?? 360) - (o.von || 0) >= 360 && !o.sp) {
      A1.push(`cx="${z2(o.x)}"`, `cy="${z2(o.y)}"`);
      if (Math.abs(o.b - o.h) < 0.01) {
        A1.push(`r="${z2(o.b / 2)}"`);
        s();
        if (!kurz) dr();
        daten();
        return el("circle");
      }
      A1.push(`rx="${z2(o.b / 2)}"`, `ry="${z2(o.h / 2)}"`);
      s();
      dr();
      daten();
      return el("ellipse");
    }
    if (o.art == "text" && kurz && !o.bogen && !o.sp) {
      A1.push(
        `x="${z2(o.x - o.b / 2)}"`,
        `y="${z2(o.y + o.h / 2)}"`,
        `font-family="${SCHRIFTEN[o.schrift].name.replace(/ \(.*/, "")}"`,
        `font-size="${z2(o.gr)}"`,
      );
      s();
      dr();
      return el("text", sauber(o.text));
    }
    A1.push(`d="${PFADE.d(umriss(o))}"`, 'fill-rule="evenodd"');
    if (o.art == "text") A1.push(`aria-label="${sauber(o.text)}"`);
    s();
    if (o.art != "pfad") daten();
    return el("path");
  }

  async function svgDatei(d) {
    await wartet(d);
    for (const o of d.ebenen.flatMap(e => e.o).flatMap(blaetter)) {
      if (o.art == "bild") {
        const b = bildVon(o.q);
        if (!b.daten && b.img) {
          if (b.src.startsWith("data:")) {
            b.daten = b.src;
          } else {
            const c = document.createElement("canvas");
            c.width = b.img.naturalWidth;
            c.height = b.img.naturalHeight;
            c.getContext("2d").drawImage(b.img, 0, 0);
            b.daten = c.toDataURL("image/png");
          }
        }
      }
    }
    return `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Gezeichnet mit der Vektorwerkstatt der Lernwebseite von Herrn Berglehner -->\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${z2(d.b)}" height="${z2(d.h)}" viewBox="0 0 ${z2(d.b)} ${z2(d.h)}">\n${d.ebenen.map(e => `<g inkscape:groupmode="layer" inkscape:label="${sauber(e.name)}"${e.sichtbar ? "" : ' style="display:none"'}${e.deck < 1 ? ` opacity="${z2(e.deck)}"` : ""}${e.zu ? ' data-zu="1"' : ""}${e.vor ? ' data-vor="1"' : ""}>\n${e.o.map(o => svgVon(o, { ein: "  " })).join("\n")}\n</g>`).join("\n")}\n</svg>\n`;
  }

  const FARBNAMEN = {};

  function farbeAus(t) {
    if (!t || t == "none" || t == "transparent") return null;
    if (/^url/.test(t)) return "#808080";
    if (FARBNAMEN[t] !== undefined) return FARBNAMEN[t];
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#010203";
    g.fillStyle = t;
    const f = g.fillStyle;
    return (FARBNAMEN[t] =
      f[0] == "#"
        ? f
        : "#" +
          f
            .match(/[\d.]+/g)
            .slice(0, 3)
            .map(v => Math.round(+v).toString(16).padStart(2, "0"))
            .join(""));
  }

  function matrixAus(t) {
    let M = [1, 0, 0, 1, 0, 0];
    for (const [, n, a] of (t || "").matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
      const v = (a.match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []).map(Number);
      let N = [1, 0, 0, 1, 0, 0];
      if (n == "matrix" && v.length == 6) N = v;
      if (n == "translate") N = [1, 0, 0, 1, v[0] || 0, v[1] || 0];
      if (n == "scale") N = [v[0], 0, 0, v[1] ?? v[0], 0, 0];
      if (n == "rotate") N = drehM(v[0] || 0, v[1] || 0, v[2] || 0);
      if (n == "skewX") N = [1, 0, Math.tan(v[0] * RAD), 1, 0, 0];
      if (n == "skewY") N = [1, Math.tan(v[0] * RAD), 0, 1, 0, 0];
      M = PFADE.verkette(M, N);
    }
    return M;
  }

  function liesSvg(text) {
    const x = new DOMParser().parseFromString(text, "image/svg+xml");
    const w = x.documentElement;
    if (w.nodeName.toLowerCase() != "svg" || x.querySelector("parsererror")) {
      throw new Error("Das ist keine SVG-Datei.");
    }
    const len = (v, s) => {
      const m = /^\s*([\d.]+)\s*(px|mm|cm|in|pt|pc)?\s*$/.exec(v || "");
      return m ? +m[1] * ({ mm: 96 / 25.4, cm: 96 / 2.54, in: 96, pt: 96 / 72, pc: 16 }[m[2]] || 1) : s;
    };
    const vb = (w.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
    let b = len(w.getAttribute("width"), vb[2] || 800);
    let h = len(w.getAttribute("height"), vb[3] || 600);
    b = Math.min(1e4, b || 800);
    h = Math.min(1e4, h || 600);
    const M0 =
      vb.length == 4 && vb[2] > 0
        ? [b / vb[2], 0, 0, h / vb[3], (-vb[0] * b) / vb[2], (-vb[1] * h) / vb[3]]
        : [1, 0, 0, 1, 0, 0];
    const css = {};
    x.querySelectorAll("style").forEach(s => {
      for (const [, k, r] of s.textContent.matchAll(/\.([\w-]+)\s*\{([^}]*)\}/g)) {
        css[k] = (css[k] || "") + ";" + r;
      }
    });
    const stilAus = (n, v) => {
      const s = { ...v };
      const r = {};
      for (const a of [
        "fill",
        "stroke",
        "stroke-width",
        "stroke-linejoin",
        "stroke-linecap",
        "stroke-dasharray",
        "opacity",
        "fill-opacity",
        "display",
      ]) {
        if (n.hasAttribute(a)) r[a] = n.getAttribute(a);
      }
      const t =
        (n.getAttribute("class") || "")
          .split(/\s+/)
          .map(k => css[k] || "")
          .join(";") +
        ";" +
        (n.getAttribute("style") || "");
      for (const q of t.split(";")) {
        const i = q.indexOf(":");
        if (i > 0) r[q.slice(0, i).trim()] = q.slice(i + 1).trim();
      }
      for (const k in r) {
        if (r[k] != "inherit") s[k] = r[k];
      }
      s.opacity = r.opacity ?? 1;
      if (r["fill-opacity"]) s.opacity *= parseFloat(r["fill-opacity"]);
      return s;
    };
    const zahlA = (n, a) => len(n.getAttribute(a), 0);
    const fertig = (o, s, M) => {
      const sk = Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2]));
      return {
        ...GRUND,
        ...o,
        fuell: farbeAus(s.fill ?? "#000"),
        rand: farbeAus(s.stroke),
        dicke: len(s["stroke-width"], 1) * sk,
        rund: s["stroke-linejoin"] == "round" || s["stroke-linecap"] == "round",
        strich:
          s["stroke-dasharray"] && s["stroke-dasharray"] != "none"
            ? parseFloat(s["stroke-dasharray"]) < 0.1
              ? 2
              : 1
            : 0,
        deck: Math.min(1, Math.max(0, +s.opacity || 0)),
        id: neueId(),
      };
    };
    function geh(n, v, M) {
      const R = [];
      for (const k of n.children) {
        const t = k.localName;
        if (
          [
            "defs",
            "style",
            "title",
            "desc",
            "metadata",
            "clipPath",
            "mask",
            "symbol",
            "pattern",
            "linearGradient",
            "radialGradient",
            "filter",
            "namedview",
            "script",
            "foreignObject",
          ].includes(t)
        ) {
          continue;
        }
        const s = stilAus(k, v);
        if (s.display == "none" && t != "g") continue;
        const N = PFADE.verkette(M, matrixAus(k.getAttribute("transform")));
        const dv = k.getAttribute("data-vw");
        if (dv && t != "g") {
          try {
            const o = JSON.parse(dv);
            const e = einlesen({ ebenen: [{ o: [o] }] }).ebenen[0].o[0];
            if (
              ["rechteck", "ellipse", "stern", "text"].includes(e.art) &&
              Number.isFinite(e.x + e.y + e.b + e.h)
            ) {
              wandle(e, M);
              R.push(e);
              continue;
            }
          } catch (e) {}
        }
        if (t == "g" || t == "a" || t == "svg") {
          const L = geh(k, s, N);
          if (!L.length) continue;
          if (L.length == 1 && +s.opacity >= 1) {
            R.push(L[0]);
            continue;
          }
          R.push({ ...GRUND, art: "gruppe", id: neueId(), deck: Math.min(1, +s.opacity), o: L });
          continue;
        }
        let o = null;
        if (t == "path") o = { art: "pfad", T: PFADE.lies(k.getAttribute("d") || "") };
        if (t == "rect") {
          o = {
            art: "rechteck",
            b: zahlA(k, "width"),
            h: zahlA(k, "height"),
            x: zahlA(k, "x"),
            y: zahlA(k, "y"),
            r: zahlA(k, "rx") || zahlA(k, "ry"),
            w: 0,
            sp: false,
          };
        }
        if (o?.art == "rechteck") {
          o.x = (parseFloat(k.getAttribute("x")) || 0) + o.b / 2;
          o.y = (parseFloat(k.getAttribute("y")) || 0) + o.h / 2;
        }
        const nn = a => parseFloat(k.getAttribute(a)) || 0;
        if (t == "circle" || t == "ellipse") {
          o = {
            art: "ellipse",
            x: nn("cx"),
            y: nn("cy"),
            b: 2 * (nn("r") || nn("rx")),
            h: 2 * (nn("r") || nn("ry")),
            w: 0,
            sp: false,
          };
        }
        if (t == "line") {
          o = { art: "pfad", T: [{ zu: false, k: [kn(nn("x1"), nn("y1")), kn(nn("x2"), nn("y2"))] }] };
        }
        if (t == "polygon" || t == "polyline") {
          const z = (k.getAttribute("points") || "").match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || [];
          const q = [];
          for (let i = 0; i + 1 < z.length; i += 2) q.push(kn(+z[i], +z[i + 1]));
          o = { art: "pfad", T: [{ zu: t == "polygon", k: q }] };
        }
        if (t == "image") {
          const q = k.getAttribute("href") || k.getAttributeNS("http://www.w3.org/1999/xlink", "href") || "";
          if (/^data:image\/(png|jpeg|jpg|gif|webp)/.test(q)) {
            const i = {
              ...GRUND,
              art: "bild",
              id: neueId(),
              q,
              b: nn("width") || 100,
              h: nn("height") || 100,
              w: 0,
              sp: false,
              deck: Math.min(1, +s.opacity),
            };
            i.x = nn("x") + i.b / 2;
            i.y = nn("y") + i.h / 2;
            wandle(i, N);
            bildVon(q);
            R.push(i);
          }
          continue;
        }
        if (t == "text") {
          const T = k.textContent.trim().replace(/\s+/g, " ");
          if (T) {
            const gr = len(s["font-size"] || k.getAttribute("font-size"), 16);
            const q = messen({
              ...fertig({ art: "text" }, s, N),
              art: "text",
              text: T.slice(0, 80),
              schrift: "poppins",
              gr,
              lauf: 0,
              bogen: 0,
              x: 0,
              y: 0,
              w: 0,
              sp: false,
            });
            q.x = nn("x") + q.b / 2;
            q.y = nn("y") - q.h / 2;
            wandle(q, N);
            R.push(q);
          }
          continue;
        }
        if (
          !o ||
          (o.T && !(o.T = o.T.filter(q => q.k.length > 1)).length) ||
          (!o.T && !(o.b > 0 && o.h > 0))
        ) {
          continue;
        }
        o = fertig(o, s, N);
        if (!o.fuell && !o.rand) continue;
        wandle(o, N);
        R.push(o);
      }
      return R;
    }
    const E = [];
    const los = [];
    for (const k of w.children) {
      const m =
        k.getAttribute?.("inkscape:groupmode") ||
        k.getAttributeNS?.("http://www.inkscape.org/namespaces/inkscape", "groupmode");
      if (k.localName == "g" && m == "layer") {
        const s = stilAus(k, stilAus(w, {}));
        E.push({
          id: neueId(),
          name:
            k.getAttribute("inkscape:label") ||
            k.getAttributeNS("http://www.inkscape.org/namespaces/inkscape", "label") ||
            "Ebene " + (E.length + 1),
          sichtbar: s.display != "none",
          zu: k.hasAttribute("data-zu"),
          vor: k.hasAttribute("data-vor"),
          deck: +s.opacity,
          // Was auf einer ausgeblendeten Ebene liegt, bleibt erhalten. Nur die Ebene selbst ist unsichtbar
          o: geh(k, { ...s, display: "" }, PFADE.verkette(M0, matrixAus(k.getAttribute("transform")))),
        });
      } else {
        const d = x.createElementNS(NS, "g");
        d.append(k.cloneNode(true));
        los.push(...geh(d, stilAus(w, {}), M0));
      }
    }
    if (los.length || !E.length) {
      E.unshift({ id: neueId(), name: "Ebene 1", sichtbar: true, zu: false, deck: 1, o: los });
    }
    return { b: z2(b), h: z2(h), ebenen: E, akt: (E.filter(e => !e.zu).at(-1) || E.at(-1)).id };
  }

  /* ---------- Dateien ---------- */
  let dname = "zeichnung";

  const namensfeld = () => {
    const l = mach(
      `<label class="wzahl breit"><span>Dateiname</span><input type="text" maxlength="40" autocomplete="off"></label>`,
    );
    l.querySelector("input").value = dname;
    return l;
  };

  const nameAus = l =>
    (dname =
      l
        .querySelector("input")
        .value.trim()
        .replace(/[^\wäöüÄÖÜß -]/g, "") || "zeichnung");

  const DATEI = {
    async speichern() {
      const n = namensfeld();
      W.dialog({
        titel: "Als SVG speichern",
        inhalt: [
          "<p>Eine SVG-Datei behält alle Formen, Knoten und Ebenen. Du kannst sie hier wieder öffnen und weiterarbeiten. Auch Inkscape kann sie lesen.</p>",
          n,
        ],
        knoepfe: [
          [
            "Speichern",
            () => {
              const d = nameAus(n);
              svgDatei(D).then(t => {
                speichere(new Blob([t], { type: "image/svg+xml" }), d + ".svg");
                WERKSTATT.gespeichert();
                WERKSTATT.tat("speichern");
              });
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    async exportieren() {
      await wartet(D);
      const L = D.ebenen.filter(e => e.sichtbar && !e.vor).flatMap(e => e.o);
      let aus = "blatt";
      let tr = true;
      let br = 1000;
      const n = namensfeld();
      const c = mach('<canvas class="vorschau"></canvas>');
      const k = mach('<p class="klein"></p>');
      const w = mach(
        `<div class="wreihe"><label class="wzahl"><span>Ausschnitt</span><select><option value="blatt">ganzes Blatt</option><option value="zeichnung">nur die Zeichnung</option></select></label><label class="haken"><input type="checkbox" checked> durchsichtiger Hintergrund</label></div>`,
      );
      const f = zahl({ k: "breite", name: "Breite", einheit: "px", wert: br, min: 16, max: 4000 }, x => {
        br = Math.round(x);
        neu();
      });
      let blob;
      const bereich = () =>
        aus == "zeichnung" && L.length ? vereint(L.map(o => mitRand(o, 2))) : [0, 0, D.b, D.h];
      const neu = () => {
        const r = bereich();
        const h = (br * (r[3] - r[1])) / (r[2] - r[0]);
        const q = leinwand(D, br, h, { weiss: !tr, ausschnitt: r, ohneVorlage: true });
        const m = Math.min(1, 420 / q.width, 240 / q.height);
        c.width = q.width * m;
        c.height = q.height * m;
        const cg = c.getContext("2d");
        cg.imageSmoothingQuality = "high";
        cg.drawImage(q, 0, 0, c.width, c.height);
        q.toBlob(b => {
          blob = b;
          k.textContent = `${q.width} × ${q.height} Pixel, ${groesse(b.size)}`;
        }, "image/png");
      };
      w.querySelector("select").onchange = e => {
        aus = e.target.value;
        neu();
      };
      w.querySelector("input").onchange = e => {
        tr = e.target.checked;
        neu();
      };
      W.dialog({
        titel: "Als Bild exportieren (PNG)",
        inhalt: [
          "<p>Beim Export wird aus der Vektorgrafik ein Pixelbild. Wähle die Breite groß genug.</p>",
          c,
          k,
          w,
          f,
          n,
        ],
        knoepfe: [
          [
            "Exportieren",
            () => {
              if (!blob) return false;
              speichere(blob, nameAus(n) + ".png");
              WERKSTATT.tat("exportieren");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
      neu();
    },

    oeffnen() {
      dateiwahl(".svg,image/svg+xml", async f => {
        try {
          const d = liesSvg(await f.text());
          uebernimm(d);
          dname = f.name.replace(/\.svg$/i, "");
          W.melde("Geöffnet.");
          WERKSTATT.tat("oeffnen");
        } catch (e) {
          W.melde("Diese Datei lässt sich nicht öffnen. Es muss eine SVG-Datei sein.", true);
        }
      });
    },

    bild() {
      if (!aktFrei()) return;
      dateiwahl("image/png,image/jpeg,image/gif,image/webp", f => bildRein(f));
    },

    neu() {
      const [b, h] = [
        ["b", "Breite", 800],
        ["h", "Höhe", 600],
      ].map(([k, n, w]) => zahl({ k, name: n, einheit: "px", wert: w, min: 16, max: 5000 }, () => {}));
      W.dialog({
        titel: "Neue Zeichnung",
        inhalt: [
          "<p>Die jetzige Zeichnung wird geschlossen. Speichere sie vorher, wenn du sie noch brauchst.</p>",
          b,
          h,
        ],
        knoepfe: [
          [
            "Neu anfangen",
            () => {
              const z = x => parseFloat(x.querySelector("input").value.replace(",", ".")) || 600;
              uebernimm(einlesen({ b: z(b), h: z(h) }));
              WERKSTATT.tat("neu");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    blatt() {
      const [b, h] = [
        ["b", "Breite", D.b],
        ["h", "Höhe", D.h],
      ].map(([k, n, w]) => zahl({ k, name: n, einheit: "px", wert: w, min: 16, max: 5000 }, () => {}));
      W.dialog({
        titel: "Blattgröße",
        inhalt: [b, h],
        knoepfe: [
          [
            "Übernehmen",
            () => {
              const z = x => parseFloat(x.querySelector("input").value.replace(",", ".")) || 600;
              D.b = z(b);
              D.h = z(h);
              einpassen();
              tat("blatt");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    start() {
      W.dialog({
        titel: "Von vorne anfangen",
        inhalt: WERKSTATT.p()?.pruefung
          ? "<p>Deine Zeichnung in dieser Aufgabe wird gelöscht.</p>"
          : "<p>Die Zeichnung und alle Aufträge werden auf den Anfang zurückgesetzt.</p>",
        knoepfe: [["Zurücksetzen", () => WERKSTATT.neuAnfangen(), true], ["Abbrechen"]],
      });
    },
  };

  async function bildRein(quelle) {
    try {
      const b = await ladeBild(quelle);
      const m = Math.min(1, 1600 / Math.max(b.naturalWidth, b.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(b.naturalWidth * m));
      c.height = Math.max(1, Math.round(b.naturalHeight * m));
      c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
      let q = c.toDataURL("image/png");
      if (q.length > 9e5 && !/png|gif|webp/.test(quelle.type || "")) q = c.toDataURL("image/jpeg", 0.88);
      await bildVon(q).laden;
      const e = aktFrei();
      if (!e) return;
      const s = Math.min(1, (D.b * 0.9) / c.width, (D.h * 0.9) / c.height);
      const o = {
        ...GRUND,
        art: "bild",
        id: neueId(),
        q,
        x: D.b / 2,
        y: D.h / 2,
        b: c.width * s,
        h: c.height * s,
        w: 0,
        sp: false,
      };
      e.o.push(o);
      waehle([o.id]);
      werkzeug("auswahl");
      tat("bild");
    } catch (e) {
      W.melde("Dieses Bild lässt sich nicht öffnen.");
    }
  }

  function uebernimm(d) {
    const vorlagen = D.ebenen.filter(e => e.vor && p0?.start);
    D = F.D = d;
    if (vorlagen.length && !d.ebenen.some(e => e.vor)) D.ebenen.unshift(...vorlagen);
    A = [];
    KN.clear();
    linie = null;
    dreh = null;
    tat("");
    einpassen();
  }

  /* ---------- Aufträge prüfen ---------- */
  const zieleD = {};
  const zielD = k => zieleD[k] || (zieleD[k] = einlesen(VORLAGEN[k]));

  const aehnlich = (a, b, t = 8) => {
    if (!a || !b) return a == b;
    const x = WERKSTATT.rgb(a);
    const y = WERKSTATT.rgb(b);
    return x.every((v, i) => Math.abs(v - y[i]) <= t);
  };

  const nurMeine = () => ({ ...D, ebenen: D.ebenen.filter(e => !e.vor) });

  function alpha(d, b, h, ausschnitt) {
    const c = leinwand(d, b, h, { nurForm: true, ausschnitt });
    const A1 = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    const R = new Float32Array(A1.length / 4);
    for (let i = 0; i < R.length; i++) R[i] = A1[4 * i + 3] / 255;
    return R;
  }

  function deckung(z, frei) {
    const d = nurMeine();
    const t = zielD(z);
    let a, b;
    if (frei) {
      const k = x => {
        const L = x.ebenen.flatMap(e => e.o);
        if (!L.length) return null;
        const q = vereint(L.map(o => mitRand(o)));
        const m = Math.max(q[2] - q[0], q[3] - q[1]) / 2;
        const cx = (q[0] + q[2]) / 2;
        const cy = (q[1] + q[3]) / 2;
        return [cx - m, cy - m, cx + m, cy + m];
      };
      const p = k(d);
      const q = k(t);
      if (!p || !q) return 0;
      a = alpha(d, 160, 160, p);
      b = alpha(t, 160, 160, q);
    } else {
      const h = Math.round((200 * t.h) / t.b);
      a = alpha(d, 200, h);
      b = alpha(t, 200, h);
    }
    let s = 0;
    let v = 0;
    for (let i = 0; i < a.length; i++) {
      s += Math.min(a[i], b[i]);
      v += Math.max(a[i], b[i]);
    }
    return v ? s / v : 0;
  }

  // Größter Abstand zwischen der eigenen Linie und der Linie der Vorlage
  function linienAbstand(z, beide) {
    const L = [nurMeine(), zielD(z)].map(d =>
      d.ebenen
        .flatMap(e => e.o)
        .flatMap(blaetter)
        .filter(o => o.art != "bild")
        .flatMap(o => umriss(o)),
    );
    if (!L[0].length) return 1e9;
    let m = 0;
    for (const [a, b] of beide ? [L, [L[1], L[0]]] : [[L[1], L[0]]]) {
      for (const s of PFADE.segmente(a)) {
        for (let t = 0; t <= 1; t += 0.05) {
          const q = PFADE.P(s.p, t);
          m = Math.max(m, PFADE.naechster(b, q[0], q[1]).d);
        }
      }
    }
    return m;
  }

  function farbgleich(z) {
    const t = zielD(z);
    const h = Math.round((200 * t.h) / t.b);
    const A1 = [nurMeine(), t].map(
      d => leinwand(d, 200, h, { weiss: true }).getContext("2d").getImageData(0, 0, 200, h).data,
    );
    const W1 = leinwand({ ...t, ebenen: [] }, 200, h, { weiss: true })
      .getContext("2d")
      .getImageData(0, 0, 200, h).data;
    let gut = 0;
    let n = 0;
    const nah = (a, b, i) =>
      Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) < 96;
    for (let i = 0; i < A1[0].length; i += 4) {
      if (nah(A1[0], W1, i) && nah(A1[1], W1, i)) continue;
      n++;
      if (nah(A1[0], A1[1], i)) gut++;
    }
    return n ? gut / n : 0;
  }

  function pruefe(b) {
    const L = D.ebenen.filter(e => !e.vor && (!e.zu || b.auchzu)).flatMap(e => e.o);
    const B = L.flatMap(blaetter);
    const nahe = (a, z, t = 1) =>
      z == null || (Array.isArray(z) ? a >= z[0] && a <= z[1] : Math.abs(a - z) <= t);
    if (b.oder) return b.oder.some(pruefe);
    if (b.nicht) return !pruefe(b.nicht);
    if (b.typ) {
      return (
        (b.typ == "gruppe"
          ? L.filter(o => o.o)
          : b.typ == "*"
            ? B
            : B.filter(o => o.art == b.typ || (Array.isArray(b.typ) && b.typ.includes(o.art)))
        ).filter(o => {
          const k = kasten(o);
          const bb = o.b ?? k[2] - k[0];
          const hh = o.h ?? k[3] - k[1];
          return (
            nahe(bb, b.b) &&
            nahe(hh, b.h) &&
            (!b.kreis || Math.abs(bb - hh) < 1.5) &&
            (b.w == null ||
              [0, b.gleich || 360].some(
                v =>
                  Math.abs(((o.w || 0) - b.w + 360 * 2 + v) % (b.gleich || 360)) < 2 ||
                  Math.abs((((o.w || 0) - b.w + 360 * 2) % (b.gleich || 360)) - (b.gleich || 360)) < 2,
              )) &&
            nahe(o.dicke, b.dicke, 0.6) &&
            (b.rand == null ||
              (b.rand === false
                ? !o.rand || !o.dicke
                : b.rand === true
                  ? !!o.rand
                  : aehnlich(o.rand, b.rand))) &&
            (b.fuell == null ||
              (b.fuell === false ? !o.fuell : b.fuell === true ? !!o.fuell : aehnlich(o.fuell, b.fuell))) &&
            nahe(o.n, b.ecken, 0) &&
            (b.vieleck == null || o.innen >= 1 == b.vieleck) &&
            (b.bogenwinkel == null || nahe((o.bis ?? 360) - (o.von || 0), b.bogenwinkel, 2)) &&
            nahe(o.r || 0, b.rund) &&
            (b.biegung == null || Math.abs(o.bogen || 0) >= b.biegung) &&
            (!b.text || (o.text?.trim().length > 1 && o.text != "Text")) &&
            nahe((k[0] + k[2]) / 2, b.mx, 2) &&
            nahe((k[1] + k[3]) / 2, b.my, 2) &&
            (!b.knoten ||
              nahe(
                (o.T || umriss(o)).reduce((s, t) => s + t.k.length, 0),
                b.knoten,
                0,
              )) &&
            (!b.runde || (o.T && o.T.flatMap(t => t.k).filter(q => q.a || q.e).length >= b.runde)) &&
            (b.offen == null || (o.T && o.T.some(t => !t.zu) == b.offen)) &&
            (b.teile == null || o.T?.length == b.teile) &&
            (b.deck == null || nahe(o.deck, b.deck, 0.02))
          );
        }).length >= (b.n || 1)
      );
    }
    if (b.farben) {
      return nahe(
        new Set(B.flatMap(o => [o.fuell, o.dicke ? o.rand : null]).filter(Boolean)).size,
        b.farben,
        0,
      );
    }
    if (b.zoom) return nahe(S.z * 100, b.zoom);
    if (b.objekte != null) return nahe(L.length, b.objekte, 0);
    if (b.ebenen != null) return D.ebenen.filter(e => !e.vor).length >= b.ebenen;
    if (b.ebene) {
      return D.ebenen.some(
        e =>
          !e.vor &&
          (!b.ebene.name || e.name.toLowerCase().includes(b.ebene.name.toLowerCase())) &&
          (b.ebene.zu == null || e.zu == b.ebene.zu) &&
          (b.ebene.deck == null || nahe(e.deck, b.ebene.deck, 0.02)) &&
          (b.ebene.voll == null || e.o.length >= b.ebene.voll) &&
          (b.ebene.sichtbar == null || e.sichtbar == b.ebene.sichtbar),
      );
    }
    if (b.wahl != null) return nahe(A.length, b.wahl, 0);
    if (b.deckung) return deckung(b.deckung, b.frei) >= (b.min || 0.93);
    if (b.nahe) return linienAbstand(b.nahe, b.beide) <= (b.max || 8);
    if (b.bild) return farbgleich(b.bild) >= (b.min || 0.9);
    if (b.reihe) {
      const [u, o] = b.reihe.map(q =>
        B.findIndex(x => x.art == q.typ && (!q.fuell || aehnlich(x.fuell, q.fuell))),
      );
      return u >= 0 && o > u;
    }
    return false;
  }

  /* ---------- Tasten ---------- */
  function taste(e) {
    const c = e.ctrlKey || e.metaKey;
    const s = e.shiftKey;
    const k = e.key;
    const K = k.toLowerCase();
    const tu = f => {
      e.preventDefault();
      f();
    };
    if (c && !e.altKey) {
      const M = {
        z: s ? BEFEHL.vor : BEFEHL.rueck,
        y: BEFEHL.vor,
        d: BEFEHL.doppelt,
        g: s ? BEFEHL.einzeln : BEFEHL.gruppe,
        u: BEFEHL.einzeln,
        a: BEFEHL.alles,
        c: s ? BEFEHL.inpfad : BEFEHL.kopieren,
        v: BEFEHL.einfuegen,
        x: () => {
          BEFEHL.kopieren();
          BEFEHL.loeschen();
        },
        k: s ? BEFEHL.zerlegen : BEFEHL.kombinieren,
        l: BEFEHL.vereinfachen,
        s: DATEI.speichern,
        o: DATEI.oeffnen,
        e: s ? DATEI.exportieren : null,
        "+": BEFEHL.plus,
        "-": BEFEHL.minus,
        _: BEFEHL.minus,
        "*": BEFEHL.schnitt,
        "/": BEFEHL.teilen,
        "^": BEFEHL.xor,
        ö: BEFEHL.drehl,
        ä: BEFEHL.drehr,
        "[": BEFEHL.drehl,
        "]": BEFEHL.drehr,
      };
      if (M[K]) tu(M[K]);
      return;
    }
    if (k == " ") {
      if (!leertaste) {
        leertaste = true;
        zeiger();
      }
      e.preventDefault();
      return;
    }
    if (k == "Escape") {
      if (zug) {
        zug.abbruch?.();
        zug = null;
        return;
      }
      if (linie) {
        linie = null;
        hilfen = [];
        griffe();
        return zeigOptionen();
      }
      if (KN.size) {
        KN.clear();
        griffe();
        return zeigOptionen();
      }
      return waehle([]);
    }
    if (k == "Enter" && linie) return tu(() => kurveFertig(false));
    if ((k == "Backspace" || k == "Delete") && linie) return tu(BEFEHL.rueck);
    if (k == "Delete" || k == "Backspace") return tu(BEFEHL.loeschen);
    if (werk == "knoten" && pfadObj()) {
      if (k == "Insert") return tu(() => knotenTat("einfuegen"));
      const M = { C: "ecke", S: "rund", Y: "symm", L: "gerade", U: "biegen", B: "trennen", J: "verbinden" };
      if (s && M[k]) return tu(() => knotenTat(M[k]));
      if (k == "Tab") {
        e.preventDefault();
        const o = pfadObj();
        const L = o.T.flatMap((t, i) => t.k.map((_, j) => i + "|" + j));
        const i = L.indexOf([...KN][0]);
        KN = new Set([L[(i + (s ? -1 : 1) + L.length) % L.length]]);
        griffe();
        return zeigOptionen();
      }
    }
    if (/^Arrow/.test(k)) {
      const d = (s ? 10 : 1) * (e.altKey ? 0.1 : 1);
      const [x, y] = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[k];
      e.preventDefault();
      if (werk == "knoten" && KN.size && pfadObj()) {
        for (const [i, j] of gewaehlt(pfadObj())) {
          const q = pfadObj().T[i].k[j];
          q.x += x;
          q.y += y;
          for (const g of ["a", "e"]) {
            if (q[g]) q[g] = [q[g][0] + x, q[g][1] + y];
          }
        }
        return tat("knoten:bewegen");
      }
      const L = G();
      if (!L.length) return;
      L.forEach(o => bewege(o, x, y));
      if (dreh) dreh = [dreh[0] + x, dreh[1] + y];
      return tat("verschieben");
    }
    if (e.target.closest?.("button") && k == "Enter") return;
    const T = {
      PageUp: BEFEHL.hoch,
      PageDown: BEFEHL.runter,
      Home: BEFEHL.oben,
      End: BEFEHL.unten,
      "+": () => zoome(1.25),
      "-": () => zoome(0.8),
      1: () => zoome(1 / S.z),
      4: () => {
        const L = alle();
        if (L.length) einpassen(vereint(L.map(o => mitRand(o, 10))));
      },
      5: () => einpassen(),
      h: BEFEHL.spiegelh,
      v: BEFEHL.spiegelv,
      s: () => werkzeug("auswahl"),
      n: () => werkzeug("knoten"),
      r: () => werkzeug("rechteck"),
      e: () => werkzeug("ellipse"),
      "*": () => werkzeug("stern"),
      b: () => werkzeug("kurve"),
      p: () => werkzeug("freihand"),
      t: () => werkzeug("text"),
      d: () => werkzeug("pipette"),
      F1: () => werkzeug("auswahl"),
      F2: () => werkzeug("knoten"),
      "#": () => W.kn.raster.click(),
      "%": () => W.kn.magnet.click(),
    };
    if (T[s && k != "*" && k != "%" ? k : K] || T[K]) tu(T[K]);
  }

  /* ---------- Aufbau ---------- */
  function bau(w) {
    W = w;
    W.kn = {};
    W.neuesMenue("Datei", () => [
      ["Neu …", "", DATEI.neu, "d-neu"],
      ["Öffnen …", "Strg+O", DATEI.oeffnen, "d-oeffnen"],
      ["Bild importieren …", "", DATEI.bild, "d-bild"],
      "-",
      ["Als SVG speichern …", "Strg+S", DATEI.speichern, "d-speichern"],
      ["Als PNG exportieren …", "Strg+Umschalt+E", DATEI.exportieren, "d-export"],
      "-",
      ["Blattgröße …", "", DATEI.blatt, "d-blatt"],
      ...(WERKSTATT.hatStart() || WERKSTATT.p()?.auftraege || WERKSTATT.p()?.pruefung
        ? [["Von vorne anfangen …", "", DATEI.start, "d-start"]]
        : []),
    ]);
    for (const [k, s, n, t] of [
      ["rueck", "rueck", "Rückgängig", "Strg+Z"],
      ["vor", "vor", "Wiederholen", "Strg+Y"],
    ]) {
      const b = (W.kn[k] = knopf({ k, s, name: n, taste: t }));
      b.onclick = BEFEHL[k];
      W.menue.append(b);
    }
    const zb = (k, s, n, t, f) => {
      const b = knopf({ k, s, name: n, taste: t });
      b.onclick = f;
      W.rechts.append(b);
      return b;
    };
    zb("kleiner", "minus", "Verkleinern", "−", () => zoome(0.8));
    W.zoomText = mach('<output class="zoomt">100 %</output>');
    W.rechts.append(W.zoomText);
    zb("groesser", "plus", "Vergrößern", "+", () => zoome(1.25));
    zb("ganz", "blatt", "Ganzes Blatt zeigen", "5", () => einpassen());
    W.optInhalt = mach('<div class="optinhalt"></div>');
    W.opt.append(W.optInhalt);
    const schalter = mach('<div class="schalter"></div>');
    W.opt.append(schalter);
    for (const [k, n, an] of [
      ["raster", "Raster", () => (rasterAn = !rasterAn)],
      ["magnet", "Magnet", () => (magnetAn = !magnetAn)],
    ]) {
      const b = (W.kn[k] = knopf({
        k,
        s: k,
        name: k == "raster" ? "Raster zeigen und daran ausrichten" : "An Kanten und Mitten einrasten",
        taste: k == "raster" ? "#" : "%",
        text: n,
      }));
      b.setAttribute("aria-pressed", true);
      b.onclick = () => {
        b.setAttribute("aria-pressed", an());
        sicht();
      };
      schalter.append(b);
    }
    for (const [k, x] of Object.entries(WERK)) {
      const b = knopf({ k, s: x.s, name: x.name, taste: x.taste, text: x.name });
      b.onclick = () => {
        werkzeug(k);
        W.e.focus({ preventScroll: true });
      };
      W.werkzeuge.append(b);
    }
    svg = document.createElementNS(NS, "svg");
    svg.classList.add("flaeche");
    svg.innerHTML =
      '<g class="welt"><rect class="blatt"/><path class="raster"/><g class="lagen"></g></g><g class="ober"></g>';
    W.buehne.prepend(svg);
    welt = svg.querySelector(".welt");
    blatt = svg.querySelector(".blatt");
    gitter = svg.querySelector(".raster");
    lagen = svg.querySelector(".lagen");
    ober = svg.querySelector(".ober");
    W.neuerReiter("farbe", "Farbe", bauFarbe());
    W.neuerReiter("anordnen", "Anordnen", bauAnordnen());
    W.neuerReiter("pfad", "Pfad", bauPfad());
    W.neuerReiter("ebenen", "Ebenen", bauEbenen());
    W.neuerReiter("code", "Code", bauCode());
    // Maus, Stift und Finger
    const finger = new Map();
    let letzter = { t: 0 };
    let zweiter = false;
    svg.addEventListener("pointerdown", e => {
      if (e.target.closest("dialog")) return;
      if (!W.e.contains(document.activeElement) || document.activeElement != W.e) {
        document.activeElement?.blur?.();
        W.e.focus({ preventScroll: true });
      }
      W.menuesZu();
      finger.set(e.pointerId, [e.clientX, e.clientY]);
      try {
        svg.setPointerCapture(e.pointerId);
      } catch (x) {}
      if (e.pointerType == "touch" && finger.size == 2) {
        zug?.abbruch?.();
        const Q = () => {
          const [a, b] = [...finger.values()];
          return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1])];
        };
        let v = Q();
        zug = {
          bewege() {
            const n = Q();
            const r = W.buehne.getBoundingClientRect();
            S.x += n[0] - v[0];
            S.y += n[1] - v[1];
            zoome(n[2] / (v[2] || 1), n[0] - r.left, n[1] - r.top);
            v = n;
          },
          zwei: true,
        };
        return;
      }
      if (finger.size > 1) return;
      if (e.button == 1 || leertaste) {
        e.preventDefault();
        zug = schieben(e);
        return;
      }
      if (e.button) return;
      const p = punkt(e);
      const dop =
        e.timeStamp - letzter.t < 380 &&
        Math.hypot(e.clientX - letzter.x, e.clientY - letzter.y) < (e.pointerType == "mouse" ? 6 : 20);
      zweiter = dop && letzter.werk == werk;
      letzter = { t: dop ? 0 : e.timeStamp, x: e.clientX, y: e.clientY, werk };
      zug = WERK[werk].ab(p, e) || null;
    });
    svg.addEventListener("pointermove", e => {
      W.echteTasten(e);
      if (finger.has(e.pointerId)) finger.set(e.pointerId, [e.clientX, e.clientY]);
      const p = punkt(e);
      if (zug) {
        zug.bewege?.(p, e);
        return;
      }
      if (e.pointerType != "touch") {
        WERK[werk].ueber?.(p, e);
        if (werk == "auswahl" || werk == "knoten") {
          const g = nahGriff([...griffListe(), ...sonderListe()], e);
          svg.style.cursor = leertaste
            ? "grab"
            : g
              ? g.art == "dreh"
                ? "grab"
                : "pointer"
              : document.elementFromPoint(e.clientX, e.clientY)?.dataset?.id
                ? "move"
                : "default";
        }
      }
    });
    const hoch = e => {
      const war = finger.size;
      finger.delete(e.pointerId);
      if (zug?.zwei) {
        if (!finger.size) zug = null;
        return;
      }
      if (war > 1 && !zug) return;
      const z = zug;
      zug = null;
      if (z) {
        if (e.type == "pointercancel") {
          z.abbruch?.();
        } else {
          z.ende?.(punkt(e), e);
        }
        griffe();
      }
      if (zweiter && e.type == "pointerup" && Math.hypot(e.clientX - letzter.x, e.clientY - letzter.y) < 6) {
        WERK[werk].doppelt?.(punkt(e), e);
      }
      zweiter = false;
    };
    svg.addEventListener("pointerup", hoch);
    svg.addEventListener("pointercancel", hoch);
    W.buehne.addEventListener(
      "wheel",
      e => {
        e.preventDefault();
        const [x, y] = ort(e);
        if (e.ctrlKey || e.metaKey) {
          zoome(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0022)), x, y);
        } else {
          const f = e.deltaMode ? 20 : 1;
          S.x -= (e.shiftKey ? e.deltaY : e.deltaX) * f;
          S.y -= (e.shiftKey ? 0 : e.deltaY) * f;
          seitlich = false;
          sicht();
        }
      },
      { passive: false },
    );
    W.buehne.addEventListener("dragover", e => e.preventDefault());
    W.buehne.addEventListener("drop", e => {
      e.preventDefault();
      const f = !WERKSTATT.p()?.pruefung && e.dataTransfer.files[0];
      if (f && /^image\/(png|jpe?g|gif|webp)/.test(f.type) && aktFrei()) bildRein(f);
    });
    addEventListener("paste", e => {
      if (!W.e.isConnected || WERKSTATT.p()?.pruefung || e.target.closest?.("input")) return;
      const f = [...(e.clipboardData?.files || [])].find(f => /^image\//.test(f.type));
      if (f && aktFrei()) bildRein(f);
    });
    new ResizeObserver(() => {
      if (seitlich && D && W.e.isConnected) {
        einpassen();
      } else if (D) {
        griffe();
      }
    }).observe(W.buehne);
  }

  return WERKSTATT.programm({
    art: "vektor",
    titel: "Vektorwerkstatt",
    bau,
    async neu(start, p) {
      const d = einlesen(typeof start == "string" ? VORLAGEN[start] : start || { b: 800, h: 600 });
      await wartet(d);
      const s = JSON.stringify(d);
      return { D: d, v: [s], n: 0, raster: p?.raster };
    },
    async oeffne(f, p) {
      F = f;
      D = f.D;
      p0 = p;
      A = [];
      KN.clear();
      linie = null;
      dreh = null;
      hilfen = [];
      zug = null;
      leertaste = false;
      EL.clear();
      lagen.replaceChildren();
      if (p.raster != null) {
        rasterAn = !!p.raster;
        if (p.raster) rasterWeite = +p.raster > 1 ? +p.raster : 10;
      }
      W.kn.raster.setAttribute("aria-pressed", rasterAn);
      dname = p.dateiname || "zeichnung";
      if (p.stil) Object.assign(stil, GRUND, p.stil);
      ziel = "fuell";
      optArt = "";
      W.strg = W.shift = false;
      W.zeigTasten();
      werk = "";
      werkzeug(p.werkzeug || "auswahl");
      W.zeigReiter(p.reiter || "farbe");
      seitlich = true;
      male();
      zeig();
      requestAnimationFrame(() => einpassen());
      einpassen();
    },
    reiter(k) {
      if (!D) return;
      if (k == "ebenen") zeigEbenen();
      if (k == "code") zeigCode();
      WERKSTATT.tat("reiter:" + k);
    },
    schliesse() {
      if (linie) kurveFertig(false, true);
      zug = null;
    },
    taste,
    tasteHoch(e) {
      if (e.key == " ") {
        leertaste = false;
        zeiger();
      }
    },
    pruefe,
    malZiel(z, c) {
      const t = zielD(z);
      const m = Math.min(2, (2 * 230) / t.b, (2 * 170) / t.h);
      wartet(t).then(() => {
        const q = leinwand(t, t.b * m, t.h * m, { weiss: true });
        c.width = q.width;
        c.height = q.height;
        c.style.width = q.width / 2 + "px";
        c.getContext("2d").drawImage(q, 0, 0);
      });
    },
    vorschau: () => leinwand(D, 480, (480 * D.h) / D.b, { weiss: true }),
    // für Tests und zum Erzeugen der Bilder
    innen: () => ({ D, A, S, KN, F, werk, stil }),
    leinwand: (k, b, o) => {
      const t = typeof k == "string" ? zielD(k) : k;
      return wartet(t).then(() => leinwand(t, b, (b * t.h) / t.b, o));
    },
    svg: k => svgDatei(k ? zielD(k) : D),
    lies: liesSvg,
    // Die offene Zeichnung als Daten, so wie einlesen sie liest (für den Leistungsnachweis)
    alsVorlage: () => JSON.parse(JSON.stringify(D)),
    deckung,
    farbgleich,
    linienAbstand,
    einlesen,
    umriss,
    BEFEHL,
    textPfad(o) {
      const t = textform(o);
      return { d: PFADE.d(t.T), b: t.b, h: t.h };
    },
    waehle: L => waehle(L),
  });
})();

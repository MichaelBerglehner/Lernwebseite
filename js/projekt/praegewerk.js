/* Das Prägewerk (Modul 2.8.5): Aus einer Zeichnung oder einem Wort wird ein Körper für den 3D-Drucker. So können auch
   Klassen drucken, die Onshape nicht kennen. Gerechnet wird in relief.js, gemalt in js/modell. Das Bild bleibt im
   Browser.

   PRAEGEWERK(el, { art, fertig })   Bedienung im Element el. art: womit es losgeht, siehe ARTEN
                                     fertig: wird nach dem Speichern aufgerufen
   PRAEGEWERK.auf()                  in einem großen Fenster */
const PRAEGEWERK = (() => {
  /* formen     erlaubte Umrisse, der erste ist voreingestellt. kontur folgt dem Bild.
     g          Größe in mm: [von, bis, Anfang], z: Dicke der Platte, h: Höhe des Motivs
     oese       Durchmesser des Lochs, band: Schlitz für ein Medaillenband
     rand       erhabener Rand in mm, fuss: Steckfuß, griff: Griff zum Ankleben
     spiegel    Motiv spiegelverkehrt, aus: Motiv wird ausgeschnitten */
  const ARTEN = {
    anhaenger: {
      n: "Anhänger",
      formen: ["kontur", "rund", "eckig", "sechseck"],
      g: [25, 80, 42],
      z: 2.4,
      h: 1.2,
      oese: 4,
    },
    medaille: {
      n: "Medaille",
      formen: ["rund", "sechseck"],
      g: [35, 60, 55],
      z: 2.4,
      h: 1.2,
      band: [21, 3.4],
      rand: 2,
    },
    spielfigur: { n: "Spielfigur", formen: ["kontur"], g: [18, 45, 30], z: 3, h: 0.8, fuss: true },
    spielstein: {
      n: "Spielstein",
      formen: ["rund", "sechseck", "eckig"],
      g: [16, 45, 25],
      z: 3,
      h: 0.8,
      rand: 1.2,
    },
    schild: { n: "Schild", formen: ["eckig", "rund", "kontur"], g: [40, 160, 90], z: 2.4, h: 1.2 },
    stempel: {
      n: "Stempel",
      formen: ["eckig", "rund"],
      g: [20, 70, 38],
      z: 3,
      h: 2.2,
      spiegel: true,
      griff: true,
    },
    schablone: { n: "Schablone", formen: ["eckig", "rund"], g: [50, 160, 90], z: 1.2, h: 0, aus: true },
  };
  const FORMEN = { kontur: "Umriss folgt", rund: "Rund", eckig: "Eckig", sechseck: "Sechseck" };
  const LUFT = 0.3; // so viel Spiel braucht ein Zapfen in seinem Loch

  // Motive zum Ausprobieren, schwarz auf weiß in einem Feld 100 × 100
  const PROBE = {
    Stern: c => {
      for (let i = 0; i < 10; i++) {
        const [w, r] = [-Math.PI / 2 + (i * Math.PI) / 5, i % 2 ? 19 : 46];
        c[i ? "lineTo" : "moveTo"](50 + r * Math.cos(w), 52 + r * Math.sin(w));
      }
      c.closePath();
    },
    Pfote: c => {
      c.ellipse(50, 66, 25, 20, 0, 0, 7);
      for (const [x, y, w] of [
        [19, 45, -0.4],
        [38, 25, -0.12],
        [62, 25, 0.12],
        [81, 45, 0.4],
      ]) {
        c.moveTo(x + 9, y);
        c.ellipse(x, y, 9.5, 13, w, 0, 7);
      }
    },
    Berg: c => {
      c.moveTo(4, 86);
      c.lineTo(36, 26);
      c.lineTo(52, 54);
      c.lineTo(63, 38);
      c.lineTo(96, 86);
      c.closePath();
      c.moveTo(88, 22);
      c.arc(78, 22, 10, 0, 7);
    },
    Blitz: c =>
      [
        [62, 4],
        [22, 56],
        [46, 56],
        [36, 96],
        [80, 40],
        [54, 40],
      ].forEach((p, i) => c[i ? "lineTo" : "moveTo"](...p)),
  };
  const leinwand = (b, h) => Object.assign(document.createElement("canvas"), { width: b, height: h });

  /* ---------- Motiv vorbereiten: Graubild mit dunklem Motiv, dazu die Grenzen ---------- */
  const GROSS = 640;
  function grau(zeichne, b, h) {
    const k = GROSS / Math.max(b, h);
    const c = leinwand(Math.max(8, Math.round(b * k)), Math.max(8, Math.round(h * k)));
    const x = c.getContext("2d", { willReadFrequently: true });
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.scale(k, k);
    zeichne(x);
    const D = x.getImageData(0, 0, c.width, c.height).data;
    const G = new Float32Array(c.width * c.height);
    for (let i = 0; i < G.length; i++) G[i] = D[4 * i] * 0.3 + D[4 * i + 1] * 0.59 + D[4 * i + 2] * 0.11;
    return { b: c.width, h: c.height, G };
  }
  // Foto von einem Blatt: Schatten und graues Papier herausrechnen. Verglichen wird mit der Umgebung.
  function papier({ b, h, G }) {
    const r = Math.round(Math.max(b, h) * 0.06);
    const S = new Float64Array((b + 1) * (h + 1));
    for (let y = 0; y < h; y++)
      for (let x = 0, z = 0; x < b; x++) {
        z += G[y * b + x];
        S[(y + 1) * (b + 1) + x + 1] = S[y * (b + 1) + x + 1] + z;
      }
    const N = new Float32Array(G.length);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < b; x++) {
        const [a, c, d, e] = [
          Math.max(0, x - r),
          Math.min(b, x + r + 1),
          Math.max(0, y - r),
          Math.min(h, y + r + 1),
        ];
        const m =
          (S[e * (b + 1) + c] - S[d * (b + 1) + c] - S[e * (b + 1) + a] + S[d * (b + 1) + a]) /
          ((c - a) * (e - d));
        N[y * b + x] = Math.min(255, Math.max(0, 128 + (G[y * b + x] / Math.max(m, 1) - 0.86) * 640));
      }
    return { b, h, G: N };
  }
  // Grenze zwischen hell und dunkel, die beide Gruppen am besten trennt (Verfahren von Otsu)
  function schwelle({ G }) {
    const H = new Float64Array(256);
    for (const g of G) H[g | 0]++;
    let [n0, s0, best, t] = [0, 0, -1, 128];
    const [n, s] = H.reduce(([a, b], z, i) => [a + z, b + z * i], [0, 0]);
    for (let i = 0; i < 255; i++) {
      n0 += H[i];
      s0 += H[i] * i;
      if (!n0 || n0 == n) continue;
      const w = n0 * (n - n0) * (s0 / n0 - (s - s0) / (n - n0)) ** 2;
      if (w > best) [best, t] = [w, i + 0.5];
    }
    return Math.min(215, Math.max(40, t));
  }
  function grenzen({ b, h, G }, t, um) {
    let [x0, x1, y0, y1] = [b, -1, h, -1];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < b; x++)
        if (G[y * b + x] < t != um) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
    return x1 < 0 ? null : [x0, y0, x1 + 1, y1 + 1];
  }

  /* ---------- Aus Motiv und Einstellungen wird ein Körper ---------- */
  function rechne(s) {
    const A = ARTEN[s.art];
    const q0 = s.motiv;
    const t = s.schwelle;
    const kasten = q0 && grenzen(q0, t, s.um);
    if (!kasten)
      return {
        fehler: "Auf diesem Bild finde ich kein Motiv. Verschiebt den Regler oder tauscht Hell und Dunkel.",
      };
    const [bx, by] = [kasten[2] - kasten[0], kasten[3] - kasten[1]];
    const G = s.groesse;
    const rand = A.rand || 0;
    const frei = s.form == "kontur" ? 0 : rand + (A.aus ? 6 : A.spiegel ? 1 : 2);
    // So groß wird das Motiv (mm)
    let [mb, mh] = [0, 0];
    let [pb, ph] = [G, G];
    const passe = (b, h) => {
      const k = Math.min(b / bx, h / by);
      [mb, mh] = [bx * k, by * k];
    };
    const kr = s.form == "kontur" ? 2.6 : 0;
    if (s.form == "kontur") {
      passe(G - 2 * kr, G - 2 * kr);
      [pb, ph] = [mb + 2 * kr, mh + 2 * kr];
    } else if (s.form == "eckig") {
      ph = Math.min(G, Math.max(G * 0.3, ((G - 2 * frei) * by) / bx + 2 * frei));
      passe(G - 2 * frei, ph - 2 * frei);
    } else {
      const r = G / 2 - frei - (s.form == "sechseck" ? G * 0.05 : 0);
      const k = r / (Math.hypot(bx, by) / 2);
      // Runde Motive dürfen größer werden, als ihr Rechteck in den Kreis passt
      [mb, mh] = [bx * k * 1.12, by * k * 1.12];
    }
    const oben = A.band ? 12 : A.oese ? A.oese + 6 : 0;
    const unten = A.fuss ? 9 : 0;
    const mm = Math.max(0.18, Math.max(pb, ph) / 430);
    const R = RELIEF.raster(pb + 6, ph + 2 * Math.max(oben, unten) + 6, mm);
    // Das Motiv auf das Raster übertragen: jeder Rasterpunkt ist der Mittelwert der Bildpunkte darunter
    const skala = bx / mb;
    const box = Math.max(0.5, (skala * mm) / 2);
    const roh = RELIEF.feld(R, (x, y) => {
      const u = (s.spiegel ? -x : x) * skala + (kasten[0] + kasten[2]) / 2;
      const v = -y * skala + (kasten[1] + kasten[3]) / 2;
      if (
        u < kasten[0] - 2 * box ||
        u > kasten[2] + 2 * box ||
        v < kasten[1] - 2 * box ||
        v > kasten[3] + 2 * box
      )
        return -1;
      let [sum, n] = [0, 0];
      const [a, b, c, d] = [Math.floor(u - box), Math.ceil(u + box), Math.floor(v - box), Math.ceil(v + box)];
      for (let j = c; j < d; j++)
        for (let i = a; i < b; i++) {
          const w = i < 0 || j < 0 || i >= q0.b || j >= q0.h ? (s.um ? 0 : 255) : q0.G[j * q0.b + i];
          sum += w;
          n++;
        }
      const g = (t - sum / n) / 255;
      return s.um ? -g : g;
    });
    let F = weich(R, roh);
    if (s.dicker > 0) F = RELIEF.breiter(RELIEF.abstand(R, F), s.dicker);

    /* Umriss der Platte */
    const { FORM, feld, oder, und, ohne, breiter, abstand, linien } = RELIEF;
    let P;
    if (s.form == "kontur") P = breiter(abstand(R, fuelle(R, breiter(abstand(R, F), kr))), 0);
    else
      P = feld(
        R,
        s.form == "rund"
          ? FORM.kreis(G / 2)
          : s.form == "sechseck"
            ? FORM.vieleck(G / 2, 6, Math.PI / 2)
            : FORM.rechteck(pb, ph, Math.min(5, ph / 5)),
      );
    const innen = rand ? breiter(P, -rand) : null;
    let M = und(F, breiter(innen || P, A.aus ? -4 : -0.8));

    /* Öse, Schlitz, Zapfen */
    const kante = (wo, x) => {
      // Wo liegt bei x der oberste (wo = 1) oder unterste (wo = -1) Punkt der Platte?
      const i = Math.round((x - R.x0) / R.q);
      for (let n = 0; n < R.ny; n++) {
        const j = wo > 0 ? R.ny - 1 - n : n;
        if (P[j * R.nx + i] > 0) return R.y0 + j * R.q;
      }
      return null;
    };
    const fund = wo => {
      let best = null;
      for (let x = -pb / 2; x <= pb / 2; x += 0.5) {
        const y = kante(wo, x);
        // In der Mitte ist es am schönsten, außer dort ist eine Lücke
        if (y != null && (!best || wo * y - Math.abs(x) * 0.8 > best[2]))
          best = [x, y, wo * y - Math.abs(x) * 0.8];
      }
      return best || [0, 0];
    };
    if (A.oese) {
      const [x, y] = fund(1);
      const [r, m] = [A.oese / 2, y + A.oese / 2 - 0.4];
      P = oder(P, feld(R, FORM.kreis(r + 2.2, x, m)));
      P = ohne(P, feld(R, FORM.kreis(r, x, m)));
      M = und(
        M,
        feld(R, (a, b) => Math.hypot(a - x, b - m) - r - 1.4),
      );
    }
    if (A.band) {
      const [b, h] = A.band;
      const y = G / 2 + h / 2 + 0.6;
      P = oder(P, feld(R, FORM.rechteck(b + 7, h + 9, 3, 0, y - 1.4)));
      P = ohne(P, feld(R, FORM.rechteck(b, h, 1.2, 0, y)));
    }
    let zapfen = 0;
    if (A.fuss) {
      const [x, y] = fund(-1);
      zapfen = Math.min(14, Math.max(8, pb * 0.42));
      P = oder(P, feld(R, FORM.rechteck(zapfen, 4.4 + 5, 0, x, y - 4.4 + 4.7)));
    }

    /* Prüfen und bauen */
    const LP = linien(R, P, 1);
    const hinweise = [];
    let rot = null;
    const teile = [];
    if (A.aus) {
      const S = linien(R, ohne(P, M), 0.6);
      const st = RELIEF.stuecke(S);
      const gross = Math.max(...st.map(x => x.f));
      const lose = st.filter(x => x.f < gross);
      if (lose.length)
        hinweise.push(
          `<b class="rot">${lose.length == 1 ? "Ein Stück fällt" : lose.length + " Stücke fallen"} heraus</b>, zum Beispiel die Mitte vom O. Zeichnet einen Steg nach außen.`,
        );
      teile.push({ art: "glatt", platte: S, z2: A.z });
      rot = lose.map(x => x.aussen);
    } else {
      const LM = linien(R, M, 0.4);
      if (!LM.length)
        return { fehler: "Vom Motiv ist nichts übrig. Macht es größer oder die Linien dicker." };
      const D = RELIEF.duenn(R, M, 0.8);
      const alles = M.reduce((n, m) => n + (m > 0), 0) * R.q * R.q;
      if (D.mm2 > Math.max(1.2, alles * 0.012)) {
        hinweise.push(
          '<b class="rot">Rote Stellen</b> sind dünner als 0,8 mm. Der Drucker lässt sie weg. Schiebt „Linien dicker“ nach rechts.',
        );
        rot = D.M;
      }
      teile.push({
        art: "auf",
        platte: LP,
        motiv: LM,
        innen: innen ? linien(R, innen, 1) : null,
        z1: A.z,
        z2: A.z + s.hoehe,
      });
    }
    const [gx, gy] = [0, 1].map(i => {
      const W = LP.flatMap(L => L.map(p => p[i]));
      return [Math.min(...W), Math.max(...W)];
    });
    if (A.fuss) {
      const r = Math.max(9, zapfen * 0.5 + 4);
      const Q = RELIEF.raster(2 * r + 2, 2 * r + 2, 0.18);
      const fuss = ohne(feld(Q, FORM.kreis(r)), feld(Q, FORM.rechteck(zapfen + LUFT, A.z + LUFT, 0)));
      teile.push({ art: "glatt", platte: linien(Q, fuss, 1), z2: 4.4, weg: [gx[1] + r + 4, gy[0] + r] });
    }
    if (A.griff) {
      const Q = RELIEF.raster(24, 24, 0.2);
      teile.push({
        art: "glatt",
        platte: linien(Q, feld(Q, FORM.kreis(10)), 1),
        z2: 20,
        weg: [gx[1] + 14, 0],
      });
    }
    const flaechen = RELIEF.koerper(teile);
    return { flaechen, hinweise, rot, R, hoch: A.aus ? A.z : A.z + s.hoehe };
  }
  // Leicht glätten, damit keine Treppen entstehen
  function weich(R, F) {
    const [N, n] = [new Float32Array(F.length).fill(-1), R.nx];
    for (let j = 1; j < R.ny - 1; j++)
      for (let i = 1; i < n - 1; i++) {
        const k = j * n + i;
        N[k] =
          (4 * F[k] +
            2 * (F[k - 1] + F[k + 1] + F[k - n] + F[k + n]) +
            F[k - n - 1] +
            F[k - n + 1] +
            F[k + n - 1] +
            F[k + n + 1]) /
          16;
      }
    return N;
  }
  // Löcher im Umriss schließen: Von außen alles fluten, der Rest gehört zur Platte
  function fuelle(R, F) {
    const A = new Uint8Array(F.length);
    const S = [0];
    A[0] = 1;
    while (S.length) {
      const k = S.pop();
      const i = k % R.nx;
      for (const [m, ok] of [
        [k - 1, i > 0],
        [k + 1, i < R.nx - 1],
        [k - R.nx, k >= R.nx],
        [k + R.nx, k + R.nx < F.length],
      ])
        if (ok && !A[m] && F[m] <= 0) {
          A[m] = 1;
          S.push(m);
        }
    }
    return F.map((f, k) => (A[k] ? Math.min(f, -1e-4) : Math.max(f, 1e-4)));
  }

  /* ---------- Bedienung ---------- */
  function werk(el, o = {}) {
    const s = {
      art: o.art || "anhaenger",
      um: false,
      foto: false,
      dicker: 0,
      schwelle: 128,
      text: "",
      probe: "Pfote",
      bild: null,
      name: "Pfote",
    };
    el.classList.add("pw");
    el.innerHTML = `<div class="pw-links"><section><h4>1. Euer Motiv</h4><div class="pw-motiv"><label class="pw-datei"><input type="file" accept="image/*,.svg" aria-label="Bild öffnen"><b>Bild öffnen</b></label><input type="text" class="pw-text" maxlength="14" placeholder="oder ein Wort" aria-label="Ein Wort als Motiv"></div><div class="pw-proben" role="group" aria-label="Motive zum Ausprobieren">${Object.keys(
      PROBE,
    )
      .map(
        p =>
          `<button type="button" data-probe="${p}" title="${p}"><canvas width="60" height="60"></canvas></button>`,
      )
      .join(
        "",
      )}</div></section><section><h4>2. Was soll es werden?</h4><div class="pw-arten">${Object.entries(ARTEN)
      .map(([k, a]) => `<button type="button" data-art="${k}">${a.n}</button>`)
      .join(
        "",
      )}</div><div class="pw-formen" role="group" aria-label="Umriss"></div></section><section class="pw-regler"><h4>3. Einstellen</h4></section></div><div class="pw-rechts"><div class="pw-bild"></div><p class="pw-werte" role="status"></p><div class="pw-knoepfe"><button type="button" class="stl">Als STL speichern</button>${typeof MAPPE != "undefined" ? '<button type="button" class="hell mappe">In die Projektmappe eintragen</button>' : ""}</div></div>`;
    const q = x => el.querySelector(x);
    let ergebnis = null;
    const f = FENSTER(q(".pw-bild"), {
      raum: [
        [-20, 20],
        [-20, 20],
        [0, 6],
      ],
      blick: { dreh: 22, kipp: 52 },
      wuerfel: false,
      spinne: false,
      name: "Euer Teil",
      farben: ["#35a7d8", "#ffd21f"],
      malfarbe: a => a.s.i,
      danach: rotmalen,
    });
    // Stellen, die nicht gedruckt werden oder herausfallen, rot übermalen
    function rotmalen(x, P) {
      const E = ergebnis;
      if (!E?.rot) return;
      x.fillStyle = "rgba(226,36,28,.82)";
      if (Array.isArray(E.rot)) {
        for (const L of E.rot) {
          x.beginPath();
          L.forEach((p, i) => x[i ? "lineTo" : "moveTo"](...P([...p, E.hoch]).slice(0, 2)));
          x.fill();
        }
        return;
      }
      const { nx, q: w, x0, y0 } = E.R;
      const a = P([0, 0, E.hoch]);
      const b = P([w, 0, E.hoch]);
      const d = Math.max(2.2, Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.7);
      E.rot.forEach((r, k) => {
        if (!r) return;
        const [u, v] = P([x0 + (k % nx) * w, y0 + ((k / nx) | 0) * w, E.hoch]);
        x.fillRect(u - d / 2, v - d / 2, d, d);
      });
    }

    const male = () => {
      const E = (ergebnis = rechne(s));
      const w = q(".pw-werte");
      q(".stl").disabled = !!E.fehler;
      if (q(".mappe")) q(".mappe").disabled = !!E.fehler;
      if (E.fehler) {
        w.className = "pw-werte nein";
        w.innerHTML = E.fehler;
        return f.zeig({ modell: { flaechen: [] } });
      }
      const g = BAUEN.grenzen(E);
      f.zeig({ modell: E, raum: g });
      const gr = Math.max(1, Math.round(PRUEFEN.faden(BAUEN.volumen(E)).gramm * 0.85));
      E.masse = g.map(([a, b]) => PRUEFEN.komma(b - a, 0)).join(" × ");
      E.gramm = gr;
      w.className = "pw-werte" + (E.hinweise.length ? " achtung" : "");
      w.innerHTML = `${E.masse} mm, etwa ${gr} g.${E.hinweise.length ? " " + E.hinweise.join(" ") : ARTEN[s.art].spiegel ? " Der Stempel ist absichtlich spiegelverkehrt." : ""}`;
    };
    let warte = 0;
    const spaeter = () => {
      clearTimeout(warte);
      warte = setTimeout(male, 60);
    };

    // Motiv neu aufbauen: Bild vor Wort vor Probe
    async function motiv() {
      if (s.bild) {
        const b = grau(x => x.drawImage(s.bild, 0, 0, s.bild.breit, s.bild.hoch), s.bild.breit, s.bild.hoch);
        s.motiv = s.foto ? papier(b) : b;
        s.schwelle = s.foto ? 128 : schwelle(s.motiv);
      } else if (s.text) {
        const schrift = "700 100px Poppins, sans-serif";
        await document.fonts?.load(schrift, s.text).catch(() => {});
        const m = leinwand(1, 1).getContext("2d");
        m.font = schrift;
        const b = m.measureText(s.text).width + 20;
        s.motiv = grau(
          x => {
            x.font = schrift;
            x.fillStyle = "#000";
            x.textBaseline = "alphabetic";
            x.fillText(s.text, 10, 112);
          },
          b,
          150,
        );
        s.schwelle = 128;
      } else {
        s.motiv = grau(
          x => {
            x.fillStyle = "#000";
            x.beginPath();
            PROBE[s.probe](x);
            x.fill();
          },
          100,
          100,
        );
        s.schwelle = 128;
      }
      regler();
      male();
    }

    function wahl() {
      const A = ARTEN[s.art];
      el.querySelectorAll("[data-art]").forEach(b => b.setAttribute("aria-pressed", b.dataset.art == s.art));
      el.querySelectorAll("[data-probe]").forEach(b =>
        b.setAttribute("aria-pressed", !s.bild && !s.text && b.dataset.probe == s.probe),
      );
      q(".pw-formen").innerHTML =
        A.formen.length > 1
          ? A.formen
              .map(
                k =>
                  `<button type="button" data-form="${k}" aria-pressed="${k == s.form}">${FORMEN[k]}</button>`,
              )
              .join("")
          : "";
      el.querySelectorAll("[data-form]").forEach(
        b =>
          (b.onclick = () => {
            s.form = b.dataset.form;
            wahl();
            male();
          }),
      );
      regler();
    }
    function nimmArt(k) {
      s.art = k;
      const A = ARTEN[k];
      s.form = A.formen[0];
      s.groesse = A.g[2];
      s.hoehe = A.h;
      s.spiegel = !!A.spiegel;
      wahl();
    }
    function regler() {
      const A = ARTEN[s.art];
      const r = (k, t, a, b, d, e) =>
        `<label><span>${t}</span><input type="range" data-r="${k}" min="${a}" max="${b}" step="${d}" value="${s[k]}"><output>${String(s[k]).replace(".", ",")}${e}</output></label>`;
      const h = (k, t) =>
        `<label class="pw-haken"><input type="checkbox" data-r="${k}"${s[k] ? " checked" : ""}>${t}</label>`;
      q(".pw-regler").innerHTML =
        `<h4>3. Einstellen</h4>${r("groesse", "Größe", A.g[0], A.g[1], 1, " mm")}${r("dicker", "Linien dicker", 0, 1.5, 0.1, " mm")}${s.bild && !s.foto ? r("schwelle", "Hell oder dunkel?", 10, 245, 1, "") : ""}${h("um", "Hell und dunkel tauschen")}${s.bild ? h("foto", "Foto von einer Zeichnung auf Papier") : ""}`;
      s.schwelle = Math.round(s.schwelle);
      el.querySelectorAll("[data-r]").forEach(
        i =>
          (i.oninput = () => {
            const k = i.dataset.r;
            s[k] = i.type == "checkbox" ? i.checked : +i.value;
            if (i.type == "range")
              i.nextElementSibling.textContent =
                String(s[k]).replace(".", ",") + (k == "schwelle" ? "" : " mm");
            if (k == "foto") motiv();
            else spaeter();
          }),
      );
    }

    async function oeffne(datei) {
      if (!datei) return;
      const w = q(".pw-werte");
      try {
        const b = new Image();
        b.src = URL.createObjectURL(datei);
        await b.decode();
        // Manche SVG-Dateien nennen keine Größe
        b.breit = b.naturalWidth || 600;
        b.hoch = b.naturalHeight || 600;
        s.bild = b;
        s.name = datei.name.replace(/\.[^.]*$/, "");
        s.text = q(".pw-text").value = "";
        s.foto = /jpe?g|heic/i.test(datei.type) && Math.max(b.breit, b.hoch) > 1500;
        s.um = false;
        s.dicker = 0;
        await motiv();
        wahl();
      } catch (e) {
        w.className = "pw-werte nein";
        w.textContent = "Dieses Bild lässt sich nicht öffnen. Nehmt SVG, PNG oder JPG.";
      }
    }
    q(".pw-datei input").onchange = e => {
      oeffne(e.target.files[0]);
      e.target.value = "";
    };
    for (const [e, an] of [
      ["dragenter", 1],
      ["dragover", 1],
      ["dragleave", 0],
      ["drop", 0],
    ])
      el.addEventListener(e, x => {
        if (!x.dataTransfer?.types.includes("Files")) return;
        x.preventDefault();
        q(".pw-datei").classList.toggle("drauf", !!an);
        if (e == "drop") oeffne(x.dataTransfer.files[0]);
      });
    q(".pw-text").oninput = e => {
      s.text = e.target.value.trim();
      s.bild = null;
      s.name = s.text || s.probe;
      clearTimeout(warte);
      warte = setTimeout(async () => (await motiv(), wahl()), 200);
    };
    el.querySelectorAll("[data-probe]").forEach(b => {
      const x = b.querySelector("canvas").getContext("2d");
      x.scale(0.6, 0.6);
      x.fillStyle = "#11181b";
      x.beginPath();
      PROBE[b.dataset.probe](x);
      x.fill();
      b.onclick = () => {
        s.probe = s.name = b.dataset.probe;
        s.bild = null;
        s.text = q(".pw-text").value = "";
        s.um = false;
        motiv().then(wahl);
      };
    });
    el.querySelectorAll("[data-art]").forEach(b => (b.onclick = () => (nimmArt(b.dataset.art), male())));
    const name = () =>
      `${ARTEN[s.art].n} ${s.name}`
        .replace(/[^\p{L}\p{N} _-]+/gu, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 40);
    q(".stl").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob([STL.schreib(ergebnis.flaechen, "Praegewerk")], { type: "model/stl" }),
      );
      a.download = name() + ".stl";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      o.fertig?.();
    };
    q(".mappe")?.addEventListener("click", () => {
      const datei = name() + ".stl";
      MAPPE.aendere(d => {
        d.ohneDruck = false;
        d.druck = [
          ...d.druck.filter(t => t.datei != datei),
          {
            teil: name(),
            datei,
            masse: ergebnis.masse,
            gramm: String(ergebnis.gramm),
            farbe: "",
            zahl: "1",
            stand: "bestellt",
          },
        ];
      });
      const w = q(".pw-werte");
      w.className = "pw-werte ja";
      w.innerHTML = `„${MAPPE.esc(name())}“ steht jetzt in eurer Mappe bei „3D-Druck“. Speichert auch die STL-Datei, die braucht der Drucker.`;
      o.fertig?.();
    });
    nimmArt(s.art);
    motiv();
    return { s, male, motiv, oeffne, ergebnis: () => ergebnis, nimmArt };
  }

  werk.auf = o => {
    const d = document.createElement("dialog");
    d.className = "pw-dialog inhalt";
    d.setAttribute("aria-label", "Prägewerk");
    d.innerHTML = `<header><h3>Prägewerk</h3><p>Aus einer Zeichnung wird ein Teil für den 3D-Drucker. Nehmt nur Bilder, die ihr selbst gemacht habt.</p><button type="button" class="zu" aria-label="Schließen">×</button></header><div></div>`;
    document.body.append(d);
    d.addEventListener("close", () => d.remove());
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
    werk(d.lastElementChild, o);
    return d;
  };
  werk.ARTEN = ARTEN;
  werk.rechne = rechne;
  werk.grau = grau;
  return werk;
})();

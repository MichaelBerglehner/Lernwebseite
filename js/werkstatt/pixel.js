/* Pixelwerkstatt: Bildbearbeitung im Browser. Begriffe und Menüs sind wie in GIMP.
   Ein Bild P = {b, h, ebenen: [von hinten nach vorne], akt: Nummer der aktiven Ebene}. Eine Ebene hat eine
   eigene Leinwand c an der Stelle x, y,
   dazu name, sicht, deck (0 bis 1), modus, maske (Leinwand, deren Deckkraft zeigt, was sichtbar ist) und auf
   (wird gerade die Maske bemalt?).
   Rückgängig: Jeder Schritt merkt sich die Ebenen. Leinwände werden nie direkt verändert, sondern vorher
   kopiert (siehe schreibe). */
const PIXEL = (() => {
  const { sym, mach, knopf, zahl, regler, farbwahl, speichere, groesse, ladeBild, dateiwahl, rgb, hex } =
    WERKSTATT;
  let W, P, F, p0;
  let AUS = null;
  let rand = null;
  let werk = "";
  let S = { z: 1, x: 0, y: 0 };
  let zug = null;
  let fl, fg, misch;
  let mischNeu = true;
  let wartetBild = false;
  let passtSich = true;
  let leertaste = false;
  let maus = null;
  let quelle = null;
  let quelleSetzen = false;
  let versatz = null;
  let schnitt = null;
  let letzterPunkt = null;
  let takt = 0;

  const M = {
    vorn: "#11181b",
    hinten: "#ffffff",
    ziel: "vorn",
    gr: 20,
    haerte: 60,
    deck: 100,
    stift: 1,
    tol: 18,
    zus: true,
    alle: false,
    modusA: "neu",
    weich: 0,
    verlauf: "farbe",
    form: "gerade",
    auto: true,
    text: "Text",
    schrift: "poppins",
    tgr: 60,
    fest: "frei",
  };

  let nr = 1;

  const leinwand = (b, h) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(b));
    c.height = Math.max(1, Math.round(h));
    return c;
  };

  const g2 = c => c.getContext("2d");

  const kopie = c => {
    const k = leinwand(c.width, c.height);
    g2(k).drawImage(c, 0, 0);
    return k;
  };

  const MODI = [
    ["source-over", "Normal"],
    ["multiply", "Multiplizieren"],
    ["screen", "Bildschirm"],
    ["overlay", "Überlagern"],
    ["darken", "Nur Abdunkeln"],
    ["lighten", "Nur Aufhellen"],
    ["color", "Farbe"],
    ["difference", "Differenz"],
  ];

  const ebene = (name, c, x = 0, y = 0, r = {}) => ({
    id: "e" + nr++,
    name,
    c,
    x,
    y,
    sicht: true,
    deck: 1,
    modus: "source-over",
    maske: null,
    auf: false,
    orig: null,
    text: null,
    ...r,
  });

  const akt = () => P.ebenen.find(l => l.id == P.akt) || P.ebenen.at(-1);
  const klein = () => P.b <= 128 && P.h <= 128;

  /* ---------- Bild zusammensetzen und zeigen ---------- */
  function setzeZusammen(ziel, ebenen = P.ebenen, ohne) {
    const g = g2(ziel);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, ziel.width, ziel.height);
    for (const l of ebenen) {
      if (!l.sicht || l == ohne) continue;
      let c = l.c;
      if (l.maske) {
        c = kopie(l.c);
        const t = g2(c);
        t.globalCompositeOperation = "destination-in";
        t.drawImage(l.maske, 0, 0);
      }
      g.globalAlpha = l.deck;
      g.globalCompositeOperation = l.modus;
      g.drawImage(c, l.x, l.y);
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    return ziel;
  }

  const gesamt = () => setzeZusammen(leinwand(P.b, P.h));
  let muster;

  function zeichne() {
    wartetBild = false;
    if (!P || !W.e.isConnected) return;
    const d = devicePixelRatio || 1;
    const b = W.buehne.clientWidth;
    const h = W.buehne.clientHeight;
    if (fl.width != Math.round(b * d) || fl.height != Math.round(h * d)) {
      fl.width = Math.round(b * d);
      fl.height = Math.round(h * d);
    }
    if (misch.width != P.b || misch.height != P.h) {
      misch.width = P.b;
      misch.height = P.h;
      mischNeu = true;
    }
    if (mischNeu) {
      setzeZusammen(misch);
      mischNeu = false;
    }
    const g = fg;
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, b, h);
    if (!muster) {
      const m = leinwand(16, 16);
      const q = g2(m);
      q.fillStyle = "#fff";
      q.fillRect(0, 0, 16, 16);
      q.fillStyle = "#d3d3d3";
      q.fillRect(0, 0, 8, 8);
      q.fillRect(8, 8, 8, 8);
      muster = g.createPattern(m, "repeat");
    }
    const x0 = Math.round(S.x);
    const y0 = Math.round(S.y);
    const x1 = Math.round(S.x + P.b * S.z);
    const y1 = Math.round(S.y + P.h * S.z);
    g.save();
    g.beginPath();
    g.rect(x0, y0, x1 - x0, y1 - y0);
    g.translate(x0, y0);
    g.fillStyle = muster;
    g.fill();
    g.restore();
    g.imageSmoothingEnabled = S.z < 1.5;
    g.imageSmoothingQuality = "high";
    g.drawImage(misch, x0, y0, x1 - x0, y1 - y0);
    if (S.z >= 8) {
      g.beginPath();
      for (let x = 1; x < P.b; x++) {
        const u = Math.round(S.x + x * S.z) + 0.5;
        if (u > 0 && u < b) {
          g.moveTo(u, Math.max(0, y0));
          g.lineTo(u, Math.min(h, y1));
        }
      }
      for (let y = 1; y < P.h; y++) {
        const u = Math.round(S.y + y * S.z) + 0.5;
        if (u > 0 && u < h) {
          g.moveTo(Math.max(0, x0), u);
          g.lineTo(Math.min(b, x1), u);
        }
      }
      g.strokeStyle = "#7d888d66";
      g.lineWidth = 1;
      g.stroke();
    }
    g.strokeStyle = "#11181b";
    g.lineWidth = 1.5;
    g.strokeRect(x0 - 0.75, y0 - 0.75, x1 - x0 + 1.5, y1 - y0 + 1.5);
    const l = akt();
    if (l && (l.x || l.y || l.c.width != P.b || l.c.height != P.h) && werk != "form") {
      g.setLineDash([6, 4]);
      g.strokeStyle = "#ffcf1a";
      g.lineWidth = 2;
      g.strokeRect(S.x + l.x * S.z, S.y + l.y * S.z, l.c.width * S.z, l.c.height * S.z);
      g.setLineDash([]);
    }
    if (rand) {
      g.save();
      g.translate(S.x, S.y);
      g.scale(S.z, S.z);
      g.lineWidth = 1.6 / S.z;
      g.strokeStyle = "#fff";
      g.stroke(rand);
      g.setLineDash([5 / S.z, 5 / S.z]);
      g.lineDashOffset = -takt / S.z;
      g.strokeStyle = "#11181b";
      g.stroke(rand);
      g.restore();
    }
    WERK[werk]?.male?.(g);
    zug?.male?.(g);
  }

  function zeige(neu) {
    if (neu) mischNeu = true;
    if (!wartetBild) {
      wartetBild = true;
      requestAnimationFrame(zeichne);
    }
  }

  // Knopf und Taste 5: Danach den Auftrag noch einmal prüfen, manche fragen nach der Vergrößerung
  const ganz = () => {
    einpassen();
    WERKSTATT.tat("");
  };

  function einpassen() {
    const b = W.buehne.clientWidth;
    const h = W.buehne.clientHeight;
    if (!b || !h || !P) return;
    const r = Math.min(24, b * 0.04);
    const u = W.tasten.offsetParent && ![...W.tasten.children].every(x => x.hidden) ? 18 : 0;
    S.z = Math.min(40, (b - 2 * r) / P.b, (h - 2 * r - u) / P.h);
    if (S.z > 1) S.z = klein() ? Math.floor(S.z) : Math.min(S.z, 2);
    S.x = (b - P.b * S.z) / 2;
    S.y = (h - u - P.h * S.z) / 2;
    passtSich = true;
    zoomText();
    zeige();
  }

  function zoome(f, cx = W.buehne.clientWidth / 2, cy = W.buehne.clientHeight / 2) {
    const z = Math.min(64, Math.max(0.03, S.z * f));
    f = z / S.z;
    S.x = cx - (cx - S.x) * f;
    S.y = cy - (cy - S.y) * f;
    S.z = z;
    passtSich = false;
    zoomText();
    zeige();
    WERKSTATT.tat("zoom");
  }

  const zoomText = () => (W.zoomText.textContent = Math.round(S.z * 100) + " %");

  const ort = e => {
    const r = W.buehne.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const punkt = e => {
    const [x, y] = ort(e);
    return { x: (x - S.x) / S.z, y: (y - S.y) / S.z };
  };

  const schirm = (x, y) => [x * S.z + S.x, y * S.z + S.y];
  const strg = e => W.strg || e.ctrlKey || e.metaKey;
  const shift = e => W.shift || e.shiftKey;

  /* ---------- Verlauf ---------- */
  const bild = () => ({ b: P.b, h: P.h, akt: P.akt, aus: AUS, ebenen: P.ebenen.map(l => ({ ...l })) });

  function tat(name) {
    F.v.length = F.n + 1;
    F.v.push(bild());
    const platz = v => {
      const s = new Set();
      v.forEach(b =>
        b.ebenen.forEach(l => {
          s.add(l.c);
          if (l.maske) s.add(l.maske);
          if (l.orig) s.add(l.orig.c);
        }),
      );
      let n = 0;
      s.forEach(c => (n += c.width * c.height * 4));
      return n;
    };
    while (F.v.length > 2 && (F.v.length > 40 || platz(F.v) > 3e8)) F.v.shift();
    F.n = F.v.length - 1;
    zeige(true);
    zeig();
    WERKSTATT.tat(name, !/^auswahl/.test(name));
  }

  function zurueck(n) {
    const b = F.v[F.n + n];
    if (!b) return;
    F.n += n;
    const anders = P.b != b.b || P.h != b.h;
    P = F.P = { b: b.b, h: b.h, akt: b.akt, ebenen: b.ebenen.map(l => ({ ...l })) };
    auswahlSetzen(b.aus);
    schnitt = null;
    if (anders) einpassen(); // nach dem Zuschneiden oder Drehen wieder das ganze Bild zeigen
    zeige(true);
    zeig();
    zeigOptionen();
    WERKSTATT.tat(n < 0 ? "rueckgaengig" : "wiederholen", true);
  }

  // Vor dem Verändern: Ebene auf die ganze Bildfläche erweitern und die Leinwand kopieren
  function schreibe(l, ganz = true) {
    l.orig = null;
    l.text = null;
    const x0 = ganz ? Math.min(l.x, 0) : l.x;
    const y0 = ganz ? Math.min(l.y, 0) : l.y;
    const x1 = ganz ? Math.max(l.x + l.c.width, P.b) : l.x + l.c.width;
    const y1 = ganz ? Math.max(l.y + l.c.height, P.h) : l.y + l.c.height;
    const gr = x0 != l.x || y0 != l.y || x1 != l.x + l.c.width || y1 != l.y + l.c.height;
    const n = leinwand(x1 - x0, y1 - y0);
    g2(n).drawImage(l.c, l.x - x0, l.y - y0);
    if (l.maske) {
      const m = leinwand(x1 - x0, y1 - y0);
      const g = g2(m);
      if (gr) {
        g.fillRect(0, 0, m.width, m.height);
        g.clearRect(l.x - x0, l.y - y0, l.c.width, l.c.height);
      }
      g.drawImage(l.maske, l.x - x0, l.y - y0);
      l.maske = m;
    }
    l.c = n;
    l.x = x0;
    l.y = y0;
    return l;
  }

  /* ---------- Auswahl: eine Leinwand, deren Deckkraft zeigt, wie stark ein Pixel ausgewählt ist ---------- */
  function auswahlSetzen(c) {
    AUS = c;
    rand = null;
    if (!c) {
      zeige();
      return;
    }
    const b = c.width;
    const h = c.height;
    const d = g2(c).getImageData(0, 0, b, h).data;
    const an = (x, y) => x >= 0 && y >= 0 && x < b && y < h && d[4 * (y * b + x) + 3] > 127;
    const p = new Path2D();
    let viel = 0;
    for (let y = 0; y <= h; y++) {
      for (let x = 0, s = -1; x <= b; x++) {
        const k = x < b && an(x, y - 1) != an(x, y);
        if (k && s < 0) s = x;
        if (!k && s >= 0) {
          p.moveTo(s, y);
          p.lineTo(x, y);
          s = -1;
          viel++;
        }
      }
    }
    for (let x = 0; x <= b; x++) {
      for (let y = 0, s = -1; y <= h; y++) {
        const k = y < h && an(x - 1, y) != an(x, y);
        if (k && s < 0) s = y;
        if (!k && s >= 0) {
          p.moveTo(x, s);
          p.lineTo(x, y);
          s = -1;
          viel++;
        }
      }
    }
    if (!viel && !d.some((v, i) => i % 4 == 3 && v > 0)) {
      AUS = null;
    } else {
      rand = p;
    }
    zeige();
  }

  function waehle(neu, art) {
    const c = leinwand(P.b, P.h);
    const g = g2(c);
    if (art != "neu" && AUS) g.drawImage(AUS, 0, 0);
    if (art == "minus") g.globalCompositeOperation = "destination-out";
    if (art != "minus" || AUS) g.drawImage(neu, 0, 0);
    auswahlSetzen(art == "minus" && !AUS ? null : c);
    tat("auswahl:" + werk);
  }

  const weichC = (c, r) => {
    if (!r) return c;
    const k = leinwand(c.width, c.height);
    const g = g2(k);
    const d = g2(c).getImageData(0, 0, c.width, c.height);
    const n = c.width * c.height;
    const a = new Float32Array(n);
    for (let i = 0; i < n; i++) a[i] = d.data[4 * i + 3];
    const w = weichzeichner(a, c.width, c.height, r);
    for (let i = 0; i < n; i++) d.data[4 * i + 3] = w[i];
    g.putImageData(d, 0, 0);
    return k;
  };

  const modusVon = e => (e.shiftKey ? "plus" : e.ctrlKey || e.metaKey ? "minus" : M.modusA);

  const auswahlAnteil = c => {
    if (!c) return 0;
    const d = g2(c).getImageData(0, 0, c.width, c.height).data;
    let s = 0;
    for (let i = 3; i < d.length; i += 4) s += d[i];
    return s / 255 / (d.length / 4);
  };

  // Zusammenhängende Fläche mit ähnlicher Farbe suchen (für Füllen und Zauberstab)
  function flaeche(q, x, y, tol, zus) {
    const b = q.width;
    const h = q.height;
    const d = g2(q).getImageData(0, 0, b, h).data;
    const aus = new Uint8Array(b * h);
    x = Math.floor(x);
    y = Math.floor(y);
    if (x < 0 || y < 0 || x >= b || y >= h) return null;
    const o = 4 * (y * b + x);
    const R = d[o];
    const G = d[o + 1];
    const B = d[o + 2];
    const A = d[o + 3];
    const t = tol * 2.55;
    const ok = i => {
      i *= 4;
      const a = d[i + 3];
      if (A < 8 && a < 8) return true;
      return (
        Math.max(Math.abs(d[i] - R), Math.abs(d[i + 1] - G), Math.abs(d[i + 2] - B), Math.abs(a - A)) <= t
      );
    };
    if (!zus) {
      for (let i = 0; i < b * h; i++) {
        if (ok(i)) aus[i] = 1;
      }
    } else {
      const st = [y * b + x];
      aus[y * b + x] = 1;
      while (st.length) {
        const i = st.pop();
        const u = i % b;
        let l = i;
        let r = i;
        while (l % b > 0 && !aus[l - 1] && ok(l - 1)) aus[--l] = 1;
        while (r % b < b - 1 && !aus[r + 1] && ok(r + 1)) aus[++r] = 1;
        for (const v of [-b, b]) {
          for (let k = l + v; k <= r + v; k++) {
            if (k >= 0 && k < b * h && !aus[k] && ok(k)) {
              aus[k] = 1;
              st.push(k);
            }
          }
        }
        void u;
      }
    }
    const c = leinwand(b, h);
    const m = g2(c).createImageData(b, h);
    for (let i = 0; i < b * h; i++) {
      if (aus[i]) m.data[4 * i + 3] = 255;
    }
    g2(c).putImageData(m, 0, 0);
    return c;
  }

  /* ---------- Malen ---------- */
  const hellW = f => {
    const [r, g, b] = rgb(f);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  };

  let tupfer = null;
  let tupferArt = "";

  function tupferVon(r, haerte, farbe) {
    const k = [r, haerte, farbe].join();
    if (k == tupferArt) return tupfer;
    const n = Math.ceil(2 * r) + 2;
    const c = leinwand(n, n);
    const g = g2(c);
    const v = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, Math.max(0.6, r));
    const f = rgb(farbe).join();
    const h = Math.min(0.97, haerte / 100);
    v.addColorStop(0, `rgba(${f},1)`);
    v.addColorStop(h, `rgba(${f},1)`);
    for (let i = 1; i <= 6; i++) {
      const t = i / 6;
      v.addColorStop(h + (1 - h) * t, `rgba(${f},${(1 + Math.cos(Math.PI * t)) / 2})`);
    }
    g.fillStyle = v;
    g.fillRect(0, 0, n, n);
    tupferArt = k;
    return (tupfer = c);
  }

  function strich(art, p, e) {
    const l = akt();
    if (!l.sicht) {
      W.melde("Diese Ebene ist ausgeblendet.");
      return null;
    }
    if (l.text && art != "radieren" && !l.auf) {
      W.melde("Das ist eine Textebene. Lege für das Malen eine neue Ebene an.");
      return null;
    }
    const maske = l.auf && l.maske;
    if (art == "klonen" && !quelle) {
      W.melde(
        "Setze zuerst die Quelle: Klicke oben auf „Quelle setzen“ und dann auf eine passende Stelle im Bild.",
        true,
      );
      return null;
    }
    const q =
      art == "klonen"
        ? M.alle
          ? gesamt()
          : (() => {
              const c = leinwand(P.b, P.h);
              g2(c).drawImage(l.c, l.x, l.y);
              return c;
            })()
        : null;
    schreibe(l);
    const feld = maske ? "maske" : "c";
    const vorher = kopie(l[feld]);
    const ziel = g2(l[feld]);
    const puffer = leinwand(l.c.width, l.c.height);
    const pg = g2(puffer);
    const stift = art == "pixel" || klein();
    const n = art == "pixel" || klein() ? M.stift : M.gr;
    const r = n / 2;
    const farbe = art == "radieren" || maske || q ? "#000000" : M.vorn;
    const deck = M.deck / 100;
    if (q && (!versatz || !M.folgt)) versatz = [quelle[0] - p.x, quelle[1] - p.y];
    const v0 = versatz;
    const rest = leinwand(8, 8);
    let d = null;
    let weit = 0;
    let lx = p.x;
    let ly = p.y;
    const grau = maske ? (art == "radieren" ? 0 : hellW(M.vorn)) : 0;
    const tupf = (x, y) => {
      x -= l.x;
      y -= l.y;
      if (stift) {
        const u = Math.floor(x - (n - 1) / 2 + 0.0001);
        const w = Math.floor(y - (n - 1) / 2 + 0.0001);
        pg.fillStyle = farbe;
        pg.fillRect(u, w, n, n);
        return dazu(u, w, n);
      }
      const t = tupferVon(r, M.haerte, farbe);
      pg.drawImage(t, x - t.width / 2, y - t.height / 2);
      dazu(x - t.width / 2, y - t.height / 2, t.width);
    };
    const dazu = (x, y, n) => {
      d = d
        ? [Math.min(d[0], x), Math.min(d[1], y), Math.max(d[2], x + n), Math.max(d[3], y + n)]
        : [x, y, x + n, y + n];
    };
    const linie = (x, y) => {
      if (stift) {
        let a = Math.floor(lx);
        let b = Math.floor(ly);
        const X = Math.floor(x);
        const Y = Math.floor(y);
        const dx = Math.abs(X - a);
        const dy = -Math.abs(Y - b);
        const sx = a < X ? 1 : -1;
        const sy = b < Y ? 1 : -1;
        let f = dx + dy;
        for (;;) {
          tupf(a + 0.5, b + 0.5);
          if (a == X && b == Y) break;
          const g = 2 * f;
          if (g >= dy) {
            f += dy;
            a += sx;
          }
          if (g <= dx) {
            f += dx;
            b += sy;
          }
        }
      } else {
        const s = Math.max(0.7, r * (M.haerte > 85 ? 0.12 : 0.2));
        const L = Math.hypot(x - lx, y - ly);
        let t = s - weit;
        while (t <= L) {
          tupf(lx + ((x - lx) * t) / L, ly + ((y - ly) * t) / L);
          t += s;
        }
        weit = L - (t - s);
      }
      lx = x;
      ly = y;
    };
    const rein = () => {
      if (!d) return;
      const x = Math.max(0, Math.floor(d[0]) - 1);
      const y = Math.max(0, Math.floor(d[1]) - 1);
      const b = Math.min(l.c.width, Math.ceil(d[2]) + 1) - x;
      const h = Math.min(l.c.height, Math.ceil(d[3]) + 1) - y;
      d = null;
      if (b <= 0 || h <= 0) return;
      if (rest.width < b) rest.width = b;
      if (rest.height < h) rest.height = h;
      const t = g2(rest);
      t.globalCompositeOperation = "copy";
      t.drawImage(puffer, x, y, b, h, 0, 0, b, h);
      if (q) {
        t.globalCompositeOperation = "source-in";
        t.drawImage(q, -v0[0] - x - l.x, -v0[1] - y - l.y);
      }
      if (AUS) {
        t.globalCompositeOperation = "destination-in";
        t.drawImage(AUS, -x - l.x, -y - l.y);
      }
      ziel.save();
      ziel.beginPath();
      ziel.rect(x, y, b, h);
      ziel.clip();
      ziel.globalCompositeOperation = "copy";
      ziel.drawImage(vorher, 0, 0);
      ziel.globalAlpha = deck;
      const auf = op => {
        ziel.globalCompositeOperation = op;
        ziel.drawImage(rest, 0, 0, b, h, x, y, b, h);
      };
      if (maske) {
        auf("destination-out");
        if (grau > 0) {
          ziel.globalAlpha = deck * grau;
          auf("lighter");
        }
      } else {
        auf(art == "radieren" ? "destination-out" : "source-over");
      }
      ziel.restore();
      zeige(true);
    };
    if (shift(e) && letzterPunkt) {
      [lx, ly] = letzterPunkt;
      linie(p.x, p.y);
    } else {
      tupf(p.x, p.y);
    }
    rein();
    return {
      bewege(p, e) {
        for (const c of e.getCoalescedEvents?.() || []) {
          const k = punkt(c);
          linie(k.x, k.y);
        }
        linie(p.x, p.y);
        rein();
      },
      ende(p) {
        letzterPunkt = [lx, ly];
        tat((maske ? "maske:" : "malen:") + art);
      },
      abbruch() {
        l[feld] = vorher;
        zeige(true);
      },
      male(g) {
        if (!q) return;
        const [x, y] = schirm(lx + v0[0], ly + v0[1]);
        kreuz(g, x, y);
      },
    };
  }

  const kreuz = (g, x, y) => {
    for (const [f, w] of [
      ["#fff", 5],
      ["#d6246e", 2.5],
    ]) {
      g.strokeStyle = f;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(x - 10, y);
      g.lineTo(x + 10, y);
      g.moveTo(x, y - 10);
      g.lineTo(x, y + 10);
      g.arc(x, y, 6, 0, 7);
      g.stroke();
    }
  };

  const kreisZeiger = gr => g => {
    if (!maus || zug?.zwei) return;
    const [x, y] = schirm(maus.x, maus.y);
    const r = (gr() / 2) * S.z;
    if (klein() || werk == "pixelstift") {
      const n = M.stift;
      const u = Math.floor(maus.x - (n - 1) / 2 + 0.0001);
      const v = Math.floor(maus.y - (n - 1) / 2 + 0.0001);
      const [a, b] = schirm(u, v);
      for (const [f, w] of [
        ["#fff", 3],
        ["#11181b", 1.4],
      ]) {
        g.strokeStyle = f;
        g.lineWidth = w;
        g.strokeRect(a, b, n * S.z, n * S.z);
      }
      return;
    }
    for (const [f, w] of [
      ["#ffffffcc", 3],
      ["#11181b", 1.2],
    ]) {
      g.strokeStyle = f;
      g.lineWidth = w;
      g.beginPath();
      g.arc(x, y, Math.max(1.5, r), 0, 7);
      g.stroke();
    }
  };

  // Farbe oder Verlauf in die Ebene (oder Maske) bringen, nur innerhalb von form und Auswahl
  function einfaerben(neu, form, name, alphaNeu) {
    const l = akt();
    schreibe(l);
    const maske = l.auf && l.maske;
    const c = neu;
    for (const m of [form, AUS]) {
      if (m) {
        const g = g2(c);
        g.globalCompositeOperation = "destination-in";
        g.drawImage(m, 0, 0);
      }
    }
    const g = g2(maske ? l.maske : l.c);
    if (maske) {
      const f = leinwand(P.b, P.h);
      const t = g2(f);
      t.fillRect(0, 0, P.b, P.h);
      for (const m of [form, AUS]) {
        if (m) {
          t.globalCompositeOperation = "destination-in";
          t.drawImage(m, 0, 0);
        }
      }
      g.globalCompositeOperation = "destination-out";
      g.drawImage(f, -l.x, -l.y);
      g.globalCompositeOperation = "lighter";
    }
    g.drawImage(c, -l.x, -l.y);
    tat(name);
  }

  const voll = f => {
    const c = leinwand(P.b, P.h);
    const g = g2(c);
    if (akt().auf && akt().maske) {
      g.globalAlpha = hellW(f);
      g.fillStyle = "#000";
    } else {
      g.fillStyle = f;
    }
    g.fillRect(0, 0, P.b, P.h);
    return c;
  };

  function verlaufBild(a, b) {
    const c = leinwand(P.b, P.h);
    const g = g2(c);
    const v =
      M.form == "rund"
        ? g.createRadialGradient(a.x, a.y, 0, a.x, a.y, Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)))
        : g.createLinearGradient(a.x, a.y, b.x, b.y);
    const maske = akt().auf && akt().maske;
    const f = (h, al = 1) => (maske ? `rgba(0,0,0,${hellW(h) * al})` : `rgba(${rgb(h).join()},${al})`);
    v.addColorStop(0, f(M.vorn));
    v.addColorStop(1, M.verlauf == "farbe" ? f(M.hinten) : f(M.vorn, 0));
    g.fillStyle = v;
    g.fillRect(0, 0, P.b, P.h);
    return c;
  }

  /* ---------- Ebene vergrößern, verkleinern, drehen ---------- */
  function inhalt(c) {
    const b = c.width;
    const h = c.height;
    const d = g2(c).getImageData(0, 0, b, h).data;
    let x0 = b;
    let y0 = h;
    let x1 = -1;
    let y1 = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < b; x++) {
        if (d[4 * (y * b + x) + 3] > 3) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    return x1 < 0 ? null : [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
  }

  function formVon(l) {
    if (l.orig) return l.orig;
    const k = inhalt(l.c);
    if (!k) return null;
    const c = leinwand(k[2], k[3]);
    g2(c).drawImage(l.c, -k[0], -k[1]);
    let m = null;
    if (l.maske) {
      m = leinwand(k[2], k[3]);
      g2(m).drawImage(l.maske, -k[0], -k[1]);
    }
    return { c, m, cx: l.x + k[0] + k[2] / 2, cy: l.y + k[1] + k[3] / 2, b: k[2], h: k[3], w: 0, sx: 1 };
  }

  function formAnwenden(l, o) {
    const c = Math.cos(o.w);
    const s = Math.sin(o.w);
    const B = Math.abs(o.b * c) + Math.abs(o.h * s);
    const H = Math.abs(o.b * s) + Math.abs(o.h * c);
    const x = Math.floor(o.cx - B / 2);
    const y = Math.floor(o.cy - H / 2);
    const b = Math.ceil(o.cx + B / 2) - x;
    const h = Math.ceil(o.cy + H / 2) - y;
    const mal = q => {
      let k = q;
      while (k.width > 2 * o.b && k.height > 2 * o.h && k.width > 8) {
        const n = leinwand(k.width / 2, k.height / 2);
        const g = g2(n);
        g.imageSmoothingQuality = "high";
        g.drawImage(k, 0, 0, n.width, n.height);
        k = n;
      }
      const n = leinwand(b, h);
      const g = g2(n);
      g.imageSmoothingEnabled = !klein();
      g.imageSmoothingQuality = "high";
      g.translate(o.cx - x, o.cy - y);
      g.rotate(o.w);
      g.scale(o.sx, 1);
      g.drawImage(k, -o.b / 2, -o.h / 2, o.b, o.h);
      return n;
    };
    l.c = mal(o.c);
    l.maske = o.m ? mal(o.m) : null;
    l.x = x;
    l.y = y;
    l.orig = o;
  }

  const formGriffe = l => {
    const o = formVon(l);
    if (!o) return null;
    const c = Math.cos(o.w);
    const s = Math.sin(o.w);
    const q = (u, v) => schirm(o.cx + c * u - s * v, o.cy + s * u + c * v);
    const L = [];
    for (const [hx, hy] of [
      [-1, -1],
      [0, -1],
      [1, -1],
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 1],
      [-1, 0],
    ]) {
      L.push({ hx, hy, p: q((hx * o.b) / 2, (hy * o.h) / 2) });
    }
    const [tx, ty] = q(0, -o.h / 2);
    return { o, L, dreh: [tx + s * 30, ty - c * 30], oben: [tx, ty] };
  };

  function formZug(p, e) {
    const l = akt();
    const G = formGriffe(l);
    if (!G) {
      W.melde("Auf dieser Ebene ist nichts zu sehen.");
      return null;
    }
    const [x, y] = ort(e);
    const r = e.pointerType == "mouse" ? 12 : 24;
    const g = G.L.find(g => Math.hypot(g.p[0] - x, g.p[1] - y) < r);
    const o0 = { ...G.o };
    const c = Math.cos(o0.w);
    const s = Math.sin(o0.w);
    const alt = { ...l };
    let los = false;
    const wende = o => {
      los = true;
      formAnwenden(l, o);
      zeige(true);
      formWerte();
    };
    if (Math.hypot(G.dreh[0] - x, G.dreh[1] - y) < r) {
      const a0 = Math.atan2(p.y - o0.cy, p.x - o0.cx);
      return {
        bewege(q, e) {
          let w = o0.w + Math.atan2(q.y - o0.cy, q.x - o0.cx) - a0;
          const st = Math.PI / 12;
          if (strg(e)) {
            w = Math.round(w / st) * st;
          } else if (Math.abs(w - Math.round(w / (6 * st)) * 6 * st) < 0.03) {
            w = Math.round(w / (6 * st)) * 6 * st;
          }
          wende({ ...o0, w });
        },
        ende() {
          if (los) tat("form:drehen");
        },
        abbruch() {
          Object.assign(l, alt);
          zeige(true);
        },
      };
    }
    if (g) {
      return {
        bewege(q, e) {
          const u = c * (q.x - o0.cx) + s * (q.y - o0.cy);
          const v = -s * (q.x - o0.cx) + c * (q.y - o0.cy);
          let b = g.hx ? Math.max(2, u * g.hx + o0.b / 2) : o0.b;
          let h = g.hy ? Math.max(2, v * g.hy + o0.h / 2) : o0.h;
          if (g.hx && g.hy && !strg(e)) {
            const m = Math.max(b / o0.b, h / o0.h);
            b = o0.b * m;
            h = o0.h * m;
          }
          b = Math.min(b, 6000);
          h = Math.min(h, 6000);
          const dx = (g.hx * (b - o0.b)) / 2;
          const dy = (g.hy * (h - o0.h)) / 2;
          wende({ ...o0, b, h, cx: o0.cx + c * dx - s * dy, cy: o0.cy + s * dx + c * dy });
        },
        ende() {
          if (los) tat("form:groesse");
        },
        abbruch() {
          Object.assign(l, alt);
          zeige(true);
        },
      };
    }
    return {
      bewege(q) {
        wende({ ...o0, cx: o0.cx + Math.round(q.x - p.x), cy: o0.cy + Math.round(q.y - p.y) });
      },
      ende() {
        if (los) tat("verschieben");
      },
      abbruch() {
        Object.assign(l, alt);
        zeige(true);
      },
    };
  }

  function schieb(l, dx, dy) {
    l.x += dx;
    l.y += dy;
    if (l.orig) l.orig = { ...l.orig, cx: l.orig.cx + dx, cy: l.orig.cy + dy };
    if (l.text) l.text = { ...l.text, x: l.text.x + dx, y: l.text.y + dy };
  }

  // Den ausgewählten Bereich auf eine neue Ebene bringen
  function herauslesen(weg) {
    const l = akt();
    const c = leinwand(P.b, P.h);
    const g = g2(c);
    if (l.maske) {
      const t = kopie(l.c);
      const q = g2(t);
      q.globalCompositeOperation = "destination-in";
      q.drawImage(l.maske, 0, 0);
      g.drawImage(t, l.x, l.y);
    } else {
      g.drawImage(l.c, l.x, l.y);
    }
    g.globalCompositeOperation = "destination-in";
    g.drawImage(AUS, 0, 0);
    const k = inhalt(c);
    if (!k) return null;
    if (weg) {
      schreibe(l);
      const z = g2(l.c);
      z.globalCompositeOperation = "destination-out";
      z.drawImage(AUS, -l.x, -l.y);
    }
    const n = leinwand(k[2], k[3]);
    g2(n).drawImage(c, -k[0], -k[1]);
    const e = ebene("Ausschnitt", n, k[0], k[1]);
    P.ebenen.splice(P.ebenen.indexOf(l) + 1, 0, e);
    P.akt = e.id;
    return e;
  }

  /* ---------- Text ---------- */
  function textMalen(l) {
    const t = l.text;
    const o = VEKTOR.textPfad({ text: t.text || " ", schrift: t.schrift, gr: t.gr, lauf: 0, bogen: 0 });
    const r = Math.ceil(t.gr * 0.4);
    const c = leinwand(o.b + 2 * r, o.h + 2 * r);
    const g = g2(c);
    g.translate(c.width / 2, c.height / 2);
    g.fillStyle = t.farbe;
    g.fill(new Path2D(o.d), "evenodd");
    l.c = c;
    l.maske = null;
    l.orig = null;
    l.x = Math.round(t.x - c.width / 2);
    l.y = Math.round(t.y - c.height / 2);
    l.name = (t.text || "Text").slice(0, 16);
  }

  /* ---------- Werkzeuge ---------- */
  const ziehRahmen = (p, fertig, art) => {
    let b = p;
    return {
      bewege(q, e) {
        b = { ...q };
        if (M.gleich || (strg(e) && art)) {
          const m = Math.max(Math.abs(q.x - p.x), Math.abs(q.y - p.y));
          b = { x: p.x + (q.x < p.x ? -m : m), y: p.y + (q.y < p.y ? -m : m) };
        }
        zeige();
      },
      ende(q, e) {
        fertig(b, e);
      },
      abbruch() {
        zeige();
      },
      male(g) {
        const [x, y] = schirm(p.x, p.y);
        const [u, v] = schirm(b.x, b.y);
        for (const [f, D] of [
          ["#fff", []],
          ["#11181b", [5, 4]],
        ]) {
          g.strokeStyle = f;
          g.lineWidth = 1.6;
          g.setLineDash(D);
          g.beginPath();
          if (art == "ellipse") {
            g.ellipse((x + u) / 2, (y + v) / 2, Math.abs(u - x) / 2, Math.abs(v - y) / 2, 0, 0, 7);
          } else {
            g.rect(x, y, u - x, v - y);
          }
          g.stroke();
        }
        g.setLineDash([]);
      },
    };
  };

  const formAuswahl = art => (p, e) => {
    const m = modusVon(e);
    return ziehRahmen(
      p,
      b => {
        if (Math.abs(b.x - p.x) * S.z < 4 && Math.abs(b.y - p.y) * S.z < 4) {
          if (m == "neu" && AUS) {
            auswahlSetzen(null);
            tat("auswahl:nichts");
          }
          return zeige();
        }
        const c = leinwand(P.b, P.h);
        const g = g2(c);
        const x = Math.round(Math.min(p.x, b.x));
        const y = Math.round(Math.min(p.y, b.y));
        const w = Math.round(Math.abs(b.x - p.x));
        const h = Math.round(Math.abs(b.y - p.y));
        g.beginPath();
        if (art == "ellipse") {
          g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7);
        } else {
          g.rect(x, y, w, h);
        }
        g.fill();
        waehle(weichC(c, M.weich), m);
      },
      art,
    );
  };

  const WERK = {
    verschieben: {
      name: "Verschieben",
      s: "bewegen",
      taste: "M",
      cur: "move",
      ab(p, e) {
        let l = akt();
        if (AUS && !l.auf) {
          let e2 = null;
          return {
            bewege(q) {
              const dx = Math.round(q.x - p.x);
              const dy = Math.round(q.y - p.y);
              if (!e2) {
                if (Math.hypot(dx, dy) * S.z < 4) return;
                const aus = AUS;
                e2 = herauslesen(!strg(e));
                if (!e2) return;
                auswahlSetzen(null);
                e2.v = [0, 0];
                void aus;
              }
              schieb(e2, dx - e2.v[0], dy - e2.v[1]);
              e2.v = [dx, dy];
              zeige(true);
            },
            ende() {
              if (e2) {
                delete e2.v;
                tat("ausschnitt");
              }
            },
            abbruch() {
              zurueck(0);
            },
          };
        }
        if (M.auto) {
          const [x, y] = [Math.floor(p.x), Math.floor(p.y)];
          const oben = [...P.ebenen].reverse().find(k => {
            const u = x - k.x;
            const v = y - k.y;
            return (
              k.sicht &&
              u >= 0 &&
              v >= 0 &&
              u < k.c.width &&
              v < k.c.height &&
              g2(k.c).getImageData(u, v, 1, 1).data[3] > 25 &&
              (!k.maske || g2(k.maske).getImageData(u, v, 1, 1).data[3] > 25)
            );
          });
          if (oben && oben != P.ebenen[0]) {
            l = oben;
          } else if (l == P.ebenen[0] && P.ebenen.length > 1) {
            W.melde("Der Hintergrund bleibt liegen. Klicke auf etwas, das davor liegt.");
            return null;
          }
        }
        if (l == P.ebenen[0] && P.ebenen.length == 1) {
          W.melde(
            "Das Bild besteht nur aus einer Ebene. Wähle einen Teil aus oder füge eine neue Ebene ein.",
          );
          return null;
        }
        if (l.id != P.akt) {
          P.akt = l.id;
          zeig();
        }
        let dx0 = 0;
        let dy0 = 0;
        return {
          bewege(q) {
            const dx = Math.round(q.x - p.x);
            const dy = Math.round(q.y - p.y);
            schieb(l, dx - dx0, dy - dy0);
            dx0 = dx;
            dy0 = dy;
            zeige(true);
          },
          ende() {
            if (dx0 || dy0) tat("verschieben");
          },
          abbruch() {
            schieb(l, -dx0, -dy0);
            zeige(true);
          },
        };
      },
    },

    form: {
      name: "Skalieren und drehen",
      kurz: "Skalieren",
      s: "skalieren",
      taste: "Umschalt+S",
      strg: "verzerren, 15°",
      cur: "default",
      ab: formZug,
      male(g) {
        const G = formGriffe(akt());
        if (!G) return;
        g.lineWidth = 1.8;
        g.strokeStyle = "#1a6fb8";
        g.setLineDash([6, 4]);
        g.beginPath();
        [0, 2, 4, 6].forEach((i, n) => (n ? g.lineTo(...G.L[i].p) : g.moveTo(...G.L[i].p)));
        g.closePath();
        g.stroke();
        g.setLineDash([]);
        g.beginPath();
        g.moveTo(...G.oben);
        g.lineTo(...G.dreh);
        g.stroke();
        g.strokeStyle = "#11181b";
        g.lineWidth = 2;
        for (const {
          p: [x, y],
        } of G.L) {
          g.fillStyle = "#fff";
          g.fillRect(x - 5.5, y - 5.5, 11, 11);
          g.strokeRect(x - 5.5, y - 5.5, 11, 11);
        }
        g.beginPath();
        g.arc(...G.dreh, 8.5, 0, 7);
        g.fill();
        g.stroke();
      },
    },

    rechteck: {
      name: "Rechteck wählen",
      kurz: "Rechteck",
      s: "wrechteck",
      taste: "R",
      strg: "wegnehmen",
      shift: "dazunehmen",
      ab: formAuswahl("rechteck"),
    },

    ellipse: {
      name: "Ellipse wählen",
      kurz: "Ellipse",
      s: "wellipse",
      taste: "E",
      strg: "wegnehmen",
      shift: "dazunehmen",
      ab: formAuswahl("ellipse"),
    },

    lasso: {
      name: "Freie Auswahl (Lasso)",
      kurz: "Lasso",
      s: "lasso",
      taste: "F",
      strg: "wegnehmen",
      shift: "dazunehmen",
      ab(p, e) {
        const L = [p];
        const m = modusVon(e);
        return {
          bewege(q, e) {
            for (const c of e.getCoalescedEvents?.() || []) L.push(punkt(c));
            L.push(q);
            zeige();
          },
          ende() {
            if (L.length < 4) {
              if (AUS && m == "neu") {
                auswahlSetzen(null);
                tat("auswahl:nichts");
              }
              return zeige();
            }
            const c = leinwand(P.b, P.h);
            const g = g2(c);
            g.beginPath();
            L.forEach((q, i) => (i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)));
            g.fill();
            waehle(weichC(c, M.weich), m);
          },
          abbruch() {
            zeige();
          },
          male(g) {
            for (const [f, D] of [
              ["#fff", []],
              ["#11181b", [5, 4]],
            ]) {
              g.strokeStyle = f;
              g.lineWidth = 1.8;
              g.setLineDash(D);
              g.beginPath();
              L.forEach((q, i) => (i ? g.lineTo(...schirm(q.x, q.y)) : g.moveTo(...schirm(q.x, q.y))));
              g.stroke();
            }
            g.setLineDash([]);
          },
        };
      },
    },

    zauberstab: {
      name: "Zauberstab",
      s: "zauber",
      taste: "U",
      strg: "wegnehmen",
      shift: "dazunehmen",
      ab(p, e) {
        const m = modusVon(e);
        return {
          ende() {
            const l = akt();
            const q = M.alle
              ? gesamt()
              : (() => {
                  const c = leinwand(P.b, P.h);
                  g2(c).drawImage(l.c, l.x, l.y);
                  return c;
                })();
            const c = flaeche(q, p.x, p.y, M.tol, M.zus);
            if (c) waehle(weichC(c, M.weich), m);
          },
        };
      },
    },

    pinsel: {
      name: "Pinsel",
      s: "pinsel",
      taste: "P",
      shift: "gerade Linie",
      cur: "none",
      ab: (p, e) => strich("pinsel", p, e),
      male: kreisZeiger(() => M.gr),
    },

    pixelstift: {
      name: "Pixelstift",
      s: "pixelstift",
      taste: "N",
      shift: "gerade Linie",
      ab: (p, e) => strich("pixel", p, e),
      male: kreisZeiger(() => M.stift),
    },

    radierer: {
      name: "Radierer",
      s: "radierer",
      taste: "Umschalt+E",
      shift: "gerade Linie",
      cur: "none",
      ab: (p, e) => strich("radieren", p, e),
      male: kreisZeiger(() => M.gr),
    },

    fuellen: {
      name: "Füllen",
      s: "fuellen",
      taste: "Umschalt+B",
      ab(p, e) {
        return {
          ende() {
            if (p.x < 0 || p.y < 0 || p.x >= P.b || p.y >= P.h) return;
            const l = akt();
            if (l.text) return W.melde("Das ist eine Textebene. Ändere die Farbe mit dem Textwerkzeug.");
            const q = M.alle
              ? gesamt()
              : (() => {
                  const c = leinwand(P.b, P.h);
                  g2(c).drawImage(l.auf && l.maske ? l.maske : l.c, l.x, l.y);
                  return c;
                })();
            einfaerben(voll(M.vorn), flaeche(q, p.x, p.y, klein() ? 0 : M.tol, M.zus), "fuellen");
          },
        };
      },
    },

    verlauf: {
      name: "Verlauf",
      s: "verlauf",
      taste: "G",
      strg: "waagrecht oder senkrecht",
      ab(p, e) {
        const l = akt();
        if (l.text) {
          W.melde("Das ist eine Textebene. Lege eine neue Ebene an.");
          return null;
        }
        let b = p;
        let v = null;
        return {
          bewege(q, e) {
            b = strg(e)
              ? Math.abs(q.x - p.x) > Math.abs(q.y - p.y)
                ? { x: q.x, y: p.y }
                : { x: p.x, y: q.y }
              : q;
            zeige();
          },
          ende() {
            if (Math.hypot(b.x - p.x, b.y - p.y) < 2) return zeige();
            einfaerben(verlaufBild(p, b), null, (l.auf && l.maske ? "maske:" : "") + "verlauf");
          },
          abbruch() {
            zeige();
          },
          male(g) {
            const [x, y] = schirm(p.x, p.y);
            const [u, w] = schirm(b.x, b.y);
            for (const [f, d] of [
              ["#fff", 5],
              ["#d6246e", 2.5],
            ]) {
              g.strokeStyle = f;
              g.lineWidth = d;
              g.beginPath();
              g.moveTo(x, y);
              g.lineTo(u, w);
              g.stroke();
            }
            g.fillStyle = M.vorn;
            g.strokeStyle = "#fff";
            g.lineWidth = 2;
            g.beginPath();
            g.arc(x, y, 7, 0, 7);
            g.fill();
            g.stroke();
            g.fillStyle = M.verlauf == "farbe" ? M.hinten : "#fff";
            g.beginPath();
            g.arc(u, w, 7, 0, 7);
            g.fill();
            g.stroke();
          },
        };
      },
    },

    pipette: {
      name: "Pipette",
      s: "pipette",
      taste: "O",
      ab(p) {
        const nimm = q => {
          const x = Math.floor(q.x);
          const y = Math.floor(q.y);
          if (x < 0 || y < 0 || x >= P.b || y >= P.h) return;
          const d = g2(misch).getImageData(x, y, 1, 1).data;
          if (d[3] > 8) {
            M[M.ziel] = hex([d[0], d[1], d[2]]);
            zeigFarbe();
            W.optInhalt
              .querySelector(".hinw")
              ?.replaceChildren(`Farbe ${M[M.ziel].toUpperCase()}: Rot ${d[0]}, Grün ${d[1]}, Blau ${d[2]}`);
          }
        };
        nimm(p);
        return {
          bewege: nimm,
          ende() {
            WERKSTATT.tat("pipette");
          },
        };
      },
    },

    text: {
      name: "Text",
      s: "text",
      taste: "T",
      cur: "text",
      ab(p, e) {
        return {
          ende() {
            const x = Math.floor(p.x);
            const y = Math.floor(p.y);
            const l = [...P.ebenen]
              .reverse()
              .find(
                k => k.text && k.sicht && x >= k.x && y >= k.y && x < k.x + k.c.width && y < k.y + k.c.height,
              );
            if (l) {
              P.akt = l.id;
              Object.assign(M, {
                text: l.text.text,
                schrift: l.text.schrift,
                tgr: l.text.gr,
                vorn: l.text.farbe,
              });
              zeig();
              zeigOptionen(true);
            } else {
              const n = ebene("Text", leinwand(1, 1));
              n.text = {
                text: M.text || "Text",
                schrift: M.schrift,
                gr: M.tgr,
                x: p.x,
                y: p.y,
                farbe: M.vorn,
              };
              textMalen(n);
              P.ebenen.splice(P.ebenen.indexOf(akt()) + 1, 0, n);
              P.akt = n.id;
              tat("text");
              zeigOptionen(true);
            }
            const f = W.opt.querySelector("[data-k=text] input");
            f?.focus();
            f?.select();
          },
        };
      },
    },

    klonen: {
      name: "Klonstempel",
      kurz: "Klonen",
      s: "klon",
      taste: "C",
      strg: "Quelle setzen",
      cur: "crosshair",
      ab(p, e) {
        if (quelleSetzen || strg(e)) {
          quelle = [p.x, p.y];
          versatz = null;
          quelleSetzen = false;
          W.strg = false;
          W.zeigTasten();
          zeigOptionen(true);
          zeige();
          WERKSTATT.tat("quelle");
          return null;
        }
        return strich("klonen", p, e);
      },
      male(g) {
        if (quelle && !zug) kreuz(g, ...schirm(...quelle));
        if (!quelleSetzen) kreisZeiger(() => M.gr)(g);
      },
    },

    zuschneiden: {
      name: "Zuschneiden",
      s: "schere",
      taste: "Umschalt+C",
      ab(p, e) {
        const k = schnitt;
        const [x, y] = ort(e);
        const r = e.pointerType == "mouse" ? 12 : 24;
        if (k) {
          const E = [
            [k[0], k[1], 0, 1],
            [k[2], k[1], 2, 1],
            [k[2], k[3], 2, 3],
            [k[0], k[3], 0, 3],
            [(k[0] + k[2]) / 2, k[1], -1, 1],
            [(k[0] + k[2]) / 2, k[3], -1, 3],
            [k[0], (k[1] + k[3]) / 2, 0, -1],
            [k[2], (k[1] + k[3]) / 2, 2, -1],
          ].find(q => {
            const [u, v] = schirm(q[0], q[1]);
            return Math.hypot(u - x, v - y) < r;
          });
          if (E) {
            const alt = [...k];
            return {
              bewege(q) {
                const n = [...alt];
                if (E[2] >= 0) n[E[2]] = grenz(q.x, P.b);
                if (E[3] >= 0) n[E[3]] = grenz(q.y, P.h);
                schnitt = verhaeltnis(n, E);
                zeige();
                schnittWerte();
              },
              ende() {
                schnitt = ordneR(schnitt);
                zeige();
              },
              abbruch() {
                schnitt = alt;
                zeige();
              },
            };
          }
          if (p.x > k[0] && p.x < k[2] && p.y > k[1] && p.y < k[3]) {
            const alt = [...k];
            return {
              bewege(q) {
                const dx = Math.max(-alt[0], Math.min(P.b - alt[2], Math.round(q.x - p.x)));
                const dy = Math.max(-alt[1], Math.min(P.h - alt[3], Math.round(q.y - p.y)));
                schnitt = [alt[0] + dx, alt[1] + dy, alt[2] + dx, alt[3] + dy];
                zeige();
              },
              ende() {},
              abbruch() {
                schnitt = alt;
                zeige();
              },
            };
          }
        }
        const a = [grenz(p.x, P.b), grenz(p.y, P.h)];
        const alt = schnitt;
        return {
          bewege(q) {
            schnitt = ordneR(verhaeltnis([a[0], a[1], grenz(q.x, P.b), grenz(q.y, P.h)], [0, 0, 2, 3]));
            zeige();
            schnittWerte();
          },
          ende() {
            if (schnitt && (schnitt[2] - schnitt[0] < 2 || schnitt[3] - schnitt[1] < 2)) schnitt = null;
            zeigOptionen(true);
            zeige();
          },
          abbruch() {
            schnitt = alt;
            zeige();
          },
        };
      },
      male(g) {
        if (!schnitt) return;
        const [x, y] = schirm(schnitt[0], schnitt[1]);
        const [u, v] = schirm(schnitt[2], schnitt[3]);
        const b = W.buehne.clientWidth;
        const h = W.buehne.clientHeight;
        g.fillStyle = "#11181b99";
        g.beginPath();
        g.rect(0, 0, b, h);
        g.rect(x, y, u - x, v - y);
        g.fill("evenodd");
        g.strokeStyle = "#fff";
        g.lineWidth = 2;
        g.strokeRect(x, y, u - x, v - y);
        g.lineWidth = 1;
        g.beginPath();
        for (const t of [1 / 3, 2 / 3]) {
          g.moveTo(x + (u - x) * t, y);
          g.lineTo(x + (u - x) * t, v);
          g.moveTo(x, y + (v - y) * t);
          g.lineTo(u, y + (v - y) * t);
        }
        g.stroke();
        g.fillStyle = "#fff";
        g.strokeStyle = "#11181b";
        g.lineWidth = 2;
        for (const [a, c] of [
          [x, y],
          [u, y],
          [u, v],
          [x, v],
          [(x + u) / 2, y],
          [(x + u) / 2, v],
          [x, (y + v) / 2],
          [u, (y + v) / 2],
        ]) {
          g.fillRect(a - 5.5, c - 5.5, 11, 11);
          g.strokeRect(a - 5.5, c - 5.5, 11, 11);
        }
      },
    },

    hand: { name: "Hand", s: "hand", taste: "Leertaste", cur: "grab", ab: (p, e) => schieben(e) },
  };

  const grenz = (v, m) => Math.max(0, Math.min(m, Math.round(v)));

  const ordneR = k => [
    Math.min(k[0], k[2]),
    Math.min(k[1], k[3]),
    Math.max(k[0], k[2]),
    Math.max(k[1], k[3]),
  ];

  function verhaeltnis(k, E) {
    if (M.fest == "frei") return k;
    const v = eval_(M.fest);
    let b = Math.abs(k[2] - k[0]);
    let h = Math.abs(k[3] - k[1]);
    if (E[2] >= 0 && (E[3] < 0 || b / h > v)) {
      h = b / v;
    } else {
      b = h * v;
    }
    const sx = k[2] < k[0] ? -1 : 1;
    const sy = k[3] < k[1] ? -1 : 1;
    const n = [...k];
    if (E[2] == 0) {
      n[0] = k[2] - sx * b;
    } else {
      n[2] = k[0] + sx * b;
    }
    if (E[3] == 1) {
      n[1] = k[3] - sy * h;
    } else {
      n[3] = k[1] + sy * h;
    }
    if (n.some((w, i) => w < -0.5 || w > (i % 2 ? P.h : P.b) + 0.5)) return schnitt || k;
    return n.map(Math.round);
  }

  const eval_ = t => {
    const [a, b] = t.split(":").map(Number);
    return a / b;
  };

  function schieben(e) {
    const x = e.clientX - S.x;
    const y = e.clientY - S.y;
    fl.style.cursor = "grabbing";
    return {
      bewege(q, e) {
        S.x = e.clientX - x;
        S.y = e.clientY - y;
        passtSich = false;
        zeige();
      },
      ende() {
        zeiger();
      },
      abbruch() {
        zeiger();
      },
    };
  }

  const zeiger = () =>
    (fl.style.cursor = leertaste
      ? "grab"
      : klein() && ["pinsel", "radierer"].includes(werk)
        ? "crosshair"
        : WERK[werk].cur || "crosshair");

  /* ---------- Farben und Filter: rechnen direkt mit den Bilddaten ---------- */
  // Weichzeichnen mit drei schnellen Durchgängen (fast wie Gauß)
  function weichzeichner(a, b, h, r) {
    let q = a;
    const n = Math.max(1, Math.round(r * 0.9));
    for (let d = 0; d < 3; d++) {
      for (const quer of [true, false]) {
        const o = new Float32Array(q.length);
        const L = quer ? h : b;
        const N = quer ? b : h;
        const st = quer ? 1 : b;
        for (let z = 0; z < L; z++) {
          const s = quer ? z * b : z;
          let sum = 0;
          for (let i = -n; i <= n; i++) sum += q[s + st * Math.min(N - 1, Math.max(0, i))];
          for (let i = 0; i < N; i++) {
            o[s + st * i] = sum / (2 * n + 1);
            sum += q[s + st * Math.min(N - 1, i + n + 1)] - q[s + st * Math.max(0, i - n)];
          }
        }
        q = o;
      }
    }
    return q;
  }

  const kanaele = (D, f) => {
    const n = D.width * D.height;
    const d = D.data;
    const K = [0, 1, 2, 3].map(k => {
      const a = new Float32Array(n);
      for (let i = 0; i < n; i++) a[i] = k < 3 ? (d[4 * i + k] * d[4 * i + 3]) / 255 : d[4 * i + 3];
      return a;
    });
    const R = K.map(f);
    for (let i = 0; i < n; i++) {
      const a = R[3][i];
      d[4 * i + 3] = a;
      for (let k = 0; k < 3; k++) d[4 * i + k] = a > 0.5 ? (R[k][i] * 255) / a : 0;
    }
    return D;
  };

  const jeder = (D, f) => {
    const d = D.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = f(d[i], d[i + 1], d[i + 2], i / 4);
      d[i] = r[0];
      d[i + 1] = r[1];
      d[i + 2] = r[2];
    }
    return D;
  };

  const kurve = (D, f) => {
    const t = new Uint8ClampedArray(256);
    for (let i = 0; i < 256; i++) t[i] = f(i);
    const d = D.data;
    for (let i = 0; i < d.length; i += 4) {
      d[i] = t[d[i]];
      d[i + 1] = t[d[i + 1]];
      d[i + 2] = t[d[i + 2]];
    }
    return D;
  };

  const grauW = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;

  const grauFeld = D => {
    const n = D.width * D.height;
    const a = new Float32Array(n);
    const d = D.data;
    for (let i = 0; i < n; i++) a[i] = grauW(d[4 * i], d[4 * i + 1], d[4 * i + 2]);
    return a;
  };

  const FILTER = {
    hell: {
      name: "Helligkeit und Kontrast",
      gruppe: "Farben",
      f: [
        ["h", "Helligkeit", -100, 100, 0],
        ["k", "Kontrast", -100, 100, 0],
      ],
      tu: (D, w) => {
        const k = w.k >= 0 ? 1 + (w.k / 100) * 2 : 1 + w.k / 100;
        return kurve(D, x => {
          x += w.h * 1.27;
          return (x - 127.5) * k + 127.5;
        });
      },
    },

    farbton: {
      name: "Farbton und Sättigung",
      gruppe: "Farben",
      f: [
        ["f", "Farbton", -180, 180, 0, "°"],
        ["s", "Sättigung", -100, 100, 0],
        ["h", "Helligkeit", -100, 100, 0],
      ],
      tu: (D, w) => {
        const a = (w.f * Math.PI) / 180;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const q = w.s >= 0 ? 1 + w.s / 50 : 1 + w.s / 100;
        const L = [0.299, 0.587, 0.114];
        const A = [
          [0.701, -0.587, -0.114],
          [-0.299, 0.413, -0.114],
          [-0.3, -0.588, 0.886],
        ];
        const B = [
          [0.168, 0.33, -0.497],
          [-0.328, 0.035, 0.292],
          [1.25, -1.05, -0.203],
        ];
        const m = [0, 1, 2].map(i => [0, 1, 2].map(j => L[j] + q * (c * A[i][j] + s * B[i][j])));
        const h = w.h * 1.27;
        return jeder(D, (r, g, b) => m.map(z => z[0] * r + z[1] * g + z[2] * b + h));
      },
    },

    tonwerte: {
      name: "Tonwerte",
      gruppe: "Farben",
      tonwert: true,
      f: [
        ["s", "Schwarz", 0, 240, 0],
        ["m", "Mitte", 20, 300, 100, " %"],
        ["w", "Weiß", 15, 255, 255],
      ],
      tu: (D, w) => {
        const u = Math.max(w.s + 5, w.w);
        return kurve(D, x => 255 * Math.pow(Math.min(1, Math.max(0, (x - w.s) / (u - w.s))), 100 / w.m));
      },
    },

    waerme: {
      name: "Farbtemperatur",
      gruppe: "Farben",
      f: [["t", "Kühl ↔ Warm", -100, 100, 0]],
      tu: (D, w) => jeder(D, (r, g, b) => [r + w.t * 0.55, g + w.t * 0.08, b - w.t * 0.55]),
    },

    sw: {
      name: "Schwarzweiß",
      gruppe: "Farben",
      tu: D =>
        jeder(D, (r, g, b) => {
          const v = grauW(r, g, b);
          return [v, v, v];
        }),
    },

    umkehren: { name: "Umkehren", gruppe: "Farben", tu: D => kurve(D, x => 255 - x) },

    poster: {
      name: "Posterisieren",
      gruppe: "Farben",
      f: [["n", "Stufen", 2, 16, 5]],
      tu: (D, w) => kurve(D, x => (Math.round((x / 255) * (w.n - 1)) / (w.n - 1)) * 255),
    },

    weich: {
      name: "Weichzeichnen",
      gruppe: "Filter",
      f: [["r", "Stärke", 1, 40, 5, " px"]],
      tu: (D, w) => kanaele(D, a => weichzeichner(a, D.width, D.height, w.r)),
    },

    scharf: {
      name: "Schärfen",
      gruppe: "Filter",
      f: [
        ["s", "Stärke", 0, 300, 120, " %"],
        ["r", "Radius", 1, 10, 2, " px"],
      ],
      tu: (D, w) => {
        const K = [0, 1, 2].map(k => {
          const n = D.width * D.height;
          const a = new Float32Array(n);
          for (let i = 0; i < n; i++) a[i] = D.data[4 * i + k];
          return weichzeichner(a, D.width, D.height, w.r);
        });
        return jeder(D, (r, g, b, i) => [
          r + ((r - K[0][i]) * w.s) / 100,
          g + ((g - K[1][i]) * w.s) / 100,
          b + ((b - K[2][i]) * w.s) / 100,
        ]);
      },
    },

    verpixeln: {
      name: "Verpixeln",
      gruppe: "Filter",
      f: [["n", "Größe", 2, 60, 12, " px"]],
      tu: (D, w) => {
        const b = D.width;
        const h = D.height;
        const d = D.data;
        const n = w.n;
        for (let y = 0; y < h; y += n) {
          for (let x = 0; x < b; x += n) {
            const s = [0, 0, 0, 0];
            let m = 0;
            for (let v = y; v < Math.min(h, y + n); v++) {
              for (let u = x; u < Math.min(b, x + n); u++) {
                const i = 4 * (v * b + u);
                const a = d[i + 3];
                s[0] += d[i] * a;
                s[1] += d[i + 1] * a;
                s[2] += d[i + 2] * a;
                s[3] += a;
                m++;
              }
            }
            for (let v = y; v < Math.min(h, y + n); v++) {
              for (let u = x; u < Math.min(b, x + n); u++) {
                const i = 4 * (v * b + u);
                if (s[3]) {
                  for (let k = 0; k < 3; k++) d[i + k] = s[k] / s[3];
                }
                d[i + 3] = s[3] / m;
              }
            }
          }
        }
        return D;
      },
    },

    relief: {
      name: "Relief",
      gruppe: "Filter",
      f: [["s", "Tiefe", 1, 10, 3]],
      tu: (D, w) => {
        const g = grauFeld(D);
        const b = D.width;
        const h = D.height;
        return jeder(D, (r, q, l, i) => {
          const x = i % b;
          const y = (i / b) | 0;
          const v =
            128 +
            (g[Math.max(0, y - 1) * b + Math.max(0, x - 1)] -
              g[Math.min(h - 1, y + 1) * b + Math.min(b - 1, x + 1)]) *
              w.s *
              0.5;
          return [v, v, v];
        });
      },
    },

    kanten: {
      name: "Kanten finden",
      gruppe: "Filter",
      f: [["s", "Stärke", 1, 10, 3]],
      tu: (D, w) => {
        const g = grauFeld(D);
        const b = D.width;
        const h = D.height;
        const q = (x, y) => g[Math.min(h - 1, Math.max(0, y)) * b + Math.min(b - 1, Math.max(0, x))];
        return jeder(D, (r, a, l, i) => {
          const x = i % b;
          const y = (i / b) | 0;
          const u =
            q(x + 1, y - 1) +
            2 * q(x + 1, y) +
            q(x + 1, y + 1) -
            q(x - 1, y - 1) -
            2 * q(x - 1, y) -
            q(x - 1, y + 1);
          const v =
            q(x - 1, y + 1) +
            2 * q(x, y + 1) +
            q(x + 1, y + 1) -
            q(x - 1, y - 1) -
            2 * q(x, y - 1) -
            q(x + 1, y - 1);
          const k = Math.min(255, Math.hypot(u, v) * w.s * 0.25);
          return [k, k, k];
        });
      },
    },

    bleistift: {
      name: "Bleistiftzeichnung",
      gruppe: "Filter",
      f: [["r", "Strichbreite", 1, 20, 5, " px"]],
      tu: (D, w) => {
        const g = grauFeld(D);
        const n = g.length;
        const u = new Float32Array(n);
        for (let i = 0; i < n; i++) u[i] = 255 - g[i];
        const v = weichzeichner(u, D.width, D.height, w.r);
        return jeder(D, (r, a, b, i) => {
          const k = Math.min(255, (g[i] * 255) / Math.max(1, 255 - v[i]));
          return [k, k, k];
        });
      },
    },

    oel: {
      name: "Ölgemälde",
      gruppe: "Filter",
      f: [["r", "Pinselbreite", 2, 7, 3, " px"]],
      tu: (D, w) => {
        const b = D.width;
        const h = D.height;
        const q = new Uint8ClampedArray(D.data);
        const g = grauFeld(D);
        const r = w.r;
        const o = D.data;
        const Z = new Int32Array(64);
        const A = new Float32Array(16);
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < b; x++) {
            Z.fill(0);
            for (let v = Math.max(0, y - r); v <= Math.min(h - 1, y + r); v++) {
              for (let u = Math.max(0, x - r); u <= Math.min(b - 1, x + r); u++) {
                const i = v * b + u;
                const s = g[i] >> 4;
                const k = 4 * s;
                Z[k]++;
                Z[k + 1] += q[4 * i];
                Z[k + 2] += q[4 * i + 1];
                Z[k + 3] += q[4 * i + 2];
              }
            }
            let m = 0;
            for (let s = 4; s < 64; s += 4) {
              if (Z[s] > Z[m]) m = s;
            }
            const i = 4 * (y * b + x);
            o[i] = Z[m + 1] / Z[m];
            o[i + 1] = Z[m + 2] / Z[m];
            o[i + 2] = Z[m + 3] / Z[m];
          }
        }
        void A;
        return D;
      },
    },

    rauschen: {
      name: "Rauschen",
      gruppe: "Filter",
      f: [["s", "Stärke", 1, 100, 25]],
      tu: (D, w) => {
        let z = 12345;
        const f = () => ((z = (z * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff - 0.5) * w.s * 1.6;
        return jeder(D, (r, g, b) => {
          const v = f();
          return [r + v, g + v, b + v];
        });
      },
    },

    altes: {
      name: "Altes Foto",
      gruppe: "Filter",
      f: [["s", "Stärke", 0, 100, 80, " %"]],
      tu: (D, w) => {
        const t = w.s / 100;
        return jeder(D, (r, g, b) => {
          const v = grauW(r, g, b) * 0.88 + 22;
          return [r + (v * 1.07 - r) * t, g + (v * 0.9 - g) * t, b + (v * 0.66 - b) * t];
        });
      },
    },

    vignette: {
      name: "Vignette",
      gruppe: "Filter",
      f: [
        ["s", "Stärke", 0, 100, 60, " %"],
        ["g", "Größe", 10, 100, 60, " %"],
      ],
      tu: (D, w, L) => {
        const b = D.width;
        return jeder(D, (r, g, l, i) => {
          const x = (((i % b) + L.x) / P.b) * 2 - 1;
          const y = ((((i / b) | 0) + L.y) / P.h) * 2 - 1;
          const d = Math.hypot(x, y) / 1.414;
          const t = Math.min(1, Math.max(0, (d - (w.g / 100) * 0.7) / (1.05 - (w.g / 100) * 0.7)));
          const f = 1 - (t * t * (3 - 2 * t) * w.s) / 100;
          return [r * f, g * f, l * f];
        });
      },
    },
  };

  // Filter auf die aktive Ebene anwenden, nur innerhalb der Auswahl
  function filtern(k, w, quelleC, l) {
    const f = FILTER[k];
    const maske = l.auf && l.maske;
    const c = kopie(quelleC);
    const g = g2(c);
    let D = g.getImageData(0, 0, c.width, c.height);
    if (maske) {
      const d = D.data;
      for (let i = 0; i < d.length; i += 4) {
        d[i] = d[i + 1] = d[i + 2] = d[i + 3];
        d[i + 3] = 255;
      }
    }
    D = f.tu(D, w, l);
    if (maske) {
      const d = D.data;
      for (let i = 0; i < d.length; i += 4) {
        d[i + 3] = d[i];
        d[i] = d[i + 1] = d[i + 2] = 0;
      }
    }
    g.putImageData(D, 0, 0);
    if (!AUS) return c;
    g.globalCompositeOperation = "destination-in";
    g.drawImage(AUS, -l.x, -l.y);
    const n = kopie(quelleC);
    const z = g2(n);
    z.globalCompositeOperation = "destination-out";
    z.drawImage(AUS, -l.x, -l.y);
    z.globalCompositeOperation = "lighter";
    z.drawImage(c, 0, 0);
    return n;
  }

  function filterStart(k) {
    const f = FILTER[k];
    const l = akt();
    if (!l.sicht) return W.melde("Diese Ebene ist ausgeblendet.");
    const alt = { ...l };
    schreibe(l, !!AUS);
    const feld = l.auf && l.maske ? "maske" : "c";
    const q = l[feld];
    const name = (f.gruppe == "Farben" ? "farben:" : "filter:") + k;
    if (!f.f) {
      l[feld] = filtern(k, {}, q, l);
      return tat(name);
    }
    const w = {};
    f.f.forEach(([n, , , , v]) => (w[n] = v));
    let an = true;
    let warte = 0;
    const neu = () => {
      if (warte) return;
      warte = setTimeout(() => {
        warte = 0;
        l[feld] = an ? filtern(k, w, q, l) : q;
        zeige(true);
      }, 16);
    };
    const R = f.f.map(([n, t, min, max, v, e]) =>
      regler({ k: "f-" + n, name: t, wert: v, min, max, einheit: e || "" }, x => {
        w[n] = x;
        neu();
      }),
    );
    const h = mach(`<label class="haken" data-k="vorschau"><input type="checkbox" checked> Vorschau</label>`);
    h.firstElementChild.onchange = x => {
      an = x.target.checked;
      neu();
    };
    const inhalt = [...(f.tonwert ? [verteilung(q)] : []), ...R, h];
    W.feld({
      titel: f.name,
      inhalt,
      fertig() {
        clearTimeout(warte);
        warte = 1;
        l[feld] = filtern(k, w, q, l);
        tat(name);
      },
      ab() {
        clearTimeout(warte);
        warte = 1;
        Object.assign(l, alt);
        zeige(true);
      },
    });
    neu();
  }

  // Säulenbild der Helligkeiten (Histogramm)
  function verteilung(q) {
    const D = g2(q).getImageData(0, 0, q.width, q.height).data;
    const H = new Float32Array(256);
    for (let i = 0; i < D.length; i += 4) {
      if (D[i + 3] > 10) H[Math.round(grauW(D[i], D[i + 1], D[i + 2]))]++;
    }
    const m = [...H].sort((a, b) => b - a)[4] || 1;
    const c = mach(
      '<canvas class="saeulen" width="256" height="90" role="img" aria-label="Verteilung der Helligkeiten von Schwarz bis Weiß"></canvas>',
    );
    const g = g2(c);
    for (let i = 0; i < 256; i++) {
      const h = Math.min(1, H[i] / m) * 88;
      g.fillStyle = "#11181b";
      g.fillRect(i, 90 - h, 1, h);
    }
    return c;
  }

  /* ---------- Befehle ---------- */
  const brauchAuswahl = () => AUS || (W.melde("Wähle zuerst einen Bereich aus."), null);

  const drehBild = (c, r) => {
    const n = leinwand(c.height, c.width);
    const g = g2(n);
    if (r > 0) {
      g.translate(c.height, 0);
      g.rotate(Math.PI / 2);
    } else {
      g.translate(0, c.width);
      g.rotate(-Math.PI / 2);
    }
    g.drawImage(c, 0, 0);
    return n;
  };

  const spiegelBild = (c, h) => {
    const n = leinwand(c.width, c.height);
    const g = g2(n);
    if (h) {
      g.translate(c.width, 0);
      g.scale(-1, 1);
    } else {
      g.translate(0, c.height);
      g.scale(1, -1);
    }
    g.drawImage(c, 0, 0);
    return n;
  };

  function zuschneiden(k) {
    const [x, y, u, v] = k;
    const b = u - x;
    const h = v - y;
    P.ebenen = P.ebenen.map(l => {
      const n = { ...l, orig: null };
      const x0 = Math.max(l.x, x);
      const y0 = Math.max(l.y, y);
      const x1 = Math.min(l.x + l.c.width, u);
      const y1 = Math.min(l.y + l.c.height, v);
      const t = q => {
        const c = leinwand(Math.max(1, x1 - x0), Math.max(1, y1 - y0));
        g2(c).drawImage(q, l.x - x0, l.y - y0);
        return c;
      };
      n.c = t(l.c);
      if (l.maske) n.maske = t(l.maske);
      n.x = x0 - x;
      n.y = y0 - y;
      if (l.text) n.text = { ...l.text, x: l.text.x - x, y: l.text.y - y };
      return n;
    });
    P.b = b;
    P.h = h;
    schnitt = null;
    AUS = null;
    rand = null;
    einpassen();
    tat("zuschneiden");
    zeigOptionen(true);
  }

  function skaliere(b, h) {
    const fx = b / P.b;
    const fy = h / P.h;
    const q = c => {
      let k = c;
      const B = Math.max(1, Math.round(c.width * fx));
      const H = Math.max(1, Math.round(c.height * fy));
      while (k.width > 2 * B && k.height > 2 * H) {
        const n = leinwand(k.width / 2, k.height / 2);
        g2(n).imageSmoothingQuality = "high";
        g2(n).drawImage(k, 0, 0, n.width, n.height);
        k = n;
      }
      const n = leinwand(B, H);
      const g = g2(n);
      g.imageSmoothingEnabled = !(klein() && fx >= 1);
      g.imageSmoothingQuality = "high";
      g.drawImage(k, 0, 0, B, H);
      return n;
    };
    P.ebenen = P.ebenen.map(l => ({
      ...l,
      c: q(l.c),
      maske: l.maske && q(l.maske),
      x: Math.round(l.x * fx),
      y: Math.round(l.y * fy),
      orig: null,
      text: l.text && { ...l.text, x: l.text.x * fx, y: l.text.y * fy, gr: l.text.gr * fy },
    }));
    P.b = Math.round(b);
    P.h = Math.round(h);
    AUS = null;
    rand = null;
    einpassen();
    tat("bildgroesse");
  }

  const nurZahl = l => parseFloat(l.querySelector("input").value.replace(",", ".")) || 0;

  const BEFEHL = {
    rueck: () => zurueck(-1),
    vor: () => zurueck(1),

    alles() {
      const c = leinwand(P.b, P.h);
      g2(c).fillRect(0, 0, P.b, P.h);
      auswahlSetzen(c);
      tat("auswahl:alles");
    },

    nichts() {
      if (!AUS) return;
      auswahlSetzen(null);
      tat("auswahl:nichts");
    },

    umgekehrt() {
      const c = leinwand(P.b, P.h);
      const g = g2(c);
      g.fillRect(0, 0, P.b, P.h);
      if (AUS) {
        g.globalCompositeOperation = "destination-out";
        g.drawImage(AUS, 0, 0);
      }
      auswahlSetzen(c);
      tat("auswahl:umkehren");
    },

    weicher() {
      if (!brauchAuswahl()) return;
      const f = zahl(
        { k: "weich", name: "Breite der weichen Kante", einheit: "px", wert: 8, min: 1, max: 100 },
        () => {},
      );
      W.dialog({
        titel: "Weiche Kante",
        inhalt: ["<p>Der Rand der Auswahl läuft langsam aus. So fällt ein Übergang weniger auf.</p>", f],
        knoepfe: [
          [
            "Übernehmen",
            () => {
              auswahlSetzen(weichC(AUS, nurZahl(f) || 8));
              tat("auswahl:weich");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    wachsen() {
      if (!brauchAuswahl()) return;
      const f = zahl(
        { k: "weit", name: "Vergrößern um", einheit: "px", wert: 4, min: -60, max: 60 },
        () => {},
      );
      W.dialog({
        titel: "Auswahl vergrößern oder verkleinern",
        inhalt: ["<p>Eine negative Zahl macht die Auswahl kleiner.</p>", f],
        knoepfe: [
          [
            "Übernehmen",
            () => {
              const r = nurZahl(f);
              const c = leinwand(P.b, P.h);
              const g = g2(c);
              const q = (z, n) => {
                for (let i = 0; i < 32; i++) {
                  const a = (i / 16) * Math.PI;
                  z.drawImage(n, Math.cos(a) * Math.abs(r), Math.sin(a) * Math.abs(r));
                }
                z.drawImage(n, 0, 0);
              };
              if (r >= 0) {
                q(g, AUS);
              } else {
                const u = leinwand(P.b, P.h);
                const v = g2(u);
                v.fillRect(0, 0, P.b, P.h);
                v.globalCompositeOperation = "destination-out";
                v.drawImage(AUS, 0, 0);
                const t = leinwand(P.b, P.h);
                q(g2(t), u);
                g.drawImage(AUS, 0, 0);
                g.globalCompositeOperation = "destination-out";
                g.drawImage(t, 0, 0);
              }
              auswahlSetzen(c);
              tat("auswahl:weit");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    entfernen() {
      if (!AUS) {
        const l = akt();
        if (P.ebenen.length > 1) return BEFEHL.eloeschen();
        return W.melde("Wähle zuerst einen Bereich aus.");
      }
      const l = akt();
      schreibe(l);
      const g = g2(l.auf && l.maske ? l.maske : l.c);
      g.globalCompositeOperation = "destination-out";
      g.drawImage(AUS, -l.x, -l.y);
      tat("entfernen");
    },

    fuelleV() {
      einfaerben(voll(M.vorn), null, "fuellen");
    },

    kopieren() {
      const l = akt();
      if (AUS) {
        const n = P.ebenen.length;
        const e = herauslesen(false);
        if (e) {
          F.ablage = { ...e };
          P.ebenen = P.ebenen.filter(x => x != e);
          P.akt = l.id;
          void n;
        }
      } else {
        F.ablage = { ...l };
      }
      ablage = F.ablage;
      W.melde("Kopiert.");
    },

    einfuegen() {
      if (!ablage) return;
      const e = ebene(ablage.name + " Kopie", kopie(ablage.c), ablage.x, ablage.y, {
        maske: ablage.maske && kopie(ablage.maske),
      });
      P.ebenen.splice(P.ebenen.indexOf(akt()) + 1, 0, e);
      P.akt = e.id;
      tat("ebene:einfuegen");
    },

    aufEbene() {
      if (!brauchAuswahl()) return;
      const e = herauslesen(false);
      if (!e) return W.melde("In der Auswahl ist auf dieser Ebene nichts.");
      auswahlSetzen(null);
      tat("ebene:ausschnitt");
    },

    eneu() {
      const n = P.ebenen.reduce((m, e) => Math.max(m, +(/^Ebene (\d+)$/.exec(e.name) || [])[1] || 0), 0) + 1;
      const e = ebene("Ebene " + n, leinwand(P.b, P.h));
      P.ebenen.splice(P.ebenen.indexOf(akt()) + 1, 0, e);
      P.akt = e.id;
      tat("ebene:neu");
    },

    edoppelt() {
      const l = akt();
      const e = {
        ...l,
        id: "e" + nr++,
        name: l.name.replace(/ Kopie$/, "") + " Kopie",
        c: kopie(l.c),
        maske: l.maske && kopie(l.maske),
      };
      P.ebenen.splice(P.ebenen.indexOf(l) + 1, 0, e);
      P.akt = e.id;
      tat("ebene:doppelt");
    },

    eloeschen() {
      if (P.ebenen.length < 2) return W.melde("Eine Ebene muss übrig bleiben.");
      const i = P.ebenen.indexOf(akt());
      P.ebenen.splice(i, 1);
      P.akt = P.ebenen[Math.min(i, P.ebenen.length - 1)].id;
      tat("ebene:weg");
    },

    ehoch: () => tausch(1),
    erunter: () => tausch(-1),

    evereinen() {
      const i = P.ebenen.indexOf(akt());
      if (i < 1) return W.melde("Darunter liegt keine Ebene.");
      const u = P.ebenen[i - 1];
      const c = setzeZusammen(leinwand(P.b, P.h), [{ ...u, deck: 1, modus: "source-over" }, akt()]);
      P.ebenen.splice(i - 1, 2, ebene(u.name, c, 0, 0, { deck: u.deck, modus: u.modus }));
      P.akt = P.ebenen[i - 1].id;
      tat("ebene:vereinen");
    },

    flach() {
      const c = gesamt();
      P.ebenen = [ebene("Hintergrund", c)];
      P.akt = P.ebenen[0].id;
      tat("ebene:flach");
    },

    maskeNeu() {
      const l = akt();
      if (l.maske) return W.melde("Diese Ebene hat schon eine Maske.");
      if (l == P.ebenen[0] && P.ebenen.length == 1) {
        W.melde("Hinter dieser Ebene liegt nichts. Versteckte Stellen werden durchsichtig.");
      }
      l.maske = leinwand(l.c.width, l.c.height);
      const g = g2(l.maske);
      if (AUS) {
        g.drawImage(AUS, -l.x, -l.y);
        auswahlSetzen(null);
      } else {
        g.fillRect(0, 0, l.c.width, l.c.height);
      }
      l.orig = null;
      l.auf = true;
      P.ebenen.forEach(e => {
        if (e != l) e.auf = false;
      });
      tat("maske:neu");
    },

    maskeWeg() {
      const l = akt();
      if (!l.maske) return W.melde("Diese Ebene hat keine Maske.");
      l.maske = null;
      l.auf = false;
      l.orig = null;
      tat("maske:weg");
    },

    maskeAn() {
      const l = akt();
      if (!l.maske) return W.melde("Diese Ebene hat keine Maske.");
      const m = l.maske;
      schreibe(l, false);
      const g = g2(l.c);
      g.globalCompositeOperation = "destination-in";
      g.drawImage(m, 0, 0);
      l.maske = null;
      l.auf = false;
      tat("maske:anwenden");
    },

    maskeUm() {
      const l = akt();
      if (!l.maske) return W.melde("Diese Ebene hat keine Maske.");
      const c = leinwand(l.c.width, l.c.height);
      const g = g2(c);
      g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = "destination-out";
      g.drawImage(l.maske, 0, 0);
      l.maske = c;
      l.orig = null;
      tat("maske:umkehren");
    },

    spiegelh: () => ebeneSpiegeln(true),
    spiegelv: () => ebeneSpiegeln(false),
    drehr: () => bildDrehen(1),
    drehl: () => bildDrehen(-1),

    bspiegel() {
      P.ebenen = P.ebenen.map(l => ({
        ...l,
        c: spiegelBild(l.c, true),
        maske: l.maske && spiegelBild(l.maske, true),
        x: P.b - l.x - l.c.width,
        orig: null,
        text: null,
      }));
      auswahlSetzen(null);
      tat("bild:spiegeln");
    },

    aufAuswahl() {
      if (!brauchAuswahl()) return;
      const k = inhalt(AUS);
      zuschneiden([k[0], k[1], k[0] + k[2], k[1] + k[3]]);
    },

    groesse() {
      const v = P.b / P.h;
      const b = zahl({ k: "b", name: "Breite", einheit: "px", wert: P.b, min: 1, max: 4000 }, w => {
        if (f.firstElementChild.checked) h.setze(Math.round(w / v));
      });
      const h = zahl({ k: "h", name: "Höhe", einheit: "px", wert: P.h, min: 1, max: 4000 }, w => {
        if (f.firstElementChild.checked) b.setze(Math.round(w * v));
      });
      const f = mach(
        '<label class="haken"><input type="checkbox" checked> Seitenverhältnis behalten</label>',
      );
      W.dialog({
        titel: "Bildgröße",
        inhalt: [
          `<p>Jetzt: ${P.b} × ${P.h} Pixel. Beim Verkleinern gehen Pixel verloren, beim Vergrößern entstehen keine neuen Einzelheiten.</p>`,
          b,
          h,
          f,
        ],
        knoepfe: [
          [
            "Skalieren",
            () => {
              const x = Math.round(nurZahl(b));
              const y = Math.round(nurZahl(h));
              if (x < 1 || y < 1 || x * y > 12e6) {
                W.melde("Diese Größe geht nicht.");
                return false;
              }
              skaliere(x, y);
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    flaeche() {
      const b = zahl({ k: "b", name: "Breite", einheit: "px", wert: P.b, min: 1, max: 4000 }, () => {});
      const h = zahl({ k: "h", name: "Höhe", einheit: "px", wert: P.h, min: 1, max: 4000 }, () => {});
      W.dialog({
        titel: "Leinwandgröße",
        inhalt: ["<p>Das Bild selbst bleibt gleich groß. Es bekommt mehr oder weniger Rand.</p>", b, h],
        knoepfe: [
          [
            "Übernehmen",
            () => {
              const x = Math.round(nurZahl(b));
              const y = Math.round(nurZahl(h));
              if (x < 1 || y < 1 || x * y > 12e6) return false;
              const dx = Math.round((x - P.b) / 2);
              const dy = Math.round((y - P.h) / 2);
              P.ebenen.forEach(l => schieb(l, dx, dy));
              P.b = x;
              P.h = y;
              auswahlSetzen(null);
              einpassen();
              tat("leinwand");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },
  };

  let ablage = null;

  const tausch = d => {
    const i = P.ebenen.indexOf(akt());
    const j = i + d;
    if (!P.ebenen[j]) return;
    [P.ebenen[i], P.ebenen[j]] = [P.ebenen[j], P.ebenen[i]];
    tat("ebene:reihe");
  };

  function ebeneSpiegeln(h) {
    const l = akt();
    const o = formVon(l);
    if (!o) return;
    if (l.text || l.orig || l.c.width != P.b || l.c.height != P.h) {
      l.text = null;
      formAnwenden(l, h ? { ...o, sx: -o.sx, w: -o.w } : { ...o, sx: -o.sx, w: Math.PI - o.w });
    } else {
      schreibe(l);
      l.c = spiegelBild(l.c, h);
      if (l.maske) l.maske = spiegelBild(l.maske, h);
    }
    tat("spiegeln");
  }

  function bildDrehen(r) {
    const [b, h] = [P.b, P.h];
    P.ebenen = P.ebenen.map(l => ({
      ...l,
      c: drehBild(l.c, r),
      maske: l.maske && drehBild(l.maske, r),
      x: r > 0 ? h - l.y - l.c.height : l.y,
      y: r > 0 ? l.x : b - l.x - l.c.width,
      orig: null,
      text: null,
    }));
    P.b = h;
    P.h = b;
    auswahlSetzen(null);
    einpassen();
    tat("bild:drehen");
  }

  /* ---------- Dateien ---------- */
  let dname = "bild";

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
        .replace(/[^\wäöüÄÖÜß -]/g, "") || "bild");

  const blobVon = (c, t = "image/png", q) => new Promise(j => c.toBlob(j, t, q));

  const mitWeiss = c => {
    const n = leinwand(c.width, c.height);
    const g = g2(n);
    g.fillStyle = "#fff";
    g.fillRect(0, 0, n.width, n.height);
    g.drawImage(c, 0, 0);
    return n;
  };

  const bildC = (b, max = 1600) => {
    const m = Math.min(1, max / Math.max(b.naturalWidth, b.naturalHeight));
    const c = leinwand(b.naturalWidth * m, b.naturalHeight * m);
    const g = g2(c);
    g.imageSmoothingQuality = "high";
    g.drawImage(b, 0, 0, c.width, c.height);
    return c;
  };

  const DATEI = {
    neu() {
      const [b, h] = [
        ["b", "Breite", 800],
        ["h", "Höhe", 600],
      ].map(([k, n, w]) => zahl({ k, name: n, einheit: "px", wert: w, min: 1, max: 3000 }, () => {}));
      const f = mach(
        `<label class="wzahl"><span>Hintergrund</span><select><option value="#ffffff">Weiß</option><option value="">Durchsichtig</option></select></label>`,
      );
      W.dialog({
        titel: "Neues Bild",
        inhalt: [
          "<p>Das jetzige Bild wird geschlossen. Speichere es vorher, wenn du es noch brauchst.</p>",
          b,
          h,
          f,
        ],
        knoepfe: [
          [
            "Neu anfangen",
            () => {
              const x = Math.round(nurZahl(b));
              const y = Math.round(nurZahl(h));
              if (x < 1 || y < 1 || x * y > 12e6) return false;
              uebernimm(leer(x, y, f.querySelector("select").value));
              WERKSTATT.tat("neu");
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
    },

    oeffnen() {
      dateiwahl(".ora,image/png,image/jpeg,image/gif,image/webp,.xcf", async f => {
        try {
          if (/\.xcf$/i.test(f.name)) {
            return W.melde(
              "XCF-Dateien kann nur GIMP öffnen. Speichere das Bild in GIMP als .ora oder .png.",
              true,
            );
          }
          if (/\.ora$/i.test(f.name)) {
            uebernimm(await liesOra(f));
          } else {
            const c = bildC(await ladeBild(f));
            const d = leer(c.width, c.height);
            d.ebenen = [ebene("Hintergrund", c)];
            d.akt = d.ebenen[0].id;
            uebernimm(d);
          }
          dname = f.name.replace(/\.\w+$/, "");
          WERKSTATT.tat("oeffnen");
        } catch (e) {
          W.melde("Diese Datei lässt sich nicht öffnen.");
        }
      });
    },

    einfuegen() {
      dateiwahl("image/png,image/jpeg,image/gif,image/webp", f => alsEbene(f, f.name.replace(/\.\w+$/, "")));
    },

    // Bilder zum Einfügen, in den Inhalten bei sammlung: [["Hintergründe", [["bild.jpg", "Marienplatz"]], true], …].
    // true: Das Bild kommt ganz nach hinten und füllt die Fläche.
    sammlung() {
      const S = p0.sammlung || [];
      const nimm = async (datei, name, hinten) => {
        d.close();
        if (!hinten) return alsEbene(datei, name);
        const b = await ladeBild(datei);
        const m = Math.max(P.b / b.naturalWidth, P.h / b.naturalHeight);
        const [w, h] = [b.naturalWidth * m, b.naturalHeight * m];
        const c = leinwand(P.b, P.h);
        const g = g2(c);
        g.imageSmoothingQuality = "high";
        g.drawImage(b, (P.b - w) / 2, (P.h - h) / 2, w, h);
        const e = ebene(name.slice(0, 20), c);
        P.ebenen = [e, ...P.ebenen.slice(1)];
        P.akt = e.id;
        tat("ebene:hintergrund");
      };
      const d = W.dialog({
        titel: "Sammlung",
        inhalt: S.map(([t, B, hinten]) => {
          const x = mach(`<section class="sammlung"><h3>${t}</h3><div></div></section>`);
          for (const [datei, name] of B) {
            const k = mach(`<button type="button"><img src="${datei}" alt=""><span>${name}</span></button>`);
            k.onclick = () => nimm(datei, name, hinten);
            x.lastElementChild.append(k);
          }
          return x;
        }),
        knoepfe: [["Schließen"]],
      });
      d.classList.add("breit");
    },

    projekt() {
      const n = namensfeld();
      W.dialog({
        titel: "Projekt speichern",
        inhalt: [
          "<p>In einer <b>.ora</b>-Datei bleiben alle Ebenen und Masken erhalten. Du kannst sie hier wieder öffnen und weiterarbeiten. Auch GIMP kann sie lesen.</p>",
          n,
        ],
        knoepfe: [
          [
            "Speichern",
            () => {
              const d = nameAus(n);
              oraDatei().then(b => {
                speichere(b, d + ".ora");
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

    exportieren() {
      const q = gesamt();
      const n = namensfeld();
      const art = mach(
        `<span class="wahl2" role="group" aria-label="Format"><button type="button" aria-pressed="true">PNG</button><button type="button" aria-pressed="false">JPG</button></span>`,
      );
      const c = mach('<canvas class="vorschau" width="440" height="200"></canvas>');
      const t = mach('<p class="klein"></p>');
      const r = regler({ k: "qual", name: "Qualität", wert: 85, min: 1, max: 100 }, () => neu());
      let typ = "png";
      let blob;
      let lauf = 0;
      r.hidden = true;
      const neu = async () => {
        const m = ++lauf;
        const b = await blobVon(
          typ == "jpg" ? mitWeiss(q) : q,
          typ == "jpg" ? "image/jpeg" : "image/png",
          +r.querySelector("input").value / 100,
        );
        if (m != lauf) return;
        blob = b;
        const i = await ladeBild(b);
        if (m != lauf) return;
        const g = g2(c);
        const z = klein() ? Math.max(1, Math.floor(Math.min(440 / q.width, 200 / q.height))) : 2;
        const b2 = Math.min(q.width, 440 / z);
        const h2 = Math.min(q.height, 200 / z);
        c.width = b2 * z;
        c.height = h2 * z;
        g.imageSmoothingEnabled = false;
        g.drawImage(i, (q.width - b2) / 2, (q.height - h2) / 2, b2, h2, 0, 0, b2 * z, h2 * z);
        t.innerHTML = `Ausschnitt aus der Mitte, ${z}-fach vergrößert. Das ganze Bild: ${q.width} × ${q.height} Pixel, <b>${groesse(b.size)}</b>`;
      };
      [...art.children].forEach(
        (b, i) =>
          (b.onclick = () => {
            typ = i ? "jpg" : "png";
            [...art.children].forEach(x => x.setAttribute("aria-pressed", x == b));
            r.hidden = !i;
            WERKSTATT.tat("format:" + typ);
            neu();
          }),
      );
      W.dialog({
        titel: "Exportieren",
        inhalt: [
          "<p>PNG verliert nichts und kann durchsichtig sein. JPG macht Fotos viel kleiner, lässt dafür aber Einzelheiten weg.</p>",
          art,
          r,
          c,
          t,
          n,
        ],
        knoepfe: [
          [
            "Exportieren",
            () => {
              if (!blob) return false;
              speichere(blob, nameAus(n) + "." + typ);
              WERKSTATT.tat("exportieren:" + typ);
            },
            true,
          ],
          ["Abbrechen"],
        ],
      });
      neu();
    },

    start() {
      W.dialog({
        titel: "Von vorne anfangen",
        inhalt: WERKSTATT.p()?.pruefung
          ? "<p>Dein Bild in dieser Aufgabe wird gelöscht, und das Startbild ist wieder da.</p>"
          : "<p>Das Bild und alle Aufträge werden auf den Anfang zurückgesetzt.</p>",
        knoepfe: [["Zurücksetzen", () => WERKSTATT.neuAnfangen(), true], ["Abbrechen"]],
      });
    },
  };

  async function alsEbene(q, name, wo) {
    try {
      const c = bildC(await ladeBild(q));
      const m = Math.min(1, (P.b * 0.8) / c.width, (P.h * 0.8) / c.height);
      const e = ebene((name || "Bild").slice(0, 20), c);
      P.ebenen.push(e);
      P.akt = e.id;
      formAnwenden(e, {
        c,
        m: null,
        cx: wo?.[0] ?? P.b / 2,
        cy: wo?.[1] ?? P.h / 2,
        b: wo?.[2] ?? c.width * m,
        h: wo?.[3] ?? c.height * m,
        w: 0,
        sx: 1,
      });
      tat("ebene:bild");
      werkzeug("form");
    } catch (e) {
      W.melde("Dieses Bild lässt sich nicht öffnen.");
    }
  }

  function leer(b, h, farbe) {
    const c = leinwand(b, h);
    if (farbe) {
      const g = g2(c);
      g.fillStyle = farbe;
      g.fillRect(0, 0, b, h);
    }
    const e = ebene("Hintergrund", c);
    return { b, h, ebenen: [e], akt: e.id };
  }

  function uebernimm(d) {
    P = F.P = d;
    AUS = null;
    rand = null;
    schnitt = null;
    quelle = versatz = null;
    einpassen();
    tat("");
    zeigOptionen(true);
  }

  // OpenRaster (.ora) ist ein ZIP-Archiv mit PNG-Bildern und einer Beschreibung der Ebenen
  const { zip, entzippe } = WERKSTATT;
  const MODUSNAME = { "source-over": "svg:src-over" };

  async function oraDatei() {
    const b = async c => new Uint8Array(await (await blobVon(c)).arrayBuffer());
    const E = new TextEncoder();
    const L = [["mimetype", E.encode("image/openraster")]];
    const q = gesamt();
    const D = [];
    const X = [];
    let i = 0;
    for (const l of P.ebenen) {
      const c = l.maske
        ? (() => {
            const k = kopie(l.c);
            const g = g2(k);
            g.globalCompositeOperation = "destination-in";
            g.drawImage(l.maske, 0, 0);
            return k;
          })()
        : l.c;
      L.push([`data/ebene${i}.png`, await b(c)]);
      if (l.maske) {
        L.push([`werkstatt/ebene${i}.png`, await b(l.c)]);
        L.push([`werkstatt/maske${i}.png`, await b(l.maske)]);
      }
      D.push({
        name: l.name,
        sicht: l.sicht,
        deck: l.deck,
        modus: l.modus,
        x: l.x,
        y: l.y,
        maske: !!l.maske,
        text: l.text,
      });
      X.unshift(
        `<layer name="${WERKSTATT.sauber(l.name)}" src="data/ebene${i}.png" x="${l.x}" y="${l.y}" opacity="${l.deck}" visibility="${l.sicht ? "visible" : "hidden"}" composite-op="${MODUSNAME[l.modus] || "svg:" + l.modus}"/>`,
      );
      i++;
    }
    const m = Math.min(1, 256 / Math.max(P.b, P.h));
    const v = leinwand(P.b * m, P.h * m);
    g2(v).drawImage(q, 0, 0, v.width, v.height);
    L.push(
      [
        "stack.xml",
        E.encode(
          `<?xml version="1.0" encoding="UTF-8"?>\n<image version="0.0.3" w="${P.b}" h="${P.h}"><stack>${X.join("")}</stack></image>`,
        ),
      ],
      ["werkstatt/projekt.json", E.encode(JSON.stringify({ b: P.b, h: P.h, ebenen: D }))],
      ["mergedimage.png", await b(q)],
      ["Thumbnails/thumbnail.png", await b(v)],
    );
    return zip(L, "image/openraster");
  }

  async function liesOra(f) {
    const Z = await entzippe(f);
    const c = async n => {
      const b = await ladeBild(Z[n]);
      const k = leinwand(b.naturalWidth, b.naturalHeight);
      g2(k).drawImage(b, 0, 0);
      return k;
    };
    if (Z["werkstatt/projekt.json"]) {
      const d = JSON.parse(await Z["werkstatt/projekt.json"].text());
      const E = [];
      for (let i = 0; i < d.ebenen.length; i++) {
        const l = d.ebenen[i];
        E.push(
          ebene(
            String(l.name).slice(0, 40),
            await c(l.maske ? `werkstatt/ebene${i}.png` : `data/ebene${i}.png`),
            +l.x || 0,
            +l.y || 0,
            {
              sicht: !!l.sicht,
              deck: +l.deck,
              modus: MODI.some(m => m[0] == l.modus) ? l.modus : "source-over",
              maske: l.maske ? await c(`werkstatt/maske${i}.png`) : null,
              text: l.text && SCHRIFTEN[l.text.schrift] ? l.text : null,
            },
          ),
        );
      }
      return { b: +d.b, h: +d.h, ebenen: E, akt: E.at(-1).id };
    }
    const x = new DOMParser().parseFromString(await Z["stack.xml"].text(), "text/xml");
    const w = x.documentElement;
    const E = [];
    for (const l of [...x.querySelectorAll("layer")].reverse()) {
      const n = l.getAttribute("src");
      if (!Z[n]) continue;
      const m = (l.getAttribute("composite-op") || "").replace("svg:", "");
      E.push(
        ebene(
          (l.getAttribute("name") || "Ebene").slice(0, 40),
          await c(n),
          +l.getAttribute("x") || 0,
          +l.getAttribute("y") || 0,
          {
            sicht: l.getAttribute("visibility") != "hidden",
            deck: +(l.getAttribute("opacity") ?? 1),
            modus: MODI.some(k => k[0] == m) ? m : "source-over",
          },
        ),
      );
    }
    if (!E.length) throw 0;
    return { b: +w.getAttribute("w"), h: +w.getAttribute("h"), ebenen: E, akt: E.at(-1).id };
  }

  /* ---------- Leiste zum Werkzeug und Seitenleiste ---------- */
  function werkzeug(w) {
    if (W.nur && werk && !W.nur.has(w)) return;
    const alt = werk;
    werk = w;
    quelleSetzen = false;
    if (w != "zuschneiden") schnitt = null;
    W.werkzeuge.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k == w));
    W.tastenText(WERK[w].strg, WERK[w].shift);
    zeiger();
    zeigOptionen(true);
    zeige();
    if (alt != w) WERKSTATT.tat("werkzeug:" + w);
  }

  const hinweis = t => mach(`<p class="hinw">${t}</p>`);

  const haken = (k, t, v) => {
    const l = mach(
      `<label class="haken" data-k="${k}"><input type="checkbox"${M[v] ? " checked" : ""}> ${t}</label>`,
    );
    l.firstElementChild.onchange = e => {
      M[v] = e.target.checked;
    };
    return l;
  };

  const wahl = (k, L, v, tu) => {
    const w = mach(
      `<span class="wahl2" role="group" data-k="${k}">${L.map(([a, t]) => `<button type="button" data-w="${a}" aria-pressed="${M[v] == a}">${t}</button>`).join("")}</span>`,
    );
    w.onclick = e => {
      const b = e.target.closest("button");
      if (!b) return;
      M[v] = b.dataset.w;
      [...w.children].forEach(x => x.setAttribute("aria-pressed", x == b));
      tu?.();
    };
    return w;
  };

  const tk = (k, t, f, s) => {
    const b = knopf({ k, s, name: t, text: t });
    b.onclick = f;
    return b;
  };

  let formF = null;
  let schnF = null;

  function zeigOptionen(neu) {
    if (!neu && W.optInhalt.children.length) return;
    const Q = [];
    const gr = () =>
      klein()
        ? regler({ k: "gr", name: "Größe", wert: M.stift, min: 1, max: 8 }, w => {
            M.stift = w;
            zeige();
          })
        : regler({ k: "gr", name: "Größe", wert: M.gr, min: 1, max: 200 }, w => {
            M.gr = w;
            zeige();
          });
    const ha = () =>
      klein()
        ? []
        : [
            regler({ k: "haerte", name: "Härte", wert: M.haerte, min: 0, max: 100 }, w => {
              M.haerte = w;
            }),
          ];
    const de = () =>
      regler({ k: "deckP", name: "Deckkraft", wert: M.deck, min: 1, max: 100 }, w => {
        M.deck = w;
      });
    const modus = () =>
      wahl(
        "modusA",
        [
          ["neu", "Neu"],
          ["plus", "Dazu"],
          ["minus", "Weg"],
        ],
        "modusA",
      );
    const weich = () =>
      regler({ k: "weich", name: "Weiche Kante", wert: M.weich, min: 0, max: 40 }, w => {
        M.weich = w;
      });
    formF = schnF = null;
    if (werk == "verschieben") {
      Q.push(
        hinweis(
          AUS
            ? "Ziehe: Der ausgewählte Teil wird verschoben. Mit Strg wird er kopiert."
            : "Ziehe eine Ebene an eine andere Stelle.",
        ),
        haken("auto", "Ebene beim Klicken wählen", "auto"),
      );
    }
    if (werk == "form") {
      const o = formVon(akt());
      if (o) {
        const u = (k, n, e, f) =>
          zahl({ k, name: n, einheit: e, wert: 0, breit: 50, min: k == "fw" ? -1e4 : 2, max: 6000 }, w => {
            const l = akt();
            formAnwenden(l, f({ ...formVon(l) }, w));
            tat("form:" + (k == "fw" ? "drehen" : "groesse"));
            formWerte();
          });
        formF = {
          b: u("fb", "Breite", "px", (o, w) => ({ ...o, h: (o.h * w) / o.b, b: w })),
          h: u("fh", "Höhe", "px", (o, w) => ({ ...o, b: (o.b * w) / o.h, h: w })),
          w: u("fw", "Winkel", "°", (o, w) => ({ ...o, w: (w * Math.PI) / 180 })),
        };
        Q.push(formF.b, formF.h, formF.w, tk("spiegelh", "Spiegeln", BEFEHL.spiegelh, "spiegelh"));
      } else {
        Q.push(hinweis("Auf dieser Ebene ist nichts zu sehen. Wähle bei „Ebenen“ eine andere aus."));
      }
    }
    if (werk == "rechteck" || werk == "ellipse") {
      Q.push(modus(), haken("gleich", werk == "ellipse" ? "Kreis" : "Quadrat", "gleich"), weich());
    }
    if (werk == "lasso") Q.push(modus(), weich(), hinweis("Fahre um den Bereich herum."));
    if (werk == "zauberstab") {
      Q.push(
        modus(),
        regler({ k: "tol", name: "Toleranz", wert: M.tol, min: 0, max: 100 }, w => {
          M.tol = w;
        }),
        haken("zus", "nur zusammenhängend", "zus"),
        haken("alle", "alle Ebenen", "alle"),
        weich(),
      );
    }
    if (["pinsel", "radierer"].includes(werk)) Q.push(gr(), ...ha(), de());
    if (werk == "pixelstift") {
      Q.push(
        regler({ k: "gr", name: "Größe", wert: M.stift, min: 1, max: 8 }, w => {
          M.stift = w;
          zeige();
        }),
        hinweis("Ein Klick färbt genau ein Pixel."),
      );
    }
    if (werk == "klonen") {
      Q.push(
        tk(
          "quelle",
          quelleSetzen ? "Klicke jetzt ins Bild" : "Quelle setzen",
          () => {
            quelleSetzen = true;
            zeigOptionen(true);
          },
          "klon",
        ),
        gr(),
        ...ha(),
        haken("folgt", "Abstand merken", "folgt"),
        haken("alle", "alle Ebenen", "alle"),
      );
    }
    if (werk == "klonen" && quelleSetzen) Q[0].setAttribute("aria-pressed", true);
    if (werk == "fuellen") {
      Q.push(
        ...(klein()
          ? []
          : [
              regler({ k: "tol", name: "Toleranz", wert: M.tol, min: 0, max: 100 }, w => {
                M.tol = w;
              }),
            ]),
        haken("zus", "nur zusammenhängend", "zus"),
        hinweis("Klicke auf eine Fläche. Sie bekommt die Vordergrundfarbe."),
      );
    }
    if (werk == "verlauf") {
      Q.push(
        wahl(
          "verlaufArt",
          [
            ["farbe", "Farbe zu Farbe"],
            ["weg", "Farbe zu durchsichtig"],
          ],
          "verlauf",
        ),
        wahl(
          "verlaufForm",
          [
            ["gerade", "Gerade"],
            ["rund", "Rund"],
          ],
          "form",
        ),
        hinweis("Ziehe eine Linie."),
      );
    }
    if (werk == "pipette") Q.push(hinweis("Klicke auf eine Farbe im Bild."));
    if (werk == "text") {
      const l = akt();
      const t = mach(
        `<label class="wzahl" data-k="text"><span>Text</span><input type="text" maxlength="60" autocomplete="off" style="width:200px"></label>`,
      );
      const f = t.querySelector("input");
      const s = mach(
        `<label class="wzahl" data-k="schrift"><span>Schrift</span><select>${Object.entries(SCHRIFTEN)
          .map(([k, s]) => `<option value="${k}"${k == M.schrift ? " selected" : ""}>${s.name}</option>`)
          .join("")}</select></label>`,
      );
      const neuT = (x, fertig) => {
        const l = akt();
        if (!l.text) return;
        l.text = { ...l.text, ...x };
        textMalen(l);
        zeige(true);
        if (fertig) tat("text");
      };
      f.value = l.text ? l.text.text : M.text;
      f.oninput = () => {
        M.text = f.value;
        neuT({ text: f.value });
      };
      f.onchange = () => neuT({ text: f.value }, true);
      f.onkeydown = e => {
        if (e.key == "Enter" || e.key == "Escape") {
          f.blur();
          W.e.focus({ preventScroll: true });
        }
        e.stopPropagation();
      };
      s.querySelector("select").onchange = e => {
        M.schrift = e.target.value;
        neuT({ schrift: M.schrift }, true);
      };
      Q.push(
        t,
        s,
        zahl(
          {
            k: "tgr",
            name: "Größe",
            einheit: "px",
            wert: l.text ? l.text.gr : M.tgr,
            min: 4,
            max: 800,
            breit: 48,
          },
          w => {
            M.tgr = w;
            neuT({ gr: w }, true);
          },
        ),
        ...(l.text ? [] : [hinweis("Klicke ins Bild.")]),
      );
    }
    if (werk == "zuschneiden") {
      const v = mach(
        `<label class="wzahl" data-k="format"><span>Format</span><select>${[
          ["frei", "frei"],
          ["1:1", "1 : 1 (Profilbild)"],
          ["16:9", "16 : 9 (Bildschirm)"],
          ["9:16", "9 : 16 (Handy)"],
          ["4:3", "4 : 3"],
          ["3:2", "3 : 2 (Foto)"],
        ]
          .map(([a, t]) => `<option value="${a}"${M.fest == a ? " selected" : ""}>${t}</option>`)
          .join("")}</select></label>`,
      );
      v.querySelector("select").onchange = e => {
        M.fest = e.target.value;
        if (M.fest != "frei") {
          const q = eval_(M.fest);
          const m = [P.b / 2, P.h / 2];
          const b = Math.min(P.b * 0.8, P.h * 0.8 * q);
          schnitt = [m[0] - b / 2, m[1] - b / q / 2, m[0] + b / 2, m[1] + b / q / 2].map(Math.round);
          zeigOptionen(true);
          zeige();
        }
      };
      Q.push(v);
      if (schnitt) {
        schnF = mach('<p class="hinw"></p>');
        Q.push(
          schnF,
          tk("schneide", "Zuschneiden", () => zuschneiden(ordneR(schnitt)), "schere"),
        );
        Q.at(-1).classList.add("haupt");
        schnittWerte();
      } else {
        Q.push(hinweis("Ziehe einen Rahmen um den Teil, der übrig bleiben soll."));
      }
    }
    if (werk == "hand") Q.push(hinweis("Ziehe das Bild an eine andere Stelle."));
    W.optInhalt.replaceChildren(...Q);
    formWerte();
  }

  const formWerte = () => {
    if (!formF) return;
    const o = formVon(akt());
    if (o) {
      formF.b.setze(Math.round(o.b));
      formF.h.setze(Math.round(o.h));
      formF.w.setze(Math.round((o.w * 180) / Math.PI));
    }
  };

  const schnittWerte = () => {
    if (schnF && schnitt) {
      schnF.textContent = `${Math.abs(schnitt[2] - schnitt[0])} × ${Math.abs(schnitt[3] - schnitt[1])} Pixel`;
    }
  };

  let FT = {};
  let ET;

  function bauFarbe() {
    const e = mach(
      `<div class="farbtafel"><div class="wahl2 gross" role="group" aria-label="Welche Farbe?"><button type="button" data-k="vorn"><i></i>Vordergrund</button><button type="button" data-k="hinten"><i></i>Hintergrund</button></div></div>`,
    );
    const [a, b] = e.firstElementChild.children;
    a.onclick = () => {
      M.ziel = "vorn";
      zeigFarbe();
    };
    b.onclick = () => {
      M.ziel = "hinten";
      zeigFarbe();
    };
    const w = farbwahl({}, (f, fertig) => {
      M[M.ziel] = f;
      zeigFarbe();
      const l = akt();
      if (M.ziel == "vorn" && werk == "text" && l.text) {
        l.text = { ...l.text, farbe: f };
        textMalen(l);
        zeige(true);
        if (fertig) tat("text");
      }
    });
    const t = tk("tauschen", "Farben tauschen (X)", () => {
      [M.vorn, M.hinten] = [M.hinten, M.vorn];
      zeigFarbe();
    });
    const m = mach(
      '<p class="klein" hidden>Du bemalst gerade die <b>Maske</b>: Schwarz versteckt, Weiß zeigt, Grau macht halb durchsichtig.</p>',
    );
    const s = mach('<div class="wreihe" hidden></div>');
    for (const [f, n] of [
      ["#000000", "Schwarz: verstecken"],
      ["#ffffff", "Weiß: zeigen"],
    ]) {
      s.append(
        tk(f == "#000000" ? "schwarz" : "weiss", n, () => {
          M.vorn = f;
          M.ziel = "vorn";
          zeigFarbe();
        }),
      );
    }
    t.classList.add("breit");
    e.append(m, s, w, t);
    FT = { w, a, b, m, s };
    return e;
  }

  function zeigFarbe() {
    if (!FT.w) return;
    const { w, a, b, m, s } = FT;
    a.setAttribute("aria-pressed", M.ziel == "vorn");
    b.setAttribute("aria-pressed", M.ziel == "hinten");
    a.firstElementChild.style.setProperty("--f", M.vorn);
    b.firstElementChild.style.setProperty("--f", M.hinten);
    w.setze(M[M.ziel]);
    m.hidden = s.hidden = !(P && akt().auf && akt().maske);
  }

  function bauEbenen() {
    ET = {
      liste: mach('<div class="ebenen"></div>'),
      deck: regler({ k: "e-deck", name: "Deckkraft", wert: 100, einheit: " %" }, (w, fertig) => {
        akt().deck = w / 100;
        zeige(true);
        if (fertig) tat("ebene:deck");
      }),
      modus: mach(
        `<label class="wzahl breit" data-k="e-modus"><span>Modus</span><select>${MODI.map(([a, t]) => `<option value="${a}">${t}</option>`).join("")}</select></label>`,
      ),
    };
    ET.modus.querySelector("select").onchange = e => {
      akt().modus = e.target.value;
      tat("ebene:modus");
    };
    const K = mach('<div class="gitter s2"></div>');
    K.style.marginTop = "10px";
    ET.sammlung = knopf({ k: "sammlung", s: "bild", name: "Sammlung", text: "Bild aus der Sammlung" });
    ET.sammlung.onclick = () => DATEI.sammlung();
    for (const [k, s, t] of [
      ["eneu", "plus", "Neue Ebene"],
      ["edoppelt", "doppelt", "Duplizieren"],
      ["maskeNeu", "maske", "Maske"],
      ["eloeschen", "muell", "Löschen"],
      ["ehoch", "hoch", "Nach vorne"],
      ["erunter", "runter", "Nach hinten"],
    ]) {
      const b = knopf({ k, s, name: t == "Maske" ? "Ebenenmaske hinzufügen" : t, text: t });
      b.onclick = BEFEHL[k];
      K.append(b);
    }
    return [ET.sammlung, ET.liste, ET.deck, ET.modus, K];
  }

  function daumen(c, l, maske) {
    const g = g2(c);
    g.clearRect(0, 0, c.width, c.height);
    const m = Math.min(c.width / P.b, c.height / P.h);
    g.save();
    g.translate((c.width - P.b * m) / 2, (c.height - P.h * m) / 2);
    g.scale(m, m);
    if (maske) {
      g.fillStyle = "#000";
      g.fillRect(0, 0, P.b, P.h);
      const t = leinwand(l.maske.width * m + 1, l.maske.height * m + 1);
      const q = g2(t);
      q.drawImage(l.maske, 0, 0, l.maske.width * m, l.maske.height * m);
      q.globalCompositeOperation = "source-in";
      q.fillStyle = "#fff";
      q.fillRect(0, 0, t.width, t.height);
      g.drawImage(t, l.x, l.y, t.width / m, t.height / m);
    } else {
      g.drawImage(l.c, l.x, l.y);
    }
    g.restore();
  }

  function zeigEbenen() {
    ET.liste.replaceChildren(
      ...[...P.ebenen].reverse().map(l => {
        const da = l.id == P.akt;
        const z = mach(
          `<div class="ebene${da ? " da" : ""}"><button type="button" class="wk" title="${l.sicht ? "Ausblenden" : "Einblenden"}">${sym(l.sicht ? "auge" : "augezu")}</button><button type="button" class="daum${da && !(l.auf && l.maske) ? " an" : ""}" title="Ebene bearbeiten"><canvas width="52" height="40"></canvas></button>${l.maske ? `<button type="button" class="daum${da && l.auf ? " an" : ""}" title="Maske bearbeiten" data-k="maske"><canvas width="52" height="40"></canvas></button>` : ""}<button type="button" class="name" aria-pressed="${da}"><span></span>${l.deck < 1 || l.modus != "source-over" ? `<small>${l.modus != "source-over" ? MODI.find(m => m[0] == l.modus)[1] : ""}${l.deck < 1 ? ` ${Math.round(l.deck * 100)} %` : ""}</small>` : ""}</button></div>`,
        );
        z.querySelector(".name span").textContent = l.name;
        const D = z.querySelectorAll(".daum canvas");
        daumen(D[0], l);
        if (D[1]) daumen(D[1], l, true);
        z.children[0].onclick = () => {
          l.sicht = !l.sicht;
          tat("ebene:sicht");
        };
        const nimm = auf => () => {
          P.akt = l.id;
          l.auf = auf && !!l.maske;
          zeig();
          if (werk == "form" || werk == "text") zeigOptionen(true);
          zeige();
          WERKSTATT.tat(auf ? "maske:wahl" : "ebene:wahl");
        };
        z.children[1].onclick = nimm(false);
        if (l.maske) z.children[2].onclick = nimm(true);
        const n = z.lastElementChild;
        n.onclick = nimm(l.auf);
        n.ondblclick = () => {
          const f = mach(`<input type="text" maxlength="24" aria-label="Name der Ebene">`);
          f.value = l.name;
          n.replaceWith(f);
          f.focus();
          f.select();
          let ok = false;
          f.onblur = () => {
            if (ok) return;
            ok = true;
            if (f.value.trim()) l.name = f.value.trim();
            tat("ebene:name");
          };
          f.onkeydown = x => {
            if (x.key == "Enter") f.blur();
            x.stopPropagation();
          };
        };
        return z;
      }),
    );
    ET.deck.setze(Math.round(akt().deck * 100));
    ET.modus.querySelector("select").value = akt().modus;
  }

  function zeig() {
    if (W.offenerReiter == "ebenen") zeigEbenen();
    zeigFarbe();
    W.kn.rueck.disabled = !F.n;
    W.kn.vor.disabled = F.n >= F.v.length - 1;
    if (["form", "text", "verschieben"].includes(werk) && !W.opt.contains(document.activeElement)) {
      zeigOptionen(true);
    } else {
      formWerte();
    }
  }

  /* ---------- Aufträge prüfen ---------- */
  const zielB = {};

  const zielBild = z =>
    zielB[z] ||
    (zielB[z] = (async () => {
      const v = (typeof z == "string" && VORLAGEN[z]) || z;
      if (typeof v == "string") {
        const b = await ladeBild(v);
        const c = leinwand(b.naturalWidth, b.naturalHeight);
        g2(c).drawImage(b, 0, 0);
        return (zielB[z].c = c);
      }
      const d = await ausVorlage(v);
      return (zielB[z].c = setzeZusammen(leinwand(d.b, d.h), d.ebenen));
    })());

  function pruefe(b) {
    const l = akt();
    const mitte = (c, k) => {
      const [x, y, w, h] = k || [0, 0, P.b, P.h];
      const d = g2(c).getImageData(x, y, w, h).data;
      const s = [0, 0, 0, 0];
      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3] / 255;
        s[0] += d[i] * a;
        s[1] += d[i + 1] * a;
        s[2] += d[i + 2] * a;
        s[3] += a;
      }
      return [s[0] / s[3], s[1] / s[3], s[2] / s[3], s[3] / (d.length / 4)];
    };
    const nahe = (a, z, t) => (Array.isArray(z) ? a >= z[0] && a <= z[1] : Math.abs(a - z) <= t);
    if (b.oder) return b.oder.some(pruefe);
    if (b.nicht) return !pruefe(b.nicht);
    if (b.zoom) return nahe(S.z * 100, b.zoom);
    if (b.ebenen != null) return P.ebenen.length >= b.ebenen;
    if (b.ebene) {
      return P.ebenen.some(
        e =>
          (!b.ebene.name || e.name.toLowerCase().includes(b.ebene.name.toLowerCase())) &&
          (b.ebene.maske == null || !!e.maske == b.ebene.maske) &&
          (b.ebene.text == null || !!e.text == b.ebene.text) &&
          (b.ebene.deck == null || nahe(e.deck, b.ebene.deck, 0.02)) &&
          (b.ebene.modus == null || e.modus == b.ebene.modus) &&
          (b.ebene.sicht == null || e.sicht == b.ebene.sicht),
      );
    }
    if (b.groesse) return P.b == b.groesse[0] && (b.groesse[1] == null || P.h == b.groesse[1]);
    if (b.breite) return P.b >= b.breite[0] && P.b <= b.breite[1];
    if (b.format) return Math.abs(P.b / P.h - b.format) < 0.02;
    if (b.auswahl) return nahe(auswahlAnteil(AUS), b.auswahl, 0.02);
    if (b.treffer) {
      const [x, y, w, h] = b.treffer;
      if (!AUS) return false;
      const k = inhalt(AUS);
      if (!k) return false;
      const ix = Math.max(0, Math.min(x + w, k[0] + k[2]) - Math.max(x, k[0]));
      const iy = Math.max(0, Math.min(y + h, k[1] + k[3]) - Math.max(y, k[1]));
      return (ix * iy) / (w * h + k[2] * k[3] - ix * iy) >= (b.min || 0.6);
    }
    const c = gesamt();
    // Kleine Pixelbilder: Wie viele Pixel sind bemalt, wie viele Farben kommen vor?
    if (b.bemalt || b.farben) {
      const d = g2(c).getImageData(0, 0, P.b, P.h).data;
      const F1 = new Map();
      let n = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 20 || d[i] + d[i + 1] + d[i + 2] > 750) continue;
        n++;
        const k = (d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4);
        F1.set(k, (F1.get(k) || 0) + 1);
      }
      if (b.bemalt && !nahe(n, b.bemalt)) return false;
      return !b.farben || [...F1.values()].filter(v => v >= (b.je || 1)).length >= b.farben;
    }
    // Farbstich: warm heißt mehr Rot als Blau, kalt umgekehrt, bunt und grau messen die Sättigung
    if (b.stich) {
      const m = mitte(c, b.bereich);
      const u = { warm: m[0] - m[2], kalt: m[2] - m[0], gruen: m[1] - (m[0] + m[2]) / 2 }[b.stich];
      return u >= (b.min ?? 15);
    }
    // Wie viel von einer Farbe gibt es, verglichen mit dem Anfang? menge: ["#ffd21f", 40], mal: [2.6, 9]
    if (b.menge) {
      const start = typeof p0.start == "string" ? p0.start : null;
      const q = start && zielB[start]?.c;
      if (start && !q) {
        zielBild(start);
        return false;
      }
      const z = rgb(b.menge[0]);
      const zaehl = x => {
        const d = g2(x).getImageData(...(b.bereich || [0, 0, x.width, x.height])).data;
        let n = 0;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] > 128 && z.every((v, j) => Math.abs(v - d[i + j]) <= b.menge[1])) n++;
        }
        return n;
      };
      return nahe(zaehl(c) / Math.max(1, zaehl(q)), b.mal);
    }
    // Nach dem Zuschneiden: Ganz außen darf nichts mehr von diesen Farben und nichts Durchsichtiges zu sehen sein
    if (b.randfrei) {
      const Z = b.randfrei.map(rgb);
      const d = g2(c).getImageData(0, 0, P.b, P.h).data;
      let n = 0;
      let schlecht = 0;
      for (let y = 0; y < P.h; y++) {
        const innen = y > 2 && y < P.h - 3;
        for (let x = 0; x < P.b; x += innen && x == 2 ? P.b - 5 : 1) {
          const i = (y * P.b + x) * 4;
          n++;
          if (d[i + 3] < 200 || Z.some(z => z.every((v, j) => Math.abs(v - d[i + j]) <= (b.tol || 24))))
            schlecht++;
        }
      }
      return schlecht / n <= (b.max ?? 0.03);
    }
    if (b.hell) return nahe(grauW(...mitte(c, b.bereich).slice(0, 3)), b.hell, 4);
    if (b.farbe) {
      const m = mitte(c, b.bereich);
      const z = rgb(b.farbe);
      return m[3] > 0.5 && z.every((v, i) => Math.abs(v - m[i]) <= (b.tol || 24));
    }
    if (b.durchsichtig) return mitte(c, b.bereich)[3] <= (b.max ?? 0.05);
    // Sind im Bereich noch Pixel vom Aufkleber übrig (bläulich, weiß oder gelb statt Holz)?
    if (b.sauber) {
      const d = g2(c).getImageData(...b.sauber).data;
      let n = 0;
      for (let i = 0; i < d.length; i += 4) {
        const [R, G, B] = [d[i], d[i + 1], d[i + 2]];
        if (R + G + B > 150 && (B > R - 15 || (G > 0.82 * R && R - B > 70))) n++;
      }
      return n / (d.length / 4) <= (b.max || 0.02);
    }
    if (b.gleich) {
      const q = zielB[b.gleich]?.c;
      if (!q) {
        zielBild(b.gleich);
        return false;
      }
      const [x, y, w, h] = b.bereich || [0, 0, P.b, P.h];
      const m = 6;
      const A = leinwand(w / m, h / m);
      const B = leinwand(w / m, h / m);
      for (const [n, s] of [
        [A, c],
        [B, q],
      ]) {
        const g = g2(n);
        g.imageSmoothingQuality = "high";
        const t = leinwand(w / 2, h / 2);
        g2(t).drawImage(s, x, y, w, h, 0, 0, t.width, t.height);
        const u = leinwand(w / 4, h / 4);
        g2(u).drawImage(t, 0, 0, u.width, u.height);
        g.drawImage(u, 0, 0, n.width, n.height);
      }
      const a = g2(A).getImageData(0, 0, A.width, A.height).data;
      const d = g2(B).getImageData(0, 0, B.width, B.height).data;
      let s = 0;
      for (let i = 0; i < a.length; i += 4) {
        s += Math.max(Math.abs(a[i] - d[i]), Math.abs(a[i + 1] - d[i + 1]), Math.abs(a[i + 2] - d[i + 2]));
      }
      return s / (a.length / 4) <= (b.max || 16);
    }
    if (b.pixel) {
      const q = zielB[b.pixel]?.c;
      if (!q) {
        zielBild(b.pixel);
        return false;
      }
      if (q.width != P.b || q.height != P.h) return false;
      const a = g2(c).getImageData(0, 0, P.b, P.h).data;
      const d = g2(q).getImageData(0, 0, P.b, P.h).data;
      let n = 0;
      let gut = 0;
      for (let i = 0; i < a.length; i += 4) {
        const leerA = a[i + 3] < 20 || a[i] + a[i + 1] + a[i + 2] > 750;
        const leerB = d[i + 3] < 20 || d[i] + d[i + 1] + d[i + 2] > 750;
        if (leerA && leerB) continue;
        n++;
        if (!leerA && !leerB) gut++;
      }
      return n > 0 && gut / n >= (b.min || 0.9);
    }
    return false;
  }

  async function ausVorlage(v) {
    if (!v) return leer(800, 600, "#ffffff");
    if (typeof v == "string") {
      const w = VORLAGEN[v];
      if (w) return ausVorlage(w);
      v = { bild: v };
    }
    if (v.bild) {
      const b = await ladeBild(v.bild);
      const c = leinwand(b.naturalWidth, b.naturalHeight);
      g2(c).drawImage(b, 0, 0);
      v = { b: c.width, h: c.height, ebenen: [{ name: "Hintergrund", c }], ...v };
    }
    const d = { b: v.b, h: v.h, ebenen: [] };
    for (const e of v.ebenen || [{ name: "Hintergrund", farbe: v.farbe }]) {
      let c = e.c;
      if (!c && e.bild) {
        const b = await ladeBild(e.bild);
        c = leinwand(e.b || b.naturalWidth, e.h || b.naturalHeight);
        g2(c).drawImage(b, 0, 0, c.width, c.height);
      }
      if (!c) {
        c = leinwand(v.b, v.h);
        if (e.farbe) {
          const g = g2(c);
          g.fillStyle = e.farbe;
          g.fillRect(0, 0, v.b, v.h);
        }
        if (e.pixel) {
          const g = g2(c);
          e.pixel.forEach((z, y) =>
            [...z].forEach((k, x) => {
              if (v.farben[k]) {
                g.fillStyle = v.farben[k];
                g.fillRect(x + (e.x0 || 0), y + (e.y0 || 0), 1, 1);
              }
            }),
          );
        }
      }
      d.ebenen.push(
        ebene(e.name || "Ebene", c, e.x || 0, e.y || 0, {
          sicht: e.sicht !== false,
          deck: e.deck ?? 1,
          modus: e.modus || "source-over",
        }),
      );
    }
    d.akt = d.ebenen.at(v.akt ?? -1).id;
    return d;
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
      const T = {
        z: s ? BEFEHL.vor : BEFEHL.rueck,
        y: BEFEHL.vor,
        a: s ? BEFEHL.nichts : BEFEHL.alles,
        i: BEFEHL.umgekehrt,
        c: BEFEHL.kopieren,
        v: BEFEHL.einfuegen,
        x: () => {
          BEFEHL.kopieren();
          BEFEHL.entfernen();
        },
        s: DATEI.projekt,
        o: DATEI.oeffnen,
        e: s ? DATEI.exportieren : null,
        d: BEFEHL.edoppelt,
        ",": BEFEHL.fuelleV,
      };
      if (T[K]) tu(T[K]);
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
      if (quelleSetzen) {
        quelleSetzen = false;
        return zeigOptionen(true);
      }
      if (schnitt) {
        schnitt = null;
        zeigOptionen(true);
        return zeige();
      }
      return BEFEHL.nichts();
    }
    if (k == "Enter" && schnitt) return tu(() => zuschneiden(ordneR(schnitt)));
    if (k == "Delete" || k == "Backspace") return tu(BEFEHL.entfernen);
    if (/^Arrow/.test(k)) {
      const d = s ? 10 : 1;
      const [x, y] = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[k];
      e.preventDefault();
      if (["verschieben", "form", "text"].includes(werk) && P.ebenen.length > 1) {
        schieb(akt(), x, y);
        tat("verschieben");
      }
      return;
    }
    if (e.target.closest?.("button") && k == "Enter") return;
    const g = x => () => {
      if (klein()) {
        M.stift = Math.min(8, Math.max(1, M.stift + x));
      } else {
        M.gr = Math.min(200, Math.max(1, Math.round(M.gr * (x > 0 ? 1.2 : 1 / 1.2) + x)));
      }
      zeigOptionen(true);
      zeige();
    };
    const T = s
      ? {
          S: () => werkzeug("form"),
          T: () => werkzeug("form"),
          E: () => werkzeug("radierer"),
          B: () => werkzeug("fuellen"),
          C: () => werkzeug("zuschneiden"),
        }
      : {
          m: () => werkzeug("verschieben"),
          r: () => werkzeug("rechteck"),
          e: () => werkzeug("ellipse"),
          f: () => werkzeug("lasso"),
          u: () => werkzeug("zauberstab"),
          p: () => werkzeug("pinsel"),
          n: () => werkzeug("pixelstift"),
          g: () => werkzeug("verlauf"),
          o: () => werkzeug("pipette"),
          t: () => werkzeug("text"),
          c: () => werkzeug("klonen"),
          x: () => {
            [M.vorn, M.hinten] = [M.hinten, M.vorn];
            zeigFarbe();
          },
          d: () => {
            M.vorn = "#000000";
            M.hinten = "#ffffff";
            zeigFarbe();
          },
          1: () => zoome(1 / S.z),
          5: ganz,
          "#": g(1),
          "-": () => zoome(0.8),
          "+": () => zoome(1.25),
          "]": g(1),
          "[": g(-1),
        };
    if (k == "+" || k == "*") return tu(() => zoome(1.25));
    if (T[k]) tu(T[k]);
  }

  /* ---------- Aufbau ---------- */
  function bau(w) {
    W = w;
    W.kn = {};
    const fm = g =>
      Object.entries(FILTER)
        .filter(([, f]) => f.gruppe == g)
        .map(([k, f]) => [f.name + (f.f ? " …" : ""), "", () => filterStart(k), "fi-" + k]);
    W.neuesMenue("Datei", () => [
      ["Neu …", "", DATEI.neu, "d-neu"],
      ["Öffnen …", "Strg+O", DATEI.oeffnen, "d-oeffnen"],
      ["Bild als Ebene einfügen …", "", DATEI.einfuegen, "d-bild"],
      ...(WERKSTATT.p()?.sammlung ? [["Bild aus der Sammlung …", "", DATEI.sammlung, "d-sammlung"]] : []),
      "-",
      ["Projekt speichern …", "Strg+S", DATEI.projekt, "d-speichern"],
      ["Exportieren (PNG, JPG) …", "Strg+Umschalt+E", DATEI.exportieren, "d-export"],
      ...(WERKSTATT.p()?.auftraege || WERKSTATT.p()?.pruefung
        ? ["-", ["Von vorne anfangen …", "", DATEI.start, "d-start"]]
        : []),
    ]);
    W.neuesMenue("Auswahl", [
      ["Alles", "Strg+A", BEFEHL.alles, "a-alles"],
      ["Nichts", "Strg+Umschalt+A", BEFEHL.nichts, "a-nichts"],
      ["Invertieren", "Strg+I", BEFEHL.umgekehrt, "a-um"],
      "-",
      ["Weiche Kante …", "", BEFEHL.weicher, "a-weich"],
      ["Vergrößern oder verkleinern …", "", BEFEHL.wachsen, "a-weit"],
      "-",
      ["Mit Vordergrundfarbe füllen", "Strg+,", BEFEHL.fuelleV, "a-fuellen"],
      ["Inhalt löschen", "Entf", BEFEHL.entfernen, "a-loeschen"],
    ]);
    W.neuesMenue("Bild", [
      ["Bildgröße …", "", BEFEHL.groesse, "b-groesse"],
      ["Leinwandgröße …", "", BEFEHL.flaeche, "b-leinwand"],
      ["Auf Auswahl zuschneiden", "", BEFEHL.aufAuswahl, "b-auswahl"],
      "-",
      ["Nach rechts drehen", "", BEFEHL.drehr, "b-rechts"],
      ["Nach links drehen", "", BEFEHL.drehl, "b-links"],
      ["Spiegeln", "", BEFEHL.bspiegel, "b-spiegeln"],
      "-",
      ["Alle Ebenen zusammenfügen", "", BEFEHL.flach, "b-flach"],
    ]);
    W.neuesMenue("Ebene", [
      ["Neue Ebene", "", BEFEHL.eneu, "e-neu"],
      ["Duplizieren", "Strg+D", BEFEHL.edoppelt, "e-doppelt"],
      ["Auswahl auf neue Ebene", "", BEFEHL.aufEbene, "e-ausschnitt"],
      ["Mit der Ebene darunter vereinen", "", BEFEHL.evereinen, "e-vereinen"],
      ["Löschen", "", BEFEHL.eloeschen, "e-weg"],
      "-",
      ["Maske hinzufügen", "", BEFEHL.maskeNeu, "e-maske"],
      ["Maske umkehren", "", BEFEHL.maskeUm, "e-maskeum"],
      ["Maske anwenden", "", BEFEHL.maskeAn, "e-maskean"],
      ["Maske löschen", "", BEFEHL.maskeWeg, "e-maskeweg"],
      "-",
      ["Horizontal spiegeln", "", BEFEHL.spiegelh, "e-spiegelh"],
      ["Vertikal spiegeln", "", BEFEHL.spiegelv, "e-spiegelv"],
    ]);
    W.neuesMenue("Farben", fm("Farben"));
    W.neuesMenue("Filter", fm("Filter"));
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
    };
    zb("kleiner", "minus", "Verkleinern", "−", () => zoome(0.8));
    W.zoomText = mach('<output class="zoomt">100 %</output>');
    W.rechts.append(W.zoomText);
    zb("groesser", "plus", "Vergrößern", "+", () => zoome(1.25));
    zb("ganz", "blatt", "Ganzes Bild zeigen", "5", ganz);
    W.optInhalt = mach('<div class="optinhalt"></div>');
    W.opt.append(W.optInhalt);
    for (const [k, x] of Object.entries(WERK)) {
      const b = knopf({ k, s: x.s, name: x.name, taste: x.taste, text: x.kurz || x.name });
      b.onclick = () => {
        werkzeug(k);
        W.e.focus({ preventScroll: true });
      };
      W.werkzeuge.append(b);
    }
    fl = mach('<canvas class="flaeche"></canvas>');
    fg = g2(fl);
    misch = leinwand(1, 1);
    W.buehne.prepend(fl);
    W.neuerReiter("farbe", "Farbe", bauFarbe());
    W.neuerReiter("ebenen", "Ebenen", bauEbenen());
    const finger = new Map();
    fl.addEventListener("pointerdown", e => {
      if (document.activeElement != W.e) {
        document.activeElement?.blur?.();
        W.e.focus({ preventScroll: true });
      }
      W.menuesZu();
      if (W.e.classList.contains("feld-auf")) return;
      finger.set(e.pointerId, [e.clientX, e.clientY]);
      try {
        fl.setPointerCapture(e.pointerId);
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
      maus = punkt(e);
      zug = WERK[werk].ab(maus, e) || null;
      zeige();
    });
    fl.addEventListener("pointermove", e => {
      W.echteTasten(e);
      if (finger.has(e.pointerId)) finger.set(e.pointerId, [e.clientX, e.clientY]);
      const p = punkt(e);
      maus = e.pointerType == "touch" && !zug ? null : p;
      if (zug) zug.bewege?.(p, e);
      if (WERK[werk].male) zeige();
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
      }
      if (e.pointerType == "touch") maus = null;
      zeige();
    };
    fl.addEventListener("pointerup", hoch);
    fl.addEventListener("pointercancel", hoch);
    fl.addEventListener("pointerleave", () => {
      if (!zug) {
        maus = null;
        zeige();
      }
    });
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
          passtSich = false;
          zeige();
        }
      },
      { passive: false },
    );
    W.buehne.addEventListener("dragover", e => e.preventDefault());
    W.buehne.addEventListener("drop", e => {
      e.preventDefault();
      const f = e.dataTransfer.files[0];
      if (WERKSTATT.p()?.pruefung) return; // Im Leistungsnachweis kommen keine fremden Bilder dazu
      if (f && /^image\/(png|jpe?g|gif|webp)/.test(f.type)) alsEbene(f, f.name.replace(/\.\w+$/, ""));
    });
    addEventListener("paste", e => {
      if (!W.e.isConnected || WERKSTATT.p()?.pruefung || e.target.closest?.("input")) return;
      const f = [...(e.clipboardData?.files || [])].find(f => /^image\//.test(f.type));
      if (f) alsEbene(f, "Eingefügt");
    });
    new ResizeObserver(() => {
      if (!P || !W.e.isConnected) return;
      if (passtSich) {
        einpassen();
      } else {
        zeige();
      }
    }).observe(W.buehne);
    setInterval(() => {
      if (rand && W.e.isConnected && !zug) {
        takt = (takt + 1) % 10;
        zeige();
      }
    }, 130);
  }

  return WERKSTATT.programm({
    art: "pixel",
    titel: "Pixelwerkstatt",
    bau,
    async neu(start) {
      const d = await ausVorlage(start);
      return { P: d, v: null, n: 0 };
    },
    async oeffne(f, p) {
      F = f;
      P = F.P;
      p0 = p;
      if (!F.v) {
        F.v = [bild()];
        F.n = 0;
      }
      AUS = null;
      rand = null;
      schnitt = null;
      quelle = versatz = null;
      zug = null;
      leertaste = false;
      maus = null;
      letzterPunkt = null;
      dname = p.dateiname || "bild";
      W.strg = W.shift = false;
      W.zeigTasten();
      if (p.mal) Object.assign(M, p.mal);
      if (klein()) M.stift = 1;
      const a = F.v[F.n].aus;
      for (const z of JSON.stringify(p.auftraege || []).matchAll(/"(?:gleich|pixel)":"([^"]+)"/g)) {
        await zielBild(z[1]);
      }
      ET.sammlung.hidden = !p.sammlung;
      if (typeof p.start == "string" && /"menge":/.test(JSON.stringify(p.auftraege || [])))
        await zielBild(p.start);
      werk = "";
      werkzeug(p.werkzeug || "verschieben");
      W.zeigReiter(p.reiter || "ebenen");
      auswahlSetzen(a || null);
      passtSich = true;
      zeige(true);
      zeig();
      einpassen();
      requestAnimationFrame(() => einpassen());
    },
    reiter(k) {
      if (!P) return;
      if (k == "ebenen") zeigEbenen();
      WERKSTATT.tat("reiter:" + k);
    },
    schliesse() {
      W.feldZu?.();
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
    async malZiel(z, c) {
      const v = VORLAGEN[z];
      const b = v && v.ebenen?.[0]?.o ? await VEKTOR.leinwand(z, 460) : await zielBild(z);
      const m = Math.min(230 / b.width, 170 / b.height);
      const k = b.width <= 128;
      c.width = k ? b.width : b.width * m * 2;
      c.height = k ? b.height : b.height * m * 2;
      c.style.width = b.width * (k ? Math.max(1, Math.floor(m)) : m) + "px";
      c.style.imageRendering = k ? "pixelated" : "";
      const g = c.getContext("2d");
      g.imageSmoothingQuality = "high";
      g.drawImage(b, 0, 0, c.width, c.height);
    },
    innen: () => ({ P, AUS, S, M, F, werk, quelle }),
    gesamt,
    vorschau: gesamt,
    BEFEHL,
    FILTER,
    filterStart,
    oraDatei,
    liesOra,
    ausVorlage,
    // Das offene Bild mit allen Ebenen als Daten, so wie ausVorlage sie liest (für den Leistungsnachweis)
    alsVorlage: () => ({
      b: P.b,
      h: P.h,
      akt: P.ebenen.indexOf(akt()),
      ebenen: P.ebenen.map(l => {
        const nur = { ...l, x: 0, y: 0, sicht: true, deck: 1, modus: "source-over" };
        const c = l.maske ? setzeZusammen(leinwand(l.c.width, l.c.height), [nur]) : l.c;
        const { name, x, y, sicht, deck, modus } = l;
        return { name, x, y, sicht, deck, modus, bild: c.toDataURL("image/png") };
      }),
    }),
    zusammen: async v => {
      const d = await ausVorlage(v);
      return setzeZusammen(leinwand(d.b, d.h), d.ebenen);
    },
  });
})();

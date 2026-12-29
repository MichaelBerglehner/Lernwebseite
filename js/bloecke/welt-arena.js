/* Arena der Blockwerkstatt: der virtuelle Ardubot von oben, mit Motoren, LEDs, Summer und Sensoren.

   Alle Längen in Zentimetern, x nach rechts, y nach unten. Ausgemessen für eine Fläche von 150 mal 100.
   Angaben in welt oder in der Stufe:
     start      [x, y, Richtung]   Richtung in Grad, 0 = nach rechts, 90 = nach unten
     waende     [[x, y, breite, höhe], …]
     dosen      [[x, y], …]   runde Hindernisse
     zonen      { garage: [x, y, breite, höhe, "Garage", Farbe] }
     linien     [{ punkte: [[x, y], …], rund: 14, zu: true }]   schwarze Klebestreifen, Ecken abgerundet
     gast       { bild: "katze", weg: [[Sekunde, x, y], …] }   läuft durchs Bild und wird vom Ultraschall gesehen
     varianten  [{ … }, { … }]   mehrere Aufbauten: Dasselbe Programm muss in jedem klappen
     ziele      Liste wie bei der Bühne. Was bei einem Ziel steht, muss gleichzeitig stimmen:
                in: "garage", steht: true, led: "gruen", abstand: [5, 20]
                tat: "hupe", mal: 3 zählt Befehle, blink: "rot", mal: 5 zählt das Blinken
                punkte: [[x, y], …] nacheinander überfahren, sekunden: 10 ohne Zusammenstoß
   Virtuell gilt: 1 Sekunde vorwärts sind 20 cm, 1 Sekunde drehen sind 90 Grad. */
{
  const { Halt } = LAUF;
  const BR = 150;
  const HO = 100;
  const V = 20; // cm je Sekunde
  const ACHSE = 13; // Abstand der Räder
  const DREH = ((Math.PI / 2) * ACHSE) / 2; // Tempo der Räder beim Drehen auf der Stelle
  const VORN = 5; // Ultraschallsensor vor der Achse
  const LINIE = 4; // Liniensensor vor der Achse
  const RADIUS = 7.5;
  // Tempo links, rechts
  const FAHRT = {
    fvor: [V, V],
    fzur: [-V, -V],
    flinks: [-DREH, DREH],
    frechts: [DREH, -DREH],
    fkl: [4, 17],
    fkr: [17, 4],
    stopp: [0, 0],
  };

  // Streckenzug mit runden Ecken in viele Punkte zerlegen
  function strecke({ punkte, rund = 0, zu }) {
    const P = punkte;
    const n = P.length;
    const S = [];
    const dazu = (x, y) => {
      const l = S.at(-1);
      if (!l) return S.push([x, y]);
      const d = Math.hypot(x - l[0], y - l[1]);
      const k = Math.max(1, Math.round(d));
      for (let i = 1; i <= k; i++) S.push([l[0] + ((x - l[0]) * i) / k, l[1] + ((y - l[1]) * i) / k]);
    };
    for (let i = 0; i < n; i++) {
      const a = P[(i - 1 + n) % n];
      const b = P[i];
      const c = P[(i + 1) % n];
      if (!rund || (!zu && (i == 0 || i == n - 1))) {
        dazu(...b);
        continue;
      }
      const l1 = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
      const r = Math.min(rund, l1 / 2, l2 / 2);
      const p = [b[0] + ((a[0] - b[0]) * r) / l1, b[1] + ((a[1] - b[1]) * r) / l1];
      const q = [b[0] + ((c[0] - b[0]) * r) / l2, b[1] + ((c[1] - b[1]) * r) / l2];
      for (let j = 0; j <= 8; j++) {
        const t = j / 8;
        const u = 1 - t;
        dazu(u * u * p[0] + 2 * u * t * b[0] + t * t * q[0], u * u * p[1] + 2 * u * t * b[1] + t * t * q[1]);
      }
    }
    if (zu) dazu(...S[0]);
    return S;
  }

  WELTEN.arena = (def, stufe, nr = 0) => {
    const o0 = { ...def, ...stufe };
    const o = { ...o0, ...o0.varianten?.[nr] };
    const waende = [
      ...(o.waende || []),
      [-10, -10, BR + 20, 10],
      [-10, HO, BR + 20, 10],
      [-10, -10, 10, HO + 20],
      [BR, -10, 10, HO + 20],
    ];
    const dosen = o.dosen || [];
    const linien = (o.linien || []).map(strecke);
    const zonen = o.zonen || {};
    let Z;
    let sicht = null;
    const W = {
      stetig: true,
      art: "arena",
      name: "Der Ardubot",
      breite: BR,
      hoehe: HO,
      karten: o0.varianten?.length || 1,
      nr,
      linien,
    };

    W.neu = () => {
      const [x, y, w = 0] = o.start || [20, 50, 0];
      Z = {
        x,
        y,
        w: (w * Math.PI) / 180,
        l: 0,
        r: 0,
        bis: 0,
        zeit: 0,
        steht: 0,
        led: { rot: false, gruen: false },
        blink: { rot: 0, gruen: 0 },
        hupe: 0,
        log: [],
        ok: new Set(),
        punkte: {},
        spur: [[x, y]],
        weg: 0,
        sagt: "",
        sagtBis: 0,
      };
      sicht?.neu();
    };

    /* ---------- Gast: läuft einen festen Weg ab ---------- */
    const gast = () => {
      if (!o.gast) return null;
      const G = o.gast.weg;
      const t = Z.zeit / 1000;
      let i = G.findIndex(p => p[0] > t);
      if (i < 0) return [G.at(-1)[1], G.at(-1)[2]];
      if (i == 0) return [G[0][1], G[0][2]];
      const [a, b] = [G[i - 1], G[i]];
      const p = (t - a[0]) / (b[0] - a[0]);
      return [a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p];
    };

    /* ---------- Sensoren ---------- */
    // Entfernung in eine Richtung bis zum nächsten Hindernis
    const strahl = (x, y, w) => {
      const dx = Math.cos(w);
      const dy = Math.sin(w);
      let best = 400;
      waende.forEach(([a, b, c, d]) => {
        const tx = [(a - x) / dx, (a + c - x) / dx].sort((p, q) => p - q);
        const ty = [(b - y) / dy, (b + d - y) / dy].sort((p, q) => p - q);
        const von = Math.max(
          Math.abs(dx) < 1e-9 ? (x > a && x < a + c ? -Infinity : Infinity) : tx[0],
          Math.abs(dy) < 1e-9 ? (y > b && y < b + d ? -Infinity : Infinity) : ty[0],
        );
        const bis = Math.min(Math.abs(dx) < 1e-9 ? Infinity : tx[1], Math.abs(dy) < 1e-9 ? Infinity : ty[1]);
        if (von <= bis && bis > 0) best = Math.min(best, Math.max(0, von));
      });
      const kreis = (a, b, r) => {
        const p = (a - x) * dx + (b - y) * dy;
        const q = (a - x) ** 2 + (b - y) ** 2 - p * p;
        if (p > 0 && q < r * r) best = Math.min(best, Math.max(0, p - Math.sqrt(r * r - q)));
      };
      dosen.forEach(([a, b]) => kreis(a, b, 4.5));
      const g = gast();
      if (g) kreis(g[0], g[1], 6);
      return best;
    };
    const vorn = (d, quer = 0) => [
      Z.x + Math.cos(Z.w) * d - Math.sin(Z.w) * quer,
      Z.y + Math.sin(Z.w) * d + Math.cos(Z.w) * quer,
    ];
    const abstand = () => {
      const [x, y] = vorn(VORN);
      return Math.round(Math.min(...[-0.2, -0.1, 0, 0.1, 0.2].map(a => strahl(x, y, Z.w + a))));
    };
    const aufLinie = () => {
      const [x, y] = vorn(LINIE);
      return linien.some(S => S.some(p => Math.hypot(p[0] - x, p[1] - y) < 1.8));
    };
    // Der Hindernissensor sitzt vorne rechts und schaut schräg nach rechts
    const hindernis = () => strahl(...vorn(VORN - 1, 5), Z.w + 0.7) < 11;
    W.sensoren = () => ({ cm: abstand(), linie: aufLinie(), hindernis: hindernis() });
    W.frage = b =>
      b == "cm" ? abstand() : b == "linie" ? aufLinie() : b == "hindernis" ? hindernis() : false;

    /* ---------- Befehle ---------- */
    const merke = (b, w) => Z.log.push({ b, w, zeit: Z.zeit, x: Z.x, y: Z.y });
    W.tu = (b, w) => {
      const zeitlich = b.endsWith("z") && FAHRT[b.slice(0, -1)];
      if (FAHRT[b] || zeitlich) {
        const [l, r] = FAHRT[b] || zeitlich;
        const neu = l != Z.l || r != Z.r;
        Z.l = l;
        Z.r = r;
        Z.bis = zeitlich ? Z.zeit + w[0] * 1000 : 0;
        if (neu || zeitlich) merke(b, w);
        return zeitlich ? Math.max(0, w[0] * 1000) : 0;
      }
      if (b == "led") {
        const an = w[1] == "an";
        if (an && !Z.led[w[0]]) Z.blink[w[0]]++;
        if (an != Z.led[w[0]]) merke(b, w);
        Z.led[w[0]] = an;
        return 0;
      }
      if (b == "hupe") {
        Z.hupe = Z.zeit + w[0] * 1000;
        merke(b, w);
        if (sicht && typeof KLANG != "undefined") KLANG("hupe", w[0] * 1000);
        return w[0] * 1000;
      }
      if (b == "sage") {
        Z.sagt = LAUF.komma(w[0]);
        Z.sagtBis = Z.zeit + 1500;
        return 0;
      }
      return 0;
    };

    /* ---------- Fahren ---------- */
    const stoss = () => {
      const [x, y] = vorn(-3);
      const wand = waende.some(([a, b, c, d]) => {
        const p = Math.max(a, Math.min(x, a + c));
        const q = Math.max(b, Math.min(y, b + d));
        return Math.hypot(p - x, q - y) < RADIUS;
      });
      return wand || dosen.some(([a, b]) => Math.hypot(a - x, b - y) < RADIUS + 4.2);
    };
    W.schritt = ms => {
      let rest = ms;
      while (rest > 0.01) {
        let t = Math.min(10, rest);
        if (Z.bis && Z.zeit < Z.bis) t = Math.min(t, Math.max(0.01, Z.bis - Z.zeit));
        const s = t / 1000;
        const v = (Z.l + Z.r) / 2;
        const om = (Z.l - Z.r) / ACHSE;
        const alt = [Z.x, Z.y, Z.w];
        Z.w += om * s;
        Z.x += Math.cos(Z.w - (om * s) / 2) * v * s;
        Z.y += Math.sin(Z.w - (om * s) / 2) * v * s;
        Z.weg += Math.abs(v) * s;
        Z.zeit += t;
        rest -= t;
        if (Z.l || Z.r) {
          Z.steht = 0;
          if (stoss()) {
            [Z.x, Z.y, Z.w] = alt;
            Z.l = Z.r = 0;
            throw new Halt("Bumm! Der Ardubot ist gegen ein Hindernis gefahren.");
          }
          const p = Z.spur.at(-1);
          if (Math.hypot(p[0] - Z.x, p[1] - Z.y) > 1.5) Z.spur.push([Z.x, Z.y]);
        } else {
          Z.steht += t;
        }
        if (Z.bis && Z.zeit >= Z.bis - 0.001) {
          Z.l = Z.r = 0;
          Z.bis = 0;
        }
      }
    };
    W.halt = () => (Z.l = Z.r = 0);

    /* ---------- Ziele ---------- */
    const drin = (n, x = Z.x, y = Z.y) => {
      const [a, b, c, d] = zonen[n];
      return x > a && x < a + c && y > b && y < b + d;
    };
    const erfuellt = (z, i, L) => {
      if (z.test && !z.test(W, L, Z)) return false;
      if (z.in && !z.tat && !drin(z.in)) return false;
      if (z.steht && !(Z.steht > 350)) return false;
      if (z.led && !Z.led[z.led]) return false;
      if (z.ledAus && Z.led[z.ledAus]) return false;
      if (z.blink && Z.blink[z.blink] < (z.mal || 1)) return false;
      if (z.abstand) {
        const a = abstand();
        if (a < z.abstand[0] || a > z.abstand[1]) return false;
      }
      if (z.tat) {
        const n = Z.log.filter(
          e =>
            [z.tat].flat().includes(e.b) && (!z.wert || e.w[0] == z.wert) && (!z.in || drin(z.in, e.x, e.y)),
        );
        if (n.length < (z.mal || 1)) return false;
      }
      if (z.punkte) {
        const k = Z.punkte[i] || 0;
        if (k < z.punkte.length && Math.hypot(z.punkte[k][0] - Z.x, z.punkte[k][1] - Z.y) < (z.nah || 11))
          Z.punkte[i] = k + 1;
        if ((Z.punkte[i] || 0) < z.punkte.length) return false;
      }
      if (z.sekunden && Z.zeit < z.sekunden * 1000) return false;
      return true;
    };
    W.fertig = L => {
      const A = o.ziele || [];
      A.forEach((z, i) => {
        if (Z.ok.has(i)) return;
        // Reihenfolge: "danach" gilt erst, wenn das Ziel davor geschafft ist
        if (z.danach && !Z.ok.has(i - 1)) return;
        if (!erfuellt(z, i, L)) return;
        Z.ok.add(i);
        sicht?.haken(Z.ok);
      });
      if (A.length && Z.ok.size == A.length) {
        W.halt();
        return { ok: true };
      }
      const offen = A.find((z, i) => !Z.ok.has(i));
      const m = offen ? `Das fehlt noch: ${offen.t}` : "";
      if (L && !L.faeden.length && Z.steht > 700) return { ok: false, schluss: true, m };
      // Fährt nach dem Programmende einfach weiter: Es fehlt ein Stopp
      if (L && !L.faeden.length && (Z.l || Z.r) && !Z.bis) {
        Z.ohne = (Z.ohne || 0) + 1;
        if (Z.ohne > 100)
          return {
            ok: false,
            schluss: true,
            m: "Dein Programm ist zu Ende, aber die Motoren laufen noch. Der Ardubot braucht den Befehl „halte an“.",
          };
      }
      if (Z.zeit > (o.zeit || 90) * 1000) return { ok: false, schluss: true, m: "Die Zeit ist um. " + m };
      return { ok: false, m };
    };
    W.zustand = () => Z;
    W.ziele = o.ziele;

    /* ---------- Bild ---------- */
    W.ansicht = el => {
      W.id = WELTEN.id = (WELTEN.id || 0) + 1;
      const holz = "#e9d3a6";
      const pfad = S => "M" + S.map(p => p.map(z => z.toFixed(1)).join(" ")).join("L");
      const zone = ([x, y, b, h, t, c = "#b9e38c"]) =>
        `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="3" fill="${c}" stroke="#111" stroke-width=".7" stroke-dasharray="3 2"/>${t ? `<text x="${x + b / 2}" y="${y + h - 2.5}" class="bw-zone">${t}</text>` : ""}`;
      const aussehen =
        typeof ARDUBOT_BILD != "undefined" ? ARDUBOT_BILD.oben() : WELTEN.bild("ardubot-oben", 0, 0, 24);
      el.innerHTML = `<svg class="bw-karte bw-arena" viewBox="-1 -1 ${BR + 2} ${HO + 2}" role="img" aria-label="Arena mit dem Ardubot, 150 mal 100 Zentimeter"><defs><clipPath id="bw-rund${W.id}"><rect width="${BR}" height="${HO}" rx="4"/></clipPath><pattern id="bw-gitter${W.id}" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#dcd3bd" stroke-width=".35"/></pattern></defs><g clip-path="url(#bw-rund${W.id})" stroke-linecap="round" stroke-linejoin="round"><rect width="${BR}" height="${HO}" fill="#f7f1e2"/><rect width="${BR}" height="${HO}" fill="url(#bw-gitter${W.id})"/>${Object.values(zonen).map(zone).join("")}${linien.map(S => `<path d="${pfad(S)}" fill="none" stroke="#1b1b1b" stroke-width="3.4"/>`).join("")}<path class="bw-weg" fill="none" stroke="#1a6fb8" stroke-width=".9" stroke-dasharray=".1 2.6"/><path class="bw-strahl" fill="#1a6fb8" opacity=".16"/>${(o.waende || []).map(([x, y, b, h]) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="1.5" fill="${holz}" stroke="#111" stroke-width="1"/><path d="M${x + 2} ${y + h * 0.35}h${Math.max(1, b - 4)}M${x + 2} ${y + h * 0.7}h${Math.max(1, b - 4)}" stroke="#c9a96b" stroke-width=".7"/>`).join("")}${dosen.map(([x, y]) => WELTEN.bild("dose", x, y, 11)).join("")}<g class="bw-gast">${o.gast ? WELTEN.bild(o.gast.bild, 0, 0, 15) : ""}</g></g><g class="bw-figur">${aussehen}</g><g class="bw-blase"></g><rect width="${BR}" height="${HO}" rx="4" fill="none" stroke="#111" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`;
      const q = s => el.querySelector(s);
      const fig = q(".bw-figur");
      const zeigStrahl =
        o.zeigUltraschall !== false && (o.bloecke || []).some(b => JSON.stringify(b).includes('"cm"'));
      let hakenF = null;
      const male = () => {
        fig.setAttribute(
          "transform",
          `translate(${Z.x.toFixed(2)} ${Z.y.toFixed(2)}) rotate(${((Z.w * 180) / Math.PI).toFixed(1)})`,
        );
        fig.querySelector(".led-rot")?.classList.toggle("an", Z.led.rot);
        fig.querySelector(".led-gruen")?.classList.toggle("an", Z.led.gruen);
        fig.querySelector(".hupt")?.classList.toggle("an", Z.hupe > Z.zeit);
        q(".bw-weg").setAttribute("d", Z.spur.length > 1 ? pfad(Z.spur) : "");
        if (zeigStrahl) {
          const a = Math.min(150, abstand());
          const [x, y] = vorn(VORN);
          const p = w =>
            `${(x + Math.cos(Z.w + w) * a).toFixed(1)} ${(y + Math.sin(Z.w + w) * a).toFixed(1)}`;
          q(".bw-strahl").setAttribute(
            "d",
            `M${x.toFixed(1)} ${y.toFixed(1)}L${p(-0.2)}A${a} ${a} 0 0 1 ${p(0.2)}Z`,
          );
        }
        const g = gast();
        if (g) q(".bw-gast").setAttribute("transform", `translate(${g[0].toFixed(1)} ${g[1].toFixed(1)})`);
        const b = q(".bw-blase");
        if (Z.sagt !== "" && Z.sagtBis > Z.zeit) {
          const br = Math.max(16, String(Z.sagt).length * 3.6 + 8);
          const y = Z.y > 24 ? Z.y - 22 : Z.y + 13;
          const x = Math.max(br / 2 + 2, Math.min(BR - br / 2 - 2, Z.x));
          b.innerHTML = `<rect x="${x - br / 2}" y="${y}" width="${br}" height="10" rx="4" fill="#fff" stroke="#111" stroke-width="1"/><text x="${x}" y="${y + 7.3}" class="bw-zone">${String(Z.sagt).replace(/</g, "&lt;")}</text>`;
        } else if (b.firstChild) {
          b.innerHTML = "";
        }
        W.beiBild?.();
      };
      sicht = W.sicht = {
        neu() {
          male();
          hakenF?.(Z.ok);
        },
        haken: x => hakenF?.(x),
        beiHaken: f => (hakenF = f),
        zeig() {},
      };
      W.bild = male;
      W.neu();
    };
    W.neu();
    return W;
  };
  WELTEN.strecke = strecke;
}

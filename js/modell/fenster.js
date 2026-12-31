/* Fenster mit einem 3D-Modell zum Drehen, dazu Ansichtswürfel, Maße, Skizze und Druck-Film (Modul 2.4.2).
   Es rechnet mit bauen.js und malt mit maler.js. Aussehen: css/filomena-werkzeuge.css

   const f = FENSTER(el, {
     plan        Bauplan für BAUEN.baue, oder modell: fertiges Modell mit flaechen
     bunt        true: Hinzugefügtes grün, Weggenommenes rot. Sonst hat das Modell die Farbe farbe.
     blick       { dreh, kipp }, siehe maler.js
     masse       [[von, bis, Versatz, Text], …] Punkte im Raum in mm. Ohne Text steht die Länge da.
     skizze      { auf, ab, form, loch, art: "blau" | "schwarz", masse: [[[u, v], [u, v], [du, dv], Text]] }
     ebene       "oben", "vorn" oder "rechts" hervorheben, "alle" zeigt alle drei wie in Onshape am Anfang
     wuerfel     false: kein Ansichtswürfel. knoepfe: false: keine Knöpfe darunter
     platte      true: Druckplatte unter dem Modell
     fest        true: lässt sich nicht drehen
     spinne      false: Filomenas Bild für den Druck-Film nicht laden
     blick0      Blick, für den die Größe ausgerechnet wird. Sonst zählt blick.
     tipp        ([x, y]) => … nach einem Klick ohne Drehen, bei der Eingabetaste kommt null
     danach      (ctx, P) => … malt etwas darüber, P rechnet einen Punkt im Raum in Bildpunkte um
     name        Beschreibung für den Screenreader
   });
   f.zeig({ … })     dieselben Angaben, ändert nur, was dabeisteht
   f.hin(dreh, kipp) dreht langsam zu einem Blick
   f.lupe(x)         vergrößert, ohne x: aktuelle Vergrößerung
   f.film(fertig)    Filomena druckt das Modell, Schicht für Schicht */
const FENSTER = (() => {
  const BLAU = "#35a7d8";
  const FARBEN = [BLAU, "#6bbf3a", "#f0655a"];
  const ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const klemm = (x, a, b) => Math.min(b, Math.max(a, x));
  const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const zahl = x => String(+x.toFixed(1)).replace(".", ",");
  const ISO = [45, 35.264];
  const SEITEN = [
    ["Vorn", [0, -1, 0], [1, 0, 0], [0, 0, 1], 0, 0],
    ["Rechts", [1, 0, 0], [0, 1, 0], [0, 0, 1], 90, 0],
    ["Oben", [0, 0, 1], [1, 0, 0], [0, 1, 0], 0, 90],
    ["Hinten", [0, 1, 0], [-1, 0, 0], [0, 0, 1], 180, 0],
    ["Links", [-1, 0, 0], [0, -1, 0], [0, 0, 1], 270, 0],
    ["Unten", [0, 0, -1], [1, 0, 0], [0, -1, 0], 0, -90],
  ];
  // Schon gebaute Modelle merken: Dieselbe Seite zeigt sie oft mehrmals
  const lager = new Map();
  const hol = (plan, o = {}) => {
    const k = JSON.stringify([plan, o]);
    if (!lager.has(k)) lager.set(k, BAUEN.baue(plan, o));
    return lager.get(k);
  };

  function wuerfel(blick) {
    const { r, u, c } = MALER.kamera(blick);
    const g = 25;
    const p = q => [g * mal(q, r), -g * mal(q, u)];
    const plus = (...L) => [0, 1, 2].map(i => L.reduce((s, [v, k]) => s + v[i] * k, 0));
    const F = SEITEN.filter(s => mal(s[1], c) > 0.02).map(([name, n, a, b, d, k]) => {
      const E = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([x, y]) => p(plus([n, 1], [a, x], [b, y])));
      const [m, ax, by] = [p(n), p(a), p(b)];
      const M = [ax[0] / g, ax[1] / g, -by[0] / g, -by[1] / g, m[0], m[1]].map(x => x.toFixed(3));
      const hell = mal(n, c);
      return `<g class="seite" data-d="${d}" data-k="${k}"><title>${name}</title><path d="M${E.map(e => e.map(x => x.toFixed(1))).join("L")}Z" fill="${hell > 0.75 ? "#fff" : hell > 0.45 ? "#f2f6f8" : "#dfe7eb"}"/><text transform="matrix(${M.join(" ")})" y="5">${name}</text></g>`;
    });
    // Achsenkreuz an der Ecke links vorne unten: x rot, y grün, z blau
    const e0 = p([-1.18, -1.18, -1.18]);
    const achse = (v, f, t) => {
      const q = p(plus([[-1.18, -1.18, -1.18], 1], [v, 1.15]));
      const w = p(plus([[-1.18, -1.18, -1.18], 1], [v, 1.6]));
      return `<path d="M${e0}L${q}" stroke="${f}" stroke-width="3.4" fill="none"/><text x="${w[0].toFixed(1)}" y="${(w[1] + 4).toFixed(1)}" fill="${f}" class="a">${t}</text>`;
    };
    return `${achse([1, 0, 0], "#d3261b", "x")}${achse([0, 1, 0], "#2f8f17", "y")}${achse([0, 0, 1], "#1763c6", "z")}${F.join("")}`;
  }

  const F = (el, o0) => {
    let o = { wuerfel: true, knoepfe: true, ...o0, farbe: o0.farbe || BLAU };
    let blick = { dreh: ISO[0], kipp: ISO[1], ...o.blick };
    let lupe = 1;
    let M = null; // { flaechen, netz, g, mitte, R }
    let bisZ = null;
    el.classList.add("m3d");
    el.innerHTML = `<div class="m3d-feld"><canvas tabindex="0" role="img" aria-label="${o.name || "3D-Modell"}. Mit den Pfeiltasten drehst du es."></canvas><svg class="m3d-wuerfel" viewBox="-52 -52 104 104" role="group" aria-label="Ansichtswürfel"></svg><img class="m3d-spinne"${o.spinne === false ? "" : ' src="bilder/figuren/filomena-druckt.svg"'} alt="" hidden></div>${
      o.knoepfe
        ? `<div class="m3d-blicke" role="group" aria-label="Ansicht">${[
            ["Vorn", 0, 0],
            ["Rechts", 90, 0],
            ["Oben", 0, 90],
            ["Iso", ...ISO],
          ]
            .map(([t, d, k]) => `<button type="button" data-d="${d}" data-k="${k}">${t}</button>`)
            .join("")}</div>`
        : ""
    }`;
    const feld = el.querySelector(".m3d-feld");
    const cv = feld.querySelector("canvas");
    const w = feld.querySelector(".m3d-wuerfel");
    const spinne = feld.querySelector(".m3d-spinne");
    w.toggleAttribute("hidden", !o.wuerfel);

    function nimm() {
      const m = o.modell || (o.plan ? hol(o.plan, o.bis != null ? { bis: o.bis } : {}) : { flaechen: [] });
      if (!m.flaechen.length)
        return (M = {
          leer: true,
          g: o.raum || [
            [0, 60],
            [0, 60],
            [0, 40],
          ],
        });
      const art = f => {
        if (!o.bunt || !o.plan) return 0;
        const s = o.plan[f.s.i];
        return f.s.i && s?.was == "weg" ? 2 : f.s.i && s?.was != "neu" ? 1 : 0;
      };
      M = {
        flaechen: m.flaechen,
        netz: BAUEN.netz(m, o.malfarbe || art),
        g: BAUEN.grenzen(m),
        offen: m.flaechen.offen > 0,
      };
    }
    const rahmen = () => {
      const g = o.raum || M.g;
      M.mitte = g.map(([a, b]) => (a + b) / 2);
      M.R = Math.max(1, Math.hypot(...g.map(([a, b]) => b - a)) / 2);
      // So breit und so hoch ist das Bild beim ersten Blick, mit allen Maßen
      const { r, u } = MALER.kamera({ dreh: ISO[0], kipp: ISO[1], ...(o.blick0 || o.blick) });
      const plus = (a, b) => a.map((x, i) => x + (b?.[i] || 0));
      const L = [0, 1, 2, 3, 4, 5, 6, 7].map(i => g.map((x, j) => x[(i >> j) & 1]));
      for (const [a, b, v] of o.masse || []) L.push(plus(a, v), plus(b, v));
      const k = [r, u].map(v => {
        const W = L.map(q => mal(q, v) - mal(M.mitte, v));
        return [Math.min(...W), Math.max(...W)];
      });
      M.halb = k.map(([a, b]) => Math.max(1, (b - a) / 2));
      M.schub = k.map(([a, b]) => (a + b) / 2);
    };

    let bild = 0;
    let grob = false;
    let P = null; // rechnet Punkte im Raum in Bildpunkte um
    function zeichne() {
      bild = 0;
      const [b, h] = [cv.clientWidth, cv.clientHeight];
      if (!b || !h) return;
      const echt = Math.min(2.5, devicePixelRatio * (cv.getBoundingClientRect().width / b || 1));
      const [B, H] = [Math.round(b * echt), Math.round(h * echt)];
      if (cv.width != B || cv.height != H) [cv.width, cv.height] = [B, H];
      const x = cv.getContext("2d");
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, B, H);
      const platz = o.skizze ? 0.76 : 0.9;
      const luft = (o.masse?.length ? 24 : 0) * echt;
      // So groß wie möglich, aber beim Drehen soll nichts weit über den Rand ragen
      const s =
        Math.min(
          (B * 0.94 * platz - luft) / 2 / M.halb[0],
          (H * platz - luft) / 2 / M.halb[1],
          ((Math.min(H, B * 0.92) * platz) / 2 / M.R) * 1.3,
        ) * lupe;
      const ort = [B / 2 - M.schub[0] * s, H / 2 + M.schub[1] * s + (o.runter || 0) * H];
      const { r, u, c } = MALER.kamera(blick);
      P = p => {
        const q = [p[0] - M.mitte[0], p[1] - M.mitte[1], p[2] - M.mitte[2]];
        return [(ort[0] + s * mal(q, r)) / echt, (ort[1] - s * mal(q, u)) / echt, mal(q, c)];
      };
      const D = { x, echt, s: s / echt, c };
      if (o.platte) platte(D);
      if (o.ebene) ebenen(D);
      x.setTransform(1, 0, 0, 1, 0, 0); // MALER rechnet in echten Bildpunkten
      if (!M.leer)
        MALER.male(x, M.netz, {
          b: B,
          h: H,
          blick,
          mitte: M.mitte,
          s,
          ort,
          farben: o.farben || [o.farbe, FARBEN[1], FARBEN[2]],
          boden: o.schatten === false ? null : M.g[2][0],
          bisZ,
          dick: (o.dick || 2.3) * echt,
          grob: grob || B * H * 4 > 2.6e6,
          offen: M.offen,
        });
      x.setTransform(echt, 0, 0, echt, 0, 0);
      for (const k of [].concat(o.skizze || [])) skizze(D, k);
      for (const m of o.masse || []) mass(D, ...m);
      o.danach?.(x, P);
      if (o.wuerfel) w.innerHTML = wuerfel(blick);
    }
    const neu = () => (bild = bild || requestAnimationFrame(zeichne));

    /* ---------- Was über dem Modell liegt ---------- */
    const weg = (x, L, zu) => {
      x.beginPath();
      L.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
      if (zu) x.closePath();
    };
    function platte({ x, echt }) {
      const [gx, gy, gz] = M.g;
      const d = 12;
      const [a, b, e, f] = [
        Math.floor((gx[0] - d) / 10) * 10,
        Math.ceil((gx[1] + d) / 10) * 10,
        Math.floor((gy[0] - d) / 10) * 10,
        Math.ceil((gy[1] + d) / 10) * 10,
      ];
      x.setTransform(echt, 0, 0, echt, 0, 0);
      const z = gz[0];
      weg(x, [P([a, e, z]), P([b, e, z]), P([b, f, z]), P([a, f, z])], true);
      x.fillStyle = "#4b565c";
      x.fill();
      x.lineWidth = 1;
      x.strokeStyle = "rgba(255,255,255,.28)";
      for (let i = a; i <= b; i += 10) (weg(x, [P([i, e, z]), P([i, f, z])]), x.stroke());
      for (let i = e; i <= f; i += 10) (weg(x, [P([a, i, z]), P([b, i, z])]), x.stroke());
      weg(x, [P([a, e, z]), P([b, e, z]), P([b, f, z]), P([a, f, z])], true);
      x.lineWidth = 3;
      x.lineJoin = "round";
      x.strokeStyle = "#11181b";
      x.stroke();
    }
    const EBENENFARBE = { oben: "#1763c6", vorn: "#2f8f17", rechts: "#d3261b" };
    function ebenen({ x, echt }) {
      const R = Math.max(...(o.raum || M.g).map(([a, b]) => b - a)) * 0.53;
      x.setTransform(echt, 0, 0, echt, 0, 0);
      const alle = o.ebene == "alle" ? ["oben", "vorn", "rechts"] : [o.ebene];
      const c = o.mitte0 || [0, 0, 0];
      for (const e of alle) {
        const E = BAUEN.EBENEN[e];
        const pt = (a, b) => P([0, 1, 2].map(i => c[i] + E.u[i] * a * R + E.v[i] * b * R));
        const L = [pt(-1, -1), pt(1, -1), pt(1, 1), pt(-1, 1)];
        weg(x, L, true);
        const f = EBENENFARBE[e];
        x.globalAlpha = o.ebene == "alle" ? 0.13 : 0.2;
        x.fillStyle = f;
        x.fill();
        x.globalAlpha = 1;
        x.lineWidth = 2;
        x.strokeStyle = f;
        x.stroke();
        schrift(
          x,
          E.name,
          [L[3][0] + (L[2][0] - L[3][0]) * 0.16, L[3][1] + (L[2][1] - L[3][1]) * 0.16 + 14],
          f,
          15,
        );
      }
    }
    function schrift(x, t, [a, b], farbe = "#11181b", gross = 15, dreh = 0) {
      x.save();
      x.translate(a, b);
      x.rotate(dreh);
      x.font = `700 ${gross}px Poppins, sans-serif`;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.lineWidth = 5;
      x.lineJoin = "round";
      x.strokeStyle = "rgba(255,255,255,.95)";
      x.strokeText(t, 0, 0);
      x.fillStyle = farbe;
      x.fillText(t, 0, 0);
      x.restore();
    }
    const pfeil = (x, [a, b], w) => {
      x.save();
      x.translate(a, b);
      x.rotate(w);
      weg(
        x,
        [
          [0, 0],
          [-10, 3.4],
          [-10, -3.4],
        ],
        true,
      );
      x.fill();
      x.restore();
    };
    // Maß zwischen zwei Punkten im Raum. Der Versatz schiebt die Maßlinie vom Körper weg.
    function mass({ x }, a, b, v = [0, 0, 0], t, farbe = "#11181b") {
      const p = q => [0, 1, 2].map(i => q[i] + v[i]);
      const [A, B, C, E] = [P(a), P(b), P(p(a)), P(p(b))];
      const l = Math.hypot(E[0] - C[0], E[1] - C[1]);
      if (l < 8) return;
      x.strokeStyle = x.fillStyle = farbe;
      x.lineWidth = 1.3;
      x.lineCap = "round";
      for (const [i, j] of [
        [A, C],
        [B, E],
      ]) {
        const d = Math.hypot(j[0] - i[0], j[1] - i[1]);
        if (d < 2) continue;
        const k = (d + 5) / d;
        weg(x, [i, [i[0] + (j[0] - i[0]) * k, i[1] + (j[1] - i[1]) * k]]);
        x.stroke();
      }
      const w = Math.atan2(E[1] - C[1], E[0] - C[0]);
      const m = [(C[0] + E[0]) / 2, (C[1] + E[1]) / 2];
      if (l > 26) {
        weg(x, [C, E]);
        x.stroke();
        pfeil(x, E, w);
        pfeil(x, C, w + Math.PI);
      } else {
        // Zu wenig Platz: Pfeile von außen
        const [cx, cy] = [Math.cos(w), Math.sin(w)];
        weg(x, [[C[0] - cx * 18, C[1] - cy * 18], C]);
        x.stroke();
        weg(x, [[E[0] + cx * 18, E[1] + cy * 18], E]);
        x.stroke();
        pfeil(x, C, w);
        pfeil(x, E, w + Math.PI);
      }
      const text = t ?? zahl(Math.hypot(...[0, 1, 2].map(i => a[i] - b[i])));
      let d = w;
      // Senkrechte Maße liest man von rechts, so wie in einer technischen Zeichnung
      if (d > Math.PI / 2 - 0.01) d -= Math.PI;
      if (d < -Math.PI / 2 - 0.01) d += Math.PI;
      // Die Zahl steht auf der Seite, die vom Körper weg zeigt
      const vor =
        Math.sign((m[0] - (A[0] + B[0]) / 2) * -Math.sin(d) + (m[1] - (A[1] + B[1]) / 2) * Math.cos(d)) || -1;
      const ab = l > 26 ? 12 : 13;
      schrift(
        x,
        text,
        [m[0] - Math.sin(d) * vor * ab, m[1] + Math.cos(d) * vor * ab],
        farbe,
        o.schrift || 16,
        d,
      );
    }
    function skizze(D, k) {
      const { x } = D;
      const E = BAUEN.EBENEN[k.auf || "oben"];
      const pt = p => BAUEN.ort(E, p[0], p[1], k.ab || 0);
      if (k.punkt) {
        // Ein einzelner Punkt, zum Beispiel die Spitze einer Pyramide
        const [a, b] = P(pt(k.punkt));
        x.beginPath();
        x.arc(a, b, 6.5, 0, 7);
        x.fillStyle = "#ffd21f";
        x.fill();
        x.lineWidth = 3;
        x.strokeStyle = "#11181b";
        x.stroke();
        return;
      }
      const f = k.art == "schwarz" ? "#11181b" : k.art == "rot" ? "#d3261b" : "#1763e0";
      const Z = BAUEN.skizze(k).flatMap(z => [z.aussen, ...z.innen]);
      if (k.art != "offen") {
        x.beginPath();
        for (const z of Z)
          (z.forEach((s, i) =>
            i ? x.lineTo(...P(pt(s.a)).slice(0, 2)) : x.moveTo(...P(pt(s.a)).slice(0, 2)),
          ),
            x.closePath());
        x.fillStyle = "rgba(70,82,92,.34)";
        x.fill("evenodd");
      }
      x.lineWidth = 3.6;
      x.lineJoin = x.lineCap = "round";
      x.strokeStyle = f;
      for (const z of Z)
        (weg(
          x,
          z.map(s => P(pt(s.a))),
          true,
        ),
          x.stroke());
      if (k.achse) {
        const [a, b] = k.achse.map(q => P(pt(q)));
        x.setLineDash([14, 5, 3, 5]);
        x.lineWidth = 2.6;
        x.strokeStyle = "#d3261b";
        weg(x, [a, b]);
        x.stroke();
        x.setLineDash([]);
      }
      for (const [a, b, v = [0, 0], t] of k.masse || [])
        mass(D, pt(a), pt(b), BAUEN.ort(E, v[0], v[1], 0), t, "#11181b");
    }

    /* ---------- Drehen ---------- */
    let lauf = 0;
    function hin(d, k, z = 1) {
      const [d0, k0, l0, t0] = [blick.dreh, blick.kipp, lupe, performance.now()];
      const id = ++lauf;
      const dd = ((((d - d0) % 360) + 540) % 360) - 180;
      (function schritt() {
        if (id != lauf || !el.isConnected) return;
        const t = ruhig() ? 1 : Math.min(1, (performance.now() - t0) / 420);
        const g = t * t * (3 - 2 * t);
        blick = { dreh: d0 + dd * g, kipp: k0 + (k - k0) * g };
        lupe = l0 + (z - l0) * g;
        grob = t < 1;
        zeichne();
        if (t < 1) requestAnimationFrame(schritt);
        else o.gedreht?.(blick);
      })();
    }
    const Z = new Map();
    let weit = 0;
    if (!o.fest) {
      cv.onpointerdown = e => {
        Z.set(e.pointerId, [e.clientX, e.clientY]);
        lauf++;
        cv.setPointerCapture(e.pointerId);
        weit = 0;
      };
      cv.onpointermove = e => {
        const a = Z.get(e.pointerId);
        if (!a) return;
        const b = [e.clientX, e.clientY];
        if (Z.size == 2) {
          const [q] = [...Z].filter(([i]) => i != e.pointerId).map(x => x[1]);
          const f = Math.hypot(b[0] - q[0], b[1] - q[1]) / (Math.hypot(a[0] - q[0], a[1] - q[1]) || 1);
          lupe = klemm(lupe * f, 0.6, 4);
        } else {
          blick = {
            dreh: blick.dreh - (b[0] - a[0]) * 0.55,
            kipp: klemm(blick.kipp + (b[1] - a[1]) * 0.55, -90, 90),
          };
          weit += Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
        }
        Z.set(e.pointerId, b);
        grob = true;
        neu();
      };
      cv.onpointerup = cv.onpointercancel = e => {
        if (!Z.delete(e.pointerId)) return;
        grob = false;
        neu();
        if (weit > 8) o.gedreht?.(blick);
        else if (o.tipp && e.type == "pointerup") {
          const k = cv.getBoundingClientRect();
          o.tipp([
            ((e.clientX - k.left) * cv.clientWidth) / k.width,
            ((e.clientY - k.top) * cv.clientHeight) / k.height,
          ]);
        }
      };
      cv.addEventListener(
        "wheel",
        e => {
          if (!matchMedia("(min-width:900px) and (min-height:520px)").matches) return;
          e.preventDefault();
          lupe = klemm(lupe * Math.exp(-e.deltaY * 0.0012), 0.6, 4);
          neu();
        },
        { passive: false },
      );
      cv.onkeydown = e => {
        if (o.tipp && (e.key == "Enter" || e.key == " ")) {
          e.preventDefault();
          return o.tipp(null);
        }
        const w = { ArrowLeft: [15, 0], ArrowRight: [-15, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] }[e.key];
        if (!w) return;
        e.preventDefault();
        e.stopPropagation();
        hin(blick.dreh + w[0], klemm(blick.kipp + w[1], -90, 90), lupe);
      };
      w.onclick = e => {
        const s = e.target.closest(".seite");
        if (s) hin(+s.dataset.d, +s.dataset.k);
      };
    } else cv.removeAttribute("tabindex");
    el.querySelectorAll(".m3d-blicke button").forEach(
      b => (b.onclick = () => hin(+b.dataset.d, +b.dataset.k)),
    );

    /* ---------- Druck-Film: Filomena läuft auf der obersten Schicht am Rand entlang ---------- */
    let film = 0;
    function druck(fertig, dauer) {
      if (M.leer) return;
      const id = ++film;
      lauf++;
      const [z0, z1] = M.g[2];
      const T = M.netz.P;
      // Der Punkt des Querschnitts, der in Richtung w am weitesten außen liegt
      const rand = (z, w) => {
        const [cw, sw] = [Math.cos(w), Math.sin(w)];
        let [best, wo] = [-1e9, null];
        for (let i = 0; i < T.length; i += 9)
          for (let k = 0; k < 3; k++) {
            const [a, b] = [i + 3 * k, i + 3 * ((k + 1) % 3)];
            if (T[a + 2] <= z == T[b + 2] <= z) continue;
            const t = (z - T[a + 2]) / (T[b + 2] - T[a + 2]);
            const p = [T[a] + (T[b] - T[a]) * t, T[a + 1] + (T[b + 1] - T[a + 1]) * t];
            const v = p[0] * cw + p[1] * sw;
            if (v > best) [best, wo] = [v, p];
          }
        return wo;
      };
      const lang = dauer || klemm(2600 + (z1 - z0) * 45, 3200, 6500);
      const t0 = performance.now();
      const ende = () => {
        bisZ = null;
        grob = false;
        spinne.hidden = true;
        zeichne();
        fertig?.();
      };
      if (ruhig()) return ende();
      spinne.hidden = false;
      let letzter = null;
      (function schritt() {
        if (id != film || !el.isConnected) return;
        const t = (performance.now() - t0) / lang;
        if (t >= 1) return ende();
        // In Stufen, damit man die Schichten ahnt
        const S = 46;
        bisZ = z0 + ((z1 - z0) * Math.ceil(t * S)) / S - 1e-4;
        grob = true;
        zeichne();
        const p = rand(Math.min(bisZ, z1 - 1e-3), t * S * 0.9) || letzter;
        if (p) {
          letzter = p;
          const [a, b] = P([p[0], p[1], bisZ]);
          spinne.style.transform = `translate(${a.toFixed(1)}px, ${b.toFixed(1)}px)`;
        }
        requestAnimationFrame(schritt);
      })();
    }

    const f = {
      zeig(n = {}) {
        film++;
        bisZ = null;
        spinne.hidden = true;
        const alt = o;
        o = { ...o, ...n };
        if (["plan", "modell", "bis", "bunt", "malfarbe", "raum"].some(k => k in n && n[k] !== alt[k]) || !M)
          nimm();
        rahmen();
        if (n.blick) hin(n.blick.dreh, n.blick.kipp);
        else zeichne();
      },
      hin,
      film: druck,
      neu: zeichne,
      get blick() {
        return blick;
      },
      // Vergrößerung abfragen oder setzen, 1 ist normal
      lupe(x) {
        if (x) ((lupe = klemm(x, 0.6, 4)), zeichne());
        return lupe;
      },
      get modell() {
        return M;
      },
      punkt: p => P(p),
      canvas: cv,
    };
    nimm();
    rahmen();
    zeichne();
    new ResizeObserver(() => neu()).observe(feld);
    document.fonts?.ready.then(neu);
    return f;
  };
  // Gebautes Modell zu einem Bauplan, aus dem Lager oder neu
  F.hol = hol;
  F.FARBEN = FARBEN;
  return F;
})();

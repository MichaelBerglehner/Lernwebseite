/* Zeichenwelt der Blockwerkstatt: Eine Schnecke kriecht und hinterlässt eine Spur (Schildkrötengrafik).

   Die Vorlage muss man nicht extra beschreiben: Sie entsteht aus der Musterlösung der Stufe.
   Angaben in welt: { art: "spur", start: [Richtung in Grad, 0 = nach rechts], farbe: "gruen", masse: false,
     flaeche: 480 }   so breit ist das Blatt mindestens
   Verglichen wird das fertige Bild. Reihenfolge und Richtung der Striche sind egal. */
{
  const { Halt } = LAUF;
  const FARBEN = {
    rot: "#e8483b",
    orange: "#ff9a2e",
    gelb: "#f5c400",
    gruen: "#3f9a2d",
    blau: "#1a6fb8",
    lila: "#8e5bd6",
  };

  WELTEN.spur = (def, stufe) => {
    const o = { ...def, ...stufe };
    let Z;
    let sicht = null;
    let anim = null;
    const W = { stetig: false, art: "spur", name: "Die Schnecke", karten: 1, vorlage: [] };

    W.neu = () => {
      Z = { x: 0, y: 0, w: o.start?.[0] || 0, farbe: o.farbe || "gruen", an: true, S: [] };
      anim = null;
      sicht?.neu();
    };
    W.tu = (b, w, u, L) => {
      const von = { x: Z.x, y: Z.y, w: Z.w };
      let d = 0.5;
      if (b == "gehe") {
        const r = (Z.w * Math.PI) / 180;
        Z.x += Math.cos(r) * w[0];
        Z.y += Math.sin(r) * w[0];
        if (Math.hypot(Z.x, Z.y) > 1500) throw new Halt("Die Schnecke ist weit aus dem Bild gekrochen.");
        if (Z.an && w[0]) Z.S.push([von.x, von.y, Z.x, Z.y, Z.farbe]);
        d = Math.min(1.6, 0.4 + Math.abs(w[0]) / 130);
      } else if (b == "lgrad" || b == "rgrad") {
        Z.w += b == "lgrad" ? -w[0] : w[0];
        d = Math.min(1, 0.35 + Math.abs(w[0]) / 240);
      } else if (b == "farbe") {
        Z.farbe = w[0];
        d = 0.3;
      } else if (b == "spur") {
        Z.an = w[0] == "an";
        d = 0.3;
      }
      sicht?.tu(von, { x: Z.x, y: Z.y, w: Z.w }, d * 1000, L, b);
      return d;
    };
    W.frage = () => false;
    W.lage = () =>
      [Math.round(Z.x), Math.round(Z.y), Math.round(((Z.w % 360) + 360) % 360), Z.farbe, Z.an].join();
    W.zustand = () => Z;

    // Abstand eines Punktes von einer Strecke
    const weit = (x, y, [a, b, c, d]) => {
      const l = (c - a) ** 2 + (d - b) ** 2;
      const t = l ? Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / l)) : 0;
      return Math.hypot(x - a - t * (c - a), y - b - t * (d - b));
    };
    // Welcher Teil der Striche in A liegt auf den Strichen in B?
    const anteil = (A, B, mitFarbe) => {
      let n = 0;
      let ok = 0;
      A.forEach(s => {
        const l = Math.hypot(s[2] - s[0], s[3] - s[1]);
        const k = Math.max(2, Math.ceil(l / 4));
        for (let i = 0; i <= k; i++) {
          const x = s[0] + ((s[2] - s[0]) * i) / k;
          const y = s[1] + ((s[3] - s[1]) * i) / k;
          n++;
          ok += B.some(t => (!mitFarbe || t[4] == s[4]) && weit(x, y, t) < 3);
        }
      });
      return n ? ok / n : 1;
    };
    W.fertig = () => {
      const V = W.vorlage;
      if (!Z.S.length) return { ok: false, m: "Die Schnecke hat noch nichts gezeichnet." };
      const da = anteil(V, Z.S);
      const zuviel = anteil(Z.S, V);
      if (zuviel < 0.985)
        return { ok: false, m: "Hier passt etwas nicht. Vergleiche deine Spur mit der hellen Vorlage." };
      if (da < 0.985)
        return {
          ok: false,
          m: `Super Anfang! Etwa ${Math.max(5, Math.round((da * 100) / 5) * 5)} Prozent der Vorlage sind geschafft.`,
        };
      if (anteil(V, Z.S, true) < 0.97)
        return { ok: false, m: "Die Form stimmt. Jetzt fehlen noch die richtigen Farben." };
      return { ok: true };
    };

    W.ansicht = el => {
      W.id = WELTEN.id = (WELTEN.id || 0) + 1;
      const V = W.vorlage;
      const X = [0, ...V.flatMap(s => [s[0], s[2]])];
      const Y = [0, ...V.flatMap(s => [s[1], s[3]])];
      const rand = 46;
      let x0 = Math.min(...X) - rand;
      let y0 = Math.min(...Y) - rand;
      let b = Math.max(...X) + rand - x0;
      let h = Math.max(...Y) + rand - y0;
      // Nicht zu nah heran, sonst wirkt die Schnecke riesig
      const min = o.flaeche || 250;
      if (b < min) {
        x0 -= (min - b) / 2;
        b = min;
      }
      if (h < min * 0.8) {
        y0 -= (min * 0.8 - h) / 2;
        h = min * 0.8;
      }
      W.breite = b;
      W.hoehe = h;
      let punkte = "";
      for (let x = Math.ceil(x0 / 50) * 50; x < x0 + b; x += 50) {
        for (let y = Math.ceil(y0 / 50) * 50; y < y0 + h; y += 50) punkte += `M${x} ${y}h.01`;
      }
      const linie = (S, e) => S.map(s => `<path d="M${s[0]} ${s[1]}L${s[2]} ${s[3]}" ${e(s)}/>`).join("");
      // Maße an der Vorlage: jede Länge einmal
      const da = new Set();
      const mx = X.reduce((a, c) => a + c, 0) / X.length;
      const my = Y.reduce((a, c) => a + c, 0) / Y.length;
      const masse =
        o.masse === false
          ? ""
          : V.map(s => {
              const l = Math.round(Math.hypot(s[2] - s[0], s[3] - s[1]));
              if (da.has(l) || da.size > 3) return "";
              da.add(l);
              const a = (s[0] + s[2]) / 2;
              const c = (s[1] + s[3]) / 2;
              const nx = -(s[3] - s[1]) / l;
              const ny = (s[2] - s[0]) / l;
              const q = nx * (a - mx) + ny * (c - my) >= 0 ? 21 : -21;
              return `<text x="${a + nx * q}" y="${c + ny * q + 6}" class="bw-mass">${l}</text>`;
            }).join("");
      el.innerHTML = `<svg class="bw-karte" viewBox="${x0 - 3} ${y0 - 3} ${b + 6} ${h + 6}" role="img" aria-label="Die Schnecke zeichnet eine Form nach"><defs><clipPath id="bw-rund${W.id}"><rect x="${x0}" y="${y0}" width="${b}" height="${h}" rx="14"/></clipPath></defs><g clip-path="url(#bw-rund${W.id})" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="${x0}" y="${y0}" width="${b}" height="${h}" fill="#f4f9ea"/><path d="${punkte}" stroke="#c9d9b3" stroke-width="4"/><g class="bw-vorlage">${linie(V, s => `stroke="${FARBEN[s[4]]}" stroke-opacity=".28" stroke-width="15"`)}</g>${masse}<g class="bw-spur"></g></g><g class="bw-figur">${WELTEN.bild("schnecke", 0, 0, 58)}</g><rect x="${x0}" y="${y0}" width="${b}" height="${h}" rx="14" fill="none" stroke="#111" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`;
      const q = s => el.querySelector(s);
      const fig = q(".bw-figur");
      const setz = (x, y, w) => fig.setAttribute("transform", `translate(${x} ${y}) rotate(${w})`);
      const strich = s => `stroke="${FARBEN[s[4]]}" stroke-width="6.5"`;
      sicht = W.sicht = {
        neu() {
          setz(0, 0, Z.w);
          q(".bw-spur").innerHTML = "";
        },
        tu(von, nach, d, L, art) {
          if (anim?.neu) sicht.fest();
          const S = Z.S.at(-1);
          const neu = art == "gehe" && Z.an && S;
          anim = { von, nach, t: performance.now(), ms: d / (L?.tempo || 2), art, neu };
          if (neu)
            q(".bw-spur").insertAdjacentHTML(
              "beforeend",
              `<path class="jetzt" d="M${von.x} ${von.y}h.01" ${strich(S)}/>`,
            );
        },
        fest() {
          const p = q(".bw-spur .jetzt");
          if (p && anim) {
            p.setAttribute("d", `M${anim.von.x} ${anim.von.y}L${anim.nach.x} ${anim.nach.y}`);
            p.classList.remove("jetzt");
          }
        },
        zeig() {},
      };
      W.bild = jetzt => {
        if (!anim) return;
        const p = Math.min(1, (jetzt - anim.t) / anim.ms);
        const { von, nach } = anim;
        const x = von.x + (nach.x - von.x) * p;
        const y = von.y + (nach.y - von.y) * p;
        setz(x, y, von.w + (nach.w - von.w) * p);
        if (anim.neu) q(".bw-spur .jetzt")?.setAttribute("d", `M${von.x} ${von.y}L${x} ${y}`);
        if (p >= 1) {
          sicht.fest();
          anim = null;
        }
      };
      W.neu();
    };
    W.neu();
    return W;
  };
}

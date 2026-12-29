/* Bühne der Blockwerkstatt: mehrere Figuren, die auf Klicks und Tasten reagieren (Unterwasser-Disco, Beachvolleyball).

   Angaben in welt: { art: "buehne", hintergrund: "meer" oder "strand", figuren: { heinz: { name, x, y, bild, g } },
     ziele: [...] }
     x, y       von der Mitte aus gezählt, die Bühne ist 480 breit und 320 hoch, y zeigt nach oben
     g          Größe, w Richtung in Grad (0 = rechts, 90 = oben)
   Ein Ziel wird abgehakt, sobald es beim Ausprobieren passiert:
     { t: "Heinz sagt etwas, wenn du ihn anklickst", durch: "klick", figur: "heinz", tat: "sage" }
     durch      start, klick oder taste, dazu taste: "leer"
     tat        Kürzel des Bausteins oder eine Liste davon, mal: so oft, wert: Text oder Zahl im ersten Feld,
                richtung: "links" bei „gehe … nach …“
     variable   { punkte: 3 } oder { punkte: x => x > 2 }, danach: true erst nach dem Ziel davor
     test       eigene Prüfung test(Bühne, Lauf) */
{
  const { Halt } = LAUF;
  const BR = 480;
  const HO = 320;
  const HINTERGRUND = { meer: "#5cc3e8", strand: "#bfe9fb", halle: "#e9dcc0" };

  WELTEN.buehne = (def, stufe) => {
    const o = { ...def, ...stufe };
    const N = Object.keys(o.figuren);
    let Z;
    let sicht = null;
    const tasten = new Set();
    const W = { stetig: true, art: "buehne", breite: BR, hoehe: HO, karten: 1, figuren: o.figuren };

    W.neu = () => {
      Z = { F: {}, licht: false, log: [], ok: new Set(), zeit: 0, vorbei: false, stoesse: {} };
      N.forEach(n => {
        const f = o.figuren[n];
        Z.F[n] = {
          x: f.x,
          y: f.y,
          w: f.w ?? 0,
          g: 1,
          farbe: 0,
          sagt: "",
          bis: 0,
          salto: 0,
          r: f.r || (f.g || 90) * 0.4,
        };
      });
      sicht?.neu();
    };
    W.taste = (t, unten) => (unten ? tasten.add(t) : tasten.delete(t));
    W.alleTastenLos = () => tasten.clear();

    const merke = (b, w, u) =>
      Z.log.push({ b, w, durch: u.durch, taste: u.taste, figur: u.figur, zeit: Z.zeit });

    W.tu = (b, w, u) => {
      const f = Z.F[u.figur];
      let d = 0;
      let zaehlt = true;
      if (b == "lauf") {
        const r = { rechts: [1, 0], links: [-1, 0], oben: [0, 1], unten: [0, -1] }[w[1]];
        const rand = f.r * 0.8;
        f.x = Math.max(-BR / 2 + rand, Math.min(BR / 2 - rand, f.x + r[0] * w[0]));
        f.y = Math.max(-HO / 2 + rand, Math.min(HO / 2 - rand, f.y + r[1] * w[0]));
      } else if (b == "platz") {
        Object.assign(f, { x: o.figuren[u.figur].x, y: o.figuren[u.figur].y, w: o.figuren[u.figur].w ?? 0 });
      } else if (b == "flieg") {
        const r = (f.w * Math.PI) / 180;
        f.x += Math.cos(r) * w[0];
        f.y += Math.sin(r) * w[0];
        if (Math.abs(f.x) > 900 || Math.abs(f.y) > 700) {
          throw new Halt(`${o.figuren[u.figur].name} ist aus dem Bild geflogen.`);
        }
      } else if (b == "prall") {
        // Nur umdrehen, wenn die Figur zum Rand hin fliegt
        const r = (f.w * Math.PI) / 180;
        let vx = Math.cos(r);
        let vy = Math.sin(r);
        zaehlt = false;
        if ((f.x > BR / 2 - f.r && vx > 0) || (f.x < -BR / 2 + f.r && vx < 0)) {
          vx = -vx;
          zaehlt = true;
        }
        if ((f.y > HO / 2 - f.r && vy > 0) || (f.y < -HO / 2 + f.r && vy < 0)) {
          vy = -vy;
          zaehlt = true;
        }
        f.w = (Math.atan2(vy, vx) * 180) / Math.PI;
        f.x = Math.max(-BR / 2 + f.r, Math.min(BR / 2 - f.r, f.x));
        f.y = Math.max(-HO / 2 + f.r, Math.min(HO / 2 - f.r, f.y));
        if (zaehlt) KLANG_("ball");
      } else if (b == "hoch") {
        // Je weiter außen der Ball auftrifft, desto schräger fliegt er weg
        const p = Z.F[N.find(n => o.figuren[n].flach)] || f;
        const quer = Math.max(-1, Math.min(1, (f.x - p.x) / 45));
        f.w = 90 - quer * 38 + (quer == 0 ? 9 : 0);
        KLANG_("ball");
      } else if (b == "salto") {
        f.salto = Z.zeit + 700;
        d = 700;
      } else if (b == "sage" || b == "sagezeit") {
        f.sagt = LAUF.komma(w[0]);
        f.bis = b == "sage" ? Infinity : Z.zeit + w[1] * 1000;
        if (b == "sagezeit") d = w[1] * 1000;
      } else if (b == "ton") {
        KLANG_(w[0]);
        d = 300;
      } else if (b == "bunt") {
        f.farbe = (f.farbe + 1) % 6;
      } else if (b == "werde") {
        f.g = Math.max(0.4, Math.min(2, f.g * (w[0] == "groesser" ? 1.2 : 1 / 1.2)));
      } else if (b == "licht") {
        Z.licht = w[0] == "an";
      } else if (b == "ende") {
        Z.vorbei = true;
      }
      if (zaehlt) merke(b, w, u);
      return d;
    };
    const KLANG_ = n => sicht && typeof KLANG != "undefined" && KLANG(n);

    W.frage = (b, w, u) => {
      const f = Z.F[u.figur];
      if (b == "gedrueckt") return tasten.has(w[0]);
      if (b == "beruehrt") {
        if (w[0] == "rand") return Math.abs(f.x) > BR / 2 - f.r - 1 || Math.abs(f.y) > HO / 2 - f.r - 1;
        if (w[0] == "sand") return f.y < -HO / 2 + f.r + 26;
        const p = Z.F[w[0]];
        if (!p) return false;
        // Rosi trifft nur, wenn der Ball von oben kommt. Sonst zählte ein Treffer mehrmals
        const q = o.figuren[w[0]].flach;
        return q
          ? Math.abs(f.x - p.x) < q[0] &&
              f.y - p.y < q[1] + f.r &&
              f.y - p.y > 0 &&
              Math.sin((f.w * Math.PI) / 180) < 0
          : Math.hypot(f.x - p.x, f.y - p.y) < f.r + p.r;
      }
      return false;
    };
    W.variable = (v, x, u) => merke("variable", [v, x], u);
    W.schritt = dt => (Z.zeit += dt);
    W.zustand = () => Z;

    const passt = (z, e) =>
      (!z.durch || e.durch == z.durch) &&
      (!z.taste || e.taste == z.taste) &&
      (!z.figur || e.figur == z.figur) &&
      (!z.tat || [z.tat].flat().includes(e.b)) &&
      (!z.richtung || e.w?.[1] == z.richtung) &&
      (z.wert === undefined || String(e.w?.[0]).toLowerCase() == String(z.wert).toLowerCase());
    const erfuellt = (z, L) => {
      if (z.test) return !!z.test(W, L);
      if (z.variable) {
        return Object.entries(z.variable).every(([v, x]) =>
          typeof x == "function" ? v in L.vars && x(L.vars[v]) : L.vars[v] == x,
        );
      }
      return Z.log.filter(e => passt(z, e)).length >= (z.mal || 1);
    };
    W.fertig = L => {
      const A = o.ziele || [];
      A.forEach((z, i) => {
        if (Z.ok.has(i) || (z.danach && !Z.ok.has(i - 1)) || !erfuellt(z, L)) return;
        Z.ok.add(i);
        sicht?.haken(Z.ok);
      });
      const ok = A.length > 0 && Z.ok.size == A.length;
      if (Z.vorbei)
        return { ok, schluss: true, m: ok ? "" : "Das Spiel ist zu Ende. Schau, welche Ziele noch fehlen." };
      return { ok: ok && !o.weiter, m: "Es sind noch nicht alle Ziele abgehakt." };
    };
    W.ziele = o.ziele;

    W.ansicht = el => {
      W.id = WELTEN.id = (WELTEN.id || 0) + 1;
      const sterne = Array.from(
        { length: 14 },
        (_, i) =>
          `<circle cx="${(i * 97) % BR}" cy="${(i * 61) % 230}" r="${3 + (i % 3) * 2}" fill="#ffffff40" stroke="#ffffff90" stroke-width="1.5"/>`,
      ).join("");
      const grund =
        o.hintergrund == "strand"
          ? `<rect width="${BR}" height="${HO}" fill="${HINTERGRUND.strand}"/><image href="${BLOCKSTAND.bild("strand")}" width="${BR}" height="${HO}"/>`
          : o.hintergrund == "meer"
            ? `<rect width="${BR}" height="${HO}" fill="${HINTERGRUND.meer}"/>${sterne}<image href="${BLOCKSTAND.bild("meer")}" width="${BR}" height="${HO}"/>`
            : `<rect width="${BR}" height="${HO}" fill="${HINTERGRUND[o.hintergrund] || "#fff"}"/>`;
      el.innerHTML = `<svg class="bw-karte bw-buehne" viewBox="-3 -3 ${BR + 6} ${HO + 6}" role="group" aria-label="Bühne"><defs><clipPath id="bw-rund${W.id}"><rect width="${BR}" height="${HO}" rx="14"/></clipPath></defs><g clip-path="url(#bw-rund${W.id})">${grund}<g class="bw-licht" hidden></g>${N.map(
        n => {
          const f = o.figuren[n];
          return `<g class="bw-spieler" data-n="${n}"${f.klickbar === false ? "" : ` tabindex="0" role="button" aria-label="${f.name} anklicken"`}><image href="${BLOCKSTAND.bild(f.bild || n)}" x="${-(f.g || 90) / 2}" y="${-(f.g || 90) / 2}" width="${f.g || 90}" height="${f.g || 90}"/></g>`;
        },
      ).join(
        "",
      )}</g><g class="bw-blasen"></g><rect width="${BR}" height="${HO}" rx="14" fill="none" stroke="#111" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`;
      const q = s => el.querySelector(s);
      const G = Object.fromEntries(N.map(n => [n, q(`[data-n=${n}]`)]));
      const FARBEN = ["", "#e8483b", "#ffd21f", "#7cc04b", "#8e5bd6", "#1a6fb8"];
      let hakenF = null;
      sicht = W.sicht = {
        neu() {
          male();
          hakenF?.(Z.ok);
        },
        haken: x => hakenF?.(x),
        beiHaken: f => (hakenF = f),
        beiKlick: f =>
          N.forEach(n => {
            if (o.figuren[n].klickbar === false) return;
            G[n].onclick = () => f(n);
            G[n].onkeydown = e => {
              if (e.key != "Enter" && e.key != " ") return;
              e.preventDefault();
              e.stopPropagation();
              f(n);
            };
          }),
        zeig() {},
      };
      let blasen = "";
      function male() {
        N.forEach(n => {
          const f = Z.F[n];
          const s = f.salto > Z.zeit ? 360 * (1 - (f.salto - Z.zeit) / 700) : 0;
          G[n].setAttribute(
            "transform",
            `translate(${f.x + BR / 2} ${HO / 2 - f.y}) rotate(${s}) scale(${f.g})`,
          );
          G[n].style.filter = f.farbe ? `hue-rotate(${f.farbe * 60}deg)` : "";
        });
        // Das Licht wechselt langsam die Farbe, damit nichts flackert
        const l = q(".bw-licht");
        l.toggleAttribute("hidden", !Z.licht);
        if (Z.licht) {
          const k = Math.floor(Z.zeit / 1100) % 5;
          if (l.dataset.k != k) {
            l.dataset.k = k;
            l.innerHTML = [0, 1, 2]
              .map(
                i =>
                  `<path d="M${90 + i * 150} -10L${10 + i * 150} 330H${170 + i * 150}Z" fill="${FARBEN[1 + ((k + i) % 5)]}" opacity=".38"/>`,
              )
              .join("");
          }
        }
        const b = N.filter(n => Z.F[n].sagt !== "" && Z.F[n].bis > Z.zeit)
          .map(n => {
            const f = Z.F[n];
            const t = String(f.sagt).slice(0, 40);
            const br = Math.max(54, t.length * 10.5 + 28);
            const sx = f.x + BR / 2;
            const x = Math.max(6, Math.min(BR - br - 6, sx - br / 2 + 20));
            const y = Math.max(6, HO / 2 - f.y - (o.figuren[n].g || 90) * 0.5 * f.g - 44);
            return `<path d="M${sx} ${y + 34}l4 15 12-15" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/><rect x="${x}" y="${y}" width="${br}" height="36" rx="13" fill="#fff" stroke="#111" stroke-width="3"/><path d="M${sx + 1.5} ${y + 35}h12" stroke="#fff" stroke-width="5"/><text x="${x + br / 2}" y="${y + 25}" class="bw-sagt">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;
          })
          .join("");
        if (b != blasen) q(".bw-blasen").innerHTML = blasen = b;
      }
      W.bild = male;
      W.neu();
    };
    W.neu();
    return W;
  };
}

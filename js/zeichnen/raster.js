/* Digitale Rasterskizze (Modul 2.4.1): Linien von Punkt zu Punkt ziehen, auf Karopapier oder Isometriepapier.

   { art: "spiel", name: "raster", daten: { runden: [{ … }] } }
     t         Auftrag
     papier    "karo" (Vorgabe) oder "iso"
     feld      Karo: [Spalten, Zeilen]. Isometrie: [erste Spalte, letzte Spalte, Höhe], die Spalte 0 geht durch den
               Startpunkt
     vor       Vorlage links: { k: Körper, … } mit den Angaben von BLATT.bild, { flach }, { tafel } oder
               { drehbar: Körper }
     soll      Lösung: Linien [[x1, y1, x2, y2, Art], …] in Kästchen, von links unten gezählt
               oder { k: Körper, blick, ort: [x, y], e: 10, verdeckt: true }, e = Millimeter je Kästchen
               oder { k: Körper, tafel: [x, y], e: 10 }: alle drei Ansichten, das Achsenkreuz liegt bei [x, y]
     fehlt     nur diese Linien fehlen, der Rest steht schon da: [[Punkt, Punkt], …], bei Körpern mit Punkten im Raum.
               Beim Dreitafelbild: "sa" (eine Ansicht fehlt) oder "verdeckt" (alle verdeckten Kanten fehlen)
               Beim Raumbild: "schnitt" (alles, was nicht auf den Kanten des Quaders liegt)
     fest      Linien, die schon dastehen (statt fehlt)
     arten     Stifte: "voll" (Vorgabe), "strich", "punkt"
     danach    Satz, wenn alles stimmt
   Gezeichnet wird mit Finger, Stift oder Maus, mit der Tastatur über Pfeiltasten und Leertaste. */
SPIELKASTEN("w24", "raster", {
  titel: "Rasterskizze",
  tipps: () => [
    el => el.querySelector(".w24-ra").hilf(),
    el => el.querySelector(".w24-ra").hilf(),
    el => el.querySelector(".w24-ra").hilf(),
  ],
  bau(el, d, gut, k) {
    const C = Math.cos(Math.PI / 6);
    const E = 10; // so groß ist ein Kästchen in der Zeichnung
    const BLAU = "#1d62c9";
    const NAMEN = { voll: "Sichtbar", strich: "Verdeckt", punkt: "Symmetrie" };
    const STIFT = {
      voll: '<path d="M3 12H45" stroke-width="5"/>',
      strich: '<path d="M3 12H45" stroke-width="3" stroke-dasharray="9 4.5"/>',
      punkt: '<path d="M3 12H45" stroke-width="3" stroke-dasharray="15 4 3 4" stroke-dashoffset="-1"/>',
      weg: '<path d="M10 17l14-12 12 8-9 8H14z" stroke-width="3" fill="#f7b0c4"/>',
    };
    let n = 0;

    const zahl = x => +x.toFixed(3);
    const ggt = (a, b) => (b ? ggt(b, a % b) : a);

    function runde() {
      const r = d.runden[n];
      const iso = r.papier == "iso";
      const arten = r.arten || ["voll"];
      // Gitterpunkt (a, b) → Papier und zurück
      const ort = iso ? ([a, b]) => [a * C * E, (a / 2 + b) * E] : ([a, b]) => [a * E, b * E];
      const gitter = (x, y) => {
        if (!iso) return [Math.round(x / E), Math.round(y / E)];
        const a = Math.round(x / (C * E));
        return [a, Math.round(y / E - a / 2)];
      };
      const [x0, y0, x1, y1] = iso
        ? [r.feld[0] * C * E, 0, r.feld[1] * C * E, r.feld[2] * E]
        : [0, 0, r.feld[0] * E, r.feld[1] * E];

      /* ---------- Linien als Menge kleiner Stücke von Gitterpunkt zu Gitterpunkt ---------- */
      const stuecke = ([a, b, c, e]) => {
        const g = ggt(Math.abs(c - a), Math.abs(e - b));
        return Array.from({ length: g }, (_, i) =>
          [
            [a + ((c - a) / g) * i, b + ((e - b) / g) * i],
            [a + ((c - a) / g) * (i + 1), b + ((e - b) / g) * (i + 1)],
          ]
            .map(p => p.map(Math.round))
            .sort((p, q) => p[0] - q[0] || p[1] - q[1])
            .join(),
        );
      };
      const setze = (M, l) => stuecke(l).forEach(s => M.set(s, l[4] || "voll"));
      const s = r.soll;
      const e = s.e || 10;
      const koerper = s.k && BLATT.hol(s.k);
      const blick = s.k && KOERPER.BLICK[s.blick || (iso ? "iso" : "va")];
      const rein = ([x, y]) => {
        const [dx, dy] = s.ort || [0, 0];
        const [a, b] = iso ? [x / e / C, y / e - x / e / C / 2] : [x / e, y / e];
        return [zahl(a + dx), zahl(b + dy)];
      };
      const SOLL = new Map();
      let linien = s;
      if (s.tafel) {
        const L = BLATT.lage(koerper, e);
        const mm = (x, i, a) => zahl((x + L[a][i]) / e + s.tafel[i]);
        linien = ["va", "sa", "ds"].flatMap(a =>
          KOERPER.linien(koerper, KOERPER.BLICK[a]).map(l => [
            ...[mm(l[0], 0, a), mm(l[1], 1, a), mm(l[2], 0, a), mm(l[3], 1, a)],
            l[4] ? "voll" : "strich",
            a,
          ]),
        );
      } else if (s.k) {
        linien = KOERPER.linien(koerper, blick)
          .filter(l => l[4] || s.verdeckt)
          .map(l => [...rein([l[0], l[1]]), ...rein([l[2], l[3]]), l[4] ? "voll" : "strich"]);
      }
      linien.forEach(l => setze(SOLL, l));
      const FEST = new Map();
      if (r.fehlt == "schnitt") {
        // Kanten des Quaders, aus dem das Teil gesägt ist, stehen schon da
        const g = BLATT.groesse(koerper);
        const rand = ([p, q]) =>
          g.filter((w, i) => w.some(x => Math.abs(p[i] - x) + Math.abs(q[i] - x) < 1e-3)).length > 1;
        const L = KOERPER.stuecke(koerper, blick).filter(l => rand(koerper.K[l[5]]));
        KOERPER.fasse(L)
          .filter(l => l[4] || s.verdeckt)
          .forEach(l =>
            setze(FEST, [...rein([l[0], l[1]]), ...rein([l[2], l[3]]), l[4] ? "voll" : "strich"]),
          );
        FEST.forEach((art, x) => SOLL.get(x) != art && FEST.delete(x));
      } else if (typeof r.fehlt == "string") {
        linien
          .filter(l => (r.fehlt == "verdeckt" ? l[4] != "strich" : l[5] != r.fehlt))
          .forEach(l => setze(FEST, l));
      } else if (r.fehlt) {
        SOLL.forEach((art, x) => FEST.set(x, art));
        r.fehlt.forEach(l => {
          const p = s.k ? [...rein(KOERPER.papier(blick, l[0])), ...rein(KOERPER.papier(blick, l[1]))] : l;
          stuecke(p).forEach(x => FEST.delete(x));
        });
      }
      (r.fest || []).forEach(l => setze(FEST, l));

      let M = new Map(); // eigene Stücke
      let alt = []; // zum Rückgängigmachen
      let stift = arten[0];
      let von = null; // Anfang der Linie, die gerade entsteht
      let bis = null;
      let falsch = new Set();
      let fertig = false;
      let versuche = 0;
      let blink = null;

      /* ---------- Aufbau ---------- */
      const vor = r.vor ? `<div class="w24-ra-vor">${r.vor.drehbar ? "" : W24.bild(r.vor)}</div>` : "";
      el.innerHTML = `<div class="w24-ra${vor ? "" : " allein"}"><p class="w24-t">${r.t}</p>${vor}<div class="w24-ra-blatt" tabindex="0" role="application" aria-label="Zeichenfeld. Mit den Pfeiltasten bewegst du den Stift, mit der Leertaste setzt du Anfang und Ende einer Linie."></div></div><div class="w24-leiste"><span role="group" aria-label="Stifte">${[...arten, "weg"].map(a => `<button type="button" data-a="${a}" aria-pressed="${a == stift}"><svg viewBox="0 0 48 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linejoin="round">${STIFT[a]}</g></svg>${a == "weg" ? "Radierer" : arten.length > 1 ? NAMEN[a] : "Stift"}</button>`).join("")}</span><button type="button" class="zur" aria-label="Rückgängig"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-4" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></button><button type="button" class="pr">Prüfen</button></div>${k.fuss(d.runden.length > 1 ? d.runden.length : 0, "Zieh Linien von Punkt zu Punkt.")}`;
      if (d.runden.length > 1) k.stand(n);
      const feld = el.querySelector(".w24-ra-blatt");
      if (r.vor?.drehbar) W24.drehbar(el.querySelector(".w24-ra-vor"), r.vor.drehbar, r.vor);

      /* ---------- Zeichnen ---------- */
      const papier = (() => {
        const Z = BLATT.zeichnung();
        const L = (a, b) => Z.linie(...a, ...b, "duenn", { farbe: "#c3d4df", breite: 0.35 });
        if (!iso) {
          for (let a = 0; a <= r.feld[0]; a++) L(ort([a, 0]), ort([a, r.feld[1]]));
          for (let b = 0; b <= r.feld[1]; b++) L(ort([0, b]), ort([r.feld[0], b]));
        } else {
          for (let a = r.feld[0]; a <= r.feld[1]; a++) L([a * C * E, 0], [a * C * E, y1]);
          // schräge Linien auf das Feld zuschneiden
          for (let q = -40; q <= 60; q++) {
            [0.5, -0.5].forEach(m => {
              const y = a => (q + a * m) * E;
              let [a, b] = [r.feld[0], r.feld[1]];
              while (a < b && (y(a) < 0 || y(a) > y1)) a++;
              while (b > a && (y(b) < 0 || y(b) > y1)) b--;
              if (a < b) L([a * C * E, y(a)], [b * C * E, y(b)]);
            });
          }
        }
        if (s.tafel) {
          const [a, b] = s.tafel;
          const F = { farbe: "#7b8a92", breite: 0.7 };
          Z.linie(...ort([0, b]), ...ort([r.feld[0], b]), "duenn", F);
          Z.linie(...ort([a, 0]), ...ort([a, r.feld[1]]), "duenn", F);
        }
        return Z.inhalt();
      })();
      const male = (Z, m, farbe) => {
        ["punkt", "strich", "voll"].forEach(art => {
          const L = [...m]
            .filter(x => x[1] == art)
            .map(([x]) => {
              const p = x.split(",").map(Number);
              return [...ort([p[0], p[1]]), ...ort([p[2], p[3]]), true];
            });
          KOERPER.fasse(L).forEach(l =>
            Z.linie(...l.slice(0, 4), art, { farbe, breite: art == "voll" ? 1.7 : 1.1, mal: 1.5 }),
          );
        });
      };
      function zeichne() {
        const Z = BLATT.zeichnung();
        Z.roh(papier);
        if (fertig && koerper && !s.tafel) {
          KOERPER.flaechen(koerper, blick).forEach(f => {
            const c = BLATT.malfarbe(f.n, r.farbe || "holz");
            Z.flaeche(
              f.p.map(p => ort(rein(p))),
              c,
              { rand: c, breite: 0.3 },
            );
          });
        }
        if (r.start) Z.kreis(...ort(r.start), 2, { fuell: "#d8342a", farbe: "#fff", breite: 0.5 });
        male(Z, FEST, BLATT.TINTE);
        male(Z, new Map([...M].filter(([x]) => !falsch.has(x))), fertig ? BLATT.TINTE : BLAU);
        male(Z, new Map([...M].filter(([x]) => falsch.has(x))), "#d8342a");
        if (blink) {
          const p = blink.split(",").map(Number);
          Z.linie(...ort([p[0], p[1]]), ...ort([p[2], p[3]]), "voll", {
            farbe: "#ffb400",
            breite: 2.6,
            klasse: "blink",
          });
        }
        if (von) {
          const p = ort(von);
          Z.kreis(...p, 2.2, { fuell: "#ffe14d", farbe: BLAU, breite: 0.9 });
          if (bis && bis.join() != von.join()) {
            Z.linie(...p, ...ort(bis), stift == "weg" ? "voll" : stift, { farbe: "#7fa8e6", breite: 1.4 });
          }
        }
        if (bis && !fertig) Z.kreis(...ort(bis), 1.5, { fuell: "#fff", farbe: BLAU, breite: 0.8 });
        feld.innerHTML = Z.svg({ box: [x0, y0, x1, y1], rand: 3 });
      }

      /* ---------- Bedienen ---------- */
      const merk = () => alt.push(new Map(M));
      const linie = (p, q) => {
        merk();
        stuecke([...p, ...q]).forEach(x => !FEST.has(x) && M.set(x, stift));
        falsch.clear();
        blink = null;
      };
      const maus = x => {
        const svg = feld.querySelector("svg");
        const m = svg.getScreenCTM().inverse();
        const p = new DOMPoint(x.clientX, x.clientY).matrixTransform(m);
        return [p.x, -p.y];
      };
      const fang = x => {
        let [px, py] = maus(x);
        px = Math.min(x1, Math.max(x0, px));
        py = Math.min(y1, Math.max(y0, py));
        return gitter(px, py);
      };
      // Nächstes eigenes Stück unter dem Radierer
      const radiere = x => {
        const [px, py] = maus(x);
        let best = [0.42 * E, null];
        M.forEach((_, s) => {
          const q = s.split(",").map(Number);
          const [a, b] = [ort([q[0], q[1]]), ort([q[2], q[3]])];
          const v = [b[0] - a[0], b[1] - a[1]];
          const t = Math.min(
            1,
            Math.max(0, ((px - a[0]) * v[0] + (py - a[1]) * v[1]) / (v[0] ** 2 + v[1] ** 2)),
          );
          const w = Math.hypot(px - a[0] - v[0] * t, py - a[1] - v[1] * t);
          if (w < best[0]) best = [w, s];
        });
        if (best[1]) {
          M.delete(best[1]);
          falsch.delete(best[1]);
          zeichne();
        }
      };
      let zieht = false;
      feld.onpointerdown = x => {
        if (fertig) return;
        x.preventDefault();
        feld.focus({ preventScroll: true });
        feld.setPointerCapture(x.pointerId);
        if (stift == "weg") {
          merk();
          zieht = true;
          return radiere(x);
        }
        const p = fang(x);
        // Zweiter Klick: Linie fertig. Sonst beginnt hier eine neue.
        if (von && von.join() != p.join()) {
          linie(von, p);
          von = null;
          bis = p;
          return zeichne();
        }
        von = von ? null : p;
        bis = p;
        zieht = !!von;
        zeichne();
      };
      feld.onpointermove = x => {
        if (fertig) return;
        if (stift == "weg") return zieht && radiere(x);
        if (!von && x.pointerType != "mouse") return;
        const p = fang(x);
        if (bis?.join() == p.join()) return;
        bis = p;
        zeichne();
      };
      feld.onpointerup = feld.onpointercancel = x => {
        if (fertig || !zieht) return;
        zieht = false;
        if (stift == "weg") return;
        const p = fang(x);
        if (von && p.join() != von.join()) {
          linie(von, p);
          von = null;
        }
        zeichne();
      };
      feld.onpointerleave = () => {
        if (!von) bis = null;
        if (!fertig) zeichne();
      };
      feld.onkeydown = x => {
        const W = iso
          ? { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] }
          : { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] };
        if (W[x.key]) {
          x.preventDefault();
          x.stopPropagation();
          const p = bis || r.start || gitter((x0 + x1) / 2, (y0 + y1) / 2);
          const q = [p[0] + W[x.key][0], p[1] + W[x.key][1]];
          const [a, b] = ort(q);
          if (a >= x0 - 1 && a <= x1 + 1 && b >= y0 - 1 && b <= y1 + 1) bis = q;
        } else if (x.key == " " || x.key == "Enter") {
          x.preventDefault();
          if (!bis) return;
          if (stift == "weg") {
            merk();
            [...M.keys()]
              .filter(s => s.startsWith(bis.join() + ",") || s.endsWith("," + bis.join()))
              .forEach(s => M.delete(s));
          } else if (von && von.join() != bis.join()) {
            linie(von, bis);
            von = null;
          } else von = von ? null : bis;
        } else if (x.key == "Escape") von = null;
        else return;
        zeichne();
      };
      el.querySelectorAll("[data-a]").forEach(
        b =>
          (b.onclick = () => {
            stift = b.dataset.a;
            von = null;
            el.querySelectorAll("[data-a]").forEach(c => c.setAttribute("aria-pressed", c == b));
            zeichne();
          }),
      );
      el.querySelector(".zur").onclick = () => {
        if (fertig) return;
        if (von) von = null;
        else if (alt.length) M = alt.pop();
        falsch.clear();
        zeichne();
      };

      /* ---------- Prüfen ---------- */
      const offen = () => [...SOLL].filter(([x, art]) => (FEST.get(x) || M.get(x)) != art).map(x => x[0]);
      const ganze = L =>
        KOERPER.fasse(
          L.map(x => {
            const p = x.split(",").map(Number);
            return [...ort([p[0], p[1]]), ...ort([p[2], p[3]]), true];
          }),
        ).length;
      el.querySelector(".pr").onclick = () => {
        if (fertig) return;
        von = null;
        blink = null;
        falsch = new Set([...M].filter(([x, art]) => SOLL.get(x) != art).map(x => x[0]));
        const f = offen().filter(x => !falsch.has(x));
        if (!M.size)
          k.melde("Zeichne zuerst. Zieh dafür mit dem Finger oder der Maus von einem Punkt zum anderen.");
        else if (falsch.size) {
          versuche++;
          const art = [...falsch].some(x => SOLL.has(x));
          const z = ganze([...falsch]);
          k.melde(
            `${z == 1 ? "Eine Linie passt" : `${z} Linien passen`} noch nicht. ${art ? "Achte auch auf die Linienart." : "Rot ist falsch, blau stimmt."}`,
            "nein",
          );
        } else if (f.length) {
          versuche++;
          const z = ganze(f);
          k.melde(
            `Alles, was dasteht, stimmt. Es ${z == 1 ? "fehlt noch <b>eine Linie</b>" : `fehlen noch <b>${z} Linien</b>`}.`,
            "nein",
          );
        } else {
          fertig = true;
          el.querySelector(".w24-leiste").hidden = true;
          if (d.runden.length > 1) k.stand(n + 1);
          k.melde(`<b class="gut">Genau so!</b> ${r.danach || ""}`, "ja");
          if (n + 1 < d.runden.length) k.weiter("Weiter", () => (n++, runde()));
          else gut();
        }
        zeichne();
      };
      const kasten = el.querySelector(".w24-ra");
      // Hilfe: zeigt eine Linie, die noch fehlt, oder nennt eine, die weg muss
      kasten.hilf = () => {
        if (fertig) return "Diese Zeichnung stimmt schon.";
        const zuviel = [...M].filter(([x]) => !SOLL.has(x));
        if (zuviel.length) {
          falsch = new Set(zuviel.map(x => x[0]));
          zeichne();
          return "Die roten Linien gehören nicht in die Zeichnung. Radiere sie weg.";
        }
        const f = offen();
        if (!f.length) return "Alles stimmt. Klicke auf „Prüfen“.";
        // Von der ersten offenen Linie die ganze Länge zeigen
        const p = f[0].split(",").map(Number);
        const art = SOLL.get(f[0]);
        const v = [p[2] - p[0], p[3] - p[1]];
        const weiter = (q, s) => [q[0] + s * v[0], q[1] + s * v[1]];
        const fehlt = (a, b) => f.includes([...a, ...b].join()) && SOLL.get([...a, ...b].join()) == art;
        let [a, b] = [
          [p[0], p[1]],
          [p[2], p[3]],
        ];
        while (fehlt(b, weiter(b, 1))) b = weiter(b, 1);
        while (fehlt(weiter(a, -1), a)) a = weiter(a, -1);
        blink = [...a, ...b].join();
        zeichne();
        return `Hier fehlt eine Linie. Sie leuchtet gelb${arten.length > 1 ? ` und gehört zu „${NAMEN[art]}“` : ""}. Zeichne sie nach.`;
      };
      zeichne();
      k.passt();
    }
    runde();
  },
});

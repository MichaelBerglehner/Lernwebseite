/* Storyboard zeichnen: eine kleine Zeichenfläche im Format 16:9 mit Stift, Radierer, Rückgängig und Schablonen.
   STIFT(el, { bild, groesse: () => "nah", blick: () => "normal", fertig: adresse => … })
   Die Schablonen sind Gliederpuppen. Sie kommen gleich im richtigen Ausschnitt: halbnah bis zur Hüfte, groß nur das Gesicht.
   STIFT.schablone(ctx, b, h, was, groesse, blick) malt nur die Schablone. was: "eine", "zwei" oder "ding" */
const STIFT = (() => {
  const [B, H] = [960, 540];
  const [RAUS_B, RAUS_H] = [640, 360]; // so groß wird gespeichert
  // Wie viel Figur passt ins Bild? [Höhe des Bildes in Figuren, Luft über dem Kopf]
  const AUSSCHNITT = {
    weit: [6.5, 3.6],
    totale: [2.5, 1],
    halbtotale: [1.16, 0.08],
    halbnah: [0.66, 0.07],
    nah: [0.4, 0.04],
    gross: [0.23, 0.02],
    detail: [0.085, -0.062],
  };

  /* Die Puppe ist 1 hoch, die Füße stehen bei 0. Alle Teile sind Linienzüge oder Kreise */
  const PUPPE = {
    kreise: [[0, 0.915, 0.078]],
    flaechen: [
      [
        [-0.075, 0.81],
        [0.075, 0.81],
        [0.125, 0.785],
        [0.1, 0.5],
        [-0.1, 0.5],
        [-0.125, 0.785],
      ],
    ],
    linien: [
      [
        [-0.115, 0.77],
        [-0.165, 0.62],
        [-0.14, 0.48],
      ],
      [
        [0.115, 0.77],
        [0.165, 0.62],
        [0.14, 0.48],
      ],
      [
        [-0.05, 0.5],
        [-0.06, 0.26],
        [-0.055, 0.02],
        [-0.1, 0.005],
      ],
      [
        [0.05, 0.5],
        [0.06, 0.26],
        [0.055, 0.02],
        [0.1, 0.005],
      ],
      [
        [0, 0.84],
        [0, 0.81],
      ],
    ],
  };
  /* P(a, b) → [X, Y] auf dem Bild. mass(b): So groß ist ein Teil in der Höhe b */
  function puppe(x, P, mass, dreh = 0) {
    const zug = (L, zu) => {
      x.beginPath();
      L.forEach((p, i) => x[i ? "lineTo" : "moveTo"](...P(...p)));
      if (zu) x.closePath();
    };
    x.lineJoin = x.lineCap = "round";
    for (const L of PUPPE.linien) {
      zug(L);
      x.stroke();
    }
    x.fillStyle = "#fff";
    for (const L of PUPPE.flaechen) {
      zug(L, true);
      x.fill();
      x.stroke();
    }
    for (const [a, b, r] of PUPPE.kreise) {
      const [X, Y] = P(a, b);
      const s = r * mass(b);
      x.fillStyle = "#fff";
      x.beginPath();
      x.ellipse(X, Y, s, s * 1.12, 0, 0, 7);
      x.fill();
      x.stroke();
      // Gesicht: dreh verschiebt es zur Seite, in die die Figur schaut
      const g = dreh * s * 0.34;
      x.fillStyle = "#11181b";
      for (const v of [-1, 1]) {
        x.beginPath();
        x.ellipse(X + g + v * s * 0.33, Y - s * 0.08, s * 0.085, s * 0.12, 0, 0, 7);
        x.fill();
      }
      const alt = x.lineWidth;
      x.lineWidth = Math.max(2, s * 0.07);
      x.beginPath();
      x.arc(X + g, Y + s * 0.3, s * 0.3, 0.35, Math.PI - 0.35);
      x.stroke();
      x.lineWidth = alt;
    }
  }
  // Detail: ein Auge mit Braue
  function auge(x, b, h) {
    const [X, Y, s] = [b / 2, h * 0.56, h * 0.5];
    x.fillStyle = "#fff";
    x.beginPath();
    x.moveTo(X - s * 1.15, Y + s * 0.06);
    x.bezierCurveTo(X - s * 0.5, Y - s * 0.72, X + s * 0.55, Y - s * 0.68, X + s * 1.15, Y);
    x.bezierCurveTo(X + s * 0.5, Y + s * 0.55, X - s * 0.5, Y + s * 0.58, X - s * 1.15, Y + s * 0.06);
    x.fill();
    x.stroke();
    x.beginPath();
    x.arc(X, Y - s * 0.03, s * 0.43, 0, 7);
    x.stroke();
    x.fillStyle = "#11181b";
    x.beginPath();
    x.arc(X, Y - s * 0.03, s * 0.2, 0, 7);
    x.fill();
    x.lineWidth *= 3;
    x.beginPath();
    x.moveTo(X - s * 1.1, Y - s * 0.62);
    x.quadraticCurveTo(X, Y - s * 1.2, X + s * 1.15, Y - s * 0.66);
    x.stroke();
  }
  function schablone(x, b, h, was = "eine", groesse = "halbtotale", blick = "normal") {
    const [hoch, luft] = AUSSCHNITT[groesse] || AUSSCHNITT.halbtotale;
    const k = h / hoch;
    const oben = 1 + luft;
    x.save();
    x.strokeStyle = "#11181b";
    x.lineWidth = Math.max(4, Math.min(7, k * 0.012)) * (h / 540);
    x.lineJoin = x.lineCap = "round";
    const waagrecht = y => {
      x.beginPath();
      x.moveTo(0, y);
      x.lineTo(b, y);
      x.stroke();
    };
    if (was == "ding") {
      // Ein Ding auf dem Tisch: Der Ausschnitt bestimmt, wie groß es ist
      const s = Math.min(h * 0.62, Math.max(h * 0.07, k * 0.16));
      const [X, Y] = [b / 2 - s * 0.03, h * 0.72];
      const auf = blick == "vogel" ? 0.5 : blick == "frosch" ? 0 : 0.2; // So viel sieht man von der oberen Seite
      waagrecht(blick == "vogel" ? h * 0.06 : Y);
      x.fillStyle = "#fff";
      for (const P of [
        [
          [-0.5, 0],
          [0.3, 0],
          [0.3, -0.8],
          [-0.5, -0.8],
        ],
        [
          [0.3, 0],
          [0.56, -auf],
          [0.56, -0.8 - auf],
          [0.3, -0.8],
        ],
        [
          [-0.5, -0.8],
          [0.3, -0.8],
          [0.56, -0.8 - auf],
          [-0.24, -0.8 - auf],
        ],
      ]) {
        x.beginPath();
        P.forEach(([p, q], i) => x[i ? "lineTo" : "moveTo"](X + p * s, Y + q * s));
        x.closePath();
        x.fill();
        x.stroke();
      }
    } else if (groesse == "detail") auge(x, b, h);
    else {
      // Von unten gesehen sind die Füße groß und der Kopf ist klein, von oben umgekehrt
      const mitte = oben - hoch / 2;
      const m = Math.max(0.5, Math.min(0.9, mitte)); // Hier ist alles so groß wie sonst
      const s = ({ frosch: 1, vogel: -1.15 }[blick] || 0) / Math.max(0.45, Math.min(1, hoch));
      const K = s ? k * 0.88 : k;
      const tief = v => (s < 0 ? Math.max(v, m + 0.72 / s) : v); // Ganz unten läuft alles zusammen
      const breit = v => 1 + s * (m - tief(v));
      const Y = v => h / 2 + (mitte - m) * k + (m - tief(v) + (s * (m - tief(v)) ** 2) / 2) * K;
      if (oben - hoch < 0 && blick != "vogel") waagrecht(Y(0));
      const eine = (px, dreh) =>
        puppe(
          x,
          (a, v) => [b / 2 + (px + a) * breit(v) * K, Y(v)],
          v => breit(v) * K,
          dreh,
        );
      if (was == "zwei") {
        eine(-abstand(hoch), 1);
        eine(abstand(hoch), -1);
      } else eine(0, 0);
    }
    x.restore();
  }
  const abstand = hoch => Math.min(0.62, Math.max(0.1, hoch * 0.38));

  function bau(el, { bild = "", groesse = () => "halbtotale", blick = () => "normal", fertig = () => {} }) {
    const FARBEN = [
      ["#11181b", "Schwarz"],
      ["#c52d18", "Rot"],
      ["#1d7ca1", "Blau"],
    ];
    el.classList.add("stift");
    el.innerHTML = `<canvas width="${B}" height="${H}" role="img" aria-label="Zeichenfläche"></canvas>
      <div class="stift-werk" role="group" aria-label="Werkzeuge">${FARBEN.map(([f, n], i) => `<button type="button" class="farbe" data-farbe="${f}" aria-pressed="${!i}" aria-label="${n}" title="${n}"><i style="background:${f}"></i></button>`).join("")}<button type="button" data-farbe="weg" aria-pressed="false">Radierer</button><button type="button" data-tat="zurueck" title="Rückgängig" aria-label="Rückgängig">${FILM.symbol("zurueck")}</button><button type="button" data-tat="leer">Leer</button></div>
      <div class="stift-werk" role="group" aria-label="Schablonen"><span>Einfügen:</span><button type="button" data-schablone="eine">1 Person</button><button type="button" data-schablone="zwei">2 Personen</button><button type="button" data-schablone="ding">Ding</button><label class="stift-foto"><input type="file" accept="image/*">${FILM.symbol("foto")}<span>Foto</span></label></div>`;
    const c = el.querySelector("canvas");
    const x = c.getContext("2d", { willReadFrequently: true });
    let farbe = FARBEN[0][0];
    let foto = false;
    const alt = []; // für Rückgängig
    const weiss = () => {
      x.fillStyle = "#fff";
      x.fillRect(0, 0, B, H);
    };
    const sichern = () => {
      alt.push([x.getImageData(0, 0, B, H), foto]);
      if (alt.length > 10) alt.shift();
    };
    const raus = () => {
      const r = document.createElement("canvas");
      [r.width, r.height] = [RAUS_B, RAUS_H];
      r.getContext("2d").drawImage(c, 0, 0, RAUS_B, RAUS_H);
      fertig(foto ? r.toDataURL("image/jpeg", 0.72) : r.toDataURL("image/png"));
    };
    const lade = async adresse => {
      const b = new Image();
      b.src = adresse;
      await b.decode();
      return b;
    };
    weiss();
    if (bild) {
      foto = bild.startsWith("data:image/jpeg");
      lade(bild)
        .then(b => x.drawImage(b, 0, 0, B, H))
        .catch(() => {});
    }
    let letzte = null;
    const ort = e => {
      const r = c.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * B, ((e.clientY - r.top) / r.height) * H];
    };
    const male = (p, q) => {
      x.lineCap = x.lineJoin = "round";
      x.strokeStyle = farbe == "weg" ? "#fff" : farbe;
      x.lineWidth = farbe == "weg" ? 46 : 7;
      x.beginPath();
      x.moveTo(...p);
      x.lineTo(...q);
      x.stroke();
    };
    FILM.ziehe(c, {
      ab(e) {
        sichern();
        letzte = ort(e);
        male(letzte, [letzte[0] + 0.1, letzte[1]]);
      },
      zug(dx, dy, e) {
        // Der Stift meldet oft mehrere Punkte auf einmal
        for (const f of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
          const p = ort(f);
          male(letzte, p);
          letzte = p;
        }
      },
      ende: raus,
    });
    el.addEventListener("click", e => {
      const k = e.target.closest("button");
      if (!k) return;
      if (k.dataset.farbe) {
        farbe = k.dataset.farbe;
        el.querySelectorAll("[data-farbe]").forEach(b => b.setAttribute("aria-pressed", b == k));
      } else if (k.dataset.schablone) {
        sichern();
        schablone(x, B, H, k.dataset.schablone, groesse() || "halbtotale", blick());
        raus();
      } else if (k.dataset.tat == "leer") {
        sichern();
        weiss();
        foto = false;
        fertig("");
      } else if (k.dataset.tat == "zurueck" && alt.length) {
        const [d, f] = alt.pop();
        x.putImageData(d, 0, 0);
        foto = f;
        raus();
      }
    });
    el.querySelector('input[type="file"]').addEventListener("change", async e => {
      const [f] = e.target.files;
      e.target.value = "";
      if (!f) return;
      const url = URL.createObjectURL(f);
      try {
        const b = await lade(url);
        sichern();
        const s = Math.max(B / b.naturalWidth, H / b.naturalHeight);
        const [w, h] = [b.naturalWidth * s, b.naturalHeight * s];
        x.drawImage(b, (B - w) / 2, (H - h) / 2, w, h);
        foto = true;
        raus();
      } catch (x) {
        el.dispatchEvent(new CustomEvent("stift-fehler", { bubbles: true }));
      }
      URL.revokeObjectURL(url);
    });
    return { c, raus };
  }
  return Object.assign(bau, { schablone, AUSSCHNITT });
})();

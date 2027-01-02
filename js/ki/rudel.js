/* KI-Labor: Rudelfinder. Findet Gruppen in Daten ohne Etiketten (k-Means):
     1. Wirf k Näpfe irgendwohin.
     2. Jeder Hund läuft zum nächsten Napf.
     3. Jeder Napf wandert in die Mitte seiner Hunde.
     4. Wiederhole 2 und 3, bis sich nichts mehr ändert. */
KI.Rudel = {
  abstand: (a, b) => Math.hypot(...a.map((x, i) => x - b[i])),
  zuordnen: (P, N) =>
    P.map(p => {
      const d = N.map(n => KI.Rudel.abstand(p, n));
      return d.indexOf(Math.min(...d));
    }),
  // Mitte jeder Gruppe, leere Näpfe bleiben stehen
  mitten: (P, zu, N) =>
    N.map((n, k) => {
      const G = P.filter((_, i) => zu[i] == k);
      return G.length ? n.map((_, j) => KI.summe(G.map(p => p[j])) / G.length) : n;
    }),
  summe: (P, N) => KI.summe(P.map(p => Math.min(...N.map(n => KI.Rudel.abstand(p, n))))),
  // Bis nichts mehr passiert. Ergebnis: { N, zu, runden }
  finde(P, N, max = 60) {
    let zu = [],
      runden = 0;
    for (; runden < max; runden++) {
      const neu = KI.Rudel.zuordnen(P, N);
      if (neu.join() == zu.join()) break;
      zu = neu;
      N = KI.Rudel.mitten(P, zu, N);
    }
    return { N, zu, runden };
  },
  haufen(liste, saat) {
    const z = KI.wuerfel(saat);
    return KI.misch(
      liste.flatMap(([x, y, n, s]) =>
        Array.from({ length: n }, () =>
          [x, y].map(m => Math.round(KI.klemme(m + KI.glocke(z) * s, 0.3, 9.7) * 10) / 10),
        ),
      ),
      z,
    );
  },
};
KI.RUDEL = {
  // Hunde auf der Wiese: drei Gruppen, gut zu sehen
  wiese: () => ({
    x: "Energie",
    y: "Kuscheln",
    P: KI.Rudel.haufen(
      [
        [2, 8, 11, 0.75],
        [7.8, 7.2, 11, 0.8],
        [5, 2.2, 12, 0.85],
      ],
      7,
    ),
  }),
  // Kundschaft im Hundesalon: vier Gruppen, sie berühren sich fast
  salon: () => ({
    x: "Besuche im Jahr",
    y: "Euro je Besuch",
    fx: v => v * 3,
    fy: v => v * 12,
    P: KI.Rudel.haufen(
      [
        [1.8, 2, 14, 0.7],
        [8, 2.6, 13, 0.75],
        [2.2, 7.8, 10, 0.75],
        [7.6, 8, 9, 0.7],
      ],
      21,
    ),
  }),
  // Zwei Gruppen und ein Hund ganz weit weg
  ausreisser: () => ({
    x: "Energie",
    y: "Kuscheln",
    P: [
      ...KI.Rudel.haufen(
        [
          [2.4, 2.6, 9, 0.7],
          [5, 2.8, 9, 0.7],
        ],
        3,
      ),
      [9.5, 9.6],
    ],
  }),
};

/* Die Oberfläche. daten:
     satz: "wiese", "salon" oder "ausreisser"      k: 3     so viele Näpfe am Anfang
     modus: "hand"      Man zieht die Näpfe selbst, daneben steht, wie weit alle Hunde zusammen laufen
            "schritte"  Knöpfe für jeden Schritt des Algorithmus
            "farben"    sucht die wichtigsten Farben eines Bildes, bild: "bilder/….svg"
     kWahl: true        Zahl der Näpfe zum Verstellen      namen: [["…", x, y]]  Namen für die Gruppen zur Auswahl
     saat: 1            Startplätze der Näpfe
   Zustand: k, naepfe, zu (Napf je Hund), runden, fertig, summe (Laufweg), beste (kleinster Laufweg von Hand), geworfen (so oft neu
   geworfen), probiert ({ k: kleinster Laufweg }), namen (je Gruppe), passend (so viele Namen stimmen) */
KI.PROGRAMME.rudel = {
  name: "Rudelfinder",
  bau(raum, d, W) {
    const FARBEN = ["#e8590c", "#1971c2", "#2f9e44", "#9c36b5", "#c2255c", "#846358"];
    const modus = d.modus || "schritte";
    const S = modus == "farben" ? null : KI.RUDEL[d.satz || "wiese"]();
    const w = {
      k: d.k || 3,
      naepfe: [],
      zu: [],
      runden: 0,
      fertig: false,
      summe: 0,
      beste: Infinity,
      geworfen: 0,
      probiert: {},
      namen: {},
      passend: 0,
      dran: "zuordnen",
      stand: () => KI.kopie({ ...w, beste: w.beste == Infinity ? null : w.beste }),
      setze(s) {
        Object.assign(w, s, { beste: s.beste ?? Infinity });
        baue();
      },
    };
    const q = x => raum.querySelector(x);
    let zufall = KI.wuerfel(d.saat || 1);
    const wirf = () => {
      w.naepfe = Array.from({ length: w.k }, () =>
        [1, 1].map(() => Math.round((0.8 + zufall() * 8.4) * 10) / 10),
      );
      Object.assign(w, { zu: [], runden: 0, fertig: false, dran: "zuordnen", namen: {}, passend: 0 });
      rechne();
    };
    const rechne = () => {
      w.summe = KI.Rudel.summe(S.P, w.naepfe);
      if (modus == "hand") {
        w.zu = KI.Rudel.zuordnen(S.P, w.naepfe);
        w.beste = Math.min(w.beste, w.summe);
      }
    };

    /* ---------- Zeichnung: 10 mal 10 Einheiten, 50 Punkte je Einheit ---------- */
    const ort = ([x, y]) => [x * 50, (10 - y) * 50];
    const HUND = f =>
      `<circle r="10.500" fill="${f}"/><path d="M-6 -9C-14 -11 -17 3 -12 8C-8 7 -7 0 -5 -6Z" fill="${f}"/><path d="M6 -9C14 -11 17 3 12 8C8 7 7 0 5 -6Z" fill="${f}"/><circle cx="-3.600" cy="-1.800" r="1.900" class="weiss"/><circle cx="3.600" cy="-1.800" r="1.900" class="weiss"/><ellipse cy="3.600" rx="2.800" ry="2.100" class="schwarz"/>`;
    const NAPF = f =>
      `<path d="M-19 -4H19L15 11C14 14 -14 14 -15 11Z" fill="${f}"/><ellipse cy="-4" rx="19" ry="5.500" fill="#fff"/><ellipse cy="-4" rx="13" ry="3" fill="#a8743f"/>`;
    const male = () => {
      const fx = S.fx || (x => x),
        fy = S.fy || (x => x);
      q(".ki-wiese").innerHTML =
        `<svg viewBox="-46 -12 562 560" role="img" aria-label="${S.P.length} Hunde, ${w.k} Näpfe"><rect width="500" height="500" rx="10" class="boden"/>${[2, 4, 6, 8].map(i => `<path class="raster" d="M${i * 50} 0V500M0 ${i * 50}H500"/><text x="${i * 50}" y="517">${KI.zahl(fx(i))}</text><text x="-14" y="${504 - i * 50}">${KI.zahl(fy(i))}</text>`).join("")}<text x="250" y="539" class="achse">${S.x} →</text><text transform="translate(-34 250) rotate(-90)" class="achse">${S.y} →</text>${S.P.map(
          (p, i) => {
            const k = w.zu[i];
            if (k == null) return "";
            const [a, b] = ort(p),
              [c, e] = ort(w.naepfe[k]);
            return `<path class="weg" d="M${a} ${b}L${c} ${e}" style="stroke:${FARBEN[k]}"/>`;
          },
        ).join(
          "",
        )}${S.P.map((p, i) => `<g class="hund" style="transform:translate(${ort(p).join("px,")}px)">${HUND(w.zu[i] == null ? "#8b979e" : FARBEN[w.zu[i]])}</g>`).join("")}${w.naepfe.map((n, k) => `<g class="napf" data-napf="${k}" style="transform:translate(${ort(n).join("px,")}px)"${modus == "hand" ? ` tabindex="0" role="button" aria-label="Napf ${k + 1}, mit den Pfeiltasten verschieben"` : ""}>${NAPF(FARBEN[k])}</g>`).join("")}</svg>`;
    };
    const neben = () => {
      const N = q(".ki-neben");
      const meter = KI.zahl(w.summe, 0);
      if (modus == "hand") {
        N.innerHTML = `<div class="ki-karte"><h3>Alle Hunde laufen zusammen</h3><p class="ki-gross">${meter} Meter</p><p>Dein Rekord: <b>${KI.zahl(w.beste, 0)} Meter</b></p></div>`;
        return;
      }
      const leer = w.zu.length == 0;
      N.innerHTML = `<div class="ki-karte">${
        d.kWahl
          ? `<label class="ki-regler"><span>Zahl der Näpfe <b>k = ${w.k}</b></span><input type="range" min="1" max="6" value="${w.k}" aria-label="Zahl der Näpfe"></label>`
          : ""
      }${
        d.kWahl || d.namen
          ? ""
          : `<button type="button" data-tun="zuordnen"${w.fertig || w.dran != "zuordnen" ? " disabled" : ""}>1. Zum nächsten Napf</button><button type="button" data-tun="schieben"${w.fertig || w.dran != "schieben" ? " disabled" : ""}>2. Näpfe in die Mitte</button>`
      }<button type="button" class="ki-haupt" data-tun="alles"${w.fertig ? " disabled" : ""}>Bis nichts mehr passiert</button><button type="button" data-tun="werfen">Näpfe neu werfen</button><p>${
        w.fertig
          ? `<b>Fertig nach ${w.runden} ${w.runden == 1 ? "Runde" : "Runden"}.</b> Laufweg: ${meter} Meter`
          : leer
            ? "Die Hunde haben noch keine Gruppe."
            : `Runde ${w.runden}, Laufweg: ${meter} Meter`
      }</p></div>${
        d.kWahl && Object.keys(w.probiert).length
          ? `<div class="ki-karte"><h3>Kürzester Laufweg je k</h3><div class="ki-saeulen">${[1, 2, 3, 4, 5, 6].map(k => `<div><i style="height:${w.probiert[k] ? ((w.probiert[k] / grenze()) * 100).toFixed(0) : 0}%"></i><b>${w.probiert[k] ? KI.zahl(w.probiert[k], 0) : "?"}</b><span>${k}</span></div>`).join("")}</div></div>`
          : ""
      }${
        d.namen && w.fertig
          ? `<div class="ki-karte"><h3>Gib den Gruppen Namen</h3>${w.naepfe.map((_, k) => `<label class="ki-gruppe" style="--f:${FARBEN[k]}"><i></i><select data-gruppe="${k}" aria-label="Name der Gruppe ${k + 1}"><option value="">?</option>${d.namen.map(n => `<option${w.namen[k] == n[0] ? " selected" : ""}>${n[0]}</option>`).join("")}</select></label>`).join("")}</div>`
          : ""
      }`;
    };
    const grenze = () =>
      KI.Rudel.summe(
        S.P,
        KI.Rudel.mitten(
          S.P,
          S.P.map(() => 0),
          [[5, 5]],
        ),
      );
    const baue = () => {
      if (modus == "farben") return farben();
      raum.innerHTML = `${W.kopf(`<img src="${KISTAND.bild("kopf-klaus")}" alt=""><p><b>Klaus Ter:</b> <span class="ki-spruch">${modus == "hand" ? "Zieh die Näpfe so hin, dass alle kurze Wege haben." : "Ich kenne keinen Hund mit Namen. Ich sehe nur, wer nah beieinander steht."}</span></p>`)}<div class="ki-rud"><div class="ki-wiese"></div><aside class="ki-neben"></aside></div>`;
      male();
      neben();
      raum.onclick = e => {
        const k = e.target.closest("[data-tun]");
        if (k && !k.disabled) tue(k.dataset.tun);
      };
      raum.onchange = e => {
        if (e.target.dataset.gruppe) w.nenne(+e.target.dataset.gruppe, e.target.value);
      };
      raum.oninput = e => {
        if (e.target.type == "range") w.stellK(+e.target.value);
      };
      if (modus == "hand") ziehen();
    };

    /* ---------- Schritte ---------- */
    const merke = () => {
      if (w.fertig) w.probiert[w.k] = Math.min(w.probiert[w.k] ?? Infinity, w.summe);
    };
    const schritt = () => {
      if (w.dran == "zuordnen") {
        const neu = KI.Rudel.zuordnen(S.P, w.naepfe);
        if (neu.join() == w.zu.join()) w.fertig = true;
        else {
          w.zu = neu;
          w.dran = "schieben";
          w.runden++;
        }
      } else {
        w.naepfe = KI.Rudel.mitten(S.P, w.zu, w.naepfe);
        w.dran = "zuordnen";
      }
      rechne();
      merke();
    };
    const tue = was => {
      if (was == "werfen") {
        w.geworfen++;
        wirf();
      } else if (was == "alles") {
        if (KI.ruhig()) while (!w.fertig) schritt();
        else {
          const geh = () => {
            if (w.fertig) return;
            schritt();
            bewege();
            W.pruefe();
            W.warte(420, geh);
          };
          return geh();
        }
      } else schritt();
      bewege();
      W.pruefe();
    };
    // Neu zeichnen, die Näpfe gleiten an ihren neuen Platz
    const bewege = () => {
      const alt = [...raum.querySelectorAll(".napf")].map(n => n.style.transform);
      male();
      neben();
      if (!KI.ruhig())
        raum.querySelectorAll(".napf").forEach((n, i) => {
          if (alt[i] && alt[i] != n.style.transform)
            n.animate([{ transform: alt[i] }, { transform: n.style.transform }], {
              duration: 380,
              easing: "ease-in-out",
            });
        });
    };
    w.alles = () => {
      while (!w.fertig) schritt();
      male();
      neben();
      W.pruefe();
    };
    w.tue = tue;
    w.stellK = k => {
      w.k = k;
      wirf();
      male();
      neben();
      q('input[type="range"]')?.focus();
      W.pruefe();
    };
    w.nenne = (k, name) => {
      w.namen[k] = name;
      const wahl = q(`[data-gruppe="${k}"]`);
      if (wahl) wahl.value = name;
      // d.namen: [Name, x, y]: So liegt die Mitte dieser Gruppe ungefähr
      w.passend = w.naepfe.filter((n, i) => {
        const soll = d.namen.reduce((a, b) =>
          KI.Rudel.abstand(n, a.slice(1)) < KI.Rudel.abstand(n, b.slice(1)) ? a : b,
        );
        return w.namen[i] == soll[0];
      }).length;
      W.pruefe();
    };
    w.setzeNapf = (k, x, y) => {
      w.naepfe[k] = [x, y];
      rechne();
      male();
      neben();
      W.pruefe();
    };
    const ziehen = () => {
      const F = q(".ki-wiese");
      let k = null;
      const wo = e => {
        const r = F.querySelector("svg").getBoundingClientRect();
        const m = r.width / 562;
        return [(e.clientX - r.left) / m - 46, (e.clientY - r.top) / m - 12].map(
          (v, i) => Math.round(KI.klemme(i ? 10 - v / 50 : v / 50, 0, 10) * 10) / 10,
        );
      };
      F.onpointerdown = e => {
        const n = e.target.closest("[data-napf]");
        if (!n) return;
        e.preventDefault();
        k = +n.dataset.napf;
        F.setPointerCapture(e.pointerId);
      };
      F.onpointermove = e => k != null && w.setzeNapf(k, ...wo(e));
      F.onpointerup = F.onpointercancel = () => (k = null);
      F.onkeydown = e => {
        const n = e.target.closest("[data-napf]");
        const um = { ArrowLeft: [-0.3, 0], ArrowRight: [0.3, 0], ArrowUp: [0, 0.3], ArrowDown: [0, -0.3] }[
          e.key
        ];
        if (!n || !um) return;
        e.preventDefault();
        e.stopPropagation(); // sonst blättert die Seite um
        const i = +n.dataset.napf;
        w.setzeNapf(i, ...w.naepfe[i].map((v, j) => KI.klemme(v + um[j], 0, 10)));
        q(`[data-napf="${i}"]`).focus();
      };
    };

    /* ---------- Farben eines Bildes ---------- */
    const farben = () => {
      raum.innerHTML = `${W.kopf(`<img src="${KISTAND.bild("kopf-klaus")}" alt=""><label class="ki-regler ki-breit"><span>Zahl der Farben <b>k = ${w.k}</b></span><input type="range" min="2" max="12" value="${w.k}" aria-label="Zahl der Farben"></label>`)}<div class="ki-farben"><figure><canvas width="312" height="200"></canvas><figcaption>Original</figcaption></figure><figure><canvas width="312" height="200"></canvas><figcaption></figcaption></figure><div class="ki-palette2"></div></div>`;
      const [A, B] = raum.querySelectorAll("canvas");
      const a = A.getContext("2d", { willReadFrequently: true });
      const bild = new Image();
      const male = () => {
        const D = a.getImageData(0, 0, 312, 200);
        const P = [];
        for (let i = 0; i < D.data.length; i += 4 * 37) P.push([D.data[i], D.data[i + 1], D.data[i + 2]]);
        // Startfarben: weit auseinander
        const N = [P[0]];
        while (N.length < w.k) {
          const e = P.map(p => Math.min(...N.map(n => KI.Rudel.abstand(p, n))));
          N.push(P[e.indexOf(Math.max(...e))]);
        }
        const R = KI.Rudel.finde(P, N, 20);
        const neu = new ImageData(312, 200);
        for (let i = 0; i < D.data.length; i += 4) {
          const [n] = KI.Rudel.zuordnen([[D.data[i], D.data[i + 1], D.data[i + 2]]], R.N);
          R.N[n].forEach((f, c) => (neu.data[i + c] = f));
          neu.data[i + 3] = 255;
        }
        B.getContext("2d").putImageData(neu, 0, 0);
        raum.querySelectorAll("figcaption")[1].textContent = `mit ${w.k} Farben`;
        q(".ki-regler b").textContent = `k = ${w.k}`;
        const zahl = R.N.map((_, k) => R.zu.filter(z => z == k).length);
        q(".ki-palette2").innerHTML = R.N.map((n, k) => [n, zahl[k]])
          .sort((x, y) => y[1] - x[1])
          .map(
            ([n, z]) =>
              `<i style="background:rgb(${n.map(Math.round).join(" ")});flex:${z}" title="${KI.prozent(z / P.length)}"></i>`,
          )
          .join("");
        w.probiert[w.k] = 1;
        w.fertig = true;
        W.pruefe();
      };
      bild.onload = () => {
        a.fillStyle = "#fff";
        a.fillRect(0, 0, 312, 200);
        a.drawImage(bild, 0, 0, 312, 200);
        male();
      };
      bild.src = d.bild || "bilder/informatik/i273.svg";
      raum.oninput = e => {
        w.k = +e.target.value;
        male();
      };
      w.stellK = k => {
        w.k = k;
        q("input").value = k;
        male();
      };
    };

    if (modus != "farben") wirf();
    baue();
    return w;
  },
};

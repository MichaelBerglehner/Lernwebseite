/* KI-Labor: Bilderkenner. Lernt aus Beispielbildern mit Etikett, gemalt, aus dem Album oder mit der Kamera.
   Alles läuft auf dem Gerät, kein Bild wird irgendwohin geschickt.

   So geht es: Jedes Bild wird auf 64 mal 64 Punkte verkleinert und in Zahlen verwandelt: In 64 Kästchen zählt KI.Auge.merkmale, in welche
   Richtung die Kanten laufen, in 16 Kästchen misst es die mittlere Farbe. Dann sucht KI.Auge.lehrgang für jede Klasse Gewichte, mit
   denen die richtige Klasse die meisten Punkte bekommt. Das ist ein neuronales Netz ohne Zwischenschicht. */
KI.Auge = {
  N: 64,
  // px: Farben von 64 mal 64 Punkten, je 4 Zahlen (RGBA). farbe: so viel zählen die Farben gegenüber den Kanten
  merkmale(px, farbe = 1) {
    const N = 64;
    const grau = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++)
      grau[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
    const Z = 8, // Kästchen je Seite
      R = 8; // Richtungen
    const H = new Float32Array(Z * Z * R);
    for (let y = 1; y < N - 1; y++)
      for (let x = 1; x < N - 1; x++) {
        const i = y * N + x;
        const gx = grau[i + 1] - grau[i - 1],
          gy = grau[i + N] - grau[i - N];
        const m = Math.hypot(gx, gy);
        if (m < 0.04) continue;
        const w = ((Math.atan2(gy, gx) + Math.PI) / Math.PI) * R; // Gegenrichtungen zählen gleich
        const a = Math.floor(w),
          t = w - a;
        const k = (Math.floor(y / 8) * Z + Math.floor(x / 8)) * R;
        H[k + (a % R)] += m * (1 - t);
        H[k + ((a + 1) % R)] += m * t;
      }
    // Jedes Kästchen mit seinen Nachbarn vergleichen, damit Helligkeit keine Rolle spielt
    const E = new Float32Array(Z * Z);
    for (let k = 0; k < Z * Z; k++) for (let r = 0; r < R; r++) E[k] += H[k * R + r] ** 2;
    const v = new Float32Array(Z * Z * R + 48);
    let n = 0;
    for (let y = 0; y < Z; y++)
      for (let x = 0; x < Z; x++) {
        let e = 0;
        for (let b = -1; b <= 1; b++)
          for (let a = -1; a <= 1; a++)
            if (x + a >= 0 && x + a < Z && y + b >= 0 && y + b < Z) e += E[(y + b) * Z + x + a];
        const q = Math.sqrt(e) + 0.6;
        for (let r = 0; r < R; r++) {
          const i = (y * Z + x) * R + r;
          v[i] = Math.min(0.5, H[i] / q);
          n += v[i] ** 2;
        }
      }
    n = Math.sqrt(n) || 1;
    for (let i = 0; i < Z * Z * R; i++) v[i] /= n;
    const o = Z * Z * R;
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const k = o + (Math.floor(y / 16) * 4 + Math.floor(x / 16)) * 3;
        for (let c = 0; c < 3; c++) v[k + c] += px[(y * N + x) * 4 + c];
      }
    for (let i = 0; i < 48; i++) v[o + i] = ((v[o + i] / 256 / 255 - 0.5) / 2.5) * farbe;
    return v;
  },

  // Liefert { runde(), gewichte, guete }: jede Runde verbessert die Gewichte ein Stück
  lehrgang(beispiele, k) {
    const n = beispiele[0].v.length;
    const W = Array.from({ length: k }, () => new Float32Array(n + 1));
    const M = Array.from({ length: k }, () => new Float32Array(n + 1)); // Schwung
    const anteil = Array(k).fill(0);
    beispiele.forEach(b => anteil[b.k]++);
    const L = { W, runden: 0, guete: 0, fehler: 1 };
    L.runde = () => {
      const G = Array.from({ length: k }, () => new Float32Array(n + 1));
      let gut = 0,
        fehler = 0;
      for (const { v, k: soll } of beispiele) {
        const p = KI.Auge.sag(L, v);
        if (p.indexOf(Math.max(...p)) == soll) gut++;
        fehler -= Math.log(p[soll] + 1e-9);
        // Kleine Klassen zählen je Bild mehr
        const g = beispiele.length / (k * anteil[soll]);
        for (let c = 0; c < k; c++) {
          const d = (p[c] - (c == soll)) * g;
          const Gc = G[c];
          for (let i = 0; i < n; i++) Gc[i] += d * v[i];
          Gc[n] += d;
        }
      }
      for (let c = 0; c < k; c++)
        for (let i = 0; i <= n; i++) {
          M[c][i] = 0.9 * M[c][i] - 1.2 * (G[c][i] / beispiele.length + (i < n ? 0.0006 * W[c][i] : 0));
          W[c][i] += M[c][i];
        }
      L.runden++;
      L.guete = gut / beispiele.length;
      L.fehler = fehler / beispiele.length;
      return L;
    };
    return L;
  },
  // Wahrscheinlichkeit je Klasse
  sag({ W }, v) {
    const n = v.length;
    const s = W.map(w => {
      let x = w[n];
      for (let i = 0; i < n; i++) x += w[i] * v[i];
      return x;
    });
    const m = Math.max(...s);
    const e = s.map(x => Math.exp(x - m));
    const z = KI.summe(e);
    return e.map(x => x / z);
  },
  // Gespiegelt und leicht verschoben: aus einem Bild werden mehrere
  varianten(px, spiegeln = true) {
    const N = 64;
    const dreh = (dx, dy, s) => {
      const o = new Uint8ClampedArray(px.length);
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const a = KI.klemme((s ? N - 1 - x : x) + dx, 0, N - 1),
            b = KI.klemme(y + dy, 0, N - 1);
          const i = (y * N + x) * 4,
            j = (b * N + a) * 4;
          for (let c = 0; c < 4; c++) o[i + c] = px[j + c];
        }
      return o;
    };
    return [
      px,
      dreh(3, 2, false),
      dreh(-3, -2, false),
      ...(spiegeln ? [dreh(0, 0, true), dreh(3, -2, true), dreh(-3, 2, true)] : []),
    ];
  },
  /* Wärmebild: ein Kästchen nach dem anderen grau abdecken. Wird die KI dadurch unsicher, war die Stelle wichtig.
     Ergebnis: 8 mal 8 Zahlen von -1 bis 1 */
  waerme(L, px, farbe, klasse) {
    const N = 64;
    const voll = KI.Auge.sag(L, KI.Auge.merkmale(px, farbe))[klasse];
    const punkte = p => Math.log((p + 1e-4) / (1 - p + 1e-4));
    const mittel = [0, 1, 2].map(c => {
      let s = 0;
      for (let i = 0; i < N * N; i++) s += px[i * 4 + c];
      return s / N / N;
    });
    const F = Array.from({ length: 64 }, () => 0),
      Z = Array(64).fill(0);
    for (let y = -1; y < 8; y++)
      for (let x = -1; x < 8; x++) {
        const o = new Uint8ClampedArray(px);
        for (let b = Math.max(0, y * 8); b < Math.min(N, y * 8 + 16); b++)
          for (let a = Math.max(0, x * 8); a < Math.min(N, x * 8 + 16); a++)
            for (let c = 0; c < 3; c++) o[(b * N + a) * 4 + c] = mittel[c];
        const d = punkte(voll) - punkte(KI.Auge.sag(L, KI.Auge.merkmale(o, farbe))[klasse]);
        for (const [a, b] of [
          [x, y],
          [x + 1, y],
          [x, y + 1],
          [x + 1, y + 1],
        ])
          if (a >= 0 && b >= 0 && a < 8 && b < 8) {
            F[b * 8 + a] += d;
            Z[b * 8 + a]++;
          }
      }
    const m = F.map((f, i) => f / Z[i]);
    const max = Math.max(...m.map(Math.abs), 1e-6);
    return m.map(x => x / max);
  },
};

/* Gekritzel zum Zeigen und Testen: KI.Auge.kritzel("knochen", zufall) ist jedes Mal ein wenig anders gemalt */
KI.Auge.FORMEN = {
  knochen: "M34 54C22 40 8 52 18 62C6 70 18 86 32 74L68 74C82 86 94 70 82 62C92 52 78 40 66 54Z",
  ball: "M50 18A32 32 0 1 0 50 82A32 32 0 1 0 50 18M22 36C40 46 60 46 78 36M22 64C40 54 60 54 78 64",
  wurst: "M16 40C22 74 70 82 86 50C92 36 76 30 72 42C64 62 40 58 32 36C26 24 12 28 16 40Z",
  stern: "M50 12L60 40L90 40L66 58L76 88L50 69L24 88L34 58L10 40L40 40Z",
  herz: "M50 84C14 56 12 30 30 22C42 18 50 28 50 36C50 28 58 18 70 22C88 30 86 56 50 84Z",
  haus: "M20 46V86H80V46M10 50L50 14L90 50M42 86V62H58V86",
};
KI.Auge.kritzel = (form, z = Math.random) => {
  const d = KI.Auge.FORMEN[form].replace(/-?\d+(\.\d+)?/g, (x, _, i, t) =>
    /[A]\d*$/.test(t.slice(0, i).match(/[A-Z][^A-Z]*$/)?.[0]?.[0] || "")
      ? x
      : (+x + (z() - 0.5) * 7).toFixed(1),
  );
  const dreh = (z() - 0.5) * 36,
    k = 0.72 + z() * 0.24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><path transform="translate(50 50) rotate(${dreh.toFixed(0)}) scale(${(k * (0.85 + z() * 0.3)).toFixed(2)} ${k.toFixed(2)}) translate(-50 -50)" d="${d}" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};

/* Die Oberfläche. daten:
     klassen: ["Knochen", "Ball"]           Namen der Klassen, namen: true macht sie änderbar, mehr: true erlaubt bis zu vier
     quellen: ["malen", "album", "kamera", "datei"]
     alben: { "Lea Bels Album": [["dackel", "wiese", 3], …] }    Rasse, Hintergrund, Anzahl. Die Klasse heißt wie die Rasse
     tests: { "Winterbilder": [["husky", "schnee", 6]] }         Bilder zum Testen auf einmal
     alle: true                             Knopf „Lea beschriftet alle“
     mindestens: 3                          so viele Bilder braucht jede Klasse
     farbe: 1                               so viel zählen Farben gegenüber Kanten
     waerme: true                           Knopf „Worauf achtest du?“
     saat: 4                                Startzahl für die Albumbilder
   Zustand: klassen [{ name, bilder }], ansicht ("sammeln", "testen"), trainiert (so oft), guete, gesehen { name, sicher }, erkannt (Namen, die
   beim Testen von Hand herauskamen), unsicher (so oft war er sich nicht sicher), waerme (so oft das Wärmebild), laeufe [{ test, richtig, n,
   training }], verwechselt (falsch beschriftete Albumbilder), zahl(name) */
KI.PROGRAMME.auge = {
  name: "Bilderkenner",
  bau(raum, d, W) {
    const FARBEN = ["#e8590c", "#1971c2", "#2f9e44", "#9c36b5"];
    const QUELLEN = { malen: "Malen", album: "Album", kamera: "Kamera", datei: "Datei" };
    const quellen = d.quellen || ["malen"];
    const farbe = d.farbe ?? 1;
    const min = d.mindestens || 3;
    const w = {
      klassen: (d.klassen || ["Knochen", "Ball"]).map(name => ({ name, bilder: [] })),
      ansicht: "sammeln",
      quelle: quellen[0],
      trainiert: 0,
      guete: 0,
      gesehen: null,
      erkannt: [],
      unsicher: 0,
      waerme: 0,
      laeufe: [],
      verwechselt: 0,
      album: Object.keys(d.alben || {})[0] || "",
      test: Object.keys(d.tests || {})[0] || "",
      weg: [], // Albumbilder, die schon ein Etikett haben
      zahl: name => w.klassen.find(k => k.name == name)?.bilder.length || 0,
      stand: () => ({
        ...KI.kopie({ ...w, klassen: [] }),
        klassen: w.klassen.map(k => ({
          name: k.name,
          bilder: k.bilder.map(b => ({ url: b.url, id: b.id })),
        })),
      }),
      async setze({ klassen, ...rest }) {
        Object.assign(w, rest);
        w.klassen = klassen.map(k => ({ name: k.name, bilder: [] }));
        for (const [i, k] of klassen.entries())
          for (const b of k.bilder) w.klassen[i].bilder.push({ ...(await lies(b.url)), id: b.id });
        if (w.trainiert) rechne(80);
        if (!modell) w.ansicht = "sammeln";
        zeige();
      },
    };
    let modell = null; // gelernt
    let alt = true; // Seit dem letzten Training kamen Bilder dazu
    let jetzt = null; // Bild, das gerade getestet wird: { px, url }
    let nr = 0; // Nummer im Test
    let gruppe = null; // Ergebnis eines ganzen Tests
    const q = x => raum.querySelector(x);

    /* ---------- Bilder ---------- */
    const C = document.createElement("canvas");
    C.width = C.height = 64;
    const X = C.getContext("2d", { willReadFrequently: true });
    const nimm = (bild, sx, sy, s) => {
      X.fillStyle = "#fff";
      X.fillRect(0, 0, 64, 64);
      X.imageSmoothingQuality = "high";
      X.drawImage(bild, sx, sy, s, s, 0, 0, 64, 64);
      return { px: X.getImageData(0, 0, 64, 64).data, url: C.toDataURL("image/png") };
    };
    const lies = quelle =>
      new Promise((ja, nein) => {
        const b = new Image();
        b.onload = () => {
          const s = Math.min(b.width, b.height);
          ja(nimm(b, (b.width - s) / 2, (b.height - s) / 2, s));
        };
        b.onerror = () => nein(new Error("Bild"));
        b.src = quelle.startsWith("<svg")
          ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(quelle)
          : quelle;
      });
    const gross = t => t[0].toUpperCase() + t.slice(1);
    // Alle Bilder eines Albums, gemischt, aber immer gleich
    const packe = (liste, saat) => {
      const z = KI.wuerfel((d.saat || 4) * 97 + saat);
      return KI.misch(
        liste.flatMap(([rasse, grund, n]) =>
          Array.from({ length: n }, () => ({ svg: KI.hundefoto(rasse, grund, z), name: gross(rasse) })),
        ),
        z,
      ).map((b, i) => ({ ...b, id: saat + "." + i }));
    };
    const ALBEN = Object.fromEntries(Object.entries(d.alben || {}).map(([k, l], i) => [k, packe(l, i + 1)]));
    const TESTS = Object.fromEntries(Object.entries(d.tests || {}).map(([k, l], i) => [k, packe(l, i + 50)]));
    const offen = () => (ALBEN[w.album] || []).filter(b => !w.weg.includes(b.id));

    const dazu = (i, bild) => {
      if (w.klassen[i].bilder.length >= 40)
        return W.melde(`Mehr als 40 Bilder braucht „${KI.esc(w.klassen[i].name)}“ nicht.`);
      w.klassen[i].bilder.push(bild);
      alt = true;
    };
    w.sammle = async (name, svg, id) => {
      dazu(
        w.klassen.findIndex(k => k.name == name),
        { ...(await lies(svg)), id },
      );
    };
    // Lea beschriftet alle übrigen Bilder des Albums
    w.alle = async () => {
      for (const b of offen()) {
        if (!w.klassen.some(k => k.name == b.name)) continue;
        w.weg.push(b.id);
        await w.sammle(b.name, b.svg, b.id);
      }
      zeige();
      W.pruefe();
    };
    // Gekritzelte Beispiele, wenn es die Form gibt
    const form = name => Object.keys(KI.Auge.FORMEN).find(f => f == name.toLowerCase());
    w.beispiele = async (n = 5) => {
      for (const k of w.klassen)
        if (form(k.name)) for (let i = 0; i < n; i++) await w.sammle(k.name, KI.Auge.kritzel(form(k.name)));
      zeige();
      W.pruefe();
    };

    /* ---------- Lernen und Erkennen ---------- */
    const beispiele = () =>
      w.klassen.flatMap((k, i) =>
        k.bilder.flatMap(b => KI.Auge.varianten(b.px).map(p => ({ v: KI.Auge.merkmale(p, farbe), k: i }))),
      );
    const rechne = n => {
      if (w.klassen.some(k => !k.bilder.length)) return;
      modell = KI.Auge.lehrgang(beispiele(), w.klassen.length);
      for (let i = 0; i < n; i++) modell.runde();
      w.guete = modell.guete;
      alt = false;
    };
    const genug = () => w.klassen.every(k => k.bilder.length >= min);
    const fertigGelernt = () => {
      w.trainiert++;
      w.guete = modell.guete;
      alt = false;
      w.ansicht = "testen";
      gruppe = null;
      nr = 0;
      jetzt = null;
      zeige();
      W.melde(
        `Gelernt! Von den Trainingsbildern erkennt Kilian <b>${KI.prozent(w.guete)}</b>. Jetzt kommt es auf neue Bilder an.`,
        "ja",
      );
      W.pruefe();
    };
    w.trainiere = () => {
      rechne(80);
      fertigGelernt();
    };
    const lerne = () => {
      if (!genug()) {
        const k = w.klassen.find(k => k.bilder.length < min);
        return W.melde(
          `Zu wenig Bilder: „${KI.esc(k.name)}“ hat ${k.bilder.length}. Jede Klasse braucht mindestens ${min}.`,
          "nein",
        );
      }
      if (KI.ruhig()) return w.trainiere();
      modell = KI.Auge.lehrgang(beispiele(), w.klassen.length);
      raum.querySelectorAll("button").forEach(k => (k.disabled = true));
      q(".ki-rechts").innerHTML =
        `<div class="ki-karte ki-lernt"><img src="${KISTAND.bild("kopf-kilian-frage")}" alt=""><h3>Kilian lernt …</h3><div class="ki-balken"><span>richtig</span><i><b></b></i><em></em></div><p></p></div>`;
      W.takt(t => {
        const soll = Math.min(80, Math.ceil(t / 18));
        while (modell.runden < soll) modell.runde();
        q(".ki-lernt b").style.cssText = `width:${modell.guete * 100}%;background:#2f9e44`;
        q(".ki-lernt em").textContent = KI.prozent(modell.guete);
        q(".ki-lernt p").textContent = `Runde ${modell.runden} von 80`;
        if (modell.runden < 80) return true;
        fertigGelernt();
        return false;
      });
    };
    const erkenne = bild => {
      const p = KI.Auge.sag(modell, KI.Auge.merkmale(bild.px, farbe));
      const i = p.indexOf(Math.max(...p));
      return { p, i, name: w.klassen[i].name, sicher: p[i] };
    };
    const schau = (bild, zaehlt) => {
      jetzt = bild;
      const e = erkenne(bild);
      w.gesehen = { name: e.name, sicher: e.sicher };
      if (zaehlt) {
        if (e.sicher < 0.6) w.unsicher++;
        else if (!w.erkannt.includes(e.name)) w.erkannt.push(e.name);
      }
      ergebnis(e);
      if (zaehlt) W.pruefe();
    };
    w.schau = async svg => schau(await lies(svg), true);
    w.pruefeAlle = async name => {
      w.test = name || w.test;
      const B = [];
      for (const b of TESTS[w.test]) {
        const bild = await lies(b.svg);
        const e = erkenne(bild);
        B.push({ ...bild, soll: b.name, ist: e.name, sicher: e.sicher });
      }
      const richtig = B.filter(b => b.soll == b.ist).length;
      w.laeufe.push({ test: w.test, richtig, n: B.length, training: w.trainiert });
      gruppe = B;
      W.melde("");
      zeige();
      W.pruefe();
    };

    /* ---------- Aufbau ---------- */
    const zeige = () => {
      ausschalten();
      const testen = w.ansicht == "testen";
      raum.innerHTML = `${W.kopf(
        `<span class="ki-reiter"><button type="button" data-ansicht="sammeln" aria-pressed="${!testen}">1 Sammeln</button><button type="button" data-tun="lerne">2 Trainieren</button><button type="button" data-ansicht="testen" aria-pressed="${testen}"${modell ? "" : " disabled"}>3 Testen</button></span>`,
      )}<div class="ki-auge"><section class="ki-links"></section><section class="ki-rechts"></section></div>`;
      links();
      if (testen) ergebnis(jetzt && erkenne(jetzt));
      else klassen();
    };
    // Das Bild füllt den Platz, den die Knöpfe übrig lassen
    const sicht = x => `<div class="ki-blick"><div class="ki-sicht">${x}</div></div>`;
    const etiketten = () =>
      `<div class="ki-etiketten">${w.quelle == "album" ? "" : "<p>Speichern als</p>"}${w.klassen.map((k, i) => `<button type="button" data-klasse="${i}" style="--f:${FARBEN[i]}">${KI.esc(k.name)}</button>`).join("")}</div>`;
    const links = () => {
      const testen = w.ansicht == "testen";
      const L = q(".ki-links");
      const wahl =
        quellen.length > 1
          ? `<div class="ki-reiter">${quellen.map(x => `<button type="button" data-quelle="${x}" aria-pressed="${x == w.quelle}">${QUELLEN[x]}</button>`).join("")}</div>`
          : "";
      if (w.quelle == "malen") {
        L.innerHTML = `${wahl}${sicht('<canvas class="ki-leinwand" width="300" height="300" role="img" aria-label="Zeichenfläche"></canvas>')}<div class="ki-knoepfe"><button type="button" data-tun="leeren">Leeren</button>${!testen && w.klassen.every(k => form(k.name)) ? '<button type="button" data-tun="beispiele">Fünf Beispiele von Lea</button>' : ""}</div>${testen ? "" : etiketten()}`;
        leinwand();
      } else if (w.quelle == "album") {
        const NAMEN = Object.keys(testen ? TESTS : ALBEN);
        const an = testen ? w.test : w.album;
        const pakete =
          NAMEN.length > 1
            ? `<div class="ki-reiter">${NAMEN.map(n => `<button type="button" data-${testen ? "test" : "album"}="${KI.esc(n)}" aria-pressed="${n == an}">${KI.esc(n)}</button>`).join("")}</div>`
            : "";
        if (testen) {
          const B = TESTS[an];
          const b = B[nr % B.length];
          L.innerHTML = `${wahl}${pakete}${sicht(b.svg)}<div class="ki-knoepfe"><button type="button" data-tun="naechstes">Nächstes Bild</button><button type="button" data-tun="alletesten">Alle ${B.length} testen</button></div>`;
          if (!gruppe) lies(b.svg).then(x => raum.isConnected && w.ansicht == "testen" && schau(x, false));
        } else {
          const B = offen();
          L.innerHTML = `${wahl}${pakete}${sicht(B[0] ? B[0].svg : "<p>Alle Bilder haben ein Etikett.</p>")}${B[0] ? `<p class="ki-zeile"><b>Was ist das?</b> Noch ${B.length} ${B.length == 1 ? "Bild" : "Bilder"}. ${d.alle ? '<button type="button" data-tun="alle">Lea beschriftet alle</button>' : ""}</p>${etiketten()}` : ""}`;
        }
      } else if (w.quelle == "kamera") {
        L.innerHTML = `${wahl}${sicht('<video playsinline muted autoplay></video><p class="ki-aus"><b>Nur Dinge, keine Gesichter!</b><span>Die Bilder bleiben auf deinem Gerät.</span><button type="button" class="ki-haupt" data-tun="kamera">Kamera einschalten</button></p>')}${testen ? "" : etiketten()}`;
      } else {
        L.innerHTML = `${wahl}${sicht(jetzt && testen ? `<img src="${jetzt.url}" alt="">` : "<p>Nur Dinge, keine Gesichter! Die Bilder bleiben auf deinem Gerät.</p>")}${
          testen
            ? '<label class="ki-datei">Bild wählen <input type="file" accept="image/*"></label>'
            : w.klassen
                .map(
                  (k, i) =>
                    `<label class="ki-datei" style="--f:${FARBEN[i]}">Bilder für ${KI.esc(k.name)} <input type="file" accept="image/*" multiple data-fuer="${i}"></label>`,
                )
                .join("")
        }`;
      }
    };
    const klassen = () => {
      q(".ki-rechts").innerHTML = `${w.klassen
        .map(
          (k, i) =>
            `<div class="ki-klasse" style="--f:${FARBEN[i]}">${d.namen ? `<input type="text" value="${KI.esc(k.name)}" data-name="${i}" maxlength="18" aria-label="Name der Klasse ${i + 1}">` : `<h3>${KI.esc(k.name)}</h3>`}<em>${k.bilder.length} ${k.bilder.length == 1 ? "Bild" : "Bilder"}</em>${d.mehr && w.klassen.length > 2 ? `<button type="button" data-klasseweg="${i}" aria-label="Klasse löschen">×</button>` : ""}<div>${k.bilder.map((b, j) => `<button type="button" data-loesch="${i}.${j}" title="Bild löschen" aria-label="Bild löschen"><img src="${b.url}" alt=""></button>`).join("") || "<p>Noch keine Bilder</p>"}</div></div>`,
        )
        .join(
          "",
        )}${d.mehr && w.klassen.length < 4 ? '<button type="button" data-tun="klassedazu">+ Klasse</button>' : ""}`;
    };
    const ergebnis = e => {
      const R = q(".ki-rechts");
      if (!R || w.ansicht != "testen") return;
      if (gruppe) {
        const richtig = gruppe.filter(b => b.soll == b.ist).length;
        R.innerHTML = `<div class="ki-karte"><h3>${KI.esc(w.test)}: ${richtig} von ${gruppe.length} richtig</h3><div class="ki-proben">${gruppe.map(b => `<figure class="${b.soll == b.ist ? "k-ja" : "k-nein"}"><img src="${b.url}" alt=""><figcaption>${KI.esc(b.ist)}</figcaption></figure>`).join("")}</div><button type="button" data-tun="einzeln">Einzeln ansehen</button></div>`;
        return;
      }
      const sicher = e && e.sicher >= 0.6;
      R.innerHTML = `<div class="ki-karte ki-urteil"><div><img src="${KISTAND.bild(!e ? "kopf-kilian" : sicher ? "kopf-kilian-froh" : "kopf-kilian-frage")}" alt=""><p>${!e ? (w.quelle == "malen" ? "Mal etwas. Ich sage dir, was ich sehe." : "Zeig mir ein Bild.") : sicher ? `Ich sehe: <b>${KI.esc(e.name)}</b>` : `Vielleicht <b>${KI.esc(e.name)}</b>? Ich bin mir nicht sicher.`}</p></div>${w.klassen
        .map(
          (k, i) =>
            `<div class="ki-balken"><span>${KI.esc(k.name)}</span><i><b style="width:${e ? (e.p[i] * 100).toFixed(1) : 0}%;background:${FARBEN[i]}"></b></i><em>${e ? KI.prozent(e.p[i]) : ""}</em></div>`,
        )
        .join(
          "",
        )}${d.waerme && e && w.quelle != "kamera" ? '<button type="button" data-tun="waerme">Worauf achtest du?</button>' : ""}${alt ? `<p class="ki-alt">Es gibt neue Trainingsbilder. Trainiere noch einmal.</p>` : ""}</div>`;
    };
    w.zeigeWaerme = () => {
      if (!jetzt) return;
      const e = erkenne(jetzt);
      const F = KI.Auge.waerme(modell, jetzt.px, farbe, e.i);
      const k = document.createElement("canvas");
      k.width = k.height = 8;
      k.className = "ki-waerme";
      const x = k.getContext("2d");
      F.forEach((f, i) => {
        x.fillStyle =
          f > 0 ? `rgba(255,${Math.round(190 - 190 * f)},0,${(f * 0.85).toFixed(2)})` : "rgba(0,0,0,0)";
        x.fillRect(i % 8, Math.floor(i / 8), 1, 1);
      });
      q(".ki-waerme")?.remove();
      q(".ki-sicht").append(k);
      w.waerme++;
      W.melde("Je röter die Stelle, desto wichtiger war sie für Kilians Antwort.");
      W.pruefe();
    };

    /* ---------- Malen ---------- */
    const leinwand = () => {
      const c = q(".ki-leinwand");
      const x = c.getContext("2d", { willReadFrequently: true });
      x.fillStyle = "#fff";
      x.fillRect(0, 0, 300, 300);
      Object.assign(x, { lineWidth: 11, lineCap: "round", lineJoin: "round", strokeStyle: "#111" });
      c.leer = true;
      const ort = e => {
        const r = c.getBoundingClientRect();
        return [((e.clientX - r.left) / r.width) * 300, ((e.clientY - r.top) / r.height) * 300];
      };
      let an = false;
      c.onpointerdown = e => {
        e.preventDefault();
        c.setPointerCapture(e.pointerId);
        an = true;
        c.leer = false;
        q(".ki-waerme")?.remove();
        x.beginPath();
        x.moveTo(...ort(e));
        x.lineTo(...ort(e));
        x.stroke();
      };
      c.onpointermove = e => {
        if (!an) return;
        for (const p of e.getCoalescedEvents?.() || [e]) x.lineTo(...ort(p));
        x.stroke();
      };
      c.onpointerup = c.onpointercancel = () => {
        if (!an) return;
        an = false;
        if (w.ansicht == "testen") schau(ausschnitt(c), true);
      };
    };
    // Nur das Gemalte, mit etwas Rand: Egal, wo und wie groß man malt
    const ausschnitt = c => {
      const P = c.getContext("2d").getImageData(0, 0, 300, 300).data;
      let [a, b, e, f] = [300, 300, 0, 0];
      for (let y = 0; y < 300; y += 2)
        for (let x = 0; x < 300; x += 2)
          if (P[(y * 300 + x) * 4] < 160) {
            a = Math.min(a, x);
            b = Math.min(b, y);
            e = Math.max(e, x);
            f = Math.max(f, y);
          }
      const s = Math.max(60, e - a, f - b) * 1.25;
      return nimm(c, (a + e - s) / 2, (b + f - s) / 2, s);
    };

    /* ---------- Kamera ---------- */
    let strom = null;
    const ausschalten = () => {
      strom?.getTracks().forEach(t => t.stop());
      strom = null;
    };
    const einschalten = async () => {
      const aus = q(".ki-aus");
      try {
        strom = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 640 } },
          audio: false,
        });
      } catch {
        aus.innerHTML =
          "<b>Die Kamera geht nicht.</b><br>Erlaube sie im Browser oder nimm eine andere Quelle: malen geht immer.";
        return;
      }
      const v = q("video");
      if (!v) return ausschalten();
      v.srcObject = strom;
      aus.hidden = true;
      const uhr = setInterval(() => {
        if (!strom) return clearInterval(uhr);
        // Seite gewechselt oder Fenster im Hintergrund: Kamera aus
        if (!v.isConnected || v.closest("[hidden]") || document.hidden) {
          ausschalten();
          aus.hidden = false;
          return clearInterval(uhr);
        }
        if (w.ansicht == "testen" && v.videoWidth) schau(foto(), true);
      }, 350);
    };
    const foto = () => {
      const v = q("video");
      const s = Math.min(v.videoWidth, v.videoHeight);
      return nimm(v, (v.videoWidth - s) / 2, (v.videoHeight - s) / 2, s);
    };

    /* ---------- Bedienen ---------- */
    raum.addEventListener("click", async e => {
      const k = e.target.closest("button");
      if (!k || k.disabled) return;
      const D = k.dataset;
      if (D.ansicht) {
        w.ansicht = D.ansicht;
        gruppe = null;
        zeige();
      } else if (D.quelle) {
        w.quelle = D.quelle;
        jetzt = gruppe = null;
        zeige();
      } else if (D.album) {
        w.album = D.album;
        zeige();
      } else if (D.test) {
        w.test = D.test;
        gruppe = null;
        nr = 0;
        zeige();
      } else if (D.klasse) {
        const i = +D.klasse;
        if (w.quelle == "malen") {
          const c = q(".ki-leinwand");
          if (c.leer) return W.melde("Mal zuerst etwas.");
          dazu(i, ausschnitt(c));
          leinwand();
        } else if (w.quelle == "album") {
          const b = offen()[0];
          if (!b) return;
          w.weg.push(b.id);
          if (b.name != w.klassen[i].name) {
            w.verwechselt++;
            W.melde(`Das war ein ${b.name}. Falsche Etiketten bringen Kilian durcheinander.`, "nein");
          } else W.melde("");
          dazu(i, { ...(await lies(b.svg)), id: b.id });
          links();
        } else {
          if (!strom || !q("video").videoWidth) return W.melde("Schalte zuerst die Kamera ein.");
          dazu(i, foto());
        }
        klassen();
        W.pruefe();
      } else if (D.loesch) {
        const [i, j] = D.loesch.split(".");
        const [b] = w.klassen[i].bilder.splice(+j, 1);
        if (b.id) w.weg = w.weg.filter(x => x != b.id);
        alt = true;
        links();
        klassen();
        W.pruefe();
      } else if (D.klasseweg) {
        w.klassen.splice(+D.klasseweg, 1);
        modell = null;
        zeige();
      } else if (D.tun == "klassedazu") {
        w.klassen.push({ name: "Klasse " + (w.klassen.length + 1), bilder: [] });
        modell = null;
        zeige();
      } else if (D.tun == "leeren") {
        leinwand();
        q(".ki-waerme")?.remove();
        if (w.ansicht == "testen") {
          jetzt = null;
          ergebnis(null);
        }
      } else if (D.tun == "lerne") lerne();
      else if (D.tun == "alle") w.alle();
      else if (D.tun == "beispiele") w.beispiele();
      else if (D.tun == "naechstes") {
        nr++;
        gruppe = null;
        W.melde("");
        links();
      } else if (D.tun == "alletesten") w.pruefeAlle();
      else if (D.tun == "einzeln") {
        gruppe = null;
        zeige();
      } else if (D.tun == "waerme") w.zeigeWaerme();
      else if (D.tun == "kamera") einschalten();
    });
    raum.addEventListener("change", async e => {
      if (e.target.dataset.name) {
        const name = e.target.value.trim() || "Klasse " + (+e.target.dataset.name + 1);
        w.klassen[+e.target.dataset.name].name = name;
        zeige();
        W.pruefe();
      }
      if (e.target.type != "file") return;
      for (const f of [...e.target.files].slice(0, 20)) {
        const url = URL.createObjectURL(f);
        try {
          const b = await lies(url);
          if (e.target.dataset.fuer) dazu(+e.target.dataset.fuer, b);
          else schau(b, true);
        } catch {
          W.melde("Diese Datei ist kein Bild, das ich lesen kann.", "nein");
        }
        URL.revokeObjectURL(url);
      }
      links();
      if (w.ansicht == "sammeln") klassen();
      W.pruefe();
    });
    zeige();
    return w;
  },
};

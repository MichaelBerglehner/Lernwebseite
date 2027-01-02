/* Filmstudio: der Schneidetisch von Hartmut Schnitt und Blenda Weich. Aufgebaut wie CapCut: oben die Vorschau, unten die Zeitleiste.

   daten: {
     modus: "schnitt"   Klipps ordnen, kürzen, teilen …
            "analyse"   Ein fertiger Film läuft. Man klickt bei jedem Schnitt und füllt ein Filmprotokoll aus
            "kino"      Ein Film läuft, sonst nichts
     material: ["brunnen", …]   Klipps im Regal, siehe klipps.js. Ohne material ist kein Regal zu sehen
     start: [["brunnen", 0, 8], …]   schon auf der Zeitleiste: [Klipp, von, bis, Übergang]
     film: "fertig"     oder ein fertiger Film aus KLIPP.FILME, auch selbst zusammengestellt wie bei start
     karten: { a: { t: "Text", dauer: 1.2, bild: "…svg" } }   Tafeln, die man in start und film wie einen Klipp benutzt.
                                                              leer: true zeichnet einen gestrichelten Rahmen
     text, ueber, musik    was schon über und unter dem Film liegt. musik: "seerose" oder { name: "seerose", db: -20, ducken: true }
     werkzeuge: ["ordnen", "kuerzen", "teilen", "loeschen", "blende", "text", "musik", "ton", "filter", "overlay", "datei", "export", "projekt"]
     protokoll: [["brunnen", "Totale"], …]   nur bei analyse: die Zeilen mit der richtigen Einstellungsgröße
   }
   Zustand: w.film              { bild, text, ueber, musik }, Aufbau siehe unten
            w.reihe()           Kürzel der Klipps, wie sie hintereinander liegen
            w.muell("Klappe")   so viele Sekunden davon sind noch zu sehen, ohne Angabe: von allem
            w.nutz("brunnen")   Anteil vom brauchbaren Teil, der noch da ist
            w.uebergang("flucht", "tuer")   "hart", "weich" oder "schwarz"
            w.gesamt()          Länge in Sekunden
            w.gesehen           der Film lief einmal bis zum Ende
            w.treffer, w.daneben   nur bei analyse: gefundene Schnitte
            w.exportiert        Art und Größe der fertigen Datei */
{
  const WEICH = 0.8; // Sekunden für eine Überblendung
  const SCHWARZ = 0.5;
  const KURZ = 0.4; // kürzer darf kein Klipp werden
  const BLENDEN = {
    "": ["hart", "Harter Schnitt"],
    weich: ["weich", "Überblendung"],
    schwarz: ["schwarz", "Schwarzblende"],
  };
  const FILTER = { "": "ohne Filter", sw: "Schwarz-Weiß", nacht: "Nacht", alt: "Alter Film", warm: "Sommer" };
  const MUSIK = { swing: "Tümpel-Swing (fröhlich)", nebel: "Nebel im Schilf (spannend)", seerose: "Seerose (ruhig)", nachricht: "Tagesquak (Nachrichten)", hopser: "Hopserlauf (Verfolgung)", abspann: "Abspann (feierlich)" }; // prettier-ignore

  /* ---------- Rechnen: Wann ist was zu sehen? ---------- */
  function plan(bild) {
    let t = 0;
    return bild.map((e, i) => {
      if (i && e.blende == "weich")
        t -= Math.min(WEICH, (e.bis - e.von) / 2, (bild[i - 1].bis - bild[i - 1].von) / 2);
      const ab = t;
      t += e.bis - e.von;
      return { ...e, ab, ende: t };
    });
  }
  const gesamt = bild => plan(bild).at(-1)?.ende || 0;
  KI.Schnitt = { plan, gesamt };

  /* ---------- Malen ---------- */
  let hilfs = null;
  function filtere(x, b, h, f) {
    if (!f) return;
    x.save();
    const ton = (art, farbe) => {
      x.globalCompositeOperation = art;
      x.fillStyle = farbe;
      x.fillRect(0, 0, b, h);
    };
    if (f == "sw") ton("saturation", "hsl(0 0% 50%)");
    if (f == "nacht") ton("multiply", "#4a5fa8");
    if (f == "warm") ton("multiply", "#ffe2ac");
    if (f == "alt") {
      ton("saturation", "hsl(0 0% 50%)");
      ton("multiply", "#e9c88d");
      const v = x.createRadialGradient(b / 2, h / 2, h * 0.35, b / 2, h / 2, h * 1.02);
      v.addColorStop(0, "rgba(40,20,0,0)");
      v.addColorStop(1, "rgba(40,20,0,.75)");
      x.globalCompositeOperation = "source-over";
      x.fillStyle = v;
      x.fillRect(0, 0, b, h);
    }
    x.restore();
  }
  function klippbild(x, b, h, K, t) {
    if (!K) return;
    if (K.video || K.img) {
      const q = K.video || K.img;
      const [qb, qh] = [
        q.videoWidth || q.naturalWidth || q.width || 16,
        q.videoHeight || q.naturalHeight || q.height || 9,
      ];
      const [s1, s2] = [b / qb, h / qh];
      // Kleine Unterschiede im Seitenverhältnis abschneiden, große mit schwarzen Balken zeigen
      const s = Math.abs(s1 / s2 - 1) < 0.05 ? Math.max(s1, s2) : Math.min(s1, s2);
      x.fillStyle = "#000";
      x.fillRect(0, 0, b, h);
      try {
        x.drawImage(q, (b - qb * s) / 2, (h - qh * s) / 2, qb * s, qh * s);
      } catch (e) {
        // Das Video ist noch nicht so weit
      }
      return;
    }
    KLIPP.male(x, b, h, K.kuerzel, t);
  }
  function schrift(x, b, h, T, L) {
    for (const z of L) {
      if (T < z.ab || T >= z.bis) continue;
      const a = Math.min(1, (T - z.ab) / 0.3, (z.bis - T) / 0.3);
      x.save();
      x.globalAlpha = Math.max(0, a);
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.lineJoin = "round";
      const gross = { titel: 0.13, unten: 0.066, abspann: 0.07 }[z.art];
      if (z.art == "abspann") {
        x.fillStyle = "rgba(0,0,0,.72)";
        x.fillRect(0, 0, b, h);
      }
      const zeilen = z.t.split("\n");
      x.font = `${z.art == "titel" ? 800 : 600} ${h * gross}px Poppins, sans-serif`;
      const breit = Math.max(...zeilen.map(t => x.measureText(t).width));
      const k = Math.min(1, (b * 0.92) / Math.max(1, breit));
      x.font = `${z.art == "titel" ? 800 : 600} ${h * gross * k}px Poppins, sans-serif`;
      const Z = h * gross * k * 1.3;
      const y0 = { titel: h * 0.45, unten: h * 0.9 - (zeilen.length - 1) * Z * 0.5, abspann: h * 0.5 }[z.art];
      zeilen.forEach((t, i) => {
        const y = y0 + (i - (zeilen.length - 1) / 2) * Z;
        x.lineWidth = h * gross * k * 0.24;
        x.strokeStyle = z.art == "abspann" ? "transparent" : "#11181b";
        x.strokeText(t, b / 2, y);
        x.fillStyle = z.art == "titel" ? "#ffd21f" : "#fff";
        x.fillText(t, b / 2, y);
      });
      x.restore();
    }
  }
  /* Ein Bild des ganzen Films zum Zeitpunkt T. hol(eintrag) liefert den Klipp. streifen: oben die Randlochung wie in den
     Videodateien aus dem Drehmaterial, damit der Film-Check auch hier geschnittene Filme lesen kann */
  function filmbild(x, b, h, film, T, hol, streifen) {
    const loecher = (c, e, t) => streifen && hol(e)?.nutz && KLIPP.lochung(c, b, h, hol(e).kuerzel, t);
    const P = plan(film.bild);
    const L = P.filter(e => T >= e.ab && T < e.ende);
    if (!L.length) {
      x.fillStyle = "#000";
      x.fillRect(0, 0, b, h);
      const e = P.at(-1);
      if (e && T >= e.ende && T < e.ende + 0.05) klippbild(x, b, h, hol(e), e.bis - 0.02);
    }
    L.forEach((e, i) => {
      const t = e.von + T - e.ab;
      if (!i) {
        klippbild(x, b, h, hol(e), t);
        filtere(x, b, h, e.filter);
        loecher(x, e, t);
        return;
      }
      // Überblendung: das zweite Bild liegt halb durchsichtig darüber
      hilfs = hilfs || document.createElement("canvas");
      if (hilfs.width != b || hilfs.height != h) [hilfs.width, hilfs.height] = [b, h];
      const y = hilfs.getContext("2d");
      klippbild(y, b, h, hol(e), t);
      filtere(y, b, h, e.filter);
      loecher(y, e, t);
      x.globalAlpha = Math.min(1, (T - e.ab) / Math.max(0.01, L[0].ende - e.ab));
      x.drawImage(hilfs, 0, 0);
      x.globalAlpha = 1;
    });
    let dunkel = 0;
    P.forEach((e, i) => {
      if (e.blende != "schwarz") return;
      const d = Math.abs(T - e.ab);
      if (d < SCHWARZ && (i || T >= e.ab)) dunkel = Math.max(dunkel, 1 - d / SCHWARZ);
    });
    if (dunkel) {
      x.fillStyle = `rgba(0,0,0,${dunkel})`;
      x.fillRect(0, 0, b, h);
    }
    for (const o of film.ueber) {
      if (T < o.ab || T >= o.bis) continue;
      const k = o.gross || 0.36;
      const [B, H] = [Math.round(b * k), Math.round(h * k)];
      const c = document.createElement("canvas");
      [c.width, c.height] = [B, H];
      klippbild(c.getContext("2d"), B, H, hol(o), o.von + T - o.ab);
      const rand = h * 0.045;
      const X = o.ecke[1] == "l" ? rand : b - B - rand;
      const Y = o.ecke[0] == "o" ? rand : h - H - rand;
      x.drawImage(c, X, Y);
      x.lineWidth = h * 0.011;
      x.strokeStyle = "#fff";
      x.strokeRect(X, Y, B, H);
    }
    schrift(x, b, h, T, film.text);
  }

  // Eine Tafel mit Text, auf Wunsch über einem Bild
  function tafel({ t = "", bild, leer, dauer = 1.2 }, neu) {
    const c = document.createElement("canvas");
    [c.width, c.height] = [1280, 720];
    const x = c.getContext("2d");
    const male = b => {
      x.fillStyle = "#11181b";
      x.fillRect(0, 0, 1280, 720);
      if (b) {
        const s = Math.max(1280 / b.naturalWidth, 720 / b.naturalHeight);
        x.drawImage(
          b,
          (1280 - b.naturalWidth * s) / 2,
          (720 - b.naturalHeight * s) / 2,
          b.naturalWidth * s,
          b.naturalHeight * s,
        );
        x.fillStyle = "rgba(17,24,27,.58)";
        x.fillRect(0, 0, 1280, 720);
      } else if (leer) {
        x.strokeStyle = "#5e7079";
        x.lineWidth = 6;
        x.setLineDash([26, 20]);
        x.strokeRect(60, 60, 1160, 600);
      }
      x.textAlign = "center";
      x.fillStyle = "#fff";
      t.split("\n").forEach((z, i, L) => {
        x.font = `${i ? 600 : 800} ${i ? 54 : 84}px Poppins, sans-serif`;
        x.fillStyle = i ? "#fff" : "#ffd21f";
        x.fillText(z, 640, 390 + (i - (L.length - 1) / 2) * 92);
      });
      neu();
    };
    male();
    if (bild) {
      const b = new Image();
      b.onload = () => male(b);
      b.src = bild;
    }
    return { name: t.split("\n")[0], dauer, url: "tafel", img: c, stills: [c] };
  }

  KI.PROGRAMME.schnitt = { name: "Schneidetisch", bau };
  KI.Schnitt.filmbild = filmbild;

  function bau(raum, d, W) {
    const kino = d.modus == "kino";
    const analyse = d.modus == "analyse" || kino;
    const kann = k => (d.werkzeuge || []).includes(k);
    const q = x => raum.querySelector(x);
    const esc = KI.esc;
    let nr = 1;
    let neu = true; // Bild neu malen
    const eintrag = ([klip, von, bis, blende = "", mehr]) => ({
      id: nr++,
      klip,
      von: von ?? 0,
      bis: bis ?? alle[klip].dauer,
      blende,
      filter: "",
      stumm: false,
      ...mehr,
    });
    const alle = { ...KLIPPS }; // dazu kommen Tafeln und eigene Dateien
    for (const [k, o] of Object.entries(d.karten || {}))
      alle[k] = { kuerzel: k, ...tafel(o, () => (neu = true)) };
    const w = {
      film: {
        bild: [],
        text: [],
        ueber: [],
        musik: d.musik ? { db: -12, ...(d.musik.name ? d.musik : { name: d.musik }) } : null,
      },
      T: 0,
      wahl: null, // { art: "bild" | "text" | "ueber" | "blende", id }
      zurueck: [],
      gesehen: false,
      marken: [],
      treffer: 0,
      daneben: 0,
      protokoll: {},
      exportiert: null,
      klang: {},
    };
    w.film.bild = (typeof d.film == "string" ? KLIPP.FILME[d.film] : d.film || d.start || []).map(eintrag);
    if (d.text) w.film.text = d.text.map(t => ({ id: nr++, ...t }));
    if (d.ueber) w.film.ueber = d.ueber.map(t => ({ id: nr++, ecke: "or", von: 0, ...t }));

    raum.innerHTML = `${W.kopf(`<b>${d.titel || (kino ? "Kino" : analyse ? "Filmanalyse" : "Schneidetisch")}</b><span class="sn-zeit"></span>${kann("export") ? `<span class="ki-luft"></span><span class="sn-datei-info"></span><progress max="1" value="0" hidden></progress>${FILM.knopf("bauen", "laden", "Exportieren", "ki-haupt")}` : ""}`)}
      <div class="sn${d.material ? " mit-regal" : ""}${analyse ? " sn-analyse" : ""}">
        <div class="sn-oben">
          <div class="sn-schau"><canvas role="img" aria-label="Vorschau"></canvas>${analyse ? "" : '<p class="sn-leer" hidden>Hol dir einen Klipp aus dem Regal.</p>'}${kino ? `<button type="button" class="sn-los" data-tat="spiel">${FILM.symbol("spiel")}<span>Film ab!</span></button>` : ""}</div>
          ${d.material ? `<div class="sn-regal" role="group" aria-label="Drehmaterial">${kann("datei") ? `<div class="sn-wahl"><label class="ft-datei sn-datei">${FILM.symbol("film")}<span>Eigene Videos und Bilder</span><input type="file" accept="video/*,image/*" multiple></label>${kann("projekt") ? `<label class="ft-datei sn-datei sn-auf">${FILM.symbol("ordner")}<span>Projekt öffnen</span><input type="file" accept=".json,application/json"></label>${FILM.knopf("sichern", "laden", "Projekt sichern")}` : ""}</div>` : ""}<div class="sn-karten"></div></div>` : ""}
          ${analyse && d.protokoll ? `<div class="sn-protokoll" hidden></div>` : ""}
        </div>
        <div class="sn-leiste">${FILM.knopf("spiel", "spiel", "Abspielen", "ki-haupt")}${
          kino
            ? ""
            : analyse
              ? `${FILM.knopf("marke", "schere", "Schnitt!", "ft-rot sn-marke")}<span class="sn-stand" role="status"></span>`
              : `${kann("teilen") ? FILM.knopf("teilen", "schere", "Teilen") : ""}${kann("loeschen") ? FILM.knopf("loeschen", "weg", "Löschen") : ""}${kann("ordnen") ? FILM.knopf("links", "links", "", "sn-eng") + FILM.knopf("rechts", "rechts", "", "sn-eng") : ""}${kann("ton") ? FILM.knopf("stumm", "ton", "Ton aus") : ""}${kann("text") ? FILM.knopf("text", "", "+ Text") : ""}${FILM.knopf("zurueck", "zurueck", "Rückgängig", "sn-zur")}`
        }</div>
        ${
          analyse
            ? ""
            : `<div class="sn-zeile"><div class="sn-extra"></div>${
                kann("musik")
                  ? `<label class="sn-musik">${FILM.symbol("ton")}<select aria-label="Musik"><option value="">keine Musik</option>${Object.entries(
                      MUSIK,
                    )
                      .map(([k, n]) => `<option value="${k}">${n}</option>`)
                      .join(
                        "",
                      )}</select><input type="range" min="-30" max="0" step="1" aria-label="Lautstärke der Musik"></label>`
                  : ""
              }</div>`
        }
        <div class="sn-tisch" ${analyse ? "hidden" : ""}><div class="sn-lineal"></div><div class="sn-text"></div><div class="sn-ueber"></div><div class="sn-bild"></div><div class="sn-ton"></div><i class="sn-kopf" aria-hidden="true"></i></div>
        ${kann("export") ? `<div class="sn-export" hidden><label>Auflösung <select data-e="h"><option value="360">360p (klein)</option><option value="720" selected>720p (HD)</option><option value="1080">1080p (Full HD)</option></select></label><label>Bilder je Sekunde <select data-e="fps"><option>12</option><option selected>25</option></select></label><label class="sn-haken"><input type="checkbox" data-e="streifen" checked> Filmstreifen oben (daran erkennt der Film-Check das Drehmaterial)</label><p>Der Film läuft einmal durch und wird dabei aufgenommen. Lass die Seite so lange offen.</p>${FILM.knopf("export", "spiel", "Los", "ki-haupt")}</div>` : ""}
      </div>`;

    const c = q(".sn-schau canvas");
    const x = c.getContext("2d");
    const tisch = q(".sn-tisch");
    let P = null; // läuft gerade: { t0, T0, knoten }
    let skala = 12; // so viele Sekunden passen auf die Zeitleiste
    const laenge = () => gesamt(w.film.bild);
    const ende = () => Math.max(laenge(), 0);
    const finde = o => o && (o.art == "blende" ? w.film.bild : w.film[o.art]).find(e => e.id == o.id);

    /* ---------- Klipps und ihr Ton ---------- */
    const holKlang = k => {
      if (w.klang[k] !== undefined || alle[k]?.url) return w.klang[k];
      w.klang[k] = null;
      KLANG.hole(k)
        .then(t => (w.klang[k] = t.y))
        .catch(e => console.warn("Ton fehlt", k, e));
      return null;
    };
    const klangAlle = () => {
      const S = new Set([...w.film.bild, ...w.film.ueber].map(e => e.klip));
      return Promise.all([
        ...[...S]
          .filter(k => KLIPPS[k])
          .map(k =>
            KLANG.hole(k)
              .then(t => (w.klang[k] = t.y))
              .catch(() => {}),
          ),
        ...(w.film.musik
          ? [
              KLANG.hole("musik-" + w.film.musik.name)
                .then(t => (w.klang["musik-" + w.film.musik.name] = t.y))
                .catch(() => {}),
            ]
          : []),
      ]);
    };
    // Eigene Videos: Jeder Eintrag auf der Zeitleiste bekommt sein eigenes Videoelement, sonst ruckelt es am Schnitt
    const film_ = {};
    const hol = e => {
      const K = alle[e.klip];
      if (!K?.url || K.img) return K;
      if (!film_[e.id]) {
        const v = document.createElement("video");
        Object.assign(v, { src: K.url, playsInline: true, preload: "auto" });
        film_[e.id] = { kuerzel: e.klip, video: v };
      }
      return film_[e.id];
    };
    const stelleVideos = (T, laeuft) => {
      for (const e of [
        ...plan(w.film.bild),
        ...w.film.ueber.map(o => ({ ...o, ende: o.bis, bis: o.von + o.bis - o.ab })),
      ]) {
        if (!alle[e.klip]?.url || alle[e.klip].img) continue;
        const v = hol(e).video;
        const t = KI.klemme(e.von + T - e.ab, e.von, e.bis);
        const dran = T >= e.ab - 0.02 && T < e.ende;
        if (!dran || !laeuft) {
          if (!v.paused) v.pause();
          if ((dran || Math.abs(T - e.ab) < 1.5) && Math.abs(v.currentTime - t) > 0.04 && !v.seeking) {
            v.currentTime = t;
            v.onseeked = () => (neu = true);
          }
        } else {
          if (Math.abs(v.currentTime - t) > 0.25) v.currentTime = t;
          if (v.paused) v.play().catch(() => {});
        }
      }
    };

    /* ---------- Abspielen ---------- */
    function rampe(g, punkte, t0, T0) {
      // punkte: [[Zeit im Film, Lautstärke], …], dazwischen gleichmäßig
      const wert = T => {
        const i = punkte.findIndex(p => p[0] > T);
        if (i < 0) return punkte.at(-1)[1];
        if (!i) return punkte[0][1];
        const [[a, u], [b, v]] = [punkte[i - 1], punkte[i]];
        return u + ((v - u) * (T - a)) / Math.max(1e-6, b - a);
      };
      g.gain.setValueAtTime(wert(T0), t0);
      for (const [T, v] of punkte) if (T > T0) g.gain.linearRampToValueAtTime(v, t0 + T - T0);
    }
    const puffer = {};
    const pufferVon = k => (puffer[k] = puffer[k] || (w.klang[k] ? KLANG.puffer(w.klang[k]) : null));
    function toene(T0, t0, ziel) {
      const A = KLANG.buehne();
      // Alles etwas leiser: Stimme und Musik zusammen sollen nicht übersteuern
      const summe = A.createGain();
      summe.gain.value = 0.78;
      summe.connect(ziel);
      const knoten = [{ stop() {}, disconnect: () => summe.disconnect() }];
      const B = plan(w.film.bild);
      const spiel = (e, endeT, vorn, hinten, laut) => {
        const g = A.createGain();
        g.connect(summe);
        rampe(
          g,
          [
            [e.ab, vorn ? 0 : laut],
            [e.ab + (vorn || 0.01), laut],
            [endeT - (hinten || 0.01), laut],
            [endeT, 0],
          ],
          t0,
          T0,
        );
        const K = alle[e.klip];
        if (K.url && !K.img) {
          const h = hol(e);
          h.quelle = h.quelle || A.createMediaElementSource(h.video);
          h.quelle.disconnect();
          h.quelle.connect(g);
          knoten.push({ stop() {}, disconnect: () => h.quelle.disconnect() });
          return;
        }
        const p = pufferVon(e.klip);
        if (!p) return;
        const s = A.createBufferSource();
        s.buffer = p;
        s.connect(g);
        const weg = Math.max(0, T0 - e.ab);
        s.start(t0 + Math.max(0, e.ab - T0), e.von + weg, Math.max(0.01, endeT - e.ab - weg));
        knoten.push(s);
      };
      B.forEach((e, i) => {
        if (e.ende <= T0 || e.stumm) return;
        const n = B[i + 1];
        spiel(
          e,
          e.ende,
          e.blende == "weich" && i ? WEICH : e.blende == "schwarz" ? SCHWARZ : 0,
          n?.blende == "weich" ? WEICH : n?.blende == "schwarz" ? SCHWARZ : 0,
          1,
        );
      });
      w.film.ueber.forEach(o => o.bis > T0 && !o.stumm && spiel({ ...o }, o.bis, 0, 0, 0.7));
      const m = w.film.musik;
      const p = m && pufferVon("musik-" + m.name);
      if (p) {
        const g = A.createGain();
        g.connect(summe);
        const v = KLANG.ausDb(m.db);
        rampe(
          g,
          [
            [0, v],
            [Math.max(0.1, ende() - 1.6), v],
            [Math.max(0.2, ende()), 0],
          ],
          t0,
          T0,
        );
        const s = A.createBufferSource();
        s.buffer = p;
        s.loop = true;
        s.connect(g);
        s.start(t0, T0 % p.duration);
        knoten.push(s);
      }
      return knoten;
    }
    const halt = () => {
      if (!P) return;
      P.knoten.forEach(k => {
        try {
          k.stop();
          k.disconnect?.();
        } catch (e) {
          // schon zu Ende
        }
      });
      P = null;
      stelleVideos(w.T, false);
      q('.sn-leiste [data-tat="spiel"]').innerHTML = `${FILM.symbol("spiel")}<span>Abspielen</span>`;
    };
    async function spiele() {
      if (P) return halt();
      if (!ende()) return;
      KLANG.stille();
      const A = KLANG.buehne();
      await klangAlle();
      if (!raum.isConnected || P) return;
      if (w.T > ende() - 0.15) w.T = 0;
      const t0 = A.currentTime + 0.08;
      P = { t0, T0: w.T, knoten: toene(w.T, t0, A.destination), uhr: () => A.currentTime };
      q('.sn-leiste [data-tat="spiel"]').innerHTML = `${FILM.symbol("pause")}<span>Pause</span>`;
      if (q(".sn-los")) q(".sn-los").hidden = true;
    }
    addEventListener("folie", () => raum.closest(".folie")?.hidden && halt());

    /* ---------- Bild für Bild ---------- */
    function male() {
      FILM.passe(c, 960);
      filmbild(x, c.width, c.height, w.film, KI.klemme(w.T, 0, Math.max(0, ende() - 0.001)), hol);
      if (w.vorschau) klippbild(x, c.width, c.height, hol(w.vorschau), w.vorschau.t);
      if (analyse && w.blitz > performance.now()) {
        x.strokeStyle = "#ffd21f";
        x.lineWidth = c.height * 0.05;
        x.strokeRect(0, 0, c.width, c.height);
      }
    }
    let letztes = 0;
    W.takt(ms => {
      if (w.rendert) return; // dann malt der Export
      if (P) {
        const T = P.T0 + P.uhr() - P.t0;
        w.T = Math.max(P.T0, T);
        if (T >= ende()) {
          w.T = ende();
          halt();
          w.gesehen = true;
          if (analyse) fertigAnalyse();
          W.pruefe();
        } else stelleVideos(w.T, true);
        neu = true;
      }
      if (
        c.clientWidth &&
        Math.abs(c.clientWidth * Math.min(2, devicePixelRatio || 1) - c.width) > 2 &&
        c.width < 960
      )
        neu = true;
      if (!neu || ms - letztes < 30) return;
      letztes = ms;
      neu = false;
      male();
      kopf();
    });
    const kopf = () => {
      q(".sn-kopf").style.left = `${(w.T / skala) * 100}%`;
      q(".sn-zeit").textContent = `${FILM.zeit(w.T)} von ${FILM.zeit(ende())}`;
    };

    /* ---------- Vorschaubilder der Klipps ---------- */
    const kleine = {};
    const klein = (k, t) => {
      const s = `${k}/${t.toFixed(1)}`;
      if (!kleine[s]) {
        const e = document.createElement("canvas");
        [e.width, e.height] = [128, 72];
        const K = alle[k];
        if (K.stills) {
          const b = K.stills[Math.min(K.stills.length - 1, Math.floor((t / K.dauer) * K.stills.length))];
          if (b) e.getContext("2d").drawImage(b, 0, 0, 128, 72);
        } else klippbild(e.getContext("2d"), 128, 72, K, t);
        kleine[s] = e;
      }
      return kleine[s];
    };
    // Streifen aus kleinen Bildern für einen Klipp auf der Zeitleiste
    const streifen = (k, von, bis, breit, hoch) => {
      const r = Math.min(2, devicePixelRatio || 1);
      const e = document.createElement("canvas");
      e.width = Math.max(8, Math.round(breit * r));
      e.height = Math.round(hoch * r);
      const y = e.getContext("2d");
      const B = (e.height * 16) / 9;
      for (let X = 0; X < e.width; X += B)
        y.drawImage(
          klein(k, Math.round((von + ((X + B * 0.4) / e.width) * (bis - von)) * 2) / 2),
          X,
          0,
          B,
          e.height,
        );
      return e;
    };

    /* ---------- Zeitleiste ---------- */
    const merkeAlt = () => {
      w.zurueck.push(JSON.stringify(w.film));
      if (w.zurueck.length > 60) w.zurueck.shift();
    };
    function zeichneTisch() {
      if (analyse && tisch.hidden) return;
      const B = plan(w.film.bild);
      if (!w.zieht) skala = Math.max(10, ende() * 1.04);
      const pro = t => (t / skala) * 100;
      const breit = tisch.clientWidth || 600;
      const schritt = [1, 2, 5, 10, 20].find(s => (s / skala) * breit > 38) || 30;
      q(".sn-lineal").innerHTML = Array.from(
        { length: Math.floor(skala / schritt) + 1 },
        (_, i) => `<span style="left:${pro(i * schritt)}%">${i * schritt} s</span>`,
      ).join("");
      const reihe = q(".sn-bild");
      reihe.innerHTML = B.map((e, i) => {
        const K = alle[e.klip];
        const an = w.wahl?.art == "bild" && w.wahl.id == e.id;
        return `<button type="button" class="sn-klip${an ? " an" : ""}" data-id="${e.id}" style="left:${pro(e.ab)}%;width:${pro(e.ende - e.ab)}%" aria-pressed="${an}" aria-label="${esc(K.name)}, ${FILM.sekunden(e.ende - e.ab)}"><span>${esc(K.name)}</span><em>${FILM.sekunden(e.ende - e.ab)}</em>${e.stumm ? `<b title="Ton aus">${FILM.symbol("ton")}</b>` : ""}${an && kann("kuerzen") ? '<i class="l" title="Anfang kürzen"></i><i class="r" title="Ende kürzen"></i>' : ""}</button>${
          i && (kann("blende") || e.blende)
            ? `<button type="button" class="sn-blende${w.wahl?.art == "blende" && w.wahl.id == e.id ? " an" : ""} ${BLENDEN[e.blende][0]}" data-blende="${e.id}" style="left:${pro(e.ab + (e.blende == "weich" ? WEICH / 2 : 0))}%" aria-label="Übergang: ${BLENDEN[e.blende][1]}"></button>`
            : ""
        }`;
      }).join("");
      reihe.querySelectorAll(".sn-klip").forEach((k, i) => {
        const e = B[i];
        k.prepend(streifen(e.klip, e.von, e.bis, k.clientWidth, 58));
      });
      for (const art of ["text", "ueber"]) {
        const s = q(art == "text" ? ".sn-text" : ".sn-ueber");
        s.hidden = !w.film[art].length;
        s.innerHTML = w.film[art]
          .map(
            o =>
              `<button type="button" class="sn-chip${w.wahl?.art == art && w.wahl.id == o.id ? " an" : ""}" data-chip="${art}.${o.id}" style="left:${pro(o.ab)}%;width:${pro(o.bis - o.ab)}%">${esc(art == "text" ? o.t.split("\n")[0] : alle[o.klip].name)}<i class="r"></i></button>`,
          )
          .join("");
      }
      const m = w.film.musik;
      q(".sn-ton").hidden = !m;
      q(".sn-ton").innerHTML =
        m && ende() ? `<span style="width:${pro(ende())}%">♪ ${MUSIK[m.name]}</span>` : "";
      kopf();
    }
    function zeige() {
      const B = w.film.bild;
      const e = finde(w.wahl);
      const an = (t, ja) => {
        const k = q(`[data-tat="${t}"]`);
        if (k) k.disabled = !ja;
      };
      const unter = plan(B).find(z => w.T > z.ab + KURZ / 2 && w.T < z.ende - KURZ / 2);
      an("spiel", B.length);
      an("teilen", !!unter);
      an("loeschen", !!e && w.wahl.art != "blende");
      an("links", w.wahl?.art == "bild" && B.indexOf(e) > 0);
      an("rechts", w.wahl?.art == "bild" && B.indexOf(e) < B.length - 1);
      an("stumm", w.wahl?.art == "bild" && !!e);
      an("zurueck", w.zurueck.length);
      an("text", B.length);
      const st = q('[data-tat="stumm"] span');
      if (st) st.textContent = e?.stumm ? "Ton an" : "Ton aus";
      const leer = q(".sn-leer");
      if (leer) leer.hidden = !!B.length;
      const s = q(".sn-musik");
      if (s) {
        s.querySelector("select").value = w.film.musik?.name || "";
        const r = s.querySelector("input");
        r.hidden = !w.film.musik;
        if (w.film.musik) r.value = w.film.musik.db;
      }
      // Zeile mit Angaben zu dem, was gerade gewählt ist
      const x_ = q(".sn-extra");
      if (
        x_ &&
        !x_.contains(
          document.activeElement?.matches?.("input[type=text],textarea") ? document.activeElement : null,
        )
      ) {
        const waehle = (L, ist, name) =>
          `<span>${name}</span>${Object.entries(L)
            .map(
              ([k, n]) =>
                `<button type="button" data-w="${k}" aria-pressed="${k == ist}">${[].concat(n).at(-1)}</button>`,
            )
            .join("")}`;
        x_.innerHTML = !e
          ? kann("kuerzen") || kann("blende")
            ? `<em>${B.length ? "Tippe auf einen Klipp." + (kann("blende") ? " Auf das weiße Quadrat dazwischen für den Übergang." : "") : ""}</em>`
            : ""
          : w.wahl.art == "blende"
            ? waehle(BLENDEN, e.blende, "Übergang:")
            : w.wahl.art == "text"
              ? `<label>Text <input type="text" maxlength="90" value="${esc(e.t.replace(/\n/g, " | "))}"></label><select aria-label="Art">${[
                  ["titel", "Titel"],
                  ["unten", "Untertitel"],
                  ["abspann", "Abspann"],
                ]
                  .map(([k, n]) => `<option value="${k}"${k == e.art ? " selected" : ""}>${n}</option>`)
                  .join("")}</select>`
              : w.wahl.art == "ueber"
                ? waehle(
                    { or: "oben rechts", ol: "oben links", ur: "unten rechts", ul: "unten links" },
                    e.ecke,
                    "Platz:",
                  )
                : `${
                    kann("filter")
                      ? `<label class="sn-filter">Filter <select>${Object.entries(FILTER)
                          .map(
                            ([k, n]) =>
                              `<option value="${k}"${k == e.filter ? " selected" : ""}>${n}</option>`,
                          )
                          .join("")}</select></label>`
                      : `<em>${esc(alle[e.klip].name)}: ${kann("kuerzen") ? "Zieh an den gelben Rändern, um ihn zu kürzen." : esc(alle[e.klip].text || "")}</em>`
                  }`;
      }
      zeichneTisch();
      neu = true;
    }
    const nach = () => {
      w.T = KI.klemme(w.T, 0, ende());
      zeige();
      W.pruefe();
    };

    const TUN = {
      spiel: () => void spiele(),
      teilen() {
        const e = plan(w.film.bild).find(z => w.T > z.ab + KURZ / 2 && w.T < z.ende - KURZ / 2);
        if (!e) return;
        merkeAlt();
        const i = w.film.bild.findIndex(z => z.id == e.id);
        const s = e.von + w.T - e.ab;
        const a = w.film.bild[i];
        const b = { ...a, id: nr++, von: s, blende: "" };
        w.film.bild.splice(i, 1, { ...a, bis: s }, b);
        w.wahl = { art: "bild", id: b.id };
      },
      loeschen() {
        const e = finde(w.wahl);
        if (!e) return;
        merkeAlt();
        const L = w.film[w.wahl.art];
        L.splice(L.indexOf(e), 1);
        if (w.film.bild[0]?.blende == "weich") w.film.bild[0].blende = "";
        w.wahl = null;
      },
      links: () => schiebe(-1),
      rechts: () => schiebe(1),
      stumm() {
        merkeAlt();
        const e = finde(w.wahl);
        e.stumm = !e.stumm;
      },
      text() {
        merkeAlt();
        const leer_ = !w.film.text.length;
        const o = leer_
          ? { t: "Mein Titel", ab: 0, bis: Math.min(3, ende()), art: "titel" }
          : {
              t: "Noch ein Text",
              ab: Math.min(w.T, Math.max(0, ende() - 3)),
              bis: Math.min(ende(), w.T + 3),
              art: "unten",
            };
        o.id = nr++;
        w.film.text.push(o);
        w.wahl = { art: "text", id: o.id };
        w.T = (o.ab + o.bis) / 2;
        setTimeout(() => q(".sn-extra input")?.select());
      },
      zurueck() {
        const alt = w.zurueck.pop();
        if (!alt) return;
        w.film = JSON.parse(alt);
        if (!finde(w.wahl)) w.wahl = null;
      },
      marke: () => marke(),
      sichern: () => sichere(),
      bauen() {
        q(".sn-export").hidden = !q(".sn-export").hidden;
        q(".sn-haken").hidden = !w.film.bild.some(e => alle[e.klip].nutz); // eigene Videos haben keinen
      },
      export() {
        q(".sn-export").hidden = true;
        exportiere();
      },
    };
    const schiebe = r => {
      const L = w.film.bild;
      const i = L.findIndex(e => e.id == w.wahl?.id);
      if (i < 0 || !L[i + r]) return;
      merkeAlt();
      [L[i], L[i + r]] = [L[i + r], L[i]];
      if (L[0].blende == "weich") L[0].blende = "";
      w.T = plan(L)[i + r].ab + 0.01;
    };
    const dazu = (k, mehr) => {
      merkeAlt();
      const e = eintrag([k, 0, alle[k].dauer, "", mehr]);
      w.film.bild.push(e);
      w.wahl = { art: "bild", id: e.id };
      w.T = plan(w.film.bild).at(-1).ab + 0.01;
      holKlang(k);
      nach();
    };
    const alsOverlay = k => {
      merkeAlt();
      const ab = Math.min(w.T, Math.max(0, ende() - 1));
      const o = {
        id: nr++,
        klip: k,
        von: 0,
        ab,
        bis: Math.min(ende(), ab + Math.min(4, alle[k].dauer)),
        ecke: "or",
        stumm: true,
      };
      w.film.ueber.push(o);
      w.wahl = { art: "ueber", id: o.id };
      w.T = ab + 0.2;
      nach();
    };

    raum.addEventListener("click", e => {
      const k = e.target.closest(
        "[data-tat], [data-blende], [data-chip], [data-w], [data-dazu], [data-ueber]",
      );
      if (!k || k.disabled) return;
      const D = k.dataset;
      if (D.tat) {
        if (P && !["spiel", "marke"].includes(D.tat)) halt();
        TUN[D.tat]?.();
        if (!["spiel", "marke", "export", "bauen"].includes(D.tat)) nach();
      } else if (D.blende) {
        w.wahl = { art: "blende", id: +D.blende };
        w.T = plan(w.film.bild).find(z => z.id == D.blende).ab + 0.3;
        nach();
      } else if (D.chip) {
        const [art, id] = D.chip.split(".");
        w.wahl = { art, id: +id };
        const o = finde(w.wahl);
        if (w.T < o.ab || w.T > o.bis) w.T = (o.ab + o.bis) / 2;
        nach();
      } else if (D.w !== undefined) {
        merkeAlt();
        const z = finde(w.wahl);
        if (w.wahl.art == "blende") {
          z.blende = D.w;
          w.T = Math.max(0, plan(w.film.bild).find(y => y.id == z.id).ab - 0.5);
        } else if (w.wahl.art == "ueber") z.ecke = D.w;
        else z.filter = D.w;
        nach();
      } else if (D.dazu) dazu(D.dazu);
      else if (D.ueber) alsOverlay(D.ueber);
    });
    raum.addEventListener("input", e => {
      const z = finde(w.wahl);
      if (e.target.closest(".sn-extra") && z && w.wahl.art == "text") {
        if (e.target.matches("input")) z.t = e.target.value.replace(/\s*\|\s*/g, "\n") || " ";
        else z.art = e.target.value;
        zeichneTisch();
        neu = true;
        W.pruefe();
      }
      if (e.target.closest(".sn-musik")) {
        const s = q(".sn-musik select").value;
        if (e.target.matches("select")) {
          halt();
          merkeAlt();
          w.film.musik = s ? { name: s, db: w.film.musik?.db ?? -12 } : null;
          if (s) holKlang("musik-" + s);
        } else if (w.film.musik) w.film.musik.db = +e.target.value;
        nach();
      }
    });
    raum.addEventListener("change", e => {
      if (e.target.matches(".sn-datei input")) {
        const F = [...e.target.files];
        e.target.value = "";
        if (e.target.closest(".sn-auf")) F[0] && oeffne(F[0]);
        else eigene(F);
      }
      if (e.target.matches(".sn-filter select")) {
        merkeAlt();
        finde(w.wahl).filter = e.target.value;
        nach();
      }
      const p = e.target.dataset.p;
      if (p !== undefined) {
        w.protokoll[p] = e.target.value;
        e.target.classList.toggle("ja", e.target.value == d.protokoll[p][1]);
        e.target.classList.toggle("nein", e.target.value != d.protokoll[p][1]);
        W.pruefe();
      }
    });

    /* ---------- Ziehen auf der Zeitleiste ---------- */
    let zug = null;
    const zeitBei = e => ((e.clientX - tisch.getBoundingClientRect().left) / tisch.clientWidth) * skala;
    FILM.ziehe(tisch, {
      ab(e) {
        if (!w.film.bild.length) return false;
        const k = e.target.closest(".sn-klip, .sn-chip");
        if (e.target.closest(".sn-blende")) return false; // das ist ein Knopf
        const griff = e.target.closest("i.l, i.r");
        halt();
        if (k?.dataset.chip) {
          const [art, id] = k.dataset.chip.split(".");
          w.wahl = { art, id: +id };
          const o = finde(w.wahl);
          zug = { was: griff ? "laenge" : "chip", o, ab: o.ab, bis: o.bis, erst: true };
        } else if (k && griff && kann("kuerzen")) {
          const o = w.film.bild.find(z => z.id == k.dataset.id);
          zug = { was: griff.className == "l" ? "von" : "bis", o, von: o.von, bis: o.bis, erst: true };
        } else {
          const id = k && +k.dataset.id;
          zug = { was: "kopf", id, x: zeitBei(e), war: w.wahl?.id == id };
          w.T = KI.klemme(zeitBei(e), 0, ende());
          if (id) w.wahl = { art: "bild", id };
        }
        w.zieht = true;
        zeige();
      },
      zug(dx, dy, e) {
        const s = (dx / tisch.clientWidth) * skala;
        const o = zug.o;
        if (zug.erst && Math.abs(dx) > 2) {
          merkeAlt();
          zug.erst = false;
        }
        if (zug.was == "kopf") {
          // Einen markierten Klipp kann man auch an eine andere Stelle ziehen
          if (zug.id && kann("ordnen") && Math.abs(dx) > 14) {
            const B = plan(w.film.bild);
            const i = B.findIndex(z => z.id == zug.id);
            const X = zeitBei(e);
            const j = B.findIndex(z => X < (z.ab + z.ende) / 2);
            const ziel = j < 0 ? B.length - 1 : j > i ? j - 1 : j;
            if (ziel != i) {
              if (!zug.tausch) merkeAlt();
              zug.tausch = true;
              const [z] = w.film.bild.splice(i, 1);
              w.film.bild.splice(ziel, 0, z);
              if (w.film.bild[0].blende == "weich") w.film.bild[0].blende = "";
            }
          } else if (!zug.tausch) w.T = KI.klemme(zeitBei(e), 0, ende());
        } else if (zug.was == "von") {
          o.von = KI.klemme(zug.von + s, 0, o.bis - KURZ);
          w.vorschau = { ...o, t: o.von };
        } else if (zug.was == "bis") {
          o.bis = KI.klemme(zug.bis + s, o.von + KURZ, alle[o.klip].dauer);
          w.vorschau = { ...o, t: o.bis - 0.02 };
        } else if (zug.was == "chip") {
          const l = zug.bis - zug.ab;
          o.ab = KI.klemme(zug.ab + s, 0, Math.max(0, ende() - l));
          o.bis = o.ab + l;
        } else o.bis = KI.klemme(zug.bis + s, o.ab + 0.5, ende());
        if (w.vorschau && alle[w.vorschau.klip].url) stelleVideos(w.T, false);
        zeige();
      },
      ende() {
        w.zieht = false;
        if (w.vorschau) {
          const z = plan(w.film.bild).find(y => y.id == zug.o.id);
          w.T = zug.was == "von" ? z.ab + 0.01 : Math.max(0, z.ende - 0.05);
          w.vorschau = null;
        }
        zug = null;
        nach();
      },
    });
    tisch.tabIndex = 0;
    tisch.setAttribute("aria-label", "Zeitleiste. Pfeiltasten bewegen den Abspielkopf.");
    tisch.addEventListener("keydown", e => {
      const s = { ArrowLeft: -0.1, ArrowRight: 0.1 }[e.key];
      if (s) w.T = KI.klemme(w.T + s * (e.shiftKey ? 10 : 1), 0, ende());
      else if (e.key == "Delete" && kann("loeschen") && finde(w.wahl)) TUN.loeschen();
      else if (e.key == " " && e.target == tisch) TUN.spiel();
      else return;
      e.preventDefault();
      e.stopPropagation(); // sonst blättert die Seite um
      nach();
    });

    /* ---------- Regal ---------- */
    function regal() {
      const r = q(".sn-karten");
      if (!r) return;
      r.replaceChildren(
        ...[...d.material, ...Object.keys(alle).filter(k => alle[k].url)].map(k => {
          const K = alle[k];
          const e = document.createElement("div");
          e.className = "sn-karte";
          e.innerHTML = `<button type="button" data-dazu="${k}" title="Auf die Zeitleiste legen"><span>${esc(K.name)}</span><em>${FILM.sekunden(K.dauer)}</em></button>${kann("overlay") ? `<button type="button" class="sn-drauf" data-ueber="${k}" title="Als Overlay über den Film legen">Overlay</button>` : ""}`;
          e.firstChild.prepend(klein(k, K.nutz ? K.nutz[0] + 1 : 0));
          return e;
        }),
      );
    }
    async function eigene(F) {
      for (const f of F.slice(0, 12)) {
        const url = URL.createObjectURL(f);
        const k = "eigen" + nr++;
        const datei = { name: f.name, groesse: f.size };
        try {
          if (f.type.startsWith("image/")) {
            const b = new Image();
            b.src = url;
            await b.decode();
            alle[k] = {
              kuerzel: k,
              name: f.name.replace(/\.[^.]*$/, ""),
              dauer: 4,
              url,
              datei,
              img: b,
              stills: [b],
            };
          } else
            alle[k] = {
              kuerzel: k,
              name: f.name.replace(/\.[^.]*$/, ""),
              url,
              datei,
              ...(await videodaten(url)),
            };
          regal();
        } catch (e) {
          URL.revokeObjectURL(url);
          W.melde(`„${esc(f.name)}“ kann der Browser nicht öffnen. Gut klappt MP4.`, "nein");
        }
      }
      baueAuf();
    }

    /* ---------- Projekt sichern ----------
       In der Datei steht nur, was wo auf der Zeitleiste liegt. Eigene Videos öffnet man beim nächsten Mal noch einmal dazu, der
       Schneidetisch erkennt sie an Name, Größe und Länge. */
    const filmname = () =>
      (w.film.text[0]?.t || "Mein Film")
        .replace(/[^\p{L}\p{N} _.-]+/gu, " ")
        .trim()
        .slice(0, 50) || "Mein Film";
    function sichere() {
      if (!w.film.bild.length) return W.melde("Noch liegt nichts auf der Zeitleiste.");
      const dateien = {};
      for (const e of [...w.film.bild, ...w.film.ueber])
        if (alle[e.klip]?.datei) dateien[e.klip] = { ...alle[e.klip].datei, dauer: alle[e.klip].dauer };
      FILM.lade(
        new Blob([JSON.stringify({ art: "schneidetisch", v: 1, film: w.film, dateien })], {
          type: "application/json",
        }),
        `${filmname()} Projekt.json`,
      );
      W.melde(
        `<b>Gesichert.</b> In der Datei steht dein Schnitt${Object.keys(dateien).length ? ", aber nicht deine Videos. Heb sie gut auf und öffne sie beim nächsten Mal dazu." : "."}`,
        "ja",
      );
    }
    let wartet = null; // geöffnetes Projekt, dem vielleicht noch Videos fehlen
    async function oeffne(f) {
      try {
        const o = JSON.parse(await f.text());
        if (o.art != "schneidetisch" || !Array.isArray(o.film?.bild)) throw new Error("kein Projekt");
        wartet = o;
      } catch (e) {
        return W.melde(
          "Das ist kein Projekt vom Schneidetisch. Gesucht ist eine Datei, die mit „Projekt.json“ endet.",
          "nein",
        );
      }
      baueAuf();
    }
    const dieselbe = (K, f) =>
      K.datei &&
      (K.datei.groesse == f.groesse ||
        (K.datei.name == f.name && Math.abs(K.dauer - f.dauer) < 0.3) ||
        (!K.img && Math.abs(K.dauer - f.dauer) < 0.02));
    function baueAuf() {
      if (!wartet) return;
      const wo = {};
      const fehlt = [];
      for (const [k, f] of Object.entries(wartet.dateien || {})) {
        const da = Object.keys(alle).find(x => dieselbe(alle[x], f) && !Object.values(wo).includes(x));
        if (da) wo[k] = da;
        else fehlt.push(String(f.name));
      }
      if (fehlt.length)
        return W.melde(
          `Fast fertig. Öffne noch ${fehlt.length > 1 ? "diese Dateien" : "diese Datei"} über „Eigene Videos und Bilder“: <b>${fehlt.slice(0, 8).map(esc).join(", ")}${fehlt.length > 8 ? " …" : ""}</b>`,
        );
      // Nur übernehmen, was der Schneidetisch kennt
      const gibt = (L, k) => Object.hasOwn(L, String(k));
      const klip = k => (gibt(wo, k) ? wo[k] : gibt(KLIPPS, k) ? k : "");
      const zahl = (v, a, b, sonst) => (Number.isFinite(v) ? KI.klemme(v, a, b) : sonst);
      const teil = e => {
        const k = klip(e.klip);
        const von = zahl(e.von, 0, alle[k].dauer - KURZ, 0);
        return { id: nr++, klip: k, von, bis: zahl(e.bis, von + KURZ, alle[k].dauer, alle[k].dauer) };
      };
      const F = wartet.film;
      wartet = null;
      halt();
      merkeAlt();
      w.film.bild = F.bild
        .filter(e => klip(e.klip))
        .map(e => ({
          ...teil(e),
          blende: gibt(BLENDEN, e.blende) ? e.blende : "",
          filter: gibt(FILTER, e.filter) ? e.filter : "",
          stumm: !!e.stumm,
        }));
      const ende_ = ende();
      const spanne = e => {
        const ab = zahl(e.ab, 0, Math.max(0, ende_ - 0.3), 0);
        return { ab, bis: zahl(e.bis, ab + 0.3, Math.max(ab + 0.3, ende_), ab + 3) };
      };
      w.film.text = (F.text || []).map(e => ({
        id: nr++,
        t: String(e.t).slice(0, 300),
        art: ["titel", "unten", "abspann"].includes(e.art) ? e.art : "unten",
        ...spanne(e),
      }));
      w.film.ueber = (F.ueber || [])
        .filter(e => klip(e.klip))
        .map(e => ({
          id: nr++,
          klip: klip(e.klip),
          von: zahl(e.von, 0, alle[klip(e.klip)].dauer, 0),
          ecke: /^[ou][lr]$/.test(e.ecke) ? e.ecke : "or",
          stumm: !!e.stumm,
          ...spanne(e),
        }));
      w.film.musik = gibt(MUSIK, F.musik?.name)
        ? { name: F.musik.name, db: zahl(F.musik.db, -30, 0, -12) }
        : null;
      w.wahl = null;
      w.T = 0;
      for (const e of w.film.bild) holKlang(e.klip);
      if (w.film.musik) holKlang("musik-" + w.film.musik.name);
      regal();
      nach();
      W.melde("<b>Alles wieder da.</b> Es geht genau dort weiter, wo du aufgehört hast.", "ja");
    }
    // Länge und acht kleine Bilder aus einer Videodatei
    const videodaten = url =>
      new Promise((ja, nein) => {
        const v = document.createElement("video");
        Object.assign(v, { muted: true, playsInline: true, preload: "auto" });
        const frist = setTimeout(() => nein(new Error("dauert zu lange")), 15000);
        v.onerror = () => nein(new Error("unlesbar"));
        v.onloadeddata = async () => {
          // Manche Aufnahmen verraten ihre Länge erst, wenn man ans Ende springt
          const spring = t => new Promise(r => ((v.onseeked = r), (v.currentTime = t)));
          if (!Number.isFinite(v.duration)) {
            await spring(1e7);
            await new Promise(r => setTimeout(r, 50));
          }
          const dauer = Math.min(600, Number.isFinite(v.duration) ? v.duration : v.currentTime);
          const stills = [];
          for (let i = 0; i < 8; i++) {
            await spring(((i + 0.3) * dauer) / 8);
            const e = document.createElement("canvas");
            [e.width, e.height] = [128, 72];
            klippbild(e.getContext("2d"), 128, 72, { video: v }, 0);
            stills.push(e);
          }
          clearTimeout(frist);
          ja({ dauer, stills });
        };
        v.src = url;
      });

    /* ---------- Export: Der Film läuft einmal durch und wird dabei aufgenommen ---------- */
    async function exportiere() {
      if (w.rendert || !ende()) return;
      const art = [
        "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
        "video/mp4",
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm",
      ].find(a => globalThis.MediaRecorder?.isTypeSupported?.(a));
      const e = document.createElement("canvas");
      const H = +q('[data-e="h"]').value;
      const fps = +q('[data-e="fps"]').value;
      [e.width, e.height] = [(H * 16) / 9, H];
      if (!art || !e.captureStream)
        return W.melde(
          "Dieser Browser kann keine Filme bauen. Nimm Chrome, Edge, Firefox oder einen neueren Safari.",
          "nein",
        );
      halt();
      await klangAlle();
      w.rendert = true;
      const A = KLANG.buehne();
      const ziel = A.createMediaStreamDestination();
      const y = e.getContext("2d");
      const strom = new MediaStream([
        ...e.captureStream(fps).getVideoTracks(),
        ...ziel.stream.getAudioTracks(),
      ]);
      const R = new MediaRecorder(strom, {
        mimeType: art,
        videoBitsPerSecond: { 360: 1.5e6, 720: 5e6, 1080: 9e6 }[H],
      });
      const teile = [];
      R.ondataavailable = z => z.data.size && teile.push(z.data);
      const fertig = new Promise(r => (R.onstop = r));
      const balken = q(".ki-kopf progress");
      balken.hidden = false;
      q('[data-tat="bauen"]').disabled = true;
      const streifen = q('[data-e="streifen"]').checked;
      filmbild(y, e.width, e.height, w.film, 0, hol, streifen);
      R.start(500);
      const t0 = A.currentTime + 0.12;
      const knoten = toene(0, t0, ziel);
      let zuletzt = -1;
      await new Promise(r => {
        const schritt = () => {
          const T = A.currentTime - t0;
          if (T >= ende() || !raum.isConnected) return r();
          if (T - zuletzt >= 1 / fps - 0.004) {
            zuletzt = T;
            stelleVideos(Math.max(0, T), true);
            filmbild(y, e.width, e.height, w.film, Math.max(0, T), hol, streifen);
            balken.value = T / ende();
          }
          requestAnimationFrame(schritt);
        };
        schritt();
      });
      R.stop();
      await fertig;
      knoten.forEach(k => {
        try {
          k.stop();
          k.disconnect?.();
        } catch (z) {
          // schon zu Ende
        }
      });
      stelleVideos(w.T, false);
      const blob = new Blob(teile, { type: art.split(";")[0] });
      const endung = art.startsWith("video/mp4") ? "mp4" : "webm";
      w.rendert = false;
      w.exportiert = { art: endung, groesse: blob.size, hoehe: H, fps, dauer: ende() };
      balken.hidden = true;
      q('[data-tat="bauen"]').disabled = false;
      q(".sn-datei-info").textContent = `Fertig: ${FILM.megabyte(blob.size)}, ${endung.toUpperCase()}`;
      if (!d.still) FILM.lade(blob, `${filmname()}.${endung}`);
      w.blob = blob;
      neu = true;
      W.pruefe();
    }

    /* ---------- Filmanalyse ---------- */
    const schnitte = () =>
      plan(w.film.bild)
        .slice(1)
        .map(e => e.ab);
    function marke() {
      if (!P) return W.melde("Drück erst auf „Abspielen“.", "");
      const s = schnitte();
      const i = s.findIndex((t, j) => w.T > t - 0.12 && w.T < t + 0.95 && !w.marken.includes(j));
      if (i >= 0) {
        w.marken.push(i);
        w.treffer = w.marken.length;
        w.blitz = performance.now() + 220;
      } else w.daneben++;
      stand();
      W.pruefe();
    }
    const stand = () => {
      const s = q(".sn-stand");
      if (s) s.innerHTML = `<mark>${w.treffer}</mark> gefunden${w.daneben ? `, ${w.daneben} daneben` : ""}`;
    };
    function fertigAnalyse() {
      if (kino) return;
      const s = schnitte();
      tisch.hidden = false;
      zeige();
      W.melde(
        w.treffer >= s.length
          ? `<b>Alle ${s.length} Schnitte gefunden!</b> Unten siehst du jetzt die Zeitleiste des Films.`
          : `Du hast ${w.treffer} von ${s.length} Schnitten erwischt. Unten siehst du, wo sie waren. Lass den Film noch einmal laufen.`,
        w.treffer >= s.length ? "ja" : "",
      );
      protokolliere();
    }
    function protokolliere() {
      const r = q(".sn-protokoll");
      if (!r || !r.hidden) return;
      r.hidden = false;
      const WAHL = ["Weit", "Totale", "Halbtotale", "Halbnah", "Nah", "Groß", "Detail"];
      r.innerHTML = `<table><thead><tr><th>Einstellung</th><th>Größe</th></tr></thead><tbody>${d.protokoll
        .map(
          ([k], i) =>
            `<tr><td></td><td><span>${esc(alle[k].name)}</span><select data-p="${i}" aria-label="Einstellungsgröße von ${esc(alle[k].name)}"><option value="">wählen …</option>${WAHL.map(g => `<option${w.protokoll[i] == g ? " selected" : ""}>${g}</option>`).join("")}</select></td></tr>`,
        )
        .join("")}</tbody></table>`;
      r.querySelectorAll("tr td:first-child").forEach((z, i) =>
        z.append(
          klein(
            d.protokoll[i][0],
            (KLIPPS[d.protokoll[i][0]].nutz[0] + KLIPPS[d.protokoll[i][0]].nutz[1]) / 2,
          ),
        ),
      );
      r.querySelectorAll("select").forEach(
        (s, i) => w.protokoll[i] && s.classList.add(w.protokoll[i] == d.protokoll[i][1] ? "ja" : "nein"),
      );
    }
    if (analyse)
      raum.closest(".ki").addEventListener("keydown", e => {
        if (e.key != " " || e.target.matches("select, input, button")) return;
        e.preventDefault();
        marke();
      });

    /* ---------- Auskünfte für die Aufträge ---------- */
    const sichtbar = (k, a, b) =>
      w.film.bild
        .filter(e => e.klip == k)
        .reduce((s, e) => s + Math.max(0, Math.min(b, e.bis) - Math.max(a, e.von)), 0);
    Object.assign(w, {
      gesamt: ende,
      plan: () => plan(w.film.bild),
      reihe: () => w.film.bild.map(e => e.klip).filter((k, i, L) => k != L[i - 1]),
      muell(was) {
        return Object.values(KLIPPS).reduce(
          (s, K) =>
            s +
            K.muell.reduce(
              (z, [a, b, n]) => z + (!was || n == was ? sichtbar(K.kuerzel, a + 0.12, b - 0.12) : 0),
              0,
            ),
          0,
        );
      },
      nutz(k) {
        const K = KLIPPS[k];
        const M = K.muell.reduce(
          (s, [a, b]) => s + Math.max(0, Math.min(b, K.nutz[1]) - Math.max(a, K.nutz[0])),
          0,
        );
        const da =
          sichtbar(k, ...K.nutz) -
          K.muell.reduce((s, [a, b]) => s + sichtbar(k, Math.max(a, K.nutz[0]), Math.min(b, K.nutz[1])), 0);
        return da / (K.nutz[1] - K.nutz[0] - M);
      },
      uebergang(a, b) {
        const L = w.film.bild;
        const i = L.findIndex((e, j) => j && e.klip == b && L[j - 1].klip == a);
        return i < 0 ? "" : BLENDEN[L[i].blende][0];
      },
      hat: k => w.film.bild.some(e => e.klip == k),
      genug: () => d.protokoll.filter(([, g], i) => w.protokoll[i] == g).length,
      dazu,
      alsOverlay,
      tu(t) {
        TUN[t]();
        nach();
      },
      // Für Lösung und Test
      setzeFilm(f) {
        merkeAlt();
        if (f.bild) w.film.bild = f.bild.map(eintrag);
        if (f.text) w.film.text = f.text.map(t => ({ id: nr++, ...t }));
        if (f.ueber) w.film.ueber = f.ueber.map(t => ({ id: nr++, ecke: "or", von: 0, ...t }));
        if (f.musik !== undefined) w.film.musik = f.musik;
        w.T = 0;
        nach();
      },
      waehle(art, i) {
        w.wahl = { art, id: w.film[art == "blende" ? "bild" : art][i].id };
        nach();
      },
      geh(T) {
        w.T = T;
        nach();
      },
      loeseAnalyse() {
        w.marken = schnitte().map((_, i) => i);
        w.treffer = w.marken.length;
        w.gesehen = true;
        d.protokoll?.forEach(([, g], i) => (w.protokoll[i] = g));
        stand();
        fertigAnalyse();
        W.melde("");
        W.pruefe();
      },
      eigene,
      sichere,
      oeffne,
      exportiere,
      spiele,
      stand: () => ({
        film: JSON.parse(JSON.stringify(w.film)),
        gesehen: w.gesehen,
        marken: w.marken,
        treffer: w.treffer,
        daneben: w.daneben,
        protokoll: w.protokoll,
        exportiert: w.exportiert,
      }),
      setze(s) {
        Object.assign(w, s);
        // Eigene Dateien sind nach dem Blättern nicht mehr da
        for (const k of ["bild", "ueber"]) w.film[k] = w.film[k].filter(e => alle[e.klip]);
        nr = Math.max(nr, ...[...w.film.bild, ...w.film.text, ...w.film.ueber].map(e => e.id + 1));
        if (analyse) {
          stand();
          if (w.gesehen && !kino) {
            tisch.hidden = false;
            protokolliere();
          }
        }
        nach();
      },
    });
    regal();
    if (analyse) stand();
    zeige();
    if (typeof ResizeObserver != "undefined")
      new ResizeObserver(() => raum.isConnected && zeichneTisch()).observe(tisch);
    w.film.bild.forEach(e => holKlang(e.klip));
    return w;
  }
}

/* Filmstudio: das Tonstudio von Mick Rofon.

   daten: {
     modus: "spur"        eine Aufnahme als Wellenform: markieren, schneiden, filtern, mischen
            "aussteuern"  Mick dreht am Regler: Der Pegel der Aufnahme soll im grünen Bereich bleiben
            "pegel"       dasselbe mit der eigenen Stimme am Mikrofon
     datei: "ansage"      Aufnahme aus medien/film, Zeiten der Wörter in klangdaten.js. Ohne datei beginnt man mit dem Mikrofon
     werkzeuge: ["schneiden", "stumm", "laut", "blenden", "filter", "musik", "aufnahme", "speichern"]
     text: false          Wörter unter der Wellenform nicht zeigen
     sprich: "…"          Text zum Vorlesen bei „pegel“ und „aufnahme“, | trennt die Zeilen
     musik: "swing"       Musik, die schon dabei ist
   }
   Zustand in "spur": w.weg("aeh")     alles mit dieser Art ist herausgeschnitten oder stumm
                      w.heil()         kein anderes Wort ist angeschnitten
                      w.dauer()        Länge in Sekunden, w.original: Länge am Anfang
                      w.st             { stuecke, ein, aus, filter, musik }, Aufbau siehe unten
                      w.unterschied()  Abstand zwischen laut und leise gesprochenen Wörtern in dB
                      w.abstand()      so viel lauter ist die Stimme als die Musik, in dB
                      w.eigene         es gibt eine eigene Aufnahme
   Zustand in "pegel" und "aussteuern": w.anteil (0 bis 1 im grünen Bereich), w.fertig */
{
  const R = TONWERK.RATE;
  const MUSIK = {
    swing: ["Tümpel-Swing", "fröhlich"],
    nebel: ["Nebel im Schilf", "spannend"],
    seerose: ["Seerose", "ruhig"],
    nachricht: ["Tagesquak", "Nachrichten"],
    hopser: ["Hopserlauf", "Verfolgung"],
    abspann: ["Abspann", "feierlich"],
  };
  const FARBE = { aeh: "#f0a81c", stoer: "#d3261b", leise: "#8a4fc4" };
  const GRUEN = [-18, -6]; // dB

  /* ---------- Rechnen: Aus Quelle und Einstellungen wird der fertige Ton ----------
     stuecke: [{ von, bis, db, stumm }] Ausschnitte der Quelle in Sekunden, sie liegen lückenlos hintereinander */
  const laenge = S => S.reduce((s, x) => s + x.bis - x.von, 0);
  // [a, b] in der fertigen Spur wird zu Ausschnitten, f ändert jeden davon oder gibt null zurück (herausschneiden)
  function aendere(S, a, b, f) {
    let t = 0;
    return S.flatMap(s => {
      const d = s.bis - s.von;
      const [x, y] = [Math.max(0, a - t), Math.min(d, b - t)];
      t += d;
      if (y - x < 0.002) return [s];
      const M = { ...s, von: s.von + x, bis: s.von + y };
      return [{ ...s, bis: s.von + x }, f(M), { ...s, von: s.von + y }].filter(
        z => z && z.bis - z.von > 0.004,
      );
    });
  }
  function rendern(y, st) {
    const q = st.filter ? TONWERK.filter(y, st.filter) : y;
    const z = new Float32Array(Math.round(laenge(st.stuecke) * R));
    const weich = Math.round(0.004 * R); // gegen Knackser an den Schnitten
    let o = 0;
    for (const s of st.stuecke) {
      const a = Math.round(s.von * R);
      const n = Math.min(Math.round((s.bis - s.von) * R), z.length - o, y.length - a);
      const g = s.stumm ? 0 : TONWERK.ausDb(s.db || 0);
      for (let i = 0; i < n; i++) z[o + i] = q[a + i] * g * Math.min(1, i / weich, (n - i) / weich);
      o += n;
    }
    const [ein, aus] = [(st.ein || 0) * R, (st.aus || 0) * R];
    for (let i = 0; i < ein && i < z.length; i++) z[i] *= i / ein;
    for (let i = 0; i < aus && i < z.length; i++) z[z.length - 1 - i] *= i / aus;
    return z;
  }
  // Musik unter die Stimme legen. Mit ducken wird sie leiser, solange jemand spricht
  function mische(stimme, musik, m) {
    const g = TONWERK.ausDb(m.db);
    const n = stimme.length + Math.round((m.nach || 0) * R);
    const ende = (m.aus || 0) * R;
    const K = musik.map(() => new Float32Array(n));
    let zu = 1;
    let h = 0;
    for (let i = 0; i < n; i++) {
      const s = stimme[i] || 0;
      h = Math.max(Math.abs(s), h * 0.99994);
      const ziel = m.ducken && h > 0.03 ? 0.25 : 1;
      zu += (ziel - zu) * (ziel < zu ? 0.0006 : 0.00006);
      const f = ende && i > n - ende ? (n - i) / ende : 1;
      K.forEach(
        (k, j) => (k[i] = Math.max(-1, Math.min(1, s + (musik[j][i % musik[j].length] || 0) * g * zu * f))),
      );
    }
    return K;
  }
  KI.Ton = { laenge, aendere, rendern, mische, MUSIK, GRUEN };

  const TITEL = { spur: "Tonspur", aussteuern: "Aussteuern", pegel: "Pegeltaucher" };

  KI.PROGRAMME.ton = {
    name: "Tonstudio",
    bau: (raum, d, W) => ((d.modus || "spur") == "spur" ? spur(raum, d, W) : pegel(raum, d, W)),
  };

  /* ================= Die Tonspur ================= */
  function spur(raum, d, W) {
    const kann = k => (d.werkzeuge || []).includes(k);
    const q = x => raum.querySelector(x);
    const leer = () => ({
      stuecke: [],
      ein: 0,
      aus: 0,
      filter: null,
      musik: d.musik ? { name: d.musik, db: -8, ducken: false, aus: 0, nach: 0 } : null,
    });
    const w = {
      st: leer(),
      y: null,
      worte: [],
      original: 0,
      eigene: false,
      aus: null,
      kopf: 0,
      zurueck: [],
      gehoert: false,
    };
    let musik = null; // die geladene Musik
    let fertig = null; // der fertige Ton zum Abspielen: Kanäle
    let E = null; // die Stimme nach allen Schnitten
    let P = null; // läuft gerade
    let zoom = 1;
    let fenster = 0; // Anfang des sichtbaren Ausschnitts
    let neu = true;

    raum.innerHTML = `${W.kopf(`<b>${d.titel || TITEL.spur}</b><span class="ft-laenge"></span>${kann("speichern") ? `<span class="ki-luft"></span><span class="ft-groesse"></span>${FILM.knopf("speichern", "laden", "Als WAV speichern")}` : ""}`)}
      <div class="ft${kann("filter") && (kann("blenden") || kann("musik")) ? " voll" : ""}">
        ${kann("aufnahme") ? `<div class="ft-auf">${FILM.knopf("auf", "mikro", "Aufnehmen", "ki-haupt ft-rot")}<label class="ft-datei">${FILM.symbol("ordner")}<span>Tondatei öffnen</span><input type="file" accept="audio/*,.m4a,.mp3,.wav"></label><span class="ft-messer" hidden><i></i></span>${d.sprich ? `<p class="ft-sprich">${d.sprich.replace(/\|/g, "<br>")}</p>` : ""}</div>` : ""}
        <div class="ft-welle"><canvas tabindex="0" role="application" aria-label="Wellenform. Ziehen markiert einen Bereich, die Pfeiltasten verschieben den Abspielkopf, mit Umschalt markieren sie."></canvas><p class="ft-leer">Hier erscheint deine Aufnahme.</p></div>
        <div class="ft-leiste">${FILM.knopf("spiel", "spiel", "Abspielen", "ki-haupt")}${FILM.knopf("auswahl", "spiel", "Nur Auswahl")}${FILM.knopf("zurueck", "zurueck", "Rückgängig")}<span class="ki-luft"></span><label class="ft-zoom"><span>Lupe</span><input type="range" min="1" max="8" step="0.1" value="1"></label><label class="ft-schieb" hidden><span>Ausschnitt</span><input type="range" min="0" max="1" step="0.001" value="0"></label></div>
        <div class="ft-leiste ft-tun">${kann("schneiden") ? FILM.knopf("schneiden", "schere", "Herausschneiden") : ""}${kann("stumm") ? FILM.knopf("stumm", "ton", "Stumm") : ""}${kann("laut") ? FILM.knopf("lauter", "", "Lauter") + FILM.knopf("leiser", "", "Leiser") : ""}${kann("schneiden") || kann("stumm") || kann("laut") ? '<em class="ft-hinweis"></em>' : ""}</div>
        ${kann("filter") ? `<div class="ft-filter"><canvas role="img" aria-label="So laut sind die tiefen, mittleren und hohen Töne"></canvas><div><label><span>Hochpass<small> (nimmt tiefe Töne weg)</small>: <b data-f="hoch"></b></span><input type="range" data-r="hoch" min="0" max="1" step="0.005"></label><label><span>Tiefpass<small> (nimmt hohe Töne weg)</small>: <b data-f="tief"></b></span><input type="range" data-r="tief" min="0" max="1" step="0.005"></label></div></div>` : ""}
        ${
          kann("blenden") || kann("musik")
            ? `<div class="ft-misch">${
                kann("musik")
                  ? `<label><span>Musik</span><select data-m="name"><option value="">keine</option>${Object.entries(
                      MUSIK,
                    )
                      .map(([k, [n, a]]) => `<option value="${k}">${n} (${a})</option>`)
                      .join(
                        "",
                      )}</select></label><label><span>Lautstärke der Musik: <b data-f="db"></b></span><input type="range" data-m="db" min="-40" max="0" step="1"></label><label class="ft-haken"><input type="checkbox" data-m="ducken"> leiser, wenn jemand spricht</label>`
                  : ""
              }${kann("blenden") ? '<label><span>Einblenden: <b data-f="ein"></b></span><input type="range" data-b="ein" min="0" max="3" step="0.1"></label><label><span>Ausblenden: <b data-f="aus"></b></span><input type="range" data-b="aus" min="0" max="3" step="0.1"></label>' : ""}</div>`
            : ""
        }
      </div>`;

    const c = q(".ft-welle canvas");
    const x = c.getContext("2d");
    const FC = q(".ft-filter canvas");
    const dauer = () => laenge(w.st.stuecke);
    const sicht = () => dauer() / zoom;

    /* ---------- Rechnen ---------- */
    let uhr = 0;
    function rechne() {
      if (!w.y) return;
      E = rendern(w.y, { ...w.st, ein: w.st.musik ? 0 : w.st.ein, aus: w.st.musik ? 0 : w.st.aus });
      fertig = [E];
      if (w.st.musik && musik?.name == w.st.musik.name)
        fertig = mische(E, musik.y, { ...w.st.musik, aus: w.st.aus, nach: w.st.aus ? 1.5 : 0 });
      w.kopf = Math.min(w.kopf, dauer());
      neu = true;
    }
    const spaeter = () => {
      clearTimeout(uhr);
      uhr = setTimeout(() => {
        rechne();
        anzeige();
        W.pruefe();
      }, 120);
    };
    const holMusik = () => {
      const n = w.st.musik?.name;
      if (!n || musik?.name == n) return;
      TONWERK.hole("musik-" + n)
        .then(t => {
          musik = { name: n, y: t.y, pegel: TONWERK.pegel(t.y[0]).mittel };
          rechne();
          anzeige();
          W.pruefe();
        })
        .catch(() => W.melde("Die Musik konnte nicht geladen werden.", "nein"));
    };
    function nimm(y, worte, eigene) {
      P?.stopp();
      Object.assign(w, { y, worte, eigene, original: y.length / R, kopf: 0, aus: null, zurueck: [] });
      w.st = { ...w.st, stuecke: [{ von: 0, bis: y.length / R }] };
      zoom = 1;
      fenster = 0;
      spek = null;
      q(".ft-leer").hidden = true;
      rechne();
      anzeige();
      W.pruefe();
    }

    /* ---------- Wellenform malen ---------- */
    const FUSS = 30; // Platz für die Wörter
    const ort = t => ((t - fenster) / sicht()) * c.width;
    const zeitBei = px => fenster + (px / c.width) * sicht();
    function welle() {
      FILM.passe(c, 1800);
      const [b, h] = [c.width, c.height];
      const s = h / Math.max(1, c.clientHeight);
      const fuss = d.text === false ? 0 : FUSS * s;
      const H = h - fuss;
      x.fillStyle = "#102a36";
      x.fillRect(0, 0, b, h);
      if (!E) return;
      // Der grüne Bereich und das Ende der Skala
      for (const v of [-1, 1]) {
        const [u, o] = GRUEN.map(g => H / 2 - v * TONWERK.ausDb(g) * (H / 2));
        x.fillStyle = "rgba(58,160,30,.17)";
        x.fillRect(0, Math.min(u, o), b, Math.abs(u - o));
      }
      if (w.aus) {
        x.fillStyle = "rgba(255,210,31,.3)";
        x.fillRect(ort(w.aus[0]), 0, ort(w.aus[1]) - ort(w.aus[0]), H);
      }
      const zeig = fertig.length > 1 || fertig[0] != E ? TONWERK.mono(fertig) : null;
      const male = (y, f) => {
        const Z = TONWERK.zacken(y, b, fenster * R, Math.min(y.length, (fenster + sicht()) * R));
        const teil = Math.min(1, (y.length / R - fenster) / sicht());
        x.fillStyle = f;
        for (let i = 0; i < b; i++) {
          const k = i * 2;
          const [u, o] = [Z[k], Z[k + 1]];
          const laut = Math.max(-u, o) >= 0.995;
          if (laut) x.fillStyle = "#ff5b4a";
          x.fillRect(i * teil, H / 2 - o * (H / 2), Math.max(1, teil), Math.max(1.2 * s, (o - u) * (H / 2)));
          if (laut) x.fillStyle = f;
        }
      };
      if (zeig) male(zeig, "#6f93a3");
      male(E, "#8fe0ff");
      // Schnittstellen
      let t = 0;
      x.strokeStyle = "#ffd21f";
      x.lineWidth = 1.5 * s;
      x.setLineDash([4 * s, 4 * s]);
      for (const k of w.st.stuecke.slice(0, -1)) {
        t += k.bis - k.von;
        x.beginPath();
        x.moveTo(ort(t), 0);
        x.lineTo(ort(t), H);
        x.stroke();
      }
      x.setLineDash([]);
      // Sekunden
      x.fillStyle = "#b9d3de";
      x.font = `600 ${11 * s}px Poppins, sans-serif`;
      x.textBaseline = "top";
      const schritt = [0.2, 0.5, 1, 2, 5, 10, 20].find(k => (k / sicht()) * c.clientWidth > 44) || 30;
      for (let i = Math.ceil(fenster / schritt); i * schritt < fenster + sicht(); i++) {
        const X = ort(i * schritt);
        x.fillRect(X, 0, s, 5 * s);
        x.fillText((i * schritt).toLocaleString("de-DE", { maximumFractionDigits: 1 }), X + 3 * s, 2 * s);
      }
      // Wörter
      if (fuss) {
        x.fillStyle = "#e9f2f7";
        x.fillRect(0, H, b, fuss);
        x.textBaseline = "middle";
        x.font = `600 ${13 * s}px Poppins, sans-serif`;
        for (const [o, a, e, anteil, stumm] of lage()) {
          if (anteil < 0.06) continue;
          const [X, Y] = [ort(a), ort(e)];
          x.globalAlpha = stumm ? 0.3 : 1;
          x.fillStyle = FARBE[o.art] || "#1d7ca1";
          x.beginPath();
          x.roundRect
            ? x.roundRect(X, H + 4 * s, Y - X, fuss - 8 * s, 5 * s)
            : x.rect(X, H + 4 * s, Y - X, fuss - 8 * s);
          x.fill();
          x.save();
          x.clip();
          x.fillStyle = o.art == "aeh" ? "#11181b" : "#fff";
          x.textAlign = "center";
          // Lange Wörter in schmalen Kästchen etwas kleiner schreiben
          const k = Math.max(0.68, Math.min(1, (Y - X - 6 * s) / Math.max(1, x.measureText(o.t).width)));
          x.font = `600 ${13 * s * k}px Poppins, sans-serif`;
          x.fillText(anteil > 0.9 ? o.t : o.t.slice(0, 3) + "…", (X + Y) / 2, H + fuss / 2 + s);
          x.restore();
          x.globalAlpha = 1;
        }
        x.textAlign = "left";
      }
      // Auswahl mit Griffen und der Abspielkopf
      const linie = (t_, f, dick) => {
        x.fillStyle = f;
        x.fillRect(ort(t_) - (dick * s) / 2, 0, dick * s, H);
      };
      if (w.aus)
        w.aus.forEach((t_, i) => {
          linie(t_, "#ffd21f", 2.5);
          x.beginPath();
          x.arc(ort(t_) + (i ? -1 : 1) * 0, H / 2, 8 * s, 0, 7);
          x.fillStyle = "#ffd21f";
          x.fill();
          x.strokeStyle = "#11181b";
          x.lineWidth = 2 * s;
          x.stroke();
        });
      linie(w.kopf, "#ffffff", 2);
    }
    // Wo liegt jedes Wort in der fertigen Spur? [Wort, von, bis, Anteil, stumm]
    function lage() {
      const L = [];
      let t = 0;
      for (const s of w.st.stuecke) {
        for (const o of w.worte) {
          const [a, b] = [Math.max(o.von, s.von), Math.min(o.bis, s.bis)];
          if (b > a) L.push([o, t + a - s.von, t + b - s.von, (b - a) / (o.bis - o.von), !!s.stumm]);
        }
        t += s.bis - s.von;
      }
      return L;
    }
    const rest = o => lage().reduce((s, [p, , , a, stumm]) => s + (p == o && !stumm ? a : 0), 0);

    /* ---------- Filter: Bild der tiefen und hohen Töne ---------- */
    let spek = null;
    const BAND = Array.from({ length: 60 }, (_, i) => [40 * 2 ** (i * 0.144), 40 * 2 ** ((i + 1) * 0.144)]);
    const hzOrt = f => Math.log2(f / 40) / (60 * 0.144);
    const hzAus = p => 40 * 2 ** (p * 60 * 0.144);
    function filterbild() {
      if (!FC || !w.y) return;
      FILM.passe(FC, 900);
      const g = FC.getContext("2d");
      const [b, h] = [FC.width, FC.height];
      const s = h / Math.max(1, FC.clientHeight);
      spek = spek || TONWERK.spektrum(w.y, BAND);
      const F = w.st.filter || {};
      g.fillStyle = "#102a36";
      g.fillRect(0, 0, b, h);
      const max = Math.max(...spek);
      spek.forEach((p, i) => {
        const f = Math.sqrt(BAND[i][0] * BAND[i][1]);
        const H = v => Math.max(0, Math.min(1, (v - max + 58) / 60)) * (h - 20 * s);
        const nach = p + TONWERK.zuDb(TONWERK.durchlass(f, F));
        g.fillStyle = "#35525f";
        g.fillRect((i * b) / 60 + 1, h - 18 * s - H(p), b / 60 - 2, H(p));
        g.fillStyle = "#8fe0ff";
        g.fillRect((i * b) / 60 + 1, h - 18 * s - H(nach), b / 60 - 2, H(nach));
      });
      g.fillStyle = "rgba(211,38,27,.28)";
      if (F.hoch) g.fillRect(0, 0, hzOrt(F.hoch) * b, h - 18 * s);
      if (F.tief) g.fillRect(hzOrt(F.tief) * b, 0, b, h - 18 * s);
      g.fillStyle = "#e9f2f7";
      g.font = `600 ${11 * s}px Poppins, sans-serif`;
      g.textBaseline = "bottom";
      for (const f of [50, 100, 200, 500, 1000, 2000, 5000]) g.fillText(f, hzOrt(f) * b, h - 2 * s);
      g.fillText("Hertz", b - g.measureText("Hertz").width - 3 * s, h - 2 * s);
    }

    /* ---------- Anzeige ---------- */
    const hertz = f => Math.round(f).toLocaleString("de-DE") + "\u00a0Hz";
    function anzeige() {
      const da = !!w.y;
      q(".ft-laenge").textContent = da
        ? FILM.sekunden(dauer()) +
          (Math.abs(dauer() - w.original) > 0.01 ? ` (vorher ${FILM.sekunden(w.original)})` : "")
        : "";
      raum.querySelectorAll("[data-tat]").forEach(k => {
        const t = k.dataset.tat;
        if (t == "auf") return;
        k.disabled =
          !da ||
          (["schneiden", "stumm", "lauter", "leiser", "auswahl"].includes(t) && !w.aus) ||
          (t == "zurueck" && !w.zurueck.length);
      });
      const hin = q(".ft-hinweis");
      if (hin)
        hin.textContent = !da
          ? ""
          : w.aus
            ? `Markiert: ${FILM.sekunden(w.aus[1] - w.aus[0])}`
            : "Zieh über die Wellenform, um etwas zu markieren.";
      q(".ft-schieb").hidden = zoom < 1.05;
      const F = w.st.filter || {};
      raum.querySelectorAll("[data-f]").forEach(e => {
        const k = e.dataset.f;
        const m = w.st.musik;
        e.textContent = {
          hoch: F.hoch ? "unter " + hertz(F.hoch) : "aus",
          tief: F.tief ? "über " + hertz(F.tief) : "aus",
          ein: FILM.sekunden(w.st.ein),
          aus: FILM.sekunden(w.st.aus),
          db: m ? `${m.db}\u00a0dB`.replace("-", "−") : "",
        }[k];
      });
      raum.querySelectorAll("[data-r]").forEach(r => {
        const k = r.dataset.r;
        r.value = k == "hoch" ? (F.hoch ? hzOrt(F.hoch) : 0) : F.tief ? hzOrt(F.tief) : 1;
      });
      raum.querySelectorAll("[data-b]").forEach(r => (r.value = w.st[r.dataset.b]));
      raum.querySelectorAll("[data-m]").forEach(r => {
        const m = w.st.musik;
        if (r.dataset.m == "name") r.value = m?.name || "";
        else if (r.dataset.m == "db") [r.value, r.disabled] = [m ? m.db : -8, !m];
        else [r.checked, r.disabled] = [!!m?.ducken, !m];
      });
      const g = q(".ft-groesse");
      if (g)
        g.textContent = fertig
          ? `${FILM.megabyte(44 + fertig[0].length * 2 * fertig.length)}, ${fertig.length > 1 ? "Stereo" : "Mono"}`
          : "";
      filterbild();
      neu = true;
    }
    const knopfText = (k, t, sym) => {
      const e = q(`[data-tat="${k}"]`);
      e.innerHTML = `${FILM.symbol(sym)}<span>${t}</span>`;
    };
    W.takt(() => {
      if (P) {
        w.kopf = Math.min(P.ort(), dauer());
        // Der Ausschnitt wandert mit
        if (zoom > 1 && (w.kopf > fenster + sicht() * 0.95 || w.kopf < fenster))
          fenster = KI.klemme(w.kopf - sicht() * 0.1, 0, dauer() - sicht());
        neu = true;
      }
      if (!neu && c.width == Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1))) return;
      neu = false;
      welle();
    });

    /* ---------- Tun ---------- */
    const merkeAlt = () => {
      w.zurueck.push(KI.kopie(w.st));
      if (w.zurueck.length > 40) w.zurueck.shift();
    };
    const spiele = (a, b) => {
      if (P) {
        P.stopp();
        return;
      }
      if (!fertig) return;
      w.gehoert = true;
      const teil = b ? fertig.map(k => k.slice(Math.round(a * R), Math.round(b * R))) : fertig;
      const P0 = TONWERK.spiele(teil, {
        ab: b ? 0 : a,
        ende: () => {
          P = null;
          knopfText("spiel", "Abspielen", "spiel");
          if (!b && w.kopf > dauer() - 0.1) w.kopf = 0;
          neu = true;
          W.pruefe();
        },
      });
      P = b ? { ...P0, ort: () => a + P0.ort() } : P0;
      knopfText("spiel", "Stopp", "stopp");
    };
    const TUN = {
      spiel: () => spiele(w.kopf),
      auswahl: () => w.aus && spiele(...w.aus),
      zurueck() {
        const alt = w.zurueck.pop();
        if (!alt) return;
        w.st = alt;
        w.aus = null;
        holMusik();
        rechne();
      },
      schneiden() {
        merkeAlt();
        const S = aendere(w.st.stuecke, ...w.aus, () => null);
        if (!S.length) {
          w.zurueck.pop();
          return W.melde("Dann wäre ja gar nichts mehr da. Markiere nur einen Teil.", "nein");
        }
        w.st.stuecke = S;
        w.kopf = Math.max(0, w.aus[0] - 0.6);
        w.aus = null;
        rechne();
      },
      stumm() {
        merkeAlt();
        w.st.stuecke = aendere(w.st.stuecke, ...w.aus, s => ({ ...s, stumm: true }));
        rechne();
      },
      lauter: () => lauter(3),
      leiser: () => lauter(-3),
      speichern() {
        const name = w.eigene ? "Meine Aufnahme" : d.datei || "Tonspur";
        FILM.lade(new Blob([TONWERK.wav(fertig)], { type: "audio/wav" }), `${name}.wav`);
        w.gespeichert = true;
      },
      auf: () => aufnehmen(),
    };
    const lauter = db => {
      merkeAlt();
      w.st.stuecke = aendere(w.st.stuecke, ...w.aus, s => ({
        ...s,
        db: KI.klemme((s.db || 0) + db, -30, 30),
        stumm: false,
      }));
      rechne();
      const [a, b] = w.aus.map(t => Math.round(t * R));
      if (TONWERK.pegel(E, a, b).spitze > -0.1)
        W.melde("Achtung, rot bedeutet <b>übersteuert</b>: Lauter geht es nicht, es kratzt.", "nein");
    };
    raum.addEventListener("click", e => {
      const k = e.target.closest("[data-tat]");
      if (!k || k.disabled) return;
      if (P && k.dataset.tat != "spiel") P.stopp();
      TUN[k.dataset.tat]?.();
      anzeige();
      W.pruefe();
    });
    raum.addEventListener("input", e => {
      const k = e.target.dataset;
      if (e.target.closest(".ft-zoom")) {
        const m = fenster + sicht() / 2;
        zoom = +e.target.value;
        const mitte = w.aus
          ? (w.aus[0] + w.aus[1]) / 2
          : w.kopf > fenster && w.kopf < fenster + sicht()
            ? w.kopf
            : m;
        fenster = KI.klemme(mitte - sicht() / 2, 0, Math.max(0, dauer() - sicht()));
        q(".ft-schieb input").value = dauer() - sicht() > 0 ? fenster / (dauer() - sicht()) : 0;
        return anzeige();
      }
      if (e.target.closest(".ft-schieb")) {
        fenster = +e.target.value * (dauer() - sicht());
        neu = true;
        return;
      }
      if (k.r) {
        if (!w.frisch) merkeAlt();
        w.frisch = true;
        const F = { ...(w.st.filter || {}) };
        const v = +e.target.value;
        if (k.r == "hoch") F.hoch = v < 0.02 ? 0 : Math.round(hzAus(Math.min(v, hzOrt(2000))));
        else F.tief = v > 0.98 ? 0 : Math.round(hzAus(Math.max(v, hzOrt(700))));
        w.st.filter = F.hoch || F.tief ? F : null;
      } else if (k.b) w.st[k.b] = +e.target.value;
      else if (k.m == "db" && w.st.musik) w.st.musik.db = +e.target.value;
      else return;
      anzeige();
      spaeter();
    });
    raum.addEventListener("change", e => {
      const k = e.target.dataset;
      w.frisch = false;
      if (e.target.matches(".ft-datei input")) {
        const [f] = e.target.files;
        e.target.value = "";
        if (f) oeffne(f);
      }
      if (k.m == "name") {
        merkeAlt();
        w.st.musik = e.target.value ? { db: -8, ducken: false, ...w.st.musik, name: e.target.value } : null;
        holMusik();
      } else if (k.m == "ducken") w.st.musik.ducken = e.target.checked;
      else if (!k.m) return;
      P?.stopp();
      rechne();
      anzeige();
      W.pruefe();
    });

    /* ---------- Markieren ---------- */
    let griff = null;
    const px = e => ((e.clientX - c.getBoundingClientRect().left) / c.clientWidth) * c.width;
    const klemmeT = t => KI.klemme(t, 0, dauer());
    FILM.ziehe(c, {
      ab(e) {
        if (!w.y) return false;
        c.focus({ preventScroll: true });
        const X = px(e);
        const nah = (14 * c.width) / c.clientWidth;
        const i = w.aus ? w.aus.findIndex(t => Math.abs(ort(t) - X) < nah) : -1;
        griff = i >= 0 ? w.aus[1 - i] : klemmeT(zeitBei(X));
      },
      zug(dx, dy, e) {
        const t = klemmeT(zeitBei(px(e)));
        if (Math.abs(ort(t) - ort(griff)) < 3) return;
        w.aus = [Math.min(t, griff), Math.max(t, griff)];
        anzeige();
      },
      ende(weit, e) {
        if (weit < 5 && !(w.aus && w.aus.some(t => Math.abs(ort(t) - px(e)) < 20))) {
          w.aus = null;
          P?.stopp();
          w.kopf = klemmeT(zeitBei(px(e)));
        } else if (w.aus) w.kopf = w.aus[0];
        anzeige();
      },
    });
    c.addEventListener("keydown", e => {
      const s = { ArrowLeft: -0.05, ArrowRight: 0.05 }[e.key];
      if (s) {
        const alt = w.kopf;
        w.kopf = klemmeT(w.kopf + s * (e.altKey ? 0.2 : 1));
        if (e.shiftKey) {
          const fest = w.aus ? (Math.abs(w.aus[0] - alt) < 1e-6 ? w.aus[1] : w.aus[0]) : alt;
          w.aus = [Math.min(fest, w.kopf), Math.max(fest, w.kopf)];
        }
      } else if (e.key == " ") TUN.spiel();
      else if (e.key == "Delete" && w.aus && kann("schneiden")) TUN.schneiden();
      else return;
      e.preventDefault();
      e.stopPropagation(); // sonst blättert die Seite um
      anzeige();
      W.pruefe();
    });

    /* ---------- Aufnehmen und öffnen ---------- */
    let mik = null;
    let band = null;
    async function aufnehmen() {
      const k = q('[data-tat="auf"]');
      if (band) {
        const b = band;
        band = null;
        knopfText("auf", "Neu aufnehmen", "mikro");
        k.disabled = true;
        try {
          const t = await b.stopp();
          nimm(TONWERK.mono(t.y), [], true);
          W.melde(
            `Im Kasten: ${FILM.sekunden(w.original)}. Hör sie dir an. Nichts davon verlässt dein Gerät.`,
            "ja",
          );
        } catch (e) {
          W.melde("Diese Aufnahme hat nicht geklappt. Versuch es noch einmal.", "nein");
        }
        mik?.aus();
        mik = null;
        k.disabled = false;
        q(".ft-messer").hidden = true;
        return;
      }
      TONWERK.stille();
      try {
        mik = await TONWERK.mikrofon();
      } catch (e) {
        return W.melde(
          "Ich bekomme kein Mikrofon. Erlaube es im Browser, oder nimm mit der App für Sprachmemos auf und öffne die Datei hier.",
          "nein",
        );
      }
      band = mik.aufnehmen();
      knopfText("auf", "Stopp", "stopp");
      const m = q(".ft-messer");
      m.hidden = false;
      const mess = () => {
        if (!band || !m.isConnected) return void mik?.aus();
        const p = mik.pegel().spitze;
        m.firstChild.style.width = KI.klemme((p + 50) * 2, 2, 100) + "%";
        m.dataset.art = p > -3 ? "rot" : p > GRUEN[0] ? "gut" : "";
        requestAnimationFrame(mess);
      };
      mess();
    }
    // Wer weiterblättert, nimmt nicht heimlich weiter auf
    FILM.wennWeg(raum, () => {
      if (band) aufnehmen();
      TONWERK.stille();
    });
    async function oeffne(f) {
      try {
        if (f.size > 6e7) throw new Error("zu groß");
        const t = await TONWERK.entpacke(await f.arrayBuffer());
        nimm(TONWERK.mono(t.y).slice(0, 180 * R), [], true);
      } catch (e) {
        W.melde("Diese Datei kann der Browser nicht öffnen. Gut klappen MP3, M4A und WAV.", "nein");
      }
    }

    Object.assign(w, {
      dauer,
      rest,
      weg: art => w.worte.some(o => o.art == art) && w.worte.every(o => o.art != art || rest(o) <= 0.1),
      heil: () => w.worte.every(o => ["aeh", "stoer"].includes(o.art) || rest(o) >= 0.9),
      kaputt: () => w.worte.filter(o => !["aeh", "stoer"].includes(o.art) && rest(o) < 0.9).map(o => o.t),
      unterschied() {
        const M = { true: [], false: [] };
        for (const [o, a, b, , stumm] of lage())
          if (!stumm && E)
            M[o.art == "leise"].push(TONWERK.pegel(E, Math.round(a * R), Math.round(b * R)).mittel);
        const mittel = L => 10 * Math.log10(L.reduce((s, p) => s + 10 ** (p / 10), 0) / L.length);
        return M.true.length && M.false.length ? mittel(M.false) - mittel(M.true) : 99;
      },
      uebersteuert: () => !!E && TONWERK.pegel(E).spitze > -0.05,
      gedaempft: f => -TONWERK.zuDb(TONWERK.durchlass(f, w.st.filter || {})),
      abstand() {
        if (!w.st.musik || musik?.name != w.st.musik.name || !E) return 99;
        // Nur dort messen, wo gesprochen wird
        const L = lage().filter(z => !z[4]);
        const stimme = L.length
          ? Math.max(...L.map(z => TONWERK.pegel(E, Math.round(z[1] * R), Math.round(z[2] * R)).mittel))
          : TONWERK.pegel(E).mittel + 3;
        return stimme - (musik.pegel + w.st.musik.db - (w.st.musik.ducken ? 12 : 0));
      },
      markiere(a, b) {
        w.aus = [a, b];
        anzeige();
      },
      // Für Lösung und Test: alle Blöcke einer Art markieren und eine Tat darauf anwenden
      alle(art, tat, mal = 1) {
        for (let i = 0; i < 20; i++) {
          const z = lage().find(l => l[0].art == art && !l[4] && !l[0]["m" + tat]);
          if (!z) break;
          z[0]["m" + tat] = true;
          w.aus = [Math.max(0, z[1] - 0.03), Math.min(dauer(), z[2] + 0.03)];
          for (let j = 0; j < mal; j++) TUN[tat]();
        }
        w.worte.forEach(o => delete o["m" + tat]);
        w.aus = null;
        anzeige();
        W.pruefe();
      },
      tu(tat) {
        TUN[tat]();
        anzeige();
        W.pruefe();
      },
      setzeSt(o) {
        Object.assign(w.st, o);
        holMusik();
        rechne();
        anzeige();
        W.pruefe();
      },
      // Für den Test: eine Aufnahme ohne Mikrofon
      probe: (y, worte = []) => nimm(y, worte, true),
      bereit: null,
      stand: () => ({
        st: w.st,
        eigene: w.eigene,
        y: w.eigene ? w.y : null,
        original: w.original,
        gehoert: w.gehoert,
      }),
      async setze(s) {
        await w.bereit;
        if (s.eigene && s.y) nimm(s.y, [], true);
        if (!w.y) return;
        w.st = KI.kopie(s.st);
        w.gehoert = s.gehoert;
        holMusik();
        rechne();
        anzeige();
        W.pruefe();
      },
    });
    w.bereit = d.datei
      ? TONWERK.hole(d.datei)
          .then(t =>
            nimm(
              TONWERK.mono(t.y),
              (KLANGDATEN.worte[d.datei] || []).map(o => ({ ...o })),
              false,
            ),
          )
          .catch(e => {
            console.warn(e);
            W.melde("Die Aufnahme konnte nicht geladen werden. Prüfe die Internetverbindung.", "nein");
          })
      : Promise.resolve();
    q(".ft-leer").hidden = !!d.datei;
    holMusik();
    anzeige();
    return w;
  }

  /* ================= Pegel halten: Band oder Mikrofon ================= */
  function pegel(raum, d, W) {
    const mikro = d.modus == "pegel";
    const q = x => raum.querySelector(x);
    const DAUER = d.dauer || (mikro ? 18 : 24);
    const w = { anteil: 0, bestes: 0, fertig: false, regler: 0, laeuft: false, t: 0 };
    const zeilen = (d.sprich || "").split("|");
    raum.innerHTML = `${W.kopf(`<b>${TITEL[d.modus]}</b><span class="ft-punkte"></span>`)}
      <div class="ft ft-pegel"><canvas role="img" aria-label="Paula schwimmt so hoch, wie der Pegel laut ist"></canvas>
        ${mikro ? `<p class="ft-text">${zeilen.map(z => `<span>${z}</span>`).join(" ")}</p>` : ""}
        <div class="ft-leiste">${FILM.knopf("los", mikro ? "mikro" : "spiel", mikro ? "Mikrofon an" : "Band ab", "ki-haupt")}<label class="ft-regel"><span>${mikro ? "Verstärkung" : "Regler"}: <b></b></span><input type="range" min="-24" max="36" step="1" value="0"></label></div></div>`;
    const c = q("canvas");
    const x = c.getContext("2d");
    const spurL = []; // die letzten Pegel: [t, dB]
    let mik = null;
    let band = null; // { P, huelle }
    let t0 = 0;
    let gut = 0;
    let laut = 0;
    let art = "aus"; // aus, probe (Mikrofon an), zaehl, spiel
    let halte = -60;

    const hoeheDb = p => KI.klemme((p + 48) / 50, 0, 1.06);
    function quappe(X, Y, r, t, f = "#55703a") {
      x.save();
      x.translate(X, Y);
      x.lineWidth = r * 0.16;
      x.strokeStyle = "#11181b";
      x.lineJoin = "round";
      x.beginPath();
      x.moveTo(-r * 0.6, -r * 0.34);
      const s = Math.sin(t * 9) * r * 0.5;
      x.bezierCurveTo(-r * 1.6, -r * 0.5 + s, -r * 2.2, -r * 0.1 - s, -r * 3, s * 0.9);
      x.bezierCurveTo(-r * 2.2, r * 0.35 - s, -r * 1.6, r * 0.5 + s, -r * 0.6, r * 0.4);
      x.closePath();
      x.fillStyle = "#7c9a55";
      x.fill();
      x.stroke();
      x.beginPath();
      x.ellipse(0, 0, r * 1.08, r * 0.92, 0, 0, 7);
      x.fillStyle = f;
      x.fill();
      x.stroke();
      for (const [a, b] of [
        [0.28, -0.34],
        [0.78, -0.24],
      ]) {
        x.beginPath();
        x.arc(r * a, r * b, r * 0.26, 0, 7);
        x.fillStyle = "#fff";
        x.fill();
        x.lineWidth = r * 0.1;
        x.stroke();
        x.beginPath();
        x.arc(r * (a + 0.07), r * b, r * 0.13, 0, 7);
        x.fillStyle = "#11181b";
        x.fill();
      }
      x.beginPath();
      x.arc(r * 0.6, r * 0.12, r * 0.3, 0.25, 2.5);
      x.lineWidth = r * 0.1;
      x.stroke();
      // Die rote Mütze der Regie
      x.beginPath();
      x.arc(r * 0.05, -r * 0.78, r * 0.42, Math.PI, 0);
      x.closePath();
      x.fillStyle = "#a5140d";
      x.fill();
      x.stroke();
      x.restore();
    }
    function male(t, p) {
      FILM.passe(c, 1100);
      const [b, h] = [c.width, c.height];
      const Y = db => h * (1 - 0.06 - 0.84 * hoeheDb(db));
      const G = GRUEN.map(Y);
      // Himmel, Grün, trüber Grund
      x.fillStyle = "#cfeafa";
      x.fillRect(0, 0, b, h);
      x.fillStyle = "#4fb4dc";
      x.fillRect(0, G[1], b, h);
      x.fillStyle = "#57c05a";
      x.globalAlpha = 0.55;
      x.fillRect(0, G[1], b, G[0] - G[1]);
      x.globalAlpha = 1;
      const v = x.createLinearGradient(0, G[0], 0, h);
      v.addColorStop(0, "rgba(20,60,80,0)");
      v.addColorStop(1, "rgba(30,45,40,.85)");
      x.fillStyle = v;
      x.fillRect(0, G[0], b, h);
      x.strokeStyle = "#fff";
      x.lineWidth = h / 150;
      x.beginPath();
      for (let i = 0; i <= 60; i++)
        x[i ? "lineTo" : "moveTo"]((i * b) / 60, G[1] + Math.sin(i * 0.9 + t * 2.4) * h * 0.008);
      x.stroke();
      x.font = `700 ${h * 0.058}px Poppins, sans-serif`;
      x.textBaseline = "middle";
      x.fillStyle = "#a5140d";
      x.fillText("zu laut: übersteuert", b * 0.02, G[1] * 0.45);
      x.fillStyle = "#0f3d12";
      x.fillText("gut ausgesteuert", b * 0.02, (G[0] + G[1]) / 2);
      x.fillStyle = "#dff3fb";
      x.fillText("zu leise: geht im Rauschen unter", b * 0.02, (G[0] + h) / 2);
      x.textAlign = "right";
      for (const db of [0, -6, -18, -30, -42]) {
        const s = `${db}`.replace("-", "−") + " dB";
        if (db > -20) {
          // heller Rand, damit die Linien die Zahl nicht durchstreichen
          x.lineWidth = h * 0.022;
          x.lineJoin = "round";
          x.strokeStyle = db ? "#a9dbae" : "#cfeafa";
          x.strokeText(s, b * 0.985, Y(db));
        }
        x.fillStyle = db < -20 ? "#dff3fb" : "#11181b";
        x.fillText(s, b * 0.985, Y(db));
      }
      x.textAlign = "left";
      // Spur der letzten Sekunden
      const X = b * 0.66;
      x.strokeStyle = "#ffd21f";
      x.lineWidth = h / 70;
      x.lineJoin = "round";
      x.beginPath();
      let an = false;
      for (const [s, db] of spurL) {
        const u = X - (t - s) * b * 0.11;
        if (u < 0) continue;
        x[an ? "lineTo" : "moveTo"](u, Y(db));
        an = true;
      }
      x.stroke();
      quappe(X, Y(p), h * 0.062, t);
      if (art == "zaehl") {
        x.font = `800 ${h * 0.4}px Poppins, sans-serif`;
        x.textAlign = "center";
        x.fillStyle = "#11181b";
        x.fillText(String(Math.ceil(3 - (t - t0))), b / 2, h / 2);
        x.textAlign = "left";
      }
      if (art == "spiel") {
        x.fillStyle = "rgba(17,24,27,.25)";
        x.fillRect(0, h - h * 0.025, b, h * 0.025);
        x.fillStyle = "#ffd21f";
        x.fillRect(0, h - h * 0.025, (b * Math.min(DAUER, t - t0)) / DAUER, h * 0.025);
      }
    }
    const punkte = () =>
      (q(".ft-punkte").innerHTML =
        art == "spiel" || w.fertig
          ? `<mark>${KI.prozent(w.anteil)}</mark> im grünen Bereich`
          : mikro && art == "probe"
            ? "Stell die Verstärkung so ein, dass Paula im Grünen schwimmt."
            : "");
    const knopf = (t, s) => (q('[data-tat="los"]').innerHTML = `${FILM.symbol(s)}<span>${t}</span>`);

    const schluss = () => {
      art = mikro ? "probe" : "aus";
      band?.P.stopp();
      band = null;
      w.laeuft = false;
      w.fertig = laut > DAUER * 0.25 * 30 || !mikro;
      w.bestes = Math.max(w.bestes, w.fertig ? w.anteil : 0);
      knopf(mikro ? "Noch einmal sprechen" : "Noch einmal", mikro ? "mikro" : "spiel");
      q(".ft-text")
        ?.querySelectorAll("span")
        .forEach(s => s.classList.remove("dran"));
      W.melde(
        !w.fertig
          ? "Da war kaum etwas zu hören. Dreh die Verstärkung auf oder geh näher ans Mikrofon."
          : w.anteil >= 0.7
            ? `<b>${KI.prozent(w.anteil)} im Grünen.</b> So klingt es überall gleich laut.`
            : `${KI.prozent(w.anteil)} im Grünen. Übe noch einmal: ${mikro ? "gleich laut sprechen, gleicher Abstand." : "ruhig drehen und ein wenig vorausdenken."}`,
        w.anteil >= 0.7 && w.fertig ? "ja" : "nein",
      );
      punkte();
      W.pruefe();
    };
    W.takt(ms => {
      const t = ms / 1000;
      w.t = t;
      let p = -60;
      if (mikro && mik) p = mik.pegel().spitze + w.regler;
      if (band) {
        const s = band.P.ort();
        p = (band.huelle[Math.floor(s * 30)] ?? -60) + w.regler;
      }
      // Anzeige wie bei echten Geräten: schnell hinauf, langsam hinunter
      halte = Math.max(p, halte - 0.55);
      if (art != "aus") spurL.push([t, halte]);
      while (spurL.length && t - spurL[0][0] > 7) spurL.shift();
      if (art == "zaehl" && t - t0 >= 3) {
        art = "spiel";
        t0 = t;
        gut = laut = 0;
      }
      if (art == "spiel") {
        if (halte > -40) {
          laut++;
          if (halte >= GRUEN[0] - 1 && halte <= GRUEN[1] + 1) gut++;
        }
        w.anteil = laut ? gut / laut : 0;
        const z = Math.floor(((t - t0) / DAUER) * zeilen.length);
        q(".ft-text")
          ?.querySelectorAll("span")
          .forEach((s, i) => s.classList.toggle("dran", i == z));
        punkte();
        if (t - t0 > DAUER) schluss();
      }
      male(t, halte);
    });

    // Ein Band mit Absicht ungleich laut: Abschnitte mit verschiedenem Pegel
    const STUFEN = d.stufen || [-4, -20, -32, -12, 2, -26, -8];
    async function bandAb() {
      const t = await TONWERK.hole("ansage");
      const roh = TONWERK.mono(t.y);
      const y = new Float32Array(DAUER * R);
      const ruhig = Math.round(0.35 * R);
      const kern = roh.slice(Math.round(0.3 * R), roh.length - Math.round(0.35 * R));
      let g = TONWERK.ausDb(STUFEN[0]);
      for (let i = 0; i < y.length; i++) {
        const s = STUFEN[Math.floor((i / y.length) * STUFEN.length)];
        g += (TONWERK.ausDb(s) - g) * 0.00008;
        y[i] = (kern[i % (kern.length + ruhig)] || 0) * g;
      }
      const huelle = Array.from({ length: DAUER * 30 }, (_, i) => {
        const a = Math.round((i * R) / 30);
        return TONWERK.pegel(y, Math.max(0, a - 1500), Math.min(y.length, a + 2200)).spitze;
      });
      const P = TONWERK.spiele([y], { laut: TONWERK.ausDb(w.regler - 4) });
      band = { P, huelle };
    }
    raum.addEventListener("click", async e => {
      if (!e.target.closest('[data-tat="los"]')) return;
      if (w.laeuft) return schluss();
      try {
        if (mikro) {
          if (!mik) {
            mik = await TONWERK.mikrofon();
            art = "probe";
            knopf("Los, ich spreche", "mikro");
            punkte();
            return;
          }
          art = "zaehl";
        } else {
          await bandAb();
          art = "spiel";
        }
        gut = laut = 0;
        t0 = w.t;
        w.laeuft = true;
        knopf("Stopp", "stopp");
      } catch (x_) {
        W.melde(
          mikro
            ? "Ich bekomme kein Mikrofon. Erlaube es im Browser, oder überspring die Aufgabe mit dem Pfeil rechts."
            : "Das Band konnte nicht geladen werden.",
          "nein",
        );
      }
    });
    const reg = q(".ft-regel input");
    const zeig = () =>
      (q(".ft-regel b").textContent = `${w.regler > 0 ? "+" : ""}${w.regler} dB`.replace("-", "−"));
    reg.addEventListener("input", () => {
      w.regler = +reg.value;
      band?.P.laut(TONWERK.ausDb(Math.min(12, w.regler - 4)));
      zeig();
    });
    FILM.wennWeg(raum, () => {
      if (w.laeuft) schluss();
      mik?.aus();
      mik = null;
      TONWERK.stille();
    });
    zeig();
    Object.assign(w, {
      STUFEN,
      DAUER,
      stell(v) {
        reg.value = v;
        reg.dispatchEvent(new Event("input"));
      },
      los: () => q('[data-tat="los"]').click(),
      schaff(a = 0.9) {
        Object.assign(w, { anteil: a, bestes: a, fertig: true });
        punkte();
        W.pruefe();
      },
      stand: () => ({ anteil: w.anteil, bestes: w.bestes, fertig: w.fertig, regler: w.regler }),
      setze(s) {
        Object.assign(w, s);
        reg.value = w.regler;
        zeig();
        punkte();
      },
    });
    return w;
  }
}

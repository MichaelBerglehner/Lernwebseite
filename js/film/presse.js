/* Filmstudio: die Filmpresse. Hier sieht und hört man, warum Dateien groß sind und wie man sie klein bekommt.
   Alle Größen sind echt: Die Bilder werden wirklich als JPEG gespeichert und gezählt.

   daten: {
     modus: "ton"     Abtastrate, Bittiefe, Mono oder Stereo: hören und rechnen
            "bild"    ein Bild pressen: Auflösung und Qualität, mit Lupe
            "film"    Bilder eines Films: jedes ganz speichern oder nur die Änderungen
            "export"  am Exportschalter: für jede Kundschaft die passende Datei. kunden: [Kürzel aus KUNDEN]
     datei: "ansage"  Ton für modus "ton"
     klipp: "weint"   Bild für modus "bild", szenen: ["weint", "flucht"] für modus "film"
   }
   Zustand: ton: w.rate, w.bit, w.kanaele, w.gehoert (gehörte Einstellungen)
            bild: w.breite, w.guete (1 bis 95), w.groesse (Byte)
            film: w.szene, w.abstand (0 = jedes Bild ganz), w.summe (Byte), w.messung { szene: { abstand: Byte } }
            export: w.richtig, w.fehler */
{
  const RATEN = [4000, 8000, 16000, 22050, 44100];
  const BITS = [2, 4, 8, 16];
  const BREITEN = [160, 320, 640, 1280, 1920];
  const ABSTAENDE = [1, 4, 12, 24];
  const komma = (x, n = 1) =>
    x.toLocaleString("de-DE", { maximumFractionDigits: n }).replace(/\./g, "\u202f");

  /* ---------- Der Exportschalter ---------- */
  const FORMATE = {
    mp4: ["MP4", "Video, läuft fast überall"],
    mov: ["MOV roh", "Video, kaum gepresst"],
    mp3: ["MP3", "nur Ton, gepresst"],
    wav: ["WAV", "nur Ton, ungepresst"],
    gif: ["GIF", "Bilder ohne Ton"],
  };
  const AUFLOESUNG = {
    360: [0.6, "360p"],
    720: [2.5, "720p (HD)"],
    1080: [8, "1080p (Full HD)"],
    2160: [35, "2160p (4K)"],
  };
  // Dateigröße in MB. h: Höhe des Bildes, sek: Länge. Die Datenraten sind übliche Werte
  function dateigroesse(format, h, sek) {
    if (format == "mp3") return (0.128 * sek) / 8;
    if (format == "wav") return (1.4112 * sek) / 8;
    const r = AUFLOESUNG[h][0];
    return ((format == "mov" ? r * 18 : format == "gif" ? r * 6 : r + 0.128) * sek) / 8;
  }
  const KUNDEN = {
    beamer: {
      bild: "terry",
      name: "Terry Min",
      wunsch:
        "Der Film (2 Minuten) läuft heute Abend auf dem Beamer in der Aula. Er soll scharf sein und auf jedem Laptop laufen. Der Stick hat noch 500 MB frei.",
      sek: 120,
      gut: (f, h) =>
        f != "mp4"
          ? f == "mov"
            ? "Das sind mehrere Gigabyte. So viel Platz ist auf dem Stick nicht."
            : "Auf dem Beamer will man Bild und Ton."
          : h == 1080
            ? ""
            : h == 2160
              ? "4K kann kaum ein Schulbeamer zeigen, und die Datei passt nicht mehr auf den Stick."
              : "Auf der großen Leinwand sieht man jede Unschärfe. Nimm mehr Pixel.",
    },
    mail: {
      bild: "anke",
      name: "Anke Unke",
      wunsch:
        "Ich muss den Film (1 Minute) für meine Kritik sehen. Unterwegs, auf dem Handy. Per Mail gehen höchstens 20 MB. Bestimmt klappt das wieder nicht.",
      sek: 60,
      gut: (f, h) =>
        f != "mp4"
          ? f == "mov"
            ? "Viel zu groß für eine Mail."
            : "Ohne Bild oder ohne Ton gibt es nichts zu kritisieren."
          : h == 720
            ? ""
            : h == 360
              ? "Passt, aber es geht schärfer und bleibt trotzdem unter 20 MB."
              : "Mehr als 20 MB, die Mail kommt zurück.",
    },
    radio: {
      bild: "blenda",
      name: "Blenda Weich",
      wunsch:
        "Mein Interview (5 Minuten) kommt als Podcast auf die Schulwebseite. Bitte so klein, dass es auch mit schwachem Netz sofort losgeht.",
      sek: 300,
      gut: f =>
        f == "mp3"
          ? ""
          : f == "wav"
            ? "WAV klingt gut, ist hier aber elfmal so groß."
            : "Für einen Podcast braucht niemand ein Bild.",
    },
    schnitt: {
      bild: "mick",
      name: "Mick Rofon",
      wunsch:
        "Ich will an der Tonaufnahme (5 Minuten) noch weiterarbeiten. Es darf nichts verloren gehen. Platz ist genug.",
      sek: 300,
      gut: f =>
        f == "wav"
          ? ""
          : f == "mp3"
            ? "MP3 wirft Teile des Tons für immer weg. Bei jedem neuen Speichern wird es schlechter."
            : "Mick braucht nur den Ton.",
    },
    abgabe: {
      bild: "paula",
      name: "Paula Quappe",
      wunsch:
        "Unser Film (3 Minuten) muss in die Abgabe der Lernplattform. Dort sind 100 MB erlaubt. Er soll im Klassenzimmer gut aussehen.",
      sek: 180,
      gut: (f, h) =>
        f != "mp4"
          ? f == "mov"
            ? "Viel zu groß, der Upload bricht ab."
            : "Bild und Ton gehören beide dazu."
          : h == 720
            ? ""
            : h == 360
              ? "Passt, aber im Klassenzimmer wirkt es verwaschen. Es ist noch Platz."
              : "Mehr als 100 MB, die Plattform nimmt es nicht an.",
    },
  };
  KI.Presse = { RATEN, BITS, BREITEN, dateigroesse, KUNDEN, FORMATE };

  const jpeg = (c, q) => new Promise(r => c.toBlob(b => r(b), "image/jpeg", q));
  const leinwand = (b, h) => Object.assign(document.createElement("canvas"), { width: b, height: h });

  KI.PROGRAMME.presse = {
    name: "Filmpresse",
    bau: (raum, d, W) => ({ ton, bild, film, export: schalter })[d.modus || "film"](raum, d, W),
  };
  const knoepfe = (k, L, ist, text) =>
    `<div class="fp-wahl" role="group" aria-label="${text}"><span>${text}</span>${L.map(([w, n]) => `<button type="button" data-k="${k}" data-v="${w}" aria-pressed="${w == ist}">${n}</button>`).join("")}</div>`;

  /* ================= Ton ================= */
  function ton(raum, d, W) {
    const q = x => raum.querySelector(x);
    const w = { rate: 44100, bit: 16, kanaele: 1, gehoert: [], y: null };
    raum.innerHTML = `${W.kopf("<b>Filmpresse: Ton</b>")}
      <div class="fp"><canvas class="fp-kurve" role="img" aria-label="Schallwelle mit Messpunkten"></canvas><div class="fp-teil"></div>
      <div class="fp-zeile">${FILM.knopf("hoer", "spiel", "Anhören", "ki-haupt")}<p class="fp-rechnung"></p></div></div>`;
    const c = q("canvas");
    const x = c.getContext("2d");
    let neu = true;
    const ab = Math.round((d.ab ?? 0.62) * TONWERK.RATE); // von hier ist ein Stück Welle zu sehen
    const MS = d.ms || 5;
    function male() {
      FILM.passe(c, 1400);
      const [b, h] = [c.width, c.height];
      const s = h / Math.max(1, c.clientHeight);
      x.fillStyle = "#fff";
      x.fillRect(0, 0, b, h);
      const n = Math.round((MS / 1000) * TONWERK.RATE);
      const stufen = 2 ** w.bit;
      const Y = v => h / 2 - v * h * 0.46;
      // Stufen als Linien, solange man sie sehen kann
      x.strokeStyle = "#d5e2e9";
      x.lineWidth = s;
      if (stufen <= 32)
        for (let i = 0; i <= stufen; i++) {
          const y = Math.round(Y(-1 + (2 * i) / stufen)) + 0.5;
          x.beginPath();
          x.moveTo(0, y);
          x.lineTo(b, y);
          x.stroke();
        }
      if (!w.y) return;
      const wert = t => w.y[ab + Math.min(n, Math.round(t * n))] * (d.zoom || 1.3);
      x.strokeStyle = "#9fb2bd";
      x.lineWidth = 3 * s;
      x.beginPath();
      for (let i = 0; i <= 400; i++) x[i ? "lineTo" : "moveTo"]((i * b) / 400, Y(wert(i / 400)));
      x.stroke();
      const P = (w.rate * MS) / 1000;
      const halb = stufen / 2;
      const rund = v => Math.max(-1, Math.min(1 - 1 / halb, Math.round(v * halb) / halb));
      x.strokeStyle = "#a5140d";
      x.lineWidth = 2.4 * s;
      x.beginPath();
      for (let i = 0; i < P; i++) {
        const y = Y(rund(wert(i / P)));
        x[i ? "lineTo" : "moveTo"]((i * b) / P, y);
        x.lineTo((Math.min(P, i + 1) * b) / P, y);
      }
      x.stroke();
      if (P < 130) {
        x.fillStyle = "#a5140d";
        for (let i = 0; i < P; i++) {
          x.beginPath();
          x.arc((i * b) / P, Y(rund(wert(i / P))), Math.min(6, (b / P) * 0.3) * (s > 1 ? 1.2 : 1), 0, 7);
          x.fill();
        }
      }
      x.fillStyle = "#41525b";
      x.font = `600 ${12.5 * s}px Poppins, sans-serif`;
      x.fillText(`${komma(MS)} Tausendstelsekunden, ${Math.round(P)} Messungen`, 9 * s, h - 9 * s);
    }
    W.takt(() => {
      if (neu || Math.abs(c.width - Math.min(1400, c.clientWidth * Math.min(2, devicePixelRatio || 1))) > 2) {
        neu = false;
        male();
      }
    });
    function zeige() {
      q(".fp-teil").innerHTML =
        knoepfe(
          "rate",
          RATEN.map(r => [r, komma(r, 0)]),
          w.rate,
          "Messungen je Sekunde",
        ) +
        knoepfe(
          "bit",
          BITS.map(b => [b, `${b} Bit`]),
          w.bit,
          "Genauigkeit",
        ) +
        knoepfe(
          "kanaele",
          [
            [1, "Mono"],
            [2, "Stereo"],
          ],
          w.kanaele,
          "Kanäle",
        );
      const byte = (w.rate * w.bit * w.kanaele * 60) / 8;
      q(".fp-rechnung").innerHTML =
        `${komma(w.rate, 0)} × ${w.bit} Bit × ${w.kanaele} × 60 s = ${komma(byte * 8, 0)} Bit = <mark>${komma(byte / 1e6, 2)} MB</mark> je Minute`;
      neu = true;
    }
    TONWERK.hole(d.datei || "ansage")
      .then(t => {
        w.y = TONWERK.mono(t.y);
        neu = true;
        W.pruefe();
      })
      .catch(() => W.melde("Der Ton konnte nicht geladen werden.", "nein"));
    raum.addEventListener("click", e => {
      const k = e.target.closest("button");
      if (!k) return;
      if (k.dataset.k) {
        w[k.dataset.k] = +k.dataset.v;
        TONWERK.stille();
        zeige();
      } else if (k.dataset.tat == "hoer" && w.y) {
        const s = Math.round((d.hoer || 3.2) * TONWERK.RATE);
        const y = TONWERK.grob(w.y.slice(0, s), w.rate, w.bit);
        TONWERK.spiele([y]);
        FILM.wennWeg(raum, TONWERK.stille);
        const was = `${w.rate}/${w.bit}`;
        if (!w.gehoert.includes(was)) w.gehoert.push(was);
      }
      W.pruefe();
    });
    zeige();
    return Object.assign(w, {
      stell(o) {
        Object.assign(w, o);
        zeige();
        W.pruefe();
      },
      hoer: () => q('[data-tat="hoer"]').click(),
      stand: () => ({ rate: w.rate, bit: w.bit, kanaele: w.kanaele, gehoert: w.gehoert }),
      setze(s) {
        Object.assign(w, s);
        zeige();
      },
    });
  }

  /* ================= Ein Bild ================= */
  function bild(raum, d, W) {
    const q = x => raum.querySelector(x);
    const w = { breite: d.breite || 1280, guete: d.guete || 90, groesse: 0, fertig: null };
    const klipp = d.klipp || "weint";
    const t = d.t ?? 2.6;
    raum.innerHTML = `${W.kopf('<b>Filmpresse: Bild</b><span class="fp-stand"></span>')}
      <div class="fp"><div class="fp-paar"><figure><canvas class="fp-gross" role="img" aria-label="Das gepresste Bild"></canvas><figcaption>gepresst</figcaption></figure><figure><canvas class="fp-lupe" role="img" aria-label="Ausschnitt vergrößert"></canvas><figcaption>Lupe: 6-fach</figcaption></figure></div>
      <div class="fp-teil"></div><label class="fp-regler"><span>Qualität <b></b></span><input type="range" min="1" max="95" step="1"></label><p class="fp-rechnung"></p></div>`;
    const [G, L] = [q(".fp-gross"), q(".fp-lupe")];
    const [gb, lb] = [G.getContext("2d"), L.getContext("2d")];
    let ort = d.ort || [0.5, 0.3];
    let lauf = 0;
    let geladen = null;
    function male() {
      if (!geladen) return;
      for (const c of [G, L]) FILM.passe(c, 1000);
      gb.imageSmoothingEnabled = false;
      gb.drawImage(geladen, 0, 0, G.width, G.height);
      const [b, h] = [geladen.naturalWidth || geladen.width, geladen.naturalHeight || geladen.height];
      const [B, H] = [b / 6, h / 6];
      const X = KI.klemme(ort[0] * b - B / 2, 0, b - B);
      const Y = KI.klemme(ort[1] * h - H / 2, 0, h - H);
      lb.imageSmoothingEnabled = false;
      lb.drawImage(geladen, X, Y, B, H, 0, 0, L.width, L.height);
      gb.strokeStyle = "#ffd21f";
      gb.lineWidth = G.width / 130;
      gb.strokeRect((X / b) * G.width, (Y / h) * G.height, G.width / 6, G.height / 6);
    }
    async function presse() {
      const n = ++lauf;
      const c = leinwand(w.breite, (w.breite * 9) / 16);
      KLIPP.male(c.getContext("2d"), c.width, c.height, klipp, t);
      const blob = await jpeg(c, w.guete / 100);
      if (n != lauf || !raum.isConnected) return;
      const b = new Image();
      const url = URL.createObjectURL(blob);
      b.src = url;
      await b.decode();
      URL.revokeObjectURL(url);
      if (n != lauf) return;
      geladen = b;
      w.groesse = blob.size;
      const roh = c.width * c.height * 3;
      q(".fp-stand").innerHTML = `<mark>${FILM.megabyte(blob.size)}</mark>`;
      q(".fp-rechnung").innerHTML =
        `Ungepresst: ${c.width} × ${c.height} Pixel × 3 Byte = ${FILM.megabyte(roh)}. Gepresst ist es nur noch <b>${komma((blob.size / roh) * 100)} %</b> davon.`;
      male();
      W.pruefe();
    }
    const zeige = () => {
      q(".fp-teil").innerHTML = knoepfe(
        "breite",
        BREITEN.map(b => [b, `${b} × ${(b * 9) / 16}`]),
        w.breite,
        "Auflösung",
      );
      q(".fp-regler input").value = w.guete;
      q(".fp-regler b").textContent = `${w.guete} von 95`;
    };
    raum.addEventListener("click", e => {
      const k = e.target.closest("[data-k]");
      if (k) {
        w.breite = +k.dataset.v;
        zeige();
        presse();
      }
    });
    raum.addEventListener("input", e => {
      if (!e.target.closest(".fp-regler")) return;
      w.guete = +e.target.value;
      q(".fp-regler b").textContent = `${w.guete} von 95`;
      clearTimeout(w.uhr);
      w.uhr = setTimeout(presse, 60);
    });
    const zeig = e => {
      const r = G.getBoundingClientRect();
      ort = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
      male();
    };
    FILM.ziehe(G, { ab: zeig, zug: (a, b, e) => zeig(e) });
    zeige();
    presse();
    if (typeof ResizeObserver != "undefined") new ResizeObserver(() => male()).observe(G);
    return Object.assign(w, {
      async stell(o) {
        Object.assign(w, o);
        zeige();
        await presse();
      },
      stand: () => ({ breite: w.breite, guete: w.guete }),
      setze(s) {
        Object.assign(w, s);
        zeige();
        presse();
      },
    });
  }

  /* ================= Viele Bilder ================= */
  function film(raum, d, W) {
    const q = x => raum.querySelector(x);
    const szenen = d.szenen || ["weint", "flucht"];
    const [B, H, FPS, N] = [480, 270, 12, 24];
    const w = { szene: szenen[0], abstand: 1, summe: 0, messung: {}, i: 0 };
    const lager = {}; // je Szene die Bilder, je Szene und Abstand die Größen
    let R = null; // [{ art: "S" oder "D", byte, bild }]
    let lauf = 0;
    raum.innerHTML = `${W.kopf(`<b>Filmpresse: ${N} Bilder, ${N / FPS} Sekunden</b><span class="fp-stand"></span>`)}
      <div class="fp"><div class="fp-paar"><figure><canvas class="fp-gross" width="${B}" height="${H}" role="img" aria-label="Das sieht das Publikum"></canvas><figcaption>Das sieht das Publikum</figcaption></figure><figure><canvas class="fp-lupe" width="${B}" height="${H}" role="img" aria-label="Das steht in der Datei"></canvas><figcaption class="fp-was"></figcaption></figure></div>
      <div class="fp-balken" role="group" aria-label="Größe jedes Bildes"></div><div class="fp-teil"></div><p class="fp-rechnung"></p></div>`;
    const bilder = szene => {
      if (lager[szene]) return lager[szene];
      const t0 = KLIPPS[szene].nutz[0] + 0.2;
      return (lager[szene] = Array.from({ length: N }, (_, i) => {
        const c = leinwand(B, H);
        KLIPP.male(c.getContext("2d", { willReadFrequently: true }), B, H, szene, t0 + i / FPS);
        return c;
      }));
    };
    const unterschied = (a, b) => {
      const c = leinwand(B, H);
      const x = c.getContext("2d");
      const [p, r] = [a, b].map(k =>
        k.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, B, H),
      );
      const z = x.createImageData(B, H);
      for (let i = 0; i < z.data.length; i += 4) {
        for (let j = 0; j < 3; j++) z.data[i + j] = 128 + (r.data[i + j] - p.data[i + j]) / 2;
        z.data[i + 3] = 255;
      }
      x.putImageData(z, 0, 0);
      return c;
    };
    async function presse() {
      const n = ++lauf;
      const s = `${w.szene}/${w.abstand}`;
      if (!lager[s]) {
        const M = bilder(w.szene);
        const L = [];
        for (let i = 0; i < N; i++) {
          const ganz = i % w.abstand == 0;
          const c = ganz ? M[i] : unterschied(M[i - 1], M[i]);
          L.push({ art: ganz ? "S" : "D", bild: c, byte: (await jpeg(c, 0.8)).size });
          if (n != lauf || !raum.isConnected) return;
        }
        lager[s] = L;
      }
      R = lager[s];
      w.summe = R.reduce((a, r) => a + r.byte, 0);
      (w.messung[w.szene] = w.messung[w.szene] || {})[w.abstand] = w.summe;
      zeige();
      W.pruefe();
    }
    const male = () => {
      const M = lager[w.szene];
      if (!R || !M) return;
      q(".fp-gross").getContext("2d").drawImage(M[w.i], 0, 0);
      q(".fp-lupe").getContext("2d").drawImage(R[w.i].bild, 0, 0);
      q(".fp-was").innerHTML =
        R[w.i].art == "S"
          ? `In der Datei: ganzes Bild, ${FILM.megabyte(R[w.i].byte)}`
          : `In der Datei: nur die Änderung, ${FILM.megabyte(R[w.i].byte)}`;
      raum.querySelectorAll(".fp-balken button").forEach((k, i) => k.classList.toggle("dran", i == w.i));
    };
    function zeige() {
      const max = Math.max(...R.map(r => r.byte));
      q(".fp-balken").innerHTML = R.map(
        (r, i) =>
          `<button type="button" data-i="${i}" class="${r.art == "S" ? "ganz" : ""}" title="Bild ${i + 1}: ${FILM.megabyte(r.byte)}" aria-label="Bild ${i + 1}, ${r.art == "S" ? "ganz" : "Änderung"}, ${FILM.megabyte(r.byte)}"><i style="height:${Math.max(4, (r.byte / max) * 100)}%"></i></button>`,
      ).join("");
      q(".fp-teil").innerHTML =
        knoepfe(
          "szene",
          szenen.map(s => [s, KLIPPS[s].name]),
          w.szene,
          "Szene",
        ) +
        knoepfe(
          "abstand",
          ABSTAENDE.map(a => [a, a == 1 ? "jedes Bild" : a == N ? "nur das erste" : `jedes ${a}.`]),
          w.abstand,
          "Ganze Bilder (Schlüsselbilder)",
        );
      const roh = B * H * 3 * N;
      q(".fp-stand").innerHTML = `<mark>${FILM.megabyte(w.summe)}</mark>`;
      q(".fp-rechnung").innerHTML =
        `Ungepresst: ${B} × ${H} × 3 Byte × ${N} Bilder = ${FILM.megabyte(roh)}. Jetzt: <b>${komma((w.summe / roh) * 100)} %</b>, das sind ${komma((w.summe * 8) / (N / FPS) / 1e6, 2)} Megabit je Sekunde.`;
      male();
    }
    let t0 = 0;
    W.takt(ms => {
      if (!R || w.halt || ms - t0 < 1000 / FPS) return;
      t0 = ms;
      w.i = (w.i + 1) % N;
      male();
    });
    raum.addEventListener("click", e => {
      const k = e.target.closest("[data-k], [data-i]");
      if (!k) return;
      if (k.dataset.i) {
        const i = +k.dataset.i;
        w.halt = !(w.halt && w.i == i);
        w.i = i;
        return male();
      }
      w[k.dataset.k] = k.dataset.k == "abstand" ? +k.dataset.v : k.dataset.v;
      w.halt = false;
      raum.querySelectorAll(`[data-k="${k.dataset.k}"]`).forEach(b => b.setAttribute("aria-pressed", b == k));
      presse();
    });
    presse();
    return Object.assign(w, {
      async stell(o) {
        Object.assign(w, o);
        await presse();
      },
      stand: () => ({ szene: w.szene, abstand: w.abstand, messung: w.messung }),
      setze(s) {
        Object.assign(w, s);
        presse();
      },
    });
  }

  /* ================= Exportschalter ================= */
  function schalter(raum, d, W) {
    const q = x => raum.querySelector(x);
    const kunden = d.kunden || Object.keys(KUNDEN);
    const w = { n: 0, richtig: 0, fehler: 0, format: "", h: 720, verlauf: [] };
    const bau_ = () => {
      const k = KUNDEN[kunden[w.n]];
      const mitBild = ["mp4", "mov", "gif"].includes(w.format);
      const mb = w.format ? dateigroesse(w.format, w.h, k?.sek || 0) : 0;
      raum.querySelector(".fp")?.remove();
      const e = document.createElement("div");
      e.className = "fp fp-schalter";
      e.innerHTML = k
        ? `<div class="fp-kunde"><img src="bilder/figuren/${k.bild}.svg" alt=""><p><b>${k.name}:</b> „${k.wunsch}“</p></div>
           ${knoepfe(
             "format",
             Object.entries(FORMATE).map(([f, [n, t]]) => [f, `${n}<small>${t}</small>`]),
             w.format,
             "Format",
           )}
           ${knoepfe(
             "h",
             Object.entries(AUFLOESUNG).map(([h, [, n]]) => [h, n]),
             mitBild ? w.h : 0,
             "Auflösung",
           )}
           <div class="fp-zeile"><p class="fp-rechnung">${w.format ? `Dateigröße: etwa <mark>${mb >= 1000 ? komma(mb / 1000) + " GB" : komma(mb, mb < 10 ? 1 : 0) + " MB"}</mark> bei ${k.sek / 60 == 1 ? "einer Minute" : `${k.sek / 60} Minuten`}` : "Wähle zuerst ein Format."}</p>${FILM.knopf("raus", "rechts", "Herausgeben", "ki-haupt")}</div>`
        : `<div class="fp-kunde"><img src="bilder/figuren/terry.svg" alt=""><p><b>Terry Min:</b> „Alle bedient! Der Exportschalter macht jetzt Mittag.“</p></div><p>${w.fehler ? `Zwischendurch ${w.fehler == 1 ? "kam eine Datei" : `kamen ${w.fehler} Dateien`} zurück. Das gehört dazu.` : "Keine einzige Datei kam zurück."}</p>`;
      raum.append(e);
      e.querySelectorAll('[data-k="h"]').forEach(b => (b.disabled = !mitBild));
      const r = e.querySelector('[data-tat="raus"]');
      if (r) r.disabled = !w.format;
      q(".fp-stand").textContent = k ? `Kundschaft ${w.n + 1} von ${kunden.length}` : "";
    };
    raum.innerHTML = W.kopf('<b>Exportschalter</b><span class="fp-stand"></span>');
    const raus = () => {
      const k = KUNDEN[kunden[w.n]];
      const mecker = k.gut(w.format, +w.h);
      if (mecker) {
        w.fehler++;
        W.melde(mecker, "nein");
      } else {
        w.richtig++;
        w.n++;
        w.format = "";
        W.melde("<b>Passt genau.</b> Danke!", "ja");
        bau_();
      }
      W.pruefe();
    };
    raum.addEventListener("click", e => {
      const k = e.target.closest("button");
      if (!k) return;
      if (k.dataset.k) {
        w[k.dataset.k] = k.dataset.v;
        bau_();
      } else if (k.dataset.tat == "raus") raus();
    });
    bau_();
    return Object.assign(w, {
      gib(f, h) {
        Object.assign(w, { format: f, h: h || w.h });
        raus();
      },
      loese() {
        const L = {
          beamer: ["mp4", 1080],
          mail: ["mp4", 720],
          radio: ["mp3"],
          schnitt: ["wav"],
          abgabe: ["mp4", 720],
        };
        while (w.n < kunden.length) w.gib(...L[kunden[w.n]]);
      },
      stand: () => ({ n: w.n, richtig: w.richtig, fehler: w.fehler }),
      setze(s) {
        Object.assign(w, s);
        bau_();
      },
    });
  }
}

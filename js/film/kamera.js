/* Filmstudio: der Kamerakran. Carmen Ra hält Axel Lotl immer in der Bildmitte, man steuert Abstand, Höhe und Richtung.

   daten: {
     modus: "groesse"     Bilder für den Filmstreifen sammeln: alle sieben Einstellungsgrößen
            "perspektive" dasselbe mit drei Perspektiven
            "ansage"      Regie ruft eine Einstellung, man stellt sie ein. ansagen: [["nah", "frosch"], ["totale"], …].
                         Aus der Ferne geht kein Froschblick, der Boden ist im Weg (tests/film.js rechnet das nach)
            "bewegung"    eine Kamerabewegung läuft ab, man erkennt sie. filme: ["schwenk", "fahrt", …], siehe WEGE
            "achse"       Gespräch zwischen Frosch und Prinzessin, Kamera auf der Karte verschieben
            "frei"        alles einstellbar, Fotos speichern
     figur: "axel"        wer vor der Kamera steht
   }
   Zustand: w.fotos [{ groesse, perspektive, url, … }], w.hat("nah"), w.richtig (Ansagen und Bewegungen), w.fehler,
            in modus "achse": w.fotos [{ seite: "vorn" oder "hinten", wen, gesicht: true }]
            w.stell({ ab, hoch, rund }), w.foto() */
{
  const H = 1.42; // So groß ist Axel
  const GROESSEN = {
    weit: ["Weit", "Die Landschaft ist die Hauptsache, die Figur nur ein Punkt."],
    totale: ["Totale", "Die Figur ist ganz zu sehen, dazu der ganze Ort. So weiß man, wo man ist."],
    halbtotale: ["Halbtotale", "Die Figur füllt das Bild von Kopf bis Fuß. Man sieht, was sie tut."],
    halbnah: ["Halbnah", "Vom Kopf bis etwa zur Hüfte. Gut für Gesten und Gespräche."],
    nah: ["Nah", "Kopf und Brust. Jetzt zählt der Gesichtsausdruck."],
    gross: ["Groß", "Nur das Gesicht. Kein Gefühl bleibt verborgen."],
    detail: ["Detail", "Ein kleiner Ausschnitt, zum Beispiel ein Auge. Der macht neugierig."],
  };
  const BLICKE = {
    vogel: ["Vogelperspektive", "Steil von oben. Die Figur wirkt klein und verloren."],
    aufsicht: ["Aufsicht", "Leicht von oben. Man schaut ein wenig auf die Figur herab."],
    normal: ["Normalperspektive", "Auf Augenhöhe. So sehen wir uns jeden Tag, es wirkt neutral."],
    untersicht: ["Untersicht", "Leicht von unten. Die Figur wirkt selbstbewusst."],
    frosch: ["Froschperspektive", "Vom Boden steil nach oben. Die Figur wirkt riesig und mächtig."],
  };
  const REIHE = Object.keys(GROESSEN);
  // Ab welchem Anteil r = Höhe des Bildes : Größe der Figur
  const GRENZEN = [0.19, 0.4, 0.7, 1.1, 2, 5];

  /* Welche Einstellung ist das? st: { ab (Abstand zur Bildmitte in Metern), hoch (Grad über der Waagerechten), weite } */
  function deute(st, weite = 32) {
    const davor = Math.max(0.05, st.ab - (st.ab < 3 ? 0.25 : 0));
    const r = (2 * davor * Math.tan((weite * Math.PI) / 360)) / H;
    const i = GRENZEN.findIndex(g => r < g);
    const groesse = [...REIHE].reverse()[i < 0 ? 6 : i];
    const w = st.hoch;
    const perspektive =
      w >= 48 ? "vogel" : w > 14 ? "aufsicht" : w >= -9 ? "normal" : w > -25 ? "untersicht" : "frosch";
    return { groesse, perspektive, r };
  }

  /* Aus Abstand, Höhe und Richtung wird eine Kamera. Näher heran wandert die Bildmitte vom Bauch zum Gesicht. */
  function kran(st, ort = [0, -1.4], weite = 32) {
    const G = RAUM.G;
    const k = Math.max(0, Math.min(1, (3.6 - st.ab) / 2.6));
    const auge = Math.max(0, Math.min(1, (0.84 - st.ab) / 0.22)); // ganz nah: auf ein Auge
    const ziel = [ort[0] - 0.17 * auge, ort[1], 0.74 + 0.46 * k + 0.02 * auge];
    const [h, d] = [st.hoch * G, st.rund * G];
    const o = [
      ziel[0] + st.ab * Math.cos(h) * Math.sin(d),
      ziel[1] - st.ab * Math.cos(h) * Math.cos(d),
      ziel[2] + st.ab * Math.sin(h),
    ];
    if (o[2] < 0.07) o[2] = 0.07;
    const wohin = [ziel[0] - o[0], ziel[1] - o[1], ziel[2] - o[2]];
    return {
      x: o[0],
      y: o[1],
      z: o[2],
      dreh: -st.rund,
      neig: Math.atan2(wohin[2], Math.hypot(wohin[0], wohin[1])) / G,
      weite,
      // So steil schaut die Kamera wirklich, der Boden begrenzt den Winkel
      hoch: -Math.atan2(wohin[2], Math.hypot(wohin[0], wohin[1])) / G,
    };
  }
  const meter = x => Math.exp(Math.log(0.42) + x * (Math.log(19) - Math.log(0.42))); // Regler 0 bis 1
  const regler = ab => (Math.log(ab) - Math.log(0.42)) / (Math.log(19) - Math.log(0.42));

  /* ---------- Kamerabewegungen: von → bis, dazu der Weg auf der Karte ---------- */
  const FIG = [0, -1.4];
  const WEGE = {
    schwenk: {
      art: "Schwenk",
      von: { x: 0, y: -6, z: 1.3, dreh: -34, neig: 0, weite: 34 },
      bis: { x: 0, y: -6, z: 1.3, dreh: 30, neig: 0, weite: 34 },
      satz: "Die Kamera steht fest und dreht sich nur, so wie du den Kopf drehst.",
    },
    neigen: {
      art: "Neigen",
      von: { x: 0.2, y: -3.3, z: 0.9, dreh: -3, neig: -22, weite: 30 },
      bis: { x: 0.2, y: -3.3, z: 0.9, dreh: -3, neig: 26, weite: 30 },
      satz: "Ein Schwenk von unten nach oben. Auch hier bleibt die Kamera an ihrem Platz.",
    },
    fahrt: {
      art: "Fahrt",
      von: { x: 1.1, y: -11, z: 1.2, dreh: 0, neig: 0, weite: 34, ziel: true },
      bis: { x: 0.35, y: -3.2, z: 1.15, dreh: 0, neig: 0, weite: 34, ziel: true },
      satz: "Die Kamera bewegt sich selbst durch den Raum. Der Brunnen dahinter rückt zur Seite und wird langsamer größer als Axel.",
    },
    zoom: {
      art: "Zoom",
      von: { x: 1.1, y: -11, z: 1.2, dreh: 0, neig: 0, weite: 34, ziel: true },
      bis: { x: 1.1, y: -11, z: 1.2, dreh: 0, neig: 0, weite: 9.5, ziel: true },
      satz: "Nur das Objektiv arbeitet, die Kamera steht still. Alles wird gleich schnell größer, als käme dir ein Foto entgegen.",
    },
    umkreisung: {
      art: "Umkreisung",
      kreis: true,
      satz: "Die Kamera fährt im Kreis um die Figur herum. Das passt zu großen Momenten.",
    },
    parallel: {
      art: "Parallelfahrt",
      geht: true,
      von: { x: -4, y: -6.4, z: 1.2, dreh: 0, neig: -2, weite: 30 },
      bis: { x: 4, y: -6.4, z: 1.2, dreh: 0, neig: -2, weite: 30 },
      satz: "Die Kamera fährt neben der Figur her. Axel bleibt in der Bildmitte, der Hintergrund zieht vorbei.",
    },
  };
  const mische = (a, b, x) => Object.fromEntries(Object.keys(a).map(k => [k, a[k] + (b[k] - a[k]) * x]));
  function wegkamera(W, x) {
    const s = x * x * (3 - 2 * x);
    if (W.kreis) return { ...kran({ ab: 3.6, hoch: 8, rund: -20 + 300 * x }, FIG, 34) };
    const K = mische({ ...W.von, ziel: 0 }, { ...W.bis, ziel: 0 }, s);
    if (W.von.ziel) {
      K.dreh = Math.atan2(FIG[0] - K.x, FIG[1] - K.y) / RAUM.G;
      K.neig = Math.atan2(1.0 - K.z, FIG[1] - K.y) / RAUM.G;
    }
    return K;
  }

  const SCHWELLE = 300; // So viele Millisekunden zeigt das Blitzlicht
  // Die Karte von oben, fast ohne Perspektive. weite bestimmt, wie viel darauf passt
  const KARTEN = {
    achse: { x: 0, y: -1.3, z: 46, dreh: 0, neig: -90, weite: 10.8 },
    bewegung: { x: 0, y: -4.6, z: 46, dreh: 0, neig: -90, weite: 18.5 },
  };

  KI.PROGRAMME.kamera = {
    name: "Kamerakran",
    bau(raum, d, W) {
      const modus = d.modus || "groesse";
      const q = x => raum.querySelector(x);
      const ruhig = KI.ruhig();
      const sammeln = { groesse: REIHE, perspektive: ["vogel", "normal", "frosch"] }[modus];
      const NAME = { ...GROESSEN, ...BLICKE };
      const w = {
        modus,
        fotos: [],
        richtig: 0,
        fehler: 0,
        st: { ab: 6.5, hoch: 4, rund: 0, ...d.start },
        runde: 0,
        wen: "beide",
        ort: { x: 0.4, y: -4.6 }, // Kamera auf der Karte
        figur: d.figur || "axel",
        platz: d.platz || "see",
        gitter: false,
        hat: k => w.fotos.some(f => f.groesse == k || f.perspektive == k),
      };
      const achse = modus == "achse";
      const weg = modus == "bewegung";
      const KARTE = KARTEN[modus];
      const runden = modus == "ansage" ? d.ansagen : weg ? d.filme : [];

      raum.innerHTML = `${W.kopf(`<b class="fk-titel"></b><span class="fk-stand"></span>`)}
        <div class="fk ${achse ? "fk-karte-da" : ""}">
          <div class="fk-sucher"><canvas class="fk-bild" tabindex="0" role="img" aria-label="Sucher der Kamera"></canvas><i class="fk-ecken" aria-hidden="true"></i><span class="fk-rec" aria-hidden="true">${weg ? "PLAY" : "REC"}</span><div class="fk-blitz" hidden></div>
          ${weg ? '<canvas class="fk-plan fk-klein" role="img" aria-label="Der Weg der Kamera von oben"></canvas>' : `<button type="button" class="ki-haupt fk-aus" data-tat="foto">${FILM.symbol("foto")}<span>Aufnehmen</span></button>`}</div>
          ${
            achse
              ? '<div class="fk-karte"><canvas class="fk-plan" role="img" aria-label="Das Filmset von oben"></canvas><p class="fk-legende">Zieh die Kamera über die Karte. Die gestrichelte Linie ist die <b>Handlungsachse</b>.</p></div>'
              : ""
          }
          <div class="fk-regler">${
            achse
              ? `<div class="fk-wahl" role="group" aria-label="Wohin schaut die Kamera?"><span>Zeig:</span>${[
                  ["beide", "beide"],
                  ["axel", "Frosch"],
                  ["grazia", "Prinzessin"],
                ]
                  .map(([k, n]) => `<button type="button" data-wen="${k}">${n}</button>`)
                  .join("")}</div>${FILM.knopf("reihe", "spiel", "Bilder hintereinander")}`
              : weg
                ? `<div class="fk-wahl fk-antworten" role="group" aria-label="Welche Bewegung ist das?">${["Schwenk", "Neigen", "Fahrt", "Zoom", "Umkreisung", "Parallelfahrt"].map(n => `<button type="button" data-art="${n}">${n}</button>`).join("")}</div>${FILM.knopf("nochmal", "spiel", "Noch einmal")}${FILM.knopf("weiter", "rechts", "Nächster Film", "ki-haupt")}`
                : `<label><span>Abstand</span><em>nah</em><input type="range" data-r="ab" min="0" max="1" step="0.004"><em>fern</em></label>
                   <label><span>Höhe der Kamera</span><em>Boden</em><input type="range" data-r="hoch" min="-50" max="80" step="1"><em>Himmel</em></label>
                   <label><span>Rundherum</span><em>links</em><input type="range" data-r="rund" min="-180" max="180" step="1"><em>rechts</em></label>`
          }</div>
          ${
            modus == "frei"
              ? `<div class="fk-frei"><label>Wer? <select data-s="figur">${[
                  ["axel", "Axel Lotl"],
                  ["frosch", "Axel als Frosch"],
                  ["grazia", "Grazia Ös"],
                  ["adebar", "Adebar"],
                  ["gerd", "Gerd Äusch"],
                  ["paula", "Paula Quappe"],
                ]
                  .map(([k, n]) => `<option value="${k}">${n}</option>`)
                  .join(
                    "",
                  )}</select></label><label>Wo? <select data-s="platz"><option value="see">am Brunnen</option><option value="schloss">im Schloss</option></select></label><label><input type="checkbox" data-s="gitter"> Drittelraster</label></div>`
              : ""
          }
          <ol class="fk-streifen"></ol>
        </div>`;

      const c = q(".fk-bild");
      const x = c.getContext("2d");
      const plan = q(".fk-plan");
      const px = plan?.getContext("2d");
      let neu = true;
      let film = null; // laufende Kamerafahrt: { ab: Zeitpunkt }
      let reihe = null; // Bilder hintereinander zeigen

      /* ---------- Was im Set steht ---------- */
      const puppe = (b, t) => {
        const atem = ruhig ? 0 : Math.sin(t * 2.2) * 0.012;
        const pose = { zu: !ruhig && t % 4.2 < 0.13, wind: ruhig ? 0 : Math.sin(t * 1.7), quetsch: 1 + atem };
        const wer = w.figur == "frosch" ? "axel" : w.figur;
        FIGUR[wer](b, { ...pose, kostuem: w.figur == "frosch" });
      };
      const baue = (t, K) => {
        const b = RAUM.bau();
        if (w.platz == "schloss") {
          SET.saal(b, { tisch: false });
          b.in([FIG[0], FIG[1], 0], () => puppe(b, t));
          return [b.teile, KLIPP.SAAL];
        }
        SET.wald(b, { t: ruhig ? 0 : t, weit: true, set: achse });
        if (achse) {
          b.in(
            [-0.85, -1.4, 0],
            () =>
              FIGUR.axel(b, {
                kostuem: true,
                vorn: [0, 30],
                mund: ruhig ? 0 : Math.max(0, Math.sin(t * 9)) * (t % 4 < 2),
              }),
            { z: 90 },
          );
          b.in(
            [0.85, -1.4, 0],
            () => FIGUR.grazia(b, { mund: ruhig ? 0 : Math.max(0, Math.sin(t * 9)) * (t % 4 > 2) }),
            { z: -90 },
          );
        } else if (film?.W.geht) {
          b.in(
            [K.x, -1.4, 0.03 * Math.abs(Math.sin(t * 8))],
            () =>
              FIGUR.axel(b, {
                lauf: Math.sin(t * 8),
                arm: [20, 20],
                vorn: [25 * Math.sin(t * 8), -25 * Math.sin(t * 8)],
              }),
            { z: 84 },
          );
        } else b.in([FIG[0], FIG[1], 0], () => puppe(b, t));
        return [b.teile, KLIPP.WIESE];
      };
      const PERSON = { axel: [-0.85, -1.4, 1.12], grazia: [0.85, -1.4, 1.3], beide: [0, -1.4, 0.92] };
      const achsenkamera = (o = w.ort, wen = w.wen) => {
        const p = PERSON[wen];
        const K = KLIPP.auf(o.x, o.y, 1.3, p, wen == "beide" ? 42 : 24);
        // Immer gleich groß: Wer näher steht, nimmt einen größeren Bildwinkel
        const e = Math.hypot(p[0] - o.x, p[1] - o.y);
        K.weite = Math.max(12, Math.min(70, (2 * Math.atan((wen == "beide" ? 1.15 : 0.5) / e)) / RAUM.G));
        return K;
      };
      const kamera = () => (achse ? achsenkamera() : kran(w.st, FIG));

      /* ---------- Malen ---------- */
      const drittel = (b, h) => {
        x.strokeStyle = "rgba(255,255,255,.75)";
        x.lineWidth = Math.max(1, h / 300);
        x.beginPath();
        for (const i of [1, 2]) {
          x.moveTo((b * i) / 3, 0);
          x.lineTo((b * i) / 3, h);
          x.moveTo(0, (h * i) / 3);
          x.lineTo(b, (h * i) / 3);
        }
        x.stroke();
      };
      const maleKarte = (t, K, spur) => {
        FILM.passe(plan, 900);
        const [b, h] = [plan.width, plan.height];
        const [dinge, o] = baue(t, K);
        const klein = dinge.filter(g => Math.hypot(g.mitte[0], g.mitte[1]) < 14 || g.vor < -300);
        RAUM.male(px, b, h, KARTE, klein, { ...o, dick: h / 260 });
        const P = (a, c_) => RAUM.punkt(KARTE, b, h, [a, c_, 0.2]);
        const s = h / 260;
        if (achse) {
          const [A, B] = [P(-6, -1.4), P(6, -1.4)];
          px.setLineDash([9 * s, 7 * s]);
          px.lineWidth = 3.5 * s;
          px.strokeStyle = "#a5140d";
          px.beginPath();
          px.moveTo(A[0], A[1]);
          px.lineTo(B[0], B[1]);
          px.stroke();
          px.setLineDash([]);
        }
        if (spur) {
          px.lineWidth = 3 * s;
          px.strokeStyle = "#1d7ca1";
          px.beginPath();
          spur.forEach((p, i) => px[i ? "lineTo" : "moveTo"](...P(p[0], p[1]).slice(0, 2)));
          px.stroke();
        }
        // Die Kamera mit ihrem Blickfeld
        const [kx, ky] = P(K.x, K.y);
        const halb = Math.atan(Math.tan((K.weite * RAUM.G) / 2) * (16 / 9));
        const weit = 90 * s;
        const r = K.dreh * RAUM.G;
        px.fillStyle = "rgba(255,210,31,.42)";
        px.strokeStyle = "rgba(17,24,27,.55)";
        px.lineWidth = 1.4 * s;
        px.beginPath();
        px.moveTo(kx, ky);
        for (const v of [-halb, 0, halb]) px.lineTo(kx + Math.sin(r + v) * weit, ky - Math.cos(r + v) * weit);
        px.closePath();
        px.fill();
        px.stroke();
        px.save();
        px.translate(kx, ky);
        px.rotate(r);
        px.scale(s * 1.25, s * 1.25);
        px.fillStyle = "#263238";
        px.strokeStyle = "#11181b";
        px.lineWidth = 2;
        px.beginPath();
        px.roundRect ? px.roundRect(-9, -8, 18, 20, 4) : px.rect(-9, -8, 18, 20);
        px.fill();
        px.fillStyle = "#ffd21f";
        px.beginPath();
        px.rect(-5, -15, 10, 8);
        px.fill();
        px.stroke();
        px.restore();
      };
      let uhr = 0;
      const male = t => {
        FILM.passe(c, 1100);
        const [b, h] = [c.width, c.height];
        let K = kamera();
        let spur = null;
        if (reihe) {
          const f = w.fotos[Math.floor((performance.now() - reihe.ab) / 1300)];
          if (!f) {
            reihe = null;
            zeige();
          } else K = achsenkamera(f.ort, f.wen);
        }
        if (film) {
          const s = Math.min(1, (performance.now() - film.ab) / (ruhig ? 6000 : 3200));
          K = wegkamera(film.W, s);
          spur = Array.from({ length: 31 }, (_, i) => wegkamera(film.W, (i / 30) * s)).map(p => [p.x, p.y]);
        }
        const [dinge, o] = baue(t, K);
        RAUM.male(x, b, h, K, dinge, o);
        if (w.gitter) drittel(b, h);
        if (plan && (!weg || film?.offen)) maleKarte(t, K, spur);
      };
      W.takt(ms => {
        // Zwölf Bilder in der Sekunde genügen, solange niemand etwas bewegt
        if (!neu && !film && !reihe && ms - uhr < 85) return;
        uhr = ms;
        neu = false;
        male(ms / 1000);
      });

      /* ---------- Aufnehmen und auswerten ---------- */
      const blitz = () => {
        const z = q(".fk-blitz");
        if (!z || ruhig) return;
        z.hidden = false;
        setTimeout(() => (z.hidden = true), SCHWELLE);
      };
      const bildchen = () => {
        const k = document.createElement("canvas");
        [k.width, k.height] = [192, 108];
        const K = kamera();
        const [dinge, o] = baue(1, K);
        RAUM.male(k.getContext("2d"), 192, 108, K, dinge, { ...o, dick: 0.8 });
        return k.toDataURL("image/jpeg", 0.82);
      };
      const nahdran = (soll, ist, r) => {
        const [a, b] = [REIHE.indexOf(soll), REIHE.indexOf(ist)];
        return a == b ? "" : b < a ? "Geh näher heran." : "Geh weiter weg." + (r < 0 ? "" : "");
      };
      const WINKEL = { vogel: 2, aufsicht: 1, normal: 0, untersicht: -1, frosch: -2 };
      function foto() {
        const K = kamera();
        const url = bildchen();
        blitz();
        if (achse) {
          const p = PERSON[w.wen];
          const gesicht =
            w.wen == "beide" ||
            (w.wen == "axel" ? w.ort.x - p[0] : p[0] - w.ort.x) >
              0.25 * Math.hypot(w.ort.x - p[0], w.ort.y - p[1]);
          if (w.fotos.length >= 4) w.fotos = [];
          w.fotos.push({
            url,
            wen: w.wen,
            seite: w.ort.y < -1.4 ? "vorn" : "hinten",
            gesicht,
            ort: { ...w.ort },
          });
          const [v, f] = w.fotos.slice(-2);
          W.melde(
            f && v.seite != f.seite
              ? "<b>Achsensprung!</b> Die Kamera steht jetzt auf der anderen Seite der Linie. Im Film tauschen die beiden plötzlich die Plätze."
              : gesicht
                ? "Im Kasten. Die Kamera steht " + (w.ort.y < -1.4 ? "vor" : "hinter") + " der Linie."
                : "Aufgenommen, aber man sieht nur den Hinterkopf.",
            f && v.seite != f.seite ? "nein" : "ja",
          );
        } else {
          const E = deute({ ab: w.st.ab, hoch: K.hoch });
          const f = { ...E, url };
          if (modus == "ansage") {
            const [g, p] = runden[w.runde] || [];
            if (!g) return;
            const [okG, okP] = [!g || g == E.groesse, !p || p == E.perspektive];
            if (okG && okP) {
              w.fotos.push(f);
              w.richtig++;
              w.runde++;
              W.melde(
                w.runde < runden.length
                  ? `<b>Gekauft!</b> Das ist ${GROESSEN[E.groesse][0]}${p ? ", " + BLICKE[p][0] : ""}. Und gleich weiter.`
                  : "<b>Danke, das war’s!</b> Alle Einstellungen sind im Kasten.",
                "ja",
              );
            } else {
              w.fehler++;
              W.melde(
                `Noch nicht. Das ist ${GROESSEN[E.groesse][0]}${p ? ", " + BLICKE[E.perspektive][0] : ""}. ${okG ? "" : nahdran(g, E.groesse, 0)} ${okP ? "" : WINKEL[p] > WINKEL[E.perspektive] ? "Die Kamera muss höher." : "Die Kamera muss tiefer."}`,
                "nein",
              );
            }
          } else if (sammeln) {
            const k = modus == "perspektive" ? E.perspektive : E.groesse;
            const schon = w.fotos.findIndex(y => y[modus == "perspektive" ? "perspektive" : "groesse"] == k);
            const neues = schon < 0 && sammeln.includes(k);
            if (schon >= 0) w.fotos[schon] = f;
            else if (sammeln.includes(k)) w.fotos.push(f);
            W.melde(
              `<b>${NAME[k][0]}.</b> ${NAME[k][1]}${neues ? "" : schon >= 0 ? " Das Bild hast du schon, das neue ersetzt es." : modus != "perspektive" ? "" : w.st.hoch < -30 ? " Tiefer geht es nicht, da ist der Boden. Geh <b>näher</b> heran, dann schaut die Kamera steiler nach oben." : " Gesucht sind die drei deutlichen Fälle: ganz oben, Augenhöhe, ganz unten."}`,
              neues ? "ja" : "",
            );
          } else {
            if (w.fotos.length >= 8) w.fotos.shift();
            w.fotos.push(f);
            W.melde(
              `${GROESSEN[E.groesse][0]}, ${BLICKE[E.perspektive][0]}. Tippe unten auf ein Bild, dann wird es gespeichert.`,
              "ja",
            );
          }
        }
        neu = true;
        zeige();
        W.pruefe();
      }

      /* ---------- Kamerabewegungen erkennen ---------- */
      const starte = () => {
        const n = runden[w.runde];
        film = {
          W: WEGE[n],
          ab: performance.now() + 250,
          offen: film?.nr == w.runde && film.offen,
          nr: w.runde,
        };
        plan.hidden = !film.offen;
      };
      const rate = art => {
        if (!film || film.offen) return;
        const ok = art == film.W.art;
        q(`[data-art="${art}"]`).classList.add(ok ? "ja" : "nein");
        if (ok) {
          film.offen = true;
          w.richtig++;
          starte();
          W.melde(`<b>Genau, ${art}.</b> ${film.W.satz} Die kleine Karte zeigt ihren Weg von oben.`, "ja");
        } else {
          w.fehler++;
          W.melde(
            art == "Zoom" || film.W.art == "Zoom"
              ? "Achte auf den Brunnen hinter Axel: Verschiebt er sich gegen Axel, hat sich die Kamera bewegt."
              : "Noch nicht. Schau noch einmal hin: Bewegt sich die Kamera, oder dreht sie sich nur?",
            "nein",
          );
        }
        zeige();
        W.pruefe();
      };

      /* ---------- Anzeige ---------- */
      function zeige() {
        const titel = {
          groesse: "Sieben Bilder für den Filmstreifen",
          perspektive: "Drei Perspektiven",
          ansage: "Paula ruft",
          bewegung: "Was macht die Kamera?",
          achse: "Ein Gespräch am Brunnen",
          frei: "Kamerakran",
        }[modus];
        q(".fk-titel").textContent = titel;
        let stand = "";
        if (modus == "ansage") {
          const [g, p] = runden[w.runde] || [];
          stand = g
            ? `<mark>${GROESSEN[g][0]}${p ? " aus der " + BLICKE[p][0] : ""}!</mark> ${w.runde + 1} von ${runden.length}`
            : "Alles im Kasten";
        } else if (weg) stand = `Film ${Math.min(w.runde + 1, runden.length)} von ${runden.length}`;
        else if (sammeln) stand = `${w.fotos.length} von ${sammeln.length}`;
        q(".fk-stand").innerHTML = stand;
        raum.querySelectorAll("[data-r]").forEach(r => {
          r.value = r.dataset.r == "ab" ? regler(w.st.ab) : w.st[r.dataset.r];
        });
        raum
          .querySelectorAll("[data-wen]")
          .forEach(k => k.setAttribute("aria-pressed", k.dataset.wen == w.wen));
        const s = q(".fk-streifen");
        const feld = (f, name) =>
          `<li${f ? ' class="da"' : ""}>${f ? (modus == "frei" ? `<button type="button" data-speicher="${w.fotos.indexOf(f)}" title="Bild speichern"><img src="${f.url}" alt=""></button>` : `<img src="${f.url}" alt="">`) : "<i>?</i>"}<span>${name}</span></li>`;
        s.hidden = weg;
        if (sammeln)
          s.innerHTML = sammeln
            .map(k =>
              feld(
                w.fotos.find(f => f.groesse == k || f.perspektive == k),
                NAME[k][0],
              ),
            )
            .join("");
        else if (achse)
          s.innerHTML = [0, 1, 2, 3]
            .map(i =>
              feld(
                w.fotos[i],
                w.fotos[i]
                  ? { beide: "beide", axel: "Frosch", grazia: "Prinzessin" }[w.fotos[i].wen]
                  : `Bild ${i + 1}`,
              ),
            )
            .join("");
        else s.innerHTML = w.fotos.map(f => feld(f, GROESSEN[f.groesse][0])).join("");
        if (achse) q('[data-tat="reihe"]').disabled = w.fotos.length < 2;
        if (weg) {
          q('[data-tat="weiter"]').hidden = !film?.offen || w.runde >= runden.length - 1;
          raum.querySelectorAll("[data-art]").forEach(k => {
            k.disabled = !!film?.offen && k.dataset.art != film.W.art;
            if (!film?.offen && !k.classList.contains("nein")) k.classList.remove("ja");
          });
        }
      }

      /* ---------- Bedienen ---------- */
      const klemme = () => {
        w.st.ab = KI.klemme(w.st.ab, 0.42, 19);
        w.st.hoch = KI.klemme(w.st.hoch, -50, 80);
        w.st.rund = ((((w.st.rund + 180) % 360) + 360) % 360) - 180;
      };
      raum.addEventListener("input", e => {
        const r = e.target.dataset.r;
        if (!r) return;
        w.st[r] = r == "ab" ? meter(+e.target.value) : +e.target.value;
        klemme();
        neu = true;
      });
      raum.addEventListener("change", e => {
        const s = e.target.dataset.s;
        if (!s) return;
        w[s] = s == "gitter" ? e.target.checked : e.target.value;
        neu = true;
        W.merke();
      });
      raum.addEventListener("click", e => {
        const k = e.target.closest("button");
        if (!k) return;
        if (k.dataset.tat == "foto") foto();
        else if (k.dataset.wen) {
          w.wen = k.dataset.wen;
          neu = true;
          zeige();
        } else if (k.dataset.tat == "reihe") reihe = { ab: performance.now() };
        else if (k.dataset.art) rate(k.dataset.art);
        else if (k.dataset.tat == "nochmal") starte();
        else if (k.dataset.tat == "weiter") {
          w.runde++;
          film = null;
          raum.querySelectorAll("[data-art]").forEach(a => a.classList.remove("ja", "nein"));
          starte();
          zeige();
        } else if (k.dataset.speicher) {
          const g = document.createElement("canvas");
          [g.width, g.height] = [1280, 720];
          const f = w.fotos[+k.dataset.speicher];
          const b = new Image();
          b.onload = () => {
            g.getContext("2d").drawImage(b, 0, 0, 1280, 720);
            g.toBlob(y => FILM.lade(y, `Einstellung ${GROESSEN[f.groesse][0]}.png`));
          };
          b.src = f.url;
        }
      });
      if (!achse && !weg) {
        let von = null;
        FILM.ziehe(c, {
          ab: () => void (von = { ...w.st }),
          zug: (dx, dy) => {
            w.st.rund = von.rund - dx * 0.35;
            w.st.hoch = von.hoch + dy * 0.3;
            klemme();
            neu = true;
            zeige();
          },
        });
        c.addEventListener(
          "wheel",
          e => {
            e.preventDefault();
            w.st.ab *= Math.exp(Math.sign(e.deltaY) * 0.09);
            klemme();
            neu = true;
            zeige();
          },
          { passive: false },
        );
        c.addEventListener("keydown", e => {
          const z = {
            ArrowLeft: ["rund", -6],
            ArrowRight: ["rund", 6],
            ArrowUp: ["hoch", 4],
            ArrowDown: ["hoch", -4],
          }[e.key];
          if (z) w.st[z[0]] += z[1];
          else if (e.key == "+") w.st.ab *= 0.88;
          else if (e.key == "-") w.st.ab *= 1.14;
          else return;
          e.preventDefault();
          e.stopPropagation(); // sonst blättert die Seite um
          klemme();
          neu = true;
          zeige();
        });
      }
      if (achse) {
        const setz = e => {
          const r = plan.getBoundingClientRect();
          const massstab = (2 * KARTE.z * Math.tan((KARTE.weite * RAUM.G) / 2)) / r.height;
          setzOrt(
            KARTE.x + (e.clientX - r.left - r.width / 2) * massstab,
            KARTE.y - (e.clientY - r.top - r.height / 2) * massstab,
          );
        };
        plan.tabIndex = 0;
        FILM.ziehe(plan, { ab: setz, zug: (dx, dy, e) => setz(e) });
        plan.addEventListener("keydown", e => {
          const z = { ArrowLeft: [-0.3, 0], ArrowRight: [0.3, 0], ArrowUp: [0, 0.3], ArrowDown: [0, -0.3] }[
            e.key
          ];
          if (!z) return;
          e.preventDefault();
          e.stopPropagation();
          setzOrt(w.ort.x + z[0], w.ort.y + z[1]);
        });
      }
      function setzOrt(a, b) {
        // Nicht durch die Figuren und nicht durch den Brunnen
        for (const [fx, fy, r] of [
          [-0.85, -1.4, 0.75],
          [0.85, -1.4, 0.75],
          [0, 1.2, 1.15],
        ]) {
          const e = Math.hypot(a - fx, b - fy);
          if (e < r) [a, b] = e > 0.01 ? [fx + ((a - fx) / e) * r, fy + ((b - fy) / e) * r] : [fx, fy - r];
        }
        w.ort = { x: KI.klemme(a, -6, 6), y: KI.klemme(b, -5.6, 4.2) };
        neu = true;
      }

      if (weg) starte();
      zeige();
      Object.assign(w, {
        stell(st) {
          Object.assign(w.st, st);
          neu = true;
          zeige();
        },
        stellOrt(a, b, wen) {
          setzOrt(a, b);
          if (wen) w.wen = wen;
          zeige();
        },
        foto,
        rate,
        weiter: () => q('[data-tat="weiter"]')?.click(),
        loese() {
          if (modus == "groesse")
            for (const ab of [15, 8, 3.6, 2.15, 1.45, 0.92, 0.5]) (w.stell({ ab, hoch: 3 }), foto());
          if (modus == "perspektive")
            for (const [ab, hoch] of [
              [5, 70],
              [3, 3],
              [1.9, -50],
            ])
              (w.stell({ ab, hoch }), foto());
          if (modus == "ansage")
            runden.forEach(([g, p]) => {
              const ab = {
                weit: 15,
                totale: 7,
                halbtotale: 3.6,
                halbnah: 2.2,
                nah: 1.45,
                gross: 0.92,
                detail: 0.5,
              }[g || "halbnah"];
              w.stell({
                ab,
                hoch: { vogel: 66, aufsicht: 30, normal: 2, untersicht: -17, frosch: -50 }[p || "normal"],
              });
              foto();
            });
          if (weg)
            runden.slice(w.runde).forEach((n, i, L) => {
              rate(WEGE[n].art);
              if (i < L.length - 1) w.weiter();
            });
        },
        stand: () => ({
          fotos: w.fotos,
          richtig: w.richtig,
          fehler: w.fehler,
          runde: w.runde,
          st: w.st,
          wen: w.wen,
          ort: w.ort,
          figur: w.figur,
          platz: w.platz,
          offen: !!film?.offen,
        }),
        setze(s) {
          const { offen, ...rest } = s;
          Object.assign(w, rest);
          if (weg) {
            film = offen ? { offen: true, nr: w.runde, W: WEGE[runden[w.runde]] } : null;
            starte();
          }
          neu = true;
          zeige();
        },
      });
      return w;
    },
  };
  KI.Kamera = { deute, kran, GROESSEN, BLICKE, REIHE, WEGE, wegkamera, meter, regler };
}

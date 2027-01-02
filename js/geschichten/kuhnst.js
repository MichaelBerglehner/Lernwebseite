/* Das ist Kuhnst!: die Übersicht von Modul 2.8.1.

   Die Pixelalm mit vierzehn Kühen. Die Kuhwaschanlage stand auf „Weißwäsche“, jetzt sind alle weiß. Jede geschaffte Stunde gibt
   einer Kuh ihr Muster zurück: das eigene Bild aus der Werkstatt, wenn es eines gibt, sonst ein Beispiel. Auf „Almabtrieb!“ ziehen
   alle durch München.

   KUEHE     je Stunde { n (Name), f (Haltung), r (schaut nach rechts), x, y, g (Mitte unten und Breite in Prozent,
             breites Bild), a, b (hohes Bild am Handy), muster, lohn (Satz auf der letzten Seite der Stunde) }
             muster: teile (so heißen die eigenen Bilder, kuhnst: "herz" steht beim Schritt in den Inhalten), q (Breite einer
             Kachel in Prozent der Kuh), hoch (Höhe durch Breite), versetzt (zwei Bilder im Wechsel), px (Kästchen scharf lassen),
             grund (Farbe oder Bild darunter), art "foto" oder "druck": ein einzelnes großes Bild auf dem Bauch
   SAETZE    je nach Zahl der geschafften Stunden [Figur, Name, was sie sagt]
   Die Bilder zeichnet erzeuger/bilder-2-8-1.py.

   Die eigenen Bilder bleiben im Arbeitsspeicher. Nur mit Häkchen merkt sie sich der Browser auf diesem Gerät, verschickt werden
   sie nie.
   KUHNST.eigene[3].tasse                 Adresse eines eigenen Bilds
   KUHNST.haenge(3, "tasse", leinwand)   ein Bild aus einer Werkstatt oder einem Spiel auf die Kuh der Stunde 3 legen
   KUHNST.kuh(3, { da: true })           die Kuh als SVG, auch für andere Seiten (Ausstellungstafel, Spiele) */
const KUHNST = (() => {
  const B = "bilder/kuhnst/";
  const F = "bilder/figuren/";
  const BILDER = "kuhnst281-bilder";
  const kuehe = (n, f, r, [x, y, g], [a, b], muster, lohn) => ({ n, f, r, x, y, g, a, b, muster, lohn });
  const KUEHE = [
    kuehe(
      "Karola",
      "steht",
      0,
      [10, 62.5, 16.5],
      [18, 36],
      { teile: ["pixel", "vektor"], q: 20, versetzt: 1 },
      "Karola trägt jetzt <b>beide Herzen</b>, das eckige und das glatte. P. Ixel und V. Ektor reden trotzdem nicht miteinander.",
    ),
    kuehe(
      "Gitti",
      "steht",
      1,
      [30, 63.5, 16.5],
      [50, 37],
      { teile: ["streifen"], q: 24, hoch: 0.5, px: 1 },
      "Gittis Muster ist bunt und braucht trotzdem <b>fast keinen Speicher</b>. Sie passt jetzt auf einen USB-Stick.",
    ),
    kuehe(
      "Farbiola",
      "grast",
      0,
      [51, 62.5, 16.5],
      [82, 36],
      { teile: ["tasse"], q: 30, hoch: 2 / 3 },
      "Farbiola ist jetzt <b>Pop-Art</b>: viermal dieselbe Tasse, jedes Mal in anderen Farben.",
    ),
    kuehe(
      "Fotini",
      "steht",
      0,
      [71, 63.5, 16.5],
      [18, 52],
      { teile: ["auge"], art: "foto", foto: "bilder/informatik/i281-katzenauge.jpg" },
      "Fotini trägt ihr <b>Lieblingsfoto</b> auf dem Bauch. Die Katze tut so, als wäre das normal.",
    ),
    kuehe(
      "Mona Tage",
      "liegt",
      1,
      [90.5, 62.5, 16.5],
      [50, 53],
      { teile: ["weltall"], art: "druck", grund: "bilder/werkstatt/weltall.jpg" },
      "Mona Tage ist jetzt die <b>Milchstraße</b>. Lachen sieht man sie trotzdem nicht.",
    ),
    kuehe(
      "Elli Pse",
      "steht",
      0,
      [9.5, 81, 18.5],
      [82, 52],
      { teile: ["formen"], q: 30, hoch: 2 / 3 },
      "Elli Pse trägt <b>deine ersten Formen</b>. Jede steht genau dort, wo ihre Zahlen es sagen.",
    ),
    kuehe(
      "Orna Ment",
      "liegt",
      0,
      [29.5, 80.5, 18.5],
      [18, 68.5],
      { teile: ["boden"], q: 24 },
      "Orna Ment ist jetzt <b>gefliest</b>. Eine Fliese hast du gezeichnet, den Rest hat der Computer kopiert.",
    ),
    kuehe(
      "Knotilde",
      "steht",
      1,
      [50, 81.5, 18.5],
      [50, 69],
      { teile: ["herz", "tropfen"], q: 25, versetzt: 1, grund: "#e6f4fb" },
      "Knotilde hat <b>die Kurve gekriegt</b>. Den Knoten im Schwanz behält sie.",
    ),
    kuehe(
      "Vera Inigung",
      "steht",
      0,
      [70.5, 81, 18.5],
      [82, 68],
      { teile: ["mond"], q: 36, hoch: 9 / 16, grund: "#23337a" },
      "Vera Inigung ist jetzt ein <b>Nachthimmel</b>. Plus und Minus haben genügt.",
    ),
    kuehe(
      "Stiftanie",
      "grast",
      1,
      [90, 81.5, 18.5],
      [18, 84],
      { teile: ["sticker"], q: 26, versetzt: 1, grund: "#ffe9a8" },
      "Stiftanie ist voller Kühe. <b>Eine halbe</b> hast du gezeichnet, die andere Hälfte war geschenkt.",
    ),
    kuehe(
      "Genia L.",
      "steht",
      1,
      [13.5, 99.6, 21],
      [50, 85],
      { teile: [], q: 24 },
      "Genia L. steckt voller <b>Ideen</b>. Eine davon wird dein Motiv.",
    ),
    kuehe(
      "Umrissa",
      "steht",
      0,
      [38, 99.6, 21],
      [82, 84],
      { teile: ["motiv"], q: 26, versetzt: 1 },
      "Umrissa trägt <b>dein Motiv</b>. Noch ohne Feinschliff, aber man erkennt es schon.",
    ),
    kuehe(
      "Polly Tur",
      "liegt",
      0,
      [62.5, 99, 21],
      [30, 99.5],
      { teile: ["fertig"], art: "druck", grund: "#fff", q: 20 },
      "Polly Tur glänzt. Dein Motiv ist <b>fertig</b> und funktioniert groß, klein und schwarzweiß.",
    ),
    kuehe(
      "Fina Le",
      "liegt",
      1,
      [87, 99, 21],
      [71, 99.5],
      { teile: ["fertig"], art: "druck", grund: B + "muster-14.svg", q: 20 },
      "Fina Le kommt immer als Letzte. Heute wird sie deshalb <b>am lautesten</b> beklatscht.",
    ),
  ];
  const N = KUEHE.length;
  const SAETZE = [
    ["graf", "Graf Ik", "Vierzehn weiße Kühe auf grüner Wiese? Das ist keine Kuhnst. Das ist Wäsche."],
    ["ixel", "P. Ixel", "Mein Herz besteht aus 256 Kästchen. Das soll mir V. Ektor erst mal nachmachen."],
    ["gams", "J. P. Gams", "Ich habe die Hälfte weggelassen. Hat es jemand gemerkt? Eben."],
    ["rgbaer", "R. G. Bär", "Gelbes Licht? Habe ich nicht. Ich mache Rot und Grün an, dann ist es gelb."],
    ["fotini", "Fotini", "Die Katze hat geblinzelt, gegähnt und den Finger angeleckt. Bild 43 war dann gut."],
    ["gans", "P. N. Gans", "Wo nichts ist, lasse ich auch nichts hin. Man nennt das durchsichtig."],
    [
      "ektor",
      "V. Ektor",
      "Kreis, Mitte 150 | 150, Radius 100. Mehr muss ich nicht wissen, und es ist immer scharf.",
    ],
    ["fink", "G. I. Fink", "Tschilp tschilp tschilp. Tschilp tschilp tschilp. Tschilp tschilp tschilp."],
    [
      "bea-zier",
      "Bea Zier",
      "Geradeaus fliegen kann jede. Ich brauche zwei Griffe und ein bisschen Schwung.",
    ],
    ["yak", "C. M. Yak", "Neongrün? Gibt’s bei mir nicht. Ich drucke, ich leuchte nicht."],
    ["graf", "Graf Ik", "Eine halbe Kuh, gespiegelt. Hm. Aus der Ferne ist das beinahe … nein. Noch nicht."],
    [
      "geier",
      "S. V. Geier",
      "Ich kreise hier seit Stunden in tausend Metern Höhe. Euer Motiv ist von oben noch scharf.",
    ],
    [
      "fuchs-tif",
      "T. I. Fuchs",
      "Ich habe alles eingepackt, jedes einzelne Pixel. Kann mir mal jemand tragen helfen?",
    ],
    ["graf", "Graf Ik", "Dreizehn. Ich habe etwas im Auge. Sicher nur ein Pixel."],
    ["graf-froh", "Graf Ik", "Vierzehn Kühe, vierzehn Werke! Ich nehme alles zurück. Das ist KUHNST!"],
  ];

  /* ---------- Die eigenen Bilder ---------- */
  const eigene = {}; // eigene[3] = { tasse: "data:image/…" }
  const merkt = () => THEMEN.i281.extras?.merkt();
  const sichere = () => {
    if (!merkt()) return;
    try {
      localStorage.setItem(BILDER, JSON.stringify(eigene));
    } catch (e) {
      // Kein Platz oder im ByCS-Kurs: Dann bleiben die Bilder nur bis zum Schließen der Seite da
    }
  };
  try {
    const d = JSON.parse(localStorage.getItem(BILDER) || "null") || {};
    for (const [n, K] of Object.entries(d))
      for (const [k, u] of Object.entries(K || {}))
        if (KUEHE[n - 1]?.muster.teile.includes(k) && /^data:image\/(png|jpeg);base64,[\w+/=]+$/.test(u))
          (eigene[n] ||= {})[k] = u;
  } catch (e) {
    // nichts gespeichert
  }
  const leinwand = (b, h) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(b));
    c.height = Math.max(1, Math.round(h));
    return c;
  };
  // Weißes wird durchsichtig, damit man das Fell dahinter sieht
  function ohneWeiss(c) {
    const g = c.getContext("2d");
    const d = g.getImageData(0, 0, c.width, c.height);
    for (let i = 0; i < d.data.length; i += 4) {
      const m = Math.min(d.data[i], d.data[i + 1], d.data[i + 2]);
      if (m > 236) d.data[i + 3] = Math.min(d.data[i + 3], (255 - m) * 13);
    }
    g.putImageData(d, 0, 0);
    return c;
  }
  // Pop-Art: dasselbe Bild viermal, die Farben werden reihum getauscht
  function popart(c) {
    const [b, h] = [150, 100];
    const k = leinwand(b * 2, h * 2);
    const g = k.getContext("2d");
    [
      [0, 1, 2],
      [2, 0, 1],
      [1, 2, 0],
      [2, 1, 0],
    ].forEach((T, i) => {
      const t = leinwand(b, h);
      const q = t.getContext("2d");
      const m = Math.max(b / c.width, h / c.height);
      q.drawImage(c, (b - c.width * m) / 2, (h - c.height * m) / 2, c.width * m, c.height * m);
      const d = q.getImageData(0, 0, b, h);
      for (let j = 0; j < d.data.length; j += 4) {
        const f = [d.data[j], d.data[j + 1], d.data[j + 2]];
        T.forEach((w, z) => (d.data[j + z] = f[w]));
      }
      q.putImageData(d, 0, 0);
      g.drawImage(t, (i % 2) * b, (i >> 1) * h);
    });
    return k;
  }
  // klar: Der Hintergrund ist schon durchsichtig
  function haenge(n, teil, c, klar) {
    if (!c?.width || !KUEHE[n - 1].muster.teile.includes(teil)) return;
    const M = KUEHE[n - 1].muster;
    const klein = c.width <= 64;
    const m = klein ? 1 : Math.min(1, (M.art || klar ? 420 : 260) / c.width);
    let k = leinwand(c.width * m, c.height * m);
    const g = k.getContext("2d", { willReadFrequently: true });
    g.imageSmoothingEnabled = !klein;
    g.imageSmoothingQuality = "high";
    g.drawImage(c, 0, 0, k.width, k.height);
    if (teil == "tasse") k = popart(k);
    else if (!klar && M.art != "foto" && teil != "boden" && teil != "streifen" && teil != "weltall")
      ohneWeiss(k);
    const foto = ["tasse", "auge", "weltall"].includes(teil);
    (eigene[n] ||= {})[teil] = foto ? k.toDataURL("image/jpeg", 0.86) : k.toDataURL("image/png");
    sichere();
  }
  // Steht bei einem Schritt kuhnst: "herz", kommt das fertige Bild aus der Werkstatt auf die Kuh
  THEMEN.i281.kapitel.forEach((k, i) =>
    k.schritte.forEach(s => {
      if (!s.kuhnst) return;
      const teile = [].concat(s.kuhnst).map(t => t.split(":")); // "fertig:14" legt es auf eine andere Kuh
      const alle = (c, klar) => teile.forEach(([teil, nr]) => haenge(+nr || i + 1, teil, c, klar));
      s.bildFertig = c => {
        if (s.art != "vektor") return alle(c);
        // Vektorgrafiken noch einmal ohne weißes Blatt und ohne Skizze zeichnen, damit Weißes weiß bleibt
        VEKTOR.leinwand(VEKTOR.innen().D, 480, { ohneVorlage: true }).then(k => alle(k, true));
        // Das eigene Motiv geht als Vektorgrafik an Anprobe und Ausstellungstafel
        if (teile.some(([t]) => t == "motiv" || t == "fertig"))
          VEKTOR.svg()
            .then(TAFEL.motivSvg)
            .catch(() => {});
      };
    }),
  );

  /* ---------- Eine Kuh ---------- */
  // Umriss des Körpers wie in erzeuger/bilder-2-8-1.py, 0/0 liegt am Boden zwischen den Beinen
  const RUMPF = {
    steht:
      "M-62 -108C-40 -117 44 -118 68 -109C85 -102 88 -82 84 -60C82 -44 74 -37 60 -36C36 -31 -28 -31 -48 -37C-66 -43 -72 -60 -72 -78C-72 -94 -70 -105 -62 -108Z",
    grast:
      "M-46 -111C-20 -117 44 -118 68 -109C85 -102 88 -82 84 -60C82 -44 74 -37 60 -36C36 -31 -24 -31 -46 -37C-60 -35 -76 -38 -88 -48C-94 -54 -95 -60 -92 -66C-84 -86 -70 -104 -46 -111Z",
    liegt:
      "M-62 -76C-40 -86 46 -88 70 -76C90 -66 96 -44 92 -24C90 -10 80 -4 64 -4H-54C-70 -6 -76 -24 -76 -44C-76 -62 -72 -72 -62 -76Z",
  };
  const [B_, H_] = [286, 246]; // Größe der Dateien kuh-….svg
  let nr = 0;
  const bild = (u, x, y, b, h, px) =>
    `<image href="${u}" x="${x}" y="${y}" width="${b}" height="${h}" preserveAspectRatio="xMidYMid ${h ? "meet" : ""}"${px ? ' style="image-rendering:pixelated"' : ""}/>`;
  // o: { da: hat ein Muster, lauf: geht im Almabtrieb mit, klasse }
  function kuh(n, o = {}) {
    const K = KUEHE[n - 1];
    const k = o.lauf ? { f: "steht", r: 1 } : K;
    const M = K.muster;
    const i = `kn${++nr}`;
    const q = (M.q || 20) * 2.86;
    const [x, y] = [k.r ? 124 : 162, k.f == "liegt" ? 194 : 160]; // Mitte des Bauchs
    const eigen = M.teile.map(t => eigene[n]?.[t]).filter(Boolean);
    const muster = (q, innen, h = q) =>
      `<pattern id="${i}p" width="${q}" height="${h}" patternUnits="userSpaceOnUse" x="${x - q / 2}" y="${y - h / 2}">${innen}</pattern>`;
    const beispiel = (u = `${B}muster-${n}.svg`, w = 56) => muster(w, bild(u, 0, 0, w + 0.4, w + 0.4));
    const foto = u => bild(u, x - 92, y - 62, 184, 124);
    let defs = "";
    let innen = `<rect width="${B_}" height="${H_}" fill="${/^#/.test(M.grund || "") && eigen.length ? M.grund : "#fff"}"/>`;
    const flaeche = `<rect width="${B_}" height="${H_}" fill="url(#${i}p)"/>`;
    if (!o.da) innen += "";
    else if (M.art == "foto") innen += foto(eigen[0] || M.foto);
    else if (M.art == "druck" && (eigen[0] || M.grund[0] != "#")) {
      if (/svg$/.test(M.grund)) {
        defs = beispiel(M.grund);
        innen += flaeche;
      } else if (M.grund[0] != "#") innen += foto(M.grund);
      if (eigen[0])
        innen += M.q ? bild(eigen[0], x - 36, y - 38, 72, 72) : bild(eigen[0], x - 46, y - 32, 92, 62);
    } else if (!eigen.length) {
      defs = beispiel();
      innen += flaeche;
    } else {
      const w = q * (M.versetzt ? 0.46 : 1);
      // Kacheln, die nicht quadratisch sind: M.hoch ist Höhe durch Breite
      const h = q * (M.hoch || 1);
      defs = muster(
        q,
        M.versetzt
          ? bild(eigen[0], q * 0.02, q * 0.02, w, w, n == 1 && !!eigene[1].pixel) +
              bild(eigen[1] || eigen[0], q * 0.52, q * 0.52, w, w)
          : bild(eigen[0], 0, 0, q + 0.3, h + 0.3, M.px),
        h,
      );
      innen += flaeche;
    }
    return `<svg class="kn-bild${o.klasse ? " " + o.klasse : ""}" viewBox="0 0 ${B_} ${H_}" aria-hidden="true"><defs><clipPath id="${i}c"><path d="${RUMPF[k.f]}" transform="${k.r ? "translate(132 236) scale(-1 1)" : "translate(154 236)"}"/></clipPath>${defs}</defs><g clip-path="url(#${i}c)">${innen}</g><image href="${B}${o.lauf ? "lauf" : "kuh"}-${n}.svg" width="${B_}" height="${H_}"/></svg>`;
  }
  /* ---------- Almabtrieb ---------- */
  function zug(G) {
    const da = G.S.fertig;
    const n = G.zaehl();
    const d = document.createElement("dialog");
    d.className = "kn-zug inhalt";
    d.setAttribute("aria-label", "Almabtrieb");
    d.addEventListener("close", () => d.remove());
    d.addEventListener("click", e => e.target == d && d.close());
    const fertig = n == N;
    d.innerHTML = `<div class="kn-strasse" style="--n:${N}"><div class="kn-reihe">${KUEHE.map(
      (k, i) => `<span class="kn-geht" style="--i:${i}">${kuh(i + 1, { da: da[i], lauf: true })}</span>`,
    )
      .reverse()
      .join(
        "",
      )}</div><img class="kn-graf" src="${F}graf${fertig ? "-froh" : ""}.svg" alt=""><p class="kn-ruf">${fertig ? "Das ist <b>KUHNST!</b>" : `Da ${N - n == 1 ? "fehlt noch <b>eine Kuh</b>" : `fehlen noch <b>${N - n} Kühe</b>`}. Das ist keine Kuhnst.`}</p></div><p class="ziele"><button type="button" class="laden nochmal">Noch einmal</button><button type="button" class="hell zu">Schließen</button></p>`;
    document.body.append(d);
    d.querySelector(".zu").onclick = () => d.close();
    d.querySelector(".nochmal").onclick = () => {
      const r = d.querySelector(".kn-strasse");
      r.classList.remove("los");
      void r.offsetWidth; // sonst läuft der Zug kein zweites Mal
      r.classList.add("los");
    };
    d.showModal();
    d.querySelector(".kn-strasse").classList.add("los");
  }

  /* ---------- Übersicht ---------- */
  const G = GESCHICHTE({
    thema: "i281",
    ort: "kuhnst281",
    klasse: "kuhnst",
    mal: 7071067811n,
    dazu: 5772156649n,
    schild: "Bemalt",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const T = THEMEN.i281.kapitel;
      const [wer, name, satz] = SAETZE[n];
      const weiter =
        hier < 0
          ? ""
          : ` <a href="#${p}-i281-${hier + 1}">${n ? `Weiter mit Stunde ${hier + 1}` : "Los mit Stunde 1"}</a>`;
      return `<div class="kn-rahmen"><div class="kn-alm">${KUEHE.map((k, i) => {
        const lage = da[i] ? "bemalt" : i == hier ? "kommt als Nächstes" : "noch weiß";
        return `<a href="#${p}-i281-${i + 1}" class="kn-kuh ${k.f}${k.r ? " rechts" : ""}${da[i] ? " da" : i == hier ? " hier" : ""}" style="--x:${k.x}%;--y:${k.y}%;--g:${k.g}%;--a:${k.a}%;--b:${k.b}%;z-index:${1 + (k.y > 70) + (k.y > 90)}" title="${i + 1}: ${T[i].titel}" aria-label="${i + 1}: ${T[i].titel}, ${k.n}, ${lage}">${kuh(i + 1, { da: da[i] })}<b>${i + 1}</b></a>`;
      }).join(
        "",
      )}${n ? '<button type="button" class="kn-ab">Almabtrieb!</button>' : ""}</div></div><div class="kn-rede" role="status"><img src="${F}${wer}.svg" alt=""><p><b>${name}:</b> „${satz}“${weiter}</p></div><div class="vb-unten"><div class="vb-text"><h3>Das ist Kuhnst!</h3><p>${
        n == N
          ? "Vierzehn Kühe, vierzehn Werke. <b>Drück auf „Almabtrieb!“</b> und schick sie nach München."
          : n
            ? `<b>${n} von ${N}</b> Kühen sind bemalt. Jede trägt, was du in der Stunde gezeichnet hast. Auf „Almabtrieb!“ siehst du deine Herde in München.`
            : "Die Kuhwaschanlage auf der <b>Pixelalm</b> stand auf „Weißwäsche“. Jetzt sind alle vierzehn Kühe weiß, und bald ist Almabtrieb. In jeder Stunde bekommt eine Kuh ihr Muster zurück: deins. In Stunde 11 bis 14 entwirfst du ein Motiv für deinen eigenen Abschluss."
      }</p>${G.eingabe()}</div><div class="kn-dazu"><h4>Was du am Ende kannst</h4><ul><li>Pixelgrafik und Vektorgrafik unterscheiden und richtig einsetzen</li><li>Fotos retten, retuschieren und montieren</li><li>Mit Formen, Pfaden und Verknüpfungen zeichnen</li><li>Farbmodell, Format und Kompression passend wählen</li></ul><p class="ziele"><a class="hell" href="arbeitsblaetter/IT-2-8-1-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      el.querySelector(".kn-ab")?.addEventListener("click", () => zug(G));
      el.querySelector(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked)
          return setTimeout(() => {
            sichere();
            TAFEL.sichere();
          });
        try {
          localStorage.removeItem(BILDER);
        } catch (x) {
          // dann war auch nichts gespeichert
        }
        TAFEL.vergiss();
      });
    },

    ziel: n => `Damit ${KUEHE[n - 1].n} ihr Muster bekommt`,

    lohn(n, G) {
      const z = G.zaehl();
      return [
        kuh(n, { da: true }),
        `${KUEHE[n - 1].lohn} ${z == N ? "Die Herde ist komplett. Drück in der Übersicht auf „Almabtrieb!“" : `${z == 1 ? "Eine Kuh ist" : `${z} Kühe sind`} fertig, ${N - z == 1 ? "eine ist" : `${N - z} sind`} noch weiß.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Eine Kuh ist" : `${z} Kühe sind`} schon bemalt. Deine eigenen Bilder stecken nicht im Code, deshalb siehst du Beispiele.`,

    urkunde: {
      ab: 12,
      knopf: "Kuhnst-Diplom drucken",
      haus: "Galerie Graf Ik, Außenstelle Pixelalm",
      titel: "Das Kuhnst-Diplom",
      satz: (z, M) =>
        `hat in <b>${z} von ${M} Stunden</b> weiße Kühe in Kuhnstwerke verwandelt. Graf Ik hat nur einmal geseufzt.`,
      liste: [
        "Pixelgrafik und Vektorgrafik unterscheiden und passend einsetzen",
        "Auflösung, Farbtiefe, Dateigröße und Kompression beurteilen",
        "Fotos mit Ebenen und Masken bearbeiten",
        "Montagen bauen, Fälschungen erkennen, Rechte beachten",
        "Vektorgrafiken aus Formen, Pfaden und Verknüpfungen zeichnen",
        "Ein eigenes Motiv entwerfen, prüfen und vorstellen",
      ],
      bild: "bilder/figuren/graf-froh.svg",
    },
  });

  return Object.assign(G, { KUEHE, N, SAETZE, B, F, eigene, haenge, kuh, leinwand });
})();

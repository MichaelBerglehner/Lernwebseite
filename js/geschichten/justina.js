/* Justina will zum Mond: die Übersicht von Modul 2.8.4.

   Hinter der Wand im Physiksaal trifft sich die Weltraum-AG der Mäuse. Obermaus Justina ist überzeugt, dass der Mond aus Käse
   ist. Ihre Rakete fliegt mit Käse, und den sollen Besucher auf der Webseite spenden. Je besser die Webseite, desto voller der
   Tank, desto höher der Flug.

   Links steht die Webseite der Mäuse. Sie ist echt: Jede geschaffte Stunde ergänzt ein Stück HTML oder CSS, siehe seite() und
   stil(). Der Knopf </> zeigt den Code dazu. Darunter steht die Crew. Jede Maus wünscht sich etwas, das man in einer der
   nächsten Stunden lernt. Rechts ist das Startfenster: „Testflug!“ zeigt, wie hoch die Rakete schon kommt.

   HOEHE     so hoch fliegt sie nach 0, 1, 2 … Stunden: [Meter, Satz]
   NEU       je Stunde: Was hat sich auf der Webseite getan? [Figur, Satz], steht auf der letzten Seite
   CREW      je Maus: Wünsche als [Stunde, Satz] und was sie sagt, wenn alle erfüllt sind
   Die Bilder zeichnet erzeuger/bilder-2-8-4-maeuse.py. Der Himmel darin hat 14 Stufen mit je STUFE Pixeln. */
const JUSTINA = (() => {
  const ST = 14; // Stunden mit Käse. Die 15. Kachel ist die Probeprüfung
  const STUFE = 150;
  const HOCH = 64 + ST * STUFE + 200;
  const M = "bilder/maeuse/";
  const F = "bilder/figuren/";

  const HOEHE = [
    [0, "Der Tank ist leer. Ohne Käse kein Flug!"],
    [15, "Einmal über das Schuldach. Hopp!"],
    [25, "So hoch wie der Chinaturm. Immerhin!"],
    [99, "Über die Frauenkirche! Die Tauben staunen."],
    [291, "Über den Olympiaturm! München ist ganz klein."],
    [2962, "Über die Zugspitze! Justina winkt dem Gipfelkreuz."],
    [8849, "Über den Mount Everest! Höher ist kein Berg."],
    [11000, "So hoch wie ein Flugzeug. Ein Kind am Fenster winkt."],
    [30000, "So hoch wie ein Wetterballon. Es wird schon dunkel."],
    [100000, "Ab hier heißt es Weltraum!"],
    [400000, "Bei der Raumstation ISS. Bitte leise anklopfen!"],
    [23000000, "Bei den Galileo-Satelliten. Gesteuert werden sie in Oberpfaffenhofen bei München."],
    [36000000, "Bei den Fernsehsatelliten. Krümel sucht seine Serie."],
    [370000000, "Einmal um den Mond, wie die fünf Mäuse von 1972!"],
    [384400000, "Gelandet! Justina beißt hinein: Stein! Zum Glück hat Krümel Käse dabei."],
  ];
  const BESUCHER = [
    "0",
    "3, davon 2 Katzen",
    "7, davon 4 Katzen",
    "19",
    "42",
    "88",
    "150",
    "310",
    "640",
    "1300",
    "2700",
    "5600",
    "12 000",
    "31 000",
    "384 400",
  ];

  const NEU = [
    ["justina", "Auf der Seite der Mäuse steht jetzt Text. Ein einziger Klumpen, aber immerhin!"],
    ["ohrlando-funkt", "Das Gerüst steht, und „Käsemond“ wird endlich richtig geschrieben."],
    ["flitz", "Überschriften, Absätze, eine Liste: Flitz findet plötzlich etwas."],
    ["justina-zeigt", "Die Mission hat jetzt ein Zeichen und einen Plan."],
    ["flitz-ruft", "Ein Menü! Flitz war in einer Sekunde überall."],
    ["ohrlando", "Die Crew ist im Bild, und Ohrlando hat es gehört."],
    ["justina-jubelt", "Justinas Beweis steht in einer Tabelle. Dagegen kommt keiner an."],
    [
      "kruemel-kaese",
      "Das Spendenformular läuft! Krümel spendet als Erster ein Stück. Es ist nur ein bisschen angebissen.",
    ],
    ["klecks", "Klecks hat gestrichen. Auf der Seite ist nichts mehr grau."],
    ["klecks", "Das Wichtige fällt jetzt auf. Auch den Katzen."],
    ["klecks", "Endlich Luft zwischen den Kästen. Klecks atmet auf."],
    ["flitz", "Alles steht dort, wo es hingehört. Flitz muss nicht mehr scrollen."],
    ["kruemel", "Krümel hat die Seite auf dem Handy. Er legt es nicht mehr weg."],
    ["justina-jubelt", "Getestet, gelobt, online! Mond, wir kommen!"],
    ["kater-ex", "Kater Ex ist da, unangekündigt wie immer. Aber du bist vorbereitet."],
  ];

  const CREW = {
    flitz: {
      n: "Flitz",
      w: [
        [3, "Ein einziger Klumpen Text? Dafür habe ich keine Zeit!"],
        [5, "Wo geht es hier weiter? Ich finde keinen einzigen Link!"],
        [12, "Scrollen, scrollen, scrollen. Geht das nicht nebeneinander?"],
      ],
      ok: "Alles in drei Sekunden gefunden. Rekord!",
    },
    klecks: {
      n: "Klecks",
      w: [
        [9, "Schwarz auf Weiß. Das ist keine Webseite, das ist eine graue Maus!"],
        [10, "Das Wichtigste sieht aus wie alles andere. So merkt es keiner!"],
        [11, "Alles klebt aneinander. Kann hier bitte jemand lüften?"],
      ],
      ok: "Ein Gemälde! Nur zum Anklicken.",
    },
    justina: {
      n: "Justina",
      w: [
        [1, "Unsere Seite ist leer. Leer wie der Tank! Hilfst du uns?"],
        [4, "Wir brauchen einen Plan. Und ein Zeichen, das jeder erkennt."],
        [7, "Ich kann beweisen, dass der Mond aus Käse ist! Aber wie zeige ich das auf einen Blick?"],
        [14, "Bevor das die ganze Welt sieht, wird getestet!"],
      ],
      ok: "Das nenne ich eine Mission. Volle Kraft voraus!",
    },
    ohrlando: {
      n: "Ohrlando",
      w: [
        [2, "Mein Vorleseprogramm sagt: „K, A mit Welle, semond“. Was soll das sein?"],
        [6, "Gibt es ein Bild von uns? Dann schreib dazu, was man darauf sieht. Ich höre mir das an."],
      ],
      ok: "Ich habe die ganze Seite gehört. Klingt gut!",
    },
    kruemel: {
      n: "Krümel",
      w: [
        [8, "Und wo kann man hier Käse spenden? Ich frage für einen Freund."],
        [13, "Auf meinem Handy ist die Seite so klein wie ich. Also winzig!"],
      ],
      ok: "Passt genau auf mein Handy. Und ich passe daneben!",
    },
  };

  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // Ohne Angabe des Zeichensatzes rät der Browser, und aus ä wird Ã¤
  const kaputt = t =>
    t.replace(/[äöüßÄÖÜ]/g, c => "Ã" + { ä: "¤", ö: "¶", ü: "¼", ß: "Ÿ", Ä: "„", Ö: "–", Ü: "œ" }[c]);
  const stunden = da => da.slice(0, ST).filter(Boolean).length;

  /* ---------- Die Webseite der Mäuse ---------- */
  // k(n): Ist Stunde n geschafft? Zeilenumbrüche und Einzüge sind für die Ansicht „Code“
  function seite(da) {
    const k = n => da[n - 1];
    if (!stunden(da)) return "";
    const z = k(2) ? t => t : kaputt;
    const T = (tag, t) => (k(3) ? `<${tag}>${z(t)}</${tag}>` : z(t));
    const kopf = [
      k(4) && `<img class="zeichen" src="${M}zeichen.svg" alt="Zeichen der Weltraum-AG">`,
      k(2) ? "<h1>Mission Käsemond</h1>" : z("Mission Käsemond"),
      k(5) &&
        `<nav>\n    <ul>\n      <li><a href="#">Start</a></li>\n      <li><a href="#">Crew</a></li>\n      <li><a href="#">Spenden</a></li>\n    </ul>\n  </nav>`,
    ];
    const liste = ["Käse für den Tank", "noch mehr Käse", "jemand, der HTML kann"];
    const text = [
      T("p", "Wir sind die Weltraum-AG der Mäuse. Wir fliegen zum Mond, denn der ist aus Käse."),
      T("h2", "Das brauchen wir"),
      k(3)
        ? `<ul>\n      ${liste.map(t => `<li>${z(t)}</li>`).join("\n      ")}\n    </ul>`
        : z(liste.join(", ") + "."),
      `<p${k(10) ? ' class="wichtig"' : ""}>${z("Katzen haben keinen Zutritt!")}</p>`.replace(
        /^<p>(.*)<\/p>$/,
        k(3) ? "$&" : "$1",
      ),
    ];
    const zeile = (a, b, c) => `<tr><th>${z(a)}</th><td>${b}</td><td>${c}</td></tr>`;
    const extra = [
      k(7) &&
        `<table>\n      <caption>Der Beweis</caption>\n      <tr><td></td><th>Mond</th><th>${z("Käse")}</th></tr>\n      ${zeile("gelb", "ja", "ja")}\n      ${zeile("rund", "ja", "ja")}\n      ${zeile("Löcher", "ja", "ja")}\n    </table>`,
      k(8) &&
        `<form>\n      <label for="name">Dein Name</label>\n      <input id="name" name="name">\n      <button type="button">${z("Käse spenden")}</button>\n    </form>`,
    ].filter(Boolean);
    const s = k(3) ? ["<section>\n    ", "\n  </section>"] : ["", ""];
    return [
      `<header>\n  ${kopf.filter(Boolean).join("\n  ")}\n</header>`,
      `<main>\n  ${s[0]}${text.join(k(3) ? "\n    " : " ")}${s[1]}`,
      k(6) &&
        `  <figure>\n    <img src="${M}crew.svg" alt="${z("Die Crew: fünf Mäuse nebeneinander, in der Mitte Justina mit Mütze")}">\n    <figcaption>Unsere Crew</figcaption>\n  </figure>`,
      extra.length && `  <section>\n    ${extra.join("\n    ")}\n  </section>`,
      `</main>`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function stil(da, handy) {
    const k = n => da[n - 1];
    return [
      k(4) && ".zeichen { width: 3em; vertical-align: middle; }\nh1 { display: inline-block; }",
      k(6) && "figure { margin: 0.6em 0; }\nfigure img { width: 17em; max-width: 100%; }",
      k(9) &&
        ".seite { background: #fff4c4; color: #1c2a5e; font-family: Poppins, Verdana, sans-serif; }\nheader { background: #1c2a5e; color: #ffd23f; }\nh2, caption { color: #a5140d; font-weight: bold; }\na { color: #8ed6f8; }\nbutton { background: #ffd23f; color: #1c2a5e; font: bold 1em Poppins, Verdana, sans-serif; }",
      k(10) &&
        ".wichtig { background: #a5140d; color: white; font-weight: bold; }\nnav a { color: white; text-decoration: none; font-weight: bold; }",
      k(11) &&
        "header { padding: 0.5em 1em; }\nmain { padding: 0.8em 1em; }\nsection, figure { margin: 0 0 0.8em; padding: 0.7em 0.9em; border: 0.2em solid #1c2a5e; border-radius: 0.8em; background: white; }\n.wichtig { padding: 0.25em 0.7em; border-radius: 0.5em; }\nbutton { padding: 0.35em 0.9em; border-radius: 0.6em; }\nsection > :first-child { margin-top: 0; }\nsection > :last-child { margin-bottom: 0; }",
      k(12) &&
        "nav ul { display: flex; gap: 1.4em; list-style: none; margin: 0; padding: 0; }\nheader { display: flex; align-items: center; gap: 0.8em; }\nnav { margin-left: auto; }\nmain { display: grid; grid-template-columns: 1.25fr 1.1fr 1fr; gap: 0.8em; align-items: start; }",
      k(13) &&
        "@media (max-width: 600px) {\n  main { grid-template-columns: 1fr; }\n  header { flex-wrap: wrap; }\n}",
    ]
      .filter(Boolean)
      .join("\n")
      .replace(/@media[^{]*\{\n([\s\S]*)\n\}$/, handy === undefined ? "$&" : handy ? "$1" : "");
  }

  // In den Schattenbaum, damit die Stile der Lernwebseite nicht hineinreichen. So sieht reines HTML aus wie im Browser
  const GRUND =
    ':host{display:block;overflow:hidden auto}.seite{box-sizing:border-box;min-height:100%;padding:0;background:#fff;color:#000;font:1em/1.3 "Times New Roman",Times,serif}h1{margin:.3em 0}h2{margin:.5em 0 .25em}p{margin:0 0 .5em}ul{margin:0 0 .5em}input{width:9em;font:inherit}button{font:inherit}a{pointer-events:none}main{padding:0 .5em}header{padding:0 .5em}form>*{display:block;margin:.25em 0}td,th{padding:.05em .6em;text-align:left}th{font-weight:700}';
  const male = (host, da, handy) => {
    const w = host.shadowRoot || host.attachShadow({ mode: "open" });
    // Bild, Tabelle und Formular stehen weit unten, bis Stunde 12 sie nebeneinanderstellt: hinrollen
    const neu = !handy && !da[8] && (da[7] ? "form" : da[6] ? "table" : da[5] && "figure");
    const rolle = () => {
      const e = neu && w.querySelector(neu);
      if (e) host.scrollTop = e.offsetTop + e.offsetHeight - host.clientHeight + 8;
    };
    w.innerHTML = `<style>${GRUND}${stil(da, handy)}</style><div class="seite">${seite(da) || '<p style="padding:1.2em;color:#5a666c">Diese Seite ist noch leer.</p>'}</div>`;
    rolle();
    w.querySelectorAll("img").forEach(b => (b.onload = rolle));
  };

  /* ---------- Der Testflug ---------- */
  const meter = q => {
    const i = Math.min(ST - 1, Math.floor(q));
    const [a, b] = [HOEHE[i][0] || 1, HOEHE[i + 1][0]];
    return Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * (q - i));
  };
  const zahl = m => {
    const km = m >= 10000;
    const z = String(m < 1 ? 0 : Math.round(km ? m / 1000 : m));
    return (z.length > 4 ? z.replace(/\B(?=(\d{3})+$)/g, " ") : z) + (km ? " km" : " m");
  };

  function buehne(el, G) {
    const W = el.querySelector(".j8-himmel");
    const bahn = W.querySelector(".j8-bahn");
    const rakete = W.querySelector(".j8-rakete");
    const n = stunden(G.S.fertig);
    // Kamera und Rakete für eine Flughöhe q in Stufen (0 = auf dem Startplatz)
    const stelle = q => {
      const s = bahn.offsetWidth / 360;
      const V = W.clientHeight;
      const r = rakete.offsetHeight;
      const boden = 56 * s;
      const nase = q <= 0 ? boden + r : Math.max(boden + r, (64 + q * STUFE) * s + 6);
      const c = Math.max(0, Math.min(nase - V * 0.62, HOCH * s - V));
      bahn.style.transform = `translateY(${c}px)`;
      rakete.style.transform = `translate(-50%, ${-(nase - r - c)}px)`;
    };
    stelle(0);
    new ResizeObserver(() => W.classList.contains("fliegt") || stelle(0)).observe(W);
    return { W, stelle, n };
  }

  let laeuft = 0;
  function flug(el, B) {
    const { W, stelle, n } = B;
    const sag = t => (el.querySelector(".j8-funk").innerHTML = `<span>${t}</span>`);
    const knopf = el.querySelector(".j8-los");
    const anzeige = el.querySelector(".j8-hoehe");
    const da = JUSTINA.S.fertig;
    if (!n) {
      sag(`${HOEHE[0][1]} <a href="${location.hash.split("/")[0]}-1">Los mit Stunde 1</a>`);
      return;
    }
    const id = ++laeuft;
    const weg = () => id != laeuft || !W.isConnected;
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rechts = `<b>${zahl(HOEHE[n][0])}</b> ${HOEHE[n][1]}`;
    knopf.disabled = true;
    W.classList.add("fliegt");
    const ende = () => {
      if (weg()) return;
      W.classList.remove("fliegt", "zurueck", "da");
      stelle(0);
      anzeige.textContent = "0 m";
      knopf.disabled = false;
      const f = da.slice(0, ST).indexOf(false) + 1;
      sag(rechts + (f ? ` <a href="${location.hash.split("/")[0]}-${f}">Höher mit Stunde ${f}</a>` : ""));
    };
    const oben = () => {
      if (weg()) return;
      W.classList.remove("feuer");
      anzeige.textContent = zahl(HOEHE[n][0]);
      sag(rechts);
      if (n == ST) W.classList.add("da");
      setTimeout(ruhig ? ende : zurueck, n == ST ? 9000 : 3600);
    };
    const lauf = (von, bis, dauer, kurve, danach) => {
      const t0 = performance.now();
      const bild = t => {
        if (weg()) return;
        const p = Math.min(1, (t - t0) / dauer);
        const q = von + (bis - von) * kurve(p);
        stelle(q);
        anzeige.textContent = zahl(q <= 0 ? 0 : meter(q));
        p < 1 ? requestAnimationFrame(bild) : danach();
      };
      requestAnimationFrame(bild);
    };
    const zurueck = () => {
      if (weg()) return;
      if (n == ST) return ende();
      W.classList.add("zurueck");
      lauf(n, 0, 900 + n * 130, p => p * p * (3 - 2 * p), ende);
    };
    if (ruhig) {
      stelle(n);
      return oben();
    }
    let z = 3;
    const zaehle = () => {
      if (weg()) return;
      if (z) {
        sag(`<b>${z--} …</b>`);
        return setTimeout(zaehle, 650);
      }
      sag("<b>Start!</b>");
      W.classList.add("feuer");
      lauf(0, n, 1700 + n * 330, p => (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2), oben);
    };
    zaehle();
  }

  /* ---------- Die Crew ---------- */
  const wunsch = (wer, da) => CREW[wer].w.find(([s]) => !da[s - 1]);
  function sprich(el, wer, da, p) {
    const w = wunsch(wer, da);
    el.querySelectorAll(".j8-crew button").forEach(b => b.setAttribute("aria-pressed", b.dataset.w == wer));
    el.querySelector(".j8-sagt").innerHTML =
      `<span><b>${CREW[wer].n}:</b> „${w ? w[1] : CREW[wer].ok}“${w ? ` <a href="#${p}-i284-${w[0]}">Stunde ${w[0]}</a>` : ""}</span>`;
    const S = el.querySelector(".j8-sprecher");
    S.style.setProperty("--n", Object.keys(CREW).indexOf(wer));
  }

  const G = GESCHICHTE({
    thema: "i284",
    ort: "justina284",
    klasse: "j8",
    mal: 7215088463n,
    dazu: 2946013577n,
    schild: "Käse im Tank",

    oben(p, G) {
      const da = G.S.fertig;
      const n = stunden(da);
      const hier = da.indexOf(false);
      const K = THEMEN.i284.kapitel;
      const laib = i => {
        const lage = da[i] ? "geschafft" : i == hier ? "kommt als Nächstes" : "noch offen";
        return `<a href="#${p}-i284-${i + 1}" class="${da[i] ? "da" : i == hier ? "hier" : ""}${i == ST ? " kater" : ""}" title="${i < ST ? i + 1 + ": " : ""}${K[i].titel}" aria-label="${i < ST ? i + 1 + ": " : ""}${K[i].titel}, ${lage}"><img src="${M}${i == ST ? "kater" : "kaese"}.svg" alt=""><b>${i == ST ? "Ex" : i + 1}</b></a>`;
      };
      return `<div class="j8-wand"><div class="j8-links"><div class="j8-monitor"><div class="j8-leiste"><span class="j8-tab">${da[3] ? `<img src="${M}zeichen.svg" alt="">` : ""}${da[1] ? "Mission Käsemond" : "unbenannt"}</span><span class="j8-lampe${n == ST ? " an" : ""}">${n == ST ? "online" : "Entwurf"}</span><button type="button" class="j8-code" aria-pressed="false" title="Code zeigen">&lt;/&gt;</button></div><div class="j8-schirm"><div class="j8-seite" role="img" aria-label="So sieht die Webseite der Mäuse gerade aus"></div><pre class="code j8-quelle" hidden></pre>${da[12] ? '<div class="j8-handy" aria-hidden="true"><div class="j8-seite"></div></div>' : ""}</div><p class="j8-zaehler">Besucher heute: <b>${BESUCHER[n]}</b></p></div><div class="j8-sprecher"><p class="j8-sagt" role="status"></p><div class="j8-crew" role="group" aria-label="Frag die Crew">${Object.entries(
        CREW,
      )
        .map(
          ([w, c]) =>
            `<button type="button" data-w="${w}" aria-pressed="false" aria-label="${c.n} fragen" title="${c.n}"><img src="${F}${w}.svg" alt=""></button>`,
        )
        .join(
          "",
        )}</div></div></div><div class="j8-start"><div class="j8-himmel"><img class="j8-bahn" src="${M}himmel.svg" alt="" draggable="false"><div class="j8-rakete"><img class="j8-schirmchen" src="${M}fallschirm.svg" alt=""><img class="j8-feuer" src="${M}feuer.svg" alt=""><i class="j8-tank"><b style="height:${(n / ST) * 100}%"></b></i><img src="${M}rakete.svg" alt="Rakete der Weltraum-AG"></div><img class="j8-mond" src="${M}landung.svg" alt=""><output class="j8-hoehe">0 m</output><button type="button" class="laden j8-los">${n == ST ? "Zum Mond!" : "Testflug!"}</button></div><p class="j8-funk" role="status"><span>${n ? (n == ST ? "Der Tank ist voll. Alle an Bord?" : "Wie hoch kommt sie heute? Drück auf „Testflug!“") : HOEHE[0][1]}</span></p></div><nav class="j8-kaese" aria-label="Stunden">${K.map((_, i) => laib(i)).join("")}</nav></div><div class="vb-unten"><div class="vb-text"><h3>Justina will zum Mond</h3><p>${
        n == ST
          ? "Der Tank ist voll, die Webseite ist online, und die Rakete steht bereit. <b>Das hast du gebaut!</b>"
          : n
            ? `<b>${n} von ${ST}</b> Stück Käse sind im Tank. Mit jeder Stunde wird die Webseite besser, es kommen mehr Spenden, und die Rakete fliegt höher.`
            : "1972 flogen fünf Mäuse in Apollo 17 um den Mond. Aber keine ist ausgestiegen und hat probiert! Das will <b>Obermaus Justina</b> nachholen, denn sie ist sicher: Der Mond ist aus Käse. Ihre Rakete fliegt mit Käse, und den sollen Besucher spenden. Dafür braucht die Weltraum-AG eine Webseite. <b>Die baust du.</b>"
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div class="j8-dazu"><h4>Deine eigene Webseite</h4><p>Ab Stunde 4 baust du auch an einer Webseite zu deinem Thema. Speichere sie jedes Mal als ZIP-Datei.</p><p class="ziele"><a class="laden" href="werkstatt.html#web">Freie Webwerkstatt</a> <a class="laden hell" href="#${p}-i284-15">Probeprüfung</a></p></div></div>`;
    },

    an(el, G) {
      const los = el.querySelector(".j8-los");
      if (!los) return;
      const da = G.S.fertig;
      const p = location.hash.slice(1).split("-i284")[0];
      const [gross, klein] = el.querySelectorAll(".j8-seite");
      male(gross, da, false);
      if (klein) male(klein, da, true);
      const code = el.querySelector(".j8-code");
      const quelle = el.querySelector(".j8-quelle");
      code.onclick = () => {
        const zeigen = quelle.hidden;
        if (zeigen) {
          const css = stil(da);
          quelle.textContent =
            (seite(da) || "<!-- Hier steht noch nichts. -->") + (css ? `\n\n/* style.css */\n${css}` : "");
        }
        quelle.hidden = !zeigen;
        quelle.scrollTop = 0;
        code.setAttribute("aria-pressed", zeigen);
        code.title = zeigen ? "Seite zeigen" : "Code zeigen";
      };
      el.querySelectorAll(".j8-crew button").forEach(b => (b.onclick = () => sprich(el, b.dataset.w, da, p)));
      // Am Anfang spricht die Maus, deren Wunsch in der nächsten Stunde drankommt
      const f = da.slice(0, ST).indexOf(false) + 1;
      sprich(el, Object.keys(CREW).find(w => wunsch(w, da)?.[0] == f) || "justina", da, p);
      const B = buehne(el, G);
      los.onclick = () => flug(el, B);
    },

    ziel: n => (n > ST ? "Damit Kater Ex schnurrt" : "Damit Käse in den Tank kommt"),

    lohn(n, G) {
      const z = stunden(G.S.fertig);
      return [
        `<img src="${F}${NEU[n - 1][0]}.svg" alt="">`,
        `<b>${NEU[n - 1][1]}</b> ${n > ST ? "Er schnurrt sogar ein bisschen." : z == ST ? "Der Tank ist voll. Starte in der Übersicht den Flug zum Mond!" : `Mit <b>${z} Stück Käse</b> kommt die Rakete jetzt ${zahl(HOEHE[z][0])} hoch. Probier in der Übersicht den Testflug!`}`,
      ];
    },

    zurueck: z => `Willkommen zurück! ${z == 1 ? "Eine Stunde ist" : `${z} Stunden sind`} schon geschafft.`,

    urkunde: {
      ab: 10,
      knopf: "Urkunde drucken",
      haus: "Weltraum-AG der Mäuse, hinter der Wand im Physiksaal",
      titel: "Diplom für Webdesign",
      satz: (z, N) =>
        `hat in <b>${Math.min(z, N)} von ${N} Kapiteln</b> gezeigt, wie man eine Webseite baut, die man gern besucht. Sogar als Katze.`,
      liste: [
        "Webseiten planen und mit HTML aufbauen",
        "Texte, Bilder, Tabellen und Formulare richtig einbinden",
        "Seiten mit Links und einem Menü verbinden",
        "Mit CSS Farben, Abstände und Anordnung gestalten",
        "Webseiten für jeden Bildschirm und für alle Menschen bauen",
        "Seiten testen und verbessern",
      ],
      bild: "bilder/maeuse/crew.svg",
    },
  });
  return G;
})();

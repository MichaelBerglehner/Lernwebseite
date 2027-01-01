/* Pola bleibt cool: die Übersicht von Modul 2.1.1.

   Die Pinguine Pola und Pit Frack sind vom Südpol nach München gezogen und haben die Eisdiele „Kalte Flosse“ eröffnet. Jede
   geschaffte Stunde bringt eine neue Sorte: Auf dem Eisturm sitzt eine Kugel mehr, und ein Gast in der Schlange ist zufrieden.
   Die Kugeln führen zu den Stunden. Ein Klick auf einen Gast zeigt, was er auf dem Herzen hat. „Servieren!“ lässt die
   Kugeln zu den Gästen hüpfen, mit allen 14 gibt es ein Fest.

   Hier liegt auch der Spielstand für die Level zum Tippen: das beste Tempo aus den fünf Tempo-Checks. Es steckt im Code.

   SORTEN    je Stunde [Name, was Pola dazu sagt]
   GAESTE    je Stunde [Bild, Name, Satz in der Schlange, Satz mit Eis]
   Die Bilder zeichnet erzeuger/bilder-2-1-1.py, das Aussehen steht in css/pola.css. */
const POLA = (() => {
  const B = "bilder/pola/";
  const F = "bilder/figuren/";
  const ZIEL = 120; // Anschläge pro Minute, so steht es im Lehrplan

  const SORTEN = [
    ["Strgacciatella", "Mit Stückchen. Wer Strg festhält, bekommt mehr davon."],
    ["Tabulatte", "Kaffee mit Karamell, und jede Bohne steht genau unter der anderen."],
    ["Bananenspalte", "Drei Spalten, eine Banane. Nach jedem Löffel ein Umbruch."],
    ["Textfeldbeere", "Wächst überall auf dem Blatt, man muss sie nur hinziehen."],
    ["Nummernuss", "Erste Nuss, zweite Nuss, dritte Nuss. Gezählt wird von allein."],
    ["DINkelkeks", "Genormt nach DIN 5008, mit Abstand zwischen den Krümeln."],
    ["Umschlagsahne", "Weiß, luftig und mit Fenster."],
    ["Betrüffel", "Schon beim ersten Löffel weiß man, worum es geht."],
    ["Infoblockschokolade", "Alles Wichtige in einem Stück."],
    ["Wassermailone", "Kommt sofort an. Die Kerne sind im Anhang."],
    ["Bewerbeere", "Klein, aber überzeugend."],
    ["Lebkuchenslauf", "Das Neueste zuerst, der Zuckerguss kommt später."],
    ["Deckblattminze", "Obenauf ein Blatt, darunter alles in einer Datei."],
    ["Wortmeister", "Nur für Könner. Also für dich."],
  ];

  const GAESTE = [
    [
      F + "karl.svg",
      "Karl",
      "Wann macht ihr auf? Ich muss mir den Wecker stellen.",
      "Samstag, 11 Uhr. So stand es da, und ich war sogar wach!",
    ],
    [
      "bilder/bienen/bruno.svg",
      "Bruno",
      "Was kostet eine Kugel? Und was kosten vierzig?",
      "Komma unter Komma! Da zahle ich gern.",
    ],
    [
      "bilder/dschungel/gino.svg",
      "Gino",
      "Auf dem Flyer steht die Adresse auf dem Kopf. Für mich war das praktisch, aber nur für mich.",
      "Jetzt findet man den Laden auch, wenn man nicht an der Decke hängt.",
    ],
    [
      F + "klecks.svg",
      "Klecks",
      "Dieser Flyer ist ja grauer als ich!",
      "Den rahme ich mir ein. Und das Eis esse ich auf.",
    ],
    [
      F + "heinz.svg",
      "Heinz",
      "Acht Arme, acht Kugeln, und Pit weiß nicht, wie man eine macht.",
      "Acht Kugeln in der richtigen Reihenfolge. Saubere Leistung!",
    ],
    [
      F + "pythia.svg",
      "Pythia",
      "Zehn Liter oder zehntausend? Ich brauche eine genaue Angabe.",
      "10 l, mit Leerzeichen. Ich bin gerührt.",
    ],
    [
      "bilder/vogelpost/taube.svg",
      "Gurrtrud",
      "Ein Brief ohne Anschrift! Wohin soll ich denn fliegen?",
      "Zeile 6 bis 9, genau im Fenster. Das ging wie im Flug.",
    ],
    [
      F + "dora.svg",
      "Dora Medar",
      "Sie frieren, Frau Frack? Ich drehe die Heizung gern noch höher!",
      "Ach, es ist Ihnen zu warm! Sagen Sie das doch gleich. Ein Eis, bitte. Aufgewärmt.",
    ],
    [
      F + "frieda.svg",
      "Frieda",
      "Unsere Schule braucht 300 Kugeln. Was kostet das?",
      "465 Euro, hier steht es. Und eine Nummernuss für mich!",
    ],
    [
      F + "fiona.svg",
      "Fiona",
      "87 Antworten an alle! Es piept die ganze Nacht.",
      "Endlich Ruhe im Postfach. Und ein Eis. Was für eine Nacht!",
    ],
    [
      F + "alma.svg",
      "Alma Paka",
      "Ich möchte hier eine Ausbildung machen. Wie fängt man so einen Brief an?",
      "Pola hat mein Anschreiben gelesen! Bis zum Schluss!",
    ],
    [
      "bilder/dschungel/flo.svg",
      "Flo",
      "Ein Lebenslauf? Bei mir ist das eher ein Lebensschlaf.",
      "Meiner passt jetzt auch auf eine Seite. Auf eine Zeile sogar.",
    ],
    [
      F + "filomena.svg",
      "Filomena",
      "Sieben Dateien für eine Bewerbung? Da verheddere sogar ich mich.",
      "Alles in einer Datei. So sauber spinnen nur Profis.",
    ],
    [
      F + "erik.svg",
      "Erik Isbär",
      "Ich habe Zeit. Aber kein Verständnis für Tippfehler.",
      "Meisterlich. Und die Temperatur stimmt auch.",
    ],
  ];
  const N = SORTEN.length;

  /* ---------- Tippen: Spielstand, Thermometer, Lob ---------- */
  const level = {};
  const checks = {};
  const stand = {
    level: k => level[k],
    setze(k, e) {
      const a = level[k] || { sterne: 0, tempo: 0, genau: 0 };
      level[k] = {
        sterne: Math.max(a.sterne, e.sterne),
        tempo: Math.max(a.tempo, e.tempo),
        genau: Math.max(a.genau, e.genau),
        blitz: a.blitz || !!e.blitz,
      };
    },
    fehler: () => ({}),
  };
  const best = () => G.S.zahl;
  function tempo(n, t) {
    if (t) {
      checks[n] = Math.max(checks[n] || 0, t);
      G.S.zahl = Math.min(255, Math.max(G.S.zahl, Math.round(t)));
      G.merke();
    }
    return checks[n];
  }
  function lob(n, t) {
    if (t >= ZIEL)
      return `<b>Ziel erreicht!</b> ${t > ZIEL ? `Das sind sogar ${t - ZIEL} mehr als nötig.` : "Punktlandung!"} Pit ist beeindruckt, er schafft elf.`;
    const fehlt = ZIEL - t;
    const rekord = t >= best() && n > 1 ? "Dein bestes Ergebnis bisher! " : "";
    return `${rekord}Bis zum Ziel fehlen noch <b>${fehlt}</b> Anschläge pro Minute.${fehlt > 50 ? " Keine Sorge, in fast jeder Stunde übst du weiter." : ""}`;
  }

  /* Liegendes Thermometer: So warm hast du dich getippt. t ist der Wert von gerade eben, der Strich das beste Tempo */
  function thermometer(t = best()) {
    const MAX = 180;
    const x = w => 62 + (Math.min(w, MAX) / MAX) * 338;
    const skala = [0, 30, 60, 90, 120, 150, 180]
      .map(w => `<path d="M${x(w)} 88v8" class="strich"/><text x="${x(w)}" y="114">${w}</text>`)
      .join("");
    const b = best();
    return `<svg class="pola-thermo" viewBox="0 0 430 122" role="img" aria-label="${t ? `${t} Anschläge pro Minute, ` : ""}Ziel ${ZIEL}"><rect x="34" y="46" width="378" height="38" rx="19" class="rohr"/>${t ? `<path d="M40 65H${x(t).toFixed(1)}" class="saeule"/>` : ""}<circle cx="34" cy="65" r="27" class="kugel"/><path d="M${x(ZIEL)} 84V16" class="mast"/><path d="M${x(ZIEL)} 15h52l-10 11 10 11h-52z" class="fahne"/><text x="${x(ZIEL) + 24}" y="31" class="ziel">Ziel</text>${b && b != t ? `<path d="M${x(b).toFixed(1)} 42v46" class="bestes"/><text x="${x(b).toFixed(1)}" y="36">${b}</text>` : ""}${skala}</svg>`;
  }

  THEMEN.i211.kapitel.forEach(k =>
    k.schritte.forEach(s => {
      if (s.art != "tippen") return;
      s.halter = {
        stand,
        tempo,
        kurve: thermometer,
        lob,
        klasse: "pola-tippen",
        tier: klasse => `<span class="pola-pit ${klasse}"><img src="${F}pit-rutscht.svg" alt=""></span>`,
        ding: ["Kugel", B + "kugel-4.svg"],
      };
    }),
  );

  /* ---------- Servieren: Die Kugeln hüpfen vom Turm zu den Gästen ---------- */
  function servieren(el, G) {
    const szene = el.querySelector(".pola-laden");
    const knopf = el.querySelector(".pola-los");
    const n = G.zaehl();
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const da = G.S.fertig;
    const ende = () => {
      if (!szene.isConnected) return;
      knopf.disabled = false;
      sag(
        el,
        n == N
          ? "Alle 14 haben ihr Eis. Die Kalte Flosse ist gerettet!"
          : `${n == 1 ? "Ein Gast ist" : `${n} Gäste sind`} glücklich, ${N - n} ${N - n == 1 ? "wartet" : "warten"} noch.`,
      );
      if (n == N) fest(szene, ruhig);
    };
    knopf.disabled = true;
    szene.querySelector(".pola-fest")?.remove();
    const R = szene.getBoundingClientRect();
    const mitte = e => {
      const r = e.getBoundingClientRect();
      return [r.left + r.width / 2 - R.left, r.top + r.height / 2 - R.top, r.width];
    };
    const wer = da.map((f, i) => (f ? i : -1)).filter(i => i >= 0);
    const gast = i => szene.querySelector(`.pola-gast[data-g="${i}"]`);
    if (ruhig || !szene.animate) return ende();
    sag(el, "Einmal alles, bitte!");
    wer.forEach((i, j) => {
      const g = gast(i);
      g.classList.add("wartet");
      const [x0, y0, b] = mitte(szene.querySelector(`.pola-turm a[data-k="${i}"] img`));
      const [x1, y1] = mitte(g);
      const k = document.createElement("img");
      k.src = `${B}kugel-${i + 1}.svg`;
      k.alt = "";
      k.className = "pola-flug";
      k.style.width = b + "px";
      szene.append(k);
      const hoch = Math.min(y0, y1) - 60 - Math.random() * 50;
      const P = Array.from({ length: 13 }, (_, s) => {
        const p = s / 12;
        // Wurfbogen durch Anfang, Scheitel und Ziel
        const y = (1 - p) ** 2 * y0 + 2 * p * (1 - p) * (2 * hoch - (y0 + y1) / 2) + p ** 2 * y1;
        return {
          transform: `translate(${x0 + (x1 - x0) * p}px, ${y}px) translate(-50%, -50%) rotate(${p * 360}deg)`,
        };
      });
      const a = k.animate(P, { duration: 850, delay: j * 190, easing: "ease-in-out", fill: "both" });
      a.onfinish = () => {
        k.remove();
        g.classList.remove("wartet");
        g.classList.add("hopp");
        setTimeout(() => g.classList.remove("hopp"), 700);
        if (j == wer.length - 1) setTimeout(ende, 500);
      };
    });
  }

  function fest(szene, ruhig) {
    const farben = ["#3aa01e", "#1d7ca1", "#a5140d", "#ffd23f", "#f7839b", "#a8e6cf"];
    const zettel = Array.from(
      { length: ruhig ? 26 : 70 },
      (_, i) =>
        `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 80).toFixed(1)}%;background:${farben[i % 6]};--d:${(Math.random() * 2.4).toFixed(2)}s;--w:${Math.round(Math.random() * 360)}deg"></i>`,
    ).join("");
    szene.insertAdjacentHTML(
      "beforeend",
      `<div class="pola-fest" aria-hidden="true">${zettel}<img src="${F}pit-rutscht.svg" alt=""></div>`,
    );
    szene.querySelector(".pola-pola").src = `${F}pola-jubelt.svg`;
  }

  const sag = (el, t) => (el.querySelector(".pola-blase").innerHTML = t);

  function frag(el, G, i) {
    const [, name, vorher, nachher] = GAESTE[i];
    const p = location.hash.slice(1).split("-i211")[0];
    el.querySelectorAll(".pola-gast").forEach(g => g.setAttribute("aria-pressed", g.dataset.g == i));
    const s = el.querySelector(".pola-sagt");
    s.hidden = false;
    s.style.setProperty("--x", ((i % 7) + 0.5) / 7);
    s.innerHTML = `<b>${name}:</b> „${G.S.fertig[i] ? nachher : vorher}“${G.S.fertig[i] ? "" : ` <a href="#${p}-i211-${i + 1}">Stunde ${i + 1}</a>`}`;
  }

  const G = GESCHICHTE({
    thema: "i211",
    ort: "pola211",
    klasse: "pola",
    mal: 6180339887n,
    dazu: 1414213562n,
    zahl: 256,
    schild: "Kugel sitzt",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const K = THEMEN.i211.kapitel;
      // Der Turm wächst der Reihe nach. Fehlt dazwischen eine Sorte, bleibt dort eine gestrichelte Kugel
      const kugel = i => {
        const lage = da[i] ? "geschafft" : i == hier ? "kommt als Nächstes" : "noch offen";
        return `<a href="#${p}-i211-${i + 1}" data-k="${i}" style="--k:${i}" class="${da[i] ? "da" : i == hier ? "hier" : ""}" title="${i + 1}: ${K[i].titel}" aria-label="${i + 1}: ${K[i].titel}, ${lage}"><img src="${B}${da[i] ? `kugel-${i + 1}` : "kugel"}.svg" alt=""><b>${i + 1}</b></a>`;
      };
      const gast = ([bild, name], i) =>
        `<button type="button" class="pola-gast${da[i] ? " satt" : ""}" data-g="${i}" aria-pressed="false" title="${name}" aria-label="${name} fragen, ${da[i] ? "hat schon ein Eis" : "wartet noch"}"><img src="${bild}" alt="">${da[i] ? `<img class="pola-tuete" src="${B}eis-${i + 1}.svg" alt="">` : ""}</button>`;
      const blase = !n
        ? `Ich habe noch keine einzige Sorte. Hilfst du mir? <a href="#${p}-i211-1">Los mit Stunde 1</a>`
        : n == N
          ? "Der Turm steht! Jetzt wird serviert."
          : `Als Nächstes erfinde ich <b>${SORTEN[hier][0]}</b>. Dafür brauche ich dich: <a href="#${p}-i211-${hier + 1}">Stunde ${hier + 1}</a>`;
      return `<div class="pola-laden"><div class="pola-links"><div class="pola-turm">${SORTEN.map((_, i) => kugel(i)).join("")}<img class="pola-waffel" src="${B}waffel.svg" alt=""><img class="pola-staender" src="${B}staender.svg" alt=""></div><p class="pola-blase" role="status">${blase}</p><img class="pola-pola" src="${F}${n == N ? "pola-jubelt" : n ? "pola-zeigt" : "pola-denkt"}.svg" alt="Pola"><img class="pola-theke" src="${B}theke.svg" alt=""><button type="button" class="laden pola-los"${n ? "" : " hidden"}>Servieren!</button></div><div class="pola-rechts"><p class="pola-sagt" role="status" hidden></p><div class="pola-schlange" role="group" aria-label="Frag die Gäste">${GAESTE.map(gast).join("")}</div></div></div><div class="vb-unten"><div class="vb-text"><h3>Pola bleibt cool</h3><p>${
        n == N
          ? "Alle Schriftstücke sind fertig, alle Gäste sind satt, und Pit hat seit drei Tagen nichts mehr verschickt. <b>Das war dein Werk!</b>"
          : n
            ? `<b>${n} von ${N}</b> Sorten stehen schon auf der Karte. Mit jedem Schriftstück kommt eine dazu, und ein Gast mehr ist zufrieden.`
            : "Zwei Pinguine, eine Eisdiele und kein einziger ordentlicher Brief. <b>Pola</b> macht das Eis, ihr Bruder <b>Pit</b> macht Chaos. Mit dir entstehen in Word 14 Schriftstücke, vom Aushang bis zur Bewerbung. Für jedes gibt es eine neue Sorte."
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div class="pola-dazu"><h4>${best() ? `Dein bestes Tempo: ${best()} Anschläge pro Minute` : "Wie schnell tippst du?"}</h4>${thermometer()}<p>${best() >= ZIEL ? "Ziel erreicht! Wie weit geht es noch nach oben?" : `In fünf Stunden gibt es einen Tempo-Check. Ziel sind ${ZIEL} Anschläge pro Minute.`}</p><p class="ziele"><a class="laden hell" href="arbeitsblaetter/IT-2-1-1-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a> <a class="laden hell" href="arbeitsblaetter/IT-2-1-1-bewerbung.pdf" target="_blank" rel="noopener">Planungsblatt Bewerbung (PDF)</a></p></div></div>`;
    },

    an(el, G) {
      const los = el.querySelector(".pola-los");
      if (!los) return;
      los.onclick = () => servieren(el, G);
      el.querySelectorAll(".pola-gast").forEach(g => (g.onclick = () => frag(el, G, +g.dataset.g)));
    },

    ziel: () => "Damit Pola die neue Sorte verkaufen kann",

    lohn(n, G) {
      const z = G.zaehl();
      const [name, satz] = SORTEN[n - 1];
      return [
        `<img src="${B}eis-${n}.svg" alt="">`,
        `<b>Neue Sorte: ${name}!</b> ${satz} ${GAESTE[n - 1][1]} hat schon bestellt. ${z == N ? "Der Turm ist komplett. Drück in der Übersicht auf „Servieren!“" : `Auf deinem Turm ${z == 1 ? "sitzt jetzt <b>eine Kugel</b>" : `sitzen jetzt <b>${z} Kugeln</b>`}.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Eine Kugel sitzt" : `${z} Kugeln sitzen`} schon auf deinem Turm.`,

    urkunde: {
      ab: 12,
      knopf: "Meisterbrief drucken",
      haus: "Eisdiele Kalte Flosse, Eiszapfenweg 4, München",
      titel: "Meisterbrief",
      satz: (z, N) =>
        `hat in <b>${z} von ${N} Stunden</b> bewiesen, dass gute Schriftstücke auch bei 26 Grad nicht schmelzen.`,
      get liste() {
        return [
          "Texte mit Tabstopps, Spalten und Umbrüchen gestalten",
          "Listen gliedern und Felder einsetzen",
          "Nach den Regeln der DIN 5008 schreiben",
          "Private und geschäftliche Briefe verfassen",
          "E-Mails und PDF-Dateien richtig verschicken",
          "Sich mit Anschreiben, Lebenslauf und Deckblatt bewerben",
          ...(best() ? [`Mit zehn Fingern <b>${best()} Anschläge</b> pro Minute tippen`] : []),
        ];
      },
      bild: "bilder/figuren/pola-jubelt.svg",
    },
  });
  return G;
})();

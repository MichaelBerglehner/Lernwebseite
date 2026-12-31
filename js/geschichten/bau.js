/* Vier im Bau: die Übersicht von Modul 2.8.5.

   Vier Erdmännchen aus dem Tierpark Hellabrunn nehmen Aufträge an. Mit jeder geschafften Stunde kommt im Bau eine Kammer
   dazu, und der Gang reicht weiter. Bei „Wachwechsel!“ laufen alle vier zu einem neuen Platz: Eines hält oben Wache, die
   anderen arbeiten in den Kammern, die es schon gibt.
   Neben dem Bild steht, wie weit das eigene Projekt ist. Das weiß die Projektmappe (js/projekt/mappe.js).

   KAMMERN  [Name, Satz auf der letzten Seite, x, y, was man dort beim Wachwechsel hört]
            x und y sind die Mitte des Bildes kammer-1.svg, kammer-2.svg … in der Übersicht (1180 × 540)
   Die Bilder zeichnet erzeuger/bilder-2-8-5.py. Dort stehen dieselben Stellen. */
const BAU = (() => {
  const KAMMERN = [
    [
      "Treffpunkt",
      "Der Treffpunkt steht. Vier Hocker, ein Tisch, keine Ausreden.",
      140,
      212,
      ["Wer hat meinen Hocker angeknabbert?", "Besprechung in einer Minute. Bringt Käfer mit!"],
    ],
    [
      "Auftragsbrett",
      "Das Auftragsbrett hängt. Ab jetzt weiß jeder, woran ihr arbeitet.",
      335,
      212,
      ["Neun Aufträge! Können wir zehn nehmen?", "Dieser Zettel hing schon immer hier. Glaube ich."],
    ],
    [
      "Sprechrohr",
      "Das Sprechrohr reicht bis nach oben. Ihr hört jetzt, was Kunden wirklich wollen.",
      530,
      212,
      ["Hallo? Karl? Bitte nicht ins Rohr kauen!", "Der Kunde will es ‚schön‘. Was heißt ‚schön‘?"],
    ],
    [
      "Ideenkammer",
      "In der Ideenkammer brennt Licht. Tausend Glühwürmchen, alle freiwillig.",
      725,
      212,
      ["Noch eine Idee! Und noch eine! Und noch …", "Verrückt? Aufschreiben. Streichen können wir später."],
    ],
    [
      "Planungsraum",
      "Der Plan hängt an der Wand. Niemand gräbt mehr zweimal dasselbe Loch.",
      920,
      212,
      ["Erst die Wand, dann die Farbe. Steht so im Plan.", "Wer hat Paket 4 verschoben? Mit Grund, bitte!"],
    ],
    [
      "Pappwerkstatt",
      "Die Pappwerkstatt ist eröffnet. Hier darf alles hässlich sein.",
      920,
      330,
      ["Hält! Zumindest, solange keiner niest.", "Klebeband ist auch nur eine Art zu denken."],
    ],
    [
      "Werkzeugkammer",
      "Die Werkzeuge sind da. Kala schläft seitdem mit einer Schaufel im Arm.",
      725,
      330,
      ["Du sagst an, ich grabe. Nachher umgekehrt.", "Gespeichert? Gespeichert. Noch mal gespeichert?"],
    ],
    [
      "Ampelkammer",
      "Halbzeit! Die Ampel zeigt euch ab jetzt, wie es steht.",
      530,
      330,
      ["Gelb heißt: reden. Nicht: wegschauen.", "Halbzeit! Es gibt Melone."],
    ],
    [
      "Archiv",
      "Im Archiv hat jede Quelle ihren Platz. Hari hat sogar den Staub beschriftet.",
      335,
      330,
      ["Von wem ist dieses Bild? Von wem? VON WEM?", "Selbst gezeichnet ist am schnellsten erlaubt."],
    ],
    [
      "Druckerei",
      "Die Druckerei surrt. Schicht für Schicht wird aus eurem Plan etwas Echtes.",
      140,
      330,
      ["Schicht 214 von 300. Ich könnte ewig zusehen.", "Finger weg, das ist noch warm!"],
    ],
    [
      "Testlabor",
      "Das Testlabor ist besetzt. Die Ameisen finden jeden Fehler, wirklich jeden.",
      140,
      452,
      ["Nicht helfen! Nur zuschauen. Das ist so schwer!", "Fehler Nummer 12. Wunderbar!"],
    ],
    [
      "Polierstube",
      "In der Polierstube glänzt alles. Sogar die Projektmappe.",
      335,
      452,
      ["Ein Tippfehler! Auf Seite eins! Schnell!", "Fertig heißt fertig. Ich höre jetzt auf. Gleich."],
    ],
    [
      "Probebühne",
      "Die Probebühne steht. Suri verbeugt sich schon mal.",
      530,
      452,
      ["Meine Damen und Herren, liebe Käfer!", "Zwei Minuten und kein ‚Ähm‘. Neuer Rekord!"],
    ],
    [
      "Messehalle",
      "Die Messehalle ist offen! Der ganze Tierpark steht Schlange.",
      836,
      452,
      ["Treten Sie näher! Anfassen erlaubt!", "Das haben wir gebaut. Wir. Zu viert. Mit euch."],
    ],
  ];
  const AB = 10; // so viele Stunden braucht man für die Urkunde
  // Derselbe Weg steht in erzeuger/bilder-2-8-5.py: vom Hügel durch alle Kammern und rechts wieder hinauf
  const WEG =
    "M36 94V188C36 214 48 226 70 226H1000C1044 226 1064 244 1064 285S1044 344 1000 344H60C34 344 24 364 24 405S34 466 60 466H1060C1112 466 1140 446 1140 400V108";
  const WACHE = 0; // Anfang des Weges: oben auf dem Hügel
  const P = "bilder/projekt/";
  const VIER = [
    ["suri", "Suri"],
    ["kata", "Kata"],
    ["kala", "Kala"],
    ["hari", "Hari"],
  ];
  // Wo stehen die vier? -1 ist die Wache auf dem Hügel, sonst die Nummer der Kammer ab 0
  let plaetze = null;
  const K = () => THEMEN.i285.kapitel;
  const misch = a => STUNDE.misch(a);

  function szene(p, G) {
    const da = G.S.fertig;
    const hier = da.indexOf(false);
    const n = G.zaehl();
    const kammer = ([name, , x, y], i) => {
      const gross = i == 13;
      const [b, h] = gross ? [372, 128] : [170, 104];
      const lage = da[i] ? "ist fertig" : i == hier ? "kommt als Nächstes" : "fehlt noch";
      return `<a href="#${p}-i285-${i + 1}" class="${da[i] ? "da" : i == hier ? "hier" : ""}" aria-label="${i + 1}: ${K()[i].titel.replace(/([^!?])$/, "$1.")} ${name}, ${lage}"><title>${i + 1}: ${K()[i].titel}</title>${
        da[i]
          ? `<image class="kammer" href="${P}kammer-${i + 1}.svg" x="${x - b / 2}" y="${y - h / 2}" width="${b}" height="${h}"/>`
          : `<rect class="leer" x="${x - b / 2 + 14}" y="${y - h / 2 + 12}" width="${b - 28}" height="${h - 24}" rx="34"/>`
      }<g class="nr" transform="translate(${x - b / 2 + 19} ${y - h / 2 + 17})"><circle r="14.5"/><text y="5.4">${i + 1}</text></g></a>`;
    };
    return `<svg viewBox="0 0 1180 540" role="group" aria-label="Bau der Erdmännchen mit 14 Kammern"><image href="${P}bau-grund.svg" width="1180" height="540"/><path class="vb-gang rand" d="${WEG}"/><path class="vb-gang" d="${WEG}"/><path class="vb-weg" d="${WEG}" fill="none"/>${KAMMERN.map(kammer).join("")}${n == G.N ? `<image href="${P}messe-oben.svg" x="1010" y="4" width="170" height="118"/>` : ""}<g class="vb-vier"></g></svg>`;
  }

  /* ---------- Die vier und ihr Weg ---------- */
  function vorbereiten(el, G) {
    const svg = el.querySelector(".vb-szene svg");
    const weg = svg.querySelector(".vb-weg");
    const lang = weg.getTotalLength();
    // Zu jeder Kammer die nächste Stelle auf dem Weg suchen
    const S = KAMMERN.map(([, , x, y]) => {
      let [best, s] = [Infinity, 0];
      for (let l = 0; l <= lang; l += 6) {
        const q = weg.getPointAtLength(l);
        const d = Math.hypot(q.x - x, (q.y - y - 14) * 2);
        if (d < best) [best, s] = [d, l];
      }
      return s;
    });
    const da = G.S.fertig;
    const letzte = da.lastIndexOf(true);
    // Der Gang ist nur bis zur letzten fertigen Kammer gegraben. Erst mit der Messehalle führt er wieder nach oben.
    const bis = letzte < 0 ? 104 : letzte == 13 ? lang : S[letzte] + 60;
    svg
      .querySelectorAll(".vb-gang")
      .forEach(g => (g.style.strokeDasharray = `${bis.toFixed(0)} ${(lang + 50).toFixed(0)}`));
    const ort = i => (i < 0 ? WACHE : S[i]);
    const punkt = (s, v = 0) => {
      const q = weg.getPointAtLength(Math.max(0, Math.min(lang, s)));
      return [q.x + v, q.y];
    };
    const stell = (g, [x, y], laeuft, links) => {
      g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      g.classList.toggle("laeuft", laeuft);
      g.classList.toggle("links", !!links);
    };
    if (!plaetze || plaetze.some(p => p >= 0 && !da[p])) plaetze = verteile(da);
    const gruppe = svg.querySelector(".vb-vier");
    gruppe.innerHTML = VIER.map(
      ([f]) =>
        `<g class="vb-tier"><g><image class="steht" href="bilder/figuren/${f}.svg" x="-33" y="-66" width="66" height="78"/><image class="rennt" href="${P}lauf-${f}.svg" x="-40" y="-36" width="80" height="48"/></g></g>`,
    ).join("");
    const T = [...gruppe.children];
    T.forEach((g, i) => stell(g, punkt(ort(plaetze[i]), versatz(plaetze, i)), false));
    return { svg, T, S, ort, punkt, stell, lang };
  }
  // Stehen mehrere am selben Ort, rücken sie auseinander
  const versatz = (L, i) => {
    const G = L.map((p, j) => [p, j]).filter(([p]) => p == L[i]);
    const n = G.findIndex(([, j]) => j == i);
    // Oben auf dem Hügel ist links kein Platz mehr
    return L[i] < 0 ? n * 46 : (n - (G.length - 1) / 2) * 42;
  };
  function verteile(da, alt) {
    const frei = misch(da.map((x, i) => (x ? i : -1)).filter(i => i >= 0));
    if (!frei.length) return [-1, -1, -1, -1];
    // Die Wache wechselt immer
    const war = alt ? alt.indexOf(-1) : -1;
    const wache = alt ? (war + 1) % 4 : 3;
    let j = 0;
    return VIER.map((_, i) => (i == wache ? -1 : frei[j++ % frei.length]));
  }

  function wechsel(el, G) {
    const { T, ort, punkt, stell } = vorbereiten(el, G);
    const ruf = el.querySelector(".vb-ruf");
    const knopf = el.querySelector(".vb-los");
    const da = G.S.fertig;
    if (!G.zaehl()) {
      ruf.innerHTML = `Ohne Kammer kein Dienst. Kala hat die Schaufel schon in der Pfote: <a href="${location.hash.split("/")[0]}-1">Los mit Stunde 1!</a>`;
      return;
    }
    const alt = plaetze;
    plaetze = verteile(da, alt);
    const sagt = () => {
      knopf.disabled = false;
      const i = misch([0, 1, 2, 3].filter(j => plaetze[j] >= 0))[0];
      const k = KAMMERN[plaetze[i]];
      ruf.innerHTML = `<b>${VIER[i][1]}, ${k[0]}:</b> „${misch(k[4])[0]}“`;
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      T.forEach((g, i) => stell(g, punkt(ort(plaetze[i]), versatz(plaetze, i)), false));
      return sagt();
    }
    knopf.disabled = true;
    ruf.innerHTML = "";
    const Z = T.map((g, i) => {
      const [von, bis] = [ort(alt[i]), ort(plaetze[i])];
      return { g, von, bis, ab: i * 0.22, dauer: Math.max(0.35, Math.min(3.4, Math.abs(bis - von) / 620)) };
    });
    const t0 = performance.now();
    const schritt = jetzt => {
      if (!knopf.isConnected) return;
      const t = (jetzt - t0) / 1000;
      let fertig = true;
      Z.forEach(({ g, von, bis, ab, dauer }, i) => {
        const u = Math.max(0, Math.min(1, (t - ab) / dauer));
        if (u < 1) fertig = false;
        const w = u * u * (3 - 2 * u);
        const s = von + (bis - von) * w;
        const [x, y] = punkt(s, versatz(alt, i) * (1 - w) + versatz(plaetze, i) * w);
        const [x2] = punkt(s + (bis > von ? 4 : -4));
        stell(
          g,
          [x, y],
          u > 0 && u < 1 && von != bis,
          x2 < x - versatz(alt, i) * (1 - w) - versatz(plaetze, i) * w,
        );
      });
      if (!fertig) return requestAnimationFrame(schritt);
      sagt();
    };
    requestAnimationFrame(schritt);
  }

  /* ---------- Tafel mit dem eigenen Projekt ---------- */
  // kurz: die schmale Fassung auf der ersten Seite einer Stunde
  function tafel(kurz) {
    const d = MAPPE.d;
    const art = kurz ? " kurz" : "";
    if (!d.da)
      return `<div class="vb-tafel leer${art}"><h4>Eure Projektmappe</h4><p>${kurz ? "Öffnet sie zuerst. Dann stehen auf allen Seiten eure eigenen Namen, Ziele und Pakete." : "Noch keine Mappe offen. In Stunde 1 legt ihr sie an. Danach öffnet ihr sie am Anfang jeder Stunde."}</p><p class="ziele"><button type="button" class="laden vb-oeffnen">Mappe öffnen</button></p><p class="vb-meldung" role="status"></p></div>`;
    const P_ = d.pakete.filter(p => p.t.trim());
    const f = P_.filter(p => p.stand == 3).length;
    const naechst = P_.filter(p => p.stand < 3 && p.bis).sort((a, b) => a.bis - b.bis)[0];
    return `<div class="vb-tafel${art}"><h4>${MAPPE.esc(MAPPE.titel())}</h4><p>${MAPPE.leute()
      .map(p => MAPPE.schild(p.id))
      .join(
        " ",
      )}</p>${kurz ? "" : P_.length ? `<div class="pm-balken" role="img" aria-label="${f} von ${P_.length} Paketen fertig"><i style="width:${(100 * f) / P_.length}%"></i></div><p><b>${f} von ${P_.length}</b> Paketen fertig.${naechst ? ` Als Nächstes: ${MAPPE.esc(naechst.t)} (Stunde ${naechst.bis})` : ""}</p>` : "<p>Der Plan kommt in Stunde 5.</p>"}<p class="ziele"><button type="button" class="laden vb-mappe">Mappe aufschlagen</button><button type="button" class="laden hell vb-speichern">Speichern</button></p></div>`;
  }
  const tafelAn = el => {
    const t = el.querySelector(".vb-tafel");
    if (!t) return;
    const neu = () => {
      if (!el.isConnected || !el.querySelector(".vb-tafel")) return ab();
      el.querySelector(".vb-tafel").outerHTML = tafel(
        el.querySelector(".vb-tafel").classList.contains("kurz"),
      );
      knoepfe();
      dispatchEvent(new Event("resize"));
    };
    const ab = MAPPE.lausche(art => (!art || art == "gespeichert") && neu());
    const knoepfe = () => {
      el.querySelector(".vb-oeffnen")?.addEventListener("click", () =>
        MAPPE.oeffnen((text, gut) => {
          const m = el.querySelector(".vb-meldung");
          if (m && !gut) m.innerHTML = text;
        }),
      );
      el.querySelector(".vb-mappe")?.addEventListener("click", () => MAPPE.auf());
      el.querySelector(".vb-speichern")?.addEventListener("click", MAPPE.speichern);
    };
    knoepfe();
  };

  const G = GESCHICHTE({
    thema: "i285",
    ort: "bau285",
    klasse: "vb",
    mal: 6271840397n,
    dazu: 8452071639n,
    schild: "Gegraben",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="vb-buehne"><div class="vb-szene" tabindex="-1">${szene(p, G)}</div><button type="button" class="laden vb-los">Wachwechsel!</button><p class="vb-ruf" role="status"></p></div><div class="vb-unten"><div class="vb-text"><h3>Vier im Bau</h3><p>${
        n == G.N
          ? "Alle 14 Kammern sind fertig. Suri, Kata, Kala und Hari verneigen sich vor eurem Team."
          : n
            ? `<b>${n} von ${G.N}</b> Kammern sind gegraben. In Stunde 14 öffnet die Messehalle, dann muss euer Projekt fertig sein.`
            : "Im Tierpark Hellabrunn haben vier Erdmännchen eine Agentur gegründet. <b>Suri</b> spricht, <b>Kata</b> plant, <b>Kala</b> baut, <b>Hari</b> prüft. Sie nehmen Aufträge an, für die man mehr als zwei Pfoten braucht. Jetzt suchen sie Verstärkung: euer Team. Ihr habt 14 Stunden."
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div>${tafel()}<p class="vb-lehrkraft">Für Lehrkräfte: <a href="projektbau.html">Ablauf, Druckfristen, Aushänge, Vorlagen und Bewertung</a></p></div></div>`;
    },

    an(el, G) {
      tafelAn(el);
      if (!el.querySelector(".vb-szene")) return;
      vorbereiten(el, G);
      el.querySelector(".vb-los").addEventListener("click", () => wechsel(el, G));
    },

    ziel: () => "Damit diese Kammer gegraben wird",

    lohn(n, G) {
      const da = G.zaehl();
      return [
        `<img src="${P}kammer-${n}.svg" alt="">`,
        `<b>${KAMMERN[n - 1][1]}</b> ${da == G.N ? "Damit ist der ganze Bau fertig!" : `${da == 1 ? "Eine Kammer ist" : `${da} von ${G.N} Kammern sind`} gegraben.`}${MAPPE.ungesichert() ? " Habt ihr die Projektmappe gespeichert?" : ""}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück im Bau! ${z == 1 ? "Eine Kammer ist" : `${z} von 14 Kammern sind`} schon gegraben.`,

    urkunde: {
      ab: AB,
      knopf: "Urkunde drucken",
      haus: "Agentur Vier im Bau, Tierpark Hellabrunn, München",
      titel: "Projekt-Urkunde",
      satz: (z, N) =>
        `hat <b>${z} von ${N} Projektstunden</b> durchgehalten, ein Projekt von der ersten Idee bis zur Messe gebracht und dabei nie allein gegraben.`,
      liste: [
        "Kunden befragen und Ziele festlegen",
        "Ideen sammeln und entwerfen",
        "Arbeit aufteilen und Termine halten",
        "Prototypen bauen und testen",
        "Aus Fehlern lernen",
        "Ergebnisse dokumentieren und vorstellen",
      ],
      bild: "bilder/projekt/urkunde.svg",
    },
  });

  // Auf der ersten Seite jeder Stunde: Mappe öffnen, damit gleich alle Blätter gefüllt sind
  THEMEN.i285.extras.start = n => (n == 1 ? "" : `<div class="vb-start">${tafel(true)}</div>`);
  return G;
})();

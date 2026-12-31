/* Edi erfindet: die Übersicht von Modul 2.4.6.

   Edi ist ein Eisvogel an der Isar und betreibt ein Erfinderwerk. Auf einem Fließband stehen 14 Stationen. Solange eine
   Stunde fehlt, liegt über ihrer Maschine eine Plane. Bei „Band läuft!“ fährt ein Einfall durch alle fertigen Stationen
   und verändert sich dort: aus der Glühbirne wird eine Skizze, daraus ein Modell, am Ende ein Produkt.
   Neben dem Bild steht, wie weit das eigene Produkt ist. Das weiß die Produktakte (js/produkt/akte.js).

   STATIONEN  [Name, Satz auf der letzten Seite, x, y, was Edi dort ruft]
              x ist die Mitte der Station, y die Höhe des Bandes in der Übersicht (1180 × 540)
   Die Bilder zeichnet erzeuger/bilder-2-4-6.py: werk-1.svg … sind die Maschinen, band-0.svg … der Einfall danach. */
const EDI = (() => {
  const OBEN = 214;
  const UNTEN = 470;
  const STATIONEN = [
    [
      "Einfallstor",
      "Das Einfallstor steht offen. Ab jetzt darf jede Idee herein.",
      92,
      OBEN,
      ["Herein mit dir! Schuhe abputzen!", "Noch ein Einfall! Hat der eine Eintrittskarte?"],
    ],
    [
      "Problemsieb",
      "Das Problemsieb rüttelt. Übrig bleibt, was wirklich nervt.",
      258,
      OBEN,
      ["Kein Problem? Dann bleibst du hängen.", "Uff, das ist ein dickes Problem. Wunderbar!"],
    ],
    [
      "Lastenwaage",
      "Die Lastenwaage ist geeicht. „Schön stabil“ wiegt hier gar nichts.",
      424,
      OBEN,
      ["Stabil? Wie viel Gramm sind stabil?", "Muss nach links, Kann nach rechts!"],
    ],
    [
      "Ideenmischer",
      "Der Ideenmischer brummt. Drei Hebel, 27 Möglichkeiten.",
      590,
      OBEN,
      [
        "Klemmen, kleben, binden: einmal umrühren!",
        "Nicht in die erste Idee verlieben. Ja, ich rede mit mir.",
      ],
    ],
    [
      "Weichenstellwerk",
      "Die Weiche ist gestellt. Nur ein Weg führt weiter.",
      756,
      OBEN,
      ["Punkte zählen, nicht Bauchgefühl!", "Weg C! Der mit den meisten Punkten."],
    ],
    [
      "Maßkammer",
      "In der Maßkammer passt jetzt alles. Mit genau so viel Luft, wie es braucht.",
      922,
      OBEN,
      ["Sitzt, passt, wackelt und hat Luft!", "42,4 plus ein bisschen. Genau so."],
    ],
    [
      "Konstruktionsbüro",
      "Im Konstruktionsbüro dreht sich dein erstes eigenes Modell.",
      1088,
      OBEN,
      ["Alles schwarz? Dann austragen!", "Speichern? Macht Onshape selbst. Danke, Onshape."],
    ],
    [
      "Druckerei",
      "Die Druckerei läuft. Schicht auf Schicht auf Schicht.",
      1088,
      UNTEN,
      ["Nicht anfassen! Heiß! Ich spreche aus Erfahrung.", "Schicht 87 von 278. Ich bringe Popcorn."],
    ],
    [
      "Rechenwerk",
      "Das Rechenwerk rattert. Jetzt weißt du, was dein Produkt wirklich kostet.",
      922,
      UNTEN,
      [
        "Ein Euro? Dafür bekomme ich nicht mal einen Fisch!",
        "Material, Maschine, Arbeit, Verpackung. Klingeling!",
      ],
    ],
    [
      "Rüttelbank",
      "Die Rüttelbank hat ihr erstes Opfer. Es war sehr lehrreich.",
      756,
      UNTEN,
      ["Knack! Oh. Sehr gut!", "Kaputt heißt: Jetzt weiß ich, wo."],
    ],
    [
      "Zweitwerk",
      "Im Zweitwerk wird alles noch einmal besser gebaut.",
      590,
      UNTEN,
      [
        "Strebe drunter, Rillen drauf, fertig ist Version 2.",
        "Niemand baut beim ersten Mal richtig. Wirklich niemand.",
      ],
    ],
    [
      "Fotostudio",
      "Im Fotostudio gehen die Lampen an. Bitte lächeln!",
      424,
      UNTEN,
      ["Kinn hoch! Ach so, du hast ja keins.", "Noch mehr Lichtstrahlen, bitte!"],
    ],
    [
      "Packerei",
      "In der Packerei bekommt dein Produkt Namen, Preis und Karton.",
      258,
      UNTEN,
      ["Sitzt. Das ist der ganze Werbespruch.", "Pfote drauf, Schleife drum!"],
    ],
    [
      "Messehalle",
      "Die Messehalle ist eröffnet. Halb München steht Schlange.",
      92,
      UNTEN,
      [
        "Treten Sie näher! Anfassen ausdrücklich erlaubt!",
        "Vom Einfall ins Regal. Und das mit so kurzen Beinen.",
      ],
    ],
  ];
  const AB = 10; // so viele Stunden braucht man für die Urkunde
  // Weg auf dem Band: oben nach rechts, über die Rutsche hinunter, unten nach links. Steht auch in bilder-2-4-6.py.
  const WEG = `M-30 ${OBEN}H1112C1158 ${OBEN} 1166 262 1158 316S1140 ${UNTEN} 1100 ${UNTEN}H-30`;
  const P = "bilder/edi/";
  const K = () => THEMEN.i246.kapitel;

  function szene(p, G) {
    const da = G.S.fertig;
    const hier = da.indexOf(false);
    const n = G.zaehl();
    const station = ([name, , x, y], i) => {
      const lage = da[i] ? "ist fertig" : i == hier ? "kommt als Nächstes" : "fehlt noch";
      return `<a href="#${p}-i246-${i + 1}" class="${da[i] ? "da" : i == hier ? "hier" : ""}" aria-label="${i + 1}: ${K()[i].titel.replace(/([^!?])$/, "$1.")} ${name}, ${lage}"><title>${i + 1}: ${K()[i].titel}</title><image class="werk" href="${P}${da[i] ? `werk-${i + 1}` : i == hier ? "plane-auf" : "plane"}.svg" x="${x - 82}" y="${y - 156}" width="164" height="164"/><g class="nr" transform="translate(${x - 62} ${y - 132})"><circle r="15"/><text y="5.5">${i + 1}</text></g></a>`;
    };
    return `<svg viewBox="0 0 1180 540" role="group" aria-label="Edis Erfinderwerk mit 14 Stationen"><image href="${P}werk-grund.svg" width="1180" height="540"/><path class="ei-weg" d="${WEG}"/>${STATIONEN.map(station).join("")}<image href="${P}werk-vorn.svg" width="1180" height="540" class="ei-vorn"/><g class="ei-ding" hidden><image href="${P}band-0.svg" x="-33" y="-62" width="66" height="66"/></g><g class="ei-vogel"><image class="sitzt" href="bilder/figuren/edi.svg" x="-36" y="-72" width="80" height="73"/><image class="f1" href="${P}flug-1.svg" x="-52" y="-52" width="104" height="78"/><image class="f2" href="${P}flug-2.svg" x="-52" y="-52" width="104" height="78"/></g>${n == G.N ? `<image class="ei-fahne" href="${P}wimpel.svg" x="300" y="2" width="580" height="60"/>` : ""}</svg>`;
  }

  let laeuft = 0;
  const RUHE = [1086, 82]; // hier sitzt Edi, wenn das Band steht: auf seinem Klemmast
  function vorbereiten(el) {
    const svg = el.querySelector(".ei-szene svg");
    const vogel = svg.querySelector(".ei-vogel");
    vogel.setAttribute("transform", `translate(${RUHE.join(" ")})`);
    vogel.classList.remove("fliegt");
    return { svg, vogel, weg: svg.querySelector(".ei-weg"), ding: svg.querySelector(".ei-ding") };
  }

  function los(el, G) {
    const { vogel, weg, ding } = vorbereiten(el);
    const ruf = el.querySelector(".ei-ruf");
    const knopf = el.querySelector(".ei-los");
    const da = G.S.fertig;
    const letzte = da.lastIndexOf(true);
    if (letzte < 0) {
      ruf.innerHTML = `Ohne Maschine kein Produkt. Hilf Edi, die erste Plane abzunehmen: <a href="${location.hash.split("/")[0]}-1">Los mit Stunde 1!</a>`;
      return;
    }
    const bild = ding.querySelector("image");
    const lang = weg.getTotalLength();
    // Zu jeder Station die Stelle auf dem Weg
    const S = STATIONEN.map(([, , x, y]) => {
      let [best, s] = [Infinity, 0];
      for (let l = 0; l <= lang; l += 5) {
        const q = weg.getPointAtLength(l);
        const w = Math.hypot(q.x - x, q.y - y);
        if (w < best) [best, s] = [w, l];
      }
      return s;
    });
    const s = STATIONEN[letzte];
    const sagt = () => {
      knopf.disabled = false;
      ruf.innerHTML = `<b>Edi, ${s[0]}:</b> „${STUNDE.misch(s[4])[0]}“`;
    };
    const setze = i => bild.setAttribute("href", `${P}band-${i}.svg`);
    const bis = S[letzte];
    const stell = l => {
      const q = weg.getPointAtLength(l);
      ding.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
      return q;
    };
    ding.hidden = false;
    ding.removeAttribute("hidden");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setze(letzte + 1);
      stell(bis);
      return sagt();
    }
    // Bilder vorher laden, damit nichts flackert
    for (let i = 0; i <= letzte + 1; i++) new Image().src = `${P}band-${i}.svg`;
    knopf.disabled = true;
    ruf.innerHTML = "";
    const id = ++laeuft;
    const t0 = performance.now();
    let stand = 0;
    setze(0);
    vogel.classList.add("fliegt");
    const dauer = Math.max(1400, (bis / lang) * 11000);
    let platz = [...RUHE];
    const schritt = jetzt => {
      if (id != laeuft || !knopf.isConnected) return;
      const t = Math.min(1, (jetzt - t0) / dauer);
      const l = bis * t;
      const q = stell(l);
      while (stand <= letzte && l >= S[stand] - 2) {
        if (da[stand]) {
          setze(stand + 1);
          ding.classList.remove("plopp");
          void ding.getBoundingClientRect();
          ding.classList.add("plopp");
        }
        stand++;
      }
      // Edi fliegt ein Stück voraus
      const v = weg.getPointAtLength(Math.min(lang, l + 60));
      const ziel = [v.x + (q.y > 300 ? -20 : 20), v.y - 118 + 8 * Math.sin(jetzt / 160)];
      platz = platz.map((x, i) => x + (ziel[i] - x) * 0.09);
      vogel.setAttribute(
        "transform",
        `translate(${platz.map(x => x.toFixed(1)).join(" ")})${ziel[0] < platz[0] - 2 ? " scale(-1 1)" : ""}`,
      );
      if (t < 1) return requestAnimationFrame(schritt);
      sagt();
      heim(jetzt);
    };
    // Zurück auf seinen Klemmast
    const heim = start => {
      const von = [...platz];
      const flug = jetzt => {
        if (id != laeuft || !knopf.isConnected) return;
        const u = Math.min(1, (jetzt - start) / 1300);
        const w = u * u * (3 - 2 * u);
        const x = von.map((a, i) => a + (RUHE[i] - a) * w);
        vogel.setAttribute(
          "transform",
          `translate(${x.map(y => y.toFixed(1)).join(" ")})${RUHE[0] < von[0] ? " scale(-1 1)" : ""}`,
        );
        if (u < 1) return requestAnimationFrame(flug);
        vogel.setAttribute("transform", `translate(${RUHE.join(" ")})`);
        vogel.classList.remove("fliegt");
      };
      requestAnimationFrame(flug);
    };
    requestAnimationFrame(schritt);
  }

  /* ---------- Tafel mit dem eigenen Produkt ---------- */
  // kurz: die schmale Fassung auf der ersten Seite einer Stunde
  function tafel(kurz) {
    const d = AKTE.d;
    const art = kurz ? " kurz" : "";
    if (!d.da)
      return `<div class="vb-tafel leer${art}"><h4>Deine Produktakte</h4><p>${kurz ? "Öffne sie zuerst. Dann weiß jede Seite, was du gerade erfindest." : "Noch keine Akte offen. In Stunde 1 legst du sie an. Danach öffnest du sie am Anfang jeder Stunde."}</p><p class="ziele"><button type="button" class="laden ei-oeffnen">Akte öffnen</button></p><p class="vb-meldung" role="status"></p></div>`;
    const B = AKTENBLAETTER;
    const L = B.lage(d);
    const n = B.REIHE.filter(k => L[k][0]).length;
    const naechst = B.REIHE.find(k => !L[k][0]);
    return `<div class="vb-tafel${art}"><h4>${AKTE.esc(AKTE.titel())}</h4><p>${[d.name, d.firma].filter(Boolean).map(AKTE.esc).join(", ") || "Noch ohne Namen"}</p>${kurz ? "" : `<div class="pm-balken" role="img" aria-label="${n} von ${B.REIHE.length} Blättern fertig"><i style="width:${(100 * n) / B.REIHE.length}%"></i></div><p><b>${n} von ${B.REIHE.length}</b> Blättern sind fertig.${naechst ? ` Als Nächstes: ${B[naechst].n}.` : ""}</p>`}<p class="ziele"><button type="button" class="laden ei-akte">Akte ansehen</button> <button type="button" class="laden hell ei-speichern">Speichern</button></p><p class="vb-meldung" role="status"></p></div>`;
  }
  const tafelAn = el => {
    if (!el.querySelector(".vb-tafel")) return;
    const knoepfe = () => {
      const q = s => el.querySelector(s);
      q(".ei-oeffnen")?.addEventListener("click", () =>
        AKTE.oeffnen((text, gut) => {
          const m = q(".vb-meldung");
          if (m && !gut) m.innerHTML = text;
        }),
      );
      q(".ei-akte")?.addEventListener("click", () => AKTE.auf());
      q(".ei-speichern")?.addEventListener("click", AKTE.speichern);
    };
    const ab = AKTE.lausche(art => {
      const t = el.isConnected && el.querySelector(".vb-tafel");
      if (!t) return ab();
      if (art && art != "gespeichert") return;
      t.outerHTML = tafel(t.classList.contains("kurz"));
      knoepfe();
      dispatchEvent(new Event("resize"));
    });
    knoepfe();
  };

  const G = GESCHICHTE({
    thema: "i246",
    ort: "edi246",
    klasse: "ei",
    mal: 7340962811n,
    dazu: 5018274463n,
    schild: "Aufgebaut",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="ei-buehne"><div class="ei-szene" tabindex="-1">${szene(p, G)}</div><button type="button" class="laden ei-los">Band läuft!</button><p class="ei-ruf" role="status"></p></div><div class="vb-unten"><div class="vb-text"><h3>Edi erfindet</h3><p>${
        n == G.N
          ? "Alle 14 Stationen laufen. Vom Einfall bis ins Regal, und du warst bei jedem Schritt dabei."
          : n
            ? `<b>${n} von ${G.N}</b> Stationen laufen. In Stunde 14 öffnet die Messehalle, dann muss dein Produkt fertig sein.`
            : "Japans Schnellzug hat vorne die Form von Edis Schnabel. Gefragt hat ihn niemand. Jetzt erfindet der <b>Eisvogel von der Isar</b> selbst, und du auch: In 14 Stunden wird aus einem Problem ein fertiges Produkt aus dem 3D-Drucker."
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div>${tafel()}<p class="vb-lehrkraft">Für Lehrkräfte: <a href="produktentwicklung.html">Ablauf, Druckfristen, Material und Bewertung</a></p></div></div>`;
    },

    an(el, G) {
      tafelAn(el);
      if (!el.querySelector(".ei-szene")) return;
      vorbereiten(el);
      el.querySelector(".ei-los").addEventListener("click", () => los(el, G));
    },

    ziel: () => "Damit diese Station läuft",

    lohn(n, G) {
      const da = G.zaehl();
      return [
        `<img src="${P}werk-${n}.svg" alt="">`,
        `<b>${STATIONEN[n - 1][1]}</b> ${da == G.N ? "Damit läuft das ganze Werk!" : `${da == 1 ? "Eine Station läuft" : `${da} von ${G.N} Stationen laufen`}.`}${AKTE.ungesichert() ? " Hast du deine Akte gespeichert?" : ""}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück im Erfinderwerk! ${z == 1 ? "Eine Station läuft" : `${z} von 14 Stationen laufen`} schon.`,

    urkunde: {
      ab: AB,
      knopf: "Erfinderpatent drucken",
      haus: "Edis Erfinderwerk an der Isar, München",
      titel: "Erfinderpatent",
      satz: (z, N) =>
        `hat in <b>${z} von ${N} Stunden</b> ein eigenes Produkt entwickelt: vom ersten Ärger über den kaputten Prototyp bis zum fertigen Stück aus dem 3D-Drucker.`,
      liste: [
        "Probleme erkennen und Anforderungen messbar machen",
        "Varianten entwerfen, vergleichen und entscheiden",
        "Mit Variablen konstruieren und Passungen einplanen",
        "Prototypen drucken, testen und verbessern",
        "Kosten berechnen und einen Preis finden",
        "Produkte rendern, bewerben und vorstellen",
      ],
      bild: "bilder/edi/urkunde.svg",
    },
  });

  // Auf der ersten Seite jeder Stunde: Akte öffnen, damit gleich alle Blätter gefüllt sind
  THEMEN.i246.extras.start = n => (n == 1 ? "" : `<div class="vb-start">${tafel(true)}</div>`);
  return G;
})();

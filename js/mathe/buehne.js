/* Rahmen für „Dreiecke und Vierecke“ in Klasse 8 II/III: Auf dem Schulfest entsteht eine Bühne. Zu jeder Kachel gehört ein
   Teil davon. Es ist zuerst nur blass zu sehen und steht, sobald jede Übung der Kachel mindestens einen Stern hat. Die beiden
   Kacheln mit Selbsttest und Übungszirkel haben keine eigenen Übungen: Ihr Teil steht, wenn alle anderen des Abschnitts stehen.
   Neben den Sprechblasen stehen Dinge von der Bühnentechnik statt der Crew aus Klasse 5.

   BUEHNE() meldet die Übersicht an, gerufen am Ende der Inhalte. Sterne und Kacheln kommen aus reise.js.
   Bilder: bilder/mathe/buehne/teil-0.svg bis teil-14.svg, gezeichnet von erzeuger/mathe-bilder-8.py. Alle sind gleich groß und
   liegen übereinander. Aussehen: css/mathe-buehne.css */
const BUEHNE = (() => {
  const B = "bilder/mathe/buehne/";
  const [funk, licht, richtig, plan, konfetti] = ["funk", "licht", "richtig", "plan", "konfetti"].map(
    n => `${B}${n}.svg`,
  );
  // MZ.figur("deka") zeigt in Klasse 8 das Funkgerät
  MZ.figur.tausch[8] = {
    funk,
    licht,
    alba: richtig,
    "alba-jubelt": konfetti,
    deka: funk,
    "deka-jubelt": konfetti,
    "deka-schreibt": plan,
    "ham-denkt": plan,
    "ham-jubelt": konfetti,
    "ham-ups": funk,
  };

  // Lampen statt Bojen und andere Farben, solange Klasse 8 offen ist
  const klasse = () => document.body.classList.toggle("klasse8", location.hash.startsWith("#8"));
  klasse();
  addEventListener("hashchange", klasse);

  // Name des Teils und ob es einer oder mehrere sind
  const TEILE = [
    ["Traversen", 2],
    ["Boxentürme", 2],
    ["Regiepult", 1],
    ["Dach", 1],
    ["Kamerakran", 1],
    ["Scheinwerfer", 2],
    ["Abspannseile", 2],
    ["Wimpelketten", 2],
    ["Bühnenboden", 1],
    ["Rampe", 1],
    ["Lautsprecher am Dach", 2],
    ["Drachen", 2],
    ["Hebebühne", 1],
    ["Band und Publikum", 2],
  ];
  const ARTIKEL = { Rampe: "die", Hebebühne: "die", Regiepult: "das", Dach: "das" };
  const mitArtikel = n =>
    `${TEILE[n - 1][1] > 1 ? (n == 14 ? "" : "die ") : (ARTIKEL[TEILE[n - 1][0]] || "der") + " "}${TEILE[n - 1][0]}`;
  const steht = n => (TEILE[n - 1][1] > 1 ? "stehen" : "steht");
  // So liegen die Teile übereinander, das hinterste zuerst
  const STAPEL = [12, 7, 8, 9, 10, 1, 4, 11, 2, 6, 14, 13, 5, 3];
  const ABSCHNITTE = [
    ["Dreiecke", "Konstruieren mit Zirkel und Geodreieck, Kongruenzsätze und Aufgaben im Maßstab", 1],
    ["Vierecke", "Vom wackligen Rahmen bis zum Haus der Vierecke", 9],
  ];
  const abschnitt = n => (n < ABSCHNITTE[1][2] ? [1, 8] : [9, 14]);

  const fertig = (n, h) => {
    const [, alle] = h.sterne(n);
    if (alle) return !h.offen(n);
    const [von, bis] = abschnitt(n);
    for (let i = von; i < bis; i++) if (!h.sterne(i)[1] || h.offen(i)) return false;
    return true;
  };

  function oben(zeile, h) {
    const da = TEILE.map((_, i) => fertig(i + 1, h));
    const n = da.filter(Boolean).length;
    // Die erste Kachel mit Übungen, an der noch etwas fehlt
    const naechste = TEILE.findIndex((_, i) => h.sterne(i + 1)[1] && !da[i]) + 1;
    const o = naechste && h.offen(naechste);
    return `<section class="mr mb"><div class="mb-bild" role="img" aria-label="Bühne auf dem Schulfest. ${
      n
        ? `Aufgebaut: ${TEILE.filter((_, i) => da[i])
            .map(t => t[0])
            .join(", ")}`
        : "Noch ist nichts aufgebaut."
    }"><img src="${B}teil-0.svg" alt="">${STAPEL.map(i => `<img src="${B}teil-${i}.svg" alt=""${da[i - 1] ? ' class="da"' : ""}>`).join("")}</div><div class="mr-text"><div><h3>Bühne frei!</h3><p>In zwei Wochen ist Schulfest, und du baust die Bühne mit auf. Zu jeder Kachel gehört ein Teil. Es steht, sobald jede Übung der Kachel mindestens einen Stern hat.</p>${zeile}</div><div class="mb-stand"><p><b>${n} von ${TEILE.length}</b> Teilen ${n == 1 ? "steht" : "stehen"}.</p>${o ? `<p>Als Nächstes: <b>${mitArtikel(naechste)}</b></p><p><a href="${o.zu}">${o.titel}</a></p>` : n == TEILE.length ? "<p><b>Vorhang auf!</b> Alles steht, das Fest kann beginnen.</p>" : ""}</div></div></section>`;
  }

  // Letzte Seite einer Stunde: Steht das Teil schon?
  function ende(n, h) {
    if (!h.sterne(n)[1]) return "";
    const o = h.offen(n);
    const [name] = TEILE[n - 1];
    return `<p class="mb-neu"><img src="${o ? plan : konfetti}" alt=""><span>${
      o
        ? `Für ${mitArtikel(n).replace(/^der /, "den ")} fehlt noch ein Stern bei <a href="${o.zu}">${o.titel}</a>.`
        : `<b>${name}: ${steht(n)}!</b> Schau dir auf der Übersicht deine Bühne an.`
    }</span></p>`;
  }

  return () =>
    REISE({
      thema: "dv8",
      adresse: "8-ii-dv8",
      ort: "mathe8dv",
      nr: "Lernbereich 1",
      oben,
      ende,
      teile: ABSCHNITTE,
    });
})();

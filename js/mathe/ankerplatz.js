/* Ankerplatz am Ende eines Abschnitts: Selbsttest und Übungszirkel, gedacht für Übungsstunden mit ausgeliehenen Tablets.

   Schritte in den Inhalten:
     { art: "test", titel, info, themen: [["Runden", "runden", 1], ...] }
         Zu jedem Thema eine Aufgabe: Name, Übung, Stufe (0, 1 oder 2). Jede darf man nur einmal versuchen. Danach steht
         da, was schon sitzt, und bei allem anderen führen zwei Knöpfe zum Hefteintrag und zur Übung.
     { art: "zirkel", titel, info, gruppen: [["Runden und Schätzen", ["runden", "raster", ...]], ...] }
         Alle Übungen eines Abschnitts auf einer Seite, mit ihren Sternen. Wer eine antippt, übt gleich hier.

   ANKERPLATZ.wo sagt zu jeder Übung, wo sie steht und wo der Hefteintrag dazu: { runden: { uebe: "#5-nat-6/5", heft: "#5-nat-6/4" } }.
   ANKERPLATZ.verbinde("5-nat", kapitel) füllt das am Ende einer Inhaltsdatei aus. Der Hefteintrag steht in derselben Stunde,
   sonst in derselben Kachel oder in der Kachel mit der Nummer eintrag. */
const ANKERPLATZ = (() => {
  const { UEBUNGEN, KASTEN, TIPPS, stelle, uebe, bojen } = TRAINING;
  const wo = {};
  const passt = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const sterne = id => {
    const n = TRAINING.sterne(id);
    return `<span class="ma-sterne" role="img" aria-label="${n} von 3 Sternen">${"★".repeat(n)}<i>${"★".repeat(3 - n)}</i></span>`;
  };

  /* ---------- Selbsttest ---------- */
  function test(el, s, gut) {
    const wurzel = el.querySelector(".ma-training");
    const ort = wurzel.querySelector(".ma-aufgabe");
    const T = s.themen;
    let t;
    let R;

    const kopf = () => {
      wurzel.querySelector(".ma-thema").innerHTML =
        R.length < T.length ? `<b>${R.length + 1}.</b> ${T[R.length][0]}` : "";
      wurzel.querySelector(".ma-bojen").innerHTML = bojen(R, T.length);
    };

    const ergebnis = () => {
      const n = R.filter(r => r == "an").length;
      const anteil = n / T.length;
      kopf();
      t = null;
      gut();
      ort.innerHTML = `<div class="ma-sprech"><img src="${MZ.figur(anteil >= 0.8 ? "alba-jubelt" : anteil >= 0.5 ? "alba" : "deka")}" alt=""><p><b>${n} von ${T.length} richtig.</b> ${n == T.length ? "Alles sitzt. Du bist startklar!" : anteil >= 0.5 ? "Das sitzt schon gut. Den Rest holst du dir jetzt." : "Gut, dass du nachgesehen hast. Jetzt weißt du genau, was du üben kannst."}</p></div><ul class="ma-ergebnis">${T.map(
        ([name, id], i) => {
          const ja = R[i] == "an";
          const w = wo[id] || {};
          return `<li class="${ja ? "ja" : "nein"}"><b aria-label="${ja ? "richtig" : "falsch"}">${ja ? "✓" : "✗"}</b><span>${name}</span>${ja ? "" : `${w.heft ? `<a class="laden hell" href="${w.heft}">Hefteintrag</a>` : ""}${w.uebe ? `<a class="laden hell" href="${w.uebe}">Üben</a>` : ""}`}</li>`;
        },
      ).join("")}</ul><p class="knoepfe"><button type="button" class="hell">Neuer Test</button></p>`;
      ort.querySelector("button").onclick = start;
      passt();
    };

    function naechste() {
      if (R.length == T.length) return ergebnis();
      kopf();
      const [, id, stufe] = T[R.length];
      t = UEBUNGEN[id].stufen[stufe]();
      stelle(ort, t, {
        versuche: 1,
        weiter: naechste,
        weiterText: R.length == T.length - 1 ? "Ergebnis ansehen" : "Nächste Aufgabe",
        fertig(ok) {
          R.push(ok ? "an" : "aus");
          wurzel.querySelector(".ma-bojen").innerHTML = bojen(R, T.length);
        },
      });
    }

    function start() {
      R = s.ergebnis = []; // bleibt stehen, auch wenn jemand zum Üben weggeht und zurückkommt
      naechste();
    }

    wurzel.aufgabe = () => t; // für die Tests
    wurzel.tipp = () =>
      t
        ? "Im Test gibt es keine Tipps, sonst wüsstest du nachher nicht, was du schon allein kannst. Rate lieber nicht: Ein Fehler zeigt dir, was du noch üben solltest."
        : "Tippe bei einem Thema mit ✗ auf „Hefteintrag“ und danach auf „Üben“. Mit dem Pfeil im Browser kommst du hierher zurück.";
    if (s.ergebnis?.length) {
      R = s.ergebnis;
      naechste();
    } else start();
  }

  /* ---------- Übungszirkel ---------- */
  function zirkel(el, s, gut) {
    const ort = el.querySelector(".ma-zirkel");
    const alle = s.gruppen.flatMap(g => g[1]);
    const summe = () => alle.reduce((n, id) => n + TRAINING.sterne(id), 0);

    const wahl = () => {
      const n = summe();
      ort.innerHTML = `<p class="ma-summe"><b>★ ${n} von ${alle.length * 3}</b> ${n == alle.length * 3 ? "Mehr geht nicht!" : "Sternen hast du schon. Such dir eine Übung aus:"}</p><div class="ma-gruppen">${s.gruppen
        .map(
          ([name, L]) =>
            `<section><h3>${name}</h3>${L.map(id => `<button type="button" class="hell" data-u="${id}"><b>${UEBUNGEN[id].titel}</b>${sterne(id)}</button>`).join("")}</section>`,
        )
        .join("")}</div>`;
      ort.querySelectorAll("[data-u]").forEach(b => (b.onclick = () => oeffne(b.dataset.u)));
      zurueck();
      passt();
    };

    const oeffne = id => {
      ort.innerHTML = `<div class="ma-uebung"><button type="button" class="hell ma-zurwahl">◀ Zur Auswahl</button><h3>${UEBUNGEN[id].titel}</h3></div>${KASTEN}`;
      ort.querySelector(".ma-zurwahl").onclick = () => {
        wahl();
        ort.querySelector(`[data-u="${id}"]`).focus({ preventScroll: true });
      };
      uebe(ort, { was: id, heft: wo[id]?.heft }, gut);
      zurueck();
      passt();
    };

    // Ein offener Tipp gehört zur Übung davor
    const zurueck = () => el.closest(".folie")?.querySelector(".hilfe")?.zurueck?.();

    wahl();
    if (summe() > 0) gut();
  }

  const imZirkel = (i, sonst) => e => (e.querySelector(".ma-training") ? TIPPS[i](e) : sonst);

  STUNDE.neu("test", {
    name: "Teste dich",
    pruefbar: true,
    folie: "aufgaben",
    html: () =>
      '<div class="ma-training ma-test"><div class="ma-kopf"><p class="ma-thema" aria-live="polite"></p><p class="ma-bojen" role="img" aria-label="Ergebnisse"></p></div><div class="ma-aufgabe"></div></div>',
    aktiv: (el, s, h, gut) => test(el, s, gut),
    tipps: () => [TIPPS[0]],
  });

  STUNDE.neu("zirkel", {
    name: "Übe",
    pruefbar: true,
    folie: "aufgaben",
    html: () => '<div class="ma-zirkel"></div>',
    aktiv: (el, s, h, gut) => zirkel(el, s, gut),
    tipps: () => [
      imZirkel(
        0,
        "Fang mit einer Übung an, bei der du im Test einen Fehler hattest. Oder mit einer, die noch gar keinen Stern hat.",
      ),
      imZirkel(1, "Jede Übung hat drei Stufen. Für jede geschaffte Stufe bekommst du einen Stern."),
    ],
  });

  function verbinde(lernbereich, kapitel) {
    const K = kapitel.map(k => k.stunden || [k]);
    const ort = (i, j, s) =>
      `#${lernbereich}-${i + 1}${j ? "-" + (j + 1) : ""}/${K[i][j].schritte.indexOf(s) + 1}`;
    const seite = (i, j) => {
      const s = K[i][j].schritte.find(s => s.art == "heftseite");
      return s && ort(i, j, s);
    };
    K.forEach((S, i) =>
      S.forEach((st, j) =>
        st.schritte
          .filter(s => s.art == "training")
          .forEach(s => {
            const k = (s.eintrag || kapitel[i].eintrag || i + 1) - 1;
            const erste = K[k].findIndex((_, m) => seite(k, m));
            s.heft = (k == i && seite(i, j)) || (erste < 0 ? undefined : seite(k, erste));
            wo[s.was] = wo[s.was] || { heft: s.heft, uebe: ort(i, j, s) };
          }),
      ),
    );
  }

  return { wo, verbinde };
})();

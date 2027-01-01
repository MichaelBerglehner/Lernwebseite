/* Üben in drei Stufen mit immer neuen Zahlen.

   TRAINING.neu("runden", { titel, stufen: [f1, f2, f3] }) meldet eine Übung an. Jede Funktion liefert eine Aufgabe:
     f    Frage
     b    Bild darüber, zum Beispiel STRAHL.bild(...)
     art  wie geantwortet wird (siehe FELDER weiter unten), ohne Angabe „zahl“. Bei „ungefaehr“ zählt jede Zahl
          zwischen von und bis.
     a    Lösung
     e    Einheit hinter dem Feld
     w    Antworten zur Auswahl, a ist dann die Nummer der richtigen
     h    Tipp nach dem ersten Fehler
     x    typische Fehler: [[falsche Antwort, Tipp], ...]. Beides darf auch eine Funktion der Antwort sein.
     l    Lösungsweg

   So läuft es: Beim ersten Fehler kommt ein Tipp, beim zweiten die Lösung mit Rechenweg, danach gibt es neue Zahlen.
   Stehen nur zwei Antworten zur Wahl, kommt die Lösung gleich.
   Fünf richtige Antworten füllen die fünf Bojen, dann ist die Stufe geschafft.

   Schritte in den Inhalten:
     { art: "training", was: "runden", titel, info }               Übung mit drei Stufen
     { art: "warm", aus: [["runden", 0], ["mal"], ...], titel }    fünf schnelle Aufgaben gemischt. Kürzel ohne Stufe
                                                                   kommen aus js/spiele/aufgaben.js.
   Selbsttest und Übungszirkel am Ende eines Abschnitts stehen in ankerplatz.js.

   TRAINING.stand ist { runden: [5, 2, 0] }: richtige Antworten je Stufe, höchstens 5. Nach jeder Änderung gibt es das
   Ereignis "uebung". Das nutzt die Seekarte (reise.js). */
const TRAINING = (() => {
  const { de, lies, misch, aus } = MZ;
  const ZIEL = 5;
  const UEBUNGEN = {};
  const stand = {};
  const STUFEN = ["Grundlage", "Sicher", "Profi"];
  const F = "bilder/mathe/figuren/";
  const LOB = ["Richtig!", "Stimmt!", "Genau!", "Volltreffer!", "Passt!", "Sauber!"];

  const neu = (id, o) => {
    UEBUNGEN[id] = o;
  };
  const standVon = id => (stand[id] = stand[id] || [0, 0, 0]);

  /* ---------- Antwortfelder ----------
     html(t)               Aussehen
     an(el, t, pruef)      Knöpfe verbinden. pruef(richtig?, Wert). Mit null statt richtig? kommt nur ein Hinweis.
     zeig(el, t, wert)     nach einem Fehler markieren, was falsch ist
     loese(el, t)          Lösung eintragen */
  const ZAHLFEHLER = "Schreib nur Ziffern, zum Beispiel 4700 oder 47 000.";
  const KNOPF = '<button type="submit">Prüfen</button>';
  const ZEICHEN = {
    "<": "kleiner als",
    "=": "gleich",
    ">": "größer als",
    "∈": "ist Element von",
    "∉": "ist kein Element von",
  };
  const sperre = (el, an = true) =>
    el.querySelectorAll("input, button:not(.ma-weiter)").forEach(b => (b.disabled = an));

  const FELDER = {
    // Eine Zahl
    zahl: {
      html: t =>
        `<form class="ma-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Deine Antwort">${t.e ? `<span class="einheit">${t.e}</span>` : ""}${KNOPF}</form>`,
      an(el, t, pruef) {
        const i = el.querySelector("input");
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          if (!i.value.trim()) return pruef(null, "Schreib zuerst eine Zahl hinein.");
          const n = lies(i.value);
          if (isNaN(n)) return pruef(null, ZAHLFEHLER);
          pruef(n == t.a, n);
        };
        i.oninput = () => i.classList.remove("nein");
      },
      zeig: el => {
        const i = el.querySelector("input");
        i.classList.add("nein");
        i.select();
      },
      loese(el, t) {
        const i = el.querySelector("input");
        i.value = de(t.a);
        i.className = "ja";
      },
    },

    // Schätzen: Jede Zahl zwischen von und bis ist richtig, a ist eine gute Lösung
    ungefaehr: {
      html: t => FELDER.zahl.html(t),
      an: (el, t, pruef) =>
        FELDER.zahl.an(el, t, (gut, n) => pruef(gut == null ? null : n >= t.von && n <= t.bis, n)),
      zeig: el => FELDER.zahl.zeig(el),
      loese(el, t) {
        const i = el.querySelector("input");
        if (i.classList.contains("nein") || !i.value) i.value = de(t.a);
        i.className = "ja";
      },
    },

    // Eine Vermutung: Jede Zahl ist in Ordnung
    vermutung: {
      html: t =>
        `<form class="ma-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Deine Vermutung">${t.e ? `<span class="einheit">${t.e}</span>` : ""}<button type="submit">${t.knopf || "Merken"}</button></form>`,
      an(el, t, pruef) {
        const i = el.querySelector("input");
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const n = lies(i.value);
          if (isNaN(n))
            return pruef(null, i.value.trim() ? ZAHLFEHLER : "Schreib zuerst deine Vermutung hinein.");
          pruef(true, n);
        };
      },
      zeig() {},
      loese() {},
    },

    // Mehrere Zahlen: felder [[Name, Lösung], ...]
    zahlen: {
      html: t =>
        `<form class="ma-form ma-viele">${t.felder.map(([n]) => `<label><span>${n}</span><input type="text" inputmode="numeric" autocomplete="off"></label>`).join("")}${KNOPF}</form>`,
      an(el, t, pruef) {
        const I = [...el.querySelectorAll("input")];
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const leer = I.find(i => !i.value.trim());
          if (leer) {
            leer.focus();
            return pruef(null, "Fülle alle Felder aus.");
          }
          const W = I.map(i => lies(i.value));
          if (W.some(isNaN)) return pruef(null, ZAHLFEHLER);
          pruef(
            W.every((w, j) => w == t.felder[j][1]),
            W,
          );
        };
        I.forEach(i => (i.oninput = () => i.classList.remove("nein", "ja")));
      },
      zeig(el, t, W) {
        [...el.querySelectorAll("input")].forEach((i, j) => {
          const gut = W[j] == t.felder[j][1];
          i.classList.toggle("ja", gut);
          i.classList.toggle("nein", !gut);
        });
        el.querySelector("input.nein")?.focus();
      },
      loese(el, t) {
        [...el.querySelectorAll("input")].forEach((i, j) => {
          i.value = de(t.felder[j][1]);
          i.className = "ja";
        });
      },
    },

    // Auswahl: w ist die Liste, a die Nummer der richtigen Antwort
    wahl: {
      html: t =>
        `<div class="ma-wahl${t.w.every(w => String(w).replace(/<[^>]*>/g, "").length < 14) ? " kurz" : ""}">${t.w.map((w, i) => `<button type="button" data-i="${i}">${w}</button>`).join("")}</div>`,
      an(el, t, pruef) {
        el.querySelectorAll(".ma-wahl button").forEach(
          b => (b.onclick = () => pruef(b.dataset.i == t.a, +b.dataset.i)),
        );
      },
      zeig(el, t, w) {
        const b = el.querySelectorAll(".ma-wahl button")[w];
        b.classList.add("nein");
        b.disabled = true;
      },
      loese: (el, t) => el.querySelectorAll(".ma-wahl button")[t.a].classList.add("ja"),
    },

    // Ein Zeichen dazwischen: links, rechts und a als Zeichen. z sind die Zeichen zur Auswahl, sonst <, = und >
    zeichen: {
      html: t =>
        `<div class="ma-vergleich"><b>${t.links}</b><span class="ma-loch">?</span><b>${t.rechts}</b></div><div class="ma-wahl ma-vgl">${(t.z || ["<", "=", ">"]).map(z => `<button type="button" data-z="${z}" aria-label="${ZEICHEN[z]}">${z.replace("<", "&lt;")}</button>`).join("")}</div>`,
      an(el, t, pruef) {
        el.querySelectorAll(".ma-vgl button").forEach(
          b =>
            (b.onclick = () => {
              el.querySelector(".ma-loch").textContent = b.dataset.z;
              pruef(b.dataset.z == t.a, b.dataset.z);
            }),
        );
      },
      zeig(el, t, w) {
        const b = el.querySelector(`[data-z="${w}"]`);
        b.classList.add("nein");
        b.disabled = true;
      },
      loese(el, t) {
        el.querySelector(".ma-loch").textContent = t.a;
        el.querySelector(".ma-loch").classList.add("ja");
        el.querySelector(`[data-z="${t.a}"]`).classList.add("ja");
      },
    },

    // Mehrere richtige: w ist die Liste, a die Nummern der richtigen
    mehrfach: {
      html: t =>
        `<form class="ma-form"><div class="ma-wahl kurz">${t.w.map((w, i) => `<button type="button" data-i="${i}" aria-pressed="false">${w}</button>`).join("")}</div>${KNOPF}</form>`,
      an(el, t, pruef) {
        const B = [...el.querySelectorAll("[data-i]")];
        B.forEach(
          b =>
            (b.onclick = () => {
              b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") != "true");
              b.classList.remove("nein");
            }),
        );
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const W = B.filter(b => b.getAttribute("aria-pressed") == "true").map(b => +b.dataset.i);
          if (!W.length) return pruef(null, "Tippe zuerst alle passenden Zahlen an.");
          pruef(W.join() == t.a.join(), W);
        };
      },
      zeig(el, t, W) {
        el.querySelectorAll("[data-i]").forEach(b => {
          b.classList.toggle("nein", W.includes(+b.dataset.i) && !t.a.includes(+b.dataset.i));
        });
      },
      loese(el, t) {
        el.querySelectorAll("[data-i]").forEach(b => {
          const gut = t.a.includes(+b.dataset.i);
          b.setAttribute("aria-pressed", gut);
          b.classList.remove("nein");
          b.classList.toggle("ja", gut);
        });
      },
    },

    // Der Größe nach antippen: d sind die Zahlen, zuerst die kleinste
    reihe: {
      html: t =>
        `<p class="ma-reihe" aria-live="polite"></p><div class="ma-wahl kurz">${t.d.map(n => `<button type="button" data-n="${n}">${de(n)}</button>`).join("")}</div><p class="ma-zurueck"><button type="button" class="hell">Letzte zurücknehmen</button></p>`,
      an(el, t, pruef) {
        const reihe = [];
        const B = [...el.querySelectorAll("[data-n]")];
        const zeig = () => {
          el.querySelector(".ma-reihe").innerHTML = B.map((_, i) =>
            reihe[i] == null ? '<span class="ma-frei">…</span>' : `<span>${de(reihe[i])}</span>`,
          ).join("<b>&lt;</b>");
          B.forEach(b => (b.disabled = reihe.includes(+b.dataset.n)));
          el.querySelector(".ma-zurueck button").disabled = !reihe.length;
        };
        B.forEach(
          b =>
            (b.onclick = () => {
              reihe.push(+b.dataset.n);
              zeig();
              if (reihe.length < B.length) return;
              pruef(
                reihe.every((n, i) => !i || n > reihe[i - 1]),
                [...reihe],
              );
            }),
        );
        el.querySelector(".ma-zurueck button").onclick = () => {
          reihe.pop();
          zeig();
        };
        el.neuReihe = () => {
          reihe.length = 0;
          zeig();
        };
        zeig();
      },
      zeig: el => el.neuReihe(),
      loese(el, t) {
        el.querySelector(".ma-reihe").innerHTML = [...t.d]
          .sort((a, b) => a - b)
          .map(n => `<span class="ja">${de(n)}</span>`)
          .join("<b>&lt;</b>");
      },
    },

    // Fähnchen auf den Zahlenstrahl setzen: s ist der Strahl, rast die Genauigkeit
    strahl: {
      html: () => `<form class="ma-form ma-strahlform"><div class="ma-feld"></div>${KNOPF}</form>`,
      an(el, t, pruef) {
        const g = STRAHL.setzen(el.querySelector(".ma-feld"), t.s, {
          name: "hier",
          start: t.start ?? t.s.von,
          rast: t.rast,
          neu: () => g.klasse(""),
        });
        el.griff = g;
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          pruef(g.wert() == t.a, g.wert());
        };
      },
      zeig: el => el.griff.klasse("nein"),
      loese(el, t) {
        el.griff.setze(t.a, true);
        el.griff.klasse("ja");
        el.griff.fest();
      },
    },
  };

  const feld = t => FELDER[t.art || (t.w ? "wahl" : "zahl")];

  // Passt ein typischer Fehler zur Antwort? Sonst gibt es den allgemeinen Tipp.
  const tippZu = (t, w) => {
    const k = Array.isArray(w) ? w.join() : w;
    const x = (t.x || []).find(([v]) => (typeof v == "function" ? v(w) : v == k));
    return !x ? t.h : typeof x[1] == "function" ? x[1](w) : x[1];
  };

  const bojen = (L, n = ZIEL) =>
    Array.from({ length: n }, (_, i) => `<i class="${L[i] || ""}"></i>`).join("");

  const sprich = (wer, text, knopf = "", klasse = "") =>
    `<div class="ma-rueck ${klasse}"><img src="${F}${wer}.svg" alt=""><div><div>${text}</div>${knopf}</div></div>`;

  /* ---------- Eine Aufgabe stellen ----------
     ort     Element für die Aufgabe
     t       Aufgabe
     fertig  wird mit true (gelöst) oder false (Lösung gezeigt) aufgerufen, danach erscheint „Weiter“
     weiter  nächste Aufgabe */
  function stelle(ort, t, { fertig, weiter, versuche = 2, weiterText = "Nächste Aufgabe" }) {
    const f = feld(t);
    let v = 0;
    let zu = false;
    ort.innerHTML = `<div class="ma-frage"><p>${t.f}</p>${t.b ? `<div class="ma-bild">${t.b}</div>` : ""}</div><div class="ma-antwort">${f.html(t)}</div><div class="ma-echo" role="status"></div>`;
    const el = ort.querySelector(".ma-antwort");
    const echo = ort.querySelector(".ma-echo");
    const sag = h => {
      echo.innerHTML = h;
      dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
    };
    const schluss = (gut, h) => {
      zu = true;
      f.loese(el, t);
      sperre(el);
      el.griff?.fest();
      sag(h);
      const k = echo.querySelector(".ma-weiter");
      if (k) {
        k.onclick = weiter;
        k.focus({ preventScroll: true });
      }
      fertig(gut, v);
    };
    const knopf = `<button type="button" class="ma-weiter">${weiterText}</button>`;
    f.an(el, t, (gut, w) => {
      if (zu) return;
      if (gut == null) return sag(`<p class="ma-hinweis">${w}</p>`);
      if (gut) {
        return schluss(true, sprich("alba", `<b>${aus(LOB)}</b> ${t.g || ""}`, knopf, "gut"));
      }
      v++;
      f.zeig(el, t, w);
      if (v >= versuche) {
        return schluss(
          false,
          sprich("deka-schreibt", `<b>${t.w || t.z ? "Darum:" : "So geht es:"}</b> ${t.l}`, knopf, "loes"),
        );
      }
      sag(sprich(aus(["deka", "ham-denkt"]), `<b>Noch nicht.</b> ${tippZu(t, w)}`, "", "tipp"));
    });
    dispatchEvent(new Event("resize"));
    const erstes = el.querySelector("input");
    // Auf dem Tablet ginge sonst gleich die Tastatur auf
    if (erstes && matchMedia("(hover:hover)").matches && ort.closest(".folie:not([hidden])")) {
      erstes.focus({ preventScroll: true });
    }
  }

  const frageKurz = t => t.f + (t.links ? ` ${t.links} ? ${t.rechts}` : "");
  const einmal = t => (t.w || t.z)?.length == 2;

  /* ---------- Übung mit drei Stufen ---------- */
  const KASTEN = `<div class="ma-training"><div class="ma-kopf"><div class="ma-stufen" role="group" aria-label="Stufe">${STUFEN.map((n, i) => `<button type="button" aria-pressed="false"><i>${"★".repeat(i + 1)}</i>${n}</button>`).join("")}</div><p class="ma-bojen" role="img"></p></div><div class="ma-aufgabe"></div></div>`;

  function uebe(el, s, gut) {
    const wurzel = el.querySelector(".ma-training");
    const id = s.was;
    const U = UEBUNGEN[id];
    const S = standVon(id);
    const ort = wurzel.querySelector(".ma-aufgabe");
    let stufe =
      s.stufe ??
      Math.max(
        0,
        [0, 1, 2].findIndex(i => S[i] < ZIEL),
      );
    let t = null;
    let pech = 0;
    let letzte = "";

    const kopf = () => {
      wurzel.querySelectorAll(".ma-stufen button").forEach((b, i) => {
        b.setAttribute("aria-pressed", i == stufe);
        b.classList.toggle("voll", S[i] >= ZIEL);
      });
      const b = wurzel.querySelector(".ma-bojen");
      b.innerHTML = bojen(Array(S[stufe]).fill("an"));
      b.setAttribute("aria-label", `${S[stufe]} von ${ZIEL} richtig`);
    };

    const geschafft = () => {
      const noch = stufe < 2;
      ort.innerHTML = `<div class="ma-stufe-voll"><img src="${F}${aus(["alba-jubelt", "deka-jubelt", "ham-jubelt"])}.svg" alt=""><div><p class="gross-text"><b>Fünf richtige! Stufe ${"★".repeat(stufe + 1)} ist geschafft.</b></p><p>${noch ? `Traust du dich an ${"★".repeat(stufe + 2)}? Oder geh mit dem Pfeil zur nächsten Seite.` : "Mehr geht hier nicht. Der Pfeil bringt dich zur nächsten Seite."}</p><p class="knoepfe">${noch ? `<button type="button" class="ma-weiter" data-h>Weiter mit ${"★".repeat(stufe + 2)}</button>` : ""}<button type="button" class="hell" data-m>Noch mehr üben</button></p></div></div>`;
      ort.querySelector("[data-h]")?.addEventListener("click", () => waehle(stufe + 1));
      ort.querySelector("[data-m]").onclick = naechste;
      ort.querySelector("button").focus({ preventScroll: true });
      dispatchEvent(new Event("resize"));
    };

    function naechste() {
      // Nicht zweimal dieselbe Aufgabe hintereinander
      t = MZ.bis(U.stufen[stufe], x => frageKurz(x) + (x.b || "") != letzte);
      letzte = frageKurz(t) + (t.b || "");
      stelle(ort, t, {
        versuche: einmal(t) ? 1 : 2, // bei zwei Antworten wäre die zweite geschenkt
        weiter: () => (S[stufe] >= ZIEL && ort.dataset.voll ? geschafft() : naechste()),
        fertig(ok) {
          delete ort.dataset.voll;
          if (ok) {
            pech = 0;
            if (S[stufe] < ZIEL) {
              S[stufe]++;
              if (S[stufe] == ZIEL) {
                ort.dataset.voll = 1;
                ort.querySelector(".ma-weiter").textContent = "Stufe geschafft!";
                gut();
              }
              kopf();
              dispatchEvent(new Event("uebung"));
            }
          } else if (++pech >= 2) {
            pech = 0;
            ort
              .querySelector(".ma-weiter")
              .insertAdjacentHTML(
                "afterend",
                stufe
                  ? `<button type="button" class="hell" data-l>Lieber ${"★".repeat(stufe)} üben</button>`
                  : s.heft
                    ? `<a class="laden hell" href="${s.heft}">Zum Hefteintrag</a>`
                    : "",
              );
            ort.querySelector("[data-l]")?.addEventListener("click", () => waehle(stufe - 1));
          }
        },
      });
    }

    function waehle(i) {
      stufe = i;
      letzte = "";
      pech = 0;
      kopf();
      naechste();
      wurzel.closest(".folie")?.querySelector(".hilfe")?.zurueck?.();
    }

    wurzel.querySelectorAll(".ma-stufen button").forEach((b, i) => (b.onclick = () => waehle(i)));
    wurzel.aufgabe = () => t; // für die Tests
    wurzel.tipp = () => t.h;
    // Ein anderes Beispiel dieser Stufe mit Zeichnung und Lösung, schmal genug für die Spalte links
    wurzel.beispiel = () =>
      STRAHL.klein(() => {
        const x = MZ.bis(U.stufen[stufe], x => x.l && frageKurz(x) + (x.b || "") != letzte);
        const bild = x.b || (x.s ? STRAHL.bild({ ...x.s, marken: [[x.a, "hier"]] }) : "");
        return `<b>Beispiel:</b> ${frageKurz(x)}${bild ? `<div class="ma-bild">${bild}</div>` : "<br>"}${x.d ? x.a.map(de).join(" &lt; ") + "<br>" : ""}${x.l}`;
      });
    // Erst beim Öffnen eine Aufgabe ziehen, dann passt die Größe
    kopf();
    naechste();
    if (S.some(n => n >= ZIEL)) gut();
  }

  /* ---------- Warm werden: fünf schnelle Aufgaben, ein Versuch ---------- */
  function warm(el, s, gut) {
    const wurzel = el.querySelector(".ma-training");
    const ort = wurzel.querySelector(".ma-aufgabe");
    const ziehe = ([id, stufe]) => (stufe == null ? ZUFALL.AUFGABEN[id][2]() : UEBUNGEN[id].stufen[stufe]());
    let L;
    let R;
    let t;
    const zeig = () => {
      wurzel.querySelector(".ma-bojen").innerHTML = bojen(R, L.length);
    };
    const naechste = () => {
      zeig();
      if (R.length == L.length) {
        const n = R.filter(r => r == "an").length;
        gut();
        ort.innerHTML = `<div class="ma-stufe-voll"><img src="${F}${n > 3 ? "alba-jubelt" : n > 1 ? "deka" : "ham-ups"}.svg" alt=""><div><p class="gross-text"><b>${n} von ${L.length} richtig.</b></p><p>${n == L.length ? "Alles aufgewärmt, Leinen los!" : n > 2 ? "Gut aufgewärmt. Weiter geht es mit dem Pfeil." : "Macht nichts, dafür ist Aufwärmen da. Noch eine Runde?"}</p><p class="knoepfe"><button type="button" class="hell">Noch eine Runde</button></p></div></div>`;
        ort.querySelector("button").onclick = start;
        return dispatchEvent(new Event("resize"));
      }
      t = ziehe(L[R.length]);
      stelle(ort, t, {
        versuche: 1,
        weiter: naechste,
        weiterText: R.length == L.length - 1 ? "Ergebnis ansehen" : "Nächste Aufgabe",
        fertig(ok) {
          R.push(ok ? "an" : "aus");
          zeig();
        },
      });
    };
    const start = () => {
      R = [];
      L = misch(s.aus).slice(0, 5);
      while (L.length < 5) L.push(aus(s.aus));
      naechste();
    };
    wurzel.aufgabe = () => t;
    wurzel.tipp = () => t.h || t.l;
    wurzel.beispiel = () => t.l;
    start();
  }

  const TIPPS = [
    e => e.querySelector(".ma-training").tipp(),
    e => e.querySelector(".ma-training").beispiel(),
  ];

  STUNDE.neu("training", {
    name: "Übe",
    pruefbar: true,
    folie: "aufgaben",
    html: () => KASTEN,
    aktiv: (el, s, h, gut) => uebe(el, s, gut),
    tipps: () => TIPPS,
  });

  STUNDE.neu("warm", {
    name: "Warm werden",
    pruefbar: true,
    folie: "aufgaben",
    html: () =>
      `<div class="ma-training schnell"><div class="ma-kopf"><p class="ma-bojen" role="img" aria-label="Ergebnisse"></p></div><div class="ma-aufgabe"></div></div>`,
    aktiv: (el, s, h, gut) => warm(el, s, gut),
    tipps: () => [TIPPS[0]],
  });

  return { neu, UEBUNGEN, FELDER, stand, standVon, ZIEL, KASTEN, TIPPS, stelle, uebe, bojen };
})();

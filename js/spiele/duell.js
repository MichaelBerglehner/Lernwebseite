/* Kopfrechen-Duell: Beide sehen dieselbe Aufgabe mit vier Antworten. Wer zuerst richtig tippt, bekommt die
   Nuss, zehn Nüsse gewinnen.
   Zu zweit an einem Gerät oder allein gegen das Eichhörnchen. AUFGABEN: je Stufe eine Liste von Funktionen,
   die [Frage, Lösung, falsche Antworten] liefern. */
SPIELE.neu({
  id: "duell",
  fach: "m",
  titel: "Kopfrechen-Duell",
  stufe: "Klasse 5 bis 10",

  start(S) {
    const { z, aus, misch } = ZUFALL;
    const { de, bruch, ggt } = ANTWORT;
    const ZIEL = 10;
    const b = bruch;

    const AUFGABEN = [
      [
        () => {
          const x = z(3, 10);
          const y = z(3, 10);
          return [
            `${x} · ${y}`,
            x * y,
            [x * (y + 1), x * (y - 1), (x + 1) * y, (x - 1) * y, x * y + 10, x * y - 2],
          ];
        },
        () => {
          const x = z(3, 10);
          const y = z(3, 10);
          return [`${x * y} : ${x}`, y, [y + 1, y - 1, y + 2, x, y - 2]];
        },
        () => {
          const x = z(14, 69);
          const y = z(12, 99 - x > 12 ? 99 - x : 12);
          return [`${x} + ${y}`, x + y, [x + y + 10, x + y - 10, x + y + 1, x + y - 1]];
        },
        () => {
          const x = z(41, 99);
          const y = z(13, x - 12);
          return [`${x} − ${y}`, x - y, [x - y + 10, x - y - 10, x - y + 1, x - y + 2]];
        },
        () => {
          const x = z(13, 49);
          return [`das Doppelte von ${x}`, 2 * x, [2 * x + 2, 2 * x - 2, 2 * x + 10, x + 20]];
        },
        () => {
          const x = z(16, 49);
          return [`die Hälfte von ${2 * x}`, x, [x + 5, x - 5, x + 1, x + 10]];
        },
        () => {
          const x = z(2, 9);
          const y = z(2, 9);
          return [
            `${x * 10} · ${y}`,
            x * y * 10,
            [x * y, x * y * 100, x * (y + 1) * 10, (x - 1 || 2) * y * 10 + 5],
          ];
        },
        () => {
          const x = z(3, 9);
          const y = z(3, 9);
          const c = z(2, 19);
          return [`${c} + ${x} · ${y}`, c + x * y, [(c + x) * y, c + x * y + 10, c + x * (y + 1), c + x + y]];
        },
      ],
      [
        () => {
          const x = z(2, 15);
          const y = z(x + 1, 20);
          return [`${x} − ${y}`, x - y, [y - x, -x - y, x - y - 1, x - y + 1]];
        },
        () => {
          const x = z(3, 9);
          const y = z(3, 9);
          return [`−${x} · ${y}`, -x * y, [x * y, -x * (y + 1), -(x + 1) * y, -x - y]];
        },
        () => {
          const x = z(3, 9);
          const y = z(3, 9);
          return [`−${x} · (−${y})`, x * y, [-x * y, x * (y + 1), -x - y, x + y]];
        },
        () => {
          const [m, n] = aus([
            [1, 4],
            [3, 4],
            [2, 3],
            [2, 5],
            [3, 5],
            [1, 8],
            [5, 6],
          ]);
          const k = z(3, 9);
          return [`${b(m, n)} von ${n * k}`, m * k, [k, m * k + n, (m + 1) * k, n * k - m]];
        },
        () => {
          const [p, n] = aus([
            [10, 10],
            [20, 5],
            [25, 4],
            [50, 2],
            [75, 4 / 3],
            [5, 20],
          ]);
          const k = z(2, 9);
          const g = p == 75 ? k * 4 : p == 5 ? k * 20 : k * n;
          return [
            `${p} % von ${g} €`,
            (g * p) / 100 + " €",
            [
              (g * p) / 100 + 2 + " €",
              (g * p) / 50 + " €",
              g - p > 0 && g - p != (g * p) / 100 ? g - p + " €" : (g * p) / 100 + 5 + " €",
              (g * p) / 100 + 10 + " €",
            ],
          ];
        },
        () => {
          const x = z(2, 9);
          const y = z(2, 9);
          return [
            `0,${x} · ${y}`,
            de((x * y) / 10),
            [de(x * y), de((x * y) / 100), de((x * y + x) / 10), de((x + y) / 10)],
          ];
        },
        () => {
          const [m, n, d] = aus([
            [1, 2, 0.5],
            [1, 4, 0.25],
            [3, 4, 0.75],
            [1, 5, 0.2],
            [2, 5, 0.4],
            [4, 5, 0.8],
            [1, 8, 0.125],
            [3, 10, 0.3],
          ]);
          return [
            `${b(m, n)} als Dezimalzahl`,
            de(d),
            [de(+(m + "." + n)), de(+(n / 10)), de(d + 0.1), de(d / 10)],
          ];
        },
        () => {
          const x = z(6, 15);
          return [`${x}²`, x * x, [2 * x, x * x + x, (x - 1) * (x - 1), x * x + 10]];
        },
      ],
      [
        () => {
          const x = z(5, 16);
          return [`√${x * x}`, x, [x + 1, x - 1, x + 2, x * 2]];
        },
        () => {
          const n = z(3, 8);
          return [`2<sup>${n}</sup>`, 2 ** n, [2 * n, 2 ** (n - 1), 2 ** (n + 1), n * n + 1]];
        },
        () => {
          const n = z(1, 3);
          return [
            `10<sup>−${n}</sup>`,
            de(10 ** -n),
            [de(-(10 ** n)), de(10 ** -(n + 1)), de(10 ** -(n - 1)), "−" + 10 * n],
          ];
        },
        () => {
          const m = z(2, 6);
          const x = z(2, 9);
          const t = z(1, 9);
          return [`${m}x + ${t} = ${m * x + t}, x = ?`, x, [x + 1, x - 1, m * x, x + t]];
        },
        () => {
          const p = z(2, 9);
          return aus([
            [`Zunahme um ${p} %: Faktor?`, "1,0" + p, ["0,0" + p, "1," + p, "0," + (100 - p), "0," + p]],
            [`Abnahme um ${p} %: Faktor?`, "0," + (100 - p), ["0,0" + p, "1,0" + p, "0," + p, "−0,0" + p]],
          ]);
        },
        () => {
          const x = z(2, 9);
          return [
            `(x + ${x})² = x² + ? + ${x * x}`,
            2 * x + "x",
            [x + "x", x * x + "x", 2 * x + 2 + "x", 2 * x],
          ];
        },
        () => {
          const m = z(2, 5);
          const n = z(2, 5);
          return [
            `x<sup>${m}</sup> · x<sup>${n}</sup>`,
            `x<sup>${m + n}</sup>`,
            [
              `x<sup>${m * n == m + n ? m * n + 1 : m * n}</sup>`,
              `2x<sup>${m + n}</sup>`,
              `x<sup>${m + n - 1}</sup>`,
              `x<sup>${m + n + 2}</sup>`,
            ],
          ];
        },
        () => {
          const [f, a, w] = aus([
            ["sin 30°", "0,5", ["1", "0", "0,87"]],
            ["cos 60°", "0,5", ["1", "0,87", "0"]],
            ["sin 90°", "1", ["0", "0,5", "−1"]],
            ["cos 90°", "0", ["1", "0,5", "−1"]],
            ["tan 45°", "1", ["0", "0,5", "0,71"]],
            ["log₂ 8", "3", ["4", "2", "16"]],
            ["log₁₀ 1000", "3", ["100", "4", "2"]],
          ]);
          return [f, a, w];
        },
      ],
    ];

    const STUFEN = [
      ["0", "Grundrechenarten", "Klasse 5 und 6"],
      ["1", "Minuszahlen, Brüche, Prozent", "Klasse 7 und 8"],
      ["2", "Potenzen, Wurzeln, Gleichungen", "Klasse 9 und 10"],
    ];

    const TEMPO = { ruhig: [15, "gemütlich"], flott: [9, "flott"], schnell: [5, "blitzschnell"] };

    const TASTEN = [
      ["KeyA", "KeyS", "KeyD", "KeyF"],
      ["KeyJ", "KeyK", "KeyL", "Semicolon"],
    ];

    const NAMEN = [
      ["A", "S", "D", "F"],
      ["J", "K", "L", "Ö"],
    ];

    const FARBE = ["Blau", "Rot"];
    let stufe = 0;
    let allein = false;
    let tempo = "ruhig";
    let P = [0, 0];
    let q = null;
    let frei = [false, false];
    let uhr = 0;
    let letzte = "";
    let wach = true;
    const tier = l =>
      `<img src="bilder/spiele/hoernchen.svg" alt="" class="hoernchen${l ? " links-schau" : ""}">`;

    function anfang() {
      clearTimeout(uhr);
      q = null;
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/duell.svg" alt="">`,
        `<h2 tabindex="-1">Wer hat zuerst ${ZIEL} Nüsse?</h2><p>Beide sehen dieselbe Aufgabe. Wer zuerst die richtige Antwort drückt, bekommt die Nuss. Nach einer falschen Antwort bist du bei dieser Aufgabe draußen.</p>
  ${SPIELE.wahl(
    "wer",
    "Wer spielt?",
    [
      ["2", "Zu zweit", "an einem Gerät"],
      ["1", "Allein", "gegen das Eichhörnchen"],
    ],
    allein ? "1" : "2",
  )}${SPIELE.wahl("stufe", "Was wollt ihr üben?", STUFEN, stufe)}
  ${SPIELE.wahl(
    "tempo",
    "Wie schnell rechnet das Eichhörnchen?",
    Object.entries(TEMPO).map(([k, v]) => [k, v[1]]),
    tempo,
  )}<p class="knoepfe"><button type="button" class="los">Los geht’s</button></p>`,
        "#ffe6a8",
      );
      const f = () => {
        S.$('[data-r="tempo"]').hidden = S.gewaehlt("wer") == "2";
      };
      S.$$("input").forEach(e => (e.onchange = f));
      f();
      S.$(".los").onclick = () => {
        allein = S.gewaehlt("wer") == "1";
        stufe = +S.gewaehlt("stufe");
        tempo = S.gewaehlt("tempo");
        spiel();
      };
    }

    const nuesse = n => SPIELE.reihe("nuss", n, ZIEL);

    function spiel() {
      P = [0, 0];
      wach = true;
      S.stand(allein ? "" : "");
      const seite = i =>
        `<div class="spieler p${i + 1}"><p class="wer"><b>${allein ? "Du" : FARBE[i]}</b><span class="zahl">${nuesse(0)}</span></p><p class="frage"></p><div class="vier">${[0, 1, 2, 3].map(k => `<button type="button" data-p="${i}" data-k="${k}"></button>`).join("")}</div><p class="ruf" role="status"></p></div>`;
      S.haupt.innerHTML = `<section class="brett duell${allein ? " allein" : ""}">${seite(0)}${allein ? `<div class="spieler p2 gegner"><p class="wer"><b>Eichhörnchen</b><span class="zahl">${nuesse(0)}</span></p>${tier()}<div class="denkt"><i></i></div><p class="ruf" role="status"></p></div>` : seite(1)}</section>`;
      S.$$("[data-p]").forEach(k =>
        k.addEventListener("pointerdown", e => {
          e.preventDefault();
          antwort(+k.dataset.p, +k.dataset.k);
        }),
      );
      S.$$("[data-p]").forEach(k =>
        k.addEventListener("click", e => {
          if (!e.detail) antwort(+k.dataset.p, +k.dataset.k);
        }),
      );
      neue();
    }

    function neue() {
      let f, a, w;
      do {
        [f, a, w] = aus(AUFGABEN[stufe])();
        a = typeof a == "number" ? de(a) : String(a);
        w = misch(
          [...new Set(w.map(x => (typeof x == "number" ? de(x) : String(x))))].filter(x => x != a),
        ).slice(0, 3);
      } while (f == letzte || w.length < 3);
      letzte = f;
      const L = misch([a, ...w]);
      q = { f, L, r: L.indexOf(a) };
      frei = [true, true];
      S.$$(".frage").forEach(e => {
        e.innerHTML = /\?|Faktor/.test(f) ? f : f + " = ?";
      });
      S.$$("[data-p]").forEach(k => {
        k.className = "";
        k.disabled = false;
        k.innerHTML = `<span>${L[k.dataset.k]}</span>${SPIELE.tippt ? "" : `<kbd>${allein ? +k.dataset.k + 1 : NAMEN[k.dataset.p][k.dataset.k]}</kbd>`}`;
      });
      S.$$(".ruf").forEach(r => (r.textContent = ""));
      S.$$(".spieler").forEach(e => e.classList.remove("gewinnt", "pause"));
      if (allein) {
        const t = TEMPO[tempo][0] * (0.75 + Math.random() * 0.5) * 1000;
        const B = S.$(".denkt i");
        B.style.transition = "none";
        B.style.width = "0";
        B.offsetWidth;
        B.style.transition = `width ${t}ms linear`;
        B.style.width = "100%";
        clearTimeout(uhr);
        uhr = setTimeout(() => {
          if (!frei[1]) return;
          frei[1] = false;
          if (Math.random() < 0.15) {
            S.$(".p2 .ruf").textContent = "Oje, verrechnet!";
            if (!frei[0]) zeigeLoesung(null);
          } else {
            punkt(1);
          }
        }, t);
      }
    }

    function antwort(p, k) {
      if (!q || !frei[p]) return;
      const K = S.$(`[data-p="${p}"][data-k="${k}"]`);
      if (!K) return;
      if (k == q.r) return punkt(p);
      frei[p] = false;
      K.classList.add("nein");
      S.$(`.p${p + 1}`).classList.add("pause");
      S.$(`.p${p + 1} .ruf`).textContent = "Leider falsch";
      if (!frei[1 - p]) zeigeLoesung(null);
    }

    function punkt(p) {
      P[p]++;
      S.$(`.p${p + 1} .zahl`).innerHTML = nuesse(P[p]);
      zeigeLoesung(p);
    }

    function zeigeLoesung(p) {
      frei = [false, false];
      clearTimeout(uhr);
      if (allein) {
        const B = S.$(".denkt i");
        B.style.width = getComputedStyle(B).width;
        B.style.transition = "none";
      }
      S.$$("[data-p]").forEach(k => {
        k.disabled = true;
        if (k.dataset.k == q.r) k.classList.add("ja");
      });
      if (p != null) {
        S.$(`.p${p + 1}`).classList.add("gewinnt");
        S.$(`.p${p + 1} .ruf`).textContent = aus(
          ["Nuss!", "Schnapp!", "Die gehört dir!", "Treffer!"].slice(0, allein && p ? 2 : 4),
        );
      }
      uhr = setTimeout(
        () => (P[0] >= ZIEL || P[1] >= ZIEL ? schluss() : neue()),
        p == null ? 2600 : SPIELE.ruhig ? 1400 : 1300,
      );
    }

    function schluss() {
      q = null;
      const g = P[0] > P[1] ? 0 : 1;
      const h = allein
        ? g
          ? "Das Eichhörnchen war schneller."
          : "Du hast gewonnen!"
        : `${FARBE[g]} gewinnt!`;
      S.brett(
        `<img class="deko" src="bilder/spiele/duell.svg" alt="">`,
        `<h2 tabindex="-1">${h}</h2><p class="stand-gross"><b>${P[0]}</b> : <b>${P[1]}</b></p><p>${allein ? (g ? "Übung macht schnell. Probier es noch einmal, vielleicht zuerst gemütlich." : tempo == "schnell" ? "Schneller als das schnellste Eichhörnchen!" : "Schaffst du es auch, wenn das Eichhörnchen schneller rechnet?") : "Lust auf eine Revanche?"}</p><p class="knoepfe"><button type="button" class="los">${allein ? "Noch einmal" : "Revanche"}</button><button type="button" class="hell">Einstellungen ändern</button></p>`,
        "#ffe6a8",
      );
      S.$(".los").onclick = spiel;
      S.$(".hell").onclick = anfang;
      S.$("h2").focus({ preventScroll: true });
    }

    const taste = e => {
      if (!q || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (allein) {
        const k = "1234".indexOf(e.key);
        if (e.key && k >= 0) {
          e.preventDefault();
          return antwort(0, k);
        }
      }
      TASTEN.forEach((T, p) => {
        const k = T.indexOf(e.code);
        if (k >= 0 && !(allein && p)) {
          e.preventDefault();
          antwort(p, k);
        }
      });
    };

    addEventListener("keydown", taste);
    anfang();

    return () => {
      clearTimeout(uhr);
      removeEventListener("keydown", taste);
      q = null;
    };
  },
});

/* Übungen für Klasse 8 II/III, „Terme und Gleichungen“, erster Teil: Terme, Summenterme und binomische Formeln.
   Wie eine Aufgabe aussieht, steht oben in training.js, die Felder term, zeilen und luecken in term-felder.js.
   Alle Terme stehen so da, wie man sie liest: "4x² − 12xy + 9y²". Nachgerechnet werden sie in tests/mathe-terme.js. */
{
  const { z, aus, misch, bis } = MZ;
  const { neu } = TRAINING;
  const { einfach, glied, br } = TERM;

  /* ---------- Terme zusammensetzen ---------- */
  const de = n => String(Math.round(Math.abs(n) * 1000) / 1000).replace(".", ",");
  // Zahl ungleich null
  const nn = (a, b) =>
    bis(
      () => z(a, b),
      n => n,
    );
  const vz = () => aus([1, -1]);
  // Betrag eines Glieds: 1 und x wird x
  const betrag = (n, v = "") => (v && Math.abs(n) == 1 ? v : de(n) + v);
  // Glieder in genau dieser Reihenfolge: [[7, "x²"], [-5, "x"]] wird zu 7x² − 5x
  const reihe = L =>
    L.filter(([n]) => n)
      .map(([n, v], i) => (n < 0 ? (i ? " − " : "−") : i ? " + " : "") + betrag(n, v))
      .join("") || "0";
  const kl = L => `(${reihe(L)})`;
  // Ein Faktor: Ist er negativ, steht er in einer Klammer
  const faktor = (n, v = "", vorne = false) => (n < 0 && !vorne ? `(${reihe([[n, v]])})` : reihe([[n, v]]));
  const gross = s => `<p class="mt-gross">${TERM.html(s)}</p>`;
  const weg = (...L) =>
    `<span class="mt-weg">${L.map((s, i) => (i ? "= " : "") + TERM.html(s)).join("<br>")}</span>`;
  const wahl = (richtig, falsch) => {
    const w = misch([richtig, ...new Set(falsch.filter(x => x != richtig))]);
    return { w, a: w.indexOf(richtig) };
  };
  const VX = ["x", "a", "y", "b"];
  const PAARE = [
    ["x", "y"],
    ["a", "b"],
    ["p", "q"],
  ];
  const zahlwert = s => TERM.einfach(s);
  // Durch 3x teilen heißt : (3x), durch 3 oder x geht es ohne Klammer. Genauso beim Quadrieren: (3x)², aber x² und 3²
  const allein = s => /^(\d+(,\d+)?|[a-z])$/.test(s);
  const teiler = s => (allein(s) ? s : `(${s})`);
  const quadrat = s => `${teiler(s)}²`;

  /* ---------- Termwerte, Wiederholung aus Klasse 7 ---------- */
  neu("t8-wert", {
    titel: "Termwerte berechnen",
    stufen: [
      () => {
        const [m, n, x] = [z(2, 9), nn(-9, 9), z(2, 9)];
        const s = reihe([
          [m, "x"],
          [n, ""],
        ]);
        return {
          f: `T(x) = ${s}. Berechne T(${x}).`,
          art: "antwort",
          a: m * x + n,
          x: [
            [
              m + x + n,
              `${m}x heißt ${m} · x. Zwischen Zahl und Variable steht ein unsichtbares Malzeichen.`,
            ],
          ],
          h: `Setz für x die Zahl ${x} ein.`,
          l: `T(${x}) = ${m} · ${x} ${n < 0 ? "−" : "+"} ${Math.abs(n)} = ${m * x + n}`.replace(/= -/, "= −"),
        };
      },
      () => {
        const [m, n, x] = [nn(-4, 5), nn(-6, 6), -z(2, 5)];
        const s = reihe([
          [1, "x²"],
          [m, "x"],
          [n, ""],
        ]);
        const q = x * x;
        const a = q + m * x + n;
        const p = m * x;
        return {
          f: `T(x) = ${s}. Berechne T(−${-x}).`,
          art: "antwort",
          a,
          x: [
            [-q + p + n, `(−${-x})² ist positiv, denn (−${-x}) · (−${-x}) = ${q}.`],
            [q - p + n, `Achte auf das Vorzeichen: ${reihe([[m, ""]])} · (−${-x})`],
          ],
          h: `Setz die negative Zahl in eine Klammer: (−${-x})²`,
          l: `T(−${-x}) = ${q} ${p < 0 ? "−" : "+"} ${Math.abs(p)} ${n < 0 ? "−" : "+"} ${Math.abs(n)} = ${a < 0 ? "−" : ""}${Math.abs(a)}`,
        };
      },
      () => {
        const d = z(2, 9);
        const [lang, kurz] = [`x + ${d}`, `x − ${d}`];
        const laenger = aus([true, false]);
        const s = laenger ? lang : kurz;
        const was = aus(["Umfang", "Flächeninhalt"]);
        const richtig = was == "Umfang" ? `2x + 2 · (${s})` : `x · (${s})`;
        const o = wahl(TERM.html(richtig), [
          `x + ${s}`,
          was == "Umfang" ? `x · (${s})` : `2x + 2 · (${s})`,
          was == "Umfang" ? `2x + ${s}` : `x · ${s}`,
        ]);
        return {
          f: `Ein Beet ist x Meter breit und ${d} Meter ${laenger ? "länger" : "weniger lang"} als breit. Welcher Term gibt den ${was} an?`,
          ...o,
          h: `Schreib zuerst auf, wie lang das Beet ist: ${s}`,
          l: `Breite x, Länge ${s}. ${was == "Umfang" ? "Jede Seite kommt zweimal vor." : "Flächeninhalt = Breite · Länge. Um die Länge gehört eine Klammer."}`,
        };
      },
    ],
  });

  /* ---------- 3.1 Gleichartige Glieder ---------- */
  const ARTEN = ["x²y", "xy²", "xy", "x²", "y²", "x", "y", "x²y²"];
  const verdreht = v => ({ "x²y": "yx²", "xy²": "y²x", xy: "yx", "x²y²": "y²x²" })[v];
  neu("t8-gleichartig", {
    titel: "Was ist gleichartig?",
    stufen: [
      () => {
        const v = aus(ARTEN);
        const n = nn(-9, 9);
        const anders = misch(ARTEN.filter(x => x != v)).slice(0, 2);
        const m = bis(
          () => nn(-9, 9),
          k => k != n,
        );
        const o = wahl(
          TERM.html(
            betrag(m, verdreht(v) && aus([true, false]) ? verdreht(v) : v).replace(/^/, m < 0 ? "−" : ""),
          ),
          [
            ...anders.map(x => TERM.html((n < 0 ? "−" : "") + betrag(n, x))),
            de(n).replace(/^/, n < 0 ? "−" : ""),
          ],
        );
        return {
          f: `Welches Glied ist gleichartig zu ${TERM.html(reihe([[n, v]]))}?`,
          ...o,
          kurz: true,
          h: "Es kommt nicht auf die Zahl davor an. Vergleiche die Variablen und ihre Hochzahlen.",
          l: `Gleichartig heißt: dieselben Variablen mit denselben Hochzahlen, hier ${TERM.html(v)}. Die Reihenfolge der Variablen ist egal.`,
        };
      },
      () => {
        const geht = aus([true, false]);
        const [a, b] = [z(2, 9), z(2, 9)];
        const x = aus(VX);
        const r = "Das lässt sich nicht kürzer schreiben.";
        if (geht) {
          const v = aus([x, x + "²", x + "³"]);
          const plus = aus([true, false]);
          const n = plus ? a + b : a - b;
          if (!n || n == 1 || n == -1)
            return {
              f: `Schreib so kurz wie möglich: ${TERM.html(`${a}${v} + ${b}${v}`)}`,
              ...wahl(TERM.html(`${a + b}${v}`), [
                TERM.html(`${a + b}${v.length > 1 ? x + (v[1] == "²" ? "⁴" : "⁶") : x + "²"}`),
                TERM.html(`${a * b}${v}`),
                r,
              ]),
              h: "Wie viele sind es zusammen? Denk an Platten: 3 Platten und 5 gleiche Platten.",
              l: `Nur die Zahlen davor werden addiert: ${a} + ${b} = ${a + b}. Die Variable bleibt, wie sie ist.`,
            };
          const e = v.length > 1 ? x + (v[1] == "²" ? "⁴" : "⁶") : x + "²";
          return {
            f: `Schreib so kurz wie möglich: ${TERM.html(`${a}${v} ${plus ? "+" : "−"} ${b}${v}`)}`,
            ...wahl(TERM.html(reihe([[n, v]])), [TERM.html(reihe([[n, e]])), TERM.html(`${a * b}${v}`), r]),
            h: "Denk an Platten: Kommen gleiche Platten dazu oder weg, ändert sich nur die Anzahl.",
            l: `Nur die Zahlen davor werden ${plus ? "addiert" : "subtrahiert"}: ${a} ${plus ? "+" : "−"} ${b} = ${reihe([[n, ""]])}. Die Hochzahl bleibt.`,
          };
        }
        const [v, w] = aus([
          [x, x + "²"],
          [x + "²", x + "³"],
          [x, ""],
          ["xy", "x²y"],
        ]);
        return {
          f: `Schreib so kurz wie möglich: ${TERM.html(`${a}${v} + ${b}${w}`)}`,
          ...wahl(r, [TERM.html(`${a + b}${v}`), TERM.html(`${a + b}${w || x}`), TERM.html(`${a * b}${v}`)]),
          h: "Sind die beiden Glieder gleichartig? Vergleiche die Hochzahlen.",
          l: `${TERM.html(v)} und ${w ? TERM.html(w) : "eine Zahl ohne Variable"} sind nicht gleichartig. Äpfel und Birnen kann man auch nicht zusammenzählen.`,
        };
      },
      () => {
        const [a, b, c, d] = [z(3, 9), z(2, 9), z(1, 2), z(2, 9)];
        const s = `${a}x² + ${b}x − ${betrag(c, "x²")} + ${d}x`;
        const gut = `${betrag(a - c, "x²")} + ${b + d}x`;
        const FALSCH = [
          [`${a - c + b + d}x³`, "x² und x sind nicht gleichartig und wurden trotzdem zusammengezählt."],
          [`${betrag(a - c, "x⁴")} + ${b + d}x²`, "Die Hochzahlen wurden addiert."],
          [`${a + c}x² + ${b + d}x`, `Das Minus vor ${TERM.html(betrag(c, "x²"))} wurde übersehen.`],
          [`${a}x² + ${b + d}x`, `Das Glied −${TERM.html(betrag(c, "x²"))} wurde vergessen.`],
        ];
        const ok = z(0, 4) == 0;
        const [t, m] = ok ? [gut, "Alles ist richtig."] : aus(FALSCH);
        const o = wahl(
          m,
          misch([...FALSCH.map(f => f[1]), "Alles ist richtig."].filter(x => x != m)).slice(0, 3),
        );
        return {
          f: `${aus(["Mila", "Emre", "Lotta", "Jonas"])} schreibt: ${TERM.html(`${s} = ${t}`)}. Was stimmt?`,
          ...o,
          h: "Rechne selbst: zuerst alle Glieder mit x², dann alle mit x.",
          l: `Richtig ist ${TERM.html(`${s} = ${gut}`)}. ${ok ? "" : m}`,
        };
      },
    ],
  });

  /* ---------- 3.1 Addieren und subtrahieren ---------- */
  // Summe der Glieder gleicher Art, kein Ergebnis mit 0
  const summen = L => {
    const S = new Map();
    for (const [n, v] of L) S.set(v, Math.round(((S.get(v) || 0) + n) * 100) / 100);
    return S;
  };
  const gemischt = (V, n, zahl) =>
    bis(
      () => {
        const L = V.map(v => [zahl(), v]);
        while (L.length < n) L.push([zahl(), aus(V)]);
        return misch(L);
      },
      L =>
        L[0][0] > 0 &&
        [...summen(L).values()].every(x => x) &&
        L.some(([, v], i) => i && v != L[i - 1][1]) &&
        L.some(([n]) => n < 0),
    );
  // „Zahlen vor x: −2 − 2 = −4. Zahlen ohne Variable: 8 − 2 = 6.“
  const ordnen = L =>
    [...summen(L)]
      .map(([v, n]) => [v, L.filter(x => x[1] == v).map(x => [x[0], ""]), n])
      .filter(([, G]) => G.length > 1)
      .map(
        ([v, G, n]) =>
          `${v ? `Zahlen vor ${TERM.html(v)}` : "Zahlen ohne Variable"}: ${reihe(G)} = ${reihe([[n, ""]])}.`,
      )
      .join(" ");
  const hochfehler = L => {
    // alle Glieder zusammengezählt, als wären sie gleichartig
    const s = L.reduce((n, x) => n + x[0], 0);
    return s
      ? [
          reihe([[s, [...new Set(L.map(x => x[1]))].filter(Boolean).join("")]]),
          "Zähle nur gleichartige Glieder zusammen.",
        ]
      : null;
  };
  const plus = L => {
    const s = reihe(L);
    return {
      f: "Fasse zusammen.",
      b: gross(s),
      art: "term",
      a: einfach(s),
      x: [hochfehler(L)].filter(Boolean),
      h: "Such gleichartige Glieder. Das Zeichen davor gehört immer mit dazu. Ohne Zahl davor ist es genau eins.",
      l: weg(s, einfach(s)) + ordnen(L),
    };
  };
  // Mauer aus Termen: Jeder Stein ist die Summe der beiden darunter. L sind die unteren Steine, auf = Zahl der Lücken
  const mauer = (L, zu) => {
    const R = [L.map(s => einfach(s))];
    while (R[0].length > 1) R.unshift(R[0].slice(1).map((s, i) => einfach(`${R[0][i]} + (${s})`)));
    return `<span class="mt-mauer">${R.map((r, i) => `<span>${r.map((s, j) => `<span class="mt-stein">${zu.includes(`${i}${j}`) ? `[[${s}]]` : s}</span>`).join("")}</span>`).join("")}</span>`;
  };
  const stein = (V, a = 6) => reihe(V.map(v => [z(1, a), v]));
  neu("t8-plus", {
    titel: "Addieren und subtrahieren",
    stufen: [
      () =>
        plus(
          gemischt(
            aus([
              ["x", "y"],
              ["a", "b"],
              ["x", ""],
            ]),
            4,
            () => nn(-9, 9),
          ),
        ),
      () =>
        plus(
          aus([
            () => gemischt(["x²", "x"], 5, () => nn(-9, 9)),
            () => gemischt(["xy", "x", ""], 5, () => nn(-9, 9)),
            () => gemischt(["a²", "ab"], 4, () => nn(-9, 9) / 2),
            () => gemischt(["x", "y"], 4, () => nn(-15, 15) / 10),
          ])(),
        ),
      () =>
        aus([
          // Umfang einer Figur
          () => {
            const [a, b, c] = [z(2, 5), z(1, 4), z(2, 8)];
            const [o, r] = [`${a}x + ${c}`, `${betrag(b, "x")} + ${z(1, 6)}`];
            const s = `2 · (${o}) + 2 · (${r})`;
            return {
              f: `Ein rechteckiges Beet ist ${o} lang und ${r} breit. Wie lang ist der Zaun einmal herum? Fasse zusammen.`,
              art: "term",
              a: einfach(s),
              x: [[`${o} + ${r}`, "Jede Seite kommt beim Umfang zweimal vor."]],
              h: "Schreib alle vier Seiten auf und zähle dann zusammen.",
              l: weg(`${o} + ${r} + ${o} + ${r}`, einfach(s)),
            };
          },
          // Was fehlt?
          () => {
            const V = aus([
              ["x²", "x"],
              ["a", "b"],
              ["xy", "y"],
            ]);
            const [A, E] = bis(
              () => [0, 1].map(() => V.map(v => [nn(-8, 9), v])),
              ([A, E]) => A.every(([n], i) => n != E[i][0]) && A[0][0] > 0,
            );
            const s = V.map((v, i) => [E[i][0] - A[i][0], v]);
            return {
              f: "Welcher Term fehlt in der Klammer?",
              art: "luecken",
              m: `${reihe(A)} + ([[${reihe(s)}]]) = ${reihe(E)}`,
              warum: ([w]) => TERM.tipp(reihe(s), w),
              h: `Rechne rückwärts: Ergebnis minus das, was schon da ist. Zuerst die Glieder mit ${TERM.html(V[0])}.`,
              l: `${TERM.html(V[0])}: ${reihe([[E[0][0], ""]])} − ${faktor(A[0][0])} = ${reihe([[s[0][0], ""]])} und ${TERM.html(V[1])}: ${reihe([[E[1][0], ""]])} − ${faktor(A[1][0])} = ${reihe([[s[1][0], ""]])}, also ${TERM.html(reihe(s))}`,
            };
          },
          () => plus(gemischt(["x²y", "xy²", "xy"], 5, () => nn(-9, 9))),
        ])(),
    ],
  });
  const mauerTipp = (s, w) => {
    const i = w.findIndex((x, n) => !TERM.gleich(x, s[n]));
    return i < 0 ? "" : `Schau dir den Stein ${i + 1} von oben noch einmal an. ${TERM.tipp(s[i], w[i])}`;
  };
  const mauerAufgabe = (L, zu, h) => {
    const m = mauer(L, zu);
    const s = [...m.matchAll(/\[\[(.+?)\]\]/g)].map(x => x[1]);
    return {
      f: "Jeder Stein ist die Summe der beiden Steine darunter. Ergänze die Mauer.",
      art: "luecken",
      m,
      warum: w => mauerTipp(s, w),
      h,
      l: `Es fehlen von oben nach unten: ${s.map(TERM.html).join("; ")}`,
    };
  };
  neu("t8-mauer", {
    titel: "Termmauern",
    ziel: 3,
    stufen: [
      () => {
        const V = aus([
          ["x", "y"],
          ["a", "b"],
          ["x", ""],
        ]);
        return mauerAufgabe(
          [0, 1, 2].map(() => stein(V)),
          ["00", "10", "11"],
          "Fang unten an: Zähle die beiden Steine unter der Lücke zusammen.",
        );
      },
      () =>
        mauerAufgabe(
          [0, 1, 2].map(() => stein(["x", "y"])),
          aus([
            ["00", "11", "21"],
            ["00", "10", "22"],
          ]),
          "Fehlt ein Stein unten, dann rechne rückwärts: oberer Stein minus der Stein daneben.",
        ),
      () =>
        mauerAufgabe(
          [0, 1, 2].map(() =>
            reihe([
              [nn(-6, 6), "x²"],
              [nn(-6, 6), "x"],
            ]),
          ),
          ["11", "20", "21"],
          "Fang oben an: Der Stein rechts in der Mitte ist der oberste minus der linke.",
        ),
    ],
  });

  /* ---------- 3.2 Multiplizieren ---------- */
  const produkt = (F, tipp) => {
    const s = F.map(([n, v], i) => faktor(n, v, !i)).join(" · ");
    const N = F.map(x => x[0]);
    const zahlen = N.map((n, i) => (n < 0 && i ? `(−${de(n)})` : (n < 0 ? "−" : "") + de(n))).join(" · ");
    const e = einfach(s);
    const p = Math.round(N.reduce((a, b) => a * b, 1) * 1000) / 1000;
    const su = Math.round(N.reduce((a, b) => a + b, 0) * 1000) / 1000;
    const rest = TERM.teile([...TERM.poly(s).keys()][0]);
    const v = rest.map(([x, n]) => x + (n > 1 ? TERM.hoch(n) : "")).join("");
    return {
      f: "Multipliziere.",
      b: gross(s),
      art: "term",
      a: e,
      x: [
        ...(su && su != p
          ? [[reihe([[su, v]]), "Die Zahlen davor werden multipliziert, nicht addiert."]]
          : []),
        [reihe([[-p, v]]), "Achte auf das Vorzeichen: Minus mal minus ist plus, minus mal plus ist minus."],
      ],
      h: tipp || "Zuerst Zahl mal Zahl, dann jede Variable für sich. x · x = x²",
      l: `Zahlen: ${zahlen} = ${p < 0 ? "−" : ""}${de(p)}. Variablen: ${TERM.html(v)}.${weg(s, e)}`,
    };
  };
  neu("t8-mal", {
    titel: "Terme multiplizieren",
    stufen: [
      () => {
        const [x, y] = aus(PAARE);
        return produkt(
          aus([
            [
              [z(2, 9), x],
              [z(2, 9), y],
            ],
            [
              [z(2, 9), x],
              [z(2, 9), x],
            ],
            [
              [-z(2, 9), x],
              [z(2, 9), aus([y, ""])],
            ],
            [
              [z(2, 9), x + y],
              [z(2, 6), y],
            ],
          ]),
        );
      },
      () => {
        const [x, y] = aus(PAARE);
        return produkt(
          aus([
            [
              [z(2, 9), x + "²" + y],
              [-z(2, 9), x + y + "³"],
            ],
            [
              [z(1, 9) / 2, x],
              [z(2, 8), x + "²"],
            ],
            [
              [-z(2, 9), x + "²"],
              [-z(2, 9), x + "³"],
            ],
            [
              [z(2, 9), x + y + "²"],
              [z(2, 9), x + "²"],
            ],
          ]),
          "Bei gleichen Variablen zählst du die Hochzahlen zusammen: x² · x³ = x⁵",
        );
      },
      () =>
        aus([
          () => {
            const [x, y] = aus(PAARE);
            return produkt(
              misch([
                [nn(-4, 4), x],
                [nn(-5, 5), y + "²"],
                [nn(-3, 3), x + y],
              ]),
              "Zähle zuerst die Minuszeichen. Dann Zahlen, dann jede Variable für sich.",
            );
          },
          // Welcher Faktor fehlt?
          () => {
            const [x, y] = aus(PAARE);
            const [a, b] = [nn(-9, 9), nn(-9, 9)];
            const [v, w] = aus([
              [x, x + y],
              [x + "²", y],
              [x + y, y + "²"],
              [y, x + "²" + y],
            ]);
            const e = einfach(`${reihe([[a, v]])} · (${reihe([[b, w]])})`);
            const s = reihe([[b, w]]);
            return {
              f: "Welcher Faktor fehlt?",
              art: "luecken",
              m: `${reihe([[a, v]])} · ([[${s}]]) = ${e}`,
              warum: ([t]) => TERM.tipp(s, t),
              h: "Teile: Zahl durch Zahl, und bei jeder Variablen schaust du, wie viele noch fehlen.",
              l: TERM.html(`${e} : ${teiler(reihe([[a, v]]))} = ${s}`),
            };
          },
          () => {
            const [a, b, c] = [z(2, 5), z(2, 4), z(2, 6)];
            const s = `${a}x · ${b}x · ${c}y`;
            return {
              f: `Ein Hochbeet ist ${a}x lang, ${b}x breit und ${c}y hoch. Wie viel Erde passt hinein?`,
              art: "term",
              a: einfach(s),
              x: [[`${a}x + ${b}x + ${c}y`, "Volumen = Länge · Breite · Höhe"]],
              h: "Volumen eines Quaders: Länge mal Breite mal Höhe",
              l: weg(s, einfach(s)),
            };
          },
        ])(),
    ],
  });

  /* ---------- 3.2 Potenzen von Produkten ---------- */
  const potenz = (n, v, e, minusdavor = false) => {
    const s = `${minusdavor ? "−" : ""}(${reihe([[n, v]])})${TERM.hoch(e)}`;
    const r = einfach(s);
    const nurV = `${minusdavor ? "−" : ""}${reihe([[n, v]])}`;
    const falsch1 =
      e == 2
        ? `${reihe([[(minusdavor ? -1 : 1) * n, ""]])} · (${v})²`
        : `${reihe([[(minusdavor ? -1 : 1) * n, ""]])} · (${v})³`;
    const malE = `${reihe([[(minusdavor ? -1 : 1) * n * e, ""]])} · (${v})${TERM.hoch(e)}`;
    return {
      f: "Schreib ohne Klammer.",
      b: gross(s),
      art: "term",
      a: r,
      x: [
        ...(TERM.gleich(falsch1, r)
          ? []
          : [[falsch1, `Auch die Zahl wird hoch ${e} genommen, sie steht ja mit in der Klammer.`]]),
        ...(TERM.gleich(malE, r)
          ? []
          : [
              [
                malE,
                `Hoch ${e} heißt nicht mal ${e}: ${de(n)}${TERM.hoch(e)} = ${Array(e).fill(de(n)).join(" · ")}`,
              ],
            ]),
        [
          `−(${r})`,
          minusdavor
            ? "Das Minus steht vor der Klammer und wird nicht mit quadriert."
            : e == 2
              ? "Minus mal minus ist plus."
              : "Dreimal minus bleibt minus.",
        ],
      ],
      h: `Schreib die Klammer ${e}-mal hintereinander: ${TERM.html(
        Array(e)
          .fill(`(${reihe([[n, v]])})`)
          .join(" · "),
      )}`,
      l:
        weg(
          s,
          `${minusdavor ? "−" : ""}${Array(e)
            .fill(`(${reihe([[n, v]])})`)
            .join(" · ")}`,
          r,
        ) + (nurV ? "" : ""),
    };
  };
  neu("t8-hoch", {
    titel: "Klammer hoch zwei, hoch drei",
    stufen: [
      () => (aus([0, 0, 1]) ? potenz(z(2, 4), aus(VX), 3) : potenz(z(2, 10), aus(VX), 2)),
      () =>
        aus([
          () => potenz(-z(2, 9), aus(VX), 2),
          () => potenz(-z(2, 4), aus(VX), 3),
          () => potenz(z(2, 9), aus(["xy", "ab", "x²", "a²"]), 2),
          () => potenz(z(2, 9), aus(VX), 2, true),
        ])(),
      () =>
        aus([
          () => potenz(vz() * z(2, 5), aus(["x²y", "ab²", "xy²", "a³"]), aus([2, 3])),
          () => potenz(aus([0.5, 1.5, 0.2, 0.3, 1.2]), aus(["x", "xy", "a²"]), 2),
          // Welche Terme sind gleich?
          () => {
            const n = z(2, 6);
            const x = aus(VX);
            const s = `(${n}${x})²`;
            const W = misch([
              [`${n}${x} · ${n}${x}`, 1],
              [`${n * n}${x}²`, 1],
              [`(−${n}${x})²`, 1],
              [`${n}${x}²`, 0],
              [`−(${n}${x})²`, 0],
              [`${2 * n}${x}²`, n == 2 ? 2 : 0],
            ]).filter(w => w[1] < 2);
            return {
              f: `Welche Terme haben immer denselben Wert wie ${TERM.html(s)}?`,
              art: "mehrfach",
              w: W.map(w => TERM.html(w[0])),
              a: W.flatMap((w, i) => (w[1] ? [i] : [])),
              h: `Setz für ${x} die Zahl 1 ein und vergleiche.`,
              l: `${TERM.html(`${s} = ${n}${x} · ${n}${x} = ${n * n}${x}²`)}. Auch ${TERM.html(`(−${n}${x})²`)} passt, denn minus mal minus ist plus.`,
            };
          },
        ])(),
    ],
  });

  /* ---------- 3.2 Dividieren ---------- */
  const quotient = (n, v, m, w) => {
    const s = `${reihe([[n * m, TERM.einfach(`${v || 1} · ${w || 1}`).replace(/^1$/, "")]])} : ${m < 0 || w ? `(${reihe([[m, w]])})` : m}`;
    const r = einfach(s);
    return {
      f: "Dividiere.",
      b: gross(s),
      art: "term",
      a: r,
      x: [[`−(${r})`, "Achte auf das Vorzeichen: Minus durch minus ist plus."]],
      h: "Zahl durch Zahl. Bei gleichen Variablen ziehst du die Hochzahlen ab: x⁵ : x² = x³",
      l:
        weg(s, r) +
        `Probe: ${TERM.html(`${faktor(...[...TERM.poly(r)].map(([k, b]) => [b[0] / b[1], einfach(new Map([[k, br(1)]])).replace(/^1$/, "")])[0], true)} · ${faktor(m, w)} = ${reihe([[n * m, TERM.einfach(`${v || 1} · ${w || 1}`).replace(/^1$/, "")]])}`)}`,
    };
  };
  neu("t8-geteilt", {
    titel: "Terme dividieren",
    stufen: [
      () => {
        const [x, y] = aus(PAARE);
        return aus([
          () => quotient(z(2, 9), x, z(2, 9), ""),
          () => quotient(z(2, 9), x, z(2, 9), y),
          () => quotient(z(2, 9), "", z(2, 9), x),
        ])();
      },
      () => {
        const [x, y] = aus(PAARE);
        return aus([
          () => quotient(z(2, 9), x, z(2, 9), x),
          () => quotient(-z(2, 9), x + "²", z(2, 9), x + y),
          () => quotient(z(2, 9), x + y, -z(2, 9), x + "²"),
        ])();
      },
      () => {
        const [x, y] = aus(PAARE);
        const [n, m] = [nn(-9, 9), nn(-9, 9)];
        const [v, w] = aus([
          [x + "²" + y, x + y],
          [x + y + "²", x + "²"],
          [y + "²", x + "³" + y],
        ]);
        if (aus([true, false])) return quotient(n, v, m, w);
        const s = einfach(`${reihe([[n, v]])} · (${reihe([[m, w]])})`);
        const r = reihe([[m, w]]);
        return {
          f: "Wodurch wurde geteilt?",
          art: "luecken",
          m: `${s} : ([[${r}]]) = ${reihe([[n, v]])}`,
          warum: ([t]) => TERM.tipp(r, t),
          h: "Denk rückwärts: Ergebnis mal welcher Term ergibt den Anfang?",
          l: TERM.html(`${s} : (${reihe([[n, v]])}) = ${r}`),
        };
      },
    ],
  });

  /* ---------- 3.3 Alles zusammen: Punkt vor Strich ---------- */
  // Teile: [Vorzeichen, Text des Produkts]
  const misches = (T, h) => {
    const s = T.map(([v, p], i) => (v < 0 ? (i ? " − " : "−") : i ? " + " : "") + p).join("");
    const zwischen = T.map(([v, p], i) => {
      const e = einfach(p);
      const neg = e[0] == "−" ? -v : v;
      return (neg < 0 ? (i ? " − " : "−") : i ? " + " : "") + e.replace("−", "");
    }).join("");
    return {
      f: "Vereinfache. Zwischenschritte sind erlaubt.",
      art: "zeilen",
      s,
      a: einfach(s),
      h: h || "Punkt vor Strich: Mach zuerst jedes Produkt fertig. Danach suchst du gleichartige Glieder.",
      l: weg(...new Set([s, zwischen, einfach(s)])),
    };
  };
  const gutesMisch = f =>
    bis(f, t => {
      const M = TERM.poly(t.a);
      return M.size > 0 && M.size < 4;
    });
  neu("t8-misch", {
    titel: "Terme zusammenfassen",
    ziel: 3,
    stufen: [
      () =>
        gutesMisch(() => {
          const [x, y] = aus(PAARE);
          return misches(
            aus([
              [
                [1, `${z(2, 6)}${x} · ${z(2, 5)}`],
                [vz(), `${z(2, 9)}${x}`],
              ],
              [
                [1, `${z(2, 5)}${x} · ${z(2, 5)}${y}`],
                [-1, `${z(2, 9)}${x}${y}`],
              ],
              [
                [1, `${z(5, 20)}${x}`],
                [-1, `${z(2, 5)} · ${z(2, 6)}${x}`],
              ],
              [
                [1, `${z(2, 5)}${x} · ${z(2, 5)}${x}`],
                [vz(), `${z(2, 9)}${x}²`],
              ],
            ]),
          );
        }),
      () =>
        gutesMisch(() => {
          const [x, y] = aus(PAARE);
          return misches(
            aus([
              [
                [1, `${z(2, 5)}${x}³`],
                [1, `${z(2, 6)}${x}² · ${x}`],
                [-1, `${z(2, 6)}${x}${y} · ${y}`],
                [1, `${z(2, 9)}${x}${y}²`],
              ],
              [
                [1, `${z(2, 5)}${x} · ${z(2, 4)}${y}`],
                [-1, `${z(2, 9)}${y}${x}`],
                [1, `${z(2, 5)}${y} · ${z(2, 4)}`],
              ],
              [
                [1, `${z(2, 6)}${x}²`],
                [-1, `${z(2, 4)}${x} · ${z(2, 5)}${x}`],
                [1, `${x} · ${z(2, 9)}`],
              ],
            ]),
          );
        }),
      () =>
        gutesMisch(() => {
          const [x, y] = aus(PAARE);
          const d = z(2, 5);
          return misches(
            aus([
              [
                [1, `(${z(2, 5)}${x})²`],
                [-1, `(−${z(2, 4)}${x})²`],
                [1, `${z(2, 4)}${x} · ${z(2, 4)}${y}`],
              ],
              [
                [1, `${d * z(2, 5)}${x}²${y} : (${d}${x})`],
                [vz(), `${z(2, 5)}${x} · ${z(2, 5)}${y}`],
              ],
              [
                [1, `(${z(2, 3)}${x}${y})²`],
                [-1, `${z(2, 4)}${x}² · ${z(2, 5)}${y}²`],
                [1, `${x}² · ${y}`],
              ],
            ]),
            "Zuerst Klammern hoch zwei, dann mal und geteilt, zuletzt plus und minus.",
          );
        }),
    ],
  });

  /* ---------- 3.4 Plus- und Minusklammer ---------- */
  const dreheUm = s => einfach(`−(${s})`);
  // an einen Term anhängen: aus −4x + 3 wird „ − 4x + 3“, aus 4x wird „ + 4x“
  const anhang = s => (s[0] == "−" ? ` − ${s.slice(1)}` : ` + ${s}`);
  const ohneKlammer = (vorne, K) => {
    // K: [[1, [[3, "x"], [-5, ""]]], ...]
    const s = vorne + K.map(([v, L]) => ` ${v < 0 ? "−" : "+"} ${kl(L)}`).join("");
    const aufgeloest =
      vorne + K.map(([v, L]) => reihe([[1, "#"], ...L.map(([n, x]) => [n * v, x])]).slice(1)).join("");
    return [s.trim(), aufgeloest.trim()];
  };
  const klammer = (vorne, K) => {
    const [s, auf] = ohneKlammer(vorne, K);
    // Typischer Fehler: Bei der Minusklammer wird nur das erste Zeichen umgedreht
    const falsch =
      vorne +
      K.map(([v, L]) => reihe([[1, "#"], ...L.map(([n, x], i) => [i ? n : n * v, x])]).slice(1)).join("");
    return {
      f: "Löse die Klammern auf und fasse zusammen.",
      art: "zeilen",
      s,
      a: einfach(s),
      x: TERM.gleich(falsch, s)
        ? []
        : [[falsch, "Bei einer Minusklammer drehst du alle Zeichen in der Klammer um, nicht nur das erste."]],
      h: "Plusklammer: Klammer weglassen, sonst bleibt alles. Minusklammer: Klammer und Minus weglassen, dafür jedes Zeichen in der Klammer umdrehen.",
      l: weg(s, auf, einfach(s)),
    };
  };
  const ganz = () => nn(-9, 9);
  const gutKl = f => bis(f, t => TERM.poly(t.a).size > 1);
  neu("t8-klammer", {
    titel: "Klammern auflösen",
    ziel: 3,
    stufen: [
      () =>
        gutKl(() => {
          const [x, y] = aus([...PAARE, ["x", ""], ["a", ""]]);
          return klammer(`${z(2, 12)}${x}`, [
            [
              aus([1, -1, -1]),
              [
                [z(2, 9), x],
                [ganz(), y],
              ],
            ],
          ]);
        }),
      () =>
        gutKl(() => {
          const [x, y] = aus(PAARE);
          const n = aus([1, 2]);
          return klammer(betrag(z(2, 20) / n, x), [
            [
              -1,
              [
                [z(1, 9), x],
                [ganz(), y],
              ],
            ],
            [
              aus([1, -1]),
              [
                [ganz(), y],
                [z(1, 9) / n, x],
              ],
            ],
          ]);
        }),
      () =>
        gutKl(() => {
          const x = aus(VX);
          const [a, d] = [z(5, 15), z(1, 9)];
          const [b, c] = misch([2, 3, 4, 5, 6, 7, 8, 9]);
          const [p, q] = [aus(["+", "−"]), aus(["+", "−"])];
          const innen = `${b}${x} ${p} (${c}${x} ${q} ${d})`;
          const s = `${a}${x} − [${innen}]`;
          const i2 = einfach(innen);
          return {
            f: "Löse die Klammern von innen nach außen auf und fasse zusammen.",
            art: "zeilen",
            s,
            a: einfach(s),
            h: "Fang mit der runden Klammer an. Erst wenn in der eckigen Klammer alles fertig ist, löst du sie auf.",
            l: weg(s, `${a}${x} − [${i2}]`, `${a}${x}${anhang(dreheUm(i2))}`, einfach(s)),
          };
        }),
    ],
  });

  /* ---------- 3.5 Ausmultiplizieren ---------- */
  const malKlammer = ([n, v], L, hinten) => {
    const f = faktor(n, v, !hinten);
    const s = hinten ? `${kl(L)} · ${f}` : `${f}${v || n != 1 ? " · " : ""}${kl(L)}`;
    const nurErstes = `${reihe([[n, v]])} · (${reihe([L[0]])}) + (${reihe(L.slice(1))})`;
    return {
      f: "Multipliziere aus.",
      b: gross(s),
      art: "term",
      a: einfach(s),
      x: [
        [
          nurErstes,
          `Jedes Glied in der Klammer wird mit ${TERM.html(reihe([[n, v]]))} multipliziert, auch das letzte.`,
        ],
        ...(n < 0
          ? [
              [
                `${reihe([[n, v]])} · (${reihe([L[0]])}) − (${reihe([[n, v]])}) · (${reihe(L.slice(1))})`,
                "Achte auf das Minus vor der Klammer. Es gehört zum Faktor.",
              ],
            ]
          : []),
      ],
      h: "Multipliziere den Faktor mit jedem Glied in der Klammer, die Zeichen gehören dazu.",
      l: weg(
        s,
        L.map(([m, w], i) => `${i ? " + " : ""}${faktor(n, v, !i)} · ${faktor(m, w)}`).join(""),
        einfach(s),
      ),
    };
  };
  const gutMal = f =>
    bis(f, t => t.x.every(([w]) => !TERM.gleich(w, t.a)) && !(t.x[1] && TERM.gleich(t.x[0][0], t.x[1][0])));
  neu("t8-aus", {
    titel: "Ausmultiplizieren",
    stufen: [
      () =>
        gutMal(() => {
          const [x, y] = aus([...PAARE, ["x", ""], ["a", ""]]);
          return malKlammer(
            aus([
              [z(2, 9), ""],
              [z(2, 9), ""],
              [1, x],
            ]),
            [
              [z(1, 9), x],
              [ganz(), y],
            ],
          );
        }),
      () =>
        gutMal(() => {
          const [x, y] = aus(PAARE);
          return malKlammer(
            [aus([-z(2, 9), z(2, 9)]), aus([x, y])],
            [
              [z(1, 9), x],
              [ganz(), y],
            ],
            aus([true, false]),
          );
        }),
      () =>
        aus([
          () =>
            bis(
              () => {
                const [a, b, c, d, e] = [z(2, 9), z(1, 9), z(2, 9), z(1, 6), nn(-9, 9)];
                const s = `${a}x(x + ${b}) − ${c} · (${reihe([
                  [d, "x²"],
                  [e, "x"],
                ])})`;
                return {
                  f: "Multipliziere aus und fasse zusammen.",
                  art: "zeilen",
                  s,
                  a: einfach(s),
                  x: [
                    [
                      `${a}x(x + ${b}) − ${c * d}x² ${e < 0 ? "−" : "+"} ${Math.abs(c * e)}x`,
                      `Vor der zweiten Klammer steht −${c}. Das Minus gilt für jedes Glied darin.`,
                    ],
                  ],
                  h: "Mach zuerst beide Klammern fertig. Setz das zweite Ergebnis in eine Klammer, davor steht ein Minus.",
                  l: weg(
                    s,
                    `${a}x² + ${a * b}x − ${kl([
                      [c * d, "x²"],
                      [c * e, "x"],
                    ])}`,
                    einfach(s),
                  ),
                };
              },
              t => TERM.poly(t.a).size == 2,
            ),
          () =>
            bis(
              () => {
                const [a, b, c, d] = [z(2, 9), z(1, 5) / 2, z(2, 9), z(2, 4)];
                const s = `${a}xy − (${betrag(b, "y")} + ${c}) · ${d}x`;
                return {
                  f: "Multipliziere aus und fasse zusammen.",
                  art: "zeilen",
                  s,
                  a: einfach(s),
                  x: [
                    [
                      `${a}xy − ${de(b * d)}xy + ${c * d}x`,
                      "Das Minus vor dem Produkt dreht beide Zeichen um. Setz um das Ergebnis zuerst eine Klammer.",
                    ],
                  ],
                  h: "Rechne zuerst die Klammer mal den Faktor aus und setz um das Ergebnis eine Klammer.",
                  l: weg(s, `${a}xy − (${betrag(b * d, "xy")} + ${c * d}x)`, einfach(s)),
                };
              },
              t => TERM.poly(t.a).size == 2,
            ),
        ])(),
    ],
  });

  /* ---------- 3.6 Ausklammern ---------- */
  // Klammer ohne gemeinsamen Faktor
  const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
  const fremd = (V, n = 9) =>
    bis(
      () => V.map((v, i) => [i ? nn(-n, n) : z(1, n), v]),
      L => L.reduce((g, [m]) => ggt(g, m), 0) == 1,
    );
  const ausklammern = ([n, v], L, f = "Klammere so viel wie möglich aus.") => {
    const e = kl(L);
    const vorn = reihe([[n, v]]);
    const einzeln = L.map(
      ([m, w], i) => (m < 0 ? (i ? " − " : "−") : i ? " + " : "") + `${vorn} · ${betrag(m, w)}`,
    ).join("");
    const r = `${reihe([[n, v]])}${e}`;
    const s = L.map(([m, w]) => [...TERM.poly(`${reihe([[n, v]])} · (${reihe([[m, w]])})`)][0])
      .map(
        ([k, b], i) => (b[0] < 0 ? (i ? " − " : "−") : i ? " + " : "") + glied(k, br(Math.abs(b[0]), b[1])),
      )
      .join("");
    return {
      f,
      b: gross(s),
      art: "term",
      form: "produkt",
      a: r,
      h: "Such zuerst die größte Zahl, die in allen Gliedern steckt, dann die Variablen. Bleibt nichts übrig, steht in der Klammer eine 1.",
      l: `In jedem Glied steckt ${TERM.html(reihe([[n, v]]))}.${weg(s, einzeln, r)}Probe: Multipliziere wieder aus.`,
    };
  };
  neu("t8-faktor", {
    titel: "Ausklammern",
    stufen: [
      () => {
        const [x, y] = aus([...PAARE, ["x", ""], ["a", ""]]);
        const L = fremd([x, y]);
        const [n, v] = aus([
          [z(2, 9), ""],
          [z(2, 9), ""],
          [z(2, 6), x],
        ]);
        const t = ausklammern([n, v], L);
        const s = t.b.replace(/<sup>(\d)<\/sup>/g, (_, k) => TERM.hoch(k)).replace(/<[^>]*>/g, "");
        return {
          f: `Klammere ${TERM.html(betrag(n, v))} aus.`,
          art: "luecken",
          m: `${s} = ${betrag(n, v)} · ([[${reihe(L)}]])`,
          warum: ([w]) => TERM.tipp(reihe(L), w),
          h: `Teile jedes Glied durch ${TERM.html(betrag(n, v))}.`,
          l: `${TERM.html(reihe([L[0]]))} und ${TERM.html(reihe([L[1]]))}, denn jedes Glied wird durch ${TERM.html(betrag(n, v))} geteilt.`,
        };
      },
      () => {
        const x = aus(VX);
        return ausklammern(
          aus([
            [z(2, 9), ""],
            [z(2, 6), x],
            [1, x],
            [z(2, 4), x + "²"],
          ]),
          fremd([x, ""]),
        );
      },
      () => {
        const [x, y] = aus(PAARE);
        return ausklammern(
          aus([
            [z(2, 6), x + y],
            [z(2, 6), x],
            [z(2, 5), y],
            [1, x + y],
          ]),
          aus([
            () => fremd([x, y, ""]),
            () => fremd([x, ""]),
            () => fremd([x + y, ""]),
            () => fremd([x + "²", y]),
          ])(),
        );
      },
    ],
  });

  /* ---------- 3.7 Summenterme multiplizieren ---------- */
  const malSumme = (A, B, vorne = 1, feld = "term") => {
    const [s1, s2] = [kl(A), kl(B)];
    const s =
      (vorne == 1 ? "" : reihe([[vorne, ""]]).replace(/^−1$/, "−") + (Math.abs(vorne) == 1 ? "" : " · ")) +
      `${s1}${s2}`;
    const voll = A.flatMap(a => B.map(b => `${faktor(a[0], a[1])} · ${faktor(b[0], b[1])}`));
    const nurAussen = `(${reihe([A[0]])}) · (${reihe([B[0]])}) + (${reihe([A[1]])}) · (${reihe([B[1]])})`;
    const e = einfach(s);
    const g = einfach(`${s1}${s2}`);
    return {
      f: "Multipliziere aus und fasse zusammen.",
      ...(feld == "term" ? { b: gross(s) } : { s }),
      art: feld,
      a: e,
      x: [
        [
          vorne == 1 ? nurAussen : `${vorne < 0 ? "−" : ""}${Math.abs(vorne)} · (${nurAussen})`,
          "Da fehlt etwas: Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten multipliziert. Das sind vier Produkte.",
        ],
      ],
      h: "Zeichne vier Pfeile: erstes mal erstes, erstes mal zweites, zweites mal erstes, zweites mal zweites.",
      l:
        vorne == 1
          ? weg(s, voll.join(" + "), e)
          : weg(
              s,
              `${reihe([[vorne, ""]]).replace(/^−1$/, "−")}${Math.abs(vorne) == 1 ? "" : " · "}(${g})`,
              e,
            ),
    };
  };
  const gutSu = f =>
    bis(f, t => t.m || (TERM.poly(t.a).size > 2 && t.x.every(([w]) => !TERM.gleich(w, t.a))));
  // Dieselbe Rechnung im Malkreuz, wie im Buch
  const malkreuz = (A, B) => {
    const G = L => L.map(g => reihe([g]));
    const P = B.map(b => A.map(a => einfach(`(${reihe([a])}) · (${reihe([b])})`)));
    const s = `${kl(A)}${kl(B)}`;
    return {
      f: `Fülle das Malkreuz für ${TERM.html(s)} aus.`,
      art: "luecken",
      m: PLATTEN.kreuz(
        G(A),
        G(B),
        P.map(r => r.map(t => `[[${t}]]`)),
      ),
      v: [A[0][1]],
      h: "In jedes Feld kommt ein Produkt: das Glied von oben mal das Glied von links.",
      l: `Alle vier Felder zusammen: ${TERM.html(`${s} = ${einfach(s)}`)}`,
    };
  };
  neu("t8-summen", {
    titel: "Summenterme multiplizieren",
    stufen: [
      () =>
        gutSu(() =>
          aus([
            () =>
              malSumme(
                [
                  [1, "x"],
                  [z(1, 9), ""],
                ],
                [
                  [1, "x"],
                  [z(1, 9), ""],
                ],
              ),
            () =>
              malSumme(
                [
                  [1, "x"],
                  [z(1, 9), ""],
                ],
                [
                  [1, "y"],
                  [z(1, 9), ""],
                ],
              ),
            () =>
              malSumme(
                [
                  [1, "a"],
                  [ganz(), ""],
                ],
                [
                  [1, "a"],
                  [z(1, 9), ""],
                ],
              ),
            () =>
              malkreuz(
                [
                  [1, "x"],
                  [z(2, 9), ""],
                ],
                [
                  [1, "x"],
                  [ganz(), ""],
                ],
              ),
          ])(),
        ),
      () =>
        gutSu(() => {
          const [x, y] = aus(PAARE);
          return aus([
            () =>
              malSumme(
                [
                  [z(2, 5), x],
                  [ganz(), ""],
                ],
                [
                  [z(1, 4), x],
                  [ganz(), ""],
                ],
              ),
            () =>
              malSumme(
                [
                  [z(1, 5), x],
                  [ganz(), y],
                ],
                [
                  [z(1, 4), x],
                  [ganz(), y],
                ],
              ),
          ])();
        }),
      () =>
        aus([
          () =>
            gutSu(() =>
              malSumme(
                [
                  [1, "x"],
                  [ganz(), ""],
                ],
                [
                  [z(1, 3), "x"],
                  [ganz(), ""],
                ],
                aus([-1, 2, 3, -2, -3, 4]),
                "zeilen",
              ),
            ),
          () =>
            bis(
              () => {
                const [a, b, c, d] = [ganz(), ganz(), ganz(), ganz()];
                const [K, M] = [
                  [
                    [1, "x"],
                    [a, ""],
                  ],
                  [
                    [1, "x"],
                    [c, ""],
                  ],
                ];
                const s = `${kl(K)}${kl([
                  [1, "x"],
                  [b, ""],
                ])} − ${kl(M)}${kl([
                  [1, "x"],
                  [d, ""],
                ])}`;
                const [p, q] = [
                  einfach(
                    `${kl(K)}${kl([
                      [1, "x"],
                      [b, ""],
                    ])}`,
                  ),
                  einfach(
                    `${kl(M)}${kl([
                      [1, "x"],
                      [d, ""],
                    ])}`,
                  ),
                ];
                return {
                  f: "Multipliziere aus und fasse zusammen.",
                  art: "zeilen",
                  s,
                  a: einfach(s),
                  x: [
                    [
                      `${p} − ${q}`,
                      "Vor dem zweiten Produkt steht ein Minus. Setz um das Ergebnis eine Klammer und dreh dann alle Zeichen um.",
                    ],
                  ],
                  h: "Rechne beide Produkte einzeln aus. Das zweite Ergebnis kommt in eine Klammer, davor steht ein Minus.",
                  l: weg(s, `${p} − (${q})`, einfach(s)),
                };
              },
              t => TERM.poly(t.a).size == 2 && !TERM.gleich(t.x[0][0], t.a),
            ),
        ])(),
    ],
  });

  /* ---------- 3.8 Binomische Formeln ---------- */
  const FORMEL = ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "(a + b)(a − b) = a² − b²"];
  // Die Variablen heißen hier nie a oder b, sonst stünde in den Tipps „a = b“
  const BX = ["x", "y", "c", "m"];
  const BPAARE = [
    ["x", "y"],
    ["p", "q"],
    ["m", "n"],
    ["c", "d"],
  ];
  const ausgeschrieben = (P, Q, minus) =>
    `${quadrat(P)} ${minus ? "−" : "+"} 2 · ${P} · ${Q} + ${quadrat(Q)}`;
  // (p ± q)² mit p = [Zahl, Variable]
  const binom = (p, q, minus) => {
    const [P, Q] = [reihe([p]), reihe([q])];
    const s = `(${P} ${minus ? "−" : "+"} ${Q})²`;
    return {
      f: "Wende die passende binomische Formel an.",
      b: gross(s),
      art: "term",
      a: einfach(s),
      x: [
        [`(${P})² + (${Q})²`, `Das mittlere Glied fehlt: 2 · ${TERM.html(P)} · ${TERM.html(Q)}`],
        [
          `(${P})² − (${Q})²`,
          `So geht die dritte Formel. Hier steht aber eine Klammer hoch zwei, das mittlere Glied 2 · ${TERM.html(P)} · ${TERM.html(Q)} fehlt.`,
        ],
        [
          `(${P})² ${minus ? "−" : "+"} (${P}) · (${Q}) + (${Q})²`,
          `In der Mitte steht das Doppelte: 2 · ${TERM.html(P)} · ${TERM.html(Q)}`,
        ],
        ...(minus
          ? [
              [
                `(${P})² − 2 · (${P}) · (${Q}) − (${Q})²`,
                "Das letzte Glied ist ein Quadrat und immer positiv.",
              ],
            ]
          : []),
      ],
      h: TERM.html(`${FORMEL[minus ? 1 : 0]}. Hier ist a = ${P} und b = ${Q}.`),
      l: weg(s, ausgeschrieben(P, Q, minus), einfach(s)),
    };
  };
  const gutB = f => bis(f, t => TERM.poly(t.a).size == 3);
  neu("t8-binom", {
    titel: "Erste und zweite binomische Formel",
    stufen: [
      () => gutB(() => binom([1, aus(BX)], [z(1, 12), ""], aus([true, false]))),
      () =>
        gutB(() => {
          const [x, y] = aus(BPAARE);
          return aus([
            () => binom([z(2, 9), x], [z(1, 9), ""], aus([true, false])),
            () => binom([z(1, 6), x], [z(2, 6), y], aus([true, false])),
            () => binom([1, x], [aus([0.5, 1.5, 2.5]), ""], aus([true, false])),
            () => binom([z(2, 9), ""], [z(1, 5), x], aus([true, false])),
          ])();
        }),
      () =>
        bis(
          () => {
            const [a, b] = [z(1, 9), z(1, 9)];
            const n = aus([2, 3, 4]);
            const [p, q] = [`(x + ${a})²`, `(x − ${b})²`];
            const [s, mitte, f] = aus([
              [
                `${p} − ${q}`,
                `${einfach(p)} − (${einfach(q)})`,
                [
                  `${einfach(p)} − ${einfach(q)}`,
                  "Vor dem zweiten Quadrat steht ein Minus. Setz um das Ergebnis eine Klammer und dreh alle Zeichen um.",
                ],
              ],
              [
                `${n} · ${q}`,
                `${n} · (${einfach(q)})`,
                [
                  `(${n}x − ${n * b})²`,
                  "Hoch zwei geht vor mal: Zuerst die Formel, dann mal der Zahl davor.",
                ],
              ],
              [
                `−${n} · ${p} + ${n + 1}x²`,
                `−${n} · (${einfach(p)}) + ${n + 1}x²`,
                [
                  `−${n}x² + ${2 * n * a}x + ${n * a * a} + ${n + 1}x²`,
                  `Die −${n} wird mit jedem Glied multipliziert.`,
                ],
              ],
            ]);
            return {
              f: "Vereinfache Zeile für Zeile.",
              art: "zeilen",
              s,
              a: einfach(s),
              x: [f],
              h: "Zuerst die binomische Formel. Das Ergebnis bleibt in einer Klammer stehen, bis du mit dem Zeichen oder der Zahl davor fertig bist.",
              l: weg(s, mitte, einfach(s)),
            };
          },
          t => TERM.poly(t.a).size > 1 && !TERM.gleich(t.x[0][0], t.a),
        ),
    ],
  });
  const dritte = (p, q, art) => {
    const [P, Q] = [reihe([p]), reihe([q])];
    const s = [
      `(${P} + ${Q})(${P} − ${Q})`,
      `(${P} − ${Q})(${P} + ${Q})`,
      `(${Q} + ${P})(${P} − ${Q})`,
      `(−${Q} + ${P})(${P} + ${Q})`,
    ][art];
    const e = `${einfach(`(${P})²`)} − ${einfach(`(${Q})²`)}`; // 49 − x², nicht −x² + 49
    return {
      f: "Wende die dritte binomische Formel an.",
      b: gross(s),
      art: "term",
      a: e,
      x: [
        [`(${P})² + (${Q})²`, "Zwischen den Quadraten steht ein Minus."],
        [
          `(${Q})² − (${P})²`,
          `Zuerst kommt das Quadrat von dem, was in beiden Klammern dasselbe Zeichen hat: ${TERM.html(P)}`,
        ],
      ],
      h: TERM.html(`${FORMEL[2]}. Was hat in beiden Klammern dasselbe Zeichen?`),
      l: weg(s, `${quadrat(P)} − ${quadrat(Q)}`, e) + "Die mittleren Glieder heben sich auf.",
    };
  };
  neu("t8-binom3", {
    titel: "Dritte binomische Formel",
    stufen: [
      () =>
        aus([0, 1, 1])
          ? dritte([1, aus(BX)], [z(1, 12), ""], z(0, 1))
          : dritte([z(2, 9), ""], [1, aus(BX)], z(0, 1)),
      () => {
        const [x, y] = aus(BPAARE);
        return aus([
          () => dritte([z(2, 9), x], [z(2, 9), aus([y, ""])], z(0, 3)),
          () => dritte([1, x], [aus([0.5, 1.5, 0.2]), y], z(0, 1)),
          () => dritte([1, x + "²"], [z(2, 9), ""], z(0, 1)),
        ])();
      },
      () =>
        aus([
          // Im Kopf: 19 · 21
          () => {
            const [n, d] = [z(2, 9) * 10, z(1, 3)];
            return {
              f: `Rechne geschickt im Kopf: ${n - d} · ${n + d}`,
              a: n * n - d * d,
              x: [
                [n * n + d * d, "Zwischen den Quadraten steht ein Minus."],
                [n * n, `Zieh noch ${d}² ab.`],
              ],
              h: `${n - d} · ${n + d} = (${n} − ${d}) · (${n} + ${d}). Das ist die dritte binomische Formel.`,
              l: `(${n} − ${d}) · (${n} + ${d}) = ${n}² − ${d}² = ${MZ.de(n * n)} − ${d * d} = ${MZ.de(n * n - d * d)}`,
            };
          },
          () => {
            const a = z(2, 9);
            const s = `(x + ${a})² − (x + ${a})(x − ${a})`;
            return {
              f: "Vereinfache Zeile für Zeile.",
              art: "zeilen",
              s,
              a: einfach(s),
              x: [[`x² + ${2 * a}x + ${a * a} − x² − ${a * a}`, "Minusklammer: Aus −(x² − …) wird −x² + …"]],
              h: "Zwei Formeln auf einmal: links die erste, rechts die dritte. Um das rechte Ergebnis kommt eine Klammer.",
              l: weg(s, `x² + ${2 * a}x + ${a * a} − (x² − ${a * a})`, einfach(s)),
            };
          },
          // Welche Formel passt?
          () => {
            const [n, m] = [z(2, 7), z(2, 9)];
            const [plus, minus] = [`${n}x + ${m}`, `${n}x − ${m}`];
            // u: wie es nach dem Umstellen aussieht
            const [s, i, u] = aus([
              [`(${plus})(${plus})`, 0, `(${plus})²`],
              [`(${minus})(${minus})`, 1, `(${minus})²`],
              [`(${m} + ${n}x)(${minus})`, 2, `(${plus})(${minus})`],
              [`(${minus})(−${m} + ${n}x)`, 1, `(${minus})²`],
              [`(${m} + ${n}x)(${plus})`, 0, `(${plus})²`],
              [`(${plus})(x + ${m})`, 3],
            ]);
            const W = ["die erste", "die zweite", "die dritte", "keine davon"];
            return {
              f: `Welche binomische Formel passt zu ${TERM.html(s)}?`,
              w: W,
              a: i,
              h: "Ordne beide Klammern gleich an: zuerst das Glied mit x, das Zeichen wandert mit.",
              l:
                i < 3
                  ? `Anders geschrieben steht da ${TERM.html(u)}. Das ist ${W[i]}: ${TERM.html(einfach(s))}`
                  : `Die Glieder mit x sind verschieden, ${n}x und x. Da hilft nur Ausmultiplizieren.`,
            };
          },
        ])(),
    ],
  });

  /* ---------- 3.8 Formeln mit Lücken ---------- */
  const luecke = (m, h, l) => ({
    f: "Ergänze, damit es für jede Zahl stimmt.",
    art: "luecken",
    m,
    h,
    l,
  });
  neu("t8-formel", {
    titel: "Formel mit Lücken",
    stufen: [
      () => {
        const [x, n, minus] = [aus(BX), z(2, 12), aus([true, false])];
        const c = minus ? "−" : "+";
        return aus([
          () =>
            luecke(
              `(${x} ${c} [[${n}]])² = ${x}² ${c} ${2 * n}${x} + [[${n * n}]]`,
              `In der Mitte steht 2 · ${x} · b. Wie groß ist also b?`,
              TERM.html(`${2 * n} : 2 = ${n} und ${n}² = ${n * n}`),
            ),
          () =>
            luecke(
              `(${x} ${c} ${n})² = ${x}² ${c} [[${2 * n}${x}]] + [[${n * n}]]`,
              `In der Mitte steht das Doppelte: 2 · ${x} · ${n}`,
              TERM.html(`2 · ${x} · ${n} = ${2 * n}${x} und ${n}² = ${n * n}`),
            ),
        ])();
      },
      () => {
        const [[x, y], p, q, minus] = [aus(BPAARE), z(2, 6), z(2, 6), aus([true, false])];
        const c = minus ? "−" : "+";
        const [P, Q] = [`${p}${x}`, `${q}${y}`];
        return aus([
          () =>
            luecke(
              `(${P} ${c} [[${Q}]])² = [[${p * p}${x}²]] ${c} ${2 * p * q}${x}${y} + ${q * q}${y}²`,
              `Zieh aus dem letzten Glied die Wurzel: Was hoch zwei ergibt ${TERM.html(`${q * q}${y}²`)}?`,
              TERM.html(`(${Q})² = ${q * q}${y}² und (${P})² = ${p * p}${x}²`),
            ),
          () =>
            luecke(
              `([[${P}]] ${c} ${Q})² = ${p * p}${x}² ${c} [[${2 * p * q}${x}${y}]] + ${q * q}${y}²`,
              `Was hoch zwei ergibt ${TERM.html(`${p * p}${x}²`)}? Das mittlere Glied ist das Doppelte vom Produkt.`,
              TERM.html(`(${P})² = ${p * p}${x}² und 2 · ${P} · ${Q} = ${2 * p * q}${x}${y}`),
            ),
          () =>
            luecke(
              `(${P} + [[${Q}]])(${P} − [[${Q}]]) = ${p * p}${x}² − ${q * q}${y}²`,
              "Dritte Formel: In beiden Lücken steht dasselbe.",
              TERM.html(`(${Q})² = ${q * q}${y}²`),
            ),
        ])();
      },
      () => {
        const [x, n, minus] = [aus(BX), z(1, 15), aus([true, false])];
        const c = minus ? "−" : "+";
        const h = de(n / 2);
        const q = de((n * n) / 4);
        return luecke(
          `${x}² ${c} ${betrag(n, x)} + [[${q}]] = (${x} ${c} [[${h}]])²`,
          `Halbiere die Zahl vor ${x}, dann hast du b. Danach quadrierst du sie.`,
          TERM.html(`${n} : 2 = ${h} und ${h}² = ${q}`),
        );
      },
    ],
  });

  /* ---------- 3.9 Mit binomischen Formeln zerlegen ---------- */
  const rueck = (r, h, mitte, f = "Schreib als Produkt.") => {
    const s = einfach(r);
    return {
      f,
      b: gross(s),
      art: "term",
      form: "produkt",
      a: r,
      h,
      l: weg(s, mitte, r) + "Probe: Multipliziere aus.",
    };
  };
  neu("t8-rueck", {
    titel: "Mit Formeln zerlegen",
    stufen: [
      () => {
        const [x, n] = [aus(BX), z(1, 12)];
        return aus([
          () =>
            rueck(
              `(${x} + ${n})²`,
              `Zwei Quadrate, ${x}² und ${n * n}. Passt die Mitte zu 2 · ${x} · ${n}?`,
              ausgeschrieben(x, n, false),
            ),
          () =>
            rueck(
              `(${x} − ${n})²`,
              `Zwei Quadrate, ${x}² und ${n * n}. In der Mitte steht ein Minus.`,
              ausgeschrieben(x, n, true),
            ),
          () =>
            rueck(
              `(${x} + ${n})(${x} − ${n})`,
              "Zwei Quadrate mit einem Minus dazwischen: Das ist die dritte Formel.",
              `${x}² − ${n}²`,
            ),
        ])();
      },
      () => {
        const [[x, y], [p, q]] = [
          aus(BPAARE),
          bis(
            () => [z(1, 9), z(2, 9)],
            ([p, q]) => ggt(p, q) == 1,
          ),
        ];
        const [P, Q] = [betrag(p, x), `${q}${y}`];
        return aus([
          () =>
            rueck(
              `(${P} + ${Q})²`,
              `Was hoch zwei ergibt das erste Glied, was das letzte? Prüfe die Mitte.`,
              ausgeschrieben(P, Q, false),
            ),
          () =>
            rueck(
              `(${P} − ${Q})²`,
              `Was hoch zwei ergibt das erste Glied, was das letzte? In der Mitte steht ein Minus.`,
              ausgeschrieben(P, Q, true),
            ),
          () =>
            rueck(
              `(${P} + ${Q})(${P} − ${Q})`,
              "Zwei Quadrate mit einem Minus dazwischen: Das ist die dritte Formel.",
              `${quadrat(P)} − ${quadrat(Q)}`,
            ),
        ])();
      },
      () =>
        aus([
          () => {
            const [n, m] = [z(2, 5), z(1, 9)];
            const k = aus([`(x + ${m})²`, `(x − ${m})²`, `(x + ${m})(x − ${m})`]);
            return rueck(
              `${n}${k}`,
              `Klammere zuerst die ${n} aus. Dann siehst du die Formel.`,
              `${n}(${einfach(k)})`,
              "Schreib als Produkt. Klammere zuerst aus.",
            );
          },
          // Geht es überhaupt?
          () => {
            const [n, minus] = [z(2, 9), aus([true, false])];
            const c = minus ? "−" : "+";
            const gut = `x² ${c} ${2 * n}x + ${n * n}`;
            const [s, w] = aus([
              [gut, `(x ${c} ${n})²`],
              [`x² ${c} ${n * 2 + (n > 2 ? 1 : 2)}x + ${n * n}`, "gar nicht"],
              [`x² + ${n * n}`, "gar nicht"],
              [`x² − ${2 * n}x − ${n * n}`, "gar nicht"],
              [`x² − ${n * n}`, `(x + ${n})(x − ${n})`],
            ]);
            return {
              f: `Lässt sich ${TERM.html(s)} mit einer binomischen Formel zerlegen?`,
              ...wahl(
                TERM.html(w),
                [`(x + ${n})²`, `(x − ${n})²`, `(x + ${n})(x − ${n})`, "gar nicht"].map(TERM.html),
              ),
              h: `Prüfe drei Dinge: zwei Quadrate, das Zeichen vor dem letzten und die Mitte 2 · x · ${n}.`,
              l:
                w == "gar nicht"
                  ? `${TERM.html(`(x ${c} ${n})² = ${gut}`)} und ${TERM.html(`(x + ${n})(x − ${n}) = x² − ${n * n}`)}. Beides passt nicht.`
                  : TERM.html(`${s} = ${w}`),
            };
          },
        ])(),
    ],
  });
}

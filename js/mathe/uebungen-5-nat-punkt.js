/* Übungen mit drei Stufen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 4 (Malediven): Multiplizieren und Dividieren.
   Aufbau einer Aufgabe siehe training.js, schriftlich rechnen und Malkreuz siehe punkt.js und punkt-felder.js. Jede Übung
   wird in tests/mathe-uebungen.js mit eigenem Rechenweg geprüft. */
{
  const { z, aus, misch, bis, de, ziffer } = MZ;
  const { wert, lang, baum } = RECHNEN;
  const { malweg, teilweg, malMauer, zeilen, ziffern } = PUNKT;
  const halb = () => Math.random() < 0.5;
  const LEER = '<span class="ma-kaestchen">?</span>';
  const term = s => `<span class="ma-term">${s}</span>`;
  const verschieden = L => new Set(L).size == L.length;
  // Auswahl mischen: die richtige Antwort steht in der Liste vorn. x bekommt danach die neuen Nummern.
  const waehle = (L, { x, ...rest } = {}) => {
    const w = misch(L);
    return {
      w,
      a: w.indexOf(L[0]),
      kurz: L.every(s => /^[\d\s()[\]+−·:\u00a0]+$/.test(s)), // Rechenausdrücke stehen nebeneinander
      ...rest,
      ...(x ? { x: x.map(([k, h]) => [w.indexOf(L[k]), h]) } : {}),
    };
  };
  // Auswahl in fester Reihenfolge
  const fest = (w, a, x) => ({
    w,
    a: w.indexOf(a),
    ...(x ? { x: x.map(([k, h]) => [w.indexOf(k), h]) } : {}),
  });

  /* ---------- 4.1 Fachbegriffe ---------- */
  const WORT = {
    "·": ["1. Faktor", "2. Faktor", "Produktwert"],
    ":": ["Dividend", "Divisor", "Quotientenwert"],
  };

  const benenne = () => {
    const op = aus(["·", ":"]);
    const [a, b] = bis(
      () => [z(6, 15), z(3, 9)],
      ([a, b]) => a != b,
    );
    const T = op == "·" ? [a, b, a * b] : [a * b, b, a];
    const i = z(0, 2);
    const falsche = misch([...WORT["·"], ...WORT[":"]].filter(n => n != WORT[op][i])).slice(0, 3);
    return {
      f: `Wie heißt die <b>${T[i]}</b> in der Rechnung <b>${T[0]} ${op} ${T[1]} = ${T[2]}</b>?`,
      ...waehle([WORT[op][i], ...falsche]),
      h:
        i == 2
          ? "Gesucht ist das Wort für das, was herauskommt. Achte auf das Rechenzeichen."
          : op == "·"
            ? "Beim Multiplizieren heißen beide Zahlen gleich. Man nummeriert sie nur."
            : "Das eine Wort endet auf d, das andere auf r. Im Alphabet kommt d vor r.",
      l: `${WORT[op].slice(0, 2).join(` ${op} `)} = ${WORT[op][2]}`,
    };
  };

  const MAL = "Multiplizieren heißt malnehmen.";
  const TEIL = "Dividieren heißt teilen.";
  const auftrag = () => {
    const [a, b] = bis(
      () => [z(6, 15), z(3, 9)],
      ([a, b]) => a != b,
    );
    const c = a * b;
    const mal = (f, h = MAL) => [f, c, h, a + b, `${a} · ${b} = ${c}`];
    const teil = (f, h = TEIL) => [f, a, h, c - b, `${c} : ${b} = ${a}`];
    const [f, n, h, x, l] = aus([
      mal(`Multipliziere ${a} mit ${b}.`),
      mal(`Berechne den Produktwert aus ${a} und ${b}.`, "Das Produkt gehört zum Multiplizieren."),
      teil(`Dividiere ${c} durch ${b}.`),
      teil(`Bilde den Quotienten aus ${c} und ${b}.`, "Der Quotient gehört zum Dividieren."),
      teil(`Der Dividend ist ${c}, der Divisor ist ${b}. Wie groß ist der Quotientenwert?`),
    ]);
    return { f, a: n, h: `${h} Schreib die Rechnung zuerst mit Zahlen auf.`, x: [[x, h]], l };
  };

  // Dieselben zwei Zahlen, vier verschiedene Wörter
  const vierWorte = () => {
    const b = z(3, 12);
    const q = z(3, 12);
    const a = b * q;
    const L = [
      ["Summenwert", "+", a + b, "Die Summe gehört zum Addieren."],
      ["Differenzwert", "−", a - b, "Die Differenz gehört zum Subtrahieren."],
      ["Produktwert", "·", a * b, "Das Produkt gehört zum Multiplizieren."],
      ["Quotientenwert", ":", q, "Der Quotient gehört zum Dividieren."],
    ];
    const r = aus(L);
    return {
      f: `Berechne den <b>${r[0]}</b> aus ${a} und ${b}.`,
      a: r[2],
      h: r[3],
      x: L.filter(k => k != r && k[2] != r[2]).map(k => [
        k[2],
        `Das ist der ${k[0]}, ${a} ${k[1]} ${b}. Gesucht ist etwas anderes.`,
      ]),
      l: `${a} ${r[1]} ${b} = ${de(r[2])}`,
    };
  };

  const schwereWorte = [
    () => {
      const [d, q] = [z(6, 15), z(7, 25)];
      return {
        f: `Der Divisor ist ${d}, der Quotientenwert ist ${q}. Wie heißt der Dividend?`,
        a: d * q,
        h: `Schreib auf: ? : ${d} = ${q}. Die Umkehrung von geteilt ist mal.`,
        x: [[d + q, "Zur Division gehört als Umkehrung die Multiplikation, nicht die Addition."]],
        l: `${q} · ${d} = ${q * d}, denn ${q * d} : ${d} = ${q}.`,
      };
    },
    () => {
      const [d, q] = bis(
        () => [z(4, 15), z(6, 20)],
        ([d, q]) => d != q,
      );
      return {
        f: `Der Dividend ist ${d * q}, der Quotientenwert ist ${q}. Wie heißt der Divisor?`,
        a: d,
        h: `Schreib auf: ${d * q} : ? = ${q}. Wie oft passt die ${q} in die ${d * q}?`,
        x: [[d * q - q, "Hier wird geteilt, nicht abgezogen."]],
        l: `${d * q} : ${q} = ${d}, denn ${d * q} : ${d} = ${q}.`,
      };
    },
    () => {
      const [a, b, c] = bis(
        () => [z(6, 15), z(4, 12), z(3, 9)],
        ([a, b]) => a != b,
      );
      return {
        f: `Multipliziere die Summe aus ${a} und ${b} mit ${c}.`,
        a: (a + b) * c,
        h: "Womit musst du anfangen, damit du eine Summe hast, die du malnehmen kannst?",
        x: [[a + b * c, `Du hast nur die ${b} mit ${c} malgenommen. Rechne zuerst die Summe aus.`]],
        l: `(${a} + ${b}) · ${c} = ${a + b} · ${c} = ${(a + b) * c}`,
      };
    },
    () => {
      const [a, b, c] = bis(
        () => [z(4, 12), z(6, 15), z(3, 9)],
        ([a, b, c]) => (a * b) % c == 0 && a != c && b != c,
      );
      return {
        f: `Dividiere das Produkt aus ${a} und ${b} durch ${c}.`,
        a: (a * b) / c,
        h: "Rechne zuerst das Produkt aus. Was herauskommt, teilst du.",
        x: [[a * b, `Das ist erst das Produkt. Jetzt noch durch ${c} teilen.`]],
        l: `${a} · ${b} = ${a * b}, und ${a * b} : ${c} = ${(a * b) / c}.`,
      };
    },
    () => {
      const [a, b] = [z(11, 30), z(4, 8)];
      return {
        f: `Multipliziere den Vorgänger von ${a} mit dem Nachfolger von ${b}.`,
        a: (a - 1) * (b + 1),
        h: "Schreib beide Zahlen zuerst auf: Der Vorgänger ist eins kleiner, der Nachfolger eins größer.",
        x: [[a * b, `Das wäre ${a} · ${b}. Nimm den Vorgänger und den Nachfolger.`]],
        l: `${a - 1} · ${b + 1} = ${(a - 1) * (b + 1)}`,
      };
    },
    () => {
      const [a, k] = [z(5, 12), z(2, 4)];
      return {
        f: `Der 1. Faktor ist ${a}. Der 2. Faktor ist ${["doppelt", "dreimal", "viermal"][k - 2]} so groß. Berechne den Produktwert.`,
        a: a * a * k,
        h: "Rechne zuerst den 2. Faktor aus.",
        x: [[a * k, "Das ist erst der 2. Faktor. Gesucht ist das Produkt von beiden."]],
        l: `2. Faktor: ${k} · ${a} = ${a * k}. Produktwert: ${a} · ${a * k} = ${a * a * k}.`,
      };
    },
  ];

  TRAINING.neu("fachwort-mal", {
    titel: "Fachbegriffe",
    stufen: [
      () => (halb() ? benenne() : auftrag()),
      () => (Math.random() < 0.3 ? auftrag() : vierWorte()),
      () => aus(schwereWorte)(),
    ],
  });

  /* ---------- 4.1 Umkehraufgaben und Mauern, auf denen malgenommen wird ---------- */
  const fehlt = (A, B) => {
    const [a, b] = bis(
      () => [z(...A), z(...B)],
      ([a, b]) => a != b,
    );
    const c = a * b;
    const f = s => `Welche Zahl gehört in das Kästchen? ${term(s)}`;
    return aus([
      () => ({
        f: f(`${LEER} · ${b} = ${c}`),
        a,
        h: "Die Umkehrung von mal ist geteilt. Rechne von hinten nach vorn.",
        x: [[c * b, "Dann würde links viel mehr herauskommen. Hier musst du rückwärts rechnen."]],
        l: `${c} : ${b} = ${a}`,
      }),
      () => ({
        f: f(`${b} · ${LEER} = ${c}`),
        a,
        h: `Wie oft passt die ${b} in die ${c}?`,
        x: [[c - b, "Das wäre richtig, wenn ein Plus dastünde. Hier wird malgenommen."]],
        l: `${c} : ${b} = ${a}`,
      }),
      () => ({
        f: f(`${LEER} : ${b} = ${a}`),
        a: c,
        h: "Die Umkehrung von geteilt ist mal. Rechne von hinten nach vorn.",
        x: [[a + b, "Mach die Probe: Setz deine Zahl in das Kästchen ein."]],
        l: `${a} · ${b} = ${c}`,
      }),
      () => ({
        f: f(`${c} : ${LEER} = ${b}`),
        a,
        h: `Durch welche Zahl musst du ${c} teilen, damit ${b} herauskommt?`,
        x: [[c * b, `So eine große Zahl passt in die ${c} gar nicht hinein.`]],
        l: `${c} : ${b} = ${a}, denn ${c} : ${a} = ${b}.`,
      }),
    ])();
  };

  // Lässt sich die Mauer Stein für Stein ausfüllen?
  const fuellbar = (M, offen) => {
    const O = new Set(offen);
    for (let neu = true; neu && O.size;) {
      neu = false;
      for (let r = 0; r < M.length - 1; r++)
        for (let c = 0; c <= r; c++) {
          const drei = [`${r},${c}`, `${r + 1},${c}`, `${r + 1},${c + 1}`].filter(k => O.has(k));
          if (drei.length == 1) neu = O.delete(drei[0]);
        }
    }
    return !O.size;
  };

  const mauer = (gr, hoch, viele) => {
    const m = bis(
      () => malMauer([z(2, gr), z(2, gr), z(2, gr)]),
      M => M[0][0] <= hoch && verschieden(M[2]),
    );
    const alle = m.flatMap((R, r) => R.map((_, c) => `${r},${c}`));
    const offen = bis(
      () => misch(alle).slice(0, viele),
      O => O.some(k => k[0] == "2") && fuellbar(m, O),
    ).sort();
    return {
      f: "Auf jedem Stein steht das Produkt der beiden Steine darunter. Fülle die Mauer aus.",
      art: "mauer",
      m,
      offen,
      h: "Such drei Steine, die zusammengehören und von denen du zwei kennst. Nach oben rechnest du mal, nach unten geteilt.",
      l: "Nach oben mal, nach unten geteilt: So findest du jeden Stein.",
    };
  };

  TRAINING.neu("umkehr-mal", {
    titel: "Rückwärts rechnen",
    stufen: [
      () => (Math.random() < 0.7 ? fehlt([4, 12], [3, 9]) : mauer(5, 100, 2)),
      () => (halb() ? fehlt([11, 25], [3, 9]) : mauer(8, 600, 3)),
      () => {
        if (halb()) return mauer(11, 3000, 3);
        const [x, a, b] = bis(
          () => [z(4, 15), z(3, 9), z(6, 40)],
          ([x, a, b]) => a != b && b % a && x * a - b != x,
        );
        const plus = halb() || x * a - b < 5;
        const e = plus ? x * a + b : x * a - b;
        return {
          f: `Ich denke mir eine Zahl. Zuerst multipliziere ich sie mit ${a}, danach ${plus ? "addiere" : "subtrahiere"} ich ${b}. Jetzt habe ich ${e}. Welche Zahl habe ich mir gedacht?`,
          a: x,
          h: `Fang hinten an, bei der ${e}. Was musst du rückgängig machen, und in welcher Reihenfolge?`,
          x: [
            [e * a + (plus ? b : -b), "Du hast vorwärts gerechnet. Rückwärts wird aus mal geteilt."],
            [x * a, `Bis dahin stimmt es. Jetzt noch das Malnehmen mit ${a} rückgängig machen.`],
          ],
          l: `${e} ${plus ? "−" : "+"} ${b} = ${x * a}, und ${x * a} : ${a} = ${x}.`,
        };
      },
    ],
  });

  /* ---------- 4.2 Rechnen mit 0 und 1 ---------- */
  const NIE = "geht nicht";

  const einfachNull = () => {
    const n = z(3, 19);
    const [s, e, h] = aus([
      [`${n} · 0`, 0, `${n}-mal nichts: Wie viel ist das zusammen?`],
      [`0 · ${n}`, 0, `Tausche die Faktoren: ${n}-mal nichts.`],
      [`0 : ${n}`, 0, `Verteile 0 Kekse an ${n} Kinder. Wie viele bekommt jedes?`],
      [`${n} : 0`, NIE, `Mach die Probe: Gibt es eine Zahl, die mal 0 wieder ${n} ergibt?`],
      [`${n} : 0`, NIE, `Mach die Probe: Gibt es eine Zahl, die mal 0 wieder ${n} ergibt?`],
      [`${n} · 1`, n, `Einmal ${n}: Wie viel ist das?`],
      [`${n} : 1`, n, `${n} Kekse für ein einziges Kind.`],
      [`${n} : ${n}`, 1, `${n} Kekse für ${n} Kinder. Wie viele bekommt jedes?`],
      [`${n} + 0`, n, "Es kommt nichts dazu."],
    ]);
    return {
      f: `Wie viel ist <b>${s}</b>?`,
      ...fest(["0", "1", String(n), NIE], String(e)),
      kurz: true,
      h,
      l:
        e == NIE
          ? `Keine Zahl mal 0 ergibt ${n}. Durch 0 kann man nicht dividieren.`
          : `${s} = ${e}${e === 0 && s.includes(":") ? `, denn 0 · ${n} = 0.` : "."}`,
    };
  };

  const kettenNull = () => {
    const [a, b] = bis(
      () => [z(4, 30), z(3, 15)],
      ([a, b]) => a != b,
    );
    const c = z(2, 9);
    if (Math.random() < 0.25) {
      const r = `${a} : (${b} − ${b})`;
      return {
        f: "Welche Rechnung geht <b>nicht</b>?",
        ...waehle([r, `(${b} − ${b}) : ${a}`, `${a} · (${b} − ${b})`, `${a} : (${b} − ${b - 1})`]),
        h: "Rechne zuerst die Klammern aus. Bei welcher Aufgabe müsstest du durch 0 teilen?",
        l: `${b} − ${b} = 0, und durch 0 kann man nicht dividieren.`,
      };
    }
    const [s, x, h] = aus([
      [`(${b} − ${b}) · ${a}`, a, "In der Klammer kommt 0 heraus. Und dann?"],
      [`${a} · (${b} − ${b}) + ${c}`, a + c, "In der Klammer kommt 0 heraus. Das wird malgenommen."],
      [`0 : ${b} + ${a}`, a + b, `0 : ${b} ist einfach 0.`],
      [`${a} : ${a} + ${c}`, c, `${a} : ${a} ist nicht 0. Wie oft passt die ${a} in sich selbst?`],
      [`${a} · 1 + ${a} · 0`, 2 * a, `${a} · 0 ist 0, nicht ${a}.`],
      [`(${a} + 0) · 1`, a + 1, "Plus 0 ändert nichts. Mal 1 auch nicht."],
      [`${a} · 0 · ${b}`, a * b, "Sobald ein Faktor 0 ist, ist das ganze Produkt 0."],
      [`${a} : 1 − 0 · ${b}`, a - b, `0 · ${b} ist 0, nicht ${b}.`],
    ]);
    const e = wert(s);
    return {
      f: `Berechne ${term(s)}.`,
      a: e,
      h,
      x: x > 0 && x != e ? [[x, h]] : [],
      l: `${s} = ${e}`,
    };
  };

  const wieViele = () => {
    const n = z(3, 15);
    const W = ["keine", "genau eine", "alle"];
    const [s, a, h, l] = aus([
      [`${LEER} · 0 = 0`, W[2], "Probier es mit 1, mit 5 und mit 100.", "Jede Zahl mal 0 ergibt 0."],
      [`${LEER} · 0 = ${n}`, W[0], "Probier es mit 1, mit 5 und mit 100.", `Mal 0 ergibt immer 0, nie ${n}.`],
      [
        `${n} · ${LEER} = 0`,
        W[1],
        "Womit musst du malnehmen, damit nichts herauskommt?",
        `Nur mit der 0: ${n} · 0 = 0.`,
      ],
      [
        `${LEER} : ${n} = 0`,
        W[1],
        "Die Umkehrung hilft: Rechne 0 · " + n + ".",
        `Nur mit der 0: 0 : ${n} = 0.`,
      ],
      [
        `${n} : ${LEER} = ${n}`,
        W[1],
        `Wie viele Kinder teilen sich ${n} Kekse, wenn jedes alle ${n} bekommt?`,
        `Nur mit der 1: ${n} : 1 = ${n}.`,
      ],
      [
        `${n} : ${LEER} = 0`,
        W[0],
        `${n} Kekse werden verteilt, und jedes Kind bekommt genau 0. Geht das ohne Rest?`,
        `Aus 0 · ▢ wird nie ${n}. Es gibt keine solche Zahl.`,
      ],
      [
        `${LEER} · 1 = ${LEER}`,
        W[2],
        "In beiden Kästchen steht dieselbe Zahl. Probier ein paar aus.",
        "Mal 1 ändert nichts, das klappt mit jeder Zahl.",
      ],
      [
        `${LEER} + 0 = ${LEER}`,
        W[2],
        "In beiden Kästchen steht dieselbe Zahl. Probier ein paar aus.",
        "Plus 0 ändert nichts, das klappt mit jeder Zahl.",
      ],
      [
        `0 · ${LEER} = ${n}`,
        W[0],
        "Probier es mit 1, mit 5 und mit 100.",
        `0-mal etwas ist immer 0, nie ${n}.`,
      ],
    ]);
    return { f: `Wie viele Zahlen passen in das Kästchen? ${term(s)}`, ...fest(W, a), kurz: true, h, l };
  };

  TRAINING.neu("null", {
    titel: "Rechnen mit 0 und 1",
    stufen: [
      einfachNull,
      kettenNull,
      () => {
        if (Math.random() < 0.8) return wieViele();
        const [w, l] = [
          [
            "Mindestens eine der beiden Zahlen ist 0.",
            "Beide Zahlen sind 0.",
            "Die beiden Zahlen sind gleich.",
          ],
          "Eine 0 reicht schon: 7 · 0 = 0.",
        ];
        return {
          f: "Das Produkt von zwei Zahlen ist 0. Was weißt du dann sicher?",
          ...waehle(w),
          h: "Such zwei Beispiele, bei denen 0 herauskommt. Sind sie gleich gebaut?",
          l,
        };
      },
    ],
  });

  /* ---------- 4.2 Stufenzahlen ---------- */
  const nullen = n => `${n} ${n == 1 ? "Null" : "Nullen"}`;
  const nahdran = e => [
    [e * 10, "Das ist eine Null zu viel. Zähle die Nullen noch einmal."],
    ...(e % 10 ? [] : [[e / 10, "Da fehlt eine Null. Zähle die Nullen noch einmal."]]),
  ];

  const stufeEinfach = () => {
    const k = z(1, 3);
    const s = 10 ** k;
    const n = bis(
      () => z(12, 980),
      x => x % 10 || halb(),
    );
    if (halb())
      return {
        f: `Berechne ${term(`${n} · ${de(s)}`)}.`,
        a: n * s,
        h: `Mal ${de(s)}: Jede Ziffer rutscht ${k == 1 ? "eine Stelle" : `${k} Stellen`} nach links. Die leeren Stellen füllst du mit Nullen.`,
        x: nahdran(n * s),
        l: `${n} · ${de(s)} = ${de(n * s)}, ${nullen(k)} ${k == 1 ? "kommt" : "kommen"} dazu.`,
      };
    const m = z(0, 1);
    const c = n * s * 10 ** m;
    return {
      f: `Berechne ${term(`${de(c)} : ${de(s)}`)}.`,
      a: c / s,
      h: `Durch ${de(s)}: Jede Ziffer rutscht ${k == 1 ? "eine Stelle" : `${k} Stellen`} nach rechts. Hinten fallen Nullen weg.`,
      x: nahdran(c / s),
      l: `${de(c)} : ${de(s)} = ${de(c / s)}, ${nullen(k)} ${k == 1 ? "fällt" : "fallen"} weg.`,
    };
  };

  const stufeMal = (A, B) => {
    const [a, b] = [z(...A), z(...B)];
    const [i, j] = [z(1, 2), z(1, 3)];
    const e = a * b * 10 ** (i + j);
    return {
      f: `Berechne ${term(`${de(a * 10 ** i)} · ${de(b * 10 ** j)}`)}.`,
      a: e,
      h: `Rechne zuerst ${a} · ${b}. Danach hängst du alle Nullen an, die du weggelassen hast.`,
      x: nahdran(e),
      l: `${a} · ${b} = ${a * b}, dazu ${nullen(i + j)}: ${de(e)}.`,
    };
  };

  const stufeTeil = (Q, D) => {
    const [q, d] = [z(...Q), z(...D)];
    const j = z(1, 2);
    const i = j + z(0, 2);
    const c = q * d * 10 ** i;
    const t = d * 10 ** j;
    return {
      f: `Berechne ${term(`${de(c)} : ${de(t)}`)}.`,
      a: c / t,
      h: `Streich bei beiden Zahlen gleich viele Nullen: ${de(c / 10 ** j)} : ${d}.`,
      x: nahdran(c / t),
      l: `${de(c)} : ${de(t)} = ${de(c / 10 ** j)} : ${d} = ${de(c / t)}`,
    };
  };

  TRAINING.neu("stufen", {
    titel: "Stufenzahlen",
    stufen: [
      stufeEinfach,
      () => (halb() ? stufeMal([2, 9], [2, 9]) : stufeTeil([3, 12], [2, 9])),
      () => {
        if (Math.random() < 0.35)
          return halb()
            ? stufeMal([11, 15], [2, 8])
            : stufeTeil(
                [12, 45],
                aus([
                  [11, 15],
                  [25, 25],
                ]),
              );
        const [a, b] = [z(2, 9), z(2, 9)];
        const [i, j] = [z(1, 3), z(1, 2)];
        const [A, B] = [a * 10 ** i, b * 10 ** j];
        const mal = halb();
        return {
          f: `Welche Zahl gehört in das Kästchen? ${term(mal ? `${LEER} · ${B} = ${de(A * B)}` : `${de(A * B)} : ${LEER} = ${B}`)}`,
          a: A,
          h: mal
            ? `Die Umkehrung hilft: ${de(A * B)} : ${B}. Streich bei beiden gleich viele Nullen.`
            : `Wie oft passt die ${B} in die ${de(A * B)}? Streich bei beiden gleich viele Nullen.`,
          x: nahdran(A),
          l: `${de(A * B)} : ${B} = ${de((A * B) / 10 ** j)} : ${b} = ${de(A)}`,
        };
      },
    ],
  });

  /* ---------- 4.3 Schriftlich multiplizieren ---------- */
  const erklaereMal = (a, b) => {
    const W = malweg(a, b);
    if (W.zeilen.length == 1) {
      const d = W.zeilen[0].d;
      const e = a % 10;
      const u = Math.floor((e * d) / 10);
      const zn = ziffer(a, 1);
      return `${d} · ${e} = ${e * d}, schreib ${(e * d) % 10}${u ? ` und merke dir ${u}` : ""}. Dann ${d} · ${zn}${u ? ` + ${u}` : ""} = ${d * zn + u}, und so weiter: ${de(a * b)}.`;
    }
    const V = PUNKT.werte(W);
    const teile = V.map(v => `${de(a)} · ${de(v / a)} = ${de(v)}`);
    return `${teile.length > 2 ? teile.join(", ") : teile.join(" und ")}, zusammen ${de(a * b)}.`;
  };
  // Wie viele Überträge gibt es beim Malnehmen mit den Ziffern von b?
  const gemerkt = (a, b) =>
    ziffern(b).reduce((s, d) => s + (d ? PUNKT.uebertrag(a, d).filter(Boolean).length : 0), 0);

  const schriftMal = (a, b, still) => ({
    f: `Berechne ${term(`${de(a)} · ${de(b)}`)}.`,
    art: "mal",
    z: [a, b],
    a: a * b,
    still,
    h:
      lang(b) == 1
        ? "Fang rechts an. Kommt mehr als 9 heraus, merkst du dir den Übertrag für die nächste Stelle."
        : "Jede Ziffer der zweiten Zahl bekommt ihre eigene Zeile. Fang mit der vordersten an und schreib das Ergebnis genau unter sie.",
    l: erklaereMal(a, b),
  });

  TRAINING.neu("schrift-mal", {
    titel: "Schriftlich multiplizieren",
    stufen: [
      () =>
        schriftMal(
          ...bis(
            () => [z(124, 989), z(3, 9)],
            ([a, b]) => a % 10 > 1 && gemerkt(a, b) >= 2,
          ),
        ),
      () =>
        schriftMal(
          ...bis(
            () => [z(23, 489), z(13, 89)],
            ([a, b]) => a % 10 && b % 10 && gemerkt(a, b) >= 2 && gemerkt(a, b) <= 5,
          ),
        ),
      () =>
        schriftMal(
          ...bis(
            () => [
              z(213, 989),
              aus([z(2, 9) * 100 + z(2, 9), z(2, 9) * 100 + z(2, 9), z(11, 49) * 10, z(112, 489)]),
            ],
            ([a, b]) => a % 10 && gemerkt(a, b) >= 3,
          ),
          true,
        ),
    ],
  });

  /* ---------- 4.3 Ergebnisse prüfen, Fehler finden ---------- */
  const runde1 = n => MZ.runde(n, lang(n) - 1); // auf die vorderste Stelle

  const welches = () => {
    const [a, b] = bis(
      () => [z(18, 92), z(18, 92)],
      ([a, b]) =>
        [a, b].every(n => Math.abs((n % 10) - 5) > 1 && n % 10) &&
        (a * b) % 10 &&
        Math.abs(runde1(a) * runde1(b) - a * b) < 0.13 * a * b,
    );
    const e = a * b;
    const [p, q] = [a % 10, b % 10];
    const ohneStufe = a * Math.floor(b / 10) + a * q; // Zeilen nicht eingerückt
    const L = [e, ohneStufe, e - (e % 10) + ((e + z(2, 8)) % 10), Math.round((e * 1.9) / 10) * 10 + (e % 10)];
    return verschieden(L)
      ? {
          f: `Welches Ergebnis stimmt? ${term(`${a} · ${b}`)}`,
          ...waehle(L.map(de)),
          h: `Zwei schnelle Proben: Überschlage ${runde1(a)} · ${runde1(b)}, und schau auf die letzte Ziffer.`,
          l: `Ungefähr ${runde1(a)} · ${runde1(b)} = ${de(runde1(a) * runde1(b))}, und hinten ${p} · ${q} = ${p * q}. Nur ${de(e)} passt zu beidem.`,
        }
      : welches();
  };

  const FEHLER = {
    stelle: "Die Zeilen stehen falsch untereinander.",
    merke: "In einer Zeile fehlt ein Übertrag.",
    null_: "Die 0 wurde vergessen.",
    summe: "Beim Zusammenzählen fehlt ein Übertrag.",
  };

  // Erste Stelle, an der beim Malnehmen mit d ein Übertrag dazukommt, ohne den ganz links
  const vergessen = (a, d) => PUNKT.uebertrag(a, d).findIndex((u, i) => u && i < lang(a));

  const fehlerMal = () => {
    const art = aus(["stelle", "merke", "null_", "summe"]);
    const passt = ([a, b]) => {
      const W = malweg(a, b);
      if (art == "merke") return W.zeilen.some(Zl => vergessen(a, Zl.d) > 0);
      if (art == "summe") return PUNKT.malmerk(W).length == 1;
      return a % 10;
    };
    const [a, b] = bis(
      () => [z(123, 489), art == "null_" ? z(2, 9) * 100 + z(2, 9) : z(21, 89)],
      P => P[1] % 10 && passt(P),
    );
    const W = malweg(a, b);
    let F = W.zeilen.map(Zl => [Zl.w, Zl.ende]);
    const rechts = W.spalten - 1;
    const summe = L => L.reduce((s, [n, e]) => s + n * 10 ** (rechts - e), 0);
    let erg;
    if (art == "stelle") F = F.map(([n]) => [n, rechts]);
    if (art == "null_") F = [[F[0][0] / 10, rechts - 1], F[1]];
    if (art == "merke") {
      // In der ersten Zeile, in der etwas zu merken ist, fehlt der erste Übertrag
      const r = W.zeilen.findIndex(Zl => vergessen(a, Zl.d) > 0);
      const d = W.zeilen[r].d;
      const i = vergessen(a, d);
      F[r][0] -= PUNKT.uebertrag(a, d)[i] * 10 ** i;
    }
    if (art == "summe") {
      const M = RECHNEN.merk(PUNKT.werte(W));
      const i = M.findIndex(Boolean);
      erg = W.a - 10 ** i;
    }
    erg ??= summe(F);
    const u = runde1(a) * runde1(b);
    return {
      f: "Ham Ster hat sich verrechnet. Was ist passiert?",
      b: PUNKT.malbild(a, b, { falsch: F, erg }),
      ...fest(Object.values(FEHLER), FEHLER[art]),
      h: {
        stelle: `Überschlage: ${de(runde1(a))} · ${runde1(b)} = ${de(u)}. Dann schau, wo jede Zeile aufhört.`,
        merke: "Rechne jede Zeile von rechts nach. Hat er sich immer gemerkt, was übrig war?",
        null_: `In der ${b} steckt eine 0. Wo ist sie in der Rechnung?`,
        summe: "Die Zeilen selbst stimmen. Rechne nach, wie er sie zusammengezählt hat.",
      }[art],
      l: `${
        {
          stelle: `Die erste Zeile gehört unter die ${ziffern(b)[0]}, also eine Stelle weiter nach links.`,
          merke: "Eine gemerkte Ziffer wurde nicht dazugezählt.",
          null_: `Die erste Zeile gehört zu ${ziffern(b)[0]}0 · ${a}. Ohne die 0 am Ende rutscht sie eine Stelle nach rechts.`,
          summe: "Beim Zusammenzählen kam mehr als 9 heraus, der Übertrag fehlt.",
        }[art]
      } Richtig ist ${de(a * b)}.`,
    };
  };

  const luecke = () => {
    if (halb()) {
      const [a, b] = bis(
        () => [z(31, 89), z(23, 89)],
        ([a, b]) => a % 10 && b % 10 && ziffer(b, 1) != b % 10,
      );
      const W = malweg(a, b);
      const L = W.zeilen.map(Zl => Zl.w);
      return {
        f: `Welche Zahl stand hinter dem Malpunkt? Die beiden Zeilen heißen <b>${L[0]}</b> und <b>${L[1]}</b>.`,
        b: PUNKT.malbild(a, b, { luecke: true }),
        a: b,
        h: `Jede Zeile gehört zu einer Ziffer: Womit musst du ${a} malnehmen, damit ${L[0]} herauskommt?`,
        x: [[+String(b).split("").reverse().join(""), "Fast! Die erste Zeile gehört zur vorderen Ziffer."]],
        l: `${a} · ${ziffer(b, 1)} = ${L[0]} und ${a} · ${b % 10} = ${L[1]}, also ${b}.`,
      };
    }
    const [a, d] = bis(
      () => [z(213, 879), z(3, 9)],
      ([a]) => a % 10 && ziffer(a, 1),
    );
    const i = z(0, 2);
    // Nur eine Ziffer darf passen
    const T = ziffern(a);
    const passend = Array.from(
      { length: 10 },
      (_, c) => +T.map((t, k) => (k == 2 - i ? c : t)).join(""),
    ).filter(n => n * d == a * d);
    return passend.length == 1
      ? {
          f: `Welche Ziffer fehlt? ${term(`${T.map((t, k) => (k == 2 - i ? LEER : t)).join("")} · ${d} = ${de(a * d)}`)}`,
          a: ziffer(a, i),
          h: `Die Umkehrung hilft: ${de(a * d)} : ${d}. Oder probier aus, welche Ziffer am Ende passt.`,
          l: `${de(a * d)} : ${d} = ${a}, also fehlt die ${ziffer(a, i)}.`,
        }
      : luecke();
  };

  TRAINING.neu("mal-pruefen", {
    titel: "Fehler finden",
    stufen: [welches, fehlerMal, luecke],
  });

  /* ---------- 4.4 Schriftlich dividieren ---------- */
  const erklaereTeil = (a, d) => {
    const W = teilweg(a, d);
    const [s, t] = W.schritte;
    const kopf = `Die ${d} passt ${s.q}-mal in die ${de(s.t)}${s.r ? `, Rest ${s.r}` : ""}.`;
    const dann = t
      ? ` Hol die ${ziffern(a)[t.ende]} herunter: ${de(t.t)} : ${d} ${t.q || !t.t ? `sind ${t.q}` : "geht nicht, also 0"}.`
      : "";
    return `${kopf}${dann} Am Ende: ${de(W.a)}${W.rest ? ` Rest ${W.rest}` : ""}.`;
  };

  const schriftTeil = (q, d, r = 0, still) => {
    const a = q * d + r;
    return {
      f: `Berechne ${term(`${de(a)} : ${de(d)}`)}${r ? " mit Rest" : ""}.`,
      art: "geteilt",
      z: [a, d],
      a: q,
      still,
      h:
        d < 10
          ? "Fang vorn an: Wie oft passt der Divisor in die ersten Ziffern? Dann malnehmen, abziehen, die nächste Ziffer holen."
          : `Überschlage mit ${runde1(d)} statt ${d}. So findest du schnell heraus, wie oft es passt.`,
      l: erklaereTeil(a, d),
    };
  };
  const ohneNull = q => !String(q).includes("0");

  TRAINING.neu("schrift-geteilt", {
    titel: "Schriftlich dividieren",
    stufen: [
      () =>
        schriftTeil(
          ...bis(
            () => [z(124, 989), z(3, 9)],
            ([q, d]) =>
              ohneNull(q) && q * d < 9000 && teilweg(q * d, d).schritte.filter(s => s.r).length >= 1,
          ),
        ),
      () =>
        schriftTeil(
          ...bis(
            () => [z(21, 489), z(11, 25)],
            ([q, d]) => ohneNull(q) && d % 10 && q * d < 10000,
          ),
        ),
      () =>
        schriftTeil(
          ...bis(
            () => [z(23, 289), aus([z(26, 89), z(102, 245)])],
            ([q, d]) => ohneNull(q) && d % 10 && q * d < 30000,
          ),
          0,
          true,
        ),
    ],
  });

  TRAINING.neu("geteilt-null", {
    titel: "Nullen und Reste",
    stufen: [
      () => schriftTeil(z(2, 9) * 100 + z(1, 9), z(3, 9)),
      () =>
        schriftTeil(
          aus([z(2, 9) * 100 + z(1, 9), z(12, 48) * 10]),
          bis(
            () => z(11, 25),
            d => d % 10,
          ),
        ),
      () => {
        const d = bis(
          () => z(12, 45),
          d => d % 10,
        );
        return schriftTeil(aus([z(2, 9) * 100 + z(1, 9), z(11, 39) * 10, z(21, 99)]), d, z(1, d - 1), true);
      },
    ],
  });

  /* ---------- 4.4 Ergebnisse prüfen und Reste deuten ---------- */
  const stellenzahl = () => {
    const [q, d] = bis(
      () => [aus([z(12, 99), z(102, 990), z(102, 990), z(1001, 2900)]), z(6, 48)],
      ([q, d]) => d % 10 && q * d < 99000,
    );
    const a = q * d;
    const W = teilweg(a, d);
    const s = W.schritte[0];
    const rest = W.schritte.length - 1;
    return {
      f: `Wie viele Stellen hat das Ergebnis von ${term(`${de(a)} : ${d}`)}?`,
      ...fest(["eine", "zwei", "drei", "vier"], ["eine", "zwei", "drei", "vier"][lang(q) - 1]),
      kurz: true,
      h: "Wie viele Ziffern brauchst du vorn, bis der Divisor das erste Mal hineinpasst? Ab da gibt jede Ziffer eine Stelle.",
      l: `Die ${d} passt das erste Mal in die ${de(s.t)}. Danach ${rest == 1 ? "kommt noch 1 Ziffer" : `kommen noch ${rest} Ziffern`}, also ${lang(q)} Stellen: ${de(q)}.`,
    };
  };

  const welchesTeil = () => {
    const d = z(6, 24);
    const q = z(2, 9) * 100 + z(1, 9);
    const a = q * d;
    const kurz = +String(q).replace("0", "");
    return {
      f: `Welches Ergebnis stimmt? ${term(`${de(a)} : ${d}`)}`,
      ...waehle([de(q), de(kurz), de(kurz * 10), de(q * 10)], {
        x: [
          [1, `Mach die Probe: ${kurz} · ${d} ist viel kleiner als ${de(a)}.`],
          [2, `Mach die Probe mit der letzten Ziffer, oder überschlage ${de(kurz * 10)} · ${d}.`],
          [3, `Das ist zu groß: ${de(q * 10)} · ${d} wäre viel mehr als ${de(a)}.`],
        ],
      }),
      h: `Überschlage mit der Probe: Welche Zahl mal ${d} ergibt ungefähr ${de(a)}?`,
      l: `Probe: ${q} · ${d} = ${de(a)}. Wer die 0 in der Mitte vergisst, bekommt ${kurz}.`,
    };
  };

  const probe = () => {
    const [q, d] = [
      z(13, 45),
      bis(
        () => z(6, 24),
        d => d % 10,
      ),
    ];
    const r = z(1, d - 1);
    return aus([
      () => ({
        f: `Beim Teilen durch ${d} kommt ${q} heraus, und ${r} ${r == 1 ? "bleibt" : "bleiben"} als Rest. Welche Zahl wurde geteilt?`,
        a: q * d + r,
        h: "Rechne rückwärts: erst malnehmen, und dann kommt der Rest dazu.",
        x: [
          [q * d, "Da fehlt noch der Rest."],
          [q * d - r, "Der Rest war übrig, er kommt also dazu."],
        ],
        l: `${q} · ${d} = ${q * d}, und ${q * d} + ${r} = ${q * d + r}.`,
      }),
      () => ({
        f: `Welcher Rest kann beim Teilen durch ${d} höchstens übrig bleiben?`,
        a: d - 1,
        h: `Blieben ${d} übrig, würde die ${d} noch einmal hineinpassen.`,
        x: [[d, `Dann passt die ${d} ja noch einmal hinein.`]],
        l: `Höchstens ${d - 1}. Ab ${d} passt der Divisor noch einmal hinein.`,
      }),
      () => ({
        f: `Ham Ster rechnet: <b>${q * d + r} : ${d} = ${q - 1} Rest ${d + r}</b>. Wie heißt der richtige Rest?`,
        a: r,
        h: `Der Rest ist größer als der Divisor ${d}. Was heißt das?`,
        x: [[d + r, "Das ist Ham Sters Rest. Da passt der Divisor noch einmal hinein."]],
        l: `In ${d + r} passt die ${d} noch einmal: ${q} Rest ${r}.`,
      }),
    ])();
  };

  TRAINING.neu("teil-pruefen", {
    titel: "Kann das stimmen?",
    stufen: [stellenzahl, welchesTeil, probe],
  });

  const restgeschichte = (Q, D) => {
    const d = aus(D);
    const q = z(...Q);
    const r = z(1, d - 1);
    const a = q * d + r;
    const was = [
      [
        [
          `${a} Kinder wollen mit Booten zum Riff. In jedes Boot passen ${d}. Wie viele Boote brauchen sie?`,
          `${a} Muscheln sollen in Kisten. In jede passen ${d}. Wie viele Kisten braucht Deka für alle?`,
          `Ham Ster braucht für ein Fest ${a} Becher. In einer Packung sind ${d}. Wie viele Packungen muss er kaufen?`,
        ],
        q + 1,
        [[q, `${q} reichen nicht, es bleiben ja noch ${r} übrig. Was passiert mit denen?`]],
        `${a} : ${d} = ${q} Rest ${r}. Auch der Rest muss mit, also eins mehr: ${q + 1}.`,
      ],
      [
        [
          `Deka packt ${a} Muscheln in Beutel zu je ${d}. Wie viele Beutel werden ganz voll?`,
          `Ein Ausflug kostet ${d} € je Kind. In der Kasse sind ${a} €. Für wie viele Kinder reicht das?`,
          `Aus einem ${a} cm langen Seil schneidet Alba Stücke von ${d} cm. Wie viele Stücke bekommt sie?`,
        ],
        q,
        [[q + 1, `${q + 1} · ${d} = ${(q + 1) * d}, das ist mehr als ${a}.`]],
        `${a} : ${d} = ${q} Rest ${r}. Der Rest reicht nicht mehr, also ${q}.`,
      ],
      [
        [
          `${a} Gummibärchen werden gerecht auf ${d} Kinder verteilt. Wie viele bleiben übrig?`,
          `Auf jede Seite im Album passen ${d} Bilder. Ham Ster hat ${a}. Wie viele Bilder kommen auf die letzte, nicht volle Seite?`,
        ],
        r,
        q == r ? [] : [[q, "So oft passt es. Gefragt ist aber, was übrig bleibt."]],
        `${a} : ${d} = ${q} Rest ${r}. Übrig bleiben ${r}.`,
      ],
    ];
    const [F, e, x, l] = aus(was);
    return {
      f: aus(F),
      a: e,
      h: `Teile ${a} durch ${d}. Was bedeutet der Rest in dieser Geschichte?`,
      x,
      l,
    };
  };

  const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

  TRAINING.neu("rest", {
    titel: "Und was ist mit dem Rest?",
    stufen: [
      () => restgeschichte([4, 12], [4, 5, 6, 7, 8, 9]),
      () => restgeschichte([11, 29], [12, 14, 15, 16, 18, 24]),
      () => {
        const t = z(30, 365);
        const i = z(0, 6);
        if (t % 7 == 0 || halb()) return restgeschichte([21, 59], [18, 24, 32, 35, 36]);
        const w = (i + (t % 7)) % 7;
        const andere = misch(TAGE.filter((_, k) => k != w)).slice(0, 3);
        return {
          f: `Heute ist ${TAGE[i]}. Welcher Wochentag ist in <b>${t}</b> Tagen?`,
          ...waehle([TAGE[w], ...andere]),
          kurz: true,
          h: `Nach 7 Tagen ist wieder ${TAGE[i]}. Wie viele ganze Wochen stecken in ${t} Tagen, und was bleibt übrig?`,
          l: `${t} : 7 = ${Math.floor(t / 7)} Rest ${t % 7}. Von ${TAGE[i]} ${t % 7 == 1 ? "ist es noch ein Tag" : `sind es noch ${t % 7} Tage`} bis ${TAGE[w]}.`,
        };
      },
    ],
  });

  /* ---------- 4.5 Punkt vor Strich ---------- */
  // Nirgends darf etwas Negatives, eine 0 oder ein Bruch herauskommen
  const sauber = s => {
    const k = n => {
      if (n.n != null) return n.n;
      const [l, r] = [k(n.l), k(n.r)];
      const w = { "+": l + r, "−": l - r, "·": l * r, ":": l / r }[n.op];
      return l <= 0 || r <= 0 || w <= 0 || w % 1 ? NaN : w;
    };
    return !isNaN(k(RECHNEN.lesen(s)));
  };
  // So rechnet, wer einfach von links nach rechts geht und die Punkt-vor-Strich-Regel vergisst
  const vonLinks = s => {
    const ohne = t => {
      const T = t.split(" ");
      let w = +T[0];
      for (let i = 1; i < T.length; i += 2)
        w = { "+": w + +T[i + 1], "−": w - T[i + 1], "·": w * T[i + 1], ":": w / T[i + 1] }[T[i]];
      return String(w);
    };
    while (/[([]/.test(s)) s = s.replace(/[([]([^()[\]]+)[)\]]/, (_, x) => ohne(x));
    return +ohne(s);
  };

  const punktStrich = bau => {
    const s = bis(bau, s => sauber(s) && wert(s) < 1000);
    const e = wert(s);
    const links = vonLinks(s);
    return {
      f: `Berechne ${term(s)}.`,
      a: e,
      h: /\[/.test(s)
        ? "Fang ganz innen an, bei der runden Klammer. Danach gilt: Punkt vor Strich."
        : /\([^)]*[·:][^)]*\)/.test(s)
          ? "Zuerst die Klammer. Auch darin gilt: Punkt vor Strich."
          : /\(/.test(s)
            ? "Zuerst die Klammer, dann Punkt vor Strich. Was noch nicht dran ist, schreibst du ab."
            : "Mal und Geteilt kommen vor Plus und Minus, auch wenn sie weiter hinten stehen.",
      x:
        links != e && links > 0 && links % 1 == 0
          ? [[links, "So kommt es heraus, wenn man einfach von links nach rechts rechnet. Punkt vor Strich!"]]
          : [],
      l: zeilen(s).join(" = "),
    };
  };

  TRAINING.neu("punkt-strich", {
    titel: "Punkt vor Strich",
    stufen: [
      () =>
        punktStrich(
          aus([
            () => `${z(8, 60)} + ${z(3, 9)} · ${z(3, 9)}`,
            () => `${z(40, 99)} − ${z(3, 9)} · ${z(3, 9)}`,
            () => `${z(8, 60)} + ${z(3, 9) * z(3, 9)} : ${z(3, 9)}`,
            () => `${z(40, 99)} − ${z(3, 9) * z(3, 9)} : ${z(3, 9)}`,
            () => `${z(3, 9)} · ${z(3, 9)} + ${z(8, 40)}`,
          ]),
        ),
      () =>
        punktStrich(
          aus([
            () => `(${z(8, 30)} + ${z(4, 20)}) · ${z(3, 9)}`,
            () => `${z(5, 12)} · ${z(4, 9)} − ${z(3, 9) * z(3, 9)} : ${z(3, 9)}`,
            () => `${z(30, 90)} + ${z(4, 9)} · ${z(3, 9)} − ${z(5, 30)}`,
            () => `${z(60, 140)} − (${z(12, 30)} − ${z(3, 9)}) · ${z(2, 5)}`,
            () => `${z(20, 60)} + (${z(20, 60)} − ${z(4, 20)}) : ${z(2, 8)}`,
          ]),
        ),
      () =>
        punktStrich(
          aus([
            () => `[${z(50, 99)} − (${z(12, 30)} + ${z(5, 15)})] · ${z(3, 9)}`,
            () => `${z(20, 90)} + (${z(60, 99)} − ${z(4, 9)} · ${z(3, 8)}) : ${z(2, 6)}`,
            () => `(${z(11, 25)} + ${z(5, 20)}) · (${z(14, 30)} − ${z(6, 13)})`,
            () => `${z(200, 400)} − [${z(40, 90)} − (${z(20, 39)} − ${z(3, 15)})] · ${z(2, 5)}`,
            () => `${z(3, 9)} · (${z(20, 60)} − ${z(3, 9) * z(2, 9)} : ${z(2, 9)})`,
          ]),
        ),
    ],
  });

  const baumwahl = () => {
    const bau = aus([
      (a, b, c) => [`${a} + ${b} · ${c}`, `(${a} + ${b}) · ${c}`, `${a} · ${b} + ${c}`],
      (a, b, c) => [`(${a} + ${b}) · ${c}`, `${a} + ${b} · ${c}`, `${a} · ${b} + ${c}`],
      (a, b, c) => [`(${a + b} − ${b}) · ${c}`, `${a + b} − ${b} · ${c}`, `${a + b} · ${b} − ${c}`],
      (a, b, c) => [`${a * 9} − ${b} · ${c}`, `(${a * 9} − ${b}) · ${c}`, `${a * 9} · ${b} − ${c}`],
    ]);
    const L = bis(
      () => bau(z(4, 20), z(3, 9), z(3, 9)),
      L => sauber(L[0]) && verschieden(L.map(wert)),
    );
    return {
      f: "Welcher Rechenausdruck passt zum Rechenbaum?",
      b: baum(L[0], { leer: true }),
      ...waehle(L),
      h: "Welche zwei Zahlen kommen zuerst zusammen? Brauchen sie dafür eine Klammer?",
      l: `${L[0]}, denn ${/\(/.test(L[0]) ? "hier soll der Strich zuerst dran sein, also braucht er eine Klammer" : "Punkt kommt von selbst vor Strich, ganz ohne Klammer"}.`,
    };
  };

  const klammerSetzen = viele => {
    const t = bis(
      () => {
        const Z = Array.from({ length: viele }, (_, i) => (i ? z(2, 12) : z(6, 60)));
        const O = Z.slice(1).map(() => aus(["+", "−", "·", "·", ":"]));
        const d = Z.map((x, i) => (i ? `${O[i - 1]} ${x}` : x)).join(" ");
        const P = [];
        for (let i = 0; i < viele - 1; i++)
          for (let j = i + 1; j < viele; j++) if (i || j < viele - 1) P.push([i, j]);
        const k = aus(P);
        return { d, k, a: wert(RECHNEN.geklammert(d, ...k)), P };
      },
      ({ d, k, a, P }) => {
        const s = RECHNEN.geklammert(d, ...k);
        // Es darf nur eine Klammer geben, die zum Ziel führt
        const gut = P.filter(p => Math.abs(wert(RECHNEN.geklammert(d, ...p)) - a) < 1e-6);
        return /[+−]/.test(d) && /[·:]/.test(d) && sauber(s) && a < 400 && wert(d) != a && gut.length == 1;
      },
    );
    const s = RECHNEN.geklammert(t.d, ...t.k);
    const o = wert(t.d);
    return {
      f: "Setze eine Klammer, damit es stimmt. Tippe dazu die erste und die letzte Zahl an, die in die Klammer kommen.",
      art: "klammer",
      d: t.d,
      k: t.k,
      a: t.a,
      h: `${o > 0 && o % 1 == 0 ? `Ohne Klammer kommt ${o} heraus. ` : ""}Welcher Strich soll vor einem Punkt dran sein?`,
      x: [
        [
          () => true,
          w =>
            `So kommt ${RECHNEN.wert(w) % 1 || RECHNEN.wert(w) < 0 ? "keine natürliche Zahl" : de(RECHNEN.wert(w))} heraus. Gesucht ist ${t.a}.`,
        ],
      ],
      l: zeilen(s).join(" = "),
    };
  };

  TRAINING.neu("klammer-punkt", {
    titel: "Klammer oder nicht?",
    stufen: [baumwahl, () => klammerSetzen(3), () => klammerSetzen(4)],
  });

  /* ---------- 4.6 Vorteilhaft multiplizieren ---------- */
  const PAARE = [
    [2, 50],
    [4, 25],
    [5, 20],
    [2, 5],
    [8, 125],
  ];

  const ersteMal = () => {
    const [a, b] = aus(PAARE);
    const c = bis(
      () => z(3, 39),
      c => c % 2 && c % 5 && c != 1,
    );
    return {
      f: `Du willst <b>${misch([a, c, b]).join(" · ")}</b> im Kopf rechnen. Welche beiden Zahlen nimmst du zuerst?`,
      ...waehle([`${a} und ${b}`, `${a} und ${c}`, `${b} und ${c}`]),
      h: "Such zwei Zahlen, die zusammen eine Stufenzahl ergeben: 10, 100 oder 1000.",
      l: `${a} · ${b} = ${de(a * b)}. Dann ist es leicht: ${de(a * b)} · ${c} = ${de(a * b * c)}.`,
    };
  };

  const geschicktMal = () => {
    const [a, b] = aus(PAARE);
    const c = bis(
      () => z(7, 89),
      c => c % 10 && c != a && c != b,
    );
    const e = a * b * c;
    return {
      f: `Rechne geschickt im Kopf: ${term(
        bis(
          () => misch([a, b, c]),
          L => L[1] == c || L[0] * L[1] != a * b || halb(),
        ).join(" · "),
      )}`,
      a: e,
      h: "Die Reihenfolge darfst du ändern. Welche beiden ergeben 10, 100 oder 1000?",
      x: nahdran(e),
      l: `${a} · ${b} = ${de(a * b)}, und ${de(a * b)} · ${c} = ${de(e)}.`,
    };
  };

  const gesetzMal = () => {
    const [a, b] = aus(PAARE.slice(0, 3));
    const c = z(6, 19);
    const d = z(2, 4);
    const L = aus([
      [0, `${a} · ${c} · ${b} = ${a} · ${b} · ${c}`, "Zwei Faktoren haben den Platz getauscht."],
      [
        1,
        `(${c} · ${a}) · ${b} = ${c} · (${a} · ${b})`,
        "Die Reihenfolge ist gleich geblieben, nur die Klammer steht woanders.",
      ],
      [
        2,
        `(${8 * d} : 4) : 2 = ${8 * d} : (4 : 2)`,
        `Links kommt ${d} heraus, rechts ${4 * d}. Beim Dividieren darf man Klammern nicht verschieben.`,
      ],
      [2, `${c * d} : ${d} = ${d} : ${c * d}`, "Beim Dividieren darf man die Zahlen nicht vertauschen."],
    ]);
    const w = ["Kommutativgesetz", "Assoziativgesetz", "Das stimmt gar nicht."];
    return {
      f: `${term(L[1])}<br>Welches Gesetz steckt dahinter?`,
      w,
      a: L[0],
      h: "Kommutativ heißt vertauschen, assoziativ heißt verbinden. Und achte auf das Rechenzeichen!",
      l: L[2],
    };
  };

  const zerlege = () => {
    const [p, q] = aus([
      [25, 4],
      [25, 4],
      [50, 2],
      [125, 8],
      [5, 2],
      [15, 2],
      [35, 2],
    ]);
    const k = bis(
      () => z(3, 12),
      k => k % 10,
    );
    const n = q * k;
    const e = p * n;
    return {
      f: `Rechne geschickt im Kopf: ${term(halb() ? `${n} · ${p}` : `${p} · ${n}`)}`,
      a: e,
      h: `Zerlege die ${n}: ${n} = ${q} · ${k}. Dann hat die ${p} einen Partner.`,
      x: [[p * q, `Das ist erst ${q} · ${p}. Es fehlt noch mal ${k}.`], ...nahdran(e)],
      l: `${n} · ${p} = ${k} · ${q} · ${p} = ${k} · ${p * q} = ${de(e)}`,
    };
  };

  TRAINING.neu("freunde-mal", {
    titel: "Passende Partner",
    stufen: [
      ersteMal,
      () => (Math.random() < 0.3 ? gesetzMal() : geschicktMal()),
      () => {
        if (Math.random() < 0.65) return zerlege();
        const [P, Q] = misch(PAARE.slice(0, 4));
        const k = z(3, 9);
        const e = P[0] * P[1] * Q[0] * Q[1] * k;
        return {
          f: `Rechne geschickt im Kopf: ${term(misch([...P, ...Q, k]).join(" · "))}`,
          a: e,
          h: "Hier stecken zwei Paare drin. Jedes ergibt eine Stufenzahl.",
          x: nahdran(e),
          l: `${P.join(" · ")} = ${P[0] * P[1]} und ${Q.join(" · ")} = ${Q[0] * Q[1]}, mal ${k}: ${de(e)}.`,
        };
      },
    ],
  });

  /* ---------- 4.7 Distributivgesetz ---------- */
  const gleichwertig = () => {
    const [a, b, c] = bis(
      () => [z(3, 9), z(2, 9) * 10, z(2, 9)],
      ([a, b, c]) => a != c,
    );
    if (halb()) {
      const op = aus(["+", "−"]);
      return {
        f: `Welcher Ausdruck hat denselben Wert wie ${term(`${a} · (${b} ${op} ${c})`)}?`,
        ...waehle(
          [`${a} · ${b} ${op} ${a} · ${c}`, `${a} · ${b} ${op} ${c}`, `${a} + ${b} ${op} ${a} + ${c}`],
          {
            x: [
              [1, `Die ${a} gehört zu beiden Zahlen in der Klammer.`],
              [2, "Aus mal wird nicht plus. Jede Zahl in der Klammer wird malgenommen."],
            ],
          },
        ),
        h: `Denk an ${a} Reihen mit je ${b} ${op} ${c} Kokosnüssen. Was steht dann insgesamt da?`,
        l: `Beide Zahlen werden mit ${a} malgenommen: ${a * b} ${op} ${a * c} = ${op == "+" ? a * (b + c) : a * (b - c)}.`,
      };
    }
    const [p, q] = bis(
      () => [z(3, 9), z(3, 9)],
      ([p, q]) => p != q && p != a && q != a,
    );
    return {
      f: `Welcher Ausdruck hat denselben Wert wie ${term(`${a} · ${p} + ${a} · ${q}`)}?`,
      ...waehle([`${a} · (${p} + ${q})`, `${a} · ${p} + ${q}`, `(${a} + ${a}) · ${p} · ${q}`], {
        x: [[1, `Auch die ${q} wird mit ${a} malgenommen.`]],
      }),
      h: `Die ${a} kommt zweimal vor. Man kann sie einmal vor eine Klammer schreiben.`,
      l: `${a} · ${p + q} = ${a * (p + q)}, und ${a * p} + ${a * q} = ${a * (p + q)}.`,
    };
  };

  const trick = () => {
    const a = z(3, 9);
    const h = aus([1, 1, 1, 2, 3]) * 100;
    const k = z(1, 4);
    const plus = halb();
    const n = plus ? h + k : h - k;
    return aus([
      () => ({
        f: `Rechne geschickt im Kopf: ${term(`${a} · ${n}`)}`,
        a: a * n,
        h: `${n} ist fast ${h}. Rechne ${a} · ${h} und gleiche dann aus.`,
        x: [
          [
            a * h + (plus ? k : -k),
            `Der Unterschied ${k} kommt ${a}-mal vor, in jeder Reihe einmal. Du hast ihn nur einmal ${plus ? "addiert" : "abgezogen"}.`,
          ],
          [
            a * h + (plus ? -1 : 1) * a * k,
            `Ist ${n} größer oder kleiner als ${h}? Danach weißt du, ob etwas dazukommt oder weggeht.`,
          ],
        ],
        l: `${a} · ${h} ${plus ? "+" : "−"} ${a} · ${k} = ${a * h} ${plus ? "+" : "−"} ${a * k} = ${a * n}`,
      }),
      () => {
        const d = z(3, 9);
        const [p, q] = [z(2, 9) * 10, z(2, 9)];
        const c = d * (p + q);
        return {
          f: `Rechne geschickt im Kopf: ${term(`${c} : ${d}`)}`,
          a: p + q,
          h: `Zerlege ${c} in ${d * p} + ${d * q}. Beide Teile kannst du leicht durch ${d} teilen.`,
          x: [[p, `Das ist erst ${d * p} : ${d}. Der Rest von ${c} will auch geteilt werden.`]],
          l: `${d * p} : ${d} + ${d * q} : ${d} = ${p} + ${q} = ${p + q}`,
        };
      },
    ])();
  };

  const ausklammern = () => {
    const d = aus([10, 10, 20, 100]);
    const a = z(6, 29);
    return aus([
      () => {
        const p = z(2, d - 2);
        return {
          f: `Rechne geschickt im Kopf: ${term(`${a} · ${p} + ${a} · ${d - p}`)}`,
          a: a * d,
          h: `Die ${a} kommt zweimal vor. Wie viele ${a}er sind es zusammen?`,
          l: `${a} · (${p} + ${d - p}) = ${a} · ${d} = ${de(a * d)}`,
        };
      },
      () => {
        const p = z(3, 89);
        return {
          f: `Rechne geschickt im Kopf: ${term(`${a} · ${p + d} − ${a} · ${p}`)}`,
          a: a * d,
          h: `Die ${a} kommt zweimal vor. Wie viele ${a}er bleiben übrig?`,
          l: `${a} · (${p + d} − ${p}) = ${a} · ${d} = ${de(a * d)}`,
        };
      },
      () => {
        const t = z(6, 17);
        const s = aus([5, 10, 10, 20]);
        const p = z(2, s - 2);
        return {
          f: `Rechne geschickt im Kopf: ${term(`${t * p} : ${t} + ${t * (s - p)} : ${t}`)}`,
          a: s,
          h: `Beide werden durch ${t} geteilt. Zähle sie vorher zusammen.`,
          l: `(${t * p} + ${t * (s - p)}) : ${t} = ${t * s} : ${t} = ${s}`,
        };
      },
      () => {
        const [x, p, q] = bis(
          () => [z(12, 45), z(1, 5) * 10, z(2, 9)],
          ([x]) => x % 10,
        );
        return {
          f: `Welche Zahl gehört in das Kästchen? ${term(`${x} · ${p + q} = ${x} · ${p} + ${x} · ${LEER}`)}`,
          a: q,
          h: `Die ${p + q} wurde zerlegt. In welche zwei Zahlen?`,
          x: [[x * q, `So viel kommt dabei heraus. Gefragt ist nur, womit die ${x} malgenommen wird.`]],
          l: `${p + q} = ${p} + ${q}`,
        };
      },
    ])();
  };

  TRAINING.neu("verteilen", {
    titel: "Mit und ohne Klammer",
    stufen: [gleichwertig, trick, ausklammern],
  });

  /* ---------- 4.7 Malkreuz ---------- */
  const zer = n => [n - (n % 10), n % 10];
  const MK =
    "Zerlege beide Zahlen in Zehner und Einer. In jedes Feld kommt das Produkt aus der Zahl oben und der Zahl links.";

  TRAINING.neu("malkreuz", {
    titel: "Malkreuz",
    stufen: [
      () => {
        const [a, b] = bis(
          () => [z(13, 98), z(3, 9)],
          ([a]) => a % 10,
        );
        return {
          f: `Berechne ${term(`${a} · ${b}`)} mit dem Malkreuz.`,
          art: "kreuz",
          kx: zer(a),
          ky: [b],
          offen: ["1,1", "1,2", "1,3"],
          a: a * b,
          h: `Zuerst ${b} · ${zer(a)[0]}, dann ${b} · ${a % 10}. Rechts kommt beides zusammen.`,
          l: `${zer(a)[0] * b} + ${(a % 10) * b} = ${a * b}`,
        };
      },
      () => {
        const [a, b] = bis(
          () => [z(13, 69), z(12, 49)],
          ([a, b]) => a % 10 && b % 10,
        );
        return {
          f: `Berechne ${term(`${a} · ${b}`)} mit dem Malkreuz.`,
          art: "kreuz",
          kx: zer(a),
          ky: zer(b),
          offen: ["1,1", "1,2", "1,3", "2,1", "2,2", "2,3", "3,3"],
          a: a * b,
          h: MK,
          l: `${a} · ${zer(b)[0]} = ${a * zer(b)[0]} und ${a} · ${b % 10} = ${a * (b % 10)}, zusammen ${de(a * b)}.`,
        };
      },
      () => {
        const [a, b] = bis(
          () => [z(13, 69), z(12, 49)],
          ([a, b]) => a % 10 > 1 && b % 10 > 1,
        );
        // Ein Randfeld ist gegeben, daraus folgen die anderen
        return {
          f: "Hier fehlen Zahlen am Rand. Welche Malaufgabe steckt dahinter?",
          art: "kreuz",
          kx: zer(a),
          ky: zer(b),
          offen: aus([
            ["0,2", "1,0", "2,0", "2,2", "3,3"],
            ["0,1", "1,0", "2,0", "2,1", "3,3"],
            ["0,1", "0,2", "2,0", "2,2", "3,3"],
          ]),
          a: a * b,
          h: "Such ein Feld, bei dem du das Produkt und eine Zahl am Rand kennst. Dann hilft Dividieren.",
          l: `${a} · ${b} = ${de(a * b)}`,
        };
      },
    ],
  });

  /* ---------- 4.8 Texte und Sachaufgaben ---------- */
  const AUFTRAG = [
    (a, b, c) => [
      `Multipliziere die Summe aus ${a} und ${b} mit ${c}.`,
      `(${a} + ${b}) · ${c}`,
      `${a} + ${b} · ${c}`,
      `${a} · ${b} + ${c}`,
    ],
    (a, b, c) => [
      `Addiere zu ${a} das Produkt aus ${b} und ${c}.`,
      `${a} + ${b} · ${c}`,
      `(${a} + ${b}) · ${c}`,
      `${a} · ${b} + ${c}`,
    ],
    (a, b, c) => [
      `Multipliziere die Differenz aus ${a + b} und ${b} mit ${c}.`,
      `(${a + b} − ${b}) · ${c}`,
      `${a + b} − ${b} · ${c}`,
      `${a + b} · ${c} − ${b}`,
    ],
    (a, b, c) => [
      `Dividiere die Summe aus ${a * c} und ${b * c} durch ${c}.`,
      `(${a * c} + ${b * c}) : ${c}`,
      `${a * c} + ${b * c} : ${c}`,
      `${a * c} : ${c} + ${b * c}`,
    ],
    (a, b, c) => [
      `Subtrahiere vom Produkt aus ${a} und ${b} die Zahl ${c}.`,
      `${a} · ${b} − ${c}`,
      `${a} · (${b} − ${c})`,
      `${c} − ${a} · ${b}`,
    ],
    (a, b, c) => [
      `Subtrahiere von ${a * b + c} den Quotienten aus ${b * c} und ${c}.`,
      `${a * b + c} − ${b * c} : ${c}`,
      `(${a * b + c} − ${b * c}) : ${c}`,
      `${b * c} : ${c} − ${a * b + c}`,
    ],
  ];
  const auftragspaar = () =>
    bis(
      () => aus(AUFTRAG)(z(4, 15), z(3, 9), z(2, 9)),
      ([, r, ...F]) => sauber(r) && F.every(f => f != r && wert(f) != wert(r)) && verschieden(F),
    );

  // Was kommt zuerst, und braucht es eine Klammer? Und was kommt zuletzt?
  const warum = r =>
    r.includes("(")
      ? `Die ${/\([^)]*\+/.test(r) ? "Summe" : "Differenz"} kommt zuerst, also in die Klammer: ${term(r)}`
      : `${r.includes("·") ? "Das Produkt" : "Der Quotient"} kommt zuerst. Punkt vor Strich, das geht ohne Klammer: ${term(r)}`;
  const zuletzt = r =>
    r.includes(") ·")
      ? "multipliziert"
      : r.includes(") :")
        ? "dividiert"
        : r.includes("+")
          ? "addiert"
          : "subtrahiert";

  TRAINING.neu("text-punkt", {
    titel: "Vom Text zur Rechnung",
    stufen: [
      () => {
        const [f, ...L] = auftragspaar();
        return {
          f: `${f} Welcher Rechenausdruck passt dazu?`,
          ...waehle(L),
          h: "Unterstreiche die Fachwörter. Das erste Wort sagt, was du ganz am Ende rechnest.",
          l: warum(L[0]),
        };
      },
      () => {
        const [f, r] = auftragspaar();
        // Dieselben Zahlen in anderen Sätzen
        const Z = r.match(/\d+/g);
        const tausch = s => {
          let i = 0;
          return s.replace(/\d+/g, () => Z[i++ % 3]);
        };
        const [p, q] = bis(
          () => [auftragspaar(), auftragspaar()],
          ([p, q]) =>
            verschieden([f, p[0], q[0]].map(s => s.replace(/\d+/g, ""))) &&
            verschieden([r, tausch(p[1]), tausch(q[1])].map(wert)),
        );
        return {
          f: `Welcher Text passt zu ${term(r)}?`,
          ...waehle([f, tausch(p[0]), tausch(q[0])]),
          h: "Was wird zuletzt gerechnet? Damit fängt der Satz an.",
          l: `Zuletzt wird ${zuletzt(r)}, damit fängt der Satz an: ${f}`,
        };
      },
      () => {
        const [f, r] = auftragspaar();
        const S = zeilen(r);
        const e = wert(r);
        const links = vonLinks(r.replace(/[()]/g, ""));
        return {
          f: `Schreib den Rechenausdruck auf und berechne ihn: ${f}`,
          a: e,
          h: "Unterstreiche die Fachwörter und lies den Satz ohne Zahlen: Womit fängt er an, was kommt dazu oder weg?",
          x:
            links != e && links > 0 && links % 1 == 0
              ? [[links, "Denk an Klammern und an Punkt vor Strich."]]
              : [],
          l: S.join(" = "),
        };
      },
    ],
  });

  const sachen = [
    // ein Schritt
    [
      () => {
        const [a, b] = [z(6, 15), z(4, 9)];
        return [
          `Auf ${b} Booten sitzen je ${a} Taucher. Wie viele sind das zusammen?`,
          a * b,
          "",
          [[a + b, "Je Boot sind es gleich viele. Was rechnest du dann?"]],
          `${b} · ${a} = ${a * b}`,
          "Auf jedem Boot sitzen gleich viele.",
        ];
      },
      () => {
        const [q, d] = [z(6, 15), z(4, 9)];
        return [
          `${q * d} Kokosnüsse werden gerecht auf ${d} Körbe verteilt. Wie viele kommen in jeden?`,
          q,
          "",
          [[q * d - d, "Verteilen heißt teilen, nicht abziehen."]],
          `${q * d} : ${d} = ${q}`,
          "Gerecht verteilen: Welche Rechenart ist das?",
        ];
      },
      () => {
        const [a, b] = [z(6, 15), z(4, 9)];
        return [
          `Eine Schwimmbrille kostet ${a} €. Wie viel kosten ${b} davon?`,
          a * b,
          "€",
          [[a + b, "Jede Brille kostet gleich viel. Was rechnest du dann?"]],
          `${b} · ${a} = ${a * b}`,
          "Jede Brille kostet gleich viel.",
        ];
      },
      () => {
        const [q, d] = [z(7, 18), z(4, 9)];
        return [
          `${d} Freunde zahlen zusammen ${q * d} € für eine Bootsfahrt, jeder gleich viel. Was zahlt jeder?`,
          q,
          "€",
          [[q * d - d, "Jeder zahlt gleich viel. Was rechnest du dann?"]],
          `${q * d} : ${d} = ${q}`,
          "Jeder zahlt gleich viel: Welche Rechenart ist das?",
        ];
      },
      () => {
        const [a, k] = [z(12, 24), z(3, 6)];
        return [
          `Die „Plusminus“ ist ${a} m lang, die große Fähre ${["dreimal", "viermal", "fünfmal", "sechsmal"][k - 3]} so lang. Wie lang ist die Fähre?`,
          a * k,
          "m",
          [[a + k, `${k}-mal so lang heißt nicht ${k} m länger.`]],
          `${k} · ${a} = ${a * k}`,
          "Leg in Gedanken mehrere Kutter hintereinander.",
        ];
      },
      () => {
        const [a, d] = [z(140, 420), z(20, 95)];
        return [
          `Am Vormittag tauchen ${a} Gäste, am Nachmittag ${d} weniger. Wie viele sind es am Nachmittag?`,
          a - d,
          "",
          [[a + d, "Weniger heißt: Es geht etwas weg."]],
          `${a} − ${d} = ${a - d}`,
          "Am Nachmittag sind es weniger. Hat das etwas mit mal oder geteilt zu tun?",
        ];
      },
    ],
    // zwei Schritte
    [
      () => {
        const [n, p, g] = bis(
          () => [z(3, 9), z(6, 15), aus([50, 100, 200])],
          ([n, p, g]) => g - n * p > 4 && g - n * p < 100,
        );
        return [
          `Ham Ster kauft ${n} Ananas zu je ${p} €. Er zahlt mit ${g} €. Wie viel bekommt er zurück?`,
          g - n * p,
          "€",
          [[n * p, "So viel kostet alles. Gefragt ist das Rückgeld."]],
          `${n} · ${p} = ${n * p}, und ${g} − ${n * p} = ${g - n * p}.`,
          "Rechne zuerst aus, was alles zusammen kostet.",
        ];
      },
      () => {
        const [a, b, d] = [z(5, 12), z(4, 9), z(12, 60)];
        return [
          `${a} Kisten mit je ${b} Flossen stehen an Bord, dazu liegen ${d} Flossen lose herum. Wie viele sind es zusammen?`,
          a * b + d,
          "",
          [
            [(a + d) * b, "Nur in den Kisten sind je " + b + " Flossen."],
            [a * b, "Die losen Flossen fehlen noch."],
          ],
          `${a} · ${b} + ${d} = ${a * b} + ${d} = ${a * b + d}`,
          "Wie viele Flossen sind in den Kisten? Dann kommen die losen dazu.",
        ];
      },
      () => {
        const [q, d, r] = [z(6, 15), z(4, 9), z(10, 60)];
        return [
          `Von ${q * d + r} Kokosnüssen sind ${r} verdorben. Der Rest wird gerecht auf ${d} Boote verteilt. Wie viele bekommt jedes?`,
          q,
          "",
          [[q * d, "So viele sind noch gut. Sie werden jetzt verteilt."]],
          `${q * d + r} − ${r} = ${q * d}, und ${q * d} : ${d} = ${q}.`,
          "Was passiert zuerst, was danach?",
        ];
      },
      () => {
        const [a, b, c] = [z(11, 29), z(3, 9), z(2, 6)];
        return [
          `In einer Jugendherberge gibt es ${a} Zimmer mit ${b} Betten und ${c} Zimmer mit 10 Betten. Wie viele Betten sind das?`,
          a * b + c * 10,
          "",
          [[a * b, "Die Zimmer mit 10 Betten fehlen noch."]],
          `${a} · ${b} + ${c} · 10 = ${a * b} + ${c * 10} = ${a * b + c * 10}`,
          "Rechne jede Sorte Zimmer für sich aus.",
        ];
      },
      () => {
        const [e, k, p] = [z(8, 15), z(4, 7), z(3, 6)];
        return [
          `Ein Schnorchelkurs kostet ${e} € für Erwachsene und ${k} € für Kinder. Was zahlt eine Gruppe aus 2 Erwachsenen und ${p} Kindern?`,
          2 * e + p * k,
          "€",
          [[e + k, "Das wären nur ein Erwachsener und ein Kind."]],
          `2 · ${e} + ${p} · ${k} = ${2 * e} + ${p * k} = ${2 * e + p * k}`,
          "Was zahlen die Erwachsenen, was die Kinder?",
        ];
      },
    ],
    // drei Schritte oder Angaben, die man nicht braucht
    [
      () => {
        const [n, k, t] = [z(18, 29), z(6, 12), z(3, 9)];
        const ges = n * k + n * t;
        return [
          `Eine Klasse mit ${n} Kindern fährt ans Meer. Die Fahrt kostet je Kind ${k} €, das Essen je Kind ${t} €. Wie viel muss die Lehrerin für alle bezahlen?`,
          ges,
          "€",
          [
            [n * k, "Das ist nur die Fahrt."],
            [n * k + t, "Auch das Essen kostet für jedes Kind."],
          ],
          `${n} · (${k} + ${t}) = ${n} · ${k + t} = ${ges}`,
          "Was kostet es für ein Kind? Dann für alle.",
        ];
      },
      () => {
        const [v, h, z0] = [z(9, 16), z(3, 7), z(2, 5)];
        return [
          `Die „Plusminus“ fährt ${v} km in einer Stunde. Sie legt um 8 Uhr ab, fährt ${h} Stunden und hat ${z0} Leute an Bord. Wie weit kommt sie?`,
          v * h,
          "km",
          [
            [v * h * z0, "Wie viele Leute mitfahren, ändert den Weg nicht."],
            [v + h, "In jeder Stunde kommen gleich viele Kilometer dazu."],
          ],
          `${h} · ${v} = ${v * h}. Uhrzeit und Leute braucht man nicht.`,
          "Nicht alle Zahlen im Text brauchst du.",
        ];
      },
      () => {
        const [p, n, d] = bis(
          () => [z(4, 9), z(12, 30), z(3, 8)],
          ([p, n, d]) => (p * n) % d == 0 && d != p,
        );
        return [
          `Deka hat ${p} Armbänder mit je ${n} Muscheln. Sie löst alle auf und fädelt daraus ${d} Ketten, alle mit gleich vielen Muscheln. Wie viele kommen auf jede Kette?`,
          (p * n) / d,
          "",
          [[p * n, "So viele Muscheln sind es insgesamt. Jetzt noch verteilen."]],
          `${p} · ${n} = ${p * n}, und ${p * n} : ${d} = ${(p * n) / d}.`,
          "Wie viele Muscheln sind es insgesamt?",
        ];
      },
      () => {
        const [w, a, b] = [z(4, 9), z(25, 60), z(6, 18)];
        const r = z(20, 90);
        const ges = w * a - b * w + r;
        return [
          `Ham Ster bekommt jede Woche ${a} € und gibt jede Woche ${b} € aus. Am Anfang hatte er ${r} €. Wie viel hat er nach ${w} Wochen?`,
          ges,
          "€",
          [
            [w * (a - b), "Da fehlt noch, was er am Anfang hatte."],
            [w * a + r, "Er gibt jede Woche auch etwas aus."],
          ],
          `${r} + ${w} · (${a} − ${b}) = ${r} + ${w * (a - b)} = ${ges}`,
          "Wie viel bleibt ihm in einer Woche übrig?",
        ];
      },
      () => {
        const [r, s, f] = [z(12, 24), z(14, 30), z(25, 90)];
        return [
          `Auf der Fähre gibt es ${r} Reihen mit je ${s} Sitzen. ${f} Sitze sind frei. Wie viele Leute sitzen auf der Fähre?`,
          r * s - f,
          "",
          [
            [r * s, "So viele Sitze gibt es. Nicht alle sind besetzt."],
            [r * s + f, "Freie Sitze kommen nicht dazu, sie fallen weg."],
          ],
          `${r} · ${s} − ${f} = ${r * s} − ${f} = ${r * s - f}`,
          "Wie viele Sitze gibt es überhaupt?",
        ];
      },
    ],
  ];

  TRAINING.neu("sach-punkt", {
    titel: "Sachaufgaben",
    stufen: sachen.map(L => () => {
      const [f, a, e, x, l, h] = bis(
        () => aus(L)(),
        ([, a, , x]) => x.every(([n]) => n != a),
      );
      return { f, a, e, h, x, l };
    }),
  });
}

/* Übungen für Klasse 8 II/III, „Terme und Gleichungen“, dritter Teil: lineare Gleichungen, Zahlenrätsel und Sachaufgaben.
   Die Felder gleichung und wert stehen in gleichung-felder.js. Steckt hinter einem Text eine Gleichung, steht sie in gl, dann kann
   tests/mathe-terme.js sie nachrechnen. */
{
  const { z, aus, misch, bis } = MZ;
  const { neu } = TRAINING;
  const { reihe, betrag } = TERM;
  const { html, loesung } = GLEICHUNG;
  const de = n =>
    String(Math.round(n * 1000) / 1000)
      .replace(".", ",")
      .replace("-", "−");
  const nn = (a, b) =>
    bis(
      () => z(a, b),
      n => n,
    );
  const gross = s => `<p class="mt-gross">${TERM.html(s)}</p>`;
  const lin = (a, b) =>
    reihe([
      [a, "x"],
      [b, ""],
    ]);
  // 12 − 3x statt −3x + 12
  const seite = (a, b) =>
    a < 0 && b > 0
      ? reihe([
          [b, ""],
          [a, "x"],
        ])
      : lin(a, b);
  const kl = b => `(x ${b < 0 ? "−" : "+"} ${Math.abs(b)})`; // (x − 3)
  const plus = n => `${n < 0 ? "−" : "+"} ${de(Math.abs(n))}`;
  const wahl = (richtig, falsch, n = 3) => {
    const w = misch([richtig, ...[...new Set(falsch.filter(x => x != richtig))].slice(0, n)]);
    return { w: w.map(TERM.html), a: w.indexOf(richtig) };
  };

  /* ---------- Wiederholung aus Klasse 7 ---------- */
  const einfache = (s, a, h, l = loesung(s)) => ({
    f: "Löse die Gleichung.",
    b: gross(s),
    art: "wert",
    vorne: "x =",
    a,
    h,
    l,
  });
  neu("t8-einfach", {
    titel: "Gleichungen aus Klasse 7",
    stufen: [
      () => {
        const [x, n] = [z(2, 12), z(2, 12)];
        return aus([
          () => einfache(`x + ${n} = ${x + n}`, x, `Rechne auf beiden Seiten − ${n}.`),
          () => einfache(`x − ${n} = ${x}`, x + n, `Rechne auf beiden Seiten + ${n}.`),
          () => einfache(`${n}x = ${n * x}`, x, `Teile beide Seiten durch ${n}.`),
          () =>
            einfache(
              `x : ${n} = ${x}`,
              x * n,
              `Multipliziere beide Seiten mit ${n}.`,
              html([
                [`x : ${n}`, String(x), `· ${n}`],
                ["x", String(x * n), ""],
              ]),
            ),
        ])();
      },
      () => {
        const [a, b, x] = [aus([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -4, -5]), nn(-15, 15), nn(-9, 9)];
        return einfache(
          `${seite(a, b)} = ${de(a * x + b)}`,
          x,
          `Nimm zuerst die ${Math.abs(b)} weg: Rechne auf beiden Seiten ${plus(-b)}. Danach teilst du durch ${a < 0 ? `(−${-a})` : a}.`,
        );
      },
      () =>
        aus([
          () => {
            const [a, b, x] = [aus([0.5, 1.5, 2.5, 0.2, 0.4]), nn(-9, 9), nn(-6, 6) * 2];
            const t = `${de(a)}x ${plus(b)}`;
            return einfache(
              `${t} = ${de(a * x + b)}`,
              x,
              `Rechne zuerst ${plus(-b)}. Dann teilst du durch ${de(a)}.`,
            );
          },
          () => {
            const [a, b, x] = [z(2, 6), nn(-9, 9), nn(-9, 9)];
            return einfache(
              `${a}${kl(b)} = ${de(a * (x + b))}`,
              x,
              `Multipliziere zuerst die Klammer aus. Oder teile gleich beide Seiten durch ${a}.`,
            );
          },
          () => {
            const [a, b, c, x] = bis(
              () => [z(2, 9), nn(-12, 12), -z(1, 8), nn(-9, 9)],
              ([a, , c]) => a + c > 1,
            );
            return einfache(
              `${reihe([
                [a, "x"],
                [b, ""],
                [c, "x"],
              ])} = ${de((a + c) * x + b)}`,
              x,
              `Fass links zuerst zusammen: ${a}x und ${betrag(c, "x")}.`,
            );
          },
        ])(),
    ],
  });

  /* ---------- 3.14 Variable auf beiden Seiten ---------- */
  const gleichung = (s, h, o = {}) => ({
    f: "Löse die Gleichung, Zeile für Zeile.",
    art: "gleichung",
    s,
    h,
    l: loesung(s, o.mitte),
    ...o,
  });
  neu("t8-gleichung", {
    titel: "Variable auf beiden Seiten",
    ziel: 3,
    stufen: [
      () => {
        const [a, c, b, x] = bis(
          () => [z(3, 9), z(1, 7), z(0, 12), z(2, 9)],
          ([a, c]) => a > c,
        );
        return gleichung(
          `${lin(a, b)} = ${lin(c, (a - c) * x + b)}`,
          `Bring zuerst alle x auf eine Seite: Rechne links und rechts − ${betrag(c, "x")}.`,
          { leicht: true },
        );
      },
      () => {
        const [a, c, b, x] = bis(
          () => [nn(-7, 9), nn(-9, 9), nn(-20, 20), nn(-9, 9)],
          ([a, c, b, x]) => a != c && Math.abs(a - c) < 13 && Math.abs((a - c) * x + b) < 60,
        );
        const d = (a - c) * x + b;
        const t = nn(1, 4);
        // Auf einer Seite muss man vorher zusammenfassen
        const l = aus([
          () => lin(a, b),
          () =>
            reihe([
              [a + t, "x"],
              [b, ""],
              [-t, "x"],
            ]),
        ])();
        return gleichung(
          `${l} = ${seite(c, d)}`,
          /x.*x/.test(l)
            ? "Fass links zuerst die Glieder mit x zusammen."
            : a < c
              ? "Rechts ist die Zahl vor x größer. Tausch die Seiten, dann bleibt alles positiv."
              : `Bring die x auf eine Seite: Rechne links und rechts ${c < 0 ? "+" : "−"} ${betrag(c, "x")}.`,
          { leicht: true },
        );
      },
      () =>
        aus([
          // x² fällt weg
          () => {
            const [k, a, c, x, b] = bis(
              () => [z(1, 5), z(-9, 9), nn(-9, 9), nn(-9, 9), z(-9, 9)],
              ([, a, c, x, b]) => a != c && a && (a - c) * x + b && Math.abs((a - c) * x + b) < 60,
            );
            const q = L => reihe([[k, "x²"], ...L]);
            return gleichung(
              `${q([
                [a, "x"],
                [b, ""],
              ])} = ${q([
                [c, "x"],
                [(a - c) * x + b, ""],
              ])}`,
              `${betrag(k, "x²")} steht auf beiden Seiten. Nimm es zuerst weg.`,
            );
          },
          // mit Kommazahlen
          () => {
            const [a, c, b, x] = bis(
              () => [z(1, 9) / 2, z(1, 9) / 2, nn(-9, 9), nn(-8, 8)],
              ([a, c, b, x]) => a > c && (a % 1 || c % 1) && Number.isInteger((a - c) * x),
            );
            return gleichung(
              `${lin(a, b)} = ${lin(c, (a - c) * x + b)}`,
              `Rechne wie mit ganzen Zahlen: zuerst − ${betrag(c, "x")}.`,
            );
          },
          // keine oder jede Zahl
          () => {
            const [a, t, b] = [z(3, 9), z(1, 2), nn(-9, 9)];
            const d = aus([
              b,
              bis(
                () => nn(-9, 9),
                n => n != b,
              ),
            ]);
            return gleichung(
              `${reihe([
                [a - t, "x"],
                [b, ""],
                [t, "x"],
              ])} = ${reihe([
                [d, ""],
                [a, "x"],
              ])}`,
              "Fass zuerst zusammen. Was passiert, wenn du auf beiden Seiten alle x wegnimmst?",
            );
          },
        ])(),
    ],
  });

  /* ---------- 3.14 Eine Lösung, keine oder alle? ---------- */
  const MENGEN = ["genau eine Zahl", "keine Zahl", "jede Zahl"];
  const warum = [
    "Die Zahlen vor x sind verschieden. Dann bleibt x übrig, und es gibt genau eine Lösung.",
    "Nimmt man auf beiden Seiten alle x weg, bleibt etwas Falsches übrig.",
    "Links und rechts steht dasselbe. Jede Zahl ist Lösung.",
  ];
  const welche = (s, a) => ({
    f: "Für welche Zahlen stimmt die Gleichung?",
    b: gross(s),
    w: MENGEN,
    kurz: true,
    a,
    h: "Vergleiche zuerst die Zahlen vor x auf beiden Seiten, danach die Zahlen ohne x.",
    l: `${warum[a]} ${loesung(s)}`,
  });
  neu("t8-menge", {
    titel: "Eine, keine oder jede?",
    stufen: [
      () => {
        const [a, b, art] = [z(2, 9), nn(-9, 9), z(0, 2)];
        const c = bis(
          () => z(2, 9),
          n => n != a,
        );
        const d = bis(
          () => nn(-9, 9),
          n => n != b,
        );
        const rechts = [() => lin(c, aus([b, b + (a - c) * nn(-5, 5)])), () => lin(a, d), () => lin(a, b)][
          art
        ]();
        const um = b > 0 && art == 2;
        return welche(`${um ? `${b} + ${a}x` : lin(a, b)} = ${rechts}`, art);
      },
      () => {
        const [a, b, art] = [z(2, 6), nn(-6, 6), z(0, 2)];
        const r = [
          () => lin(a + aus([-1, 1]), a * b),
          () => lin(a, aus([b, a + b, -a * b])),
          () => lin(a, a * b),
        ][art]();
        const s = `${a}${kl(b)} = ${r}`;
        // Der Zufall darf aus „keine“ kein „jede“ machen
        return welche(s, { eine: 0, keine: 1, alle: 2 }[TERM.gl(s).art]);
      },
      () =>
        aus([
          () => {
            const [a, b] = [z(2, 7), nn(-7, 7)];
            return {
              f: "Welche Zahl gehört in das Kästchen, damit jede Zahl für x stimmt?",
              b: gross(`${a}${kl(b)} = ${a}x ${b < 0 ? "−" : "+"} ▢`),
              art: "wert",
              a: a * Math.abs(b),
              h: "Links und rechts muss dasselbe stehen. Multipliziere die Klammer aus.",
              l: `${a}${kl(b)} = ${lin(a, a * b)}`,
            };
          },
          () => {
            const [a, t, b, d] = bis(
              () => [z(2, 9), z(1, 6), nn(-9, 9), nn(-9, 9)],
              ([, , b, d]) => b != d,
            );
            return {
              f: "Welche Zahl gehört in das Kästchen, damit die Gleichung keine Lösung hat?",
              b: gross(`▢x ${plus(b)} = ${a}x + ${betrag(t, "x")} ${plus(d)}`),
              art: "wert",
              a: a + t,
              h: "Rechts sind es zusammen wie viele x? Links müssen es genauso viele sein.",
              l: `${a}x + ${betrag(t, "x")} = ${a + t}x. Nimmt man auf beiden Seiten ${a + t}x weg, bleibt ${de(b)} = ${de(d)}, und das ist falsch.`,
            };
          },
        ])(),
    ],
  });

  /* ---------- 3.15 Gleichungen mit Klammern ---------- */
  neu("t8-glklammer", {
    titel: "Gleichungen mit Klammern",
    ziel: 3,
    stufen: [
      () =>
        aus([
          () => {
            const [a, b, c, x] = bis(
              () => [z(2, 6), nn(-8, 8), nn(-5, 9), nn(-8, 8)],
              ([a, , c]) => a != c,
            );
            return gleichung(
              `${a}${kl(b)} = ${seite(c, a * (x + b) - c * x)}`,
              `Löse zuerst die Klammer auf: ${a} · x und ${a} · ${b < 0 ? `(−${-b})` : b}`,
              { leicht: true },
            );
          },
          () => {
            const [a, b, c, x] = bis(
              () => [z(4, 9), z(1, 6), nn(-9, 9), nn(-9, 9)],
              ([a, b]) => a - b > 1,
            );
            return gleichung(
              `${a}x − (${lin(b, c)}) = ${de((a - b) * x - c)}`,
              `Vor der Klammer steht ein Minus. Beim Auflösen dreht sich auch das Zeichen vor der ${Math.abs(c)} um.`,
              { leicht: true },
            );
          },
          () => {
            const [a, b, c, d] = bis(
              () => [z(2, 7), nn(-6, 6), z(2, 7), nn(-6, 6)],
              ([a, b, c, d]) => {
                const x = (c * d - a * b) / (a - c);
                return a != c && x && Number.isInteger(x) && Math.abs(x) < 13;
              },
            );
            return gleichung(
              `${a}${kl(b)} = ${c}${kl(d)}`,
              "Löse zuerst beide Klammern auf. Der Faktor davor gilt für jedes Glied.",
              { leicht: true },
            );
          },
        ])(),
      () =>
        aus([
          () => {
            const [a, b, c, x] = bis(
              () => [nn(-7, 7), nn(-7, 7), nn(-9, 9), nn(-8, 8)],
              ([a, b, c]) => a + b != c && a + b && a != -b,
            );
            const d = (a + b - c) * x + a * b;
            return d && Math.abs(d) < 80
              ? gleichung(
                  `${kl(a)}${kl(b)} = ${reihe([
                    [1, "x²"],
                    [c, "x"],
                    [d, ""],
                  ])}`,
                  "Multipliziere die Klammern aus. Das x² fällt danach auf beiden Seiten weg.",
                  { leicht: true },
                )
              : gleichung(
                  `${kl(a)}${kl(-a)} = x² ${plus(c)}x ${plus(-a * a - c * x)}`.replace(/([+−]) 1x/, "$1 x"),
                  "Links hilft dir die dritte binomische Formel. Danach fällt x² weg.",
                  { leicht: true },
                );
          },
          () => {
            const [a, b, c] = bis(
              () => [nn(-7, 7), nn(-7, 7), nn(-9, 9)],
              ([a, b, c]) => {
                const x = (a * b) / (c - a - b);
                return a + b != c && Number.isInteger(x) && Math.abs(x) < 13;
              },
            );
            return gleichung(
              `${kl(a)}${kl(b)} = x${kl(c)}`,
              "Multipliziere links und rechts aus. Auf beiden Seiten steht dann x².",
              { leicht: true },
            );
          },
        ])(),
      () =>
        aus([
          // (x + a)² = x² + d
          () => {
            const [a, x] = [nn(-8, 8), nn(-7, 7)];
            const d = 2 * a * x + a * a;
            return d
              ? gleichung(
                  `${kl(a)}² = x² ${plus(d)}`,
                  "Nimm die binomische Formel. Vergiss das Glied in der Mitte nicht.",
                )
              : gleichung(`${kl(a)}² = x²`, "Nimm die binomische Formel. Danach fällt x² weg.");
          },
          // (x + a)² = (x + b)(x − b) + d
          () => {
            const [a, b, x] = [nn(-6, 6), z(2, 7), nn(-7, 7)];
            const d = 2 * a * x + a * a + b * b;
            return gleichung(
              `${kl(a)}² = (x + ${b})(x − ${b})${d ? ` ${plus(d)}` : ""}`,
              "Links brauchst du die erste oder zweite, rechts die dritte binomische Formel.",
            );
          },
          // (x + a)² − (x + b)² = d, manchmal ohne Lösung
          () => {
            const [a, b, x] = bis(
              () => [nn(-6, 6), nn(-6, 6), nn(-6, 6)],
              ([a, b]) => a != b,
            );
            const d = 2 * (a - b) * x + a * a - b * b;
            return gleichung(
              `${kl(a)}² − ${kl(b)}² = ${de(d)}`,
              "Lass das Ergebnis der zweiten Formel zuerst in einer Klammer stehen. Davor steht ein Minus.",
              {
                mitte: `${TERM.einfach(kl(a) + "²")} − (${TERM.einfach(kl(b) + "²")}) = ${de(d)}`,
              },
            );
          },
          // (x + a)² = (x + a − c)(x + a + c): nie gleich
          () => {
            const [a, c] = bis(
              () => [nn(-6, 6), z(1, 4)],
              ([a, c]) => Math.abs(a) != c,
            );
            const gut = aus([true, false]);
            return gleichung(
              `${kl(a)}² = ${kl(a - c)}${kl(a + c)}${gut ? ` + ${c * c}` : ""}`,
              "Multipliziere auf beiden Seiten aus und vergleiche.",
            );
          },
        ])(),
    ],
  });

  /* ---------- 3.16 Vom Satz zum Term ---------- */
  const FACH = {
    2: "Doppelte",
    3: "Dreifache",
    4: "Vierfache",
    5: "Fünffache",
    6: "Sechsfache",
    7: "Siebenfache",
    8: "Achtfache",
  };
  const groesser = n => (n < 0 ? "kleineren" : "größeren");
  // [Satzteil, Term, typische Fehler mit Tipp]
  const SAETZE = [
    () => {
      const [a, b] = [z(2, 8), nn(-9, 9)];
      return [
        `das ${FACH[a]} einer Zahl, ${b < 0 ? "vermindert" : "vermehrt"} um ${Math.abs(b)}`,
        lin(a, b),
        [
          [`${a}${kl(b)}`, `Nur die Zahl wird mal ${a} genommen. Die ${Math.abs(b)} kommt erst danach.`],
          [lin(a, -b), "„Vermehrt“ heißt plus, „vermindert“ heißt minus."],
          [lin(b, a), `Das ${FACH[a]} von x ist ${a}x.`],
        ],
      ];
    },
    () => {
      const [a, b] = [z(2, 8), nn(-9, 9)];
      return [
        `das ${FACH[a]} der um ${Math.abs(b)} ${groesser(b)} Zahl`,
        `${a}${kl(b)}`,
        [
          [lin(a, b), `Mal ${a} wird die ganze neue Zahl genommen. Sie braucht eine Klammer.`],
          [`${a}${kl(-b)}`, "„Größer“ heißt plus, „kleiner“ heißt minus."],
          [`x ${plus(a * b)}`, `Auch x wird mal ${a} genommen.`],
        ],
      ];
    },
    () => {
      const [n, a] = [z(10, 30), z(2, 6)];
      return [
        `die Differenz aus ${n} und dem ${FACH[a]}n einer Zahl`,
        `${n} − ${a}x`,
        [
          [`${a}x − ${n}`, `Die Reihenfolge zählt: Zuerst wird ${n} genannt.`],
          [`${a}(${n} − x)`, `Mal ${a} wird nur die Zahl genommen.`],
          [`${n}x − ${a}`, `Das ${FACH[a]} der Zahl ist ${a}x.`],
        ],
      ];
    },
    () => {
      const b = nn(-9, 9);
      return [
        `das Quadrat der um ${Math.abs(b)} ${groesser(b)} Zahl`,
        `${kl(b)}²`,
        [
          [`x² ${plus(b)}`, "Quadriert wird die ganze neue Zahl. Sie braucht eine Klammer."],
          [`x² ${plus(b * b)}`, "Das ist nicht dasselbe. Es fehlt das Glied in der Mitte."],
          [`${kl(-b)}²`, "„Größer“ heißt plus, „kleiner“ heißt minus."],
        ],
      ];
    },
    () => {
      const b = nn(-9, 9);
      return [
        `das Produkt aus einer Zahl und der um ${Math.abs(b)} ${groesser(b)} Zahl`,
        `x${kl(b)}`,
        [
          [`x² ${plus(b)}`, "Auch die zweite Zahl wird ganz mit x multipliziert. Sie braucht eine Klammer."],
          [lin(2, b), "Produkt heißt mal, nicht plus."],
          [`x${kl(-b)}`, "„Größer“ heißt plus, „kleiner“ heißt minus."],
        ],
      ];
    },
    () => {
      const [a, b] = [aus([2, 4, 5]), z(2, 9)];
      const w = { 2: "die Hälfte", 4: "der vierte Teil", 5: "der fünfte Teil" }[a];
      return [
        `${w} einer Zahl, vermehrt um ${b}`,
        `x : ${a} + ${b}`,
        [
          [`(x + ${b}) : ${a}`, `Geteilt wird nur die Zahl, die ${b} kommt erst danach dazu.`],
          [`${a}x + ${b}`, `${w[0].toUpperCase() + w.slice(1)} heißt: geteilt durch ${a}.`],
          [`x : ${a} − ${b}`, "„Vermehrt“ heißt plus."],
        ],
      ];
    },
  ];
  // Zufällig kann ein typischer Fehler stimmen, zum Beispiel 3x + 3 statt 3x + 3
  const einSatz = () => {
    const [s, t, F] = aus(SAETZE)();
    return [s, t, F.filter(([x]) => !TERM.gleich(x, t))];
  };
  // Zwei Hälften eines Satzes: das Vierfache der Zahl, vermehrt um 7
  const teil = (a, b, wer) =>
    `das ${FACH[a]} ${wer} Zahl${b ? `, ${b < 0 ? "vermindert" : "vermehrt"} um ${Math.abs(b)}` : ""}`;
  const satzGleich = (a, b, c, d) =>
    `${teil(a, b, "einer").replace("das", "Das")}${b ? "," : ""} ist genauso groß wie ${teil(c, d, "der")}.`;
  const zahlenDazu = ok =>
    bis(
      () => {
        const [a, c, x, b] = [z(2, 8), z(2, 8), nn(-9, 12), nn(-12, 12)];
        return [a, b, c, (a - c) * x + b, x];
      },
      ([a, b, c, d]) => a != c && d && Math.abs(d) < 31 && ok(a, b, c, d),
    );
  neu("t8-satz", {
    titel: "Vom Satz zum Term",
    stufen: [
      () => {
        const [s, t, F] = einSatz();
        return {
          f: `Welcher Term passt zu „${s}“?`,
          ...wahl(
            t,
            F.map(x => x[0]),
          ),
          h: "Was wird zuerst gerechnet? Steht es nicht von selbst vorne, braucht es eine Klammer.",
          l: `„${s}“ heißt ${TERM.html(t)}`,
        };
      },
      () => {
        const [s, t, F] = einSatz();
        return {
          f: `Schreib als Term: ${s}`,
          art: "term",
          form: "egal",
          v: ["x"],
          a: t,
          x: F,
          h: "Nenn die Zahl x. Wird zuerst etwas dazugezählt oder abgezogen, gehört eine Klammer darum.",
          l: TERM.html(t),
        };
      },
      () => {
        const [a, b, c, d] = zahlenDazu(() => true);
        return {
          f: `Welche Gleichung passt? „${satzGleich(a, b, c, d)}“`,
          ...wahl(`${lin(a, b)} = ${lin(c, d)}`, [
            `${a}${kl(b)} = ${lin(c, d)}`,
            `${lin(a, b)} = ${c}${kl(d)}`,
            `${lin(a, -b)} = ${lin(c, -d)}`,
          ]),
          h: "Übersetze den Satz Stück für Stück. „Ist genauso groß wie“ wird zum Gleichheitszeichen.",
          l: `Links steht ${lin(a, b)}, rechts ${lin(c, d)}.`,
        };
      },
    ],
  });

  /* ---------- 3.16 Zahlenrätsel ---------- */
  const raetsel = (text, gl, a, h, mitte) => ({
    f: `${text} Wie heißt die Zahl?`,
    art: "wert",
    a,
    gl,
    h,
    l: loesung(gl, mitte),
  });
  neu("t8-raetsel", {
    titel: "Zahlenrätsel",
    ziel: 3,
    stufen: [
      () => {
        const [a, b, c, d, x] = zahlenDazu((a, b, c, d) => d && b);
        return aus([
          () =>
            raetsel(
              satzGleich(a, b, c, d),
              `${lin(a, b)} = ${lin(c, d)}`,
              x,
              `Nenn die Zahl x. Der erste Teil heißt ${lin(a, b)}.`,
            ),
          () => {
            const [n, k, m, y] = bis(
              () => {
                const [k, m, y] = [z(2, 7), z(2, 8), z(2, 12)];
                return [(m - k) * y, k, m, y];
              },
              ([n]) => n > 0 && n < 61,
            );
            return raetsel(
              `Addierst du ${n} zum ${FACH[k]}n einer Zahl, erhältst du das ${FACH[m]} der Zahl.`,
              `${k}x + ${n} = ${m}x`,
              y,
              `Nenn die Zahl x. Links steht ${k}x + ${n}.`,
            );
          },
        ])();
      },
      () => {
        const [a, b, c, d, x] = bis(
          () => {
            const [a, c, b, x] = [z(2, 7), z(2, 8), nn(-7, 7), nn(-9, 12)];
            return [a, b, c, a * (x + b) - c * x, x];
          },
          ([a, , c, d]) => a != c && Math.abs(d) < 31,
        );
        const t = `das ${FACH[a]} der um ${Math.abs(b)} ${groesser(b)} Zahl`;
        return raetsel(
          `Denk dir eine Zahl. ${t.replace("das", "Das")} ist genauso groß wie ${teil(c, d, "der gedachten")}.`,
          `${a}${kl(b)} = ${lin(c, d)}`,
          x,
          `Die um ${Math.abs(b)} ${groesser(b).slice(0, -1)} Zahl ist ${kl(b).slice(1, -1)}. Um sie gehört eine Klammer.`,
        );
      },
      () =>
        aus([
          () => {
            const [b, x] = [nn(-6, 7), z(2, 12)];
            const d = 2 * b * x + b * b;
            return raetsel(
              `Das Quadrat der um ${Math.abs(b)} ${groesser(b)} Zahl ist um ${Math.abs(d)} ${d < 0 ? "kleiner" : "größer"} als das Quadrat der Zahl.`,
              `${kl(b)}² = x² ${plus(d)}`,
              x,
              `Links steht ${kl(b)}². Das ist um ${Math.abs(d)} ${d < 0 ? "kleiner" : "größer"} als x², also steht rechts x² ${plus(d)}.`,
            );
          },
          () => {
            const [k, x] = [z(2, 6), z(3, 12)];
            return raetsel(
              `Multiplizierst du eine Zahl mit der um ${k} größeren, ist das Ergebnis um ${k * x} größer als das Quadrat der Zahl.`,
              `x(x + ${k}) = x² + ${k * x}`,
              x,
              `Die um ${k} größere Zahl ist x + ${k}. Das Produkt ist x(x + ${k}).`,
            );
          },
          () => {
            const [a, b, x] = bis(
              () => [z(1, 6), z(1, 6), z(2, 12)],
              ([a, b, x]) => a != b && (a - b) * x - a * b > 0,
            );
            const d = (a - b) * x - a * b;
            return raetsel(
              `Die erste Zahl ist um ${a} größer als die gesuchte, die zweite um ${b} kleiner. Ihr Produkt ist um ${d} größer als das Quadrat der gesuchten Zahl.`,
              `(x + ${a})(x − ${b}) = x² + ${d}`,
              x,
              `Die beiden Zahlen heißen x + ${a} und x − ${b}.`,
            );
          },
        ])(),
    ],
  });

  /* ---------- 3.16 Figuren ---------- */
  // Rechteck mit Beschriftung: breit und hoch in Bildpunkten
  const rechteck = (unten, seite, b = 210, h = 110) =>
    `<svg viewBox="0 0 ${b + 96} ${h + 34}" class="mg mp-bild" style="--mb:${b + 96}px" role="img" aria-label="Rechteck, Seiten ${unten} und ${seite}"><rect x="4" y="4" width="${b}" height="${h}" class="mp f-pxx"/><text x="${4 + b / 2}" y="${h + 26}" font-size="18" class="mg-t">${unten}</text><text x="${b + 14}" y="${h / 2 + 10}" font-size="18" class="mg-t mw-links">${seite}</text></svg>`;
  const dreieck = (basis, schenkel) =>
    `<svg viewBox="0 0 250 168" class="mg mp-bild mw" style="--mb:250px" role="img" aria-label="Gleichschenkliges Dreieck, Basis ${basis}, Schenkel ${schenkel}"><path d="M45 140H165L105 8Z" class="mp f-pxx"/><text x="105" y="162" font-size="18" class="mg-t">${basis}</text><text x="144" y="74" font-size="18" class="mg-t mw-links">${schenkel}</text><text x="66" y="74" font-size="18" class="mg-t" style="text-anchor:end">${schenkel}</text></svg>`;
  const figur = (text, b, gl, a, h, l) => ({
    f: text,
    b,
    art: "wert",
    vorne: "x =",
    e: "cm",
    a,
    gl,
    h,
    l: `${l} ${loesung(gl)}`,
  });
  neu("t8-figur", {
    titel: "Umfang und Fläche",
    ziel: 3,
    stufen: [
      () =>
        aus([
          () => {
            const [d, x] = [z(2, 9), z(3, 12)];
            const U = 4 * x + 2 * d;
            return figur(
              `Ein Rechteck ist ${d} cm länger als breit. Sein Umfang ist ${U} cm. Wie breit ist es?`,
              rechteck(`x + ${d}`, "x"),
              `2x + 2(x + ${d}) = ${U}`,
              x,
              "Jede Seite kommt beim Umfang zweimal vor.",
              "Umfang: zweimal die Breite und zweimal die Länge.",
            );
          },
          () => {
            const [d, x] = bis(
              () => [nn(-5, 6), z(4, 12)],
              ([d, x]) => x + 2 * d > 1,
            );
            const U = 3 * x + 2 * d;
            return figur(
              `Ein Dreieck ist gleichschenklig. Jeder Schenkel ist ${Math.abs(d)} cm ${d < 0 ? "kürzer" : "länger"} als die Basis. Der Umfang ist ${U} cm. Wie lang ist die Basis?`,
              dreieck("x", `x ${plus(d)}`),
              `x + 2(x ${plus(d)}) = ${U}`,
              x,
              `Ein Schenkel ist x ${plus(d)} lang, und es gibt zwei davon.`,
              "Umfang: die Basis und zwei Schenkel.",
            );
          },
        ])(),
      () => {
        // x(x + d) = (x + b)(x + d − a): a kürzer, b breiter, die Fläche bleibt gleich
        const [d, a, b, x] = bis(
          () => [z(3, 12), z(2, 6), z(1, 5), z(2, 12)],
          ([d, a, b, x]) => a > b && d > a && x * (x + d) == (x + b) * (x + d - a),
        );
        return figur(
          `Ein Rechteck ist ${d} cm länger als breit. Wird es ${a} cm kürzer und dafür ${b} cm breiter, bleibt die Fläche gleich. Wie breit ist es am Anfang?`,
          rechteck(`x + ${d}`, "x", 230, 90),
          `x(x + ${d}) = (x + ${b})(x + ${d - a})`,
          x,
          `Die neue Breite ist x + ${b}, die neue Länge x + ${d} − ${a} = x + ${d - a}.`,
          `Neue Länge: x + ${d} − ${a} = x + ${d - a}. Neue Breite: x + ${b}.`,
        );
      },
      () =>
        aus([
          () => {
            const [a, x] = [z(2, 6), z(2, 12)];
            const D = 2 * a * x + a * a;
            return figur(
              `Ein Quadrat hat die Seite x. Werden alle Seiten ${a} cm länger, ist die Fläche um ${D} cm² größer. Wie lang war eine Seite am Anfang?`,
              rechteck("x", "x", 120, 120),
              `(x + ${a})² = x² + ${D}`,
              x,
              `Die neue Fläche ist (x + ${a})². Sie ist um ${D} größer als x².`,
              `Neue Seite: x + ${a}.`,
            );
          },
          () => {
            const [a, b, x] = bis(
              () => [z(2, 7), z(1, 6), z(3, 14)],
              ([a, b, x]) => a > b && x > b && (a - b) * x - a * b > 0,
            );
            const D = (a - b) * x - a * b;
            return figur(
              `Bei einem Quadrat wird eine Seite ${a} cm länger und die andere ${b} cm kürzer. Die Fläche wird dadurch um ${D} cm² größer. Wie lang war eine Seite am Anfang?`,
              rechteck("x", "x", 120, 120),
              `(x + ${a})(x − ${b}) = x² + ${D}`,
              x,
              `Das neue Rechteck ist x + ${a} lang und x − ${b} breit.`,
              `Neue Seiten: x + ${a} und x − ${b}.`,
            );
          },
        ])(),
    ],
  });

  /* ---------- 3.16 Alltag ---------- */
  const alltag = (f, e, gl, a, h, l = "") => ({
    f,
    art: "wert",
    e,
    gl,
    a,
    h,
    l: `${l} ${loesung(gl)}`,
  });
  neu("t8-alltag", {
    titel: "Aus dem Alltag",
    ziel: 3,
    stufen: [
      () => {
        // Grundpreis und Preis je Stück
        const [x, p, q, g] = bis(
          () => [z(2, 12), z(2, 9), z(3, 12), z(0, 12)],
          ([x, p, q]) => p < q && (q - p) * x < 61,
        );
        const G = (q - p) * x + g;
        const [was, je] = aus([
          ["Ein Tretboot", "Stunde"],
          ["Eine Hüpfburg", "Stunde"],
          ["Ein Lastenrad", "Tag"],
          ["Ein Anhänger", "Tag"],
        ]);
        const rechts = g ? `${q}x + ${g}` : `${q}x`;
        return alltag(
          `${was} kostet bei Verleih A einmal ${G} € und dazu ${p} € je ${je}. Bei Verleih B sind es ${g ? `einmal ${g} € und ` : ""}${q} € je ${je}. Nach wie vielen ${je == "Tag" ? "Tagen" : "Stunden"} kosten beide gleich viel?`,
          je == "Tag" ? "Tage" : "Stunden",
          `${q}x${g ? ` + ${g}` : ""} = ${p}x + ${G}`,
          x,
          `Verleih A kostet ${p}x + ${G}. Stell den Term für Verleih B auf und setz beide gleich.`,
          `Verleih A: ${p}x + ${G}, Verleih B: ${rechts}.`,
        );
      },
      () =>
        aus([
          () => {
            const [k, K, x] = bis(
              () => [aus([2, 2, 3]), z(6, 16), z(2, 20)],
              ([k, K, x]) => k * (K + x) - x >= K + 20 && k * (K + x) - x <= K + 42,
            );
            const V = k * (K + x) - x;
            const [kind, wer] = aus([
              ["Mila", "Ihr Vater"],
              ["Emre", "Seine Mutter"],
              ["Lotta", "Ihre Mutter"],
              ["Jonas", "Sein Vater"],
            ]);
            return alltag(
              `${kind} ist ${K} Jahre alt. ${wer} ist ${V}. In wie vielen Jahren ist ${/Mutter/.test(wer) ? "sie" : "er"} ${k == 2 ? "doppelt" : "dreimal"} so alt wie ${kind}?`,
              "Jahre",
              `${V} + x = ${k}(${K} + x)`,
              x,
              `In x Jahren ist ${kind} ${K} + x Jahre alt. Alle werden gleich viel älter.`,
              `In x Jahren: ${K} + x und ${V} + x.`,
            );
          },
          () => {
            // Zwei Behälter: einer wird leerer, der andere voller
            const [a, b, x, d] = bis(
              () => [z(2, 6), z(2, 6), z(3, 12), z(5, 30)],
              ([a, b, x]) => (a + b) * x < 100,
            );
            const A = (a + b) * x + d;
            return alltag(
              `Im großen Fass sind ${A} Liter, im kleinen ${d} Liter. Aus dem großen laufen jede Minute ${a} Liter heraus, in das kleine laufen jede Minute ${b} Liter hinein. Nach wie vielen Minuten ist in beiden gleich viel?`,
              "Minuten",
              `${A} − ${a}x = ${d} + ${b}x`,
              x,
              `Im großen Fass sind nach x Minuten noch ${A} − ${a}x Liter.`,
              `Großes Fass: ${A} − ${a}x, kleines Fass: ${d} + ${b}x.`,
            );
          },
        ])(),
      () =>
        aus([
          () => {
            const [x, d, k] = [z(8, 30) * 5, z(2, 12) * 5, aus([2, 3])];
            const S = (2 + k) * x + d;
            return alltag(
              `Drei Klassen haben zusammen ${S} € für den Pausenhof gesammelt. Die 8a hat ${d} € mehr als die 8b. Die 8c hat ${k == 2 ? "doppelt" : "dreimal"} so viel wie die 8b. Wie viel hat die 8b gesammelt?`,
              "€",
              `x + (x + ${d}) + ${k}x = ${S}`,
              x,
              `Nenn den Betrag der 8b x. Dann hat die 8a x + ${d} und die 8c ${k}x.`,
              `8b: x, 8a: x + ${d}, 8c: ${k}x.`,
            );
          },
          () => {
            const [v, w, x] = bis(
              () => [z(2, 6), z(3, 8), z(4, 20)],
              ([v, w, x]) => w > v && ((w - v) * x) % v == 0 && ((w - v) * x) / v > 1,
            );
            const t = ((w - v) * x) / v;
            return alltag(
              `Lotta läuft los und schafft ${v} m in jeder Sekunde. ${t} Sekunden später startet Sami am selben Punkt, er schafft ${w} m in jeder Sekunde. Nach wie vielen Sekunden hat Sami sie eingeholt?`,
              "Sekunden",
              `${w}x = ${v}(x + ${t})`,
              x,
              `Sami läuft x Sekunden, Lotta ist ${t} Sekunden länger unterwegs. Beide schaffen dieselbe Strecke.`,
              `Sami: ${w}x Meter, Lotta: ${v}(x + ${t}) Meter.`,
            );
          },
        ])(),
    ],
  });
}

/* Übungen mit drei Stufen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 6 (Kombinesien): Baumdiagramme lesen, alle
   Möglichkeiten finden, das Zählprinzip und die passende Rechnung. Aufbau einer Aufgabe siehe training.js, Bäume siehe
   baum.js. Jede Übung wird in tests/mathe-uebungen.js mit eigenem Rechenweg geprüft. */
{
  const { z, aus, misch, bis, de } = MZ;
  const halb = () => Math.random() < 0.5;
  const mal = L => L.reduce((p, n) => p * n, 1);
  const plus = L => L.reduce((s, n) => s + n, 0);
  const ziehe = (L, n) => misch(L).slice(0, n);
  const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const wahl = (L, rest = {}) => {
    const w = misch(L);
    return { w, a: w.indexOf(L[0]), ...rest };
  };
  const und = L => `${L.slice(0, -1).join(", ")} und ${L[L.length - 1]}`;
  // Typische Fehler, die zufällig auf das richtige Ergebnis führen, fallen weg
  const daneben = (a, L) => L.filter(([w]) => w != a);
  const zettel = L => `<ul class="ma-moeglich">${L.map(t => `<li>${t}</li>`).join("")}</ul>`;
  const zahlWort = n =>
    ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"][n] || n;

  // Zwei Entscheidungen nacheinander. Die erste Gruppe bleibt klein, damit der Baum aufs Handy passt.
  const ZWEI = [
    ["Ham Ster verkauft Eis.", ["Becher", "Waffel"], ["Vanille", "Schoko", "Zitrone", "Nuss"]],
    ["Ham Ster macht Frühstück.", ["Brot", "Semmel", "Müsli"], ["Milch", "Kakao", "Tee", "Saft"]],
    ["Alba plant einen Ausflug.", ["Boot", "Rad", "Bus"], ["Strand", "Turm", "Wald", "Höhle"]],
    ["Deka macht sich schick.", ["Hut", "Mütze", "Tuch"], ["rot", "blau", "gelb", "grün"]],
    ["Ham Ster kocht ein Menü.", ["Suppe", "Salat"], ["Fisch", "Nudeln", "Pizza", "Reis"]],
  ];
  const zweier = (b = z(2, 4)) => {
    const [f, A, B] = aus(ZWEI);
    return [f, ziehe(A, Math.min(A.length, z(2, 3))), ziehe(B, b)];
  };
  const DREI = [..."MUT LOS EIS HUT RAD TOP"]
    .join("")
    .split(" ")
    .map(w => [...w]);

  /* ---------- 6.1 Baumdiagramme lesen ---------- */
  const enden = () => {
    const [f, A, B] = zweier();
    const n = A.length * B.length;
    return {
      f: `${f} Wie viele Möglichkeiten zeigt das Baumdiagramm?`,
      b: BAUM.svg(BAUM.aus([A, B])),
      a: n,
      h: "Jeder Weg vom Anfang bis zu einem Ende ist eine Möglichkeit. Zähle also nur die Enden.",
      x: daneben(n, [
        [A.length + B.length, "Zähl nicht die verschiedenen Wörter, sondern die Enden des Baums."],
        [A.length + n, "Du hast alle Felder gezählt. Es kommt nur auf die Enden an."],
      ]),
      l: `An jedem der ${A.length} Äste hängen ${B.length} Enden: ${A.length} · ${B.length} = ${n}`,
    };
  };
  const rotesEnde = () => {
    const [f, A, B] = zweier(z(3, 4));
    const baum = BAUM.aus([A, B]);
    const W = BAUM.wege(baum);
    const rot = z(0, W.length - 1);
    const [a, b] = W[rot];
    const anders = [
      `${a} und ${aus(B.filter(x => x != b))}`,
      `${aus(A.filter(x => x != a))} und ${b}`,
      `${aus(A.filter(x => x != a))} und ${aus(B.filter(x => x != b))}`,
    ];
    return {
      f: `${f} Welche Möglichkeit gehört zum roten Weg?`,
      b: BAUM.svg(baum, { rot }),
      ...wahl([`${a} und ${b}`, ...anders], { kurz: true }),
      h: "Fahr den roten Weg mit dem Finger nach. Was steht an der ersten Stelle, was an der zweiten?",
      l: `Der rote Weg geht über ${a} zu ${b}.`,
    };
  };
  const ast = () => {
    const [f, A, B] = zweier(z(3, 4));
    const a = aus(A);
    return {
      f: `${f} Wie viele Möglichkeiten gibt es mit <b>${a}</b>?`,
      b: BAUM.svg(BAUM.aus([A, B])),
      a: B.length,
      h: `Such den Ast mit ${a} und zähle, wie viele Enden daran hängen.`,
      x: [[A.length * B.length, "So viele sind es insgesamt. Gefragt ist nur ein einziger Ast."]],
      l: `An ${a} hängen ${B.length} Enden: ${und(B)}`,
    };
  };

  const luecke = () => {
    const W = misch(aus(DREI));
    const baum = BAUM.ohne(W);
    const e = z(1, 2);
    const pfad = [z(0, 2), z(0, 1), ...(e == 2 ? [0] : [])];
    const k = pfad.reduce((K, i, j) => (j ? K.k[i] : baum[i]), null);
    return {
      f: "Jeder Buchstabe kommt in einem Weg nur einmal vor. Was gehört zum Fragezeichen?",
      b: BAUM.svg(baum, { leer: pfad.join() }),
      ...wahl([k.t, ...W.filter(t => t != k.t)], { kurz: true }),
      h: "Schau dir den ganzen Weg an, auf dem das Fragezeichen steht. Welcher Buchstabe fehlt dort noch?",
      l: `Auf diesem Weg stehen schon ${W.filter(t => t != k.t).join(" und ")}. Also fehlt ${k.t}.`,
    };
  };
  const rings = () => {
    const S = bis(
      () => reihe(3, () => reihe(z(2, 3), i => String(i + 1))),
      S => mal(S.map(R => R.length)) < 13,
    );
    const N = S.map(R => R.length);
    const n = mal(N);
    return {
      f: "Das Baumdiagramm gehört zu einem Zahlenschloss mit drei Ringen. Wie viele Einstellungen gibt es?",
      b: BAUM.svg(BAUM.aus(S)),
      a: n,
      h: "Zähle die Enden ganz zum Schluss. Jedes Ende ist eine Einstellung.",
      x: n != plus(N) ? [[plus(N), "Zähl die Enden, nicht die Ziffern auf den Ringen."]] : [],
      l: `${N.join(" · ")} = ${n}`,
    };
  };
  const roteZahl = () => {
    const D = ziehe([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort();
    const baum = BAUM.ohne(D.map(String));
    const W = BAUM.wege(baum);
    const rot = z(0, W.length - 1);
    return {
      f: "Die erste Ziffer steht ganz vorn in der Zahl. Welche dreistellige Zahl gehört zum roten Weg?",
      b: BAUM.svg(baum, { rot }),
      a: +W[rot].join(""),
      h: "Geh vom Anfang aus den roten Weg entlang und schreib jede Ziffer auf, an der du vorbeikommst.",
      x: [[+[...W[rot]].reverse().join(""), "Andersherum! Fang dort an, wo der Baum beginnt."]],
      l: `Der rote Weg geht über ${W[rot].join(", ")}.`,
    };
  };

  const stufenweise = () => {
    const [a, b, c] = [z(2, 6), z(2, 5), z(2, 5)];
    const n = a * b * c;
    return {
      f: `Ein Baumdiagramm beginnt mit ${a} Ästen. An jedem hängen ${b} weitere, und an jedem davon noch einmal ${c}. Wie viele Enden hat es?`,
      a: n,
      h: `Erst ${a} Äste mit je ${b}: Wie viele sind das? Und an jedem davon hängen ${c} Enden.`,
      x: [
        [a + b + c, "Nicht zusammenzählen! An jedem Ast hängt wieder gleich viel."],
        [a * b, `So viele sind es nach der zweiten Entscheidung. Dann kommen noch ${c} an jeden Ast.`],
      ],
      l: `${a} · ${b} · ${c} = ${n}`,
    };
  };
  const rueckwaerts = () => {
    const [a, b] = [z(2, 9), z(2, 9)];
    return {
      f: `Ein Baumdiagramm hat ${a * b} Enden. Es beginnt mit ${a} Ästen, und an jedem hängen gleich viele Enden. Wie viele sind es an einem Ast?`,
      a: b,
      h: `Verteile die ${a * b} Enden gleichmäßig auf ${a} Äste.`,
      x: a * b - a != b ? [[a * b - a, "Hier wird nicht abgezogen, sondern verteilt."]] : [],
      l: `${a * b} : ${a} = ${b}`,
    };
  };
  const unfertig = () => {
    const [f, A, B] = bis(
      () => zweier(z(2, 4)),
      ([, A]) => A.length == 3,
    );
    const voll = z(1, 2);
    const baum = A.map((t, i) => ({ t, k: i < voll ? B.map(t => ({ t, k: [] })) : [] }));
    const n = (3 - voll) * B.length;
    return {
      f: `${f} Das Baumdiagramm dazu ist noch nicht fertig. Wie viele Enden fehlen?`,
      b: BAUM.svg(baum),
      a: n,
      h: `Am ersten Ast hängen ${B.length} Enden. An jedem anderen Ast müssen es genauso viele werden.`,
      x: [
        [3 * B.length, "So viele sind es am Ende insgesamt. Ein Teil davon ist schon gezeichnet."],
        ...(voll == 1 && B.length != 2
          ? [[2, "Das sind die leeren Äste. An jeden gehören gleich mehrere Enden."]]
          : []),
      ],
      l:
        voll == 2
          ? `Am letzten Ast fehlen ${B.length}.`
          : `An zwei Ästen fehlen je ${B.length}: 2 · ${B.length} = ${n}`,
    };
  };
  TRAINING.neu("baum-lesen", {
    titel: "Bäume lesen",
    stufen: [
      () => aus([enden, rotesEnde, ast])(),
      () => aus([luecke, rings, roteZahl])(),
      () => aus([stufenweise, rueckwaerts, unfertig])(),
    ],
  });

  /* ---------- 6.1 Alle Möglichkeiten finden ---------- */
  const vergessen = () => {
    const [f, A, B] = zweier(z(2, 3));
    const W = BAUM.wege(BAUM.aus([A, B])).map(w => w.join(" und "));
    const i = z(0, W.length - 1);
    const da = W.filter((_, j) => j != i);
    const a = A[Math.floor(i / B.length)];
    return {
      f: `${f} Diese Möglichkeiten stehen schon auf dem Zettel. Welche fehlt noch?`,
      b: zettel(misch(da)),
      ...wahl([W[i], ...ziehe(da, 3)], { kurz: true }),
      h: `Geh der Reihe nach vor: zuerst alles mit ${A[0]}, dann alles mit ${A[1]}${A[2] ? `, dann alles mit ${A[2]}` : ""}.`,
      l: `Mit ${a} gibt es ${und(B)}. Davon fehlt ${B[i % B.length]}.`,
    };
  };
  const zahlen = (D, n, oft) => BAUM.wege(oft ? BAUM.aus(reihe(n, () => D.map(String))) : BAUM.ohne(D.map(String), n)).map(w => +w.join("")); // prettier-ignore
  const ziffern = n => ziehe([1, 2, 3, 4, 5, 6, 7, 8, 9], n).sort();
  const fehltZahl = () => {
    const oft = halb();
    const D = ziffern(3);
    const Z = zahlen(D, oft ? 2 : 3, oft);
    const a = aus(Z);
    return {
      f: oft
        ? `Deka schreibt alle zweistelligen Zahlen aus den Ziffern ${und(D)} auf. Eine Ziffer darf auch doppelt vorkommen. Welche Zahl fehlt noch?`
        : `Deka schreibt alle dreistelligen Zahlen aus den Ziffern ${und(D)} auf. Jede Ziffer kommt genau einmal vor. Welche Zahl fehlt noch?`,
      b: zettel(misch(Z.filter(n => n != a))),
      a,
      h: `Ordne die Zahlen: zuerst alle mit ${D[0]} vorn, dann alle mit ${D[1]}, dann alle mit ${D[2]}. Wo ist eine zu wenig?`,
      l: `Mit ${String(a)[0]} vorn gibt es ${und(Z.filter(n => String(n)[0] == String(a)[0]))}.`,
    };
  };
  const zaehleZahlen = () => {
    const oft = halb();
    const n = z(2, 3);
    const [D, g] = bis(
      () => {
        const D = halb() ? [0, ...ziffern(n == 2 ? 3 : 2)] : ziffern(n == 2 ? z(3, 4) : 3);
        return [D, aus(["", "gerade", "groß"])];
      },
      ([D, g]) => g != "gerade" || (D.some(d => d % 2) && D.some(d => d % 2 == 0)),
    );
    const grenze = aus(D.slice(1)) * 10 ** (n - 1);
    const alle = zahlen(D, n, oft).filter(x => x >= 10 ** (n - 1));
    const gut = alle.filter(x => (g == "gerade" ? x % 2 == 0 : g == "groß" ? x > grenze : true));
    if (gut.length < 2 || gut.length > 18) return zaehleZahlen();
    const regel = oft ? "Jede Ziffer darf mehrmals vorkommen" : "Jede Ziffer kommt höchstens einmal vor";
    const vorn = D[0] == 0 ? ", und vorn steht keine 0" : "";
    const was = g == "gerade" ? " gerade" : "";
    const ueber = g == "groß" ? `, die größer als ${grenze} sind` : "";
    return {
      f: `Wie viele${was} ${n == 2 ? "zweistellige" : "dreistellige"} Zahlen kannst du aus den Ziffern ${und(D)} bilden${ueber}? ${regel}${vorn}.`,
      a: gut.length,
      h:
        g == "gerade"
          ? "Eine Zahl ist gerade, wenn ihre letzte Ziffer gerade ist. Schreib alle der Reihe nach auf."
          : `Schreib sie geordnet auf: zuerst alle mit ${D[0] || D[1]} vorn, dann mit der nächsten Ziffer.`,
      x:
        alle.length != gut.length
          ? [
              [
                alle.length,
                `Das sind alle. Gefragt sind nur die, die ${g == "gerade" ? "gerade" : `größer als ${grenze}`} sind.`,
              ],
            ]
          : [],
      l:
        gut.length < 10
          ? `${und(gut)}: ${gut.length} Zahlen`
          : `${gut.slice(0, 4).join(", ")} … ${gut[gut.length - 1]}: ${gut.length} Zahlen`,
    };
  };
  TRAINING.neu("alle-finden", { titel: "Fehlt da was?", stufen: [vergessen, fehltZahl, zaehleZahlen] });

  /* ---------- 6.2 Zählprinzip ---------- */
  // Jede Geschichte: [Text, Faktoren]. Die Zahlen werden gewürfelt.
  const FREI = [
    () => {
      const [a, b, c] = [z(2, 4), z(3, 6), z(2, 5)];
      return [`In der Kombüse gibt es ${a} Suppen, ${b} Hauptgerichte und ${c} Nachspeisen. Wie viele verschiedene Menüs mit drei Gängen sind möglich?`, [a, b, c]]; // prettier-ignore
    },
    () => {
      const [a, b] = [z(3, 7), z(4, 12)];
      return [`Mia hat ${a} Hosen und ${b} T-Shirts. Auf wie viele Arten kann sie sich anziehen?`, [a, b]];
    },
    () => {
      const [a, b] = [z(2, 9), z(3, 9)];
      return [`Von Strahlsund nach Röm fahren ${a} Schiffe am Tag, von Röm nach Summatra ${b}. Auf wie viele Arten kommst du von Strahlsund über Röm nach Summatra?`, [a, b]]; // prettier-ignore
    },
    () => {
      const [a, b, c] = [z(3, 6), z(2, 4), z(2, 5)];
      return [`Ein Fahrrad gibt es in ${a} Farben, mit ${b} verschiedenen Sätteln und ${c} verschiedenen Klingeln. Wie viele verschiedene Räder sind möglich?`, [a, b, c]]; // prettier-ignore
    },
  ];
  const frei = () => {
    const [f, N] = aus(FREI)();
    return {
      f,
      a: mal(N),
      h: "Schreib auf, wie viele Möglichkeiten es bei jeder Entscheidung gibt. Dann multiplizierst du.",
      x: plus(N) != mal(N) ? [[plus(N), "Das wäre richtig, wenn du nur eine einzige Sache aussuchen dürftest. Hier passt jedes zu jedem."]] : [], // prettier-ignore
      l: `${N.join(" · ")} = ${de(mal(N))}`,
    };
  };

  // Mit und ohne Wiederholung: n Plätze, k Dinge
  const schloss = () => {
    const [n, k] = bis(
      () => [z(2, 4), z(3, 9)],
      ([n, k]) => k ** n < 7000 && n != k,
    );
    return [`Ein Zahlenschloss hat ${n} Ringe. Auf jedem Ring stehen die Ziffern 1 bis ${k}. Wie viele Einstellungen gibt es?`, reihe(n, () => k), true, k]; // prettier-ignore
  };
  const code = () => {
    const [n, k] = bis(
      () => [z(2, 5), z(3, 6)],
      ([n, k]) => k ** n < 3200 && n != k,
    );
    return [`Ein Code besteht aus ${n} Buchstaben. Erlaubt sind nur ${und([..."ABCDEF"].slice(0, k))}, jeder Buchstabe auch mehrmals. Wie viele Codes gibt es?`, reihe(n, () => k), true, k]; // prettier-ignore
  };
  const aufstellen = () => {
    const n = z(3, 6);
    return [`${n} Kinder stellen sich in einer Reihe auf. Wie viele verschiedene Reihenfolgen gibt es?`, reihe(n, i => n - i), false, n]; // prettier-ignore
  };
  const rennen = () => {
    const n = z(5, 10);
    return [`Bei einer Regatta starten ${n} Boote. Wie viele Möglichkeiten gibt es für die Plätze 1, 2 und 3?`, [n, n - 1, n - 2], false, n]; // prettier-ignore
  };
  const mitUndOhne = () => {
    const [f, N, oft, k] = aus([schloss, code, aufstellen, rennen])();
    const [a, n] = [mal(N), N.length];
    const falsch = oft ? mal(reihe(n, i => Math.max(1, k - i))) : k ** n;
    return {
      f,
      a,
      h: oft
        ? "Bei jeder Stelle hast du wieder alle Möglichkeiten. Wie oft wird also dieselbe Zahl malgenommen?"
        : "Wer schon einen Platz hat, ist beim nächsten nicht mehr dabei. Die Auswahl wird also immer kleiner.",
      x: [
        ...(falsch != a
          ? [[falsch, oft ? "Hier darf alles mehrmals vorkommen. Die Auswahl wird also nicht kleiner." : "So wäre es, wenn jeder mehrere Plätze haben könnte. Nach jedem Platz ist aber einer weniger übrig."]] // prettier-ignore
          : []),
        ...(plus(N) != a && plus(N) != falsch
          ? [[plus(N), "Nicht zusammenzählen! Zu jeder Möglichkeit an der ersten Stelle gehören alle an der zweiten."]] // prettier-ignore
          : []),
      ],
      l: `${N.join(" · ")} = ${de(a)}`,
    };
  };

  const schlau = () =>
    aus([
      () => {
        const n = z(3, 4);
        const [was, N] = aus([
          [`vorn steht eine ${z(1, 9)}`, [1, ...reihe(n - 1, () => 10)]],
          ["hinten steht eine gerade Ziffer", [...reihe(n - 1, () => 10), 5]],
          [`vorn steht eine ${z(1, 9)} und hinten eine ${z(0, 9)}`, [1, ...reihe(n - 2, () => 10), 1]],
        ]);
        return {
          f: `Ein Schloss hat ${n} Ringe mit den Ziffern 0 bis 9. Ham Ster weiß nur noch: ${was[0].toUpperCase() + was.slice(1)}. Wie viele Einstellungen muss er höchstens probieren?`,
          a: mal(N),
          h: "Wie viele Ziffern kommen an jeder Stelle noch infrage? Ist die Ziffer bekannt, gibt es nur eine Möglichkeit.",
          x: [[10 ** n, "So viele wären es, wenn er gar nichts mehr wüsste."]],
          l: `${N.join(" · ")} = ${de(mal(N))}`,
        };
      },
      () => {
        const n = z(3, 4);
        const wort = n == 3 ? "dreistellige" : "vierstellige";
        const [was, N, h] = aus([
          [
            "bestehen nur aus ungeraden Ziffern",
            reihe(n, () => 5),
            "Ungerade Ziffern sind 1, 3, 5, 7 und 9.",
          ],
          ["bestehen nur aus geraden Ziffern", [4, ...reihe(n - 1, () => 5)], "Gerade Ziffern sind 0, 2, 4, 6 und 8. Vorn darf aber keine 0 stehen."], // prettier-ignore
          ["haben lauter verschiedene Ziffern", [9, 9, 8, 7].slice(0, n), "Vorn darf keine 0 stehen, das sind 9 Möglichkeiten. Danach ist die 0 wieder erlaubt, dafür fehlt die Ziffer von vorn."], // prettier-ignore
        ]);
        return {
          f: `Wie viele ${wort} Zahlen ${was}?`,
          a: mal(N),
          h,
          x:
            N[0] == 4
              ? [[5 ** n, "Dabei zählst du auch Zahlen mit, die vorn eine 0 haben."]]
              : N[0] == 9
                ? [
                    [
                      mal([10, 9, 8, 7].slice(0, n)),
                      "Vorn darf keine 0 stehen. Dort bleiben nur 9 Ziffern übrig.",
                    ],
                  ]
                : [],
          l: `${N.join(" · ")} = ${de(mal(N))}`,
        };
      },
      () => {
        const [k, g] = bis(
          () => [aus([5, 6, 8, 10]), aus([500, 1000, 2000, 5000, 20000])],
          ([k, g]) => k ** 2 < g && k ** 6 > g,
        );
        let n = 1;
        while (k ** n <= g) n++;
        return {
          f: `Auf jedem Ring stehen ${k} Ziffern. Wie viele Ringe braucht ein Schloss mindestens, damit es mehr als ${de(g)} Einstellungen hat?`,
          a: n,
          h: `Ein Ring: ${k}. Zwei Ringe: ${k * k}. Mach so weiter, bis du über ${de(g)} bist.`,
          x: [[n - 1, `Mit ${n - 1} Ringen sind es erst ${de(k ** (n - 1))}.`]],
          l: `${zahlWort(n - 1)[0].toUpperCase() + zahlWort(n - 1).slice(1)} Ringe reichen nicht, das sind nur ${de(k ** (n - 1))}. Mit ${n} Ringen sind es ${de(k ** n)}.`,
        };
      },
      () => {
        const n = z(4, 6);
        const N = [1, ...reihe(n - 1, i => n - 1 - i)];
        return {
          f: `${n} Kinder setzen sich nebeneinander auf eine Bank. Mia sitzt immer ganz links. Wie viele Sitzordnungen gibt es?`,
          a: mal(N),
          h: "Mias Platz steht fest. Wie viele Kinder verteilen sich auf die anderen Plätze?",
          x: [[mal(reihe(n, i => n - i)), "So viele wären es, wenn Mia überall sitzen dürfte."]],
          l: `${N.slice(1).join(" · ")} = ${mal(N)}`,
        };
      },
    ])();
  TRAINING.neu("zaehlprinzip", { titel: "Zählprinzip", stufen: [frei, mitUndOhne, schlau] });

  /* ---------- 6.2 Welche Rechnung passt? ---------- */
  const ohneFrage = f => f.replace(/ (?:Wie viele|Auf wie viele)[^?]*\?$/, "");
  const passend = () => {
    const [f, N] = bis(
      () => aus(FREI)(),
      ([, N]) => new Set(N).size == N.length,
    );
    const m = Math.max(...N);
    return {
      f,
      ...wahl([N.join(" · "), N.join(" + "), N.map(() => m).join(" · ")], { kurz: true }),
      h: "Passt jede Möglichkeit der ersten Sache zu jeder der zweiten? Dann wird malgenommen.",
      l: `Zu jeder Wahl gibt es wieder alle anderen: ${N.join(" · ")} = ${de(mal(N))}`,
    };
  };
  const passendSchwer = () => {
    const [f, N, oft, k] = bis(
      () => aus([schloss, code, rennen, aufstellen])(),
      ([, N, , k]) => N.length != k || N.length > 3,
    );
    const n = N.length;
    const anders = [
      oft ? reihe(n, i => Math.max(1, k - i)).join(" · ") : reihe(n, () => k).join(" · "),
      N.join(" + "),
      ...(oft ? [reihe(Math.min(k, 6), () => n).join(" · ")] : []),
    ];
    return {
      f,
      // Andere Rechnungen mit demselben Ergebnis wären auch richtig: 4 · 4 und 2 · 2 · 2 · 2
      ...wahl([N.join(" · "), ...new Set(anders.filter(r => POTENZ.wert(r) != mal(N)))], { kurz: true }),
      h: "Frag dich: Darf dasselbe noch einmal drankommen, oder ist es dann weg?",
      l: oft
        ? `An jeder der ${n} Stellen gibt es wieder ${k} Möglichkeiten: ${N.join(" · ")} = ${de(mal(N))}`
        : `Bei jedem Platz ist einer weniger übrig: ${N.join(" · ")} = ${de(mal(N))}`,
    };
  };
  // Zu welcher Geschichte passt die Rechnung?
  const andersherum = () => {
    const [n, k] = bis(
      () => [3, z(4, 9)],
      ([n, k]) => n != k,
    );
    const T = {
      oft: `Ein Schloss mit ${n} Ringen, auf jedem die Ziffern 1 bis ${k}`,
      ohne: `${k} Läufer, gefragt sind die Plätze 1, 2 und 3`,
      plus: `${k} rote, ${k - 1} blaue und ${k - 2} grüne Stifte, du nimmst dir einen`,
      paar: `${n} Hosen und ${k} T-Shirts`,
    };
    const R = {
      oft: reihe(n, () => k).join(" · "),
      ohne: reihe(n, i => k - i).join(" · "),
      plus: reihe(n, i => k - i).join(" + "),
      paar: `${n} · ${k}`,
    };
    const was = aus(Object.keys(T));
    return {
      f: `Zu welcher Geschichte passt die Rechnung <span class="ma-term">${R[was]}</span>?`,
      ...wahl([T[was], ...Object.keys(T).filter(x => x != was).map(x => T[x])]), // prettier-ignore
      h: "Achte auf zwei Dinge: Steht dort mal oder plus? Und wird die Zahl immer kleiner oder bleibt sie gleich?",
      l: {
        oft: "Auf jedem Ring stehen alle Ziffern zur Auswahl, also bleibt die Zahl gleich.",
        ohne: "Wer schon einen Platz hat, ist weg. Deshalb wird die Zahl jedes Mal um 1 kleiner.",
        plus: "Du nimmst nur einen einzigen Stift. Dann wird zusammengezählt.",
        paar: "Jede Hose passt zu jedem T-Shirt.",
      }[was],
    };
  };
  TRAINING.neu("rechnung-finden", {
    titel: "Welche Rechnung passt?",
    stufen: [passend, passendSchwer, andersherum],
  });
}

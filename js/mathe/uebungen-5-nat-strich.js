/* Übungen mit drei Stufen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 3 (Summatra): Addieren und Subtrahieren.
   Aufbau einer Aufgabe siehe training.js, schriftlich rechnen, Mauern und Klammern siehe rechnen.js. Jede Übung wird in
   tests/mathe-uebungen.js mit eigenem Rechenweg geprüft. */
{
  const { z, aus, misch, bis, de, ziffer, STELLEN } = MZ;
  const { wert, merk, geholt, fehler, ganzeMauer, ergebnis, lang, baum } = RECHNEN;
  const halb = () => Math.random() < 0.5;
  const name = i => STELLEN[i][1];
  const LEER = '<span class="ma-kaestchen">?</span>';
  // Auswahl mischen: die richtige Antwort steht in der Liste vorn. x bekommt danach die neuen Nummern.
  const waehle = (L, rest = {}) => {
    const w = misch(L);
    const { x, ...t } = rest;
    const kurz = L.every(x => /^[\d\s()+−]+$/.test(x)); // Rechenausdrücke stehen nebeneinander
    return {
      w,
      a: w.indexOf(L[0]),
      kurz,
      ...t,
      ...(x ? { x: x.map(([k, h]) => [w.indexOf(L[k]), h]) } : {}),
    };
  };
  const verschieden = L => new Set(L).size == L.length;
  // Typischer Fehler beim schriftlichen Rechnen
  const typisch = (L, op) => [[() => true, n => fehler(L, op, n)]];

  /* ---------- 3.1 Fachbegriffe ---------- */
  const WORT = {
    "+": ["1. Summand", "2. Summand", "Summenwert"],
    "−": ["Minuend", "Subtrahend", "Differenzwert"],
  };

  const benenne = () => {
    const op = aus(["+", "−"]);
    const [a, b] = bis(
      () => [z(31, 98), z(12, 60)],
      ([a, b]) => a - b > 9 && a - b != b && a + b != 2 * a,
    );
    const c = op == "+" ? a + b : a - b;
    const i = z(0, 2);
    const falsche = misch([...WORT["+"], ...WORT["−"]].filter(n => n != WORT[op][i])).slice(0, 3);
    return {
      f: `Wie heißt die <b>${[a, b, c][i]}</b> in der Rechnung <b>${a} ${op} ${b} = ${c}</b>?`,
      ...waehle([WORT[op][i], ...falsche]),
      h:
        i == 2
          ? "Gesucht ist das Wort für das, was herauskommt. Achte auf das Rechenzeichen."
          : op == "+"
            ? "Beim Addieren heißen beide Zahlen gleich. Man nummeriert sie nur."
            : "Beim Subtrahieren stehen Minuend und Subtrahend da. M kommt im Alphabet vor S.",
      l: `${WORT[op].slice(0, 2).join(` ${op} `)} = ${WORT[op][2]}`,
    };
  };

  const auftrag = gross => {
    const [a, b] = bis(
      () => (gross ? [z(210, 980), z(120, 690)] : [z(41, 99), z(12, 79)]),
      ([a, b]) => a - b > 9,
    );
    const plus = ["Addieren heißt zusammenzählen.", a - b];
    const minus = ["Subtrahieren heißt abziehen.", a + b];
    const [f, n, [h, x]] = aus([
      [`Addiere zur Zahl ${a} die Zahl ${b}.`, a + b, plus],
      [`Berechne den Summenwert aus ${a} und ${b}.`, a + b, plus],
      [`Subtrahiere von der Zahl ${a} die Zahl ${b}.`, a - b, minus],
      [`Subtrahiere die Zahl ${b} von der Zahl ${a}.`, a - b, minus],
      [`Bilde die Differenz aus ${a} und ${b}.`, a - b, ["Die Differenz gehört zum Subtrahieren.", a + b]],
      [`Der Minuend ist ${a}, der Subtrahend ist ${b}. Wie groß ist der Differenzwert?`, a - b, minus],
    ]);
    return {
      f,
      a: n,
      h: `${h} Schreib die Rechnung zuerst mit Zahlen und Rechenzeichen auf.`,
      x: [[x, h]],
      l: `${a} ${n == a + b ? "+" : "−"} ${b} = ${n}`,
    };
  };

  const schwereWorte = [
    () => {
      const [b, d] = [z(36, 289), z(45, 480)];
      return {
        f: `Der Subtrahend ist ${b}, der Differenzwert ist ${d}. Wie heißt der Minuend?`,
        a: b + d,
        h: `Schreib auf: ? − ${b} = ${d}. Die Umkehrung von minus ist plus.`,
        x: [[Math.abs(d - b), "Mach die Probe: Der Minuend ist immer die größte der drei Zahlen."]],
        l: `${d} + ${b} = ${b + d}, denn ${b + d} − ${b} = ${d}.`,
      };
    },
    () => {
      const [a, d] = bis(
        () => [z(240, 960), z(105, 780)],
        ([a, d]) => a - d > 30 && a - d != d,
      );
      return {
        f: `Der Minuend ist ${a}, der Differenzwert ist ${d}. Wie heißt der Subtrahend?`,
        a: a - d,
        h: `Schreib auf: ${a} − ? = ${d}. Wie viel musst du wegnehmen?`,
        x: [[a + d, "Das wäre größer als der Minuend. So viel kannst du nicht wegnehmen."]],
        l: `${a} − ${d} = ${a - d}, denn ${a} − ${a - d} = ${d}.`,
      };
    },
    () => {
      const [a, c] = bis(
        () => [z(11, 39) * 10, z(21, 49) * 10],
        ([a, c]) => a != c && a + c != 500,
      );
      return {
        f: `Drei Summanden haben zusammen den Summenwert 1000. Der 1. Summand ist ${a}, der 3. Summand ist ${c}. Wie heißt der 2. Summand?`,
        a: 1000 - a - c,
        h: "Zähle die beiden Summanden zusammen, die du kennst. Wie viel fehlt dann noch bis 1000?",
        x: [[a + c, "So viel sind der 1. und der 3. Summand zusammen. Wie viel fehlt noch bis 1000?"]],
        l: `${a} + ${c} = ${a + c}, und 1000 − ${a + c} = ${1000 - a - c}.`,
      };
    },
    () => {
      const [a, d] = [z(140, 460), z(25, 95)];
      const mehr = halb();
      const b = mehr ? a + d : a - d;
      return {
        f: `Der 1. Summand ist ${a}. Der 2. Summand ist um ${d} ${mehr ? "größer" : "kleiner"}. Berechne den Summenwert.`,
        a: a + b,
        h: "Rechne zuerst den 2. Summanden aus. Danach kommt erst die Summe.",
        x: [[b, "Das ist erst der 2. Summand. Gesucht ist, was beide zusammen ergeben."]],
        l: `2. Summand: ${a} ${mehr ? "+" : "−"} ${d} = ${b}. Summenwert: ${a} + ${b} = ${a + b}.`,
      };
    },
    () => {
      const [a, b] = [z(41, 99) * 10, z(11, 37) * 10];
      return {
        f: `Subtrahiere vom Vorgänger von ${a} den Nachfolger von ${b}.`,
        a: a - b - 2,
        h: "Schreib beide Zahlen zuerst auf: Der Vorgänger ist eins kleiner, der Nachfolger eins größer.",
        x: [[a - b, `Das wäre ${a} − ${b}. Nimm den Vorgänger und den Nachfolger.`]],
        l: `${a - 1} − ${b + 1} = ${a - b - 2}`,
      };
    },
    () => {
      const d = z(12, 48) * 5;
      return {
        f: `Der Subtrahend ist um ${d} kleiner als der Minuend. Wie groß ist der Differenzwert?`,
        a: d,
        h: `Probier es mit einem Zahlenbeispiel: Der Minuend ist 500. Wie heißt dann der Subtrahend?`,
        l: `Zum Beispiel 500 − ${500 - d} = ${d}. Der Differenzwert sagt immer, um wie viel sich die beiden unterscheiden.`,
      };
    },
  ];

  TRAINING.neu("fachwort", {
    titel: "Fachbegriffe",
    stufen: [
      () => (halb() ? benenne() : auftrag(false)),
      () => (Math.random() < 0.25 ? benenne() : auftrag(true)),
      () => aus(schwereWorte)(),
    ],
  });

  /* ---------- 3.1 Umkehraufgaben und Zahlenmauern ---------- */
  const fehlt = (kl, gr) => {
    const [a, b] = bis(
      () => [z(kl, gr), z(kl, gr)],
      ([a, b]) => a != b,
    );
    const c = a + b;
    const frage = s => `Welche Zahl gehört in das Kästchen? <span class="ma-term">${s}</span>`;
    return aus([
      () => ({
        f: frage(`${LEER} + ${b} = ${c}`),
        a,
        h: "Die Umkehrung von plus ist minus. Rechne von hinten nach vorn.",
        x: [[c + b, "Dann würde links viel mehr herauskommen. Hier musst du rückwärts rechnen."]],
        l: `${c} − ${b} = ${a}`,
      }),
      () => ({
        f: frage(`${a} + ${LEER} = ${c}`),
        a: b,
        h: `Wie viel fehlt von ${a} bis ${c}?`,
        x: [[c + a, "Dann würde links viel mehr herauskommen. Hier musst du rückwärts rechnen."]],
        l: `${c} − ${a} = ${b}`,
      }),
      () => ({
        f: frage(`${LEER} − ${b} = ${a}`),
        a: c,
        h: "Die Umkehrung von minus ist plus. Rechne von hinten nach vorn.",
        x: [[Math.abs(a - b), "Mach die Probe: Setz deine Zahl in das Kästchen ein."]],
        l: `${a} + ${b} = ${c}`,
      }),
      () => ({
        f: frage(`${c} − ${LEER} = ${b}`),
        a,
        h: `Wie viel musst du von ${c} wegnehmen, damit ${b} übrig bleibt?`,
        x: [[c + b, `So viel kannst du von ${c} nicht wegnehmen.`]],
        l: `${c} − ${b} = ${a}, denn ${c} − ${a} = ${b}.`,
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

  const mauer = (n, kl, gr, viele) => {
    const m = ganzeMauer(Array.from({ length: n }, () => z(kl, gr)));
    const alle = m.flatMap((R, r) => R.map((_, c) => `${r},${c}`));
    // Mindestens ein Stein unten fehlt, sonst geht es nur nach oben
    const offen = bis(
      () => misch(alle).slice(0, viele),
      O => O.some(k => +k[0] == n - 1) && fuellbar(m, O),
    ).sort();
    return {
      f: "Jeder Stein ist die Summe der beiden Steine darunter. Fülle die Mauer aus.",
      art: "mauer",
      m,
      offen,
      h: "Such drei Steine, die zusammengehören und von denen du zwei kennst. Nach oben rechnest du plus, nach unten minus.",
      l: "Nach oben plus, nach unten minus: So findest du jeden Stein.",
    };
  };

  TRAINING.neu("umkehr", {
    titel: "Rückwärts rechnen",
    stufen: [
      () => (halb() ? fehlt(12, 95) : mauer(3, 4, 30, 2)),
      () => (halb() ? fehlt(105, 490) : mauer(3, 25, 99, 3)),
      () => {
        if (halb()) return mauer(4, 6, 40, 6);
        const [x, a, b] = bis(
          () => [z(40, 190), z(15, 85), z(12, 75)],
          ([x, a, b]) => a != b && x + a - b > 20,
        );
        const e = x + a - b;
        return {
          f: `Ich denke mir eine Zahl. Zuerst addiere ich ${a}, danach subtrahiere ich ${b}. Jetzt habe ich ${e}. Welche Zahl habe ich mir gedacht?`,
          a: x,
          h: `Fang hinten an, bei der ${e}. Was musst du rückgängig machen, und in welcher Reihenfolge?`,
          x: [
            [e + a - b, "Du hast vorwärts gerechnet. Rückwärts wird aus plus minus und aus minus plus."],
            [e - a - b, "Auch das Subtrahieren musst du umkehren: Aus minus wird plus."],
          ],
          l: `${e} + ${b} = ${e + b}, und ${e + b} − ${a} = ${x}.`,
        };
      },
    ],
  });

  /* ---------- 3.2 Schriftlich untereinander ---------- */
  const spalte = (L, i) => L.filter(x => i < lang(x)).map(x => ziffer(x, i));

  const erklaerePlus = L => {
    const i = merk(L).findIndex((m, k) => k && m) - 1;
    if (i < 0) return "Keine Spalte kommt über 9, es gibt also keinen Übertrag.";
    const s = spalte(L, i).reduce((a, b) => a + b, 0);
    return `${name(i)}: ${spalte(L, i).join(" + ")} = ${s}. Schreib ${s % 10} und merke dir ${Math.floor(s / 10)}.`;
  };

  const erklaereMinus = ([a, b]) => {
    const i = geholt(a, b).indexOf(true) - 1;
    const [o, u] = [ziffer(a, i), ziffer(b, i)];
    const k = geholt(a, b);
    let j = i + 1;
    while (!ziffer(a, j)) j++;
    const woher =
      j == i + 1
        ? `Hol dir einen ${name(i + 1)}`
        : `Bei den ${name(i + 1)}n liegt nichts, also fängst du bei den ${name(j)}n an`;
    return `${name(i)}: ${o} − ${u} geht nicht. ${woher}: ${10 + o - k[i]} − ${u} = ${10 + o - k[i] - u}.`;
  };

  const plus = L => ({
    f: `Berechne ${L.map(de).join(" + ")}.`,
    art: "schrift",
    z: L,
    op: "+",
    a: ergebnis(L, "+"),
    h: "Fang rechts an. Kommt mehr als 9 heraus, merkst du dir den Übertrag in der nächsten Spalte.",
    x: typisch(L, "+"),
    l: erklaerePlus(L),
  });

  const minus = L => ({
    f: `Berechne ${L.map(de).join(" − ")}.`,
    art: "schrift",
    z: L,
    op: "−",
    a: ergebnis(L, "−"),
    h: "Ist die Ziffer oben zu klein? Dann tippe links daneben und hol dir von dort zehn.",
    x: typisch(L, "−"),
    l: erklaereMinus(L),
  });

  const uebertraege = L => merk(L).filter(Boolean).length;
  const holungen = L => geholt(...L).filter(Boolean).length;

  TRAINING.neu("schrift-plus", {
    titel: "Schriftlich addieren",
    stufen: [
      () =>
        plus(
          bis(
            () => [z(124, 780), z(105, 690)],
            L => uebertraege(L) == 1,
          ),
        ),
      () =>
        plus(
          bis(
            () => misch([z(3200, 89000), z(460, 9800)]),
            L => uebertraege(L) >= 2 && lang(L[0]) != lang(L[1]),
          ),
        ),
      () =>
        plus(
          bis(
            () => misch([z(12000, 480000), z(2300, 98000), z(170, 9900)]),
            L => uebertraege(L) >= 3,
          ),
        ),
    ],
  });

  TRAINING.neu("schrift-minus", {
    titel: "Schriftlich subtrahieren",
    stufen: [
      () =>
        minus(
          bis(
            () => [z(310, 980), z(106, 760)],
            ([a, b]) => a - b > 60 && holungen([a, b]) == 1,
          ),
        ),
      () =>
        minus(
          bis(
            () => [z(2100, 98000), z(380, 9700)],
            ([a, b]) => a - b > 500 && holungen([a, b]) >= 2 && !String(a).includes("0"),
          ),
        ),
      () =>
        minus(
          bis(
            () => [
              aus([z(2, 9) * 1000 + z(1, 9), z(11, 89) * 100 + z(0, 9), z(2, 9) * 10000, z(103, 980) * 100]),
              z(380, 19000),
            ],
            ([a, b]) => a - b > 300 && holungen([a, b]) >= 3,
          ),
        ),
    ],
  });

  /* ---------- 3.2 Nebeneinander ---------- */
  const reihe = (L, op) => ({
    f: "Berechne, ohne untereinander zu schreiben.",
    art: "neben",
    z: L,
    op,
    a: ergebnis(L, op),
    h: "Die letzten Ziffern gehören zusammen: Das sind die Einer. Von dort gehst du Stelle für Stelle nach links.",
    x: typisch(L, op),
    l: op == "+" ? erklaerePlus(L) : erklaereMinus(L),
  });

  TRAINING.neu("neben", {
    titel: "Nebeneinander rechnen",
    stufen: [
      () =>
        reihe(
          bis(
            () => [z(124, 890), z(115, 870)],
            L => uebertraege(L) >= 1,
          ),
          "+",
        ),
      () =>
        halb()
          ? reihe(
              bis(
                () => misch([z(2400, 39000), z(230, 980)]),
                L => uebertraege(L) >= 1,
              ),
              "+",
            )
          : reihe(
              bis(
                () => [z(1300, 9800), z(125, 970)],
                L => holungen(L) >= 1,
              ),
              "−",
            ),
      () =>
        halb()
          ? reihe(
              bis(
                () => misch([z(1200, 9800), z(230, 980), z(12, 99)]),
                L => uebertraege(L) >= 2,
              ),
              "+",
            )
          : reihe(
              bis(
                () => [z(12, 99) * 1000 + z(0, 9), z(1300, 9900)],
                L => L[0] - L[1] > 300 && holungen(L) >= 3,
              ),
              "−",
            ),
    ],
  });

  /* ---------- 3.2 Fehlende Ziffern ---------- */
  // In jeder gewählten Spalte fehlt genau eine Ziffer. Dann gibt es nur eine Lösung.
  const verwischt = (L, op, viele) => {
    const a = ergebnis(L, op);
    const n = Math.max(lang(a), lang(L[0]));
    const S = misch(Array.from({ length: n }, (_, i) => i)).slice(0, viele);
    const offen = S.map(i =>
      aus([...L.flatMap((x, r) => (i < lang(x) ? [`${r},${i}`] : [])), ...(i < lang(a) ? [`e,${i}`] : [])]),
    );
    return {
      f: "Hier sind Ziffern verwischt. Welche waren es?",
      art: "schrift",
      z: L,
      op,
      a,
      offen,
      h:
        op == "+"
          ? "Fang bei den Einern an. Welche Ziffer fehlt, damit es passt? Vergiss den Übertrag nicht."
          : "Fang bei den Einern an. Prüfe bei jeder Spalte, ob du dafür einen holen musst.",
      l: `Die Probe zeigt es: ${op == "+" ? `${de(a)} − ${de(L[1])} = ${de(L[0])}` : `${de(a)} + ${de(L[1])} = ${de(L[0])}`}`,
    };
  };

  TRAINING.neu("ziffern", {
    titel: "Verwischte Ziffern",
    stufen: [
      () =>
        verwischt(
          bis(
            () => [z(124, 680), z(112, 310)],
            L => uebertraege(L) == 1,
          ),
          "+",
          2,
        ),
      () =>
        halb()
          ? verwischt(
              bis(
                () => [z(2100, 6900), z(1100, 5900)],
                L => uebertraege(L) >= 2 && L[0] + L[1] < 10000,
              ),
              "+",
              3,
            )
          : verwischt(
              bis(
                () => [z(420, 980), z(112, 380)],
                L => holungen(L) == 1,
              ),
              "−",
              3,
            ),
      () =>
        halb()
          ? verwischt(
              bis(
                () => [z(4100, 9800), z(3400, 9700)],
                L => uebertraege(L) >= 3 && L[0] + L[1] > 9999,
              ),
              "+",
              4,
            )
          : verwischt(
              bis(
                () => [z(4100, 9800), z(1200, 7900)],
                L => L[0] - L[1] > 1000 && holungen(L) >= 2,
              ),
              "−",
              4,
            ),
    ],
  });

  /* ---------- 3.2 Ziffernkarten ---------- */
  const KARTE = D => `<div class="ma-karten">${D.map(d => `<span>${d}</span>`).join("")}</div>`;
  const STELLIG = { 2: "zweistellige", 3: "dreistellige", 4: "vierstellige" };
  const alleZahlen = D => {
    if (D.length == 1) return [String(D[0])];
    return D.flatMap((d, i) => alleZahlen(D.filter((_, k) => k != i)).map(r => d + r));
  };

  const grossKlein = D => {
    const Z = alleZahlen(D)
      .filter(s => s[0] != "0")
      .map(Number);
    const [g, k] = [Math.max(...Z), Math.min(...Z)];
    const op = aus(["−", "−", "+"]);
    const null_ = D.includes(0);
    const schlecht = +[...D].sort((a, b) => a - b).join("");
    return {
      b: KARTE(D),
      f: `Bilde aus allen Karten die größte und die kleinste ${STELLIG[D.length]} Zahl. Berechne ${op == "+" ? "ihre Summe" : "ihre Differenz"}.`,
      a: op == "+" ? g + k : g - k,
      h: `Für die größte Zahl kommt die größte Ziffer nach vorn. ${null_ ? "Für die kleinste auch die kleinste, aber eine 0 darf nicht ganz vorn stehen." : "Für die kleinste ist es umgekehrt."} Rechne schriftlich.`,
      x: [
        ...(null_
          ? [
              [
                op == "+" ? g + schlecht : g - schlecht,
                "Mit der 0 ganz vorn hat die Zahl eine Stelle weniger.",
              ],
            ]
          : []),
        [op == "+" ? g - k : g + k, op == "+" ? "Gesucht ist die Summe." : "Gesucht ist die Differenz."],
      ],
      l: `${g} ${op} ${k} = ${op == "+" ? g + k : g - k}`,
    };
  };

  const zweiZweier = D => {
    const P = alleZahlen(D).map(s => [+s.slice(0, 2), +s.slice(2)]);
    const klein = halb();
    const [a, b] = P.reduce((m, p) => {
      const v = ([x, y]) => (klein ? (x > y ? y - x : -1e9) : x + y);
      return v(p) > v(m) ? p : m;
    });
    return {
      b: KARTE(D),
      f: `Lege mit allen vier Karten zwei zweistellige Zahlen. ${klein ? "Wie groß ist ihre Differenz mindestens?" : "Wie groß kann ihre Summe höchstens werden?"}`,
      a: klein ? a - b : a + b,
      h: klein
        ? "Die Zehner sollen nah beieinander liegen. Und welche Einer machen die größere Zahl klein und die kleinere groß?"
        : "Welche zwei Ziffern gehören an die Zehnerstelle, damit beide Zahlen groß werden?",
      l: klein
        ? `Zum Beispiel ${a} − ${b} = ${a - b}. Kleiner geht es nicht.`
        : `Zum Beispiel ${a} + ${b} = ${a + b}. Mehr geht nicht.`,
    };
  };

  const ziehe = (n, von = 1) => misch(Array.from({ length: 10 - von }, (_, i) => i + von)).slice(0, n);

  TRAINING.neu("kartenrechnen", {
    titel: "Ziffernkarten",
    stufen: [
      () => grossKlein(ziehe(3)),
      () => grossKlein(halb() ? ziehe(4) : misch([0, ...ziehe(2)])),
      () => (halb() ? zweiZweier(ziehe(4)) : grossKlein(misch([0, ...ziehe(3)]))),
    ],
  });

  /* ---------- 3.3 Klammern ---------- */
  const ohne = s => s.replace(/[()[\]]/g, "");
  const kette = s => RECHNEN.schritte(s).slice(1).join(" = ");

  const klammer = (bau, ok = () => true) => {
    const s = bis(bau, s => {
      const S = RECHNEN.schritte(s);
      // Nirgends darf etwas Negatives oder Null herauskommen
      return !S.some(x => x.includes("-") || /(^|\D)0(\D|$)/.test(x)) && teile(s) && ok(s);
    });
    const ohneKlammer = wert(ohne(s));
    return {
      f: `Berechne <span class="ma-term">${s}</span>.`,
      a: wert(s),
      h: /\[/.test(s)
        ? "Fang ganz innen an, bei der runden Klammer. Schreib den Rest immer mit ab."
        : "Zuerst kommt, was in der Klammer steht. Danach rechnest du von links nach rechts.",
      x:
        ohneKlammer == wert(s)
          ? []
          : [[ohneKlammer, "So kommt es heraus, wenn man die Klammer übersieht. Rechne sie zuerst aus."]],
      l: `${s} = ${kette(s)}`,
    };
  };

  // Kein Zwischenergebnis darf negativ werden, auch nicht von links nach rechts
  const teile = s => {
    const k = n => {
      if (n.n != null) return n.n;
      const [l, r] = [k(n.l), k(n.r)];
      const w = n.op == "+" ? l + r : l - r;
      return l <= 0 || r <= 0 || w <= 0 ? NaN : w;
    };
    return !isNaN(k(RECHNEN.lesen(s)));
  };

  TRAINING.neu("klammern", {
    titel: "Zuerst die Klammer",
    stufen: [
      () =>
        klammer(
          aus([
            () => `${z(45, 99)} − (${z(15, 40)} − ${z(3, 14)})`,
            () => `${z(45, 99)} − (${z(8, 30)} + ${z(5, 25)})`,
            () => `${z(20, 60)} + (${z(20, 50)} − ${z(3, 19)})`,
            () => `(${z(50, 99)} − ${z(12, 45)}) + ${z(8, 30)}`,
          ]),
        ),
      () =>
        klammer(
          aus([
            () => `(${z(33, 90)} + ${z(15, 60)}) − (${z(30, 70)} − ${z(5, 25)})`,
            () => `${z(120, 260)} − (${z(40, 90)} − ${z(8, 35)}) + ${z(10, 60)}`,
            () => `${z(150, 320)} − (${z(25, 70)} + ${z(30, 60)}) − ${z(5, 30)}`,
            () => `(${z(140, 390)} − ${z(45, 120)}) − (${z(20, 60)} + ${z(11, 30)})`,
          ]),
        ),
      () =>
        klammer(
          aus([
            () => `${z(60, 150)} + [${z(90, 260)} − (${z(50, 80)} − ${z(11, 45)})]`,
            () => `[${z(140, 290)} − (${z(25, 60)} + ${z(15, 40)})] − ${z(10, 40)}`,
            () => `${z(300, 490)} − [${z(60, 99)} + (${z(50, 90)} − ${z(12, 45)})]`,
            () => `[${z(150, 260)} − (${z(70, 95)} − ${z(21, 60)})] − (${z(12, 40)} + ${z(11, 30)})`,
          ]),
        ),
    ],
  });

  const baumFrage = () => {
    const bau = aus([
      (a, b, c) => [`${a} − (${b} − ${c})`, `${a} − ${b} − ${c}`, `${a} + (${b} − ${c})`],
      (a, b, c) => [`${a} − ${b} − ${c}`, `${a} − (${b} − ${c})`, `${a} + (${b} − ${c})`],
      (a, b, c) => [`${a} − (${b} + ${c})`, `${a} − ${b} + ${c}`, `(${a} + ${b}) − ${c}`],
      (a, b, c) => [`${a} − ${b} + ${c}`, `${a} − (${b} + ${c})`, `${a} + (${b} − ${c})`],
    ]);
    const L = bis(
      () => bau(z(60, 120), z(21, 48), z(5, 20)),
      L => L.every(teile) && verschieden(L.map(wert)),
    );
    return {
      f: "Welcher Rechenausdruck passt zu diesem Rechenbaum?",
      b: baum(L[0], { leer: true }),
      ...waehle(L),
      h: "Schau, welche zwei Zahlen zuerst zusammenkommen. Genau sie gehören in die Klammer, wenn sie nicht sowieso zuerst dran sind.",
      l: `${L[0]}, denn ${/\(/.test(L[0]) ? "zuerst wird rechts gerechnet, also braucht es die Klammer" : "es geht von links nach rechts, ganz ohne Klammer"}.`,
    };
  };

  const setze = n => {
    const t = bis(
      () => {
        const Z = Array.from({ length: n }, (_, i) => (i ? z(4, 30) : z(50, 99)));
        const d = Z.map((x, i) => (i ? `${aus(["−", "−", "+"])} ${x}` : x)).join(" ");
        const k = aus(
          n == 4
            ? [
                [1, 2],
                [2, 3],
                [1, 3],
              ]
            : [
                [1, 2],
                [2, 3],
                [3, 4],
                [1, 3],
                [2, 4],
              ],
        );
        return { d, k, s: RECHNEN.geklammert(d, ...k) };
      },
      ({ d, s }) => teile(d) && teile(s) && wert(d) != wert(s),
    );
    return {
      f: "Setze eine Klammer, damit es stimmt. Tippe dazu die erste und die letzte Zahl an, die in die Klammer kommen.",
      art: "klammer",
      d: t.d,
      k: t.k,
      a: wert(t.s),
      h: `Ohne Klammer kommt ${wert(t.d)} heraus. Eine Klammer ändert nur etwas, wenn vor ihr ein Minus steht.`,
      x: [[() => true, s => `So kommt ${wert(s)} heraus. Gesucht ist ${wert(t.s)}.`]],
      l: `${t.s} = ${kette(t.s)}`,
    };
  };

  TRAINING.neu("klammer-setzen", {
    titel: "Klammern setzen",
    stufen: [baumFrage, () => setze(4), () => setze(5)],
  });

  /* ---------- 3.4 Vorteilhaft rechnen ---------- */
  // Zwei Zahlen, die zusammen einen ganzen Hunderter oder Zehner ergeben
  const freunde = voll => {
    const a = bis(
      () => z(11, voll - 11),
      x => x % 10 && x != voll / 2,
    );
    return [a, voll - a];
  };

  const ersteZwei = () => {
    const [a, b] = freunde(100);
    const c = bis(
      () => z(12, 89),
      x => x % 10 && (x + a) % 10 && (x + b) % 10 && x != a && x != b,
    );
    const L = misch([a, c, b]);
    return {
      f: `Du willst <b>${L.join(" + ")}</b> im Kopf rechnen. Welche beiden Zahlen nimmst du zuerst?`,
      ...waehle([`${a} und ${b}`, `${a} und ${c}`, `${c} und ${b}`]),
      h: "Such zwei Zahlen, deren Einer zusammen 10 ergeben.",
      l: `${a} + ${b} = 100. Dann ist es leicht: 100 + ${c} = ${100 + c}.`,
    };
  };

  const geschickt = L => {
    const s = L.reduce((a, b) => a + b, 0);
    return {
      f: `Rechne geschickt im Kopf: <span class="ma-term">${L.join(" + ")}</span>`,
      a: s,
      h: "Such Paare, die zusammen einen ganzen Hunderter ergeben. Die Reihenfolge darfst du ändern.",
      x: [
        [s - 100, "Da fehlt ein Hunderter. Hast du bei einem Paar den Übertrag vergessen?"],
        [s + 100, "Das ist ein Hunderter zu viel. Zähle die Paare noch einmal."],
        [s - 10, "Da fehlt ein Zehner. Ergeben deine Paare wirklich genau 100?"],
        [s + 10, "Das ist ein Zehner zu viel. Ergeben deine Paare wirklich genau 100?"],
      ],
    };
  };

  const gesetz = () => {
    const [a, b] = freunde(100);
    const c = bis(
      () => z(12, 48),
      x => x != a && x != b,
    );
    const L = aus(
      [
        [0, `${a} + ${c} + ${b} = ${a} + ${b} + ${c}`, "Zwei Summanden haben den Platz getauscht."],
        [
          1,
          `(${c} + ${a}) + ${b} = ${c} + (${a} + ${b})`,
          "Die Reihenfolge ist gleich geblieben, nur die Klammer steht woanders.",
        ],
        [
          2,
          `${100 + c} − (${a} − ${c}) = (${100 + c} − ${a}) − ${c}`,
          "Beim Subtrahieren darf man Klammern nicht einfach verschieben.",
        ],
      ].filter(([i]) => i < 2 || a - c > 5),
    );
    const w = ["Kommutativgesetz", "Assoziativgesetz", "Das stimmt gar nicht."];
    return {
      f: `<span class="ma-term">${L[1]}</span><br>Welches Gesetz steckt dahinter?`,
      w,
      a: L[0],
      h: "Kommutativ heißt vertauschen, assoziativ heißt verbinden. Und achte auf das Rechenzeichen!",
      l: L[2],
    };
  };

  TRAINING.neu("freunde", {
    titel: "Zahlen, die zusammenpassen",
    stufen: [
      ersteZwei,
      () => {
        if (Math.random() < 0.3) return gesetz();
        const [a, b] = freunde(100);
        const [c, d] = bis(
          () => freunde(100),
          P => !P.includes(a) && !P.includes(b) && (P[0] + a) % 10 && (P[0] + b) % 10,
        );
        const mehr = z(0, 1) * 100;
        return {
          ...geschickt(
            bis(
              () => misch([a + mehr, b, c, d]),
              L => (L[0] + L[1]) % 10 && (L[2] + L[3]) % 10,
            ),
          ),
          l: `${a + mehr} + ${b} = ${100 + mehr} und ${c} + ${d} = 100, zusammen ${200 + mehr}.`,
        };
      },
      () => {
        if (halb()) {
          // Zuerst abziehen, was hinten gleich ist
          const [a, r, b] = bis(
            () => [z(3, 9) * 100, z(21, 89), z(145, 899)],
            ([, r, b]) => r % 10 && b % 10 && (r + b) % 10,
          );
          return {
            f: `Rechne geschickt im Kopf: <span class="ma-term">${a + r} + ${b} − ${r}</span>`,
            a: a + b,
            h: `Musst du wirklich zuerst die ${b} addieren? Schau, was die erste und die letzte Zahl gemeinsam haben.`,
            x: [[a + b + 2 * r, `Die ${r} wird abgezogen, nicht addiert.`]],
            l: `${a + r} − ${r} = ${a}, und ${a} + ${b} = ${a + b}.`,
          };
        }
        const [a, b] = freunde(100);
        const [c, d] = bis(
          () => freunde(200),
          P =>
            !P.includes(a) && !P.includes(b) && P[0] > 20 && P[1] > 20 && (P[0] + a) % 10 && (P[0] + b) % 10,
        );
        const e = z(3, 9) * 10 + z(1, 9);
        return {
          ...geschickt(misch([a, b, c, d, e])),
          l: `${a} + ${b} = 100 und ${c} + ${d} = 200, dazu ${e}: ${300 + e}.`,
        };
      },
    ],
  });

  const nah = () => {
    const h = z(1, 8) * 100;
    const k = z(1, 3);
    return [h, k, h - k];
  };

  TRAINING.neu("fast-rund", {
    titel: "Fast rund",
    stufen: [
      () => {
        const [h, k, n] = nah();
        const b = z(24, 88);
        const plus = halb();
        const a = plus ? b : h + b;
        const [s, r, f1, f2] = plus
          ? [`${n} + ${a}`, `${h} + ${a} − ${k}`, `${h} + ${a} + ${k}`, `${h} − ${a} − ${k}`]
          : [`${a} − ${n}`, `${a} − ${h} + ${k}`, `${a} − ${h} − ${k}`, `${a} + ${h} − ${k}`];
        return {
          f: `Wie rechnest du <b>${s}</b> geschickt im Kopf?`,
          ...waehle([r, f1, f2]),
          h: `${n} ist fast ${h}. Mit ${h} rechnest du um ${k} zu viel. Wie gleichst du das wieder aus?`,
          l: plus
            ? `${h} statt ${n} ist um ${k} zu viel addiert, also zieh ${k} wieder ab: ${n + a}.`
            : `${h} statt ${n} ist um ${k} zu viel abgezogen, also gib ${k} zurück: ${a - n}.`,
        };
      },
      () => {
        const [h, k, n] = nah();
        const b = z(124, 890);
        if (halb())
          return {
            f: `Rechne geschickt im Kopf: <span class="ma-term">${n} + ${b}</span>`,
            a: n + b,
            h: `Rechne mit ${h} statt ${n}. Um wie viel musst du danach ausgleichen?`,
            x: [
              [h + b + k, `Du hast mit ${h} schon ${k} zu viel addiert. Zieh sie wieder ab.`],
              [h + b, `Das ist ${h} + ${b}. Jetzt noch ausgleichen!`],
            ],
            l: `${h} + ${b} = ${h + b}, und ${h + b} − ${k} = ${n + b}.`,
          };
        const a = h + b;
        return {
          f: `Rechne geschickt im Kopf: <span class="ma-term">${a} − ${n}</span>`,
          a: a - n,
          h: `Rechne mit ${h} statt ${n}. Um wie viel musst du danach ausgleichen?`,
          x: [
            [
              a - h - k,
              `Du hast mit ${h} schon ${k} zu viel abgezogen. Gib sie zurück, statt noch mehr abzuziehen.`,
            ],
            [a - h, `Das ist ${a} − ${h}. Jetzt noch ausgleichen!`],
          ],
          l: `${a} − ${h} = ${a - h}, und ${a - h} + ${k} = ${a - n}.`,
        };
      },
      () => {
        if (halb()) {
          // Beide Zahlen um gleich viel verschieben: Der Unterschied bleibt
          const [h, k, n] = nah();
          const a = bis(
            () => h + z(135, 480),
            x => (x + k) % 10,
          );
          return {
            f: `Welche Rechnung hat denselben Wert wie <b>${a} − ${n}</b>, geht im Kopf aber leichter?`,
            ...waehle([`${a + k} − ${h}`, `${a - k} − ${h}`, `${a} − ${h}`, `${a + k} − ${n}`]),
            h: "Denk an den Abstand auf dem Zahlenstrahl. Was passiert mit ihm, wenn beide Zahlen gleich weit wandern?",
            l: `Beide Zahlen werden um ${k} größer, der Abstand bleibt: ${a + k} − ${h} = ${a - n}.`,
          };
        }
        const [h1, k1, n1] = nah();
        const [h2, k2, n2] = bis(nah, ([h, , n]) => h != h1 && n != n1);
        const b = z(21, 89);
        return {
          f: `Rechne geschickt im Kopf: <span class="ma-term">${n1} + ${b} + ${n2}</span>`,
          a: n1 + n2 + b,
          h: `Rechne mit ${h1} und ${h2}. Wie viel ist das zusammen zu viel?`,
          x: [
            [h1 + h2 + b, "Das ist mit den runden Zahlen gerechnet. Jetzt noch ausgleichen!"],
            [h1 + h2 + b + k1 + k2, "Mit den runden Zahlen hast du zu viel addiert. Zieh es wieder ab."],
          ],
          l: `${h1} + ${h2} + ${b} = ${h1 + h2 + b}. Das sind ${k1 + k2} zu viel, also ${n1 + n2 + b}.`,
        };
      },
    ],
  });

  /* ---------- 3.5 Überschlag ---------- */
  const auf = (n, s) => MZ.runde(n, s);

  TRAINING.neu("ueberschlag", {
    titel: "Überschlagen",
    stufen: [
      () => {
        const [a, b] = bis(
          () => [z(215, 890), z(115, 690)],
          ([a, b]) => [a, b].every(n => Math.abs((n % 100) - 50) > 12 && n % 100) && a - b > 150,
        );
        const op = aus(["+", "−"]);
        const [p, q] = [auf(a, 2), auf(b, 2)];
        const anders = n => (n > auf(n, 2) ? auf(n, 2) + 100 : auf(n, 2) - 100);
        return {
          f: `Welcher Überschlag passt am besten zu <b>${a} ${op} ${b}</b>?`,
          ...waehle([`${p} ${op} ${q}`, `${anders(a)} ${op} ${q}`, `${p} ${op} ${anders(b)}`]),
          h: "Runde beide Zahlen auf Hunderter. Wo liegt jede näher dran?",
          l: `${a} ≈ ${p} und ${b} ≈ ${q}, also ungefähr ${op == "+" ? p + q : p - q}.`,
        };
      },
      () => {
        const s = aus([2, 3]);
        const e = 10 ** s;
        const L = bis(
          () => Array.from({ length: 3 }, () => z(11 * (e / 10), 79 * (e / 10)) + z(1, e / 10 - 1)),
          L => L.every(n => Math.abs((n % e) - e / 2) > e / 12),
        );
        const R = L.map(n => auf(n, s));
        const genau = L.reduce((a, b) => a + b, 0);
        const u = R.reduce((a, b) => a + b, 0);
        return {
          f: `Runde jede Zahl auf ${s == 2 ? "Hunderter" : "Tausender"} und überschlage: <span class="ma-term">${L.map(de).join(" + ")}</span>`,
          a: u,
          h: `Zuerst runden, dann rechnen. Die erste Zahl wird zu ${de(R[0])}.`,
          x:
            genau == u
              ? []
              : [
                  [
                    genau,
                    "Das ist das genaue Ergebnis. Beim Überschlag rechnest du mit den gerundeten Zahlen.",
                  ],
                ],
          l: `${R.map(de).join(" + ")} = ${de(u)}`,
        };
      },
      () => {
        // Aus vier Rechnungen die passende finden, ohne alle auszurechnen
        const ziel = z(3, 9) * 100;
        const bau = d => {
          const w = ziel + d + z(-18, 18);
          const b = z(112, 480);
          return halb() || w - b < 60 ? `${w + b} − ${b}` : `${w - b} + ${b}`;
        };
        const L = bis(
          () => [bau(0), bau(200), bau(-200), bau(400)],
          L => L.every(s => wert(s) > 40) && verschieden(L),
        );
        return {
          f: `Welche Rechnung ergibt ungefähr <b>${ziel}</b>? Überschlage nur.`,
          ...waehle(L),
          h: "Runde jede Zahl auf Hunderter. Das reicht, um die richtige zu finden.",
          l: `${L[0]} ergibt genau ${wert(L[0])}. Die anderen liegen mindestens um ${Math.min(...L.slice(1).map(s => Math.abs(wert(s) - ziel)))} daneben.`,
        };
      },
    ],
  });

  TRAINING.neu("kannsein", {
    titel: "Kann das stimmen?",
    stufen: [0, 1, 2].map(stufe => () => {
      const [lo, hi] = [
        [130, 890],
        [1200, 8900],
        [12000, 89000],
      ][stufe];
      const op = aus(["+", "−"]);
      const s = lang(lo) - 1;
      const rund = L =>
        ergebnis(
          L.map(n => auf(n, s)),
          op,
        );
      // Der Überschlag soll gut passen, sonst ist er keine Hilfe
      const [a, b] = bis(
        () => [z(lo, hi), z(lo, hi)],
        L => L[0] - L[1] > lo && ergebnis(L, op) % 10 && Math.abs(rund(L) - ergebnis(L, op)) < 0.12 * rund(L),
      );
      const r = ergebnis([a, b], op);
      const art = z(0, 2); // 0 Einer falsch, 1 Größe falsch, 2 richtig
      const g = 10 ** (lang(lo) - 1);
      const e = bis(
        () => (art == 2 ? r : art == 0 ? r - (r % 10) + z(0, 9) : r + aus([-1, 1]) * z(4, 7) * g),
        n => n > 0 && (art == 2 || (art == 0 ? n != r : n > lo / 4 && Math.abs(n - r) > 0.35 * r)),
      );
      const [x, y] = [a % 10, b % 10];
      const einer =
        op == "+"
          ? `${x} + ${y} = ${x + y}`
          : x >= y
            ? `${x} − ${y} = ${x - y}`
            : `${x + 10} − ${y} = ${x + 10 - y}`;
      const u = rund([a, b]);
      return {
        f: `Prüfe, ohne genau zu rechnen: Kann <b>${de(a)} ${op} ${de(b)} = ${de(e)}</b> stimmen?`,
        w: [
          "Nein, die letzte Ziffer passt nicht.",
          "Nein, das Ergebnis ist viel zu groß oder zu klein.",
          "Ja, Überschlag und letzte Ziffer passen.",
        ],
        a: art,
        h: "Mach zwei schnelle Proben: Überschlage mit gerundeten Zahlen, und rechne nur die Einer aus.",
        l: [
          `Einer: ${einer}. Das Ergebnis muss mit ${r % 10} enden.`,
          `Der Überschlag sagt ungefähr ${de(u)}. Davon ist ${de(e)} weit weg.`,
          `Überschlag ungefähr ${de(u)}, und die Einer passen auch: ${einer}.`,
        ][art],
      };
    }),
  });

  /* ---------- 3.5 Sachaufgaben ---------- */
  const SACH = [
    [
      () => {
        const [p, n] = [z(24, 48) * 10, z(113, 225)];
        return {
          f: `Auf der Fähre ist Platz für ${p} Personen. ${n} sind schon an Bord. Wie viele passen noch hinein?`,
          a: p - n,
          h: "Ein Teil der Plätze ist schon besetzt. Musst du dazuzählen oder abziehen?",
          x: [[p + n, `Dann wären mehr als ${p} Personen an Bord. So viele Plätze gibt es nicht.`]],
          l: `${p} − ${n} = ${p - n}`,
        };
      },
      () => {
        const [a, b] = [z(86, 195), z(112, 240)];
        return {
          f: `Die „Plusminus“ fährt am Montag ${a} km und am Dienstag ${b} km. Wie viele Kilometer sind das zusammen?`,
          e: "km",
          a: a + b,
          h: "Zusammen heißt: Beide Strecken hängen aneinander.",
          l: `${a} + ${b} = ${a + b}`,
        };
      },
      () => {
        const [t, b] = [z(56, 138), z(840, 1690)];
        return {
          f: `Der Leuchtturm ist ${t} m hoch, der Berg dahinter ${b} m. Um wie viele Meter ist der Berg höher?`,
          e: "m",
          a: b - t,
          h: "Um wie viel höher: Gefragt ist der Unterschied.",
          x: [[b + t, "So hoch wäre der Turm oben auf dem Berg. Gefragt ist der Unterschied."]],
          l: `${b} − ${t} = ${b - t}`,
        };
      },
      () => {
        const [k, r] = [z(21, 39) * 10, z(34, 128)];
        return {
          f: `${"Ham Ster"} hat ${k} Kekse gebacken. Am Abend sind noch ${r} da. Wie viele wurden gegessen?`,
          a: k - r,
          h: "Überlege rückwärts: Wie viele fehlen am Abend?",
          x: [[k + r, "So viele Kekse gab es nie. Ein Teil ist weg."]],
          l: `${k} − ${r} = ${k - r}`,
        };
      },
      () => {
        const [b, n] = [z(860, 2490), z(115, 390)];
        return {
          f: `In der Schulbücherei stehen ${b} Bücher. Heute kommen ${n} neue dazu. Wie viele sind es dann?`,
          a: b + n,
          h: "Es werden mehr. Schreib die Zahlen untereinander.",
          l: `${b} + ${n} = ${b + n}`,
        };
      },
      () => {
        const [p, g] = [z(289, 540), z(112, 260)];
        return {
          f: `Ein Fahrrad kostet ${p} €. Du hast schon ${g} € gespart. Wie viel Geld fehlt dir noch?`,
          e: "€",
          a: p - g,
          h: "Wie weit ist es von deinem Geld bis zum Preis?",
          x: [[p + g, "So teuer ist das Rad nicht. Gefragt ist, was noch fehlt."]],
          l: `${p} − ${g} = ${p - g}`,
        };
      },
    ],
    [
      () => {
        const [p, a, b] = [z(48, 79), z(13, 24), z(11, 22)];
        return {
          f: `Ein Bus hat ${p} Plätze. An der ersten Haltestelle steigen ${a} Leute ein, an der zweiten ${b}. Wie viele Plätze sind dann noch frei?`,
          a: p - a - b,
          h: "Wie viele Leute sitzen am Ende im Bus? Und was ist gefragt?",
          x: [
            [a + b, "So viele Plätze sind besetzt. Gefragt sind die freien."],
            [p - a, "Das gilt nach der ersten Haltestelle. Es kommt noch eine zweite."],
          ],
          l: `${a} + ${b} = ${a + b}, und ${p} − ${a + b} = ${p - a - b}.`,
        };
      },
      () => {
        const [s, a, b] = [z(260, 420), z(64, 98), z(71, 119)];
        return {
          f: `Ein Buch hat ${s} Seiten. Am Samstag liest du ${a} Seiten, am Sonntag ${b}. Wie viele Seiten hast du noch vor dir?`,
          a: s - a - b,
          h: "Rechne zuerst aus, wie viele Seiten du schon gelesen hast.",
          x: [
            [a + b, "So viele Seiten hast du schon gelesen. Gefragt sind die, die noch fehlen."],
            [s - a, "Der Sonntag fehlt noch."],
          ],
          l: `${a} + ${b} = ${a + b}, und ${s} − ${a + b} = ${s - a - b}.`,
        };
      },
      () => {
        const [k, s, n] = [z(260, 480), z(67, 149), z(25, 64)];
        return {
          f: `In der Bordkasse sind ${k} €. Alba kauft ein Seil für ${s} € und bekommt für alte Netze ${n} €. Wie viel Geld ist jetzt in der Kasse?`,
          e: "€",
          a: k - s + n,
          h: "Einmal geht Geld heraus, einmal kommt Geld hinein.",
          x: [
            [k - s - n, `Für die Netze bekommt Alba Geld. Die ${n} € kommen dazu.`],
            [k - s, "Das ist der Stand nach dem Seil. Für die Netze kommt noch etwas dazu."],
            [k + s + n, "Das Seil muss Alba bezahlen. Dafür geht Geld aus der Kasse."],
          ],
          l: `${k} − ${s} = ${k - s}, und ${k - s} + ${n} = ${k - s + n}.`,
        };
      },
      () => {
        const [s, w, n] = [z(540, 890), z(76, 128), z(85, 149)];
        return {
          f: `Eine Schule hat ${s} Schülerinnen und Schüler. Im Sommer gehen ${w} ab, im September kommen ${n} neue dazu. Wie viele sind es dann?`,
          a: s - w + n,
          h: "Zuerst werden es weniger, dann wieder mehr.",
          x: [
            [s + w + n, `Die ${w} gehen weg. Sie werden abgezogen.`],
            [s - w - n, `Die ${n} kommen neu dazu.`],
          ],
          l: `${s} − ${w} = ${s - w}, und ${s - w} + ${n} = ${s - w + n}.`,
        };
      },
      () => {
        const [a, d] = [z(145, 290), z(18, 65)];
        return {
          f: `Die 5a sammelt ${a} kg Altpapier, die 5b sammelt ${d} kg weniger. Wie viele Kilogramm sind das zusammen?`,
          e: "kg",
          a: 2 * a - d,
          h: "Rechne zuerst aus, wie viel die 5b gesammelt hat.",
          x: [
            [a - d, "So viel hat die 5b allein gesammelt. Gefragt ist beides zusammen."],
            [a + d, `Die ${d} kg sind der Unterschied, nicht das Papier der 5b.`],
          ],
          l: `5b: ${a} − ${d} = ${a - d}. Zusammen: ${a} + ${a - d} = ${2 * a - d}.`,
        };
      },
    ],
    [
      () => {
        const [p, s, a, b] = [z(52, 78) * 10, z(68, 125), z(215, 340), z(85, 160)];
        return {
          f: `Ein Parkhaus hat ${p} Plätze. Am Morgen stehen ${s} Autos darin. Bis Mittag fahren ${a} hinein und ${b} heraus. Wie viele Plätze sind frei?`,
          a: p - s - a + b,
          h: "Rechne zuerst aus, wie viele Autos mittags im Parkhaus stehen.",
          x: [
            [s + a - b, "So viele Autos stehen darin. Gefragt sind die freien Plätze."],
            [p - a + b, `Am Morgen war das Parkhaus nicht leer. Denk an die ${s} Autos.`],
          ],
          l: `Autos: ${s} + ${a} − ${b} = ${s + a - b}. Frei: ${p} − ${s + a - b} = ${p - s - a + b}.`,
        };
      },
      () => {
        const [r, g, f] = [z(85, 190), z(48, 96), z(57, 139)];
        return {
          f: `Ham Ster kauft Gemüse für ${g} € und Fisch für ${f} €. Danach sind noch ${r} € in der Bordkasse. Wie viel war vorher darin?`,
          e: "€",
          a: r + g + f,
          h: "Rechne rückwärts: Leg alles zurück in die Kasse, was Ham Ster ausgegeben hat.",
          x: [
            [Math.abs(r - g - f), "Vorher muss mehr Geld in der Kasse gewesen sein als nachher."],
            [g + f, "So viel hat Ham Ster ausgegeben. In der Kasse war aber noch mehr."],
          ],
          l: `${g} + ${f} = ${g + f} ausgegeben, und ${r} + ${g + f} = ${r + g + f}.`,
        };
      },
      () => {
        const [n, a, e, h] = [z(180, 320), z(46, 98), z(27, 65), z(2, 5)];
        return {
          f: `Um 8 Uhr legt ein Schiff mit ${n} Fahrgästen ab. Nach ${h} Stunden steigen im ersten Hafen ${a} aus und ${e} ein. Wie viele sind jetzt an Bord?`,
          a: n - a + e,
          h: "Nicht alle Zahlen im Text brauchst du. Welche haben mit den Fahrgästen zu tun?",
          x: [
            [n - a - e, `${e} Leute steigen ein. Sie kommen dazu.`],
            [n + a - e, "Wer aussteigt, ist weg. Wer einsteigt, kommt dazu."],
            [
              n - a + e - h,
              `Die ${h} Stunden sind keine Fahrgäste. Nicht jede Zahl im Text gehört zur Rechnung.`,
            ],
          ],
          l: `${n} − ${a} = ${n - a}, und ${n - a} + ${e} = ${n - a + e}. Uhrzeit und Stunden brauchst du nicht.`,
        };
      },
      () => {
        const [b, s, p] = [z(1900, 2900), z(740, 1180), z(410, 690)];
        return {
          f: `Ein Gipfel liegt ${b} m hoch. Der Weg beginnt auf ${s} m. Nach ${p} Höhenmetern macht ihr Pause. Wie viele Höhenmeter fehlen noch bis zum Gipfel?`,
          e: "m",
          a: b - s - p,
          h: "Auf welcher Höhe macht ihr Pause? Zeichne dir den Berg auf.",
          x: [
            [s + p, "So hoch liegt euer Pausenplatz. Wie weit ist es von dort zum Gipfel?"],
            [b - p, `Ihr startet nicht auf Meereshöhe, sondern auf ${s} m.`],
          ],
          l: `Pause auf ${s} + ${p} = ${s + p}. Es fehlen ${b} − ${s + p} = ${b - s - p}.`,
        };
      },
      () => {
        const [a, d, e] = [z(165, 340), z(25, 75), z(31, 88)];
        return {
          f: `Am Freitag kommen ${a} Besucher ins Hafenmuseum, am Samstag ${d} mehr als am Freitag und am Sonntag ${e} weniger als am Samstag. Wie viele kommen am Sonntag?`,
          a: a + d - e,
          h: "Geh Tag für Tag vor. Womit wird der Sonntag verglichen?",
          x: [
            [a - e, "Der Sonntag wird mit dem Samstag verglichen, nicht mit dem Freitag."],
            [a + d, "Das sind die Besucher vom Samstag. Am Sonntag waren es weniger."],
          ],
          l: `Samstag: ${a} + ${d} = ${a + d}. Sonntag: ${a + d} − ${e} = ${a + d - e}.`,
        };
      },
    ],
  ];

  TRAINING.neu("sach", {
    titel: "Sachaufgaben",
    stufen: SACH.map(L => () => bis(aus(L), t => t.a > 5 && !(t.x || []).some(([v]) => v == t.a))),
  });

  /* ---------- 3.5 Vom Text zum Rechenausdruck ---------- */
  // [Satz, Ausdruck, falsche Ausdrücke]
  const SAETZE3 = [
    (a, b, c) => [
      `Addiere zur Summe aus ${a} und ${b} die Zahl ${c}.`,
      `(${a} + ${b}) + ${c}`,
      `(${a} + ${b}) − ${c}`,
      `${a} + (${b} − ${c})`,
    ],
    (a, b, c) => [
      `Subtrahiere von der Zahl ${a} die Summe aus ${b} und ${c}.`,
      `${a} − (${b} + ${c})`,
      `${a} − ${b} + ${c}`,
      `(${a} + ${b}) − ${c}`,
    ],
    (a, b, c) => [
      `Subtrahiere von der Zahl ${a} die Differenz aus ${b} und ${c}.`,
      `${a} − (${b} − ${c})`,
      `${a} − ${b} − ${c}`,
      `${a} + (${b} − ${c})`,
    ],
    (a, b, c) => [
      `Addiere zur Zahl ${a} die Differenz aus ${b} und ${c}.`,
      `${a} + (${b} − ${c})`,
      `${a} + ${b} + ${c}`,
      `${a} − (${b} − ${c})`,
    ],
    (a, b, c) => [
      `Subtrahiere von der Differenz aus ${a} und ${b} die Zahl ${c}.`,
      `(${a} − ${b}) − ${c}`,
      `${a} − (${b} − ${c})`,
      `(${a} + ${b}) − ${c}`,
    ],
  ];
  const SAETZE4 = [
    (a, b, c, d) => [
      `Subtrahiere von der Summe aus ${a} und ${b} die Differenz aus ${c} und ${d}.`,
      `(${a} + ${b}) − (${c} − ${d})`,
      `${a} + ${b} − ${c} − ${d}`,
      `(${a} + ${b}) + (${c} − ${d})`,
    ],
    (a, b, c, d) => [
      `Addiere zur Differenz aus ${a} und ${b} die Summe aus ${c} und ${d}.`,
      `(${a} − ${b}) + (${c} + ${d})`,
      `${a} − (${b} + ${c} + ${d})`,
      `(${a} − ${b}) + (${c} − ${d})`,
    ],
    (a, b, c, d) => [
      `Subtrahiere von der Differenz aus ${a} und ${b} die Summe aus ${c} und ${d}.`,
      `(${a} − ${b}) − (${c} + ${d})`,
      `${a} − ${b} − ${c} + ${d}`,
      `(${a} − ${b}) + (${c} + ${d})`,
    ],
    (a, b, c, d) => [
      `Subtrahiere von der Differenz aus ${a} und ${b} die Differenz aus ${c} und ${d}.`,
      `(${a} − ${b}) − (${c} − ${d})`,
      `${a} − ${b} − ${c} − ${d}`,
      `(${a} − ${b}) + (${c} − ${d})`,
    ],
  ];

  const satz = (S, zahlen) =>
    bis(
      () => aus(S)(...zahlen()),
      ([, ...L]) => L.every(teile) && verschieden(L.map(wert)),
    );
  const KERN =
    "Unterstreiche die Fachwörter und lies den Satz ohne Zahlen: Womit fängt er an, was kommt dazu oder weg?";

  TRAINING.neu("text-term", {
    titel: "Vom Text zur Rechnung",
    stufen: [
      () => {
        const [t, ...L] = satz(SAETZE3, () => [z(50, 99), z(21, 45), z(5, 19)]);
        return { f: `<b>${t}</b> Welcher Rechenausdruck passt dazu?`, ...waehle(L), h: KERN, l: L[0] };
      },
      () => {
        if (halb()) {
          const [t, ...L] = satz(SAETZE4, () => [z(120, 190), z(45, 80), z(28, 42), z(6, 19)]);
          return { f: `<b>${t}</b> Welcher Rechenausdruck passt dazu?`, ...waehle(L), h: KERN, l: L[0] };
        }
        // Andersherum: Zum Ausdruck gehört ein Satz
        const Z = [z(50, 99), z(21, 45), z(5, 19)];
        const [p, ...andere] = misch(SAETZE3).map(s => s(...Z));
        const P = [p, ...andere.filter(q => wert(q[1]) != wert(p[1]))];
        return {
          f: `Welcher Text passt zu <span class="ma-term">${P[0][1]}</span>?`,
          ...waehle(P.slice(0, 3).map(p => p[0])),
          h: "Was wird zuletzt gerechnet? Damit fängt der Satz an.",
          l: P[0][0],
        };
      },
      () => {
        const [t, s] = satz(SAETZE4, () => [z(240, 690), z(95, 220), z(61, 94), z(12, 58)]);
        return {
          f: `Schreib den Rechenausdruck auf und berechne ihn: <b>${t}</b>`,
          a: wert(s),
          h: KERN,
          x:
            wert(ohne(s)) == wert(s)
              ? []
              : [[wert(ohne(s)), "So kommt es ohne Klammern heraus. Was gehört hier zusammen?"]],
          l: `${s} = ${kette(s)}`,
        };
      },
    ],
  });

  /* ---------- 3.5 Wie ändert sich der Wert? ---------- */
  const um = d => (d ? `Er wird um ${Math.abs(d)} ${d > 0 ? "größer" : "kleiner"}.` : "Er bleibt gleich.");
  const aendere = d => `um ${Math.abs(d)} ${d > 0 ? "größer" : "kleiner"}`;

  const veraendert = (op, p, q) => {
    const d = op == "+" ? p + q : p - q;
    const wort = op == "+" ? "Summenwert" : "Differenzwert";
    const [A, B] = op == "+" ? ["Der 1. Summand", "der 2. Summand"] : ["Der Minuend", "der Subtrahend"];
    const falsche = [op == "+" ? p - q : p + q, -d, p, q, 0, 2 * p].filter(
      (x, i, L) => x != d && L.indexOf(x) == i,
    );
    const [a, b] = op == "+" ? [50, 30] : [80, 30];
    const [n, m] = [a + p, b + q];
    return {
      f: `${[p && `${A} wird ${aendere(p)}`, q && `${p ? "" : B[0].toUpperCase()}${p ? B : B.slice(1)} wird ${aendere(q)}`].filter(Boolean).join(", ")}. Wie ändert sich der ${wort}?`,
      ...waehle([um(d), ...falsche.slice(0, 3).map(um)]),
      h: `Probier es mit einem Zahlenbeispiel: ${a} ${op} ${b} = ${ergebnis([a, b], op)}. Was wird daraus?`,
      l: `Zum Beispiel ${a} ${op} ${b} = ${ergebnis([a, b], op)}. Danach ${n} ${op} ${m} = ${ergebnis([n, m], op)}.`,
    };
  };

  const pm = (a, b) => z(a, b) * aus([-1, 1]);

  TRAINING.neu("wertaendert", {
    titel: "Was passiert mit dem Wert?",
    stufen: [
      () => {
        const op = aus(["+", "−"]);
        const d = pm(3, 15);
        return halb() ? veraendert(op, d, 0) : veraendert(op, 0, d);
      },
      () => veraendert("+", ...(halb() ? [pm(4, 15), pm(4, 15)] : (d => [d, -d])(pm(4, 15)))),
      () => veraendert("−", ...(halb() ? [pm(4, 15), pm(4, 15)] : (d => [d, d])(pm(4, 15)))),
    ],
  });
}

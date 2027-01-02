/* Übungen mit drei Stufen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 5 (Kap Hoch): Potenzen, Quadratzahlen,
   Zehnerpotenzen, Wachstum und die Reihenfolge mit Potenzen. Aufbau einer Aufgabe siehe training.js, Potenzen siehe potenz.js.
   Jede Übung wird in tests/mathe-uebungen.js mit eigenem Rechenweg geprüft. */
{
  const { z, aus, misch, bis, de } = MZ;
  const { html, wert, zeilen, mal } = POTENZ;
  const halb = () => Math.random() < 0.5;
  const LEER = '<span class="ma-kaestchen">?</span>';
  const term = s => `<span class="ma-term">${html(s)}</span>`;
  const verschieden = L => new Set(L).size == L.length;
  const waehle = (L, { x, ...rest } = {}) => {
    const w = misch(L);
    return {
      w: w.map(html),
      a: w.indexOf(L[0]),
      kurz: L.every(s => /^[\d\s()[\]+−·:^\u00a0]+$/.test(s)), // Rechenausdrücke stehen nebeneinander
      ...rest,
      ...(x ? { x: x.map(([k, h]) => [w.indexOf(L[k]), h]) } : {}),
    };
  };
  const fest = (w, a, x) => ({
    w,
    a: w.indexOf(a),
    ...(x ? { x: x.map(([k, h]) => [w.indexOf(k), h]) } : {}),
  });

  const oft = n => ["nullmal", "einmal", "zweimal", "dreimal", "viermal", "fünfmal", "sechsmal", "siebenmal", "achtmal", "neunmal", "zehnmal"][n] || `${n}-mal`; // prettier-ignore

  // Der Weg zum Potenzwert: 3 · 3 · 3 · 3 = 81
  const lang = (a, n) => `${mal(a, n)} = ${de(a ** n)}`;
  // Basis und Exponent, deren Potenzwert sich noch gut ausrechnen lässt
  const KLEIN = [
    [2, 3],
    [2, 4],
    [2, 5],
    [2, 6],
    [2, 7],
    [3, 3],
    [3, 4],
    [3, 5],
    [4, 3],
    [4, 4],
    [5, 3],
    [5, 4],
    [6, 3],
    [7, 3],
    [8, 3],
    [9, 3],
    [10, 3],
    [10, 4],
  ];

  /* ---------- 5.1 Potenzen ---------- */
  const schreibe = () => {
    const [a, n] = bis(
      () => [z(2, 12), z(3, 6)],
      ([a, n]) => a != n,
    );
    return {
      f: `Schreib als Potenz: ${term(mal(a, n))}`,
      art: "hoch",
      a: `${a}^${n}`,
      h: "Welche Zahl wird immer wieder malgenommen? Die steht unten und groß. Oben und klein steht, wie oft sie dasteht.",
      x: [[`${n}^${a}`, "Umgekehrt! Unten steht die Zahl, die malgenommen wird."]],
      l: `Die ${a} steht ${oft(n)} da, also ${html(`${a}^${n}`)}.`,
    };
  };
  const dahinter = () => {
    const [a, n] = bis(
      () => [z(2, 6), z(2, 5)],
      ([a, n]) => a != n && a * n != a + n,
    );
    return {
      f: `Welche Rechnung steckt hinter ${term(`${a}^${n}`)}?`,
      ...waehle([mal(a, n), mal(n, a), `${a} · ${n}`], {
        x: [
          [1, `Hier wird die ${n} malgenommen. Unten steht aber die ${a}.`],
          [2, `Das wäre nur einmal mal. Die ${n} sagt, wie oft die ${a} dasteht.`],
        ],
      }),
      h: "Die Zahl unten wird malgenommen. Die kleine Zahl oben sagt, wie oft sie dasteht.",
      l: `${html(`${a}^${n}`)} = ${lang(a, n)}`,
    };
  };
  const heisst = () => {
    const [a, n] = bis(
      () => aus(KLEIN),
      ([a, n]) => a != n,
    );
    const T = [a, n, a ** n];
    const W = ["Basis", "Exponent", "Potenzwert"];
    const i = z(0, 2);
    return {
      f: `Wie heißt die <b>${de(T[i])}</b> in der Rechnung ${term(`${a}^${n} = ${de(a ** n)}`)}?`,
      ...fest(W, W[i]),
      h: "Die Basis ist unten, darauf steht alles. Der Exponent sitzt oben. Und der Potenzwert ist das Ergebnis.",
      l: `Basis ${a}, Exponent ${n}, Potenzwert ${de(a ** n)}`,
    };
  };

  const berechne = () => {
    const [a, n] =
      Math.random() < 0.15
        ? aus([
            [1, z(4, 9)],
            [z(6, 30), 1],
          ])
        : aus(KLEIN);
    const e = a ** n;
    const x = [];
    if (a * n != e)
      x.push([a * n, `${a} · ${n} ist etwas anderes. Hier steht die ${a} ${oft(n)} da: ${mal(a, n)}`]);
    if (n ** a != e && n ** a < 1e7 && n ** a != a * n)
      x.push([n ** a, `Das ist ${html(`${n}^${a}`)}. Unten steht aber die ${a}.`]);
    return {
      f: `Berechne ${term(`${a}^${n}`)}.`,
      a: e,
      h:
        n == 1
          ? `Wie oft steht die ${a} da?`
          : "Schreib zuerst die lange Malaufgabe auf. Dann rechne Schritt für Schritt.",
      x,
      l: n == 1 ? `Die ${a} steht nur einmal da, also bleibt es bei ${a}.` : lang(a, n),
    };
  };

  const groesser = () => {
    const [p, q] = bis(
      () => [
        [z(2, 10), z(2, 5)],
        [z(2, 10), z(2, 5)],
      ],
      ([[a, n], [b, m]]) =>
        (a != b || n != m) && a ** n < 1100 && b ** m < 1100 && (a == m || b == n || halb()),
    );
    const [A, B] = [p, q].map(([a, n]) => a ** n);
    return {
      f: "Welches Zeichen gehört dazwischen?",
      art: "zeichen",
      links: html(p.join("^")),
      rechts: html(q.join("^")),
      a: A < B ? "<" : A > B ? ">" : "=",
      h: "Rechne beide Potenzwerte aus. Schau nicht nur, welche Zahlen größer aussehen.",
      l: `${html(p.join("^"))} = ${de(A)} und ${html(q.join("^"))} = ${de(B)}`,
    };
  };
  const produkt = () => {
    const [[a, n], [b, m]] = bis(
      () => [aus([[2, 3], [2, 4], [3, 2], [3, 3], [4, 2], [5, 2], [7, 2], [6, 2]]), aus([[10, 2], [10, 3], [5, 2], [2, 3], [3, 2], [2, 2]])], // prettier-ignore
      ([[a, n], [b, m]]) => a != b && a ** n * b ** m < 60000,
    );
    const [A, B] = [a ** n, b ** m];
    return {
      f: `Berechne ${term(`${a}^${n} · ${b}^${m}`)}.`,
      a: A * B,
      h: "Rechne zuerst beide Potenzen aus. Danach kommt das Malzeichen in der Mitte dran.",
      x: [
        [
          a * n * b * m,
          "Die kleinen Zahlen oben werden nicht malgenommen. Sie sagen, wie oft die Basis dasteht.",
        ],
      ],
      l: `${de(A)} · ${de(B)} = ${de(A * B)}`,
    };
  };

  TRAINING.neu("potenz", {
    titel: "Potenzen",
    stufen: [
      () => aus([schreibe, schreibe, dahinter, heisst])(),
      berechne,
      () => aus([groesser, groesser, produkt])(),
    ],
  });

  const exponent = () => {
    const [a, n] = aus([[2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [3, 2], [3, 3], [3, 4], [3, 5], [4, 2], [4, 3], [4, 4], [5, 2], [5, 3], [5, 4], [6, 3], [7, 2], [9, 2], [10, 3], [10, 4], [10, 6]]); // prettier-ignore
    const e = a ** n;
    return {
      f: "Welche Zahl gehört nach oben?",
      art: "hoch",
      basis: a,
      danach: `= ${de(e)}`,
      a: `${a}^${n}`,
      h: `Rechne ${a} · ${a}, dann wieder mal ${a} und immer so weiter. Wie oft steht die ${a} da, wenn ${de(e)} herauskommt?`,
      x:
        e / a != n
          ? [
              [
                `${a}^${e / a}`,
                `${a} · ${de(e / a)} = ${de(e)} stimmt. Gefragt ist aber, wie oft die ${a} dasteht.`,
              ],
            ]
          : [],
      l: `${lang(a, n)}, die ${a} steht ${oft(n)} da.`,
      g: html(`${a}^${n} = ${de(e)}`),
    };
  };
  const basis = () => {
    const [a, n] = aus([[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [5, 4], [6, 2], [6, 3], [7, 2], [7, 3], [8, 2], [8, 3], [9, 2], [10, 3], [10, 5], [11, 2], [12, 2], [20, 2]]); // prettier-ignore
    const e = a ** n;
    return {
      f: "Welche Zahl gehört nach unten?",
      art: "hoch",
      exponent: n,
      danach: `= ${de(e)}`,
      a: `${a}^${n}`,
      h: `Probier aus: ${[2, 3].map(b => `${mal(b, n)} = ${b ** n}`).join(", ")} und so weiter.`,
      x:
        e % n == 0 && e / n != a
          ? [
              [
                `${e / n}^${n}`,
                `${n} · ${de(e / n)} = ${de(e)}. Die Basis steht aber ${oft(n)} in der Malaufgabe.`,
              ],
            ]
          : [],
      l: lang(a, n),
      g: html(`${a}^${n} = ${de(e)}`),
    };
  };
  // Zahlen mit mehreren Namen: 64 = 2^6 = 4^3 = 8^2
  const NAMEN = [
    [16, [2, 4], [4, 2]],
    [81, [3, 4], [9, 2]],
    [64, [2, 6], [4, 3], [8, 2]],
    [256, [2, 8], [4, 4], [16, 2]],
    [625, [5, 4], [25, 2]],
    [729, [3, 6], [9, 3], [27, 2]],
    [10000, [10, 4], [100, 2]],
    [1000000, [10, 6], [100, 3], [1000, 2]],
  ];
  const mehrNamen = () => {
    const [e, ...P] = aus(NAMEN);
    return {
      f: `Die ${de(e)} hat mehrere Namen: ${term(P.map(([a]) => `${a}^?`).join(" = "))}. Welche Exponenten fehlen?`,
      art: "zahlen",
      felder: P.map(([a, n]) => [`${de(a)} hoch`, n]),
      h: `Rechne mit der kleinsten Basis los, bis du bei ${de(e)} bist. Zähl mit, wie oft du sie brauchst.`,
      l: P.map(([a, n]) => `${html(`${a}^${n}`)} = ${mal(a, n)}`).join(", "),
    };
  };
  const irgendeine = () => {
    const e = aus([8, 9, 16, 25, 27, 32, 36, 49, 64, 81, 100, 121, 125, 128, 144, 216, 243, 343, 1000]);
    const P = [];
    for (let a = 2; a < 40; a++) for (let n = 2; n < 12; n++) if (a ** n == e) P.push([a, n]);
    return {
      f: `Schreib ${term(de(e))} als Potenz. Der Exponent soll größer als 1 sein.`,
      art: "hoch",
      gleich: true,
      a: P[0].join("^"),
      h: "Durch welche kleine Zahl kannst du immer wieder teilen? Probier 2, 3, 5 und 7.",
      l: P.map(([a, n]) => `${html(`${a}^${n}`)} = ${mal(a, n)}`).join(" oder "),
    };
  };

  TRAINING.neu("potenz-suche", {
    titel: "Was fehlt?",
    stufen: [exponent, basis, () => (halb() ? mehrNamen() : irgendeine())],
  });

  /* ---------- 5.2 Quadratzahlen ---------- */
  const quadrat = n => {
    const e = n * n;
    const [Ze, E] = [Math.floor(n / 10) * 10, n % 10];
    return {
      f: `Berechne ${term(`${n}^2`)}.`,
      a: e,
      h:
        n > 10 && E
          ? `Zerlege eine ${n}: ${n} · ${Ze} und ${n} · ${E}.`
          : `${html(`${n}^2`)} heißt ${n} · ${n}.`,
      x: n != 2 ? [[2 * n, `Das ist ${n} · 2. Gemeint ist ${n} · ${n}.`]] : [],
      l: n > 10 && E ? `${n} · ${Ze} + ${n} · ${E} = ${n * Ze} + ${n * E} = ${e}` : `${n} · ${n} = ${de(e)}`,
    };
  };
  const wurzel = () => {
    const n = halb() ? z(11, 20) : aus([7, 8, 9, 12, 13, 15, 25, 30, 40, 50]);
    const e = n * n;
    const [u, o] = [Math.floor((n - 1) / 10) * 10, Math.ceil((n + 1) / 10) * 10];
    return {
      f: `Welche Zahl musst du mit sich selbst malnehmen, damit ${term(de(e))} herauskommt?`,
      a: n,
      h:
        n % 10
          ? `${u ? `${u} · ${u} = ${de(u * u)} ist zu klein, ` : ""}${o} · ${o} = ${de(o * o)} ist zu groß. Die letzte Ziffer hilft: Welche Ziffer mal sich selbst endet auf ${e % 10}?`
          : `Lass zuerst die Nullen weg: Welche Zahl mal sich selbst ergibt ${e / 100}?`,
      x:
        e % 2 == 0
          ? [
              [
                e / 2,
                `Das ist die Hälfte. Gesucht ist eine Zahl, die mit sich selbst malgenommen ${de(e)} ergibt.`,
              ],
            ]
          : [],
      l: `${n} · ${n} = ${de(e)}`,
    };
  };
  TRAINING.neu("quadrat", {
    titel: "Quadratzahlen",
    stufen: [
      () => quadrat(aus([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20])),
      () => quadrat(z(11, 20)),
      wurzel,
    ],
  });

  const fischen = () => {
    const Q = misch(Array.from({ length: 11 }, (_, i) => (i + 2) ** 2)).slice(0, z(2, 3));
    const F = [];
    while (F.length < 6 - Q.length) {
      const n = aus([z(5, 149), z(3, 12) ** 2 + aus([-1, 1, 2, -2]), z(3, 12) * 2 * z(2, 5)]);
      if (Math.sqrt(n) % 1 && !F.includes(n)) F.push(n);
    }
    const w = misch([...Q, ...F]);
    return {
      f: "Fische alle Quadratzahlen heraus. Es sind mindestens zwei.",
      art: "mehrfach",
      w: w.map(String),
      a: w.map((n, i) => (Q.includes(n) ? i : -1)).filter(i => i >= 0),
      h: "Geh die Reihe durch: 1, 4, 9, 16, 25 und so weiter. Was steht in der Auswahl?",
      l: [...Q]
        .sort((a, b) => a - b)
        .map(n => `${Math.sqrt(n)} · ${Math.sqrt(n)} = ${n}`)
        .join(", "),
    };
  };
  const zwischen = () => {
    const n = z(5, 19);
    const m = bis(
      () => z(n * n + 2, (n + 1) ** 2 - 2),
      m => m % 10 == 0 || halb(),
    );
    return {
      f: `Zwischen welchen beiden Quadratzahlen liegt ${term(m)}?`,
      art: "zahlen",
      felder: [
        ["davor", n * n],
        ["danach", (n + 1) ** 2],
      ],
      h: `Probier: ${n - 2} · ${n - 2} = ${(n - 2) ** 2}. Geh von dort aus Schritt für Schritt weiter.`,
      l: `${n} · ${n} = ${n * n} und ${n + 1} · ${n + 1} = ${(n + 1) ** 2}`,
    };
  };
  const zweier = () => {
    const [a, b] = bis(
      () => [z(3, 12), z(2, 10)],
      ([a, b]) => a != b,
    );
    const plus = halb() || a < b;
    const e = plus ? a * a + b * b : a * a - b * b;
    const s = plus ? `${a}^2 + ${b}^2` : `${a}^2 − ${b}^2`;
    const falsch = plus ? (a + b) ** 2 : (a - b) ** 2;
    return {
      f: `Berechne ${term(s)}.`,
      a: e,
      h: "Zuerst beide Quadratzahlen, dann Plus oder Minus.",
      x:
        falsch != e
          ? [
              [
                falsch,
                `Das wäre ${html(plus ? `(${a} + ${b})^2` : `(${a} − ${b})^2`)}. Hier wird aber jede Zahl für sich quadriert.`,
              ],
            ]
          : [],
      l: zeilen(s).slice(1).join(" = "),
    };
  };
  // Zwei Quadratzahlen, die zusammen wieder eine ergeben
  const TRIPEL = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [8, 15, 17],
    [12, 16, 20],
  ];
  const tripel = () => {
    const [p, q, c] = aus(TRIPEL);
    const [a, b] = halb() ? [p, q] : [q, p];
    return {
      f: `Welche Zahl fehlt? ${term(`${a}^2 + ${LEER}^2 = ${c}^2`)}`,
      a: b,
      h: `Rechne zuerst ${html(`${c}^2 − ${a}^2`)}. Welche Quadratzahl ist das?`,
      x: [[c - a, `${c} − ${a} reicht nicht. Rechne mit den Quadratzahlen ${c * c} und ${a * a}.`]],
      l: `${c * c} − ${a * a} = ${b * b} = ${html(`${b}^2`)}`,
    };
  };
  TRAINING.neu("quadrat-suche", {
    titel: "Auf Quadratfang",
    stufen: [fischen, zwischen, () => (halb() ? zweier() : tripel())],
  });

  /* ---------- 5.3 Zehnerpotenzen ---------- */
  const ZEHNER = {
    2: "einhundert",
    3: "eintausend",
    4: "zehntausend",
    5: "hunderttausend",
    6: "eine Million",
    7: "zehn Millionen",
    8: "hundert Millionen",
    9: "eine Milliarde",
    12: "eine Billion",
  };
  const nullen = n => `${n} ${n == 1 ? "Null" : "Nullen"}`;
  const zehnLang = () => {
    const n = z(2, 7);
    return {
      f: `Schreib ${term(`10^${n}`)} ohne Exponent.`,
      a: 10 ** n,
      h: "Der Exponent verrät dir, wie viele Nullen hinter der 1 stehen.",
      x: [
        [10 * n, `Das ist 10 · ${n}. Die ${n} sagt aber, wie oft die 10 dasteht.`],
        [10 ** (n - 1), `Zähl nach: Das sind nur ${nullen(n - 1)}.`],
        [10 ** (n + 1), `Zähl nach: Das sind schon ${nullen(n + 1)}.`],
      ],
      l: `1 mit ${nullen(n)}: ${de(10 ** n)}`,
    };
  };
  const zehnKurz = () => {
    const n = z(3, 9);
    return {
      f: `Schreib als Zehnerpotenz: ${term(de(10 ** n))}`,
      art: "hoch",
      basis: 10,
      a: `10^${n}`,
      h: "Zähl die Nullen. So groß ist der Exponent.",
      x: [[`10^${n + 1}`, "Du hast alle Ziffern gezählt. Es kommt aber nur auf die Nullen an."]],
      l: `Hinter der 1 stehen ${nullen(n)}, also ${html(`10^${n}`)}.`,
    };
  };
  const zehnWort = () => {
    const N = Object.keys(ZEHNER).map(Number);
    const n = aus(N.slice(1));
    if (halb())
      return {
        f: `Schreib <b>${ZEHNER[n]}</b> als Zehnerpotenz.`,
        art: "hoch",
        basis: 10,
        a: `10^${n}`,
        h: "Schreib die Zahl erst mit allen Nullen auf. Bei jeder neuen Dreiergruppe kommt ein neues Wort.",
        l: `${de(10 ** n)} hat ${nullen(n)}, also ${html(`10^${n}`)}.`,
      };
    const andere = misch(N.filter(m => m != n && Math.abs(m - n) < 5)).slice(0, 3);
    return {
      f: `Wie heißt ${term(`10^${n}`)} in Worten?`,
      ...waehle([n, ...andere].map(m => ZEHNER[m])),
      h: `Schreib eine 1 mit ${nullen(n)} auf und teile sie in Dreiergruppen.`,
      l: `${de(10 ** n)} ist ${ZEHNER[n]}.`,
    };
  };
  const zehnRechne = () => {
    const [a, b] = [z(1, 4), z(2, 5)];
    if (halb())
      return {
        f: `Schreib das Ergebnis als Zehnerpotenz: ${term(`${de(10 ** a)} · ${de(10 ** b)}`)}`,
        art: "hoch",
        basis: 10,
        a: `10^${a + b}`,
        h: "Wie viele Nullen hat das Ergebnis?",
        x:
          a * b != a + b
            ? [[`10^${a * b}`, "Die Nullen werden nicht malgenommen. Häng sie einfach aneinander."]]
            : [],
        l: `${nullen(a)} und ${nullen(b)} sind zusammen ${nullen(a + b)}, also ${html(`10^${a + b}`)}.`,
      };
    const n = a + b;
    return {
      f: `Wie oft passt ${term(`10^${a}`)} in ${term(`10^${n}`)}?`,
      a: 10 ** b,
      h: "Schreib beide Zahlen mit Nullen auf und dividiere. Auf beiden Seiten darfst du gleich viele Nullen streichen.",
      x: [[b, `${b} Nullen bleiben übrig. Wie heißt dann die Zahl?`]],
      l: `${de(10 ** n)} : ${de(10 ** a)} = ${de(10 ** b)}`,
    };
  };
  TRAINING.neu("zehnerpotenz", {
    titel: "Zehnerpotenzen",
    stufen: [() => (halb() ? zehnLang() : zehnKurz()), zehnWort, zehnRechne],
  });

  const malZehn = () => {
    const [a, n] = [z(2, 9), z(2, 6)];
    return {
      f: `Schreib ohne Exponent: ${term(`${a} · 10^${n}`)}`,
      a: a * 10 ** n,
      h: `Was ist ${html(`10^${n}`)}? Und davon ${a}?`,
      x: [
        [a * 10 * n, `Zuerst kommt ${html(`10^${n}`)}, das ist eine 1 mit ${nullen(n)}.`],
        [a * 10 ** (n - 1), "Da fehlt eine Null. Zähl noch einmal nach."],
      ],
      l: `${a} · ${de(10 ** n)} = ${de(a * 10 ** n)}`,
    };
  };
  const kurzeZehn = () => {
    const [a, n] = bis(
      () => [halb() ? z(12, 99) : z(2, 9), z(3, 9)],
      ([a]) => a % 10,
    );
    return {
      f: "Welcher Exponent fehlt?",
      art: "hoch",
      davor: `${de(a * 10 ** n)} = ${a} ·`,
      basis: 10,
      a: `10^${n}`,
      h: `Trenn die ${a} ab. Wie viele Nullen kommen dahinter?`,
      x: [[`10^${String(a).length + n}`, `Das sind alle Ziffern. Zähl nur die Nullen hinter der\u00a0${a}.`]],
      l: `Hinter der ${a} stehen ${nullen(n)}.`,
      g: html(`${de(a * 10 ** n)} = ${a} · 10^${n}`),
    };
  };
  const zehnVergleich = () => {
    const [a, n, b, m] = bis(
      () => [z(2, 9), z(4, 7), halb() ? z(11, 99) : z(2, 9), z(3, 7)],
      ([a, n, b, m]) =>
        b % 10 &&
        n != m &&
        a * 10 ** n != b * 10 ** m &&
        Math.abs(Math.log10((a * 10 ** n) / (b * 10 ** m))) < 1.2,
    );
    const [A, B] = [a * 10 ** n, b * 10 ** m];
    return {
      f: "Welches Zeichen gehört dazwischen?",
      art: "zeichen",
      links: html(`${a} · 10^${n}`),
      rechts: html(`${b} · 10^${m}`),
      a: A < B ? "<" : ">",
      h: "Schreib beide Zahlen mit allen Nullen untereinander.",
      l: `${de(A)} und ${de(B)}`,
    };
  };
  const zehnSumme = () => {
    const [n, m] = bis(
      () => [z(3, 6), z(1, 4)],
      ([n, m]) => n > m,
    );
    const [a, b] = [z(2, 9), z(2, 9)];
    const e = a * 10 ** n + b * 10 ** m;
    return {
      f: `Berechne ${term(`${a} · 10^${n} + ${b} · 10^${m}`)}.`,
      a: e,
      h: "Schreib beide Teile mit allen Nullen untereinander. Dann zähl sie zusammen.",
      x: [[(a + b) * 10 ** n, "Die beiden Zehnerpotenzen sind verschieden. Rechne jeden Teil für sich aus."]],
      l: `${de(a * 10 ** n)} + ${de(b * 10 ** m)} = ${de(e)}`,
    };
  };
  TRAINING.neu("kurz-zehn", {
    titel: "Kurz und lang",
    stufen: [malZehn, kurzeZehn, () => (halb() ? zehnVergleich() : zehnSumme())],
  });

  /* ---------- 5.4 Wachstum ---------- */
  const reihe = (kopf, W) =>
    `<table class="ma-tabelle ma-wachstabelle"><tbody><tr><th scope="row">${kopf[0]}</th>${W.map((_, i) => `<td>${i}</td>`).join("")}</tr><tr><th scope="row">${kopf[1]}</th>${W.map(w => `<td>${w === null ? "?" : de(w)}</td>`).join("")}</tr></tbody></table>`;

  const weiterwachsen = () => {
    const [s, k] = bis(
      () => [z(1, 6), aus([2, 2, 3, 3, 4, 5, 10])],
      ([s, k]) => s * k ** 4 < 20000,
    );
    const W = Array.from({ length: 5 }, (_, i) => s * k ** i);
    return {
      f: "Jeden Tag wird mit derselben Zahl malgenommen. Wie geht es weiter?",
      b: reihe(["Tag", "Anzahl"], [...W.slice(0, 3), null, null]),
      art: "zahlen",
      felder: [
        ["Tag 3", W[3]],
        ["Tag 4", W[4]],
      ],
      h: `Womit wird ${s} malgenommen, damit ${W[1]} herauskommt? Und ${W[1]}, damit ${W[2]} herauskommt?`,
      l: `Immer mal ${k}: ${W.map(de).join(", ")}`,
    };
  };
  const GESCHICHTEN = [
    (s, k, n) =>
      `Auf einem Teich schwimmen ${s} Seerosen. Jeden Tag sind es ${k == 2 ? "doppelt" : k == 3 ? "dreimal" : "viermal"} so viele wie am Tag davor. Wie viele sind es nach ${n} Tagen?`,
    (s, k, n) =>
      `In einem Glas sind ${s} Algen. Jede Stunde sind es ${k == 2 ? "doppelt" : k == 3 ? "dreimal" : "viermal"} so viele wie vorher. Wie viele sind es nach ${n} Stunden?`,
    (s, k, n) =>
      `${s} Kinder kennen ein Gerücht. Jede Minute kennen es ${k == 2 ? "doppelt" : k == 3 ? "dreimal" : "viermal"} so viele. Wie viele sind es nach ${n} Minuten?`,
  ];
  const wachse = () => {
    const [s, k, n] = bis(
      () => [z(2, 7), aus([2, 2, 3, 4]), z(3, 6)],
      ([s, k, n]) => s * k ** n < 2000 && s * k ** n > 30,
    );
    const e = s * k ** n;
    return {
      f: aus(GESCHICHTEN)(s, k, n),
      a: e,
      h: `Schreib eine Tabelle: ${s}, ${s * k}, ${s * k * k} und so weiter. Nach jedem Schritt kommt wieder mal ${k}.`,
      x: [
        [s * k * n, `Nicht ${s} · ${k * n}, sondern ${oft(n)} hintereinander mal ${k}.`],
        [s * k ** (n - 1), "Ein Schritt fehlt noch. Der Anfang zählt als Schritt 0."],
        [s * k ** (n + 1), "Das war ein Schritt zu viel. Der Anfang zählt als Schritt 0."],
      ],
      l: `${html(`${s} · ${k}^${n}`)} = ${s} · ${de(k ** n)} = ${de(e)}`,
    };
  };
  const wannDrueber = () => {
    const [s, k, g] = bis(
      () => [z(1, 5), aus([2, 2, 3, 10]), aus([100, 200, 500, 1000, 5000])],
      ([s, k, g]) => s * k ** 3 < g && s * k ** 11 > g,
    );
    let n = 0;
    while (s * k ** n <= g) n++;
    return {
      f: `Am Anfang ${s == 1 ? "ist es 1 Alge" : `sind es ${s} Algen`}. Jeden Tag werden es ${k == 2 ? "doppelt" : k == 3 ? "dreimal" : "zehnmal"} so viele. Nach wie vielen Tagen sind es zum ersten Mal mehr als ${de(g)}?`,
      a: n,
      h: `Schreib auf, wie viele es nach 1, 2, 3 … Tagen sind, bis du über ${de(g)} bist.`,
      x: [
        [n - 1, `Nach ${n - 1} Tagen sind es erst ${de(s * k ** (n - 1))}.`],
        [n + 1, `Schon einen Tag früher sind es ${de(s * k ** n)}.`],
      ],
      l: `Nach ${n - 1} Tagen sind es ${de(s * k ** (n - 1))}, nach ${n} Tagen ${de(s * k ** n)}.`,
    };
  };
  const brief = () => {
    const [k, n] = bis(
      () => [z(3, 9), z(3, 6)],
      ([k, n]) => k != n,
    );
    return {
      f: `Ein Kettenbrief: Jeder schreibt an ${k} andere. In der 1. Runde kommen ${k} Briefe an. Wie viele kommen in der ${n}. Runde an? Schreib als Potenz.`,
      art: "hoch",
      a: `${k}^${n}`,
      h: "Runde für Runde wird wieder malgenommen. Wie oft insgesamt?",
      x: [[`${n}^${k}`, "Umgekehrt! Unten steht die Zahl, mit der immer wieder malgenommen wird."]],
      l: `${oft(n)[0].toUpperCase()}${oft(n).slice(1)} hintereinander mal ${k}: ${html(`${k}^${n}`)} = ${de(k ** n)}`,
    };
  };
  TRAINING.neu("wachstum", {
    titel: "Immer mal so viel",
    stufen: [weiterwachsen, wachse, () => (halb() ? wannDrueber() : brief())],
  });

  const plusOderMal = () => {
    const [s, k] = bis(
      () => [z(2, 9), z(2, 5)],
      ([s, k]) => s * k - s != k, // sonst stünde „immer + 2“ zweimal da
    );
    const mal_ = halb();
    const d = s * (k - 1); // So fangen beide Arten gleich an
    const W = Array.from({ length: 5 }, (_, i) => (mal_ ? s * k ** i : s + d * i));
    return {
      f: "Was passiert von Tag zu Tag?",
      b: reihe(["Tag", "Anzahl"], W),
      ...waehle(
        [mal_ ? `immer · ${k}` : `immer + ${d}`, mal_ ? `immer + ${d}` : `immer · ${k}`, `immer + ${k}`],
        {
          kurz: true,
        },
      ),
      h: "Prüf nicht nur den ersten Schritt, sondern auch den zweiten und dritten.",
      l: mal_
        ? `Es wird jedes Mal mit ${k} malgenommen: ${W.map(de).join(", ")}`
        : `Es kommen jedes Mal ${d} dazu: ${W.map(de).join(", ")}`,
    };
  };
  const sechster = () => {
    const mal_ = halb();
    const [s, k, n] = mal_ ? [z(1, 5), aus([2, 3]), z(5, 6)] : [z(3, 30), z(4, 25), z(6, 12)];
    const e = mal_ ? s * k ** n : s + k * n;
    const W = Array.from({ length: 4 }, (_, i) => (mal_ ? s * k ** i : s + k * i));
    return {
      f: `So geht es jeden Tag weiter. Wie viel ist es an Tag <b>${n}</b>?`,
      b: reihe(["Tag", "Anzahl"], W),
      a: e,
      h: "Kommt immer gleich viel dazu, oder wird immer gleich oft malgenommen?",
      l: mal_
        ? `Immer mal ${k}: ${html(`${s} · ${k}^${n}`)} = ${de(e)}`
        : `Immer plus ${k}: ${s} + ${n} · ${k} = ${e}`,
    };
  };
  const angebot = () => {
    const [d, k] = [aus([10, 20, 50, 100, 200]), aus([2, 3])];
    const A = `Angebot A: jeden Tag ${d} €<br>Angebot B: am 1. Tag 1 €, danach jeden Tag ${k == 2 ? "doppelt" : "dreimal"} so viel wie am Tag davor<br>`;
    // A: jeden Tag d Euro dazu, B: am 1. Tag 1 Euro, dann jeden Tag k-mal so viel. An welchem Tag bringt B mehr als A?
    let n = 1;
    while (k ** (n - 1) <= d) n++;
    if (halb())
      return {
        f: `${A}An welchem Tag bekommst du bei B zum ersten Mal mehr als bei A?`,
        a: n,
        h: `Schreib auf, was B an jedem Tag bringt: 1, ${k}, ${k * k} und so weiter. Wann sind es mehr als ${d} €?`,
        x: [[n - 1, `Am ${n - 1}. Tag bringt B erst ${k ** (n - 2)} €.`]],
        l: `Am ${n}. Tag bringt B ${k ** (n - 1)} €, am Tag davor erst ${k ** (n - 2)} €.`,
      };
    const t = aus([5, 8, 10, 12]);
    const b = k ** (t - 1);
    return {
      f: `${A}Was bringt am ${t}. Tag mehr?`,
      ...fest(["Angebot A", "Angebot B"], b > d ? "Angebot B" : "Angebot A"),
      h: `Rechne aus, was B am ${t}. Tag bringt. Bis dahin wird ${oft(t - 1)} malgenommen.`,
      l: `Am ${t}. Tag bringt B ${html(`${k}^${t - 1}`)} = ${de(b)} €, A bringt ${d} €.`,
    };
  };
  TRAINING.neu("wachsen-art", {
    titel: "Plus oder mal?",
    stufen: [plusOderMal, sechster, angebot],
  });

  /* ---------- 5.5 Reihenfolge mit Potenzen ---------- */
  const sauber = s =>
    zeilen(s).every(t => !/[−]\s*[−]|^−| −\d|[,.]/.test(t)) &&
    Number.isInteger(wert(s)) &&
    wert(s) >= 0 &&
    wert(s) < 5000;
  const reihenfolge = (bau, h) => () => {
    const s = bis(() => aus(bau)(), sauber);
    const e = wert(s);
    const links = [];
    // Typische Fehler: Basis mal Exponent, und stur von links nach rechts
    const malFehler = wert(s.replace(/(\d+|\))\^(\d)/g, "$1 · $2"));
    if (malFehler != e && malFehler >= 0 && Number.isInteger(malFehler))
      links.push([
        malFehler,
        "Die kleine Zahl oben wird nicht malgenommen. Sie sagt, wie oft die Basis dasteht.",
      ]);
    return {
      f: `Berechne ${term(s)}.`,
      a: e,
      h,
      x: links,
      l: MZ.gleich(zeilen(s).map(html)),
    };
  };
  TRAINING.neu("potenz-strich", {
    titel: "Potenz, Punkt, Strich",
    stufen: [
      reihenfolge(
        [
          () => `${z(2, 9)} · ${z(2, 5)}^2`,
          () => `${z(5, 40)} + ${z(2, 9)}^2`,
          () => `${z(50, 120)} − ${z(2, 7)}^2`,
          () => `${z(3, 9)}^2 + ${z(3, 9)}`,
          () => `${z(2, 5)} · 10^${z(2, 3)}`,
          () => `${z(10, 30)} + ${z(2, 4)}^3`,
        ],
        "Zuerst die Potenz, dann der Rest.",
      ),
      reihenfolge(
        [
          () => `(${z(2, 6)} + ${z(1, 6)})^2`,
          () => `${z(2, 5)} · (${z(6, 12)} − ${z(2, 5)})^2`,
          () => `${z(4, 20)} + ${z(2, 6)} · ${z(2, 5)}^2`,
          () => `${z(100, 200)} − ${z(2, 5)} · ${z(3, 6)}^2`,
          () => `${z(2, 5)}^3 : ${aus([2, 4, 5])}`,
          () => `${z(2, 9)}^2 − ${z(2, 5)}^2`,
        ],
        "Zuerst die Klammer, dann die Potenz, dann Punkt, zuletzt Strich.",
      ),
      reihenfolge(
        [
          () => `[${z(40, 90)} − (${z(2, 4)} + ${z(1, 3)})^2] · ${z(2, 6)}`,
          () => `${z(100, 300)} − [${z(2, 5)} · ${z(2, 5)}^2 + ${z(4, 20)}]`,
          () => `(${z(3, 9)}^2 − ${z(5, 20)}) : ${z(2, 7)}`,
          () => `${z(2, 4)}^3 + ${z(2, 6)} · (${z(8, 15)} − ${z(2, 6)})`,
          () => `${z(2, 6)} · [${z(2, 6)}^2 + (${z(9, 20)} − ${z(3, 8)})]`,
        ],
        "Die innere Klammer kommt zuerst. In jeder Klammer gilt wieder: Potenz, Punkt, Strich.",
      ),
    ],
  });
}

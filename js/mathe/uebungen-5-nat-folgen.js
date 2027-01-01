/* Übungen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 1 (Strahlsund), zweiter Teil. Aufbau wie in uebungen-5-nat.js.

   folgen        Zahlenfolgen fortsetzen, nach links ergänzen, den Fehler finden
   figuren       Figuren aus Hölzchen und Kästchen: Wie viele braucht Bild 10?
   element       gehört eine Zahl zu einer Menge? ∈ oder ∉
   mengen        alle Elemente einer Menge antippen
   raster        mit dem Zählgitter schätzen
   ueberlegen    Welche Zahl passt ungefähr? Kann das stimmen?
   saeulen       Säulendiagramm mit gerundeten Werten lesen und planen */
{
  const { z, aus, misch, bis, de, quer } = MZ;
  const neu = TRAINING.neu;
  const ham = '<b class="ham">Ham Ster</b>';
  const wahl = (richtig, falsch) => {
    const w = misch([richtig, ...new Set(falsch.filter(x => x != richtig))]);
    return { w, a: w.indexOf(richtig) };
  };

  /* ---------- Zahlenfolgen ---------- */
  const RECHNE = { "+": (a, b) => a + b, "−": (a, b) => a - b, "·": (a, b) => a * b, ":": (a, b) => a / b };
  const UMGEKEHRT = { "+": "−", "−": "+", "·": ":", ":": "·" };
  // R sind die Regeln [Zeichen, Zahl]. Gibt es mehrere, wechseln sie sich ab. Eine Funktion liefert sie je Schritt.
  const regel = (R, i) => (typeof R == "function" ? R(i) : R[i % R.length]);
  const reihe = (start, R, n) => {
    const Z = [start];
    while (Z.length < n) {
      const [o, k] = regel(R, Z.length - 1);
      Z.push(RECHNE[o](Z[Z.length - 1], k));
    }
    return Z;
  };
  const schilder = (R, n) => Array.from({ length: n }, (_, i) => regel(R, i).join(" "));
  const liste = Z => Z.map(de).join(", ");

  // Die ersten n Zahlen sind zu sehen, die nächsten zwei sind gesucht
  const fortsetzen = (start, R, n, tipp, satz) => {
    const Z = reihe(start, R, n + 2);
    const d = Z[n - 1] - Z[n - 2];
    return {
      f: `Wie geht es weiter? <b>${liste(Z.slice(0, n))} …</b>`,
      art: "zahlen",
      felder: [
        ["nächste Zahl", Z[n]],
        ["übernächste Zahl", Z[n + 1]],
      ],
      h: tipp(Z),
      x: [
        [
          `${Z[n - 1] + d},${Z[n - 1] + 2 * d}`,
          "Du hast den letzten Schritt einfach wiederholt. Schau dir auch die Schritte davor an.",
        ],
        [
          W => W[0] == Z[n] && W[1] != Z[n + 1],
          "Die erste Zahl stimmt. Wende die Regel jetzt noch einmal an.",
        ],
      ].filter(([v]) => v != `${Z[n]},${Z[n + 1]}`),
      l: `${STRAHL.folge(Z, schilder(R, n + 1))}${satz(Z)}`,
    };
  };

  const einfach = () => {
    const [start, r] = aus([
      () => [z(2, 30), ["+", z(3, 12)]],
      () => [z(2, 30), ["+", z(3, 12)]],
      () => [z(64, 120), ["−", z(3, 9)]],
      () => [z(3, 9), ["·", 2]],
      () => [z(2, 5), ["·", 3]],
      () => [aus([1, 3, 5, 7]) * 64, [":", 2]],
    ])();
    return fortsetzen(
      start,
      [r],
      4,
      Z =>
        r[0] == "+" || r[0] == "−"
          ? `Wie kommst du von ${de(Z[0])} auf ${de(Z[1])}? Und von ${de(Z[1])} auf ${de(Z[2])}?`
          : `Von ${de(Z[0])} auf ${de(Z[1])} ist der Schritt ein anderer als von ${de(Z[1])} auf ${de(Z[2])}. Vielleicht wird hier ${r[0] == "·" ? "malgenommen" : "geteilt"}?`,
      () => `Die Regel ist immer <b>${r.join(" ")}</b>.`,
    );
  };

  const wechsel = () => {
    if (Math.random() < 0.4) {
      const a = z(2, 6);
      return fortsetzen(
        z(1, 12),
        i => ["+", a + i],
        5,
        Z =>
          `Schreib dir auf, wie viel jedes Mal dazukommt: von ${Z[0]} auf ${Z[1]}, von ${Z[1]} auf ${Z[2]} … Das ist selbst wieder eine Folge.`,
        () => "Es kommt jedes Mal <b>eins mehr</b> dazu als davor.",
      );
    }
    const [start, R] = bis(
      () =>
        aus([
          () => [
            z(5, 30),
            [
              ["+", z(6, 15)],
              ["−", z(2, 5)],
            ],
          ],
          () => [
            z(3, 8),
            [
              ["·", 2],
              ["−", z(1, 3)],
            ],
          ],
          () => [
            z(2, 6),
            [
              ["·", 2],
              ["+", z(1, 5)],
            ],
          ],
          () => [
            z(2, 4),
            [
              ["·", 3],
              ["−", z(1, 4)],
            ],
          ],
        ])(),
      ([s, R]) => Math.max(...reihe(s, R, 7)) < 400 && new Set(reihe(s, R, 7)).size == 7,
    );
    return fortsetzen(
      start,
      R,
      5,
      Z =>
        `Hier wechseln sich zwei Regeln ab. Vergleiche den Schritt von ${Z[0]} auf ${Z[1]} mit dem von ${Z[2]} auf ${Z[3]}.`,
      () => `Abwechselnd <b>${R[0].join(" ")}</b> und <b>${R[1].join(" ")}</b>.`,
    );
  };

  const links = () => {
    const [start, R] = bis(
      () =>
        aus([
          () => [z(2, 40), [["+", z(4, 15)]]],
          () => [z(2, 6), [["·", 2]]],
          () => [
            z(3, 12),
            [
              ["·", 2],
              ["+", z(1, 6)],
            ],
          ],
          () => [z(70, 120), [["−", z(4, 9)]]],
        ])(),
      ([s, R]) => Math.max(...reihe(s, R, 6)) < 400,
    );
    const Z = reihe(start, R, 6);
    const zurueck = R.map(([o, k]) => `aus <b>${o} ${k}</b> wird <b>${UMGEKEHRT[o]} ${k}</b>`).join(", ");
    return {
      f: `Diese Folge hat schon früher angefangen. Welche zwei Zahlen stehen davor? <b>…, ${liste(Z.slice(2))}</b>`,
      art: "zahlen",
      felder: [
        ["erste Zahl", Z[0]],
        ["zweite Zahl", Z[1]],
      ],
      h: `Such zuerst die Regel. Nach links rechnest du rückwärts: ${zurueck}.`,
      x: [
        [
          `${Z[1]},${Z[0]}`,
          "Die Zahlen stimmen, aber die Reihenfolge nicht. Ganz links steht die erste Zahl.",
        ],
      ],
      l: `${STRAHL.folge(Z, schilder(R, 5))}Nach links wird rückwärts gerechnet: ${zurueck}.`,
    };
  };

  const fehler = () => {
    const k = z(4, 14);
    const s = z(3, 30);
    const Z = reihe(s, [["+", k]], 6);
    const i = z(2, 4);
    const echt = Z[i];
    const F = [...Z];
    F[i] += aus([-2, -1, 1, 2]);
    return {
      f: `${ham} hat eine Folge aufgeschrieben und sich bei einer Zahl verrechnet: <b>${liste(F)}</b>. Welche ist falsch?`,
      w: F.map(de),
      a: i,
      h: "Schreib alle Abstände auf. Zwei davon passen nicht zu den anderen, und zwischen ihnen steht die falsche Zahl.",
      x: [
        [i + 1, `Diese Zahl passt, sie ist ${de(s)} + ${i + 1} · ${k}. Der Fehler steckt direkt daneben.`],
        [i - 1, `Diese Zahl passt, sie ist ${de(s)} + ${i - 1} · ${k}. Der Fehler steckt direkt daneben.`],
      ],
      l: `Die Regel ist immer + ${k}. Statt ${de(F[i])} müsste dort ${de(echt)} stehen.`,
    };
  };

  const zehnte = () => {
    const k = z(3, 12);
    const s = z(2, 25);
    const n = aus([10, 10, 11, 21]);
    const a = s + (n - 1) * k;
    return {
      f: `Die Folge beginnt so: <b>${liste(reihe(s, [["+", k]], 4))} …</b> Wie heißt ihre <b>${n}.</b> Zahl?`,
      a,
      h: `Alle aufschreiben dauert lange. Wie viele Schritte sind es von der 1. bis zur ${n}. Zahl?`,
      x: [
        [s + n * k, `Von der 1. bis zur ${n}. Zahl sind es nur ${n - 1} Schritte.`],
        [
          (n - 1) * k,
          `Das sind die ${n - 1} Schritte. Die Folge fängt aber nicht bei 0 an, sondern bei ${s}.`,
        ],
      ],
      l: `Von der 1. bis zur ${n}. Zahl sind es ${n - 1} Schritte: ${s} + ${n - 1} · ${k} = ${de(a)}.`,
    };
  };

  neu("folgen", {
    titel: "Wie geht es weiter?",
    stufen: [einfach, wechsel, () => aus([links, fehler, zehnte])()],
  });

  /* ---------- Figuren aus Hölzchen und Kästchen ---------- */
  const hoelzchen = (x1, y1, x2, y2) => {
    const l = Math.hypot(x2 - x1, y2 - y1);
    const [dx, dy] = [((x2 - x1) / l) * 5, ((y2 - y1) / l) * 5];
    const [a, b, c, d] = [x1 + dx, y1 + dy, x2 - dx, y2 - dy].map(n => Math.round(n * 10) / 10);
    return `<path d="M${a} ${b}L${c} ${d}" stroke="#11181b" stroke-width="9"/><path d="M${a} ${b}L${c} ${d}" stroke="#f3cf8d" stroke-width="4.6"/><circle cx="${a}" cy="${b}" r="5" fill="#e8483b" stroke="#11181b" stroke-width="2.4"/>`;
  };
  const S = 46; // Länge eines Hölzchens
  const Q = 21; // Seite eines Kästchens

  // Jede Figurenreihe: erste Anzahl, wie viele dazukommen, Breite und Höhe von Bild n. bau liefert die Hölzchen,
  // felder die Kästchen als [Spalte, Zeile].
  const REIHEN = {
    Quadrate: {
      a: 4,
      d: 3,
      breit: n => n * S,
      hoch: S,
      bau: n => {
        const L = [];
        for (let i = 0; i < n; i++) L.push([i * S, 0, (i + 1) * S, 0], [i * S, S, (i + 1) * S, S]);
        for (let i = 0; i <= n; i++) L.push([i * S, 0, i * S, S]);
        return L;
      },
    },
    Dreiecke: {
      a: 3,
      d: 2,
      breit: n => ((n + 1) * S) / 2,
      hoch: S * 0.87,
      bau: n => {
        const P = j => [(j * S) / 2, j % 2 ? 0 : S * 0.87];
        const L = [];
        for (let j = 0; j <= n; j++) L.push([...P(j), ...P(j + 1)]);
        for (let j = 0; j < n; j++) L.push([...P(j), ...P(j + 2)]);
        return L;
      },
    },
    Häuser: {
      a: 6,
      d: 5,
      breit: n => n * S,
      hoch: S * 1.8,
      bau: n => {
        const t = S * 0.8;
        const L = [];
        for (let i = 0; i < n; i++) {
          L.push([i * S, t, (i + 1) * S, t], [i * S, t + S, (i + 1) * S, t + S]);
          L.push([i * S, t, (i + 0.5) * S, 0], [(i + 1) * S, t, (i + 0.5) * S, 0]);
        }
        for (let i = 0; i <= n; i++) L.push([i * S, t, i * S, t + S]);
        return L;
      },
    },
    Waben: {
      a: 6,
      d: 5,
      breit: n => n * S * 1.6,
      hoch: S * 1.75,
      bau: n => {
        const b = S * 1.6;
        const [u, v, w] = [S * 0.4, S * 1.35, S * 1.75];
        const L = [];
        for (let i = 0; i < n; i++) {
          const x = i * b;
          L.push([x, u, x + b / 2, 0], [x + b / 2, 0, x + b, u]);
          L.push([x, v, x + b / 2, w], [x + b / 2, w, x + b, v]);
        }
        for (let i = 0; i <= n; i++) L.push([i * b, u, i * b, v]);
        return L;
      },
    },
    Kreuze: {
      a: 5,
      d: 4,
      breit: n => (2 * n + 1) * Q,
      hoch: n => (2 * n + 1) * Q,
      felder: n =>
        Array.from({ length: 2 * n + 1 }, (_, i) => i).flatMap(i =>
          i == n
            ? [[n, n]]
            : [
                [i, n],
                [n, i],
              ],
        ),
    },
    Tore: {
      a: 5,
      d: 2,
      breit: () => 3 * Q,
      hoch: n => (n + 1) * Q,
      felder: n => [
        [1, 0],
        ...Array.from({ length: n + 1 }, (_, i) => i).flatMap(i => [
          [0, i],
          [2, i],
        ]),
      ],
    },
  };
  const kaestchen = ([x, y]) =>
    `<rect x="${x * Q}" y="${y * Q}" width="${Q}" height="${Q}" fill="#f6c945" stroke="#11181b" stroke-width="2.6"/>`;

  const bilder = R => {
    const hoch = R.felder ? R.hoch(3) : R.hoch;
    const was = R.felder ? "Kästchen" : "Hölzchen";
    let x = 12;
    let h = "";
    for (let n = 1; n <= 3; n++) {
      const b = Math.max(R.breit(n), 52);
      const y = R.felder ? hoch - R.hoch(n) : 0; // Kästchen stehen alle auf derselben Linie
      const teile = R.felder ? R.felder(n).map(kaestchen) : R.bau(n).map(l => hoelzchen(...l));
      h += `<g transform="translate(${Math.round(x + (b - R.breit(n)) / 2)} ${10 + y})">${teile.join("")}</g><text x="${Math.round(x + b / 2)}" y="${Math.round(hoch + 42)}">Bild ${n}</text>`;
      x += b + 46;
    }
    const W = Math.round(x - 34);
    const H = Math.round(hoch + 52);
    return `<svg class="ma-strahl ma-hoelzer" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMid" style="max-width:${Math.round(W * 1.15)}px" role="img" aria-label="Drei Bilder aus ${was}. Bild 1 hat ${R.a}, Bild 2 hat ${R.a + R.d}, Bild 3 hat ${R.a + 2 * R.d} ${was}."><g stroke-linecap="round" fill="none">${h}</g></svg>`;
  };
  const mitReihe = f => () => {
    const name = aus(Object.keys(REIHEN));
    const R = REIHEN[name];
    return {
      b: bilder(R),
      reihe: name,
      ...f(R, n => R.a + (n - 1) * R.d, R.felder ? "Kästchen" : "Hölzchen"),
    };
  };
  const nichtMal = R => `So oft wird Bild 1 nicht gebraucht. Von Bild zu Bild kommen immer nur ${R.d} dazu.`;

  neu("figuren", {
    titel: "Bilder, die wachsen",
    stufen: [
      mitReihe((R, anzahl, was) => {
        const n = aus([4, 4, 5]);
        return {
          f: `Wie viele ${was} braucht <b>Bild ${n}</b>?`,
          a: anzahl(n),
          h: `Zähle die ${was} in Bild 2 und in Bild 3. Wie viele sind dazugekommen?`,
          x: [
            [n * R.a, nichtMal(R)],
            [anzahl(n - 1), `Das ist erst Bild ${n - 1}. Für Bild ${n} kommen noch einmal ${R.d} dazu.`],
            [anzahl(n + 1), `Das ist schon Bild ${n + 1}.`],
          ],
          l: `Bild 1 hat ${R.a}, dann kommen jedes Mal ${R.d} dazu: ${[1, 2, 3, 4, 5].slice(0, n).map(anzahl).join(", ")}.`,
        };
      }),
      mitReihe((R, anzahl, was) => {
        const n = z(7, 12);
        return {
          f: `Wie viele ${was} braucht <b>Bild ${n}</b>? Versuch es, ohne zu zeichnen.`,
          a: anzahl(n),
          h: `Bild 1 hat ${R.a} ${was}, danach kommen jedes Mal ${R.d} dazu. Wie oft, bis du bei Bild ${n} bist?`,
          x: [
            [anzahl(n + 1), `Von Bild 1 bis Bild ${n} sind es nur ${n - 1} Schritte.`],
            [n * R.a, nichtMal(R)],
            [(n - 1) * R.d, `So viele kommen dazu. Die ${R.a} ${was} von Bild 1 fehlen noch.`],
          ],
          l: `${R.a} + ${n - 1} · ${R.d} = ${anzahl(n)}`,
        };
      }),
      mitReihe((R, anzahl, was) => {
        const n = z(8, 20);
        if (Math.random() < 0.5)
          return {
            f: `Ein Bild aus dieser Reihe besteht aus genau <b>${anzahl(n)}</b> ${was}. Welche Nummer hat es?`,
            a: n,
            h: `Nimm die ${R.a} ${was} von Bild 1 weg. Wie oft sind dann ${R.d} dazugekommen?`,
            x: [[n - 1, `So oft kamen ${was} dazu. Bild 1 selbst zählt aber auch mit.`]],
            l: `${anzahl(n)} − ${R.a} = ${(n - 1) * R.d}, und ${(n - 1) * R.d} : ${R.d} = ${n - 1}. Nach Bild 1 kommen also noch ${n - 1} Schritte: Bild ${n}.`,
          };
        const hat = anzahl(n) + z(1, R.d - 1);
        return {
          f: `${ham} hat <b>${hat}</b> ${was}. Welche Nummer hat das größte Bild dieser Reihe, das er damit legen kann?`,
          a: n,
          h: `Nimm zuerst die ${R.a} ${was} für Bild 1 weg. Wie oft kann er dann noch ${R.d} dazulegen?`,
          x: [
            [n + 1, `Für Bild ${n + 1} bräuchte er ${anzahl(n + 1)} ${was}. So viele hat er nicht.`],
            [n - 1, "Fast! Ein Bild weiter reicht es auch noch."],
          ],
          l: `Bild ${n} braucht ${R.a} + ${n - 1} · ${R.d} = ${anzahl(n)} ${was}, Bild ${n + 1} schon ${anzahl(n + 1)}. Es bleiben ${hat - anzahl(n)} übrig.`,
        };
      }),
    ],
  });

  /* ---------- Mengen ---------- */
  const N0 = "ℕ<sub>0</sub>";
  const klammer = (Z, offen = true) => `{${Z.map(de).join("; ")}${offen ? "; …" : ""}}`;

  const REIHE = d =>
    ["Dreier", "Vierer", "Fünfer", "Sechser", "Siebener", "Achter", "Neuner", "Zehner"][d - 3] + "reihe";

  // Unendliche Mengen: die ersten Zahlen, wer dazugehört und wie man es erklärt
  const vielfache = d => ({
    Z: [1, 2, 3, 4].map(i => i * d),
    hat: n => n > 0 && n % d == 0,
    wie: d == 2 ? "Das sind die geraden Zahlen." : `Das ist die ${REIHE(d)}.`,
  });
  const UNGERADE = { Z: [1, 3, 5, 7], hat: n => n % 2 == 1, wie: "Das sind die ungeraden Zahlen." };
  const schritte = (s, d) => ({
    Z: [0, 1, 2, 3].map(i => s + i * d),
    hat: n => n >= s && (n - s) % d == 0,
    wie: `Es geht immer um ${d} weiter.`,
  });
  const QUADRATE = {
    Z: [1, 4, 9, 16],
    hat: n => n > 0 && Number.isInteger(Math.sqrt(n)),
    wie: "Das sind 1 · 1, 2 · 2, 3 · 3, 4 · 4 und so weiter.",
  };
  const DOPPELT = {
    Z: [1, 2, 4, 8],
    hat: n => n > 0 && Number.isInteger(Math.log2(n)),
    wie: "Jede Zahl ist doppelt so groß wie die davor.",
  };
  // Nachbarn einer Zahl in der Menge, damit man sieht, was übersprungen wird
  const rundum = (M, n) => {
    let a = n - 1;
    let b = n + 1;
    while (a > 0 && !M.hat(a)) a--;
    while (!M.hat(b)) b++;
    return [a, b];
  };

  const element = (n, menge, ist, h, l) => ({
    f: "Welches Zeichen gehört dazwischen?",
    art: "zeichen",
    z: ["∈", "∉"],
    links: de(n),
    rechts: menge,
    a: ist ? "∈" : "∉",
    h,
    l: `${l} Also: ${de(n)} ${ist ? "∈" : "∉"} ${menge}`,
    g: `${de(n)} ${ist ? "∈" : "∉"} ${menge}`,
  });
  const inFolge = (M, n) => {
    const ist = M.hat(n);
    const [a, b] = rundum(M, n);
    return element(
      n,
      klammer(M.Z),
      ist,
      `Setze die Menge in Gedanken fort. ${M.wie}`,
      `${M.wie} ${ist ? `Nach der ${de(a)} kommt die ${de(n)}.` : `Nach der ${de(a)} kommt gleich die ${de(b)}, die ${de(n)} ist nicht dabei.`}`,
    );
  };
  // Mal gehört die Zahl dazu, mal liegt sie daneben
  const probe = (M, von, hoechstens) => {
    const ja = Math.random() < 0.5;
    return bis(
      () => z(von, hoechstens),
      n => M.hat(n) == ja && !M.Z.includes(n),
    );
  };

  neu("element", {
    titel: "Gehört sie dazu?",
    stufen: [
      () => {
        if (Math.random() < 0.45) {
          const n = aus([0, 0, 1, z(2, 99), z(100, 9999)]);
          const mit0 = Math.random() < 0.5;
          const M = mit0 ? N0 : "ℕ";
          const ist = mit0 || n > 0;
          return element(
            n,
            M,
            ist,
            `ℕ sind die Zahlen, mit denen man zählt: 1, 2, 3 … Bei ${N0} ist auch die 0 dabei.`,
            n
              ? `Die ${de(n)} ist eine natürliche Zahl.`
              : mit0
                ? `${N0} sind die natürlichen Zahlen mit der 0.`
                : "Beim Zählen fängt man mit der 1 an. Die 0 ist keine natürliche Zahl.",
          );
        }
        const d = z(2, 9);
        const Z = Array.from({ length: z(4, 5) }, (_, i) => (i + 1) * d);
        const n = Math.random() < 0.5 ? aus(Z) : aus([Z[Z.length - 1] + d, ...Z.map(x => x + 1)]);
        const ist = Z.includes(n);
        return element(
          n,
          klammer(Z, false),
          ist,
          "Hier stehen keine drei Punkte. Zur Menge gehören nur die Zahlen, die du siehst.",
          ist
            ? `Die ${n} steht in der Klammer.`
            : `Die ${n} steht nicht in der Klammer, und ohne die drei Punkte geht es auch nicht weiter.`,
        );
      },
      () => {
        const M = aus([UNGERADE, vielfache(2), vielfache(3), vielfache(4), vielfache(5), vielfache(10)]);
        return inFolge(M, probe(M, M.Z[3] + 1, M.Z[3] * 4));
      },
      () => {
        const M = aus([
          () => QUADRATE,
          () => DOPPELT,
          () => schritte(z(1, 6), z(4, 7)),
          () => schritte(z(1, 6), z(4, 7)),
          () => vielfache(z(6, 9)),
        ])();
        return inFolge(M, probe(M, M.Z[3] + 1, M == QUADRATE || M == DOPPELT ? 130 : M.Z[3] * 4));
      },
    ],
  });

  // Alle Elemente antippen. Z sind die Zahlen zur Auswahl, hat entscheidet
  const tippe = (f, Z, hat, h, l, x = []) => {
    const D = misch([...new Set(Z)]).slice(0, 7);
    return {
      f,
      art: "mehrfach",
      w: D.map(de),
      a: D.map((n, i) => (hat(n) ? i : -1)).filter(i => i >= 0),
      h,
      x: [
        ...x.map(([pruef, t]) => [
          W =>
            pruef(
              W.map(i => D[i]),
              D,
            ),
          t,
        ]),
        [W => W.every(i => hat(D[i])), "Was du angetippt hast, stimmt. Es fehlt aber noch etwas."],
        [W => W.some(i => !hat(D[i])), W => `${de(D[W.find(i => !hat(D[i]))])} gehört nicht dazu. ${h}`],
      ],
      l: `${l} ${D.filter(hat)
        .sort((a, b) => a - b)
        .map(n => `<b>${de(n)}</b>`)
        .join(", ")}.`,
    };
  };
  const genug = t => t.a.length > 1 && t.a.length < t.w.length - 1;
  const streu = (a, b, n = 14) => Array.from({ length: n }, () => z(a, b));

  neu("mengen", {
    titel: "Elemente suchen",
    stufen: [
      () => {
        const M = aus([UNGERADE, vielfache(2), vielfache(3), vielfache(4), vielfache(5)]);
        return bis(
          () =>
            tippe(
              `Tippe alle Elemente der Menge an: <b>${klammer(M.Z)}</b>`,
              streu(1, M.Z[3] * 3),
              M.hat,
              M.wie,
              "Dazu gehören:",
            ),
          genug,
        );
      },
      () =>
        bis(() => {
          const k = z(5, 12);
          const u = z(11, 30);
          const d = z(6, 9);
          return aus([
            () =>
              tippe(
                `K ist die Menge aller <b>natürlichen Zahlen, die kleiner als ${k}</b> sind. Tippe ihre Elemente an.`,
                [0, 0, k, k, ...streu(1, k + 6)],
                n => n > 0 && n < k,
                `„Kleiner als ${k}“ heißt: Die ${k} selbst gehört nicht dazu. Und wie ist das mit der 0?`,
                "Dazu gehören:",
                [
                  [W => W.includes(0), "Die 0 ist keine natürliche Zahl. Man zählt ab der 1."],
                  [W => W.includes(k), `Die ${k} ist nicht kleiner als ${k}.`],
                ],
              ),
            () =>
              tippe(
                `Z ist die Menge aller natürlichen Zahlen, die <b>größer als ${u} und kleiner als ${u + 8}</b> sind. Tippe ihre Elemente an.`,
                [u, u + 8, ...streu(u - 4, u + 12)],
                n => n > u && n < u + 8,
                `Die ${u} und die ${u + 8} selbst gehören nicht dazu.`,
                "Dazu gehören:",
              ),
            () =>
              tippe(
                `R ist die Menge aller Zahlen aus der <b>${REIHE(d)}</b>. Tippe ihre Elemente an.`,
                streu(d, d * 12, 20),
                n => n % d == 0,
                `Sag die ${REIHE(d)} auf: ${[1, 2, 3, 4, 5].map(i => i * d).join(", ")} …`,
                "Dazu gehören:",
              ),
          ])();
        }, genug),
      () =>
        bis(() => {
          const [a, b] = aus([
            [2, 3],
            [2, 5],
            [3, 5],
            [3, 4],
          ]);
          const [A, B] = [vielfache(a), vielfache(b)];
          const q = z(4, 9);
          return aus([
            () =>
              tippe(
                `A = ${klammer(A.Z)} und B = ${klammer(B.Z)}. Welche Zahlen gehören <b>zu beiden Mengen</b>?`,
                [...streu(1, 62, 12), ...[1, 2, 3, 4].map(i => i * a * b)],
                n => A.hat(n) && B.hat(n),
                `Prüfe jede Zahl zweimal: Gehört sie zu A? Und gehört sie auch zu B?`,
                "In beiden Mengen sind:",
              ),
            () =>
              tippe(
                `A = ${klammer(A.Z)} und B = ${klammer(B.Z)}. Welche Zahlen gehören <b>zu A, aber nicht zu B</b>?`,
                [...streu(1, 40, 12), ...[1, 2, 3].map(i => i * a * b)],
                n => A.hat(n) && !B.hat(n),
                `Such zuerst alle Elemente von A. Lass dann die weg, die auch zu B gehören.`,
                "In A, aber nicht in B sind:",
              ),
            () =>
              tippe(
                `Q ist die Menge aller zweistelligen Zahlen mit der <b>Quersumme ${q}</b>. Tippe ihre Elemente an.`,
                [
                  ...Array.from({ length: q }, (_, i) => (i + 1) * 10 + q - i - 1),
                  ...streu(10, 99, 10),
                  100 + q - 1,
                ],
                n => n > 9 && n < 100 && quer(n) == q,
                `Die Quersumme ist die Summe der Ziffern. Und die Zahl muss zweistellig sein.`,
                "Dazu gehören:",
              ),
          ])();
        }, genug),
    ],
  });

  /* ---------- Schätzen mit dem Zählgitter ---------- */
  const { streue, bild } = RASTER;
  const GITTER = [
    [4, 3],
    [5, 3],
    [5, 4],
    [4, 4],
  ];
  const gleichmaessig = () => 1;
  const wolke = (x, y) => Math.exp(-((x - 0.5) ** 2) * 4.5 - (y - 0.5) ** 2 * 3);

  neu("raster", {
    titel: "Mit dem Zählgitter",
    stufen: [
      () => {
        const [s, r] = aus(GITTER);
        // Ein Feld, das zum Ganzen passt
        const [B, gelb] = bis(
          () => {
            const B = streue(s * r * z(4, 7) + z(0, 6), s, r, gleichmaessig);
            const mittel = B.P.length / B.F.length;
            return [B, B.F.findIndex(c => Math.abs(c - mittel) < 0.6)];
          },
          ([, g]) => g >= 0,
        );
        const c = B.F[gelb];
        const n = s * r;
        return {
          f: "Zähle das gelbe Feld. Wie viele Punkte sind es dann ungefähr im ganzen Bild?",
          b: bild(B, { gelb }),
          art: "ungefaehr",
          a: c * n,
          von: (c - 1) * n,
          bis: (c + 1) * n,
          n: B.P.length,
          feld: [gelb, c],
          h: "Zähle auch die Felder des Gitters. Dann rechnest du: Punkte im gelben Feld mal Anzahl der Felder.",
          x: [
            [v => v <= c + 1, "Das ist nur das gelbe Feld. Wie viele solche Felder gibt es?"],
            [n, `${n} ist die Anzahl der Felder. In jedem davon liegen mehrere Punkte.`],
          ],
          g: `Genau sind es ${B.P.length}.`,
          l: `Im gelben Feld sind ${c} Punkte, und es gibt ${n} Felder: ${c} · ${n} = ${c * n}. Genau sind es ${B.P.length}.`,
        };
      },
      () => {
        const [s, r] = aus(GITTER);
        const B = streue(s * r * z(5, 8), s, r, (x, y) => 0.25 + 0.75 * wolke(x, y));
        const n = B.P.length;
        const mittel = Math.round(n / (s * r));
        return {
          f: "Such dir selbst ein passendes Feld aus. Wie viele Punkte sind es ungefähr?",
          b: bild(B),
          art: "ungefaehr",
          a: mittel * s * r,
          von: Math.floor(n * 0.72),
          bis: Math.ceil(n * 1.3),
          n,
          h: "Nimm ein Feld, das nicht ganz voll und nicht ganz leer ist. Zähle es und rechne mal Anzahl der Felder.",
          x: [
            [
              v => v < n * 0.72,
              "Das ist zu wenig. War dein Feld vielleicht eines vom Rand, mit wenigen Punkten?",
            ],
            [v => v > n * 1.3, "Das ist zu viel. War dein Feld vielleicht das vollste in der Mitte?"],
          ],
          g: `Genau sind es ${n}.`,
          l: `Ein mittleres Feld hat ungefähr ${mittel} Punkte, und es gibt ${s * r} Felder: ${mittel} · ${s * r} = ${mittel * s * r}. Genau sind es ${n}.`,
        };
      },
      () => {
        const B = streue(
          z(9, 21) * 10 + z(0, 9),
          5,
          4,
          aus([gleichmaessig, (x, y) => 0.4 + 0.6 * wolke(x, y)]),
        );
        const n = B.P.length;
        return {
          f: "Jetzt ohne Gitter: Denk dir eines und schätze, wie viele Punkte es sind.",
          b: bild(B, { gitter: false }),
          art: "ungefaehr",
          a: Math.round(n / 10) * 10,
          von: Math.floor(n * 0.68),
          bis: Math.ceil(n * 1.35),
          n,
          h: "Teile das Bild in Gedanken in vier Spalten und drei Zeilen. Zähle eines dieser zwölf Felder.",
          x: [
            [
              v => v < n * 0.68,
              "Das ist zu wenig. Zähle ein Stück ganz genau und überlege, wie oft es ins Bild passt.",
            ],
            [
              v => v > n * 1.35,
              "Das ist zu viel. Zähle ein Stück ganz genau und überlege, wie oft es ins Bild passt.",
            ],
          ],
          g: `Genau sind es ${n}.`,
          l: `Mit 5 Spalten und 4 Zeilen sind in einem Feld ungefähr ${Math.round(n / 20)} Punkte: ${Math.round(n / 20)} · 20 = ${Math.round(n / 20) * 20}. Genau sind es ${n}.`,
        };
      },
    ],
  });

  /* ---------- Vernünftig überlegen ---------- */
  // [Satz, passt, zu klein, zu groß, Tipp, Begründung]
  const WELT = [
    [
      "So viele Menschen leben in München.",
      1500000,
      15000,
      150000000,
      "In ganz Deutschland leben gut 80 Millionen Menschen.",
      "In München leben rund anderthalb Millionen Menschen. 150 Millionen wären mehr als in ganz Deutschland.",
    ],
    [
      "So viele Menschen leben in Bayern.",
      13000000,
      130000,
      1300000000,
      "Allein in München sind es schon anderthalb Millionen.",
      "In Bayern leben rund 13 Millionen Menschen. 130\u00a0000 wären weniger als allein in München.",
    ],
    [
      "So viele Zuschauer passen in die Allianz Arena.",
      75000,
      7500,
      750000,
      "Ganz München hat anderthalb Millionen Einwohner. Die Hälfte davon passt sicher nicht hinein.",
      "In die Allianz Arena passen rund 75\u00a0000 Menschen. 750\u00a0000 wäre halb München.",
    ],
    [
      "So viele Stufen hat der Turm vom Alten Peter in München.",
      300,
      30,
      3000,
      "Von einem Stockwerk zum nächsten sind es ungefähr 20 Stufen.",
      "Es sind gut 300 Stufen. 30 Stufen hat schon ein kleines Treppenhaus.",
    ],
    [
      "So viele Blätter sind in einem Paket Druckerpapier.",
      500,
      50,
      5000,
      "Ein Paket ist ungefähr 5 cm dick.",
      "In einem Paket sind meistens 500 Blatt. 5000 Blatt übereinander wären einen halben Meter hoch.",
    ],
    [
      "So oft schlägt dein Herz in einer Minute.",
      80,
      8,
      800,
      "Miss nach: Leg zwei Finger ans Handgelenk und zähle eine Viertelminute lang. Dann nimm mal 4.",
      "Ein Herz schlägt ungefähr 80 Mal in der Minute, also etwas öfter als einmal in jeder Sekunde.",
    ],
    [
      "So viele Kilometer fährt man mit dem Auto von München nach Hamburg.",
      800,
      80,
      8000,
      "Die Fahrt dauert ungefähr einen ganzen Tag lang, etwa acht Stunden.",
      "Es sind knapp 800 km. 80 km sind es ungefähr bis Ingolstadt, 8000 km wären weiter als bis nach New York.",
    ],
    [
      "So viele Meter ist die Zugspitze hoch.",
      3000,
      300,
      30000,
      "Ein Flugzeug fliegt ungefähr 10\u00a0000 m hoch.",
      "Die Zugspitze ist 2962 m hoch, also rund 3000 m.",
    ],
    [
      "So viele Meter sind die Türme der Frauenkirche hoch.",
      100,
      10,
      1000,
      "Ein Haus mit drei Stockwerken ist ungefähr 10 m hoch.",
      "Die Türme sind knapp 100 m hoch.",
    ],
    [
      "So viele Haare hat ein Mensch auf dem Kopf.",
      100000,
      1000,
      10000000,
      "Auf einem Fleck, so groß wie ein Fingernagel, wachsen ungefähr 200 Haare.",
      "Es sind ungefähr 100\u00a0000. 1000 Haare wären fast eine Glatze.",
    ],
    [
      "An so vielen Tagen im Jahr hast du Schule.",
      190,
      60,
      365,
      "Ein Jahr hat 52 Wochen, und ungefähr 14 davon sind Ferien.",
      "52 − 14 = 38 Wochen mit je 5 Schultagen: 38 · 5 = 190.",
    ],
    [
      "So viele Minuten hat ein Tag ungefähr.",
      1400,
      140,
      14000,
      "Ein Tag hat 24 Stunden, und jede hat 60 Minuten. Rechne zuerst 20 · 60.",
      "24 · 60 = 1440.",
    ],
    [
      "So viele Kilogramm wiegt ein Elefant.",
      5000,
      500,
      50000,
      "Ein Pferd wiegt ungefähr 500 kg.",
      "Ein Elefant wiegt ungefähr so viel wie zehn Pferde, also rund 5000 kg.",
    ],
    [
      "So viele Kinder passen in einen Reisebus.",
      50,
      5,
      500,
      "Auf einem Ausflug füllen zwei Klassen ungefähr einen Bus.",
      "Ein Reisebus hat ungefähr 50 Plätze.",
    ],
  ];
  // [Satz von Ham Ster, seine Zahl, Zahl zum Vergleichen, Tipp, Begründung]. Stimmt, wenn beide ungefähr gleich sind.
  const KANN = [
    [
      "Ein Kind in der 5. Klasse ist ungefähr 4000 Tage alt.",
      4000,
      11 * 365,
      "Ein Jahr hat 365 Tage. Runde auf 400.",
      "Mit 11 Jahren sind es 11 · 365 = 4015 Tage.",
    ],
    [
      "Ein Jahr hat ungefähr 90\u00a0000 Stunden.",
      90000,
      365 * 24,
      "Ein Jahr hat rund 400 Tage, jeder hat rund 20 Stunden.",
      "400 · 20 sind nur 8000. Genau sind es 365 · 24 = 8760 Stunden.",
    ],
    [
      "Eine Woche hat ungefähr 10\u00a0000 Minuten.",
      10000,
      7 * 24 * 60,
      "Ein Tag hat 24 · 60 = 1440 Minuten.",
      "7 · 1440 = 10\u00a0080.",
    ],
    [
      "1000 Blatt Papier übereinander sind ungefähr 10 cm hoch.",
      10,
      10,
      "Ein Paket mit 500 Blatt ist ungefähr 5 cm dick.",
      "1000 Blatt sind zwei Pakete, also 5 cm + 5 cm.",
    ],
    [
      "Eine Million Sekunden sind ungefähr ein ganzes Jahr.",
      365,
      11.6,
      "Ein Tag hat rund 90\u00a0000 Sekunden. Wie viele Tage passen in eine Million Sekunden?",
      "Eine Million Sekunden sind nur knapp 12 Tage.",
    ],
    [
      "Dein Herz schlägt an einem Tag ungefähr 100\u00a0000 Mal.",
      100000,
      80 * 1440,
      "In jeder Minute sind es rund 80 Schläge, und ein Tag hat rund 1400 Minuten.",
      "80 · 1400 = 112\u00a0000. Das ist ungefähr 100\u00a0000.",
    ],
    [
      "Ein Buch mit 200 Seiten hat ungefähr 10 Millionen Wörter.",
      10000000,
      200 * 300,
      "Auf einer Seite stehen rund 300 Wörter.",
      "200 · 300 sind nur 60\u00a0000 Wörter.",
    ],
    [
      "Wer jeden Tag 1 € spart, hat nach drei Jahren ungefähr 1000 €.",
      1000,
      3 * 365,
      "Wie viele Tage haben drei Jahre?",
      "3 · 365 = 1095. Also sind es sogar etwas mehr als 1000 €.",
    ],
    [
      "Mit 10\u00a0000 Schritten kommst du zu Fuß von München nach Nürnberg.",
      7,
      170,
      "Ein Schritt ist kürzer als 1 m. Wie viele Kilometer sind dann 10\u00a0000 Schritte höchstens?",
      "10\u00a0000 Schritte sind weniger als 10 km. Nach Nürnberg sind es rund 170 km.",
    ],
    [
      "Wer jede Sekunde eine Zahl sagt, kann in einer Stunde ungefähr bis 3600 zählen.",
      3600,
      3600,
      "Eine Stunde hat 60 Minuten, und jede Minute hat 60 Sekunden.",
      "60 · 60 = 3600.",
    ],
    [
      "Ein Fußballspiel dauert ungefähr 500 Sekunden.",
      500,
      90 * 60,
      "Ein Spiel dauert 90 Minuten. Wie viele Sekunden hat eine Minute?",
      "90 · 60 = 5400 Sekunden. 500 Sekunden sind nicht einmal 10 Minuten.",
    ],
    [
      "Alle Kinder in einer Klasse haben zusammen ungefähr 300 Finger.",
      300,
      28 * 10,
      "In einer Klasse sind knapp 30 Kinder.",
      "28 Kinder mit je 10 Fingern haben zusammen 280 Finger.",
    ],
    [
      "50 Autos hintereinander sind ungefähr 1 km lang.",
      1000,
      50 * 5,
      "Ein Auto ist 4 bis 5 m lang.",
      "50 · 5 m sind nur 250 m.",
    ],
    [
      "In einem Schuljahr bist du ungefähr 1000 Stunden im Unterricht.",
      1000,
      190 * 6,
      "Du hast an rund 190 Tagen Schule, jedes Mal ungefähr 6 Stunden.",
      "190 · 6 = 1140. Das ist ungefähr 1000.",
    ],
  ];
  const AUFGABEN = [
    (a, b) =>
      `In einem Kino gibt es <b>${a}</b> Reihen mit je <b>${b}</b> Plätzen. Wie viele Plätze sind das ungefähr?`,
    (a, b) =>
      `Auf einer Buchseite stehen <b>${a}</b> Zeilen mit je <b>${b}</b> Buchstaben. Wie viele Buchstaben sind das ungefähr?`,
    (a, b) =>
      `Auf dem Markt stehen <b>${a}</b> Kisten mit je <b>${b}</b> Äpfeln. Wie viele Äpfel sind das ungefähr?`,
    (a, b) =>
      `<b>${a}</b> Kinder haben je <b>${b}</b> Kastanien gesammelt. Wie viele Kastanien sind das ungefähr?`,
    (a, b) =>
      `Ein Lastwagen bringt <b>${a}</b> Pakete mit je <b>${b}</b> Heften. Wie viele Hefte sind das ungefähr?`,
  ];

  neu("ueberlegen", {
    titel: "Kann das sein?",
    stufen: [
      () => {
        const [satz, gut, klein, gross, h, l] = aus(WELT);
        return {
          f: `Welche Zahl passt? <b>${satz}</b>`,
          ...wahl(de(gut), [de(klein), de(gross)]),
          h,
          l,
          probe: [gut, klein, gross],
        };
      },
      () => {
        const [A, B] = [z(3, 9) * 10, z(3, 9) * 10];
        const a = A + aus([-3, -2, -1, 1, 2, 3]);
        const b = B + aus([-3, -2, -1, 1, 2, 3]);
        return {
          f: aus(AUFGABEN)(a, b),
          ...wahl(de(A * B), [de((A * B) / 10), de(A * B * 10)]),
          h: `Runde beide Zahlen auf Zehner: ${a} ≈ ${A} und ${b} ≈ ${B}. Dann rechne im Kopf.`,
          l: `${a} ≈ ${A} und ${b} ≈ ${B}, und ${A} · ${B} = ${de(A * B)}. Genau sind es ${de(a * b)}.`,
          probe: [a, b],
        };
      },
      () => {
        const [satz, sagt, echt, h, l] = aus(KANN);
        const gut = Math.max(sagt / echt, echt / sagt) < 1.3;
        return {
          f: `${ham} behauptet: <b>„${satz}“</b> Kann das stimmen?`,
          w: ["Ja, das kommt hin", "Nein, das passt nicht"],
          a: gut ? 0 : 1,
          h,
          l,
          probe: [sagt, echt],
        };
      },
    ],
  });

  /* ---------- Säulendiagramm mit gerundeten Werten ---------- */
  const TAGE = ["Mo", "Di", "Mi", "Do", "Fr"];
  const LANG = { Mo: "Montag", Di: "Dienstag", Mi: "Mittwoch", Do: "Donnerstag", Fr: "Freitag" };
  const DINGE = [
    ["Kraniche", "am Schlafplatz"],
    ["Gäste", "im Hafenmuseum"],
    ["Fische", "auf dem Fischmarkt"],
    ["Muscheln", "am Strand"],
  ];
  const NAME = { 10: "Zehner", 100: "Hunderter", 1000: "Tausender", 10000: "Zehntausender" };
  const rund = (n, s) => Math.floor(n / s + 0.5) * s;
  // Vier verschieden hohe Säulen. klein ist der Wert eines kleinen Schritts.
  const reiheAus = (n, klein, hoch) =>
    bis(
      () => Array.from({ length: n }, () => z(1, hoch) * klein),
      W => new Set(W).size == n && Math.max(...W) >= (hoch - 3) * klein,
    );

  neu("saeulen", {
    titel: "Säulendiagramm",
    stufen: [
      () => {
        const klein = aus([10, 100, 100, 1000]);
        const W = reiheAus(4, klein, 14);
        const N = TAGE.slice(0, 4);
        const [was, wo] = aus(DINGE);
        const i = z(0, 3);
        const b = SAEULEN.bild({ werte: W, namen: N, klein, gross: 5 * klein, bis: 15 * klein });
        const h = `Ein kleiner Schritt ist ${de(klein)} wert. Geh von der Oberkante der Säule waagrecht nach links und zähle die Striche.`;
        const l = `Zwischen zwei Zahlen sind fünf kleine Schritte, jeder ist ${de(klein)} wert. Die Säule für ${LANG[N[i]]} reicht bis ${de(W[i])}.`;
        if (Math.random() < 0.3)
          return {
            f: `An welchem Tag waren es rund <b>${de(W[i])}</b> ${was} ${wo}?`,
            b,
            w: N.map(t => LANG[t]),
            a: i,
            h: `Ein kleiner Schritt ist ${de(klein)} wert. Such ${de(W[i])} links an der Skala und geh von dort waagrecht nach rechts.`,
            l,
          };
        return {
          f: `Wie viele ${was} waren es am <b>${LANG[N[i]]}</b> ungefähr?`,
          b,
          a: W[i],
          h,
          x: W.map((w, j) => [w, `So hoch ist die Säule für ${LANG[N[j]]}.`]).filter((_, j) => j != i),
          l,
        };
      },
      () => {
        const klein = aus([10, 100, 1000]);
        // Die genaue Zahl liegt nie auf einem Strich, und die Säulen daneben gehören zu typischen Fehlern
        const genau = bis(
          () => z(3 * klein, 13 * klein),
          n => n % klein && Math.abs((n % klein) - klein / 2) < klein * 0.42,
        );
        const gut = rund(genau, klein);
        const falsch = genau < gut ? gut - klein : gut + klein; // in die falsche Richtung gerundet
        const rest = bis(
          () => [z(1, 15) * klein, z(1, 15) * klein],
          R => R[0] != R[1] && R.every(r => r != gut && r != falsch),
        );
        const W = misch([gut, falsch, ...rest]);
        const [was] = aus(DINGE);
        return {
          f: `Am Freitag waren es genau <b>${de(genau)}</b> ${was}. Welche Säule gehört zum Freitag?`,
          b: SAEULEN.bild({
            werte: W,
            namen: ["A", "B", "C", "D"],
            klein,
            gross: 5 * klein,
            bis: 15 * klein,
          }),
          w: ["A", "B", "C", "D"],
          a: W.indexOf(gut),
          h: `Alle Säulen enden genau auf einem Strich. Sie sind also auf ${NAME[klein]} gerundet. Runde ${de(genau)} genauso.`,
          x: [
            [
              W.indexOf(falsch),
              `Diese Säule zeigt ${de(falsch)}. Schau beim Runden noch einmal auf die Ziffer rechts daneben.`,
            ],
          ],
          l: `Die Säulen sind auf ${NAME[klein]} gerundet: ${de(genau)} ≈ ${de(gut)}. Bis dahin reicht Säule ${"ABCD"[W.indexOf(gut)]}.`,
          probe: [genau, klein],
        };
      },
      () => {
        const s = aus([100, 1000, 1000, 10000]);
        const [was] = aus(DINGE);
        return aus([
          () => {
            const n = bis(
              () => z(2 * s, 19 * s),
              x => x % s,
            );
            const cm = aus([1, 1, 2]);
            const gut = rund(n, s) / s;
            return {
              f: `Deka zeichnet für je <b>${de(s)}</b> ${was} <b>${cm} cm</b>. Vorher rundet sie auf ${NAME[s]}. Wie hoch wird die Säule für <b>${de(n)}</b> ${was}?`,
              e: "cm",
              a: gut * cm,
              h: `Runde ${de(n)} zuerst auf ${NAME[s]}. Wie viele ${NAME[s]} sind das? Für jeden kommen ${cm} cm dazu.`,
              x: [
                [
                  Math.floor(n / s) * cm == gut * cm ? (gut + 1) * cm : Math.floor(n / s) * cm,
                  "Hast du richtig gerundet? Schau auf die Ziffer rechts neben der Rundungsstelle.",
                ],
                ...(cm > 1
                  ? [[gut, `So viele ${NAME[s]} sind es. Für jeden braucht Deka aber ${cm} cm.`]]
                  : []),
              ],
              l: `${de(n)} ≈ ${de(gut * s)}, das sind ${gut} ${NAME[s]}: ${gut} · ${cm} cm = ${gut * cm} cm.`,
              probe: [n, s, cm],
            };
          },
          () => {
            const r = z(12, 80) * s;
            const W = misch([r - s / 2, r + s / 2 - 1, r + s / 2]);
            return {
              f: `Eine Säule zeigt <b>${de(r)}</b> ${was}, gerundet auf ${NAME[s]}. Welche genaue Zahl kann es <b>nicht</b> gewesen sein?`,
              w: W.map(de),
              a: W.indexOf(r + s / 2),
              h: `Runde jede der drei Zahlen auf ${NAME[s]}. Bei welcher kommt nicht ${de(r)} heraus?`,
              l: `${de(r - s / 2)} wird auf ${de(r)} aufgerundet und ${de(r + s / 2 - 1)} wird abgerundet. Aber ${de(r + s / 2)} wird schon auf ${de(r + s)} aufgerundet.`,
              probe: [r, s],
            };
          },
          () => ({
            f: `Zwei Säulen sind genau gleich hoch. Beide Zahlen sind auf <b>${NAME[s]}</b> gerundet. Um wie viele können sich die genauen Zahlen höchstens unterscheiden?`,
            a: s - 1,
            h: `Nimm an, beide Säulen zeigen ${de(5 * s)}. Welche ist die kleinste genaue Zahl, die dazu passt, und welche die größte?`,
            x: [
              [s, `Fast! ${de(5 * s - s / 2)} passt noch, aber ${de(5 * s + s / 2)} wird schon aufgerundet.`],
            ],
            l: `Zum Beispiel bei ${de(5 * s)}: Die kleinste passende Zahl ist ${de(5 * s - s / 2)}, die größte ${de(5 * s + s / 2 - 1)}. Der Unterschied ist ${de(s - 1)}.`,
            probe: [s],
          }),
        ])();
      },
    ],
  });
}

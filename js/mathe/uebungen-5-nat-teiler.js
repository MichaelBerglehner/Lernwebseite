/* Übungen mit drei Stufen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 7 (Teilland): Teiler und Vielfache, Teilbarkeitsregeln,
   Primzahlen, ggT und kgV. Aufbau einer Aufgabe siehe training.js, Werkzeuge siehe teiler.js.
   Jede Übung wird in tests/mathe-uebungen.js mit eigenem Rechenweg geprüft. */
{
  const { z, aus, misch, bis, de, quer } = MZ;
  const { alle, prim, zerlegt, ggt, kgv, mal, hoch, menge, steine } = TEILER;
  const halb = () => Math.random() < 0.5;
  const ziehe = (L, n) => misch(L).slice(0, n);
  const von = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const und = L => (L.length > 1 ? `${L.slice(0, -1).join(", ")} und ${L[L.length - 1]}` : `${L[0]}`);
  // L[0] ist die richtige Antwort. x: [[Nummer in L, Tipp], ...]
  const wahl = (L, { x, ...rest } = {}) => {
    const w = misch(L);
    return {
      w: w.map(n => (typeof n == "number" ? de(n) : n)),
      a: w.indexOf(L[0]),
      kurz: true,
      ...rest,
      ...(x ? { x: x.map(([k, h]) => [w.indexOf(L[k]), h]) } : {}),
    };
  };
  const janein = (ok, rest) => ({ w: ["ja", "nein"], a: ok ? 0 : 1, ...rest });
  const mehrfach = (W, passt, rest) => ({
    art: "mehrfach",
    w: W.map(de),
    a: W.map((n, i) => (passt(n) ? i : -1)).filter(i => i >= 0),
    ...rest,
  });
  const geteilt = (n, d) => `${de(n)} : ${d} = ${de(Math.floor(n / d))}${n % d ? ` Rest ${n % d}` : ""}`;
  // Typische Fehler, die zufällig stimmen oder doppelt sind, fallen weg
  const daneben = (a, L) =>
    L.filter(([w], i) => typeof w == "function" || (w != a && w > 0 && L.findIndex(([v]) => v == w) == i));

  /* ---------- 7.1 Teiler und Vielfache ---------- */
  const teiltJa = () => {
    const d = z(3, 12);
    const r = halb() ? 0 : z(1, d - 1);
    const n = d * z(3, 12) + r;
    return janein(!r, {
      f: halb() ? `Ist ${d} ein Teiler von ${n}?` : `Ist ${n} ein Vielfaches von ${d}?`,
      h: `Geht ${n} : ${d} ohne Rest auf?`,
      l: `${geteilt(n, d)}${r ? "" : ", das geht auf"}`,
    });
  };
  const findeTeiler = () => {
    const n = aus([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 54, 56, 60, 63, 72]);
    const d = aus(alle(n).slice(1, -1));
    const keine = ziehe(von(2, Math.ceil(n / 2) + 3).filter(x => n % x), 2); // prettier-ignore
    return {
      f: `Welche Zahl ist ein Teiler von ${n}?`,
      ...wahl([d, 2 * n, ...keine], {
        x: [[1, `${2 * n} ist ein Vielfaches von ${n}. Ein Teiler ist nie größer als die Zahl selbst.`]],
      }),
      h: `Durch welche dieser Zahlen kannst du ${n} ohne Rest teilen?`,
      l: `${n} : ${d} = ${n / d}, das geht auf.`,
    };
  };
  const findeVielfaches = () => {
    const d = z(4, 15);
    const a = d * z(3, 9);
    const klein = alle(d).slice(1, -1).pop();
    const falsch = ziehe(von(2 * d, 9 * d).filter(x => x % d), 3); // prettier-ignore
    if (klein) falsch[0] = klein;
    return {
      f: `Welche Zahl ist ein Vielfaches von ${d}?`,
      ...wahl([a, ...falsch], {
        x: klein ? [[1, `${klein} ist ein Teiler von ${d}. Gesucht ist eine Zahl, in die ${d} ganz hineinpasst.`]] : [], // prettier-ignore
      }),
      h: `Zähl in ${d}er-Schritten: ${d}, ${2 * d}, ${3 * d} …`,
      l: `${a / d} · ${d} = ${a}`,
    };
  };
  const strich = () => {
    const d = z(3, 15);
    const r = halb() ? 0 : z(1, d - 1);
    const n = d * z(3, 12) + r;
    return {
      f: "Setz das richtige Zeichen ein.",
      art: "zeichen",
      z: ["|", "∤"],
      links: d,
      rechts: n,
      a: r ? "∤" : "|",
      h: "Der einfache Strich heißt „ist Teiler von“, der durchgestrichene „ist kein Teiler von“.",
      l: r
        ? `${geteilt(n, d)}. ${d} ist also kein Teiler von ${n}.`
        : `${geteilt(n, d)}. ${d} ist also ein Teiler von ${n}.`,
    };
  };
  const WIEVIELTES = ["", "", "", "dritte", "vierte", "fünfte", "sechste", "siebte", "achte", "neunte"];
  const ntes = () => {
    const [n, d] = [z(3, 9), z(6, 25)];
    return {
      f: `Wie heißt das <b>${WIEVIELTES[n]}</b> Vielfache von ${d}?`,
      a: n * d,
      h: `Das erste Vielfache ist ${d}, das zweite ${2 * d}. Zähl so weiter oder rechne mal.`,
      x: daneben(n * d, [
        [(n + 1) * d, `Das erste Vielfache ist schon die ${d} selbst.`],
        [n + d, "Hier wird nicht zusammengezählt, sondern malgenommen."],
      ]),
      l: `${n} · ${d} = ${n * d}`,
    };
  };
  const partner = () => {
    const [d, q] = bis(
      () => [z(2, 9), z(11, 29)],
      ([d, q]) => d * q < 200,
    );
    return {
      f: `${d} ist ein Teiler von ${d * q}. Welcher Teiler ist der Partner dazu?`,
      a: q,
      h: `${d} mal welche Zahl ergibt ${d * q}?`,
      x: [[d * q - d, "Die Partner werden malgenommen, nicht zusammengezählt."]],
      l: `${d * q} : ${d} = ${q}, also ${d} · ${q} = ${d * q}`,
    };
  };
  const WAHR = [
    ["Jede Zahl ist ein Teiler von sich selbst.", "Zum Beispiel 8 : 8 = 1, das geht immer auf."],
    ["Die 1 ist ein Teiler von jeder Zahl.", "Zum Beispiel 8 : 1 = 8, das geht immer auf."],
    ["Jede Zahl hat unendlich viele Vielfache.", "Du kannst immer noch weiterzählen: 7, 14, 21, 28 …"],
  ];
  const UNWAHR = [
    ["Jede Zahl hat unendlich viele Teiler.", "Ein Teiler ist nie größer als die Zahl selbst. Irgendwann ist also Schluss."],
    ["Jede Zahl hat genau zwei Teiler.", "Die 6 hat vier Teiler: 1, 2, 3 und 6."],
    ["Die 2 ist ein Teiler von jeder Zahl.", "Probier es mit der 7."],
    ["Ein Vielfaches ist immer kleiner als die Zahl.", "14 ist ein Vielfaches von 7. Ist 14 kleiner als 7?"],
    ["Große Zahlen haben immer mehr Teiler als kleine.", "Die 12 hat sechs Teiler, die 13 nur zwei."],
  ]; // prettier-ignore
  const aussage = () => {
    const [r, warum] = aus(WAHR);
    const F = ziehe(UNWAHR, 3);
    return {
      f: "Welche Aussage stimmt?",
      ...wahl([r, ...F.map(x => x[0])], { kurz: false, x: F.map((x, i) => [i + 1, x[1]]) }),
      h: "Probier jede Aussage mit einem Beispiel aus.",
      l: warum,
    };
  };
  const unterGrenze = () => {
    const [d, g] = bis(
      () => [z(6, 19), aus([100, 150, 200, 250, 300])],
      ([d, g]) => g % d,
    );
    const a = g - (g % d);
    return {
      f: `Wie heißt das größte Vielfache von ${d}, das kleiner als ${g} ist?`,
      a,
      h: `Teile ${g} durch ${d}. Wie oft passt die ${d} ganz hinein?`,
      x: [[a + d, `Das ist schon größer als ${g}.`]],
      l: `${geteilt(g, d)}, also ${a / d} · ${d} = ${a}`,
    };
  };
  const dazwischen = () => {
    const [d, u, o] = bis(
      () => {
        const u = z(15, 60);
        return [z(6, 12), u, u + z(35, 70)];
      },
      ([d, u, o]) => u % d && o % d,
    );
    const V = von(u, o).filter(x => x % d == 0);
    return {
      f: `Wie viele Vielfache von ${d} liegen zwischen ${u} und ${o}?`,
      a: V.length,
      h: `Das erste ist ${V[0]}. Schreib auch alle anderen auf.`,
      l: `${V.length < 6 ? und(V) : `${V.slice(0, 3).join(", ")} … ${V[V.length - 1]}`}: ${V.length} Zahlen`,
    };
  };
  TRAINING.neu("teiler", {
    titel: "Teiler oder Vielfaches?",
    stufen: [
      () => aus([teiltJa, findeTeiler, findeVielfaches])(),
      () => aus([strich, ntes, partner])(),
      () => aus([aussage, unterGrenze, dazwischen])(),
    ],
  });

  /* ---------- 7.1 Alle Teiler ---------- */
  const PARTNER = "Jeder Teiler hat einen Partner.";
  const teilerLuecke = () => {
    const n = aus([12, 15, 16, 18, 20, 24, 27, 28, 30, 32, 35, 36, 40, 42, 45, 50]);
    const T = alle(n);
    const i = z(1, T.length - 2);
    const a = T[i];
    return {
      f: "Welcher Teiler fehlt?",
      b: `<p class="ma-gross">${menge("T", n, i)}</p>`,
      a,
      h:
        a * a == n
          ? `${PARTNER} Die fehlende Zahl ist ihr eigener: Was ergibt mit sich selbst malgenommen ${n}?`
          : `${PARTNER} Bei welcher Zahl fehlt er? Zusammen malgenommen ergeben sie ${n}.`,
      l: `${n / a} · ${a} = ${n}`,
    };
  };
  const alleAntippen = () => {
    const n = aus([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 50]);
    const T = alle(n);
    const mehr = ziehe(von(2, Math.ceil(n / 2) + 2).filter(x => n % x), Math.max(3, 9 - T.length)); // prettier-ignore
    return {
      f: `Tippe alle Teiler von ${n} an.`,
      ...mehrfach([...T, ...mehr].sort((a, b) => a - b), x => n % x == 0), // prettier-ignore
      h: `Geh in Paaren vor: 1 und ${n}, ${T[1]} und ${n / T[1]} … Vergiss keinen Partner.`,
      l: menge("T", n),
    };
  };
  const wieViele = () => {
    const n = aus([36, 42, 44, 48, 49, 50, 52, 54, 56, 60, 63, 64, 66, 70, 72, 75, 78, 80, 81, 84, 90, 96, 98, 100]); // prettier-ignore
    const T = alle(n);
    const a = T.length;
    const w = Math.sqrt(n);
    return {
      f: `Wie viele Teiler hat ${n}?`,
      a,
      h: `Schreib die Paare auf: 1 und ${n}, ${T[1]} und ${n / T[1]} … Dann zählst du.`,
      x: daneben(a, [
        [a - 2, `Zählst du die 1 und die ${n} mit?`],
        ...(a % 2 ? [[a + 1, `Die ${w} ist ihr eigener Partner und zählt nur einmal.`]] : []),
      ]),
      l: `${menge("T", n)}: ${a} Teiler`,
    };
  };
  const werBinIch = () => {
    const n = aus([12, 15, 18, 20, 21, 24, 27, 28, 30, 35, 40, 42, 45, 50, 54, 63]);
    const T = alle(n).slice(0, -1);
    const g = T[T.length - 1];
    return {
      f: `Ich habe die Teiler ${und(T)} und dazu nur noch mich selbst. Welche Zahl bin ich?`,
      a: n,
      h: `Jeder Teiler hat einen Partner. Die ${T[1]} gehört zur ${g}.`,
      x: daneben(n, [[g, `Die ${g} ist nur ein Teiler von mir. Ich bin größer.`]]),
      l: `${T[1]} · ${g} = ${n}`,
    };
  };
  const ungerade = () => {
    const w = z(2, 10);
    const n = w * w;
    const F = ziehe(von(Math.max(3, n - 12), n + 12).filter(x => !Number.isInteger(Math.sqrt(x))), 3); // prettier-ignore
    return {
      f: "Welche Zahl hat eine <b>ungerade</b> Anzahl von Teilern?",
      ...wahl([n, ...F]),
      h: "Dann muss ein Teiler sein eigener Partner sein. Welche Zahl ist eine Quadratzahl?",
      l: `${w} · ${w} = ${n}. Die ${w} ist ihr eigener Partner und zählt nur einmal.`,
    };
  };
  TRAINING.neu("teilermenge", {
    titel: "Alle Teiler finden",
    stufen: [teilerLuecke, alleAntippen, () => aus([wieViele, werBinIch, ungerade])()],
  });

  /* ---------- 7.2 Die letzten Ziffern ---------- */
  const REGEL = {
    2: "Bei der 2 zählt nur die letzte Ziffer: Sie muss 0, 2, 4, 6 oder 8 sein.",
    5: "Bei der 5 zählt nur die letzte Ziffer: Sie muss 0 oder 5 sein.",
    10: "Bei der 10 zählt nur die letzte Ziffer: Sie muss 0 sein.",
    4: "Bei der 4 zählen die letzten beiden Ziffern. Teile nur sie durch 4.",
    25: "Bei der 25 zählen die letzten beiden Ziffern: 00, 25, 50 oder 75.",
    3: "Bei der 3 zählt die Quersumme: Sie muss durch 3 teilbar sein.",
    9: "Bei der 9 zählt die Quersumme: Sie muss durch 9 teilbar sein.",
    6: "Bei der 6 muss die Zahl gerade sein und ihre Quersumme durch 3 teilbar.",
  };
  const gross = () => z(101, aus([999, 9999, 99999]));
  const zwei = n => String(n % 100).padStart(2, "0");
  const ende = (n, d) => (d == 4 || d == 25 ? `endet auf ${zwei(n)}` : `endet auf ${n % 10}`);
  // Eine große Zahl, auf die f passt
  const zahlMit = f => bis(gross, f);
  const anders = (n, F) => bis(() => F.map(f => zahlMit(f)), L => new Set([n, ...L]).size == L.length + 1); // prettier-ignore

  const letzte = () => {
    const d = aus([2, 5, 10]);
    const n = zahlMit(x => x % d == 0);
    const F = {
      2: [x => x % 10 == 5, x => x % 2 && String(x)[0] % 2 == 0, x => x % 2],
      5: [x => x % 5 && String(x)[0] == 5, x => x % 5, x => x % 5 && x % 2 == 0],
      10: [x => x % 10 == 5, x => x % 10 && String(x).includes("0"), x => x % 10],
    }[d];
    return {
      f: `Welche Zahl ist durch ${d} teilbar?`,
      ...wahl([n, ...anders(n, F)]),
      h: REGEL[d],
      l: `${de(n)} ${ende(n, d)}.`,
    };
  };
  const letzteJa = () => {
    const d = aus([2, 5, 10]);
    const ok = halb();
    const n = zahlMit(x => (x % d == 0) == ok);
    return janein(ok, {
      f: `Ist ${de(n)} durch ${d} teilbar?`,
      h: REGEL[d],
      l: `${de(n)} ${ende(n, d)}. ${REGEL[d]}`,
    });
  };
  const letzteZwei = () => {
    const d = aus([4, 4, 25]);
    const n = zahlMit(x => x % d == 0);
    const F = {
      4: [x => x % 10 == 4 && x % 4, x => x % 2 == 0 && x % 4, x => x % 2],
      25: [x => x % 10 == 5 && x % 25, x => x % 10 == 0 && x % 50, x => x % 25 && x % 5 == 0],
    }[d];
    const L = anders(n, F);
    return {
      f: `Welche Zahl ist durch ${d} teilbar?`,
      ...wahl([n, ...L], {
        x: [[1, `Die letzte Ziffer allein reicht nicht. Teile die ${zwei(L[0])} durch ${d}.`]],
      }),
      h: REGEL[d],
      l: +zwei(n) ? `${+zwei(n)} : ${d} = ${+zwei(n) / d}, also ist auch ${de(n)} durch ${d} teilbar.` : `${de(n)} endet auf 00. Die Hunderter gehen immer auf.`, // prettier-ignore
    };
  };
  const durchWelche = W => () => {
    const n = bis(
      () => z(102, 995) * (W.includes(25) ? 5 : 1),
      n => W.filter(d => n % d == 0).length > 1 && W.some(d => n % d),
    );
    const gut = W.filter(d => n % d == 0);
    return {
      f: `Durch welche dieser Zahlen ist ${de(n)} teilbar?`,
      ...mehrfach(W, d => n % d == 0),
      h: W.includes(25)
        ? "Für 2, 5 und 10 schaust du auf die letzte Ziffer, für 4 und 25 auf die letzten beiden."
        : "Für 2, 5 und 10 schaust du auf die letzte Ziffer, für 3 und 9 auf die Quersumme.",
      l: W.includes(25)
        ? `${de(n)} ${ende(n, 4)}. Teilbar ist die Zahl durch ${und(gut)}.`
        : `${de(n)} endet auf ${n % 10}, und die Quersumme ist ${quer(n)}. Teilbar ist die Zahl durch ${und(gut)}.`,
    };
  };
  // Eine Ziffer fehlt: muster ist zum Beispiel "53?"
  const KASTEN = '<span class="ma-kaestchen">?</span>';
  const ziffern = (muster, d) => von(0, 9).filter(c => +muster.replace("?", c) % d == 0);
  const fehlt = (D, muster) => () => {
    const d = aus(D);
    const [m, L] = bis(
      () => {
        const m = muster(d);
        return [m, ziffern(m, d)];
      },
      ([, L]) => L.length,
    );
    const welche = L.length == 1 ? "" : halb() ? "kleinste" : "größte";
    const a = welche == "größte" ? L[L.length - 1] : L[0];
    const voll = c => m.replace("?", c);
    const rest = quer(+voll(0));
    return {
      f: `Die Zahl soll durch ${d} teilbar sein. Welche ${welche ? `ist die <b>${welche}</b> Ziffer, die passt` : "Ziffer passt"}?`,
      b: `<p class="ma-gross">${m.replace("?", KASTEN)}</p>`,
      a,
      h:
        d % 3
          ? REGEL[d]
          : `Die anderen Ziffern ergeben zusammen ${rest}. Mit der fehlenden Ziffer muss die Quersumme durch ${d} teilbar sein.`,
      x: L.length > 1 ? [[L.filter(c => c != a).pop(), `Die passt auch. Gesucht ist aber die ${welche}.`]] : [], // prettier-ignore
      l: `${L.length > 1 ? `Es passen ${und(L)}` : `Nur die ${a} passt`}${d % 3 ? `: ${und(L.map(c => zwei(+voll(c))))} ${L.length > 1 ? "sind" : "ist"} durch ${d} teilbar.` : `. ${rest} + ${a} = ${rest + a} ist durch ${d} teilbar.`}`,
    };
  };
  const restEnde = () => {
    const d = aus([4, 25, 5]);
    const n = bis(
      () => z(1001, 9999),
      n => n % d && n % 100 > d,
    );
    const k = d == 5 ? n % 10 : n % 100;
    return {
      f: `Welcher Rest bleibt bei ${de(n)} : ${d}? Dafür brauchst du nur ${d == 5 ? "die letzte Ziffer" : "die letzten beiden Ziffern"}.`,
      a: n % d,
      h: d == 5 ? "Alle Zehner gehen auf. Teile nur die letzte Ziffer durch 5." : `Alle Hunderter gehen auf. Teile nur die ${k} durch ${d}.`, // prettier-ignore
      l: k < d ? `${k} ist kleiner als ${d}, also bleibt ${k} übrig.` : geteilt(k, d),
    };
  };
  TRAINING.neu("endziffer", {
    titel: "Die letzten Ziffern",
    stufen: [
      () => (Math.random() < 0.65 ? letzte : letzteJa)(),
      () => (Math.random() < 0.65 ? letzteZwei : durchWelche([2, 4, 5, 10, 25]))(),
      () =>
        aus([
          fehlt([4, 25], d => (d == 4 ? (halb() ? `${z(1, 99)}?` : `${z(1, 99)}?${2 * z(0, 4)}`) : `${z(1, 99)}?${aus([0, 5])}`)),
          restEnde,
        ])(), // prettier-ignore
    ],
  });

  const torzahlen = (passt, knapp) =>
    bis(
      () => misch([...Array.from({ length: z(2, 4) }, () => zahlMit(passt)), ...Array.from({ length: 4 }, (_, i) => zahlMit(x => !passt(x) && (i > 2 || knapp(x))))]).slice(0, 6), // prettier-ignore
      L => new Set(L).size == 6 && L.some(passt) && !L.every(passt),
    );
  const tor = D => () => {
    const d = aus(D);
    const W = torzahlen(
      n => n % d == 0,
      { 2: n => n % 10 == 5 || n % 10 == 3, 5: n => String(n)[0] == 5, 10: n => n % 10 == 5, 4: n => n % 10 == 4 || n % 4 == 2, 25: n => n % 10 == 5 || n % 10 == 0 }[d], // prettier-ignore
    );
    return {
      f: `Wer darf durchs Tor mit der <b>${d}</b>? Tippe alle an, die durch ${d} teilbar sind.`,
      ...mehrfach(W, n => n % d == 0),
      h: REGEL[d],
      l: `Teilbar: ${und(W.filter(n => n % d == 0).map(de))}. ${REGEL[d]}`,
    };
  };
  const ZWEI_REGELN = [
    [4, 10, n => n % 4 == 0 && n % 10, "durch 4 teilbar sind, aber nicht durch 10"],
    [5, 2, n => n % 5 == 0 && n % 2, "durch 5 teilbar sind, aber nicht durch 2"],
    [2, 4, n => n % 2 == 0 && n % 4, "durch 2 teilbar sind, aber nicht durch 4"],
    [5, 25, n => n % 5 == 0 && n % 25, "durch 5 teilbar sind, aber nicht durch 25"],
    [4, 5, n => n % 20 == 0, "durch 4 und durch 5 teilbar sind"],
  ];
  const torZwei = () => {
    const [c, d, ok, text] = aus(ZWEI_REGELN);
    const passt = n => !!ok(n);
    const W = torzahlen(passt, n => n % c == 0 || n % d == 0);
    return {
      f: `Tippe alle Zahlen an, die <b>${text}</b>.`,
      ...mehrfach(W, passt),
      h: `Prüf zuerst die ${c}, dann die ${d}. ${REGEL[c]}`,
      l: `Übrig bleiben ${und(W.filter(passt).map(de))}.`.replace(/^Übrig bleiben ([^,]*?)\.$/, (t, x) => (/ und /.test(x) ? t : `Übrig bleibt ${x}.`)), // prettier-ignore
    };
  };
  TRAINING.neu("tor", { titel: "Wer darf durchs Tor?", stufen: [tor([2, 5, 10]), tor([4, 25]), torZwei] });

  /* ---------- 7.3 Quersumme ---------- */
  const summe = n => [...String(n)].join(" + ");
  const quersumme = () => {
    const n = gross();
    return {
      f: `Wie groß ist die Quersumme von ${de(n)}?`,
      a: quer(n),
      h: "Zähl alle Ziffern zusammen.",
      l: `${summe(n)} = ${quer(n)}`,
    };
  };
  const querJa = () => {
    const d = aus([3, 9]);
    const ok = halb();
    const n = zahlMit(x => (x % d == 0) == ok && (ok || d == 3 || x % 3 == 0));
    return janein(ok, {
      f: `Ist ${de(n)} durch ${d} teilbar?`,
      h: REGEL[d],
      l: `${summe(n)} = ${quer(n)}, und ${quer(n)} ist ${ok ? "" : "nicht "}durch ${d} teilbar.`,
    });
  };
  const querWahl = () => {
    const d = aus([9, 9, 6, 6, 3]);
    const n = zahlMit(x => x % d == 0);
    const F = {
      3: [x => x % 10 == 3 && x % 3, x => x % 10 == 9 && x % 3, x => x % 3],
      9: [x => x % 3 == 0 && x % 9, x => x % 10 == 9 && x % 9, x => x % 9],
      6: [x => x % 3 == 0 && x % 2, x => x % 2 == 0 && x % 3, x => x % 10 == 6 && x % 3],
    }[d];
    const L = anders(n, F);
    return {
      f: `Welche Zahl ist durch ${d} teilbar?`,
      ...wahl([n, ...L], {
        x: {
          3: [[1, "Bei der 3 hilft die letzte Ziffer nicht. Rechne die Quersumme aus."]],
          9: [[1, `Die Quersumme ist ${quer(L[0])}. Das ist durch 3 teilbar, aber nicht durch 9.`]],
          6: [
            [1, "Die Quersumme passt, aber die Zahl ist ungerade. Also geht es nicht."],
            [2, `Gerade ist sie. Aber die Quersumme ${quer(L[1])} ist nicht durch 3 teilbar.`],
          ],
        }[d],
      }),
      h: REGEL[d],
      l: `${d == 6 ? `${de(n)} ist gerade, und ` : ""}${summe(n)} = ${quer(n)} ist durch ${d == 6 ? 3 : d} teilbar.`,
    };
  };
  const querLuecke = fehlt([9, 9, 3], () => {
    const n = String(z(101, 9999));
    const i = z(1, n.length - 1);
    return n.slice(0, i) + "?" + n.slice(i + 1);
  });
  TRAINING.neu("quersumme", {
    titel: "Die Quersumme entscheidet",
    stufen: [() => (Math.random() < 0.35 ? quersumme : querJa)(), querWahl, querLuecke],
  });

  /* ---------- 7.3 Alle Regeln gemischt ---------- */
  const beide = () => {
    const [c, d] = aus([
      [3, 5],
      [2, 9],
      [4, 3],
      [9, 5],
      [3, 10],
      [3, 25],
    ]);
    const n = zahlMit(x => x % c == 0 && x % d == 0);
    const L = anders(n, [x => x % c == 0 && x % d, x => x % c && x % d == 0, x => x % c && x % d]);
    return {
      f: `Welche Zahl ist durch ${c} <b>und</b> durch ${d} teilbar?`,
      ...wahl([n, ...L], {
        x: [
          [1, `Durch ${c} ist sie teilbar, aber nicht durch ${d}.`],
          [2, `Durch ${d} ist sie teilbar, aber nicht durch ${c}.`],
        ],
      }),
      h: `${REGEL[c]} ${REGEL[d]}`,
      l: `${de(n)} ${ende(n, c % 3 ? c : d)}, und die Quersumme ist ${quer(n)}.`,
    };
  };
  const naechste = () => {
    const d = aus([9, 9, 3, 6, 4, 25]);
    const s = bis(
      () => z(101, 980),
      s => s % d,
    );
    const a = s + d - (s % d);
    return {
      f: `Wie heißt die nächste Zahl nach ${s}, die durch ${d} teilbar ist?`,
      a,
      h: d == 9 || d == 3 ? `Die Quersumme von ${s} ist ${quer(s)}. Geh Zahl für Zahl weiter, bis die Quersumme durch ${d} teilbar ist.` : REGEL[d],
      x: [[a - d, `Die Zahl soll nach der ${s} kommen, also größer sein.`]],
      l: `${a} : ${d} = ${a / d}`,
    }; // prettier-ignore
  };
  // Behauptungen, die nicht stimmen: [Satz, passt der erste Teil?, passt der zweite Teil?, Begründung]
  const IRRTUM = [
    ["Ist eine Zahl durch 3 teilbar, dann auch durch 9.", n => n % 3 == 0, n => n % 9 == 0, n => `${n} ist durch 3 teilbar, aber nicht durch 9.`],
    ["Ist eine Zahl durch 5 teilbar, dann auch durch 10.", n => n % 5 == 0, n => n % 10 == 0, n => `${n} ist durch 5 teilbar, aber nicht durch 10.`],
    ["Ist eine Zahl durch 2 und durch 4 teilbar, dann auch durch 8.", n => n % 4 == 0, n => n % 8 == 0, n => `${n} ist durch 2 und durch 4 teilbar, aber nicht durch 8.`],
    ["Ist die Quersumme gerade, dann ist auch die Zahl gerade.", n => quer(n) % 2 == 0, n => n % 2 == 0, n => `Die Quersumme von ${n} ist ${quer(n)}, also gerade. ${n} ist aber ungerade.`],
    ["Endet eine Zahl auf 3, dann ist sie durch 3 teilbar.", n => n % 10 == 3, n => n % 3 == 0, n => `${geteilt(n, 3)}`],
    ["Ist eine Zahl durch 3 teilbar, dann auch durch 6.", n => n % 3 == 0, n => n % 6 == 0, n => `${n} ist durch 3 teilbar, aber nicht durch 6.`],
  ]; // prettier-ignore
  const gegenbeispiel = () => {
    const [satz, wenn, dann, warum] = aus(IRRTUM);
    const such = f => bis(() => z(12, 99), f);
    const [n, ...L] = bis(
      () => [
        such(n => wenn(n) && !dann(n)),
        such(n => wenn(n) && dann(n)),
        such(n => wenn(n) && dann(n)),
        such(n => !wenn(n)),
      ],
      L => new Set(L).size == 4,
    );
    return {
      f: `Ham Ster behauptet: „${satz}“ Welche Zahl zeigt, dass das nicht stimmt?`,
      ...wahl([n, ...L], {
        x: [
          [1, `Bei der ${L[0]} stimmt die Behauptung. Gesucht ist eine Zahl, bei der sie falsch ist.`],
          [2, `Bei der ${L[1]} stimmt die Behauptung. Gesucht ist eine Zahl, bei der sie falsch ist.`],
          [3, `Die ${L[2]} passt schon nicht zum ersten Teil des Satzes.`],
        ],
      }),
      h: "Die Zahl muss zum ersten Teil des Satzes passen, aber nicht zum zweiten.",
      l: warum(n),
    };
  };
  TRAINING.neu("detektiv", {
    titel: "Teilerdetektive",
    stufen: [durchWelche([2, 3, 5, 9, 10]), () => aus([beide, naechste])(), gegenbeispiel],
  });

  /* ---------- 7.4 Primzahlen ---------- */
  const PRIM = von(2, 199).filter(prim);
  const produkt = n => `${n} = ${zerlegt(n)[0]} · ${n / zerlegt(n)[0]}`;
  const primWahl = () => {
    const p = aus(PRIM.filter(p => p < 50));
    const F = ziehe([1, 4, 6, 8, 9, 10, 12, 14, 15, 16, 21, 22, 25, 26, 27, 33, 34, 35, 38, 39, 42, 45, 46, 49], 3); // prettier-ignore
    return {
      f: "Welche Zahl ist eine Primzahl?",
      ...wahl([p, ...F], {
        x: F.map((n, i) => [
          i + 1,
          n == 1 ? "Die 1 hat nur einen einzigen Teiler. Eine Primzahl hat genau zwei." : `${produkt(n)}. Die Zahl hat also mehr als zwei Teiler.`, // prettier-ignore
        ]),
      }),
      h: "Eine Primzahl ist nur durch 1 und durch sich selbst teilbar.",
      l: `${p} hat nur die Teiler 1 und ${p}.`,
    };
  };
  const keinePrim = () => {
    const n = aus([9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57]);
    const F = ziehe(PRIM.filter(p => p > 2 && p < 60), 3); // prettier-ignore
    return {
      f: "Drei dieser Zahlen sind Primzahlen. Welche ist <b>keine</b>?",
      ...wahl([n, ...F]),
      h: "Prüf mit den Regeln: Endet eine Zahl auf 5? Ist ihre Quersumme durch 3 teilbar? Kommt sie in der Siebenerreihe vor?",
      l: produkt(n),
    };
  };
  const SCHWER = [49, 51, 57, 63, 69, 77, 85, 87, 91, 93, 95, 99, 111, 117, 119, 121, 123, 133, 141, 143, 147, 161, 169, 187]; // prettier-ignore
  const verraeter = () => {
    const n = aus(SCHWER);
    const p = zerlegt(n)[0];
    return {
      f: `${n} ist keine Primzahl. Wie heißt der <b>kleinste Teiler</b>, der das verrät? Die 1 zählt nicht.`,
      a: p,
      h: "Prüf der Reihe nach die Primzahlen: 2, 3, 5, 7, 11 und 13.",
      x: [
        [1, "Die 1 teilt jede Zahl, die verrät nichts."],
        [w => w > p && w < n && n % w == 0, w => `${w} ist ein Teiler, aber es gibt einen kleineren.`],
      ],
      l: produkt(n),
    };
  };
  const primJa = () => {
    const ok = halb();
    const n = ok ? aus(PRIM.filter(p => p > 40 && p < 120)) : aus(SCHWER.filter(n => n < 125));
    return janein(ok, {
      f: `Ist ${n} eine Primzahl?`,
      h: "Prüf 2, 3, 5, 7 und 11.",
      l: ok ? `${n} ist nicht durch 2, 3, 5 und 7 teilbar. Weiter musst du hier nicht prüfen.` : produkt(n),
    });
  };
  const naechstePrim = () => {
    const i = z(4, 29);
    const [p, q] = [PRIM[i], PRIM[i + 1]];
    return {
      f: `Wie heißt die nächste Primzahl nach ${p}?`,
      a: q,
      h: "Gerade Zahlen kannst du gleich überspringen. Die ungeraden prüfst du mit 3, 5 und 7.",
      x: von(p + 1, q + 8).filter(n => n % 2 && n != q).map(n => [n, n < q ? `${produkt(n)}. Such weiter.` : "Davor kommt noch eine andere."]), // prettier-ignore
      l: q - p > 2 ? `Dazwischen liegt keine: ${von(p + 1, q - 1).filter(n => n % 2).slice(0, 2).map(produkt).join(", ")}` : `${q} ist nur durch 1 und ${q} teilbar.`, // prettier-ignore
    };
  };
  const primZwischen = () => {
    const u = aus([10, 20, 30, 40, 50, 60]);
    const o = u + aus([10, 20]);
    const P = PRIM.filter(p => p > u && p < o);
    return {
      f: `Wie viele Primzahlen liegen zwischen ${u} und ${o}?`,
      a: P.length,
      h: "Streich zuerst alle geraden Zahlen und alle, die auf 5 enden. Dann prüfst du die Quersumme und die 7.",
      l: `${und(P)}`,
    };
  };
  // Jede gerade Zahl ab 4 ist Summe zweier Primzahlen, zumindest soweit man bisher gerechnet hat
  const primSumme = () => {
    const n = 2 * z(6, 30);
    const p = PRIM.find(p => prim(n - p));
    return {
      f: `Zwei Primzahlen ergeben zusammen ${n}. Die kleinere ist so klein wie möglich. Wie heißt die <b>größere</b>?`,
      a: n - p,
      h: `Zieh der Reihe nach 2, 3, 5, 7 … von ${n} ab, bis wieder eine Primzahl herauskommt.`,
      x: [[p, "Das ist die kleinere. Gesucht ist die größere."]],
      l: `${p} + ${n - p} = ${n}`,
    };
  };
  TRAINING.neu("prim", {
    titel: "Primzahl oder nicht?",
    stufen: [
      () => (Math.random() < 0.6 ? primWahl : keinePrim)(),
      () => (Math.random() < 0.6 ? verraeter : primJa)(),
      () => aus([naechstePrim, primZwischen, primSumme])(),
    ],
  });

  /* ---------- 7.4 Primfaktoren ---------- */
  const zweiTeile = n => {
    // In zwei möglichst gleich große Zahlen zerlegen, damit man weitermachen kann
    const a = alle(n).filter(d => d * d <= n).pop(); // prettier-ignore
    return [a, n / a];
  };
  const weg = n => {
    const [a, b] = zweiTeile(n);
    return MZ.gleich([n, `${a} · ${b}`, mal([...zerlegt(a), ...zerlegt(b)])]).replace(/(= [\d ·]+<\/span>) <span class="ma-fest">\1$/, "$1"); // prettier-ignore
  };
  const baue = (L, kette) => () => {
    const n = aus(L);
    const [a, b] = zweiTeile(n);
    return {
      f: `Zerleg ${n} in Primzahlen.`,
      art: "primsteine",
      a: n,
      kette,
      h: `Fang mit ${a} · ${b} an. Dann zerlegst du weiter, bis nur noch Primzahlen da sind.`,
      l: prim(a) && prim(b) ? `${n} = ${a} · ${b}` : weg(n),
    };
  };
  const zusammen = () => {
    const F = bis(
      () => Array.from({ length: 3 }, () => aus([2, 2, 3, 3, 5, 7, 11])).sort((a, b) => a - b),
      F => F.reduce((a, b) => a * b) < 240 && new Set(F).size > 1,
    );
    const n = F.reduce((a, b) => a * b);
    return {
      f: `Welche Zahl ist ${mal(F)}?`,
      b: steine(F),
      a: n,
      h: `Rechne der Reihe nach: ${F[0]} · ${F[1]} = ${F[0] * F[1]}, und das mal ${F[2]}.`,
      x: daneben(n, [[F[0] + F[1] + F[2], "Hier wird malgenommen, nicht zusammengezählt."]]),
      l: `${mal(F)} = ${n}`,
    };
  };
  const nurPrim = () => {
    const n = aus([36, 40, 60, 72, 84, 90, 100, 24, 54, 56, 48]);
    const P = zerlegt(n);
    // Zwei Steine zusammenkleben: Das Produkt bleibt gleich, aber es steht keine Primzahl mehr da
    const geklebt = bis(
      () => {
        const L = misch(P);
        return [[L[0] * L[1], ...L.slice(2)], [L[1] * L[2], L[0], ...L.slice(3)], zweiTeile(n)].map(L => mal(L.sort((a, b) => a - b)));
      },
      L => new Set(L).size == 3,
    ); // prettier-ignore
    return {
      f: `Alle Rechnungen ergeben ${n}. Welche besteht <b>nur aus Primzahlen</b>?`,
      ...wahl([mal(P), ...geklebt]),
      h: "Schau dir jede Zahl einzeln an: Lässt sie sich noch weiter zerlegen?",
      l: `${mal(P)} = ${n}, und jeder Faktor ist eine Primzahl.`,
    };
  };
  const ausPotenz = () => {
    const F = bis(
      () => zerlegt(aus([24, 36, 40, 45, 48, 50, 54, 56, 60, 72, 75, 80, 84, 90, 98, 100, 108, 120, 150, 180, 200, 300])),
      F => new Set(F).size > 1,
    ); // prettier-ignore
    const n = F.reduce((a, b) => a * b);
    return {
      f: `Welche Zahl ist ${hoch(F)}?`,
      a: n,
      h: `Schreib die Potenzen aus: ${mal(F)}`,
      l: `${mal(F)} = ${n}`,
    };
  };
  const mitPotenz = () => {
    const n = aus([
      12, 18, 20, 24, 28, 36, 40, 45, 48, 50, 54, 56, 63, 72, 75, 80, 96, 98, 100, 108, 144, 200,
    ]);
    const F = zerlegt(n);
    const P = [...new Set(F)];
    const wieOft = p => F.filter(x => x == p).length;
    return {
      f: `Zerleg ${n} in Primzahlen und schreib es mit Potenzen: ${n} = ${P.map(p => `${p}<sup>${KASTEN}</sup>`).join(" · ")}`,
      art: "zahlen",
      felder: P.map(p => [`Exponent bei der ${p}`, wieOft(p)]),
      h: `Zerleg die Zahl ganz. Wie oft kommt die ${P[0]} vor, wie oft die ${P[1]}?`,
      l: `${n} = ${mal(F)}`,
    };
  };
  TRAINING.neu("primfaktoren", {
    titel: "In Primzahlen zerlegen",
    stufen: [
      () => aus([baue([12, 18, 20, 28, 30, 42, 44, 45, 50, 63, 66, 70], [2, 3, 5, 7, 11]), zusammen, nurPrim])(),
      baue([24, 36, 40, 48, 54, 56, 60, 72, 75, 80, 84, 88, 90, 98, 99, 100, 105, 108, 110, 120, 126, 132, 135, 140, 150], [2, 3, 5, 7, 11]),
      () => aus([ausPotenz, mitPotenz, baue([180, 210, 216, 252, 260, 300, 330, 360, 390, 420, 450, 504, 600], [2, 3, 5, 7, 11, 13])])(),
    ],
  }); // prettier-ignore

  /* ---------- 7.5 Was haben beide gemeinsam? ---------- */
  // Zwei Zahlen mit mehreren gemeinsamen Teilern, keine teilt die andere
  const paar = (u, o, ok = () => true) =>
    bis(
      () => [z(u, o), z(u, o)].sort((a, b) => a - b),
      ([a, b]) => a != b && b % a && ok(a, b),
    );
  const gemeinsamerTeiler = () => {
    const [a, b] = paar(12, 48, (a, b) => alle(ggt(a, b)).length > 2);
    const g = aus(alle(ggt(a, b)).slice(1));
    const [nurA, nurB] = [a, b].map((n, i) => aus(alle(n).filter(d => [b, a][i] % d)));
    const keiner = aus(von(2, a).filter(d => a % d && b % d));
    return {
      f: `Welche Zahl ist ein Teiler von ${a} <b>und</b> von ${b}?`,
      ...wahl([g, nurA, nurB, keiner], {
        x: [
          [1, `Die ${nurA} teilt ${a}, aber nicht ${b}.`],
          [2, `Die ${nurB} teilt ${b}, aber nicht ${a}.`],
        ],
      }),
      h: "Prüf jede Zahl zweimal: Geht es bei beiden ohne Rest auf?",
      l: `${a} : ${g} = ${a / g} und ${b} : ${g} = ${b / g}`,
    };
  };
  const gemeinsamesVielfaches = () => {
    const [a, b] = paar(3, 12, (a, b) => kgv(a, b) < 50);
    const v = kgv(a, b) * z(1, 2);
    const [nurA, nurB] = [a, b].map((n, i) =>
      aus(von(2, 12).map(k => k * n).filter(x => x % [b, a][i])),
    ); // prettier-ignore
    const keiner = aus(von(10, 90).filter(x => x % a && x % b));
    return {
      f: `Welche Zahl ist ein Vielfaches von ${a} <b>und</b> von ${b}?`,
      ...wahl([v, nurA, nurB, keiner], {
        x: [
          [1, `${nurA} ist ein Vielfaches von ${a}, aber nicht von ${b}.`],
          [2, `${nurB} ist ein Vielfaches von ${b}, aber nicht von ${a}.`],
        ],
      }),
      h: `Die Zahl muss in der ${a}er-Reihe und in der ${b}er-Reihe vorkommen.`,
      l: `${v} : ${a} = ${v / a} und ${v} : ${b} = ${v / b}`,
    };
  };
  const alleGemeinsamen = () => {
    const [a, b] = paar(12, 60, (a, b) => alle(ggt(a, b)).length > 2);
    const gut = alle(ggt(a, b));
    const nur = ziehe([...new Set([...alle(a), ...alle(b)])].filter(d => !gut.includes(d)), Math.max(3, 8 - gut.length)); // prettier-ignore
    return {
      f: `Tippe alle <b>gemeinsamen</b> Teiler von ${a} und ${b} an.`,
      ...mehrfach([...gut, ...nur].sort((x, y) => x - y), d => a % d == 0 && b % d == 0), // prettier-ignore
      h: `Such zuerst alle Teiler von ${a}. Welche davon teilen auch die ${b}?`,
      l: `Gemeinsam sind ${und(gut)}.`,
    };
  };
  const naechstesVielfaches = () => {
    const [a, b] = paar(4, 20, (a, b) => kgv(a, b) < 100);
    const k = kgv(a, b);
    const n = z(2, 4);
    return {
      f: `${a} und ${b} haben als gemeinsames Vielfaches zuerst die ${k}. Wie heißt das <b>${["", "", "zweite", "dritte", "vierte"][n]}</b> gemeinsame Vielfache?`,
      a: n * k,
      h: `Ab ${k} geht alles wieder von vorn los. Das nächste kommt nach noch einmal ${k}.`,
      x: daneben(n * k, [[k, "Das ist das erste."], [(n + 1) * k, `Das erste ist schon die ${k} selbst.`]]), // prettier-ignore
      l: `${n} · ${k} = ${n * k}`,
    };
  };
  const raetselVielfaches = () => {
    const [a, b] = paar(4, 15, (a, b) => kgv(a, b) < 91 && kgv(a, b) > 11);
    const k = kgv(a, b);
    const n = k * z(1, Math.max(2, Math.floor(150 / k)));
    const [u, o] = [n - z(3, k - 1), n + z(3, k - 1)];
    return {
      f: `Ich bin durch ${a} und durch ${b} teilbar und liege zwischen ${u} und ${o}. Welche Zahl bin ich?`,
      a: n,
      h: `Such zuerst die kleinste Zahl, die durch ${a} und durch ${b} teilbar ist. Dann gehst du in Schritten weiter.`,
      l: n == k ? `${n} : ${a} = ${n / a} und ${n} : ${b} = ${n / b}` : `Die kleinste ist ${k}, und ${n / k} · ${k} = ${n}.`, // prettier-ignore
    };
  };
  const raetselTeiler = () => {
    const [a, b] = paar(20, 90, (a, b) => alle(ggt(a, b)).length > 2);
    const T = alle(ggt(a, b));
    const u = T[T.length - 2];
    return {
      f: `Ich teile ${a} und ${b} ohne Rest und bin größer als ${u}. Welche Zahl bin ich?`,
      a: ggt(a, b),
      h: `Schreib alle Teiler von ${a} auf. Welche davon teilen auch die ${b}?`,
      x: [[u, `Ich bin größer als ${u}, nicht gleich ${u}.`]],
      l: `Gemeinsame Teiler sind ${und(T)}.`,
    };
  };
  TRAINING.neu("gemeinsam", {
    titel: "Was passt zu beiden?",
    stufen: [
      () => (halb() ? gemeinsamerTeiler : gemeinsamesVielfaches)(),
      () => (Math.random() < 0.6 ? alleGemeinsamen : naechstesVielfaches)(),
      () => (halb() ? raetselVielfaches : raetselTeiler)(),
    ],
  });

  /* ---------- 7.5 ggT und kgV ---------- */
  const GGT = (...N) => `ggT(${N.join("; ")})`;
  const KGV = (...N) => `kgV(${N.join("; ")})`;
  const fehlerGgt = (a, b) => {
    const g = ggt(a, b);
    return daneben(g, [
      [kgv(a, b), `Das ist das kgV, also ein Vielfaches. Ein Teiler ist nie größer als ${Math.min(a, b)}.`],
      [1, "Die 1 passt immer. Es gibt hier aber einen größeren gemeinsamen Teiler."],
      [w => w != g && g % w == 0, w => `${w} ist ein gemeinsamer Teiler, aber es gibt einen größeren.`],
      [w => w != g && a % w == 0 && b % w > 0, w => `${w} teilt ${a}, aber nicht ${b}.`],
      [w => w != g && b % w == 0 && a % w > 0, w => `${w} teilt ${b}, aber nicht ${a}.`],
    ]);
  };
  const fehlerKgv = (a, b) => {
    const k = kgv(a, b);
    return daneben(k, [
      [ggt(a, b), `Das ist der ggT, also ein Teiler. Das kgV ist mindestens so groß wie ${Math.max(a, b)}.`],
      [w => w != k && w % k == 0, w => `${w} ist ein gemeinsames Vielfaches, aber es gibt ein kleineres.`],
      [w => w != k && w % a == 0 && w % b > 0, w => `${w} ist ein Vielfaches von ${a}, aber nicht von ${b}.`],
      [w => w != k && w % b == 0 && w % a > 0, w => `${w} ist ein Vielfaches von ${b}, aber nicht von ${a}.`],
    ]);
  };
  const zeilen = L => `<div class="ma-mengenpaar">${L.map(x => `<p>${x}</p>`).join("")}</div>`;
  const reihe = (n, m) =>
    `<span class="ma-teilmenge"><span class="ma-fest">V<sub>${n}</sub> =</span> {${von(1, m).map(k => k * n).join("; ")}; …}</span>`; // prettier-ignore
  const ablesen = () => {
    if (halb()) {
      const [a, b] = paar(10, 40, (a, b) => alle(ggt(a, b)).length > 2 || ggt(a, b) > 4);
      return {
        f: `Lies ab: Wie groß ist ${GGT(a, b)}?`,
        b: zeilen([menge("T", a), menge("T", b)]),
        a: ggt(a, b),
        h: "Welche Zahlen stehen in beiden Mengen? Nimm die größte davon.",
        x: fehlerGgt(a, b),
        l: `In beiden Mengen stehen ${und(alle(ggt(a, b)))}.`,
      };
    }
    const [a, b] = paar(3, 15, (a, b) => kgv(a, b) < 61 && kgv(a, b) / a < 8);
    const k = kgv(a, b);
    return {
      f: `Lies ab: Wie groß ist ${KGV(a, b)}?`,
      b: zeilen([reihe(a, k / a + 1), reihe(b, k / b + 1)]),
      a: k,
      h: "Welche Zahl steht als erste in beiden Mengen?",
      x: fehlerKgv(a, b),
      l: `${k} ist die erste Zahl, die in beiden Mengen steht.`,
    };
  };
  const ggtOderKgv = () => {
    if (halb()) {
      const [a, b] = paar(12, 60, (a, b) => ggt(a, b) > 3);
      return {
        f: `Wie groß ist ${GGT(a, b)}?`,
        a: ggt(a, b),
        h: `Geh die Teiler von ${a} durch, den größten zuerst. Welcher teilt auch die ${b}?`,
        x: fehlerGgt(a, b),
        l: `${a} : ${ggt(a, b)} = ${a / ggt(a, b)} und ${b} : ${ggt(a, b)} = ${b / ggt(a, b)}. Ein größerer passt nicht in beide.`,
      };
    }
    const [a, b] = paar(4, 20, (a, b) => kgv(a, b) < 121 && kgv(a, b) / b < 7);
    const k = kgv(a, b);
    return {
      f: `Wie groß ist ${KGV(a, b)}?`,
      a: k,
      h: `Zähl in ${b}er-Schritten: ${b}, ${2 * b}, ${3 * b} … Welche Zahl ist zuerst auch durch ${a} teilbar?`,
      x: fehlerKgv(a, b),
      l: `${k} : ${a} = ${k / a} und ${k} : ${b} = ${k / b}. Eine kleinere Zahl passt nicht zu beiden.`,
    };
  };
  const dreiZahlen = () => {
    const g = halb();
    const N = bis(
      () => {
        const f = g ? z(2, 9) : 1;
        return [1, 2, 3].map(() => f * z(2, g ? 9 : 12)).sort((a, b) => a - b);
      },
      ([a, b, c]) => {
        const k = kgv(kgv(a, b), c);
        return a != b && b != c && (g ? ggt(ggt(a, b), c) > 1 && c < 91 : k < 121 && k != c);
      },
    );
    const a = g ? N.reduce(ggt) : N.reduce(kgv);
    return {
      f: `Wie groß ist ${g ? GGT(...N) : KGV(...N)}?`,
      a,
      h: g
        ? `Such zuerst den ggT von ${N[0]} und ${N[1]}. Dann prüfst du, was davon auch in die ${N[2]} passt.`
        : `Such zuerst das kgV von ${N[0]} und ${N[1]}. Dann nimmst du die ${N[2]} dazu.`,
      l: N.map(n => (g ? `${n} : ${a} = ${n / a}` : `${a} : ${n} = ${a / n}`)).join(", "),
    };
  };
  const sonderfall = () => {
    const teilt = halb();
    const [a, b] = teilt
      ? bis(
          () => {
            const a = z(4, 18);
            return [a, a * z(2, 5)];
          },
          ([, b]) => b < 91,
        )
      : paar(4, 16, (a, b) => ggt(a, b) == 1);
    const g = halb();
    return {
      f: `Ein Sonderfall: Wie groß ist ${g ? GGT(a, b) : KGV(a, b)}?`,
      a: g ? ggt(a, b) : kgv(a, b),
      h: teilt ? `Die ${a} passt genau in die ${b}. Was heißt das für beide zusammen?` : `Haben ${a} und ${b} außer der 1 überhaupt einen gemeinsamen Teiler?`, // prettier-ignore
      x: daneben(g ? ggt(a, b) : kgv(a, b), [[g ? kgv(a, b) : ggt(a, b), g ? "Das ist das kgV. Gesucht ist ein Teiler." : "Das ist der ggT. Gesucht ist ein Vielfaches."]]), // prettier-ignore
      l: teilt
        ? `${b} : ${a} = ${b / a}. Deshalb ist ${a} der ggT und ${b} das kgV.`
        : g
          ? `${a} und ${b} haben nur die 1 gemeinsam.`
          : `${a} und ${b} haben nur die 1 gemeinsam. Dann ist das kgV ${a} · ${b} = ${a * b}.`,
    };
  };
  TRAINING.neu("ggt-kgv", {
    titel: "ggT und kgV",
    stufen: [ablesen, ggtOderKgv, () => aus([dreiZahlen, sonderfall])()],
  });

  /* ---------- 7.6 Mit Primfaktoren ---------- */
  const steinPaar = (a, b) =>
    `<div class="ma-mengenpaar">${[a, b].map(n => `<p class="ma-steinzeile"><b>${n}</b> ${steine(zerlegt(n))}</p>`).join("")}</div>`;
  const gemeinsame = (a, b) => zerlegt(ggt(a, b));
  const ausSteinen = bild => () => {
    const [a, b] = bild
      ? paar(12, 90, (a, b) => zerlegt(ggt(a, b)).length > 1 && kgv(a, b) < 400 && [a, b].every(n => zerlegt(n).every(p => p < 12)))
      : paar(24, 200, (a, b) => zerlegt(ggt(a, b)).length > 1 && kgv(a, b) < 1300 && [a, b].every(n => zerlegt(n).every(p => p < 12) && zerlegt(n).length > 3)); // prettier-ignore
    const g = halb();
    const e = g ? ggt(a, b) : kgv(a, b);
    return {
      f: `Wie groß ist ${g ? GGT(a, b) : KGV(a, b)}?`,
      b: bild ? steinPaar(a, b) : `<div class="ma-mengenpaar">${[a, b].map(n => `<p class="ma-gross">${n} = ${hoch(zerlegt(n))}</p>`).join("")}</div>`, // prettier-ignore
      a: e,
      h: g
        ? "Nimm nur die Primzahlen, die in beiden stecken, und multiplizier sie."
        : `Nimm alle Primzahlen von ${a}. Welche fehlen dann noch für die ${b}?`,
      x: g
        ? fehlerGgt(a, b)
        : daneben(e, [[a * b, "Das sind alle Steine von beiden. Was sie gemeinsam haben, brauchst du aber nur einmal."], ...fehlerKgv(a, b)]), // prettier-ignore
      l: `${mal(zerlegt(e))} = ${de(e)}`,
    };
  };
  const ohneHilfe = () => {
    const [a, b] = paar(40, 160, (a, b) => zerlegt(ggt(a, b)).length > 1 && kgv(a, b) < 1300 && [a, b].every(n => zerlegt(n).every(p => p < 12))); // prettier-ignore
    const g = halb();
    const e = g ? ggt(a, b) : kgv(a, b);
    return {
      f: `Zerleg beide Zahlen in Primzahlen. Wie groß ist ${g ? GGT(a, b) : KGV(a, b)}?`,
      a: e,
      h: `${a} = ${mal(zerlegt(a))} und ${b} = ${mal(zerlegt(b))}`,
      x: g
        ? fehlerGgt(a, b)
        : daneben(e, [[a * b, "Was beide gemeinsam haben, brauchst du nur einmal."], ...fehlerKgv(a, b)]), // prettier-ignore
      l: `${mal(zerlegt(e))} = ${de(e)}`,
    };
  };
  TRAINING.neu("ggt-prim", {
    titel: "Mit Primfaktoren",
    stufen: [ausSteinen(true), ausSteinen(false), ohneHilfe],
  });

  /* ---------- 7.6 Sachaufgaben ---------- */
  // Jede Geschichte: [Text mit Frage, g für ggT, Einheit]
  const TEILE = [
    (a, b) => [`Zwei Bretter sind ${a} cm und ${b} cm lang. Ham Ster sägt beide in gleich lange Stücke, und nichts bleibt übrig. Wie lang kann ein Stück höchstens sein?`, "cm"],
    (a, b) => [`Aus ${a} roten und ${b} gelben Tulpen werden lauter gleiche Sträuße gebunden. Alle Blumen werden verwendet. Wie viele Sträuße sind es höchstens?`, "Sträuße"],
    (a, b) => [`Ham Ster verteilt ${a} Kekse und ${b} Bonbons auf Tüten. In jeder Tüte ist dasselbe, und nichts bleibt übrig. Wie viele Tüten kann er höchstens füllen?`, "Tüten"],
  ]; // prettier-ignore
  const TREFFEN = [
    (a, b) => [`Zwei Fähren legen gleichzeitig ab. Die eine fährt alle ${a} Minuten, die andere alle ${b} Minuten. Nach wie vielen Minuten legen sie zum ersten Mal wieder gleichzeitig ab?`, "Minuten"],
    (a, b) => [`Würstchen gibt es in Packungen zu ${a} Stück, Semmeln in Tüten zu ${b} Stück. Ham Ster will genau gleich viele von beiden. Wie viele Würstchen sind das mindestens?`, "Würstchen"],
    (a, b) => [`Ein Frosch springt immer ${a} dm weit, ein Hase ${b} dm. Beide starten am selben Strich. Nach wie vielen dm landen sie zum ersten Mal wieder auf derselben Stelle?`, "dm"],
  ]; // prettier-ignore
  const geschichte = () => {
    const g = halb();
    const [a, b] = g
      ? paar(12, 72, (a, b) => zerlegt(ggt(a, b)).length > 1)
      : paar(4, 25, (a, b) => kgv(a, b) < 101 && ggt(a, b) > 1);
    return [g, a, b, ...aus(g ? TEILE : TREFFEN)(a, b)];
  };
  const welcher = () => {
    const [g, a, b, f] = geschichte();
    const L = g ? [GGT(a, b), KGV(a, b)] : [KGV(a, b), GGT(a, b)];
    return {
      f: `${f} <b>Was rechnest du dafür aus?</b>`,
      ...wahl([...L, `${a} · ${b}`, `${b} − ${a}`]),
      h: "Wird hier etwas in gleiche Teile zerlegt? Oder zählen zwei immer weiter, bis sie sich treffen?",
      l: g
        ? "Hier wird aufgeteilt. Gesucht ist die größte Zahl, durch die sich beide teilen lassen."
        : "Hier zählen beide weiter, bis sie sich treffen. Gesucht ist die kleinste Zahl, die in beiden Reihen vorkommt.",
    };
  };
  const rechne = () => {
    const [g, a, b, f, e] = geschichte();
    return {
      f,
      e,
      a: g ? ggt(a, b) : kgv(a, b),
      h: g
        ? "Gesucht ist die größte Zahl, durch die sich beide teilen lassen: der ggT."
        : "Gesucht ist die kleinste Zahl, die in beiden Reihen vorkommt: das kgV.",
      x: g ? fehlerGgt(a, b) : fehlerKgv(a, b),
      l: `${g ? GGT(a, b) : KGV(a, b)} = ${g ? ggt(a, b) : kgv(a, b)}`,
    };
  };
  const fliesen = () => {
    const [a, b] = bis(
      () => {
        const s = aus([20, 25, 30, 40, 50, 60]);
        return [s * z(3, 9), s * z(3, 9)].sort((a, b) => b - a);
      },
      ([a, b]) => a != b && a % b && a < 501 && (a / ggt(a, b)) * (b / ggt(a, b)) < 64,
    );
    const g = ggt(a, b);
    const n = (a / g) * (b / g);
    return {
      f: `Ein Bad ist ${a} cm lang und ${b} cm breit. Der Boden bekommt quadratische Fliesen, so groß wie möglich, und keine wird zerschnitten. Wie viele Fliesen sind es?`,
      e: "Fliesen",
      a: n,
      h: `Wie lang ist eine Fliese? Das ist ${GGT(a, b)}. Dann überlegst du, wie viele in jede Richtung passen.`,
      x: daneben(n, [
        [g, `So viele cm lang ist eine Fliese. Gefragt ist, wie viele es sind.`],
        [a / g + b / g, "Die Reihen werden malgenommen, nicht zusammengezählt."],
      ]),
      l: `Fliese: ${g} cm. ${a} : ${g} = ${a / g}, ${b} : ${g} = ${b / g}, zusammen ${a / g} · ${b / g} = ${n}`,
    };
  };
  const zahnrad = () => {
    const [a, b] = paar(12, 60, (a, b) => ggt(a, b) > 3 && kgv(a, b) / a < 12);
    const k = kgv(a, b);
    return {
      f: `Ein kleines Zahnrad mit ${a} Zähnen dreht ein großes mit ${b} Zähnen. Nach wie vielen Umdrehungen des <b>kleinen</b> stehen beide zum ersten Mal wieder wie am Anfang?`,
      e: "Umdrehungen",
      a: k / a,
      h: `Zuerst brauchst du ${KGV(a, b)}. So viele Zähne sind dann weitergelaufen.`,
      x: daneben(k / a, [
        [k, `So viele Zähne sind es. Wie viele Umdrehungen mit je ${a} Zähnen sind das?`],
        [k / b, "So oft hat sich das große Rad gedreht. Gefragt ist das kleine."],
      ]),
      l: `${KGV(a, b)} = ${k} und ${k} : ${a} = ${k / a}`,
    };
  };
  const uhrzeit = () => {
    const [a, b] = bis(
      () => ziehe([8, 10, 12, 15, 18, 20, 24, 25, 30, 40, 45], 2).sort((a, b) => a - b), // prettier-ignore
      ([a, b]) => b % a && kgv(a, b) < 181,
    );
    const k = kgv(a, b);
    const s = z(7, 14) * 60 + aus([0, 15, 30]);
    const uhr = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} Uhr`;
    const L = [s + k, s + b, s + 2 * k, s + k + a].map(uhr);
    if (new Set(L).size < 4) return uhrzeit();
    return {
      f: `Um ${uhr(s)} fahren Bus und Bahn gleichzeitig los. Der Bus fährt alle ${a} Minuten, die Bahn alle ${b} Minuten. Wann fahren sie wieder gleichzeitig los?`,
      ...wahl(L, {
        x: [
          [1, `Da fährt nur die Bahn. ${b} ist nicht durch ${a} teilbar.`],
          [2, "Da auch, aber vorher gibt es schon eine gemeinsame Abfahrt."],
        ],
      }),
      h: `Nach ${KGV(a, b)} Minuten treffen sie sich wieder.`,
      l: `${KGV(a, b)} = ${k}, also ${k} Minuten nach ${uhr(s)}.`,
    };
  };
  TRAINING.neu("ggt-sach", {
    titel: "Fliesen, Fähren, Frösche",
    stufen: [welcher, rechne, () => aus([fliesen, zahnrad, uhrzeit])()],
  });
}

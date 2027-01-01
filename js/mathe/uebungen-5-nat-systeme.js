/* Übungen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 2 (Röm). Aufbau wie in uebungen-5-nat.js.

   dual-lesen       Dualzahl ins Zehnersystem übertragen, verwischte Ziffern finden
   dual-schreiben   Zahl im Dualsystem einstellen oder aufschreiben
   dual-vergleich   vergleichen, gerade Dualzahlen erkennen, Nachfolger
   roem-lesen       römische Zahl ins Zehnersystem übertragen
   roem-schreiben   Zahl mit römischen Zeichen schreiben
   roem-pruefen     Welche Schreibweise ist richtig, und was ist an der falschen falsch?
   systeme          dieselbe Zahl in drei Schreibweisen */
{
  const { z, aus, misch, bis } = MZ;
  const { dual, vonDual, zwei, summe, packen, werte, rom, vonRom, teile, R, WERT, lampen } = SYSTEME;
  const neu = TRAINING.neu;
  const ham = '<b class="ham">Ham Ster</b>';
  const wahl = (richtig, falsch) => {
    const w = misch([richtig, ...new Set(falsch.filter(x => x != richtig))]);
    return { w, a: w.indexOf(richtig) };
  };
  const einsen = s => [...s].filter(c => c == "1").length;
  const undso = L => (L.length < 2 ? L[0] : `${L.slice(0, -1).join(", ")} und ${L[L.length - 1]}`);

  /* ---------- Dualzahlen lesen ---------- */
  const lies2 = (n, bild) => {
    const s = dual(n);
    return {
      f: `Welche Zahl ist <b>${zwei(s)}</b>?`,
      b: bild ? lampen(s) : "",
      a: n,
      h: bild
        ? "Zähle zusammen, was unter den leuchtenden Lampen steht."
        : "Schreib von rechts nach links 1, 2, 4, 8, 16 und so weiter über die Ziffern. Zähle dann alles zusammen, was über einer 1 steht.",
      x: [
        [einsen(s), "Du hast nur die Einsen gezählt. Jede davon ist aber etwas anderes wert."],
        [
          vonDual([...s].reverse().join("")),
          "Ganz rechts steht die Stelle, die 1 wert ist. Nach links verdoppelt sich der Wert jedes Mal.",
        ],
        [
          +s,
          "So würdest du im Zehnersystem lesen. Hier sind die Stellen von rechts aus 1, 2, 4, 8 und so weiter wert.",
        ],
      ].filter(([v]) => v != n),
      l: `${summe(s)} = ${n}`,
    };
  };

  const verwischt = () => {
    const s = dual(z(17, 63));
    const [i, j] = bis(
      () => [z(1, s.length - 1), z(1, s.length - 1)],
      ([i, j]) => i < j,
    );
    const W = werte(s);
    const n = vonDual(s);
    const bekannt = [...s].reduce((sum, c, k) => sum + (k != i && k != j && c == "1" ? W[k] : 0), 0);
    const loch = '<i class="ma-fleck">?</i>';
    const paar = (a, b) => `${a} und ${b}`;
    return {
      f: `Zwei Ziffern sind verwischt: <b>${zwei([...s].map((c, k) => (k == i || k == j ? loch : c)).join(""))}</b><br>Die Zahl ist ${n}. Was stand an den beiden Stellen?`,
      w: [paar(0, 0), paar(0, 1), paar(1, 0), paar(1, 1)],
      a: 2 * s[i] + +s[j],
      h: `Zähle zuerst zusammen, was du noch lesen kannst. Wie viel fehlt dann bis ${n}?`,
      l: `Zu lesen sind ${bekannt}${n == bekannt ? `. Das ist schon die ganze Zahl, also fehlen zwei Nullen.` : `. Bis ${n} fehlen ${n - bekannt}. Die Stellen sind ${W[i]} und ${W[j]} wert, also steht dort ${paar(s[i], s[j])}.`}`,
      probe: [s, i, j],
    };
  };

  const geaendert = () => {
    const s = bis(
      () => dual(z(33, 120)),
      x => x.slice(1).includes("0"),
    );
    const i = aus([...s].map((c, k) => (c == "0" ? k : 0)).filter(Boolean));
    const t = s.slice(0, i) + "1" + s.slice(i + 1);
    const w = werte(s)[i];
    return {
      f: `Aus <b>${zwei(s)}</b> wird <b>${zwei(t)}</b>. Um wie viel ist die Zahl größer geworden?`,
      a: w,
      h: "Eine einzige Ziffer hat sich geändert. Welche, und wie viel ist ihre Stelle wert?",
      x: [[1, "Ja, eine 0 ist zur 1 geworden. Aber wie viel ist diese Stelle wert?"]].filter(([v]) => v != w),
      l: `Geändert hat sich die Stelle, die ${w} wert ist. Also sind ${w} dazugekommen.`,
    };
  };

  neu("dual-lesen", {
    titel: "Dualzahlen lesen",
    stufen: [
      () => lies2(aus([5, 6, 9, 10, 11, 12, 13, 14, 15]), true),
      () =>
        lies2(
          bis(
            () => z(17, 63),
            n => n != 32,
          ),
        ),
      () => aus([() => lies2(z(65, 127)), verwischt, verwischt, geaendert])(),
    ],
  });

  /* ---------- Dualzahlen schreiben ---------- */
  const weg = n => `${packen(n).join(" + ")} = ${n}, also ${zwei(dual(n))}`;
  const NULLEN = w => w.replace(/^0+(?=.)/, "");
  // Hinweis, der sagt, wie weit man daneben liegt
  const daneben = (v, n) =>
    v > n
      ? `Das ist schon ${v}, also ${v - n} zu viel.`
      : `Das ist erst ${v}. Es ${n - v == 1 ? "fehlt noch 1" : `fehlen noch ${n - v}`}.`;
  const schreib2 = n => ({
    f: `Schreibe die <b>${n}</b> als Dualzahl.`,
    art: "tasten",
    tasten: ["0", "1"],
    a: dual(n),
    gleich: w => vonDual(w) == n,
    h: `Welche ist die größte Stufenzahl, die in die ${n} passt? Dort steht die erste 1. Mach dann mit dem Rest weiter.`,
    x: [
      [
        w => NULLEN(w) != dual(n) && NULLEN([...w].reverse().join("")) == dual(n),
        "Du hast von hinten angefangen. Die größte Stufenzahl steht ganz links.",
      ],
      [() => true, w => daneben(vonDual(String(w).replace(/[^01]/g, "1")), n)],
    ],
    l: weg(n),
  });

  const besondere = () => {
    const k = z(3, 6);
    const n = z(5, 30);
    const s = dual(n);
    return aus([
      {
        f: `Wie heißt die größte Dualzahl mit ${k} Stellen?`,
        a: "1".repeat(k),
        h: "Welche ist die größte Ziffer im Dualsystem? Schreib sie an jede Stelle.",
        l: `${zwei("1".repeat(k))} = ${2 ** k - 1}. Mit der nächsten Zahl braucht man schon eine Stelle mehr.`,
      },
      {
        f: `Wie heißt die kleinste Dualzahl mit ${k} Stellen?`,
        a: "1" + "0".repeat(k - 1),
        h: "Vorn darf keine 0 stehen. Und dahinter soll möglichst wenig kommen.",
        l: `${zwei("1" + "0".repeat(k - 1))} = ${2 ** (k - 1)}. Das ist eine Stufenzahl.`,
      },
      {
        f: `Welche Dualzahl ist doppelt so groß wie <b>${zwei(s)}</b>?`,
        a: s + "0",
        h: "Jede 1 soll doppelt so viel wert sein. Wohin muss sie dafür rutschen?",
        l: `${zwei(s)} = ${n}, und ${zwei(s + "0")} = ${2 * n}. Eine 0 am Ende verdoppelt die Zahl.`,
      },
    ]);
  };

  neu("dual-schreiben", {
    titel: "Dualzahlen schreiben",
    stufen: [
      () => {
        const n = bis(
          () => z(5, 31),
          n => n != 8 && n != 16,
        );
        return {
          f: `Stell die <b>${n}</b> im Dualsystem ein. Tippe dafür auf die Ziffern.`,
          art: "bits",
          stufen: [16, 8, 4, 2, 1],
          a: n,
          h: `Fang links an: Passt die 16 in die ${n}? Wenn ja, kommt dort eine 1 hin. Mach dann mit dem Rest weiter.`,
          x: [[() => true, v => daneben(v, n)]],
          l: weg(n),
        };
      },
      () =>
        schreib2(
          bis(
            () => z(12, 63),
            n => n != 16 && n != 32,
          ),
        ),
      () => (z(0, 1) ? schreib2(z(65, 127)) : { art: "tasten", tasten: ["0", "1"], ...besondere() }),
    ],
  });

  /* ---------- Dualzahlen vergleichen ---------- */
  const zeichen = (a, b) => (a < b ? "<" : a > b ? ">" : "=");
  const liste2 = (pruef, lo, hi, n = 5) =>
    bis(
      () => {
        const M = new Set();
        while (M.size < n) M.add(z(lo, hi));
        return [...M];
      },
      L => {
        const k = L.filter(pruef).length;
        return k > 1 && k < n;
      },
    );
  const antippen = (f, pruef, lo, hi, h, l) => {
    const L = liste2(pruef, lo, hi);
    return {
      f,
      art: "mehrfach",
      w: L.map(n => zwei(dual(n))),
      a: L.map((n, i) => (pruef(n) ? i : -1)).filter(i => i >= 0),
      h,
      l: l(L),
      probe: L,
    };
  };
  const nachbar = () => {
    const n = z(5, 31);
    const d = z(0, 1) ? 1 : -1;
    return {
      f: `Welche Dualzahl ist um 1 ${d > 0 ? "größer" : "kleiner"} als <b>${zwei(dual(n))}</b>?`,
      art: "tasten",
      tasten: ["0", "1"],
      a: dual(n + d),
      gleich: w => vonDual(w) == n + d,
      h:
        d > 0
          ? "Denk an das Zählwerk: Steht rechts schon eine 1, springt sie auf 0, und die Stelle links daneben geht weiter."
          : "Steht rechts eine 1, wird daraus eine 0. Steht dort schon eine 0, musst du dir links etwas holen.",
      l: `${zwei(dual(n))} = ${n}. ${d > 0 ? "Danach" : "Davor"} kommt ${n + d}, und das ist ${zwei(dual(n + d))}.`,
    };
  };

  neu("dual-vergleich", {
    titel: "Dualzahlen vergleichen",
    stufen: [
      () => {
        const [a, b] = bis(
          () => [z(4, 40), z(4, 40)],
          ([a, b]) => a != b && Math.abs(dual(a).length - dual(b).length) < 2,
        );
        const gleichlang = dual(a).length == dual(b).length;
        return {
          f: "Welches Zeichen passt?",
          art: "zeichen",
          links: zwei(dual(a)),
          rechts: zwei(dual(b)),
          a: zeichen(a, b),
          h: gleichlang
            ? "Beide haben gleich viele Stellen. Vergleiche von links nach rechts, bis du die erste verschiedene Ziffer findest."
            : "Zähle zuerst die Stellen. Vorn steht hier nie eine 0.",
          l: gleichlang
            ? `An der ersten verschiedenen Stelle von links hat die größere Zahl eine 1. ${zwei(dual(a))} = ${a} und ${zwei(dual(b))} = ${b}`
            : `Mehr Stellen, größere Zahl: ${zwei(dual(a))} = ${a} und ${zwei(dual(b))} = ${b}`,
        };
      },
      () => {
        const a = z(9, 63);
        const b = z(0, 2) ? a + aus([-3, -2, -1, 1, 2, 4]) : a;
        const s = zwei(dual(a));
        const vorn = z(0, 1);
        return {
          f: "Welches Zeichen passt?",
          art: "zeichen",
          links: vorn ? s : b,
          rechts: vorn ? b : s,
          a: vorn ? zeichen(a, b) : zeichen(b, a),
          h: "Übertrage die Dualzahl zuerst ins Zehnersystem.",
          l: `${s} = ${packen(a).join(" + ")} = ${a}`,
        };
      },
      () =>
        aus([
          nachbar,
          () =>
            antippen(
              "Welche Dualzahlen sind <b>gerade</b>? Tippe alle an.",
              n => n % 2 == 0,
              9,
              60,
              "Alle Stufenzahlen sind gerade, nur eine nicht. Auf welche Ziffer kommt es also an?",
              () => "Steht am Ende eine 0, ist die Zahl gerade. Steht dort eine 1, ist sie ungerade.",
            ),
          () => {
            const g = aus([16, 20, 24]);
            return antippen(
              `Welche Dualzahlen sind <b>größer als ${g}</b>? Tippe alle an.`,
              n => n > g,
              g - 7,
              g + 7,
              `Schreib die ${g} selbst als Dualzahl auf. Dann kannst du Ziffer für Ziffer vergleichen.`,
              L => L.map(n => `${zwei(dual(n))} = ${n}`).join(", "),
            );
          },
        ])(),
    ],
  });

  /* ---------- Römische Zahlen lesen ---------- */
  const ohneAbziehen = s => [...s].reduce((n, c) => n + WERT[c], 0);
  const zerlegt = s => {
    const T = teile(s).map(([t, w]) => `${R(t)} = ${w}`);
    return T.length > 1 ? `${undso(T)}, zusammen ${vonRom(s)}` : T[0];
  };
  const PAAR = /IV|IX|XL|XC|CD|CM/;
  const liesR = n => {
    const s = rom(n);
    return {
      f: `Welche Zahl ist <b>${R(s)}</b>?`,
      a: n,
      h: PAAR.test(s)
        ? "Irgendwo steht ein kleineres Zeichen links von einem größeren. Zieh es dort ab, alles andere zählst du dazu."
        : `Hier wird nur dazugezählt. Fang mit dem größten Zeichen an: ${R(s[0])} = ${WERT[s[0]]}`,
      x: [
        [
          ohneAbziehen(s),
          "Du hast alles zusammengezählt. Steht ein kleineres Zeichen links von einem größeren, wird es aber abgezogen.",
        ],
      ].filter(([v]) => v != n),
      l: zerlegt(s),
    };
  };

  neu("roem-lesen", {
    titel: "Römische Zahlen lesen",
    stufen: [() => liesR(z(6, 39)), () => liesR(z(40, 399)), () => liesR(z(400, 2026))],
  });

  /* ---------- Römische Zahlen schreiben ---------- */
  const ZEICHEN = [..."IVXLCDM"];
  const warumFalsch = w =>
    /([IXCM])\1\1\1/.test(w)
      ? "Höchstens drei gleiche Zeichen stehen nebeneinander. Zieh lieber vom nächsten größeren Zeichen etwas ab."
      : /VV|LL|DD/.test(w)
        ? "V, L und D kommen nie doppelt vor."
        : isNaN(vonRom(w))
          ? "So darf man es nicht schreiben. Ordne zuerst: links die großen Zeichen, rechts die kleinen. Nur bei 4 und 9 wird abgezogen."
          : `Das wäre die ${vonRom(w)}.`;
  const schreibR = (n, tasten) => {
    const s = rom(n);
    const Z = [...String(n)].map((c, i, L) => c * 10 ** (L.length - 1 - i)).filter(Boolean);
    return {
      f: `Schreibe die <b>${n}</b> mit römischen Zeichen.`,
      art: "tasten",
      tasten,
      a: s,
      h:
        Z.length > 1
          ? `Zerlege die Zahl zuerst: ${Z.join(" + ")}. Schreib dann Stück für Stück, das größte zuerst.`
          : "Nimm die Zeichen V und I. Bei der 9 brauchst du ein X und ziehst etwas ab.",
      x: [[w => w != s, w => warumFalsch(String(w))]],
      l: `${undso(Z.map(w => `${w} = ${R(rom(w))}`))}${Z.length > 1 ? `, zusammen ${R(s)}` : ""}`,
    };
  };

  // Nicht 400 oder 30, da gibt es nichts zu zerlegen
  const mehrteilig = (lo, hi) =>
    bis(
      () => z(lo, hi),
      n => String(n).replace(/0/g, "").length > 1 || n < 10,
    );

  neu("roem-schreiben", {
    titel: "Römische Zahlen schreiben",
    stufen: [
      () => schreibR(mehrteilig(6, 39), ZEICHEN.slice(0, 3)),
      () => schreibR(mehrteilig(40, 399), ZEICHEN.slice(0, 5)),
      () => schreibR(mehrteilig(400, 2026), ZEICHEN),
    ],
  });

  /* ---------- Richtig geschrieben? ---------- */
  // Nur mit Plus: 24 = XXIIII
  const nurPlus = n =>
    rom(n).replace(/CM|CD|XC|XL|IX|IV/g, p => ({ CM: "DCCCC", CD: "CCCC", XC: "LXXXX", XL: "XXXX", IX: "VIIII", IV: "IIII" })[p]); // prettier-ignore
  // Verdreht: 24 = XXVI
  const verdreht = n => rom(n).replace(/CM|CD|XC|XL|IX|IV/g, p => p[1] + p[0]);

  const REGELN = [
    "Höchstens drei gleiche Zeichen stehen nebeneinander.",
    "V, L und D werden nie abgezogen.",
    "V, L und D kommen nie doppelt vor.",
    "I, X und C zieht man nur von den nächsten zwei größeren Zeichen ab.",
  ];
  // [Zahl, falsche Schreibweise, Nummer der Regel]
  const FALSCH = [
    [4, "IIII", 0],
    [40, "XXXX", 0],
    [9, "VIIII", 0],
    [90, "LXXXX", 0],
    [400, "CCCC", 0],
    [45, "VL", 1],
    [95, "VC", 1],
    [450, "LD", 1],
    [950, "LM", 1],
    [10, "VV", 2],
    [100, "LL", 2],
    [110, "LLX", 2],
    [20, "XVV", 2],
    [49, "IL", 3],
    [99, "IC", 3],
    [499, "ID", 3],
    [490, "XD", 3],
    [990, "XM", 3],
    [999, "IM", 3],
  ];
  const auswahlR = (n, mehr = []) => {
    const W = wahl(R(rom(n)), [R(nurPlus(n)), R(verdreht(n)), ...mehr.map(R)]);
    return {
      f: `Wie schreibt man die <b>${n}</b> richtig?`,
      ...W,
      h: "Prüf jede Schreibweise: Stehen mehr als drei gleiche Zeichen nebeneinander? Wird richtig abgezogen?",
      x: [
        [W.w.indexOf(R(nurPlus(n))), "Höchstens drei gleiche Zeichen dürfen nebeneinanderstehen."],
        [
          W.w.indexOf(R(verdreht(n))),
          "Achte auf links und rechts: Nur links vom größeren Zeichen wird abgezogen.",
        ],
        ...mehr.map(m => [W.w.indexOf(R(m)), REGELN[FALSCH.find(f => m.endsWith(f[1]))[2]]]),
      ].filter(([v]) => v >= 0 && v != W.a),
      l: zerlegt(rom(n)),
    };
  };

  neu("roem-pruefen", {
    titel: "Richtig geschrieben?",
    stufen: [
      () => auswahlR(aus([4, 9, 14, 19, 24, 29, 34, 39])),
      () => {
        const [n, f] = aus([
          [45, "VL"],
          [95, "VC"],
          [49, "IL"],
          [99, "IC"],
          [490, "XD"],
          [990, "XM"],
        ]);
        const h = n < 400 ? 100 * z(0, 3) : 1000 * z(0, 1);
        return auswahlR(n + h, [(h ? rom(h) : "") + f]);
      },
      () => {
        const [n, s, r] = aus(FALSCH);
        return {
          f: `${ham} schreibt die ${n} so: <b>${R(s)}</b><br>Gegen welche Regel verstößt er?`,
          w: REGELN,
          a: r,
          h: "Lies die Regeln eine nach der anderen und vergleiche sie mit seinen Zeichen.",
          l: `${REGELN[r]} Richtig ist ${R(rom(n))}.`,
          probe: [n, s],
        };
      },
    ],
  });

  /* ---------- Dieselbe Zahl in drei Schreibweisen ---------- */
  const KARTE = [n => String(n), n => zwei(dual(n)), n => R(rom(n))];

  neu("systeme", {
    titel: "Drei Schreibweisen",
    stufen: [
      () => {
        const n = z(6, 30);
        const m = bis(
          () => n + aus([-2, -1, 1, 2]),
          m => m > 4,
        );
        const fremd = z(1, 2); // die andere Zahl ist immer dual oder römisch geschrieben
        const W = wahl(
          KARTE[fremd](m),
          KARTE.map(k => k(n)),
        );
        return {
          f: "Drei Karten zeigen dieselbe Zahl. Welche zeigt eine andere?",
          ...W,
          h: "Übertrage alles ins Zehnersystem. Welche Zahl kommt nur einmal vor?",
          l: `${zwei(dual(n))} und ${R(rom(n))} sind beide ${n}. Nicht dazu passt ${KARTE[fremd](m)} = ${m}.`,
          probe: [n, m],
        };
      },
      () => {
        const a = z(7, 49);
        const b = z(0, 3)
          ? bis(
              () => a + aus([-4, -2, -1, 1, 2, 5]),
              b => b > 3,
            )
          : a;
        const vorn = z(0, 1);
        return {
          f: "Welches Zeichen passt?",
          art: "zeichen",
          links: vorn ? zwei(dual(a)) : R(rom(b)),
          rechts: vorn ? R(rom(b)) : zwei(dual(a)),
          a: vorn ? zeichen(a, b) : zeichen(b, a),
          h: "Übertrage beide Zahlen ins Zehnersystem. Dann siehst du es sofort.",
          l: `${zwei(dual(a))} = ${a} und ${R(rom(b))} = ${b}`,
        };
      },
      () => {
        const n = bis(
          () => z(9, 60),
          n => n != 16 && n != 32,
        );
        return z(0, 1)
          ? {
              ...schreib2(n),
              f: `Schreibe <b>${R(rom(n))}</b> als Dualzahl.`,
              h: `Zwischenstation ist das Zehnersystem: Welche Zahl ist ${R(rom(n))}?`,
              l: `${R(rom(n))} = ${n}. ${weg(n)}`,
            }
          : {
              ...schreibR(n, ZEICHEN.slice(0, 5)),
              f: `Schreibe <b>${zwei(dual(n))}</b> mit römischen Zeichen.`,
              h: `Zwischenstation ist das Zehnersystem: Welche Zahl ist ${zwei(dual(n))}?`,
              l: `${zwei(dual(n))} = ${n}, und ${n} schreibt man ${R(rom(n))}.`,
            };
      },
    ],
  });
}

/* Übungen zu „Natürliche Zahlen“, Klasse 5, Abschnitt 1 (Strahlsund). Jede Übung hat drei Stufen, jede Stufe stellt bei
   jedem Aufruf neue Zahlen. Wie eine Aufgabe aufgebaut ist, steht in training.js.

   strahl-lesen      Zahlen am Zahlenstrahl ablesen
   strahl-setzen     Zahlen am Zahlenstrahl eintragen
   vergleichen       kleiner, größer, gleich und ordnen
   nachbarn          Vorgänger und Nachfolger
   dazwischen        Wie viele Zahlen liegen dazwischen? Wie viele Karten sind es?
   mitte             Sprünge auf dem Zahlenstrahl und die Zahl genau in der Mitte
   stellen           Stellenwerttafel, Bündeln
   worte             Zahlen in Worten
   veraendern        an einer Stelle größer oder kleiner machen
   raetsel           Ziffernkarten, Quersumme, Steckbrief
   runden            runden
   rund-pruefen      richtig gerundet? Was ist schiefgegangen?
   rund-rueckwaerts  Welche Zahlen kommen infrage?
   rund-sinn         Runden oder genau? Auf welche Stelle? */
{
  const { z, aus, misch, bis, de, wort, STELLEN, ziffer, quer, runde } = MZ;
  const neu = TRAINING.neu;
  const ham = '<b class="ham">Ham Ster</b>';
  const auf = s => STELLEN[s][1]; // auf(2) ist „Hunderter“
  const den = s => auf(s) + (s < 6 ? "n" : ""); // bei den „Hundertern“, aber bei den „Millionen“
  const wahl = (richtig, falsch) => {
    const w = misch([richtig, ...new Set(falsch.filter(x => x != richtig))]);
    return { w, a: w.indexOf(richtig) };
  };

  /* ---------- Zahlenstrahl ---------- */
  // k: Wert eines kleinen Schritts, g: kleine Schritte je großem Strich, n: große Abschnitte, ab: von wo
  const ausschnitt = (k, g, n, ab = 0) => ({
    von: ab * k * g,
    bis: (ab + n) * k * g,
    klein: k,
    gross: k * g,
  });

  const SKALEN = [
    () => {
      const [k, n] = aus([
        [1, 3],
        [2, 2],
        [5, 2],
        [10, 2],
        [10, 3],
        [100, 2],
        [100, 3],
      ]);
      return ausschnitt(k, 10, n);
    },
    () => {
      const [k, g] = aus([
        [5, 4],
        [20, 5],
        [25, 4],
        [50, 4],
        [20, 10],
        [200, 5],
        [250, 4],
        [500, 4],
      ]);
      const n = g == 10 ? 2 : aus([4, 5]);
      const s = ausschnitt(k, g, n, z(2, 9));
      const i = z(0, n - 2);
      return { ...s, zahlen: [s.von + i * s.gross, s.von + (i + 1) * s.gross] };
    },
    () => {
      const [k, g] = aus([
        [2000, 5],
        [20000, 5],
        [5000, 4],
        [50000, 4],
        [200000, 5],
        [2000000, 5],
      ]);
      const s = ausschnitt(k, g, 4, z(0, 6));
      const i = z(0, 1);
      return { ...s, zahlen: [s.von + i * s.gross, s.von + (i + 2) * s.gross] };
    },
  ];

  const schrittTipp = s => {
    const [a, b] = s.zahlen || [s.von, s.von + s.gross];
    return `Wie viel ist ein kleiner Schritt wert? Von ${de(a)} bis ${de(b)} sind es ${Math.round((b - a) / s.klein)} Schritte.`;
  };
  const schrittWeg = (s, w) => {
    const [a, b] = s.zahlen || [s.von, s.von + s.gross];
    const n = Math.round((b - a) / s.klein);
    const basis = Math.floor((w - s.von) / s.gross) * s.gross + s.von;
    const rest = (w - basis) / s.klein;
    const ganz = Math.floor(rest);
    const schritte = ganz ? `${ganz} ${ganz == 1 ? "Schritt" : "Schritte"}` : "";
    const halb = [schritte, rest % 1 && "einen halben Schritt"].filter(Boolean).join(" und ");
    const plus = rest % 1 ? de(rest * s.klein) : `${rest} · ${de(s.klein)}`;
    return `Von ${de(a)} bis ${de(b)} sind es ${n} Schritte, also ist ein Schritt ${de(b - a)} : ${n} = ${de(s.klein)} wert. Von ${de(basis)} geht es ${halb} weiter: ${de(basis)} + ${plus} = ${de(w)}.`;
  };

  // Ein Wert zwischen den großen Strichen. halb: genau in der Mitte zwischen zwei kleinen Strichen
  const punkt = (s, halb) => {
    const n = Math.round((s.bis - s.von) / s.klein);
    const g = Math.round(s.gross / s.klein);
    const i = bis(
      () => z(1, n - 1),
      i => i % g != 0,
    );
    return s.von + i * s.klein + (halb ? s.klein / 2 : 0);
  };

  const lesen = stufe => () => {
    const s = SKALEN[stufe]();
    const a = punkt(s, stufe == 2 && Math.random() < 0.4);
    const basis = Math.floor((a - s.von) / s.gross) * s.gross + s.von;
    const schritte = (a - basis) / s.klein;
    return {
      f: "Welche Zahl gehört zum Fähnchen A?",
      b: STRAHL.bild({ ...s, marken: [[a, "A"]] }),
      a,
      h: schrittTipp(s),
      x: [
        ...(s.klein > 1 && Number.isInteger(schritte)
          ? [[basis + schritte, `Ein kleiner Schritt ist hier nicht 1 wert. ${schrittTipp(s)}`]]
          : []),
        [a - s.klein, "Ganz knapp! Du bist einen Schritt zu früh stehen geblieben."],
        [a + s.klein, "Ganz knapp! Das ist ein Schritt zu viel."],
      ],
      l: schrittWeg(s, a),
    };
  };

  neu("strahl-lesen", { titel: "Zahlen ablesen", stufen: [lesen(0), lesen(1), lesen(2)] });

  const setzen = stufe => () => {
    const s = SKALEN[stufe]();
    const a = punkt(s, stufe == 2 && Math.random() < 0.5);
    return {
      f: `Setz das Fähnchen auf <b>${de(a)}</b>.`,
      art: "strahl",
      s,
      rast: stufe == 2 ? s.klein / 2 : s.klein,
      a,
      h: schrittTipp(s),
      x: [[() => true, w => `Dein Fähnchen steht bei ${de(w)}. ${schrittTipp(s)}`]],
      l: schrittWeg(s, a),
    };
  };

  neu("strahl-setzen", { titel: "Zahlen eintragen", stufen: [setzen(0), setzen(1), setzen(2)] });

  /* ---------- Vergleichen ---------- */
  const vergleich = (links, rechts, h, l) => {
    const [a, b] = [links, rechts].map(x => (Array.isArray(x) ? x : [x, de(x)]));
    const zeichen = a[0] < b[0] ? "<" : a[0] > b[0] ? ">" : "=";
    const spitze = "Die Spitze des Zeichens zeigt immer zur kleineren Zahl.";
    return {
      f: "Welches Zeichen gehört dazwischen?",
      art: "zeichen",
      links: a[1],
      rechts: b[1],
      a: zeichen,
      h: `${h} ${spitze}`,
      l: `${l} Also: ${a[1]} ${zeichen.replace("<", "&lt;")} ${b[1]}`,
      g: `${a[1]} ${zeichen.replace("<", "&lt;")} ${b[1]}`,
    };
  };

  const stelleWo = (a, b) => {
    // erste Stelle von links, an der sich zwei gleich lange Zahlen unterscheiden
    for (let s = String(a).length - 1; s >= 0; s--) if (ziffer(a, s) != ziffer(b, s)) return s;
    return 0;
  };

  const zuZweit = (a, b) => {
    const la = String(a).length;
    const lb = String(b).length;
    if (la != lb) {
      return vergleich(
        a,
        b,
        "Zähle zuerst die Stellen.",
        `${de(a)} hat ${la} Stellen, ${de(b)} hat ${lb}. Die Zahl mit mehr Stellen ist größer.`,
      );
    }
    const s = stelleWo(a, b);
    return vergleich(
      a,
      b,
      `Beide Zahlen haben ${la} Stellen. Vergleiche von links: Wo unterscheiden sie sich zum ersten Mal?`,
      `Von links gelesen unterscheiden sich die Zahlen zuerst bei den ${den(s)}: ${ziffer(a, s)} und ${ziffer(b, s)}.`,
    );
  };

  // Eine Zahl mit vertauschten Ziffern, zum Beispiel 4040 und 4004
  const tausch = n => {
    const Z = [...String(n)];
    const i = z(1, Z.length - 2);
    [Z[i], Z[i + 1]] = [Z[i + 1], Z[i]];
    return +Z.join("");
  };

  neu("vergleichen", {
    titel: "Vergleichen und ordnen",
    stufen: [
      () => {
        if (Math.random() < 0.4) {
          const a = z(1100, 9899);
          const b = a * 10 + z(0, 9);
          return Math.random() < 0.5
            ? zuZweit(a, +String(b).slice(0, 3) + 0)
            : zuZweit(z(11000, 49999), z(5100, 9899));
        }
        const a = z(1100, 9899);
        const b = bis(
          () => a + aus([-1000, -100, -10, -1, 1, 10, 100, 1000]),
          n => n > 1000 && n < 10000,
        );
        return zuZweit(a, b);
      },
      () => {
        const n = bis(
          () => z(10100, 9899999),
          n => tausch(n) != n && /0/.test(String(n)),
        );
        const m = bis(
          () => tausch(n),
          m => m != n,
        );
        return zuZweit(n, m);
      },
      () => {
        if (Math.random() < 0.5) {
          const Z = misch([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
          const n = z(4, 6);
          const d = new Set();
          while (d.size < 4) d.add(+misch([...Z, ...Array(n - 3).fill(0)]).join(""));
          const D = [...d];
          const S = [...D].sort((a, b) => a - b);
          return {
            f: "Tippe die Zahlen der Größe nach an. Fang mit der kleinsten an.",
            art: "reihe",
            d: misch(D),
            a: S,
            h: "Zähle zuerst die Stellen: Weniger Stellen heißt kleiner. Bei gleich vielen Stellen vergleichst du von links.",
            l: "Zuerst nach der Zahl der Stellen sortieren, dann von links vergleichen.",
          };
        }
        const zt = z(1, 9);
        const t = z(0, 9);
        const h = z(1, 9);
        const n = zt * 10000 + t * 1000 + h * 100;
        const m = aus([n, n, zt * 10000 + h * 1000 + t * 100, zt * 100000 + t * 1000 + h * 100]);
        const teile = [`${zt} ZT`, t ? `${t} T` : "", `${h} H`].filter(Boolean).join(" + ");
        const links = aus([
          [n, wort(n).replace("tausend", "\u00ADtausend\u00AD")],
          [n, teile],
        ]);
        return vergleich(links, m, "Schreib beide Zahlen zuerst mit Ziffern.", `${links[1]} ist ${de(n)}.`);
      },
    ],
  });

  /* ---------- Vorgänger und Nachfolger ---------- */
  const voll = "Pass auf, wenn ein ganzer Zehner, Hunderter oder Tausender voll wird.";
  const grenze = stufe =>
    // Zahlen, bei denen gern etwas schiefgeht: glatte und solche mit Neunen am Ende
    aus(
      stufe
        ? [() => z(11, 99) * 10 ** z(3, 5), () => z(11, 989) * 10 ** z(2, 4) - 1, () => z(101, 9899) * 100]
        : [
            () => z(1, 9) * 1000,
            () => z(1, 9) * 10000,
            () => z(1, 9) * 1000 - 1,
            () => z(11, 99) * 100,
            () => z(11, 99) * 1000 - 1,
            () => z(101, 999) * 10,
          ],
    )();

  neu("nachbarn", {
    titel: "Vorgänger und Nachfolger",
    stufen: [
      () => {
        const n = grenze(0);
        return {
          f: `Wie heißen die Nachbarn von <b>${de(n)}</b>?`,
          art: "zahlen",
          felder: [
            ["Vorgänger", n - 1],
            ["Nachfolger", n + 1],
          ],
          h: `Der Vorgänger ist um 1 kleiner, der Nachfolger um 1 größer. ${voll}`,
          x: [
            [
              `${n + 1},${n - 1}`,
              "Du hast die beiden vertauscht. Der Vorgänger steht auf dem Zahlenstrahl links, also davor.",
            ],
          ],
          l: `${de(n)} − 1 = ${de(n - 1)} und ${de(n)} + 1 = ${de(n + 1)}.`,
        };
      },
      () => {
        const n = grenze(1);
        const r = aus([-1, 1]); // 1: der Nachfolger ist gegeben
        return {
          f: `Der ${r > 0 ? "Nachfolger" : "Vorgänger"} einer Zahl heißt <b>${de(n + r)}</b>. Wie heißt die Zahl, und wie heißt ihr ${r > 0 ? "Vorgänger" : "Nachfolger"}?`,
          art: "zahlen",
          felder: [
            ["Zahl", n],
            [r > 0 ? "Vorgänger" : "Nachfolger", n - r],
          ],
          h: `Der ${r > 0 ? "Nachfolger steht rechts" : "Vorgänger steht links"} von der Zahl. Geh also einen Schritt nach ${r > 0 ? "links" : "rechts"}. ${voll}`,
          x: [
            [
              `${n + 2 * r},${n + 3 * r}`,
              `Falsche Richtung: Der ${r > 0 ? "Nachfolger ist um 1 größer" : "Vorgänger ist um 1 kleiner"} als die Zahl selbst.`,
            ],
            [`${n + r},${n}`, `${de(n + r)} steht schon in der Aufgabe. Gesucht ist die Zahl daneben.`],
          ],
          l: `Die Zahl ist ${de(n + r)} ${r > 0 ? "−" : "+"} 1 = ${de(n)}. Noch ein Schritt weiter ${r > 0 ? "links" : "rechts"} steht ${de(n - r)}.`,
        };
      },
      () => {
        if (Math.random() < 0.55) {
          const k = z(3, 7);
          const gross = Math.random() < 0.5;
          const r = aus([-1, 1]);
          const n = gross ? 10 ** k - 1 : 10 ** (k - 1);
          const stellig = ["drei", "vier", "fünf", "sechs", "sieben"][k - 3] + "stelligen";
          return {
            f: `Wie heißt der <b>${r > 0 ? "Nachfolger" : "Vorgänger"}</b> der <b>${gross ? "größten" : "kleinsten"} ${stellig}</b> Zahl?`,
            a: n + r,
            h: `Schreib zuerst die ${gross ? "größte" : "kleinste"} Zahl mit ${k} Stellen auf. ${gross ? "Sie besteht nur aus Neunen." : "Sie beginnt mit einer 1."}`,
            x: [
              [
                n,
                `${de(n)} ist die ${gross ? "größte" : "kleinste"} ${stellig.replace(/n$/, "")} Zahl. Gesucht ist ihr ${r > 0 ? "Nachfolger" : "Vorgänger"}.`,
              ],
              [
                n - r,
                `Falsche Richtung. Der ${r > 0 ? "Nachfolger ist um 1 größer" : "Vorgänger ist um 1 kleiner"}.`,
              ],
            ],
            l: `Die ${gross ? "größte" : "kleinste"} ${stellig.replace(/n$/, "")} Zahl ist ${de(n)}. ${de(n)} ${r > 0 ? "+" : "−"} 1 = ${de(n + r)}.`,
          };
        }
        if (Math.random() < 0.5) {
          const n = z(3, 48) * 10 ** z(1, 2);
          return {
            f: `Zähle den Vorgänger und den Nachfolger von <b>${de(n)}</b> zusammen.`,
            a: 2 * n,
            h: `Schreib zuerst beide Nachbarn auf, dann zähle sie zusammen.`,
            x: [[n, `Das ist die Zahl in der Mitte. Gesucht ist die Summe der beiden Nachbarn.`]],
            l: `${de(n - 1)} + ${de(n + 1)} = ${de(2 * n)}. Das ist immer doppelt so viel wie die Zahl in der Mitte.`,
          };
        }
        const n = z(2, 89) * 10 ** z(2, 4);
        const r = aus([-1, 1]);
        const name = r > 0 ? "Nachfolger" : "Vorgänger";
        return {
          f: `Wie heißt der ${name} vom ${name} von <b>${de(n - r)}</b>?`,
          a: n + r,
          h: `Geh zwei Schritte nach ${r > 0 ? "rechts" : "links"}. ${voll}`,
          x: [[n, `Das war erst ein Schritt. Gesucht ist der ${name} davon.`]],
          l: `Der ${name} von ${de(n - r)} ist ${de(n)}. Und der ${name} von ${de(n)} ist ${de(n + r)}.`,
        };
      },
    ],
  });

  /* ---------- Wie viele Zahlen liegen dazwischen? ---------- */
  const zwischen = (a, b, bild) => ({
    f: `Wie viele natürliche Zahlen liegen zwischen <b>${de(a)}</b> und <b>${de(b)}</b>?`,
    ...(bild ? { b: bild } : {}),
    a: b - a - 1,
    h: "Probier es zuerst mit kleinen Zahlen: Zwischen 1 und 5 liegen 2, 3 und 4. Das sind drei, nicht vier.",
    x: [
      [
        b - a,
        `${de(b)} − ${de(a)} = ${de(b - a)}. Da ist eine der beiden Zahlen aus der Aufgabe mitgezählt. Gesucht sind nur die dazwischen.`,
      ],
      [b - a + 1, "Jetzt hast du beide Zahlen aus der Aufgabe mitgezählt. Gesucht sind nur die dazwischen."],
    ],
    l: `${de(b)} − ${de(a)} = ${de(b - a)}, und eine weniger, weil ${de(b)} selbst nicht dazugehört: ${de(b - a - 1)}.`,
  });

  neu("dazwischen", {
    titel: "Wie viele sind es?",
    stufen: [
      () => {
        const a = z(3, 88);
        const b = a + z(4, 10);
        return zwischen(a, b, STRAHL.bild({ von: a - 2, bis: b + 2, klein: 1, gross: 1, zahlen: [a, b] }));
      },
      () => {
        const a = z(112, 6989);
        return zwischen(a, a + aus([z(21, 99), z(101, 899), z(2, 9) * 100]));
      },
      () => {
        const a = z(12, 640);
        const n = z(23, 380);
        const b = a + n - 1;
        const [dinge, ding, letzte, tun] = aus([
          ["Karten", "Karte", "die letzte", "wurden an der Hafenkasse verkauft"],
          ["Lose", "Los", "das letzte", "wurden beim Hafenfest gezogen"],
          ["Kisten", "Kiste", "die letzte", "wurden im Hafen entladen"],
        ]);
        if (Math.random() < 0.5)
          return {
            f: `Die ${dinge} mit den Nummern <b>${de(a)}</b> bis <b>${de(b)}</b> ${tun}. Wie viele sind das?`,
            a: n,
            h: "Probier es mit kleinen Zahlen: Von Nummer 3 bis Nummer 5 sind es 3, 4 und 5. Das sind drei, obwohl 5 − 3 = 2 ist.",
            x: [
              [
                n - 1,
                `${de(b)} − ${de(a)} = ${de(n - 1)}. Hier gehören aber die erste und die letzte Nummer beide dazu.`,
              ],
              [
                n - 2,
                "Das sind nur die Nummern dazwischen. Hier gehören auch die erste und die letzte dazu.",
              ],
            ],
            l: `${de(b)} − ${de(a)} = ${de(n - 1)}, und eine mehr, weil Nummer ${de(a)} selbst auch zählt: ${de(n)}.`,
          };
        return {
          f: `${de(n)} ${dinge} ${tun}. Die Nummern gehen der Reihe nach und fangen bei <b>${de(a)}</b> an. Welche Nummer hat ${letzte} ${ding}?`,
          a: b,
          h: "Probier es mit kleinen Zahlen: Drei Nummern ab der 5 sind 5, 6 und 7.",
          x: [[b + 1, `Fast! Nummer ${de(a)} selbst zählt schon als erste.`]],
          l: `Nach der ersten Nummer kommen noch ${de(n - 1)}: ${de(a)} + ${de(n - 1)} = ${de(b)}.`,
        };
      },
    ],
  });

  /* ---------- Sprünge und Mitte ---------- */
  const springe = (a, w, n, r) => ({
    f: `Du stehst auf dem Zahlenstrahl bei <b>${de(a)}</b> und springst ${wort(n)}mal um ${w} nach ${r > 0 ? "rechts" : "links"}. Wo landest du?`,
    a: a + r * n * w,
    h: `Wie weit springst du insgesamt? Nach ${r > 0 ? "rechts werden die Zahlen größer" : "links werden die Zahlen kleiner"}.`,
    x: [
      [a - r * n * w, "Falsche Richtung! Nach rechts werden die Zahlen größer, nach links kleiner."],
      [a + r * w, `Das war erst ein Sprung. Es sind ${n}.`],
      [n * w, `So weit springst du insgesamt. Du startest aber nicht bei 0, sondern bei ${de(a)}.`],
    ].filter(([v]) => v != a + r * n * w),
    l: `${n} · ${w} = ${n * w}. ${de(a)} ${r > 0 ? "+" : "−"} ${n * w} = ${de(a + r * n * w)}.`,
  });

  neu("mitte", {
    titel: "Sprünge und Mitte",
    stufen: [
      () => springe(z(121, 480), aus([5, 10, 12, 15, 20, 25, 30]), z(2, 4), aus([-1, 1])),
      () => {
        const d = z(6, 48);
        const a = bis(
          () => z(21, 480),
          n => n % 10 != 0 && n != d,
        );
        const b = a + 2 * d;
        return {
          f: `Welche Zahl liegt genau in der Mitte zwischen <b>${de(a)}</b> und <b>${de(b)}</b>?`,
          a: a + d,
          h: `Mach eine Skizze. Wie weit ist es von ${de(a)} bis ${de(b)}? Geh davon die Hälfte.`,
          x: [
            [
              2 * d,
              `${2 * d} ist der Abstand der beiden Zahlen. Geh jetzt von ${de(a)} die Hälfte davon weiter.`,
            ],
            [d, `${d} ist der halbe Abstand. Zähl ihn noch zu ${de(a)} dazu.`],
          ],
          l: `Abstand: ${de(b)} − ${de(a)} = ${2 * d}. Die Hälfte davon ist ${d}. Also ${de(a)} + ${d} = ${de(a + d)}.`,
        };
      },
      () => {
        if (Math.random() < 0.7) {
          const d = aus([20, 30, 45, 60, 75, 120, 150, 250]);
          const m = z(4, 20) * 100;
          return {
            f: `<b>${de(m)}</b> liegt genau in der Mitte zwischen <b>${de(m - d)}</b> und einer anderen Zahl. Wie heißt sie?`,
            a: m + d,
            h: `Die Mitte ist von beiden Zahlen gleich weit weg. Wie weit ist es von ${de(m - d)} bis ${de(m)}?`,
            x: [[d, `${d} ist der Abstand bis zur Mitte. Geh von der Mitte noch einmal so weit.`]],
            l: `Von ${de(m - d)} bis ${de(m)} sind es ${d}. Genauso weit geht es nach rechts: ${de(m)} + ${d} = ${de(m + d)}.`,
          };
        }
        return springe(
          z(41, 89) * 100 + aus([0, 30, 50, 80]),
          aus([250, 350, 500, 750]),
          z(3, 5),
          aus([-1, 1]),
        );
      },
    ],
  });

  /* ---------- Stellenwerttafel ---------- */
  // Kleine Tafel: S sind die Stellen von links nach rechts, W die Einträge
  const tafel = (S, W, klasse = "") =>
    `<table class="ma-tafel ${klasse}"><thead><tr>${S.map(s => `<th scope="col">${STELLEN[s][0]}</th>`).join("")}</tr></thead><tbody><tr>${W.map(w => `<td>${w}</td>`).join("")}</tr></tbody></table>`;
  const abStelle = s => Array.from({ length: s + 1 }, (_, i) => s - i);
  const inTafel = n => {
    const S = abStelle(String(n).length - 1);
    return tafel(
      S,
      S.map(s => ziffer(n, s)),
    );
  };

  neu("stellen", {
    titel: "Stellenwerttafel",
    stufen: [
      () => {
        const n = bis(
          () => z(12345, 98765),
          n => new Set(String(n)).size == 5,
        );
        const s = z(1, 4);
        const c = ziffer(n, s);
        if (Math.random() < 0.5) {
          return {
            f: `Welche Ziffer steht in <b>${de(n)}</b> an der ${auf(s)}stelle?`,
            a: c,
            h: "Zähle von rechts: Einer, Zehner, Hunderter, Tausender, Zehntausender.",
            x: [
              [
                ziffer(n, 4 - s),
                `Du hast von links gezählt. Die Einer stehen ganz rechts, von dort zählst du nach links.`,
              ],
            ],
            l: `${inTafel(n)} An der ${auf(s)}stelle steht die ${c}.`,
          };
        }
        return {
          f: `Wie viel ist die Ziffer ${c} in <b>${de(n)}</b> wert?`,
          a: c * 10 ** s,
          h: `An welcher Stelle steht die ${c}? Zähle von rechts: Einer, Zehner, Hunderter …`,
          x: [[c, `${c} ist die Ziffer. Ihr Wert hängt von der Stelle ab: Sie steht bei den ${den(s)}.`]],
          l: `${inTafel(n)} Die ${c} steht bei den ${den(s)}. Sie ist ${c} · ${de(10 ** s)} = ${de(c * 10 ** s)} wert.`,
        };
      },
      () => {
        const oben = z(4, 6);
        const S = bis(
          () => [oben, ...misch([...Array(oben).keys()]).slice(0, z(1, 2))].sort((a, b) => b - a),
          S => S.length < oben,
        );
        const C = S.map(() => z(1, 9));
        const n = S.reduce((sum, s, i) => sum + C[i] * 10 ** s, 0);
        const ohne = +C.join("");
        return {
          f: `Schreib als Zahl: <b>${S.map((s, i) => `${C[i]}\u00a0${STELLEN[s][0]}`).join(" + ")}</b>`,
          a: n,
          h: `Zeichne eine Stellenwerttafel bis ${STELLEN[oben][0]} und trag die Ziffern ein. Was kommt in die leeren Felder?`,
          x: [
            [ohne, "Du hast die leeren Stellen weggelassen. In jede leere Stelle gehört eine 0."],
            [
              w => String(w).length != oben + 1 && quer(w) == quer(n),
              `Zähle die Stellen: Von ${STELLEN[oben][0]} bis E sind es ${oben + 1}.`,
            ],
          ],
          l: `${inTafel(n)} In die leeren Stellen kommt eine 0: ${de(n)}`,
        };
      },
      () => {
        const s = z(1, 2);
        const viel = z(11, 19);
        const oben = z(2, 7);
        const unten = z(1, 9);
        const n = oben * 1000 + viel * 10 ** s + unten;
        const teile = [
          [oben, 3],
          [viel, s],
          [unten, 0],
        ];
        return {
          f: `${ham} hat nicht fertig gepackt: <b>${teile.map(([c, s]) => `${c}\u00a0${STELLEN[s][0]}`).join(" + ")}</b>. Welche Zahl ist das?`,
          a: n,
          h: `${viel} ${auf(s)} passen nicht an eine Stelle. Zehn ${auf(s)} ergeben einen ${auf(s + 1)}.`,
          x: [
            [
              +`${oben}${viel}${unten}`,
              `An jede Stelle passt nur eine Ziffer. Pack zuerst zehn ${auf(s)} zu einem ${auf(s + 1)} zusammen.`,
            ],
            [
              +`${oben}${s == 1 ? "0" : ""}${viel}${s == 2 ? "0" : ""}${unten}`,
              `An jede Stelle passt nur eine Ziffer. Pack zuerst zehn ${auf(s)} zu einem ${auf(s + 1)} zusammen.`,
            ],
          ],
          l: `${viel} ${STELLEN[s][0]} = 1 ${STELLEN[s + 1][0]} + ${viel - 10} ${STELLEN[s][0]}. Zusammen: ${inTafel(n)} Das ist ${de(n)}.`,
        };
      },
    ],
  });

  /* ---------- Zahlen in Worten ---------- */
  const weich = n => wort(n).replace(/(tausend|hundert|und)(?=[a-zäöüß])/g, "$1\u00AD");
  const dreh = n => {
    // typischer Fehler: siebenundvierzig als 74
    const t = Math.floor(n / 1000) % 100;
    const u = n % 100;
    const V = [];
    if (t > 20 && t % 10 && t % 11) V.push(n - t * 1000 + ((t % 10) * 10 + Math.floor(t / 10)) * 1000);
    if (u > 20 && u % 10 && u % 11) V.push(n - u + (u % 10) * 10 + Math.floor(u / 10));
    if (V.length == 2) V.push(V[0] + V[1] - n);
    return V;
  };
  const drehTipp =
    "Achtung, Zahlendreher! Bei „siebenundvierzig“ hörst du zuerst die 7, geschrieben wird zuerst die 4.";

  // 13 000 002 in Päckchen: 13 Millionen | 000 Tausend | 002
  const pakete = n => {
    const P = de(n).split("\u00a0");
    const NAMEN = ["", " Tausend", " Millionen", " Milliarden", " Billionen"];
    return P.map((p, i) => p + NAMEN[P.length - 1 - i]).join(" | ");
  };

  const diktat = n => ({
    f: `Schreib mit Ziffern: <b class="ma-wort">${weich(n)}</b>`,
    a: n,
    h:
      n >= 1e6
        ? "Schreib zuerst auf, wie viele Millionen und Milliarden es sind. Danach kommen immer Dreierpäckchen mit genau drei Ziffern."
        : "Schreib zuerst, was vor dem Wort „tausend“ steht. Danach kommen genau drei Ziffern.",
    x: [
      ...dreh(n).map(v => [v, drehTipp]),
      [
        w => String(w).length < String(n).length,
        `Da fehlen Nullen. Hinter ${n >= 1e6 ? "jedem Wort wie „Millionen“ oder „tausend“" : "„tausend“"} müssen genau drei Ziffern kommen.`,
      ],
      [
        w => String(w).length > String(n).length,
        "Das sind zu viele Stellen. Jedes Päckchen hat genau drei Ziffern.",
      ],
    ],
    l: `In Dreierpäckchen: ${pakete(n)}. Zusammen: <b>${de(n)}</b>`,
  });

  neu("worte", {
    titel: "Zahlen in Worten",
    stufen: [
      () => diktat(z(21, 99) * 1000 + aus([z(1, 9), z(21, 99), z(101, 989), z(2, 9) * 100])),
      () => {
        const mrd = Math.random() < 0.35 ? z(2, 60) : 0;
        const mio = mrd ? aus([0, z(2, 90)]) : z(2, 90);
        const rest = aus([z(1, 9), z(11, 99) * 1000, z(2, 90) * 1000 + z(1, 99), z(2, 9) * 100]);
        return diktat(mrd * 1e9 + mio * 1e6 + rest);
      },
      () => {
        if (Math.random() < 0.35) {
          const [name, s] = aus([
            ["Million", 6],
            ["Milliarde", 9],
            ["Billion", 12],
          ]);
          const k = aus([1, 10, 100]);
          const st = s + String(k).length;
          const f = k == 1 ? `eine ${name}` : `${wort(k)} ${name.replace(/e$/, "")}en`;
          return {
            f: `Wie viele <b>Nullen</b> hat die Zahl <b>${f}</b>?`,
            a: st - 1,
            h: "Eine Million hat 6 Nullen. Bei jedem neuen Namen kommen drei dazu: Million, Milliarde, Billion.",
            x: [[s, `${s} Nullen hat eine ${name}. Hier sind es ${k}.`]].filter(() => k > 1),
            l: `Eine ${name} hat ${s} Nullen.${k > 1 ? ` ${de(k)} davon sind ${st - 1 - s} Nullen mehr, also ${st - 1}.` : ""} Geschrieben: ${de(k * 10 ** s)}`,
          };
        }
        const a = z(2, 9);
        const b = z(21, 89);
        const c = z(2, 9);
        const n = a * 1e6 + b * 1000 + c;
        return {
          f: `Wie liest man <b>${de(n)}</b>?`,
          ...wahl(weich(n), [
            weich(a * 1e6 + b * 100 + c),
            weich(a * 1e6 + b * 1000 + c * 10),
            weich(a * 1e9 + b * 1e6 + c),
          ]),
          h: "Teile die Zahl von rechts in Dreierpäckchen: Ganz rechts steht, was ohne Namen gelesen wird, dann kommen die Tausender, dann die Millionen.",
          l: `${a} Millionen | ${b} Tausend | ${String(c).padStart(3, "0")}: ${weich(n)}`,
        };
      },
    ],
  });

  /* ---------- An einer Stelle verändern ---------- */
  const punkte = n => `<span class="ma-punkte">${Array.from({ length: n }, () => "<i></i>").join("")}</span>`;

  neu("veraendern", {
    titel: "Größer und kleiner machen",
    stufen: [
      () => {
        const n = z(2111, 8888);
        const s = z(1, 3);
        const r = ziffer(n, s) == 9 ? -1 : ziffer(n, s) == 0 ? 1 : aus([1, -1]);
        return {
          f: `Mach <b>${de(n)}</b> um einen ${auf(s)} ${r > 0 ? "größer" : "kleiner"}.`,
          a: n + r * 10 ** s,
          h: `Nur die Ziffer an der ${auf(s)}stelle ändert sich.`,
          x: [
            [n - r * 10 ** s, `Falsche Richtung. Die Zahl soll ${r > 0 ? "größer" : "kleiner"} werden.`],
            [
              w => [1, 10, 100, 1000].some(d => w == n + r * d),
              `Das war eine andere Stelle. Ein ${auf(s)} ist ${de(10 ** s)}.`,
            ],
          ],
          l: `Ein ${auf(s)} ist ${de(10 ** s)}: ${de(n)} ${r > 0 ? "+" : "−"} ${de(10 ** s)} = ${de(n + r * 10 ** s)}.`,
        };
      },
      () => {
        const s = z(1, 3);
        const k = z(2, 6);
        const r = aus([1, -1]);
        // Die Stelle läuft über: 9 und 3 dazu oder 2 und 5 weg
        const n = bis(
          () => z(21, 89) * 1000 + z(0, 9) * 100 + z(0, 9) * 10,
          n => {
            const c = ziffer(n, s);
            return r > 0 ? c + k > 9 : c - k < 0;
          },
        );
        const m = n + r * k * 10 ** s;
        return {
          f: `Mach <b>${de(n)}</b> um ${k} ${auf(s)} ${r > 0 ? "größer" : "kleiner"}.`,
          a: m,
          h:
            r > 0
              ? `An der ${auf(s)}stelle wird es zu viel. Zehn ${auf(s)} ergeben einen ${auf(s + 1)}.`
              : `An der ${auf(s)}stelle sind nicht genug da. Wechsle einen ${auf(s + 1)} in zehn ${auf(s)}.`,
          x: [
            [
              n + r * k * 10 ** s - r * 10 ** (s + 1),
              `Fast! Der ${auf(s + 1)}, der ${r > 0 ? "dazukommt" : "gewechselt wird"}, fehlt noch in deiner Rechnung.`,
            ],
            [n - r * k * 10 ** s, `Falsche Richtung. Die Zahl soll ${r > 0 ? "größer" : "kleiner"} werden.`],
          ],
          l: `${k} ${auf(s)} sind ${de(k * 10 ** s)}: ${de(n)} ${r > 0 ? "+" : "−"} ${de(k * 10 ** s)} = ${de(m)}.`,
        };
      },
      () => {
        const C = [z(1, 4), z(1, 4), z(1, 4), z(1, 4), z(1, 4)]; // ZT bis E
        const [von, nach] = misch([0, 1, 2, 3, 4]).slice(0, 2);
        const wert = L => +L.join("");
        const n = wert(C);
        const D = [...C];
        D[von]--;
        D[nach]++;
        const m = wert(D);
        const S = [4, 3, 2, 1, 0];
        const a = 10 ** S[von];
        const b = 10 ** S[nach];
        return {
          f: `Ein Plättchen wandert von der ${auf(S[von])}- zur ${auf(S[nach])}stelle. Wie heißt die neue Zahl?`,
          b: tafel(S, C.map(punkte), "plaettchen"),
          a: m,
          h: `Zähle zuerst die Plättchen: Die alte Zahl heißt ${de(n)}. Bei ${STELLEN[S[von]][0]} wird es ein Plättchen weniger, bei ${STELLEN[S[nach]][0]} eins mehr.`,
          x: [
            [n, "Das ist die alte Zahl. Jetzt muss noch ein Plättchen umziehen."],
            [
              n - a,
              `Das Plättchen ist weg, aber noch nicht angekommen. Bei ${STELLEN[S[nach]][0]} kommt eins dazu.`,
            ],
          ],
          l: `Alte Zahl: ${de(n)}. Ein ${auf(S[von])} weniger, ein ${auf(S[nach])} mehr: ${de(n)} − ${de(a)} + ${de(b)} = ${de(m)}.`,
        };
      },
    ],
  });

  /* ---------- Zahlenrätsel ---------- */
  const sortiert = (D, kleinste) => {
    const S = [...D].sort((a, b) => a - b);
    if (!kleinste) return +S.reverse().join("");
    const i = S.findIndex(c => c > 0);
    return +[S[i], ...S.slice(0, i), ...S.slice(i + 1)].join("");
  };

  neu("raetsel", {
    titel: "Zahlenrätsel",
    stufen: [
      () => {
        const D = misch([0, ...misch([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3)]);
        const k = Math.random() < 0.6;
        const a = sortiert(D, k);
        const S = [...D].sort((a, b) => a - b);
        return {
          f: `Welche ist die <b>${k ? "kleinste" : "größte"}</b> vierstellige Zahl, die du mit diesen Karten legen kannst?`,
          b: `<div class="ma-karten">${D.map(c => `<span>${c}</span>`).join("")}</div>`,
          a,
          h: k
            ? "Die kleinste Ziffer gehört nach vorn. Aber mit 0 darf eine Zahl nicht anfangen."
            : "Die größte Ziffer gehört nach vorn, dann die zweitgrößte.",
          x: [
            [
              +S.join(""),
              k
                ? "Eine Zahl beginnt nicht mit 0, sonst wäre sie nur dreistellig. Nimm vorn die kleinste Ziffer, die nicht 0 ist."
                : "Das wäre fast die kleinste Zahl. Gesucht ist die größte.",
            ],
            [
              w => [...String(w)].sort().join("") != [...D].sort().join(""),
              "Benutze jede Karte genau einmal.",
            ],
          ],
          l: k
            ? `Vorn steht die kleinste Ziffer, die nicht 0 ist, dann kommen die anderen der Größe nach: ${de(a)}.`
            : `Die Ziffern der Größe nach, die größte zuerst: ${de(a)}.`,
        };
      },
      () => {
        if (Math.random() < 0.5) {
          const n = z(1203, 98765);
          return {
            f: `Wie groß ist die <b>Quersumme</b> von <b>${de(n)}</b>?`,
            a: quer(n),
            h: "Die Quersumme ist die Summe aller Ziffern.",
            l: `${[...String(n)].join(" + ")} = ${quer(n)}`,
          };
        }
        const q = z(5, 20);
        const kl = z(0, 1);
        const a = kl
          ? Array.from({ length: 900 }, (_, i) => 100 + i).find(n => quer(n) == q)
          : Array.from({ length: 900 }, (_, i) => 999 - i).find(n => quer(n) == q);
        return {
          f: `Welche ist die <b>${kl ? "kleinste" : "größte"}</b> dreistellige Zahl mit der Quersumme ${q}?`,
          a,
          h: kl
            ? "Die Ziffer bei den Hundertern soll so klein wie möglich sein, die bei den Einern so groß wie möglich."
            : "Die Ziffer bei den Hundertern soll so groß wie möglich sein, dann die bei den Zehnern.",
          x: [
            [w => quer(w) != q, `Rechne nach: Die Ziffern müssen zusammen ${q} ergeben.`],
            [
              w => quer(w) == q,
              `Die Quersumme stimmt schon. Es gibt aber noch eine ${kl ? "kleinere" : "größere"} dreistellige Zahl.`,
            ],
          ],
          l: `${[...String(a)].join(" + ")} = ${q}, und die Ziffern vorn sind so ${kl ? "klein" : "groß"} wie möglich: ${a}.`,
        };
      },
      steckbrief,
    ],
  });

  // Steckbrief einer vierstelligen Zahl. Die Hinweise kommen dazu, bis nur noch eine Zahl übrig ist.
  function steckbrief() {
    const ALLE = Array.from({ length: 9000 }, (_, i) => 1000 + i);
    const Z = n => [Math.floor(n / 1000), ziffer(n, 2), ziffer(n, 1), ziffer(n, 0)];
    for (;;) {
      const n = z(1000, 9999);
      const [t, h, zz, e] = Z(n);
      const H = misch([
        [`Meine Quersumme ist ${quer(n)}.`, m => quer(m) == quer(n)],
        [n % 2 ? "Ich bin ungerade." : "Ich bin gerade.", m => m % 2 == n % 2],
        ...(h && t == 2 * h
          ? [
              [
                "Meine Tausenderziffer ist doppelt so groß wie meine Hunderterziffer.",
                m => Z(m)[0] == 2 * Z(m)[1],
              ],
            ]
          : []),
        ...(e && zz == 2 * e
          ? [["Meine Zehnerziffer ist doppelt so groß wie meine Einerziffer.", m => Z(m)[2] == 2 * Z(m)[3]]]
          : []),
        ...(t == e ? [["Vorn und hinten habe ich dieselbe Ziffer.", m => Z(m)[0] == Z(m)[3]]] : []),
        ...(h == zz ? [["In der Mitte stehen zwei gleiche Ziffern.", m => Z(m)[1] == Z(m)[2]]] : []),
        ...(h == 0 ? [["Ich habe keine Hunderter.", m => Z(m)[1] == 0]] : []),
        ...(t > 1
          ? [
              [
                `Ich bin größer als ${de(t * 1000 - 1)} und kleiner als ${de((t + 1) * 1000)}.`,
                m => Z(m)[0] == t,
              ],
            ]
          : []),
        [
          `Meine Einerziffer ist um ${Math.abs(e - zz)} ${e > zz ? "größer" : "kleiner"} als meine Zehnerziffer.`,
          m => Z(m)[3] - Z(m)[2] == e - zz,
        ],
      ]).filter(([s]) => !/um 0 /.test(s));
      const nimm = [];
      let rest = ALLE;
      for (const x of H) {
        const R = rest.filter(x[1]);
        if (R.length < rest.length) {
          nimm.push(x);
          rest = R;
        }
        if (rest.length == 1 || nimm.length == 4) break;
      }
      if (rest.length == 1 && nimm.length >= 3) {
        return {
          f: `Wer bin ich? <span class="ma-brief">Ich bin vierstellig. ${nimm.map(x => x[0]).join(" ")}</span>`,
          a: n,
          h: "Fang mit dem Hinweis an, der am wenigsten übrig lässt. Schreib dir auf, was für jede Stelle noch möglich ist.",
          x: nimm.map(x => [w => !x[1](w), `Prüf deine Zahl an diesem Hinweis: „${x[0]}“`]),
          l: `Nur ${de(n)} passt zu allen Hinweisen.`,
        };
      }
    }
  }

  /* ---------- Runden ---------- */
  const nachbarn = (n, s) => {
    const u = Math.floor(n / 10 ** s) * 10 ** s;
    return [u, u + 10 ** s];
  };
  const rundTipp = (n, s) =>
    `Gerundet wird auf ${auf(s)}. Rechts davon steht eine ${ziffer(n, s - 1)}. Musst du auf- oder abrunden?`;
  const rundWeg = (n, s) => {
    const c = ziffer(n, s - 1);
    return `Rechts von den ${den(s)} steht eine ${c}, also ${c < 5 ? "abrunden" : "aufrunden"}: ${de(n)} ≈ ${de(runde(n, s))}.`;
  };
  const rundFehler = (n, s) => {
    const r = runde(n, s);
    const [u, o] = nachbarn(n, s);
    const c = ziffer(n, s - 1);
    const X = [
      [
        r == u ? o : u,
        c < 5
          ? `Rechts daneben steht eine ${c}. Bei 0, 1, 2, 3, 4 wird abgerundet.`
          : `Rechts daneben steht eine ${c}. Bei 5, 6, 7, 8, 9 wird aufgerundet.`,
      ],
      [r / 10 ** s, `Alle Stellen rechts davon werden zu Nullen, sie fallen nicht weg.`],
      [r + (n % 10 ** s), `Alle Stellen rechts von den ${den(s)} müssen Nullen werden.`],
    ];
    for (let t = 1; t < String(n).length; t++) {
      if (t != s && runde(n, t) != r)
        X.push([runde(n, t), `Du hast auf ${auf(t)} gerundet. Gefragt sind die ${auf(s)}.`]);
    }
    return X;
  };

  neu("runden", {
    titel: "Runden",
    stufen: [
      () => {
        const s = z(1, 2);
        const n = bis(
          () => (s == 1 ? z(112, 989) : z(1120, 9879)),
          n => n % 10 ** s != 0,
        );
        const [u, o] = nachbarn(n, s);
        return {
          f: `Runde <b>${de(n)}</b> auf ${auf(s)}.`,
          b: STRAHL.bild({
            von: u,
            bis: o,
            klein: 10 ** (s - 1),
            gross: 10 ** s,
            zahlen: [u, o],
            marken: [[n, de(n)]],
          }),
          a: runde(n, s),
          h: `Welcher Nachbar liegt näher: ${de(u)} oder ${de(o)}? Oder schau auf die Ziffer rechts daneben: Das ist die ${ziffer(n, s - 1)}.`,
          x: rundFehler(n, s),
          l: rundWeg(n, s),
        };
      },
      () => {
        const s = z(2, 5);
        const n = bis(
          () =>
            Math.random() < 0.4
              ? // Stolperstelle: eine oder zwei Neunen, dann wird aufgerundet
                z(11, 89) * 10 ** (s + 1) + 9 * 10 ** s + z(5, 9) * 10 ** (s - 1) + z(1, 10 ** (s - 1) - 1)
              : z(10 ** (s + 1), 10 ** (s + 2) - 1),
          n => n % 10 ** s != 0 && n < 1e7,
        );
        return {
          f: `Runde <b>${de(n)}</b> auf ${auf(s)}.`,
          a: runde(n, s),
          h: rundTipp(n, s),
          x: rundFehler(n, s),
          l: rundWeg(n, s),
        };
      },
      () => {
        const n = bis(
          () => z(1e6, 99999999),
          n => [3, 4, 5, 6].some(s => ziffer(n, s) == 9) && n % 1000 > 99,
        );
        const S = misch([2, 3, 4, 5, 6])
          .slice(0, 3)
          .sort((a, b) => b - a);
        return {
          f: `Runde <b>${de(n)}</b> dreimal. Fang immer bei der genauen Zahl an.`,
          art: "zahlen",
          felder: S.map(s => [`auf ${auf(s)}`, runde(n, s)]),
          h: "Unterstreiche die Stelle, auf die du rundest. Die Ziffer rechts daneben entscheidet.",
          l: S.map(s => `auf ${auf(s)}: ${de(runde(n, s))}`).join(", ") + ".",
        };
      },
    ],
  });

  /* ---------- Richtig gerundet? ---------- */
  neu("rund-pruefen", {
    titel: "Fehler finden",
    stufen: [
      () => {
        const s = z(1, 3);
        const n = bis(
          () => z(1111, 9888),
          n => n % 10 ** s != 0,
        );
        const r = runde(n, s);
        const [u, o] = nachbarn(n, s);
        const gut = Math.random() < 0.5;
        const m = gut ? r : r == u ? o : u;
        return {
          f: `${ham} rundet auf ${auf(s)}: <b>${de(n)} ≈ ${de(m)}</b>. Stimmt das?`,
          w: ["Ja, stimmt", "Nein, falsch"],
          a: gut ? 0 : 1,
          h: rundTipp(n, s),
          l: rundWeg(n, s),
          g: rundWeg(n, s),
        };
      },
      () => {
        const s = z(1, 4);
        const n = bis(
          () => z(21111, 98888),
          n => new Set([1, 2, 3, 4].map(t => runde(n, t))).size == 4 && ziffer(runde(n, s), s) != 0,
        );
        return {
          f: `Auf welche Stelle wurde gerundet? <b>${de(n)} ≈ ${de(runde(n, s))}</b>`,
          w: [1, 2, 3, 4].map(auf),
          a: s - 1,
          h: "Wo fangen die Nullen an? Die letzte Ziffer davor verrät dir die Stelle.",
          l: `Ab den ${den(s - 1)} stehen nur noch Nullen, also wurde auf ${auf(s)} gerundet.`,
        };
      },
      () => {
        const s = z(2, 4);
        const fehler = z(0, 3);
        const n = bis(
          () => z(10 ** s * 12, 10 ** s * 98),
          n => {
            const c = ziffer(n, s - 1);
            const passt = [c > 5, c > 0 && c < 4, c > 0, c > 0 && c < 9][fehler];
            return passt && ziffer(n, s) % 9 && n % 10 ** (s - 1) > 0;
          },
        );
        const [u, o] = nachbarn(n, s);
        const r = runde(n, s);
        const m = [u, o, r + (n % 10 ** (s - 1)), runde(n, s - 1)][fehler];
        const W = [
          "Er hat abgerundet statt aufgerundet.",
          "Er hat aufgerundet statt abgerundet.",
          "Er hat die letzten Ziffern stehen lassen.",
          `Er hat auf ${auf(s - 1)} gerundet.`,
        ];
        return {
          f: `${ham} soll <b>${de(n)}</b> auf ${auf(s)} runden und schreibt <b>${de(m)}</b>. Was ist schiefgegangen?`,
          w: W,
          a: fehler,
          h: `Runde zuerst selbst. ${rundTipp(n, s)}`,
          l: `Richtig wäre ${de(r)}. ${W[fehler]}`,
          g: `Richtig wäre ${de(r)}.`,
        };
      },
    ],
  });

  /* ---------- Rückwärts ---------- */
  neu("rund-rueckwaerts", {
    titel: "Rückwärts denken",
    stufen: [
      () => {
        const s = z(1, 2);
        const e = 10 ** s;
        const r = z(3, 97) * e;
        const drin = misch([r - e / 2, r + e / 2 - 1, r - z(1, e / 2 - 1), r + z(1, e / 2 - 2)]).slice(0, 3);
        const raus = misch([r + e / 2, r - e / 2 - 1, r + z(e / 2 + 1, e), r - z(e / 2 + 2, e)]).slice(0, 3);
        const w = [...new Set([...drin, ...raus])].sort((a, b) => a - b);
        return {
          f: `Welche Zahlen ergeben auf ${auf(s)} gerundet <b>${de(r)}</b>? Tippe alle an.`,
          art: "mehrfach",
          w: w.map(de),
          a: w.map((n, i) => (runde(n, s) == r ? i : -1)).filter(i => i >= 0),
          h: `Runde jede Zahl für sich auf ${auf(s)}. Kommt ${de(r)} heraus?`,
          l: `Alle Zahlen von ${de(r - e / 2)} bis ${de(r + e / 2 - 1)} werden zu ${de(r)}.`,
        };
      },
      () => {
        const s = z(1, 3);
        const e = 10 ** s;
        const r = z(4, 96) * e;
        const kl = Math.random() < 0.5;
        const a = kl ? r - e / 2 : r + e / 2 - 1;
        return {
          f: `Auf ${auf(s)} gerundet ist es <b>${de(r)}</b>. Welche ist die <b>${kl ? "kleinste" : "größte"}</b> Zahl, die es gewesen sein kann?`,
          a,
          h: kl
            ? `Ab welcher Zahl wird auf ${de(r)} aufgerundet? Denk an die Mitte zwischen ${de(r - e)} und ${de(r)}.`
            : `Bis zu welcher Zahl wird auf ${de(r)} abgerundet? Ab der Mitte zwischen ${de(r)} und ${de(r + e)} geht es schon nach oben.`,
          x: [
            [
              r + e / 2,
              `Knapp vorbei: ${de(r + e / 2)} liegt genau in der Mitte und wird aufgerundet, auf ${de(r + e)}.`,
            ],
            [r - e / 2 - 1, `Knapp vorbei: ${de(r - e / 2 - 1)} wird noch abgerundet, auf ${de(r - e)}.`],
            [
              kl ? r + e / 2 - 1 : r - e / 2,
              `Das ist die ${kl ? "größte" : "kleinste"}. Gesucht ist die ${kl ? "kleinste" : "größte"}.`,
            ],
            [
              w => runde(w, s) == r,
              `Diese Zahl passt, aber es gibt noch eine ${kl ? "kleinere" : "größere"}.`,
            ],
          ],
          l: `Von ${de(r - e / 2)} bis ${de(r + e / 2 - 1)} ergibt jede Zahl gerundet ${de(r)}. Die ${kl ? "kleinste" : "größte"} ist ${de(a)}.`,
        };
      },
      () => {
        const s = z(2, 4);
        const e = 10 ** s;
        const r = aus([z(1, 9) * 10 * e, z(12, 98) * e]);
        if (Math.random() < 0.3) {
          return {
            f: `Auf ${auf(s)} gerundet ist es <b>${de(r)}</b>. Wie viele verschiedene Zahlen kommen dafür infrage?`,
            a: e,
            h: `Suche zuerst die kleinste und die größte Zahl, die gerundet ${de(r)} ergibt. Zähle dann beide mit.`,
            x: [
              [
                e - 1,
                "Fast! Zählst du von der kleinsten bis zur größten, gehört die kleinste auch dazu. Von 3 bis 5 sind es ja auch drei Zahlen.",
              ],
            ],
            l: `Von ${de(r - e / 2)} bis ${de(r + e / 2 - 1)} sind es genau ${de(e)} Zahlen.`,
          };
        }
        return {
          f: `Auf ${auf(s)} gerundet waren es <b>${de(r)}</b> Besucher. Wie viele können es gewesen sein?`,
          art: "zahlen",
          felder: [
            ["mindestens", r - e / 2],
            ["höchstens", r + e / 2 - 1],
          ],
          h: `Die Grenzen liegen in der Mitte: zwischen ${de(r - e)} und ${de(r)} und zwischen ${de(r)} und ${de(r + e)}.`,
          x: [
            [
              `${r - e / 2},${r + e / 2}`,
              `${de(r + e / 2)} liegt genau in der Mitte und wird schon aufgerundet. Die größte Zahl ist um 1 kleiner.`,
            ],
          ],
          l: `Mindestens ${de(r - e / 2)}, höchstens ${de(r + e / 2 - 1)}. ${de(r + e / 2)} würde schon aufgerundet.`,
        };
      },
    ],
  });

  /* ---------- Wann ist Runden sinnvoll? ---------- */
  const RUND = [
    [
      "die Zuschauer im Stadion, für einen Zeitungsbericht",
      "Beim Lesen reicht eine Vorstellung, ob es 8000 oder 60 000 waren.",
    ],
    [
      "die Entfernung von der Erde zum Mond, für ein Plakat",
      "Der Abstand ändert sich ständig, eine runde Zahl merkt man sich leichter.",
    ],
    [
      "die Einwohner von Bayern, für ein Referat",
      "Jeden Tag ziehen Leute um. Gerundet stimmt es auch morgen noch.",
    ],
    [
      "die Kraniche in einem Schwarm, für die Abendnachrichten",
      "Niemand muss es auf einen Vogel genau wissen.",
    ],
    ["die Länge der Donau, für ein Quiz", "Auf einen Meter genau kann man einen Fluss gar nicht messen."],
    ["die Muscheln am Strand von Strahlsund, für eine Postkarte", "So genau hat sie niemand gezählt."],
    [
      "die Schritte auf deinem Schulweg, wenn dich jemand fragt",
      "Ungefähr reicht, morgen sind es wieder ein paar mehr oder weniger.",
    ],
  ];
  const GENAU = [
    ["eine Telefonnummer", "Schon mit einer falschen Ziffer erreichst du jemand anderen."],
    ["der PIN-Code für ein Handy", "Bei einem Code muss jede Ziffer stimmen."],
    ["der Kontostand deiner Klassenkasse", "Bei Geld zählt jeder Cent, sonst fehlt am Ende etwas."],
    ["die Kinder nach dem Wandertag, bevor der Bus abfährt", "Hier darf kein einziges Kind fehlen."],
    ["die Hausnummer auf einem Paket", "Gerundet landet das Paket beim falschen Haus."],
    ["die Menge eines Medikaments", "Zu viel oder zu wenig kann gefährlich sein."],
    ["deine Schuhgröße beim Bestellen", "In 40 statt 37 läufst du nicht weit."],
  ];

  neu("rund-sinn", {
    titel: "Runden oder genau?",
    stufen: [
      () => {
        const g = Math.random() < 0.5;
        const [was, warum] = aus(g ? GENAU : RUND);
        return {
          f: `${was[0].toUpperCase() + was.slice(1)}: Darf man runden?`,
          w: ["Ja, rund reicht", "Nein, hier zählt es genau"],
          a: g ? 1 : 0,
          h: "Überleg dir, was passiert, wenn die Zahl ein bisschen danebenliegt.",
          l: warum,
          g: warum,
        };
      },
      () => {
        const A = aus([
          () => {
            const n = z(21, 69) * 1000 + z(111, 489);
            return [
              `Im Stadion waren <b>${de(n)}</b> Zuschauer. Welche Zahl passt in eine Schlagzeile?`,
              `rund ${de(runde(n, 3))}`,
              [`rund ${de(runde(n, 1))}`, `rund ${de(runde(n, 5) || 100000)}`],
              `Auf Tausender gerundet kann man es sich gut vorstellen. ${de(runde(n, 1))} ist fast so krumm wie vorher, ${de(runde(n, 5) || 100000)} ist viel zu grob.`,
            ];
          },
          () => {
            const n = z(12, 38) * 100 + z(11, 48);
            return [
              `Ein Radweg ist <b>${de(n)}</b> km lang. Was sagst du einem Freund?`,
              `ungefähr ${de(runde(n, 2))} km`,
              [`ungefähr ${de(runde(n, 4) || 10000)} km`, `ungefähr ${de(n)} km`],
              `Auf Hunderter gerundet kann man es sich merken. „Ungefähr ${de(n)}“ passt nicht zusammen, das ist ja die genaue Zahl.`,
            ];
          },
          () => {
            const n = z(3, 8) * 1e6 + z(111111, 449999);
            return [
              `Eine Stadt hat <b>${de(n)}</b> Einwohner. Welche Zahl passt in ein Referat?`,
              `etwa ${de(runde(n, 5))}`,
              [`etwa ${de(runde(n, 1))}`, `etwa ${de(runde(n, 7) || 1e7)}`],
              "Auf Hunderttausender gerundet kann man die Stadt gut mit anderen vergleichen.",
            ];
          },
        ])();
        return {
          f: A[0],
          ...wahl(A[1], A[2]),
          h: "Gut gerundet ist eine Zahl, die man sich leicht merkt und die trotzdem noch fast stimmt.",
          l: A[3],
          g: A[3],
        };
      },
      () => {
        const s = z(2, 3);
        const e = 10 ** s;
        const r = z(3, 48) * e;
        const gut = Math.random() < 0.5;
        const n = gut ? z(r - e / 2, r + e / 2 - 1) : aus([r + e / 2 + z(0, e / 5), r - e / 2 - z(1, e / 5)]);
        return {
          f: `In der Zeitung steht: „Rund ${de(r)} Gäste beim Hafenfest“, gerundet auf ${auf(s)}. Gezählt wurden <b>${de(n)}</b>. Kann das stimmen?`,
          w: ["Ja, das passt", "Nein, das passt nicht"],
          a: gut ? 0 : 1,
          h: `Runde ${de(n)} selbst auf ${auf(s)}.`,
          l: rundWeg(n, s).replace(/^Rechts/, `Auf ${auf(s)} gerundet: Rechts`),
          g: rundWeg(n, s),
        };
      },
    ],
  });
}

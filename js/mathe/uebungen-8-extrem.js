/* Übungen für Klasse 8 II/III, „Terme und Gleichungen“, zweiter Teil: Extremwerte quadratischer Terme.
   Das Feld extrem steht in gleichung-felder.js, die Zeichnungen macht wertetabelle.js. Nachgerechnet wird alles in
   tests/mathe-terme.js. */
{
  const { z, aus, misch, bis } = MZ;
  const { neu } = TRAINING;
  const { einfach, reihe } = TERM;
  const { tabelle, pfeile, de } = WERTE;
  const gross = s => `<p class="mt-gross">${TERM.html(s)}</p>`;
  const weg = (...L) =>
    `<span class="mt-weg">${L.map((s, i) => (i ? "= " : "") + TERM.html(s)).join("<br>")}</span>`;
  const nn = (a, b) =>
    bis(
      () => z(a, b),
      n => n,
    );
  const betrag = n => de(Math.abs(n));
  const vz = n => (n < 0 ? "−" : "+");
  // a(x − m)² + n, so wie man es schreibt: −2(x + 3)² − 4
  const scheitel = (a, m, n, x = "x") =>
    `${a == 1 ? "" : a == -1 ? "−" : de(a)}${m ? `(${x} ${vz(-m)} ${betrag(m)})²` : `${x}²`}${n ? ` ${vz(n)} ${betrag(n)}` : ""}`;
  // „Tmax = 5 für x = 4“
  const satz = ([wie, T, x], name = "T") => `${name}<sub>${wie}</sub> = ${de(T)} für x = ${de(x)}`;
  const antwort = (a, m, n) => [a < 0 ? "max" : "min", n, m];
  const WIE = { max: "größten", min: "kleinsten" };

  /* ---------- 3.11 Ablesen aus Bild und Tabelle ---------- */
  neu("t8-tabelle", {
    titel: "Extremwert ablesen",
    stufen: [
      () => {
        const [a, m, n] = bis(
          () => [aus([1, -1, 1, -1, 0.5, -0.5]), z(-2, 4), z(-3, 6)],
          ([a, m, n]) => (a > 0 ? n <= 3 : n >= 1),
        );
        const f = x => a * (x - m) ** 2 + n;
        const X = [-3, -2, -1, 0, 1, 2, 3].map(i => m + i * 1);
        const S = X.filter(x => Math.abs(f(x)) <= 7.5);
        const e = antwort(a, m, n);
        return {
          f: "Lies den Extremwert ab.",
          b: pfeile(S, S.map(f), { breite: 310, hoehe: 290 }),
          art: "extrem",
          a: e,
          h: `Welcher Pfeil zeigt zum ${WIE[e[0]]} Wert? Lies dort x ab und die Höhe der Spitze.`,
          l: `Der ${WIE[e[0]].replace(/n$/, "")} Wert ist ${de(n)}, und zwar bei x = ${de(m)}: ${satz(e)}`,
        };
      },
      () => {
        const [a, m, n] = [aus([1, -1, 2, -2, 0.5, -0.5]), z(-4, 5), z(-9, 9)];
        const ab = z(-4, -1);
        const X = [0, 1, 2, 3, 4, 5].map(i => m + ab + i);
        const W = X.map(x => a * (x - m) ** 2 + n);
        const e = antwort(a, m, n);
        return {
          f: "Die Tabelle gehört zu einem quadratischen Term. Gib den Extremwert an.",
          b: tabelle(X, W),
          art: "extrem",
          a: e,
          h: "Die Werte steigen und fallen auf beiden Seiten gleich. Wo ist die Mitte?",
          l: `Links und rechts von x = ${de(m)} stehen gleiche Werte. In der Mitte steht der ${WIE[e[0]].replace(/n$/, "")}: ${satz(e)}`,
        };
      },
      () => {
        const [m, d, w] = [z(-5, 6), z(1, 6), nn(-12, 20)];
        const halb = aus([0, 0.5]);
        const [p, q] = [m - d, m + d + 2 * halb];
        return {
          f: `Ein quadratischer Term hat bei x = ${de(p)} und bei x = ${de(q)} denselben Wert ${de(w)}. Bei welchem x liegt sein Extremwert?`,
          art: "wert",
          links: "x =",
          a: m + halb,
          h: "Die Werte sind links und rechts vom Extremwert gleich. Er liegt also genau in der Mitte.",
          l: `Mitte von ${de(p)} und ${de(q)}: (${de(p)} ${vz(q)} ${betrag(q)}) : 2 = ${de(m + halb)}`,
        };
      },
    ],
  });

  /* ---------- 3.11 Ablesen aus a(x − m)² + n ---------- */
  const ablesen = (a, m, n, s = scheitel(a, m, n)) => {
    const e = antwort(a, m, n);
    return {
      f: "Gib den Extremwert an.",
      b: gross(`T(x) = ${s}`),
      art: "extrem",
      a: e,
      h: `Das Quadrat ist nie negativ. Für welches x wird es null? Und steht ein Minus davor?`,
      l: `${m ? `Die Klammer wird null für x = ${de(m)}.` : "x² wird null für x = 0."} ${a < 0 ? "Vor dem Quadrat steht ein Minus, es wird also nur etwas abgezogen: Maximum." : "Zum Quadrat kommt nichts Negatives dazu: Minimum."} ${satz(e)}`,
    };
  };
  neu("t8-scheitel", {
    titel: "Aus dem Term ablesen",
    stufen: [
      () => ablesen(aus([1, 1, -1]), z(1, 9), nn(1, 12)),
      () => ablesen(aus([2, 3, -2, -3, 0.5, -0.5, -1, 1]), nn(-9, 9), nn(-12, 12)),
      () =>
        aus([
          // Ohne Klammer oder umgestellt
          () => {
            const [a, n] = [aus([1, -1, 2, -3]), nn(-9, 9)];
            return a < 0 && n > 0
              ? ablesen(a, 0, n, `${de(n)} − ${a == -1 ? "" : betrag(a)}x²`)
              : ablesen(a, 0, n);
          },
          () => {
            const [m, n] = [nn(-9, 9), z(1, 12)];
            return ablesen(-1, m, n, `${de(n)} − (x ${vz(-m)} ${betrag(m)})²`);
          },
          () => ablesen(aus([1, -1, 4]), nn(-9, 9), 0),
          // Einen Term erfinden
          () => {
            const [wie, m, n] = [aus(["min", "max"]), nn(-7, 7), nn(-9, 9)];
            const a = wie == "max" ? -1 : 1;
            return {
              f: `Finde einen quadratischen Term mit ${satz([wie, n, m])}.`,
              art: "term",
              form: "egal",
              v: ["x"],
              a: scheitel(a, m, n),
              // Jeder passende Term zählt: gleiches x, gleicher Wert, richtige Richtung
              gut: s => {
                const P = TERM.poly(s);
                const k = i => {
                  const b = P.get(i) || [0, 1];
                  return b[0] / b[1];
                };
                const [A, B, C] = [k("x2"), k("x1"), k("")];
                if ([...P.keys()].some(i => !["x2", "x1", ""].includes(i)) || !A) return false;
                return (
                  A > 0 == (wie == "min") &&
                  Math.abs(-B / (2 * A) - m) < 1e-9 &&
                  Math.abs(C - (B * B) / (4 * A) - n) < 1e-9
                );
              },
              h: `Nimm die Form a(x − m)² + n. m ist ${de(m)}, n ist ${de(n)}. Braucht der Term ein Minus vor der Klammer?`,
              l: `Zum Beispiel ${TERM.html(scheitel(a, m, n))} oder ${TERM.html(scheitel(2 * a, m, n))}. Die Zahl vor der Klammer darfst du wählen, nur das Vorzeichen nicht.`,
            };
          },
        ])(),
    ],
  });

  /* ---------- 3.12 Quadratische Ergänzung ohne Zahl vor x² ---------- */
  const normalform = (a, m, n) =>
    einfach(`${a == 1 ? "" : `(${de(a)}) · `}(x ${vz(-m)} ${betrag(m)})² ${vz(n)} ${betrag(n)}`);
  const ergaenzt = (m, c) =>
    `${reihe([
      [1, "x²"],
      [-2 * m, "x"],
    ])} + ${de(m * m)} − ${de(m * m)}${c ? ` ${vz(c)} ${betrag(c)}` : ""}`;
  neu("t8-ergaenz", {
    titel: "Quadratisch ergänzen",
    ziel: 3,
    stufen: [
      () => {
        const [m, rest] = [nn(-6, 6), nn(-9, 9)];
        const c = m * m + rest;
        return {
          f: "Ergänze so, dass ein Quadrat entsteht.",
          art: "luecken",
          m: `${einfach(`x² + (${de(-2 * m)})x + (${de(c)})`)} = (x ${vz(-m)} [[${betrag(m)}]])² ${vz(rest)} [[${betrag(rest)}]]`,
          v: ["x"],
          warum: ([p]) =>
            p.trim() == de(Math.abs(2 * m))
              ? "In die Klammer kommt nur die Hälfte der Zahl vor x."
              : `Für das Quadrat brauchst du ${betrag(m)}² = ${m * m}. Du hast aber ${de(c)}.`,
          h: `Die Hälfte von ${Math.abs(2 * m)} kommt in die Klammer. Ihr Quadrat vergleichst du mit der Zahl am Ende.`,
          l: `${Math.abs(2 * m)} : 2 = ${betrag(m)}. Für das Quadrat brauchst du ${betrag(m)}² = ${m * m}, du hast ${de(c)}. ${rest < 0 ? `Es fehlen ${betrag(rest)}.` : `Es bleiben ${betrag(rest)} übrig.`}`,
        };
      },
      () => {
        const [m, n] = bis(
          () => [nn(-7, 7), z(-20, 15)],
          ([m, n]) => Math.abs(m * m + n) < 40 && n,
        );
        const c = m * m + n;
        const s = normalform(1, m, n);
        return {
          f: "Bestimme den Extremwert. Rechne im Heft.",
          b: gross(`T(x) = ${s}`),
          art: "extrem",
          a: antwort(1, m, n),
          h: `Ergänze quadratisch: Die Hälfte der Zahl vor x ist ${betrag(m)}, ihr Quadrat ${m * m}.`,
          l: `${weg(s, ergaenzt(m, c), scheitel(1, m, n))}${satz(antwort(1, m, n))}`,
        };
      },
      () => {
        const [m, n] = bis(
          () => [nn(-9, 9) / 2, z(-24, 24) / 4],
          ([m, n]) => m % 1 && Number.isInteger((m * m + n) * 2) && n,
        );
        const c = m * m + n;
        const s = normalform(1, m, n);
        return {
          f: "Bestimme den Extremwert. Rechne im Heft.",
          b: gross(`T(x) = ${s}`),
          art: "extrem",
          a: antwort(1, m, n),
          h: `Halbiere die Zahl vor x: ${betrag(2 * m)} : 2 = ${betrag(m)}. Dann ergänzt du ${betrag(m)}² = ${de(m * m)}.`,
          l: `${weg(s, ergaenzt(m, c), scheitel(1, m, n))}${satz(antwort(1, m, n))}`,
        };
      },
    ],
  });

  /* ---------- 3.12 Mit einer Zahl vor x² ---------- */
  // a[x² + px + q] = a[(x − m)² + r] = a(x − m)² + n
  const mitFaktor = (a, m, n) => {
    const r = n / a;
    const q = m * m + r;
    const A = a == -1 ? "−" : de(a);
    return {
      s: normalform(a, m, n),
      klammer: `${A}[${einfach(`x² + (${de(-2 * m)})x + (${de(q)})`)}]`,
      quadrat: `${A}[(x ${vz(-m)} ${betrag(m)})² ${vz(r)} ${betrag(r)}]`,
      ende: scheitel(a, m, n),
      r,
      q,
      A,
    };
  };
  const faktorAufgabe = (a, m, n) => {
    const t = mitFaktor(a, m, n);
    return {
      f: "Bestimme den Extremwert. Rechne im Heft.",
      b: gross(`T(x) = ${t.s}`),
      art: "extrem",
      a: antwort(a, m, n),
      h: `Klammere zuerst ${de(a)} aus. In der eckigen Klammer ergänzt du quadratisch.`,
      l: `${weg(t.s, t.klammer, t.quadrat, t.ende)}${satz(antwort(a, m, n))}`,
    };
  };
  neu("t8-ergaenz2", {
    titel: "Zuerst ausklammern",
    ziel: 3,
    stufen: [
      () => {
        const [a, m, r] = bis(
          () => [z(2, 5), nn(-5, 5), nn(-9, 9)],
          ([, m, r]) => m * m + r,
        );
        const t = mitFaktor(a, m, a * r);
        const p = -2 * m;
        return {
          f: "Fülle die Lücken aus.",
          art: "luecken",
          m: `<span class="mt-schritte"><span>${t.s}</span><span>= ${t.A}[x² ${vz(p)} [[${betrag(p)}]]x ${vz(t.q)} [[${betrag(t.q)}]]]</span><span>= ${t.A}[(x ${vz(-m)} [[${betrag(m)}]])² ${vz(r)} [[${betrag(r)}]]]</span><span>= ${t.A}(x ${vz(-m)} ${betrag(m)})² ${vz(r)} [[${betrag(a * r)}]]</span></span>`,
          v: ["x"],
          h: `Erste Zeile: Teile alles durch ${a}. Zweite Zeile: quadratisch ergänzen. Dritte Zeile: die ${a} wieder hineinmultiplizieren.`,
          l: `${satz(antwort(a, m, a * r))}`,
        };
      },
      () => {
        const [a, m, r] = [aus([-1, -2, -3, 2, 3, 4]), nn(-5, 5), nn(-9, 9)];
        return faktorAufgabe(a, m, a * r);
      },
      () => {
        const [a, m, n] = [aus([0.5, -0.5, -0.25, -0.2, 0.1]), nn(-6, 6), nn(-9, 9)];
        return faktorAufgabe(a, m, n);
      },
    ],
  });

  /* ---------- 3.13 Extremwertaufgaben: eingezäunte Fläche ---------- */
  const wahl = (richtig, falsch) => {
    const w = misch([richtig, ...new Set(falsch.filter(x => x != richtig))]);
    return { w: w.map(TERM.html), a: w.indexOf(richtig) };
  };
  neu("t8-zaun", {
    titel: "Größte Fläche",
    ziel: 3,
    stufen: [
      () => {
        const h = z(4, 15);
        const U = 2 * h;
        const mauer = aus([true, false]);
        return {
          f: `Mit ${U} m Zaun wird ein Rechteck eingezäunt${mauer ? ". Eine Seite ist die Schulwand, dort braucht man keinen Zaun. x ist die Seite, die von der Wand weggeht" : ", x ist eine Seite"}. Welcher Term gibt die Fläche an?`,
          ...wahl(mauer ? `x · (${U} − 2x)` : `x · (${h} − x)`, [
            `x · (${U} − x)`,
            mauer ? `x · (${h} − x)` : `x · (${U} − 2x)`,
            mauer ? `2x · (${U} − x)` : `2x · (${h} − x)`,
          ]),
          h: mauer
            ? "Zwei Seiten gehen von der Wand weg, jede ist x lang. Wie viel Zaun bleibt für die dritte?"
            : `Länge und Breite sind zusammen halb so lang wie der ganze Zaun, also ${h} m.`,
          l: mauer
            ? `Zweimal x geht weg, für die Seite gegenüber der Wand bleiben ${U} − 2x.`
            : `Die zweite Seite ist ${h} − x lang, denn beide zusammen ergeben ${h} m.`,
        };
      },
      () => {
        const h = z(6, 30);
        const s = `x · (${h} − x)`;
        const [T, m] = [(h / 2) ** 2, h / 2];
        const o = {
          art: "extrem",
          a: ["max", T, m],
          h: `Multipliziere aus und ergänze quadratisch: −x² + ${h}x. Oder nutze die Symmetrie: Für x = 0 und x = ${h} kommt null heraus.`,
        };
        const rechnung = weg(s, `−x² + ${h}x`, `−[x² − ${h}x]`, `−(x − ${de(m)})² + ${de(T)}`);
        return aus([
          () => ({
            f: `Mit ${2 * h} m Zaun entsteht ${aus(["ein rechteckiges Beet", "ein rechteckiger Auslauf für Hasen", "ein rechteckiges Spielfeld"])}. Eine Seite ist x, die Fläche ist A(x) = ${s}. Wann ist sie am größten?`,
            name: "A",
            e: ["m²", "m"],
            ...o,
            l: `${rechnung}Es ist dann ein Quadrat.`,
          }),
          () => ({
            f: `Zerlege die Zahl ${h} so in zwei Summanden, dass ihr Produkt möglichst groß wird: P(x) = ${s}. Wann ist es am größten?`,
            name: "P",
            ...o,
            l: `${rechnung}Beide Summanden sind dann gleich groß.`,
          }),
        ])();
      },
      () => {
        const x = z(5, 30) / 2;
        const U = 4 * x;
        const s = `x · (${U} − 2x)`;
        const wand = aus(["Schulwand", "Turnhalle", "Mauer"]);
        return {
          f: `Ein Gehege entsteht direkt an der ${wand}, dort braucht man keinen Zaun. Für die anderen drei Seiten gibt es ${U} m Zaun. x ist die Seite, die von der ${wand} weggeht: A(x) = ${s}. Wann ist die Fläche am größten?`,
          art: "extrem",
          name: "A",
          e: ["m²", "m"],
          a: ["max", 2 * x * x, x],
          h: `Multipliziere aus: −2x² + ${U}x. Dann −2 ausklammern und ergänzen.`,
          l: `${weg(s, `−2x² + ${U}x`, `−2[x² − ${U / 2}x]`, `−2(x − ${de(x)})² + ${de(2 * x * x)}`)}Die andere Seite ist dann ${U} − 2 · ${de(x)} = ${2 * x} m lang, doppelt so lang wie x.`,
        };
      },
    ],
  });

  /* ---------- 3.13 Rechteck verändern, Preise senken ---------- */
  neu("t8-aendern", {
    titel: "Verändern und vergleichen",
    ziel: 3,
    stufen: [
      () => {
        const [l, b] = bis(
          () => [z(6, 14), z(2, 8)],
          ([l, b]) => l > b + 1,
        );
        const k = aus([1, 2]);
        const X = k == 1 ? "x" : "2x";
        return {
          f: `Ein Rechteck ist ${l} cm lang und ${b} cm breit. Die Länge wird um x cm kürzer, die Breite um ${X} cm länger. Welcher Term gibt die neue Fläche an?`,
          ...wahl(`(${l} − x)(${b} + ${X})`, [
            `(${l} + x)(${b} − ${X})`,
            `(${l} − x) + (${b} + ${X})`,
            `${l} − x · ${b} + ${X}`,
          ]),
          h: "Schreib zuerst jede neue Seite für sich auf. Um jede gehört eine Klammer.",
          l: `Neue Länge ${l} − x, neue Breite ${b} + ${X}. Fläche ist Länge mal Breite.`,
        };
      },
      () => {
        // (l − x)(b + x) mit ganzzahligem Extremwert
        const [l, b] = bis(
          () => [z(5, 16), z(1, 10)],
          ([l, b]) => l > b + 1 && (l - b) % 2 == 0,
        );
        const m = (l - b) / 2;
        const s = `(${l} − x)(${b} + x)`;
        return {
          f: `Ein Rechteck ist ${l} cm lang und ${b} cm breit. Die Länge wird um x cm kürzer, die Breite um x cm länger: A(x) = ${s}. Bestimme den Extremwert.`,
          art: "extrem",
          name: "A",
          e: ["cm²", ""],
          a: ["max", ((l + b) / 2) ** 2, m],
          h: "Multipliziere aus, klammere das Minus aus und ergänze quadratisch.",
          l: `${weg(s, einfach(s), `−[${einfach(`x² − ${2 * m}x − ${l * b}`)}]`, `−(x − ${m})² + ${((l + b) / 2) ** 2}`)}Beide Seiten sind dann ${(l + b) / 2} cm lang.`,
        };
      },
      () => {
        // Preis senken: Mit 10 Stück mehr je 10 ct geht die Rechnung in Euro glatt auf
        const [q, m] = [z(3, 12), z(2, 5)];
        const p = q + 2 * m;
        const euro = n => `${(n / 10).toFixed(2).replace(".", ",")} €`;
        const s = `(${de(p / 10)} − 0,1x)(${10 * q} + 10x)`;
        return {
          f: `Am Kiosk kostet eine Breze ${euro(p)}, am Tag werden ${10 * q} verkauft. Jedes Mal, wenn der Preis um 10 ct sinkt, kommen 10 Stück dazu. Nach x Senkungen sind die Einnahmen in Euro E(x) = ${s}. Wann sind sie am höchsten?`,
          art: "extrem",
          name: "E",
          e: ["€", ""],
          a: ["max", (q + m) ** 2, m],
          h: "Multipliziere aus: 0,1x · 10x = x². Danach klammerst du das Minus aus und ergänzt.",
          l: `${weg(s, einfach(s), `−[${einfach(`x² − ${2 * m}x − ${p * q}`)}]`, `−(x − ${m})² + ${(q + m) ** 2}`)}Nach ${m} Senkungen kostet die Breze ${euro(p - m)}, und ${10 * (q + m)} werden verkauft.`,
        };
      },
    ],
  });
}

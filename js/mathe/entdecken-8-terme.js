/* Werkstätten für Klasse 8 II/III, „Terme und Gleichungen“, erster Teil: Terme, Summenterme und binomische Formeln.
   Der Rahmen steht in entdecken.js, gemeinsame Helfer in werkbank.js, die Platten zeichnet platten.js.
   Ein Planungsteam gestaltet den Pausenhof neu. Wie groß alles wird, steht noch nicht fest, deshalb heißen die Maße x und y.

   t8-steine    gleiche Steine zählen, 4x + 6y ist nicht 10xy
   t8-legen     Rechteck aus Platten: 3x · 2y = 6xy
   t8-doppelt   Seite verdoppeln: (2x)² = 4x²
   t8-kasse     Rabatt: 900 − (p − r) = 900 − p + r
   t8-beete     zwei Beete nebeneinander: a · (b + c)
   t8-schieben  zwei Beete mit gemeinsamer Seite: 6x² + 9x = 3x(2x + 3)
   t8-hof       Hof in zwei Richtungen größer: (x + a)(x + b)
   t8-quadrat   (x + 3)² und was zwischen x² und 9 fehlt, danach (x − b)²
   t8-tausch    eine Seite länger, eine kürzer: (a + b)(a − b)
   t8-puzzle    aus Platten ein Quadrat legen */
{
  const { neu } = ENTDECKEN;
  const { buehne, vermute, werk, nurEinmal } = WERKBANK;
  const { regler } = SZENE;
  const { einfach } = TERM;
  const de = n =>
    String(Math.round(n * 100) / 100)
      .replace(".", ",")
      .replace("-", "−");
  const euro = n => `${de(n)}\u00a0€`;
  const formel = s => `<p class="mt-gross">${TERM.html(s)}</p>`;
  // Kleine Tabelle mit Werten, die sich beim Schieben ändern: [[Name, Wert, art], ...]
  const tafel = L =>
    `<table class="mt-werte"><tbody>${L.map(([n, w, k = ""]) => `<tr class="${k}"><th scope="row">${TERM.html(n)}</th><td>${w}</td></tr>`).join("")}</tbody></table>`;

  /* ---------- Steine zählen ---------- */
  // Umrandung aus langen (x) und kurzen (y) Steinen: oben und unten nx, links und rechts ny
  const umrandung = (nx, ny, x = 92, y = 46) => {
    const [W, H] = [nx * x, ny * y];
    const d = 17;
    let h = `<rect x="${d + 4}" y="${d + 4}" width="${W}" height="${H}" fill="#d9efcf"/>`;
    const st = (a, b, w, k, art) =>
      `<rect x="${a}" y="${b}" width="${w}" height="${k}" rx="5" class="mp ${art}"/>${w > 30 || k > 30 ? `<text x="${a + w / 2}" y="${b + k / 2 + 5}" font-size="14" class="mg-t t-platte">${art == "f-pxx" ? "x" : "y"}</text>` : ""}`;
    for (let i = 0; i < nx; i++)
      h += st(d + 5 + i * x, 2, x - 2, d, "f-pxx") + st(d + 5 + i * x, H + d + 6, x - 2, d, "f-pxx");
    for (let j = 0; j < ny; j++)
      h += st(2, d + 5 + j * y, d, y - 2, "f-pyy") + st(W + d + 6, d + 5 + j * y, d, y - 2, "f-pyy");
    return `<svg viewBox="0 0 ${W + 2 * d + 8} ${H + 2 * d + 8}" class="mg mp-bild" style="--mb:${W + 2 * d + 8}px" role="img" aria-label="Beet mit einer Umrandung aus langen Steinen x und kurzen Steinen y">${h}</svg>`;
  };
  neu("t8-steine", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Der Pausenhof wird neu! Zuerst bekommt das Beet eine Umrandung. Ein langer Stein ist <b>x</b> lang, ein kurzer <b>y</b>. Wie viele brauchst du von jeder Sorte?",
          );
          const { links, seite } = werk(ort);
          links.innerHTML = umrandung(2, 3);
          B.frage(
            {
              art: "zahlen",
              felder: [
                ["lange Steine", 4],
                ["kurze Steine", 6],
              ],
              h: "Geh einmal außen herum. Oben und unten liegen die langen, links und rechts die kurzen.",
              l: "Oben und unten je 2 lange, links und rechts je 3 kurze Steine.",
            },
            {
              platz: seite,
              danach() {
                B.sag("helm", "4 lange und 6 kurze: Die Umrandung ist <b>4x + 6y</b> lang.");
                B.weiter("Geht das kürzer?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Jonas schreibt statt 4x + 6y kürzer <b>10xy</b>. Darf er das? Probier verschiedene Längen aus und vergleiche.",
          );
          B.tipp("Setz Zahlen für x und y ein. Kommt bei beiden Termen immer dasselbe heraus?");
          const { links, seite } = werk(ort, "<div></div><div></div><div></div>");
          const [r1, r2, platz] = seite.children;
          links.innerHTML = '<div></div><div class="mt-platz"></div>';
          const [bild, werte] = links.children;
          let [x, y] = [90, 40];
          const probiert = new Set(["90,40"]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Was stellst du fest?",
                w: [
                  "4x + 6y und 10xy sind nicht gleich. Kürzer als 4x + 6y geht es nicht.",
                  "Beide Terme haben immer denselben Wert.",
                ],
                a: 0,
                versuche: 2,
                h: "Vergleiche die beiden Zahlen in der Tabelle.",
                l: "",
              },
              { platz, danach: () => B.weiter() },
            ),
          );
          const zeig = () => {
            bild.innerHTML = umrandung(2, 3, x * 0.95, y * 0.95);
            werte.innerHTML = tafel([
              ["4x + 6y", `4 · ${x} + 6 · ${y} = <b>${4 * x + 6 * y}</b>`, "ja"],
              ["10xy", `10 · ${x} · ${y} = <b>${MZ.de(10 * x * y)}</b>`, "nein"],
            ]);
          };
          const los = () => probiert.size > 2 && fragen();
          const o = { schritt: 10, los, text: v => `${v} cm` };
          regler(r1, { ...o, name: "x", von: 60, bis: 120, wert: x }, v => {
            x = v;
            probiert.add(`${x},${y}`);
            zeig();
          });
          regler(r2, { ...o, name: "y", von: 20, bis: 60, wert: y }, v => {
            y = v;
            probiert.add(`${x},${y}`);
            zeig();
          });
          zeig();
        },
        (ort, B) => {
          B.sag(
            "helm",
            "Auf dem Wagen liegen quadratische Platten <b>x²</b> und Stangen <b>x</b>. Dann kommt noch eine Lieferung dazu.",
          );
          const { links, seite } = werk(ort);
          links.innerHTML = `<div class="mt-wagen"><p><b>Auf dem Wagen</b></p>${PLATTEN.haufen(
            [
              ["x²", 3],
              ["x", 4],
            ],
            { u: 13 },
          )}<p><b>Lieferung</b></p>${PLATTEN.haufen(
            [
              ["x²", 2],
              ["x", 1],
            ],
            { u: 13 },
          )}</div>`;
          B.frage(
            {
              f: "Wie heißt der Term für alles zusammen?",
              art: "term",
              a: "5x² + 5x",
              v: ["x"],
              x: [
                ["10x³", "Platten und Stangen sind verschiedene Dinge. Zähle jede Sorte für sich."],
                ["10x²", "Platten und Stangen sind verschiedene Dinge. Zähle jede Sorte für sich."],
                ["5x⁴ + 5x²", "Aus 3 Platten und 2 Platten werden 5 Platten. Eine Platte bleibt dabei x²."],
                ["3x² + 4x", "Das ist nur der Wagen. Die Lieferung kommt noch dazu."],
              ],
              h: "Zähle zuerst die Platten, dann die Stangen. Für jede Sorte gibt es ein Glied.",
              l: "3x² + 4x + 2x² + x = 5x² + 5x",
            },
            {
              platz: seite,
              danach: () =>
                B.sag(
                  "licht",
                  "Zusammenfassen darfst du nur <b>gleichartige</b> Glieder: gleiche Variablen mit gleichen Hochzahlen. Gerechnet wird nur mit den Zahlen davor.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Platten legen ---------- */
  neu("t8-legen", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Eine Terrassenplatte ist <b>x</b> breit und <b>y</b> hoch. Leg verschieden große Flächen und zähle die Platten.",
          );
          B.tipp("Wie viele Platten liegen in einer Reihe? Und wie viele Reihen sind es?");
          const { links, seite } = werk(ort, "<div></div><div></div><div></div><div></div>");
          const [r1, r2, werte, platz] = seite.children;
          let [n, m] = [3, 2];
          const war = new Set(["3,2"]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Wie rechnest du 5x · 4y?",
                w: [
                  TERM.html("5 · 4 = 20 und x · y = xy, also 20xy"),
                  TERM.html("5 + 4 = 9 und x · y = xy, also 9xy"),
                  TERM.html("Das geht nur, wenn man x und y kennt."),
                ],
                a: 0,
                h: "5 Platten in einer Reihe, 4 Reihen. Wie viele Platten sind das?",
                l: "",
              },
              { platz, danach: () => B.weiter() },
            ),
          );
          const zeig = () => {
            links.innerHTML = PLATTEN.bild({
              breit: { x: n },
              hoch: { y: m },
              hoehe: 260,
              text: `${n} mal ${m} Platten`,
            });
            werte.innerHTML = formel(`${n}x · ${m}y = ${n * m}xy`);
          };
          const los = () => war.size > 2 && fragen();
          regler(r1, { name: "Platten in einer Reihe", von: 2, bis: 6, wert: n, text: v => v, los }, v => {
            n = v;
            war.add(`${n},${m}`);
            zeig();
          });
          regler(r2, { name: "Reihen", von: 2, bis: 5, wert: m, text: v => v, los }, v => {
            m = v;
            war.add(`${n},${m}`);
            zeig();
          });
          zeig();
        },
        (ort, B) => {
          B.sag("plan", "Jetzt sind die Platten quadratisch, x lang und x breit.");
          const { links, seite } = werk(ort);
          links.innerHTML = PLATTEN.bild({
            breit: { x: 4 },
            hoch: { x: 3 },
            hoehe: 260,
            text: "4 mal 3 quadratische Platten",
          });
          B.frage(
            {
              f: "Wie groß ist die Fläche? 4x · 3x =",
              art: "term",
              a: "12x²",
              v: ["x", "y"],
              x: [
                ["12x", "Eine Platte ist x · x groß, also x²."],
                ["7x²", "Zähle die Platten: 4 in einer Reihe, 3 Reihen."],
                ["7x", "Es ist eine Fläche: Länge mal Breite, nicht plus."],
              ],
              h: "Wie viele Platten sind es? Und wie groß ist eine einzige?",
              l: "4 · 3 = 12 Platten, jede ist x · x = x² groß.",
            },
            { platz: seite, danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "helm",
            "Auf die Terrasse kommt ein Hochbeet: <b>2x</b> lang, <b>x</b> breit und <b>3y</b> hoch.",
          );
          B.frage(
            {
              f: "Wie viel Erde passt hinein? 2x · x · 3y =",
              art: "term",
              a: "6x²y",
              v: ["x", "y"],
              x: [
                ["6xy", "x kommt zweimal vor: x · x = x²"],
                ["5x²y", "Die Zahlen werden multipliziert: 2 · 3"],
              ],
              h: "Zuerst die Zahlen, dann jede Variable für sich.",
              l: "2 · 3 = 6 und x · x · y = x²y",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Beim Multiplizieren rechnest du <b>Zahl mal Zahl</b> und <b>Variable mal Variable</b>. Anders als beim Plus müssen die Glieder nicht gleichartig sein.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Doppelt so breit, doppelt so lang ---------- */
  // Würfel aus n · n · n kleinen Würfeln
  const wuerfel = (n, a = 34) => {
    const [dx, dy] = [a * 0.5, a * 0.36];
    const P = (x, y, z) => [6 + x * a + y * dx, 6 + n * a + n * dy - z * a - y * dy];
    const F = (L, f) =>
      `<path d="M${L.map(p => p.map(c => Math.round(c * 10) / 10).join(" ")).join("L")}Z" fill="${f}" stroke="#1d2a30" stroke-width="2" stroke-linejoin="round"/>`;
    let h = "";
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        h += F([P(i, 0, j), P(i + 1, 0, j), P(i + 1, 0, j + 1), P(i, 0, j + 1)], "#a9d8f0");
        h += F([P(i, j, n), P(i + 1, j, n), P(i + 1, j + 1, n), P(i, j + 1, n)], "#d4ecf8");
        h += F([P(n, i, j), P(n, i + 1, j), P(n, i + 1, j + 1), P(n, i, j + 1)], "#7fbcd9");
      }
    const W = Math.round(12 + n * (a + dx));
    return `<svg viewBox="0 0 ${W} ${Math.round(12 + n * (a + dy))}" class="mg mp-bild" style="--mb:${W}px" role="img" aria-label="Würfel aus ${n ** 3} kleinen Würfeln">${h}</svg>`;
  };
  neu("t8-doppelt", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Das Sandfeld ist ein Quadrat mit der Seite <b>x</b>. Jetzt sollen alle Seiten <b>doppelt so lang</b> werden. Wie viel mal so groß wird die Fläche?",
          );
          const { links, seite } = werk(ort);
          links.innerHTML = PLATTEN.bild({
            breit: { x: 1 },
            hoch: { x: 1 },
            gb: 8.8,
            gh: 8.8,
            hoehe: 250,
            breite: 290,
            text: "ein Quadrat",
          });
          vermute(seite, ["2-mal so groß", "3-mal so groß", "4-mal so groß"], () => B.weiter("Nachsehen"));
        },
        (ort, B) => {
          B.sag("plan", "Mach die Seiten länger und zähle, wie viele Felder von früher hineinpassen.");
          B.tipp("Es kommen nicht nur Platten rechts dazu, sondern auch unten.");
          const { links, seite } = werk(ort, "<div></div><div></div><div></div>");
          const [r1, werte, platz] = seite.children;
          let k = 1;
          const war = new Set([1]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Was ist (5x)²?",
                w: ["25x²", "5x²", "10x²"],
                a: 0,
                kurz: true,
                h: "5 Platten in einer Reihe und 5 Reihen.",
                l: "(5x)² = 5x · 5x = 25x²",
              },
              {
                platz,
                danach() {
                  B.sag(
                    "plan",
                    "Ohne Klammer wäre es anders: Bei <b>5x²</b> wird nur das x quadriert. Das sind 5 Platten.",
                  );
                  B.weiter();
                },
              },
            ),
          );
          const zeig = () => {
            links.innerHTML = PLATTEN.bild({
              breit: { x: k },
              hoch: { x: k },
              hoehe: 260,
              breite: 300,
              gb: 17.6,
              gh: 17.6,
              text: `${k * k} Platten`,
            });
            werte.innerHTML = formel(k == 1 ? "x² = 1 Platte" : `(${k}x)² = ${k}x · ${k}x = ${k * k}x²`);
          };
          regler(
            r1,
            {
              name: "so oft die Seite x",
              von: 1,
              bis: 4,
              wert: 1,
              text: v => `${v}-mal`,
              los: () => war.size > 3 && fragen(),
            },
            v => {
              k = v;
              war.add(v);
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "helm",
            "Auch der Sandkasten für die Jüngeren wächst. Er ist ein Würfel mit der Kante x. Nun wird jede Kante doppelt so lang.",
          );
          const { links, seite } = werk(ort);
          links.innerHTML = `<div class="mt-paar">${wuerfel(1, 44)}${wuerfel(2, 44)}</div>`;
          B.frage(
            {
              f: "Wie viel Sand passt jetzt hinein? (2x)³ =",
              art: "term",
              a: "8x³",
              v: ["x"],
              x: [
                ["2x³", "Auch die 2 steht in der Klammer: 2 · 2 · 2"],
                ["6x³", "Hoch 3 heißt nicht mal 3. Zähle die kleinen Würfel, auch die versteckten."],
              ],
              h: "Zähle die kleinen Würfel: 2 nebeneinander, 2 hintereinander, 2 übereinander.",
              l: "(2x)³ = 2x · 2x · 2x = 8x³",
            },
            {
              platz: seite,
              danach: () =>
                B.sag(
                  "licht",
                  "Steht ein Produkt in der Klammer, wird <b>jeder</b> Faktor potenziert, auch die Zahl: (2x)² = 4x² und (2x)³ = 8x³.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Die Kasse: Minus vor einer Klammer ---------- */
  const balken = (geld, p, r) => {
    const w = 430 / geld;
    const B = (x, n, f, t, k = "") =>
      n <= 0
        ? ""
        : `<rect x="${6 + x * w}" y="26" width="${n * w}" height="54" rx="4" class="mp ${k}" ${f ? `fill="${f}"` : ""}/>${n * w > 58 ? `<text x="${6 + (x + n / 2) * w}" y="59" font-size="16" class="mg-t t-platte">${t}</text>` : ""}`;
    return `<svg viewBox="0 0 442 112" class="mg mp-bild" style="--mb:442px" role="img" aria-label="Von ${geld} Euro gehen ${p} Euro weg, ${r} Euro kommen zurück"><text x="6" y="16" font-size="15" class="mg-t" style="text-anchor:start">${euro(geld)} in der Kasse</text>${B(0, geld - p, "", `Rest ${euro(geld - p)}`, "f-px")}${B(geld - p, r, "", `+ ${euro(r)}`, "f-p1")}${B(geld - p + r, p - r, "", `bezahlt ${euro(p - r)}`, "f-pyy")}<path d="M${6 + (geld - p) * w} 86v8H436v-8" class="mp-mass"/><text x="${6 + (geld - p / 2) * w}" y="110" font-size="15" class="mg-t">Preis ohne Rabatt ${euro(p)}</text></svg>`;
  };
  neu("t8-kasse", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "In der Kasse sind 900 €. Eine Sitzbank kostet 400 €, darauf gibt es 50 € Rabatt. Wie viel bleibt übrig?",
          );
          B.frage(
            {
              a: 550,
              e: "€",
              x: [
                [450, "Der Rabatt macht die Bank billiger, du behältst also mehr Geld."],
                [350, "So viel kostet die Bank mit Rabatt. Gefragt ist, was übrig bleibt."],
              ],
              h: "Rechne zuerst aus, was du für die Bank wirklich bezahlst.",
              l: "400 € − 50 € = 350 € und 900 € − 350 € = 550 €",
            },
            {
              danach() {
                B.sag(
                  "plan",
                  "Als eine Rechnung: <b>900 − (400 − 50) = 550</b>. Aber was wird daraus ohne Klammer?",
                );
                B.weiter("Ausprobieren");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("plan", "Ändere Preis und Rabatt. Welche Rechnung ohne Klammer stimmt immer?");
          B.tipp("Du zahlst zuerst den vollen Preis. Den Rabatt bekommst du wieder zurück.");
          const { links, seite } = werk(ort, "<div></div><div></div><div></div>");
          const [r1, r2, platz] = seite.children;
          links.innerHTML = '<div></div><div class="mt-platz"></div>';
          const [bild, werte] = links.children;
          let [p, r] = [400, 50];
          const war = new Set(["400,50"]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Was passiert mit den Zeichen in der Klammer, wenn ein Minus davorsteht?",
                w: ["Beide drehen sich um.", "Nur das erste dreht sich um.", "Sie bleiben gleich."],
                a: 0,
                h: "Vergleiche: 900 − (p − r) und 900 − p + r. Was ist aus dem Minus vor r geworden?",
                l: "",
              },
              { platz, danach: () => B.weiter() },
            ),
          );
          const zeig = () => {
            bild.innerHTML = balken(900, p, r);
            werte.innerHTML = tafel([
              ["900 − (p − r)", `900 − ${p - r} = <b>${900 - p + r}</b>`, "ja"],
              ["900 − p + r", `900 − ${p} + ${r} = <b>${900 - p + r}</b>`, "ja"],
              ["900 − p − r", `900 − ${p} − ${r} = <b>${900 - p - r}</b>`, "nein"],
            ]);
          };
          const los = () => war.size > 2 && fragen();
          const o = { schritt: 50, text: euro, los };
          regler(r1, { ...o, name: "Preis p", von: 250, bis: 600, wert: p }, v => {
            p = v;
            war.add(`${p},${r}`);
            zeig();
          });
          regler(r2, { ...o, name: "Rabatt r", von: 50, bis: 200, wert: r }, v => {
            r = v;
            war.add(`${p},${r}`);
            zeig();
          });
          zeig();
        },
        (ort, B) => {
          B.sag("helm", "Jetzt mit Variablen. Lös die Klammer auf und fass zusammen.");
          B.frage(
            {
              art: "zeilen",
              s: "9x − (4x − 5)",
              a: "5x + 5",
              x: [["5x − 5", "Auch das Minus vor der 5 dreht sich um, genau wie beim Rabatt."]],
              h: "Aus − (4x − 5) wird − 4x + 5.",
              l: "9x − 4x + 5 = 5x + 5",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "<b>Minusklammer:</b> Klammer und Minus weglassen, dafür jedes Zeichen in der Klammer umdrehen. <b>Plusklammer:</b> einfach weglassen.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Zwei Beete nebeneinander ---------- */
  const zweiBeete = (a, b, c, u = 30) => {
    const [W, H] = [(b + c) * u, a * u];
    const L = 34;
    const q = (x, w, f, t) =>
      `<rect x="${x}" y="28" width="${w}" height="${H}" class="mp ${f}"/><text x="${x + w / 2}" y="${28 + H / 2 + 6}" font-size="17" class="mg-t t-platte">${t}</text>`;
    const m = (p, r, t) =>
      `<path d="M${p + 2} 24V18H${r - 2}V24" class="mp-mass"/><text x="${(p + r) / 2}" y="13" font-size="16" class="mg-t t-ecke">${t}</text>`;
    return `<svg viewBox="0 0 ${11 * u + L + 6} ${5 * u + 34}" class="mg mp-bild" style="--mb:${11 * u + L + 6}px" role="img" aria-label="Zwei Beete nebeneinander, ${a} m hoch, ${b} m und ${c} m breit">${q(L, b * u, "f-px", `${a * b} m²`)}${q(L + b * u, c * u, "f-p1", `${a * c} m²`)}${m(L, L + b * u, `b = ${b} m`)}${m(L + b * u, L + W, `c = ${c} m`)}<path d="M28 30H22V${26 + H}H28" class="mp-mass"/><text x="11" y="${28 + H / 2 + 6}" font-size="16" class="mg-t t-ecke">a</text></svg>`;
  };
  neu("t8-beete", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Links wachsen Kräuter, rechts Blumen. Beide Beete sind gleich tief. Wie groß sind sie zusammen? Probier verschiedene Maße aus.",
          );
          B.tipp("Rechne einmal beide Beete einzeln und einmal das ganze Rechteck auf einmal.");
          const { links, seite } = werk(ort, "<div></div><div></div><div></div><div></div>");
          const [r1, r2, r3, platz] = seite.children;
          links.innerHTML = '<div></div><div class="mt-platz"></div>';
          const [bild, werte] = links.children;
          let [a, b, c] = [3, 5, 2];
          const war = new Set(["3,5,2"]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Welche Terme sind immer gleich?",
                w: [TERM.html("a · (b + c) und a · b + a · c"), TERM.html("a · (b + c) und a · b + c")],
                a: 0,
                versuche: 2,
                h: "Auch das Blumenbeet ist a tief.",
                l: "",
              },
              { platz, danach: () => B.weiter("Mit Platten") },
            ),
          );
          const zeig = () => {
            bild.innerHTML = zweiBeete(a, b, c);
            werte.innerHTML = tafel([
              ["a · (b + c)", `${a} · ${b + c} = <b>${a * (b + c)}</b>`, "ja"],
              ["a · b + a · c", `${a * b} + ${a * c} = <b>${a * b + a * c}</b>`, "ja"],
              ["a · b + c", `${a * b} + ${c} = <b>${a * b + c}</b>`, "nein"],
            ]);
          };
          const los = () => war.size > 2 && fragen();
          const merk = () => {
            war.add([a, b, c].join());
            zeig();
          };
          const o = { los, text: v => `${v} m` };
          regler(r1, { ...o, name: "Tiefe a", von: 2, bis: 5, wert: a }, v => ((a = v), merk()));
          regler(r2, { ...o, name: "Kräuter b", von: 2, bis: 6, wert: b }, v => ((b = v), merk()));
          regler(r3, { ...o, name: "Blumen c", von: 2, bis: 5, wert: c }, v => ((c = v), merk()));
          zeig();
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Jetzt steht nur fest: Die Fläche ist <b>2x</b> hoch und <b>x + 3</b> breit. Zähle die Platten.",
          );
          const { links, seite } = werk(ort);
          links.innerHTML = PLATTEN.bild({
            breit: { x: 1, 1: 3 },
            hoch: { x: 2 },
            hoehe: 290,
            text: "2 Platten x² und 6 Streifen x",
          });
          B.frage(
            {
              f: "2x · (x + 3) =",
              art: "term",
              a: "2x² + 6x",
              v: ["x"],
              x: [
                ["2x² + 3", "Auch die 3 wird mit 2x multipliziert. Zähle die grünen Streifen."],
                ["2x² + 3x", "Zähle alle grünen Streifen, oben und unten."],
                ["8x³", "Platten und Streifen sind nicht gleichartig."],
              ],
              h: "Blau sind die Platten x², grün die Streifen x. Wie viele sind es jeweils?",
              l: "2x · x + 2x · 3 = 2x² + 6x",
            },
            {
              platz: seite,
              danach: () =>
                B.sag(
                  "licht",
                  "Der Faktor vor der Klammer wird mit <b>jedem</b> Glied in der Klammer multipliziert.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Zwei Beete mit gemeinsamer Seite ---------- */
  // 6x² und 9x, gemeinsame Höhe h: [Name, Breite links, Breite rechts] zum Zeichnen mit x = 3,4
  const HOEHEN = {
    3: ["2x²", "3x", 3, 23.12, 10.2],
    x: ["6x", "9", 3.4, 20.4, 9],
    "3x": ["2x", "3", 10.2, 6.8, 3],
    1: ["6x²", "9x", 1, 69.4, 30.6],
  };
  const schiebBild = h => {
    const [l, r, hoch, b, c] = HOEHEN[h];
    const u = Math.min(380 / (b + c), 190 / hoch);
    const [H, W1, W2] = [hoch * u, b * u, c * u];
    const L = 44;
    const q = (x, w, f, t) =>
      `<rect x="${x}" y="28" width="${w}" height="${H}" class="mp ${f}"/>${H > 16 ? `<text x="${x + w / 2}" y="${28 + H / 2 + 6}" font-size="17" class="mg-t t-platte">${t}</text>` : ""}`;
    const m = (p, w, t) =>
      `<path d="M${p + 2} 24V19H${p + w - 2}V24" class="mp-mass"/><text x="${p + w / 2}" y="14" font-size="16" class="mg-t t-ecke">${t}</text>`;
    return `<svg viewBox="0 0 434 226" class="mg mp-bild" style="--mb:434px" role="img" aria-label="Zwei Beete mit der gemeinsamen Höhe ${h}, links ${l} breit, rechts ${r} breit">${q(L, W1, "f-pxx", "6x²")}${q(L + W1, W2, "f-px", "9x")}${m(L, W1, l)}${m(L + W1, W2, r)}<text x="21" y="${28 + H / 2 + 6}" font-size="17" class="mg-t t-ecke">${h}</text></svg>`;
  };
  neu("t8-schieben", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Zwei Beete sind <b>6x²</b> und <b>9x</b> groß. Sie sollen nebeneinanderliegen und <b>gleich hoch</b> sein. Welche Höhen gehen?",
          );
          B.tipp(
            "Teile beide Flächen durch die Höhe. Es darf kein Rest bleiben, und auch kein x unter einem Bruchstrich.",
          );
          const H = ["2", "3", "x", "3x", "6x", "1"];
          const { links, seite } = werk(
            ort,
            `<div class="mg-wahl" role="group" aria-label="Gemeinsame Höhe"><span>Gemeinsame Höhe</span>${H.map(h => `<button type="button" data-h="${h}" aria-pressed="false">${h}</button>`).join("")}</div><div class="mt-platz"></div><p class="mg-sagt" role="status"></p>`,
          );
          const [, werte, sagt] = seite.children;
          const fund = new Set();
          const leer = `<svg viewBox="0 0 434 226" class="mg mp-bild" style="--mb:434px" role="img" aria-label="Beete mit 6x² und 9x">${'<rect x="44" y="60" width="200" height="110" class="mp f-pxx"/><text x="144" y="121" font-size="19" class="mg-t t-platte">6x²</text><rect x="270" y="80" width="130" height="70" class="mp f-px"/><text x="335" y="121" font-size="19" class="mg-t t-platte">9x</text>'}</svg>`;
          links.innerHTML = leer;
          const MELD = {
            2: "9x : 2 = 4,5x. Das geht nicht ganz auf.",
            "6x": "9x : 6x = 1,5. Das geht nicht ganz auf.",
          };
          const knoepfe = seite.querySelectorAll("[data-h]");
          knoepfe.forEach(
            b =>
              (b.onclick = () => {
                const h = b.dataset.h;
                knoepfe.forEach(x => x.setAttribute("aria-pressed", x == b));
                if (!HOEHEN[h]) {
                  links.innerHTML = leer;
                  werte.innerHTML = "";
                  sagt.className = "mg-sagt falsch";
                  sagt.textContent = MELD[h];
                  return;
                }
                fund.add(h);
                links.innerHTML = schiebBild(h);
                const [l, r] = HOEHEN[h];
                werte.innerHTML = [...fund]
                  .map(
                    f =>
                      `<p class="mt-fund">${TERM.html(`6x² + 9x = ${f} · (${HOEHEN[f][0]} + ${HOEHEN[f][1]})`)}</p>`,
                  )
                  .join("");
                sagt.className = "mg-sagt gut";
                sagt.textContent = `Passt: ${l} und ${r} breit.`;
                dispatchEvent(new Event("resize"));
                if (fund.size < 4) return;
                B.sag(
                  "helm",
                  "Alle vier gefunden! Das ist jedes Mal dieselbe Fläche, nur anders geschrieben.",
                );
                B.weiter();
              }),
          );
        },
        (ort, B) => {
          B.sag("plan", "Vier Produkte für dieselbe Fläche. Bei einem davon ist die Klammer am einfachsten.");
          B.frage(
            {
              f: "Wo steckt in der Klammer <b>kein</b> gemeinsamer Faktor mehr?",
              w: ["3 · (2x² + 3x)", "x · (6x + 9)", "3x · (2x + 3)", "1 · (6x² + 9x)"],
              a: 2,
              h: "Schau in jede Klammer: Kannst du beide Glieder noch durch dieselbe Zahl oder durch x teilen?",
              l: "In 2x² + 3x steckt noch x, in 6x + 9 noch eine 3. Bei 2x + 3 geht nichts mehr.",
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "helm",
            "So viel wie möglich ausklammern heißt: den <b>größten</b> gemeinsamen Faktor suchen.",
          );
          B.frage(
            {
              f: "Klammere bei 10x² + 15x so viel wie möglich aus.",
              art: "term",
              form: "produkt",
              a: "5x(2x + 3)",
              v: ["x"],
              h: "Welche Zahl steckt in 10 und 15? Und welche Variable in beiden Gliedern?",
              l: "10x² + 15x = 5x · 2x + 5x · 3 = 5x(2x + 3)",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "<b>Ausklammern</b> ist Ausmultiplizieren rückwärts: Aus einer Summe wird ein Produkt.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Der Hof wird größer ---------- */
  neu("t8-hof", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Der Hof ist ein Quadrat mit der Seite <b>x</b>. Er wird nach rechts und nach unten größer. Leg die drei Flächen von der Liste.",
          );
          B.tipp(
            "Blau sind die Platten x², grün die Streifen x, gelb die Einer. Zähle mit, was sich ändert.",
          );
          const ZIEL = [
            [1, 2],
            [2, 3],
            [1, 5],
          ];
          const name = ([a, b]) => einfach(`(x + ${a})(x + ${b})`);
          const { links, seite } = werk(
            ort,
            `<div></div><div></div><div class="mt-platz"></div><ul class="mg-auftrag">${ZIEL.map(z => `<li>${TERM.html(name(z))}</li>`).join("")}</ul>`,
          );
          const [r1, r2, werte, liste] = seite.children;
          let [a, b] = [3, 3];
          const fund = new Set();
          const zeig = () => {
            links.innerHTML = PLATTEN.bild({
              breit: { x: 1, 1: a },
              hoch: { x: 1, 1: b },
              hoehe: 300,
              breite: 330,
              gb: 9.4,
              gh: 9.4,
              text: `(x + ${a}) mal (x + ${b})`,
            });
            werte.innerHTML =
              formel(`(x + ${a})(x + ${b})`) +
              tafel(
                [
                  ["x²", 1],
                  ["x", a + b],
                  ["1", a * b],
                ].map(([n, k]) => [n, `${k}-mal`]),
              );
          };
          const los = () => {
            const i = ZIEL.findIndex(([p, q]) => (p == a && q == b) || (p == b && q == a));
            if (i < 0 || fund.has(i)) return;
            fund.add(i);
            liste.children[i].classList.add("ja");
            if (fund.size < 3) return;
            B.sag("helm", "Alle Flächen liegen. Hast du gemerkt, wie man die Zahlen findet?");
            B.weiter();
          };
          regler(r1, { name: "nach rechts", von: 1, bis: 5, wert: a, text: v => `${v} m`, los }, v => {
            a = v;
            zeig();
          });
          regler(r2, { name: "nach unten", von: 1, bis: 5, wert: b, text: v => `${v} m`, los }, v => {
            b = v;
            zeig();
          });
          zeig();
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Ohne zu legen: Wie viele Streifen und wie viele Einer braucht man für <b>(x + 4)(x + 6)</b>?",
          );
          B.frage(
            {
              art: "luecken",
              m: "(x + 4)(x + 6) = x² + [[10]]x + [[24]]",
              v: ["x"],
              warum: ([p]) =>
                p.trim() == "24"
                  ? "Streifen liegen rechts und unten: 4 und 6 zusammen."
                  : "Die Einer bilden ein kleines Rechteck, 4 mal 6.",
              h: "Streifen: rechts und unten zusammenzählen. Einer: das kleine Rechteck in der Ecke.",
              l: "4 + 6 = 10 Streifen und 4 · 6 = 24 Einer",
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag("helm", "Auch mit zwei Variablen sind es immer <b>vier</b> Teile.");
          const { links, seite } = werk(ort);
          links.innerHTML = PLATTEN.bild({
            breit: { x: 1, 1: 3 },
            hoch: { y: 1, 1: 2 },
            hoehe: 270,
            breite: 380,
            text: "(x + 3) mal (y + 2)",
          });
          B.frage(
            {
              f: "(x + 3)(y + 2) =",
              art: "term",
              a: "xy + 2x + 3y + 6",
              v: ["x", "y"],
              x: [["xy + 6", "Da fehlen die Streifen: x · 2 und 3 · y."]],
              h: "Zähle die vier Felder: links oben, rechts oben, links unten, rechts unten.",
              l: "x · y + x · 2 + 3 · y + 3 · 2 = xy + 2x + 3y + 6",
            },
            {
              platz: seite,
              danach: () =>
                B.sag(
                  "licht",
                  "Jedes Glied der ersten Klammer wird mit <b>jedem</b> Glied der zweiten Klammer multipliziert.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Was fehlt bei (x + 3)²? ---------- */
  neu("t8-quadrat", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Das quadratische Spielfeld wird an zwei Seiten um <b>3 m</b> länger. Die neue Fläche ist also (x + 3)². Was ist das ohne Klammer?",
          );
          vermute(ort, ["x² + 9", "x² + 6x + 9", "x² + 3x + 9"], () => B.weiter("Nachlegen"));
        },
        (ort, B) => {
          B.sag("plan", "x² und 9 liegen schon. Reicht das? Leg Streifen dazu, bis das Quadrat voll ist.");
          B.tipp("Die Streifen sind x lang und 1 breit. Sie passen rechts und unten.");
          const { links, seite } = werk(
            ort,
            '<div class="mg-wahl" role="group" aria-label="Streifen"><button type="button" data-plus>Streifen dazu</button><button type="button" class="hell" data-minus disabled>wieder weg</button></div><div class="mt-platz"></div><p class="mg-sagt" role="status"></p>',
          );
          const [, werte, sagt] = seite.children;
          const [mehr, weniger] = [seite.querySelector("[data-plus]"), seite.querySelector("[data-minus]")];
          let n = 0;
          let fertig = false;
          const zeig = () => {
            let k = 0;
            links.innerHTML = PLATTEN.bild({
              breit: { x: 1, 1: 3 },
              hoch: { x: 1, 1: 3 },
              hoehe: 290,
              breite: 330,
              leer: (i, j, a) => a == "x" && k++ >= n,
              text: `Quadrat mit ${n} von 6 Streifen`,
            });
            werte.innerHTML = formel(n ? `x² + ${n == 1 ? "" : n}x + 9` : "x² + 9");
            weniger.disabled = !n || fertig;
            mehr.disabled = fertig;
          };
          mehr.onclick = () => {
            n++;
            if (n == 6) fertig = true;
            zeig();
            sagt.className = "mg-sagt" + (fertig ? " gut" : "");
            sagt.textContent = fertig ? "Voll! Es sind 3 + 3 = 6 Streifen." : "";
            if (!fertig) return;
            B.sag("helm", "Also: <b>(x + 3)² = x² + 6x + 9</b>. In der Mitte steht das Doppelte von x · 3.");
            B.weiter();
          };
          weniger.onclick = () => {
            n--;
            zeig();
          };
          zeig();
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Und wenn das Spielfeld an zwei Seiten <b>kürzer</b> wird? Schieb den Regler und vergleiche die Flächen für x = 10.",
          );
          B.tipp(
            "Erst fällt rechts ein Streifen weg, dann unten. Die rote Ecke unten rechts wird dabei zweimal abgezogen.",
          );
          const { links, seite } = werk(ort, "<div></div><div></div>");
          const [r1, platz] = seite.children;
          links.innerHTML = '<div></div><div class="mt-platz"></div>';
          const [bild, werte] = links.children;
          let b = 1;
          const war = new Set([1]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Warum steht am Ende + b² und nicht − b²?",
                w: [
                  "Die kleine Ecke wurde zweimal abgezogen. Einmal muss sie wieder dazu.",
                  "Weil das Spielfeld größer wird.",
                  "Weil minus mal plus immer plus ergibt.",
                ],
                a: 0,
                h: "Schau auf die Ecke unten rechts. Zu welchem der beiden Streifen gehört sie?",
                l: "",
              },
              { platz, danach: () => B.weiter() },
            ),
          );
          const zeig = () => {
            const u = 20;
            const g = (x, y, w, h, k) =>
              `<rect x="${8 + x * u}" y="${8 + y * u}" width="${w * u}" height="${h * u}" class="mp ${k}"/>`;
            bild.innerHTML = `<svg viewBox="0 0 216 216" class="mg mp-bild" style="--mb:216px" role="img" aria-label="Quadrat mit der Seite 10, rechts und unten fehlen Streifen mit der Breite ${b}">${g(0, 0, 10 - b, 10 - b, "f-pxx")}${g(10 - b, 0, b, 10 - b, "mp-rot")}${g(0, 10 - b, 10 - b, b, "mp-rot")}${g(10 - b, 10 - b, b, b, "mp-ecke")}</svg>`;
            werte.innerHTML = tafel([
              ["(x − b)²", `${10 - b}² = <b>${(10 - b) ** 2}</b>`, "ja"],
              ["x² − 2bx + b²", `100 − ${20 * b} + ${b * b} = <b>${100 - 20 * b + b * b}</b>`, "ja"],
              ["x² − b²", `100 − ${b * b} = <b>${100 - b * b}</b>`, "nein"],
            ]);
          };
          regler(
            r1,
            {
              name: "so viel kürzer, b",
              von: 1,
              bis: 5,
              wert: b,
              text: v => `${v} m`,
              los: () => war.size > 2 && fragen(),
            },
            v => {
              b = v;
              war.add(v);
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag("helm", "Zwei Formeln, ein Muster: Quadrat, Doppeltes, Quadrat.");
          B.frage(
            {
              f: "(x − 5)² =",
              art: "term",
              a: "x² − 10x + 25",
              v: ["x"],
              x: [
                ["x² − 25", "Da fehlt das Doppelte in der Mitte."],
                ["x² + 25", "Da fehlt das Doppelte in der Mitte."],
                ["x² − 10x − 25", "Das letzte Glied ist ein Quadrat: (−5) · (−5) = +25"],
              ],
              h: "x zum Quadrat, minus das Doppelte von x · 5, plus 5 zum Quadrat",
              l: "x² − 2 · x · 5 + 5² = x² − 10x + 25",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  TERM.html(
                    "<b>Erste und zweite binomische Formel:</b> (a + b)² = a² + 2ab + b² und (a − b)² = a² − 2ab + b²",
                  ),
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Eine Seite länger, eine kürzer ---------- */
  const tauschBild = (a, b, um) => {
    const u = 19;
    const g = (x, y, w, h, k) =>
      `<rect x="${8 + x * u}" y="${8 + y * u}" width="${w * u}" height="${h * u}" class="mp ${k}"/>`;
    const t = (x, y, s) =>
      `<text x="${8 + x * u}" y="${8 + y * u + 6}" font-size="16" class="mg-t t-ecke">${s}</text>`;
    const r = a - b;
    return `<svg viewBox="0 0 ${16 + 16 * u} ${16 + 12 * u}" class="mg mp-bild" style="--mb:${16 + 16 * u}px" role="img" aria-label="${um ? "Der Streifen von unten liegt jetzt rechts, unten rechts bleibt eine Lücke" : "Quadrat, unten liegt ein Streifen in anderer Farbe"}">${g(0, 0, a, r, "f-pxx")}${um ? g(0, r, a, b, "mp-leer") + g(a, 0, b, r, "f-p1") + g(a, r, b, b, "mp-rot") + t(a + b / 2, r + b / 2, b > 1 ? "?" : "") : g(0, r, a, b, "f-p1")}${t(a / 2, r / 2, um ? "" : "")}</svg>`;
  };
  neu("t8-tausch", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Das Schulgartenbeet ist quadratisch. Wegen der neuen Treppe wird eine Seite <b>2 m kürzer</b>, dafür die andere <b>2 m länger</b>. „Bleibt ja gleich groß“, sagt Jonas. Stimmt das?",
          );
          vermute(
            ort,
            ["Ja, die Fläche bleibt gleich.", "Nein, sie wird kleiner.", "Nein, sie wird größer."],
            () => B.weiter("Nachrechnen"),
          );
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Der gelbe Streifen kommt unten weg und rechts wieder dazu. Probier verschiedene Größen.",
          );
          B.tipp("Der gelbe Streifen ist so lang wie das Quadrat breit war. Passt er rechts genau hin?");
          const { links, seite } = werk(
            ort,
            '<div></div><div></div><button type="button" data-um>Streifen umlegen</button><div></div>',
          );
          const [r1, r2, knopf, platz] = seite.children;
          links.innerHTML = '<div></div><div class="mt-platz"></div>';
          const [bild, werte] = links.children;
          let [a, b, um] = [8, 2, false];
          const war = new Set();
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Wie viel fehlt jedes Mal?",
                w: [TERM.html("genau b²"), TERM.html("genau 2b"), "immer 4 m²"],
                a: 0,
                kurz: true,
                h: "Schau auf die rote Ecke. Wie lang sind ihre Seiten?",
                l: "",
              },
              { platz, danach: () => B.weiter() },
            ),
          );
          const zeig = () => {
            bild.innerHTML = tauschBild(a, b, um);
            werte.innerHTML = tafel([
              ["vorher a²", `${a}² = <b>${a * a}</b>`],
              ["nachher (a + b)(a − b)", um ? `${a + b} · ${a - b} = <b>${(a + b) * (a - b)}</b>` : "?"],
              ["Unterschied", um ? `<b>${b * b}</b>` : "?", um ? "nein" : ""],
            ]);
            knopf.textContent = um ? "Streifen zurück" : "Streifen umlegen";
          };
          const los = () => war.size > 2 && fragen();
          knopf.onclick = () => {
            um = !um;
            if (um) war.add(`${a},${b}`);
            zeig();
            los();
          };
          const neuer = () => {
            if (um) war.add(`${a},${b}`);
            zeig();
          };
          regler(
            r1,
            { name: "Seite a", von: 6, bis: 11, wert: a, text: v => `${v} m`, los },
            v => ((a = v), neuer()),
          );
          regler(
            r2,
            { name: "Unterschied b", von: 1, bis: 4, wert: b, text: v => `${v} m`, los },
            v => ((b = v), neuer()),
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "helm",
            "Also ist <b>(a + b)(a − b) = a² − b²</b>. Das hilft auch beim Kopfrechnen: 19 · 21 = (20 − 1)(20 + 1).",
          );
          B.frage(
            {
              f: "Wie viel ist 19 · 21?",
              a: 399,
              x: [
                [401, "Zwischen den Quadraten steht ein Minus."],
                [400, "Zieh noch 1² ab."],
              ],
              h: "20² − 1²",
              l: "20² − 1² = 400 − 1 = 399",
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag("plan", "Und mit Variablen:");
          B.frage(
            {
              f: "(3x + 4)(3x − 4) =",
              art: "term",
              a: "9x² − 16",
              v: ["x"],
              x: [
                ["3x² − 16", "Auch die 3 wird quadriert: (3x)² = 9x²"],
                ["9x² + 16", "Zwischen den Quadraten steht ein Minus."],
                ["9x² − 24x − 16", "Die mittleren Glieder heben sich auf: −12x + 12x = 0"],
              ],
              h: "(3x)² − 4²",
              l: "(3x)² − 4² = 9x² − 16",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "<b>Dritte binomische Formel:</b> (a + b)(a − b) = a² − b². Die mittleren Glieder heben sich auf.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Ein Quadrat legen ---------- */
  // Streifen auf rechts und unten verteilen, die Einer füllen die Ecke
  const PUZZLE = [
    [6, 9, "Genau: Je 3 Streifen, und die 9 Einer füllen die Ecke. <b>x² + 6x + 9 = (x + 3)²</b>"],
    [8, 16, "Stimmt: Je 4 Streifen und 16 Einer. <b>x² + 8x + 16 = (x + 4)²</b>"],
    [6, 8, ""],
  ];
  neu("t8-puzzle", (el, s, gut) => {
    const legen =
      ([n, m, lob], i) =>
      (ort, B) => {
        B.sag(
          i == 2 ? "plan" : "helm",
          i
            ? `Jetzt hast du <b>x² + ${n}x + ${m}</b>. ${i == 2 ? "Wird daraus auch ein Quadrat?" : "Wie musst du hier verteilen?"}`
            : `Diese Platten sollen ein <b>Quadrat</b> werden: x² + ${n}x + ${m}. Wie viele Streifen kommen nach rechts, wie viele nach unten?`,
        );
        B.tipp("Ein Quadrat ist rechts und unten gleich breit. Verteile die Streifen gerecht.");
        const { links, seite } = werk(
          ort,
          '<div></div><div class="mt-platz"></div><p class="mg-sagt" role="status"></p><div></div>',
        );
        const [r1, werte, sagt, platz] = seite.children;
        let r = 1;
        let fertig = false;
        const zeig = () => {
          const u = n - r;
          let k = 0;
          links.innerHTML = PLATTEN.bild({
            breit: { x: 1, 1: r },
            hoch: { x: 1, 1: u },
            hoehe: 310,
            breite: 330,
            x: 4.4,
            gb: 4.4 + n - 1,
            gh: 4.4 + n - 1,
            leer: (i, j, a) => a == "1" && k++ >= m,
            text: `${r} Streifen rechts, ${u} unten, ${m} Einer`,
          });
          const fehlt = r * u - m;
          werte.innerHTML = tafel([
            ["rechts", `${r} Streifen`],
            ["unten", `${u} Streifen`],
            [
              "Einer in der Ecke",
              fehlt > 0
                ? `${m}, es ${fehlt == 1 ? "fehlt" : "fehlen"} ${fehlt}`
                : fehlt < 0
                  ? `${m}, ${-fehlt} ${fehlt == -1 ? "bleibt" : "bleiben"} übrig`
                  : `${m}, passt genau`,
              fehlt ? "nein" : "ja",
            ],
          ]);
        };
        const los = () => {
          if (fertig || r != n / 2) return;
          fertig = true;
          sagt.className = "mg-sagt gut";
          if (i < 2) {
            B.sag("helm", lob);
            return B.weiter();
          }
          B.frage(
            {
              f: "Was stimmt?",
              w: [
                "Es fehlt ein Einer. x² + 6x + 8 ist kein Quadrat.",
                "Es ist ein Quadrat, (x + 4)².",
                "Es ist ein Quadrat, nur mit einem Loch. Das zählt auch.",
              ],
              a: 0,
              h: "Bei je 3 Streifen ist Platz für 3 · 3 Einer.",
              l: "",
            },
            {
              platz,
              danach: () =>
                B.sag(
                  "licht",
                  "<b>Probe für ein Quadrat:</b> Die Hälfte der Zahl vor x, mit sich selbst multipliziert, muss die letzte Zahl ergeben.",
                ),
            },
          );
        };
        regler(r1, { name: "Streifen rechts", von: 1, bis: n - 1, wert: 1, text: v => v, los }, v => {
          r = v;
          zeig();
        });
        zeig();
      };
    buehne(el, PUZZLE.map(legen), gut);
  });
}

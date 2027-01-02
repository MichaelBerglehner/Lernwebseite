/* Werkstätten für Klasse 8 II/III, „Terme und Gleichungen“, zweiter Teil: Extremwerte quadratischer Terme.
   Der Rahmen steht in entdecken.js, gemeinsame Helfer in werkbank.js. Pfeile und Tabellen zeichnet wertetabelle.js, die Platten
   platten.js.

   t8-brunnen    Wasserbogen: Wo ist er am höchsten? Danach an T(x) = ±(x − m)² + n ablesen
   t8-ergaenzen  aus x² + 6x + 5 ein Quadrat legen und 4 Einer leihen
   t8-gehege     20 m Zaun: Welches Rechteck ist am größten? Erst frei, dann an der Schulwand
   t8-kiosk      Preis senken, mehr verkaufen: Wann sind die Einnahmen am höchsten? */
{
  const { neu } = ENTDECKEN;
  const { buehne, vermute, nurEinmal } = WERKBANK;
  // Bild und Bedienung stehen hier schon auf dem Tablet nebeneinander
  const werk = (ort, rechts) => {
    const o = WERKBANK.werk(ort, rechts);
    o.seite.parentElement.classList.add("mt-zwei");
    return o;
  };
  const { regler } = SZENE;
  const { pfeile, tabelle, de } = WERTE;
  const formel = s => `<p class="mt-gross">${TERM.html(s)}</p>`;
  const tafel = L =>
    `<table class="mt-werte"><tbody>${L.map(([n, w, k = ""]) => `<tr class="${k}"><th scope="row">${n}</th><td>${w}</td></tr>`).join("")}</tbody></table>`;
  const euro = n => `${n.toFixed(2).replace(".", ",")}\u00a0€`;
  const reihe = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  /* ---------- Der Springbrunnen ---------- */
  neu("t8-brunnen", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Aus der Düse schießt das Wasser im Bogen. <b>x</b> ist der Abstand von der Düse, <b>T(x)</b> die Höhe, beides in Dezimeter. Wo ist der Bogen am höchsten?",
          );
          B.tipp("Tipp auf die Zahlen. Zu jedem x kommt ein Pfeil dazu, der zum Wert zeigt.");
          const X = reihe(0, 6);
          const f = x => 9 - (x - 3) ** 2;
          const { links, seite } = werk(
            ort,
            `<div class="mt-breit">${formel("T(x) = −(x − 3)² + 9")}</div><div class="mg-wahl" role="group" aria-label="Zahl für x"><span>x =</span>${X.map(x => `<button type="button" data-x="${x}" aria-pressed="false">${x}</button>`).join("")}</div><p class="mt-rechnung" role="status"></p><div></div>`,
          );
          const [, , rechnung, platz] = seite.children;
          const war = new Set();
          const zeig = (alle = false) =>
            (links.innerHTML = pfeile(X, X.map(f), {
              von: -0.4,
              bis: 6.6,
              oben: 9.6,
              unten: 0,
              breite: 310,
              hoehe: 330,
              offen: x => !war.has(x),
              kurve: alle && f,
              mark: alle ? 3 : null,
              text: `Pfeile für x = ${[...war].join(", ")}`,
            }));
          const fragen = nurEinmal(() => {
            seite.querySelector(".mg-wahl").hidden = true;
            rechnung.hidden = true;
            X.forEach(x => war.add(x));
            zeig();
            B.frage(
              {
                f: "Gib den höchsten Punkt an.",
                art: "extrem",
                a: ["max", 9, 3],
                h: "Welcher Pfeil ist der längste? Lies seine Höhe ab und das x, bei dem er steht.",
                l: "Der höchste Wert ist 9, und zwar bei x = 3.",
              },
              {
                platz,
                danach() {
                  zeig(true);
                  B.sag(
                    "helm",
                    "Höchster Punkt: 9 dm hoch, 3 dm von der Düse entfernt. So ein Bogen gehört immer zu einem Term mit <b>x²</b>.",
                  );
                  B.weiter();
                },
              },
            );
          });
          seite.querySelectorAll("[data-x]").forEach(
            b =>
              (b.onclick = () => {
                const x = +b.dataset.x;
                war.add(x);
                b.setAttribute("aria-pressed", "true");
                rechnung.textContent =
                  `T(${x}) = −(${x} − 3)² + 9 = ${de(-((x - 3) ** 2))} + 9 = ${f(x)}`.replace(
                    "= 0 + 9",
                    "= 0 + 9",
                  );
                zeig();
                if (war.size > 4 && war.has(3)) fragen();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Zwischen zwei Pfosten hängt eine Kette durch. Diesmal gehört der Term <b>T(x) = 0,5(x − 4)² + 2</b> dazu. Was ist hier anders?",
          );
          const X = reihe(1, 7);
          const W = X.map(x => 0.5 * (x - 4) ** 2 + 2);
          const { links, seite } = werk(ort);
          links.innerHTML = `${pfeile(X, W, { von: -0.4, bis: 7.6, oben: 7, unten: 0, breite: 320, hoehe: 240, kurve: x => 0.5 * (x - 4) ** 2 + 2 })}<div class="mt-platz">${tabelle(X, W)}</div>`;
          B.frage(
            {
              f: "Gib den besonderen Punkt an.",
              art: "extrem",
              a: ["min", 2, 4],
              h: "Die Kette hängt in der Mitte am tiefsten. Welcher Pfeil ist am kürzesten?",
              l: "Der kleinste Wert ist 2, und zwar bei x = 4.",
            },
            {
              platz: seite,
              danach() {
                B.sag(
                  "helm",
                  "Einmal gibt es einen größten Wert, einmal einen kleinsten. Beides heißt <b>Extremwert</b>.",
                );
                B.weiter("Geht das ohne Tabelle?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Verändere den Term und vergleiche ihn mit dem Extremwert. Woran kannst du ihn ablesen?",
          );
          B.tipp("Verschieb erst nur den einen Regler, dann nur den anderen. Was ändert sich im Term?");
          const {
            links,
            seite,
            unten: platz,
          } = werk(
            ort,
            '<div></div><div class="mg-wahl" role="group" aria-label="Zeichen vor der Klammer"><span>vor der Klammer</span><button type="button" data-a="1" aria-pressed="true">+</button><button type="button" data-a="-1" aria-pressed="false">−</button></div><div></div><div></div>',
          );
          const [term, , r1, r2] = seite.children;
          let [a, m, n] = [1, 2, 3];
          const war = new Set();
          const zeichen = new Set();
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Woran erkennst du, ob es ein Minimum oder ein Maximum ist?",
                w: ["am Zeichen vor der Klammer", "am Zeichen in der Klammer", "an der letzten Zahl"],
                a: 0,
                kurz: true,
                h: "Tippe noch einmal auf + und − und sieh dir die Pfeile an.",
                l: "",
              },
              { platz, danach: () => B.weiter("Jetzt ohne Bild") },
            ),
          );
          const zeig = () => {
            const X = reihe(m - 3, m + 3).filter(x => x >= -1 && x <= 8);
            const f = x => a * (x - m) ** 2 + n;
            const Y = X.filter(x => f(x) <= 9.2 && f(x) >= -5.2);
            links.innerHTML = pfeile(Y, Y.map(f), {
              von: -1,
              bis: 8,
              unten: -5,
              oben: 9,
              breite: 310,
              hoehe: 320,
              yk: 2,
              kurve: f,
              mark: m,
              text: `Pfeile zum Term, Extremwert ${n} für x = ${m}`,
            });
            term.innerHTML = `${formel(`T(x) = ${a < 0 ? "−" : ""}${m ? `(x − ${m})²` : "x²"}${n ? ` ${n < 0 ? "−" : "+"} ${Math.abs(n)}` : ""}`)}${formel(`T<sub>${a < 0 ? "max" : "min"}</sub> = ${de(n)} für x = ${m}`)}`;
            war.add([a, m, n].join());
            zeichen.add(a);
          };
          const los = () => war.size > 4 && zeichen.size > 1 && fragen();
          const K = seite.querySelectorAll("[data-a]");
          K.forEach(
            b =>
              (b.onclick = () => {
                a = +b.dataset.a;
                K.forEach(x => x.setAttribute("aria-pressed", x == b));
                zeig();
                los();
              }),
          );
          regler(r1, { name: "nach rechts", von: 0, bis: 6, wert: m, text: v => v, los }, v => {
            m = v;
            zeig();
          });
          regler(r2, { name: "nach oben", von: -3, bis: 7, wert: n, text: v => de(v), los }, v => {
            n = v;
            zeig();
          });
          zeig();
        },
        (ort, B) => {
          B.sag("helm", "Achtung, in der Klammer steht diesmal ein Plus. Für welches x wird sie null?");
          B.frage(
            {
              f: `Gib den Extremwert an: T(x) = −(x + 6)² + 10`,
              art: "extrem",
              a: ["max", 10, -6],
              h: "x + 6 = 0. Welche Zahl musst du für x einsetzen?",
              l: "Die Klammer wird null für x = −6. Davor steht ein Minus, also ist 10 der größte Wert.",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Ein Quadrat ist nie negativ. Am kleinsten ist es, wenn die <b>Klammer null</b> wird. Dort sitzt der Extremwert. Steht ein Minus davor, ist es ein Maximum.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Vier Einer leihen ---------- */
  // Quadrat aus x², je k Streifen rechts und unten und so vielen Einern, wie da sind
  const quadrat = (k, da, o = {}) =>
    PLATTEN.bild({
      breit: { x: 1, 1: k },
      hoch: { x: 1, 1: k },
      hoehe: 290,
      breite: 330,
      x: 5.2,
      leer: (i, j, art) => art == "1" && (j - 1) * k + i - 1 >= da,
      text: `x², ${2 * k} Streifen und ${Math.min(da, k * k)} von ${k * k} Einern`,
      ...o,
    });
  neu("t8-ergaenzen", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Übrig sind eine Platte <b>x²</b>, 6 Streifen <b>x</b> und 5 <b>Einer</b>. Emre legt je 3 Streifen nach rechts und nach unten. Wird das Quadrat voll?",
          );
          const { links, seite } = werk(ort);
          links.innerHTML = quadrat(3, 5);
          B.frage(
            {
              f: "Wie viele Einer fehlen noch?",
              art: "wert",
              a: 4,
              x: [[9, "So viele Einer braucht die ganze Ecke. 5 liegen schon da."]],
              h: "Die Ecke ist 3 mal 3 Einer groß. 5 davon liegen schon.",
              l: "3 · 3 = 9 und 9 − 5 = 4",
            },
            {
              platz: seite,
              danach() {
                links.innerHTML = quadrat(3, 9);
                B.sag(
                  "plan",
                  "Ihr leiht euch 4 Einer aus. Damit sich nichts ändert, zieht ihr sie gleich wieder ab: <b>x² + 6x + 5 = x² + 6x + 9 − 4 = (x + 3)² − 4</b>",
                );
                B.weiter("Und bei mehr Streifen?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("plan", "Nimm mehr oder weniger Streifen. Wie viele Einer braucht die Ecke jedes Mal?");
          B.tipp("Die Streifen werden immer halbiert: eine Hälfte rechts, eine Hälfte unten.");
          const { links, seite } = werk(ort, "<div></div><div></div><div></div>");
          const [r1, werte, platz] = seite.children;
          let k = 3;
          const war = new Set([3]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Wie findest du die Zahl der Einer?",
                w: [
                  "Zahl vor x halbieren, das Ergebnis quadrieren",
                  "Zahl vor x quadrieren",
                  "Zahl vor x verdoppeln",
                ],
                a: 0,
                h: "Bei 8 Streifen liegen 4 rechts und 4 unten. Wie groß ist die Ecke?",
                l: "",
              },
              { platz, danach: () => B.weiter("Ohne Platten") },
            ),
          );
          const zeig = () => {
            links.innerHTML = quadrat(k, k * k, { gb: 10.2, gh: 10.2 });
            werte.innerHTML = formel(`x² + ${2 * k}x + ${k * k} = (x + ${k})²`);
          };
          regler(
            r1,
            {
              name: "Streifen x",
              von: 2,
              bis: 10,
              schritt: 2,
              wert: 2 * k,
              text: v => v,
              los: () => war.size > 2 && fragen(),
            },
            v => {
              k = v / 2;
              war.add(k);
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag("helm", "Der Trick funktioniert auch ohne Platten. Fülle die Lücken aus.");
          B.frage(
            {
              art: "luecken",
              m: '<span class="mt-schritte"><span>x² + 8x + 10</span><span>= x² + 8x + [[16]] − [[16]] + 10</span><span>= (x + [[4]])² − [[6]]</span></span>',
              v: ["x"],
              h: "Die Hälfte von 8 ist 4, und 4² = 16. Diese 16 kommt dazu und geht gleich wieder weg.",
              l: "8 : 2 = 4 und 4² = 16. Übrig bleibt −16 + 10 = −6.",
            },
            {
              danach() {
                B.sag(
                  "plan",
                  "Jetzt steht der Term in der Form mit der Klammer, und du kannst den Extremwert ablesen.",
                );
                B.weiter("Ablesen");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("plan", "Es gilt <b>x² + 8x + 10 = (x + 4)² − 6</b>.");
          B.frage(
            {
              f: "Gib den Extremwert von T(x) = x² + 8x + 10 an.",
              art: "extrem",
              a: ["min", -6, -4],
              h: "Für welches x wird die Klammer null? Und welcher Wert bleibt dann übrig?",
              l: "Die Klammer wird null für x = −4. Dann bleibt −6 übrig.",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Das heißt <b>quadratische Ergänzung</b>: Zahl vor x halbieren, quadrieren, dazuzählen und gleich wieder abziehen. So wird aus jedem x² + 8x + 10 ein Quadrat.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 20 m Zaun ---------- */
  // Garten mit Zaun: b Meter breit, h Meter hoch. wand: oben steht die Schulwand
  const garten = (b, h, u, wand = false, [B, H] = [9, 9]) => {
    const [W, V] = [Math.round(B * u + 74), Math.round(H * u + 46)];
    const [x, y] = [14, 14];
    const [w, k] = [b * u, h * u];
    const pfosten = (p, q) => `<circle cx="${p}" cy="${q}" r="5" class="mt-pfosten"/>`;
    const P = [];
    for (let i = 1; i < b; i++) P.push([x + i * u, y + k], ...(wand ? [] : [[x + i * u, y]]));
    for (let i = 1; i < h; i++) P.push([x, y + i * u], [x + w, y + i * u]);
    return `<svg viewBox="0 0 ${W} ${V}" class="mg mp-bild mw" style="--mb:${W}px" role="img" aria-label="Garten, ${de(b)} m mal ${de(h)} m${wand ? ", oben steht die Schulwand" : ""}"><rect x="${x}" y="${y}" width="${w}" height="${k}" fill="#cdebbd"/><path d="${wand ? `M${x} ${y}V${y + k}H${x + w}V${y}` : `M${x} ${y}H${x + w}V${y + k}H${x}Z`}" class="mt-zaun"/>${P.concat(
      wand
        ? []
        : [
            [x, y],
            [x + w, y],
          ],
      [
        [x, y + k],
        [x + w, y + k],
      ],
    )
      .map(p => pfosten(...p))
      .join(
        "",
      )}${wand ? `<rect x="2" y="3" width="${B * u + 24}" height="12" class="mt-wand"/>` : ""}<text x="${x + w / 2}" y="${y + k + 26}" font-size="17" class="mg-t">${de(b)} m</text><text x="${x + w + 12}" y="${y + k / 2 + 6}" font-size="17" class="mg-t mw-links">${de(h)} m</text></svg>`;
  };
  neu("t8-gehege", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Der Schulgarten wird eingezäunt, als Rechteck. Ihr habt genau <b>20 m Zaun</b>. Ist der Garten dann immer gleich groß?",
          );
          const { links, seite } = werk(ort);
          links.innerHTML = garten(8, 2, 24);
          vermute(seite, ["Ja, der Zaun ist ja immer gleich lang.", "Nein, es kommt auf die Form an."], () =>
            B.weiter("Ausprobieren"),
          );
        },
        (ort, B) => {
          B.sag("plan", "Verändere die Breite. Der Zaun bleibt 20 m lang. Was passiert mit der Fläche?");
          B.tipp("Geh in kleinen Schritten von ganz schmal bis ganz breit und beobachte die Pfeile.");
          const { links, seite, unten: platz } = werk(ort, "<div></div><div></div><div></div>");
          const [r1, werte, bild] = seite.children;
          let x = 2;
          const war = new Set([2]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Welches Rechteck hat die größte Fläche?",
                w: ["ein Quadrat", "ein langes, schmales Rechteck", "Alle sind gleich groß."],
                a: 0,
                kurz: true,
                h: "Welcher Pfeil ist der längste? Wie lang sind dort die beiden Seiten?",
                l: "",
              },
              { platz, danach: () => B.weiter("Und mit x?") },
            ),
          );
          const zeig = () => {
            links.innerHTML = garten(x, 10 - x, 24);
            werte.innerHTML = tafel([
              ["Zaun", `2 · ${x} m + 2 · ${10 - x} m = 20 m`],
              ["Fläche", `${x} · ${10 - x} = <b>${x * (10 - x)} m²</b>`, x == 5 ? "ja" : ""],
            ]);
            const X = reihe(1, 9);
            bild.innerHTML = pfeile(
              X,
              X.map(v => v * (10 - v)),
              {
                von: 0,
                bis: 9.5,
                unten: 0,
                oben: 26,
                breite: 310,
                hoehe: 170,
                yk: 10,
                name: "Fläche",
                offen: v => !war.has(v),
                mark: x,
                text: `Flächen für die Breiten ${[...war].sort().join(", ")} m`,
              },
            );
          };
          regler(
            r1,
            {
              name: "Breite",
              von: 1,
              bis: 9,
              wert: x,
              text: v => `${v} m`,
              los: () => war.size > 4 && war.has(5) && fragen(),
            },
            v => {
              x = v;
              war.add(v);
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag("helm", "Das rechnen wir nach. Eine Seite heißt <b>x</b>, der Zaun ist 20 m lang.");
          const { links, seite } = werk(ort);
          links.innerHTML = garten(4, 6, 24).replace("4 m<", "x<").replace("6 m<", "?<");
          B.frage(
            {
              f: "Wie lang ist die andere Seite?",
              art: "term",
              a: "10 − x",
              v: ["x"],
              x: [
                ["20 − x", "20 m ist der ganze Zaun. Länge und Breite zusammen sind nur halb so viel."],
                ["x − 10", "Umgekehrt: Von den 10 m geht x weg."],
                ["20 − 2x", "Das sind beide anderen Seiten zusammen. Wie lang ist eine davon?"],
              ],
              h: "Länge und Breite sind zusammen halb so lang wie der ganze Zaun, also 10 m.",
              l: "Beide Seiten zusammen sind 10 m lang. Für die andere bleibt 10 − x.",
            },
            {
              platz: seite,
              danach() {
                B.sag("plan", "Die Fläche ist also <b>A(x) = x · (10 − x)</b>. Wo ist das Maximum?");
                B.weiter("Quadratisch ergänzen");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("plan", "Multipliziere aus, klammere das Minus aus und ergänze quadratisch.");
          B.frage(
            {
              art: "luecken",
              m: '<span class="mt-schritte"><span>x · (10 − x)</span><span>= −x² + 10x</span><span>= −[x² − 10x + [[25]] − [[25]]]</span><span>= −(x − [[5]])² + [[25]]</span></span>',
              v: ["x"],
              h: "Die Hälfte von 10 ist 5, und 5² = 25. Das Minus vor der Klammer macht aus −25 am Ende + 25.",
              l: "10 : 2 = 5 und 5² = 25",
            },
            {
              danach() {
                B.sag(
                  "helm",
                  "A<sub>max</sub> = 25 m² für x = 5 m. Genau das Quadrat, das du beim Probieren gefunden hast!",
                );
                B.weiter("Noch mehr Platz?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "helm",
            "Toni hat eine Idee: Der Garten kommt direkt an die <b>Schulwand</b>. Dort braucht ihr keinen Zaun. Wie viel Platz gibt es jetzt höchstens?",
          );
          const { links, seite } = werk(ort, "<div></div><div></div><div></div>");
          const [r1, werte, platz] = seite.children;
          let x = 2;
          const war = new Set([2]);
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Wie groß ist der Garten höchstens?",
                art: "wert",
                e: "m²",
                a: 50,
                x: [
                  [25, "So groß war er ohne die Wand. Schieb weiter, bis die Fläche nicht mehr wächst."],
                  [5, "Das ist die Breite. Gefragt ist die Fläche."],
                ],
                h: "Schieb den Regler, bis die Fläche am größten ist.",
                l: "Bei x = 5 m ist der Garten 5 m mal 10 m groß, also 50 m².",
              },
              {
                platz,
                danach: () =>
                  B.sag(
                    "licht",
                    "Derselbe Zaun, doppelt so viel Platz! So löst du alle diese Aufgaben: <b>Term aufstellen, ausmultiplizieren, quadratisch ergänzen, ablesen.</b>",
                  ),
              },
            ),
          );
          const zeig = () => {
            links.innerHTML = garten(20 - 2 * x, x, 16, true, [18, 9]);
            werte.innerHTML = tafel([
              ["Zaun", `${x} m + ${x} m + ${20 - 2 * x} m = 20 m`],
              ["Fläche", `${x} · ${20 - 2 * x} = <b>${x * (20 - 2 * x)} m²</b>`, x == 5 ? "ja" : ""],
            ]);
          };
          regler(
            r1,
            {
              name: "weg von der Wand",
              von: 1,
              bis: 9,
              wert: x,
              text: v => `${v} m`,
              los: () => war.size > 3 && fragen(),
            },
            v => {
              x = v;
              war.add(v);
              zeig();
            },
          );
          zeig();
        },
      ],
      gut,
    ),
  );

  /* ---------- Der Kiosk ---------- */
  neu("t8-kiosk", (el, s, gut) =>
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "helm",
            "Am neuen Kiosk kostet eine Breze <b>1,20 €</b>. Jeden Tag werden 60 verkauft. Sami will den Preis senken. Nimmt der Kiosk dann weniger ein?",
          );
          vermute(
            ort,
            [
              "Ja, jede Breze bringt ja weniger Geld.",
              "Nein, es wird immer mehr, je billiger sie sind.",
              "Das kommt darauf an, wie weit der Preis sinkt.",
            ],
            () => B.weiter("Nachrechnen"),
          );
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Die Umfrage zeigt: Jedes Mal, wenn der Preis um 10 ct sinkt, werden <b>10 Brezen mehr</b> verkauft. Probier es aus.",
          );
          B.tipp("Schieb langsam weiter. Die Einnahmen wachsen nicht immer.");
          const { links, seite, unten: platz } = werk(ort, "<div></div><div></div>");
          const [r1, werte] = seite.children;
          let x = 0;
          const war = new Set([0]);
          const f = v => -v * v + 6 * v + 72;
          const fragen = nurEinmal(() =>
            B.frage(
              {
                f: "Bei welchem Preis nimmt der Kiosk am meisten ein?",
                w: [1.2, 1, 0.9, 0.6].map(euro),
                a: 2,
                kurz: true,
                h: "Welcher Pfeil ist der längste? Lies den Preis dazu in der Tabelle ab.",
                l: "",
              },
              {
                platz,
                danach() {
                  B.sag("helm", "Dreimal 10 ct billiger, und der Kiosk nimmt 81 € ein statt 72 €.");
                  B.weiter("Als Term");
                },
              },
            ),
          );
          const zeig = () => {
            const X = reihe(0, 8);
            links.innerHTML = pfeile(X, X.map(f), {
              von: -0.4,
              bis: 8.6,
              unten: 0,
              oben: 90,
              breite: 330,
              hoehe: 290,
              yk: 20,
              name: "Einnahmen in €",
              offen: v => !war.has(v),
              mark: x,
              text: `Einnahmen nach ${[...war].sort().join(", ")} Senkungen`,
            });
            const p = 1.2 - 0.1 * x;
            werte.innerHTML = tafel([
              ["Preis", euro(p)],
              ["verkauft", `${60 + 10 * x} Brezen`],
              ["Einnahmen", `${60 + 10 * x} · ${euro(p)} = <b>${f(x)} €</b>`, x == 3 ? "ja" : ""],
            ]);
          };
          regler(
            r1,
            {
              name: "gesenkt",
              von: 0,
              bis: 8,
              wert: x,
              text: v => `${v}-mal`,
              los: () => war.size > 4 && war.has(3) && fragen(),
            },
            v => {
              x = v;
              war.add(v);
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "plan",
            "Der Preis wird <b>x-mal</b> um 10 ct gesenkt. Stell den Term für die Einnahmen in Euro auf: Preis mal Anzahl.",
          );
          B.frage(
            {
              art: "luecken",
              m: '<span class="mt-schritte"><span>E(x) = (1,2 − [[0,1]]x) · ([[60]] + [[10]]x)</span></span>',
              v: ["x"],
              warum: ([p]) =>
                TERM.normal(p) == "10" ? "Gerechnet wird in Euro: 10 ct sind 0,1 €." : undefined,
              h: "Jedes Mal sinkt der Preis um 0,1 €, und es werden 10 Stück mehr. Am Anfang sind es 60 Stück.",
              l: "Preis: 1,2 − 0,1x. Anzahl: 60 + 10x",
            },
            {
              danach() {
                B.sag("plan", "Ausmultipliziert ist das <b>E(x) = −x² + 6x + 72</b>.");
                B.weiter("Wo ist das Maximum?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("helm", "Rechne im Heft nach: Klammere das Minus aus und ergänze quadratisch.");
          B.frage(
            {
              f: "E(x) = −x² + 6x + 72. Gib den Extremwert an.",
              art: "extrem",
              name: "E",
              e: ["€", ""],
              a: ["max", 81, 3],
              h: "−[x² − 6x − 72] und dann −[(x − 3)² − 9 − 72]",
              l: "−[x² − 6x − 72] = −[(x − 3)² − 81] = −(x − 3)² + 81",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Der Term bestätigt es: <b>81 € nach 3 Senkungen</b>. Mit der quadratischen Ergänzung findest du die beste Lösung, ohne alles auszuprobieren.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );
}

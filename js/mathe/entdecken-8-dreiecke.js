/* Werkstätten zu „Dreiecke“, Klasse 8 II/III. Alles spielt auf dem Schulfest: Aus Stangen, Seilen und Scheinwerfern entsteht
   eine Bühne. So ist eine Werkstatt aufgebaut: entdecken.js, bewegliche Zeichnungen: szene.js.

   d8-stangen     Dreiecksungleichung: Aus welchen drei Stangen wird ein Dreieck?
   d8-leiter      größerer Winkel, größere Seite gegenüber
   d8-schablone   deckungsgleiche Umrisse finden: schieben, drehen, umklappen
   d8-funk        Welche drei Maße legen ein Dreieck fest?
   d8-zirkel      Wo kann die dritte Ecke liegen? Der Kreis als Ortslinie
   d8-kran        zwei Seiten und der Winkel dazwischen
   d8-see         eine Breite im Maßstab bestimmen
   d8-peilung     eine Seite und zwei Winkel
   d8-pendel      zwei Seiten und ein Winkel gegenüber: null, eine oder zwei Lösungen */
{
  const { aus, misch, bis, z } = MZ;
  const { de, ab, mitte, weit, winkel, geraden, kreisGerade } = GEO;
  const { neu } = ENTDECKEN;
  const { regler } = SZENE;
  const S = ["a", "b", "c"];
  const W = ["α", "β", "γ"];
  const nb = t => t.replace(/ /g, "\u00a0");

  // Lange Antworten stehen jedes Mal in einer anderen Reihenfolge, kurze wie a, b, c bleiben geordnet
  const gemischt = t => {
    if (!t.w || t.x || t.w.every(w => w.length < 15)) return t;
    const w = misch(t.w);
    return { ...t, w, a: w.indexOf(t.w[t.a]) };
  };
  const buehne = (el, phasen, gut) =>
    ENTDECKEN.buehne(
      el,
      phasen.map(f => (ort, B) => f(ort, { ...B, frage: (t, o) => B.frage(gemischt(t), o) })),
      gut,
    );

  // Vermutung: Jede Antwort ist in Ordnung
  const vermute = (ort, L, danach) => {
    ort.innerHTML = `<div class="ma-wahl">${L.map(w => `<button type="button" aria-pressed="false">${w}</button>`).join("")}</div>`;
    const B = [...ort.querySelectorAll("button")];
    B.forEach(
      (b, i) =>
        (b.onclick = () => {
          B.forEach(x => {
            x.disabled = true;
            x.setAttribute("aria-pressed", x == b);
          });
          danach(i);
        }),
    );
  };
  // Platz links für die Zeichnung, rechts für Knöpfe und Ergebnisse
  const werk = (ort, rechts = "") => {
    ort.innerHTML = `<div class="mg-werk"><div></div><div>${rechts}</div></div><div class="ma-zweit"></div>`;
    const [links, seite] = ort.querySelector(".mg-werk").children;
    return { links, seite, unten: ort.querySelector(".ma-zweit") };
  };
  // Stange mit Rand, an den Enden ein Gelenk
  const stange = (f, P, Q, text, M, art = "") => {
    f.strecke(P, Q, "stange");
    f.strecke(P, Q, "stange-" + (art || "hell"));
    if (text) f.mass(P, Q, text, M, "fett", 15);
  };
  const gelenk = (f, P) => f.roh(`<circle cx="${f.p(P)[0]}" cy="${f.p(P)[1]}" r="7" class="mg-gelenk"/>`);

  /* ---------- Drei Stangen ---------- */
  neu("d8-stangen", (el, s, gut) => {
    const LAGER = [2, 3, 4, 5, 6, 7, 9];
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Im Anhänger liegen Stangen für die Bühne. Ida holt drei heraus: <b>3 m, 4 m und 9 m</b>. Was vermutest du: Kann sie daraus ein Dreieck bauen?",
          );
          B.tipp("Hier kannst du nichts falsch machen. Gleich probierst du es aus.");
          vermute(
            ort,
            ["Ja, aus drei Stangen wird immer ein Dreieck.", "Nein, mit diesen drei geht es nicht."],
            () => {
              B.sag("funk", "Gut, merk dir deine Vermutung. Jetzt gehst du selbst ans Lager.");
              B.weiter("Ausprobieren");
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Tippe drei Stangen an und klapp die beiden kürzeren hoch. Finde <b>zwei</b> Dreiecke und <b>zweimal</b> drei Stangen, mit denen es nicht klappt.",
          );
          B.tipp(
            "Nimm einmal drei Stangen, die fast gleich lang sind. Und danach zwei ganz kurze mit einer langen.",
          );
          const { links, seite } = werk(
            ort,
            `<div class="mg-lager" role="group" aria-label="Stangen">${LAGER.map(n => `<button type="button" data-n="${n}" aria-pressed="false"><span>${n} m</span><i style="width:${n * 10}%"></i></button>`).join("")}<button type="button" data-hoch disabled>Hochklappen</button></div>`,
          );
          links.innerHTML = `<div></div><p class="mg-sagt" role="status"></p><div class="mg-fund"><p><b>Dreieck:</b> <span data-ja>noch keins</span></p><p><b>Kein Dreieck:</b> <span data-nein>noch keins</span></p></div>`;
          const sagt = links.querySelector(".mg-sagt");
          const hoch = seite.querySelector("[data-hoch]");
          const K = [...seite.querySelectorAll("[data-n]")];
          const fund = { ja: [], nein: [] };
          let L = [];
          let g = [0, 0]; // Winkel der beiden kürzeren Stangen
          let luecke = false;
          let fertig = false; // Diese drei sind schon probiert

          const bild = SZENE(
            links.firstElementChild,
            {
              breite: 600,
              hoehe: 300,
              um: [
                [-0.2, -0.8],
                [9.2, 4.9],
              ],
              rand: 10,
              text: "Die gewählten Stangen",
            },
            f => {
              f.strecke([-0.6, -0.16], [9.6, -0.16], "boden");
              if (L.length < 3) {
                L.forEach((n, i) => stange(f, [(9 - n) / 2, i * 1.1], [(9 + n) / 2, i * 1.1], "", [0, 0]));
                L.forEach((n, i) => f.text([4.5, i * 1.1 + 0.5], n + " m", "fett"));
                return;
              }
              const [p, q, r] = [...L].sort((x, y) => x - y);
              const A = [(9 - r) / 2, 0];
              const C = [(9 + r) / 2, 0];
              const P = ab(A, g[0], p);
              const Q = ab(C, 180 - g[1], q);
              const M = [4.5, g[0] > 1 ? 0.4 : -9]; // liegen sie flach, stehen die Zahlen darüber
              stange(f, A, C, "", M, "blau");
              f.text([4.5, -0.55], `${r} m`, "fett");
              stange(f, A, P, `${p} m`, M);
              stange(f, C, Q, `${q} m`, M);
              [A, C, P, Q].forEach(X => gelenk(f, X));
              if (luecke) {
                f.strecke(P, Q, "rotdick");
                f.text([(P[0] + Q[0]) / 2, 0.75], `${r - p - q} m fehlen`, "rot");
              }
            },
          );

          const zeig = () => {
            K.forEach(b => b.setAttribute("aria-pressed", L.includes(+b.dataset.n)));
            hoch.disabled = L.length < 3 || fertig;
            bild.neu();
          };
          K.forEach(
            b =>
              (b.onclick = () => {
                const n = +b.dataset.n;
                if (fertig) {
                  L = [];
                  fertig = false;
                }
                g = [0, 0];
                luecke = false;
                if (L.includes(n)) L = L.filter(x => x != n);
                else if (L.length < 3) L.push(n);
                sagt.textContent =
                  L.length < 3 ? "" : "Die längste liegt unten. Klapp die beiden anderen hoch!";
                sagt.className = "mg-sagt";
                zeig();
              }),
          );
          hoch.onclick = () => {
            const [p, q, r] = [...L].sort((x, y) => x - y);
            const d = GEO.dreiecke({ a: q, b: p, c: r }).D[0];
            fertig = true;
            hoch.disabled = true;
            K.forEach(b => (b.disabled = true));
            bild.lauf(
              1300,
              t => {
                const e = t * t * (3 - 2 * t);
                g = d ? [d.α * e, d.β * e] : [38, 38].map(x => x * Math.sin(Math.PI * e));
              },
              () => {
                luecke = p + q < r;
                bild.neu();
                K.forEach(b => (b.disabled = false));
                const name = `${p}, ${q}, ${r}`;
                const F = fund[d ? "ja" : "nein"];
                const alt = F.includes(name);
                if (!alt) F.push(name);
                sagt.className = "mg-sagt " + (d ? "gut" : "");
                sagt.innerHTML = alt
                  ? "Die drei hattest du schon."
                  : d
                    ? "Die Enden treffen sich: ein Dreieck!"
                    : luecke
                      ? "Es bleibt eine Lücke. Die beiden kürzeren reichen nicht."
                      : "Die Enden treffen sich nur, wenn alles flach liegt. Das ist kein Dreieck.";
                for (const k of ["ja", "nein"])
                  if (fund[k].length)
                    links.querySelector(`[data-${k}]`).innerHTML = fund[k]
                      .map(x => `<i>${nb(x)}</i>`)
                      .join(" ");
                if (fund.ja.length >= 2 && fund.nein.length >= 2 && !alt) {
                  B.sag(
                    "funk",
                    "Zwei Dreiecke und zwei Fehlversuche, das reicht. Vergleiche: Woran liegt es?",
                  );
                  B.weiter("Ich weiß, woran es liegt");
                }
              },
            );
          };
          bild.neu();
        },
        (ort, B) => {
          B.sag("funk", "Wie siehst du schon <b>vorher</b>, ob drei Stangen ein Dreieck ergeben?");
          B.frage(
            {
              f: "",
              w: [
                "Die beiden kürzeren müssen zusammen länger sein als die längste.",
                "Alle drei müssen ungefähr gleich lang sein.",
                "Die längste darf höchstens doppelt so lang sein wie die kürzeste.",
              ],
              a: 0,
              h: "3 m, 7 m und 9 m ergeben ein Dreieck, 2 m, 6 m und 9 m nicht. Rechne die beiden kürzeren zusammen.",
              l: "",
            },
            {
              danach() {
                B.sag("funk", "Genau. Und was ist mit Idas Stangen vom Anfang?");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("funk", "Ida hatte <b>3 m, 4 m und 9 m</b>. Jetzt weißt du, warum das nichts wird.");
          B.frage(
            {
              f: "Ida tauscht nur die 9-m-Stange aus. Wie lang darf die neue höchstens sein, wenn es nur ganze Meter gibt?",
              a: 6,
              e: "m",
              x: [[7, "3 + 4 = 7. Mit genau 7 m liegt alles flach auf dem Boden."]],
              h: "Die neue Stange muss kürzer sein als 3 m und 4 m zusammen.",
              l: "3 + 4 = 7. Die dritte Stange muss kürzer sein, also höchstens 6 m.",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Zwei Seiten sind zusammen immer <b>länger</b> als die dritte. Diese Regel heißt <b>Dreiecksungleichung</b>.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Stehleiter und freies Dreieck ---------- */
  const FARBE = { a: "blau", b: "gruen", c: "rot", α: "neu", β: "gruen", γ: "rot" };
  neu("d8-leiter", (el, s, gut) => {
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Für die Scheinwerfer brauchst du eine Stehleiter. Klapp sie auf und beobachte die Strecke <b>c</b> am Boden.",
          );
          B.tipp("Schieb den Regler ganz nach rechts und wieder zurück.");
          const { links, seite } = werk(ort, "<div></div><div></div>");
          const [platz, frage] = seite.children;
          let w = 20;
          let min = 20;
          let max = 20;
          let gefragt = false;
          const bild = SZENE(
            links,
            {
              breite: 560,
              hoehe: 290,
              um: [
                [-3.4, -0.6],
                [3.4, 3.5],
              ],
              rand: 8,
              text: "Stehleiter mit dem Winkel γ an der Spitze",
            },
            f => {
              const C = [0, 3.1 * Math.cos((w * Math.PI) / 360)];
              const A = ab(C, 270 - w / 2, 3.1);
              const E = ab(C, 270 + w / 2, 3.1);
              f.strecke([-3.6, -0.08], [3.6, -0.08], "boden");
              f.winkel(C, A, E, `${w}°`, "rot");
              stange(f, A, C);
              stange(f, E, C);
              gelenk(f, C);
              f.strecke(A, E, "rot");
              f.mass(A, E, `c = ${de(weit(A, E))} m`, C, "rot");
            },
          );
          regler(
            platz,
            { name: "Winkel γ", von: 20, bis: 140, schritt: 5, wert: 20, text: v => v + "°" },
            v => {
              w = v;
              min = Math.min(min, v);
              max = Math.max(max, v);
              bild.neu();
              if (gefragt || max < 90) return;
              gefragt = true;
              B.frage(
                {
                  f: "Was passiert mit c, wenn der Winkel γ gegenüber größer wird?",
                  w: ["c wird länger", "c wird kürzer", "c bleibt gleich"],
                  a: 0,
                  kurz: true,
                  h: "Schieb den Regler langsam nach rechts und lies dabei die Länge von c ab.",
                  l: "",
                },
                { platz: frage, danach: () => B.weiter() },
              );
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Bei der Leiter sind zwei Seiten gleich lang. Gilt das auch für <b>jedes</b> Dreieck? Zieh an den Ecken und erledige die drei Aufträge.",
          );
          B.tipp(
            "Jeder Winkel hat dieselbe Farbe wie die Seite gegenüber. Soll ein Winkel groß werden, schieb seine Ecke näher an die Seite gegenüber.",
          );
          const E = { A: [1, 0.8], B: [8.6, 0.8], C: [3, 4.6] };
          const AUFTRAG = [
            ["Mach α zum größten Winkel.", d => d.α > d.β + 2 && d.α > d.γ + 2],
            ["Mach b zur kürzesten Seite.", d => d.b < d.a - 0.2 && d.b < d.c - 0.2],
            ["Mach γ größer als 90°.", d => d.γ > 91],
          ];
          const { links, seite } = werk(
            ort,
            `<div class="mg-reihen"><p><b>Seiten</b><span data-s></span></p><p><b>Winkel</b><span data-w></span></p></div><ol class="mg-auftrag">${AUFTRAG.map(([t]) => `<li>${t}</li>`).join("")}</ol>`,
          );
          const erledigt = new Set();
          const mass = () => ({
            a: weit(E.B, E.C),
            b: weit(E.A, E.C),
            c: weit(E.A, E.B),
            α: winkel(E.A, E.B, E.C),
            β: winkel(E.B, E.C, E.A),
            γ: winkel(E.C, E.A, E.B),
          });
          const reihe = (L, d, e) =>
            [...L]
              .sort((x, y) => d[y] - d[x])
              .map(
                k =>
                  `<i class="t-${{ neu: "blau" }[FARBE[k]] || FARBE[k]}">${k}</i><small>${e(d[k])}</small>`,
              )
              .join("<em>&gt;</em>");
          const zieh = X => P => {
            const alt = E[X];
            E[X] = [Math.min(9.3, Math.max(0.3, P[0])), Math.min(5.3, Math.max(0.3, P[1]))];
            const d = mass();
            // kein flaches Dreieck, und die Ecken bleiben in ihrer Reihenfolge
            const [A, C, D] = [E.A, E.B, E.C];
            const fl = (C[0] - A[0]) * (D[1] - A[1]) - (C[1] - A[1]) * (D[0] - A[0]);
            if (fl < 3.2 || Math.min(d.a, d.b, d.c) < 1.2) E[X] = alt;
          };
          const bild = SZENE(
            links,
            {
              breite: 600,
              hoehe: 350,
              um: [
                [0, 0],
                [9.6, 5.6],
              ],
              rand: 8,
              text: "Dreieck mit drei Ecken zum Ziehen",
              zieh: { A: zieh("A"), B: zieh("B"), C: zieh("C") },
              losgelassen: pruef,
            },
            f => {
              const M = mitte(E.A, E.B, E.C);
              const d = mass();
              f.flaeche([E.A, E.B, E.C]);
              f.winkel(E.A, E.B, E.C, "α", "neu");
              f.winkel(E.B, E.C, E.A, "β", "gruen");
              f.winkel(E.C, E.A, E.B, "γ", "rot");
              S.forEach(k => {
                const [P, Q] = [...GEO.ENDEN[k]].map(X => E[X]);
                f.strecke(P, Q, FARBE[k]);
                f.mass(P, Q, k, M, FARBE[k]);
              });
              Object.keys(E).forEach(X => {
                f.griff(E[X], X, "Ecke " + X);
                f.ecke(E[X], X, M, "", 25);
              });
              seite.querySelector("[data-s]").innerHTML = reihe(S, d, x => de(x));
              seite.querySelector("[data-w]").innerHTML = reihe(W, d, x => Math.round(x) + "°");
            },
          );
          function pruef() {
            const d = mass();
            AUFTRAG.forEach(([, f], i) => {
              if (erledigt.has(i) || !f(d)) return;
              erledigt.add(i);
              seite.querySelectorAll("li")[i].classList.add("ja");
            });
            if (erledigt.size == AUFTRAG.length) {
              B.sag(
                "funk",
                "Alles erledigt! Schau rechts auf die beiden Reihen. Zieh ruhig noch ein bisschen weiter.",
              );
              B.weiter("Mir ist etwas aufgefallen");
            }
          }
          bild.neu();
        },
        (ort, B) => {
          B.sag("funk", "Die Seiten waren der Länge nach geordnet, die Winkel der Größe nach.");
          B.frage(
            {
              f: "Was war bei jedem Dreieck gleich?",
              w: [
                "Der längsten Seite liegt der größte Winkel gegenüber, der kürzesten der kleinste.",
                "Der größte Winkel liegt direkt neben der längsten Seite.",
                "Die Winkel haben mit den Seiten nichts zu tun.",
              ],
              a: 0,
              h: "Seite und Winkel gegenüber hatten dieselbe Farbe. Wie waren die Farben in den beiden Reihen geordnet?",
              l: "",
            },
            {
              danach() {
                B.sag("funk", "Stimmt. Damit kannst du Seiten vergleichen, ohne sie zu messen.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("funk", "Probier es gleich: In einem Dreieck ist α = 50°, β = 70° und γ = 60°.");
          B.frage(
            {
              f: "Welche Seite ist am längsten?",
              w: ["a", "b", "c"],
              a: 1,
              h: "Der größte Winkel ist β. Welche Seite liegt ihm gegenüber?",
              l: "β ist der größte Winkel, also ist b am längsten.",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Der größeren Seite liegt immer der <b>größere Winkel</b> gegenüber. Und umgekehrt.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Schablone ---------- */
  const drehe = E => E.map(([x, y]) => [-y, x]);
  const kippe = E => E.map(([x, y]) => [-x, y]);
  const anNull = E => {
    const x = Math.min(...E.map(p => p[0]));
    const y = Math.min(...E.map(p => p[1]));
    return E.map(p => [p[0] - x, p[1] - y]);
  };
  const setz = (E, [x, y]) => anNull(E).map(p => [p[0] + x, p[1] + y]);
  const gleichePunkte = (E, F) => E.every(p => F.some(q => p[0] == q[0] && p[1] == q[1]));
  neu("d8-schablone", (el, s, gut) => {
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Auf der Bühne liegen vier Platten. Die blaue Schablone passt nur auf <b>zwei</b> davon genau. Zieh sie hin, dreh sie oder klapp sie um.",
          );
          B.tipp(
            "Vergleiche zuerst mit den Augen: Wie viele Kästchen ist die lange Seite lang? Und die kurze?",
          );
          const F = aus([
            [
              [0, 0],
              [4, 0],
              [3, 2],
              [0, 3],
            ],
            [
              [0, 0],
              [3, 0],
              [4, 2],
              [1, 3],
            ],
            [
              [0, 0],
              [4, 1],
              [2, 3],
              [0, 2],
            ],
          ]);
          const schief = k => F.map((p, i) => (i == k ? [p[0], p[1] + (p[1] > 1 ? -1 : 1)] : p));
          // Zwei Platten passen: eine nur gedreht, eine umgeklappt. Die beiden anderen haben eine verrutschte Ecke
          const PLATZ = misch([0, 1, 2, 3]); // oben links, oben rechts, unten links, unten rechts
          const L = [drehe(F), drehe(drehe(kippe(F))), drehe(drehe(schief(3))), kippe(schief(2))]
            .map((E, i) => ({
              platz: PLATZ[i],
              E: setz(
                E,
                [
                  [5, 5],
                  [10, 5],
                  [5, 0],
                  [10, 0],
                ][PLATZ[i]],
              ),
            }))
            .sort((p, q) => p.platz - q.platz);
          let form = F; // gedreht und umgeklappt
          let ort0 = [0, 4]; // linke untere Ecke
          let umgeklappt = false;
          const da = new Set();
          const { links, seite } = werk(
            ort,
            '<button type="button" class="hell" data-dreh>Drehen</button><button type="button" class="hell" data-um>Umklappen</button><p class="mg-sagt" role="status"></p>',
          );
          const sagt = seite.querySelector(".mg-sagt");
          const jetzt = () => setz(form, ort0);
          const bild = SZENE(
            links,
            {
              breite: 600,
              hoehe: 392,
              um: [
                [-0.2, -0.2],
                [14.2, 9.2],
              ],
              rand: 6,
              rast: 1,
              text: "Gitter mit vier gelben Platten und einer blauen Schablone",
              zieh: {
                s(P) {
                  const E = jetzt();
                  const M = mitte(...E);
                  const b = Math.max(...E.map(p => p[0])) - ort0[0];
                  const h = Math.max(...E.map(p => p[1])) - ort0[1];
                  ort0 = [
                    Math.min(14 - b, Math.max(0, Math.round(ort0[0] + P[0] - M[0]))),
                    Math.min(9 - h, Math.max(0, Math.round(ort0[1] + P[1] - M[1]))),
                  ];
                },
              },
              losgelassen: pruef,
            },
            f => {
              GEO.koordinaten(f, 0, 14, 0, 9, "gitter");
              L.forEach((p, i) => {
                f.vieleck(p.E, da.has(i) ? "gruen" : "gelb");
                f.text(mitte(...p.E), da.has(i) ? "✓" : i + 1, "fett");
              });
              const E = jetzt();
              f.flaeche(E, "schablone");
              f.vieleck(E, "ohne", "blau");
              f.griff(mitte(...E), "s", "Schablone");
            },
          );
          function pruef() {
            const i = L.findIndex(p => gleichePunkte(jetzt(), p.E));
            if (i < 0 || da.has(i)) return;
            da.add(i);
            bild.neu();
            sagt.className = "mg-sagt gut";
            sagt.textContent = `Platte ${i + 1} passt genau${umgeklappt ? ", aber erst umgeklappt" : ""}.`;
            dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
            if (da.size == 2) {
              B.sag("funk", "Beide gefunden! Bei den anderen zwei liegt immer eine Ecke daneben.");
              B.weiter();
            }
          }
          seite.querySelector("[data-dreh]").onclick = () => {
            form = drehe(form);
            sagt.textContent = "";
            drin();
          };
          seite.querySelector("[data-um]").onclick = () => {
            form = kippe(form);
            umgeklappt = !umgeklappt;
            sagt.textContent = "";
            drin();
          };
          // Nach dem Drehen nicht über den Rand hinaus
          const drin = () => {
            const E = anNull(form);
            ort0 = [
              Math.min(ort0[0], 14 - Math.max(...E.map(p => p[0]))),
              Math.min(ort0[1], 9 - Math.max(...E.map(p => p[1]))),
            ];
            bild.neu();
            pruef();
          };
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Figuren, die genau aufeinanderpassen, heißen <b>deckungsgleich</b> oder <b>kongruent</b>.",
          );
          B.frage(
            {
              f: "Welche Bewegung hast du gerade <b>nicht</b> gebraucht?",
              w: ["verschieben", "drehen", "umklappen", "vergrößern"],
              a: 3,
              kurz: true,
              h: "Überlege, was die Schablone alles durfte.",
              l: "Beim Vergrößern würden die Seiten länger. Dann passt nichts mehr.",
            },
            {
              danach() {
                B.sag("funk", "Genau: Die Größe bleibt immer gleich.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Levi sägt eine Platte nach. Sie soll zu einer Platte auf der Bühne <b>kongruent</b> werden. Die hat eine 4 m lange Seite und daneben einen Winkel von 70°.",
          );
          B.frage(
            {
              f: "Was weißt du über Levis Platte?",
              w: [
                "Sie hat auch eine 4 m lange Seite und daneben einen Winkel von 70°.",
                "Der Winkel stimmt überein, aber die Seite kann auch 5 m lang sein.",
                "Sie muss genauso herum liegen wie die Platte auf der Bühne.",
              ],
              a: 0,
              h: "Lege beide Platten in Gedanken aufeinander. Was liegt dann aufeinander?",
              l: "",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Bei <b>kongruenten</b> Figuren sind entsprechende Seiten gleich lang und entsprechende Winkel gleich groß.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Drei Maße durchsagen ---------- */
  neu("d8-funk", (el, s, gut) => {
    const d = GEO.dreiecke({ a: 5, b: 7, c: 8 }).D[0];
    const zahl = k => (S.includes(k) ? `${d[k]} m` : `${Math.round(d[k])}°`);
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Levi baut in der Werkstatt genau dieses Dreieck noch einmal. Der Funk ist schlecht: Du kannst nur <b>drei</b> Maße durchsagen. Welche nimmst du?",
          );
          B.tipp(
            "Probiere verschiedene Mischungen aus: nur Seiten, nur Winkel, zwei Seiten und ein Winkel, eine Seite und zwei Winkel.",
          );
          const { links, seite } = werk(
            ort,
            `<div class="mg-masse" role="group" aria-label="Maße">${[...S, ...W].map(k => `<button type="button" data-k="${k}" aria-pressed="false">${k} = ${nb(zahl(k))}</button>`).join("")}</div><button type="button" data-funk disabled>Durchsagen</button><div class="mg-fund"><p><b>Reicht:</b> <span data-ja>noch nichts</span></p><p><b>Reicht nicht:</b> <span data-nein>noch nichts</span></p></div>`,
          );
          links.innerHTML = '<div></div><p class="mg-sagt" role="status"></p>';
          const sagt = links.querySelector(".mg-sagt");
          const funk = seite.querySelector("[data-funk]");
          const fund = { ja: [], nein: [] };
          let K = [];
          let D = null; // was Levi daraus baut
          const male = (f, e, x, art, name) => {
            const E = GEO.ecken(e);
            const P = ["A", "B", "C"].map(X => GEO.schieb(E[X], [x, 0]));
            f.vieleck(P, art);
            if (name) f.text(GEO.schieb(mitte(...P), [0, -0.1]), name, "klein");
            return P;
          };
          const bild = SZENE(
            links.firstElementChild,
            {
              breite: 620,
              hoehe: 290,
              um: [
                [-0.6, -0.9],
                [18.2, 5.4],
              ],
              rand: 6,
              text: "Links das Dreieck auf der Bühne, rechts das von Levi",
            },
            f => {
              const P = male(f, d, 0, "blau");
              const M = mitte(...P);
              S.forEach(k =>
                f.mass(...[...GEO.ENDEN[k]].map(X => P["ABC".indexOf(X)]), k, M, K.includes(k) ? "gelb" : ""),
              );
              W.forEach((k, i) =>
                f.winkel(P[i], P[(i + 1) % 3], P[(i + 2) % 3], k, K.includes(k) ? "geg" : "recht2"),
              );
              f.text([4, 5.2], "Bühne", "fett");
              f.text([13.6, 5.2], "Levis Werkstatt", "fett");
              if (!D) return f.text([13.6, 2], "?", "riesig");
              D.forEach(([e, x, art, name]) => male(f, e, x, art, name));
            },
          );
          seite.querySelectorAll("[data-k]").forEach(
            b =>
              (b.onclick = () => {
                const k = b.dataset.k;
                if (D) {
                  K = [];
                  D = null;
                  sagt.textContent = "";
                }
                if (K.includes(k)) K = K.filter(x => x != k);
                else if (K.length < 3) K.push(k);
                seite
                  .querySelectorAll("[data-k]")
                  .forEach(x => x.setAttribute("aria-pressed", K.includes(x.dataset.k)));
                funk.disabled = K.length < 3;
                bild.neu();
              }),
          );
          funk.onclick = () => {
            funk.disabled = true;
            const r = GEO.dreiecke(Object.fromEntries(K.map(k => [k, d[k]])));
            const echt = e => S.every(k => Math.abs(e[k] - d[k]) < 0.01);
            const mal = (e, m) => ({ ...e, a: e.a * m, b: e.b * m, c: e.c * m });
            let t;
            if (r.viele) {
              D = [
                [mal(d, 0.28), 9.5, "rot", ""],
                [mal(d, 0.48), 12, "rot", ""],
                [mal(d, 0.25), 16.1, "rot", ""],
              ];
              t = "Levi kann große und kleine Dreiecke bauen. Die Form stimmt, die Größe nicht.";
            } else if (r.D.length == 2) {
              const o = r.D.find(e => !echt(e));
              D = [
                [mal(d, 0.56), 9.5, "gruen", ""],
                [mal(o, 0.56), 14.9, "rot", ""],
              ];
              t = "Levi findet <b>zwei</b> verschiedene Dreiecke mit diesen Maßen. Welches ist gemeint?";
            } else {
              D = [[d, 9.6, "gruen", ""]];
              t = "Levi kann nur dieses eine Dreieck bauen. Es passt!";
            }
            const ja = D.length == 1;
            const F = fund[ja ? "ja" : "nein"];
            const name = [...S, ...W].filter(k => K.includes(k)).join(", ");
            if (!F.includes(name)) F.push(name);
            sagt.className = "mg-sagt " + (ja ? "gut" : "falsch");
            sagt.innerHTML = t;
            for (const k of ["ja", "nein"])
              if (fund[k].length)
                seite.querySelector(`[data-${k}]`).innerHTML = fund[k].map(x => `<i>${nb(x)}</i>`).join(" ");
            bild.neu();
            if (fund.ja.length >= 3 && fund.nein.length) {
              B.sag(
                "funk",
                "Gut gefunkt! Manche drei Maße reichen, andere nicht. Das schauen wir uns genauer an.",
              );
              B.weiter();
            } else if (fund.ja.length >= 3)
              B.sag(
                "funk",
                "Das klappt ja immer! Oder findest du auch drei Maße, bei denen Levi ein <b>falsches</b> Dreieck bauen könnte?",
              );
          };
        },
        (ort, B) => {
          B.sag("funk", "Nuri sagt Levi nur die drei <b>Winkel</b> durch: 38°, 60° und 82°.");
          B.frage(
            {
              f: "Was kann dabei schiefgehen?",
              w: [
                "Levis Dreieck hat die richtige Form, kann aber viel zu klein oder zu groß werden.",
                "Gar nichts, drei Maße reichen immer.",
                "Levis Dreieck bekommt einen vierten Winkel.",
              ],
              a: 0,
              h: "Ein kleines und ein großes Geodreieck haben dieselben Winkel.",
              l: "",
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Immer klappt es bei vier Sorten. Sie haben Kurznamen: <b>S</b> steht für Seite, <b>W</b> für Winkel.",
          );
          B.frage(
            {
              f: "Wie heißt: zwei Seiten und der Winkel <b>zwischen</b> ihnen?",
              w: ["SSS", "SWS", "WSW"],
              a: 1,
              h: "Lies der Reihe nach: Seite, dann der Winkel dazwischen, dann die andere Seite.",
              l: "Seite, Winkel, Seite: SWS",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Drei Maße genügen, wenn es die <b>richtigen</b> sind: SSS, SWS, WSW und noch ein vierter Fall. Den siehst du im Video.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Wo liegt die dritte Ecke? ---------- */
  neu("d8-zirkel", (el, s, gut) => {
    const A = [0, 0];
    const C = [5, 0];
    const UM = [
      [-4.5, -4.3],
      [8.6, 4.3],
    ];
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Zwei Masten stehen bei A und B. Der dritte soll genau <b>4 m von A</b> entfernt sein. Tippe auf alle Stellen, an denen er stehen könnte.",
          );
          B.tipp(
            "Nach jedem Tippen siehst du den Abstand. Rück näher an A heran oder weiter weg, bis es 4 m sind.",
          );
          const { links, seite } = werk(ort, '<p class="mg-sagt" role="status"></p>');
          const sagt = seite.querySelector(".mg-sagt");
          const L = [];
          let daneben = null;
          let fertig = false;
          let t = 0;
          const bild = SZENE(
            links,
            {
              breite: 600,
              hoehe: 390,
              um: UM,
              rand: 4,
              text: "Platz mit den Masten A und B",
              tippe(P) {
                if (fertig) return;
                const r = weit(A, P);
                if (r < 0.4) return;
                if (Math.abs(r - 4) > 0.28) {
                  daneben = P;
                  sagt.className = "mg-sagt";
                  sagt.textContent = r > 4 ? "Zu weit weg von A." : "Zu nah an A.";
                  return bild.neu();
                }
                daneben = null;
                const Q = ab(A, GEO.richtung(A, P), 4);
                if (L.some(X => weit(X, Q) < 0.7)) {
                  sagt.className = "mg-sagt";
                  sagt.textContent = "Passt. Such auch an ganz anderen Stellen.";
                  return bild.neu();
                }
                L.push(Q);
                sagt.className = "mg-sagt gut";
                sagt.textContent = `Genau 4 m! ${L.length < 7 ? `Noch ${7 - L.length}.` : ""}`;
                bild.neu();
                if (L.length < 7) return;
                fertig = true;
                bild.lauf(
                  1400,
                  x => (t = x),
                  () => {
                    B.sag(
                      "funk",
                      "Siehst du es? Alle passenden Stellen liegen auf einem <b>Kreis um A</b>. Genau den zeichnet dein Zirkel.",
                    );
                    B.weiter();
                  },
                );
              },
            },
            f => {
              f.roh(`<rect width="600" height="390" class="mg-wiese"/>`);
              if (t) {
                if (t == 1) f.kreis(A, 4, "blau");
                else f.bogen(A, 4, 0, t * 359.9, "blau");
              }
              if (daneben) {
                f.strecke(A, daneben, "strich");
                f.punkt(daneben, "grau");
                f.mass(A, daneben, `${de(weit(A, daneben))} m`, [0, -9]);
              }
              L.forEach(P => f.punkt(P, "gruen"));
              f.punkt(A);
              f.ecke(A, "A", [1, 0.4]);
              f.punkt(C);
              f.ecke(C, "B", [4, 0.4]);
            },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Jetzt kommt noch etwas dazu: Der dritte Mast C soll auch genau <b>3 m von B</b> entfernt sein. Tippe auf die Stellen, an denen <b>beides</b> stimmt.",
          );
          B.tipp("Der blaue Kreis ist 4 m von A entfernt, der rote 3 m von B. Wo gilt beides?");
          const X = GEO.kreise(A, 4, C, 3);
          const da = new Set();
          const { links, seite } = werk(ort, '<p class="mg-sagt" role="status"></p>');
          const sagt = seite.querySelector(".mg-sagt");
          const bild = SZENE(
            links,
            {
              breite: 600,
              hoehe: 390,
              um: UM,
              rand: 4,
              text: "Kreis mit 4 m um A und Kreis mit 3 m um B",
              tippe(P) {
                const i = X.findIndex(Q => weit(P, Q) < 0.7);
                if (i < 0) {
                  sagt.className = "mg-sagt";
                  sagt.textContent = `Hier sind es ${de(weit(A, P))} m bis A und ${de(weit(C, P))} m bis B.`;
                  return;
                }
                da.add(i);
                sagt.className = "mg-sagt gut";
                sagt.textContent =
                  da.size == 2 ? "Beide gefunden!" : "Das ist eine Stelle. Gibt es noch eine?";
                bild.neu();
                if (da.size == 2) B.weiter();
              },
            },
            f => {
              f.roh(`<rect width="600" height="390" class="mg-wiese"/>`);
              f.kreis(A, 4, "blau");
              f.kreis(C, 3, "rot");
              da.forEach(i => f.vieleck([A, C, X[i]], i ? "gelb" : "gruen"));
              da.forEach(i => f.punkt(X[i]));
              da.forEach(i => f.ecke(X[i], i ? "C₂" : "C₁", [2.5, 0]));
              f.strecke(A, C);
              f.text([1, da.has(1) ? 0.4 : -0.45], "5 m");
              f.punkt(A);
              f.ecke(A, "A", [1, 0.4]);
              f.punkt(C);
              f.ecke(C, "B", [4, 0.4]);
            },
          );
        },
        (ort, B) => {
          B.sag("funk", "Zwei Stellen, also zwei Dreiecke. Sind die beiden verschieden?");
          B.frage(
            {
              f: "",
              w: [
                "Nein, sie sind kongruent. Klappt man eins an der Seite c um, liegt es auf dem anderen.",
                "Ja, das obere ist größer.",
                "Ja, denn sie liegen an verschiedenen Stellen.",
              ],
              a: 0,
              h: "Vergleiche die drei Seiten der beiden Dreiecke: 5 m, 4 m und 3 m. Erinnerst du dich an die Schablone?",
              l: "",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Aus drei Seiten entsteht nur <b>ein</b> Dreieck. Die dritte Ecke findest du mit zwei Kreisen. Das ist der Kongruenzsatz <b>SSS</b>.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Kamerakran ---------- */
  neu("d8-kran", (el, s, gut) => {
    const kran = (f, w, art = "") => {
      const A = [0, 0];
      const E = [0, 5];
      const C = ab(E, 270 + w, 4);
      f.strecke([-2.2, -0.1], [5.4, -0.1], "boden");
      f.winkel(E, A, C, `${w}°`, "geg");
      f.strecke(A, C, art || "strich");
      f.mass(A, C, `${de(weit(A, C))} m`, E, art);
      stange(f, A, E, "5 m", C, "blau");
      stange(f, E, C, "4 m", A);
      [A, E, C].forEach(P => gelenk(f, P));
      const [x, y] = f.p(C).map(Math.round);
      f.roh(
        `<g class="mg-kamera" transform="translate(${x + 4} ${y - 2})"><rect x="0" y="-13" width="38" height="26" rx="5"/><path d="M38 -6L52 -13V13L38 6Z"/><circle cx="14" cy="0" r="6"/></g>`,
      );
      f.ecke(A, "A", [1, 0.6]);
      f.ecke(E, "B", [1, 4.4]);
    };
    const UM = [
      [-2, -0.9],
      [6, 7.9],
    ];
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Der Kamerakran hat zwei feste Arme: 5 m und 4 m. Stell den Winkel so ein, dass die Kamera genau <b>6 m</b> vom Fuß A entfernt ist.",
          );
          B.tipp("Wird der Winkel größer, rückt die Kamera weiter weg. Mit − und + geht es genauer.");
          const { links, seite } = werk(ort, "<div></div><div></div>");
          const [platz, frage] = seite.children;
          let w = 40;
          let fertig = false;
          const bild = SZENE(
            links,
            { breite: 560, hoehe: 370, um: UM, rand: 4, text: "Kamerakran mit zwei Armen" },
            f => kran(f, w, fertig ? "gruen" : ""),
          );
          regler(
            platz,
            { name: "Winkel bei B", von: 30, bis: 130, schritt: 1, wert: w, text: v => v + "°" },
            v => {
              w = v;
              const b = Math.sqrt(41 - 40 * Math.cos((w * Math.PI) / 180));
              if (!fertig && de(b) == "6" && w == 83) {
                fertig = true;
                B.frage(
                  {
                    f: "Bei 83° passt es. Gibt es noch eine andere Stellung mit 6 m?",
                    w: [
                      "Nein. Bei jedem anderen Winkel ist die Kamera näher dran oder weiter weg.",
                      "Ja, bei 97° noch einmal.",
                    ],
                    a: 0,
                    h: "Denk an die Stehleiter: Je größer der Winkel, desto länger die Seite gegenüber.",
                    l: "",
                    versuche: 2,
                  },
                  { platz: frage, danach: () => B.weiter() },
                );
              }
              bild.neu();
            },
          );
          bild.neu();
        },
        (ort, B) => {
          B.sag("funk", "In der zweiten Halle steht der gleiche Kran. Juno soll ihn genauso einstellen.");
          B.frage(
            {
              f: "Welche drei Maße sagst du durch?",
              w: [
                "5 m, 4 m und den Winkel zwischen den beiden Armen",
                "nur die beiden Arme, 5 m und 4 m",
                "nur den Winkel, 83°",
              ],
              a: 0,
              h: "Was konntest du am Kran verstellen? Und was muss Juno wissen, damit die Arme gleich lang werden?",
              l: "",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Zwei Seiten und der Winkel <b>dazwischen</b> legen das Dreieck fest. Das ist der Kongruenzsatz <b>SWS</b>.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Der See ---------- */
  neu("d8-see", (el, s, gut) => {
    const o = { c: 9, b: 7, α: 65 };
    const a = weit(ab([0, 0], 0, 9), ab([0, 0], 65, 7));
    const see = (f, m) => {
      const A = [0, 0];
      const C = ab(A, 65, 7);
      const E = [9, 0];
      const M = mitte(C, E);
      const [x, y] = f.p(GEO.schieb(M, [0.52, 0.5])).map(Math.round);
      const u = f.u();
      f.roh(
        `<ellipse cx="${x}" cy="${y}" rx="${Math.round(u * 4.3)}" ry="${Math.round(u * 1.95)}" transform="rotate(46 ${x} ${y})" class="mg-see"/>`,
      );
      f.winkel(A, E, C, "65°");
      f.strecke(A, E);
      f.strecke(A, C);
      f.strecke(C, E, "strich");
      f.mass(A, E, "90 m", M);
      f.mass(A, C, "70 m", M);
      f.text(GEO.schieb(M, [0.55, 0.45]), m || "?", "fett");
      [
        [A, "A"],
        [E, "B"],
        [C, "C"],
      ].forEach(([P, n]) => {
        f.punkt(P);
        f.ecke(P, n, mitte(A, E, C));
      });
    };
    const UM = [
      [-0.8, -1],
      [11, 7.6],
    ];
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Der Lauf beim Schulfest führt um den See. Wie breit ist er von B nach C? Mit dem Maßband kommt man nicht hinüber. Von A aus lässt sich aber alles messen.",
          );
          const { links, seite } = werk(ort);
          SZENE(
            links,
            {
              breite: 560,
              hoehe: 380,
              um: UM,
              rand: 4,
              text: "See zwischen B und C, von A aus gemessen: 90 m, 70 m und 65 Grad",
            },
            f => see(f),
          );
          B.frage(
            {
              f: "Du zeichnest das Dreieck verkleinert ins Heft. Welcher Maßstab passt?",
              w: ["1 : 100", "1 : 1000", "1 : 10 000"],
              a: 1,
              x: [
                [0, "Dann wären 90 m in der Zeichnung 90 cm lang. So breit ist kein Heft."],
                [2, "Dann wären 90 m nur 0,9 cm lang. So klein kannst du nicht genau messen."],
              ],
              h: "90 m sind 9000 cm. Teile durch 100, durch 1000 und durch 10 000. Was passt ins Heft?",
              l: "9000 cm : 1000 = 9 cm",
            },
            {
              platz: seite,
              danach() {
                B.sag("funk", "Bei 1 : 1000 steht 1 cm für 1000 cm, also für <b>10 m</b>.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("funk", "Aus 90 m werden 9 cm, aus 70 m werden 7 cm. Der Winkel bleibt <b>65°</b>. Zeichne!");
          B.tipp("Fang mit der Seite c an. Dann kommt in A der Winkel dazu und der Kreis mit b.");
          ort.innerHTML = '<div class="mg-platz"></div>';
          const b = BRETT.bau(
            ort.firstElementChild,
            { stuecke: o },
            {
              fertig() {
                B.sag("funk", `Fertig! In der Zeichnung ist a ungefähr <b>${de(a)} cm</b> lang.`);
                B.weiter();
              },
            },
          );
          el.tipp = () => b.tipp();
        },
        (ort, B) => {
          el.tipp = () => "1 cm in der Zeichnung steht für 10 m.";
          const { links, seite } = werk(ort);
          let m = "";
          const bild = SZENE(
            links,
            { breite: 560, hoehe: 380, um: UM, rand: 4, text: "See zwischen B und C" },
            f => see(f, m),
          );
          B.sag("funk", `Die Seite a ist in der Zeichnung ${de(a)} cm lang.`);
          B.frage(
            {
              f: "Wie breit ist der See in Wirklichkeit?",
              art: "antwort",
              a: Math.round(a * 10),
              von: Math.round(a * 10) - 1,
              bis: Math.round(a * 10) + 1,
              e: "m",
              h: "1 cm in der Zeichnung steht für 10 m in Wirklichkeit.",
              l: `${de(a)} · 10 m = ${Math.round(a * 10)} m`,
            },
            {
              platz: seite,
              danach() {
                m = `${Math.round(a * 10)} m`;
                bild.neu();
                B.sag(
                  "licht",
                  "So misst man Strecken, an die man nicht herankommt: messen, <b>verkleinert zeichnen</b>, umrechnen.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Zwei Scheinwerfer ---------- */
  neu("d8-peilung", (el, s, gut) => {
    const A = [0, 0];
    const E = [8, 0];
    const ziel = (α, β) => geraden(A, ab(A, α, 1), E, ab(E, 180 - β, 1));
    const UM = [
      [-0.9, -0.9],
      [8.9, 7.4],
    ];
    const drohne = (f, P, da) => {
      const [x, y] = f.p(P).map(Math.round);
      f.roh(
        `<g class="mg-drohne${da ? " da" : ""}" transform="translate(${x} ${y})"><path d="M-26 -9H-10M10 -9H26M-18 -9V-3L-8 2M18 -9V-3L8 2"/><rect x="-11" y="-5" width="22" height="13" rx="5"/><circle cy="10" r="4"/></g>`,
      );
    };
    const nacht = (f, α, β, P, da) => {
      f.roh('<rect width="600" height="400" rx="10" class="mg-nacht"/>');
      f.flaeche([A, ab(A, α - 2.2, 12), ab(A, α + 2.2, 12)], "strahl");
      f.flaeche([E, ab(E, 180 - β - 2.2, 12), ab(E, 180 - β + 2.2, 12)], "strahl");
      f.strecke([-1.4, -0.06], [9.6, -0.06], "stange");
      f.winkel(A, E, ab(A, α, 3), "α", "geg", 44);
      f.winkel(E, ab(E, 180 - β, 3), A, "β", "geg", 44);
      f.text([4, -0.55], "8 m", "hell");
      f.text([-0.5, -0.55], "A", "hell");
      f.text([8.5, -0.55], "B", "hell");
      if (P) drohne(f, P, da);
    };
    const paar = (seite, α, β, neu) => {
      regler(seite, { name: "Winkel α", von: 20, bis: 110, wert: α, text: v => v + "°" }, v => neu(v, null));
      regler(seite, { name: "Winkel β", von: 20, bis: 110, wert: β, text: v => v + "°" }, v => neu(null, v));
    };
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Über der Bühne schwebt die Kameradrohne. Richte <b>beide</b> Scheinwerfer genau auf sie.",
          );
          B.tipp(
            "Dreh zuerst nur den linken Scheinwerfer, bis der Strahl die Drohne trifft. Dann den rechten.",
          );
          const { links, seite } = werk(ort);
          const P = ziel(55, 42);
          let α = 30;
          let β = 75;
          let fertig = false;
          const drauf = () => Math.abs(α - 55) < 2 && Math.abs(β - 42) < 2;
          const bild = SZENE(
            links,
            { breite: 600, hoehe: 400, um: UM, rand: 4, text: "Zwei Scheinwerfer und eine Drohne" },
            f => nacht(f, α, β, P, drauf()),
          );
          paar(seite, α, β, (x, y) => {
            α = x ?? α;
            β = y ?? β;
            bild.neu();
            if (fertig || !drauf()) return;
            fertig = true;
            B.sag(
              "funk",
              "Getroffen! Die beiden Strahlen schneiden sich in <b>einem</b> Punkt. Dort ist die Drohne.",
            );
            B.weiter();
          });
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Nebel! Die Drohne ist nicht mehr zu sehen, aber sie funkt: <b>α = 70°, β = 45°</b>. Wo steckt sie?",
          );
          B.tipp("Stell die beiden Winkel genau ein. Mit − und + geht es Grad für Grad.");
          const { links, seite } = werk(ort);
          let α = 40;
          let β = 80;
          let fertig = false;
          const bild = SZENE(
            links,
            { breite: 600, hoehe: 400, um: UM, rand: 4, text: "Zwei Scheinwerfer, die Drohne ist im Nebel" },
            f => nacht(f, α, β, fertig && ziel(70, 45), true),
          );
          paar(seite, α, β, (x, y) => {
            α = x ?? α;
            β = y ?? β;
            if (!fertig && α == 70 && β == 45) {
              fertig = true;
              B.sag("funk", "Da ist sie! Ohne sie zu sehen, nur mit <b>8 m</b> und <b>zwei Winkeln</b>.");
              B.weiter();
            }
            bild.neu();
          });
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Beim nächsten Flug fällt der Scheinwerfer B aus. Dafür misst die Drohne C selbst einen Winkel: <b>γ = 65°</b>.",
          );
          B.frage(
            {
              f: "α ist 75° groß. Auf welchen Winkel muss β eingestellt werden?",
              a: 40,
              e: "°",
              h: "Alle drei Winkel im Dreieck sind zusammen 180° groß.",
              l: "180° − 75° − 65° = 40°",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Eine Seite und zwei Winkel genügen. Liegt ein Winkel nicht an der Seite, rechnest du den fehlenden aus. Das ist der Kongruenzsatz <b>WSW</b>.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Das Seil ---------- */
  neu("d8-pendel", (el, s, gut) => {
    const A = [0, 0];
    const C = ab(A, 50, 5); // Mast: 5 m, α = 50°
    const trifft = a => kreisGerade(C, a, A, [1, 0]).filter(P => P[0] > 0.05);
    buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "funk",
            "Der Mast ist 5 m lang und steht schief, α = 50°. An der Spitze C hängt ein Seil. An welchen Stellen B kannst du es straff am Boden befestigen? Probiere <b>verschiedene Seillängen</b> aus.",
          );
          B.tipp(
            "Das Seilende läuft auf dem Kreis um C. Zähle, wie oft der Kreis den Boden rechts von A trifft.",
          );
          const { links, seite } = werk(
            ort,
            '<div class="mg-regelplatz"></div><p class="mg-sagt" role="status"></p><ul class="mg-tab" aria-label="Seillänge und Zahl der Stellen"></ul>',
          );
          const sagt = seite.querySelector(".mg-sagt");
          const fund = new Map();
          let a = 3;
          const bild = SZENE(
            links,
            {
              breite: 600,
              hoehe: 306,
              um: [
                [-1.2, -1.1],
                [11, 4.9],
              ],
              rand: 4,
              text: "Schiefer Mast mit einem Seil an der Spitze",
            },
            f => {
              f.strecke([-1.4, 0], [11.4, 0], "boden");
              f.bogen(C, a, 185, 355, "strich");
              f.winkel(A, [1, 0], C, "", "geg", 30);
              f.text([8.6, 4.5], "b = 5 m, α = 50°", "fett");
              stange(f, A, C, "b", [3, -3], "blau");
              const P = trifft(a);
              P.forEach((Q, i) => f.strecke(C, Q, i ? "gelbdick" : "rotdick"));
              if (!P.length) f.strecke(C, ab(C, 270, a), "rotdick");
              P.forEach(Q => f.punkt(Q));
              P.forEach((Q, i) => f.text([Q[0], -0.6], P.length > 1 ? `B${i ? "₂" : "₁"}` : "B", "fett"));
              f.ecke(A, "A", [1, 0.8]);
              f.ecke(C, "C", [3, 2]);
            },
          );
          const zeig = () => {
            const n = trifft(a).length;
            fund.set(a, n);
            sagt.className = "mg-sagt";
            sagt.innerHTML = [
              "Das Seil ist zu kurz, es erreicht den Boden nicht.",
              "Genau <b>eine</b> Stelle.",
              "<b>Zwei</b> Stellen passen!",
            ][n];
            seite.querySelector(".mg-tab").innerHTML = [...fund]
              .sort((x, y) => x[0] - y[0])
              .map(
                ([x, y]) =>
                  `<li class="n${y}${x == a ? " da" : ""}"><b>${de(x)} m</b>${["keine", "eine", "zwei"][y]}</li>`,
              )
              .join("");
            bild.neu();
            const W = [...fund.values()];
            if (W.includes(0) && W.includes(2) && W.filter(x => x == 1).length >= 2) {
              B.sag(
                "funk",
                "Kein, ein oder zwei Punkte: Es kommt auf die Länge des Seils an. Vergleiche mit dem Mast, der ist <b>5 m</b> lang.",
              );
              B.weiter();
            }
          };
          regler(
            seite.querySelector(".mg-regelplatz"),
            { name: "Seil a", von: 3, bis: 8, schritt: 0.5, wert: a, text: v => `${de(v)} m` },
            v => {
              a = v;
              zeig();
            },
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Mit drei Maßen soll es nur <b>ein</b> Dreieck geben, sonst hängt das Seil vielleicht an der falschen Stelle.",
          );
          B.frage(
            {
              f: "Wann gibt es sicher genau eine Stelle?",
              w: [
                "Wenn das Seil a länger ist als der Mast b.",
                "Wenn das Seil a kürzer ist als der Mast b.",
                "Immer, wenn zwei Seiten und ein Winkel bekannt sind.",
              ],
              a: 0,
              h: "Denk an deine Versuche: Bei 4 m und 4,5 m gab es zwei Stellen, bei 6 m und 7 m nur eine.",
              l: "",
            },
            { danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "funk",
            "Der Winkel α liegt dem Seil a gegenüber. Und a ist die <b>größere</b> der beiden Seiten.",
          );
          B.frage(
            {
              f: "Bei welchen Maßen gibt es sicher genau ein Dreieck?",
              w: ["a = 7 cm, b = 5 cm, α = 40°", "a = 5 cm, b = 7 cm, α = 40°"],
              a: 0,
              kurz: true,
              versuche: 1,
              h: "α liegt der Seite a gegenüber. In welcher Aufgabe ist a die größere Seite?",
              l: "α liegt a gegenüber, und a muss die größere Seite sein.",
            },
            {
              danach: () =>
                B.sag(
                  "licht",
                  "Zwei Seiten und der Winkel, der der <b>größeren</b> gegenüberliegt: Das ist der Kongruenzsatz <b>SSW<sub>g</sub></b>. Das kleine g steht für „größer“.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });
}

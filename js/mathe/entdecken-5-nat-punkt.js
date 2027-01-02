/* Werkstätten zu „Natürliche Zahlen“, Klasse 5, Abschnitt 4 (Malediven): Multiplizieren und Dividieren.

   reihen       24 Kokosnüsse in gleich lange Reihen legen, mal und geteilt in einem Bild    (4.1)
   nichts       mal 0, und warum man nicht durch 0 teilen kann                               (4.2)
   schieben     mal 10, mal 1000: die Ziffern rutschen, und was mit den Nullen passiert      (4.2)
   vierfelder   24 · 13 Palmen mit zwei Schnitten in leichte Felder zerlegen                 (4.3, 1. Stunde)
   pakete       3720 Kokosnüsse in großen Paketen auf 12 Boote verteilen                     (4.4, 1. Stunde)
   schein       Ein Schein und drei Münzen: 5 + 3 · 2 sind keine 16 €                        (4.5)
   vierer       Vier Vieren, und daraus die Zahlen von 0 bis 9                               (4.5, für Schnelle)
   wege         4 · 17 · 25 auf drei Wegen                                                   (4.6)
   kacheln      Rote und weiße Kacheln: die Grenze verschieben                               (4.7, 1. Stunde)
   geschichte   Eine zerrissene Rechengeschichte ordnen und lösen                            (4.8) */
{
  const { de, lies } = MZ;
  const { wert } = RECHNEN;
  const { malbild, teilbild } = PUNKT;
  const neuZeichnen = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const hinweis = (t, falsch = true) => `<p class="ma-hinweis${falsch ? " falsch" : ""}">${MZ.fest(t)}</p>`;
  const ganz = (el, q) => [...el.querySelectorAll(q)];
  const platzIn = (ort, oben = "") => {
    ort.innerHTML = `${oben}<div class="ma-platz"></div>`;
    return ort.querySelector(".ma-platz");
  };
  const bild = h => `<div class="ma-bild">${h}</div>`;
  const schild = (text, n) => `<p class="ma-schild"><span>${text}</span><b>${n}</b></p>`;

  /* ---------- 4.1 Kokosnüsse in Reihen ---------- */
  const nuesse = (n, r) => {
    const je = Math.floor(n / r);
    const rest = n % r;
    const reihe = k => "<i></i>".repeat(k);
    return `<div class="ma-nuesse${je > 12 ? " klein" : ""}" role="img" aria-label="${r} Reihen mit je ${je}${rest ? `, ${rest} übrig` : ""}">${`<p>${reihe(je)}</p>`.repeat(r)}${rest ? `<p class="uebrig">${reihe(rest)}<span>${rest} übrig</span></p>` : ""}</div>`;
  };

  ENTDECKEN.neu("reihen", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "24 Kokosnüsse! Ich lege sie in <b>gleich lange Reihen</b>, und keine darf übrig bleiben. Wie viele Möglichkeiten gibt es?",
          );
          B.tipp(
            "Fang mit einer einzigen Reihe an und leg dann immer eine Reihe mehr. Wann bleibt nichts übrig?",
          );
          const HOCH = 8;
          const SOLL = [1, 2, 3, 4, 6, 8];
          const da = new Set();
          let r = 5;
          ort.innerHTML = `<div class="ma-nebenan"><div class="ma-nussplatz"></div><div><p class="ma-regler"><button type="button" data-d="-1" aria-label="eine Reihe weniger">−</button><b role="status"></b><button type="button" data-d="1" aria-label="eine Reihe mehr">+</button></p><p class="ma-funde" aria-label="Gefunden"></p><div class="ma-echo" role="status"></div></div></div>`;
          const echo = ort.querySelector(".ma-echo");
          const K = ganz(ort, "[data-d]");
          const zeig = () => {
            const je = Math.floor(24 / r);
            const rest = 24 % r;
            ort.querySelector(".ma-nussplatz").innerHTML = nuesse(24, r);
            ort.querySelector(".ma-regler b").textContent = `${r} ${r == 1 ? "Reihe" : "Reihen"}`;
            K[0].disabled = r == 1;
            K[1].disabled = r == HOCH;
            const neu = !rest && !da.has(r);
            if (neu) da.add(r);
            ort.querySelector(".ma-funde").innerHTML = SOLL.map(
              x => `<span class="${da.has(x) ? "da" : ""}">${da.has(x) ? `${x} · ${24 / x}` : "?"}</span>`,
            ).join("");
            echo.innerHTML = rest
              ? hinweis(`${rest} ${rest == 1 ? "bleibt" : "bleiben"} übrig. So geht es nicht auf.`)
              : hinweis(
                  da.has(je) && je != r
                    ? `${r} Reihen mit je ${je}: Das ist dasselbe Rechteck wie ${je} · ${r}, nur gedreht.`
                    : `${r} ${r == 1 ? "Reihe" : "Reihen"} mit je ${je}: ${r} · ${je} = 24`,
                  false,
                );
            if (neu && da.size == SOLL.length) {
              B.sag(
                "alba-jubelt",
                "Alle gefunden! Siehst du, dass immer <b>zwei zusammengehören</b>? Zum Beispiel 4 · 6 und 6 · 4.",
              );
              B.weiter();
            }
            neuZeichnen();
          };
          K.forEach(
            k =>
              (k.onclick = () => {
                r += +k.dataset.d;
                zeig();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag("alba", "Schau dir dieses Rechteck genau an. Es erzählt nicht nur <b>eine</b> Aufgabe.");
          B.frage(
            {
              f: "Welche Aufgaben stecken in diesem Bild? Tippe alle an.",
              art: "mehrfach",
              w: ["4 · 6 = 24", "4 + 6 = 10", "24 : 4 = 6", "6 · 4 = 24", "24 − 4 = 20", "24 : 6 = 4"],
              a: [0, 2, 3, 5],
              h: "Zähle die Reihen und die Nüsse in jeder Reihe. Und was bekommt jede Reihe, wenn du 24 Nüsse auf 4 Reihen verteilst?",
              l: "4 Reihen mit je 6, oder gedreht 6 mit je 4. Und rückwärts: 24 verteilt auf 4 oder auf 6.",
            },
            {
              platz: platzIn(ort, bild(nuesse(24, 4))),
              danach() {
                B.sag(
                  "deka",
                  "Ein Bild, vier Aufgaben! Mal und Geteilt sind <b>Umkehrungen</b>, genau wie Plus und Minus.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka-denkt",
            "Vorhin habe ich <b>17 · 8 = 136</b> ausgerechnet. Dann bin ich hier ganz schnell fertig!",
          );
          B.frage(
            {
              f: "Wie viel ist 136 : 8?",
              a: 17,
              h: "136 Nüsse in 8 Reihen. Welche Zahl aus 17 · 8 = 136 fehlt noch?",
              x: [[8, "136 : 17 ist 8. Hier wird aber durch 8 geteilt."]],
              l: "17 · 8 = 136, also ist 136 : 8 = 17.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "Das eine macht das andere rückgängig. Für die Zahlen in solchen Aufgaben gibt es eigene Wörter, die lernst du jetzt.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 4.2 Die Sache mit der 0 ---------- */
  ENTDECKEN.neu("nichts", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag("ham", "3 · 0? Da steht doch eine 3. Also kommt <b>3</b> heraus!");
          B.frage(
            {
              f: "Wie geht die Reihe weiter? 3 · 0 = ?",
              a: 0,
              h: "Schau, was von Zeile zu Zeile mit dem Ergebnis passiert.",
              x: [[3, "Das sagt Ham Ster auch. Aber von Zeile zu Zeile werden es immer 3 weniger."]],
              l: "Es werden jedes Mal 3 weniger: 12, 9, 6, 3, 0.",
            },
            {
              platz: platzIn(
                ort,
                `<p class="ma-vierzeilen">${[4, 3, 2, 1].map(n => `<span>3 · ${n} = ${3 * n}</span>`).join("")}</p>`,
              ),
              danach() {
                B.sag("deka", "Genau: Dreimal nichts bleibt nichts. <b>Mal 0 ergibt immer 0.</b>");
                B.weiter("Und geteilt?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "12 : 3 heißt auch: <b>Wie oft kann ich 3 wegnehmen</b>, bis nichts mehr da ist? Probier es am Korb aus.",
          );
          B.tipp(
            "Nimm immer weiter heraus und zähle mit. Beim zweiten Korb darfst du aufhören, wenn du etwas merkst.",
          );
          const korb = (d, rest, wie) =>
            `<div class="ma-korb"><b>12 : ${d}</b><div class="haufen ma-geordnet">${"<i></i>".repeat(rest)}</div><p>${wie}-mal herausgenommen</p><button type="button">${d} herausnehmen</button></div>`;
          const S = { d: 3, rest: 12, wie: 0, links: "" };
          const zeig = (text = "") => {
            ort.innerHTML = `<div class="ma-koerbe">${S.links}${korb(S.d, S.rest, S.wie)}</div><div class="ma-echo" role="status">${text}</div>`;
            const K = ort.querySelector(".ma-korb:last-child button");
            ganz(ort, ".ma-korb button").forEach(k => (k.disabled = k != K));
            K.onclick = () => {
              S.wie++;
              S.rest -= S.d;
              if (S.d && !S.rest) {
                S.links = korb(3, 0, 4);
                Object.assign(S, { d: 0, rest: 12, wie: 0 });
                B.sag(
                  "ham",
                  "Viermal, also 12 : 3 = 4. Und jetzt <b>12 : 0</b>! Das geht bestimmt noch schneller.",
                );
                return zeig(hinweis("Der Korb ist leer: 12 : 3 = 4", false));
              }
              if (S.d) return zeig();
              if (S.wie == 5) {
                B.sag(
                  "ham-ups",
                  "Da werde ich ja <b>nie fertig</b>! Der Korb bleibt voll, egal wie oft ich hineingreife.",
                );
                B.weiter();
              }
              zeig(
                S.wie > 1 ? hinweis(`Schon ${S.wie}-mal, und es sind immer noch 12 Muscheln.`, false) : "",
              );
            };
            neuZeichnen();
          };
          zeig();
        },
        (ort, B) => {
          B.sag("alba-denkt", "Machen wir die Probe: 12 : 3 = 4, denn 4 · 3 = 12. Und bei <b>12 : 0</b>?");
          B.frage(
            {
              f: "Welche Zahl mal 0 ergibt 12?",
              w: [
                "Keine, mal 0 kommt immer 0 heraus.",
                "Die 12, denn 12 · 0 = 12.",
                "Die 0, denn 0 · 0 = 12.",
              ],
              a: 0,
              h: "Denk an die Reihe von vorhin: Was kommt heraus, wenn man mit 0 malnimmt?",
              x: [[1, "12-mal nichts ist immer noch nichts."]],
              l: "Keine Zahl passt. Deshalb kann man durch 0 nicht dividieren.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "Darum gilt: <b>Durch 0 kann man nicht dividieren.</b> Andersherum geht es: 0 : 12 = 0. Wo nichts ist, bekommt auch niemand etwas.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 4.2 Ziffern schieben ---------- */
  ENTDECKEN.neu("schieben", (el, s, gut) => {
    const STELLEN = ["HT", "ZT", "T", "H", "Z", "E"];
    const tafel = n =>
      `<table class="ma-tafel ma-schiebetafel"><thead><tr>${STELLEN.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody><tr>${[...String(n).padStart(6, " ")].map(c => `<td>${c.trim()}</td>`).join("")}</tr></tbody></table>`;

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "deka",
            "In jedem Schritt machst du die Zahl zehnmal so groß. Mach aus der 47 die <b>47 000</b>!",
          );
          B.tipp(
            "Tippe auf „· 10“ und schau, was mit der 4 und der 7 passiert. Zähl mit, wie oft du tippst.",
          );
          let n = 47;
          let wie = 0;
          ort.innerHTML = `<div class="ma-tafelplatz"></div><p class="ma-regler"><button type="button" data-d="teil">: 10</button><b role="status"></b><button type="button" data-d="mal">· 10</button></p><div class="ma-echo" role="status"></div>`;
          const zeig = () => {
            ort.querySelector(".ma-tafelplatz").innerHTML = tafel(n);
            ort.querySelector(".ma-regler b").textContent = de(n);
            ort.querySelector("[data-d=teil]").disabled = n == 47;
            ort.querySelector("[data-d=mal]").disabled = n == 47000;
            neuZeichnen();
          };
          ganz(ort, "[data-d]").forEach(
            k =>
              (k.onclick = () => {
                const mal = k.dataset.d == "mal";
                n = mal ? n * 10 : n / 10;
                wie += mal ? 1 : -1;
                zeig();
                ort.querySelector(".ma-echo").innerHTML =
                  n == 47
                    ? ""
                    : hinweis(
                        `${wie}-mal „· 10“: Die 4 und die 7 sind ${wie} ${wie == 1 ? "Stelle" : "Stellen"} nach links gerutscht, hinten ${wie == 1 ? "steht eine 0" : `stehen ${wie} Nullen`}.`,
                        false,
                      );
                if (n == 47000) {
                  ganz(ort, "[data-d]").forEach(b => (b.disabled = true));
                  B.sag("deka-jubelt", "Geschafft! Dreimal mal 10, das sind drei Stellen und drei Nullen.");
                  B.weiter();
                }
                neuZeichnen();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Dreimal tippen dauert mir zu lang. Ich will es in <b>einem einzigen</b> Schritt schaffen!",
          );
          B.frage(
            {
              f: "Womit muss er 47 malnehmen, damit sofort 47 000 herauskommt?",
              a: 1000,
              h: "Er muss dreimal hintereinander mal 10 rechnen: 10 · 10 · 10.",
              x: [
                [30, "10 + 10 + 10 ist 30. Hier wird aber malgenommen: 10 · 10 · 10."],
                [100, "Mal 100 sind erst zwei Schritte: 10 · 10."],
              ],
              l: "10 · 10 · 10 = 1000, also 47 · 1000 = 47 000.",
            },
            { platz: platzIn(ort), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "<b>50 · 400</b> rechne ich im Flug: Zuerst lasse ich alle Nullen weg, 5 · 4 = 20. Und dann?",
          );
          B.frage(
            {
              f: "Wie viel ist 50 · 400?",
              a: 20000,
              h: "Drei Nullen hat Alba weggelassen: eine bei der 50 und zwei bei der 400. Die hängt sie jetzt an die 20 an.",
              x: [
                [2000, "Die 0 in der 20 gehört schon zu 5 · 4. Die drei weggelassenen kommen noch dazu."],
                [20, "Das ist erst 5 · 4. Die weggelassenen Nullen fehlen noch."],
                [200000, "Das ist eine Null zu viel. Weggelassen hat sie nur drei."],
              ],
              l: "5 · 4 = 20, und dazu drei Nullen: 20 000.",
            },
            { platz: platzIn(ort), danach: () => B.weiter("Und geteilt?") },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "12 Nüsse für 4 Körbe, das sind je 3. Aber <b>120</b> Nüsse für <b>40</b> Körbe? Da sind es ja viel mehr!",
          );
          B.frage(
            {
              f: "Wie viel ist 120 : 40?",
              a: 3,
              h: "Es sind zehnmal so viele Nüsse, aber auch zehnmal so viele Körbe.",
              x: [
                [30, "Mach die Probe: 30 · 40 = 1200. So viele Nüsse sind es nicht."],
                [300, "Mach die Probe: 300 · 40 ist viel zu viel."],
              ],
              l: "Zehnmal so viele Nüsse für zehnmal so viele Körbe: Jeder bekommt wieder 3.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "Beim Dividieren darfst du bei <b>beiden</b> Zahlen gleich viele Nullen streichen: 120 : 40 = 12 : 4.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 4.3 Vier Felder ---------- */
  ENTDECKEN.neu("vierfelder", (el, s, gut) => {
    const [A, H, K] = [24, 13, 18]; // Palmen je Reihe, Reihen, Abstand
    const leicht = (a, b) => a % 10 == 0 || b % 10 == 0 || (a < 10 && b < 10);
    const feld = (x, y) => {
      const T = [
        [0, 0, x, y],
        [x, 0, A - x, y],
        [0, y, x, H - y],
        [x, y, A - x, H - y],
      ];
      const teile = T.map(
        ([a, b, w, h]) =>
          `<rect class="${leicht(w, h) ? "leicht" : "schwer"}" x="${a * K}" y="${b * K}" width="${w * K}" height="${h * K}"/>`,
      ).join("");
      const texte = T.map(([a, b, w, h]) =>
        w * K > 56 && h * K > 26
          ? `<g transform="translate(${(a + w / 2) * K} ${(b + h / 2) * K})"><rect class="zettel" x="-33" y="-13" width="66" height="26" rx="7"/><text y="6">${w} · ${h}</text></g>`
          : "",
      ).join("");
      return `<svg class="ma-palmenfeld" viewBox="-4 -4 ${A * K + 8} ${H * K + 8}" role="img" aria-label="Feld mit ${H} Reihen zu je ${A} Palmen, geschnitten nach ${x} Palmen und nach ${y} Reihen">${teile}<g class="palmen"><path d="${Array.from({ length: H }, (_, j) => `M${K / 2} ${(j + 0.5) * K}H${A * K}`).join("")}"/></g><path class="schnitt" d="M${x * K} -4V${H * K + 4}M-4 ${y * K}H${A * K + 4}"/>${texte}</svg>`;
    };

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham-ups",
            "24 · 13 Palmen! Die zähle ich nicht einzeln. Kannst du das Feld so zerschneiden, dass ich <b>alle vier Teile im Kopf</b> rechnen kann?",
          );
          B.tipp(
            "Mit 10 und 20 rechnet es sich am leichtesten. Wo musst du schneiden, damit links 20 Palmen stehen?",
          );
          const S = { x: 12, y: 6 };
          ort.innerHTML = `<p class="ma-ef">Tippe ins Feld. Dort wird geschnitten.</p><div class="ma-nebenan"><div class="ma-feldplatz"></div><div><div class="ma-schnitte"><label>Von oben nach unten <input type="range" min="1" max="${A - 1}" data-s="x"></label><label>Von links nach rechts <input type="range" min="1" max="${H - 1}" data-s="y"></label></div><p class="ma-funde breit"></p><div class="ma-echo" role="status"></div></div></div>`;
          const P = ort.querySelector(".ma-feldplatz");
          const R = ganz(ort, "[data-s]");
          let fertig = false;
          const zeig = () => {
            P.innerHTML = feld(S.x, S.y);
            R.forEach(r => (r.value = S[r.dataset.s]));
            const T = [
              [S.x, S.y],
              [A - S.x, S.y],
              [S.x, H - S.y],
              [A - S.x, H - S.y],
            ];
            const n = T.filter(t => leicht(...t)).length;
            ort.querySelector(".ma-funde").innerHTML = T.map(
              t => `<span class="${leicht(...t) ? "da" : ""}">${t.join(" · ")}</span>`,
            ).join("");
            ort.querySelector(".ma-echo").innerHTML =
              n == 4
                ? hinweis("Alle vier gehen im Kopf!", false)
                : hinweis(
                    n ? `${n} von 4 sind leicht. Da geht noch mehr!` : "Keins davon geht schnell im Kopf.",
                    false,
                  );
            if (n == 4 && !fertig) {
              fertig = true;
              B.sag("ham-jubelt", "Zehner und Einer getrennt, das ist der Trick! Jetzt schaffe ich das.");
              B.weiter("Ausrechnen");
            }
            neuZeichnen();
          };
          P.onclick = e => {
            const k = P.querySelector("svg").getBoundingClientRect();
            const stelle = (p, von, lang, n) =>
              Math.min(n - 1, Math.max(1, Math.round(((p - von) / lang) * n)));
            S.x = stelle(e.clientX, k.left, k.width, A);
            S.y = stelle(e.clientY, k.top, k.height, H);
            zeig();
          };
          R.forEach(
            r =>
              (r.oninput = () => {
                S[r.dataset.s] = +r.value;
                zeig();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Links die 20, rechts die 4. Oben die 10, unten die 3. Rechne jedes Feld für sich aus.",
          );
          B.frage(
            {
              art: "kreuz",
              kx: [20, 4],
              ky: [10, 3],
              offen: ["1,1", "1,2", "2,1", "2,2", "3,3"],
              a: 312,
              h: "In jedes Feld kommt die Zahl darüber mal die Zahl links daneben. Ganz rechts unten steht alles zusammen.",
              l: "200 + 40 + 60 + 12 = 312",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "312 Palmen. So eine Tabelle heißt <b>Malkreuz</b>. Schriftlich geht es noch kürzer!",
                );
                B.weiter("Zeig her!");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Ich rechne zuerst 24 · 1 und dann 24 · 3. Aber warum steht die <b>24</b> nicht ganz rechts?",
          );
          B.frage(
            {
              f: "Was ist die 24 in der ersten Zeile wirklich wert?",
              w: [
                "240, denn die 1 in der 13 ist ein Zehner.",
                "24, das steht ja da.",
                "2400, denn sie steht vorn.",
              ],
              a: 0,
              h: "Schau ins Malkreuz: Wie viele Palmen waren in der oberen Hälfte, bei den 10 Reihen?",
              x: [[1, "Dann wären es 24 + 72 = 96 Palmen. So wenige sind es nicht."]],
              l: "24 · 10 = 240. Die 0 am Ende lässt man weg, aber der Platz bleibt frei.",
            },
            {
              platz: platzIn(ort, bild(malbild(24, 13))),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "Erste Zeile: die beiden oberen Felder, 240. Zweite Zeile: die beiden unteren, 72. <b>Zusammen 312.</b>",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 4.4 Große Pakete ---------- */
  ENTDECKEN.neu("pakete", (el, s, gut) => {
    const [N, D] = [3720, 12];
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "3720 Kokosnüsse, gerecht verteilt auf <b>12 Boote</b>. Wenn ich jedem immer nur eine gebe, sitze ich morgen noch hier!",
          );
          B.tipp(
            "Gib jedem Boot gleich am Anfang ganz viele: Reicht es für 100 je Boot? Reicht es auch für 300?",
          );
          ort.innerHTML = `<form class="ma-form ma-paketform"><label>Jedes Boot bekommt jetzt <input type="text" inputmode="numeric" autocomplete="off" aria-label="Nüsse für jedes Boot"></label><button type="submit">Verteilen</button></form><div class="ma-nebenan eng"><table class="ma-tabelle ma-paketliste"><thead><tr><th scope="col">je Boot</th><th scope="col">zusammen</th><th scope="col">übrig</th></tr></thead><tbody></tbody></table><div class="ma-schilder">${schild("Übrig", de(N))}${schild("Je Boot", "0")}</div></div><div class="ma-echo" role="status"></div>`;
          const i = ort.querySelector("input");
          const echo = ort.querySelector(".ma-echo");
          const [U, J] = ganz(ort, ".ma-schild b");
          let rest = N;
          let je = 0;
          let L = [];
          ort.querySelector("form").onsubmit = e => {
            e.preventDefault();
            const n = lies(i.value);
            if (!n || n < 1) {
              echo.innerHTML = hinweis("Schreib eine Zahl hinein, zum Beispiel 50.");
              return neuZeichnen();
            }
            if (n * D > rest) {
              echo.innerHTML = hinweis(
                `${D} · ${de(n)} = ${de(D * n)}. So viele sind nicht mehr da, es ${rest == 1 ? "ist" : "sind"} nur noch ${de(rest)}.`,
              );
              i.select();
              return neuZeichnen();
            }
            rest -= n * D;
            je += n;
            L.push([n, n * D, rest]);
            ort.querySelector("tbody").innerHTML = L.slice(-4)
              .map(z => `<tr>${z.map(x => `<td>${de(x)}</td>`).join("")}</tr>`)
              .join("");
            U.textContent = de(rest);
            J.textContent = de(je);
            i.value = "";
            echo.innerHTML = rest
              ? ""
              : hinweis(`Alles verteilt, in ${L.length} ${L.length == 1 ? "Schritt" : "Schritten"}.`, false);
            if (!rest) {
              ganz(ort, "form input, form button").forEach(k => (k.disabled = true));
              B.sag(
                "alba-jubelt",
                `Jedes Boot hat <b>310</b> Kokosnüsse. ${L.length > 2 ? "Ich brauche dafür nur zwei Schritte: erst je 300, dann je 10." : "Schneller geht es kaum!"}`,
              );
              B.weiter("Und auf Papier?");
            } else i.focus({ preventScroll: true });
            neuZeichnen();
          };
          neuZeichnen();
        },
        (ort, B) => {
          B.sag("deka", "Auf Papier verteile ich genauso: zuerst die <b>37 Hunderter</b>, dann den Rest.");
          B.frage(
            {
              f: "Vorn im Ergebnis steht eine 3. Was bedeutet sie?",
              w: [
                "Jedes Boot hat zuerst 300 bekommen.",
                "Jedes Boot hat zuerst 3 bekommen.",
                "Es sind 3 Kokosnüsse übrig.",
              ],
              a: 0,
              h: "Die 3 steht im Ergebnis 310 ganz vorn. Wie viel ist sie dort wert?",
              x: [[1, "An welcher Stelle steht die 3 in 310?"]],
              l: "37 Hunderter auf 12 Boote: Jedes bekommt 3 Hunderter, also 300.",
            },
            { platz: platzIn(ort, bild(teilbild(N, D))), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "37 − 36 = 1. <b>Ein Hunderter</b> bleibt also liegen. Den kann ich nicht auf 12 Boote verteilen!",
          );
          B.frage(
            {
              f: "Was passiert mit diesem einen Hunderter?",
              w: [
                "Er wird in 10 Zehner gewechselt, dazu kommen die 2 Zehner.",
                "Er bleibt übrig und gehört zum Rest.",
                "Er kommt als 1 ins Ergebnis.",
              ],
              a: 0,
              h: "Denk an das Entbündeln. Und schau, welche Ziffer neben die 1 geholt wird.",
              x: [
                [1, "Am Ende ist alles verteilt, es bleibt kein Rest. Also muss er auch noch in die Boote."],
              ],
              l: "1 Hunderter und 2 Zehner sind 12 Zehner. Die reichen genau für 1 Zehner je Boot.",
            },
            {
              platz: platzIn(ort, bild(teilbild(N, D, { bis: 1 }))),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "Genau das heißt <b>„die nächste Ziffer herunterholen“</b>: Was übrig ist, wird kleiner gewechselt und weiter verteilt.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 4.5 Ein Schein und drei Münzen ---------- */
  ENTDECKEN.neu("schein", (el, s, gut) => {
    const geld = `<div class="ma-geld" role="img" aria-label="Ein Schein zu 5 Euro und drei Münzen zu 2 Euro"><b class="schein">5 €</b><i>2 €</i><i>2 €</i><i>2 €</i></div>`;
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham-jubelt",
            "5 + 3 · 2, das ist mein Geld! 5 + 3 sind 8, und 8 · 2 sind <b>16 €</b>. Ich bin reich!",
          );
          B.frage(
            {
              f: "Wie viel Geld liegt wirklich da?",
              e: "€",
              a: 11,
              h: "Zähle zuerst die Münzen zusammen und dann den Schein dazu.",
              x: [
                [16, "So rechnet Ham Ster. Zähle das Geld einfach nach."],
                [10, "Jede Münze ist 2 € wert, und es sind drei."],
              ],
              l: "Drei Münzen sind 6 €, dazu der Schein: 5 + 6 = 11 €.",
            },
            { platz: platzIn(ort, geld), danach: () => B.weiter("Wo ist der Fehler?") },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-ups",
            "Nur 11 €? Aber ich habe doch <b>5 + 3 · 2</b> brav von links nach rechts gerechnet!",
          );
          B.frage(
            {
              f: "Was ist bei 5 + 3 = 8 schiefgegangen?",
              w: [
                "Er hat 5 € und 3 Münzen zusammengezählt. Das passt nicht zusammen.",
                "5 + 3 ist gar nicht 8.",
                "Er hätte mit der 2 anfangen müssen.",
              ],
              a: 0,
              h: "Wofür steht die 5, wofür steht die 3?",
              l: "Die 3 zählt Münzen, nicht Euro. Erst 3 · 2 sagt, wie viel Euro die Münzen wert sind.",
            },
            {
              platz: platzIn(ort, geld),
              danach() {
                B.sag(
                  "deka",
                  "Die 3 und die 2 gehören zusammen. Deshalb hat man ausgemacht: <b>Punkt vor Strich.</b> Mal und Geteilt kommen zuerst dran.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Drei Kinder gehen Eis essen. <b>Jedes</b> bestellt ein Eis für 2 € und einen Saft für 5 €.",
          );
          B.frage(
            {
              f: "Welche Rechnung passt?",
              w: ["3 · 2 + 5", "3 · (2 + 5)", "3 + 2 · 5"],
              a: 1,
              kurz: true,
              h: "Wie viel zahlt ein Kind? Das muss zuerst feststehen, bevor du mal 3 rechnest.",
              x: [[0, "Da wäre nur ein einziger Saft dabei. Es trinkt aber jedes Kind einen."]],
              l: "Ein Kind zahlt 2 + 5 = 7 €. Hier soll Plus zuerst dran sein, dafür braucht es die Klammer.",
            },
            { platz: platzIn(ort), danach: () => B.weiter("Und am nächsten Tag?") },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Am nächsten Tag isst jedes der drei Kinder ein Eis für 2 €. Dazu <b>teilen</b> sie sich eine Flasche Saft für 5 €.",
          );
          B.frage(
            {
              f: "Welche Rechnung passt jetzt?",
              w: ["3 · 2 + 5", "3 · (2 + 5)", "(3 + 2) · 5"],
              a: 0,
              kurz: true,
              h: "Wie oft müssen sie den Saft bezahlen?",
              x: [[1, "Dann würden sie den Saft dreimal bezahlen. Es gibt aber nur eine Flasche."]],
              l: "Dreimal Eis, einmal Saft: 3 · 2 + 5 = 6 + 5 = 11 €. Ganz ohne Klammer, denn Punkt kommt sowieso zuerst.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "So ist die Reihenfolge: <b>Klammer zuerst, dann Punkt, dann Strich.</b> Was noch nicht dran ist, schreibst du einfach ab.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 4.5 Vier Vieren, für Schnelle ---------- */
  ENTDECKEN.neu("vierer", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Vier Vieren, mehr habe ich nicht! Welche Zahlen von <b>0 bis 9</b> kannst du daraus machen?",
          );
          B.tipp(
            "Tippe auf ein Rechenzeichen, dann wechselt es. Tippst du zwei Vieren an, kommt eine Klammer darum. Probier auch 4 : 4.",
          );
          const OP = ["+", "−", "·", ":"];
          const O = [0, 0, 0];
          let K = [];
          const da = new Set();
          ort.innerHTML = `<div class="ma-klammern ma-vierer"></div><p class="ma-funde" aria-label="Gefunden"></p><div class="ma-echo" role="status"></div>`;
          const Zl = ort.querySelector(".ma-vierer");
          const text = () =>
            [0, 1, 2, 3]
              .map(
                i =>
                  `${i ? `${OP[O[i - 1]]} ` : ""}${K.length == 2 && i == K[0] ? "(" : ""}4${K.length == 2 && i == K[1] ? ")" : ""}`,
              )
              .join(" ");
          const zeig = () => {
            const n = wert(text());
            const zaehlt = Number.isInteger(n) && n >= 0 && n < 10;
            const neu = zaehlt && !da.has(n);
            if (neu) da.add(n);
            Zl.innerHTML = `${[0, 1, 2, 3]
              .map(
                i =>
                  `${i ? `<button type="button" class="ma-opwahl" data-o="${i - 1}" aria-label="Rechenzeichen ${OP[O[i - 1]]}">${OP[O[i - 1]]}</button>` : ""}<button type="button" data-k="${i}" class="${[K.length == 2 && i == K[0] && "auf", K.length == 2 && i == K[1] && "zu", K.length && i >= K[0] && i <= (K[1] ?? K[0]) && "drin"].filter(Boolean).join(" ")}">4</button>`,
              )
              .join("")}<b>=</b><b>${Number.isInteger(n) ? n : "…"}</b>`;
            ort.querySelector(".ma-funde").innerHTML = Array.from(
              { length: 10 },
              (_, i) => `<span class="${da.has(i) ? "da" : ""}">${i}</span>`,
            ).join("");
            ort.querySelector(".ma-echo").innerHTML =
              K.length == 1
                ? hinweis("Und jetzt die zweite Vier antippen, bis zu der die Klammer gehen soll.", false)
                : neu
                  ? hinweis(
                      `${text()} = ${n}${da.size < 10 ? `. ${da.size} von 10 gefunden.` : ". Alle zehn gefunden!"}`,
                      false,
                    )
                  : Number.isInteger(n)
                    ? ""
                    : hinweis("Das geht nicht auf. Ändere ein Rechenzeichen.", false);
            ganz(Zl, "[data-o]").forEach(
              b =>
                (b.onclick = () => {
                  O[b.dataset.o] = (O[b.dataset.o] + 1) % 4;
                  zeig();
                  ganz(Zl, "[data-o]")[b.dataset.o].focus({ preventScroll: true });
                }),
            );
            ganz(Zl, "[data-k]").forEach(
              b =>
                (b.onclick = () => {
                  const i = +b.dataset.k;
                  K =
                    K.length == 1 && K[0] != i ? [Math.min(K[0], i), Math.max(K[0], i)] : K.length ? [] : [i];
                  zeig();
                }),
            );
            if (neu && da.size == 5) B.weiter("Fertig");
            if (neu && da.size == 10)
              B.sag("ham-jubelt", "Alle zehn! Und das mit vier einzigen Ziffern. Du bist mir einer!");
            neuZeichnen();
          };
          zeig();
        },
        (ort, B) => {
          B.sag(
            "alba-jubelt",
            "Dieselben vier Ziffern, und jedes Mal kommt etwas anderes heraus. Es kommt eben auf <b>Zeichen und Klammern</b> an.",
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 4.6 Drei Wege ---------- */
  ENTDECKEN.neu("wege", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "4 Netze, in jedem 17 Beutel, in jedem Beutel 25 Nüsse: <b>4 · 17 · 25</b>. Mit welchen zwei Zahlen fange ich an?",
          );
          B.tipp("Probier alle drei Paare aus. Bei welchem kannst du danach im Kopf weiterrechnen?");
          const Z = [4, 17, 25];
          const da = [];
          ort.innerHTML = `<p class="ma-ef">Tippe zwei Zahlen an, die du zuerst malnimmst.</p><div class="ma-paare"></div><ul class="ma-wegliste"></ul><div class="ma-echo" role="status"></div>`;
          const P = ort.querySelector(".ma-paare");
          P.innerHTML = Z.map(n => `<button type="button" aria-pressed="false">${n}</button>`).join(
            "<b>·</b>",
          );
          const K = ganz(P, "button");
          let erster = null;
          K.forEach(
            k =>
              (k.onclick = () => {
                if (!erster) {
                  erster = k;
                  return k.setAttribute("aria-pressed", "true");
                }
                const e = erster;
                erster = null;
                e.setAttribute("aria-pressed", "false");
                if (e == k) return;
                const [a, b] = [e, k].map(x => +x.textContent).sort((x, y) => x - y);
                const c = Z.find(n => n != a && n != b);
                const echo = ort.querySelector(".ma-echo");
                if (da.includes(c)) echo.innerHTML = hinweis("Dieses Paar hattest du schon.", false);
                else {
                  da.push(c);
                  echo.innerHTML = "";
                  ort
                    .querySelector(".ma-wegliste")
                    .insertAdjacentHTML(
                      "beforeend",
                      `<li>${a} · ${b} = <b>${a * b}</b>, dann ${a * b} · ${c} = <b>${a * b * c}</b></li>`,
                    );
                }
                if (da.length == 3) {
                  K.forEach(x => (x.disabled = true));
                  B.sag(
                    "alba",
                    "Drei Wege, und alle führen zu <b>1700</b>! Aber einer ist viel bequemer als die anderen.",
                  );
                  B.weiter("Welcher?");
                }
                neuZeichnen();
              }),
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Welcher Weg geht am leichtesten im Kopf?",
              w: ["zuerst 4 · 17", "zuerst 17 · 25", "zuerst 4 · 25"],
              a: 2,
              h: "Bei welchem Weg kommt in der Mitte eine Stufenzahl heraus: 10, 100 oder 1000?",
              l: "4 · 25 = 100, und 100 · 17 = 1700 siehst du sofort.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "Beim Multiplizieren darfst du <b>vertauschen</b> und <b>zusammenfassen</b>, wie es dir passt. Genau wie beim Addieren!",
                );
                B.weiter("Und bei Geteilt?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Super, das mache ich auch bei <b>24 : 6 : 2</b>! Zuerst 6 : 2 = 3, und dann 24 : 3 = 8.",
          );
          B.frage(
            {
              f: "Wie viel ist 24 : 6 : 2 wirklich?",
              a: 2,
              h: "Geh von links nach rechts: 24 Nüsse auf 6 Körbe, und jeder Korb wird noch einmal halbiert.",
              x: [[8, "So rechnet Ham Ster. Geh wirklich von links nach rechts."]],
              l: "24 : 6 = 4, und 4 : 2 = 2.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "ham-ups",
                  "2 und nicht 8! Beim <b>Dividieren</b> darf ich also nicht einfach umsortieren.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba-denkt",
            "Und <b>24 · 25</b>? Da steht gar keine 4. Aber ich sehe, wo sie sich versteckt!",
          );
          B.frage(
            {
              f: "Welche Rechnung hat denselben Wert wie 24 · 25?",
              w: ["20 · 4 · 25", "6 · 4 · 25", "12 · 12 · 25"],
              a: 1,
              kurz: true,
              h: "Die 24 soll als Malaufgabe geschrieben werden, in der eine 4 vorkommt.",
              x: [
                [0, "20 · 4 ist 80, nicht 24. Zerlegen heißt hier: in eine Malaufgabe."],
                [2, "12 · 12 ist 144, nicht 24."],
              ],
              l: "24 = 6 · 4, also 6 · 4 · 25 = 6 · 100 = 600.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "alba-jubelt",
                  "600! Die 25 hat ihren Partner gefunden. Solche <b>Partner</b> suchst du gleich selbst.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 4.7 Rote und weiße Kacheln ---------- */
  ENTDECKEN.neu("kacheln", (el, s, gut) => {
    const kacheln = (x, n = 10, r = 6) =>
      `<div class="ma-kacheln" style="--n:${n}" role="img" aria-label="${r} Reihen mit je ${x} roten und ${n - x} weißen Kacheln">${Array.from({ length: r * n }, (_, i) => `<i class="${i % n < x ? "ma-rot" : ""}"></i>`).join("")}</div>`;
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "deka",
            "Der Boden in meiner Küche: 6 Reihen, links rote Kacheln, rechts weiße. Verschieb die Grenze und schau auf die <b>Rechnung</b>!",
          );
          B.tipp("Probier mindestens vier verschiedene Grenzen aus. Was ändert sich, was bleibt gleich?");
          let x = 7;
          const da = new Set();
          ort.innerHTML = `<div class="ma-nebenan"><div class="ma-kachelplatz"></div><div><p class="ma-regler"><button type="button" data-d="-1" aria-label="weniger rote Kacheln">◀</button><b>Grenze</b><button type="button" data-d="1" aria-label="mehr rote Kacheln">▶</button></p><p class="ma-kachelrechnung" role="status"></p></div></div>`;
          const zeig = () => {
            da.add(x);
            ort.querySelector(".ma-kachelplatz").innerHTML = kacheln(x);
            ort.querySelector(".ma-kachelrechnung").innerHTML =
              `<b class="ma-rot">6 · ${x}</b> + <b>6 · ${10 - x}</b><br>= ${6 * x} + ${60 - 6 * x}<br>= <b>60</b>`;
            ganz(ort, "[data-d]").forEach(k => (k.disabled = x + +k.dataset.d < 1 || x + +k.dataset.d > 9));
            if (da.size == 4) {
              B.sag("ham-denkt", "Immer <b>60</b>, egal, wo ich die Grenze hinschiebe. Ist das Zauberei?");
              B.weiter("Warum ist das so?");
            }
            neuZeichnen();
          };
          ganz(ort, "[data-d]").forEach(
            k =>
              (k.onclick = () => {
                x += +k.dataset.d;
                zeig();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.frage(
            {
              f: "Warum kommt immer 60 heraus?",
              w: [
                "Es sind immer 6 Reihen mit zusammen 10 Kacheln.",
                "Weil 60 eine glatte Zahl ist.",
                "Weil rote und weiße Kacheln gleich groß sind.",
              ],
              a: 0,
              h: "Was ändert sich am ganzen Boden, wenn du nur die Farben verschiebst?",
              l: "6 · 7 + 6 · 3 und 6 · (7 + 3) zählen denselben Boden, nur einmal nach Farben und einmal im Ganzen.",
            },
            {
              platz: platzIn(ort, bild(kacheln(7))),
              danach() {
                B.sag(
                  "deka",
                  "Derselbe Boden, zwei Wege: <b>6 · 7 + 6 · 3</b> zählt nach Farben, <b>6 · (7 + 3)</b> zählt alles auf einmal.",
                );
                B.weiter("Wofür ist das gut?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Zum Beispiel für <b>6 · 98</b>. Ich tue so, als wären es 6 Reihen mit je 100. Das sind 600.",
          );
          B.frage(
            {
              f: "Wie viel muss Alba von 600 wieder abziehen?",
              a: 12,
              h: "In jeder Reihe sind 2 Kacheln zu viel. Und wie viele Reihen sind es?",
              x: [[2, "2 zu viel sind es in einer einzigen Reihe. Es sind aber 6 Reihen."]],
              l: "6 · 2 = 12, also 600 − 12 = 588.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag("alba-jubelt", "6 · 98 = 600 − 12 = <b>588</b>. Ganz ohne Papier!");
                B.weiter("Noch ein Trick");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "7 · 13 + 3 · 13? Zweimal malnehmen und dann auch noch addieren, das ist mir zu viel Arbeit.",
          );
          B.frage(
            {
              f: "Wie viele 13er sind das zusammen?",
              a: 10,
              h: "Sieben 13er und noch drei 13er.",
              x: [[130, "So viel kommt am Ende heraus. Gefragt ist, wie viele 13er es sind."]],
              l: "7 + 3 = 10, also 10 · 13 = 130.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "Zehn 13er sind 130, fertig! Mal geht es <b>mit</b> Klammer leichter, mal <b>ohne</b>. Du suchst dir den bequemen Weg aus.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 4.8 Die zerrissene Geschichte ---------- */
  ENTDECKEN.neu("geschichte", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "deka-denkt",
            "Oje, der Wind hat meine Rechengeschichte zerrissen! Bring die vier Streifen in die <b>richtige Reihenfolge</b>.",
          );
          B.tipp(
            "Jeder Streifen verrät, was vorher passiert sein muss. Und womit hört eine Rechengeschichte meistens auf?",
          );
          const T = [
            [
              "Die heilen Flaschen verteilt sie gerecht auf 9 Boote.",
              2,
              "„Die heilen Flaschen“: Da muss vorher etwas passiert sein.",
            ],
            ["Deka kauft 4 Kisten mit je 24 Flaschen Saft.", 0, ""],
            ["Wie viele Flaschen bekommt jedes Boot?", 3, "Die Frage steht meistens am Schluss."],
            [
              "Am Hafen fallen 6 Flaschen herunter und zerbrechen.",
              1,
              "Welche Flaschen denn? Sie müssen erst einmal da sein.",
            ],
          ];
          ort.innerHTML = `<p class="ma-ef">Tippe die Streifen der Reihe nach an.</p><div class="ma-geschichte">${T.map(([t]) => `<button type="button"><i></i><span>${t}</span></button>`).join("")}</div><div class="ma-echo" role="status"></div>`;
          const echo = ort.querySelector(".ma-echo");
          let dran = 0;
          ganz(ort, ".ma-geschichte button").forEach(
            (k, i) =>
              (k.onclick = () => {
                if (T[i][1] != dran) {
                  echo.innerHTML = hinweis(T[i][2] || "Das ist schon der Anfang der Geschichte.");
                  return neuZeichnen();
                }
                dran++;
                k.querySelector("i").textContent = dran;
                k.classList.add("ja");
                k.disabled = true;
                echo.innerHTML = "";
                if (dran == 4) {
                  B.sag("deka-jubelt", "So war es! Kaufen, zerbrechen, verteilen, und am Ende die Frage.");
                  B.weiter("Ausrechnen");
                }
                neuZeichnen();
              }),
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "4 Kisten mit je 24 Flaschen, davon zerbrechen 6. Der Rest kommt gerecht auf 9 Boote. <b>Ein Schritt nach dem anderen!</b>",
          );
          B.frage(
            {
              f: "Wie viele Flaschen sind nach dem Unglück noch heil?",
              a: 90,
              h: "Wie viele hat sie gekauft? Und wie viele sind dann zerbrochen?",
              x: [
                [96, "So viele hat Deka gekauft. 6 davon sind aber zerbrochen."],
                [72, "Nur 6 Flaschen sind zerbrochen, nicht 6 aus jeder Kiste."],
              ],
              l: "4 · 24 = 96, und 96 − 6 = 90.",
            },
            { platz: platzIn(ort), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "90 heile Flaschen für 9 Boote, das sind 10 für jedes. Jetzt schreibe ich <b>alles in eine Zeile</b>.",
          );
          B.frage(
            {
              f: "Welcher Rechenausdruck passt zur ganzen Geschichte?",
              w: ["4 · 24 − 6 : 9", "4 · (24 − 6) : 9", "(4 · 24 − 6) : 9"],
              a: 2,
              kurz: true,
              h: "Bevor verteilt wird, muss feststehen, wie viele Flaschen heil sind. Was gehört also in die Klammer?",
              x: [
                [0, "Punkt vor Strich: Da würden nur die 6 kaputten Flaschen verteilt."],
                [1, "Da würden aus jeder Kiste 6 Flaschen zerbrechen."],
              ],
              l: "Zuerst kaufen und zerbrechen, das steht in der Klammer. Danach wird durch 9 geteilt.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "alba-jubelt",
                  "So knackst du jede Sachaufgabe: <b>Was passiert nacheinander?</b> Dann rechnest du es in dieser Reihenfolge.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );
}

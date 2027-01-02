/* Werkstätten zu „Natürliche Zahlen“, Klasse 5, Abschnitt 6 (Kombinesien): Möglichkeiten zählen.

   flaggen     alle Signale aus drei Flaggen finden und mit einem Baumdiagramm zeigen, dass keines fehlt   (6.1)
   schloss     ein Zahlenschloss durchprobieren, bis man lieber rechnet                                     (6.2)
   haende      jeder gibt jedem die Hand: Warum hat Ham Ster alles doppelt?                                 (6.3)

   MOEGLICH.wegenetz(3, 2)   Straßenplan mit 3 mal 2 Häuserblocks, für die Frage nach den kürzesten Wegen */
const MOEGLICH = (() => {
  // Straßenplan: unten links steht das Schiff, oben rechts ist das Fest
  const wegenetz = (b, h) => {
    const [X, Y] = [46, 24];
    const block = (i, j) =>
      `<rect x="${X + i * 78 + 9}" y="${Y + j * 58 + 9}" width="60" height="40" rx="6"/>`;
    const felder = Array.from({ length: b * h }, (_, n) => block(n % b, Math.floor(n / b))).join("");
    const [x1, y1] = [X + b * 78, Y + h * 58];
    return `<svg class="ma-wegenetz" viewBox="0 0 ${x1 + 50} ${y1 + 32}" style="width:min(100%,${x1 + 50}px)" role="img" aria-label="Straßenplan mit ${b} mal ${h} Häuserblocks. Das Schiff liegt unten links, das Fest ist oben rechts."><rect class="strasse" x="${X - 9}" y="${Y - 9}" width="${b * 78 + 18}" height="${h * 58 + 18}" rx="10"/>${felder}<g class="schiff"><path d="M${X - 24} ${y1 - 3}H${X + 24}L${X + 15} ${y1 + 12}H${X - 15}Z"/><path d="M${X} ${y1 - 5}V${y1 - 29}L${X + 17} ${y1 - 9}Z"/></g><g class="fest"><path d="M${x1} ${Y + 12}V${Y - 20}"/><path d="M${x1} ${Y - 20}L${x1 + 25} ${Y - 12}L${x1} ${Y - 3}Z"/></g></svg>`;
  };
  return { wegenetz };
})();

if (typeof ENTDECKEN != "undefined") {
  const neuZeichnen = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const hinweis = (t, falsch = true) => `<p class="ma-hinweis${falsch ? " falsch" : ""}">${MZ.fest(t)}</p>`;
  const ganz = (el, q) => [...el.querySelectorAll(q)];
  const platzIn = (ort, oben = "") => {
    ort.innerHTML = `${oben}<div class="ma-platz"></div>`;
    return ort.querySelector(".ma-platz");
  };

  /* ---------- 6.1 Flaggen ---------- */
  const FLAGGEN = {
    r: ["rote Flagge", "#e8483b", '<circle cx="30" cy="20" r="9" fill="#fff"/>'],
    g: ["gelbe Flagge", "#ffd21f", '<path d="M2 20H58" stroke="#11181b" stroke-width="8"/>'],
    b: ["blaue Flagge", "#2b6ca3", '<rect x="21" y="12" width="18" height="16" fill="#fff"/>'],
  };
  const flagge = f =>
    `<svg class="ma-flagge" viewBox="0 0 60 40" aria-hidden="true"><rect x="2" y="2" width="56" height="36" rx="3" fill="${FLAGGEN[f][1]}"/>${FLAGGEN[f][2]}<rect class="rand" x="2" y="2" width="56" height="36" rx="3"/></svg>`;
  const palette = () =>
    `<p class="ma-palette">${Object.keys(FLAGGEN)
      .map(f => `<button type="button" data-f="${f}" aria-label="${FLAGGEN[f][0]}">${flagge(f)}</button>`)
      .join("")}</p>`;
  const vorgelesen = s => [...s].map(f => FLAGGEN[f][0].split(" ")[0].slice(0, -1)).join(", ");

  // Der Baum: drei Äste, an jedem zwei, an jedem davon einer. F[i][j] sind die beiden Flaggen unter Ast i, j
  const ERSTE = ["r", "g", "b"];
  const ganzerBaum = () =>
    ERSTE.map(a => {
      const [b, c] = ERSTE.filter(f => f != a);
      return [
        [b, c],
        [c, b],
      ];
    });
  const baumfeld = (F, dran = "") => {
    const X = i => [110, 330, 550][i];
    const x = (i, j) => X(i) + (j ? 55 : -55);
    const linie = (a, b, c, d) => `<path d="M${a} ${b}L${c} ${d}"/>`;
    const feld = (f, px, py, k) =>
      `<span class="${f ? "" : "ma-fehlt"}${k && k == dran ? " dran" : ""}" style="left:${(px / 6.6).toFixed(2)}%;top:${(py / 2.5).toFixed(2)}%">${f ? flagge(f) : "?"}</span>`;
    return `<div class="ma-baumfeld" role="img" aria-label="Baumdiagramm mit Flaggen: ${ERSTE.map((a, i) => F[i].map(w => vorgelesen(a + w.join(""))).join("; ")).join("; ")}"><svg viewBox="0 0 660 250">${ERSTE.map(
      (_, i) =>
        linie(330, 6, X(i), 44) +
        [0, 1].map(j => linie(X(i), 44, x(i, j), 132) + linie(x(i, j), 132, x(i, j), 218)).join(""),
    ).join(
      "",
    )}<circle cx="330" cy="7" r="6"/></svg>${ERSTE.map((a, i) => feld(a, X(i), 44) + [0, 1].map(j => feld(F[i][j][0], x(i, j), 132, `${i},${j},0`) + feld(F[i][j][1], x(i, j), 218, `${i},${j},1`)).join("")).join("")}</div>`;
  };

  ENTDECKEN.neu("flaggen", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Vor Kombinesien meldet sich jedes Schiff mit <b>drei Flaggen untereinander</b>. Jede Reihenfolge bedeutet etwas anderes. Welche Signale gibt es?",
          );
          B.tipp("Tippe drei Flaggen nacheinander an. Die erste hängt ganz oben. Jede gibt es nur einmal.");
          const da = [];
          let jetzt = "";
          ort.innerHTML = `<div class="ma-nebenan ma-hissen"><div class="ma-mast"></div><div>${palette()}<ul class="ma-signale" aria-label="Logbuch mit deinen Signalen"></ul><p class="ma-alleda"><button type="button" class="hell">Mehr gibt es nicht!</button></p></div></div><div class="ma-echo" role="status"></div>`;
          const echo = ort.querySelector(".ma-echo");
          const K = ganz(ort, "[data-f]");
          const fertig = ort.querySelector(".ma-alleda button");
          const zeig = () => {
            ort.querySelector(".ma-mast").innerHTML = [0, 1, 2]
              .map(i => (jetzt[i] ? flagge(jetzt[i]) : "<i></i>"))
              .join("");
            K.forEach(k => (k.disabled = jetzt.length < 3 && jetzt.includes(k.dataset.f)));
            neuZeichnen();
          };
          K.forEach(
            k =>
              (k.onclick = () => {
                if (jetzt.length == 3) jetzt = "";
                jetzt += k.dataset.f;
                echo.innerHTML = "";
                if (jetzt.length == 3) {
                  if (da.includes(jetzt)) echo.innerHTML = hinweis("Dieses Signal steht schon im Logbuch.");
                  else {
                    da.push(jetzt);
                    echo.innerHTML = hinweis(`Signal Nummer ${da.length}: ${vorgelesen(jetzt)}`, false);
                    ort
                      .querySelector(".ma-signale")
                      .insertAdjacentHTML(
                        "beforeend",
                        `<li aria-label="${vorgelesen(jetzt)}">${[...jetzt].map(flagge).join("")}</li>`,
                      );
                  }
                }
                zeig();
              }),
          );
          fertig.onclick = () => {
            if (da.length < 6) {
              echo.innerHTML = hinweis(
                da.length
                  ? "Doch! Da draußen fährt gerade ein Schiff mit einem Signal vorbei, das bei dir noch fehlt."
                  : "Dein Logbuch ist noch leer. Hiss zuerst ein Signal.",
              );
              return neuZeichnen();
            }
            [...K, fertig].forEach(k => (k.disabled = true));
            echo.innerHTML = "";
            B.sag("ham-denkt", "Sechs Signale! Aber woher weißt du, dass es <b>kein siebtes</b> gibt?");
            B.weiter("Gute Frage!");
          };
          zeig();
        },
        (ort, B) => {
          B.frage(
            {
              f: "Wie kannst du sicher sein, dass kein Signal fehlt?",
              w: [
                "Ich probiere einfach noch ein bisschen weiter.",
                "Ich ordne sie: erst alle mit Rot oben, dann alle mit Gelb oben, dann alle mit Blau oben.",
                "Sechs Signale reichen bestimmt für alle Schiffe.",
              ],
              a: 1,
              h: "Mit Glück findest du alles, aber sicher bist du dann nicht. Wie gehst du der Reihe nach vor?",
              l: "Wer der Reihe nach vorgeht, vergisst nichts.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag("deka", "Genau so mache ich das! Ich zeichne mir dazu sogar ein <b>Bild</b>.");
                B.weiter("Zeig her!");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Oben stehen die drei Möglichkeiten für die erste Flagge. Für <b>Rot</b> bin ich schon fertig. Machst du mit Gelb und Blau weiter?",
          );
          B.tipp("Welche Flaggen sind auf diesem Weg noch übrig? Setze sie der Reihe nach ein.");
          const F = ganzerBaum().map((w, i) => (i ? [["", ""], ["", ""]] : w)); // prettier-ignore
          const felder = [1, 2].flatMap(i => [0, 1].flatMap(j => [0, 1].map(e => [i, j, e])));
          ort.innerHTML = `<div class="ma-baumplatz"></div>${palette()}<div class="ma-echo" role="status"></div>`;
          const echo = ort.querySelector(".ma-echo");
          const zeig = () => {
            const d = felder.find(([i, j, e]) => !F[i][j][e]);
            ort.querySelector(".ma-baumplatz").innerHTML = baumfeld(F, d?.join());
            neuZeichnen();
            return d;
          };
          ganz(ort, "[data-f]").forEach(
            k =>
              (k.onclick = () => {
                const f = k.dataset.f;
                const [i, j, e] = felder.find(([i, j, e]) => !F[i][j][e]);
                if (f == ERSTE[i] || (e && f == F[i][j][0]))
                  echo.innerHTML = hinweis(
                    "Diese Flagge hängt auf diesem Weg schon. Jede gibt es nur einmal.",
                  );
                else if (!e && j && f == F[i][0][0])
                  echo.innerHTML = hinweis("Diesen Ast gibt es direkt daneben schon. Was geht noch?");
                else {
                  F[i][j][e] = f;
                  echo.innerHTML = "";
                }
                if (!zeig()) {
                  ort.querySelector(".ma-palette").remove();
                  B.sag(
                    "deka-jubelt",
                    "Fertig! So ein Bild heißt <b>Baumdiagramm</b>. Jeder Weg von oben bis ganz unten ist ein Signal.",
                  );
                  B.weiter();
                  neuZeichnen();
                }
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.frage(
            {
              f: "Wie viele Signale zeigt der Baum?",
              a: 6,
              h: "Jeder Weg hat ein Ende. Zähle also nur ganz unten.",
              x: [
                [
                  15,
                  "Das sind alle Flaggen im Bild. Ein Signal ist aber ein ganzer Weg von oben nach unten.",
                ],
                [3, "So viele Äste beginnen oben. Danach teilen sie sich aber noch."],
                [9, "Zähl nur die Enden. Oben fängt jeder Weg erst an."],
              ],
              l: "Unten sind sechs Enden, also gibt es sechs Signale.",
            },
            {
              platz: platzIn(ort, baumfeld(ganzerBaum())),
              danach: () =>
                B.sag(
                  "alba-jubelt",
                  "Sechs Enden, sechs Signale, und mit dem Baum weißt du <b>sicher</b>, dass keines fehlt!",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 6.2 Zahlenschloss ---------- */
  ENTDECKEN.neu("schloss", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham-ups",
            "Meine Keksdose! Auf jedem Ring stehen <b>0, 1 und 2</b>, aber die richtige Einstellung fällt mir nicht mehr ein. Probierst du alle durch?",
          );
          B.tipp(
            "Lass den linken Ring stehen und dreh erst den rechten durch. Dann geht links eine Ziffer weiter.",
          );
          const R = [0, 0];
          const da = new Set(["00"]);
          ort.innerHTML = `<div class="ma-nebenan ma-aufschliessen"><div class="ma-schloss">${[0, 1]
            .map(
              r =>
                `<div class="ma-schlossring"><button type="button" data-r="${r}" data-d="1" aria-label="${r ? "rechter" : "linker"} Ring, eine Ziffer weiter">▲</button><b></b><button type="button" data-r="${r}" data-d="2" aria-label="${r ? "rechter" : "linker"} Ring, eine Ziffer zurück">▼</button></div>`,
            )
            .join(
              "",
            )}</div><table class="ma-codetafel" aria-label="Diese Einstellungen hast du schon probiert"><tbody>${[0, 1, 2].map(i => `<tr>${[0, 1, 2].map(j => `<td data-c="${i}${j}"></td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="ma-echo" role="status"></div>`;
          const K = ganz(ort, "[data-r]");
          const zeig = () => {
            ganz(ort, ".ma-schlossring b").forEach((b, r) => (b.textContent = R[r]));
            ganz(ort, "[data-c]").forEach(f => {
              const c = f.dataset.c;
              f.textContent = da.has(c) ? c : "";
              f.className = `${da.has(c) ? "da" : ""}${c == R.join("") ? " jetzt" : ""}`;
            });
            const n = da.size;
            ort.querySelector(".ma-echo").innerHTML = hinweis(
              n < 9
                ? `${n} ${n == 1 ? "Einstellung" : "Einstellungen"} probiert. Die Dose bleibt zu.`
                : "9 Einstellungen, mehr gibt es nicht.",
              false,
            );
            if (n == 9) {
              K.forEach(k => (k.disabled = true));
              B.sag(
                "deka",
                "In meiner Tabelle siehst du sofort, ob noch etwas fehlt. Es sind <b>9 Einstellungen</b>.",
              );
              B.weiter();
            }
            neuZeichnen();
          };
          K.forEach(
            k =>
              (k.onclick = () => {
                R[k.dataset.r] = (R[k.dataset.r] + +k.dataset.d) % 3;
                da.add(R.join(""));
                zeig();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.frage(
            {
              f: "Mit welcher Rechnung kommst du auf die 9?",
              w: ["3 + 3", "3 · 3", "3 · 2"],
              kurz: true,
              a: 1,
              h: "Zu jeder Ziffer auf dem linken Ring passen alle drei Ziffern auf dem rechten.",
              l: "Drei Zeilen mit je drei Einstellungen: 3 · 3 = 9",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "ham",
                  "Die Dose ist immer noch zu. Oh, da hinten ist ja noch ein <b>dritter Ring</b>!",
                );
                B.weiter("Auch das noch!");
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Auf dem dritten Ring stehen auch 0, 1 und 2. Wie viele Einstellungen gibt es jetzt?",
              a: 27,
              h: "Aus jeder alten Einstellung werden drei neue. Aus 00 zum Beispiel 000, 001 und 002.",
              x: [
                [12, "Es kommen nicht nur drei dazu. Aus jeder der 9 Einstellungen werden drei neue."],
                [18, "Aus jeder der 9 Einstellungen werden drei neue, nicht zwei."],
              ],
              l: "3 · 3 · 3 = 27",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "Jeder Ring nimmt die Zahl mal 3. Das muss ich gar nicht mehr aufschreiben, das kann ich <b>ausrechnen</b>!",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-ups",
            "Oje. Auf den Ringen stehen gar nicht nur 0, 1 und 2, sondern alle Ziffern von <b>0 bis 9</b>.",
          );
          B.frage(
            {
              f: "Wie viele Einstellungen haben drei Ringe mit den Ziffern 0 bis 9?",
              a: 1000,
              h: "Wie viele Ziffern stehen auf jedem Ring? Zähle die 0 mit.",
              x: [
                [30, "Das ist 10 + 10 + 10. Jeder Ring nimmt die Zahl aber mal 10."],
                [729, "Zähl noch einmal nach: Von 0 bis 9 sind es zehn Ziffern, nicht neun."],
                [999, "Fast! Die Einstellung 000 gibt es auch."],
              ],
              l: "10 · 10 · 10 = 1000, von 000 bis 999",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag("ham-denkt", "1000! Für jede brauche ich <b>3 Sekunden</b>. Gibt es heute noch Kekse?");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Wie lange dauert es höchstens, bis die Dose offen ist?",
              w: ["5 Minuten", "50 Minuten", "5 Stunden"],
              kurz: true,
              a: 1,
              h: "Das sind 3000 Sekunden. Eine Minute hat 60 Sekunden.",
              l: "3000 : 60 = 50",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba",
                  "Schreib für jede Entscheidung auf, wie viele Möglichkeiten es gibt. Dann <b>multiplizierst</b> du. Das ist das <b>Zählprinzip</b>.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 6.3 Jeder mit jedem ---------- */
  const F = "bilder/mathe/figuren/";
  const LEUTE = [
    ["Alba", `<img src="${F}alba.svg" alt="">`, 50, 16],
    ["Deka", `<img src="${F}deka.svg" alt="">`, 85, 50],
    ["Ham Ster", `<img src="${F}ham.svg" alt="">`, 50, 84],
    ["Du", "Du", 15, 50],
  ];
  ENTDECKEN.neu("haende", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham-jubelt",
            "Hafenfest! Zur Begrüßung gibt <b>jeder jedem einmal</b> die Hand. Wie oft ist das bei uns vieren?",
          );
          B.tipp("Tippe zwei an, die sich die Hand geben. Dann siehst du eine Linie zwischen ihnen.");
          const da = [];
          let eins = -1;
          ort.innerHTML = `<div class="ma-kreis"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>${LEUTE.map(([n, b, x, y], i) => `<button type="button" data-i="${i}" aria-pressed="false" aria-label="${n}" style="left:${x}%;top:${y}%">${b}</button>`).join("")}</div><div class="ma-echo" role="status"></div>`;
          const K = ganz(ort, "[data-i]");
          const echo = ort.querySelector(".ma-echo");
          const zeig = t => {
            ort.querySelector("svg").innerHTML = da
              .map(([a, b]) => `<path d="M${LEUTE[a][2]} ${LEUTE[a][3]}L${LEUTE[b][2]} ${LEUTE[b][3]}"/>`)
              .join("");
            K.forEach((k, i) => k.setAttribute("aria-pressed", i == eins));
            echo.innerHTML = t;
            neuZeichnen();
          };
          K.forEach(
            (k, i) =>
              (k.onclick = () => {
                if (da.length == 6) return;
                if (eins < 0 || eins == i) {
                  eins = eins == i ? -1 : i;
                  return zeig(
                    eins < 0
                      ? ""
                      : hinweis(`Wem ${i == 3 ? "gibst du" : `gibt ${LEUTE[i][0]}`} die Hand?`, false),
                  );
                }
                const p = [eins, i].sort();
                eins = -1;
                if (da.some(q => q.join() == p.join()))
                  return zeig(hinweis("Die beiden haben sich schon begrüßt."));
                da.push(p);
                zeig(hinweis(`${da.length} ${da.length == 1 ? "Händedruck" : "Händedrücke"}`, false));
                if (da.length == 6) {
                  ort.querySelector(".ma-kreis").classList.add("voll");
                  B.sag(
                    "ham",
                    "Komisch. Jeder von uns vier gibt drei anderen die Hand. Das sind doch 4 · 3 = <b>12</b>?",
                  );
                  B.weiter("Warum nur 6?");
                }
              }),
          );
          zeig("");
        },
        (ort, B) => {
          B.frage(
            {
              f: "Warum sind es nur 6 Händedrücke?",
              w: [
                "Ham Ster hat jeden Händedruck doppelt gezählt.",
                "Zwei haben sich nicht begrüßt.",
                "4 · 3 ist gar nicht 12.",
              ],
              a: 0,
              h: "Deka gibt Alba die Hand. Gibt Alba dann nicht auch Deka die Hand?",
              l: "Deka mit Alba und Alba mit Deka ist derselbe Händedruck. Also nur halb so viele: 12 : 2 = 6",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "Stimmt, <b>halbieren</b>! Da kommen noch zwei Gäste, jetzt sind wir zu sechst.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Wie viele Händedrücke sind es bei 6 Leuten?",
              a: 15,
              h: "Jeder gibt 5 anderen die Hand. Rechne erst wie Ham Ster, dann halbiere.",
              x: [
                [30, "Fast! Jetzt ist jeder Händedruck noch doppelt gezählt."],
                [36, "Sich selbst gibt niemand die Hand. Jeder hat nur 5 andere."],
                [18, "Jeder hat nur 5 andere, nicht 6."],
                [8, "Die beiden Neuen begrüßen doch alle, die schon da sind."],
              ],
              l: "6 · 5 : 2 = 15",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "alba",
                  "Und jetzt das große Fest mit <b>10 Gästen</b>! Alle stoßen mit Saft an, jeder mit jedem genau einmal.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Wie oft klingen die Gläser?",
              a: 45,
              h: "Jeder stößt mit 9 anderen an. Und dann?",
              x: [
                [90, "Denk ans Halbieren: Jedes Anstoßen gehört zu zwei Leuten."],
                [50, "Mit sich selbst stößt niemand an. Jeder hat nur 9 andere."],
                [100, "Mit sich selbst stößt niemand an, und jedes Anstoßen zählt nur einmal."],
              ],
              l: "10 · 9 : 2 = 45",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba-jubelt",
                  "Frag dich also immer: Ist <b>Deka mit Alba</b> dasselbe wie <b>Alba mit Deka</b>? Dann hast du alles doppelt und musst halbieren.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );
}

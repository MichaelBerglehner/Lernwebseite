/* Werkstätten zum Entdecken für „Natürliche Zahlen“, Klasse 5, Abschnitt 1 (Strahlsund), zweiter Teil:
   groesste     Ham Ster überbieten: Gibt es eine größte Zahl?          (1.1 Natürliche Zahlen)
   zaehlwerk    Vier Räder mit Ziffern drehen: Nachfolger, Vorgänger     (1.1 Natürliche Zahlen)
                Dasselbe Zählwerk gibt es für den 3D-Drucker, siehe zaehlwerk.html.
   muster       Muscheln im Winkel weiterlegen, Bild 10 ausrechnen      (1.3 Zahlenfolgen)
   tuersteher   Deka lässt nicht jede Zahl an Bord: Welche Regel gilt?   (1.4 Zahlenmengen)
   schwarm      Ein Schwarm ist fünf Sekunden lang zu sehen             (1.7 Schätzen) */
{
  const { de, lies, z, bis } = MZ;
  const neuZeichnen = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const mitMaus = () => matchMedia("(hover:hover)").matches;
  const NURZIFFERN = "Schreib nur Ziffern, zum Beispiel 4700 oder 47\u00a0000.";
  const eingabe = (name, knopf) =>
    `<form class="ma-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="${name}"><button type="submit">${knopf}</button></form>`;
  const hinweis = t => `<p class="ma-hinweis falsch">${t}</p>`;

  /* ---------- Wer hat die größte Zahl? ---------- */
  ENTDECKEN.neu("groesste", (el, s, gut) => {
    const STELLEN = [12, 13, 15]; // so lang darf die Zahl in jeder Runde sein, damit man Ham Ster noch überbieten kann
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          const L = [1000]; // abwechselnd Ham Ster und das Kind, immer größer
          let runde = 0;
          B.sag("ham", "Wer die größere Zahl sagt, gewinnt! Ich fange an: <b>1000</b>. Und du?");
          B.tipp("Deine Zahl muss größer sein als die von Ham Ster. Wie viel größer, ist egal.");
          ort.innerHTML = `<p class="ma-duell" aria-live="polite"></p>${eingabe("Deine Zahl", "Überbieten")}<div class="ma-echo" role="status"></div>`;
          const feld = ort.querySelector("input");
          const echo = ort.querySelector(".ma-echo");
          const zeig = () => {
            ort.querySelector(".ma-duell").innerHTML = L.map(
              (n, i) => `<span class="${i % 2 ? "du" : ""}">${de(n)}</span>`,
            ).join("<b>&lt;</b>");
          };
          ort.querySelector("form").onsubmit = e => {
            e.preventDefault();
            const n = lies(feld.value);
            const ham = L[L.length - 1];
            const fehler = isNaN(n)
              ? NURZIFFERN
              : n <= ham
                ? `${de(n)} ist nicht größer als ${de(ham)}. So gewinnst du nicht.`
                : String(n).length > STELLEN[runde]
                  ? `So breit ist der Zettel nicht. Nimm höchstens ${STELLEN[runde]} Stellen.`
                  : "";
            echo.innerHTML = fehler && hinweis(fehler);
            if (fehler) {
              feld.select();
              return neuZeichnen();
            }
            L.push(n);
            feld.value = "";
            runde++;
            if (runde == 1) {
              L.push(n + 1);
              B.sag("ham", `<b>${de(n + 1)}</b>! Das ist eins mehr als deine. Ätsch!`);
            } else if (runde == 2) {
              const m = n < 1e9 ? 1e9 : n * 10;
              L.push(m);
              B.sag(
                "ham-jubelt",
                `Jetzt pass auf: <b>${de(m)}</b>${m == 1e9 ? ", eine Milliarde" : ""}! Das ist die größte Zahl, die es gibt. Gewonnen!`,
              );
            } else {
              ort.querySelectorAll("input, button").forEach(x => (x.disabled = true));
              B.sag("ham-ups", "Das gibt es doch nicht. Kannst du mich denn <b>immer</b> überbieten?");
              B.weiter("Kann ich das?");
            }
            zeig();
            neuZeichnen();
          };
          zeig();
          if (mitMaus() && el.closest(".folie:not([hidden])")) feld.focus({ preventScroll: true });
        },
        (ort, B) => {
          B.sag("ham-denkt", "Und wenn ich eine Zahl sage, die so lang ist wie unser ganzes Schiff?");
          B.frage(
            {
              f: "Wie kannst du jede Zahl überbieten, ganz egal welche?",
              w: ["Ich zähle 1 dazu.", "Ich drehe die Ziffern um.", "Irgendwann geht das nicht mehr."],
              a: 0,
              h: "Probier es an 999\u00a0999 aus. Welche Zahl kommt beim Zählen direkt danach?",
              l: "",
            },
            {
              danach() {
                B.sag(
                  "alba",
                  "Genau. Nach jeder Zahl kommt noch eine, die um 1 größer ist: ihr <b>Nachfolger</b>. Darum gibt es keine größte Zahl.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Dann spielen wir eben andersherum! Wer die <b>kleinste</b> Zahl sagt, gewinnt. Aber nur Zahlen, mit denen man Kekse zählen kann.",
          );
          B.frage(
            {
              f: "Mit welcher Zahl gewinnst du sicher?",
              a: 1,
              h: "Das geht noch kleiner. Mit welcher Zahl fängst du an, wenn du Kekse zählst?",
              x: [[0, "Null Kekse braucht niemand zu zählen. Mit welcher Zahl fängst du beim Zählen an?"]],
              l: "Beim Zählen fängt man mit der 1 an.",
            },
            {
              danach() {
                B.sag("ham-ups", "Die 1! Da kommt keiner mehr drunter.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka-schreibt",
            "Ich schreibe die Zahlen zum Zählen der Reihe nach auf Bojen: 1, 2, 3 … und lasse keine aus.",
          );
          B.frage(
            {
              f: "Wann ist Deka damit fertig?",
              w: ["bei einer Million", "bei der allergrößten Zahl", "nie"],
              a: 2,
              h: "Denk an das Spiel mit Ham Ster: Was kommt nach jeder Zahl?",
              l: "Nach jeder Zahl kommt noch eine. Deka wird nie fertig.",
            },
            {
              danach() {
                B.sag(
                  "alba-jubelt",
                  "Nie! Es gibt <b>unendlich viele</b> Zahlen zum Zählen. Sie heißen natürliche Zahlen, und darum heißt unser Kurs „Unendlich“.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Dekas Zählwerk ---------- */
  // Räder mit den Ziffern 0 bis 9, rechts das Einerrad. Von Hand dreht sich jedes einzeln, plus() zählt um 1 weiter und
  // dreht alle mit, die sich dabei bewegen. Liefert { wert(), plus(), fest() }.
  const RADNAMEN = ["Einerrad", "Zehnerrad", "Hunderterrad", "Tausenderrad"];
  function raeder(el, start, hand) {
    const Z = [...String(start).padStart(4, "0")].map(Number);
    el.innerHTML = `<div class="ma-zaehlwerk" role="group" aria-label="Zählwerk mit vier Rädern">${Z.map(
      (_, i) => {
        const name = RADNAMEN[3 - i];
        const knopf = (d, zeichen, was) =>
          hand
            ? `<button type="button" data-rad="${i}" data-d="${d}" aria-label="${name} ${was}">${zeichen}</button>`
            : "";
        return `<div class="ma-rad${i ? "" : " tausender"}">${knopf(1, "▲", "eine Ziffer weiter")}<div class="fenster" data-rad="${i}"${hand ? ` role="spinbutton" tabindex="0" aria-label="${name}" aria-valuemin="0" aria-valuemax="9"` : ""}></div>${knopf(-1, "▼", "eine Ziffer zurück")}</div>`;
      },
    ).join("")}</div>`;
    const F = [...el.querySelectorAll(".fenster")];
    const zeig = (i, d = 0) => {
      const [z, f] = [Z[i], F[i]];
      f.innerHTML = `<span class="${d > 0 ? "ma-radvor" : d < 0 ? "ma-radrueck" : ""}"><i>${(z + 1) % 10}</i><b>${z}</b><i>${(z + 9) % 10}</i></span>`;
      if (hand) f.setAttribute("aria-valuenow", z);
    };
    let zu = false;
    const dreh = (i, d) => {
      if (zu) return;
      Z[i] = (Z[i] + d + 10) % 10;
      zeig(i, d);
    };
    Z.forEach((_, i) => zeig(i));
    if (hand) {
      el.querySelectorAll("button").forEach(b => (b.onclick = () => dreh(+b.dataset.rad, +b.dataset.d)));
      F.forEach((f, i) => {
        // Mit dem Finger drehen: Alle 36 Pixel springt das Rad eine Ziffer weiter
        let y = null;
        f.onpointerdown = e => {
          y = e.clientY;
          try {
            f.setPointerCapture(e.pointerId);
          } catch (_) {
            /* ohne Festhalten geht es auch */
          }
        };
        f.onpointermove = e => {
          if (y == null || Math.abs(e.clientY - y) < 36) return;
          const d = e.clientY < y ? -1 : 1; // nach unten ziehen holt die nächste Ziffer von oben herein
          dreh(i, d);
          y = e.clientY;
        };
        f.onpointerup = f.onpointercancel = () => (y = null);
        f.onkeydown = e => {
          const d = { ArrowUp: 1, ArrowDown: -1 }[e.key];
          if (!d) return;
          e.preventDefault();
          dreh(i, d);
        };
      });
    }
    return {
      wert: () => +Z.join(""),
      plus() {
        let i = 3;
        const bewegt = [];
        do {
          Z[i] = (Z[i] + 1) % 10;
          zeig(i, 1);
          bewegt.push(i);
        } while (!Z[i] && i--);
        F.forEach((f, j) => f.classList.toggle("bewegt", bewegt.includes(j)));
      },
      fest() {
        zu = true;
        el.querySelectorAll("button").forEach(b => (b.disabled = true));
      },
    };
  }

  ENTDECKEN.neu("zaehlwerk", (el, s, gut) => {
    // Das Zählwerk steht auf start, von Hand soll ziel eingestellt werden
    const stell = (start, ziel, sprich, tipps, danach) => (ort, B) => {
      B.sag(...sprich);
      B.tipp(tipps[0]);
      ort.innerHTML =
        '<div class="ma-zweit"><div class="ma-raeder"></div><button type="button" class="pr">Prüfen</button></div><div class="ma-echo" role="status"></div>';
      const W = raeder(ort.querySelector(".ma-raeder"), start, true);
      const echo = ort.querySelector(".ma-echo");
      ort.querySelector(".pr").onclick = () => {
        const n = W.wert();
        if (n == ziel) {
          W.fest();
          ort.querySelector(".pr").disabled = true;
          echo.innerHTML = "";
          B.sag(...danach);
          B.weiter();
        } else {
          echo.innerHTML = hinweis(n == start ? tipps[1] : tipps[2]);
        }
        neuZeichnen();
      };
    };

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "deka",
            "Das ist mein Zählwerk. Für jeden Kranich, der landet, drücke ich einmal auf <b>+ 1</b>. Mach du weiter und achte auf die Räder!",
          );
          B.tipp("Drück auf + 1. Jedes Rad, das sich gedreht hat, bekommt einen roten Rand.");
          ort.innerHTML =
            '<div class="ma-zweit"><div class="ma-raeder"></div><button type="button" class="ma-plus">+ 1</button></div><div class="ma-platz"></div>';
          const W = raeder(ort.querySelector(".ma-raeder"), 996);
          const k = ort.querySelector(".ma-plus");
          k.onclick = () => {
            W.plus();
            if (W.wert() < 1000) return;
            k.disabled = true;
            B.frage(
              {
                f: "Wie viele Räder haben sich beim Schritt von 999 auf 1000 gedreht?",
                a: 4,
                h: "Vorher stand auf drei Rädern eine 9, jetzt stehen dort lauter Nullen. Und das vierte Rad?",
                l: "Alle vier: Aus drei Neunen wurden Nullen, und das Tausenderrad ging von 0 auf 1.",
              },
              {
                platz: ort.querySelector(".ma-platz"),
                danach() {
                  B.sag(
                    "deka-jubelt",
                    "Alle vier! Springt ein Rad von 9 auf 0, geht das Rad links daneben um eine Ziffer weiter.",
                  );
                  B.weiter();
                },
              },
            );
          };
        },
        stell(
          3999,
          4000,
          [
            "ham-ups",
            "Oh, jetzt klemmt das + 1. Dann drehen wir eben von Hand! Es steht auf 3999. Stell den <b>Nachfolger</b> ein.",
          ],
          [
            "Tippe auf die Pfeile über und unter einem Rad. Der Nachfolger ist die Zahl, die beim Zählen direkt danach kommt.",
            "Das ist noch die 3999. Welche Zahl kommt beim Zählen danach?",
            "Nach der 9 kommt auf jedem Rad die 0, und das Rad links daneben geht eins weiter. Hast du alle Räder gedreht?",
          ],
          ["ham-jubelt", "4000! Da mussten sich wieder alle vier Räder drehen."],
        ),
        stell(
          5200,
          5199,
          [
            "deka",
            "Ein Kranich ist wieder weggeflogen. Es steht auf 5200. Stell die Zahl direkt davor ein, den <b>Vorgänger</b>.",
          ],
          [
            "Dreh das Einerrad um eine Ziffer zurück. Welche Ziffer kommt vor der 0?",
            "Das ist noch die 5200. Der Vorgänger ist um 1 kleiner.",
            "Rückwärts kommt vor der 0 die 9, und das Rad links daneben geht auch eins zurück. Prüf jedes Rad!",
          ],
          ["deka-jubelt", "5199, genau. Drei Räder haben sich gedreht, nur das Tausenderrad nicht."],
        ),
        (ort, B) => {
          B.sag(
            "deka-denkt",
            "Mein Einerrad ist schon ganz abgenutzt, das Tausenderrad sieht aus wie neu. Warum wohl?",
          );
          B.frage(
            {
              f: "Das Einerrad dreht sich einmal ganz herum. Was macht das Zehnerrad dabei?",
              w: [
                "Es bleibt stehen.",
                "Es geht um eine Ziffer weiter.",
                "Es dreht sich auch einmal ganz herum.",
              ],
              a: 1,
              h: "Zähl in Gedanken von 0 bis 10: Was steht am Ende auf den beiden Rädern?",
              l: "Nach zehn Schritten steht das Einerrad wieder auf 0, und das Zehnerrad steht auf 1.",
            },
            { danach: () => B.weiter("Und das Tausenderrad?") },
          );
        },
        (ort, B) => {
          B.sag("ham-denkt", "Dann muss das Einerrad für das Tausenderrad ja ewig laufen!");
          B.frage(
            {
              f: "Wie oft dreht sich das Einerrad ganz herum, bis das Tausenderrad um eine Ziffer weitergeht?",
              a: 100,
              h: "Bis 1000 sind es 1000 Schritte. Bei jeder ganzen Drehung macht das Einerrad zehn davon.",
              x: [
                [1000, "Das sind die einzelnen Schritte. Eine ganze Drehung sind aber zehn Schritte."],
                [10, "Nach zehn Drehungen geht erst das Hunderterrad weiter."],
              ],
              l: "1000 Schritte : 10 Schritte für jede Drehung = 100 Drehungen",
            },
            {
              danach() {
                B.sag(
                  "alba",
                  "Jedes Rad ist <b>zehnmal so viel wert</b> wie das rechts daneben. Auf diesen Trick kommen wir bei den großen Zahlen zurück.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Muscheln im Winkel ---------- */
  // Felder eines Bildes, Reihe für Reihe von oben: der Winkel hat seine Ecke links unten, die Treppe steigt nach rechts ab
  const WINKEL = n => Array.from({ length: n * n }, (_, i) => i % n == 0 || i >= n * (n - 1));
  const TREPPE = n => Array.from({ length: n * n }, (_, i) => i % n <= Math.floor(i / n));
  const figur = (n, F, was = "muschel") =>
    `<div class="ma-figur ${was}" style="--n:${n}">${F.map(a => `<i${a ? ' class="an"' : ""}></i>`).join("")}</div>`;
  const reihe = (bilder, mehr = "") =>
    `<div class="ma-figuren">${bilder.map(([h, t]) => `<div>${h}<b>${t}</b></div>`).join("")}${mehr}</div>`;

  ENTDECKEN.neu("muster", (el, s, gut) => {
    const N = 5; // so viele Felder ist der Platz zum Legen breit
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag("deka", "Ich lege Bilder aus Muscheln. Drei habe ich schon. Kannst du <b>Bild 4</b> legen?");
          B.tipp("Schau dir die Ecke an. Wie viele Muscheln liegen nach oben, wie viele nach rechts?");
          const L = Array(N * N).fill(false);
          ort.innerHTML = `${reihe(
            [1, 2, 3].map(n => [figur(n, WINKEL(n)), "Bild " + n]),
            `<div><div class="ma-legen" style="--n:${N}">${L.map((_, i) => `<button type="button" data-i="${i}" aria-pressed="false" aria-label="Reihe ${Math.floor(i / N) + 1}, Platz ${(i % N) + 1}"></button>`).join("")}</div><b>Bild 4</b></div>`,
          )}<div class="pruefzeile"><button type="button" class="pr">Prüfen</button></div><div class="ma-echo" role="status"></div>`;
          const echo = ort.querySelector(".ma-echo");
          ort.querySelectorAll("[data-i]").forEach(
            b =>
              (b.onclick = () => {
                const i = +b.dataset.i;
                L[i] = !L[i];
                b.setAttribute("aria-pressed", L[i]);
                echo.innerHTML = "";
              }),
          );
          ort.querySelector(".pr").onclick = () => {
            const an = L.map((a, i) => (a ? i : -1)).filter(i => i >= 0);
            const X = an.map(i => i % N);
            const Y = an.map(i => Math.floor(i / N));
            const [x, y] = [Math.min(...X), Math.min(...Y)];
            // Liegt irgendwo auf dem Platz genau der Winkel mit vier Muscheln auf jeder Seite?
            const passt =
              an.length == 7 &&
              x + 4 <= N &&
              y + 4 <= N &&
              WINKEL(4).every((a, i) => L[(y + Math.floor(i / 4)) * N + x + (i % 4)] == a);
            if (passt) {
              ort.querySelectorAll("button").forEach(b => (b.disabled = true));
              echo.innerHTML = "";
              B.sag("deka-jubelt", "Genau so! Jede Seite ist um eine Muschel länger geworden.");
              B.weiter();
            } else {
              echo.innerHTML = hinweis(
                !an.length
                  ? "Tippe auf die Felder. Dann liegt dort eine Muschel."
                  : an.length != 7
                    ? `Du hast ${an.length} ${an.length == 1 ? "Muschel" : "Muscheln"} gelegt. Zähle in Bild 1, 2 und 3 nach: Wie viele kommen jedes Mal dazu?`
                    : "Die Anzahl stimmt schon. Aber sieht dein Bild so aus wie die anderen, nur größer?",
              );
            }
            neuZeichnen();
          };
        },
        (ort, B) => {
          B.sag("deka-schreibt", "Ich schreibe mir auf, wie viele Muscheln ich gebraucht habe.");
          ort.innerHTML = `${reihe([1, 2, 3, 4].map(n => [figur(n, WINKEL(n)), String(2 * n - 1)]))}<div class="ma-platz"></div>`;
          B.frage(
            {
              f: "Wie viele Muscheln braucht Bild 5?",
              a: 9,
              h: "1, 3, 5, 7: Wie viele kommen von Bild zu Bild dazu?",
              x: [[8, "Von 5 auf 7 kamen zwei Muscheln dazu, nicht eine."]],
              l: "Es kommen immer 2 dazu: 7 + 2 = 9.",
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter("Und Bild 10?") },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "Für Bild 10 muss ich bestimmt noch einmal zum Strand, Muscheln holen. Wie viele denn?",
          );
          ort.innerHTML = `${reihe([1, 2, 3, 4, 5].map(n => [figur(n, WINKEL(n)), String(2 * n - 1)]))}<div class="ma-platz"></div>`;
          B.frage(
            {
              f: "Wie viele Muscheln braucht Bild 10? Zeichnen musst du es nicht.",
              a: 19,
              h: "Bild 5 hat 9 Muscheln. Wie viele Schritte sind es noch bis Bild 10, und wie viele Muscheln kommen jedes Mal dazu?",
              x: [
                [
                  18,
                  "Doppelt so viele wie bei Bild 5 sind es nicht. Zähl die Schritte von Bild 5 bis Bild 10.",
                ],
                [
                  20,
                  "Ganz knapp! Nach oben 10 und nach rechts 10, aber die Muschel in der Ecke zählt nur einmal.",
                ],
                [
                  14,
                  "Von Bild 5 bis Bild 10 sind es fünf Schritte, und jedes Mal kommen zwei Muscheln dazu.",
                ],
              ],
              l: "Von Bild 5 bis Bild 10 sind es 5 Schritte: 9 + 5 · 2 = 19.",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "deka",
                  "Ich rechne so: 10 nach oben, 10 nach rechts, und die Ecke habe ich doppelt gezählt: 10 + 10 − 1 = 19. Bei <b>Bild 100</b> sind es dann 199!",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("ham", "Ich lege lieber Kekse, und zwar als Treppe. Meine nächste wird riesig!");
          ort.innerHTML = `${reihe([1, 2, 3, 4].map(n => [figur(n, TREPPE(n), "keks"), String((n * (n + 1)) / 2)]))}<div class="ma-platz"></div>`;
          B.frage(
            {
              f: "1, 3, 6, 10: Wie viele Kekse braucht Ham Ster für das nächste Bild?",
              a: 15,
              h: "Hier kommen nicht immer gleich viele dazu. Erst 2, dann 3, dann 4. Und jetzt?",
              x: [[14, "Zuletzt kamen 4 dazu. Die neue Stufe unten ist aber wieder um einen Keks länger."]],
              l: "Es kommen 2, 3, 4 und dann 5 dazu: 10 + 5 = 15.",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "alba",
                  "Ob 1, 3, 5, 7 oder 1, 3, 6, 10: Solche Zahlen folgen einer <b>Regel</b>. Wer sie findet, weiß immer, wie es weitergeht. Das nennt man <b>Zahlenfolge</b>.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Wer darf an Bord? ---------- */
  ENTDECKEN.neu("tuersteher", (el, s, gut) => {
    // Eine Runde: Das Kind fragt mit eigenen Zahlen nach, dann wählt es die Regel
    const runde = (start, hat, frage, sprich, danach) => (ort, B) => {
      const AN = start[0].slice();
      const AUS = start[1].slice();
      let gefragt = 0;
      B.sag(...sprich);
      B.tipp("Probier verschiedene Zahlen aus: kleine und große, gerade und ungerade.");
      ort.innerHTML = `<div class="ma-bord"><div><b>Darf an Bord</b><p class="an"></p></div><div><b>Muss warten</b><p class="aus"></p></div></div><div class="ma-zweit">${eingabe("Zahl, nach der du fragst", "Deka fragen")}<div class="ma-echo" role="status"></div></div><div class="ma-platz"></div>`;
      const feld = ort.querySelector("input");
      const echo = ort.querySelector(".ma-echo");
      const zeig = neu => {
        [
          [".an", AN],
          [".aus", AUS],
        ].forEach(([k, L]) => {
          ort.querySelector(k).innerHTML = L.map(
            n => `<span${n === neu ? ' class="neu"' : ""}>${de(n)}</span>`,
          ).join("");
        });
        neuZeichnen();
      };
      ort.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const n = lies(feld.value);
        feld.value = "";
        if (isNaN(n) || n > 999999) {
          echo.innerHTML = hinweis(isNaN(n) ? NURZIFFERN : "So lange Zahlen passen nicht auf den Steg.");
          return neuZeichnen();
        }
        const schon = AN.includes(n) || AUS.includes(n);
        if (!schon) (hat(n) ? AN : AUS).push(n);
        // Auf dem Steg ist nur Platz für die letzten Zahlen
        [AN, AUS].forEach(L => L.length > 9 && L.splice(start[L == AN ? 0 : 1].length, 1));
        echo.innerHTML = `<p class="ma-hinweis">${de(n)}: ${hat(n) ? "Ja, darf an Bord." : "Nein, muss warten."}</p>`;
        zeig(n);
        if (!schon && ++gefragt == 2)
          B.frage(frage, {
            platz: ort.querySelector(".ma-platz"),
            danach() {
              ort.querySelectorAll("form input, form button").forEach(x => (x.disabled = true));
              B.sag(...danach);
              B.weiter();
            },
          });
      };
      zeig();
    };

    ENTDECKEN.buehne(
      el,
      [
        runde(
          [
            [7, 21, 33],
            [8, 20],
          ],
          n => n % 2 == 1,
          {
            f: "Welche Regel hat sich Deka ausgedacht?",
            w: ["nur Zahlen unter 40", "nur ungerade Zahlen", "nur Zahlen mit einer 3"],
            a: 1,
            h: "Prüfe deine Regel an allen Zahlen: Passt sie zu jeder, die an Bord darf, und zu keiner, die warten muss?",
            x: [
              [0, "Dann dürfte auch die 8 an Bord. Sie muss aber warten."],
              [2, "Dann müsste die 7 warten. Sie darf aber an Bord."],
            ],
            l: "7, 21 und 33 sind ungerade, 8 und 20 sind gerade.",
          },
          [
            "deka",
            "Nicht jede Zahl darf heute an Bord. Die Regel verrate ich nicht. Aber du darfst mich <b>nach Zahlen fragen</b>!",
          ],
          ["deka-jubelt", "Erraten: Heute fahren nur die <b>ungeraden Zahlen</b> mit."],
        ),
        runde(
          [
            [15, 40, 105],
            [12, 51],
          ],
          n => n > 0 && n % 5 == 0,
          {
            f: "Und welche Regel gilt heute?",
            w: ["nur Zahlen mit einer 5", "nur Zahlen über 12", "nur Zahlen aus der Fünferreihe"],
            a: 2,
            h: "Schau dir die letzte Ziffer der Zahlen an, die an Bord dürfen.",
            x: [
              [0, "Dann dürfte auch die 51 an Bord, und die 40 müsste warten."],
              [1, "Dann dürfte auch die 51 an Bord. Sie muss aber warten."],
            ],
            l: "15, 40 und 105 stehen in der Fünferreihe, 12 und 51 nicht.",
          },
          ["deka", "Neuer Tag, neue Regel. Frag mich wieder!"],
          ["deka-jubelt", "Stimmt, heute ist die <b>Fünferreihe</b> dran: 5, 10, 15, 20 und so weiter."],
        ),
        (ort, B) => {
          B.sag(
            "deka-schreibt",
            "Damit ich nicht jedes Mal alles erklären muss, hänge ich eine Liste an den Steg. Das hier ist die vom ersten Tag.",
          );
          ort.innerHTML = '<p class="ma-zettel">U = {1; 3; 5; 7; …}</p><div class="ma-platz"></div>';
          B.frage(
            {
              f: "Was bedeuten die drei Punkte am Ende?",
              w: ["Drei Zahlen fehlen noch.", "Es geht immer so weiter.", "Hier ist die Liste zu Ende."],
              a: 1,
              h: "Darf die 9 mit, obwohl sie nicht auf dem Zettel steht? Und die 1001?",
              l: "Nach der 7 kommen 9, 11, 13 und so weiter, ohne Ende.",
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag("ham", "Und die 33? Die steht doch gar nicht auf dem Zettel!");
          ort.innerHTML = '<p class="ma-zettel">U = {1; 3; 5; 7; …}</p><div class="ma-platz"></div>';
          B.frage(
            {
              f: "Welche von diesen Zahlen gehören auch zu U?",
              art: "mehrfach",
              w: ["33", "50", "99", "100", "1001"],
              a: [0, 2, 4],
              h: "Setz die Liste in Gedanken fort: 9, 11, 13, 15 … Alle ungeraden Zahlen kommen irgendwann dran.",
              l: "Zu U gehören alle ungeraden Zahlen: 33, 99 und 1001.",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "alba",
                  "So eine Liste mit geschweiften Klammern heißt <b>Menge</b>. Jede Zahl, die dazugehört, ist ein <b>Element</b> der Menge, auch wenn sie nicht dasteht.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Fünf Sekunden Schwarm ---------- */
  ENTDECKEN.neu("schwarm", (el, s, gut) => {
    const [SP, ZE] = [4, 3];
    const felder = SP * ZE;
    // Ein Schwarm, der in der Mitte dichter ist. Mindestens zwei Felder sollen zum Ganzen passen, und keines ist leer.
    const dicht = (x, y) => Math.max(0.07, Math.exp(-((x - 0.5) ** 2) * 12 - (y - 0.5) ** 2 * 8));
    const B0 = bis(
      () => RASTER.streue(z(170, 225), SP, ZE, dicht),
      b => {
        const m = b.P.length / felder;
        const gut = b.F.filter(c => Math.abs(c - m) < m * 0.2).length;
        return gut > 1 && Math.min(...b.F) > 3 && Math.min(...b.F) < m * 0.6 && Math.max(...b.F) > m * 1.3;
      },
    );
    const n = B0.P.length;
    const mittel = n / felder;
    let tipp = 0;
    let feld = -1;
    el.zeit = 5000; // so lange ist der Schwarm zu sehen
    el.schwarm = B0; // für die Tests

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Gleich fliegt ein Schwarm vorbei. Du siehst ihn nur <b>fünf Sekunden</b> lang. Bist du bereit?",
          );
          B.tipp("Falsch machen kannst du hier nichts. Schreib die Zahl hin, die dir am besten vorkommt.");
          const leer = { ...B0, P: [] };
          ort.innerHTML = `<div class="ma-himmel">${RASTER.bild(leer, { gitter: false, vogel: true })}<button type="button" class="ma-los">Los!</button></div><div class="ma-platz"></div>`;
          const himmel = ort.querySelector(".ma-himmel");
          ort.querySelector(".ma-los").onclick = () => {
            himmel.innerHTML = `${RASTER.bild(B0, { gitter: false, vogel: true })}<i class="ma-uhr" style="animation-duration:${el.zeit}ms"></i>`;
            setTimeout(() => {
              if (!himmel.isConnected) return;
              himmel.innerHTML = RASTER.bild(leer, { gitter: false, vogel: true });
              B.frage(
                {
                  f: "Weg sind sie! Wie viele Vögel waren das wohl?",
                  art: "vermutung",
                  h: "Falsch machen kannst du hier nichts. Schreib die Zahl hin, die dir am besten vorkommt.",
                },
                {
                  platz: ort.querySelector(".ma-platz"),
                  danach(_, v) {
                    tipp = v;
                    B.sag(
                      "ham",
                      `Du sagst ${de(v)}, ich sage tausend. Aber wer hat recht? Alba hat zum Glück ein Foto gemacht!`,
                    );
                    B.weiter("Foto ansehen");
                  },
                },
              );
            }, el.zeit);
          };
        },
        (ort, B) => {
          B.sag(
            "deka-denkt",
            "Alle einzeln zu zählen dauert ewig. Ich lege ein <b>Gitter</b> über das Foto und zähle nur <b>ein Feld</b>. Welches Gitter passt?",
          );
          B.tipp("Ein Feld soll schnell zu zählen sein. Es darf aber auch nicht fast leer sein.");
          ort.innerHTML = `<div class="ma-himmel">${RASTER.bild(B0, { gitter: false, vogel: true })}</div><div class="ma-wahl kurz">${[
            [2, 2],
            [SP, ZE],
            [12, 9],
          ]
            .map(
              ([a, b]) =>
                `<button type="button" data-g="${a},${b}" aria-pressed="false">${a * b} Felder</button>`,
            )
            .join("")}</div><p class="ma-ansage" role="status"></p>`;
          const ansage = ort.querySelector(".ma-ansage");
          ort.querySelectorAll("[data-g]").forEach(
            k =>
              (k.onclick = () => {
                const G = k.dataset.g.split(",").map(Number);
                ort.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x == k));
                ort.querySelector(".ma-himmel").innerHTML = RASTER.bild(B0, { gitter: G, vogel: true });
                const f = G[0] * G[1];
                ansage.textContent =
                  f < 10
                    ? "In jedem Feld sind noch viel zu viele Vögel zum Zählen."
                    : f > 50
                      ? "So winzige Felder! In vielen ist gar kein Vogel, in manchen sind drei."
                      : "Das passt: So ein Feld hat man schnell gezählt, und leer ist keines.";
                if (f == felder) {
                  ort.querySelectorAll("[data-g]").forEach(x => (x.disabled = true));
                  B.weiter();
                }
                neuZeichnen();
              }),
          );
        },
        (ort, B) => {
          B.sag("deka", "Und welches Feld soll ich zählen? <b>Tippe eines an.</b>");
          B.tipp("Such ein Feld aus, das nicht ganz voll und nicht fast leer ist, also ein mittleres.");
          const zeig = () => {
            ort.querySelector(".ma-himmel").innerHTML = RASTER.bild(B0, {
              gelb: feld,
              vogel: true,
              tippen: feld < 0,
            });
          };
          feld = -1;
          ort.innerHTML = '<div class="ma-himmel"></div><div class="ma-platz"></div>';
          const platz = ort.querySelector(".ma-platz");
          const waehle = e => {
            const r = e.target.closest?.("[data-f]");
            if (!r || feld >= 0) return;
            const c = B0.F[r.dataset.f];
            if (Math.abs(c - mittel) >= mittel * 0.35) {
              platz.innerHTML = hinweis(
                c < mittel
                  ? "Das Feld ist fast leer. Die meisten anderen sind voller. Nimm lieber ein mittleres."
                  : "Hier drängeln sich besonders viele. Die meisten anderen sind leerer. Nimm lieber ein mittleres.",
              );
              return neuZeichnen();
            }
            feld = +r.dataset.f;
            zeig();
            B.sag(
              "deka",
              "Gut gewählt: nicht ganz voll und nicht fast leer. So sieht ein mittleres Feld aus.",
            );
            B.frage(
              {
                f: "Zähle nach: Wie viele Vögel sind im gelben Feld?",
                art: "ungefaehr",
                a: c,
                von: c - 1,
                bis: c + 1,
                h: "Fahr mit dem Finger Reihe für Reihe durch das gelbe Feld und zähle noch einmal.",
                l: `Es sind ${c} Vögel.`,
              },
              { platz, danach: () => B.weiter() },
            );
          };
          ort.querySelector(".ma-himmel").onclick = waehle;
          ort.querySelector(".ma-himmel").onkeydown = e => {
            if (e.key != "Enter" && e.key != " ") return;
            e.preventDefault();
            waehle(e);
          };
          zeig();
        },
        (ort, B) => {
          const c = B0.F[feld];
          B.sag(
            "deka-schreibt",
            `In einem mittleren Feld sind <b>${c}</b> Vögel. Und das Gitter hat <b>${felder}</b> Felder.`,
          );
          B.frage(
            {
              f: "Wie viele Vögel sind es dann ungefähr zusammen?",
              a: c * felder,
              h: `Rechne ${felder} · ${c}: Das ist 10 · ${c} und noch 2 · ${c}.`,
              x: [
                [
                  c + felder,
                  "Nicht dazuzählen, sondern malnehmen: In jedem Feld sind ungefähr so viele Vögel.",
                ],
              ],
              l: `${felder} · ${c} = ${c * felder}`,
            },
            {
              danach() {
                const mit = Math.abs(c * felder - n);
                const ohne = Math.abs(tipp - n);
                B.sag(
                  "alba-jubelt",
                  `Ich habe das Foto ganz genau ausgezählt: Es sind <b>${n}</b>. Mit dem Gitter ${mit ? `lagst du um ${mit} daneben` : "hast du genau getroffen"}, beim ersten Mal ${ohne ? `um ${de(ohne)}` : "auch schon"}.${ohne < mit ? " Das war dann aber Glück!" : ""}`,
                );
                ort.insertAdjacentHTML(
                  "beforeend",
                  '<p class="ma-ef">Schätzen heißt nicht raten: erst teilen, dann ein Stück zählen, dann malnehmen.</p>',
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });
}

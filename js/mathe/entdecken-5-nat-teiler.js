/* Werkstätten zu „Natürliche Zahlen“, Klasse 5, Abschnitt 7 (Teilland): Teilbarkeit und Primzahlen.

   mangos        24 Mangos gerecht in Kisten packen: alle Teiler finden, dann Vielfache                     (7.1)
   nachtwache    20 Lampen, 20 Matrosen: Welche Lampen brennen am Ende?                                     (7.1, für Schnelle)
   tore          Wer darf durchs Tor mit der 5, der 2, der 4 und der 25? Die letzten Ziffern verraten es    (7.2)
   vertauschen   Ziffernkarten vertauschen und merken: Bei der 3 zählt die Quersumme                        (7.3)
   gedanken      Alba errät eine durchgestrichene Ziffer                                                    (7.3, für Schnelle)
   sieb          Primzahlen bis 100 mit dem Sieb fischen und Zahlen aus Primzahlen bauen                    (7.4)
   tuerme        zwei Leuchttürme blinken zusammen (kgV), zwei Seile werden zerschnitten (ggT)              (7.5)
   bausteine     ggT und kgV aus den Primzahlen von 36 und 60 bauen                                         (7.6)
   schatz        die Schatzkarte: Zahl suchen, Schloss öffnen und was in der Truhe liegt                    (7.7) */
if (typeof ENTDECKEN != "undefined") {
  const neuZeichnen = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const hinweis = (t, falsch = true) => `<p class="ma-hinweis${falsch ? " falsch" : ""}">${MZ.fest(t)}</p>`;
  const ganz = (el, q) => [...el.querySelectorAll(q)];
  const platzIn = (ort, oben = "") => {
    ort.innerHTML = `${oben}<div class="ma-platz"></div>`;
    return ort.querySelector(".ma-platz");
  };
  const geteilt = (n, d) => `${n} : ${d} = ${Math.floor(n / d)}${n % d ? ` Rest ${n % d}` : ""}`;
  const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const viele = (n, eins, mehr) => `${n} ${n == 1 ? eins : mehr}`;

  /* ---------- 7.1 Mangos in Kisten ---------- */
  const MANGO = '<i class="ma-mango"></i>';
  // n Mangos, in jeder Kiste k. Was übrig bleibt, liegt daneben.
  const kisten = (n, k) => {
    const voll = Math.floor(n / k);
    const rest = n % k;
    return `<div class="ma-mangos" role="img" aria-label="${viele(voll, "Kiste", "Kisten")} mit je ${viele(k, "Mango", "Mangos")}${rest ? `, ${rest} übrig` : ""}">${`<span class="ma-mangokiste" style="--b:${Math.ceil(Math.sqrt(k))}">${MANGO.repeat(k)}</span>`.repeat(voll)}${rest ? `<span class="ma-mangorest">${MANGO.repeat(rest)}</span>` : ""}</div>`;
  };
  ENTDECKEN.neu("mangos", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Willkommen auf Teilland! Hier sind <b>24 Mangos</b>. In jede Kiste sollen gleich viele, und keine darf übrig bleiben. Wie viele kommen in eine Kiste?",
          );
          B.tipp("Fang mit 1 Mango je Kiste an und geh der Reihe nach weiter. Insgesamt passen acht Zahlen.");
          ort.innerHTML = `<p class="ma-mangozahl" role="group" aria-label="Mangos in jeder Kiste">${Array.from({ length: 24 }, (_, i) => `<button type="button" data-n="${i + 1}">${i + 1}</button>`).join("")}</p><div class="ma-mangoplatz"></div><div class="ma-echo" role="status"></div>`;
          const echo = ort.querySelector(".ma-echo");
          const da = new Set();
          const K = ganz(ort, "[data-n]");
          K.forEach((k, i) => {
            const n = i + 1;
            k.onclick = () => {
              ort.querySelector(".ma-mangoplatz").innerHTML = kisten(24, n);
              const passt = 24 % n == 0;
              if (passt) da.add(n);
              k.classList.add(passt ? "ja" : "nein");
              K.forEach(b => b.setAttribute("aria-pressed", b == k));
              echo.innerHTML = hinweis(
                passt
                  ? `${viele(24 / n, "Kiste", "Kisten")} mit je ${viele(n, "Mango", "Mangos")}, das geht auf! Gefunden: ${da.size} von 8`
                  : `${viele(Math.floor(24 / n), "Kiste", "Kisten")} mit je ${n} Mangos, aber ${viele(24 % n, "Mango bleibt", "Mangos bleiben")} übrig.`,
                !passt,
              );
              if (da.size == 8) {
                K.forEach(b => (b.disabled = true));
                B.sag(
                  "deka",
                  "Alle acht gefunden! Ich habe aber viel weniger probiert. Bei mir bringt jede Zahl einen <b>Partner</b> mit.",
                );
                B.weiter("Wie denn?");
              }
              neuZeichnen();
            };
          });
        },
        (ort, B) => {
          B.frage(
            {
              f: "Deka hat erst vier Zahlen geprüft, von 1 bis 4. Muss sie noch weitersuchen?",
              w: [
                "Nein. Die 5 geht nicht, und die 6 steht schon da.",
                "Ja, sie muss alle Zahlen bis 24 prüfen.",
                "Ja, sie muss noch bis 12 weitersuchen.",
              ],
              a: 0,
              h: "Welche Zahl kommt nach der 4? Und welche danach? Schau, ob sie schon in der Tabelle steht.",
              l: "Nach der 4 kommt die 5, die geht nicht. Die 6 ist schon der Partner der 4. Ab da wiederholt sich alles.",
            },
            {
              platz: platzIn(
                ort,
                `<p class="ma-partner">${[1, 2, 3, 4].map(a => `<span><b>${a}</b> · <b>${24 / a}</b> = 24</span>`).join("")}</p>`,
              ),
              danach() {
                B.sag(
                  "alba",
                  "Geht es ohne Rest auf, dann heißt die Zahl <b>Teiler</b>. 24 hat die Teiler 1, 2, 3, 4, 6, 8, 12 und 24.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          const W = [1, 2, 3, 4, 6, 8, 16];
          B.frage(
            {
              f: "Jetzt sind es nur 16 Mangos. Welche Zahlen sind Teiler von 16?",
              art: "mehrfach",
              w: W,
              a: W.map((n, i) => (16 % n ? -1 : i)).filter(i => i >= 0),
              h: "Such Partner: 1 und 16, 2 und … Und welche Zahl ergibt mit sich selbst malgenommen 16?",
              l: "1 · 16, 2 · 8 und 4 · 4 ergeben 16.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag("deka-jubelt", "1 und 16, 2 und 8. Und die <b>4</b> ist ihr eigener Partner!");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Jetzt andersherum: In jede Kiste passen genau <b>6 Mangos</b>, und alle Kisten sind voll. Wie viele Mangos können es dann sein?",
          );
          const W = [6, 12, 16, 18, 24, 26, 30];
          B.frage(
            {
              f: "Tippe alle Zahlen an, die passen.",
              art: "mehrfach",
              w: W,
              a: W.map((n, i) => (n % 6 ? -1 : i)).filter(i => i >= 0),
              h: "Eine Kiste sind 6 Mangos, zwei Kisten 12. Zähl so weiter.",
              l: "6, 12, 18, 24 und 30 gehören zur Sechserreihe.",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba",
                  "Das sind <b>Vielfache</b> von 6. Davon gibt es unendlich viele. Teiler hat jede Zahl nur ein paar, denn größer als sie selbst kann keiner sein.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 7.1 Nachtwache ---------- */
  ENTDECKEN.neu("nachtwache", (el, s, gut) => {
    const lampen = an =>
      `<p class="ma-bullaugen" role="img" aria-label="Es brennen die Lampen ${
        [...an]
          .map((x, i) => (x ? i + 1 : 0))
          .filter(Boolean)
          .join(", ") || "keine"
      }">${an.map((x, i) => `<i class="${x ? "an" : ""}">${i + 1}</i>`).join("")}</p>`;
    const ENDE = Array.from({ length: 20 }, (_, i) => Number.isInteger(Math.sqrt(i + 1)));
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Im Hafen hängen 20 dunkle Lampen mit je einem Schalter. 20 Matrosen laufen vorbei. Nummer 1 drückt <b>jeden</b> Schalter, Nummer 2 jeden <b>zweiten</b>, Nummer 3 jeden <b>dritten</b> und so weiter.",
          );
          B.tipp("Jeder Druck schaltet um: Aus dunkel wird hell, aus hell wird wieder dunkel.");
          const an = Array(20).fill(false);
          let m = 0;
          ort.innerHTML = `<div class="ma-lampenplatz">${lampen(an)}</div><p class="ma-wache"><button type="button" class="ma-einer"></button><button type="button" class="hell ma-rest">Alle übrigen Matrosen</button></p><div class="ma-echo" role="status"></div>`;
          const [einer, rest] = ganz(ort, ".ma-wache button");
          const geh = () => {
            m++;
            for (let i = m; i <= 20; i += m) an[i - 1] = !an[i - 1];
          };
          const zeig = t => {
            ort.querySelector(".ma-lampenplatz").innerHTML = lampen(an);
            einer.textContent = `Matrose ${Math.min(20, m + 1)} läuft los`;
            rest.hidden = m < 3;
            ort.querySelector(".ma-echo").innerHTML = t;
            if (m == 20) {
              einer.disabled = rest.disabled = true;
              B.sag("deka-denkt", "Nanu, nur vier Lampen brennen noch: <b>1, 4, 9 und 16</b>!");
              B.weiter("Warum gerade die?");
            }
            neuZeichnen();
          };
          einer.onclick = () => {
            geh();
            const L = Array.from({ length: Math.floor(20 / m) }, (_, i) => m * (i + 1));
            const welche =
              L.length > 3
                ? `${L.slice(0, 3).join(", ")} und so weiter`
                : L.length > 1
                  ? L.join(", ").replace(/, (\d+)$/, " und $1")
                  : `nur noch die ${m}`;
            zeig(hinweis(`Matrose ${m} drückt ${welche}.`, false));
          };
          rest.onclick = () => {
            while (m < 20) geh();
            zeig("");
          };
          zeig("");
        },
        (ort, B) => {
          B.frage(
            {
              f: "Was ist das Besondere an 1, 4, 9 und 16?",
              w: ["Es sind Quadratzahlen.", "Es sind gerade Zahlen.", "Es sind Vielfache von 4."],
              a: 0,
              h: "Denk an Kap Hoch: 1 · 1, 2 · 2 …",
              l: "1 · 1 = 1, 2 · 2 = 4, 3 · 3 = 9, 4 · 4 = 16",
            },
            {
              platz: platzIn(ort, lampen(ENDE)),
              danach() {
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Schalter 16 drücken nur die Matrosen, deren Nummer ein Teiler von 16 ist. Wie oft wird er gedrückt?",
              a: 5,
              h: "Zähle die Teiler von 16. Die 4 ist ihr eigener Partner und zählt nur einmal.",
              x: [
                [6, "Die 4 zählt nur einmal, Matrose 4 kommt ja nur einmal vorbei."],
                [16, "So viele Matrosen kommen höchstens vorbei. Aber drückt zum Beispiel Nummer 3 die 16?"],
              ],
              l: "1, 2, 4, 8 und 16",
            },
            {
              platz: platzIn(ort, lampen(ENDE)),
              danach: () =>
                B.sag(
                  "alba-jubelt",
                  "Fünfmal umschalten heißt: am Ende hell! Nur <b>Quadratzahlen</b> haben eine ungerade Anzahl von Teilern, weil ein Teiler allein bleibt.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 7.2 Die Tore ---------- */
  ENTDECKEN.neu("tore", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Durch dieses Tor darf nur, wer sich <b>durch 5 teilen</b> lässt, ohne Rest. Wen lässt du durch?",
          );
          B.tipp("Fang bei 5 an und zähl in Fünferschritten weiter.");
          ort.innerHTML = `<div class="ma-nebenan ma-hunderternebenan">${TEILER.tafel({ knopf: true })}<div class="ma-torseite"><p class="ma-zolltor">5</p><div class="ma-echo" role="status"></div></div></div>`;
          const echo = ort.querySelector(".ma-echo");
          const K = ganz(ort, "[data-n]");
          let da = 0;
          K.forEach((k, i) => {
            const n = i + 1;
            k.onclick = () => {
              if (k.className) return;
              if (n % 5) {
                k.className = "nein";
                echo.innerHTML = hinweis(`${geteilt(n, 5)}. Kein Einlass!`);
                return neuZeichnen();
              }
              k.className = "ja";
              echo.innerHTML = hinweis(`${geteilt(n, 5)}. Bitte durchgehen!`, false);
              if (++da == 6) {
                K.forEach((b, j) => {
                  b.disabled = true;
                  if ((j + 1) % 5 == 0) b.className = "ja";
                });
                echo.innerHTML = "";
                B.sag("deka", "Halt, ich sehe ein <b>Muster</b>! Den Rest male ich schnell selbst an.");
                B.weiter("Welches Muster?");
              }
              neuZeichnen();
            };
          });
        },
        (ort, B) => {
          B.frage(
            {
              f: "Woran erkennst du alle Zahlen, die durchs Tor dürfen?",
              w: [
                "Die letzte Ziffer ist 0 oder 5.",
                "Die erste Ziffer ist eine 5.",
                "Sie sind alle ungerade.",
              ],
              a: 0,
              h: "Vergleiche 15, 40 und 65. Welche Stelle verrät sie?",
              l: "5, 10, 15, 20 … Hinten steht immer eine 5 oder eine 0.",
            },
            {
              platz: platzIn(ort, `<p class="ma-zolltor quer">5</p>`),
              danach() {
                B.sag("alba", "Dann brauchst du keine Tafel mehr. Am nächsten Tor steht eine <b>2</b>.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          const W = [4386, 5275, 90310, 6661, 72908];
          B.frage(
            {
              f: "Wer darf durchs Tor mit der 2?",
              art: "mehrfach",
              w: W.map(MZ.de),
              a: [0, 2, 4],
              h: "Durch 2 lassen sich alle geraden Zahlen teilen. Welche Ziffer verrät, ob eine Zahl gerade ist?",
              l: "Hinten steht 6, 0 und 8, das sind gerade Ziffern.",
            },
            {
              platz: platzIn(ort, `<p class="ma-zolltor quer">2</p>`),
              danach() {
                B.sag(
                  "ham",
                  "Und beim Tor mit der <b>10</b> muss hinten eine 0 stehen, das ist leicht. Am nächsten Tor steht eine <b>4</b>. Da nehme ich einfach alle, die auf 4 enden!",
                );
                B.weiter("Stimmt das?");
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Welche Zahl zeigt, dass Ham Sters Trick nicht stimmt?",
              w: [24, 34, 44, 64],
              kurz: true,
              a: 1,
              h: "Such eine Zahl, die auf 4 endet, aber beim Teilen durch 4 einen Rest lässt.",
              x: [
                [0, "24 : 4 = 6, das geht auf. Diese Zahl passt zu seinem Trick."],
                [2, "44 : 4 = 11, das geht auf. Diese Zahl passt zu seinem Trick."],
                [3, "64 : 4 = 16, das geht auf. Diese Zahl passt zu seinem Trick."],
              ],
              l: "34 : 4 = 8 Rest 2",
            },
            {
              platz: platzIn(ort, `<p class="ma-zolltor quer">4</p>`),
              danach() {
                B.sag(
                  "deka-denkt",
                  "Die letzte Ziffer reicht also nicht. Aber <b>100</b> lässt sich durch 4 teilen: 100 : 4 = 25. Also geht jeder Hunderter auf!",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Ist 7316 durch 4 teilbar? Die 73 Hunderter gehen auf. Welche Zahl musst du noch prüfen?",
              a: 16,
              h: "Nimm von 7316 die 7300 weg. Was bleibt übrig?",
              x: [
                [6, "Ein Zehner allein geht nicht auf: 10 : 4 = 2 Rest 2. Nimm ihn also mit dazu."],
                [316, "Die 300 sind auch Hunderter. Die gehen schon auf."],
              ],
              l: "7316 = 7300 + 16",
            },
            {
              platz: platzIn(ort, `<p class="ma-zolltor quer">4</p>`),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "16 : 4 = 4, also ist auch 7316 durch 4 teilbar. Nur die <b>letzten beiden Ziffern</b> zählen! Und weil 4 · 25 = 100 ist, klappt das genauso bei der <b>25</b>.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Wer darf durchs Tor mit der 25?",
              art: "mehrfach",
              w: [350, 480, 1275, 2505, 6100, 9925],
              a: [0, 2, 4, 5],
              h: "Schau nur auf die letzten beiden Ziffern. Zähl in 25er-Schritten: 25, 50, 75, 100.",
              l: "50, 75, 00 und 25 sind in Ordnung, 80 und 05 nicht.",
            },
            {
              platz: platzIn(ort, `<p class="ma-zolltor quer">25</p>`),
              danach: () =>
                B.sag(
                  "alba",
                  "Für <b>2, 5 und 10</b> reicht dir die letzte Ziffer. Für <b>4 und 25</b> brauchst du die letzten beiden.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 7.3 Ziffernkarten ---------- */
  // Drei Karten in beliebiger Reihenfolge legen. Nach drei verschiedenen Zahlen geht es weiter.
  const karten = (ort, D, fertig) => {
    ort.innerHTML = `<div class="ma-nebenan"><div><p class="ma-legekarten" role="group" aria-label="Ziffernkarten">${D.map(d => `<button type="button" data-d="${d}">${d}</button>`).join("")}</p><p class="ma-gelegt" aria-live="polite"></p></div><ul class="ma-torliste" aria-label="Deine Zahlen"></ul></div><div class="ma-echo" role="status"></div>`;
    const K = ganz(ort, "[data-d]");
    const echo = ort.querySelector(".ma-echo");
    const da = [];
    let jetzt = "";
    const zeig = () => {
      ort.querySelector(".ma-gelegt").innerHTML = [0, 1, 2]
        .map(i => `<b>${jetzt[i] || "&nbsp;"}</b>`)
        .join("");
      K.forEach(k => (k.disabled = da.length == 3 || (jetzt.length < 3 && jetzt.includes(k.dataset.d))));
      neuZeichnen();
    };
    K.forEach(
      k =>
        (k.onclick = () => {
          if (jetzt.length == 3) jetzt = "";
          jetzt += k.dataset.d;
          echo.innerHTML = "";
          if (jetzt.length == 3) {
            const n = +jetzt;
            if (da.includes(n)) echo.innerHTML = hinweis("Diese Zahl hast du schon gelegt.");
            else {
              da.push(n);
              ort
                .querySelector(".ma-torliste")
                .insertAdjacentHTML(
                  "beforeend",
                  `<li class="${n % 3 ? "nein" : "ja"}">${geteilt(n, 3)}</li>`,
                );
              echo.innerHTML =
                da.length < 3
                  ? hinweis(
                      n % 3
                        ? "Das Tor bleibt zu. Leg die Karten anders!"
                        : "Das Tor geht auf! Findest du noch eine andere?",
                      n % 3 > 0,
                    )
                  : "";
              if (da.length == 3) fertig();
            }
          }
          zeig();
        }),
    );
    zeig();
  };
  const MUSCHEL = '<i class="ma-perle"></i>';
  ENTDECKEN.neu("vertauschen", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Am nächsten Tor steht eine <b>3</b>, und ich habe nur diese drei Ziffernkarten. Leg daraus eine dreistellige Zahl, die durch 3 teilbar ist!",
          );
          B.tipp("Tippe die Karten nacheinander an. Die erste kommt ganz nach vorn. Probier einfach!");
          karten(ort, [4, 7, 1], () => {
            B.sag("ham-jubelt", "Es klappt <b>immer</b>, egal wie ich die Karten lege! Das ist ja einfach.");
            B.weiter("Zum nächsten Tor");
          });
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "Hier steht wieder eine <b>3</b>. Nur habe ich die Karte mit der 1 verloren und eine 2 gefunden. Leg noch einmal!",
          );
          B.tipp("Leg drei verschiedene Zahlen und vergleiche sie mit den Zahlen von vorhin.");
          karten(ort, [4, 7, 2], () => {
            B.sag("ham-ups", "Jetzt klappt <b>gar nichts</b> mehr! Was ist denn da passiert?");
            B.weiter("Gute Frage!");
          });
        },
        (ort, B) => {
          B.frage(
            {
              f: "471, 714 und 147 passen, 472, 724 und 247 nicht. Was entscheidet?",
              w: ["die Summe der Ziffern", "die letzte Ziffer", "die Reihenfolge der Ziffern"],
              a: 0,
              h: "Was bleibt gleich, wenn du die Karten nur vertauschst?",
              x: [[1, "471 endet auf 1, 714 auf 4 und 147 auf 7. Trotzdem passen alle drei."]],
              l: "4 + 7 + 1 = 12 ist durch 3 teilbar, 4 + 7 + 2 = 13 nicht.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag("deka-denkt", "Die <b>Quersumme</b> also. Aber warum? Ich zähle mal 234 Muscheln ab.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Zwei Kisten mit 100, drei Beutel mit 10 und vier einzelne. Nimm aus jeder Kiste und jedem Beutel <b>eine Muschel</b> heraus!",
          );
          B.tipp("Tippe auf die beiden Kisten und auf die drei Beutel.");
          const teil = (n, art) =>
            `<button type="button" class="${art}" data-w="${n}" aria-label="${n == 100 ? "Kiste mit 100" : "Beutel mit 10"} Muscheln">${n}</button>`;
          ort.innerHTML = `<div class="ma-auspacken"><p class="ma-packung">${teil(100, "ma-qkiste").repeat(2)}${teil(10, "ma-qbeutel").repeat(3)}</p><p class="ma-perlenhaufen" role="img"></p></div><div class="ma-platz"></div>`;
          const haufen = ort.querySelector(".ma-perlenhaufen");
          let n = 4;
          const zeig = () => {
            haufen.innerHTML = MUSCHEL.repeat(4) + MUSCHEL.replace('perle"', 'perle neu"').repeat(n - 4);
            haufen.setAttribute("aria-label", `${n} Muscheln auf dem Haufen`);
          };
          ganz(ort, "[data-w]").forEach(
            k =>
              (k.onclick = () => {
                k.textContent = k.dataset.w - 1;
                k.disabled = true;
                n++;
                zeig();
                if (n < 9) return neuZeichnen();
                B.sag(
                  "deka",
                  "In den Kisten sind jetzt <b>99</b>, in den Beuteln <b>9</b>. Beides geht durch 3 und durch 9 auf. Es kommt also nur noch auf den Haufen an!",
                );
                B.frage(
                  {
                    f: "Wie viele Muscheln liegen auf dem Haufen?",
                    a: 9,
                    h: "Zähle die vier einzelnen und alle, die du herausgenommen hast.",
                    l: "2 + 3 + 4 = 9",
                  },
                  {
                    platz: ort.querySelector(".ma-platz"),
                    danach() {
                      B.sag(
                        "alba",
                        "2 + 3 + 4: Auf dem Haufen liegt die <b>Quersumme</b> von 234! Ist sie durch 3 teilbar, dann auch die Zahl. Mit der 9 klappt es genauso.",
                      );
                      B.weiter();
                    },
                  },
                );
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Am letzten Tor steht eine <b>6</b>. Weil 2 · 3 = 6 ist, muss die Zahl durch 2 <b>und</b> durch 3 teilbar sein.",
          );
          B.frage(
            {
              f: "Wer darf durchs Tor mit der 6?",
              art: "mehrfach",
              w: [132, 134, 135, 276, 501, 720],
              a: [0, 3, 5],
              h: "Wirf zuerst alle ungeraden Zahlen raus. Bei den anderen hilft dir die Quersumme.",
              l: "132, 276 und 720 sind gerade, und ihre Quersummen 6, 15 und 9 sind durch 3 teilbar.",
            },
            {
              platz: platzIn(ort, `<p class="ma-zolltor quer">6</p>`),
              danach: () =>
                B.sag(
                  "ham-jubelt",
                  "Letzte Ziffer gerade, Quersumme durch 3 teilbar, und schon geht das Tor auf!",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 7.3 Gedankenlesen ---------- */
  ENTDECKEN.neu("gedanken", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Ich kann Gedanken lesen! Denk dir eine <b>dreistellige Zahl</b> mit verschiedenen Ziffern, aber verrate sie mir nicht.",
          );
          B.tipp("Zum Beispiel: Aus 582 wird 258. Dann rechnest du 582 − 258 = 324.");
          ort.innerHTML =
            '<ol class="ma-anleitung"><li>Schreib deine Zahl auf ein Blatt.</li><li>Vertausche ihre Ziffern, wie du willst.</li><li>Zieh die kleinere Zahl von der größeren ab.</li></ol>';
          B.weiter("Fertig gerechnet");
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Streich in deinem Ergebnis <b>eine Ziffer</b> durch, aber keine 0. Zähl die übrigen Ziffern zusammen. Nur diese Summe verrätst du mir.",
          );
          B.frage(
            {
              f: "Wie groß ist die Summe der übrigen Ziffern?",
              art: "vermutung",
              knopf: "Lies meine Gedanken!",
              h: "Ist dein Ergebnis 324 und du streichst die 2 durch, dann schreibst du 3 + 4 = 7 hinein.",
              l: "",
            },
            {
              platz: platzIn(ort),
              danach(ok, w) {
                B.sag("alba-jubelt", `Hmmm … du hast die <b>${9 - (w % 9)}</b> durchgestrichen!`);
                B.weiter("Wie geht das?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Ich verrate es dir. Beim Vertauschen bleibt die Quersumme gleich. Ziehst du die beiden Zahlen ab, ist das Ergebnis deshalb immer <b>durch 9 teilbar</b>.",
          );
          B.frage(
            {
              f: "Jemand sagt dir die Summe 11. Welche Ziffer hat er durchgestrichen?",
              a: 7,
              h: "Mit der fehlenden Ziffer muss die Quersumme durch 9 teilbar sein. Welche Zahl kommt nach der 11 in der Neunerreihe?",
              l: "11 + 7 = 18",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag("alba-jubelt", "Jetzt kannst du auch Gedanken lesen. Probier es heute zu Hause aus!"),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 7.4 Sieb ---------- */
  // Die Mangos als möglichst dickes Rechteck. Bei Primzahlen bleibt nur eine einzige Reihe.
  const reihenIn = n =>
    TEILER.alle(n)
      .filter(d => d * d <= n)
      .pop();
  ENTDECKEN.neu("sieb", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Ich lege Mangos am liebsten als Rechteck hin, 6 zum Beispiel als 2 Reihen mit je 3. Bei <b>7</b> bleibt mir aber nur eine einzige lange Reihe! Welche Zahlen sind genauso stur?",
          );
          B.tipp("Probier alle Zahlen von 2 bis 13. Bei sechs von ihnen gibt es nur eine einzige Reihe.");
          ort.innerHTML = `<p class="ma-mangozahl breit" role="group" aria-label="Anzahl der Mangos">${Array.from({ length: 12 }, (_, i) => `<button type="button" data-n="${i + 2}">${i + 2}</button>`).join("")}</p><div class="ma-mangoplatz"></div><div class="ma-echo" role="status"></div>`;
          const K = ganz(ort, "[data-n]");
          const da = new Set();
          K.forEach((k, i) => {
            const n = i + 2;
            k.onclick = () => {
              const r = reihenIn(n);
              ort.querySelector(".ma-mangoplatz").innerHTML =
                `<div class="ma-rechteck" style="--b:${n / r}" role="img" aria-label="${viele(r, "Reihe", "Reihen")} mit je ${n / r} Mangos">${MANGO.repeat(n)}</div>`;
              if (r == 1) da.add(n);
              k.classList.add(r == 1 ? "ja" : "weg");
              K.forEach(b => b.setAttribute("aria-pressed", b == k));
              ort.querySelector(".ma-echo").innerHTML = hinweis(
                r == 1
                  ? `${n} Mangos: nur eine einzige Reihe. Gefunden: ${da.size} von 6`
                  : `${n} = ${r} · ${n / r}, das wird ein Rechteck.`,
                false,
              );
              if (da.size == 6) {
                K.forEach(b => (b.disabled = true));
                B.sag(
                  "alba",
                  "Solche Zahlen heißen <b>Primzahlen</b>. Sie haben genau zwei Teiler: die 1 und sich selbst.",
                );
                B.weiter("Mehr davon!");
              }
              neuZeichnen();
            };
          });
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Jetzt fischen wir alle Primzahlen bis 100. Tippe auf die <b>kleinste freie Zahl</b>. Sie bleibt im Netz, und ihre Vielfachen fallen durch.",
          );
          B.tipp("Zuerst kommt die 2, dann die 3. Welche Zahl ist danach die kleinste, die noch frei ist?");
          ort.innerHTML = `<div class="ma-nebenan ma-hunderternebenan">${TEILER.tafel({ knopf: true, klasse: n => (n == 1 ? "weg" : "") })}<div class="ma-torseite"><p class="ma-imnetz"></p><div class="ma-echo" role="status"></div></div></div>`;
          const K = ganz(ort, "[data-n]");
          const echo = ort.querySelector(".ma-echo");
          const netz = [];
          const zeig = t => {
            ort.querySelector(".ma-imnetz").innerHTML = netz.length
              ? `Im Netz: ${TEILER.steine(netz)}`
              : "Die 1 werfe ich gleich zurück.";
            echo.innerHTML = t;
            neuZeichnen();
          };
          K.forEach((k, i) => {
            const n = i + 1;
            k.onclick = () => {
              if (k.className) return;
              if (k != K.find(b => !b.className))
                return zeig(hinweis(`Es ist noch eine kleinere Zahl frei als die ${n}.`));
              k.className = "prim";
              netz.push(n);
              for (let v = 2 * n; v <= 100; v += n)
                if (!K[v - 1].className) {
                  if (!RUHIG) K[v - 1].style.transitionDelay = `${(v / n) * 18}ms`; // sie fallen nacheinander heraus
                  K[v - 1].className = "weg";
                }
              if (n < 7) return zeig(hinweis(`Alle Vielfachen von ${n} sind weg.`, false));
              K.forEach(b => {
                b.disabled = true;
                if (!b.className) b.className = "prim";
              });
              B.sag(
                "deka-jubelt",
                "Fertig! Bei der 11 wären 22, 33, 44 und so weiter dran, aber die sind alle schon weg. Was übrig ist, sind <b>lauter Primzahlen</b>.",
              );
              zeig("");
              B.weiter();
            };
          });
          zeig("");
        },
        (ort, B) => {
          ort.innerHTML = `<div class="ma-nebenan ma-hunderternebenan">${TEILER.tafel({ bis: 50, klasse: n => (TEILER.prim(n) ? "prim" : "weg") })}<div class="ma-platz"></div></div>`;
          B.frage(
            {
              f: "Warum ist die 1 keine Primzahl?",
              w: ["Sie hat nur einen einzigen Teiler.", "Sie ist zu klein.", "Sie ist ungerade."],
              a: 0,
              h: "Eine Primzahl hat genau zwei Teiler. Zähle die Teiler der 1.",
              x: [
                [1, "Die 2 ist auch klein und trotzdem eine Primzahl. Zähle lieber die Teiler."],
                [2, "3, 5 und 7 sind auch ungerade und trotzdem Primzahlen. Zähle lieber die Teiler."],
              ],
              l: "Die 1 hat nur sich selbst als Teiler, eine Primzahl hat genau zwei.",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "ham",
                  "Und jetzt das Beste: Aus Primzahlen kann ich <b>jede andere Zahl</b> bauen, nur mit Malnehmen!",
                );
                B.weiter("Zeig her!");
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Bau die 20 nur aus Primzahlen.",
              art: "primsteine",
              a: 20,
              kette: [2, 3, 5, 7],
              h: "Zerleg die 20 zuerst in 4 · 5. Die 5 ist schon eine Primzahl. Und die 4?",
              l: "20 = 4 · 5 = 2 · 2 · 5",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba",
                  "2 · 2 · 5 ist die <b>Primfaktorzerlegung</b> von 20. Für jede Zahl gibt es genau eine, nur die Reihenfolge darfst du vertauschen.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 7.5 Leuchttürme und Seile ---------- */
  const ZEIT = 50;
  // Zwei Leuchttürme, darunter die Zeit. Bis zur Sekunde weit sieht man, wann jeder geblinkt hat.
  const tuermeBild = (A, t, weit) => {
    const X = n => 36 + n * 11.4;
    const turm = (x, k, an) =>
      `<g class="t${k}${an ? " an" : ""}" transform="translate(${x} 0)"><path class="licht" d="M0 30L-96 4V56ZM0 30L96 4V56Z"/><path class="turm" d="M-17 46H17L24 128H-24Z"/><path class="streif" d="M-19.400 74H19.400L21.700 101H-21.700Z"/><rect class="lampe" x="-14" y="16" width="28" height="30" rx="3"/><path class="dach" d="M-20 16L0 -1L20 16Z"/></g>`;
    const marken = A.map(
      (a, k) =>
        `<g class="m${k}">${Array.from({ length: Math.floor(weit / a) + 1 }, (_, i) => i * a)
          .map(n => `<circle cx="${X(n)}" cy="${k ? 196 : 160}" r="6.500"/>`)
          .join("")}</g>`,
    ).join("");
    const zahlen = Array.from({ length: 6 }, (_, i) => i * 10)
      .map(n => `<text x="${X(n)}" y="224">${n}</text>`)
      .join("");
    return `<svg class="ma-tuerme" viewBox="0 -12 640 244" role="img" aria-label="Sekunde ${t}: Der rote Turm ${t % A[0] ? "ist dunkel" : "blinkt"}, der blaue Turm ${t % A[1] ? "ist dunkel" : "blinkt"}.">${turm(190, 0, t % A[0] == 0)}${turm(450, 1, t % A[1] == 0)}<path class="zeit" d="M${X(0)} 178H${X(ZEIT)}${Array.from({ length: ZEIT + 1 }, (_, n) => `M${X(n)} ${n % 10 ? 174 : 170}V${n % 10 ? 182 : 186}`).join("")}"/>${marken}<path class="jetzt" d="M${X(t)} 146V206"/>${zahlen}</svg>`;
  };
  // Zwei Seile, in Stücke der Länge k geschnitten
  const seile = (L, k) => {
    const M = 22;
    const seil = (n, j) => {
      const y = 22 + j * 54;
      const ganzes = k ? n - (n % k) : n;
      const schnitte = k
        ? Array.from(
            { length: Math.ceil(n / k) - 1 },
            (_, i) => `M${90 + (i + 1) * k * M} ${y - 15}V${y + 15}`,
          ).join("")
        : "";
      return `<text x="76" y="${y + 8}">${n} m</text><path class="seil" d="M90 ${y}H${90 + ganzes * M}"/>${ganzes < n ? `<path class="seil rest" d="M${90 + ganzes * M} ${y}H${90 + n * M}"/>` : ""}<path class="schnitt" d="${schnitte}"/>`;
    };
    return `<svg class="ma-seile" viewBox="0 0 640 98" role="img" aria-label="Seile mit ${L.join(" m und ")} m${k ? `, geschnitten in Stücke zu ${k} m` : ""}">${L.map(seil).join("")}</svg>`;
  };
  ENTDECKEN.neu("tuerme", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Der rote Turm blinkt alle <b>6 Sekunden</b>, der blaue alle <b>8 Sekunden</b>. Gerade haben beide gleichzeitig geblinkt. Wann passiert das wieder?",
          );
          B.tipp("Schieb den Regler langsam nach rechts und achte auf die Punkte unter den Türmen.");
          ort.innerHTML = `<div class="ma-turmplatz"></div><label class="ma-sekunden"><span></span><input type="range" min="0" max="${ZEIT}" step="1" value="0" aria-label="Zeit in Sekunden"></label><div class="ma-echo" role="status"></div>`;
          const regler = ort.querySelector("input");
          const echo = ort.querySelector(".ma-echo");
          let weit = 0;
          const zeig = () => {
            const t = +regler.value;
            weit = Math.max(weit, t);
            ort.querySelector(".ma-turmplatz").innerHTML = tuermeBild([6, 8], t, weit);
            ort.querySelector(".ma-sekunden span").innerHTML = `Sekunde <b>${t}</b>`;
            if (!t || t % 24) echo.innerHTML = "";
            else if (t == 48)
              echo.innerHTML = hinweis("Hier blinken beide. Aber war das wirklich das erste Mal?");
            else {
              regler.disabled = true;
              echo.innerHTML = hinweis("Nach 24 Sekunden blinken beide wieder zusammen!", false);
              B.sag(
                "ham-denkt",
                "24 Sekunden. Und wann dann wieder? Muss ich jetzt den ganzen Abend hier sitzen?",
              );
              B.weiter();
            }
            neuZeichnen();
          };
          regler.oninput = zeig;
          zeig();
        },
        (ort, B) => {
          B.frage(
            {
              f: "Nach 24 Sekunden haben beide zusammen geblinkt. Nach wie vielen Sekunden das nächste Mal?",
              a: 48,
              h: "Ab Sekunde 24 geht alles wieder von vorn los.",
              x: [
                [24, "Das war das erste Mal. Gesucht ist das nächste."],
                [30, "Da blinkt nur der rote Turm. 30 ist nicht durch 8 teilbar."],
                [32, "Da blinkt nur der blaue Turm. 32 ist nicht durch 6 teilbar."],
              ],
              l: "24 + 24 = 48",
            },
            {
              platz: platzIn(ort, tuermeBild([6, 8], 24, 24)),
              danach() {
                B.sag(
                  "deka",
                  "24, 48, 72 … sind die <b>gemeinsamen Vielfachen</b> von 6 und 8. Das kleinste heißt kgV, das <b>kleinste gemeinsame Vielfache</b>.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Ich habe zwei Seile, <b>18 m</b> und <b>24 m</b>. Beide schneide ich in gleich lange Stücke, so lang wie möglich, und nichts darf übrig bleiben. Wie lang wird ein Stück?",
          );
          B.tipp("Die Länge muss ein Teiler von 18 und von 24 sein. Such den größten, der in beide passt.");
          ort.innerHTML = `<div class="ma-seilplatz">${seile([18, 24])}</div><p class="ma-mangozahl breit" role="group" aria-label="Länge der Stücke in Meter">${Array.from({ length: 12 }, (_, i) => `<button type="button" data-n="${i + 1}">${i + 1}</button>`).join("")}</p><div class="ma-echo" role="status"></div>`;
          const K = ganz(ort, "[data-n]");
          K.forEach((k, i) => {
            const n = i + 1;
            k.onclick = () => {
              ort.querySelector(".ma-seilplatz").innerHTML = seile([18, 24], n);
              const rest = [18, 24].filter(x => x % n);
              k.classList.add(rest.length ? "nein" : "ja");
              K.forEach(b => b.setAttribute("aria-pressed", b == k));
              ort.querySelector(".ma-echo").innerHTML = hinweis(
                rest.length == 2
                  ? `Mit ${n} m bleibt von beiden Seilen etwas übrig.`
                  : rest.length
                    ? `Vom ${rest[0]}-m-Seil bleiben ${rest[0] % n} m übrig.`
                    : n < 6
                      ? `Mit ${n} m geht es auf. Aber vielleicht geht es auch länger?`
                      : "18 : 6 = 3 und 24 : 6 = 4, das geht auf!",
                rest.length > 0,
              );
              if (n == 6) {
                K.forEach(b => (b.disabled = true));
                B.sag(
                  "deka",
                  "Länger geht es nicht. 1, 2, 3 und 6 sind die <b>gemeinsamen Teiler</b>. Der größte heißt ggT, der <b>größte gemeinsame Teiler</b>.",
                );
                B.weiter();
              }
              neuZeichnen();
            };
          });
        },
        (ort, B) => {
          B.frage(
            {
              f: "Ham Ster behauptet: ggT(12; 30) = 60. Kann das stimmen?",
              w: [
                "Nein. Ein Teiler ist nie größer als die Zahl selbst.",
                "Ja. 12 und 30 passen beide in die 60.",
                "Ja. Der größte gemeinsame Teiler muss ja groß sein.",
              ],
              a: 0,
              h: "T steht für Teiler. Kann 60 ein Teiler von 12 sein?",
              l: "60 ist das kleinste gemeinsame Vielfache. Der ggT von 12 und 30 ist 6.",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba",
                  "Klingt verdreht, stimmt aber: Der <b>größte</b> gemeinsame Teiler ist eher klein, das <b>kleinste</b> gemeinsame Vielfache eher groß.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 7.6 Bausteine ---------- */
  ENTDECKEN.neu("bausteine", (el, s, gut) => {
    const STEINE = { 36: [2, 2, 3, 3], 60: [2, 2, 3, 5] };
    const zeile = (n, knopf) =>
      `<p class="ma-steinzeile" data-zahl="${n}"><b>${n}</b> ${TEILER.steine(STEINE[n], { knopf })}</p>`;
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "deka",
            "Hier siehst du die Primzahlen, aus denen <b>36</b> und <b>60</b> gebaut sind. Welche Steine stecken in beiden? Tippe sie bei der 36 an!",
          );
          B.tipp("Zu jedem Stein der 36 suchst du bei der 60 einen gleichen. Jeder Stein zählt nur einmal.");
          ort.innerHTML = `${zeile(36, true)}${zeile(60)}<p class="ma-steinzeile ma-beide"><b>in beiden</b> <span class="ma-primsteine"></span></p><div class="ma-platz"><div class="ma-echo" role="status"></div></div>`;
          const unten = ganz(ort, '[data-zahl="60"] .ma-primstein');
          const beide = [];
          ganz(ort, "button[data-p]").forEach(
            k =>
              (k.onclick = () => {
                const p = +k.dataset.p;
                const paar = unten.find(b => b.textContent == p && !b.classList.contains("paar"));
                if (!paar) {
                  ort.querySelector(".ma-echo").innerHTML = hinweis(
                    `Bei der 60 ist keine ${p} mehr frei. Dieser Stein steckt nicht in beiden.`,
                  );
                  return neuZeichnen();
                }
                ort.querySelector(".ma-echo").innerHTML = "";
                [k, paar].forEach(b => b.classList.add("paar"));
                k.disabled = true;
                beide.push(p);
                ort.querySelector(".ma-beide .ma-primsteine").outerHTML = TEILER.steine(beide);
                if (beide.length < 3) return neuZeichnen();
                ganz(ort, "button[data-p]").forEach(b => (b.disabled = true));
                B.frage(
                  {
                    f: "Nimm die gemeinsamen Steine mal. Was kommt heraus?",
                    a: 12,
                    h: "2 · 2 · 3",
                    x: [[7, "Nicht zusammenzählen, sondern malnehmen!"]],
                    l: "2 · 2 · 3 = 12",
                  },
                  {
                    platz: ort.querySelector(".ma-platz"),
                    danach() {
                      B.sag(
                        "alba",
                        "12 ist der <b>größte gemeinsame Teiler</b>! Er besteht aus allen Steinen, die in beiden Zahlen stecken.",
                      );
                      B.weiter("Und das kgV?");
                    },
                  },
                );
              }),
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Ich baue eine Zahl, in der <b>36 und 60</b> beide ganz drinstecken. Aber sparsam, mit so wenig Steinen wie möglich!",
          );
          B.tipp("Bau zuerst die 36. Welcher Stein fehlt dir dann noch für die 60?");
          ort.innerHTML = `${zeile(36)}${zeile(60)}<p class="ma-primbau gross"></p><p class="ma-primwahl">${TEILER.steine([2, 3, 5], { knopf: true })}<button type="button" class="hell" data-weg>Letzten wegnehmen</button></p><div class="ma-echo" role="status"></div>`;
          const L = [];
          const zahl = p => L.filter(x => x == p).length;
          const drin = n => STEINE[n].every(p => zahl(p) >= STEINE[n].filter(x => x == p).length);
          const K = ganz(ort, "button");
          const zeig = () => {
            ort.querySelector(".ma-primbau").innerHTML = L.length
              ? `${L.map(p => TEILER.steine([p])).join("<i>·</i>")}<span>= ${L.reduce((a, b) => a * b, 1)}</span>`
              : "<em>Hier wächst deine Zahl.</em>";
            [36, 60].forEach(n => ort.querySelector(`[data-zahl="${n}"]`).classList.toggle("drin", drin(n)));
            ort.querySelector("[data-weg]").disabled = !L.length;
            const beide = drin(36) && drin(60);
            ort.querySelector(".ma-echo").innerHTML =
              beide && L.length > 5
                ? hinweis("Beide stecken drin. Aber ein paar Steine sind zu viel. Welche brauchst du nicht?")
                : "";
            if (beide && L.length == 5) {
              K.forEach(k => (k.disabled = true));
              B.sag(
                "deka-jubelt",
                "180 ist das <b>kleinste gemeinsame Vielfache</b>! Die Zweien teilen sich beide. Dazu kommen zwei Dreien für die 36 und eine Fünf für die 60.",
              );
              B.weiter();
            }
            neuZeichnen();
          };
          ganz(ort, ".ma-primwahl [data-p]").forEach(
            k =>
              (k.onclick = () => {
                if (L.length < 8) L.push(+k.dataset.p);
                zeig();
              }),
          );
          ort.querySelector("[data-weg]").onclick = () => {
            L.pop();
            zeig();
          };
          zeig();
        },
        (ort, B) => {
          B.frage(
            {
              f: "8 = 2 · 2 · 2 und 12 = 2 · 2 · 3. Wie groß ist das kgV(8; 12)?",
              a: 24,
              h: "Wie viele Zweien braucht die 8? Und was fehlt dann noch für die 12?",
              x: [
                [96, "Das ist 8 · 12. Zwei Zweien haben sie aber gemeinsam, die brauchst du nur einmal."],
                [4, "4 ist der ggT, also das, was in beiden steckt. Gesucht ist das kgV."],
              ],
              l: "2 · 2 · 2 · 3 = 24",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba",
                  "<b>ggT:</b> nur was in beiden steckt. <b>kgV:</b> alles, was eine der beiden Zahlen braucht, aber nichts doppelt.",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 7.7 Die Schatzkarte ---------- */
  ENTDECKEN.neu("schatz", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag("alba", "Die Schatzkarte! Unter einem dieser 100 Felder liegt die Truhe. Nur unter welchem?");
          ort.innerHTML = `<div class="ma-nebenan ma-hunderternebenan ma-schatzkarte">${TEILER.tafel({ knopf: true })}<div><ol class="ma-hinweise"><li>Die Zahl ist durch 3 teilbar, aber nicht durch 9.</li><li>Sie ist ungerade.</li><li>Sie ist durch 5 teilbar.</li><li>Beide Ziffern sind Primzahlen.</li></ol><div class="ma-platz"></div></div></div>`;
          ganz(ort, "[data-n]").forEach(k => (k.onclick = () => k.classList.toggle("weg")));
          B.frage(
            {
              f: "Auf welchem Feld müssen wir graben?",
              a: 75,
              h: "Streich auf der Karte weg, was nicht passt. Hinweis 3 wirft die meisten Zahlen raus, fang damit an.",
              x: [
                [15, "Fast! Aber ist die 1 eine Primzahl?"],
                [45, "45 ist durch 9 teilbar. Lies Hinweis 1 noch einmal."],
                [35, "Die Quersumme von 35 ist 8. Lies Hinweis 1 noch einmal."],
              ],
              l: "Durch 15 teilbar und ungerade sind 15, 45 und 75. Nur bei 75 passt alles.",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                ganz(ort, "[data-n]").forEach((k, i) => {
                  k.disabled = true;
                  k.className = i == 74 ? "prim" : "weg";
                });
                B.sag("ham-jubelt", "Hier ist sie! Aber sie hat ein <b>Schloss mit vier Ziffern</b>.");
                B.weiter("Schloss knacken");
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Von jeder Aufgabe kommt eine Ziffer ins Schloss.",
              art: "zahlen",
              felder: [
                ["XIV − VIII", 6],
                ["2<sup>3</sup>", 8],
                ["72 : 8", 9],
                ["ggT(9; 12)", 3],
              ],
              h: "Denk an Röm, an Kap Hoch, an die Malediven und an die Seile von Teilland.",
              l: "14 − 8 = 6, 2 · 2 · 2 = 8, 72 : 8 = 9 und ggT(9; 12) = 3",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag("ham-denkt", "Klick, offen! Da liegt … ein <b>Zettel</b>?");
                B.weiter("Lies vor!");
              },
            },
          );
        },
        (ort, B) => {
          B.tipp("Dreh den Zettel ruhig ein paarmal um.");
          let n = 0;
          ort.innerHTML = `<p class="ma-truhenzettel"><span>Die größte Zahl der Welt steht auf der Rückseite.</span></p><p><button type="button" class="ma-wenden">Umdrehen</button></p>`;
          const zettel = ort.querySelector(".ma-truhenzettel");
          const k = ort.querySelector(".ma-wenden");
          k.onclick = () => {
            n++;
            zettel.classList.toggle("hinten", n % 2 == 1);
            if (n == 2) B.sag("ham-ups", "Da steht ja auf beiden Seiten dasselbe! Das hört <b>nie auf</b>!");
            if (n < 4) return neuZeichnen();
            k.disabled = true;
            B.sag(
              "alba",
              "Genau wie die Zahlen! Zu jeder gibt es einen Nachfolger. Eine <b>größte Zahl</b> gibt es also nicht, es geht unendlich weiter.",
            );
            B.weiter("Und der Schatz?");
          };
        },
        (ort, B) => {
          B.sag("deka-jubelt", "Unter dem Zettel liegen <b>60 Goldtaler</b>! Die teilen wir gerecht.");
          const W = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
          B.frage(
            {
              f: "Mit wie vielen Leuten geht das, ohne dass ein Taler übrig bleibt?",
              art: "mehrfach",
              w: W,
              a: W.map((n, i) => (60 % n ? -1 : i)).filter(i => i >= 0),
              h: "Gesucht sind Teiler von 60. Denk an die Partner: 2 und 30, 3 und 20, 4 und 15 …",
              l: "60 : 7 = 8 Rest 4, 60 : 8 = 7 Rest 4 und 60 : 9 = 6 Rest 6. Alle anderen passen.",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba-jubelt",
                  "<b>Kurs Unendlich geschafft!</b> Das Wertvollste steht in deinem Hefter: alles, was du auf sieben Inseln entdeckt hast.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );
}

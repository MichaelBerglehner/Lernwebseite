/* Werkstätten zu „Natürliche Zahlen“, Klasse 5, Abschnitt 5 (Kap Hoch): Potenzen.

   falten        ein Blatt immer wieder falten: Die Lagen verdoppeln sich, und daraus wird eine Potenz       (5.1)
   quadrate      Quadrate aus Steinen legen: Wie viele kommen jedes Mal dazu?                               (5.2)
   kurzschrift   300 000 000 000 so aufschreiben, dass sich niemand verzählt                                 (5.3)
   kettenbrief   Jeder schickt die Nachricht an drei andere: Wann sind es mehr als 13 Millionen?            (5.4)
   rangfolge     4 + 3² · 2: Was kommt zuerst dran?                                                          (5.5) */
{
  const { de, lies, bis } = MZ;
  const { html, steine, papier } = POTENZ;
  const neuZeichnen = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const hinweis = (t, falsch = true) => `<p class="ma-hinweis${falsch ? " falsch" : ""}">${MZ.fest(t)}</p>`;
  const ganz = (el, q) => [...el.querySelectorAll(q)];
  const platzIn = (ort, oben = "") => {
    ort.innerHTML = `${oben}<div class="ma-platz"></div>`;
    return ort.querySelector(".ma-platz");
  };
  const bild = h => `<div class="ma-bild">${h}</div>`;
  // Zwei Knöpfe, dazwischen steht, wie weit man ist
  const regler = (weniger, mehr) =>
    `<p class="ma-regler"><button type="button" data-d="-1" aria-label="${weniger}">−</button><b role="status"></b><button type="button" data-d="1" aria-label="${mehr}">+</button></p>`;

  /* ---------- 5.1 Papier falten ---------- */
  ENTDECKEN.neu("falten", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Ich falte meine Speisekarte in der Mitte. Und noch einmal, und noch einmal! Nimm ein <b>echtes Blatt</b> und falte mit.",
          );
          B.tipp("Falte fünfmal. Was passiert dabei jedes Mal mit der Zahl der Lagen?");
          const ZIEL = 5;
          let n = 0;
          let weit = 0;
          ort.innerHTML = `<div class="ma-papierplatz"></div>${regler("einmal aufklappen", "einmal falten")}<p class="ma-funde" aria-label="Lagen nach jedem Falten"></p><div class="ma-echo" role="status"></div>`;
          const K = ganz(ort, "[data-d]");
          const zeig = () => {
            const neu = n > weit;
            weit = Math.max(weit, n);
            ort.querySelector(".ma-papierplatz").innerHTML = papier(n);
            ort.querySelector(".ma-regler b").textContent = `${n}-mal gefaltet`;
            K[0].disabled = !n;
            K[1].disabled = n == ZIEL;
            ort.querySelector(".ma-funde").innerHTML = Array.from(
              { length: ZIEL + 1 },
              (_, i) => `<span class="${i <= weit ? "da" : ""}">${i <= weit ? 2 ** i : "?"}</span>`,
            ).join("");
            ort.querySelector(".ma-echo").innerHTML = hinweis(
              n ? `${n}-mal gefaltet: ${2 ** n} Lagen Papier liegen aufeinander.` : "Ein Blatt, eine Lage.",
              false,
            );
            if (neu && n == ZIEL) {
              B.sag("alba", "1, 2, 4, 8, 16, 32! Siehst du, was von Mal zu Mal mit den Lagen passiert?");
              B.weiter();
            }
            neuZeichnen();
          };
          K.forEach(
            k =>
              (k.onclick = () => {
                n += +k.dataset.d;
                zeig();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Jetzt noch ein sechstes Mal! Sechsmal falten, immer 2 Hälften: <b>6 · 2 = 12</b> Lagen.",
          );
          B.frage(
            {
              f: "Wie viele Lagen sind es nach sechsmal Falten wirklich?",
              a: 64,
              h: "Nach fünfmal waren es 32 Lagen. Beim nächsten Falten liegt der ganze Stapel doppelt.",
              x: [
                [12, "So rechnet Ham Ster. Aber schon nach fünfmal waren es 32 Lagen!"],
                [34, "Es kommen nicht zwei Lagen dazu. Der ganze Stapel liegt danach doppelt."],
              ],
              l: "2 · 32 = 64",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag("alba", "Jedes Falten nimmt <b>alles</b> mal 2, was schon da ist.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Welche Rechnung passt zu sechsmal Falten?",
              w: ["6 · 2", "2 · 2 · 2 · 2 · 2 · 2", "6 · 6"],
              kurz: true,
              a: 1,
              h: "Wie oft wird verdoppelt? Und was steht bei jedem Verdoppeln da?",
              l: "Sechsmal verdoppeln: 2, 4, 8, 16, 32, 64",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "Das ist mir zu lang zum Schreiben. Ich kürze ab: <b>2<sup>6</sup></b>. Sprich: „2 hoch 6“.",
                );
                B.weiter("Jetzt ich!");
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Schreib genauso kurz: 5 · 5 · 5 · 5",
              art: "hoch",
              a: "5^4",
              h: "Unten und groß steht die Zahl, die malgenommen wird. Oben und klein steht, wie oft sie dasteht.",
              x: [["4^5", "Umgekehrt! Unten steht die Zahl, die malgenommen wird."]],
              l: "Die 5 steht viermal da.",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "deka-jubelt",
                  "5<sup>4</sup>! Unten steht, <b>was</b> malgenommen wird, und oben, <b>wie oft</b> es dasteht. So eine Zahl heißt <b>Potenz</b>.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 5.2 Quadrate legen ---------- */
  ENTDECKEN.neu("quadrate", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "deka",
            "Ich pflastere den Gipfel, immer als <b>Quadrat</b>. Die roten Steine sind jedes Mal neu dazugekommen.",
          );
          B.tipp("Mach das Quadrat Schritt für Schritt größer. Zähle, wie viele rote Steine dazukommen.");
          const ZIEL = 6;
          let n = 1;
          let weit = 1;
          ort.innerHTML = `<div class="ma-nebenan"><div class="ma-steinplatz"></div><div>${regler("kleineres Quadrat", "größeres Quadrat")}<p class="ma-funde" aria-label="Steine in jedem Quadrat"></p><div class="ma-echo" role="status"></div></div></div>`;
          const K = ganz(ort, "[data-d]");
          const zeig = () => {
            const neu = n > weit;
            weit = Math.max(weit, n);
            ort.querySelector(".ma-steinplatz").innerHTML = steine(n);
            ort.querySelector(".ma-regler b").textContent = `${n} · ${n}`;
            K[0].disabled = n == 1;
            K[1].disabled = n == ZIEL;
            ort.querySelector(".ma-funde").innerHTML = Array.from(
              { length: ZIEL },
              (_, i) => `<span class="${i < weit ? "da" : ""}">${i < weit ? (i + 1) ** 2 : "?"}</span>`,
            ).join("");
            ort.querySelector(".ma-echo").innerHTML = hinweis(
              n == 1
                ? "Ein einzelner Stein ist auch schon ein Quadrat."
                : `${n * n} Steine, davon sind ${2 * n - 1} neu.`,
              false,
            );
            if (neu && n == ZIEL) {
              B.sag(
                "alba",
                "1, 4, 9, 16, 25, 36: Solche Zahlen heißen <b>Quadratzahlen</b>. Und wie viele Steine kamen immer dazu?",
              );
              B.weiter();
            }
            neuZeichnen();
          };
          K.forEach(
            k =>
              (k.onclick = () => {
                n += +k.dataset.d;
                zeig();
              }),
          );
          zeig();
        },
        (ort, B) => {
          B.sag(
            "deka-denkt",
            "Dazu kamen <b>3, 5, 7, 9</b> und dann <b>11</b> Steine. Das ist doch kein Zufall!",
          );
          B.frage(
            {
              f: "Wie viele Steine kommen von 6 · 6 zu 7 · 7 dazu?",
              a: 13,
              h: "Schau dir die Reihe an: 3, 5, 7, 9, 11. Wie geht sie weiter?",
              x: [
                [12, "Fast! Vergiss den Stein in der Ecke nicht."],
                [14, "An zwei Seiten 7 Steine, aber der Eckstein gehört zu beiden. Zähl ihn nur einmal."],
                [49, "So viele sind es im neuen Quadrat zusammen. Gefragt ist, wie viele dazukommen."],
              ],
              l: "49 − 36 = 13",
            },
            {
              platz: platzIn(ort, bild(steine(7))),
              danach() {
                B.sag("alba", "Immer die nächste <b>ungerade Zahl</b>!");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Dann kann ich ungerade Zahlen blitzschnell zusammenzählen. Schau dir die Farben an!",
          );
          B.frage(
            {
              f: "1 + 3 + 5 + 7 + 9 = ?",
              a: 25,
              h: "Jede Farbe ist ein Winkel mit 1, 3, 5, 7 oder 9 Steinen. Zusammen sind es alle Steine im Quadrat.",
              l: "Fünf ungerade Zahlen ergeben ein Quadrat mit 5 · 5 = 25 Steinen.",
            },
            {
              platz: platzIn(ort, bild(steine(5, { bunt: true }))),
              danach() {
                B.sag(
                  "deka",
                  "25 = 5 · 5 = <b>5<sup>2</sup></b>. Dazu sagt man „5 hoch 2“ oder „5 zum Quadrat“.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Wie viele Steine braucht Deka für das 20. Quadrat?",
              a: 400,
              h: "Im 20. Quadrat liegen 20 Reihen mit je 20 Steinen.",
              x: [[40, "Das sind 20 · 2. Es sind aber 20 Reihen mit je 20 Steinen."]],
              l: "20 · 20 = 400",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "deka-jubelt",
                  "400 Steine, puh! Die Quadratzahlen bis <b>20<sup>2</sup></b> lohnt es sich auswendig zu lernen. Damit rechnest du vieles schneller.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 5.3 Große Zahlen kurz schreiben ---------- */
  ENTDECKEN.neu("kurzschrift", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "So viele Sterne könnte unsere Milchstraße haben. Ich will die Zahl abschreiben, aber ich verzähle mich dauernd!",
          );
          B.frage(
            {
              f: "Wie viele Nullen sind es?",
              a: 11,
              h: "Teile die Zahl von rechts in Dreiergruppen ein. Wie viele volle Gruppen mit Nullen sind es, und was bleibt vorn?",
              x: [[12, "Die 3 vorn ist keine Null."]],
              l: "300 000 000 000: dreimal drei Nullen und vorn noch zwei.",
            },
            {
              platz: platzIn(ort, '<p class="ma-langzahl">300000000000</p>'),
              danach() {
                B.sag(
                  "alba",
                  "300 Milliarden! Mit Lücken geht es schon besser. Aber es geht <b>noch viel kürzer</b>.",
                );
                B.weiter("Zeig mal!");
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "10 · 10 = 10<sup>2</sup> und 10 · 10 · 10 = 10<sup>3</sup>. Merkst du etwas bei den Nullen?",
          );
          B.frage(
            {
              f: "Und wie schreibst du 1 000 000 so kurz?",
              art: "hoch",
              basis: 10,
              a: "10^6",
              h: "Vergleiche in der Tabelle: Wie viele Nullen sind es, und wie groß ist der Exponent?",
              x: [["10^7", "Du hast die 1 mitgezählt. Es kommt nur auf die Nullen an."]],
              l: "1 000 000 hat sechs Nullen.",
            },
            {
              platz: platzIn(
                ort,
                `<table class="ma-tabelle ma-zehntabelle"><tbody>${[1, 2, 3, 4].map(n => `<tr><td>${de(10 ** n)}</td><td>${html(`10^${n}`)}</td></tr>`).join("")}</tbody></table>`,
              ),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "Der Exponent verrät, <b>wie viele Nullen</b> hinter der 1 stehen. Diese Zahlen heißen <b>Zehnerpotenzen</b>.",
                );
                B.weiter("Und die Sterne?");
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Welcher Exponent fehlt?",
              art: "hoch",
              davor: "300 000 000 000 = 3 ·",
              basis: 10,
              a: "10^11",
              h: "Vorn bleibt die 3 stehen. Und wie viele Nullen kommen dahinter?",
              x: [["10^12", "So viele Ziffern sind es insgesamt. Die 3 steht aber schon da."]],
              l: "3 · 100 000 000 000, und die 1 hat elf Nullen.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "ham-jubelt",
                  "3 · 10<sup>11</sup>! Das passt sogar auf meinen kleinsten Einkaufszettel.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("ham", "9 · 10<sup>5</sup> ist bestimmt mehr als 2 · 10<sup>6</sup>, weil 9 mehr ist als 2!");
          B.frage(
            {
              f: "Hat Ham Ster recht?",
              w: [
                "Ja, vorn steht die größere Ziffer.",
                "Nein, 2 Millionen sind mehr als 900 000.",
                "Die beiden sind gleich groß.",
              ],
              a: 1,
              h: "Schreib beide Zahlen mit allen Nullen untereinander.",
              l: "9 · 100 000 = 900 000 und 2 · 1 000 000 = 2 000 000",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba",
                  "Schau zuerst auf den <b>Exponenten</b>. Eine Null mehr macht die Zahl zehnmal so groß.",
                ),
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- 5.4 Kettenbrief ---------- */
  ENTDECKEN.neu("kettenbrief", (el, s, gut) => {
    let vermutet = 0;
    const RUNDEN = 15; // 3 hoch 15 sind 14 348 907
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham-ups",
            "„Schick das an <b>drei Freunde</b> weiter, sonst brennt dir die Suppe an!“ Oje, das mache ich lieber. Und die drei auch, und deren Freunde auch …",
          );
          B.tipp("Hier gibt es kein Falsch. Schreib einfach auf, was du vermutest.");
          ort.innerHTML = `<p class="ma-ef">In welcher Runde bekommen mehr als 13 Millionen Leute die Nachricht? So viele leben in Bayern.</p><div class="ma-antwort"><form class="ma-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Deine Vermutung"><button type="submit">Das vermute ich</button></form></div><div class="ma-echo" role="status"></div>`;
          const i = ort.querySelector("input");
          ort.querySelector("form").onsubmit = e => {
            e.preventDefault();
            const n = lies(i.value);
            if (!n || n < 1) {
              ort.querySelector(".ma-echo").innerHTML = hinweis(
                "Schreib eine Zahl hinein, zum Beispiel 100.",
              );
              return neuZeichnen();
            }
            vermutet = n;
            i.disabled = true;
            ort.querySelector("form button").disabled = true;
            ort.querySelector(".ma-echo").innerHTML = hinweis(
              "Gut, das merken wir uns. Jetzt zählen wir nach!",
              false,
            );
            B.weiter("Nachzählen");
          };
        },
        (ort, B) => {
          B.sag("ham", "1. Runde: 3 Nachrichten. Das ist ja gar nichts!");
          B.tipp("Tippe immer weiter. Achte darauf, ab wann die Säulen zu sehen sind.");
          let n = 1;
          ort.innerHTML = `<div class="ma-saeulenlauf" role="img"></div><p class="ma-laufzahl"><b role="status"></b></p><p class="ma-laufknopf"><button type="button">Nächste Runde</button></p>`;
          const k = ort.querySelector("button");
          const S = ort.querySelector(".ma-saeulenlauf");
          const zeig = () => {
            S.innerHTML = Array.from(
              { length: RUNDEN },
              (_, i) =>
                `<span class="${i < n ? "da" : ""}"><i style="height:${i < n ? Math.max(0.6, (100 * 3 ** (i + 1)) / 3 ** RUNDEN).toFixed(2) : 0}%"></i><small>${i + 1}</small></span>`,
            ).join("");
            S.setAttribute(
              "aria-label",
              `Säulen für die Runden 1 bis ${n}. Jede ist dreimal so hoch wie die davor.`,
            );
            ort.querySelector(".ma-laufzahl b").innerHTML = `${n}. Runde: ${de(3 ** n)} Nachrichten`;
            if (n == 8)
              B.sag("ham", "6561 Nachrichten, und die Säule sieht man noch nicht einmal. Das dauert ewig!");
            if (n == 12) B.sag("ham-ups", "Halt, was ist denn jetzt los? Über eine halbe Million!");
            if (n == RUNDEN) {
              k.disabled = true;
              B.sag(
                "alba-jubelt",
                `Schon in der <b>15. Runde</b>! ${vermutet == RUNDEN ? "Genau das hast du vermutet." : `Du hast ${de(vermutet)} vermutet.`} Mal 3, mal 3, mal 3: Das wird rasend schnell mehr.`,
              );
              B.weiter();
            }
            neuZeichnen();
          };
          k.onclick = () => {
            n++;
            zeig();
          };
          zeig();
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Ich verschicke auch Nachrichten, <b>jeden Tag drei</b>. Das müssen doch genauso viele werden!",
          );
          B.frage(
            {
              f: "Wie viele Nachrichten hat Ham Ster nach 15 Tagen verschickt?",
              a: 45,
              h: "Jeden Tag kommen 3 dazu, 15 Tage lang.",
              x: [[3 ** 15, "Das wäre immer mal 3. Bei Ham Ster kommen aber jeden Tag nur 3 dazu."]],
              l: "15 · 3 = 45",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "45 gegen mehr als 14 Millionen! Das liegt nur an einem einzigen <b>Zeichen</b>.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: "Was ist der Unterschied?",
              w: [
                "Bei + 3 kommt immer gleich viel dazu, bei · 3 jedes Mal mehr.",
                "Bei + 3 fängt man mit weniger Nachrichten an.",
                "Es gibt keinen, beide wachsen gleich schnell.",
              ],
              a: 0,
              h: "Vergleiche, wie viele in jeder Runde dazukommen: 3, 6, 9 und 3, 9, 27.",
              l: "Bei + 3 sind es jeden Tag 3 mehr. Bei · 3 kommen erst 6, dann 18, dann 54 dazu.",
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag(
                  "alba",
                  "Wenn immer wieder mit derselben Zahl malgenommen wird, heißt das <b>exponentielles Wachstum</b>. Am Anfang sieht es harmlos aus. Deshalb: Kettenbriefe nie weiterschicken!",
                ),
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- 5.5 Was kommt zuerst dran? ---------- */
  const haufen = () =>
    `<div class="ma-steinhaufen" role="img" aria-label="4 einzelne Steine und zwei Quadrate mit je 3 mal 3 Steinen"><div class="ma-steinreihe">${"<i></i>".repeat(4)}</div><b>+</b>${steine(3, { bunt: false }).repeat(2)}</div>`;

  ENTDECKEN.neu("rangfolge", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "4 + 3<sup>2</sup> · 2? Erst 4 + 3 = 7, dann 7<sup>2</sup> = 49, mal 2 macht <b>98</b> Steine!",
          );
          B.frage(
            {
              f: `Hier liegen ${html("4 + 3^2 · 2")} Steine. Wie viele sind es wirklich?`,
              a: 22,
              h: "Zähle die einzelnen Steine und die Steine in den beiden Quadraten.",
              x: [
                [98, "So rechnet Ham Ster. Zähl die Steine doch einfach nach."],
                [16, "In einem Quadrat liegen 3 · 3 Steine, nicht 3 · 2."],
                [40, "Nur die 3 wird quadriert, nicht 3 · 2."],
              ],
              l: "4 einzelne und zweimal 9, zusammen 22.",
            },
            {
              platz: platzIn(ort, bild(haufen())),
              danach() {
                B.sag(
                  "deka",
                  "Erst die <b>Potenz</b>: 3<sup>2</sup> = 9. Dann <b>Punkt</b>: 9 · 2 = 18. Dann <b>Strich</b>: 4 + 18 = 22.",
                );
                B.weiter("Und mit Klammer?");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("alba", "Steht eine <b>Klammer</b> da, drängelt sie sich wie immer ganz nach vorn.");
          B.frage(
            {
              f: `Berechne ${html("(4 + 3)^2")}.`,
              a: 49,
              h: "Was steht in der Klammer? Erst danach wird quadriert.",
              x: [
                [25, `Das ist ${html("4^2 + 3^2")}. Die Klammer kommt aber zuerst.`],
                [13, `Das ist ${html("4 + 3^2")} ohne Klammer.`],
                [14, "Quadrieren heißt mal sich selbst, nicht mal 2."],
              ],
              l: `${html("7^2")} = 7 · 7 = 49`,
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "Merk dir die Reihenfolge: <b>Klammer, Potenz, Punkt, Strich</b>. Wer weiter vorn steht, ist zuerst dran.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.frage(
            {
              f: `Was rechnest du bei ${html("50 − 2 · 4^2")} zuerst?`,
              w: ["50 − 2", "2 · 4", html("4^2")],
              kurz: true,
              a: 2,
              h: "Klammer, Potenz, Punkt, Strich: Eine Klammer gibt es hier nicht. Was ist dann zuerst dran?",
              l: html("4^2 = 16, dann 2 · 16 = 32, dann 50 − 32 = 18"),
            },
            {
              platz: platzIn(ort),
              danach: () =>
                B.sag("ham-jubelt", "4<sup>2</sup> = 16, mal 2 sind 32, und 50 − 32 = <b>18</b>. Das sitzt!"),
            },
          );
        },
      ],
      gut,
    ),
  );
}

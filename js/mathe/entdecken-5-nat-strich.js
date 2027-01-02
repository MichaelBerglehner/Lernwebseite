/* Werkstätten zum Entdecken für „Natürliche Zahlen“, Klasse 5, Abschnitt 3 (Summatra):
   mauer          Nach welcher Regel stehen die Zahlen auf den Steinen?            (3.1 Summe und Differenz)
   entbuendeln    Ham Sters Fehler finden und im Muschellager verstehen            (3.2 Schriftlich, 1. Stunde)
   streifen       Auf einem schmalen Zettel nebeneinander rechnen                  (3.2 Schriftlich, 2. Stunde)
   klammern       Vier Ergebnisse aus einer einzigen Rechnung                      (3.3 Mit Klammern rechnen)
   blitz          Alba gegen den Taschenrechner                                    (3.4 Vorteilhaft rechnen)
   bordkasse      Reicht das Geld? Wann muss man genau rechnen?                    (3.5 Überschlag, 1. Stunde)
   textknacker    Einen Satz voller Fachwörter in eine Rechnung verwandeln         (3.5 Sachaufgaben, 2. Stunde) */
{
  const { wert, fehler, ganzeMauer, steine, mauer, schrift, geklammert, wort } = RECHNEN;
  const neuZeichnen = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const hinweis = (t, falsch = true) => `<p class="ma-hinweis${falsch ? " falsch" : ""}">${MZ.fest(t)}</p>`;
  const ganz = (el, q) => [...el.querySelectorAll(q)];
  const platzIn = (ort, oben = "") => {
    ort.innerHTML = `${oben}<div class="ma-platz"></div>`;
    return ort.querySelector(".ma-platz");
  };
  // Typische Fehler beim schriftlichen Rechnen bekommen ihren eigenen Tipp
  const typisch = (L, op) => [[() => true, n => fehler(L, op, n)]];

  /* ---------- Die Mauer von Summatra ---------- */
  ENTDECKEN.neu("mauer", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "Überall Zahlen auf den Steinen! Wer hat sich das ausgedacht, und nach welcher Regel?",
          );
          B.frage(
            {
              f: "Wie entsteht die Zahl auf einem Stein?",
              w: [
                "Man zählt die beiden Steine darunter zusammen.",
                "Sie ist immer 1 größer als der Stein links daneben.",
                "Man verdoppelt den größeren Stein darunter.",
              ],
              a: 0,
              h: "Nimm den Stein mit der 11. Welche beiden Zahlen stehen unter ihm?",
              x: [
                [1, "Bei 11 und 12 passt das. Aber schau dir die Reihe ganz unten an."],
                [2, "Unter der 11 ist die 7 der größere Stein. Verdoppelt wären das 14."],
              ],
              l: "4 + 7 = 11, 7 + 5 = 12 und 11 + 12 = 23. Die Regel passt überall.",
            },
            {
              platz: platzIn(ort, `<div class="ma-bild">${mauer({ m: ganzeMauer([4, 7, 5]) })}</div>`),
              danach: () => B.weiter(),
            },
          );
        },
        (ort, B) => {
          B.sag("alba", "Der Sturm hat an dieser Mauer drei Zahlen abgewaschen. Findest du sie wieder?");
          const m = ganzeMauer([18, 23, 25]);
          B.frage(
            {
              art: "mauer",
              m,
              offen: ["0,0", "1,1", "2,1"],
              h: "Fang links an: Die 41 steht auf der 18 und auf einem leeren Stein. Was fehlt zur 41?",
              x: [
                [
                  w => w[2] == 59,
                  "Ganz unten muss eine kleinere Zahl stehen als darüber. Die 18 und der leere Stein ergeben zusammen 41.",
                ],
              ],
              l: "Unten: 41 − 18 = 23. Daneben: 23 + 25 = 48. Oben: 41 + 48 = 89.",
            },
            { platz: platzIn(ort), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag("deka-denkt", "Nach oben hast du plus gerechnet. Aber einmal musstest du minus rechnen!");
          B.frage(
            {
              f: "Wo war das?",
              w: [
                "Da, wo unten ein Stein gefehlt hat.",
                "Da, wo oben ein Stein gefehlt hat.",
                "Da, wo die größte Zahl steht.",
              ],
              a: 0,
              h: "Den leeren Stein ganz unten hast du mit 41 − 18 gefunden.",
              l: "Unten: 41 − 18 = 23. Minus macht rückgängig, was plus getan hat.",
            },
            {
              platz: platzIn(
                ort,
                `<div class="ma-bild">${mauer({ m: ganzeMauer([18, 23, 25]), offen: ["2,1"] })}</div>`,
              ),
              danach() {
                B.sag(
                  "deka",
                  "Nach oben plus, nach unten minus: Das eine macht das andere rückgängig. Deshalb heißen sie <b>Umkehrungen</b>.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Ich baue selbst eine! Ganz oben soll die <b>größte Zahl</b> stehen, die mit diesen drei Steinen geht.",
          );
          B.tipp(
            "Es gibt sechs Reihenfolgen, aber nur drei verschiedene Zahlen ganz oben. Achte darauf, welcher Stein in der Mitte liegt.",
          );
          ort.innerHTML =
            '<p class="ma-ef">Tippe unten zwei Steine an, dann tauschen sie den Platz.</p><div class="ma-mauerort"></div><div class="ma-echo" role="status"></div>';
          const U = [14, 6, 9];
          const da = new Set();
          let erster = null;
          const zeig = (wer = -1) => {
            const m = ganzeMauer(U);
            const oben = m[0][0];
            da.add(oben);
            ort.querySelector(".ma-mauerort").innerHTML = steine(m, (x, r, c) =>
              r < 2
                ? `<span>${x}</span>`
                : `<button type="button" data-c="${c}" aria-pressed="false" aria-label="Stein ${x}">${x}</button>`,
            );
            const K = ganz(ort, "[data-c]");
            K.forEach(
              (k, c) =>
                (k.onclick = () => {
                  if (erster == null) {
                    erster = c;
                    return k.setAttribute("aria-pressed", "true");
                  }
                  const e = erster;
                  erster = null;
                  if (e == c) return k.setAttribute("aria-pressed", "false");
                  [U[e], U[c]] = [U[c], U[e]];
                  zeig(c);
                }),
            );
            if (wer >= 0) K[wer].focus({ preventScroll: true });
            ort.querySelector(".ma-echo").innerHTML = hinweis(
              `Oben standen schon: ${[...da].sort((a, b) => a - b).join(", ")}${da.size < 3 ? " …" : ""}`,
              false,
            );
            if (oben == 43) {
              B.sag(
                "ham-jubelt",
                "43! Höher geht es mit diesen drei Steinen nicht. Und die 14 liegt jetzt in der Mitte.",
              );
              B.weiter("Warum ist das so?");
            }
            neuZeichnen();
          };
          zeig();
        },
        (ort, B) => {
          B.sag("alba-denkt", "So sieht man, was in jedem Stein steckt.");
          const inhalt = [["43"], ["6 + 14", "14 + 9"], ["6", "14", "9"]];
          B.frage(
            {
              f: "Warum gehört der größte Stein in die Mitte?",
              w: [
                "Er steckt in beiden Steinen darüber, zählt also doppelt.",
                "In der Mitte wird zuerst gerechnet.",
                "In der Mitte hält die Mauer am besten.",
              ],
              a: 0,
              h: "Wie oft kommt die 14 in der mittleren Reihe vor? Und wie oft die 6?",
              l: "Oben steht 6 + 14 + 14 + 9. Nur der mittlere Stein ist zweimal dabei.",
            },
            {
              platz: platzIn(
                ort,
                `<div class="ma-bild">${steine(inhalt, x => `<span${x == "14" ? ' class="ma-mitte"' : ""}>${x}</span>`)}</div>`,
              ),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "6 + <b>14 + 14</b> + 9 = 43, der mittlere zählt doppelt. Für solche Rechnungen gibt es eigene Wörter. Die lernst du jetzt.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Ham Sters Rechenzettel ---------- */
  const ding = (was, n) =>
    Array.from({ length: n }, () => `<img src="bilder/mathe/${was}.svg" alt="" class="ma-ding">`).join("");

  ENTDECKEN.neu("entbuendeln", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag("ham", "Alles schriftlich gerechnet, sauber in Kästchen! Warum schaut Alba denn so?");
          const Z = [
            [731, 264, 533],
            [62, 48, 26],
            [805, 358, 553],
          ];
          B.frage(
            {
              f: "Alle drei sind falsch, und es ist immer derselbe Fehler. Welcher?",
              w: [
                "Er zieht immer die kleinere Ziffer von der größeren ab.",
                "Er hat addiert statt subtrahiert.",
                "Er hat die Ziffern nicht richtig untereinandergeschrieben.",
              ],
              a: 0,
              h: "Nimm 62 − 48 und schau nur auf die Einer. Was hat er da gerechnet?",
              x: [
                [1, "Dann wäre das Ergebnis größer als die Zahl ganz oben."],
                [2, "Einer stehen unter Einern, Zehner unter Zehnern. Das passt."],
              ],
              l: "Bei 62 − 48 rechnet er 8 − 2 = 6. Oben steht aber die 2, und 2 − 8 geht so nicht.",
            },
            {
              platz: platzIn(
                ort,
                `<div class="ma-zettelreihe">${Z.map(([a, b, da]) => schrift({ z: [a, b], op: "−", da, kopf: false, merken: false })).join("")}</div>`,
              ),
              danach: () => B.weiter(),
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Ob <b>62 − 48 = 26</b> stimmt, merkst du ganz schnell. Rechne einfach wieder zurück!",
          );
          B.frage(
            {
              f: "Wie viel ist 26 + 48?",
              a: 74,
              h: "26 + 40 = 66, dann fehlen noch 8.",
              x: [
                [62, "Das müsste herauskommen, wenn Ham Ster recht hätte. Rechne genau nach."],
                [64, "6 + 8 sind 14. Hast du den Zehner mitgenommen?"],
              ],
              l: "26 + 48 = 74",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "ham-ups",
                  "74 und nicht 62. Also ist mein Ergebnis falsch. Aber wie geht es dann richtig?",
                );
                B.weiter("Ab ins Muschellager!");
              },
            },
          );
        },
        (ort, B) => {
          B.sag("deka", "62 Muscheln, das sind 6 Beutel und 2 einzelne. Nimm <b>48</b> davon weg!");
          B.tipp("Mit 2 einzelnen Muscheln kommst du nicht weit. In jedem Beutel stecken aber zehn Stück.");
          const S = { b: 6, m: 2, fb: 4, fm: 8 };
          const zeig = text => {
            ort.innerHTML = `<div class="ma-lager ma-nurzwei"><div><b>${S.b} Beutel</b><div class="beutel">${ding("beutel", S.b)}</div></div><div class="lose"><b>${S.m} einzelne</b><div class="haufen ma-geordnet">${"<i></i>".repeat(S.m)}</div></div></div><p class="knoepfe ma-lagerknoepfe"><button type="button" data-w="b"${S.fb ? "" : " disabled"}>4 Beutel wegnehmen</button><button type="button" data-w="m"${S.fm ? "" : " disabled"}>8 einzelne wegnehmen</button><button type="button" class="hell" data-w="auf">Einen Beutel aufmachen</button></p><div class="ma-echo" role="status">${text || ""}</div>`;
            ganz(ort, "[data-w]").forEach(k => (k.onclick = () => tu(k.dataset.w)));
            neuZeichnen();
          };
          const tu = was => {
            let text = "";
            if (was == "b") {
              S.b -= 4;
              S.fb = 0;
            } else if (was == "m" && S.m < 8)
              text = hinweis("Es liegen nur 2 einzelne Muscheln da. Woher bekommst du mehr?");
            else if (was == "m") {
              S.m -= 8;
              S.fm = 0;
            } else if (S.m > 9) text = hinweis("Einer reicht. Jetzt liegen genug einzelne Muscheln da.");
            else {
              S.b--;
              S.m += 10;
              text = hinweis(
                "Ein Beutel weniger, dafür zehn einzelne mehr. Zusammen sind es noch genauso viele.",
                false,
              );
            }
            zeig(text);
            if (!S.fb && !S.fm) {
              ganz(ort, "button").forEach(k => (k.disabled = true));
              B.sag(
                "deka-jubelt",
                "1 Beutel und 4 einzelne bleiben übrig, also <b>14</b>. Die Probe: 14 + 48 = 62. Stimmt!",
              );
              B.weiter("Und auf Papier?");
            }
          };
          zeig();
        },
        (ort, B) => {
          const L = [62, 48];
          B.sag(
            "deka",
            "Auf Papier machst du genau dasselbe. Tippe oben auf die <b>6</b>, dann holst du einen Zehner.",
          );
          B.frage(
            {
              art: "schrift",
              z: L,
              op: "−",
              a: 14,
              h: "Aus 62 werden 5 Zehner und 12 Einer. Dann geht es: 12 − 8.",
              x: typisch(L, "−"),
              l: "12 − 8 = 4 und 5 − 4 = 1.",
            },
            { platz: platzIn(ort), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          const L = [805, 358];
          B.sag(
            "ham-denkt",
            "Und hier? Bei den Zehnern liegt ja gar nichts. Da gibt es <b>nichts zu holen</b>!",
          );
          B.frage(
            {
              art: "schrift",
              z: L,
              op: "−",
              a: 447,
              h: "Geh eine Stelle weiter nach links: Hol dir zuerst einen Hunderter. Dann liegen zehn Zehner da.",
              x: typisch(L, "−"),
              l: "Aus 8 Hundertern werden 7, aus dem einen werden 10 Zehner, und davon wandert einer zu den Einern.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "447! Einen Zehner in zehn Einer wechseln, das heißt <b>entbündeln</b>. Im Buch siehst du dafür nur einen kleinen Strich.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Der schmale Zettel ---------- */
  ENTDECKEN.neu("streifen", (el, s, gut) => {
    const zeile = L =>
      `<div class="ma-streifen"><div class="ma-nebenrechnung aktiv">${L.map((x, r) => `${r ? "<b>+</b>" : ""}${wort(x, i => `<button type="button" data-s="${i}" data-r="${r}">${Math.floor(x / 10 ** i) % 10}</button>`)}`).join("")}<b>=</b></div></div>`;

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Der Hafenmeister hat nur ganz schmale Zettel. Untereinander passt da nichts! Geht es auch <b>nebeneinander</b>?",
          );
          B.tipp("Untereinander fängst du bei den Einern an. Wo stehen sie in jeder der beiden Zahlen?");
          ort.innerHTML = `<p class="ma-ef">Tippe die zwei Ziffern an, die du zuerst zusammenzählst.</p>${zeile([4386, 2759])}<div class="ma-echo" role="status"></div>`;
          const echo = ort.querySelector(".ma-echo");
          const frage = ort.querySelector(".ma-ef");
          let dran = 0;
          let wahl = [];
          const K = ganz(ort, "[data-s]");
          K.forEach(
            k =>
              (k.onclick = () => {
                if (wahl.includes(k)) {
                  wahl = [];
                  return k.classList.remove("dran");
                }
                if (wahl[0]?.dataset.r == k.dataset.r) {
                  wahl[0].classList.remove("dran");
                  wahl = [];
                }
                wahl.push(k);
                k.classList.add("dran");
                if (wahl.length < 2) return;
                const gut2 = wahl.every(w => +w.dataset.s == dran);
                if (!gut2) {
                  const gleich = wahl[0].dataset.s == wahl[1].dataset.s;
                  echo.innerHTML = hinweis(
                    gleich
                      ? dran
                        ? "Die beiden passen zusammen, sind aber noch nicht dran. Geh nur eine Stelle weiter nach links."
                        : "Die beiden passen zusammen. Aber womit fängst du beim schriftlichen Rechnen immer an?"
                      : "Diese beiden Ziffern stehen an verschiedenen Stellen. Einer gehören zu Einern, Zehner zu Zehnern.",
                  );
                  wahl.forEach(w => w.classList.remove("dran"));
                  wahl = [];
                  return neuZeichnen();
                }
                wahl.forEach(w => {
                  w.classList.replace("dran", "fertig");
                  w.disabled = true;
                });
                wahl = [];
                dran++;
                if (dran == 1) {
                  frage.textContent = "Und welche zwei kommen danach dran?";
                  echo.innerHTML = hinweis("Ja, die Einer: 6 + 9 = 15. Schreib 5 und merke dir 1.", false);
                } else {
                  K.forEach(w => (w.disabled = true));
                  echo.innerHTML = hinweis(
                    "Die Zehner: 8 + 5 und 1 gemerkt sind 14. Und so geht es weiter.",
                    false,
                  );
                  B.sag("deka-jubelt", "Genau wie untereinander: immer von rechts, Stelle für Stelle!");
                  B.weiter();
                }
                neuZeichnen();
              }),
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Von links geht es bestimmt genauso gut. Ich fange so an: 1 + 9, dann 2 + 6, dann 4 + 5.",
          );
          B.frage(
            {
              f: "Was geht dabei schief?",
              w: [
                "Die 1 sind Zehntausender, die 9 sind Hunderter. Das passt nicht zusammen.",
                "Gar nichts, von links geht es genauso gut.",
                "Nebeneinander darf man nur gleich lange Zahlen addieren.",
              ],
              a: 0,
              h: "Wie viel ist die 1 in 12 483 wert, und wie viel die 9 in 965?",
              x: [
                [1, "Überschlage: 12 483 und ungefähr 1000 sind rund 13 500. Kommt Ham Ster da hin?"],
                [2, "Verschieden lange Zahlen sind kein Problem. Du musst nur rechts anfangen."],
              ],
              l: "Von rechts stehen die Stellen immer richtig: Einer bei Einern, Zehner bei Zehnern.",
            },
            {
              platz: platzIn(
                ort,
                `<div class="ma-bild">${zeile([12483, 965]).replaceAll("<button", "<button disabled")}</div>`,
              ),
              danach: () => B.weiter("Dann richtig!"),
            },
          );
        },
        (ort, B) => {
          const L = [12483, 965];
          B.sag(
            "alba",
            "Schreib das Ergebnis gleich daneben. Der bunte Punkt zeigt dir, welche Ziffern dran sind.",
          );
          B.frage(
            {
              art: "neben",
              z: L,
              op: "+",
              a: 13448,
              h: "Fang bei 3 und 5 an. Tippst du auf eine Ziffer, kannst du dir darüber einen Übertrag merken.",
              x: typisch(L, "+"),
              l: "3 + 5 = 8, dann 8 + 6 = 14, dann 4 + 9 und 1 gemerkt sind 14.",
            },
            { platz: platzIn(ort), danach: () => B.weiter("Und Minus?") },
          );
        },
        (ort, B) => {
          const L = [5273, 846];
          B.sag(
            "deka",
            "Minus geht genauso. Wenn du einen holst, machst du einen kleinen <b>Strich</b> über die Ziffer. Dort ist es dann einer weniger.",
          );
          B.frage(
            {
              art: "neben",
              z: L,
              op: "−",
              a: 4427,
              h: "3 − 6 geht nicht. Hol dir einen Zehner und mach einen Strich über die 7: 13 − 6.",
              x: typisch(L, "−"),
              l: "13 − 6 = 7, dann 6 − 4 = 2, dann 12 − 8 = 4, und von der 5 bleiben 4.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "alba-jubelt",
                  "Das passt auch auf den schmalsten Zettel. Gleich siehst du es noch einmal im Video.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Vier Ergebnisse aus einer Rechnung ---------- */
  ENTDECKEN.neu("klammern", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "In der Kasse sind 50 €. Die Nudeln kosten 20 €, aber heute sind sie <b>8 € billiger</b>!",
          );
          B.frage(
            {
              f: "Wie viel Geld ist nach dem Einkauf noch in der Kasse?",
              e: "€",
              a: 38,
              h: "Überlege zuerst, was Ham Ster für die Nudeln wirklich bezahlt.",
              x: [
                [22, "Dann hätten die Nudeln 28 € gekostet. Sie sind aber billiger geworden."],
                [12, "So viel kosten die Nudeln heute. Gefragt ist, was in der Kasse bleibt."],
                [30, "So viel wäre es ohne den Rabatt."],
              ],
              l: "Die Nudeln kosten 20 − 8 = 12 €. Dann bleiben 50 − 12 = 38 €.",
            },
            { platz: platzIn(ort), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "In den Taschenrechner habe ich <b>50 − 20 − 8</b> getippt. Da kommt aber 22 heraus. Ist er kaputt?",
          );
          B.frage(
            {
              f: "Setze eine Klammer, damit 20 − 8 zuerst drankommt. Tippe dafür auf die 20 und auf die 8.",
              art: "klammer",
              d: "50 − 20 − 8",
              k: [1, 2],
              a: 38,
              h: "Die Klammer soll um 20 − 8 herum stehen.",
              x: [[() => true, t => `So kommt ${wert(t)} heraus. Die 20 und die 8 gehören in die Klammer.`]],
              l: "50 − (20 − 8) = 50 − 12 = 38",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "deka",
                  "Ohne Klammer geht es von links nach rechts. Mit Klammer sagst du: <b>Das hier zuerst!</b>",
                );
                B.weiter("Eine längere Rechnung");
              },
            },
          );
        },
        (ort, B) => {
          const d = "50 − 20 − 8 + 5";
          B.sag(
            "alba",
            "Aus dieser einen Rechnung holst du <b>vier verschiedene Ergebnisse</b>. Du darfst jedes Mal nur eine Klammer setzen.",
          );
          B.tipp(
            "Setz die Klammer auch einmal um drei Zahlen. Und probier aus, was passiert, wenn sie ganz vorn beginnt.",
          );
          ort.innerHTML = `<div class="ma-antwort"></div><p class="ma-schild"><span>Gefunden</span><b>27</b></p><div class="ma-echo" role="status"></div>`;
          const t = { d, k: [1, 2], a: 0, zeige: true };
          const q = ort.querySelector(".ma-antwort");
          const echo = ort.querySelector(".ma-echo");
          const F = TRAINING.FELDER.klammer;
          q.innerHTML = F.html(t);
          q.querySelector("[type=submit]").remove();
          const da = new Set([27]);
          F.an(q, t, () => {});
          const erg = q.querySelector(".ma-klammern > b:last-child");
          q.neu = x => {
            erg.textContent = x ? wert(x) : "?";
            echo.innerHTML = x ? "" : echo.innerHTML;
            if (!x) return;
            const n = wert(x);
            const alt = da.has(n);
            da.add(n);
            ort.querySelector(".ma-schild b").textContent = [...da].join(", ");
            echo.innerHTML = hinweis(
              alt
                ? n == 27
                  ? `${x} = 27. Das ist dasselbe wie ohne Klammer.`
                  : `${x} = ${n}. Das hattest du schon.`
                : `${x} = ${n}${da.size < 4 ? ". Noch ein Ergebnis mehr!" : ""}`,
              false,
            );
            if (da.size == 4) {
              B.sag("alba-jubelt", "Vier Ergebnisse, und es standen immer dieselben Zahlen da!");
              B.weiter();
            }
            neuZeichnen();
          };
          neuZeichnen();
        },
        (ort, B) => {
          B.sag(
            "deka-denkt",
            "Zwei Klammern haben aber gar nichts verändert. Schau dir an, was <b>vor</b> der Klammer steht.",
          );
          B.frage(
            {
              f: "Wann ändert eine Klammer hier das Ergebnis?",
              w: ["wenn vor ihr ein Minus steht", "immer", "wenn in ihr ein Plus steht"],
              a: 0,
              h: "Vergleiche die Zeilen: Wo kommt 27 heraus, wo etwas anderes?",
              x: [
                [1, "Schau auf die erste Zeile. Da steht eine Klammer, und trotzdem kommt 27 heraus."],
                [
                  2,
                  "In der zweiten Zeile steht in der Klammer ein Minus. Trotzdem ändert sich das Ergebnis.",
                ],
              ],
              l: "Ganz vorn ändert die Klammer nichts, da geht es ja sowieso los. Nach einem Minus ändert sie alles.",
            },
            {
              platz: platzIn(
                ort,
                `<p class="ma-vierzeilen">${["(50 − 20) − 8 + 5 = 27", "50 − (20 − 8) + 5 = 43", "50 − 20 − (8 + 5) = 17", "50 − (20 − 8 + 5) = 33"].map(z => `<span>${z}</span>`).join("")}</p>`,
              ),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "Gut beobachtet! Was in der Klammer steht, gehört zusammen und wird <b>zuerst</b> gerechnet.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Alba gegen den Taschenrechner ---------- */
  ENTDECKEN.neu("blitz", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "Vier Zahlen zusammenzählen, in zwanzig Sekunden und nur im Kopf. Ich brauche dafür <b>sechs</b>!",
          );
          B.tipp(
            "Es ist nicht schlimm, wenn du es nicht schaffst. Gleich findest du heraus, wie Alba das macht.",
          );
          ort.innerHTML =
            '<p class="knoepfe"><button type="button" class="ma-uhrlos">Uhr starten</button></p>';
          ort.querySelector("button").onclick = () => {
            const zeit = 20;
            ort.innerHTML = `<div class="ma-zweit"><p class="ma-blitz">47 + 86 + 53 + 14</p><p class="ma-schild"><span>Sekunden</span><b>${zeit}</b></p></div><div class="ma-platz"></div>`;
            const ab = Date.now();
            const uhr = setInterval(() => {
              const rest = Math.max(0, zeit - Math.floor((Date.now() - ab) / 1000));
              if (!ort.isConnected || !ort.querySelector(".ma-blitz")) return clearInterval(uhr);
              ort.querySelector(".ma-schild b").textContent = rest;
              if (!rest)
                ende(
                  "alba",
                  "Zeit um! Halb so wild, mit einem Trick geht es viel schneller. Kommst du darauf?",
                );
            }, 250);
            const ende = (wer, text) => {
              clearInterval(uhr);
              ganz(ort, "input, button").forEach(k => (k.disabled = true));
              B.sag(wer, text);
              B.weiter("Wie macht sie das?");
            };
            B.frage(
              {
                f: "",
                a: 200,
                versuche: 99,
                h: "Das ist es noch nicht. Die Uhr läuft weiter!",
                l: "",
              },
              {
                platz: ort.querySelector(".ma-platz"),
                danach: () =>
                  ende(
                    "alba-jubelt",
                    `200, und das in ${Math.max(2, Math.round((Date.now() - ab) / 1000))} Sekunden! Hast du auch einen Trick benutzt?`,
                  ),
              },
            );
          };
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Ich rechne nicht von links nach rechts. Ich suche Zahlen, die <b>gut zusammenpassen</b>.",
          );
          B.tipp("Schau auf die Einer: Welche zwei ergeben zusammen 10?");
          ort.innerHTML =
            '<p class="ma-ef">Tippe zwei Zahlen an, die zusammen eine glatte Zahl ergeben.</p><div class="ma-paare"></div><div class="ma-echo" role="status"></div>';
          const Z = [47, 86, 53, 14];
          const echo = ort.querySelector(".ma-echo");
          const P = ort.querySelector(".ma-paare");
          P.innerHTML = Z.map(n => `<button type="button" aria-pressed="false">${n}</button>`).join(
            "<b>+</b>",
          );
          const K = ganz(P, "button");
          let erster = null;
          let fertig = 0;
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
                const [a, b] = [e, k].map(x => +x.textContent);
                if (a + b != 100) {
                  echo.innerHTML = hinweis(
                    `${a} + ${b} = ${a + b}. Damit rechnet es sich nicht leichter weiter.`,
                  );
                  return neuZeichnen();
                }
                fertig++;
                [e, k].forEach(x => {
                  x.classList.add(fertig == 1 ? "ma-p1" : "ma-p2");
                  x.disabled = true;
                });
                echo.innerHTML = hinweis(
                  fertig == 1 ? `${a} + ${b} = 100. Und die anderen beiden?` : "100 + 100 = 200. Fertig!",
                  false,
                );
                if (fertig == 2) B.weiter("Darf man das denn?");
                neuZeichnen();
              }),
          );
        },
        (ort, B) => {
          B.sag("deka-denkt", "Alba hat einfach zwei Zahlen vertauscht. Kommt da wirklich dasselbe heraus?");
          const band = L =>
            `<div class="ma-band">${L.map(n => `<span class="b${n}" style="--w:${n}">${n}</span>`).join("")}</div>`;
          B.frage(
            {
              f: "Warum sind beide Bänder gleich lang?",
              w: [
                "Alle Stücke sind noch da, nur ihre Plätze haben sich geändert.",
                "Weil zufällig zweimal 100 herauskommt.",
                "Weil gerade und ungerade Zahlen gemischt sind.",
              ],
              a: 0,
              h: "Vergleiche die Stücke in beiden Bändern. Fehlt eins? Ist eins länger geworden?",
              x: [[1, "Auch bei 3 + 5 + 9 darfst du vertauschen, und da gibt es keine 100."]],
              l: "Jedes Stück bleibt so lang, wie es war. Darum ändert sich die ganze Länge nicht.",
            },
            {
              platz: platzIn(
                ort,
                `<div class="ma-baender">${band([47, 86, 53, 14])}${band([47, 53, 86, 14])}</div>`,
              ),
              danach: () => B.weiter(),
            },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Toll, das mache ich ab jetzt immer! <b>90 − 40 − 20</b>: Zuerst 40 − 20 = 20, und 90 − 20 = 70.",
          );
          B.frage(
            {
              f: "Wie viel ist 90 − 40 − 20 wirklich?",
              a: 30,
              h: "Nimm von 90 zuerst 40 weg und danach noch einmal 20.",
              x: [[70, "So rechnet Ham Ster. Nimm wirklich zuerst 40 weg und dann noch 20."]],
              l: "90 − 40 = 50, und 50 − 20 = 30.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "ham-ups",
                  "30! Beim <b>Addieren</b> darf ich vertauschen und zusammenfassen, was mir gefällt. Beim <b>Subtrahieren</b> nicht.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Reicht das Geld? ---------- */
  ENTDECKEN.neu("bordkasse", (el, s, gut) => {
    const zettel = (L, kasse) =>
      `<div class="ma-einkauf"><ul class="ma-einkaufszettel">${L.map(([n, p]) => `<li><span>${n}</span><b>${p} €</b></li>`).join("")}</ul><p class="ma-schild"><span>In der Kasse</span><b>${kasse} €</b></p></div>`;
    const ANTWORT = [
      "Ja, das reicht sicher.",
      "Nein, das reicht sicher nicht.",
      "Zu knapp, das muss ich genau rechnen.",
    ];

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Großeinkauf für die Kombüse! Reicht das Geld? Ich habe keine Lust, alles genau auszurechnen.",
          );
          B.frage(
            {
              f: "Entscheide möglichst schnell:",
              w: ANTWORT,
              a: 0,
              h: "Runde jeden Preis auf Zehner auf. Wie viel ist das zusammen höchstens?",
              x: [[2, "Runde die Preise auf und zähle zusammen. Ist das wirklich knapp?"]],
              l: "Aufgerundet sind es 40 + 130 + 90 + 80 = 340. Das ist weit unter 400.",
            },
            {
              platz: platzIn(
                ort,
                zettel(
                  [
                    ["Nudeln", 38],
                    ["Fisch", 127],
                    ["Seil", 89],
                    ["Farbe", 72],
                  ],
                  400,
                ),
              ),
              danach: () => B.weiter("Nächster Einkauf"),
            },
          );
        },
        (ort, B) => {
          B.sag("ham", "Eine Woche später. Diesmal sind nur 300 € in der Kasse.");
          const L = [
            ["Kartoffeln", 46],
            ["Käse", 83],
            ["Netz", 138],
            ["Lampe", 29],
          ];
          const platz = platzIn(ort, zettel(L, 300));
          B.frage(
            {
              f: "Reicht es?",
              w: ANTWORT,
              a: 2,
              h: "Runde auf Zehner: 50 + 80 + 140 + 30. Was fällt dir auf?",
              x: [
                [0, "Runde auf Zehner: 50 + 80 + 140 + 30 = 300. Bist du dir da wirklich sicher?"],
                [1, "Runde auf Zehner: 50 + 80 + 140 + 30 = 300. Vielleicht klappt es ja doch."],
              ],
              l: "Der Überschlag sagt 300, genau wie in der Kasse. Da hilft nur genaues Rechnen.",
            },
            {
              platz,
              danach() {
                B.frage(
                  {
                    f: "Dann rechne genau: 46 + 83 + 138 + 29",
                    e: "€",
                    a: 296,
                    h: "Am besten schriftlich untereinander. Die Einer sind 6 + 3 + 8 + 9.",
                    x: [
                      [276, "Die Einer ergeben 26. Hast du dir 2 gemerkt?"],
                      [286, "Die Einer ergeben 26. Hast du dir 2 gemerkt?"],
                    ],
                    l: "46 + 83 + 138 + 29 = 296. Es reicht, 4 € bleiben übrig.",
                  },
                  {
                    platz,
                    danach() {
                      B.sag("ham-jubelt", "Es reicht! 4 € sind sogar noch übrig. Das war knapp.");
                      B.weiter("Noch ein Einkauf");
                    },
                  },
                );
              },
            },
          );
        },
        (ort, B) => {
          B.sag("ham", "Und heute? Nur drei Sachen. Das reicht doch locker!");
          B.frage(
            {
              f: "Was meinst du?",
              w: ANTWORT,
              a: 1,
              h: "Runde diesmal ab: Wie viel kostet es mindestens?",
              x: [[0, "Runde ab: 90 + 150 + 120. Wie viel ist das mindestens?"]],
              l: "Schon abgerundet sind es 90 + 150 + 120 = 360. Das ist mehr als 300.",
            },
            {
              platz: platzIn(
                ort,
                zettel(
                  [
                    ["Anker", 157],
                    ["Gemüse", 94],
                    ["Decken", 128],
                  ],
                  300,
                ),
              ),
              danach: () => B.weiter(),
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "Beim Einkaufen runde ich die Preise immer <b>auf</b>, auch wenn es einmal nicht zur Rundungsregel passt.",
          );
          B.frage(
            {
              f: "Warum macht Alba das?",
              w: [
                "Dann kostet es nie mehr, als sie überschlagen hat.",
                "Weil Aufrunden genauer ist als Abrunden.",
                "Weil im Laden alle Preise aufgerundet werden.",
              ],
              a: 0,
              h: "Stell dir vor, sie rundet alles ab. Was könnte ihr an der Kasse passieren?",
              l: "Ist der Überschlag schon kleiner als das Geld in der Kasse, reicht es ganz sicher.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "alba-jubelt",
                  "So gibt es keine böse Überraschung. Also: <b>Zuerst überschlagen.</b> Genau rechnest du nur, wenn es knapp wird.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Der verschlüsselte Auftrag ---------- */
  ENTDECKEN.neu("textknacker", (el, s, gut) => {
    const SATZ = "Subtrahiere von der Summe der Zahlen 145 und 55 die Differenz aus 90 und 40.";
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba-denkt",
            "Ein Auftrag von der Hafenbehörde. Lauter schwere Wörter! Streich zuerst die wichtigen an.",
          );
          B.tipp(
            "Ein Wort sagt, was du am Ende tun sollst. Zwei andere kennst du aus deinem Hefteintrag zu 3.1.",
          );
          ort.innerHTML = `<p class="ma-ef">Tippe die drei Fachwörter an, die etwas mit Rechnen zu tun haben.</p><p class="ma-satz">${SATZ.split(
            " ",
          )
            .map(w => `<button type="button">${w}</button>`)
            .join(" ")}</p><div class="ma-echo" role="status"></div>`;
          const echo = ort.querySelector(".ma-echo");
          let da = 0;
          ganz(ort, ".ma-satz button").forEach(
            k =>
              (k.onclick = () => {
                if (/Subtrahiere|Summe|Differenz/.test(k.textContent)) {
                  if (k.classList.contains("ja")) return;
                  k.classList.add("ja");
                  echo.innerHTML = ++da < 3 ? "" : hinweis("Alle drei gefunden!", false);
                  if (da == 3) {
                    ganz(ort, ".ma-satz button").forEach(b => (b.disabled = true));
                    B.weiter();
                  }
                } else
                  echo.innerHTML = hinweis(
                    /\d/.test(k.textContent)
                      ? "Die Zahlen kommen später. Such zuerst die Wörter."
                      : `„${k.textContent}“ sagt dir nicht, was du rechnen sollst.`,
                  );
                neuZeichnen();
              }),
          );
        },
        (ort, B) => {
          B.sag("deka", "Lass die Zahlen weg, dann bleibt ein kurzer Satz übrig, der <b>Kernsatz</b>.");
          B.frage(
            {
              f: "Was steht in der Rechnung vorn?",
              w: ["die Summe", "die Differenz", "Das ist egal."],
              a: 0,
              h: "Du sollst <b>von der Summe</b> etwas wegnehmen. Was musst du also zuerst haben?",
              x: [
                [1, "Die Differenz nimmst du weg. Aber wovon?"],
                [2, "Beim Subtrahieren ist die Reihenfolge nicht egal: 9 − 5 und 5 − 9 sind nicht dasselbe."],
              ],
              l: "„Subtrahiere von …“: Das, wovon du etwas wegnimmst, steht vorn.",
            },
            {
              platz: platzIn(
                ort,
                '<p class="ma-kern">Subtrahiere von der <b>Summe</b> die <b>Differenz</b>.</p>',
              ),
              danach: () => B.weiter(),
            },
          );
        },
        (ort, B) => {
          B.sag("deka-schreibt", "Also <b>Summe − Differenz</b>. Jetzt kommen die Zahlen dazu.");
          B.frage(
            {
              f: "Welcher Rechenausdruck passt?",
              w: ["(145 + 55) − (90 − 40)", "145 + 55 − 90 − 40", "(90 − 40) − (145 + 55)"],
              a: 0,
              h: "Die ganze Differenz wird abgezogen. Was brauchst du, damit sie zusammenbleibt?",
              x: [
                [1, "Ohne Klammer würdest du die 40 auch noch abziehen. Sie gehört aber zur Differenz."],
                [2, "Abgezogen wird von der Summe. Die steht vorn."],
              ],
              l: "(145 + 55) − (90 − 40): Die Klammern halten Summe und Differenz zusammen.",
            },
            {
              platz: platzIn(ort, `<p class="ma-kern">${SATZ}</p>`),
              danach: () => B.weiter("Ausrechnen!"),
            },
          );
        },
        (ort, B) => {
          B.sag("alba", "Jetzt ist es nur noch eine ganz normale Rechnung.");
          B.frage(
            {
              f: "Berechne (145 + 55) − (90 − 40).",
              a: 150,
              h: "Zuerst beide Klammern: 145 + 55 und 90 − 40.",
              x: [
                [70, "So kommt es ohne Klammern heraus. Rechne zuerst 90 − 40."],
                [250, "Die Differenz wird abgezogen, nicht addiert."],
              ],
              l: "200 − 50 = 150",
            },
            { platz: platzIn(ort), danach: () => B.weiter("Jetzt andersherum") },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Nun schicke ich der Hafenbehörde einen Auftrag zurück: <b class='ma-term'>80 − (25 + 15)</b>. Wie sage ich das vornehm?",
          );
          B.frage(
            {
              f: "Welcher Satz passt?",
              w: [
                "Subtrahiere von der Zahl 80 die Summe aus 25 und 15.",
                "Subtrahiere von der Summe aus 25 und 15 die Zahl 80.",
                "Addiere zur Differenz aus 80 und 25 die Zahl 15.",
              ],
              a: 0,
              h: "Was steht vorn, was wird abgezogen? Und was steckt in der Klammer?",
              x: [
                [1, "Dann stünde die Summe vorn. Hier steht aber die 80 vorn."],
                [2, "Das wäre (80 − 25) + 15. Hier wird die ganze Klammer abgezogen."],
              ],
              l: "Vorn steht die 80, abgezogen wird die Summe aus 25 und 15.",
            },
            {
              platz: platzIn(ort),
              danach() {
                B.sag(
                  "alba-jubelt",
                  "Geknackt! Fachwörter anstreichen, Kernsatz lesen, dann erst die Zahlen einsetzen: So klappt es bei jedem Text.",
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

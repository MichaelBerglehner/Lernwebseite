/* Werkstätten zum Entdecken für „Natürliche Zahlen“, Klasse 5, Abschnitt 2 (Röm):
   lampen      Fünf Lampen, an oder aus: Welche Zahlen kann der Leuchtturm funken?   (2.1 Dualsystem, 1. Stunde)
   dosen       Keksdosen, ganz voll oder ganz leer: 45 = 32 + 8 + 4 + 1              (2.1 Dualsystem, 2. Stunde)
   hafentor    Mit einer alten Uhr eine Inschrift entziffern                         (2.2 Römische Zahlen)
   haendler    Dieselbe Rechnung in drei Systemen                                    (2.3 Ankerplatz) */
{
  const { dual, zwei, rom, R, birne, lampen, uhr, tor } = SYSTEME;
  const neuZeichnen = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const hinweis = (t, falsch = true) => `<p class="ma-hinweis${falsch ? " falsch" : ""}">${t}</p>`;
  const STUFEN = [16, 8, 4, 2, 1];

  /* ---------- Der Leuchtturm von Röm ---------- */
  // Fünf Lampen zum Antippen. klick wird mit der Summe aufgerufen, wert(i) beschriftet die Lampe i.
  function turm(ort, klick) {
    ort.innerHTML = `<div class="ma-turm">${STUFEN.map((_, i) => `<div><button type="button" class="ma-lampe" aria-pressed="false" aria-label="${i + 1}. Lampe von links">${birne()}</button><b>?</b></div>`).join("")}</div>`;
    const B = [...ort.querySelectorAll(".ma-lampe")];
    const an = () => B.map(b => b.getAttribute("aria-pressed") == "true");
    const T = {
      an,
      summe: () => an().reduce((s, x, i) => s + x * STUFEN[i], 0),
      wert(i, text = STUFEN[i]) {
        B[i].nextElementSibling.textContent = text;
        B[i].nextElementSibling.classList.toggle("da", text != "?");
      },
      fest() {
        B.forEach(b => (b.disabled = true));
      },
    };
    B.forEach(
      (b, i) =>
        (b.onclick = () => {
          b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") != "true");
          klick(T.summe(), i);
        }),
    );
    return T;
  }

  ENTDECKEN.neu("lampen", (el, s, gut) => {
    // Eine bestimmte Zahl einstellen, danach kommt die Meldung, was angekommen ist
    const funke = (ziel, sprich, danach) => (ort, B) => {
      B.sag(...sprich);
      B.tipp(
        `Fang mit der größten Lampe an, die in die ${ziel} passt. Überlege dann, wie viel noch fehlt, und mach genauso weiter.`,
      );
      ort.innerHTML =
        '<div class="ma-zweit"><div class="ma-turmort"></div><button type="button" class="pr">Funken</button></div><div class="ma-echo" role="status"></div>';
      const echo = ort.querySelector(".ma-echo");
      const k = ort.querySelector(".pr");
      const T = turm(ort.querySelector(".ma-turmort"), () => {
        echo.innerHTML = "";
        neuZeichnen();
      });
      STUFEN.forEach((_, i) => T.wert(i));
      k.onclick = () => {
        const n = T.summe();
        if (n == ziel) {
          T.fest();
          k.disabled = true;
          echo.innerHTML = "";
          B.sag(...danach);
          B.weiter();
        } else {
          echo.innerHTML = hinweis(
            !n
              ? "Es leuchtet noch keine Lampe."
              : n < ziel
                ? `Angekommen ist die ${n}. Es fehlen noch ${ziel - n}.`
                : `Angekommen ist die ${n}. Das sind ${n - ziel} zu viel.`,
          );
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
            "Der Leuchtturm funkt Zahlen! Jede Lampe ist etwas anderes wert. Tippe sie an und finde heraus, wie viel.",
          );
          B.tipp("Schalte immer nur eine einzige Lampe ein. Dann zeigt die Tafel genau ihren Wert.");
          ort.innerHTML =
            '<div class="ma-zweit"><div class="ma-turmort"></div><p class="ma-schild"><span>Auf der Tafel steht</span><b>0</b></p></div><div class="ma-echo" role="status"></div>';
          const tafel = ort.querySelector(".ma-schild b");
          const echo = ort.querySelector(".ma-echo");
          const da = new Set();
          const T = turm(ort.querySelector(".ma-turmort"), n => {
            tafel.textContent = n;
            const allein = T.an().filter(Boolean).length == 1 ? T.an().indexOf(true) : -1;
            if (allein >= 0 && !da.has(allein)) {
              da.add(allein);
              T.wert(allein);
              echo.innerHTML = hinweis(
                da.size < 5
                  ? `Diese Lampe ist also ${STUFEN[allein]} wert. ${da.size == 1 ? "Und die anderen?" : `Noch ${5 - da.size}.`}`
                  : "Alle fünf gefunden!",
                false,
              );
              if (da.size == 5) B.weiter();
            } else if (allein < 0 && n && da.size < 5) {
              echo.innerHTML = hinweis(
                "Mehrere Lampen auf einmal: Die Tafel zählt sie zusammen. Was ist jede einzeln wert?",
              );
            }
            neuZeichnen();
          });
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            "16, 8, 4, 2, 1. Was ist das denn für eine Reihe? Ganz links wäre noch Platz für eine sechste Lampe.",
          );
          ort.innerHTML = `<div class="ma-bild">${lampen("11111")}</div><div class="ma-platz"></div>`;
          B.frage(
            {
              f: "Wie viel wäre die sechste Lampe ganz links wert?",
              a: 32,
              h: "Vergleiche jede Lampe mit der rechts daneben. Was fällt dir auf?",
              x: [
                [24, "Von der 8 zur 16 sind es 8 mehr. Aber von der 4 zur 8 sind es nur 4 mehr."],
                [18, "Es kommt nicht immer 2 dazu. Schau dir den Schritt von der 8 zur 16 an."],
              ],
              l: "Jede Lampe ist doppelt so viel wert wie die rechts daneben: 2 · 16 = 32.",
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter() },
          );
        },
        funke(
          13,
          ["alba", "Jetzt funken wir selbst. Schick die <b>13</b> los! Die Tafel ist diesmal aus."],
          ["alba-jubelt", "Angekommen: 13. Das sind 8 + 4 + 1."],
        ),
        funke(
          26,
          ["alba", "Gleich noch eine: Funke die <b>26</b>!"],
          ["alba-jubelt", "Angekommen: 26. Das sind 16 + 8 + 2."],
        ),
        (ort, B) => {
          B.sag(
            "ham",
            "Die größte Lampe ist die 16. Also ist 16 auch die größte Zahl, die der Turm funken kann!",
          );
          ort.innerHTML = '<div class="ma-platz"></div>';
          B.frage(
            {
              f: "Stimmt das? Welche ist die größte Zahl, die er mit fünf Lampen funken kann?",
              a: 31,
              h: "Was passiert, wenn alle fünf Lampen leuchten?",
              x: [
                [16, "So viel schafft die größte Lampe allein. Aber die anderen dürfen auch leuchten!"],
                [32, "Knapp daneben. Zähl noch einmal: 16 + 8 + 4 + 2 + 1"],
              ],
              l: "Alle an: 16 + 8 + 4 + 2 + 1 = 31.",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag("ham-ups", "31! Genau eins weniger als die nächste Lampe wert wäre.");
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag("deka-denkt", "Vielleicht gibt es für manche Zahlen ja zwei verschiedene Lichtzeichen?");
          ort.innerHTML = '<div class="ma-platz"></div>';
          B.frage(
            {
              f: "Auf wie viele Arten kann der Leuchtturm die 12 funken?",
              w: ["auf genau eine Art", "auf zwei verschiedene Arten", "gar nicht"],
              a: 0,
              h: "Lass die 8 einmal aus. Kommst du mit 4, 2 und 1 auf 12?",
              x: [
                [2, "Probier es mit der 8 und der 4."],
                [1, "Ohne die 8 schaffst du höchstens 4 + 2 + 1 = 7. Die 8 muss also an sein. Und dann?"],
              ],
              l: "Ohne die 8 kommt man höchstens auf 4 + 2 + 1 = 7. Also muss sie an sein, und dann fehlt nur noch die 4.",
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Für jede Zahl gibt es genau ein Lichtzeichen. Ich schreibe es so auf: <b>1</b> für an, <b>0</b> für aus. Und jetzt schau auf den Zettel aus der Kiste!",
          );
          ort.innerHTML = `<div class="ma-bild">${lampen("10110", { ziffern: true })}</div><div class="ma-platz"></div>`;
          B.frage(
            {
              f: "Welche Zahl stand auf dem Zettel?",
              a: 22,
              h: "Zähle zusammen, was die leuchtenden Lampen wert sind.",
              x: [[3, "So viele Lampen leuchten. Aber was sind sie zusammen wert?"]],
              l: "16 + 4 + 2 = 22",
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "22! Zahlen nur mit 0 und 1 zu schreiben, nennt man <b>Dualsystem</b>. Genau so rechnet jeder Computer.",
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Ham Sters Keksdosen ---------- */
  // viele Kekse so auf die Dosen verteilen, dass keine halb voll ist. fertig wird aufgerufen, wenn nichts übrig ist.
  function dosen(ort, viele, fertig) {
    const D = [32, ...STUFEN];
    ort.innerHTML = `<div class="ma-zweit"><div class="ma-dosen">${D.map(d => `<button type="button" aria-pressed="false" data-d="${d}" style="--h:${34 + 9 * Math.log2(d)}px"><i></i><b>${d}</b></button>`).join("")}</div><p class="ma-schild"><span>Noch übrig</span><b>${viele}</b></p></div><div class="ma-echo" role="status"></div>`;
    const B = [...ort.querySelectorAll("[data-d]")];
    const echo = ort.querySelector(".ma-echo");
    const voll = b => b.getAttribute("aria-pressed") == "true";
    B.forEach(
      b =>
        (b.onclick = () => {
          const rest = viele - B.reduce((s, k) => s + (voll(k) ? +k.dataset.d : 0), 0);
          const d = +b.dataset.d;
          echo.innerHTML = "";
          if (!voll(b) && d > rest) {
            echo.innerHTML = hinweis(
              `In diese Dose gehören ${d} Kekse. Es ${rest == 1 ? "ist nur noch 1" : `sind nur noch ${rest}`} übrig, sie würde nicht voll.`,
            );
            return neuZeichnen();
          }
          b.setAttribute("aria-pressed", !voll(b));
          const neu = voll(b) ? rest - d : rest + d;
          ort.querySelector(".ma-schild b").textContent = neu;
          if (neu && B.every(k => voll(k) || +k.dataset.d > neu))
            echo.innerHTML = hinweis(
              `${neu == 1 ? "Ein Keks bleibt" : `${neu} Kekse bleiben`} übrig, und keine Dose passt mehr. Mach eine Dose wieder leer und versuch es anders.`,
            );
          if (!neu) {
            B.forEach(k => (k.disabled = true));
            fertig();
          }
          neuZeichnen();
        }),
    );
  }

  ENTDECKEN.neu("dosen", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "45 Kekse! Und sechs Dosen. Jede muss <b>ganz voll</b> sein oder <b>ganz leer</b> bleiben, sonst klappert es. Welche nehme ich?",
          );
          B.tipp("Passt die große Dose? Dann füll sie zuerst. Schau danach, wie viele Kekse übrig sind.");
          dosen(ort, 45, () => {
            B.sag(
              "ham-jubelt",
              "Passt! 32 + 8 + 4 + 1 sind genau 45. Nichts klappert, kein Keks bleibt übrig.",
            );
            B.weiter();
          });
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Und wieder gilt: Voll ist <b>1</b>, leer ist <b>0</b>. So steht es auf dem Etikett.",
          );
          ort.innerHTML = `<div class="ma-bild"><table class="ma-tafel"><thead><tr>${[32, ...STUFEN].map(n => `<th scope="col">${n}</th>`).join("")}</tr></thead><tbody><tr>${[...dual(45)].map(c => `<td>${c}</td>`).join("")}</tr></tbody></table></div><div class="ma-platz"></div>`;
          B.frage(
            {
              f: `Die 45 ist im Dualsystem also ${zwei("101101")}. Mit welcher Dose fängst du am besten an?`,
              w: [
                "mit der größten, die noch voll wird",
                "mit der kleinsten, denn die wird immer voll",
                "Das ist egal, es geht jedes Mal auf.",
              ],
              a: 0,
              h: "Füll in Gedanken zuerst die Dosen 1, 2, 4 und 8. Wie viele Kekse bleiben dann übrig?",
              x: [
                [1, "Nach 1, 2, 4, 8 und 16 bleiben 14 Kekse übrig, und keine Dose passt."],
                [2, "Probier es aus: Fängst du klein an, bleiben 14 Kekse übrig."],
              ],
              l: "Von groß nach klein geht es immer auf, weil die kleinen Dosen zusammen jeden Rest schaffen.",
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            "Heute sind es nur <b>22</b> Kekse. Ich hatte zwischendurch Hunger. Packst du sie ein?",
          );
          B.tipp("Die 32er-Dose bleibt leer. Welche ist die größte, die mit 22 Keksen voll wird?");
          dosen(ort, 22, () => {
            B.sag("ham-jubelt", `16 + 4 + 2, also ${zwei("10110")}. Das ist ja die Zahl vom Zettel!`);
            B.weiter();
          });
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Jetzt ohne Dosen, nur mit Papier und Stift: 50 Kekse, und du schreibst das Etikett.",
          );
          ort.innerHTML = '<div class="ma-platz"></div>';
          const erste = w => w.replace(/^0+/, "");
          B.frage(
            {
              f: "Wie schreibt man die 50 im Dualsystem?",
              art: "tasten",
              tasten: ["0", "1"],
              a: "110010",
              gleich: w => erste(w) == "110010",
              h: "Die 32 passt in die 50, dann bleiben 18. Welche Stufenzahl passt in die 18? Schreib für jede Dose eine 1 oder eine 0, auch für die leeren.",
              x: [
                ["111", "Die leeren Dosen gehören auch aufs Etikett, mit einer 0."],
                ["1101", "Achte auf die leeren Dosen: 8, 4 und 1 bleiben leer. Für jede kommt eine 0."],
              ],
              l: `50 = 32 + 16 + 2, also ${zwei("110010")}.`,
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "deka-jubelt",
                  "32 und 16 und 2, die anderen bleiben leer. So wird aus jeder Zahl eine Dualzahl: immer die <b>größte Stufenzahl</b> nehmen, die noch passt.",
                );
              },
            },
          );
        },
      ],
      gut,
    ),
  );

  /* ---------- Das Hafentor ---------- */
  ENTDECKEN.neu("hafentor", (el, s, gut) => {
    // Links ein Bild, rechts die Aufgabe
    const neben = (ort, bild) => {
      ort.innerHTML = `<div class="ma-neben">${bild}<div class="ma-platz"></div></div>`;
      return ort.querySelector(".ma-platz");
    };
    const schilder = [
      ["L", 50],
      ["C", 100],
      ["D", 500],
      ["M", 1000],
    ]
      .map(([z, n]) => `<span><b class="ma-roem">${z}</b><i>${n}</i></span>`)
      .join("");

    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "ham",
            "Auf dieser Uhr stehen auch lauter Buchstaben. Aber hier weiß ich, welche Zahl gemeint ist!",
          );
          B.frage(
            {
              f: "Wie schreiben die Römer die 4 und die 6?",
              w: [`${R("IV")} und ${R("VI")}`, `${R("VI")} und ${R("IV")}`, `${R("IIII")} und ${R("VI")}`],
              a: 0,
              h: "Wo steht auf jeder Uhr die 4, wo die 6? Lies dort nach.",
              l: `Die 4 steht rechts unten: ${R("IV")}. Die 6 steht ganz unten: ${R("VI")}.`,
            },
            { platz: neben(ort, uhr()), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "ham-denkt",
            `${R("IV")} und ${R("VI")}: zweimal dieselben Zeichen. Und trotzdem zwei verschiedene Zahlen?`,
          );
          B.frage(
            {
              f: "Woran liegt das?",
              w: [
                `Links vom ${R("V")} wird das ${R("I")} abgezogen, rechts davon dazugezählt.`,
                `Das ${R("V")} ist einmal 3 und einmal 5 wert.`,
                `Das ${R("I")} ist einmal 1 und einmal 2 wert.`,
              ],
              a: 0,
              h: `${R("V")} ist 5 und ${R("I")} ist 1. Was musst du rechnen, damit 4 herauskommt? Und 6?`,
              l: "5 − 1 = 4 und 5 + 1 = 6. Ein Zeichen ist immer gleich viel wert, aber es kommt darauf an, auf welcher Seite es steht.",
            },
            { platz: neben(ort, uhr()), danach: () => B.weiter("Und nach 12?") },
          );
        },
        (ort, B) => {
          B.sag("deka", "Die Uhr hört bei 12 auf. Du weißt aber schon genug, um weiterzuschreiben.");
          B.frage(
            {
              f: "Wie schreiben die Römer wohl die 14?",
              art: "tasten",
              tasten: ["I", "V", "X"],
              a: "XIV",
              h: "Setz die 14 aus 10 und 4 zusammen. Beides steht auf der Uhr.",
              x: [
                ["XIIII", `Die 4 heißt auf der Uhr nicht ${R("IIII")}. Schau noch einmal nach.`],
                ["IVX", "Zuerst kommt die größere Zahl, also die 10."],
                ["XVI", "Das wäre 10 + 5 + 1, also 16."],
              ],
              l: `10 und 4: ${R("X")} und ${R("IV")}, also ${R("XIV")}.`,
            },
            { platz: neben(ort, uhr()), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "alba",
            "An vier Häusern am Hafen stehen beide Schreibweisen nebeneinander. Das hilft uns weiter!",
          );
          ort.innerHTML = `<div class="ma-hausschilder">${schilder}</div><div class="ma-platz"></div>`;
          B.frage(
            {
              f: "Was bedeuten diese drei?",
              art: "zahlen",
              felder: [
                [R("LX"), 60],
                [R("XL"), 40],
                [R("CX"), 110],
              ],
              h: `${R("X")} ist 10 und ${R("L")} ist 50. Steht das kleinere Zeichen rechts, zählst du dazu. Steht es links, ziehst du ab.`,
              l: `${R("LX")} = 50 + 10, ${R("XL")} = 50 − 10, ${R("CX")} = 100 + 10.`,
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter("Jetzt das Tor!") },
          );
        },
        (ort, B) => {
          const s = "MDCCLXIV";
          B.sag("alba", "Da ist sie, die Inschrift! Lies sie in kleinen Stücken, dann ist es ganz einfach.");
          ort.innerHTML = `<div class="ma-torreihe">${tor(s)}<div class="ma-hausschilder klein">${schilder}</div></div><div class="ma-platz ma-stuecke"></div>`;
          const platz = ort.querySelector(".ma-platz");
          B.frage(
            {
              f: "Was sind die vier Stücke wert?",
              art: "zahlen",
              felder: [
                [R("M"), 1000],
                [R("DCC"), 700],
                [R("LX"), 60],
                [R("IV"), 4],
              ],
              h: "Auf den vier Schildern steht, was die Zeichen wert sind. Gleiche Zeichen nebeneinander zählst du zusammen.",
              l: `${R("DCC")} = 500 + 100 + 100 und ${R("LX")} = 50 + 10.`,
            },
            {
              platz,
              danach() {
                B.frage(
                  {
                    f: "1000, 700, 60 und 4: In welchem Jahr wurde das Tor gebaut?",
                    a: 1764,
                    h: "Zähle die vier Stücke zusammen.",
                    l: "1000 + 700 + 60 + 4 = 1764",
                  },
                  {
                    platz,
                    danach() {
                      B.sag(
                        "alba-jubelt",
                        "1764! Da war Mozart gerade acht Jahre alt. An alten Häusern findest du solche Jahreszahlen heute noch.",
                      );
                    },
                  },
                );
              },
            },
          );
        },
      ],
      gut,
    );
  });

  /* ---------- Drei Händler, eine Rechnung ---------- */
  ENTDECKEN.neu("haendler", (el, s, gut) =>
    ENTDECKEN.buehne(
      el,
      [
        (ort, B) => {
          B.sag(
            "alba",
            "27 Körbe Fisch und 15 Körbe Brot: Drei Händler rechnen zusammen, jeder in seiner Schreibweise. Fang mit deiner an!",
          );
          ort.innerHTML = '<div class="ma-platz"></div>';
          B.frage(
            {
              f: "27 + 15 = ?",
              a: 42,
              h: "Rechne zuerst 27 + 3, dann fehlen noch 12.",
              x: [[32, "7 + 5 sind 12. Hast du den Zehner mitgenommen?"]],
              l: "7 + 5 = 12, schreib 2 und merke 1. 2 + 1 + 1 = 4.",
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "ham",
            `Der erste rechnet <b>${R("XXVII")} + ${R("XV")}</b>. Er wirft einfach alle Zeichen auf einen Haufen und sortiert sie!`,
          );
          ort.innerHTML = `<p class="ma-haufen">${[..."XXXVVII"].map(c => R(c)).join("")}</p><div class="ma-platz"></div>`;
          B.frage(
            {
              f: "Tausche um, bis es richtig geschrieben ist. Was kommt heraus?",
              art: "tasten",
              tasten: ["I", "V", "X", "L"],
              a: "XLII",
              h: `Zwei ${R("V")} sind zusammen ein ${R("X")}. Wie viele ${R("X")} hast du dann? Vier nebeneinander sind verboten.`,
              x: [
                ["XXXVVII", `Zwei ${R("V")} nebeneinander gibt es nicht. Mach ein ${R("X")} daraus.`],
                ["XXXXII", `Vier ${R("X")} nebeneinander sind zu viele. Wie schreibt man die 40?`],
              ],
              l: `${R("VV")} ist ${R("X")}. Aus ${R("XXXX")} wird ${R("XL")}, und ${R("II")} bleibt: ${R("XLII")} = 42.`,
            },
            {
              platz: ort.querySelector(".ma-platz"),
              danach() {
                B.sag(
                  "ham-jubelt",
                  "42, genau wie bei dir! Zusammenzählen geht römisch sogar ganz ohne Kopfrechnen.",
                );
                B.weiter();
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Der zweite kennt nur 0 und 1. Bei ihm ist eine Stelle schon voll, wenn zwei zusammenkommen.",
          );
          ort.innerHTML = '<div class="ma-platz"></div>';
          const platz = ort.querySelector(".ma-platz");
          B.frage(
            {
              f: `Was ergibt <b>${zwei("1")} + ${zwei("1")}</b> im Dualsystem?`,
              art: "tasten",
              tasten: ["0", "1"],
              a: "10",
              h: "Das sind zwei. Wie schreibt man die Zwei als Dualzahl?",
              x: [["11", "Das wäre schon die Drei: 2 + 1."]],
              l: `Zwei schreibt man ${zwei("10")}: eine Zwei, kein Einer. Also schreibt er 0 und merkt sich 1.`,
            },
            {
              platz,
              danach() {
                B.sag(
                  "deka",
                  "Also schreibt er 0 und merkt sich 1, genau wie du beim Zehner. So sieht seine Rechnung aus:",
                );
                ort.insertAdjacentHTML(
                  "afterbegin",
                  `<pre class="ma-dualplus" aria-label="11011 plus 1111 ist 101010">  1 1 0 1 1\n+   1 1 1 1\n<i></i>1 0 1 0 1 0</pre>`,
                );
                B.frage(
                  {
                    f: `Und welche Zahl ist ${zwei("101010")}?`,
                    a: 42,
                    h: "Von links nach rechts sind die Stellen 32, 16, 8, 4, 2 und 1 wert.",
                    l: "32 + 8 + 2 = 42",
                  },
                  { platz, danach: () => B.weiter() },
                );
              },
            },
          );
        },
        (ort, B) => {
          B.sag(
            "alba-denkt",
            "Dreimal 42, alle drei haben recht. Jetzt bestellt jemand 15 solche Körbe mit je 27 Brötchen: <b>27 · 15</b>, schriftlich.",
          );
          ort.innerHTML = '<div class="ma-platz"></div>';
          B.frage(
            {
              f: "Welcher Händler bekommt jetzt ein großes Problem?",
              w: ["der mit den römischen Zahlen", "der mit den Dualzahlen", "der mit dem Zehnersystem"],
              a: 0,
              h: "Beim schriftlichen Rechnen stehen Einer unter Einern und Zehner unter Zehnern. Bei wem gibt es gar keine festen Stellen?",
              x: [
                [
                  1,
                  "Seine Zahlen sind lang, aber jede Ziffer hat ihre feste Stelle. Da klappt es wie bei dir.",
                ],
              ],
              l: `In ${R("XXVII")} stehen keine Einer und Zehner an festen Plätzen. Untereinander zu rechnen klappt damit nicht.`,
            },
            { platz: ort.querySelector(".ma-platz"), danach: () => B.weiter() },
          );
        },
        (ort, B) => {
          B.sag(
            "deka",
            "Zehnersystem und Dualsystem sind <b>Stellenwertsysteme</b>: Der Platz einer Ziffer entscheidet, was sie wert ist. Leere Plätze füllt die <b>0</b>.",
          );
          ort.innerHTML = `<table class="ma-tabelle ma-drei"><thead><tr><th scope="col">Zehnersystem</th><th scope="col">Dualsystem</th><th scope="col">römisch</th></tr></thead><tbody><tr><td>42</td><td>${zwei(dual(42))}</td><td>${R(rom(42))}</td></tr><tr><td>105</td><td>${zwei(dual(105))}</td><td>${R(rom(105))}</td></tr><tr><td>1000</td><td>${zwei(dual(1000))}</td><td>${R(rom(1000))}</td></tr></tbody></table><p class="ma-ef">Die Römer hatten keine Null. Wie man mit ihr rechnet, hat erst vor etwa 1400 Jahren der Inder Brahmagupta aufgeschrieben.</p>`;
        },
      ],
      gut,
    ),
  );
}

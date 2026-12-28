/* Nüsse verstecken: Eine Zahl auf dem Zahlenstrahl finden. Acht Runden, je Runde bis zu drei Nüsse.
   STUFEN: [Name, Klasse, linkes Ende, rechtes Ende, Funktion für die nächste Zahl [Wert, Anzeige], Anzeige
   der Striche] */
SPIELE.neu({
  id: "nuss",
  fach: "m",
  titel: "Nüsse vergraben",
  stufe: "Klasse 5 bis 9",

  start(S) {
    const { z, aus } = ZUFALL;
    const { de, bruch, ggt } = ANTWORT;
    const RUNDEN = 8;
    const B = (m, n) => (m < 0 ? "−" : "") + bruch(Math.abs(m), n);

    const kurz = () => {
      let m, n;
      do {
        n = aus([2, 3, 4, 5, 6, 8, 10]);
        m = z(1, 2 * n - 1);
      } while (ggt(m, n) > 1 || m == n);
      return [m, n];
    };

    const STUFEN = [
      [
        "0 bis 1000",
        "Klasse 5",
        0,
        1000,
        () => {
          const x = z(4, 96) * 10;
          return [x, de(x)];
        },
        x => de(x),
      ],
      [
        "−100 bis 100",
        "Klasse 5",
        -100,
        100,
        () => {
          let x;
          do x = z(-19, 19) * 5;
          while (!x);
          return [x, de(x)];
        },
        x => de(x),
      ],
      [
        "Dezimalzahlen",
        "Klasse 6",
        0,
        1,
        () => {
          const x = aus([
            z(3, 97) / 100,
            z(3, 97) / 100,
            z(1, 9) / 10,
            z(1, 9) / 100,
            aus([0.125, 0.375, 0.625, 0.875]),
          ]);
          return [x, de(x)];
        },
        x => de(x),
      ],
      [
        "Brüche",
        "Klasse 6",
        0,
        2,
        () => {
          const [m, n] = kurz();
          return [m / n, B(m, n)];
        },
        x => de(x),
      ],
      [
        "Plus und minus gemischt",
        "Klasse 7",
        -2,
        2,
        () => {
          const p = Math.random() < 0.65 ? -1 : 1;
          if (Math.random() < 0.5) {
            const [m, n] = kurz();
            return [(p * m) / n, B(p * m, n)];
          }
          let x;
          do x = z(2, 19);
          while (x % 10 == 0);
          return [(p * x) / 10, de((p * x) / 10)];
        },
        x => de(x),
      ],
      [
        "Wurzeln",
        "Klasse 9",
        0,
        10,
        () => {
          let n;
          do n = z(2, 97);
          while (Math.sqrt(n) % 1 == 0);
          return [Math.sqrt(n), "√" + n];
        },
        x => de(x),
      ],
    ];

    let stufe = 0;
    let n = 0;
    let summe = 0;
    let L = [];
    let hilfe = false;
    const tier = '<img src="bilder/spiele/hoernchen.svg" alt="" class="hoernchen">';

    function anfang() {
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/nuss.svg" alt="">`,
        `<h2 tabindex="-1">Wo hat das Eichhörnchen seine Nüsse vergraben?</h2><p>Du kennst nur die Zahl. Schieb das Eichhörnchen auf dem Zahlenstrahl an die richtige Stelle und lass es graben. Je genauer du triffst, desto mehr Nüsse findet es.</p>
  ${SPIELE.wahl(
    "stufe",
    "Welcher Zahlenstrahl?",
    STUFEN.map((s, i) => [i, s[0], s[1]]),
    stufe,
  )}<p class="knoepfe"><button type="button" class="los">Los geht’s</button></p>`,
        "#ffe6a8",
      );
      S.$(".los").onclick = () => {
        stufe = +S.gewaehlt("stufe");
        n = 0;
        summe = 0;
        L = [];
        runde();
      };
    }

    function runde() {
      const [name, , von, bis, neu, zeig] = STUFEN[stufe];
      const D = bis - von;
      let q;
      do q = neu();
      while (L.some(x => Math.abs(x - q[0]) / D < 0.04));
      L.push(q[0]);
      hilfe = false;
      S.stand(
        `<span>Nuss ${n + 1} von ${RUNDEN}</span><span aria-label="${summe} Nüsse">${SPIELE.reihe("nuss", 1, 1)} ${summe}</span>`,
      );
      const strich = (i, t, k = "") => `<span class="strich ${k}" style="left:${i}%"><b>${t}</b></span>`;
      S.brett(
        `<p class="nummer"><b>Vergraben bei</b></p><p class="riesenzahl">${q[1]}</p><p class="schieb">Schieb das Eichhörnchen an die richtige Stelle.</p><p class="knoepfe"><button type="button" class="hilfe">Hilfe</button></p><p class="tipp" role="status"></p>`,
        `<div class="wiese" style="--p:.5"><div class="linie">${strich(0, zeig(von), "gross")}${strich(100, zeig(bis), "gross")}<div class="zwischen">${Array.from({ length: 9 }, (_, i) => strich((i + 1) * 10, zeig(Math.round((von + (D * (i + 1)) / 10) * 1e6) / 1e6), von < 0 && i == 4 ? "mitte" : "")).join("")}</div>
  <div class="ort"><i class="zeiger"></i>${tier}</div><input type="range" min="0" max="200" value="100" aria-label="Stelle auf dem Zahlenstrahl zwischen ${de(von)} und ${de(bis)}"></div></div><div class="unten"><p class="meldung" role="status"></p><button type="button" class="weiter">Hier graben</button></div>`,
        "#ffe6a8",
        "buehne",
      );
      const W = S.$(".wiese");
      const R = S.$("input");
      const K = S.$(".weiter");
      const lage = () => {
        const p = R.value / 200;
        W.style.setProperty("--p", p);
        W.classList.toggle("rechtsrum", p > 0.5);
      };
      R.oninput = lage;
      lage();
      R.focus({ preventScroll: true });
      R.onkeydown = e => {
        if (e.key == "Enter") {
          e.preventDefault();
          K.click();
        }
      };
      S.$(".hilfe").onclick = () => {
        if (hilfe) return;
        hilfe = true;
        W.classList.add("striche");
        const m = (von + bis) / 2;
        S.$(".tipp").innerHTML =
          stufe == 5
            ? `Zwischen welchen Quadratzahlen liegt ${q[1].slice(1)}?`
            : `Die Striche teilen die Strecke in zehn gleiche Teile. In der Mitte liegt ${de(m)}.`;
        S.$(".hilfe").disabled = true;
        R.focus({ preventScroll: true });
      };
      K.onclick = () => {
        const wert = von + (D * R.value) / 200;
        const ab = (Math.abs(wert - q[0]) / D) * 100;
        const P = ab <= 2 ? 3 : ab <= 5 ? 2 : ab <= 10 ? 1 : 0;
        const ziel = (q[0] - von) / D;
        summe += P;
        R.disabled = true;
        S.$(".hilfe").hidden = true;
        W.classList.add("striche", "zahlen", "fertig");
        W.style.setProperty("--z", ziel);
        S.$(".linie").insertAdjacentHTML(
          "beforeend",
          `<i class="loch"></i><i class="fund"></i><span class="fundwort${ziel > 0.85 ? " rechts-aus" : ziel < 0.15 ? " links-aus" : ""}">${q[1]}</span>`,
        );
        const st = stufe < 2 ? 1 : 2;
        const g = de(wert, st);
        S.$(".meldung").className = "meldung " + (P ? "gut" : "falsch");
        S.$(".meldung").innerHTML =
          `${SPIELE.reihe("nuss", P, 3)} <b>${["Hier war leider nichts.", "Gefunden, aber nicht ganz getroffen.", "Knapp daneben, gut gemacht!", "Genau getroffen!"][P]}</b> ${P == 3 ? "" : `Du hast bei ${g} gegraben${stufe == 5 ? `, ${q[1]} ist ungefähr ${de(q[0], 2)}` : ""}.`}`;
        S.stand(
          `<span>Nuss ${n + 1} von ${RUNDEN}</span><span aria-label="${summe} Nüsse">${SPIELE.reihe("nuss", 1, 1)} ${summe}</span>`,
        );
        K.textContent = n + 1 < RUNDEN ? "Nächste Nuss" : "Zum Ergebnis";
        K.onclick = () => {
          n++;
          if (n < RUNDEN) {
            runde();
          } else {
            schluss();
          }
        };
        K.focus({ preventScroll: true });
      };
    }

    function schluss() {
      const m = RUNDEN * 3;
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/nuss.svg" alt="">`,
        `<h2 tabindex="-1">${summe >= 20 ? "Der Winter kann kommen!" : summe >= 12 ? "Ein guter Vorrat!" : "Da ist noch Platz im Vorrat."}</h2><p class="gross-text">Du hast <b>${summe} von ${m} Nüssen</b> gefunden.</p>
  <p>${summe >= 20 && stufe < 5 ? `Trau dich an den nächsten Zahlenstrahl: ${STUFEN[stufe + 1][0]}.` : "Tipp: Such zuerst die Mitte der Strecke. Dann weißt du, in welcher Hälfte die Zahl liegt."}</p><p class="knoepfe"><button type="button" class="los">Noch einmal</button>${stufe < 5 ? '<button type="button" class="hell mehr">Nächster Zahlenstrahl</button>' : ""}<button type="button" class="hell aus">Auswahl</button></p>`,
        "#ffe6a8",
      );
      const neu = () => {
        n = 0;
        summe = 0;
        L = [];
        runde();
      };
      S.$(".los").onclick = neu;
      S.$(".aus").onclick = anfang;
      if (S.$(".mehr")) {
        S.$(".mehr").onclick = () => {
          stufe++;
          neu();
        };
      }
      S.$("h2").focus({ preventScroll: true });
    }

    anfang();
  },
});

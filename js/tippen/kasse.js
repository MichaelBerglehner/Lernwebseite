/* Tippspiel „Kasse“ für Modul 1.3: Zu jeder Bestellung gehört ein Preis oder eine Nummer. Eintippen, Enter, der
   Nächste bitte. Es benutzt den Rahmen aus level.js (Schild, Werte, Tastatur, Sterne).

   {art: "tippen", form: "kasse", kasse: "eingang", runden: ["Waffel mit Kirschen|2,50", …]}
   vor dem Strich steht, was man sieht, dahinter, was man tippt
   kasse   Ort: "kasse" (Beträge werden zusammengezählt), "eingang" oder "lager"

   Die Schlange wächst etwa so schnell, wie man selbst tippt. Verlieren kann man nicht. */
{
  const T = TIPPEN;
  const ORTE = {
    kasse: { name: "Kasse", eins: "Bestellung", viele: "Bestellungen", summe: true },
    eingang: { name: "Eingang", eins: "Familie", viele: "Familien" },
    lager: { name: "Lager", eins: "Kiste", viele: "Kisten" },
  };
  const euro = n => n.toLocaleString("de-DE", { minimumFractionDigits: 2 }) + "\u00a0€";
  const LEUTE = 10;
  const mensch =
    '<svg viewBox="0 0 24 40" aria-hidden="true"><circle cx="12" cy="8" r="7"/><path d="M1 38V27q0-10 11-10t11 10v11z"/></svg>';

  T.form("kasse", {
    bau(L) {
      L.ort = ORTE[L.s.kasse || "kasse"];
      L.liste = L.s.runden.map(r => r.split("|"));
      L.umfang = L.liste.reduce((n, [, t]) => n + t.length + 1, 0);
      L.gezaehlt = 0;
      L.i = 0;
      L.n = 0;
      L.schlange = 3;
      L.lang = 3;
      L.geld = 0;
      L.el.querySelector(".tb-buehne").innerHTML =
        `<div class="ka"><div class="ka-bon"><p>${L.ort.name}</p><ol></ol>${L.ort.summe ? `<p class="ka-summe">Summe <b>${euro(0)}</b></p>` : ""}</div><div class="ka-feld"><p class="ka-was"></p><p class="ka-text"></p></div><div class="ka-reihe"><div></div><p role="status"></p></div></div>`;
      L.q = s => L.el.querySelector(s);
      T.nuesse(L, [0.25, 0.5, 0.75, 1]);
      zeig(L);
      leute(L);
    },

    los(L) {
      let alt = performance.now();
      let warte = 5;
      const lauf = jetzt => {
        if (L.lage != "lauf") return;
        const dt = Math.min(0.1, (jetzt - alt) / 1000);
        alt = jetzt;
        // Erst wenn getippt wird, kommen neue Leute dazu
        if (L.zuletzt) warte -= dt;
        if (warte <= 0) {
          const eigen = L.i ? L.zeit / 1000 / L.i : 6;
          warte = Math.max(1.6, eigen * (0.8 + Math.random() * 0.5));
          if (L.schlange < LEUTE && L.i + L.schlange < L.liste.length) {
            L.schlange++;
            L.lang = Math.max(L.lang, L.schlange);
            leute(L);
          }
        }
        L.lauf = requestAnimationFrame(lauf);
      };
      L.lauf = requestAnimationFrame(lauf);
    },

    taste(L, k) {
      if (k == "Backspace") return;
      T.uhr(L);
      const t = L.liste[L.i][1];
      const soll = t[L.n] || "\n";
      const feld = L.q(".ka-text");
      if (k != soll) {
        L.tast.druck(k, false);
        T.falsch(L, soll, k, t[L.n + 1], t[L.n - 1]);
        feld.classList.remove("nein");
        feld.getBoundingClientRect();
        feld.classList.add("nein");
        return;
      }
      L.gezaehlt++;
      L.tast.druck(k, true);
      T.richtig(L, k);
      if (L.n < t.length) {
        feld.children[L.n].className = "ok";
        L.n++;
        feld.children[L.n].classList.add("da");
        return T.zeige(L, t[L.n] || "\n");
      }
      const [was, wert] = L.liste[L.i];
      if (L.ort.summe) {
        L.geld += parseFloat(wert.replace(",", "."));
        L.q(".ka-summe b").textContent = euro(L.geld);
      }
      L.q(".ka-bon ol").insertAdjacentHTML(
        "afterbegin",
        `<li><span>${T.klar(was)}</span><b>${T.klar(wert)}</b></li>`,
      );
      L.i++;
      L.n = 0;
      L.schlange = Math.max(0, L.schlange - 1);
      T.spur(L, L.i / L.liste.length);
      if (L.i == L.liste.length) {
        return T.ende(L, {
          spiel: true,
          zeile: `${L.ort.summe ? `Einnahmen: <b>${euro(L.geld)}</b>. ` : ""}${L.i} ${L.ort.viele} geschafft, die Schlange war höchstens ${L.lang} lang.`,
        });
      }
      if (!L.schlange) L.schlange = 1;
      zeig(L);
      leute(L);
    },
    halt: L => cancelAnimationFrame(L.lauf),
  });

  function zeig(L) {
    const [was, t] = L.liste[L.i];
    L.q(".ka-was").textContent = was;
    L.q(".ka-text").className = "ka-text" + (t.length > 7 ? " lang" : "");
    L.q(".ka-text").innerHTML =
      [...t].map((c, i) => `<i${i ? "" : ' class="da"'}>${T.klar(c)}</i>`).join("") +
      '<i class="ka-enter">↵</i>';
    T.zeige(L, t[0]);
  }
  function leute(L) {
    L.q(".ka-reihe div").innerHTML = mensch.repeat(L.schlange);
    L.q(".ka-reihe p").textContent =
      `Noch ${L.liste.length - L.i} ${L.liste.length - L.i == 1 ? L.ort.eins : L.ort.viele}`;
  }
}

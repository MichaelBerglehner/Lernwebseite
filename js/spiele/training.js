/* 10-Minuten-Training: 10 Aufgaben mit Zufallszahlen (aus aufgaben.js). Für jede gelöste Aufgabe klettert das
   Eichhörnchen eine Stufe höher.
   Beim ersten Fehler gibt es einen Tipp, beim zweiten den Lösungsweg. Nicht gelöste Aufgaben kommen am Ende
   mit anderen Zahlen noch einmal. */
SPIELE.neu({
  id: "training",
  fach: "m",
  titel: "10-Minuten-Training",
  stufe: "Klasse 5 bis 10",

  start(S) {
    const { passt, mitEinheit } = ANTWORT;
    const MINUTEN = 10;
    const STUFEN = 10;
    let klasse = "";
    let wieder = [];
    let vorher = null;
    let Q = [];
    let n = 0;
    let geloest = 0;
    let sofort = 0;
    let uebe = new Map();
    let ende = 0;
    let weiter = false;
    let takt = 0;
    const tier = t =>
      `<g class="tier"><g transform="${t}"><image href="bilder/spiele/hoernchen.svg" x="0" y="-28" width="256" height="134"/></g></g>`;
    const nuss = (x, y, k) =>
      `<g class="nuss" transform="translate(${x} ${y}) scale(${k})"><path d="M-17-4Q-18 22 0 30Q18 22 17-4Z" fill="#d98b2b"/><path d="M-22-4Q-20-22 0-22Q20-22 22-4Q0 5-22-4Z" fill="#7a4a22"/><path d="M0-22q0-9 7-13" fill="none"/><path d="M-8 4q0 9 5 15" stroke="#f7c777" fill="none"/></g>`;

    // Baumkrone: erst alle Kreise mit Rand, dann ohne Rand darüber, so entsteht ein gemeinsamer Umriss
    const KREISE = [
      [40, 30, 96],
      [170, 0, 110],
      [310, 40, 92],
      [410, 104, 74],
      [262, 132, 66],
      [112, 150, 70],
      [14, 168, 62],
      [448, 30, 80],
    ];

    const laub =
      KREISE.map(
        ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7c548" stroke-width="7"/>`,
      ).join("") +
      KREISE.map(
        ([x, y, r], i) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${["#f9cf5c", "#f7c548"][i % 2]}" stroke="none"/>`,
      ).join("");

    const blatt = (x, y, w, k, f) =>
      `<path transform="translate(${x} ${y}) rotate(${w}) scale(${k})" d="M0-19L4.500-9 10-13 8.500-3 17-6 13 3 15.500 6.500 4 9.500 1.500 9 1.500 19H-1.500L-1.500 9-4 9.500-15.500 6.500-13 3-17-6-8.500-3-10-13-4.500-9Z" fill="${f}" stroke-width="2"/>`.replace(
        /\.500/g,
        ".5",
      );

    const blaetter = [
      [70, 96, -20, 1.1, "#d8432b"],
      [128, 176, 25, 0.9, "#e8702a"],
      [26, 190, 60, 0.9, "#d8432b"],
      [350, 96, 15, 1.1, "#e8702a"],
      [404, 140, -35, 1, "#d8432b"],
      [318, 164, 50, 0.85, "#d8432b"],
      [96, 556, 70, 0.8, "#d8432b"],
      [352, 590, -30, 0.9, "#e8702a"],
      [36, 604, 10, 0.75, "#e8702a"],
    ]
      .map(b => blatt(...b))
      .join("");

    const hoehe = i => 446 - 29.6 * i; // Höhe der Nase auf Stufe i

    // Hochkant klettert es am Stamm nach oben, auf dem Handy läuft es auf einem Ast nach rechts
    const BAUM = `<svg class="hoch" viewBox="0 0 440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g stroke="#111" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
<path d="M-60 560Q120 470 260 520T500 490V640H-60Z" fill="#a9d977" stroke="none"/>${laub}<path d="M-60 594Q200 570 500 598V660H-60Z" fill="#7dbb3f"/>
<path d="M148 604Q166 470 164 300Q162 120 172-20H238V520Q240 566 264 604Q240 594 224 611Q206 597 190 611Q172 596 148 604Z" fill="#7a4f33"/><path d="M166 272Q96 256 58 208M166 392Q124 384 98 352" fill="none" stroke-width="22"/><path d="M174 272Q96 256 58 208M174 392Q124 384 98 352" fill="none" stroke="#7a4f33" stroke-width="15"/>
<path d="M178 570Q184 520 180 480M226 560Q220 520 224 470M180 400Q184 350 180 310M226 300Q229 250 225 210M182 190Q185 140 181 100" fill="none" stroke="#5b3a29" stroke-width="4"/>${blaetter}
<path d="M236 92Q284 74 324 82" fill="none" stroke-width="14"/><path d="M234 92Q284 74 324 82" fill="none" stroke="#7a4f33" stroke-width="8"/>${nuss(294, 114, 1)}
<g class="zahlen">${Array.from({ length: STUFEN }, (_, i) => `<g data-s="${i + 1}"><circle cx="203" cy="${hoehe(i + 1)}" r="13.5" fill="#fff4d6" stroke-width="3"/><text x="203" y="${hoehe(i + 1) + 5.8}">${i + 1}</text></g>`).join("")}</g>${tier("translate(302 438) rotate(90) scale(.64)")}</g></svg>
<svg class="quer" viewBox="0 0 390 96" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g stroke="#111" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="M-400 78Q0 70 200 76T800 72V130H-400Z" fill="#7a4f33"/>
<g class="zahlen">${Array.from({ length: STUFEN }, (_, i) => `<g data-s="${i + 1}"><circle cx="${146 + i * 22}" cy="86" r="8" fill="#fff4d6" stroke-width="1.6"/><text x="${146 + i * 22}" y="89.6">${i + 1}</text></g>`).join("")}</g>${nuss(368, 50, 0.62)}${tier("translate(128 76) scale(-.46 .46) translate(0 -100)")}</g></svg>`;

    const brett = rechts => {
      const alt = S.$(".rechts");
      if (alt && S.$(".hoch")) {
        alt.innerHTML = rechts;
        alt.scrollTop = 0;
      } else {
        S.brett(BAUM, rechts, "#cfeefc");
      }
      klettern();
    };

    function klettern() {
      S.haupt.firstElementChild.style.setProperty("--n", geloest);
      S.$$(".zahlen g").forEach(g => g.classList.toggle("da", +g.dataset.s <= geloest));
      S.haupt.firstElementChild.classList.toggle("oben-an", geloest >= STUFEN);
    }

    function anfang() {
      clearInterval(takt);
      S.stand("");
      geloest = 0;
      const k = (x, n) => `<button type="button" data-k="${x}" aria-label="Klasse ${n}">${n}</button>`;
      brett(`<h2 tabindex="-1">Hilf dem Eichhörnchen nach oben!</h2><p>Für jede richtige Antwort klettert es eine Stufe höher. Oben wartet eine Nuss.</p>
  <p class="frage-klein"><b>In welche Klasse gehst du?</b></p><div class="klassenwahl"><b>Klasse</b>${k("5", 5) + k("6", 6) + k("7", 7)}<b>Zweig I</b>${k("8-i", 8) + k("9-i", 9) + k("10-i", 10)}<b>Zweig II / III</b>${k("8-ii", 8) + k("9-ii", 9) + k("10-ii", 10)}</div>
  <p class="klein">Die Aufgaben kommen aus dem Stoff, den du aus den Jahren davor schon kennst. Du brauchst keinen Taschenrechner, aber Papier und Stift.</p>`);
      S.$$("[data-k]").forEach(b => {
        const z = b.dataset.k.split("-")[1];
        if (z) {
          b.setAttribute("aria-label", `Klasse ${b.textContent}, Zweig ${z == "i" ? "I" : "II oder III"}`);
        }
        b.onclick = () => {
          if (klasse != b.dataset.k) {
            wieder = [];
            vorher = null;
          }
          klasse = b.dataset.k;
          runde();
        };
      });
    }

    function runde() {
      Q = ZUFALL.runde(klasse, wieder, STUFEN);
      n = 0;
      geloest = 0;
      sofort = 0;
      uebe = new Map();
      weiter = false;
      ende = Date.now() + MINUTEN * 6e4;
      clearInterval(takt);
      takt = setInterval(uhr, 2000);
      uhr();
      aufgabe();
    }

    function uhr() {
      const m = Math.max(0, Math.ceil((ende - Date.now()) / 6e4));
      S.stand(`<span>Klasse ${parseInt(klasse)}</span><span>${m ? `noch ${m} min` : "Zeit ist um"}</span>`);
    }

    function aufgabe() {
      const q = Q[n];
      const zwei = typeof q.a == "string" && q.a.includes(";");
      const bruch = typeof q.a == "string" && /^!?-?\d+\/\d+$/.test(q.a);
      let versuch = 0;
      let fertig = false;
      brett(`<p class="nummer"><b>${n < STUFEN ? `Aufgabe ${n + 1} von ${STUFEN}` : "Noch eine Chance"}</b><span>${q.thema}</span></p><p class="frage" id="frage" tabindex="-1">${q.f.replace(/(\d+)-mal/g, "$1\u2011mal")}</p>
  ${
    q.w
      ? `<div class="wahl" role="group" aria-labelledby="frage">${q.w.map((t, i) => `<button type="button" data-w="${i}">${t}</button>`).join("")}</div>`
      : `<form autocomplete="off">${zwei ? `<label>x = <input type="text" aria-label="erste Lösung"></label><label>oder x = <input type="text" aria-label="zweite Lösung"></label>` : `<label><input type="text" aria-labelledby="frage"${q.e ? ` aria-describedby="einheit"` : ""}>${q.e ? `<span id="einheit">${q.e}</span>` : ""}</label>`}<button>Prüfen</button></form>${bruch ? '<p class="klein">Einen Bruch schreibst du so: 3/4</p>' : ""}`
  }
  <div class="meldung" role="status"></div>${q.w ? "" : SPIELE.tasten(/^term:/.test(q.a) ? "term" : "zahl")}<p class="knoepfe"><button type="button" class="hilfe">Tipp</button><button type="button" class="weiter" hidden>Weiter</button></p>`);
      const M = S.$(".meldung");
      const W = S.$(".weiter");
      const H = S.$(".hilfe");
      const F = S.$("form");
      const E = S.$$("input");
      const tipp = () => {
        H.textContent = "Lösung zeigen";
        H.dataset.l = 1;
      };
      const zu = () => {
        fertig = true;
        H.hidden = true;
        W.hidden = false;
        E.forEach(e => (e.disabled = true));
        F?.querySelector("button").setAttribute("hidden", "");
        S.$(".tasten")?.remove();
        S.$$("[data-w]").forEach(b => (b.disabled = true));
        W.focus({ preventScroll: true });
      };
      const gut = () => {
        if (!versuch && !H.dataset.l && n < STUFEN) {
          sofort++;
        } else {
          uebe.set(q.id, q);
        }
        geloest++;
        klettern();
        E.forEach(e => e.classList.add("ja"));
        M.className = "meldung gut";
        M.innerHTML = `<b>${ZUFALL.aus(["Richtig!", "Stimmt!", "Genau!", "Sehr gut!"])}</b>${versuch ? ` ${q.l}` : ""}`;
        zu();
      };
      const loesung = () => {
        uebe.set(q.id, q);
        if (n < STUFEN) Q.push(ZUFALL.neu(q.id, klasse));
        M.className = "meldung";
        M.innerHTML = `<b>Lösung: ${q.w ? q.w[q.a] : mitEinheit(q.a, q.e)}</b><br>${q.l}${n < STUFEN ? '<br><span class="klein">So eine Aufgabe bekommst du am Ende noch einmal.</span>' : ""}`;
        S.$(`[data-w="${q.a}"]`)?.classList.add("ja");
        zu();
      };
      const falsch = m => {
        versuch++;
        if (versuch > 1) return loesung();
        M.className = "meldung falsch";
        M.innerHTML = `<b>${m || "Noch nicht richtig."}</b> <span>Tipp: ${q.h}</span>`;
        tipp();
      };
      H.onclick = () => {
        if (H.dataset.l) return loesung();
        M.className = "meldung";
        M.innerHTML = `<b>Tipp:</b> ${q.h}`;
        tipp();
        E[0]?.focus({ preventScroll: true });
      };
      F?.addEventListener("submit", e => {
        e.preventDefault();
        if (fertig) return;
        const leer = E.find(x => !x.value.trim());
        if (leer) {
          M.className = "meldung";
          M.textContent = zwei ? "Trage beide Lösungen ein." : "Schreib zuerst eine Antwort hinein.";
          return leer.focus();
        }
        const r = passt(E.map(x => x.value).join(" ; "), q.a);
        if (r.ok) return gut();
        if (r.m) {
          M.className = "meldung falsch";
          M.innerHTML = `<b>${r.m}</b>`;
          E[0].focus();
          return;
        }
        falsch();
        if (!fertig) {
          E[0].focus();
          E[0].select();
        }
      });
      S.$$("[data-w]").forEach(
        b =>
          (b.onclick = () => {
            if (fertig) return;
            if (+b.dataset.w == q.a) return gut();
            b.classList.add("nein");
            b.disabled = true;
            falsch("Das stimmt nicht.");
          }),
      );
      W.onclick = () => {
        n++;
        if (n >= Q.length) return schluss();
        if (Date.now() > ende && !weiter) return pause();
        aufgabe();
      };
      SPIELE.tastenAn(S.haupt);
      (E[0] || S.$(".frage")).focus({ preventScroll: true });
    }

    function pause() {
      brett(
        `<h2 tabindex="-1">Die ${MINUTEN} Minuten sind um.</h2><p>Du hast ${geloest} von ${STUFEN} Stufen geschafft. ${geloest < STUFEN ? "Du kannst jetzt aufhören oder in Ruhe weiterklettern." : ""}</p><p class="knoepfe"><button type="button" class="weiter">Weiterklettern</button><button type="button" class="hell">Zur Auswertung</button></p>`,
      );
      S.$(".weiter").onclick = () => {
        weiter = true;
        aufgabe();
      };
      S.$(".hell").onclick = schluss;
      S.$(".weiter").focus({ preventScroll: true });
    }

    function schluss() {
      clearInterval(takt);
      const L = [...uebe.values()];
      const jahr = s => s.match(/#(\d+)/)[1];
      wieder = L.map(q => q.id);
      brett(`<h2 tabindex="-1">${geloest >= STUFEN ? "Geschafft! Das Eichhörnchen hat seine Nuss." : geloest > 6 ? "Fast oben!" : "Ein gutes Stück geschafft!"}</h2>
  <p class="gross-text"><b>${sofort} von ${STUFEN}</b> Aufgaben hast du gleich beim ersten Versuch gelöst.${vorher != null ? ` In der Runde davor waren es ${vorher}.` : ""}</p>
  ${
    L.length
      ? `<p>Das übst du am besten noch einmal. Mit einem Klick kommst du zum Thema:</p><p class="ziele">${L.slice(
          0,
          6,
        )
          .map(q => `<a class="hell" href="${q.seite}">${q.thema} <small>Klasse ${jahr(q.seite)}</small></a>`)
          .join("")}</p><p class="klein">In der nächsten Runde kommen diese Aufgaben mit neuen Zahlen wieder dran.</p>`
      : "<p>Du hast alles auf Anhieb gewusst. Stark!</p>"
  }
  <p class="knoepfe"><button type="button" class="weiter">Neue Runde</button><button type="button" class="hell" data-a>Andere Klasse</button></p>`);
      vorher = sofort;
      S.stand(`<span>Klasse ${parseInt(klasse)}</span>`);
      S.$(".weiter").onclick = runde;
      S.$("[data-a]").onclick = anfang;
      S.$("h2").focus({ preventScroll: true });
    }

    anfang();
    return () => clearInterval(takt);
  },
});

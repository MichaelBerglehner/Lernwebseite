/* Binär-Blitz: abwechselnd eine Zahl mit Lampen einstellen und eine Zahl von den Lampen ablesen. Zehn
   Aufgaben, dazu läuft die Uhr mit. */
SPIELE.neu({
  id: "binaer",
  fach: "i",
  titel: "Binär-Blitz",
  stufe: "Klasse 7 bis 10",

  start(S) {
    const { z } = ZUFALL;
    const RUNDEN = 10;

    const STUFEN = [
      ["4 Lampen", "0 bis 15", 4, true],
      ["6 Lampen", "0 bis 63", 6, true],
      ["8 Lampen", "ein ganzes Byte", 8, true],
      ["Profi", "ohne Stellenwerte", 8, false],
    ];

    let stufe = 0;
    let n = 0;
    let sofort = 0;
    let T0 = 0;
    let takt = 0;
    let letzte = -1;
    let beste = {};

    const zeit = ms => {
      const s = Math.round(ms / 1000);
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    };

    const stand = () =>
      S.stand(
        `<span>Aufgabe ${Math.min(n + 1, RUNDEN)} von ${RUNDEN}</span><span>${zeit(Date.now() - T0)}</span>`,
      );

    const summe = (x, k) =>
      Array.from({ length: k }, (_, i) => 2 ** (k - 1 - i))
        .filter(w => x & w)
        .join(" + ") || "0";

    const KOPF = `<svg class="robokopf" viewBox="0 0 220 130" aria-hidden="true"><g stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M110 30V12"/><circle class="antenne" cx="110" cy="11" r="8" fill="#e8483b"/><rect x="18" y="58" width="16" height="34" rx="5" fill="#8b969b"/><rect x="186" y="58" width="16" height="34" rx="5" fill="#8b969b"/><rect x="34" y="30" width="152" height="92" rx="20" fill="#c3ccd1"/><rect x="50" y="46" width="120" height="58" rx="12" fill="#22343c"/><g class="augen" fill="#7fe3ff"><circle cx="84" cy="70" r="10"/><circle cx="136" cy="70" r="10"/></g><path class="mund" d="M94 92H126" fill="none" stroke="#7fe3ff" stroke-width="5"/></g></svg>`;

    function anfang() {
      clearInterval(takt);
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/binaer.svg" alt="">`,
        `<h2 tabindex="-1">Sprichst du Roboterisch?</h2><p>Der Roboter kennt nur an und aus. Stell Zahlen mit seinen Lampen ein und lies ab, was er dir zeigt. Jede Lampe hat ihren Stellenwert: 1, 2, 4, 8 und so weiter.</p>
  ${SPIELE.wahl(
    "stufe",
    "Wie viele Lampen?",
    STUFEN.map((s, i) => [i, s[0], s[1]]),
    stufe,
  )}<p class="knoepfe"><button type="button" class="los">Los geht’s</button></p>`,
        "#c9f0e4",
      );
      S.$(".los").onclick = () => {
        stufe = +S.gewaehlt("stufe");
        neu();
      };
    }

    function neu() {
      n = 0;
      sofort = 0;
      T0 = Date.now();
      clearInterval(takt);
      takt = setInterval(stand, 500);
      runde();
    }

    function runde() {
      const [, , k, werte] = STUFEN[stufe];
      const stellen = n % 2 == 0;
      let x;
      do x = z(n < 2 ? 1 : Math.floor(2 ** k / 8) + 1, 2 ** k - 1);
      while (x == letzte);
      letzte = x;
      let an = stellen ? 0 : x;
      let versuch = 0;
      let hilfe = false;
      stand();
      S.brett(
        stellen
          ? `<p class="nummer"><b>Einstellen</b></p><p class="riesenzahl">${x}</p><p class="schieb">Schalte die Lampen so, dass sie diese Zahl zeigen.</p><p class="knoepfe"><button type="button" class="hilfe">Hilfe</button></p><p class="tipp" role="status"></p>`
          : `<p class="nummer"><b>Ablesen</b></p><h2 tabindex="-1">Welche Zahl zeigen die Lampen?</h2><form autocomplete="off"><label><input type="text" inputmode="numeric" aria-label="Zahl"></label><button>Prüfen</button></form>${SPIELE.tasten("ziffern")}<p class="knoepfe"><button type="button" class="hilfe">Hilfe</button></p><p class="tipp" role="status"></p>`,
        `<div class="bildfeld robo">${KOPF}<div class="lampen" style="--k:${k}">${Array.from(
          { length: k },
          (_, i) => {
            const w = 2 ** (k - 1 - i);
            return `<button type="button" data-w="${w}" aria-pressed="false" aria-label="Lampe mit dem Stellenwert ${w}"${stellen ? "" : " disabled"}><i></i><b>0</b><span${werte ? "" : " hidden"}>${w}</span></button>`;
          },
        ).join("")}</div></div><div class="unten"><p class="meldung" role="status"></p><button type="button" class="weiter"${stellen ? "" : " hidden"}>Fertig</button></div>`,
        "#c9f0e4",
        "buehne",
      );
      const K = S.$(".weiter");
      const M = S.$(".meldung");
      const L = S.$$("[data-w]");
      const zeig = () =>
        L.forEach(b => {
          const e = !!(an & b.dataset.w);
          b.setAttribute("aria-pressed", e);
          b.querySelector("b").textContent = e ? 1 : 0;
        });
      zeig();
      const plus = () => S.$$(".robo span").forEach(e => (e.hidden = false));
      L.forEach(
        b =>
          (b.onclick = () => {
            an ^= b.dataset.w;
            zeig();
          }),
      );
      S.$(".hilfe").onclick = () => {
        hilfe = true;
        plus();
        S.$(".hilfe").disabled = true;
        S.$(".tipp").textContent = stellen
          ? `Beginne links: Passt der größte Stellenwert in ${x}? Dann Lampe an und abziehen. Mach mit dem Rest genauso weiter.`
          : "Zähl die Stellenwerte aller hellen Lampen zusammen.";
      };
      const fertig = ok => {
        an = x;
        zeig();
        plus();
        L.forEach(b => (b.disabled = true));
        S.$(".hilfe").hidden = true;
        S.$(".tipp").textContent = "";
        S.$(".robo").classList.add(ok ? "froh" : "okay");
        if (ok && !versuch && !hilfe) sofort++;
        M.className = "meldung " + (ok ? "gut" : "");
        M.innerHTML = `<b>${ok ? ZUFALL.aus(["Richtig!", "Piep, stimmt!", "Genau!"]) : "So ist es richtig:"}</b> ${x} = ${summe(x, k)}`;
        K.hidden = false;
        K.textContent = n + 1 < RUNDEN ? "Weiter" : "Zum Ergebnis";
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
      const falsch = t => {
        versuch++;
        if (versuch > 1) return fertig(false);
        M.className = "meldung falsch";
        M.innerHTML = t;
      };
      if (stellen) {
        K.onclick = () =>
          an == x
            ? fertig(true)
            : falsch(
                `<b>Noch nicht.</b> Deine Lampen zeigen ${an}. Es ${an < x ? `fehlen ${x - an}` : `sind ${an - x} zu viel`}.`,
              );
        L[0].focus({ preventScroll: true });
      } else {
        const E = S.$("form input");
        SPIELE.tastenAn(S.haupt);
        E.focus({ preventScroll: true });
        S.$("form").onsubmit = e => {
          e.preventDefault();
          const t = E.value.trim();
          if (!t) return E.focus();
          if (!/^\d+$/.test(t)) {
            M.className = "meldung falsch";
            M.innerHTML = "<b>Schreib eine ganze Zahl.</b>";
            return E.focus();
          }
          if (+t == x) {
            E.disabled = true;
            S.$("form button").hidden = true;
            S.$(".tasten")?.remove();
            return fertig(true);
          }
          falsch(
            `<b>Noch nicht richtig.</b> Tipp: Rechne ${summe(x, k).split(" + ").slice(0, 2).join(" + ")}${summe(x, k).split(" + ").length > 2 ? " und so weiter" : ""}.`,
          );
          if (versuch > 1) {
            E.disabled = true;
            S.$("form button").hidden = true;
            S.$(".tasten")?.remove();
          } else {
            E.focus();
            E.select();
          }
        };
      }
    }

    function schluss() {
      clearInterval(takt);
      const t = Date.now() - T0;
      const alt = beste[stufe];
      const neuBest = sofort >= 8 && (!alt || t < alt);
      if (neuBest) beste[stufe] = t;
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/binaer.svg" alt="">`,
        `<h2 tabindex="-1">${sofort >= 9 ? "Perfektes Roboterisch!" : sofort >= 6 ? "Gut verstanden!" : "Der Roboter übt gern weiter mit dir."}</h2><p class="gross-text"><b>${sofort} von ${RUNDEN}</b> gleich beim ersten Versuch, in <b>${zeit(t)}</b> Minuten.</p>
  <p>${neuBest && alt ? `Neue Bestzeit! Vorher waren es ${zeit(alt)}.` : neuBest ? "Das ist deine Bestzeit für heute. Schaffst du es schneller?" : sofort < 8 ? "Eine Bestzeit zählt ab acht richtigen Aufgaben. Genau geht vor schnell." : `Deine Bestzeit heute: ${zeit(alt)}.`}</p><p class="knoepfe"><button type="button" class="los">Noch einmal</button>${stufe < 3 ? '<button type="button" class="hell mehr">Eine Stufe schwerer</button>' : ""}<button type="button" class="hell aus">Auswahl</button></p>`,
        "#c9f0e4",
      );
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
    return () => clearInterval(takt);
  },
});

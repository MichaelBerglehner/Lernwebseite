/* Tipptest: Vorlage abschreiben wie im Leistungsnachweis und Fehler zeigen.

   TIPPTEST.schreiben(el, o, fertig)   Schreibfeld mit Vorlage, Restzeit und Anschlägen
     o.text        Vorlage. Fehlt sie, liegt sie auf Papier.
     o.minuten     Zeit ab dem ersten Anschlag, 0 heißt ohne Zeit
     o.korrektur   false: Rücktaste, Entf und Klicken in den Text sind gesperrt
     fertig({text, sekunden, anschlaege, weg})   weg = so oft wurde das Fenster verlassen
   TIPPTEST.markiert(R)   Abschrift mit markierten Fehlern als HTML, R kommt aus BEWERTEN.pruefe

   Als Schritt in den Inhalten: {art: "probetest", level, titel, text, minuten}. */
const TIPPTEST = (() => {
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const uhr = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function schreiben(el, o, fertig) {
    const papier = !o.text;
    const vorlage = papier ? "" : BEWERTEN.tippbar(o.text);
    el.innerHTML = `<div class="tt${papier ? " papier" : ""}"><div class="tt-leiste"><p><b data-t="zeit">${o.minuten ? uhr(o.minuten * 60) : "0:00"}</b><span>${o.minuten ? "Restzeit" : "Zeit"}</span></p><p><b data-t="an">0</b><span>Anschläge</span></p><p class="tt-hinweis" role="status">${papier ? "Schreib die Vorlage vom Blatt ab." : ""} Die Zeit läuft ab deinem ersten Anschlag.</p><button type="button" class="tt-fertig">Fertig</button></div><div class="tt-feld">${papier ? "" : `<div class="tt-vorlage" tabindex="-1">${esc(vorlage)}</div>`}<textarea aria-label="Hier tippen" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" data-gramm="false"></textarea></div></div>`;
    const q = s => el.querySelector(s);
    const feld = q("textarea");
    const blatt = q(".tt-vorlage");
    let t0 = 0;
    let takt = 0;
    let weg = 0;
    let aus = false;
    const zeit = () => (t0 ? (performance.now() - t0) / 1000 : 0);
    const ende = () => {
      if (aus) return;
      aus = true;
      clearInterval(takt);
      removeEventListener("blur", raus);
      feld.readOnly = true;
      const s = o.minuten ? Math.min(zeit(), o.minuten * 60) : zeit();
      fertig({ text: feld.value, sekunden: Math.round(s), anschlaege: BEWERTEN.anschlaege(feld.value), weg });
    };
    const raus = () => {
      if (t0 && el.isConnected) weg++;
    };
    const tick = () => {
      if (!el.isConnected) return clearInterval(takt);
      const s = zeit();
      const rest = o.minuten * 60 - s;
      q("[data-t=zeit]").textContent = uhr(o.minuten ? Math.max(0, Math.ceil(rest)) : s);
      el.firstElementChild.classList.toggle("knapp", !!o.minuten && rest < 30);
      if (o.minuten && rest <= 0) ende();
    };
    feld.addEventListener("input", () => {
      if (!t0 && feld.value) {
        t0 = performance.now();
        takt = setInterval(tick, 250);
        q(".tt-hinweis").textContent = "";
      }
      q("[data-t=an]").textContent = BEWERTEN.anschlaege(feld.value);
      if (blatt) blatt.scrollTop = feld.scrollTop;
    });
    feld.addEventListener("scroll", () => blatt && (blatt.scrollTop = feld.scrollTop));
    // Einfügen gilt nicht, sonst wäre es kein Tipptest
    ["paste", "drop", "dragover"].forEach(t => feld.addEventListener(t, e => e.preventDefault()));
    blatt?.addEventListener("copy", e => e.preventDefault());
    blatt?.addEventListener("dragstart", e => e.preventDefault());
    if (o.korrektur === false) {
      const hinten = () => feld.setSelectionRange(feld.value.length, feld.value.length);
      feld.addEventListener("beforeinput", e => {
        if (/^(delete|history)/.test(e.inputType)) {
          e.preventDefault();
          q(".tt-hinweis").textContent = "Verbessern ist hier nicht erlaubt. Tippe einfach weiter.";
        }
      });
      ["keydown", "mouseup", "focus"].forEach(t => feld.addEventListener(t, () => setTimeout(hinten)));
    }
    let sicher = -Infinity;
    q(".tt-fertig").onclick = e => {
      // Erst beim zweiten Klick abgeben, damit niemand aus Versehen fertig ist
      if (performance.now() - sicher < 6000) return ende();
      sicher = performance.now();
      e.target.textContent = "Wirklich fertig?";
      setTimeout(() => {
        if (!aus) e.target.textContent = "Fertig";
      }, 6000);
    };
    addEventListener("blur", raus);
    return { feld, los: () => feld.focus({ preventScroll: true }) };
  }

  // Abschrift mit Fehlern: Falsches ist rot, darüber steht, wie es heißen muss
  function markiert(R, { knopf = false } = {}) {
    const z = nr => {
      const f = R.fehler[nr - 1];
      return knopf
        ? `<button type="button" class="tt-nr" data-nr="${nr}" aria-pressed="${!!f.zaehlt}">${nr}</button>`
        : f.zaehlt
          ? `<sup>${nr}</sup>`
          : "";
    };
    return (
      R.teile
        .map(t => {
          const luft = t.luft
            ? `<span class="tt-f abstand">${/fehlt/.test(R.fehler[t.luft - 1].text) ? "↵" : "␣"}${z(t.luft)}</span>`
            : "";
          const vor = /\n/.test(t.vor) ? "<br>" : " ";
          if (t.art == "ok") return vor + luft + esc(t.ist);
          const nr = z(t.nr);
          if (t.art == "fehlt") return ` <span class="tt-f fehlt">${esc(t.soll)}${nr}</span>`;
          if (t.art == "zuviel") return `${vor}${luft}<span class="tt-f mehr">${esc(t.ist)}${nr}</span>`;
          return `${vor}${luft}<span class="tt-f">${esc(t.ist)}<i>${esc(t.soll)}</i>${nr}</span>`;
        })
        .join("")
        .trim() + (R.rest ? ` <span class="tt-rest">${esc(R.rest)}</span>` : "")
    );
  }

  const liste = R =>
    R.fehler.length
      ? `<ol class="tt-liste">${R.fehler.map(f => `<li class="${f.zaehlt ? "" : "nicht"}">${f.art == "wort" ? `<b>${esc(f.ist)}</b> statt <b>${esc(f.soll.replace(/!$/, ""))}</b>` : esc(f.text)}<small>${f.grund}</small></li>`).join("")}</ol>`
      : "<p>Kein einziger Fehler!</p>";

  /* ---------- Probetest als Schritt ---------- */
  if (typeof STUNDE != "undefined") {
    const STUFEN = [2, 5, 9]; // höchstens so viele Fehler für drei, zwei und einen Stern
    STUNDE.neu("probetest", {
      name: s => "Level " + s.level.split("-")[1],
      folie: "tippen",
      pruefbar: true,
      html: () => '<div class="tt-ort"></div>',
      aktiv(el, s, h, gut) {
        const ort = el.querySelector(".tt-ort");
        const alle = BEWERTEN.anschlaege(BEWERTEN.tippbar(s.text));
        const anfang = () => {
          const alt = TIPPSTAND.level(s.level);
          ort.innerHTML = `<div class="tt-start"><h3>${s.minuten} Minuten, ${alle} Anschläge</h3><ul><li>Links steht die Vorlage, rechts tippst du.</li><li>Absätze machst du mit Enter, sonst läuft die Zeile von allein um.</li><li>Fehler darfst du mit der Rücktaste verbessern.</li><li>Bist du früher fertig, lies den Text noch einmal durch.</li></ul><p class="tb-messlatte">${STUFEN.map((f, i) => `<span>${TIPPEN.STERN.repeat(3 - i)} bis ${f} Fehler</span>`).join("")}</p>${alt?.sterne ? `<p class="tb-alt">Dein Bestes: ${TIPPEN.reihe(alt.sterne, alt.blitz)}</p>` : ""}<p><button type="button" class="los">Test starten</button></p></div>`;
          ort.querySelector(".los").onclick = () => {
            schreiben(ort, { text: s.text, minuten: s.minuten }, ergebnis).los();
          };
        };
        const ergebnis = E => {
          const R = BEWERTEN.pruefe(s.text, E.text);
          const teil = R.anschlaege / R.alle;
          const t = E.sekunden > 5 ? Math.round(R.anschlaege / (E.sekunden / 60)) : 0;
          const n = teil < 0.6 ? 0 : STUFEN.filter(f => R.anzahl <= f).length;
          const g = Math.max(0, Math.round(100 * (1 - R.anzahl / Math.max(1, R.teile.length))));
          const blitz = t >= s.ziel && n > 1;
          if (n) {
            TIPPSTAND.setze(s.level, { sterne: n, tempo: t, genau: g, blitz });
            gut();
          }
          ort.innerHTML = `<div class="tt-aus"><div class="tt-kopf">${TIPPEN.reihe(n, blitz)}<p><b>${R.anzahl}</b> Fehler</p><p><b>${R.anschlaege}</b> von ${R.alle} Anschlägen</p><p><b>${t}</b> pro Minute</p><button type="button" class="hell nochmal">Noch einmal</button></div>${n ? "" : `<p class="tt-mut">${teil < 0.6 ? "Du hast noch nicht genug Text für einen Stern. Schreib mindestens zwei Drittel ab." : `Bis ${STUFEN[2]} Fehler gibt es einen Stern. Tippe langsamer und lies am Ende noch einmal nach.`}</p>`}<div class="tt-zwei"><div class="tt-text">${markiert(R) || "Du hast nichts getippt."}</div><div>${liste(R)}</div></div></div>`;
          ort.querySelector(".nochmal").onclick = anfang;
        };
        if (TIPPSTAND.level(s.level)?.sterne) gut();
        anfang();
      },
    });
  }

  return { schreiben, markiert, liste, esc, uhr };
})();

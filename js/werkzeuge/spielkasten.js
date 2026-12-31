/* Bausteine für die Spiele in den Modulen 1.4, 1.6, 1.9, 2.4.1, 2.4.2, 2.4.6, 2.6.1, 2.8.4 und 2.8.5: Fortschrittspunkte,
   Meldung, Weiter-Knopf, Sterne.
   Aussehen: css/spielkasten.css

   SPIELKASTEN("w14", "eulen", {
     titel    Name des Spiels
     tipps    (d) => [...]  Tipps: Texte oder Funktionen (el) => Text. Muss nicht sein.
     bau      (el, d, gut, k)  zeichnet das Spiel in das Element el. d sind die daten aus dem Schritt. gut() meldet,
              dass alles gelöst ist. k enthält die Bausteine:
                k.fuss(n, text)       Fußzeile mit n Punkten und einer Meldung, kommt ans Ende von el.innerHTML
                k.melde(text, art)    Meldung ändern. art: "ja", "nein" oder leer
                k.stand(n)            n Punkte sind geschafft
                k.weiter(text, f)     Knopf rechts unten. Nach dem Klick verschwindet er, und f() macht weiter.
                k.warte(ms, f)        f() nach einer kurzen Pause, aber nur, wenn man noch auf der Seite ist
                k.sterne(quote)       ein bis drei Sterne, quote ist der Anteil der Treffer beim ersten Versuch
   })
   In den Inhalten heißt der Schritt { art: "spiel", name: "eulen", daten: {...} }. */
const SPIELKASTEN = (klasse, name, o) => {
  const ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const passt = () => dispatchEvent(new Event("resize"));
  const punkte = (n, da) =>
    `<span class="sp-stand" role="img" aria-label="${da} von ${n} geschafft">${Array.from({ length: n }, (_, i) => `<i class="${i < da ? "ja" : ""}"></i>`).join("")}</span>`;

  // Zwei Module auf derselben Seite dürfen sich nicht gegenseitig ein Spiel überschreiben
  if (WERKZEUGE[name])
    console.error(`Das Spiel „${name}“ (${klasse}) gibt es schon. Bitte einen anderen Namen nehmen.`);

  WERKZEUGE[name] = {
    ...o,
    klasse: "spk " + klasse,
    bau(el, d, gut) {
      let da = false;
      let anzahl = 0;
      const k = {
        fuss(n, t = "") {
          anzahl = n;
          return `<div class="sp-fuss">${n ? punkte(n, 0) : ""}<p class="satz" role="status">${t}</p></div>`;
        },
        melde(t, art = "") {
          const m = el.querySelector(".satz");
          m.className = "satz " + art;
          m.innerHTML = t;
          passt();
        },
        stand(n) {
          el.querySelector(".sp-stand").outerHTML = punkte(anzahl, n);
        },
        weiter(t, f) {
          el.querySelector(".sp-fuss .weiter")?.remove();
          const b = document.createElement("button");
          b.type = "button";
          b.className = "weiter";
          b.textContent = t;
          b.onclick = () => {
            b.remove();
            f();
            // Auf dem Handy beginnt die nächste Runde sonst weiter oben, außerhalb des Bildschirms
            if (el.getBoundingClientRect().top < 0)
              el.scrollIntoView({ block: "start", behavior: ruhig() ? "auto" : "smooth" });
          };
          el.querySelector(".sp-fuss").append(b);
          passt();
          b.focus({ preventScroll: true });
        },
        warte: (ms, f) => setTimeout(() => el.isConnected && f(), ruhig() ? Math.min(ms, 60) : ms),
        sterne(quote) {
          const n = quote >= 0.9 ? 3 : quote >= 0.65 ? 2 : 1;
          return `<span class="sp-sterne" role="img" aria-label="${n} von 3 Sternen">${"★".repeat(n)}<i>${"★".repeat(3 - n)}</i></span>`;
        },
        misch: a => STUNDE.misch(a),
        ruhig,
        passt,
      };
      o.bau(
        el,
        d || {},
        () => {
          if (da) return;
          da = true;
          gut?.();
          passt();
        },
        k,
      );
    },
  };
};

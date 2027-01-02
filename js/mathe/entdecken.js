/* Entdecken: Ein Problem ohne Erklärung, das ein Kind selbst löst. Erst vermuten, dann ausprobieren.

   Schritt in den Inhalten: { art: "entdecken", was: "kipp", titel, info, ... }
   ENTDECKEN.neu("kipp", (el, s, gut) => ...) meldet so eine Werkstatt an. Die Werkstätten für „Natürliche Zahlen“
   stehen in entdecken-5-nat.js.

   ENTDECKEN.buehne(el, phasen, gut) gibt allen denselben Rahmen: oben spricht jemand aus der Crew, darunter ist Platz
   zum Probieren. Jede Phase ist eine Funktion (ort, B):
     B.sag("deka", "Text")      Sprechblase
     B.weiter("Weiter")         Knopf für die nächste Phase zeigen
     B.frage({...})             eine Aufgabe wie in training.js stellen, danach kommt der Knopf von selbst
     B.tipp("Text")             steht hinter dem Hilfe-Knopf, solange diese Phase läuft. B.frage nimmt dafür h.
   In der letzten Phase gilt die Seite als gelöst.

   „kette“ stellt feste Aufgaben nacheinander:
     { art: "entdecken", was: "kette", wer: "ham", sagt: "…", kette: [Aufgabe, ...], ende: ["alba", "…"], schluss: "HTML" }
     Aufgabe wie in training.js. dann: ["deka", "…"] ändert danach die Sprechblase. */
const ENTDECKEN = (() => {
  const { fest } = MZ;
  const F = "bilder/mathe/figuren/";
  const WERK = {};
  const neu = (name, bau) => {
    WERK[name] = bau;
  };
  const passt = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an

  function buehne(el, phasen, gut) {
    el.innerHTML = `<div class="ma-sprech"><img src="${F}deka.svg" alt=""><p aria-live="polite"></p></div><div class="ma-ort"></div><div class="ma-unten"><p class="ma-punkte" aria-hidden="true">${phasen.map(() => "<i></i>").join("")}</p></div>`;
    const ort = el.querySelector(".ma-ort");
    const unten = el.querySelector(".ma-unten");
    let n = -1;
    let tipp = "";
    el.tipp = () => tipp || "Hier bist du fertig. Der Pfeil bringt dich weiter.";

    const B = {
      sag(wer, text) {
        el.querySelector(".ma-sprech img").src = `${F}${wer}.svg`;
        el.querySelector(".ma-sprech p").innerHTML = fest(text);
        passt();
      },
      tipp(text) {
        tipp = text;
      },
      weiter(text = "Weiter") {
        unten.querySelector("button")?.remove();
        unten.insertAdjacentHTML("beforeend", `<button type="button" class="ma-weiter">${text}</button>`);
        const k = unten.querySelector("button");
        k.onclick = geh;
        k.focus({ preventScroll: true });
        passt();
      },
      // t ist eine Aufgabe wie in training.js. gut und schlecht: Sätze für die Sprechblase danach
      frage(t, { platz = ort, danach } = {}) {
        const f = TRAINING.FELDER[t.art || (t.w ? "wahl" : "zahl")];
        tipp = t.h;
        platz.innerHTML = `${t.f ? `<p class="ma-ef">${fest(t.f, 20)}</p>` : ""}<div class="ma-antwort">${f.html(t)}</div><div class="ma-echo" role="status"></div>`;
        const q = platz.querySelector(".ma-antwort");
        const echo = platz.querySelector(".ma-echo");
        let zu = false;
        let v = 0;
        f.an(q, t, (ok, w) => {
          if (zu) return;
          if (ok == null) {
            echo.innerHTML = w ? `<p class="ma-hinweis">${fest(w)}</p>` : "";
            return passt();
          }
          const x = (t.x || []).find(([a]) =>
            typeof a == "function" ? a(w) : a == (Array.isArray(w) ? w.join() : w),
          );
          if (!ok && ++v < (t.versuche || 3)) {
            f.zeig(q, t, w);
            echo.innerHTML = `<p class="ma-hinweis falsch">${fest(x ? (typeof x[1] == "function" ? x[1](w) : x[1]) : (f.tipp?.(q, w) ?? t.h))}</p>`;
            return passt();
          }
          zu = true;
          f.loese(q, t);
          tipp = "";
          q.querySelectorAll("input, button").forEach(b => (b.disabled = true));
          echo.innerHTML =
            ok || t.l == "" ? "" : `<p class="ma-hinweis">${fest(t.l || "So ist es richtig.")}</p>`;
          danach?.(ok, w);
          passt();
        });
        const i = q.kaestchen?.[0] || q.querySelector("input");
        if (i && matchMedia("(hover:hover)").matches && el.closest(".folie:not([hidden])"))
          i.focus({ preventScroll: true });
        passt();
      },
    };

    function geh() {
      n++;
      unten.querySelector("button")?.remove();
      unten
        .querySelectorAll(".ma-punkte i")
        .forEach((p, i) => (p.className = i < n ? "an" : i == n ? "da" : ""));
      ort.innerHTML = "";
      tipp = "";
      el.closest(".folie")?.querySelector(".hilfe")?.zurueck?.(); // ein offener Tipp gehört zur alten Phase
      phasen[n](ort, B);
      if (n == phasen.length - 1) gut();
      passt();
    }
    geh();
    return B;
  }

  neu("kette", (el, s, gut) =>
    buehne(
      el,
      [
        ...s.kette.map((t, i) => (ort, B) => {
          const [wer, text] = t.sagt || (i ? [] : [s.wer, s.sagt]);
          if (wer) B.sag(wer, text);
          ort.innerHTML = `${t.b ? `<div class="ma-bild">${t.b}</div>` : ""}<div class="ma-platz"></div>`;
          B.frage(t, {
            platz: ort.querySelector(".ma-platz"),
            danach() {
              if (t.dann) B.sag(...t.dann);
              B.weiter();
            },
          });
        }),
        (ort, B) => {
          B.sag(...s.ende);
          ort.innerHTML = s.schluss || "";
        },
      ],
      gut,
    ),
  );

  STUNDE.neu("entdecken", {
    name: "Entdecke",
    pruefbar: true,
    folie: "werkzeug",
    html: () => '<div class="ma-ent"></div>',
    aktiv: (el, s, h, gut) => WERK[s.was](el.querySelector(".ma-ent"), s, gut),
    tipps: () => [e => fest(e.querySelector(".ma-ent").tipp())],
  });

  return { neu, buehne };
})();

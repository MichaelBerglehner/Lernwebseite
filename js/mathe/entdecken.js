/* Entdecken: Ein Problem ohne Erklärung, das die Kinder zu zweit selbst lösen. Erst vermuten, dann ausprobieren.

   Schritt in den Inhalten: { art: "entdecken", was: "kipp", titel, info, ... }
   ENTDECKEN.neu("kipp", (el, s, gut) => ...) meldet so eine Werkstatt an. Die Werkstätten für „Natürliche Zahlen“
   stehen in entdecken-5-nat.js.

   ENTDECKEN.buehne(el, phasen, gut) gibt allen denselben Rahmen: oben spricht jemand aus der Crew, darunter ist Platz
   zum Probieren. Jede Phase ist eine Funktion (ort, B):
     B.sag("deka", "Text")      Sprechblase
     B.weiter("Weiter")         Knopf für die nächste Phase zeigen
     B.frage({...})             eine Aufgabe wie in training.js stellen, danach kommt der Knopf von selbst
   In der letzten Phase gilt die Seite als gelöst.

   „kette“ stellt feste Aufgaben nacheinander: { was: "kette", wer: "ham", sagt: "…", aufgaben: [...], ende: "…" } */
const ENTDECKEN = (() => {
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

    const B = {
      sag(wer, text) {
        el.querySelector(".ma-sprech img").src = `${F}${wer}.svg`;
        el.querySelector(".ma-sprech p").innerHTML = text;
        passt();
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
        platz.innerHTML = `${t.f ? `<p class="ma-ef">${t.f}</p>` : ""}<div class="ma-antwort">${f.html(t)}</div><div class="ma-echo" role="status"></div>`;
        const q = platz.querySelector(".ma-antwort");
        const echo = platz.querySelector(".ma-echo");
        let zu = false;
        let v = 0;
        f.an(q, t, (ok, w) => {
          if (zu) return;
          if (ok == null) {
            echo.innerHTML = `<p class="ma-hinweis">${w}</p>`;
            return passt();
          }
          const x = (t.x || []).find(([a]) =>
            typeof a == "function" ? a(w) : a == (Array.isArray(w) ? w.join() : w),
          );
          if (!ok && ++v < (t.versuche || 3)) {
            f.zeig(q, t, w);
            echo.innerHTML = `<p class="ma-hinweis falsch">${x ? (typeof x[1] == "function" ? x[1](w) : x[1]) : t.h}</p>`;
            return passt();
          }
          zu = true;
          f.loese(q, t);
          q.querySelectorAll("input, button").forEach(b => (b.disabled = true));
          echo.innerHTML = ok ? "" : `<p class="ma-hinweis">${t.l || "So wäre es richtig gewesen."}</p>`;
          danach?.(ok, w);
          passt();
        });
        const i = q.querySelector("input");
        if (i && matchMedia("(hover:hover)").matches && el.closest(".folie:not([hidden])"))
          i.focus({ preventScroll: true });
        passt();
      },
    };

    function geh() {
      n++;
      unten.querySelector("button")?.remove();
      unten.querySelectorAll(".ma-punkte i").forEach((p, i) => (p.className = i < n ? "an" : i == n ? "da" : ""));
      ort.innerHTML = "";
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
        ...s.aufgaben.map((t, i) => (ort, B) => {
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
  });

  return { neu, buehne };
})();

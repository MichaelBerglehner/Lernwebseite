/* Antwortfelder zum Addieren und Subtrahieren, beschrieben oben in rechnen.js: schrift, neben, mauer, klammer.

   Beim schriftlichen Rechnen steht jede Ziffer in einem eigenen Kästchen. Man fängt rechts an, nach jeder Ziffer springt
   der Cursor eine Stelle nach links. Ein Fehler wird nur an der ersten falschen Stelle von rechts gezeigt, denn alle
   weiteren können davon kommen. */
{
  const { ziffer, de, lies, STELLEN } = MZ;
  const { lang, falsch, merk, geholt, entbuendelt, gitter, wort, steine, schrift, neben, wert, geklammert } =
    RECHNEN;
  const KNOPF = '<button type="submit">Prüfen</button>';
  const ganz = (el, q) => [...el.querySelectorAll(q)];

  // Von Kästchen zu Kästchen springen. I ist die Liste in der Reihenfolge, in der man rechnet.
  function springen(I, neu = () => {}) {
    I.forEach((i, k) => {
      i.onclick = () => i.select(); // damit die neue Ziffer die alte ersetzt
      i.oninput = e => {
        i.value = MZ.eine(e);
        i.classList.remove("nein", "ja");
        if (i.value && I[k + 1]) I[k + 1].focus({ preventScroll: true });
        neu();
      };
      i.onfocus = () => {
        i.select();
        neu();
      };
      i.onkeydown = e => {
        const zu = { Backspace: i.value ? 0 : -1, ArrowLeft: 1, ArrowRight: -1 }[e.key];
        if (!zu || !I[k + zu]) return;
        e.preventDefault();
        I[k + zu].focus({ preventScroll: true });
      };
    });
  }

  // Ergebnis aus einzelnen Ziffern: null, wenn noch etwas fehlt. Leere Kästchen ganz links sind erlaubt.
  function gelesen(I, pruef) {
    const W = I.map(i => i.value);
    const voll = W.filter(Boolean).length;
    if (!voll) {
      pruef(null, "Fang ganz rechts bei den Einern an.");
      return null;
    }
    if (W.slice(0, voll).some(w => !w)) {
      pruef(null, "Da fehlt noch eine Ziffer. Leer bleiben darf nur etwas ganz links.");
      return null;
    }
    return W.slice(0, voll).reduce((s, w, i) => s + w * 10 ** i, 0);
  }

  function markiere(I, a, n) {
    const f = falsch(a, n);
    I.forEach((i, k) => {
      i.classList.toggle("ja", k < f && !!i.value);
      i.classList.toggle("nein", k == f);
    });
    I[f]?.focus();
  }

  function eintragen(I, a) {
    I.forEach((i, k) => {
      i.value = k < lang(a) ? ziffer(a, k) : "";
      i.classList.remove("nein");
      i.classList.toggle("ja", k < lang(a));
      i.classList.toggle("leer", k >= lang(a));
    });
  }

  /* ---------- Untereinander ---------- */
  const stellen = t => Math.max(...t.z.map(lang), t.offen ? lang(t.a) : 0) + (t.op == "+" && !t.offen);
  const eingabe = (r, i) =>
    `<input type="text" inputmode="numeric" autocomplete="off" data-p="${r},${i}" aria-label="${r == "e" ? "Ergebnis" : `${r + 1}. Zahl`}, ${STELLEN[i][1]}">`;

  const schriftfeld = {
    html(t) {
      const n = stellen(t);
      const offen = t.offen || [];
      const minus = t.op == "−" && !t.offen;
      const feld = (r, i) => {
        if (offen.includes(`${r},${i}`)) return eingabe(r, i);
        // Bei Minus tippt man oben an, wovon man holt
        if (minus && !r && i < lang(t.z[0]))
          return `<button type="button" data-h="${i}" aria-label="${STELLEN[i][1]}: ${ziffer(t.z[0], i)}">${ziffer(t.z[0], i)}</button>`;
      };
      const E = Array.from({ length: n }, (_, k) => {
        const i = n - 1 - k;
        if (!t.offen || offen.includes(`e,${i}`)) return eingabe("e", i);
        return `<span>${i < lang(t.a) ? ziffer(t.a, i) : ""}</span>`;
      }).join("");
      return `<form class="ma-form ma-schriftform"><div class="ma-schrift aktiv" style="--n:${n + 1}">${gitter(
        t,
        n,
        {
          feld,
          oben: minus ? () => "" : null,
          unten:
            t.op == "+"
              ? i =>
                  i
                    ? `<button type="button" class="klein" data-m="${i}" aria-label="Übertrag bei ${STELLEN[i][1]}"></button>`
                    : '<span class="klein"></span>'
              : null,
        },
      )}<hr><span class="z"></span>${E}</div>${KNOPF}</form>`;
    },

    an(el, t, pruef) {
      const offen = t.offen;
      const I = ganz(el, "input").sort((a, b) => {
        const [x, y] = [a, b].map(i => i.dataset.p.split(","));
        return x[1] - y[1] || (x[0] == "e") - (y[0] == "e") || x[0] - y[0];
      });
      springen(I);
      el.kaestchen = I;

      // Übertrag merken: antippen, bei drei und mehr Zahlen gibt es auch die 2
      ganz(el, "[data-m]").forEach(
        b =>
          (b.onclick = () => {
            const n = +b.textContent + 1;
            b.textContent = n < t.z.length ? n : "";
          }),
      );

      // Entbündeln: oben antippen. Dort liegt dann einer weniger, rechts daneben sind es zehn mehr.
      const H = ganz(el, "[data-h]").sort((a, b) => a.dataset.h - b.dataset.h);
      if (H.length) {
        const W = H.map((_, i) => ziffer(t.z[0], i));
        const G = W.map(() => false);
        const klein = ganz(el, ".ma-schrift > .klein").reverse(); // von den Einern an
        const zeig = () =>
          H.forEach((b, i) => {
            const neu = W[i] != ziffer(t.z[0], i);
            b.classList.toggle("weg", neu);
            klein[i].textContent = neu ? W[i] : "";
          });
        el.hole = i => {
          const wo = STELLEN[i][1];
          if (!i) return pruef(null, `Tippe auf die Ziffer, von der du holst. Die Einer bekommen etwas.`);
          if (G[i]) {
            if (W[i - 1] < 10)
              return pruef(null, `Gib zuerst zurück, was du bei den ${STELLEN[i - 1][1]}n geholt hast.`);
            W[i]++;
            W[i - 1] -= 10;
          } else {
            if (!W[i])
              return pruef(
                null,
                `Bei den ${wo}n ist nichts zu holen. Geh noch eine Stelle weiter nach links.`,
              );
            W[i]--;
            W[i - 1] += 10;
          }
          G[i] = !G[i];
          zeig();
        };
        H.forEach((b, i) => (b.onclick = () => el.hole(i)));
      }

      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        if (!offen) {
          const n = gelesen(I, pruef);
          if (n != null) pruef(n == t.a, n);
          return;
        }
        const leer = I.find(i => !i.value);
        if (leer) {
          leer.focus();
          return pruef(null, "Fülle alle Kästchen aus.");
        }
        const W = I.map(i => +i.value);
        pruef(
          I.every((i, k) => W[k] == this.richtig(t, i.dataset.p)),
          W,
        );
      };
    },

    // Ziffer, die an die Stelle „Zeile,Stelle“ gehört
    richtig(t, p) {
      const [r, i] = p.split(",");
      return ziffer(r == "e" ? t.a : t.z[r], +i);
    },

    zeig(el, t, w) {
      if (!t.offen) return markiere(el.kaestchen, t.a, w);
      el.kaestchen.forEach((i, k) => {
        const gut = w[k] == this.richtig(t, i.dataset.p);
        i.classList.toggle("ja", gut);
        i.classList.toggle("nein", !gut);
      });
      el.querySelector("input.nein")?.focus();
    },

    loese(el, t) {
      if (t.offen)
        el.kaestchen.forEach(i => {
          i.value = this.richtig(t, i.dataset.p);
          i.className = "ja";
        });
      else eintragen(el.kaestchen, t.a);
      if (t.op == "+") {
        const M = merk(t.z);
        ganz(el, "[data-m]").forEach(b => (b.textContent = M[b.dataset.m] || ""));
      } else if (!t.offen && t.z.length == 2) {
        const E = entbuendelt(t.z[0], t.z[1]);
        const klein = ganz(el, ".ma-schrift > .klein").reverse();
        ganz(el, "[data-h]").forEach(b => {
          const i = +b.dataset.h;
          const neu = E[i] != ziffer(t.z[0], i);
          b.classList.toggle("weg", neu);
          klein[i].textContent = neu ? E[i] : "";
        });
      }
    },

    bild: t => schrift(t),
  };

  /* ---------- Nebeneinander ---------- */
  const nebenfeld = {
    html(t) {
      const n = Math.max(...t.z.map(lang)) + (t.op == "+");
      return `<form class="ma-form ma-nebenform"><div class="ma-nebenrechnung aktiv">${t.z
        .map(
          (x, r) =>
            `${r ? `<b>${t.op}</b>` : ""}${wort(x, i => `<button type="button" data-s="${i}" data-r="${r}"><small></small>${ziffer(x, i)}</button>`)}`,
        )
        .join(
          "",
        )}<b>=</b><span class="wort">${Array.from({ length: n }, (_, k) => eingabe("e", n - 1 - k)).join("")}</span></div>${KNOPF}</form>`;
    },

    an(el, t, pruef) {
      const I = ganz(el, "input").reverse();
      el.kaestchen = I;
      // Unter den Ziffern, die gerade dran sind, steht ein Punkt
      const punkte = () => {
        const da = I.indexOf(document.activeElement);
        const i = da >= 0 ? da : I.findIndex(k => !k.value);
        ganz(el, "[data-s]").forEach(b => b.classList.toggle("dran", +b.dataset.s == i));
      };
      springen(I, punkte);
      punkte();
      ganz(el, "[data-s]").forEach(
        b =>
          (b.onclick = () => {
            const k = b.querySelector("small");
            k.textContent = k.textContent ? "" : t.op == "+" ? "1" : "|";
          }),
      );
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const n = gelesen(I, pruef);
        if (n != null) pruef(n == t.a, n);
      };
    },

    zeig: (el, t, n) => markiere(el.kaestchen, t.a, n),

    loese(el, t) {
      eintragen(el.kaestchen, t.a);
      const M = t.op == "+" ? merk(t.z) : geholt(t.z[0], t.z[1]);
      const r = t.op == "+" ? t.z.length - 1 : 0;
      ganz(el, "[data-s]").forEach(b => {
        const m = +b.dataset.r == r && M[b.dataset.s];
        b.querySelector("small").textContent = m ? (t.op == "+" ? m : "|") : "";
        b.classList.remove("dran");
      });
    },

    bild: t => neben(t),
  };

  /* ---------- Zahlenmauer ---------- */
  const mauerfeld = {
    html: t =>
      `<form class="ma-form ma-mauerform">${steine(
        t.m,
        (x, r, c) =>
          t.offen.includes(`${r},${c}`)
            ? `<input type="text" inputmode="numeric" autocomplete="off" data-a="${x}" aria-label="Stein ${c + 1} in Reihe ${r + 1} von oben">`
            : `<span>${de(x)}</span>`,
        t.quadrat,
      )}${KNOPF}</form>`,
    an(el, t, pruef) {
      const I = ganz(el, "input");
      I.forEach(i => (i.oninput = () => i.classList.remove("nein", "ja")));
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const leer = I.find(i => !i.value.trim());
        if (leer) {
          leer.focus();
          return pruef(null, `Fülle alle leeren ${t.quadrat ? "Felder" : "Steine"} aus.`);
        }
        const W = I.map(i => lies(i.value));
        if (W.some(isNaN)) return pruef(null, "Schreib nur Ziffern hinein.");
        pruef(
          I.every((i, k) => W[k] == i.dataset.a),
          W,
        );
      };
    },
    zeig(el, t, W) {
      ganz(el, "input").forEach((i, k) => {
        const gut = W[k] == i.dataset.a;
        i.classList.toggle("ja", gut);
        i.classList.toggle("nein", !gut);
      });
      el.querySelector("input.nein")?.focus();
    },
    loese: el =>
      ganz(el, "input").forEach(i => {
        i.value = de(+i.dataset.a);
        i.className = "ja";
      }),
    bild: t => RECHNEN.mauer({ m: t.m, quadrat: t.quadrat }),
  };

  /* ---------- Klammer setzen ---------- */
  const klammerfeld = {
    html: t =>
      `<form class="ma-form ma-klammerform"><div class="ma-klammern">${t.d
        .split(" ")
        .map((x, k) => (k % 2 ? `<b>${x}</b>` : `<button type="button" data-k="${k / 2}">${x}</button>`))
        .join("")}<b>=</b><b>${t.zeige ? "?" : de(t.a)}</b></div>${KNOPF}</form>`,
    an(el, t, pruef) {
      const B = ganz(el, "[data-k]");
      let von = null;
      let bis = null;
      const zeig = () =>
        B.forEach((b, i) => {
          b.classList.toggle("auf", i == von);
          b.classList.toggle("zu", i == bis);
          b.classList.toggle("drin", von != null && i >= von && i <= (bis ?? von));
          b.classList.remove("nein", "ja");
        });
      B.forEach(
        (b, i) =>
          (b.onclick = () => {
            if (von == null || bis != null) [von, bis] = [i, null];
            else if (i == von) von = null;
            else [von, bis] = [Math.min(von, i), Math.max(von, i)];
            zeig();
            el.neu?.(bis == null ? null : geklammert(t.d, von, bis));
          }),
      );
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        if (bis == null)
          return pruef(null, "Tippe die erste und die letzte Zahl an, die in der Klammer stehen sollen.");
        const s = geklammert(t.d, von, bis);
        pruef(wert(s) == t.a, s);
      };
    },
    zeig: el => ganz(el, ".drin").forEach(b => b.classList.add("nein")),
    loese(el, t) {
      const B = ganz(el, "[data-k]");
      // Steht schon eine richtige Klammer da, bleibt sie
      const da = [B.findIndex(b => b.matches(".auf")), B.findIndex(b => b.matches(".zu"))];
      const [von, bis] = da[1] >= 0 && wert(geklammert(t.d, ...da)) == t.a ? da : t.k;
      B.forEach((b, i) => {
        b.className = [i == von && "auf", i == bis && "zu", i >= von && i <= bis && "drin ja"]
          .filter(Boolean)
          .join(" ");
      });
    },
    bild: t => `<b>${t.d} = ${de(t.a)}</b>`,
  };

  Object.assign(TRAINING.FELDER, {
    schrift: schriftfeld,
    neben: nebenfeld,
    mauer: mauerfeld,
    klammer: klammerfeld,
  });
}

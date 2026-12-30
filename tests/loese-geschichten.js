// Löst die neuen Spiele aus den Modulen 1.4, 1.6 und 1.9 auf der gerade sichtbaren Seite (für geschichten.py).
// Jedes Spiel wird wirklich bedient: zuerst mit einem Fehler, dann richtig. Zurück kommen alle Meldungen.
// Spiele aus anderen Modulen (Fließband, Postfach, Beratung …) lösen loese-1-7.js, loese-1-8.js und geschichten.py.
async ([name, d]) => {
  const w = t => new Promise(r => setTimeout(r, t)),
    F = document.querySelector(".folie:not([hidden])"),
    q = s => F.querySelector(s),
    A = s => [...F.querySelectorAll(s)];
  const klick = e => {
    if (!e) throw new Error(name + ": Knopf fehlt");
    e.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  };
  const wann = async (f, ms = 9000) => {
    for (let i = 0; i < ms / 20 && !f(); i++) await w(20);
    if (!f()) throw new Error(name + ": wartet vergeblich auf " + f);
  };
  const M = [],
    feld = q(".feld");
  window.ZU_LANG = [];
  const satz = () => {
    const m = q(".satz");
    M.push(m.textContent);
    if (innerWidth > 900 && feld && feld.scrollHeight - feld.clientHeight > 1) ZU_LANG.push(m.textContent);
  };
  const weiter = () => {
    if (q(".weiter")) klick(q(".weiter"));
  };
  const ein = t => {
    const f = q(".sp-ein");
    f.querySelector("input").value = t;
    f.requestSubmit();
    satz();
  };
  const LOESER = {
    // ---------- 1.4 ----------
    async klopfen(d) {
      let n = 0;
      klick(q(".w14-kl-an"));
      await w(400);
      klick(q(".w14-kl-aus")); // Ton aus
      while (q(".w14-kl").dataset.z) {
        const z = q(".w14-kl").dataset.z,
          B = A(".sp-wahl button");
        if (!n++) {
          klick(B.find(b => b.textContent != z));
          satz();
        }
        klick(B.find(b => b.textContent == z));
        satz();
      }
    },
    async eulen() {
      while (q(".w14-eu").dataset.z) {
        const z = +q(".w14-eu").dataset.z,
          E = A(".w14-eu-ast button"),
          n = E.length;
        if (!((z >> (n - 1)) & 1)) {
          klick(E[0]);
          satz();
          klick(E[0]);
          satz();
        }
        E.forEach((e, j) => {
          if ((z >> (n - 1 - j)) & 1) {
            klick(e);
            satz();
          }
        });
        if (q(".w14-eu").dataset.z) weiter();
      }
    },
    async reste(d) {
      for (let i = 0; i < d.zahlen.length; i++) {
        klick(q('[data-r="0"]'));
        satz(); // noch leer
        while (q(".w14-re").dataset.jetzt) {
          const z = +q(".w14-re").dataset.jetzt,
            I = q(".w14-re-offen input");
          I.value = z;
          klick(q('[data-r="0"]'));
          satz();
          q(".w14-re-offen input").value = Math.floor(z / 2);
          klick(q(`[data-r="${1 - (z % 2)}"]`));
          satz();
          q(".w14-re-offen input").value = Math.floor(z / 2);
          klick(q(`[data-r="${z % 2}"]`));
          satz();
        }
        const n = A(".w14-re-rest").length;
        klick(A(".w14-re-rest")[0]);
        satz();
        for (let j = n - 1; j >= 0; j--) {
          klick(A(".w14-re-rest")[j]);
          satz();
        }
        if (q(".w14-re-dual b").textContent != d.zahlen[i].toString(2)) throw new Error("falsche Dualzahl");
        weiter();
      }
    },
    async pfau(d) {
      ein("999");
      ein("1");
      while (q(".w14-pf").dataset.z) ein(q(".w14-pf").dataset.z);
    },
    async zeigen() {
      while (q(".w14-fz").dataset.z) {
        const z = +q(".w14-fz").dataset.z;
        for (let j = 0; j < 5; j++)
          if ((z >> j) & 1) {
            klick(q(`[data-j="${j}"]`));
            satz();
          }
        if (q(".w14-fz").dataset.z) weiter();
      }
    },
    async eier(d) {
      for (const a of d.auftraege) {
        if (a.antwort != null) {
          ein("7");
          ein(a.antwort);
        } else
          for (let j = 0; j < 8; j++)
            if ((a.zahl >> (7 - j)) & 1) {
              klick(A(".w14-ei-karton button")[j]);
              satz();
            }
        weiter();
      }
    },
  };
  if (!LOESER[name]) throw new Error("Kein Lösungsweg für " + name);
  await LOESER[name](d);
  return M;
};

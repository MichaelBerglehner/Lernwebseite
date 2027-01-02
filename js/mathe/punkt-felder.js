/* Antwortfelder zum Multiplizieren und Dividieren, beide mit z: [erste Zahl, zweite Zahl] und dem Ergebnis a.

     mal       schriftlich multiplizieren: eine Zeile je Ziffer, dann zusammenzählen
     geteilt   schriftlich dividieren: wie oft, malnehmen, abziehen, nächste Ziffer holen. a ist das Ergebnis ohne Rest
     kreuz     Malkreuz ausfüllen: kx und ky sind die zerlegten Faktoren, offen: ["1,1", ...] die leeren Felder

   Bei mal und geteilt tippt man jede Ziffer in ihr Kästchen. Ist ein Schritt fertig, wird er gleich geprüft, sonst
   rechnet man mit einem Fehler lange weiter. Der erste Fehler in einem Schritt kostet nichts: Es kommt ein Tipp, und
   man verbessert die roten Ziffern. Erst beim zweiten Fehler im selben Schritt zählt er.
   still: true lässt den Satz weg, der sagt, was als Nächstes kommt. */
{
  const { de, ziffer, STELLEN } = MZ;
  const { lang } = RECHNEN;
  const { malweg, maltipp, teilweg, teiltipp, teilzeilen, teilerg, teilspalten, V } = PUNKT;
  const { malkopf, teilkopf, malmerk, kasten, strich, rahmen, ziffern } = PUNKT;
  const ganz = (el, q) => [...el.querySelectorAll(q)];
  const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const eingabe = (z, s, p, was, k = "") =>
    `<input type="text" inputmode="numeric" autocomplete="off" data-p="${p}"${k ? ` class="${k}"` : ""} style="grid-area:${z}/${s}" aria-label="${was}">`;

  /* ---------- Schritt für Schritt ----------
     S: die Schritte. Jeder hat
       id      Name, zum Beispiel "q1"
       n       die Zahl, die herauskommen soll
       I       ihre Kästchen, von den Einern an
       satz    was jetzt zu tun ist
       start   wird aufgerufen, wenn der Schritt dran ist, danach wenn er stimmt
       tipp    Funktion der falschen Zahl */
  function schrittweise(el, t, S, pruef) {
    const fehl = S.map(() => 0);
    const satz = el.querySelector(".ma-psatz");
    let k = -1;

    const zahl = I => I.reduce((s, i, e) => s + i.value * 10 ** e, 0);

    function los(i) {
      k = i;
      const s = S[i];
      s.start?.();
      S.forEach((x, j) =>
        x.I.forEach(e => {
          e.disabled = j != i;
          e.classList.toggle("dran", j == i);
        }),
      );
      if (satz) satz.innerHTML = s.satz;
      if (i) s.I[0].focus({ preventScroll: true });
      dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
    }

    function schau() {
      const s = S[k];
      if (s.I.some(i => !i.value || i.matches(".nein"))) return;
      const n = zahl(s.I);
      if (n == s.n) {
        s.I.forEach(i => i.classList.add("ja"));
        s.danach?.();
        if (k < S.length - 1) {
          pruef(null, ""); // ein alter Tipp passt nicht mehr
          return los(k + 1);
        }
        if (satz) satz.innerHTML = "";
        return pruef(true, t.a);
      }
      s.I.forEach((i, e) => i.classList.toggle("nein", ziffer(n, e) != ziffer(s.n, e)));
      const erstes = s.I.find(i => i.matches(".nein"));
      if (fehl[k]++) pruef(false, { id: s.id, n });
      else pruef(null, s.tipp(n));
      if (erstes.isConnected && !erstes.disabled) erstes.focus({ preventScroll: true });
    }

    S.forEach(s =>
      s.I.forEach((i, e) => {
        i.onclick = () => i.select(); // damit die neue Ziffer die alte ersetzt
        i.oninput = ev => {
          i.value = MZ.eine(ev);
          i.classList.remove("nein");
          if (!i.value) return;
          // Weiter zum nächsten Kästchen, in dem noch etwas fehlt oder falsch ist
          const offen = [...s.I.slice(e + 1), ...s.I.slice(0, e)].find(x => !x.value || x.matches(".nein"));
          if (offen) offen.focus({ preventScroll: true });
          schau();
        };
        i.onfocus = () => i.select();
        i.onkeydown = ev => {
          const zu = { Backspace: i.value ? 0 : -1, ArrowLeft: 1, ArrowRight: -1 }[ev.key];
          if (!zu || !s.I[e + zu]) return;
          ev.preventDefault();
          s.I[e + zu].focus({ preventScroll: true });
        };
      }),
    );
    el.kaestchen = S[0].I;
    el.schritte = S;
    el.querySelector("form").onsubmit = e => {
      e.preventDefault();
      const leer = S[k].I.find(i => !i.value);
      if (leer) leer.focus({ preventScroll: true });
    };
    los(0);
  }

  // Lösung eintragen: alles sichtbar und grün
  const fuelle = el => {
    el.schritte.forEach(s => {
      s.start?.();
      s.I.forEach((i, e) => {
        i.value = ziffer(s.n, e);
        i.className = "ja";
      });
      s.danach?.();
    });
    const satz = el.querySelector(".ma-psatz");
    if (satz) satz.innerHTML = "";
  };
  const schrittvon = (el, w) => el.schritte.find(s => s.id == w.id);

  const SATZ = '<p class="ma-psatz" aria-live="polite"></p>';
  const wo = (el, p) =>
    ganz(el, `input[data-p^="${p},"]`).sort((a, b) => a.dataset.p.split(",")[1] - b.dataset.p.split(",")[1]);

  /* ---------- Schriftlich multiplizieren ---------- */
  const malfeld = {
    html(t) {
      const W = malweg(...t.z);
      const n = W.zeilen.length;
      const felder = (z, ende, zahl, p, was) =>
        reihe(lang(zahl), k => {
          const i = lang(zahl) - 1 - k;
          return eingabe(z, V + ende - i, `${p},${i}`, `${was}, ${i + 1}. Ziffer von rechts`);
        }).join("");
      let h = malkopf(W.z);
      if (n == 1) h += felder(2, W.spalten - 1, W.a, "z0", "Ergebnis");
      else {
        W.zeilen.forEach((Zl, r) => {
          h += felder(2 + r, Zl.ende, Zl.w, `z${r}`, `${r + 1}. Zeile`);
        });
        h += kasten(1 + n, 1, "+", "op") + strich(2 + n, 1, V + W.spalten - 1);
        // Überträge zum Antippen, nur als Merkhilfe
        h += reihe(
          lang(W.a) - 1,
          i =>
            `<button type="button" class="klein" data-m="${V + W.spalten - 2 - i}" style="grid-area:${2 + n}/${V + W.spalten - 2 - i}" aria-label="Übertrag bei ${STELLEN[i + 1][1]}"></button>`,
        )
          .reverse()
          .join("");
        h += felder(3 + n, W.spalten - 1, W.a, "e", "Ergebnis");
      }
      return `<form class="ma-form ma-punktform">${t.still ? "" : SATZ}${rahmen(W.spalten + 1, n == 1 ? 2 : 3 + n, "", h, " aktiv")}</form>`;
    },

    an(el, t, pruef) {
      const [a, b] = t.z;
      const W = malweg(a, b);
      const eins = W.zeilen.length == 1;
      const S = W.zeilen.map((Zl, r) => ({
        id: `z${r}`,
        n: Zl.w,
        I: wo(el, `z${r}`),
        satz: `${eins ? "" : `${r + 1}. Zeile: `}${Zl.d}${"0".repeat(Zl.nullen)} · ${de(a)}. Fang rechts an, ${eins ? "merk dir die Überträge" : `genau unter der ${Zl.nullen ? 0 : Zl.d}`}.`,
        tipp: n => maltipp(W, r, n),
      }));
      if (!eins)
        S.push({
          id: "e",
          n: W.a,
          I: wo(el, "e"),
          satz: "Jetzt zählst du die Zeilen zusammen.",
          tipp: n => maltipp(W, -1, n),
        });
      ganz(el, "[data-m]").forEach(
        m =>
          (m.onclick = () => {
            const n = +m.textContent + 1;
            m.textContent = n < W.zeilen.length + 1 ? n : "";
          }),
      );
      schrittweise(el, t, S, pruef);
    },

    zeig() {},
    tipp: (el, w) => schrittvon(el, w).tipp(w.n),
    loese(el, t) {
      fuelle(el);
      const M = new Map(malmerk(malweg(...t.z)));
      ganz(el, "[data-m]").forEach(m => (m.textContent = M.get(+m.dataset.m) || ""));
    },
    bild: t => PUNKT.malbild(...t.z),
  };

  /* ---------- Schriftlich dividieren ---------- */
  const teilfeld = {
    html(t) {
      const W = teilweg(...t.z);
      const Zn = teilzeilen(W);
      const A = ziffern(W.z[0]);
      const q0 = teilerg(W);
      const SPAET = "spaeter";
      let h = teilkopf(W.z);
      W.schritte.forEach((S, i) => {
        const ende = S.ende + 2;
        h += eingabe(1, q0 + i, `q${i},0`, `Ergebnis, ${i + 1}. Ziffer`, SPAET);
        if (S.q) {
          h +=
            kasten(Zn[i].p, ende - lang(S.p), "−", `op ${SPAET} v${i}`) +
            strich(Zn[i].p, ende - lang(S.p), ende, `${SPAET} v${i}`);
          for (const [wer, n, z, was] of [
            ["p", S.p, Zn[i].p, `${S.q} mal ${W.z[1]}`],
            ["r", S.r, Zn[i].r, "Rest"],
          ])
            h += reihe(lang(n), k => {
              const e = lang(n) - 1 - k;
              return eingabe(z, ende - e, `${wer}${i},${e}`, `${was}, ${e + 1}. Ziffer von rechts`, SPAET);
            }).join("");
        }
        if (i < W.schritte.length - 1) h += kasten(Zn[i].r, ende + 1, A[S.ende + 1], `geholt ${SPAET} h${i}`);
      });
      if (W.rest)
        h +=
          kasten(1, q0 + W.schritte.length, "R", `op ${SPAET} rest`) +
          ziffern(W.rest)
            .map((c, k) => kasten(1, q0 + W.schritte.length + 1 + k, c, `erg ${SPAET} rest`))
            .join("");
      return `<form class="ma-form ma-punktform">${t.still ? "" : SATZ}${rahmen(teilspalten(W), Zn[Zn.length - 1].r, "", h, " aktiv")}</form>`;
    },

    an(el, t, pruef) {
      const W = teilweg(...t.z);
      const d = W.z[1];
      const Zn = teilzeilen(W);
      const feld = el.querySelector(".ma-punktrechnung");
      const zeig = q => ganz(el, q).forEach(e => e.classList.remove("spaeter"));
      // Die Zahl, in die der Divisor passen soll, ist hinterlegt
      const teil = (z, von, bis) => {
        feld.querySelector(".ma-teil")?.remove();
        feld.insertAdjacentHTML(
          "afterbegin",
          `<i class="ma-teil" style="grid-area:${z}/${von}/${z + 1}/${bis + 1}"></i>`,
        );
      };
      const S = [];
      W.schritte.forEach((s, i) => {
        const letzter = i == W.schritte.length - 1;
        const holen = () => {
          if (!letzter) zeig(`.h${i}`);
          else if (W.rest) zeig(".rest");
        };
        const vor = i && ziffern(W.z[0])[s.ende];
        S.push({
          id: `q${i}`,
          n: s.q,
          I: wo(el, `q${i}`),
          satz: `${i ? `Hol die ${vor} herunter. ` : ""}Wie oft passt die ${de(d)} in die ${de(s.t)}?`,
          tipp: n => teiltipp(W, i, "q", n),
          start() {
            wo(el, `q${i}`).forEach(e => e.classList.remove("spaeter"));
            teil(i ? Zn[i - 1].r : 1, s.ende + 3 - lang(s.t), s.ende + 2);
          },
          danach: s.q ? null : holen,
        });
        if (!s.q) return;
        S.push(
          {
            id: `p${i}`,
            n: s.p,
            I: wo(el, `p${i}`),
            satz: `Wie viel ist ${s.q} · ${de(d)}?`,
            tipp: n => teiltipp(W, i, "p", n),
            start: () => {
              zeig(`.v${i}`);
              zeig(`[data-p^="p${i},"]`);
            },
          },
          {
            id: `r${i}`,
            n: s.r,
            I: wo(el, `r${i}`),
            satz: `Wie viel ist ${de(s.t)} − ${de(s.p)}?`,
            tipp: n => teiltipp(W, i, "r", n),
            start: () => zeig(`[data-p^="r${i},"]`),
            danach: holen,
          },
        );
      });
      schrittweise(el, t, S, pruef);
    },

    zeig() {},
    tipp: (el, w) => schrittvon(el, w).tipp(w.n),
    loese(el) {
      fuelle(el);
      el.querySelector(".ma-teil")?.remove();
    },
    bild: t => PUNKT.teilbild(...t.z),
  };

  /* ---------- Malkreuz ---------- */
  const kreuzfeld = {
    ...TRAINING.FELDER.mauer,
    html: t =>
      `<form class="ma-form ma-kreuzform">${PUNKT.kreuz({
        x: t.kx,
        y: t.ky,
        offen: t.offen,
        feld: (r, c, n) =>
          `<input type="text" inputmode="numeric" autocomplete="off" data-a="${n}" aria-label="Zeile ${r}, Spalte ${c}">`,
      })}<button type="submit">Prüfen</button></form>`,
    an: (el, t, pruef) => TRAINING.FELDER.mauer.an(el, { ...t, quadrat: true }, pruef),
    bild: t => PUNKT.kreuz({ x: t.kx, y: t.ky }),
  };

  Object.assign(TRAINING.FELDER, { mal: malfeld, geteilt: teilfeld, kreuz: kreuzfeld });
}

/* Spiele im Tippberg. Sie benutzen den Rahmen aus level.js (Schild, Werte, Tastatur, Sterne).

   form "regen"     Nüsse mit Buchstaben oder Wörtern fallen vom Baum. Wer sie rechtzeitig tippt, fängt sie.
   form "klettern"  Frieda klettert von Griff zu Griff: Wort tippen, mit der Leertaste springen. Von unten
                    kommt Nebel, immer etwas langsamer als man selbst.
   form "truhe"     Schatztruhe mit einem Schloss für jedes Wort in runden. Ein Schloss geht nur auf, wenn das
                    Wort ohne Fehler getippt ist. Beim letzten Wort sieht man nur die gesammelten Buchstaben.
   form "takt"      Seilbahn: Jede Gondel bringt ein Zeichen. Getippt wird, wenn sie an der Station ist.

   Die Wörter stehen wie bei jedem Level in runden. Alle Spiele passen sich an: Wer oft danebenliegt, bekommt
   mehr Zeit. Verlieren kann man nicht, es gibt nur weniger Sterne.
   schlag   nur bei takt: Millisekunden von Gondel zu Gondel, eine Zahl für jede Runde */
{
  const T = TIPPEN;
  const misch = STUNDE.misch;
  const woerter = L =>
    L.s.runden.flatMap(r => (r[0] == "~" ? misch(r.slice(1).trim().split(/\s+/)) : r.trim().split(/\s+/)));
  const buehne = (L, name, innen) => {
    L.el.querySelector(".tb-buehne").innerHTML = `<div class="sp sp-${name}">${innen}</div>`;
    return L.el.querySelector(".sp");
  };
  const teile = t => [...t].map(c => `<i>${T.klar(c)}</i>`).join("");
  // Bild für Bild weiterrechnen, solange das Level läuft. dt in Sekunden, nach einer Pause höchstens 0,05
  const schleife = (L, f) => {
    let alt = performance.now();
    const bild = jetzt => {
      if (L.lage != "lauf") return;
      const dt = Math.min(0.05, Math.max(0, (jetzt - alt) / 1000));
      alt = jetzt;
      f(dt, jetzt);
      if (L.lage == "lauf") L.lauf = requestAnimationFrame(bild);
    };
    L.lauf = requestAnimationFrame(bild);
  };
  const halt = L => cancelAnimationFrame(L.lauf);
  const mal = (a, b, c) => Math.min(c, Math.max(a, b));

  /* ---------- Nussregen ---------- */
  T.form("regen", {
    bau(L) {
      L.offen = woerter(L);
      L.alle = L.offen.length;
      L.umfang = L.offen.join("").length;
      L.gezaehlt = 0;
      L.nuesse = [];
      L.gefangen = 0;
      L.vorbei = 0;
      L.dauer = L.s.dauer || 10;
      L.warte = 0;
      L.bahn = [];
      L.jetzt = null;
      const sp = buehne(
        L,
        "regen",
        `<div class="sp-feld"></div>${T.frieda("sp-frieda")}<p class="sp-zahl"><img src="bilder/tippen/nuss.svg" alt=""> <b>0</b> von ${L.alle}</p>`,
      );
      L.feld = sp.querySelector(".sp-feld");
      L.tier = sp.querySelector(".sp-frieda");
      L.zahl = sp.querySelector(".sp-zahl b");
      L.tierX = 50;
    },

    los(L) {
      const max = L.s.max || 4;
      const neu = () => {
        const t = L.offen.shift();
        let b;
        do b = Math.floor(Math.random() * 6);
        while (L.bahn.includes(b));
        L.bahn = [b, ...L.bahn].slice(0, 3);
        const el = document.createElement("div");
        el.className = "sp-nuss";
        el.innerHTML = `<img src="bilder/tippen/nuss.svg" alt=""><b>${teile(t)}</b>`;
        L.feld.append(el);
        const breit = L.feld.clientWidth;
        const halb = el.offsetWidth / 2;
        const x = mal(halb + 4, ((b + 0.5 + (Math.random() - 0.5) * 0.3) / 6) * breit, breit - halb - 4);
        el.style.left = x + "px";
        L.nuesse.push({ t, n: 0, y: 0, x: (x / breit) * 100, el });
        L.warte = (L.dauer / max) * (0.8 + Math.random() * 0.4);
        hinweis(L);
      };
      schleife(L, dt => {
        L.warte -= dt;
        if (L.offen.length && L.nuesse.length < max && (L.warte <= 0 || !L.nuesse.length)) neu();
        const h = L.feld.clientHeight;
        for (const q of [...L.nuesse]) {
          q.y += dt / (L.dauer * (1 + 0.12 * (q.t.length - 1)));
          q.el.style.transform = `translate(-50%,${(q.y * (h - q.el.offsetHeight)).toFixed(1)}px)`;
          if (q.y >= 1) verpasst(L, q);
        }
        const z = L.jetzt || unten(L);
        if (z) L.tierX += (z.x - L.tierX) * Math.min(1, dt * 7);
        L.tier.style.left = L.tierX.toFixed(2) + "%";
        if (z) L.tier.classList.toggle("links", z.x < L.tierX - 0.5);
      });
    },

    taste(L, k) {
      if (k == "Backspace" || k == "\n") return;
      T.uhr(L);
      const z = L.jetzt || L.nuesse.filter(q => q.t[0] == k).sort((a, b) => b.y - a.y)[0];
      if (z && z.t[z.n] == k) {
        L.jetzt = z;
        z.el.classList.add("ziel");
        z.el.querySelectorAll("i")[z.n].className = "ok";
        z.n++;
        L.gezaehlt++;
        L.tast.druck(k, true);
        T.richtig(L, k);
        if (z.n == z.t.length) {
          L.jetzt = null;
          L.gefangen++;
          L.zahl.textContent = L.gefangen;
          // Wer schnell ist, bekommt schnellere Nüsse
          if (z.y < 0.5) L.dauer = Math.max(L.s.schnell || 4, L.dauer * 0.96);
          weg(L, z, "hat");
        }
        return hinweis(L);
      }
      L.tast.druck(k, false);
      const soll = L.jetzt || unten(L);
      if (soll) {
        T.falsch(L, soll.t[soll.n], k, soll.t[soll.n + 1], soll.t[soll.n - 1]);
        soll.el.classList.remove("nein");
        soll.el.getBoundingClientRect();
        soll.el.classList.add("nein");
      }
    },
    halt,
  });

  const unten = L => L.nuesse.reduce((a, b) => (!a || b.y > a.y ? b : a), null);
  function hinweis(L) {
    const z = L.jetzt || unten(L);
    if (z) T.zeige(L, z.t[z.n]);
  }
  function weg(L, q, wie) {
    L.nuesse = L.nuesse.filter(x => x != q);
    q.el.classList.add(wie);
    setTimeout(() => q.el.remove(), 420);
    T.spur(L, (L.gefangen + L.vorbei) / L.alle);
    if (!L.offen.length && !L.nuesse.length) setTimeout(() => regenEnde(L), 450);
  }
  function verpasst(L, q) {
    L.vorbei++;
    L.gezaehlt += q.t.length - q.n;
    L.fehler += q.t.length - q.n;
    L.serie = 0;
    if (L.jetzt == q) L.jetzt = null;
    L.dauer = Math.min(18, L.dauer * 1.15);
    T.werte(L);
    T.ziele(L);
    weg(L, q, "vorbei");
    hinweis(L);
  }
  const regenEnde = L =>
    T.ende(L, {
      spiel: true,
      zeile: L.vorbei
        ? `<b>${L.gefangen}</b> Nüsse gefangen, ${L.vorbei} ${L.vorbei == 1 ? "ist" : "sind"} am Boden gelandet.`
        : `<b>Alle ${L.gefangen}</b> Nüsse gefangen!`,
    });

  /* ---------- Kletterwand ---------- */
  const HOCH = 74; // Abstand der Griffe in Pixeln
  const griffX = i => (i % 2 ? 64 : 34) + ((i * 7) % 5) - 2;
  T.form("klettern", {
    bau(L) {
      L.wort = woerter(L);
      L.umfang = L.wort.join(" ").length + 1;
      L.gezaehlt = 0;
      L.i = 0;
      L.n = 0;
      L.nebel = -3.2;
      L.rutsch = 0;
      L.tempoG = L.s.start || 0.22;
      const G = L.wort
        .map(
          (w, i) =>
            `<div class="sp-griff g${i % 5}" style="left:${griffX(i)}%;bottom:${(i + 1) * HOCH}px"><b>${teile(w)}</b></div>`,
        )
        .join("");
      const sp = buehne(
        L,
        "klettern",
        `<div class="sp-wand" style="height:${(L.wort.length + 6) * HOCH}px">${G}<img class="sp-gipfel" src="bilder/tippen/fahne.svg" alt="" style="bottom:${(L.wort.length + 1) * HOCH}px">${T.frieda("sp-kletter")}<div class="sp-nebel"></div></div><p class="sp-zahl"><b>0</b> von ${L.wort.length} Griffen</p>`,
      );
      L.wand = sp.querySelector(".sp-wand");
      L.tier = sp.querySelector(".sp-kletter");
      L.dunst = sp.querySelector(".sp-nebel");
      L.zahl = sp.querySelector(".sp-zahl b");
      L.G = [...sp.querySelectorAll(".sp-griff")];
      steh(L);
    },
    los(L) {
      let zeit = 0;
      schleife(L, dt => {
        if (!L.zuletzt) return;
        zeit += dt;
        // Der Nebel steigt mit vier Fünfteln des eigenen Tempos
        const soll = L.i > 2 ? (0.8 * L.i) / Math.max(1, zeit) : L.tempoG;
        L.tempoG += (soll - L.tempoG) * Math.min(1, dt * 0.5);
        L.nebel = Math.max(L.nebel + dt * L.tempoG, L.i - 4.5);
        L.dunst.style.height = `${Math.max(0, (L.nebel + 1) * HOCH)}px`;
        if (L.nebel >= L.i - 0.1) {
          L.rutsch++;
          L.fehler += 2;
          L.serie = 0;
          L.nebel = L.i - 3;
          T.ruf(L, "Der Nebel ist da! Frieda pustet ihn weg.", "rat");
          L.tier.classList.add("rutscht");
          setTimeout(() => L.tier.classList.remove("rutscht"), 500);
          T.werte(L);
          T.ziele(L);
        }
      });
    },
    taste(L, k) {
      if (k == "Backspace") return;
      T.uhr(L);
      const w = L.wort[L.i];
      const soll = w[L.n] || " ";
      const g = L.G[L.i];
      if (k == soll) {
        L.gezaehlt++;
        L.tast.druck(k, true);
        T.richtig(L, k);
        if (L.n < w.length) {
          g.querySelectorAll("i")[L.n].className = "ok";
          L.n++;
        } else {
          L.i++;
          L.n = 0;
          L.zahl.textContent = L.i;
          g.classList.add("fertig");
          if (L.i == L.wort.length) {
            T.spur(L, 1);
            L.tier.style.bottom = `${(L.wort.length + 1) * HOCH - 8}px`;
            L.tier.style.left = "42%";
            return T.ende(L, {
              spiel: true,
              zeile: L.rutsch
                ? `Oben! Der Nebel hat dich ${L.rutsch} Mal erwischt.`
                : "Oben! Der Nebel hat dich nie erwischt.",
            });
          }
          steh(L);
        }
        T.zeige(L, L.wort[L.i][L.n] || " ");
        g.classList.toggle("sprung", L.n == L.wort[L.i]?.length && !g.classList.contains("fertig"));
        return;
      }
      L.tast.druck(k, false);
      T.falsch(L, soll, k, w[L.n + 1], w[L.n - 1]);
      g.classList.remove("nein");
      g.getBoundingClientRect();
      g.classList.add("nein");
    },
    halt,
  });

  // Frieda sitzt am letzten Griff, der nächste ist das Ziel
  function steh(L) {
    const i = L.i;
    L.G.forEach((g, j) => g.classList.toggle("ziel", j == i));
    L.tier.style.left = `${i ? griffX(i - 1) : 46}%`;
    L.tier.style.bottom = `${i * HOCH - (i ? 12 : -4)}px`;
    L.wand.style.transform = `translateY(${Math.max(0, i - 1) * HOCH}px)`;
    T.spur(L, i / L.wort.length);
    T.zeige(L, L.wort[i][0]);
  }

  /* ---------- Seilbahn ---------- */
  T.form("takt", {
    bau(L) {
      const R = L.s.runden.map(r => [...r]);
      const S = L.s.schlag || [1300, 1150, 1000];
      L.gondeln = [];
      let t = 0;
      R.forEach((r, i) => {
        const takt = S[Math.min(i, S.length - 1)];
        t += takt * 4; // vier Schläge zum Einhören
        r.forEach(c => {
          t += takt;
          L.gondeln.push({ c, t, takt, i });
        });
      });
      L.umfang = L.gondeln.length;
      L.gezaehlt = 0;
      L.dran = 0;
      L.punkt = 0;
      L.takte = [];
      const sp = buehne(
        L,
        "takt",
        `<div class="sp-kabel"></div><div class="sp-station"><i></i></div>${T.frieda("sp-frieda")}<p class="sp-sagt" role="status"></p><p class="sp-zahl"><b>0</b> von ${L.umfang} im Takt</p>`,
      );
      L.sagt = sp.querySelector(".sp-sagt");
      L.zahl = sp.querySelector(".sp-zahl b");
      L.licht = sp.querySelector(".sp-station i");
      L.sp = sp;
      let vor = 0;
      T.nuesse(
        L,
        R.map(r => (vor += r.length) / L.umfang),
      );
    },
    los(L) {
      L.zeit0 = performance.now();
      T.zeige(L, L.gondeln[0].c);
      schleife(L, (dt, jetzt) => {
        const t = (L.t = jetzt - L.zeit0);
        const b = L.sp.clientWidth;
        const G = L.gondeln;
        // Eine Gondel ist an der Station vorbei: verpasst
        while (L.dran < G.length && t > G[L.dran].t + G[L.dran].takt * 0.45) {
          const g = G[L.dran];
          if (!g.wie) {
            L.fehler++;
            L.serie = 0;
            L.gezaehlt++;
            fertig(L, g, "vorbei", "Verpasst");
          }
        }
        if (L.lage != "lauf") return;
        for (let i = Math.max(0, L.dran - 4); i < G.length; i++) {
          const g = G[i];
          const x = b * 0.3 + ((g.t - t) / g.takt) * Math.min(120, b * 0.17);
          if (x > b + 80) break;
          if (x < -90) {
            g.el?.remove();
            continue;
          }
          if (!g.el) {
            g.el = document.createElement("div");
            g.el.className = "sp-gondel g" + (i % 4);
            g.el.innerHTML = `<b>${g.c == " " ? '<span class="lz"></span>' : T.klar(g.c)}</b>`;
            if (g.wie) g.el.classList.add(g.wie);
            L.sp.append(g.el);
          }
          g.el.style.transform = `translateX(${x.toFixed(1)}px)`;
        }
        const g = G[L.dran];
        if (g) {
          // Das Licht an der Station leuchtet bei jedem Schlag
          const p = Math.abs((((g.t - t) / g.takt + 0.5) % 1) - 0.5);
          L.licht.style.opacity = p < 0.14 ? 1 : 0.15;
        }
      });
    },
    taste(L, k) {
      if (k == "Backspace") return;
      const g = L.gondeln[L.dran];
      if (!g || L.t == null) return;
      T.uhr(L);
      const d = (L.t - g.t) / g.takt;
      if (d < -0.75) return sage(L, "Warte, bis die Gondel an der Station ist.");
      if (k != g.c) {
        L.tast.druck(k, false);
        if (g.schon) return;
        g.schon = true;
        T.falsch(L, g.c, k, L.gondeln[L.dran + 1]?.c, L.gondeln[L.dran - 1]?.c);
        g.el?.classList.add("nein");
        return;
      }
      L.tast.druck(k, true);
      L.gezaehlt++;
      const gut = Math.abs(d) < 0.32;
      if (gut && !g.schon) {
        L.punkt++;
        L.zahl.textContent = L.punkt;
      } else if (!g.schon) {
        L.daneben = (L.daneben || 0) + 1;
        if (L.daneben % 3 == 0) {
          L.fehler++;
          T.ziele(L);
        }
      }
      T.richtig(L, k);
      fertig(
        L,
        g,
        gut ? "gut" : "ok",
        gut ? (Math.abs(d) < 0.14 ? "Genau!" : "Gut!") : d < 0 ? "Etwas zu früh" : "Etwas zu spät",
      );
    },
    halt,
  });

  const sage = (L, t) => {
    L.sagt.textContent = t;
  };
  function fertig(L, g, wie, t) {
    g.wie = wie;
    g.el?.classList.add(wie);
    sage(L, t);
    L.dran++;
    T.spur(L, L.dran / L.gondeln.length);
    T.werte(L);
    T.ziele(L);
    if (L.dran >= L.gondeln.length) {
      return setTimeout(
        () =>
          T.ende(L, {
            spiel: true,
            zeile: `<b>${L.punkt} von ${L.gondeln.length}</b> Anschlägen genau im Takt.`,
          }),
        500,
      );
    }
    T.zeige(L, L.gondeln[L.dran].c);
  }

  /* ---------- Schatztruhe ---------- */
  const schloss = (x, i) =>
    `<g class="tr-schloss" data-i="${i}" transform="translate(${x} 214)"><path class="tr-buegel" d="M-11-6V-17a11 11 0 0 1 22 0V-6" fill="none" stroke="#11181b" stroke-width="7"/><rect x="-19" y="-8" width="38" height="32" rx="6" fill="#c3ccd1" stroke="#11181b" stroke-width="4"/><circle cy="5" r="4.5"/><path d="M0 6v9" stroke="#11181b" stroke-width="4"/></g>`;
  const TRUHE = `<svg viewBox="0 0 420 320" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><g class="tr-strahlen">${Array.from({ length: 12 }, (_, i) => `<path d="M210 150L${(210 + 260 * Math.cos((i * Math.PI) / 6)).toFixed(0)} ${(150 + 260 * Math.sin((i * Math.PI) / 6)).toFixed(0)}" stroke="#ffe14d" stroke-width="26"/>`).join("")}</g><rect x="60" y="130" width="300" height="60" fill="#3a2414"/><image class="tr-nuss" href="bilder/tippen/nuss-gold.svg" x="155" y="70" width="110" height="150"/><g class="tr-deckel"><path d="M46 160Q46 66 210 66T374 160Z" fill="#c98a4b" stroke="#11181b" stroke-width="6"/><path d="M86 160Q90 92 128 76M334 160Q330 92 292 76" fill="none" stroke="#11181b" stroke-width="20"/><path d="M86 160Q90 92 128 76M334 160Q330 92 292 76" fill="none" stroke="#ffd21f" stroke-width="10"/></g><rect x="46" y="160" width="328" height="142" rx="6" fill="#a8642c" stroke="#11181b" stroke-width="6"/><path d="M50 206H370M50 254H370" stroke="#7a4a21" stroke-width="4"/><path d="M86 163V299M334 163V299" stroke="#11181b" stroke-width="20"/><path d="M86 163V299M334 163V299" stroke="#ffd21f" stroke-width="10"/>${[122, 166, 210, 254, 298].map(schloss).join("")}</svg>`;

  T.form("truhe", {
    bau(L) {
      L.umfang = L.s.runden.join("").length;
      L.gezaehlt = 0;
      L.i = 0;
      L.klemmt = 0;
      const sp = buehne(
        L,
        "truhe",
        `<div class="tr-bild">${TRUHE}</div><div class="tr-seite"><p class="tr-frage"></p><p class="tr-wort"></p><p class="tr-sagt" role="status"></p></div>`,
      );
      L.q = s => sp.querySelector(s);
      L.sp = sp;
      wort(L);
    },
    taste(L, k) {
      if (k == "Backspace" || L.wartet) return;
      T.uhr(L);
      const w = L.s.runden[L.i];
      const F = L.q(".tr-wort").children;
      if (k == w[L.n]) {
        F[L.n].className = "ok";
        F[L.n].textContent = k == " " ? "" : k;
        L.n++;
        L.gezaehlt++;
        T.richtig(L, k);
        if (L.n == w.length) auf(L);
        return;
      }
      T.falsch(L, w[L.n], k, w[L.n + 1], w[L.n - 1]);
      L.klemmt++;
      L.wartet = true;
      F[L.n].className = "nein";
      L.q(".tr-sagt").textContent = "Das Schloss klemmt. Das Wort beginnt von vorn.";
      setTimeout(() => {
        L.wartet = false;
        if (L.lage == "lauf") wort(L);
      }, 900);
    },
  });

  function wort(L) {
    const letztes = L.i == L.s.runden.length - 1;
    const w = L.s.runden[L.i];
    const B = TIPPSTAND.buchstaben();
    L.n = 0;
    L.q(".tr-frage").textContent = letztes
      ? "Das letzte Schloss: Wie heißt dein Passwort?"
      : `Schloss ${L.i + 1} von ${L.s.runden.length}`;
    // Beim Passwort stehen nur die Buchstaben da, die man auf dem Weg bekommen hat
    L.q(".tr-wort").innerHTML = [...w]
      .map(
        (c, i) => `<i${c == " " ? ' class="luecke"' : ""}>${c == " " ? "" : letztes && !B[i] ? "?" : c}</i>`,
      )
      .join("");
    if (letztes && B.some(b => !b))
      L.q(".tr-sagt").textContent = "Ein Fragezeichen? Schau in deinen Gipfelpass oder rate.";
  }

  function auf(L) {
    L.sp.querySelector(`.tr-schloss[data-i="${L.i}"]`).classList.add("offen");
    L.i++;
    T.spur(L, L.i / L.s.runden.length);
    if (L.i < L.s.runden.length) {
      L.q(".tr-sagt").textContent = "Klick! Das Schloss ist offen.";
      return wort(L);
    }
    L.sp.classList.add("offen");
    L.wartet = true;
    L.q(".tr-frage").textContent = "Die Goldene Nuss gehört dir!";
    L.q(".tr-wort").innerHTML = "";
    L.q(".tr-sagt").textContent = "Frieda macht einen Luftsprung, und Karl weint ein bisschen vor Freude.";
    const k = L.klemmt;
    setTimeout(() => {
      L.wartet = false;
      T.ende(L, {
        spiel: true,
        sterne: k < 2 ? 3 : k < 5 ? 2 : 1,
        zeile: k ? `Geklemmt hat es ${k} Mal.` : "Kein Schloss hat geklemmt!",
      });
    }, 4500);
  }
}

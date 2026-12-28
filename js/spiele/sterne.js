/* Sternenfänger: Eine Rakete fliegt auf einer Geraden oder Parabel. Die Gleichung muss so eingestellt werden,
   dass sie alle drei Sterne trifft.
   Sechs Himmel je Durchgang. Drei Sterne gibt es beim ersten Start, zwei beim zweiten, einen danach. */
SPIELE.neu({
  id: "sterne",
  fach: "m",
  titel: "Sternenfänger",
  stufe: "Klasse 8 bis 10",

  start(S) {
    const { z, aus, misch } = ZUFALL;
    const { de } = ANTWORT;
    const RUNDEN = 6;
    const U = 40;
    const XM = 6;
    const YM = 5;

    const ARTEN = {
      gerade: {
        name: "Geraden",
        stufe: "Klasse 8 und 9",
        regler: [
          ["m", "Steigung m", -3, 3, 0.5],
          ["t", "y-Abschnitt t", -5, 5, 1],
        ],
        start: { m: 1, t: 0 },
        f: p => x => p.m * x + p.t,
        text: p =>
          `y = ${p.m == 1 ? "" : p.m == -1 ? "−" : p.m == 0 ? "0 · " : de(p.m)}x${p.t ? (p.t < 0 ? " − " : " + ") + de(Math.abs(p.t)) : ""}`,
        neu: n => ({
          m: aus(n < 2 ? [1, 2, -1] : n < 4 ? [0.5, -0.5, -2, 1.5] : [-1.5, 2.5, -0.5, 3, -3, 0.5]),
          t: z(-3, 3),
        }),
        hinweis: (p, q) =>
          p.t == q.t
            ? "Die y-Achse triffst du richtig. Ändere die Steigung m."
            : p.m == q.m
              ? "Die Steigung stimmt schon. Verschiebe die Gerade mit t."
              : "Lies zuerst t ab: Wo muss die Gerade die y-Achse schneiden?",
        hilfe: (q, P) => {
          const [a, b] = P;
          const dx = b[0] - a[0];
          const dy = b[1] - a[1];
          return [
            `<path d="M${X(a[0])} ${Y(a[1])}H${X(b[0])}V${Y(b[1])}" class="dreieck"/>`,
            `Steigungsdreieck: ${dx} nach rechts und ${Math.abs(dy)} nach ${dy < 0 ? "unten" : "oben"}. Teile ${dy < 0 ? "−" : ""}${Math.abs(dy)} durch ${dx}, dann hast du m.`,
          ];
        },
      },

      parabel: {
        name: "Parabeln",
        stufe: "Klasse 9 und 10",
        regler: [
          ["a", "Faktor a", -2, 2, 0.5],
          ["u", "xₛ vom Scheitel", -5, 5, 1],
          ["v", "yₛ vom Scheitel", -5, 5, 1],
        ],
        start: { a: 1, u: 0, v: 0 },
        f: p => x => p.a * (x - p.u) ** 2 + p.v,
        text: p =>
          `y = ${p.a == 1 ? "" : p.a == -1 ? "−" : p.a == 0 ? "0 · " : de(p.a)}(x ${p.u < 0 ? "+" : "−"} ${Math.abs(p.u)})²${p.v ? (p.v < 0 ? " − " : " + ") + Math.abs(p.v) : ""}`,
        neu: n => {
          const a = aus(n < 2 ? [1] : n < 4 ? [-1, 0.5] : [-0.5, 2, -2, 0.5]);
          return { a, u: z(-3, 3), v: a > 0 ? z(-4, -1) : z(1, 4) };
        },
        hinweis: (p, q) =>
          p.u == q.u && p.v == q.v
            ? "Der Scheitel stimmt. Ändere den Faktor a."
            : p.u != q.u && p.v == q.v
              ? "Die Höhe des Scheitels passt. Verschiebe die Parabel nach links oder rechts."
              : p.u == q.u
                ? "Der Scheitel liegt an der richtigen Stelle auf der x-Achse. Ändere die Höhe."
                : "Such zuerst den Scheitel: Die Sterne liegen gleich weit links und rechts davon.",
        hilfe: q => [
          `<path d="M${X(q.u)} ${Y(-YM)}V${Y(YM)}" class="dreieck"/><circle cx="${X(q.u)}" cy="${Y(q.v)}" r="11" class="punkt"/>`,
          `Die gestrichelte Linie ist die Symmetrieachse. Der Scheitel liegt bei S(${de(q.u)} | ${de(q.v)}). Geh vom Scheitel 1 nach rechts: Wie weit geht es bis zur Parabel nach oben oder unten?`,
        ],
      },
    };

    const X = x => (x + XM + 0.5) * U;
    const Y = y => (YM + 0.5 - y) * U;
    const B = (2 * XM + 1) * U;
    const H = (2 * YM + 1) * U;
    let art = "gerade";
    let n = 0;
    let summe = 0;
    let takt = 0;

    const sternform = (x, y, i) =>
      `<g class="st" data-i="${i}" transform="translate(${X(x)} ${Y(y)})"><path d="M0-17L4.800-6 17-5 7.800 3 10.700 15 0 8.500-10.700 15-7.800 3-17-5-4.800-6Z"/></g>`.replace(
        /(\.\d)00/g,
        "$1",
      );

    const RAKETE =
      '<g class="rak" hidden><g transform="rotate(90) scale(.62)"><path d="M-9 26Q-16 44-6 56-4 48 0 64 4 48 6 56 16 44 9 26Z" fill="#ff9a2e"/><path d="M-13 6L-26 26V36L-12 30ZM13 6L26 26V36L12 30Z" fill="#e8483b"/><path d="M0-42Q17-22 15 8L11 30H-11L-15 8Q-17-22 0-42Z" fill="#fff"/><path d="M0-42Q10-31 13-16H-13Q-10-31 0-42Z" fill="#e8483b"/><circle cy="-3" r="7" fill="#8ed6f8"/></g></g>';

    const himmel =
      P => `<svg class="himmel" viewBox="0 0 ${B} ${H}" role="img" aria-label="Koordinatensystem mit Sternen bei ${P.map(p => `(${de(p[0])} | ${de(p[1])})`).join(", ")}"><rect x="-900" y="-400" width="2400" height="1400" fill="#17294f"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 173) % B}" cy="${(i * 97) % H}" r="${1 + (i % 3) * 0.5}" fill="#ffffff40"/>`).join("")}
<path d="${Array.from({ length: 2 * XM + 1 }, (_, i) => `M${X(i - XM)} 0V${H}`).join("")}${Array.from({ length: 2 * YM + 1 }, (_, i) => `M0 ${Y(i - YM)}H${B}`).join("")}" stroke="#ffffff2e" stroke-width="1.5"/>
<path d="M2 ${Y(0)}H${B - 6}M${B - 16} ${Y(0) - 7}L${B - 5} ${Y(0)} ${B - 16} ${Y(0) + 7}M${X(0)} ${H - 2}V6M${X(0) - 7} 16L${X(0)} 5 ${X(0) + 7} 16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g class="skala">${[-6, -4, -2, 2, 4].map(i => `<text x="${X(i)}" y="${Y(0) + 19}">${de(i)}</text>`).join("")}${[-4, -2, 2, 4].map(i => `<text x="${X(0) - 13}" y="${Y(i) + 5}">${de(i)}</text>`).join("")}<text x="${B - 10}" y="${Y(0) + 22}">x</text><text x="${X(0) + 15}" y="17">y</text></g>
<g class="alt"></g><g class="hilfslinie"></g><path class="spur"/>${P.map((p, i) => sternform(p[0], p[1], i)).join("")}${RAKETE}</svg>`;

    function anfang() {
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/sterne.svg" alt="">`,
        `<h2 tabindex="-1">Fang alle Sterne mit einem Flug!</h2><p>Stell die Gleichung so ein, dass die Rakete durch alle drei Sterne fliegt. Lies die Punkte zuerst ab und überleg, bevor du startest: Beim ersten Versuch gibt es die meisten Sterne.</p>
  ${SPIELE.wahl(
    "art",
    "Was fliegt die Rakete?",
    Object.entries(ARTEN).map(([k, a]) => [k, a.name, a.stufe]),
    art,
  )}<p class="knoepfe"><button type="button" class="los">Los geht’s</button></p>`,
        "#cdbcf3",
      );
      S.$(".los").onclick = () => {
        art = S.gewaehlt("art");
        neu();
      };
    }

    function neu() {
      n = 0;
      summe = 0;
      runde();
    }

    const stand = () =>
      S.stand(
        `<span>Himmel ${n + 1} von ${RUNDEN}</span><span aria-label="${summe} Sterne">${SPIELE.reihe("stern", 1, 1)} ${summe}</span>`,
      );

    // Zufällige Gleichung und drei Gitterpunkte darauf, bei Parabeln möglichst mit einem Paar gleicher Höhe
    function aufgabe() {
      for (;;) {
        const q = ARTEN[art].neu(n);
        const f = ARTEN[art].f(q);
        const L = [];
        for (let x = -XM; x <= XM; x++) {
          const y = f(x);
          if (Number.isInteger(y) && Math.abs(y) <= YM - (y < 0 ? 1 : 0) && !(x == 0 && y == 0)) {
            L.push([x, y]);
          }
        }
        if (L.length < 3) continue;
        let P;
        if (art == "gerade") {
          P = misch(L).slice(0, 3);
        } else {
          const paar = misch(L.filter(p => p[0] < q.u && L.some(r => r[0] == 2 * q.u - p[0])));
          if (!paar.length) continue;
          const p = paar[0];
          const rest = L.filter(
            r => r[0] != p[0] && r[0] != 2 * q.u - p[0] && (n < 3 || r[0] != q.u || L.length < 4),
          );
          if (!rest.length) continue;
          P = [p, [2 * q.u - p[0], p[1]], aus(rest)];
        }
        P.sort((a, b) => a[0] - b[0]);
        if (P[2][0] - P[0][0] < 2) continue;
        const s = ARTEN[art].start;
        if (Object.keys(q).every(k => q[k] == s[k])) continue;
        return [q, P];
      }
    }

    function runde() {
      const A = ARTEN[art];
      const [q, P] = aufgabe();
      const p = { ...A.start };
      let versuche = 0;
      let fliegt = false;
      let fertig = false;
      stand();
      S.brett(
        `<p class="nummer"><b>Deine Gleichung</b></p><p class="gleichung" role="status"></p><div class="stellen">${A.regler.map(([k, name, , , s]) => `<div role="group" aria-label="${name}"><span>${name}</span><button type="button" data-k="${k}" data-s="${-s}" aria-label="${name} kleiner">−</button><b data-w="${k}"></b><button type="button" data-k="${k}" data-s="${s}" aria-label="${name} größer">+</button></div>`).join("")}</div>
  <p class="knoepfe"><button type="button" class="hilfe">Hilfe</button></p><p class="tipp" role="status"></p>`,
        `<div class="bildfeld nacht">${himmel(P)}</div><div class="unten"><p class="meldung" role="status">Drei Sterne warten.</p><button type="button" class="weiter">Rakete starten</button></div>`,
        "#cdbcf3",
        "buehne",
      );
      const K = S.$(".weiter");
      const svg = S.$(".himmel");
      const M = S.$(".meldung");
      const zeig = () => {
        S.$(".gleichung").innerHTML = A.text(p);
        A.regler.forEach(([k, , a, b]) => {
          S.$(`[data-w="${k}"]`).textContent = de(p[k]);
          S.$$(`[data-k="${k}"]`).forEach(
            x => (x.disabled = fertig || fliegt || (+x.dataset.s < 0 ? p[k] <= a : p[k] >= b)),
          );
        });
      };
      S.$$("[data-k]").forEach(
        x =>
          (x.onclick = () => {
            if (fliegt || fertig) return;
            p[x.dataset.k] = Math.round((p[x.dataset.k] + +x.dataset.s) * 10) / 10;
            zeig();
            if (x.disabled) {
              S.$$(`[data-k="${x.dataset.k}"]`)
                .find(y => !y.disabled)
                ?.focus({ preventScroll: true });
            }
          }),
      );
      zeig();
      S.$("[data-k]").focus({ preventScroll: true });
      S.$(".hilfe").onclick = () => {
        const [bild, text] = A.hilfe(q, P);
        S.$(".hilfslinie").innerHTML = bild;
        S.$(".tipp").textContent = text;
        S.$(".hilfe").disabled = true;
      };
      K.onclick = () => {
        if (fliegt) return;
        fliegt = true;
        versuche++;
        zeig();
        K.disabled = true;
        M.className = "meldung";
        M.textContent = "Die Rakete fliegt …";
        const f = A.f(p);
        const R = S.$(".rak");
        const spur = S.$(".spur");
        const alt = spur.getAttribute("d");
        if (alt) S.$(".alt").innerHTML = `<path d="${alt}"/>`;
        spur.setAttribute("d", "");
        svg.querySelectorAll(".st").forEach(e => e.classList.remove("weg"));
        const a = -XM - 0.5;
        const b = XM + 0.5;
        const innen = y => Math.abs(y) <= YM + 0.7;
        let d = "";
        let vor = false;
        let x = a;
        const T0 = performance.now();
        const D = SPIELE.ruhig ? 1 : 2100;
        R.removeAttribute("hidden");
        const schritt = t => {
          const ziel = Math.min(b, a + ((b - a) * (t - T0)) / D);
          while (x < ziel) {
            x = Math.min(ziel, x + 0.04);
            const y = f(x);
            if (innen(y)) {
              d += (vor ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1);
              vor = true;
            } else {
              vor = false;
            }
            P.forEach((s, i) => {
              if (Math.abs(x - s[0]) <= 0.05 && Math.abs(f(s[0]) - s[1]) < 0.01) {
                svg.querySelector(`.st[data-i="${i}"]`).classList.add("weg");
              }
            });
          }
          spur.setAttribute("d", d);
          const y = f(x);
          const w = (Math.atan2(-(f(x + 0.02) - y), 0.02) * 180) / Math.PI;
          R.setAttribute("transform", `translate(${X(x)} ${Y(Math.max(-9, Math.min(9, y)))}) rotate(${w})`);
          if (x < b) {
            takt = requestAnimationFrame(schritt);
          } else {
            landung();
          }
        };
        takt = requestAnimationFrame(schritt);
      };
      function landung() {
        const f = A.f(p);
        const t = P.filter(s => Math.abs(f(s[0]) - s[1]) < 0.01).length;
        fliegt = false;
        S.$(".rak").setAttribute("hidden", "");
        K.disabled = false;
        if (t == 3) {
          fertig = true;
          const s = Math.max(1, 4 - versuche - (S.$(".hilfe").disabled ? 1 : 0));
          summe += s;
          stand();
          zeig();
          S.$(".hilfe").hidden = true;
          S.$(".tipp").textContent = "";
          M.className = "meldung gut";
          M.innerHTML = `${SPIELE.reihe("stern", s, 3)} <b>Alle Sterne gefangen!</b>`;
          K.textContent = n + 1 < RUNDEN ? "Nächster Himmel" : "Zum Ergebnis";
          K.onclick = () => {
            n++;
            if (n < RUNDEN) {
              runde();
            } else {
              schluss();
            }
          };
        } else {
          svg.querySelectorAll(".st").forEach(e => e.classList.remove("weg"));
          zeig();
          M.className = "meldung falsch";
          M.innerHTML = `<b>${t ? `${t} von 3 Sternen.` : "Vorbei!"}</b> ${A.hinweis(p, q)}`;
          K.textContent = "Noch einmal starten";
        }
        K.focus({ preventScroll: true });
      }
    }

    function schluss() {
      const m = RUNDEN * 3;
      S.stand("");
      S.brett(
        `<img class="deko" src="bilder/spiele/sterne.svg" alt="">`,
        `<h2 tabindex="-1">${summe >= 15 ? "Ein Flug wie auf Schienen!" : summe >= 10 ? "Gut gesteuert!" : "Alle Himmel geschafft!"}</h2><p class="gross-text">Du hast <b>${summe} von ${m} Sternen</b> geholt.</p><p>${art == "gerade" ? "Tipp: Zuerst t an der y-Achse ablesen, dann mit einem Steigungsdreieck m bestimmen." : "Tipp: Zuerst den Scheitel suchen. Dann vom Scheitel 1 nach rechts gehen: Der Höhenunterschied ist a."}</p>
  <p class="ziele"><a class="hell" href="mathe.html#${art == "gerade" ? "8-i-fun8" : "9-i-qua9"}">Zum Thema <small>${art == "gerade" ? "Lineare Funktionen" : "Quadratische Funktionen"}</small></a></p><p class="knoepfe"><button type="button" class="los">Noch einmal</button><button type="button" class="hell aus">Auswahl</button></p>`,
        "#cdbcf3",
      );
      S.$(".los").onclick = neu;
      S.$(".aus").onclick = anfang;
      S.$("h2").focus({ preventScroll: true });
    }

    anfang();
    return () => cancelAnimationFrame(takt);
  },
});

/* Spiele für Modul 2.8.1 (Das ist Kuhnst!), Stunde 8 bis 14. Aussehen: css/kuhnst-werkzeuge.css. Reihenfolge wie in den Stunden.

   kuh-flug       Bea Ziers Flugschule: Griffe ziehen, bis die Kurve durch alle Mücken läuft
   kuh-knoten     so wenige Knoten wie möglich auf einen Umriss setzen, Ecke oder rund
   kuh-rechnen    Formen verknüpfen: Vereinigung, Differenz, Überschneidung
   kuh-ideen      Genias Ideenmelkmaschine: Wörter sammeln und überraschend verbinden
   kuh-skizzen    sechs Ideen, sechsmal zwei Minuten: Uhr für die Skizzen auf Papier
   kuh-anprobe    das eigene Motiv auf Hoodie, Becher, Aufkleber … ansehen und beurteilen
   kuh-fladen     Kuhfladen-Bingo: Jede richtige Antwort bringt ein Feld auf der Wiese */
{
  const B = "bilder/kuhnst/";
  const F = "bilder/figuren/";
  const NS = "http://www.w3.org/2000/svg";
  const wackel = el => {
    if (!el) return;
    el.classList.remove("kw-wackel");
    void el.offsetWidth; // sonst läuft die Bewegung kein zweites Mal
    el.classList.add("kw-wackel");
  };
  const svgPunkt = (svg, e) => {
    const m = svg.getScreenCTM().inverse();
    return [e.clientX * m.a + m.e, e.clientY * m.d + m.f];
  };
  // Alle Seiten einer Stunde entstehen auf einmal. f(da) läuft bei jedem Umblättern und weiß, ob man gerade auf der Seite von el ist.
  // So kennt ein Spiel auch, was erst in den Schritten davor entstanden ist
  const beimBlaettern = (el, f) => {
    const neu = () => {
      if (!el.isConnected) return removeEventListener("folie", neu);
      f(!el.closest(".folie")?.hidden);
    };
    addEventListener("folie", neu);
  };

  /* ---------- Stunde 8: Flugschule ----------
     daten: { runden: [{ k: [[x, y], …] Knoten, soll: [[x, y], …] Griffe der Reihe nach, start: [[x, y], …], art: "r" oder "e" (mittlerer Knoten),
     text, gut }] } Die Fläche ist 600 x 360 groß */
  SPIELKASTEN("k28", "kuh-flug", {
    titel: "Beas Flugschule",
    tipps: d => [
      "Zieh an den blauen Kreisen. Wohin ein Griff zeigt, dort läuft die Kurve los. Je länger er ist, desto weiter beult sie sich aus.",
      "Die Knoten selbst bleiben liegen. Gelbe Mücken sind getroffen, graue noch nicht.",
      el => d.runden[el.dataset.r || 0].tipp,
    ],
    bau(el, d, gut, k) {
      const NAH = 17;
      let r = 0;
      let G = [];
      let M = [];
      let fertig = false;
      el.innerHTML = `<svg class="kw-flug" viewBox="0 0 600 360" role="group" aria-label="Flugbahn"><rect width="600" height="360" rx="8" fill="#cfeefc"/><path d="M0 330C140 306 320 330 600 312V360H0Z" fill="#a9d977"/><g class="pfahl"></g><g class="stangen"></g><path class="bahn"/><g class="muecken"></g><g class="knoten"></g><g class="griffe"></g><image class="bea" href="${B}bea-fliegt.svg" x="-46" y="-38" width="92" height="76"/></svg>${k.fuss(d.runden.length, "")}`;
      const q = s => el.querySelector(s);
      const svg = q("svg");
      const stueck = (K, H) => K.slice(1).map((p, i) => [K[i], H[i * 2], H[i * 2 + 1], p]);
      const punkt = (S, t) => {
        const u = 1 - t;
        return [0, 1].map(
          j => u * u * u * S[0][j] + 3 * u * u * t * S[1][j] + 3 * u * t * t * S[2][j] + t * t * t * S[3][j],
        );
      };
      const bahn = (K, H, n = 60) =>
        stueck(K, H).flatMap(S => Array.from({ length: n + 1 }, (_, i) => punkt(S, i / n)));
      const getroffen = () => {
        const P = bahn(d.runden[r].k, G, 90);
        return M.map(m => P.some(p => Math.hypot(p[0] - m[0], p[1] - m[1]) <= NAH));
      };
      const zeig = () => {
        const { k: K, art } = d.runden[r];
        q(".bahn").setAttribute(
          "d",
          "M" +
            K[0] +
            stueck(K, G)
              .map(S => `C${S[1]} ${S[2]} ${S[3]}`)
              .join(""),
        );
        q(".stangen").innerHTML = G.map((g, i) => {
          const p = K[(i + 1) >> 1];
          return `<path d="M${p}L${g}"/>`;
        }).join("");
        q(".knoten").innerHTML = K.map(
          (p, i) =>
            `<rect x="${p[0] - 8}" y="${p[1] - 8}" width="16" height="16"${!i || i == K.length - 1 || art == "e" ? ` transform="rotate(45 ${p})"` : ""}/>`,
        ).join("");
        [...q(".griffe").children].forEach((c, i) => {
          c.setAttribute("cx", G[i][0]);
          c.setAttribute("cy", G[i][1]);
        });
        const T = getroffen();
        [...q(".muecken").children].forEach((m, i) => m.classList.toggle("da", T[i]));
        const n = T.filter(Boolean).length;
        const los = q(".kw-losfliegen");
        if (n == M.length && !los) {
          k.melde("Alle Mücken liegen auf der Bahn. Lass Bea losfliegen!", "ja");
          k.weiter("Losfliegen", fliege);
          q(".sp-fuss .weiter").classList.add("kw-losfliegen");
        } else if (n < M.length) {
          los?.remove();
          k.melde(`${d.runden[r].text} <b>${n} von ${M.length}</b> Mücken`);
        }
      };
      const ziehe = (i, x, y) => {
        const { k: K, art } = d.runden[r];
        x = Math.max(8, Math.min(592, x));
        y = Math.max(8, Math.min(352, y));
        G[i] = [x, y];
        // Runder Knoten in der Mitte: Der andere Griff dreht sich mit, damit beide auf einer Geraden liegen
        const j = i == 1 ? 2 : i == 2 ? 1 : -1;
        if (art == "r" && j > 0 && G[j]) {
          const p = K[1];
          const l = Math.hypot(G[j][0] - p[0], G[j][1] - p[1]);
          const w = Math.hypot(x - p[0], y - p[1]) || 1;
          G[j] = [p[0] - ((x - p[0]) / w) * l, p[1] - ((y - p[1]) / w) * l].map(v => Math.round(v * 10) / 10);
        }
        zeig();
      };
      const neu = () => {
        const R = d.runden[r];
        fertig = false;
        el.dataset.r = r;
        G = R.start.map(p => [...p]);
        const P = stueck(R.k, R.soll);
        const n = P.length > 1 ? 3 : 5;
        M = P.flatMap(S => Array.from({ length: n }, (_, i) => punkt(S, (i + 0.8) / (n + 0.6))));
        q(".pfahl").innerHTML = R.art == "e" ? `<path d="M${R.k[1][0] - 7} ${R.k[1][1]}h14V340h-14Z"/>` : "";
        q(".muecken").innerHTML = M.map(
          ([x, y]) =>
            `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${NAH - 3}"/><path d="M-3 -3C-12 -14 -14 -4 -3 -1M3 -3C12 -14 14 -4 3 -1"/><ellipse rx="4" ry="6"/></g>`,
        ).join("");
        q(".griffe").innerHTML = G.map(
          (_, i) =>
            `<circle r="12" data-i="${i}" tabindex="0" role="slider" aria-label="Griff ${i + 1}, mit den Pfeiltasten verschieben" aria-valuetext=""/>`,
        ).join("");
        const b = q(".bea");
        b.style.display = "";
        b.setAttribute("transform", `translate(${R.k[0][0]} ${R.k[0][1]})`);
        zeig();
        k.passt();
      };
      function fliege() {
        if (fertig) return;
        fertig = true;
        el.querySelectorAll(".griffe circle").forEach(c => c.setAttribute("tabindex", -1));
        const P = bahn(d.runden[r].k, G, 60);
        const b = q(".bea");
        const ende = () => {
          q(".muecken").innerHTML = "";
          k.stand(++r);
          if (r == d.runden.length) {
            r--;
            k.melde(`${d.runden[r].gut} ${d.ende || ""}`, "ja");
            return gut();
          }
          k.melde(d.runden[r - 1].gut, "ja");
          k.weiter("Nächster Flug", neu);
        };
        if (k.ruhig()) return ende();
        const t0 = performance.now();
        const dauer = 900 + 800 * (d.runden[r].k.length - 1);
        const tu = t => {
          if (!el.isConnected) return;
          const a = Math.max(0, Math.min(1, (t - t0) / dauer));
          const i = Math.min(P.length - 2, Math.floor(a * (P.length - 1)));
          const [p, z] = [P[i], P[i + 1]];
          const w = (Math.atan2(z[1] - p[1], z[0] - p[0]) * 180) / Math.PI;
          b.setAttribute(
            "transform",
            `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${w.toFixed(1)})${Math.abs(w) > 90 ? " scale(1 -1)" : ""}`,
          );
          [...q(".muecken").children].forEach(m => {
            const [x, y] = m.getAttribute("transform").match(/[-\d.]+/g);
            if (Math.hypot(x - p[0], y - p[1]) < 30) m.style.display = "none";
          });
          a < 1 ? requestAnimationFrame(tu) : ende();
        };
        requestAnimationFrame(tu);
      }
      let zug = null;
      svg.onpointerdown = e => {
        if (fertig) return;
        const [x, y] = svgPunkt(svg, e);
        // Der nächste Griff zählt, auch wenn der Finger etwas daneben liegt
        const A = G.map((g, i) => [Math.hypot(g[0] - x, g[1] - y), i]).sort((a, b) => a[0] - b[0])[0];
        if (A[0] > 34) return;
        zug = A[1];
        try {
          svg.setPointerCapture(e.pointerId);
        } catch (x_) {
          // im Test gibt es den Zeiger nicht wirklich
        }
      };
      svg.onpointermove = e => zug != null && !fertig && ziehe(zug, ...svgPunkt(svg, e).map(Math.round));
      svg.onpointerup = svg.onpointercancel = () => (zug = null);
      svg.onkeydown = e => {
        const i = e.target.dataset?.i;
        const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (i == null || !s || fertig) return;
        e.preventDefault();
        e.stopPropagation();
        ziehe(+i, G[i][0] + s[0] * 10, G[i][1] + s[1] * 10);
      };
      neu();
      el.loese = () => {
        G = d.runden[r].soll.map(p => [...p]);
        zeig();
        q(".sp-fuss .weiter")?.click();
      };
    },
  });

  /* ---------- Stunde 8: Knoten sparen ----------
     daten: { formen: [{ name, d: Umriss, n: [[x, y, "e" oder "r"], …] nötige Knoten, mehr: [[x, y], …] überflüssige Stellen, gut }] }
     Die Fläche ist 300 x 260 groß. Alle Stellen müssen ungefähr auf dem Umriss liegen */
  SPIELKASTEN("k28", "kuh-knoten", {
    titel: "Weniger ist mehr",
    tipps: d => [
      "Ein Klick setzt einen runden Knoten, der zweite macht eine Ecke daraus, der dritte nimmt ihn wieder weg.",
      "Setz zuerst alle Ecken. Danach fehlen nur noch die Stellen, an denen die Rundung am weitesten nach außen reicht.",
      el => d.formen[el.dataset.r || 0].tipp || "",
    ],
    bau(el, d, gut, k) {
      let [r, fehler] = [0, 0];
      let P = [];
      el.innerHTML = `<div class="kw-knoten"><svg viewBox="0 0 300 260" role="group" aria-label="Umriss mit Stellen für Knoten"><path class="umriss"/><path class="linie"/><g class="stellen"></g></svg><div><p class="kw-auftrag"></p><ul class="kw-arten"><li><svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14"/></svg> runder Knoten</li><li><svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)"/></svg> Ecke</li></ul><p class="kw-zahl"></p></div></div>${k.fuss(d.formen.length, "")}`;
      const q = s => el.querySelector(s);
      const pr = document.createElement("button");
      pr.type = "button";
      pr.className = "weiter kw-pruef";
      pr.textContent = "Prüfen";
      const richtig = () => P.every(p => p.ist == p.soll);
      // Die Linie durch die gesetzten Knoten. Stimmt alles, liegt sie genau auf dem Umriss
      const linie = () => {
        const A = P.filter(p => p.ist);
        if (A.length < 2) return "";
        if (richtig()) return d.formen[r].d;
        return (
          "M" +
          [A[0].x, A[0].y] +
          A.map((a, i) => {
            const b = A[(i + 1) % A.length];
            const l = Math.hypot(a.x - b.x, a.y - b.y) * 0.38;
            const t = (p, j) => (p.ist == "e" ? p.t[j] : p.m);
            const [u, v] = [t(a, 1), t(b, 0)];
            return `C${(a.x + u[0] * l).toFixed(1)} ${(a.y + u[1] * l).toFixed(1)} ${(b.x - v[0] * l).toFixed(1)} ${(b.y - v[1] * l).toFixed(1)} ${b.x} ${b.y}`;
          }).join("") +
          "Z"
        );
      };
      const zeig = (fest = false) => {
        q(".linie").setAttribute("d", linie());
        q(".stellen").innerHTML = P.map(
          (p, i) =>
            `<g data-i="${i}" class="${p.ist ? "an" : ""}" ${fest ? "" : 'tabindex="0" role="button"'} aria-label="Stelle ${i + 1}: ${{ "": "kein Knoten", r: "runder Knoten", e: "Ecke" }[p.ist]}"><circle cx="${p.x}" cy="${p.y}" r="17" class="feld"/>${p.ist ? `<rect x="${p.x - 7.5}" y="${p.y - 7.5}" width="15" height="15"${p.ist == "e" ? ` transform="rotate(45 ${p.x} ${p.y})"` : ""}/>` : `<circle cx="${p.x}" cy="${p.y}" r="5.5"/>`}</g>`,
        ).join("");
        const n = P.filter(p => p.ist).length;
        q(".kw-zahl").innerHTML = `<b>${n}</b> Knoten`;
      };
      const neu = () => {
        const f = d.formen[r];
        el.dataset.r = r;
        q(".umriss").setAttribute("d", f.d);
        q(".kw-auftrag").innerHTML = `<b>${f.name}</b><br>Setz so wenige Knoten wie möglich.`;
        const w = document.createElementNS(NS, "path");
        w.setAttribute("d", f.d);
        const L = w.getTotalLength();
        const bei = s => {
          const o = w.getPointAtLength(((s % L) + L) % L);
          return [o.x, o.y];
        };
        const richtung = (a, b) => {
          const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
        };
        P = [...f.n, ...f.mehr.map(p => [...p, ""])]
          .map(([x, y, soll]) => {
            let [s, ab] = [0, 1e9];
            for (let i = 0; i < 600; i++) {
              const o = bei((i / 600) * L);
              const a = Math.hypot(o[0] - x, o[1] - y);
              if (a < ab) [s, ab] = [(i / 600) * L, a];
            }
            const o = soll ? [x, y] : bei(s);
            const t = [richtung(bei(s - 7), bei(s - 1)), richtung(bei(s + 1), bei(s + 7))];
            return {
              x: Math.round(o[0] * 10) / 10,
              y: Math.round(o[1] * 10) / 10,
              s,
              soll,
              ist: "",
              t,
              m: richtung(bei(s - 5), bei(s + 5)),
            };
          })
          .sort((a, b) => a.s - b.s);
        k.melde("Klick auf eine Stelle: einmal rund, zweimal Ecke, dreimal leer.");
        zeig();
        q(".sp-fuss").append(pr);
        k.passt();
      };
      const setze = i => {
        P[i].ist = { "": "r", r: "e", e: "" }[P[i].ist];
        zeig();
        q(`[data-i="${i}"]`).focus({ preventScroll: true });
      };
      const pruefe = () => {
        const f = d.formen[r];
        if (!richtig()) {
          fehler++;
          const fehlt = P.some(p => p.soll && !p.ist);
          const zuviel = P.filter(p => p.ist && !p.soll).length;
          const art = P.some(p => p.ist && p.soll && p.ist != p.soll);
          return k.melde(
            fehlt
              ? "An einer wichtigen Stelle fehlt noch ein Knoten. Schau, wo die Linie vom Umriss abweicht."
              : art
                ? "Die Stellen passen, aber eine Art stimmt nicht. Musst du beim Nachfahren plötzlich die Richtung ändern? Dann ist es eine Ecke."
                : `Die Form stimmt, aber es geht mit weniger. ${zuviel == 1 ? "Ein Knoten ist" : `${zuviel} Knoten sind`} überflüssig.`,
            "nein",
          );
        }
        pr.remove();
        zeig(true);
        k.stand(++r);
        if (r == d.formen.length) {
          k.melde(`${k.sterne(1 - fehler * 0.08)} ${f.gut} ${d.ende || ""}`, "ja");
          return gut();
        }
        k.melde(f.gut, "ja");
        k.weiter("Nächste Form", neu);
      };
      pr.onclick = pruefe;
      const G = q(".stellen");
      G.onclick = e => {
        const g = e.target.closest("g[tabindex]");
        if (g) setze(+g.dataset.i);
      };
      G.onkeydown = e => {
        if (e.key != "Enter" && e.key != " ") return;
        const g = e.target.closest("g[tabindex]");
        if (!g) return;
        e.preventDefault();
        setze(+g.dataset.i);
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.formen.length; s++) {
          P.forEach(p => (p.ist = p.soll));
          pruefe();
          q(".sp-fuss .weiter:not(.kw-pruef)")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 9: Formen-Rechner ----------
     daten: { runden: [{ name, formen: { A: Pfad, B: Pfad, C: Pfad }, start: ["B", "A"], ziel: ["A", "-", "B", "+", "C"], gut }] }
     Gerechnet wird von links nach rechts. + Vereinigung, - Differenz, & Überschneidung. Die Fläche ist 300 x 200 groß */
  SPIELKASTEN("k28", "kuh-rechnen", {
    titel: "Formen-Rechner",
    tipps: d => [
      "Vereinigung ist wie Plus, Differenz wie Minus. Die Überschneidung behält nur, was doppelt bedeckt ist.",
      "Bei Minus kommt es auf die Reihenfolge an: Was vorne steht, bleibt übrig. Mit ⇄ tauschst du die beiden ersten.",
      el => d.runden[el.dataset.r || 0].tipp || "",
    ],
    bau(el, d, gut, k) {
      const FARBE = { A: "#8ed6f8", B: "#ffd21f", C: "#f59ab5" };
      const OP = {
        "+": ["Vereinigung", "source-over"],
        "-": ["Differenz", "destination-out"],
        "&": ["Überschneidung", "destination-in"],
      };
      const ZEICHEN = { "+": "+", "-": "−", "&": "∩" };
      let [r, fehler] = [0, 0];
      let A = [];
      let schonMal = new Set();
      el.innerHTML = `<div class="kw-rechnen"><figure><canvas width="600" height="400" data-c="ziel" role="img" aria-label="Ziel"></canvas><figcaption>Das soll herauskommen</figcaption></figure><figure><canvas width="600" height="400" data-c="ist" role="img" aria-label="Dein Ergebnis"></canvas><figcaption>Dein Ergebnis</figcaption></figure></div><div class="kw-term"></div><p class="kw-legende"><span><b>+</b> Vereinigung</span> <span><b>−</b> Differenz</span> <span><b>∩</b> Überschneidung</span> <span><b>⇄</b> tauschen</span></p>${k.fuss(d.runden.length, "")}`;
      const q = s => el.querySelector(s);
      const fuelle = (g, f, c, op) => {
        g.globalCompositeOperation = op;
        g.fillStyle = c;
        g.fill(new Path2D(d.runden[r].formen[f]), "evenodd");
      };
      const rechne = (T, farbe) => {
        const c = KUHNST.leinwand(600, 400);
        const g = c.getContext("2d", { willReadFrequently: true });
        g.scale(2, 2);
        fuelle(g, T[0], farbe, "source-over");
        for (let i = 1; i < T.length; i += 2) if (T[i]) fuelle(g, T[i + 1], farbe, OP[T[i]][1]);
        return c;
      };
      const gleich = (a, b) => {
        const [x, y] = [a, b].map(c => c.getContext("2d").getImageData(0, 0, 600, 400).data);
        let [n, voll] = [0, 0];
        for (let i = 3; i < x.length; i += 4) {
          if (x[i] > 127 != y[i] > 127) n++;
          if (y[i] > 127) voll++;
        }
        return n < voll * 0.012;
      };
      const male = () => {
        const R = d.runden[r];
        const z = q("[data-c=ziel]").getContext("2d");
        z.clearRect(0, 0, 600, 400);
        z.drawImage(rechne(R.ziel, "#22303c"), 0, 0);
        const g = q("[data-c=ist]").getContext("2d");
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, 600, 400);
        const voll = A.every(Boolean);
        if (voll) g.drawImage(rechne(A, "#3aa01e"), 0, 0);
        g.scale(2, 2);
        for (let i = 0; i < A.length; i += 2) {
          const f = new Path2D(R.formen[A[i]]);
          if (!voll) {
            g.globalAlpha = 0.8;
            g.fillStyle = FARBE[A[i]];
            g.fill(f, "evenodd");
            g.globalAlpha = 1;
          }
          g.lineWidth = 2.5;
          g.strokeStyle = "#11181b";
          g.setLineDash(voll ? [6, 6] : []);
          g.stroke(f);
        }
        q(".kw-term").innerHTML = A.map((x, i) =>
          i % 2
            ? `<span class="kw-op" role="group" aria-label="Verknüpfung ${(i + 1) / 2}">${Object.entries(OP)
                .map(
                  ([o, [n]]) =>
                    `<button type="button" data-o="${i}${o}" aria-pressed="${x == o}" aria-label="${n}">${ZEICHEN[o]}</button>`,
                )
                .join("")}</span>`
            : `<span class="kw-form"><svg viewBox="0 0 300 200" aria-label="Form ${x}"><path d="${R.formen[x]}" fill="${FARBE[x]}" fill-rule="evenodd" stroke="#11181b" stroke-width="6"/></svg>${i == 0 ? '<button type="button" class="kw-tausch" aria-label="Die beiden ersten tauschen">⇄</button>' : ""}</span>`,
        ).join("");
        if (!voll) return;
        if (gleich(rechne(A, "#000"), rechne(R.ziel, "#000"))) {
          el.querySelectorAll(".kw-term button").forEach(b => (b.disabled = true));
          const t = `${R.gut}`;
          k.stand(r + 1);
          if (r + 1 == d.runden.length) {
            k.melde(`${k.sterne(1 - fehler * 0.06)} ${t} ${d.ende || ""}`, "ja");
            return gut();
          }
          k.melde(t, "ja");
          return k.weiter("Nächste Form", () => {
            r++;
            neu();
          });
        }
        const s = A.join("");
        if (!schonMal.has(s)) fehler++;
        schonMal.add(s);
        k.melde("Das ist noch etwas anderes. Probier ein anderes Zeichen oder tausch die Reihenfolge.");
      };
      const neu = () => {
        const R = d.runden[r];
        el.dataset.r = r;
        schonMal = new Set();
        A = R.start.flatMap((f, i) => (i ? ["", f] : [f]));
        k.melde(
          `<b>${R.name}:</b> ${A.length > 3 ? "Zwei Rechnungen nacheinander, von links nach rechts." : "Welche Verknüpfung passt?"}`,
        );
        male();
        k.passt();
      };
      q(".kw-term").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (b.classList.contains("kw-tausch")) [A[0], A[2]] = [A[2], A[0]];
        else A[+b.dataset.o[0]] = b.dataset.o[1];
        const was = b.dataset.o;
        male();
        el.querySelector(was ? `[data-o="${was}"]:not(:disabled)` : ".kw-tausch:not(:disabled)")?.focus({
          preventScroll: true,
        });
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          A = [...d.runden[r].ziel];
          male();
          q(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 11: Ideenmelkmaschine ----------
     daten: { spalten: [[Überschrift, [Vorschläge]], …], kniffe: [Texte], wenigstens: 8, behalte: 6 }
     Wörter und behaltene Ideen stehen in TAFEL.d.ideen, damit die nächsten Schritte sie kennen */
  SPIELKASTEN("k28", "kuh-ideen", {
    titel: "Genias Ideenmelkmaschine",
    tipps: () => [
      "Denk an euer letztes Jahr: Was war lustig, was war schwer, worüber redet ihr noch in zehn Jahren?",
      "Die Kombination darf verrückt sein. Ein Turnschuh und eine Kirchturmuhr ergeben vielleicht einen Schuh, der auf fünf vor zwölf steht.",
    ],
    bau(el, d, gut, k) {
      const I = TAFEL.d.ideen;
      I.worte = d.spalten.map((_, i) => I.worte?.[i] || []);
      I.paare ||= [];
      let neu = null;
      const esc = t =>
        String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
      const zahl = () => I.worte.flat().length;
      const sammeln = () => {
        el.innerHTML = `<div class="kw-sammeln">${d.spalten.map(([t, V], i) => `<form data-i="${i}"><label>${t}<input type="text" maxlength="24" autocomplete="off" placeholder="Wort eintippen, Enter"></label><p class="kw-chips" data-w></p><p class="kw-chips idee">${V.map(v => `<button type="button" data-v="${esc(v)}">+ ${v}</button>`).join("")}</p></form>`).join("")}</div>${k.fuss(0, "")}`;
        const zeig = () => {
          el.querySelectorAll("[data-w]").forEach(
            (p, i) =>
              (p.innerHTML = I.worte[i]
                .map(
                  (w, j) =>
                    `<button type="button" data-weg="${i}.${j}" aria-label="${esc(w)} entfernen">${esc(w)} ×</button>`,
                )
                .join("")),
          );
          el.querySelectorAll("[data-v]").forEach(b => (b.hidden = I.worte.flat().includes(b.dataset.v)));
          const n = zahl();
          k.melde(
            n < d.wenigstens
              ? `Sammelt Wörter, allein oder zu zweit. Noch <b>${d.wenigstens - n}</b>, dann läuft die Maschine an.`
              : `<b>${n} Wörter</b>. Es dürfen gern mehr werden.`,
            n < d.wenigstens ? "" : "ja",
          );
          el.querySelector(".sp-fuss .weiter")?.remove();
          if (n >= d.wenigstens) k.weiter("Maschine anwerfen", melken);
          TAFEL.merke();
        };
        el.onsubmit = e => {
          e.preventDefault();
          const f = e.target;
          const w = f.querySelector("input").value.trim();
          if (w && !I.worte[f.dataset.i].includes(w)) I.worte[f.dataset.i].push(w);
          zeig();
          f.querySelector("input").value = "";
          f.querySelector("input").focus({ preventScroll: true });
        };
        el.onclick = e => {
          const b = e.target.closest("button");
          if (!b) return;
          if (b.dataset.v) I.worte[b.closest("form").dataset.i].push(b.dataset.v);
          else if (b.dataset.weg) {
            const [i, j] = b.dataset.weg.split(".");
            I.worte[i].splice(j, 1);
          } else return;
          zeig();
        };
        zeig();
        k.passt();
      };
      const wuerfel = A => A[Math.floor(Math.random() * A.length)];
      const melke = () => {
        const S = I.worte.map((w, i) => [w, i]).filter(([w]) => w.length);
        const [a, b] = S.length > 1 ? k.misch(S).slice(0, 2) : [S[0], S[0]];
        for (let v = 0; v < 12; v++) {
          neu = [wuerfel(a[0]), wuerfel(b[0]), wuerfel(d.kniffe)];
          if (neu[0] != neu[1] && !I.paare.some(p => p[0] == neu[0] && p[1] == neu[1])) break;
        }
      };
      const melken = () => {
        el.onsubmit = null;
        el.innerHTML = `<div class="kw-melken"><img src="${B}melkmaschine.svg" alt="Genia an der Ideenmelkmaschine"><div class="kw-idee" aria-live="polite"></div></div><ol class="kw-eimer"></ol>${k.fuss(d.behalte, "")}`;
        const zeig = () => {
          const fertig = I.paare.length >= d.behalte;
          el.querySelector(".kw-eimer").innerHTML = I.paare
            .map(
              ([a, b, c], i) =>
                `<li><b>${esc(a)} + ${esc(b)}</b> ${esc(c)}${fertig ? "" : `<button type="button" data-raus="${i}" aria-label="Idee ${i + 1} wegwerfen">×</button>`}</li>`,
            )
            .join("");
          el.querySelector(".kw-idee").innerHTML = fertig
            ? "<p><b>Der Eimer ist voll.</b><br>Im nächsten Schritt zeichnest du zu jeder Idee eine schnelle Skizze.</p>"
            : `<p class="kw-paar"><span>${esc(neu[0])}</span><i>+</i><span>${esc(neu[1])}</span></p><p class="kw-kniff">${esc(neu[2])}</p><p class="ziele"><button type="button" class="laden" data-ja>Behalten</button><button type="button" class="hell" data-nein>Weitermelken</button></p>`;
          k.stand(I.paare.length);
          k.melde(
            fertig
              ? "Sechs Ideen. Keine davon muss gut sein, eine genügt."
              : `Such dir <b>${d.behalte}</b> Ideen aus, die du zeichnen könntest.`,
            fertig ? "ja" : "",
          );
          if (!fertig) k.weiter("Mehr Wörter", sammeln);
          TAFEL.merke();
          if (fertig) gut();
        };
        el.onclick = e => {
          const b = e.target.closest("button");
          if (!b) return;
          if ("ja" in b.dataset) I.paare.push(neu);
          else if (b.dataset.raus) return (I.paare.splice(b.dataset.raus, 1), zeig());
          else if (!("nein" in b.dataset)) return;
          melke();
          zeig();
          el.querySelector("[data-nein]")?.focus({ preventScroll: true });
        };
        melke();
        zeig();
        k.passt();
      };
      sammeln();
      if (I.paare.length >= d.behalte && zahl() >= d.wenigstens) melken();
      el.loese = () => {
        d.spalten.forEach(([, V], i) => V.forEach(v => I.worte[i].includes(v) || I.worte[i].push(v)));
        melken();
        for (let s = 0; s < 40 && I.paare.length < d.behalte; s++) el.querySelector("[data-ja]").click();
      };
    },
  });

  /* ---------- Stunde 11: Uhr für sechs Skizzen ----------
     daten: { minuten: 2, blatt: Adresse vom Skizzenblatt (PDF) } */
  SPIELKASTEN("k28", "kuh-skizzen", {
    titel: "Sechs Skizzen",
    tipps: () => [
      "Zeichne den Umriss und lass alles weg, was man nicht unbedingt braucht. Radieren ist verboten.",
      "Dir fällt nichts ein? Dann zeichne eines der beiden Wörter und versteck das andere darin.",
    ],
    bau(el, d, gut, k) {
      // Ohne Ideen aus der Maschine: sechs Wege, eine einzige Idee zu zeichnen
      const SONST = [
        "deine erste Idee",
        "das Gegenteil davon",
        "nur aus Kreisen",
        "nur aus geraden Linien",
        "mit einer versteckten Zahl",
        "so einfach wie ein Verkehrsschild",
      ].map(t => [t, "", ""]);
      const ideen = () => (TAFEL.d.ideen.paare?.length ? TAFEL.d.ideen.paare.slice(0, 6) : SONST);
      let P = ideen();
      const ganz = d.minuten * 60;
      let [i, rest, uhr] = [0, ganz, 0];
      const esc = t =>
        String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
      el.innerHTML = `<div class="kw-uhr"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><path/></svg><b role="timer"></b></div><div class="kw-skizze"><small></small><p></p></div><p class="ziele"><button type="button" class="laden" data-los>Start</button><button type="button" class="hell" data-vor>Nächste Idee</button>${d.blatt ? `<a class="hell" href="${d.blatt}" target="_blank" rel="noopener">Skizzenblatt (PDF)</a>` : ""}</p>${k.fuss(P.length, "Papier und Stift bereit? Zeichne zu jeder Idee <b>eine</b> Skizze.")}`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        const w = (1 - rest / ganz) * 2 * Math.PI;
        const [x, y] = [60 + 52 * Math.sin(w), 60 - 52 * Math.cos(w)];
        q(".kw-uhr path").setAttribute(
          "d",
          rest <= 0 ? "" : `M60 60V8A52 52 0 ${w > Math.PI ? 0 : 1} 0 ${x.toFixed(2)} ${y.toFixed(2)}Z`,
        );
        if (rest == ganz) q(".kw-uhr path").setAttribute("d", "M60 8A52 52 0 1 0 60.01 8Z");
        q("[role=timer]").textContent = `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, "0")}`;
        const p = P[i];
        q(".kw-skizze small").textContent = `Skizze ${i + 1} von ${P.length}`;
        q(".kw-skizze p").innerHTML =
          `<b>${esc(p[0])}${p[1] ? ` + ${esc(p[1])}` : ""}</b>${p[2] ? `<br>${esc(p[2])}` : ""}`;
      };
      const halt = () => {
        clearInterval(uhr);
        uhr = 0;
        q("[data-los]").textContent = rest < ganz ? "Weiter" : "Start";
      };
      const vor = () => {
        k.stand(i + 1);
        if (i + 1 == P.length) {
          halt();
          el.querySelectorAll(".ziele button").forEach(b => (b.disabled = true));
          k.melde("Stifte weg! Sechs Skizzen in zwölf Minuten. Jetzt dürfen andere raten.", "ja");
          return gut();
        }
        i++;
        rest = ganz;
        zeig();
      };
      const tick = () => {
        if (!el.isConnected) return halt();
        if (--rest <= 0) {
          k.melde("Zeit um! Weiter mit der nächsten Skizze, auch wenn die letzte nicht fertig ist.");
          vor();
        }
        zeig();
      };
      q("[data-los]").onclick = () => {
        if (uhr) return halt();
        uhr = setInterval(tick, 1000);
        q("[data-los]").textContent = "Pause";
      };
      q("[data-vor]").onclick = vor;
      zeig();
      beimBlaettern(el, da => {
        if (!da) return uhr && halt(); // wer weiterblättert, hält die Uhr an
        if (i || rest < ganz) return;
        P = ideen();
        q(".sp-fuss").outerHTML = k.fuss(
          P.length,
          "Papier und Stift bereit? Zeichne zu jeder Idee <b>eine</b> Skizze.",
        );
        zeig();
      });
      el.loese = () => P.forEach(vor);
    },
  });

  /* ---------- Stunde 13: Anprobe ----------
     Nimmt das Motiv aus der Vektorwerkstatt oder eine eigene Datei (TAFEL.motiv), sonst ein Beispiel */
  const HOODIE =
    "M66 34C42 40 28 62 16 114L42 122L54 90V144H146V90L158 122L184 114C172 62 158 40 134 34C122 24 78 24 66 34Z";
  const KAPUZE = "M66 34C70 14 130 14 134 34C126 50 114 58 100 62C86 58 74 50 66 34Z";
  const hoodie = (u, f, m = "motiv") =>
    `<svg viewBox="8 8 184 144"><path d="${HOODIE}" fill="${f}"/><path d="${KAPUZE}" fill="${f}"/><path d="M78 35C84 26 116 26 122 35C116 46 108 50 100 53C92 50 84 46 78 35Z" fill="#11181b"/><image class="${m}" href="${u}" x="74" y="64" width="52" height="52"/></svg>`;
  SPIELKASTEN("k28", "kuh-anprobe", {
    titel: "Die Anprobe",
    tipps: () => [
      "Schau zuerst auf den kleinsten Ort, den Browser-Tab. Was du dort nicht erkennst, ist zu klein gezeichnet.",
      "Dein Motiv verschwindet auf dem dunklen Stoff? Dann hilft eine helle Außenhülle wie bei Stiftanies Aufkleber.",
    ],
    bau(el, d, gut, k) {
      const ORTE = [
        ["Dunkler Hoodie", u => hoodie(u, "#22303c")],
        ["Heller Hoodie", u => hoodie(u, "#eef1ee")],
        ["Aufkleber", u => `<span class="kw-auf kleber"><img class="motiv" src="${u}" alt=""></span>`],
        [
          "Kopie aus dem Sekretariat",
          u => `<span class="kw-auf kopie"><img class="motiv" src="${u}" alt=""></span>`,
        ],
        [
          "Browser-Tab, 16 Pixel",
          u => `<span class="kw-auf tab"><img class="motiv" src="${u}" alt=""><i>Abschluss 2027</i></span>`,
        ],
        [
          "Banner, 50 Meter entfernt",
          u => `<span class="kw-auf fern"><i></i><img class="motiv" src="${u}" alt=""></span>`,
        ],
      ];
      const W = ORTE.map(() => null);
      let u = "";
      el.innerHTML = `<label class="dateifeld"><span></span> <input type="file" accept=".svg,.png,image/svg+xml,image/png"></label><div class="kw-orte"></div>${k.fuss(ORTE.length, "Beurteile dein Motiv an jedem Ort.")}`;
      const q = s => el.querySelector(s);
      // Ein neues Motiv wird auch neu beurteilt
      const hole = () => {
        const m = TAFEL.motiv();
        const jetzt = m || "bilder/werkstatt/beispiel-motiv.svg";
        if (jetzt == u) return;
        u = jetzt;
        W.fill(null);
        q(".dateifeld span").textContent = m
          ? "Das ist dein Motiv. Andere Datei (SVG oder PNG):"
          : "Noch hängt hier ein Beispiel. Dein Motiv (SVG oder PNG):";
        k.melde("Beurteile dein Motiv an jedem Ort.");
        zeig();
      };
      const zeig = () => {
        q(".kw-orte").innerHTML = ORTE.map(
          ([n, f], i) =>
            `<figure class="${W[i] == null ? "" : W[i] ? "gehts" : "gehtnicht"}"><div>${f(u)}</div><figcaption>${n}</figcaption><span role="group" aria-label="${n}"><button type="button" data-w="${i}.1" aria-pressed="${W[i] === 1}">passt</button><button type="button" data-w="${i}.0" aria-pressed="${W[i] === 0}">geht besser</button></span></figure>`,
        ).join("");
        const da = W.filter(x => x != null).length;
        k.stand(da);
        if (da < ORTE.length) return;
        const S = ORTE.filter((_, i) => W[i] === 0).map(o => o[0]);
        const rat = {
          "Dunkler Hoodie": "eine helle Außenhülle",
          "Heller Hoodie": "eine dunkle Kontur",
          Aufkleber: "ein klarer Rand",
          "Kopie aus dem Sekretariat": "mehr Unterschied zwischen hell und dunkel",
          "Browser-Tab, 16 Pixel": "weniger Einzelheiten",
          "Banner, 50 Meter entfernt": "größere Formen und weniger Text",
        };
        k.melde(
          S.length
            ? `Das hilft jetzt: ${[...new Set(S.map(s => rat[s]))].join(", ")}. Geh zurück zum letzten Schritt und verbessere dein Motiv.`
            : "Es funktioniert überall? Dann zeig es jemandem, der sehr streng ist.",
          "ja",
        );
        TAFEL.d.anprobe = S;
        TAFEL.merke();
        gut();
      };
      q(".kw-orte").onclick = e => {
        const w = e.target.dataset?.w;
        if (!w) return;
        const [i, x] = w.split(".").map(Number);
        W[i] = x;
        zeig();
        q(`[data-w="${w}"]`).focus({ preventScroll: true });
      };
      q("[type=file]").onchange = e => {
        const f = e.target.files[0];
        if (!f) return;
        TAFEL.motivAus(f).then(hole, () =>
          k.melde("Diese Datei lässt sich nicht öffnen. Speichere dein Motiv als SVG oder PNG.", "nein"),
        );
      };
      hole();
      beimBlaettern(el, da => da && hole());
      el.loese = () => ORTE.forEach((_, i) => q(`[data-w="${i}.1"]`).click());
    },
  });

  /* ---------- Stunde 14: Kuhfladen-Bingo ----------
     daten: { fragen: [[Frage, ["falsch", "*richtig", …], Erklärung], …] } Das Feld hat 4 x 4 Kästchen */
  SPIELKASTEN("k28", "kuh-fladen", {
    titel: "Kuhfladen-Bingo",
    tipps: () => [
      "Zwei Antworten sind falsch. Streich in Gedanken zuerst die, die sicher nicht stimmt.",
      "Was du nicht mehr weißt, steht in der passenden Stunde oder auf dem Spickzettel.",
    ],
    bau(el, d, gut, k) {
      const N = 16;
      const FR = d.fragen;
      const mein = new Set();
      let [i, richtig, darf] = [0, 0, false];
      el.innerHTML = `<div class="kw-bingo"><div class="kw-wiese" role="group" aria-label="Wiese mit 16 Feldern">${Array.from({ length: N }, (_, j) => `<button type="button" data-f="${j}" aria-label="Feld ${j + 1}">${j + 1}</button>`).join("")}<img class="kw-laeuft" src="${B}fina-geht.svg" alt=""></div><div class="kw-frage" aria-live="polite"></div></div>${k.fuss(FR.length, "")}`;
      const q = s => el.querySelector(s);
      const felder = [...el.querySelectorAll("[data-f]")];
      const sperre = s => felder.forEach((b, j) => (b.disabled = s || mein.has(j)));
      const frage = () => {
        const [t, A] = FR[i];
        darf = false;
        sperre(true);
        q(".kw-frage").innerHTML = `<p><b>${i + 1}.</b> ${t}</p><div class="sp-wahl">${k
          .misch(A)
          .map(
            a => `<button type="button" data-ok="${a[0] == "*" ? 1 : ""}">${a.replace(/^\*/, "")}</button>`,
          )
          .join("")}</div>`;
        k.melde(i ? "" : "Richtige Antwort, ein Feld für dich. Am Ende geht Fina Le über die Wiese.");
        k.passt();
      };
      const weiter = () => {
        i++;
        if (i < FR.length) return frage();
        sperre(true);
        q(".kw-frage").innerHTML =
          `<p><b>${richtig} von ${FR.length}</b> richtig. Dir gehören <b>${mein.size} von ${N}</b> Feldern.</p>`;
        k.melde("Fina Le ist satt und spaziert los. Wo bleibt sie stehen?");
        k.weiter("Kuh loslassen", laufe);
      };
      const nimm = b => {
        const ok = !!b.dataset.ok;
        el.querySelectorAll(".kw-frage .sp-wahl button").forEach(x => {
          x.disabled = true;
          if (x.dataset.ok) x.classList.add("ja");
        });
        const w = FR[i][2];
        if (ok) {
          richtig++;
          darf = true;
          k.stand(richtig);
          sperre(false);
          return k.melde(`Richtig! ${w} <b>Such dir ein Feld aus.</b>`, "ja");
        }
        b.classList.add("nein");
        k.melde(`Leider nein. ${w}`, "nein");
        k.weiter(i + 1 < FR.length ? "Nächste Frage" : "Weiter", weiter);
      };
      q(".kw-frage").onclick = e => {
        const b = e.target.closest(".sp-wahl button");
        if (b && !b.disabled) nimm(b);
      };
      q(".kw-wiese").onclick = e => {
        const j = e.target.dataset?.f;
        if (j == null || !darf || mein.has(+j)) return;
        darf = false;
        mein.add(+j);
        felder[j].classList.add("mein");
        sperre(true);
        k.melde(`Feld ${+j + 1} gehört dir.`, "ja");
        k.weiter(i + 1 < FR.length ? "Nächste Frage" : "Weiter", weiter);
      };
      function laufe() {
        const wo = Math.floor(Math.random() * N);
        const kuh = q(".kw-laeuft");
        const geh = j => {
          kuh.style.left = `${(j % 4) * 25 + 12.5}%`;
          kuh.style.top = `${(j >> 2) * 25 + 12.5}%`;
        };
        kuh.classList.add("da");
        const W = k
          .misch(Array.from({ length: N }, (_, j) => j).filter(j => j != wo))
          .slice(0, 5)
          .concat(wo);
        W.forEach((j, n) => k.warte(n * 650, () => geh(j)));
        k.warte(W.length * 650 + 250, () => {
          felder[wo].classList.add("fladen");
          kuh.classList.add("weg");
          const ja = mein.has(wo);
          k.melde(
            `${ja ? `<b>BINGO!</b> Feld ${wo + 1} gehört dir. Glückwunsch zu diesem wunderschönen Fladen.` : `Platsch auf Feld ${wo + 1}. Das gehörte dir nicht. ${richtig < FR.length ? "Mit mehr richtigen Antworten hättest du mehr Felder." : "Alles richtig und trotzdem Pech: So ist Kuhfladen-Bingo."}`} ${richtig >= FR.length * 0.75 ? "Du bist fit." : "Schau dir die Stunden noch einmal an, bei denen du geraten hast."}`,
            ja ? "ja" : "",
          );
          if (richtig < FR.length * 0.5) return k.weiter("Noch einmal von vorne", neu);
          gut();
        });
      }
      const neu = () => {
        mein.clear();
        felder.forEach(b => (b.className = ""));
        q(".kw-laeuft").className = "kw-laeuft";
        [i, richtig] = [0, 0];
        k.stand(0);
        frage();
      };
      frage();
      el.loese = () => {
        for (let s = 0; s < FR.length; s++) {
          nimm(q('.kw-frage [data-ok="1"]'));
          felder.find((_, j) => !mein.has(j)).click();
          q(".sp-fuss .weiter").click();
        }
        q(".sp-fuss .weiter").click();
      };
    },
  });
}

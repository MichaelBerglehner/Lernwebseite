/* Spiele für Modul 2.8.2 (Filmpalast), Stunde 6 bis 14. Aussehen: css/palast.css. Die gemeinsamen Teile (kleine Leinwand, Laden)
   stehen in werkzeuge-2-8-2.js.

   pal-kulisse    Hintergrund, Licht und Abstand passend zur Szene wählen
   pal-pause      Wie lange steht jedes Bild, damit der Witz sitzt?
   pal-zwischen   Zwischenbilder ausrechnen, so wie es der Computer macht
   pal-zuordnen   laufende Filme den richtigen Namen oder Kurven zuordnen
   pal-ebenen     Parallaxe: vier Ebenen, vier Geschwindigkeiten
   pal-code       SVG-Animation im Code ändern
   pal-format     Kunden beraten: Welches Dateiformat passt? */
{
  const { kino, projektor, werk, wackel, zahl, spiel } = PALASTSPIELE;
  const S = "#11181b";

  /* ---------- Stunde 6: Kulisse ----------
     daten: { auftraege: [{ text, soll: { grund: [...], licht: [...], nah: [...] }, sagt: { grund: "…", licht: "…", nah: "…" }, gut }] } */
  const GRUND = { gruen: ["Grün", "#63b148"], gelb: ["Gelb", "#ffd766"], nacht: ["Nachtblau", "#1d2b57"], bunt: ["Bunt", "#f7c5d8"] }; // prettier-ignore
  const LICHT = { vorn: "von vorn", unten: "von unten", hinten: "von hinten" };
  const NAH = { nah: "nah dran", weit: "weit weg" };
  const teil = (d, f, w = 5, s = S) =>
    `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
  const knete = (f, hell) =>
    `<g stroke-linecap="round"><path d="M-26 62L-22 14L-52 -18M26 62L22 14L52 -18" fill="none" stroke="${S}" stroke-width="25"/><path d="M-26 62L-22 14L-52 -18M26 62L22 14L52 -18" fill="none" stroke="${f}" stroke-width="16"/>${teil("M-28 18C-34 -36 34 -36 28 18C20 34 -20 34 -28 18Z", f)}${teil("M-30 -48A30 30 0 1 1 30 -48A30 30 0 1 1 -30 -48Z", f)}${hell}</g>`;
  SPIELKASTEN("f28", "pal-kulisse", {
    titel: "Kulissenbau",
    tipps: d => [
      "Stell dir zuerst die Frage: Hebt sich die Figur vom Hintergrund ab? Grün vor Grün sieht niemand.",
      "Licht von vorn zeigt alles. Licht von unten macht gruselig. Licht von hinten macht die Figur zum Schatten.",
      el => Object.values(d.auftraege[el.dataset.n || 0].sagt).join(" "),
    ],
    bau(el, d, gut, k) {
      let n = 0;
      let w = { grund: "bunt", licht: "hinten", nah: "weit" };
      const wahl = (e, K, was) => `<div class="fw-wahl" role="group" aria-label="${was}"><span>${was}</span>${Object.entries(K).map(([x, t]) => `<button type="button" data-${e}="${x}">${Array.isArray(t) ? `<i style="background:${t[1]}"></i>${t[0]}` : t}</button>`).join("")}</div>`; // prettier-ignore
      el.innerHTML = `<p class="fw-auftrag"></p><div class="fw-kulisse"><div class="fw-sucher"></div><div class="fw-pult">${wahl("grund", GRUND, "Hintergrund")}${wahl("licht", LICHT, "Licht")}${wahl("nah", NAH, "Kamera")}<button type="button" class="fw-los">Klappe!</button></div></div>${k.fuss(d.auftraege.length)}`;
      const q = s => el.querySelector(s);
      const A = () => d.auftraege[n];
      const zeig = () => {
        const [, farbe] = GRUND[w.grund];
        const dunkel = w.licht == "hinten";
        const f = dunkel ? "#22382a" : "#3aa01e";
        const muster = w.grund == "bunt" ? [...Array(28).keys()].map(i => teil(`M${30 + (i % 7) * 86} ${30 + (i >> 2) * 44}l16 16l16 -16l-16 -16Z`, ["#1d7ca1", "#ffc629", "#a5140d", "#7a3fa0"][i % 4], 0)).join("") : ""; // prettier-ignore
        const sterne = w.grund == "nacht" ? [...Array(16).keys()].map(i => teil(`M${20 + ((i * 97) % 560)} ${20 + ((i * 53) % 170)}l4 4l-4 4l-4 -4Z`, "#fff3c4", 0)).join("") : ""; // prettier-ignore
        const gross = w.nah == "nah" ? 1.55 : 0.5;
        const y = w.nah == "nah" ? 205 : 262;
        const schein = { vorn: '<ellipse cx="300" cy="200" rx="300" ry="190" fill="#fff" opacity=".28"/>', unten: `<path d="M210 338L120 0H480L390 338Z" fill="#dff7a8" opacity=".34"/>`, hinten: '<circle cx="300" cy="170" r="120" fill="#fff" opacity=".75"/>' }[w.licht]; // prettier-ignore
        const augen = dunkel ? "" : teil("M-16 -52A6 7 0 1 1 -4 -52A6 7 0 1 1 -16 -52ZM4 -52A6 7 0 1 1 16 -52A6 7 0 1 1 4 -52Z", "#fff", 2.5) + teil("M-12 -51A2.5 3 0 1 1 -7 -51A2.5 3 0 1 1 -12 -51ZM8 -51A2.5 3 0 1 1 13 -51A2.5 3 0 1 1 8 -51Z", S, 0) + `<path d="M-10 -36Q0 -28 10 -36" fill="none" stroke="${S}" stroke-width="3.5"/>${w.licht == "unten" ? teil("M-22 -62L-4 -60M22 -62L4 -60", "none", 5) + teil("M-26 -30C-12 -14 12 -14 26 -30C16 -22 -16 -22 -26 -30Z", "#e8ffb0", 0) : ""}`; // prettier-ignore
        q(".fw-sucher").innerHTML =
          `<svg viewBox="0 0 600 338" role="img" aria-label="Blick durch die Kamera">${teil("M0 0H600V338H0Z", farbe, 0)}${muster}${sterne}${teil(`M0 ${w.nah == "nah" ? 300 : 292}H600V338H0Z`, w.grund == "nacht" ? "#10193a" : "#c98f55", 5)}${w.licht == "vorn" ? "" : schein}<g transform="translate(300 ${y}) scale(${gross})">${knete(f, augen)}</g>${w.licht == "vorn" ? schein : ""}<path d="M24 66V24H66M534 24H576V66M576 272V314H534M66 314H24V272" fill="none" stroke="#fff" stroke-width="5"/></svg>`;
        el.querySelectorAll(".fw-wahl button").forEach(b => {
          const [e] = Object.keys(b.dataset);
          b.setAttribute("aria-pressed", w[e] == b.dataset[e]);
        });
        q(".fw-auftrag").innerHTML = `<small>Szene ${n + 1} von ${d.auftraege.length}</small>${A().text}`;
        el.dataset.n = n;
      };
      el.addEventListener("click", e => {
        const b = e.target.closest(".fw-wahl button");
        if (!b) return;
        const [x] = Object.keys(b.dataset);
        w = { ...w, [x]: b.dataset[x] };
        zeig();
      });
      q(".fw-los").onclick = () => {
        const f = ["grund", "licht", "nah"].find(x => !A().soll[x].includes(w[x]));
        if (f) {
          wackel(q(".fw-sucher"));
          return k.melde(A().sagt[f], "nein");
        }
        k.stand(n + 1);
        k.melde(A().gut, "ja");
        if (n + 1 == d.auftraege.length) {
          el.querySelectorAll(".fw-pult button").forEach(b => (b.disabled = true));
          return gut();
        }
        n++;
        q(".fw-auftrag").innerHTML = `<small>Szene ${n + 1} von ${d.auftraege.length}</small>${A().text}`;
        el.dataset.n = n;
      };
      zeig();
      el.loese = () => {
        for (let s = 0; s < d.auftraege.length; s++) {
          w = Object.fromEntries(Object.entries(A().soll).map(([x, L]) => [x, L[0]]));
          zeig();
          q(".fw-los").click();
        }
      };
    },
  });

  /* ---------- Stunde 7: Pausen ----------
     daten: { bilder: [{ werk, t, n: Name, min, max, kurz, lang }], start: [Takte, …], gut } Zwölf Takte sind eine Sekunde */
  spiel("pal-pause", {
    titel: "Wann lacht der Saal?",
    tipps: d => [
      "Zuschauer brauchen Zeit, um etwas zu entdecken. Gib dem Bild, auf dem man es sieht, mindestens eine halbe Sekunde.",
      "Der Unfall selbst geht schnell: ein, zwei, drei Takte. Danach darf das Ergebnis lange stehen.",
      `So passt es zum Beispiel: ${d.bilder.map(b => Math.round((b.min + b.max) / 2)).join(", ")} Takte.`,
    ],
    bau(el, d, gut, k) {
      const T = 12;
      const B = d.bilder;
      let H = [...d.start];
      let fertig = false;
      el.innerHTML = `<div class="fw-pause">${kino({ alt: "Der Gag" })}<div class="fw-lacher"><span>Lachometer</span><i></i><b>Noch ist es still im Saal.</b><button type="button" class="fw-los">Vorführen</button></div></div><div class="fw-takte">${B.map((b, i) => `<div><canvas width="240" height="135"></canvas><p>${b.n}</p><span><button type="button" data-i="${i}" data-s="-1" aria-label="${b.n}: kürzer">−</button><output></output><button type="button" data-i="${i}" data-s="1" aria-label="${b.n}: länger">+</button></span></div>`).join("")}</div>${k.fuss(0, "Stell ein, wie viele Takte jedes Bild steht. Dann führ den Gag vor.")}`;
      const q = s => el.querySelector(s);
      const summe = () => H.reduce((a, b) => a + b, 0);
      const P = projektor(q(".fw-kino"), {}, {
        takt: T,
        an: false,
        dauer: () => summe() / T,
        male(g, t) {
          let r = Math.round(t * T);
          const i = H.findIndex(h => (r -= h) < 0);
          const b = B[i < 0 ? B.length - 1 : i];
          TWEEN.male(g, werk(b.werk), b.t, { b: g.canvas.width, h: g.canvas.height });
        },
        ende: () => (urteil(), false),
      }); // prettier-ignore
      const zeig = () =>
        el.querySelectorAll(".fw-takte output").forEach((o, i) => (o.innerHTML = `<b>${H[i]}</b> ${H[i] == 1 ? "Takt" : "Takte"}`)); // prettier-ignore
      el.querySelectorAll(".fw-takte canvas").forEach((c, i) => PALASTSPIELE.bild(c, B[i].werk, B[i].t));
      function urteil() {
        const F = B.map((b, i) => (H[i] < b.min ? b.kurz : H[i] > b.max ? b.lang : ""));
        const gute = F.filter(x => !x).length;
        q(".fw-lacher i").style.setProperty("--w", (gute / B.length) * 100 + "%");
        q(".fw-lacher b").textContent = ["Jemand hustet.", "Jemand hustet.", "Ein müdes Kichern.", "Ein paar lachen.", "Fast der ganze Saal lacht.", "Der Saal tobt!"][Math.round((gute / B.length) * 5)]; // prettier-ignore
        if (gute == B.length) {
          fertig = true;
          el.querySelectorAll(".fw-takte button").forEach(b => (b.disabled = true));
          k.melde(d.gut, "ja");
          return gut();
        }
        k.melde(F.find(Boolean), "nein");
      }
      el.addEventListener("click", e => {
        const b = e.target.closest("[data-i]");
        if (!b || fertig) return;
        const i = +b.dataset.i;
        H[i] = Math.max(
          1,
          Math.min(36, H[i] + +b.dataset.s * (H[i] >= 12 && H[i] + +b.dataset.s > 12 ? 2 : 1)),
        );
        zeig();
      });
      q(".fw-los").onclick = () => {
        P.t = 0;
        P.neu();
        P.stelle(true);
        q(".fw-lacher b").textContent = "Psst, der Film läuft …";
      };
      zeig();
      el.loese = () => {
        H = B.map(b => Math.round((b.min + b.max) / 2));
        zeig();
        urteil();
      };
      el.urteil = urteil;
    },
  });

  /* ---------- Stunde 9: Zwischenbilder rechnen ----------
     daten: { runden: [{ art: "x" | "b" | "w" | "d", von, bis, n (Zwischenbilder), text, gut, tipp }] } */
  const EIG = { x: ["Ort", ""], b: ["Größe", " %"], w: ["Drehung", "°"], d: ["Deckkraft", " %"] };
  SPIELKASTEN("f28", "pal-zwischen", {
    titel: "Zwischenzeichner",
    tipps: d => [
      "Rechne zuerst den Unterschied zwischen den beiden Schlüsselbildern aus.",
      "Teile den Unterschied durch die Zahl der Schritte. Bei drei Zwischenbildern sind es vier Schritte.",
      el => d.runden[el.dataset.r || 0].tipp,
    ],
    bau(el, d, gut, k) {
      let r = 0;
      el.innerHTML = `<p class="fw-auftrag"></p><svg class="fw-strecke" viewBox="0 0 960 250" role="img" aria-label="Die Bilder nebeneinander"></svg><form class="fw-werte"></form>${k.fuss(d.runden.length)}`;
      const q = s => el.querySelector(s);
      const R = () => d.runden[r];
      const soll = i => R().von + ((R().bis - R().von) * i) / (R().n + 1);
      const figur = (i, v, echt) => {
        const { art, n } = R();
        const x = art == "x" ? 60 + (v / 1000) * 840 : 90 + (i * 780) / (n + 1);
        const g = art == "b" ? v / 100 : 1;
        const w = art == "w" ? v : 0;
        const o = art == "d" ? Math.max(0.06, v / 100) : 1;
        return `<g transform="translate(${x.toFixed(1)} ${art == "x" ? 100 : 120})"><g opacity="${echt ? o : o * 0.75}" transform="rotate(${w}) scale(${Math.max(0.05, Math.min(2.2, g))})"><path d="M-30 -30H30V30H-30Z" fill="${echt ? "#e2432f" : "#f7a99f"}" stroke="${S}" stroke-width="4.5"${echt ? "" : ' stroke-dasharray="7 6"'}/><path d="M-30 -8H30" stroke="${S}" stroke-width="4.5"/></g><text y="${art == "x" ? 126 : 104}">${i ? (i > n ? "◆" : i) : "◆"}</text></g>`;
      };
      const zeig = () => {
        const I = [...el.querySelectorAll(".fw-werte input")];
        const W = [
          R().von,
          ...I.map(f => (f.value.trim() == "" ? null : +f.value.replace(",", "."))),
          R().bis,
        ];
        // Beim Ort steht darunter ein Lineal
        const lineal = R().art == "x" ? Array.from({ length: 11 }, (_, i) => `<path d="M${60 + i * 84} 182v14" stroke="#8a7a66" stroke-width="3"/><text x="${60 + i * 84}" y="176" class="mass">${i * 100}</text>`).join("") : ""; // prettier-ignore
        q(".fw-strecke").innerHTML = `<path d="M40 190H920" stroke="#8a7a66" stroke-width="3"${lineal ? "" : ' stroke-dasharray="3 9"'}/>${lineal}${W.map((v, i) => (v == null || Number.isNaN(v) ? "" : figur(i, v, !i || i == W.length - 1))).join("")}`; // prettier-ignore
      };
      const neu = () => {
        const { art, von, bis, n, text } = R();
        const [name, e] = EIG[art];
        el.dataset.r = r;
        q(".fw-auftrag").innerHTML = text;
        q(".fw-werte").innerHTML =
          `<span><small>Schlüsselbild</small><b>${von}${e}</b></span>${Array.from({ length: n }, (_, i) => `<label><small>Bild ${i + 1}</small><input type="text" inputmode="decimal" autocomplete="off" aria-label="${name} in Bild ${i + 1}"></label>`).join("")}<span><small>Schlüsselbild</small><b>${bis}${e}</b></span><button class="fw-los">Prüfen</button>`;
        k.melde(`${name}: Trage die Zwischenwerte ein.`);
        zeig();
      };
      el.addEventListener("input", zeig);
      q(".fw-werte").onsubmit = e => {
        e.preventDefault();
        const I = [...el.querySelectorAll(".fw-werte input")];
        if (I.some(f => !f.value.trim())) return k.melde("Da fehlt noch ein Wert.", "nein");
        const falsch = I.filter((f, i) => {
          const gutW = Math.abs(+f.value.replace(",", ".").replace(/[^\d.-]/g, "") - soll(i + 1)) < 0.6;
          f.classList.toggle("falsch", !gutW);
          return !gutW;
        });
        if (falsch.length) return k.melde(falsch.length == I.length ? "Das sind noch nicht die richtigen Werte. Wie groß ist jeder Schritt?" : "Einige stimmen. Die Schritte müssen alle gleich groß sein.", "nein"); // prettier-ignore
        I.forEach(f => (f.disabled = true));
        q(".fw-werte .fw-los").disabled = true;
        k.stand(r + 1);
        k.melde(R().gut, "ja");
        if (r + 1 == d.runden.length) return gut();
        k.weiter("Nächste Aufgabe", () => {
          r++;
          neu();
        });
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          el.querySelectorAll(".fw-werte input").forEach(
            (f, i) => (f.value = zahl(soll(i + 1)).replace(".", "")),
          );
          zeig();
          q(".fw-werte .fw-los").click();
          q(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 10 und 12: Filme zuordnen ----------
     daten: { filme: [{ werk, takt, karte: "…" (Text), kurve: "los" (statt Text: Kurve zeichnen), warum }], frage } */
  const kurve = z =>
    `<svg viewBox="-4 -14 108 118" aria-hidden="true"><path class="achse" d="M0 100H100M0 100V0"/><path d="M${Array.from({ length: 41 }, (_, i) => `${i * 2.5} ${(100 - TWEEN.zug(z, i / 40) * 100).toFixed(1)}`).join("L")}"/></svg>`;
  // Nur der Streifen, in dem der Ball läuft
  const bahn = W => {
    let voll = null;
    return (g, t) => {
      voll ||= TRICK.leinwand(960, 540);
      TWEEN.male(voll.getContext("2d"), werk(W), t, { b: 960, h: 540 });
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.drawImage(voll, 0, 210, 960, 120, 0, 0, g.canvas.width, g.canvas.height);
    };
  };
  spiel("pal-zuordnen", {
    titel: "Was gehört zusammen?",
    tipps: d => [
      d.filme[0].kurve
        ? "Sieh dir immer nur einen Ball an: Wo ist er schnell, wo langsam?"
        : "Sieh dir immer nur einen Film an. Die Pausenknöpfe helfen dabei.",
      "Mit „Zeitlupe“ erkennst du besser, wo es schneller und wo es langsamer wird.",
      el => d.filme[el.dataset.hier || 0].warum,
    ],
    bau(el, d, gut, k) {
      const F = d.filme;
      const K = k.misch([...F.keys()]);
      const da = new Set();
      // Vier Bälle auf vier Bahnen: Start und Ziel sind gleich, so fällt das Tempo unterwegs auf
      const BAHN = !!F[0].kurve;
      const NAME = BAHN ? "Ball" : "Film";
      let hier = 0;
      el.innerHTML = `<div class="fw-paare${BAHN ? " bahnen" : ""}" style="--n:${BAHN ? 1 : F.length > 4 ? 3 : 2}">${F.map((f, i) => `<figure data-f="${i}">${kino({ b: BAHN ? 960 : 480, h: BAHN ? 120 : 270, alt: `Film ${i + 1}` })}<figcaption><button type="button" data-hier="${i}">${NAME} ${i + 1}</button><span></span></figcaption></figure>`).join("")}</div><div class="fw-karten${F[0].kurve ? " kurven" : ""}">${K.map(i => `<button type="button" data-k="${i}"${F[i].kurve ? ` aria-label="Kurve ${K.indexOf(i) + 1}"` : ""}>${F[i].kurve ? kurve(F[i].kurve) : F[i].karte}</button>`).join("")}<span class="fw-neben">${BAHN ? '<button type="button" class="fw-stopp"></button>' : ""}<button type="button" class="fw-lupe" aria-pressed="false">Zeitlupe</button></span></div>${k.fuss(F.length)}`;
      const P = [...el.querySelectorAll(".fw-kino")].map((x, i) => projektor(x, F[i].werk, { takt: F[i].takt || 0, ...(BAHN && { male: bahn(F[i].werk) }) })); // prettier-ignore
      // Bei den Bahnen hält ein Knopf alle vier an
      if (BAHN) {
        el.querySelectorAll(".fw-halt").forEach(h => h.remove());
        const k = el.querySelector(".fw-stopp");
        const beschrifte = () => (k.textContent = P[0].an ? "Anhalten" : "Abspielen");
        k.onclick = () => {
          const an = !P[0].an;
          P.forEach(p => p.stelle(an));
          beschrifte();
        };
        beschrifte();
      }
      const zeig = () => {
        el.dataset.hier = hier;
        el.querySelectorAll("figure").forEach((f, i) => {
          f.classList.toggle("hier", i == hier && !da.has(i));
          f.classList.toggle("da", da.has(i));
        });
      };
      const geh = i => {
        hier = i;
        zeig();
        k.melde(`${d.frage || "Was gehört zu"} <b>${NAME} ${i + 1}</b>?`);
      };
      el.addEventListener("click", e => {
        const f = e.target.closest("figure");
        if (f && !e.target.closest(".fw-halt") && !da.has(+f.dataset.f)) return geh(+f.dataset.f);
        if (e.target.closest(".fw-lupe")) {
          const an = P[0].tempo == 1;
          P.forEach(p => (p.tempo = an ? 0.3 : 1));
          return e.target.setAttribute("aria-pressed", an);
        }
        const b = e.target.closest("[data-k]");
        if (!b || b.disabled) return;
        const i = +b.dataset.k;
        if (i != hier) {
          wackel(b);
          return k.melde(`Das passt nicht zu ${NAME} ${hier + 1}. ${d.falsch || "Achte darauf, wo es schnell ist und wo langsam."}`, "nein"); // prettier-ignore
        }
        da.add(i);
        b.disabled = true;
        el.querySelector(`figure[data-f="${i}"] span`).innerHTML = F[i].kurve
          ? kurve(F[i].kurve)
          : F[i].karte;
        k.stand(da.size);
        const n = [...F.keys()].find(j => !da.has(j));
        if (n == null) {
          zeig();
          k.melde(`${F[i].warum} <b>Alles zugeordnet!</b>`, "ja");
          return gut();
        }
        hier = n;
        zeig();
        k.melde(`${F[i].warum} Weiter mit <b>${NAME} ${n + 1}</b>.`, "ja");
      });
      geh(0);
      el.loese = () => F.forEach(() => el.querySelector(`[data-k="${hier}"]`).click());
    },
  });

  /* ---------- Stunde 11: Parallaxe ----------
     daten: { ende } Vier Ebenen von hinten nach vorn, dazu der Mond, der sich gar nicht bewegt */
  const EBENEN = ["Mond", "Berge", "Bäume", "Zaun", "Gras ganz vorn"];
  spiel("pal-ebenen", {
    titel: "Alles in Bewegung",
    tipps: () => [
      "Denk an eine Zugfahrt: Der Zaun neben dem Gleis rast vorbei, die Berge am Horizont stehen fast still.",
      "Von hinten nach vorn muss jede Ebene deutlich schneller sein als die davor. Der Mond ist so weit weg, dass er mitfährt.",
      "So geht es zum Beispiel: Mond 0, Berge 10, Bäume 30, Zaun 60, Gras 100.",
    ],
    bau(el, d, gut, k) {
      let V = [40, 80, 20, 50, 10];
      let fertig = false;
      el.innerHTML = `<div class="fw-ebenen">${kino({ alt: "Blick aus dem Zugfenster" })}<div class="fw-pult">${EBENEN.map(
        (n, i) =>
          `<label><span>${n}</span><input type="range" min="0" max="100" step="5" value="${V[i]}" data-i="${i}"><b></b></label>`,
      )
        .reverse()
        .join(
          "",
        )}<button type="button" class="fw-los">Zug ab!</button></div></div>${k.fuss(0, "Stell ein, wie schnell jede Ebene am Fenster vorbeizieht.")}`;
      const q = s => el.querySelector(s);
      const weg = [0, 0, 0, 0, 0];
      let war = 0;
      const F = (g, d_, f, w = 5) => {
        TWEEN.spur(g, TWEEN.lies(d_));
        g.fillStyle = f;
        g.fill();
        if (w) {
          g.lineWidth = w;
          g.strokeStyle = S;
          g.stroke();
        }
      };
      const reihe = (g, i, breit, y, f) => {
        const s = -(((weg[i] % breit) + breit) % breit);
        for (let x = s - breit; x < 960 + breit; x += breit) {
          g.save();
          g.translate(x, y);
          f(g);
          g.restore();
        }
      };
      projektor(q(".fw-kino"), {}, {
        dauer: () => 1e9,
        male(g, t) {
          const dt = Math.max(0, Math.min(0.1, t - war));
          war = t;
          V.forEach((v, i) => (weg[i] += v * 6 * dt));
          g.setTransform(g.canvas.width / 960, 0, 0, g.canvas.height / 540, 0, 0);
          g.lineJoin = g.lineCap = "round";
          g.fillStyle = "#33457f";
          g.fillRect(0, 0, 960, 540);
          reihe(g, 0, 1300, 100, h => F(h, "M420 0A46 46 0 1 1 512 0A46 46 0 1 1 420 0Z", "#fff3c4"));
          reihe(g, 1, 620, 400, h => {
            F(h, "M0 0L190 -230L330 -70L440 -170L620 0Z", "#8fa3bd");
            F(h, "M134 -162L190 -230L240 -173L214 -184L192 -164L168 -182Z", "#fff", 4);
          });
          F(g, "M-10 400H970V550H-10Z", "#4f7f4a");
          reihe(g, 2, 300, 430, h => {
            F(h, "M90 20V-50H118V20Z", "#7a4f2a");
            F(h, "M104 -40C50 -40 46 -96 74 -104C70 -146 138 -146 134 -104C162 -96 158 -40 104 -40Z", "#63b148");
          });
          reihe(g, 3, 170, 480, h => {
            F(h, "M0 -26H170V-10H0ZM0 6H170V22H0Z", "#c98f55", 4);
            F(h, "M66 40V-44L82 -62L98 -44V40Z", "#dba066", 4.5);
          });
          reihe(g, 4, 210, 545, h => F(h, "M0 0Q10 -60 34 -84Q34 -40 50 -4Q60 -70 92 -104Q86 -46 100 -4Q122 -60 152 -78Q142 -34 156 0Z", "#8fcf6a")); // prettier-ignore
          // Fensterrahmen
          g.fillStyle = "#3c4a52";
          [[0, 0, 960, 20], [0, 520, 960, 20], [0, 0, 20, 540], [940, 0, 20, 540]].forEach(r => g.fillRect(...r));
        },
      }); // prettier-ignore
      const zeig = () =>
        el
          .querySelectorAll("label")
          .forEach(l => (l.querySelector("b").textContent = l.querySelector("input").value));
      el.addEventListener("input", e => {
        if (fertig || e.target.dataset.i == null) return;
        V[e.target.dataset.i] = +e.target.value;
        zeig();
      });
      q(".fw-los").onclick = () => {
        const i = V.findIndex((v, j) => j > 1 && v < V[j - 1] * 1.3);
        const t =
          V[0] > 0 ? "Der Mond überholt uns? Er ist so weit weg, dass er scheinbar mit uns mitfährt. Stell ihn auf 0."
          : V[1] < 5 ? "Die Berge kleben fest. Ein kleines bisschen müssen sie sich bewegen."
          : V[1] > 25 ? "Die Berge rasen ja! Sie sind weit weg, also müssen sie langsam sein."
          : i > 0 ? `${EBENEN[i]} ist näher als ${EBENEN[i - 1]}. Also muss die Ebene deutlich schneller sein.`
          : ""; // prettier-ignore
        if (t) return k.melde(t, "nein");
        fertig = true;
        el.querySelectorAll(".fw-pult input, .fw-los").forEach(x => (x.disabled = true));
        k.melde(d.ende, "ja");
        gut();
      };
      zeig();
      el.loese = () => {
        V = [0, 10, 30, 60, 100];
        el.querySelectorAll("[data-i]").forEach(x => (x.value = V[x.dataset.i]));
        zeig();
        q(".fw-los").click();
      };
    },
  });

  /* ---------- Stunde 11: SVG-Code ----------
     daten: { runden: [{ text, code, pruef: d => "" oder Satz, was fehlt, loesung, gut, tipp }] } d ist das gelesene SVG */
  const ERLAUBT = /^(svg|g|rect|circle|ellipse|path|polygon|line|text|animate|animateTransform)$/;
  function lies(code) {
    // Ohne xmlns hält der Browser die Elemente nicht für Grafik. In den Aufgaben steht es nicht, es würde nur ablenken
    const mit = code.replace(/<svg(?![^>]*xmlns)/, '<svg xmlns="http://www.w3.org/2000/svg"');
    const d = new DOMParser().parseFromString(mit, "image/svg+xml");
    if (d.querySelector("parsererror") || d.documentElement.nodeName != "svg") return null;
    for (const e of d.querySelectorAll("*")) {
      if (!ERLAUBT.test(e.nodeName)) return null;
      for (const a of [...e.attributes]) if (/^on|href/i.test(a.name)) e.removeAttribute(a.name);
    }
    return d.documentElement;
  }
  SPIELKASTEN("f28", "pal-code", {
    titel: "Unter der Haube",
    tipps: d => [
      "Jede Zeile beginnt mit &lt; und endet mit &gt;. Werte stehen immer in Anführungszeichen.",
      el => d.runden[el.dataset.r || 0].tipp,
      el => `So geht es: <code>${d.runden[el.dataset.r || 0].loesung.split("\n").find((z, i) => z != d.runden[el.dataset.r || 0].code.split("\n")[i])?.trim().replace(/</g, "&lt;")}</code>`, // prettier-ignore
    ],
    bau(el, d, gut, k) {
      let r = 0;
      el.innerHTML = `<p class="fw-auftrag"></p><div class="fw-code"><textarea spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="SVG-Code"></textarea><div class="fw-ansicht"></div></div><p class="ziele"><button type="button" class="fw-los">Prüfen</button><button type="button" class="hell" data-vorn>Code von vorn</button></p>${k.fuss(d.runden.length)}`;
      const q = s => el.querySelector(s);
      const t = q("textarea");
      const R = () => d.runden[r];
      const zeig = () => {
        const s = lies(t.value);
        q(".fw-ansicht").classList.toggle("kaputt", !s);
        if (s) q(".fw-ansicht").replaceChildren(document.importNode(s, true));
        return s;
      };
      const neu = () => {
        el.dataset.r = r;
        q(".fw-auftrag").innerHTML = R().text;
        t.value = R().code;
        t.rows = Math.min(17, R().loesung.split("\n").length + 1);
        t.disabled = false;
        q(".fw-los").hidden = false;
        k.melde("Ändere den Code. Rechts siehst du sofort, was passiert.");
        zeig();
      };
      t.oninput = () => {
        if (!zeig())
          k.melde("So versteht es der Browser nicht. Fehlt ein Anführungszeichen, ein &lt; oder ein &gt;?", "nein"); // prettier-ignore
        else k.melde("Ändere den Code. Rechts siehst du sofort, was passiert.");
      };
      // Die Pfeiltasten gehören hier zum Text und blättern nicht um
      t.onkeydown = e => e.stopPropagation();
      q("[data-vorn]").onclick = neu;
      q(".fw-los").onclick = () => {
        const s = zeig();
        const f = s
          ? R().pruef(s)
          : "Der Code hat noch einen Fehler. Rechts bleibt das letzte richtige Bild stehen.";
        if (f) return k.melde(f, "nein");
        t.disabled = true;
        q(".fw-los").hidden = true;
        k.stand(r + 1);
        k.melde(R().gut, "ja");
        if (r + 1 == d.runden.length) return gut();
        k.weiter("Nächste Aufgabe", () => {
          r++;
          neu();
        });
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.runden.length; s++) {
          t.value = R().loesung;
          q(".fw-los").click();
          q(".sp-fuss .weiter")?.click();
        }
      };
    },
  });

  /* ---------- Stunde 14: Formate ----------
     daten: { formate: { svg: ["SVG", "…"], … }, kunden: [{ wer, bild, text, gut: ["gif"], ja, nein: { svg: "…" } }] } */
  SPIELKASTEN("f28", "pal-format", {
    titel: "Theos Filmverleih",
    tipps: d => [
      "Frag immer zuerst: Braucht es Ton? Muss es beliebig groß werden? Läuft es überall von selbst?",
      el => {
        const c = d.kunden[el.dataset.n || 0];
        return `Hier passt ${c.gut.map(f => d.formate[f][0]).join(" oder ")}.`;
      },
    ],
    bau(el, d, gut, k) {
      let n = 0;
      let treffer = 0;
      let erst = true;
      el.innerHTML = `<div class="fw-kunde"><img alt=""><p></p></div><div class="sp-wahl fw-formate">${Object.entries(
        d.formate,
      )
        .map(([f, [t, s]]) => `<button type="button" data-f="${f}"><b>${t}</b><small>${s}</small></button>`)
        .join("")}</div>${k.fuss(d.kunden.length)}`;
      const q = s => el.querySelector(s);
      const C = () => d.kunden[n];
      const neu = () => {
        el.dataset.n = n;
        erst = true;
        q("img").src = C().bild;
        q(".fw-kunde p").innerHTML = `<b>${C().wer}:</b> „${C().text}“`;
        el.querySelectorAll("[data-f]").forEach(b => ((b.disabled = false), (b.className = "")));
        k.melde("Was gibst du mit?");
      };
      q(".fw-formate").onclick = e => {
        const b = e.target.closest("[data-f]");
        if (!b || b.disabled) return;
        const f = b.dataset.f;
        if (!C().gut.includes(f)) {
          b.className = "nein";
          b.disabled = true;
          erst = false;
          return k.melde(C().nein[f], "nein");
        }
        b.className = "ja";
        treffer += erst;
        el.querySelectorAll("[data-f]").forEach(x => (x.disabled = true));
        k.stand(n + 1);
        if (n + 1 == d.kunden.length) {
          k.melde(`${C().ja} ${k.sterne(treffer / d.kunden.length)}`, "ja");
          return gut();
        }
        k.melde(C().ja, "ja");
        k.weiter("Der Nächste, bitte", () => {
          n++;
          neu();
        });
      };
      neu();
      el.loese = () => {
        for (let s = 0; s < d.kunden.length; s++) {
          q(`[data-f="${C().gut[0]}"]`).click();
          q(".sp-fuss .weiter")?.click();
        }
      };
    },
  });
}

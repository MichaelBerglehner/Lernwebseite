/* Die digitale Filmklappe: füllt den ganzen Bildschirm, führt durch die Kommandos am Set, schlägt mit Ton und Blitz zu und
   zählt die Takes. Gibt es eine Filmmappe mit Storyboard, kommen Szene, Bild und Take von dort und wandern dorthin zurück.

   DREHKLAPPE(el, { gut })   baut die Klappe in el ein. gut() nach dem ersten Take, der im Kasten ist
   Der Ablauf: bereit → ruhe → ab (Kamera läuft, Ansage) → zu (Klappe schlägt) → bitte → fertig (im Kasten oder noch einmal) */
const DREHKLAPPE = (el, { gut = () => {}, geaendert = () => {} } = {}) => {
  const VERSION = (document.querySelector('script[src*="/film/klappe.js"]')?.src.match(/\?.*$/) || [""])[0];
  const MITTEL = typeof FILMMAPPE != "undefined" ? FILMMAPPE : null;
  const ORDNUNG = "erste zweite dritte vierte fünfte sechste siebte achte neunte zehnte elfte zwölfte".split(
    " ",
  );
  const st = { phase: "bereit", i: 0, szene: 1, bild: 1, take: 1, titel: "" };
  const esc = t =>
    String(t ?? "").replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  const bilder = () => (MITTEL?.d.da ? MITTEL.d.bilder.filter(b => b.bild || b.was || b.g) : []);
  const ton = new Audio(`medien/film/g-klappe.mp3${VERSION}`);
  ton.preload = "auto";
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let uhr = 0;

  // Reihenfolge am Set: alles an einem Ort hintereinander, was schon im Kasten ist, zum Schluss
  const reihe = () => {
    const B = bilder();
    if (!B.length) return [];
    const L =
      typeof FILMBLAETTER != "undefined"
        ? FILMBLAETTER.plan.nachOrt(MITTEL.d).flatMap(g => g.L.map(([b]) => b))
        : B;
    return [...L.filter(b => !b.ok), ...L.filter(b => b.ok)];
  };
  const dran = () => reihe()[st.i];
  const nr = b => MITTEL.d.bilder.indexOf(b) + 1;
  const werte = () => {
    const b = dran();
    return b
      ? {
          szene: b.szene + 1,
          bild: nr(b),
          take: b.takes + (st.phase == "fertig" || st.phase == "bitte" ? 0 : 1),
          b,
        }
      : { szene: st.szene, bild: st.bild, take: st.take };
  };
  const TEXTE = {
    bereit: ["", "Ruhe bitte!"],
    ruhe: ["<b>Ruhe bitte!</b>Alle still? Handys stumm?", "Ton ab, Kamera ab!"],
    ab: ["", "Klappe!"],
    bitte: ["<b>Und bitte!</b>Jetzt wird gespielt.", "Danke! Aus."],
    fertig: ["<b>Wie war es?</b>Schaut die Aufnahme kurz an und hört hin.", ""],
  };
  function zeige() {
    const w = werte();
    const b = w.b;
    const von = bilder().length;
    const ansage = `Szene ${w.szene}, Bild ${w.bild}, ${ORDNUNG[w.take - 1] ? `die ${ORDNUNG[w.take - 1]}` : `Take ${w.take}`}!`;
    const zahl = (k, t, v) =>
      `<div><span>${t}</span><b>${v}</b>${b || st.phase != "bereit" ? "" : `<button type="button" data-um="${k}.-1" aria-label="${t} kleiner">−</button><button type="button" data-um="${k}.1" aria-label="${t} größer">+</button>`}</div>`;
    const [satz, knopf] = TEXTE[st.phase] || ["", ""];
    el.className = `klappe3 p-${st.phase}`;
    el.innerHTML = `<div class="kl3-brett"><div class="kl3-arm" aria-hidden="true"></div><div class="kl3-streif" aria-hidden="true"></div>
      <div class="kl3-tafel"><p class="kl3-titel">${b || st.phase != "bereit" ? esc(MITTEL?.d.titel || st.titel || "Film ohne Titel") : `<input type="text" maxlength="30" placeholder="Filmtitel" aria-label="Filmtitel" value="${esc(st.titel)}">`}</p>
      <div class="kl3-zahlen">${zahl("szene", "Szene", w.szene)}${zahl("bild", "Bild", w.bild)}${zahl("take", "Take", w.take)}</div>
      ${b && st.phase == "bereit" ? `<div class="kl3-was">${b.bild ? `<img src="${b.bild}" alt="">` : ""}<p><b>${MITTEL.GROESSEN[b.g] || ""}</b> ${esc(b.was)}${MITTEL.regie(b) ? ` Regie: ${esc(MITTEL.regie(b))}` : ""}${b.ok ? " <em>schon im Kasten</em>" : ""}</p><div><button type="button" data-um="i.-1" aria-label="voriges Bild"${st.i ? "" : " disabled"}>‹</button><button type="button" data-um="i.1" aria-label="nächstes Bild"${st.i < von - 1 ? "" : " disabled"}>›</button></div></div>` : ""}
      ${st.phase == "ab" ? `<p class="kl3-ansage">„${ansage}“</p>` : ""}</div></div>
      <div class="kl3-satz" role="status">${satz}</div>
      <div class="kl3-los">${knopf ? `<button type="button" class="kl3-haupt" data-weiter>${knopf}</button>` : '<button type="button" class="kl3-haupt" data-kasten>Im Kasten</button><button type="button" data-nochmal>Noch einmal</button>'}<button type="button" class="kl3-gross" data-gross aria-label="Ganzer Bildschirm" title="Ganzer Bildschirm"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button></div>`;
  }
  const hin = p => {
    st.phase = p;
    zeige();
    geaendert();
  };
  function schlag() {
    el.classList.add("zu");
    setTimeout(
      () => {
        ton.currentTime = 0;
        ton.play?.().catch(() => {});
        if (!ruhig) el.classList.add("blitz");
      },
      ruhig ? 0 : 130,
    );
    const b = dran();
    clearTimeout(uhr);
    uhr = setTimeout(() => {
      if (!el.isConnected) return;
      st.takes = (st.takes || 0) + 1;
      if (b) MITTEL.aendere(() => b.takes++, "text");
      hin("bitte");
    }, 900);
  }
  el.addEventListener("click", e => {
    const k = e.target.closest("button");
    if (!k) return;
    if (k.dataset.um) {
      const [was, um] = k.dataset.um.split(".");
      st[was] = Math.max(was == "i" ? 0 : 1, st[was] + +um);
      if (was == "szene" || was == "bild") st.take = 1;
      zeige();
      el.querySelector(`[data-um="${k.dataset.um}"]:not(:disabled)`)?.focus();
    } else if (k.hasAttribute("data-weiter")) {
      if (st.phase == "bereit") hin("ruhe");
      else if (st.phase == "ruhe") hin("ab");
      else if (st.phase == "ab") {
        k.disabled = true;
        schlag();
      } else if (st.phase == "bitte") hin("fertig");
    } else if (k.hasAttribute("data-kasten")) {
      const b = dran();
      if (b) {
        MITTEL.aendere(() => Object.assign(b, { ok: true, gut: b.takes }), "text");
        st.i = 0;
      } else {
        st.bild++;
        st.take = 1;
      }
      st.da = (st.da || 0) + 1;
      hin("bereit");
      gut();
    } else if (k.hasAttribute("data-nochmal")) {
      if (!dran()) st.take++;
      hin("bereit");
    } else if (k.hasAttribute("data-gross")) {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen().catch(() => el.classList.toggle("ganz"));
      else el.classList.toggle("ganz"); // iPhone kennt keinen Vollbildmodus für Seiten
    }
  });
  el.addEventListener("input", e => {
    if (e.target.matches(".kl3-titel input")) st.titel = e.target.value;
  });
  const ab = MITTEL?.lausche(art => {
    if (!el.isConnected) return ab();
    if (!art && st.phase == "bereit") zeige();
  });
  zeige();
  return { st, hin, werte, reihe };
};

/* Dasselbe als Programm im Filmstudio. Zustand: w.da (so viele Einstellungen sind im Kasten), w.phase() */
if (typeof KI != "undefined")
  KI.PROGRAMME.klappe = {
    name: "Filmklappe",
    bau(raum, d, W) {
      const el = document.createElement("div");
      raum.replaceChildren(el);
      const w = { phase: () => K.st.phase };
      const K = DREHKLAPPE(el, { geaendert: () => W.pruefe() });
      return Object.defineProperties(w, {
        da: { get: () => K.st.da || 0 },
        takes: { get: () => K.st.takes || 0 },
        K: { value: K },
        stand: {
          value: () => ({
            da: K.st.da,
            takes: K.st.takes,
            szene: K.st.szene,
            bild: K.st.bild,
            take: K.st.take,
            titel: K.st.titel,
          }),
        },
        setze: {
          value(s) {
            Object.assign(K.st, s);
            K.hin("bereit");
          },
        },
        schaff: {
          value() {
            Object.assign(K.st, { da: 9, takes: 9 });
            K.hin("bereit");
          },
        },
      });
    },
  };

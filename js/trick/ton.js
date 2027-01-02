/* Stop-Motion-Studio, Reiter „Ton“: drei Spuren unter dem Film. Stimme aufnehmen, während der Film läuft, Geräusche und Musik aus
   dem Regal, eigene Tondateien. Klänge lassen sich verschieben, an den Enden kürzen, lauter und leiser stellen. */
{
  const { knopf, symbol } = TRICKSTUDIO;
  const SPUREN = ["Stimme", "Geräusche", "Musik"];
  const LAUT = [0.9, 0.8, 0.35];
  const laenge = w => Math.max(w.dauer(), 2); // so viele Sekunden zeigt die Zeitleiste
  const pro = (w, s) => ((s / laenge(w)) * 100).toFixed(3) + "%";

  // Umriss der Wellenform als Pfad auf 100 × 30
  const wellen = new Map();
  async function welle(K) {
    const q = await TRICK.klang(K);
    const k = [K.q, K.von.toFixed(2), K.bis.toFixed(2)].join("|");
    if (!wellen.has(k)) {
      const R = TONWERK.RATE;
      const Z = TONWERK.zacken(q.y[0], 60, Math.round(K.von * R), Math.round(K.bis * R));
      const m = Math.max(0.05, ...Z);
      const hoch = i => 15 - Math.min(1, Z[i * 2 + 1] / m) * 13;
      const tief = i => 15 - Math.max(-1, Z[i * 2] / m) * 13;
      const I = [...Array(60).keys()];
      wellen.set(k, `M0 15L${I.map(i => `${(i / 0.59).toFixed(1)} ${hoch(i).toFixed(1)}`).join("L")}L${I.reverse().map(i => `${(i / 0.59).toFixed(1)} ${tief(i).toFixed(1)}`).join("L")}Z`); // prettier-ignore
    }
    return wellen.get(k);
  }
  function zeige(w) {
    const u = w.q(".sm-unten");
    const n = w.zahl();
    const B = 12;
    const ganz = laenge(w);
    const schritt = [0.5, 1, 2, 5, 10, 15, 30].find(s => ganz / s <= 11) || 60;
    u.innerHTML = `<div class="sm-spuren"><div class="sm-leiste"><b></b><div class="sm-massstab">${Array.from({ length: Math.floor(ganz / schritt) + 1 }, (_, i) => `<i style="left:${pro(w, i * schritt)}">${(i * schritt).toLocaleString("de-DE")}</i>`).join("")}</div></div><div class="sm-leiste sm-kleine"><b>Film</b><div>${n ? Array.from({ length: B }, () => "<canvas width=96 height=54></canvas>").join("") : ""}</div></div>${SPUREN.map(
      (s, i) =>
        `<div class="sm-leiste" data-spur="${i}"><b>${s}</b><div>${w.F.ton
          .filter(K => K.spur == i)
          .map(
            K =>
              `<button type="button" class="sm-klang${K.id == w.klang ? " an" : ""}" data-k="${K.id}" style="left:${pro(w, K.ab)};width:${pro(w, K.bis - K.von)}" title="${TRICK.esc(K.n)}"><svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path/></svg><span>${TRICK.esc(K.n)}</span><i data-rand="von"></i><i data-rand="bis"></i></button>`,
          )
          .join("")}</div></div>`,
    ).join("")}<div class="sm-zeiger"></div></div>`; // prettier-ignore
    u.querySelectorAll(".sm-kleine canvas").forEach((c, i) => {
      const X = w.F.bilder[TRICK.bei(w.F, ((i + 0.5) / B) * ganz)];
      if (((i + 0.5) / B) * ganz <= w.dauer()) TRICK.maleBild(c.getContext("2d"), 96, 54, X, { vorlage: w.F.vorlage }); // prettier-ignore
    });
    w.F.ton.forEach(K =>
      welle(K)
        .then(d => u.querySelector(`[data-k="${K.id}"] path`)?.setAttribute("d", d))
        .catch(() => {}),
    );
    zeiger(w, w.zeitpunkt());
  }
  const zeiger = (w, t) => w.q(".sm-zeiger")?.style.setProperty("--t", Math.min(1, t / laenge(w)));
  const wahl = w => w.F.ton.find(K => K.id == w.klang);

  function einfuegen(w, K) {
    w.aendere(F => {
      const id = Math.max(0, ...F.ton.map(x => x.id)) + 1;
      F.ton.push({ id, von: 0, laut: LAUT[K.spur], ...K });
      w.klang = id;
    });
  }
  async function ausRegal(w, art, q, n) {
    try {
      const y = await TONWERK.hole(q);
      const ab = art == "musik" ? 0 : w.zeitpunkt();
      const bis = art == "musik" ? Math.min(y.dauer, Math.max(1, w.dauer())) : y.dauer;
      einfuegen(w, { art: "regal", q, n, ab, bis, spur: art == "musik" ? 2 : 1 });
      w.q(".sm-regal").hidden = true;
      // Musik ist kürzer als der Film? Dann gleich noch einmal dahinter
      if (art == "musik" && y.dauer < w.dauer() - 0.5)
        w.W.melde(`„${n}“ ist ${FILM.sekunden(y.dauer)} lang, dein Film länger. Füg die Musik weiter hinten noch einmal ein.`); // prettier-ignore
    } catch (e) {
      w.W.melde("Der Klang ließ sich nicht laden. Prüfe die Internetverbindung.", "nein");
    }
  }
  /* ---------- Stimme aufnehmen: drei, zwei, eins, dann läuft der Film und das Mikrofon hört zu ---------- */
  async function aufnahme(w) {
    if (w.nimmtAuf) return stopp(w);
    const b = w.q('[data-tat="aufnahme"]');
    w.halt();
    let M;
    try {
      M = await TONWERK.mikrofon();
    } catch (e) {
      return w.W.melde(
        "Der Browser darf das Mikrofon nicht benutzen. Erlaube es oben in der Adresszeile und versuche es noch einmal.",
        "nein",
      );
    }
    w.nimmtAuf = { M };
    b.classList.add("rot");
    const ab = w.i >= w.zahl() - 1 ? 0 : w.zeitpunkt();
    if (!ab) w.markiere(0);
    for (const z of [3, 2, 1]) {
      b.querySelector("span").textContent = `Gleich … ${z}`;
      await new Promise(r => setTimeout(r, 700));
      if (!w.nimmtAuf) return;
    }
    b.querySelector("span").textContent = "Aufnahme beenden";
    w.nimmtAuf.ab = ab;
    w.nimmtAuf.R = M.aufnehmen();
    // Der Film läuft ohne Ton mit, sonst nimmt das Mikrofon ihn noch einmal auf
    w.spiele({ ab, einmal: true, stumm: true, ende: () => stopp(w) });
  }
  async function stopp(w) {
    const A = w.nimmtAuf;
    if (!A) return;
    w.nimmtAuf = null;
    w.halt();
    const b = w.q('[data-tat="aufnahme"]');
    if (b) {
      b.classList.remove("rot");
      b.querySelector("span").textContent = "Stimme aufnehmen";
    }
    try {
      const y = A.R ? await A.R.stopp() : null;
      A.M.aus();
      if (!y || y.dauer < 0.2) return;
      const q = TRICK.nummer();
      TRICK.toene.set(q, y);
      const nr = w.F.ton.filter(K => K.art == "lager" && /^Aufnahme/.test(K.n)).length + 1;
      einfuegen(w, { art: "lager", q, n: `Aufnahme ${nr}`, ab: A.ab, bis: y.dauer, spur: 0 });
      w.aufnahmen = (w.aufnahmen || 0) + 1;
      w.W.melde("Die Aufnahme liegt auf der Spur „Stimme“. Drück auf „Abspielen“ und hör sie dir an.", "ja");
      w.W.pruefe();
    } catch (e) {
      A.M.aus();
      w.W.melde("Die Aufnahme hat nicht geklappt. Versuche es noch einmal.", "nein");
    }
  }
  async function datei(w, D) {
    for (const d of D) {
      try {
        const y = await TONWERK.entpacke(await d.arrayBuffer());
        const q = TRICK.nummer();
        TRICK.toene.set(q, { ...y, blob: d });
        einfuegen(w, { art: "lager", q, n: d.name.replace(/\.\w+$/, "").slice(0, 30), ab: w.zeitpunkt(), bis: Math.min(y.dauer, Math.max(1, w.dauer() - w.zeitpunkt())), spur: y.dauer > 8 ? 2 : 1 }); // prettier-ignore
      } catch (e) {
        w.W.melde(`„${TRICK.esc(d.name)}“ ist keine Tondatei, die der Browser lesen kann. MP3, M4A und WAV gehen.`, "nein"); // prettier-ignore
      }
    }
  }

  TRICKSTUDIO.reiter.ton = {
    n: "Ton",
    an(w, el) {
      el.innerHTML = `<div class="sm-gruppe"><div class="sm-reihe">${knopf("aufnahme", "mikro", "Stimme aufnehmen", "ki-haupt")}</div><div class="sm-reihe">${knopf("geraeusche", "ton", "Geräusche")}${knopf("musik", "ton", "Musik")}</div><div class="sm-reihe"><label class="sm-datei"><input type="file" accept="audio/*" multiple>${symbol("ordner")}<span>Tondatei laden</span></label></div></div><div class="sm-regal" hidden></div><div class="sm-dieser"></div>`;
      el.onchange = e => {
        if (e.target.type != "file") return;
        const D = [...e.target.files];
        e.target.value = "";
        datei(w, D);
      };
      el.oninput = e => {
        if (e.target.dataset.e != "laut") return;
        w.aendere(() => (wahl(w).laut = +e.target.value), "laut");
      };
      el.addEventListener("click", e => {
        const k = e.target.closest("[data-regal]");
        if (!k) return;
        const [art, i] = k.dataset.regal.split(".");
        const [q, n] = TRICK.REGAL[art][i];
        if (e.target.closest("i"))
          TONWERK.hole(q).then(y => TONWERK.spiele(y.y, { laut: 0.8 })).catch(() => {}); // prettier-ignore
        else ausRegal(w, art, q, n);
      });
      const u = w.q(".sm-unten");
      if (!w.zieht) {
        w.zieht = true;
        let Z = null;
        FILM.ziehe(u, {
          ab(e) {
            const k = e.target.closest(".sm-klang");
            const leiste = e.target.closest(".sm-leiste > div");
            if (!leiste) return false;
            const breit = leiste.clientWidth;
            if (!k) {
              // auf die leere Spur getippt: Abspielkopf setzen
              w.halt();
              const r = leiste.getBoundingClientRect();
              w.markiere(TRICK.bei(w.F, ((e.clientX - r.left) / breit) * laenge(w)));
              w.klang = 0;
              w.alles();
              return false;
            }
            w.halt();
            w.klang = +k.dataset.k;
            const K = wahl(w);
            Z = { K, breit, alt: { ...K }, rand: e.target.dataset.rand, max: 0, k };
            TRICK.klang(K).then(y => Z && (Z.max = y.dauer));
            u.querySelectorAll(".sm-klang").forEach(x => x.classList.toggle("an", x == k));
            dieser(w);
          },
          zug(dx) {
            if (!Z) return;
            const s = (dx / Z.breit) * laenge(w);
            const { K, alt, rand, max } = Z;
            const N = { ab: alt.ab, von: alt.von, bis: alt.bis };
            if (rand == "von") {
              const d = Math.max(-Math.min(alt.von, alt.ab), Math.min(alt.bis - alt.von - 0.1, s));
              N.von = alt.von + d;
              N.ab = alt.ab + d;
            } else if (rand == "bis") N.bis = Math.max(alt.von + 0.1, Math.min(max || alt.bis, alt.bis + s));
            else N.ab = Math.max(0, Math.min(laenge(w) - 0.1, alt.ab + s));
            Z.neu = N;
            const k = Z.k;
            k.style.left = pro(w, N.ab);
            k.style.width = pro(w, N.bis - N.von);
            zeiger(w, N.ab);
          },
          ende(weit) {
            const z = Z;
            Z = null;
            if (z?.neu && weit > 3) w.aendere(() => Object.assign(z.K, z.neu));
            else w.alles();
          },
        });
      }
    },
    weg(w) {
      if (w.nimmtAuf) stopp(w);
      TONWERK.stille();
    },
    frisch(w) {
      if (!w.laeuft()) zeige(w);
      dieser(w);
    },
    takt: zeiger,
    taten: {
      aufnahme,
      geraeusche: w => regal(w, "geraeusche"),
      musik: w => regal(w, "musik"),
      klangweg: w => w.aendere(F => ((F.ton = F.ton.filter(K => K.id != w.klang)), (w.klang = 0))),
      hierher: w => w.aendere(() => (wahl(w).ab = w.zeitpunkt())),
    },
  };
  function regal(w, art) {
    const r = w.q(".sm-regal");
    const zu = !r.hidden && r.dataset.art == art;
    r.hidden = zu;
    r.dataset.art = art;
    r.innerHTML = `<h4>${art == "musik" ? "Musik" : "Geräusche"}: antippen zum Einfügen</h4><div>${TRICK.REGAL[art].map(([, n], i) => `<button type="button" data-regal="${art}.${i}">${n}<i title="Probehören">${symbol("spiel")}</i></button>`).join("")}</div>`;
  }
  function dieser(w) {
    const el = w.q(".sm-dieser");
    const K = wahl(w);
    if (!el) return;
    if (!K) {
      el.innerHTML = w.F.ton.length
        ? "<p>Tippe unten auf einen Klang, um ihn zu ändern.</p>"
        : "<p>Stell den Film an die richtige Stelle und füge dort einen Klang ein.</p>";
      el.dataset.k = "";
      return;
    }
    if (el.dataset.k == K.id) return;
    el.dataset.k = K.id;
    el.innerHTML = `<h4>${TRICK.esc(K.n)}</h4><label>Lautstärke <input type="range" min="0" max="1.5" step="0.05" value="${K.laut}" data-e="laut"></label><div class="sm-reihe">${knopf("hierher", "", "Hier beginnen")}${knopf("klangweg", "weg", "Löschen")}</div>`;
  }
}

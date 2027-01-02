/* Stop-Motion-Studio und Daumenkino, Teil 1: der Rahmen für beide. Filmstreifen, Abspielen, Schneiden, Rückgängig, Merken.
   Die Reiter stehen in foto.js, zeichnen.js, ton.js und fertig.js und melden sich bei TRICKSTUDIO.reiter an.

   daten: {
     projekt: "film"   ein Film über mehrere Stunden. Die Seite merkt ihn sich in TRICKSTAND.filme, mit Häkchen auch das Gerät
     film: "ball"      eine Übung: „Von vorn“ leert sie. Der Name sagt nur, wie sie in der Premiere heißt (js/geschichten/palast.js)
     start: F => …     füllt den Film einer Übung am Anfang, zum Beispiel mit fertigen Blättern
     reiter: [...]     nur diese Reiter zeigen, der erste ist am Anfang offen
     auf: "ton"        ein anderer Reiter ist am Anfang offen
     fps: 12           Bilder in der Sekunde am Anfang
     leer: 1           so viele leere Blätter am Anfang (Daumenkino)
     vorlage: "…"      Zeichnung hinter jedem Blatt (Daumenkino), siehe zeichnen.js
     marken: [[x, y]]  Zielpunkte für jedes Blatt (Daumenkino)
     probe: true       Knopf „Übungsfotos“ für alle, bei denen die Kamera nicht geht
     still: true       Dateien nicht herunterladen (für Tests)
   }
   Zustand w: F (der Film, siehe kern.js), i und bis (markierter Bereich), reiter, zahl() (Bilder), dauer(), gespielt,
              fotos (mit der Kamera gemacht), geladen (aus Dateien), fertig { film, gif, bilder, projekt }
   w.nimm(F) setzt einen ganzen Film ein, so bauen die Aufgaben ihre Lösung ein */
const TRICKSTUDIO = (() => {
  const reiter = {};
  const { symbol } = FILM;
  const knopf = (tat, sym, text, art = "") =>
    `<button type="button" data-tat="${tat}"${art ? ` class="${art}"` : ""}>${sym ? symbol(sym) : ""}<span>${text}</span></button>`;

  function bau(raum, d, W, { arten }) {
    const ORT = d.projekt || d.film || "uebung";
    const alt = d.projekt && TRICKSTAND.filme[ORT];
    const w = {
      F: alt || TRICK.neu({ fps: d.fps || 12, vorlage: d.vorlage || "", bilder: Array.from({ length: d.leer || 0 }, () => ({ f: "", h: 1, s: [] })) }), // prettier-ignore
      i: 0,
      bis: 0,
      fotos: 0,
      geladen: 0,
      gespielt: 0,
      fertig: {},
      schleife: true,
      bereich: false,
      offen: false, // gibt es Änderungen, die nirgends gesichert sind?
    };
    if (alt && d.vorlage && !alt.bilder.length) w.F.vorlage = d.vorlage;
    if (!alt) d.start?.(w.F);
    TRICKSTAND.filme[ORT] = w.F;
    // „Von vorn“ löscht einen Film, an dem man Stunden gearbeitet hat, nicht einfach so
    if (d.projekt)
      raum.addEventListener(
        "click",
        e => {
          if (!e.target.closest(".ki-vorn")) return;
          if (w.zahl() && !confirm("Diesen Film wirklich löschen und neu anfangen?"))
            return e.stopPropagation();
          delete TRICKSTAND.filme[ORT];
          if (TRICKSTAND.merkt()) TRICK.geraet.sichere(ORT, TRICK.neu({})).catch(() => {});
        },
        true,
      );
    const R = (d.reiter || arten).filter(r => reiter[r]);
    w.reiter = R.includes(d.auf) ? d.auf : R[0];
    w.zahl = () => w.F.bilder.length;
    w.dauer = () => TRICK.dauer(w.F);
    w.takte = () => TRICK.takte(w.F);

    raum.innerHTML = `${W.kopf(
      `<nav class="ki-reiter sm-reiter" aria-label="Schritte">${R.map(
        (r, i) =>
          `<button type="button" data-r="${r}"${R.length > 1 ? `><i>${i + 1}</i>` : ">"}${reiter[r].n}</button>`,
      ).join(
        "",
      )}</nav><span class="sm-stand" role="status"></span><span class="sm-rueck">${knopf("undo", "zurueck", "")}${knopf("redo", "vorwaerts", "")}${TRICK.gleichgross}</span>`,
    )}<div class="sm"><div class="sm-platz"><div class="sm-buehne"><canvas class="sm-bild" aria-label="Filmbild"></canvas></div></div><div class="sm-werk"></div>
      <div class="sm-lauf">${knopf("spiel", "spiel", "Abspielen", "ki-haupt")}<button type="button" data-tat="links" aria-label="Ein Bild zurück" title="Ein Bild zurück">${symbol("links")}</button><button type="button" data-tat="rechts" aria-label="Ein Bild vor" title="Ein Bild vor">${symbol("rechts")}</button><output class="sm-zeit"></output><label class="sm-fps" title="Bilder in der Sekunde"><select aria-label="Bilder in der Sekunde">${[4, 5, 6, 8, 10, 12, 15, 24].map(f => `<option${f == w.F.fps ? " selected" : ""}>${f}</option>`).join("")}</select> fps</label>${TRICK.schleife}</div>
      <div class="sm-streifen" aria-label="Filmstreifen"></div><div class="sm-unten"></div></div>`;
    const q = x => raum.querySelector(x);
    const sm = q(".sm");
    const C = q(".sm-bild");
    const g = C.getContext("2d");
    w.q = q;
    w.sm = sm;
    w.d = d;
    w.W = W;
    TRICK.voll(raum, W);
    // Damit Meldungen nur über der Bühne stehen, siehe trick.css
    const platz = q(".sm-platz");
    new ResizeObserver(() => W.el.style.setProperty("--werk", sm.clientWidth - platz.offsetWidth + "px")).observe(platz); // prettier-ignore

    /* ---------- Rückgängig ---------- */
    const zurueck = [];
    const vor = [];
    const stand = () => JSON.stringify(w.F);
    const setze = t => {
      // Das Objekt bleibt dasselbe, andere Stunden halten es fest
      const neu = JSON.parse(t);
      for (const k of Object.keys(w.F)) delete w.F[k];
      Object.assign(w.F, neu);
      w.markiere(Math.min(w.i, w.zahl() - 1));
      w.alles();
    };
    // f ändert den Film. Gleiche art kurz hintereinander zählt als eine Änderung
    let [letzte, wann] = ["", 0];
    w.aendere = (f, art = "") => {
      const t = Date.now();
      if (!art || art != letzte || t - wann > 1500) {
        zurueck.push(stand());
        if (zurueck.length > 60) zurueck.shift();
      }
      [letzte, wann] = [art, t];
      vor.length = 0;
      f(w.F);
      w.geaendert();
      w.alles();
    };
    w.geaendert = () => {
      w.offen = true;
      mix = null;
      merke();
    };
    w.undo = () => {
      if (!zurueck.length) return;
      letzte = "";
      vor.push(stand());
      setze(zurueck.pop());
      w.geaendert();
    };
    w.redo = () => {
      if (!vor.length) return;
      zurueck.push(stand());
      setze(vor.pop());
      w.geaendert();
    };

    /* ---------- Merken auf diesem Gerät, kurz nach jeder Änderung ---------- */
    let uhr = 0;
    const merke = () => {
      if (!TRICKSTAND.merkt() || !d.projekt) return;
      clearTimeout(uhr);
      uhr = setTimeout(async () => {
        try {
          await TRICK.geraet.sichere(ORT, w.F);
          w.offen = false;
          w.zeigeStand();
        } catch (e) {
          W.melde("Auf diesem Gerät ist zu wenig Platz. Sichere dein Projekt als Datei, siehe „Fertig“.", "nein"); // prettier-ignore
        }
      }, 1200);
    };
    w.merkeJetzt = () => merke();

    /* ---------- Markieren und zeichnen ---------- */
    w.markiere = (i, bis = i) => {
      w.i = Math.max(0, Math.min(i, Math.max(0, w.zahl() - 1)));
      w.bis = Math.max(0, Math.min(bis, Math.max(0, w.zahl() - 1)));
    };
    w.von = () => Math.min(w.i, w.bis);
    w.nach = () => Math.max(w.i, w.bis);
    let licht = [];
    w.male = (i = w.i) => {
      FILM.passe(C, 1280);
      TRICK.maleBild(g, C.width, C.height, w.F.bilder[i], { licht: licht[i], vorlage: w.F.vorlage });
    };
    const zeit = () => {
      const t = P ? P.t : TRICK.beginn(w.F, w.i);
      q(".sm-zeit").innerHTML = `<b>${FILM.zeit(t)}</b><span> / ${FILM.zeit(w.dauer())}</span>`;
    };
    w.zeigeStand = () => {
      const n = w.zahl();
      const gesichert =
        TRICKSTAND.merkt() && d.projekt && !w.offen ? ' <i title="Auf diesem Gerät gemerkt">gemerkt</i>' : "";
      q(".sm-stand").innerHTML = n
        ? `<b>${n}</b> ${n == 1 ? "Bild" : "Bilder"}, <b>${FILM.sekunden(w.dauer())}</b>${gesichert}`
        : "";
    };
    const streifen = q(".sm-streifen");
    function zeigeStreifen() {
      const L = w.F.bilder;
      while (streifen.children.length > L.length) streifen.lastChild.remove();
      const [a, b] = [w.von(), w.nach()];
      L.forEach((x, i) => {
        let k = streifen.children[i];
        if (!k) {
          k = document.createElement("button");
          k.type = "button";
          k.innerHTML = "<span></span><b></b><i></i>";
          streifen.append(k);
        }
        // Nur neu zeichnen, was sich geändert hat
        const marke = x.f + "|" + JSON.stringify([x.k, x.t, x.s?.length, x.s?.[x.s.length - 1]?.p.length, w.F.vorlage]); // prettier-ignore
        if (k.dataset.m != marke) {
          k.dataset.m = marke;
          const s = k.firstChild;
          if (x.f && !x.t && !x.s?.length && TRICK.lager.has(x.f)) {
            s.innerHTML = `<img src="${TRICK.lager.get(x.f).url}" alt="" loading="lazy">`;
          } else {
            const c = TRICK.leinwand(160, 90);
            TRICK.maleBild(c.getContext("2d"), 160, 90, x, { vorlage: w.F.vorlage });
            s.replaceChildren(c);
          }
        }
        k.dataset.i = i;
        k.children[1].textContent = i + 1;
        k.children[2].textContent = x.h > 1 ? x.h + "×" : "";
        k.className = i >= a && i <= b ? "an" : "";
        k.setAttribute("aria-label", `Bild ${i + 1}${x.h > 1 ? `, steht ${x.h} Takte` : ""}`);
        k.setAttribute("aria-pressed", i >= a && i <= b);
      });
      const k = streifen.children[w.i];
      if (k) {
        const [u, v] = [k.offsetLeft - 60, k.offsetLeft + k.offsetWidth + 60];
        if (u < streifen.scrollLeft) streifen.scrollLeft = u;
        else if (v > streifen.scrollLeft + streifen.clientWidth) streifen.scrollLeft = v - streifen.clientWidth; // prettier-ignore
      }
    }
    w.alles = () => {
      licht = w.F.glatt ? TRICK.glaetten(w.F.bilder.map(x => TRICK.lager.get(x.f)?.hell || 0)) : [];
      w.male();
      zeigeStreifen();
      zeit();
      w.zeigeStand();
      q('[data-tat="undo"]').disabled = !zurueck.length;
      q('[data-tat="redo"]').disabled = !vor.length;
      q('[data-tat="spiel"]').disabled = w.zahl() < 2;
      reiter[w.reiter].frisch?.(w);
      W.pruefe();
    };

    /* ---------- Abspielen ---------- */
    let P = null;
    let mix = null; // fertig gemischter Ton, bis sich etwas ändert
    const symSpiel = an => {
      const k = q('[data-tat="spiel"]');
      k.innerHTML = `${symbol(an ? "pause" : "spiel")}<span>${an ? "Anhalten" : "Abspielen"}</span>`;
    };
    w.mix = async () => (mix ||= await TRICK.mischen(w.F));
    w.halt = () => {
      if (!P) return;
      P.klang?.stopp();
      P = null;
      symSpiel(false);
      sm.classList.remove("laeuft");
      w.alles();
    };
    w.laeuft = () => !!P;
    w.zeitpunkt = () => (P ? P.t : TRICK.beginn(w.F, w.i));
    w.spiele = async (o = {}) => {
      w.halt();
      if (!w.zahl()) return;
      const p = (P = { t: 0 });
      let ab = o.ab ?? (w.i >= w.zahl() - 1 ? 0 : TRICK.beginn(w.F, w.i));
      symSpiel(true);
      sm.classList.add("laeuft");
      let K = null;
      try {
        K = o.stumm ? null : await w.mix();
      } catch (e) {
        W.melde("Der Ton lässt sich gerade nicht abspielen. Prüfe die Internetverbindung.", "nein");
      }
      if (P != p) return;
      const ganz = w.dauer();
      const los = () => {
        p.klang = K ? TONWERK.spiele(K, { ab }) : null;
        p.t0 = performance.now();
      };
      los();
      W.takt(() => {
        if (P != p) return false;
        p.t = p.klang ? p.klang.ort() : ab + (performance.now() - p.t0) / 1000;
        if (p.t >= ganz) {
          w.gespielt++;
          if (w.schleife && !o.einmal) {
            ab = 0;
            los();
            p.t = 0;
          } else {
            w.markiere(w.zahl() - 1);
            w.halt();
            o.ende?.();
            W.pruefe();
            return false;
          }
          W.pruefe();
        }
        const i = TRICK.bei(w.F, p.t);
        if (i != w.i) {
          w.i = w.bis = i;
          w.male();
          zeigeStreifen();
        }
        zeit();
        reiter[w.reiter].takt?.(w, p.t);
      });
    };

    /* ---------- Knöpfe ---------- */
    w.taten = {
      undo: w.undo,
      redo: w.redo,
      spiel: () => (P ? w.halt() : w.spiele()),
      schleife: (_, k) => k.setAttribute("aria-pressed", (w.schleife = !w.schleife)),
      links: () => (w.halt(), w.markiere(w.i - 1), w.alles()),
      rechts: () => (w.halt(), w.markiere(w.i + 1), w.alles()),
    };
    w.geh = r => {
      if (!R.includes(r)) return;
      w.halt();
      if (sm.dataset.r) reiter[sm.dataset.r].weg?.(w);
      w.reiter = r;
      sm.dataset.r = r;
      raum.querySelectorAll("[data-r]").forEach(k => k.tagName == "BUTTON" && k.setAttribute("aria-pressed", k.dataset.r == r)); // prettier-ignore
      // Ein neues Feld für die Werkzeuge: So gehen auch alle Zuhörer des alten Reiters mit weg
      const feld = document.createElement("div");
      feld.className = "sm-werk";
      q(".sm-werk").replaceWith(feld);
      q(".sm-unten").innerHTML = "";
      raum.querySelectorAll(".sm-buehne > :not(.sm-bild)").forEach(x => x.remove());
      reiter[r].an(w, feld);
      w.alles();
      setTimeout(w.alles);
    };
    raum.addEventListener("click", e => {
      const r = e.target.closest(".sm-reiter [data-r]");
      if (r) return w.geh(r.dataset.r);
      const b = e.target.closest(".sm-streifen button");
      if (b) {
        w.halt();
        const i = +b.dataset.i;
        if (e.shiftKey || w.bereich) w.markiere(w.i, i);
        else w.markiere(i);
        return w.alles();
      }
      const k = e.target.closest("[data-tat]");
      if (k && !k.disabled) (w.taten[k.dataset.tat] || reiter[w.reiter].taten?.[k.dataset.tat])?.(w, k);
    });
    q(".sm-fps select").onchange = e => w.aendere(F => (F.fps = +e.target.value));
    raum.addEventListener("keydown", e => {
      if (e.target.matches("input:not([type=checkbox], [type=range]), textarea, select")) return;
      const mit = e.ctrlKey || e.metaKey;
      const T = {
        ArrowLeft: w.taten.links,
        ArrowRight: w.taten.rechts,
        Delete: () => w.zahl() && w.schneide("loeschen"),
        ...(mit && { z: e.shiftKey ? w.redo : w.undo, y: w.redo }),
      }[e.key];
      if (T) {
        e.preventDefault();
        e.stopPropagation(); // sonst blättert die Seite um
        T();
      }
    });
    w.schneide = was => {
      if (!w.zahl()) return;
      w.halt();
      w.aendere(F => {
        const [L, a, b] = TRICK.AENDERN[was](F.bilder, w.von(), w.nach());
        F.bilder = L;
        w.markiere(a, b);
      }, was == "laenger" || was == "kuerzer" ? was : ""); // prettier-ignore
    };
    FILM.wennWeg(raum, () => {
      w.halt();
      reiter[w.reiter].weg?.(w);
    });
    new ResizeObserver(() => !P && raum.isConnected && w.male()).observe(C);
    // Ein gemerkter Film vom letzten Mal
    w.bereit = (async () => {
      if (!alt && TRICKSTAND.merkt() && d.projekt) {
        try {
          const F = await TRICK.geraet.hole(ORT);
          if (F?.bilder.length) {
            Object.assign(w.F, F);
            q(".sm-fps select").value = F.fps;
            w.markiere(F.bilder.length - 1);
          }
        } catch (e) {
          console.warn(e);
        }
      }
      await document.fonts?.load?.("700 40px Poppins").catch(() => {});
      w.geh(w.reiter);
    })();
    w.nimm = F => {
      for (const k of Object.keys(w.F)) delete w.F[k];
      Object.assign(w.F, TRICK.neu({ fps: d.fps || 12, vorlage: d.vorlage || "" }), F);
      w.markiere(0);
      w.geaendert();
      w.alles();
    };
    // Ein Projekt liegt in TRICKSTAND.filme, eine Übung merkt sich das Labor
    w.stand = () => (d.projekt ? null : TRICK.kopie(w.F));
    w.setze = s => s && w.nimm(s);
    w.geh(w.reiter);
    return w;
  }

  /* ---------- Reiter „Film“: ordnen, Tempo, Tafeln, Schrift ---------- */
  const FARBNAMEN = { nacht: "Nachtblau", rot: "Rot", gelb: "Gelb", gruen: "Grün", blau: "Blau", weiss: "Weiß", schwarz: "Schwarz" }; // prettier-ignore
  reiter.film = {
    n: "Film",
    an(w, el) {
      el.innerHTML = `<p class="sm-wer"></p>
        <div class="sm-gruppe"><h4>Wie lange steht das Bild?</h4><div class="sm-reihe sm-dauer">${knopf("kuerzer", "", "− kürzer")}<output class="sm-halten"></output>${knopf("laenger", "", "länger +")}</div></div>
        <div class="sm-gruppe"><h4>Ordnen</h4><div class="sm-reihe">${knopf("vor", "links", "nach vorn")}${knopf("nach", "rechts", "nach hinten")}</div><div class="sm-reihe">${knopf("kopieren", "", "Kopieren")}${knopf("loeschen", "weg", "Löschen")}</div><div class="sm-reihe">${knopf("zurueck", "", "Hin und zurück")}${knopf("drehen", "", "Umdrehen")}</div></div>
        <div class="sm-gruppe"><h4>Text</h4><div class="sm-reihe">${knopf("tafel", "", "Titeltafel")}${knopf("schrift", "", "Schrift aufs Bild")}</div></div><form class="sm-text" hidden></form>`;
    },
    weg: w => (w.bereich = false),
    frisch(w) {
      const el = w.q(".sm-werk");
      const [a, b] = [w.von(), w.nach()];
      const n = w.zahl();
      el.querySelector(".sm-wer").innerHTML = n
        ? `${a == b ? `<b>Bild ${a + 1}</b> ist markiert.` : `<b>Bild ${a + 1} bis ${b + 1}</b> sind markiert.`} <button type="button" data-tat="bereich" aria-pressed="${w.bereich}">Mehrere</button><button type="button" data-tat="alle">Alle</button>`
        : "Noch keine Bilder.";
      const h = w.F.bilder[a]?.h || 1;
      el.querySelector(".sm-halten").textContent = n ? `${h} ${h == 1 ? "Takt" : "Takte"}` : "";
      el.querySelectorAll(".sm-gruppe button").forEach(k => (k.disabled = !n && k.dataset.tat != "tafel"));
      if (n) el.querySelector('[data-tat="zurueck"]').disabled = a == b;
      if (n) el.querySelector('[data-tat="drehen"]').disabled = a == b;
    },
    taten: {
      bereich: w => {
        w.bereich = !w.bereich;
        if (w.bereich) w.W.melde("Tippe unten im Filmstreifen auf das <b>letzte Bild</b>, das dazugehört.");
        w.alles();
      },
      alle: w => (w.markiere(0, w.zahl() - 1), w.alles()),
      ...Object.fromEntries(Object.keys(TRICK.AENDERN).map(k => [k, w => w.schneide(k)])),
      tafel: w => formular(w, "tafel"),
      schrift: w => formular(w, "schrift"),
      textweg: w => {
        const [a, b] = [w.von(), w.nach()];
        w.aendere(F => F.bilder.slice(a, b + 1).forEach(x => delete x.t));
        w.q(".sm-text").hidden = true;
      },
    },
  };
  function formular(w, art) {
    w.halt();
    const f = w.q(".sm-text");
    const x = w.F.bilder[w.i];
    const neu = art == "tafel" && !x?.k;
    const wahl = (L, an) => L.map(([k, n], i) => `<label><input type="radio" name="wo" value="${k}"${(an ? an == k : !i) ? " checked" : ""}> ${n}</label>`).join(""); // prettier-ignore
    f.hidden = false;
    f.innerHTML = `<h4>${art == "tafel" ? (neu ? "Neue Titeltafel" : "Titeltafel ändern") : "Schrift aufs Bild"}</h4><textarea rows="2" maxlength="160" aria-label="Text" placeholder="${art == "tafel" ? "Titel des Films" : "Was steht auf dem Bild?"}">${TRICK.esc(art == "tafel" ? (neu ? "" : x.k.t) : x?.t?.t || "")}</textarea><div class="sm-wahl">${
      art == "tafel"
        ? wahl(Object.entries(FARBNAMEN), x?.k?.c)
        : wahl([["unten", "unten"], ["oben", "oben"], ["links", "Blase links"], ["rechts", "Blase rechts"]], x?.t?.wo)
    }</div>${neu ? `<label class="sm-hin"><input type="checkbox"${w.F.bilder[0]?.k ? "" : " checked"}> an den Anfang, sonst hinter Bild ${w.nach() + 1}</label>` : ""}<div class="sm-reihe"><button class="ki-haupt">${neu ? "Einfügen" : "Übernehmen"}</button>${art == "schrift" && x?.t ? knopf("textweg", "", "Schrift weg") : ""}<button type="button" class="zu">Abbrechen</button></div>`; // prettier-ignore
    const t = f.querySelector("textarea");
    f.querySelector(".zu").onclick = () => (f.hidden = true);
    f.onsubmit = e => {
      e.preventDefault();
      const text = t.value.trim();
      if (!text) return t.focus();
      const wo = f.querySelector("[name=wo]:checked").value;
      const [a, b] = [w.von(), w.nach()];
      w.aendere(F => {
        if (neu) {
          const i = f.querySelector(".sm-hin input").checked || !F.bilder.length ? 0 : w.nach() + 1;
          F.bilder.splice(i, 0, { f: "", h: Math.max(1, Math.round(F.fps * 2.5)), k: { t: text, c: wo } });
          w.markiere(i);
        } else if (art == "tafel") F.bilder[w.i].k = { t: text, c: wo };
        else F.bilder.slice(a, b + 1).forEach(y => (y.t = { t: text, wo }));
      });
      f.hidden = true;
    };
    f.scrollIntoView({ block: "nearest" });
    t.focus({ preventScroll: true });
  }
  return { reiter, knopf, bau, symbol };
})();
KI.PROGRAMME.stopmotion = {
  name: "Stop-Motion-Studio",
  bau: (raum, d, W) => TRICKSTUDIO.bau(raum, d, W, { arten: ["foto", "film", "ton", "fertig"] }),
};
KI.PROGRAMME.daumenkino = {
  name: "Daumenkino",
  bau: (raum, d, W) => TRICKSTUDIO.bau(raum, { leer: 1, ...d }, W, { arten: ["zeichnen", "film", "fertig"] }),
};

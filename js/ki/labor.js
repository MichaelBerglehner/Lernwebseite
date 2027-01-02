/* KI-Labor, Teil 2: der Rahmen. Links der Auftrag mit den Zielen, rechts das Programm aus KI.PROGRAMME.
   Wie ein Schritt aufgebaut ist, steht in aufgabe.js, was ein Programm können muss, in kern.js.
   Auch das Filmstudio aus Modul 2.8.3 (js/film) benutzt diesen Rahmen. stand: wo sich das Labor merkt, was gelöst ist */
const KILABOR = (el, s, { gut = () => {}, ort, neben = "", stand = KISTAND } = {}) => {
  const ZIELE = s.ziele || [];
  const P = KI.PROGRAMME[s.programm];
  const q = x => el.querySelector(x);
  const W = { s, el, w: null, antworten: {}, gezeigt: false, frei: !!s.frei };

  el.classList.toggle("ki-ohne", !ZIELE.length && !s.text);
  el.dataset.programm = s.programm;
  el.innerHTML = `
    <aside class="ki-auftrag">
      ${s.text ? `<div class="ki-text">${s.text}</div>` : ""}
      <ol class="ki-ziele">${ZIELE.map(
        (z, i) =>
          `<li><i aria-hidden="true"></i><div><span>${z.t}</span>${
            z.frage
              ? `<div class="ki-frage">${z.frage.map((f, j) => `<button type="button" data-f="${i}.${j}">${f.replace(/^\*/, "")}</button>`).join("")}</div>`
              : z.antwort
                ? `<form class="ki-antwort" data-a="${i}"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Deine Antwort"><button>OK</button></form>`
                : ""
          }${z.tipp ? ` <button type="button" class="ki-tipp" data-t="${i}" aria-expanded="false">Tipp</button><p hidden>${z.tipp} <em class="ki-offen"></em></p>` : ""} <button type="button" class="ki-auf" title="Schon jetzt lesen" aria-label="Dieses Ziel schon jetzt lesen">…</button><p class="ki-woran" hidden></p></div></li>`,
      ).join("")}</ol>
      <p class="ki-fertig" role="status" hidden></p>
      ${neben}
    </aside>
    <section class="ki-mitte"><div class="ki-raum"></div><div class="ki-meldung" role="status" hidden></div></section>`;

  // Kopfzeile eines Programms, rechts steht immer „Von vorn“
  W.kopf = inhalt =>
    `<header class="ki-kopf">${inhalt}<span class="ki-luft"></span>${s.pruefung ? "" : '<button type="button" class="ki-vorn" title="Von vorn" aria-label="Von vorn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.5-5.4M5 3v5h5" fill="none"/></svg></button>'}</header>`;
  el.addEventListener("click", e => e.target.closest(".ki-vorn") && W.vonVorn());

  /* ---------- Meldung, Pausen, Bewegung ---------- */
  const meldung = q(".ki-meldung");
  W.melde = (t, art = "") => {
    meldung.hidden = !t;
    meldung.className = "ki-meldung " + art;
    meldung.innerHTML = t ? `<p>${t}</p><button type="button" aria-label="Meldung schließen">×</button>` : "";
    if (t) setTimeout(platziere);
  };
  // Die Meldung steht unten. Verdeckt sie dort mehr Knöpfe als oben, zieht sie um
  const platziere = () => {
    if (meldung.hidden) return;
    const verdeckt = oben => {
      meldung.classList.toggle("oben", oben);
      const m = meldung.getBoundingClientRect();
      return [
        ...q(".ki-raum").querySelectorAll("button:not(:disabled), input, select, textarea, canvas"),
      ].filter(k => {
        const r = k.getBoundingClientRect();
        return r.width && r.left < m.right && r.right > m.left && r.top < m.bottom && r.bottom > m.top;
      }).length;
    };
    const unten = verdeckt(false);
    if (unten && verdeckt(true) >= unten) meldung.classList.remove("oben");
  };
  // Der nächste Klick räumt sie weg, auch ein Klick auf die Meldung selbst
  ["click", "change"].forEach(n =>
    el.addEventListener(n, e => !meldung.hidden && e.target.closest(".ki-mitte") && W.melde(""), true),
  );
  // Ein neuer Aufbau macht alle alten Uhren ungültig
  let lauf = 0;
  const offen = n => n == lauf && el.isConnected;
  W.warte = (ms, f) => {
    const n = lauf;
    return setTimeout(() => offen(n) && f(), KI.ruhig() ? Math.min(ms, 120) : ms);
  };
  W.takt = f => {
    const n = lauf;
    const t0 = performance.now();
    const schritt = t => {
      if (!offen(n)) return;
      // Auf einer anderen Seite: warten, bis man zurückkommt
      if (el.closest("[hidden]") || document.hidden)
        return setTimeout(() => requestAnimationFrame(schritt), 300);
      if (f(t - t0) !== false) requestAnimationFrame(schritt);
    };
    requestAnimationFrame(schritt);
  };

  /* ---------- Aufträge ---------- */
  const merke = () => {
    if (ort)
      stand.arbeit[ort] = { antworten: { ...W.antworten }, gezeigt: W.gezeigt, st: W.w?.stand?.() ?? null };
  };
  W.merke = merke;
  const auftrag = q(".ki-auftrag");
  const zeige = li => {
    if (!li || auftrag.scrollHeight <= auftrag.clientHeight + 4) return;
    const [a, b] = [auftrag.getBoundingClientRect(), li.getBoundingClientRect()];
    if (b.top < a.top + 6 || b.bottom > a.bottom - 6)
      auftrag.scrollTo({
        top: auftrag.scrollTop + b.top - a.top - 12,
        behavior: KI.ruhig() ? "auto" : "smooth",
      });
  };
  const fehlt = (li, i) => {
    const p = li.querySelector(".ki-offen");
    if (p && !p.parentElement.hidden) p.textContent = (W.w && ZIELE[i].woran?.(W.w)) || "";
  };
  W.da = 0;
  W.pruefe = () => {
    merke();
    if (!ZIELE.length || !W.w) return;
    const J = ZIELE.map((z, i) => {
      if (W.antworten["b" + i]) return true;
      const ok = z.wenn ? !!z.wenn(W.w) : !!W.antworten[i];
      // Was einmal geschafft ist, bleibt geschafft. Mit halten: true muss es am Ende noch stimmen
      if (ok && !z.halten) W.antworten["b" + i] = true;
      return ok;
    });
    const Z = [...q(".ki-ziele").children];
    Z.forEach((li, i) => {
      li.classList.toggle("ok", J[i]);
      if (J[i]) li.querySelector(".ki-woran").hidden = true;
      else fehlt(li, i);
    });
    W.offen = J.flatMap((ok, i) => (ok ? [] : [i]));
    // Ganz zu lesen ist nur das Ziel, das gerade dran ist. Die anderen öffnet ein Klick
    Z.forEach((li, i) => li.classList.toggle("dran", i == W.offen[0]));
    const f = q(".ki-fertig");
    const fertig = !W.offen.length;
    const da = J.filter(Boolean).length;
    f.hidden = !fertig;
    if (!fertig) {
      if (da > W.da) zeige(Z[J.indexOf(false)]);
      W.da = da;
      return;
    }
    const neu = da > W.da;
    W.da = da;
    f.innerHTML = W.gezeigt
      ? "So sieht die Lösung aus. Mit „Von vorn“ kannst du es selbst probieren."
      : `<b>Alles erledigt!</b> ${s.ende || ""}`;
    if (neu) zeige(f);
    if (W.gezeigt) return;
    if (ort) stand.sterne[ort] = 1;
    stand.merken();
    merke();
    gut();
  };
  const woran = (i, t) => {
    const p = q(".ki-ziele").children[i].querySelector(".ki-woran");
    p.hidden = !t;
    p.innerHTML = t || "";
    if (t) zeige(p.closest("li"));
  };
  auftrag.addEventListener("click", e => {
    const zu = e.target.closest(".ki-ziele > li:not(.dran, .auf)");
    if (zu) {
      zu.classList.add("auf");
      zeige(zu);
    }
    const t = e.target.closest("[data-t]");
    if (t) {
      const p = t.nextElementSibling;
      p.hidden = !p.hidden;
      t.setAttribute("aria-expanded", !p.hidden);
      fehlt(t.closest("li"), +t.dataset.t);
    }
    const f = e.target.closest("[data-f]");
    if (f) {
      const [i, j] = f.dataset.f.split(".");
      if (W.antworten["b" + i]) return;
      const ok = ZIELE[i].frage[j].startsWith("*");
      f.parentElement.querySelectorAll("button").forEach(k => k.classList.remove("ja", "nein"));
      f.classList.add(ok ? "ja" : "nein");
      W.antworten[i] = ok;
      woran(i, ok ? "" : ZIELE[i].falsch || "");
      W.pruefe();
    }
  });
  const glatt = t => t.toLowerCase().replace(/[\s.„“"'!%]/g, "");
  auftrag.addEventListener("submit", e => {
    e.preventDefault();
    const i = +e.target.dataset.a;
    const feld = e.target.querySelector("input");
    if (!feld.value.trim()) return;
    const ok = [].concat(ZIELE[i].antwort).some(a => glatt(a) == glatt(feld.value));
    feld.classList.toggle("ja", ok);
    feld.classList.toggle("nein", !ok);
    W.antworten[i] = ok;
    woran(i, ok ? "" : ZIELE[i].falsch || "Das ist es noch nicht.");
    W.pruefe();
  });

  /* ---------- Aufbauen, von vorn, Lösung ---------- */
  const baue = alt => {
    lauf++;
    W.melde("");
    const raum = q(".ki-raum").cloneNode(false); // alte Knöpfe ganz vergessen
    q(".ki-raum").replaceWith(raum);
    raum.className = "ki-raum p-" + s.programm;
    W.w = P.bau(raum, s.daten || {}, W);
    if (alt && W.w.setze) W.w.setze(alt);
    el.w = W.w; // für die Tests
  };
  W.vonVorn = () => {
    Object.assign(W, { antworten: {}, gezeigt: false, da: 0 });
    el.querySelectorAll(".ki-frage button, .ki-antwort input").forEach(k => k.classList.remove("ja", "nein"));
    el.querySelectorAll(".ki-antwort input").forEach(k => (k.value = ""));
    el.querySelectorAll(".ki-woran").forEach(w => (w.hidden = true));
    el.querySelectorAll(".ki-ziele .auf").forEach(li => li.classList.remove("auf"));
    baue();
    W.pruefe();
  };
  // zaehlt: Die Tests lassen die eingebaute Lösung gelten
  el.loese = async zaehlt => {
    W.vonVorn();
    W.gezeigt = !zaehlt;
    await W.w.bereit; // Töne müssen erst geladen sein
    await s.loesung?.(W.w);
    ZIELE.forEach((z, i) => {
      if (!z.frage && !z.antwort) return;
      W.antworten[i] = true;
      if (z.frage) q(`[data-f="${i}.${z.frage.findIndex(f => f.startsWith("*"))}"]`).classList.add("ja");
      else q(`[data-a="${i}"] input`).value = [].concat(z.antwort)[0];
    });
    W.pruefe();
  };
  el.labor = W;

  const messe = () => {
    const b = el.clientWidth;
    el.dataset.b = b >= 1000 ? "breit" : b >= 700 ? "mittel" : "schmal";
  };
  if (typeof ResizeObserver != "undefined") new ResizeObserver(messe).observe(el);
  messe();

  const alt = ort && stand.arbeit[ort];
  try {
    baue(alt?.st);
  } catch (e) {
    // Ein gemerkter Stand kann aus einer älteren Fassung stammen
    if (!alt) throw e;
    console.warn("Gemerkter Stand passt nicht mehr:", e);
    baue();
  }
  if (alt) {
    Object.assign(W, { antworten: alt.antworten || {}, gezeigt: !!alt.gezeigt });
    ZIELE.forEach((z, i) => {
      if (!W.antworten[i] && !W.antworten["b" + i]) return;
      if (z.frage) q(`[data-f="${i}.${z.frage.findIndex(f => f.startsWith("*"))}"]`).classList.add("ja");
      if (z.antwort) {
        const f = q(`[data-a="${i}"] input`);
        f.value = [].concat(z.antwort)[0];
        f.classList.add("ja");
      }
    });
  }
  W.pruefe();
  return W;
};

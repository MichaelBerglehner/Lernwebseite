/* Python-Werkstatt, Teil 6b: Struktogramme selbst bauen, mit Ziehen oder Antippen.

   PLANER(Element, Schritt, { gut, ort, folie }). Angaben zum Schritt { art: "planer", … }:
     text       die Aufgabe
     loesung    Python-Text. Seine Bausteine liegen durcheinander bereit und müssen an die richtige Stelle.
                Eine Liste mit mehreren Texten erlaubt mehrere Lösungen, die Bausteine kommen aus dem ersten.
     falsch     überzählige Bausteine: [{ a: "aus", t: "Ausgabe: 5" }]
     bausteine  statt loesung: alle Bausteine in dieser Reihenfolge, [{ a: "mal", t: "Wiederhole 5-mal" }, …]. Dann kann
                niemand prüfen, ob der Plan stimmt, auch die Werkstatt nicht (Leistungsnachweise)
     frei       true: leere Bausteine zum Selbstbeschriften. muss: ["wenn", "ein"] sagt, was vorkommen soll
     weiter     Schlüssel eines Programms: Ein Knopf legt das Python-Gerüst dort ab, zum Beispiel "projekt"
     nachher    Funktion, die danach läuft (pythonwerkstatt.html) */
const PLANER = (el, s, { gut = () => {}, ort = "", folie } = {}) => {
  const { esc } = PLAN;
  const ART = {
    tu: "Anweisung",
    ein: "Eingabe",
    aus: "Ausgabe",
    wenn: "Verzweigung",
    mal: "Zählschleife",
    solange: "Schleife mit Bedingung",
    ruf: "Funktion aufrufen",
    raus: "Verlassen",
  };
  const LEER = {
    tu: "Setze … auf …",
    ein: "Eingabe: …",
    aus: "Ausgabe: …",
    wenn: "… größer als …?",
    mal: "Wiederhole …-mal",
    solange: "Solange …",
    ruf: "…()",
  };
  const kopie = x => JSON.parse(JSON.stringify(x));
  const nackt = k => ({
    a: k.a,
    t: k.t,
    ...(k.f && { f: k.f }),
    ...(k.a == "wenn" ? { ja: [], nein: [] } : k.S || ["mal", "solange"].includes(k.a) ? { S: [] } : {}),
  });
  const flach = S => S.flatMap(k => [nackt(k), ...flach(k.ja || k.S || []), ...flach(k.nein || [])]);
  const aus = t => PLAN.ausPython(PY.lies(t), t)[0].S;
  const loesungen = s.loesung ? [s.loesung].flat().map(aus) : [];
  const alle = s.frei
    ? []
    : (s.bausteine?.map(nackt) || [...flach(loesungen[0]), ...(s.falsch || []).map(nackt)]).map((k, i) => ({
        ...k,
        nr: i,
      }));
  const reihe = s.bausteine ? alle : planMisch(alle);
  const platz = "plan:" + (s.speicher || ort);

  let S = [];
  let arm = null; // Baustein, der gleich eingesetzt wird
  let wahl = null; // angeklickter Baustein im Plan
  let ansicht = "struktogramm";
  let weg = [];
  let fehler = null;
  try {
    S = JSON.parse(PYSTAND.prog[platz] || "[]");
  } catch (e) {
    S = [];
  }

  el.classList.add("pyp-bau");
  el.innerHTML = `<div class="pyp-links"><div class="pyp-text">${[s.text || ""]
    .flat()
    .map(t => (/^</.test(t) ? t : `<p>${t}</p>`))
    .join(
      "",
    )}</div><b class="pyp-kopf">${s.frei ? "Bausteine" : "Diese Bausteine liegen bereit"}</b><div class="pyp-lager"></div></div>
<div class="pyp-rechts"><div class="pyp-werk"><button type="button" data-v="struktogramm">Struktogramm</button><button type="button" data-v="ablauf">Ablaufplan</button><button type="button" data-v="pseudo">Pseudocode</button><button type="button" class="pyp-zurueck" title="Rückgängig" aria-label="Rückgängig">${PYWERKSTATT.ZEICHEN.zurueck}</button><button type="button" class="pyp-bild" title="Als Bild speichern" aria-label="Als Bild speichern">${PYWERKSTATT.ZEICHEN.speichern}</button></div><div class="pyp-feld"></div><div class="pyp-wahl" hidden></div><div class="pyw-tipp"></div><div class="pyp-unten"><button type="button" class="pr"${s.frei || s.bausteine ? " hidden" : ""}>Prüfen</button>${s.weiter ? '<button type="button" class="pyp-weiter hell">Als Python-Gerüst übernehmen</button>' : ""}<div class="antwort" role="status"></div></div></div>`;
  const q = x => el.querySelector(x);
  const tippfeld = folie?.querySelector(".tippfeld");
  if (tippfeld) q(".pyw-tipp").append(tippfeld); // wie in der Werkstatt: Tipps stehen unten, nicht in der Kopfzeile
  const feld = q(".pyp-feld");
  const lager = q(".pyp-lager");
  const antwort = (t, art = "") => {
    q(".antwort").className = "antwort " + art;
    q(".antwort").innerHTML = t;
  };

  /* ---------- Stellen im Plan: "0.2.ja.1" ---------- */
  const liste = P => {
    let L = S;
    for (let i = 0; i + 1 < P.length; i += 2) L = L[P[i]][P[i + 1]];
    return L;
  };
  const teile = p => p.split(".").slice(1); // die erste Zahl ist die Nummer des Plans
  const hole = p => {
    const P = teile(p);
    return liste(P.slice(0, -1).concat("x"))[P.at(-1)];
  };
  const merke = () => {
    weg.push(JSON.stringify(S));
    if (weg.length > 60) weg.shift();
    fehler = null;
    antwort("");
  };
  function nimm(p) {
    const P = teile(p);
    return liste(P.slice(0, -1).concat("x")).splice(P.at(-1), 1)[0];
  }
  function setz(p, k) {
    const P = teile(p);
    liste(P.slice(0, -1).concat("x")).splice(P.at(-1), 0, k);
  }
  const drin = () => new Set(flachNr(S));
  const flachNr = S => S.flatMap(k => [k.nr, ...flachNr(k.ja || k.S || []), ...flachNr(k.nein || [])]);

  function male() {
    el.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v == ansicht));
    const T = [{ name: "", S }];
    if (ansicht == "struktogramm") {
      const breite = Math.min(560, Math.max(280, feld.clientWidth - 34));
      feld.innerHTML = PLAN.struktogramm(T, { breite, luecken: true });
      if (!S.length)
        feld.insertAdjacentHTML(
          "beforeend",
          '<p class="leer">Zieh den ersten Baustein hierher. Oder tipp ihn an und dann das Plus.</p>',
        );
      if (wahl) feld.querySelector(`[data-p="${wahl}"]`)?.classList.add("gewaehlt");
      if (fehler) feld.querySelector(`[data-p="${fehler}"]`)?.classList.add("p-falsch");
    } else if (ansicht == "ablauf") feld.innerHTML = PLAN.ablauf(T);
    else feld.innerHTML = `<pre class="pyw-pseudo">${esc(PLAN.pseudo(T))}</pre>`;
    q(".pyp-zurueck").disabled = !weg.length;
    q(".pyp-bild").disabled = !S.length || ansicht == "pseudo";
    el.classList.toggle("bewaffnet", !!arm);

    const da = drin();
    lager.innerHTML = s.frei
      ? Object.entries(LEER)
          .map(
            ([a, t]) =>
              `<button type="button" class="pyp-stein pyp-s-${a}${arm?.a == a ? " an" : ""}" data-a="${a}">${ART[a]}</button>`,
          )
          .join("")
      : reihe
          .filter(k => !da.has(k.nr))
          .map(
            k =>
              `<button type="button" class="pyp-stein pyp-s-${k.a}${arm?.nr == k.nr ? " an" : ""}" data-nr="${k.nr}">${esc(k.t)}</button>`,
          )
          .join("") || '<p class="leer">Alle Bausteine sind verbaut.</p>';

    const w = q(".pyp-wahl");
    const k = wahl && ansicht == "struktogramm" && hole(wahl);
    w.hidden = !k;
    if (k) {
      w.innerHTML = `${s.frei ? `<label>${ART[k.a]} <input type="text" value="${esc(k.t)}" autocomplete="off"></label>` : `<span>${ART[k.a]}: <b>${esc(k.t)}</b></span>`}<button type="button" class="pyp-loesch hell">${s.frei ? "Löschen" : "Zurücklegen"}</button>`;
      w.querySelector(".pyp-loesch").onclick = () => {
        merke();
        nimm(wahl);
        wahl = null;
        fertig();
      };
      const i = w.querySelector("input");
      if (i) {
        i.oninput = () => {
          k.t = i.value;
          sichere();
          const breite = Math.min(560, Math.max(280, feld.clientWidth - 34));
          feld.innerHTML = PLAN.struktogramm([{ name: "", S }], { breite, luecken: true });
          feld.querySelector(`[data-p="${wahl}"]`)?.classList.add("gewaehlt");
        };
        i.onkeydown = e => {
          if (e.key == "Enter") {
            wahl = null;
            male();
          }
        };
      }
    }
  }
  const sichere = () => {
    PYSTAND.prog[platz] = JSON.stringify(S);
    PYSTAND.merken();
  };
  function fertig() {
    sichere();
    male();
    if (s.frei) pruefeFrei();
  }

  function setzeEin(wo, k) {
    merke();
    const neu = s.frei
      ? { ...nackt({ ...k, S: k.a == "mal" || k.a == "solange" ? [] : undefined }), nr: undefined }
      : { ...kopie(k) };
    setz(wo, neu);
    arm = null;
    wahl = s.frei ? wo : null;
    fertig();
    if (s.frei) {
      const i = q(".pyp-wahl input");
      i?.focus({ preventScroll: true });
      i?.select();
    }
  }
  const stein = b => (b.dataset.a ? { a: b.dataset.a, t: LEER[b.dataset.a] } : alle[b.dataset.nr]);

  /* ---------- Antippen und Ziehen ---------- */
  el.addEventListener("pointerdown", e => {
    if (e.button) return;
    const b = e.target.closest(".pyp-stein");
    const g = ansicht == "struktogramm" && e.target.closest(".pyp[data-p]");
    if (!b && !g) return;
    const [x0, y0] = [e.clientX, e.clientY];
    let geist = null;
    let ziel = null;
    const p = g?.dataset.p;
    const k = b ? stein(b) : hole(p);
    const nah = m => {
      let best = null;
      let weit = 44;
      feld.querySelectorAll(".pyp-luecke").forEach(l => {
        // Ein Baustein kann nicht in sich selbst landen
        if (p && (l.dataset.wo + ".").startsWith(p + ".")) return;
        const r = l.firstElementChild.getBoundingClientRect();
        if (m.clientX < r.left - 12 || m.clientX > r.right + 12) return;
        const d =
          Math.max(0, Math.abs(m.clientY - (r.top + r.bottom) / 2) - (r.height > 22 ? r.height / 2 : 0)) +
          r.width / 4000;
        if (d < weit) [best, weit] = [l, d];
      });
      return best;
    };
    const bewegt = m => {
      if (!geist) {
        if (Math.hypot(m.clientX - x0, m.clientY - y0) < 7) return;
        if (ansicht != "struktogramm") {
          ansicht = "struktogramm";
          male();
        }
        geist = document.createElement("div");
        geist.className = "pyp-geist pyp-s-" + k.a;
        geist.textContent = k.t;
        document.body.append(geist);
        el.classList.add("zieht");
        arm = null;
      }
      m.preventDefault();
      geist.style.transform = `translate(${m.clientX + 8}px,${m.clientY - 20}px)`;
      const l = nah(m);
      if (l != ziel) {
        ziel?.classList.remove("nah");
        l?.classList.add("nah");
        ziel = l;
      }
    };
    const los = m => {
      removeEventListener("pointermove", bewegt);
      removeEventListener("pointerup", los);
      removeEventListener("pointercancel", los);
      el.classList.remove("zieht");
      if (!geist) {
        if (m.type != "pointerup") return;
        if (b) {
          arm = arm && (arm.nr ?? arm.a) === (k.nr ?? k.a) ? null : k;
          wahl = null;
          if (ansicht != "struktogramm") ansicht = "struktogramm";
          male();
        } else if (!arm) {
          wahl = wahl == p ? null : p;
          male();
        }
        return;
      }
      geist.remove();
      const wo = ziel?.dataset.wo;
      if (!wo) return male();
      if (b) return setzeEin(wo, k);
      // Verschieben: Beim Herausnehmen rutschen die Stellen dahinter eins nach vorn
      merke();
      const P = p.split(".");
      const Q = wo.split(".");
      const gleich = P.slice(0, -1).every((x, i) => Q[i] == x);
      const x = nimm(p);
      if (gleich && +Q[P.length - 1] > +P.at(-1)) Q[P.length - 1] = +Q[P.length - 1] - 1;
      setz(Q.join("."), x);
      wahl = null;
      fertig();
    };
    addEventListener("pointermove", bewegt, { passive: false });
    addEventListener("pointerup", los);
    addEventListener("pointercancel", los);
  });
  feld.addEventListener("click", e => {
    const l = e.target.closest(".pyp-luecke");
    if (l && arm) setzeEin(l.dataset.wo, arm);
  });
  el.querySelectorAll("[data-v]").forEach(
    b =>
      (b.onclick = () => {
        ansicht = b.dataset.v;
        arm = wahl = null;
        male();
      }),
  );
  q(".pyp-zurueck").onclick = () => {
    if (!weg.length) return;
    S = JSON.parse(weg.pop());
    wahl = fehler = null;
    sichere();
    male();
  };
  q(".pyp-bild").onclick = () =>
    PLAN.bild(
      feld.querySelector("svg.pyplan").outerHTML.replace(/<g class="pyp-luecke".*?<\/g>/g, ""),
      (typeof s.datei == "function" ? s.datei() : s.datei) || "Mein Struktogramm",
    );
  if (s.weiter)
    q(".pyp-weiter").onclick = () => {
      if (!S.length) return antwort("Dein Plan ist noch leer.", "falsch");
      const davor = PYSTAND.prog[s.weiter];
      if (davor?.trim() && !confirm("Dort steht schon ein Programm. Soll das Gerüst es ersetzen?")) return;
      PYSTAND.prog[s.weiter] = PLAN.geruest([{ name: "", S }]);
      PYSTAND.merken();
      if (s.nachher) return s.nachher();
      antwort("Das Gerüst wartet auf der nächsten Seite im Editor.", "gut");
    };

  /* ---------- Prüfen ---------- */
  // Wo ist der erste Unterschied? [Stelle, was hier stehen müsste] oder null
  function anders(A, B, p) {
    for (let i = 0; i < Math.max(A.length, B.length); i++) {
      const wo = `${p}.${i}`;
      if (!A[i] || !B[i] || A[i].a != B[i].a || A[i].t != B[i].t) return [wo, B[i], A[i]];
      for (const n of ["ja", "nein", "S"]) {
        const x = B[i][n] && anders(A[i][n] || [], B[i][n], `${wo}.${n}`);
        if (x) return x;
      }
    }
    return null;
  }
  const naechste = () =>
    loesungen
      .map(L => anders(S, L, "0"))
      .sort((a, b) => (a ? 1 : 0) - (b ? 1 : 0) || (b?.[0] || "").localeCompare(a?.[0] || ""))[0];
  q(".pr").onclick = () => {
    const x = naechste();
    fehler = null;
    if (!x) {
      antwort("Dein Plan stimmt! Oben kannst du ihn auch als Ablaufplan ansehen.", "gut");
      PYSTAND.sterne[ort] = 1;
      PYSTAND.merken();
      gut();
    } else if (!S.length) antwort("Hier ist noch nichts.", "falsch");
    else if (x[2]) {
      fehler = x[0];
      antwort(`„${esc(x[2].t)}“ passt an dieser Stelle noch nicht.`, "falsch");
    } else
      antwort(
        x[0].split(".").length > 2 && x[0].endsWith(".0")
          ? `Ein Zweig oder eine Schleife ist noch leer.`
          : "So weit stimmt alles. Es fehlt aber noch etwas.",
        "falsch",
      );
    male();
  };
  function pruefeFrei() {
    const F = flach(S);
    const fehlt = (s.muss || []).filter(a => !F.some(k => k.a == a));
    if (S.length >= (s.mindestens || 3) && !fehlt.length) {
      PYSTAND.sterne[ort] = 1;
      gut();
    }
  }
  el.tipp = () => {
    const x = naechste();
    if (!x) return "Alles sitzt richtig. Klick auf „Prüfen“.";
    const [wo, soll, ist] = x;
    merke();
    if (!soll) {
      nimm(wo);
      fertig();
      return "Ein Baustein war zu viel. Er liegt wieder links.";
    }
    // Den gesuchten Baustein im Plan herausnehmen, falls er woanders steckt
    const finde = (L, p) => {
      for (let i = 0; i < L.length; i++) {
        const q = `${p}.${i}`;
        if (L[i].a == soll.a && L[i].t == soll.t && q >= wo) return q;
        for (const n of ["ja", "nein", "S"]) {
          const r = L[i][n] && finde(L[i][n], `${q}.${n}`);
          if (r) return r;
        }
      }
      return null;
    };
    const da = drin();
    const frei = alle.find(k => !da.has(k.nr) && k.a == soll.a && k.t == soll.t);
    if (frei) setz(wo, kopie(frei));
    else {
      const p = finde(S, "0");
      const k = nimm(p);
      const leer = { ...k, ...(k.ja ? { ja: [], nein: [] } : k.S ? { S: [] } : {}) };
      setz(wo, leer);
      [...(k.ja || k.S || []), ...(k.nein || [])].forEach((y, i) =>
        setz(
          wo.replace(/\d+$/, n => +n + 1 + i),
          y,
        ),
      );
    }
    void ist;
    fertig();
    return `„${esc(soll.t)}“ sitzt jetzt richtig.`;
  };

  addEventListener("resize", () => el.isConnected && !folie?.hidden && male());
  male();
  if (s.frei) pruefeFrei();
};
// Mischen, aber nie zufällig schon richtig
function planMisch(L) {
  for (let versuch = 0; versuch < 20; versuch++) {
    const M = [...L].sort(() => Math.random() - 0.5);
    if (L.length < 3 || M.some((x, i) => x !== L[i])) return M;
  }
  return L;
}

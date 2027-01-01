/* Python-Werkstatt, Teil 11: der Rahmen. Links Aufgabe, Plan und Spickzettel, Bühne, Ausgabe und Startknopf,
   rechts Editor, Gedächtnis und Pythia.

   PYWERKSTATT.bau(Element, Schritt, { gut, ort, folie, frei }) baut eine Aufgabe auf. Die Angaben zu einem Schritt stehen
   in aufgabe.js. Mit frei: true gibt es keine Aufgabe (pythonwerkstatt.html, siehe frei.js).

   Für Leistungsnachweise hat der Schritt { frei: true, pruefung: true }: Pythia nennt dann nur den Fehler, ohne Tipps und
   Hinweise. Plan, Öffnen und Speichern fehlen, den Spickzettel gibt es mit spick: 12. Mit sperre(Baum) lässt sich ein
   Programm ablehnen: Gibt die Funktion einen Satz zurück, sagt ihn Pythia, statt zu starten. */
const PYWERKSTATT = (() => {
  const { esc } = PY;
  // Millisekunden für einen Schritt. Beim Hasen läuft das Programm ohne Pause und ohne Erklärung
  const TEMPO = [1900, 1000, 450, 140, 0];
  const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ZEICHEN = {
    start: I('<path class="v" d="M7 4l13 8-13 8z"/>'),
    stopp: I('<path class="v" d="M6 6h12v12H6z"/>'),
    schritt: I('<path class="v" d="M5 5l9 7-9 7z"/><path d="M18 5v14"/>'),
    zurueck: I('<path d="M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>'),
    vor: I('<path d="M15 5l5 5-5 5M20 10H10a5 5 0 0 0 0 10h3"/>'),
    speichern: I('<path d="M12 4v11M7 10.500l5 5 5-5M5 20h14"/>'),
    oeffnen: I('<path d="M12 16V5M7 9.500l5-5 5 5M5 20h14"/>'),
    anfang: I('<path d="M5 12a7 7 0 1 0 2.500-5.400M8 3v4.200h-4.200"/>'),
    schrift: I('<path d="M3 19L8 6l5 13M5 14.500h6M14.500 19l3.200-8 3.200 8M15.700 16.500h4"/>'),
    schnecke:
      '<svg viewBox="0 0 34 24" aria-hidden="true"><path class="v" d="M2 21q2-3 6-3h13q3 0 4-4l1-4q1-3 4-3t3 4q0 6-4 8.500-1 1.500-4 1.500z"/><path d="M28 8l-1-5M31 8l2-4.500"/><circle class="v" cx="13" cy="11.500" r="7.500"/><path class="hell" d="M13 12a2 2 0 1 1 2 2 4.300 4.300 0 1 1-4.300-4.500"/></svg>',
    hase: '<svg viewBox="0 0 34 24" aria-hidden="true"><path class="v" d="M3 13a3 3 0 0 1 4-3.500Q11 5 18 6.500l3 1.500Q17 3 15 1.500q4-1 7.500 5.500Q22 2 21.500 0q4 1 4.500 7.500 6 1 6 5t-6 3.500l3 5h-4l-4-4-5 1 4 3.500h-6L10 19l-4 2.500H2.500L7 16q-4 0-4-3z"/><circle class="hell voll" cx="27" cy="11" r="1.300"/></svg>',
  };
  // In der freien Werkstatt fährt Happs auf dieser Karte
  const FREIEKARTE = [
    "###########",
    "#>..h...###",
    "#.##.##.###",
    "#.##.##..F#",
    "#....s.####",
    "###########",
  ];
  const HALLO = [
    "Ich höre. Aber denk dran: Ich verstehe nur Python und nehme alles wörtlich.",
    "Kopfhörer auf. Ich bin bereit.",
    "Schreib los. Ich lese jede Zeile mit, eine nach der anderen.",
    "Ich tue genau, was da steht. Nicht mehr und nicht weniger.",
    "Lieber oft starten als lange grübeln.",
    "Na, was soll ich heute übersetzen?",
    "Wenn etwas klemmt: Der Spickzettel hilft weiter.",
  ];
  const LOB = [
    "Stimmt genau!",
    "Perfekt übersetzt!",
    "Läuft!",
    "Sauber programmiert!",
    "Das verstehe ich auf Anhieb!",
  ];
  const ausgedacht = w =>
    w instanceof PY.Funktion || w instanceof PY.Eingebaut || w instanceof PY.Klasse || w instanceof PY.Modul;

  function bau(el, s, { gut = () => {}, ort = "", folie, frei = false } = {}) {
    const vorhersage = s.modus == "vorhersage";
    const N = s.stufen.length;
    const T = () => ({ ...s, ...s.stufen[st] });
    let st = 0;
    let nr = 0; // Karte von Happs
    let kartenOk = [];
    let B = null; // Bühne
    let P = null; // Puzzle, solange es offen ist
    let L = null; // der letzte Lauf
    let Z = []; // Zeilen des Programms, das gerade läuft
    let R = null; // letztes Ergebnis der Prüfung
    let setzt = false; // Text kommt vom Programm, nicht von der Tastatur
    let tippte = false;

    el.className = `pyw${vorhersage ? " vorhersage" : ""}${frei ? " frei" : ""}${s.pruefung ? " pruefung" : ""}`;
    el.innerHTML = `<div class="pyw-links"><div class="pyw-reiter" role="tablist">${[
      ["aufgabe", frei ? "Beispiele" : "Aufgabe"],
      ...(frei ? [["lauf", "Ausgabe"]] : []), // Ohne Aufgabe bekommt die Bühne beim Start die ganze Höhe
      ["plan", "Plan"],
      ["spick", "Spickzettel"],
    ]
      .filter(([r]) => !s.pruefung || r == "aufgabe" || (r == "spick" && s.spick))
      .map(
        ([r, t], i) => `<button type="button" role="tab" data-r="${r}" aria-selected="${!i}">${t}</button>`,
      )
      .join(
        "",
      )}</div><div class="pyw-blatt" data-r="aufgabe"><div class="pyw-text"></div><div class="pyw-vorher" hidden></div><div class="pyw-ziele" hidden></div></div><div class="pyw-blatt" data-r="plan" hidden></div><div class="pyw-blatt" data-r="spick" hidden></div><div class="pyw-tafel"><div class="pyw-buehne" hidden></div><div class="pyw-konsole"><div class="pyw-aus" role="log" tabindex="0" aria-label="Ausgabe"></div></div></div><div class="pyw-knoepfe"><button type="button" class="pyw-start"></button><button type="button" class="pyw-schritt" title="Einen Schritt weiter (F10)">${ZEICHEN.schritt}<span>Schritt</span></button><button type="button" class="pyw-stopp" title="Stopp" aria-label="Stopp" hidden>${ZEICHEN.stopp}</button><label class="pyw-tempo" title="Tempo">${ZEICHEN.schnecke}<input type="range" min="0" max="4" step="1" aria-label="Tempo">${ZEICHEN.hase}</label></div></div>
<div class="pyw-rechts"><div class="pyw-kopf"><b class="pyw-datei"></b><div class="pyw-werk"><button type="button" class="pyw-zurueck" aria-label="Rückgängig" title="Rückgängig (Strg + Z)">${ZEICHEN.zurueck}</button><button type="button" class="pyw-vor" aria-label="Wiederholen" title="Wiederholen (Strg + Y)">${ZEICHEN.vor}</button><button type="button" class="pyw-anfang" aria-label="Von vorn anfangen" title="Von vorn anfangen">${ZEICHEN.anfang}</button><button type="button" class="pyw-schrift" aria-label="Schriftgröße" title="Schriftgröße">${ZEICHEN.schrift}</button><button type="button" class="pyw-oeffnen" aria-label="Python-Datei öffnen" title="Python-Datei öffnen">${ZEICHEN.oeffnen}</button><button type="button" class="pyw-speichern" aria-label="Als Python-Datei speichern" title="Als Python-Datei speichern">${ZEICHEN.speichern}</button></div></div>
<div class="pyw-editor"></div><div class="pyw-puzzle" hidden></div><div class="pyw-speicher" hidden aria-label="Pythias Gedächtnis"></div><div class="pyw-tipp"></div><div class="pyw-pythia"><img src="${PYSTAND.bild("pythia-ruhig")}" alt="Pythia"><div class="pyw-blase" role="status"></div></div></div>`;
    const q = x => el.querySelector(x);
    const alle = x => [...el.querySelectorAll(x)];

    /* ---------- Pythia spricht ---------- */
    const MIENE = { "": "ruhig", redet: "redet", fehler: "stutzt", acht: "stutzt", gut: "freut" };
    function sagt(html, art = "", knopf) {
      const b = q(".pyw-blase");
      b.className = "pyw-blase " + art;
      b.innerHTML = html + (knopf ? ` <button type="button">${knopf[0]}</button>` : "");
      if (knopf) b.querySelector(":scope>button").onclick = knopf[1];
      const neu = PYSTAND.bild("pythia-" + MIENE[art]);
      const p = q(".pyw-pythia img");
      if (p.getAttribute("src") != neu) p.src = neu;
    }

    /* ---------- Stufen in der Kopfzeile ---------- */
    const kopf = document.createElement("div");
    kopf.className = "pyw-stufen";
    kopf.setAttribute("role", "group");
    kopf.setAttribute("aria-label", "Stufe");
    if (N > 1) {
      kopf.innerHTML = s.stufen
        .map(
          (x, i) =>
            `<button type="button" data-n="${i}" aria-label="Stufe ${i + 1}: ${["leicht", "mittel", "schwer"][i]}">${"★".repeat(i + 1)}</button>`,
        )
        .join("");
      const h = folie?.querySelector(".seite h2");
      if (h) h.after(kopf);
      else q(".pyw-links").prepend(kopf);
      kopf.onclick = e => {
        const b = e.target.closest("button");
        if (b && +b.dataset.n != st) stufe(+b.dataset.n);
      };
    }
    const sterne = () => PYSTAND.sterne[ort] || 0;
    const malStufen = () =>
      kopf.querySelectorAll("button").forEach((b, i) => {
        b.classList.toggle("ok", i < sterne());
        b.setAttribute("aria-pressed", i == st);
      });
    const tippfeld = folie?.querySelector(".tippfeld");
    if (tippfeld) q(".pyw-tipp").append(tippfeld);

    /* ---------- Reiter ---------- */
    let reiter = "aufgabe";
    function zeigReiter(r) {
      reiter = r;
      alle(".pyw-reiter button").forEach(b => b.setAttribute("aria-selected", b.dataset.r == r));
      alle(".pyw-blatt").forEach(b => (b.hidden = b.dataset.r != r));
      el.dataset.reiter = r;
      if (r == "plan") malPlan();
      if (r == "spick") malSpick();
      B?.passe();
    }
    alle(".pyw-reiter button").forEach(b => (b.onclick = () => zeigReiter(b.dataset.r)));

    /* ---------- Plan des Programms ---------- */
    let planArt = "struktogramm";
    let planText = null;
    function malPlan() {
      const p = q('.pyw-blatt[data-r="plan"]');
      if (p.hidden) return;
      const text = quelle();
      const ident = planArt + PYSTAND.worte + p.clientWidth + text;
      if (ident == planText) return;
      planText = ident;
      if (!p.firstChild) {
        p.innerHTML = `<div class="pyw-planwahl">${[
          ["struktogramm", "Struktogramm"],
          ["ablauf", "Ablaufplan"],
          ["pseudo", "Pseudocode"],
        ]
          .map(([a, t]) => `<button type="button" data-a="${a}">${t}</button>`)
          .join(
            "",
          )}<label><input type="checkbox"> Python-Text</label><button type="button" class="pyw-planbild" title="Als Bild speichern" aria-label="Als Bild speichern">${ZEICHEN.speichern}</button></div><div class="pyw-planbox" tabindex="0"></div><p class="pyw-planhinweis" hidden>Im Programm steckt noch ein Fehler. Der Plan zeigt den letzten Stand davor.</p>`;
        p.querySelectorAll("[data-a]").forEach(
          b =>
            (b.onclick = () => {
              planArt = b.dataset.a;
              malPlan();
            }),
        );
        p.querySelector("input").onchange = e => {
          PYSTAND.worte = !e.target.checked;
          malPlan();
        };
        p.querySelector(".pyw-planbild").onclick = () => {
          const svg = p.querySelector(".pyw-planbox svg");
          if (svg)
            PLAN.bild(svg.outerHTML, `${dateiname()} ${planArt == "ablauf" ? "Ablaufplan" : "Struktogramm"}`);
        };
        p.querySelector(".pyw-planbox").onclick = e => {
          const z = +e.target.closest("[data-z]")?.dataset.z;
          if (!z || (F.lage != "aus" && F.lage != "haelt")) return;
          E.marke(z, "jetzt");
          setTimeout(() => F.lage == "aus" && E.marke(null, "jetzt"), 1500);
        };
      }
      p.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a == planArt));
      p.querySelector("input").checked = !PYSTAND.worte;
      p.querySelector(".pyw-planbild").disabled = planArt == "pseudo";
      const box = p.querySelector(".pyw-planbox");
      const hinweis = p.querySelector(".pyw-planhinweis");
      if (!/^\s*[^\s#]/m.test(text)) {
        hinweis.hidden = true;
        box.innerHTML = '<p class="leer">Hier entsteht der Plan zu deinem Programm.</p>';
        return;
      }
      try {
        const plan = PLAN.ausPython(PY.lies(text), text, { worte: PYSTAND.worte });
        hinweis.hidden = true;
        box.innerHTML =
          planArt == "pseudo"
            ? `<pre class="pyw-pseudo">${esc(PLAN.pseudo(plan))}</pre>`
            : planArt == "ablauf"
              ? PLAN.ablauf(plan)
              : PLAN.struktogramm(plan, { breite: Math.min(560, Math.max(260, box.clientWidth - 26)) });
      } catch (e) {
        if (!(e instanceof PY.Fehler)) throw e;
        hinweis.hidden = false;
        if (!box.firstChild) box.innerHTML = "";
      }
    }
    function planZeile(z) {
      if (reiter != "plan") return;
      const box = q(".pyw-planbox");
      if (!box) return;
      box.querySelectorAll(".z-jetzt").forEach(g => g.classList.remove("z-jetzt"));
      const g = z && box.querySelector(`[data-z="${z}"]`);
      if (!g) return;
      g.classList.add("z-jetzt");
      const [a, b] = [g.getBoundingClientRect(), box.getBoundingClientRect()];
      if (a.top < b.top || a.bottom > b.bottom) box.scrollTop += a.top - b.top - 40;
    }

    /* ---------- Spickzettel ---------- */
    function malSpick() {
      const p = q('.pyw-blatt[data-r="spick"]');
      if (p.firstChild) return;
      const bis = s.spick || (frei ? 99 : +(location.hash.match(/-i261-(\d+)/)?.[1] || 99));
      p.innerHTML = PYSPICK.html(bis);
      p.onclick = e => {
        const b = e.target.closest(".pys-code");
        if (!b || vorhersage || P || F.lage != "aus") return;
        E.fuegEin(PYSPICK.code(b.dataset.n));
      };
    }

    /* ---------- Ausgabe ---------- */
    const aus = q(".pyw-aus");
    let puffer = [];
    let geplant = 0;
    let zeichen = 0;
    // Vor dem ersten Start steht hier ein Beispiel, wie es am Ende aussehen kann
    function leeren(beispiel = false) {
      puffer = [];
      zeichen = 0;
      aus.replaceChildren();
      el.classList.remove("ausgabe");
      if (!beispiel || !T().beispiel || T().buehne) return;
      const v = document.createElement("div");
      v.className = "pyw-vorschau";
      v.innerHTML = `<b>So kann es am Ende aussehen:</b>${muster(T().beispiel)}`;
      aus.append(v);
    }
    function raus(t, art = "") {
      const l = puffer.at(-1);
      if (l && l[1] == art) l[0] += t;
      else puffer.push([t, art]);
      if (!geplant) geplant = requestAnimationFrame(schreibe);
    }
    function schreibe() {
      cancelAnimationFrame(geplant);
      geplant = 0;
      if (!puffer.length) return;
      el.classList.add("ausgabe");
      for (let [t, art] of puffer) {
        if (t.length > 30000) t = "…" + t.slice(-30000);
        const l = aus.lastElementChild;
        if (l && l.className == art && l.tagName == "SPAN") l.append(t);
        else {
          const n = document.createElement("span");
          n.className = art;
          n.textContent = t;
          aus.append(n);
        }
        zeichen += t.length;
      }
      puffer = [];
      aus.querySelector(".pyw-vorschau")?.remove();
      while (zeichen > 60000 && aus.childElementCount) {
        const e = aus.firstElementChild;
        const t = e.textContent;
        if (aus.childElementCount == 1 || t.length > 30000) {
          e.textContent = t.slice(-30000);
          zeichen = aus.textContent.length;
          break;
        }
        zeichen -= t.length;
        e.remove();
      }
      aus.scrollTop = aus.scrollHeight;
    }
    let ein = null; // offenes Eingabefeld
    const vorrat = []; // Eingaben, die schon feststehen (Vorhersage)
    function eingabe(frage) {
      raus(frage);
      schreibe();
      el.classList.add("ausgabe");
      if (vorrat.length) {
        const w = vorrat.shift();
        raus(w + "\n", "ein");
        return new Promise(ja => setTimeout(() => ja(w), tempo() ? 500 : 0));
      }
      return new Promise(ja => {
        const f = document.createElement("form");
        f.innerHTML =
          '<input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Eingabe"><button>OK</button>';
        aus.append(f);
        ein = f;
        aus.scrollTop = aus.scrollHeight;
        const i = f.querySelector("input");
        i.focus({ preventScroll: true });
        f.onsubmit = e => {
          e.preventDefault();
          const w = i.value;
          f.remove();
          ein = null;
          raus(w + "\n", "ein");
          schreibe();
          ja(w);
        };
      });
    }
    aus.addEventListener("click", () => {
      if (!getSelection().toString()) ein?.querySelector("input").focus({ preventScroll: true });
    });

    /* ---------- Gedächtnis ---------- */
    let vorige = new Map();
    function malSpeicher(L, ende) {
      const p = q(".pyw-speicher");
      const S = [[null, L.G], ...L.stapel.map(x => [x.r.n, x.r])];
      const neu = new Map();
      const kasten = (n, w, wo) => {
        const id = wo + "." + n;
        const t = PY.zeigwert(w, L);
        neu.set(id, t);
        const k =
          !ende && vorige.has(id) && vorige.get(id) != t ? " anders" : !ende && !vorige.has(id) ? " neu" : "";
        const art = PY.typname(w);
        if (w instanceof PY.Liste || w instanceof PY.Tupel) {
          const A = w.a.slice(0, 14).map(x => PY.wert(x, L, 16));
          return `<span class="pyw-var liste${k}"><b>${esc(n)}</b><span class="pyw-zellen">${A.map((x, i) => `<i><sub>${i}</sub>${esc(x)}</i>`).join("") || "<em>leer</em>"}${w.a.length > 14 ? "<em>…</em>" : ""}</span><small>${PY.artname(art)}</small></span>`;
        }
        return `<span class="pyw-var${k}"><b>${esc(n)}</b><i>${esc(PY.wert(w, L, 34))}</i><small>${esc(PY.artname(art))}</small></span>`;
      };
      const teile = S.map(([name, r], i) => {
        const V = [...r.v].filter(
          ([n, w]) =>
            !n.startsWith("__") && !ausgedacht(w) && !/^<(function|module|class|built)/.test(PY.repr(w, L)),
        );
        const innen = V.map(([n, w]) => kasten(n, w, i)).join("");
        if (name === null) return innen;
        return `<span class="pyw-rahmen${i == S.length - 1 ? " oben" : ""}"><small>in ${esc(name)}()</small>${innen || "<em>noch leer</em>"}</span>`;
      });
      // Bei sehr vielen Aufrufen übereinander reichen die letzten drei
      const zeigt =
        teile.length > 4 ? [teile[0], `<em>… noch ${teile.length - 4} …</em>`, ...teile.slice(-3)] : teile;
      vorige = neu;
      p.innerHTML = zeigt.join("");
      p.hidden = !p.innerHTML;
      const k = p.querySelector(".anders,.neu");
      if (k && k.offsetTop + k.offsetHeight > p.scrollTop + p.clientHeight) p.scrollTop = k.offsetTop - 6;
      else if (k && k.offsetTop < p.scrollTop) p.scrollTop = k.offsetTop - 6;
    }
    const ohneSpeicher = () => {
      vorige = new Map();
      q(".pyw-speicher").hidden = true;
      q(".pyw-speicher").innerHTML = "";
    };

    /* ---------- Editor ---------- */
    let uhr = 0;
    const E = SCHREIBEN(q(".pyw-editor"), {
      aenderung: () => {
        if (F.lage != "aus") halt();
        ohneSpeicher();
        planZeile(0);
        if (!setzt) {
          tippte = true;
          PYSTAND.prog[platz()] = E.text;
          PYSTAND.merken();
        }
        if (R) malZiele((R = null));
        kartenOk = [];
        malKarten();
        malKnoepfe();
        clearTimeout(uhr);
        uhr = setTimeout(nebenbei, 1100);
      },
    });
    const quelle = () => (P ? P.text() : E.text);
    // Beim Schreiben schon einmal still mitlesen: Zeilen mit Fehlern bekommen einen Punkt am Rand
    function nebenbei() {
      if (reiter == "plan") malPlan();
      if (F.lage != "aus" || vorhersage || P) return;
      const hier = E.feld.value.slice(0, E.feld.selectionStart).split("\n").length;
      let H = [];
      try {
        const baum = PY.lies(E.text);
        H = s.pruefung ? [] : PY.hinweise(baum).map(h => h.zeile);
      } catch (e) {
        if (!(e instanceof PY.Fehler)) throw e;
        if (e.code != "luecke") H = [e.zeile];
      }
      E.marke(
        H.filter(z => z != hier || document.activeElement != E.feld),
        "hinweis",
      );
    }

    /* ---------- Der Lauf ---------- */
    // Auf einer Bühne sieht man auch so, was passiert. Dort erklärt Pythia nur in den langsamen Stufen jeden Schritt
    const tempo = () => (B && PYSTAND.tempo > 2 ? 0 : TEMPO[PYSTAND.tempo]);
    const F = new PY.Fahrer({
      aus: t => raus(t),
      ein: eingabe,
      tempo,
      vor: (e, l) => PY.vorher(e, Z, l),
      zeig(e, l) {
        schreibe();
        const z = e.k.z;
        E.marke(z, "jetzt");
        planZeile(z);
        malSpeicher(l);
        sagt(`<b>Zeile ${z}:</b> ${PY.sagt(e, Z, l)}`, "redet");
      },
      halt(e, l) {
        schreibe();
        E.marke(e.k.z, "jetzt");
        planZeile(e.k.z);
        malSpeicher(l);
        sagt(
          `<b>Haltepunkt in Zeile ${e.k.z}.</b> Diese Zeile kommt als Nächstes dran. Schau dir das Gedächtnis an.`,
          "redet",
        );
      },
      buehne: (e, l) => B?.ereignis(e, F.schrittweise ? 420 : [900, 600, 380, 190, 70][PYSTAND.tempo]),
      lage: () => malKnoepfe(),
      fertig(fehler, l) {
        L = l;
        schreibe();
        B?.fertig();
        E.sperre(vorhersage);
        E.marke(null, "jetzt");
        planZeile(0);
        ein?.remove();
        ein = null;
        if (fehler) return zeigFehler(fehler);
        malSpeicher(l, true);
        if (vorhersage) return vergleiche();
        pruefe();
      },
    });
    F.halte = E.halte; // Haltepunkte, die im Editor gesetzt sind

    function halt() {
      F.stopp();
      ein?.remove();
      ein = null;
      B?.neu();
      E.sperre(vorhersage);
      E.marke(null, "jetzt");
      planZeile(0);
    }
    function malKnoepfe() {
      const b = q(".pyw-start");
      const lage = F?.lage || "aus";
      const art = lage == "aus" ? "start" : lage == "haelt" ? "weiter" : "stopp";
      b.innerHTML = {
        start: ZEICHEN.start + "<span>Start</span>",
        weiter: ZEICHEN.start + "<span>Weiter</span>",
        stopp: ZEICHEN.stopp + "<span>Stopp</span>",
      }[art];
      b.title = { start: "Start (F5)", weiter: "Weiterlaufen lassen (F5)", stopp: "Stopp" }[art];
      b.classList.toggle("stopp", art == "stopp");
      q(".pyw-stopp").hidden = lage != "haelt";
      q(".pyw-schritt").disabled = lage == "wartet";
      el.dataset.lage = lage;
      const zu = vorhersage && !q(".pyw-vorher textarea")?.value.trim() && lage == "aus";
      b.disabled = zu;
      if (zu) q(".pyw-schritt").disabled = true;
      const [a, c] = E ? E.kann() : [false, false];
      q(".pyw-zurueck").disabled = !a || lage != "aus";
      q(".pyw-vor").disabled = !c || lage != "aus";
    }
    function starte(art) {
      const text = quelle();
      const t = T();
      clearTimeout(uhr);
      if (document.documentElement.classList.contains("tastatur")) document.activeElement?.blur(); // Tastatur zu
      E.sauber();
      if (!/^\s*[^\s#]/m.test(text))
        return sagt("Hier steht noch nichts, was ich tun könnte. Schreib zuerst dein Programm.", "acht");
      leeren();
      ohneSpeicher();
      Z = text.split("\n");
      let baum;
      try {
        baum = PY.lies(text);
      } catch (e) {
        if (!(e instanceof PY.Fehler)) throw e;
        return offen(text) || zeigFehler(e);
      }
      const nein = s.sperre?.(baum);
      if (nein) return sagt(nein, "acht");
      if (frei && reiter == "aufgabe") zeigReiter("lauf");
      // Ohne feste Aufgabe richtet sich die Bühne nach dem Programm: import turtle holt Hilde
      if ((frei || s.frei) && !s.pruefung) {
        const M = new Set();
        PY.jeder(baum.rumpf, k => {
          if (k.t == "import") k.M.forEach(m => M.add(m.n));
          if (k.t == "aus") M.add(k.modul);
        });
        const art = M.has("turtle")
          ? "hilde"
          : M.has("happs")
            ? "happs"
            : M.has("terrarium")
              ? "waerme"
              : undefined;
        if (art != buehneArt) baueBuehne(art);
      }
      B?.neu();
      if (R) malZiele((R = null));
      E.sperre(true);
      sagt(tempo() || art == "schritt" ? "Los geht’s." : "Ich lese …", "redet");
      vorrat.length = 0;
      if (vorhersage) vorrat.push(...(t.ein || []).map(String));
      F.start(baum, art, {
        karte: t.karten?.[nr] || t.karte || (frei || s.frei ? FREIEKARTE : undefined),
        eigeneKarte: t.eigeneKarte || frei || s.frei,
        start: t.starts?.[0],
      });
    }

    // Solange im Programm eine Lücke offen ist, führt jede andere Meldung in die Irre
    function offen(text) {
      const l = PYFARBEN.luecke(text);
      if (l) zeigFehler({ code: "luecke", zeile: l[0], s: l[1], e: l[2] });
      return !!l;
    }

    // Ein Fehler: unten wie im echten Python, bei Pythia auf Deutsch
    function zeigFehler(f) {
      const x = PY.erklaere(f);
      if (f.code == "luecke") {
        E.marke(f.zeile, "fehler", f.s, f.e);
        E.feld.focus({ preventScroll: true });
        E.luecke(
          E.text
            .split("\n")
            .slice(0, f.zeile - 1)
            .join("\n").length,
        );
        return sagt(`<b>Zeile ${f.zeile}:</b> ${x.t}${s.pruefung ? "" : " " + x.h}`, "acht");
      }
      if (f.zeile) {
        const Q = Z.length ? Z : quelle().split("\n");
        const zeile = n => (Q[n - 1] ?? "").trim();
        let bericht;
        if (f.stapel) {
          // Der Weg zum Fehler: im Hauptprogramm anfangen, dann durch jede Funktion, die gerade läuft
          const S = f.stapel;
          const O = [
            ...S.map((k, i) => [k.zeile, i ? S[i - 1].n : "<module>"]),
            [f.zeile, S.at(-1)?.n || "<module>"],
          ];
          const kurz = O.length > 4 ? [O[0], null, ...O.slice(-2)] : O;
          bericht = `Traceback (most recent call last):\n${kurz.map(z => (z ? `  File "programm.py", line ${z[0]}, in ${z[1]}\n    ${zeile(z[0])}\n` : "  …\n")).join("")}`;
        } else {
          const davor = /^ */.exec(Q[f.zeile - 1] ?? "")[0].length;
          bericht = `  File "programm.py", line ${f.zeile}\n    ${zeile(f.zeile)}\n    ${" ".repeat(Math.max(0, (f.s || 0) - davor))}^\n`;
        }
        raus(
          `${aus.textContent && !aus.textContent.endsWith("\n") ? "\n" : ""}${bericht}${x.original}\n`,
          "err",
        );
        schreibe();
      }
      if (P) P.marke(f.zeile);
      else E.marke(f.zeile, "fehler", f.s, f.e, f.zeile2);
      if (f.rahmen && L !== undefined && F.L) {
        F.L.stapel = f.stapel.map(k => ({ r: k.r, k: { z: k.zeile } }));
        malSpeicher(F.L, true);
      }
      let neu = "";
      if (x.k && !s.pruefung) {
        PYSTAND.kaefer[x.k] = (PYSTAND.kaefer[x.k] || 0) + 1;
        if (PYSTAND.kaefer[x.k] == 1)
          neu = `<span class="pyw-kaefer"><img src="${PYSTAND.bild("kaefer-" + x.k)}" alt=""> Neu in Eckis Käfersammlung: <b>${PY.KAEFER[x.k].n}</b></span>`;
        PYSTAND.merken();
      }
      sagt(
        `<b>${f.zeile ? `Zeile ${f.zeile}: ` : ""}${x.t}</b> ${s.pruefung ? "" : x.h}<small>${esc(x.original)}</small>${neu}`,
        "fehler",
      );
    }

    /* ---------- Prüfen ---------- */
    function pruefe() {
      const t = T();
      const text = quelle();
      if (offen(text)) return;
      if (s.pruefung) return sagt("Fertig, kein Fehler. Ob das Ergebnis stimmt, musst du selbst prüfen.");
      const H = PY.hinweise(PY.lies(text));
      E.marke(
        H.map(h => h.zeile),
        "hinweis",
      );
      const hinweis = H.length
        ? ` <span class="pyw-nebenbei">Übrigens, Zeile ${H[0].zeile}: ${H[0].t}</span>`
        : "";
      if (frei || s.frei) {
        sagt(`Fertig, kein Fehler.${hinweis}`, H.length ? "acht" : "gut");
        if (s.frei) {
          PYSTAND.sterne[ort] = 1;
          PYSTAND.merken();
          gut();
        }
        return;
      }
      R = PRUEFE(t, text);
      if (t.buehne == "happs") {
        kartenOk = R.ziele.slice(0, (t.karten || [0]).length).map(z => z.ok);
        malKarten();
      }
      malZiele();
      if (R.alles) return geschafft(st);
      const erste = [...R.proben, ...R.ziele].find(z => !z.ok);
      // Klappt es auf dieser Karte, aber nicht auf einer anderen? Dann dorthin wechseln
      const k = t.buehne == "happs" && kartenOk[nr] ? kartenOk.findIndex(x => !x) : -1;
      sagt(
        (erste?.w || "Das stimmt noch nicht.") + hinweis,
        "acht",
        k >= 0 ? [`Karte ${k + 1} zeigen`, () => karte(k)] : null,
      );
    }
    function geschafft(n) {
      const alt = sterne();
      PYSTAND.sterne[ort] = Math.max(alt, n + 1);
      PYSTAND.merken();
      if (P) {
        const text = P.text();
        schliessPuzzle();
        setz(text);
        PYSTAND.prog[platz()] = text;
      }
      malStufen();
      gut();
      const lob = LOB[(n * 7 + Z.length) % LOB.length];
      if (n + 1 < N)
        sagt(
          `<b>${lob}</b> ${"★".repeat(n + 1)} ist geschafft. Traust du dir ${"★".repeat(n + 2)} zu?`,
          "gut",
          [`Weiter mit ${"★".repeat(n + 2)}`, () => stufe(n + 1)],
        );
      else
        sagt(
          `<b>${lob}</b> ${N > 1 ? "Mehr Sterne gibt es hier nicht." : "Weiter geht es mit dem Pfeil."}`,
          "gut",
        );
    }
    function malZiele() {
      const p = q(".pyw-ziele");
      if (frei || s.frei || vorhersage) return;
      const t = T();
      const L = R ? R.ziele : PRUEFE.liste(t).map(t => ({ t }));
      const zu = z => (z.ok ? "p-ja" : z.ok === false ? "p-nein" : "");
      const Q = R
        ? R.proben
        : (t.loesung && t.was != "keine" && !t.buehne && t.proben ? t.proben : []).map(ein => ({ ein }));
      // Bei mehreren Karten für Happs stehen vorne runde Knöpfe: Sie zeigen die Karte und ob sie schon klappt
      const K = t.buehne == "happs" && t.karten?.length > 1 ? t.karten.length : 0;
      L.splice(0, K);
      p.hidden = !L.length && !Q.length && !K;
      p.innerHTML = `${K ? '<p class="pyw-karten"></p>' : ""}${Q.length ? `<p class="pyw-proben"><span>${Q[0].ein.length ? "Proben mit der Eingabe" : "Proben"}</span>${Q.map((z, i) => `<button type="button" class="${zu(z)}" data-i="${i}">${esc(z.ein.join(", ") || i + 1)}</button>`).join("")}</p>` : ""}${L.length ? `<ul>${L.map(z => `<li class="${zu(z)}">${z.t}</li>`).join("")}</ul>` : ""}`;
      // Was soll bei dieser Probe herauskommen?
      p.querySelectorAll(".pyw-proben button").forEach(
        (b, i) =>
          (b.onclick = () => {
            const e = Q[i];
            if (e.ok === false) return sagt(e.w, "acht");
            sagt(`So soll es bei dieser Eingabe aussehen:${muster(e.ein)}`);
          }),
      );
      malKarten();
    }
    // Ein Lauf der Musterlösung, so wie er in der Ausgabe steht
    function muster(E) {
      const T0 = T();
      let t = "";
      const S = [...E].map(String);
      PRUEFE.lauf(T0.loesung, [...S], {
        ...T0.lauf,
        karte: T0.karten?.[0],
        schreib: x => (t += esc(x)),
        zeig: e => {
          if (e.a == "ein") t += `${esc(e.frage)}<i>${esc(S.shift() ?? "")}</i>\n`;
        },
      });
      return `<pre class="pyw-muster">${t.trimEnd()}</pre>`;
    }

    /* ---------- Vorhersage ---------- */
    let W = {}; // gezogene Zahlen
    const einsetzen = t => t.replace(/«(\w+)»/g, (m, n) => W[n]);
    function neueWerte() {
      const t = T();
      W = Object.fromEntries(
        Object.entries(t.werte || {}).map(([n, L]) => {
          const R = L.length > 1 ? L.filter(x => x !== W[n]) : L;
          return [n, R[Math.floor(Math.random() * R.length)]];
        }),
      );
    }
    function malVorher() {
      const p = q(".pyw-vorher");
      p.hidden = !vorhersage;
      if (!vorhersage) return;
      const t = T();
      p.innerHTML = `<label><b>${t.frage || "Was gibt das Programm aus?"}</b><textarea rows="${t.zeilen || 3}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off"></textarea></label>${t.ein ? `<p>Eingetippt wird: ${t.ein.map(x => `<code>${esc(x)}</code>`).join(", dann ")}</p>` : ""}<p class="pyw-klein">Starten kannst du erst, wenn hier etwas steht.</p>`;
      p.querySelector("textarea").oninput = malKnoepfe;
    }
    function vergleiche() {
      const t = T();
      const f = q(".pyw-vorher textarea");
      const soll = aus.querySelectorAll(":scope>span:not(.ein):not(.err)");
      const ist = [...soll].map(x => x.textContent).join("");
      const w = PRUEFE.vergleich(f.value, t.frage ? ist.trimEnd().split("\n").at(-1) : ist, "genau");
      const A = f.value.trimEnd().split("\n");
      const O = (t.frage ? ist.trimEnd().split("\n").at(-1) : ist.trimEnd()).split("\n");
      const n = Math.max(A.length, O.length);
      f.closest("label").insertAdjacentHTML(
        "afterend",
        `<table class="pyw-vergleich"><tr><th>Deine Vorhersage</th><th>Ausgabe</th></tr>${Array.from({ length: n }, (_, i) => `<tr class="${(A[i] ?? "").trim() == (O[i] ?? "").trim() ? "p-ja" : "p-nein"}"><td>${esc(A[i] ?? "")}</td><td>${esc(O[i] ?? "")}</td></tr>`).join("")}</table>`,
      );
      f.closest("label").hidden = true;
      q(".pyw-vorher .pyw-klein").hidden = true;
      if (!w) return geschafft(st);
      const nochmal = () => {
        if (t.werte) neueWerte();
        ladeStufe(true);
        q(".pyw-vorher textarea").focus();
      };
      sagt(
        "Da ist etwas anders gelaufen, als du gedacht hast. Geh mit „Schritt“ durch, bis du die Stelle findest.",
        "acht",
        ["Neuer Versuch", nochmal],
      );
    }

    /* ---------- Puzzle: Zeilen ordnen ---------- */
    function oeffnePuzzle() {
      const t = T();
      halt();
      E.sauber();
      q(".pyw-editor").hidden = true;
      q(".pyw-puzzle").hidden = false;
      P = PUZZLE(q(".pyw-puzzle"), {
        text: t.loesung,
        falsch: t.falsch,
        aenderung: () => {
          R = null;
          malZiele();
          if (F.lage != "aus") halt();
          if (reiter == "plan") malPlan();
        },
      });
      leeren();
      ohneSpeicher();
      malKnoepfe();
      el.classList.add("mit-puzzle");
      sagt("Leg die Zeilen so hin, dass ein Programm daraus wird.");
    }
    function schliessPuzzle() {
      P = null;
      q(".pyw-puzzle").hidden = true;
      q(".pyw-editor").hidden = false;
      el.classList.remove("mit-puzzle");
    }

    /* ---------- Hilfe ---------- */
    el.tipp = n => {
      const t = T();
      const H = t.hilfe || [];
      if (n < 2) {
        const x =
          (typeof H[n] == "function" ? H[n]() : H[n]) ||
          "Lies die Aufgabe noch einmal genau. Der Spickzettel links hilft dir weiter.";
        return n && t.starthilfe?.()
          ? `${x} <button type="button" class="pyw-nimm hell">Startprogramm in den Editor legen</button>`
          : x;
      }
      if (n == 2) {
        if (s.modus == "puzzle") return P?.hilf() || "";
        oeffnePuzzle();
        return "Rechts liegen jetzt die Zeilen einer Lösung, aber durcheinander. Bring sie in die richtige Reihenfolge und starte. Dein eigenes Programm ist nicht weg: Es kommt wieder, wenn du die Hilfe schließt.";
      }
      return `So kann es aussehen:<pre class="code pyc">${PYFARBEN(t.loesung).join("\n")}</pre>Tipp es selbst ab, statt es zu kopieren. Dann bleibt mehr hängen.`;
    };
    q(".pyw-tipp").addEventListener("click", e => {
      if (!e.target.closest(".pyw-nimm")) return;
      if (E.text.trim() && !confirm("Dein Programm wird ersetzt. Mit „Rückgängig“ kommt es zurück. Weiter?"))
        return;
      uebernimm(T().starthilfe());
      E.fokus();
    });
    // Wird die Hilfe geschlossen, ist der eigene Text wieder da
    folie?.querySelector(".hilfe")?.addEventListener("click", () => {
      if (P && s.modus != "puzzle" && tippfeld?.hidden) {
        schliessPuzzle();
        malKnoepfe();
      }
    });

    /* ---------- Stufe laden ---------- */
    const platz = (n = st) => (frei ? "frei" : s.speicher || ort + "/" + n);
    const dateiname = () =>
      ((typeof s.datei == "function" ? s.datei() : s.datei) || "programm")
        .replace(/\.py$/, "")
        .replace(/[^\wäöüÄÖÜß. -]+/g, " ")
        .trim() || "programm";
    function setz(text, frisch = true) {
      setzt = true;
      E.setz(text, { frisch });
      setzt = false;
    }
    // Womit fängt diese Stufe an? Ohne anfang geht es mit dem Programm der Stufe davor weiter
    const anfangVon = n => {
      const t = s.stufen[n];
      if (t.anfang !== undefined || !n) return t.anfang ?? s.anfang ?? "";
      return PYSTAND.prog[platz(n - 1)] ?? anfangVon(n - 1);
    };
    function ladeStufe(nochmal) {
      const t = T();
      leeren(!vorhersage);
      ohneSpeicher();
      R = null;
      if (vorhersage) {
        if (!nochmal) neueWerte();
        setz(einsetzen(t.programm));
        E.sperre(true);
      } else setz(PYSTAND.prog[platz()] ?? anfangVon(st));
      tippte = false;
      malVorher();
      malZiele();
      planText = null;
      if (reiter == "plan") malPlan();
      malKnoepfe();
    }
    function stufe(n) {
      F.stopp();
      folie?.querySelector(".hilfe")?.zurueck?.();
      if (P) schliessPuzzle();
      st = n;
      nr = 0;
      kartenOk = [];
      const t = T();
      zeigReiter("aufgabe");
      // Bei wenig Text passt der Plan daneben
      const neben = t.plan == "ablauf" || (t.plan && String(t.text).length < 100);
      const vorlage =
        t.plan && PLAN[t.plan](PLAN.ausPython(PY.lies(t.loesung), t.loesung), { breite: neben ? 262 : 380 });
      q(".pyw-text").innerHTML = `${[t.text || ""]
        .flat()
        .map(x => (/^<(div|ul|ol|pre|table)/.test(x) ? x : `<p>${x}</p>`))
        .join(
          "",
        )}${vorlage ? `<div class="pyw-vorlage${neben ? " neben" : ""}">${vorlage}</div>` : ""}${t.beispiel && t.buehne ? `<div class="pyw-beispiel"><small>So kann es am Ende aussehen</small>${muster(t.beispiel)}</div>` : ""}`;
      PYFARBEN.in(q(".pyw-text"));
      baueBuehne();
      ladeStufe();
      malStufen();
      if (s.modus == "puzzle") oeffnePuzzle();
      sagt(
        t.sagt ||
          (vorhersage
            ? "Lies das Programm genau. Was werde ich sagen?"
            : s.modus == "puzzle"
              ? "Diese Zeilen sind durcheinandergeraten. Zieh sie in die richtige Reihenfolge."
              : frei
                ? "Ich bin bereit. Schreib ein Programm und drück auf Start."
                : HALLO[[...ort].reduce((s, z) => s + z.charCodeAt(0), st * 3) % HALLO.length]),
      );
    }

    /* ---------- Bühne und Karten ---------- */
    let buehneArt;
    function baueBuehne(art = T().buehne) {
      const t = T();
      const b = q(".pyw-buehne");
      B?.weg();
      B = null;
      buehneArt = art;
      b.hidden = !art;
      el.classList.toggle("mit-buehne", !!art);
      PY.offen = new Set([{ happs: "happs", waerme: "terrarium" }[art]]);
      if (!art) return malKarten();
      // Bei Hilde liegt hellgrau darunter, wie es aussehen soll
      const vorlage =
        art == "hilde" && t.buehne == art && t.loesung && t.bild !== false && !t.ohneVorlage && !frei
          ? PRUEFE.lauf(t.loesung, t.proben?.[0] || []).L.lager.hilde.D
          : null;
      B = BUEHNE.neu(art, b, {
        karte: t.karten?.[nr] || t.karte || FREIEKARTE,
        gitter: t.gitter,
        weite: t.weite,
        vorlage,
      });
      malKarten();
    }
    function malKarten() {
      const k = q(".pyw-karten");
      if (!k) return;
      k.innerHTML = `<span>Karte</span>${T()
        .karten.map(
          (_, i) =>
            `<button type="button" data-n="${i}" aria-pressed="${i == nr}" aria-label="Karte ${i + 1}${kartenOk[i] ? ", geschafft" : ""}" class="${kartenOk[i] ? "p-ja" : kartenOk[i] === false ? "p-nein" : ""}">${i + 1}</button>`,
        )
        .join("")}`;
      k.querySelectorAll("button").forEach(b => (b.onclick = () => karte(+b.dataset.n)));
    }
    function karte(n) {
      if (F.lage != "aus") halt();
      nr = n;
      B?.neu(T().karten[n]);
      malKarten();
      leeren();
    }

    /* ---------- Knöpfe ---------- */
    q(".pyw-start").onclick = () => {
      if (F.lage == "aus") starte("lauf");
      else if (F.lage == "haelt") F.weiter();
      else gestoppt();
    };
    // Nach dem Stopp bleibt das Gedächtnis stehen. Bei einer Endlosschleife sieht man so, was sich nie geändert hat
    function gestoppt() {
      const l = F.L;
      halt();
      if (l) malSpeicher(l, true);
      sagt(
        q(".pyw-speicher").hidden
          ? "Gestoppt."
          : "Gestoppt. Hier drüber siehst du, was gerade in meinem Gedächtnis steht.",
      );
    }
    const schritt = () => {
      if (F.lage == "aus") starte("schritt");
      else if (F.lage != "wartet") F.schritt();
    };
    q(".pyw-schritt").onclick = schritt;
    q(".pyw-stopp").onclick = gestoppt;
    const regler = q(".pyw-tempo input");
    if (T().buehne && PYSTAND.tempo == 4) PYSTAND.tempo = 3;
    if (!T().buehne && !PYSTAND.gestellt) PYSTAND.tempo = 4;
    regler.value = PYSTAND.tempo;
    regler.oninput = () => {
      PYSTAND.tempo = +regler.value;
      PYSTAND.gestellt = true;
      if (F.L && F.lage == "laeuft") F.wecke(F.L);
    };
    q(".pyw-zurueck").onclick = () => E.zurueck();
    q(".pyw-vor").onclick = () => E.vor();
    q(".pyw-anfang").onclick = () => {
      if (F.lage != "aus") halt();
      if (P) return P.mischen();
      const alt = E.text;
      setz(vorhersage ? alt : anfangVon(st), false);
      PYSTAND.prog[platz()] = E.text;
      PYSTAND.merken();
      leeren();
      ohneSpeicher();
      malZiele((R = null));
      malKnoepfe();
      if (alt != E.text)
        sagt("Alles wieder wie am Anfang. Mit dem Pfeil nach links holst du dein Programm zurück.");
    };
    const groesse = () => {
      el.dataset.schrift = PYSTAND.schrift;
      E.male();
    };
    q(".pyw-schrift").onclick = () => {
      PYSTAND.schrift = (PYSTAND.schrift + 1) % 3;
      groesse();
    };
    q(".pyw-speichern").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([quelle().replace(/\s*$/, "\n")], { type: "text/x-python" }));
      a.download = dateiname() + ".py";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      sagt(`Gespeichert als <b>${esc(a.download)}</b>. Du findest die Datei bei den Downloads.`, "gut");
    };
    // Anderer Text im Editor: auch merken. „Rückgängig“ holt den alten zurück
    function uebernimm(text) {
      if (F.lage != "aus") halt();
      E.setz(text);
      PYSTAND.prog[platz()] = E.text;
      PYSTAND.merken();
      malZiele((R = null));
      malKnoepfe();
    }
    q(".pyw-oeffnen").onclick = () => {
      const e = document.createElement("input");
      e.type = "file";
      e.accept = ".py,text/x-python,text/plain";
      e.onchange = async () => {
        const f = e.files[0];
        if (!f) return;
        if (f.size > 200000) return sagt("Diese Datei ist zu groß für die Werkstatt.", "acht");
        uebernimm(await f.text());
        if (frei) {
          s.datei = f.name.replace(/\.py$/, "");
          q(".pyw-datei").textContent = f.name;
        }
        sagt(`<b>${esc(f.name)}</b> ist geöffnet.`, "gut");
      };
      e.click();
    };
    if (vorhersage || s.modus == "puzzle")
      [".pyw-oeffnen", ".pyw-zurueck", ".pyw-vor", ".pyw-anfang"].forEach(x => (q(x).hidden = true));
    if (s.pruefung) [".pyw-oeffnen", ".pyw-speichern"].forEach(x => (q(x).hidden = true));
    q(".pyw-datei").textContent = dateiname() + ".py";
    el.addEventListener("keydown", e => {
      if (e.key == "F5" || (e.key == "Enter" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        if (!q(".pyw-start").disabled) q(".pyw-start").click();
      }
      if (e.key == "F10") {
        e.preventDefault();
        if (!q(".pyw-schritt").disabled) schritt();
      }
    });
    // Beim Weiterblättern hört das Programm auf
    const weg = () => {
      if (!el.isConnected) {
        removeEventListener("folie", weg);
        F.stopp();
        return B?.weg();
      }
      if (folie?.hidden) {
        if (F.lage != "aus") halt();
        return;
      }
      // Das Projekt steht auf mehreren Seiten. Hat es sich auf einer anderen geändert, zieht der Editor hier nach
      if (s.speicher) {
        const t = PYSTAND.prog[platz()];
        if (t !== undefined && t != E.text) {
          setz(t, false);
          malKnoepfe();
        }
        q(".pyw-datei").textContent = dateiname() + ".py";
      }
      requestAnimationFrame(() => B?.passe());
    };
    addEventListener("folie", weg);
    addEventListener("resize", () => {
      if (!el.isConnected) return;
      B?.passe();
      planText = null;
      if (reiter == "plan") malPlan();
    });

    // Ein Schritt, der schon Sterne hat, öffnet sich auf der nächsten Stufe
    groesse();
    stufe(vorhersage ? 0 : Math.min(N - 1, sterne()));
    // Ein anderes Programm von außen in den Editor legen (freie Werkstatt)
    const nimm = (text, name) => {
      uebernimm(text);
      if (name) {
        s.datei = name;
        q(".pyw-datei").textContent = dateiname() + ".py";
      }
      leeren();
      ohneSpeicher();
    };
    el.werk = {
      E,
      F,
      stufe,
      starte,
      quelle,
      sagt,
      nimm,
      zeigReiter,
      get L() {
        return F.L;
      },
      get R() {
        return R;
      },
    };
    return el.werk;
  }

  return { bau, ZEICHEN, TEMPO };
})();

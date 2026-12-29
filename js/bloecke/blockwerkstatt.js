/* Rahmen der Blockwerkstatt: links Aufgabe, Welt und Startknopf, rechts Palette, Programm und Python.
   BLOCKWERKSTATT.bau(Element, Schritt, { gut, ort, folie }) baut eine Aufgabe auf. Die Angaben zu einem Schritt stehen
   in aufgabe.js. Mit frei: true gibt es keine Aufgabe, nur Bausteine und eine Welt (blockwerkstatt.html).
   Mit pruefung: { geaendert } sagt die Werkstatt nicht, ob etwas richtig ist (siehe pruefung.js). */
const BLOCKWERKSTATT = (() => {
  const { ausPython, python, pythonText, inWelt, jeder, B } = SPRACHE;
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  // Millisekunden für einen Schritt, von der Schnecke bis zum Hasen
  const TEMPO = [1200, 750, 420, 190, 60];
  const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ZEICHEN = {
    start: I('<path class="v" d="M7 4l13 8-13 8z"/>'),
    stopp: I('<path class="v" d="M6 6h12v12H6z"/>'),
    schritt: I('<path class="v" d="M5 5l9 7-9 7z"/><path d="M18 5v14"/>'),
    neu: I('<path d="M5 12a7 7 0 1 0 2.5-5.4M8 3v4.2h-4.2" />'),
    zurueck: I('<path d="M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>'),
    vor: I('<path d="M15 5l5 5-5 5M20 10H10a5 5 0 0 0 0 10h3"/>'),
    speichern: I('<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>'),
    oeffnen: I('<path d="M12 16V5M7 9.500l5-5 5 5M5 20h14"/>'),
    leeren: I('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10.5 11v5M13.5 11v5"/>'),
    ton: I(
      '<path class="v" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
    ),
    stumm: I('<path class="v" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'),
    robo: I(
      '<path d="M4 20V11a8 8 0 0 1 16 0v9l-4-3H8z"/><circle class="v" cx="9" cy="11" r="1.6"/><circle class="v" cx="15" cy="11" r="1.6"/><path d="M9 14.5q3 2 6 0"/>',
    ),
    // Für den Regler: links langsam, rechts schnell
    schnecke:
      '<svg viewBox="0 0 34 24" aria-hidden="true"><path class="v" d="M2 21q2-3 6-3h13q3 0 4-4l1-4q1-3 4-3t3 4q0 6-4 8.500-1 1.500-4 1.500z"/><path d="M28 8l-1-5M31 8l2-4.500"/><circle class="v" cx="13" cy="11.500" r="7.500"/><path class="hell" d="M13 12a2 2 0 1 1 2 2 4.300 4.300 0 1 1-4.300-4.500"/></svg>',
    hase: '<svg viewBox="0 0 34 24" aria-hidden="true"><path class="v" d="M3 13a3 3 0 0 1 4-3.500Q11 5 18 6.500l3 1.500Q17 3 15 1.500q4-1 7.500 5.500Q22 2 21.500 0q4 1 4.500 7.500 6 1 6 5t-6 3.500l3 5h-4l-4-4-5 1 4 3.500h-6L10 19l-4 2.500H2.500L7 16q-4 0-4-3z"/><circle class="hell voll" cx="27" cy="11" r="1.300"/></svg>',
  };

  /* Karte um 180 Grad drehen: Beim Vorhersagen gibt es nach einem falschen Tipp eine neue Lage */
  const gedreht = K =>
    [...K].reverse().map(z =>
      [...z]
        .reverse()
        .map(c => ({ ">": "<", "<": ">", "^": "v", v: "^" })[c] || c)
        .join(""),
    );

  // Python einfärben
  const farbig = t =>
    esc(t).replace(
      /("[^"]*")|(#.*)|\b(for|in|while|if|else|elif|def|not|and|or|pass|global|True|False)\b|\b(\d+(?:\.\d+)?)\b|(\w+)(?=\()/g,
      (m, s, k, w, z, f) =>
        s
          ? `<i class="bp-s">${s}</i>`
          : k
            ? `<i class="bp-k">${k}</i>`
            : w
              ? `<i class="bp-w">${w}</i>`
              : z
                ? `<i class="bp-z">${z}</i>`
                : `<i class="bp-f">${f}</i>`,
    );

  const name = (b, t) =>
    (t.worte?.[b] || B[b].t)
      .replace(/ ?\{.*?\}/g, " …")
      .replace(/… … …/, "…")
      .trim();

  function bau(el, s, { gut, ort, folie, frei, pruefung }) {
    frei = frei || !!pruefung;
    const vorhersage = s.modus == "vorhersage";
    const N = s.stufen.length;
    const welt = s.welt.art;
    const F = s.welt.figuren
      ? Object.keys(s.welt.figuren).filter(f => s.welt.figuren[f].programm !== false)
      : null;
    let st = Math.min(N - 1, 0);
    let W = null;
    let L = null;
    let E = null;
    let nr = 0; // Karte
    let kartenOk = [];
    let getestet = []; // im Prüfungsmodus: Auf dieser Karte lief das Programm seit der letzten Änderung
    let gewaehlt = null; // Feld beim Vorhersagen
    let drehung = 0;
    let tippen = false; // Python selbst tippen
    let fehlversuche = 0;
    let bildAn = 0;
    // Mehrere Karten (Raster) oder Aufbauten (Arena): Dasselbe Programm muss überall klappen
    const karten = () => (T().karten || T().varianten || s.welt.varianten || [0]).length;
    const T = () => ({
      ...s,
      liste: BLOCKSTAND.liste,
      ...s.stufen[st],
      welt: { ...s.welt, ...s.stufen[st].welt },
    });

    el.className = `bw w-${welt}${vorhersage ? " vorhersage" : ""}${s.nurPython ? " nur-python" : ""}`;
    el.innerHTML = `<div class="bw-links"><div class="bw-text"></div><div class="bw-tafel"><div class="bw-welt"></div><div class="bw-meldung" role="status" hidden></div></div><div class="bw-anzeigen"><div class="bw-karten" hidden></div><div class="bw-fuehler" hidden></div><div class="bw-speicher" hidden></div></div><ul class="bw-ziele" hidden></ul><div class="bw-knoepfe"><button type="button" class="bw-start"></button><button type="button" class="bw-schritt">${ZEICHEN.schritt}<span>Schritt</span></button><button type="button" class="bw-neu" aria-label="Zurück an den Anfang" title="Zurück an den Anfang">${ZEICHEN.neu}</button><label class="bw-tempo" title="Tempo">${ZEICHEN.schnecke}<input type="range" min="0" max="4" step="1" aria-label="Tempo">${ZEICHEN.hase}</label>${welt == "arena" && !vorhersage && !pruefung ? `<button type="button" class="bw-echt">${ZEICHEN.robo}<span>Echter Ardubot</span></button>` : ""}</div></div>
<div class="bw-rechts"><div class="bw-kopf">${F && F.length > 1 ? `<div class="bw-figuren" role="group" aria-label="Figur">${F.map((f, i) => `<button type="button" data-f="${f}" aria-pressed="${!i}"><img src="${BLOCKSTAND.bild(s.welt.figuren[f].bild || f)}" alt="">${s.welt.figuren[f].name}</button>`).join("")}</div>` : ""}<p class="bw-anzahl" role="status"></p><div class="bw-werk">${s.datei ? `<button type="button" class="bw-speichern" aria-label="Als Datei speichern" title="Als Datei speichern">${ZEICHEN.speichern}</button><button type="button" class="bw-oeffnen" aria-label="Datei öffnen" title="Datei öffnen">${ZEICHEN.oeffnen}</button>` : ""}<button type="button" class="bw-ton" hidden></button><button type="button" class="bw-zurueck" aria-label="Rückgängig" title="Rückgängig">${ZEICHEN.zurueck}</button><button type="button" class="bw-vor" aria-label="Wiederholen" title="Wiederholen">${ZEICHEN.vor}</button><button type="button" class="bw-leeren" aria-label="Alles löschen" title="Alles löschen">${ZEICHEN.leeren}</button><button type="button" class="bw-py" aria-pressed="false">Python</button></div></div>
<div class="bw-mitte"><div class="bw-palette" role="group" aria-label="Bausteine"></div><div class="bw-feld" aria-label="Dein Programm"></div><div class="bw-python" hidden><div class="bw-code" aria-label="Dein Programm in Python"></div><textarea hidden spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python tippen"></textarea><p class="bw-pyfehler" role="status" hidden></p><button type="button" class="bw-tippen">Selbst tippen</button></div></div><div class="bw-tipp"></div><p class="nur-vorlesen" aria-live="polite"></p></div>`;
    const q = x => el.querySelector(x);

    /* ---------- Stufen in der Kopfzeile ---------- */
    const kopf = document.createElement("div");
    kopf.className = "bw-stufen";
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
      else q(".bw-text").before(kopf);
      kopf.onclick = e => {
        const b = e.target.closest("button");
        if (b && +b.dataset.n != st) stufe(+b.dataset.n);
      };
    }
    const sterne = () => BLOCKSTAND.sterne[ort] || 0;
    const malStufen = () =>
      kopf.querySelectorAll("button").forEach((b, i) => {
        b.classList.toggle("ok", i < sterne());
        b.setAttribute("aria-pressed", i == st);
      });

    // Hilfe-Text aus der Spalte links in die Werkstatt holen, damit er nichts verdeckt
    const tippfeld = folie?.querySelector(".tippfeld");
    if (tippfeld) q(".bw-tipp").append(tippfeld);

    /* ---------- Meldung unter der Welt ---------- */
    function meldung(t, art = "", knopf) {
      const m = q(".bw-meldung");
      m.hidden = !t;
      m.className = "bw-meldung " + art;
      m.innerHTML = t
        ? `<p>${t}</p>${knopf ? `<button type="button">${knopf[0]}</button>` : ""}<button type="button" class="zu" aria-label="Schließen">×</button>`
        : "";
      if (!t) return;
      m.querySelector(".zu").onclick = () => meldung("");
      if (knopf) m.querySelector("button").onclick = knopf[1];
    }

    /* ---------- Python-Ansicht ---------- */
    function malPython() {
      const zeig = !!(BLOCKSTAND.python || s.nurPython);
      q(".bw-python").hidden = !zeig;
      q(".bw-py").setAttribute("aria-pressed", zeig);
      el.classList.toggle("mit-python", zeig);
      if (!zeig || !E) return;
      const S = E.prog[E.figur];
      const Z = python(S, T().liste);
      q(".bw-code").innerHTML = Z.length
        ? `<ol>${Z.map(z => `<li data-id="${z.id || ""}" style="--e:${z.e}">${farbig(z.t) || "&nbsp;"}</li>`).join("")}</ol>`
        : '<p class="leer"># Hier erscheint dein Programm in Python</p>';
      const t = q("textarea");
      if (tippen && document.activeElement != t) t.value = pythonText(S, T().liste);
    }
    function setzTippen(ja) {
      tippen = ja;
      q("textarea").hidden = !ja;
      q(".bw-code").hidden = ja;
      q(".bw-tippen").textContent = ja ? "Fertig" : "Selbst tippen";
      q(".bw-pyfehler").hidden = true;
      if (ja) {
        q("textarea").value = pythonText(E.prog[E.figur], T().liste);
        q("textarea").focus();
      } else {
        malPython();
      }
    }
    const erlaubt = () => {
      const t = T();
      const X = new Set(["start", ...t.bloecke.map(p => (Array.isArray(p) ? p[0] : p.split("*")[0]))]);
      t.bloecke.forEach(
        p => Array.isArray(p) && p.slice(1).forEach(w => typeof w == "string" && B[w] && X.add(w)),
      );
      if (t.anfang || t.loesung) {
        [t.anfang, t.loesung]
          .filter(Boolean)
          .forEach(c => Object.values(lies(c)).forEach(S => jeder(S, x => X.add(x.b))));
      }
      if (X.has("setze") || X.has("aendere")) X.add("wert");
      return X;
    };
    let tippUhr = 0;
    q("textarea").addEventListener("input", () => {
      clearTimeout(tippUhr);
      tippUhr = setTimeout(uebernimm, 350);
    });
    function uebernimm() {
      const m = q(".bw-pyfehler");
      try {
        const S = ausPython(q("textarea").value, welt, { erlaubt: erlaubt(), liste: T().liste });
        jeder(S, x =>
          B[x.b].felder.forEach(([a], i) => {
            const n = a == "v" && x.w[i];
            if (n && T().variablen && !variablen.includes(n)) variablen.push(n);
          }),
        );
        m.hidden = true;
        E.lade({ ...E.prog, [E.figur]: S });
      } catch (e) {
        if (!(e instanceof SPRACHE.Fehler)) throw e;
        m.hidden = false;
        m.textContent = `${e.zeile ? `Zeile ${e.zeile}: ` : ""}${e.message}`;
      }
    }
    // Tab rückt ein, Enter behält die Einrückung
    q("textarea").addEventListener("keydown", e => {
      const t = e.target;
      const setz = x => {
        t.setRangeText(x, t.selectionStart, t.selectionEnd, "end");
        t.dispatchEvent(new Event("input"));
      };
      if (e.key == "Tab" && !e.shiftKey) {
        e.preventDefault();
        setz("    ");
      }
      if (e.key == "Enter") {
        e.preventDefault();
        const z = t.value.slice(0, t.selectionStart).split("\n").at(-1);
        setz("\n" + /^ */.exec(z)[0] + (/:\s*$/.test(z) ? "    " : ""));
      }
      if (e.key == "Escape") setzTippen(false);
    });
    q(".bw-tippen").onclick = () => setzTippen(!tippen);
    q(".bw-py").onclick = () => {
      BLOCKSTAND.python = !BLOCKSTAND.python;
      if (!BLOCKSTAND.python && tippen) setzTippen(false);
      malPython();
      E.formen();
    };

    /* ---------- Programme laden ---------- */
    // Python-Text oder { figur: Python-Text } zu { figur: [Skripte] }
    function lies(c) {
      const t = T();
      if (typeof c == "string") return { [F ? F[0] : "ich"]: ausPython(c, welt, { liste: t.liste }) };
      return Object.fromEntries(
        Object.entries(c).map(([f, x]) => [f, ausPython(x, welt, { liste: t.liste })]),
      );
    }
    // Mit speicher: "spiel" arbeiten mehrere Schritte einer Stunde am selben Programm weiter
    const platz = () => (s.speicher ? String(ort).replace(/\d+$/, "") + "/" + s.speicher : ort + "/" + st);
    let laedt = false;
    let gezeigt = ""; // was zuletzt aus dem Speicher geladen oder dorthin geschrieben wurde

    let variablen = [];
    function stufe(n) {
      halt();
      folie?.querySelector(".hilfe")?.zurueck?.();
      st = n;
      nr = 0;
      kartenOk = [];
      gewaehlt = null;
      drehung = 0;
      fehlversuche = 0;
      const t = T();
      variablen = [...(t.variablen || [])];
      q(".bw-text").innerHTML = `<p>${t.text || ""}</p>`;
      meldung("");
      E?.weg();
      const alt = q(".bw-feld");
      const neuF = alt.cloneNode(false);
      alt.replaceWith(neuF);
      const altP = q(".bw-palette");
      const neuP = altP.cloneNode(false);
      altP.replaceWith(neuP);
      neuP.classList.toggle("lang", t.bloecke?.length > 9);
      E = null;
      const ed = EDITOR.neu(neuP, neuF, {
        palette: vorhersage ? [] : t.bloecke,
        liste: t.liste,
        worte: t.worte,
        variablen,
        neueVariable: t.neueVariable,
        figuren: F ? Object.fromEntries(F.map(f => [f, s.welt.figuren[f]])) : undefined,
        beiAenderung: X => {
          if (!E) return;
          // Gemerkt wird nur, was jemand selbst geändert hat, nicht das Programm vom Anfang
          if (!laedt) {
            BLOCKSTAND.prog[platz()] = gezeigt = JSON.stringify({ p: X.prog, v: variablen });
            pruefung?.geaendert?.();
          }
          kartenOk = [];
          getestet = [];
          malKarten();
          zurueckgesetzt();
          malZahl();
          malPython();
        },
        beiFigur: f => malFiguren(f),
        beiVariable: () => malSpeicher(),
      });
      E = ed;
      laedt = true;
      E.ansage = q(".nur-vorlesen");
      const gemerkt = !vorhersage && BLOCKSTAND.prog[platz()];
      gezeigt = gemerkt || "";
      if (gemerkt) {
        const g = JSON.parse(gemerkt);
        g.v.forEach(v => variablen.includes(v) || !gemerkt.includes(`"w":["${v}"`) || variablen.push(v));
        E.lade(g.p, true);
      } else if (vorhersage) {
        E.lade(lies(t.programm), true);
      } else if (t.anfang) {
        E.lade(lies(t.anfang), true);
      }
      laedt = false;
      E.sperre(vorhersage);
      q(".bw-leeren").title = t.anfang ? "Zurück zum Programm vom Anfang" : "Alles löschen";
      q(".bw-leeren").setAttribute("aria-label", q(".bw-leeren").title);
      malStand();
      baueWelt();
      malStufen();
      malZahl();
      malPython();
      malZiele();
      if (F) malFiguren(F[0]);
      neuP.addEventListener("pointerover", e =>
        W.sicht?.zeig?.(
          !L?.laeuft &&
            e.pointerType == "mouse" &&
            e.target.closest(".bw-stein")?.querySelector(".bl")?.dataset.b,
        ),
      );
      neuP.addEventListener("pointerleave", () => W.sicht?.zeig?.());
    }

    // Fehlt im gemeinsamen Programm noch etwas von früher? Dann gibt es den fertigen Stand zum Laden
    function malStand() {
      const t = T();
      if (!s.speicher || !t.anfang) return;
      const arten = P =>
        new Set(
          Object.entries(P).flatMap(([f, S]) => {
            const A = [];
            jeder(S, x => A.push(f + x.b));
            return A;
          }),
        );
      const da = arten(E.prog);
      if ([...arten(lies(t.anfang))].every(x => da.has(x))) return;
      const p = document.createElement("p");
      p.innerHTML = '<button type="button" class="bw-stand">Etappe verpasst? Fertigen Stand laden</button>';
      p.firstChild.onclick = () => {
        E.lade(lies(t.anfang));
        p.remove();
      };
      q(".bw-text").append(p);
    }

    function baueWelt() {
      const t = T();
      const def = { ...s.welt, ...t };
      if (vorhersage && drehung) def.karte = gedreht(t.karte);
      W = WELTEN[welt](def, {}, nr);
      if (welt == "spur" && !frei) {
        // Die Vorlage entsteht aus der Musterlösung
        const M = WELTEN.spur(def, {});
        M.vorlage = [[0, 0, 0, 0, "gruen"]];
        LAUF.sofort({ figuren: lies(t.vorlage || t.loesung), welt: M });
        W.vorlage = M.zustand().S;
      }
      W.ansicht(q(".bw-welt"));
      W.sicht?.beiKlick?.(f => {
        if (!L?.laeuft) return meldung("Drück zuerst auf Start. Dann reagieren die Figuren.");
        L.ereignis("klick", "", f);
      });
      W.sicht?.beiHaken?.(malHaken);
      // Arena: Messwerte der Sensoren, die in der Aufgabe vorkommen
      const fu = q(".bw-fuehler");
      const da =
        welt == "arena"
          ? ["cm", "linie", "hindernis"].filter(
              b =>
                JSON.stringify([t.bloecke, t.loesung, t.programm]).includes(
                  { cm: "abstand()", linie: "linie()", hindernis: "hindernis()" }[b],
                ) || JSON.stringify(t.bloecke).includes(`"${b}"`),
            )
          : [];
      fu.hidden = !da.length;
      if (da.length) {
        fu.innerHTML = da
          .map(
            b =>
              `<span>${{ cm: "Abstand", linie: "schwarze Linie", hindernis: "Hindernis" }[b]}<b data-w="${b}"></b></span>`,
          )
          .join("");
        const F = [...fu.querySelectorAll("b")];
        W.beiBild = () => {
          const w = W.sensoren();
          F.forEach(b => {
            const x = w[b.dataset.w];
            const s = typeof x == "number" ? (x > 200 ? "frei" : x + " cm") : x ? "ja" : "nein";
            if (b.textContent != s) b.textContent = s;
            b.classList.toggle("ja", x === true);
          });
        };
      }
      if (vorhersage) {
        W.sicht.felder(f => {
          gewaehlt = f;
          q(".bw-start").disabled = false;
          meldung("");
        });
        q(".bw-start").disabled = !gewaehlt;
      }
      malKarten();
      malSpeicher();
      einmal();
    }
    // Ein einzelnes Bild zeichnen, auch wenn nichts läuft
    const einmal = () => requestAnimationFrame(t => W.bild?.(t));

    /* ---------- Kleine Anzeigen ---------- */
    function malZahl() {
      const t = T();
      const n = E.anzahl();
      const p = q(".bw-anzahl");
      // Bei drei Figuren wird die Zeile sonst zu voll
      p.innerHTML =
        vorhersage || frei || (F?.length > 2 && !t.max)
          ? ""
          : t.max
            ? `<b>${n}</b> von höchstens ${t.max} Bausteinen`
            : `<b>${n}</b> ${n == 1 ? "Baustein" : "Bausteine"}`;
      p.classList.toggle("zuviel", !!t.max && n > t.max);
      const [a, b] = E.kann();
      q(".bw-zurueck").disabled = !a;
      q(".bw-vor").disabled = !b;
    }
    function malKarten() {
      const k = q(".bw-karten");
      const n = karten();
      k.hidden = n < 2;
      if (n < 2) return;
      k.innerHTML = `<span>Karte</span>${Array.from({ length: n }, (_, i) => `<button type="button" data-n="${i}" aria-pressed="${i == nr}" class="${kartenOk[i] ? "ok" : getestet[i] ? "war" : ""}"${getestet[i] ? ` title="Karte ${i + 1}, schon getestet"` : ""}>${i + 1}</button>`).join("")}`;
      k.querySelectorAll("button").forEach(
        b =>
          (b.onclick = () => {
            halt();
            nr = +b.dataset.n;
            meldung("");
            baueWelt();
          }),
      );
    }
    function malSpeicher() {
      const p = q(".bw-speicher");
      const t = T();
      const V = [...new Set([...(t.zeigeVariablen || variablen)])];
      p.hidden = !V.length;
      p.innerHTML = V.map(v => {
        const x = L?.vars[v];
        return `<span class="bw-var${x === undefined ? " leer" : ""}" data-v="${esc(v)}"><small>${esc(v)}</small><b>${x === undefined ? "?" : esc(LAUF.komma(x))}</b></span>`;
      }).join("");
    }
    function malZiele() {
      const Z = T().ziele || s.welt.ziele;
      const u = q(".bw-ziele");
      u.hidden = !Z;
      if (Z) u.innerHTML = Z.map(z => `<li>${z.t}</li>`).join("");
    }
    const malHaken = ok =>
      q(".bw-ziele")
        .querySelectorAll("li")
        .forEach((l, i) => l.classList.toggle("ok", ok.has(i)));
    function malFiguren(f) {
      el.querySelectorAll(".bw-figuren button").forEach(b =>
        b.setAttribute("aria-pressed", b.dataset.f == f),
      );
    }
    el.querySelectorAll(".bw-figuren button").forEach(
      b =>
        (b.onclick = () => {
          E.wechsle(b.dataset.f);
          malFiguren(b.dataset.f);
          malPython();
        }),
    );
    q(".bw-zurueck").onclick = () => E.rueckgaengig();
    q(".bw-vor").onclick = () => E.wiederholen();
    q(".bw-leeren").onclick = () => {
      const t = T();
      if (t.anfang) E.lade(lies(t.anfang));
      else E.leeren();
    };

    /* ---------- Als Datei speichern und wieder öffnen ---------- */
    q(".bw-speichern")?.addEventListener("click", () => {
      const figuren = Object.fromEntries(
        Object.entries(E.prog).map(([f, S]) => [f, pythonText(S, T().liste)]),
      );
      const text = JSON.stringify(
        { art: "Blockwerkstatt", titel: s.titel, welt, figuren, variablen },
        null,
        2,
      );
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
      a.download = `${s.datei === true ? "Mein Programm" : s.datei}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      meldung(`Gespeichert als „${a.download}“. Du findest die Datei bei den Downloads.`, "gut");
    });
    q(".bw-oeffnen")?.addEventListener("click", () => {
      const e = document.createElement("input");
      e.type = "file";
      e.accept = frei ? ".json,.html" : ".json,application/json";
      e.onchange = async () => {
        try {
          const text = await e.files[0].text();
          if (frei && !pruefung && /"art":\s*"Blockprüfung"/.test(text))
            return await BLOCKSTAND.pruefung(text);
          const d = JSON.parse(text);
          if (d.art != "Blockwerkstatt") throw 0;
          if (d.welt != welt) return meldung("Diese Datei gehört zu einer anderen Aufgabe.", "falsch");
          (d.variablen || []).forEach(v => variablen.includes(v) || variablen.push(String(v)));
          halt();
          E.lade(
            Object.fromEntries(
              Object.entries(d.figuren).map(([f, x]) => [f, ausPython(x, welt, { liste: T().liste })]),
            ),
          );
          malSpeicher();
          meldung("Dein Programm ist geladen.", "gut");
        } catch (x) {
          meldung("Diese Datei kann die Blockwerkstatt nicht lesen.", "falsch");
        }
      };
      e.click();
    });

    /* ---------- Starten ---------- */
    const knopf = laeuft => {
      q(".bw-start").innerHTML = laeuft
        ? ZEICHEN.stopp + "<span>Stopp</span>"
        : ZEICHEN.start + "<span>Start</span>";
      q(".bw-start").classList.toggle("stopp", laeuft);
      el.classList.toggle("laeuft", laeuft);
    };
    knopf(false);
    let frisch = true; // Steht die Welt am Anfang?

    function zurueckgesetzt() {
      if (L?.laeuft) halt();
      if (!frisch) {
        cancelAnimationFrame(bildAn); // Die letzten Bewegungen laufen vielleicht noch aus
        W.neu();
        frisch = true;
        L = null;
        malSpeicher();
        einmal();
      }
      E.sauber();
      meldung("");
      pyZeile(null);
    }
    function halt() {
      if (L?.laeuft) L.stopp();
      cancelAnimationFrame(bildAn);
      if (E && !vorhersage) E.sperre(false);
      knopf(false);
    }

    const pyZeile = id => {
      el.querySelectorAll(".bw-code .jetzt").forEach(l => l.classList.remove("jetzt"));
      const l = id && q(`.bw-code li[data-id="${id}"]`);
      l?.classList.add("jetzt");
      l?.scrollIntoView({ block: "nearest" });
    };
    // Bühne und Arena: Was gerade läuft, wird zehnmal in der Sekunde gesammelt gezeigt
    const M = new Map();
    let zuletzt = 0;
    function malMenge(jetzt) {
      if (!L?.laeuft || L.einzeln || jetzt - zuletzt < 100) return;
      zuletzt = jetzt;
      // Bausteine, die noch laufen, zum Beispiel „fahre 2 Sekunden vorwärts“
      L.faeden.forEach(u => u.figur == E.figur && u.id && !M.has(u.id) && M.set(u.id, {}));
      E.zeigMenge(M);
      if (BLOCKSTAND.python || s.nurPython) {
        el.querySelectorAll(".bw-code li").forEach(l => l.classList.toggle("jetzt", M.has(l.dataset.id)));
      }
      M.clear();
    }

    function starte(einzeln) {
      const t = T();
      if (t.max && E.anzahl() > t.max) {
        return meldung(
          `Du hast ${E.anzahl()} Bausteine. Hier sind höchstens ${t.max} erlaubt. Was wiederholt sich?`,
          "falsch",
        );
      }
      const fehlt = (t.muss || []).find(b => {
        let da = false;
        Object.values(E.prog).forEach(S => jeder(S, x => (da = da || [b].flat().includes(x.b))));
        return !da;
      });
      if (fehlt)
        return meldung(`In diese Lösung gehört der Baustein „${name([fehlt].flat()[0], t)}“.`, "falsch");
      meldung("");
      E.sauber();
      W.neu();
      frisch = false;
      E.sperre(true);
      L = LAUF.neu({
        figuren: E.prog,
        welt: W,
        liste: t.liste,
        zeig: (x, i) => {
          if (i.u && i.u.figur != E.figur) return;
          if (W.stetig && !L.einzeln) {
            if (!i.vorbei) M.set(x.id, i);
            return;
          }
          E.zeig(x, i);
          if (!i.vorbei) pyZeile(i.wahr === false && x.b == "sonst" ? x.id + "s" : x.id);
        },
        variable: (v, x) => {
          let b = q(`.bw-var[data-v="${CSS.escape(v)}"]`);
          if (!b) {
            malSpeicher();
            b = q(`.bw-var[data-v="${CSS.escape(v)}"]`);
          }
          if (!b) return;
          b.classList.remove("leer", "neu");
          void b.offsetWidth;
          b.classList.add("neu");
          b.querySelector("b").textContent = LAUF.komma(x);
        },
        ende: fertig,
        erreicht: welt == "buehne" ? geschafft : undefined,
      });
      L.tempo = 1000 / TEMPO[BLOCKSTAND.tempo];
      if (kartenOk.some(Boolean)) L.tempo *= 2;
      if (einzeln) {
        L.einzeln = true;
        L.frei = 1;
      }
      M.clear();
      zuletzt = 0;
      malSpeicher();
      knopf(true);
      L.start();
      let vor = performance.now();
      let rest = 0;
      const lauf = jetzt => {
        const dt = Math.min(60, jetzt - vor);
        vor = jetzt;
        if (W.stetig) {
          // Immer 60 Bilder in der Sekunde, egal wie schnell der Bildschirm ist
          for (rest += dt; rest >= LAUF.TAKT; rest -= LAUF.TAKT) L.takt(LAUF.TAKT);
        } else {
          L.takt(dt);
        }
        W.bild?.(jetzt);
        if (W.stetig) malMenge(jetzt);
        // Nach dem Ende laufen die Bewegungen noch kurz aus
        if (L.laeuft || jetzt < (L.bisBild ?? (L.laeuft ? Infinity : (L.bisBild = jetzt + 1500))))
          bildAn = requestAnimationFrame(lauf);
      };
      bildAn = requestAnimationFrame(lauf);
    }

    function fertig(e) {
      knopf(false);
      if (!vorhersage) E.sperre(false);
      if (e.abbruch) {
        E.sauber();
        return;
      }
      // Ohne Aufgabe gibt es kein Richtig oder Falsch, nur Meldungen vom Programm
      if (frei) {
        E.sauber();
        pyZeile(null);
        if (e.id) E.fehler(e.id);
        if (pruefung && !e.id) {
          if (!E.anzahl()) return meldung("Dein Programm ist noch leer.");
          getestet[nr] = true;
          malKarten();
          return meldung("Das Programm ist zu Ende.");
        }
        return meldung(e.id ? e.m : "", "falsch");
      }
      const spaet = f => setTimeout(f, W.stetig ? 60 : Math.min(500, TEMPO[BLOCKSTAND.tempo]));
      if (vorhersage) {
        const [x, y] = W.ort();
        E.sauber();
        if (x == gewaehlt[0] && y == gewaehlt[1]) return spaet(geschafft);
        return spaet(() =>
          meldung(
            `Nicht ganz. ${W.name} steht jetzt hier. Verfolge den Weg mit „Schritt“. Danach geht es von einem anderen Platz los.`,
            "falsch",
            [
              "Noch einmal",
              () => {
                drehung ^= 1;
                gewaehlt = null;
                meldung("");
                baueWelt();
              },
            ],
          ),
        );
      }
      if (e.ok) {
        E.sauber();
        pyZeile(null);
        kartenOk[nr] = true;
        const n = karten();
        malKarten();
        const offen = Array.from({ length: n }, (_, i) => i).find(i => !kartenOk[i]);
        if (offen !== undefined) {
          return spaet(() => {
            nr = offen;
            baueWelt();
            starte();
          });
        }
        return spaet(geschafft);
      }
      if (e.id) E.fehler(e.id);
      fehlversuche++;
      const t = `${e.m || "Das Ziel ist noch nicht erreicht."}${fehlversuche == 3 && folie?.querySelector(".hilfe") ? " Schau dir einen Tipp bei „Hilfe“ an." : ""}`;
      spaet(() => meldung(t, "falsch"));
    }

    function geschafft() {
      if (frei) return;
      const neu = st + 1 > sterne();
      if (neu) BLOCKSTAND.sterne[ort] = st + 1;
      malStufen();
      gut?.();
      dispatchEvent(new Event("blocksterne"));
      const lob =
        T().lob ||
        ["Geschafft!", "Super gemacht!", "Stark! Das war die schwere Stufe."][Math.min(2, N == 1 ? 0 : st)];
      meldung(
        `<b class="bw-stern">${"★".repeat(N == 1 ? 1 : st + 1)}</b> ${lob}`,
        "gut",
        st + 1 < N ? [`Weiter zu ${"★".repeat(st + 2)}`, () => stufe(st + 1)] : null,
      );
    }

    q(".bw-start").onclick = () => {
      if (L?.laeuft) {
        if (L.einzeln) return L.weiter();
        halt();
        E.sauber();
        return;
      }
      starte(false);
    };
    q(".bw-schritt").onclick = () => {
      if (L?.laeuft) return L.schritt();
      if (vorhersage && !gewaehlt) return meldung("Tippe zuerst auf das Feld, auf dem der Weg endet.");
      starte(true);
    };
    q(".bw-neu").onclick = () => {
      halt();
      frisch = false;
      zurueckgesetzt();
      if (vorhersage) {
        gewaehlt = null;
        baueWelt();
      }
    };
    const tempo = q(".bw-tempo input");
    tempo.value = BLOCKSTAND.tempo;
    tempo.oninput = () => {
      BLOCKSTAND.tempo = +tempo.value;
      if (L) L.tempo = 1000 / TEMPO[BLOCKSTAND.tempo];
    };
    // In der Bühne und in der Arena läuft die Zeit echt, da gibt es kein Tempo
    q(".bw-tempo").hidden = welt == "buehne" || welt == "arena";
    const ton = q(".bw-ton");
    if (welt == "buehne" || welt == "arena") {
      ton.hidden = false;
      const mal = () => {
        ton.innerHTML = KLANG.aus ? ZEICHEN.stumm : ZEICHEN.ton;
        ton.setAttribute("aria-label", KLANG.aus ? "Ton einschalten" : "Ton ausschalten");
        ton.title = ton.getAttribute("aria-label");
      };
      ton.onclick = () => {
        KLANG.aus = !KLANG.aus;
        mal();
      };
      mal();
    }

    q(".bw-echt")?.addEventListener("click", () => {
      halt();
      ARDUBOT.fenster({
        skripte: () => E.prog[E.figur],
        name: s.titel,
        zeig: id => {
          let x = null;
          jeder(E.prog[E.figur], y => (x = y.id == id ? y : x));
          if (x) E.zeig(x);
          pyZeile(id);
        },
        zu: () => E.sauber(),
      });
    });

    /* ---------- Tasten für die Bühne: Pfeile und Leertaste gehören dem Programm, solange es läuft ---------- */
    const TASTE = {
      " ": "leer",
      ArrowLeft: "links",
      ArrowRight: "rechts",
      ArrowUp: "hoch",
      ArrowDown: "runter",
    };
    const druck = e => {
      if (!el.isConnected) return removeEventListener("keydown", druck, true);
      const t = TASTE[e.key];
      if (!t || !W?.taste || !L?.laeuft || e.target.closest?.("input,select,textarea")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.repeat) return;
      W.taste(t, true);
      L.ereignis("taste", t);
    };
    const los = e => {
      if (!el.isConnected) return removeEventListener("keyup", los, true);
      const t = TASTE[e.key];
      if (t && W?.taste) W.taste(t, false);
    };
    if (welt == "buehne") {
      addEventListener("keydown", druck, true);
      addEventListener("keyup", los, true);
      // Für Tablets: Tasten zum Antippen unter der Bühne
      const b = document.createElement("div");
      b.className = "bw-tasten";
      b.innerHTML = ["links", "runter", "hoch", "rechts", "leer"]
        .map(
          t =>
            `<button type="button" data-t="${t}" aria-label="${SPRACHE.WAHL.taste.find(x => x[0] == t)[1]}">${{ links: "←", rechts: "→", hoch: "↑", runter: "↓", leer: "Leertaste" }[t]}</button>`,
        )
        .join("");
      q(".bw-tafel").after(b);
      b.addEventListener("pointerdown", e => {
        const t = e.target.closest("button")?.dataset.t;
        if (!t || !L?.laeuft) return;
        e.preventDefault();
        W.taste(t, true);
        L.ereignis("taste", t);
        const auf = () => W.taste(t, false);
        addEventListener("pointerup", auf, { once: true });
        addEventListener("pointercancel", auf, { once: true });
      });
    }

    /* ---------- Tipps ---------- */
    el.tipp = n => {
      const t = T();
      const H = t.hilfe || [];
      if (n < 2)
        return (
          H[n] ||
          (n
            ? "Klicke auf „Schritt“ und schau bei jedem Baustein, was passiert."
            : "Geh den Weg in Gedanken Schritt für Schritt ab. Was kommt zuerst?")
        );
      const S = lies(t.loesung);
      const f = F ? E.figur : "ich";
      const K = (S[f] || Object.values(S)[0]).flatMap(x => (x.b == "start" ? x.k[0] : [x]));
      const zeig = n == 2 ? K.slice(0, Math.max(1, Math.ceil(K.length / 2))) : K;
      const bild = EDITOR.bild(zeig, { liste: t.liste, worte: t.worte, variablen });
      setTimeout(() => {
        const z = el.querySelector(".bw-tippbild");
        z?.replaceChildren(bild);
        EDITOR.formen(bild);
      });
      return `${n == 2 ? "So fängt eine Lösung an:" : "So sieht eine ganze Lösung aus. Bau sie nach und schau genau zu:"}<div class="bw-tippbild"></div>`;
    };

    // Beim Weiterblättern hält das Programm an
    const blaettern = () => {
      if (!el.isConnected) return removeEventListener("folie", blaettern);
      if (folie?.hidden) return halt();
      // Ein gemeinsames Programm wurde vielleicht in einem anderen Schritt geändert
      if (s.speicher && (BLOCKSTAND.prog[platz()] || "") != gezeigt) stufe(st);
      E.formen();
      malPython();
      tempo.value = BLOCKSTAND.tempo;
      malStufen();
    };
    addEventListener("folie", blaettern);
    // Andere Fenstergröße: Die Bausteine brechen anders um und brauchen neue Umrisse
    let breite = innerWidth;
    let groesse = 0;
    const neuMessen = () => {
      if (!el.isConnected) return removeEventListener("resize", neuMessen);
      if (innerWidth == breite || !el.offsetParent) return;
      cancelAnimationFrame(groesse);
      groesse = requestAnimationFrame(() => {
        breite = innerWidth;
        E.formen();
      });
    };
    addEventListener("resize", neuMessen);

    stufe(Math.min(N - 1, sterne()));
    // Für die Tests
    el.stand = () => ({ E, W, L, stufe, st, starte, gut });
    return {
      stufe,
      get E() {
        return E;
      },
    };
  }

  return { bau, gedreht, farbig };
})();

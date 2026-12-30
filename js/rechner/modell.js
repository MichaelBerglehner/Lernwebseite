/* Der Modellrechner in Modul 1.8, ein stark vereinfachter Von-Neumann-Rechner. Aussehen: css/kabelsalat-rechner.css

   Er hat 16 Speicherzellen. In jeder steht ein Befehl oder eine Zahl. Links im Speicher (1 bis 8) steht meistens das
   Programm, rechts (9 bis 16) stehen die Zahlen. Die Befehle:
     LIES 9          nächste Zahl aus der Eingabe in Zelle 9 legen
     LADE 9          Zahl aus Zelle 9 ins Rechenwerk holen
     ADDIERE 9       Zahl aus Zelle 9 dazuzählen
     SUBTRAHIERE 9   Zahl aus Zelle 9 abziehen
     SPEICHERE 9     Ergebnis aus dem Rechenwerk in Zelle 9 legen
     ZEIGE 9         Zahl aus Zelle 9 ausgeben
     SPRINGE 3       als Nächstes kommt der Befehl in Zelle 3
     WENN>0 3        dasselbe, aber nur wenn im Rechenwerk mehr als 0 steht
     STOPP           fertig

   Zwei Werkzeuge für die Inhalte, beide mit { art: "spiel", name: …, daten: {...} }:

   steuerwerk   Man spielt das Steuerwerk und klickt an, woher und wohin die Zahlen wandern.
                daten: { programm, zahlen, eingabe, ende }
   modell       Programme ansehen, ergänzen oder selbst schreiben.
                programm   Liste aus [Befehl, Zelle], "?" ist eine Lücke, die man selbst ausfüllt
                frei       true: Alle Zellen des Programms lassen sich ändern
                zellen     so viele Zellen hat ein freies Programm, sonst 8
                zahlen     { 12: 1 } Zahlen, die am Anfang schon im Speicher stehen, oder Funktion: Eingabe → Zahlen
                ohne       true: Die Zahlen aus eingaben kommen nicht ins Eingabewerk, sie stehen schon im Speicher
                eingaben   Listen von Eingaben zum Testen, die erste sieht man
                soll       Funktion: Eingabe → richtige Ausgabe als Liste
                befehle    diese Befehle gibt es zur Auswahl
                frage      { t, loesung } statt soll: Zuerst vorhersagen, was herauskommt, dann nachsehen
                loesung    vollständiges Programm für den letzten Tipp */
const MODELL = (() => {
  const N = 16;
  const P = 8; // so viele Zellen sind für das Programm
  const BEFEHLE = {
    LIES: "nächste Eingabe in Zelle",
    LADE: "hol die Zahl aus Zelle",
    ADDIERE: "zähl dazu: Zelle",
    SUBTRAHIERE: "zieh ab: Zelle",
    SPEICHERE: "leg das Ergebnis in Zelle",
    ZEIGE: "gib aus: Zelle",
    SPRINGE: "mach weiter bei Zelle",
    "WENN>0": "wenn mehr als 0, weiter bei Zelle",
    STOPP: "fertig",
  };
  const ALLE = Object.keys(BEFEHLE);
  const text = b => (!b || b[0] == "?" ? "" : b[0] == "STOPP" ? "STOPP" : `${b[0]} ${b[1] || ""}`);

  /* ---------- Rechnen ohne Bild ---------- */
  // Ergebnis: { aus: [Zahlen], fehler: Text }. schritt(ereignis) wird vor jeder Bewegung aufgerufen.
  function maschine(programm, zahlen, eingabe) {
    const z = Array(N + 1).fill(null);
    programm.forEach((b, i) => (z[i + 1] = b && b[0] != "?" ? [...b] : null));
    Object.entries(zahlen || {}).forEach(([n, v]) => (z[n] = v));
    const S = {
      z,
      bz: 1,
      befehl: null,
      akku: 0,
      ein: [...eingabe],
      aus: [],
      fertig: false,
      fehler: "",
      n: 0,
    };
    const zahl = n => {
      const v = z[n];
      if (typeof v == "number") return v;
      S.fehler = v ? `In Zelle ${n} steht ein Befehl, keine Zahl.` : `In Zelle ${n} steht noch nichts.`;
      return null;
    };
    // Einen Befehl holen und ausführen. Ergebnis: { von, nach, wert } für die Anzeige
    S.schritt = () => {
      if (S.fertig || S.fehler) return null;
      const b = z[S.bz];
      if (!Array.isArray(b)) {
        S.fehler =
          b === null || b === undefined
            ? `In Zelle ${S.bz} steht kein Befehl. Fehlt ein STOPP?`
            : `In Zelle ${S.bz} steht eine Zahl, kein Befehl.`;
        return null;
      }
      if (++S.n > 400) {
        S.fehler = "Das Programm hört nicht auf. Kommt es je zu STOPP?";
        return null;
      }
      S.befehl = b;
      const [art, n] = b;
      let weg = null;
      let bz = S.bz + 1;
      if (art == "STOPP") S.fertig = true;
      else if (!n) S.fehler = `Beim Befehl ${art} in Zelle ${S.bz} fehlt die Nummer der Zelle.`;
      else if (art == "LIES") {
        if (!S.ein.length) S.fehler = "In der Eingabe liegt keine Zahl mehr.";
        else {
          z[n] = S.ein.shift();
          weg = { von: "ein", nach: n, wert: z[n] };
        }
      } else if (art == "SPEICHERE") {
        z[n] = S.akku;
        weg = { von: "akku", nach: n, wert: S.akku };
      } else if (art == "SPRINGE" || art == "WENN>0") {
        const ja = art == "SPRINGE" || S.akku > 0;
        if (ja) bz = n;
        weg = { sprung: ja, nach: n };
      } else {
        const v = zahl(n);
        if (v === null) return null;
        if (art == "ZEIGE") {
          S.aus.push(v);
          weg = { von: n, nach: "aus", wert: v };
        } else {
          S.akku = art == "LADE" ? v : art == "ADDIERE" ? S.akku + v : S.akku - v;
          weg = { von: n, nach: "akku", wert: v };
        }
      }
      S.bz = bz;
      return weg || {};
    };
    return S;
  }
  function rechne(programm, zahlen, eingabe) {
    const m = maschine(programm, zahlen, eingabe);
    while (!m.fertig && !m.fehler) m.schritt();
    return m;
  }

  /* ---------- Aufbau auf der Seite ---------- */
  const rahmen = () =>
    `<div class="mr-tisch"><section class="mr-speicher"><h3>Speicherwerk</h3><ol>${Array.from({ length: N }, (_, i) => `<li data-z="${i + 1}"><b>${i + 1}</b><span></span></li>`).join("")}</ol></section><i class="mr-bus" aria-hidden="true"><b>Bus</b></i><div class="mr-rechts"><section class="mr-ein" data-w="ein"><h3>Eingabewerk</h3><p></p></section><section class="mr-cpu"><div class="mr-steuer" data-w="steuer"><h3>Steuerwerk</h3><p>Zelle <b class="bz">1</b></p><p class="befehl"></p></div><div class="mr-rechen" data-w="akku"><h3>Rechenwerk</h3><p class="akku">0</p></div><small>Prozessor (CPU)</small></section><section class="mr-aus" data-w="aus"><h3>Ausgabewerk</h3><p></p></section></div></div>`;
  const ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

  // Eine Zahl wandert über den Bus von a nach b
  function flieg(tisch, a, b, wert, ms) {
    return new Promise(fertig => {
      if (!tisch.isConnected || ruhig() || ms < 80) return fertig();
      const k = tisch.getBoundingClientRect();
      const m = k.width / tisch.offsetWidth || 1;
      const mitte = e => {
        const r = e.getBoundingClientRect();
        return [(r.left + r.width / 2 - k.left) / m, (r.top + r.height / 2 - k.top) / m];
      };
      const [x1, y1] = mitte(a);
      const [x2, y2] = mitte(b);
      const x = mitte(tisch.querySelector(".mr-bus"))[0];
      const p = document.createElement("i");
      p.className = "mr-paket";
      p.textContent = wert;
      tisch.append(p);
      const t = (a_, b_) => `translate(${a_}px,${b_}px)`;
      p.animate(
        [
          { transform: t(x1, y1) },
          { transform: t(x, y1), offset: 0.3 },
          { transform: t(x, y2), offset: 0.7 },
          { transform: t(x2, y2) },
        ],
        { duration: ms, easing: "ease-in-out" },
      ).onfinish = () => {
        p.remove();
        fertig();
      };
    });
  }

  const wo = (el, w) => el.querySelector(typeof w == "number" ? `[data-z="${w}"]` : `[data-w="${w}"]`);
  const melde = (el, t, art = "") => {
    const m = el.querySelector(".satz");
    m.className = "satz " + art;
    m.innerHTML = t;
    dispatchEvent(new Event("resize"));
  };

  // Stand der Maschine anzeigen. inhalt(n) darf den Inhalt einer Zelle selbst liefern.
  function zeige(el, m, inhalt) {
    el.querySelectorAll("[data-z]").forEach(z => {
      const n = +z.dataset.z;
      const v = m.z[n];
      const eigen = inhalt?.(n);
      if (eigen !== undefined) {
        if (z.dataset.eigen != eigen) {
          z.lastElementChild.innerHTML = eigen;
          z.dataset.eigen = eigen;
        }
      } else z.lastElementChild.textContent = Array.isArray(v) ? text(v) : (v ?? "");
      z.classList.toggle("befehl", Array.isArray(v));
      z.classList.toggle("dran", n == m.bz && !m.fertig);
    });
    el.querySelector(".bz").textContent = m.bz;
    el.querySelector(".mr-steuer .befehl").textContent = m.befehl ? text(m.befehl) : "";
    el.querySelector(".akku").textContent = m.akku;
    el.querySelector(".mr-ein p").innerHTML = m.ein.length
      ? m.ein.map(x => `<b>${x}</b>`).join("")
      : "<i>leer</i>";
    el.querySelector(".mr-aus p").innerHTML = m.aus.length
      ? m.aus.map(x => `<b>${x}</b>`).join("")
      : "<i>leer</i>";
  }

  /* ---------- Du bist das Steuerwerk ---------- */
  const steuerwerk = {
    titel: "Du bist das Steuerwerk",
    klasse: "w18",
    tipps: () => [
      "Es geht immer gleich: Befehl holen, dann eine Zahl von einem Ort zum anderen bringen.",
      el => {
        const s = el.querySelector(".mr").dataset.soll;
        const N_ = {
          ein: "das <b>Eingabewerk</b>",
          aus: "das <b>Ausgabewerk</b>",
          akku: "das <b>Rechenwerk</b>",
        };
        return s ? `Klicke jetzt auf ${N_[s] || `<b>Zelle ${s}</b>`}.` : "Das Programm ist fertig.";
      },
    ],
    bau(el, d, gut) {
      el.innerHTML = `<div class="mr spielen">${rahmen()}<div class="w18-fuss"><p class="satz" role="status"></p></div></div>`;
      const m = maschine(d.programm, d.zahlen, d.eingabe);
      const kasten = el.querySelector(".mr");
      el.querySelectorAll("[data-z],[data-w]").forEach(e => {
        e.tabIndex = 0;
        e.setAttribute("role", "button");
      });
      // Schritte: erst holen, dann woher, dann wohin
      let phase = "holen";
      let weg = null;
      let patzer = 0;
      let arbeitet = false;
      const NAME = { ein: "Eingabewerk", aus: "Ausgabewerk", akku: "Rechenwerk", steuer: "Steuerwerk" };
      const name = w => NAME[w] || `Zelle ${w}`;
      const vorschau = () => {
        const [art, n] = m.z[m.bz];
        return {
          LIES: ["ein", n],
          LADE: [n, "akku"],
          ADDIERE: [n, "akku"],
          SUBTRAHIERE: [n, "akku"],
          SPEICHERE: ["akku", n],
          ZEIGE: [n, "aus"],
        }[art];
      };
      const SATZ = {
        LIES: n => `<b>LIES ${n}</b>: Eine Zahl von außen soll in Zelle ${n}.`,
        LADE: n => `<b>LADE ${n}</b>: Die Zahl aus Zelle ${n} soll ins Rechenwerk.`,
        ADDIERE: n => `<b>ADDIERE ${n}</b>: Das Rechenwerk soll die Zahl aus Zelle ${n} dazuzählen.`,
        SUBTRAHIERE: n => `<b>SUBTRAHIERE ${n}</b>: Das Rechenwerk soll die Zahl aus Zelle ${n} abziehen.`,
        SPEICHERE: n => `<b>SPEICHERE ${n}</b>: Das Ergebnis soll in Zelle ${n}.`,
        ZEIGE: n => `<b>ZEIGE ${n}</b>: Die Zahl aus Zelle ${n} soll nach draußen.`,
      };
      const soll = () =>
        phase == "holen" ? m.bz : phase == "woher" ? weg[0] : phase == "wohin" ? weg[1] : "";
      const frage = vor => {
        kasten.dataset.soll = soll();
        const v = vor ? `<span class="gut">${vor}</span> ` : "";
        if (phase == "holen")
          melde(el, `${v}Der Zähler steht auf ${m.bz}. <b>Hol den Befehl</b> aus dem Speicher.`);
        if (phase == "woher") melde(el, `${SATZ[m.z[m.bz][0]](m.z[m.bz][1])} <b>Woher</b> kommt die Zahl?`);
        if (phase == "wohin") melde(el, `${SATZ[m.z[m.bz][0]](m.z[m.bz][1])} <b>Wohin</b> damit?`);
      };
      const klick = async e => {
        const z = e.target.closest("[data-z],[data-w]");
        if (!z || arbeitet || phase == "ende") return;
        const w = z.dataset.z ? +z.dataset.z : z.dataset.w;
        if (w != soll()) {
          patzer++;
          z.classList.remove("nein");
          void z.offsetWidth;
          z.classList.add("nein");
          const t =
            phase == "holen" ? `Der Zähler zeigt auf Zelle ${m.bz}.` : SATZ[m.z[m.bz][0]](m.z[m.bz][1]);
          return melde(
            el,
            `${name(w)}? Nein. ${t} ${phase == "woher" ? "Woher kommt die Zahl?" : phase == "wohin" ? "Wohin damit?" : ""}`,
            "nein",
          );
        }
        el.querySelectorAll(".gewaehlt").forEach(x => x.classList.remove("gewaehlt"));
        if (phase == "holen") {
          arbeitet = true;
          await flieg(el.querySelector(".mr-tisch"), z, wo(el, "steuer"), text(m.z[m.bz]), 700);
          arbeitet = false;
          el.querySelector(".mr-steuer .befehl").textContent = text(m.z[m.bz]);
          if (m.z[m.bz][0] == "STOPP") {
            m.schritt();
            phase = "ende";
            kasten.dataset.soll = "";
            zeige(el, m);
            melde(el, `<b>STOPP.</b> ${d.ende || "Das Programm ist fertig."}`, "ja");
            return gut?.();
          }
          weg = vorschau();
          phase = "woher";
          return frage();
        }
        if (phase == "woher") {
          z.classList.add("gewaehlt");
          phase = "wohin";
          return frage();
        }
        arbeitet = true;
        const von = wo(el, weg[0]);
        const art = m.z[m.bz][0];
        const s = m.schritt();
        await flieg(el.querySelector(".mr-tisch"), von, z, s.wert, 900);
        arbeitet = false;
        phase = "holen";
        zeige(el, m);
        const vor = {
          LIES: `Zelle ${s.nach} merkt sich die ${s.wert}.`,
          LADE: `Im Rechenwerk steht jetzt ${m.akku}.`,
          ADDIERE: `Das Rechenwerk hat gerechnet: ${m.akku - s.wert} + ${s.wert} = ${m.akku}.`,
          SUBTRAHIERE: `Das Rechenwerk hat gerechnet: ${m.akku + s.wert} − ${s.wert} = ${m.akku}.`,
          SPEICHERE: `Das Ergebnis ${s.wert} liegt in Zelle ${s.nach}.`,
          ZEIGE: `Draußen sieht man die ${s.wert}.`,
        }[art];
        frage(vor);
      };
      kasten.addEventListener("click", klick);
      kasten.addEventListener("keydown", e => {
        if (e.key != "Enter" && e.key != " ") return;
        e.preventDefault();
        klick(e);
      });
      zeige(el, m);
      frage();
    },
  };

  /* ---------- Programme schreiben und ausführen ---------- */
  const modell = {
    titel: "Modellrechner",
    klasse: "w18",
    tipps: d => [
      ...(d.hilfen || []),
      ...(d.loesung
        ? [`So geht es: ${d.loesung.map((b, i) => `<b>${i + 1}</b> ${text(b)}`).join(", ")}`]
        : []),
    ],
    bau(el, d, gut) {
      const befehle = d.befehle || ALLE;
      const offen = i => !!d.frei || d.programm[i]?.[0] == "?";
      const zahlen = E => (typeof d.zahlen == "function" ? d.zahlen(E) : d.zahlen);
      const ein = E => (d.ohne ? [] : E);
      let prog = Array.from({ length: d.frei ? d.zellen || P : d.programm.length }, (_, i) =>
        d.programm[i] && d.programm[i][0] != "?" ? [...d.programm[i]] : null,
      );
      const nurZusehen = !prog.some((_, i) => offen(i));
      let fall = 0;
      let m;
      let laeuft = false;
      let schnell = false;
      let fertig = false;
      let erraten = !d.frage;
      el.innerHTML = `<div class="mr">${d.t ? `<p class="w18-frage">${d.t}</p>` : ""}${rahmen()}<div class="mr-knoepfe"><button type="button" class="start">Start</button><button type="button" class="hell einzeln">Ein Schritt</button><button type="button" class="hell zurueck">Zurück an den Anfang</button><label class="mr-tempo"><input type="checkbox"> schnell</label>${d.frei ? '<button type="button" class="hell leeren">Programm löschen</button>' : ""}</div>${d.frage ? `<form class="w18-eingabe"><label>${d.frage.t} <input type="text" inputmode="numeric" autocomplete="off"></label><button>Das sage ich voraus</button></form>` : ""}<div class="w18-fuss"><p class="satz" role="status"></p></div></div>`;
      const q = s => el.querySelector(s);
      const tisch = q(".mr-tisch");
      const wahlB = (i, b) =>
        `<select data-i="${i}" data-t="b" aria-label="Befehl in Zelle ${i + 1}"><option value=""></option>${befehle.map(x => `<option${b?.[0] == x ? " selected" : ""}>${x}</option>`).join("")}</select>${b && b[0] != "STOPP" ? `<select data-i="${i}" data-t="n" aria-label="Zelle zum Befehl in Zelle ${i + 1}"><option value=""></option>${Array.from({ length: N }, (_, j) => `<option${b[1] == j + 1 ? " selected" : ""}>${j + 1}</option>`).join("")}</select>` : ""}`;
      const inhalt = n =>
        n <= prog.length && offen(n - 1) && !laeuft ? wahlB(n - 1, prog[n - 1]) : undefined;
      const zeig = () => {
        el.querySelectorAll("[data-z]").forEach(z => {
          const n = +z.dataset.z;
          if (inhalt(n) === undefined) delete z.dataset.eigen;
          z.classList.toggle("offen", n <= prog.length && offen(n - 1));
        });
        zeige(el, m, inhalt);
      };
      const vonVorn = t => {
        laeuft = false;
        q(".mr").classList.remove("laeuft");
        m = maschine(prog, zahlen(d.eingaben[fall]), ein(d.eingaben[fall]));
        q(".start").textContent = "Start";
        el.querySelectorAll(".mr-knoepfe button").forEach(b => (b.disabled = false));
        zeig();
        if (t !== undefined) melde(el, t);
      };
      const erklaer = (b, w) =>
        !w || !b
          ? ""
          : w.sprung !== undefined
            ? w.sprung
              ? `Sprung: Weiter geht es in Zelle ${w.nach}.`
              : `Im Rechenwerk steht ${m.akku}, also nicht mehr als 0. Es geht einfach mit dem nächsten Befehl weiter.`
            : `<b>${text(b)}</b>: ${BEFEHLE[b[0]]} ${b[1] || ""}`;
      const schritt = async () => {
        if (m.fertig || m.fehler) return false;
        const von = m.bz;
        const ms = schnell ? 0 : 620;
        if (ms) {
          await flieg(tisch, wo(el, von), wo(el, "steuer"), text(m.z[von]) || "?", ms);
          if (!el.isConnected) return false;
        }
        const w = m.schritt();
        if (w?.von !== undefined && ms) {
          q(".mr-steuer .befehl").textContent = text(m.befehl);
          await flieg(tisch, wo(el, w.von), wo(el, w.nach), w.wert, ms + 160);
        }
        zeig();
        if (m.fehler) melde(el, `<b>Halt!</b> ${m.fehler}`, "nein");
        else if (m.fertig) ende();
        else melde(el, erklaer(m.befehl, w));
        return !m.fertig && !m.fehler;
      };
      const gleich = (a, b) => a.length == b.length && a.every((x, i) => x == b[i]);
      function ende() {
        const aus = m.aus.join(" und ") || "nichts";
        if (fertig) return melde(el, `Ausgabe: <b>${aus}</b>`);
        if (d.frage) {
          fertig = true;
          const ok = q(".w18-eingabe input").value.trim() == String(d.frage.loesung);
          melde(
            el,
            `Ausgabe: <b>${aus}</b>. ${ok ? "Genau, wie du gesagt hast!" : "Das war anders als gedacht. Lass das Programm noch einmal in Einzelschritten laufen."} ${d.ende || ""}`,
            "ja",
          );
          return gut?.();
        }
        if (!d.soll) {
          if (!m.aus.length)
            return melde(el, "Fertig, aber es wurde nichts ausgegeben. Dafür gibt es ZEIGE.", "nein");
          fertig = true;
          melde(el, `Ausgabe: <b>${aus}</b>. ${d.ende || ""}`, "ja");
          return gut?.();
        }
        const E = d.eingaben[fall];
        const soll = d.soll(E);
        const von = E.length ? `Bei ${E.join(" und ")}` : "Am Ende";
        if (!gleich(m.aus, soll))
          return melde(
            el,
            `${von} soll <b>${soll.join(", ")}</b> herauskommen. Dein Programm zeigt: <b>${aus}</b>.`,
            "nein",
          );
        const schlecht = d.eingaben.findIndex(e => {
          const r = rechne(prog, zahlen(e), ein(e));
          return r.fehler || !gleich(r.aus, d.soll(e));
        });
        if (schlecht >= 0) {
          fall = schlecht;
          vonVorn();
          return melde(
            el,
            `Hier stimmt es, aber nicht immer. Probiere es mit ${d.eingaben[fall].join(" und ")}.`,
            "nein",
          );
        }
        fertig = true;
        melde(
          el,
          `<b>Es läuft!</b> ${d.eingaben.length > 1 ? `Getestet mit ${d.eingaben.length} verschiedenen Eingaben.` : ""} ${d.ende || ""}`,
          "ja",
        );
        gut?.();
      }
      const pruefVorher = () => {
        if (erraten) return true;
        melde(el, "Sag zuerst voraus, was herauskommt. Dann schauen wir nach.", "nein");
        q(".w18-eingabe input").focus();
        return false;
      };
      q(".start").onclick = async () => {
        if (!pruefVorher()) return;
        if (laeuft) {
          laeuft = false;
          return;
        }
        if (m.fertig || m.fehler || nurZusehen || m.n == 0) vonVorn();
        laeuft = true;
        q(".mr").classList.add("laeuft");
        q(".start").textContent = "Anhalten";
        q(".einzeln").disabled = true;
        zeig();
        while (laeuft && el.isConnected && !el.closest(".folie")?.hidden && (await schritt())) {
          if (schnell) await new Promise(r => setTimeout(r, 90));
          else await new Promise(r => setTimeout(r, 260));
        }
        laeuft = false;
        q(".mr").classList.remove("laeuft");
        q(".start").textContent = "Start";
        q(".einzeln").disabled = false;
        zeig();
      };
      q(".einzeln").onclick = async e => {
        if (!pruefVorher()) return;
        if (m.fertig || m.fehler) vonVorn();
        e.target.disabled = q(".start").disabled = true;
        await schritt();
        if (!el.isConnected) return;
        e.target.disabled = q(".start").disabled = false;
      };
      q(".zurueck").onclick = () => vonVorn("Alles steht wieder am Anfang.");
      q(".mr-tempo input").onchange = e => (schnell = e.target.checked);
      q(".leeren")?.addEventListener("click", () => {
        prog = prog.map(() => null);
        vonVorn("Der Speicher ist leer.");
      });
      q(".w18-eingabe")?.addEventListener("submit", e => {
        e.preventDefault();
        const w = q(".w18-eingabe input").value.trim();
        if (!/^-?\d+$/.test(w)) return melde(el, "Schreib eine Zahl in das Feld.", "nein");
        erraten = true;
        q(".w18-eingabe input").disabled = q(".w18-eingabe button").disabled = true;
        melde(el, `Du sagst: ${w}. Klicke jetzt auf „Start“.`);
      });
      tisch.addEventListener("change", e => {
        const s = e.target.closest("select");
        if (!s) return;
        const i = +s.dataset.i;
        if (s.dataset.t == "b")
          prog[i] = s.value ? [s.value, s.value == "STOPP" ? undefined : prog[i]?.[1]] : null;
        else prog[i][1] = +s.value || undefined;
        const nr = s.dataset.t;
        vonVorn();
        const b = prog[i];
        melde(
          el,
          b
            ? `Zelle ${i + 1}: <b>${text(b)}</b>, ${BEFEHLE[b[0]]} ${b[1] || (b[0] == "STOPP" ? "" : "…")}`
            : `Zelle ${i + 1} ist leer.`,
        );
        // Nach dem Befehl gleich weiter zur Nummer
        tisch
          .querySelector(`[data-i="${i}"][data-t="${nr == "b" && b && b[0] != "STOPP" ? "n" : nr}"]`)
          ?.focus({ preventScroll: true });
      });
      vonVorn(
        d.satz ||
          (d.frage
            ? "Lies das Programm links im Speicher von oben nach unten."
            : nurZusehen
              ? "Klicke auf „Start“ und schau zu."
              : "Füll die gelben Zellen aus. Dann klicke auf „Start“."),
      );
    },
  };

  WERKZEUGE.steuerwerk = steuerwerk;
  WERKZEUGE.modell = modell;
  return { rechne, BEFEHLE, text };
})();

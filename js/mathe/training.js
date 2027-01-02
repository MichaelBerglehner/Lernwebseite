/* Üben in drei Stufen mit immer neuen Zahlen.

   TRAINING.neu("runden", { titel, stufen: [f1, f2, f3] }) meldet eine Übung an. Jede Funktion liefert eine Aufgabe:
     f    Frage
     b    Bild darüber, zum Beispiel STRAHL.bild(...)
     art  wie geantwortet wird (siehe FELDER weiter unten), ohne Angabe „zahl“. Bei „ungefaehr“ zählt jede Zahl
          zwischen von und bis.
     a    Lösung
     e    Einheit hinter dem Feld
     w    Antworten zur Auswahl, a ist dann die Nummer der richtigen
     kurz true stellt auch längere Antworten nebeneinander
     h    Tipp nach dem ersten Fehler
     x    typische Fehler: [[falsche Antwort, Tipp], ...]. Beides darf auch eine Funktion der Antwort sein.
     l    Lösungsweg
     versuche   Zahl der Versuche, sonst sind es zwei

   So läuft es: Beim ersten Fehler kommt ein Tipp, beim zweiten die Lösung mit Rechenweg, danach gibt es neue Zahlen.
   Stehen nur zwei Antworten zur Wahl, kommt die Lösung gleich.
   Fünf richtige Antworten füllen die fünf Bojen, dann ist die Stufe geschafft. Bei Übungen, die länger dauern, genügen
   weniger: TRAINING.neu("d8-sss", { ziel: 3, ... }).

   Schritte in den Inhalten:
     { art: "training", was: "runden", titel, info }               Übung mit drei Stufen
     { art: "warm", aus: [["runden", 0], ["mal"], ...], titel }    fünf schnelle Aufgaben gemischt. Kürzel ohne Stufe
                                                                   kommen aus js/spiele/aufgaben.js.
   Selbsttest und Übungszirkel am Ende eines Abschnitts stehen in ankerplatz.js.

   TRAINING.stand ist { runden: [5, 2, 0] }: richtige Antworten je Stufe, höchstens 5. TRAINING.sterne("runden") ist die
   Zahl der geschafften Stufen. Nach jeder Änderung gibt es das Ereignis "uebung". Das nutzt die Übersicht (reise.js). */
const TRAINING = (() => {
  const { de, lies, misch, aus, fest, figur } = MZ;
  const UEBUNGEN = {};
  const stand = {};
  const STUFEN = ["Grundlage", "Sicher", "Profi"];
  const LOB = ["Richtig!", "Stimmt!", "Genau!", "Volltreffer!", "Passt!", "Sauber!"];

  const neu = (id, o) => {
    UEBUNGEN[id] = o;
  };
  const standVon = id => (stand[id] = stand[id] || [0, 0, 0]);
  const zielVon = id => UEBUNGEN[id]?.ziel || 5;
  const sterne = id => standVon(id).filter(n => n >= zielVon(id)).length;

  /* ---------- Antwortfelder ----------
     html(t)               Aussehen
     an(el, t, pruef)      Knöpfe verbinden. pruef(richtig?, Wert). Mit null statt richtig? kommt nur ein Hinweis.
     zeig(el, t, wert)     nach einem Fehler markieren, was falsch ist
     tipp(el, wert)        eigener Tipp statt h und x, falls das Feld mehr weiß
     hilfe(el)             Text hinter dem Hilfe-Knopf statt h
     muster(t)             gelöstes Beispiel hinter dem Hilfe-Knopf statt Zeichnung und l
     still                 true: Das Feld erklärt Fehler selbst, unter der Aufgabe steht dann nichts
     loese(el, t)          Lösung eintragen */
  const ZAHLFEHLER = "Schreib nur Ziffern, zum Beispiel 4700 oder 47 000.";
  const KNOPF = '<button type="submit">Prüfen</button>';
  const ZEICHEN = {
    "<": "kleiner als",
    "=": "gleich",
    ">": "größer als",
    "∈": "ist Element von",
    "∉": "ist kein Element von",
    "|": "ist Teiler von",
    "∤": "ist kein Teiler von",
  };
  const sperre = (el, an = true) =>
    el.querySelectorAll("input, button:not(.ma-weiter)").forEach(b => (b.disabled = an));

  const FELDER = {
    // Eine Zahl
    zahl: {
      html: t =>
        `<form class="ma-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Deine Antwort">${t.e ? `<span class="einheit">${t.e}</span>` : ""}${KNOPF}</form>`,
      an(el, t, pruef) {
        const i = el.querySelector("input");
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          if (!i.value.trim()) return pruef(null, "Schreib zuerst eine Zahl hinein.");
          const n = lies(i.value);
          if (isNaN(n)) return pruef(null, ZAHLFEHLER);
          pruef(n == t.a, n);
        };
        i.oninput = () => i.classList.remove("nein");
      },
      zeig: el => {
        const i = el.querySelector("input");
        i.classList.add("nein");
        i.select();
      },
      loese(el, t) {
        const i = el.querySelector("input");
        i.value = de(t.a);
        i.className = "ja";
      },
    },

    // Schätzen: Jede Zahl zwischen von und bis ist richtig, a ist eine gute Lösung
    ungefaehr: {
      html: t => FELDER.zahl.html(t),
      an: (el, t, pruef) =>
        FELDER.zahl.an(el, t, (gut, n) => pruef(gut == null ? null : n >= t.von && n <= t.bis, n)),
      zeig: el => FELDER.zahl.zeig(el),
      loese(el, t) {
        const i = el.querySelector("input");
        if (i.classList.contains("nein") || !i.value) i.value = de(t.a);
        i.className = "ja";
      },
    },

    // Alles, was antworten.js versteht: Kommazahl, Bruch, Punkt, Term, mehrere Zahlen. a zum Beispiel 4.5, "(3|-1)" oder
    // "term:180-x". Mit von und bis zählt jede Zahl dazwischen, zum Beispiel beim Messen.
    antwort: {
      html: t =>
        `<form class="ma-form"><input type="text"${typeof t.a == "number" ? ' inputmode="decimal"' : ""} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Deine Antwort">${t.e ? `<span class="einheit">${t.e}</span>` : ""}${KNOPF}</form>`,
      an(el, t, pruef) {
        const i = el.querySelector("input");
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          if (!i.value.trim()) return pruef(null, "Schreib zuerst deine Antwort hinein.");
          if (typeof t.a == "number") {
            const Z = ANTWORT.zahlen(i.value).map(z => z.v);
            if (!Z.length) return pruef(null, "Schreib eine Zahl, zum Beispiel 4,5");
            if (t.von != null)
              return pruef(
                Z.some(z => z >= t.von && z <= t.bis),
                Z[0],
              );
            return pruef(ANTWORT.passt(i.value, t.a).ok, Z[0]);
          }
          const r = ANTWORT.passt(i.value, t.a);
          if (!r.ok && /^(Das kann ich nicht lesen|Schreib zwei|Trenne)/.test(r.m || ""))
            return pruef(null, r.m);
          el.hinweis = r.ok ? "" : r.m;
          pruef(r.ok, i.value);
        };
        i.oninput = () => i.classList.remove("nein");
      },
      tipp: el => el.hinweis || undefined,
      zeig: el => FELDER.zahl.zeig(el),
      loese(el, t) {
        const i = el.querySelector("input");
        if (t.von == null || i.classList.contains("nein") || !i.value)
          i.value = ANTWORT.loesung(t.a).replace(/<[^>]*>/g, "");
        i.className = "ja";
      },
    },

    // Schritte in die richtige Reihenfolge bringen: s ist [[Text, nach], ...] in der richtigen Reihenfolge. nach sind die
    // Nummern der Schritte, die vorher kommen müssen, sonst gilt genau diese Reihenfolge. falsch: Texte, die nicht dazugehören
    folge: {
      html: t => {
        const L = misch([...t.s.keys(), ...(t.falsch || []).map((_, i) => -1 - i)]);
        const text = i => (i < 0 ? t.falsch[-1 - i] : t.s[i][0]);
        return `<ol class="ma-folge" aria-live="polite"></ol><div class="ma-wahl ma-schritte">${L.map(i => `<button type="button" data-i="${i}">${text(i)}</button>`).join("")}</div><p class="ma-zurueck"><button type="button" class="hell" disabled>Letzten zurücknehmen</button></p>`;
      },
      an(el, t, pruef) {
        const R = [];
        const B = [...el.querySelectorAll("[data-i]")];
        const liste = el.querySelector(".ma-folge");
        const zurueck = el.querySelector(".ma-zurueck button");
        const zeig = () => {
          liste.innerHTML = R.map(i => `<li>${t.s[i][0]}</li>`).join("");
          B.forEach(b => (b.hidden = R.includes(+b.dataset.i)));
          zurueck.disabled = !R.length;
          dispatchEvent(new Event("resize"));
        };
        // Darf der Schritt i jetzt kommen?
        const darf = i => i >= 0 && (t.s[i][1] || [...Array(i).keys()]).every(v => R.includes(v));
        B.forEach(
          b =>
            (b.onclick = () => {
              const i = +b.dataset.i;
              B.forEach(x => x.classList.remove("nein"));
              if (!darf(i)) return pruef(false, i);
              R.push(i);
              zeig();
              if (R.length == t.s.length) pruef(true, R);
            }),
        );
        zurueck.onclick = () => {
          R.pop();
          zeig();
        };
        el.ordne = () => {
          R.splice(0, R.length, ...t.s.keys());
          zeig();
        };
      },
      zeig: (el, t, i) => el.querySelector(`[data-i="${i}"]`)?.classList.add("nein"),
      loese(el) {
        el.ordne();
        el.querySelectorAll(".ma-schritte, .ma-zurueck").forEach(x => (x.hidden = true));
        el.querySelector(".ma-folge").classList.add("ja");
      },
    },

    // Eine Vermutung: Jede Zahl ist in Ordnung
    vermutung: {
      html: t =>
        `<form class="ma-form"><input type="text" inputmode="numeric" autocomplete="off" aria-label="Deine Vermutung">${t.e ? `<span class="einheit">${t.e}</span>` : ""}<button type="submit">${t.knopf || "Merken"}</button></form>`,
      an(el, t, pruef) {
        const i = el.querySelector("input");
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const n = lies(i.value);
          if (isNaN(n))
            return pruef(null, i.value.trim() ? ZAHLFEHLER : "Schreib zuerst deine Vermutung hinein.");
          pruef(true, n);
        };
      },
      zeig() {},
      loese() {},
    },

    // Mehrere Zahlen: felder [[Name, Lösung], ...]
    zahlen: {
      html: t =>
        `<form class="ma-form ma-viele">${t.felder.map(([n]) => `<label><span>${n}</span><input type="text" inputmode="numeric" autocomplete="off"></label>`).join("")}${KNOPF}</form>`,
      an(el, t, pruef) {
        const I = [...el.querySelectorAll("input")];
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const leer = I.find(i => !i.value.trim());
          if (leer) {
            leer.focus();
            return pruef(null, "Fülle alle Felder aus.");
          }
          const W = I.map(i => lies(i.value));
          if (W.some(isNaN)) return pruef(null, ZAHLFEHLER);
          pruef(
            W.every((w, j) => w == t.felder[j][1]),
            W,
          );
        };
        I.forEach(i => (i.oninput = () => i.classList.remove("nein", "ja")));
      },
      zeig(el, t, W) {
        [...el.querySelectorAll("input")].forEach((i, j) => {
          const gut = W[j] == t.felder[j][1];
          i.classList.toggle("ja", gut);
          i.classList.toggle("nein", !gut);
        });
        el.querySelector("input.nein")?.focus();
      },
      loese(el, t) {
        [...el.querySelectorAll("input")].forEach((i, j) => {
          i.value = de(t.felder[j][1]);
          i.className = "ja";
        });
      },
    },

    // Auswahl: w ist die Liste, a die Nummer der richtigen Antwort
    wahl: {
      html: t =>
        `<div class="ma-wahl${t.kurz || t.w.every(w => String(w).replace(/<[^>]*>/g, "").length < 14) ? " kurz" : ""}">${t.w.map((w, i) => `<button type="button" data-i="${i}">${w}</button>`).join("")}</div>`,
      an(el, t, pruef) {
        el.querySelectorAll(".ma-wahl button").forEach(
          b => (b.onclick = () => pruef(b.dataset.i == t.a, +b.dataset.i)),
        );
      },
      zeig(el, t, w) {
        const b = el.querySelectorAll(".ma-wahl button")[w];
        b.classList.add("nein");
        b.disabled = true;
      },
      loese: (el, t) => el.querySelectorAll(".ma-wahl button")[t.a].classList.add("ja"),
    },

    // Ein Zeichen dazwischen: links, rechts und a als Zeichen. z sind die Zeichen zur Auswahl, sonst <, = und >
    zeichen: {
      html: t =>
        `<div class="ma-vergleich"><b>${t.links}</b><span class="ma-loch">?</span><b>${t.rechts}</b></div><div class="ma-wahl ma-vgl">${(t.z || ["<", "=", ">"]).map(z => `<button type="button" data-z="${z}" aria-label="${ZEICHEN[z]}">${z.replace("<", "&lt;")}</button>`).join("")}</div>`,
      an(el, t, pruef) {
        el.querySelectorAll(".ma-vgl button").forEach(
          b =>
            (b.onclick = () => {
              el.querySelector(".ma-loch").textContent = b.dataset.z;
              pruef(b.dataset.z == t.a, b.dataset.z);
            }),
        );
      },
      zeig(el, t, w) {
        const b = el.querySelector(`[data-z="${w}"]`);
        b.classList.add("nein");
        b.disabled = true;
      },
      loese(el, t) {
        el.querySelector(".ma-loch").textContent = t.a;
        el.querySelector(".ma-loch").classList.add("ja");
        el.querySelector(`[data-z="${t.a}"]`).classList.add("ja");
      },
    },

    // Mehrere richtige: w ist die Liste, a die Nummern der richtigen
    mehrfach: {
      html: t =>
        `<form class="ma-form"><div class="ma-wahl kurz">${t.w.map((w, i) => `<button type="button" data-i="${i}" aria-pressed="false">${w}</button>`).join("")}</div>${KNOPF}</form>`,
      an(el, t, pruef) {
        const B = [...el.querySelectorAll("[data-i]")];
        B.forEach(
          b =>
            (b.onclick = () => {
              b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") != "true");
              b.classList.remove("nein");
            }),
        );
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const W = B.filter(b => b.getAttribute("aria-pressed") == "true").map(b => +b.dataset.i);
          if (!W.length) return pruef(null, "Tippe zuerst alle passenden Zahlen an.");
          pruef(W.join() == t.a.join(), W);
        };
      },
      zeig(el, t, W) {
        el.querySelectorAll("[data-i]").forEach(b => {
          b.classList.toggle("nein", W.includes(+b.dataset.i) && !t.a.includes(+b.dataset.i));
        });
      },
      loese(el, t) {
        el.querySelectorAll("[data-i]").forEach(b => {
          const gut = t.a.includes(+b.dataset.i);
          b.setAttribute("aria-pressed", gut);
          b.classList.remove("nein");
          b.classList.toggle("ja", gut);
        });
      },
    },

    // Der Größe nach antippen: d sind die Zahlen, zuerst die kleinste
    reihe: {
      html: t =>
        `<p class="ma-reihe" aria-live="polite"></p><div class="ma-wahl kurz">${t.d.map(n => `<button type="button" data-n="${n}">${de(n)}</button>`).join("")}</div><p class="ma-zurueck"><button type="button" class="hell">Letzte zurücknehmen</button></p>`,
      an(el, t, pruef) {
        const reihe = [];
        const B = [...el.querySelectorAll("[data-n]")];
        const zeig = () => {
          el.querySelector(".ma-reihe").innerHTML = B.map((_, i) =>
            reihe[i] == null ? '<span class="ma-frei">…</span>' : `<span>${de(reihe[i])}</span>`,
          ).join("<b>&lt;</b>");
          B.forEach(b => (b.disabled = reihe.includes(+b.dataset.n)));
          el.querySelector(".ma-zurueck button").disabled = !reihe.length;
        };
        B.forEach(
          b =>
            (b.onclick = () => {
              reihe.push(+b.dataset.n);
              zeig();
              if (reihe.length < B.length) return;
              pruef(
                reihe.every((n, i) => !i || n > reihe[i - 1]),
                [...reihe],
              );
            }),
        );
        el.querySelector(".ma-zurueck button").onclick = () => {
          reihe.pop();
          zeig();
        };
        el.neuReihe = () => {
          reihe.length = 0;
          zeig();
        };
        zeig();
      },
      zeig: el => el.neuReihe(),
      loese(el, t) {
        el.querySelector(".ma-reihe").innerHTML = [...t.d]
          .sort((a, b) => a - b)
          .map(n => `<span class="ja">${de(n)}</span>`)
          .join("<b>&lt;</b>");
      },
    },

    // Aus wenigen Zeichen zusammensetzen: tasten sind die Zeichen, a die richtige Folge, zum Beispiel "XIV" oder "1011".
    // gleich(w) lässt auch andere Schreibweisen gelten, zum Beispiel Nullen am Anfang.
    tasten: {
      html: t =>
        `<form class="ma-form ma-tastform"><input type="text" inputmode="none" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Deine Antwort">${KNOPF}<div class="ma-tasten">${t.tasten.map(z => `<button type="button" data-z="${z}">${z}</button>`).join("")}<button type="button" class="hell" data-weg aria-label="Letztes Zeichen löschen"><svg viewBox="0 0 32 24" aria-hidden="true"><path d="M11 3H29V21H11L3 12ZM16 8L24 16M24 8L16 16"/></svg></button></div></form>`,
      an(el, t, pruef) {
        const i = el.querySelector("input");
        const setze = w => {
          i.value = w.toUpperCase().replace(/\s/g, "");
          i.classList.remove("nein");
        };
        el.querySelectorAll("[data-z]").forEach(b => (b.onclick = () => setze(i.value + b.dataset.z)));
        el.querySelector("[data-weg]").onclick = () => setze(i.value.slice(0, -1));
        i.oninput = () => setze(i.value);
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const w = i.value;
          if (!w) return pruef(null, "Tippe zuerst deine Antwort ein.");
          if ([...w].some(c => !t.tasten.includes(c)))
            return pruef(null, `Hier gibt es nur die Zeichen ${t.tasten.join(", ")}.`);
          pruef(t.gleich ? t.gleich(w) : w == t.a, w);
        };
      },
      zeig: el => el.querySelector("input").classList.add("nein"),
      loese(el, t) {
        const i = el.querySelector("input");
        i.value = t.a;
        i.className = "ja";
      },
    },

    // Dualzahl in der Stellenwerttafel: Jede Spalte springt beim Antippen zwischen 0 und 1. stufen sind die Werte darüber,
    // a ist die Zahl, die sie zusammen ergeben sollen.
    bits: {
      html: t =>
        `<form class="ma-form"><table class="ma-tafel ma-bits"><thead><tr>${t.stufen.map(n => `<th scope="col">${n}</th>`).join("")}</tr></thead><tbody><tr>${t.stufen.map(n => `<td><button type="button" data-n="${n}" aria-pressed="false" aria-label="Stelle ${n}">0</button></td>`).join("")}</tr></tbody></table>${KNOPF}</form>`,
      an(el, t, pruef) {
        const B = [...el.querySelectorAll("[data-n]")];
        B.forEach(
          b =>
            (b.onclick = () => {
              FELDER.bits.stelle(b, b.textContent == "0");
              B.forEach(k => k.classList.remove("nein"));
            }),
        );
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          const n = B.reduce((s, b) => s + b.textContent * b.dataset.n, 0);
          if (!n) return pruef(null, "Tippe auf eine 0, dann wird daraus eine 1.");
          pruef(n == t.a, n);
        };
      },
      stelle(b, an) {
        b.textContent = +an;
        b.setAttribute("aria-pressed", an);
      },
      zeig: el =>
        el.querySelectorAll("[data-n]").forEach(b => b.classList.toggle("nein", b.textContent == "1")),
      loese(el, t) {
        let rest = t.a;
        el.querySelectorAll("[data-n]").forEach(b => {
          const an = rest >= b.dataset.n;
          if (an) rest -= b.dataset.n;
          FELDER.bits.stelle(b, an);
          b.classList.remove("nein");
          b.classList.toggle("ja", an);
        });
      },
    },

    // Fähnchen auf den Zahlenstrahl setzen: s ist der Strahl, rast die Genauigkeit
    strahl: {
      html: () => `<form class="ma-form ma-strahlform"><div class="ma-feld"></div>${KNOPF}</form>`,
      an(el, t, pruef) {
        const g = STRAHL.setzen(el.querySelector(".ma-feld"), t.s, {
          name: "hier",
          start: t.start ?? t.s.von,
          rast: t.rast,
          neu: () => g.klasse(""),
        });
        el.griff = g;
        el.querySelector("form").onsubmit = e => {
          e.preventDefault();
          pruef(g.wert() == t.a, g.wert());
        };
      },
      zeig: el => el.griff.klasse("nein"),
      loese(el, t) {
        el.griff.setze(t.a, true);
        el.griff.klasse("ja");
        el.griff.fest();
      },
    },
  };

  const feld = t => FELDER[t.art || (t.w ? "wahl" : "zahl")];

  // Passt ein typischer Fehler zur Antwort? Sonst gibt es den allgemeinen Tipp.
  const tippZu = (t, w) => {
    const k = Array.isArray(w) ? w.join() : w;
    const x = (t.x || []).find(([v]) => (typeof v == "function" ? v(w) : v == k));
    return !x ? t.h : typeof x[1] == "function" ? x[1](w) : x[1];
  };

  const bojen = (L, n) => Array.from({ length: n }, (_, i) => `<i class="${L[i] || ""}"></i>`).join("");

  const sprich = (wer, text, knopf = "", klasse = "") =>
    `<div class="ma-rueck ${klasse}"><img src="${figur(wer)}" alt=""><div><div>${text}</div>${knopf}</div></div>`;

  /* ---------- Eine Aufgabe stellen ----------
     ort     Element für die Aufgabe
     t       Aufgabe
     fertig  wird mit true (gelöst) oder false (Lösung gezeigt) aufgerufen, danach erscheint „Weiter“
     weiter  nächste Aufgabe */
  function stelle(ort, t, { fertig, weiter, versuche = 2, weiterText = "Nächste Aufgabe" }) {
    const f = feld(t);
    let v = 0;
    let zu = false;
    ort.innerHTML = `<div class="ma-frage"><p>${fest(t.f, 20)}</p>${t.b ? `<div class="ma-bild">${t.b}</div>` : ""}</div><div class="ma-antwort">${f.html(t)}</div><div class="ma-echo" role="status"></div>`;
    const el = ort.querySelector(".ma-antwort");
    const echo = ort.querySelector(".ma-echo");
    const sag = h => {
      echo.innerHTML = h;
      dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
    };
    const schluss = (gut, h) => {
      zu = true;
      el.querySelector("[data-echo]")?.append(echo); // zum Beispiel neben der Zeichnung auf dem Zeichenbrett
      f.loese(el, t);
      sperre(el);
      el.griff?.fest();
      sag(h);
      const k = echo.querySelector(".ma-weiter");
      if (k) {
        k.onclick = weiter;
        k.focus({ preventScroll: true });
      }
      fertig(gut, v);
      dispatchEvent(new Event("resize")); // vielleicht ist noch ein zweiter Knopf dazugekommen
    };
    const knopf = `<button type="button" class="ma-weiter">${weiterText}</button>`;
    f.an(el, t, (gut, w) => {
      if (zu) return;
      if (gut == null) return sag(w ? `<p class="ma-hinweis">${fest(w)}</p>` : "");
      if (gut) {
        return schluss(true, sprich("alba", `<b>${aus(LOB)}</b> ${t.g || ""}`, knopf, "gut"));
      }
      v++;
      f.zeig(el, t, w);
      if (f.still && v < versuche) return sag("");
      if (v >= versuche) {
        return schluss(
          false,
          sprich(
            "deka-schreibt",
            `<b>${antworten(t) ? "Darum:" : "So geht es:"}</b> ${fest(t.l)}`,
            knopf,
            "loes",
          ),
        );
      }
      sag(
        sprich(
          aus(["deka", "ham-denkt"]),
          `<b>Noch nicht.</b> ${fest(f.tipp?.(el, w) ?? tippZu(t, w))}`,
          "",
          "tipp",
        ),
      );
    });
    dispatchEvent(new Event("resize"));
    const erstes = el.kaestchen?.[0] || el.querySelector("input"); // schriftlich geht es rechts los
    // Auf dem Tablet ginge sonst gleich die Tastatur auf
    if (erstes && matchMedia("(hover:hover)").matches && ort.closest(".folie:not([hidden])")) {
      erstes.focus({ preventScroll: true });
    }
  }

  const frageKurz = t => t.f + (t.links ? ` ${t.links} ? ${t.rechts}` : "");
  const antworten = t => t.w || (t.links ? t.z : null); // bei schrift und neben sind z die Zahlen
  const einmal = t => antworten(t)?.length == 2;
  // Zwei Aufgaben mit denselben Antworten in anderer Reihenfolge sind auch dieselbe
  const kennung = t =>
    frageKurz(t) +
    (t.b || "") +
    [...(t.w || [])].sort().join() +
    [t.z, t.m, t.d, t.kx, t.ky].join() +
    (t.brett ? JSON.stringify(t.brett.stuecke) : "") +
    (t.E ? JSON.stringify(t.E) : "");

  /* ---------- Übung mit drei Stufen ---------- */
  const KASTEN = `<div class="ma-training"><div class="ma-kopf"><div class="ma-stufen" role="group" aria-label="Stufe">${STUFEN.map((n, i) => `<button type="button" aria-pressed="false"><i>${"★".repeat(i + 1)}</i>${n}</button>`).join("")}</div><p class="ma-bojen" role="img"></p></div><div class="ma-aufgabe"></div></div>`;

  function uebe(el, s, gut) {
    const wurzel = el.querySelector(".ma-training");
    const id = s.was;
    const U = UEBUNGEN[id];
    const S = standVon(id);
    const ZIEL = zielVon(id);
    const ort = wurzel.querySelector(".ma-aufgabe");
    let stufe =
      s.stufe ??
      Math.max(
        0,
        [0, 1, 2].findIndex(i => S[i] < ZIEL),
      );
    let t = null;
    let pech = 0;
    let letzte = "";

    const kopf = () => {
      wurzel.querySelectorAll(".ma-stufen button").forEach((b, i) => {
        b.setAttribute("aria-pressed", i == stufe);
        b.classList.toggle("voll", S[i] >= ZIEL);
      });
      const b = wurzel.querySelector(".ma-bojen");
      b.innerHTML = bojen(Array(S[stufe]).fill("an"), ZIEL);
      b.setAttribute("aria-label", `${S[stufe]} von ${ZIEL} richtig`);
    };

    const geschafft = () => {
      const noch = stufe < 2;
      ort.innerHTML = `<div class="ma-stufe-voll"><img src="${figur(aus(["alba-jubelt", "deka-jubelt", "ham-jubelt"]))}" alt=""><div><p class="gross-text"><b>${ZIEL == 3 ? "Drei" : "Fünf"} richtige! Stufe ${"★".repeat(stufe + 1)} ist geschafft.</b></p><p>${noch ? `Traust du dich an ${"★".repeat(stufe + 2)}? Oder geh mit dem Pfeil zur nächsten Seite.` : "Mehr geht hier nicht. Der Pfeil bringt dich zur nächsten Seite."}</p><p class="knoepfe">${noch ? `<button type="button" class="ma-weiter" data-h>Weiter mit ${"★".repeat(stufe + 2)}</button>` : ""}<button type="button" class="hell" data-m>Noch mehr üben</button></p></div></div>`;
      ort.querySelector("[data-h]")?.addEventListener("click", () => waehle(stufe + 1));
      ort.querySelector("[data-m]").onclick = naechste;
      ort.querySelector("button").focus({ preventScroll: true });
      dispatchEvent(new Event("resize"));
    };

    function naechste() {
      // Nicht zweimal dieselbe Aufgabe hintereinander
      t = MZ.bis(U.stufen[stufe], x => kennung(x) != letzte);
      letzte = kennung(t);
      stelle(ort, t, {
        versuche: t.versuche || (einmal(t) ? 1 : 2), // bei zwei Antworten wäre die zweite geschenkt
        weiter: () => (S[stufe] >= ZIEL && ort.dataset.voll ? geschafft() : naechste()),
        fertig(ok) {
          delete ort.dataset.voll;
          if (ok) {
            pech = 0;
            if (S[stufe] < ZIEL) {
              S[stufe]++;
              if (S[stufe] == ZIEL) {
                ort.dataset.voll = 1;
                ort.querySelector(".ma-weiter").textContent = "Stufe geschafft!";
                gut();
              }
              kopf();
              dispatchEvent(new Event("uebung"));
            }
          } else if (++pech >= 2) {
            pech = 0;
            ort
              .querySelector(".ma-weiter")
              .insertAdjacentHTML(
                "afterend",
                stufe
                  ? `<button type="button" class="hell" data-l>Lieber ${"★".repeat(stufe)} üben</button>`
                  : s.heft
                    ? `<a class="laden hell" href="${s.heft}">Zum Hefteintrag</a>`
                    : "",
              );
            ort.querySelector("[data-l]")?.addEventListener("click", () => waehle(stufe - 1));
          }
        },
      });
    }

    function waehle(i) {
      stufe = i;
      letzte = "";
      pech = 0;
      kopf();
      naechste();
      wurzel.closest(".folie")?.querySelector(".hilfe")?.zurueck?.();
    }

    wurzel.querySelectorAll(".ma-stufen button").forEach((b, i) => (b.onclick = () => waehle(i)));
    wurzel.aufgabe = () => t; // für die Tests
    wurzel.tipp = () => feld(t).hilfe?.(ort.querySelector(".ma-antwort")) ?? t.h;
    // Ein anderes Beispiel dieser Stufe mit Zeichnung und Lösung, schmal genug für die Spalte links
    wurzel.beispiel = () =>
      STRAHL.klein(() => {
        const x = MZ.bis(U.stufen[stufe], x => x.l && kennung(x) != letzte);
        if (feld(x).muster) return `<b>Beispiel:</b> ${feld(x).muster(x)}`;
        const bild = x.b || (x.s ? STRAHL.bild({ ...x.s, marken: [[x.a, "hier"]] }) : "");
        return `<b>Beispiel:</b> ${fest(frageKurz(x), 20)}${bild ? `<div class="ma-bild">${bild}</div>` : "<br>"}${Array.isArray(x.d) ? x.a.map(de).join(" &lt; ") + "<br>" : ""}${fest(x.l)}`;
      });
    // Erst beim Öffnen eine Aufgabe ziehen, dann passt die Größe
    kopf();
    naechste();
    if (S.some(n => n >= ZIEL)) gut();
  }

  /* ---------- Warm werden: fünf schnelle Aufgaben, ein Versuch ---------- */
  function warm(el, s, gut) {
    const wurzel = el.querySelector(".ma-training");
    const ort = wurzel.querySelector(".ma-aufgabe");
    const ziehe = ([id, stufe]) => (stufe == null ? ZUFALL.AUFGABEN[id][2]() : UEBUNGEN[id].stufen[stufe]());
    let L;
    let R;
    let t;
    const zeig = () => {
      wurzel.querySelector(".ma-bojen").innerHTML = bojen(R, L.length);
    };
    const naechste = () => {
      zeig();
      if (R.length == L.length) {
        const n = R.filter(r => r == "an").length;
        gut();
        ort.innerHTML = `<div class="ma-stufe-voll"><img src="${figur(n > 3 ? "alba-jubelt" : n > 1 ? "deka" : "ham-ups")}" alt=""><div><p class="gross-text"><b>${n} von ${L.length} richtig.</b></p><p>${n == L.length ? "Alles aufgewärmt, es kann losgehen!" : n > 2 ? "Gut aufgewärmt. Weiter geht es mit dem Pfeil." : "Macht nichts, dafür ist Aufwärmen da. Noch eine Runde?"}</p><p class="knoepfe"><button type="button" class="hell">Noch eine Runde</button></p></div></div>`;
        ort.querySelector("button").onclick = start;
        return dispatchEvent(new Event("resize"));
      }
      t = ziehe(L[R.length]);
      stelle(ort, t, {
        versuche: 1,
        weiter: naechste,
        weiterText: R.length == L.length - 1 ? "Ergebnis ansehen" : "Nächste Aufgabe",
        fertig(ok) {
          R.push(ok ? "an" : "aus");
          zeig();
        },
      });
    };
    const start = () => {
      R = [];
      L = misch(s.aus).slice(0, 5);
      while (L.length < 5) L.push(aus(s.aus));
      naechste();
    };
    wurzel.aufgabe = () => t;
    wurzel.tipp = () => t.h || t.l;
    wurzel.beispiel = () => t.l;
    start();
  }

  const TIPPS = [
    e => fest(e.querySelector(".ma-training").tipp()),
    e => e.querySelector(".ma-training").beispiel(),
  ];

  STUNDE.neu("training", {
    name: "Übe",
    pruefbar: true,
    folie: "aufgaben",
    html: () => KASTEN,
    aktiv: (el, s, h, gut) => uebe(el, s, gut),
    tipps: () => TIPPS,
  });

  STUNDE.neu("warm", {
    name: "Warm werden",
    pruefbar: true,
    folie: "aufgaben",
    html: () =>
      `<div class="ma-training schnell"><div class="ma-kopf"><p class="ma-bojen" role="img" aria-label="Ergebnisse"></p></div><div class="ma-aufgabe"></div></div>`,
    aktiv: (el, s, h, gut) => warm(el, s, gut),
    tipps: () => [TIPPS[0]],
  });

  return { neu, UEBUNGEN, FELDER, stand, standVon, zielVon, sterne, KASTEN, TIPPS, stelle, uebe, bojen };
})();

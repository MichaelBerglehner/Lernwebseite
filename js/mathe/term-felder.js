/* Antwortfelder für Terme, mit eigenen Tasten für x, Hochzahlen und Rechenzeichen. Sie melden sich in training.js an.

   term     ein Term in einer Zeile
     a        Lösung, zum Beispiel "4x² + 12x + 9". Die Reihenfolge der Glieder ist egal.
     form     was als fertig gilt: ohne Angabe alles zusammengefasst, "produkt" so weit wie möglich zerlegt, "egal" jeder
              Term mit demselben Wert
     v        Variablen auf den Tasten, sonst die aus der Lösung
     x        typische Fehler: [["4x² + 9", "Tipp"], ...]. Verglichen wird der Wert, nicht die Schreibweise.
   zeilen   Zeile für Zeile umformen wie im Heft. Jede Zeile wird sofort geprüft, so viele Zwischenschritte wie man will.
     s        Term, mit dem es losgeht. a, form, v und x wie bei term
     links    steht vor der ersten Zeile, zum Beispiel "T(x)"
   luecken  Kästchen in einem Term: m ist der Text, Lücken stehen in doppelten Klammern: "(x + [[5]])² = x² + [[10]]x + [[25]]"
   Ein Term zählt nicht als Fehler, wenn er stimmt und nur noch nicht fertig ist. Dann steht da, was noch fehlt. */
const TERMFELD = (() => {
  const { FELDER } = TRAINING;
  const KNOPF = '<button type="submit">Prüfen</button>';
  const WEG =
    '<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M11 3H29V21H11L3 12ZM16 8L24 16M24 8L16 16"/></svg>';
  const PFEIL = d =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 5L8 12L15 19" : "M9 5L16 12L9 19"}"/></svg>`;
  const NAMEN = {
    "²": "hoch 2",
    "+": "plus",
    "−": "minus",
    "·": "mal",
    ":": "geteilt durch",
    "(": "Klammer auf",
    ")": "Klammer zu",
    ",": "Komma",
    "=": "gleich",
  };

  // Variablen aus einem Term, alphabetisch. Wörter und HTML zählen nicht mit
  const variablen = s =>
    [
      ...new Set(
        String(s)
          .replace(/<[^>]*>|[A-Za-zÄÖÜäöüß]{3,}/g, "")
          .match(/[a-z]/g) || [],
      ),
    ].sort();

  /* ---------- Schreibweise: Leerzeichen um Rechenzeichen, 2 statt ^2 ---------- */
  function schoen(s) {
    const t = TERM.normal(s.replace(/\^(\d)/g, (_, n) => TERM.hoch(n)));
    let r = "";
    [...t].forEach((c, i) => {
      const davor = t[i - 1];
      if ("·:=".includes(c)) r = r.replace(/ $/, "") + ` ${c} `;
      else if ("+−".includes(c) && davor && !"(+−·:=".includes(davor)) r += ` ${c} `;
      else r += c;
    });
    return r;
  }
  // Nach jeder Änderung neu schreiben, der Cursor bleibt hinter demselben Zeichen
  function ordne(i) {
    const vor = i.value.slice(0, i.selectionStart).replace(/\s/g, "");
    const neu = schoen(i.value);
    const weg = vor.length - schoen(vor).replace(/\s/g, "").length; // aus ^2 wird ein einziges Zeichen
    let n = vor.length - weg;
    let p = 0;
    while (p < neu.length && n > 0) if (neu[p++] != " ") n--;
    while (neu[p] == " ") p++;
    i.value = neu;
    i.setSelectionRange(p, p);
    i.merke = p;
  }

  /* ---------- Tasten ---------- */
  const taste = (z, text = z, name = NAMEN[z] || z, klasse = "") =>
    `<button type="button" data-z="${z}" aria-label="${name}"${klasse && ` class="${klasse}"`}>${text}</button>`;
  // V: Variablen, gl: mit Gleichheitszeichen, nur: nur Zahlen, also Ziffern, Komma und Minus
  function tasten(V, gl, nur) {
    const Z = ["7", "8", "9", "0", "4", "5", "6", ",", "1", "2", "3"].map(z => taste(z));
    const GEHE = [-1, 1].map(
      d =>
        `<button type="button" data-gehe="${d}" aria-label="Cursor nach ${d < 0 ? "links" : "rechts"}">${PFEIL(d)}</button>`,
    );
    const zahlen = `<div class="mt-zahlen">${Z.join("")}<button type="button" data-weg aria-label="Letztes Zeichen löschen">${WEG}</button></div>`;
    if (nur)
      return `<div class="mt-tasten mt-nur" style="--m:-1" role="group" aria-label="Tasten">${zahlen}<div class="mt-ops">${taste("−")}${GEHE.join("")}</div></div>`;
    const M = [
      ...V.map(v => taste(v, v, v, "mt-v")),
      taste("²", "<span><i></i><sup>2</sup></span>", "hoch 2", "mt-v"),
      '<button type="button" data-hoch aria-pressed="false" aria-label="andere Hochzahl, danach die Ziffer" class="mt-v"><span><i></i><sup>n</sup></span></button>',
      taste("("),
      taste(")"),
      ...(gl ? [taste("=")] : []),
    ];
    const O = [taste("+"), taste("−"), taste("·"), taste(":")];
    return `<div class="mt-tasten" style="--m:${Math.ceil(M.length / 3)}" role="group" aria-label="Tasten">${zahlen}<div class="mt-mitte">${M.join("")}</div><div class="mt-ops">${O.join("")}${GEHE.join("")}</div></div>`;
  }
  const ein = name =>
    `<input type="text" class="mt-ein" inputmode="none" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${name}">`;

  // Verbindet die Tasten mit dem Feld, das gerade dran ist
  function verbinde(el, feld) {
    const hoch = el.querySelector("[data-hoch]");
    const hochAn = an => hoch?.setAttribute("aria-pressed", an);
    const istHoch = () => hoch?.getAttribute("aria-pressed") == "true";
    const schreib = z => {
      const i = feld();
      if (!i || i.disabled) return;
      const [a, b] =
        document.activeElement == i ? [i.selectionStart, i.selectionEnd] : [i.merke ?? 1e3, i.merke ?? 1e3];
      const v = i.value;
      const von = Math.min(a, v.length);
      const bis = Math.min(b, v.length);
      i.value = v.slice(0, von) + z + v.slice(bis);
      i.setSelectionRange(von + z.length, von + z.length);
      ordne(i);
      i.dispatchEvent(new Event("geschrieben"));
    };
    const loesche = () => {
      const i = feld();
      if (!i || i.disabled) return;
      let a = document.activeElement == i ? i.selectionStart : (i.merke ?? i.value.length);
      let b = document.activeElement == i ? i.selectionEnd : a;
      if (a == b) while (a > 0 && /\s/.test(i.value[--a]));
      i.value = i.value.slice(0, a) + i.value.slice(b);
      i.setSelectionRange(a, a);
      ordne(i);
      i.dispatchEvent(new Event("geschrieben"));
    };
    const gehe = d => {
      const i = feld();
      if (!i) return;
      let p = document.activeElement == i ? i.selectionStart : (i.merke ?? i.value.length);
      do p += d;
      while (i.value[d > 0 ? p - 1 : p] == " ");
      p = Math.max(0, Math.min(i.value.length, p));
      i.focus({ preventScroll: true });
      i.setSelectionRange(p, p);
      i.merke = p;
    };
    const K = el.querySelector(".mt-tasten");
    // Das Feld behält den Cursor, auch wenn man auf eine Taste tippt
    K.addEventListener("pointerdown", e => e.target.closest("button") && e.preventDefault());
    K.querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        if (b.dataset.z) {
          const z = b.dataset.z;
          schreib(istHoch() && /\d/.test(z) ? TERM.hoch(z) : z);
          hochAn(false);
        } else if (b.dataset.gehe) gehe(+b.dataset.gehe);
        else if ("hoch" in b.dataset) hochAn(!istHoch());
        else loesche();
      };
    });
  }
  function fuehre(i) {
    i.oninput = () => {
      i.classList.remove("nein");
      ordne(i);
      i.dispatchEvent(new Event("geschrieben"));
    };
    ["keyup", "click", "blur"].forEach(w => i.addEventListener(w, () => (i.merke = i.selectionStart)));
    i.addEventListener("keydown", e => {
      if (e.key.startsWith("Arrow") || e.key == "Home" || e.key == "End") e.stopPropagation(); // sonst blättert die Seite
    });
  }

  /* ---------- Prüfen ---------- */
  // Zurück kommt [richtig?, Hinweis]. null: stimmt, ist aber noch nicht fertig, oder lässt sich nicht lesen
  function pruefe(text, t) {
    let a;
    try {
      a = TERM.lies(text);
      TERM.poly(a);
    } catch (e) {
      if (!e.m) throw e;
      return [null, e.m, "lesen"];
    }
    if (!TERM.gleich(a, t.a)) return [false, ""];
    const m = t.form == "egal" ? null : t.form == "produkt" ? TERM.zerlegt(a, t.a) : TERM.fertig(a);
    return m ? [null, m, "weiter"] : [true, ""];
  }
  // Typischer Fehler, sonst das Glied, das nicht stimmt
  function grund(text, t) {
    for (const [f, m] of t.x || []) {
      if (typeof f == "function" ? f(text) : TERM.gleich(f, text))
        return typeof m == "function" ? m(text) : m;
    }
    return t.form == "produkt" ? "" : TERM.tipp(t.a, text);
  }

  // Die Lösung: so geschrieben wie in der Aufgabe, außer sie lässt sich noch vereinfachen
  const fertigA = t => (t.form || TERM.fertig(t.a) === null ? t.a : TERM.einfach(t.a));
  const zeigA = t => TERM.zeig(fertigA(t));

  FELDER.term = {
    html: t =>
      `<form class="ma-form mt-form"><div class="mt-zeile">${t.links ? `<span class="mt-links">${TERM.html(t.links)}</span>` : ""}${ein("Dein Term")}${t.e ? `<span class="einheit">${t.e}</span>` : ""}${KNOPF}</div>${tasten(t.v || variablen(t.a + " " + (t.f || "")))}</form>`,
    an(el, t, pruef) {
      const i = el.querySelector(".mt-ein");
      fuehre(i);
      verbinde(el, () => i);
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        if (!i.value.trim()) return pruef(null, "Tippe zuerst deinen Term ein.");
        const [gut, m, was] = pruefe(i.value, t);
        if (gut == null) return pruef(null, was == "weiter" ? `<b>Das stimmt schon.</b> ${m}` : m);
        el.hinweis = gut ? "" : grund(i.value, t);
        pruef(gut, i.value);
      };
    },
    tipp: el => el.hinweis || undefined,
    zeig: el => el.querySelector(".mt-ein").classList.add("nein"),
    loese(el, t) {
      const i = el.querySelector(".mt-ein");
      const da = i.value.trim();
      // Eine richtige eigene Schreibweise bleibt stehen
      if (!da || i.classList.contains("nein") || pruefe(da, t)[0] !== true) i.value = schoen(fertigA(t));
      i.className = "mt-ein ja";
      el.querySelector(".mt-tasten").hidden = true;
    },
  };

  /* ---------- Zeile für Zeile ---------- */
  // Beispiel hinter dem Hilfe-Knopf: Frage und Lösungsweg, der Weg beginnt schon mit dem Term
  const muster = t => `${MZ.fest(t.f, 20)}<br>${MZ.fest(t.l)}`;
  FELDER.zeilen = {
    muster,
    html: t =>
      `<form class="ma-form mt-form"><ol class="mt-blatt"><li>${t.links ? `<span class="mt-links">${TERM.html(t.links)} =</span>` : ""}<span>${TERM.zeig(t.s)}</span></li></ol><div class="mt-zeile"><span class="mt-links">=</span>${ein("Nächste Zeile")}${KNOPF}</div>${tasten(t.v || variablen(t.s + " " + t.a))}</form>`,
    an(el, t, pruef) {
      const i = el.querySelector(".mt-ein");
      const blatt = el.querySelector(".mt-blatt");
      fuehre(i);
      verbinde(el, () => i);
      el.zeile = text =>
        blatt.insertAdjacentHTML(
          "beforeend",
          `<li class="ja"><span class="mt-links">=</span><span>${TERM.zeig(text)}</span></li>`,
        );
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const w = i.value.trim();
        if (!w) return pruef(null, "Schreib die nächste Zeile hinein. Zwischenschritte sind erlaubt.");
        const [gut, m, was] = pruefe(w, t);
        if (gut) {
          el.zeile(w);
          return pruef(true, w);
        }
        if (gut == null && was == "weiter") {
          el.zeile(w);
          i.value = "";
          i.merke = 0;
          return pruef(null, `<b>Die Zeile stimmt.</b> ${m}`);
        }
        if (gut == null) return pruef(null, m);
        el.hinweis = grund(w, t);
        pruef(false, w);
      };
    },
    tipp: el => el.hinweis || undefined,
    zeig: el => el.querySelector(".mt-ein").classList.add("nein"),
    loese(el, t) {
      const i = el.querySelector(".mt-ein");
      const letzte = [...el.querySelectorAll(".mt-blatt li")].pop();
      if (!letzte.classList.contains("ja") || i.classList.contains("nein") || !i.value.trim())
        el.querySelector(".mt-blatt").insertAdjacentHTML(
          "beforeend",
          `<li class="loes"><span class="mt-links">=</span><span>${zeigA(t)}</span></li>`,
        );
      el.querySelector(".mt-zeile").hidden = true;
      el.querySelector(".mt-tasten").hidden = true;
    },
  };

  /* ---------- Lücken in einem Term ---------- */
  const LUECKE = /\[\[(.+?)\]\]/g;
  FELDER.luecken = {
    // Mauer und Malkreuz sind für die Spalte links zu breit, da genügt der Lösungsweg
    muster: t =>
      /mt-(mauer|kreuz)/.test(t.m)
        ? muster(t)
        : `${MZ.fest(t.f, 20)}<br>${TERM.html(t.m.replace(LUECKE, '<b class="mt-da">$1</b>'))}${/mt-schritte/.test(t.m) ? "" : "<br>"}${MZ.fest(t.l)}`,
    html(t) {
      const L = [...t.m.matchAll(LUECKE)].map(m => m[1]);
      let n = 0;
      const text = TERM.html(
        t.m.replace(LUECKE, (_, a) => `\u0001${n++}\u0002${Math.max(2, TERM.normal(a).length)}\u0003`),
      ).replace(
        /\u0001(\d+)\u0002(\d+)\u0003/g,
        (_, i, b) =>
          `<input type="text" class="mt-ein mt-luecke" style="--n:${b}" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lücke ${+i + 1}">`,
      );
      return `<form class="ma-form mt-form"><div class="mt-zeile mt-text">${text}</div>${KNOPF}${tasten(t.v || variablen(t.m))}</form>`.replace(
        "<form",
        `<form data-n="${L.length}"`,
      );
    },
    an(el, t, pruef) {
      const I = [...el.querySelectorAll(".mt-luecke")];
      const L = [...t.m.matchAll(LUECKE)].map(m => m[1]);
      let jetzt = I[0];
      I.forEach((i, n) => {
        fuehre(i);
        i.addEventListener("focus", () => {
          jetzt = i;
          I.forEach(x => x.classList.toggle("da", x == i));
        });
        i.addEventListener("keydown", e => {
          if (e.key == "Enter" && I[n + 1] && i.value.trim() && !I[n + 1].value.trim()) {
            e.preventDefault();
            I[n + 1].focus({ preventScroll: true });
          }
        });
      });
      I[0].classList.add("da");
      verbinde(el, () => jetzt);
      el.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const leer = I.find(i => !i.value.trim());
        if (leer) {
          leer.focus({ preventScroll: true });
          return pruef(null, "Fülle alle Lücken aus.");
        }
        const W = [];
        for (const [n, i] of I.entries()) {
          const [gut, m, was] = pruefe(i.value, { a: L[n] });
          if (gut == null && was == "lesen") {
            i.focus({ preventScroll: true });
            return pruef(null, m);
          }
          W.push(gut !== false);
        }
        // Manche Lücken darf man vertauschen oder anders füllen: t.gut prüft dann alle zusammen
        const alles = t.gut ? t.gut(I.map(i => i.value)) : W.every(Boolean);
        el.hinweis = alles ? "" : t.warum?.(I.map(i => i.value)) || "";
        el.ok = W;
        pruef(
          alles,
          I.map(i => i.value),
        );
      };
    },
    tipp: el => el.hinweis || undefined,
    zeig: el =>
      el.querySelectorAll(".mt-luecke").forEach((i, n) => {
        i.classList.toggle("nein", !el.ok[n]);
        i.classList.toggle("ja", el.ok[n]);
      }),
    loese(el, t) {
      const L = [...t.m.matchAll(LUECKE)].map(m => m[1]);
      el.querySelectorAll(".mt-luecke").forEach((i, n) => {
        if (!t.gut || !i.value.trim() || el.ok?.some(x => !x)) i.value = schoen(L[n]);
        i.className = "mt-ein mt-luecke ja";
      });
      el.querySelector(".mt-tasten").hidden = true;
    },
  };

  return { schoen, tasten, ein, verbinde, fuehre, pruefe, variablen };
})();

/* Python-Werkstatt, Teil 7: der Editor mit Zeilennummern, Farben, Haltepunkten und Tasten fürs Tablet.

   const E = SCHREIBEN(Element, { aenderung(Text), halt(Zeilen), zeile(Nummer), starte() })
     E.text                      der Programmtext
     E.setz(Text, { frisch })    neuer Text. frisch: Rückgängig fängt von vorn an
     E.sperre(ja)                nur lesen
     E.marke(Zeile, art, von, bis)   art: "jetzt" (gerade dran), "fehler", "hinweis". Ohne Zeile: diese Marken löschen
     E.halte                     Set mit den Haltepunkten
     E.fuegEin(Text)             an der Schreibstelle einfügen, mehrere Zeilen bekommen die passende Einrückung
     E.zurueck(), E.vor(), E.kann(), E.fokus(), E.zuZeile(n) */
const SCHREIBEN = (() => {
  const EIN = "    ";
  const PAAR = { "(": ")", "[": "]", "{": "}" };
  const ZU = { ")": "(", "]": "[", "}": "{" };
  // Schrift erst messen, wenn sie da ist
  const TASTEN = [
    ["ein", "⇥", "Einrücken"],
    ["aus", "⇤", "Ausrücken"],
    ...'( ) " : = _ [ ] < > + - * / % # { } , .'.split(" ").map(t => [t, t, t]),
  ];

  return function neu(el, o = {}) {
    el.classList.add("pye");
    el.innerHTML = `<div class="pye-rolle"><div class="pye-nummern"></div><div class="pye-flaeche"><div class="pye-farben" aria-hidden="true"></div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${o.name || "Dein Programm"}"></textarea><i class="pye-paar" hidden></i><i class="pye-paar" hidden></i><i class="pye-mass"></i></div></div><div class="pye-tasten" role="toolbar" aria-label="Zeichen">${TASTEN.map(([w, t, n]) => `<button type="button" tabindex="-1" data-t="${w.replace(/"/g, "&quot;")}" aria-label="${n.replace(/"/g, "&quot;")}">${t}</button>`).join("")}</div>`;
    const q = x => el.querySelector(x);
    const rolle = q(".pye-rolle");
    const T = q("textarea");
    const farben = q(".pye-farben");
    const nummern = q(".pye-nummern");
    const klammern = el.querySelectorAll(".pye-paar");
    const halte = new Set();
    const marken = { jetzt: null, fehler: null, hinweis: [] };
    let alt = "";

    /* ---------- Rückgängig ---------- */
    let weg = [];
    let hin = [];
    let zuletzt = 0;
    const stand = () => ({ t: alt, a: T.selectionStart, b: T.selectionEnd });
    function sichere(neu) {
      const jetzt = performance.now();
      // Zeichen, die schnell hintereinander kommen, werden zusammen rückgängig gemacht
      if (jetzt - zuletzt > 700 || Math.abs(neu.length - alt.length) > 1 || !weg.length) weg.push(stand());
      if (weg.length > 200) weg.shift();
      zuletzt = jetzt;
      hin = [];
    }
    function hole(von, nach) {
      if (!von.length || T.readOnly) return;
      nach.push(stand());
      const s = von.pop();
      T.value = alt = s.t;
      T.setSelectionRange(s.a, s.b);
      zuletzt = 0;
      male();
      o.aenderung?.(alt);
    }

    /* ---------- Zeichnen ---------- */
    function male() {
      const Z = PYFARBEN(T.value);
      const F = marken.fehler;
      farben.innerHTML = Z.map((z, i) => {
        const n = i + 1;
        const k = [
          marken.jetzt == n && "z-jetzt",
          F && n >= F.z && n <= (F.z2 || F.z) && "z-fehler",
          marken.hinweis.includes(n) && "z-hinweis",
        ].filter(Boolean);
        const wo =
          F?.z == n && F.e > F.s && !(F.z2 > F.z) ? `<u style="left:${F.s}ch;width:${F.e - F.s}ch"></u>` : "";
        return `<div${k.length ? ` class="${k.join(" ")}"` : ""}>${z || " "}${wo}</div>`;
      }).join("");
      if (nummern.childElementCount != Z.length) {
        nummern.innerHTML = Z.map(
          (z, i) =>
            `<button type="button" tabindex="-1" data-n="${i + 1}" title="Haltepunkt">${i + 1}</button>`,
        ).join("");
        el.style.setProperty("--stellen", String(Z.length).length);
      }
      [...nummern.children].forEach((b, i) => {
        const n = i + 1;
        b.className = [
          halte.has(n) && "z-halt",
          marken.jetzt == n && "z-jetzt",
          F?.z == n && "z-fehler",
          marken.hinweis.includes(n) && "z-hinweis",
        ]
          .filter(Boolean)
          .join(" ");
        b.setAttribute("aria-label", `Zeile ${n}${halte.has(n) ? ", Haltepunkt" : ""}`);
      });
      const breit = Math.max(20, ...T.value.split("\n").map(z => [...z].length)) + 3;
      T.style.width = farben.style.width = `max(100%, ${breit}ch)`;
      T.style.height = `calc(${Z.length} * var(--lh) + 24px)`;
      paare();
    }

    // Steht die Schreibstelle neben einer Klammer, leuchten beide Partner
    function paare() {
      klammern.forEach(k => (k.hidden = true));
      if (document.activeElement != T || T.selectionStart != T.selectionEnd || T.readOnly) return;
      const t = T.value;
      let p = T.selectionStart;
      if (!PAAR[t[p]] && !ZU[t[p]]) p--;
      const c = t[p];
      if (!PAAR[c] && !ZU[c]) return;
      const ohne = t.replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|#[^\n]*/g, m => " ".repeat(m.length));
      if (ohne[p] != c) return;
      const vor = PAAR[c] ? 1 : -1;
      let tief = 0;
      let i = p;
      for (; i >= 0 && i < ohne.length; i += vor) {
        if (PAAR[ohne[i]]) tief += vor;
        if (ZU[ohne[i]]) tief -= vor;
        if (!tief) break;
      }
      if (i < 0 || i >= ohne.length) return;
      [p, i].forEach((x, j) => {
        const z = t.slice(0, x).split("\n");
        const k = klammern[j];
        k.hidden = false;
        k.style.left = `${[...z.at(-1)].length}ch`;
        k.style.top = `calc(${z.length - 1} * var(--lh))`;
      });
    }

    const lh = () => parseFloat(getComputedStyle(T).lineHeight) || 24;
    // Die Schreibstelle muss zu sehen sein. Das Textfeld ist so groß wie der Text, gerollt wird der Rahmen darum
    function zeigStelle() {
      const z = T.value.slice(0, T.selectionEnd).split("\n");
      const h = lh();
      const y = (z.length - 1) * h;
      const x = z.at(-1).length * (q(".pye-mass").offsetWidth / 10 || 9);
      const rand = nummern.offsetWidth;
      if (y < rolle.scrollTop) rolle.scrollTop = y;
      if (y + h + 24 > rolle.scrollTop + rolle.clientHeight)
        rolle.scrollTop = y + h + 24 - rolle.clientHeight;
      if (x + rand + 30 > rolle.scrollLeft + rolle.clientWidth)
        rolle.scrollLeft = x + rand + 60 - rolle.clientWidth;
      else if (x < rolle.scrollLeft) rolle.scrollLeft = Math.max(0, x - 20);
    }

    /* ---------- Tippen ---------- */
    function geaendert() {
      if (T.value == alt) return;
      const neu = T.value;
      // Verschiebt sich etwas, wandern die Haltepunkte mit
      const [A, B] = [alt.split("\n"), neu.split("\n")];
      if (A.length != B.length && halte.size) {
        let i = 0;
        while (i < A.length && i < B.length && A[i] == B[i]) i++;
        const d = B.length - A.length;
        const H = [...halte];
        halte.clear();
        H.forEach(n => {
          const m = n > i + 1 || (n == i + 1 && d > 0 && A[i] == B[i + d]) ? n + d : n;
          if (m > 0 && m <= B.length) halte.add(m);
        });
        o.halt?.(halte);
      }
      sichere(neu);
      alt = neu;
      marken.fehler = marken.jetzt = null;
      marken.hinweis = [];
      male();
      zeigStelle();
      o.aenderung?.(neu);
    }
    const setz = (t, a = T.selectionStart, b = T.selectionEnd, wo = "end") => {
      T.setRangeText(t, a, b, wo);
      geaendert();
    };

    T.addEventListener("beforeinput", e => {
      if (e.inputType == "historyUndo") {
        e.preventDefault();
        hole(weg, hin);
      }
      if (e.inputType == "historyRedo") {
        e.preventDefault();
        hole(hin, weg);
      }
      // Tablets machen aus " gern „ oder “. Im Programm braucht es die geraden Zeichen
      if (e.inputType == "insertText" && /^[„“”‚‘’´`]$/.test(e.data || "")) {
        e.preventDefault();
        setz(/[„“”]/.test(e.data) ? '"' : "'");
      }
      if (e.inputType == "insertText" && e.data == "…") {
        e.preventDefault();
        setz("...");
      }
    });
    T.addEventListener("input", () => {
      const roh = T.value;
      const gut = roh
        .replace(/\u00a0/g, " ")
        .replace(/\t/g, EIN)
        .replace(/\r/g, "");
      if (gut != roh) {
        const p = T.selectionStart + gut.length - roh.length;
        T.value = gut;
        T.setSelectionRange(p, p);
      }
      geaendert();
    });
    T.addEventListener("paste", e => {
      const t = e.clipboardData?.getData("text/plain");
      if (!t || T.readOnly) return;
      e.preventDefault();
      setz(
        (/["']/.test(t) ? t : t.replace(/[„“”]/g, '"').replace(/[‚‘’]/g, "'"))
          .replace(/\r/g, "")
          .replace(/\t/g, EIN)
          .replace(/\u00a0/g, " "),
      );
    });

    const anfang = p => T.value.lastIndexOf("\n", p - 1) + 1;
    function ruecke(raus) {
      const [a, b] = [T.selectionStart, T.selectionEnd];
      const von = anfang(a);
      const bis = b > a && T.value[b - 1] == "\n" ? b - 1 : b;
      const t = T.value.slice(von, bis);
      if (!raus && a == b) return setz(" ".repeat(4 - ([...T.value.slice(von, a)].length % 4)));
      const Z = t.split("\n");
      const ende = T.value.indexOf("\n", bis);
      Z[Z.length - 1] += T.value.slice(bis, ende < 0 ? undefined : ende);
      const N = Z.map(z => (raus ? z.replace(/^ {1,4}/, "") : z ? EIN + z : z));
      const voll = N.join("\n");
      const d0 = N[0].length - Z[0].length;
      const d = voll.length - Z.join("\n").length;
      setz(voll, von, ende < 0 ? T.value.length : ende);
      T.setSelectionRange(Math.max(von, a + d0), Math.max(von, b + d));
      paare();
    }

    T.addEventListener("keydown", e => {
      const strg = e.ctrlKey || e.metaKey;
      const t = e.key.toLowerCase();
      if (strg && !e.altKey && t == "z") {
        e.preventDefault();
        return e.shiftKey ? hole(hin, weg) : hole(weg, hin);
      }
      if (strg && !e.altKey && t == "y") {
        e.preventDefault();
        return hole(hin, weg);
      }
      if (T.readOnly) return;
      if (e.key == "Tab" && !strg && !e.altKey) {
        e.preventDefault();
        return ruecke(e.shiftKey);
      }
      if (e.key == "Enter" && !strg && !e.isComposing) {
        e.preventDefault();
        const p = T.selectionStart;
        const z = T.value.slice(anfang(p), p);
        let ein = /^ */.exec(z)[0];
        if (/:\s*(#.*)?$/.test(z)) ein += EIN;
        else if (/^\s*(return\b|break\b|continue\b|pass\b)/.test(z)) ein = ein.slice(4);
        return setz("\n" + ein);
      }
      if (e.key == "Backspace" && T.selectionStart == T.selectionEnd && !strg && !e.altKey) {
        const p = T.selectionStart;
        const z = T.value.slice(anfang(p), p);
        if (z && !z.trim()) {
          e.preventDefault();
          return setz("", p - ((z.length - 1) % 4) - 1, p);
        }
      }
      if (e.key == "Escape") T.blur();
    });
    // Ein Klick in eine Lücke markiert sie ganz. Dann kann man sofort lostippen
    T.addEventListener("click", () => {
      if (T.selectionStart != T.selectionEnd || T.readOnly) return;
      const t = T.value;
      let [a, b] = [T.selectionStart, T.selectionStart];
      while (t[a - 1] == "_") a--;
      while (t[b] == "_") b++;
      if (b - a == 3) T.setSelectionRange(a, b);
    });
    ["keyup", "click", "focus", "blur"].forEach(n => T.addEventListener(n, paare));
    ["keyup", "click"].forEach(n =>
      T.addEventListener(n, () => o.zeile?.(T.value.slice(0, T.selectionStart).split("\n").length)),
    );
    // Unter dem Text ist noch Platz: Ein Klick dorthin setzt die Schreibstelle ans Ende
    rolle.addEventListener("pointerdown", e => {
      if (e.target != rolle && !e.target.classList.contains("pye-flaeche")) return;
      e.preventDefault();
      T.focus();
      T.setSelectionRange(T.value.length, T.value.length);
    });

    /* ---------- Haltepunkte und Tastenleiste ---------- */
    nummern.addEventListener("click", e => {
      const n = +e.target.closest("button")?.dataset.n;
      if (!n) return;
      if (halte.has(n)) halte.delete(n);
      else if (/^\s*(#.*)?$/.test(T.value.split("\n")[n - 1])) return;
      else halte.add(n);
      male();
      o.halt?.(halte);
    });
    q(".pye-tasten").addEventListener("pointerdown", e => {
      const b = e.target.closest("button");
      if (!b) return;
      e.preventDefault(); // Der Editor behält die Schreibstelle
      if (T.readOnly) return;
      if (document.activeElement != T) T.focus();
      if (b.dataset.t == "ein" || b.dataset.t == "aus") ruecke(b.dataset.t == "aus");
      else setz(b.dataset.t);
    });

    const E = {
      halte,
      feld: T,
      get text() {
        return T.value;
      },
      setz(t, { frisch = false } = {}) {
        t = String(t).replace(/\r/g, "").replace(/\t/g, EIN);
        if (!frisch && t != alt) weg.push(stand());
        hin = [];
        if (frisch) weg = [];
        zuletzt = 0;
        T.value = alt = t;
        T.setSelectionRange(0, 0);
        halte.clear();
        marken.fehler = marken.jetzt = null;
        marken.hinweis = [];
        rolle.scrollTop = rolle.scrollLeft = 0;
        male();
      },
      sperre(ja) {
        T.readOnly = ja;
        el.classList.toggle("fest", ja);
        paare();
      },
      marke(z, art, s, e, z2) {
        if (art == "hinweis") marken.hinweis = z ? [z].flat() : [];
        else marken[art] = z ? (art == "fehler" ? { z, s, e, z2 } : z) : null;
        male();
        if (z && art != "hinweis") E.zuZeile(z);
      },
      sauber() {
        marken.fehler = marken.jetzt = null;
        marken.hinweis = [];
        male();
      },
      zuZeile(n) {
        const h = lh();
        const y = (n - 1) * h;
        if (y < rolle.scrollTop + h) rolle.scrollTop = Math.max(0, y - h);
        else if (y + 2 * h > rolle.scrollTop + rolle.clientHeight)
          rolle.scrollTop = y + 2.5 * h - rolle.clientHeight;
      },
      fuegEin(t) {
        if (T.readOnly) return;
        T.focus();
        const p = T.selectionStart;
        const a = anfang(p);
        const ende = T.value.indexOf("\n", p);
        const zeile = T.value.slice(a, ende < 0 ? undefined : ende);
        const ein = /^ */.exec(T.value.slice(a, p))[0];
        const neu = t
          .replace(/\n+$/, "")
          .split("\n")
          .join("\n" + ein);
        // Steht in der Zeile schon etwas, kommt der Baustein darunter
        if (zeile.trim() && /\n|:$/.test(t.trim())) {
          const b = ende < 0 ? T.value.length : ende;
          const e2 = /^ */.exec(zeile)[0] + (/:\s*(#.*)?$/.test(zeile) ? EIN : "");
          const x =
            "\n" +
            e2 +
            t
              .replace(/\n+$/, "")
              .split("\n")
              .join("\n" + e2);
          setz(x, b, b);
          E.luecke(b);
        } else {
          setz(neu);
          E.luecke(p);
        }
      },
      // die nächste Lücke ab dieser Stelle markieren
      luecke(ab = 0) {
        const m = T.value.slice(ab).search(/___+/);
        if (m < 0) return false;
        const n = /^_+/.exec(T.value.slice(ab + m))[0].length;
        T.setSelectionRange(ab + m, ab + m + n);
        return true;
      },
      zurueck: () => hole(weg, hin),
      vor: () => hole(hin, weg),
      kann: () => [weg.length > 0, hin.length > 0],
      fokus: () => T.focus({ preventScroll: true }),
      male,
    };
    male();
    return E;
  };
})();

/* Tablet quer: Die Bildschirmtastatur verdeckt die untere Hälfte. Solange sie offen ist, rückt das Nötige in den freien
   Teil (Klasse tastatur, siehe python.css): links die Aufgabe, rechts das Programm mit der Zeichenleiste. */
{
  const sicht = window.visualViewport;
  const wurzel = document.documentElement;
  const richte = () => {
    const f = document.activeElement;
    const tippt =
      f?.matches("textarea, input:not([type=checkbox], [type=range])") && f.closest(".pyw, .pyp-bau");
    const verdeckt = wurzel.clientHeight - sicht.height * sicht.scale;
    const auf = !!tippt && verdeckt > 140 && matchMedia("(min-width: 900px) and (min-height: 520px)").matches;
    wurzel.classList.toggle("tastatur", auf);
    wurzel.classList.toggle("eingabe", auf && !!f.closest(".pyw-aus"));
    if (!auf) return;
    wurzel.style.setProperty("--frei", Math.round(sicht.height) + "px");
    wurzel.style.setProperty("--oben", Math.round(sicht.offsetTop) + "px");
    scrollTo(0, 0);
  };
  if (sicht) {
    ["resize", "scroll"].forEach(n => sicht.addEventListener(n, richte));
    ["focusin", "focusout"].forEach(n => document.addEventListener(n, () => setTimeout(richte, 50)));
  }
}

/* Datenwerkstatt, Teil 9: der Serienbrief. Links steht der Text mit Platzhaltern wie «Vorname», rechts der fertige Brief für jeden
   Datensatz. Dazu gibt es eine Wenn-Dann-Regel, wie sie auch Word kennt:
   «Wenn Flügel = Ja: Flieg vorbei! | Sonst: Nimm die Treppe.»

   In der Datenbank: briefe: [{ quelle: "TIERE" oder Name einer gespeicherten Abfrage, text: "Hallo «Vorname», …", kopf: "…" }]
   Zustand: { nr: 0, blatt: 0, regel: null oder { feld, op, wert, dann, sonst } } */
(() => {
  const D = DATEN;
  const { esc, zeig, gleichName } = D;
  const REGEL =
    /^wenn\s+(.+?)\s*(=|<>|≠|>=|<=|>|<)\s*(.*?)\s*:\s*([\s\S]*?)(?:\s*\|\s*sonst\s*:\s*([\s\S]*?))?\s*$/i;
  const VERGLEICHE = [
    ["=", "ist"],
    ["<>", "ist nicht"],
    [">", "ist größer als"],
    ["<", "ist kleiner als"],
  ];

  /* Zerlegt den Text in Stücke: einfacher Text, { feld }, { regel } oder { falsch: Satz } */
  D.briefTeile = (text, spalten) => {
    const nr = n => spalten.findIndex(s => gleichName(s.name, n));
    const T = [];
    let bis = 0;
    for (const m of text.matchAll(/«([^«»]*)»|<<([^<>]*)>>/g)) {
      if (m.index > bis) T.push(text.slice(bis, m.index));
      bis = m.index + m[0].length;
      const innen = (m[1] ?? m[2]).trim();
      const r = innen.match(REGEL);
      if (r) {
        const i = nr(r[1]);
        T.push(
          i < 0
            ? { falsch: `Die Spalte „${r[1]}“ gibt es nicht.`, roh: m[0] }
            : { regel: { i, op: r[2].replace("≠", "<>"), wert: r[3], dann: r[4], sonst: r[5] || "" } },
        );
      } else if (/^wenn\b/i.test(innen))
        T.push({
          falsch:
            "Diese Regel ist nicht vollständig. Am einfachsten baust du sie mit dem Knopf „Wenn-Dann-Regel“.",
          roh: m[0],
        });
      else {
        const i = nr(innen);
        const nah =
          i < 0 &&
          D.aehnlich(
            innen,
            spalten.map(s => s.name),
          );
        T.push(
          i < 0
            ? {
                falsch: `Die Spalte „${innen}“ gibt es nicht.${nah ? ` Meintest du „${nah}“?` : ""}`,
                roh: m[0],
              }
            : { feld: i },
        );
      }
    }
    if (bis < text.length) T.push(text.slice(bis));
    return T;
  };
  const gilt = (r, spalten, zeile) => {
    const s = spalten[r.i];
    const w = zeile[r.i];
    if (!r.wert) return r.op == "=" ? w === null : w !== null;
    let v;
    try {
      v = D.lies({ name: s.name, typ: s.typ }, r.wert);
    } catch {
      v = r.wert;
    }
    if (w === null) return r.op == "<>";
    const c = typeof w == "string" && typeof v == "string" ? D.vergleiche(w, v) : w < v ? -1 : w > v ? 1 : 0;
    return { "=": c == 0, "<>": c != 0, ">": c > 0, "<": c < 0, ">=": c >= 0, "<=": c <= 0 }[r.op];
  };
  // Der Brief für einen Datensatz. marke: eingesetzte Werte gelb hinterlegen
  D.briefText = (text, E, n, marke) => {
    const h = t => (marke ? `<mark>${esc(t)}</mark>` : esc(t));
    return D.briefTeile(text, E.spalten)
      .map(t => {
        if (typeof t == "string") return esc(t);
        if (t.falsch) return `<mark class="dw-falsch" title="${esc(t.falsch)}">${esc(t.roh)}</mark>`;
        if (t.regel) return h(gilt(t.regel, E.spalten, E.zeilen[n]) ? t.regel.dann : t.regel.sonst);
        return h(zeig(E.spalten[t.feld].typ, E.zeilen[n][t.feld]));
      })
      .join("");
  };
  const blatt = (B, E, n, marke) =>
    `<article class="dw-brief">${B.kopf ? `<header>${esc(B.kopf)}</header>` : ""}<div>${D.briefText(B.text, E, n, marke)}</div></article>`;

  D.TEILE.brief = {
    name: "Serienbrief",
    bild: '<rect x="3" y="6" width="18" height="13" rx="2" fill="none"/><path d="m4 8 8 6 8-6" fill="none"/>',
    neu: () => ({ nr: 0, blatt: 0, regel: null }),

    html(st, W) {
      let B = W.bank.briefe[st.nr];
      if (!B) W.bank.briefe[(st.nr = 0)] = B = { quelle: W.bank.tabellen[0]?.name || "", text: "", kopf: "" };
      let E;
      try {
        E = D.quelle(W.bank, B.quelle);
      } catch (f) {
        if (!(f instanceof D.Fehler)) throw f;
        return `<p class="dw-still">${f.satz}</p>`;
      }
      const n = E.zeilen.length;
      st.blatt = Math.max(0, Math.min(st.blatt || 0, n - 1));
      const falsch = D.briefTeile(B.text, E.spalten).find(t => t.falsch);
      const r = st.regel;
      const wahl = (L, jetzt, was, name) =>
        `<select data-k="w.${was}" data-w="${was}" aria-label="${name}">${L.map(([w, t]) => `<option value="${esc(w)}"${w == jetzt ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
      return `<div class="dw-kopf"><label>Empfänger aus <select data-k="quelle" data-quelle>${D.quellen(
        W.bank,
      )
        .map(
          ([w, t]) =>
            `<option value="${esc(w)}"${gleichName(w, B.quelle) ? " selected" : ""}>${esc(t)}</option>`,
        )
        .join(
          "",
        )}</select></label><span class="dw-luft"></span>${W.s.export || W.frei ? '<button type="button" data-aus="xlsx">Empfängerliste für Word</button>' : ""}<button type="button" data-druck${n ? "" : " disabled"}>Alle drucken</button></div>
      <div class="dw-briefwerk"><div class="dw-schreibseite">
        <div class="dw-chips"><span>Feld einsetzen:</span>${E.spalten.map(s => `<button type="button" tabindex="-1" data-feld="${esc(s.name)}">${esc(s.name)}</button>`).join("")}<button type="button" class="dw-plus" data-regel aria-expanded="${!!r}">Wenn-Dann-Regel</button></div>
        ${
          r
            ? `<form class="dw-regel" data-regelform><p><b>Wenn</b> ${wahl(
                E.spalten.map(s => [s.name, s.name]),
                r.feld,
                "feld",
                "Spalte",
              )} ${wahl(VERGLEICHE, r.op, "op", "Vergleich")} <input type="text" data-k="w.wert" data-w="wert" value="${esc(r.wert)}" aria-label="Wert" autocomplete="off"></p><p><label><b>dann</b><input type="text" data-k="w.dann" data-w="dann" value="${esc(r.dann)}" autocomplete="off"></label></p><p><label><b>sonst</b><input type="text" data-k="w.sonst" data-w="sonst" value="${esc(r.sonst)}" autocomplete="off"></label></p><p><button>Einsetzen</button> <button type="button" data-doch>Abbrechen</button></p></form>`
            : ""
        }
        <textarea data-k="text" aria-label="Text des Briefes" placeholder="Hallo «Vorname», …">${esc(B.text)}</textarea>
        ${falsch ? `<p class="dw-hinweis">${esc(falsch.falsch)}</p>` : ""}
      </div><div class="dw-briefseite"><div class="dw-rolle dw-papierrolle" data-rollt="papier">${n ? blatt(B, E, st.blatt, true) : '<p class="dw-still">Es gibt noch keine Empfänger.</p>'}</div><p class="dw-fuss dw-nav"><button type="button" data-blatt="${st.blatt - 1}" aria-label="Brief davor"${st.blatt > 0 ? "" : " disabled"}>◀</button><span>${n ? `Brief ${st.blatt + 1} von ${n}` : "kein Brief"}</span><button type="button" data-blatt="${st.blatt + 1}" aria-label="Brief danach"${st.blatt < n - 1 ? "" : " disabled"}>▶</button></p></div></div>`;
    },

    an(raum, st, W) {
      const q = x => raum.querySelector(x);
      const B = () => W.bank.briefe[W.st.brief.nr];
      const T = q("textarea");
      if (!T) return;
      const E = D.quelle(W.bank, B().quelle);
      // Beim Schreiben nur das Blatt rechts neu zeichnen
      const neu = () => {
        B().text = T.value;
        if (E.zeilen.length) q(".dw-papierrolle").innerHTML = blatt(B(), E, W.st.brief.blatt, true);
        const falsch = D.briefTeile(T.value, E.spalten).find(t => t.falsch);
        let h = q(".dw-schreibseite > .dw-hinweis");
        if (!falsch) h?.remove();
        else {
          h =
            h ||
            q(".dw-schreibseite").appendChild(
              Object.assign(document.createElement("p"), { className: "dw-hinweis" }),
            );
          h.textContent = falsch.falsch;
        }
        W.pruefe();
        W.merke();
      };
      T.oninput = neu;
      T.onkeydown = e => e.stopPropagation();
      const rein = t => {
        const [a, b] = [W.st.brief.stelle ?? T.value.length, W.st.brief.stelle ?? T.value.length];
        T.setRangeText(t, Math.min(a, T.value.length), Math.min(b, T.value.length), "end");
        W.st.brief.stelle = T.selectionStart;
        T.focus();
        neu();
      };
      const merkStelle = () => (W.st.brief.stelle = T.selectionStart);
      T.onblur = T.onkeyup = T.onclick = merkStelle;
      raum.onpointerdown = e => {
        if (!e.target.closest("[data-feld]")) return;
        if (document.activeElement == T) merkStelle();
        e.preventDefault();
      };
      raum.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        const d = k.dataset;
        if (d.feld) return rein(`«${d.feld}»`);
        if (d.regel !== undefined)
          return W.oeffne(
            "brief",
            s =>
              (s.regel = s.regel
                ? null
                : { feld: E.spalten[0]?.name, op: "=", wert: "", dann: "", sonst: "" }),
          );
        if (d.doch !== undefined) return W.oeffne("brief", s => (s.regel = null));
        if (d.blatt) return W.oeffne("brief", s => (s.blatt = +d.blatt));
        if (d.druck !== undefined)
          return D.drucke(E.zeilen.map((_, n) => blatt(B(), E, n)).join(""), "Serienbrief");
        if (d.aus) {
          const a = W.bank.abfragen.find(x => gleichName(x.name, B().quelle));
          return D.gibAus(W, a ? a.sql : `SELECT * FROM [${B().quelle}]`, d.aus, "Empfaenger");
        }
      };
      q("[data-quelle]").onchange = e =>
        W.tu(() => {
          B().quelle = e.target.value;
          W.st.brief.blatt = 0;
        });
      const R = q("[data-regelform]");
      if (R) {
        R.oninput = R.onchange = e => {
          if (e.target.dataset.w) W.st.brief.regel[e.target.dataset.w] = e.target.value;
        };
        R.onsubmit = e => {
          e.preventDefault();
          const r = W.st.brief.regel;
          if (!r.dann.trim()) return W.melde("Schreib noch hinter „dann“, was im Brief stehen soll.", "nein");
          const sauber = t => t.trim().replace(/[«»|]/g, "");
          W.st.brief.regel = null;
          rein(
            `«Wenn ${r.feld} ${r.op} ${sauber(r.wert)}: ${sauber(r.dann)}${r.sonst.trim() ? " | Sonst: " + sauber(r.sonst) : ""}»`,
          );
          W.male();
        };
      }
    },
  };
})();

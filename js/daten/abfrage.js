/* Datenwerkstatt, Teil 6: Abfragen. Im Baukasten klickt man sie zusammen und sieht daneben, wie derselbe Satz in SQL heißt.
   In der Ansicht „SQL“ schreibt man selbst. Strg + Enter oder der grüne Knopf führt aus.

   Zustand: { sicht: "bau" oder "sql", bau: { tabelle, spalten, wo, ordnung, doppelt }, sql: "SELECT …",
              lief: { text, art, satz, hinweise }, fehler: { satz, tipp, a, e } }
   Im Schritt: bauteile: ["was", "wo", "ordnung", "doppelt"]   welche Zeilen der Baukasten zeigt, ohne Angabe die ersten drei */
(() => {
  const D = DATEN;
  const { esc, OPS } = D;
  const KNOEPFE = ["SELECT", "*", ",", "FROM", "WHERE", "=", "<", ">", "''", "AND", "OR", "ORDER BY"];

  /* ---------- SQL in Farben ---------- */
  const ART = { text: "t", offen: "t", tag: "t", doppelt: "t", zahl: "z", notiz: "n" };
  D.farben = (text, a, e) => {
    const [x, y] = a === undefined ? [-1, -1] : [a, Math.max(e ?? a + 1, a + 1)];
    let h = "";
    const S = D.stuecke(text);
    S.forEach((s, i) => {
      const danach = S.slice(i + 1).find(n => n.typ != "platz");
      const k = s.typ == "wort" ? (D.SQLWORTE.has(s.G) || danach?.w == "(" ? "w" : "") : ART[s.typ] || "";
      // Die Fehlerstelle kann mitten in einem Stück liegen
      const schnitte = [s.a, ...[x, y].filter(p => p > s.a && p < s.e), s.e];
      for (let j = 0; j < schnitte.length - 1; j++) {
        const t = esc(text.slice(schnitte[j], schnitte[j + 1]));
        const rot = schnitte[j] >= x && schnitte[j] < y;
        h += k || rot ? `<span class="${k}${rot ? " dw-falsch" : ""}">${t}</span>` : t;
      }
    });
    if (x >= text.length) h += '<span class="dw-falsch"> </span>';
    return h;
  };
  D.sqlBild = text => `<code class="dw-sqlbild">${D.farben(text)}</code>`;

  const leererBau = t => ({ tabelle: t || "", spalten: [], wo: [], ordnung: [], doppelt: false });
  const wahl = (L, jetzt, k, was, name) =>
    `<select data-k="${k}" data-b="${was}" aria-label="${name}">${L.map(([w, t]) => `<option value="${esc(w)}"${w == jetzt ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;

  /* ---------- Baukasten ---------- */
  const baukasten = (st, W) => {
    const B = st.bau;
    const t = W.bank.t(B.tabelle) || W.bank.tabellen[0];
    if (!t) return '<p class="dw-rat">Es gibt noch keine Tabelle.</p>';
    B.tabelle = t.name;
    const zeigt = new Set(
      W.s.bauteile || (W.frei ? ["was", "wo", "ordnung", "doppelt"] : ["was", "wo", "ordnung"]),
    );
    const felder = t.felder.map(f => [f.name, f.name]);
    const wo = B.wo.map((b, i) => {
      const f = t.felder[W.bank.feldNr(t, b.feld)] || t.felder[0];
      const o = OPS[b.op];
      const eingabe = (n, w) =>
        `<input type="text" data-k="wo${i}.${n}" data-b="wo.${i}.${n}" value="${esc(w || "")}" aria-label="Wert" autocomplete="off" spellcheck="false" list="${f.typ == "Text" && /^(ist|nicht)$/.test(b.op) ? "dw-l" + i : ""}"${D.istZahl(f.typ) ? ' inputmode="decimal"' : ""} placeholder="${{ Datum: "TT.MM.JJJJ", Uhrzeit: "00:00" }[f.typ] || ""}">`;
      const werte = [...new Set(t.zeilen.map(z => z[W.bank.feldNr(t, f.name)]))].filter(w => w !== null);
      return `<div class="dw-wo">${
        i
          ? wahl(
              [
                ["UND", "UND"],
                ["ODER", "ODER"],
              ],
              b.v || "UND",
              `wo${i}.v`,
              `wo.${i}.v`,
              "Verknüpfung",
            )
          : ""
      }${wahl(felder, f.name, `wo${i}.feld`, `wo.${i}.feld`, "Spalte")}${wahl(D.opsFuer(f.typ), b.op, `wo${i}.op`, `wo.${i}.op`, "Vergleich")}${o?.ohne ? "" : eingabe("wert", b.wert)}${o?.zwei ? `<span>und</span>${eingabe("wert2", b.wert2)}` : ""}<button type="button" class="dw-x" data-weg="wo.${i}" aria-label="Bedingung entfernen">×</button>${
        f.typ == "Text" && /^(ist|nicht)$/.test(b.op) && werte.length <= 60
          ? `<datalist id="dw-l${i}">${werte
              .sort(D.vergleiche)
              .map(w => `<option value="${esc(w)}">`)
              .join("")}</datalist>`
          : ""
      }</div>`;
    });
    const ordnung = B.ordnung.map(
      (o, i) =>
        `<div class="dw-wo">${i ? "<span>dann</span>" : ""}${wahl(felder, o.feld, `o${i}.feld`, `ordnung.${i}.feld`, "Sortieren nach")}${wahl(
          [
            ["", "aufsteigend"],
            ["ab", "absteigend"],
          ],
          o.ab ? "ab" : "",
          `o${i}.ab`,
          `ordnung.${i}.ab`,
          "Richtung",
        )}<button type="button" class="dw-x" data-weg="ordnung.${i}" aria-label="Sortierung entfernen">×</button></div>`,
    );
    const zeile = (frage, sql, inhalt) => `<div class="dw-bz"><b>${frage}</b><div>${inhalt}</div></div>`;
    return `<div class="dw-bau">
      ${zeile(
        "Woher?",
        "FROM",
        W.bank.tabellen.length > 1
          ? wahl(
              W.bank.tabellen.map(x => [x.name, x.name]),
              t.name,
              "b.tabelle",
              "tabelle",
              "Tabelle",
            )
          : `<span class="dw-tname">${esc(t.name)}</span>`,
      )}
      ${zeigt.has("was") ? zeile("Was?", "SELECT", `<div class="dw-chips"><button type="button" data-spalte="" aria-pressed="${!B.spalten.length}">alles</button>${t.felder.map(f => `<button type="button" data-spalte="${esc(f.name)}" aria-pressed="${B.spalten.some(n => D.gleichName(n, f.name))}">${esc(f.name)}</button>`).join("")}${zeigt.has("doppelt") ? `<label><input type="checkbox" data-k="b.doppelt" data-b="doppelt"${B.doppelt ? " checked" : ""}> ohne Doppelte</label>` : ""}</div>`) : ""}
      ${zeigt.has("wo") ? zeile("Welche?", "WHERE", wo.join("") + `<button type="button" class="dw-plus" data-plus="wo">+ Bedingung</button>`) : ""}
      ${zeigt.has("ordnung") ? zeile("Sortiert?", "ORDER BY", ordnung.join("") + (ordnung.length < 3 ? `<button type="button" class="dw-plus" data-plus="ordnung">+ Sortierung</button>` : "")) : ""}
    </div>`;
  };

  /* ---------- SQL-Fenster ---------- */
  // Knöpfe für alle Tabellen und für die Spalten der Tabellen, die im Text schon vorkommen
  const namen = (st, W) => {
    const T = W.bank.tabellen;
    const da = D.stuecke(st.sql).filter(s => s.typ == "wort" || s.typ == "name");
    const dran = T.length == 1 ? T : T.filter(t => da.some(s => D.gleichName(s.wert ?? s.w, t.name)));
    return [...new Set([...T.map(t => t.name), ...dran.flatMap(t => t.felder.map(f => f.name))])];
  };
  const wort = (w, k) =>
    `<button type="button" tabindex="-1"${k ? ` class="${k}"` : ""} data-wort="${esc(w)}">${esc(w)}</button>`;
  const fenster = (st, W) => {
    const f = st.fehler;
    return `<div class="dw-feder"><div class="dw-farben" aria-hidden="true">${D.farben(st.sql, f?.a, f?.e)}\n</div><textarea data-k="sql" aria-label="SQL-Befehl" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="1" placeholder="SELECT …">${esc(st.sql)}</textarea></div>
      <div class="dw-worte" role="toolbar" aria-label="Wörter einsetzen">${(W.s.befehle || KNOEPFE).map(w => wort(w, "w")).join("")}<span></span><div class="dw-namen">${namen(
        st,
        W,
      )
        .map(n => wort(n))
        .join("")}</div></div>`;
  };

  /* ---------- Ergebnis ---------- */
  const jetzt = (st, W) => {
    try {
      return st.sicht == "bau" ? D.nachSQL(st.bau, W.bank) : st.sql;
    } catch {
      return null;
    }
  };
  const eng = t => (t || "").replace(/\s+/g, " ").trim();
  const ergebnis = (st, W) => {
    if (st.fehler)
      return `<div class="dw-antwort-fehler" role="alert"><img src="${DATENSTAND.bild("kopf-debbie")}" alt="Debbie:"><p>${st.fehler.satz}${st.fehler.tipp && !W.s.pruefung ? `<small>${esc(st.fehler.tipp)}</small>` : ""}</p></div>`;
    if (!st.lief)
      return `<p class="dw-still">${W.s.still || "Hier erscheint Debbies Antwort, sobald du auf „Ausführen“ tippst."}</p>`;
    const hin = (W.s.pruefung ? [] : st.lief.hinweise || [])
      .map(h => `<p class="dw-hinweis">${h}</p>`)
      .join("");
    if (st.lief.art != "auswahl") return `<div class="dw-erledigt"><p><b>${st.lief.satz}</b></p>${hin}</div>`;
    let E;
    try {
      E = D.sql(W.bank.kopie(), st.lief.text);
    } catch (f) {
      // Die Tabelle wurde inzwischen umgebaut
      if (!(f instanceof D.Fehler)) throw f;
      return `<p class="dw-still">Die Datenbank hat sich geändert. Führe die Abfrage noch einmal aus.</p>`;
    }
    const n = E.zeilen.length;
    const alt = eng(jetzt(st, W)) != eng(st.lief.text);
    return `<div class="dw-ergebnis${alt ? " dw-alt" : ""}"><p class="dw-fuss"><b>${n == 1 ? "1 Treffer" : n + " Treffer"}</b>${alt ? "<span>Das war die vorige Abfrage.</span>" : ""}${W.s.export || W.frei ? '<span class="dw-luft"></span><button type="button" data-aus="csv">CSV-Datei</button><button type="button" data-aus="xlsx">Excel-Datei</button>' : ""}</p>${hin}${n ? `<div class="dw-rolle" data-rollt="ergebnis">${D.blatt(E.spalten, E.zeilen)}</div>` : '<p class="dw-still">Debbie hat alles durchgesehen. Kein Datensatz passt.</p>'}</div>`;
  };

  // Passt die Antwort nicht mehr ins Bild, rückt sie nach oben
  const zeigAntwort = W => {
    const raum = W.el.querySelector(".dw-raum");
    const a = raum.querySelector(".dw-antworten").getBoundingClientRect();
    const r = raum.getBoundingClientRect();
    if (raum.scrollHeight > raum.clientHeight + 4 && a.bottom > r.bottom)
      raum.scrollTop += Math.min(a.bottom - r.bottom + 10, a.top - r.top - 60);
  };

  /* Führt die Abfrage aus, die gerade dasteht. Gibt true zurück, wenn Debbie sie verstanden hat */
  D.fuehreAus = W => {
    const st = W.st.abfrage;
    const klappt = x => {
      if (!(x instanceof D.Fehler)) throw x;
      st.fehler = { satz: x.satz, tipp: x.tipp, a: st.sicht == "sql" ? x.a : undefined, e: x.e };
      W.male();
      zeigAntwort(W);
      W.merke();
      return false;
    };
    let text, P;
    try {
      text = st.sicht == "bau" ? D.nachSQL(st.bau, W.bank) : st.sql;
      if (!text.trim())
        throw new D.Fehler("Hier steht noch keine Frage. Abfragen fangen mit <code>SELECT</code> an.");
      P = D.plan(text);
      if (P.some(p => p.art != "SELECT") && W.fest.has("daten"))
        throw new D.Fehler("In dieser Aufgabe wird nur gelesen. Die Daten sind schreibgeschützt.");
      D.sql(W.bank.kopie(), text); // Probe, damit bei einem Fehler nichts halb geändert ist
    } catch (x) {
      return klappt(x);
    }
    st.fehler = null;
    if (P.every(p => p.art == "SELECT")) {
      const E = D.sql(W.bank.kopie(), text);
      st.lief = { text, art: "auswahl", hinweise: E.hinweise };
      W.male();
      zeigAntwort(W);
      W.pruefe();
      D.nachAbfrage(W);
      W.merke();
    } else
      W.tu(() => {
        const E = D.sql(W.bank, text);
        W.st.abfrage.lief = { text, art: E.art, satz: E.satz, hinweise: E.hinweise };
      });
    return true;
  };

  D.TEILE.abfrage = {
    name: "Abfrage",
    bild: '<circle cx="10" cy="10" r="6.5" fill="none"/><path d="m15 15 6 6" fill="none"/>',
    neu: W => ({
      sicht: W.fest.has("bau") ? "sql" : "bau",
      bau: leererBau(W.s.start?.abfrage?.bau?.tabelle || W.bank.tabellen[0]?.name),
      sql: "",
      lief: null,
      fehler: null,
    }),

    html(st, W) {
      st.bau = { ...leererBau(), ...st.bau };
      const beide = !W.fest.has("bau") && !W.fest.has("sql");
      if (W.fest.has("bau")) st.sicht = "sql";
      if (W.fest.has("sql")) st.sicht = "bau";
      const gibt = W.bank.abfragen;
      const merkt = W.s.speichern || W.frei;
      const kopf =
        beide || merkt
          ? `<div class="dw-kopf">${beide ? `<div class="dw-umschalter" role="group" aria-label="Ansicht"><button type="button" data-sicht="bau" aria-pressed="${st.sicht == "bau"}">Baukasten</button><button type="button" data-sicht="sql" aria-pressed="${st.sicht == "sql"}">SQL</button></div>` : ""}<span class="dw-luft"></span>${merkt ? `${gibt.length ? `<select data-k="alte" data-alte aria-label="Gespeicherte Abfrage öffnen"><option value="">Gespeicherte Abfragen …</option>${gibt.map((a, i) => `<option value="${i}">${esc(a.name)}</option>`).join("")}</select>` : ""}<button type="button" data-merke>Abfrage speichern</button>` : ""}</div>`
          : "";
      const sql = jetzt(st, W);
      return `${kopf}${st.nameOffen ? `<form class="dw-kopf dw-namen" data-namen><label>Name der Abfrage <input type="text" data-k="aname" maxlength="40" autocomplete="off" spellcheck="false" value="${esc(st.name || "")}"></label><button>Speichern</button><button type="button" data-doch>Abbrechen</button></form>` : ""}<div class="dw-frage-feld ${st.sicht}">${st.sicht == "bau" ? baukasten(st, W) : fenster(st, W)}
        <div class="dw-start">${st.sicht == "bau" ? `<pre class="dw-sql" aria-label="Dieselbe Abfrage in SQL">${sql ? D.farben(sql) : "…"}</pre>` : ""}<button type="button" class="dw-los" data-los>${W.svg('<path d="M7 4v16l13-8z"/>')}Ausführen</button></div></div>
        <div class="dw-antworten">${ergebnis(st, W)}</div>`;
    },

    an(raum, st, W) {
      const q = x => raum.querySelector(x);
      // Nur die Vorschau neu schreiben, damit der Cursor im Feld bleibt
      const frisch = () => {
        const p = q(".dw-sql");
        const sql = jetzt(st, W);
        if (p) p.innerHTML = sql ? D.farben(sql) : "…";
        const e = q(".dw-ergebnis");
        if (e && st.lief) e.classList.toggle("dw-alt", eng(sql) != eng(st.lief.text));
        W.merke();
      };
      const setz = (pfad, w) => {
        const P = pfad.split(".");
        const letzt = P.pop();
        P.reduce((o, k) => o[k], W.st.abfrage.bau)[letzt] = w;
      };
      const baue = f => {
        W.st.abfrage.fehler = null;
        W.tu(f);
      };

      raum.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        const d = k.dataset;
        if (d.los !== undefined) return D.fuehreAus(W);
        if (d.sicht) {
          if (d.sicht == st.sicht) return;
          if (d.sicht == "bau") {
            const bau = st.sql.trim() ? D.ausSQL(st.sql, W.bank) : st.bau;
            if (!bau)
              return W.melde(
                "Diese Abfrage passt nicht in den Baukasten. Er kann nur einfache Abfragen an eine Tabelle.",
                "",
              );
            return W.oeffne("abfrage", s => Object.assign(s, { sicht: "bau", bau, fehler: null }));
          }
          const sql = jetzt(st, W) ?? st.sql;
          return W.oeffne("abfrage", s => Object.assign(s, { sicht: "sql", sql, fehler: null }));
        }
        if (d.spalte !== undefined)
          return baue(() => {
            const B = W.st.abfrage.bau;
            if (!d.spalte) return void (B.spalten = []);
            const da = B.spalten.some(n => D.gleichName(n, d.spalte));
            B.spalten = da ? B.spalten.filter(n => !D.gleichName(n, d.spalte)) : [...B.spalten, d.spalte];
            B.spalten.sort((a, b) => W.bank.feldNr(B.tabelle, a) - W.bank.feldNr(B.tabelle, b));
          });
        if (d.plus)
          return baue(() => {
            const B = W.st.abfrage.bau;
            const f = W.bank.t(B.tabelle).felder;
            const frei = f.find(x => !x.schluessel) || f[0];
            if (d.plus == "wo")
              B.wo.push({ v: "UND", feld: frei.name, op: D.opsFuer(frei.typ)[0][0], wert: "" });
            else B.ordnung.push({ feld: frei.name, ab: false });
          });
        if (d.weg)
          return baue(() => {
            const [L, i] = d.weg.split(".");
            W.st.abfrage.bau[L].splice(+i, 1);
          });
        if (d.wort) return einsetzen(d.wort);
        if (d.merke !== undefined) return W.oeffne("abfrage", s => (s.nameOffen = true));
        if (d.doch !== undefined) return W.oeffne("abfrage", s => (s.nameOffen = false));
        if (d.aus) return D.gibAus(W, st.lief.text, d.aus);
      };
      raum.onchange = e => {
        const f = e.target.closest("[data-b]");
        if (f && f.matches("select, [type=checkbox]"))
          return baue(() => {
            const B = W.st.abfrage.bau;
            const pfad = f.dataset.b;
            const wert = f.type == "checkbox" ? f.checked : pfad.endsWith(".ab") ? f.value == "ab" : f.value;
            setz(pfad, wert);
            if (pfad == "tabelle") Object.assign(B, leererBau(wert));
            // Passt der Vergleich nicht zur neuen Spalte, kommt der erste passende
            const m = pfad.match(/^wo\.(\d+)\.feld$/);
            if (m) {
              const b = B.wo[+m[1]];
              const typ = W.bank.t(B.tabelle).felder[W.bank.feldNr(B.tabelle, b.feld)].typ;
              const geht = D.opsFuer(typ).map(x => x[0]);
              if (!geht.includes(b.op)) b.op = geht[0];
              Object.assign(b, { wert: "", wert2: "" });
            }
          });
        const a = e.target.closest("[data-alte]");
        if (a && a.value !== "") {
          const x = W.bank.abfragen[+a.value];
          const bau = D.ausSQL(x.sql, W.bank);
          W.oeffne("abfrage", s =>
            Object.assign(
              s,
              { name: x.name, sql: x.sql, fehler: null, sicht: bau && !W.fest.has("bau") ? "bau" : "sql" },
              bau && { bau },
            ),
          );
          D.fuehreAus(W);
        }
      };
      raum.oninput = e => {
        const f = e.target.closest("input[type=text][data-b]");
        if (!f) return;
        setz(f.dataset.b, f.value);
        frisch();
      };
      raum.onkeydown = e => {
        if (e.key == "Enter" && e.target.matches("input[data-b]")) {
          e.preventDefault();
          D.fuehreAus(W);
        }
      };
      const n = q("[data-namen]");
      if (n) {
        if (document.activeElement?.tagName != "INPUT") n.querySelector("input").focus();
        n.onsubmit = e => {
          e.preventDefault();
          const name = n.querySelector("input").value.trim();
          const sql = jetzt(st, W);
          if (!name) return W.melde("Die Abfrage braucht einen Namen, damit man sie wiederfindet.", "nein");
          if (!sql?.trim()) return W.melde("Diese Abfrage ist noch nicht fertig.", "nein");
          W.tu(() => {
            try {
              if (D.plan(sql).some(p => p.art != "SELECT"))
                throw new D.Fehler("Speichern lassen sich nur Abfragen, die mit SELECT anfangen.");
              D.sql(W.bank.kopie(), sql);
            } catch (x) {
              if (!(x instanceof D.Fehler)) throw x;
              throw new D.Fehler("Diese Abfrage versteht Debbie noch nicht: " + x.satz);
            }
            const i = W.bank.abfragen.findIndex(a => D.gleichName(a.name, name));
            if (i >= 0) W.bank.abfragen[i] = { name, sql };
            else W.bank.abfragen.push({ name, sql });
            Object.assign(W.st.abfrage, { nameOffen: false, name });
          });
        };
      }

      /* ---------- Schreiben ---------- */
      const T = q("textarea");
      if (!T) return;
      const farben = q(".dw-farben");
      const neu = () => {
        st.sql = T.value;
        st.fehler = null;
        farben.innerHTML = D.farben(T.value) + "\n";
        const k = namen(st, W)
          .map(n => wort(n))
          .join("");
        const N = q(".dw-namen");
        if (N.innerHTML != k) N.innerHTML = k;
        frisch();
      };
      T.oninput = neu;
      T.onkeydown = e => {
        e.stopPropagation();
        if (e.key == "Enter" && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          D.fuehreAus(W);
        }
      };
      // Die Knöpfe sollen dem Textfeld den Cursor nicht wegnehmen
      raum.onpointerdown = e => e.target.closest("[data-wort]") && e.preventDefault();
      function einsetzen(w) {
        const [a, b] = [T.selectionStart, T.selectionEnd];
        const vor = T.value.slice(0, a);
        const nach = T.value.slice(b);
        const paar = w == "''" || w == "()";
        const roh = /^[%_]$/.test(w);
        // % und _ stehen in den Hochkommas ohne Leerzeichen, vor ein Komma kommt auch keins
        const links = !roh && vor && !/[\s(]$/.test(vor) && w != "," && w != "()" ? " " : "";
        const rechts = !roh && !paar && !/^[\s,)]/.test(nach) ? " " : "";
        T.setRangeText(links + w + rechts, a, b, "end");
        if (paar) T.setSelectionRange(a + links.length + 1, a + links.length + 1);
        T.focus();
        neu();
      }
    },
  };
})();

/* Der Editor der Blockwerkstatt: Bausteine ziehen, antippen, ausfüllen, löschen.

   const E = EDITOR.neu(palettenElement, feldElement, {
     palette     ["vor", ["mal", 4], "links*2"]: Bausteine mit vorausgefüllten Feldern, *2 = nur zweimal da
     liste       eigene Auswahllisten, zum Beispiel { ding: [["beere", "eine Beere"]] }
     worte       eigene Texte für Bausteine, zum Beispiel { nimm: "nimm den Knochen" }
     variablen   Namen, die es schon gibt. neueVariable: true erlaubt eigene Namen.
     figuren     { heinz: { name: "Heinz" } } bei mehreren Figuren
     beiAenderung(E) });
   E.prog ist das Programm: { figur: [Skripte] }. E.lade(prog), E.zeig(Baustein, Angaben), E.zeigMenge(Map),
   E.sauber(), E.sperre(ja)

   Bedienung: ziehen mit Maus, Stift oder Finger. Ein Baustein nimmt alles mit, was darunter hängt, wie in Scratch.
   Antippen in der Palette fügt den Baustein an der Einfügemarke ein.
   Tasten: Pfeile wählen aus, Entf löscht, Alt + Pfeil verschiebt, Strg + Z macht rückgängig. */
const EDITOR = (() => {
  const { B, WAHL, neu: neuB, jeder, istBaustein, kopie, ausListe, zaehle, komma } = SPRACHE;
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

  /* ---------- Form eines Bausteins als Umriss ---------- */
  const E = 6; // Radius der Ecken
  const NX = 15; // Nase: Abstand, Breite, Tiefe
  const NB = 24;
  const NT = 5;
  const CI = 15; // Dicke der Klammer links
  const nase = "l5 5h14l5-5"; // nach rechts gezeichnet
  const naseR = "l-5 5h-14l-5-5"; // nach links gezeichnet
  const form = {
    satz: (w, h) =>
      `M${E} 0H${NX}${nase}H${w - E}q${E} 0 ${E} ${E}V${h - E}q0 ${E}-${E} ${E}H${NX + NB}${naseR}H${E}q-${E} 0-${E}-${E}V${E}q0-${E} ${E}-${E}Z`,
    hut: (w, h) =>
      `M0 ${E + 11}q0-${E} ${E}-${E}C24-5 66-5 92 11H${w - E}q${E} 0 ${E} ${E}V${h - E}q0 ${E}-${E} ${E}H${NX + NB}${naseR}H${E}q-${E} 0-${E}-${E}Z`,
    // z: Höhen der Zeilen, m: Höhen der Lücken dazwischen, f: Höhe des unteren Balkens
    klammer: (w, h, z, m, f) => {
      let y = z[0];
      let d = `M${E} 0H${NX}${nase}H${w - E}q${E} 0 ${E} ${E}V${y - E}q0 ${E}-${E} ${E}`;
      m.forEach((g, i) => {
        d += `H${CI + NX + NB}${naseR}H${CI + E}q-${E} 0-${E} ${E}V${y + g - E}q0 ${E} ${E} ${E}`;
        y += g;
        const u = i + 1 < m.length ? z[i + 1] : f;
        d += `H${w - E}q${E} 0 ${E} ${E}V${y + u - E}q0 ${E}-${E} ${E}`;
        y += u;
      });
      return d + `H${NX + NB}${naseR}H${E}q-${E} 0-${E}-${E}V${E}q0-${E} ${E}-${E}Z`;
    },
    zahl: (w, h) =>
      `M${h / 2} 0H${w - h / 2}a${h / 2} ${h / 2} 0 0 1 0 ${h}H${h / 2}a${h / 2} ${h / 2} 0 0 1 0-${h}Z`,
    frage: (w, h) => {
      const e = Math.min(13, h / 2);
      return `M${e} 0H${w - e}L${w} ${h / 2} ${w - e} ${h}H${e}L0 ${h / 2}Z`;
    },
  };
  // Nach dem Einsetzen: jeden Umriss an die wirkliche Größe anpassen
  function formen(ort) {
    const M = [];
    ort.querySelectorAll(".bl,.bl-loch").forEach(el => {
      const p = el.querySelector(":scope>.bl-form path");
      if (!p) return;
      const a = el.dataset.form;
      let d;
      if (a == "klammer") {
        const z = [...el.children].filter(c => c.classList.contains("bl-zeile"));
        const m = [...el.children].filter(c => c.classList.contains("bl-mund"));
        const w = Math.max(...z.map(c => c.offsetWidth));
        d = form.klammer(
          w,
          el.offsetHeight,
          z.map(c => c.offsetHeight),
          m.map(c => c.offsetHeight),
          el.querySelector(":scope>.bl-fuss").offsetHeight,
        );
      } else {
        const z = a == "satz" || a == "hut" ? el.querySelector(":scope>.bl-zeile") : el;
        d = form[a](z.offsetWidth, z.offsetHeight);
      }
      M.push([p, d]);
    });
    M.forEach(([p, d]) => p.setAttribute("d", d));
  }

  const FORM = '<svg class="bl-form" aria-hidden="true"><path/></svg>';

  /* ---------- Einen Baustein als HTML ---------- */
  // o: liste, worte, variablen, fest (nur anschauen)
  function html(x, o) {
    const d = B[x.b];
    let t = o.worte?.[x.b] || d.t;
    let i = 0;
    const innen = t
      .split(/(\{\w(?::\w+)?\})/)
      .map(s => {
        const m = /^\{(\w)(?::(\w+))?\}$/.exec(s);
        if (!m)
          return s.trim()
            ? `<span${/^[°]/.test(s.trim()) ? ' class="dicht"' : ""}>${esc(s.trim())}</span>`
            : "";
        return feld(x, i++, m[1], m[2], o);
      })
      .join("");
    const kopf = `data-id="${x.id}" data-b="${x.b}" data-form="${d.form}" data-f="${d.f}"`;
    if (d.form == "zahl" || d.form == "frage")
      return `<span class="bl bl-wert" ${kopf}>${FORM}${innen}</span>`;
    const liste = k => `<div class="bl-liste" data-k="${k}">${x.k[k].map(y => html(y, o)).join("")}</div>`;
    if (d.form == "hut")
      return `<div class="bl-skript"><div class="bl" ${kopf}>${FORM}<div class="bl-zeile">${innen}</div></div>${liste(0)}</div>`;
    if (d.form == "klammer") {
      return `<div class="bl" ${kopf}>${FORM}<div class="bl-zeile">${innen}</div><div class="bl-mund">${liste(0)}</div>${
        d.mitte
          ? `<div class="bl-zeile bl-mitte"><span>${d.mitte}</span></div><div class="bl-mund">${liste(1)}</div>`
          : ""
      }<div class="bl-fuss"></div></div>`;
    }
    return `<div class="bl" ${kopf}>${FORM}<div class="bl-zeile">${innen}</div></div>`;
  }

  function feld(x, i, art, liste, o) {
    const v = x.w[i];
    const an = `data-i="${i}" data-art="${art}"`;
    if (istBaustein(v)) return `<span class="bl-feld voll" ${an}>${html(v, o)}</span>`;
    if (art == "j")
      return `<span class="bl-feld" ${an}><span class="bl-loch" data-form="frage">${FORM}</span></span>`;
    if (art == "w" || art == "v") {
      const L = art == "v" ? (o.variablen || []).map(n => [n, n]) : o.liste?.[liste] || WAHL[liste];
      if (o.fest) {
        const e = L.find(e => e[0] == v);
        return `<span class="bl-feld" ${an}><b class="bl-fest">${esc(e ? e[1] : v || "?")}</b></span>`;
      }
      return `<span class="bl-feld" ${an}><select aria-label="${art == "v" ? "Variable" : "Auswahl"}">${
        art == "v" && !v ? '<option value="">?</option>' : ""
      }${L.map(e => `<option value="${esc(e[0])}"${e[0] == v ? " selected" : ""}>${esc(e[1])}</option>`).join("")}</select></span>`;
    }
    const s = v === null || v === undefined ? "" : typeof v == "number" ? komma(v) : v;
    if (o.fest) return `<span class="bl-feld" ${an}><b class="bl-fest rund">${esc(s)}</b></span>`;
    return `<span class="bl-feld" ${an}><input type="text"${art == "z" ? ' inputmode="decimal"' : ""} class="${art == "z" ? "kurz" : ""}" value="${esc(s)}" size="${Math.max(art == "z" ? 2 : 3, String(s).length)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${art == "z" ? "Zahl" : "Text"}"></span>`;
  }

  // Bausteine nur zum Anschauen, zum Beispiel in einem Tipp oder in einer Aufgabe
  function bild(K, o = {}) {
    const el = document.createElement("div");
    el.className = "bw-bild";
    const L = Array.isArray(K) ? K : [K];
    el.innerHTML = L.map(x => html(x, { ...o, fest: true })).join("");
    requestAnimationFrame(() => formen(el));
    return el;
  }

  /* ---------- Editor ---------- */
  function neu(pal, ort, o) {
    const fig = Object.keys(o.figuren || { ich: 1 });
    let aktiv = fig[0];
    let wahl = null; // ausgewählter Baustein
    let marke = false; // Einfügemarke zeigen (nach Antippen oder Tasten, nicht beim Ziehen)
    let gesperrt = false;
    const vorher = [];
    const danach = [];
    const X = {
      prog: {},
      get figur() {
        return aktiv;
      },
    };
    fig.forEach(f => (X.prog[f] = [neuB("start")]));
    const sag = t => {
      X.ansage && (X.ansage.textContent = t);
    };

    const name = x => {
      let i = 0;
      return (o.worte?.[x.b] || B[x.b].t).replace(/\{(\w)(?::(\w+))?\}/g, (m, a, l) => {
        const v = x.w[i++];
        if (istBaustein(v)) return name(v);
        if (a == "w") return (o.liste?.[l] || WAHL[l]).find(e => e[0] == v)?.[1] || "";
        return v === null || v === "" ? "leer" : typeof v == "number" ? komma(v) : v;
      });
    };

    /* ---------- Suchen im Programm ---------- */
    // Wo steckt der Baustein? { x, liste, n } in einer Liste oder { x, von, i } in einem Feld
    function finde(id) {
      let r = null;
      const L = (K, von) =>
        K.forEach((x, n) => {
          if (r) return;
          if (x.id == id) return (r = { x, liste: K, n, von });
          x.w.forEach((v, i) => istBaustein(v) && F(v, x, i));
          x.k?.forEach(k => L(k, x));
        });
      const F = (v, von, i) => {
        if (r) return;
        if (v.id == id) return (r = { x: v, von, i });
        v.w.forEach((y, j) => istBaustein(y) && F(y, v, j));
      };
      L(X.prog[aktiv], null);
      return r;
    }
    const element = id => ort.querySelector(`[data-id="${id}"]`);
    const benutzt = () => {
      const N = {};
      Object.values(X.prog).forEach(S => jeder(S, x => (N[x.b] = (N[x.b] || 0) + 1)));
      return N;
    };

    /* ---------- Palette ---------- */
    const eintraege = o.palette.map(p => {
      let n = Infinity;
      if (typeof p == "string" && p.includes("*")) [p, n] = p.split("*");
      const x = ausListe(p, o.liste);
      if (B[x.b].felder.some(f => f[0] == "v")) {
        const i = B[x.b].felder.findIndex(f => f[0] == "v");
        if (!x.w[i]) x.w[i] = o.variablen?.[0] || "";
      }
      return { x, n: +n };
    });
    function palette() {
      const N = benutzt();
      const V = o.neueVariable ? '<button type="button" class="bw-neuvar">Neue Variable</button>' : "";
      pal.innerHTML =
        eintraege
          .filter(e => !(B[e.x.b].felder.some(f => f[0] == "v") && !o.variablen?.length))
          .map(e => {
            const rest = e.n - (N[e.x.b] || 0);
            return `<div class="bw-stein${rest <= 0 ? " leer" : ""}" role="button" tabindex="0" aria-disabled="${rest <= 0}" aria-label="Baustein einfügen: ${esc(name(e.x))}" data-n="${eintraege.indexOf(e)}">${html(e.x, { ...o, fest: true })}${e.n < Infinity ? `<small>${Math.max(0, rest)}×</small>` : ""}</div>`;
          })
          .join("") + V;
      formen(pal);
      pal.querySelector(".bw-neuvar")?.addEventListener("click", variableAnlegen);
    }

    function variableAnlegen() {
      const d = document.createElement("dialog");
      d.className = "bw-dialog";
      d.innerHTML =
        '<form method="dialog"><h3>Neue Variable</h3><label>Wie soll sie heißen?<input type="text" maxlength="20" autocomplete="off" autocapitalize="off" spellcheck="false"></label><p role="status">Der Name sagt, was drinsteht, zum Beispiel punkte.</p><div><button value="ja" class="laden">Anlegen</button><button value="nein" class="laden hell" formnovalidate>Abbrechen</button></div></form>';
      (ort.closest(".bw") || document.body).append(d);
      const f = d.querySelector("input");
      const m = d.querySelector("p");
      d.querySelector("form").onsubmit = e => {
        if (e.submitter?.value == "nein") return;
        const n = f.value.trim();
        const s = !n
          ? "Gib einen Namen ein."
          : /\s/.test(n)
            ? "Ein Name darf keine Leerzeichen haben. Nimm einen Unterstrich: " + n.replace(/\s+/g, "_")
            : /^\d/.test(n)
              ? "Ein Name darf nicht mit einer Ziffer anfangen."
              : !SPRACHE.gueltig(n)
                ? "Nimm nur Buchstaben, Ziffern und den Unterstrich."
                : SPRACHE.vergeben(n)
                  ? "Dieses Wort hat in Python schon eine Bedeutung. Nimm einen anderen Namen."
                  : o.variablen.includes(n)
                    ? "Diese Variable gibt es schon."
                    : "";
        if (s) {
          e.preventDefault();
          m.textContent = s;
          m.className = "falsch";
          return f.focus();
        }
        o.variablen.push(n);
        eintraege.forEach(e => {
          const i = B[e.x.b].felder.findIndex(x => x[0] == "v");
          if (i >= 0) e.x.w[i] = n;
        });
        male();
        o.beiVariable?.(n);
      };
      d.onclose = () => d.remove();
      d.showModal();
      f.focus();
    }

    /* ---------- Zeichnen ---------- */
    function male() {
      const s = [ort.scrollTop, ort.scrollLeft];
      const S = X.prog[aktiv];
      ort.innerHTML = S.map(x => html(x, o)).join("");
      formen(ort);
      [ort.scrollTop, ort.scrollLeft] = s;
      ort.classList.toggle("leer", S.length == 1 && !S[0].k[0].length);
      zeigWahl();
      palette();
    }

    // Stelle, an der ein angetippter Baustein landet: { liste, n }
    function stelle() {
      const S = X.prog[aktiv];
      const f = wahl && finde(wahl.id || wahl);
      if (f?.liste) {
        const x = f.x;
        if (B[x.b].form == "hut") return { liste: x.k[0], n: 0 };
        if (B[x.b].form == "klammer" && !wahl.nach) {
          const k = wahl.k || 0;
          if (!x.k[k].length || wahl.k !== undefined) return { liste: x.k[k], n: 0 };
        }
        return { liste: f.liste, n: f.n + 1 };
      }
      const s = S.at(-1);
      return { liste: s.k[0], n: s.k[0].length };
    }

    function zeigWahl() {
      ort.querySelectorAll(".wahl").forEach(e => e.classList.remove("wahl"));
      ort.querySelectorAll(".bl-weg,.bl-marke").forEach(e => e.remove());
      if (gesperrt) return;
      const w = wahl && element(wahl.id);
      if (w) {
        w.classList.add("wahl");
        const x = finde(wahl.id)?.x;
        // Der erste Hut bleibt immer stehen
        if (x && !(B[x.b].form == "hut" && x.b == "start")) {
          const k = document.createElement("button");
          k.type = "button";
          k.className = "bl-weg";
          k.setAttribute("aria-label", "Baustein löschen");
          k.textContent = "×";
          (w.querySelector(":scope>.bl-zeile") || w).append(k);
          k.onclick = e => {
            e.stopPropagation();
            loesche(x.id);
          };
        }
      }
      if (marke) {
        const { liste, n } = stelle();
        const el = listeEl(liste);
        if (!el) return;
        const m = document.createElement("i");
        m.className = "bl-marke";
        el.insertBefore(m, el.children[n] || null);
      }
    }
    // Das Element zu einer Liste von Bausteinen
    function listeEl(L) {
      let r = null;
      const such = (K, el) => {
        if (r || !el) return;
        if (K === L) return (r = el);
        K.forEach((x, i) => {
          const c = [...el.children].filter(c => c.classList.contains("bl"))[i];
          x.k?.forEach((k, j) => such(k, c?.querySelectorAll(":scope>.bl-mund>.bl-liste")[j]));
        });
      };
      X.prog[aktiv].forEach((s, i) => such(s.k[0], ort.children[i]?.querySelector(":scope>.bl-liste")));
      return r;
    }

    /* ---------- Ändern ---------- */
    const stand = () => JSON.stringify(X.prog);
    let zuletzt = stand();
    function geaendert(ansage) {
      vorher.push(zuletzt);
      if (vorher.length > 60) vorher.shift();
      danach.length = 0;
      zuletzt = stand();
      male();
      if (ansage) sag(ansage);
      o.beiAenderung?.(X);
    }
    function zurueck(von, nach) {
      if (!von.length || gesperrt) return;
      nach.push(zuletzt);
      zuletzt = von.pop();
      X.prog = JSON.parse(zuletzt);
      wahl = null;
      marke = false;
      male();
      o.beiAenderung?.(X);
    }
    X.rueckgaengig = () => zurueck(vorher, danach);
    X.wiederholen = () => zurueck(danach, vorher);
    X.kann = () => [vorher.length > 0, danach.length > 0];
    X.leeren = () => {
      const S = X.prog[aktiv];
      if (S.length == 1 && !S[0].k[0].length) return;
      X.prog[aktiv] = [neuB("start")];
      wahl = null;
      geaendert("Alles gelöscht");
    };
    X.lade = (prog, still) => {
      fig.forEach(f => (X.prog[f] = prog[f]?.length ? prog[f] : [neuB("start")]));
      wahl = null;
      marke = false;
      if (still) {
        vorher.length = danach.length = 0;
        zuletzt = stand();
        male();
        o.beiAenderung?.(X);
      } else {
        geaendert();
      }
    };
    X.wechsle = f => {
      aktiv = f;
      wahl = null;
      marke = false;
      male();
    };
    X.sperre = ja => {
      gesperrt = ja;
      ort.classList.toggle("gesperrt", ja);
      pal.classList.toggle("gesperrt", ja);
      if (ja) marke = false;
      zeigWahl();
    };
    X.anzahl = () => Object.values(X.prog).reduce((n, S) => n + zaehle(S), 0);
    X.male = male;

    function loesche(id) {
      const f = finde(id);
      if (!f || gesperrt) return;
      if (f.liste) {
        if (B[f.x.b].form == "hut") {
          if (f.x.b == "start") return;
          f.liste.splice(f.n, 1);
          wahl = null;
        } else {
          // Bei einer Klammer bleiben die Bausteine im Inneren stehen
          f.liste.splice(f.n, 1, ...(f.x.k || []).flat());
          const v = f.liste[f.n - 1] || f.von;
          wahl = v ? { id: v.id } : null;
        }
      } else {
        f.von.w[f.i] = B[f.von.b].felder[f.i][0] == "j" ? null : B[f.von.b].felder[f.i][0] == "s" ? "" : 1;
        wahl = { id: f.von.id };
      }
      geaendert("Gelöscht");
    }

    // Passt ein Wert in ein Feld? j: nur Bedingungen, z und s: Zahlen und Variablen
    const passt = (art, x) =>
      art == "j" ? B[x.b].form == "frage" : (art == "z" || art == "s") && B[x.b].form == "zahl";

    function fuegeEin(n) {
      const e = eintraege[n];
      if (gesperrt || e.n - (benutzt()[e.x.b] || 0) <= 0) return;
      const x = kopie(e.x);
      const d = B[x.b];
      if (d.form == "hut") {
        X.prog[aktiv].push(x);
      } else if (d.form == "satz" || d.form == "klammer") {
        const { liste, n: i } = stelle();
        liste.splice(i, 0, x);
      } else {
        // Werte in das nächste passende leere Feld, zuerst beim ausgewählten Baustein
        const f = freiesFeld(x);
        if (!f)
          return sag(
            d.form == "frage"
              ? "Dafür brauchst du zuerst einen Baustein mit einer sechseckigen Lücke."
              : "Dafür brauchst du zuerst einen Baustein mit einem Feld für Zahlen.",
          );
        f[0].w[f[1]] = x;
      }
      wahl = { id: x.id };
      marke = true;
      geaendert("Eingefügt: " + name(x));
      element(x.id)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    function freiesFeld(neu) {
      const r = [];
      const such = x => {
        B[x.b].felder.forEach(([a], i) => {
          if (istBaustein(x.w[i])) return such(x.w[i]);
          if (passt(a, neu)) r.push([x, i]);
        });
      };
      const f = wahl && finde(wahl.id);
      if (f) {
        such(f.x);
        if (f.von && !f.liste) such(f.von);
      }
      if (!r.length) jeder(X.prog[aktiv], x => such(x));
      const leer = r.find(([x, i]) => x.w[i] === null || x.w[i] === "");
      return leer || r[0];
    }

    /* ---------- Felder ausfüllen ---------- */
    const wertAus = (art, t, b) => {
      const s = t.trim();
      if (/^[-−]?\d+([.,]\d+)?$/.test(s)) return parseFloat(s.replace("−", "-").replace(",", "."));
      if (art == "z") return null;
      return b == "setze" && !s ? null : t;
    };
    ort.addEventListener("change", e => {
      const f = e.target.closest(".bl-feld");
      const b = e.target.closest(".bl");
      if (!f || !b || gesperrt) return;
      const x = finde(b.dataset.id)?.x;
      if (!x) return;
      const i = +f.dataset.i;
      const art = f.dataset.art;
      x.w[i] = e.target.matches("select") ? e.target.value : wertAus(art, e.target.value, x.b);
      wahl = { id: x.id };
      geaendert();
    });
    ort.addEventListener("input", e => {
      if (!e.target.matches("input")) return;
      e.target.size = Math.max(e.target.classList.contains("kurz") ? 2 : 3, e.target.value.length);
      formen(ort);
    });
    ort.addEventListener("focusin", e => {
      if (e.target.matches("input")) e.target.select();
    });

    /* ---------- Ziehen ---------- */
    let zug = null;
    const greif = e => {
      if (e.button || gesperrt || zug) return;
      if (e.target.closest("input,select,button")) return;
      const el = e.target.closest(".bl");
      const p = e.target.closest(".bw-stein");
      if (!el && !p) {
        if (ort.contains(e.target)) {
          // Klick auf den unteren Balken oder ins Leere: Einfügemarke dorthin
          wahl = null;
          marke = true;
          zeigWahl();
        }
        return;
      }
      if (p?.classList.contains("leer")) return;
      const r = (p || el).getBoundingClientRect();
      zug = {
        p,
        id: el && !p ? el.dataset.id : null,
        x: e.clientX,
        y: e.clientY,
        dx: e.clientX - r.left,
        dy: e.clientY - r.top,
        zeiger: e.pointerId,
        fuss: !!e.target.closest(".bl-fuss"),
        mitte: !!e.target.closest(".bl-mitte"),
        los: false,
        touch: e.pointerType == "touch",
      };
    };
    pal.addEventListener("pointerdown", greif);
    ort.addEventListener("pointerdown", greif);

    function abheben() {
      zug.los = true;
      marke = false;
      wahl = null;
      zeigWahl();
      zug.alt = stand();
      if (zug.p) {
        zug.K = [kopie(eintraege[+zug.p.dataset.n].x)];
      } else {
        const f = finde(zug.id);
        if (!f) return (zug = null);
        if (f.liste) {
          if (B[f.x.b].form == "hut") {
            if (f.x.b == "start") return (zug = null);
            zug.K = f.liste.splice(f.n, 1);
          } else {
            zug.K = f.liste.splice(f.n);
          }
        } else {
          zug.K = [f.x];
          f.von.w[f.i] = B[f.von.b].felder[f.i][0] == "j" ? null : B[f.von.b].felder[f.i][0] == "s" ? "" : 1;
        }
      }
      const x = zug.K[0];
      zug.art = B[x.b].form;
      const g = (zug.g = document.createElement("div"));
      g.className = "bw-zug";
      g.style.fontSize = getComputedStyle(ort).fontSize;
      g.innerHTML = zug.K.map(y => html(y, { ...o, fest: true })).join("");
      document.body.append(g);
      formen(g);
      if (!zug.p) {
        const s = [ort.scrollTop, ort.scrollLeft];
        ort.innerHTML = X.prog[aktiv].map(y => html(y, o)).join("");
        formen(ort);
        [ort.scrollTop, ort.scrollLeft] = s;
      }
      ziele();
      document.body.classList.add("bw-zieht");
      pal.classList.toggle("muell", !zug.p);
      // Beim Anfassen in der Palette kann der Baustein kleiner sein als im Feld
      zug.dx = Math.min(zug.dx, g.offsetWidth - 10);
    }

    // Alle Stellen, an denen der gezogene Baustein landen kann, mit ihrem Ort (vor dem Einblenden der Lücke gemessen)
    function ziele() {
      const s = [ort.scrollLeft, ort.scrollTop];
      zug.Z = [];
      const wert = zug.art == "zahl" || zug.art == "frage";
      if (wert) {
        ort.querySelectorAll(".bl-feld").forEach(f => {
          if (!passt(f.dataset.art, zug.K[0])) return;
          const r = f.getBoundingClientRect();
          zug.Z.push({ x: r.left + s[0], y: r.top + r.height / 2 + s[1], b: r.width, el: f });
        });
        return;
      }
      if (zug.art == "hut") return;
      const L = (K, el) => {
        const C = [...el.children].filter(c => c.classList.contains("bl"));
        const r = el.getBoundingClientRect();
        for (let n = 0; n <= K.length; n++) {
          const y =
            n < K.length
              ? C[n].getBoundingClientRect().top
              : C.length
                ? C.at(-1).getBoundingClientRect().bottom
                : r.top;
          zug.Z.push({ x: r.left + s[0], y: y + s[1], liste: K, n, el });
        }
        K.forEach((x, i) =>
          x.k?.forEach((k, j) => L(k, C[i].querySelectorAll(":scope>.bl-mund>.bl-liste")[j])),
        );
      };
      X.prog[aktiv].forEach((x, i) => L(x.k[0], ort.children[i].querySelector(":scope>.bl-liste")));
    }

    const drin = (el, e) => {
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    };
    function bewege(e) {
      if (!zug || e.pointerId != zug.zeiger) return;
      if (!zug.los) {
        if (Math.hypot(e.clientX - zug.x, e.clientY - zug.y) < (zug.touch ? 9 : 5)) return;
        abheben();
        if (!zug) return;
      }
      e.preventDefault();
      const x = e.clientX - zug.dx;
      const y = e.clientY - zug.dy;
      zug.g.style.transform = `translate(${x}px,${y}px)`;
      const r = ort.getBoundingClientRect();
      // Am Rand weiterscrollen
      if (drin(ort, e)) {
        if (e.clientY > r.bottom - 34) ort.scrollTop += 9;
        if (e.clientY < r.top + 26) ort.scrollTop -= 9;
      }
      const ueber = drin(ort, e) || (x + 30 > r.left && x < r.right && y + 14 > r.top && y < r.bottom);
      const weg = drin(pal, e);
      pal.classList.toggle("auf", weg && !zug.p);
      let z = null;
      if (ueber && !weg) {
        const gx = x + ort.scrollLeft;
        const gy = y + ort.scrollTop;
        let best = Infinity;
        zug.Z.forEach(t => {
          const d = t.liste
            ? Math.abs(gy + 6 - t.y) + Math.abs(gx - t.x) * 0.4
            : Math.min(
                Math.hypot(gx - t.x, gy + zug.g.offsetHeight / 2 - t.y),
                Math.hypot(e.clientX + ort.scrollLeft - t.x - t.b / 2, e.clientY + ort.scrollTop - t.y),
              );
          if (d < best && (t.liste || d < 110)) {
            best = d;
            z = t;
          }
        });
      }
      if (z != zug.z) {
        ort.querySelectorAll(".bl-platz").forEach(p => p.remove());
        ort.querySelectorAll(".nimmt").forEach(p => p.classList.remove("nimmt"));
        if (z?.liste) {
          const p = document.createElement("div");
          p.className = "bl-platz";
          p.style.height = Math.min(44, zug.g.offsetHeight) + "px";
          p.style.width = Math.min(260, zug.g.firstElementChild.offsetWidth) + "px";
          z.el.insertBefore(p, [...z.el.children].filter(c => c.classList.contains("bl"))[z.n] || null);
          formen(ort);
        } else if (z) {
          z.el.classList.add("nimmt");
          formen(ort);
        } else {
          formen(ort);
        }
        zug.z = z;
      }
      zug.ueber = ueber && !weg;
      zug.weg = weg;
    }

    function loslassen(e, abbruch) {
      if (!zug || (e && e.pointerId != zug.zeiger)) return;
      const t = zug;
      zug = null;
      if (!t.los) {
        // Nur angetippt
        if (abbruch) return;
        if (t.p) return fuegeEin(+t.p.dataset.n);
        wahl = { id: t.id, nach: t.fuss, k: t.mitte ? 1 : undefined };
        marke = true;
        zeigWahl();
        const x = finde(t.id)?.x;
        if (x) sag(name(x));
        ort.focus({ preventScroll: true });
        return;
      }
      t.g.remove();
      document.body.classList.remove("bw-zieht");
      pal.classList.remove("muell", "auf");
      const x = t.K[0];
      let ok = false;
      if (!abbruch) {
        if (t.art == "hut" && t.ueber) {
          X.prog[aktiv].push(x);
          ok = true;
        } else if (t.z?.liste) {
          t.z.liste.splice(t.z.n, 0, ...t.K);
          ok = true;
        } else if (t.z) {
          const von = finde(t.z.el.closest(".bl").dataset.id)?.x;
          if (von) von.w[+t.z.el.dataset.i] = x;
          ok = !!von;
        } else if (t.weg && !t.p) {
          return geaendert("Gelöscht");
        }
      }
      if (!ok) {
        X.prog = JSON.parse(t.alt);
        return male();
      }
      wahl = { id: x.id };
      geaendert("Eingesetzt: " + name(x));
    }
    const hoer = [
      ["pointermove", bewege, { passive: false }],
      ["pointerup", e => loslassen(e)],
      ["pointercancel", e => loslassen(e, true)],
    ];
    hoer.forEach(([n, f, a]) => addEventListener(n, f, a));
    X.weg = () => {
      hoer.forEach(([n, f, a]) => removeEventListener(n, f, a));
      zug?.g?.remove();
      document.body.classList.remove("bw-zieht");
    };

    /* ---------- Tastatur ---------- */
    pal.addEventListener("keydown", e => {
      const s = e.target.closest(".bw-stein");
      if (!s || (e.key != "Enter" && e.key != " ")) return;
      e.preventDefault();
      const n = +s.dataset.n;
      fuegeEin(n);
      pal.querySelector(`[data-n="${n}"]`)?.focus();
    });
    ort.addEventListener("keydown", e => {
      if (e.target.matches("input,select")) {
        if (e.key == "Enter") e.target.blur();
        return;
      }
      const strg = e.ctrlKey || e.metaKey;
      if (strg && e.key.toLowerCase() == "z") {
        e.preventDefault();
        return e.shiftKey ? X.wiederholen() : X.rueckgaengig();
      }
      if (strg && e.key.toLowerCase() == "y") {
        e.preventDefault();
        return X.wiederholen();
      }
      if (/^Arrow/.test(e.key)) e.stopPropagation();
      if ((e.key == "Delete" || e.key == "Backspace") && wahl) {
        e.preventDefault();
        return loesche(wahl.id);
      }
      if (e.key == "ArrowDown" || e.key == "ArrowUp") {
        e.preventDefault();
        const q = e.key == "ArrowDown" ? 1 : -1;
        const f = wahl && finde(wahl.id);
        if (e.altKey && f?.liste && B[f.x.b].form != "hut") {
          const n = f.n + q;
          if (n < 0 || n >= f.liste.length) return;
          f.liste.splice(n, 0, f.liste.splice(f.n, 1)[0]);
          return geaendert("Verschoben");
        }
        const A = [...ort.querySelectorAll(".bl:not(.bl-wert)")].map(b => b.dataset.id);
        const i = Math.max(0, Math.min(A.length - 1, A.indexOf(wahl?.id) + q));
        wahl = { id: A[i] };
        marke = true;
        zeigWahl();
        element(A[i])?.scrollIntoView({ block: "nearest" });
        const x = finde(A[i])?.x;
        if (x) sag(name(x));
      }
    });

    /* ---------- Beim Ausführen markieren ---------- */
    X.zeig = (x, i = {}) => {
      const el = element(x.id);
      const kopf = el?.querySelector(":scope>.bl-zeile");
      if (i.vorbei) {
        if (kopf) delete kopf.dataset.info;
        return;
      }
      ort.querySelectorAll(".laeuft").forEach(e => e.classList.remove("laeuft"));
      if (!el) return;
      el.classList.add("laeuft");
      if (i.wahr !== undefined) {
        kopf.dataset.info = i.wahr ? "ja" : "nein";
      } else if (i.von) {
        kopf.dataset.info = `${i.runde} von ${i.von}`;
      } else if (i.runde) {
        kopf.dataset.info = `Runde ${i.runde}`;
      }
      const r = el.getBoundingClientRect();
      const s = ort.getBoundingClientRect();
      kopf.classList.toggle("innen", r.right + 78 > s.right);
      if (r.top < s.top || r.top + 40 > s.bottom) {
        ort.scrollTop += r.top - s.top - s.height * 0.35;
      }
    };
    /* Bühne und Arena: In einem Augenblick laufen viele Bausteine. Alle davon bekommen einen dicken Rand.
       M: Map von der Kennung zu den Angaben. Gescrollt wird nur, wenn ein einzelner Baustein an der Reihe ist. */
    X.zeigMenge = M => {
      ort.classList.add("viele");
      ort.querySelectorAll(".laeuft").forEach(e => {
        if (M.has(e.dataset.id)) return;
        e.classList.remove("laeuft");
        const k = e.querySelector(":scope>.bl-zeile");
        if (k) delete k.dataset.info;
      });
      M.forEach((i, id) => {
        const el = element(id);
        if (!el) return;
        el.classList.add("laeuft");
        const k = el.querySelector(":scope>.bl-zeile");
        const t = i.wahr !== undefined ? (i.wahr ? "ja" : "nein") : i.von ? `${i.runde} von ${i.von}` : "";
        if (k && (k.dataset.info || "") != t) {
          if (t) k.dataset.info = t;
          else delete k.dataset.info;
          k.classList.toggle(
            "innen",
            k.getBoundingClientRect().right + 78 > ort.getBoundingClientRect().right,
          );
        }
        if (M.size == 1) el.scrollIntoView({ block: "nearest" });
      });
    };
    X.sauber = () => {
      ort.classList.remove("viele");
      ort.querySelectorAll(".laeuft,.fehler").forEach(e => e.classList.remove("laeuft", "fehler"));
      ort.querySelectorAll("[data-info]").forEach(e => delete e.dataset.info);
    };
    X.fehler = id => {
      X.sauber();
      // Der Fehler kann in einer anderen Figur stecken
      const f = fig.find(n => {
        let da = false;
        jeder(X.prog[n], x => (da = da || x.id == id));
        return da;
      });
      if (f && f != aktiv) {
        X.wechsle(f);
        o.beiFigur?.(f);
      }
      const el = element(id);
      el?.classList.add("fehler");
      el?.scrollIntoView({ block: "nearest" });
    };
    ort.tabIndex = 0;
    male();
    // Schriften kommen manchmal später an, dann stimmen die Maße nicht mehr
    document.fonts?.ready.then(() => {
      formen(ort);
      formen(pal);
    });
    X.formen = () => {
      formen(ort);
      formen(pal);
    };
    return X;
  }

  return { neu, bild, html, formen };
})();

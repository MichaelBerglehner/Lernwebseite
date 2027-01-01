/* Datenwerkstatt, Teil 7: Formulare. Im Entwurf setzt man sie aus Steuerelementen zusammen, unter „Benutzen“ trägt man damit
   Datensätze ein. Ein Formular gehört immer zu einer Tabelle.

   In der Datenbank: formulare: [{ name, tabelle, titel, text, teile: [{ feld: "Ort", text: "Wo war das?", art: "liste",
                                   werte: ["Marienplatz", "Tal"], hilfe: "…", pflicht: true }] }]
   Zustand: { nr: 0, sicht: "entwurf" oder "benutzen", wahl: 2, blatt: null oder Nummer des Datensatzes, werte: {…} } */
(() => {
  const D = DATEN;
  const { esc, zeig } = D;

  // Steuerelemente: Name, Bild und zu welchen Datentypen sie passen
  const ARTEN = {
    text: { name: "Textfeld", typen: ["Text", "Ganze Zahl", "Kommazahl", "Währung", "Datum", "Uhrzeit"] },
    lang: { name: "Großes Textfeld", typen: ["Text"] },
    liste: { name: "Auswahlliste", typen: ["Text", "Ganze Zahl"], werte: true },
    knoepfe: { name: "Optionsfelder", typen: ["Text", "Ganze Zahl", "Ja/Nein"], werte: true },
    haken: { name: "Kontrollkästchen", typen: ["Ja/Nein"] },
    datum: { name: "Datumsfeld", typen: ["Datum"] },
    zeit: { name: "Uhrzeitfeld", typen: ["Uhrzeit"] },
    regler: { name: "Schieberegler", typen: ["Ganze Zahl"], grenzen: true },
  };
  D.STEUER = ARTEN;
  const vorschlag = typ => ({ "Ja/Nein": "haken", Datum: "datum", Uhrzeit: "zeit" })[typ] || "text";

  const form = (st, W) => W.bank.formulare[st.nr];
  const typVon = (F, t, W) => W.bank.t(F.tabelle)?.felder[W.bank.feldNr(F.tabelle, t.feld)];

  /* Ein Steuerelement als HTML. w ist der Wert als Text */
  const element = (t, i, f, w, an, k) => {
    const g = `data-k="${k}${i}" data-e="${i}"${an ? "" : " disabled"}`;
    const art = ARTEN[t.art] ? t.art : "text";
    const werte = (t.werte || []).filter(Boolean);
    if (art == "haken")
      return `<label class="dw-hk"><input type="checkbox" ${g}${w == "Ja" ? " checked" : ""}> ${esc(t.text || t.feld)}</label>`;
    const name = `<span class="dw-lb" id="dw-lb${k}${i}">${esc(t.text || t.feld)}${t.pflicht || f?.pflicht ? ' <i title="Pflichtfeld">*</i>' : ""}</span>`;
    const wer = `aria-labelledby="dw-lb${k}${i}"`;
    const feld =
      art == "lang"
        ? `<textarea rows="2" ${g} ${wer}>${esc(w)}</textarea>`
        : art == "liste"
          ? `<select ${g} ${wer}><option value="">bitte wählen</option>${werte.map(x => `<option${x == w ? " selected" : ""}>${esc(x)}</option>`).join("")}</select>`
          : art == "knoepfe"
            ? `<span class="dw-ok" role="radiogroup" ${wer}>${(f?.typ == "Ja/Nein" ? ["Ja", "Nein"] : werte).map(x => `<label><input type="radio" name="dw-r${k}${i}" value="${esc(x)}" data-e="${i}"${x == w ? " checked" : ""}${an ? "" : " disabled"}> ${esc(x)}</label>`).join("") || "<small>noch keine Auswahl eingetragen</small>"}</span>`
            : art == "datum"
              ? `<input type="date" ${g} ${wer} value="${esc(w ? D.datum(w) || "" : "")}">`
              : art == "zeit"
                ? `<input type="time" ${g} ${wer} value="${esc(w ? D.uhrzeit(w) || "" : "")}">`
                : art == "regler"
                  ? `<span class="dw-rg"><input type="range" min="${+t.von || 1}" max="${+t.bis || 5}" ${g} ${wer} value="${w || Math.ceil(((+t.von || 1) + (+t.bis || 5)) / 2)}"><output>${w || Math.ceil(((+t.von || 1) + (+t.bis || 5)) / 2)}</output></span>`
                  : `<input type="text" ${g} ${wer} value="${esc(w)}" autocomplete="off" spellcheck="false"${D.istZahl(f?.typ) ? ' inputmode="decimal"' : ""}>`;
    return `<div class="dw-el">${name}${feld}${t.hilfe ? `<small>${esc(t.hilfe)}</small>` : ""}</div>`;
  };

  const papier = (F, W, st, an) => {
    const werte = st.werte || {};
    return `<h3>${esc(F.titel || "Ohne Überschrift")}</h3>${F.text ? `<p>${esc(F.text)}</p>` : ""}${F.teile
      .map((t, i) => {
        const e = element(
          t,
          i,
          typVon(F, t, W),
          an ? (werte[t.feld] ?? t.standard ?? "") : t.standard || "",
          an,
          an ? "b" : "e",
        );
        return an
          ? e
          : `<div class="dw-stein${st.wahl === i ? " dw-wahl" : ""}" data-wahl="${i}" role="button" tabindex="0" aria-pressed="${st.wahl === i}" aria-label="${esc(t.text || t.feld)} bearbeiten" data-k="stein${i}">${e}</div>`;
      })
      .join("")}`;
  };

  /* ---------- Entwurf ---------- */
  const eigenschaften = (F, st, W) => {
    const t = F.teile[st.wahl];
    if (!t)
      return `<div class="dw-eig"><b>Formular</b><label>Überschrift<input type="text" data-k="titel" data-f="titel" value="${esc(F.titel || "")}" maxlength="60" autocomplete="off"></label><label>Erklärung darunter<textarea rows="2" data-k="text" data-f="text" maxlength="200">${esc(F.text || "")}</textarea></label><p class="dw-rat">Tippe im Formular auf ein Feld, um es einzustellen.</p></div>`;
    const f = typVon(F, t, W);
    const geht = Object.entries(ARTEN).filter(([, a]) => !f || a.typen.includes(f.typ));
    return `<div class="dw-eig"><b>${esc(t.feld)}<small>${f ? f.typ : ""}</small></b><label>Beschriftung<input type="text" data-k="e.text" data-e="text" value="${esc(t.text || "")}" placeholder="${esc(t.feld)}" maxlength="60" autocomplete="off"></label><label>Steuerelement<select data-k="e.art" data-e="art">${geht.map(([n, a]) => `<option value="${n}"${n == t.art ? " selected" : ""}>${a.name}</option>`).join("")}</select></label>${
      ARTEN[t.art]?.werte && f?.typ != "Ja/Nein"
        ? `<label>Auswahl, eine je Zeile<textarea rows="4" data-k="e.werte" data-e="werte">${esc((t.werte || []).join("\n"))}</textarea></label>`
        : ARTEN[t.art]?.grenzen
          ? `<div class="dw-zwei"><label>von<input type="text" inputmode="numeric" data-k="e.von" data-e="von" value="${esc(t.von ?? 1)}"></label><label>bis<input type="text" inputmode="numeric" data-k="e.bis" data-e="bis" value="${esc(t.bis ?? 5)}"></label></div>`
          : ""
    }<label>Hilfe unter dem Feld<input type="text" data-k="e.hilfe" data-e="hilfe" value="${esc(t.hilfe || "")}" maxlength="90" autocomplete="off"></label>${t.art == "haken" ? "" : `<label class="dw-hk"><input type="checkbox" data-k="e.pflicht" data-e="pflicht"${t.pflicht || f?.pflicht ? " checked" : ""}${f?.pflicht ? " disabled" : ""}> Pflichtfeld</label>`}<div class="dw-knopfreihe"><button type="button" data-hoch${st.wahl ? "" : " disabled"}>↑</button><button type="button" data-runter${st.wahl < F.teile.length - 1 ? "" : " disabled"}>↓</button><button type="button" data-raus>Entfernen</button></div></div>`;
  };
  const entwurf = (F, st, W) => {
    const t = W.bank.t(F.tabelle);
    const offen = t.felder.filter(
      f => f.typ != "AutoWert" && !F.teile.some(x => D.gleichName(x.feld, f.name)),
    );
    return `<div class="dw-fentwurf"><div class="dw-vorrat"><b>Felder aus ${esc(t.name)}</b>${offen.map(f => `<button type="button" data-rein="${esc(f.name)}">+ ${esc(f.name)}<small>${f.typ}</small></button>`).join("") || '<p class="dw-rat">Alle Felder sind im Formular.</p>'}<button type="button" data-kopf aria-pressed="${st.wahl === null || st.wahl === undefined}">Überschrift</button></div><div class="dw-rolle dw-papierrolle" data-rollt="papier"><div class="dw-formular">${papier(F, W, st, false)}<button type="button" class="dw-sicher" disabled>Speichern</button></div></div>${eigenschaften(F, st, W)}</div>`;
  };

  /* ---------- Benutzen ---------- */
  const benutzen = (F, st, W) => {
    const t = W.bank.t(F.tabelle);
    const n = t.zeilen.length;
    const b = st.blatt;
    const neu = b === null || b === undefined;
    return `<div class="dw-rolle dw-papierrolle" data-rollt="papier"><form class="dw-formular" data-benutzen autocomplete="off">${papier(F, W, st, true)}<p class="dw-ffehler" role="alert" hidden></p><button class="dw-sicher">${neu ? "Speichern" : "Änderung speichern"}</button></form></div>
      <p class="dw-fuss dw-nav"><button type="button" data-blatt="0" aria-label="Erster Datensatz"${n && b !== 0 ? "" : " disabled"}>⏮</button><button type="button" data-blatt="${neu ? n - 1 : b - 1}" aria-label="Datensatz davor"${n && b !== 0 ? "" : " disabled"}>◀</button><span>${neu ? `neuer Datensatz${n ? ` (${n} schon da)` : ""}` : `Datensatz ${b + 1} von ${n}`}</span><button type="button" data-blatt="${neu ? "" : b + 1}" aria-label="Datensatz danach"${!neu && b < n - 1 ? "" : " disabled"}>▶</button><button type="button" data-blatt="neu" aria-label="Neuer Datensatz"${neu ? " disabled" : ""}>✱ neu</button></p>`;
  };
  // Werte eines gespeicherten Datensatzes als Texte
  const ausZeile = (F, W, nr) => {
    const t = W.bank.t(F.tabelle);
    return Object.fromEntries(
      t.felder.map((f, i) => [f.name, zeig(f.typ == "Währung" ? "Kommazahl" : f.typ, t.zeilen[nr][i])]),
    );
  };

  D.TEILE.formular = {
    name: "Formular",
    bild: '<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="M8 8h3M8 13h3M13.5 8H16M13.5 13H16M8 17.5h8" fill="none"/>',
    neu: () => ({ nr: 0, sicht: "entwurf", wahl: null, blatt: null, werte: null }),

    html(st, W) {
      const F = form(st, W);
      if (W.fest.has("formular")) st.sicht = "benutzen";
      if (!F)
        return `<form class="dw-anlegen" data-neuform><p><label for="dw-ft">Für welche Tabelle soll das Formular sein?</label></p><p><select id="dw-ft" data-k="ft">${W.bank.tabellen.map(t => `<option>${esc(t.name)}</option>`).join("")}</select> <button>Formular anlegen</button>${W.bank.formulare.length ? ' <button type="button" data-doch>Abbrechen</button>' : ""}</p></form>`;
      const kopf = `<div class="dw-kopf">${W.bank.formulare.length > 1 || W.frei ? `<select data-k="fwahl" data-fwahl aria-label="Formular">${W.bank.formulare.map((x, i) => `<option value="${i}"${i == st.nr ? " selected" : ""}>${esc(x.name || x.titel || "Formular " + (i + 1))}</option>`).join("")}</select>` : `<b class="dw-tname">${esc(F.name || F.titel || "Formular")}</b>`}${W.fest.has("formular") ? "" : `<div class="dw-umschalter" role="group" aria-label="Ansicht"><button type="button" data-sicht="entwurf" aria-pressed="${st.sicht == "entwurf"}">Entwurf</button><button type="button" data-sicht="benutzen" aria-pressed="${st.sicht == "benutzen"}">Benutzen</button></div>`}${W.frei ? '<span class="dw-luft"></span><button type="button" data-fneu>Neues Formular</button><button type="button" data-fweg>Löschen</button>' : ""}</div>`;
      return kopf + (st.sicht == "entwurf" ? entwurf(F, st, W) : benutzen(F, st, W));
    },

    an(raum, st, W) {
      const q = x => raum.querySelector(x);
      const Z = () => W.st.formular;
      const F = form(st, W);
      const tu = f => W.tu(() => f(form(Z(), W), Z()));

      const n = q("[data-neuform]");
      if (n) {
        n.onsubmit = e => {
          e.preventDefault();
          const t = W.bank.t(n.querySelector("select").value);
          W.tu(() => {
            W.bank.formulare.push({
              name: "Formular " + t.name,
              tabelle: t.name,
              titel: "",
              text: "",
              teile: [],
            });
            Object.assign(Z(), {
              nr: W.bank.formulare.length - 1,
              sicht: "entwurf",
              wahl: null,
              blatt: null,
              werte: null,
            });
          });
        };
        const d = q("[data-doch]");
        if (d) d.onclick = () => W.oeffne("formular", s => (s.nr = 0));
        return;
      }
      const waehle = i => W.oeffne("formular", s => (s.wahl = i));
      raum.onclick = e => {
        const stein = e.target.closest("[data-wahl]");
        if (stein) return waehle(+stein.dataset.wahl);
        const k = e.target.closest("button");
        if (!k) return;
        const d = k.dataset;
        if (d.sicht)
          return W.oeffne("formular", s => Object.assign(s, { sicht: d.sicht, blatt: null, werte: null }));
        if (d.kopf !== undefined) return waehle(null);
        if (d.fneu !== undefined) return W.oeffne("formular", s => (s.nr = -1));
        if (d.fweg !== undefined)
          return W.frage("Soll dieses Formular weg? Die Daten in der Tabelle bleiben.", "Ja, löschen", () =>
            W.tu(() => {
              W.bank.formulare.splice(Z().nr, 1);
              Object.assign(Z(), { nr: 0, wahl: null });
            }),
          );
        if (d.rein)
          return tu((F, s) => {
            const f = W.bank.t(F.tabelle).felder[W.bank.feldNr(F.tabelle, d.rein)];
            F.teile.push({ feld: f.name, text: "", art: vorschlag(f.typ) });
            s.wahl = F.teile.length - 1;
          });
        if (d.raus !== undefined)
          return tu((F, s) => {
            F.teile.splice(s.wahl, 1);
            s.wahl = null;
          });
        if (d.hoch !== undefined || d.runter !== undefined)
          return tu((F, s) => {
            const nach = s.wahl + (d.hoch !== undefined ? -1 : 1);
            F.teile.splice(nach, 0, F.teile.splice(s.wahl, 1)[0]);
            s.wahl = nach;
          });
        if (d.blatt !== undefined && d.blatt !== "")
          return W.oeffne("formular", s => {
            s.blatt = d.blatt == "neu" ? null : +d.blatt;
            s.werte = s.blatt === null ? null : ausZeile(F, W, s.blatt);
          });
      };
      raum.onkeydown = e => {
        const s = e.target.closest("[data-wahl]");
        if (s && e.target == s && (e.key == "Enter" || e.key == " ")) {
          e.preventDefault();
          waehle(+s.dataset.wahl);
        }
      };
      const fw = q("[data-fwahl]");
      if (fw)
        fw.onchange = () =>
          W.oeffne("formular", s =>
            Object.assign(s, { nr: +fw.value, wahl: null, blatt: null, werte: null }),
          );

      /* ---------- Entwurf: Eigenschaften ---------- */
      const eig = q(".dw-eig");
      if (eig) {
        // Schon beim Tippen soll sich das Formular ändern, der Cursor bleibt dabei stehen
        const nimm = x => {
          const F = form(Z(), W);
          if (x.dataset.f) F[x.dataset.f] = x.value;
          const t = F.teile[Z().wahl];
          if (x.dataset.e && t) {
            const w = x.type == "checkbox" ? x.checked : x.value;
            t[x.dataset.e] =
              x.dataset.e == "werte"
                ? w
                    .split("\n")
                    .map(z => z.trim())
                    .filter(Boolean)
                : /^(von|bis)$/.test(x.dataset.e)
                  ? parseInt(w, 10) || 0
                  : w;
          }
        };
        eig.oninput = e => {
          const x = e.target;
          if (x.matches("select, [type=checkbox]")) return;
          nimm(x);
          q(".dw-formular").innerHTML =
            papier(form(Z(), W), W, Z(), false) +
            '<button type="button" class="dw-sicher" disabled>Speichern</button>';
          W.pruefe();
          W.merke();
        };
        eig.onchange = e => e.target.matches("select, [type=checkbox]") && W.tu(() => nimm(e.target));
      }

      /* ---------- Benutzen ---------- */
      const B = q("[data-benutzen]");
      if (!B) return;
      const hole = () => {
        const werte = {};
        F.teile.forEach((t, i) => {
          const x = B.querySelectorAll(`[data-e="${i}"]`);
          const a = x[0];
          werte[t.feld] = !a
            ? ""
            : a.type == "checkbox"
              ? a.checked
                ? "Ja"
                : "Nein"
              : a.type == "radio"
                ? [...x].find(r => r.checked)?.value || ""
                : a.value;
        });
        return werte;
      };
      B.oninput = e => {
        Z().werte = { ...(Z().werte || {}), ...hole() };
        const o = e.target.parentElement.querySelector("output");
        if (o) o.textContent = e.target.value;
        W.merke();
      };
      B.onsubmit = e => {
        e.preventDefault();
        const werte = hole();
        const t = W.bank.t(F.tabelle);
        const sag = (satz, i) => {
          const p = q(".dw-ffehler");
          p.hidden = false;
          p.innerHTML = satz;
          B.querySelectorAll(".nein").forEach(x => x.classList.remove("nein"));
          const x = i >= 0 && B.querySelector(`[data-e="${i}"]`);
          if (x) {
            x.closest(".dw-el, .dw-hk")?.classList.add("nein");
            x.focus();
          }
          p.scrollIntoView({ block: "nearest" });
        };
        const fehlt = F.teile.findIndex(
          x => (x.pflicht || typVon(F, x, W)?.pflicht) && !String(werte[x.feld] || "").trim(),
        );
        if (fehlt >= 0)
          return sag(`Bitte fülle „${esc(F.teile[fehlt].text || F.teile[fehlt].feld)}“ aus.`, fehlt);
        const trag = bank => {
          const blatt = Z().blatt;
          if (blatt === null || blatt === undefined)
            return bank.einfuegen(
              t.name,
              Object.fromEntries(Object.entries(werte).filter(([, w]) => w !== "")),
            );
          F.teile.forEach(x => {
            const i = bank.feldNr(t.name, x.feld);
            bank.aendern(t.name, blatt, i, werte[x.feld]);
          });
          return blatt;
        };
        try {
          trag(W.bank.kopie());
        } catch (f) {
          if (!(f instanceof D.Fehler)) throw f;
          const i = F.teile.findIndex(x =>
            f.feld !== undefined
              ? D.gleichName(t.felder[f.feld].name, x.feld)
              : falsch(typVon(F, x, W), werte[x.feld]),
          );
          return sag(f.satz, i);
        }
        const alt = Z().blatt;
        W.tu(() => {
          trag(W.bank);
          if (alt === null || alt === undefined) Z().werte = null;
          Z().gespeichert = (Z().gespeichert || 0) + 1;
        });
        W.melde(
          alt === null || alt === undefined
            ? `Gespeichert. In ${esc(t.name)} ${t.zeilen.length == 1 ? "steht jetzt 1 Datensatz" : `stehen jetzt ${W.bank.t(t.name).zeilen.length} Datensätze`}.`
            : "Die Änderung ist gespeichert.",
          "ja",
        );
      };
      const falsch = (f, w) => {
        try {
          D.lies(f, w);
          return false;
        } catch {
          return true;
        }
      };
    },
  };
})();

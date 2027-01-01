/* Datenwerkstatt, Teil 5: Tabellen. Sicht „Daten“ zeigt die Datensätze zum Ansehen, Eintragen und Ändern,
   Sicht „Entwurf“ die Felder mit Datentyp, Länge, Pflicht und Primärschlüssel, daneben die Klassenkarte.

   Zustand: { tabelle: "HINWEISE", sicht: "daten", wahl: null, neu: null }
     wahl   Nummer der markierten Zeile
     neu    angefangener neuer Datensatz als Liste von Texten */
(() => {
  const D = DATEN;
  const { esc, TYPEN, zeig } = D;
  const SCHLUESSEL =
    '<svg class="dw-key" viewBox="0 0 24 24" role="img" aria-label="Primärschlüssel"><circle cx="8" cy="8" r="4.5" fill="none"/><path d="m11.5 11.5 8 8m-3-3 2.5-2.5m-5.5-.500 2-2" fill="none"/></svg>';
  D.SCHLUESSELBILD = SCHLUESSEL;
  const rechts = typ =>
    D.istZahl(typ) ? ' class="zahl"' : /^(Datum|Uhrzeit)$/.test(typ) ? ' class="eng"' : "";

  // Klassenkarte: Name oben, darunter die Attribute, der Primärschlüssel ist unterstrichen
  D.klassenkarte = (t, mitTyp = true) =>
    `<div class="dw-karte"><b>${esc(t.name || "?")}</b><ul>${t.felder.map(f => `<li${f.schluessel ? ' class="dw-pk"' : ""}><span>${esc(f.name)}</span>${mitTyp ? `<small>${f.typ}</small>` : ""}</li>`).join("") || "<li><small>noch keine Attribute</small></li>"}</ul></div>`;

  // Eine fertige Tabelle als HTML, auch für Ergebnisse von Abfragen
  D.blatt = (spalten, zeilen, { grenze = 300 } = {}) =>
    `<table class="dw-t"><thead><tr>${spalten.map(s => `<th scope="col"${rechts(s.typ)}>${esc(s.name)}</th>`).join("")}</tr></thead><tbody>${zeilen
      .slice(0, grenze)
      .map(
        z =>
          `<tr>${z.map((w, i) => `<td${rechts(spalten[i].typ)}>${w === null ? '<i class="dw-leer">leer</i>' : esc(zeig(spalten[i].typ, w))}</td>`).join("")}</tr>`,
      )
      .join(
        "",
      )}</tbody></table>${zeilen.length > grenze ? `<p class="dw-mehr">Gezeigt werden die ersten ${grenze} Zeilen.</p>` : ""}`;

  const feld = (f, i, k, w = "") => {
    const gemein = `data-k="${k}" data-s="${i}" aria-label="${esc(f.name)}"`;
    if (f.typ == "Ja/Nein") return `<input type="checkbox" ${gemein}${/^ja$/i.test(w) ? " checked" : ""}>`;
    return `<input type="text" ${gemein} value="${esc(w)}" autocomplete="off" spellcheck="false"${D.istZahl(f.typ) ? ' inputmode="decimal"' : ""}${{ Datum: ' placeholder="TT.MM.JJJJ"', Uhrzeit: ' placeholder="00:00"' }[f.typ] || ""}>`;
  };

  const daten = (t, st, W) => {
    const fest = W.fest.has("daten");
    const kopf = t.felder
      .map(
        f =>
          `<th scope="col"${rechts(f.typ)}>${f.schluessel ? SCHLUESSEL : ""}${esc(f.name)}<small>${TYPEN[f.typ].bild}</small></th>`,
      )
      .join("");
    const zeilen = t.zeilen
      .map(
        (z, n) =>
          `<tr data-z="${n}"${st.wahl === n ? ' class="dw-wahl"' : ""}>${fest ? "" : `<th class="dw-griff"><button type="button" data-wahl="${n}" aria-pressed="${st.wahl === n}" aria-label="Datensatz ${n + 1} markieren"></button></th>`}${z
            .map((w, i) => {
              const f = t.felder[i];
              if (f.typ == "Ja/Nein" && !fest)
                return `<td class="mitte"><input type="checkbox" data-k="z${n}.${i}" data-z="${n}" data-s="${i}" aria-label="${esc(f.name)}"${w ? " checked" : ""}></td>`;
              return `<td${rechts(f.typ)}${fest || f.typ == "AutoWert" ? "" : ` tabindex="${n || t.felder.findIndex(x => x.typ != "AutoWert") != i ? -1 : 0}"`} data-s="${i}">${w === null ? "" : esc(zeig(f.typ, w))}</td>`;
            })
            .join("")}</tr>`,
      )
      .join("");
    const neu = fest
      ? ""
      : `<tr class="dw-neu"><th class="dw-griff"><span aria-hidden="true">✱</span></th>${t.felder
          .map((f, i) =>
            f.typ == "AutoWert"
              ? '<td class="zahl"><i class="dw-leer">(neu)</i></td>'
              : `<td${f.typ == "Ja/Nein" ? ' class="mitte"' : ""}>${feld(f, i, "neu" + i, st.neu?.[i] || "")}</td>`,
          )
          .join("")}</tr>`;
    return `<div class="dw-rolle" data-rollt="daten"><table class="dw-t${fest ? "" : " dw-tippen"}"><thead><tr>${fest ? "" : '<th class="dw-griff"></th>'}${kopf}</tr></thead><tbody>${zeilen}${neu}</tbody></table></div>
      <p class="dw-fuss"><span>${t.zeilen.length == 1 ? "1 Datensatz" : t.zeilen.length + " Datensätze"}</span>${fest ? "" : `<button type="button" data-nach-unten>Neuer Datensatz</button>${t.zeilen[st.wahl ?? -1] ? '<button type="button" data-loeschen>Datensatz löschen</button>' : ""}${t.zeilen.length < 4 ? '<span class="dw-rat">Unten eintragen, dann Enter drücken.</span>' : ""}`}</p>`;
  };

  const entwurf = (t, st, W) => {
    const typen = Object.keys(TYPEN);
    return `<div class="dw-entwurf"><div class="dw-rolle" data-rollt="entwurf"><table class="dw-e"><thead><tr><th scope="col">Feldname</th><th scope="col">Datentyp</th><th scope="col">Länge</th><th scope="col">Pflicht</th><th scope="col">Schlüssel</th><th><span class="dw-nurton">Ändern</span></th></tr></thead><tbody>${t.felder
      .map(
        (f, i) =>
          `<tr data-f="${i}"><td><input type="text" data-k="f${i}.name" data-was="name" value="${esc(f.name)}" aria-label="Name von Feld ${i + 1}" autocomplete="off" spellcheck="false" maxlength="40"></td><td><select data-k="f${i}.typ" data-was="typ" aria-label="Datentyp von ${esc(f.name)}">${typen.map(n => `<option${n == f.typ ? " selected" : ""}>${n}</option>`).join("")}</select></td><td>${f.typ == "Text" ? `<input type="text" inputmode="numeric" data-k="f${i}.laenge" data-was="laenge" value="${f.laenge || ""}" aria-label="Höchstens so viele Zeichen in ${esc(f.name)}" placeholder="–" maxlength="4">` : ""}</td><td class="mitte"><input type="checkbox" data-k="f${i}.pflicht" data-was="pflicht"${f.pflicht || f.schluessel ? " checked" : ""}${f.schluessel ? " disabled" : ""} aria-label="${esc(f.name)} ist Pflicht"></td><td class="mitte"><button type="button" class="dw-schluessel" data-k="f${i}.schluessel" data-was="schluessel" aria-pressed="${!!f.schluessel}" aria-label="${esc(f.name)} als Primärschlüssel" title="Primärschlüssel">${SCHLUESSEL}</button></td><td class="dw-knopfe"><button type="button" data-hoch="${i}" aria-label="${esc(f.name)} nach oben"${i ? "" : " disabled"}>↑</button><button type="button" data-weg="${i}" aria-label="${esc(f.name)} entfernen">×</button></td></tr>`,
      )
      .join(
        "",
      )}<tr class="dw-neu"><td><input type="text" data-k="neu.name" data-neufeld placeholder="neues Feld" aria-label="Name des neuen Feldes" autocomplete="off" spellcheck="false" maxlength="40"></td><td colspan="5"><span class="dw-rat">Namen eintippen, Enter drücken, dann den Datentyp wählen.</span></td></tr></tbody></table></div>${D.klassenkarte(t)}</div>`;
  };

  D.TEILE.tabelle = {
    name: "Tabelle",
    bild: '<rect x="3" y="4" width="18" height="16" rx="2" fill="none"/><path d="M3 9.5h18M3 14.5h18M9.5 4v16" fill="none"/>',
    neu: W => ({ tabelle: W.bank.tabellen[0]?.name || "", sicht: "daten", wahl: null, neu: null }),

    html(st, W) {
      const t = W.bank.t(st.tabelle) || W.bank.tabellen[0];
      if (t) st.tabelle = t.name;
      const darfEntwurf = !W.fest.has("entwurf");
      if (!t || st.anlegen)
        return `<form class="dw-anlegen" data-anlegen><p><label for="dw-name">Wie soll die Tabelle heißen?</label></p><p><input id="dw-name" type="text" data-k="anlegen" value="${esc(st.entwurfName || "")}" autocomplete="off" spellcheck="false" maxlength="40"> <button>Tabelle anlegen</button>${t ? ' <button type="button" data-doch>Abbrechen</button>' : ""}</p><p class="dw-rat">Üblich sind Großbuchstaben, zum Beispiel KUNDEN oder BUECHER.</p></form>`;
      if (!darfEntwurf) st.sicht = "daten";
      const mehrere = W.bank.tabellen.length > 1 || W.frei;
      const kopf = `<div class="dw-kopf">${
        mehrere
          ? `<select data-k="tabelle" data-tabelle aria-label="Tabelle">${W.bank.tabellen.map(x => `<option${x == t ? " selected" : ""}>${esc(x.name)}</option>`).join("")}</select>`
          : `<b class="dw-tname">${esc(t.name)}</b>`
      }${darfEntwurf ? `<div class="dw-umschalter" role="group" aria-label="Ansicht"><button type="button" data-sicht="daten" aria-pressed="${st.sicht == "daten"}">Daten</button><button type="button" data-sicht="entwurf" aria-pressed="${st.sicht == "entwurf"}">Entwurf</button></div>` : ""}${W.frei ? '<span class="dw-luft"></span><button type="button" data-neue>Neue Tabelle</button><button type="button" data-tweg>Tabelle löschen</button>' : ""}</div>`;
      return kopf + (st.sicht == "entwurf" ? entwurf(t, st, W) : daten(t, st, W));
    },

    an(raum, st, W) {
      const t = W.bank.t(st.tabelle);
      const q = x => raum.querySelector(x);
      const neu = (f, m) => W.tu(f, m);

      /* ---------- Neue Tabelle ---------- */
      const a = q("[data-anlegen]");
      if (a) {
        a.onsubmit = e => {
          e.preventDefault();
          const n = a.querySelector("input").value;
          neu(() => {
            st = W.st.tabelle;
            const x = W.bank.neueTabelle(n.trim().replace(/\s+/g, "_"));
            Object.assign(st, {
              tabelle: x.name,
              sicht: "entwurf",
              anlegen: false,
              entwurfName: "",
              wahl: null,
              neu: null,
            });
          });
        };
        const d = q("[data-doch]");
        if (d) d.onclick = () => W.oeffne("tabelle", s => (s.anlegen = false));
        return;
      }

      raum.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        if (k.dataset.sicht)
          return W.oeffne("tabelle", s => Object.assign(s, { sicht: k.dataset.sicht, wahl: null }));
        if (k.dataset.neue !== undefined) return W.oeffne("tabelle", s => (s.anlegen = true));
        if (k.dataset.tweg !== undefined)
          return W.frage(
            `Soll die Tabelle ${esc(t.name)} mit ${t.zeilen.length} Datensätzen wirklich weg?`,
            "Ja, löschen",
            () =>
              neu(() => {
                W.bank.weg(t.name);
                Object.assign(W.st.tabelle, { tabelle: "", wahl: null, neu: null });
              }),
          );
        if (k.dataset.wahl) {
          const n = +k.dataset.wahl;
          return W.oeffne("tabelle", s => (s.wahl = s.wahl === n ? null : n));
        }
        if (k.dataset.nachUnten !== undefined) {
          const r = q(".dw-rolle");
          r.scrollTop = r.scrollHeight;
          return q(".dw-neu input")?.focus();
        }
        if (k.dataset.loeschen !== undefined)
          return neu(() => {
            W.bank.loeschen(st.tabelle, W.st.tabelle.wahl);
            W.st.tabelle.wahl = null;
          });
        if (k.dataset.weg) {
          const i = +k.dataset.weg;
          const voll = t.zeilen.some(z => z[i] !== null);
          const los = () => neu(() => W.bank.feldWeg(st.tabelle, i));
          return voll
            ? W.frage(
                `In „${esc(t.felder[i].name)}“ stehen schon Werte. Sie gehen mit verloren.`,
                "Feld trotzdem entfernen",
                los,
              )
            : los();
        }
        if (k.dataset.hoch)
          return neu(() => W.bank.feldVerschieben(st.tabelle, +k.dataset.hoch, +k.dataset.hoch - 1));
        if (k.dataset.was == "schluessel") {
          const i = +k.closest("tr").dataset.f;
          return neu(() => {
            const x = W.bank.t(st.tabelle);
            const an = !x.felder[i].schluessel;
            x.felder.forEach(
              (f, j) => j != i && f.schluessel && W.bank.feldAendern(x, j, { schluessel: false }),
            );
            W.bank.feldAendern(x, i, { schluessel: an });
          });
        }
      };

      const wahl = q("[data-tabelle]");
      if (wahl)
        wahl.onchange = () =>
          W.oeffne("tabelle", s => Object.assign(s, { tabelle: wahl.value, wahl: null, neu: null }));

      /* ---------- Entwurf ---------- */
      if (st.sicht == "entwurf") {
        raum.onchange = e => {
          const f = e.target.closest("[data-was]");
          if (!f) return;
          const i = +f.closest("tr").dataset.f;
          const was = f.dataset.was;
          if (was == "name" && f.value.trim() == t.felder[i].name) return;
          const wert =
            was == "pflicht"
              ? f.checked
              : was == "laenge"
                ? f.value.trim()
                  ? Math.max(1, parseInt(f.value, 10) || 0)
                  : undefined
                : was == "name"
                  ? f.value.trim().replace(/\s+/g, "_")
                  : f.value;
          const aendere = zwingen => W.bank.feldAendern(W.st.tabelle.tabelle, i, { [was]: wert }, zwingen);
          try {
            W.bank.kopie().feldAendern(t.name, i, { [was]: wert });
          } catch (x) {
            if (x.schlecht) {
              W.male();
              return W.frage(x.satz, "Trotzdem ändern, diese Werte werden leer", () =>
                neu(() => aendere(true)),
              );
            }
          }
          neu(() => aendere());
        };
        const n = q("[data-neufeld]");
        const dazu = () => {
          const name = n.value.trim().replace(/\s+/g, "_");
          if (!name) return;
          n.value = "";
          if (neu(() => W.bank.neuesFeld(W.st.tabelle.tabelle, { name, typ: "Text" })))
            W.el.querySelector(`[data-k="f${W.bank.t(st.tabelle).felder.length - 1}.typ"]`)?.focus();
        };
        n.onkeydown = e => {
          if (e.key != "Enter") return;
          e.preventDefault();
          dazu();
        };
        n.onchange = dazu;
        return;
      }

      /* ---------- Daten ---------- */
      if (W.fest.has("daten")) return;
      const tafel = q(".dw-t");
      raum.onchange = e => {
        const f = e.target;
        if (f.type == "checkbox" && f.dataset.z)
          neu(() => W.bank.aendern(st.tabelle, +f.dataset.z, +f.dataset.s, f.checked));
      };
      // Eine Zelle zum Schreiben öffnen
      const schreib = (td, text) => {
        if (!td || td.querySelector("input") || !td.hasAttribute("tabindex")) return;
        const [z, i] = [+td.parentElement.dataset.z, +td.dataset.s];
        const f = t.felder[i];
        const alt = zeig(f.typ == "Währung" ? "Kommazahl" : f.typ, t.zeilen[z][i]);
        td.style.width = td.offsetWidth + "px";
        td.innerHTML = feld(f, i, "zelle", text ?? alt);
        td.classList.add("dw-offenzelle");
        const x = td.firstChild;
        x.focus();
        if (text === undefined) x.select();
        else if (x.type == "text") x.setSelectionRange(text.length, text.length);
        let zu = false;
        const fertig = (speichern, weiter) => {
          if (zu) return;
          zu = true;
          const neuerText = x.value;
          if (!speichern || neuerText == alt) {
            W.male();
          } else if (!neu(() => W.bank.aendern(st.tabelle, z, i, neuerText)) && weiter) {
            // Mit Enter bleibt die Zelle offen, damit man den Fehler gleich verbessern kann
            const m = W.el.querySelector(".dw-meldung").innerHTML;
            schreibIn(W, z, i, neuerText);
            W.el.querySelector(".dw-meldung").innerHTML = m;
            return;
          }
          if (weiter)
            W.el
              .querySelector(
                `.dw-raum tr[data-z="${z + (weiter == "unten" ? 1 : 0)}"] td[data-s="${weiter == "rechts" ? i + 1 : i}"]`,
              )
              ?.focus();
        };
        x.onkeydown = e => {
          e.stopPropagation();
          if (e.key == "Enter") fertig(true, "unten");
          else if (e.key == "Tab" && !e.shiftKey) fertig(true, "rechts");
          else if (e.key == "Escape") fertig(false, "hier");
          else return;
          e.preventDefault();
        };
        x.onblur = () => setTimeout(() => x.isConnected && fertig(true));
      };
      const schreibIn = (W, z, i, text) =>
        W.el
          .querySelector(`.dw-raum tr[data-z="${z}"] td[data-s="${i}"]`)
          ?.dispatchEvent(new CustomEvent("dw-schreib", { detail: text, bubbles: true }));
      tafel.addEventListener("dw-schreib", e => schreib(e.target, e.detail));
      tafel.addEventListener("click", e => {
        const td = e.target.closest("td[tabindex]");
        if (td && !e.target.closest("input")) schreib(td);
      });
      tafel.addEventListener("keydown", e => {
        const td = e.target.closest("td[tabindex]");
        if (!td || e.target != td) return;
        const zeile = td.parentElement;
        const dort = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
        if (dort) {
          const r = dort[0] ? (dort[0] > 0 ? zeile.nextElementSibling : zeile.previousElementSibling) : zeile;
          const c = r?.querySelector(`td[data-s="${+td.dataset.s + dort[1]}"][tabindex]`);
          c?.focus();
          e.preventDefault();
          e.stopPropagation();
        } else if (e.key == "Enter" || e.key == "F2") {
          schreib(td);
          e.preventDefault();
        } else if (e.key.length == 1 && !e.ctrlKey && !e.metaKey) {
          schreib(td, e.key);
          e.preventDefault();
        }
      });

      // Letzte Zeile: ein neuer Datensatz
      const n = q(".dw-neu");
      const werte = () =>
        t.felder.map((f, i) => {
          const x = n.querySelector(`[data-s="${i}"]`);
          return !x ? undefined : x.type == "checkbox" ? (x.checked ? "Ja" : "Nein") : x.value;
        });
      const voll = L => L.some((w, i) => w && t.felder[i].typ != "Ja/Nein") || L.includes("Ja");
      n.addEventListener("input", () => (W.st.tabelle.neu = werte()));
      const speichern = () => {
        const L = werte();
        if (!voll(L)) return;
        const L2 = L.map(w => (w === "" ? null : w));
        try {
          const probe = W.bank.kopie();
          probe.einfuegen(t.name, L2);
        } catch (f) {
          W.st.tabelle.neu = L;
          W.melde(f);
          n.querySelectorAll("input").forEach(x =>
            x.classList.toggle(
              "nein",
              f.feld === +x.dataset.s || (f.feld === undefined && falsch(t.felder[x.dataset.s], x.value)),
            ),
          );
          n.querySelector("input.nein")?.focus();
          return;
        }
        neu(() => {
          W.bank.einfuegen(t.name, L2);
          W.st.tabelle.neu = null;
        });
        const r = W.el.querySelector(".dw-rolle");
        r.scrollTop = r.scrollHeight;
        W.el.querySelector(".dw-neu input")?.focus();
      };
      const falsch = (f, w) => {
        try {
          D.lies(f, w);
          return false;
        } catch {
          return true;
        }
      };
      n.addEventListener("keydown", e => {
        e.stopPropagation();
        if (e.key == "Enter") {
          e.preventDefault();
          speichern();
        }
      });
    },
  };
})();

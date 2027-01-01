/* Datenwerkstatt, Teil 8: Berichte. Links stellt man ein, rechts sieht man sofort das Blatt Papier. Ein Bericht ändert nie Daten,
   er zeigt sie nur schön geordnet zum Lesen und Drucken.

   In der Datenbank: berichte: [{ name, quelle: "HINWEISE" oder Name einer gespeicherten Abfrage, titel, spalten: ["Tag", "Zeit"],
                                  gruppe: "Ort", ordnung: [{ feld: "Zeit", ab: false }], zaehl: true, rechne: "SUM" oder "AVG",
                                  rechnefeld: "Preis", fuss: "…", stand: true }]
   Zustand: { nr: 0 } */
(() => {
  const D = DATEN;
  const { esc, zeig, gleichName } = D;

  // Woher kommen die Daten? Erst wird unter den gespeicherten Abfragen gesucht, dann unter den Tabellen
  D.quelle = (bank, name) => {
    const a = bank.abfragen.find(x => gleichName(x.name, name));
    return D.sql(bank.kopie(), a ? a.sql : `SELECT * FROM [${name}]`);
  };
  D.quellen = bank => [
    ...bank.tabellen.map(t => [t.name, "Tabelle " + t.name]),
    ...bank.abfragen.map(a => [a.name, "Abfrage " + a.name]),
  ];

  /* Der fertige Bericht als HTML, für die Vorschau und für den Drucker */
  D.berichtBild = (B, bank) => {
    const E = D.quelle(bank, B.quelle);
    const nr = n => E.spalten.findIndex(s => gleichName(s.name, n));
    const spalten = (B.spalten || []).map(nr).filter(i => i >= 0);
    const g = B.gruppe ? nr(B.gruppe) : -1;
    const r = B.rechne && B.rechnefeld ? nr(B.rechnefeld) : -1;
    const O = [
      ...(g >= 0 ? [{ i: g }] : []),
      ...(B.ordnung || []).filter(o => o.feld).map(o => ({ i: nr(o.feld), ab: o.ab })),
    ].filter(o => o.i >= 0);
    const Z = E.zeilen
      .map((z, n) => [z, n])
      .sort(([a, x], [b, y]) => {
        for (const o of O) {
          const v = D.vergleiche(a[o.i], b[o.i]);
          if (v) return o.ab ? -v : v;
        }
        return x - y;
      })
      .map(x => x[0]);
    const zeigt = spalten.filter(i => i != g);
    const kopf = `<thead><tr>${zeigt.map(i => `<th scope="col"${D.istZahl(E.spalten[i].typ) ? ' class="zahl"' : ""}>${esc(E.spalten[i].name)}</th>`).join("")}</tr></thead>`;
    const tafel = L =>
      zeigt.length
        ? `<table>${kopf}<tbody>${L.map(z => `<tr>${zeigt.map(i => `<td${D.istZahl(E.spalten[i].typ) ? ' class="zahl"' : ""}>${esc(zeig(E.spalten[i].typ, z[i]))}</td>`).join("")}</tr>`).join("")}</tbody></table>`
        : "";
    const fuss = (L, wo) => {
      const S = [];
      if (B.zaehl) S.push(`${wo}: ${L.length == 1 ? "1 Datensatz" : L.length + " Datensätze"}`);
      if (r >= 0) {
        const W = L.map(z => z[r]).filter(w => typeof w == "number");
        const sum = W.reduce((a, b) => a + b, 0);
        const wert =
          B.rechne == "AVG"
            ? W.length
              ? Math.round((sum / W.length) * 100) / 100
              : null
            : Math.round(sum * 100) / 100;
        S.push(
          `${B.rechne == "AVG" ? "Durchschnitt" : "Summe"} ${esc(E.spalten[r].name)}: ${zeig(E.spalten[r].typ == "Währung" ? "Währung" : "Kommazahl", wert)}`,
        );
      }
      return S.length ? `<p class="dw-summe">${S.join(" &nbsp; ")}</p>` : "";
    };
    let mitte;
    if (g >= 0) {
      const M = new Map();
      Z.forEach(z => M.set(JSON.stringify(z[g]), [...(M.get(JSON.stringify(z[g])) || []), z]));
      mitte =
        [...M.values()]
          .map(
            L =>
              `<section><h4>${esc(zeig(E.spalten[g].typ, L[0][g]) || "(leer)")}</h4>${tafel(L)}${fuss(L, "Anzahl")}</section>`,
          )
          .join("") + (M.size > 1 ? `<div class="dw-gesamt">${fuss(Z, "Insgesamt")}</div>` : "");
    } else mitte = Z.length ? tafel(Z) + fuss(Z, "Insgesamt") : "";
    return `<article class="dw-bericht"><header><h3>${esc(B.titel || "Ohne Titel")}</h3>${B.stand ? `<small>Stand: ${new Date().toLocaleDateString("de-DE")}</small>` : ""}</header>${Z.length ? mitte || "" : "<p>Hier sind keine Datensätze.</p>"}${Z.length && !zeigt.length && g < 0 ? "<p>Wähle links aus, welche Spalten im Bericht stehen sollen.</p>" : ""}${B.fuss ? `<footer>${esc(B.fuss)}</footer>` : ""}</article>`;
  };

  const wahl = (L, jetzt, was, name) =>
    `<label>${name}<select data-k="r.${was}" data-r="${was}">${L.map(([w, t]) => `<option value="${esc(w)}"${w == (jetzt || "") ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;

  D.TEILE.bericht = {
    name: "Bericht",
    bild: '<path d="M6 3h9l4 4v14H6z" fill="none"/><path d="M15 3v4h4M9 11h7M9 14.5h7M9 18h4" fill="none"/>',
    neu: () => ({ nr: 0 }),

    html(st, W) {
      const B = W.bank.berichte[st.nr];
      if (!B)
        return `<form class="dw-anlegen" data-neubericht><p><label for="dw-bq">Aus welchen Daten soll der Bericht entstehen?</label></p><p><select id="dw-bq" data-k="bq">${D.quellen(
          W.bank,
        )
          .map(([w, t]) => `<option value="${esc(w)}">${esc(t)}</option>`)
          .join(
            "",
          )}</select> <button>Bericht anlegen</button>${W.bank.berichte.length ? ' <button type="button" data-doch>Abbrechen</button>' : ""}</p></form>`;
      let E, bild;
      try {
        E = D.quelle(W.bank, B.quelle);
        bild = D.berichtBild(B, W.bank);
      } catch (f) {
        if (!(f instanceof D.Fehler)) throw f;
        E = { spalten: [] };
        bild = `<p class="dw-still">${f.satz}</p>`;
      }
      const felder = E.spalten.map(s => [s.name, s.name]);
      const zahlen = E.spalten.filter(s => D.istZahl(s.typ) && s.typ != "AutoWert").map(s => s.name);
      const kopf = `<div class="dw-kopf">${W.bank.berichte.length > 1 || W.frei ? `<select data-k="bwahl" data-bwahl aria-label="Bericht">${W.bank.berichte.map((x, i) => `<option value="${i}"${i == st.nr ? " selected" : ""}>${esc(x.titel || "Bericht " + (i + 1))}</option>`).join("")}</select>` : `<b class="dw-tname">Bericht</b>`}<span class="dw-luft"></span>${W.frei ? '<button type="button" data-bneu>Neuer Bericht</button><button type="button" data-bweg>Löschen</button>' : ""}${W.s.pruefung ? "" : '<button type="button" data-druck>Drucken</button>'}</div>`;
      return `${kopf}<div class="dw-bentwurf"><div class="dw-eig" data-rollt="eig">
        ${wahl(D.quellen(W.bank), B.quelle, "quelle", "Daten aus")}
        <label>Überschrift<input type="text" data-k="r.titel" data-r="titel" value="${esc(B.titel || "")}" maxlength="70" autocomplete="off"></label>
        <div class="dw-feldwahl"><span>Spalten</span><div class="dw-chips">${felder.map(([f]) => `<button type="button" data-spalte="${esc(f)}" aria-pressed="${B.spalten.some(x => gleichName(x, f))}">${esc(f)}</button>`).join("")}</div></div>
        ${wahl([["", "nicht gruppieren"], ...felder], B.gruppe, "gruppe", "Gruppieren nach")}
        <div class="dw-zwei dw-ordnung">${wahl([["", "nicht sortieren"], ...felder], B.ordnung?.[0]?.feld, "sort", "Sortieren nach")}${wahl(
          [
            ["", "aufsteigend"],
            ["ab", "absteigend"],
          ],
          B.ordnung?.[0]?.ab ? "ab" : "",
          "ab",
          "Richtung",
        )}</div>
        ${
          B.ordnung?.[0]
            ? `<div class="dw-zwei dw-ordnung">${wahl([["", "–"], ...felder], B.ordnung[1]?.feld, "dann", "Dann nach")}${wahl(
                [
                  ["", "aufsteigend"],
                  ["ab", "absteigend"],
                ],
                B.ordnung[1]?.ab ? "ab" : "",
                "dannab",
                "Richtung",
              )}</div>`
            : ""
        }
        <label class="dw-hk"><input type="checkbox" data-k="r.zaehl" data-r="zaehl"${B.zaehl ? " checked" : ""}> Datensätze zählen</label>
        ${
          zahlen.length
            ? `<div class="dw-zwei">${wahl(
                [
                  ["", "nichts"],
                  ["SUM", "Summe"],
                  ["AVG", "Durchschnitt"],
                ],
                B.rechne,
                "rechne",
                "Ausrechnen",
              )}${wahl([["", "–"], ...zahlen.map(z => [z, z])], B.rechnefeld, "rechnefeld", "von Spalte")}</div>`
            : ""
        }
        <label class="dw-hk"><input type="checkbox" data-k="r.stand" data-r="stand"${B.stand ? " checked" : ""}> Datum von heute</label>
        <label>Fußzeile<input type="text" data-k="r.fuss" data-r="fuss" value="${esc(B.fuss || "")}" maxlength="90" autocomplete="off"></label>
      </div><div class="dw-rolle dw-papierrolle" data-rollt="papier">${bild}</div></div>`;
    },

    an(raum, st, W) {
      const q = x => raum.querySelector(x);
      const n = q("[data-neubericht]");
      if (n) {
        n.onsubmit = e => {
          e.preventDefault();
          const quelle = n.querySelector("select").value;
          W.tu(() => {
            W.bank.berichte.push({
              quelle,
              titel: "",
              spalten: [],
              gruppe: "",
              ordnung: [],
              zaehl: false,
              fuss: "",
            });
            W.st.bericht.nr = W.bank.berichte.length - 1;
          });
        };
        const d = q("[data-doch]");
        if (d) d.onclick = () => W.oeffne("bericht", s => (s.nr = 0));
        return;
      }
      const B = () => W.bank.berichte[W.st.bericht.nr];
      const nimm = x => {
        const b = B();
        const w = x.type == "checkbox" ? x.checked : x.value;
        const was = x.dataset.r;
        const O = b.ordnung || [];
        if (was == "sort") b.ordnung = w ? [{ feld: w, ab: !!O[0]?.ab }, ...O.slice(1)] : [];
        else if (was == "dann") b.ordnung = w ? [O[0], { feld: w, ab: !!O[1]?.ab }] : O.slice(0, 1);
        else if (was == "ab" || was == "dannab")
          b.ordnung = O.map((o, i) => (i == (was == "ab" ? 0 : 1) ? { ...o, ab: w == "ab" } : o));
        else b[was] = w;
        if (was == "quelle")
          Object.assign(b, { spalten: [], gruppe: "", ordnung: [], rechne: "", rechnefeld: "" });
      };
      raum.onclick = e => {
        const k = e.target.closest("button");
        if (!k) return;
        const d = k.dataset;
        if (d.spalte)
          return W.tu(() => {
            const b = B();
            const da = b.spalten.some(x => gleichName(x, d.spalte));
            b.spalten = da ? b.spalten.filter(x => !gleichName(x, d.spalte)) : [...b.spalten, d.spalte];
            const R = D.quelle(W.bank, b.quelle).spalten.map(s => s.name);
            b.spalten.sort((x, y) => R.indexOf(x) - R.indexOf(y));
          });
        if (d.druck !== undefined) return D.drucke(D.berichtBild(B(), W.bank), B().titel || "Bericht");
        if (d.bneu !== undefined) return W.oeffne("bericht", s => (s.nr = -1));
        if (d.bweg !== undefined)
          return W.frage("Soll dieser Bericht weg? Die Daten bleiben.", "Ja, löschen", () =>
            W.tu(() => {
              W.bank.berichte.splice(W.st.bericht.nr, 1);
              W.st.bericht.nr = 0;
            }),
          );
      };
      const bw = q("[data-bwahl]");
      if (bw) bw.onchange = () => W.oeffne("bericht", s => (s.nr = +bw.value));
      const eig = q(".dw-eig");
      eig.onchange = e =>
        e.target.matches("[data-r]:is(select, [type=checkbox])") && W.tu(() => nimm(e.target));
      eig.oninput = e => {
        if (!e.target.matches("[data-r][type=text]")) return;
        nimm(e.target);
        q(".dw-papierrolle").innerHTML = D.berichtBild(B(), W.bank);
        W.pruefe();
        W.merke();
      };
    },
  };
})();

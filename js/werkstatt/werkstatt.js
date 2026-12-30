/* Rahmen für die Vektorwerkstatt (vektor.js), die Pixelwerkstatt (pixel.js) und die Webwerkstatt (web.js):
   ein Fenster über der Stunde mit Menü, Werkzeugleiste, Zeichenfläche, Seitenleiste und Auftragsleiste.
   Öffnen: WERKSTATT.oeffne({art: "vektor", "pixel" oder "web", schluessel: Name der Zeichnung, start:
   Vorlage, auftraege: [...], ziel: Vorlage, zurueck: Text, gut: Funktion}).
   Ein Auftrag: {t: Text, tipp: [Texte], zeig: [Knöpfe, die blinken], p: [Bedingungen, die das Programm
   prüft], ziel: Vorlage}. Ohne p meldet man den Auftrag selbst als fertig.
   Einfacher Modus für Anfänger: nur: ["pinsel", "m-farben", "b-groesse", "r-ebenen", "eneu"] zeigt nur diese
   Werkzeuge, Menüs, Menüeinträge, Reiter und Knöpfe. frisch: ["pinsel"] klebt ein Schild „neu“ daran.
   bildFertig: Funktion, sie bekommt beim Schließen das fertige Bild (für den Rahmen in Modul 1.5).
   Leistungsnachweis: pruefung: {nr, schritte: [Texte], haken: [], speichern: Funktion, leer: Funktion} zeigt unten
   alle Schritte auf einmal, ohne Tipps und ohne zu sagen, ob etwas stimmt. geaendert: Funktion, sie läuft nach jeder
   Änderung. zielbild: Adresse eines Bildes statt einer Vorlage. Siehe pruefung.js.
   Die Zeichnungen bleiben nur im Arbeitsspeicher, bis die Seite geschlossen wird. Es wird nichts auf dem
   Gerät oder im Internet gespeichert. */
const WERKSTATT = (() => {
  const v = 'class="v"';
  const n = 'fill="none"';

  const SYM = {
    auswahl: '<path d="M8 3l16 14-8 .6 4.6 9-4 2-4.4-9.2L7 25z"/>',
    knoten: `<path d="M6 25Q8 9 26 7" ${n}/><path ${v} d="M2.5 21.5h7v7h-7zM22.5 3.5h7v7h-7z"/><circle cx="11" cy="12" r="3.2"/>`,
    rechteck: '<path d="M4 8h24v17H4z"/>',
    ellipse: '<ellipse cx="16" cy="16" rx="13" ry="10"/>',
    stern: '<path d="M16 3l3.9 8.7 9.5 1-7.1 6.4 2 9.3-8.3-4.7-8.3 4.7 2-9.3-7.1-6.4 9.5-1z"/>',
    kurve: `<path d="M5 27l3-12 9.5-7.5 7 7L17 24z"/><path d="M5 27l8.5-8.5" ${n}/><circle ${v} cx="15" cy="17" r="2"/><path ${v} d="M18.5 6l3-3 7.5 7.5-3 3z"/>`,
    freihand: `<path d="M4 28l2-8L21 5l6 6-15 15z"/><path d="M18 8l6 6M6 20l6 6" ${n}/><path ${v} d="M4 28l1-4 3 3z"/>`,
    text: `<path ${v} d="M5 5h22v7h-3q0-4-4-4h-1.5v14q0 3 3 3v2.5h-11V25q3 0 3-3V8H12q-4 0-4 4H5z"/>`,
    pipette: `<path d="M5 27l1.5-6L17 10.5l4.5 4.5L11 25.5z"/><path ${v} d="M15 8.5l8.5 8.5 2-2-2-2 3-3a3.5 3.5 0 0 0-5-5l-3 3-2-2z"/>`,
    hand: '<path d="M10 17V8a2.2 2.2 0 0 1 4.3 0v5V6a2.2 2.2 0 0 1 4.3 0v7V8a2.2 2.2 0 0 1 4.3 0v7-3a2 2 0 0 1 4 0v8q0 8.5-8.5 8.5H17q-4 0-6.5-4L5 17q1-3.5 5 0z"/>',
    rueck: `<path d="M6 13h13a7 7 0 0 1 0 14h-6" ${n}/><path d="M12 6l-7 7 7 7" ${n}/>`,
    vor: `<path d="M26 13H13a7 7 0 0 0 0 14h6" ${n}/><path d="M20 6l7 7-7 7" ${n}/>`,
    plus: `<path d="M16 5v22M5 16h22" ${n}/>`,
    minus: `<path d="M5 16h22" ${n}/>`,
    blatt: `<path d="M8 4h16v24H8z"/><path d="M3 9V4h1M29 9V4h-1M3 23v5h1M29 23v5h-1" ${n}/>`,
    doppelt: `<path d="M4 4h16v16H4z"/><path ${v} d="M12 12h16v16H12z"/>`,
    muell: `<path d="M7 10h18l-2 18H9z"/><path d="M4 9h24M12 9V5h8v4M13 14l.6 9M19 14l-.6 9" ${n}/>`,
    gruppe: `<path d="M7 7h11v9H7zM14 13h11v12H14z"/><path d="M3 7V3h4M25 3h4v4M29 25v4h-4M7 29H3v-4" ${n}/>`,
    einzeln: `<path d="M3 5h12v10H3zM17 17h12v10H17z"/><path d="M20 7l5 5M25 7l-5 5" ${n}/>`,
    spiegelh: `<path d="M13 6v20H3z"/><path ${v} d="M19 6v20h10z"/><path d="M16 2v28" ${n} stroke-dasharray="3 3"/>`,
    spiegelv: `<path d="M6 13h20V3z"/><path ${v} d="M6 19h20v10z"/><path d="M2 16h28" ${n} stroke-dasharray="3 3"/>`,
    drehl: `<path d="M12 14h16v14H12z"/><path d="M22 8A10 10 0 0 0 5 16v3M1 15l4 5 5-5" ${n}/>`,
    drehr: `<path d="M4 14h16v14H4z"/><path d="M10 8a10 10 0 0 1 17 8v3M31 15l-4 5-5-5" ${n}/>`,
    hoch: `<path d="M4 18h24v9H4z"/><path ${v} d="M16 3l8 9H8z"/>`,
    runter: `<path d="M4 5h24v9H4z"/><path ${v} d="M16 29l8-9H8z"/>`,
    oben: `<path d="M4 20h24v8H4z"/><path ${v} d="M16 7l8 9H8z"/><path d="M6 4h20" ${n}/>`,
    unten: `<path d="M4 4h24v8H4z"/><path ${v} d="M16 25l8-9H8z"/><path d="M6 28h20" ${n}/>`,
    links: `<path d="M4 3v26" ${n}/><path d="M8 7h19v7H8z"/><path ${v} d="M8 18h11v7H8z"/>`,
    mitteh: `<path d="M16 3v26" ${n}/><path d="M5 7h22v7H5z"/><path ${v} d="M10 18h12v7H10z"/>`,
    rechts: `<path d="M28 3v26" ${n}/><path d="M5 7h19v7H5z"/><path ${v} d="M13 18h11v7H13z"/>`,
    obenan: `<path d="M3 4h26" ${n}/><path d="M7 8h7v19H7z"/><path ${v} d="M18 8h7v11h-7z"/>`,
    mittev: `<path d="M3 16h26" ${n}/><path d="M7 5h7v22H7z"/><path ${v} d="M18 10h7v12h-7z"/>`,
    untenan: `<path d="M3 28h26" ${n}/><path d="M7 5h7v19H7z"/><path ${v} d="M18 13h7v11h-7z"/>`,
    verteilh: `<path d="M3 8h5v16H3zM24 8h5v16h-5z"/><path ${v} d="M13.5 8h5v16h-5z"/>`,
    verteilv: `<path d="M8 3h16v5H8zM8 24h16v5H8z"/><path ${v} d="M8 13.5h16v5H8z"/>`,
    kranz: `<circle cx="16" cy="5.5" r="3.5"/><circle cx="26" cy="13" r="3.5"/><circle cx="22" cy="25" r="3.5"/><circle cx="10" cy="25" r="3.5"/><circle cx="6" cy="13" r="3.5"/><path ${v} d="M15 14h2v5h-2z"/><path ${v} d="M13.5 15.5h5v2h-5z"/>`,
    inpfad: `<path d="M3 5h11v11H3z"/><path d="M12 21q3 6 9 5 7-1 7-8 0-6-6-7" ${n}/><path ${v} d="M9 18h6v6H9zM18 23h6v6h-6zM19 8h6v6h-6z"/>`,
    plusform: '<path d="M4 4h15v9h9v15H13v-9H4z"/>',
    minusform: `<path d="M4 4h15v9h-6v6H4z"/><path d="M13 13h15v15H13z" ${n} stroke-dasharray="3 3"/>`,
    schnittform: `<path d="M4 4h15v15H4zM13 13h15v15H13z" ${n} stroke-dasharray="3 3"/><path ${v} d="M13 13h6v6h-6z"/>`,
    xorform: '<path d="M4 4h15v9h-6v6H4zM19 13h9v15H13v-9h6z"/>',
    teilform: `<path d="M4 4h15v15H4z"/><path ${v} d="M14 14h5v5h-5z"/><path d="M13 13v15h15V13z" ${n} stroke-dasharray="3 3"/>`,
    kombi: `<path fill-rule="evenodd" d="M4 4h24v24H4zM11 11h10v10H11z"/>`,
    zerlegen: `<path d="M3 10h9v12H3zM20 10h9v12h-9z"/><path d="M16 4v24" ${n} stroke-dasharray="3 3"/>`,
    einfach: `<path d="M3 23q4-14 8-6t8-6 10-3" ${n}/><path ${v} d="M1 20h5v5H1zM26 5h5v5h-5z"/>`,
    kplus: `<path d="M3 22q8-14 26-12" ${n}/><path ${v} d="M9 11h7v7H9z"/><path d="M22 18v10M17 23h10" ${n}/>`,
    kminus: `<path d="M3 22q8-14 26-12" ${n}/><path d="M9 11h7v7H9z"/><path d="M17 23h10" ${n}/>`,
    kteil: `<path d="M2 22q4-7 9-9M21 10q4-1 9 0" ${n}/><path ${v} d="M8 9h6v6H8zM18 7h6v6h-6z"/><path d="M13 20l6 7M19 20l-6 7" ${n}/>`,
    kzusammen: `<path d="M2 22q7-12 14-13t14 1" ${n}/><path ${v} d="M12.5 5.5h7v7h-7z"/><path d="M8 25h16M12 21l-4 4 4 4M20 21l4 4-4 4" ${n}/>`,
    kecke: `<path d="M3 26L16 8l13 18" ${n}/><path ${v} d="M12.5 5h7v7h-7z"/>`,
    krund: `<path d="M3 27Q6 9 16 9t13 18" ${n}/><path d="M5 9h14" ${n}/><circle cx="4" cy="9" r="2.5"/><circle cx="21" cy="9" r="2.5"/><path ${v} d="M9.5 5.5h7v7h-7z"/>`,
    ksymm: `<path d="M3 27Q6 9 16 9t13 18" ${n}/><path d="M5 9h22" ${n}/><circle cx="4" cy="9" r="2.5"/><circle cx="28" cy="9" r="2.5"/><path ${v} d="M12.5 5.5h7v7h-7z"/>`,
    sgerade: `<path d="M6 25L26 7" ${n}/><path ${v} d="M2.5 21.5h7v7h-7zM22.5 3.5h7v7h-7z"/>`,
    skurve: `<path d="M6 25Q6 7 26 7" ${n}/><path ${v} d="M2.5 21.5h7v7h-7zM22.5 3.5h7v7h-7z"/>`,
    auge: `<path d="M2 16Q9 6 16 6t14 10Q23 26 16 26T2 16z"/><circle ${v} cx="16" cy="16" r="4.5"/>`,
    augezu: `<path d="M2 14q7 9 14 9t14-9M6 20l-3 4M16 23v5M26 20l3 4" ${n}/>`,
    schloss: `<path d="M10 15v-5a6 6 0 0 1 12 0v5" ${n}/><path ${v} d="M6 15h20v13H6z"/>`,
    offen: `<path d="M10 15v-5a6 6 0 0 1 11.5-2.5" ${n}/><path d="M6 15h20v13H6z"/>`,
    stift: `<path d="M5 27l2-7L21 6l5 5-14 14z"/>`,
    raster: `<path d="M4 4h24v24H4zM4 12h24M4 20h24M12 4v24M20 4v24"/>`,
    magnet: `<path d="M5 4h8v13a3 3 0 0 0 6 0V4h8v13a11 11 0 0 1-22 0z"/><path ${v} d="M5 4h8v5H5zM19 4h8v5h-8z"/>`,
    bewegen: `<path d="M16 3v26M3 16h26M11.5 7.5L16 3l4.5 4.5M11.5 24.5L16 29l4.5-4.5M7.5 11.5L3 16l4.5 4.5M24.5 11.5L29 16l-4.5 4.5" ${n}/>`,
    skalieren: `<path d="M4 14h14v14H4z"/><path d="M15 17L28 4M19 4h9v9" ${n}/><path ${v} d="M2 26h4v4H2zM2 12h4v4H2zM16 26h4v4h-4z"/>`,
    wrechteck: `<path d="M4 7h24v18H4z" ${n} stroke-dasharray="4 3"/>`,
    wellipse: `<ellipse cx="16" cy="16" rx="13" ry="10" ${n} stroke-dasharray="4 3"/>`,
    lasso: `<path d="M10 23Q2 19 5 11 9 3 19 5t10 9q-1 8-11 9-6 .5-8-2 0-4 4-3 3 3-1 9" ${n} stroke-dasharray="5 2.5"/>`,
    zauber: `<path d="M4 25l13-13 3 3L7 28z"/><path d="M22 3v7M18.5 6.5h7M27 14v5M24.5 16.5h5M12 3v5M9.5 5.5h5" ${n}/>`,
    pixelstift: `<path d="M4 20h8v8H4z"/><path ${v} d="M12 12h8v8h-8z"/><path d="M20 4h8v8h-8z"/>`,
    pinsel: `<path d="M13 17L26 3q4 1 2 5L16 20z"/><path ${v} d="M4 28q4-1 4-6 1-5 6-4 4 4 0 8-4 4-10 2z"/>`,
    radierer: `<path d="M3 20L18 5l10 9-14 14H9z"/><path ${v} d="M11 12l10 9-7 7H9l-6-8z"/><path d="M14 28h15" ${n}/>`,
    fuellen: `<path d="M5 17L16 6l11 11-10 10z"/><path ${v} d="M7 17h18l-8 9z"/><path d="M12 10l-3-7" ${n}/><path ${v} d="M28 20q4 6 0 7t0-7z"/>`,
    verlauf: `<path d="M4 6h24v20H4z"/><path ${v} d="M4 6h5v20H4zM11 6h3v20h-3zM17 6h2v20h-2zM23 6h1v20h-1z"/>`,
    klon: `<path ${v} d="M5 21h22v6H5z"/><path d="M13 21q1-6-1-9a5.5 5.5 0 1 1 8 0q-2 3-1 9z"/>`,
    schere: `<path d="M9 2v21h21M2 9h21v21" ${n}/>`,
    maske: `<path d="M3 6h26v20H3z"/><circle ${v} cx="16" cy="16" r="6.5"/>`,
    bild: `<path d="M3 5h26v22H3z"/><path ${v} d="M5 25l7-10 5 6 4-5 6 9z"/><circle ${v} cx="22" cy="10.5" r="2.5"/>`,
  };

  const sym = k => `<svg class="sy" viewBox="0 0 32 32" aria-hidden="true">${SYM[k] || ""}</svg>`;

  const mach = html => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };

  const sauber = t =>
    String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);

  // Knopf mit Zeichen. k = Name, unter dem die Aufträge ihn blinken lassen können
  const knopf = ({ k, s, name, taste, klein, text }) => {
    const b = mach(
      `<button type="button" class="wk${text ? " mit" : ""}" data-k="${k}">${s ? sym(s) : ""}${text ? `<span>${text}</span>` : ""}</button>`,
    );
    b.title = name + (taste ? ` (${taste})` : "");
    if (!text) b.setAttribute("aria-label", name);
    return b;
  };

  const zahlText = w => (Number.isFinite(w) ? String(Math.round(w * 100) / 100).replace(".", ",") : "");

  // Zahlenfeld: Eingabe mit Enter oder beim Verlassen, Pfeiltasten ändern um 1 (mit Umschalt um 10)
  function zahl({ k, name, wert, einheit = "", min = -1e5, max = 1e5, schritt = 1, breit = 66 }, tu) {
    const l = mach(
      `<label class="wzahl" data-k="${k}"><span>${name}</span><input type="text" inputmode="decimal" autocomplete="off" style="width:${breit}px" aria-label="${name}">${einheit ? `<i>${einheit}</i>` : ""}</label>`,
    );
    const f = l.querySelector("input");
    const lies = () => {
      const w = parseFloat(f.value.replace(",", ".").replace("−", "-"));
      return Number.isFinite(w) ? Math.min(max, Math.max(min, w)) : null;
    };
    let alt = "";
    const ab = () => {
      const w = lies();
      if (w != null && zahlText(w) != alt) {
        tu(w);
        alt = zahlText(w);
        f.value = alt;
      } else {
        f.value = alt;
      }
    };
    f.onfocus = () => {
      alt = f.value;
      f.select();
    };
    f.onchange = ab;
    f.onkeydown = e => {
      if (e.key == "Enter") {
        ab();
        if (f.closest("dialog")) {
          f.select();
        } else {
          f.closest(".ws")?.focus({ preventScroll: true });
        }
        e.preventDefault();
      } else if (e.key == "Escape") {
        f.value = alt;
        f.blur();
      } else if (e.key == "ArrowUp" || e.key == "ArrowDown") {
        const w = (lies() ?? 0) + (e.key == "ArrowUp" ? 1 : -1) * schritt * (e.shiftKey ? 10 : 1);
        f.value = zahlText(Math.min(max, Math.max(min, w)));
        ab();
        e.preventDefault();
      }
      e.stopPropagation();
    };
    l.setze = w => {
      if (document.activeElement != f || !l.isConnected) {
        f.value = zahlText(w);
        alt = f.value;
      } else if (lies() != null && zahlText(lies()) == f.value && f.value == alt) {
        f.value = zahlText(w);
        alt = f.value;
      }
    };
    l.setze(wert);
    return l;
  }

  // Schieberegler. tu(wert, fertig): fertig ist wahr, wenn man loslässt
  function regler({ k, name, wert, min = 0, max = 100, schritt = 1, einheit = "" }, tu) {
    const l = mach(
      `<label class="wregler" data-k="${k}"><span>${name}</span><input type="range" min="${min}" max="${max}" step="${schritt}"><output></output></label>`,
    );
    const f = l.querySelector("input");
    const o = l.querySelector("output");
    const zeig = () => (o.textContent = zahlText(+f.value) + einheit);
    f.oninput = () => {
      zeig();
      tu(+f.value, false);
    };
    f.onchange = () => tu(+f.value, true);
    l.setze = w => {
      f.value = w;
      zeig();
    };
    l.setze(wert);
    return l;
  }

  const PALETTE = [
    "#000000",
    "#4d4d4d",
    "#808080",
    "#b3b3b3",
    "#e6e6e6",
    "#ffffff",
    "#7a4a21",
    "#d9a066",
    "#c8102e",
    "#f04e3e",
    "#f58220",
    "#ffb81c",
    "#ffe14d",
    "#b9e38c",
    "#4caf50",
    "#1f6b0f",
    "#0b6e6e",
    "#4fc3d9",
    "#8ed6f8",
    "#1a6fb8",
    "#123a7a",
    "#6a4bc4",
    "#cdbcf3",
    "#e868a2",
  ];

  const hex = ([r, g, b]) => "#" + [r, g, b].map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

  // Farbwähler mit Palette, Reglern für Rot, Grün, Blau und Hexcode. tu(farbe, fertig)
  function farbwahl({ keine }, tu) {
    const e = mach(
      `<div class="wfarbe"><div class="palette" role="group" aria-label="Palette">${PALETTE.map(c => `<button type="button" style="background:${c}" data-c="${c}" aria-label="Farbe ${c}" title="${c}"></button>`).join("")}</div>${["Rot", "Grün", "Blau"].map((f, i) => `<label class="rgb"><span>${f[0]}</span><input type="range" min="0" max="255" aria-label="${f}"><input type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="${f} von 0 bis 255" data-k="${"rgb"[i]}"></label>`).join("")}<div class="wreihe"><label class="wzahl"><span>Hex</span><input type="text" maxlength="7" autocomplete="off" spellcheck="false" style="width:84px" data-k="hex" aria-label="Hexcode"></label>${keine ? `<button type="button" class="wk mit ohnefarbe" data-k="keine"><span>${keine}</span></button>` : ""}</div></div>`,
    );
    const R = [...e.querySelectorAll("[type=range]")];
    const Z = [...e.querySelectorAll(".rgb [type=text]")];
    const H = e.querySelector("[data-k=hex]");
    let F = "#000000";
    const zeig = () => {
      const c = rgb(F);
      R.forEach((r, i) => {
        r.value = c[i];
        const a = [...c];
        const b = [...c];
        a[i] = 0;
        b[i] = 255;
        r.style.setProperty("--v", `linear-gradient(90deg,${hex(a)},${hex(b)})`);
        if (document.activeElement != Z[i]) Z[i].value = c[i];
      });
      if (document.activeElement != H) H.value = F.toUpperCase();
      e.querySelectorAll(".palette button").forEach(b =>
        b.setAttribute("aria-pressed", b.dataset.c == F && !e.classList.contains("ohne")),
      );
    };
    const neu = (f, fertig) => {
      F = f;
      e.classList.remove("ohne");
      zeig();
      tu(F, fertig);
    };
    e.querySelector(".palette").onclick = x => {
      const c = x.target.dataset.c;
      if (c) neu(c, true);
    };
    R.forEach((r, i) => {
      r.oninput = () => {
        const c = rgb(F);
        c[i] = +r.value;
        neu(hex(c), false);
      };
      r.onchange = () => tu(F, true);
    });
    Z.forEach((z, i) => {
      z.onfocus = () => z.select();
      z.oninput = () => {
        const w = parseInt(z.value, 10);
        if (w >= 0 && w <= 255) {
          const c = rgb(F);
          c[i] = w;
          neu(hex(c), true);
        }
      };
      z.onblur = zeig;
      z.onkeydown = x => {
        if (x.key == "Enter") z.blur();
        if (x.key == "ArrowUp" || x.key == "ArrowDown") {
          const c = rgb(F);
          c[i] = Math.min(255, Math.max(0, c[i] + (x.key == "ArrowUp" ? 1 : -1)));
          z.value = c[i];
          neu(hex(c), true);
          x.preventDefault();
        }
        x.stopPropagation();
      };
    });
    H.oninput = () => {
      const w = "#" + H.value.replace(/[^0-9a-f]/gi, "");
      if (w.length == 7) neu(w.toLowerCase(), true);
    };
    H.onblur = zeig;
    H.onkeydown = x => {
      if (x.key == "Enter") H.blur();
      x.stopPropagation();
    };
    const ohne = e.querySelector(".ohnefarbe");
    if (ohne) {
      ohne.onclick = () => {
        e.classList.add("ohne");
        zeig();
        tu(null, true);
      };
    }
    e.setze = f => {
      e.classList.toggle("ohne", !f);
      if (f) F = f;
      zeig();
      ohne?.setAttribute("aria-pressed", !f);
    };
    return e;
  }

  function speichere(blob, name) {
    const a = document.createElement("a");
    const u = URL.createObjectURL(blob);
    a.href = u;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2e4);
  }

  const groesse = b =>
    b < 1000
      ? b + " Byte"
      : b < 1e6
        ? (b / 1000).toFixed(b < 1e4 ? 1 : 0).replace(".", ",") + " kB"
        : (b / 1e6).toFixed(1).replace(".", ",") + " MB";

  // Lädt ein Bild aus einer Datei oder Adresse
  const ladeBild = q =>
    new Promise((ja, nein) => {
      const b = new Image();
      b.onload = () => ja(b);
      b.onerror = () => nein(new Error("Bild kann nicht geöffnet werden"));
      if (typeof q == "string") {
        b.src = q;
      } else {
        const u = URL.createObjectURL(q);
        b.src = u;
        b.addEventListener("load", () => setTimeout(() => URL.revokeObjectURL(u), 1e3));
      }
    });

  function dateiwahl(typen, tu) {
    const f = mach(`<input type="file" accept="${typen}" hidden>`);
    document.body.append(f);
    f.onchange = () => {
      if (f.files[0]) tu(f.files[0]);
      f.remove();
    };
    f.addEventListener("cancel", () => f.remove());
    f.click();
  }

  // ZIP-Archive schreiben (ohne Kompression) und lesen. L: [[Name, Bytes], ...]
  const CRC = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[i] = c;
    }
    return d => {
      let c = ~0;
      for (const b of d) c = t[(c ^ b) & 255] ^ (c >>> 8);
      return ~c >>> 0;
    };
  })();

  function zip(L, typ = "application/zip") {
    const T = [];
    const V = [];
    let o = 0;
    const enc = new TextEncoder();
    const z = (...a) => {
      const b = new Uint8Array(a.reduce((s, [n]) => s + n, 0));
      const v = new DataView(b.buffer);
      let i = 0;
      for (const [n, w] of a) {
        if (n == 2) {
          v.setUint16(i, w, true);
        } else {
          v.setUint32(i, w, true);
        }
        i += n;
      }
      return b;
    };
    for (const [n, d] of L) {
      const k = enc.encode(n);
      const c = CRC(d);
      const kopf = [
        [2, 20],
        [2, /[^ -~]/.test(n) ? 0x800 : 0],
        [2, 0],
        [2, 0],
        [2, 0x5a21],
        [4, c],
        [4, d.length],
        [4, d.length],
        [2, k.length],
        [2, 0],
      ];
      T.push(z([4, 0x04034b50], ...kopf), k, d);
      V.push(z([4, 0x02014b50], [2, 20], ...kopf, [2, 0], [2, 0], [2, 0], [4, 0], [4, o]), k);
      o += 30 + k.length + d.length;
    }
    const g = V.reduce((s, b) => s + b.length, 0);
    return new Blob(
      [...T, ...V, z([4, 0x06054b50], [2, 0], [2, 0], [2, L.length], [2, L.length], [4, g], [4, o], [2, 0])],
      { type: typ },
    );
  }

  async function entzippe(f) {
    const d = new Uint8Array(await f.arrayBuffer());
    const v = new DataView(d.buffer);
    const R = {};
    let i = d.length - 22;
    while (i >= 0 && v.getUint32(i, true) != 0x06054b50) i--;
    if (i < 0) throw 0;
    let p = v.getUint32(i + 16, true);
    for (let n = v.getUint16(i + 10, true); n > 0; n--) {
      const m = v.getUint16(p + 10, true);
      const g = v.getUint32(p + 20, true);
      const k = v.getUint16(p + 28, true);
      const o = v.getUint32(p + 42, true);
      const name = new TextDecoder().decode(d.subarray(p + 46, p + 46 + k));
      const a = o + 30 + v.getUint16(o + 26, true) + v.getUint16(o + 28, true);
      let b = new Blob([d.subarray(a, a + g)]);
      if (m == 8) {
        b = await new Response(b.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob();
      }
      R[name] = b;
      p += 46 + k + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return R;
  }

  /* ---------- Das Fenster ---------- */
  const PROG = {};
  const dateien = {};
  let offen = null;
  let vorher = null;

  function rahmen(prog) {
    const e =
      mach(`<div class="ws ws-${prog.art}" role="dialog" aria-modal="true" aria-label="${prog.titel}" tabindex="-1">
  <header class="ws-kopf"><button type="button" class="ws-weg"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M27 16H6M14 7l-9 9 9 9"/></svg><span></span></button><b class="ws-titel">${prog.titel}</b><nav class="ws-menue" aria-label="Menü"></nav><div class="ws-rechts"></div></header>
  <div class="ws-optionen" role="toolbar" aria-label="Einstellungen"></div>
  <div class="ws-leib"><nav class="ws-werkzeuge" aria-label="Werkzeuge"></nav><div class="ws-buehne"></div><aside class="ws-seite" aria-label="Eigenschaften"><div class="ws-reiter" role="tablist"></div><div class="ws-tafel"></div></aside><button type="button" class="ws-klappe" aria-expanded="false">Farbe, Ebenen …</button></div>
  <footer class="ws-auftrag"></footer><div class="ws-melde" role="status" hidden></div></div>`);
    const q = s => e.querySelector(s);
    const W = {
      e,
      kopf: q(".ws-kopf"),
      menue: q(".ws-menue"),
      rechts: q(".ws-rechts"),
      opt: q(".ws-optionen"),
      werkzeuge: q(".ws-werkzeuge"),
      buehne: q(".ws-buehne"),
      reiter: q(".ws-reiter"),
      tafel: q(".ws-tafel"),
      auftrag: q(".ws-auftrag"),
    };
    let zeit;
    W.melde = (t, lang) => {
      const m = q(".ws-melde");
      m.textContent = t;
      m.hidden = false;
      clearTimeout(zeit);
      zeit = setTimeout(() => (m.hidden = true), lang > 1 ? lang : lang ? 7000 : 3600);
    };
    q(".ws-weg").onclick = () => prog.fragZu?.() || schliesse();
    q(".ws-klappe").onclick = x => {
      const a = e.classList.toggle("seite-auf");
      x.currentTarget.setAttribute("aria-expanded", a);
      x.currentTarget.textContent = a ? "Schließen" : "Farbe, Ebenen …";
    };
    // Reiter der Seitenleiste
    const T = {};
    W.neuerReiter = (k, name, inhalt) => {
      const b = mach(`<button type="button" role="tab" data-k="r-${k}">${name}</button>`);
      const d = mach(`<div role="tabpanel" hidden></div>`);
      d.append(...[].concat(inhalt));
      b.onclick = () => W.zeigReiter(k);
      W.reiter.append(b);
      W.tafel.append(d);
      T[k] = { b, d };
    };
    W.zeigReiter = k => {
      W.offenerReiter = k;
      for (const [n, t] of Object.entries(T)) {
        t.b.setAttribute("aria-selected", n == k);
        t.d.hidden = n != k;
      }
      prog.reiter?.(k);
    };
    // Aufklappmenü: Einträge [Name, Taste, Funktion, k] oder "-"
    W.neuesMenue = (name, L) => {
      const m = mach(
        `<div class="menue"><button type="button" aria-haspopup="true" aria-expanded="false" data-k="m-${name.toLowerCase()}">${name}</button><div class="liste" hidden></div></div>`,
      );
      const b = m.firstElementChild;
      const l = m.lastElementChild;
      // Im einfachen Modus fehlen die Einträge, die noch nicht dran waren
      m.eintraege = () => {
        const E = typeof L == "function" ? L() : L;
        if (!W.nur || W.nur.has(b.dataset.k)) return E;
        const R = E.filter(i => i == "-" || W.nur.has(i[3]) || immer(i[3]));
        const da = i => i != "-";
        return R.filter(
          (i, j) => da(i) || (R.slice(0, j).some(da) && R.slice(j + 1).some(da) && da(R[j + 1])),
        );
      };
      const auf = x => {
        W.menue.querySelectorAll(".menue").forEach(o => {
          o.lastElementChild.hidden = true;
          o.firstElementChild.setAttribute("aria-expanded", false);
        });
        l.hidden = !x;
        b.setAttribute("aria-expanded", x);
        if (x) {
          l.replaceChildren(
            ...m.eintraege().map(i => {
              if (i == "-") return document.createElement("hr");
              const p = mach(
                `<button type="button" data-k="${i[3] || ""}"><span>${i[0]}</span>${i[1] ? `<kbd>${i[1]}</kbd>` : ""}</button>`,
              );
              if (!i[2]) p.disabled = true;
              p.onclick = () => {
                auf(false);
                i[2]();
              };
              return p;
            }),
          );
          const r = b.getBoundingClientRect();
          l.style.left = Math.max(4, Math.min(r.left, innerWidth - l.offsetWidth - 8)) + "px";
          l.style.top = r.bottom + 2 + "px";
          if (auf.zeig) puls(auf.zeig);
        }
      };
      b.onclick = () => auf(l.hidden);
      m.addEventListener("pointerenter", () => {
        if ([...W.menue.querySelectorAll(".liste")].some(x => !x.hidden) && l.hidden) auf(true);
      });
      W.menue.append(m);
      (W.menues = W.menues || {})[name] = auf;
      return auf;
    };
    W.menuesZu = () => Object.values(W.menues || {}).forEach(f => f(false));
    e.addEventListener(
      "pointerdown",
      x => {
        if (!x.target.closest(".menue")) W.menuesZu();
      },
      true,
    );
    // Einstellfeld an Stelle der Seitenleiste (für Filter und Korrekturen)
    W.feld = ({ titel, inhalt, ok = "Anwenden", ab, fertig }) => {
      W.feldZu?.();
      const d = mach(
        `<div class="ws-feld"><h2>${titel}</h2><div class="fi"></div><div class="wreihe"><button type="button" class="wk mit haupt" data-k="ok"><span>${ok}</span></button><button type="button" class="wk mit" data-k="ab"><span>Abbrechen</span></button></div></div>`,
      );
      d.querySelector(".fi").append(...inhalt);
      const zu = () => {
        d.remove();
        e.classList.remove("feld-auf");
        W.feldZu = null;
      };
      d.querySelector("[data-k=ok]").onclick = () => {
        zu();
        fertig();
      };
      d.querySelector("[data-k=ab]").onclick = () => {
        zu();
        ab?.();
      };
      q(".ws-seite").append(d);
      e.classList.add("feld-auf");
      W.feldZu = () => {
        zu();
        ab?.();
      };
      d.querySelector("input,select,button")?.focus({ preventScroll: true });
      return d;
    };
    // Fenster in der Mitte
    W.dialog = ({ titel, inhalt, knoepfe }) => {
      const d = mach(
        `<dialog class="ws-dialog"><h2>${titel}</h2><div class="di"></div><div class="wreihe"></div></dialog>`,
      );
      d.querySelector(".di").append(...[].concat(inhalt).map(x => (typeof x == "string" ? mach(x) : x)));
      for (const [t, f, haupt] of knoepfe) {
        const b = mach(
          `<button type="button" class="wk mit${haupt ? " haupt" : ""}"><span>${t}</span></button>`,
        );
        b.onclick = () => {
          if (f?.() !== false) d.close();
        };
        d.lastElementChild.append(b);
      }
      d.addEventListener("close", () => d.remove());
      d.addEventListener("keydown", x => x.stopPropagation());
      e.append(d);
      d.showModal();
      return d;
    };
    // Merktasten Strg und Umschalt zum Antippen (für Tablets), leuchten auch bei der echten Taste
    W.strg = W.shift = false;
    const mt = mach(
      `<div class="ws-tasten"><button type="button" class="wk mit" data-k="strg" aria-pressed="false"><span><b>Strg</b> <i></i></span></button><button type="button" class="wk mit" data-k="umschalt" aria-pressed="false"><span><b>Umschalt</b> <i></i></span></button></div>`,
    );
    W.buehne.append(mt);
    W.tasten = mt;
    const [ts, tu] = mt.children;
    ts.onclick = () => {
      W.strg = !W.strg;
      W.zeigTasten();
    };
    tu.onclick = () => {
      W.shift = !W.shift;
      W.zeigTasten();
    };
    let es = false;
    let eu = false;
    W.zeigTasten = () => {
      ts.setAttribute("aria-pressed", W.strg || es);
      tu.setAttribute("aria-pressed", W.shift || eu);
    };
    W.echteTasten = x => {
      es = x.ctrlKey || x.metaKey;
      eu = x.shiftKey;
      W.zeigTasten();
    };
    W.tastenText = (a, b) => {
      ts.querySelector("i").textContent = a || "";
      tu.querySelector("i").textContent = b || "";
      ts.hidden = !a;
      tu.hidden = !b;
    };
    W.ziel = mach(
      `<div class="ws-ziel" hidden><button type="button" aria-expanded="true">Ziel</button><canvas></canvas></div>`,
    );
    W.buehne.append(W.ziel);
    W.ziel.firstElementChild.onclick = x => {
      const a = W.ziel.classList.toggle("zu");
      x.currentTarget.setAttribute("aria-expanded", !a);
    };
    e.addEventListener("keydown", x => {
      W.echteTasten(x);
      if (x.key == "Escape") {
        W.menuesZu();
        if (e.classList.contains("feld-auf")) {
          W.feldZu();
          x.stopPropagation();
          return;
        }
      }
      if (
        x.target.closest("input:not([type=range]):not([type=checkbox]),textarea,select,dialog") &&
        x.key != "Escape"
      ) {
        x.stopPropagation();
        return;
      }
      if (x.target.closest("[type=range]") && /^Arrow|Home|End|Page/.test(x.key)) {
        x.stopPropagation();
        return;
      }
      if (!pruefungsTaste(x)) prog.taste?.(x);
      x.stopPropagation();
    });
    e.addEventListener("keyup", x => {
      W.echteTasten(x);
      prog.tasteHoch?.(x);
    });
    e.addEventListener("contextmenu", x => {
      if (x.target.closest(".ws-buehne")) x.preventDefault();
    });
    return W;
  }

  /* ---------- Einfacher Modus ---------- */
  const immer = k => k == "d-start" || (k == "d-export" && !offen?.p.pruefung); // diese Menüeinträge gibt es immer
  const FREI = ["r-farbe", "r-code"]; // in diesen Reitern bleibt alles stehen
  function vereinfache(W, p) {
    const nur = (W.nur = p.nur ? new Set(p.nur) : null);
    const weg = k => !!nur && !nur.has(k);
    const war = W.e.classList.contains("einfach");
    W.e.classList.toggle("einfach", !!nur);
    if (!nur && !war) return;
    [...W.werkzeuge.children].forEach(b => {
      b.hidden = weg(b.dataset.k);
      b.classList.toggle("frisch", !!p.frisch?.includes(b.dataset.k));
    });
    W.menue.querySelectorAll(".menue").forEach(m => {
      m.hidden = !!nur && !m.eintraege().length;
      m.firstElementChild.classList.toggle("frisch", !!p.frisch?.includes(m.firstElementChild.dataset.k));
    });
    [...W.reiter.children].forEach((r, i) => {
      r.hidden = weg(r.dataset.k);
      const d = W.tafel.children[i];
      if (FREI.includes(r.dataset.k)) return;
      d.querySelectorAll("[data-k]").forEach(b => {
        if (!b.closest(".ebenen")) b.hidden = weg(b.dataset.k);
      });
      d.querySelectorAll(".block").forEach(
        x => (x.hidden = !!nur && [...x.querySelectorAll("[data-k]")].every(b => b.hidden)),
      );
    });
    // Ohne sichtbare Reiter braucht es keine Leiste
    W.reiter.classList.toggle(
      "allein",
      [...W.reiter.children].every(r => r.hidden),
    );
  }

  // Elemente blinken lassen; liegt eines in einem Reiter oder Menü, wird zuerst dieser Reiter geöffnet
  function puls(L) {
    const W = offen.prog.W;
    offen.prog.vorPuls?.(L);
    for (const k of [].concat(L)) {
      let el = W.e.querySelector(`[data-k="${k}"]`);
      const p = el?.closest("[role=tabpanel]");
      if (p?.hidden) {
        const i = [...W.tafel.children].indexOf(p);
        W.reiter.children[i]?.click();
      }
      if (
        el &&
        !el.offsetParent &&
        W.e.querySelector(".ws-klappe").offsetParent &&
        !W.e.classList.contains("seite-auf")
      ) {
        el = W.e.querySelector(".ws-klappe");
      }
      if (el) {
        el.classList.remove("puls");
        void el.offsetWidth;
        el.classList.add("puls");
        el.scrollIntoView({ block: "nearest", inline: "nearest" });
        setTimeout(() => el.classList.remove("puls"), 4200);
      }
    }
  }

  /* ---------- Aufträge ---------- */
  const stand = p =>
    (p.stand = dateien[p.schluessel].staende[p.id || "-"] =
      dateien[p.schluessel].staende[p.id || "-"] || { n: 0, ok: [], taten: [] });

  // Im Leistungsnachweis: alle Schritte auf einmal. Wer will, hakt sie selbst ab, das zählt aber nicht
  function pruefungsleiste(el, p) {
    const { nr, schritte, haken } = p.pruefung;
    el.hidden = false;
    el.classList.remove("geloest");
    el.innerHTML = `<p class="pl-nr">Aufgabe ${nr}</p><ol class="pl-schritte" style="--n:${schritte.length}">${schritte.map((t, i) => `<li><button type="button" aria-pressed="${!!haken[i]}" title="Selbst abhaken">${haken[i] ? '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 17l7 7L27 8"/></svg>' : i + 1}</button><span>${t}</span></li>`).join("")}</ol><div class="pl-ende"><p class="pl-zeit" role="timer"></p><button type="button" class="wk mit haupt"><span>Fertig</span></button></div>`;
    el.querySelectorAll("li button").forEach(
      (b, i) =>
        (b.onclick = () => {
          haken[i] = !haken[i];
          pruefungsleiste(el, p);
          el.querySelectorAll("li button")[i].focus();
        }),
    );
    el.querySelector(".pl-ende button").onclick = () => schliesse();
    p.pruefung.uhr?.();
  }

  // Strg+S speichert im Leistungsnachweis die ganze Prüfung. Fremde Dateien kann man dort nicht öffnen
  function pruefungsTaste(e) {
    if (!offen?.p.pruefung || !(e.ctrlKey || e.metaKey) || e.altKey) return false;
    const k = e.key.toLowerCase();
    if (!["s", "o", "e"].includes(k)) return false;
    e.preventDefault();
    if (k == "s") offen.p.pruefung.speichern();
    return true;
  }

  function auftragsleiste() {
    const { p, prog } = offen;
    const W = prog.W;
    const L = p.auftraege || [];
    W.auftrag.classList.toggle("pruefung", !!p.pruefung);
    if (p.pruefung) {
      zeigZiel(null);
      return pruefungsleiste(W.auftrag, p);
    }
    const s = stand(p);
    const a = L[s.n];
    const el = W.auftrag;
    el.hidden = !L.length;
    zeigZiel(a?.ziel ?? p.ziel);
    if (!L.length || prog.leiste?.(el, p, s)) return;
    el.classList.toggle("geloest", !!s.ok[s.n]);
    let tipp = 0;
    el.innerHTML = `<div class="tippwolke" role="status" hidden></div><button type="button" class="zr" aria-label="Voriger Auftrag"${s.n ? "" : " disabled"}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M20 6L10 16l10 10"/></svg></button><p class="nr">${s.ok[s.n] ? '<svg viewBox="0 0 32 32" aria-label="Gelöst"><path d="M6 17l7 7L27 8"/></svg>' : `<b>${s.n + 1}</b> von ${L.length}`}</p><p class="at" tabindex="-1"><span>${a.t}</span></p><div class="wreihe">${prog.wasFehlt && a.p && !s.ok[s.n] ? `<button type="button" class="wk mit wf"><span>Was fehlt?</span></button>` : ""}${a.tipp?.length || a.zeig ? `<button type="button" class="wk mit tp"><span>${a.tipp?.length ? "Tipp" : "Zeig mir"}</span></button>` : ""}<button type="button" class="wk mit haupt we"><span></span></button></div>`;
    const we = el.querySelector(".we");
    const frei = !a.p;
    const letzter = s.n == L.length - 1;
    we.classList.toggle("reif", !!s.ok[s.n] || frei);
    we.firstElementChild.textContent =
      s.ok[s.n] || frei
        ? letzter
          ? L.every((x, i) => s.ok[i] || (i == s.n && frei))
            ? p.zurueck || "Zurück zur Stunde"
            : "Zurück zur Stunde"
          : frei && !s.ok[s.n]
            ? "Fertig, weiter"
            : "Weiter"
        : letzter
          ? "Schließen"
          : "Überspringen";
    we.onclick = () => {
      if (frei && !s.ok[s.n]) {
        s.ok[s.n] = true;
        melden();
        alleFertig();
      }
      if (letzter) return schliesse();
      s.n++;
      beginne();
      auftragsleiste();
      el.querySelector(".at").focus({ preventScroll: true });
      prog.W.e.focus({ preventScroll: true });
    };
    el.querySelector(".zr").onclick = () => {
      s.n--;
      beginne();
      auftragsleiste();
    };
    // „Was fehlt?“ zeigt, welche Bedingungen schon erfüllt sind
    const wf = el.querySelector(".wf");
    if (wf) {
      wf.onclick = async () => {
        const w = el.querySelector(".tippwolke");
        const L = await prog.wasFehlt(a, s);
        if (s.ok[s.n]) return;
        if (w.classList.contains("fehlt") && !w.hidden) {
          w.hidden = true;
          return;
        }
        w.hidden = false;
        w.classList.add("fehlt");
        w.innerHTML = `<ul>${L.map(([t, ok]) => `<li class="${ok ? "ja" : "nein"}">${t}</li>`).join("")}</ul>`;
      };
    }
    const tp = el.querySelector(".tp");
    if (tp) {
      tp.onclick = () => {
        const T = a.tipp || [];
        const w = el.querySelector(".tippwolke");
        if (tipp == T.length && T.length) {
          tipp = 0;
          w.hidden = true;
          tp.firstElementChild.textContent = "Tipp";
          return;
        }
        if (T.length) {
          w.hidden = false;
          w.classList.remove("fehlt");
          w.innerHTML = (T.length > 1 ? `<b>Tipp ${tipp + 1} von ${T.length}</b> ` : "") + T[tipp];
        }
        tipp++;
        if (a.zeig && (tipp >= T.length || !T.length)) puls(a.zeig);
        tp.firstElementChild.textContent = !T.length
          ? "Zeig mir"
          : tipp < T.length
            ? "Nächster Tipp"
            : "Tipp schließen";
      };
    }
    alleFertig();
  }

  function alleFertig() {
    const { p } = offen;
    const s = stand(p);
    if (!s.ganz && p.auftraege.every((a, i) => s.ok[i])) {
      s.ganz = true;
      p.gut?.();
    }
  }

  const beginne = () => {
    const s = stand(offen.p);
    s.taten = [];
    offen.prog.auftragBeginnt?.(offen.p.auftraege[s.n]);
  };

  const melden = () => offen.p.standNeu?.(stand(offen.p));

  // Das Programm meldet jede fertige Aktion: Ist der Auftrag damit gelöst? geaendert: Die Zeichnung ist
  // anders als vorher, vor dem Schließen der Seite wird gewarnt.
  function tat(name, geaendert) {
    if (!offen) return;
    const { p, prog } = offen;
    const s = stand(p);
    const a = p.auftraege?.[s.n];
    if (geaendert) {
      dateien[p.schluessel].neu = !p.pruefung; // Im Leistungsnachweis warnt der Rahmen vor dem Schließen
      p.geaendert?.();
    }
    if (name == "neu" || name == "oeffnen") dateien[p.schluessel].neu = false;
    if (!a) return;
    if (name) s.taten.push(name);
    if (
      a.p &&
      !s.ok[s.n] &&
      a.p.every(b =>
        b.tat
          ? []
              .concat(b.tat)
              .some(t => s.taten.filter(x => x == t || x.startsWith(t + ":")).length >= (b.n || 1))
          : prog.pruefe(b, s),
      )
    ) {
      s.ok[s.n] = true;
      melden();
      auftragsleiste();
    }
  }

  function zeigZiel(z) {
    const W = offen.prog.W;
    if (offen.prog.zeigZiel) return offen.prog.zeigZiel(z);
    if (offen.p.zielbild) return zeigZielbild(offen.p.zielbild);
    W.ziel.hidden = !z;
    if (!z) return;
    W.ziel.classList.remove("zu");
    offen.prog.malZiel(z, W.ziel.querySelector("canvas"));
  }

  async function zeigZielbild(adresse) {
    const W = offen.prog.W;
    const c = W.ziel.querySelector("canvas");
    const b = await ladeBild(adresse);
    const m = Math.min(230 / b.naturalWidth, 170 / b.naturalHeight);
    c.width = b.naturalWidth * m * 2;
    c.height = b.naturalHeight * m * 2;
    c.style.width = b.naturalWidth * m + "px";
    c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
    W.ziel.hidden = false;
    W.ziel.classList.remove("zu");
  }

  async function oeffne(p) {
    const prog = PROG[p.art];
    if (!prog.W) {
      prog.W = rahmen(prog);
      prog.bau(prog.W);
    }
    if (offen) schliesse(true);
    vorher = document.activeElement;
    offen = { p, prog };
    const W = prog.W;
    W.e.querySelector(".ws-weg span").textContent = p.weg || "Zurück zur Stunde";
    document.body.append(W.e);
    document.body.classList.add("ws-offen");
    [...document.body.children].forEach(x => {
      if (x != W.e && x.tagName != "SCRIPT") x.inert = true;
    });
    let d = dateien[p.schluessel];
    if (!d) {
      d = dateien[p.schluessel] = {
        staende: {},
        inhalt: await prog.neu(p.start, p),
        name: p.name || prog.titel,
      };
      if (offen?.p != p) return;
    }
    if (!history.state?.ws) history.pushState({ ws: 1 }, "", location.href);
    vereinfache(W, p);
    await prog.oeffne(d.inhalt, p, d);
    if (offen?.p != p) return;
    auftragsleiste();
    W.e.focus({ preventScroll: true });
  }

  function schliesse(still) {
    if (!offen) return;
    const { prog, p } = offen;
    prog.schliesse?.();
    if (p.bildFertig && stand(p).ok.some(Boolean)) p.bildFertig(prog.vorschau());
    prog.W.menuesZu();
    prog.W.e.remove();
    document.body.classList.remove("ws-offen");
    [...document.body.children].forEach(x => (x.inert = false));
    offen = null;
    p.zu?.();
    if (!still) {
      vorher?.focus?.({ preventScroll: true });
      if (history.state?.ws) history.back();
    }
  }

  addEventListener("popstate", () => {
    if (!offen) return;
    if (offen.prog.fragZu?.()) {
      history.pushState({ ws: 1 }, "", location.href);
    } else {
      schliesse(true);
    }
  });

  addEventListener("hashchange", () => {
    if (offen) schliesse(true);
  });
  addEventListener("beforeunload", e => {
    if (Object.values(dateien).some(d => d.neu)) e.preventDefault();
  });

  // Tasten, die nicht im Fenster landen, trotzdem an das Programm geben (und nicht an die Seite darunter)
  addEventListener(
    "keydown",
    e => {
      if (offen && !offen.prog.W.e.contains(e.target)) {
        e.stopImmediatePropagation();
        offen.prog.W.echteTasten(e);
        if (!pruefungsTaste(e)) offen.prog.taste?.(e);
      }
    },
    true,
  );

  return {
    oeffne,
    schliesse,
    tat,
    puls,
    sym,
    SYM,
    mach,
    sauber,
    knopf,
    zahl,
    zahlText,
    regler,
    farbwahl,
    hex,
    rgb,
    PALETTE,
    speichere,
    groesse,
    ladeBild,
    dateiwahl,
    zip,
    entzippe,
    programm: p => (PROG[p.art] = p),
    dateien,

    neuAnfangen: async () => {
      const { p, prog } = offen;
      const d = dateien[p.schluessel];
      d.inhalt = await prog.neu(p.start, p);
      d.staende[p.id || "-"] = null;
      d.neu = false;
      await prog.oeffne(d.inhalt, p, d);
      if (p.pruefung) {
        p.pruefung.haken.fill(false);
        p.pruefung.leer?.();
      }
      auftragsleiste();
      melden();
    },

    gespeichert: () => {
      if (offen) dateien[offen.p.schluessel].neu = false;
    },
    geaendert: () => {
      if (offen) dateien[offen.p.schluessel].neu = true;
    },
    leiste: auftragsleiste,
    // Hinweis im offenen Fenster zeigen. Ist keines offen, kommt false zurück
    melde: (t, lang) => !!offen && (offen.prog.W.melde(t, lang), true),
    hatStart: () => !!offen?.p.start,
    p: () => offen?.p,
  };
})();

/* Zeigt den Inhalt einer Kachel Seite für Seite: immer eine Aufgabe, dann mit dem Pfeil weiter.

   Eine Seite (Folie) ist ein Objekt:
   art               bestimmt Farbe und Zeichen
   name, titel, info, bild, html
   zaehl             steht unten in der linken Spalte, zum Beispiel "Schritt 3 von 12"
   teil, von         „Aufgabe 2 von 5“, wenn ein Schritt mehrere Aufgaben hat
   g                 Seiten mit demselben g teilen sich einen Balken in der Kopfzeile
   anker             steht in der Adresse hinter dem "/"
   key, pruefbar, aktiv   für Aufgaben: Nummer, zählt mit?, Funktion zum Prüfen
   sperre            Schloss: weiter erst nach der Lösung
   tipps             Liste für den Hilfe-Knopf
   min, pdf, stopp, zusatz   links: Zeit, Arbeitsblatt, Hinweis zum Besprechen, „Für Schnelle“. pdfName ersetzt das
                             Wort Arbeitsblatt
   figur             Tier der Geschichte. Es steht links, wenn dort noch Platz ist
   neben             eigenes HTML links unter der Überschrift. Ein Knopf mit data-zu="4" springt zur Seite 4
   kurz              Name in der Liste „Diese fehlen dir noch“

   bau() bekommt basis (Adresse), titel, zur [Adresse, Name], folien, danach [Adresse, Titel, Knopf] und
   fertig (Set mit den gelösten Aufgaben). Dazu wer mag: schluss und schlussAn für die letzte Seite, einheit
   (Wort statt „Aufgaben“) und wissen (Funktion für den Knopf „Das hilft dir“).

   Die Balken oben bilden einen Berg: Mit jedem Schritt geht es höher bis zur Fahne, die Zusatzaufgaben liegen
   auf der anderen Seite. */
const FOLIEN = (() => {
  const haupt = document.querySelector("#inhalt");
  const oben = document.querySelector(".oben");
  const leiste = document.createElement("div");
  leiste.className = "leiste";
  oben.insertBefore(leiste, oben.lastElementChild);
  const z = d => `<svg class="zchn" viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;

  const ZEICHEN = {
    web: '<rect x="4" y="6" width="40" height="36" rx="4"/><path class="v" d="M4 10q0-4 4-4h32q4 0 4 4v5H4z"/><path d="M18 22l-7 6 7 6M30 22l7 6-7 6M26 20l-4 16" fill="none"/>',
    tippen:
      '<rect x="3" y="10" width="42" height="28" rx="5"/><path class="v" d="M9 16h5v5H9zM18 16h5v5h-5zM27 16h5v5h-5zM36 16h4v5h-4zM13 24h5v5h-5zM22 24h5v5h-5zM31 24h5v5h-5z"/><path d="M15 33.5h18"/>',
    vektor:
      '<path d="M8 38Q10 12 40 10" fill="none"/><path class="v" d="M3 33h10v10H3zM35 5h10v10H35z"/><path d="M13 9l14 9" fill="none" stroke-dasharray="4 3"/><circle cx="12" cy="8" r="4.5"/>',
    pixel:
      '<path d="M5 5h38v38H5z"/><path class="v" d="M5 5h13v13H5zM30 18h13v12H30zM18 30h12v13H18z"/><path d="M18 5v38M30 5v38M5 18h38M5 30h38"/>',
    video:
      '<rect x="4" y="7" width="40" height="30" rx="4"/><path class="v" d="M19 14l14 8-14 8z"/><path d="M14 43h20M24 37v6"/>',
    lies: '<path d="M24 12C18 7 10 7 5 9v29c5-2 13-2 19 3 6-5 14-5 19-3V9c-5-2-13-2-19 3z"/><path d="M24 12v29M11 17l7 1M11 25l7 1M37 17l-7 1M37 25l-7 1"/>',
    luecke:
      '<rect x="4" y="7" width="40" height="34" rx="4"/><path d="M10 17h6M38 17h-4M10 31h16"/><path class="v" d="M20 12h10v10H20zM30 26h8v10h-8z"/>',
    paare:
      '<rect x="4" y="6" width="16" height="14" rx="3"/><rect class="v" x="28" y="28" width="16" height="14" rx="3"/><path d="M12 20v8q0 7 7 7h9M23 30l6 5-6 5" fill="none"/>',
    ordnen:
      '<path d="M24 5v40M17 45h14"/><path class="v" d="M24 9h14l6 5-6 5H24z"/><path d="M24 22H10l-6 5 6 5h14z"/>',
    tabelle:
      '<rect x="4" y="7" width="40" height="34" rx="3"/><path class="v" d="M4 7h40v11H4z"/><path d="M4 29h40M17 7v34M31 7v34"/>',
    finde:
      '<circle cx="20" cy="20" r="14"/><path d="M31 31l12 12" stroke-width="6"/><path d="M13 20q1-7 8-7" fill="none"/>',
    aufgaben:
      '<path d="M8 31L31 8l9 9-23 23-13 4z"/><path d="M25 14l9 9"/><path class="v" d="M8 31l9 9-13 4z"/>',
    werkzeug: '<path d="M17 15l24 12-11 3-5 11z"/><path d="M14 4v6M4 14h6M7 7l4 4M22 6l-2 4M6 22l4-2"/>',
    blatt:
      '<rect x="6" y="4" width="28" height="40" rx="4"/><path d="M12 13h14M12 21h10M12 29h6"/><path class="v" d="M22 37l1-7 15-15 6 6-15 15z"/>',
    brett:
      '<rect x="4" y="6" width="40" height="36" rx="4"/><path d="M12 12h24v22H12z"/><path class="v" d="M2 32h44v5H2z"/><path d="M16 31V15l16 16z"/>',
    excel:
      '<rect x="4" y="6" width="40" height="30" rx="4"/><path d="M4 16h40M17 6v30M17 26h27"/><path class="v" d="M4 6h13v10H4z"/><path d="M16 43h16M24 36v7"/>',
    memo: '<rect class="v" x="5" y="6" width="22" height="30" rx="4"/><rect x="21" y="13" width="22" height="30" rx="4"/><path d="M27 28l4 4 7-8" fill="none"/>',
    schloesser:
      '<path d="M14 22v-7a10 10 0 0 1 20 0v7" fill="none"/><rect class="v" x="8" y="21" width="32" height="23" rx="5"/><path d="M24 30v6" stroke-width="5"/>',
    auftrag:
      '<path d="M5 6h26v18H17l-7 7v-7H5z"/><path class="v" d="M20 29h23V15h-6"/><path class="v" d="M31 15h12v17h-4v7l-7-7H20v-8h11z"/>',
    frei: '<rect x="6" y="5" width="30" height="38" rx="3"/><path d="M12 14h18M12 22h18M12 30h9"/><path class="v" d="M25 38l1-6 12-12 5 5-12 12z"/>',
    check:
      '<rect x="5" y="5" width="38" height="38" rx="5"/><path d="M12 16l3 3 5-6M26 16h10M12 32l3 3 5-6M26 32h10" fill="none"/>',
    heft: '<rect x="9" y="4" width="33" height="40" rx="3"/><path class="v" d="M9 7q0-3 3-3h6v40h-6q-3 0-3-3z"/><path d="M4 13h9M4 24h9M4 35h9M24 15h12M24 23h12"/>',
    python:
      '<rect x="4" y="6" width="40" height="36" rx="4"/><path class="v" d="M4 10q0-4 4-4h32q4 0 4 4v5H4z"/><path d="M11 23l6 5-6 5M22 34h12" fill="none"/>',
    bloecke:
      '<path d="M6 6h9l4 5h9l4-5h10v14H32l-4 5h-9l-4-5H6z"/><path class="v" d="M6 24h9l4 5h9l4-5h10v14H32l-4 5h-9l-4-5H6z"/>',
    ardubot:
      '<path d="M7 44V27C7 12 14 4 24 4s17 8 17 23v17l-8-6H15z"/><circle class="v" cx="17" cy="22" r="4.5"/><circle class="v" cx="31" cy="22" r="4.5"/><path d="M17 31q7 5 14 0" fill="none"/>',
    onshape:
      '<path d="M6 15L24 6l18 9v18l-18 9L6 33z"/><path class="v" d="M6 15l18 9v18L6 33z"/><path d="M24 24l18-9" fill="none"/>',
    netz: '<path d="M24 14v10M12 34v-8h24v8"/><rect class="v" x="15" y="4" width="18" height="12" rx="3"/><rect class="v" x="3" y="32" width="18" height="12" rx="3"/><rect class="v" x="27" y="32" width="18" height="12" rx="3"/>',
    ki: '<path d="M17 4v8M31 4v8M17 36v8M31 36v8M4 17h8M4 31h8M36 17h8M36 31h8"/><rect x="10" y="10" width="28" height="28" rx="6"/><circle class="v" cx="19" cy="21" r="1.6"/><circle class="v" cx="29" cy="21" r="1.6"/><path d="M18 29q6 5 12 0" fill="none"/>',
    trick: '<path d="M4 10h40v28H4z"/><path class="v" d="M17 17v14l13-7z"/><path d="M4 15h40M4 33h40M10 10v5M18 10v5M26 10v5M34 10v5M10 33v5M18 33v5M26 33v5M34 33v5" fill="none"/>',
    dreh: '<path d="M5 20h38v22H5z"/><path class="v" d="M4 13L40 4l2.500 8.500L6.500 21z"/><path d="M13 11l5 7M23 8.500l5 7M33 6l5 7M12 29h24M12 35h14" fill="none"/>',
    filmmappe:
      '<path d="M4 10h14l4 5h22v27H4z"/><path class="v" d="M10 21h28v15H10z"/><path d="M14 24.500v.1M14 28.500v.1M14 32.500v.1M34 24.500v.1M34 28.500v.1M34 32.500v.1" stroke="#fff"/><path d="M18.500 24h11v9h-11z"/>',
    daten:
      '<path d="M7 11v26c0 9 34 9 34 0V11"/><path class="v" d="M7 11c0-9 34-9 34 0 0 9-34 9-34 0z"/><path d="M7 20c0 9 34 9 34 0M7 29c0 9 34 9 34 0" fill="none"/>',
    programm:
      '<rect x="4" y="5" width="40" height="29" rx="4"/><path d="M16 43h16M24 34v9"/><path class="v" d="M20 12l13 7-6 1.6 3.6 6-3 1.8-3.6-6-4 4.4z"/>',
    abfrage: '<path class="v" d="M5 6h38L29 23v18l-10-5V23z"/>',
    bild: '<path d="M5 13h9l4-6h12l4 6h9v27H5z"/><circle class="v" cx="24" cy="26" r="8.5"/><path d="M36 19h2"/>',
    punkte:
      '<path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z"/><path class="v" d="M24 14l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/>',
    links:
      '<rect x="5" y="11" width="32" height="32" rx="4"/><path class="v" d="M27 5h16v16l-6-6-13 13-4-4 13-13z"/>',
    mappe:
      '<path d="M8 4h26q4 0 4 4v32q0 4-4 4H8z"/><path class="v" d="M8 4h8v40H8zM38 11h6v8h-6zM38 24h6v8h-6z"/><path d="M22 14h10M22 22h10"/>',
    team: '<circle class="v" cx="24" cy="13" r="7"/><path class="v" d="M12 41V34q0-10 12-10t12 10v7z"/><circle cx="8" cy="20" r="4.5"/><circle cx="40" cy="20" r="4.5"/><path d="M3 41v-6q0-6 6-7M45 41v-6q0-6-6-7" fill="none"/>',
    plan: '<rect x="6" y="4" width="36" height="40" rx="3"/><path class="v" d="M6 15h36v12H6z"/><path d="M6 15l18 12 18-12M24 27v17" fill="none"/>',
    bauen:
      '<path d="M31 5l12 12M37 11L23 25" fill="none"/><path class="v" d="M17 19l12 12-9 9q-4 4-12 4 0-8 0-12z"/><path d="M14 34l5-5" fill="none"/>',
  };

  ZEICHEN.pywerk = ZEICHEN.python;

  const PFEIL = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24h30M25 10l14 14-14 14"/></svg>';
  const SCHLOSS =
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 22v-6a9 9 0 0 1 18 0v6M10 22h28v20H10z"/></svg>';
  const GIPFEL =
    '<svg class="gipfel" viewBox="0 0 320 300" aria-hidden="true"><circle cx="262" cy="58" r="30" fill="#ffd21f"/><path d="M-10 310L58 176l40 50L168 78l62 112 28-34 74 154z" fill="#6f8796"/><path d="M168 78l38 69-17-5-15 17-13-18-22 10z" fill="#fff"/><path d="M-10 310L58 176l40 50L168 78l62 112 28-34 74 154" fill="none"/><path d="M168 80V18"/><path d="M168 20l50 15-50 17z" fill="#e8483b"/></svg>';
  const gross = matchMedia("(min-width:900px) and (min-height:520px)");
  let A = null; // was gerade gezeigt wird

  // Trennstellen für lange Wörter in der schmalen Spalte links. Nicht jeder Browser kann deutsche Wörter selbst trennen.
  const VORNE =
    "Abschluss|Achsen|Ausfüll|Bastel|Bearbeitungs|Computer|Daten|Diagramm|Exponential|Fehler|Fest(?=programm)|" +
    "Finger|Forscher|Gleichheits|Grundvor|Handlungs|Informations|Kommunikations|Kurven|Logarithmus|Medien|Objekt|" +
    "Parallel|Pausen|Potenz|Privat|Produkt|Programm(?=fenster|heft)|Proportio|Recht|Software|Stellenwert|Stichwort|" +
    "Tabellen|Tasten|Technik(?=team)|Temperatur|Textverarbeitungs|Torwand|Weihnachts|Wiederholungs|veröffent";
  const LANG = new RegExp(`<[^>]*>|(${VORNE})(?=[a-zäöüß]{4})`, "g");
  const trenn = t => t.replace(LANG, (alles, vorne) => (vorne ? vorne + "\u00AD" : alles));

  const seite =
    f => `<div class="seite"><div>${f.bild ? `<img class="titelbild" src="${f.bild}" alt="">` : f.art == "ende" ? GIPFEL : `<p class="was">${z(ZEICHEN[f.zeichen || (f.art == "film" ? "video" : f.art)] || ZEICHEN.lies)}<b>${f.name}</b></p>`}
  <h2 tabindex="-1">${trenn(f.titel)}</h2>${f.neben || ""}${f.zusatz ? `<p class="marke">${f.zusatz}</p>` : ""}${f.info ? `<p>${trenn(f.info)}</p>` : ""}${f.stopp ? `<p class="stopp"><b>Stopp!</b> ${f.stopp}</p>` : ""}${f.tipps?.length ? '<div class="tippfeld" role="status" hidden></div>' : ""}${f.figur ? `<div class="begleiter"><img src="${f.figur}" alt=""></div>` : ""}
  <div class="fuss">${f.tipps?.length ? `<button type="button" class="hilfe">${f.art == "lies" ? "Einfach erklärt" : "Hilfe"}</button>` : ""}${A.wissen && f.art != "ende" ? '<button type="button" class="nachschlagen">Das hilft dir</button>' : ""}${f.pdf ? `<a href="arbeitsblaetter/${f.pdf}.pdf" target="_blank" rel="noopener">${f.pdfName || "Arbeitsblatt"} öffnen</a>` : ""}<p>${[f.zaehl ? `<b>${f.zaehl}</b>` : "", f.teil ? `Aufgabe ${f.teil} von ${f.von}` : "", f.min ? `etwa ${f.min} ${f.min == 1 ? "Minute" : "Minuten"}${f.von > 1 ? " für alle " + f.von : ""}` : ""].filter(Boolean).join("<br>")}</p></div></div></div>`;

  // Größe anpassen, damit jede Seite ohne Scrollen auf den Bildschirm passt
  function passt(nurKleiner) {
    if (!A) return;
    const el = A.el[A.n];
    const max = Math.min(1.45, Math.max(1, Math.min(innerWidth / 1366, innerHeight / 680)));
    el.querySelectorAll(":scope>.seite,:scope>.feld").forEach(t => {
      const k = t.firstElementChild;
      if (!gross.matches) {
        k.style.zoom = "";
        return;
      }
      // Gemessen wird ohne Bildlaufleiste. Sonst nimmt sie selbst Platz weg und bleibt stehen, obwohl alles passt.
      t.style.overflow = "hidden";
      let s = nurKleiner ? +k.style.zoom || max : max;
      for (; ; s -= 0.05) {
        k.style.zoom = s.toFixed(2);
        if (s < 0.8 || (t.scrollHeight <= t.clientHeight && t.scrollWidth <= t.clientWidth)) break;
      }
      t.style.overflow = "";
    });
  }

  const fertig = f => (f.pruefbar ? A.fertig.has(f.key) : A.war.has(f.anker));

  // Bei Schlössern geht es erst weiter, wenn das Schloss davor offen ist
  const zu = n => {
    const f = A.folien[n];
    if (!f.sperre) return n;
    const v = A.folien.findIndex(x => x.g == f.g && !fertig(x));
    return v >= 0 && v < n ? v : n;
  };

  function lage() {
    const f = A.folien[A.n];
    const L = A.folien.length;
    const vor = haupt.querySelector(".vor");
    const rueck = haupt.querySelector(".rueck");
    const offen = f.pruefbar && !fertig(f);
    const fest = f.sperre && offen;
    const gipfel = A.folien.findIndex(x => x.art == "ende");
    const ziel = A.n + 1 < L ? null : A.danach || (f.zusatz && gipfel >= 0 ? ["", "", "Zum Gipfel"] : null);
    vor.disabled = fest || (!ziel && A.n + 1 >= L);
    vor.classList.toggle("bereit", !offen && !vor.disabled);
    vor.innerHTML = `<span>${fest ? SCHLOSS : PFEIL}</span><b>${fest ? "Verschlossen" : A.n == 0 && f.art == "start" ? "Los geht’s" : offen ? "Überspringen" : ziel ? ziel[2] : A.folien[A.n + 1]?.zusatz && !f.zusatz ? A.folien[A.n + 1].zusatz : "Weiter"}</b>`;
    vor.hidden = !ziel && A.n + 1 >= L;
    rueck.disabled = A.n == 0;
    haupt.querySelector(".zaehl").textContent = f.zaehl || "";
    leiste.querySelectorAll(".berg button").forEach(b => {
      const g = A.folien.filter(x => x.g == b.dataset.g);
      const da = g.includes(f);
      const ok = g.every(fertig);
      b.className = da ? "da" : ok ? "ok" : "";
      b.setAttribute(
        "aria-label",
        (g[0].zaehl || g[0].titel) +
          (g[0].zaehl ? ": " + g[0].titel : "") +
          (ok && g[0].pruefbar ? ", gelöst" : ""),
      );
      if (da) {
        b.setAttribute("aria-current", "step");
      } else {
        b.removeAttribute("aria-current");
      }
    });
  }

  function ende() {
    const P = A.folien.filter(f => f.pruefbar && !f.zusatz);
    const ok = P.filter(fertig).length;
    const off = [...new Map(P.filter(f => !fertig(f)).map(f => [f.g, f])).values()];
    const el = A.el[A.n];
    const extra = A.folien.slice(A.n + 1);
    // Im Tippberg steht darunter noch der Spielstand. Dann reichen bei einer langen Liste die Nummern.
    // Auch die Schritte einer Prüfungsaufgabe heißen alle gleich.
    const kurz = A.einheit || (A.schlussAn && off.length > 3);
    el.querySelector("h2").textContent = ok == P.length ? "Geschafft!" : "Du bist oben!";
    el.querySelector(".inhalt").innerHTML =
      `${P.length ? `<p class="gross-text">Du hast <b>${ok} von ${P.length}</b> ${A.einheit || "Aufgaben"} gelöst.</p>` : ""}${off.length ? `<p>Diese fehlen dir noch:</p><p class="offen">${off.map(f => `<button type="button" data-zu="${A.folien.indexOf(f)}"${kurz ? ` title="${f.titel.replace(/<[^>]+>|"/g, "")}"` : ""}>${f.kurz || f.zaehl}${kurz ? "" : ": " + f.titel}</button>`).join("")}</p>` : ""}${typeof A.schluss == "function" ? A.schluss() : A.schluss || ""}
  ${extra.length ? `<p>Hast du noch Zeit? Der Pfeil bringt dich zu <b>${[...new Set(extra.map(f => f.zusatz))].map(s => `„${s}“`).join(" und ")}</b>.</p>` : ""}<p class="ziele">${A.danach ? `<a class="laden" href="${A.danach[0]}">${A.danach[2]}: ${A.danach[1]}</a>` : ""}<a class="laden hell" href="${A.zur[0]}">${A.zur[1]}</a></p>`;
    A.schlussAn?.(el.querySelector(".inhalt"));
  }

  function geh(n, erst) {
    if (n >= A.folien.length) {
      if (A.danach) {
        location.hash = A.danach[0].slice(1);
      } else if (A.folien[A.n].zusatz) {
        geh(A.folien.findIndex(f => f.art == "ende"));
      }
      return;
    }
    if (n < 0) return;
    n = zu(n);
    const alt = A.n;
    A.n = n;
    const f = A.folien[n];
    A.el.forEach((e, j) => {
      e.hidden = j != n;
      e.classList.remove("von-r", "von-l");
    });
    if (!erst && n != alt) A.el[n].classList.add(n > alt ? "von-r" : "von-l");
    if (!f.pruefbar) A.war.add(f.anker);
    if (f.art == "ende") ende();
    history.replaceState(null, "", A.basis + (n ? "/" + f.anker : ""));
    dispatchEvent(new Event("folie"));
    lage();
    passt();
    if (!erst) {
      A.el[n].querySelector("h2").focus({ preventScroll: true });
      scrollTo(0, 0);
    }
  }

  function bau(o, anker) {
    A = { ...o, n: 0, war: (o.fertig.war = o.fertig.war || new Set()) };
    document.body.classList.add("folien");
    const G = [...new Set(A.folien.map(f => f.g))];
    const E = G.findIndex(g => A.folien.find(f => f.g == g).art == "ende");
    const spitze = E < 0 ? G.length - 1 : E;
    const h = i => Math.max(16, i <= spitze ? 16 + (84 * i) / Math.max(3, spitze) : 100 - 22 * (i - spitze));
    leiste.innerHTML = `<a href="${A.zur[0]}">← ${A.zur[1]}</a><h1>${trenn(A.titel)}</h1><nav class="berg" aria-label="Schritte">${G.map(
      (g, i) => {
        const a = 100 - h(i - 1);
        const b = 100 - h(i);
        return `<button type="button" data-g="${g}">${i == E ? '<svg viewBox="0 0 30 44" aria-hidden="true"><path d="M6 42V4l20 7-20 8"/></svg>' : `<i style="clip-path:polygon(0 ${i ? a : 94}%,100% ${b}%,100% 100%,0 100%)"></i>`}</button>`;
      },
    ).join("")}</nav>`;
    haupt.innerHTML = `<div class="stapel">${A.folien.map(f => `<section class="folie f-${f.art}" hidden>${seite(f)}<div class="feld"><div class="inhalt i-${f.art}">${f.html || ""}</div></div></section>`).join("")}</div><nav class="blaettern" aria-label="Blättern"><button type="button" class="pfeil rueck"><span>${PFEIL}</span><b>Zurück</b></button><p class="zaehl"></p><button type="button" class="pfeil vor"></button></nav>`;
    A.el = [...haupt.querySelectorAll(".folie")];
    if (typeof CODEFARBEN != "undefined") CODEFARBEN(haupt);
    A.folien.forEach((f, i) => hilfe(A.el[i], f));
    // Schon beim letzten Mal gelöst: Die Felder sind wieder leer, aber die Aufgabe zählt
    A.folien.forEach((f, i) => {
      if (f.pruefbar && A.fertig.has(f.key))
        A.el[i].querySelector("h2").insertAdjacentHTML("afterend", '<p class="marke schon">Schon gelöst</p>');
    });
    haupt.querySelectorAll(".nachschlagen").forEach(b => (b.onclick = A.wissen));
    const ich = A;
    A.folien.forEach((f, i) =>
      f.aktiv?.(A.el[i].querySelector(".inhalt"), () => {
        if (ich.fertig.has(f.key)) return;
        ich.fertig.add(f.key);
        dispatchEvent(new Event("geloest"));
        if (ich != A) return;
        lage();
        // Gemerkte Sterne zählen erst kurz nach dem Aufbau. Steht man schon am Gipfel, wird er neu gezeichnet.
        if (A.folien[A.n].art == "ende") {
          clearTimeout(ich.warte);
          ich.warte = setTimeout(() => {
            if (ich != A || A.folien[A.n].art != "ende") return;
            ende();
            passt();
          });
        }
        const v = haupt.querySelector(".vor");
        if (!v.disabled && A.n == i) {
          v.classList.add("neu");
          // Mit der Eingabetaste geht es gleich weiter. Nur wer noch tippt, behält den Cursor in seinem Feld.
          if (window.event?.type != "input" && A.el[i].contains(document.activeElement))
            v.focus({ preventScroll: true });
        }
      }),
    );
    haupt.querySelector(".vor").onclick = () => geh(A.n + 1);
    haupt.querySelector(".rueck").onclick = () => geh(A.n - 1);
    leiste
      .querySelectorAll(".berg button")
      .forEach(b => (b.onclick = () => geh(A.folien.findIndex(f => f.g == b.dataset.g))));
    A.el.forEach(e => {
      e.addEventListener("toggle", () => passt(), true);
      ["click", "submit"].forEach(t =>
        e.addEventListener(t, x => {
          const k = x.target.closest?.("[data-zu]");
          if (k) return geh(+k.dataset.zu);
          setTimeout(() => passt(true));
        }),
      );
      e.querySelectorAll("img").forEach(b => b.addEventListener("load", () => passt()));
    });
    geh(
      Math.max(
        0,
        A.folien.findIndex(f => f.anker == anker),
      ),
      true,
    );
  }

  // Hilfe-Knopf: zeigt die Tipps nacheinander. Ein Tipp ist ein Text oder eine Funktion, die in der Aufgabe
  // hilft und einen Text zurückgibt.
  function hilfe(e, f) {
    const k = e.querySelector(".hilfe");
    const feld = e.querySelector(".tippfeld");
    const name = k?.textContent;
    const n = f.tipps?.length;
    let i = 0;
    if (!k) return;
    // Wieder beim ersten Tipp anfangen, zum Beispiel wenn man in der Blockwerkstatt die Stufe wechselt
    k.zurueck = () => {
      i = 0;
      feld.hidden = true;
      k.textContent = name;
    };
    k.onclick = () => {
      if (i == n) {
        k.zurueck();
        return passt();
      }
      const t = f.tipps[i++];
      feld.hidden = false;
      feld.innerHTML =
        (n > 1 ? `<b>Tipp ${i} von ${n}</b> ` : "") +
        (typeof t == "function" ? t(e.querySelector(".inhalt")) : t);
      if (typeof CODEFARBEN != "undefined") CODEFARBEN(feld);
      k.textContent = i < n ? "Nächster Tipp" : "Hilfe schließen";
      passt();
    };
  }

  function weg() {
    A = null;
    document.body.classList.remove("folien");
    leiste.innerHTML = "";
  }

  addEventListener("resize", () => passt());
  document.fonts?.ready.then(() => passt());

  addEventListener("keydown", e => {
    if (
      !A ||
      document.body.classList.contains("ws-offen") ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.closest?.("input,select,textarea")
    ) {
      return;
    }
    if (
      e.key == "ArrowRight" &&
      !haupt.querySelector(".vor").disabled &&
      !haupt.querySelector(".vor").hidden &&
      A.n + 1 < A.folien.length
    ) {
      e.preventDefault();
      geh(A.n + 1);
    }
    if (e.key == "ArrowLeft") {
      e.preventDefault();
      geh(A.n - 1);
    }
  });

  return { bau, weg };
})();

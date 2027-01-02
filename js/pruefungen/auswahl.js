/* Üben für die Prüfung in Mathematik: Jede Kachel hat zehn Aufgaben, von leicht bis schwer. Zuerst wählt man
   eine aus, dann geht es Schritt für Schritt (mit folien.js).

   Die Aufgaben stehen in inhalte/pruefungen/mathe-1 und mathe-2-3, eine Datei für jede Kachel. Dort steht auch,
   wie eine Aufgabe aufgebaut ist. Die Seite jahrgangsstufentest.html zeigt ihre Kacheln genauso, die Aufgaben dazu stehen
   in inhalte/mathe/jahrgangsstufentest-8.
   Adressen zum Verlinken: #m2-3 = Auswahl in Kachel 3, #m2-3-7 = Aufgabe 7, #m2-3-7/4 = Schritt 4 davon

   AUSWAHL.zeige(P, L, i)                 Auswahl der Kachel i (gezählt ab 0) aus der Liste L der Prüfung P
   AUSWAHL.aufgabe(P, L, i, n, schritt)   Aufgabe n (gezählt ab 0)
   AUSWAHL.fahnen(P, i, t)                wie viele Aufgaben der Kachel fertig sind
   AUSWAHL.stand("m8-0-2025")             Liste (Set), die mit dem Häkchen genauso gemerkt wird wie die Fahnen
   AUSWAHL.merken(ja), AUSWAHL.merkt()    Häkchen setzen oder wegnehmen, ist es gesetzt?

   Hat eine Kachel videos: [[Name, Nummer bei YouTube, Länge], ...], öffnet ein Knopf sie in einem Fenster
   (js/mathe/videofenster.js).

   Für jede fertige Aufgabe gibt es eine Fahne. Gespeichert wird nur, wenn man es ankreuzt. */
// Die Kacheln: jede Datei in inhalte/pruefungen/mathe-1 und mathe-2-3 fügt ihre eigene hinzu
const PRUEFUNG_M1 = [];
const PRUEFUNG_M2 = [];

const AUSWAHL = (() => {
  // Name, Anzahl der Aufgaben, Zahl der Gipfel im Zeichen daneben
  const STUFEN = [
    ["Leicht", 3, 1],
    ["Mittel", 4, 2],
    ["Schwer", 3, 3],
  ];

  const ORT = "pruefungstraining"; // unter diesem Namen merkt sich der Browser die Fahnen
  const { esc } = FRAGEN;
  const haupt = document.querySelector("#inhalt");

  const FAHNE = `<svg class="fahne" viewBox="0 0 30 44" aria-hidden="true"><path d="M6 42V4l20 7-20 8"/></svg>`;
  const GIPFEL = ["M4 38L24 8l20 30z", "M2 38L17 14l9 13 7-10 13 21z", "M1 38L11 20l6 8L27 7l9 16 4-5 7 20z"];
  const berge = n =>
    `<svg class="gipfelchen" viewBox="0 0 48 42" aria-hidden="true"><path d="${GIPFEL[n - 1]}"/></svg>`;

  /* ---------- Fahnen: welche Schritte sind schon gelöst? ---------- */
  const S = {}; // "m2-3-7": Set mit den gelösten Schritten
  let merkt = false;

  function schreib() {
    try {
      const o = Object.entries(S).filter(([, s]) => s.size);
      localStorage.setItem(ORT, JSON.stringify(Object.fromEntries(o.map(([k, s]) => [k, [...s]]))));
      return true;
    } catch (e) {
      return false;
    }
  }

  // Ein Set, das jede Änderung gleich mitschreibt, wenn das Häkchen gesetzt ist
  class Stand extends Set {
    add(x) {
      super.add(x);
      if (merkt) schreib();
      return this;
    }
    delete(x) {
      const da = super.delete(x);
      if (merkt) schreib();
      return da;
    }
  }

  const stand = k => (S[k] = S[k] || new Stand());

  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    if (d && typeof d == "object") {
      Object.entries(d).forEach(([k, l]) => {
        if (/^m\d-\d+-\d+$/.test(k) && Array.isArray(l)) l.forEach(x => stand(k).add(String(x)));
      });
      merkt = true;
    }
  } catch (e) {
    merkt = false;
  }

  function merken(ja) {
    if (ja) {
      merkt = true;
      merkt = schreib();
      return merkt;
    }
    merkt = false;
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      return false;
    }
    return false;
  }

  /* ---------- Aufgaben ---------- */
  // Punkte wie (3 | −1), Zahlen mit Einheit und kurze Rechnungen nicht mitten in der Zeile trennen
  const RECHEN = /^[−+·:∘=<>≤≥]$/;
  const EINHEIT =
    /^(cm|mm|m|km|LE|FE|kg|g|mg|hPa|€|%|Liter|Tage|Tagen|Minuten|Stunden|Jahre|Jahren)[²³]?[.,;)?]?$/;

  function fest(s) {
    if (typeof s != "string") return s;
    let lang = 0;
    let vor = "";
    let tag = false;
    return s
      .split(/(<img[^>]*>|<pre[\s\S]*?<\/pre>)/)
      .map(teil => {
        if (/^<(img|pre)/.test(teil)) return teil;
        return teil
          .replace(/\b([xy]-)(?=[A-ZÄÖÜ])/g, "$1\u2060") // x-Koordinate
          .split(/ (?![^<]*>)/)
          .map((w, i) => {
            const nach = w.replace(/<[^>]*>/g, "");
            const kurz = vor.length < 4 && !tag; // y = …, aber nicht nach Strecken mit einem Strich darüber
            const rechnung = (RECHEN.test(nach) && (nach != "=" || kurz)) || RECHEN.test(vor);
            const paar = nach == "|" || vor == "|";
            const einheit = EINHEIT.test(nach) && /^[(]?[\d.,]+$/.test(vor);
            const davor = /^[a-z]:$|^[(−]?(sin|cos|tan)$/.test(vor); // g: y = 2x oder sin (30° + φ)
            const kleben = i && (paar || einheit || rechnung || davor) && lang + nach.length < 28;
            lang = kleben ? lang + nach.length + 1 : nach.length;
            vor = nach;
            tag = w.includes("<");
            return (i ? (kleben ? "\u2060\u00A0" : " ") : "") + w;
          })
          .join("");
      })
      .join("");
  }

  // Eine einfache Aufgabe hat nur Fragen, eine zusammengesetzte mehrere Teile. Ein Bild gilt für alle Fragen,
  // die kein eigenes haben.
  function teile(r) {
    return (r.schritte || [r]).map(s => {
      if (!s.aufgaben) return s;
      const img = s.bild
        ? `<img class="fragebild" src="bilder/pruefung/${s.bild}" alt="${esc(s.alt || "")}">`
        : "";
      return {
        art: "aufgaben",
        titel: s.titel || r.titel,
        info: fest(s.info),
        aufgaben: s.aufgaben.map(([f, a, l, tipps]) => [
          fest(/^<(img|pre|div)/.test(f) ? f : img + f),
          Array.isArray(a) ? a.map(fest) : a,
          fest(l),
          tipps?.map(fest),
        ]),
      };
    });
  }

  const zahl = r => STUNDE.anzahl({ schritte: teile(r) });
  const name = (P, i, n) => `${P.id}-${i + 1}-${n + 1}`;
  const geloest = (P, i, n) => S[name(P, i, n)]?.size || 0;
  const fertig = (P, i, n, r) => geloest(P, i, n) >= zahl(r);
  const fahnen = (P, i, t) => t.reihen.filter((r, n) => fertig(P, i, n, r)).length;

  /* ---------- Das hilft dir: Merkwissen der Kachel in einem Fenster ---------- */
  function nachschlagen(t) {
    let d = document.querySelector(".merkwissen");
    if (!d) {
      d = document.createElement("dialog");
      d.className = "merkwissen";
      d.setAttribute("aria-labelledby", "merktitel");
      d.addEventListener("click", e => {
        if (e.target == d || e.target.closest(".k-zu")) d.close();
      });
      document.body.append(d);
    }
    const w = t.wissen;
    const text = w.text.map(x => `<p>${fest(x)}</p>`).join("");
    d.innerHTML = `<div class="k-kopf"><h2 id="merktitel">Das hilft dir</h2><button type="button" class="k-zu" aria-label="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg></button></div>
  <div class="${w.bild ? "m-bild" : "m-text"}">${w.bild ? `<img src="bilder/pruefung/${w.bild}" alt="${esc(w.alt || "")}">` : ""}<div>${text}</div></div>`;
    d.showModal();
  }

  /* ---------- Auswahl ---------- */
  function zeige(P, L, i) {
    const t = L[i];
    const R = t.reihen;
    const offen = R.findIndex((r, n) => !fertig(P, i, n, r));
    const neu = R.every((r, n) => !geloest(P, i, n));
    document.body.classList.add("folien", "auswahl");
    // Kopfzeile wie bei den Aufgaben: zehn Balken bis zur Fahne
    const leiste = document.querySelector(".leiste");
    leiste.innerHTML = `<a href="#${P.id}">← ${P.titel}</a><h1>${i + 1}: ${t.titel}</h1><nav class="berg" aria-label="Aufgaben">${R.map(
      (r, n) => {
        const [a, b] = [n - 1, n].map(x => 100 - Math.max(16, 16 + (84 * (x + 1)) / R.length));
        return `<a href="#${name(P, i, n)}" class="${fertig(P, i, n, r) ? "ok" : ""}" aria-label="Aufgabe ${n + 1}: ${esc(r.titel)}"><i style="clip-path:polygon(0 ${n ? a : 94}%,100% ${b}%,100% 100%,0 100%)"></i></a>`;
      },
    ).join(
      "",
    )}<span class="${offen < 0 ? "ok" : ""}"><svg viewBox="0 0 30 44" aria-hidden="true"><path d="M6 42V4l20 7-20 8"/></svg></span></nav>`;

    const karte = n => {
      const r = R[n];
      const z = zahl(r);
      const g = geloest(P, i, n);
      const ok = g >= z;
      return `<li><a href="#${name(P, i, n)}" class="${ok ? "ok" : n == offen ? "dran" : ""}"><b>${n + 1}</b><span><strong>${r.titel}</strong><small>${ok ? "geschafft" : g ? `${g} von ${z} Schritten gelöst` : `${z} Schritte, etwa\u00A0${r.min}\u00A0Minuten`}</small></span>${ok ? FAHNE : ""}</a></li>`;
    };
    let n0 = 0;
    const stufen = STUFEN.map(([wort, wie, gipfel], s) => {
      const N = R.map((_, n) => n).slice(n0, s == STUFEN.length - 1 ? undefined : n0 + wie);
      n0 += wie;
      return `<section class="s-${wort.toLowerCase()}"><h2>${berge(gipfel)}${wort}</h2><ol start="${N[0] + 1}">${N.map(karte).join("")}</ol></section>`;
    }).join("");

    haupt.innerHTML = `<div class="a-karte"><div class="a-links"><img src="${esc(t.bild)}" alt=""><p class="a-titel" aria-hidden="true">${i + 1}: ${t.titel}</p><p>${t.start}</p><p><b>Du brauchst:</b> ${t.material}</p><div class="a-knoepfe">${offen < 0 ? "" : `<a class="a-los" href="#${name(P, i, offen)}">${neu ? "Los geht’s mit" : "Weiter mit"} Aufgabe ${offen + 1}</a>`}<div><button type="button" class="nachschlagen">Das hilft dir</button>${t.videos ? '<button type="button" class="nachschlagen a-film">Videos</button>' : ""}</div></div></div>
  <div class="a-stufen">${stufen}</div>
  <div class="a-unten"><p>${offen < 0 ? "Alle zehn Fahnen stehen. Diese Kachel kannst du!" : neu ? "Drei bis vier Aufgaben füllen eine Unterrichtsstunde." : `Du hast ${fahnen(P, i, t)} von ${R.length} Fahnen.`}</p><label><input type="checkbox"${merkt ? " checked" : ""}> Fahnen auf meinem eigenen Gerät merken</label></div></div>`;
    haupt.querySelector(".nachschlagen").onclick = () => nachschlagen(t);
    if (t.videos) haupt.querySelector(".a-film").onclick = () => VIDEOFENSTER.thema(t);
    haupt.querySelector(".a-unten input").onchange = e => {
      e.target.checked = merken(e.target.checked);
    };
  }

  function aufgabe(P, L, i, n, schritt) {
    const t = L[i];
    const R = t.reihen;
    const r = R[n];
    const F = STUNDE.folien({ titel: name(P, i, n), schritte: teile(r) }, FRAGEN);
    // Jede Frage ist ein eigener Schritt mit eigenem Balken in der Kopfzeile
    F.forEach((f, j) =>
      Object.assign(f, {
        g: "s" + j,
        anker: String(j + 1),
        name: f.art == "aufgaben" ? "Aufgabe " + (n + 1) : f.name,
        titel: f.titel || r.titel,
        zaehl: `Schritt ${j + 1} von ${F.length}`,
        kurz: "Schritt " + (j + 1),
        teil: 0,
        min: 0,
      }),
    );
    FOLIEN.bau(
      {
        basis: "#" + name(P, i, n),
        titel: `Aufgabe ${n + 1}: ${r.titel}`,
        zur: [`#${P.id}-${i + 1}`, "Zur Auswahl"],
        folien: [...F, { art: "ende", g: "ende", anker: "ende", titel: "Geschafft!" }],
        danach: R[n + 1]
          ? [`#${name(P, i, n + 1)}`, R[n + 1].titel, `Aufgabe ${n + 2}`]
          : L[i + 1] && [`#${P.id}-${i + 2}`, L[i + 1].titel, "Nächste Kachel"],
        fertig: stand(name(P, i, n)),
        einheit: "Schritten",
        wissen: () => nachschlagen(t),
        schluss: () =>
          `<p class="a-reihe" role="img" aria-label="${fahnen(P, i, t)} von ${R.length} Fahnen in dieser Kachel">${R.map((x, m) => `<span class="${fertig(P, i, m, x) ? "ok" : ""}">${FAHNE}${m + 1}</span>`).join("")}</p>`,
      },
      schritt,
    );
  }

  return { zeige, aufgabe, fahnen, teile, stand, merken, merkt: () => merkt };
})();

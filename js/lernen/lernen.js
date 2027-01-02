/* Baut die Seiten mathe.html und informatik.html auf: Klassenauswahl, Kacheln und der Weg in eine Kachel
   hinein.
   Die Inhalte stehen in inhalte/mathe und inhalte/informatik (THEMEN und KLASSEN).
   Ein Modul kann mit extras etwas Eigenes über den Kacheln, auf den Kacheln und am Ende zeigen (js/tippen/karte.js,
   js/praesentation/linie.js, js/bloecke/fuehrerschein.js, js/textverarbeitung/studio.js).
   Wer schon weiter ist, findet seinen Stand wieder (lernstand.js): im Browser, solange die Seite offen ist, mit
   Häkchen auch danach und in ByCS über ein Lernpaket.
   Adressen: mathe.html#8-ii = Klasse 8 im Zweig II, informatik.html#8-i-i14-3 = Modul 1.4, Kachel 3, dahinter
   /5 = Schritt 5
   Eine Kachel kann mehrere Stunden haben: stunden [{ titel, schritte }, ...] statt schritte. Was bei einer Stunde fehlt,
   kommt von der Kachel. mathe.html#5-nat-2 ist dann die erste Stunde der Kachel 2, mathe.html#5-nat-2-3 die dritte. */
{
  const $ = s => document.querySelector(s);
  const haupt = $("#inhalt");
  const { esc, frage, tipps } = FRAGEN;
  const id = x => (Array.isArray(x) ? x[0] : x);
  const titel = x => (Array.isArray(x) ? x[1] : THEMEN[x].titel);
  const mathe = document.body.classList.contains("mathe");
  // Nummer des Lernbereichs. Grundwissen (Kürzel beginnt mit "gw") hat die Nummer 0.
  const nummer = (p, i) => i + (id(KLASSEN[p][0]).startsWith("gw") ? 0 : 1);
  // Kacheln ohne Nummer: Abschlussprüfungen (Kürzel beginnt mit "ap")
  const mitNr = x => mathe && !id(x).startsWith("ap");
  // Klassen, für die es Inhalte gibt (steht in KLASSEN)
  const STUFEN = [...new Set(Object.keys(KLASSEN).map(k => parseInt(k)))].sort((a, b) => a - b);

  // Zweige der Fachseite. In KLASSEN steht der Zweig hinter der Klasse, zum Beispiel "8-iiib".
  const ZWEIGE = mathe
    ? { i: "Zweig I", ii: "Zweig II / III" }
    : { i: "I", ii: "II", iiia: "IIIa", iiib: "IIIb" };

  // Zweige mit genau denselben Modulen werden zu einem Knopf zusammengefasst, zum Beispiel "I / IIIb".
  const gruppen = k =>
    Object.keys(ZWEIGE).reduce((r, z) => {
      const l = JSON.stringify(KLASSEN[k + "-" + z]);
      const g = !mathe && r.find(g => JSON.stringify(KLASSEN[k + "-" + g[0]]) == l);
      if (g) {
        g.push(z);
      } else {
        r.push([z]);
      }
      return r;
    }, []);

  const vor = (p, i, x) => (mathe ? (mitNr(x) ? nummer(p, i) + ": " : "") : THEMEN[id(x)].nr + ": ");
  const lang = z => (z.replace(/<[^>]*>|&\w+;/g, "-").length > 11 ? " lang" : "");

  const bild = (t, i) =>
    t.bild
      ? `<img class="foto" src="${esc(t.bild)}" alt="" loading="lazy">`
      : `<span class="zeichen f${i % 6}${lang(t.zeichen || "")}" aria-hidden="true">${t.zeichen || ""}</span>`;

  const { geloest } = LERNSTAND;
  let zweig = "i";
  // Wie viele Seiten hat eine Kachel mit Start und Ende?
  const seiten = c =>
    2 + (c.schritte ? c.schritte.reduce((n, s) => n + (s.aufgaben?.length || 1), 0) : c.aufgaben.length);

  // Aufgaben einer Kachel ohne „Für Schnelle“: [gelöst, alle]
  const gezaehlt = (key, c) => {
    const S = c.schritte;
    const da = LERNSTAND.liste(key, seiten(c));
    return S
      ? [
          da.filter(k => !S[parseInt(k)]?.zusatz).length,
          STUNDE.anzahl({ schritte: S.filter(s => !s.zusatz) }),
        ]
      : [da.length, c.aufgaben.length];
  };

  // Aufgaben einer Kachel mit allen ihren Stunden
  const kachelStand = (key, c) =>
    (c.stunden || [c])
      .map((s, j) => gezaehlt(key + (j ? "." + (j + 1) : ""), s))
      .reduce(([n, g], [a, b]) => [n + a, g + b], [0, 0]);

  // Aufgaben eines Moduls oder eines Lernbereichs. Bei Modulen mit Kapiteln werden alle Kapitel gezählt.
  const stand = (k, t) =>
    t.kapitel
      ? t.kapitel
          .map((c, i) => kachelStand(k + "." + (i + 1), c))
          .reduce(([n, g], [a, b]) => [n + a, g + b], [0, 0])
      : t.aufgaben
        ? gezaehlt(k, t)
        : [0, 0];

  function kapitel(p, i) {
    const x = KLASSEN[p][i];
    const m = id(x);
    const t = THEMEN[m];
    const e = t.extras;
    haupt.innerHTML = `<a class="zur" href="#${p}">← Übersicht Klasse ${parseInt(p)}</a><p class="nr">Modul ${t.nr}</p><div class="zeile"><h2>${titel(x)}</h2></div>${e ? e.oben(p) : ""}
  <ul class="themen">${t.kapitel
    .map((c, j) => {
      const [n, von] = kachelStand(m + "." + (j + 1), c);
      const schild = e?.kachel(j + 1);
      const da = schild
        ? `<small>${schild}</small>`
        : n
          ? `<small class="halb">${n} von ${von} gelöst</small>`
          : "";
      return `<li><a href="#${p}-${m}-${j + 1}">${bild(c, j)}<h3><span>${c.ohne ? "" : j + 1 + ": "}${c.titel}</span></h3>${da}</a></li>`;
    })
    .join("")}</ul>${e?.unten ? e.unten() : ""}`;
    // Nach dem Laden eines Spielstands die Übersicht neu zeichnen und die Meldung zeigen
    e?.an(haupt, text => {
      kapitel(p, i);
      const f = haupt.querySelector(
        ".tk-meldung,.li-meldung,.fs-meldung,.st-meldung,.pk-meldung,.ks-meldung,.ge-meldung",
      );
      f.textContent = text;
      f.classList.add("gut");
    });
  }

  function liste(k) {
    const p = KLASSEN[k + "-i"] ? k + "-" + zweig : String(k);
    haupt.innerHTML = `<div class="zeile"><h2>${mathe ? "Lernbereiche" : "Module"} in Klasse ${k}</h2>${
      KLASSEN[k + "-i"]
        ? `<nav class="zweig" aria-label="Wahlpflichtfächergruppe">${mathe ? "" : "<span>Zweig</span>"}${gruppen(
            k,
          )
            .map(
              g =>
                `<a href="#${k}-${g[0]}"${g.includes(zweig) ? ' aria-current="true"' : ""}${mathe ? "" : ` aria-label="Zweig ${g.map(z => ZWEIGE[z]).join(" und ")}"`}>${g.map(z => ZWEIGE[z]).join(" / ")}</a>`,
            )
            .join("")}</nav>`
        : ""
    }</div>
  <ul class="themen">${KLASSEN[p]
    .map((x, i) => {
      const t = THEMEN[id(x)];
      const [n, g] = t.zu ? [0, 0] : stand(id(x), t);
      const da = t.merke || t.kapitel || t.zu;
      const innen = `${bild(t, i)}<h3><span>${vor(p, i, x)}${titel(x)}</span></h3>${n ? `<small>${n} von ${g} gelöst</small>` : !da ? "<small>Kommt bald</small>" : t.rahmen ? `<small class="rahmen">${t.rahmen}</small>` : ""}`;
      return `<li>${da ? `<a href="${t.zu || `#${p}-${id(x)}`}">${innen}</a>` : `<div class="bald">${innen}</div>`}</li>`;
    })
    .join(
      "",
    )}</ul>${KLASSEN[p].length ? "" : `<p class="leer">Im Zweig ${ZWEIGE[zweig]} gibt es in Klasse ${k} keine Module.</p>`}`;
  }

  // Inhalt einer Kachel: Die Seiten zusammenstellen, gezeigt werden sie von folien.js. "anker" ist die Seite
  // aus der Adresse (hinter dem "/"), s die Stunde, gezählt ab 0.
  function thema(p, i, c, anker, s = 0) {
    const r = KLASSEN[p];
    const x = r[i];
    const m = id(x);
    const K = c >= 0 && THEMEN[m].kapitel;
    const H = K && K[c].stunden;
    const t = H ? { ...K[c], ...H[s] } : K ? K[c] : THEMEN[m];
    const key = K ? m + "." + (c + 1) + (s ? "." + (s + 1) : "") : m;
    const extras = K && THEMEN[m].extras;
    const name = H ? `${s + 1}. Stunde: ${t.titel}` : K ? t.titel : titel(x);
    const wort = K ? "Nächstes Kapitel" : mathe ? "Nächstes Thema" : "Nächstes Modul";
    const danach = H?.[s + 1]
      ? [`#${p}-${m}-${c + 1}-${s + 2}`, H[s + 1].titel, "Nächste Stunde"]
      : K
        ? K[c + 1] && [`#${p}-${m}-${c + 2}`, K[c + 1].titel, wort]
        : r[i + 1] && (THEMEN[id(r[i + 1])].merke || THEMEN[id(r[i + 1])].kapitel)
          ? [`#${p}-${id(r[i + 1])}`, titel(r[i + 1]), wort]
          : null;
    const heft = `<div class="heft"><div><h3>Hefteintrag</h3><ul>${t.merke?.map(m => `<li>${m}</li>`).join("")}</ul></div>${
      t.beispiel
        ? `<div class="bsp"><b>Beispiel: ${t.beispiel[0]}</b><ol>${t.beispiel
            .slice(1)
            .map(m => `<li>${m}</li>`)
            .join("")}</ol></div>`
        : ""
    }</div>`;
    const erste = {
      art: "start",
      g: "start",
      anker: "start",
      titel: name,
      bild: t.bild,
      info: mathe ? t.info : "",
    };
    const n = t.aufgaben?.length;
    const F = [
      t.schritte
        ? {
            ...erste,
            html: STUNDE.start(t) + (extras?.start ? extras.start(c + 1, s) : ""),
            // Code auf der ersten Seite eingeben: danach die Etappe mit dem neuen Spielstand zeigen
            aktiv: extras?.start && (el => extras.an(el, () => thema(p, i, c, "start", s))),
          }
        : mathe
          ? { ...erste, art: "heft", html: heft }
          : {
              ...erste,
              html: `<p class="gross-text">${t.info || ""}</p><p>Auf dich warten ${n} Aufgaben.</p>`,
            },
    ];
    if (t.schritte) {
      F.push(...STUNDE.folien(t, FRAGEN));
    } else {
      F.push(
        ...t.aufgaben.map((a, j) => ({
          art: "aufgaben",
          name: "Löse",
          titel: `Aufgabe ${j + 1}`,
          g: "a" + j,
          anker: String(j + 1),
          zaehl: `Aufgabe ${j + 1} von ${n}`,
          kurz: "Offen",
          key: j,
          pruefbar: true,
          html: frage(a, j),
          tipps: tipps(a),
          aktiv: (el, gut) => FRAGEN.aktiv(el.querySelector(".q"), a, gut),
        })),
      );
    }
    // Wie viele Aufgaben der Stunde sind gelöst? Das braucht die Linie 1.7 für den Stempel.
    const zaehle = () => {
      const A = F.filter(f => f.pruefbar && !f.zusatz);
      return { geloest: A.filter(f => geloest[key].has(f.key)).length, von: A.length };
    };
    const e = { art: "ende", g: "ende", anker: "ende", titel: "Geschafft!" };
    const z = F.findIndex(f => f.zusatz);
    if (z < 0) {
      F.push(e);
    } else {
      F.splice(z, 0, e);
    }
    // Wer schon einmal hier war, kann auf der ersten Seite dorthin springen, wo er aufgehört hat
    const fertig = LERNSTAND.oeffne(key, F);
    const w = F.findIndex(f => f.anker == fertig.seite);
    if (w > 0 && F[w].art != "ende") {
      const f = F[w];
      const s = zaehle();
      const wo = f.zusatz
        ? `mit „${f.titel}“`
        : "bei " + (f.kurz == "Offen" ? `Aufgabe ${w}` : f.kurz) + (f.teil > 1 ? `, Aufgabe ${f.teil}` : "");
      F[0].neben = `<p class="schon-da">${s.geloest ? `<span><b>${s.geloest} von ${s.von}</b> gelöst</span>` : ""}<button type="button" data-zu="${w}">Weiter ${wo}</button></p>`;
    }
    FOLIEN.bau(
      {
        basis: `#${p}-${m}${K ? "-" + (c + 1) : ""}${s ? "-" + (s + 1) : ""}`,
        titel: K
          ? (t.ohne ? "" : c + 1 + ": ") + (H ? `${K[c].titel}, ${s + 1}. Stunde` : name)
          : vor(p, i, x) + name,
        zur: [`#${p}${K ? "-" + m : ""}`, K ? "Alle Kapitel" : "Klasse " + parseInt(p)],
        folien: F,
        danach,
        fertig,
        schluss: () =>
          (t.arbeitsblatt && !t.blattname ? "<p>Speichere jetzt dein Arbeitsblatt auf dem Tablet.</p>" : "") +
          (t.videos?.length
            ? `<p>Videos zum Thema: ${t.videos.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(", ")}</p>`
            : "") +
          (extras ? extras.schluss(c + 1, zaehle(), s) : ""),
        schlussAn: extras?.an,
      },
      anker,
    );
  }

  function zeige(e) {
    const [adresse, anker] = location.hash.slice(1).split("/");
    const h = adresse.split("-");
    let k = +h.shift();
    if (!STUFEN.includes(k)) k = STUFEN[0];
    if (h[0] in ZWEIGE) zweig = h.shift();
    $("#klassen").innerHTML = STUFEN.map(
      (n, i) =>
        `<a href="#${n}" style="height:${56 + i * 9}px" aria-label="Klasse ${n}"${n == k ? ' aria-current="page"' : ""}>${n}</a>`,
    ).join("");
    const p = KLASSEN[k + "-i"] ? k + "-" + zweig : String(k);
    const i = KLASSEN[p].findIndex(x => id(x) == h[0]);
    const c = h[1] - 1;
    const T = i >= 0 && THEMEN[h[0]];
    if (T?.zu) return location.replace(T.zu);
    // Große Lernbereiche holen ihre Dateien erst jetzt (js/mathe/laden.js)
    if (T?.laden) return T.laden(() => zeige(e));
    FOLIEN.weg();
    if (T?.kapitel) {
      if (T.kapitel[c]) {
        thema(p, i, c, anker, T.kapitel[c].stunden?.[h[2] - 1] ? h[2] - 1 : 0);
      } else {
        kapitel(p, i);
      }
    } else if (T?.merke) {
      thema(p, i, -1, anker);
    } else {
      liste(k);
    }
    if (e) scrollTo(0, 0);
  }

  // Gelöste Aufgaben und die letzte Seite merken
  ["folie", "geloest"].forEach(n =>
    addEventListener(n, () => LERNSTAND.merke(location.hash.split("/")[1] || "start")),
  );

  // In ByCS schreibt niemand Codes auf. Sätze darüber lauten dort anders. Wer sie in inhalte/ ändert, ändert sie
  // auch hier. tests/lernstand.py findet, was fehlt.
  const IN_BYCS = [
    [", Zettel für deinen Code", ""],
    [", dein Code", ""],
    [
      "Am Ende der Stunde siehst du deinen <b>Code</b>. Schreib ihn in deinen Gipfelpass. Mit dem Code spielst du beim nächsten Mal an jedem Computer weiter.",
      "Deine Sterne merkt sich ByCS. Beim nächsten Mal spielst du an jedem Computer weiter.",
    ],
    ["Gib auf der Bergkarte deinen Code ein.", "Öffne den Tippberg in deinem ByCS-Kurs."],
    ["Gib deinen Code ein und", "Öffne den Tippberg in deinem ByCS-Kurs und"],
  ];
  const anders = satz =>
    typeof satz == "string" ? IN_BYCS.reduce((t, [alt, neu]) => t.replace(alt, neu), satz) : satz;
  if (LERNSTAND.paket) {
    const modul = THEMEN[LERNSTAND.paket.was];
    if (modul) $("header h1").textContent = `${modul.nr} ${modul.titel}`;
    modul?.kapitel?.forEach(k => {
      k.material = anders(k.material);
      k.schritte.forEach(s => {
        if (Array.isArray(s.text)) s.text = s.text.map(anders);
        if (Array.isArray(s.liste)) s.liste = s.liste.map(anders);
      });
    });
  }

  // Für die Lehrkraft in ByCS: Wie viel Prozent sind geschafft? Eine geschaffte Stunde zählt ganz, eine angefangene
  // nach ihren gelösten Aufgaben. „Für Schnelle“ und Kacheln ohne Aufgaben zählen nicht mit.
  LERNSTAND.bericht = () => {
    const { was } = LERNSTAND.paket; // ein Modul oder in Mathe eine Klasse
    const M = THEMEN[was];
    const teile = (
      M?.kapitel
        ? M.kapitel.map((c, j) => [was + "." + (j + 1), c, M.extras?.fertig?.(j + 1)])
        : (KLASSEN[was] || []).map(x => [id(x), THEMEN[id(x)]]).filter(([, t]) => t.aufgaben)
    )
      .map(([key, c, fertig], j) => {
        const [n, von] = gezaehlt(key, c);
        return {
          nr: j + 1,
          n,
          von,
          zaehlt: von > 0 || fertig != null,
          ganz: !!fertig || (von > 0 && n >= von),
        };
      })
      .filter(k => k.zaehlt);
    const ganz = teile.filter(k => k.ganz).map(k => k.nr);
    const halb = teile.filter(k => !k.ganz && k.n).map(k => `${k.nr} (${k.n} von ${k.von})`);
    const summe = teile.reduce((s, k) => s + (k.ganz ? 1 : k.von ? k.n / k.von : 0), 0);
    return {
      prozent: teile.length ? Math.round((100 * summe) / teile.length) : 0,
      text:
        [ganz.length && "Geschafft: " + ganz.join(", "), halb.length && "Angefangen: " + halb.join(", ")]
          .filter(Boolean)
          .join(". ") || "Noch nichts geschafft",
    };
  };

  addEventListener("hashchange", zeige);
  zeige();
}

/* Baut die Seiten mathe.html und informatik.html auf: Klassenauswahl, Kacheln und der Weg in eine Kachel
   hinein.
   Die Inhalte stehen in inhalte/mathe und inhalte/informatik (THEMEN und KLASSEN).
   Ein Modul kann mit extras etwas Eigenes über den Kacheln, auf den Kacheln und am Ende zeigen (js/tippen/karte.js,
   js/praesentation/linie.js, js/bloecke/fuehrerschein.js, js/textverarbeitung/studio.js).
   Mit stil: "studio" sieht ein Modul erwachsener aus (css/studio.css). Die Kachel bestimmt dann mit farbe den Ton.
   Adressen: mathe.html#8-ii = Klasse 8 im Zweig II, informatik.html#8-i-i14-3 = Modul 1.4, Kachel 3, dahinter
   /5 = Schritt 5 */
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

  const geloest = {};
  let zweig = "i"; // Fortschritt gilt nur, solange die Seite offen ist
  // Wie viele Aufgaben sind gelöst? Bei Modulen mit Kapiteln werden alle Kapitel gezählt.
  const umfang = c => (c.schritte ? STUNDE.anzahl(c) : c.aufgaben.length);

  const stand = (k, t) =>
    t.kapitel
      ? t.kapitel.reduce(
          ([n, g], c, i) => [n + (geloest[k + "." + (i + 1)]?.size || 0), g + umfang(c)],
          [0, 0],
        )
      : [geloest[k]?.size || 0, t.aufgaben?.length];

  function kapitel(p, i) {
    const x = KLASSEN[p][i];
    const m = id(x);
    const t = THEMEN[m];
    const e = t.extras;
    haupt.innerHTML = `<a class="zur" href="#${p}">← Übersicht Klasse ${parseInt(p)}</a><p class="nr">Modul ${t.nr}</p><div class="zeile"><h2>${titel(x)}</h2></div>${e ? e.oben(p) : ""}
  <ul class="themen">${t.kapitel
    .map((c, j) => {
      const n = geloest[m + "." + (j + 1)]?.size;
      const schild = e ? e.kachel(j + 1) : n ? `${n} von ${umfang(c)} gelöst` : "";
      return `<li><a href="#${p}-${m}-${j + 1}">${bild(c, j)}<h3><span>${c.ohne ? "" : j + 1 + ": "}${c.titel}</span></h3>${schild ? `<small>${schild}</small>` : ""}</a></li>`;
    })
    .join("")}</ul>${e?.unten ? e.unten() : ""}`;
    // Nach dem Laden eines Spielstands die Übersicht neu zeichnen und die Meldung zeigen
    e?.an(haupt, text => {
      kapitel(p, i);
      const f = haupt.querySelector(".tk-meldung,.li-meldung,.fs-meldung,.st-meldung");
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
      const innen = `${bild(t, i)}<h3><span>${vor(p, i, x)}${titel(x)}</span></h3>${n ? `<small>${n} von ${g} gelöst</small>` : da ? "" : "<small>Kommt bald</small>"}`;
      return `<li>${da ? `<a href="${t.zu || `#${p}-${id(x)}`}">${innen}</a>` : `<div class="bald">${innen}</div>`}</li>`;
    })
    .join(
      "",
    )}</ul>${KLASSEN[p].length ? "" : `<p class="leer">Im Zweig ${ZWEIGE[zweig]} gibt es in Klasse ${k} keine Module.</p>`}`;
  }

  // Inhalt einer Kachel: Die Seiten zusammenstellen, gezeigt werden sie von folien.js. "anker" ist die Seite
  // aus der Adresse (hinter dem "/").
  function thema(p, i, c, anker) {
    const r = KLASSEN[p];
    const x = r[i];
    const m = id(x);
    const K = c >= 0 && THEMEN[m].kapitel;
    const t = K ? K[c] : THEMEN[m];
    const key = K ? m + "." + (c + 1) : m;
    const extras = K && THEMEN[m].extras;
    const name = K ? t.titel : titel(x);
    const wort = K ? "Nächstes Kapitel" : mathe ? "Nächstes Thema" : "Nächstes Modul";
    const danach = K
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
            html: STUNDE.start(t) + (extras?.start ? extras.start(c + 1) : ""),
            // Code auf der ersten Seite eingeben: danach die Etappe mit dem neuen Spielstand zeigen
            aktiv: extras?.start && (el => extras.an(el, () => thema(p, i, c, "start"))),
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
    // Statt des Berges steht im Studio das Titelbild der Kachel
    if (THEMEN[m].stil) Object.assign(e, { bild: t.bild, sonst: "Fast geschafft!" });
    const z = F.findIndex(f => f.zusatz);
    if (z < 0) {
      F.push(e);
    } else {
      F.splice(z, 0, e);
    }
    FOLIEN.bau(
      {
        basis: `#${p}-${m}${K ? "-" + (c + 1) : ""}`,
        titel: K ? (t.ohne ? "" : c + 1 + ": ") + name : vor(p, i, x) + name,
        zur: [`#${p}${K ? "-" + m : ""}`, K ? "Alle Kapitel" : "Klasse " + parseInt(p)],
        folien: F,
        danach,
        fertig: (geloest[key] = geloest[key] || new Set()),
        schluss: () =>
          (t.arbeitsblatt && !t.blattname ? "<p>Speichere jetzt dein Arbeitsblatt auf dem Tablet.</p>" : "") +
          (t.videos?.length
            ? `<p>Videos zum Thema: ${t.videos.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(", ")}</p>`
            : "") +
          (extras ? extras.schluss(c + 1, zaehle()) : ""),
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
    document.body.classList.toggle("studio", T?.stil == "studio");
    const farbe = T?.stil && T.kapitel?.[c]?.farbe;
    if (farbe) document.body.dataset.farbe = farbe;
    else delete document.body.dataset.farbe;
    FOLIEN.weg();
    if (T?.kapitel) {
      if (T.kapitel[c]) {
        thema(p, i, c, anker);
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

  addEventListener("hashchange", zeige);
  zeige();
}

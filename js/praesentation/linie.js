/* Linie 1.7: die Übersicht von Modul 1.7 als Straßenbahnlinie durch München.

   Jede Kachel ist eine Haltestelle. Wer dort genug Aufgaben löst, bekommt einen Stempel mit einem Buchstaben.
   Die Buchstaben trägt man in den Fahrschein ein (Seite 1 im Reiseheft). Am Ende ergeben sie ein Lösungswort.
   Beim nächsten Mal tippt man sie auf der Übersicht ein, dann fährt die Straßenbahn dort weiter.
   Gespeichert wird nur, wenn man das Häkchen setzt.

   Das Bild dazu ist bilder/muenchen/linie.svg. ORTE sind die Haltestellen in Pixeln von 1200 mal 548.
   Die Übersicht holt sich alles über THEMEN.i17.extras, wie beim Tippberg (js/tippen/karte.js). */
{
  // x, y, Name, Buchstabe
  const ORTE = [
    [130, 164, "Hauptbahnhof", "A"],
    [355, 164, "Marienplatz", "R"],
    [580, 164, "Theresienwiese", "T"],
    [805, 164, "Viktualienmarkt", "A"],
    [1030, 164, "Allianz Arena", "D"],
    [1040, 330, "Stachus", "H"],
    [820, 330, "Staatsbibliothek", "T"],
    [595, 330, "Jagdmuseum", "U"],
    [365, 330, "Alte Pinakothek", "R"],
    [150, 330, "Englischer Garten", "D"],
    [170, 496, "Deutsches Museum", "N"],
    [430, 496, "Schloss Nymphenburg", "T"],
    [690, 496, "Nationaltheater", "F"],
    [960, 496, "Olympiastadion", "S"],
  ];
  // An welcher Stelle im Lösungswort steht der Buchstabe der Haltestelle?
  const PLATZ = [11, 6, 14, 3, 9, 12, 2, 7, 13, 4, 8, 5, 10, 1];
  const GENUG = 0.7; // so viele Aufgaben braucht man für den Stempel
  const ORT = "linie17"; // unter diesem Namen merkt sich der Browser die Buchstaben
  const N = ORTE.length;

  const da = new Set();
  let merkt = false;

  function schreib() {
    try {
      localStorage.setItem(ORT, JSON.stringify([...da]));
      return true;
    } catch (e) {
      return false;
    }
  }
  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    if (Array.isArray(d)) {
      d.forEach(n => n >= 1 && n <= N && da.add(+n));
      merkt = true;
    }
  } catch (e) {
    merkt = false;
  }
  const merken = ja => {
    if (ja) return (merkt = schreib());
    merkt = false;
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      // dann war auch nichts gespeichert
    }
    return false;
  };
  const dazu = n => {
    da.add(n);
    if (merkt) schreib();
  };

  const naechste = () => {
    for (let n = 1; n <= N; n++) if (!da.has(n)) return n;
    return 0;
  };
  const wort = () => {
    const W = Array(N).fill("");
    da.forEach(n => (W[PLATZ[n - 1] - 1] = ORTE[n - 1][3]));
    return W;
  };
  const loesung = () =>
    `<span class="li-wort" role="img" aria-label="Lösungswort: ${da.size} von ${N} Buchstaben">${wort()
      .map(b => `<i class="${b ? "da" : ""}">${b}</i>`)
      .join("")}</span>`;
  const proz = (x, y) => `left:${(x / 12).toFixed(2)}%;top:${(y / 5.48).toFixed(2)}%`;
  const haekchen = () =>
    `<label class="li-merk"><input type="checkbox"${merkt ? " checked" : ""}> Auf meinem eigenen Gerät merken</label>`;

  function oben(p) {
    const n = naechste() || N;
    const [x, y] = ORTE[n - 1];
    const links = n > 5 && n < 11; // in der mittleren Reihe fährt sie nach links
    return `<section class="li"><div class="li-karte"><img class="li-bild" src="bilder/muenchen/linie.svg" alt="Straßenbahnlinie 1.7 mit 14 Haltestellen durch München">${ORTE.map(
      ([a, b, name], i) =>
        `<a href="#${p}-i17-${i + 1}" class="li-halt${da.has(i + 1) ? " fertig" : i + 1 == n ? " jetzt" : ""}" style="${proz(a, b)}" aria-label="Haltestelle ${i + 1}: ${name}${da.has(i + 1) ? ", Stempel " + ORTE[i][3] : ""}"><b>${da.has(i + 1) ? ORTE[i][3] : i + 1}</b><span>${name}</span></a>`,
    ).join(
      "",
    )}<img class="li-tram${links ? " links" : ""}" src="bilder/muenchen/tram.svg" alt="" style="${proz(x, y)}"></div>
  <div class="li-tafel"><div><h3>Mit der Linie 1.7 durch München</h3><p>Karl, das Murmeltier, ist zum ersten Mal in der Stadt. Bau ihm eine Präsentation, die ihm alles zeigt! An jeder Haltestelle gibt es einen Stempel mit einem Buchstaben. 14 Buchstaben ergeben das Lösungswort.</p><p class="ziele"><a class="laden hell" href="arbeitsblaetter/IT-1-7-reiseheft.pdf" target="_blank" rel="noopener">Reiseheft mit Fahrschein (PDF)</a></p></div>
  <form class="li-schein"><p><b>${da.size ? `Du hast ${da.size} von ${N} Stempeln` : "Schon unterwegs? Trag deine Buchstaben ein"}</b></p><div class="li-felder">${ORTE.map(
    (o, i) =>
      `<label><small>${i + 1}</small><input type="text" maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${da.has(i + 1) ? o[3] : ""}"${da.has(i + 1) ? ' class="ja" readonly' : ""} aria-label="Buchstabe von Haltestelle ${i + 1}, ${o[2]}"></label>`,
  ).join(
    "",
  )}</div>${da.size ? `<p class="li-loesung">Lösungswort: ${loesung()}</p>` : ""}${haekchen()}<p class="li-meldung" role="status"></p></form></div></section>`;
  }

  const kachel = n => (da.has(n) ? `Stempel ${ORTE[n - 1][3]}` : "");

  // Letzte Seite einer Kachel. stand: { geloest, von } zählt die Aufgaben der Stunde
  function schluss(n, stand) {
    const [, , name, b] = ORTE[n - 1];
    const soll = Math.ceil(stand.von * GENUG);
    if (stand.geloest >= soll) dazu(n);
    if (!da.has(n)) {
      const f = soll - stand.geloest;
      return `<div class="li-ende"><span class="li-stempel leer"><small>${name}</small><b>?</b></span><p>Für den Stempel ${f == 1 ? "fehlt dir noch <b>eine Aufgabe</b>" : `fehlen dir noch <b>${f} Aufgaben</b>`}.</p></div>`;
    }
    if (da.size == N) {
      return `<div class="li-ende"><span class="li-stempel"><small>${name}</small><b>${b}</b></span><div><p>Alle 14 Stempel! Das Lösungswort:</p>${loesung()}<p class="ziele"><button type="button" class="laden li-urkunde">Urkunde drucken</button></p></div></div>`;
    }
    return `<div class="li-ende"><span class="li-stempel"><small>${name}</small><b>${b}</b></span><p>Dein Stempel! Trag das <b>${b}</b> bei Nummer ${n} in deinen Fahrschein ein.</p></div>`;
  }

  // Urkunde: eigenes Fenster zum Drucken, der Name wird nicht gespeichert
  function urkunde() {
    let d = document.querySelector(".li-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.className = "li-dialog";
      d.setAttribute("aria-label", "Urkunde");
      document.body.append(d);
    }
    const heute = new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
    d.innerHTML = `<div class="li-blatt"><img src="bilder/informatik/i17.svg" alt=""><p>Urkunde</p><h2><input type="text" placeholder="Dein Name" aria-label="Dein Name" maxlength="40" autocomplete="off"></h2><p>hat Karl mit der Linie 1.7 durch München geführt und kann jetzt</p><p><b>Informationen suchen und prüfen, Folien gestalten und frei vortragen.</b></p><p>${loesung()}</p><p class="li-datum">München, ${heute}</p></div><p class="ziele"><button type="button" class="laden druck">Drucken</button><button type="button" class="laden hell zu">Schließen</button></p>`;
    d.querySelector(".druck").onclick = () => print();
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
  }

  function an(el, neu) {
    const q = s => el.querySelector(s);
    q(".li-merk input")?.addEventListener("change", e => {
      const ja = e.target.checked;
      if (ja && !merken(true)) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent =
          " Dieser Browser erlaubt das Merken nicht. Nimm den Fahrschein.";
      }
      if (!ja) merken(false);
    });
    q(".li-urkunde")?.addEventListener("click", urkunde);
    const F = [...el.querySelectorAll(".li-felder input")];
    const sag = t => {
      const m = q(".li-meldung");
      if (m) m.textContent = t;
    };
    F.forEach((f, i) => {
      f.oninput = () => {
        const w = f.value.trim().toUpperCase();
        f.value = w;
        f.classList.remove("nein");
        if (!w) return;
        if (w == ORTE[i][3]) {
          f.classList.add("ja");
          f.readOnly = true;
          dazu(i + 1);
          const weiter = F.slice(i + 1).find(x => !x.readOnly);
          sag(da.size == N ? "Alle 14 Stempel sind da!" : `Stimmt. ${da.size} von ${N} Stempeln.`);
          weiter?.focus();
          el.dataset.neu = 1;
        } else {
          f.classList.add("nein");
          sag(
            `Das ist nicht der Buchstabe von Haltestelle ${i + 1}. Schau noch einmal in deinen Fahrschein.`,
          );
          f.select();
        }
      };
      f.onfocus = () => f.select();
    });
    // Erst wenn man mit dem Eintippen fertig ist, fährt die Bahn weiter
    q(".li-schein")?.addEventListener("focusout", e => {
      if (el.dataset.neu && !q(".li-schein").contains(e.relatedTarget)) {
        delete el.dataset.neu;
        neu?.(`Willkommen zurück! Du hast ${da.size} von ${N} Stempeln.`);
      }
    });
    q(".li-schein")?.addEventListener("submit", e => {
      e.preventDefault();
      document.activeElement?.blur();
    });
  }

  THEMEN.i17.extras = { oben, kachel, schluss, an, fertig: n => da.has(n), merkt: () => merkt };
}

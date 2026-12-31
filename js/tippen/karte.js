/* Der Tippberg auf der Übersicht von Modul 1.1: Bergkarte, Passwort, Ausrüstung, Code und Urkunde.

   Das Bild dazu ist bilder/tippen/karte.svg. PUNKTE sind die Stationen auf dem Weg, in Pixeln von 1200 mal 560.
   Die Übersicht und die letzte Seite jeder Kachel holen sich alles über THEMEN.i11.extras (siehe lernen.js):
   oben(p)        Bergkarte über den Kacheln, p ist der Anfang der Adresse, zum Beispiel "6"
   unten()        Zeile unter den Kacheln
   kachel(n)      Schild auf Kachel n, zum Beispiel "12 von 15 Sternen"
   start(n)       Feld für den Code auf der ersten Seite von Etappe n
   schluss(n)     Text auf der letzten Seite von Etappe n
   an(el)         Knöpfe und Felder in el zum Leben erwecken */
const TIPPBERG = (() => {
  const S = TIPPSTAND;
  const PUNKTE = [
    [92, 486, "Basislager"],
    [222, 462, "Tannenwald"],
    [352, 490, "Bachbrücke"],
    [484, 458, "Kuhalm"],
    [612, 482, "Felsentreppe"],
    [738, 450, "Murmelwiese"],
    [868, 462, "Berghütte"],
    [1012, 428, "Seilbahn"],
    [1092, 348, "Wasserfall"],
    [962, 326, "Bergsee"],
    [826, 306, "Klettersteig"],
    [858, 222, "Schneefeld"],
    [950, 176, "Grat"],
    [1012, 100, "Gipfel"],
  ];
  const MAX = S.LEVEL * 3;
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  // Wo ist Frieda? An der ersten Etappe, die noch nicht geschafft ist
  const jetzt = () => PUNKTE.findIndex((_, i) => !S.geschafft(i + 1));

  const naechste = () => {
    const g = S.gesamt();
    const x = S.SACHEN.find(s => s[0] > g);
    return x
      ? `Noch ${x[0] - g} ${x[0] - g == 1 ? "Stern" : "Sterne"} bis zum Geschenk: ${x[2]}`
      : "Frieda hat die ganze Ausrüstung.";
  };

  const passwort = () =>
    `<span class="tk-wort" role="img" aria-label="Passwort: ${S.buchstaben().filter(Boolean).length} von 14 Buchstaben gefunden">${S.buchstaben()
      .map(b => `<i class="${b ? "da" : ""}">${b}</i>`)
      .join("")}</span>`;

  const stand = () =>
    `<div class="tk-stand"><p class="tk-code"><b>Dein Code:</b> <output>${S.code()}</output> <button type="button" class="tk-kopie">Kopieren</button></p><label class="tk-merk"><input type="checkbox"${S.merkt() ? " checked" : ""}> Auf meinem eigenen Gerät merken</label></div>`;

  function oben(p) {
    const i = jetzt();
    const hier = PUNKTE[i < 0 ? 13 : i];
    const los = S.gesamt() > 0;
    return `<section class="tk"><div class="tk-berg"><img class="tk-bild" src="bilder/tippen/karte.svg" alt="Der Tippberg mit 14 Stationen vom Basislager bis zum Gipfel">${PUNKTE.map(
      ([x, y, name], j) => {
        const n = S.etappe(j + 1);
        return `<a href="#${p}-i11-${j + 1}" class="tk-punkt${S.geschafft(j + 1) ? " fertig" : j == i ? " jetzt" : ""}" style="left:${(x / 12).toFixed(2)}%;top:${(y / 5.6).toFixed(2)}%" aria-label="Etappe ${j + 1}: ${name}, ${n} von ${MAX} Sternen"><b>${j + 1}</b><span>${name}${n ? `<br>${n} von ${MAX} Sternen` : ""}</span></a>`;
      },
    ).join(
      "",
    )}<span class="tk-tier" style="left:${(hier[0] / 12).toFixed(2)}%;top:${(hier[1] / 5.6).toFixed(2)}%">${TIPPEN.frieda()}</span></div>
  <div class="tk-tafel"><h3>Der Tippberg</h3>${
    los
      ? `<p class="tk-zahlen">${TIPPEN.STERN}<b>${S.gesamt()}</b> von ${S.ETAPPEN * MAX}${S.bonus() ? `, dazu ${S.bonus()} Bonussterne` : ""}</p><p>${naechste()}</p><p>${passwort()}</p>${stand()}`
      : "<p>Hilf Frieda bis zum Gipfel! In jeder Etappe warten fünf Level. Wer sie schafft, bekommt einen Buchstaben für das Passwort der Schatztruhe.</p>"
  }<form class="tk-eingabe"><label>${los ? "Anderen Code eingeben" : "Du warst schon da? Gib deinen Code ein"}<input type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="XXXX-XXXX-XXXX-XXXX"></label><button>Weiterspielen</button></form>${los ? '<p class="tk-klein"><button type="button" class="tk-datei">Spielstand als Datei speichern</button><label class="tk-auf">Datei öffnen<input type="file" accept=".tippberg,.json,.txt"></label><button type="button" class="tk-weg">Alles löschen</button></p>' : '<p class="tk-klein"><label class="tk-auf">Spielstand aus einer Datei öffnen<input type="file" accept=".tippberg,.json,.txt"></label></p>'}<p class="tk-meldung" role="status"></p></div></section>`;
  }

  // Auf der ersten Seite einer Etappe: Wer ohne Spielstand kommt, kann hier gleich seinen Code eingeben
  const start = n =>
    S.gesamt()
      ? `<div class="tk-start"><p class="tk-zahlen">${TIPPEN.STERN}<b>${S.gesamt()}</b> Sterne hast du schon. ${naechste()}.</p></div>`.replace(
          "..",
          ".",
        )
      : n > 1
        ? '<div class="tk-start"><form class="tk-eingabe"><label>Gib zuerst deinen Code aus dem Gipfelpass ein<input type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="XXXX-XXXX-XXXX-XXXX"></label><button>Weiterspielen</button></form><p class="tk-meldung" role="status"></p></div>'
        : "";

  const kachel = n => {
    const s = S.etappe(n);
    return s ? `${s} von ${MAX} Sternen` : "";
  };

  function schluss(n) {
    const s = S.etappe(n);
    const fehlt = Array.from({ length: S.LEVEL }, (_, i) => i + 1).filter(i => !S.level(n + "-" + i)?.sterne);
    const b = S.buchstaben()[n - 1];
    if (!s) {
      return `<p class="tk-zahlen">${TIPPEN.STERN}<b>0</b> von ${MAX} Sternen. Mit einem Stern in jedem Level bekommst du den Buchstaben für das Passwort.</p>`;
    }
    return `<div class="tk-schluss">${TIPPEN.frieda()}<div><p class="tk-zahlen">${TIPPEN.STERN}<b>${s}</b> von ${MAX} Sternen in dieser Etappe</p><p>${
      b
        ? `Dein Buchstabe für das Passwort: <kbd>${b}</kbd>`
        : `Für den Buchstaben brauchst du in jedem Level einen Stern.${fehlt.length < 5 ? ` Es ${fehlt.length == 1 ? "fehlt" : "fehlen"} noch Level ${fehlt.join(", ").replace(/, (\d)$/, " und $1")}.` : ""}`
    }</p><p>${passwort()}</p><p>${naechste()}</p></div></div>${stand()}<p class="quelle">Schreib den Code in deinen Gipfelpass. Damit spielst du an jedem Computer weiter.</p>`;
  }

  const datei = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([S.daten()], { type: "application/json" }));
    a.download = "Tippberg.tippberg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  function an(el, neu) {
    const q = s => el.querySelector(s);
    const sag = (t, gut) => {
      const m = el.querySelector(".tk-meldung") || q(".tk-stand");
      if (!m) return;
      if (m.classList.contains("tk-stand")) return;
      m.textContent = t;
      m.classList.toggle("gut", !!gut);
    };
    q(".tk-kopie")?.addEventListener("click", async e => {
      const o = q("output");
      try {
        await navigator.clipboard.writeText(o.textContent);
        e.target.textContent = "Kopiert";
      } catch (x) {
        getSelection().selectAllChildren(o);
      }
    });
    q(".tk-merk input")?.addEventListener("change", e => {
      const ja = e.target.checked;
      if (!S.merken(ja) && ja) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent =
          " Dieser Browser erlaubt das Merken nicht. Nimm den Code.";
      }
    });
    q(".tk-eingabe")?.addEventListener("submit", e => {
      e.preventDefault();
      const f = q(".tk-eingabe input");
      if (!f.value.trim()) return f.focus();
      if (S.lies(f.value)) {
        neu?.("Willkommen zurück! Dein Spielstand ist da.");
      } else {
        sag("Der Code stimmt nicht. Er hat 16 Zeichen. Vergleiche ihn genau mit deinem Zettel.");
      }
    });
    q(".tk-datei")?.addEventListener("click", datei);
    q(".tk-auf input")?.addEventListener("change", async e => {
      const f = e.target.files[0];
      if (!f) return;
      if (S.laden(await f.text())) {
        neu?.("Willkommen zurück! Dein Spielstand ist da.");
      } else {
        sag("In dieser Datei steckt kein Spielstand.");
      }
    });
    q(".tk-weg")?.addEventListener("click", e => {
      if (e.target.dataset.sicher) {
        S.neu();
        S.merken(false);
        neu?.("Der Spielstand ist gelöscht.");
      } else {
        e.target.dataset.sicher = 1;
        e.target.textContent = "Wirklich löschen?";
      }
    });
    return sag;
  }

  const unten = () =>
    '<p class="tk-lehrkraft">Für Lehrkräfte: <a href="tipptest.html">Tipptest erstellen und auswerten</a></p>';

  THEMEN.i11.extras = { oben, unten, start, kachel, schluss, an, fertig: S.geschafft, merkt: S.merkt };
  return { PUNKTE, esc, passwort, stand };
})();

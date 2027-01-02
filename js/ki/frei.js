/* Seite ki-labor.html: alle acht Programme des KI-Labors ohne Aufgaben, mit Ideen zum Ausprobieren.

   ki-labor.html#auge      öffnet gleich den Bilderkenner, #baum-3 die dritte Art der Baumschule
   LABOR       je Programm { was, name, kopf (Bild im Reiter), text, ideen, arten: [[Name, daten]], datei: 0 }
               daten: Einstellungen, sie stehen oben in der Datei des Programms
   datei       Nummer der Art, die man speichern kann. Bilderkenner, Regelbuch und Madame Chat legen eine .json-Datei an. Beim
               Öffnen wird jede Angabe geprüft (REINIGE), damit eine fremde Datei nichts anrichtet. Nichts kommt auf einen Server.
   Solange die Seite offen ist, bleibt jeder Stand erhalten, danach ist alles weg. */
{
  const LABOR = [
    {
      was: "schach",
      name: "Bauernschach",
      kopf: "katze",
      text: "Wer zuerst drüben ist, gewinnt. Kilian lernt mit Leckerli, der Professor rechnet voraus.",
      ideen: [
        "Lass Kilian 200 Partien üben und spiel dann gegen ihn.",
        "Auf welchen Brettern kannst du den Professor schlagen?",
        "Lernt Kilian mit Lob schneller oder mit Strafe?",
      ],
      arten: [
        [
          "",
          {
            gegner: "naepfe",
            groesse: [3, 3],
            wahl: true,
            training: true,
            regelWahl: true,
            tiefeWahl: true,
            blick: true,
          },
        ],
      ],
    },
    {
      was: "garten",
      name: "Stöckchen-Garten",
      kopf: "kilian",
      text: "Bau einen Garten und lass Kilian das Stöckchen suchen. Auf jedem Feld merkt er sich, welche Richtung sich lohnt.",
      ideen: [
        "Was macht er, wenn die Wurst mehr zählt als das Stöckchen?",
        "Bau eine Abkürzung ein, die er erst nach vielen Ausflügen findet.",
        "Stell den Weitblick auf 0. Was geht schief?",
      ],
      arten: [
        [
          "",
          {
            karte: ["K...#.", ".##.#.", ".P..W.", ".##.#.", "....#S"],
            bauen: true,
            regler: ["neugier", "lernrate", "weitblick"],
            lohnWahl: ["S", "W", "P"],
            lohn: { S: 10, W: 1, P: -3, B: 3, schritt: -0.1 },
          },
        ],
      ],
    },
    {
      was: "regeln",
      name: "Regelbuch",
      kopf: "inge",
      text: "Schreib WENN-DANN-Regeln. Ein Schluss darf die Bedingung der nächsten Regel sein. Rechts kreuzt du an, was stimmt.",
      ideen: [
        "Welches Buch, welche Pizza, welche AG passt zu wem?",
        "Tiere bestimmen: Hat es Federn? Kann es fliegen?",
        "Findest du einen Fall, zu dem dein System nichts sagt?",
      ],
      datei: 0,
      arten: [
        [
          "",
          {
            modus: "bauen",
            frei: true,
            regeln: [
              { wenn: ["hat Federn", "kann schwimmen"], dann: "ist ein Wasservogel" },
              { wenn: ["ist ein Wasservogel", "ist ganz weiß"], dann: "Vielleicht ein Schwan" },
            ],
          },
        ],
      ],
    },
    {
      was: "baum",
      name: "Baumschule",
      kopf: "astrid",
      text: "Aus Beispielen wird ein Entscheidungsbaum: von Hand, vom Computer oder aus deiner eigenen Tabelle.",
      ideen: [
        "Wie viele Fragen brauchst du von Hand? Geht es mit weniger?",
        "Bei welcher Tiefe wird aus Lernen Auswendiglernen?",
        "Kopier eine Tabelle aus Excel. In der letzten Spalte steht das Ergebnis.",
      ],
      arten: [
        ["Wurstdiebe von Hand", { modus: "hand", satz: "wurst", testen: true }],
        [
          "300 Hunde automatisch",
          {
            modus: "automat",
            satz: "muenchen",
            training: 200,
            pruefung: 100,
            tiefe: 3,
            tiefeWahl: true,
            mengeWahl: true,
            merkmalWahl: true,
          },
        ],
        [
          "Kurve je Tiefe",
          {
            modus: "automat",
            satz: "muenchen",
            training: 200,
            pruefung: 100,
            tiefe: 3,
            tiefeWahl: true,
            kurve: true,
            matrix: true,
          },
        ],
        [
          "Hundestaffel",
          {
            modus: "automat",
            satz: "staffel",
            training: 300,
            pruefung: 100,
            tiefe: 3,
            jury: true,
            merkmalWahl: true,
          },
        ],
        [
          "Eigene Tabelle",
          {
            modus: "automat",
            satz: "muenchen",
            training: 200,
            pruefung: 100,
            tiefe: 3,
            tiefeWahl: true,
            eigene: true,
          },
        ],
      ],
    },
    {
      was: "auge",
      name: "Bilderkenner",
      kopf: "lea",
      text: "Sammeln, trainieren, testen. Mit Kamera, Bilddateien oder gemalt. <b>Nur Dinge, keine Gesichter!</b> Kein Bild verlässt dein Gerät.",
      ideen: [
        "Stift, Radiergummi, Schere: Wie viele Bilder braucht er?",
        "Teste vor einem ganz anderen Hintergrund.",
        "Was sagt er zu einem Ding, das er nie gelernt hat?",
      ],
      datei: 0,
      arten: [
        [
          "Eigene Bilder",
          {
            klassen: ["Klasse 1", "Klasse 2"],
            namen: true,
            mehr: true,
            quellen: ["kamera", "datei", "malen"],
            waerme: true,
            mindestens: 3,
          },
        ],
        [
          "Hunderassen",
          {
            klassen: ["Dackel", "Pudel", "Mops"],
            quellen: ["album"],
            alben: {
              "Leas Album": [
                ["dackel", "wiese", 4],
                ["pudel", "wiese", 4],
                ["mops", "wiese", 4],
              ],
              Wintertag: [
                ["dackel", "schnee", 4],
                ["pudel", "schnee", 4],
                ["mops", "schnee", 4],
              ],
            },
            tests: {
              "Auf der Wiese": [
                ["dackel", "wiese", 3],
                ["pudel", "wiese", 3],
                ["mops", "wiese", 3],
              ],
              "Im Zimmer": [
                ["dackel", "zimmer", 3],
                ["pudel", "zimmer", 3],
                ["mops", "zimmer", 3],
              ],
            },
            alle: true,
            waerme: true,
          },
        ],
        [
          "Husky und Wolf",
          {
            klassen: ["Husky", "Wolf"],
            quellen: ["album"],
            alben: {
              "Album vom Förster": [
                ["husky", "wiese", 6],
                ["wolf", "schnee", 6],
              ],
              "Neues Album": [
                ["husky", "schnee", 5],
                ["wolf", "wiese", 5],
              ],
            },
            tests: {
              "Wie im Album": [
                ["husky", "wiese", 4],
                ["wolf", "schnee", 4],
              ],
              "Andere Orte": [
                ["husky", "schnee", 4],
                ["wolf", "wiese", 4],
              ],
            },
            alle: true,
            waerme: true,
          },
        ],
      ],
    },
    {
      was: "rudel",
      name: "Rudelfinder",
      kopf: "klaus",
      text: "Klaus Ter sucht Gruppen, ohne dass ihm jemand die Antwort verrät. Das Verfahren heißt k-Means.",
      ideen: [
        "Wirf die Näpfe öfter neu. Wie kurz wird der beste Laufweg?",
        "Was richten zwei Ausreißer an?",
        "Ab wie vielen Farben erkennst du das Bild wieder?",
      ],
      arten: [
        ["Hunde auf der Wiese", { satz: "wiese", k: 3, saat: 5 }],
        ["Kundschaft im Hundesalon", { satz: "salon", k: 2, kWahl: true, saat: 4 }],
        ["Mit Ausreißern", { satz: "ausreisser", k: 2, saat: 3 }],
        ["Näpfe selbst ziehen", { modus: "hand", satz: "salon", k: 4 }],
        ["Farben eines Bildes", { modus: "farben", k: 4, bild: "bilder/informatik/i273.svg" }],
      ],
    },
    {
      was: "neuron",
      name: "Netzwerkstatt",
      kopf: "ron",
      text: "Ein Neuron zählt Gewichte zusammen und feuert ab einer Schwelle. Viele davon ergeben ein Netz, das selbst lernt.",
      ideen: [
        "Welche Aufgabe schafft ein einziges Neuron nie?",
        "Wie klein darf das Netz für die Insel sein?",
        "Schaffst du die Spirale? Breit oder tief?",
      ],
      arten: [
        [
          "Ein Neuron",
          {
            aufgaben: [
              {
                name: "Und",
                text: "Ron bellt nur, wenn es klingelt und Nacht ist.",
                eingaenge: ["Es klingelt", "Es ist Nacht"],
                kurz: ["klingelt", "Nacht"],
                soll: [0, 0, 0, 1],
              },
              {
                name: "Oder",
                text: "Ron bellt, wenn es klingelt oder raschelt.",
                eingaenge: ["Es klingelt", "Es raschelt"],
                kurz: ["klingelt", "raschelt"],
                soll: [0, 1, 1, 1],
              },
              {
                name: "Weder noch",
                text: "Ron bellt nur, wenn gar nichts zu hören ist.",
                eingaenge: ["Es klingelt", "Es raschelt"],
                kurz: ["klingelt", "raschelt"],
                soll: [1, 0, 0, 0],
              },
              {
                name: "Entweder oder",
                text: "Entweder klingelt es oder es raschelt, aber nicht beides.",
                eingaenge: ["Es klingelt", "Es raschelt"],
                kurz: ["klingelt", "raschelt"],
                soll: [0, 1, 1, 0],
              },
            ],
          },
        ],
        [
          "Neuron mit Helfern",
          {
            aufgaben: [
              {
                name: "Entweder oder",
                text: "Oda und Undine hören zuerst hin. Ron hört nur auf die beiden.",
                eingaenge: ["Es klingelt", "Es raschelt"],
                kurz: ["klingelt", "raschelt"],
                soll: [0, 1, 1, 0],
                helfer: [
                  { name: "Oda", w: [1, 1], s: 1 },
                  { name: "Undine", w: [1, 1], s: 2 },
                ],
              },
              {
                name: "Beides oder nichts",
                text: "Ron bellt bei beidem und bei gar nichts.",
                eingaenge: ["Es klingelt", "Es raschelt"],
                kurz: ["klingelt", "raschelt"],
                soll: [1, 0, 0, 1],
                helfer: [
                  { name: "Oda", w: [1, 1], s: 1 },
                  { name: "Undine", w: [1, 1], s: 2 },
                ],
              },
            ],
          },
        ],
        [
          "Netz aus Neuronen",
          { modus: "netz", formen: ["gerade", "insel", "ecken", "spirale"], netz: [4], umbau: true },
        ],
      ],
    },
    {
      was: "sprache",
      name: "Plapperkasten",
      kopf: "gepetta",
      text: "Gepetta rät immer das nächste Wort. Madame Chat folgt festen Regeln. Beide reden gern, verstehen aber nichts.",
      ideen: [
        "Gib Gepetta einen eigenen Text, mindestens zwanzig Sätze.",
        "Wie viel Gedächtnis braucht sie für sinnvolle Sätze?",
        "Bau Madame Chat zum Auskunftsbüro deiner Schule um.",
      ],
      datei: 2,
      arten: [
        [
          "Gepetta",
          {
            text: "hunde",
            anfaenge: ["Der Hund", "Die Katze", "Kilian", "Im Winter"],
            gedaechtnis: 2,
            kreativ: 1,
            regler: ["kreativ", "gedaechtnis"],
            lesen: true,
            eigener: true,
          },
        ],
        [
          "Gepettas Faktencheck",
          {
            text: "fakten",
            anfaenge: ["Der Olympiaturm", "Der Eiffelturm", "Die Isar", "Goethe", "Die Zugspitze"],
            gedaechtnis: 2,
            regler: ["gedaechtnis", "kreativ"],
            pruefen: true,
          },
        ],
        [
          "Madame Chat",
          {
            modus: "chat",
            bauen: true,
            regeln: [
              { wenn: "hallo, guten tag, servus, hi", dann: "Bonjour! Schön, dass du da bist." },
              { wenn: "ich heiße *", dann: "Enchantée, *! Was für ein schöner Name." },
              {
                wenn: "traurig, müde, langweilig",
                dann: "Oh, mon chou! Da hilft ein Spaziergang an der Isar.",
              },
            ],
          },
        ],
      ],
    },
  ];

  const q = x => document.querySelector(x);
  const feld = q(".ki-seite");
  const leiste = q(".kilab-wahl");
  const esc = t =>
    String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const art = {}; // je Programm die zuletzt gewählte Art
  let P = LABOR[0];
  let L = null; // das laufende Labor

  leiste.innerHTML = LABOR.map(
    p =>
      `<button type="button" data-was="${p.was}"><img src="bilder/hunde/kopf-${p.kopf}.svg" alt=""><span>${p.name}</span></button>`,
  ).join("");

  /* ---------- Dateien: prüfen und öffnen ---------- */
  const text = (t, n) => (typeof t == "string" ? t.slice(0, n) : "");
  const liste = (x, n) => (Array.isArray(x) ? x.slice(0, n) : []);
  const BILD = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
  const REINIGE = {
    auge(j) {
      const klassen = liste(j.klassen, 4).map((k, i) => ({
        name: text(k?.name, 18).trim() || "Klasse " + (i + 1),
        bilder: liste(k?.bilder, 80)
          .filter(b => typeof b == "string" && b.length < 60000 && BILD.test(b))
          .map(url => ({ url })),
      }));
      if (klassen.length < 2) throw new Error("keine Klassen");
      return { klassen, ansicht: "sammeln", trainiert: 0, gesehen: null, laeufe: [] };
    },
    regeln: j => ({
      regeln: liste(j.regeln, 12).map(r => ({
        wenn: liste(r?.wenn, 2)
          .map(t => text(t, 60).trim())
          .filter(Boolean),
        dann: text(r?.dann, 60).trim(),
      })),
      eigene: [],
    }),
    sprache: j => ({
      regeln: liste(j.regeln, 12).map(r => ({ wenn: text(r?.wenn, 120), dann: text(r?.dann, 300) })),
    }),
  };
  const PACKE = {
    auge: w => ({ klassen: w.klassen.map(k => ({ name: k.name, bilder: k.bilder.map(b => b.url) })) }),
    regeln: w => ({ regeln: w.regeln }),
    sprache: w => ({ regeln: w.regeln }),
  };
  const sag = (t, art_ = "") => L?.melde(t, art_);
  function sichern() {
    const j = { kilabor: 1, programm: P.was, ...PACKE[P.was](L.w) };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(j)], { type: "application/json" }));
    a.download = `ki-labor-${P.name.toLowerCase()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    sag("Gespeichert. Die Datei liegt bei deinen Downloads.", "ja");
  }
  async function oeffnen(datei) {
    try {
      if (!datei || datei.size > 2e7) throw new Error("zu groß");
      const j = JSON.parse(await datei.text());
      if (j?.kilabor != 1 || !Object.hasOwn(REINIGE, j.programm)) throw new Error("fremde Datei");
      const neu = REINIGE[j.programm](j);
      await zeige(j.programm, LABOR.find(p => p.was == j.programm).datei);
      L.vonVorn();
      await L.w.setze({ ...L.w.stand(), ...neu });
      L.merke();
      sag("Geöffnet. Alles ist wieder da.", "ja");
    } catch (e) {
      console.warn(e);
      sag("Diese Datei kann das KI-Labor nicht lesen. Nimm eine, die du hier gespeichert hast.", "nein");
    }
  }

  /* ---------- Ein Programm zeigen ---------- */
  async function zeige(was, nr = art[was] || 0) {
    P = LABOR.find(p => p.was == was) || LABOR[0];
    nr = Math.min(Math.max(0, nr), P.arten.length - 1);
    art[P.was] = nr;
    leiste.querySelectorAll("button").forEach(k => k.setAttribute("aria-pressed", k.dataset.was == P.was));
    history.replaceState(null, "", "#" + P.was + (nr ? "-" + (nr + 1) : ""));
    document.title = `${P.name} – KI-Labor, Lernwebseite Herr Berglehner`;
    const el = document.createElement("div");
    el.className = "ki";
    el.innerHTML = '<p class="ki-warten">Das KI-Labor wird geladen …</p>';
    feld.replaceChildren(el);
    try {
      await KISTAND.lade(P.was);
    } catch (e) {
      el.innerHTML =
        '<p class="ki-warten">Das Programm konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu.</p>';
      return;
    }
    if (!el.isConnected) return; // schon weitergeklickt
    const datei = P.datei === nr;
    const neben = `${P.arten.length > 1 ? `<div class="kilab-arten">${P.arten.map(([n], i) => `<button type="button" data-nr="${i}" aria-pressed="${i == nr}">${esc(n)}</button>`).join("")}</div>` : ""}<h3>Probier aus</h3><ul class="kilab-ideen">${P.ideen.map(t => `<li>${t}</li>`).join("")}</ul>${datei ? '<div class="kilab-datei"><button type="button" data-d="sichern">Speichern</button><label class="kilab-auf">Öffnen<input type="file" accept=".json,application/json"></label></div>' : ""}`;
    L = KILABOR(
      el,
      { programm: P.was, daten: P.arten[nr][1], text: `<p>${P.text}</p>`, frei: true },
      { ort: `frei/${P.was}/${nr}`, neben },
    );
  }
  leiste.onclick = e => {
    const k = e.target.closest("[data-was]");
    if (k) zeige(k.dataset.was);
  };
  feld.addEventListener("click", e => {
    const k = e.target.closest("[data-nr], [data-d]");
    if (!k) return;
    if (k.dataset.nr) zeige(P.was, +k.dataset.nr);
    else if (k.dataset.d == "sichern") sichern();
  });
  feld.addEventListener("change", e => {
    if (!e.target.matches('.kilab-auf input[type="file"]')) return;
    const [datei] = e.target.files;
    e.target.value = "";
    oeffnen(datei);
  });
  const ausAdresse = () => {
    const [was, nr] = location.hash.slice(1).split("-");
    zeige(was, nr ? nr - 1 : undefined);
  };
  addEventListener("hashchange", ausAdresse);
  ausAdresse();
}

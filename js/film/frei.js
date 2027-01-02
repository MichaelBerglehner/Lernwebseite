/* Seite filmstudio.html: die Programme des Filmstudios ohne Aufgaben, mit Ideen zum Ausprobieren.

   filmstudio.html#schnitt    öffnet gleich den Schneidetisch, #klappe die Filmklappe, #mappe-board das Storyboard der Filmmappe
   STUDIO   je Programm { was, name, kopf (Bild im Reiter), text, ideen, arten: [[Name, daten]] }
            daten: Einstellungen, sie stehen oben in der Datei des Programms
   Die Filmmappe ist kein Programm im Rahmen, sie füllt die ganze Seite.
   Solange die Seite offen ist, bleibt jeder Stand erhalten. Filme und Töne speichert man als Datei, die Filmmappe auch im Browser. */
{
  const ALLES = ["brunnen", "kugel", "weint", "quak", "deal", "flucht", "tuer", "teller", "wurf", "doch"];
  const STUDIO = [
    {
      was: "kamera",
      name: "Kamera",
      kopf: "carmen",
      text: "Stell die Kamera auf, wo du willst. Unten im Filmstreifen sammeln sich deine Bilder.",
      ideen: [
        "Zeig dieselbe Figur einmal stark und einmal ganz verloren.",
        "Erzähl eine Geschichte in vier Bildern.",
        "Schalte das Drittelraster ein und setz die Augen auf die obere Linie.",
      ],
      arten: [
        ["Frei aufnehmen", { modus: "frei" }],
        ["Gespräch und Achse", { modus: "achse" }],
        [
          "Bewegung erkennen",
          { modus: "bewegung", filme: ["fahrt", "zoom", "umkreisung", "neigen", "schwenk", "parallel"] },
        ],
        ["Pannendreh", { programm: "pannen" }],
      ],
    },
    {
      was: "ton",
      name: "Ton",
      kopf: "mick",
      text: "Nimm deine Stimme auf oder öffne eine Tondatei. Dann schneiden, filtern, Musik darunterlegen und als WAV speichern.",
      ideen: [
        "Sprich den Kommentar zu deinem Film ein.",
        "Nimm mit beiden Reglern alles unter 400 und über 3000 Hertz weg: Das klingt nach Telefon.",
        "Stell die Musik so leise, dass man jedes Wort versteht.",
      ],
      arten: [
        [
          "Eigene Aufnahme",
          {
            werkzeuge: ["schneiden", "stumm", "laut", "blenden", "filter", "musik", "aufnahme", "speichern"],
          },
        ],
        ["Mikrofone", { programm: "richtung" }],
        ["Pegeltaucher", { modus: "pegel", sprich: "Quak und guten Abend.|Hier ist Ihr Wetterfrosch." }],
      ],
    },
    {
      was: "schnitt",
      name: "Schnitt",
      kopf: "hartmut",
      text: "Hol dir Klipps aus dem Regal oder öffne eigene Videos. Der fertige Film kommt als Datei heraus.",
      ideen: [
        "Mach aus dem Froschkönig einen Gruselfilm.",
        "Erzähl das Märchen in zehn Sekunden.",
        "Öffne eigene Videos vom Handy. Sie bleiben auf deinem Gerät.",
      ],
      arten: [
        [
          "Alle Werkzeuge",
          {
            material: ALLES,
            werkzeuge: [
              "ordnen",
              "kuerzen",
              "teilen",
              "loeschen",
              "blende",
              "text",
              "musik",
              "ton",
              "filter",
              "overlay",
              "datei",
              "export",
              "projekt",
            ],
          },
        ],
        ["Schnitte zählen", { modus: "analyse", film: "premiere" }],
      ],
    },
    {
      was: "presse",
      name: "Presse",
      kopf: "blenda",
      text: "Hier siehst und hörst du, warum Dateien groß sind und was beim Pressen verloren geht.",
      ideen: [
        "Wie klein bekommst du das Bild, bis Grazia nicht mehr zu erkennen ist?",
        "Ab welcher Zahl von Messungen klingt Paula wie am Telefon?",
        "Welche Szene lässt sich am besten pressen? Warum?",
      ],
      arten: [
        ["Film", { modus: "film", szenen: ["weint", "flucht", "deal"] }],
        ["Bild", { modus: "bild", klipp: "deal", t: 2 }],
        ["Ton", { modus: "ton" }],
        ["Exportschalter", { modus: "export" }],
      ],
    },
    {
      was: "klappe",
      name: "Klappe",
      kopf: "adebar",
      text: "Die Klappe führt euch durch jeden Take. Mit dem Knopf unten rechts füllt sie den ganzen Bildschirm.",
      ideen: [
        "Habt ihr eine Filmmappe offen, kommen Szene und Bild aus eurem Storyboard.",
        "Ohne Filmmappe stellt ihr die Zahlen selbst ein.",
        "Haltet die Klappe so vor die Kamera, dass man die Zahlen lesen kann.",
      ],
      arten: [["", {}]],
    },
    {
      was: "check",
      name: "Film-Check",
      kopf: "anke",
      text: "Öffne deinen fertigen Film. Anke Unke sucht nach allem, was nicht passt. Der Film bleibt auf deinem Gerät.",
      ideen: [
        "Prüfe vor jeder Abgabe Länge, Auflösung, Ton und Dateigröße.",
        "Ein rotes Kreuz ist kein Weltuntergang. Darunter steht, was hilft.",
      ],
      arten: [
        ["Eigener Film", { modus: "film" }],
        [
          "Probefilm aus Stunde 6",
          {
            modus: "uebung",
            reihe: ["brunnen", "kugel", "quak", "deal", "flucht", "tuer"],
            blende: ["flucht", "tuer"],
          },
        ],
      ],
    },
    { was: "mappe", name: "Filmmappe", kopf: "paula-3" },
  ];

  const q = x => document.querySelector(x);
  const feld = q(".ki-seite");
  const leiste = q(".kilab-wahl");
  const art = {}; // je Programm die zuletzt gewählte Art
  let P = STUDIO[0];

  leiste.innerHTML = STUDIO.map(
    p =>
      `<button type="button" data-was="${p.was}"><img src="bilder/paula/kopf-${p.kopf}.svg" alt=""><span>${p.name}</span></button>`,
  ).join("");

  const fehler = el =>
    (el.innerHTML =
      '<p class="ki-warten">Das Programm konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu.</p>');

  async function mappe(blatt) {
    const el = document.createElement("div");
    el.className = "fb-frei";
    el.innerHTML =
      '<nav class="pm-reiter" aria-label="Blätter"></nav><div class="fb-platz"><p>Die Filmmappe wird geladen …</p></div>';
    feld.replaceChildren(el);
    try {
      await FILMSTAND.mappe();
    } catch (e) {
      return fehler(el);
    }
    if (!el.isConnected) return;
    const hin = k => {
      history.replaceState(null, "", "#mappe" + (k == "blick" ? "" : "-" + k));
      const platz = document.createElement("div");
      platz.className = "fb-platz";
      el.querySelector(".fb-platz").replaceWith(platz);
      FILMMAPPE.zeig(platz, k, { hin });
      el.querySelector(".pm-reiter").innerHTML = ["blick", ...FILMBLAETTER.REIHE]
        .map(
          x =>
            `<button type="button" data-x="${x}"${x == k ? ' aria-current="page"' : ""}>${FILMBLAETTER[x].n}</button>`,
        )
        .join("");
      el.querySelectorAll("[data-x]").forEach(b => (b.onclick = () => hin(b.dataset.x)));
    };
    hin(blatt && FILMBLAETTER.REIHE.includes(blatt) ? blatt : "blick");
  }

  async function zeige(was, nr = art[was] || 0) {
    P = STUDIO.find(p => p.was == was) || STUDIO[0];
    leiste.querySelectorAll("button").forEach(k => k.setAttribute("aria-pressed", k.dataset.was == P.was));
    document.title = `${P.name} – Filmstudio, Lernwebseite Herr Berglehner`;
    document.body.dataset.was = P.was;
    if (typeof TONWERK != "undefined") TONWERK.stille();
    if (P.was == "mappe") return mappe(nr);
    nr = Math.min(Math.max(0, +nr || 0), P.arten.length - 1);
    art[P.was] = nr;
    history.replaceState(null, "", "#" + P.was + (nr ? "-" + (nr + 1) : ""));
    const el = document.createElement("div");
    el.className = "ki filmstudio";
    el.innerHTML = '<p class="ki-warten">Das Filmstudio wird geladen …</p>';
    feld.replaceChildren(el);
    const { programm = P.was, ...daten } = P.arten[nr][1];
    try {
      await FILMSTAND.lade(programm);
    } catch (e) {
      console.error(e);
      return fehler(el);
    }
    if (!el.isConnected) return; // schon weitergeklickt
    const neben = `${P.arten.length > 1 ? `<div class="kilab-arten">${P.arten.map(([n], i) => `<button type="button" data-nr="${i}" aria-pressed="${i == nr}">${n}</button>`).join("")}</div>` : ""}<h3>Probier aus</h3><ul class="kilab-ideen">${P.ideen.map(t => `<li>${t}</li>`).join("")}</ul>${P.was == "schnitt" ? '<p class="fb-mehr"><a href="drehmaterial.html">Klipps und Musik fürs Handy</a></p>' : ""}`;
    KILABOR(
      el,
      { programm, daten, text: `<p>${P.text}</p>`, frei: true },
      { ort: `frei/${P.was}/${nr}`, neben, stand: FILMSTAND },
    );
  }
  leiste.onclick = e => {
    const k = e.target.closest("[data-was]");
    if (k) zeige(k.dataset.was);
  };
  feld.addEventListener("click", e => {
    const k = e.target.closest("[data-nr]");
    if (k) zeige(P.was, +k.dataset.nr);
  });
  const ausAdresse = () => {
    const [was, nr] = location.hash.slice(1).split("-");
    zeige(was, was == "mappe" ? nr : nr ? nr - 1 : undefined);
  };
  addEventListener("hashchange", ausAdresse);
  ausAdresse();
}

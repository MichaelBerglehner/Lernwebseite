/* Seite blockwerkstatt.html: die Blockwerkstatt ohne Aufgabe. blockwerkstatt.html#strand öffnet gleich den Strand.
   Jede Welt hat ihre Bausteine, ein Startprogramm (anfang) und einen Namen für die Datei beim Speichern. */
{
  const ZAHLEN = [
    ["mal", 4],
    "immer",
    ["solange"],
    ["falls"],
    ["sonst"],
    ["warte", 1],
    ["vergleich", 1, "<", 10],
    ["und"],
    "nicht",
    ["rechne", 1, "+", 1],
    ["zufall", 1, 6],
  ];
  const BUEHNE = [
    ["klick"],
    ["taste", "leer"],
    ["lauf", 10, "rechts"],
    "platz",
    ["flieg", 5],
    "prall",
    "hoch",
    "salto",
    ["sagezeit", "Hallo", 2],
    ["sage", "Hallo"],
    ["ton", "pling"],
    "bunt",
    ["werde", "groesser"],
    ["gedrueckt", "rechts"],
    ...ZAHLEN,
    "ende",
  ];
  const FREI = {
    ardubot: {
      name: "Ardubot",
      titel: "Mein Ardubot",
      text: "Der virtuelle Ardubot schafft 20 cm in einer Sekunde. Unter der Arena wählst du die Karte: leer, Strecke oder Hindernisse.",
      welt: {
        art: "arena",
        // prettier-ignore
        varianten: [
          { start: [30, 50, 0] },
          { start: [50, 22, 0], linien: [{ punkte: [[25, 20], [125, 20], [125, 80], [25, 80]], rund: 24, zu: true }] },
          { start: [20, 80, -45], waende: [[62, 30, 26, 26]], dosen: [[115, 70], [35, 25]] },
        ],
      },
      bloecke: [
        ["fvorz", 1],
        ["fzurz", 1],
        ["flinksz", 1],
        ["frechtsz", 1],
        "fvor",
        "fzur",
        "flinks",
        "frechts",
        "fkl",
        "fkr",
        "stopp",
        ["led", "rot", "an"],
        ["hupe", 0.3],
        ["sage", "Hallo"],
        "cm",
        "linie",
        "hindernis",
        ...ZAHLEN,
      ],
      zeit: 3600,
    },
    strand: {
      name: "Strand",
      titel: "Mein Spiel",
      text: "Bau ein eigenes Spiel. Oben wählst du aus, wessen Programm du gerade siehst.",
      welt: {
        art: "buehne",
        hintergrund: "strand",
        figuren: {
          ball: { name: "Ball", x: -60, y: 70, w: -52, g: 46, r: 21 },
          rosi: { name: "Rosi", bild: "rosi-spielt", x: 0, y: -96, g: 104, flach: [46, 36] },
        },
      },
      bloecke: [...BUEHNE, ["beruehrt", "rosi"], ["beruehrt", "sand"]],
    },
    disco: {
      name: "Disco",
      titel: "Meine Disco",
      text: "Willi, Heinz und Gisela warten auf Klicks und Tasten.",
      welt: {
        art: "buehne",
        hintergrund: "meer",
        figuren: {
          heinz: { name: "Heinz", x: 0, y: -45, g: 132 },
          willi: { name: "Willi", x: -150, y: 42, g: 92 },
          gisela: { name: "Gisela", x: 150, y: 46, g: 96 },
        },
      },
      bloecke: [...BUEHNE, ["licht", "an"], ["beruehrt", "rand"]],
    },
    schnecke: {
      name: "Schnecke",
      titel: "Mein Bild",
      text: "Susi zeichnet mit ihrer Spur. Probiere Wiederholungen in Wiederholungen!",
      welt: { art: "spur", flaeche: 460 },
      worte: { gehe: "krieche {z} Schritte" },
      bloecke: [["gehe", 100], ["rgrad", 90], ["lgrad", 90], ["farbe", "lila"], ["spur", "aus"], ...ZAHLEN],
    },
  };

  const nav = document.querySelector("#wahl");
  nav.innerHTML = Object.entries(FREI)
    .map(([k, w]) => `<button type="button" data-w="${k}" aria-pressed="false">${w.name}</button>`)
    .join("");
  const zeige = k => {
    nav.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.w == k));
    const w = FREI[k];
    const feld = document.querySelector(".bf-feld");
    feld.innerHTML = '<div class="bw"></div>';
    BLOCKWERKSTATT.bau(
      feld.firstChild,
      { ...w, datei: w.titel, neueVariable: true, stufen: [{}] },
      { ort: "frei-" + k + "-", frei: true },
    );
  };
  nav.onclick = e => {
    const k = e.target.closest("button")?.dataset.w;
    if (!k) return;
    history.replaceState(null, "", "#" + k);
    zeige(k);
  };
  BLOCKSTAND.lade()
    .then(() => zeige(FREI[location.hash.slice(1)] ? location.hash.slice(1) : "ardubot"))
    .catch(
      () =>
        (document.querySelector(".bw-warten").textContent =
          "Die Blockwerkstatt konnte nicht geladen werden. Bitte lade die Seite neu."),
    );
}

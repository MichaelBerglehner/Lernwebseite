/* Hulda passt auf: die Übersicht von Modul 2.2.2.

   Leuchtfest der Glühwürmchen an der Isar, die Hornissen machen die Nachtwache. Die Schicht dauert 14 Schulstunden zu
   45 Minuten, von 18:00 bis 4:30 Uhr. Am Himmel üben vierzehn Glühwürmchen ein Leuchtbild: Jede geschaffte Stunde bringt
   ein Licht dazu, und die Gäste raten, was es wird. Erst mit dem letzten Licht sieht man, dass es Hulda ist.
   Die Lichter führen zu den Stunden. Ein Klick auf eine Figur zeigt, was sie gerade denkt. „Generalprobe!“ lässt alle
   Glühwürmchen noch einmal von der Wiese an ihren Platz fliegen.

   BILD      Plätze am Himmel, je Stunde [x, y] in Prozent. Dieselben Zahlen stehen in erzeuger/bilder-2-2-2.py
   LINIEN    welche Lichter verbunden sind
   RATEN     je Stunde [Bild, Name, was sie im Leuchtbild sieht]
   REDEN     je Figur [Name, Satz am Anfang, Satz mit 1 bis 7 Stunden, Satz mit 8 bis 13, Satz am Ende]
   Die Bilder zeichnet erzeuger/bilder-2-2-2.py, das Aussehen steht in css/hulda.css. */
const HULDA = (() => {
  const B = "bilder/hulda/";
  const F = "bilder/figuren/";

  const BILD = [
    [50, 97],
    [35, 72],
    [65, 72],
    [37, 50],
    [63, 50],
    [50, 38],
    [7, 30],
    [17, 56],
    [93, 30],
    [83, 56],
    [38, 20],
    [62, 20],
    [27, 3],
    [73, 3],
  ];
  const LINIEN = [
    [1, 2],
    [1, 3],
    [2, 3],
    [2, 4],
    [3, 5],
    [4, 5],
    [4, 6],
    [5, 6],
    [6, 7],
    [7, 8],
    [8, 4],
    [6, 9],
    [9, 10],
    [10, 5],
    [6, 11],
    [6, 12],
    [11, 12],
    [11, 13],
    [12, 14],
  ];
  const N = BILD.length;

  const RATEN = [
    ["knete", "Kröte Knete", "Ein Punkt. Dafür habe ich das Fernglas mitgebracht?"],
    ["grillhild", "Grillhild", "Ein Strich! Ich spüre schon die Kunst."],
    ["hannes", "Hannes", "Eine Pizzaecke!"],
    ["kuno", "Kuno", "Eine Pizzaecke mit Strohhalm. Eilmeldung!"],
    ["amei", "Amei", "Ein Bleistift. Endlich etwas Vernünftiges."],
    ["justina", "Justina", "Eine Rakete! Leider falsch herum."],
    ["wiebke", "Wiebke", "Die Rakete hängt jetzt an einer Wäscheleine. Glaube ich."],
    ["zenzi", "Zenzi", "Eine Kaffeekanne!"],
    ["zenzi", "Zenzi", "Sag ich doch, eine Kaffeekanne. Da ist der Ausguss."],
    ["ego", "Falter Ego", "Das bin ja ich! Ohne Kopf, aber eindeutig ich."],
    ["ego", "Falter Ego", "Jetzt bekomme ich einen Hals. Ich hatte noch nie einen Hals."],
    ["hannes", "Hannes", "Da ist ja meine Pizzaecke wieder!"],
    ["fiona", "Fiona", "Ein Einhorn! Ich wusste, dass es sie gibt."],
    ["hulda-geruehrt", "Hulda", "Moment. Fühler, Flügel, Stachel. Das … bin ja ich."],
  ];

  const REDEN = {
    hulda: [
      "Hulda",
      "18 Uhr, Dienstbeginn. Heute wird niemand gefressen. Das gilt auch für dich, Hannes.",
      "Alles ruhig. Ich mag ruhig.",
      "Die Jungs da oben üben irgendein Bild. Mir sagt ja keiner was.",
      "Ich habe da etwas im Auge. In beiden. Und die sind groß.",
    ],
    hannes: [
      "Hannes",
      "Azubi Hannes meldet sich zum Dienst! Welcher Knopf war noch mal wofür?",
      "Ich habe heute erst dreimal etwas gelöscht. Das ist unter dem Durchschnitt.",
      "Ich weiß, was das Bild wird! Aber ich darf nichts sagen. Es hat Flügel. Mist.",
      "Ich habe dichtgehalten! Fast. Ungefähr fünf Minuten lang.",
    ],
    lumi: [
      "Lumi Nös",
      "Vierzehn Jungs, ein Bild, eine Nacht. Bei uns fliegen nur die Männchen. Ich bleibe unten und rufe.",
      "Nummer drei, nicht wackeln! Das ist ein Leuchtbild, kein Tanzkurs.",
      "Psst! Hulda darf noch nichts merken.",
      "Genau so! Alle bleiben, wo sie sind. Auch du, Nummer drei.",
    ],
    ego: [
      "Falter Ego",
      "Guten Abend, ich bin Falter Ego. Du hast sicher von mir gehört. Von mir.",
      "Das Bild zeigt bestimmt mich. Was denn sonst?",
      "Große Flügel, gute Haltung. Ich erkenne mich genau.",
      "Gut, es ist Hulda. Aber die Flügel haben sie von mir.",
    ],
    knete: [
      "Kröte Knete",
      "Der Eintritt kostet ein paar Kröten. Mich meine ich damit nicht.",
      "Die Kasse stimmt, bis auf einen Hosenknopf. Den hat Hannes eingezahlt.",
      "Ich habe Hunger. Aber Regel 1 ist Regel 1.",
      "Für dieses Bild hätte sogar ich Eintritt bezahlt.",
    ],
  };
  const stufe = n => (!n ? 1 : n <= 7 ? 2 : n < N ? 3 : 4);

  // Jede Stunde dauert 45 Minuten. So spät ist es nach n Stunden
  const uhr = n => {
    const m = (18 * 60 + 45 * n) % 1440;
    return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  };
  const zeit = n => (n < 5 ? "abend" : n < N ? "nacht" : "morgen");

  const sag = (el, bild, text) => {
    const r = el.querySelector(".hk-rede");
    r.querySelector("img").src = `${F}${bild}.svg`;
    r.querySelector("p").innerHTML = text;
  };

  /* ---------- „Generalprobe!“: Alle fliegen noch einmal an ihren Platz ---------- */
  async function probe(el, G) {
    const knopf = el.querySelector(".hk-los");
    const szene = el.querySelector(".hk-szene");
    const da = G.S.fertig.map((f, i) => (f ? i : -1)).filter(i => i >= 0);
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const warte = ms => new Promise(f => setTimeout(f, ruhig ? 0 : ms));
    if (!da.length)
      return sag(
        el,
        "lumi-ruft",
        "<b>Lumi Nös:</b> „Noch ist niemand da. Nach Stunde 1 kommt das erste Licht!“",
      );
    knopf.disabled = true;
    szene.classList.remove("fertig");
    const P = [...el.querySelectorAll(".hk-licht")];
    const L = [...el.querySelectorAll(".hk-linien path")];
    L.forEach(l => l.classList.remove("an"));
    sag(el, "lumi-ruft", "<b>Lumi Nös:</b> „Alle auf ihre Plätze! Und bitte lächeln.“");
    const R = el.querySelector(".hk-bild").getBoundingClientRect();
    const oben = new Set();
    // Zuerst sitzen alle unten in der Wiese
    const wege = new Map(
      da.map(i => {
        const r = P[i].getBoundingClientRect();
        return [
          i,
          [
            R.left + R.width * (0.14 + (0.72 * ((i * 5) % 14)) / 13) - r.left,
            R.bottom - r.top + 6 + (i % 3) * 9,
          ],
        ];
      }),
    );
    if (!ruhig)
      for (const i of da)
        P[i].querySelector("img").style.transform = `translate(${wege
          .get(i)
          .map(v => v.toFixed(0) + "px")
          .join(", ")}) scale(.7)`;
    await warte(650);
    for (const i of da) {
      if (!szene.isConnected) return;
      const b = P[i].querySelector("img");
      const [x, y] = wege.get(i);
      if (!ruhig && b.animate) {
        b.style.transform = "";
        await b.animate(
          [
            { transform: `translate(${x}px, ${y}px) scale(.7)` },
            {
              transform: `translate(${x * 0.3 + 26}px, ${y * 0.45}px) scale(.9) rotate(12deg)`,
              offset: 0.55,
            },
            { transform: "none" },
          ],
          { duration: 420, easing: "ease-in-out" },
        ).finished;
      }
      oben.add(i + 1);
      L.forEach(l => {
        const [a, c] = l.dataset.l.split("-").map(Number);
        l.classList.toggle("an", oben.has(a) && oben.has(c));
      });
    }
    await warte(450);
    if (!szene.isConnected) return;
    const n = da.length;
    if (n == N) szene.classList.add("fertig");
    const [bild, name, satz] = RATEN[n - 1];
    sag(el, bild, `<b>${name}:</b> „${satz}“`);
    knopf.disabled = false;
  }

  const G = GESCHICHTE({
    thema: "i222",
    ort: "hulda222",
    klasse: "hulda",
    mal: 5772156649n,
    dazu: 1618033989n,
    schild: "Licht an",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const K = THEMEN.i222.kapitel;
      const fertig = n == N;
      const licht = i => {
        const lage = da[i] ? "geschafft" : i == hier ? "kommt als Nächstes" : "noch offen";
        return `<a href="#${p}-i222-${i + 1}" data-k="${i}" class="hk-licht${da[i] ? " da" : i == hier ? " hier" : ""}" style="left:${BILD[i][0]}%;top:${BILD[i][1]}%" title="${i + 1}: ${K[i].titel}" aria-label="${i + 1}: ${K[i].titel}, ${lage}">${da[i] ? `<img src="${B}leucht.svg" alt="">` : ""}<b>${i + 1}</b></a>`;
      };
      const figur = wer =>
        `<button type="button" class="hk-figur hk-${wer}" data-wer="${wer}" aria-label="${REDEN[wer][0]} fragen" title="${REDEN[wer][0]}"><img src="${F}${fertig && wer == "hulda" ? "hulda-geruehrt" : wer == "lumi" ? "lumi-ruft" : wer}.svg" alt=""></button>`;
      const weiter = `<a href="#${p}-i222-${hier + 1}">Stunde ${hier + 1}</a>`;
      const [bild, name, satz] = n ? RATEN[n - 1] : ["lumi-ruft", "Lumi Nös", ""];
      const rede = !n
        ? `<b>Lumi Nös:</b> „Noch ist der Himmel leer. Mit jeder Stunde kommt ein Licht dazu. <a href="#${p}-i222-1">Los mit Stunde 1!</a>“`
        : `<b>${name}:</b> „${satz}“${fertig ? "" : `<br>Was wird es wirklich? Das nächste Licht gibt es in ${weiter}.`}`;
      return `<div class="hk-rahmen"><div class="hk-szene${fertig ? " fertig" : ""}" data-zeit="${zeit(n)}" style="--n:${n}"><i class="hk-mond"></i><div class="hk-boden"></div><img class="hk-tor" src="${B}tor.svg" alt=""><img class="hk-buehne" src="${B}buehne.svg" alt=""><div class="hk-bild"><img class="hk-umriss" src="${B}sternbild.svg" alt=""><svg class="hk-linien" viewBox="0 0 100 100" aria-hidden="true">${LINIEN.map(
        ([a, c]) =>
          `<path data-l="${a}-${c}" class="${da[a - 1] && da[c - 1] ? "an" : ""}" d="M${BILD[a - 1].join(" ")}L${BILD[c - 1].join(" ")}"/>`,
      ).join(
        "",
      )}</svg>${BILD.map((_, i) => licht(i)).join("")}</div>${["hulda", "hannes", "lumi", "ego", "knete"].map(figur).join("")}<p class="hk-uhr"><b>${uhr(n)}</b> Uhr</p><button type="button" class="laden hk-los">Generalprobe!</button></div></div><div class="hk-rede" role="status"><img src="${F}${bild}.svg" alt=""><p>${rede}</p></div><div class="vb-unten"><div class="vb-text"><h3>Hulda passt auf</h3><p>${
        fertig
          ? "14 Lichter, null gefressene Gäste und eine gerührte Hornisse. <b>Das war deine Schicht!</b>"
          : n
            ? `<b>${n} von ${N}</b> Lichtern leuchten. Es ist ${uhr(n)} Uhr, die Schicht geht bis 4:30 Uhr.`
            : "Leuchtfest der Glühwürmchen an der Isar! Hornisse <b>Hulda</b> und ihr Team machen die Nachtwache, und du bist dabei. Mit Excel entscheidet ihr, wer hineindarf, was es zu essen gibt und wer das Licht ausgemacht hat. Regel Nr. 1: Heute wird niemand gefressen."
      }</p>${G.eingabe()}</div><div class="hk-dazu"><h4>Was du am Ende kannst</h4><ul><li>Entscheiden mit UND, ODER, NICHT und verschachteltem WENN</li><li>Nachschlagen mit SVERWEIS</li><li>Eingaben prüfen und Tabellen schützen</li><li>Filtern, auswerten, mit Zeit und Geld rechnen</li></ul><p class="ziele"><a class="laden hell" href="arbeitsblaetter/IT-2-2-2-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      const los = el.querySelector(".hk-los");
      if (!los) return;
      const n = G.zaehl();
      los.onclick = () => probe(el, G);
      el.querySelectorAll(".hk-figur").forEach(
        b =>
          (b.onclick = () => {
            const wer = b.dataset.wer;
            sag(
              el,
              wer == "hulda" && n == N ? "hulda-geruehrt" : wer,
              `<b>${REDEN[wer][0]}:</b> „${REDEN[wer][stufe(n)]}“`,
            );
          }),
      );
    },

    ziel: () => "Damit dein Licht am Himmel leuchtet",

    lohn(n, G) {
      const z = G.zaehl();
      const [bild, name, satz] = RATEN[z - 1];
      return [
        `<img src="${F}${bild}.svg" alt="">`,
        `<b>Ein neues Licht am Himmel!</b> ${z == N ? "Jetzt ist das Bild fertig. Drück in der Übersicht auf „Generalprobe!“" : `${name} schaut hoch: „${satz}“ Es ${z == 1 ? "leuchtet ein Glühwürmchen" : `leuchten ${z} Glühwürmchen`}, und es ist ${uhr(z)} Uhr.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Ein Licht leuchtet" : `${z} Lichter leuchten`} schon am Himmel.`,

    urkunde: {
      ab: 12,
      knopf: "Gesellenbrief drucken",
      haus: "Hulda & Schwestern, Sicherheit bei Nacht, an der Isar in München",
      titel: "Gesellenbrief der Nachtwache",
      satz: (z, N) =>
        `hat <b>${z} von ${N} Stunden</b> Nachtschicht geschafft. Alle Gäste sind heil nach Hause gekommen.`,
      liste: [
        "Bedingungen mit UND, ODER und NICHT verknüpfen",
        "Mehrstufige und mehrseitige Auswahl mit WENN bauen",
        "Mit SVERWEIS in großen Listen nachschlagen",
        "Eingaben prüfen, Zellen und Blätter schützen",
        "Daten filtern und mit RANG, MEDIAN und ZÄHLENWENNS auswerten",
        "Mit Datum, Uhrzeit, Resten und Raten rechnen",
      ],
      bild: "bilder/figuren/hulda-ja.svg",
    },
  });
  return G;
})();

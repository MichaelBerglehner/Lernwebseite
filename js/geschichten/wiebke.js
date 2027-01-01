/* Wiebke ist unschuldig: die Übersicht von Modul 2.2.1.

   Gericht unter dem Apfelbaum im Schulhof. Wiebke, eine Haus-Feldwespe, sitzt im Einmachglas. Jede geschaffte Stunde legt ein
   Beweisstück ins Regal, und die Waage kippt ein Stück weiter in Richtung Freispruch. Die Beweisstücke führen zu den Stunden.
   Ein Klick auf eine Figur zeigt, was sie gerade denkt. „Urteil!“ lässt alle Beweisstücke auf die Waage fliegen, dann fällt
   der Hammer. Mit allen 14 ist Wiebke frei.

   BEWEISE   je Stunde [Name, was das Beweisstück zeigt, was Dr. Brummer dazu sagt]
   REDEN     je Figur [Name, Satz ohne Beweise, Satz mit 1 bis 7, Satz mit 8 bis 13, Satz nach dem Freispruch]
   Die Bilder zeichnet erzeuger/bilder-2-2-1.py, das Aussehen steht in css/wiebke.css. */
const WIEBKE = (() => {
  const B = "bilder/wiebke/";
  const F = "bilder/figuren/";

  const BEWEISE = [
    [
      "Die Buffetliste",
      "Von 1000 Sachen fehlt genau eine: eine ganze Schinkensemmel.",
      "Eine ist eine zu viel!",
    ],
    [
      "Der Flugrechner",
      "473 Flüge und 31 Stunden. Der Schinken war aber nach zwei Minuten weg.",
      "Vielleicht hatte sie einen Rucksack!",
    ],
    ["Das Krümel-Gutachten", "Nur 2,3 Gramm Krümel. Den Rest hat jemand gefressen.", "Krümel lügen!"],
    [
      "Die Zeugenliste",
      "Zehn Zeugen sahen einen Hund, und ihnen glaubt man am meisten.",
      "Von Weitem sehen Hunde aus wie Wespen!",
    ],
    [
      "Der Steckbrief",
      "Sechs von sechs Merkmalen: Wiebke ist eine Feldwespe. Die gehen nie an den Tisch.",
      "Wespe ist Wespe!",
    ],
    [
      "Das Beutebuch",
      "511 Insekten in zwölf Tagen und kein Gramm Schinken.",
      "Ich … muss kurz an die frische Luft.",
    ],
    ["Das Flugbuch", "Um 16:47 Uhr war Wiebke im Nest.", "Uhren kann man verstellen!"],
    [
      "Die Arten-Kartei",
      "Nur zwei Arten mögen Kuchen. Wiebkes Art ist nicht dabei.",
      "Karteien kann man umsortieren!",
    ],
    [
      "Der Hofplan",
      "Die Spur führt über den Boden, vom Biertisch bis hinter die Hecke.",
      "Dann ist sie eben gelaufen!",
    ],
    [
      "Das Laborblatt",
      "Jede Zahl hat jetzt eine Einheit. Richter Zwick ist gerührt.",
      "Mir war es ohne lieber.",
    ],
    [
      "Die Akte Wiebke",
      "Fünf Blätter, alle verknüpft. Keine einzige Zahl ist abgetippt.",
      "Viel zu viele Seiten!",
    ],
    [
      "Das Schaubild",
      "Ein Blick genügt, und man sieht: Hund.",
      "Ich hänge mein Plakat vielleicht wieder ab.",
    ],
    [
      "Das Fahndungsfoto",
      "Nur einer hat vier von vier Punkten: Dackel Wastl.",
      "Das kommt jetzt … überraschend.",
    ],
    ["Der Richterhammer", "Freispruch, und der Fall Himbeereis ist auch gelöst.", "Ich hatte nie Zweifel!"],
  ];
  const N = BEWEISE.length;

  const REDEN = {
    wiebke: [
      "Wiebke",
      "Ich war es nicht! Ich mag gar keinen Schinken. Und hier drin zieht es.",
      "Glaubt mir jetzt jemand? Ich frage für eine Freundin. Die Freundin bin ich.",
      "Ich rieche schon die Freiheit. Sie riecht nach Fallobst.",
      "Frei! Ich lade alle zum Nektar ein. Fliegen auch. Nur zum Nektar, versprochen!",
    ],
    brummer: [
      "Dr. Brummer",
      "Streifen! Ich habe Streifen gesehen! Mehr Beweise braucht niemand.",
      "Das sind doch nur Zahlen. Zahlen haben keine Gefühle.",
      "Ich verlange eine Pause. Eine lange. Auf einem anderen Kontinent.",
      "Herzlichen Glückwunsch. Ich stehe trotzdem lieber hier hinten.",
    ],
    zwick: [
      "Richter Zwick",
      "Ich glaube nur, was man nachrechnen kann. Bis jetzt ist das: nichts.",
      "Die Waage bewegt sich. Das ist gut für Ihre Mandantin und schlecht für meinen Nacken.",
      "So ordentliche Beweise hatte ich zuletzt 1987.",
      "Im Namen des Apfelbaums: unschuldig!",
    ],
    libby: [
      "Libby Bell",
      "Ich brauche Beweise, und zwar aus Excel. Fangen wir mit Stunde 1 an!",
      "Weiter so! Jedes Beweisstück hat Gewicht. Auf dieser Waage sogar wörtlich.",
      "Jetzt nur nicht nervös werden. Mit meinen Augen sehe ich sonst alles doppelt.",
      "Gewonnen! Und ich habe nur ein einziges Mal geweint. Es waren sehr große Augen.",
    ],
    amei: [
      "Amei",
      "Ich schreibe alles mit. Auch das Räuspern.",
      "Das Regal füllt sich. Ich habe die Beweise nach Nummern sortiert. Und nach Farbe. Und wieder nach Nummern.",
      "Fast voll! Ich habe schon angefangen, das Regal zu lieben.",
      "Vierzehn von vierzehn. Ich rahme mir das Regal ein.",
    ],
    kuno: [
      "Kuno",
      "Kuno vom „Ohrenzeugen“! Eine Frage an die Verteidigung: Haben Sie schon irgendetwas?",
      "Eilmeldung: Team Verteidigung legt neue Beweise vor! Meine Ohren sind ganz Ohr.",
      "Die Titelseite ist schon reserviert. Ich brauche nur noch ein Urteil.",
      "WIEBKE FREI! Lesen Sie morgen: Was der Dackel wirklich dachte.",
    ],
  };
  const stufe = n => (!n ? 1 : n <= 7 ? 2 : n < N ? 3 : 4);

  /* ---------- Die Waage: θ ist die Neigung, links unten ist plus ---------- */
  const X = 318;
  const Y = 112;
  const ARM = 120;
  const neigung = n => 13 - (26 * n) / N;
  function waage(el, n) {
    const t = (neigung(n) * Math.PI) / 180;
    el.querySelector(".wk-balken").style.transform = `rotate(${-neigung(n)}deg)`;
    const [dx, dy] = [ARM * Math.cos(t), ARM * Math.sin(t)];
    el.querySelector(".wk-links-schale").style.transform = `translate(${X - dx}px, ${Y + dy}px)`;
    el.querySelector(".wk-rechts-schale").style.transform = `translate(${X + dx}px, ${Y - dy}px)`;
  }
  const schale =
    '<path class="seil" d="M0 0L-44 84M0 0L44 84"/><path class="teller" d="M-52 84H52Q44 106 0 106T-52 84Z"/>';
  // Kleine Beweisstücke stapeln sich auf der rechten Schale
  const stapel = L =>
    L.map(
      (i, j) =>
        `<image href="${B}beweis-${i + 1}.svg" data-k="${i}" x="${-46 + (j % 4) * 23}" y="${60 - Math.floor(j / 4) * 19 - (j % 2) * 2}" width="25" height="25"/>`,
    ).join("");

  const sag = (el, wer, text) => {
    const r = el.querySelector(".wk-rede");
    r.querySelector("img").src = `${F}${wer}.svg`;
    r.querySelector("p").innerHTML = text;
  };

  /* ---------- „Urteil!“: Ein Beweisstück nach dem anderen landet auf der Waage, dann fällt der Hammer ---------- */
  async function urteil(el, G) {
    const knopf = el.querySelector(".wk-los");
    const saal = el.querySelector(".wk-saal");
    const da = G.S.fertig.map((f, i) => (f ? i : -1)).filter(i => i >= 0);
    const n = da.length;
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const warte = ms => new Promise(f => setTimeout(f, ruhig ? 0 : ms));
    knopf.disabled = true;
    saal.querySelector(".wk-fest")?.remove();
    saal.classList.remove("frei");
    sag(el, "zwick", "<b>Richter Zwick:</b> „Ruhe im Saal! Ich wiege die Beweise.“");
    const halter = el.querySelector(".wk-stapel");
    halter.innerHTML = "";
    waage(el, 0);
    await warte(700);
    for (let j = 0; j < n; j++) {
      if (!saal.isConnected) return;
      const von = el.querySelector(`.wk-fach[data-k="${da[j]}"] img`);
      if (!ruhig && saal.animate) {
        const R = saal.getBoundingClientRect();
        const a = von.getBoundingClientRect();
        const z = el.querySelector(".wk-rechts-schale .teller").getBoundingClientRect();
        const f = von.cloneNode();
        f.className = "wk-flug";
        f.style.width = a.width + "px";
        saal.append(f);
        const p0 = [a.left - R.left, a.top - R.top];
        const p1 = [z.left + z.width / 2 - a.width / 2 - R.left, z.top - a.height - R.top];
        await f.animate(
          [
            { transform: `translate(${p0[0]}px, ${p0[1]}px)` },
            { transform: `translate(${(p0[0] + p1[0]) / 2}px, ${Math.min(p0[1], p1[1]) - 50}px) scale(.8)` },
            { transform: `translate(${p1[0]}px, ${p1[1]}px) scale(.4)` },
          ],
          { duration: 330, easing: "ease-in-out" },
        ).finished;
        f.remove();
      }
      halter.innerHTML = stapel(da.slice(0, j + 1));
      waage(el, j + 1);
    }
    await warte(700);
    if (!saal.isConnected) return;
    saal.classList.add("schlag");
    await warte(520);
    saal.classList.remove("schlag");
    const offen = N - n;
    sag(
      el,
      n == N ? "zwick-froh" : "zwick",
      `<b>Richter Zwick:</b> „${
        n == N
          ? "Freispruch! Die Angeklagte darf sofort losfliegen. Der Dackel bleibt noch kurz da.“"
          : n > 7
            ? `Das sieht gut aus. Es ${offen == 1 ? "fehlt noch ein Beweisstück" : `fehlen noch ${offen} Beweisstücke`}, dann kann ich entscheiden.“`
            : n == 7
              ? "Unentschieden. Noch ein Beweisstück, und die Waage kippt!“"
              : `Das reicht noch nicht. Es fehlen noch ${offen} Beweisstücke. Die Angeklagte bekommt aber ein Kissen.“`
      }`,
    );
    if (n == N) fest(saal, ruhig);
    knopf.disabled = false;
  }

  function fest(saal, ruhig) {
    const farben = ["#3aa01e", "#1d7ca1", "#a5140d", "#ffd21f", "#ff9a1f", "#fff"];
    const zettel = Array.from(
      { length: ruhig ? 24 : 64 },
      (_, i) =>
        `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 76).toFixed(1)}%;background:${farben[i % 6]};--d:${(Math.random() * 2.2).toFixed(2)}s;--w:${Math.round(Math.random() * 360)}deg"></i>`,
    ).join("");
    saal.insertAdjacentHTML(
      "beforeend",
      `<div class="wk-fest" aria-hidden="true">${zettel}<img src="${F}wastl-semmel.svg" alt=""></div>`,
    );
    saal.classList.add("frei");
  }

  const G = GESCHICHTE({
    thema: "i221",
    ort: "wiebke221",
    klasse: "wiebke",
    mal: 4142135623n,
    dazu: 2236067977n,
    schild: "Beweis liegt vor",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const K = THEMEN.i221.kapitel;
      const fach = i => {
        const lage = da[i] ? "geschafft" : i == hier ? "kommt als Nächstes" : "noch offen";
        return `<a href="#${p}-i221-${i + 1}" data-k="${i}" class="wk-fach${da[i] ? " da" : i == hier ? " hier" : ""}" title="${i + 1}: ${K[i].titel}" aria-label="${i + 1}: ${K[i].titel}, ${lage}"><img src="${B}beweis-${da[i] ? i + 1 : 0}.svg" alt=""><b>${i + 1}</b></a>`;
      };
      const figur = (wer, bild, name) =>
        `<button type="button" class="wk-figur wk-${wer}" data-wer="${wer}" aria-label="${name} fragen" title="${name}"><img src="${F}${bild}.svg" alt=""></button>`;
      const L = da.map((f, i) => (f ? i : -1)).filter(i => i >= 0);
      const fertig = n == N;
      const rede = !n
        ? `<b>Libby Bell:</b> „Wir stehen bei null Beweisen. <a href="#${p}-i221-1">Los mit Stunde 1!</a>“`
        : fertig
          ? "<b>Libby Bell:</b> „Alle 14 Beweisstücke liegen bereit. Jetzt will ich das Urteil hören!“"
          : `<b>Libby Bell:</b> „Als Nächstes brauche ich: <b>${BEWEISE[hier][0]}</b>. Das machen wir in <a href="#${p}-i221-${hier + 1}">Stunde ${hier + 1}</a>.“`;
      return `<div class="wk-saal"><div class="wk-links"><svg class="wk-waage" viewBox="0 0 500 460" aria-hidden="true"><path class="seil" d="M${X} 52V${Y}"/><g class="wk-links-schale">${schale}<g transform="translate(0 84) rotate(-4)"><rect x="-34" y="-31" width="68" height="31" rx="3" class="blatt"/><text y="-10" text-anchor="middle">Streifen!</text></g></g><g class="wk-rechts-schale"><path class="seil" d="M0 0L-44 84M0 0L44 84"/><g class="wk-stapel">${stapel(L)}</g><path class="teller" d="M-52 84H52Q44 106 0 106T-52 84Z"/></g><g class="wk-balken"><path d="M${X - ARM} ${Y}H${X + ARM}"/><circle cx="${X}" cy="${Y}" r="10"/></g></svg><div class="wk-haft">${figur("wiebke", fertig ? "wiebke-jubelt" : n > 7 ? "wiebke" : "wiebke-traurig", "Wiebke")}<img class="wk-glas" src="${B}glas.svg" alt=""></div>${figur("brummer", n > 9 ? "brummer-sauer" : "brummer", "Dr. Brummer")}<button type="button" class="wk-figur wk-zwick" data-wer="zwick" aria-label="Richter Zwick fragen" title="Richter Zwick"><img src="${B}zwick-hammer.svg" alt=""><img class="wk-arm" src="${B}hammerarm.svg" alt=""></button><img class="wk-pult" src="${B}pult.svg" alt="">${figur("libby", fertig ? "libby-jubelt" : "libby", "Libby Bell")}</div><div class="wk-rechts"><div class="wk-regal">${BEWEISE.map((_, i) => fach(i)).join("")}</div>${figur("amei", "amei", "Amei")}${figur("kuno", "kuno", "Kuno")}<button type="button" class="laden wk-los"${n ? "" : " hidden"}>Urteil!</button></div></div><div class="wk-rede" role="status"><img src="${F}${fertig ? "libby-jubelt" : "libby"}.svg" alt=""><p>${rede}</p></div><div class="vb-unten"><div class="vb-text"><h3>Wiebke ist unschuldig</h3><p>${
        fertig
          ? "14 Beweisstücke, ein Freispruch und ein Dackel, der sich schämt. <b>Das war dein Werk!</b>"
          : n
            ? `<b>${n} von ${N}</b> Beweisstücken liegen im Regal. Mit jedem kippt die Waage weiter in Richtung Freispruch.`
            : "Sommerfest an der Georg-Büchner-Realschule: Eine Schinkensemmel verschwindet, und Feldwespe <b>Wiebke</b> wird verhaftet. Du gehörst zum Team der Verteidigung. Mit Excel entstehen 14 Beweisstücke, eines in jeder Stunde."
      }</p>${G.eingabe()}</div><div class="wk-dazu"><h4>Was du am Ende kannst</h4><ul><li>Lösungen planen: Datenflussdiagramm und Struktogramm</li><li>Entscheiden und zählen: WENN, ZÄHLENWENN, SUMMEWENN</li><li>Ordnen und färben: Sortieren, bedingte Formatierung</li><li>Verknüpfen: mehrere Tabellenblätter</li></ul><p class="ziele"><a class="laden hell" href="arbeitsblaetter/IT-2-2-1-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      const los = el.querySelector(".wk-los");
      if (!los) return;
      const n = G.zaehl();
      waage(el, n);
      el.querySelector(".wk-saal").classList.toggle("frei", n == N);
      los.onclick = () => urteil(el, G);
      el.querySelectorAll(".wk-figur").forEach(
        b =>
          (b.onclick = () => {
            const wer = b.dataset.wer;
            const R = REDEN[wer];
            sag(el, wer == "zwick" && n == N ? "zwick-froh" : wer, `<b>${R[0]}:</b> „${R[stufe(n)]}“`);
          }),
      );
    },

    ziel: () => "Damit das Beweisstück vor Gericht zählt",

    lohn(n, G) {
      const z = G.zaehl();
      const [name, zeigt, brummer] = BEWEISE[n - 1];
      return [
        `<img src="${B}beweis-${n}.svg" alt="">`,
        `<b>Beweisstück ${n}: ${name}.</b> ${zeigt} Dr. Brummer ruft: „${brummer}“ ${z == N ? "Alle 14 Beweisstücke sind da. Drück in der Übersicht auf „Urteil!“" : `Im Regal ${z == 1 ? "liegt jetzt <b>ein Beweisstück</b>" : `liegen jetzt <b>${z} Beweisstücke</b>`}.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Ein Beweisstück liegt" : `${z} Beweisstücke liegen`} schon im Regal.`,

    urkunde: {
      ab: 12,
      knopf: "Diplom drucken",
      haus: "Amtsgericht Apfelbaum, Schulhof der Georg-Büchner-Realschule, München",
      titel: "Diplom der Verteidigung",
      satz: (z, N) =>
        `hat in <b>${z} von ${N} Stunden</b> mit Excel bewiesen, dass Streifen kein Verbrechen sind.`,
      liste: [
        "Lösungen mit Datenflussdiagramm und Struktogramm planen",
        "Mit WENN entscheiden, mit ZÄHLENWENN und SUMMEWENN auswerten",
        "Mit Uhrzeiten rechnen und Werte richtig runden",
        "Tabellen nach mehreren Ebenen sortieren",
        "Daten mit Farben und eigenen Zahlenformaten lesbar machen",
        "Mehrere Tabellenblätter verknüpfen und ehrliche Diagramme bauen",
      ],
      bild: "bilder/figuren/libby-jubelt.svg",
    },
  });
  return G;
})();

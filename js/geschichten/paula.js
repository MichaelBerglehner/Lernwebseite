/* Sei kein Frosch!: die Übersicht von Modul 2.8.3.

   Der Kleinhesseloher See mit vierzehn Seerosenblättern und einer Leinwand am Ufer. Jede geschaffte Stunde lässt ein Blatt
   blühen und schaltet ein Stück von Paulas Film frei. Auf „Film ab!“ läuft, was schon da ist, und für den Rest stehen Tafeln im
   Film. Paula wächst dabei mit: von der Kaulquappe zum Frosch.

   PLAETZE   je Stunde { x, y (in Prozent, breites Bild), a, b (hohes Bild am Handy), teil (Stück Film, wie in js/film/klipps.js),
             bild (Standbild auf der Leinwand), lohn (Satz auf der letzten Seite der Stunde) }
   REIHE     in dieser Reihenfolge kommen die Stücke im Film vor: Die Pannen laufen erst im Abspann
   SAETZE    je nach Zahl der geschafften Stunden [Figur, Name, was sie sagt]
   Die Bilder zeichnet erzeuger/bilder-2-8-3.py (see, see-hoch, blatt, blatt-da, ding-1 bis ding-14, paula-see-1 bis -5).

   Hier steht auch, was sich der Browser aus dem Filmstudio merkt (FILMSTAND aus js/film/aufgabe.js): nur mit Häkchen und nur,
   welche Aufgaben gelöst sind. Aufnahmen, Filme und Texte merkt er sich nie. Um die Filmmappe kümmert sich js/film/mappe.js. */
const PAULA = (() => {
  const B = "bilder/paula/";
  const F = "bilder/figuren/";
  const ORT = "film283";
  const platz = (x, y, a, b, teil, bild, lohn) => ({ x, y, a, b, teil, bild, lohn });
  const PLAETZE = [
    platz(9, 87, 18, 92, [["titel"]], "", "Der Film hat jetzt einen <b>Titel</b>. Immerhin!"),
    platz(
      25,
      89,
      50,
      93,
      [["brunnen", 1.9, 7.2, "schwarz"]],
      "brunnen",
      "Die <b>erste Szene</b> ist im Kasten. Ohne Finger vor der Linse.",
    ),
    platz(
      41,
      87,
      82,
      92,
      [["kugel", 0.3, 3.2]],
      "kugel",
      "Blubb: Man sieht die <b>Kugel sinken</b>, und man hört es auch.",
    ),
    platz(
      57,
      89,
      82,
      79.5,
      [["weint", 1.5, 4.2]],
      "weint",
      "Grazia <b>weint</b> jetzt ohne Chips im Hintergrund.",
    ),
    platz(
      73,
      87,
      50,
      80.5,
      [["quak", 1.8, 5.6]],
      "quak",
      "<b>Axels erster Auftritt</b> als Frosch ist geschnitten. Hart natürlich.",
    ),
    platz(
      89,
      89,
      18,
      79.5,
      [
        ["deal", 0.4, 3.8],
        ["deal", 6.7, 9.5],
      ],
      "deal",
      "<b>Der Handel</b> steht. Gerd ist herausgeschnitten.",
    ),
    platz(
      81,
      68,
      18,
      67,
      [["flucht", 0.5, 4.8]],
      "flucht",
      "<b>Nix wie weg!</b> Die Verfolgung passt jetzt auf Terrys USB-Stick.",
    ),
    platz(
      64,
      70,
      50,
      68,
      [["tuer", 0.3, 5.7, "schwarz"]],
      "tuer",
      "<b>Klopf, klopf.</b> Alles selbst gemacht, sagt Rob. Er ist ein bisschen traurig.",
    ),
    platz(
      47,
      68,
      82,
      67,
      [["teller", 0.4, 4.6]],
      "teller",
      "<b>Das Abendessen</b> stand gar nicht im Märchen. Es war eine Idee beim Angeln.",
    ),
    platz(
      30,
      70,
      82,
      54.5,
      [["wurf", 1.1, 5.2]],
      "wurf",
      "<b>An die Wand!</b> Rike hat dafür eine Wand aus Schaumstoff gebaut.",
    ),
    platz(
      13,
      68,
      50,
      55.5,
      [["pannen"], ["deal", 3.7, 6.6]],
      "deal",
      "Gerds Auftritt läuft jetzt im <b>Abspann</b>, bei den Pannen. Er hat geweint vor Glück.",
    ),
    platz(
      22,
      48,
      18,
      54.5,
      [["abspann"]],
      "wurf",
      "Im <b>Abspann</b> stehen alle Namen. Auch der von Rikes Gurke.",
    ),
    platz(
      39,
      49,
      30,
      42,
      [["doch", 0.6, 5.6, "weich"]],
      "doch",
      "Die <b>letzte Szene</b>. Paula hat den Frosch selbst gespielt!",
    ),
    platz(
      56,
      48,
      68,
      42,
      [["rose"]],
      "doch",
      "<b>Die Goldene Seerose</b> geht an: Paula Quappe. Und an dich.",
    ),
  ];
  const N = PLAETZE.length;
  const REIHE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 12, 11, 14];
  const KARTEN = {
    titel: { t: "Der Froschkönig\nJetzt rede ich.", dauer: 2.6, bild: "bilder/informatik/i283-2.svg" },
    pannen: { t: "Pannen vom Dreh", dauer: 1.3, bild: "bilder/informatik/i283-4.svg" },
    abspann: {
      t: "Abspann\nRegie: Paula Quappe\nFrosch: Axel Lotl und Paula Quappe\nPrinzessin: Grazia Ös",
      dauer: 3.4,
    },
    rose: {
      t: "Die Goldene Seerose\ngeht an: Paula Quappe",
      dauer: 3.4,
      bild: "bilder/informatik/i283-14.svg",
    },
  };
  const SAETZE = [
    ["paula", "Paula Quappe", "Wir haben eine Kamera, einen See und keinen Frosch. Was soll da schiefgehen?"],
    [
      "carmen",
      "Carmen Ra",
      "Ich habe alles in der Totalen gedreht. Und in der Nahen. Und mein Auge, aus Versehen.",
    ],
    [
      "grazia",
      "Grazia Ös",
      "Von unten sehe ich aus wie eine Königin. Ab sofort dreht ihr mich nur noch von unten.",
    ],
    [
      "mick",
      "Mick Rofon",
      "Der Wetterfrosch hat neunmal „äh“ gesagt. Ich habe sie gesammelt. Sie sind im Schrank.",
    ],
    ["gerd", "Gerd Äusch", "Stört es, wenn ich hier sitze? Und esse? Und atme?"],
    [
      "hartmut",
      "Hartmut Schnitt",
      "Ich habe alles Überflüssige weggeschnitten. Jetzt sind es noch elf Sekunden.",
    ],
    ["axel", "Axel Lotl", "Beim Sturz in den Brunnen ist ein Arm ab. Macht nichts. Wächst nach."],
    ["terry", "Terry Min", "Wir liegen vier Uhren hinter dem Zeitplan. Aber der Film passt auf den Stick."],
    [
      "rob",
      "Rob Kopie",
      "Ich habe heute etwas ganz allein gemacht. Ein Foto von einem Stein. Es gehört jetzt mir!",
    ],
    ["anke", "Anke Unke", "Eine Kaulquappe schreibt ein Drehbuch. Das wird nichts."],
    ["rike", "Rike Wisit", "Das Schloss ist fertig. Bitte nicht anlehnen und nicht hineinbeißen."],
    [
      "adebar",
      "Adebar",
      "Szene 2, Bild 7, die dreiundvierzigste. Ich sage nichts dazu. Ich halte die Klappe.",
    ],
    [
      "blenda",
      "Blenda Weich",
      "Nur eine einzige Überblendung im ganzen Film? Na gut. Dafür ist sie sehr, sehr langsam.",
    ],
    [
      "axel",
      "Axel Lotl",
      "Ich werde nie erwachsen, das ist bei Axolotln so. Den Schluss muss jemand anderes spielen. Paula?",
    ],
    ["anke", "Anke Unke", "Ich habe geweint. Es war sicher der Wind. Vier von fünf Seerosen."],
  ];
  const stufe = n => (n > 11 ? 5 : n > 8 ? 4 : n > 5 ? 3 : n > 2 ? 2 : 1);

  /* ---------- Was im Filmstudio gelöst ist ---------- */
  const darf = () => !!LERNSTAND.paket || THEMEN.i283.extras?.merkt();
  let uhr = 0;
  const sichere = () => {
    if (!darf()) return;
    try {
      localStorage.setItem(ORT, JSON.stringify({ sterne: FILMSTAND.sterne }));
    } catch (e) {
      // Dann bleibt es nur bis zum Schließen der Seite da
    }
  };
  FILMSTAND.merken = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 400);
  };
  addEventListener("pagehide", sichere);
  try {
    Object.assign(FILMSTAND.sterne, JSON.parse(localStorage.getItem(ORT) || "null")?.sterne);
  } catch (e) {
    // nichts gespeichert
  }

  /* ---------- Auf der Leinwand ---------- */
  // Der Film aus allem, was da ist. Fehlende Stunden nacheinander bekommen zusammen eine Tafel
  function zusammen(da) {
    const karten = { ...KARTEN };
    const film = [];
    let fehlt = [];
    const tafel = () => {
      if (!fehlt.length) return;
      const k = "fehlt" + fehlt[0];
      karten[k] = {
        t: `Hier fehlt noch etwas\n${fehlt.length == 1 ? `Stunde ${fehlt[0]}` : `aus ${fehlt.length} Stunden`}`,
        dauer: 1.5,
        leer: true,
      };
      film.push([k]);
      fehlt = [];
    };
    for (const n of REIHE) {
      if (!da[n - 1]) fehlt.push(n);
      else {
        tafel();
        film.push(...PLAETZE[n - 1].teil);
      }
    }
    tafel();
    return { film, karten };
  }
  async function filmAb(G) {
    let d = document.querySelector(".ts-kino");
    if (!d) {
      d = document.createElement("dialog");
      d.addEventListener("close", () => {
        TONWERK?.stille?.();
        d.remove();
      });
      document.body.append(d);
    }
    d.className = "ts-kino inhalt";
    d.setAttribute("aria-label", "Paulas Film");
    d.innerHTML =
      '<div class="ki filmstudio"><p class="ki-warten">Der Vorhang geht auf …</p></div><button type="button" class="laden zu">Schließen</button>';
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
    const el = d.querySelector(".ki");
    try {
      await FILMSTAND.lade("schnitt");
      if (!d.open) return;
      KILABOR(
        el,
        {
          programm: "schnitt",
          frei: true,
          daten: {
            modus: "kino",
            titel: `Der Froschkönig: ${G.zaehl()} von ${N} Teilen`,
            ...zusammen(G.S.fertig),
            musik: "seerose",
          },
        },
        { stand: { sterne: {}, arbeit: {}, merken() {} } },
      );
    } catch (e) {
      console.error(e);
      el.innerHTML =
        '<p class="ki-warten">Der Film konnte nicht geladen werden. Prüfe die Internetverbindung.</p>';
    }
  }

  return GESCHICHTE({
    thema: "i283",
    ort: "paula283",
    klasse: "paula",
    mal: 8660254037n,
    dazu: 7416198487n,
    schild: "Abgedreht",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const K = THEMEN.i283.kapitel;
      const [wer, name, satz] = SAETZE[n];
      const s = PLAETZE[hier < 0 ? N - 1 : hier];
      const letzte = [...REIHE].reverse().find(i => da[i - 1]);
      const bild = letzte && PLAETZE[letzte - 1].bild;
      const weiter =
        hier < 0
          ? ""
          : ` <a href="#${p}-i283-${hier + 1}">${n ? `Weiter mit Stunde ${hier + 1}` : "Los mit Stunde 1"}</a>`;
      return `<div class="ts-rahmen"><div class="ts-see"><div class="ts-leinwand${bild ? "" : " leer"}">${bild ? `<img src="${B}film-${bild}.jpg" alt="">` : n ? "<b>Der Froschkönig</b>" : "<b>Demnächst hier</b>"}${n ? '<button type="button" class="ts-ab">Film ab!</button>' : ""}</div>${PLAETZE.map(
        (q, i) => {
          const lage = da[i] ? "geschafft" : i == hier ? "kommt als Nächstes" : "noch offen";
          return `<a href="#${p}-i283-${i + 1}" class="ts-blatt${da[i] ? " da" : i == hier ? " hier" : ""}" style="--x:${q.x}%;--y:${q.y}%;--a:${q.a}%;--b:${q.b}%" title="${i + 1}: ${K[i].titel}" aria-label="${i + 1}: ${K[i].titel}, ${lage}">${da[i] ? `<img src="${B}ding-${i + 1}.svg" alt="">` : ""}<b>${i + 1}</b></a>`;
        },
      ).join(
        "",
      )}<span class="ts-paula s${stufe(n)}" style="--x:${s.x}%;--y:${s.y}%;--a:${s.a}%;--b:${s.b}%" aria-hidden="true"><img src="${B}paula-see-${stufe(n)}.svg" alt=""></span></div></div><div class="ts-rede" role="status"><img src="${F}${wer == "paula" && n ? `paula-${stufe(n)}` : wer}.svg" alt=""><p><b>${name}:</b> „${satz}“${weiter}</p></div><div class="vb-unten"><div class="vb-text"><h3>Sei kein Frosch!</h3><p>${
        n == N
          ? "14 Stunden, ein Film, null Küsse. <b>Paula ist ein Frosch, und du bist vom Fach!</b>"
          : n
            ? `<b>${n} von ${N}</b> Stunden sind abgedreht. Jede Stunde schaltet ein Stück von Paulas Film frei. Auf der Leinwand siehst du, was schon da ist.`
            : "Kaulquappe <b>Paula</b> will den „Froschkönig“ verfilmen, aber niemand will den Frosch spielen. In den ersten acht Stunden hilfst du ihr und lernst alles über Kamera, Ton und Schnitt. Danach drehst du deinen eigenen Film. Geschnitten wird auf dem Handy oder iPad."
      }</p>${G.eingabe()}</div><div class="ts-dazu"><h4>Was du am Ende kannst</h4><ul><li>Mit Kamera und Mikrofon umgehen wie im Studio</li><li>Ton und Film schneiden, mischen und exportieren</li><li>Rechte klären und Quellen richtig angeben</li><li>Einen eigenen Film planen, drehen und zeigen</li></ul><p class="ziele"><a class="laden" href="filmstudio.html">Freies Filmstudio</a> <a class="laden hell" href="drehmaterial.html">Drehmaterial</a> <a class="laden hell" href="arbeitsblaetter/IT-2-8-3-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      el.querySelector(".ts-ab")?.addEventListener("click", () => filmAb(G));
      el.querySelector(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked) return sichere();
        try {
          localStorage.removeItem(ORT);
        } catch (x) {
          // dann war auch nichts gespeichert
        }
      });
    },

    ziel: n => `Damit Teil ${n} von Paulas Film auf die Leinwand kommt`,

    lohn(n, G) {
      const z = G.zaehl();
      return [
        `<img src="${B}ding-${n}.svg" alt="">`,
        `${PLAETZE[n - 1].lohn} ${z == N ? "Der Film ist komplett. Drück in der Übersicht auf „Film ab!“" : `${z == 1 ? "Ein Teil ist" : `${z} Teile sind`} fertig. In der Übersicht läuft dein Stück jetzt auf der Leinwand.`}`,
      ];
    },

    zurueck: z => `Willkommen zurück! ${z == 1 ? "Eine Stunde ist" : `${z} Stunden sind`} schon abgedreht.`,

    urkunde: {
      ab: 12,
      knopf: "Goldene Seerose drucken",
      haus: "Festival am Kleinhesseloher See, Jury: Anke Unke",
      titel: "Die Goldene Seerose",
      satz: (z, N) =>
        `hat in <b>${z} von ${N} Stunden</b> der Kaulquappe Paula beim Filmen geholfen, einen eigenen Film gedreht und war dabei kein Frosch.`,
      liste: [
        "Einstellungsgrößen, Perspektiven und Kamerabewegungen gezielt einsetzen",
        "Sprache aufnehmen, schneiden, filtern und mischen",
        "Filme montieren, mit Übergängen, Titel und Musik",
        "Auflösung, Bitrate und Dateiformat passend wählen",
        "Urheberrecht und Recht am eigenen Bild beachten",
        "Einen Film vom Drehbuch bis zum Export selbst herstellen",
      ],
      bild: "bilder/figuren/paula-5.svg",
    },
  });
})();

/* Sitz, Platz, KI!: die Übersicht von Modul 2.7.3.

   Der Übungsplatz der Hundeschule an der Isar mit vierzehn Plätzen. Jede geschaffte Stunde baut ein Gerät auf, und Kilian kann
   ein Kunststück mehr. Auf „Kilian, zeig’s!“ läuft er den ganzen Parcours ab und führt vor, was er schon gelernt hat.

   PLAETZE   je Stunde { x, y (in Prozent, breites Bild), a, b (hohes Bild am Handy), k: [x, y] und h: [a, b] (Kilians Platz daneben),
             name, ruf (Kommando), satz (Kilians Antwort), kunst (Bewegung, siehe css/kilian.css) }
   SAETZE    je nach Zahl der geschafften Stunden [Figur, Name, was sie sagt]
   Die Bilder zeichnet erzeuger/bilder-2-7-3.py (platz, platz-hoch, geraet-1 bis geraet-14, kilian-steht, -sitzt, -lauf).

   Hier steht auch, was sich der Browser aus dem KI-Labor merkt (KISTAND aus js/ki/aufgabe.js): nur mit Häkchen und nur,
   welche Aufgaben gelöst sind. Bilder, Texte und Spielstände merkt er sich nie. */
const KILIAN = (() => {
  const B = "bilder/hunde/";
  const F = "bilder/figuren/";
  const ORT = "ki273";
  const platz = (x, y, a, b, k, h, name, ruf, kunst, satz) => ({ x, y, a, b, k, h, name, ruf, kunst, satz });
  const PLAETZE = [
    platz(
      9,
      86,
      17,
      92,
      [18, 87],
      [33, 93],
      "Kilians Körbchen",
      "Hallo!",
      "wedel",
      "Hallo. Ich nehme wahr, ich entscheide, ich wedle.",
    ),
    platz(
      27,
      86,
      50,
      92,
      [36, 87],
      [66, 93],
      "die WENN-DANN-Hürde",
      "Warum?",
      "huepf",
      "WENN du rufst, DANN komme ich. Meistens.",
    ),
    platz(
      45,
      86,
      83,
      92,
      [54, 87],
      [83, 85],
      "der Schachtisch",
      "Denk voraus!",
      "gross",
      "In drei Zügen gehört dein Leckerli mir.",
    ),
    platz(
      63,
      86,
      83,
      76,
      [72, 87],
      [67, 77],
      "Bellos Leckerlifass",
      "Spiel!",
      "huepf",
      "Ich hüpfe, weil es dafür schon einmal Punkte gab.",
    ),
    platz(
      81,
      86,
      50,
      76,
      [90, 80],
      [34, 77],
      "die Stöckchenwiese",
      "Hol’s Stöckchen!",
      "dreh",
      "Acht Schritte. Kürzer geht es nicht.",
    ),
    platz(
      91,
      62,
      17,
      76,
      [82, 63],
      [17, 69],
      "der Wurstgrill",
      "Such den Dieb!",
      "wedel",
      "Halsband? Nein. Lange Beine? Ja. Pfoten weg von der Wurst!",
    ),
    platz(
      73,
      62,
      17,
      60,
      [64, 63],
      [33, 61],
      "Astrids Baum",
      "Lass wachsen!",
      "gross",
      "Wurzel oben, Blätter unten. Ganz normal.",
    ),
    platz(
      55,
      62,
      50,
      60,
      [46, 63],
      [66, 61],
      "Augusts Bücherstapel",
      "Vergiss das!",
      "duck",
      "Diesen Hund kenne ich nicht. Ich rate trotzdem gut.",
    ),
    platz(
      37,
      62,
      83,
      60,
      [28, 63],
      [83, 53],
      "die Fotokamera",
      "Schau!",
      "gross",
      "Ich sehe einen Menschen. 96 Prozent. Hallo!",
    ),
    platz(
      19,
      62,
      83,
      44,
      [10, 55],
      [67, 45],
      "der Schneehund",
      "Sei fair!",
      "wedel",
      "Das ist ein Husky. Der Schnee ist mir egal.",
    ),
    platz(
      10,
      40,
      50,
      44,
      [20, 41],
      [34, 45],
      "die vier Näpfe",
      "Treib zusammen!",
      "dreh",
      "Vier Näpfe, vier Gruppen. Die Namen musst du vergeben.",
    ),
    platz(
      31,
      40,
      17,
      44,
      [41, 41],
      [17, 37],
      "Rons Klingel",
      "Denk nach!",
      "duck",
      "Es klingelt: plus 3. Ich kenne dich: minus 4. Also kein Gebell.",
    ),
    platz(
      52,
      40,
      17,
      28,
      [62, 41],
      [34, 29],
      "Gepettas Stange",
      "Sprich!",
      "huepf",
      "Mein nächstes Wort ist wahrscheinlich: Wuff.",
    ),
    platz(
      75,
      39,
      56,
      28,
      [86, 40],
      [74, 29],
      "das Siegertreppchen",
      "Sitz, Platz, KI!",
      "sitz",
      "Das könnte ich. Aber erst frage ich einen Menschen.",
    ),
  ];
  const N = PLAETZE.length;
  const SAETZE = [
    [
      "bello",
      "Bello Nung",
      "Das ist Kilian. Er kann noch nichts. Aber er hat einen ausgezeichneten Appetit auf Strom.",
    ],
    ["lea", "Lea Bel", "Er weiß jetzt, was er ist. Ich habe es ihm vorsichtshalber auf den Rücken geklebt."],
    ["inge", "Dr. Inge Ferenz", "Er hat heute siebzehnmal „Warum?“ gefragt. Ich bin sehr stolz."],
    [
      "gorithmus",
      "Professor Al Gorithmus",
      "Er wollte wissen, ob ich jemals verliere. Ich habe das durchgerechnet. Nein.",
    ],
    [
      "bello",
      "Bello Nung",
      "73 Niederlagen in einer Nacht, und dann hat er gewonnen. Die Leckerli sind jetzt alle.",
    ],
    [
      "bello",
      "Bello Nung",
      "Das Stöckchen lag die ganze Zeit hinter der Hecke. Kilian weiß jetzt, wo alles andere nicht liegt.",
    ],
    ["lea", "Lea Bel", "Es war Gauner. Natürlich war es Gauner. Ich hatte das Etikett schon fertig."],
    ["astrid", "Astrid Zweig", "Drei Fragen tief, das genügt. Mehr Dünger schadet nur."],
    ["august", "August Wendig", "Ich kann alle vierzehn Stunden auswendig. Was war noch mal die Frage?"],
    ["kilian", "Kilian", "Ich sehe einen Menschen oder einen Ball. Zu 51 Prozent einen Menschen."],
    ["tobias", "Tobias", "Er hat Husky zu mir gesagt. Mitten im Schnee! Ich musste ein bisschen weinen."],
    ["klaus", "Klaus Ter", "Vierunddreißig Hunde, drei Gruppen, kein Gebell. Fragt mich nicht, warum."],
    ["ron", "Der neue Ron", "Ich habe heute dreimal gebellt und einmal nicht. Das Nicht war am schwersten."],
    [
      "gepetta",
      "Gepetta",
      "Der Hund sitzt auf der Isar und frisst den Eiffelturm. Das ist eine sehr bekannte Tatsache.",
    ],
    [
      "bello",
      "Bello Nung",
      "Er kann alles, was er können soll. Und er weiß, was er nicht darf. Mehr schafft hier kaum ein Dackel.",
    ],
  ];

  /* ---------- Was im KI-Labor gelöst ist ---------- */
  const darf = () => !!LERNSTAND.paket || THEMEN.i273.extras?.merkt();
  let uhr = 0;
  const sichere = () => {
    if (!darf()) return;
    try {
      localStorage.setItem(ORT, JSON.stringify({ sterne: KISTAND.sterne }));
    } catch (e) {
      // Dann bleibt es nur bis zum Schließen der Seite da
    }
  };
  KISTAND.merken = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 400);
  };
  addEventListener("pagehide", sichere);
  try {
    Object.assign(KISTAND.sterne, JSON.parse(localStorage.getItem(ORT) || "null")?.sterne);
  } catch (e) {
    // nichts gespeichert
  }

  /* ---------- Die Vorführung ---------- */
  const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sag = (el, bild, text) => {
    const r = el.querySelector(".hs-rede");
    r.querySelector("img").src = bild;
    r.querySelector("p").innerHTML = text;
  };
  const stelle = (hund, p) => {
    [
      ["--x", p.k[0]],
      ["--y", p.k[1]],
      ["--a", p.h[0]],
      ["--b", p.h[1]],
    ].forEach(([n, w]) => hund.style.setProperty(n, w + "%"));
  };
  let laeuft = 0;
  function zeig(el, G) {
    const da = PLAETZE.map((_, i) => i).filter(i => G.S.fertig[i]);
    const nr = ++laeuft;
    const hund = el.querySelector(".hs-kilian");
    const bild = hund.querySelector("img");
    if (!da.length)
      return sag(
        el,
        F + "bello.svg",
        "<b>Bello Nung:</b> „Geduld! Er kann noch kein einziges Kunststück. Fang mit Stunde 1 an.“",
      );
    const warte = (ms, f) => setTimeout(() => nr == laeuft && el.isConnected && f(), ms);
    let n = 0;
    const schritt = () => {
      el.querySelectorAll(".hs-platz.dran").forEach(x => x.classList.remove("dran"));
      hund.className = "hs-kilian";
      if (n == da.length) {
        bild.src = B + "kilian-sitzt.svg";
        return sag(
          el,
          F + "bello.svg",
          `<b>Bello Nung:</b> „${da.length == N ? "Vierzehn von vierzehn! Kilian, du bist fertig ausgebildet. Und du da vor dem Bildschirm auch.“" : `${da.length} von ${N} Kunststücken. Brav! Es fehlen noch ${N - da.length}.“`}`,
        );
      }
      const i = da[n++];
      const p = PLAETZE[i];
      bild.src = B + "kilian-lauf.svg";
      // Läuft er nach links, schaut er auch nach links
      hund.classList.toggle("links", p.k[0] < parseFloat(hund.style.getPropertyValue("--x") || "0"));
      stelle(hund, p);
      warte(ruhig() ? 50 : 750, () => {
        bild.src = B + (p.kunst == "sitz" ? "kilian-sitzt.svg" : "kilian-steht.svg");
        hund.className = "hs-kilian " + p.kunst;
        el.querySelector(`.hs-platz[data-k="${i}"]`)?.classList.add("dran");
        sag(el, B + "kopf-kilian-froh.svg", `<b>„${p.ruf}“</b><br>Kilian: „${p.satz}“`);
        warte(ruhig() ? 2600 : 2300, schritt);
      });
    };
    schritt();
  }

  return GESCHICHTE({
    thema: "i273",
    ort: "kilian273",
    klasse: "kilian",
    mal: 7071067811n,
    dazu: 5196152422n,
    schild: "Kunststück sitzt",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const K = THEMEN.i273.kapitel;
      const [wer, name, satz] = SAETZE[n];
      const s = PLAETZE[hier < 0 ? N - 1 : hier];
      const weiter =
        hier < 0
          ? ""
          : ` <a href="#${p}-i273-${hier + 1}">${n ? `Weiter mit Stunde ${hier + 1}` : "Los mit Stunde 1"}</a>`;
      return `<div class="hs-rahmen"><div class="hs-szene${n == N ? " fertig" : ""}">${PLAETZE.map((q, i) => {
        const lage = da[i] ? "geschafft" : i == hier ? "kommt als Nächstes" : "noch offen";
        return `<a href="#${p}-i273-${i + 1}" data-k="${i}" class="hs-platz${da[i] ? " da" : i == hier ? " hier" : ""}" style="--x:${q.x}%;--y:${q.y}%;--a:${q.a}%;--b:${q.b}%" title="${i + 1}: ${K[i].titel}" aria-label="${i + 1}: ${K[i].titel}, ${lage}">${da[i] ? `<img src="${B}geraet-${i + 1}.svg" alt="">` : ""}<b>${i + 1}</b></a>`;
      }).join(
        "",
      )}<span class="hs-kilian" style="--x:${s.k[0]}%;--y:${s.k[1]}%;--a:${s.h[0]}%;--b:${s.h[1]}%" aria-hidden="true"><img src="${B}${hier < 0 ? "kilian-sitzt" : "kilian-steht"}.svg" alt=""></span><button type="button" class="laden hs-los">Kilian, zeig’s!</button></div></div><div class="hs-rede" role="status"><img src="${F}${wer}.svg" alt=""><p><b>${name}:</b> „${satz}“${weiter}</p></div><div class="vb-unten"><div class="vb-text"><h3>Sitz, Platz, KI!</h3><p>${
        n == N
          ? "14 Kunststücke, kein Kurzschluss. <b>Kilian ist fertig ausgebildet, und du auch!</b>"
          : n
            ? `Kilian beherrscht <b>${n} von ${N}</b> Kunststücken. Jede geschaffte Stunde baut ein Gerät auf dem Übungsplatz auf.`
            : "In der Hundeschule an der Isar steht ein Neuer: <b>Kilian</b>, Roboterdackel, kann nichts. In 14 Stunden bringst du ihm alles bei, was eine künstliche Intelligenz können kann. Er lernt Bauernschach, erkennt Bilder, sortiert Hunde und redet am Ende sogar. Alle Programme dafür stecken in der Webseite."
      }</p>${G.eingabe()}</div><div class="hs-dazu"><h4>Was du am Ende kannst</h4><ul><li>Erklären, was KI ist und wie Maschinen lernen</li><li>Entscheidungsbäume bauen und ihre Güte prüfen</li><li>Bilder, Gruppen und Sprache: selbst trainieren statt staunen</li><li>Chancen und Risiken abwägen und begründen</li></ul><p class="ziele"><a class="laden" href="ki-labor.html">Freies KI-Labor</a> <a class="laden hell" href="arbeitsblaetter/IT-2-7-3-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      const los = el.querySelector(".hs-los");
      if (!los) return;
      laeuft++; // Eine alte Vorführung hört auf
      los.onclick = () => zeig(el, G);
      el.querySelector(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked) return sichere();
        try {
          localStorage.removeItem(ORT);
        } catch (x) {
          // dann war auch nichts gespeichert
        }
      });
    },

    ziel: n => `Damit Kilian auf „${PLAETZE[n - 1].ruf}“ hört`,

    lohn(n, G) {
      const z = G.zaehl();
      const p = PLAETZE[n - 1];
      return [
        `<img src="${B}geraet-${n}.svg" alt="">`,
        `<b>Neues Kunststück: „${p.ruf}“</b> Auf dem Übungsplatz steht jetzt ${p.name}. ${z == N ? "Damit ist der Parcours fertig. Drück in der Übersicht auf „Kilian, zeig’s!“" : `Kilian beherrscht ${z == 1 ? "ein Kunststück" : `${z} Kunststücke`}.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! Kilian beherrscht schon ${z == 1 ? "ein Kunststück" : `${z} Kunststücke`}.`,

    urkunde: {
      ab: 12,
      knopf: "KI-Führerschein drucken",
      haus: "Hundeschule an der Isar, Leitung: Bello Nung",
      titel: "KI-Hundeführerschein",
      satz: (z, N) =>
        `hat in <b>${z} von ${N} Stunden</b> dem Roboterdackel Kilian beigebracht, was eine künstliche Intelligenz kann, und ihm gezeigt, was sie nicht darf.`,
      liste: [
        "Merkmale und Anwendungsgebiete von KI erklären",
        "Regeln und maschinelles Lernen unterscheiden",
        "Überwachtes, unüberwachtes und verstärkendes Lernen ausprobieren",
        "Entscheidungsbäume bauen, testen und beurteilen",
        "Verzerrte Daten und Überanpassung erkennen",
        "Chancen und Risiken abwägen und verantwortungsvoll entscheiden",
      ],
      bild: "bilder/figuren/kilian.svg",
    },
  });
})();

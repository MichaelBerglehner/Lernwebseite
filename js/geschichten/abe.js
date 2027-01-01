/* Kein Hahn kräht: die Übersicht von Modul 2.3.1.

   Die Ermittlungswand der Detektei „Frage & Partner“. Jede geschaffte Stunde bringt ein Fundstück an die Wand, und der rote Faden
   reicht ein Stück weiter. „Akte durchblättern“ zeigt ein Fundstück nach dem anderen und was es verrät.

   FUNDE     je Stunde { x, y (in Prozent, breites Bild), a, b (hohes Bild am Handy), w (Drehung in Grad), name, text }
   SAETZE    je nach Zahl der geschafften Stunden [Figur, Name, was sie sagt]
   Die Bilder zeichnet erzeuger/bilder-2-3-1.py (fund-1.svg bis fund-14.svg), das Aussehen steht in css/abe.css.

   Hier steht auch, was sich der Browser aus der Datenwerkstatt merkt (DATENSTAND aus js/daten/aufgabe.js), nur mit Häkchen. */
const ABE = (() => {
  const B = "bilder/daten/";
  const F = "bilder/figuren/";
  const ORT = "daten231";
  const FUNDE = [
    {
      name: "Die Suchanzeige",
      text: "Gustl, goldener Hahn, seit 1908 im Dienst. Am 15. Juni blieb er zum ersten Mal still.",
    },
    {
      name: "Der Bauplan",
      text: "Aus 102 Zetteln wurde eine Klassenkarte. Was den Fall nichts angeht, steht nicht darin.",
    },
    { name: "Primos Schlüssel", text: "Seitdem hat jeder Hinweis seine eigene Nummer. Mpf." },
    {
      name: "Die goldene Feder",
      text: "Sie lag auf der Turmtreppe. Seit Tabea Linien zieht, steht sie in SPUREN.",
    },
    { name: "Formular 7b", text: "Dreimal gestempelt. Jetzt tippt niemand mehr in die falsche Spalte." },
    { name: "Die Turmtür", text: "Sie ging von innen auf. Ein Dieb käme doch von außen!" },
    {
      name: "Die Tatzeit",
      text: "4:40 Uhr. Da war fast die ganze Stadt noch im Bett, nur eine Fledermaus nicht.",
    },
    {
      name: "Das Paketschild",
      text: "Ein Paket für G. Ockel. Ein Tier mit diesem Namen gibt es in der Stadtkartei nicht.",
    },
    { name: "Elses Alibi", text: "Um 4:35 Uhr war sie in Pasing. Else ist unschuldig!" },
    { name: "Die goldene Spur", text: "Sie führt mit der S6 aus der Stadt, bis zum Starnberger See." },
    { name: "Die Fahrkarte", text: "Mit der Fähre auf die Roseninsel. Nur hin, nicht zurück." },
    { name: "Das Stadtblatt", text: "„Wo ist Gustl?“ Mittags war die Ausgabe ausverkauft." },
    { name: "Die Einladung", text: "Ein Text, zehn Briefe. Abes Pfote hat sich erholt." },
    { name: "Gefunden!", text: "Gustl liegt zwischen den Rosen und schläft. Mit Schlafmaske, Größe XL." },
  ];
  // Plätze: hin, zurück und wieder hin, am Handy dasselbe mit drei Spalten
  const LAGE = [
    [10.5, 29, 19, 19.5, -3],
    [30, 27.5, 50, 20.5, 2],
    [50, 30.5, 81, 19.5, -2],
    [70, 27.5, 81, 36.5, 3],
    [89.5, 29.5, 50, 37.5, -2],
    [80, 56, 19, 36.5, 2],
    [60, 57.5, 19, 53.5, -3],
    [40, 55.5, 50, 54.5, 3],
    [20, 57, 81, 53.5, -2],
    [10.5, 84, 81, 70.5, 2],
    [30, 82.5, 50, 71.5, -3],
    [50, 84.5, 19, 70.5, 2],
    [70, 82.5, 33, 87.5, -2],
    [89.5, 84, 67, 88, 3],
  ];
  const N = FUNDE.length;
  const SAETZE = [
    ["abe", "Abe Frage", "Fragen kostet nichts. Aber ohne dich komme ich hier nicht weiter."],
    ["abe", "Abe Frage", "Der Fall ist eröffnet. Ich habe schon drei Fragen, und es ist erst Montag."],
    ["anna", "Anna Lyse", "Trüffel gefunden! Der Rest war Laub. Und ein Marmeladenbrot, das war auch gut."],
    ["primo", "Primo Schlüssel", "Mpf. Mpf mpf. Jeder hat jetzt einen. Mpf."],
    ["tabea", "Tabea Lle", "Vier Fundstücke, vier gerade Zeilen. Mir wird ganz warm ums Herz."],
    ["ulla", "Form, Ulla", "Genehmigt! Das Wort sage ich höchstens zweimal im Jahr."],
    ["debbie", "Debbie Emms", "SELECT Danke FROM Debbie. Endlich spricht hier jemand meine Sprache."],
    ["phil", "Phil Ter", "Alles Überflüssige ist draußen. Der Kaffee läuft auch schon durch."],
    ["jo", "Jo Ker", "Ich war die ganze Zeit da. Auf dem Tisch. Neben der Lampe."],
    ["else", "Else Elster", "Unschuldig! Die Semmeln gehen heute aufs Haus."],
    ["soeren", "Sören Tier", "Erst nach Tag, dann nach Zeit. Heute Nacht schlafe ich wieder gut."],
    [
      "debbie",
      "Debbie Emms",
      "Ich habe eingefügt, geändert und gelöscht und mich dabei nicht bewegt. Alles Übung.",
    ],
    ["bea", "Bea Richt", "Ausverkauft! Und kein einziger Witz über Enten."],
    ["abe", "Abe Frage", "Zehn Briefe, und die Pfote tut nicht weh. Jetzt fehlt uns nur noch einer."],
    ["gustl", "Gustl", "Kikeriki! Übrigens, montags habe ich jetzt frei."],
  ];

  /* ---------- Was in der Datenwerkstatt gebaut wurde ---------- */
  const darf = () => !!LERNSTAND.paket || THEMEN.i231.extras?.merkt();
  let uhr = 0;
  const sichere = () => {
    if (!darf()) return;
    // Nur die letzten Datenbanken, sonst wird es irgendwann zu viel
    const arbeit = Object.fromEntries(Object.entries(DATENSTAND.arbeit).slice(-4));
    try {
      localStorage.setItem(ORT, JSON.stringify({ sterne: DATENSTAND.sterne, arbeit }));
    } catch {
      // Dann bleibt alles nur bis zum Schließen der Seite da
    }
  };
  DATENSTAND.merken = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 600);
  };
  addEventListener("pagehide", sichere);
  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    ["sterne", "arbeit"].forEach(n => Object.assign(DATENSTAND[n], d?.[n]));
  } catch {
    // nichts gespeichert
  }

  /* ---------- Der rote Faden von Nadel zu Nadel ---------- */
  const faden = (da, hoch) => {
    const [W, H] = hoch ? [500, 760] : [1000, 590];
    // Die Nadel steckt oben in der Mitte des Bildes. So hoch liegt sie über der Mitte
    const nadel = hoch ? 48 : 53;
    const P = LAGE.map(([x, y, a, b]) => [((hoch ? a : x) * W) / 100, ((hoch ? b : y) * H) / 100 - nadel]);
    const d = P.slice(1)
      .map(([x, y], i) => {
        if (!da[i] || !da[i + 1]) return "";
        const [u, v] = P[i];
        return `M${u.toFixed(0)} ${v.toFixed(0)}Q${((u + x) / 2).toFixed(0)} ${((v + y) / 2 + (hoch ? 9 : 15)).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)}`;
      })
      .join("");
    return `<svg class="ew-faden ${hoch ? "hoch" : "breit"}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="rand" d="${d}"/><path d="${d}"/></svg>`;
  };
  const sag = (el, bild, text) => {
    const r = el.querySelector(".ew-rede");
    r.querySelector("img").src = bild;
    r.querySelector("p").innerHTML = text;
  };
  let seite = -1;
  function blaettere(el, G) {
    const da = FUNDE.map((_, i) => i).filter(i => G.S.fertig[i]);
    el.querySelectorAll(".ew-fund.dran").forEach(x => x.classList.remove("dran"));
    if (!da.length)
      return sag(
        el,
        F + "abe.svg",
        "<b>Abe Frage:</b> „Die Akte ist noch leer. Das ist deine erste Aufgabe.“",
      );
    seite = seite >= da.length ? 0 : seite + 1;
    if (seite == da.length)
      return sag(
        el,
        F + (da.length == N ? "gustl" : "abe") + ".svg",
        da.length == N
          ? "<b>Gustl:</b> „So, Akte zu. Ich muss um elf auf dem Turm sein.“"
          : `<b>Abe Frage:</b> „Das war alles. Es fehlen noch ${N - da.length == 1 ? "ein Fundstück" : N - da.length + " Fundstücke"}.“`,
      );
    const i = da[seite];
    el.querySelector(`.ew-fund[data-k="${i}"]`)?.classList.add("dran");
    sag(
      el,
      `${B}fund-${i + 1}.svg`,
      `<b>${FUNDE[i].name}:</b> ${FUNDE[i].text} <small>${seite + 1} von ${da.length}</small>`,
    );
  }

  const G = GESCHICHTE({
    thema: "i231",
    ort: "abe231",
    klasse: "abe",
    mal: 7320508075n,
    dazu: 2645751311n,
    schild: "An der Wand",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const K = THEMEN.i231.kapitel;
      const [wer, name, satz] = SAETZE[n];
      seite = -1;
      const weiter =
        hier < 0
          ? ""
          : ` <a href="#${p}-i231-${hier + 1}">${n ? `Weiter mit Stunde ${hier + 1}` : "Los mit Stunde 1"}</a>`;
      return `<div class="ew-rahmen"><div class="ew-wand${n == N ? " fertig" : ""}">${FUNDE.map((f, i) => {
        const [x, y, a, b, w] = LAGE[i];
        const lage = da[i] ? "hängt an der Wand" : i == hier ? "kommt als Nächstes" : "noch nicht gefunden";
        return `<a href="#${p}-i231-${i + 1}" data-k="${i}" class="ew-fund${da[i] ? " da" : i == hier ? " hier" : ""}" style="--x:${x}%;--y:${y}%;--a:${a}%;--b:${b}%;--w:${w}deg" title="${i + 1}: ${K[i].titel}" aria-label="${i + 1}: ${K[i].titel}, ${f.name}, ${lage}">${da[i] ? `<img src="${B}fund-${i + 1}.svg" alt="">` : "<i>?</i>"}<b>${i + 1}</b></a>`;
      }).join(
        "",
      )}${faden(da, false)}${faden(da, true)}</div></div><div class="ew-rede" role="status"><img src="${F}${wer}.svg" alt=""><p><b>${name}:</b> „${satz}“${weiter}</p>${n ? '<button type="button" class="laden hell ew-los">Akte durchblättern</button>' : ""}</div><div class="vb-unten"><div class="vb-text"><h3>Kein Hahn kräht</h3><p>${
        n == N
          ? "14 Fundstücke, ein roter Faden und ein ausgeschlafener Hahn. <b>Der Fall ist gelöst!</b>"
          : n
            ? `<b>${n} von ${N}</b> Fundstücken hängen an der Wand. Mit jeder Stunde kommt eines dazu.`
            : "Im Glockenspiel am Marienplatz fehlt der goldene Hahn. Die Detektei <b>Frage & Partner</b> übernimmt den Fall, und du bist die Verstärkung. Aus einem Schuhkarton voller Zettel baust du in der eigenen <b>Datenwerkstatt</b> eine Datenbank und fragst sie, wo Gustl steckt."
      }</p>${G.eingabe()}</div><div class="ew-dazu"><h4>Was du am Ende kannst</h4><ul><li>Daten ordnen und eine Klassenkarte zeichnen</li><li>Tabellen mit Datentypen und Primärschlüssel anlegen</li><li>Formulare, Berichte und Serienbriefe bauen</li><li>Abfragen stellen, im Baukasten und in SQL</li></ul><p class="ziele"><a class="laden" href="datenwerkstatt.html">Freie Datenwerkstatt</a> <a class="laden hell" href="arbeitsblaetter/IT-2-3-1-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      el.querySelector(".ew-los")?.addEventListener("click", () => blaettere(el, G));
      el.querySelector(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked) return sichere();
        try {
          localStorage.removeItem(ORT);
        } catch {
          // dann war auch nichts gespeichert
        }
      });
    },

    ziel: n => `Damit „${FUNDE[n - 1].name}“ an die Wand kommt`,

    lohn(n, G) {
      const z = G.zaehl();
      const f = FUNDE[n - 1];
      return [
        `<img src="${B}fund-${n}.svg" alt="">`,
        `<b>${f.name}</b> ${f.text} ${z == N ? "Die Wand ist voll, der Fall ist gelöst!" : z == 1 ? "Das erste Fundstück hängt an der Wand." : `Jetzt hängen ${z} Fundstücke an der Wand.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Ein Fundstück hängt" : `${z} Fundstücke hängen`} schon an der Wand.`,

    urkunde: {
      ab: 12,
      knopf: "Detektivausweis drucken",
      haus: "Detektei Frage & Partner, Viktualienmarkt, München",
      titel: "Detektivausweis",
      satz: (z, N) =>
        `hat in <b>${z} von ${N} Stunden</b> im Fall Gustl ermittelt, die richtigen Fragen gestellt und keinen Datensatz verloren.`,
      liste: [
        "Daten analysieren und mit einer Klassenkarte modellieren",
        "Tabellen mit Datentypen und Primärschlüssel anlegen",
        "Formulare für die Dateneingabe gestalten",
        "Abfragen mit Bedingungen, Platzhaltern und Sortierung in SQL schreiben",
        "Berichte gruppieren und drucken",
        "Daten für andere Programme ausgeben und Serienbriefe schreiben",
      ],
      bild: "bilder/figuren/abe.svg",
    },
  });
  return G;
})();

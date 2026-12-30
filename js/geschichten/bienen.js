/* Die Bienen-AG: die Übersicht von Modul 1.6 mit der Wabe, dem Dienstausweis und dem Schwarzen Brett.

   Königin Honigunde führt 40 000 Bienen wie eine Firma, aber alle Zahlen kleben auf Zetteln. Sie stellt eine Azubiene
   ein. Jede geschaffte Kachel füllt eine der 21 Zellen mit Honig, ein paar Zettel verschwinden, und die Azubiene
   steigt auf: von der Putzbiene bis zur Sammelbiene. Echte Arbeiterinnen machen es genauso.

   KACHELN  was nach jeder Kachel passiert: [Bild in bilder/bienen, Satz auf der letzten Seite, wer schreibt, Zettel am
            Schwarzen Brett]
   BERUFE   ab wie vielen Kacheln man welchen Beruf hat: [Zahl, Name, Bild, was man tut] */
const BIENEN = (() => {
  const KACHELN = [
    [
      "honigunde",
      "Honigunde wirft den ersten Zettel weg. Es fühlt sich gut an.",
      "Honigunde",
      "Wo ist mein Zettel mit der Einkaufsliste für neue Zettel?",
    ],
    [
      "putzbiene",
      "Deine Tabelle ist so sauber, dass man davon essen könnte. Honig, zum Beispiel.",
      "Putzkolonne",
      "Bitte Füße abtreten. Alle sechs.",
    ],
    [
      "emsi",
      "Honigunde weiß jetzt, wann du Zeit hast. Emsi hat immer Zeit.",
      "Honigunde",
      "Wer um acht Uhr Mathe hat, darf später summen.",
    ],
    [
      "dirk-schlaeft",
      "Dirk nennt es nicht faul. Er nennt es praktisch.",
      "Dirk",
      "Habe heute zwei Zellen getippt. Muss mich hinlegen.",
    ],
    [
      "helga",
      "Im Winter blüht fast nichts. Gut, dass im Stock Honig steht.",
      "Helga",
      "Krokus gesichtet! Der Schal bleibt trotzdem an.",
    ],
    [
      "dirk",
      "Der Zucker kommt jetzt doch heute und nicht erst im Mai.",
      "Lieferdienst",
      "Bestellt sind 3,5 kg. Nicht der 3. Mai.",
    ],
    [
      "honigunde",
      "Honigunde wiegt 250 Milligramm. Sie sagt, das liegt an der Krone.",
      "Honigunde",
      "Die Waage ist kaputt.",
    ],
    [
      "bruno",
      "Bruno hat bezahlt. Auf den Cent genau und mit klebrigen Münzen.",
      "Bruno",
      "Die 12 Gläser waren lecker. Wann gibt es Nachschub?",
    ],
    [
      "baubiene",
      "Der Plan steht. Jetzt fließt der Honig in die richtige Richtung.",
      "Baustelle",
      "Rohr 2 tropft. Bitte nicht ablecken.",
    ],
    [
      "emsi",
      "Summ, summ, SUMME! Der Stock hat ein neues Lieblingslied.",
      "Chor",
      "Heute Probe. Wir üben =SUMME(A1:A4).",
    ],
    [
      "larve",
      "MIN ist die Larve, MAX ist Bruno. Beide sind zufrieden.",
      "Larve",
      "Ich bin nicht klein. Ich bin MIN.",
    ],
    [
      "ammenbiene",
      "Dein Diagramm hängt im Stock. Die Säulen sind aus Wachs.",
      "Honigunde",
      "Bitte nicht mehr an den Säulen knabbern!",
    ],
    [
      "wachbiene",
      "Kein Fehler kommt an dir vorbei. Dirk räumt den Thron.",
      "Dirk",
      "Chef sein ist anstrengend. Nie wieder.",
    ],
    [
      "emsi-flug",
      "Zwei nach links, eins nach links: Der ganze Schwarm tanzt mit.",
      "Tanzkurs",
      "Neuer Schritt: eine Zeile nach unten.",
    ],
    [
      "honigunde",
      "Das Finanzamt bekommt 7 Prozent. In Geld, nicht in Honig.",
      "Finanzamt",
      "Ihr Brief klebt.",
    ],
    [
      "emsi",
      "$B$1 bewegt sich nicht mehr. Emsis linker Schuh leider auch nicht.",
      "Emsi",
      "Wer am Dollarzeichen festklebt, ruft bitte laut.",
    ],
    [
      "bruno-froh",
      "Das Fest war ein Erfolg. Bruno war elfmal am Honigstand.",
      "SMV",
      "Danke! Nächstes Jahr bitte mit Servietten.",
    ],
    [
      "wilma-sauer",
      "Wilma hat ihr Plakat abgehängt. Sie nennt es Umbau.",
      "Wilma",
      "Wespenhonig ist zurzeit ausverkauft.",
    ],
    ["helga", "Alle sind im Ziel. Dirk auch. Am Abend.", "Dirk", "Zählt Anfeuern auch als Runde?"],
    [
      "bruno",
      "Die Fahrt ist geplant, und niemand bleibt in Regensburg zurück.",
      "Bruno",
      "Wer hat auf Sitz 3 Honig verschüttet? (Ich.)",
    ],
    [
      "sammelbiene",
      "Du bist startklar. Honigunde hat etwas im Auge. Pollen, sagt sie.",
      "Honigunde",
      "Alle Zettel sind weg! Wo ist der Zettel, auf dem das steht?",
    ],
  ];
  const BERUFE = [
    [0, "Putzbiene", "putzbiene", "bringt Zellen in Ordnung."],
    [3, "Ammenbiene", "ammenbiene", "füttert. Du fütterst Zellen mit Werten."],
    [9, "Baubiene", "baubiene", "baut Waben. Du baust Formeln."],
    [15, "Wächterbiene", "wachbiene", "lässt keinen Fehler in den Stock."],
    [21, "Sammelbiene", "sammelbiene", "fliegt hinaus und sammelt."],
  ];
  const ZETTEL = 213;
  const bild = (b, t = "") => `<img src="bilder/bienen/${b}.svg" alt="${t}">`;
  const K = () => THEMEN.i16.kapitel;
  const beruf = n => BERUFE.filter(b => b[0] <= n).pop();
  const hier = S => S.fertig.indexOf(false);
  const zettel = G => Math.round(ZETTEL * (1 - G.zaehl() / G.N));

  const ECKEN = "M52 5L97 31V87L52 113L7 87V31Z";
  const zelle = voll =>
    `<svg viewBox="7 0 90 118" aria-hidden="true"><path class="wachs" d="${ECKEN}"/>${voll ? `<path class="honig" d="M7 34Q29 25 52 33T97 32V87L52 113L7 87Z"/><path class="glanz" d="M18 78V50Q18 44 23 41"/>` : ""}<path class="rand" d="${ECKEN}"/></svg>`;

  function wabe(p, S) {
    return `<ol class="ba-wabe">${KACHELN.map(([b], i) => {
      const da = S.fertig[i];
      const jetzt = i == hier(S);
      return `<li class="${da ? "da" : ""}${jetzt ? " hier" : ""}"><a href="#${p}-i16-${i + 1}" aria-label="${i + 1}: ${K()[i].titel}, ${da ? "geschafft, Zelle ist voll Honig" : jetzt ? "hier geht es weiter" : "noch leer"}">${zelle(da)}${da ? bild(b) : jetzt ? bild("emsi-flug") : ""}<b>${i + 1}</b></a></li>`;
    }).join("")}</ol>`;
  }

  function ausweis(n) {
    const [, name, b, tut] = beruf(n);
    const next = BERUFE.find(x => x[0] > n);
    const fehlt = next && next[0] - n;
    return `<div class="ba-ausweis"><p class="ba-kopf"><b>Dienstausweis</b>Azubiene</p><div>${bild(b)}<p>Dein Beruf im Stock:<strong>${name}</strong><span>Eine ${name} ${tut}</span></p></div><ol class="ba-berufe" aria-hidden="true">${BERUFE.map(x => `<li class="${x[0] <= n ? "da" : ""}">${bild(x[2])}</li>`).join("")}</ol><p class="ba-weg">${
      next
        ? `Noch <b>${fehlt} ${fehlt == 1 ? "Kachel" : "Kacheln"}</b> bis zur ${next[1]}.`
        : "Weiter hinauf geht es nicht. Höchstens hinaus!"
    }</p></div>`;
  }

  function brett(G) {
    const L = KACHELN.filter((_, i) => G.S.fertig[i]).slice(-3);
    const Z = L.length
      ? L.map(([, , wer, t]) => [wer, t])
      : [["Honigunde", "Gesucht: jemand, der Excel kann. Bezahlt wird in Honig."]];
    return `<div class="ba-brett"><h4>Schwarzes Brett</h4><ul>${Z.map(([w, t]) => `<li><b>${w}</b>${t}</li>`).join("")}</ul></div>`;
  }

  return GESCHICHTE({
    thema: "i16",
    ort: "bienen16",
    klasse: "ba",
    mal: 9241870563n,
    dazu: 6150927438n,
    schild: "Geschafft",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="ba-stock">${wabe(p, G.S)}${ausweis(n)}</div><div class="ba-unten"><div class="ba-text"><h3>Die Bienen-AG</h3><p>${
        n == G.N
          ? "Alle 21 Zellen sind voll, und auf Honigundes Schreibtisch liegt kein einziger Zettel mehr. <b>Du darfst ausfliegen!</b>"
          : n
            ? `<b>${n} von ${G.N}</b> Zellen sind voll Honig. Auf Honigundes Schreibtisch liegen noch <b>${zettel(G)} Zettel</b>.`
            : `Stell dir vor, auf unserem Schuldach wohnen 40 000 Bienen. Königin Honigunde führt sie wie eine Firma, aber alle Zahlen kleben auf ${ZETTEL} Zetteln. Sie stellt dich ein: als <b>Azubiene</b>. Fülle die Wabe, Zelle für Zelle!`
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div>${brett(G)}</div>`;
    },

    ziel: n => (n == 21 ? "Damit du ausfliegen darfst" : `Damit sich Zelle ${n} mit Honig füllt`),

    lohn(n, G) {
      const da = G.zaehl();
      const [ab, name] = beruf(da);
      return [
        bild(ab == da && ab ? beruf(da)[2] : KACHELN[n - 1][0]),
        `<b>${KACHELN[n - 1][1]}</b> ${
          da == G.N
            ? "Alle 21 Zellen sind voll!"
            : ab == da && ab
              ? `Und du bist aufgestiegen: Ab heute bist du <b>${name}</b>!`
              : `Noch ${zettel(G)} Zettel auf dem Schreibtisch.`
        }`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück im Stock! ${z == 1 ? "Eine Zelle ist" : `${z} von 21 Zellen sind`} voll.`,

    urkunde: {
      ab: 17,
      knopf: "Zeugnis drucken",
      haus: "Bienen-AG, Schuldach, dritter Kasten links",
      titel: "Zeugnis",
      satz: (z, N) =>
        `hat <b>${z} von ${N} Zellen</b> mit Honig gefüllt, alle Aufgaben stets zur vollsten Zufriedenheit der Königin erledigt und ist jetzt <b>geprüfte Tabellenbiene</b>.`,
      liste: [
        "Tabellen anlegen, gestalten und drucken",
        "Reihen automatisch ausfüllen",
        "Rechenwege mit Modellen planen",
        "mit Formeln, Funktionen und Prozenten rechnen",
        "wissen, wann eine Adresse festkleben muss",
        "Diagramme bauen und Schwindel erkennen",
      ],
      bild: "bilder/bienen/zeugnis.svg",
    },
  });
})();

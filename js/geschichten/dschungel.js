/* Der digitale Dschungel: die Übersicht von Modul 1.9 mit den Augen im Dunkeln und Flos Handy.

   Im Dschungel gibt es WLAN. Faultier Flo hängt nicht mehr am Ast, sondern am Handy, und will zum höchsten Baum,
   denn dort hat er fünf Balken. An jeder der 14 Stationen wartet ein Tier. Solange eine Station offen ist, sieht man
   nur seine Augen. Ist sie geschafft, wird es dort hell, und das Tier schreibt Flo eine Nachricht.

   TIERE  wer an welcher Station wartet: [Bild in bilder/dschungel, Name, Satz auf der letzten Seite, Nachricht an Flo]
          Zu jedem Bild gehört eines mit -nacht am Ende. */
const DSCHUNGEL = (() => {
  const TIERE = [
    [
      "flo",
      "Flo",
      "Flo macht sich auf den Weg. In Zeitlupe, aber immerhin.",
      "Mama: Bist du schon oben? Flo: Morgen vielleicht.",
    ],
    [
      "balduin",
      "Balduin",
      "Balduin hat zum ersten Mal geflüstert. Der Dschungel ist erschüttert.",
      "HALLO FLO!!! ICH KANN JETZT AUCH LEISE!!!",
    ],
    [
      "cleo",
      "Cleo",
      "Cleo schaut dich an. Mit beiden Augen! Das macht sie nur bei Freunden.",
      "Habe deine Nachricht gelesen. Mit einem Auge.",
    ],
    [
      "gino",
      "Gino",
      "Gino gibt dir fünf Daumen hoch. Mehr hat er nicht.",
      "Arabella sagt, ich kann fliegen. Geprüft: stimmt nicht.",
    ],
    [
      "eugen",
      "Eugen",
      "Eugen gibt es zu: Er ist gar keine Eule.",
      "Uhuu, hier spricht eine Eule. (Okay, ich bin’s, Eugen.)",
    ],
    [
      "wanda",
      "Wanda",
      "Wanda druckt dein Bild auf Seite 1. Mit Stempel.",
      "EXTRABLATT: Faultier hat sich bewegt! (Nicht erfunden.)",
    ],
    [
      "affen",
      "Die drei Affen",
      "Die drei Affen haben die Hände heruntergenommen: hinsehen, zuhören, etwas sagen.",
      "Wir haben hingesehen, zugehört und etwas gesagt.",
    ],
    [
      "kanne",
      "Die Kannenpflanze",
      "Die Kannenpflanze duftet noch immer. Aber du kennst jetzt den Trick.",
      "Komm doch noch mal kurz rein! (Stummgeschaltet)",
    ],
    [
      "rada",
      "Rada",
      "Rada muss dich aus ihrem Notizbuch streichen. Das passiert ihr selten.",
      "Du hast seit drei Minuten nichts angeklickt. Alles in Ordnung?",
    ],
    [
      "ella",
      "Ella",
      "Ella merkt sich, dass du heute hier warst. Keine Sorge, sie fragt vorher.",
      "Ich weiß noch, was du heute vor drei Jahren gegessen hast. Blätter.",
    ],
    [
      "bande",
      "Die Affenbande",
      "Die Affenbande hat jetzt Regen, äh, Regeln.",
      "1 neue Nachricht. Gestern waren es 214.",
    ],
    [
      "ameisen",
      "Die Ameisen",
      "Die Ameisen speichern dich als Kollegin oder Kollegen Nummer 3 000 001.",
      "3 000 000 Ameisen haben dein Dokument geöffnet.",
    ],
    [
      "konstanze",
      "Konstanze",
      "Konstanze würde dich gern umarmen. Du lehnst dankend ab.",
      "Fühl dich gedrückt! (Dieser Kontakt wurde blockiert)",
    ],
    [
      "aurelia",
      "Aurelia",
      "Aurelia freut sich über jedes Handy, das ein Jahr länger benutzt wird.",
      "Danke, dass du dein altes Handy behältst.",
    ],
  ];
  const bild = (b, t = "") => `<img src="bilder/dschungel/${b}.svg" alt="${t}">`;
  const K = () => THEMEN.i19.kapitel;

  // Die nächste offene Station: Dort hängt Flo
  const hier = S => S.fertig.indexOf(false);
  function weg(p, S) {
    return `<ol class="dj-weg">${TIERE.map(([b, name], i) => {
      const da = S.fertig[i];
      return `<li class="${da ? "da" : ""}${i == hier(S) ? " hier" : ""}"><a href="#${p}-i19-${i + 1}" aria-label="${i + 1}: ${K()[i].titel}, ${da ? `geschafft, hier wohnt ${name}` : i == hier(S) ? "hier ist Flo gerade" : "noch dunkel"}">${bild(da ? b : b + "-nacht")}<b>${i + 1}</b>${i == hier(S) ? `<span class="dj-flo">${bild("flo-haengt")}</span>` : ""}</a></li>`;
    }).join("")}</ol>`;
  }
  const balken = n =>
    `<span class="dj-balken" role="img" aria-label="${n} von 5 Balken Empfang">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? "an" : ""}"></i>`).join("")}</span>`;
  function handy(G) {
    const n = G.zaehl();
    const L = TIERE.filter((_, i) => G.S.fertig[i]).slice(-3);
    return `<div class="dj-handy"><p class="dj-leiste"><b>Flos Handy</b>${balken(Math.round((n / G.N) * 5))}</p>${
      L.length
        ? `<ul>${L.map(([b, name, , t]) => `<li>${bild(b)}<p><b>${name}</b>${t}</p></li>`).join("")}</ul>`
        : `<p class="dj-leer">Kein Empfang.<br>Hinter jeder Station wartet jemand, der Flo schreiben will.</p>`
    }</div>`;
  }

  return GESCHICHTE({
    thema: "i19",
    ort: "dschungel19",
    klasse: "dj",
    mal: 7930164825n,
    dazu: 4418273605n,
    schild: "Geschafft",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="dj-wald" style="--dunkel:${(0.9 * (1 - n / G.N)).toFixed(2)}">${weg(p, G.S)}</div><div class="dj-unten"><div class="dj-text"><h3>Der digitale Dschungel</h3><p>${
        n == G.N
          ? "Flo ist oben! <b>Fünf Balken.</b> Und zum ersten Mal schaut er nicht aufs Handy, sondern auf den Dschungel."
          : n
            ? `<b>${n} von ${G.N}</b> Stationen sind geschafft. Es wird heller, und Flo hängt schon bei Station ${hier(G.S) + 1}.`
            : "Im Dschungel gibt es jetzt WLAN. Seitdem hängt Faultier Flo nicht mehr am Ast, sondern am Handy. Er will zum höchsten Baum am anderen Ende, denn dort hat er fünf Balken. Bring ihn hin!"
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div>${handy(G)}</div>`;
    },

    ziel: n => (n == 14 ? "Damit Flo oben ankommt" : "Damit es an dieser Station hell wird"),

    lohn(n, G) {
      const [b, , satz] = TIERE[n - 1];
      const da = G.zaehl();
      return [
        bild(n == 7 ? "affen-offen" : b),
        `<b>${satz}</b> ${da == G.N ? "Alle 14 Stationen sind geschafft!" : `Flo hat jetzt ${balken(Math.round((da / G.N) * 5))} Empfang.`}`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Eine Station ist" : `${z} von 14 Stationen sind`} geschafft.`,

    urkunde: {
      ab: 11,
      knopf: "Urkunde drucken",
      haus: "Der digitale Dschungel, dritter Baum links",
      titel: "Urkunde",
      satz: (z, N) =>
        `hat <b>${z} von ${N} Stationen</b> im digitalen Dschungel geschafft, ein Faultier sicher durchs Netz begleitet und darf sich <b>Netzheldin</b> oder <b>Netzheld</b> nennen.`,
      liste: [
        "den passenden Weg für eine Nachricht wählen",
        "Falschmeldungen mit fünf Fragen prüfen",
        "bei Cybermobbing hinsehen und helfen",
        "Datenspuren und Tracking erklären",
        "Betrug erkennen und Konten schützen",
        "KI klug und kritisch benutzen",
      ],
      bild: "bilder/dschungel/urkunde.svg",
    },
  });
})();

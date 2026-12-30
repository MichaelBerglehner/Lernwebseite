/* Die Vogelpost: die Übersicht von Modul 1.4 mit der Telefonleitung und der rätselhaften Nachricht.

   Brieftaube Gurrtrud macht ihre alte Münchner Post digital. In jeder Kachel hilft man einem Vogel. Danach sitzt er
   auf der Leitung, und ein Zeichen der rätselhaften Nachricht ist entschlüsselt. Wer schon ASCII kann (ab Kachel 7),
   darf vorauslesen.

   VOEGEL    wer in welcher Kachel dran ist: [Bild in bilder/vogelpost, Name, Satz auf der letzten Seite]
   NACHRICHT sechzehn Buchstaben, einer für jede Kachel. Ändert man sie, muss auch Kachel 16 dazu passen. */
const VOGELPOST = (() => {
  const VOEGEL = [
    ["taube", "Gurrtrud", "Gurrtrud ist froh, dass du bei der Vogelpost anfängst."],
    ["hahn", "Harald", "Harald kräht jetzt auf die Minute genau. Meistens."],
    ["toni", "Toni", "Toni klopft dir einen kurzen Gruß auf die Leitung."],
    ["eule", "Hugo", "Hugo blinzelt dir zu. Das heißt 1, 0, 1."],
    ["erpel", "Erwin", "Erwin teilt seine letzte Breze mit dir. Den Rest nimmt er."],
    ["pfau", "Paul", "Paul findet, dass du fast so gut aussiehst wie er."],
    ["nachtigall", "Nadja", "Nadja pfeift Rostis Melodie. Sie bekommt sie nicht mehr aus dem Kopf."],
    ["adler", "Arnold", "Arnold meldet: Der Adler ist gelandet. Auf der Leitung."],
    ["rabe", "Rufus", "Rufus ist wieder draußen und tut so, als wäre nichts gewesen."],
    ["strauss", "Traudl", "Traudl kann nicht fliegen. Sie hat die Leiter genommen."],
    ["henne", "Hilde", "Hilde hat dir zum Dank ein Byte gelegt."],
    ["pinguin", "Pit", "Pit ist extra angereist. Mit dem Schiff."],
    ["laubenvogel", "Lauro", "Lauro findet die Leitung schön, aber nicht blau genug."],
    ["kakadu", "Kiki", "Kiki redet seit einer Stunde. Niemand hat gefragt."],
    ["elster", "Elli", "Elli hat alles zurückgebracht. Sogar deinen Stift."],
    ["spatz-helm", "Xaver", "Xaver ist aus dem Weltall zugeschaltet. Das Bild wackelt ein bisschen."],
  ];
  const NACHRICHT = "ICHBINANGEKOMMEN";
  const byte = z => z.charCodeAt(0).toString(2).padStart(8, "0");
  const bild = (b, t = "") => `<img src="bilder/vogelpost/${b}.svg" alt="${t}">`;
  const K = () => THEMEN.i14.kapitel;

  function leitung(p, S) {
    return `<ol class="vp-leitung">${VOEGEL.map(([b, name], i) => {
      const da = S.fertig[i];
      return `<li class="${da ? "da" : ""}"><a href="#${p}-i14-${i + 1}" aria-label="${i + 1}: ${K()[i].titel}, ${da ? `${name} sitzt auf der Leitung` : "noch offen"}">${bild(b)}<b>${i + 1}</b></a></li>`;
    }).join("")}</ol>`;
  }
  const funkgeraet = S =>
    `<ol class="vp-funk" aria-label="Die rätselhafte Nachricht">${[...NACHRICHT]
      .map(
        (z, i) =>
          `<li class="${S.fertig[i] ? "da" : ""}"><code>${byte(z)}</code><b>${S.fertig[i] ? z : "?"}</b></li>`,
      )
      .join("")}</ol>`;

  return GESCHICHTE({
    thema: "i14",
    ort: "vogelpost14",
    klasse: "vp",
    mal: 8461920357n,
    dazu: 6120394857n,
    schild: "Entschlüsselt",

    oben(p, G) {
      const n = G.zaehl();
      return `<div class="vp-himmel">${leitung(p, G.S)}</div><div class="vp-unten"><div class="vp-text"><h3>Die Vogelpost</h3><p>${
        n == G.N
          ? "Die Nachricht ist komplett: <b>Ich bin angekommen.</b> Schöne Grüße vom Mars!"
          : n
            ? `<b>${n} von ${G.N}</b> Zeichen sind entschlüsselt, und auf der Leitung wird es voll.`
            : "Brieftaube Gurrtrud macht ihre Münchner Post digital. Da kommt eine rätselhafte Nachricht an. Hilf in jeder Stunde einem Vogel, dann entschlüsselst du ein Zeichen."
      }</p>${G.eingabe()}<p class="ziele">${G.urkundenknopf()}</p></div><div class="vp-geraet"><h3>Rätselhafte Nachricht, Absender unbekannt</h3>${funkgeraet(G.S)}</div></div>`;
    },

    ziel: n =>
      n == 16
        ? "Damit das letzte Zeichen entschlüsselt ist"
        : `Damit ${VOEGEL[n - 1][1]} auf der Leitung landet`,

    lohn(n) {
      const [b, , satz] = VOEGEL[n - 1];
      const z = NACHRICHT[n - 1];
      return [
        bild(b),
        `<b>${satz}</b> Zeichen ${n} der rätselhaften Nachricht: <code class="vp-byte">${byte(z)}</code> ist ein <b>${z}</b>.`,
      ];
    },

    zurueck: z =>
      `Willkommen zurück! ${z == 1 ? "Ein Zeichen ist" : `${z} von 16 Zeichen sind`} entschlüsselt.`,

    urkunde: {
      ab: 13,
      knopf: "Urkunde drucken",
      haus: "Die Vogelpost, München und Umgebung (Mars auf Anfrage)",
      titel: "Urkunde",
      satz: (z, N) =>
        `hat <b>${z} von ${N} Zeichen</b> der rätselhaften Nachricht entschlüsselt und darf sich <b>Nachrichtenprofi</b> nennen.`,
      liste: [
        "das Kommunikationsmodell erklären",
        "analog und digital unterscheiden",
        "Morsecode und ASCII-Code lesen",
        "Dualzahlen umrechnen",
        "mit Bit und Byte rechnen",
        "Bildrechte und Datenschutz beachten",
      ],
      bild: "bilder/vogelpost/urkunde.svg",
    },
  });
})();

/* Meer Netz!: die Übersicht von Modul 2.5.1.

   Ein Schnitt durch die Nordsee mit vierzehn Plätzen, rechts oben liegt München. Jede geschaffte Stunde schließt einen Platz
   an: Das Kabel dorthin leuchtet, und in der Kapsel erscheint ein Gesicht. „Ping!“ schickt ein Päckchen zu allen, die schon
   angeschlossen sind, und jeder antwortet.

   PLAETZE   je Stunde { x, y (in Prozent, breites Bild), a, b (hohes Bild am Handy), von (Nummer des Platzes, von dem das Kabel
             kommt), bild, name, antwort, art: "funk" oder "glas" }
   SAETZE    je nach Zahl der geschafften Stunden [Figur, Name, was sie sagt]
   Die Bilder zeichnet erzeuger/bilder-2-5-1.py, das Aussehen steht in css/annette.css.

   Hier steht auch, was sich der Browser aus dem Netzlabor merkt (NETZSTAND aus js/netz/aufgabe.js), nur mit Häkchen. */
const ANNETTE = (() => {
  const B = "bilder/netz/";
  const F = "bilder/figuren/";
  const ORT = "netz251";
  const PLAETZE = [
    {
      x: 10,
      y: 45,
      a: 14,
      b: 33,
      bild: "kopf-annette",
      name: "Annettes Werkstatt",
      antwort: "Werkstatt läuft!",
    },
    { x: 10.5, y: 80, a: 13, b: 50, von: 1, bild: "kopf-klaas", name: "Klaas’ Kabellager", antwort: "Moin!" },
    {
      x: 25,
      y: 86,
      a: 14,
      b: 67,
      von: 2,
      bild: "kopf-nele",
      name: "Neles Wrack-Kino",
      antwort: "Ruhe, der Film läuft!",
    },
    {
      x: 25,
      y: 60,
      a: 37,
      b: 42,
      von: 1,
      bild: "kopf-kurt",
      name: "Kurts Beißtest-Becken",
      antwort: "Mmpf. Kabel im Mund.",
    },
    { x: 26, y: 36, a: 37, b: 26, von: 1, bild: "kopf-pauline", name: "Paulines Echolot", antwort: "Pong!" },
    {
      x: 39.5,
      y: 73,
      a: 36,
      b: 58,
      von: 4,
      bild: "kopf-ada",
      name: "Adas Ballsaal",
      antwort: "Nur mit Maske!",
    },
    {
      x: 42,
      y: 47,
      a: 58,
      b: 37,
      von: 4,
      bild: "kopf-sven",
      name: "Svens Verteiler",
      antwort: "Anschluss 7, bitte.",
    },
    {
      x: 61,
      y: 32,
      a: 60,
      b: 21.5,
      von: 7,
      bild: "kopf-ruth",
      name: "Ruths Sandbank",
      antwort: "Hier geht’s lang!",
    },
    {
      x: 55,
      y: 63,
      a: 58,
      b: 53,
      von: 7,
      bild: "kopf-pichler",
      name: "Amt für Adressen",
      antwort: "Bitte eine Nummer ziehen.",
    },
    {
      x: 67.5,
      y: 51,
      a: 57,
      b: 69,
      von: 9,
      bild: "kopf-dennis",
      name: "Dennis’ Auskunft",
      antwort: "Ach, du bist das!",
    },
    {
      x: 62,
      y: 84,
      a: 36,
      b: 75,
      von: 9,
      bild: "kopf-muschel",
      name: "Muschelbank",
      antwort: "Moin im Riff!",
    },
    {
      x: 46,
      y: 88,
      a: 14,
      b: 84,
      von: 11,
      bild: "paket",
      name: "Adas Packstation",
      antwort: "Vierfach verpackt!",
    },
    {
      x: 50,
      y: 11,
      a: 37,
      b: 9,
      von: 8,
      art: "funk",
      bild: "kopf-waldemar",
      name: "Waldemars Mast",
      antwort: "Empfang: fünf Federn.",
    },
    {
      x: 91,
      y: 11,
      a: 88,
      b: 9,
      von: 8,
      art: "glas",
      bild: "schule",
      name: "GBR München",
      antwort: "Servus!",
    },
  ];
  const N = PLAETZE.length;
  const SAETZE = [
    ["annette", "Annette Werk", "Noch ist hier alles dunkel. Wir zwei ändern das."],
    ["ada", "Ada Pter", "Das erste Kabel liegt! Ich habe es kurz gestreichelt."],
    ["klaas", "Klaas Faser", "Kupfer, Glas oder Luft, Hauptsache, die Mütze sitzt."],
    ["sven", "Sven Witsch", "Im Kino ruckelt nichts mehr. Jetzt fällt auf, wie schlecht der Film ist."],
    [
      "kurt",
      "Kurt Schluss",
      "Ich habe siebenmal zugebissen, und alle haben sich bedankt. Schönster Tag meines Lebens.",
    ],
    ["pauline", "Pauline Ing.", "Ping! … Pong! Ich könnte das den ganzen Tag."],
    ["ada", "Ada Pter", "Der Maskenball war voll. In Saal 192.168.2 tanzte Kurt ganz allein."],
    ["sven", "Sven Witsch", "Ich merke mir jeden. Zwölf Arme, null Notizzettel."],
    ["ruth", "Ruth Ter", "Wasser, Strand, egal. Sag mir, wohin, und ich weiß, wie."],
    ["pichler", "Dr. h. c. Pichler", "Vierzig Häuser an einem Tag vermietet. Ein Rekord für einen Krebs."],
    ["dennis", "Dennis", "Dich kenne ich! Warte … www.du.riff, richtig?"],
    ["ada", "Ada Pter", "Die Muschelbank hatte schon drei Besucher. Zwei davon war ich."],
    ["ada", "Ada Pter", "Vier Umschläge, eine Nachricht und kein Klebeband mehr."],
    ["waldemar", "Waldemar Lan", "Nie wieder Flaschen schleppen. Mein Rücken sagt Danke."],
    [
      "annette",
      "Annette Werk",
      "Vom Riff bis nach München. Alle acht Daumen hoch! Ach so, ich habe ja gar keine.",
    ],
  ];

  /* ---------- Was im Netzlabor gebaut wurde ---------- */
  const darf = () => !!LERNSTAND.paket || THEMEN.i251.extras?.merkt();
  let uhr = 0;
  const sichere = () => {
    if (!darf()) return;
    // Nur die letzten Netze, sonst wird es irgendwann zu viel
    const netz = Object.fromEntries(Object.entries(NETZSTAND.netz).slice(-6));
    try {
      localStorage.setItem(ORT, JSON.stringify({ sterne: NETZSTAND.sterne, tempo: NETZSTAND.tempo, netz }));
    } catch (e) {
      // Dann bleibt alles nur bis zum Schließen der Seite da
    }
  };
  NETZSTAND.merken = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 600);
  };
  addEventListener("pagehide", sichere);
  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    ["sterne", "netz"].forEach(n => Object.assign(NETZSTAND[n], d?.[n]));
    if (d?.tempo) NETZSTAND.tempo = d.tempo;
  } catch (e) {
    // nichts gespeichert
  }

  /* ---------- Der Netzplan ---------- */
  const weg = (p, q, hoch, H) => {
    const [x1, y1, x2, y2] = hoch ? [q.a, q.b, p.a, p.b] : [q.x, q.y, p.x, p.y];
    const B_ = hoch ? 500 : 1000;
    const [a, b, c, d] = [x1 * B_, y1 * H, x2 * B_, y2 * H].map(z => z / 100);
    return `M${a} ${b}Q${(a + c) / 2} ${(b + d) / 2 + (p.art == "funk" ? 0 : Math.hypot(a - c, b - d) * 0.16)} ${c} ${d}`;
  };
  const plan = (da, hoch) => {
    const H = hoch ? 760 : 590;
    return `<svg class="nt-plan ${hoch ? "hoch" : "breit"}" viewBox="0 0 ${hoch ? 500 : 1000} ${H}" preserveAspectRatio="none" aria-hidden="true">${PLAETZE.map(
      (p, i) => {
        if (!p.von) return "";
        const d = weg(p, PLAETZE[p.von - 1], hoch, H);
        const an = da[i] ? " an" : "";
        return `<g class="${p.art || "kupfer"}${an}" data-k="${i}"><path class="rand" d="${d}"/><path class="ader" d="${d}"/></g>`;
      },
    ).join("")}</svg>`;
  };
  const sag = (el, bild, text) => {
    const r = el.querySelector(".nt-rede");
    r.querySelector("img").src = bild;
    r.querySelector("p").innerHTML = text;
  };
  // Weg vom Platz zurück bis zur Werkstatt
  const tiefe = i => (PLAETZE[i].von ? 1 + tiefe(PLAETZE[i].von - 1) : 0);
  let laeuft = 0;
  function ping(el, G) {
    const da = PLAETZE.map((_, i) => i).filter(i => G.S.fertig[i]);
    const nr = ++laeuft;
    if (!da.length)
      return sag(
        el,
        F + "pauline.svg",
        "<b>Pauline Ing.:</b> „Ping! … Hallo? … Noch ist niemand angeschlossen.“",
      );
    da.sort((a, b) => tiefe(a) - tiefe(b) || a - b);
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let n = 0;
    const schritt = () => {
      if (nr != laeuft || !el.isConnected) return;
      el.querySelectorAll(".pong, .blitz").forEach(x => x.classList.remove("pong", "blitz"));
      if (n == da.length) {
        const alle = da.length == N;
        return sag(
          el,
          F + "pauline.svg",
          `<b>Pauline Ing.:</b> „${da.length} von ${N} antworten. ${alle ? "Vom Riff bis nach München, kein einziges Paket verloren!" : `Es fehlen noch ${N - da.length}.`}“`,
        );
      }
      const i = da[n++],
        p = PLAETZE[i];
      el.querySelector(`.nt-platz[data-k="${i}"]`)?.classList.add("pong");
      el.querySelectorAll(`.nt-plan [data-k="${i}"]`).forEach(x => x.classList.add("blitz"));
      const ms = i == 13 ? 11 : tiefe(i) * 2 || "<1";
      sag(el, B + p.bild + ".svg", `<b>Antwort von ${p.name}:</b> Zeit=${ms} ms<br>„${p.antwort}“`);
      setTimeout(schritt, ruhig ? 1500 : 900);
    };
    schritt();
  }

  const G = GESCHICHTE({
    thema: "i251",
    ort: "annette251",
    klasse: "annette",
    mal: 5236067977n,
    dazu: 3316624790n,
    schild: "Angeschlossen",

    oben(p, G) {
      const da = G.S.fertig;
      const n = G.zaehl();
      const hier = da.indexOf(false);
      const K = THEMEN.i251.kapitel;
      const [wer, name, satz] = SAETZE[n];
      const weiter =
        hier < 0
          ? ""
          : ` <a href="#${p}-i251-${hier + 1}">${n ? `Weiter mit Stunde ${hier + 1}` : "Los mit Stunde 1"}</a>`;
      return `<div class="nt-rahmen"><div class="nt-szene${n == N ? " fertig" : ""}">${plan(da, false)}${plan(da, true)}${PLAETZE.map(
        (q, i) => {
          const lage = da[i] ? "angeschlossen" : i == hier ? "kommt als Nächstes" : "noch offen";
          return `<a href="#${p}-i251-${i + 1}" data-k="${i}" class="nt-platz${da[i] ? " da" : i == hier ? " hier" : ""}" style="--x:${q.x}%;--y:${q.y}%;--a:${q.a}%;--b:${q.b}%" title="${i + 1}: ${K[i].titel}" aria-label="${i + 1}: ${K[i].titel}, ${q.name}, ${lage}">${da[i] ? `<img src="${B}${q.bild}.svg" alt="">` : ""}<b>${i + 1}</b></a>`;
        },
      ).join(
        "",
      )}<button type="button" class="laden nt-los">Ping!</button></div></div><div class="nt-rede" role="status"><img src="${F}${wer}.svg" alt=""><p><b>${name}:</b> „${satz}“${weiter}</p></div><div class="vb-unten"><div class="vb-text"><h3>Meer Netz!</h3><p>${
        n == N
          ? "14 Plätze, ein Netz und eine sehr stolze Krake. <b>Dein Betriebspraktikum ist geschafft!</b>"
          : n
            ? `<b>${n} von ${N}</b> Plätzen sind angeschlossen. Am Ende reicht das Netz vom Riff bis an die Georg-Büchner-Realschule in München.`
            : "Dein Betriebspraktikum führt dich auf den Grund der Nordsee. Die Krake <b>Annette Werk</b> legt dort das erste Netz. Du steckst Kabel, vergibst Adressen, richtest Server ein und suchst Fehler, alles im eigenen <b>Netzlabor</b>."
      }</p>${G.eingabe()}</div><div class="nt-dazu"><h4>Was du am Ende kannst</h4><ul><li>Kabel, Funk, Switch und Router auswählen und verbinden</li><li>IP-Adressen vergeben und Fehler finden</li><li>DHCP, DNS, Web und E-Mail einrichten</li><li>Erklären, was beim Öffnen einer Webseite passiert</li></ul><p class="ziele"><a class="laden" href="netzlabor.html">Freies Netzlabor</a> <a class="laden hell" href="arbeitsblaetter/IT-2-5-1-spickzettel.pdf" target="_blank" rel="noopener">Spickzettel (PDF)</a>${G.urkundenknopf()}</p></div></div>`;
    },

    an(el, G) {
      const los = el.querySelector(".nt-los");
      if (!los) return;
      los.onclick = () => ping(el, G);
      el.querySelector(".ge-merk input")?.addEventListener("change", e => {
        if (e.target.checked) return sichere();
        try {
          localStorage.removeItem(ORT);
        } catch (x) {
          // dann war auch nichts gespeichert
        }
      });
    },

    ziel: n => `Damit „${PLAETZE[n - 1].name}“ ans Netz kommt`,

    lohn(n, G) {
      const z = G.zaehl();
      const p = PLAETZE[n - 1];
      return [
        `<img src="${B}${p.bild}.svg" alt="">`,
        `<b>${p.name} ist angeschlossen!</b> ${z == N ? "Alle vierzehn Plätze hängen am Netz. Drück in der Übersicht auf „Ping!“" : `Die erste Nachricht von dort: „${p.antwort}“ Jetzt ${z == 1 ? "ist ein Platz" : `sind ${z} Plätze`} im Netz.`}`,
      ];
    },

    zurueck: z => `Willkommen zurück! ${z == 1 ? "Ein Platz ist" : `${z} Plätze sind`} schon am Netz.`,

    urkunde: {
      ab: 12,
      knopf: "Praktikumszeugnis drucken",
      haus: "Meer Netz, Annette Werk, am Grund der Nordsee",
      titel: "Praktikumszeugnis",
      satz: (z, N) =>
        `hat in <b>${z} von ${N} Stunden</b> beim Aufbau des ersten Netzes in der Nordsee geholfen. Kein Kabel blieb unversorgt, kein Paket liegen.`,
      liste: [
        "Übertragungsmedien und Netzwerkgeräte auswählen und verbinden",
        "Topologien vergleichen und Übertragungszeiten berechnen",
        "IP-Adressen, Netzmasken und Gateways vergeben",
        "DHCP, DNS, Webserver und E-Mail einrichten",
        "Den Weg einer Webseite mit dem Schichtenmodell erklären",
        "Störungen von unten nach oben eingrenzen und beheben",
      ],
      bild: "bilder/figuren/annette.svg",
    },
  });
  return G;
})();

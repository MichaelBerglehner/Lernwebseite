/* Werkzeuge für Modul 1.7 (Informationsbeschaffung und -präsentation):
   ppfenster     Das Fenster von PowerPoint entdecken und finden
   reihe         Karten in die richtige Reihenfolge bringen: dinge, plaetze (Beschriftung), spalten, fertig
                 stapel: true legt die Plätze ohne Lücke untereinander, wie die Kästen in einem Struktogramm
   streichen     Aus Sätzen werden Stichpunkte: Wörter durchstreichen
   letztereihe   Folie so einstellen, dass man sie hinten im Zimmer lesen kann
   suchlabor     Suchmaschine zum Üben mit 32 erfundenen Seiten, ohne Internet
   detektiv      Drei Webseiten prüfen und bewerten
   lizenz        Creative Commons: Welche Zeichen passen zu der Erlaubnis?
   mindmap       Karten an die richtigen Äste hängen
   buehne        Uhr für den Vortrag, dazu Pannenkarten

   In den Inhalten heißt der Schritt { art: "spiel", name: "reihe", daten: {...} }. Er zählt als Aufgabe, sobald
   alles gelöst ist. Mit art: "werkzeug" zählt er nicht.
   tipps(daten) liefert Hilfen, die auf den Stand der Aufgabe schauen und den nächsten Schritt verraten. */
{
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const mische = a => {
    const M = STUNDE.misch(a);
    return M.length > 1 && M.every((x, i) => x == a[i]) ? mische(a) : M;
  };
  const melde = (el, t, art = "") => {
    const m = el.querySelector(".satz");
    m.className = "satz " + art;
    m.innerHTML = t;
    dispatchEvent(new Event("resize"));
  };

  /* ---------- Das Fenster von PowerPoint ---------- */
  const TEILE = {
    register: [
      "Registerkarten",
      "Jede Registerkarte zeigt andere Befehle. Zum Einfügen von Bildern klickst du auf „Einfügen“.",
      "#ffd21f",
    ],
    band: ["Menüband", "Hier liegen die Befehle der Registerkarte, die gerade offen ist.", "#8ed6f8"],
    uebersicht: [
      "Folienübersicht",
      "Alle Folien klein untereinander. Du kannst sie anklicken, mit der Maus verschieben oder mit „Entf“ löschen.",
      "#b9e38c",
    ],
    folie: ["Folie", "Hier arbeitest du. Das alles sieht später dein Publikum.", "#fff"],
    notizen: ["Notizen", "Merkzettel für dich. Beim Vortrag sieht das Publikum sie nicht.", "#ffc078"],
    start: [
      "Bildschirmpräsentation starten",
      "Zeigt die Folien groß auf dem ganzen Bildschirm. Schneller geht es mit der Taste F5. Mit „Esc“ hörst du auf.",
      "#f7b0c4",
    ],
  };
  const LIEGT = {
    register: "ganz oben",
    band: "oben, direkt unter den Registerkarten",
    uebersicht: "links",
    folie: "in der Mitte",
    notizen: "unter der Folie",
    start: "ganz unten rechts",
  };
  const T = (x, y, t, k = "") => `<text x="${x}" y="${y}"${k ? ` class="${k}"` : ""}>${t}</text>`;
  const R = (x, y, w, h, f = "#fff", r = 3) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const berge = (x, y, k) =>
    `<path transform="translate(${x} ${y}) scale(${k})" d="M0 40L22 8l12 14L50 0l30 40z" fill="#8aa1b0"/>`;
  const FENSTER = {
    register:
      R(8, 26, 624, 24, "none", 0) +
      ["Datei", "Start", "Einfügen", "Entwurf", "Übergänge", "Animationen", "Bildschirmpräsentation"]
        .map((t, i) => T([18, 66, 112, 182, 246, 326, 420][i], 43, t, i == 1 ? "f" : ""))
        .join(""),
    band:
      R(8, 52, 624, 62, "none", 0) +
      R(18, 60, 34, 30) +
      T(12, 107, "Einfügen", "k") +
      R(74, 60, 34, 30, "#f0a37a") +
      T(66, 107, "Neue Folie", "k") +
      `<g fill="none"><path d="M140 72h70M140 84h52M236 66h34v22h-34zM290 88l15-24 15 24zM344 77h30M365 69l9 8-9 8"/><circle cx="410" cy="77" r="12"/><path d="M446 66h50M446 77h38M446 88h50"/></g>`,
    uebersicht:
      R(8, 118, 128, 252, "none", 0) +
      [0, 1, 2]
        .map(
          i =>
            T(16, 144 + i * 76, i + 1, "f") +
            R(30, 128 + i * 76, 96, 58, i == 0 ? "#1a6fb8" : "#fff") +
            (i
              ? `<path fill="none" d="M38 ${144 + i * 76}h40M38 ${156 + i * 76}h54M38 ${168 + i * 76}h46"/>`
              : ""),
        )
        .join(""),
    folie:
      R(144, 118, 488, 208, "none", 0) +
      R(196, 130, 384, 184, "#1a6fb8", 2) +
      T(222, 214, "München", "g") +
      T(222, 246, "von Mia und Ben", "w") +
      berge(448, 214, 1.4),
    notizen: R(144, 330, 488, 40, "none", 0) + T(158, 355, "Klicken Sie, um Notizen hinzuzufügen"),
    start:
      R(520, 373, 112, 25, "none", 0) +
      `<path d="M592 377h24v14h-24zM604 391v5" fill="#fff"/>` +
      T(526, 391, "Vorführen", "k"),
  };

  const FRAGEN_PP = [
    ["Du willst ein Foto auf die Folie setzen. Wo suchst du zuerst die richtige Karte?", "register"],
    ["Karl soll dein Werk endlich groß sehen. Wo klickst du?", "start"],
    ["Die dritte Folie soll an die zweite Stelle. Wo ziehst du sie hin?", "uebersicht"],
    ["Du willst dir aufschreiben, was du erzählst. Wo?", "notizen"],
    ["Wo steht der Befehl „Neue Folie“?", "band"],
    ["Wo schreibst du den Titel hin, den alle lesen sollen?", "folie"],
  ];

  /* ---------- Suchlabor: erfundene Seiten ---------- */
  // [Titel, Adresse, Text]. Die Tatsachen über München stimmen, die Seiten gibt es nicht.
  const SEITEN = [
    [
      "Tor des Monats",
      "fussballwelt.example/tor",
      "Stimmt ab: Welches Tor war das schönste? Alle Videos aus dem Fußball.",
    ],
    ["Tor selbst bauen", "heimwerker.example/tor", "Baue ein Tor für den Garten aus Holz. Mit Bauplan."],
    [
      "Tor in letzter Minute",
      "fussballwelt.example/letzte-minute",
      "Was für ein Spiel in München! Das Tor fiel erst in der 90. Minute. Fußball kann so spannend sein.",
    ],
    [
      "Wie groß ist ein Tor?",
      "fussballwelt.example/regeln",
      "Ein Tor ist im Fußball 7,32 Meter breit und 2,44 Meter hoch.",
    ],
    [
      "Garagentor klemmt",
      "heimwerker.example/garagentor",
      "Dein Tor zur Garage klemmt? So findest du den Fehler.",
    ],
    [
      "Mini-Tore im Angebot",
      "sportshop.example/mini-tore",
      "Anzeige: Jetzt kaufen! Tor für den Garten nur 29 Euro. Fußball geschenkt.",
    ],
    [
      "Isartor",
      "stadttore.example/isartor",
      "Das Isartor ist ein altes Stadttor in München. Es wurde 1337 gebaut. An einer Uhr laufen die Zeiger rückwärts.",
    ],
    [
      "Karlstor am Stachus",
      "stadttore.example/karlstor",
      "Das Karlstor steht am Stachus. Durch dieses Stadttor kommt man in die Fußgängerzone von München.",
    ],
    [
      "Sendlinger Tor",
      "stadttore.example/sendlinger-tor",
      "Das Sendlinger Tor ist ein altes Stadttor im Süden der Altstadt von München.",
    ],
    [
      "Siegestor",
      "denkmal.example/siegestor",
      "Das Siegestor in München ist 21 Meter hoch. Oben steht ein Wagen mit vier Löwen.",
    ],
    [
      "Tierpark Hellabrunn: Geschichte",
      "zoogeschichte.example/hellabrunn",
      "Der Tierpark Hellabrunn wurde 1911 eröffnet. Er war der erste Geozoo der Welt.",
    ],
    [
      "Tierpark Hellabrunn: Eintritt",
      "ausflug.example/hellabrunn",
      "Eintritt, Anfahrt und Öffnungszeiten für den Tierpark in München.",
    ],
    [
      "Tierpark Hagenbeck in Hamburg",
      "zoogeschichte.example/hagenbeck",
      "Der Tierpark Hagenbeck in Hamburg wurde 1907 eröffnet.",
    ],
    [
      "Mein Ausflug in den Tierpark",
      "lenas-tagebuch.example/tierpark",
      "Am Samstag waren wir im Tierpark. Die Elefanten waren super. Danach gab es Eis.",
    ],
    [
      "Murmeltiere im Zoo",
      "zoogeschichte.example/murmeltiere",
      "In welchem Zoo leben Murmeltiere? Eine Liste mit Alpenzoos.",
    ],
    [
      "Georg Büchner",
      "dichter.example/buechner",
      "Georg Büchner war ein deutscher Schriftsteller. Er wurde 1813 in Goddelau geboren und schrieb „Woyzeck“.",
    ],
    [
      "Georg-Büchner-Realschule",
      "schulen.example/georg-buechner",
      "Die Georg Büchner Realschule in München ist nach dem Schriftsteller Georg Büchner benannt.",
    ],
    [
      "Büchner, Malerbetrieb",
      "maler.example/buechner",
      "Familie Büchner streicht Ihre Wohnung. Rufen Sie Herrn Georg Huber an.",
    ],
    [
      "Bücher von Georg",
      "lesefreunde.example/georg",
      "Georg stellt seine liebsten Bücher vor. Büchner ist auch dabei.",
    ],
    [
      "Oktoberfest: Geschichte",
      "feste.example/oktoberfest",
      "Das erste Oktoberfest wurde 1810 mit einem Pferderennen in München gefeiert.",
    ],
    [
      "Oktoberfest-Rezepte",
      "kochen.example/oktoberfest",
      "Brezen, Radi und Obazda: Rezepte wie auf dem Oktoberfest.",
    ],
    [
      "Dirndl für das Oktoberfest",
      "modeshop.example/dirndl",
      "Anzeige: Dirndl und Lederhosen fürs Oktoberfest kaufen.",
    ],
    [
      "Bavaria",
      "denkmal.example/bavaria",
      "Die Bavaria steht neben der Theresienwiese in München. Die Statue ist 18,52 Meter hoch.",
    ],
    [
      "Frauenkirche München",
      "kirchen.example/frauenkirche-muenchen",
      "Der Nordturm der Frauenkirche in München ist 98,57 Meter hoch, der Südturm 98,45 Meter.",
    ],
    [
      "Frauenkirche Dresden",
      "kirchen.example/frauenkirche-dresden",
      "Die Frauenkirche in Dresden hat eine Kuppel aus Stein.",
    ],
    [
      "Isar",
      "fluesse.example/isar",
      "Die Isar ist 292 Kilometer lang. Sie fließt durch München und mündet in die Donau.",
    ],
    [
      "Baden in der Isar",
      "ausflug.example/isar",
      "Tipps zum Baden an der Isar in München. Achtung, starke Strömung!",
    ],
    [
      "Allianz Arena",
      "stadien.example/allianz-arena",
      "Das Stadion im Norden von München hat rund 75000 Plätze. Die Hülle kann in vielen Farben leuchten.",
    ],
    [
      "Murmeltier",
      "tierlexikon.example/murmeltier",
      "Murmeltiere leben in den Alpen. Ihr Winterschlaf dauert sechs bis sieben Monate.",
    ],
    [
      "Täglich grüßt das Murmeltier",
      "filme.example/murmeltier",
      "Ein Film über einen Tag, der sich immer wiederholt.",
    ],
    ["Karl der Große", "kaiser.example/karl", "Karl der Große war Kaiser. Er wurde im Jahr 800 gekrönt."],
    [
      "Karl Valentin",
      "komiker.example/karl-valentin",
      "Karl Valentin war ein Komiker aus München. Sein Museum ist im Isartor.",
    ],
  ];

  // Kleine Wörter, die eine Suchmaschine überliest
  const FUELL = new Set(
    "der die das den dem des ein eine einen einem einer und oder in im ins am an auf aus bei von vom zu zum zur für mit nach ist sind war wurde wird hat es ich man wann wie was wer wo wem wen welche welcher welches welchem viel viele".split(
      " ",
    ),
  );
  // Ohne Endung: „Stadttore“ findet auch „Stadttor“ und „alte“ auch „altes“
  const stamm = w => (w.length > 3 ? w.replace(/(ung|en|er|es|e|n|s)$/, "") : w);
  const worte = t => t.toLowerCase().split(/[^a-zäöüß0-9]+/);

  // Suche wie bei einer echten Suchmaschine: alle Wörter, "genau so", -ohne, site:adresse
  function finde(frage) {
    const klein = t => t.toLowerCase();
    const T = [...frage.matchAll(/(-?)(?:["„“”]([^"„“”]+)["“”]|site:(\S+)|(\S+))/gi)].map(m => {
      const wort = klein(m[4] || "").replace(/^[^a-zäöüß0-9]+|[^a-zäöüß0-9]+$/g, "");
      return {
        ohne: m[1] == "-",
        genau: klein(m[2] || "").trim(),
        ort: klein(m[3] || ""),
        wort,
        stamm: stamm(wort),
      };
    });
    const passt = (t, w) =>
      stamm(w) == t.stamm ||
      (t.stamm.length > 4 && w.startsWith(t.stamm)) ||
      (t.stamm == "tor" && w.endsWith("tor"));
    const da = (s, t) => {
      const text = s[0] + " " + s[2];
      if (t.ort) return klein(s[1]).includes(t.ort);
      if (t.genau) return klein(text).replace(/-/g, " ").includes(t.genau.replace(/-/g, " "));
      return worte(text).some(w => passt(t, w));
    };
    const W = T.filter(t => t.genau || t.ort || (t.wort && (t.ohne || !FUELL.has(t.wort))));
    if (!W.some(t => !t.ohne)) return { W, L: [] };
    // Zuerst kommen Seiten, bei denen das Wort allein im Titel steht, dann „Isartor“ für „Tor“
    const punkte = s =>
      W.reduce((n, t) => {
        if (t.ohne || t.ort) return n;
        if (t.genau) return n + (klein(s[0]).includes(t.genau) ? 2 : 0);
        const titel = worte(s[0]);
        return n + (titel.some(w => stamm(w) == t.stamm) ? 3 : titel.some(w => passt(t, w)) ? 2 : 0);
      }, 0);
    const L = SEITEN.filter(s => W.every(t => da(s, t) != t.ohne)).sort((a, b) => punkte(b) - punkte(a));
    return { W, L };
  }

  // Die gesuchten Wörter im Treffer gelb markieren
  function markiere(text, W) {
    return W.filter(w => !w.ohne && !w.ort).reduce((s, w) => {
      const roh = (w.genau || w.stamm).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rest = "[a-zäöüß]{0,2}(?![a-zäöüß])";
      const muster = w.genau
        ? `()(${roh})`
        : w.stamm == "tor"
          ? `()(tore?)(?![a-zäöüß])`
          : `(^|[^a-zäöüß])(${roh}${w.stamm.length > 4 ? `(?:${rest})?` : rest})`;
      return s.replace(new RegExp(muster + "(?![^<]*>)", "gi"), "$1<mark>$2</mark>");
    }, esc(text));
  }

  const KEINER =
    "Auf keiner der 32 Seiten stehen alle deine Wörter. Nimm weniger Wörter oder prüfe, ob du dich vertippt hast.";
  const SUCHEN = [
    {
      t: "Karl sucht die alten Stadttore von München. Er tippt nur <b>Tor</b> ein. Probier es aus.",
      gut: (f, { W, L }) => W.length == 1 && W[0].stamm == "tor" && L.length > 5,
      ja: ({ L }) => `${L.length} Treffer, viele über Fußball und Gartentore. Ein Wort ist oft zu wenig.`,
      nein: "Tippe nur das eine Wort Tor.",
      tipp: "Klicke in das Suchfeld, tippe <b>Tor</b> und drücke die Enter-Taste.",
    },
    {
      t: "Hilf Karl: Grenze die Suche <b>mit mehreren Wörtern</b> ein, bis nur noch alte Stadttore da sind.",
      gut: (f, { W, L }) =>
        W.filter(t => !t.ohne).length > 1 &&
        L.length > 0 &&
        L.every(s => /stadttor|siegestor/i.test(s[0] + s[2])),
      ja: ({ L }) =>
        `Nur noch ${L.length} Treffer, und alle passen. Jedes Wort mehr macht die Suche genauer.`,
      nein: ({ W, L }) =>
        W.length == 1 && L.every(s => /stadttor/i.test(s[2]))
          ? "Ein sehr gutes Wort! Nimm jetzt noch ein zweites dazu, zum Beispiel den Namen der Stadt."
          : "Es sind noch andere Seiten dabei. Welches Wort steht nur auf den richtigen Seiten?",
      tipp: "Auf den richtigen Seiten steht das Wort <b>Stadttor</b>. Schreib noch <b>München</b> dazu.",
    },
    {
      t: "Geht es auch anders? Schließ ein Wort aus: Schreib ein <b>Minus</b> direkt davor, zum Beispiel <kbd>Tor -Fußball</kbd>.",
      gut: (f, { W, L }) => W.some(t => t.ohne) && L.length > 0 && !L.some(s => /fußball/i.test(s[0] + s[2])),
      ja: ({ L }) => `Alle Seiten mit Fußball sind weg, ${L.length} sind übrig.`,
      nein: "Vor dem Wort Fußball muss direkt ein Minus stehen, ohne Leerzeichen dazwischen.",
      tipp: "Schreib genau so: <b>Tor -Fußball</b>. Das Leerzeichen kommt vor das Minus.",
    },
    {
      t: 'Nach wem ist unsere Schule benannt? Such den ganzen Namen <b>in Anführungszeichen</b>: <kbd>"Georg Büchner"</kbd>',
      gut: (f, { W, L }) => W.some(t => /georg büchner/.test(t.genau)) && L.length > 0,
      ja: ({ L }) =>
        `${L.length} Treffer. Die Seite des Malers ist nicht dabei, weil die beiden Wörter dort nicht direkt hintereinander stehen.`,
      nein: "Setz vor Georg und nach Büchner ein Anführungszeichen. Du findest es über der 2.",
      tipp: "Halte die Umschalttaste und drücke die <b>2</b>, dann erscheint ein Anführungszeichen. Du brauchst es zweimal.",
    },
    {
      t: "Letzte Frage: In welchem <b>Jahr</b> wurde der Tierpark Hellabrunn eröffnet? Such danach und tippe die Zahl unten ein.",
      antwort: "1911",
      ja: () => "1911 stimmt. Dafür brauchst du keinen ganzen Satz. Zwei wichtige Wörter genügen.",
      nein: "Das ist nicht die richtige Zahl. Steht auf der Seite wirklich Hellabrunn?",
      tipp: "Such nach <b>Hellabrunn eröffnet</b>. Die Zahl steht im Text des Treffers.",
    },
  ];

  /* ---------- Detektiv: drei erfundene Webseiten ---------- */
  const FAELLE = [
    {
      adresse: "www.wolpertinger-news.example",
      html: `<div class="dt-laut"><h4>SENSATION!!! 300 Wolpertinger im Englischen Garten!!!</h4><p>Unglaublich aber war: Experten haben sie gesehen! Sie fressen nachts den Rasen. Teile das sofort mit ALLEN Freunden!</p><p class="dt-kauf">Nur heute: Original Wolpertinger-Futter für 19,99 €. JETZT KAUFEN</p></div>`,
      zweite: "Ein Lexikon schreibt: „Der Wolpertinger ist ein bayerisches Fabelwesen.“",
      soll: [0, 0, 0, 1, 0],
      urteil: 2,
      grund:
        "Kein Name, kein Datum, viele Ausrufezeichen, Fehler im Text und dazu Werbung. Finger weg! Den Wolpertinger gibt es nur in Geschichten. Ausgestopfte Scherz-Tiere hängen im Jagd- und Fischereimuseum in München.",
    },
    {
      adresse: "www.stadtlexikon.example/chinesischer-turm",
      html: `<h4>Der Chinesische Turm</h4><p>Der Chinesische Turm steht im Englischen Garten. Er ist aus Holz und 25 Meter hoch. Gebaut wurde er 1789 und 1790. Nach einem Brand im Jahr 1944 hat man ihn 1952 wieder aufgebaut.</p><p class="dt-klein">Text: Dr. Anna Huber. Stand: 3. September 2026. Quellen: Stadtarchiv, Bauakten. <u>Impressum</u></p>`,
      zweite: "Ein anderes Lexikon schreibt: „Das Bauwerk ist 25 Meter hoch.“",
      soll: [1, 1, 1, 0, 1],
      urteil: 0,
      grund:
        "Name, Datum, Quellen und eine zweite Seite, die dasselbe sagt: Diese Informationen kannst du verwenden.",
    },
    {
      adresse: "www.muenchen-staunen.example/tuerme",
      html: `<h4>Wusstest du das?</h4><p>Die beiden Türme der Frauenkirche sind nicht gleich hoch. Der Unterschied beträgt genau einen Meter!</p><p class="dt-klein">Geschrieben von Tobi, 12. März 2024. <u>Impressum</u></p>`,
      zweite: "Ein Lexikon schreibt: „Der Nordturm misst 98,57 Meter, der Südturm 98,45 Meter.“",
      soll: [1, 1, 0, 0, 0],
      urteil: 1,
      grund:
        "Die Seite sieht ordentlich aus, aber Belege fehlen. Die zweite Quelle zeigt: Es sind nur 12 Zentimeter. Diese falsche Geschichte steht auf vielen Seiten. Prüfe Zahlen immer nach!",
    },
  ];
  const FRAGEN_DT = [
    "Steht da, wer die Seite geschrieben hat?",
    "Gibt es ein Datum?",
    "Nennt die Seite Quellen?",
    "Will dir jemand etwas verkaufen?",
    "Sagt die zweite Quelle dasselbe?",
  ];
  const HILFE_DT = [
    "Schau ganz unten auf der Seite: Steht dort ein Name?",
    "Ein Datum besteht aus Tag, Monat und Jahr. Steht so etwas ganz unten auf der Seite?",
    "Nennt die Seite Quellen? Dann schreibt sie dazu, woher sie es weiß, zum Beispiel aus einem Archiv.",
    "Wer etwas verkaufen will, nennt einen Preis. Siehst du einen?",
    "Klicke auf „Zweite Quelle suchen“ und vergleiche beide Texte Zahl für Zahl.",
  ];
  const URTEIL = ["Vertrauen", "Noch einmal nachprüfen", "Finger weg"];

  /* ---------- Creative Commons ---------- */
  // Zeichen in eigener, einfacher Zeichnung
  const CC = {
    BY: ["Name nennen", '<circle cx="24" cy="13" r="5"/><path d="M15 22h18v12h-4v10h-10V34h-4z"/>'],
    SA: [
      "Gleich weitergeben",
      '<path d="M13 21a12 12 0 1 1 1 9" fill="none" stroke-width="5"/><path d="M6 17h14l-7 9z"/>',
    ],
    NC: [
      "Kein Geld verdienen",
      '<path d="M31 17q-6-6-11-2t1 8 9 6-2 9-11-2M24 9v30" fill="none" stroke-width="4"/><path d="M9 13l30 24" fill="none" stroke-width="4"/>',
    ],
    ND: ["Nicht verändern", '<path d="M13 17h22v5H13zM13 27h22v5H13z"/>'],
  };
  const LIZENZEN = [
    [
      "Mia stellt ihr Foto vom Marienplatz ins Internet. Jeder darf damit alles machen, soll aber <b>ihren Namen</b> dazuschreiben.",
      ["BY"],
    ],
    [
      "Ben will genannt werden. Außerdem darf niemand sein Foto <b>verändern</b>, auch nicht zuschneiden.",
      ["BY", "ND"],
    ],
    ["Lena will genannt werden. Mit ihrem Bild darf niemand <b>Geld verdienen</b>.", ["BY", "NC"]],
    [
      "Viele Bilder bei Wikipedia: Du musst den <b>Namen nennen</b>. Veränderst du das Bild und gibst es weiter, muss es <b>dieselbe Lizenz</b> behalten.",
      ["BY", "SA"],
    ],
    [
      "Ali will genannt werden. Man darf sein Bild verändern, aber damit <b>kein Geld verdienen</b> und muss es <b>mit derselben Lizenz</b> weitergeben.",
      ["BY", "NC", "SA"],
    ],
  ];

  const PANNEN = [
    [
      "Der Beamer geht plötzlich aus.",
      "Sprich einfach weiter. Deine Stichwortkarte hast du ja in der Hand. Jemand holt Hilfe.",
    ],
    [
      "Du weißt nicht mehr weiter.",
      "Atme durch und schau auf deine Karte. Eine kurze Pause merkt kaum jemand.",
    ],
    [
      "In der ersten Reihe wird geredet.",
      "Mach eine Pause und schau freundlich hin. Meistens wird es dann still.",
    ],
    [
      "Du hast eine Folie übersprungen.",
      "Geh mit der linken Pfeiltaste zurück. Du brauchst dich nicht zu entschuldigen.",
    ],
    [
      "Jemand stellt eine Frage, auf die du keine Antwort weißt.",
      "Sag ehrlich: „Das weiß ich nicht. Ich schaue nach und sage es dir morgen.“",
    ],
    ["Du redest viel zu schnell.", "Mach nach jedem Satz eine kleine Pause. Zähl im Kopf bis zwei."],
  ];

  Object.assign(WERKZEUGE, {
    ppfenster: {
      titel: "Das Fenster von PowerPoint",
      tipps: () => [
        e => {
          const k = e.querySelector(".wz").dataset.such;
          return k
            ? `Such ${LIEGT[k]}.`
            : "Klicke zuerst alle sechs Bereiche an: oben zwei, in der Mitte zwei und unten zwei.";
        },
      ],
      bau(el, d, gut) {
        const K = Object.keys(TEILE);
        let modus = "schau";
        let n = 0;
        let warte = false;
        const gesehen = new Set();
        el.innerHTML = `<div class="ganz"><svg class="pf" viewBox="0 0 640 404" role="group" aria-label="Fenster von PowerPoint"><rect x="2" y="2" width="636" height="400" rx="10" fill="#e9edef" stroke="#11181b" stroke-width="4"/><path d="M4 12q0-8 8-8h616q8 0 8 8v12H4z" fill="#b7472a"/>${K.map(
          k =>
            `<g class="pf-teil" data-k="${k}" tabindex="0" role="button" aria-label="${TEILE[k][0]}" style="--c:${TEILE[k][2]}">${FENSTER[k]}</g>`,
        ).join(
          "",
        )}</svg></div><p class="satz" role="status">Klicke auf jeden Bereich und lies, wofür er da ist.</p><p class="knoepfe"><button type="button" class="hell quiz">Teste dich</button></p>`;
        const G = [...el.querySelectorAll(".pf-teil")];
        const knopf = el.querySelector(".quiz");
        const nur = k => G.forEach(g => g.classList.toggle("an", g.dataset.k == k));
        const frage = () => {
          nur("");
          el.dataset.such = FRAGEN_PP[n]?.[1] || "";
          if (n == FRAGEN_PP.length) {
            modus = "schau";
            knopf.hidden = false;
            knopf.textContent = "Noch einmal";
            melde(el, "<b>Alle Bereiche gefunden!</b> Du kennst dich jetzt in PowerPoint aus.", "gut");
            return gut?.();
          }
          melde(el, `<b>Frage ${n + 1} von ${FRAGEN_PP.length}:</b> ${FRAGEN_PP[n][0]}`);
        };
        const klick = g => {
          const k = g.dataset.k;
          if (warte) return;
          if (modus == "schau") {
            nur(k);
            gesehen.add(k);
            return melde(
              el,
              `<b>${TEILE[k][0]}:</b> ${TEILE[k][1]}${gesehen.size == K.length ? " Jetzt kannst du dich testen." : ""}`,
            );
          }
          if (k != FRAGEN_PP[n][1])
            return melde(el, `Das ist: ${TEILE[k][0]}. Such weiter: ${FRAGEN_PP[n][0]}`);
          nur(k);
          warte = true;
          melde(el, `<b>Richtig: ${TEILE[k][0]}.</b>`, "gut");
          setTimeout(() => {
            warte = false;
            n++;
            frage();
          }, 1100);
        };
        G.forEach(g => {
          g.onclick = () => klick(g);
          g.onkeydown = e => {
            if (e.key != "Enter" && e.key != " ") return;
            e.preventDefault();
            klick(g);
          };
        });
        knopf.onclick = () => {
          modus = "quiz";
          n = 0;
          knopf.hidden = true;
          frage();
        };
      },
    },

    // daten: { dinge: [richtige Reihenfolge], plaetze: [Beschriftung der Plätze], bilder: true, fertig: "Text am Ende" }
    reihe: {
      titel: "Reihenfolge",
      tipps: d => {
        const f = e => {
          const i = [...e.querySelectorAll(".re-plaetze button")].findIndex(
            (b, j) => b.innerHTML != d.dinge[j],
          );
          return i < 0
            ? "Alles liegt richtig."
            : `Auf Platz ${i + 1}${d.plaetze ? ` bei „${d.plaetze[i]}“` : ""} gehört diese Karte: <b>${d.dinge[i]}</b>`;
        };
        return [f, f];
      },
      bau(el, d, gut) {
        const P = d.dinge.map(() => null);
        const V = mische(d.dinge.map((_, i) => i));
        // So viele Plätze passen nebeneinander. Bei langen Wörtern sind es weniger.
        const lang =
          Math.max(
            ...d.dinge
              .join(" ")
              .split(" ")
              .map(w => w.length),
          ) > 15;
        const breit =
          d.spalten || (lang ? 3 : d.dinge.length > 5 ? Math.ceil(d.dinge.length / 2) : d.dinge.length);
        el.innerHTML = `<div class="re${d.stapel ? " re-stapel" : ""}"><ol class="re-plaetze" style="--n:${breit}">${d.dinge.map((_, i) => `<li><small>${d.plaetze?.[i] || i + 1}</small><button type="button" data-p="${i}" aria-label="Platz ${i + 1}, leer"></button></li>`).join("")}</ol><div class="re-vorrat">${V.map(i => `<button type="button" data-i="${i}">${d.dinge[i]}</button>`).join("")}</div></div><p class="satz" role="status">Klicke die Karten in der richtigen Reihenfolge an. Ein Klick auf einen Platz legt die Karte zurück.</p>`;
        const plaetze = [...el.querySelectorAll(".re-plaetze button")];
        const karte = i => el.querySelector(`.re-vorrat [data-i="${i}"]`);
        const zeig = () =>
          plaetze.forEach((b, i) => {
            b.innerHTML = P[i] === null ? "" : d.dinge[P[i]];
            b.className = P[i] === null ? "" : "voll";
          });
        const pruef = () => {
          if (P.includes(null)) return;
          const falsch = P.map((x, i) => d.dinge[x] != d.dinge[i]);
          plaetze.forEach((b, i) => b.classList.add(falsch[i] ? "nein" : "ja"));
          const f = falsch.filter(Boolean).length;
          if (f) return melde(el, `${f} Karten liegen noch falsch. Klicke sie an und leg sie neu.`, "falsch");
          plaetze.forEach(b => (b.disabled = true));
          melde(el, `<b>Richtig!</b> ${d.fertig || ""}`, "gut");
          gut?.();
        };
        el.querySelectorAll(".re-vorrat button").forEach(
          b =>
            (b.onclick = () => {
              const frei = P.indexOf(null);
              if (frei < 0) return;
              P[frei] = +b.dataset.i;
              b.hidden = true;
              zeig();
              pruef();
            }),
        );
        plaetze.forEach(
          (b, i) =>
            (b.onclick = () => {
              if (P[i] === null) return;
              karte(P[i]).hidden = false;
              P[i] = null;
              zeig();
              melde(el, "Leg die Karte jetzt an den richtigen Platz.");
            }),
        );
      },
    },

    // daten: { saetze: [{ s: "Satz", muss: ["Wörter, die bleiben"], max: 5 }] }
    streichen: {
      titel: "Wörter streichen",
      tipps: d => [
        e =>
          `Diese Wörter bleiben auf jeden Fall stehen: <b>${d.saetze[parseInt(e.querySelector(".st-nr").textContent.slice(5)) - 1].muss.join(" ")}</b>`,
      ],
      bau(el, d, gut) {
        let n = 0;
        const eigen = w => w.replace(/^[„(]+|[.,!?“):]+$/g, "");
        const zeig = () => {
          const { s, max } = d.saetze[n];
          const W = s.split(" ");
          el.innerHTML = `<p class="st-nr">Satz ${n + 1} von ${d.saetze.length}</p><p class="st-satz">${W.map((w, i) => `<button type="button" data-i="${i}" aria-pressed="false">${w}</button>`).join(" ")}</p><p class="st-punkt"><b>Dein Stichpunkt:</b> <span></span></p><p class="satz" role="status">Streiche mit einem Klick, bis höchstens ${max} Wörter übrig sind.</p><p class="knoepfe"><button type="button" class="ok">Fertig</button></p>`;
          const B = [...el.querySelectorAll(".st-satz button")];
          const rest = () =>
            B.filter(b => b.getAttribute("aria-pressed") != "true").map(b => eigen(b.textContent));
          const vorschau = () => {
            const r = rest();
            el.querySelector(".st-punkt span").textContent = r.join(" ");
            melde(el, `${r.length} ${r.length == 1 ? "Wort" : "Wörter"}, Ziel: höchstens ${max}`);
          };
          B.forEach(
            b =>
              (b.onclick = () => {
                b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") != "true");
                vorschau();
              }),
          );
          vorschau();
          el.querySelector(".ok").onclick = () => {
            const r = rest();
            const weg = d.saetze[n].muss.find(m => !r.includes(m));
            if (weg)
              return melde(
                el,
                `Jetzt fehlt etwas Wichtiges: „${weg}“. Hol das Wort mit einem Klick zurück.`,
                "falsch",
              );
            if (r.length > max)
              return melde(
                el,
                `Noch ${r.length} Wörter. Welche braucht man nicht, um es zu verstehen?`,
                "falsch",
              );
            B.forEach(b => (b.disabled = true));
            const letzter = n + 1 == d.saetze.length;
            melde(
              el,
              letzter
                ? "<b>Alle Sätze gekürzt!</b> Den Rest erzählst du beim Vortrag."
                : "<b>Gut gekürzt!</b>",
              "gut",
            );
            const k = el.querySelector(".ok");
            if (letzter) {
              k.hidden = true;
              return gut?.();
            }
            k.textContent = "Nächster Satz";
            k.onclick = () => {
              n++;
              zeig();
              dispatchEvent(new Event("resize"));
            };
          };
        };
        zeig();
      },
    },

    letztereihe: {
      titel: "Aus der letzten Reihe",
      bau(el, d, gut) {
        const GRUND = { Weiß: "#ffffff", Dunkelblau: "#1b2a52", Gelb: "#ffe14d", Hellgrün: "#a8e08a" };
        const SCHRIFT = { Schwarz: "#11181b", Weiß: "#ffffff", Gelb: "#fff176", Rot: "#d8342a" };
        const P = [
          "Turm: 85 m hoch",
          "43 Glocken",
          "32 Figuren",
          "täglich 11 und 12 Uhr",
          "Marienplatz",
          "seit über 100 Jahren",
          "viele Besucher",
          "gleich beim Fischbrunnen",
          "U3 und U6",
          "S-Bahn",
        ];
        const S = { groesse: 12, punkte: 10, grund: "Gelb", schrift: "Weiß", platz: "vorne" };
        const farben = (n, F) =>
          `<div class="lr-farben" role="group" aria-label="${n}"><span>${n}</span>${Object.keys(F)
            .map(
              k =>
                `<button type="button" data-n="${n == "Hintergrund" ? "grund" : "schrift"}" data-w="${k}" style="background:${F[k]}" aria-label="${n} ${k}"></button>`,
            )
            .join("")}</div>`;
        el.innerHTML = `<div class="lr"><div class="lr-raum"><div class="lr-folie"><b>Das Glockenspiel</b><ul></ul></div></div><div class="lr-regler"><label>Schriftgröße: <output></output><input type="range" min="10" max="36" step="2" data-n="groesse"></label><label>Stichpunkte: <output></output><input type="range" min="2" max="10" data-n="punkte"></label>${farben("Hintergrund", GRUND)}${farben("Schrift", SCHRIFT)}<div class="lr-platz" role="group" aria-label="Sitzplatz"><button type="button" data-w="vorne">Erste Reihe</button><button type="button" data-w="hinten">Letzte Reihe</button></div></div></div><p class="satz" role="status"></p>`;
        const hell = h => {
          const [r, g, b] = [1, 3, 5]
            .map(i => parseInt(h.slice(i, i + 2), 16) / 255)
            .map(w => (w <= 0.03928 ? w / 12.92 : ((w + 0.055) / 1.055) ** 2.4));
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const folie = el.querySelector(".lr-folie");
        let hinten = false;
        let fertig = false;
        const zeig = () => {
          el.querySelectorAll("input").forEach(i => {
            i.value = S[i.dataset.n];
            i.previousElementSibling.textContent =
              S[i.dataset.n] + (i.dataset.n == "groesse" ? " Punkt" : "");
          });
          el.querySelectorAll(".lr-farben button").forEach(b =>
            b.setAttribute("aria-pressed", S[b.dataset.n] == b.dataset.w),
          );
          el.querySelectorAll(".lr-platz button").forEach(b =>
            b.setAttribute("aria-pressed", S.platz == b.dataset.w),
          );
          folie.style.background = GRUND[S.grund];
          folie.style.color = SCHRIFT[S.schrift];
          folie.classList.toggle("hinten", S.platz == "hinten");
          folie.querySelector("b").style.fontSize = Math.max(S.groesse * 1.25, 20) / 20 + "em";
          folie.querySelector("ul").style.fontSize = S.groesse / 20 + "em";
          folie.querySelector("ul").innerHTML = P.slice(0, S.punkte)
            .map(p => `<li>${p}</li>`)
            .join("");
          const [a, b] = [hell(GRUND[S.grund]), hell(SCHRIFT[S.schrift])].sort((x, y) => y - x);
          const k = (a + 0.05) / (b + 0.05);
          const mangel =
            k < 4.5
              ? "Die Schrift hebt sich kaum vom Hintergrund ab."
              : S.punkte > 6
                ? "Das sind zu viele Stichpunkte. Bis ich alles gelesen habe, bist du schon weiter."
                : S.groesse < 24
                  ? "Von hinten ist die Schrift zu klein."
                  : "";
          if (S.platz == "hinten") hinten = true;
          if (fertig) return;
          if (mangel) return melde(el, `<b>Karl ruft:</b> „${mangel}“`, "falsch");
          if (!hinten)
            return melde(el, "Sieht gut aus. Setz dich jetzt in die letzte Reihe und prüfe es von dort.");
          fertig = true;
          melde(
            el,
            "<b>Karl ruft:</b> „Perfekt, ich kann alles lesen!“ Merke dir: große Schrift, wenige Stichpunkte, starker Kontrast.",
            "gut",
          );
          gut?.();
        };
        el.querySelectorAll("input").forEach(
          i =>
            (i.oninput = () => {
              S[i.dataset.n] = +i.value;
              zeig();
            }),
        );
        el.querySelectorAll(".lr-farben button").forEach(
          b =>
            (b.onclick = () => {
              S[b.dataset.n] = b.dataset.w;
              zeig();
            }),
        );
        el.querySelectorAll(".lr-platz button").forEach(
          b =>
            (b.onclick = () => {
              S.platz = b.dataset.w;
              zeig();
            }),
        );
        zeig();
      },
    },

    suchlabor: {
      titel: "Suchlabor",
      tipps: () => {
        const f = e => SUCHEN[parseInt(e.querySelector(".su-auftrag b").textContent) - 1].tipp;
        return [f];
      },
      bau(el, d, gut) {
        let n = 0;
        el.innerHTML = `<p class="su-auftrag"></p><form class="su-feld"><input type="text" aria-label="Suche" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Suchwörter"><button>Suchen</button></form><div class="su-treffer" aria-live="polite"></div><form class="su-antwort" hidden><label>Deine Antwort: <input type="text" inputmode="numeric" autocomplete="off"></label><button>Prüfen</button></form><p class="satz" role="status"></p><p class="knoepfe"><button type="button" class="weiter" hidden>Weiter</button></p>`;
        const q = s => el.querySelector(s);
        const weiter = q(".weiter");
        const geschafft = t => {
          const letzte = n + 1 == SUCHEN.length;
          weiter.hidden = letzte;
          if (letzte) q(".su-antwort").hidden = true;
          melde(el, "<b>Genau.</b> " + t, "gut");
          if (letzte) gut?.();
        };
        const stelle = () => {
          const a = SUCHEN[n];
          q(".su-auftrag").innerHTML = `<b>${n + 1} von ${SUCHEN.length}:</b> ${a.t}`;
          q(".su-treffer").innerHTML = "";
          q(".su-feld input").value = "";
          q(".su-antwort").hidden = !a.antwort;
          weiter.hidden = true;
          melde(el, "");
        };
        q(".su-feld").onsubmit = e => {
          e.preventDefault();
          const f = q(".su-feld input").value.trim();
          if (!f) return;
          const r = finde(f);
          const fett = t => markiere(t, r.W);
          q(".su-treffer").innerHTML =
            `<p class="su-zahl">${r.L.length ? `${r.L.length} Treffer` : "Kein Treffer"}${r.L.length > 3 ? ", hier siehst du die ersten drei" : ""}</p>${r.L.slice(
              0,
              3,
            )
              .map(
                s => `<div><b>${fett(s[0])}</b><small>${esc(s[1])}</small><span>${fett(s[2])}</span></div>`,
              )
              .join("")}`;
          const a = SUCHEN[n];
          if (!r.L.length) return melde(el, KEINER, "falsch");
          if (a.antwort) return melde(el, "");
          if (a.gut(f, r)) {
            geschafft(a.ja(r));
          } else {
            melde(el, typeof a.nein == "function" ? a.nein(r) : a.nein, "falsch");
          }
        };
        q(".su-antwort").onsubmit = e => {
          e.preventDefault();
          const w = q(".su-antwort input").value.trim();
          if (!w) return;
          const a = SUCHEN[n];
          if (w == a.antwort) {
            geschafft(a.ja());
          } else {
            melde(el, a.nein, "falsch");
          }
        };
        weiter.onclick = () => {
          n++;
          stelle();
          q(".su-feld input").focus();
        };
        stelle();
      },
    },

    detektiv: {
      titel: "Webseiten-Detektiv",
      tipps: () => {
        const f = e => {
          const F = FAELLE[parseInt(e.querySelector(".dt-fragen b").textContent.slice(5)) - 1];
          const i = [...e.querySelectorAll(".dt-fragen li")].findIndex(
            (l, j) => l.querySelector("[aria-pressed=true]")?.dataset.w != F.soll[j],
          );
          return i < 0
            ? "Die fünf Antworten stimmen. Wenig Gutes gefunden? Dann ist die Seite nicht vertrauenswürdig."
            : HILFE_DT[i];
        };
        return [f, f];
      },
      bau(el, d, gut) {
        let n = 0;
        const fall = () => {
          const f = FAELLE[n];
          const A = Array(FRAGEN_DT.length).fill(null);
          el.innerHTML = `<div class="dt"><div class="dt-seite"><p class="dt-adresse">${f.adresse}</p><div class="dt-text">${f.html}</div><p class="dt-zweite"><button type="button" class="hell">Zweite Quelle suchen</button></p></div><div class="dt-fragen"><p><b>Fall ${n + 1} von ${FAELLE.length}</b></p><ul>${FRAGEN_DT.map((t, i) => `<li data-i="${i}"><span>${t}</span><span role="group"><button type="button" data-w="1">Ja</button><button type="button" data-w="0">Nein</button></span></li>`).join("")}</ul><div class="dt-urteil" hidden><p><b>Dein Urteil:</b></p>${URTEIL.map((u, i) => `<button type="button" data-u="${i}">${u}</button>`).join("")}</div></div></div><p class="satz" role="status">Untersuche die Seite und beantworte die fünf Fragen.</p><p class="knoepfe"><button type="button" class="weiter" hidden>Nächster Fall</button></p>`;
          const q = s => el.querySelector(s);
          let zweite = false;
          q(".dt-zweite button").onclick = () => {
            zweite = true;
            q(".dt-zweite").innerHTML = `<b>Zweite Quelle:</b> ${f.zweite}`;
            dispatchEvent(new Event("resize"));
          };
          el.querySelectorAll(".dt-fragen li").forEach(li =>
            li.querySelectorAll("button").forEach(
              b =>
                (b.onclick = () => {
                  const i = +li.dataset.i;
                  if (i == 4 && !zweite)
                    return melde(el, "Klicke zuerst auf „Zweite Quelle suchen“.", "falsch");
                  A[i] = +b.dataset.w;
                  li.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x == b));
                  li.className = "";
                  if (A.includes(null)) return;
                  const falsch = A.map((a, j) => a != f.soll[j]);
                  el.querySelectorAll(".dt-fragen li").forEach(
                    (l, j) => (l.className = falsch[j] ? "nein" : "ja"),
                  );
                  if (falsch.some(Boolean))
                    return melde(el, "Schau bei den roten Fragen noch einmal genau auf die Seite.", "falsch");
                  // Alles richtig: Die Antworten schrumpfen, damit das Urteil Platz hat
                  q(".dt-fragen").classList.add("fertig");
                  el.querySelectorAll(".dt-fragen li button").forEach(x => (x.disabled = true));
                  q(".dt-urteil").hidden = false;
                  melde(el, "Gut beobachtet. Wie sehr kannst du dieser Seite vertrauen?");
                }),
            ),
          );
          el.querySelectorAll(".dt-urteil button").forEach(
            b =>
              (b.onclick = () => {
                if (+b.dataset.u != f.urteil)
                  return melde(el, "Überleg noch einmal: Was hast du gerade herausgefunden?", "falsch");
                b.setAttribute("aria-pressed", true);
                el.querySelectorAll(".dt-urteil button").forEach(x => (x.disabled = true));
                // Die Begründung steht neben der Seite, an der Stelle der Fragen
                const letzter = n + 1 == FAELLE.length;
                q(".dt-fragen ul").hidden = true;
                q(".dt-urteil").classList.add("fertig");
                q(".dt-fragen").append(q(".satz"), q(".knoepfe"));
                q(".weiter").hidden = letzter;
                melde(el, f.grund, "gut");
                if (letzter) gut?.();
              }),
          );
          q(".weiter").onclick = () => {
            n++;
            fall();
            dispatchEvent(new Event("resize"));
          };
        };
        fall();
      },
    },

    lizenz: {
      titel: "Lizenz-Baukasten",
      tipps: () => {
        const f = e => {
          const an = [...e.querySelectorAll(".cc-wahl [aria-pressed=true]")].map(b => b.dataset.k);
          const soll = LIZENZEN[parseInt(e.querySelector(".li-fall b").textContent) - 1][1];
          const k = soll.find(x => !an.includes(x));
          return k
            ? `Hier brauchst du <b>${k}</b>, das heißt „${CC[k][0]}“.`
            : an.length > soll.length
              ? "Ein Zeichen ist zu viel."
              : "Die Zeichen stimmen. Klicke auf „Prüfen“.";
        };
        return [f, f];
      },
      bau(el, d, gut) {
        let n = 0;
        const zeig = () => {
          const an = new Set();
          el.innerHTML = `<p class="li-fall"><b>${n + 1} von ${LIZENZEN.length}:</b> ${LIZENZEN[n][0]}</p><div class="cc-wahl" role="group" aria-label="Zeichen der Lizenz">${Object.entries(
            CC,
          )
            .map(
              ([k, [t, z]]) =>
                `<button type="button" data-k="${k}" aria-pressed="false"><svg viewBox="0 0 48 48" aria-hidden="true">${z}</svg><b>${k}</b><small>${t}</small></button>`,
            )
            .join(
              "",
            )}</div><p class="cc-name">CC <span>…</span></p><p class="satz" role="status">Welche Zeichen gehören dazu? Klicke sie an.</p><p class="knoepfe"><button type="button" class="ok">Prüfen</button></p>`;
          const name = () => ["BY", "NC", "ND", "SA"].filter(k => an.has(k)).join("-") || "…";
          el.querySelectorAll(".cc-wahl button").forEach(
            b =>
              (b.onclick = () => {
                const k = b.dataset.k;
                if (an.has(k)) {
                  an.delete(k);
                } else {
                  an.add(k);
                }
                b.setAttribute("aria-pressed", an.has(k));
                el.querySelector(".cc-name span").textContent = name();
              }),
          );
          const k = el.querySelector(".ok");
          k.onclick = () => {
            const soll = LIZENZEN[n][1];
            const fehlt = soll.filter(x => !an.has(x)).length;
            const zuviel = [...an].filter(x => !soll.includes(x)).length;
            if (fehlt || zuviel)
              return melde(
                el,
                zuviel
                  ? "Ein Zeichen verbietet zu viel. Lies noch einmal, was erlaubt ist."
                  : "Es fehlt noch ein Zeichen.",
                "falsch",
              );
            el.querySelectorAll(".cc-wahl button").forEach(b => (b.disabled = true));
            if (n + 1 == LIZENZEN.length) {
              k.hidden = true;
              melde(el, `<b>Richtig: CC ${name()}.</b> Du kannst jetzt Lizenzen lesen!`, "gut");
              return gut?.();
            }
            melde(el, `<b>Richtig: CC ${name()}.</b>`, "gut");
            k.textContent = "Weiter";
            k.onclick = () => {
              n++;
              zeig();
              dispatchEvent(new Event("resize"));
            };
          };
        };
        zeig();
      },
    },

    // daten: { mitte: "Thema", aeste: ["Ast", …], karten: [["Karte", Nummer des Asts ab 0], …] }
    mindmap: {
      titel: "Mindmap",
      tipps: d => {
        const f = e => {
          const b =
            e.querySelector(".mm-karten [aria-pressed=true]:not([hidden])") ||
            e.querySelector(".mm-karten button:not([hidden])");
          const k = b && d.karten.find(k => k[0] == b.innerHTML);
          return k ? `„${k[0]}“ gehört zu „${d.aeste[k[1]]}“.` : "Alle Karten hängen richtig.";
        };
        return [f, f];
      },
      bau(el, d, gut) {
        const F = ["#ffe14d", "#8ed6f8", "#b9e38c", "#f7b0c4"];
        const V = mische(d.karten);
        let gewaehlt = null;
        let offen = V.length;
        el.innerHTML = `<div class="mm"><div class="mm-mitte">${d.mitte}</div>${d.aeste.map((a, i) => `<div class="mm-ast a${i}" style="--c:${F[i]}"><button type="button" data-a="${i}">${a}</button><ul></ul></div>`).join("")}<svg class="mm-linien" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 50Q36 40 26 22M50 50Q64 40 74 22M50 50Q36 60 26 78M50 50Q64 60 74 78"/></svg></div><div class="mm-karten">${V.map((k, i) => `<button type="button" data-i="${i}" aria-pressed="false">${k[0]}</button>`).join("")}</div><p class="satz" role="status">Klicke zuerst auf eine Karte und dann auf den passenden Ast.</p>`;
        const K = [...el.querySelectorAll(".mm-karten button")];
        const waehle = b => {
          gewaehlt = b;
          K.forEach(x => x.setAttribute("aria-pressed", x == b));
        };
        K.forEach(b => (b.onclick = () => waehle(b)));
        el.querySelectorAll(".mm-ast > button").forEach(
          b =>
            (b.onclick = () => {
              if (!gewaehlt) return melde(el, "Klicke zuerst unten auf eine Karte.");
              const [t, a] = V[gewaehlt.dataset.i];
              if (a != b.dataset.a)
                return melde(
                  el,
                  `„${t}“ passt nicht zu „${d.aeste[b.dataset.a]}“. Probier einen anderen Ast.`,
                  "falsch",
                );
              b.nextElementSibling.insertAdjacentHTML("beforeend", `<li>${t}</li>`);
              gewaehlt.hidden = true;
              gewaehlt = null;
              offen--;
              if (offen) return melde(el, `Passt! Noch ${offen} ${offen == 1 ? "Karte" : "Karten"}.`, "gut");
              melde(el, `<b>Die Mindmap ist fertig.</b> ${d.fertig || ""}`, "gut");
              gut?.();
            }),
        );
      },
    },

    /* daten: { minuten: 3 } = eine Uhr zum Üben, dazu Pannenkarten
              { minuten: 3, feedback: 1, runden: 3 } = Uhr für alle: Vortrag und Feedback wechseln sich ab, am Ende
              jeder Phase gibt es einen Gong */
    buehne: {
      titel: "Probebühne",
      bau(el, d = {}) {
        const viele = d.runden > 1;
        let minuten = d.minuten || 3;
        // Phasen: [Name, Sekunden]
        const plan = () =>
          viele
            ? Array.from({ length: d.runden }, (_, i) => [
                [`Runde ${i + 1} von ${d.runden}: Vortrag`, minuten * 60],
                [`Runde ${i + 1} von ${d.runden}: Feedback`, d.feedback * 60],
              ]).flat()
            : [["", minuten * 60]];
        let P = plan();
        let n = 0;
        let rest = P[0][1];
        let uhr = null;
        let ton = true;
        let p = -1;
        const PK = mische(PANNEN);
        el.innerHTML = `<div class="bu"><div class="bu-uhr"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="bu-ring" cx="60" cy="60" r="52" pathLength="100"/></svg><output></output></div><div class="bu-rechts">${viele ? '<p class="bu-phase" role="status"></p>' : ""}<div class="bu-zeit" role="group" aria-label="Dauer">${[2, 3, 4].map(m => `<button type="button" data-m="${m}">${m} Minuten</button>`).join("")}</div><p class="knoepfe"><button type="button" class="los">Start</button><button type="button" class="hell neu">Zurück auf Anfang</button></p>${viele ? '<p class="knoepfe"><button type="button" class="hell nach">Nächste Phase</button><button type="button" class="hell ton" aria-pressed="true">Gong an</button></p>' : '<div class="bu-panne" hidden></div><button type="button" class="hell panne">Pannenkarte ziehen</button>'}</div></div>`;
        const q = s => el.querySelector(s);
        const zeig = () => {
          const r = Math.abs(rest);
          q("output").textContent =
            `${rest < 0 ? "+" : ""}${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
          q(".bu-ring").style.strokeDashoffset = 100 - (100 * Math.max(0, rest)) / P[n][1];
          q(".bu-uhr").className =
            "bu-uhr " + (rest <= 0 ? "rot" : rest <= Math.min(30, P[n][1] / 3) ? "gelb" : "");
          if (viele) q(".bu-phase").textContent = P[n][0];
          el.querySelectorAll(".bu-zeit button").forEach(b =>
            b.setAttribute("aria-pressed", b.dataset.m == minuten),
          );
        };
        // Gong aus zwei Tönen, ohne Tondatei
        let klang = null;
        const gong = () => {
          if (!viele || !ton) return;
          try {
            klang = klang || new AudioContext();
            [523, 659].forEach((hz, i) => {
              const o = klang.createOscillator();
              const g = klang.createGain();
              const t = klang.currentTime + i * 0.28;
              o.frequency.value = hz;
              g.gain.setValueAtTime(0.0001, t);
              g.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
              g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
              o.connect(g).connect(klang.destination);
              o.start(t);
              o.stop(t + 1.4);
            });
          } catch (e) {
            // ohne Ton geht es auch
          }
        };
        const halt = () => {
          clearInterval(uhr);
          uhr = null;
          q(".los").textContent = n || rest < P[n][1] ? "Weiter" : "Start";
        };
        const phase = i => {
          n = i;
          rest = P[n][1];
          zeig();
        };
        const tick = () => {
          if (!el.isConnected) return clearInterval(uhr);
          rest--;
          if (viele && rest <= 0) {
            gong();
            if (n + 1 < P.length) return phase(n + 1);
            rest = 0;
            zeig();
            q(".bu-phase").textContent = "Geschafft! Applaus für alle.";
            clearInterval(uhr);
            uhr = null;
            q(".los").hidden = true;
            return;
          }
          zeig();
        };
        q(".los").onclick = () => {
          if (uhr) return halt();
          q(".los").textContent = "Pause";
          uhr = setInterval(tick, 1000);
        };
        const neu = () => {
          P = plan();
          phase(0);
          halt();
          q(".los").hidden = false;
        };
        q(".neu").onclick = neu;
        el.querySelectorAll(".bu-zeit button").forEach(
          b =>
            (b.onclick = () => {
              minuten = +b.dataset.m;
              neu();
            }),
        );
        if (viele) {
          q(".nach").onclick = () => {
            if (n + 1 < P.length) phase(n + 1);
          };
          q(".ton").onclick = () => {
            ton = !ton;
            q(".ton").setAttribute("aria-pressed", ton);
            q(".ton").textContent = ton ? "Gong an" : "Gong aus";
          };
        } else {
          q(".panne").onclick = () => {
            p = (p + 1) % PK.length;
            q(".bu-panne").hidden = false;
            q(".bu-panne").innerHTML =
              `<p><b>Panne:</b> ${PK[p][0]} Was machst du?</p><p class="knoepfe"><button type="button" class="hell">Rat zeigen</button></p>`;
            q(".bu-panne button").onclick = () => {
              q(".bu-panne .knoepfe").outerHTML = `<p>${PK[p][1]}</p>`;
              dispatchEvent(new Event("resize"));
            };
          };
        }
        zeig();
      },
    },
  });

  // Für die Tests
  window.TEST17 = { finde, SUCHEN, FAELLE, LIZENZEN, FRAGEN_PP };
}

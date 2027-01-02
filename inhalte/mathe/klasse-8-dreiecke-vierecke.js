/* Mathematik, Klasse 8 II/III, Lernbereich 1: Dreiecke und Vierecke. Die Nummern 1.1 bis 1.14 sind dieselben wie im Unterricht.

   Jede Kachel ist ein Kapitel mit Schritten, wie in den Modulen für Informatik (siehe js/lernen/stunde.js). Die Arten warm,
   training, entdecken, kino, heftseite, test und zirkel sind wie in Klasse 5, siehe klasse-5-natuerliche-zahlen.js.
   Zeichnungen: GEO.figur in js/mathe/geo.js. Konstruieren auf dem Tablet: js/mathe/brett.js.

   Rahmen: Auf dem Schulfest entsteht eine Bühne. Zu jeder Kachel gehört ein Teil davon, zu sehen in der Übersicht
   (js/mathe/buehne.js). Ab Klasse 8 haben alle ein eigenes Tablet. Konstruiert wird trotzdem auch im Heft, mit Zirkel und
   Geodreieck. Dort ist immer ein Maß zu messen, das die Kontrollzahl ergibt. Ein Millimeter daneben ist in Ordnung.

   lehrer: Seiten im Schulbuch und im Arbeitsheft Mathematik 8 II/III (Westermann), dazu Übungen bei Bettermarks. Die Zeichen in
   Klammern sind Übungscodes: Wer angemeldet ist, tippt sie dort bei „Übungscode“ ein.

   Die Reihenfolge der Kacheln bleibt, wie sie ist: Die Nummer steht in der Adresse, zum Beispiel mathe.html#8-ii-dv8-4 für
   1.4 und mathe.html#8-ii-dv8-1-2 für die zweite Stunde von 1.1. Kacheln ohne Schritte heißen „Kommt bald“.
   Diese Datei wird erst geladen, wenn jemand den Lernbereich öffnet, siehe js/mathe/laden.js. */
{
  const B = "bilder/mathe/buehne/";
  const { figur, ecken, dreiecke, strecke } = GEO;
  const E3 = (o, unten) => ecken(dreiecke(o).D[0], unten);

  // Die Videos der Playlist für Klasse 8 II/III: [Name, Nummer bei YouTube, Länge]
  const V = {
    ungleichung: ["1.1 Seiten-Winkel-Beziehung und Dreiecksungleichung", "qEE-EIEwQos", "7:49"],
    kongruenz: ["1.2 Kongruenz", "8_xRv-5O7Ww", "5:36"],
    stuecke: ["1.3 Bestimmungsstücke", "1UH6UCnR1sU", "5:07"],
    sss: ["1.4 Kongruenzsatz SSS", "uo52W9ft2ew", "4:56"],
    sws: ["1.5 Kongruenzsatz SWS", "EF8msYX3hac", "4:37"],
    wsw: ["1.6 Kongruenzsatz WSW", "r7kbTR4-g48", "3:46"],
    sswg: ["1.7 Kongruenzsatz SSWg", "ZX5mAkrBEU0", "5:39"],
  };

  const LOS = "Jede Aufgabe kommt einmal dran. Nach einem Fehler siehst du gleich, wie es geht.";
  const STERNE =
    "Fünf richtige Antworten füllen die Lampen. Dann bekommst du einen Stern, und die nächste Stufe wartet.";
  const DREI = "Hier genügen drei richtige für einen Stern, weil jede Aufgabe etwas länger dauert.";
  const RATE = "Erst vermuten, dann ausprobieren. Danebenliegen ist erlaubt!";
  const FILM = "Lies zuerst die Fragen. Dann weißt du, worauf du beim Ansehen achten musst.";
  const HEFT = "Tippe an, was in die Lücken gehört. Dann schreib den Eintrag in dein Heft.";
  const NOCHMAL = "Noch einmal erklärt";
  const ZEUG = "Heft, Bleistift, Geodreieck und Zirkel";

  // Kleine Bilder mit Unterschrift nebeneinander. art "neben": Der Text steht rechts neben dem Bild
  const reihe = (L, art = "") =>
    `<div class="mg-kleine ${art}">${L.map(([b, t]) => `<figure>${b}<figcaption>${t}</figcaption></figure>`).join("")}</div>`;
  const klein = (E, o, alt) => figur(E, { breite: 190, hoehe: 128, rand: 22, size: 17, ...o }, alt);
  const winzig = (E, o, alt) => figur(E, { breite: 130, hoehe: 96, rand: 10, ecken: false, ...o }, alt);
  const betont = K => ({
    winkel: Object.fromEntries(K.filter(k => k in GEO.ECKE).map(k => [k, k])),
    betont: Object.fromEntries(K.filter(k => k in GEO.ENDEN).map(k => [k, "gelbdick"])),
    seiten: Object.fromEntries(K.filter(k => k in GEO.ENDEN).map(k => [k, [k, "gelb"]])),
  });
  const farbig = K => ({
    ...betont(K),
    seiten: {},
    winkel: Object.fromEntries(K.filter(k => k in GEO.ECKE).map(k => [k, ""])),
  });
  // Alle Messwerte, die als Kontrollzahl gelten: 5,4 bis 5,6 in Zehnteln
  const cm = (von, bis) =>
    Array.from({ length: Math.round((bis - von) * 10) + 1 }, (_, i) => GEO.de(von + i / 10)).join("~");
  const ganz = (von, bis) => Array.from({ length: bis - von + 1 }, (_, i) => von + i).join("~");

  const SKIZZE = E3({ a: 6, b: 5, c: 7 });
  // Zwei Antworten: Ein Versuch genügt
  const PASST = ja => ({
    w: ["Das passt zusammen.", "Da stimmt etwas nicht."],
    a: ja ? 0 : 1,
    kurz: true,
    versuche: 1,
  });
  const MUSTER = o => BRETT.bildchen({ stuecke: o }); // fertige Konstruktion mit allen Hilfslinien
  const pfeil = (x, y) =>
    `<span class="vek" role="img" aria-label="${GEO.de(x)}, ${GEO.de(y)}"><i>${GEO.de(x)}</i><i>${GEO.de(y)}</i></span>`;

  THEMEN.dv8 = {
    ...THEMEN.dv8,
    rahmen: "Bühne frei!",
    kapitel: [
      /* ================= Dreiecke ================= */
      {
        titel: "1.1 Dreiecksungleichung",
        ohne: true,
        bild: B + "dv-1.svg",
        stunden: [
          {
            titel: "Drei Stangen",
            start:
              "In zwei Wochen ist Schulfest, und auf dem Pausenhof entsteht eine Bühne. Aus Stangen werden Dreiecke, denn ein Dreieck wackelt nicht. Aber passen drei Stangen immer zusammen?",
            material: ZEUG,
            lehrer: {
              buch: "S. 53 und 54",
              heft: "S. 24, Nr. 1 und 2",
              bett: "Konstruierbarkeit überprüfen (96D4)",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: "Dreiecke kennst du schon aus Klasse 7. Was weißt du noch?",
                aus: [
                  ["d8-arten", 0],
                  ["d8-arten", 0],
                  ["d8-arten", 1],
                  ["d8-arten", 2],
                  ["d8-arten", 2],
                ],
              },
              {
                art: "entdecken",
                was: "d8-stangen",
                titel: "Drei Stangen aus dem Anhänger",
                min: 10,
                info: RATE,
              },
              {
                art: "kino",
                titel: "Der kürzeste Weg zur Eisdiele",
                min: 6,
                info: FILM,
                film: V.ungleichung,
                von: 118,
                bis: 180,
                fragen: [
                  [
                    "Was ist immer länger?",
                    ["*der Umweg über die dritte Ecke", "der direkte Weg zwischen zwei Ecken"],
                  ],
                  ["Wie heißt die Regel dazu?", ["a + b = c", "*a + b > c", "a + b < c"]],
                  ["Für welche Seiten gilt sie?", ["nur für die längste", "*für alle drei"]],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 7,
                info: HEFT,
                ueber: "Dreiecksungleichung",
                zeilen: [
                  {
                    kasten: [
                      "In jedem Dreieck sind zwei Seiten zusammen immer [[länger als|genauso lang wie]] die dritte Seite.",
                      "{b:a + b > c} &emsp; {g:a + c > b} &emsp; {p:b + c > a}",
                    ],
                  },
                  {
                    neben: [
                      {
                        bild: figur(
                          SKIZZE,
                          { breite: 300, hoehe: 190, seiten: { a: "a", b: "b", c: "c" } },
                          "Dreieck ABC mit den Seiten a, b und c",
                        ),
                      },
                      {
                        bsp: [
                          "4 cm, 5 cm, 10 cm: 4 + 5 = 9 ist [[kleiner|größer]] als 10. Es gibt [[kein|ein]] Dreieck.",
                          "4 cm, 7 cm, 10 cm: 4 + 7 = 11 ist größer als 10. Das Dreieck gibt es.",
                        ],
                      },
                    ],
                  },
                  {
                    text: "Tipp: Es genügt, die beiden [[kürzeren|längeren]] Seiten mit der längsten zu vergleichen.",
                  },
                ],
              },
              { art: "training", was: "d8-gibts", titel: "Gibt es dieses Dreieck?", min: 15, info: STERNE },
              {
                art: "entdecken",
                was: "kette",
                titel: "Zwölf Streichhölzer",
                min: 8,
                zusatz: "Für Schnelle",
                info: "Nimm echte Streichhölzer oder Zahnstocher, wenn du welche hast.",
                wer: "funk",
                sagt: "Lege Dreiecke aus Streichhölzern. Alle Hölzer müssen am Rand liegen, keines bleibt übrig, und keines wird geknickt.",
                kette: [
                  {
                    f: "Wie viele verschiedene Dreiecke gibt es mit 7 Hölzern?",
                    a: 2,
                    h: "Die längste Seite muss kürzer sein als die beiden anderen zusammen. Hat sie 4 Hölzer, bleiben nur 3 übrig.",
                    x: [[1, "3, 3, 1 ist eines. Findest du noch eines mit einer Seite aus 3 Hölzern?"]],
                    l: "3, 3, 1 und 3, 2, 2",
                  },
                  {
                    f: "Und wie viele mit 8 Hölzern?",
                    a: 1,
                    h: "Die längste Seite darf höchstens 3 Hölzer haben.",
                    x: [[2, "Prüfe noch einmal: 4, 2, 2 und 4, 3, 1 liegen flach."]],
                    l: "Nur 3, 3, 2",
                    dann: ["funk", "Mehr Hölzer, aber <b>weniger</b> Dreiecke. Seltsam, oder?"],
                  },
                  {
                    f: "Wie viele gibt es mit 12 Hölzern?",
                    a: 3,
                    h: "Die längste Seite hat höchstens 5 Hölzer. Schreib alle Möglichkeiten der Reihe nach auf.",
                    l: "5, 5, 2 und 5, 4, 3 und 4, 4, 4",
                  },
                ],
                ende: [
                  "licht",
                  "Drei Stück: ein gleichseitiges, ein gleichschenkliges und eines mit den Seiten 3, 4 und 5. Miss bei dem einmal den größten Winkel!",
                ],
              },
              {
                art: "kino",
                titel: "Zwei Beispiele zum Mitzeichnen",
                min: 3,
                zusatz: NOCHMAL,
                info: "Im Video wird mit dem Zirkel ausprobiert, ob es das Dreieck gibt. Zeichne mit.",
                film: V.ungleichung,
                von: 298,
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Stangen für die Banner",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Nimm immer die beiden kürzeren Längen zusammen und vergleiche mit der längsten.",
                  "Zu b): Wie kurz und wie lang darf die dritte Stange gerade nicht sein?",
                  "Zu c): Zwei Seiten sind gleich lang. Probiere beide Fälle aus.",
                ],
                text: [
                  "<b>a)</b> Bei welchen Längen gibt es ein Dreieck? &ensp; A: 6 cm, 7 cm, 12 cm &ensp; B: 5 cm, 8 cm, 13 cm &ensp; C: 4 cm, 4 cm, 9 cm",
                  "<b>b)</b> Zwei Stangen sind 6 m und 11 m lang. Die dritte muss länger als … m und kürzer als … m sein.",
                  "<b>c)</b> Ein gleichschenkliges Dreieck hat eine 5 cm lange und eine 12 cm lange Seite. Wie groß ist sein Umfang?",
                ],
                kontrolle: { frage: "Zähle deine drei Zahlen aus b) und c) zusammen:", code: "51" },
                loesung:
                  "<p><b>a)</b> Nur A, denn 6 + 7 = 13 ist größer als 12. Bei B ist 5 + 8 = 13 genau gleich, bei C ist 4 + 4 = 8 zu klein.</p><p><b>b)</b> länger als 11 − 6 = 5 m und kürzer als 11 + 6 = 17 m</p><p><b>c)</b> 5 cm kann nicht zweimal vorkommen, denn 5 + 5 = 10 ist kleiner als 12. Also 12 cm + 12 cm + 5 cm = 29 cm.</p>",
              },
            ],
          },
          {
            titel: "Große Seite, großer Winkel",
            start:
              "Je weiter du eine Stehleiter aufklappst, desto weiter stehen ihre Füße auseinander. Dahinter steckt eine Regel, mit der du Seiten vergleichen kannst, ohne sie zu messen.",
            material: ZEUG,
            lehrer: {
              buch: "S. 53 und 54, Nr. 4 bis 7",
              heft: "S. 24, Nr. 1",
              bett: "Eigenschaften von Dreiecken (DE9B), Aussagen über Dreiecke (LXEA)",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["d8-gibts", 0],
                  ["d8-gibts", 0],
                  ["d8-gibts", 1],
                  ["d8-arten", 1],
                  ["d8-arten", 2],
                ],
              },
              { art: "entdecken", was: "d8-leiter", titel: "Die Stehleiter", min: 11, info: RATE },
              {
                art: "kino",
                titel: "Beschriften und vergleichen",
                min: 4,
                info: FILM,
                film: V.ungleichung,
                von: 15,
                bis: 118,
                fragen: [
                  [
                    "In welcher Richtung werden die Ecken A, B und C beschriftet?",
                    ["im Uhrzeigersinn", "*gegen den Uhrzeigersinn"],
                  ],
                  ["Wo liegt die Seite a?", ["*gegenüber von A", "zwischen A und B", "gegenüber von B"]],
                  [
                    "Was liegt der längsten Seite gegenüber?",
                    ["der kleinste Winkel", "*der größte Winkel", "immer ein rechter Winkel"],
                  ],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 9,
                info: HEFT,
                ueber: "Seiten und Winkel im Dreieck",
                zeilen: [
                  {
                    kasten: [
                      "Der größeren Seite liegt immer der [[größere|kleinere]] Winkel gegenüber.",
                      "Das gilt auch umgekehrt: Dem größeren Winkel liegt die [[größere|kleinere]] Seite gegenüber.",
                    ],
                  },
                  {
                    neben: [
                      {
                        bild: figur(
                          E3({ a: 7, b: 5, c: 6 }),
                          {
                            breite: 330,
                            hoehe: 205,
                            seiten: {
                              a: ["a = 7 cm", "blau"],
                              b: ["b = 5 cm", "gruen"],
                              c: ["c = 6 cm", "rot"],
                            },
                            winkel: { α: ["α", "neu"], β: ["β", "gruen"], γ: ["γ", "rot"] },
                            betont: { a: "blau", b: "gruen", c: "rot" },
                          },
                          "Dreieck mit a = 7 cm, b = 5 cm und c = 6 cm",
                        ),
                      },
                      { bsp: ["b < c < a,", "also auch β < [[γ|α]] < [[α|γ]]"] },
                    ],
                  },
                  {
                    bild: reihe(
                      [
                        [
                          winzig(E3({ b: 5, c: 6, α: 65 }), {}, "Dreieck"),
                          "<b>spitzwinklig:</b> alle Winkel unter 90°",
                        ],
                        [
                          winzig(
                            E3({ a: 4, b: 6, γ: 90 }),
                            { winkel: { γ: ["", "recht"] } },
                            "Dreieck mit rechtem Winkel",
                          ),
                          "<b>rechtwinklig:</b> ein Winkel mit 90°",
                        ],
                        [
                          winzig(
                            E3({ b: 4, c: 5, α: 118 }),
                            { winkel: { α: "" } },
                            "Dreieck mit stumpfem Winkel",
                          ),
                          "<b>stumpfwinklig:</b> ein Winkel über 90°",
                        ],
                        [
                          winzig(
                            E3({ a: 6, b: 6, c: 5 }),
                            { gleich: { a: 1, b: 1 }, winkel: { α: "", β: "" } },
                            "Gleichschenkliges Dreieck",
                          ),
                          "<b>gleichschenklig:</b> zwei gleiche Seiten, gleiche Basiswinkel",
                        ],
                        [
                          winzig(
                            E3({ a: 5, b: 5, c: 5 }),
                            { gleich: { a: 1, b: 1, c: 1 }, winkel: { α: "", β: "", γ: "" } },
                            "Gleichseitiges Dreieck",
                          ),
                          "<b>gleichseitig:</b> drei gleiche Seiten, alle Winkel 60°",
                        ],
                      ],
                      "neben",
                    ),
                  },
                ],
              },
              {
                art: "training",
                was: "d8-seitewinkel",
                titel: "Seiten und Winkel vergleichen",
                min: 9,
                info: STERNE,
              },
              {
                art: "training",
                was: "d8-arten",
                titel: "Arten von Dreiecken",
                min: 7,
                info: "Spitzwinklig oder stumpfwinklig, gleichschenklig oder gleichseitig?",
              },
              {
                art: "entdecken",
                was: "kette",
                titel: "Die längste von fünf",
                min: 6,
                zusatz: "Für Schnelle",
                info: "Zwei Dreiecke hängen an einer gemeinsamen Seite. Du kennst nur Winkel, keine einzige Länge.",
                wer: "funk",
                sagt: "Dieses Gestell besteht aus <b>fünf</b> Stangen. Die Zeichnung ist ungenau, aber die Winkel stimmen. Welche Stange ist die längste?",
                kette: [
                  {
                    b: GEO.bild(
                      { breite: 460, hoehe: 250, rand: [34, 26] },
                      f => {
                        const [P, Q, R, T] = [
                          [0, 0],
                          [5.4, -0.5],
                          [6.6, 3.2],
                          [1.3, 3.5],
                        ];
                        f.flaeche([P, Q, T]);
                        f.flaeche([Q, R, T], "gelb");
                        f.winkel(P, Q, T, "65°");
                        f.winkel(Q, T, P, "40°");
                        f.winkel(T, P, Q, "75°");
                        f.winkel(Q, R, T, "50°", "neu");
                        f.winkel(R, T, Q, "70°", "neu");
                        f.winkel(T, Q, R, "60°", "neu");
                        f.vieleck([P, Q, R, T], "ohne");
                        f.strecke(Q, T);
                        const M = GEO.mitte(P, Q, R, T);
                        [
                          [P, "A"],
                          [Q, "B"],
                          [R, "C"],
                          [T, "D"],
                        ].forEach(([X, n]) => f.ecke(X, n, M));
                      },
                      "Viereck ABCD mit der Diagonale BD. Im Dreieck ABD sind die Winkel bei A 65°, bei B 40° und bei D 75°. Im Dreieck BCD sind sie bei B 50°, bei C 70° und bei D 60°.",
                    ),
                    f: "Welche Stange ist im <b>linken</b> Dreieck die längste?",
                    w: ["AB", "BD", "AD"],
                    a: 0,
                    h: "Such den größten Winkel im linken Dreieck. Welche Stange liegt ihm gegenüber?",
                    l: "Der größte Winkel ist 75° bei D. Ihm gegenüber liegt AB.",
                  },
                  {
                    f: "Und im <b>rechten</b> Dreieck?",
                    w: ["BC", "CD", "BD"],
                    a: 2,
                    h: "Hier ist der Winkel mit 70° der größte.",
                    l: "Der Winkel mit 70° liegt bei C. Ihm gegenüber liegt BD.",
                  },
                  {
                    f: "Welche ist die längste von allen <b>fünf</b>?",
                    w: ["AB", "BD", "Das kann man nicht sagen."],
                    a: 0,
                    h: "BD gehört zu beiden Dreiecken. Ist BD länger oder kürzer als AB?",
                    l: "Rechts ist BD die längste. Links ist AB noch länger als BD.",
                  },
                ],
                ende: ["licht", "AB ist länger als BD, und BD ist länger als CD und BC. Ganz ohne Lineal!"],
              },
              {
                art: "kino",
                titel: "Arten von Dreiecken",
                min: 2,
                zusatz: NOCHMAL,
                info: "Alle Namen noch einmal der Reihe nach.",
                film: V.ungleichung,
                von: 180,
                bis: 298,
              },
              {
                art: "blatt",
                wort: "Rechne im Heft",
                titel: "Ohne Messen vergleichen",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Alle drei Winkel sind zusammen 180° groß.",
                  "Zu c): Welcher Winkel liegt der Basis gegenüber, welcher einem Schenkel?",
                ],
                text: [
                  "<b>a)</b> In einem Dreieck ist α = 48° und β = 75°. Berechne γ und ordne die Seiten der Länge nach.",
                  "<b>b)</b> In einem anderen ist a = 6 cm, b = 8 cm und c = 5 cm. Ordne die Winkel der Größe nach.",
                  "<b>c)</b> Ein gleichschenkliges Dreieck hat an der Spitze einen Winkel von 40°. Wie groß ist ein Basiswinkel? Ist die Basis länger oder kürzer als ein Schenkel?",
                ],
                kontrolle: { frage: "Zähle γ aus a) und den Basiswinkel aus c) zusammen:", code: "127" },
                loesung:
                  "<p><b>a)</b> γ = 180° − 48° − 75° = 57°, also a &lt; c &lt; b</p><p><b>b)</b> c &lt; a &lt; b, also γ &lt; α &lt; β</p><p><b>c)</b> (180° − 40°) : 2 = 70°. Der Basis liegt der Winkel mit 40° gegenüber, den Schenkeln liegen 70° gegenüber. Die Basis ist kürzer.</p>",
              },
            ],
          },
        ],
      },
      {
        titel: "1.2 Kongruenz",
        ohne: true,
        bild: B + "dv-2.svg",
        start:
          "Links und rechts der Bühne stehen zwei Boxen. Sie sollen genau gleich sein, sonst klingt es schief. Wie prüfst du, ob zwei Figuren wirklich genau aufeinanderpassen, auch wenn eine gedreht oder umgeklappt ist?",
        material: ZEUG,
        lehrer: { buch: "S. 55", heft: "S. 24, Nr. 3", bett: "Kongruente Figuren (XCJQ, RQ5P, 1DME)" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["d8-seitewinkel", 0],
              ["d8-seitewinkel", 0],
              ["d8-seitewinkel", 1],
              ["d8-gibts", 1],
              ["d8-arten", 2],
            ],
          },
          { art: "entdecken", was: "d8-schablone", titel: "Die Schablone", min: 9, info: RATE },
          {
            art: "kino",
            titel: "Drei Dreiecke im Koordinatensystem",
            min: 7,
            info: FILM,
            film: V.kongruenz,
            fragen: [
              ["Was bedeutet „kongruent“?", ["gleich gefärbt", "*deckungsgleich", "gleich viele Ecken"]],
              [
                "Wie kommt das blaue Dreieck auf das orange?",
                ["*durch eine Achsenspiegelung", "durch eine Parallelverschiebung"],
              ],
              [
                "Was ändert sich bei einer Achsenspiegelung?",
                ["die Länge der Seiten", "die Größe der Winkel", "*der Umlaufsinn von A, B und C"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 7,
            info: HEFT,
            ueber: "Kongruente Figuren",
            zeilen: [
              {
                kasten: [
                  "Figuren, die genau aufeinanderpassen, heißen {b:deckungsgleich} oder {b:kongruent}. Das Zeichen ist ≅.",
                  "Entsprechende Seiten sind dann gleich [[lang|breit]], entsprechende Winkel gleich [[groß|spitz]].",
                  "Beim {g:Verschieben}, {g:Spiegeln} und {g:Drehen} bleibt die Größe gleich. Solche Bewegungen heißen {p:Kongruenzabbildungen}.",
                ],
              },
              {
                bild: GEO.bild(
                  { breite: 560, hoehe: 210, rand: [34, 26] },
                  f => {
                    const E = E3({ a: 5, b: 4, c: 6 });
                    const P = [E.A, E.B, E.C];
                    const Q = P.map(([x, y]) => [14 - x, y]);
                    f.strecke([7, -0.7], [7, 4], "achse");
                    [P, Q].forEach((R, i) => {
                      const M = GEO.mitte(...R);
                      const s = i ? "′" : "";
                      f.vieleck(R, i ? "gelb" : "blau");
                      f.winkel(R[0], R[1], R[2], "α" + s);
                      f.gleich(R[0], R[1], 1);
                      f.gleich(R[1], R[2], 2);
                      f.gleich(R[2], R[0], 3);
                      R.forEach((X, j) => f.ecke(X, "ABC"[j] + s, M));
                    });
                  },
                  "Dreieck ABC und sein Spiegelbild A′B′C′",
                ),
              },
              {
                ohne: true,
                bsp: [
                  "Dreieck ABC ≅ Dreieck A′B′C′, also a = a′, b = b′, c = c′, α = α′, β = β′ und γ = γ′.",
                  "Beim Spiegeln ändert sich der {p:Umlaufsinn}: links stehen A, B und C gegen den Uhrzeigersinn, rechts [[im|gegen den]] Uhrzeigersinn.",
                ],
              },
            ],
          },
          {
            art: "training",
            was: "d8-kongruent",
            titel: "Deckungsgleich oder nicht?",
            min: 15,
            info: STERNE,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Das zerschnittene Quadrat",
            min: 7,
            zusatz: "Für Schnelle",
            info: "Zähle mit System: erst die kleinen Dreiecke, dann die zusammengesetzten.",
            wer: "funk",
            sagt: "Eine quadratische Platte wird an beiden Diagonalen zersägt.",
            kette: [
              {
                b: GEO.bild(
                  { breite: 260, hoehe: 230, rand: 24 },
                  f => {
                    f.vieleck(
                      [
                        [0, 0],
                        [4, 0],
                        [4, 4],
                        [0, 4],
                      ],
                      "gelb",
                    );
                    f.strecke([0, 0], [4, 4]);
                    f.strecke([4, 0], [0, 4]);
                  },
                  "Quadrat mit beiden Diagonalen",
                ),
                f: "Wie viele Dreiecke siehst du in der Zeichnung, kleine und große zusammen?",
                a: 8,
                h: "Vier kleine erkennst du sofort. Je zwei nebeneinander ergeben ein großes.",
                x: [[4, "Das sind die kleinen. Zwei nebeneinander ergeben auch ein Dreieck."]],
                l: "4 kleine und 4 große, zusammen 8",
              },
              {
                f: "Wie viele <b>verschiedene</b> Dreiecke sind das, wenn kongruente nur einmal zählen?",
                a: 2,
                h: "Alle kleinen passen genau aufeinander. Die großen auch?",
                l: "Die vier kleinen sind kongruent, die vier großen auch: 2 verschiedene",
              },
              {
                f: "Alle vier kleinen Teile werden neu zusammengelegt, und es entsteht wieder <b>ein Dreieck</b>. Geht das?",
                w: [
                  "Ja, ein großes rechtwinkliges Dreieck.",
                  "Nein, aus vier kongruenten Dreiecken wird immer ein Viereck.",
                ],
                a: 0,
                h: "Schneide ein Blatt Papier so zu und probiere es aus. Aus zweien machst du erst ein größeres Dreieck.",
                l: "Je zwei kleine ergeben ein großes Dreieck, und zwei große ergeben ein noch größeres.",
              },
            ],
            ende: [
              "licht",
              "Probier es mit Papier aus! Aus denselben vier Teilen kannst du auch ein Rechteck und ein Parallelogramm legen.",
            ],
          },
          {
            art: "blatt",
            wort: "Zeichne ins Heft",
            titel: "Spiegeln und verschieben",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Beim Spiegeln an der y-Achse bleibt y gleich, und x bekommt das andere Vorzeichen.",
              "Zu b): Der obere Wert im Vektor gehört zu x, der untere zu y.",
            ],
            text: [
              "Zeichne ein Koordinatensystem mit x und y von −5 bis 5 und trage das Dreieck ABC mit A(1 | 1), B(5 | 2) und C(2 | 4) ein.",
              "<b>a)</b> Spiegle es an der y-Achse und gib A′, B′ und C′ an.",
              `<b>b)</b> Verschiebe das Dreieck ABC mit dem Vektor ${pfeil(-4, -5)} und gib A″, B″ und C″ an.`,
              "<b>c)</b> Sind alle drei Dreiecke kongruent? Begründe.",
            ],
            kontrolle: { frage: "Zähle alle sechs Koordinaten aus b) zusammen:", code: "-12" },
            loesung:
              "<p><b>a)</b> A′(−1 | 1), B′(−5 | 2), C′(−2 | 4)</p><p><b>b)</b> A″(−3 | −4), B″(1 | −3), C″(−2 | −1)</p><p><b>c)</b> Ja. Spiegeln und Verschieben sind Kongruenzabbildungen, dabei bleiben alle Seiten und Winkel gleich groß.</p>",
          },
        ],
      },
      {
        titel: "1.3 Bestimmungsstücke",
        ohne: true,
        bild: B + "dv-3.svg",
        start:
          "Levi soll in der Werkstatt genau dasselbe Dreieck bauen, das auf der Bühne steht. Du darfst ihm am Funkgerät aber nur drei Maße durchsagen. Welche nimmst du, damit wirklich das richtige herauskommt?",
        material: ZEUG,
        lehrer: { buch: "S. 56", heft: "S. 23 und S. 29, Nr. 1", bett: "Kongruenzsätze erkennen (LMCJ)" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["d8-kongruent", 0],
              ["d8-kongruent", 1],
              ["d8-seitewinkel", 1],
              ["d8-gibts", 0],
              ["d8-arten", 2],
            ],
          },
          { art: "entdecken", was: "d8-funk", titel: "Nur drei Maße", min: 11, info: RATE },
          {
            art: "kino",
            titel: "Reichen zwei Stücke?",
            min: 7,
            info: FILM,
            film: V.stuecke,
            fragen: [
              [
                "Zwei Seiten sind bekannt. Warum gibt es trotzdem viele Dreiecke?",
                ["*C kann überall auf einem Kreis liegen.", "Die Seiten können noch länger werden."],
              ],
              [
                "Eine Seite und ein Winkel sind bekannt. Wo kann C liegen?",
                ["nur an einer Stelle", "*überall auf dem Schenkel des Winkels"],
              ],
              [
                "Warum reichen auch zwei oder drei Winkel nicht?",
                ["*Das Dreieck kann dann beliebig groß sein.", "Winkel kann man nicht genau messen."],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 9,
            info: HEFT,
            ueber: "Kongruenzsätze für Dreiecke",
            zeilen: [
              { text: "Ein Dreieck hat sechs {b:Bestimmungsstücke}: 3 Seiten und 3 [[Winkel|Ecken]]." },
              {
                kasten: [
                  "Zwei Dreiecke sind kongruent, wenn sie in diesen drei Stücken übereinstimmen:",
                  reihe(
                    [
                      [
                        winzig(E3({ a: 5, b: 4.4, c: 5.6 }), farbig(["a", "b", "c"]), "Drei Seiten farbig"),
                        "{b:SSS} in allen drei Seiten",
                      ],
                      [
                        winzig(
                          E3({ a: 5, b: 4.4, c: 5.6 }),
                          farbig(["b", "c", "α"]),
                          "Zwei Seiten und der Winkel dazwischen farbig",
                        ),
                        "{g:SWS} in zwei Seiten und dem Winkel [[dazwischen|gegenüber]]",
                      ],
                      [
                        winzig(
                          E3({ a: 5, b: 4.4, c: 5.6 }),
                          farbig(["c", "α", "β"]),
                          "Eine Seite und zwei Winkel farbig",
                        ),
                        "{p:WSW} in einer Seite und den Winkeln, die [[an ihr|ihr gegenüber]] liegen",
                      ],
                      [
                        winzig(
                          E3({ a: 5.8, b: 3.6, c: 5 }),
                          farbig(["a", "b", "α"]),
                          "Zwei Seiten und der Winkel gegenüber der größeren farbig",
                        ),
                        "{b:SSW<sub>g</sub>} in zwei Seiten und dem Winkel, der der [[größeren|kleineren]] gegenüberliegt",
                      ],
                    ],
                    "neben",
                  ),
                ],
              },
              { text: "Drei Winkel genügen [[nicht|auch]]: Sie legen nur die Form fest, nicht die Größe." },
            ],
          },
          { art: "training", was: "d8-stuecke", titel: "Welcher Satz passt?", min: 13, info: STERNE },
          {
            art: "entdecken",
            was: "kette",
            titel: "Vier Maße zur Probe",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Ein viertes Maß ist praktisch: Damit merkst du, wenn jemand etwas falsch aufgeschrieben hat.",
            wer: "funk",
            sagt: "Auf jedem Zettel stehen <b>vier</b> Maße von einem Dreieck. Beim Abschreiben ist manchmal etwas schiefgegangen. Was passt zusammen?",
            kette: [
              {
                f: "a = 4 cm, b = 5 cm, c = 10 cm, γ = 80°",
                ...PASST(false),
                h: "Schau dir zuerst nur die drei Seiten an.",
                l: "4 + 5 = 9 ist kleiner als 10. Ein solches Dreieck gibt es nicht.",
              },
              {
                f: "a = 6 cm, b = 6 cm, α = 50°, β = 50°",
                ...PASST(true),
                h: "Gleich lange Seiten: Wie groß müssen die Winkel gegenüber sein?",
                l: "a und b sind gleich lang, α und β gleich groß: ein gleichschenkliges Dreieck.",
              },
              {
                f: "c = 8 cm, α = 90°, β = 50°, γ = 50°",
                ...PASST(false),
                h: "Rechne die drei Winkel zusammen.",
                l: "90° + 50° + 50° = 190°. Das sind 10° zu viel.",
              },
              {
                f: "a = 7 cm, b = 5 cm, α = 40°, β = 60°",
                ...PASST(false),
                h: "Welche Seite ist länger? Und welcher der beiden Winkel ist größer?",
                l: "a ist länger als b, also müsste auch α größer sein als β.",
              },
            ],
            ende: [
              "licht",
              "Drei passende Maße legen das Dreieck fest. Mit dem vierten machst du die Probe.",
            ],
          },
          {
            art: "blatt",
            wort: "Entscheide im Heft",
            titel: "Fünf Zettel, ein Code",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Mach zu jedem Zettel eine Skizze und färbe die drei gegebenen Stücke ein.",
              "Bei zwei Seiten und einem Winkel: Liegt der Winkel dazwischen? Wenn nicht: Liegt er der größeren Seite gegenüber?",
            ],
            text: [
              "Auf jedem Zettel stehen drei Maße. Schreibe die passende Ziffer auf: <b>1</b> für SSS, <b>2</b> für SWS, <b>3</b> für WSW, <b>4</b> für SSW<sub>g</sub> und <b>0</b>, wenn die Maße nicht für genau ein Dreieck reichen.",
              "<b>A</b> &ensp; a = 6 cm, c = 5 cm, β = 70°",
              "<b>B</b> &ensp; a = 8 cm, b = 5 cm, α = 65°",
              "<b>C</b> &ensp; α = 50°, β = 60°, γ = 70°",
              "<b>D</b> &ensp; b = 7 cm, α = 45°, γ = 80°",
              "<b>E</b> &ensp; a = 4 cm, b = 6 cm, c = 7 cm",
            ],
            kontrolle: { frage: "Schreibe die fünf Ziffern von A bis E hintereinander:", code: "24031" },
            loesung:
              "<p><b>A</b> SWS, β liegt zwischen a und c: 2. <b>B</b> SSW<sub>g</sub>, α liegt der größeren Seite a gegenüber: 4. <b>C</b> Drei Winkel genügen nicht: 0.</p><p><b>D</b> WSW, α und γ liegen an der Seite b: 3. <b>E</b> SSS, 4 + 6 = 10 ist größer als 7: 1.</p>",
          },
        ],
      },
      {
        titel: "1.4 Kongruenzsatz SSS",
        ohne: true,
        bild: B + "dv-4.svg",
        start:
          "Jetzt kommt das Dach. Drei Balken liegen bereit, und der Plan soll ins Heft. Mit dem Lineal allein klappt das nicht: Zwei Seiten sind schnell gezeichnet, aber die dritte passt nie genau. Ein anderes Werkzeug hilft.",
        material: ZEUG,
        lehrer: { buch: "S. 57", heft: "S. 25, Nr. 1 und 2", bett: "Kongruenzsatz sss (56YD, 1YB7, CWF4)" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["d8-stuecke", 0],
              ["d8-stuecke", 0],
              ["d8-stuecke", 1],
              ["d8-gibts", 0],
              ["d8-seitewinkel", 0],
            ],
          },
          { art: "entdecken", was: "d8-zirkel", titel: "Wo steht der dritte Mast?", min: 9, info: RATE },
          {
            art: "kino",
            titel: "Konstruieren mit drei Seiten",
            min: 6,
            info: FILM,
            film: V.sss,
            fragen: [
              ["Was kommt vor dem Konstruieren?", ["*eine Skizze", "die Kontrolle", "das Messen der Winkel"]],
              [
                "Mit welchem Radius stichst du in A ein, um C zu finden?",
                ["mit der Seite a", "*mit der Seite b", "mit der Seite c"],
              ],
              [
                "Das Dreieck entsteht zweimal, mit verschiedenen Grundseiten. Was kommt heraus?",
                ["*zwei kongruente Dreiecke", "zwei verschieden große Dreiecke"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 10,
            info: "Ergänze die Lücken. Dann konstruiere das Dreieck selbst und schreib die Beschreibung daneben.",
            ueber: "Konstruktion mit SSS",
            zeilen: [
              {
                kasten: [
                  "{b:SSS-Satz:} Sind alle drei Seiten gegeben, gibt es [[genau ein|beliebig viele]] Dreieck. Vorher prüfst du die [[Dreiecksungleichung|Winkelsumme]].",
                  "{g:Planfigur:} Skizze mit allen gegebenen Größen in Farbe. Sie zeigt dir, womit du anfängst.",
                ],
              },
              { text: "<b>Gegeben:</b> a = 5 cm, b = 4 cm, c = 6 cm" },
              {
                neben: [
                  { bild: MUSTER({ c: 6, b: 4, a: 5 }) },
                  {
                    ohne: true,
                    bsp: [
                      `1. Zeichne ${strecke("AB")} mit c = 6 cm.`,
                      "2. Zeichne um A den Kreis mit dem Radius [[b = 4 cm|a = 5 cm]].",
                      "3. Zeichne um B den Kreis mit dem Radius [[a = 5 cm|b = 4 cm]].",
                      "4. Die beiden Kreise schneiden sich in C. Verbinde C mit A und B.",
                    ],
                  },
                ],
              },
              { text: `Statt ${strecke("AB")} schreibt man auch [AB]. So steht es oft in Prüfungen.` },
            ],
          },
          { art: "training", was: "d8-sss", titel: "Auf dem Zeichenbrett", min: 10, info: DREI },
          {
            art: "blatt",
            wort: "Konstruiere im Heft",
            titel: "Mit Zirkel und Lineal",
            min: 5,
            hilfe: ["Fang mit der Seite c an. Um welchen Punkt gehört der Kreis mit dem Radius b?"],
            text: [
              "Konstruiere das Dreieck ABC mit a = 5,5 cm, b = 4,5 cm und c = 7 cm.",
              "Miss danach den Winkel <b>γ</b>.",
            ],
            kontrolle: { frage: "Wie groß ist γ ungefähr?", code: ganz(87, 90) },
            loesung: `${MUSTER({ c: 7, b: 4.5, a: 5.5 })}<p>Gemessen: γ ≈ 88°, α ≈ 52°, β ≈ 40°</p>`,
          },
          {
            art: "training",
            was: "d8-beschreibung",
            titel: "Konstruktion beschreiben",
            min: 8,
            zusatz: "Für Schnelle",
            info: "In welcher Reihenfolge wird konstruiert? " + DREI,
          },
          {
            art: "blatt",
            wort: "Konstruiere im Heft",
            titel: "Ein Dreieck, das rollt",
            zusatz: "Für Schnelle",
            text: [
              "Konstruiere ein gleichseitiges Dreieck mit 5 cm langen Seiten. Stich dann in jeder Ecke ein und zeichne den Bogen von der einen zur anderen Ecke, immer mit dem Radius 5 cm.",
              "Schneide die Figur aus Pappe aus und rolle sie zwischen zwei Linealen. Was fällt dir auf?",
            ],
            loesung: `${GEO.bild(
              { breite: 240, hoehe: 210, rand: 14 },
              f => {
                const E = E3({ a: 5, b: 5, c: 5 });
                f.bogen(E.A, 5, 0, 60, "blau");
                f.bogen(E.B, 5, 120, 180, "blau");
                f.bogen(E.C, 5, 240, 300, "blau");
                f.vieleck([E.A, E.B, E.C], "gelb", "duenn");
              },
              "Gleichseitiges Dreieck mit drei Bögen außen herum",
            )}<p>Die Figur ist in jeder Lage genau 5 cm breit, obwohl sie kein Kreis ist. Man nennt sie ein Gleichdick.</p>`,
          },
          {
            art: "blatt",
            wort: "Konstruiere im Heft",
            titel: "Zwei Dächer",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Mach zuerst eine Skizze und prüfe die Dreiecksungleichung.",
              "Zu b): Ziehe die Basis vom Umfang ab. Wie lang ist dann jeder Schenkel?",
            ],
            text: [
              "<b>a)</b> Konstruiere das Dreieck ABC mit a = 6,5 cm, b = 5 cm und c = 7 cm. Miss γ.",
              "<b>b)</b> Ein gleichschenkliges Dreieck hat die Basis c = 6 cm und den Umfang 16 cm. Konstruiere es und miss γ.",
              "<b>c)</b> Schreibe zu a) die Konstruktionsbeschreibung auf.",
            ],
            kontrolle: { frage: "Wie groß ist γ bei b) ungefähr?", code: ganz(72, 76) },
            loesung: `<p><b>a)</b> γ ≈ 74° <b>b)</b> (16 cm − 6 cm) : 2 = 5 cm für jeden Schenkel, γ ≈ 74°</p><p><b>c)</b> 1. Zeichne ${strecke("AB")} mit c = 7 cm. 2. Zeichne um A den Kreis mit dem Radius b = 5 cm. 3. Zeichne um B den Kreis mit dem Radius a = 6,5 cm. 4. Die Kreise schneiden sich in C. Verbinde C mit A und B.</p>`,
          },
        ],
      },
      {
        titel: "1.5 Kongruenzsatz SWS",
        ohne: true,
        bild: B + "dv-5.svg",
        stunden: [
          {
            titel: "Konstruieren",
            start:
              "Der Kamerakran hat zwei Arme, die immer gleich lang bleiben. Trotzdem kann die Kamera ganz nah am Boden sein oder hoch über der Bühne. Was legt fest, wo sie steht?",
            material: ZEUG,
            lehrer: {
              buch: "S. 58, Nr. 1 und 2",
              heft: "S. 26, Nr. 1 und 2",
              bett: "Kongruenzsatz sws (648F, DPAC)",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["d8-stuecke", 1],
                  ["d8-stuecke", 1],
                  ["d8-stuecke", 0],
                  ["d8-seitewinkel", 1],
                  ["d8-arten", 1],
                ],
              },
              { art: "entdecken", was: "d8-kran", titel: "Der Kamerakran", min: 8, info: RATE },
              {
                art: "kino",
                titel: "Zwei Seiten und der Winkel dazwischen",
                min: 6,
                info: FILM,
                film: V.sws,
                fragen: [
                  [
                    "Wo liegt der gegebene Winkel?",
                    ["*Die beiden Seiten schließen ihn ein.", "Er liegt der größeren Seite gegenüber."],
                  ],
                  [
                    "Was kommt nach der ersten Seite?",
                    ["gleich die zweite Seite", "*zuerst der Winkel, dann die zweite Seite"],
                  ],
                  ["b und c sind gegeben. Welcher Winkel gehört dazu?", ["*α", "β", "γ"]],
                ],
              },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 10,
                info: "Ergänze die Lücken. Dann konstruiere das Dreieck selbst und schreib die Beschreibung daneben.",
                ueber: "Konstruktion mit SWS",
                zeilen: [
                  {
                    kasten: [
                      "{b:SWS-Satz:} Sind zwei Seiten und der Winkel [[dazwischen|gegenüber]] gegeben, gibt es genau ein Dreieck. Man sagt: Die Seiten {g:schließen den Winkel ein}.",
                      "α liegt zwischen b und c, β zwischen [[a und c|a und b]], γ zwischen [[a und b|b und c]].",
                    ],
                  },
                  { text: "<b>Gegeben:</b> b = 4 cm, c = 6 cm, α = 50°" },
                  {
                    neben: [
                      { bild: MUSTER({ c: 6, α: 50, b: 4 }) },
                      {
                        ohne: true,
                        bsp: [
                          `1. Zeichne ${strecke("AB")} mit c = 6 cm.`,
                          "2. Trage in [[A|B]] den Winkel α = 50° an.",
                          "3. Zeichne um A den Kreis mit dem Radius b = 4 cm.",
                          "4. Der Kreis schneidet den freien Schenkel in [[C|B]]. Verbinde C mit B.",
                        ],
                      },
                    ],
                  },
                ],
              },
              { art: "training", was: "d8-sws", titel: "Auf dem Zeichenbrett", min: 11, info: DREI },
              {
                art: "blatt",
                wort: "Konstruiere im Heft",
                titel: "Mit Geodreieck und Zirkel",
                min: 5,
                hilfe: ["γ liegt bei C, zwischen a und b. Fang also mit a oder mit b an."],
                text: [
                  "Konstruiere das Dreieck ABC mit a = 6 cm, b = 4,5 cm und γ = 70°.",
                  "Miss danach die Seite <b>c</b>.",
                ],
                kontrolle: { frage: "Wie lang ist c ungefähr? (in cm)", code: cm(6, 6.3) },
                loesung: `${MUSTER({ a: 6, γ: 70, b: 4.5 })}<p>Gemessen: c ≈ 6,2 cm</p>`,
              },
              {
                art: "training",
                was: "d8-beschreibung",
                titel: "Konstruktion beschreiben",
                min: 8,
                zusatz: "Für Schnelle",
                info: "Bei ★★ kommen auch Winkel vor. " + DREI,
              },
              {
                art: "blatt",
                wort: "Konstruiere im Heft",
                titel: "Zwei Arme und ein Winkel",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "Zu a): Zwischen welchen Seiten liegt α? Mach zuerst eine Skizze.",
                  "Zu b): Gleichschenklig mit der Spitze in B heißt: a und c sind gleich lang.",
                ],
                text: [
                  "<b>a)</b> Konstruiere das Dreieck ABC mit b = 5 cm, c = 6,5 cm und α = 55°. Miss die Seite a.",
                  "<b>b)</b> Konstruiere ein gleichschenkliges Dreieck mit a = c = 5,5 cm und β = 100°. Miss die Basis b.",
                  "<b>c)</b> Wie groß sind bei b) die Winkel α und γ? Rechne und miss nach.",
                ],
                kontrolle: { frage: "Wie lang ist a bei a) ungefähr? (in cm)", code: cm(5.3, 5.7) },
                loesung:
                  "<p><b>a)</b> a ≈ 5,5 cm <b>b)</b> b ≈ 8,4 cm</p><p><b>c)</b> (180° − 100°) : 2 = 40° für α und für γ</p>",
              },
            ],
          },
          {
            titel: "Im Maßstab",
            start:
              "Der Lauf beim Schulfest führt um den See. Hinüber kommt niemand mit dem Maßband, und trotzdem findest du heraus, wie breit er ist. Du brauchst nur zwei Strecken, einen Winkel und dein Heft.",
            material: ZEUG,
            lehrer: {
              buch: "S. 58, Nr. 3, und S. 64",
              heft: "S. 26, Nr. 3, und S. 25, Nr. 3",
              bett: "Sachkontext (JM2C, CWF4)",
            },
            schritte: [
              {
                art: "warm",
                titel: "Fünf schnelle Aufgaben",
                min: 5,
                info: LOS,
                aus: [
                  ["d8-massstab", 0],
                  ["d8-massstab", 0],
                  ["d8-stuecke", 1],
                  ["d8-stuecke", 1],
                  ["d8-seitewinkel", 1],
                ],
              },
              { art: "entdecken", was: "d8-see", titel: "Wie breit ist der See?", min: 12, info: RATE },
              {
                art: "heftseite",
                titel: "Für dein Heft",
                min: 8,
                info: HEFT,
                ueber: "Aufgaben im Maßstab lösen",
                zeilen: [
                  {
                    kasten: [
                      "1. {b:Skizze} mit allen Angaben machen",
                      "2. {g:Maßstab} wählen und die Längen umrechnen. Winkel bleiben [[gleich|kleiner]].",
                      "3. Das Dreieck {p:konstruieren}",
                      "4. Die gesuchte Strecke messen und [[zurückrechnen|halbieren]]",
                    ],
                  },
                  {
                    bsp: [
                      "Maßstab 1 : 1000 heißt: 1 cm in der Zeichnung sind 1000 cm = [[10 m|100 m]] in Wirklichkeit.",
                      "90 m werden zu 9 cm, und aus gemessenen 8,8 cm werden wieder [[88 m|880 m]].",
                    ],
                  },
                ],
              },
              { art: "training", was: "d8-massstab", titel: "Maßstab umrechnen", min: 8, info: STERNE },
              {
                art: "training",
                was: "d8-sws",
                titel: "Zeichnen im Maßstab",
                min: 12,
                info: "Auf der Stufe ★★★ rechnest du zuerst die Längen um. " + DREI,
                stufe: 2,
              },
              {
                art: "blatt",
                wort: "Miss draußen",
                titel: "Vermessung auf dem Pausenhof",
                zusatz: "Für Schnelle",
                text: [
                  "Sucht euch zu zweit zwei Bäume, Pfosten oder Ecken B und C, zwischen denen ihr nicht direkt messen dürft. Stellt euch an eine freie Stelle A.",
                  "Messt mit Schritten oder mit dem Maßband, wie weit es von A bis B und von A bis C ist. Peilt dann über das Geodreieck beide Punkte an und lest den Winkel ab.",
                  "Zeichnet das Dreieck in einem passenden Maßstab und bestimmt die Entfernung von B nach C. Messt zum Schluss doch nach: Wie weit liegt ihr daneben?",
                ],
              },
              {
                art: "blatt",
                wort: "Konstruiere im Heft",
                titel: "Zwei Boote",
                zusatz: "Hausaufgabe",
                hilfe: [
                  "1 : 5000 heißt: 1 cm in der Zeichnung sind 5000 cm, also 50 m.",
                  "Der Winkel liegt bei L zwischen den beiden Strecken. Er bleibt in der Zeichnung 80° groß.",
                ],
                text: [
                  "Vom Leuchtturm L aus sind es 300 m bis zum Boot A und 240 m bis zum Boot B. Die beiden Strecken bilden in L einen Winkel von 80°.",
                  "<b>a)</b> Zeichne im Maßstab 1 : 5000. Wie lang werden die beiden Strecken?",
                  "<b>b)</b> Wie weit sind die Boote voneinander entfernt? Miss und rechne um.",
                ],
                kontrolle: { frage: "Wie viele Meter sind es ungefähr?", code: ganz(342, 358) },
                loesung:
                  "<p><b>a)</b> 300 m = 30 000 cm und 30 000 : 5000 = 6, also 6 cm. 240 m = 24 000 cm und 24 000 : 5000 = 4,8, also 4,8 cm.</p><p><b>b)</b> In der Zeichnung sind es ungefähr 7 cm, in Wirklichkeit also 7 · 50 m = 350 m.</p>",
              },
            ],
          },
        ],
      },
      {
        titel: "1.6 Kongruenzsatz WSW",
        ohne: true,
        bild: B + "dv-6.svg",
        start:
          "Zwei Scheinwerfer, zwei Winkel, ein Treffer: Wo sich die Strahlen schneiden, steht die Drohne. Genau so haben Landvermesser früher die Gipfel der Alpen gefunden, ohne je hinaufzusteigen.",
        material: ZEUG,
        lehrer: { buch: "S. 59", heft: "S. 27, Nr. 1 bis 3", bett: "Kongruenzsatz wsw (RETE, JDCA, B386)" },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["d8-stuecke", 1],
              ["d8-stuecke", 1],
              ["d8-massstab", 0],
              ["d8-arten", 2],
              ["d8-seitewinkel", 1],
            ],
          },
          { art: "entdecken", was: "d8-peilung", titel: "Die Drohne im Nebel", min: 9, info: RATE },
          {
            art: "kino",
            titel: "Eine Seite und zwei Winkel",
            min: 5,
            info: FILM,
            film: V.wsw,
            fragen: [
              [
                "Warum kommen beim Kirchturm am Schluss noch 1,80 m dazu?",
                ["*Gepeilt wird aus Augenhöhe, nicht vom Boden aus.", "Der Turm steht auf einem Hügel."],
              ],
              [
                "Was ist bei WSW gegeben?",
                ["*eine Seite und die beiden Winkel an ihr", "zwei Seiten und ein Winkel"],
              ],
              ["Wo liegt C?", ["in der Mitte über der Seite", "*dort, wo sich die beiden Schenkel treffen"]],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 10,
            info: "Ergänze die Lücken. Dann konstruiere das Dreieck selbst und schreib die Beschreibung daneben.",
            ueber: "Konstruktion mit WSW",
            zeilen: [
              {
                kasten: [
                  "{b:WSW-Satz:} Sind eine Seite und die beiden {g:anliegenden Winkel} gegeben, gibt es [[genau ein|beliebig viele]] Dreieck.",
                  "Liegt ein Winkel nicht an der Seite, berechnest du den dritten: Zusammen sind es [[180°|360°]].",
                ],
              },
              { text: "<b>Gegeben:</b> c = 6 cm, α = 40°, β = 65°" },
              {
                neben: [
                  { bild: MUSTER({ c: 6, α: 40, β: 65 }) },
                  {
                    ohne: true,
                    bsp: [
                      `1. Zeichne ${strecke("AB")} mit c = 6 cm.`,
                      "2. Trage in A den Winkel α = 40° an.",
                      "3. Trage in B den Winkel β = 65° an.",
                      "4. Die freien Schenkel schneiden sich in [[C|A]].",
                    ],
                  },
                ],
              },
            ],
          },
          { art: "training", was: "d8-wsw", titel: "Auf dem Zeichenbrett", min: 11, info: DREI },
          {
            art: "blatt",
            wort: "Konstruiere im Heft",
            titel: "Zwei Winkel antragen",
            min: 5,
            hilfe: ["α und γ liegen an der Seite b. Fang mit b an."],
            text: [
              "Konstruiere das Dreieck ABC mit b = 6,5 cm, α = 50° und γ = 60°.",
              "Miss danach die Seite <b>c</b>.",
            ],
            kontrolle: { frage: "Wie lang ist c ungefähr? (in cm)", code: cm(5.8, 6.2) },
            loesung: `${MUSTER({ b: 6.5, α: 50, γ: 60 })}<p>Gemessen: c ≈ 6 cm</p>`,
          },
          {
            art: "blatt",
            wort: "Miss draußen",
            titel: "Wie hoch ist das Schulhaus?",
            zusatz: "Für Schnelle",
            text: [
              "Stell dich ein Stück vom Schulhaus entfernt auf und peile über die lange Seite des Geodreiecks die Dachkante an. Ein Faden mit einem Radiergummi, am Nullpunkt befestigt, zeigt dir den Winkel zur Senkrechten.",
              "Miss mit Schritten, wie weit du von der Wand weg bist. Zeichne das rechtwinklige Dreieck im Maßstab und lies die Höhe ab. Vergiss deine eigene Augenhöhe nicht!",
            ],
          },
          {
            art: "blatt",
            wort: "Konstruiere im Heft",
            titel: "Der fehlende Winkel",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Welche zwei Winkel liegen an der Seite c? Einen davon musst du berechnen.",
              "Zu b): 1 : 1000 heißt, dass 1 cm für 10 m steht.",
            ],
            text: [
              "<b>a)</b> Gegeben sind c = 7 cm, β = 35° und γ = 80°. Berechne α, konstruiere das Dreieck und miss die Seite a.",
              "<b>b)</b> Ida und Levi stehen 60 m voneinander entfernt am Flussufer. Beide peilen denselben Baum am anderen Ufer an: Ida misst 70°, Levi 50°. Zeichne im Maßstab 1 : 1000. Wie weit ist es von Ida bis zum Baum?",
              "<b>c)</b> Konstruiere das Dreieck mit c = 6 cm, α = 45° und β = 45°. Miss a, b und γ. Was für ein besonderes Dreieck ist das?",
            ],
            kontrolle: { frage: "Wie lang ist a bei a) ungefähr? (in cm)", code: cm(6.3, 6.6) },
            loesung:
              "<p><b>a)</b> α = 180° − 35° − 80° = 65°, a ≈ 6,4 cm</p><p><b>b)</b> In der Zeichnung ist die Seite zwischen Ida und Levi 6 cm lang, von Ida bis zum Baum misst du ungefähr 5,3 cm. Das sind 53 m.</p><p><b>c)</b> a und b sind beide ungefähr 4,2 cm lang, γ = 90°. Es ist gleichschenklig und rechtwinklig.</p>",
          },
        ],
      },
      {
        titel: "1.7 Kongruenzsatz SSW<sub>g</sub>",
        ohne: true,
        bild: B + "dv-7.svg",
        start:
          "Der Mast steht schief, und von seiner Spitze geht ein Seil zum Boden. Mit demselben Seil gibt es manchmal zwei Stellen zum Befestigen, manchmal eine und manchmal gar keine. Woran liegt das?",
        material: ZEUG,
        lehrer: {
          buch: "S. 60 und 61",
          heft: "S. 28, Nr. 1 bis 3",
          bett: "Kongruenzsatz SsW (86L5, E2PG, FPC6)",
        },
        schritte: [
          {
            art: "warm",
            titel: "Fünf schnelle Aufgaben",
            min: 5,
            info: LOS,
            aus: [
              ["d8-stuecke", 1],
              ["d8-stuecke", 1],
              ["d8-seitewinkel", 0],
              ["d8-seitewinkel", 1],
              ["d8-massstab", 1],
            ],
          },
          { art: "entdecken", was: "d8-pendel", titel: "Das Seil am schiefen Mast", min: 9, info: RATE },
          {
            art: "kino",
            titel: "Der vierte Kongruenzsatz",
            min: 6,
            info: FILM,
            film: V.sswg,
            fragen: [
              [
                "Bei a = 5 cm, c = 6 cm und α = 50° gibt es zwei Dreiecke. Warum?",
                ["*α liegt der kleineren Seite gegenüber.", "Der Winkel ist zu groß."],
              ],
              ["Wofür steht das kleine g?", ["für „gleich“", "*für „größer“"]],
              [
                "Gegeben sind a, c und γ. Mit welcher Seite fängst du an?",
                ["*mit a, denn an ihr liegt γ", "mit c, denn sie gehört zu γ"],
              ],
            ],
          },
          {
            art: "heftseite",
            titel: "Für dein Heft",
            min: 9,
            info: "Ergänze die Lücken. Dann konstruiere das Dreieck selbst und schreib die Beschreibung daneben.",
            ueber: "Konstruktion mit SSW<sub>g</sub>",
            zeilen: [
              {
                kasten: [
                  "{b:SSW<sub>g</sub>-Satz:} Sind zwei Seiten und der Winkel gegeben, der der [[größeren|kleineren]] Seite gegenüberliegt, gibt es genau ein Dreieck.",
                  "Liegt er der kleineren Seite gegenüber, kann es [[zwei|drei]], ein oder kein Dreieck geben.",
                ],
              },
              { text: "<b>Gegeben:</b> a = 6 cm, b = 4 cm, α = 65°. &ensp; a ist größer als b, das passt." },
              {
                neben: [
                  { bild: MUSTER({ b: 4, α: 65, a: 6 }) },
                  {
                    ohne: true,
                    bsp: [
                      `1. Zeichne ${strecke("AC")} mit b = 4 cm.`,
                      "2. Trage in A den Winkel α = 65° an.",
                      "3. Zeichne um [[C|A]] den Kreis mit dem Radius a = 6 cm.",
                      "4. Der Kreis schneidet den freien Schenkel in B. Verbinde B mit C.",
                    ],
                  },
                ],
              },
            ],
          },
          { art: "training", was: "d8-sswg", titel: "Auf dem Zeichenbrett", min: 10, info: DREI },
          {
            art: "training",
            was: "d8-stuecke",
            titel: "Ein Dreieck, zwei oder keines?",
            min: 6,
            info: "Auf der Stufe ★★★ entscheidest du, wie viele Dreiecke es gibt.",
            stufe: 2,
          },
          {
            art: "entdecken",
            was: "kette",
            titel: "Nur ein Maß ändern",
            min: 6,
            zusatz: "Für Schnelle",
            info: "Drei Angaben, die nicht eindeutig sind. Mit einer kleinen Änderung werden sie es.",
            wer: "funk",
            sagt: "Gegeben sind a = 5 cm, b = 7 cm und α = 40°. Damit gibt es <b>zwei</b> Dreiecke.",
            kette: [
              {
                f: "Du darfst nur <b>a</b> ändern, nur ganze Zentimeter. Wie lang muss a mindestens sein, damit es sicher nur noch ein Dreieck gibt?",
                a: 7,
                h: "Stich in C ein. Solange a kürzer ist als b, trifft der Kreis den Schenkel zweimal. Was passiert, wenn er genau durch A geht?",
                x: [[8, "Das geht, aber es geht auch schon 1 cm früher."]],
                l: "Ab a = 7 cm gibt es nur noch ein Dreieck. Bei genau 7 cm ist es gleichschenklig.",
              },
              {
                f: "Jetzt bleibt a = 5 cm und α = 40°. Du darfst nur <b>b</b> ändern. Was hilft sicher?",
                w: ["b = 4 cm", "b = 6 cm", "b = 9 cm"],
                a: 0,
                h: "α soll der größeren Seite gegenüberliegen.",
                l: "Mit b = 4 cm ist a die größere Seite.",
              },
              {
                f: "Und wenn a = 5 cm und b = 7 cm bleiben und du statt α einen anderen Winkel nimmst: Welcher passt <b>immer</b>?",
                w: ["nur β", "nur γ", "β und γ"],
                a: 2,
                h: "β liegt der größeren Seite gegenüber. Und wo liegt γ?",
                l: "Mit β ist es SSW<sub>g</sub>, mit γ ist es SWS.",
              },
            ],
            ende: [
              "licht",
              "So prüfst du jede Angabe: Liegt der Winkel dazwischen? Dann SWS. Liegt er der größeren Seite gegenüber? Dann SSW<sub>g</sub>.",
            ],
          },
          {
            art: "blatt",
            wort: "Konstruiere im Heft",
            titel: "Die Leiter am Festzelt",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Zu a): Fang mit b an. Um welchen Punkt zeichnest du den Kreis mit dem Radius a?",
              "Zu b): Der rechte Winkel liegt zwischen Wand und Boden. Die Leiter liegt ihm gegenüber.",
            ],
            text: [
              "<b>a)</b> Konstruiere das Dreieck ABC mit a = 7 cm, b = 5 cm und α = 65°. Miss die Seite c.",
              "<b>b)</b> Eine 6,5 m lange Leiter lehnt an einer senkrechten Wand. Ihr Fuß steht 2,5 m von der Wand entfernt. Zeichne im Maßstab 1 : 100. Wie hoch reicht sie?",
              "<b>c)</b> Warum gibt es mit a = 4,7 cm, b = 5 cm und α = 65° kein eindeutiges Dreieck?",
            ],
            kontrolle: {
              frage: "Wie viele Meter hoch reicht die Leiter bei b) ungefähr?",
              code: cm(5.9, 6.1),
            },
            loesung:
              "<p><b>a)</b> c ≈ 7,4 cm <b>b)</b> Die Leiter reicht 6 m hoch.</p><p><b>c)</b> α liegt der kleineren Seite gegenüber. Der Kreis um C trifft den freien Schenkel zweimal, es gibt zwei Dreiecke.</p>",
          },
        ],
      },
      {
        titel: "1.8 Übungen zu Dreiecken",
        ohne: true,
        bild: B + "dv-8.svg",
        start:
          "Die Bühne steht, jetzt wird alles geprüft: Sitzt jede Schraube, hält jedes Seil? Auch dein Wissen kommt auf den Prüfstand. Was schon sitzt, hakst du ab. Was noch wackelt, übst du nach.",
        material: ZEUG,
        lehrer: {
          buch: "S. 62, 63 und S. 77, Nr. 1 bis 4",
          heft: "S. 29 und 30",
          bett: "Besondere Dreiecke (1PAP, 1725), mehrere Dreiecke (YYEG)",
        },
        schritte: [
          {
            art: "test",
            titel: "Sitzt alles?",
            min: 15,
            info: "Zehn Aufgaben, jede nur einmal. Danach weißt du, was schon sitzt und was du noch üben kannst.",
            themen: [
              ["Dreiecksungleichung", "d8-gibts", 0],
              ["Dritte Seite", "d8-gibts", 1],
              ["Seite und Winkel", "d8-seitewinkel", 1],
              ["Arten von Dreiecken", "d8-arten", 1],
              ["Winkel im gleichschenkligen Dreieck", "d8-arten", 2],
              ["Kongruente Dreiecke", "d8-kongruent", 1],
              ["Kongruenzsätze", "d8-stuecke", 1],
              ["Wie viele Dreiecke?", "d8-stuecke", 2],
              ["Maßstab", "d8-massstab", 1],
              ["Konstruktion", "d8-sws", 0],
            ],
          },
          {
            art: "zirkel",
            titel: "Übungszirkel",
            min: 25,
            info: "Fang mit dem an, was im Test noch nicht geklappt hat. Jede geschaffte Stufe bringt einen Stern.",
            gruppen: [
              ["Rund ums Dreieck", ["d8-gibts", "d8-seitewinkel", "d8-arten"]],
              ["Kongruenz", ["d8-kongruent", "d8-stuecke"]],
              ["Konstruieren", ["d8-sss", "d8-sws", "d8-wsw", "d8-sswg", "d8-beschreibung"]],
              ["Anwenden", ["d8-massstab"]],
            ],
          },
          {
            art: "blatt",
            wort: "Konstruiere im Heft",
            titel: "Alles auf einmal",
            zusatz: "Hausaufgabe",
            hilfe: [
              "Schreib zu jeder Aufgabe zuerst den Kongruenzsatz auf. Er verrät dir, womit du anfängst.",
              "Zu d): Zeichne im Maßstab 1 : 1000, also 1 cm für 10 m.",
            ],
            text: [
              "Nenne jeweils den Kongruenzsatz, konstruiere das Dreieck ABC und miss das gesuchte Stück.",
              "<b>a)</b> a = 5 cm, b = 6 cm, c = 7,5 cm. Gesucht: β",
              "<b>b)</b> a = 6 cm, c = 4,5 cm, β = 80°. Gesucht: b",
              "<b>c)</b> a = 5,5 cm, β = 60°, γ = 45°. Gesucht: c",
              "<b>d)</b> Ein Drachen schwebt am Ende einer 50 m langen Schnur. Die Schnur bildet mit dem Boden einen Winkel von 55°. Wie hoch ist der Drachen?",
            ],
            kontrolle: { frage: "Wie hoch ist der Drachen bei d) ungefähr? (in m)", code: ganz(40, 42) },
            loesung:
              "<p><b>a)</b> SSS, β ≈ 53° <b>b)</b> SWS, b ≈ 6,8 cm <b>c)</b> WSW, c ≈ 4 cm</p><p><b>d)</b> Die Schnur ist 5 cm lang, der Winkel am Boden 55° und der Winkel senkrecht unter dem Drachen 90°. Die Höhe misst etwa 4,1 cm, in Wirklichkeit sind das 41 m.</p>",
          },
        ],
      },

      /* ================= Vierecke ================= */
      {
        titel: "1.9 Allgemeines Viereck",
        ohne: true,
        bild: B + "dv-9.svg",
        lehrer: { std: 1 },
        schritte: [],
      },
      { titel: "1.10 Trapez", ohne: true, bild: B + "dv-10.svg", lehrer: { std: 1 }, schritte: [] },
      {
        titel: "1.11 Gleichschenkliges Trapez",
        ohne: true,
        bild: B + "dv-11.svg",
        lehrer: { std: 1 },
        schritte: [],
      },
      { titel: "1.12 Drachenviereck", ohne: true, bild: B + "dv-12.svg", lehrer: { std: 1 }, schritte: [] },
      { titel: "1.13 Parallelogramm", ohne: true, bild: B + "dv-13.svg", lehrer: { std: 2 }, schritte: [] },
      {
        titel: "1.14 Vermischte Übungen",
        ohne: true,
        bild: B + "dv-14.svg",
        lehrer: { std: 1 },
        schritte: [],
      },
    ],
  };

  ANKERPLATZ.verbinde("8-ii-dv8", THEMEN.dv8.kapitel);
  BUEHNE();
}

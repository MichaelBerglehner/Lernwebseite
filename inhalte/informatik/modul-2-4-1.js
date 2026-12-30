/* Informatik, Modul 2.4.1: Grundlagen des Technischen Zeichnens (Die Murmelbahn). 14 Kacheln für Klasse 8.

   Jede Kachel dauert etwa 45 Minuten und besteht aus Schritten. Ein Schritt ist eine Bildschirmseite (oder mehrere, wenn er mehrere Aufgaben hat).
   Bei art steht, was für ein Schritt es ist, bei min die Zeit in Minuten, bei hilfe stehen die Tipps. zusatz: "Für Schnelle" zählt nicht zur Zeit.
   Alle Arten von Schritten sind in der Anleitung erklärt: README.md in diesem Ordner.

   art "spiel" und "werkzeug": Welche es gibt und welche daten sie brauchen, steht oben in js/werkzeuge/werkzeuge-2-4-1.js und js/zeichnen/raster.js.
   art "blatt": Aufgabe auf dem Zeichenblatt (arbeitsblaetter/IT-2-4-1-….pdf). Die Blätter druckt erzeuger/zeichenblaetter-2-4-1.py aus den TEILEN hier oben.
   Die Bilder werden nicht von Hand gezeichnet: Man beschreibt den Körper, und js/zeichnen/koerper.js berechnet jede Ansicht. */
{
  const M = "bilder/murmelbahn/";
  const FIG = "bilder/figuren/";

  /* ---------- Körper beschreiben ----------
     quader(Breite, Höhe, Tiefe, Schnitt, Schnitt, …). Alle Schnitte gehen von vorne bis hinten durch, Maße in mm:
       stufeR(breite, tief), stufeL(…)      Stufe oben rechts oder oben links
       nut(ab, breite, tief)                Nut oben, ab = Abstand von links. nutU: dasselbe von unten
       loch(ab, unten, breite, hoch)        Durchbruch, ab = Abstand von links, unten = Abstand von unten
       schraegR(breite, tief), schraegL(…)  Abschrägung oben rechts oder oben links
     Für alles andere: ["q", x0, x1, y0, y1, z0, z1] sägt einen Quader heraus (x nach rechts, y nach hinten, z nach oben). */
  const quader = (B, H, T, ...S) => ({ da: [["q", 0, B, 0, T, 0, H]], weg: S.map(s => (typeof s == "function" ? s(B, H, T) : s)) });
  const stufeR = (b, t) => (B, H, T) => ["q", B - b, B, 0, T, H - t, H];
  const stufeL = (b, t) => (B, H, T) => ["q", 0, b, 0, T, H - t, H];
  const nut = (ab, b, t) => (B, H, T) => ["q", ab, ab + b, 0, T, H - t, H];
  const nutU = (ab, b, t) => (B, H, T) => ["q", ab, ab + b, 0, T, 0, t];
  const loch = (ab, u, b, h) => (B, H, T) => ["q", ab, ab + b, 0, T, u, u + h];
  const schraegR = (b, t) => (B, H, T) => ["v", [[B, H], [B, H - t], [B - b, H]], 0, T];
  const schraegL = (b, t) => (B, H, T) => ["v", [[0, H], [0, H - t], [b, H]], 0, T];
  // Bauwerk aus mehreren Klötzen: [x0, x1, y0, y1, z0, z1], …
  const bau = (...Q) => ({ da: Q.map(q => ["q", ...q]) });

  /* Maße an ein Raumbild: x und z sind die Stellen, an denen vorne unten und rechts gemessen wird.
     masse(60, 40, 40, [20, 40], [25]) misst unten 20, 20, 20 und zusammen 60, rechts 25, 15 und zusammen 40, links die Tiefe 40. */
  const kette = (A, f, v) => A.slice(1).map((b, i) => [f(A[i]), f(b), v]);
  const masse = (B, H, T, x = [], z = []) => [
    ...(x.length ? kette([0, ...x, B], a => [a, 0, 0], [0, -9, 0]) : []),
    [[0, 0, 0], [B, 0, 0], [0, x.length ? -21 : -9, 0]],
    ...(z.length ? kette([0, ...z, H], a => [B, 0, a], [8, 0, 0]) : []),
    [[B, 0, 0], [B, 0, H], [z.length ? 20 : 9, 0, 0]],
    [[0, 0, 0], [0, T, 0], [-9, 0, 0]],
  ];
  // Dasselbe für die Vorderansicht oder ein flaches Werkstück
  const masseV = (B, H, x = [], z = []) => [
    ...(x.length ? kette([0, ...x, B], a => [a, 0, 0], [0, 0, -7]) : []),
    [[0, 0, 0], [B, 0, 0], [0, 0, x.length ? -15 : -8]],
    ...(z.length ? kette([0, ...z, H], a => [B, 0, a], [7, 0, 0]) : []),
    [[B, 0, 0], [B, 0, H], [z.length ? 15 : 8, 0, 0]],
  ];

  // Die Teile für das Zeichenbrett. Auch die Zeichenblätter und die Dateien für den 3D-Drucker entstehen daraus.
  const TEILE = {
    zaun: { form: [[0, 0], [100, 0], [100, 30], [0, 30]], strich: Array.from({ length: 9 }, (_, i) => [10 * (i + 1), 0, 10 * (i + 1), 30, "voll"]) },
    wegweiser: { form: [[0, 0], [65, 0], [90, 25], [65, 50], [0, 50]], loch: [[[10, 10], [20, 10], [20, 40], [10, 40]]] },
    saeule: quader(40, 60, 30),
    dach: { da: [["v", [[0, 0], [50, 0], [25, 40]], 0, 60]] },
    startklotz: quader(60, 30, 40),
    weiche: quader(70, 40, 50, stufeR(20, 20), nut(15, 20, 10)),
    bruecke: quader(80, 40, 50, nutU(25, 30, 25)),
    tribuene: quader(60, 45, 40, stufeL(40, 15), stufeL(20, 30)),
    geheimgang: quader(60, 40, 40, nut(20, 20, 15), ["q", 0, 60, 15, 25, 5, 15]),
    tor: quader(60, 40, 40, stufeL(20, 20), schraegR(20, 20)),
    // Beispiel für den Schlüsselanhänger in Kapitel 14
    anhaenger: { da: [["v", [[0, 0], [15, 0], [15, 15], [25, 15], [25, 0], [40, 0], [40, 25], [20, 40], [0, 25]], 0, 5]], weg: [["q", 15, 25, 0, 5, 25, 30]] },
  };
  THEMEN.i241.teile = TEILE;

  // Formen für die Rasterskizzen in mm. umriss macht daraus Linien in Kästchen (5 mm), verschoben um dx und dy.
  const umriss = (P, dx, dy, e = 5) => P.map((p, i) => [p[0] / e + dx, p[1] / e + dy, P[(i + 1) % P.length][0] / e + dx, P[(i + 1) % P.length][1] / e + dy]);
  const SPERRE = [[0, 0], [70, 0], [70, 40], [55, 40], [55, 25], [45, 25], [45, 40], [25, 40], [25, 25], [15, 25], [15, 40], [0, 40]];
  const LADEN = [[[0, 0], [70, 0], [70, 25], [55, 40], [15, 40], [0, 25]], [[25, 10], [45, 10], [45, 25], [25, 25]]];
  const SCHLUESSEL = [[[0, 0], [10, -10], [20, -10], [30, 0], [70, 0], [70, -10], [75, -10], [75, 0], [80, 0], [80, -10], [90, -10], [90, 10], [30, 10], [30, 15], [20, 25], [10, 25], [0, 15]], [[10, 0], [20, 0], [20, 15], [10, 15]]];

  // Halbe Figuren für die Symmetrie, Linien in Kästchen. spiegelX klappt an der senkrechten Linie x = a um, spiegelY an der waagrechten.
  const spiegelX = (L, a) => [...L, ...L.map(([x1, y1, x2, y2]) => [2 * a - x1, y1, 2 * a - x2, y2])];
  const spiegelY = (L, a) => [...L, ...L.map(([x1, y1, x2, y2]) => [x1, 2 * a - y1, x2, 2 * a - y2])];
  const zug = P => P.slice(1).map((p, i) => [...P[i], ...p]);
  const TORBOGEN = zug([[9, 9], [4, 9], [4, 7], [2, 7], [2, 2], [6, 2], [6, 5], [9, 5]]);
  const POKAL = zug([[9, 9], [5, 9], [5, 6], [7, 4], [8, 4], [8, 2], [6, 2], [6, 1], [9, 1]]);
  const FISCH = zug([[15, 5], [12, 8], [8, 8], [5, 6], [3, 8], [4, 5]]);

  // Grundkörper
  const SECHSECK = [0, 60, 120, 180, 240, 300].map(g => [26 + 26 * Math.cos((g * Math.PI) / 180), 23 + 26 * Math.sin((g * Math.PI) / 180)]);
  const GRUND = {
    quader: quader(60, 40, 40),
    dreieck: { da: [["v", [[0, 0], [50, 0], [25, 42]], 0, 60]] },
    sechseck: { da: [["o", SECHSECK, 0, 56]] },
    pyramide: { da: [["s", [[0, 0], [50, 0], [50, 50], [0, 50]], 0, [25, 25, 60]]] },
    pyramide3: { da: [["s", [[0, 0], [56, 0], [28, 48]], 0, [28, 16, 58]]] },
    stumpf: { da: [["k", [[0, 0], [50, 0], [50, 50], [0, 50]], 0, [[13, 13], [37, 13], [37, 37], [13, 37]], 40]] },
  };
  const PROBE = quader(60, 40, 40, nut(20, 20, 15));
  const TREPPE = quader(60, 60, 50, stufeL(20, 40), stufeL(40, 20));
  const SESSEL = quader(60, 50, 50, ["q", 0, 60, 0, 30, 30, 50], ["q", 10, 50, 0, 30, 20, 30]);

  // Würfelbauten in Stunde 7: Zeilen von hinten nach vorne, jede Ziffer ist die Höhe eines Turms. Bilder: wuerfel-1.svg …
  const WUERFEL = [["122", "011"], ["223", "112"], ["333", "123", "112"]];
  THEMEN.i241.wuerfel = WUERFEL;
  const wuerfel = i => {
    const Z = [...WUERFEL[i].join("")].map(Number).filter(Boolean);
    return [String(Z.reduce((a, b) => a + b)), `Turm für Turm: ${Z.join(" + ")} = ${Z.reduce((a, b) => a + b)}`];
  };

  // Entwürfe für den Schlüsselanhänger in Stunde 14
  const rechteck = (x, y, b, h) => [[x, y], [x + b, y], [x + b, y + h], [x, y + h]];
  const A1 = [[0, 0], [60, 0], [60, 25], [45, 40], [20, 40], [20, 30], [0, 30]];
  const NEBEN = { neben: true }; // Maß steht neben den Pfeilen, wenn dazwischen kein Platz ist
  const ANHAENGER = {
    loch: [
      { form: A1, loch: [rechteck(2, 22, 6, 6)], mass: [[0, 22, 2, 22, [0, -8], "2", NEBEN], [2, 28, 8, 28, [0, 8], "6", NEBEN]], gross: 7 },
      { form: A1, loch: [rechteck(6, 21, 2, 2)], mass: [[6, 23, 8, 23, [0, 13], "2", NEBEN]], gross: 7 },
      { form: A1, loch: [rechteck(6, 18, 6, 6)], mass: [[0, 18, 6, 18, [0, -9], "6", NEBEN], [6, 24, 12, 24, [0, 12]]], gross: 7 },
      { form: A1, gross: 6 },
    ],
    alle: [
      { form: A1, loch: [rechteck(6, 18, 6, 6)], mass: [[0, 0, 60, 0, [0, -9]], [60, 0, 60, 40, [9, 0]]], gross: 6 },
      { form: [[0, 0], [75, 0], [75, 25], [60, 40], [25, 40], [25, 30], [0, 30]], loch: [rechteck(8, 14, 8, 8)], mass: [[0, 0, 75, 0, [0, -9]], [75, 0, 75, 40, [9, 0]]], gross: 6 },
      { form: [[0, 0], [60, 0], [60, 20], [40, 40], [0, 40]], loch: [rechteck(6, 26, 8, 8)], mass: [[0, 0, 60, 0, [0, -9]], [60, 0, 60, 40, [9, 0]]], gross: 6 },
      { form: [[0, 0], [50, 0], [50, 25], [40, 40], [32, 40], [32, 28], [18, 28], [18, 40], [10, 40], [0, 25]], loch: [rechteck(21, 10, 8, 8)], mass: [[0, 0, 50, 0, [0, -9]], [50, 0, 50, 40, [9, 0]]], gross: 6 },
    ],
  };

  const WEGWEISER_MASSE = [[0, 0, 90, 0, [0, -16]], [0, 0, 65, 0, [0, -8]], [0, 0, 0, 50, [-9, 0]], [0, 40, 10, 40, [0, 19]], [10, 40, 20, 40, [0, 19]], [20, 10, 20, 40, [9, 0]]];

  // Zahl und Einheit bleiben in einer Zeile zusammen: 60 mm, 70 × 40 × 50. Antworten zum Eintippen (mit ~) bleiben, wie sie sind.
  const fest = w =>
    typeof w == "string" ? (w.includes("~") ? w : w.replace(/(\d) (mm|cm)\b/g, "$1&nbsp;$2").replace(/(\d) × (?=\d)/g, "$1&nbsp;×&nbsp;"))
    : Array.isArray(w) ? w.map(fest)
    : w && typeof w == "object" ? Object.fromEntries(Object.entries(w).map(([k, v]) => [k, fest(v)]))
    : w;

THEMEN.i241.kapitel = fest([
  // ---------- 1: Ein Bild statt tausend Worte ----------
  {
    titel: "Ein Bild statt tausend Worte", bild: "bilder/informatik/i241-1.svg", figur: FIG + "burgi.svg", info: "Skizzieren ohne Lineal",
    arbeitsblatt: "IT-2-4-1-01", blattname: "Zeichenblatt", blatttext: "Druck es aus. Heute brauchst du noch kein Zeichenbrett.", material: "Tablet oder Computer, weicher Bleistift, Zeichenblatt",
    start: "Karl ist ein Murmeltier. Was ihm zum Glück noch fehlt, liegt auf der Hand: eine Murmelbahn! Stundenlang erklärt er Baumeisterin Burgi, wie sie aussehen soll. Burgi nickt, sägt und hämmert. Was am Ende im Garten steht, sieht leider aus wie ein Kleiderschrank.",
    schritte: [
      { art: "lies", titel: "Willkommen im Baubüro", min: 3, bild: M + "buero.svg", alt: "Biberin Burgi mit weißem Helm steht mit einem Plan im Baubüro, Murmeltier Karl erklärt mit großen Gesten", neben: true,
        text: [
          "<b>Burgi</b> ist Biberin und Baumeisterin. Ihr Büro liegt in München auf der Museumsinsel, direkt an der Isar. Dort lebt tatsächlich ein Biber.",
          "Burgi baut alles. Aber sie baut genau das, was auf der <b>Zeichnung</b> steht, und keinen Millimeter mehr. Deshalb braucht sie dich.",
          "Du zeichnest, sie baut. Jede geschaffte Stunde bringt ein neues Stück der <b>Murmelbahn</b>.",
        ],
        hilfe: ["Die Murmelbahn findest du auf der Übersicht dieses Moduls. Dort bekommst du auch einen Code, mit dem du beim nächsten Mal weitermachst."],
      },
      { art: "spiel", titel: "Was hat Karl gemeint?", min: 4, wort: "Rate mit", name: "passend", info: "Karl beschreibt sein Bauwerk mit Worten. Welche Bilder passen dazu?",
        daten: { runden: [
          { t: "Karl sagt: <b>„Unten ein großer Klotz und oben drauf ein kleiner.“</b>", soll: [0, 1, 2],
            bilder: [{ k: bau([0, 60, 0, 40, 0, 25], [20, 40, 10, 30, 25, 45]) }, { k: bau([0, 60, 0, 40, 0, 25], [0, 20, 0, 20, 25, 45]) }, { k: bau([0, 60, 0, 40, 0, 25], [40, 60, 20, 40, 25, 45]) }, { k: bau([0, 40, 0, 40, 0, 25], [40, 60, 0, 20, 0, 20]) }],
            danach: "Drei Bauwerke passen! Wo der kleine Klotz stehen soll, hat Karl nicht gesagt." },
          { t: "Karl sagt: <b>„Ein Klotz mit einem Loch.“</b>", soll: [0, 1, 3],
            bilder: [{ k: quader(60, 40, 40, loch(20, 10, 20, 20)) }, { k: quader(60, 40, 40, ["q", 20, 40, 10, 30, 0, 40]) }, { k: quader(60, 40, 40, nut(20, 20, 20)) }, { k: quader(60, 40, 40, ["q", 0, 60, 10, 30, 10, 30]) }],
            danach: "Wieder drei. Wo das Loch sitzt, wusste nur Karl." },
          { t: "Jetzt hat Karl eine <b>Skizze</b> gemacht. Welches Bauwerk meint er?", soll: [2],
            vor: { k: bau([0, 60, 0, 40, 0, 20], [30, 60, 0, 40, 20, 40]), farbe: "ohne", sichtbar: "skizze", alt: "Skizze von Karl" },
            bilder: [{ k: bau([0, 60, 0, 40, 0, 20], [0, 30, 0, 40, 20, 40]) }, { k: bau([0, 60, 0, 40, 0, 20], [30, 60, 20, 40, 20, 40]) }, { k: bau([0, 60, 0, 40, 0, 20], [30, 60, 0, 40, 20, 40]) }, { k: bau([0, 60, 0, 40, 0, 20], [20, 40, 0, 40, 20, 40]) }],
            danach: "Eine Skizze, ein Treffer. Deshalb beginnt jedes Bauwerk mit einer Skizze." },
        ] },
        hilfe: ["Prüfe jedes Bild einzeln: Stimmt Karls Satz? Achte nur auf das, was er wirklich sagt."],
      },
      { art: "spiel", titel: "Linien ohne Lineal", min: 6, wort: "Probier aus", name: "freihand", info: "Eine Skizze entsteht freihändig, also ohne Lineal. Wie ruhig ist deine Hand?",
        daten: { runden: [[70, 150, 530, 150], [300, 40, 300, 260], [90, 245, 510, 60], [90, 60, 510, 240], "murmel"] },
        hilfe: ["Zieh die Linie zügig in einem Zug. Wer sehr langsam zeichnet, wackelt mehr.", "Beweg den ganzen Arm und nicht nur die Finger."],
      },
      { art: "lies", titel: "So wird die Linie ruhig", min: 3, bild: M + "stift.svg", alt: "Zwei Hände: Der Stift wird für lange Linien weit hinten angefasst, für kurze Striche vorne", neben: true,
        text: [
          "<ul><li>Für <b>lange, dünne</b> Linien fasst du den Stift weit hinten an, für <b>kurze, kräftige</b> Striche vorne.</li><li>Beweg den <b>ganzen Arm</b>, nicht nur das Handgelenk.</li><li>Schau auf den <b>Punkt, zu dem du willst</b>, und nicht auf die Spitze.</li><li>Dreh das <b>Blatt</b>, bis die Richtung bequem ist.</li></ul>",
          "Zeichne immer zuerst ganz dünn. Erst wenn alles passt, ziehst du die Linien kräftig nach.",
        ],
        hilfe: ["Merke dir drei Wörter: Arm, Ziel, dünn. Arm bewegen, aufs Ziel schauen, dünn anfangen."],
      },
      { art: "blatt", blatt: 1, titel: "Aufwärmen", bild: M + "aufwaermen.svg", alt: "Zwei Linien von Punkt zu Punkt, ein Quadrat mit Kreis und ein Quadrat mit vier Hilfspunkten", min: 8, info: "Linien, Quadrate und Murmeln. Radiergummi und Lineal haben heute frei.",
        text: ["Auf deinem Zeichenblatt warten <b>Linien, Quadrate und Murmeln</b>. Verbinde immer zwei Punkte mit einem einzigen Strich.", "Zeichne danach in jedes Quadrat eine Murmel, die alle vier Seiten berührt.", "Vergleiche deine erste und deine letzte Linie. Merkst du einen Unterschied?"],
        hilfe: ["Fahr die Linie zuerst zweimal in der Luft ab. Setz dann erst den Stift auf.", "Murmeln: Markiere die Mitte jeder Seite mit einem Punkt. Durch diese vier Punkte läuft der Kreis."],
      },
      { art: "spiel", titel: "Augenmaß", min: 5, wort: "Schätze", name: "augenmass", info: "Auch ohne Lineal sollen die Größen ungefähr zueinander passen. Das übst du hier.",
        daten: { runden: [
          { art: "mitte", t: "Wo liegt die <b>Mitte</b> der Strecke?" },
          { art: "drittel", dreh: -10, t: "Teile die Strecke in <b>drei gleich lange</b> Teile." },
          { art: "winkel", grad: 90, dreh: 17, t: "Stell den Strahl so ein, dass ein <b>rechter Winkel</b> entsteht." },
          { art: "winkel", grad: 45, t: "Jetzt <b>45°</b>, also genau die Hälfte eines rechten Winkels." },
          { art: "laenge", lang: 260, pfeile: true, t: "Mach die untere Strecke genauso lang wie die obere. Es zählt nur der Strich zwischen den Spitzen.", danach: "Die Pfeilspitzen täuschen das Auge. Deshalb wird am Ende immer nachgemessen." },
        ] },
        hilfe: ["Halte einen Stift an den Bildschirm. So kannst du Längen übertragen, ganz ohne Zahlen."],
      },
      { art: "werkzeug", titel: "Die Startrampe", min: 3, wort: "Schau zu", name: "vormachen", info: "Hier rollt die Murmel später los. So skizzierst du die Rampe in fünf Schritten.",
        daten: { schritte: [
          { t: "Beginne mit der <b>Hülle</b>: ein dünnes Rechteck. Es ist ungefähr eineinhalb Mal so breit wie hoch.", neu: [[0, 0, 60, 0, "skizze"], [60, 0, 60, 40, "skizze"], [60, 40, 0, 40, "skizze"], [0, 40, 0, 0, "skizze"]] },
          { t: "Teile die obere Seite in <b>drei</b> gleich lange Teile und die rechte Seite in <b>vier</b>. Kleine Striche genügen.", neu: [[20, 38, 20, 42, "skizze"], [40, 38, 40, 42, "skizze"], [58, 10, 62, 10, "skizze"], [58, 20, 62, 20, "skizze"], [58, 30, 62, 30, "skizze"]] },
          { t: "Verbinde den ersten Strich oben mit dem untersten Strich rechts. Das ist die <b>Rampe</b>.", neu: [[20, 40, 60, 10, "skizze"]] },
          { t: "Setz oben links noch eine <b>Fahne</b> auf den Startplatz.", neu: [[6, 40, 6, 62, "skizze"], [6, 62, 20, 57, "skizze"], [20, 57, 6, 52, "skizze"]] },
          { t: "Zieh den fertigen Umriss <b>kräftig</b> nach. Die dünnen Linien dürfen stehen bleiben.", neu: [], fertig: true, linien: [[0, 0, 60, 0, "skizzeDick"], [60, 0, 60, 10, "skizzeDick"], [60, 10, 20, 40, "skizzeDick"], [20, 40, 0, 40, "skizzeDick"], [0, 40, 0, 0, "skizzeDick"], [6, 40, 6, 62, "skizzeDick"], [6, 62, 20, 57, "skizzeDick"], [20, 57, 6, 52, "skizzeDick"]] },
        ] },
      },
      { art: "blatt", blatt: 2, titel: "Skizziere die Startrampe", bild: M + "rampe.svg", alt: "Skizze der Startrampe mit Fahne und Murmel", min: 9, info: "Jetzt du, und zwar zweimal. Beim zweiten Mal wird es fast immer besser.",
        text: ["Skizziere die <b>Startrampe</b> auf deinem Blatt. Geh in denselben fünf Schritten vor: Hülle, Teilstriche, Rampe, Fahne, Nachziehen.", "Im ersten Rahmen helfen dir Punkte. Im zweiten Rahmen zeichnest du ganz allein.", "Tauscht danach eure Blätter: Erkennt dein Nachbar die Rampe sofort?"],
        hilfe: ["Blättere eine Seite zurück, dort kannst du dir jeden Schritt noch einmal ansehen.", "Drei gleiche Teile findest du so: Schätze ein Drittel, trag es dreimal ab und verbessere, bis es aufgeht."],
      },
      { art: "aufgaben", titel: "Skizze oder technische Zeichnung?", min: 4,
        aufgaben: [
          ["Burgi hat beim Frühstück eine Idee und will sie schnell festhalten. Was macht sie?", ["*eine Freihandskizze", "eine technische Zeichnung"], "Eine Skizze dauert nur eine Minute, und jeder versteht, was gemeint ist."],
          ["Eine Werkstatt soll das Teil auf den Millimeter genau bauen. Was braucht sie?", ["eine Freihandskizze", "*eine technische Zeichnung"], "Eine technische Zeichnung wird mit Lineal gezeichnet und enthält alle Maße."],
          ["Woran erkennst du eine gute Freihandskizze?", ["Alle Längen stimmen auf den Millimeter.", "*Die Größen passen ungefähr zueinander.", "Alle Linien sind mit dem Lineal gezogen."], "Was in Wirklichkeit doppelt so lang ist, soll auch in der Skizze etwa doppelt so lang sein."],
          ["Du ziehst eine lange Linie ohne Lineal. Wohin schaust du?", ["auf die Spitze des Stifts", "auf deine Hand", "*auf den Punkt, an dem die Linie enden soll"], "Die Hand folgt den Augen. Beim Radfahren schaust du ja auch nicht auf das Vorderrad."],
        ],
      },
      { art: "blatt", blatt: 3, titel: "Deine Traumbahn", bild: M + "traumbahn.svg", alt: "Skizze einer Murmelbahn mit Trichter, Looping, Tunnel, Treppe und Korb", zusatz: "Für Schnelle", info: "Karl nimmt jede Idee. Wirklich jede.",
        text: ["Entwirf im großen Rahmen auf der zweiten Seite <b>deine eigene Murmelbahn</b>. Sie soll mindestens fünf verschiedene Teile haben.", "Schreib zu jedem Teil ein Stichwort, zum Beispiel „Tunnel“ oder „Treppe“."],
        hilfe: ["Beginne oben links mit dem Start und unten rechts mit dem Ziel. Was könnte dazwischen passieren?"],
      },
    ],
  },

  // ---------- 2: Am Zeichenbrett ----------
  {
    titel: "Am Zeichenbrett", bild: "bilder/informatik/i241-2.svg", figur: FIG + "burgi-stift.svg", info: "Zeichengeräte und Linienarten",
    arbeitsblatt: "IT-2-4-1-02", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, ein dünner und ein dicker Stift (zum Beispiel 0,3 und 0,7 mm)",
    start: "Burgi legt dir ein Brett auf den Tisch. „Nicht anknabbern“, sagt sie, „das ist ein Zeichenbrett.“ Damit werden alle Linien gerade. Und du erfährst, warum eine gestrichelte Linie etwas ganz anderes bedeutet als eine durchgezogene.",
    schritte: [
      { art: "spiel", titel: "Was ist was?", min: 6, wort: "Entdecke", name: "entdecke", info: "Leg dein eigenes Brett daneben. Es sieht vielleicht ein bisschen anders aus, funktioniert aber genauso.",
        daten: { bild: M + "brett.svg", breite: 640, hoehe: 400, alt: "Zeichenbrett mit Blatt, Schiene, Geodreieck und zwei Stiften",
          teile: [
            ["Zeichenplatte", "Sie ist ganz eben. An ihrem Rand läuft die Schiene auf und ab.", 30, 318, 100, 60],
            ["Klemmleiste", "Sie hält dein Blatt fest, damit nichts verrutscht.", 60, 26, 360, 34],
            ["Zeichenschiene", "Sie lässt sich nach oben und unten schieben und bleibt dabei immer waagrecht. An ihr ziehst du alle waagrechten Linien.", 26, 262, 428, 36],
            ["Geodreieck", "Stell es mit einer kurzen Seite auf die Schiene. Dann steht die andere kurze Seite genau senkrecht, und die lange Seite hat 45°.", 206, 128, 136, 132],
            ["Dünner Stift", "Für alles, was du vorzeichnest, und für alle schmalen Linien.", 490, 60, 50, 280],
            ["Dicker Stift", "Für sichtbare Kanten. Er kommt erst dran, wenn alles stimmt.", 560, 60, 54, 280],
          ],
          fragen: [["Woran ziehst du eine waagrechte Linie?", 2], ["Was hält das Blatt fest?", 1], ["Was brauchst du für senkrechte und schräge Linien?", 3], ["Womit zeichnest du alles vor?", 4], ["Womit ziehst du sichtbare Kanten nach?", 5]],
          fertig: "Übrigens: Burgis Zähne schärfen sich beim Nagen von selbst. Dein Bleistift kann das leider nicht. Also spitzen!" },
      },
      { art: "auftrag", titel: "Spanne dein Blatt ein", min: 4, info: "Ein schiefes Blatt macht jede Zeichnung schief.",
        liste: ["Öffne die <b>Klemmleiste</b>.", "Schieb das Zeichenblatt bis an den <b>Anschlag</b>, sodass es gerade liegt.", "Schließ die Klemmleiste.", "<b>Probe:</b> Schieb die Schiene an die lange Linie unten auf dem Blatt. Liegt sie genau darauf? Dann kann es losgehen."],
        stopp: "Verrutscht dein Blatt? Hol dir Hilfe, bevor du anfängst.",
        hilfe: ["Jedes Zeichenbrett ist ein bisschen anders gebaut. Frag deinen Nachbarn, wie seine Klemmleiste aufgeht."],
      },
      { art: "lies", titel: "Jede Linie sagt etwas", min: 4, bild: M + "linienarten.svg", alt: "Werkstück mit vier Linienarten: 1 Umriss, 2 Maßlinie, 3 gestrichelte Kante, 4 Linie in der Mitte", neben: true,
        text: [
          `<ol class="w24-linien">${[["voll", "Breite Volllinie", "sichtbare Kanten"], ["duenn", "Schmale Volllinie", "Maßlinien, Hilfslinien"], ["strich", "Strichlinie, schmal", "verdeckte Kanten"], ["punkt", "Strichpunktlinie, schmal", "Symmetrielinien"]].map(([b, n, w]) => `<li><img src="${M}linie-${b}.svg" alt=""><span><b>${n}</b>${w}</span></li>`).join("")}</ol>`,
          "Die Regeln stehen in einer <b>Norm</b>. Deshalb versteht eine Werkstatt in Hamburg deine Zeichnung genauso wie Burgi in München.",
        ],
        hilfe: ["Breit heißt 0,7 mm, schmal ist nur halb so breit. Zwei Stifte genügen also für alles.", "Eselsbrücke: Was du siehst, ist kräftig. Was sich versteckt, ist gestrichelt."],
      },
      { art: "spiel", titel: "Linien lesen", min: 6, wort: "Finde heraus", name: "linien",
        daten: {
          bilder: [
            { flach: { form: [[0, 0], [80, 0], [80, 50], [55, 50], [55, 30], [25, 30], [25, 50], [0, 50]], strich: [[40, -6, 40, 56, "punkt"]], mass: [[0, 0, 80, 0, [0, -15]], [80, 0, 80, 50, [12, 0]]] } },
            { tafel: quader(60, 40, 30, nut(20, 20, 15)) },
          ],
          fragen: [
            { bild: 0, l: [0, 0, 0, 50], soll: "voll", danach: "Das ist eine <b>sichtbare Kante</b>." },
            { bild: 0, l: [40, -6, 40, 56], soll: "punkt", danach: "Das ist die <b>Symmetrielinie</b>. Links und rechts davon ist alles gleich." },
            { bild: 0, l: [0, -15, 80, -15], soll: "duenn", danach: "Das ist eine <b>Maßlinie</b>. Sie gehört nicht zum Werkstück." },
            { bild: 0, l: [25, 30, 55, 30], soll: "voll", danach: "Auch der Boden der Nut ist eine <b>sichtbare Kante</b>." },
            { bild: 1, l: [10, 35, 40, 35], soll: "strich", danach: "Von links verschwindet der Boden der Nut im Holz: eine <b>verdeckte Kante</b>." },
            { bild: 1, l: [0, 0, 48, -48], soll: "duenn", danach: "Das ist eine <b>Hilfslinie</b>. Wofür sie gut ist, erfährst du in Stunde 11." },
            { bild: 1, l: [-50, -40, -50, -10], soll: "voll", danach: "Von oben siehst du die Kante der Nut, also <b>breit</b>." },
          ] },
        hilfe: ["Vergleiche zuerst die Breite: Ist die Linie so kräftig wie der Umriss oder dünner?"],
      },
      { art: "blatt", blatt: 1, titel: "Linien üben", bild: M + "linien-ueben.svg", alt: "Vier Übungsfelder: waagrecht, senkrecht, schräg und gestrichelt. Die erste Linie ist jeweils vorgegeben", min: 8, info: "Fünf Felder, fünf Übungen. Zieh jede Linie an der Schiene oder am Geodreieck.",
        text: ["Auf dem Blatt ist in jedem Feld eine Linie vorgegeben. Zeichne <b>fünf weitere im Abstand von 5 mm</b>.", "<ul><li><b>Waagrecht:</b> Schieb die Schiene weiter.</li><li><b>Senkrecht:</b> Das Geodreieck steht mit einer kurzen Seite auf der Schiene.</li><li><b>Schräg:</b> Nimm die lange Seite des Geodreiecks.</li></ul>"],
        hilfe: ["Drück das Geodreieck mit der einen Hand fest auf die Schiene und schieb es dann nur seitlich weiter.", "Strichlinie: 4 mm Strich, 1 mm Lücke. Nach ein paar Strichen musst du nicht mehr messen."],
      },
      { art: "blatt", blatt: 2, titel: "Ein Zaun für die Murmelbahn", bild: M + "zaun-anfang.svg", alt: "Dünn vorgezeichneter Zaun, 100 mm breit. Alle 10 mm ist ein kleiner Strich", min: 8, info: "Damit keine Murmel in die Isar fällt.",
        text: ["Zeichne den Zaun in Originalgröße: <b>100 mm breit und 30 mm hoch</b>. Alle <b>10 mm</b> steht ein Pfosten.", "Zeichne zuerst alles dünn. Prüfe die Abstände. Zieh dann alle Linien breit nach.", "Beginne beim Punkt, der auf dem Blatt markiert ist."],
        loesung: `<img class="w24-loesung" src="${M}zaun.svg" alt="Zaun, 100 mm breit, 30 mm hoch, mit neun Pfosten in der Mitte">`,
        hilfe: ["Trag auf der unteren Linie alle 10 mm einen kleinen Strich ab. Miss immer vom Anfang aus, dann werden die Fehler nicht größer.", "Für die Pfosten bleibt die Schiene unten liegen. Du schiebst nur das Geodreieck weiter."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { flach: TEILE.zaun, a: [0, 0], b: [100, 30], danach: "Der Zaun steht." } },
      { art: "aufgaben", titel: "Zeichnen wie die Profis", min: 5,
        aufgaben: [
          ["In welcher Reihenfolge entsteht eine saubere Zeichnung?", ["sofort alles kräftig zeichnen", "*dünn vorzeichnen, prüfen, breit nachziehen", "breit vorzeichnen, dünn nachziehen"], "Dünne Linien kannst du leicht verbessern. Kräftige Linien hinterlassen beim Radieren Spuren."],
          ["Du siehst in einer Zeichnung eine Strichlinie. Was bedeutet sie?", ["Hier soll man schneiden.", "*Hier liegt eine Kante, die man von vorne nicht sieht.", "Hier ist das Werkstück kaputt."], "Verdeckte Kanten sind schmale Strichlinien."],
          ["Womit zeichnest du eine Symmetrielinie?", ["*mit dem dünnen Stift: Strich, Punkt, Strich", "mit dem dicken Stift: Strich, Strich, Strich", "mit dem dicken Stift, durchgezogen"], "Die Strichpunktlinie ist schmal."],
          ["Wozu gibt es eine Norm für Linien?", ["Damit Zeichnungen schöner aussehen.", "*Damit jede Werkstatt die Zeichnung gleich versteht.", "Damit man mehr Stifte kaufen muss."], "Ohne gemeinsame Regeln müsste man zu jeder Zeichnung eine Erklärung schreiben."],
          ["Eine breite Volllinie ist 0,7 mm breit. Wie breit ist eine schmale Linie auf derselben Zeichnung?", ["1,4 mm", "0,07 mm", "*0,35 mm"], "Schmal bedeutet halb so breit. Ein Stift mit 0,3 mm passt gut dafür."],
        ],
      },
      { art: "blatt", blatt: 3, titel: "Bayerische Rauten", bild: M + "rauten.svg", alt: "Muster aus blauen und weißen Rauten", zusatz: "Für Schnelle", info: "Nur mit Schiene und Geodreieck.",
        text: ["Fülle den Rahmen auf der zweiten Seite mit einem <b>Rautenmuster</b>. Alle Linien verlaufen im Winkel von 45°, einmal nach rechts und einmal nach links.", "Male danach jede zweite Raute blau aus."],
        hilfe: ["Die kleinen Striche am Rand zeigen dir, wo jede Linie beginnt.", "Dreh das Geodreieck auf der Schiene um, dann zeigt die lange Seite in die andere Richtung."],
      },
    ],
  },

  // ---------- 3: Flach, aber genau ----------
  {
    titel: "Flach, aber genau", bild: "bilder/informatik/i241-3.svg", figur: FIG + "karl-karte.svg", info: "Werkstücke nach Maß zeichnen",
    arbeitsblatt: "IT-2-4-1-03", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Auf der Baustelle verläuft sich alles: die Murmeln, die Ameisen und gestern sogar der Postbote. Es fehlt ein Wegweiser. Burgi legt ein dünnes Brett auf die Werkbank und schaut dich an. „Zeichnung?“, fragt sie.",
    schritte: [
      { art: "lies", titel: "Flache Werkstücke", min: 3, bild: M + "flach.svg", alt: "Links ein dünnes Brett als Raumbild, rechts dasselbe Brett von vorne mit der Angabe t = 5", neben: true,
        text: [
          "Ein flaches Werkstück ist dünn wie ein Brett. Von vorne siehst du schon alles, deshalb genügt <b>eine Ansicht</b>.",
          "Die Dicke schreibt man dazu: <b>t = 5</b>. Der Buchstabe kommt vom englischen Wort <i>thickness</i>.",
          "Alle Maße sind <b>Millimeter</b>. Die Einheit lässt man weg. 90 bedeutet also 90 mm oder 9 cm.",
        ],
        hilfe: ["Ein Pfeil zeigt, von wo bis wo gemessen wird. Die Zahl darüber ist die Länge in Millimetern."],
      },
      { art: "aufgaben", titel: "Lies die Zeichnung", min: 6, info: "Alles, was du brauchst, steht in der Zeichnung.",
        aufgaben: [
          [`<img class="fragebild" src="${M}wegweiser.svg" alt="Wegweiser mit allen Maßen">Wie breit ist der Wegweiser insgesamt?`, "90~90 mm~9 cm", "Das größte Maß ganz unten zählt: 90 mm."],
          [`<img class="fragebild" src="${M}wegweiser.svg" alt="Wegweiser mit allen Maßen">Wie hoch ist er?`, "50~50 mm~5 cm", "Die Höhe steht links: 50 mm."],
          [`<img class="fragebild" src="${M}wegweiser.svg" alt="Wegweiser mit allen Maßen">Wie dick ist das Brett?`, "5~5 mm~0,5 cm", "t = 5 bedeutet: 5 mm dick."],
          [`<img class="fragebild" src="${M}wegweiser.svg" alt="Wegweiser mit allen Maßen">Wie hoch ist der Durchbruch für den Pfosten?`, "30~30 mm~3 cm", "Das Maß rechts neben dem Durchbruch gilt: 30 mm."],
          [`<img class="fragebild" src="${M}wegweiser.svg" alt="Wegweiser mit allen Maßen">Wie breit ist nur die Spitze, also der schräge Teil?`, "25~25 mm~2,5 cm", "90 mm insgesamt, 65 mm davon sind gerade: 90 − 65 = 25."],
        ],
      },
      { art: "werkzeug", titel: "So entsteht der Wegweiser", min: 4, wort: "Schau zu", name: "vormachen", info: "Schau dir zuerst alle Schritte an. Danach stellst du das Tablet neben dein Zeichenbrett.",
        daten: { bild: { flach: { ...TEILE.wegweiser } }, schritte: [
          { t: "Zeichne vom Startpunkt S aus <b>dünn</b> das Rechteck, in das der Wegweiser passt: <b>90 mm</b> breit und <b>50 mm</b> hoch.", neu: [[0, 0, 90, 0, "hilf"], [90, 0, 90, 50, "hilf"], [90, 50, 0, 50, "hilf"], [0, 50, 0, 0, "hilf"]], masse: [[0, 0, 90, 0, [0, -9], "90 mm"], [0, 0, 0, 50, [-8, 0], "50 mm"]], start: [0, 0] },
          { t: "Miss oben und unten <b>65 mm</b> von links ab. Markiere rechts die <b>Mitte</b>, also 25 mm.", neu: [[65, -2, 65, 2, "hilf"], [65, 48, 65, 52, "hilf"], [88, 25, 92, 25, "hilf"]], masse: [[0, 50, 65, 50, [0, 9], "65 mm"], [90, 0, 90, 25, [8, 0], "25 mm"]] },
          { t: "Verbinde die drei Marken. Das ist die <b>Spitze</b>.", neu: [[65, 0, 90, 25, "hilf"], [90, 25, 65, 50, "hilf"]] },
          { t: "Zeichne den <b>Durchbruch</b>: 10 mm vom linken Rand und 10 mm von unten, 10 mm breit und 30 mm hoch.", neu: [[10, 10, 20, 10, "hilf"], [20, 10, 20, 40, "hilf"], [20, 40, 10, 40, "hilf"], [10, 40, 10, 10, "hilf"]], masse: [[20, 10, 20, 40, [8, 0], "30 mm"]] },
          { t: "Prüfe alle Maße. Zieh dann die <b>sichtbaren Kanten</b> breit nach. Die dünnen Hilfslinien dürfen bleiben.", neu: [], fertig: true, linien: [[0, 0, 65, 0], [65, 0, 90, 25], [90, 25, 65, 50], [65, 50, 0, 50], [0, 50, 0, 0], [10, 10, 20, 10], [20, 10, 20, 40], [20, 40, 10, 40], [10, 40, 10, 10]] },
        ] },
      },
      { art: "blatt", blatt: 1, titel: "Zeichne den Wegweiser", bild: M + "wegweiser.svg", alt: "Wegweiser mit allen Maßen", min: 15, wort: "Am Zeichenbrett", zeichen: "brett", info: "Originalgröße heißt: 10 mm in Wirklichkeit sind 10 mm auf dem Papier.",
        text: ["Zeichne den <b>Wegweiser</b> auf dein Blatt. Alle Maße stehen oben auf dem Blatt.", "<ol><li>Rechteck dünn vorzeichnen, 90 mm × 50 mm</li><li>Marken bei 65 mm und in der Mitte</li><li>Spitze verbinden</li><li>Durchbruch einzeichnen</li><li>prüfen und breit nachziehen</li></ol>"],
        hilfe: ["Waagrechte Linien ziehst du an der Schiene, senkrechte am Geodreieck, das auf der Schiene steht.", "Für die Spitze legst du das Geodreieck frei an: genau an die beiden Marken.", "Blättere eine Seite zurück, dann siehst du jeden Schritt noch einmal."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { flach: TEILE.wegweiser, a: [0, 0], b: [90, 25], danach: "Der Postbote findet wieder heim.", fallen: [[102.96, "B ist die Spitze in der Mitte und nicht die Ecke deines Rechtecks."]] } },
      { art: "spiel", titel: "Rasterskizze", min: 9, wort: "Zeichne", name: "raster", info: "Auf Karopapier geht es noch schneller, denn da misst das Papier für dich. Ein Kästchen ist 5 mm breit.",
        daten: { runden: [
          { t: "Zeichne die <b>Murmelsperre</b> auf das Karopapier. Rechne zuerst um: Wie viele Kästchen sind 70 mm?", feld: [18, 11], start: [2, 1],
            vor: { flach: { form: SPERRE, mass: [[0, 0, 70, 0, [0, -9]], [0, 0, 0, 40, [-8, 0]], [0, 40, 15, 40, [0, 7]], [15, 40, 25, 40, [0, 7]], [25, 40, 45, 40, [0, 7]], [70, 25, 70, 40, [8, 0]]], gross: 4.6 } },
            soll: umriss(SPERRE, 2, 1), danach: "70 mm sind 14 Kästchen." },
          { t: "Und jetzt der <b>Fensterladen</b> für Burgis Burg. Vergiss den Durchbruch nicht.", feld: [18, 11], start: [2, 1],
            vor: { flach: { form: LADEN[0], loch: [LADEN[1]], mass: [[0, 0, 70, 0, [0, -9]], [0, 0, 0, 40, [-14, 0]], [0, 0, 0, 25, [-6, 0]], [0, 40, 15, 40, [0, 7]], [25, 10, 45, 10, [0, -5]], [45, 10, 45, 25, [8, 0]]], gross: 4.6 } },
            soll: [...umriss(LADEN[0], 2, 1), ...umriss(LADEN[1], 2, 1)], danach: "Schräge Linien gehen auch: einfach von Punkt zu Punkt." },
        ] },
        hilfe: ["Teile jedes Maß durch 5, dann hast du die Zahl der Kästchen.", "Beginne am roten Punkt links unten und geh einmal außen herum."],
      },
      { art: "aufgaben", titel: "Millimeter genau", min: 4,
        aufgaben: [
          ["Ein Brett ist 3,5 cm breit. Welche Zahl schreibst du in die technische Zeichnung?", "35", "Technische Zeichnungen haben Maße in Millimetern: 3,5 cm = 35 mm. Die Einheit lässt du weg."],
          ["In der Zeichnung steht 120. Wie viele Zentimeter sind das?", "12~12 cm", "120 mm : 10 = 12 cm"],
          ["Warum genügt beim Wegweiser eine einzige Ansicht?", ["*Er ist überall gleich dick.", "Er steht draußen.", "Er hat eine Spitze."], "Die Dicke t = 5 ist überall gleich. Mehr muss die Werkstatt nicht wissen."],
          ["Du hast dich bei einem Maß um 2 mm vertan und schon breit nachgezogen. Was lernst du daraus?", ["Millimeter sind nicht so wichtig.", "*Erst prüfen, dann nachziehen.", "Breite Linien braucht man nicht."], "Solange alles dünn ist, kostet ein Fehler nur zwei Sekunden."],
        ],
      },
      { art: "spiel", titel: "Der Schlüssel", zusatz: "Für Schnelle", wort: "Zeichne", name: "raster", info: "Merk dir diese Form. In Stunde 14 brauchst du einen passenden Anhänger dazu.",
        daten: { runden: [
          { t: "Zeichne den <b>Schlüssel zum Zieltor</b>. Ein Kästchen ist 5 mm breit.", feld: [20, 11], start: [1, 4],
            vor: { flach: { form: SCHLUESSEL[0], loch: [SCHLUESSEL[1]], mass: [[0, 0, 90, 0, [0, -24]], [0, 15, 10, 15, [0, 17]], [20, 25, 30, 25, [0, 7]], [30, 15, 90, 15, [0, 17]]], gross: 5 } },
            soll: [...umriss(SCHLUESSEL[0], 1, 4), ...umriss(SCHLUESSEL[1], 1, 4)], danach: "Damit geht später das Tor auf." },
        ] },
      },
    ],
  },

  // ---------- 4: Stufe, Nut, Durchbruch, Abschrägung ----------
  {
    titel: "Stufe, Nut, Durchbruch, Abschrägung", bild: "bilder/informatik/i241-4.svg", figur: FIG + "susi.svg", info: "Vier Veränderungen am Quader",
    material: "Tablet oder Computer. Das Zeichenbrett hat heute frei.",
    start: "Sprechstunde im Baubüro, und das Wartezimmer ist voll. Karl will Treppen für seine Murmeln. Specht Toni besteht auf einem Loch. Die Murmel selbst braucht eine Rinne, sonst fällt sie herunter. Und Schnecke Susi sagt nur: „Keine Stufen. Bitte. Nie wieder Stufen.“",
    schritte: [
      { art: "spiel", titel: "Vier Wünsche, vier Schnitte", min: 9, wort: "Dreh und schau", name: "drehteller", info: "Jedes Teil war einmal ein Quader. Dann kam Burgi. Zieh am Teil, um es zu drehen.",
        daten: {
          frage: "Welche Veränderung ist das?",
          teile: [
            { name: "Stufe", k: quader(60, 40, 40, stufeR(25, 20)), t: "Eine Ecke fehlt, wie bei einer Treppe. Zur Seite hin ist die Stufe offen." },
            { name: "Nut", k: quader(60, 40, 40, nut(20, 20, 15)), t: "Ein Graben im Holz. Auf beiden Seiten daneben steht noch Holz. Hier rollt die Murmel." },
            { name: "Durchbruch", k: quader(60, 40, 40, loch(20, 10, 20, 20)), t: "Ein Loch, das ganz durchgeht. Rundherum ist Holz. Ist es rund, sagt man auch Bohrung." },
            { name: "Abschrägung", k: quader(60, 40, 40, schraegR(30, 25)), t: "Eine Kante ist schräg abgeschnitten. Susi nennt das Rampe und ist sehr zufrieden." },
          ],
          quiz: [
            { k: quader(60, 40, 40, stufeL(15, 25)), soll: 0, danach: "Eine Stufe darf auch links sein." },
            { k: quader(60, 40, 40, ["q", 0, 60, 13, 27, 27, 40]), soll: 1, danach: "Diese Nut läuft von links nach rechts." },
            { k: quader(60, 40, 40, ["q", 0, 60, 12, 28, 12, 28]), soll: 2, danach: "Das Loch geht hier von der linken zur rechten Seite." },
            { k: quader(60, 40, 40, ["l", [[0, 40], [0, 20], [20, 40]], 0, 60]), soll: 3, danach: "Hier ist die vordere Kante schräg." },
            { k: quader(60, 40, 40, nutU(20, 20, 18)), soll: 1, danach: "Auch von unten heißt der Graben Nut." },
            { k: quader(60, 40, 40, ["q", 20, 40, 10, 30, 0, 40]), soll: 2, danach: "Dieses Loch geht von oben nach unten durch." },
          ] },
        hilfe: ["Schau dir alle vier Teile an. Dreh jedes einmal ganz herum, dann beginnt der Test."],
      },
      { art: "luecke", titel: "Sag es wie die Profis", min: 4, info: "Mit diesen vier Wörtern kannst du fast jedes Werkstück beschreiben.",
        text: "Eine [[Stufe]] ist zur Seite hin offen, wie bei einer Treppe. Ein Graben mit Holz auf beiden Seiten heißt [[Nut]]. Ein Loch, das ganz durchgeht, ist ein [[Durchbruch]]. Wird eine Kante schräg abgeschnitten, entsteht eine [[Abschrägung]]. Alle vier zusammen nennt man [[Formveränderungen]].",
        hilfe: ["Setz zuerst ein, was du sicher weißt. Dann bleiben nur noch wenige Wörter übrig."],
      },
      { art: "spiel", titel: "Wie viele sind es?", min: 7, wort: "Zähle", name: "zaehlwerk", info: "Manche Teile haben mehrere Veränderungen auf einmal.",
        daten: { runden: [
          { k: quader(60, 40, 40, stufeR(15, 15), stufeL(15, 15)), soll: [2, 0, 0, 0], danach: "Zwei Stufen, links und rechts." },
          { k: quader(80, 40, 40, nut(12, 16, 15), nut(52, 16, 15)), soll: [0, 2, 0, 0], danach: "Eine Bahn mit zwei Spuren." },
          { k: quader(70, 45, 40, loch(25, 10, 20, 15), schraegL(18, 18), schraegR(18, 18)), soll: [0, 0, 1, 2], danach: "Sieht aus wie eine Hundehütte. Wastl fragt schon, ob sie frei ist." },
          { k: quader(80, 40, 40, stufeL(20, 20), nut(40, 20, 12)), soll: [1, 1, 0, 0], danach: "Links ist es offen, also Stufe. In der Mitte steht auf beiden Seiten Holz, also Nut." },
          { k: quader(80, 50, 40, stufeR(15, 25), nut(35, 15, 15), loch(12, 10, 15, 15), schraegL(18, 18)), soll: [1, 1, 1, 1], danach: "Von jedem eine. Mehr passt kaum hinein." },
        ] },
        hilfe: ["Schau das Teil genau von vorne an und fahr den Rand mit dem Finger entlang."],
      },
      { art: "spiel", titel: "Burgis Säge", min: 13, wort: "Bau nach", name: "saege", info: "Du bekommst einen Quader und eine Vorlage. Säge so lange, bis beide gleich aussehen.",
        daten: { runden: [
          { masse: [60, 40, 40], soll: [{ art: "stufe", seite: "rechts", breite: 20, tief: 20 }], mass: masse(60, 40, 40, [40], [20]), danach: "Die erste Treppenstufe für Karls Murmeln." },
          { masse: [60, 40, 40], soll: [{ art: "nut", ab: 20, breite: 20, tief: 15 }], mass: masse(60, 40, 40, [20, 40], [25]), danach: "Eine Rinne, genau in der Mitte." },
          { masse: [60, 40, 40], soll: [{ art: "durchbruch", ab: 25, unten: 10, breite: 15, hoch: 15 }, { art: "schraege", seite: "links", breite: 15, tief: 15 }], mass: masse(60, 40, 40, [15, 25, 40], [10, 25]), danach: "Toni hat sein Loch und Susi ihre Rampe." },
          { masse: [60, 40, 40], soll: [{ art: "stufe", seite: "links", breite: 15, tief: 20 }, { art: "nut", ab: 30, breite: 10, tief: 10 }, { art: "schraege", seite: "rechts", breite: 10, tief: 10 }], mass: masse(60, 40, 40, [15, 30, 40, 50], [20, 30]), danach: "Drei Schnitte, null Fehler. Genau so arbeitet später auch dein CAD-Programm: Es nimmt Stück für Stück etwas weg." },
        ] },
        hilfe: ["Die Zahlen unten zeigen, wie breit jedes Stück ist. Die Zahlen rechts zeigen, wie hoch."],
      },
      { art: "spiel", titel: "Und jetzt von vorne", min: 7, wort: "Zeichne", name: "raster", info: "Ein Kästchen ist 5 mm breit. Zeichne nur, was du genau von vorne siehst.",
        daten: { runden: [
          { t: "Zeichne die <b>Vorderseite</b> dieses Teils.", feld: [16, 10], start: [2, 1], vor: { k: quader(60, 40, 40, stufeR(20, 20)), mass: masse(60, 40, 40, [40], [20]), pfeile: ["va"], schild: false },
            soll: { k: quader(60, 40, 40, stufeR(20, 20)), blick: "va", ort: [2, 1], e: 5 }, danach: "Von vorne sieht man nur einen Umriss, wie bei einem flachen Werkstück." },
          { t: "Hier gibt es mehr zu sehen. Vergiss den <b>Durchbruch</b> nicht.", feld: [16, 10], start: [2, 1], vor: { k: quader(60, 40, 40, schraegL(15, 15), loch(25, 10, 15, 15)), mass: masse(60, 40, 40, [15, 25, 40], [10, 25]), pfeile: ["va"], schild: false },
            soll: { k: quader(60, 40, 40, schraegL(15, 15), loch(25, 10, 15, 15)), blick: "va", ort: [2, 1], e: 5 }, danach: "Das ist die Vorderansicht. In Stunde 10 kommen noch zwei andere Ansichten dazu." },
        ] },
        hilfe: ["Teile jedes Maß durch 5. 60 mm sind 12 Kästchen.", "Der grüne Pfeil zeigt, woher du schaust."],
      },
      { art: "aufgaben", titel: "Buchstaben aus Holz", min: 5, info: "Von vorne sehen manche Teile aus wie ein Buchstabe.",
        aufgaben: [
          ["Du sägst in einen Quader oben in der Mitte eine tiefe Nut. Welchen Buchstaben siehst du von vorne?", ["L", "*U", "T"], "Links und rechts bleibt Holz stehen, unten auch: ein U."],
          ["Welche Veränderung macht aus einem Quader ein <b>L</b>?", ["*eine Stufe", "eine Nut", "ein Durchbruch"], "Eine Ecke fehlt, und der Ausschnitt ist zur Seite offen."],
          ["Ein Teil sieht von vorne aus wie ein <b>T, das auf dem Kopf steht</b>. Welche Schnitte hat Burgi gemacht?", ["zwei Nuten", "*zwei Stufen, links und rechts", "eine Abschrägung"], "Oben fehlen beide Ecken, unten geht der Klotz über die ganze Breite."],
          ["Welche Veränderung brauchst du für ein eckiges <b>O</b>?", ["*einen Durchbruch", "eine Nut", "zwei Stufen"], "Ein O hat innen ein Loch und rundherum einen Rand."],
        ],
      },
      { art: "spiel", titel: "Die Königsklasse", zusatz: "Für Schnelle", wort: "Bau nach", name: "saege", info: "Vier Schnitte und viele Zahlen. Wer das schafft, darf Burgis Helm polieren.",
        daten: { runden: [
          { masse: [80, 50, 40], soll: [{ art: "schraege", seite: "links", breite: 20, tief: 20 }, { art: "nut", ab: 40, breite: 10, tief: 20 }, { art: "stufe", seite: "rechts", breite: 20, tief: 30 }, { art: "durchbruch", ab: 10, unten: 10, breite: 10, hoch: 10 }], mass: masse(80, 50, 40, [10, 20, 40, 50, 60], [10, 20, 30]), danach: "Respekt! Der Helm glänzt." },
        ] },
      },
    ],
  },

  // ---------- 5: Zeichnen nach Gehör ----------
  {
    titel: "Zeichnen nach Gehör", bild: "bilder/informatik/i241-5.svg", figur: FIG + "mauritz.svg", info: "Beschreiben und spiegeln",
    arbeitsblatt: "IT-2-4-1-05", blattname: "Zeichenblatt", blatttext: "Druck es aus. Für das Zeichendiktat braucht ihr es zu zweit.", material: "Tablet, Bleistift, Lineal, Partnerin oder Partner",
    start: "Maulwurf Mauritz gräbt die besten Tunnel der Stadt. Nur mit Zeichnungen kann er nichts anfangen, denn er sieht fast nichts. „Erklär’s mir einfach“, sagt er. „Aber bitte so genau, dass ich es im Dunkeln bauen kann.“",
    schritte: [
      { art: "lies", titel: "Drei Schritte für Mauritz", min: 4, bild: M + "beschreiben.svg", alt: "Quader mit Stufe und Nut, daneben die drei Schritte der Beschreibung", neben: true,
        text: [
          "Jedes Werkstück beschreibst du in derselben Reihenfolge:",
          "<ol><li><b>Grundform und Maße:</b> Quader, 60 mm breit, 40 mm hoch, 30 mm tief</li><li><b>Zahl der Veränderungen:</b> zwei</li><li><b>Jede Veränderung einzeln:</b> Art, Lage und Maße. „Oben rechts eine Stufe, 20 mm breit und 15 mm tief.“</li></ol>",
          "Die Maße nennst du immer in derselben Reihenfolge: <b>Breite × Höhe × Tiefe</b>.",
        ],
        hilfe: ["Denk an eine Wegbeschreibung: Zuerst sagst du, wo es losgeht. Dann kommt eine Abzweigung nach der anderen."],
      },
      { art: "spiel", titel: "Durcheinander am Telefon", min: 3, wort: "Bring in Ordnung", name: "reihe", info: "Karl hat Mauritz angerufen und alles durcheinander erzählt. Wie ist es richtig?",
        daten: { stapel: true, dinge: ["Die Grundform ist ein Quader, 80 × 40 × 30.", "Er hat drei Veränderungen.", "Oben links ist eine Stufe, 20 mm breit und 10 mm tief.", "Daneben, 40 mm vom linken Rand, ist eine Nut, 15 mm breit und 20 mm tief.", "Oben rechts ist eine Abschrägung, 10 mm breit und 10 mm tief."],
          fertig: "Erst das Ganze, dann die Einzelheiten, und zwar von links nach rechts." },
        hilfe: ["Womit muss Mauritz anfangen? Mit dem Klotz, aus dem alles entsteht. Danach geht es von links nach rechts."],
      },
      { art: "spiel", titel: "Welches Teil ist gemeint?", min: 6, wort: "Hör genau hin", name: "passend", info: "Mauritz liest die Beschreibungen mit den Pfoten. Du darfst die Augen benutzen.",
        daten: { runden: [
          { t: "Quader, 60 × 40 × 30. Eine Veränderung: <b>oben rechts eine Stufe, 20 mm breit und 10 mm tief.</b>", soll: [0],
            bilder: [{ k: quader(60, 40, 30, stufeR(20, 10)) }, { k: quader(60, 40, 30, stufeR(10, 20)) }, { k: quader(60, 40, 30, stufeL(20, 10)) }, { k: quader(60, 40, 30, nut(20, 20, 10)) }], danach: "Breite zuerst, dann Tiefe. Wer das vertauscht, bekommt ein anderes Teil." },
          { t: "Quader, 60 × 40 × 30. Zwei Veränderungen: <b>oben links eine Abschrägung, 20 mm breit und 20 mm tief. 30 mm vom linken Rand eine Nut, 15 mm breit und 15 mm tief.</b>", soll: [3],
            bilder: [{ k: quader(60, 40, 30, schraegR(20, 20), nut(15, 15, 15)) }, { k: quader(60, 40, 30, schraegL(20, 20), loch(30, 10, 15, 15)) }, { k: quader(60, 40, 30, stufeL(20, 20), nut(30, 15, 15)) }, { k: quader(60, 40, 30, schraegL(20, 20), nut(30, 15, 15)) }], danach: "Art, Lage und Maße: Erst alle drei zusammen führen zum richtigen Teil." },
          { t: "Umgekehrt: Welche Beschreibung passt zu diesem Teil?", soll: [1], breit: true, vor: { k: quader(60, 40, 30, stufeL(15, 20), stufeR(15, 20)), mass: masse(60, 40, 30, [15, 45], [20]) },
            bilder: ["Quader, 60 × 40 × 30. Eine Veränderung: in der Mitte eine Nut, 30 mm breit und 20 mm tief.", "Quader, 60 × 40 × 30. Zwei Veränderungen: oben links und oben rechts je eine Stufe, 15 mm breit und 20 mm tief.", "Quader, 60 × 40 × 30. Zwei Stufen.", "Quader, 60 × 40 × 30. Zwei Veränderungen: links und rechts je eine Abschrägung, 15 mm breit und 20 mm tief."],
            nein: { 2: "Das stimmt zwar, aber Mauritz weiß nicht, wo die Stufen sind und wie groß." }, danach: "Diese Beschreibung ist vollständig." },
        ] },
        hilfe: ["Lies Satz für Satz und streiche nach jedem Satz die Bilder weg, die nicht mehr passen."],
      },
      { art: "werkzeug", titel: "Zeichendiktat", min: 14, wort: "Zu zweit", name: "diktat", info: "Setzt euch Rücken an Rücken. Eine Person beschreibt die Geheimkarte, die andere zeichnet auf dem Zeichenblatt. Danach wird getauscht.",
        stopp: "Fragen sind erlaubt, zeigen nicht.",
        daten: { karten: [
          { name: "Karte 1", stufe: "★", k: quader(60, 40, 10, stufeR(20, 15)), blick: "va", mass: masseV(60, 40, [40], [25]) },
          { name: "Karte 2", stufe: "★", k: quader(50, 50, 10, nut(15, 20, 25)), blick: "va", mass: masseV(50, 50, [15, 35], [25]) },
          { name: "Karte 3", stufe: "★★", k: quader(70, 40, 10, nut(10, 20, 10), schraegR(20, 20)), blick: "va", mass: masseV(70, 40, [10, 30, 50], [20, 30]) },
          { name: "Karte 4", stufe: "★★", k: quader(60, 50, 10, loch(25, 10, 20, 15), stufeL(15, 20)), blick: "va", mass: masseV(60, 50, [15, 25, 45], [10, 25, 30]) },
          { name: "Karte 5", stufe: "★★★", k: quader(80, 50, 10, schraegL(20, 20), schraegR(20, 20), nutU(30, 20, 15)), blick: "va", mass: masseV(80, 50, [20, 30, 50, 60], [15, 30]) },
          { name: "Karte 6", stufe: "★★★", k: quader(80, 50, 10, stufeR(20, 25), nut(20, 15, 10), loch(10, 10, 20, 10)), blick: "va", mass: masseV(80, 50, [10, 20, 30, 35, 60], [10, 20, 25, 40]) },
        ] },
        hilfe: ["Wer beschreibt, beginnt so: „Quader, … breit, … hoch. Er hat … Veränderungen.“ Dann geht es von links nach rechts.", "Wer zeichnet, wiederholt jedes Maß laut. So fällt ein Hörfehler sofort auf."],
      },
      { art: "lies", titel: "Halbe Arbeit", min: 3, bild: M + "symmetrie.svg", alt: "Werkstück mit Symmetrielinie in der Mitte, links Schere und Spiegel", neben: true,
        text: [
          "Viele Werkstücke sind <b>symmetrisch</b>: Faltest du die Zeichnung in der Mitte, liegen beide Hälften genau aufeinander.",
          "Das zeigt man mit einer <b>Symmetrielinie</b>. Sie ist eine schmale Strichpunktlinie und ragt an beiden Enden ein Stück über das Werkstück hinaus.",
          "Der Vorteil: Du beschreibst nur eine Hälfte. Die andere ist gespiegelt.",
        ],
        hilfe: ["Halte einen Spiegel an die Symmetrielinie. Was du siehst, ist wieder das ganze Werkstück."],
      },
      { art: "spiel", titel: "Spieglein, Spieglein", min: 8, wort: "Zeichne", name: "raster", info: "Mauritz hat nur die halbe Zeichnung gefressen. Ergänze den Rest.",
        daten: { runden: [
          { t: "Ergänze die <b>rechte Hälfte</b>.", feld: [18, 11], soll: spiegelX(TORBOGEN, 9), fehlt: spiegelX(TORBOGEN, 9).slice(TORBOGEN.length), fest: [[9, 1, 9, 10, "punkt"]], danach: "Jeder Punkt liegt genau so weit rechts von der Linie wie sein Spiegelpunkt links." },
          { t: "Hier fehlt nur die <b>Symmetrielinie</b>. Sie soll oben und unten ein Kästchen überstehen.", feld: [18, 11], arten: ["voll", "punkt"], fest: spiegelX(POKAL, 9), soll: [...spiegelX(POKAL, 9), [9, 0, 9, 10, "punkt"]], danach: "Symmetrielinien sind immer etwas länger als das Werkstück." },
          { t: "Jetzt liegt die Symmetrielinie <b>waagrecht</b>. Ergänze die untere Hälfte.", feld: [18, 11], soll: spiegelY(FISCH, 5), fehlt: spiegelY(FISCH, 5).slice(FISCH.length), fest: [[1, 5, 17, 5, "punkt"]], danach: "Kein Werkstück, aber Burgis Lieblingsfeind: ein Fisch, der Bäume frisst. Sagt sie." },
        ] },
        hilfe: ["Zähle die Kästchen von der Symmetrielinie nach links. Geh dann genauso viele nach rechts."],
      },
      { art: "aufgaben", titel: "Symmetrisch oder nicht?", min: 5,
        aufgaben: [
          ["Ein Quader hat genau in der Mitte eine Nut. Wie viele Symmetrielinien hat er von vorne?", ["keine", "*eine", "vier"], "Links und rechts der Mitte ist alles gleich. Oben und unten nicht, denn die Nut ist nur oben."],
          ["Ein Rechteck hat einen Durchbruch genau in der Mitte. Wie viele Symmetrielinien gibt es?", ["eine", "*zwei", "drei"], "Eine senkrechte und eine waagrechte. Das nennt man doppelt symmetrisch."],
          ["Welche Linienart hat die Symmetrielinie?", ["breite Volllinie", "schmale Strichlinie", "*schmale Strichpunktlinie"], "Strich, Punkt, Strich, Punkt."],
          ["Ein symmetrisches Teil ist 80 mm breit. Links ist 15 mm vom Rand ein Loch. Wie weit ist das zweite Loch vom <b>rechten</b> Rand entfernt?", "15~15 mm", "Gespiegelt bleibt der Abstand zum Rand gleich: 15 mm."],
        ],
      },
      { art: "frei", titel: "Dein Diktat", zusatz: "Für Schnelle", info: "Denk dir selbst ein Teil mit drei Veränderungen aus.",
        felder: [["Beschreibe dein Teil in ganzen Sätzen, so genau, dass Mauritz es bauen kann.", "Quader, 70 × 40 × 20. Er hat drei Veränderungen. Oben links eine Stufe, 10 mm breit und 20 mm tief. 30 mm vom linken Rand eine Nut, 10 mm breit und 15 mm tief. Oben rechts eine Abschrägung, 20 mm breit und 20 mm tief."]],
        zeilen: 5,
      },
      { art: "auftrag", titel: "Blind wie Mauritz", zusatz: "Für Schnelle", info: "Zu zweit. Ihr braucht einen Beutel oder ein Tuch.",
        liste: [
          "Eine Person steckt heimlich ein eckiges Teil in den Beutel. Am besten geht das mit den <b>Geheimkarten aus dem 3D-Drucker</b>, aber auch mit einer Schachtel oder einem Bauklotz.",
          "Die andere Person greift hinein und beschreibt nur mit den Fingern: Grundform, Zahl der Veränderungen, dann jede einzeln.",
          "Skizziert das Teil zusammen auf ein leeres Blatt.",
          "Holt es erst jetzt heraus. Hätte Mauritz es wiedererkannt?",
        ],
        hilfe: ["Fahr zuerst einmal außen herum. Dann kennst du die Grundform.", "Ein Daumen ist ungefähr 20 mm breit. Damit kannst du im Beutel messen."],
      },
    ],
  },

  // ---------- 6: Prisma oder Pyramide? ----------
  {
    titel: "Prisma oder Pyramide?", bild: "bilder/informatik/i241-6.svg", figur: FIG + "konrad.svg", info: "Grundkörper und Schrägbild",
    arbeitsblatt: "IT-2-4-1-06", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Auf der Baustelle steht jetzt ein Kran, und oben sitzt Kranich Konrad. Wer ihn fragt, wer hier den Kran fährt, bekommt immer dieselbe Antwort: „Kran? Ich!“ Heute hebt er die Säulen und das Dach für den Murmelturm. Dafür muss er wissen, was ein Prisma ist und was eine Pyramide.",
    schritte: [
      { art: "spiel", titel: "Eckig oder rund?", min: 5, wort: "Such aus", name: "passend", info: "Technisches Zeichnen beginnt mit Körpern, die nur ebene Flächen haben.",
        daten: { runden: [
          { t: "Klicke alle Dinge an, die nur <b>ebene Flächen</b> haben. Eine ebene Fläche kannst du flach auf den Tisch legen.", soll: [0, 2, 4],
            bilder: ["karton", "murmel", "zelt", "dose", "turmdach", "eistuete"].map(b => `<img src="${M}ding-${b}.svg" alt="">`), danach: "Murmel, Dose und Eistüte haben gekrümmte Flächen. Die kommen im CAD-Modul dran." },
          { t: "Ein <b>Prisma</b> hat unten und oben die gleiche Fläche, und die Seiten stehen senkrecht darauf. Welche Körper sind Prismen?", soll: [0, 2, 3],
            bilder: [{ k: GRUND.dreieck }, { k: GRUND.pyramide }, { k: GRUND.sechseck }, { k: GRUND.quader }], danach: "Auch der Quader ist ein Prisma, mit einem Rechteck als Grundfläche." },
          { t: "Eine <b>Pyramide</b> hat unten eine eckige Fläche und oben nur noch eine <b>Spitze</b>. Welche Körper sind Pyramiden?", soll: [1, 3],
            bilder: [{ k: GRUND.stumpf }, { k: GRUND.pyramide }, { k: GRUND.dreieck }, { k: GRUND.pyramide3 }], danach: "Dem ersten Körper fehlt die Spitze. Er heißt Pyramidenstumpf." },
        ] },
        hilfe: ["Stell dir vor, du klebst das Ding mit einer Seite auf ein Brett. Liegt sie überall auf?", "Prisma: oben und unten gleich. Pyramide: oben spitz."],
      },
      { art: "spiel", titel: "Der Körperpass", min: 8, wort: "Zähle", name: "koerperpass", info: "Konrad hebt nur Körper mit gültigem Pass. Dreh jeden Körper und fülle den Pass aus.",
        daten: { namen: ["Dreiseitiges Prisma", "Quader", "Sechsseitiges Prisma", "Dreiseitige Pyramide", "Quadratische Pyramide", "Pyramidenstumpf"],
          runden: [
            { k: GRUND.quader, name: "Quader", danach: "Der häufigste Körper auf jeder Baustelle." },
            { k: GRUND.dreieck, name: "Dreiseitiges Prisma", danach: "Der Name kommt von der dreieckigen Grundfläche." },
            { k: GRUND.pyramide, name: "Quadratische Pyramide", danach: "Vier Ecken unten und eine Spitze: zusammen fünf." },
            { k: GRUND.sechseck, name: "Sechsseitiges Prisma", danach: "Zwölf Ecken und achtzehn Kanten. Konrad braucht eine Pause." },
          ] },
      },
      { art: "lies", titel: "Das Schrägbild", min: 3, bild: M + "schraegbild.svg", alt: "Schrägbild eines Quaders: Vorderseite in wahrer Größe, Tiefe im Winkel von 45 Grad und halb so lang", neben: true,
        text: [
          "Dieses Raumbild kennst du aus <b>Mathe</b>. Die Vorderseite zeichnest du in <b>wahrer Größe</b>.",
          "Alles, was nach hinten geht, bekommt einen Winkel von <b>45°</b> und wird nur <b>halb so lang</b>.",
          "Kanten, die man nicht sieht, sind <b>Strichlinien</b>. Technisch heißt das Schrägbild <b>Kabinettprojektion</b>.",
        ],
        hilfe: ["Warum halb? Nimm einen Würfel in die Hand: Die Seite, die nach hinten geht, sieht kürzer aus als die Vorderseite."],
      },
      { art: "werkzeug", titel: "Eine Säule für Konrad", min: 3, wort: "Schau zu", name: "vormachen", info: "Schau dir die Schritte an und stell das Tablet danach neben dein Zeichenbrett.", daten: { raum: { k: TEILE.saeule, blick: "kab", verdeckt: true }, bild: true } },
      { art: "blatt", blatt: 1, titel: "Zeichne Säule und Dach", bild: M + "aufgabe-6.svg", alt: "Säule und Dach mit allen Maßen", min: 16, wort: "Am Zeichenbrett", zeichen: "brett", info: "Zwei Schrägbilder für den Murmelturm.",
        text: ["Zeichne beide Teile als <b>Schrägbild</b>, auch die verdeckten Kanten:", "<ol><li>die <b>Säule</b>: Quader, 40 × 60 × 30</li><li>das <b>Dach</b>: dreiseitiges Prisma. Vorne ein Dreieck, 50 mm breit und 40 mm hoch, Tiefe 60 mm</li></ol>", "Die 45° zeichnest du mit der langen Seite des Geodreiecks. Die Startpunkte sind auf dem Blatt markiert."],
        loesung: `<img class="w24-loesung" src="${M}loesung-6.svg" alt="Säule und Dach als Schrägbild">`,
        hilfe: ["Gibt es Säule und Dach aus dem 3D-Drucker? Nimm sie in die Hand und such zuerst die Kanten, die hinten liegen.", "Halbiere zuerst die Tiefe: Aus 30 mm werden 15 mm, aus 60 mm werden 30 mm.", "Dach: Zeichne vorne das Dreieck. Die Spitze liegt genau über der Mitte, also bei 25 mm. Zieh dann von allen drei Ecken gleich lange Linien schräg nach hinten."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { k: TEILE.dach, blick: "kab", verdeckt: true, a: [0, 0, 0], b: [25, 60, 40], danach: "Konrad kann heben." } },
      { art: "spiel", titel: "Was liegt dahinter?", min: 7, wort: "Zeichne", name: "raster", info: "Auf Karopapier läuft die Tiefe einfach über die Diagonalen der Kästchen.",
        daten: { runden: [
          { t: "Ergänze die <b>drei verdeckten Kanten</b> des Quaders als Strichlinien.", feld: [17, 11], arten: ["strich", "voll"], soll: { k: quader(80, 50, 60), blick: "karo", ort: [2, 1], e: 10, verdeckt: true },
            fehlt: [[[0, 60, 0], [80, 60, 0]], [[0, 0, 0], [0, 60, 0]], [[0, 60, 0], [0, 60, 50]]], danach: "Alle drei treffen sich in der Ecke, die man nicht sieht." },
          { t: "Dasselbe beim <b>Dach</b>: Welche Kanten sind verdeckt?", feld: [17, 11], arten: ["strich", "voll"], soll: { k: { da: [["v", [[0, 0], [80, 0], [40, 60]], 0, 60]] }, blick: "karo", ort: [2, 1], e: 10, verdeckt: true },
            fehlt: [[[0, 60, 0], [80, 60, 0]], [[0, 0, 0], [0, 60, 0]], [[0, 60, 0], [40, 60, 60]]], danach: "Von der hinteren linken Ecke gehen drei Kanten aus. Alle drei liegen versteckt." },
          { t: "Und jetzt ein ganzer Körper: eine <b>Pyramide</b>, 80 mm breit und tief, 70 mm hoch. Die Grundfläche steht schon da.", feld: [17, 11], arten: ["voll", "strich"], soll: { k: { da: [["s", [[0, 0], [80, 0], [80, 80], [0, 80]], 0, [40, 40, 70]]] }, blick: "karo", ort: [2, 1], e: 10, verdeckt: true },
            fehlt: [[[0, 0, 0], [40, 40, 70]], [[80, 0, 0], [40, 40, 70]], [[80, 80, 0], [40, 40, 70]], [[0, 80, 0], [40, 40, 70]]], danach: "Die Spitze liegt genau über der Mitte der Grundfläche." },
        ] },
        hilfe: ["Such die Ecke, die man nicht sieht. Von ihr gehen alle verdeckten Kanten aus.", "Pyramide: Die Mitte der Grundfläche findest du mit den beiden Diagonalen. Von dort sind es sieben Kästchen nach oben."],
      },
      { art: "aufgaben", titel: "Eulers Geheimnis", zusatz: "Für Schnelle", info: "Leonhard Euler hat vor über 250 Jahren etwas Verblüffendes über Ecken, Kanten und Flächen herausgefunden.",
        aufgaben: [
          ["Ein Quader hat 8 Ecken, 6 Flächen und 12 Kanten. Rechne: <b>Ecken + Flächen − Kanten</b>", "2", "8 + 6 − 12 = 2"],
          ["Ein sechsseitiges Prisma hat 12 Ecken, 8 Flächen und 18 Kanten. Rechne wieder: <b>Ecken + Flächen − Kanten</b>", "2", "12 + 8 − 18 = 2. Es kommt immer 2 heraus!"],
          ["Ein Körper mit ebenen Flächen hat 10 Ecken und 7 Flächen. Wie viele Kanten hat er?", "15", "10 + 7 − 2 = 15. Mit Eulers Regel musst du gar nicht zählen. So ein Körper ist zum Beispiel ein fünfseitiges Prisma."],
        ],
      },
    ],
  },

  // ---------- 7: Alles gleich lang ----------
  {
    titel: "Alles gleich lang", bild: "bilder/informatik/i241-7.svg", figur: FIG + "burgi-plan.svg", info: "Isometrie: Raumbild mit 30 Grad",
    arbeitsblatt: "IT-2-4-1-07", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Burgi hat den Startklotz gebaut, genau nach Zeichnung: vorne perfekt, aber nur so dick wie ein Blatt Papier. „Stand ja nicht da, wie tief er sein soll“, sagt sie. Stimmt. Heute zeichnest du so, dass man alle drei Richtungen auf einmal sieht und jede davon nachmessen kann.",
    schritte: [
      { art: "lies", titel: "Die Isometrie", min: 3, bild: M + "isometrie.svg", alt: "Quader in Isometrie: Breite nach rechts oben mit 30 Grad, Tiefe nach links oben mit 30 Grad, Höhe senkrecht", neben: true,
        text: [
          "Das Wort kommt aus dem Griechischen: <b>iso</b> heißt gleich, <b>metrie</b> hat mit Messen zu tun. In der Isometrie behalten alle drei Richtungen ihre <b>volle Länge</b>.",
          "Breite und Tiefe steigen im Winkel von <b>30°</b> an, die eine nach rechts, die andere nach links. Die Höhe bleibt senkrecht.",
        ],
        hilfe: ["Drei Regeln: 30° nach rechts, 30° nach links, senkrecht nach oben. Und nichts wird verkürzt."],
      },
      { art: "spiel", titel: "Auf Dreieckspapier", min: 11, wort: "Zeichne", name: "raster", info: "Auf diesem Papier haben alle schrägen Linien schon 30°. Eine Seite eines Dreiecks ist 10 mm lang.",
        daten: { runden: [
          { t: "Drei Kanten stehen schon. Ergänze sie zu einem <b>Würfel</b>. Zeichne nur, was man sieht.", papier: "iso", feld: [-7, 8, 10], start: [0, 1], soll: { k: quader(40, 40, 40), ort: [0, 1] },
            fehlt: [[[40, 0, 0], [40, 0, 40]], [[0, 40, 0], [0, 40, 40]], [[0, 0, 40], [40, 0, 40]], [[0, 0, 40], [0, 40, 40]], [[40, 0, 40], [40, 40, 40]], [[0, 40, 40], [40, 40, 40]]], danach: "Neun Kanten sieht man, drei bleiben hinten versteckt." },
          { t: "Zeichne einen <b>Quader</b> ab dem roten Punkt: 60 mm breit (nach rechts), 30 mm tief (nach links), 20 mm hoch.", papier: "iso", feld: [-7, 8, 10], start: [0, 1], soll: { k: quader(60, 20, 30), ort: [0, 1] }, danach: "60 mm breit sind 6 Dreiecksseiten nach rechts oben." },
          { t: "Baue die <b>Treppe</b> fertig. Jede Stufe ist 20 mm breit und 20 mm hoch.", papier: "iso", feld: [-7, 8, 12], start: [0, 1], soll: { k: quader(60, 60, 30, stufeL(40, 20), stufeL(20, 40)), ort: [0, 1] }, fehlt: "schnitt", danach: "Karl hüpft schon Probe." },
        ] },
        hilfe: ["Beginne immer unten am roten Punkt. Zeichne zuerst die drei Kanten, die von dort ausgehen: rechts, links, nach oben.", "Alle Kanten, die in Wirklichkeit parallel sind, sind auch in der Zeichnung parallel."],
      },
      { art: "lies", titel: "30° mit dem Geodreieck", min: 2, bild: M + "winkel30.svg", alt: "Zwei Geodreiecke: Die Null liegt auf dem Startpunkt S, die 30-Grad-Marke auf der waagrechten Linie. Einmal steigt die lange Seite nach rechts an, einmal nach links",
        text: ["Leg die <b>Null</b> des Geodreiecks auf den Startpunkt und dreh es, bis die Marke <b>30°</b> genau auf der waagrechten Linie liegt. Dann steigt die lange Seite mit 30° an. Für die andere Seite drehst du es andersherum."],
        hilfe: ["Hast du ein Zeichendreieck mit 30° und 60°? Dann stell es einfach auf die Schiene."],
      },
      { art: "werkzeug", titel: "Der Startklotz", min: 3, wort: "Schau zu", name: "vormachen", daten: { raum: { k: TEILE.startklotz, blick: "iso" }, bild: true } },
      { art: "blatt", blatt: 1, titel: "Zeichne den Startklotz", bild: M + "winkel30-rechts.svg", alt: "Geodreieck auf dem Startpunkt S, die 30-Grad-Marke liegt auf der waagrechten Linie", min: 14, wort: "Am Zeichenbrett", zeichen: "brett", info: "Diesmal ohne Dreieckspapier. Die Winkel kommen vom Geodreieck.",
        text: ["Zeichne den <b>Startklotz</b> in Isometrie: 60 mm breit, 30 mm hoch, 40 mm tief. Beginne beim Startpunkt S.", "Verdeckte Kanten lässt du heute weg."],
        loesung: `<img class="w24-loesung" src="${M}loesung-7.svg" alt="Startklotz in Isometrie">`,
        hilfe: ["Gibt es den Startklotz aus dem 3D-Drucker? Stell ihn so hin, dass eine Kante genau zu dir zeigt. So sieht ihn auch die Isometrie.", "Zeichne zuerst nur die drei Linien ab S. Miss auf jeder die richtige Länge ab.", "Die übrigen Kanten sind Parallelen. Schieb das Geodreieck dafür mit der Schiene weiter, ohne es zu drehen.", "Kommst du mit dem Winkel nicht zurecht? Auf der zweiten Seite ist ein Blatt mit Hilfspunkten."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { k: TEILE.startklotz, blick: "iso", a: [0, 40, 0], b: [60, 0, 30], danach: "Los geht’s, Murmel!" } },
      { art: "aufgaben", titel: "Wie viele Würfel?", min: 8, info: "Karl stapelt Würfel mit 10 mm Kantenlänge. Unter jedem Würfel liegt wieder einer, auch wenn du ihn nicht siehst.",
        aufgaben: [
          [`<img class="fragebild" src="${M}wuerfel-1.svg" alt="Bauwerk aus Würfeln">Aus wie vielen Würfeln besteht dieses Bauwerk?`, ...wuerfel(0)],
          [`<img class="fragebild" src="${M}wuerfel-2.svg" alt="Bauwerk aus Würfeln">Aus wie vielen Würfeln besteht dieses Bauwerk?`, ...wuerfel(1)],
          [`<img class="fragebild" src="${M}wuerfel-3.svg" alt="Bauwerk aus Würfeln">Und dieses? Achte auf die versteckten Würfel.`, ...wuerfel(2)],
          ["Ein Quader ist 50 mm tief. Wie lang zeichnest du diese Kante in der <b>Isometrie</b>?", "50~50 mm", "In der Isometrie wird nichts verkürzt."],
          ["Welche Kanten bleiben in der Isometrie genau senkrecht?", ["die Breite", "die Tiefe", "*die Höhe"], "Nur die Höhe läuft senkrecht nach oben. Breite und Tiefe steigen mit 30° an."],
        ],
        hilfe: ["Zähle Turm für Turm: Wie hoch ist jeder? Dann zusammenzählen."],
      },
      { art: "blatt", blatt: 2, titel: "Das unmögliche Dreieck", zusatz: "Für Schnelle", info: "Man kann es zeichnen, aber niemand kann es bauen. Burgi hat es dreimal versucht.",
        bild: M + "unmoeglich.svg", alt: "Ein Dreieck aus drei Balken, das es in Wirklichkeit nicht geben kann",
        text: ["Zeichne das <b>unmögliche Dreieck</b> auf das Dreieckspapier (dritte Seite). Alle Linien haben 30° oder sind senkrecht. Schau genau hin, wo jeder Balken beginnt und endet."],
        hilfe: ["Zeichne zuerst das kleine Dreieck in der Mitte, dann den Rand außen herum. Die Verbindungen kommen zum Schluss."],
      },
    ],
  },

  // ---------- 8: Mit Nut und Stufe ----------
  {
    titel: "Mit Nut und Stufe", bild: "bilder/informatik/i241-8.svg", figur: FIG + "burgi-saege.svg", info: "Isometrie mit Veränderungen",
    arbeitsblatt: "IT-2-4-1-08", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Die Murmel rollt los, kommt an die erste Kreuzung und bleibt stehen. Links oder rechts? Hier fehlt eine Weiche, mit Nut und Stufe. Ein einfacher Quader reicht dafür nicht mehr. Aber keine Sorge: Auch die Weiche beginnt als Quader.",
    schritte: [
      { art: "werkzeug", titel: "Vom Quader zur Weiche", min: 4, wort: "Schau zu", name: "vormachen", info: "Immer dieselbe Reihenfolge: Quader, vorne, Tiefe, hinten, nachziehen.", daten: { raum: { k: TEILE.weiche, blick: "iso", was: "Nut und die Stufe" }, bild: true } },
      { art: "spiel", titel: "Was fehlt hier?", min: 11, wort: "Zeichne", name: "raster", info: "Der Rest vom Quader steht schon da. Du sägst den Schnitt hinein.",
        daten: { runden: [
          { t: "Oben rechts gehört eine <b>Stufe</b> hinein, 20 mm breit und 20 mm tief. Ergänze alle sichtbaren Kanten.", papier: "iso", feld: [-6, 8, 10], start: [0, 1], vor: { k: quader(60, 40, 30, stufeR(20, 20)) }, soll: { k: quader(60, 40, 30, stufeR(20, 20)), ort: [0, 1] }, fehlt: "schnitt", danach: "Jede neue Kante ist parallel zu einer alten." },
          { t: "Hier fehlt die <b>Nut</b>: 20 mm vom linken Rand, 20 mm breit und 20 mm tief.", papier: "iso", feld: [-6, 8, 10], start: [0, 1], vor: { k: quader(60, 40, 40, nut(20, 20, 20)) }, soll: { k: quader(60, 40, 40, nut(20, 20, 20)), ort: [0, 1] }, fehlt: "schnitt", danach: "Von der Rückwand der Nut sieht man nur ein kleines Stück." },
          { t: "Zum Schluss die <b>Abschrägung</b> für Susi: links, 30 mm breit und 30 mm tief.", papier: "iso", feld: [-6, 8, 10], start: [0, 1], vor: { k: quader(60, 40, 40, schraegL(30, 30)) }, soll: { k: quader(60, 40, 40, schraegL(30, 30)), ort: [0, 1] }, fehlt: "schnitt", danach: "Schräge Kanten verbindest du einfach von Eckpunkt zu Eckpunkt." },
        ] },
        hilfe: ["Zeichne zuerst den Schnitt auf die Vorderseite. Dann führst du jede neue Ecke in die Tiefe.", "Was vom Holz verdeckt wird, lässt du weg."],
      },
      { art: "blatt", blatt: 1, titel: "Zeichne die Weiche", bild: M + "aufgabe-8.svg", alt: "Weiche mit allen Maßen", min: 17, wort: "Am Zeichenbrett", zeichen: "brett", info: "Das erste richtige Werkstück in Isometrie. Lass dir Zeit.",
        text: ["Zeichne die <b>Weiche</b> in Isometrie. Alle Maße stehen auf dem Blatt.", "<ol><li>Quader dünn vorzeichnen: 70 × 40 × 50</li><li>Nut und Stufe auf der Vorderseite einzeichnen</li><li>neue Ecken in die Tiefe führen</li><li>hinten verbinden</li><li>sichtbare Kanten breit nachziehen</li></ol>"],
        loesung: `<img class="w24-loesung" src="${M}loesung-8.svg" alt="Weiche in Isometrie">`,
        hilfe: ["Gibt es die Weiche aus dem 3D-Drucker? Stell sie so hin wie im Bild und fahr jede Kante mit dem Finger nach, bevor du sie zeichnest.", "Miss nur entlang der drei Richtungen: rechts, links, senkrecht. Schräg messen stimmt in der Isometrie nicht.", "Zwei Seiten zurück kannst du dir jeden Schritt noch einmal ansehen.", "Auf der zweiten Seite gibt es dasselbe Blatt mit Hilfspunkten."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { k: TEILE.weiche, blick: "iso", a: [0, 50, 0], b: [70, 0, 20], danach: "Die Murmel weiß jetzt, wo es langgeht.", fallen: [[115.3, "B liegt unten auf der Stufe und nicht oben an der Ecke des Quaders."]] } },
      { art: "spiel", titel: "Burgi prüft", min: 6, wort: "Finde den Fehler", name: "fehler", info: "Der neue Azubi hat gezeichnet. In jedem Bild steckt ein Fehler.",
        daten: { runden: [
          { k: quader(60, 40, 40, nut(20, 20, 15)), falsch: [{ l: [["iso", [20, 0, 25]], ["iso", [40, 0, 25]]], art: null, soll: "voll", warum: "Hier fehlt der Boden der Nut." }] },
          { k: quader(60, 40, 40, stufeR(20, 20)), falsch: [{ l: [["iso", [40, 0, 40]], ["iso", [60, 0, 40]]], art: "voll", soll: "", warum: "Diese Kante gibt es nicht mehr. Sie gehört zu dem Stück, das weggesägt wurde." }] },
          { k: quader(60, 40, 40, schraegL(25, 25)), verdeckt: true, falsch: [{ l: [["iso", [0, 40, 0]], ["iso", [60, 40, 0]]], art: "voll", soll: "strich", warum: "Diese Kante liegt hinten unten. Sie ist verdeckt und gehört gestrichelt." }] },
        ] },
      },
      { art: "aufgaben", titel: "Kurz gefragt", min: 4,
        aufgaben: [
          ["Womit beginnst du, wenn du ein Werkstück mit Nut zeichnest?", ["mit der Nut", "*mit dem dünnen Quader, aus dem es entsteht", "mit den verdeckten Kanten"], "Der Quader ist die Hülle. An seinen Kanten misst du alles andere ab."],
          ["Eine Nut ist 15 mm tief. Wie lang zeichnest du ihre senkrechte Kante in der Isometrie?", "15~15 mm", "Die Höhe bleibt in voller Länge."],
          ["Du willst in der Isometrie eine <b>schräge</b> Kante zeichnen. Was machst du?", ["ihre Länge am Werkstück messen und abtragen", "*ihre beiden Endpunkte einzeichnen und verbinden", "sie immer mit 45° zeichnen"], "Schräge Kanten sind in der Isometrie verzerrt. Nur die Endpunkte lassen sich entlang der drei Richtungen messen."],
        ],
      },
      { art: "spiel", titel: "Tonis Loch", zusatz: "Für Schnelle", wort: "Zeichne", name: "raster", info: "Beim Durchbruch sieht man ein kleines Stück von innen.",
        daten: { runden: [
          { t: "Ergänze den <b>Durchbruch</b>: 20 mm vom linken Rand, 10 mm vom Boden, 30 mm breit und 20 mm hoch. Was sieht man vom Inneren?", papier: "iso", feld: [-5, 8, 10], start: [0, 1], vor: { k: quader(70, 40, 30, loch(20, 10, 30, 20)) }, soll: { k: quader(70, 40, 30, loch(20, 10, 30, 20)), ort: [0, 1] }, fehlt: "schnitt", danach: "Von links oben schaust du auf den Boden und auf die rechte Wand des Lochs." },
        ] },
        hilfe: ["Zeichne zuerst das Rechteck auf die Vorderseite. Überlege dann: Welche Innenwände zeigen zu dir?"],
      },
    ],
  },

  // ---------- 9: Sieben und zweiundvierzig ----------
  {
    titel: "Sieben und zweiundvierzig", bild: "bilder/informatik/i241-9.svg", figur: FIG + "karl-lupe.svg", info: "Dimetrie: Raumbild mit 7 und 42 Grad",
    arbeitsblatt: "IT-2-4-1-09", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Karl wünscht sich eine Brücke, und er will sie auf dem Plakat zur Eröffnung haben. „Sie soll aussehen wie auf einem Foto“, sagt er. Burgi murmelt zwei Zahlen: sieben und zweiundvierzig. Das ist keine Geheimnummer. Es sind Winkel.",
    schritte: [
      { art: "lies", titel: "Die Dimetrie", min: 4, bild: M + "dimetrie.svg", alt: "Quader in Dimetrie: Breite mit 7 Grad in voller Länge, Tiefe mit 42 Grad in halber Länge", neben: true,
        text: [
          "In der <b>Dimetrie</b> gibt es zwei verschiedene Maßstäbe. Breite und Höhe behalten ihre <b>volle Länge</b>, die Tiefe wird <b>halbiert</b>.",
          "Die Breite steigt nur leicht an, mit <b>7°</b>. Die Tiefe bekommt <b>42°</b>. So sieht man die Vorderseite fast unverzerrt, und das wirkt besonders natürlich.",
          "Such auf deinem Geodreieck: Auf vielen sind 7° und 42° extra markiert, genau für diesen Zweck.",
        ],
        hilfe: ["Merke dir: 7° für die Breite, 42° für die Tiefe, und die Tiefe nur halb."],
      },
      { art: "tabelle", titel: "Wie lang wird die Linie?", min: 5, kopf: ["Kante am Werkstück", "Isometrie", "Dimetrie", "Schrägbild"], info: "Trag ein, wie viele Millimeter lang du jede Kante zeichnest.",
        zeilen: [["Breite 80 mm", "[[80]]", "[[80]]", "80"], ["Höhe 40 mm", "40", "[[40]]", "[[40]]"], ["Tiefe 50 mm", "[[50]]", "[[25]]", "[[25]]"], ["Tiefe 30 mm", "[[30]]", "[[15]]", "15"]],
        hilfe: ["Nur die Tiefe wird verkürzt, und nur in der Dimetrie und im Schrägbild."],
      },
      { art: "werkzeug", titel: "Karls Brücke", min: 3, wort: "Schau zu", name: "vormachen", daten: { raum: { k: TEILE.bruecke, blick: "dim", was: "Nut von unten" }, bild: true } },
      { art: "blatt", blatt: 1, titel: "Zeichne die Brücke", bild: M + "aufgabe-9.svg", alt: "Brücke mit allen Maßen", min: 18, wort: "Am Zeichenbrett", zeichen: "brett", info: "Fürs Plakat. Also bitte besonders sauber.",
        text: ["Zeichne die <b>Brücke</b> in Dimetrie. Alle Maße stehen auf dem Blatt.", "<ol><li>Quader dünn vorzeichnen: 80 breit, 40 hoch, Tiefe 50, also <b>25 mm</b> auf dem Papier</li><li>Nut von unten einzeichnen</li><li>in die Tiefe führen und hinten verbinden</li><li>sichtbare Kanten breit nachziehen</li></ol>"],
        loesung: `<img class="w24-loesung" src="${M}loesung-9.svg" alt="Brücke in Dimetrie">`,
        hilfe: ["Gibt es die Brücke aus dem 3D-Drucker? Dreh sie nur ein kleines Stück: Du siehst fast alles von vorne und wenig von links. So sieht sie auch die Dimetrie.", "So findest du 7°: Leg die Null auf den Startpunkt und dreh das Geodreieck, bis die Marke 7° auf der waagrechten Linie liegt.", "Kontrolliere vor dem Nachziehen: Sind alle Tiefenlinien 25 mm lang oder kürzer?"],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { k: TEILE.bruecke, blick: "dim", a: [0, 0, 0], b: [80, 50, 40], danach: "Das Plakat kann in den Druck." } },
      { art: "spiel", titel: "Drei Raumbilder", min: 5, wort: "Vergleiche", name: "passend", info: "Dreimal dasselbe Teil, aber jedes Mal anders gezeichnet.",
        daten: { runden: [
          { t: "Welches Bild ist die <b>Isometrie</b>?", soll: [0], bilder: ["iso", "dim", "kab"].map(b => ({ k: PROBE, blick: b })), danach: "Links und rechts der gleiche Winkel: 30°." },
          { t: "Welches Bild ist die <b>Dimetrie</b>?", soll: [1], bilder: ["iso", "dim", "kab"].map(b => ({ k: PROBE, blick: b })), danach: "Die Breite steigt nur ganz leicht an, die Tiefe ist kurz." },
          { t: "Eine Dimetrie ist richtig, bei den anderen stimmt die Tiefe nicht. Welche ist richtig?", soll: [1], bilder: [1, 0.5, 0.2].map(t => ({ k: { da: [["q", 0, 60, 0, 40 * t * 2, 0, 40]], weg: [["q", 20, 40, 0, 40 * t * 2, 25, 40]] }, blick: "dim" })), danach: "Das Teil ist 60 breit und 40 tief. Also muss die Tiefe auf dem Papier 20 mm lang sein, ein Drittel der Breite." },
        ] },
        hilfe: ["Isometrie: beide Seiten gleich steil. Dimetrie: eine Seite fast waagrecht. Schrägbild: Vorderseite ganz gerade."],
      },
      { art: "spiel", titel: "Welches Bild wofür?", min: 7, wort: "Ordne zu", name: "bord", info: "Jedes Raumbild hat seine Stärken.",
        daten: { ecke: "Raumbild", kopf: ["Winkel", "So sieht es aus", "Gut, wenn …"],
          zeilen: [["Schrägbild"], ["Isometrie"], ["Dimetrie"]],
          karten: [
            ["0° und 45°", 0, 0], ["Die Vorderseite ist ein gerades Rechteck.", 0, 1], ["… die Form der Vorderseite unverzerrt bleiben soll", 0, 2],
            ["30° und 30°", 1, 0], ["Alle drei Richtungen haben die volle Länge.", 1, 1], ["… man jede Kante direkt nachmessen will", 1, 2],
            ["7° und 42°", 2, 0], ["Die Breite steigt nur ganz leicht an.", 2, 1], ["… das Bild aussehen soll wie ein Foto", 2, 2],
          ],
          ende: "Jetzt kennst du alle drei Raumbilder. Im CAD-Programm genügt später ein Klick, um zwischen ihnen zu wechseln." },
        hilfe: ["Beginne mit den Winkeln. Die hast du alle schon selbst gezeichnet."],
      },
      { art: "blatt", blatt: 2, titel: "Noch ein Plakat", bild: M + "aufgabe-8.svg", alt: "Weiche mit allen Maßen", zusatz: "Für Schnelle",
        text: ["Zeichne die <b>Weiche</b> aus der letzten Stunde noch einmal, diesmal in <b>Dimetrie</b> (zweite Seite).", "Vergleiche beide Bilder: Welches gefällt dir besser? In welchem erkennt man die Nut besser?"],
        loesung: `<img class="w24-loesung" src="${M}loesung-9b.svg" alt="Weiche in Dimetrie">`,
        hilfe: ["70 breit und 40 hoch in voller Länge. Die Tiefe von 50 mm wird zu 25 mm."],
      },
    ],
  },

  // ---------- 10: Drei Freunde, drei Meinungen ----------
  {
    titel: "Drei Freunde, drei Meinungen", bild: "bilder/informatik/i241-10.svg", figur: FIG + "karl.svg", info: "Vorderansicht, Seitenansicht, Draufsicht",
    arbeitsblatt: "IT-2-4-1-10", blattname: "Zeichenblatt", blatttext: "Druck es aus. Das Zeichenbrett brauchst du heute nicht.", material: "Tablet, Bleistift, ein eckiger Gegenstand (Teil aus dem 3D-Drucker, Radiergummi oder Schachtel)",
    start: "Karl steht vor dem neuen Bauteil. „Ein Rechteck mit einer Ecke weniger!“, ruft er. Susi schaut von links: „Quatsch. Ein Rechteck mit einem Strich.“ Von oben gurrt Taube Gurrtrud: „Zwei Rechtecke nebeneinander, das sieht doch jeder.“ Wer von den dreien hat recht?",
    schritte: [
      { art: "lies", titel: "Alle drei haben recht", min: 3, bild: M + "drei-freunde.svg", alt: "Karl schaut von vorne auf ein Bauteil, Susi von links, Gurrtrud von oben",
        text: ["Jeder sieht nur <b>eine Seite</b>. Von vorne ist es die <b style=\"color:#2c7a16\">Vorderansicht</b>, von links die <b style=\"color:#1d7ca1\">Seitenansicht von links</b>, von oben die <b style=\"color:#a5140d\">Draufsicht</b>. Alle drei zusammen beschreiben das Teil genau."],
        hilfe: ["Eine Ansicht ist wie ein Schatten an der Wand: Man sieht Breite und Höhe, aber nicht, was weiter vorne oder weiter hinten liegt."],
      },
      { art: "spiel", titel: "Die Klappkiste", min: 5, wort: "Probier aus", name: "klappkiste", info: "Warum liegt die Draufsicht unten und die Seitenansicht von links rechts? Die Kiste verrät es.",
        daten: { k: quader(50, 40, 40, stufeL(20, 20)) },
        hilfe: ["Schieb den Regler ganz langsam und achte auf eine einzige Ecke. Wohin wandert sie?"],
      },
      { art: "spiel", titel: "Wer sieht was?", min: 10, wort: "Ordne zu", name: "ansichten", info: "Von den sechs Karten passen nur drei. Die Pfeile zeigen, woher man schaut.",
        daten: { runden: [
          { k: quader(60, 40, 40, stufeL(20, 20)), farbe: "seiten", falsch: [[quader(60, 40, 40, stufeR(20, 20)), "va"], [quader(60, 40, 40, nut(20, 20, 20)), "va"], [quader(60, 40, 40), "sa"]], danach: "Karl sieht den Umriss, Susi die Kante der Stufe, Gurrtrud zwei Flächen." },
          { k: quader(60, 40, 30, ["q", 0, 60, 0, 15, 20, 40]), farbe: "seiten", falsch: [[quader(60, 40, 30, ["q", 0, 60, 15, 30, 20, 40]), "sa"], [quader(60, 40, 30, stufeL(20, 20)), "va"], [quader(60, 40, 30, stufeL(20, 20)), "ds"]], danach: "Diese Stufe ist vorne. Deshalb sieht Susi das L und nicht Karl." },
          { k: quader(60, 40, 40, schraegL(25, 25)), falsch: [[quader(60, 40, 40, schraegR(25, 25)), "va"], [quader(60, 40, 40, stufeL(25, 25)), "va"], [quader(60, 40, 40), "ds"]], danach: "Eine Abschrägung sieht von links und von oben aus wie eine gerade Fläche. Schräg ist sie nur von vorne." },
          { k: quader(60, 40, 40, nut(20, 20, 20)), falsch: [[quader(60, 40, 40, stufeL(20, 20)), "sa"], [quader(60, 40, 40, stufeR(20, 20)), "ds"], [quader(60, 40, 40, nutU(20, 20, 20)), "va"]], danach: "Den Boden der Nut sieht man von links nicht. Deshalb ist er gestrichelt." },
        ] },
      },
      { art: "spiel", titel: "Zeichne, was du siehst", min: 13, wort: "Zeichne", name: "raster", info: "Ein Kästchen ist 10 mm breit. Stell dich in Gedanken dorthin, wo der Pfeil beginnt.",
        daten: { runden: [
          ...["va", "sa", "ds"].map((a, i) => ({ t: `Zeichne ${["die <b>Vorderansicht</b>. So sieht Karl das Teil.", "die <b>Seitenansicht von links</b>. So sieht es Susi.", "die <b>Draufsicht</b>. So sieht es Gurrtrud, und unten ist vorne."][i]}`, feld: [10, 8], start: [2, 1], vor: { k: TREPPE, farbe: "seiten", pfeile: [a] },
            soll: { k: TREPPE, blick: a, ort: [[2, 1], [2 + 5, 1], [2, 1]][i], e: 10 }, danach: ["Eine Treppe mit drei Stufen.", "Jede Stufe ist eine Linie. Welche weiter hinten liegt, sieht man nicht.", "Drei Streifen: Von oben sind alle Stufen gleich."][i] })),
          { t: "Neues Teil: Zeichne die <b>Seitenansicht von links</b>. Verdeckte Kanten lässt du noch weg.", feld: [10, 8], start: [2, 1], vor: { k: SESSEL, farbe: "seiten", pfeile: ["sa"] }, soll: { k: SESSEL, blick: "sa", ort: [2 + 5, 1], e: 10 }, danach: "Wie ein Sessel für Riesen." },
          { t: "Dasselbe Teil: Zeichne die <b>Draufsicht</b>.", feld: [10, 8], start: [2, 1], vor: { k: SESSEL, farbe: "seiten", pfeile: ["ds"] }, soll: { k: SESSEL, blick: "ds", ort: [2, 1], e: 10 }, danach: "Unten im Bild ist vorne. Das ist bei jeder Draufsicht so." },
        ] },
        hilfe: ["Überlege zuerst, wie breit und wie hoch die ganze Ansicht ist. Zeichne diesen Rand.", "Überall, wo zwei Flächen verschieden weit weg sind, liegt eine Linie dazwischen."],
      },
      { art: "blatt", blatt: 1, titel: "Drei Ansichten vom Pult", bild: M + "pult.svg", alt: "Tafelschwamm und drei Skizzen: von vorne, von links und von oben", min: 9, info: "Jetzt mit einem echten Gegenstand.",
        text: ["Such dir einen <b>eckigen Gegenstand</b>: ein Teil aus dem 3D-Drucker, einen Radiergummi, eine Schachtel oder deine Brotzeitbox. Leg ihn vor dich und lass ihn so liegen.", "Skizziere auf dem Karopapier, wie er <b>von vorne</b>, <b>von links</b> und <b>von oben</b> aussieht. Freihändig genügt.", "Zeig deine Skizzen jemandem. Findet er den Gegenstand?"],
        hilfe: ["Mach ein Auge zu und geh mit dem Kopf genau auf die Höhe des Gegenstands. Dann siehst du nur noch eine Seite."],
      },
      { art: "aufgaben", titel: "Wer war es?", min: 5,
        aufgaben: [
          ["Ein Teil sieht von vorne, von links und von oben aus wie ein <b>Quadrat</b> ohne Linien darin. Was ist es?", ["eine Pyramide", "*ein Würfel", "ein Quader mit Nut"], "Breite, Höhe und Tiefe sind gleich lang."],
          ["Von oben siehst du ein Quadrat mit zwei <b>Diagonalen</b>. Was liegt da?", ["*eine Pyramide", "ein Würfel", "ein Zelt"], "Die Diagonalen sind die Kanten, die zur Spitze laufen."],
          ["Welche beiden Maße siehst du in der <b>Draufsicht</b>?", ["Breite und Höhe", "Höhe und Tiefe", "*Breite und Tiefe"], "Von oben sieht man nicht, wie hoch etwas ist."],
          ["Zwei Ansichten eines Teils sind immer gleich <b>hoch</b>. Welche?", ["*Vorderansicht und Seitenansicht", "Vorderansicht und Draufsicht", "Seitenansicht und Draufsicht"], "Beide zeigen die Höhe. Deshalb stehen sie nebeneinander."],
        ],
      },
      { art: "spiel", titel: "Für Adleraugen", zusatz: "Für Schnelle", wort: "Ordne zu", name: "ansichten", info: "Jetzt werden die Teile gemein.",
        daten: { runden: [
          { k: quader(60, 40, 40, stufeL(20, 20), ["q", 20, 60, 0, 20, 20, 40]), falsch: [[quader(60, 40, 40, stufeL(20, 20)), "va"], [quader(60, 40, 40, stufeR(20, 20), ["q", 0, 40, 0, 20, 20, 40]), "ds"], [quader(60, 40, 40, ["q", 0, 60, 20, 40, 20, 40]), "sa"]], danach: "Nur noch ein Block bleibt hinten rechts stehen." },
          { k: quader(60, 40, 40, ["q", 20, 40, 0, 20, 0, 40], stufeR(20, 20)), falsch: [[quader(60, 40, 40, nut(20, 20, 20), stufeR(20, 20)), "va"], [quader(60, 40, 40, ["q", 20, 40, 20, 40, 0, 40], stufeR(20, 20)), "ds"], [quader(60, 40, 40), "sa"]], danach: "Die Nut steht hier senkrecht und ist nur von vorne offen." },
        ] },
      },
    ],
  },

  // ---------- 11: Das Dreitafelbild ----------
  {
    titel: "Das Dreitafelbild", bild: "bilder/informatik/i241-11.svg", figur: FIG + "burgi-stift.svg", info: "Drei Ansichten auf einem Blatt",
    arbeitsblatt: "IT-2-4-1-11", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Drei Ansichten auf drei Zetteln, und Burgi hat schon zwei davon verlegt. Den dritten hat sie vermutlich gegessen. Ab heute kommen alle drei Ansichten auf ein Blatt, und jede hat dort ihren festen Platz. Heute im Plan: eine Tribüne für alle, die der Murmel zusehen wollen.",
    schritte: [
      { art: "lies", titel: "Jede Ansicht hat ihren Platz", min: 4, bild: M + "tafelbild.svg", alt: "Dreitafelbild: links oben Vorderansicht, rechts daneben Seitenansicht von links, darunter Draufsicht", neben: true,
        text: [
          "Links oben steht die <b style=\"color:#2c7a16\">Vorderansicht (VA)</b>, rechts daneben die <b style=\"color:#1d7ca1\">Seitenansicht von links (SAvl)</b>, darunter die <b style=\"color:#a5140d\">Draufsicht (DS)</b>.",
          "Weil alle drei zusammengehören, musst du vieles nur <b>einmal messen</b>. Den Rest holst du dir mit dünnen Hilfslinien von der Nachbaransicht.",
          "Die Linie mit <b>45°</b> ist wie ein Spiegel: Sie bringt die Tiefe von der Draufsicht in die Seitenansicht.",
        ],
        hilfe: ["Denk an die Klappkiste: Der Boden klappt nach unten, die rechte Wand nach rechts."],
      },
      { art: "werkzeug", titel: "Die Tribüne", min: 5, wort: "Schau zu", name: "vormachen", info: "Acht Schritte, aber nur vier Maße. Den Rest erledigen die Hilfslinien.", daten: { tafel: { k: TEILE.tribuene, was: "Stufen" }, bild: true, farbe: "seiten" } },
      { art: "blatt", blatt: 1, titel: "Zeichne die Tribüne", bild: M + "aufgabe-11.svg", alt: "Tribüne mit allen Maßen", min: 20, wort: "Am Zeichenbrett", zeichen: "brett", info: "Dein erstes Dreitafelbild. Das Achsenkreuz ist schon auf dem Blatt.",
        text: ["Zeichne das <b>Dreitafelbild der Tribüne</b>. Abstand zu den Achsen: 10 mm.", "<ol><li>Vorderansicht: 60 breit, 45 hoch, dann die beiden Stufen</li><li>Linien nach unten, Tiefe 40 abmessen: Draufsicht</li><li>über die 45°-Linie nach oben: Seitenansicht</li><li>sichtbare Kanten breit nachziehen</li></ol>"],
        loesung: `<img class="w24-loesung" src="${M}loesung-11.svg" alt="Dreitafelbild der Tribüne">`,
        hilfe: ["Gibt es die Tribüne aus dem 3D-Drucker? Halte sie genau auf Augenhöhe und mach ein Auge zu. Dann siehst du nur noch eine Ansicht.", "Zieh von jeder Ecke der Vorderansicht eine dünne Linie nach unten und eine nach rechts.", "Die Seitenansicht ist 40 mm breit, weil sie die Tiefe zeigt, und 45 mm hoch wie die Vorderansicht.", "Blättere zurück und geh Schritt für Schritt mit. Dafür ist das Tablet da."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { k: TEILE.tribuene, tafel: true, a: ["va", [0, 0, 0]], b: ["sa", [0, 0, 45]], danach: "Alle Plätze haben freie Sicht.", fallen: [[118.8, "Zwischen Vorderansicht und Seitenansicht liegen zweimal 10 mm: einer links und einer rechts von der Achse."]] } },
      { art: "spiel", titel: "Eine Ansicht fehlt", min: 9, wort: "Zeichne", name: "raster", info: "Zwei Ansichten genügen, um die dritte zu finden. Hol dir die Maße mit den Augen von nebenan.",
        daten: { runden: [
          { t: "Hier fehlt die <b>Seitenansicht von links</b>.", feld: [14, 12], soll: { k: quader(60, 40, 40, stufeL(20, 20)), tafel: [8, 6], e: 10 }, fehlt: "sa", vor: { k: quader(60, 40, 40, stufeL(20, 20)), farbe: "seiten" }, danach: "Gleich hoch wie die Vorderansicht, gleich tief wie die Draufsicht." },
          { t: "Hier fehlt die <b>Draufsicht</b>. Kein Raumbild mehr!", feld: [14, 12], soll: { k: quader(60, 40, 40, ["q", 0, 60, 0, 20, 20, 40]), tafel: [8, 6], e: 10 }, fehlt: "ds", danach: "Die Stufe liegt vorne, also verläuft die Kante von links nach rechts." },
          { t: "Und hier die <b>Vorderansicht</b>.", feld: [14, 12], soll: { k: quader(60, 40, 40, stufeL(20, 30), stufeL(40, 10)), tafel: [8, 6], e: 10 }, fehlt: "va", danach: "Eine Treppe! In der Draufsicht siehst du, wie breit jede Stufe ist, in der Seitenansicht, wie hoch." },
        ] },
        hilfe: ["Die Höhe steht in der Vorderansicht und in der Seitenansicht. Die Breite steht in der Vorderansicht und in der Draufsicht."],
      },
      { art: "aufgaben", titel: "Wo steht was?", min: 5,
        aufgaben: [
          ["Wo steht die Draufsicht?", ["über der Vorderansicht", "*unter der Vorderansicht", "rechts neben der Vorderansicht"], "Der Boden der Klappkiste klappt nach unten."],
          ["Die Vorderansicht ist 45 mm hoch. Wie hoch ist die Seitenansicht?", "45~45 mm", "Beide zeigen dieselbe Höhe."],
          ["Ein Werkstück ist 60 mm breit, 45 mm hoch und 40 mm tief. Wie breit ist die <b>Seitenansicht</b> auf dem Blatt?", "40~40 mm", "Von links siehst du die Tiefe von der Seite: 40 mm."],
          ["Wozu brauchst du die 45°-Linie?", ["als Verzierung", "*um die Tiefe von der Draufsicht in die Seitenansicht zu übertragen", "um das Blatt zu falten"], "Waagrecht bis zur 45°-Linie, dann senkrecht nach oben."],
        ],
      },
      { art: "lies", titel: "In Amerika ist alles anders", zusatz: "Für Schnelle", bild: M + "methode3.svg", alt: "Links die Anordnung in Europa mit Draufsicht unten, rechts die Anordnung in den USA mit Draufsicht oben", neben: true,
        text: ["In den USA liegt die Draufsicht <b>über</b> der Vorderansicht, und die Ansicht von links steht <b>links</b>. Dort schaut man durch die Wände hindurch wie durch Glas.", "Damit es keine Verwechslung gibt, steht auf Zeichnungen ein kleines Zeichen: ein <b>Kegelstumpf</b>, einmal von der Seite und einmal von vorne."],
        hilfe: ["In Europa heißt es Projektionsmethode 1, in den USA Projektionsmethode 3. Im CAD-Programm kannst du zwischen beiden wählen."],
      },
    ],
  },

  // ---------- 12: Der Geheimgang ----------
  {
    titel: "Der Geheimgang", bild: "bilder/informatik/i241-12.svg", figur: FIG + "mauritz.svg", info: "Verdeckte Kanten im Dreitafelbild",
    arbeitsblatt: "IT-2-4-1-12", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Mauritz hat einen Geheimgang gegraben, quer durch das neue Bauteil. Von vorne sieht man nichts davon. „Perfekt“, flüstert er. „Gar nicht perfekt“, sagt Burgi. „Wie soll ich etwas bauen, das sogar auf der Zeichnung geheim ist?“",
    schritte: [
      { art: "spiel", titel: "Röntgenblick", min: 4, wort: "Dreh und schau", name: "drehteller", info: "Hier siehst du auch die Kanten, die im Holz oder dahinter liegen.",
        daten: { verdeckt: true, teile: [
          { name: "Nut", k: quader(60, 40, 40, nut(20, 20, 20)), t: "Von links verschwindet der <b>Boden der Nut</b> hinter dem Holz. In der Seitenansicht wird er gestrichelt." },
          { name: "Durchbruch", k: quader(60, 40, 40, loch(20, 10, 20, 20)), t: "Von vorne siehst du das Loch. Von links und von oben sind seine <b>vier Kanten</b> verdeckt." },
          { name: "Geheimgang", k: TEILE.geheimgang, t: "Der Gang läuft quer durch. Von den drei Ansichten zeigt nur die <b>von links</b> sein offenes Ende." },
        ] },
        hilfe: ["Dreh jedes Teil so, dass du genau von links schaust. Welche Linien sind gestrichelt?"],
      },
      { art: "spiel", titel: "Mach es sichtbar", min: 11, wort: "Zeichne", name: "raster", info: "Alle breiten Linien stehen schon da. Ergänze die verdeckten Kanten als Strichlinien.",
        daten: { runden: [
          { t: "Die <b>Nut</b>: In welcher Ansicht fehlt etwas?", feld: [14, 12], arten: ["strich", "voll"], vor: { k: quader(60, 40, 40, nut(20, 20, 20)) }, soll: { k: quader(60, 40, 40, nut(20, 20, 20)), tafel: [8, 6], e: 10 }, fehlt: "verdeckt", danach: "Nur eine Linie, aber ohne sie wüsste niemand von links, dass es eine Nut gibt." },
          { t: "Der <b>Durchbruch</b>: Er ist von links und von oben verdeckt.", feld: [14, 12], arten: ["strich", "voll"], vor: { k: quader(60, 40, 40, loch(20, 10, 20, 20)) }, soll: { k: quader(60, 40, 40, loch(20, 10, 20, 20)), tafel: [8, 6], e: 10 }, fehlt: "verdeckt", danach: "Vier Strichlinien: zwei in der Seitenansicht, zwei in der Draufsicht." },
          { t: "Eine <b>Stufe rechts</b>. Von links steht Holz davor.", feld: [14, 12], arten: ["strich", "voll"], vor: { k: quader(60, 40, 40, stufeR(20, 20)) }, soll: { k: quader(60, 40, 40, stufeR(20, 20)), tafel: [8, 6], e: 10 }, fehlt: "verdeckt", danach: "Dieselbe Stufe links wäre eine breite Linie. Es kommt darauf an, was davorsteht." },
          { t: "Jetzt ohne Raumbild: <b>Nut und Durchbruch</b> zusammen.", feld: [14, 12], arten: ["strich", "voll"], soll: { k: quader(60, 50, 40, nut(10, 10, 20), loch(30, 10, 20, 20)), tafel: [8, 6], e: 10 }, fehlt: "verdeckt", danach: "Zwei Linien fallen in der Seitenansicht zusammen: der Boden der Nut und die Decke des Lochs." },
        ] },
        hilfe: ["Geh von jeder Kante in der Vorderansicht waagrecht nach rechts und senkrecht nach unten. Kommt dort schon eine Linie an?"],
      },
      { art: "blatt", blatt: 1, titel: "Der Geheimgang", bild: M + "aufgabe-12.svg", alt: "Bauteil mit Nut und Geheimgang, alle Maße", min: 20, wort: "Am Zeichenbrett", zeichen: "brett", info: "Oben eine Nut, unten der Gang von Mauritz. Alle verdeckten Kanten kommen aufs Papier.",
        text: ["Zeichne das <b>Dreitafelbild</b> mit allen verdeckten Kanten. Die Maße stehen auf dem Blatt.", "<ol><li>Achsenkreuz und 45°-Linie</li><li>Vorderansicht mit Nut</li><li>Draufsicht und Seitenansicht mit Hilfslinien</li><li>der Gang: von links sichtbar, von vorne und von oben verdeckt</li><li>breit nachziehen, verdeckte Kanten stricheln</li></ol>"],
        loesung: `<img class="w24-loesung" src="${M}loesung-12.svg" alt="Dreitafelbild mit Nut und Geheimgang">`,
        hilfe: ["Gibt es das Teil aus dem 3D-Drucker? Schieb einen Bleistift durch den Gang. Wo er im Teil verschwindet, sind die Kanten verdeckt.", "Beginne beim Gang in der Seitenansicht. Dort ist er ein Quadrat: 10 mm breit und 10 mm hoch.", "Hole dir von dort die Höhen für die Vorderansicht und über die 45°-Linie die Tiefen für die Draufsicht.", "Strichlinie: 4 mm Strich, 1 mm Lücke."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { k: TEILE.geheimgang, tafel: true, a: ["ds", [0, 0, 0]], b: ["sa", [0, 0, 40]], danach: "Mauritz ist empört. Jetzt weiß jeder Bescheid." } },
      { art: "spiel", titel: "Burgi prüft wieder", min: 7, wort: "Finde den Fehler", name: "fehler", info: "Ein Azubi, drei Zeichnungen, vier Fehler.",
        daten: { runden: [
          { k: quader(60, 40, 40, nut(20, 20, 15)), tafel: true, falsch: [{ l: [["sa", [0, 0, 25]], ["sa", [0, 40, 25]]], art: "voll", soll: "strich", warum: "Von links steht Holz davor. Der Boden der Nut ist eine verdeckte Kante." }] },
          { k: quader(60, 40, 40, loch(20, 10, 20, 20)), tafel: true, falsch: [{ l: [["ds", [40, 0, 0]], ["ds", [40, 40, 0]]], art: null, soll: "strich", warum: "In der Draufsicht fehlt die zweite Kante des Durchbruchs." }] },
          { k: quader(60, 40, 40, stufeL(20, 20)), tafel: true, t: "Hier sind <b>zwei Fehler</b> versteckt. Klicke auf die falschen Stellen.", falsch: [
            { l: [["ds", [20, 0, 0]], ["ds", [20, 40, 0]]], art: "strich", soll: "voll", warum: "Von oben sieht man die Kante der Stufe. Sie gehört breit." },
            { l: [["sa", [0, 0, 20]], ["sa", [0, 40, 20]]], art: null, soll: "voll", warum: "In der Seitenansicht fehlt die Kante der Stufe." },
          ] },
        ] },
      },
      { art: "spiel", titel: "Alles auf einmal", zusatz: "Für Schnelle", wort: "Zeichne", name: "raster", info: "Zwei ganze Ansichten fehlen, und beide enthalten verdeckte Kanten.",
        daten: { runden: [
          { t: "Ergänze die <b>Seitenansicht von links</b> mit allen Kanten.", feld: [14, 12], arten: ["voll", "strich"], soll: { k: quader(60, 50, 40, stufeR(20, 20), loch(10, 10, 20, 10)), tafel: [8, 6], e: 10 }, fehlt: "sa", vor: { k: quader(60, 50, 40, stufeR(20, 20), loch(10, 10, 20, 10)) }, danach: "Drei Strichlinien in einer Ansicht." },
          { t: "Ergänze die <b>Draufsicht</b> mit allen Kanten.", feld: [14, 12], arten: ["voll", "strich"], soll: { k: quader(60, 50, 40, nutU(20, 20, 20), stufeL(10, 20)), tafel: [8, 6], e: 10 }, fehlt: "ds", vor: { k: quader(60, 50, 40, nutU(20, 20, 20), stufeL(10, 20)) }, danach: "Die Stufe sieht man von oben, die Nut unten nicht." },
        ] },
      },
    ],
  },

  // ---------- 13: Vom Plan zum Körper ----------
  {
    titel: "Vom Plan zum Körper", bild: "bilder/informatik/i241-13.svg", figur: FIG + "burgi-truhe.svg", info: "Dreitafelbilder lesen",
    arbeitsblatt: "IT-2-4-1-13", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %) und spanne es ins Zeichenbrett.", material: "Zeichenbrett, Geodreieck, dünner und dicker Stift",
    start: "Unter den Dielen in Burgis Burg steht eine alte Truhe. Darin liegen vergilbte Pläne von Uroma Walburga, der größten Baumeisterin ihrer Zeit. Lauter Dreitafelbilder, kein einziges Raumbild. Kannst du lesen, was sie gebaut hat?",
    schritte: [
      { art: "lies", titel: "Pläne lesen", min: 3, bild: M + "plan-lesen.svg", alt: "Alter Plan mit drei Ansichten, daneben entsteht das Bauwerk in drei Schritten", neben: true,
        text: [
          "Eine Zeichnung liest du in drei Schritten:",
          "<ol><li><b>Hülle:</b> Lies Breite, Höhe und Tiefe ab. So groß ist der Quader.</li><li><b>Auffällige Ansicht:</b> In welcher Ansicht sieht man die Form am besten? Säge sie aus dem Quader.</li><li><b>Prüfen:</b> Passt dein Körper auch zu den anderen beiden Ansichten?</li></ol>",
        ],
        hilfe: ["Eine Linie in einer Ansicht heißt immer: Hier ändert sich etwas, eine Kante oder eine Stufe."],
      },
      { art: "spiel", titel: "Walburgas Würfelhäuser", min: 13, wort: "Bau nach", name: "wuerfelbau",
        daten: { runden: [
          { plan: ["12"], max: 3, danach: "Ein Turm mit Anbau." },
          { plan: ["21", "10"], max: 3, danach: "Drei Türme und eine freie Ecke." },
          { plan: ["13", "11"], max: 3, danach: "Das war Walburgas Gartenhaus." },
          { plan: ["212", "101"], max: 3, danach: "Ein Tor mit Vorhof." },
          { plan: ["131", "121", "010"], max: 3, danach: "Walburgas Meisterstück: die alte Biberburg." },
        ] },
      },
      { art: "spiel", titel: "Welches Teil ist es?", min: 6, wort: "Lies den Plan", name: "passend", info: "Oben links ist die Vorderansicht, rechts daneben die Seitenansicht von links, unten die Draufsicht.",
        daten: { runden: [
          { t: "Zu welchem Körper gehört dieser Plan?", soll: [2], vor: { tafel: quader(60, 40, 40, stufeL(20, 20)) },
            bilder: [{ k: quader(60, 40, 40, stufeR(20, 20)) }, { k: quader(60, 40, 40, nut(20, 20, 20)) }, { k: quader(60, 40, 40, stufeL(20, 20)) }, { k: quader(60, 40, 40, schraegL(20, 20)) }], danach: "Die Vorderansicht verrät es: Links oben fehlt die Ecke." },
          { t: "Und dieser Plan?", soll: [0], vor: { tafel: quader(60, 40, 40, ["q", 0, 60, 0, 20, 20, 40]) },
            bilder: [{ k: quader(60, 40, 40, ["q", 0, 60, 0, 20, 20, 40]) }, { k: quader(60, 40, 40, ["q", 0, 60, 20, 40, 20, 40]) }, { k: quader(60, 40, 40, stufeL(30, 20)) }, { k: quader(60, 40, 40, ["l", [[0, 40], [0, 20], [20, 40]], 0, 60]) }], danach: "In der Seitenansicht fehlt die Ecke rechts oben. Rechts ist dort vorne." },
          { t: "Der letzte hat verdeckte Kanten.", soll: [1], vor: { tafel: quader(60, 40, 40, ["q", 0, 60, 10, 30, 10, 30]) },
            bilder: [{ k: quader(60, 40, 40, loch(20, 10, 20, 20)) }, { k: quader(60, 40, 40, ["q", 0, 60, 10, 30, 10, 30]) }, { k: quader(60, 40, 40, ["q", 20, 40, 10, 30, 0, 40]) }, { k: quader(60, 40, 40, ["q", 0, 60, 10, 30, 20, 40]) }], danach: "Das Loch sieht man nur in der Seitenansicht. Es geht also von links nach rechts." },
        ] },
        hilfe: ["Such zuerst die Ansicht, die kein einfaches Rechteck ist. Sie verrät am meisten."],
      },
      { art: "blatt", blatt: 1, titel: "Walburgas Tor", bild: M + "aufgabe-13.svg", alt: "Vergilbter Plan mit drei Ansichten des Tors", min: 15, wort: "Am Zeichenbrett", zeichen: "brett", info: "Diesmal andersherum: Der Plan ist da, das Raumbild fehlt.",
        text: ["Auf dem Blatt ist das <b>Dreitafelbild</b> eines alten Tors. Zeichne dazu das <b>Raumbild in Isometrie</b>.", "<ol><li>Maße aus dem Plan lesen</li><li>Quader dünn vorzeichnen</li><li>Stufe und Abschrägung auf der Vorderseite einzeichnen</li><li>in die Tiefe führen, nachziehen</li></ol>"],
        loesung: `<img class="w24-loesung" src="${M}loesung-13.svg" alt="Tor in Isometrie">`,
        hilfe: ["Breite und Höhe stehen in der Vorderansicht, die Tiefe in der Draufsicht.", "Miss im Plan nach, er ist in Originalgröße gezeichnet."],
      },
      { art: "spiel", titel: "Miss nach", min: 2, wort: "Kontrollmaß", name: "kontrollmass", daten: { k: TEILE.tor, blick: "iso", a: [0, 40, 0], b: [60, 0, 20], danach: "Uroma Walburga wäre stolz." } },
      { art: "schloesser", titel: "Die Truhe", min: 5, info: "Ganz unten in der Truhe liegt noch eine kleine Kiste mit fünf Schlössern.",
        aufgaben: [
          ["Wie heißt ein Graben im Holz mit Rand auf beiden Seiten?", "Nut~eine Nut~die Nut", "Zur Seite hin offen wäre es eine Stufe."],
          ["In welchem Winkel steigen die Kanten in der Isometrie an?", "30~30°~30 Grad", "30° nach rechts und 30° nach links."],
          ["Eine Kante ist 36 mm tief. Wie lang ist sie in der Dimetrie?", "18~18 mm", "Die Tiefe wird halbiert."],
          ["Welche Linienart haben verdeckte Kanten?", ["breite Volllinie", "*schmale Strichlinie", "schmale Strichpunktlinie"], "Was man nicht sieht, ist gestrichelt."],
          ["Welche Ansicht steht rechts neben der Vorderansicht?", ["die Draufsicht", "die Ansicht von rechts", "*die Seitenansicht von links"], "Die rechte Wand der Klappkiste zeigt, was man von links sieht."],
        ],
        ende: "Die Kiste springt auf. Darin liegt ein goldener Schlüssel. Er passt in ein Schloss, das du noch nicht kennst.",
      },
      { art: "spiel", titel: "Die verschollenen Pläne", zusatz: "Für Schnelle", wort: "Bau nach", name: "wuerfelbau", info: "Diese Häuser hat seit hundert Jahren niemand mehr nachgebaut.",
        daten: { runden: [
          { plan: ["302", "111", "203"], max: 3, danach: "Vier Türme und ein Hof." },
          { plan: ["1231", "0120", "1001"], max: 3, danach: "Damit bist du offiziell Walburgas Nachfolgerin oder Nachfolger." },
        ] },
      },
    ],
  },

  // ---------- 14: Der Schlüssel zum Glück ----------
  {
    titel: "Der Schlüssel zum Glück", bild: "bilder/informatik/i241-14.svg", figur: FIG + "burgi-schluessel.svg", info: "Dein eigener Schlüsselanhänger",
    arbeitsblatt: "IT-2-4-1-14", blattname: "Zeichenblatt", blatttext: "Druck es in Originalgröße aus (100 %). Heb es gut auf: In Modul 2.4.2 baust du daraus ein 3D-Modell, das man sogar ausdrucken kann.", material: "Zeichenbrett, Geodreieck, Bleistift, dünner und dicker Stift",
    start: "Die Murmelbahn ist fast fertig. Am Zieltor hängt ein Schloss, und zur Eröffnung bekommt jede und jeder aus dem Baubüro einen Schlüssel. Nur der Anhänger fehlt noch. Den entwirfst du selbst, von der ersten Skizze bis zur fertigen Zeichnung.",
    schritte: [
      { art: "lies", titel: "Dein Auftrag", min: 3, bild: M + "anhaenger.svg", alt: "Goldener Schlüssel an einem Ring, daneben ein leerer Anhänger mit Fragezeichen", neben: true,
        text: [
          "Entwirf einen <b>Schlüsselanhänger</b>. Burgi hat nur vier Bedingungen:",
          "<ul><li>höchstens <b>60 mm breit und 40 mm hoch</b>, Dicke <b>t = 5</b></li><li>ein <b>Durchbruch</b> für den Ring, mindestens 5 × 5 mm und 5 mm vom Rand entfernt</li><li>mindestens <b>zwei</b> weitere Veränderungen: Stufe, Nut oder Abschrägung</li><li>nur <b>gerade Kanten</b></li></ul>",
        ],
        hilfe: ["Ideen: der erste Buchstabe deines Namens, ein Haus, ein Pfeil, ein Pokal, ein Fisch, ein Roboterkopf."],
      },
      { art: "spiel", titel: "Welcher Entwurf darf in die Werkstatt?", min: 5, wort: "Prüfe", name: "passend", info: "Karl war schon fleißig. Leider liest er Bedingungen nie bis zum Ende.",
        daten: { runden: [
          { t: "Bei welchem Entwurf ist das Loch für den Ring <b>richtig</b>?", soll: [2], bilder: ANHAENGER.loch.map(a => ({ flach: a })), nein: { 0: "Dieses Loch ist nur 2 mm vom Rand entfernt. Es reißt aus.", 1: "Durch dieses Loch passt kein Ring.", 3: "Hier fehlt das Loch." }, danach: "Genug Platz für den Ring und genug Holz drum herum." },
          { t: "Welche Entwürfe erfüllen <b>alle vier Bedingungen</b>?", soll: [0, 3], bilder: ANHAENGER.alle.map(a => ({ flach: a })), danach: "Der zweite ist zu breit, der dritte hat außer dem Loch nur eine Veränderung." },
        ] },
        hilfe: ["Prüfe eine Bedingung nach der anderen: Größe, Loch, Veränderungen, gerade Kanten."],
      },
      { art: "blatt", blatt: 1, titel: "Drei Ideen in sechs Minuten", bild: M + "ideen.svg", alt: "Drei Skizzen: ein Pfeil, ein Haus mit grünem Haken und der Buchstabe E", min: 6, info: "Freihand, schnell und ohne Radiergummi.",
        text: ["Skizziere auf dem Blatt <b>drei verschiedene Ideen</b>. Jede bekommt nur zwei Minuten.", "Zeig sie deinem Nachbarn. Welche gefällt ihm am besten, und warum? Kreuze deine Lieblingsidee an."],
        hilfe: ["Keine Idee? Nimm die Rasterskizzen aus Stunde 3 und verändere sie, bis es deine eigene Form ist."],
      },
      { art: "blatt", blatt: 2, titel: "Die Rasterskizze", bild: M + "anhaenger-raster.svg", alt: "Anhänger in Form eines Hauses auf Karopapier, mit Symmetrielinie und zwei Maßen", min: 9, info: "Jetzt bekommt deine Idee Maße. Ein Kästchen ist 5 mm breit.",
        text: ["Zeichne deine Lieblingsidee sauber auf das <b>Karopapier</b>. Leg jede Ecke auf einen Punkt des Rasters.", "Schreib die wichtigsten <b>Maße</b> dazu: Breite, Höhe, Größe und Lage des Lochs.", "Ist sie symmetrisch? Dann zeichne auch die <b>Symmetrielinie</b> ein."],
        hilfe: ["Höchstens 12 Kästchen breit und 8 Kästchen hoch.", "Das Loch ist mindestens 1 Kästchen groß und mindestens 1 Kästchen vom Rand entfernt."],
      },
      { art: "blatt", blatt: 3, titel: "Das Dreitafelbild", bild: M + "anhaenger-tafel.svg", alt: "Dreitafelbild eines Anhängers in Form eines Hauses", min: 13, wort: "Am Zeichenbrett", zeichen: "brett", info: "Der Plan, nach dem später gebaut wird.",
        text: ["Zeichne am Zeichenbrett das <b>Dreitafelbild</b> deines Anhängers in Originalgröße, mit allen verdeckten Kanten.", "Die Tiefe ist überall 5 mm. Seitenansicht und Draufsicht sind deshalb nur schmale Streifen."],
        hilfe: ["Beginne mit der Vorderansicht. Sie sieht genauso aus wie deine Rasterskizze.", "Zieh von jeder Ecke Hilfslinien nach unten und nach rechts. Verdeckte Kanten werden Strichlinien."],
      },
      { art: "check", titel: "Prüfen und tauschen", min: 4, info: "Tauscht die Blätter. Du bist jetzt die Werkstatt.",
        liste: ["Der Anhänger ist höchstens 60 mm breit und 40 mm hoch.", "Das Loch ist groß genug und weit genug vom Rand entfernt.", "Es gibt mindestens zwei weitere Veränderungen.", "Vorderansicht, Seitenansicht und Draufsicht passen zusammen.", "Verdeckte Kanten sind Strichlinien.", "Ich könnte den Anhänger bauen, ohne noch etwas zu fragen."],
      },
      { art: "aufgaben", titel: "Bereit für den Computer?", min: 5, info: "In Modul 2.4.2 zeichnest du mit dem CAD-Programm Onshape. Das meiste kannst du schon.",
        aufgaben: [
          ["Im CAD-Programm beginnt jedes Teil mit einer <b>Skizze</b>. Welche Ansicht deines Anhängers nimmst du dafür?", ["*die Vorderansicht", "die Seitenansicht", "die Draufsicht"], "Die Vorderansicht zeigt die ganze Form. Danach gibst du ihr nur noch eine Dicke."],
          ["Aus der flachen Skizze wird im Computer ein Körper. Welches Maß fehlt dafür noch?", ["die Farbe", "*die Tiefe", "der Winkel"], "Bei deinem Anhänger sind das 5 mm. Diesen Schritt nennt man Extrusion."],
          ["Ein <b>3D-Drucker</b> baut den Anhänger Schicht für Schicht von unten nach oben auf. Wie legst du ihn am besten auf die Druckplatte?", ["auf eine schmale Kante", "*flach auf die große Vorderseite", "schräg, damit er schneller fertig wird"], "So liegt er sicher auf, und nichts hängt in der Luft."],
          ["Wer heute technische Zeichnungen zum Beruf macht, lernt …", ["Technische Zeichnerin oder Technischer Zeichner", "*Technische Produktdesignerin oder Technischer Produktdesigner", "Kunstmalerin oder Kunstmaler"], "So heißt der Beruf seit 2011. Die Ausbildung dauert dreieinhalb Jahre. Für Gebäudetechnik gibt es Technische Systemplaner, für Häuser und Straßen Bauzeichner."],
        ],
      },
      { art: "blatt", blatt: 4, titel: "Dein Anhänger fürs Plakat", bild: M + "anhaenger-raum.svg", alt: "Derselbe Anhänger als Schrägbild, in Isometrie und in Dimetrie", zusatz: "Für Schnelle", info: "Welches Raumbild passt am besten?",
        text: ["Zeichne deinen Anhänger auch als <b>Raumbild</b>. Such dir aus, ob du ihn als Schrägbild, in Isometrie oder in Dimetrie zeichnest.", "Tipp von Burgi: Bei flachen Teilen sieht das Schrägbild oft am besten aus, weil die Vorderseite unverzerrt bleibt."],
        hilfe: ["Schrägbild: Vorderansicht zeichnen, dann von jeder Ecke 2,5 mm schräg nach hinten."],
      },
    ],
  },
]);
}

/* Grundwissentest Mathematik 9, Zweig II und III: Termin, Ablauf und die echten Tests (Seite grundwissentest-9-ii.html)

   Jedes Jahr im Herbst:
   Neuer Termin   bei termin eintragen, als "Jahr-Monat-Tag". Steht dort nur "Jahr-Monat", zeigt die Seite „Ende“ des
                  Monats an und schreibt dazu, dass der genaue Tag noch fehlt. zuletzt ist der Tag des letzten Tests.
   Neuer Test     bei TESTS oben einen Block einfügen, am einfachsten den letzten kopieren.

   So ist ein Test aufgebaut:
   angabe, loesung   Dateien beim ISB, der Anfang der Adresse steht in ISB_JST
   video             [Nummer bei YouTube, Name des Kanals], ohne Video weglassen. Mehrere Videos: [[…], […]]
   alt               true: Test nach dem alten Lehrplan
   seiten            vier Seiten, jede ist eine Liste mit Aufgaben
   Eine Aufgabe ist [Nummer, Thema, So geht’s, Stelle im Video, welches Video]. Sie bringt immer einen Punkt. Die letzte Zahl
   braucht man nur ab dem zweiten Video.
   Thema             Nummer der Kachel zum Üben (1 bis 9), 0 für Stoff, den man bis Klasse 8 nicht mehr lernt. Dann steht
                     statt „So geht’s“ nur sein Name. z: geübt wird auf einer anderen Seite, siehe sonst

   Kurzschreibweisen in den Texten: {3/4} Bruch, {3|7} Vektor, {AB} Pfeil, {8 1; −2 6} Determinante

   Aufgaben des ISB werden nur verlinkt, nicht abgeschrieben. Die Erklärungen sind selbst geschrieben. */

const ISB_JST =
  "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Grundwissenstests_Mathematik/";

const JST = {
  id: "m92",
  titel: "Grundwissentest",
  wer: "Für alle aus Zweig II und III, die in die 9. Klasse kommen",
  termin: "2027-09",
  zuletzt: "29. September 2026",
  gesamt: 23,
  bis: 8,
  punkte: [
    "Du hast 45 Minuten für etwa 20 kurze Aufgaben. Meistens gibt es zusammen 23 Punkte.",
    "Es kommt dran, was du in der 7. und 8. Klasse gelernt hast, zum Beispiel Geraden, Terme und Bruchgleichungen.",
    "Taschenrechner und Formelsammlung bleiben in der Tasche. Du brauchst Zirkel, Geodreieck und einen spitzen Bleistift.",
    "Es gibt nur ganze Punkte, bei fast jeder Aufgabe genau einen. Rechne also jede Aufgabe zu Ende.",
    "Ob deine Schule mitmacht und wie der Test für deine Note zählt, sagt dir deine Lehrkraft.",
  ],
  // Notenschlüssel aus dem Lösungsmuster: [ab so vielen Punkten, Note]
  schluessel: "Notenschlüssel des ISB von 2024",
  noten: [
    [19, 1],
    [15, 2],
    [11, 3],
    [7, 4],
    [4, 5],
    [0, 6],
  ],
  // Aufgaben, die man auf einer anderen Seite übt: Kürzel: [Name, Adresse]
  sonst: {
    z: ["Runden und Teiler", "grundwissentest-7.html#m7-4"],
  },
  mehr: [
    [
      "Alle Grundwissentests",
      "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/grundwissentests-mathematik/",
    ],
  ],
};

// Die Kacheln zum Üben: 1-geraden-ii.js bis 9-daten.js fügen sich hier ein
const JST_UEBEN = [];

const TESTS = {
  // ---------- 2026 ----------
  2026: {
    angabe: "2026/2026__GWT_M_9II_III_Angabe.pdf",
    loesung: "2026/2026__GWT_M_9II_III_Loesung.pdf",
    seiten: [
      [
        [
          "1a",
          1,
          "Die Gerade geht durch den Ursprung. Von dort geht es 2 nach rechts und 1 nach unten, also m = −{1/2} und y = −0,5x.",
        ],
        ["1b", 1, "Geh vom Ursprung 1 nach rechts und 2 nach oben. Dort liegt der zweite Punkt der Geraden."],
        ["2", 1, "Nimm beide Steigungen mal: −0,25 · 4 = −1. Dann stehen die Geraden senkrecht aufeinander."],
        [
          "3a",
          2,
          "Beide Glieder sind durch 3x² teilbar: 6x³ : 3x² = 2x und 9x²y : 3x² = 3y. Also 3x² · (2x − 3y).",
        ],
        ["3b", 2, "0,5x · 8x = 4x² und 0,5x · 3y = 1,5xy. Also 4x² − 1,5xy."],
        ["4", 6, "Rechne den Mittelpunkt aus: x = (−2 + 16) : 2 = 7. Bei M steht aber eine 9."],
        ["5", 3, "Löse rechts die Klammer auf: 2x + 4. Auf beiden Seiten − 2x und + 5 ergibt x = 9."],
        [
          "6",
          7,
          "Alle Kanten sind gleich lang. Also ist das Dreieck BCS gleichseitig, und jeder Winkel hat 60°.",
        ],
      ],
      [
        [
          "7",
          6,
          "Richtig wäre 2 nach rechts und 1 nach unten. Gezeichnet ist 1 nach links und 2 nach oben, die Koordinaten sind also vertauscht.",
        ],
        ["8", 2, "Die Klammer wird 0 für x = −5. Vor ihr steht ein Plus, also ist −1 der kleinste Wert."],
        [
          "9",
          4,
          "B und D sind beide 4 cm von A und 2,5 cm von C entfernt. Zeichne diese zwei Kreise, sie schneiden sich in B und D.",
        ],
        [
          "10a",
          2,
          "Nimm jedes Glied mit jedem mal: 1,5x · 3x, 1,5x · 8, y · 3x und y · 8. Das ergibt 4,5x² + 12x + 3xy + 8y.",
        ],
        ["10b", 2, "Zweite binomische Formel: (3x)² − 2 · 3x · 2 + 2² = 9x² − 12x + 4."],
        ["11", 3, "Der Nenner darf nicht 0 werden. x · (x − 3) ist 0 für x = 0 und für x = 3."],
      ],
      [
        [
          "12",
          2,
          "Der Radius x ist zugleich die Breite vom Rechteck, die Länge ist der Durchmesser 2x. Also A = 2x · x = 2x².",
        ],
        ["13", 6, "Schreib beide Pfeile in die Determinante {3 1; 1 2}. Über Kreuz: 3 · 2 − 1 · 1 = 5."],
        [
          "14",
          4,
          "Der längeren Seite liegt der größere Winkel gegenüber. Hier ist b länger als a, aber β kleiner als α. Das geht nicht.",
        ],
        ["15", 4, "Jeder Punkt der Mittelsenkrechten ist von A und von B gleich weit entfernt."],
      ],
      [
        [
          "16₁",
          5,
          "α: Im Dreieck BEF liegt bei E der Scheitelwinkel mit 120°. Für die zwei gleichen Basiswinkel bleiben 60°, also je 30°.",
        ],
        ["16₂", 5, "β: Der Nebenwinkel zu 110° hat 70°. β ist sein Stufenwinkel und deshalb gleich groß."],
        [
          "17",
          9,
          "Nach Rot kommt kein zweites Rot, nach Blau kein zweites Blau. Nur Gelb gibt es doppelt: 1 blaue, 1 rote, 2 gelbe.",
        ],
        [
          "18",
          9,
          "4 Stunden an 5 Tagen sind zusammen 20. Bis Donnerstag sind es schon 6 + 3 + 4 + 5 = 18, es bleiben 2.",
        ],
      ],
    ],
  },

  // ---------- 2025 ----------
  2025: {
    angabe: "2025/2025_GWT_Mathematik_9_II_Angabe.pdf",
    loesung: "2025/2025_GWT_Mathematik_9_II_Loesung.pdf",
    video: ["HMtW1Z_JjQo", "Mathe Macht Spass KIS"],
    seiten: [
      [
        [
          "1a",
          1,
          "Geh vom Ursprung 2 nach rechts und 3 nach oben. Die Gerade geht durch diesen Punkt und den Ursprung.",
          "0:55",
        ],
        ["1b", 1, "Die Steigung ist y geteilt durch x: −1 : 3. Also y = −{1/3}x.", "2:34"],
        [
          "2",
          3,
          "Am Anfang sind es 80 €, jeden Monat kommen 20 € dazu: 80 + 20x. Das soll 300 ergeben.",
          "7:55",
        ],
        [
          "3a",
          2,
          "2x steckt in beiden Gliedern: 2x²y : 2x = xy und 2x : 2x = 1. Also 2x · (xy + 1).",
          "9:18",
        ],
        [
          "3b",
          2,
          "Durch 0,5 teilen ist dasselbe wie mal 2. Aus 4x wird 8x, aus 1,5 wird 3: 0,5 · (8x − 3).",
          "10:35",
        ],
        ["4", 6, "Zusammenzählen und halbieren: x = (−2 − 5) : 2 = −3,5 und y = (7 − 7) : 2 = 0.", "11:06"],
        ["5", 3, "Rechts steht ausmultipliziert x² + x. Das x² fällt weg: 2x − 1 = x, also x = 1.", "12:45"],
        [
          "6",
          8,
          "Indirekt proportional heißt: x · y ist immer gleich, hier 24. Zu 1,5 gehört also 24 : 1,5 = 16.",
          "13:58",
        ],
      ],
      [
        [
          "7",
          4,
          "Bei einer Raute sind alle Seiten gleich lang. Zeichne um A und um C je einen Kreis mit 5 cm, sie schneiden sich in B und D.",
          "17:33",
        ],
        ["8", 2, "(2x + 1)² = 4x² + 4x + 1. Die 4x fallen weg, es bleibt 4x² + 1.", "20:50"],
        [
          "9",
          2,
          "Vor der Klammer steht ein Minus. Der Wert 8 ist also der größte und nicht der kleinste.",
          "22:05",
        ],
        [
          "10",
          7,
          "[AC] liegt auf der Schrägbildachse und bleibt gleich lang. [BD] zeichnest du halb so lang und unter 45°, S liegt senkrecht über der Mitte.",
          "25:45",
        ],
        [
          "11",
          8,
          "In 12 Stunden laufen 12 · 4 = 48 m³ hinein. Das ist ein Viertel von 192 m³, also 25 %.",
          "29:26",
        ],
      ],
      [
        [
          "12",
          3,
          "Die neue Wiese ist in beide Richtungen 2 m kürzer: (x − 2)². Alt minus neu sind 60 m².",
          "31:28",
        ],
        [
          "13",
          3,
          "Die −3 ist schon durch x + 3 verboten. Damit auch die 0 verboten ist, muss der zweite Nenner bei x = 0 null werden. Das passt nur bei 2x.",
          "33:10",
        ],
        ["14", 3, "Über Kreuz malnehmen: x + 2 = 4 · 5 = 20, also x = 18.", "35:35"],
        [
          "15",
          8,
          "Miss die Höhe: 2,5 cm. In Wirklichkeit ist sie 500-mal so lang: 1250 cm = 12,5 m.",
          "37:35",
        ],
        [
          "16",
          8,
          "Ein Strandtuch ist etwa 2 m lang. Damit sind die parallelen Seiten ungefähr 6 m und 5 m, die Höhe 4 m: {1/2} · (6 + 5) · 4 = 22 m².",
          "39:10",
        ],
      ],
      [
        [
          "17",
          6,
          "In den Spalten der Determinante stehen die beiden Pfeile von P aus: {3|1} und {2|2}. Zeichne sie ein und ergänze zum Parallelogramm.",
          "43:31",
        ],
        [
          "18",
          8,
          "Bei gleichem Flächeninhalt ist x · y immer gleich. Der Graph ist eine Kurve, die fällt und nie eine Achse berührt.",
          "47:25",
        ],
        ["19a", 5, "α = 180° − 60° − 20° = 100°. Bei parallelen Geraden müssten es 80° sein.", "49:55"],
        [
          "19b",
          5,
          "Im Dreieck liegen 60° (Scheitelwinkel) und 80°. Für den dritten Winkel bleiben 40°, sein Nebenwinkel β hat 140°.",
          "50:59",
        ],
        ["20", 9, "Zusammen sind es 30 Kinder. {12/30} = {40/100} = 40 %.", "51:35"],
      ],
    ],
  },

  // ---------- 2024 ----------
  2024: {
    angabe: "2024/2024_GWT_Mathe_9_II_Angabe.pdf",
    loesung: "2024/2024_GWT_Mathe_9_II_Loesung.pdf",
    seiten: [
      [
        ["1", 1, "Die Gerade steigt und geht durch (3 | 2). Die Steigung ist y geteilt durch x, also {2/3}."],
        ["2", 1, "Bei der Nullstelle ist y = 0. Aus 0 = x − 4 folgt x = 4."],
        ["3", 1, "Die Steigungen müssen malgenommen −1 ergeben. Das passt nur bei {1/5} · (−5) = −1."],
        ["4₁", 2, "Im ersten Kästchen steht 1, denn 5ab · 1 = 5ab."],
        ["4₂", 2, "Im zweiten Kästchen steht das Produkt 5ab · 3a = 15a²b."],
        [
          "5",
          4,
          "Der längeren Seite a = 7 cm liegt der große Winkel α = 100° gegenüber, das passt. Bei den anderen stimmt die Winkelsumme nicht, oder die Seiten sind zu kurz.",
        ],
      ],
      [
        ["6", 3, "Das x² fällt auf beiden Seiten weg: 2x + 1 = −x − 2. Dann 3x = −3, also x = −1."],
        [
          "7",
          4,
          "Trag in A den Winkel 50° an und darauf 3 cm ab, das ergibt D. Die Gegenseiten sind parallel und gleich lang.",
        ],
        ["8", 2, "x² + 6x + 9 und x² − 9 ergeben zusammen 2x² + 6x."],
        ["9", 6, "Spitze minus Fuß: −7 − (−5) = −2 und 3 − 0 = 3."],
        [
          "10",
          2,
          "Vor der Klammer steht ein Minus, also gibt es ein Maximum. Ist die Klammer 0, bleiben 50 cm² übrig.",
        ],
        [
          "11",
          6,
          "Großes Quadrat minus kleines: 64 − 4 = 60 cm². Das sind vier gleiche Trapeze, jedes hat 15 cm².",
        ],
        ["12", 6, "Determinante: 2 · 3 − 1 · (−2) = 8. Davon die Hälfte sind 4 FE."],
      ],
      [
        [
          "13",
          7,
          "Hol dir die wahren Längen von [BC], [BS] und [CS] aus dem Schrägbild oder aus einem Hilfsdreieck. Dann konstruierst du das Dreieck aus drei Seiten.",
        ],
        ["14", 3, "Für x = −3 wird der Nenner 0, und durch 0 darf man nicht teilen."],
        ["15", 3, "Über Kreuz malnehmen: 6 − x = x. Also 2x = 6 und x = 3."],
        ["16", 4, "Nur gleichschenklige Trapeze haben eine Symmetrieachse. „Jedes Trapez“ ist also falsch."],
        ["17", 8, "Der Raum hat 5 · 4 · 2 = 40 m³. 20 % davon sind ein Fünftel: 8 m³."],
      ],
      [
        [
          "18",
          8,
          "Von A nach B fallen zwei gleich lange Stücke weg, das sind 27 − 21 = 6 km. Von B nach C noch einmal so viel: 21 − 6 = 15 km.",
        ],
        ["19", 9, "240 von 720 Stimmen sind ein Drittel. Ein Drittel von 360° sind 120°."],
        [
          "20₁",
          5,
          "α: Im rechtwinkligen Dreieck liegen noch 90° und 42°. Es bleiben 180° − 90° − 42° = 48°.",
        ],
        [
          "20₂",
          5,
          "β: Der Stufenwinkel zu 42° ist Außenwinkel am Dreieck ABC. Also 42° = 22° + β und β = 20°.",
        ],
        ["21", 9, "Gerade Zahlen sind 2, 4 und 6. Zähle die Striche darunter: 3 + 3 + 3 = 9."],
      ],
    ],
  },

  // ---------- 2023 ----------
  2023: {
    angabe: "2023/2023_GWT_Mathe_9_II_Angabe.pdf",
    loesung: "2023/2023_GWT_Mathe_9_II_Loesung.pdf",
    video: [
      ["g0edU6LA_hg", "So_Freunde_der_gepflegten"],
      ["14FgIf1QT7A", "So_Freunde_der_gepflegten"],
      ["ti-o5mMotfI", "So_Freunde_der_gepflegten"],
    ],
    seiten: [
      [
        [
          "1a",
          1,
          "Geh vom Ursprung 3 nach rechts und 1 nach oben. Verbinde diesen Punkt mit dem Ursprung.",
          "0:45",
        ],
        [
          "1b",
          1,
          "Setz x = 4 ein: −0,25 · 4 = −1. Das ist der y-Wert von P, also liegt P auf der Geraden.",
          "2:05",
        ],
        ["2", 2, "6ac³ : 3ac² = 2c und 27a²c² : 3ac² = 9a. In der Klammer steht 2c − 9a.", "3:06"],
        [
          "3",
          2,
          "Gleiche Basis: Beim Malnehmen zählst du die Exponenten zusammen, also x² · x³ = x⁵.",
          "5:30",
        ],
        ["4", 3, "2 · (3x + x²) = 6x + 2x². Das 2x² fällt weg: 6x = x + 10, also x = 2.", "6:54"],
        [
          "5",
          4,
          "Die Achse AC halbiert α und γ. Trag bei A nach beiden Seiten 40° an und bei C nach beiden Seiten 25°.",
          "8:50",
        ],
        ["6", 2, "(x + 3)² = x² + 6x + 9. Mit den 4x dazu sind es x² + 10x + 9.", "12:00"],
      ],
      [
        ["7", 6, "Von A aus gehst du den Pfeil entlang: 1 + 2 = 3 und −2 + 3 = 1. Also B(3 | 1).", "14:36"],
        [
          "8",
          2,
          "Die Klammer wird 0 für x = 3. Davor steht ein Plus, also ist −1 der kleinste Wert.",
          "15:45",
        ],
        [
          "9",
          8,
          "Länge und Breite sind zusammen 15 m, und die Länge ist doppelt so groß: 10 m und 5 m. Das sind 50 m².",
          "17:55",
        ],
        ["10", 7, "Miss nach: Der Verzerrungswinkel ist im Bild 45°. Gefordert waren 60°.", "20:00"],
        ["11", 4, "Zwei Halbgeraden, gleicher Abstand: Das ist die Winkelhalbierende.", "23:10"],
      ],
      [
        [
          "12",
          6,
          "Die Pfeile gehen vom Ursprung zu P und zu Q. Gegen den Uhrzeigersinn kommt zuerst P(4 | 1), dann Q(1 | 2): {4 1; 1 2}.",
          "0:12",
          2,
        ],
        ["13", 3, "Der Nenner soll nur für x = 3 null werden. Das passt zum Beispiel bei x − 3.", "2:05", 2],
        ["14", 3, "Über Kreuz malnehmen: x − 2 = 12, also x = 14.", "3:28", 2],
        [
          "15",
          4,
          "[AB] ist 8 cm lang. Für 12 cm² muss die Höhe 3 cm sein. Dort, wo sie den Thaleskreis trifft, liegt C.",
          "4:45",
          2,
        ],
        [
          "16",
          7,
          "Ein Würfel mit 8 cm³ hat 2 cm lange Kanten. Der Karton ist also 6 cm lang, 4 cm breit und 2 + 1 = 3 cm hoch: 72 cm³.",
          "7:42",
          2,
        ],
        [
          "17",
          8,
          "Ausgegeben sind 75 % von 160 €, also 120 €. Das Hemd ist ein Teil, die Jeans zwei: 120 : 3 · 2 = 80 €.",
          "10:18",
          2,
        ],
      ],
      [
        [
          "18",
          8,
          "20 % sind 120 m, die ganze Brücke ist 600 m lang. Der längste Pfeiler ist im Bild ein Drittel davon: 200 m.",
          "14:15",
          2,
        ],
        [
          "19",
          9,
          "D hat 5 Meisterschaften. B und C haben zusammen 2 + 7 = 9, die Hälfte davon sind nicht 5.",
          "0:10",
          3,
        ],
        [
          "20₁",
          5,
          "α: 50° ist Außenwinkel an einem Dreieck mit den Winkeln α und 30°. Also α = 50° − 30° = 20°.",
          "2:35",
          3,
        ],
        [
          "20₂",
          5,
          "β: Weil M die Mitte ist und [BM] senkrecht steht, ist ABC gleichschenklig. Bei C sind es auch 50°, und β ist der Wechselwinkel dazu.",
          "2:35",
          3,
        ],
        ["21", 9, "Kopf kam 7-mal bei 10 Würfen: {7/10}.", "4:32", 3],
      ],
    ],
  },

  // ---------- 2022 ----------
  2022: {
    angabe: "2022/_A__2022_GWT_Mathe_9_II_Angabe.pdf",
    loesung: "2022/_B__2022_GWT_Mathe_9_II_Loesung.pdf",
    video: ["HQlDCIp6HSw", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Vom Ursprung geht es 2 nach rechts und 3 nach oben: m = {3/2}, also y = 1,5x.", "1:30"],
        [
          "1b",
          1,
          "Senkrecht heißt: Kehrbruch und anderes Vorzeichen. Aus −{1/2} wird 2, also y = 2x.",
          "4:58",
        ],
        [
          "2",
          4,
          "Alle Seiten sind so lang wie [AB]. Zeichne um A und um B je einen Kreis mit dieser Länge.",
          "8:24",
        ],
        ["3₁", 2, "Hinten steht 9a³b. Geteilt durch 3a sind das 3a²b.", "10:35"],
        ["3₂", 2, "3a · (−2a) = −6a².", "10:35"],
        ["4", 3, "3x² + 3x − 3x² ist 3x. Aus 3x = x + 4 wird 2x = 4, also x = 2.", "12:17"],
      ],
      [
        ["5", 2, "(2x + 5)² = 4x² + 20x + 25. Die 25 fällt weg: 4x² + 20x.", "13:50"],
        ["6", 6, "Spitze minus Fuß: 1 − (−2) = 3 und 5 − 3 = 2.", "16:00"],
        [
          "7",
          2,
          "Der Umfang ist x + x + 2x + 2x = 6x. 2x · (2 + x) ergibt 4x + 2x² und passt nicht.",
          "17:15",
        ],
        [
          "8",
          4,
          "Zeichne eine Parallele im Abstand 2 cm und trag bei B 70° an, das ergibt C. Bei A machst du es spiegelverkehrt.",
          "18:29",
        ],
        [
          "9",
          6,
          "Die Pfeile gehen von P nach Q und von P nach R: {2|−1} und {4|1}. Sie sind die Spalten der Determinante.",
          "20:30",
        ],
        [
          "10",
          7,
          "In 15 Stunden sind es 15 · 20 = 300 m³. Der Boden hat 20 · 10 = 200 m². 300 : 200 = 1,5 m.",
          "24:20",
        ],
      ],
      [
        ["11", 3, "Der Nenner x − 4 darf nicht 0 sein, also ist die 4 verboten.", "27:10"],
        ["12", 3, "Über Kreuz malnehmen: 6x = 5x + 5, also x = 5.", "27:58"],
        [
          "13",
          7,
          "[AB] ist 4 cm lang. [BC] liegt nach hinten und ist im Bild nur halb so lang gezeichnet, in Wirklichkeit also 3 cm. 4 · 3 = 12 cm².",
          "28:50",
        ],
        [
          "14",
          2,
          "Minimum heißt: Plus vor der Klammer. Die Klammer wird 0 für x = 2, und dahinter steht + 7: (x − 2)² + 7.",
          "31:00",
        ],
        ["15", 8, "50 € + 5 € = 55 €. Die 10 % danach sind aber 5,50 €, also nur noch 49,50 €.", "33:15"],
      ],
      [
        [
          "16",
          8,
          "B liegt 3 m · 120 = 360 m hoch. Im Bild ist B 1,5-mal so hoch wie A, also liegt A bei 360 : 1,5 = 240 m.",
          "36:10",
        ],
        ["17", 8, "x · y ist immer 6 · 4 = 24. Also 24 : 8 = 3.", "40:01"],
        [
          "18",
          4,
          "Zwei Seiten sind zusammen immer länger als die dritte. Keine Seite kann also die Hälfte vom Umfang erreichen: kürzer als 12 cm.",
          "41:20",
        ],
        [
          "19₁",
          5,
          "α: An der Geraden h liegen bei A 30°, 90° und der Rest: 60°. α ist der Wechselwinkel dazu.",
          "42:50",
        ],
        [
          "19₂",
          5,
          "β: Die beiden Basiswinkel haben je 30° (Scheitelwinkel). Also 180° − 30° − 30° = 120°.",
          "42:50",
        ],
        ["20", 9, "12,5 % sind ein Achtel. 200 : 8 = 25.", "46:40"],
      ],
    ],
  },

  // ---------- 2021 ----------
  2021: {
    angabe: "2021/2021_gwt_mathe_9_ii_angabe.pdf",
    loesung: "2021/2021_gwt_mathe_9_ii_loesung.pdf",
    video: ["uBNjVWHg0d0", "Herr Peter erklärt"],
    seiten: [
      [
        [
          "1a",
          1,
          "Geh vom Ursprung 2 nach rechts und 1 nach unten. Verbinde diesen Punkt mit dem Ursprung.",
          "0:45",
        ],
        ["1b", 1, "Setz y = −2 ein: −2 = {1/4}x. Auf beiden Seiten mal 4: x = −8.", "3:53"],
        [
          "2",
          4,
          "γ = 180° − 64° − 13° = 103°. Ordne die Winkel, dann hast du auch die Seiten: b < a < c.",
          "4:45",
        ],
        ["3", 3, "Links x − x², rechts −x² + 5. Das −x² fällt weg: x = 5.", "5:45"],
        ["4", 4, "Trag bei C den Winkel 80° an und auf beiden Schenkeln 4 cm ab. Das sind A und B.", "7:01"],
        [
          "5",
          "z",
          "Vorne soll eine möglichst große Ziffer stehen: 9. Bis 12 fehlen 3, und die kommen an die Zehnerstelle: 930.",
          "9:25",
        ],
      ],
      [
        ["6", 2, "Dritte binomische Formel: 4y² − x². Mit 3y² dazu sind es 7y² − x².", "10:00"],
        ["7", 2, "Teile jedes Glied durch 2x: 2x² − 3y + 1. Vergiss die 1 am Ende nicht.", "12:15"],
        [
          "8",
          2,
          "Entweder zählst du zwei Rechtecke zusammen, oder du ziehst vom großen Rechteck zwei Ecken ab. Beides ist richtig.",
          "13:15",
        ],
        [
          "9",
          4,
          "Zeichne um A einen Kreis mit 2 cm und um C einen mit 3 cm. Die Schnittpunkte sind B und D.",
          "15:28",
        ],
        ["10", 6, "Nimm die Pfeile {AB} und {AC}: {1/2} · (4 · 2 − 3 · 1) = 2,5 FE.", "17:00"],
        ["11", 8, "600 g sind 120 %. Dann sind 20 % genau 100 g und 100 % sind 500 g.", "24:38"],
      ],
      [
        ["12", 3, "Der Nenner muss für 0 und für −2 null werden. Das ist bei x · (x + 2) so.", "25:43"],
        ["13", 3, "Über Kreuz malnehmen: 2x = 3 + x, also x = 3.", "26:25"],
        [
          "14",
          9,
          "Es sind 10 Jungen und 40 Mädchen. Beim Auftritt singen 34 Mädchen und 6 Jungen, krank sind 20 %. Keine der Aussagen passt.",
          "26:55",
        ],
        ["15", 9, "{9/27} und {7/21} sind beide {1/3}. Die Trefferquote ist also gleich.", "29:13"],
        [
          "16",
          7,
          "Becken bis 5 m Höhe: 10 · 10 · 5 = 500 m³. Davon ziehst du den Tunnel ab: 1 · 2 · 10 = 20 m³.",
          "30:12",
        ],
        ["17", 6, "Von A aus gehst du den Pfeil entlang: −1 + 2 = 1 und 2 + 3 = 5. Also B(1 | 5).", "32:10"],
      ],
      [
        [
          "18",
          7,
          "Vorne zeichnest du 4 cm und 2 cm in wahrer Länge. Die 5 cm nach hinten werden halbiert: 2,5 cm unter 45°.",
          "33:25",
        ],
        ["19", 8, "2500 km : 500 km/h = 5 h. Dazu 10 % davon (0,5 h) und noch 30 Minuten: 6 h.", "35:25"],
        ["20₁", 5, "α: Im Dreieck DEB sind bei E 120° und bei B 180° − 140° = 40°. Es bleiben 20°.", "37:25"],
        [
          "20₂",
          5,
          "β: Das Dreieck AEC ist gleichschenklig, mit 120° bei E sind die Basiswinkel je 30°. β ist der Wechselwinkel dazu.",
          "37:25",
        ],
        [
          "21",
          6,
          "Außen herum liegen 12 Quadratseiten: 60 : 12 = 5 cm. Drei Quadrate haben 3 · 25 = 75 cm².",
          "39:40",
        ],
      ],
    ],
  },

  // ---------- 2020 ----------
  2020: {
    angabe: "2020/2020_gwt_mathe_9_ii_angabe.pdf",
    loesung: "2020/2020_gwt_mathe_9_ii_loesung.pdf",
    video: ["5EfT40ltv_k", "Herr Peter erklärt"],
    alt: true,
    seiten: [
      [
        ["1", 2, "Die Klammer wird 0 für x = −3. Davor steht ein Minus, also ist 5 der größte Wert.", "2:00"],
        ["2", 2, "x² − 4xy + 4y² und dann noch − 6xy: x² − 10xy + 4y².", "3:11"],
        ["3", 2, "Teile jedes Glied durch −6. Dabei dreht sich jedes Vorzeichen um: x² − 2xy + 3.", "6:00"],
        ["4", 3, "Rechts wird daraus x² + 3x + 2. Das x² fällt weg: 4x = 3x + 2, also x = 2.", "6:57"],
        ["5", 2, "Der neue Bruch ist {1 + 3/2 + 2} = {4/4} = 1. Das ist doppelt so viel wie {1/2}.", "8:05"],
        ["6", 8, "Teile überall y durch x. In Tabelle A kommt immer 1,5 heraus, in Tabelle B nicht.", "8:44"],
      ],
      [
        [
          "7",
          2,
          "Rechteck und Quadrat zusammenzählen: 7 · 4x + 36. Das kleine Quadrat x² ist dabei doppelt, also einmal abziehen.",
          "12:05",
        ],
        [
          "8",
          4,
          "Zwei Symmetrieachsen und senkrechte Diagonalen hat die Raute. Beim Rechteck stehen die Diagonalen nicht senkrecht.",
          "13:56",
        ],
        ["9", 6, "Von Q gehst du den Pfeil rückwärts: 4 − 1 = 3 und 9 − 3 = 6. Also P(3 | 6).", "15:30"],
        [
          "10",
          9,
          "Die 4 weißen Karten sollen 20 % sein. Dann sind es zusammen 20 Karten, davon 16 schwarze. Von 20 müssen 4 weg.",
          "16:24",
        ],
        [
          "11",
          4,
          "Gleich weit von B und C: Mittelsenkrechte. 3 cm von A: Kreis. Die Schnittpunkte sind gesucht.",
          "22:10",
        ],
        [
          "12",
          4,
          "C und D liegen je 1,5 cm links und rechts von der Mittelsenkrechten. Ein Kreis um A mit 2 cm zeigt dir, wo D liegt.",
          "24:20",
        ],
      ],
      [
        ["13", 3, "Der Nenner (3 + x) · x ist 0 für x = −3 und für x = 0.", "27:04"],
        ["14", 3, "Über Kreuz malnehmen: 4x = x + 3, also x = 1.", "28:00"],
        [
          "15",
          9,
          "Zusammen sind es 10 + 8 + 3 + 9 = 30 Stimmen. Jonas hat {3/30} = {1/10}, Lisa {8/30}, das sind mehr als 20 %.",
          "29:05",
        ],
        ["16", 0, "Wahrscheinlichkeit"],
        [
          "17",
          7,
          "Der untere Teil hat 5 · 10 · 2 = 100 cm³. Oben fehlen 30 cm³ = 1 · 10 · h, also h = 3 cm.",
          "32:30",
        ],
      ],
      [
        [
          "18",
          8,
          "Das Fenster ist 1 m hoch, die Wand also etwa 5 m breit. 2 · 5 = 10 m², ohne Tür und Fenster 7 m². Das sind 4 Päckchen.",
          "34:55",
        ],
        [
          "19a",
          5,
          "Der Wechselwinkel zu 30° liegt bei C. Das Dreieck ist gleichschenklig, also hat es auch bei A 30°: α = 120°.",
          "37:20",
        ],
        [
          "19b",
          5,
          "Die Tangente steht senkrecht auf dem Radius. Im Dreieck sind es 90° und 40°, bei B also 50°. β ist der Nebenwinkel: 130°.",
          "38:40",
        ],
        [
          "20",
          6,
          "Das Rechteck besteht aus zwei Quadraten mit je 100 cm². Die Breite ist also 10 cm.",
          "40:05",
        ],
        ["21", 4, "Zwei Seiten sind zusammen länger als die dritte: 3 + c > 5, also c > 2.", "41:33"],
        ["22", 8, "0,55 € sind 110 %. 10 % sind dann 0,05 €, und 100 % sind 0,50 €.", "42:57"],
      ],
    ],
  },

  // ---------- 2019 ----------
  2019: {
    angabe: "2019/2019_gwt_mathe_9_ii_angabe.pdf",
    loesung: "2019/2019_gwt_mathe_9_ii_loesung.pdf",
    alt: true,
    seiten: [
      [
        ["1", 3, "Links 9 − x², rechts 3x − x². Das −x² fällt weg: 9 = 3x, also x = 3."],
        [
          "2",
          2,
          "Setz ein: Bei x = 1 kommt 0 heraus, bei x = 0 kommt −1 und bei x = −3 kommt 8. Für x > 1 ist x² größer als 1.",
        ],
        [
          "3",
          4,
          "D liegt auf der Mittelsenkrechten von [AC], 3 cm von C entfernt. Von D aus sind es auf der Achse 4 cm bis B.",
        ],
        [
          "4",
          4,
          "Der rechte Winkel liegt auf dem Thaleskreis über [BC]. Zeichne dazu eine Parallele zur y-Achse im Abstand 1,5 cm.",
        ],
        ["5", 2, "Der Extremwert ist die Zahl am Ende, also −7. Die Klammer wird 0 für x = −2."],
      ],
      [
        ["6", 8, "1000 sind 125 %. 25 % sind dann 200, und 2017 waren es 800. Das sind mehr als 750."],
        ["7", 2, "(18x − 6) · (2x + 1) = 36x² + 18x − 12x − 6. Mit − 6x bleibt 36x² − 6."],
        ["8", 2, "Die Breite ist 2x und wird zu 2x + 5. Die Länge x wird zu x + 7. Nimm beides mal."],
        [
          "9",
          4,
          "Eine Raute ist punktsymmetrisch, und ihre Diagonalen stehen senkrecht. Sie hat aber zwei Achsen, und nicht jedes Drachenviereck ist eine Raute.",
        ],
        [
          "10",
          6,
          "M₂ liegt in der Mitte zwischen A und C. Von 10 bis 8 sind es 2, also noch einmal 2 weiter: 6.",
        ],
        ["11", 8, "300 % mehr heißt: 100 % + 300 % = 400 %. Das sind 800, nicht 600."],
      ],
      [
        ["12a", 3, "Beide Nenner dürfen nicht 0 sein: x − 7 verbietet die 7, 2x verbietet die 0."],
        ["12b", 3, "Über Kreuz malnehmen: 8x = x − 7. Also 7x = −7 und x = −1."],
        ["13", 8, "y ist immer das 1,5-Fache von x. Zu 10 gehört also 15."],
        ["14", 2, "8x³y : 2x²y = 4x und 2x²y³ : 2x²y = y². In der Klammer steht 4x − y²."],
        [
          "15",
          9,
          "Waagrechte Linie heißt: Er bleibt stehen. Wer oben an der Achse beginnt, hat den längeren Weg.",
        ],
        ["16", 0, "Wahrscheinlichkeit"],
      ],
      [
        [
          "17",
          8,
          "Ein Mann mit 80 kg braucht etwa 80 · 5 = 400 mg. In einem Liter sind 200 mg, das ist die Hälfte.",
        ],
        [
          "18₁",
          5,
          "α: Gegenüberliegende Winkel im Parallelogramm sind gleich, bei D sind es also 130°. Der Scheitelwinkel mit 75° gehört dazu: 130° − 75° = 55°.",
        ],
        [
          "18₂",
          5,
          "β: Der Nebenwinkel zu 130° hat 50°. Das Dreieck ist gleichschenklig, also β = 180° − 50° − 50° = 80°.",
        ],
        [
          "19",
          6,
          "Das Quadrat hat 6 cm lange Seiten. Jedes Rechteck ist 6 cm lang und 2 cm breit: u = 16 cm.",
        ],
        [
          "20",
          4,
          "γ = 180° − 2 · 70° = 40°. Das ist der kleinste Winkel, also ist c die kürzeste Seite und kürzer als 5 cm.",
        ],
        ["21", 7, "32 : 0,5 = 64 m² Boden. Ein Quadrat mit 64 m² hat 8 m lange Seiten."],
      ],
    ],
  },

  // ---------- 2018 ----------
  2018: {
    angabe: "2018/2018_gwt_mathe_9_ii_angabe.pdf",
    loesung: "2018/2018_gwt_mathe_9_ii_loesung.pdf",
    video: ["ADYoi-3tCTQ", "Herr Peter erklärt"],
    alt: true,
    seiten: [
      [
        ["1a", 2, "{1/2}x · 4x = 2x² und {1/2}x · 3 = 1,5x. Also 2x² − 1,5x.", "1:30"],
        ["1b", 2, "2x − 6x² − 7 + 21x = −6x² + 23x − 7.", "2:15"],
        [
          "2",
          2,
          "Multipliziere die Klammern aus und vergleiche. Achte auf die letzte Zahl: 0,5 · 6 = 3 und 3 · 1 = 3.",
          "3:40",
        ],
        ["3", 0, "Wahrscheinlichkeit"],
        [
          "4",
          2,
          "a + a + a ist 3a und nicht a³. Und 3,5 − 0,5a lässt sich nicht zusammenfassen. Die anderen beiden stimmen immer.",
          "6:50",
        ],
        [
          "5",
          8,
          "Der Schulhof hat 35 · 10 = 350 m². Für 50 m² braucht man 2 kg, für 350 m² also 7 · 2 = 14 kg.",
          "7:40",
        ],
      ],
      [
        ["6", 5, "Die Basiswinkel sind gleich: α + α + 4α = 180°. Also 6α = 180° und α = 30°.", "10:30"],
        [
          "7",
          4,
          "Trag bei P 70° an und darauf 3 cm ab, das ergibt S. Bei Q machst du es spiegelverkehrt.",
          "12:15",
        ],
        ["8", 6, "Von A nach M sind es 20 − 2 = 18. Noch einmal 18 weiter liegt B bei 38.", "14:20"],
        ["9", 8, "Ein Fünftel sind 80, also wurden 400 befragt. 360 von 400 sind 90 %.", "16:20"],
        [
          "10",
          2,
          "Die Klammer muss (x − 2)² heißen und dahinter + 7 stehen. Ob Plus oder Minus davor steht, ist hier egal.",
          "18:35",
        ],
        [
          "11",
          4,
          "C ist von A und B gleich weit entfernt, liegt also auf der Mittelsenkrechten. Der Schnittpunkt mit g ist C.",
          "20:55",
        ],
      ],
      [
        ["12", 2, "In der Mitte steht 2 · x · 6 = 12x. Also (x + 6)² = x² + 12x + 36.", "23:10"],
        ["13", 3, "Nur x − 3 kann 0 werden, und zwar für x = 3. Im anderen Nenner steht eine 2.", "24:45"],
        ["14", 3, "Über Kreuz malnehmen: 3x = 2x + 1, also x = 1.", "26:05"],
        ["15", 3, "Rechts steht 5x + x² + 8. Das x² fällt weg: 7x = 5x + 8, also x = 4.", "26:58"],
        [
          "16",
          9,
          "Die Achse beginnt erst bei 350. Lies deshalb die Zahlen ab: Von 500 auf 450 sind es 10 % weniger.",
          "28:05",
        ],
        [
          "17",
          4,
          "Die längste Seite ist a. Ihr müsste der größte Winkel gegenüberliegen, der größte ist hier aber β.",
          "30:30",
        ],
      ],
      [
        [
          "18₁",
          5,
          "α: Der Nebenwinkel zu 125° hat 55°. Das Dreieck ist gleichschenklig, also hat auch α 55°.",
          "33:10",
        ],
        ["18₂", 5, "β: Bei B bleiben 180° − 55° − 90° = 35°. β ist der Wechselwinkel dazu.", "33:10"],
        [
          "19",
          6,
          "Eine Seite vom großen Quadrat ist so lang wie Länge und Breite von einem Rechteck zusammen: 10 cm. Also u = 40 cm.",
          "35:28",
        ],
        [
          "20",
          8,
          "In den Zug passen 7 Waggons mit je 6 Plätzen, also 42 Personen. 210 € : 42 = 5 €.",
          "37:15",
        ],
        [
          "21",
          7,
          "Der ganze Würfel hat 5³ = 125 cm³. Zwei kleine Würfel mit je x³ fehlen: 125 − 2x³.",
          "39:50",
        ],
      ],
    ],
  },

  // ---------- 2017 ----------
  2017: {
    angabe: "2017/2017_gwt_mathematik_9ii_angabe.pdf",
    loesung: "2017/2017_gwt_mathematik_9ii_loesung.pdf",
    alt: true,
    seiten: [
      [
        [
          "1",
          4,
          "Gleich weit von P und Q: Mittelsenkrechte. 3 cm von R: Kreis. Gesucht sind die Schnittpunkte.",
        ],
        ["2", 2, "Zweite binomische Formel: x² − 2 · x · 7 + 7² = x² − 14x + 49."],
        ["3", 3, "Setz −0,5 ein. Links 3 · 3,5 = 10,5 und rechts 4,5 + 6 = 10,5. Die Lösung stimmt."],
        ["4", 2, "2x : 0,5 = 4x. Im Kästchen steht also + 4x."],
        [
          "5",
          6,
          "Die Achse AC halbiert die andere Diagonale. M ist also die Mitte von [BD]: (8 + 4) : 2 = 6 und (1 + 5) : 2 = 3.",
        ],
        ["6", 4, "Alle drei haben eine Symmetrieachse. Punktsymmetrisch ist nur die Raute."],
      ],
      [
        [
          "7",
          4,
          "Zeichne eine Parallele zu [AB] im Abstand 3 cm. Trag bei B 60° an, das ergibt C. [CD] ist so lang wie [AB].",
        ],
        [
          "8",
          4,
          "Zeichne [AC] mit 4 cm. Bei A trägst du 20° an, bei C 100°. Die Schenkel treffen sich in B.",
        ],
        [
          "9",
          8,
          "Zuerst sind es 7 € weniger, dann 5 % von 63 €, also 3,15 €. Zusammen 10,15 €, das sind weniger als 15 % von 70 €.",
        ],
        ["10₁", 3, "D: Der erste Nenner verbietet die 0, der zweite die −3."],
        ["10₂", 3, "L: Über Kreuz malnehmen: x + 3 = 3x. Also 2x = 3 und x = 1,5."],
        [
          "11",
          8,
          "Nimm 1 Birne an. Dann sind es 4 Äpfel und 2 Bananen. Äpfel gibt es mehr als Birnen und Bananen zusammen.",
        ],
      ],
      [
        ["12", 2, "Das Minus dreht beide Vorzeichen um: 7a² − 3a + 4a² + 2a = 11a² − a."],
        ["13", 0, "Wahrscheinlichkeit"],
        [
          "14",
          6,
          "Der Umfang besteht aus sechs gleichen Teilen: 24 : 6 = 4. Also 8 cm mal 4 cm, das sind 32 cm².",
        ],
        [
          "15",
          8,
          "Die Brücken sind im Bild {3/8} vom ganzen Weg auseinander, also 6 km. Bei 12 km/h dauert das 30 Minuten.",
        ],
        ["16", 8, "Runde zuerst: 0,5 · 10 · 20 = 100 und 100 : 100 = 1."],
        [
          "17",
          8,
          "Nach 5 Stunden ist die Hälfte leer. Sechs Pumpen bräuchten noch 5 Stunden, drei brauchen doppelt so lange: 10 h.",
        ],
      ],
      [
        [
          "18",
          2,
          "Maximum heißt: Minus vor der Klammer. Für x = −3 muss (x + 3) dastehen, am Ende − 5: −(x + 3)² − 5.",
        ],
        ["19", 8, "10 % von 60 Minuten sind 6, 5 % sind 3. Zusammen 9 Minuten."],
        [
          "20",
          5,
          "α + 2α = 180°, also α = 60°. Dieser Winkel kommt im rechtwinkligen Dreieck wieder vor: β = 180° − 90° − 60° = 30°.",
        ],
        [
          "21",
          5,
          "Bei gleichen Schenkeln müsste auch β 50° haben. Zusammen wären es 50° + 50° + 70° = 170° und nicht 180°.",
        ],
        [
          "22",
          7,
          "Unten passen 10 · 4 · 5 = 200 cm³ hinein. Die übrigen 24 cm³ stehen im schmalen Teil 24 : 8 = 3 cm hoch, also bei 8 cm.",
        ],
      ],
    ],
  },
};

/* Grundwissentest Mathematik 9, Zweig I: Termin, Ablauf und die echten Tests (Seite grundwissentest-9-i.html)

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
  id: "m91",
  titel: "Grundwissentest",
  wer: "Für alle aus Zweig I, die in die 9. Klasse kommen",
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

// Die Kacheln zum Üben: 1-geraden-i.js bis 9-daten.js fügen sich hier ein
const JST_UEBEN = [];

const TESTS = {
  // ---------- 2026 ----------
  2026: {
    angabe: "2026/2026__GWT_M_9I_Angabe.pdf",
    loesung: "2026/2026__GWT_M_9I_Loesung.pdf",
    seiten: [
      [
        [
          "1a",
          1,
          "Die Gerade schneidet die y-Achse bei 1,5. Von dort geht es 2 nach rechts und 1 nach unten: y = −0,5x + 1,5.",
        ],
        [
          "1b",
          1,
          "Zeichne P(1 | −1) ein. Von dort gehst du 1 nach rechts und 2 nach oben, das ist der zweite Punkt.",
        ],
        [
          "2",
          1,
          "Nimm beide Steigungen mal: −0,25 · 4 = −1. Dann stehen die Geraden senkrecht aufeinander. Die Achsenabschnitte sind egal.",
        ],
        [
          "3a",
          2,
          "Teile beide Glieder durch −3x²y: −6x³y² : (−3x²y) = 2xy und 9x²y : (−3x²y) = −3. Also −3x²y · (2xy − 3).",
        ],
        ["3b", 2, "0,5x · 8x = 4x² und 0,5x · 3y = 1,5xy. Also 4x² − 1,5xy."],
        ["4", 6, "Rechne den Mittelpunkt aus: y = (−5,5 + 12,5) : 2 = 3,5. Bei M steht aber 4,5."],
        ["5", 3, "Rechts wird daraus 2x + 4. Auf beiden Seiten − 2x und + 5 ergibt x = 9."],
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
          "Ein positiver Drehwinkel geht gegen den Uhrzeigersinn. Hier wurde mit dem Uhrzeigersinn gedreht, also um −60°.",
        ],
        [
          "8",
          4,
          "B und D sind beide 4 cm von A und 2,5 cm von C entfernt. Zeichne diese zwei Kreise, sie schneiden sich in B und D.",
        ],
        [
          "9a",
          2,
          "Nimm jedes Glied mit jedem mal: 1,5x · 3x, 1,5x · 8, y · 3x und y · 8. Das ergibt 4,5x² + 12x + 3xy + 8y.",
        ],
        ["9b", 2, "Zweite binomische Formel: (3x)² − 2 · 3x · 2 + 2² = 9x² − 12x + 4."],
        ["10", 2, "Die Klammer wird 0 für x = −5. Vor ihr steht ein Plus, also ist −1 der kleinste Wert."],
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
    angabe: "2025/2025_GWT_Mathematik_9_I_Angabe.pdf",
    loesung: "2025/2025_GWT_Mathematik_9_I_Loesung.pdf",
    video: ["vVnA4IPdmD4", "Mathe Macht Spass KIS"],
    seiten: [
      [
        [
          "1a",
          1,
          "Beginne auf der y-Achse bei −0,5. Von dort gehst du 2 nach rechts und 3 nach oben.",
          "1:10",
        ],
        [
          "1b",
          1,
          "Parallel heißt gleiche Steigung: m = 1,5. Setz die Nullstelle ein: 0 = 1,5 · (−2) + t, also t = 3.",
          "4:08",
        ],
        ["2", 1, "Der Startbetrag ist t, der Betrag je Monat ist m: y = 20x + 70.", "7:50"],
        [
          "3a",
          2,
          "Teile beide Glieder durch −2x: −2x²y wird xy, und 2x wird −1. Also −2x · (xy − 1).",
          "8:55",
        ],
        [
          "3b",
          2,
          "Durch 0,5 teilen ist dasselbe wie mal 2. Aus 4x wird 8x, aus 1,5 wird 3: 0,5 · (8x − 3).",
          "10:55",
        ],
        [
          "4",
          6,
          "Von Q nach M geht es 3 nach links und 2 nach unten. Geh noch einmal genauso weit: P(−2 | 1).",
          "11:42",
        ],
        [
          "5",
          3,
          "Rechts steht −3x + 3x² − 1. Das 3x² fällt weg: x = −3x − 1. Also 4x = −1 und x = −0,25.",
          "14:15",
        ],
        [
          "6",
          6,
          "Das Drehzentrum ist von allen drei Ecken gleich weit entfernt. Zeichne zwei Mittelsenkrechten, dort schneiden sie sich.",
          "15:45",
        ],
      ],
      [
        [
          "7",
          4,
          "Bei einer Raute sind alle Seiten gleich lang. Zeichne um A und um C je einen Kreis mit dieser Länge, sie schneiden sich in B und D.",
          "18:12",
        ],
        ["8", 2, "(2x + 1)² = 4x² + 4x + 1. Die 4x fallen weg, es bleibt 4x² + 1.", "20:50"],
        [
          "9",
          2,
          "Vor der Klammer steht ein Minus. Der Wert am Ende ist also der größte und nicht der kleinste.",
          "22:00",
        ],
        [
          "10",
          7,
          "Ein Rotationskörper ist von oben gesehen rund. Das Prisma hat Ecken, es entsteht nicht durch Drehen.",
          "25:05",
        ],
        [
          "11",
          3,
          "Die neue Wiese ist in beide Richtungen 2 m kürzer: (x − 2)². Alt minus neu sind 60 m².",
          "26:20",
        ],
      ],
      [
        [
          "12",
          6,
          "Teile das Viereck mit einer Diagonalen in zwei Dreiecke. Von A aus brauchst du dann die Pfeile {AB}, {AC} und {AD}.",
          "27:55",
        ],
        [
          "13",
          3,
          "Die −3 ist schon durch 2x + 6 verboten. Damit auch die 0 verboten ist, muss der zweite Nenner bei x = 0 null werden. Das passt nur bei 2x.",
          "30:00",
        ],
        ["14", 3, "Über Kreuz malnehmen: 5x + 10 = 4x, also x = −10.", "32:57"],
        [
          "15",
          8,
          "Miss die Höhe: 2,5 cm. In Wirklichkeit ist sie 500-mal so lang: 1250 cm = 12,5 m.",
          "35:00",
        ],
        [
          "16",
          8,
          "Ein Strandtuch ist etwa 2 m lang. Damit sind die parallelen Seiten ungefähr 6 m und 5 m, die Höhe 4 m: {1/2} · (6 + 5) · 4 = 22 m².",
          "36:44",
        ],
      ],
      [
        ["17", 8, "192 000 Liter sind 192 m³. 48 m³ davon sind ein Viertel, also 25 %.", "40:53"],
        [
          "18",
          8,
          "Bei gleichem Flächeninhalt ist x · y immer gleich. Der Graph ist eine Kurve, die fällt und nie eine Achse berührt.",
          "43:30",
        ],
        ["19a", 5, "α = 180° − 60° − 20° = 100°. Bei parallelen Geraden müssten es 80° sein.", "45:30"],
        [
          "19b",
          5,
          "Im Dreieck liegen 60° (Scheitelwinkel) und 80°. Für den dritten Winkel bleiben 40°, sein Nebenwinkel β hat 140°.",
          "46:32",
        ],
        ["20", 9, "Zusammen sind es 30 Kinder. {12/30} = {40/100} = 40 %.", "47:05"],
      ],
    ],
  },

  // ---------- 2024 ----------
  2024: {
    angabe: "2024/2024_GWT_Mathe_9_I_Angabe.pdf",
    loesung: "2024/2024_GWT_Mathe_9_I_Loesung.pdf",
    seiten: [
      [
        [
          "1",
          1,
          "Von (0 | 1) geht die gezeichnete Gerade 2 nach rechts und 3 nach unten. Das ist die Steigung −{3/2}, richtig wäre 3 nach rechts und 2 nach unten.",
        ],
        ["2a", 1, "Bei der Nullstelle ist y = 0: {1/4}x = 4, also x = 16."],
        ["2b", 1, "Parallel heißt gleiche Steigung: y = −{1/4}x + 1. Für y = 0 ist x = 4."],
        ["3₁", 2, "Im ersten Kästchen steht 1, denn 5a²b · 1 = 5a²b."],
        ["3₂", 2, "Im zweiten Kästchen steht das Produkt 5a²b · 3ac = 15a³bc."],
        [
          "4",
          6,
          "Bei 90° gegen den Uhrzeigersinn tauschen die Koordinaten den Platz, und die neue x-Koordinate bekommt das andere Vorzeichen: Aus {1|3} wird {−3|1}.",
        ],
      ],
      [
        ["5", 3, "Das x² fällt auf beiden Seiten weg: 2x + 1 = −x − 2. Dann 3x = −3, also x = −1."],
        [
          "6",
          4,
          "Trag in A den Winkel 50° an und darauf 3 cm ab, das ergibt D. Die Gegenseiten sind parallel und gleich lang.",
        ],
        ["7", 2, "x² + 6x + 9 und x² − 9 ergeben zusammen 2x² + 6x."],
        ["8", 6, "Spitze minus Fuß: −7 − (−5) = −2 und 3 − 0 = 3. Mit C und D kommt dasselbe heraus."],
        [
          "9",
          2,
          "Vor der Klammer steht ein Minus, also gibt es ein Maximum. Ist die Klammer 0, bleiben 50 cm² übrig.",
        ],
        [
          "10",
          6,
          "Großes Quadrat minus kleines: 64 − 4 = 60 cm². Das sind vier gleiche Trapeze, jedes hat 15 cm².",
        ],
        [
          "11",
          7,
          "Ein Dreieck ergibt beim Drehen einen Kegel, ein Rechteck einen Zylinder und ein Viertelkreis eine Halbkugel.",
        ],
      ],
      [
        [
          "12",
          6,
          "In den Spalten stehen die beiden Pfeile von P aus: {2|−2} und {3|1}. Von P(1 | 1) kommst du damit zu Q(3 | −1) und R(4 | 2).",
        ],
        ["13", 3, "Für x = −3 wird der Nenner 0, und durch 0 darf man nicht teilen."],
        ["14", 3, "Über Kreuz malnehmen: 6 − x = 2x. Also 3x = 6 und x = 2."],
        ["15", 4, "Nur gleichschenklige Trapeze haben eine Symmetrieachse. „Jedes Trapez“ ist also falsch."],
        ["16", 8, "Der Raum hat 5 · 4 · 2 = 40 m³. 20 % davon sind ein Fünftel: 8 m³."],
      ],
      [
        [
          "17",
          8,
          "Von A nach B fallen zwei gleich lange Stücke weg, das sind 27 − 21 = 6 km. Von B nach C noch einmal so viel: 21 − 6 = 15 km.",
        ],
        ["18", 9, "240 von 720 Stimmen sind ein Drittel. Ein Drittel von 360° sind 120°."],
        [
          "19₁",
          5,
          "α: Die Tangente steht senkrecht auf dem Radius [MA]. Im Dreieck bleiben 180° − 90° − 42° = 48°.",
        ],
        [
          "19₂",
          5,
          "β: Der Stufenwinkel zu 42° ist Außenwinkel am Dreieck ABC. Also 42° = 22° + β und β = 20°.",
        ],
        ["20", 9, "Gerade Zahlen sind 2, 4 und 6. Zähle die Striche darunter: 3 + 3 + 3 = 9."],
      ],
    ],
  },

  // ---------- 2023 ----------
  2023: {
    angabe: "2023/2023_GWT_Mathe_9_I_Angabe.pdf",
    loesung: "2023/2023_GWT_Mathe_9_I_Loesung.pdf",
    seiten: [
      [
        ["1a", 1, "Beginne auf der y-Achse bei −1. Von dort gehst du 2 nach rechts und 1 nach oben."],
        [
          "1b",
          1,
          "Senkrecht zu {1/2} ist die Steigung −2. Der Achsenabschnitt ist 1, weil P(0 | 1) auf der y-Achse liegt: y = −2x + 1.",
        ],
        [
          "1c",
          1,
          "Die Winkelhalbierende vom I. und III. Quadranten ist y = x. Parallel dazu heißt: auch m = 1. Das passt bei y = x − 2.",
        ],
        [
          "2",
          2,
          "Teile beide Glieder durch −3ac²: 27a²c² ergibt 9a, 3ab²c³ ergibt b²c mit Minus. Also 9a − b²c.",
        ],
        ["3", 2, "Gleiche Basis: Beim Malnehmen zählst du die Exponenten zusammen, also x² · x³ = x⁵."],
        ["4", 3, "2 · (3x + x²) = 6x + 2x². Das 2x² fällt weg: 6x = x + 10, also x = 2."],
        [
          "5",
          4,
          "Alle Seiten sind gleich lang. Trag bei A 70° an und darauf die Länge von [AB] ab, das ergibt D. C liegt parallel gegenüber.",
        ],
      ],
      [
        ["6", 2, "(3 − 2x)² = 9 − 12x + 4x². Mit den 4x dazu sind es 4x² − 8x + 9."],
        [
          "7",
          6,
          "A ist der Fuß, also gehst du den Pfeil rückwärts: 1 − 3 = −2 und −2 − 2 = −4. Also A(−2 | −4).",
        ],
        ["8", 2, "Die Klammer wird 0 für x = 3. Davor steht ein Plus, also ist −1 der kleinste Wert."],
        [
          "9",
          8,
          "Länge und Breite sind zusammen 15 m, und die Länge ist doppelt so groß: 10 m und 5 m. Das sind 50 m².",
        ],
        ["10", 7, "Miss nach: Der Verzerrungswinkel ist im Bild 45°. Gefordert waren 60°."],
      ],
      [
        [
          "11",
          6,
          "Von P aus geht es 4 nach rechts und 1 nach oben zu Q, 1 nach rechts und 2 nach oben zu R. Gegen den Uhrzeigersinn kommt Q zuerst: {4 1; 1 2}.",
        ],
        ["12", 3, "Der Nenner muss für −3 und für 0 null werden. Das ist bei x · (x + 3) so."],
        ["13", 3, "Über Kreuz malnehmen: 3x − 6 = 12. Also 3x = 18 und x = 6."],
        [
          "14",
          4,
          "[AB] ist 8 cm lang. Für 12 cm² muss die Höhe 3 cm sein. Dort, wo sie den Thaleskreis trifft, liegt C.",
        ],
        [
          "15",
          7,
          "Ein Würfel mit 8 cm³ hat 2 cm lange Kanten. Der Karton ist also 6 cm lang, 4 cm breit und 3 · 2 + 1 = 7 cm hoch: 168 cm³.",
        ],
        [
          "16",
          8,
          "Ausgegeben sind 75 % von 160 €, also 120 €. Das Hemd ist ein Teil, die Jeans zwei: 120 : 3 · 2 = 80 €.",
        ],
      ],
      [
        [
          "17",
          8,
          "20 % sind 120 m, die ganze Brücke ist 600 m lang. Der längste Pfeiler ist im Bild ein Drittel davon: 200 m.",
        ],
        [
          "18",
          9,
          "D hat 5 Meisterschaften. B und C haben zusammen 2 + 7 = 9, die Hälfte davon sind nicht 5.",
        ],
        [
          "19₁",
          5,
          "α: 50° ist Außenwinkel an einem Dreieck, in dem schon 30° liegen. Der dritte Winkel hat 20°, sein Nebenwinkel α also 160°.",
        ],
        [
          "19₂",
          5,
          "β: Weil M die Mitte ist und [BM] senkrecht steht, ist ABC gleichschenklig. Bei C sind es auch 50°, und β ist der Wechselwinkel dazu.",
        ],
        ["20", 9, "Kopf kam 12-mal bei 20 Würfen: {12/20}."],
      ],
    ],
  },

  // ---------- 2022 ----------
  2022: {
    angabe: "2022/_A__2022_GWT_Mathe_9_I_Angabe.pdf",
    loesung: "2022/_B__2022_GWT_Mathe_9_I_Loesung.pdf",
    seiten: [
      [
        [
          "1a",
          1,
          "Die Gerade schneidet die y-Achse bei −1,5. Von dort geht es 2 nach rechts und 1 nach unten: y = −0,5x − 1,5.",
        ],
        ["1b", 1, "Beginne bei P(−1 | 0). Von dort gehst du 4 nach rechts und 1 nach oben."],
        [
          "1c",
          1,
          "t ist 1, weil R auf der y-Achse liegt. Von R nach Q geht es 5 nach rechts und 1 nach unten, also m = −0,2.",
        ],
        [
          "2₁",
          2,
          "Hinten steht + 5a²b³. Geteilt durch −2ab sind das −2,5ab². Im Kästchen steht 2,5ab², weil das Minus schon davor steht.",
        ],
        ["2₂", 2, "−2ab · (−0,5a²) = a³b. Minus mal Minus ist Plus."],
        ["3", 3, "3x² − 3x − x − 4 − 3x² = 0. Das 3x² fällt weg: −4x − 4 = 0, also x = −1."],
        [
          "4",
          4,
          "Zeichne eine Parallele im Abstand 2 cm und trag bei B 110° an, das ergibt C. Bei A machst du es spiegelverkehrt.",
        ],
      ],
      [
        ["5", 2, "(2x + 5)² = 4x² + 20x + 25. Minus 8x sind es 4x² + 12x + 25."],
        ["6", 6, "{AD} ist {1|3}. Genauso weit geht es von B nach C: 4 + 1 = 5 und −3 + 3 = 0."],
        ["7", 2, "Der Umfang ist x + x + 2x + 2x = 6x. 2x · (2 + x) ergibt 4x + 2x² und passt nicht."],
        [
          "8",
          7,
          "[AB] ist 4 cm lang. [BC] liegt nach hinten und ist im Bild nur halb so lang gezeichnet, in Wirklichkeit also 3 cm. 4 · 3 = 12 cm².",
        ],
        [
          "9",
          6,
          "Lies die beiden Pfeile von einer Ecke aus ab. Sie sind die Spalten der Determinante: {2|−1} und {4|1,5}.",
        ],
      ],
      [
        ["10", 3, "Der Nenner 2x − 5 ist 0 für x = 2,5. Diese Zahl ist verboten."],
        ["11", 3, "Über Kreuz malnehmen: 6x + 3 = x + 8. Also 5x = 5 und x = 1."],
        [
          "12",
          4,
          "Zwei Seiten sind zusammen immer länger als die dritte. Keine Seite kann also die Hälfte vom Umfang erreichen: kürzer als 12 cm.",
        ],
        ["13", 7, "Der Boden hat 25 · 10 = 250 m². 300 m³ Wasser stehen dann 300 : 250 = 1,2 m hoch."],
        [
          "14",
          2,
          "Minimum heißt: Plus vor der Klammer. Die Klammer wird 0 für x = 2, und dahinter steht + 7: (x − 2)² + 7.",
        ],
        ["15", 8, "50 € + 5 € = 55 €. Die 10 % danach sind aber 5,50 €, also nur noch 49,50 €."],
      ],
      [
        [
          "16",
          8,
          "B liegt 3 m · 120 = 360 m hoch. Im Bild ist B 1,5-mal so hoch wie A, also liegt A bei 360 : 1,5 = 240 m.",
        ],
        [
          "17",
          6,
          "P′ ist genauso weit von Z entfernt wie P. Von [ZP aus trägst du 30° gegen den Uhrzeigersinn an, dort liegt P′.",
        ],
        [
          "18₁",
          5,
          "α: An der Geraden h liegen bei A 30°, 90° und der Rest: 60°. α ist der Stufenwinkel dazu.",
        ],
        ["18₂", 5, "β: Die beiden Basiswinkel haben je 30° (Scheitelwinkel). Also 180° − 30° − 30° = 120°."],
        ["19", 9, "16 % von 25: 4 % von 25 sind 1, also sind 16 % genau 4."],
      ],
    ],
  },

  // ---------- 2021 ----------
  2021: {
    angabe: "2021/2021_gwt_mathe_9_i_angabe.pdf",
    loesung: "2021/2021_gwt_mathe_9_i_loesung.pdf",
    seiten: [
      [
        [
          "1a",
          1,
          "Die Gerade schneidet die y-Achse bei 1,5. Von dort geht es 1 nach rechts und 2 nach unten: y = −2x + 1,5.",
        ],
        ["1b", 1, "Setz y = 2 ein: 2 = 2x − 4. Also 2x = 6 und x = 3."],
        ["1c", 1, "Senkrecht zu 2 ist die Steigung −{1/2}. t steht schon da: y = −0,5x + 3,5."],
        [
          "2",
          1,
          "Im IV. Quadranten ist x positiv und y negativ. x = 2 geht senkrecht nach unten, und y = −2x + 1 fällt dort hinein.",
        ],
        [
          "3",
          "z",
          "Vorne soll die 1 stehen. Bis 16 fehlen dann 15. Hinten passt höchstens die 9, in der Mitte die 6: 169.",
        ],
        ["4", 3, "Links 2x − x², rechts −x² + 5. Das −x² fällt weg: 2x = 5, also x = 2,5."],
      ],
      [
        ["5", 2, "Dritte binomische Formel: y² − 4x². Minus 3y² sind es −2y² − 4x²."],
        ["6", 6, "Von A aus gehst du den Pfeil entlang: −1 + 2 = 1 und 2 − 3 = −1. Also B(1 | −1)."],
        [
          "7",
          2,
          "Entweder zählst du zwei Rechtecke zusammen, oder du ziehst vom großen Rechteck zwei Ecken ab. Beides ist richtig.",
        ],
        [
          "8",
          4,
          "Vom Umfang gehen zweimal 2 cm ab. Für die anderen beiden Seiten bleiben 6 cm, also je 3 cm. Zeichne Kreise um A mit 2 cm und um C mit 3 cm.",
        ],
        [
          "9",
          6,
          "Gegen den Uhrzeigersinn kommt {BC} zuerst: {1/2} · (1 · 1 − (−3) · 2) = {1/2} · 7 = 3,5 FE.",
        ],
        ["10", 8, "600 g sind 120 %. Dann sind 20 % genau 100 g und 100 % sind 500 g."],
      ],
      [
        ["11", 3, "Der Nenner muss für 0 und für −2 null werden. Das ist bei x · (x + 2) so."],
        ["12", 3, "Mal x + 3: 2x + 6 = x, also x = −6."],
        [
          "13",
          9,
          "Es sind 10 Jungen und 40 Mädchen. Beim Auftritt singen 34 Mädchen und 6 Jungen, krank sind 20 %. Keine der Aussagen passt.",
        ],
        [
          "14",
          7,
          "Vorne zeichnest du 4 cm und 2 cm in wahrer Länge. Die 5 cm nach hinten werden halbiert: 2,5 cm unter 45°.",
        ],
        ["15", 9, "{9/27} und {7/21} sind beide {1/3}. Die Trefferquote ist also gleich."],
        [
          "16",
          7,
          "Das Wasser steht 5,5 − 0,5 = 5 m hoch: 10 · 10 · 5 = 500 m³. Davon ziehst du den Tunnel ab: 1 · 2 · 10 = 20 m³.",
        ],
      ],
      [
        ["17", 8, "2500 km : 500 km/h = 5 h. Dazu 10 % davon (0,5 h) und noch 30 Minuten: 6 h."],
        [
          "18",
          6,
          "Trag an [ZP in Z 30° gegen den Uhrzeigersinn an. Auf dem neuen Schenkel liegt P₁ genauso weit von Z entfernt wie P.",
        ],
        ["19₁", 5, "α: Im Dreieck DEB sind bei E 120° und bei B 180° − 140° = 40°. Es bleiben 20°."],
        [
          "19₂",
          5,
          "β: Das Dreieck AEC ist gleichschenklig, mit 120° bei E sind die Basiswinkel je 30°. β ist der Wechselwinkel dazu.",
        ],
        [
          "20",
          6,
          "Außen herum liegen 20 Quadratseiten: 60 : 20 = 3 cm. Sechs Quadrate haben 6 · 9 = 54 cm².",
        ],
      ],
    ],
  },

  // ---------- 2020 ----------
  2020: {
    angabe: "2020/2020_gwt_mathe_9_i_angabe.pdf",
    loesung: "2020/2020_gwt_mathe_9_i_loesung.pdf",
    alt: true,
    seiten: [
      [
        ["1a", 1, "Beginne auf der y-Achse bei 0,5. Von dort gehst du 2 nach rechts und 3 nach unten."],
        [
          "1b",
          1,
          "Setz x = −8 ein: −1,5 · (−8) + 0,5 = 12,5. Das ist der y-Wert von P, also liegt P auf der Geraden.",
        ],
        ["1c", 1, "Parallel heißt: m = −1,5. Setz Q(1 | 0) ein: 0 = −1,5 + t, also t = 1,5."],
        [
          "2",
          3,
          "Links −3x + x², rechts x² + x − 2. Das x² fällt weg: −3x = x − 2. Also 4x = 2 und x = 0,5.",
        ],
        [
          "3",
          2,
          "Probiere die vier Brüche aus. Aus {3/4} wird {3 + 6/4 + 2} = {9/6} = {3/2}, und das ist das Doppelte.",
        ],
        ["4", 2, "Teile jedes Glied durch −6. Dabei dreht sich jedes Vorzeichen um: x² − 0,5xy + 1."],
      ],
      [
        ["5", 2, "9x² − 12xy + 4y² und dann noch − 6xy: 9x² − 18xy + 4y²."],
        [
          "6",
          2,
          "Rechteck und Quadrat zusammenzählen. Das kleine Quadrat x² ist dabei doppelt, also einmal abziehen.",
        ],
        [
          "7",
          4,
          "Genau eine Symmetrieachse und Diagonalen, die senkrecht stehen: Das ist das Drachenviereck.",
        ],
        ["8", 6, "Von Q gehst du den Pfeil rückwärts: 7 − 5 = 2 und −9 − 1 = −10. Also P(2 | −10)."],
        [
          "9",
          9,
          "Die 4 weißen Karten sollen 20 % sein. Dann sind es zusammen 20 Karten, davon 16 schwarze. Von 20 müssen 4 weg.",
        ],
        ["10", 2, "−x² ist höchstens 0, und zwar für x = 0. Der größte Wert ist also 17."],
      ],
      [
        ["11", 3, "Der Nenner (3 − x) · x ist 0 für x = 3 und für x = 0."],
        ["12", 3, "Über Kreuz malnehmen: 4x = 2x + 2. Also 2x = 2 und x = 1."],
        ["13", 9, "Zähle zuerst alle Stimmen zusammen. Dann schreibst du jedes Ergebnis als Bruch davon."],
        ["14", 0, "Wahrscheinlichkeit"],
        [
          "15",
          7,
          "Der untere Teil hat 5 · 10 · 2 = 100 cm³. Oben fehlen 30 cm³ = 1 · 10 · h, also h = 3 cm.",
        ],
      ],
      [
        [
          "16",
          8,
          "Das Fenster ist 1 m hoch, die Wand also etwa 5 m breit. 2 · 5 = 10 m², ohne Tür und Fenster 7,5 m². Das sind 4 Päckchen.",
        ],
        [
          "17a",
          5,
          "Der Wechselwinkel zu 30° liegt bei C. Das Dreieck ist gleichschenklig, also hat es auch bei A 30°: α = 120°.",
        ],
        [
          "17b",
          5,
          "Die Tangente steht senkrecht auf dem Radius. Im Dreieck sind es 90° und 40°, bei B also 50°. β ist der Nebenwinkel: 130°.",
        ],
        [
          "18",
          6,
          "Der Umfang besteht aus sechs gleichen Teilen: 60 : 6 = 10. Also 20 cm mal 10 cm, das sind 200 cm².",
        ],
        ["19", 4, "Zwei Seiten sind zusammen länger als die dritte: 3 + c > 5, also c > 2."],
        ["20", 8, "0,55 € sind 110 %. 10 % sind dann 0,05 €, und 100 % sind 0,50 €."],
      ],
    ],
  },

  // ---------- 2019 ----------
  2019: {
    angabe: "2019/2019_gwt_mathe_9_i_angabe.pdf",
    loesung: "2019/2019_gwt_mathe_9_i_loesung.pdf",
    alt: true,
    seiten: [
      [
        [
          "1a",
          1,
          "Die Gerade schneidet die y-Achse bei 2. Von dort geht es 3 nach rechts und 1 nach unten: y = −{1/3}x + 2.",
        ],
        ["1b", 1, "Senkrecht zu 0,5 ist die Steigung −2. P(0 | −3) liegt auf der y-Achse, also t = −3."],
        ["1c", 1, "Auf der y-Achse ist x = 0: 2y + 8 = 0, also y = −4."],
        ["2", 3, "Links 9 − x², rechts 2x − x². Das −x² fällt weg: 9 = 2x, also x = 4,5."],
        [
          "3",
          2,
          "Setz ein: Bei x = 1 kommt 0 heraus, bei x = 3 kommt 6 und bei x = 0,5 kommt −0,25. Für x > 1 ist x² größer als x.",
        ],
      ],
      [
        ["4", 2, "(18x − 6) · (0,5x + 1) = 9x² + 18x − 3x − 6. Mit − 2x sind es 9x² + 13x − 6."],
        ["5", 2, "Die Breite ist 2x und wird zu 2x + 5. Die Länge x wird zu x + 7. Nimm beides mal."],
        [
          "6",
          4,
          "Eine Raute ist punktsymmetrisch, und ihre Diagonalen stehen senkrecht. Gleich lang sind sie nur beim Quadrat.",
        ],
        ["7", 6, "Der Mittelpunkt wandert nur halb so weit wie B, also um 1 nach oben."],
        ["8", 8, "300 % mehr heißt: 100 % + 300 % = 400 %. Das sind 800, nicht 600."],
        ["9", 2, "Der Extremwert ist die Zahl am Ende, also −7. Die Klammer wird 0 für x = −2."],
      ],
      [
        ["10a", 3, "Beide Nenner dürfen nicht 0 sein: x verbietet die 0, 5 − x verbietet die 5."],
        ["10b", 3, "Über Kreuz malnehmen: 20 − 4x = x. Also 5x = 20 und x = 4."],
        [
          "11",
          8,
          "Indirekt proportional heißt: x · y ist immer gleich. Bei einem Paar stimmt das Produkt nicht, zu 10 gehört 1,2.",
        ],
        ["12", 2, "Teile jedes Glied durch 2x²y: 4x − 2y + y²."],
        [
          "13",
          9,
          "Waagrechte Linie heißt: Er bleibt stehen. Wer oben an der Achse beginnt, hat den längeren Weg.",
        ],
        ["14", 0, "Wahrscheinlichkeit"],
      ],
      [
        [
          "15",
          8,
          "Ein Mann mit 80 kg braucht etwa 80 · 5 = 400 mg. In 1,5 Litern sind 300 mg, das sind 75 %.",
        ],
        [
          "16₁",
          5,
          "α: Gegenüberliegende Winkel im Parallelogramm sind gleich, bei D sind es also 130°. Der Scheitelwinkel mit 75° gehört dazu: 130° − 75° = 55°.",
        ],
        [
          "16₂",
          5,
          "β: Der Nebenwinkel zu 130° hat 50°. Die beiden Basiswinkel sind gleich: (180° − 50°) : 2 = 65°.",
        ],
        [
          "17",
          6,
          "Das Quadrat hat 6 cm lange Seiten. Das größere Rechteck hat 24 cm², ist also 6 cm lang und 4 cm breit: u = 20 cm.",
        ],
        [
          "18",
          4,
          "γ = 180° − 2 · 40° = 100°. Das ist der größte Winkel, also ist c die längste Seite und länger als 5 cm.",
        ],
        [
          "19",
          7,
          "32 : 0,5 = 64 m² Boden. Ein Quadrat mit 64 m² hat 8 m lange Seiten. Die Höhe vom Raum brauchst du nicht.",
        ],
      ],
    ],
  },

  // ---------- 2018 ----------
  2018: {
    angabe: "2018/2018_gwt_mathe_9_i_angabe.pdf",
    loesung: "2018/2018_gwt_mathe_9_i_loesung.pdf",
    alt: true,
    seiten: [
      [
        ["1a", 1, "Geh vom Ursprung 4 nach rechts und 1 nach oben. Verbinde diesen Punkt mit dem Ursprung."],
        ["1b", 1, "Teile die Gleichung durch 2. Dann muss vor dem x 0,25 stehen, im Kästchen also 0,5."],
        ["1c", 1, "Die Gerade muss waagrecht über der x-Achse liegen, zum Beispiel y = 4."],
        ["2", 1, "P(0 | −2) liegt auf der y-Achse, also t = −2. Setz x = 2 ein: 3 · 2 − 2 = 4."],
        ["3", 3, "Rechts steht 5x + x² + 8. Das x² fällt weg: 3x = 5x + 8. Also −2x = 8 und x = −4."],
        [
          "4",
          2,
          "(3a)² = 9a², mit dem Minus davor −9a². Auch 3a − a = 2a stimmt immer. Die anderen beiden nicht.",
        ],
      ],
      [
        ["5", 2, "In der Mitte steht 2 · 2x · 3 = 12x. Also (2x + 3)² = 4x² + 12x + 9."],
        [
          "6",
          3,
          "Bei 2 für jeden bleiben 3 übrig: 2x + 3. Bei 3 für jeden fehlen 2: 3x − 2. Beides ist dieselbe Anzahl.",
        ],
        [
          "7",
          4,
          "[QR] ist so lang wie [PQ]. Trag bei P 110° an und darauf dieselbe Länge ab, bei Q machst du es spiegelverkehrt.",
        ],
        ["8", 6, "Von B nach M sind es 15 − 2 = 13 nach links. Noch einmal 13 weiter liegt A bei −11."],
        ["9", 8, "Ein Fünftel sind 80, also wurden 400 befragt. 360 von 400 sind 90 %."],
        [
          "10",
          2,
          "Die Klammer muss (x − 2)² heißen und dahinter + 7 stehen. Ob Plus oder Minus davor steht, ist hier egal.",
        ],
      ],
      [
        ["11", 3, "Der Nenner x − 3 verbietet die 3. Die Nenner 4x und x + 2 verbieten die 0 und die −2."],
        ["12", 3, "Über Kreuz malnehmen: 12x = 2x + 1. Also 10x = 1 und x = 0,1."],
        ["13", 2, "Durch 0,5 teilen ist mal 2: x² − 2x + 6."],
        [
          "14",
          9,
          "Die Achse beginnt erst bei 350. Lies deshalb die Zahlen ab: Von 500 auf 450 sind es 10 % weniger.",
        ],
        ["15", 0, "Wahrscheinlichkeit"],
      ],
      [
        ["16", 8, "In den Zug passen 7 Waggons mit je 6 Plätzen, also 42 Personen. 210 € : 42 = 5 €."],
        [
          "17₁",
          5,
          "α: B liegt auf dem Thaleskreis, dort ist ein rechter Winkel. Der Winkel bei C ist der Wechselwinkel zu 55°, also α = 90° − 55° = 35°.",
        ],
        [
          "17₂",
          5,
          "β: Der Nebenwinkel zu 125° hat 55°. Das Dreieck ABC ist gleichschenklig, also hat auch β 55°.",
        ],
        [
          "18",
          6,
          "Eine Seite vom großen Quadrat ist so lang wie Länge und Breite von einem Rechteck zusammen: 9 cm. Also A = 81 cm².",
        ],
        [
          "19",
          4,
          "Die längste Seite ist a. Ihr müsste der größte Winkel gegenüberliegen, der größte ist hier aber β.",
        ],
        ["20", 7, "Der ganze Würfel hat 5³ = 125 cm³. Zwei kleine Würfel mit je x³ fehlen: 125 − 2x³."],
      ],
    ],
  },

  // ---------- 2017 ----------
  2017: {
    angabe: "2017/2017_gwt_mathematik_9i_angabe.pdf",
    loesung: "2017/2017_gwt_mathematik_9i_loesung.pdf",
    alt: true,
    seiten: [
      [
        [
          "1a",
          1,
          "Die Gerade schneidet die y-Achse bei 1,5. Von dort geht es 2 nach rechts und 1 nach unten: y = −0,5x + 1,5.",
        ],
        [
          "1b",
          1,
          "Setz x = 5 ein: 0,4 · 5 − 3 = −1. Das ist der y-Wert von P, also liegt P auf der Geraden.",
        ],
        [
          "1c",
          1,
          "t ist 2, weil R auf der y-Achse liegt. Von R nach S geht es 4 nach rechts und 12 nach oben: m = 3.",
        ],
        ["2", 1, "Parallel zur y-Achse heißt: x ist immer gleich, hier −7. Also x = −7."],
        ["3", 2, "(2x − 7)² = 4x² − 28x + 49. Mit 3x dazu sind es 4x² − 25x + 49."],
        ["4", 3, "Setz −0,5 ein. Links 3 · 3,5 = 10,5 und rechts 4,5 + 6 = 10,5. Die Lösung stimmt."],
        [
          "5",
          5,
          "α und β sind zusammen 180° − 100° = 80°. Alle vier Winkel bei A und B sind 360°, also bleiben 280°.",
        ],
      ],
      [
        [
          "6",
          4,
          "C und D liegen auf einer Parallelen im Abstand 3 cm. Die Seiten sind so lang wie [AB]. Ein Kreis um B zeigt dir, wo C liegt.",
        ],
        [
          "7",
          6,
          "Die Achse AC halbiert die andere Diagonale. M ist also die Mitte von [BD]: (8 + 4) : 2 = 6 und (1 + 5) : 2 = 3.",
        ],
        [
          "8",
          8,
          "Zuerst sind es 7 € weniger, dann 5 % von 63 €, also 3,15 €. Zusammen 10,15 €, das sind weniger als 15 % von 70 €.",
        ],
        ["9₁", 3, "D: Der erste Nenner verbietet die 0, der zweite die −3."],
        ["9₂", 3, "L: Kürze zuerst: {5/5x} = {1/x}. Über Kreuz: x + 3 = 3x, also x = 1,5."],
        ["10", 8, "Runde zuerst: 0,3 · 15 · 20 = 90. Durch 1000 sind das ungefähr 0,1."],
        [
          "11",
          2,
          "Minimum heißt: Plus vor der Klammer. Für x = −3 muss (x + 3) dastehen, am Ende − 5: (x + 3)² − 5.",
        ],
      ],
      [
        ["12", 0, "Wahrscheinlichkeit"],
        ["13", 8, "Sechs Pumpen bräuchten noch 2 Stunden. Drei Pumpen brauchen doppelt so lange: 4 h."],
        [
          "14",
          8,
          "Die Brücken sind im Bild {3/8} vom ganzen Weg auseinander, also 6 km. In 45 Minuten 6 km heißt: in 60 Minuten 8 km.",
        ],
        [
          "15",
          7,
          "Unten passen 10 · 4 · 5 = 200 cm³ hinein. Die übrigen 24 cm³ stehen im schmalen Teil 24 : 8 = 3 cm hoch, also bei 8 cm.",
        ],
      ],
      [
        [
          "16",
          4,
          "Das Parallelogramm ist nur punktsymmetrisch, das gleichschenklige Trapez nur achsensymmetrisch. Das Quadrat ist beides.",
        ],
        [
          "17",
          4,
          "Der dritte Winkel ist α = 180° − 60° − 100° = 20°. Zeichne [AC] mit 4 cm und trag bei A 20° und bei C 100° an.",
        ],
        [
          "18",
          5,
          "α + 2α = 180°, also α = 60°. Dieser Winkel kommt im rechtwinkligen Dreieck wieder vor: β = 180° − 90° − 60° = 30°.",
        ],
        [
          "19",
          5,
          "Bei gleichen Schenkeln müsste auch β 50° haben. Zusammen wären es 50° + 50° + 70° = 170° und nicht 180°.",
        ],
        [
          "20",
          6,
          "Der Umfang besteht aus sechs gleichen Teilen: 24 : 6 = 4. Also 8 cm mal 4 cm, das sind 32 cm².",
        ],
      ],
    ],
  },
};

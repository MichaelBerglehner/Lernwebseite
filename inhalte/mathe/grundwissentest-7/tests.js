/* Grundwissentest Mathematik 7: Termin, Ablauf und die echten Tests (Seite grundwissentest-7.html)

   Jedes Jahr im Herbst:
   Neuer Termin   bei termin eintragen, als "Jahr-Monat-Tag". Steht dort nur "Jahr-Monat", zeigt die Seite „Anfang“ des
                  Monats an (monatsteil) und schreibt dazu, dass der genaue Tag noch fehlt. zuletzt ist der Tag des letzten
                  Tests.
   Neuer Test     bei TESTS oben einen Block einfügen, am einfachsten den letzten kopieren.

   So ist ein Test aufgebaut:
   angabe, loesung   Dateien beim ISB, der Anfang der Adresse steht in ISB_JST
   video             [Nummer bei YouTube, Name des Kanals], ohne Video weglassen. Mehrere Videos: [[…], […]]
   alt               true: Test nach dem alten Lehrplan
   seiten            vier Seiten, jede ist eine Liste mit Aufgaben
   Eine Aufgabe ist [Nummer, Thema, So geht’s, Stelle im Video, welches Video]. Sie bringt immer einen Punkt. Die letzte Zahl
   braucht man nur ab dem zweiten Video.
   Thema             Nummer der Kachel zum Üben (1 bis 9), 0 für Stoff, den man bis Klasse 6 nicht mehr lernt. Dann steht
                     statt „So geht’s“ nur sein Name.

   Kurzschreibweise in den Texten: {3/4} Bruch

   Aufgaben des ISB werden nur verlinkt, nicht abgeschrieben. Die Erklärungen sind selbst geschrieben. */

const ISB_JST =
  "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Grundwissenstests_Mathematik/";

const JST = {
  id: "m7",
  titel: "Grundwissentest",
  wer: "Für alle, die in die 7. Klasse kommen",
  termin: "2027-10",
  monatsteil: "Anfang",
  zuletzt: "2. Oktober 2026",
  gesamt: 23,
  bis: 6,
  punkte: [
    "Du hast 45 Minuten für etwa 20 kurze Aufgaben. Meistens gibt es zusammen 23 Punkte.",
    "Es kommt dran, was du in der 5. und 6. Klasse gelernt hast, zum Beispiel Brüche, Prozent und Flächen.",
    "Der Taschenrechner bleibt in der Tasche. Du brauchst Zirkel, Geodreieck und einen spitzen Bleistift.",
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
  mehr: [
    [
      "Alle Grundwissentests",
      "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/grundwissentests-mathematik/",
    ],
  ],
};

// Die Kacheln zum Üben: 1-brueche.js bis 9-sachaufgaben.js fügen sich hier ein
const JST_UEBEN = [];

const TESTS = {
  // ---------- 2026 ----------
  2026: {
    angabe: "2026/2026_GWT_Mathematik_7_Angabe.pdf",
    loesung: "2026/2026_GWT_Mathematik_7_Loesung.pdf",
    video: ["Jc_9xPoEqZE", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Mach die Brüche gleichnamig: {1/4} = {2/8}. Dann {1/8} + {2/8} = {3/8}.", "0:17"],
        [
          "1b",
          1,
          "12 · 5 = 60. Beide Zahlen haben zusammen zwei Stellen nach dem Komma, also 0,60 = 0,6.",
          "2:29",
        ],
        ["1c", 2, "Die Klammer zuerst: 2 − 4 = −2. Dann 3 · (−2) = −6 und 7 − 6 = 1.", "3:11"],
        ["1d", 2, "Ohne Klammer wird nur die 3 quadriert: −3² = −(3 · 3) = −9.", "3:56"],
        [
          "2",
          3,
          "60 % sind {3/5}. Drei Dreiecke liegen schon, also sind es insgesamt fünf. Zwei fehlen noch.",
          "4:50",
        ],
        ["3", 3, "25 % sind ein Viertel. Der ganze Preis ist viermal so viel: 4 · 125 € = 500 €.", "6:30"],
        [
          "4",
          8,
          "Von 8:15 bis 15:15 Uhr sind es 7 Stunden, also 420 Minuten. Das sind 7 Minuten zu viel: 413.",
          "7:40",
        ],
      ],
      [
        ["5", 2, "Rechne die Potenz aus: 3⁴ = 3 · 3 · 3 · 3 = 81. Das ist eine ungerade Zahl.", "9:50"],
        [
          "6",
          5,
          "Ohne den Unterschied von 3 wären beide Zahlen gleich groß: 12 : 2 = 6. Die andere ist 6 + 3 = 9.",
          "11:01",
        ],
        [
          "7",
          6,
          "Der Winkel ist überstumpf. Miss den kleinen daneben und zieh ihn von 360° ab: 360° − 20° = 340°.",
          "13:30",
        ],
        ["8", 9, "Ein Drittel vom Kreis hat am Mittelpunkt 360° : 3 = 120°. Der Rest sind {2/3}.", "14:15"],
        [
          "9",
          6,
          "Auf einer Seite einer Geraden sind es zusammen 180°. Zieh alles ab, was du kennst: 180° − 90° − 19° − 21° = 50°.",
          "15:45",
        ],
      ],
      [
        [
          "10",
          3,
          "{5/4} ist {1/4} mehr als 1. Teile die Strecke von 0 bis 1 in vier gleiche Teile und geh fünf davon nach rechts.",
          "17:45",
        ],
        [
          "11",
          5,
          "Lies im Diagramm zwei Werte ab und setz sie ein. Bei x = 0 kommt 1 heraus, bei x = 2 kommt 2 heraus. Das passt nur zu 0,5x + 1.",
          "18:44",
        ],
        [
          "12",
          7,
          "A = {1/2} · (a + c) · h. Aus 7 = {1/2} · (5 + c) · 2 wird 7 = 5 + c, also c = 2 cm.",
          "20:00",
        ],
        ["13", 5, "Aus minus minus wird plus: x + 2 = 2,5. Auf beiden Seiten minus 2: x = 0,5.", "21:34"],
        [
          "14",
          6,
          "Leg die Mittellinie vom Geodreieck auf AB und verschieb es, bis die lange Kante durch P geht.",
          "22:08",
        ],
      ],
      [
        [
          "15",
          1,
          "Oben steht 3 · 2 = 6. Damit {1/2} herauskommt, muss unten 12 stehen, also 4 · 3.",
          "22:52",
        ],
        ["16", 4, "Bis 1 649 999 wird auf 1 600 000 abgerundet. Ab 1 650 000 rundet man schon auf.", "23:50"],
        [
          "17",
          9,
          "Ein Schritt vom Mädchen ist ungefähr 50 cm lang, der vom Dinosaurier dreimal so lang: 1,50 m. 2000 · 1,50 m = 3000 m.",
          "24:41",
        ],
        [
          "18",
          8,
          "Zerlege den Körper in zwei Quader: 2 · 7 · 5 = 70 und 3 · 4 · 5 = 60. Zusammen sind es 130 cm³.",
          "28:25",
        ],
        [
          "19",
          7,
          "Ein Quadrat ist auch ein Drachenviereck. Also A = {1/2} · e · f = {1/2} · 8 · 8 = 32 cm².",
          "30:20",
        ],
      ],
    ],
  },

  // ---------- 2025 ----------
  2025: {
    angabe: "2025/2025_GWT_Mathematik_7_Angabe.pdf",
    loesung: "2025/2025_GWT_Mathematik_7_Loesung.pdf",
    video: ["hnxQ4Iyq_SY", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Komma unter Komma: 1,09 + 1,06 = 2,15.", "0:28"],
        ["1b", 1, "Zähler mal Zähler, Nenner mal Nenner: {1/5} · {1/5} = {1/25}.", "2:14"],
        ["1c", 2, "Punkt vor Strich: 6 · (−2) = −12 und 3 · 4 = 12. Dann −12 − 12 = −24.", "1:13"],
        ["1d", 1, "1,2² = 1,2 · 1,2. Weil 12 · 12 = 144 ist, kommt 1,44 heraus.", "2:50"],
        [
          "2",
          3,
          "Zähle die Lose: Es sind 24. {1/3} davon sind 8. Zwei sind schon beschriftet, sechs fehlen noch.",
          "4:15",
        ],
        ["3", 3, "Miss die Strecke: 5 cm. 10 % davon sind 0,5 cm, 60 % sind 6 · 0,5 = 3 cm.", "5:48"],
        ["4", 3, "Beide Zähler sind kleiner als ihr Nenner. Solche Brüche nennt man echte Brüche.", "9:22"],
      ],
      [
        ["5", 8, "2,5 h = 150 min. Dazu 100 min sind 250 min.", "12:45"],
        [
          "6",
          4,
          "Durch 5 teilbar und ungerade: Die letzte Ziffer ist 5. Dann brauchst du noch eine Quersumme, die durch 3 teilbar ist, zum Beispiel bei 10 005.",
          "13:55",
        ],
        [
          "7",
          6,
          "S ist der Scheitel. Leg das Geodreieck an [SP an und trag 135° gegen den Uhrzeigersinn ab.",
          "15:12",
        ],
        [
          "8a",
          9,
          "An der Achse steht „in 10 000“. Die Säule von Band 3 reicht bis 5, das sind also 50 000 Bücher und nicht 500 000.",
          "16:37",
        ],
        ["8b", 9, "360 000 € : 12 € = 30 000 Bücher. Die Säule reicht also bis 3.", "18:42"],
        [
          "9",
          6,
          "Neben den 75° bleiben über der waagrechten Geraden 180° − 75° = 105°. Darunter liegt der Scheitelwinkel zu 25°: 105° + 25° = 130°.",
          "19:59",
        ],
      ],
      [
        [
          "10",
          3,
          "Kleiner als 1 heißt: Der Nenner ist größer als 2. {2/3} = {10/15} ist größer als {8/15}. {2/4} ist schon zu klein.",
          "22:32",
        ],
        ["11", 5, "7² = 49 und −1 + 49 = 48. Die 2x bleiben stehen: 2x + 48.", "24:50"],
        [
          "12",
          7,
          "Der kleine Aufsatz in Figur 1 macht den Umfang um zwei Kästchenlängen größer. Eine Einbuchtung, die eine Länge tief ist, schafft das auch.",
          "25:50",
        ],
        ["13", 5, "2⁴ = 16. Aus 16 = x + 15 wird x = 1.", "27:56"],
        [
          "14",
          4,
          "Auf Zehner runden: Rechts daneben steht bei den Einern eine 9, also aufrunden auf 20.",
          "28:41",
        ],
        [
          "15",
          9,
          "Ein Blatt ist 21 cm breit und passt ungefähr viermal nebeneinander auf den Tisch: 4 · 21 = 84 cm.",
          "29:30",
        ],
      ],
      [
        [
          "16",
          6,
          "Zeichne von A eine Linie senkrecht zu s. Auf der anderen Seite ist der Bildpunkt genauso weit weg: A′(2,5 | 3).",
          "32:20",
        ],
        [
          "17",
          7,
          "Das Rechteck ist 3 · 2 = 6 cm² groß. Ein Dreieck mit 2 cm Höhe braucht dafür eine 6 cm lange Grundseite: {1/2} · 6 · 2 = 6.",
          "33:20",
        ],
        [
          "18",
          8,
          "Der Boden ist 8 · 5 = 40 dm² groß. 80 : 40 = 2, das Wasser steht also 2 dm hoch.",
          "35:12",
        ],
        ["19", 7, "Grundseite mal Höhe: 4 · 2,5 = 10 cm². Die zweite Seite brauchst du nicht.", "36:29"],
      ],
    ],
  },

  // ---------- 2024 ----------
  2024: {
    angabe: "2024/2024_GWT_Mathe_7_Angabe.pdf",
    loesung: "2024/2024_GWT_Mathe_7_Loesung.pdf",
    video: ["H5p-nrDFCxU", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 2, "Punkt vor Strich: 14 : 7 = 2, dann 56 + 2 = 58.", "0:33"],
        ["1b", 1, "Nimm beide Zahlen mal 100, dann ist das Komma weg: 200 : 5 = 40.", "1:05"],
        ["1c", 2, "(−2)² = 4, weil Minus mal Minus Plus ergibt. Dann −2 + 4 = 2.", "2:20"],
        ["1d", 1, "{1/5} = {2/10}. Dann {1/10} − {2/10} = −{1/10}.", "2:47"],
        ["2", 3, "Der Quader besteht aus 16 gleichen Bausteinen, 3 davon sind dunkel: {3/16}.", "3:25"],
        ["3", 3, "Es fehlen 30 %. 10 % von 60 Punkten sind 6, also fehlen 3 · 6 = 18 Punkte.", "4:12"],
        [
          "4",
          4,
          "Schreib alle Paare auf: 1 · 24, 2 · 12, 3 · 8 und 4 · 6. Die Summen sind 25, 14, 11 und 10.",
          "5:30",
        ],
      ],
      [
        ["5", 3, "0,8 : 4 = 0,2. Drei Viertel sind 3 · 0,2 = 0,6 Liter.", "6:45"],
        [
          "6",
          4,
          "Ohne die 9 am Ende ist die Zahl gerade. Die übrigen Ziffern haben die Summe 32. Nimmst du die 2 weg, sind es 30, und das ist durch 3 teilbar.",
          "8:50",
        ],
        [
          "7",
          6,
          "Leg die 0 vom Geodreieck an den Scheitel. Der Winkel ist spitz, also liest du 52° ab.",
          "10:47",
        ],
        ["8a", 9, "Lies bei 15 Minuten beide Preise ab: 6 € und 2 €. Der Unterschied ist 4 €.", "12:04"],
        [
          "8b",
          9,
          "Zu jeder Zeit gehört jetzt der halbe Preis, zum Beispiel 4 € statt 8 € bei 20 Minuten. Auch dieser Graph ist eine Halbgerade ab dem Ursprung.",
          "13:08",
        ],
      ],
      [
        ["9", 6, "An einer Geraden sind es zusammen 180°: 180° − 62° − 73° = 45°.", "14:00"],
        ["10", 3, "Teile Zähler und Nenner durch 12: {60/72} = {5/6}.", "15:35"],
        [
          "11",
          5,
          "Setz jede Zahl für x ein. Bei x = 0 kommt 0,5 · (0 − 3) = −1,5 heraus. Dieser Wert stimmte nicht.",
          "16:08",
        ],
        [
          "12",
          7,
          "Zerlege das Sechseck in ein Rechteck und zwei Dreiecke, berechne jede Fläche und zähle alles zusammen.",
          "18:00",
        ],
        ["13", 5, "Rechts steht 3 − 9 = −6. Aus x : 3 = −6 wird x = −6 · 3 = −18.", "20:25"],
        ["14", 4, "An der dritten Stelle nach dem Komma steht eine 4, also abrunden: 0,38.", "21:03"],
      ],
      [
        [
          "15",
          8,
          "Die Tür ist 1 m breit. Damit schätzt du den Karton: 1 m lang, 0,5 m breit und 0,5 m hoch, also 0,25 m³.",
          "21:45",
        ],
        [
          "16",
          6,
          "Miss senkrecht von A zu g. B liegt halb so weit weg von g. Auf welcher Seite, ist egal.",
          "24:30",
        ],
        [
          "17",
          7,
          "Der Umfang vom Dreieck ist 3 · 8 = 24 cm. Beim Rechteck sind Länge und Breite zusammen 12 cm, also 12 − 8 = 4 cm.",
          "26:15",
        ],
        [
          "18",
          8,
          "1 cm auf der Karte ist 1 km. Schon der mittlere Teil vom Weg ist 3 cm lang, der ganze Weg also länger als 3 km.",
          "27:53",
        ],
        ["19", 7, "A = {1/2} · e · f = {1/2} · 9 · 6 = 27 cm².", "30:12"],
      ],
    ],
  },

  // ---------- 2023 ----------
  2023: {
    angabe: "2023/2023_GWT_Mathe_7_Angabe.pdf",
    loesung: "2023/2023_GWT_Mathe_7_Loesung.pdf",
    video: [
      ["eYfP5u9Gcv0", "Herr Peter erklärt"],
      ["aS0PZ_zM8kc", "Herr Peter erklärt"],
    ],
    seiten: [
      [
        ["1a", 1, "{2/3} = {4/6}. Dann {4/6} + {1/6} = {5/6}.", "0:55"],
        ["1b", 1, "Mal 0,1 ist dasselbe wie geteilt durch 10: 8,4 · 0,1 = 0,84.", "2:05"],
        ["1c", 1, "Punkt vor Strich: 0,5 · 3 = 1,5, dann 1,5 − 1,5 = 0.", "2:43"],
        ["1d", 2, "In der Klammer kommt −2 heraus. −(−2) + 3 = 2 + 3 = 5.", "3:38"],
        [
          "2",
          3,
          "Auf dem Brett liegen 50 Steine, 25 davon sind dunkel. Das ist die Hälfte, also 50 %.",
          "4:12",
        ],
        ["3", 3, "8 Wörter sind ein Viertel. Alle zusammen sind 4 · 8 = 32, es fehlen also noch 24.", "5:15"],
        ["4", 8, "7,1 cm = 71 mm. 71 − 6 = 65 mm, das sind 6,5 cm.", "6:22"],
        [
          "5",
          1,
          "Im Ergebnis stehen drei Ziffern hinter dem Komma. Beide Faktoren brauchen zusammen auch drei, zum Beispiel 40,01 · 500,2.",
          "6:58",
        ],
      ],
      [
        [
          "6",
          4,
          "Mit der 2 vorne kommst du bis 2987, das ist nur 13 weg. Mit der 3 vorne geht es erst bei 3024 los.",
          "7:55",
        ],
        [
          "7",
          6,
          "220° ist überstumpf. Zeichne den kleinen Winkel auf der anderen Seite: 360° − 220° = 140°.",
          "9:00",
        ],
        [
          "8a",
          9,
          "Lies die Mitglieder an der waagrechten Achse ab: A hat 2000, B hat 3000. Das ist nicht gleich viel.",
          "10:27",
        ],
        [
          "8b",
          9,
          "A und E haben zusammen 2000 + 6000 = 8000 Mitglieder, die Hälfte sind 4000. Ohne Meisterschaft liegt F ganz unten.",
          "11:40",
        ],
        [
          "9",
          6,
          "Neben den 150° bleiben 30°. 80° − 30° = 50°, und α liegt diesem Winkel genau gegenüber.",
          "12:21",
        ],
        [
          "10",
          3,
          "0,25 = {1/4}. Erweitere, bis der Nenner zwei Stellen hat, zum Beispiel mit 3: {3/12}.",
          "13:44",
        ],
      ],
      [
        ["11", 5, "Setz ein: x = −1 ergibt −3, x = 0 ergibt −1 und x = 2 ergibt 3.", "0:10", 2],
        [
          "12",
          7,
          "Gleiche Grundseite und gleiche Höhe ergeben die gleiche Fläche. Setz die Spitze genau über die Mitte der Basis.",
          "0:50",
          2,
        ],
        ["13", 5, "Rechts steht −12. −12 geteilt durch −3 ist 4.", "1:18", 2],
        ["14", 4, "Auf 0,73 gerundet wird alles ab 0,725. Die kleinste passende Zahl ist 0,7252.", "2:15", 2],
        [
          "15",
          8,
          "Der Karton fasst 9 · 6 · 7 = 378 cm³, ein Würfel 3 · 3 · 3 = 27 cm³. 378 − 12 · 27 = 54 cm³.",
          "3:58",
          2,
        ],
      ],
      [
        [
          "16",
          9,
          "Der längste Pfeiler ist 330 − 60 = 270 m hoch und im Bild 3 cm lang. Die Brücke ist im Bild dreimal so lang: 810 m.",
          "7:32",
          2,
        ],
        [
          "17",
          6,
          "Der Kreis bleibt nur dann an seinem Platz, wenn sein Mittelpunkt auf der Achse liegt.",
          "9:15",
          2,
        ],
        [
          "18",
          7,
          "Eine 5 m lange Seite ist die Wand. Für die anderen drei Seiten sind 19 m da: 5 + 7 + 7. Die Fläche ist 5 · 7 = 35 m², also zu klein.",
          "10:35",
          2,
        ],
        ["19", 7, "A = {1/2} · e · f = {1/2} · 8 · 6 = 24 cm².", "12:05", 2],
      ],
    ],
  },

  // ---------- 2022 ----------
  2022: {
    angabe: "2022/_A__2022_GWT_Mathe_7_Angabe.pdf",
    loesung: "2022/_B__2022_GWT_Mathe_7_Loesung.pdf",
    video: ["FA0H8zrhp68", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Von links nach rechts: 1,1 − 0,3 = 0,8, dann 0,8 + 2 = 2,8.", "1:20"],
        ["1b", 1, "{2/5} · {1/3} = {2/15}. Verschiedene Vorzeichen ergeben Minus: −{2/15}.", "1:55"],
        ["1c", 2, "(−1) · (−1) · (−1) = −1. Bei einem ungeraden Exponenten bleibt das Minus.", "2:35"],
        ["1d", 2, "Punkt vor Strich: 4 : 2 = 2, dann 6 + 2 = 8.", "3:57"],
        ["2", 3, "{2/3} von 300 g sind 200 g. Von den übrigen 100 g bleibt die Hälfte: 50 g.", "4:38"],
        [
          "3",
          3,
          "Bring alle Brüche auf den Nenner 12: {3/12}, {4/12}, {6/12} und {9/12}. Jetzt kannst du sie leicht ordnen.",
          "7:05",
        ],
      ],
      [
        [
          "4",
          5,
          "Jedes weitere Haus braucht 5 Hölzchen, dazu kommt ganz am Anfang noch eines: 5x + 1.",
          "10:42",
        ],
        [
          "5",
          4,
          "Hinten muss die 5 stehen. Davor sollen 7 und 3, denn 7 + 3 + 5 = 15 ist durch 3 teilbar: 735.",
          "14:14",
        ],
        ["6", 6, "Der Scheitel ist S. Der Winkel ist stumpf, also liest du 160° ab und nicht 20°.", "15:30"],
        ["7", 3, "10 % von 250 g sind 25 g, 80 % sind 8 · 25 = 200 g.", "16:48"],
        ["8", 6, "An einer Geraden sind es zusammen 180°: 180° − 90° − 60° = 30°.", "19:22"],
        ["9", 1, "Von {5/6} bis {7/6} fehlen {2/6} = {1/3}. In die Lücke gehört also die 1.", "20:20"],
      ],
      [
        [
          "10",
          7,
          "Die Grundseite ist 6 cm lang. Für 9 cm² muss die Höhe 3 cm sein: {1/2} · 6 · 3 = 9.",
          "21:30",
        ],
        ["11", 5, "Aus x − (−1) wird x + 1. Aus x + 1 = −3 folgt x = −4.", "24:45"],
        ["12", 2, "60 : 2 : 3 = 10. In der Klammer muss also 10 herauskommen: 6 + 4.", "25:20"],
        ["13", 4, "Rechts neben den Hundertern steht eine 4, also abrunden: 4000.", "26:01"],
        ["14", 8, "In den Pool passen 6 · 4 · 2 = 48 m³. 48 : 2 = 24 Stunden.", "26:43"],
        [
          "15",
          9,
          "Plattform A liegt 3 m · 100 = 300 m hoch. B liegt im Bild 1,5-mal so hoch, also bei 450 m.",
          "28:10",
        ],
      ],
      [
        ["16", 8, "1,5 Minuten sind 1 min 30 s. Das ist weniger als 1 min 39 s.", "30:48"],
        [
          "17",
          6,
          "Die Spiegelachse geht durch die beiden Punkte, in denen sich die Kreise schneiden. Daran spiegelst du P.",
          "32:15",
        ],
        [
          "18",
          7,
          "A = {1/2} · (14 + 6) · 4 = 40 cm². Die schrägen Seiten b und d brauchst du nicht.",
          "34:15",
        ],
        ["19", 7, "4 cm² heißt: 2 cm lange Seiten. Dreimal so lang sind 6 cm, also 6 · 6 = 36 cm².", "35:45"],
        ["20", 8, "2,5 kg sind 2500 g. 2500 : 500 = 5 g.", "37:20"],
      ],
    ],
  },

  // ---------- 2021 ----------
  2021: {
    angabe: "2021/2021_gwt_mathe_7_angabe.pdf",
    loesung: "2021/2021_gwt_mathe_7_loesung.pdf",
    video: ["E8-lkDmNlpI", "ObachtMathe"],
    seiten: [
      [
        ["1a", 1, "{1/2} = {2/4}. Dann {5/4} − {2/4} = {3/4}.", "0:15"],
        ["1b", 1, "Ein halb passt sechsmal in die 3. Oder beide Zahlen mal 10: 30 : 5 = 6.", "0:45"],
        ["1c", 2, "Die Klammer zuerst: 9 − 3 = 6. Dann −10 − 6 = −16.", "1:00"],
        ["1d", 2, "Punkt vor Strich: 4 · 2,5 = 10. Dann 5 − 10 = −5.", "1:22"],
        [
          "2",
          3,
          "{2/5} von 10 000 m sind 4000 m. Nele trägt ihn 3000 m, für den Vater bleiben auch 3000 m. 4000 m ist am meisten.",
          "1:38",
        ],
        ["3", 1, "5 · 8 = 40 und 40 : 10 = 4. Es fehlt die 8.", "2:33"],
        [
          "4",
          3,
          "Links sind 4 von 12 Kästchen schwarz, also {1/3}. Rechts sind es 9 Dreiecke, {1/3} davon sind 3.",
          "2:57",
        ],
      ],
      [
        ["5", 5, "Setz x = 1 ein: 1² + 1 = 2. In der Tabelle stand 3.", "3:38"],
        [
          "6",
          4,
          "Vorne soll eine möglichst kleine Ziffer stehen: die 1. Bis 9 fehlen dann noch 8, also 18.",
          "4:36",
        ],
        ["7", 6, "S ist der Scheitel. Trag von [SA aus 150° gegen den Uhrzeigersinn ab.", "4:58"],
        ["8", 3, "1 % von 4000 sind 40. 0,5 % sind die Hälfte davon: 20.", "5:37"],
        ["9", 8, "Der ganze Turm hat 20 · 4 · 3 = 240 cm³. Ein Klotz ist ein Viertel davon: 60 cm³.", "6:14"],
        [
          "10",
          6,
          "Von A bis zur Geraden links oben sind es 180° − 60° = 120°. Dazu kommt noch ein rechter Winkel bis B: 210°.",
          "6:55",
        ],
      ],
      [
        ["11", 7, "Grundseite mal Höhe: 4 · 2 = 8.", "7:42"],
        ["12", 5, "Auf beiden Seiten minus 2: x = −6,5 − 2 = −8,5.", "8:14"],
        [
          "13",
          5,
          "x wäre −4. Das ist aber keine natürliche Zahl, also gibt es hier keine Lösung: L = { }.",
          "8:38",
        ],
        ["14", 4, "Bis 3,334 wird auf 3,33 abgerundet, bei 3,335 rundet man schon auf.", "9:05"],
        [
          "15",
          9,
          "Miss die Strecke: 5 cm sind 2500 km. 2500 : 500 = 5 Stunden, dazu noch eine halbe Stunde: 5,5 h.",
          "9:25",
        ],
      ],
      [
        ["16", 3, "10 % von 200 g sind 20 g, 5 % sind 10 g, zusammen 30 g.", "10:17"],
        [
          "17",
          6,
          "B liegt auf der Achse und bleibt, wo er ist. A und C spiegelst du senkrecht zur Achse, gleich weit auf die andere Seite.",
          "10:50",
        ],
        ["18", 8, "24 · 10 s = 240 s, das sind 4 Minuten.", "11:22"],
        ["19", 7, "Zwei Schenkel sind 2 · 5 = 10 cm lang. Für die Basis bleiben 18 − 10 = 8 cm.", "11:48"],
        ["20", 3, "10 % von 50 € sind 5 €. 50 % von 10 € sind auch 5 €.", "12:10"],
      ],
    ],
  },

  // ---------- 2020 ----------
  2020: {
    angabe: "2020/2020_gwt_mathe_7_angabe.pdf",
    loesung: "2020/2020_gwt_mathe_7_loesung.pdf",
    video: ["cP2G80OWwGw", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "5 · 23 = 115. Beide Zahlen haben zusammen zwei Stellen nach dem Komma: 1,15.", "1:35"],
        ["1b", 2, "Punkt vor Strich: 2 · (−1) = −2. Dann −3 − (−2) = −3 + 2 = −1.", "4:26"],
        ["1c", 2, "Die Potenz zuerst: 2³ = 8. Dann 8 + 94 = 102.", "6:18"],
        ["1d", 1, "Gleicher Nenner, also nur die Zähler: −1 + 3 = 2. Das ergibt {2/5}.", "6:55"],
        [
          "2",
          8,
          "Wandle alles in Minuten um: 700 s sind knapp 12 min, 0,7 h sind 42 min. 700 s ist am kürzesten.",
          "7:27",
        ],
        ["3", 3, "0,25 = {1/4}. Mit 3 erweitert: {3/12}.", "9:45"],
        [
          "4",
          3,
          "Bei gleichem Zähler ist der Bruch mit dem größeren Nenner kleiner: {3/8} < {3/7}. Und {3/5} ist dasselbe wie {9/15}.",
          "11:47",
        ],
        [
          "5",
          5,
          "Bei x = 0 kommt −5 heraus. Von x = 0 bis x = 2 wächst der Wert um 8, also um 4 je Schritt: 4x − 5.",
          "13:43",
        ],
      ],
      [
        [
          "6",
          4,
          "Gerade wird die Zahl nur mit der 8 am Ende. 2 + 6 + 8 = 16, mit der 5 sind es 21, und das ist durch 3 teilbar: 2568.",
          "16:45",
        ],
        ["7", 8, "Ein Würfel mit 4 cm langen Kanten hätte 4 · 4 · 4 = 64 cm³ und nicht 96 cm³.", "18:15"],
        ["8", 6, "Der mittlere Winkel ist stumpf, also größer als 90°. Er hat 120° und nicht 60°.", "21:30"],
        ["9", 3, "1 % von 50 ct sind 0,5 ct. 4 ct sind also 8 %.", "23:00"],
        ["10", 3, "500 ml − 200 ml = 300 ml. {2/3} davon sind 200 ml, es bleiben 100 ml.", "25:55"],
      ],
      [
        ["11", 7, "Zeichne die 4 cm lange Basis. Die Spitze liegt 3 cm senkrecht über ihrer Mitte.", "27:20"],
        ["12", 5, "Setz x = 2 ein: 14 + 2 = 16. Auch rechts muss 16 stehen, also 17 − 1.", "29:16"],
        [
          "13",
          9,
          "Das Fenster ist 1 m hoch. Damit schätzt du die Wand: 3 m mal 5 m, also 15 m². Ohne Tür und Fenster sind es 12 m². 12 : 2 = 6.",
          "30:46",
        ],
        ["14", 6, "210° sind 30° mehr als ein gestreckter Winkel. α liegt diesen 30° gegenüber.", "33:15"],
        ["15", 9, "150 Stufen sind 30 m, also 5 Stufen für jeden Meter. 675 : 5 = 135 m.", "34:30"],
      ],
      [
        [
          "16",
          6,
          "Spiegle jeden Eckpunkt an g: senkrecht zur Achse und auf der anderen Seite gleich weit.",
          "37:40",
        ],
        [
          "17",
          7,
          "A = {1/2} · e · f = {1/2} · 5 · 3 = 7,5 cm². Die Seiten a und b brauchst du nicht.",
          "38:55",
        ],
        ["18a", 9, "Auf Hunderter gerundet sind es 6400. So hoch zeichnest du die Säule.", "40:10"],
        ["18b", 4, "Auf 6400 aufgerundet wird ab 6350.", "41:40"],
        [
          "19",
          9,
          "Zwei Erwachsene und ein Kind zum halben Preis sind so viel wie 2,5 Karten. 75 € : 2,5 = 30 €, das ist Kategorie 2.",
          "43:10",
        ],
      ],
    ],
  },

  // ---------- 2019 ----------
  2019: {
    angabe: "2019/2019_gwt_mathe_7_angabe.pdf",
    loesung: "2019/2019_gwt_mathe_7_loesung.pdf",
    seiten: [
      [
        ["1a", 1, "10,5 − 3 = 7,5. Du hast 0,1 zu viel abgezogen, also 7,6."],
        ["1b", 2, "−(−1) = 1, und in der Klammer kommt 0 heraus: 1 + 0 − 1 = 0."],
        ["1c", 1, "1{4/5} = {9/5}. Bei {9/5} · {5/2} kürzt du die Fünfer: {9/2}."],
        ["1d", 1, "Punkt vor Strich: 0,5 · 3 = 1,5. Dann 2,5 − 1,5 = 1."],
        ["2", 8, "0,125 · 1000 = 125 g. 1 cm sind 10 mm, {3/5} davon sind 6 mm."],
        [
          "3",
          3,
          "Das Netz hat 6 Quadrate, also 12 halbe. Grau sind zwei ganze und ein halbes, das sind 5 halbe: {5/12}.",
        ],
        [
          "4",
          3,
          "Nur −{5/3} ist negativ, also am kleinsten. Die anderen bringst du auf den Nenner 6: {1/6}, {4/6}, {8/6}.",
        ],
        ["5", 5, "Setz ein: x = 0 ergibt −1, x = 0,5 ergibt 0 und x = 2 ergibt 3."],
      ],
      [
        ["6", 4, "Durch 5 und durch 3 teilbar heißt: durch 15 teilbar. Das sind hier 75 und 90."],
        ["7", 7, "Lies Grundseite und Höhe ab: 3 · 2 = 6 cm²."],
        ["8", 6, "Zeichne 40° mit dem Geodreieck. Der überstumpfe Winkel ist der Rest bis 360°, also 320°."],
        ["9", 3, "20 % vom Rohr ragen über. 10 % von 15 m sind 1,5 m, 20 % sind 3 m."],
        [
          "10",
          8,
          "Der Würfel hat 4 · 4 · 4 = 64 cm³. Beim Quader sind es 8 · 4 = 32, also muss er 2 cm hoch sein.",
        ],
      ],
      [
        ["11", 7, "Länge und Breite ergeben zusammen 7 und malgenommen 12. Das sind 4 cm und 3 cm."],
        ["12", 5, "Rechts steht 6. 6 geteilt durch −2 ist −3."],
        [
          "13",
          9,
          "Nimm etwa 80 kg für einen Mann an: 80 · 5 mg = 400 mg. In einem Liter sind 200 mg, also braucht er 2 Liter.",
        ],
        [
          "14",
          6,
          "Unter der waagrechten Geraden liegt der Scheitelwinkel zu 25°. Darüber bleiben 70° − 25° = 45°, und bis 90° fehlen noch 45°.",
        ],
        [
          "15",
          9,
          "Direkt proportional heißt: doppelt so viel, doppelt so teuer. Das stimmt nur beim Benzin.",
        ],
      ],
      [
        [
          "16",
          6,
          "Drei Ecken liegen schon richtig. Zieh die Achse durch die Spitze und spiegle die Ecke, zu der noch kein Partner passt.",
        ],
        ["17a", 4, "Auf 17,83 gerundet wird ab 17,8250."],
        ["17b", 4, "17,8349 wird noch abgerundet, 17,8350 schon aufgerundet."],
        [
          "18",
          9,
          "Vergleiche jedes Feld mit einem Viertelkreis. Italien und Griechenland sind größer, alles andere ist kleiner.",
        ],
        [
          "19",
          9,
          "In Frankreich braucht man nur halb so viele Verkäufe. Es leben dort aber mehr als halb so viele Menschen wie in Deutschland.",
        ],
      ],
    ],
  },

  // ---------- 2018 ----------
  2018: {
    angabe: "2018/2018_gwt_mathe_7_angabe.pdf",
    loesung: "2018/2018_gwt_mathe_7_loesung.pdf",
    alt: true,
    seiten: [
      [
        ["1a", 2, "4² = 16 und 2³ = 8. 16 − 8 = 8."],
        ["1b", 2, "Ohne Klammern: −5 + 2 − 4 = −7."],
        ["1c", 1, "Geteilt durch einen Bruch heißt mal Kehrbruch: {3/4} · {3/5} = {9/20}."],
        ["1d", 1, "Punkt vor Strich: 0,2 · 3 = 0,6. Dann 7,8 + 0,6 = 8,4."],
        ["2", 8, "3 t = 3000 kg, und {1/5} von 1000 kg sind 200 kg: 3200 kg."],
        [
          "3",
          3,
          "60 % sind {3/5}. Teile das Reststück in drei gleich große Teile. Die ganze Figur hat fünf davon, also fehlen zwei.",
        ],
        ["4", 3, "Nimm die beiden kleinsten Brüche: {2/9} und {1/2}. Alle anderen sind größer als {1/2}."],
      ],
      [
        ["5₁", 8, "0,005 · 1000 = 5, es sind also 5 m."],
        ["5₂", 8, "1 cm² = 100 mm², also 15 cm² = 1500 mm²."],
        ["6", 8, "Zerlege den Pool: 5 · 8 · 2 = 80 m³ und 5 · 4 · 1 = 20 m³, zusammen 100 m³."],
        [
          "7",
          6,
          "Der Abstand steht senkrecht auf PQ. Miss diese Strecke: 2 cm, im Maßstab 1 : 100 also 2 m.",
        ],
        ["8", 6, "Miss den kleinen Winkel: 70°. Der überstumpfe ist 360° − 70° = 290°."],
        ["9", 7, "Länge und Breite ergeben zusammen 12. Nur 4 · 8 ergibt außerdem 32."],
        ["10", 0, "Gleichung mit zwei Schritten"],
      ],
      [
        [
          "11",
          9,
          "In einem Waggon sind 3 Reihen mit je 2 Plätzen, also 6. Miss nach: Ein Waggon passt siebenmal in den ganzen Zug. 7 · 6 = 42.",
        ],
        [
          "12",
          6,
          "Auf einer Seite von f liegen 20°, β und ein rechter Winkel: β = 180° − 90° − 20° = 70°. Auf der anderen Seite bleiben für α noch 20°, also ist α + β = 90°.",
        ],
        ["13", 3, "20 % von 60 Minuten: 10 % sind 6 Minuten, 20 % sind 12."],
        [
          "14",
          9,
          "Jede Figur braucht zwei Münzen mehr. Für 6, 7 und 8 sind es 12 + 14 + 16 = 42, also zwei zu viel.",
        ],
      ],
      [
        ["15a", 0, "Relative Häufigkeit"],
        ["15b", 3, "20 % von 80: 10 % sind 8, 20 % sind 16."],
        [
          "16",
          4,
          "Schau auf die dritte Stelle nach dem Komma. Bei 0,7692 steht dort eine 9, bei 0,005 eine 5. Beide Male aufrunden: 0,77 und 0,01.",
        ],
        ["17", 9, "Lies Dienstag und Mittwoch ab: 400 + 300 = 700."],
        [
          "18",
          6,
          "Spiegle A an g, das ergibt B. Von A und von B aus zeichnest du 3 cm parallel zu g, dort liegen D und C.",
        ],
      ],
    ],
  },

  // ---------- 2017 ----------
  2017: {
    angabe: "2017/2017_gwt_mathematik_7_angabe.pdf",
    loesung: "2017/2017_gwt_mathematik_7_loesung.pdf",
    alt: true,
    seiten: [
      [
        ["1a", 1, "1{2/3} = {5/3} = {15/9}. Dann {15/9} + {1/9} = {16/9}."],
        ["1b", 2, "5² = 25 und −(−4) = + 4. Zusammen −2 + 25 + 4 = 27."],
        ["1c", 1, "Beide Zahlen mal 100: 150 : 15 = 10."],
        ["1d", 1, "Die Klammer zuerst: 16,4 − 6,6 = 9,8. Dann 9,8 : 2 = 4,9."],
        ["2", 8, "15 Minuten sind ein Viertel von einer Stunde, also 0,25 h."],
        ["3", 3, "Das Rechteck hat 30 Kästchen. {1/6} davon sind 5 Kästchen."],
        [
          "4",
          4,
          "Die Würfel müssen überall genau passen. Such den größten gemeinsamen Teiler von 30, 15 und 10: 5 cm.",
        ],
        ["5", 8, "0,005 · 1000 = 5 m, und 15 cm² = 15 · 100 mm² = 1500 mm²."],
      ],
      [
        ["6", 8, "Der Stein verdrängt so viel Wasser, wie er selbst groß ist: 100 · 40 · 7 = 28 000 cm³."],
        [
          "7",
          6,
          "Überlege zuerst, welche Art von Winkel es ist: 20° ist spitz, 95° stumpf und 200° überstumpf.",
        ],
        ["8", 6, "Zeichne die Mauer senkrecht zum Boden. Oben an der Mauer trägst du 37° an."],
        ["9", 7, "600 : 30 = 20 m breit. Es fehlen noch 30 + 20 + 20 = 70 m."],
        ["10", 0, "Relative Häufigkeit"],
      ],
      [
        ["11", 7, "Rechteck minus Quadrat: 12 · 5 − 3 · 3 = 60 − 9 = 51 cm²."],
        ["12", 6, "Nebenwinkel sind zusammen 180° groß. Ohne die 80° mehr sind es 100°, also α = 50°."],
        ["13", 9, "60 : 4 = 15. Die Maschine braucht 15 · 5 s = 75 s."],
        [
          "14",
          9,
          "Zwischen den Schleusen sind es 16 km. Die Brücken sind im Bild halb so weit auseinander, also 8 km. Dafür braucht das Schiff 1 Stunde.",
        ],
        ["15", 0, "Gleichung mit zwei Schritten"],
      ],
      [
        ["16", 4, "Bis 1,2349 wird auf 1,23 abgerundet, ab 1,2350 rundet man auf."],
        [
          "17a",
          9,
          "In Müsam waren es 40 000 mehr, in Flockhausen gleich viele. In Kornburg fehlen also noch 20 000 mehr: 80 000.",
        ],
        ["17b", 3, "Von 80 000 auf 120 000 sind es 40 000 mehr. Das ist die Hälfte von 80 000, also 50 %."],
        [
          "18",
          9,
          "Die Hälfte sind 9 Lose, also hatte Sophia 18 und Marie 6. Zusammen sind es 24, das reicht nicht.",
        ],
        [
          "19",
          6,
          "Falte in Gedanken: Nur beim Pfeil passen beide Hälften genau aufeinander, und zwar bei einer einzigen Linie.",
        ],
      ],
    ],
  },
};

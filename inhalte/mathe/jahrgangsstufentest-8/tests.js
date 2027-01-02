/* Jahrgangsstufentest Mathematik 8 II/III: Termin, Ablauf und die echten Tests (Seite jahrgangsstufentest.html)

   Jedes Jahr im Herbst:
   Neuer Termin   bei termin eintragen, als "Jahr-Monat-Tag". Steht dort nur "Jahr-Monat", zeigt die Seite „Ende“ des
                  Monats an und schreibt dazu, dass der genaue Tag noch fehlt.
   Neuer Test     bei TESTS oben einen Block einfügen, am einfachsten den letzten kopieren.

   So ist ein Test aufgebaut:
   angabe, loesung   Dateien beim ISB, der Anfang der Adresse steht in ISB_JST
   video             [Nummer bei YouTube, Name des Kanals], ohne Video weglassen
   alt               true: Test nach dem alten Lehrplan
   seiten            vier Seiten, jede ist eine Liste mit Aufgaben
   Eine Aufgabe ist [Nummer, Thema, So geht’s, Stelle im Video]. Sie bringt immer einen Punkt. Hat eine Nummer zwei
   Punkte, stehen hier zwei Einträge.
   Thema             Nummer der Kachel zum Üben (1 bis 9), "z" für Rechnen mit rationalen Zahlen,
                     0 für Stoff, den man bis Klasse 7 nicht mehr lernt. Dann steht statt „So geht’s“ nur sein Name.

   Kurzschreibweisen in den Texten:
   {3/4} Bruch   {3|7} Vektor   {AB} Pfeil von A nach B   {8 1; −2 6} Determinante

   Aufgaben des ISB werden nur verlinkt, nicht abgeschrieben. Die Erklärungen sind selbst geschrieben. */

const ISB_JST =
  "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Jahrgangsstufenarbeiten/Mathematik/";

const JST = {
  id: "m8",
  titel: "Jahrgangsstufentest",
  wer: "Für alle, die in die 8. Klasse kommen: Zweig II, IIIa und IIIb",
  termin: "2027-09",
  gesamt: 21,
  bis: 7,
  punkte: [
    "Du hast 45 Minuten für etwa 20 kurze Aufgaben. Zusammen gibt es 21 Punkte.",
    "Taschenrechner und Formelsammlung bleiben in der Tasche. Du brauchst Zirkel, Geodreieck und einen spitzen Bleistift.",
    "Es gibt nur ganze Punkte, bei fast jeder Aufgabe genau einen. Rechne also jede Aufgabe zu Ende.",
    "Hängst du fest, mach mit der nächsten Aufgabe weiter und komm am Schluss zurück.",
    "Ob der Test für deine Note zählt, sagt dir deine Lehrkraft.",
  ],
  // Notenschlüssel aus dem Lösungsmuster: [ab so vielen Punkten, Note]
  schluessel: "Notenschlüssel des ISB von 2024",
  noten: [
    [17, 1],
    [14, 2],
    [11, 3],
    [8, 4],
    [5, 5],
    [0, 6],
  ],
  // Themen ohne eigene Kachel
  sonst: { z: ["Rationale Zahlen", "mathe.html#6-rat"] },
  mehr: [
    [
      "Alle Jahrgänge seit 2001",
      "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/jahrgangsstufentests/mathematik/",
    ],
  ],
};

// Die Kacheln zum Üben: 1-potenzen.js bis 9-daten.js fügen sich hier ein
const JST_UEBEN = [];

const TESTS = {
  // ---------- 2026 ----------
  2026: {
    angabe: "2026/2026_JT_Mathematik_8II_III_Angabe.pdf",
    loesung: "2026/2026_JT_Mathematik_8II_III_Loesung.pdf",
    seiten: [
      [
        ["1a", 1, "Gleiche Basis, also Exponenten addieren: (−10)² · (−10)³ = (−10)⁵ = −100 000. Der Exponent 5 ist ungerade, deshalb bleibt das Minus."],
        ["1b", 1, "Jede Zahl außer 0 ergibt hoch 0 immer 1."],
        ["2", 1, "Die Exponenten sind gleich, also rechnest du nur mit den Basen: 3 · 6 = 18. Es fehlt die 6."],
        ["3 ε", 4, "Im rechten Teildreieck stehen schon 40° und 80°. Es bleibt ε = 180° − 40° − 80° = 60°."],
        ["3 φ", 4, "φ ist ein Außenwinkel. Er ist so groß wie die beiden Innenwinkel, die nicht daneben liegen. Bei C sind es 22° + 60° = 82°, bei B 80°: φ = 82° + 80° = 162°."],
        ["4", 6, "Spitze minus Fuß: 5 − 2 = 3 und 14 − 7 = 7, also {3|7}."],
        ["5", 1, "Das Minus im Exponenten macht einen Bruch daraus: 8⁻² = {1/8²} = {1/64}. Negativ wird die Zahl dadurch nicht."],
      ],
      [
        ["6", 6, "So rechnest du eine Determinante aus: links oben mal rechts unten, davon rechts oben mal links unten abziehen. Am größten wird sie mit 8 und 6 auf der einen und 1 und −2 auf der anderen Diagonalen: 8 · 6 − 1 · (−2) = 50."],
        ["7", 5, "Auf dem Thaleskreis ist der Winkel bei C genau 90° groß. Weiter innen wird er größer. C liegt also im Kreis, aber nicht auf der Strecke von A nach B."],
        ["8", 5, "Zeichne die Mittelsenkrechten von zwei Seiten. Ihr Schnittpunkt ist der Mittelpunkt des Umkreises, denn er ist von allen drei Ecken gleich weit entfernt."],
        ["9", 3, "Zusammenfassen: 10x − 4 = 96. Plus 4: 10x = 100. Geteilt durch 10: x = 10, also L = {10}."],
        ["10", 2, "Setz x = 2 ein: 4 cm lang, 2 cm breit, 6 cm hoch. V = 4 · 2 · 6 = 48, also 48 cm³."],
      ],
      [
        ["11", 4, "Stufenwinkel an parallelen Geraden sind gleich groß. Zusammen 180° ergeben zum Beispiel Nebenwinkel."],
        ["12", 2, "x² · x = x³. Dazu kommt noch ein x³, das sind zusammen 2x³."],
        ["13", 3, "Zusammenfassen: 4x + 2 > 26. Minus 2: 4x > 24. Geteilt durch 4: x > 6."],
        ["14", 2, "Punkt vor Strich: Zuerst kommt x · 7 an die Reihe. Elisa hat aber mit 8x − x angefangen. Richtig wäre 8x − 7x − 5x = −4x."],
        ["15", 3, "Eintritt plus Anzahl der Fahrten mal Preis ergibt alles zusammen: 12 + 3x = 30."],
      ],
      [
        ["16", 8, "1500 kg sind 125 % von Speedys Gewicht. 25 % sind 1500 kg : 5 = 300 kg, 100 % sind 4 · 300 kg = 1200 kg."],
        ["17", 8, "1 % von 8000 € sind 80 €. 120 € : 80 € = 1,5, also 1,5 %."],
        ["18", 7, "Indirekt proportional heißt: Das Produkt bleibt gleich. 8 · 4 = 32 und 32 : 2 = 16."],
        ["19", 9, "Es sind 11 Werte, der Größe nach sortiert. Genau in der Mitte steht der sechste, die 20. Der mittlere Wert heißt Zentralwert."],
      ],
    ],
  },

  // ---------- 2025 ----------
  2025: {
    angabe: "2025/2025_JT_Mathematik_8_II_Angabe.pdf",
    loesung: "2025/2025_JT_Mathematik_8_II_Loesung.pdf",
    video: ["i2Z0gHpv4TM", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Gleicher Exponent, also Basen teilen: 700² : 100² = 7² = 49.", "0:41"],
        ["1b", 6, "3 · 7 − 5 · 2 = 21 − 10 = 11", "2:26"],
        ["2", 1, "Beim Teilen ziehst du die Exponenten ab. 5 − 2 = 3, es fehlt also die 5.", "3:21"],
        ["3", 1, "Hin und zurück sind es 140 Millionen Kilometer. Eine Million ist 10⁶, also 140 · 10⁶ km = 14 · 10⁷ km.", "4:18"],
        ["4", 6, "Dein Pfeil muss genauso lang und parallel sein und in die gleiche Richtung zeigen. Zähl die Kästchen: Es geht genauso weit nach rechts und nach oben, egal wo du anfängst.", "5:26"],
        ["5", 4, "Im großen Dreieck ist der ganze Winkel rechts unten 180° − 50° − 40° = 90° groß. 70° davon sind schon vergeben, also α = 20°.", "7:18"],
      ],
      [
        ["6", 4, "Der Stufenwinkel zu den 60° besteht aus 30° und 25°, zusammen sind das 55°. Bei parallelen Geraden wären beide gleich groß.", "9:47"],
        ["7", 6, "Addieren und halbieren: (1 + 12) : 2 = 6,5 und (2 + 6) : 2 = 4, also M(6,5 | 4).", "11:25"],
        ["8", 6, "{CD} ist zwar parallel und gleich lang, zeigt aber genau in die andere Richtung.", "12:36"],
        ["9", 5, "Gleich weit von E und F entfernt sind alle Punkte auf der Mittelsenkrechten von [EF]. Konstruiere sie mit dem Zirkel. Von den Punkten liegt nur B darauf.", "14:14"],
      ],
      [
        ["10", 5, "Such die Mitte von [AB] und zeichne um sie den Kreis durch A und B. C liegt auf diesem Thaleskreis, also ist der Winkel bei C 90° groß.", "16:23"],
        ["11", 3, "Die 40 € zahlt man einmal, die 0,80 € für jeden Kilometer. „Weniger als 120 €“ heißt < 120, also 40 + 0,8 · x < 120.", "18:20"],
        ["12", 3, "Zusammenfassen: −2x + 7 = 27. Minus 7: −2x = 20. Geteilt durch −2: x = −10.", "19:10"],
        ["13", 3, "Alle vier Seiten zusammen sind 150 m lang: 2x + 48 + 35 + 27 = 150, also 2x + 110 = 150. Dann ist 2x = 40 und x = 20.", "20:31"],
        ["14", 2, "Klammer auflösen: 2 · 4 − 2 · x = 8 − 2x. Dann noch − 2 · 3x, also 8 − 2x − 6x = 8 − 8x.", "22:03"],
        ["15", 3, "Setz x = −7 ein: 2 · (−7) − 3 = −17. Diese Zahl gehört in die Lücke.", "23:32"],
      ],
      [
        ["16", 2, "Zuerst die Punktrechnung: 4x³ · 3x² = 12x⁵ und 12x⁵ : x = 12x⁴. Die 3 bleibt extra stehen: 12x⁴ − 3.", "25:00"],
        ["17", 8, "1 % von 3000 € sind 30 €. 2,5 % sind 2,5 · 30 € = 75 €.", "26:05"],
        ["18", 7, "Bei indirekter Proportionalität ist das Produkt immer gleich, hier 2,8. Nur 1,4 · 0,2 = 0,28 passt nicht dazu.", "27:13"],
        ["19", 8, "440 € sind 110 %. 10 % sind 440 € : 11 = 40 €, 100 % sind 400 €.", "28:58"],
        ["20", 9, "Im ersten Halbjahr kamen 220 · 9 € + 260 · 10 € + 220 · 11 € = 7000 € zusammen. Geteilt durch 700 Kinder sind das 10 € für jedes, genau wie im zweiten Halbjahr.", "29:59"],
      ],
    ],
  },

  // ---------- 2024 ----------
  2024: {
    angabe: "2024/2024_JT_Mathe_8_II_Angabe.pdf",
    loesung: "2024/2024_JT_Mathe_8_II_Loesung.pdf",
    video: ["68zvCoSjEr0", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Potenz einer Potenz: Exponenten malnehmen. (2³)² = 2⁶ = 64. Oder du rechnest 8² = 64.", "0:20"],
        ["1b", 6, "1 · 2 − 3 · (−6) = 2 + 18 = 20. Minus mal minus ergibt plus.", "3:08"],
        ["2", 1, "Beim Malnehmen addierst du die Exponenten: 7 + 14 = 21. Es fehlt die 14.", "2:02"],
        ["3", 6, "Spitze minus Fuß: 6 − 2 = 4 und 3 − 1 = 2, also {4|2}.", "4:53"],
        ["4", 4, "Der Wechselwinkel zu ε liegt bei A und ist genauso groß. Im Dreieck bleibt dafür 180° − 95° − 60° = 25°.", "6:12"],
        ["5", 4, "Bei parallelen Geraden müssten die beiden Winkel zusammen 180° ergeben. 44° + 126° sind aber nur 170°.", "8:14"],
      ],
      [
        ["6", 5, "C liegt auf dem Thaleskreis, also ist der Winkel bei C 90° groß. β = 180° − 90° − 50° = 40°.", "11:59"],
        ["7", 4, "β und γ ergeben zusammen 180° − 63° = 117°, zum Beispiel 37° und 80°.", "13:01"],
        ["8", 5, "Gesucht ist der Mittelpunkt des Umkreises. Zeichne zwei Mittelsenkrechten, zum Beispiel von [AC] und [BC]. Sie schneiden sich in M.", "14:13"],
        ["9", 5, "Zeichne um A einen Kreis mit 4 cm Radius und um B einen mit 2 cm. Der Treffpunkt liegt dort, wo sich beide Kreise überdecken. „Weniger als“ heißt: Der Rand gehört nicht dazu.", "17:48"],
        ["10", 7, "Weniger Personen kommen länger aus, das ist indirekt proportional. 9 · 20 = 180 und 180 : 5 = 36 Tage.", "19:44"],
      ],
      [
        ["11", 8, "Die Zinsen sind 250 €. 1 % von 5000 € sind 50 €, also sind 250 € genau 5 %.", "22:30"],
        ["12", 8, "Der Preis mit Steuer entspricht 119 %. 1 % sind 357 € : 119 = 3 €, 19 % sind 19 · 3 € = 57 €.", "25:19"],
        ["13", 1, "Das Komma rückt fünf Stellen nach rechts: 301 740.", "27:18"],
        ["14", 1, "Nimm eine Zahl zwischen 0 und 1, zum Beispiel 0,5. 0,5² = 0,25 ist kleiner als 0,5. Auch 0 und 1 passen, dort sind beide Seiten gleich.", "28:02"],
        ["15", 2, "Bei jedem Schritt wird T(x) um 2 größer, und bei x = 0 steht 4. Das passt zu x + (x + 4) = 2x + 4.", "29:32"],
        ["16", 2, "Nur gleichartige Glieder zusammenfassen: 17x − 15x = 2x und 25 + 17 = 42, also 2x + 42.", "31:31"],
      ],
      [
        ["17", 3, "Minus 18: 2x = −10. Geteilt durch 2: x = −5, also L = {−5}.", "32:32"],
        ["18", 3, "„Die Hälfte“ ist x : 2, „vermehrt um 5“ heißt + 5, „die Summe aus −3 und 7“ ist −3 + 7. Also x : 2 + 5 = −3 + 7.", "34:17"],
        ["19", 9, "Spannweite ist größter minus kleinster Wert. Bis jetzt sind es 45 − 41 = 4. Mit 46 oder mit 40 werden es 5.", "35:10"],
        ["20", 9, "Alle Zeiten zusammen ergeben 21 Stunden. 21 : 7 = 3 Stunden pro Tag.", "38:44"],
      ],
    ],
  },

  // ---------- 2023 ----------
  2023: {
    angabe: "2023/2023_JT_Mathe_8_II_Angabe.pdf",
    loesung: "2023/2023_JT_Mathe_8_II_Loesung.pdf",
    video: ["FlIL2Ld9_Dk", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Zähler und Nenner quadrieren: {3²/4²} = {9/16}.", "1:06"],
        ["1b", 6, "5 · 3 − 4 · 2,5 = 15 − 10 = 5", "2:17"],
        ["2", 1, "Rechne mit den Exponenten: 5 + (−5) − (−5) = 5. Das Ergebnis ist 10⁵ = 100 000.", "3:21"],
        ["3", 1, "Beim Teilen ziehst du die Exponenten ab: x¹⁵ : x⁵ = x¹⁰. Die anderen Terme sind 2x⁵, x⁷ und x²⁵.", "5:09"],
        ["4", 6, "Beim Mittelpunkt musst du die Summen noch halbieren. Richtig ist M(4,5 | 5,5).", "6:03"],
        ["5", 6, "Den Punkt A darfst du dir aussuchen, zum Beispiel A(0 | 0). Von dort gehst du 4 nach rechts und 2 nach unten: B(4 | −2).", "7:58"],
      ],
      [
        ["6", 4, "Der Wechselwinkel zu den 60° liegt unten neben den 50°. An der Geraden g ergeben alle drei Winkel 180°: α = 180° − 60° − 50° = 70°.", "10:00"],
        ["7", 4, "Der Stufenwinkel zu den 40° ist auch 40° groß. β liegt direkt daneben: 180° − 40° = 140°.", "11:50"],
        ["8", 5, "Alle Punkte mit 2 cm Abstand liegen auf zwei Parallelen zu g, auf jeder Seite eine.", "12:35"],
        ["9", 5, "Ein rechter Winkel bei C heißt: C liegt auf dem Thaleskreis über [AB]. Wo der Kreis oben die y-Achse schneidet, ist C.", "13:46"],
        ["10", 5, "Zeichne zwei Winkelhalbierende. Ihr Schnittpunkt ist der Mittelpunkt des Inkreises, denn er hat von allen drei Seiten den gleichen Abstand.", "16:09"],
      ],
      [
        ["11", 2, "Für den Umfang addierst du alle drei Seiten: x + x + 3 + 2x = 4x + 3.", "23:35"],
        ["12", 2, "Zahlen und Variablen getrennt teilen: 10 : 2 = 5 und x² : x = x, also 5x.", "24:43"],
        ["13", 3, "x = −5 ist keine natürliche Zahl. In der Grundmenge ℕ gibt es deshalb keine Lösung.", "25:16"],
        ["14", 3, "Zusammenfassen: 3x + 3 = −3. Minus 3: 3x = −6. Geteilt durch 3: x = −2.", "26:32"],
        ["15", 3, "Rechnest du auf beiden Seiten + 23, soll x > 30 herauskommen. Rechts stand vorher 30 − 23 = 7.", "27:22"],
        ["16", 8, "3000 € sind 120 %. 20 % sind 3000 € : 6 = 500 €, 100 % sind 5 · 500 € = 2500 €.", "27:57"],
      ],
      [
        ["17", 7, "Zwei Bagger schaffen in einer Stunde 500 m³, ein Bagger 250 m³. Vier Bagger in drei Stunden: 4 · 3 · 250 m³ = 3000 m³.", "29:44"],
        ["18", 2, "Zusammenfassen: x + 3x = 4x. Einsetzen: 4 · (−10) = −40.", "32:11"],
        ["19", 9, "Fünf Zahlen mit dem Mittel 100 ergeben zusammen 500. Die vier bekannten sind zusammen 386, also x = 500 − 386 = 114.", "32:51"],
        ["20", 9, "In der 1. Woche sind es 40 von 100 Menüs, also 40 %. In der 2. Woche sind es 80 von 200, das sind auch 40 %.", "35:11"],
      ],
    ],
  },

  // ---------- 2022 ----------
  2022: {
    angabe: "2022/_A__2022_JT_Mathe_8_II_Angabe.pdf",
    loesung: "2022/_B__2022_JT_Mathe_8_II_Loesung.pdf",
    video: ["4QyouXXSzIE", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Beim Teilen ziehst du die Exponenten ab: 2¹⁰ : 2⁷ = 2³ = 8.", "0:23"],
        ["1b", 1, "Hoch −1 dreht den Bruch um, aus {1/2} wird 2. Also 3 + 2 = 5.", "1:03"],
        ["2", 1, "Ein guter Satz dazu: Potenzen mit gleicher Basis multipliziert man, indem man die Exponenten addiert und die Basis beibehält.", "2:29"],
        ["3", 6, "8 · 5 − (−7) · 4 = 40 + 28 = 68", "4:19"],
        ["4", 4, "Der Außenwinkel bei B ist so groß wie die Winkel bei A und C zusammen: α = 120° − 70° = 50°.", "5:00"],
        ["5", 3, "x > −2 heißt: Die −2 gehört nicht dazu. Die Klammer zeigt deshalb von ihr weg: ]−2; +∞[. Bei ∞ zeigt sie immer nach außen.", "6:36"],
      ],
      [
        ["6", 6, "Spitze minus Fuß: 1 − (−3) = 4 und −4 − 2 = −6, also {4|−6}.", "7:38"],
        ["7", 4, "Die Winkel in einem Viereck ergeben zusammen 360°. 4 · 80° sind aber nur 320°.", "8:40"],
        ["8", 4, "β ist Wechselwinkel zu dem ganzen Winkel aus 30° und 100°, also 130° groß.", "9:32"],
        ["9", 3, "81 : 9 ist ein Quotient, und > heißt „mehr als“. Richtig ist der zweite Satz.", "10:38"],
        ["10", 8, "1 % von 3500 € sind 35 €. 140 € : 35 € = 4, also 4 %.", "11:19"],
      ],
      [
        ["11", 5, "Alle Punkte, die 2 cm von M entfernt sind, liegen auf dem Kreis um M mit 2 cm Radius.", "13:42"],
        ["12", 5, "Bei einem rechten Winkel in C ist der Umkreis der Thaleskreis über [AB]. Sein Mittelpunkt ist die Mitte von [AB].", "15:01"],
        ["13", 2, "81x² + 19x² = 100x². Die −19x bleiben stehen, denn x und x² sind nicht gleichartig: 100x² − 19x.", "17:07"],
        ["14", 8, "Das T-Shirt ist 5 € teurer. 5 von 20 ist ein Viertel, also 25 %. Verglichen wird immer mit dem alten Preis.", "17:59"],
        ["15", 3, "Länge mal Breite soll kleiner als 60 sein: 2x · 5 < 60. Genauso richtig ist 10x < 60.", "18:34"],
        ["16", 2, "Ein Quadrat ist nie negativ. Bau eine Klammer und setz die Karte ² dahinter, zum Beispiel (5y + 1)².", "19:21"],
      ],
      [
        ["17", 7, "Direkt? 0,9 : 0,3 = 3, aber 27 : 1 = 27, das passt nicht. Indirekt? 0,3 · 0,9 = 0,27, aber 1 · 27 = 27, das passt auch nicht. Also keins von beiden.", "20:43"],
        ["18", 3, "Plus 31: 7x = 35. Geteilt durch 7: x = 5.", "22:08"],
        ["19", 9, "Alle Größen zusammen: 800 cm. Geteilt durch 5 Spielerinnen sind das 160 cm.", "23:16"],
        ["20", 9, "60 % sind mehr als die Hälfte vom Kreis, 30 % knapp ein Drittel, 10 % ein schmales Stück. Das passt nur zum vierten Diagramm.", "24:52"],
      ],
    ],
  },

  // ---------- 2021 ----------
  2021: {
    angabe: "2021/2021_jt_mathe_8_ii_angabe.pdf",
    loesung: "2021/2021_jt_mathe_8_ii_loesung.pdf",
    video: ["IZG2LxjbWFQ", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Beim Teilen ziehst du die Exponenten ab: 9³¹ : 9²⁹ = 9² = 81.", "0:46"],
        ["1b", 1, "(−2) · (−2) · (−2) = −8. Drei Minuszeichen ergeben zusammen minus.", "1:42"],
        ["2", 6, "2 · 8 − 3 · 5 = 16 − 15 = 1", "2:31"],
        ["3", 6, "Gegenüberliegende Seiten sind gleich lang und parallel. {CD} zeigt genau andersherum als {AB}, also {−4|−1}.", "3:45"],
        ["4", 6, "Von A aus 1 nach rechts und 2 nach unten. Dort ist die Pfeilspitze B.", "6:13"],
      ],
      [
        ["5", 8, "1 % von 1500 € sind 15 €. 45 € : 15 € = 3, also 3 %.", "7:41"],
        ["6", 4, "Der Wechselwinkel zu den 70° liegt unten neben β. An der Geraden h ergeben alle drei Winkel 180°: β = 180° − 70° − 50° = 60°.", "9:50"],
        ["7", 8, "48 € sind noch 80 %. 10 % sind 6 €, 100 % sind 60 €.", "11:27"],
        ["8", 1, "Bei einem ungeraden Exponenten bleibt das Minus: (−1)³ = −1. Die anderen drei Terme ergeben 1.", "13:52"],
        ["9", 6, "In die Lücken kommt der zweite Pfeil von A aus, {AD}: 1 nach rechts, 2 nach oben. Die Determinante heißt {4 1; 1 2}.", "14:23"],
      ],
      [
        ["10", 6, "Beim Verschieben ändern sich Form und Größe nicht. Hier ist aus dem Kreis ein Oval geworden, die Kreistreue fehlt. Auch die Längen stimmen nicht mehr.", "16:33"],
        ["11", 6, "Addieren und halbieren: (50 + 4) : 2 = 27 und (3 + 80) : 2 = 41,5, also M(27 | 41,5).", "17:48"],
        ["12", 3, "Zusammenfassen: 8x − 15 = 1. Plus 15: 8x = 16. Geteilt durch 8: x = 2.", "19:18"],
        ["13", 5, "k ist der Umkreis des Dreiecks. Zeichne zwei Mittelsenkrechten, ihr Schnittpunkt ist M.", "20:49"],
        ["14", 2, "Bei x = 0 steht −7, und mit jedem Schritt kommt 1 dazu. Das ist der Term x − 7.", "23:16"],
        ["15", 2, "Klammer auflösen: 3² · (x² + 3) = 9x² + 27. Der erste und der letzte Term gehören zusammen.", "24:06"],
      ],
      [
        ["16", 5, "Zeichne um A den Kreis mit 2,5 cm Radius. „Weniger als“ heißt: Alles im Inneren gehört dazu, die Kreislinie selbst nicht.", "26:03"],
        ["17", 5, "Gleicher Abstand von zwei Halbgeraden: Das ist die Winkelhalbierende. Sie beginnt in Q.", "27:51"],
        ["18", 3, "„Mindestens so groß“ heißt ≥, und die Summe ist −4 + 12. Also 3x ≥ −4 + 12.", "29:35"],
        ["19", 3, "−8 < −4 stimmt immer, egal welche Zahl du für x einsetzt. Also ist L = ℚ.", "30:16"],
        ["20", 7, "Die Kurve der indirekten Proportionalität fällt immer flacher ab und erreicht die Achsen nie. So sieht nur das letzte Bild aus.", "31:03"],
      ],
    ],
  },

  // ---------- 2020 ----------
  2020: {
    angabe: "2020/2020_jt_mathe_8_ii_angabe.pdf",
    loesung: "2020/2020_jt_mathe_8_ii_loesung.pdf",
    video: ["wwDdqmuKtfE", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Exponenten addieren: −5 + 8 = 3, also 2³ = 8.", "0:23"],
        ["1b", 1, "0,1 · 0,1 = 0,01", "1:11"],
        ["2", 3, "x ≥ −3 heißt: Die −3 gehört dazu. Markiere sie und alles, was rechts davon liegt.", "2:02"],
        ["3", 7, "Alle Rechtecke haben dieselbe Fläche: 2 · 8 = 16. Beim Quadrat sind beide Seiten gleich lang, und 4 · 4 = 16. Also ist a = 4 cm.", "3:49"],
        ["4", 4, "Der Außenwinkel ist so groß wie die beiden Innenwinkel, die nicht daneben liegen: α = 130° − 70° = 60°.", "5:37"],
        ["5", 3, "Setz x = 4 ein: 2 · 4 + 8 · 4 = 40. Diese Zahl gehört in die Lücke.", "6:57"],
      ],
      [
        ["6", 6, "8 · 3 − 4 · 5 = 24 − 20 = 4", "7:54"],
        ["7", 6, "In der Determinante stehen {1|2} und {−4|−2}. Zähl die Kästchen: Das sind die Pfeile von B nach C und von B nach A.", "9:11"],
        ["8", 6, "Beim Verschieben bleiben Strecken gleich lang und parallel. Zeichne {AB} noch einmal, diesmal von A′ aus. Dann verbinde B′ mit C′.", "10:54"],
        ["9", 8, "1 % von 500 € sind 5 €. 1,5 % sind 1,5 · 5 € = 7,50 €.", "11:48"],
        ["10", 5, "Das ist die Mittelsenkrechte von [AB]: durch die Mitte der Strecke und senkrecht dazu.", "13:24"],
      ],
      [
        ["11", 2, "2x² + 2x² = 4x², dazu −2, das passt. 2 · (2x² + 1) wäre 4x² + 2.", "15:18"],
        ["12", 7, "Die Körpergröße ist immer 2,4 : 0,3 = 8-mal so groß wie der Kopf. Bei 1 m Kopf sind das 8 m.", "16:21"],
        ["13", 5, "Die Tangente steht senkrecht auf dem Radius. Zeichne [MP] und dann mit dem Geodreieck die Senkrechte durch P.", "17:11"],
        ["14", 3, "Die neue Länge ist 7 + x, die Breite bleibt 4: (7 + x) · 4 = 60.", "18:02"],
        ["15", 9, "Die Achse beginnt nicht bei 0, sondern bei 90. Im Februar waren es 100 Webcams, im März 120. Das ist nur ein Fünftel mehr.", "18:59"],
      ],
      [
        ["16", 3, "Hier wird durch −4 geteilt, deshalb dreht sich das Zeichen um: x > −3. Die −3 gehört nicht dazu, also ]−3; ∞[.", "20:37"],
        ["17", 5, "Ein rechter Winkel bei C heißt: C liegt auf dem Thaleskreis über [AB]. A und B selbst gehören nicht dazu.", "21:43"],
        ["18", 4, "Der Stufenwinkel zu den 110° liegt oben und besteht aus α und 60°. α = 110° − 60° = 50°.", "22:59"],
        ["19", 9, "Alle Noten zusammen ergeben 28 · 3 = 84. Bekannt sind 3 · 1 + 8 · 4 + 3 · 5 = 50, es fehlen also 34 und dazu 14 Schülerinnen und Schüler. Probier aus: 8 · 2 + 6 · 3 = 34.", "24:17"],
        ["20", 4, "Der Nebenwinkel von β ist 180° − 118° = 62° groß, genau wie α. Die beiden sind Stufenwinkel, also sind die Geraden parallel.", "30:17"],
      ],
    ],
  },

  // ---------- 2019 (alter Lehrplan) ----------
  2019: {
    alt: true,
    angabe: "2019/2019_jt_mathe_8_ii_angabe.pdf",
    loesung: "2019/2019_jt_mathe_8_ii_loesung.pdf",
    seiten: [
      [
        ["1a", "z", "Punkt vor Strich: 14,4 · 2 = 28,8. Dann −38,8 − 28,8 = −67,6."],
        ["1b", 1, "Gleicher Exponent, also Basen malnehmen: (2,5 · 4)² = 10² = 100."],
        ["2a", "z", "Mal Kehrbruch: {14/36} · (−{72/28}). Kürze 14 mit 28 und 36 mit 72, es bleibt −1."],
        ["2b", "z", "612 : 18 = 34, und das Minus bleibt: −34."],
        ["3", 4, "β + 3β + 60° = 180°, also 4β = 120° und β = 30°."],
        ["4", 3, "Minus 3: −2x > −2. Geteilt durch −2, dabei dreht sich das Zeichen um: x < 1."],
      ],
      [
        ["5", 3, "x = −0,5 ist keine ganze Zahl. In der Grundmenge ℤ gibt es deshalb keine Lösung."],
        ["6", 9, "Nein. Eine einzige Klasse steht nicht für alle bayerischen Realschulen. Man bräuchte viel mehr Kinder aus verschiedenen Klassen und Schulen."],
        ["7", 6, "Punkt plus Vektor: −1 + 3,5 = 2,5 und 3 + (−1) = 2, also A′(2,5 | 2)."],
        ["8", 0, "Fläche vom Kreis"],
        ["9", 0, "Drehung"],
      ],
      [
        ["10", 6, "Jeder Punkt rückt 6 nach rechts, also B₁(4 | 1). D₁ liegt über A₁ und auf gleicher Höhe wie C₁."],
        ["11", 0, "Vektoren addieren"],
        ["12", 7, "Die Fläche bleibt gleich: 20 · 18 = 360. 360 : 15 = 24, also 24 m."],
        ["13", 7, "Pumpen mal Stunden ergibt immer 4, zum Beispiel 2 · 2. Für eine halbe Stunde braucht man 4 : 0,5 = 8 Pumpen."],
      ],
      [
        ["14", 0, "Wahrscheinlichkeit"],
        ["15", "z", "Gesucht sind zwei Zahlen mit verschiedenen Vorzeichen, zum Beispiel −0,5 · 2 = −1."],
        ["16", "z", "Die Zahl soll rechts von −3,27 liegen, also näher an der 0. Das klappt mit 0, 1 und 2: −3,06, −3,16 und −3,26."],
        ["17", "z", "Die Mitte ist (−1 − 1,1) : 2 = −2,1 : 2 = −1,05."],
        ["18", 8, "140 € sind noch 70 %. 10 % sind 20 €, 100 % sind 200 €."],
        ["19", 2, "6b = 2 · 3b, in die erste Lücke gehört also 3b. Und 4a + 2a = 6a ist die zweite Lücke."],
      ],
    ],
  },

  // ---------- 2018 (alter Lehrplan) ----------
  2018: {
    alt: true,
    angabe: "2018/2018_jt_mathe_8_ii_angabe.pdf",
    loesung: "2018/2018_jt_mathe_8_ii_loesung.pdf",
    seiten: [
      [
        ["1a", "z", "32 · 15 = 480. Zusammen sind es zwei Stellen nach dem Komma, und das Minus bleibt: −4,8."],
        ["1b", "z", "Minus minus wird plus: {4/5} + {1/2} = {8/10} + {5/10} = {13/10} = 1,3."],
        ["2", 4, "Die senkrechte Linie steht auch auf h senkrecht. γ ist Außenwinkel an dem kleinen Dreieck: 30° + 90° = 120°."],
        ["3", 3, "Beim Teilen durch −2 muss sich das Zeichen umdrehen. Richtig ist x > −10."],
        ["4", 7, "Der Aufzug trägt 8 · 80 kg = 640 kg. 640 kg : 10 = 64 kg."],
        ["5", 0, "Umfang vom Kreis"],
      ],
      [
        ["6", 6, "Addieren und halbieren: (−22,5 + 17,5) : 2 = −2,5 und (−3 + 3) : 2 = 0, also M(−2,5 | 0)."],
        ["7", "z", "Von 9 bis 17 Uhr sind es 8 Stunden, also 8 · 4 °C = 32 °C. Um 9 Uhr waren es −18 °C + 32 °C = 14 °C."],
        ["8a", 6, "Von A nach B geht es 2,5 nach rechts und 1 nach oben, also {2,5|1}."],
        ["8b", 6, "Gesucht ist ein Pfeil, der genauso lang ist und in dieselbe Richtung zeigt. Das ist {GH}."],
        ["8c", 6, "Beim Gegenvektor drehst du beide Vorzeichen um: {−2,5|−1}."],
      ],
      [
        ["9", 0, "Wahrscheinlichkeit"],
        ["10", 7, "In einen Zug passen 7500 : 5 = 1500 Fahrgäste, in vier Züge 4 · 1500 = 6000."],
        ["11", 0, "Drehung"],
        ["12", 1, "Beim Malnehmen addierst du die Exponenten: 2 + 3 = 5. Es fehlt 2³, das ist 8."],
        ["13", 8, "59,50 € sind 119 %. 1 % sind 59,50 € : 119 = 0,50 €, 100 % sind 50 €."],
      ],
      [
        ["14", 0, "Drehung"],
        ["15", 0, "Punktsymmetrie"],
        ["16", 0, "Fläche vom Kreis"],
        ["17", "z", "Schreib alles als Dezimalzahl: 9{1/5} = 9,2 und 9{1/3} = 9,33… Also −9,3 < 9,2 < 9,3 < 9,33…"],
        ["18", 2, "Die Summe ist −75 + 85, der Quotient (−85) : 52. Abgezogen wird der Quotient: (−75 + 85) − (−85) : 52."],
      ],
    ],
  },

  // ---------- 2017 (alter Lehrplan) ----------
  2017: {
    alt: true,
    angabe: "2017/2017_jgt_mathematik_8ii_angabe.pdf",
    loesung: "2017/2017_jgt_mathematik_8ii_loesung.pdf",
    seiten: [
      [
        ["1", "z", "Von innen nach außen: −{1/2} − {1/2} = −1, dann −1 + 1 = 0, dann 2 · 0 = 0."],
        ["2", 6, "Spitze minus Fuß: −62 − 40 = −102 und 80 − 35 = 45, also {−102|45}."],
        ["3", 9, "Vier Tage mit dem Mittel 6 °C ergeben zusammen 24 °C. 24 − 5,2 − 7,3 − 6,7 = 4,8, also 4,8 °C."],
        ["4", 1, "Ohne Klammer gehört das Minus nicht zur Basis: −2⁶ = −64 und −2⁴ · (−2)² = −16 · 4 = −64. Die beiden anderen Terme ergeben 64."],
        ["5", 2, "6 · {1/3}a = 2a gehört in die zweite Lücke. Für 3b rechnest du rückwärts: 3b : 6 = {1/2}b."],
        ["6", "z", "Natürliche Zahlen sind 1, 2, 3 und so weiter. Kleiner als 2,1 sind nur 1 und 2, also zwei Zahlen."],
        ["7", "z", "−2{2/3} = −2,666… liegt auf dem Zahlenstrahl weiter links als −2,6. Also gehört < dazwischen."],
      ],
      [
        ["8", 0, "Punktspiegelung"],
        ["9", 0, "Wahrscheinlichkeit"],
        ["10", 3, "Eine Zahl mit 5 potenzieren heißt x⁵. Dann kommen 200 dazu, und es ergibt −43: x⁵ + 200 = −43."],
        ["11", 7, "Die Tour ist 11 · 50 km = 550 km lang. 550 km : 10 = 55 km am Tag."],
      ],
      [
        ["12", 0, "Umfang vom Kreis"],
        ["13", 4, "Im rechten Teildreieck stehen 55° und 90°, also ist β = 35°. Im großen Dreieck ist der Winkel bei C 90° groß: α = 180° − 90° − 35° = 55°."],
        ["14", 8, "6 von 30 haben eine 4. {6/30} = {1/5} = 20 %."],
        ["15", 4, "Nebenwinkel ergeben zusammen 180°, sie sind also nicht immer gleich groß. Stufen- und Wechselwinkel an parallelen Geraden sind immer gleich groß."],
        ["16", 8, "Übrig sind 350 ml von 500 ml. {350/500} = {70/100} = 70 %."],
        ["17", 3, "Klammer auflösen: 4x − 2x + 2 = 14, also 2x = 12 und x = 6."],
      ],
      [
        ["18", 3, "Minus 6: −12x > 18. Geteilt durch −12, dabei dreht sich das Zeichen um: x < −1,5. In ℕ gibt es keine solche Zahl, in ℤ und ℚ schon."],
        ["19", 1, "Drei negative Zahlen malgenommen ergeben eine negative Zahl. Bei einem ungeraden Exponenten bleibt das Minus."],
        ["20", 3, "Das Produkt ist 12 · 7. Davon wird 3 · x abgezogen, und es bleibt 48: 12 · 7 − 3 · x = 48."],
        ["21", 8, "Der zweite Rabatt gilt für den schon kleineren Preis: 100 € minus 20 % sind 80 €, 80 € minus 10 % sind 72 €. Tanja spart 28 %, nicht 30 %."],
      ],
    ],
  },
};

/* Mathematik, Klasse 8: Grundwissen · Vierecke · Drehung · Raumgeometrie · Terme, Gleichungen und Ungleichungen · Bruchterme und Bruchgleichungen · Lineare Funktionen · Daten und Zufall · Dreiecke und Vierecke

   merke      Hefteintrag, jede Zeile ein Punkt
   beispiel   [Aufgabe, Schritt, Schritt, ...]
   aufgaben   [Frage, Antwort, Lösungsweg]. Mehr dazu in der README.md im Ordner inhalte. */
Object.assign(THEMEN, {
gw8: {
  titel: "Grundwissen", bild: "bilder/mathe/gw7.svg", info: "Das kannst du schon aus Klasse 5 bis 7", zeichen: "2³",
  merke: [
    "Potenzen mit gleicher Basis multiplizieren: Exponenten addieren, zum Beispiel 2³ · 2² = 2⁵",
    "Gleichung lösen: auf beiden Seiten dasselbe tun, bis x allein steht.",
    "Vektor von A nach B: Spitze minus Fuß",
  ],
  beispiel: ["4x − 3 = 13", "auf beiden Seiten + 3: 4x = 16", "auf beiden Seiten : 4: x = 4"],
  aufgaben: [
    ["Berechne 2³ · 2²", "32", "2³ · 2² = 2⁵ = 32."],
    ["Löse 3x + 5 = 20. x = ?", "5", "3x = 15, also x = 5."],
    ["4 Personen brauchen 6 Stunden. Wie viele Stunden brauchen 8 Personen bei gleichem Tempo?", "3", "Doppelt so viele Personen brauchen halb so lange: 6 : 2 = 3."],
  ],
  videos: [],
},
// Zweig II und III: Diese Kachel führt zur Seite jahrgangsstufentest.html, die Inhalte stehen im Ordner jahrgangsstufentest-8
gw8b: {titel: "Jahrgangsstufentest", bild: "bilder/mathe/jst-8.svg", info: "Grundwissen aus Klasse 5 bis 7", zu: "jahrgangsstufentest.html"},
vie8: {
  titel: "Vierecke", bild: "bilder/mathe/vie8.svg", info: "Eigenschaften von Trapez, Raute, Drachenviereck", zeichen: "α + β = 180°",
  merke: [
    "Parallelogramm: gegenüberliegende Seiten parallel und gleich lang, Nachbarwinkel ergeben 180°.",
    "Raute: vier gleich lange Seiten. Drachenviereck: Diagonalen stehen senkrecht aufeinander.",
    "Jedes Quadrat ist zugleich Rechteck, Raute und Parallelogramm.",
  ],
  beispiel: ["Parallelogramm mit α = 65°", "β = 180° − 65° = 115°", "γ = α = 65°, δ = β = 115°"],
  aufgaben: [
    ["Parallelogramm mit α = 70°. Wie groß ist β in Grad?", "110", "180° − 70° = 110°."],
    ["Welches Viereck hat immer vier gleich lange Seiten?", ["Rechteck", "*Raute", "Trapez"], "Die Raute hat vier gleich lange Seiten."],
    ["Wie schneiden sich die Diagonalen im Drachenviereck?", ["parallel", "im Winkel 45°", "*senkrecht"], "Sie stehen senkrecht aufeinander."],
  ],
  videos: [],
},
dre8: {
  titel: "Drehung", bild: "bilder/mathe/dre8.svg", info: "Drehzentrum, Drehwinkel, Punktspiegelung", zeichen: "360°",
  merke: [
    "Eine Drehung ist festgelegt durch Drehzentrum Z und Drehwinkel.",
    "Positive Winkel drehen gegen den Uhrzeigersinn.",
    "Drehung um 180° ist eine Punktspiegelung.",
  ],
  beispiel: ["Drehe P(3|1) um O mit 180°", "Beide Vorzeichen wechseln", "P′(−3|−1)"],
  aufgaben: [
    ["Drehe P(2|0) um den Ursprung mit 90°. Wo liegt P′?", ["(−2|0)", "*(0|2)", "(0|−2)"], "Gegen den Uhrzeigersinn landet der Punkt auf der positiven y-Achse."],
    ["Mit welchem Winkel (in Grad) entspricht eine Drehung der Punktspiegelung?", "180", "Eine Punktspiegelung ist eine Drehung um 180°."],
    ["Um welchen kleinsten Winkel (in Grad) kannst du ein regelmäßiges Sechseck drehen, sodass es auf sich selbst fällt?", "60", "360° : 6 = 60°."],
  ],
  videos: [],
},
rau8: {
  titel: "Raumgeometrie", bild: "bilder/mathe/rau8.svg", info: "Axialschnitte, Symmetrie, Koordinaten im Raum", zeichen: "P(x|y|z)",
  merke: [
    "Zylinder, Kegel und Kugel entstehen durch Rotation einer Figur um eine Achse.",
    "Der Axialschnitt geht durch die Drehachse.",
    "Punkte im Raum haben drei Koordinaten: P(x|y|z).",
  ],
  beispiel: ["Ein Rechteck rotiert um eine Seite", "Die gegenüberliegende Seite beschreibt den Mantel", "Es entsteht ein Zylinder"],
  aufgaben: [
    ["Welche Form hat der Axialschnitt eines Zylinders?", ["Kreis", "*Rechteck", "Dreieck"], "Der Schnitt längs der Achse ist ein Rechteck."],
    ["Welche Form hat der Axialschnitt eines Kegels?", ["*gleichschenkliges Dreieck", "Trapez", "Kreis"], "Zwei gleich lange Mantellinien und der Durchmesser bilden ein gleichschenkliges Dreieck."],
    ["Wie hoch liegt P(3|2|5) über der xy-Ebene?", "5", "Die z-Koordinate gibt die Höhe an: 5."],
  ],
  videos: [],
},
ter8: {
  titel: "Terme, Gleichungen und Ungleichungen", bild: "bilder/mathe/ter8.svg", info: "Ausmultiplizieren, faktorisieren, Extremwerte", zeichen: "(a + b)²",
  merke: [
    "(a + b)² = a² + 2ab + b²",
    "(a − b)² = a² − 2ab + b²",
    "(a + b) · (a − b) = a² − b²",
    "(x − 3)² + 4 hat für x = 3 den kleinsten Wert 4.",
  ],
  beispiel: ["Multipliziere (2x + 5)² aus", "(2x)² + 2 · 2x · 5 + 5²", "4x² + 20x + 25"],
  aufgaben: [
    ["Multipliziere aus: (x + 3)²", ["x² + 9", "x² + 3x + 9", "*x² + 6x + 9"], "x² + 2 · x · 3 + 9 = x² + 6x + 9."],
    ["Multipliziere aus: (x − 4)(x + 4)", ["*x² − 16", "x² + 16", "x² − 8x + 16"], "Dritte binomische Formel: x² − 4² = x² − 16."],
    ["Was ist der kleinste Wert von (x − 2)² + 5?", "5", "Das Quadrat ist mindestens 0, bei x = 2. Dann bleibt 5."],
  ],
  videos: [],
},
bru8: {
  titel: "Bruchterme und Bruchgleichungen", bild: "bilder/mathe/bru8.svg", info: "Definitionsmenge und Verhältnisgleichungen", zeichen: "6/x = 2",
  merke: [
    "Der Nenner darf nie 0 werden. Diese Zahlen schließt du aus der Definitionsmenge aus.",
    "Verhältnisgleichungen löst du durch Überkreuz-Malnehmen.",
    "Prüfe am Ende, ob die Lösung in der Definitionsmenge liegt.",
  ],
  beispiel: ["Löse 8/x = 2 (x ≠ 0)", "Mal x: 8 = 2x", "x = 4"],
  aufgaben: [
    ["Für welches x ist 5/(x − 3) nicht definiert?", "3", "Der Nenner wird bei x = 3 zu 0."],
    ["Löse 6/x = 2. x = ?", "3", "6 = 2x, also x = 3."],
    ["Löse x/4 = 9/12. x = ?", "3", "12x = 36, also x = 3."],
  ],
  videos: [],
},
// auch in Klasse 9
fun8: {
  titel: "Lineare Funktionen", bild: "bilder/mathe/fun8.svg", info: "Geraden, Steigung, Funktionsgleichung", zeichen: "y = m · x + t",
  merke: [
    "y = m · x + t: m ist die Steigung, t der y-Achsenabschnitt.",
    "m = (y₂ − y₁) : (x₂ − x₁)",
    "Parallel: gleiche Steigung. Orthogonal: m₁ · m₂ = −1.",
  ],
  beispiel: ["Gerade durch A(0|1) und B(2|5)", "m = (5 − 1) : (2 − 0) = 2", "t = 1, also y = 2x + 1"],
  aufgaben: [
    ["y = 2x + 1: Wie groß ist y für x = 3?", "7", "2 · 3 + 1 = 7."],
    ["Welche Steigung hat die Gerade durch A(1|2) und B(3|8)?", "3", "(8 − 2) : (3 − 1) = 3."],
    ["Eine Gerade hat m = 2. Welche Steigung hat eine dazu orthogonale Gerade?", "-1/2~-0,5", "2 · m = −1, also m = −1/2."],
  ],
  videos: [],
},
dat8: {
  titel: "Daten und Zufall", bild: "bilder/mathe/dat8.svg", info: "Zufallsexperimente und Häufigkeiten", zeichen: "12/50",
  merke: [
    "Absolute Häufigkeit: Wie oft tritt etwas ein?",
    "Relative Häufigkeit = absolute Häufigkeit : Anzahl der Versuche",
    "Baumdiagramme zeigen alle möglichen Ergebnisse.",
  ],
  beispiel: ["20 Würfe, 5-mal „Zahl“", "Absolute Häufigkeit: 5", "Relative Häufigkeit: 5 : 20 = 0,25 = 25 %"],
  aufgaben: [
    ["50 Würfe, 12-mal die Sechs. Relative Häufigkeit als Dezimalzahl?", "0,24", "12 : 50 = 0,24."],
    ["Du wirfst eine Münze zweimal. Wie viele Ergebnisse zeigt das Baumdiagramm?", "4", "KK, KZ, ZK, ZZ: 4."],
    ["Welche Zahl ergeben alle relativen Häufigkeiten zusammen?", "1~100%", "Zusammen immer 1, also 100 %."],
  ],
  videos: [],
},
// Für Zweig II und III. Alle Stunden dazu stehen in klasse-8-terme-gleichungen.js und werden erst beim Öffnen geladen
// (js/mathe/laden.js)
ter8b: {
  titel: "Terme und Gleichungen", bild: "bilder/mathe/ter8b.svg", info: "Klammern, binomische Formeln, Extremwerte, Gleichungen", zeichen: "(a + b)²", rahmen: "Der neue Pausenhof",
  merke: [
    "a · (b + c) = a · b + a · c",
    "(a + b)² = a² + 2ab + b²",
    "(a − b)² = a² − 2ab + b²",
    "(a + b) · (a − b) = a² − b²",
  ],
  beispiel: ["Multipliziere (2x + 5)² aus", "(2x)² + 2 · 2x · 5 + 5²", "4x² + 20x + 25"],
  aufgaben: [
    ["Multipliziere aus: (x + 3)²", ["x² + 9", "x² + 3x + 9", "*x² + 6x + 9"], "x² + 2 · x · 3 + 9 = x² + 6x + 9."],
    ["Multipliziere aus: (x − 4)(x + 4)", ["*x² − 16", "x² + 16", "x² − 8x + 16"], "Dritte binomische Formel: x² − 4² = x² − 16."],
    ["Löse 5x − 3 = 2x + 9. x = ?", "4", "3x = 12, also x = 4."],
  ],
  videos: [],
},
// Alle Stunden dazu stehen in klasse-8-dreiecke-vierecke.js und werden erst beim Öffnen geladen (js/mathe/laden.js)
dv8: {
  titel: "Dreiecke und Vierecke", bild: "bilder/mathe/dv8.svg", info: "Konstruktion, Kongruenz, besondere Vierecke", zeichen: "SSS", rahmen: "Bühne frei!",
  merke: [
    "Zwei Dreiecksseiten sind zusammen immer länger als die dritte.",
    "Kongruenzsätze: SSS, SWS, WSW, SsW",
    "Parallelogramm: Nachbarwinkel ergeben 180°. Raute: vier gleich lange Seiten.",
  ],
  beispiel: ["Parallelogramm mit α = 65°", "β = 180° − 65° = 115°", "γ = α = 65°, δ = β = 115°"],
  aufgaben: [
    ["Gibt es ein Dreieck mit den Seiten 5 cm, 6 cm und 10 cm?", ["*ja", "nein"], "5 + 6 = 11 ist größer als 10."],
    ["Alle drei Seiten sind bekannt. Welcher Kongruenzsatz passt?", ["SWS", "*SSS", "WSW"], "Drei Seiten: SSS."],
    ["Wie heißt ein Rechteck mit vier gleich langen Seiten?", "Quadrat", "Es ist ein Quadrat."],
  ],
  videos: [],
},
});

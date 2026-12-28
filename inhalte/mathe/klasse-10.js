/* Mathematik, Klasse 10: Grundwissen · Trigonometrie · Abbildungen · Potenzen und Potenzfunktionen · Exponentialfunktionen, Logarithmen und Logarithmusfunktionen · Daten und Zufall · Abschlussprüfungen

   merke      Hefteintrag, jede Zeile ein Punkt
   beispiel   [Aufgabe, Schritt, Schritt, ...]
   aufgaben   [Frage, Antwort, Lösungsweg]. Mehr dazu in der README.md im Ordner inhalte. */
Object.assign(THEMEN, {
gw10: {
  titel: "Grundwissen", bild: "bilder/mathe/gw9.svg", info: "Das kannst du schon aus Klasse 5 bis 9", zeichen: "a² + b²",
  merke: [
    "Satz des Pythagoras im rechtwinkligen Dreieck: a² + b² = c² (c ist die Hypotenuse)",
    "Kreis: Umfang u = 2 · r · π, Flächeninhalt A = r² · π",
    "Lineares Gleichungssystem: Die Lösung ist der Schnittpunkt der beiden Geraden.",
  ],
  beispiel: ["y = 2x − 1 und y = −x + 5", "Gleichsetzen: 2x − 1 = −x + 5", "3x = 6, also x = 2", "y = 2 · 2 − 1 = 3. Lösung: (2|3)"],
  aufgaben: [
    ["Rechtwinkliges Dreieck mit den Katheten 6 cm und 8 cm. Wie lang ist die Hypotenuse in cm?", "10", "c² = 36 + 64 = 100, also c = 10."],
    ["Kreis mit r = 3 cm. Flächeninhalt in cm², auf eine Dezimale gerundet?", "28,3", "A = 9 · π ≈ 28,3."],
    ["Löse x + y = 7 und x − y = 1. x = ?", "4", "Beide Gleichungen addieren: 2x = 8, also x = 4 (und y = 3)."],
  ],
  videos: [],
},
tri10: {
  titel: "Trigonometrie", bild: "bilder/mathe/tri10.svg", info: "Einheitskreis, Sinussatz, Kosinussatz", zeichen: "sin α",
  merke: [
    "Sinussatz: a : sin α = b : sin β = c : sin γ",
    "Kosinussatz: a² = b² + c² − 2bc · cos α",
    "Dreiecksfläche: A = ½ · b · c · sin α",
  ],
  beispiel: ["b = 3 cm, c = 5 cm, α = 120°", "a² = 9 + 25 − 30 · (−0,5) = 49", "a = 7 cm"],
  aufgaben: [
    ["Berechne sin 30°", "0,5~1/2", "sin 30° = 0,5."],
    ["b = 5 cm, c = 8 cm, α = 60°. Wie lang ist a in cm?", "7", "a² = 25 + 64 − 80 · 0,5 = 49, also a = 7."],
    ["Zwei Seiten sind 6 cm und 8 cm lang, der Winkel dazwischen 30°. Flächeninhalt in cm²?", "12", "½ · 6 · 8 · 0,5 = 12."],
  ],
  videos: [],
},
abb10: {
  titel: "Abbildungen", bild: "bilder/mathe/abb10.svg", info: "Verschieben, spiegeln, strecken, drehen", zeichen: "(x|y)",
  merke: [
    "Verschiebung: Vektor zu den Koordinaten addieren.",
    "Spiegelung an der x-Achse: (x|y) wird (x|−y).",
    "Graph um a nach rechts und b nach oben: ersetze x durch x − a und addiere b.",
  ],
  beispiel: ["Verschiebe y = x² um (1|4)", "x durch x − 1 ersetzen, 4 addieren", "y = (x − 1)² + 4"],
  aufgaben: [
    ["Verschiebe P(2|3) mit dem Vektor (4|−1). Wo liegt P′?", ["*(6|2)", "(6|4)", "(−2|4)"], "2 + 4 = 6 und 3 − 1 = 2."],
    ["Verschiebe y = x² um 2 nach rechts und 3 nach oben.", ["y = (x + 2)² + 3", "*y = (x − 2)² + 3", "y = (x − 3)² + 2"], "Nach rechts heißt x − 2, nach oben heißt + 3."],
    ["Spiegle P(2|5) an der x-Achse. y-Koordinate von P′?", "-5", "P′(2|−5)."],
  ],
  videos: [],
},
pot10: {
  titel: "Potenzen und Potenzfunktionen", bild: "bilder/mathe/pot10.svg", info: "Rationale Exponenten und Wurzeln", zeichen: "x³",
  merke: [
    "a hoch 1/n ist die n-te Wurzel aus a.",
    "a hoch m/n: n-te Wurzel ziehen, dann hoch m.",
    "(aᵐ)ⁿ = a hoch (m · n)",
    "y = xⁿ: gerader Exponent n ergibt einen zur y-Achse symmetrischen Graphen.",
  ],
  beispiel: ["Berechne 27 hoch 2/3", "Dritte Wurzel aus 27 ist 3", "3² = 9"],
  aufgaben: [
    ["Berechne 8 hoch 1/3", "2", "2 · 2 · 2 = 8."],
    ["Berechne 16 hoch 3/4", "8", "Vierte Wurzel aus 16 ist 2, dann 2³ = 8."],
    ["(x²)³ = x hoch wie viel?", "6", "2 · 3 = 6."],
  ],
  videos: [],
},
exp10: {
  titel: "Exponentialfunktionen, Logarithmen und Logarithmusfunktionen", bild: "bilder/mathe/exp10.svg", info: "Wachstum, Zerfall, Logarithmus", zeichen: "log<sub>2</sub> 32",
  merke: [
    "Wachstum: y = y₀ · kˣ. Bei + 5 % ist k = 1,05, bei − 5 % ist k = 0,95.",
    "logₐ b ist die Zahl, mit der man a potenzieren muss, um b zu erhalten.",
    "aˣ = b lösen: x = log b : log a",
  ],
  beispiel: ["200 Bakterien verdoppeln sich stündlich. Wie viele nach 3 h?", "y = 200 · 2³", "1600 Bakterien"],
  aufgaben: [
    ["log₂ 32 = ?", "5", "2⁵ = 32."],
    ["Löse 2ˣ = 64. x = ?", "6", "2⁶ = 64."],
    ["1000 € wachsen jährlich um 3 %. Wie viel Euro sind es nach 2 Jahren?", "1060,90", "1000 · 1,03² = 1060,90."],
  ],
  videos: [],
},
dat10: {
  titel: "Daten und Zufall", bild: "bilder/mathe/dat8.svg", info: "Mehrstufige Experimente, Pfadregeln", zeichen: "¼ + ¾",
  merke: [
    "1. Pfadregel: Entlang eines Pfades werden Wahrscheinlichkeiten multipliziert.",
    "2. Pfadregel: Die Wahrscheinlichkeiten passender Pfade werden addiert.",
    "Ohne Zurücklegen ändern sich die Wahrscheinlichkeiten beim zweiten Zug.",
  ],
  beispiel: ["Zweimal würfeln, zweimal die 6", "1/6 · 1/6", "1/36"],
  aufgaben: [
    ["Zwei Münzwürfe. Wie wahrscheinlich ist zweimal Kopf? (Bruch oder Dezimalzahl)", "1/4~0,25~25%", "1/2 · 1/2 = 1/4."],
    ["2 rote und 3 blaue Kugeln, zwei Züge ohne Zurücklegen. P(beide rot)?", "1/10~0,1~2/20~10%", "2/5 · 1/4 = 2/20 = 1/10."],
    ["Was machst du entlang eines Pfades mit den Wahrscheinlichkeiten?", ["addieren", "*multiplizieren", "subtrahieren"], "1. Pfadregel: multiplizieren."],
  ],
  videos: [],
},
// Die Abschlussprüfungen haben eine eigene Seite: "zu" ist die Adresse, die sich beim Anklicken öffnet.
apa: {titel: "Abschlussprüfungen", bild: "bilder/mathe/ap10.svg", info: "Mathematik I", zu: "pruefungen.html#m1"},
apb: {titel: "Abschlussprüfungen", bild: "bilder/mathe/ap10.svg", info: "Mathematik II (Zweig II/III)", zu: "pruefungen.html#m2"},
});

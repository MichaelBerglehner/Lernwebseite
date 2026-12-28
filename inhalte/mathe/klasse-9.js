/* Mathematik, Klasse 9: Grundwissen · Reelle Zahlen · Zentrische Streckung · Rechtwinklige Dreiecke · Kreis · Raumgeometrie · Systeme linearer Gleichungen · Quadratische Funktionen und quadratische Gleichungen · Daten und Zufall

   merke      Hefteintrag, jede Zeile ein Punkt
   beispiel   [Aufgabe, Schritt, Schritt, ...]
   aufgaben   [Frage, Antwort, Lösungsweg]. Mehr dazu in der README.md im Ordner inhalte. */
Object.assign(THEMEN, {
gw9: {
  titel: "Grundwissen", bild: "bilder/mathe/gw9.svg", info: "Das kannst du schon aus Klasse 5 bis 8", zeichen: "(a + b)²",
  merke: [
    "Binomische Formeln: (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b²",
    "Gerade: y = mx + t mit Steigung m und y-Achsenabschnitt t",
    "Wahrscheinlichkeit (alle Ergebnisse gleich wahrscheinlich): Anzahl der günstigen durch Anzahl aller Ergebnisse",
  ],
  beispiel: ["(x + 3)²", "a = x und b = 3", "x² + 2 · x · 3 + 3²", "x² + 6x + 9"],
  aufgaben: [
    ["Welcher Term ist gleich (x + 5)²?", ["x² + 25", "*x² + 10x + 25", "x² + 5x + 25"], "a = x und b = 5: x² + 2 · x · 5 + 25 = x² + 10x + 25."],
    ["Gegeben ist y = 2x − 3. Welchen y-Wert hat die Gerade bei x = 4?", "5", "y = 2 · 4 − 3 = 5."],
    ["Löse 6/x = 2. x = ?", "3", "Mit x multiplizieren: 6 = 2x, also x = 3."],
  ],
  videos: [],
},
ree9: {
  titel: "Reelle Zahlen", bild: "bilder/mathe/ree9.svg", info: "Quadratwurzeln und Wurzelterme", zeichen: "√2",
  merke: [
    "√a ist die nicht negative Zahl, deren Quadrat a ergibt.",
    "√a · √b = √(a · b), aber √a + √b ist nicht √(a + b).",
    "x² = a hat für a > 0 zwei Lösungen: √a und −√a.",
  ],
  beispiel: ["Vereinfache √12", "√12 = √4 · √3", "2√3"],
  aufgaben: [
    ["Berechne √81", "9", "9 · 9 = 81."],
    ["Vereinfache √50", ["2√5", "*5√2", "25√2"], "√50 = √25 · √2 = 5√2."],
    ["Löse x² = 49", ["nur 7", "keine Lösung", "*7 und −7"], "7² = 49 und auch (−7)² = 49."],
  ],
  videos: [],
},
str9: {
  titel: "Zentrische Streckung", bild: "bilder/mathe/str9.svg", info: "Streckungsfaktor und Strahlensätze", zeichen: "k = 3",
  merke: [
    "Längen werden mit |k| multipliziert, Flächen mit k².",
    "Winkel bleiben gleich groß.",
    "Strahlensatz: ZA′ : ZA = A′B′ : AB",
  ],
  beispiel: ["Strecke 5 cm mit k = 1,5", "Länge: 5 cm · 1,5", "7,5 cm"],
  aufgaben: [
    ["Eine 4 cm lange Strecke wird mit k = 3 gestreckt. Neue Länge in cm?", "12", "4 · 3 = 12."],
    ["Mit welcher Zahl wird der Flächeninhalt bei k = 2 multipliziert?", "4", "k² = 2² = 4."],
    ["ZA = 2 cm, ZA′ = 6 cm, AB = 3 cm. Wie lang ist A′B′ in cm (AB parallel zu A′B′)?", "9", "k = 6 : 2 = 3, also 3 · 3 = 9."],
  ],
  videos: [],
},
rec9: {
  titel: "Rechtwinklige Dreiecke", bild: "bilder/mathe/rec9.svg", info: "Pythagoras, Sinus, Kosinus, Tangens", zeichen: "a² + b² = c²",
  merke: [
    "Pythagoras: Kathete² + Kathete² = Hypotenuse²",
    "sin α = Gegenkathete : Hypotenuse",
    "cos α = Ankathete : Hypotenuse",
    "tan α = Gegenkathete : Ankathete",
  ],
  beispiel: ["Katheten 3 cm und 4 cm", "c² = 9 + 16 = 25", "c = 5 cm"],
  aufgaben: [
    ["Katheten 6 cm und 8 cm. Wie lang ist die Hypotenuse in cm?", "10", "36 + 64 = 100, √100 = 10."],
    ["Hypotenuse 13 cm, eine Kathete 5 cm. Wie lang ist die andere in cm?", "12", "169 − 25 = 144, √144 = 12."],
    ["Was ist sin α?", ["Ankathete : Hypotenuse", "*Gegenkathete : Hypotenuse", "Gegenkathete : Ankathete"], "Sinus ist Gegenkathete durch Hypotenuse."],
  ],
  videos: [],
},
kre9: {
  titel: "Kreis", bild: "bilder/mathe/kre9.svg", info: "Umfang, Fläche, Sektor", zeichen: "π",
  merke: [
    "Umfang: u = 2 · r · π",
    "Flächeninhalt: A = r² · π",
    "Sektor: A = (α : 360°) · r² · π",
  ],
  beispiel: ["Sektor mit r = 6 cm und α = 60°", "A = 60/360 · 36 · π = 6π", "A ≈ 18,8 cm²"],
  aufgaben: [
    ["Kreis mit r = 5 cm. Umfang in cm, auf eine Dezimale gerundet?", "31,4", "2 · 5 · π ≈ 31,4."],
    ["Kreis mit r = 3 cm. Flächeninhalt in cm², auf eine Dezimale gerundet?", "28,3", "9 · π ≈ 28,3."],
    ["Sektor mit r = 4 cm und α = 90°. Flächeninhalt in cm², auf eine Dezimale gerundet?", "12,6", "¼ · 16 · π = 4π ≈ 12,6."],
  ],
  videos: [],
},
// auch in Klasse 10
rau9: {
  titel: "Raumgeometrie", bild: "bilder/mathe/rau9.svg", info: "Volumen und Oberfläche von Prisma bis Kugel", zeichen: "V = ⅓ · G · h",
  merke: [
    "Prisma und Zylinder: V = G · h",
    "Pyramide und Kegel: V = ⅓ · G · h",
    "Kugel: V = 4/3 · r³ · π und O = 4 · r² · π",
  ],
  beispiel: ["Kegel mit r = 3 cm, h = 4 cm", "V = ⅓ · 9 · π · 4 = 12π", "V ≈ 37,7 cm³"],
  aufgaben: [
    ["Zylinder mit r = 2 cm, h = 5 cm. Volumen in cm³, auf eine Dezimale gerundet?", "62,8", "4 · π · 5 = 20π ≈ 62,8."],
    ["Pyramide mit G = 36 cm² und h = 5 cm. Volumen in cm³?", "60", "⅓ · 36 · 5 = 60."],
    ["Kegel und Zylinder haben gleiche Grundfläche und Höhe. Welchen Anteil vom Zylinder hat der Kegel?", ["die Hälfte", "*ein Drittel", "ein Viertel"], "Wegen des Faktors ⅓ in der Formel."],
  ],
  videos: [],
},
lgs9: {
  titel: "Systeme linearer Gleichungen", bild: "bilder/mathe/lgs9.svg", info: "Gleichsetzen, einsetzen, addieren", zeichen: "x + y = 10",
  merke: [
    "Gleichsetzungsverfahren: beide Gleichungen nach derselben Variablen auflösen und gleichsetzen.",
    "Einsetzungsverfahren: einen Term in die andere Gleichung einsetzen.",
    "Additionsverfahren: Gleichungen so addieren, dass eine Variable wegfällt.",
    "Grafisch ist die Lösung der Schnittpunkt zweier Geraden.",
  ],
  beispiel: ["y = 2x und y = x + 3", "2x = x + 3, also x = 3", "y = 6. Lösung: (3|6)"],
  aufgaben: [
    ["y = x + 1 und y = 3x − 3. x = ?", "2", "x + 1 = 3x − 3, also 4 = 2x und x = 2."],
    ["x + y = 10 und x − y = 4. x = ?", "7", "Addieren: 2x = 14, also x = 7."],
    ["Die Geraden sind parallel und verschieden. Wie viele Lösungen gibt es?", "0~keine", "Kein Schnittpunkt, also keine Lösung."],
  ],
  videos: [],
},
// auch in Klasse 10
qua9: {
  titel: "Quadratische Funktionen und quadratische Gleichungen", bild: "bilder/mathe/qua9.svg", info: "Parabeln, Scheitelpunkt, Lösungsformel", zeichen: "x²",
  merke: [
    "Scheitelform: y = a(x − xₛ)² + yₛ mit Scheitel S(xₛ|yₛ)",
    "ax² + bx + c = 0: x = (−b ± √D) : (2a) mit D = b² − 4ac",
    "D > 0: zwei Lösungen. D = 0: eine. D < 0: keine.",
  ],
  beispiel: ["Löse x² − 6x + 5 = 0", "D = 36 − 20 = 16", "x₁ = (6 − 4) : 2 = 1 und x₂ = (6 + 4) : 2 = 5"],
  aufgaben: [
    ["Wo liegt der Scheitel von y = (x − 3)² + 2?", ["(−3|2)", "*(3|2)", "(2|3)"], "Aus der Scheitelform: S(3|2)."],
    ["x² − 4x + 3 = 0: Wie groß ist die Diskriminante D?", "4", "16 − 4 · 1 · 3 = 4."],
    ["x² − 4x + 3 = 0: Wie lautet die größere Lösung?", "3", "x = (4 + 2) : 2 = 3. Die andere Lösung ist 1."],
  ],
  videos: [],
},
dat9: {
  titel: "Daten und Zufall", bild: "bilder/mathe/dat8.svg", info: "Laplace, Ereignis und Gegenereignis", zeichen: "P(E)",
  merke: [
    "Laplace: P(E) = Anzahl günstiger Ergebnisse : Anzahl aller Ergebnisse",
    "Gegenereignis: P(nicht E) = 1 − P(E)",
    "Bei sehr vielen Versuchen nähert sich die relative Häufigkeit der Wahrscheinlichkeit.",
  ],
  beispiel: ["Würfel: Zahl größer als 4", "Günstig: 5 und 6", "P = 2/6 = 1/3"],
  aufgaben: [
    ["Du würfelst einmal. Wie wahrscheinlich ist eine gerade Zahl? (Bruch oder Dezimalzahl)", "1/2~0,5~50%~3/6", "3 von 6 Ergebnissen: 1/2."],
    ["P(E) = 0,3. Wie groß ist die Wahrscheinlichkeit des Gegenereignisses?", "0,7~70%", "1 − 0,3 = 0,7."],
    ["Eine Urne hat 3 rote und 5 blaue Kugeln. Wie wahrscheinlich ist Rot? (Bruch)", "3/8~0,375", "3 von 8 Kugeln sind rot: 3/8."],
  ],
  videos: [],
},
});

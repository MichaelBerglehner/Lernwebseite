/* Mathematik, Klasse 6: Grundwissen · Rationale Zahlen (Brüche) · Achsenspiegelung und Symmetrie · Flächeninhalt ebener Figuren · Raumgeometrie · Terme und Gleichungen · Direkte Proportionalität

   merke      Hefteintrag, jede Zeile ein Punkt
   beispiel   [Aufgabe, Schritt, Schritt, ...]
   aufgaben   [Frage, Antwort, Lösungsweg]. Mehr dazu in der README.md im Ordner inhalte. */
Object.assign(THEMEN, {
gw6: {
  titel: "Grundwissen", bild: "bilder/mathe/gw6.svg", info: "Das kannst du schon aus Klasse 5", zeichen: "−1 0 1",
  merke: [
    "Natürliche Zahlen: 1, 2, 3, … Mit der 0 und den negativen Zahlen −1, −2, −3, … erhältst du die ganzen Zahlen.",
    "Klammer zuerst, dann Punkt vor Strich, sonst von links nach rechts.",
    "Rechteck: Umfang u = 2 · (l + b), Flächeninhalt A = l · b",
  ],
  beispiel: ["20 − 2 · (3 + 4)", "Klammer: 3 + 4 = 7", "Punkt vor Strich: 2 · 7 = 14", "20 − 14 = 6"],
  aufgaben: [
    ["Berechne −8 + 5", "-3", "Von −8 aus gehst du 5 Schritte nach rechts und landest bei −3."],
    ["Berechne 6 + 4 · (9 − 2)", "34", "Klammer: 9 − 2 = 7. Dann 4 · 7 = 28 und 6 + 28 = 34."],
    ["Ein Rechteck ist 7 cm lang und 4 cm breit. Flächeninhalt in cm²?", "28", "A = 7 cm · 4 cm = 28 cm²."],
  ],
  videos: [],
},
rat: {
  titel: "Rationale Zahlen (Brüche)", bild: "bilder/mathe/rat.svg", info: "Brüche, Dezimalzahlen, Prozent", zeichen: "½ + ¼",
  merke: [
    "Erweitern und Kürzen ändern den Wert eines Bruchs nicht.",
    "Plus und minus: erst gleichnamig machen, dann die Zähler verrechnen.",
    "Mal: Zähler · Zähler, Nenner · Nenner. Geteilt: mit dem Kehrbruch malnehmen.",
  ],
  beispiel: ["Berechne 1/4 + 2/3", "Hauptnenner 12: 3/12 + 8/12", "Ergebnis: 11/12"],
  aufgaben: [
    ["Kürze 18/24 vollständig (schreibe z. B. 2/5)", "3/4", "Teile Zähler und Nenner durch 6: 3/4."],
    ["Schreibe 3/4 als Dezimalzahl", "0,75", "3 : 4 = 0,75."],
    ["Berechne 1/2 + 1/3", "5/6", "3/6 + 2/6 = 5/6."],
  ],
  videos: [],
},
achs: {
  titel: "Achsenspiegelung und Symmetrie", bild: "bilder/mathe/achs.svg", info: "Spiegeln, Mittelsenkrechte, Symmetrieachsen", zeichen: "P → P′",
  merke: [
    "Punkt und Bildpunkt sind gleich weit von der Achse entfernt.",
    "Die Verbindungsstrecke steht senkrecht auf der Spiegelachse.",
    "Mit Zirkel und Lineal konstruierst du Mittelsenkrechte, Lot und Winkelhalbierende.",
  ],
  beispiel: ["Spiegle P(4|1) an der x-Achse", "Die x-Koordinate bleibt 4", "Die y-Koordinate wechselt das Vorzeichen: P′(4|−1)"],
  aufgaben: [
    ["Spiegle P(3|2) an der y-Achse. Wie lautet die x-Koordinate von P′?", "-3", "Bei der Spiegelung an der y-Achse ändert x das Vorzeichen: P′(−3|2)."],
    ["Wie viele Symmetrieachsen hat ein Quadrat?", "4", "2 Diagonalen und 2 Mittellinien: 4."],
    ["Welche Punkte liegen auf der Mittelsenkrechten von [AB]?", ["alle mit 90° bei A", "nur der Mittelpunkt", "*alle, die von A und B gleich weit entfernt sind"], "Die Mittelsenkrechte enthält genau die Punkte mit gleichem Abstand zu A und B."],
  ],
  videos: [],
},
fla6: {
  titel: "Flächeninhalt ebener Figuren", bild: "bilder/mathe/fla6.svg", info: "Dreieck, Parallelogramm, Trapez, Oberfläche", zeichen: "A = ½ · g · h",
  merke: [
    "Parallelogramm: A = g · h",
    "Dreieck: A = ½ · g · h",
    "Trapez: A = ½ · (a + c) · h",
    "Raute und Drachenviereck: A = ½ · e · f",
  ],
  beispiel: ["Trapez mit a = 8 cm, c = 4 cm, h = 5 cm", "A = ½ · (8 + 4) · 5", "A = 30 cm²"],
  aufgaben: [
    ["Dreieck mit g = 10 cm und h = 6 cm. Flächeninhalt in cm²?", "30", "½ · 10 · 6 = 30."],
    ["Parallelogramm mit g = 7 cm und h = 4 cm. Flächeninhalt in cm²?", "28", "7 · 4 = 28."],
    ["Würfel mit 3 cm Kantenlänge. Oberflächeninhalt in cm²?", "54", "6 Quadrate mit je 9 cm²: 54."],
  ],
  videos: [],
},
raum6: {
  titel: "Raumgeometrie", bild: "bilder/mathe/raum6.svg", info: "Volumen von Quader und Würfel, Raumeinheiten", zeichen: "V = l · b · h",
  merke: [
    "Quader: V = l · b · h",
    "Würfel: V = a³",
    "Raumeinheiten rechnen mit 1000: 1 m³ = 1000 dm³. 1 dm³ = 1 Liter.",
  ],
  beispiel: ["Aquarium: 60 cm × 30 cm × 40 cm", "V = 72 000 cm³", "72 000 cm³ = 72 dm³ = 72 Liter"],
  aufgaben: [
    ["Quader: 5 cm × 4 cm × 3 cm. Volumen in cm³?", "60", "5 · 4 · 3 = 60."],
    ["Wandle um: 2 dm³ = ? cm³", "2000", "2 · 1000 = 2000."],
    ["Wie viele Liter sind 1,5 m³?", "1500", "1,5 m³ = 1500 dm³ = 1500 Liter."],
  ],
  videos: [],
},
ter6: {
  titel: "Terme und Gleichungen", bild: "bilder/mathe/ter6.svg", info: "Variablen, Termwerte, einfache Gleichungen", zeichen: "x + 15",
  merke: [
    "Eine Variable ist ein Platzhalter für eine Zahl.",
    "Den Termwert berechnest du, indem du die Zahl einsetzt.",
    "Gleichungen löst du mit der Umkehraufgabe.",
  ],
  beispiel: ["Löse x + 8 = 20", "Umkehraufgabe: x = 20 − 8", "x = 12. Probe: 12 + 8 = 20"],
  aufgaben: [
    ["Welchen Wert hat 3 · x + 4 für x = 5?", "19", "3 · 5 + 4 = 19."],
    ["Löse 6 · x = 42. x = ?", "7", "x = 42 : 6 = 7."],
    ["Löse x + 15 = 40. x = ?", "25", "x = 40 − 15 = 25."],
  ],
  videos: [],
},
pro6: {
  titel: "Direkte Proportionalität", bild: "bilder/mathe/pro6.svg", info: "Zuordnungen, Dreisatz, Prozent", zeichen: "25 %",
  merke: [
    "Direkt proportional: doppelt so viel führt zu doppelt so viel.",
    "Dreisatz: erst auf 1 Einheit, dann auf die gesuchte Menge.",
    "Prozentwert = Grundwert · Prozentsatz. 1 % ist ein Hundertstel.",
  ],
  beispiel: ["15 % von 200 €", "1 % sind 2 €", "15 % sind 15 · 2 € = 30 €"],
  aufgaben: [
    ["4 kg Äpfel kosten 10 €. Wie viel Euro kosten 6 kg?", "15", "1 kg kostet 2,50 €, 6 kg kosten 15 €."],
    ["Wie viel sind 20 % von 80?", "16", "10 % sind 8, 20 % sind 16."],
    ["12 von 48 Kindern fahren Rad. Wie viel Prozent sind das?", "25", "12/48 = 1/4 = 25 %."],
  ],
  videos: [],
},
});

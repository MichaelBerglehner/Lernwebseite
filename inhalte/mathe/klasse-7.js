/* Mathematik, Klasse 7: Grundwissen · Potenzen · Parallelverschiebung · Dreiecke · Raumgeometrie · Geometrische Ortslinien und Ortsbereiche · Terme, Gleichungen und Ungleichungen · Proportionalitäten · Auswertung von Daten

   merke      Hefteintrag, jede Zeile ein Punkt
   beispiel   [Aufgabe, Schritt, Schritt, ...]
   aufgaben   [Frage, Antwort, Lösungsweg]. Mehr dazu in der README.md im Ordner inhalte. */
Object.assign(THEMEN, {
gw7: {
  titel: "Grundwissen", bild: "bilder/mathe/gw7.svg", info: "Das kannst du schon aus Klasse 5 und 6", zeichen: "½",
  merke: [
    "Brüche addieren: erst gleichnamig machen, dann die Zähler addieren. Der Nenner bleibt.",
    "Brüche multiplizieren: Zähler mal Zähler, Nenner mal Nenner. Dividieren: mit dem Kehrbruch multiplizieren.",
    "Prozent heißt Hundertstel: 25 % = 25/100 = 0,25",
  ],
  beispiel: ["2/3 + 1/4", "Hauptnenner: 12", "2/3 = 8/12 und 1/4 = 3/12", "8/12 + 3/12 = 11/12"],
  aufgaben: [
    ["Berechne 1/2 + 1/4", "3/4~0,75", "1/2 = 2/4. Dann 2/4 + 1/4 = 3/4."],
    ["Wie viel sind 25 % von 80 €? Antwort in €", "20", "25 % sind ein Viertel. 80 € : 4 = 20 €."],
    ["Ein Dreieck hat g = 6 cm und h = 5 cm. Flächeninhalt in cm²?", "15", "A = ½ · 6 cm · 5 cm = 15 cm²."],
  ],
  videos: [],
},
pot7: {
  titel: "Potenzen", bild: "bilder/mathe/pot7.svg", info: "Negative Exponenten, Potenzgesetze, Zehnerpotenzen", zeichen: "2³",
  merke: [
    "a⁻ⁿ = 1/aⁿ, zum Beispiel 3⁻² = 1/9. Außerdem a⁰ = 1 (a ≠ 0).",
    "Gleiche Basis: beim Malnehmen Exponenten addieren, beim Teilen subtrahieren.",
    "Vorsilben: Kilo = 10³, Milli = 10⁻³, Mikro = 10⁻⁶",
  ],
  beispiel: ["Berechne 2⁵ · 2⁻³", "Exponenten addieren: 2⁵⁻³", "2² = 4"],
  aufgaben: [
    ["Berechne 2⁻³ (als Bruch oder Dezimalzahl)", "1/8~0,125", "2⁻³ = 1/2³ = 1/8."],
    ["10⁴ · 10⁻² = 10 hoch wie viel?", "2", "4 + (−2) = 2."],
    ["1 mm = 10 hoch wie viel Meter?", "-3", "1 mm = 0,001 m = 10⁻³ m."],
  ],
  videos: [],
},
ver7: {
  titel: "Parallelverschiebung", bild: "bilder/mathe/ver7.svg", info: "Vektoren, Winkel an Parallelen, Winkelsummen", zeichen: "(3|5)",
  merke: [
    "Vektor von A nach B: Koordinaten von B minus Koordinaten von A („Spitze minus Fuß“).",
    "Dreieck aus zwei Vektoren: A = ½ · (x₁ · y₂ − x₂ · y₁), Betrag nehmen.",
    "Winkelsumme: Dreieck 180°, Viereck 360°. An Parallelen sind Stufen- und Wechselwinkel gleich groß.",
  ],
  beispiel: ["A(1|3), B(4|8). Gesucht: Vektor von A nach B", "x: 4 − 1 = 3", "y: 8 − 3 = 5, also (3|5)"],
  aufgaben: [
    ["A(1|2), B(5|4). Wie lautet die x-Koordinate des Vektors von A nach B?", "4", "5 − 1 = 4. Der ganze Vektor ist (4|2)."],
    ["Ein Dreieck hat die Winkel 50° und 60°. Wie groß ist der dritte Winkel in Grad?", "70", "180° − 50° − 60° = 70°."],
    ["Die Vektoren (4|1) und (2|3) spannen ein Dreieck auf. Flächeninhalt in FE?", "5", "½ · (4 · 3 − 2 · 1) = ½ · 10 = 5."],
  ],
  videos: [],
},
dre7: {
  titel: "Dreiecke", bild: "bilder/mathe/dre7.svg", info: "Konstruktion und Kongruenzsätze", zeichen: "α β γ",
  merke: [
    "Zwei Seiten müssen zusammen länger sein als die dritte.",
    "Der größten Seite liegt der größte Winkel gegenüber.",
    "Kongruenzsätze: SSS, SWS, WSW, SsW",
  ],
  beispiel: ["Gibt es ein Dreieck mit 4 cm, 5 cm und 7 cm?", "Kleinere Seiten addieren: 4 + 5 = 9", "9 > 7, also ja"],
  aufgaben: [
    ["Gibt es ein Dreieck mit den Seiten 3 cm, 4 cm und 8 cm?", ["ja", "*nein"], "3 + 4 = 7 ist kleiner als 8. Die Seiten treffen sich nicht."],
    ["Bekannt sind zwei Seiten und der eingeschlossene Winkel. Welcher Kongruenzsatz passt?", ["SSS", "WSW", "*SWS"], "Seite, Winkel dazwischen, Seite: SWS."],
    ["In einem Dreieck ist c die längste Seite. Welcher Winkel ist der größte?", ["α", "β", "*γ"], "Der Winkel γ liegt der Seite c gegenüber."],
  ],
  videos: [],
},
// auch in Klasse 8
rau7: {
  titel: "Raumgeometrie", bild: "bilder/mathe/rau7.svg", info: "Lagebeziehungen, Prisma und Pyramide zeichnen", zeichen: "3D",
  merke: [
    "Im Schrägbild werden Strecken nach hinten mit dem Faktor q verkürzt und im Winkel ω gezeichnet.",
    "Oft gilt q = 0,5 und ω = 45°.",
    "Windschiefe Geraden schneiden sich nicht und sind nicht parallel.",
  ],
  beispiel: ["Eine Kante führt 8 cm nach hinten, q = 0,5", "8 cm · 0,5 = 4 cm", "Im Schrägbild 4 cm lang zeichnen"],
  aufgaben: [
    ["Eine Kante ist 6 cm lang und führt nach hinten. Wie lang zeichnest du sie bei q = 0,5 (in cm)?", "3", "6 · 0,5 = 3."],
    ["Wie viele Kanten hat ein Prisma mit dreieckiger Grundfläche?", "9", "3 unten, 3 oben, 3 senkrecht: 9."],
    ["Zwei Geraden im Raum sind nicht parallel und schneiden sich nicht. Sie sind …", ["*windschief", "identisch", "senkrecht"], "Solche Geraden heißen windschief."],
  ],
  videos: [],
},
ort7: {
  titel: "Geometrische Ortslinien und Ortsbereiche", bild: "bilder/mathe/ort7.svg", info: "Kreis, Mittelsenkrechte, Thaleskreis", zeichen: "r = 3 cm",
  merke: [
    "Kreis: alle Punkte mit gleichem Abstand zum Mittelpunkt.",
    "Umkreismittelpunkt: Schnitt der Mittelsenkrechten. Inkreismittelpunkt: Schnitt der Winkelhalbierenden.",
    "Thaleskreis: Liegt C auf dem Kreis über dem Durchmesser [AB], dann ist der Winkel bei C 90°.",
  ],
  beispiel: ["Gesucht: Punkte, die 3 cm von M entfernt sind", "Zirkel auf 3 cm einstellen, in M einstechen", "Die Kreislinie ist die gesuchte Ortslinie"],
  aufgaben: [
    ["C liegt auf dem Thaleskreis über [AB]. Wie groß ist der Winkel ACB in Grad?", "90", "Satz des Thales: immer 90°."],
    ["Wo liegt der Mittelpunkt des Umkreises?", ["Schnitt der Winkelhalbierenden", "*Schnitt der Mittelsenkrechten", "Schnitt der Höhen"], "Punkte auf den Mittelsenkrechten sind von den Ecken gleich weit entfernt."],
    ["Welche Punkte haben von zwei sich schneidenden Geraden den gleichen Abstand?", ["*Punkte auf den Winkelhalbierenden", "Punkte auf dem Thaleskreis", "Punkte auf einer Parallelen"], "Das sind die Winkelhalbierenden."],
  ],
  videos: [],
},
ter7: {
  titel: "Terme, Gleichungen und Ungleichungen", bild: "bilder/mathe/ter7.svg", info: "Vereinfachen und äquivalent umformen", zeichen: "3x = 21",
  merke: [
    "Nur gleichartige Glieder zusammenfassen: 5x + 2x = 7x, aber 5x + 2 bleibt.",
    "Äquivalenzumformung: auf beiden Seiten dasselbe tun.",
    "Bei Ungleichungen dreht sich das Zeichen um, wenn du mit einer negativen Zahl malnimmst oder teilst.",
  ],
  beispiel: ["Löse 4x + 3 = 19", "Minus 3: 4x = 16", "Geteilt durch 4: x = 4"],
  aufgaben: [
    ["Vereinfache 5x + 3 − 2x + 4", "3x+7~7+3x", "5x − 2x = 3x und 3 + 4 = 7, also 3x + 7."],
    ["Löse 3x − 5 = 16. x = ?", "7", "3x = 21, also x = 7."],
    ["Löse −2x < 8", ["x < −4", "*x > −4", "x > 4"], "Durch −2 teilen dreht das Zeichen um: x > −4."],
  ],
  videos: [],
},
pro7: {
  titel: "Proportionalitäten", bild: "bilder/mathe/pro7.svg", info: "Prozent, Zinsen, indirekte Proportionalität", zeichen: "2 : 3",
  merke: [
    "Indirekt proportional: doppelt so viel führt zu halb so viel.",
    "Jahreszins = Kapital · Zinssatz",
    "Rabatt von 25 % heißt: Du zahlst noch 75 %.",
  ],
  beispiel: ["2 Pumpen brauchen 9 Stunden. Wie lange brauchen 3?", "1 Pumpe: 2 · 9 h = 18 h", "3 Pumpen: 18 h : 3 = 6 h"],
  aufgaben: [
    ["500 € werden ein Jahr mit 2 % verzinst. Wie viel Euro Zinsen gibt es?", "10", "500 · 0,02 = 10."],
    ["3 Personen brauchen 8 Stunden. Wie viele Stunden brauchen 4 Personen?", "6", "3 · 8 = 24, 24 : 4 = 6."],
    ["Eine Jacke kostet 80 €. Es gibt 25 % Rabatt. Wie viel Euro zahlst du?", "60", "75 % von 80 € sind 60 €."],
  ],
  videos: [],
},
dat7: {
  titel: "Auswertung von Daten", bild: "bilder/mathe/dat7.svg", info: "Mittelwert, Zentralwert, Spannweite", zeichen: BALKEN,
  merke: [
    "Arithmetisches Mittel: Summe aller Werte geteilt durch Anzahl.",
    "Zentralwert: der mittlere Wert der geordneten Liste.",
    "Modalwert: der häufigste Wert. Spannweite: größter minus kleinster Wert.",
  ],
  beispiel: ["Werte: 3, 5, 5, 7", "Mittel: 20 : 4 = 5", "Spannweite: 7 − 3 = 4"],
  aufgaben: [
    ["Werte: 2, 4, 4, 6, 9. Arithmetisches Mittel?", "5", "25 : 5 = 5."],
    ["Dieselben Werte: Zentralwert?", "4", "Der dritte von fünf geordneten Werten ist 4."],
    ["Dieselben Werte: Spannweite?", "7", "9 − 2 = 7."],
  ],
  videos: [],
},
});

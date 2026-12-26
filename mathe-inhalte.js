/* Inhalte für Mathematik. Diese Datei kannst du direkt auf GitHub bearbeiten.

   THEMEN: kürzel: { titel, info, zeichen, merke:[...], beispiel:[Aufgabe, Schritt, Schritt ...], aufgaben:[[Frage, Antwort, Lösungsweg], ...], videos:[[Titel, Link], ...] }
   bild               = Bilddatei der Kachel, zum Beispiel "bilder/mathe/nat.svg" (auch .jpg oder .png). Ohne bild erscheint das Zeichen.
   zeichen            = das große Zeichen oben in der Kachel.
   Antwort als Text   = Eingabefeld. Mehrere richtige Antworten mit ~ trennen, zum Beispiel "1/2~0,5".
   Antwort als Liste  = Auswahl. Vor der richtigen Antwort steht ein *.
   links statt aufgaben = Linkliste: [[Überschrift, [[Name, Link], ...]], ...], zum Beispiel bei den Abschlussprüfungen (apa = Zweig I, apb = Zweig II/III).
   Themen ohne "merke" werden als "kommt bald" angezeigt. */
const BALKEN = "<svg viewBox=\"0 0 60 50\" ><path d=\"M4 28h11v20H4zM19 14h11v34H19zM34 22h11v26H34zM49 4h11v44H49z\"/></svg>";
const THEMEN = {
gw5: {
  titel: "Grundwissen", bild: "bilder/mathe/gw5.svg", info: "Das kannst du schon aus der Grundschule", zeichen: "7 · 8",
  merke: [
    "Summand + Summand = Summe. Minuend − Subtrahend = Differenz.",
    "Faktor · Faktor = Produkt. Dividend : Divisor = Quotient.",
    "Beim schriftlichen Rechnen stehen Einer unter Einern und Zehner unter Zehnern. Du beginnst rechts.",
  ],
  beispiel: ["638 + 275", "Einer: 8 + 5 = 13, schreibe 3, merke 1", "Zehner: 3 + 7 + 1 = 11, schreibe 1, merke 1", "Hunderter: 6 + 2 + 1 = 9. Ergebnis: 913"],
  aufgaben: [
    ["Berechne schriftlich 457 + 268", "725", "Einer: 7 + 8 = 15. Zehner: 5 + 6 + 1 = 12. Hunderter: 4 + 2 + 1 = 7. Ergebnis: 725."],
    ["Berechne schriftlich 702 − 348", "354", "Probe: 354 + 348 = 702."],
    ["Berechne 7 · 8", "56", "7 · 8 = 56."],
  ],
  videos: [],
},
nat: {
  titel: "Natürliche Zahlen", bild: "bilder/mathe/nat.svg", info: "Stellenwerte, Grundrechenarten, Rechengesetze", zeichen: "1 2 3",
  merke: [
    "Reihenfolge: zuerst Klammern, dann Punkt vor Strich, sonst von links nach rechts.",
    "Bei Summen und Produkten darfst du vertauschen und Klammern anders setzen.",
    "Verteilen: a · (b + c) = a · b + a · c",
  ],
  beispiel: ["Rechne geschickt: 25 · 17 · 4", "Vertauschen: 25 · 4 · 17", "100 · 17 = 1700"],
  aufgaben: [
    ["Berechne 48 + 12 · 5", "108", "Punkt vor Strich: 12 · 5 = 60, dann 48 + 60 = 108."],
    ["Berechne geschickt 25 · 13 · 4", "1300", "25 · 4 = 100 und 100 · 13 = 1300."],
    ["Wie viele zweistellige Zahlen kannst du aus den Ziffern 1, 2 und 3 bilden, wenn keine Ziffer doppelt vorkommt?", "6", "3 Möglichkeiten für den Zehner, dann noch 2 für den Einer: 3 · 2 = 6."],
  ],
  videos: [],
},
ganz: {
  titel: "Ganze Zahlen", bild: "bilder/mathe/ganz.svg", info: "Negative Zahlen, Betrag, Rechnen mit Vorzeichen", zeichen: "−5 + 3",
  merke: [
    "Der Betrag ist der Abstand einer Zahl zur Null: |−5| = 5.",
    "Eine negative Zahl subtrahieren heißt addieren: 3 − (−4) = 3 + 4.",
    "Mal und geteilt: gleiche Vorzeichen ergeben plus, verschiedene ergeben minus.",
  ],
  beispiel: ["Berechne −8 − (−3)", "Umschreiben: −8 + 3", "Ergebnis: −5"],
  aufgaben: [
    ["Berechne −7 + 12", "5", "Von −7 aus 12 Schritte nach rechts: 5."],
    ["Berechne −4 − 9", "-13", "Von −4 aus 9 Schritte nach links: −13."],
    ["Berechne (−6) · (−3)", "18", "Gleiche Vorzeichen, also positiv: 18."],
  ],
  videos: [],
},
geo5: {
  titel: "Geometrische Grundvorstellungen und Grundbegriffe", bild: "bilder/mathe/geo5.svg", info: "Geraden, Winkel, Koordinatensystem, Körper", zeichen: "90°",
  merke: [
    "Strecke: zwei Endpunkte. Halbgerade: ein Anfangspunkt. Gerade: kein Anfang, kein Ende.",
    "Winkel: spitz unter 90°, recht genau 90°, stumpf zwischen 90° und 180°.",
    "Punkte schreibt man P(x|y): zuerst nach rechts, dann nach oben.",
  ],
  beispiel: ["Zeichne den Punkt P(3|2)", "Vom Ursprung 3 Einheiten nach rechts", "Dann 2 Einheiten nach oben"],
  aufgaben: [
    ["Wie heißt ein Winkel mit 120°?", ["spitz", "*stumpf", "recht"], "120° liegt zwischen 90° und 180°, also ist der Winkel stumpf."],
    ["Welche Linie hat einen Anfangspunkt, aber kein Ende?", ["Strecke", "Gerade", "*Halbgerade"], "Die Halbgerade beginnt in einem Punkt und läuft endlos weiter."],
    ["Wie viele Kanten hat ein Würfel?", "12", "4 oben, 4 unten und 4 senkrechte Kanten: 12."],
  ],
  videos: [],
},
groe: {
  titel: "Größen", bild: "bilder/mathe/groe.svg", info: "Einheiten umrechnen, Maßstab, Dreisatz", zeichen: "1 : 100",
  merke: [
    "Eine Größe besteht aus Maßzahl und Einheit, zum Beispiel 5 kg.",
    "Länge: 1 km = 1000 m, 1 m = 10 dm = 100 cm = 1000 mm.",
    "Maßstab 1 : 100 heißt: 1 cm im Plan sind 100 cm in Wirklichkeit.",
  ],
  beispiel: ["3 Eis kosten 4,50 €. Was kosten 5 Eis?", "1 Eis: 4,50 € : 3 = 1,50 €", "5 Eis: 5 · 1,50 € = 7,50 €"],
  aufgaben: [
    ["Wandle um: 3,5 km = ? m", "3500", "3,5 · 1000 = 3500, also 3500 m."],
    ["Karte im Maßstab 1 : 25 000: Wie viele Kilometer sind 4 cm auf der Karte?", "1", "4 cm · 25 000 = 100 000 cm = 1000 m = 1 km."],
    ["3 Hefte kosten 2,40 €. Wie viel Euro kosten 5 Hefte?", "4", "1 Heft kostet 0,80 €, 5 Hefte kosten 4,00 €."],
  ],
  videos: [],
},
umf: {
  titel: "Umfang und Flächeninhalt ebener Figuren", bild: "bilder/mathe/umf.svg", info: "Rechteck, Quadrat und zusammengesetzte Figuren", zeichen: "A = l · b",
  merke: [
    "Rechteck: A = l · b und u = 2 · (l + b)",
    "Quadrat: A = a² und u = 4 · a",
    "Flächeneinheiten rechnen mit 100: 1 m² = 100 dm² = 10 000 cm²",
  ],
  beispiel: ["Rechteck mit l = 9 cm und b = 4 cm", "A = 9 cm · 4 cm = 36 cm²", "u = 2 · (9 cm + 4 cm) = 26 cm"],
  aufgaben: [
    ["Rechteck: 8 cm lang, 5 cm breit. Flächeninhalt in cm²?", "40", "A = 8 · 5 = 40."],
    ["Dasselbe Rechteck: Umfang in cm?", "26", "u = 2 · (8 + 5) = 26."],
    ["Wandle um: 3 m² = ? dm²", "300", "3 · 100 = 300."],
  ],
  videos: [],
},
dat5: {
  titel: "Auswertung von Daten", bild: "bilder/mathe/dat5.svg", info: "Tabellen und Diagramme lesen und prüfen", zeichen: BALKEN,
  merke: [
    "Lies zuerst Überschrift, Achsen und Einheiten.",
    "Balken- und Säulendiagramme vergleichen Mengen.",
    "Beginnt eine Achse nicht bei 0, wirken Unterschiede größer, als sie sind.",
  ],
  beispiel: ["Säule A ist 3 cm hoch, 1 cm steht für 10 Kinder", "3 · 10 = 30", "A steht für 30 Kinder"],
  aufgaben: [
    ["Verkaufte Brezen: Mo 12, Di 8, Mi 15. Wie viele sind es zusammen?", "35", "12 + 8 + 15 = 35."],
    ["1 cm Balken steht für 5 Kinder. Ein Balken ist 4 cm lang. Wie viele Kinder?", "20", "4 · 5 = 20."],
    ["Die Hochachse beginnt bei 90 statt bei 0. Was passiert?", ["*Unterschiede wirken größer", "Unterschiede wirken kleiner", "Es ändert sich nichts"], "Man sieht nur den oberen Teil der Säulen. Dadurch wirken kleine Unterschiede riesig."],
  ],
  videos: [],
},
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
dv8: {
  titel: "Dreiecke und Vierecke", bild: "bilder/mathe/dv8.svg", info: "Konstruktion, Kongruenz, besondere Vierecke", zeichen: "SSS",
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
apa: {
  titel: "Abschlussprüfungen", bild: "bilder/mathe/ap10.svg", info: "Mathematik I", zeichen: "AP",
  merke: [
    "Teil A löst du ohne Taschenrechner. Die zugelassene Formelsammlung darfst du benutzen.",
    "In der Prüfung 2025 waren für Teil A 35 Minuten vorgesehen und für die ganze Prüfung 170 Minuten.",
    "In Teil B darfst du nach der Abgabe von Teil A alle zugelassenen Hilfsmittel benutzen.",
    "Übe mit Uhr und vergleiche erst danach mit der Lösung.",
  ],
  links: [
    ["Prüfung 2026", [["Aufgaben", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2026/2026_mi_ht.pdf"], ["Lösungen", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2026/2026_mi_ht_l.pdf"]]],
    ["Prüfung 2025", [["Aufgaben", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2025/2025_mi_ht.pdf"], ["Lösungen", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2025/2025_mi_ht_l.pdf"]]],
    ["Prüfung 2024", [["Aufgaben", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2024/2024_mi_ht.pdf"], ["Lösungen", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2024/2024_mi_ht_l.pdf"]]],
    ["Mehr zum Üben", [["Alle Jahrgänge", "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/"], ["Beispielaufgaben", "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/informationen/beispielaufgaben/"], ["Formelsammlung", "https://www.isb.bayern.de/schularten/realschule/faecher/mathematik/formelsammlung-realschule/"]]],
  ],
},
apb: {
  titel: "Abschlussprüfungen", bild: "bilder/mathe/ap10.svg", info: "Mathematik II (Zweig II/III)", zeichen: "AP",
  merke: [
    "Teil A löst du ohne Taschenrechner. Die zugelassene Formelsammlung darfst du benutzen.",
    "In der Prüfung 2025 waren für Teil A 35 Minuten vorgesehen und für die ganze Prüfung 170 Minuten.",
    "In Teil B darfst du nach der Abgabe von Teil A alle zugelassenen Hilfsmittel benutzen.",
    "Übe mit Uhr und vergleiche erst danach mit der Lösung.",
  ],
  links: [
    ["Prüfung 2026", [["Aufgaben", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2026/2026_mii_ht.pdf"], ["Lösungen", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2026/2026_mii_ht_l.pdf"]]],
    ["Prüfung 2025", [["Aufgaben", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2025/2025_mii_ht.pdf"], ["Lösungen", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2025/2025_mii_ht_l.pdf"]]],
    ["Prüfung 2024", [["Aufgaben", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2024/2024_mii_ht.pdf"], ["Lösungen", "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/Mathematik/2024/2024_mii_ht_l.pdf"]]],
    ["Mehr zum Üben", [["Alle Jahrgänge", "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/"], ["Beispielaufgaben", "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/informationen/beispielaufgaben/"], ["Formelsammlung", "https://www.isb.bayern.de/schularten/realschule/faecher/mathematik/formelsammlung-realschule/"]]],
  ],
},
};

/* KLASSEN: Lernbereiche in der Reihenfolge des LehrplanPLUS. ["kürzel", "Name"] = in dieser Klasse anderer Name. -i = Zweig I, -ii = Zweig II / III */
const KLASSEN = {
  "5": ["gw5", "nat", "ganz", "geo5", "groe", "umf", "dat5"],
  "6": ["gw6", "rat", "achs", "fla6", "raum6", "ter6", "pro6"],
  "7-i": ["gw7", "pot7", "ver7", "dre7", "rau7", "ort7", "ter7", "pro7", "dat7"],
  "7-ii": ["gw7", "pot7", "ver7", "ort7", "ter7", "pro7", "dat7"],
  "8-i": ["gw8", "vie8", "dre8", "rau8", "ter8", "bru8", ["fun8", "Funktionen"], "dat8"],
  "8-ii": ["gw8", "dv8", "rau7", ["ter8", "Terme und Gleichungen"], "bru8", ["fun8", "Funktionen"], "dat8"],
  "9-i": ["gw9", "ree9", "str9", "rec9", "kre9", "rau9", "lgs9", "qua9", "dat9"],
  "9-ii": ["gw9", "fun8", "dat9", "lgs9", "ree9", "kre9", "rec9", "str9"],
  "10-i": ["gw10", "tri10", "abb10", "pot10", "exp10", "dat10", "apa"],
  "10-ii": ["gw10", "tri10", "qua9", "rau9", "dat10", ["exp10", "Exponentialfunktionen, Logarithmen"], "apb"],
};

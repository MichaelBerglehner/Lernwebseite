/* Mathematik, Klasse 5: Grundwissen · Natürliche Zahlen · Ganze Zahlen · Geometrische Grundvorstellungen und Grundbegriffe · Größen · Umfang und Flächeninhalt ebener Figuren · Auswertung von Daten

   merke      Hefteintrag, jede Zeile ein Punkt
   beispiel   [Aufgabe, Schritt, Schritt, ...]
   aufgaben   [Frage, Antwort, Lösungsweg]. Mehr dazu in der README.md im Ordner inhalte. */
Object.assign(THEMEN, {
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
});

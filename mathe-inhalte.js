/* Inhalte für Mathematik. Diese Datei kannst du direkt auf GitHub bearbeiten.

   THEMEN: kürzel: { titel, info, merke:[...], beispiel:[Aufgabe, Schritt, Schritt ...], aufgaben:[[Frage, Antwort, Lösungsweg], ...], videos:[[Titel, Link], ...] }
   Antwort als Text   = Eingabefeld. Mehrere richtige Antworten mit ~ trennen, zum Beispiel "1/2~0,5".
   Antwort als Liste  = Auswahl. Vor der richtigen Antwort steht ein *.
   Themen ohne "merke" werden als "kommt bald" angezeigt. */
const THEMEN = {
nat: {
  titel: "Natürliche Zahlen", info: "Stellenwerte, Grundrechenarten, Rechengesetze",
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
  titel: "Ganze Zahlen", info: "Negative Zahlen, Betrag, Rechnen mit Vorzeichen",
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
  titel: "Geometrische Grundbegriffe", info: "Geraden, Winkel, Koordinatensystem, Körper",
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
  titel: "Größen", info: "Einheiten umrechnen, Maßstab, Dreisatz",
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
  titel: "Umfang und Flächeninhalt", info: "Rechteck, Quadrat und zusammengesetzte Figuren",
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
  titel: "Auswertung von Daten", info: "Tabellen und Diagramme lesen und prüfen",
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
rat: { titel: "Rationale Zahlen", info: "Brüche, Dezimalzahlen, Prozent" },
achs: { titel: "Achsenspiegelung und Symmetrie", info: "Spiegeln, Mittelsenkrechte, Symmetrieachsen" },
fla6: { titel: "Flächeninhalt ebener Figuren", info: "Dreieck, Parallelogramm, Trapez, Oberfläche" },
raum6: { titel: "Rauminhalt", info: "Volumen von Quader und Würfel, Raumeinheiten" },
ter6: { titel: "Terme und Gleichungen", info: "Variablen, Termwerte, einfache Gleichungen" },
pro6: { titel: "Direkte Proportionalität", info: "Zuordnungen, Dreisatz, Prozent" },
pot7: { titel: "Potenzen", info: "Negative Exponenten, Potenzgesetze, Zehnerpotenzen" },
ver7: { titel: "Parallelverschiebung", info: "Vektoren, Winkel an Parallelen, Winkelsummen" },
dre7: { titel: "Dreiecke", info: "Konstruktion und Kongruenzsätze" },
rau7: { titel: "Raumgeometrie: Schrägbilder", info: "Lagebeziehungen, Prisma und Pyramide zeichnen" },
ort7: { titel: "Ortslinien und Ortsbereiche", info: "Kreis, Mittelsenkrechte, Thaleskreis" },
ter7: { titel: "Terme, Gleichungen, Ungleichungen", info: "Vereinfachen und äquivalent umformen" },
pro7: { titel: "Proportionalitäten", info: "Prozent, Zinsen, indirekte Proportionalität" },
dat7: { titel: "Auswertung von Daten", info: "Mittelwert, Zentralwert, Spannweite" },
vie8: { titel: "Vierecke", info: "Eigenschaften von Trapez, Raute, Drachenviereck" },
dre8: { titel: "Drehung", info: "Drehzentrum, Drehwinkel, Punktspiegelung" },
rau8: { titel: "Raumgeometrie: Rotationskörper", info: "Axialschnitte, Symmetrie, Koordinaten im Raum" },
ter8: { titel: "Terme und binomische Formeln", info: "Ausmultiplizieren, faktorisieren, Extremwerte" },
bru8: { titel: "Bruchterme und Bruchgleichungen", info: "Definitionsmenge und Verhältnisgleichungen" },
fun8: { titel: "Lineare Funktionen", info: "Geraden, Steigung, Funktionsgleichung" },
dat8: { titel: "Daten und Zufall", info: "Zufallsexperimente und Häufigkeiten" },
dv8: { titel: "Dreiecke und Vierecke", info: "Konstruktion, Kongruenz, besondere Vierecke" },
ree9: { titel: "Reelle Zahlen", info: "Quadratwurzeln und Wurzelterme" },
str9: { titel: "Zentrische Streckung", info: "Streckungsfaktor und Strahlensätze" },
rec9: { titel: "Rechtwinklige Dreiecke", info: "Pythagoras, Sinus, Kosinus, Tangens" },
kre9: { titel: "Kreis", info: "Umfang, Fläche, Sektor" },
rau9: { titel: "Raumgeometrie: Körper berechnen", info: "Volumen und Oberfläche von Prisma bis Kugel" },
lgs9: { titel: "Systeme linearer Gleichungen", info: "Gleichsetzen, einsetzen, addieren" },
qua9: { titel: "Quadratische Funktionen und Gleichungen", info: "Parabeln, Scheitelpunkt, Lösungsformel" },
dat9: { titel: "Daten und Zufall", info: "Laplace, Ereignis und Gegenereignis" },
tri10: { titel: "Trigonometrie", info: "Einheitskreis, Sinussatz, Kosinussatz" },
abb10: { titel: "Abbildungen", info: "Verschieben, spiegeln, strecken, drehen" },
pot10: { titel: "Potenzen und Potenzfunktionen", info: "Rationale Exponenten und Wurzeln" },
exp10: { titel: "Exponentialfunktionen und Logarithmen", info: "Wachstum, Zerfall, Logarithmus" },
dat10: { titel: "Daten und Zufall", info: "Mehrstufige Experimente, Pfadregeln" },
};

/* KLASSEN: welche Themen in welcher Klasse stehen. -i = Zweig I, -ii = Zweig II / III */
const KLASSEN = {
  "5": ["nat", "ganz", "geo5", "groe", "umf", "dat5"],
  "6": ["rat", "achs", "fla6", "raum6", "ter6", "pro6"],
  "7-i": ["pot7", "ver7", "dre7", "rau7", "ort7", "ter7", "pro7", "dat7"],
  "7-ii": ["pot7", "ver7", "ort7", "ter7", "pro7", "dat7"],
  "8-i": ["vie8", "dre8", "rau8", "ter8", "bru8", ["fun8", "Funktionen"], "dat8"],
  "8-ii": ["dv8", "rau7", "ter8", "bru8", ["fun8", "Funktionen"], "dat8"],
  "9-i": ["ree9", "str9", "rec9", "kre9", "rau9", "lgs9", "qua9", "dat9"],
  "9-ii": ["ree9", "str9", "rec9", "kre9", "fun8", "lgs9", "dat9"],
  "10-i": ["tri10", "abb10", "pot10", "exp10", "dat10"],
  "10-ii": ["tri10", "rau9", "exp10", "qua9", "dat10"],
};

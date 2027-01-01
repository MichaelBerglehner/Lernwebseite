{
const R1 = [
  { wenn: ["Lampe blinkt rot", "bellt leise"], dann: "Akku ist schwach" },
  { wenn: ["war in der Isar", "Pfote quietscht"], dann: "Wasser im Gelenk" },
  { wenn: ["Wasser im Gelenk"], dann: "Gelenk rostet bald" },
  { wenn: ["Gelenk rostet bald"], dann: "Behandlung: trocknen und ölen" },
  { wenn: ["Akku ist schwach"], dann: "Behandlung: drei Stunden laden" },
];
const P1 = [
  { name: "Blechbert", fakten: ["bellt leise", "Lampe blinkt rot"], soll: "Behandlung: drei Stunden laden" },
  { name: "Schraubine", fakten: ["war in der Isar", "Pfote quietscht"], soll: "Behandlung: trocknen und ölen" },
  { name: "Lötlinde", fakten: ["Pfote quietscht", "ist verliebt"], soll: "" },
];
THEMEN.i273.kapitel = [
  { titel: "Probe", bild: "bilder/informatik/i273.svg", info: "Probe", start: "x", schritte: [
    { art: "ki", titel: "Gegen den Zufall", min: 5, programm: "schach", text: "<p>Deine Katzen ziehen nach oben, die Hunde nach unten. Du fängst an.</p>", daten: { gegner: "zufall" },
      ziele: [{ t: "Gewinne zweimal.", wenn: w => w.siege >= 2, tipp: "Zieh eine Katze ein Feld nach vorn oder schlag schräg." }, { t: "Wer fängt an?", frage: ["*Du", "Kilian"] }] },
    { art: "ki", titel: "Gegen den Professor", min: 5, programm: "schach", text: "<p>Jetzt spielt der Professor.</p>", daten: { gegner: "professor", blick: true, tiefeWahl: true, tiefe: 2 },
      ziele: [{ t: "Besiege ihn.", wenn: w => w.siege >= 1 }] },
    { art: "ki", titel: "Leckerli", min: 5, programm: "schach", text: "<p>Kilian greift in den Napf.</p>", daten: { gegner: "naepfe", erziehen: "hand" },
      ziele: [{ t: "Erziehe ihn dreimal.", wenn: w => w.erzogen >= 3 }, { t: "Kilian gewinnt zweimal nacheinander.", wenn: w => w.folge >= 2 }] },
    { art: "ki", titel: "Nachttraining", min: 5, programm: "schach", text: "<p>Kilian trainiert nachts.</p>", daten: { gegner: "naepfe", training: true, regelWahl: true },
      ziele: [{ t: "Lass ihn 200 Partien spielen.", wenn: w => w.trainiert >= 200 }] },
    { art: "ki", titel: "Frei", min: 5, programm: "schach", daten: { gegner: "naepfe", training: true, wahl: true, groesse: [4, 4] }, frei: true },
  ] },
  { titel: "Garten", bild: "bilder/informatik/i273.svg", info: "Probe", start: "x", schritte: [
    { art: "ki", titel: "Hol das Stöckchen!", min: 5, programm: "garten", text: "<p>Kilian soll das Stöckchen holen.</p>", daten: {}, ziele: [{ t: "Lass ihn 40 Ausflüge machen.", wenn: w => w.ausfluege >= 40 }, { t: "Er kennt den kürzesten Weg.", wenn: w => w.proben.some(p => p.ziel == "S" && p.schritte == 8) }] },
    { art: "ki", titel: "Neugier", min: 5, programm: "garten", text: "<p>Neugier.</p>", daten: { karte: ["P.....", "K.....", "#T###.", "S.....", "...P.."], regler: ["neugier"] }, ziele: [{ t: "x", wenn: w => false }] },
    { art: "ki", titel: "Falsche Belohnung", min: 5, programm: "garten", text: "<p>Wurst.</p>", daten: { karte: ["K..#..","..W...",".#..#.","....#.","P.#..S"], lohn: { W: 3 }, lohnWahl: ["S", "W", "P"], kurve: false }, ziele: [{ t: "x", wenn: w => false }] },
    { art: "ki", titel: "Frei", min: 5, programm: "garten", daten: { regler: ["neugier", "lernrate", "weitblick"], bauen: true, lohnWahl: ["S", "W"] }, frei: true },
  ] },
  { titel: "Regeln", bild: "bilder/informatik/i273.svg", info: "Probe", start: "x", schritte: [
    { art: "ki", titel: "Sprechstunde", min: 5, programm: "regeln", text: "<p>Dr. Ferenz behandelt Roboterhunde.</p>", daten: { modus: "zeigen", regeln: R1, patienten: P1, beobachten: ["Lampe blinkt rot", "bellt leise", "war in der Isar", "Pfote quietscht"] }, ziele: [{ t: "x", wenn: w => w.behandelt.length >= 2 }] },
    { art: "ki", titel: "Von Hand", min: 5, programm: "regeln", text: "<p>Jetzt du.</p>", daten: { modus: "hand", regeln: R1, patienten: P1 }, ziele: [{ t: "x", wenn: w => w.behandelt.length >= 2 }] },
    { art: "ki", titel: "Bauen", min: 5, programm: "regeln", text: "<p>Bau.</p>", daten: { modus: "bauen", regeln: R1.slice(0, 3), patienten: P1, bausteine: { wenn: ["Lampe blinkt rot", "bellt leise", "war in der Isar", "Pfote quietscht"], dann: R1.map(r => r.dann) } }, ziele: [{ t: "x", wenn: w => w.richtig >= 3 }] },
    { art: "ki", titel: "Frei", min: 5, programm: "regeln", daten: { modus: "bauen", frei: true, ziel: "", regeln: [{ wenn: ["mag Musik"], dann: "passt zur Schulband" }] }, frei: true },
  ] },
  { titel: "Baum", bild: "bilder/informatik/i273.svg", info: "Probe", start: "x", schritte: [
    { art: "ki", titel: "Von Hand", min: 5, programm: "baum", text: "<p>Wer klaut die Wurst?</p>", daten: { modus: "hand", testen: true }, ziele: [{ t: "x", wenn: w => !w.falsch }, { t: "y", wenn: w => w.test?.richtig == 6 }] },
    { art: "ki", titel: "Fehler zählen", min: 5, programm: "baum", text: "<p>x</p>", daten: { modus: "zaehlen" }, ziele: [{ t: "x", wenn: w => !w.falsch }] },
    { art: "ki", titel: "Automatisch", min: 5, programm: "baum", text: "<p>x</p>", daten: { modus: "automat", satz: "muenchen", training: 200, pruefung: 100, tiefe: 3, tiefeWahl: true, kurve: true }, ziele: [{ t: "x", wenn: w => w.probiert.length >= 6 }] },
    { art: "ki", titel: "Vier Felder", min: 5, programm: "baum", text: "<p>x</p>", daten: { modus: "automat", satz: "muenchen", training: 200, pruefung: 100, tiefe: 10, mengeWahl: true, tiefeWahl: true, matrix: true }, ziele: [{ t: "x", wenn: w => w.mengen.length >= 3 }] },
    { art: "ki", titel: "Hundestaffel", min: 5, programm: "baum", text: "<p>x</p>", daten: { modus: "automat", satz: "staffel", training: 300, pruefung: 100, tiefe: 3, jury: true, merkmalWahl: true }, ziele: [{ t: "x", wenn: w => w.versuche.length >= 3 }] },
    { art: "ki", titel: "Eigene", min: 5, programm: "baum", daten: { modus: "automat", satz: "muenchen", training: 200, pruefung: 100, tiefe: 3, tiefeWahl: true, eigene: true }, frei: true },
  ] },
  { titel: "Auge", bild: "bilder/informatik/i273.svg", info: "Probe", start: "x", schritte: [
    { art: "ki", titel: "Kritzelkiste", min: 5, programm: "auge", text: "<p>Male.</p>", daten: { klassen: ["Knochen", "Ball"], quellen: ["malen"] }, ziele: [{ t: "x", wenn: w => w.trainiert }, { t: "y", wenn: w => w.erkannt.length >= 2 }] },
    { art: "ki", titel: "Rassen", min: 5, programm: "auge", text: "<p>x</p>", daten: { klassen: ["Dackel", "Pudel", "Mops"], quellen: ["album"], alben: { "Lea": [["dackel", "wiese", 3], ["dackel", "zimmer", 3], ["pudel", "wiese", 3], ["pudel", "zimmer", 3], ["mops", "wiese", 3], ["mops", "zimmer", 3]] }, tests: { "Neue Bilder": [["dackel", "wiese", 4], ["pudel", "zimmer", 4], ["mops", "wiese", 4]] }, alle: true }, ziele: [{ t: "x", wenn: w => w.laeufe.length }] },
    { art: "ki", titel: "Kamera", min: 5, programm: "auge", text: "<p>x</p>", daten: { klassen: ["Stift", "Schere"], namen: true, mehr: true, quellen: ["kamera", "malen", "datei"] }, ziele: [{ t: "x", wenn: w => w.laeufe.length }] },
    { art: "ki", titel: "Schnee", min: 5, programm: "auge", text: "<p>x</p>", daten: { klassen: ["Husky", "Wolf"], quellen: ["album"], alben: { "Album vom Förster": [["husky", "wiese", 6], ["wolf", "schnee", 6]], "Neues Album": [["husky", "schnee", 5], ["wolf", "wiese", 5]] }, tests: { "Wie im Album": [["husky", "wiese", 4], ["wolf", "schnee", 4]], "Andere Orte": [["husky", "schnee", 4], ["wolf", "wiese", 4]] }, alle: true, waerme: true }, ziele: [{ t: "x", wenn: w => w.waerme }] },
  ] },
  { titel: "Rudel", bild: "bilder/informatik/i273.svg", info: "Probe", start: "x", schritte: [
    { art: "ki", titel: "Von Hand", min: 5, programm: "rudel", text: "<p>Zieh.</p>", daten: { modus: "hand", satz: "wiese", k: 3 }, ziele: [{ t: "x", wenn: w => w.beste < 40 }] },
    { art: "ki", titel: "Algorithmus", min: 5, programm: "rudel", text: "<p>x</p>", daten: { satz: "salon", k: 4, kWahl: true, namen: [["Sparfüchse", 1.8, 2], ["Stammgäste", 8, 2.6], ["Luxushunde", 2.2, 7.8], ["Filmstars", 7.6, 8]] }, ziele: [{ t: "x", wenn: w => w.passend == 4 }] },
    { art: "ki", titel: "Farben", min: 5, programm: "rudel", text: "<p>x</p>", daten: { modus: "farben", k: 4, bild: "bilder/informatik/i231-4.svg" }, ziele: [{ t: "x", wenn: w => w.probiert[8] }] },
    { art: "ki", titel: "Neuron", min: 5, programm: "neuron", text: "<p>x</p>", daten: { aufgaben: [
      { name: "Und", text: "Ron bellt nur, wenn es klingelt und Nacht ist.", eingaenge: ["Es klingelt", "Es ist Nacht"], soll: [0, 0, 0, 1] },
      { name: "Drei", text: "Ron bellt, wenn es klingelt oder raschelt, aber nicht, wenn er den Geruch kennt.", eingaenge: ["Es klingelt", "Es raschelt", "Geruch bekannt"], kurz: ["klingelt", "raschelt", "bekannt"], soll: [0, 0, 1, 0, 1, 0, 1, 0] },
      { name: "Helfer", text: "Entweder klingelt es oder es raschelt, aber nicht beides.", eingaenge: ["Es klingelt", "Es raschelt"], helfer: [{ name: "Oda", w: [1, 1], s: 1 }, { name: "Undine", w: [1, 1], s: 2 }], soll: [0, 1, 1, 0] },
    ] }, ziele: [{ t: "x", wenn: w => w.geloest.length == 3 }] },
    { art: "ki", titel: "Netz", min: 5, programm: "neuron", text: "<p>x</p>", daten: { modus: "netz", netz: [4], umbau: true }, ziele: [{ t: "x", wenn: w => w.geschafft.insel }] },
  ] },
  { titel: "Sprache", bild: "bilder/informatik/i273.svg", info: "Probe", start: "x", schritte: [
    { art: "ki", titel: "Gepetta", min: 5, programm: "sprache", text: "<p>x</p>", daten: { regler: ["kreativ", "gedaechtnis"], lesen: true, eigener: true }, ziele: [{ t: "x", wenn: w => w.saetze.length > 3 }] },
    { art: "ki", titel: "Faktencheck", min: 5, programm: "sprache", text: "<p>x</p>", daten: { text: "fakten", anfaenge: ["Der Olympiaturm", "Der Eiffelturm", "Die Isar", "Die Donau", "Goethe"], gedaechtnis: 2, regler: ["gedaechtnis"], pruefen: true }, ziele: [{ t: "x", wenn: w => w.geprueft > 3 }] },
    { art: "ki", titel: "Madame Chat", min: 5, programm: "sprache", text: "<p>x</p>", daten: { modus: "chat", bauen: true, regeln: [{ wenn: "hallo, guten tag, servus", dann: "Bonjour! Schön, dass du da bist." }, { wenn: "ich heiße *", dann: "Enchantée, *! Was für ein schöner Name." }, { wenn: "offen, öffnungszeiten, geöffnet", dann: "Die Hundeschule ist von 8 bis 16 Uhr offen." }], proben: [{ frage: "Servus!", soll: "Bonjour" }, { frage: "Was kostet der Kurs?", soll: "Euro" }] }, ziele: [{ t: "x", wenn: w => w.bestanden == 2 }] },
  ] },
];
}

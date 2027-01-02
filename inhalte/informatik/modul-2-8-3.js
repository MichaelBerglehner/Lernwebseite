/* Probe */
THEMEN.i283.kapitel = [
  { titel: "Probe", bild: "bilder/informatik/i283.svg", info: "Probe", start: "Probe.", schritte: [
    { art: "dreh", programm: "pannen", titel: "Pannendreh", min: 9, text: "<p>Dreht.</p>", ziele: [{ t: "Alle Pannen", wenn: w => w.richtig > 9 }] },
    { art: "dreh", programm: "richtung", titel: "Mikrofone", min: 9, text: "<p>Dreht.</p>", ziele: [{ t: "Ein Take", wenn: w => w.beste.niere > 20 }] },
  ] },
];

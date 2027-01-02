/* Probe */
THEMEN.i283.kapitel = [
  { titel: "Probe", bild: "bilder/informatik/i283.svg", info: "Probe", start: "Probe.", schritte: [
    { art: "filmmappe", titel: "Idee", min: 9, text: "<p>Füllt das Blatt zusammen aus.</p>", blatt: "idee", daten: { anfang: true } },
    { art: "filmmappe", titel: "Drehbuch", min: 9, text: "<p>Was sieht man, was sagt jemand, was hört man?</p>", blatt: "buch" },
    { art: "filmmappe", titel: "Storyboard", min: 9, text: "<p>Strichmännchen genügen.</p>", blatt: "board" },
    { art: "filmmappe", titel: "Drehplan", min: 9, text: "<p>Strichmännchen genügen.</p>", blatt: "plan" },
    { art: "filmmappe", titel: "Rechte", min: 9, blatt: "recht", daten: { nur: "personen" } },
    { art: "filmmappe", titel: "Abspann", min: 9, blatt: "recht", daten: { nur: "material" } },
    { art: "filmmappe", titel: "Test", min: 9, blatt: "test" },
    { art: "filmmappe", titel: "Rückblick", min: 9, blatt: "ende" },
    { art: "filmmappe", titel: "Überblick", min: 9, blatt: "blick" },
    { art: "dreh", programm: "klappe", titel: "Filmklappe", min: 9, text: "<p>Dreht.</p>", ziele: [{ t: "Ein Take", wenn: w => w.takes > 0 }] },
  ] },
];

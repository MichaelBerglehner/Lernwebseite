/* Probe */
THEMEN.i283.kapitel = [
  { titel: "Probe", bild: "bilder/informatik/i283.svg", info: "Probe", start: "Probe.", schritte: [
    { art: "filmmappe", titel: "Idee", min: 9, text: "<p>Füllt das Blatt zusammen aus.</p>", mappe: "idee", daten: { anfang: true } },
    { art: "filmmappe", titel: "Drehbuch", min: 9, text: "<p>Was sieht man, was sagt jemand, was hört man?</p>", mappe: "buch" },
    { art: "filmmappe", titel: "Storyboard", min: 9, text: "<p>Strichmännchen genügen.</p>", mappe: "board" },
    { art: "filmmappe", titel: "Drehplan", min: 9, text: "<p>Strichmännchen genügen.</p>", mappe: "plan" },
    { art: "filmmappe", titel: "Rechte", min: 9, mappe: "recht", daten: { nur: "personen" } },
    { art: "filmmappe", titel: "Abspann", min: 9, mappe: "recht", daten: { nur: "material" } },
    { art: "filmmappe", titel: "Test", min: 9, mappe: "test" },
    { art: "filmmappe", titel: "Rückblick", min: 9, mappe: "ende" },
    { art: "filmmappe", titel: "Überblick", min: 9, mappe: "blick" },
    { art: "dreh", programm: "klappe", titel: "Filmklappe", min: 9, text: "<p>Dreht.</p>", ziele: [{ t: "Ein Take", wenn: w => w.takes > 0 }] },
  ] },
];

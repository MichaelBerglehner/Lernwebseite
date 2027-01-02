/* Probe */
THEMEN.i283.kapitel = [
  { titel: "Probe", bild: "bilder/informatik/i283.svg", info: "Probe", start: "Probe.", schritte: [
    { art: "dreh", titel: "Filmanalyse", min: 9, programm: "schnitt", text: "<p>Klick bei jedem Schnitt.</p>", daten: { modus: "analyse", film: "fertig", protokoll: [["brunnen", "Totale"], ["kugel", "Detail"], ["weint", "Nah"], ["quak", "Halbnah"]] },
      ziele: [{ t: "Finde 9 Schnitte.", wenn: w => w.treffer >= 9 }, { t: "Fülle das Protokoll aus.", wenn: w => w.genug() >= 4 }], loesung: w => w.loeseAnalyse() },
    { art: "dreh", titel: "Ordnen", min: 7, programm: "schnitt", text: "<p>Bring sie in Ordnung.</p>", daten: { start: [["quak", 1.7, 5.7], ["weint", 1.4, 4.4], ["brunnen", 1.7, 7.4], ["kugel", 0.3, 3.6]], werkzeuge: ["ordnen"] },
      ziele: [{ t: "Reihenfolge.", wenn: w => w.reihe().join() == "brunnen,kugel,weint,quak" }], loesung: w => w.setzeFilm({ bild: [["brunnen", 1.7, 7.4], ["kugel", .3, 3.6], ["weint", 1.4, 4.4], ["quak", 1.7, 5.7]] }) },
    { art: "dreh", titel: "Kürzen und teilen", min: 7, programm: "schnitt", text: "<p>Klappe weg.</p>", daten: { start: [["brunnen", 0, 8], ["deal", 0, 10], ["tuer", 0.3, 6]], werkzeuge: ["kuerzen", "teilen", "loeschen", "blende"] },
      ziele: [{ t: "Klappe weg.", wenn: w => w.muell("Klappe") < .1 }, { t: "Gerd weg.", wenn: w => w.muell("Gerd") < .1 }], loesung: w => w.setzeFilm({ bild: KLIPP.FILME.fertig.slice(0, 3) }) },
    { art: "dreh", titel: "Freier Tisch", min: 7, programm: "schnitt", text: "<p>Alles.</p>", daten: { material: ["brunnen", "kugel", "weint", "quak", "deal", "flucht", "tuer", "teller", "wurf"], start: [["brunnen", 1.7, 7.4], ["kugel", .3, 3.6], ["tuer", .3, 5.8, "weich"]], werkzeuge: ["ordnen", "kuerzen", "teilen", "loeschen", "blende", "text", "musik", "ton", "filter", "overlay", "datei", "export"] },
      ziele: [], },
  ] },
];

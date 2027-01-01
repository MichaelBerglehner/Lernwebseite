/* Beispiele für die Seite datenwerkstatt.html: [Name in der Auswahlliste, Satz beim Öffnen, Datenbank, nur diese Tabellen]
   Die Datenbank ist ein Name aus DATENBANKEN (daten-2-3-1.js) oder steht hier in der kurzen Schreibweise, siehe js/daten/kern.js.
   Die Liste der Tabellen darf fehlen. Beim Fall Gustl fehlt GAESTE, denn darin steht die Lösung.
   Ein Beispiel dazu: eine Zeile in die Liste schreiben. */
const BEISPIELE_231 = [
  [
    "Der Fall Gustl",
    "120 Tiere, 102 Hinweise und 160 Fahrten aus dem Modul „Kein Hahn kräht“.",
    "fall",
    ["TIERE", "HINWEISE", "FAHRTEN"],
  ],
  [
    "Pausenverkauf",
    "Zwei Tabellen, die zusammengehören: In VERKAUF steht nur die Nummer des Artikels. Mit JOIN findest du den Namen dazu.",
    {
      name: "Pausenverkauf",
      tabellen: [
        {
          name: "ARTIKEL",
          felder: ["Nr AutoWert schluessel", "Name Text 30 pflicht", "Preis Währung pflicht", "Vegetarisch Ja/Nein"],
          zeilen: [
            [1, "Butterbreze", 1.3, true],
            [2, "Käsesemmel", 1.8, true],
            [3, "Salamisemmel", 1.9, false],
            [4, "Apfel", 0.5, true],
            [5, "Nussschnecke", 1.6, true],
            [6, "Wienerl im Teig", 2.2, false],
            [7, "Kakao", 1.2, true],
          ],
        },
        {
          name: "VERKAUF",
          felder: ["Nr AutoWert schluessel", "Tag Datum", "Artikel Ganze Zahl pflicht", "Anzahl Ganze Zahl"],
          zeilen: [
            [1, "2026-09-21", 1, 64],
            [2, "2026-09-21", 2, 31],
            [3, "2026-09-21", 3, 28],
            [4, "2026-09-21", 4, 12],
            [5, "2026-09-21", 7, 40],
            [6, "2026-09-22", 1, 58],
            [7, "2026-09-22", 2, 35],
            [8, "2026-09-22", 5, 22],
            [9, "2026-09-22", 6, 30],
            [10, "2026-09-22", 7, 37],
            [11, "2026-09-23", 1, 71],
            [12, "2026-09-23", 3, 25],
            [13, "2026-09-23", 4, 19],
            [14, "2026-09-23", 5, 27],
            [15, "2026-09-24", 1, 60],
            [16, "2026-09-24", 2, 29],
            [17, "2026-09-24", 6, 33],
            [18, "2026-09-24", 7, 44],
            [19, "2026-09-25", 1, 49],
            [20, "2026-09-25", 4, 21],
            [21, "2026-09-25", 5, 18],
          ],
        },
      ],
      abfragen: [
        {
          name: "Einnahmen",
          sql: "SELECT Name, SUM(Anzahl) AS Stueck, SUM(Anzahl * Preis) AS Euro\nFROM VERKAUF\nJOIN ARTIKEL ON VERKAUF.Artikel = ARTIKEL.Nr\nGROUP BY Name\nORDER BY Euro DESC",
        },
      ],
    },
  ],
  [
    "Planeten",
    "Acht Planeten. Durchmesser in km, Abstand zur Sonne in Millionen km, Umlauf um die Sonne in Erdentagen (gerundet).",
    {
      name: "Planeten",
      tabellen: [
        {
          name: "PLANETEN",
          felder: ["Nr AutoWert schluessel", "Name Text 20 pflicht", "Durchmesser Ganze Zahl", "Abstand Kommazahl", "Umlauf Ganze Zahl", "Gestein Ja/Nein"],
          zeilen: [
            [1, "Merkur", 4879, 57.9, 88, true],
            [2, "Venus", 12104, 108.2, 225, true],
            [3, "Erde", 12756, 149.6, 365, true],
            [4, "Mars", 6792, 228, 687, true],
            [5, "Jupiter", 142984, 778.5, 4331, false],
            [6, "Saturn", 120536, 1432, 10747, false],
            [7, "Uranus", 51118, 2867, 30589, false],
            [8, "Neptun", 49528, 4515, 59800, false],
          ],
        },
      ],
    },
  ],
];

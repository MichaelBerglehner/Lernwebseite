/* Prüft die Datenwerkstatt ohne Browser: node tests/daten.js
   SQL mit allen Fehlermeldungen, der Vergleich mit der Musterlösung, Baukasten, Berichte, Serienbriefe, CSV und Excel-Dateien,
   das Einlesen fremder Dateien und die Daten zum Modul. Die Oberfläche prüft modul-2-3-1.py */
const fs = require("fs"),
  vm = require("vm"),
  path = require("path");
const ORT = path.join(__dirname, "..");
const K = vm.createContext({
  console,
  module: undefined,
  TextDecoder,
  TextEncoder,
  Intl,
  document: { querySelector: () => null },
});
const lade = f => vm.runInContext(fs.readFileSync(path.join(ORT, f), "utf8"), K, { filename: f });
["kern", "sql", "bau", "ausgabe"].forEach(f => lade(`js/daten/${f}.js`));
vm.runInContext("DATEN.TEILE = {}", K);
["bericht", "brief", "einlesen"].forEach(f => lade(`js/daten/${f}.js`));
["daten-2-3-1", "beispiele-2-3-1"].forEach(f => lade(`inhalte/informatik/${f}.js`));
const D = vm.runInContext("DATEN", K);
const DB = vm.runInContext("DATENBANKEN", K);
const BEISPIELE = vm.runInContext("BEISPIELE_231", K);
let gut = 0,
  fehler = 0;
// Die Reihenfolge der Eigenschaften in einem Objekt ist egal
const ordne = (_, v) =>
  v && typeof v == "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v;
const ist = (was, a, b) => {
  const x = JSON.stringify(a, ordne),
    y = JSON.stringify(b, ordne);
  if (x === y) gut++;
  else {
    fehler++;
    console.log(`FEHLER ${was}\n   ist:  ${x?.slice(0, 600)}\n   soll: ${y?.slice(0, 600)}`);
  }
};
// Der Satz einer Fehlermeldung, sonst das Ergebnis von f
const satz = f => {
  try {
    return f();
  } catch (e) {
    if (!e.satz) throw e;
    return "✗ " + e.satz;
  }
};

// ---------- SQL ----------
// Nacheinander auf derselben Datenbank. Ergebnis: Spalten :: Zeilen ! Hinweis, oder ✗ Fehlermeldung [angestrichene Stelle]
const KLEIN = {
  tabellen: [
    {
      name: "HINWEISE",
      felder: [
        "Nr AutoWert schluessel",
        "Tag Datum pflicht",
        "Zeit Uhrzeit",
        "Ort Text 30",
        "Zeuge Text 30",
        "Sicher Ganze Zahl",
        "Echt Ja/Nein",
        "Preis Währung",
      ],
      zeilen: [
        [1, "2026-06-15", "05:10", "Marienplatz", "Else Elster", 4, true, 2.5],
        [2, "2026-06-15", "06:20", "Viktualienmarkt", "Max Maulwurf", 2, false, null],
        [3, "2026-06-14", "23:55", "Marienplatz", "Mia Maus", 5, true, 10],
        [4, "2026-06-16", "12:00", "Glockensteg", "Bert Biber", null, false, 3.2],
      ],
    },
    {
      name: "ORTE",
      felder: ["Name Text schluessel", "PLZ Text 5"],
      zeilen: [
        ["Marienplatz", "80331"],
        ["Viktualienmarkt", "80331"],
        ["Hirschgarten", "80639"],
      ],
    },
  ],
};
{
  const b = new D.Bank(KLEIN);
  const frage = q => {
    try {
      const r = D.sql(b, q);
      const e =
        r.art == "auswahl"
          ? r.spalten.map(s => s.name).join("|") + " :: " + r.zeilen.map(z => z.join(",")).join(" / ")
          : r.satz;
      return e + (r.hinweise.length ? " ! " + r.hinweise.join(" ") : "");
    } catch (f) {
      if (!f.satz) throw f;
      return `✗ ${f.satz} [${q.slice(f.a, f.e)}]`;
    }
  };
  for (const [q, soll] of [
    [
      "SELECT * FROM HINWEISE",
      "Nr|Tag|Zeit|Ort|Zeuge|Sicher|Echt|Preis :: 1,2026-06-15,05:10,Marienplatz,Else Elster,4,true,2.5 / 2,2026-06-15,06:20,Viktualienmarkt,Max Maulwurf,2,false, / 3,2026-06-14,23:55,Marienplatz,Mia Maus,5,true,10 / 4,2026-06-16,12:00,Glockensteg,Bert Biber,,false,3.2",
    ],
    [
      "select zeit, ort from hinweise where ort = 'marienplatz'",
      "Zeit|Ort :: 05:10,Marienplatz / 23:55,Marienplatz",
    ],
    ["SELECT Zeit Ort FROM HINWEISE", "✗ Zwischen „Zeit“ und „Ort“ fehlt ein Komma. [Ort]"],
    ["SELECT Ort FORM HINWEISE", "✗ FORM ist Ulla. Hier brauchst du <code>FROM</code>. [FORM]"],
    ["SELECT Ort FRM HINWEISE", "✗ „FRM“ kenne ich nicht. Meintest du <code>FROM</code>? [FRM]"],
    ["SELECT Ort HINWEISE", "✗ Vor „HINWEISE“ fehlt <code>FROM</code>. [HINWEISE]"],
    ["SELECT Ort, FROM HINWEISE", "✗ Vor <code>FROM</code> steht ein Komma zu viel. [,]"],
    ["SELECT FROM HINWEISE", "✗ Nach <code>SELECT</code> fehlt, was du sehen willst. [FROM]"],
    ["SELCT Ort FROM HINWEISE", "✗ „SELCT“ kenne ich nicht. Meintest du <code>SELECT</code>? [SELCT]"],
    ["SELECT Ort FROM", "✗ Nach <code>FROM</code> fehlt der Name der Tabelle. [M]"],
    [
      "SELECT Ort FROM HINWEIS",
      "✗ Die Tabelle „HINWEIS“ gibt es nicht. Meintest du <code>HINWEISE</code>? [HINWEIS]",
    ],
    [
      "SELECT Ordt FROM HINWEISE",
      "✗ Die Spalte „Ordt“ gibt es in HINWEISE nicht. Meintest du <code>Ort</code>? [Ordt]",
    ],
    [
      "SELECT * FROM HINWEISE WHERE Ort = Marienplatz",
      "✗ „Marienplatz“ ist keine Spalte. Ein Text steht in Hochkommas: <code>'Marienplatz'</code> [Marienplatz]",
    ],
    [
      "SELECT * FROM HINWEISE WHERE Ort = 'Marienplatz",
      "✗ Das Hochkomma vor „Marienplatz“ wird nie geschlossen. [']",
    ],
    [
      "SELECT * FROM HINWEISE WHERE Ort = “Marienplatz”",
      "Nr|Tag|Zeit|Ort|Zeuge|Sicher|Echt|Preis :: 1,2026-06-15,05:10,Marienplatz,Else Elster,4,true,2.5 / 3,2026-06-14,23:55,Marienplatz,Mia Maus,5,true,10",
    ],
    [
      "SELECT * FROM HINWEISE WHERE Sicher >= '4'",
      "✗ „Sicher“ ist eine Zahl. Zahlen stehen ohne Hochkommas: <code>4</code> ['4']",
    ],
    [
      "SELECT * FROM HINWEISE WHERE Sicher => 4",
      "✗ Das Gleichheitszeichen steht hinten: <code>&gt;=</code> [=>]",
    ],
    ["SELECT * FROM HINWEISE WHERE Sicher == 4", "✗ In SQL genügt ein einziges <code>=</code>. [==]"],
    [
      "SELECT Zeit FROM HINWEISE WHERE Zeit < 6:00",
      "✗ Uhrzeiten stehen in Hochkommas: <code>'06:00'</code> [6:00]",
    ],
    ["SELECT Zeit FROM HINWEISE WHERE Zeit < '6:00'", "Zeit :: 05:10"],
    [
      "SELECT Tag FROM HINWEISE WHERE Tag > 2026-06-14",
      "✗ Ein Datum steht in Hochkommas: <code>'2026-06-14'</code> [2026-06-14]",
    ],
    ["SELECT Tag FROM HINWEISE WHERE Tag > '14.6.2026'", "Tag :: 2026-06-15 / 2026-06-15 / 2026-06-16"],
    [
      "SELECT Tag FROM HINWEISE WHERE Tag > 'gestern'",
      "✗ „Tag“ ist ein Datum, „gestern“ aber nicht. ['gestern']",
    ],
    [
      "SELECT Nr FROM HINWEISE WHERE Ort = 'Marienplatz' OR 'Glockensteg'",
      "✗ Nach <code>OR</code> fehlt der ganze Vergleich. ['Glockensteg']",
    ],
    ["SELECT Nr FROM HINWEISE WHERE Ort = 'Marienplatz' AND Sicher > 4", "Nr :: 3"],
    ["SELECT Nr FROM HINWEISE WHERE Ort LIKE '%glocke%'", "Nr :: 4"],
    [
      "SELECT Nr FROM HINWEISE WHERE Ort LIKE 'M*'",
      "Nr :: 1 / 3 ! In SQL heißen die Platzhalter <code>%</code> und <code>_</code>. Nur Access nimmt <code>*</code> und <code>?</code>.",
    ],
    [
      "SELECT Nr FROM HINWEISE WHERE Ort = 'M%'",
      "Nr ::  ! Mit <code>=</code> wird <code>%</code> ganz wörtlich genommen. Platzhalter wirken nur mit <code>LIKE</code>. „M%“ kommt in „Ort“ nicht vor.",
    ],
    [
      "SELECT Nr FROM HINWEISE WHERE Ort LIKE 'Marienplatz'",
      "Nr :: 1 / 3 ! Im Muster steht kein Platzhalter. So findet <code>LIKE</code> nur genau diesen Text.",
    ],
    ["SELECT Nr FROM HINWEISE WHERE Sicher IS NULL", "Nr :: 4"],
    [
      "SELECT Nr FROM HINWEISE WHERE Sicher = NULL",
      "✗ Mit <code>NULL</code> kann man nicht vergleichen. [=]",
    ],
    ["SELECT Nr FROM HINWEISE WHERE Echt", "Nr :: 1 / 3"],
    ["SELECT Nr FROM HINWEISE WHERE Echt = JA", "Nr :: 1 / 3"],
    ["SELECT Nr FROM HINWEISE WHERE NOT Echt", "Nr :: 2 / 4"],
    [
      "SELECT Nr FROM HINWEISE WHERE Preis > 2,5",
      "✗ Kommazahlen schreibt man in SQL mit Punkt: <code>2.5</code> [2,5]",
    ],
    ["SELECT Nr, Preis FROM HINWEISE WHERE Preis > 2.5 ORDER BY Preis DESC", "Nr|Preis :: 3,10 / 4,3.2"],
    [
      "SELECT Nr FROM HINWEISE ORDER BY Zeit WHERE Nr > 1",
      "✗ <code>WHERE</code> steht zu weit hinten. [WHERE]",
    ],
    [
      "SELECT Nr FROM HINWEISE WERE Nr > 1",
      "✗ „WERE“ kenne ich nicht. Meintest du <code>WHERE</code>? [WERE]",
    ],
    [
      "SELECT Nr FROM HINWEISE WHERE Nr > 1 UND Nr < 4",
      "✗ In SQL heißt „und“ auf Englisch <code>AND</code>. [UND]",
    ],
    ["SELECT Nr FROM HINWEISE WHERE Nr > 1 < 4", "✗ Immer nur ein Vergleich auf einmal. [<]"],
    ["SELECT Nr FROM HINWEISE WHERE Nr > 1 AND < 4", "✗ Vor <code>&lt;</code> fehlt die Spalte. [<]"],
    [
      "SELECT Nr FROM HINWEISE WHERE Nr > 1 Nr < 4",
      "✗ Zwischen zwei Bedingungen fehlt <code>AND</code> oder <code>OR</code>. [Nr]",
    ],
    [
      "SELECT Ort, COUNT(*) FROM HINWEISE",
      "✗ Hier fasst die Datenbank viele Zeilen zu einer zusammen. Welchen Wert von „Ort“ soll sie zeigen? [Ort]",
    ],
    [
      "SELECT Ort, COUNT(*) AS Anzahl FROM HINWEISE GROUP BY Ort ORDER BY Anzahl DESC",
      "Ort|Anzahl :: Marienplatz,2 / Viktualienmarkt,1 / Glockensteg,1",
    ],
    [
      "SELECT COUNT(*), AVG(Sicher), MAX(Zeit) FROM HINWEISE",
      "COUNT(*)|AVG(Sicher)|MAX(Zeit) :: 4,3.666666667,23:55",
    ],
    ["SELECT Ort FROM HINWEISE WHERE COUNT(*) > 1", "✗ <code>COUNT</code> geht hier nicht. [COUNT]"],
    ["SELECT Ort FROM HINWEISE GROUP BY Ort HAVING COUNT(*) > 1", "Ort :: Marienplatz"],
    ["SELECT DISTINCT Ort FROM HINWEISE", "Ort :: Marienplatz / Viktualienmarkt / Glockensteg"],
    [
      "SELECT Zeuge, PLZ FROM HINWEISE, ORTE WHERE HINWEISE.Ort = ORTE.Name",
      "Zeuge|PLZ :: Else Elster,80331 / Max Maulwurf,80331 / Mia Maus,80331",
    ],
    [
      "SELECT Zeuge, PLZ FROM HINWEISE JOIN ORTE ON Ort = Name",
      "Zeuge|PLZ :: Else Elster,80331 / Max Maulwurf,80331 / Mia Maus,80331",
    ],
    ["SELECT Name FROM ORTE WHERE Name NOT IN (SELECT Ort FROM HINWEISE)", "Name :: Hirschgarten"],
    [
      "SELECT UPPER(Zeuge) AS Wer, YEAR(Tag) FROM HINWEISE LIMIT 2",
      "Wer|YEAR(Tag) :: ELSE ELSTER,2026 / MAX MAULWURF,2026",
    ],
    [
      "INSERT INTO ORTE VALUES ('Isartor', 80538)",
      "✗ „PLZ“ ist ein Text-Feld. Der Wert braucht Hochkommas: <code>'80538'</code> [80538]",
    ],
    ["INSERT INTO ORTE VALUES ('Isartor', '80538')", "1 Datensatz eingefügt."],
    [
      "INSERT INTO ORTE (Name) VALUES ('Isartor')",
      "✗ Den Schlüssel Isartor gibt es schon. Jeder Schlüssel darf nur einmal vorkommen. ['Isartor']",
    ],
    ["INSERT INTO ORTE (Name, PLZ) VALUES ('Lehel')", "✗ Du nennst 2 Spalten, gibst aber einen Wert an. [(]"],
    ["INSERT INTO HINWEISE (Tag, Ort) VALUES ('2026-06-17', 'Tal')", "1 Datensatz eingefügt."],
    [
      "INSERT INTO HINWEISE (Tag, Ort) VALUES ('31.6.2026', 'Tal')",
      "✗ Den 31.6.2026 gibt es im Kalender nicht. ['31.6.2026']",
    ],
    [
      "INSERT INTO HINWEISE (Ort) VALUES ('Tal')",
      "✗ „Tag“ ist ein Pflichtfeld und darf nicht leer sein. [(]",
    ],
    [
      "UPDATE HINWEISE SET Ort = 'Hier' AND Zeit = '05:00'",
      "✗ Mehrere Änderungen trennt ein Komma, nicht <code>AND</code>. [AND]",
    ],
    [
      "UPDATE HINWEISE SET Sicher = 1",
      "5 Datensätze geändert. ! Ohne <code>WHERE</code> gilt der Befehl für <b>alle</b> 5 Datensätze. War das Absicht?",
    ],
    ["UPDATE HINWEISE SET Sicher = Sicher + 1, Zeuge = 'Anonym' WHERE Nr = 2", "1 Datensatz geändert."],
    ["DELETE FROM HINWEISE WHERE Nr = 99", "Kein Datensatz passt zur Bedingung. Nichts gelöscht."],
    ["DELETE HINWEISE WHERE Nr = 1", "✗ Nach <code>DELETE</code> kommt <code>FROM</code>. [HINWEISE]"],
    ["DELETE FROM ORTE WHERE PLZ = '80639'", "1 Datensatz gelöscht."],
    [
      "CREATE TABLE SPUREN (Nr INTEGER PRIMARY KEY, Fund VARCHAR(30) NOT NULL, Gramm DECIMAL(5,2), Tag DATE)",
      "Die Tabelle SPUREN ist angelegt.",
    ],
    [
      "CREATE TABLE SPUREN2 (Nr INTEGER PRIMARY KEY Fund VARCHAR(30))",
      "✗ Vor „Fund“ fehlt ein Komma. [Fund]",
    ],
    [
      "CREATE TABLE X (Nr ZAHL)",
      "✗ Den Datentyp „ZAHL“ kenne ich nicht. Meintest du <code>INTEGER</code>? [ZAHL]",
    ],
    ["ALTER TABLE SPUREN ADD Wichtig BOOLEAN BEFORE Tag", "Das Feld „Wichtig“ ist dazugekommen."],
    ["ALTER TABLE SPUREN ALTER COLUMN Fund RENAME TO Gegenstand", "„Fund“ heißt jetzt „Gegenstand“."],
    ["ALTER TABLE SPUREN DROP Gramm", "Das Feld „Gramm“ ist weg."],
    ["SELECT * FROM SPUREN", "Nr|Gegenstand|Wichtig|Tag :: "],
    ["DROP TABLE SPUREN", "Die Tabelle SPUREN ist gelöscht."],
    ["HALLO", "✗ „HALLO“ ist kein Befehl in SQL. [HALLO]"],
    ["", "✗ Hier steht noch nichts. Eine Frage fängt mit <code>SELECT</code> an. []"],
    ["SELECT 1+2*3", "1+2*3 :: 7"],
    ["SELECT Nr FROM HINWEISE WHERE Nr BETWEEN 2 AND 3", "Nr :: 2 / 3"],
    ["SELECT Nr FROM HINWEISE WHERE Nr IN (1, 4", "✗ Hier fehlt die schließende Klammer. [4]"],
    [
      "SELECT * FROM HINWEISE;;",
      "Nr|Tag|Zeit|Ort|Zeuge|Sicher|Echt|Preis :: 1,2026-06-15,05:10,Marienplatz,Else Elster,1,true,2.5 / 2,2026-06-15,06:20,Viktualienmarkt,Anonym,2,false, / 3,2026-06-14,23:55,Marienplatz,Mia Maus,1,true,10 / 4,2026-06-16,12:00,Glockensteg,Bert Biber,1,false,3.2 / 5,2026-06-17,,Tal,,1,,",
    ],
    [
      "SELECT Nr FROM HINWEISE WHERE (Nr = 1 OR Nr = 2 AND Echt = FALSE",
      "✗ Diese Klammer wird nie geschlossen. [(]",
    ],
    [
      "SELECT Nr FROM HINWEISE ODER BY Nr",
      "✗ „ODER“ kenne ich nicht. Meintest du <code>ORDER</code>? [ODER]",
    ],
    ["SELECT Nr FROM HINWEISE ORDER Nr", "✗ Nach <code>ORDER</code> kommt <code>BY</code>. [Nr]"],
    [
      "SELECT Nr FROM HINWEISE ORDER BY Nr absteigend",
      "✗ „absteigend“ kenne ich nicht. Meintest du <code>DESC</code>? [absteigend]",
    ],
  ])
    ist(q, frage(q), soll);
}

// ---------- Vergleich mit der Musterlösung ----------
{
  const orte = [
    "Marienplatz",
    "Viktualienmarkt",
    "Glockensteg",
    "Hirschgarten",
    "Glockenbachviertel",
    "Isartor",
  ];
  const zwei = n => String(n).padStart(2, "0");
  const Z = Array.from({ length: 40 }, (_, k) => {
    const i = k + 1;
    return [
      i,
      `2026-06-${10 + (i % 9)}`,
      `${zwei((i * 7) % 24)}:${zwei((i * 13) % 60)}`,
      orte[i % 6],
      ["Else", "Max", "Mia", "Bert"][i % 4],
      1 + (i % 5),
      i % 3 == 0,
    ];
  });
  const b = new D.Bank({
    tabellen: [
      {
        name: "HINWEISE",
        felder: [
          "Nr AutoWert schluessel",
          "Tag Datum pflicht",
          "Zeit Uhrzeit",
          "Ort Text 30",
          "Zeuge Text 30",
          "Sicher Ganze Zahl",
          "Echt Ja/Nein",
        ],
        zeilen: Z,
      },
    ],
  });
  const H = "FROM HINWEISE ";
  for (const [soll, versuch, ok] of [
    ["SELECT Zeit, Ort " + H, "SELECT Ort, Zeit " + H, true],
    ["SELECT Zeit, Ort " + H, "SELECT * " + H, false],
    ["SELECT * " + H + "WHERE Sicher >= 4", "SELECT * " + H + "WHERE Sicher > 3", true],
    ["SELECT * " + H + "WHERE Sicher >= 4", "SELECT * " + H + "WHERE Sicher > 4", false],
    ["SELECT * " + H + "WHERE Zeit < '06:00'", "SELECT * " + H + "WHERE Zeit <= '05:59'", true],
    ["SELECT * " + H + "WHERE Zeit < '06:00'", "SELECT * " + H + "WHERE Zeit <= '06:00'", false],
    ["SELECT * " + H + "WHERE Ort LIKE '%glocke%'", "SELECT * " + H + "WHERE Ort LIKE 'glocke%'", false],
    ["SELECT * " + H + "WHERE Ort LIKE 'glocke%'", "SELECT * " + H + "WHERE Ort LIKE 'glocken%'", false],
    ["SELECT * " + H + "WHERE Ort LIKE 'glocke%'", "SELECT * " + H + "WHERE Ort LIKE 'Gl%'", false],
    ["SELECT * " + H + "WHERE Ort LIKE 'glocke%'", "SELECT * " + H + "WHERE Ort LIKE 'GLOCKE%'", true],
    [
      "SELECT * " + H + "WHERE Ort = 'Isartor' AND Sicher >= 3",
      "SELECT * " + H + "WHERE Sicher >= 3 AND Ort = 'Isartor'",
      true,
    ],
    [
      "SELECT * " + H + "WHERE Ort = 'Isartor' AND Sicher >= 3",
      "SELECT * " + H + "WHERE Ort = 'Isartor' OR Sicher >= 3",
      false,
    ],
    [
      "SELECT * " + H + "WHERE (Ort = 'Isartor' OR Ort = 'Hirschgarten') AND Sicher >= 3",
      "SELECT * " + H + "WHERE Ort = 'Isartor' OR Ort = 'Hirschgarten' AND Sicher >= 3",
      false,
    ],
    [
      "SELECT * " + H + "WHERE (Ort = 'Isartor' OR Ort = 'Hirschgarten') AND Sicher >= 3",
      "SELECT * " + H + "WHERE Ort IN ('Isartor', 'Hirschgarten') AND Sicher > 2",
      true,
    ],
    ["SELECT * " + H + "ORDER BY Ort", "SELECT * " + H + "ORDER BY Ort, Zeit", true],
    ["SELECT * " + H + "ORDER BY Ort", "SELECT * " + H + "ORDER BY Zeit", false],
    ["SELECT * " + H + "ORDER BY Ort, Zeit DESC", "SELECT * " + H + "ORDER BY Ort", false],
    ["SELECT Zeuge " + H + "WHERE Nr = 3", "SELECT Zeuge " + H + "WHERE Nr IN (3)", true],
    [
      "SELECT Zeuge, Ort " + H + "WHERE Ort = 'Isartor' AND Echt = TRUE",
      "SELECT Zeuge, Ort " + H + "WHERE Nr IN (11, 5)",
      false,
    ],
    [
      "SELECT Ort, COUNT(*) AS Anzahl " + H + "GROUP BY Ort",
      "SELECT Ort, COUNT(Nr) " + H + "GROUP BY Ort",
      true,
    ],
    ["SELECT COUNT(*) " + H + "WHERE Echt = TRUE", "SELECT COUNT(*) AS n " + H + "WHERE Echt", true],
    [
      "SELECT * " + H + "WHERE Tag BETWEEN '2026-06-12' AND '2026-06-14'",
      "SELECT * " + H + "WHERE Tag >= '12.6.2026' AND Tag <= '14.6.2026'",
      true,
    ],
    [
      "SELECT * " + H + "WHERE Tag BETWEEN '2026-06-12' AND '2026-06-14'",
      "SELECT * " + H + "WHERE Tag > '12.6.2026' AND Tag < '14.6.2026'",
      false,
    ],
    ["SELECT DISTINCT Ort " + H, "SELECT Ort " + H + "GROUP BY Ort", true],
  ]) {
    const r = D.gleich(b, soll, versuch);
    ist(`gleich: ${versuch}`, r.ok, ok);
    if (!ok) ist(`Erklärung: ${versuch}`, /[.!?]$|: .+$/.test(r.satz), true);
  }

  // Baukasten hin und zurück
  for (const q of [
    "SELECT *\nFROM HINWEISE",
    "SELECT Zeit, Ort\nFROM HINWEISE\nWHERE Ort = 'Isartor'\n  AND Sicher >= 4\n   OR Zeit < '06:00'\nORDER BY Zeit DESC, Ort",
    "SELECT DISTINCT Ort\nFROM HINWEISE\nWHERE Ort LIKE 'G%'\n  AND Ort LIKE '%steg'\n  AND Ort LIKE '%o%'\n  AND Ort LIKE 'G_o%'\n  AND Echt = TRUE\n  AND Tag BETWEEN '2026-06-12' AND '2026-06-14'\n  AND Zeuge IS NOT NULL",
  ])
    ist("Baukasten: " + q, D.nachSQL(D.ausSQL(q, b), b), q);
  for (const q of [
    "SELECT COUNT(*) FROM HINWEISE",
    "SELECT * FROM HINWEISE WHERE (Nr=1 OR Nr=2) AND Echt",
    "SELECT Ort AS O FROM HINWEISE",
  ])
    ist("passt nicht in den Baukasten: " + q, D.ausSQL(q, b), null);
}

// ---------- CSV und Excel ----------
{
  const b = new D.Bank({
    tabellen: [
      {
        name: "FAHRTEN",
        felder: [
          "Nr AutoWert schluessel",
          "Tag Datum",
          "Zeit Uhrzeit",
          "Nach Text",
          "Preis Währung",
          "Rad Ja/Nein",
          "Masse Kommazahl",
          "PLZ Text",
        ],
        zeilen: [
          [1, "2026-06-15", "05:10", 'Feldafing "S6"; See', 7.5, true, 1.25, "01067"],
          [2, "2026-06-16", "17:05", "Tal <Mitte> & Co", 1234.5, false, null, "80331"],
          [3, null, null, "Ä ö ß", null, null, 3, null],
        ],
      },
    ],
  });
  const E = D.sql(b, "SELECT * FROM FAHRTEN");
  const text = D.csv(E.spalten, E.zeilen);
  ist("CSV", text.split("\r\n")[1], '1;15.06.2026;05:10;"Feldafing ""S6""; See";7,5;Ja;1,25;01067');
  // Wieder einlesen: Die Datentypen werden erraten, nur die Währung ist jetzt eine Kommazahl
  const t = D.liesCsv(text, "Meine Fahrten.csv", ["X"]);
  ist("CSV Name", t.name, "MEINE_FAHRTEN");
  ist(
    "CSV Typen",
    t.felder.map(f => f.typ + (f.schluessel ? "!" : "")),
    ["AutoWert!", "Datum", "Uhrzeit", "Text", "Kommazahl", "Ja/Nein", "Kommazahl", "Text"],
  );
  ist("CSV Zeilen", t.zeilen, E.zeilen);
  const z = Buffer.from(D.xlsx("Fahrten", E.spalten, E.zeilen));
  ist("Excel-Datei ist ein ZIP", z.subarray(0, 4).toString("latin1"), "PK\x03\x04");
  for (const teil of ["[Content_Types].xml", "xl/workbook.xml", "xl/worksheets/sheet1.xml", "xl/styles.xml"])
    ist("Excel-Datei enthält " + teil, z.includes(teil), true);
  ist("Zeichen in der Excel-Datei", z.includes("Tal &lt;Mitte&gt; &amp; Co"), true);
}
{
  const csv = (t, n = "x.csv", da) => {
    const r = D.liesCsv(t, n, da);
    return [r.name, r.felder.map(f => `${f.name} ${f.typ}${f.schluessel ? "!" : ""}`).join(", "), r.zeilen];
  };
  ist("Komma als Trennzeichen", csv('a,b\n1,"x, y"\n2,z'), [
    "X",
    "a Ganze Zahl, b Text",
    [
      [1, "x, y"],
      [2, "z"],
    ],
  ]);
  ist("Tabulator", csv("Name\tPreis\nEis\t1,50 €\n"), ["X", "Name Text, Preis Währung", [["Eis", 1.5]]]);
  ist("sep= am Anfang", csv("sep=,\r\nNr,Name\r\n1,Else\r\n"), [
    "X",
    "Nr AutoWert!, Name Text",
    [[1, "Else"]],
  ]);
  ist("doppelte Nummern sind kein Schlüssel", csv("Nr;Name\n1;a\n1;b")[1], "Nr Ganze Zahl, Name Text");
  ist(
    "seltsame Spaltennamen",
    csv("Preis in €;2. Name;;Name;name\n1;a;b;c;d")[1],
    "Preis_in Ganze Zahl, F_2_Name Text, Feld3 Text, Name Text, name2 Text",
  );
  ist("Name gibt es schon", csv("a\n1", "tiere.csv", ["TIERE", "TIERE2"])[0], "TIERE3");
  ist("Telefonnummern bleiben Text", csv("Tel\n089123\n0171")[1], "Tel Text");
  ist("zu kurze Zeilen", csv("a;b\n1\n2;x")[2], [
    [1, null],
    [2, "x"],
  ]);
  ist("Anführungszeichen und Zeilenumbruch im Feld", csv('a;b\n1;"x\ny ""z"""')[2], [[1, 'x\ny "z"']]);
  ist(
    "nur eine Kopfzeile",
    satz(() => csv("a;b")).slice(0, 48),
    "✗ In dieser Datei stehen keine Datensätze. Die e",
  );
  ist(
    "viele Zeilen",
    D.liesCsv("a\n" + "1\n".repeat(6000), "x").hinweis,
    "Die Datei hat 6000 Datensätze. Übernommen sind die ersten 5000.",
  );
  ist("Windows-1252", D.textAus(Uint8Array.from([0x4d, 0xfc, 0x6e, 0x80])), "Mün€");
  ist("UTF-8", D.textAus(new TextEncoder().encode("Mün€")), "Mün€");
  ist("UTF-16", D.textAus(Uint8Array.from([0xff, 0xfe, 0x4d, 0, 0xfc, 0])).replace("\ufeff", ""), "Mü");
}

// ---------- Fremde Datenbank ----------
{
  const voll = {
    ...DB.fall,
    abfragen: [{ name: "Goldspur", sql: "SELECT * FROM HINWEISE" }],
    formulare: [
      {
        name: "F",
        tabelle: "HINWEISE",
        titel: "Zeuge",
        text: "",
        teile: [
          { feld: "Ort", text: "Wo?", art: "liste", werte: ["Tal"], hilfe: "", pflicht: true },
          { feld: "Sicher", text: "", art: "regler", werte: [], hilfe: "", pflicht: false, von: 1, bis: 5 },
        ],
      },
    ],
    berichte: [
      {
        quelle: "Goldspur",
        titel: "T",
        spalten: ["Ort"],
        gruppe: "",
        ordnung: [
          { feld: "Tag", ab: true },
          { feld: "Zeit", ab: false },
        ],
        zaehl: true,
        rechne: "",
        rechnefeld: "",
        stand: false,
        fuss: "",
      },
    ],
    briefe: [{ quelle: "TIERE", kopf: "K", text: "Hallo «Vorname»" }],
  };
  const b = new D.Bank(voll).json();
  ist("sauber bleibt alles gleich", D.reinige(JSON.parse(JSON.stringify(b))), b);
  for (const [was, j] of [
    ["nichts", null],
    ["Liste", []],
    ["ohne Tabellen", { a: 1 }],
  ])
    ist(
      "keine Datenbank: " + was,
      satz(() => D.reinige(j)),
      "✗ In dieser Datei steckt keine Datenbank.",
    );
  const boese = D.reinige({
    name: { a: 1 },
    tabellen: [
      null,
      { name: "<img src=x>", felder: [{ name: "a", typ: "Text" }], zeilen: [] },
      {
        name: "GUT",
        felder: [
          { name: "Nr", typ: "AutoWert", schluessel: true },
          { name: "a b", typ: "Text" },
          { name: "c", typ: "__proto__" },
          { name: "d", typ: "Datum", pflicht: "ja" },
        ],
        zeilen: [[1, "weg", { x: 1 }, "2026-02-30"], [null, 2, "ok", "2026-02-28"], "x"],
      },
      { name: "gut", felder: [], zeilen: [] },
      { name: "DOPPELT", felder: [{ name: "Nr", typ: "Ganze Zahl", schluessel: true }], zeilen: [[1], [1]] },
    ],
    formulare: [
      { tabelle: "FEHLT" },
      { tabelle: "GUT", teile: [{ feld: "c", art: "script", werte: "x" }, { feld: "weg" }] },
    ],
    berichte: [{ rechne: "DROP" }],
    briefe: ["x"],
    abfragen: [{ name: "a" }, { name: "a", sql: "SELECT 1" }, { name: "A", sql: "SELECT 2" }],
  });
  ist(
    "nur gültige Tabellen",
    boese.tabellen.map(t => t.name),
    ["GUT", "DOPPELT"],
  );
  ist(
    "nur gültige Felder",
    boese.tabellen[0].felder.map(f => f.name + " " + f.typ),
    ["Nr AutoWert", "c Text", "d Datum"],
  );
  ist("nur gültige Werte", boese.tabellen[0].zeilen, [
    [1, null, null],
    [2, "ok", "2026-02-28"],
  ]);
  ist("kein doppelter Schlüssel", boese.tabellen[1].felder[0].schluessel, undefined);
  ist(
    "Formular",
    [boese.formulare.length, boese.formulare[0].teile.map(t => [t.feld, t.art, t.werte])],
    [1, [["c", "text", []]]],
  );
  ist("Bericht und Brief", [boese.berichte[0].rechne, boese.briefe[0].text], ["", ""]);
  ist("Abfragen", boese.abfragen, [{ name: "a", sql: "SELECT 1" }]);
}

// ---------- Berichte und Serienbriefe ----------
{
  const b = new D.Bank(KLEIN);
  const h = D.berichtBild(
    {
      quelle: "HINWEISE",
      titel: "<b>Alle</b>",
      spalten: ["Zeit", "Zeuge"],
      gruppe: "Ort",
      ordnung: [
        { feld: "Tag", ab: false },
        { feld: "Zeit", ab: true },
      ],
      zaehl: true,
      rechne: "SUM",
      rechnefeld: "Preis",
      fuss: "Ende",
    },
    b,
  );
  ist(
    "Gruppen",
    [...h.matchAll(/<h4>(.*?)<\/h4>/g)].map(m => m[1]),
    ["Glockensteg", "Marienplatz", "Viktualienmarkt"],
  );
  ist("Reihenfolge in der Gruppe", h.indexOf("Mia Maus") < h.indexOf("Else Elster"), true);
  ist(
    "Summen",
    [
      h.includes("Summe Preis: 12,50 €"),
      h.includes("Insgesamt: 4 Datensätze"),
      h.includes("Summe Preis: 15,70 €"),
    ],
    [true, true, true],
  );
  ist("Überschrift ist nur Text", h.includes("&lt;b&gt;Alle&lt;/b&gt;"), true);
  ist(
    "Quelle fehlt",
    satz(() => D.berichtBild({ quelle: "WEG", spalten: [] }, b)).startsWith(
      "✗ Die Tabelle „WEG“ gibt es nicht.",
    ),
    true,
  );
  const E = D.quelle(b, "HINWEISE");
  const brief = (t, n) => D.briefText(t, E, n);
  ist("Feld", brief("Hallo «Zeuge», am «Tag»", 0), "Hallo Else Elster, am 15.06.2026");
  ist(
    "Regel",
    [0, 1].map(n => brief("«Wenn Echt = Ja: Danke! | Sonst: Hm.»", n)),
    ["Danke!", "Hm."],
  );
  ist(
    "Regel mit Zahl",
    [0, 1, 3].map(n => brief("«Wenn Sicher >= 4: gut | Sonst: mäßig»", n)),
    ["gut", "mäßig", "mäßig"],
  );
  ist("leeres Feld", brief("[«Sicher»]", 3), "[]");
  ist(
    "falsches Feld",
    D.briefTeile("«Zeugin»", E.spalten)[0].falsch,
    "Die Spalte „Zeugin“ gibt es nicht. Meintest du „Zeuge“?",
  );
}

// ---------- Daten zum Modul und Beispiele ----------
{
  const b = new D.Bank(DB.fall),
    d = new D.Bank(DB.danach());
  ist(
    "Tabellen",
    b.tabellen.map(t => `${t.name} ${t.zeilen.length}`),
    ["TIERE 120", "HINWEISE 102", "FAHRTEN 160", "GAESTE 24"],
  );
  for (const t of b.tabellen) {
    b.pruefeSchluessel(t, b.schluessel(t));
    t.zeilen.forEach((z, i) => b.pruefeZeile(t, z, i));
  }
  const n = (x, q) => D.sql(x, q).zeilen.length;
  ist(
    "jeder Zeuge steht in TIERE",
    n(b, "SELECT * FROM HINWEISE WHERE Zeuge NOT IN (SELECT Nr FROM TIERE)"),
    0,
  );
  ist(
    "nach Kapitel 11",
    [
      n(d, "SELECT * FROM HINWEISE"),
      n(d, "SELECT * FROM HINWEISE WHERE Sicher = 1"),
      n(d, "SELECT * FROM HINWEISE WHERE Nr = 85 AND Zeit = '04:30'"),
      n(d, "SELECT * FROM HINWEISE WHERE Gesehen LIKE '%goldener Hahn%'"),
    ],
    [99, 0, 1, 1],
  );
  ist(
    "die Datenbank im Speicher bleibt dabei, wie sie war",
    n(new D.Bank(DB.fall), "SELECT * FROM HINWEISE"),
    102,
  );
  for (const [name, text, j] of BEISPIELE) {
    const x = new D.Bank(typeof j == "string" ? DB[j] : j);
    ist(
      "Beispiel " + name,
      [x.tabellen.length > 0, /[.!?]$/.test(text), x.abfragen.every(a => D.sql(x, a.sql).zeilen.length)],
      [true, true, true],
    );
    ist("Beispiel übersteht Speichern und Öffnen: " + name, D.reinige(x.json()), x.json());
  }
}

// ---------- Spickzettel: Jedes Beispiel darauf muss laufen ----------
{
  const text = fs.readFileSync(path.join(ORT, "erzeuger/blaetter-2-3-1.py"), "utf8");
  const j = JSON.parse(JSON.stringify(DB.fall));
  j.tabellen.push({
    name: "SPUREN",
    felder: ["Nr AutoWert schluessel", "Fund Text", "Fundort Text", "Geklaert Ja/Nein"],
    zeilen: [1, 2, 3, 4].map(i => [i, "Ding", "Turm", false]),
  });
  const b = new D.Bank(j);
  const B = [...text.matchAll(/^ {4}"((?:SELECT|INSERT|UPDATE|DELETE) [^"…]+)",$/gm)].map(m => m[1]);
  ist("Spickzettel: sieben ganze Befehle", B.length, 7);
  for (const q of B) {
    const r = D.sql(b, q);
    ist("Spickzettel: " + q, [(r.zeilen?.length ?? r.anzahl) > 0, r.hinweise], [true, []]);
  }
  const wo = text.match(/VERGLEICHE = \[([\s\S]*?)\n\]/)[1];
  for (const [, c] of wo.matchAll(/, "([^"]+)"\),$/gm)) {
    const t = /Gewicht/.test(c) ? "TIERE" : "HINWEISE";
    ist(
      "Spickzettel: " + c,
      satz(() => D.sql(b, `SELECT * FROM ${t} WHERE ${c}`).art),
      "auswahl",
    );
  }
}

console.log(`${gut} gut, ${fehler} Fehler`);
process.exit(fehler ? 1 : 0);

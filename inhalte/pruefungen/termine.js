/* Abschlussprüfungen: Termine, Ablauf und Links (Seite pruefungen.html)

   Jedes Schuljahr:
   Neuer Termin             bei termine ergänzen, als "Jahr-Monat-Tag". Angezeigt wird immer der nächste.
   Neue IT-Prüfung          ganz unten bei echte die Jahreszahl ergänzen
   Neue Mathematikprüfung   Jahrgang in videos.js ergänzen. Die Links zum ISB entstehen dann von selbst.

   So ist ein Eintrag aufgebaut:
   id         Teil hinter dem # in der Adresse
   teile      Abschnitte des Zeitbalkens: [Name, Minuten, Text]
   punkte     das Wichtigste in Kürze. ["2027-02-28", "Text"] zeigt einen Punkt nur bis zu diesem Tag.
   ueben      Satz über den Kacheln zum Üben
   kuerzel    so heißt die Mathematikprüfung in den Dateinamen des ISB (mi oder mii)
   echtText   Satz über den echten Prüfungen
   echte      Links dazu: [Überschrift, [[Name, Adresse], ...]]
   Die Kacheln zum Üben stehen in den Ordnern mathe-1 und mathe-2-3 und in training-it.js.

   Quelle der Termine 2027: Bekanntmachung vom 16. Dezember 2025 (BayMBl. 2026 Nr. 6).
   IT-Prüfung: Informationen des ISB. */

// Adressen beim ISB
const ISB = "https://www.isb.bayern.de/";
const ISB_AP = ISB + "fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/";

/* Bis 2015 und einmal 2016 heißen die Dateien beim ISB anders. Vier Namen je Jahrgang: Haupttermin Aufgaben,
   Haupttermin Lösungen, Nachtermin Aufgaben, Nachtermin Lösungen. 2010 steht alles in einer Datei. */
const ALTE_DATEIEN = {
  m1: {
    2015: [
      "2015/2015_mathe_i_haupttermin_angaben.pdf",
      "2015/2015_mathe_i_haupttermin_loesung.pdf",
      "2015/2015_mathe_i_nachtermin_angaben.pdf",
      "2015/2015_mathe_i_nachtermin_loesung.pdf",
    ],
    2014: [
      "2014/mathematik_i_angabe_ht.pdf",
      "2014/mathematik_i_loesung_ht.pdf",
      "2014/mathematik_i_angabe_nt.pdf",
      "2014/mathematik_i_loesung_nt.pdf",
    ],
    2013: [
      "2013/mathematik_i__haupttermin___angaben.pdf",
      "2013/end_ht_2013_loesung.pdf",
      "2013/mathematik_i__nachtermin___angaben.pdf",
      "2013/end_nt_2013_loesung.pdf",
    ],
    2012: [
      "2012/2012_mathe_i_haupttermin_angaben.pdf",
      "2012/2012_mathe_i_haupttermin_loesungen.pdf",
      "2012/2012_mathe_i_nachtermin_angaben.pdf",
      "2012/2012_mathe_i_nachtermin_loesungen.pdf",
    ],
    2011: [
      "2011/mathe_i_haupttermin_angaben.pdf",
      "2011/mathe_i_haupttermin_loesungsmuster.pdf",
      "2011/mathe_i_nachtermin_angaben.pdf",
      "2011/mathe_i_nachtermin_loesungsmuster.pdf",
    ],
    2010: "2002-2010/2010_MI_HT-NT.pdf",
  },
  m2: {
    2016: [
      "2016/2016_mii_ht.pdf",
      "2016/2016_mii_ht_l_1.pdf",
      "2016/2016_mii_nt.pdf",
      "2016/2016_mii_nt_l.pdf",
    ],
    2015: [
      "2015/2015_mathe_ii_haupttermin_angaben.pdf",
      "2015/2015_mathe_ii_haupttermin_loesungen.pdf",
      "2015/2015_mathe_ii_nachtermin_angaben.pdf",
      "2015/2015_mathe_ii_nachtermin_loesung.pdf",
    ],
    2014: [
      "2014/mathematik_ii_angabe_ht.pdf",
      "2014/mathematik_ii_loesung_ht.pdf",
      "2014/mathematik_ii_angabe_nt.pdf",
      "2014/mathematik_ii_loesung_nt.pdf",
    ],
    2013: [
      "2013/mathematik_ii__haupttermin___angaben.pdf",
      "2013/end_ii_ht_2013_loesung.pdf",
      "2013/mathematik_ii__nachtermin___angaben.pdf",
      "2013/end_nt_II_2013_loesung.pdf",
    ],
    2012: [
      "2012/2012_mathe_ii_haupttermin_angaben.pdf",
      "2012/2012_mathe_ii_haupttermin_loesungen.pdf",
      "2012/2012_mathe_ii_nachtermin_angaben.pdf",
      "2012/2012_mathe_ii_nachtermin_loesungen.pdf",
    ],
    2011: [
      "2011/mathe_ii_haupttermin_angaben.pdf",
      "2011/mathe_ii_haupttermin_loesungsmuster.pdf",
      "2011/mathe_ii_nachtermin_angaben.pdf",
      "2011/mathe_ii_nachtermin_loesungsmuster.pdf",
    ],
    2010: "2002-2010/2010_MII_HT-NT.pdf",
  },
};

// Texte, die für Mathematik I und Mathematik II/III gleich sind
const MATHE_ECHT =
  "Rechne zuerst mit der Uhr und vergleiche dann mit der Lösung. Verstehst du einen Schritt nicht, lass ihn dir im Video erklären. Aufgaben und Lösungen kommen vom ISB, das die Prüfungen in Bayern erstellt.";

const MATHE_PUNKTE = [
  "In Teil A arbeitest du ohne Taschenrechner. Die zugelassene Formelsammlung darfst du benutzen.",
  "Nach 35 Minuten wird Teil A eingesammelt. Erst dann darfst du in Teil B den Taschenrechner benutzen.",
  "Teil B hat zwei kürzere und zwei längere Aufgaben. Du bearbeitest alle, es gibt keine Auswahl.",
  "Schreib jeden Rechenweg auf. Auch für einzelne Schritte gibt es Punkte.",
];

const MATHE_UEBEN =
  "Jede Kachel übt eine Art von Aufgaben, die in der Prüfung immer wieder vorkommt. Du wählst aus zehn Aufgaben: 1 bis 3 sind eher leicht, 4 bis 7 mittel, 8 bis 10 schwer. Eine Aufgabe dauert etwa zehn Minuten.";

const MATHE_MEHR = [
  "Mehr vom ISB",
  [
    ["Alle Jahrgänge", ISB + "schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/"],
    [
      "Beispielaufgaben",
      ISB +
        "schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/informationen/beispielaufgaben/",
    ],
    ["Formelsammlung", ISB + "schularten/realschule/faecher/mathematik/formelsammlung-realschule/"],
  ],
];

const PRUEFUNGEN = [
  // ---------- Mathematik I ----------
  {
    id: "m1",
    titel: "Mathematik I",
    wer: "Für den Zweig I",
    termine: ["2027-06-28"],
    zeit: "8:30 bis 11:50 Uhr",
    dauer: 170,
    teile: [
      ["Teil A", 35, "ohne Taschen\u00ADrechner"],
      ["Teil B", 135, "mit Taschen\u00ADrechner, vier Aufgaben"],
    ],
    punkte: MATHE_PUNKTE,
    ueben: MATHE_UEBEN,
    kuerzel: "mi",
    echtText: MATHE_ECHT,
    echte: [MATHE_MEHR],
  },
  // ---------- Mathematik II/III ----------
  {
    id: "m2",
    titel: "Mathematik II / III",
    wer: "Für die Zweige II, IIIa und IIIb. Auf dem Prüfungsblatt steht „Mathematik II“.",
    termine: ["2027-06-28"],
    zeit: "8:30 bis 11:50 Uhr",
    dauer: 170,
    teile: [
      ["Teil A", 35, "ohne Taschen\u00ADrechner"],
      ["Teil B", 135, "mit Taschen\u00ADrechner, vier Aufgaben"],
    ],
    punkte: MATHE_PUNKTE,
    ueben: MATHE_UEBEN,
    kuerzel: "mii",
    echtText: MATHE_ECHT,
    echte: [MATHE_MEHR],
  },
  // ---------- Informationstechnologie (freiwillig) ----------
  {
    id: "it",
    titel: "Informationstechnologie",
    wer: "Freiwillige Prüfung für alle Zweige, an Schulen, die mitmachen",
    termine: ["2027-02-23", "2028-03-14"],
    zeit: "Beginn zwischen 8:30 und 9:00 Uhr",
    dauer: 140,
    teile: [
      ["Modul 1", 35, "20 Punkte"],
      ["Modul 2", 35, "20 Punkte"],
      ["Modul 3", 35, "20 Punkte"],
      ["Modul 4", 35, "20 Punkte"],
    ],
    punkte: [
      "Du bekommst Aufgaben zu sechs Modulen und bearbeitest davon vier. Such dir die aus, die du im Unterricht hattest und am besten kannst.",
      "Für jedes Modul gibt es höchstens 20 Punkte. In den 140 Minuten sind Auswählen und Speichern schon dabei, plane also gut eine halbe Stunde pro Modul.",
      "Du arbeitest am Computer. Erlaubt sind Taschenrechner und Zeichenplatte, nicht erlaubt sind Internet und künstliche Intelligenz.",
      "Für die Prüfung gibt es ein Zertifikat. Auf Wunsch steht sie auch im Abschlusszeugnis.",
      [
        "2027-02-28",
        "Du bist gerade in der 9. Klasse? Für die Prüfung 2028 meldest du dich bis Februar 2027 an. Frag deine IT-Lehrkraft, ob deine Schule mitmacht.",
      ],
    ],
    ueben:
      "Zu jedem der sechs Module gibt es eine Kachel mit Aufgaben, wie sie in der Prüfung vorkommen. Jede dauert etwa 45 Minuten.",
    echtText:
      "Die Links öffnen die Seiten des ISB, das die Prüfungen in Bayern erstellt. Stell dir eine Uhr und vergleiche erst danach mit den Lösungen. Die Prüfung gibt es dort seit 2023.",
    echte: [
      ...["2026", "2025", "2024", "2023"].map(j => [
        "Prüfung " + j,
        [
          [
            "Prüfung herunterladen (ZIP)",
            `${ISB_AP}Informationstechnologie/${j}_RS-IT-Abschlusspruefung.zip`,
          ],
        ],
      ]),
      [
        "Mehr vom ISB",
        [
          [
            "Alles zur IT-Prüfung",
            ISB + "schularten/realschule/leistungserhebungen/abschlusspruefungen/informationstechnologie/",
          ],
        ],
      ],
    ],
  },
];

/* Inhalte der Seite "Abschlussprüfungen" (pruefungen.html). Für jede Prüfung ein Eintrag:
   id = Teil hinter dem # in der Adresse, termine = Prüfungstage (Jahr-Monat-Tag, der nächste wird angezeigt), teile = Abschnitte des Zeitbalkens [Name, Minuten, Text],
   ueben = Satz über den Kacheln zum Üben, punkte = das Wichtigste in Kürze (als Liste ["Jahr-Monat-Tag", "Text"] wird ein Punkt nur bis zu diesem Tag gezeigt), echte = Links zu den Prüfungen der letzten Jahre beim ISB. Neues Schuljahr: Termin und Links hier ergänzen.
   Termine 2027: Bekanntmachung vom 16. Dezember 2025 (BayMBl. 2026 Nr. 6). IT-Prüfung: Informationen des ISB. */
const ISB="https://www.isb.bayern.de/",ISB_AP=ISB+"fileadmin/user_upload/Realschule/Leistungserhebungen/Abschlusspruefung/";
const matheLinks=(name,j,k)=>[name,[["Aufgaben",`${ISB_AP}Mathematik/${j}/${j}_${k}.pdf`],["Lösungen",`${ISB_AP}Mathematik/${j}/${j}_${k}_l.pdf`]]];
const mathePruefungen=k=>["2026","2025","2024"].flatMap(j=>[matheLinks("Prüfung "+j,j,k+"_ht"),matheLinks("Nachtermin "+j,j,k+"_nt")]);
const MATHE_PUNKTE=[
  "In Teil A arbeitest du ohne Taschenrechner. Die zugelassene Formelsammlung darfst du benutzen.",
  "Nach 35 Minuten wird Teil A eingesammelt. Erst dann darfst du in Teil B den Taschenrechner benutzen.",
  "Teil B hat zwei kürzere und zwei längere Aufgaben. Du bearbeitest alle, es gibt keine Auswahl.",
  "Schreib jeden Rechenweg auf. Auch für einzelne Schritte gibt es Punkte.",
];
const MATHE_UEBEN="Jede Kachel dauert etwa 45 Minuten und übt eine Art von Aufgaben, die in der Prüfung immer wieder vorkommt: zuerst Schritt für Schritt mit Tipps, dann allein.";
const MATHE_MEHR=["Mehr vom ISB",[["Alle Jahrgänge",ISB+"schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/"],["Beispielaufgaben",ISB+"schularten/realschule/leistungserhebungen/abschlusspruefungen/mathematik/informationen/beispielaufgaben/"],["Formelsammlung",ISB+"schularten/realschule/faecher/mathematik/formelsammlung-realschule/"]]];
const PRUEFUNGEN=[
{id:"m1",titel:"Mathematik I",wer:"Für den Zweig I",termine:["2027-06-28"],zeit:"8:30 bis 11:50 Uhr",dauer:170,
  teile:[["Teil A",35,"ohne Taschen\u00ADrechner"],["Teil B",135,"mit Taschen\u00ADrechner, vier Aufgaben"]],punkte:MATHE_PUNKTE,ueben:MATHE_UEBEN,echte:[...mathePruefungen("mi"),MATHE_MEHR]},
{id:"m2",titel:"Mathematik II / III",wer:"Für die Zweige II, IIIa und IIIb. Auf dem Prüfungsblatt steht „Mathematik II“.",termine:["2027-06-28"],zeit:"8:30 bis 11:50 Uhr",dauer:170,
  teile:[["Teil A",35,"ohne Taschen\u00ADrechner"],["Teil B",135,"mit Taschen\u00ADrechner, vier Aufgaben"]],punkte:MATHE_PUNKTE,ueben:MATHE_UEBEN,echte:[...mathePruefungen("mii"),MATHE_MEHR]},
{id:"it",titel:"Informationstechnologie",wer:"Freiwillige Prüfung für alle Zweige, an Schulen, die mitmachen",termine:["2027-02-23","2028-03-14"],zeit:"Beginn zwischen 8:30 und 9:00 Uhr",dauer:140,
  teile:[["Modul 1",35,"20 Punkte"],["Modul 2",35,"20 Punkte"],["Modul 3",35,"20 Punkte"],["Modul 4",35,"20 Punkte"]],
  punkte:[
    "Du bekommst Aufgaben zu sechs Modulen und bearbeitest davon vier. Such dir die aus, die du im Unterricht hattest und am besten kannst.",
    "Für jedes Modul gibt es höchstens 20 Punkte. In den 140 Minuten sind Auswählen und Speichern schon dabei, plane also gut eine halbe Stunde pro Modul.",
    "Du arbeitest am Computer. Erlaubt sind Taschenrechner und Zeichenplatte, nicht erlaubt sind Internet und künstliche Intelligenz.",
    "Für die Prüfung gibt es ein Zertifikat. Auf Wunsch steht sie auch im Abschlusszeugnis.",
    ["2027-02-28","Du bist gerade in der 9. Klasse? Für die Prüfung 2028 meldest du dich bis Februar 2027 an. Frag deine IT-Lehrkraft, ob deine Schule mitmacht."],
  ],
  ueben:"Zu jedem der sechs Module gibt es eine Kachel mit Aufgaben, wie sie in der Prüfung vorkommen. Jede dauert etwa 45 Minuten.",
  echte:[...["2026","2025","2024","2023"].map(j=>["Prüfung "+j,[["Prüfung herunterladen (ZIP)",`${ISB_AP}Informationstechnologie/${j}_RS-IT-Abschlusspruefung.zip`]]]),["Mehr vom ISB",[["Alles zur IT-Prüfung",ISB+"schularten/realschule/leistungserhebungen/abschlusspruefungen/informationstechnologie/"]]]]},
];

/* Mathematik: Welcher Lernbereich kommt in welcher Klasse?

   Reihenfolge wie im LehrplanPLUS. -i ist Zweig I, -ii ist Zweig II und III.
   ["kürzel", "Name"] bedeutet: In dieser Klasse heißt der Lernbereich anders.
   Die Lernbereiche selbst stehen in klasse-5.js bis klasse-10.js. Kommt einer in mehreren Klassen vor, steht er in der Datei der niedrigsten Klasse. */
const KLASSEN = {
  "5": ["gw5", "nat", "ganz", "geo5", "groe", "umf", "dat5"],
  "6": ["gw6", "rat", "achs", "fla6", "raum6", "ter6", "pro6"],
  "7-i": ["gw7", "pot7", "ver7", "dre7", "rau7", "ort7", "ter7", "pro7", "dat7"],
  "7-ii": ["gw7", "pot7", "ver7", "ort7", "ter7", "pro7", "dat7"],
  "8-i": ["gw8", "vie8", "dre8", "rau8", "ter8", "bru8", ["fun8", "Funktionen"], "dat8"],
  "8-ii": ["gw8b", "dv8", "rau7", ["ter8", "Terme und Gleichungen"], "bru8", ["fun8", "Funktionen"], "dat8"],
  "9-i": ["gw9", "ree9", "str9", "rec9", "kre9", "rau9", "lgs9", "qua9", "dat9"],
  "9-ii": ["gw9", "fun8", "dat9", "lgs9", "ree9", "kre9", "rec9", "str9"],
  "10-i": ["gw10", "tri10", "abb10", "pot10", "exp10", "dat10", "apa"],
  "10-ii": ["gw10", "tri10", "qua9", "rau9", "dat10", ["exp10", "Exponentialfunktionen, Logarithmen"], "apb"],
};

// Hier sammeln klasse-5.js bis klasse-10.js alle Lernbereiche
const THEMEN = {};

// Säulen als Zeichen für „Daten“. Sie sind nur zu sehen, wenn das Bild einer Kachel fehlt.
const BALKEN = "<svg viewBox=\"0 0 60 50\" ><path d=\"M4 28h11v20H4zM19 14h11v34H19zM34 22h11v26H34zM49 4h11v44H49z\"/></svg>";

/* Informatik: Welches Modul kommt in welcher Klasse?

   Klasse 6 und 7 gelten für alle, ab Klasse 8 hat jeder Zweig eine eigene Zeile (i, ii, iiia, iiib).
   Die Reihenfolge hier ist die Reihenfolge der Kacheln auf der Webseite.
   i14 ist Modul 1.4, i281 ist Modul 2.8.1. Alle Kürzel mit Titel und Bild stehen in module.js.
   Module, die hier nicht stehen, sind auf der Webseite nicht zu sehen (zurzeit i262, i271 und i272). */
const KLASSEN = {
  "6": ["i11", "i17"],
  "7": ["i12", "i13", "i15", "i18"],
  "8-i": ["i14", "i16", "i19", "i241", "i242", "i285"],
  "8-ii": ["i14", "i16", "i19", "i285"],
  "8-iiia": ["i14", "i16", "i19", "i285"],
  "8-iiib": ["i14", "i16", "i19", "i241", "i242", "i285"],
  "9-i": ["i211", "i221", "i261", "i246", "i284", "i222"],
  "9-ii": ["i211", "i221", "i261", "i251"],
  "9-iiia": ["i211", "i221", "i261", "i251"],
  "9-iiib": ["i211", "i221", "i261", "i251"],
  "10-i": ["i231", "i251", "i273", "i283"],
  "10-ii": ["i231", "i283"],
  "10-iiia": [],
  "10-iiib": ["i281", "i282"],
};

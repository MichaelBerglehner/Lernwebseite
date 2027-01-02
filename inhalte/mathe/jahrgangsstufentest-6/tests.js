/* Jahrgangsstufentest Mathematik 6: Termin, Ablauf und die echten Tests (Seite jahrgangsstufentest-6.html)

   Jedes Jahr im Herbst:
   Neuer Termin   bei termin eintragen, als "Jahr-Monat-Tag". Steht dort nur "Jahr-Monat", zeigt die Seite „Ende“ des
                  Monats an und schreibt dazu, dass der genaue Tag noch fehlt. zuletzt ist der Tag des letzten Tests.
   Neuer Test     bei TESTS oben einen Block einfügen, am einfachsten den letzten kopieren.

   So ist ein Test aufgebaut:
   angabe, loesung   Dateien beim ISB, der Anfang der Adresse steht in ISB_JST
   video             [Nummer bei YouTube, Name des Kanals], ohne Video weglassen. Mehrere Videos: [[…], […]]
   alt               true: Test nach dem alten Lehrplan
   seiten            vier Seiten, jede ist eine Liste mit Aufgaben
   Eine Aufgabe ist [Nummer, Thema, So geht’s, Stelle im Video, welches Video]. Sie bringt immer einen Punkt. Fehlt die
   Stelle, kommt die Aufgabe im Video nicht vor. Die letzte Zahl braucht man nur ab dem zweiten Video.
   Thema             Nummer der Kachel zum Üben (1 bis 9), 0 für Stoff, den man in Klasse 5 nicht mehr lernt. Dann steht
                     statt „So geht’s“ nur sein Name.

   Aufgaben des ISB werden nur verlinkt, nicht abgeschrieben. Die Erklärungen sind selbst geschrieben. */

const ISB_JST =
  "https://www.isb.bayern.de/fileadmin/user_upload/Realschule/Leistungserhebungen/Jahrgangsstufenarbeiten/Mathematik/";

const JST = {
  id: "m6",
  titel: "Jahrgangsstufentest",
  wer: "Für alle, die in die 6. Klasse kommen",
  termin: "2027-09",
  zuletzt: "1. Oktober 2026",
  gesamt: 21,
  bis: 5,
  punkte: [
    "Du hast 45 Minuten für etwa 20 kurze Aufgaben. Zusammen gibt es 21 Punkte.",
    "Es kommt nur dran, was du in der 5. Klasse gelernt hast.",
    "Der Taschenrechner bleibt in der Tasche. Du brauchst Geodreieck, Lineal und einen spitzen Bleistift.",
    "Es gibt nur ganze Punkte, bei fast jeder Aufgabe genau einen. Rechne also jede Aufgabe zu Ende.",
    "Hängst du fest, mach mit der nächsten Aufgabe weiter und komm am Schluss zurück.",
  ],
  // Notenschlüssel aus dem Lösungsmuster: [ab so vielen Punkten, Note]
  schluessel: "Notenschlüssel des ISB von 2024",
  noten: [
    [17, 1],
    [14, 2],
    [11, 3],
    [8, 4],
    [5, 5],
    [0, 6],
  ],
  mehr: [
    [
      "Alle Jahrgänge seit 2001",
      "https://www.isb.bayern.de/schularten/realschule/leistungserhebungen/jahrgangsstufentests/mathematik/",
    ],
  ],
};

// Die Kacheln zum Üben: 1-rechnen.js bis 9-sachaufgaben.js fügen sich hier ein
const JST_UEBEN = [];

const TESTS = {
  // ---------- 2026 ----------
  2026: {
    angabe: "2026/2026_JT_Mathematik_6_Angabe.pdf",
    loesung: "2026/2026_JT_Mathematik_6_Loesung.pdf",
    seiten: [
      [
        ["1a", 1, "Schriftlich malnehmen: 2026 · 20 = 40 520 und 2026 · 3 = 6078, zusammen 46 598."],
        ["1b", 1, "Punkt vor Strich: Zuerst 30 : 5 = 6, dann 90 − 6 = 84."],
        ["2a", 1, "3⁴ heißt 3 · 3 · 3 · 3, also 9 · 9 = 81. Es heißt nicht 3 · 4."],
        ["2b", 3, "Beide Zahlen führen nach links: 14 und 16 sind 30. Das Ergebnis ist −30."],
        ["3", 2, "Ungerade heißt: Am Ende steht die 3 oder die 7. Die 7 brauchst du ganz vorne, also kommt die 3 ans Ende: 7203."],
        ["4", 9, "Mach aus dem Haufen gleich große Häufchen und zähle nur eines davon. Diese Zahl nimmst du mal der Anzahl der Häufchen."],
        ["5", 2, "Rechts neben den Tausendern steht eine 4. Also abrunden: 379 000."],
      ],
      [
        ["6", 4, "Durch 3 teilbar ist eine Zahl, wenn ihre Quersumme durch 3 teilbar ist. Bis jetzt sind es 9 + 3 + 1 + 4 = 17. Mit 0 und 1 in den Lücken werden daraus 18."],
        ["7", 3, "Schau zuerst, wie groß ein Schritt ist: 200. Von −800 sind es dann noch vier Schritte nach rechts bis zur 0."],
        ["8", 3, "Von −170 °C bis 0 °C sind es 170 Grad, dann noch 130 Grad. Zusammen ist der Unterschied 300 Grad."],
        ["9", 5, "Drei Winkel nebeneinander an einer Geraden sind zusammen 180° groß: 180° − 40° − 65° = 75°."],
        ["10", 5, "Zeichne zuerst einen Schenkel. Leg das Geodreieck mit der 0 an den Scheitel und mach bei 38° einen Strich. Der Winkel muss spitz sein."],
        ["11", 5, "Im Rechteck kommst du von C nach D genauso wie von B nach A: 0,5 nach links und 1,5 nach oben. So landest du bei D(4 | 3)."],
      ],
      [
        ["12", 8, "1 : 50 bedeutet: Alles ist 50-mal kleiner. 2 m sind 200 cm, und 200 cm : 50 = 4 cm."],
        ["13", 6, "Ein Quader hat sechs Flächen, immer zwei davon sind gleich. Schau, welche noch fehlt und wo sie sich anklappen lässt."],
        ["14", 8, "Ein Tag hat 24 Stunden mit je 60 Minuten: 24 · 60 = 1440 Minuten."],
        ["15", 9, "Eine Patrone reicht für 2400 m : 8 = 300 m. Für 1500 m brauchst du 1500 : 300 = 5 Patronen."],
      ],
      [
        ["16", 7, "Länge und Breite sind zusammen halb so lang wie der Umfang, also 13 cm. Gesucht sind zwei Zahlen mit der Summe 13 und dem Produkt 36: 9 und 4."],
        ["17", 7, "Ein Quadratmeter ist 100 cm lang und 100 cm breit: 100 · 100 = 10 000 cm²."],
        ["18a", 9, "Zieh ab, was du schon kennst: 400 − 150 = 250. So hoch wird die Säule."],
        ["18b", 9, "Es waren mehr Erwachsene da als Kinder, und jeder Erwachsene zahlt mehr. Beides zusammen bringt das meiste Geld."],
      ],
    ],
  },

  // ---------- 2025 ----------
  2025: {
    angabe: "2025/2025_JT_Mathematik_6_Angabe.pdf",
    loesung: "2025/2025_JT_Mathematik_6_Loesung.pdf",
    video: ["xd80QxMBWpE", "Herr Peter erklärt"],
    seiten: [
      [
        ["1a", 1, "Die Klammer zuerst: 75 − 15 = 60. Dann 4 · 60 = 240.", "0:20"],
        ["1b", 1, "Schriftlich teilen: 37 : 12 = 3 Rest 1, dann 16 : 12 = 1 Rest 4, dann 48 : 12 = 4. Das Ergebnis ist 314.", "1:00"],
        ["2a", 2, "200 000 + 3000 + 70 = 203 070. Wo nichts steht, kommt eine 0 hin.", "1:55"],
        ["2b", 3, "35 · 7 = 245. Verschiedene Vorzeichen ergeben beim Malnehmen Minus: −245.", "2:50"],
        ["3", 2, "Vorne sollen möglichst viele Zweien stehen. Also zuerst 22, dann 220, dann 202 und am Schluss 200.", "3:20"],
        ["4", 1, "Bei mal und geteilt rechnest du von links nach rechts: 400 : 5 = 80, dann 80 · 40 = 3200. Die 5 und die 40 darfst du nicht vertauschen.", "4:05"],
        ["5", 4, "Durch 25 teilbar: Hinten steht 00, 25, 50 oder 75. Durch 3 teilbar: Die Quersumme muss passen. 7 + 8 + 9 = 24, also geht es nur mit 00 und 75.", "5:30"],
      ],
      [
        ["6", 4, "42 ist gerade, also auch durch 2 teilbar. Eine Primzahl hat aber nur zwei Teiler: die 1 und sich selbst.", "7:28"],
        ["7", 3, "Hier steht keine Klammer, also wird nur die 10 quadriert: −10² = −100.", "8:02"],
        ["8", 3, "Von −23 bis −12 sind es elf Schritte nach rechts, also + 11.", "8:38"],
        ["9", 3, "In 20 Minuten wird es viermal um 3 Grad wärmer, das sind 12 Grad: −18 + 12 = −6, also −6 °C.", "9:05"],
        ["10", 5, "Nebenwinkel sind zusammen 180° groß: 180° − 127° = 53°.", "9:38"],
        ["11", 5, "Leg die 0 vom Geodreieck genau an den Scheitel. Der Winkel ist kleiner als 90°, also liest du 75° ab.", "10:23"],
        ["12", 5, "Leg eine der parallelen Linien vom Geodreieck auf g. Dann verschieb es, bis die lange Kante durch P geht.", "10:52"],
      ],
      [
        ["13", 6, "Die Seitenflächen einer Pyramide sind Dreiecke. Sie treffen sich oben in der Spitze.", "12:45"],
        ["14", 8, "Verwandle alles in Kilogramm: 5,4 kg, 5,44 kg, 3000 kg und 28 000 kg. Dann ordnest du.", "13:55"],
        ["15", 9, "Ein Mann ist etwa 1,80 m groß. Schau, wie oft er in die Säule passt: sieben- bis achtmal. Die Säule ist also 12 bis 15 m hoch.", "15:08"],
        ["16", 9, "In einer Sekunde kommt der Schall 3400 m : 10 = 340 m weit. In 12 Sekunden sind es 12 · 340 m = 4080 m.", "17:17"],
      ],
      [
        ["17", 7, "Zerlege die Figur in Rechtecke. Vier kleine Kästchen sind zusammen 1 cm². So kommst du auf 15 cm².", "18:55"],
        ["18", 7, "Alle vier Seiten sind gleich lang: 24 cm : 4 = 6 cm. Der Flächeninhalt ist 6 · 6 = 36 cm².", "20:24"],
        ["19", 9, "Sieben Kinder sind schon eingezeichnet, es fehlen noch 27 − 7 = 20. Verteile sie auf die leeren Säulen und zähle am Schluss nach.", "21:24"],
      ],
    ],
  },

  // ---------- 2024 ----------
  2024: {
    angabe: "2024/2024_JT_Mathe_6_Angabe.pdf",
    loesung: "2024/2024_JT_Mathe_6_Loesung.pdf",
    video: ["YnzaCW709zQ", "Mathe Macht Spass KIS"],
    seiten: [
      [
        ["1a", 1, "Punkt vor Strich: 11 · 7 = 77, dann 9 + 77 = 86.", "0:55"],
        ["1b", 1, "13² = 13 · 13 = 169. Die Quadratzahlen bis 20² solltest du auswendig können.", "1:47"],
        ["2a", 1, "Rechne geschickt: 4 · 250 = 1000, dann 1000 · 17 = 17 000.", "2:29"],
        ["2b", 3, "Verschiedene Vorzeichen, also abziehen: 43 − 26 = 17. Die 43 hat den größeren Betrag, deshalb bleibt das Minus: −17.", "4:05"],
        ["3", 2, "Vorne steht eine 2, also auch hinten. Die beiden Ziffern in der Mitte sind gleich. Die kleinste solche Zahl über 2300 ist 2332.", "5:26"],
        ["4", 2, "Von 298 000 bis 306 000 sind es acht Kästchen, jedes steht also für 1000. Bis 318 000 sind es noch zwölf Kästchen.", "6:28"],
        ["5", 2, "354 697 liegt ganz nah an 354 700. Auf Hunderter gerundet: Daneben steht eine 9, also aufrunden.", "8:25"],
        ["6", 3, "Der Nachfolger steht auf der Zahlengeraden eins weiter rechts: −999 + 1 = −998.", "10:38"],
      ],
      [
        ["7", 3, "Such dir eine Zahl zum Teilen aus, zum Beispiel 3. Weil 70 · 3 = 210 ist, passt −210 : 3 = −70. Genau eine der beiden Zahlen muss negativ sein.", "11:15"],
        ["8", 4, "Die Quersumme muss durch 3 teilbar sein. Bei 1110 ist sie 3, bei 1230 ist sie 6.", "12:05"],
        ["9", 6, "Nebeneinander liegen im Netz: Höhe, 24 cm, Höhe und noch einmal 24 cm. Für zwei Höhen bleiben 60 − 48 = 12 cm, für eine also 6 cm.", "12:42"],
        ["10", 5, "Leg die Mittellinie vom Geodreieck auf AB und verschieb es, bis die lange Kante durch D geht. Dann zeichnen.", "14:55"],
        ["11", 5, "Zeichne einen Radius. Trag am Mittelpunkt M einen Winkel von 100° an und zeichne den zweiten Radius. Der Sektor sieht aus wie ein Stück Torte.", "16:30"],
        ["12", 6, "Nur eine graue Fläche haben die Würfel in der Mitte jeder Seite. Das sind 2 · 2 = 4 auf jeder der sechs Seiten: 6 · 4 = 24.", "17:35"],
      ],
      [
        ["13", 8, "1 dm = 100 mm, also 671 · 100 = 67 100 mm.", "19:10"],
        ["14", 4, "Es soll genau aufgehen. Also muss sich 368 ohne Rest teilen lassen: 368 : 16 = 23.", "19:50"],
        ["15", 9, "Der Einkauf kostet 15,30 €. Mit 20,30 € bekommt man genau 5 € zurück, also einen Schein und keine Münzen.", "22:28"],
        ["16", 9, "In eine Gondel passen 36 : 3 = 12 Personen. In 16 Gondeln sind es 16 · 12 = 192.", "23:40"],
      ],
      [
        ["17", 7, "Zeichne ein Rechteck, das ungefähr genauso groß ist wie das Blatt. Oder zähle die Kästchen: Vier davon sind 1 cm². Es sind etwa 14 cm².", "25:41"],
        ["18", 7, "Der Umfang ist 4 · 4 = 16, und der Flächeninhalt ist auch 4 · 4 = 16. Nur die Einheiten sind verschieden.", "26:54"],
        ["19", 9, "Der halbe Kreis steht für 56. Der ganze Kreis sind doppelt so viele, also 112.", "28:30"],
      ],
    ],
  },

  // ---------- 2023 ----------
  2023: {
    angabe: "2023/2023_JT_Mathe_6_Angabe.pdf",
    loesung: "2023/2023_JT_Mathe_6_Loesung.pdf",
    video: ["oBMFHItALy4", "MatheKunst"],
    seiten: [
      [
        ["1a", 1, "Streich bei beiden Zahlen eine Null: 324 : 12 = 27.", "0:44"],
        ["1b", 1, "10³ = 1000 und 10² = 100, zusammen 1100.", "2:50"],
        ["2a", 3, "Du ziehst mehr ab, als da ist. Rechne 8319 − 2318 = 6001 und setz ein Minus davor: −6001.", "3:31"],
        ["2b", 3, "16 · 5 = 80, und Minus mal Minus ergibt Plus.", "4:38"],
        ["3", 3, "Von −200 bis 100 sind es 15 Teilstriche, jeder steht für 20. Der Pfeil zeigt auf den vierten Strich links von der 0, also auf −80."],
        ["4", 4, "1 + 2 + 7 + 8 = 18. Die Quersumme ist immer gleich, egal wie man die Karten legt. 18 ist durch 3 teilbar, die Zahl also auch."],
        ["5", 2, "Rechts neben den Tausendern steht eine 4, also abrunden: 431 000. Die Ziffern dahinter sind egal."],
      ],
      [
        ["6", 1, "14 · 14 = 196 und 15 · 15 = 225. Also passt noch die 14."],
        ["7", 9, "Stockwerke mal Wohnungen mal Fenster: 25 · 4 = 100 und 100 · 12 = 1200."],
        ["8", 9, "Man muss ein Feld nehmen, das typisch ist. In A1 liegen viel weniger Bohnen als in den anderen Feldern. Die Schätzung wird also zu klein."],
        ["9", 1, "Zuletzt wird malgenommen: Multipliziere die Summe aus 128 und 39 mit der Differenz aus 56 und 8."],
      ],
      [
        ["10", 5, "Der Abstand ist der kürzeste Weg, also senkrecht zu g. Miss mit dem Geodreieck: 2 cm."],
        ["11", 6, "Beide haben eine Spitze. Der Kegel steht aber auf einem Kreis, die Pyramide auf einem Vieleck."],
        ["12", 6, "Ein Quader hat sechs Rechtecke als Flächen. Zeichne die Linien so ein, dass es drei Paare mit gleichen Rechtecken werden."],
        ["13", 5, "135° ist größer als ein rechter Winkel. Achte beim Geodreieck auf die richtige Skala, sonst werden es 45°."],
        ["14", 7, "Beide Längen brauchen dieselbe Einheit: 5 cm = 50 mm. Dann 50 · 60 = 3000 mm²."],
        ["15", 9, "Eine Person zahlt 24 € : 3 = 8 €. Sieben Personen zahlen 7 · 8 € = 56 €."],
      ],
      [
        ["16", 8, "Miss den Bären auf dem Bild: etwa 2,5 cm. In Wirklichkeit sind es 250 cm, also 100-mal so viel. Der Maßstab ist 1 : 100."],
        ["17", 7, "Länge mal Breite muss 12 ergeben, zum Beispiel 4 cm und 3 cm oder 6 cm und 2 cm."],
        ["18", 7, "Beide Rechtecke sind 8 cm lang. Beim größeren bleiben 28 − 16 = 12 cm für die zwei kurzen Seiten, jede ist also 6 cm. Das kleinere ist 2 cm breit: 2 · (8 + 2) = 20 cm."],
        ["19", 9, "Die Hälfte von 180 000 ist 90 000. Vorsicht, die Achse beginnt nicht bei 0! Die Säule ist deshalb viel niedriger als die halbe von A."],
      ],
    ],
  },

  // ---------- 2022 ----------
  2022: {
    angabe: "2022/_A__2022_JT_Mathe_6_Angabe.pdf",
    loesung: "2022/_B__2022_JT_Mathe_6_Loesung.pdf",
    video: [
      ["QxC8duAm3DI", "machmermadde"],
      ["4ZfoZaJMCKE", "machmermadde"],
      ["VUv-Ow0c9f0", "machmermadde"],
    ],
    seiten: [
      [
        ["1a", 1, "88 : 11 = 8, dann 9 : 11 = 0, dann 99 : 11 = 9. Vergiss die 0 in der Mitte nicht: 809.", "0:35"],
        ["1b", 3, "3³ = 27 und −9 · 3 = −27. Zusammen ergibt das 0.", "1:24"],
        ["2a", 1, "Vertausche geschickt: 25 · 4 = 100, dann 100 · 7 = 700.", "1:58"],
        ["2b", 1, "324 · 10 = 3240 und 324 · 8 = 2592, zusammen 5832.", "2:26"],
        ["3", 3, "Mit 35 · 2 + 200 wären es 270. Mit dem Minus vor der 35 sind es −70 + 200 = 130.", "3:35"],
        ["4", 3, "12 · 12 = 144. Für −144 muss genau eine der beiden Zahlen negativ sein, zum Beispiel −12 · 12.", "4:41"],
        ["5", 2, "Die erste Zahl soll möglichst groß sein und die zweite möglichst klein: 985 − 23.", "5:58"],
      ],
      [
        ["6", 9, "Zu jeder der 3 Hosen passen 2 Gürtel und zu jeder Auswahl 4 Shirts: 3 · 2 · 4 = 24.", "0:11", 2],
        ["7", 2, "Bis 7499 wird auf 7000 abgerundet. Ab 7500 rundet man schon auf.", "1:34", 2],
        ["8", 5, "Gegenüberliegende Winkel sind gleich groß, und an einer Geraden sind es zusammen 180°: 180° − 40° − 20° = 120°.", "2:20", 2],
        ["9", 1, "Die Regel wechselt ab: minus 4, dann mal 2. Nach der 40 kommt also 36 und dann 72.", "3:55", 2],
        ["10", 9, "900 km in 60 Minuten sind 15 km in jeder Minute. Für 150 km braucht das Flugzeug 150 : 15 = 10 Minuten.", "5:13", 2],
        ["11", 5, "100° ist ein kleines Stück größer als ein rechter Winkel. Leg die 0 vom Geodreieck an den Scheitel und mach bei 100° einen Strich."],
      ],
      [
        ["12", 5, "Geh von A aus drei Einheiten nach links und eine nach unten. Dort schneiden sich die beiden Achsen.", "0:22", 3],
        ["13", 7, "Zwei Breiten sind 20 m. Für die zwei Längen bleiben 50 − 20 = 30 m, eine Länge ist also 15 m.", "1:33", 3],
        ["14", 9, "Im Text stehen viele Zahlen, du brauchst nur zwei: 17-mal so schwer wie 50 kg, also 17 · 50 = 850 kg.", "3:03", 3],
        ["15", 8, "Zwischen den beiden Orten sind es 5 km. Diese Strecke passt ungefähr zwölfmal nebeneinander in die Insel: 12 · 5 km = 60 km.", "4:35", 3],
      ],
      [
        ["16", 9, "Die eine Hälfte hat Obst dabei, die andere nicht. Beide Balken sind also gleich lang: 30.", "6:02", 3],
        ["17", 6, "Ecken: vier unten und die Spitze. Kanten: vier unten und vier nach oben. Flächen: ein Quadrat und vier Dreiecke. Also 5, 8 und 5.", "7:10", 3],
        ["18", 8, "Rechne jede Länge mal den Maßstab. 3 cm · 7500 = 22 500 cm = 225 m, die anderen Straßen sind kürzer.", "8:00", 3],
        ["19", 7, "Die beiden Rechtecke in der Rechnung überlappen sich an der Ecke. Dieses Stück wurde doppelt gezählt.", "10:12", 3],
      ],
    ],
  },

  // ---------- 2021 ----------
  2021: {
    angabe: "2021/2021_jt_mathe_6_angabe.pdf",
    loesung: "2021/2021_jt_mathe_6_loesung.pdf",
    video: [
      ["Qo_07cfr2XQ", "machmermadde"],
      ["QCASdz892uU", "machmermadde"],
      ["-pcZo7YnHSE", "machmermadde"],
      ["-LAfcBSwRvc", "machmermadde"],
    ],
    seiten: [
      [
        ["1a", 1, "28 : 14 = 2, dann 5 : 14 = 0, dann 56 : 14 = 4. Denk an die 0 in der Mitte: 204.", "0:07"],
        ["1b", 3, "Von 89 gehst du 89 Schritte bis zur 0 und dann noch 13 weiter: −13.", "0:39"],
        ["2a", 3, "105 · 3 = 315. Verschiedene Vorzeichen ergeben Minus: −315.", "1:10"],
        ["2b", 1, "Zuerst die Potenz und das Mal: 13² = 169 und 13 · 2 = 26. Dann 169 − 26 = 143."],
        ["3", 9, "Mit Vorspeise und Nachspeise gibt es 8 · 5 = 40 Möglichkeiten. 360 : 40 = 9, also neun Hauptgerichte.", "1:58"],
        ["4", 4, "Gerade sind 52, 54, 56 und 58. Nur bei 54 ist die Quersumme durch 3 teilbar: 5 + 4 = 9.", "3:13"],
      ],
      [
        ["5", 2, "32 Milliarden, keine Millionen, 4 Tausender, 56: Alle leeren Felder bekommen eine 0.", "0:12", 2],
        ["6", 7, "Ein Foto ist 3 · 4 = 12 cm² groß. 30 Fotos brauchen 30 · 12 = 360 cm².", "0:57", 2],
        ["7", 8, "Die Figur ist 16 m hoch, ein Mensch etwa 1,60 m. Sie ist also 10-mal so groß: 10 : 1.", "2:08", 2],
        ["8", 5, "∈ heißt „liegt auf“, durchgestrichen heißt es „liegt nicht auf“. Nur C liegt auf g und nicht auf h.", "3:13", 2],
        ["9", 2, "Auf 84 000 gerundet wird alles von 83 500 bis 84 499. Zum Beispiel passen 4 und 3: 84 389.", "3:50", 2],
      ],
      [
        ["10", 3, "Von −50 bis 25 sind es 75. Zähle die Teilstriche dazwischen. Dann weißt du, wie viel ein Schritt wert ist, und findest die 0.", "0:12", 3],
        ["11", 6, "Im Netz liegen sich zwei Flächen gegenüber, wenn genau eine dazwischen ist. Zusammen sollen sie 10 ergeben, gegenüber der 3 steht also die 7.", "0:44", 3],
        ["12", 5, "110° ist stumpf, also größer als 90°. Leg die 0 vom Geodreieck an den Scheitel und nimm die passende Skala.", "1:25", 3],
        ["13", 8, "Die Hälfte von 16 min 20 s sind 8 min 10 s. Zusammen sind es 24 min 30 s.", "2:08", 3],
        ["14", 9, "Ein Löffel reicht für 270 : 3 = 90 ml. Für 180 ml brauchst du 180 : 90 = 2 Löffel.", "3:10", 3],
        ["15", 6, "Vier Ecken unten und eine Spitze, vier Kanten unten und vier nach oben: Das ist eine Pyramide mit viereckiger Grundfläche.", "4:08", 3],
      ],
      [
        ["16", 7, "Man kann alle vier Seiten zusammenzählen oder Länge plus Breite mal 2 nehmen. Beides ergibt den Umfang, also haben beide recht.", "0:09", 4],
        ["17", 7, "Schieb die eingerückten Seiten in Gedanken nach außen. So entsteht wieder das Quadrat. Der Umfang ist gleich.", "1:05", 4],
        ["18", 5, "Im Rechteck sind alle Winkel 90° groß. Zeichne mit dem Geodreieck senkrecht weiter, bis sich die Seiten treffen.", "2:05", 4],
        ["19", 9, "Einzeln kosten die Karten 15 + 4 + 4 = 23 €. Das ist 1 € weniger als die Karte für 24 €.", "2:57", 4],
      ],
    ],
  },

  // ---------- 2020 ----------
  2020: {
    angabe: "2020/2020_jt_mathe_6_angabe.pdf",
    loesung: "2020/2020_jt_mathe_6_loesung.pdf",
    video: [
      ["RM58PHuI8ag", "machmermadde"],
      ["_KPttogKa18", "machmermadde"],
      ["D6swKpZW1r0", "machmermadde"],
      ["rZnuCk8HQBQ", "machmermadde"],
    ],
    seiten: [
      [
        ["1a", 1, "13 : 12 = 1 Rest 1, dann 14 : 12 = 1 Rest 2, dann 24 : 12 = 2. Das Ergebnis ist 112.", "0:20"],
        ["1b", 1, "Die Potenz zuerst: 14² = 196. Dann 196 + 4 = 200.", "0:50"],
        ["2a", 3, "Verschiedene Vorzeichen, also abziehen: 48 − 13 = 35. Die 48 hat den größeren Betrag, das Ergebnis ist positiv.", "1:05"],
        ["2b", 3, "16 · 23 = 368, und Minus mal Minus ergibt Plus.", "1:27"],
        ["3", 6, "Was am Quader parallel ist, ist es auch im Schrägbild. Alle Kanten nach hinten sind gleich lang und gleich schräg.", "2:03"],
        ["4", 7, "1 Hektar sind 100 m · 100 m = 10 000 m². So groß ist ungefähr ein Fußballfeld.", "3:46"],
      ],
      [
        ["5", 1, "In der Klammer muss 10 herauskommen, weil 11 − 10 = 1 ist. 2 · 3 + 4 ist genau 10.", "0:18", 2],
        ["6", 9, "Drei Pizzen kosten 3 · 6,50 € = 19,50 €. Es bleiben 9 €. Davon kann er zwei Limos für je 4 € kaufen.", "0:47", 2],
        ["7", 5, "Die erste Zahl sagt, wie weit es nach rechts geht, die zweite, wie weit nach oben. Hier wurden x und y vertauscht.", "2:06", 2],
        ["8", 9, "Das Feld ist ein Viertel vom Kreis, also auch ein Viertel von 120 Litern: 120 : 4 = 30.", "3:41", 2],
      ],
      [
        ["9", 3, "Schau zuerst, wie viel ein Teilstrich wert ist. Dann zählst du von der 0 aus nach links: −3.", "0:11", 3],
        ["10", 5, "∈ heißt „liegt auf“. Zwei eckige Klammern bedeuten Strecke: D ∈ [EG].", "0:41", 3],
        ["11", 7, "Auf jeder Seite kommt 1 m dazu. Der Zaun ist also 10 m lang und 5 m breit: 2 · (10 + 5) = 30 m.", "1:21", 3],
        ["12", 1, "Übersetze der Reihe nach. Die Differenz wird zuerst ausgerechnet, also braucht sie eine Klammer: 12 · 10 : (65 − 5).", "3:09", 3],
        ["13", 9, "Ein Wagen ist 350 m : 25 = 14 m lang. 30 Wagen sind 30 · 14 m = 420 m lang.", "4:42", 3],
      ],
      [
        ["14", 2, "Auf Zehntausender runden: In 545 789 steht rechts daneben eine 5, also aufrunden auf 550 000.", "0:11", 4],
        ["15", 8, "1 m = 100 cm, also 12 m = 1200 cm. Hier wurde nur eine Null angehängt statt zwei.", "1:01", 4],
        ["16", 4, "Die Quersumme muss durch 9 teilbar sein, und keine Ziffer darf doppelt vorkommen. 1269 passt: 1 + 2 + 6 + 9 = 18.", "2:01", 4],
        ["17", 5, "Nebenwinkel sind zusammen 180° groß: 180° − 115° = 65°. Vergleiche das mit dem Bereich, in dem die Leiter sicher steht.", "3:17", 4],
        ["18", 4, "11, 13, 17 und 19 haben nur zwei Teiler: die 1 und sich selbst. Das sind vier Primzahlen.", "4:10", 4],
        ["19", 5, "Die kürzeste Strecke steht immer senkrecht auf g. Zeichne sie mit der Mittellinie vom Geodreieck.", "5:01", 4],
      ],
    ],
  },

  // ---------- 2019 ----------
  2019: {
    angabe: "2019/2019_jt_mathe_6_angabe.pdf",
    loesung: "2019/2019_jt_mathe_6_loesung.pdf",
    video: [
      ["RH7qxSnOsEY", "machmermadde"],
      ["L28Z_1w3Ofg", "machmermadde"],
      ["ttjNpR6Zpck", "machmermadde"],
      ["2XUYvxMQPOw", "machmermadde"],
    ],
    seiten: [
      [
        ["1a", 1, "Punkt vor Strich: 70 : 7 = 10, dann 140 − 10 = 130.", "0:15"],
        ["1b", 1, "71 : 21 = 3 Rest 8, dann 86 : 21 = 4 Rest 2, dann 21 : 21 = 1. Das Ergebnis ist 341.", "0:33"],
        ["2a", 3, "Rechne zuerst 4 · 25 = 100. Dann −3 · 100 = −300.", "1:19"],
        ["2b", 3, "Beide Zahlen führen nach links: 57 + 10 = 67, also −67.", "1:51"],
        ["3", 8, "Ein Liter sind 1000 ml, ein halber sind 500 ml. 750 ml liegen genau in der Mitte dazwischen.", "2:10"],
        ["4", 4, "Such immer zwei Zahlen, die zusammen 72 ergeben, wenn du sie malnimmst: 1 und 72, 2 und 36, 3 und 24. Schon hast du sechs Teiler.", "3:03"],
        ["5", 9, "Ein Buch wiegt 1200 g : 4 = 300 g. 30 Bücher wiegen 30 · 300 g = 9000 g.", "4:35"],
      ],
      [
        ["6", 2, "Bis 3 500 000 sind es 14 Abschnitte, einer ist also 250 000 wert. A liegt am fünften Strich: 5 · 250 000 = 1 250 000.", "0:09", 2],
        ["7", 1, "Rechne rückwärts: 18 : 3 = 6. In der Klammer muss also 6 stehen, und 21 − 15 = 6.", "0:57", 2],
        ["8", 7, "Zähle die Kästchen: Es sind 36. Ein Rechteck aus 9 mal 4 oder 12 mal 3 Kästchen ist genauso groß.", "1:29", 2],
        ["9", 5, "⊥ heißt „steht senkrecht auf“. Prüfe mit dem Geodreieck, wo ein rechter Winkel ist: a ⊥ c und b ⊥ d.", "2:50", 2],
        ["10", 8, "4 cm = 40 mm und 40 : 8 = 5. Der Laubfrosch ist also 5-mal so lang.", "3:57", 2],
      ],
      [
        ["11", 9, "Die Achse beginnt erst bei 6. Gibt es weniger als 6 rothaarige Kinder, ist die Säule einfach nicht zu sehen.", "0:10", 3],
        ["12", 9, "In 8 Stunden verdoppelt sich die Zahl viermal: 1000, 2000, 4000, 8000.", "1:23", 3],
        ["13", 5, "Der Winkel ist stumpf, also größer als 90°. Deshalb liest du 160° ab und nicht 20°.", "2:21", 3],
        ["14", 9, "Überleg, wie du rechnen würdest: Preis plus Rest. Der Preis vom Fahrrad steht aber nirgends.", "3:20", 3],
        ["15", 6, "Falte das Netz in Gedanken zusammen. Der zweite Pfeil beginnt an der Ecke, an der sich die beiden Flächen oben berühren.", "3:54", 3],
      ],
      [
        ["16", 9, "Für die erste Stelle gibt es 4 Möglichkeiten, dann 3, dann 2, dann 1: 4 · 3 · 2 · 1 = 24.", "0:11", 4],
        ["17", 7, "Der Mann ist 2 m groß, genauso hoch ist das Schild. Breit ist es ungefähr 7-mal so viel, also 14 m: 2 · (14 + 2) = 32 m.", "1:40", 4],
        ["18", 8, "Eine Stunde hat 60 Minuten, nicht 100. Zwei Stunden sind also 120 Minuten.", "2:49", 4],
        ["19", 2, "Beim Runden auf Hunderter schaust du nur auf die Zehner. Dort steht eine 3, also abrunden: 98 700.", "3:45", 4],
      ],
    ],
  },

  // ---------- 2018 ----------
  2018: {
    angabe: "2018/2018_jt_mathe_6_angabe.pdf",
    loesung: "2018/2018_jt_mathe_6_loesung.pdf",
    seiten: [
      [
        ["1a", 3, "6 · 12 = 72. Verschiedene Vorzeichen ergeben Minus: −72."],
        ["1b", 3, "Die Klammer zuerst: 7 − 25 = −18. Dann 2 − 18 = −16."],
        ["2a", 1, "10³ = 1000, also 22 · 1000 = 22 000."],
        ["2b", 1, "47 : 17 = 2 Rest 13, dann 136 : 17 = 8. Das Ergebnis ist 28."],
        ["3", 3, "Von −7 bis 5 sind es 12 Schritte, bis zur Mitte also 6: −7 + 6 = −1."],
        ["4", 5, "Zeichne einen Schenkel, leg die 0 vom Geodreieck an den Scheitel und mach bei 75° einen Strich. Der Winkel muss spitz sein."],
        ["5", 7, "Länge und Breite sind zusammen halb so lang wie der Umfang, also 7 cm. Es passt zum Beispiel 4 cm und 3 cm."],
      ],
      [
        ["6", 6, "Acht Ecken und zwölf Kanten haben Quader und Würfel: vier Kanten unten, vier oben und vier senkrecht."],
        ["7", 4, "Gemeinsame Teiler von 32 und 48 sind 1, 2, 4, 8 und 16. Der größte ist 16."],
        ["8", 7, "Das gemeinsame Quadrat ist auf beiden Seiten 1 cm kürzer, also 3 cm lang: 3 · 3 = 9 cm²."],
        ["9", 5, "An einer Geraden sind es zusammen 180°: 180° − 85° − 15° = 80°."],
        ["10", 6, "Ganz eingetaucht ist nur der Boden. Die vier Seitenflächen sind bis zur Hälfte nass, der Deckel gar nicht."],
      ],
      [
        ["11", 1, "Das sind Quadratzahlen: 7 · 7, 8 · 8, 9 · 9 und so weiter. Es fehlen 11² = 121 und 13² = 169."],
        ["12", 9, "Nimm die Frau als Maß, sie ist etwa 1,70 m groß. Miss im Bild, wie oft sie in die Schaufel passt, und rechne mal 1,70 m."],
        ["13", 4, "Eine Primzahl hat genau zwei Teiler. Das sind hier 2, 3, 5 und 7."],
        ["14", 1, "275 : 25 = 11 und 5 + 11 = 16. Die Klammer gehört also um 10 + 15."],
        ["15", 8, "12 m = 1200 cm, dazu 6 cm: 1206 cm."],
        ["16", 5, "Miss senkrecht zu g 1,5 cm ab und mach dort einen Punkt. Durch ihn zeichnest du die Parallele."],
      ],
      [
        ["17", 9, "600 Personen in 30 Minuten sind 200 in 10 Minuten. 1400 : 200 = 7, also dauert es 7 · 10 = 70 Minuten."],
        ["18", 9, "Für den ersten Ton gibt es 3 Möglichkeiten, dann 2, dann 1: 3 · 2 · 1 = 6."],
        ["19", 9, "Lies die Säulen ab und rechne nach. Montag: 20 + 35 = 55, Mittwoch: 15 + 15 = 30, also 25 weniger. Donnerstag: 10 ist doppelt so viel wie 5."],
      ],
    ],
  },

  // ---------- 2017 ----------
  2017: {
    angabe: "2017/2017_jgt_mathematik_6_angabe.pdf",
    loesung: "2017/2017_jgt_mathematik_6_loesung.pdf",
    alt: true,
    seiten: [
      [
        ["1", 2, "Vorne darf keine 0 stehen, also eine 1. Danach kommen die kleinsten Ziffern, die noch übrig sind: 10 234 567."],
        ["2", 2, "Ab 67 500 wird auf 68 000 aufgerundet."],
        ["3", 1, "Du darfst eine der beiden Zahlen zerlegen und dann beide Teile malnehmen: 10 · 75 + 4 · 75 oder 14 · 70 + 14 · 5."],
        ["4", 9, "Sie zählt die Erbsen in einem Kästchen, das sind 10. Dann nimmt sie die Zahl mal 20, weil das Raster 20 Kästchen hat."],
        ["5a", 1, "Klammer und Punkt zuerst: 20 : 2 = 10 und 22 : 2 = 11. Dann 10 + 42 − 11 = 41."],
        ["5b", 1, "Elfmal eine Zahl minus einmal dieselbe Zahl ist zehnmal: 2529 · 10 = 25 290."],
      ],
      [
        ["6", 9, "Vor ihnen sind 10 · 26 = 260 Jugendliche. Sie bekommen also 261 und 262."],
        ["7", 8, "5 Liter sind 5000 ml. 5000 : 300 = 16 Rest 200, also werden 16 Gläser voll."],
        ["8", 8, "70 cm · 40 = 2800 cm = 28 m. Das ist weniger als 30 m."],
        ["9", 8, "93 m = 9300 cm und 9300 : 12 = 775. Der Maßstab ist also 1 : 775."],
        ["10", 0, "Volumen vom Quader"],
      ],
      [
        ["11", 7, "Jede Seite ist 20 : 4 = 5 cm lang. Der Flächeninhalt ist 5 · 5 = 25 cm²."],
        ["12", 6, "Die Kugel ist überall rund. Der Zylinder hat oben und unten einen Kreis. Das Prisma hat oben und unten das gleiche Vieleck."],
        ["13", 5, "Alle Seiten sind gleich lang, alle Winkel 90° groß. Zeichne mit dem Geodreieck weiter oder zähle die Kästchen."],
        ["14", 0, "Symmetrieachsen"],
        ["15", 7, "Die Spitze und der Schaft vom Pfeil sind je 16 Kästchen groß, zusammen 32. Das Rechteck kann 8 mal 4 Kästchen groß sein."],
      ],
      [
        ["16", 9, "Nimm die Möglichkeiten für jedes Teil mal: 4 · 5 · 1 · 2 = 40."],
        ["17", 0, "Oberfläche"],
        ["18", 4, "Die Quersumme ist ohne das Herz 9 + 0 + 9 + 1 + 9 + 9 + 8 = 45, also schon durch 9 teilbar. Es passen nur 0 und 9."],
        ["19a", 9, "Lies die Werte in der Tabelle ab und zeichne die Säulen so hoch: 100 und 250."],
        ["19b", 9, "Zwischen zwei Linien liegen 25 Besucher. Die Säule endet eine Linie über 150, also bei 175."],
      ],
    ],
  },
};

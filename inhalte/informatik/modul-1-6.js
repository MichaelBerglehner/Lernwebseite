/* Informatik, Modul 1.6: Einführung in die Tabellenkalkulation. 21 Kacheln.

   Jede Kachel dauert etwa 45 Minuten und besteht aus Schritten. Ein Schritt ist eine Bildschirmseite (oder mehrere, wenn er mehrere Aufgaben hat).
   Bei art steht, was für ein Schritt es ist, bei min die Zeit in Minuten, bei hilfe stehen die Tipps. zusatz: "Für Schnelle" zählt nicht zur Zeit.
   Alle Arten von Schritten sind in der Anleitung erklärt: README.md in diesem Ordner.
   Excel-Aufgaben haben die art "excel" oder "blatt". Die Excel-Dateien zum Herunterladen liegen im Ordner excel. */
THEMEN.i16.kapitel = [
  // ---------- 1: Was ist eine Tabellenkalkulation? ----------
  {
    titel: "Was ist eine Tabellenkalkulation?", bild: "bilder/informatik/i16-1.svg", info: "Programmfenster und Zelladressen",
    arbeitsblatt: "IT-1-6-01", material: "Computer mit Excel und Tablet mit Stift",
    start: "Noten ausrechnen, Taschengeld verwalten, Tore zählen: Überall stecken Listen und Zahlen. Ein Programm rechnet damit schneller als jeder Mensch.",
    schritte: [
      { art: "lies", titel: "Listen, die rechnen können", min: 3,
        text: [
          "Stell dir vor, deine Klasse verkauft beim Schulfest Waffeln. Ihr schreibt auf, wie viele Waffeln in jeder Stunde weggehen und was sie kosten. Mit Stift und Papier müsst ihr alles selbst zusammenrechnen.",
          "Eine <b>Tabellenkalkulation</b> nimmt euch das ab: Ihr tippt Zahlen und Texte in eine Tabelle, und das Programm rechnet. Ändert ihr den Preis, stimmen sofort alle Ergebnisse wieder.",
          "Bekannte Programme sind <b>Microsoft Excel</b>, LibreOffice Calc und Google Tabellen. Wir arbeiten mit Excel.",
        ],
        hilfe: [
          "Eine Tabellenkalkulation ist eine Tabelle, die selbst rechnet. Du tippst Zahlen ein, das Programm macht den Rest.",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 5, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Eine Tabellenkalkulation ist ein Programm, in das man [[Zahlen]] und Texte in eine Tabelle eingibt. Es kann die Werte [[berechnen]] und auswerten. Die Ergebnisse lassen sich auch als [[Diagramm]] zeigen. Ändert man einen Wert, rechnet das Programm [[automatisch]] neu. Wir verwenden dafür [[Excel]].", stopp: "Besprecht den Lückentext, bevor es weitergeht.", blatt: 1 },
      { art: "paare", titel: "Beschrifte das Programmfenster", min: 6, info: "Öffne Excel daneben und suche die Teile dort. Ordne dann zu und beschrifte dein Arbeitsblatt.", bild: "bilder/informatik/i16-fenster.svg", alt: "Programmfenster einer Tabellenkalkulation mit den Nummern 1 bis 8", blatt: 2,
        paare: [
          ["1", "Registerkarten"],
          ["2", "Menüband mit Werkzeugen"],
          ["3", "Namenfeld"],
          ["4", "Bearbeitungsleiste"],
          ["5", "Spalte"],
          ["6", "Zeile"],
          ["7", "Zelle"],
          ["8", "Tabellenblatt"],
        ],
      },
      { art: "lies", titel: "Jede Zelle hat eine Adresse", min: 2,
        text: [
          "Ein Tabellenblatt ist in <b>Spalten</b> und <b>Zeilen</b> eingeteilt. Spalten laufen von oben nach unten und heißen A, B, C … Zeilen laufen von links nach rechts und heißen 1, 2, 3 …",
          "Wo sich beide treffen, liegt eine <b>Zelle</b>. Ihre Adresse kennst du vom Spiel „Schiffe versenken“: zuerst der Buchstabe, dann die Zahl. Die Zelle in Spalte C und Zeile 4 heißt <b>C4</b>.",
        ],
        hilfe: [
          "Zuerst der Buchstabe oben, dann die Zahl links. C4 heißt: Spalte C, Zeile 4.",
        ],
      },
      { art: "luecke", titel: "So findest du jede Zelle", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Spalten werden mit [[Buchstaben]] bezeichnet, Zeilen mit [[Nummern]]. Zusammen ergeben sie die [[Adresse]] einer Zelle. Zuerst nennt man immer die [[Spalte]], dann die [[Zeile]].", blatt: 3 },
      { art: "excel", titel: "Triff die Zelle", min: 4, info: "Klicke eine Zelle an, tippe und drücke Enter. Richtige Zellen werden grün.", datei: "IT-1-6-01", loesung: "<ol><li>C3: <b>Hallo</b></li><li>B5: <b>12</b></li><li>E1: <b>Excel</b></li><li>D7: <b>2027</b></li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Triff die Zelle</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Schreib in C3 das Wort „Hallo“.</li><li>Schreib in B5 die Zahl 12.</li><li>Schreib in E1 das Wort „Excel“.</li><li>Schreib in D7 die Zahl 2027.</li></ol>",
        ],
        hilfe: [
          "Der Buchstabe steht oben, die Zahl steht links. Fahre mit dem Finger beide Linien entlang.",
          "Links oben im Namenfeld siehst du, welche Zelle gerade markiert ist.",
        ],
      },
      { art: "excel", titel: "Das geheime Wort", min: 9, datei: "IT-1-6-01", loesung: "<p>C12 = Z, F9 = E, B15 = L, H11 = L, D14 = T, A10 = Y, G13 = P. Das Wort heißt ZELLTYP.</p>", kontrolle: {"frage": "Lösungswort", "code": "Zelltyp"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Geheimwort</b>.",
          "<ol><li>In Spalte J stehen sieben Adressen.</li><li>Suche jede Adresse im Buchstabenfeld und schreib den Buchstaben daneben in Spalte K.</li><li>Von oben nach unten gelesen ergibt sich ein Wort.</li></ol>",
        ],
        hilfe: [
          "C12: Geh zu Spalte C und dann hinunter bis Zeile 12.",
          "Der erste Buchstabe ist ein Z.",
        ],
      },
      { art: "blatt", titel: "Adressen lesen und schreiben", min: 5, loesung: "<p>a) Stern B1, Schirm D2, Herz A3, Gesicht F3, Note C4, Fahne E5</p><p>b) Es entsteht ein L.</p>", blatt: 4,
        text: [
          "a) Schreib auf dein Arbeitsblatt, in welcher Zelle die sechs Zeichen stehen.",
          "b) Male die angegebenen Zellen aus. Es entsteht ein Buchstabe.",
        ],
        hilfe: [
          "Der Stern steht in Spalte B und Zeile 1, also in B1.",
          "Schreib immer zuerst den Buchstaben.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Wie heißt die Zelle in Spalte D und Zeile 9?", "D9", "Zuerst der Buchstabe der Spalte, dann die Nummer der Zeile."],
          ["Du hast B7 angeklickt. Wo steht diese Adresse?", ["*im Namenfeld", "in der Bearbeitungsleiste", "auf dem Blattregister"], "Links oben im Namenfeld steht immer die Adresse der aktiven Zelle."],
          ["Wie viele Zellen liegen in den Spalten A bis C und den Zeilen 1 bis 4?", "12", "3 Spalten mal 4 Zeilen sind 12 Zellen."],
        ],
      },
      { art: "aufgaben", titel: "Bis ans Ende der Tabelle", zusatz: "Für Schnelle",
        aufgaben: [
          ["Nach Spalte Z geht es mit zwei Buchstaben weiter. Wie heißt die Spalte direkt nach Z?", "AA", "Nach Z kommen AA, AB, AC und so weiter."],
          ["Welche Spalte kommt nach AZ?", "BA", "Der zweite Buchstabe ist am Ende angekommen, also springt der erste weiter: BA."],
          ["Drücke in Excel Strg und Pfeil nach unten. In welcher Zeile landest du bei einem leeren Blatt?", "1048576~1.048.576", "Ein Blatt hat 1 048 576 Zeilen, das ist 2 hoch 20."],
        ],
      },
    ],
  },

  // ---------- 2: Die erste Tabelle ----------
  {
    titel: "Die erste Tabelle", bild: "bilder/informatik/i16-2.svg", info: "Mauszeiger, Symbole und Formatieren",
    arbeitsblatt: "IT-1-6-02", material: "Computer mit Excel und Tablet mit Stift",
    start: "In drei Tagen fährt deine Klasse ins Zeltlager. Damit niemand die Zahnbürste vergisst, baust du heute eine Packliste.",
    schritte: [
      { art: "aufgaben", titel: "Weißt du es noch?", min: 2,
        aufgaben: [
          ["Welche Zelle liegt direkt rechts neben C5?", "D5", "Die Spalte rückt eins weiter, die Zeile bleibt."],
          ["Wo siehst du, was wirklich in einer Zelle steht?", ["*in der Bearbeitungsleiste", "im Namenfeld", "im Menüband"], "Die Bearbeitungsleiste zeigt den Inhalt der aktiven Zelle."],
        ],
      },
      { art: "lies", titel: "Der Mauszeiger verrät, was passiert", min: 3,
        text: [
          "In Excel ändert der Mauszeiger ständig seine Form. Daran erkennst du, was beim Klicken und Ziehen geschieht.",
          "<div class=\"tabelle\"><table><tbody><tr><td><img src=\"bilder/informatik/i16-zeiger-1.svg\" alt=\"\" height=\"46\"></td><td style=\"text-align:left;white-space:normal\"><b>Dickes Kreuz</b> mitten in der Zelle: Du wählst Zellen aus.</td></tr><tr><td><img src=\"bilder/informatik/i16-zeiger-2.svg\" alt=\"\" height=\"46\"></td><td style=\"text-align:left;white-space:normal\"><b>Vier Pfeile</b> am Rand der Zelle: Du verschiebst den Inhalt.</td></tr><tr><td><img src=\"bilder/informatik/i16-zeiger-3.svg\" alt=\"\" height=\"46\"></td><td style=\"text-align:left;white-space:normal\"><b>Doppelpfeil</b> zwischen zwei Spaltenbuchstaben: Du änderst die Breite.</td></tr><tr><td><img src=\"bilder/informatik/i16-zeiger-4.svg\" alt=\"\" height=\"46\"></td><td style=\"text-align:left;white-space:normal\"><b>Dünnes Kreuz</b> an der rechten unteren Ecke: Du füllst automatisch aus.</td></tr></tbody></table></div>",
        ],
        hilfe: [
          "Schau auf die Form des Zeigers, bevor du klickst. Dickes Kreuz: auswählen. Dünnes Kreuz: ausfüllen.",
        ],
      },
      { art: "auftrag", titel: "Probier die Zeiger in Excel aus", min: 4,
        liste: [
          "Öffne eine leere Arbeitsmappe und tippe drei Wörter in A1, A2 und A3.",
          "Fahre langsam über die Zelle, ihren Rand und ihre rechte untere Ecke. Finde alle Zeigerformen.",
          "Verschiebe ein Wort nach C3.",
          "Mach Spalte A doppelt so breit.",
        ],
        hilfe: [
          "Beweg die Maus ganz langsam vom Inneren der Zelle zum Rand.",
          "Zum Verbreitern musst du oben zwischen die Buchstaben A und B.",
        ],
      },
      { art: "paare", titel: "Welcher Zeiger macht was?", min: 2, gross: true,
        paare: [
          ["<img src=\"bilder/informatik/i16-zeiger-1.svg\" alt=\"\" height=\"46\">", "Zellen auswählen"],
          ["<img src=\"bilder/informatik/i16-zeiger-2.svg\" alt=\"\" height=\"46\">", "Zelleninhalt verschieben"],
          ["<img src=\"bilder/informatik/i16-zeiger-3.svg\" alt=\"\" height=\"46\">", "Spalten breiter machen"],
          ["<img src=\"bilder/informatik/i16-zeiger-4.svg\" alt=\"\" height=\"46\">", "Automatisch ausfüllen"],
        ],
      },
      { art: "paare", titel: "Die wichtigsten Symbole", min: 4, info: "Suche die Symbole in Excel auf der Registerkarte „Start“. Trage die Bedeutung auf deinem Arbeitsblatt ein.", blatt: 1,
        paare: [
          ["<img src=\"bilder/informatik/i16-w-fett.svg\" alt=\"\" height=\"46\">", "Schrift fett machen"],
          ["<img src=\"bilder/informatik/i16-w-farbe.svg\" alt=\"\" height=\"46\">", "Zelle mit Farbe füllen"],
          ["<img src=\"bilder/informatik/i16-w-rahmen.svg\" alt=\"\" height=\"46\">", "Rahmenlinien zeichnen"],
          ["<img src=\"bilder/informatik/i16-w-mitte.svg\" alt=\"\" height=\"46\">", "Text zentrieren"],
          ["<img src=\"bilder/informatik/i16-w-verbinden.svg\" alt=\"\" height=\"46\">", "Zellen verbinden"],
          ["<img src=\"bilder/informatik/i16-w-euro.svg\" alt=\"\" height=\"46\">", "Als Geldbetrag anzeigen"],
        ],
      },
      { art: "excel", titel: "Übe das Formatieren", min: 6, info: "Markiere mit gedrückter Maustaste. Die Werkzeuge findest du auf „Start“.", datei: "IT-1-6-02", loesung: "<ol><li>A1 bis C1 markieren. Auf „Start“ wählst du „Verbinden und zentrieren“.</li><li>A1 bis C1 markieren. Auf „Start“ wählst du „Fett“ (F) und eine Füllfarbe.</li><li>A2 bis C2 markieren. Auf „Start“ wählst du „Fett“ (F) und „Zentriert“.</li><li>A1 bis C6 markieren. Auf „Start“ wählst du „Alle Rahmenlinien“.</li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Übe das Formatieren</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Verbinde A1 bis C1 und zentriere den Titel.</li><li>Mach den Titel fett und gib ihm eine Farbe.</li><li>Mach A2 bis C2 fett und zentriert.</li><li>Gib A1 bis C6 einen Rahmen.</li></ol>",
        ],
        hilfe: [
          "Erst markieren, dann klicken. Alle Werkzeuge stehen oben auf „Start“.",
          "Falsch geklickt? Strg und Z macht den letzten Schritt rückgängig.",
        ],
      },
      { art: "excel", titel: "Deine Packliste in Excel", min: 15, info: "Schreib zuerst alle Inhalte, formatiere danach. So sparst du Arbeit.", blatt: 2,
        text: [
          "<ol><li>Öffne eine neue Arbeitsmappe und tippe die Packliste vom Arbeitsblatt ab.</li><li>Ergänze mindestens vier Dinge, die du ins Zeltlager mitnehmen würdest.</li><li>Formatiere die Tabelle mit der Checkliste auf dem Arbeitsblatt. Farben suchst du selbst aus.</li><li>Speichere die Datei in deinem IT-Ordner.</li></ol>",
        ],
        hilfe: [
          "Tippe zuerst alle Wörter ab. Noch keine Farben!",
          "Dann Punkt für Punkt die Checkliste auf dem Arbeitsblatt abarbeiten.",
        ],
      },
      { art: "ordnen", titel: "Gute Tabelle oder nicht?", min: 3, gruppen: ["gut", "nicht gut"],
        dinge: [
          ["Die Überschriften sind fett", 0],
          ["Zahlen und Einheiten stehen durcheinander", 1],
          ["Jede Spalte hat eine Überschrift", 0],
          ["Jede Zelle hat eine andere Farbe", 1],
          ["Die Spalten sind breit genug", 0],
          ["Ein Text ist abgeschnitten", 1],
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Du willst, dass der Titel über drei Spalten mittig steht. Welches Werkzeug hilft?", ["*Verbinden und zentrieren", "Fett", "Rahmen"], "Es macht aus mehreren Zellen eine große und stellt den Text in die Mitte."],
          ["Ein Wort ist in Spalte B abgeschnitten. Was machst du?", ["Das Wort löschen", "*Die Spalte breiter ziehen", "Die Zeile löschen"], "Zieh am Doppelpfeil zwischen B und C oder klicke dort doppelt."],
          ["Verbundene Zellen A1 bis C1: Unter welcher Adresse findest du sie jetzt?", "A1", "Die verbundene Zelle behält die Adresse der ersten Zelle."],
        ],
      },
      { art: "auftrag", titel: "Deine eigene Liste", zusatz: "Für Schnelle",
        liste: [
          "Lege ein zweites Tabellenblatt an (Plus unten neben dem Blattnamen).",
          "Baue dort eine Liste zu deinem Hobby mit mindestens drei Spalten.",
          "Doppelklicke auf den Blattnamen und benenne beide Blätter sinnvoll.",
        ],
      },
    ],
  },

  // ---------- 3: Dein Stundenplan ----------
  {
    titel: "Dein Stundenplan", bild: "bilder/informatik/i16-3.svg", info: "Planen, gestalten und drucken",
    arbeitsblatt: "IT-1-6-03", material: "Computer mit Excel und Tablet mit Stift",
    start: "Montag erste Stunde Sport oder Mathe? Heute baust du einen Stundenplan, der so aussieht, wie du ihn magst.",
    schritte: [
      { art: "excel", titel: "Aufwärmen: Getränkeliste", min: 4, info: "Kannst du noch formatieren?", datei: "IT-1-6-03", loesung: "<ol><li>A1 bis B1 markieren. Auf „Start“ wählst du „Verbinden und zentrieren“.</li><li>A2 bis B2 markieren. Auf „Start“ wählst du „Fett“ (F) und eine Füllfarbe.</li><li>A1 bis B4 markieren. Auf „Start“ wählst du „Alle Rahmenlinien“.</li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Aufwärmen Getränkeliste</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Verbinde A1 und B1.</li><li>Mach A2 und B2 fett und farbig.</li><li>Zieh einen Rahmen um A1 bis B4.</li></ol>",
        ],
        hilfe: [
          "Markiere A1 und B1 und klicke auf „Verbinden und zentrieren“.",
        ],
      },
      { art: "blatt", titel: "Erst planen, dann tippen", min: 5, blatt: 1,
        text: [
          "Schreib deinen Stundenplan auf das Arbeitsblatt.",
          "Such dir Farben aus: eine für Sprachen, eine für Mathe und Naturwissenschaften, eine für Sport und Kunst.",
        ],
        hilfe: [
          "Schreib deinen Stundenplan aus dem Hausaufgabenheft ab. Drei Farben genügen.",
        ],
      },
      { art: "lies", titel: "So gehst du vor", min: 2,
        text: [
          "Profis arbeiten in drei Schritten: <b>1. Inhalt</b> eintippen, <b>2. Aufbau</b> festlegen (verbinden, Breite, Rahmen), <b>3. Aussehen</b> gestalten (Farben, Schrift).",
          "Wer zuerst färbt, muss später oft alles noch einmal machen.",
          "Tipp: Mit gedrückter <b>Strg-Taste</b> markierst du Zellen, die nicht nebeneinander liegen. So färbst du alle Deutschstunden auf einmal.",
        ],
        hilfe: [
          "Erst alles eintippen, dann verbinden und Breiten einstellen, ganz am Ende färben.",
        ],
      },
      { art: "excel", titel: "Bau deinen Stundenplan", min: 22, blatt: 2,
        text: [
          "<ol><li>Neue Arbeitsmappe: Titel in A1, Wochentage in B2 bis F2, Stunden in Spalte A.</li><li>Trag deine Fächer ein. Nach der letzten Vormittagsstunde kommt eine Zeile „Pause“.</li><li>Verbinde den Titel (A1 bis F1) und die Pausenzeile.</li><li>Markiere die Spalten B bis F an den Buchstaben und zieh sie zusammen auf eine Breite.</li><li>Gestalte Farben, Schrift und Rahmen. Speichere die Datei in deinem IT-Ordner.</li></ol>",
        ],
        hilfe: [
          "Mach eines nach dem anderen: Titel, Wochentage, Stunden, Fächer. Dann erst die Farben.",
          "Gleiche Breite: Zieh über die Spaltenbuchstaben B bis F und verändere dann nur eine Spalte.",
          "Rahmen: Markiere A1 bis F11 und wähle „Alle Rahmenlinien“.",
        ],
      },
      { art: "check", titel: "Endkontrolle", min: 2,
        liste: [
          "Alle Stunden sind richtig eingetragen.",
          "Der Titel steht mittig über dem Plan.",
          "Jede Farbe hat eine Bedeutung.",
          "Nichts ist abgeschnitten.",
          "Die Datei ist gespeichert.",
        ],
      },
      { art: "lies", titel: "Vor dem Drucken", min: 2,
        text: [
          "Öffne <b>Datei</b> und <b>Drucken</b>. Rechts siehst du die Vorschau.",
          "Stell auf <b>Querformat</b> um, denn dein Plan ist breiter als hoch. Wähle bei der Skalierung <b>„Blatt auf einer Seite darstellen“</b>, dann passt alles auf ein Blatt.",
          "Die feinen grauen Linien im Programm werden nicht gedruckt. Nur deine Rahmen erscheinen auf dem Papier.",
        ],
        hilfe: [
          "Klicke auf „Datei“ und „Drucken“. Stell auf Querformat und auf eine Seite.",
        ],
      },
      { art: "auftrag", titel: "Drucken oder als PDF speichern", min: 3,
        liste: [
          "Prüfe die Vorschau.",
          "Drucke den Plan oder speichere ihn mit „Exportieren“ als PDF.",
          "Leg das PDF auf dein Tablet. So hast du den Plan immer dabei.",
        ],
        hilfe: [
          "„Datei“, „Exportieren“, „PDF erstellen“.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Dein Plan ist breiter als hoch. Welches Format wählst du?", ["Hochformat", "*Querformat"], "Im Querformat ist das Blatt breiter als hoch."],
          ["Du druckst, aber die Linien fehlen. Warum?", ["Der Drucker ist kaputt", "*Es wurden keine Rahmen gesetzt", "Die Schrift ist zu klein"], "Die grauen Gitternetzlinien sind nur eine Hilfe am Bildschirm."],
          ["Mit welcher Taste markierst du Zellen, die nicht nebeneinander liegen?", ["Umschalt", "*Strg", "Alt"], "Halte Strg gedrückt und klicke nacheinander auf die Zellen."],
        ],
      },
      { art: "auftrag", titel: "Deine Nachmittage", zusatz: "Für Schnelle",
        liste: [
          "Lege ein zweites Blatt „Nachmittage“ an.",
          "Trag Training, Musikstunde und Freizeit mit Uhrzeiten ein.",
          "Verwende dieselben Farben wie im Stundenplan.",
        ],
      },
    ],
  },

  // ---------- 4: Automatisch ausfüllen ----------
  {
    titel: "Automatisch ausfüllen", bild: "bilder/informatik/i16-4.svg", info: "Reihen mit dem Ausfüllkästchen",
    arbeitsblatt: "IT-1-6-04", material: "Computer mit Excel und Tablet mit Stift",
    start: "Hundert Zahlen eintippen? Zwei reichen. Den Rest erledigt ein winziges Quadrat in der Ecke der Zelle.",
    schritte: [
      { art: "excel", titel: "Kurze Wiederholung", min: 4, info: "Mach aus den Daten eine ordentliche Tabelle.", datei: "IT-1-6-04", loesung: "<ol><li>A1 bis B1 markieren. Auf „Start“ wählst du „Verbinden und zentrieren“ und „Fett“ (F).</li><li>A2 bis B2 markieren. Auf „Start“ wählst du eine Füllfarbe.</li><li>A2 bis B5 markieren. Auf „Start“ wählst du „Alle Rahmenlinien“.</li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Kurze Wiederholung</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Titel verbinden und fett machen.</li><li>A2 und B2 mit Farbe füllen.</li><li>Rahmen um A2 bis B5.</li></ol>",
        ],
        hilfe: [
          "Markieren, dann oben auf „Start“ das Werkzeug anklicken.",
        ],
      },
      { art: "lies", titel: "Das Ausfüllkästchen", min: 3,
        text: [
          "Markiere eine Zelle. An ihrer rechten unteren Ecke sitzt ein kleines Quadrat, das <b>Ausfüllkästchen</b>. Fährst du darüber, wird der Mauszeiger zum dünnen Kreuz.",
          "Zieh es mit gedrückter Maustaste nach unten oder nach rechts. Excel setzt die Reihe fort: Auf Montag folgt Dienstag, auf Januar folgt Februar.",
          "Bei Zahlen braucht Excel <b>zwei</b> Startwerte. Erst dann kennt es den Abstand. Markiere beide Zellen und zieh dann.",
        ],
        hilfe: [
          "Unten rechts an der markierten Zelle ist ein kleines Quadrat. Zieh daran, und Excel schreibt weiter. Bei Zahlen brauchst du zwei Startzellen.",
        ],
      },
      { art: "excel", titel: "Tage und Monate", min: 3, info: "Zieh am Ausfüllkästchen. Tippe nur die erste Zelle.", datei: "IT-1-6-04", loesung: "<ol><li>A1: Montag. Am Ausfüllkästchen bis A7 ziehen.</li><li>C1: Januar. Am Ausfüllkästchen bis C6 ziehen.</li></ol>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Tage und Monate</b>.",
          "<ol><li>Schreib in A1 „Montag“ und fülle bis A7.</li><li>Schreib in C1 „Januar“ und fülle bis C6.</li></ol>",
        ],
        hilfe: [
          "Tippe nur das erste Wort und drücke Enter. Klicke die Zelle wieder an und zieh unten rechts am Quadrat.",
        ],
      },
      { art: "excel", titel: "Zahlenreihen", min: 4, info: "Markiere immer beide Startzellen, bevor du ziehst.", datei: "IT-1-6-04", loesung: "<ol><li>A2: 1, darunter 2. Beide Zellen markieren und am Ausfüllkästchen bis A9 ziehen.</li><li>C1: 1. Stunde. Am Ausfüllkästchen bis C6 ziehen.</li></ol>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Zahlenreihen</b>.",
          "<ol><li>Fülle A2 bis A9 mit 1, 2, 3 … 8.</li><li>Schreib in C1 „1. Stunde“ und fülle bis C6.</li></ol>",
        ],
        hilfe: [
          "Bei Zahlen brauchst du zwei Startwerte. Tippe 1 und 2, markiere beide Zellen, dann zieh.",
        ],
      },
      { art: "excel", titel: "Zahlenmuster", min: 4, info: "Zwei Startwerte legen das Muster fest.", datei: "IT-1-6-04", loesung: "<ol><li>A1: 5, darunter 10. Beide Zellen markieren und am Ausfüllkästchen bis A8 ziehen.</li><li>C1: 1, darunter 3. Beide Zellen markieren und am Ausfüllkästchen bis C8 ziehen.</li><li>E1: 100, darunter 90. Beide Zellen markieren und am Ausfüllkästchen bis E6 ziehen.</li></ol>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Zahlenmuster</b>.",
          "<ol><li>Spalte A: 5, 10, 15 … bis A8</li><li>Spalte C: ungerade Zahlen ab 1 bis C8</li><li>Spalte E: 100, 90, 80 … bis E6</li></ol>",
        ],
        hilfe: [
          "Der Abstand zwischen den ersten beiden Zahlen bestimmt das Muster: 5 und 10 heißt immer 5 mehr.",
        ],
      },
      { art: "excel", titel: "Datum und Uhrzeit", min: 4, info: "Ein Datum zählt schon mit einem Startwert weiter.", datei: "IT-1-6-04", loesung: "<ol><li>A1: 1.3.2027, darunter 2.3.2027. Beide Zellen markieren und am Ausfüllkästchen bis A6 ziehen.</li><li>C1: 1.3.2027, darunter 8.3.2027. Beide Zellen markieren und am Ausfüllkästchen bis C5 ziehen.</li><li>D1: 8:00, darunter 9:00. Beide Zellen markieren und am Ausfüllkästchen bis D6 ziehen.</li></ol>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Datum und Uhrzeit</b>.",
          "<ol><li>A1: 1.3.2027, fülle Tag für Tag bis A6.</li><li>Spalte C: jeden Montag im März 2027, Start 1.3. und 8.3., bis C5</li><li>D1: 8:00, fülle stundenweise bis D6.</li></ol>",
        ],
        hilfe: [
          "Für jeden Montag brauchst du zwei Startwerte mit 7 Tagen Abstand.",
        ],
      },
      { art: "blatt", titel: "Was kommt heraus?", min: 5, loesung: "<ul><li>Mi: Do, Fr, Sa</li><li>3: 3, 3, 3 (nur ein Startwert, also wird kopiert)</li><li>3 und 6: 9, 12, 15</li><li>20 und 18: 16, 14, 12</li><li>Klasse 7: Klasse 8, Klasse 9, Klasse 10</li><li>31.12.2026: 01.01.2027, 02.01.2027, 03.01.2027</li><li>Apfel: Apfel, Apfel, Apfel</li></ul>", blatt: 1,
        text: [
          "Schreib auf das Arbeitsblatt, was Excel in die nächsten drei Zellen einträgt.",
          "Prüfe danach in Excel.",
        ],
        hilfe: [
          "Ein Wochentag oder Monat zählt weiter. Eine einzelne Zahl wird nur kopiert. Zwei Zahlen ergeben ein Muster.",
        ],
      },
      { art: "excel", titel: "Trainingsplan mit wenig Tippen", min: 13, info: "Tippe so wenig wie möglich. Wer schafft es mit unter 20 Eingaben?", kontrolle: {"frage": "Kontrollzahl: Was steht in H11?", "code": "57"}, loesung: "<p>Zeile 4 geht von 10 bis 22, Zeile 5 von 15 bis 27. Markiere B4 bis H5 und zieh bis Zeile 11. In H11 steht 22 + 7 · 5 = 57.</p>", blatt: 2,
        text: [
          "<ol><li>A1: „Trainingsplan“, verbunden bis H1.</li><li>A3: „Woche“, B3 bis H3: Montag bis Sonntag, automatisch.</li><li>A4 bis A11: Woche 1 bis Woche 8, automatisch.</li><li>In Zeile 4 stehen Liegestütze: 10, 12, 14 … bis Sonntag.</li><li>In jeder Woche sind es am Montag 5 mehr: 10, 15, 20 … Fülle den ganzen Plan. Tipp: Markiere zwei Zeilen und zieh nach unten.</li></ol>",
        ],
        hilfe: [
          "Fülle zuerst nur Zeile 4 bis Sonntag aus, dann nur Zeile 5.",
          "Markiere jetzt B4 bis H5 zusammen und zieh nach unten bis Zeile 11.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Du markierst nur die Zelle mit der 4 und ziehst nach unten. Was steht darunter?", ["5", "*4", "8"], "Ein einzelner Zahlenwert wird nur kopiert."],
          ["Startwerte 7 und 14. Welche Zahl steht in der fünften Zelle?", "35", "7, 14, 21, 28, 35."],
          ["Woran erkennst du, dass du richtig auf dem Ausfüllkästchen bist?", ["*Der Mauszeiger wird zum dünnen Kreuz", "Die Zelle blinkt", "Der Mauszeiger wird zum Vierfachpfeil"], "Beim Vierfachpfeil würdest du die Zelle verschieben."],
        ],
      },
      { art: "auftrag", titel: "Eigene Muster", zusatz: "Für Schnelle",
        liste: [
          "Fülle eine Spalte mit allen Schaltjahren ab 2028.",
          "Fülle eine Zeile mit den Quartalen: 1. Quartal, 2. Quartal … Was passiert nach dem vierten?",
          "Finde heraus, was ein Doppelklick auf das Ausfüllkästchen macht, wenn links daneben schon Werte stehen.",
        ],
      },
      { art: "excel", titel: "Profi: Reihen knacken", info: "Finde die Regel und setze jede Reihe fort. Zwei Startwerte stehen schon da.", datei: "IT-1-6-04", loesung: "<ol><li>A1 und A2 markieren und bis A8 ziehen. Die Reihe wächst um 4.</li><li>C1 und C2 markieren und bis C8 ziehen. Es werden immer 125 weniger.</li><li>E1 und E2 markieren und bis E6 ziehen. Excel kennt die Monatslängen.</li></ol>", zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Reihen knacken</b>.",
          "<ol><li>Spalte A bis A8</li><li>Spalte C bis C8</li><li>Spalte E bis E6: Training alle zwei Wochen</li></ol>",
        ],
      },
    ],
  },

  // ---------- 5: Projekt: Die Fundkiste ----------
  {
    titel: "Projekt: Die Fundkiste", bild: "bilder/informatik/i16-5.svg", info: "Anwenden und üben",
    arbeitsblatt: "IT-1-6-05", material: "Computer mit Excel und Tablet mit Stift",
    start: "Im Sekretariat stapeln sich Mützen, Trinkflaschen und einzelne Schuhe. Du bringst mit einer Tabelle Ordnung in die Fundkiste.",
    schritte: [
      { art: "aufgaben", titel: "Bist du bereit?", min: 2,
        aufgaben: [
          ["Wie benennst du ein Tabellenblatt um?", ["*Doppelklick auf den Blattnamen", "Doppelklick auf A1", "Rechtsklick auf die Zeile 1"], "Danach kannst du den neuen Namen direkt tippen."],
          ["Du brauchst die Nummern 1 bis 15. Wie viele Zahlen tippst du?", "2", "Zwei Startwerte reichen, dann ziehst du am Ausfüllkästchen."],
        ],
      },
      { art: "lies", titel: "Der Auftrag", min: 2,
        text: [
          "Das Sekretariat möchte wissen, was alles gefunden wurde, wo und wann. Bisher liegt nur ein Zettelstapel da.",
          "Du legst eine übersichtliche Tabelle an, damit jede Schülerin und jeder Schüler in Sekunden nachschauen kann. Die Einträge erfindest du selbst.",
          "Arbeite mit geteiltem Bildschirm: links die Webseite, rechts Excel. Das geht mit der Windows-Taste und einer Pfeiltaste.",
        ],
        hilfe: [
          "Du baust eine Liste mit Fundsachen: Was wurde wann und wo gefunden?",
        ],
      },
      { art: "excel", titel: "Teil 1: Tabelle anlegen", min: 13, blatt: 1,
        text: [
          "<ol><li>Neue Arbeitsmappe. Benenne das Blatt in „Fundkiste“ um.</li><li>Lass Zeile 1 frei. Schreib in A2 bis F2: Nummer, Gegenstand, Farbe, Fundort, Gefunden am, Abgeholt.</li><li>Fülle A3 bis A17 automatisch mit 1 bis 15.</li><li>Erfinde 15 Fundstücke. „Abgeholt“ bleibt leer.</li></ol>",
        ],
        hilfe: [
          "Blatt umbenennen: Doppelklick unten auf „Tabelle1“.",
          "Nummern: 1 und 2 tippen, beide markieren, bis Zeile 17 ziehen.",
          "Ideen: Mütze, Turnbeutel, Brotdose, Schlüssel, Regenschirm, Handschuh.",
        ],
      },
      { art: "excel", titel: "Teil 2: Tabelle gestalten", min: 12, info: "Hak auf dem Arbeitsblatt ab, was du geschafft hast.",
        text: [
          "<ol><li>Schreib in A1 „Fundkiste“ und verbinde A1 bis F1.</li><li>Gestalte Titel und Überschriften mit Farbe, Fettdruck und größerer Schrift.</li><li>Setze Rahmen um alle Zellen von A2 bis F17.</li><li>Passe Spaltenbreite und Zeilenhöhe an. Ein Doppelklick zwischen zwei Spaltenbuchstaben wählt die beste Breite.</li><li>Speichere die Datei in deinem IT-Ordner. Du brauchst sie vielleicht noch einmal.</li></ol>",
        ],
        hilfe: [
          "Markiere A1 bis F1 und klicke auf „Verbinden und zentrieren“.",
          "Markiere A2 bis F17 und wähle „Alle Rahmenlinien“.",
        ],
      },
      { art: "auftrag", titel: "Tauscht die Plätze", min: 4,
        liste: [
          "Setz dich an den Computer deiner Nachbarin oder deines Nachbarn.",
          "Finde in der fremden Tabelle in zehn Sekunden: Was wurde in der Turnhalle gefunden?",
          "Gebt euch je ein Lob und einen Verbesserungstipp.",
        ],
        hilfe: [
          "Satzanfänge: „Mir gefällt, dass …“, „Leichter lesbar wäre es, wenn …“",
        ],
      },
      { art: "finde", titel: "Was stimmt in dieser Fundliste nicht?", min: 4, info: "Klicke auf alles, was die Liste unübersichtlich macht.",
        teile: [
          ["Spalte A: 1, 2, 3, 5, 6", "Die Nummer 4 fehlt. Mit dem Ausfüllkästchen passiert das nicht."],
          ["Spalte B: Mütze, Schal, Trinkflasche", ""],
          ["Spalte C: blau, BLAU, bl.", "Immer gleich schreiben, sonst findet die Suche nur einen Teil."],
          ["Spalte D: Turnhalle, Mensa, Pausenhof", ""],
          ["Spalte E: 3. März, 04.03.27, gestern", "Ein Datum immer in derselben Form eintragen."],
          ["Überschrift über Spalte F fehlt", "Ohne Überschrift weiß niemand, was die Häkchen bedeuten."],
          ["Alle Zellen haben einen Rahmen", ""],
        ],
      },
      { art: "ordnen", titel: "Inhalt oder Format?", min: 3, gruppen: ["Inhalt", "Format"],
        dinge: [
          ["Das Wort „Mütze“", 0],
          ["Fettdruck", 1],
          ["Die Nummer 7", 0],
          ["Gelbe Füllfarbe", 1],
          ["Das Funddatum", 0],
          ["Rahmenlinie", 1],
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Wie viele Zellen hat der Bereich A3 bis F17?", "90", "6 Spalten mal 15 Zeilen sind 90 Zellen."],
          ["Was macht ein Doppelklick auf die Linie zwischen den Spaltenbuchstaben B und C?", ["Er löscht Spalte B", "*Er passt die Breite von B an den längsten Text an", "Er verbindet B und C"], "Das ist der schnellste Weg zu einer passenden Breite."],
          ["Du löschst eine Zelle mit der Entf-Taste. Was verschwindet?", ["*nur der Inhalt", "Inhalt und Farbe", "die ganze Zeile"], "Das Format bleibt. Deshalb haben leere Zellen manchmal noch eine Farbe."],
        ],
      },
      { art: "excel", titel: "Kalender für den März", zusatz: "Für Schnelle", loesung: "<p>Der 31. März 2027 steht in Zeile 33 und ist ein Mittwoch.</p>",
        text: [
          "<ol><li>Neues Blatt „März 2027“. Titel in A1, verbunden bis H1.</li><li>A3: „Mo“, B3: 1.3.2027. Fülle beide Spalten bis zum 31. März automatisch.</li><li>C2 bis H2: 14:00 bis 19:00, automatisch.</li><li>Färbe alle Wochenenden. Trag drei Termine ein.</li></ol>",
        ],
      },
    ],
  },

  // ---------- 6: Datentypen ----------
  {
    titel: "Datentypen", bild: "bilder/informatik/i16-6.svg", info: "Zahl, Text, Datum und Währung",
    arbeitsblatt: "IT-1-6-06", material: "Computer mit Excel und Tablet mit Stift",
    start: "Tippst du 12/3/27 ein, steht plötzlich etwas anderes da. Excel will dir helfen und rät, was du meinst. Heute lernst du, das zu steuern.",
    schritte: [
      { art: "excel", titel: "Beobachte genau", min: 5, info: "Tippe alles genau so ein, wie es dasteht. Schau dann, was in der Zelle erscheint.", datei: "IT-1-6-06", loesung: "<ol><li>A2: <b>12/3/27</b></li><li>B2: <b>Tierpark</b></li><li>C2: <b>7,5</b></li><li>A3: <b>4.6.27</b></li><li>B3: <b>3-Seen-Weg</b></li><li>C3: <b>12,5 €</b></li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Beobachte genau</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>A2: 12/3/27</li><li>B2: Tierpark</li><li>C2: 7,5</li><li>A3: 4.6.27</li><li>B3: 3-Seen-Weg</li><li>C3: 12,50 €</li></ol>",
        ],
        hilfe: [
          "Tippe Schrägstriche und Punkte genau so ab. Drücke nach jeder Eingabe Enter.",
        ],
      },
      { art: "blatt", titel: "Was ist passiert?", min: 4, loesung: "<p>a) Dort steht 12.03.2027. Excel hat ein Datum erkannt und einheitlich angezeigt.</p><p>b) 12,50 €: Man sieht die Einheit und immer zwei Stellen für die Cent.</p><p>c) Text steht links, Zahlen und Datum stehen rechts.</p>", blatt: 1,
        text: [
          "Beantworte die drei Fragen auf deinem Arbeitsblatt.",
        ],
        hilfe: [
          "Vergleiche: Was hast du getippt, und was steht jetzt da?",
          "Schau auch, ob der Inhalt links oder rechts in der Zelle steht.",
        ],
      },
      { art: "lies", titel: "Inhalt und Anzeige sind zweierlei", min: 3,
        text: [
          "In jeder Zelle steckt ein <b>Wert</b>. Wie er aussieht, bestimmt der <b>Datentyp</b>. In Excel heißt er auch Zahlenformat.",
          "Aus dem Wert 7,5 wird mit dem Datentyp <b>Währung</b> 7,50 €, mit <b>Prozent</b> 750 % und mit <b>Zahl</b> 7,50. Der Wert selbst bleibt immer gleich.",
          "Tippst du etwas ein, wählt Excel einen Datentyp aus. Meistens passt er, manchmal nicht.",
        ],
        hilfe: [
          "Die Zahl in der Zelle bleibt gleich. Der Datentyp ändert nur, wie sie aussieht: 7,5 oder 7,50 €.",
        ],
      },
      { art: "luecke", titel: "Was ist ein Datentyp?", min: 5, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Zellen haben nicht nur Schrift, Farbe und Rahmen, sondern auch einen [[Datentyp]]. Er legt fest, wie ein Wert [[angezeigt]] wird. Geldbeträge bekommen den Typ [[Währung]], ein Tag im Kalender den Typ [[Datum]]. Der [[Wert]] in der Zelle ändert sich dabei nicht.", blatt: 2 },
      { art: "paare", titel: "Datentyp und Anzeige", min: 3,
        paare: [
          ["Zahl", "19,90"],
          ["Währung", "19,90 €"],
          ["Prozent", "19 %"],
          ["Datum", "19.09.2027"],
          ["Uhrzeit", "19:09"],
        ],
      },
      { art: "excel", titel: "Der schnelle Weg", min: 5, info: "Markiere die Zellen. Die Auswahl der Datentypen steht auf „Start“ in der Gruppe „Zahl“.", datei: "IT-1-6-06", loesung: "<ol><li>B2 bis B4 markieren. Auf „Start“ in der Gruppe „Zahl“ „Währung“ wählen.</li><li>C2 bis C4 markieren. Auf „Start“ in der Gruppe „Zahl“ „Prozent“ wählen.</li><li>D2 bis D4 markieren. Auf „Start“ in der Gruppe „Zahl“ „Zahl“ wählen und mit „Dezimalstelle hinzufügen“ 3 Stellen einstellen.</li></ol>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Der schnelle Weg</b>.",
          "<ol><li>Zeige die Preise als Währung.</li><li>Zeige den Rabatt in Prozent.</li><li>Zeige das Gewicht als Zahl mit drei Nachkommastellen.</li></ol>",
        ],
        hilfe: [
          "Markiere zuerst nur B2 bis B4. Klicke dann auf „Start“ in das Auswahlfeld, in dem „Standard“ steht.",
          "Für mehr Stellen gibt es das Symbol mit den Nullen und dem Pfeil: „Dezimalstelle hinzufügen“.",
        ],
      },
      { art: "lies", titel: "Der ausführliche Weg", min: 2,
        text: [
          "Mehr Einstellungen bekommst du so: Zellen markieren, <b>Rechtsklick</b>, <b>„Zellen formatieren …“</b>. Im Fenster stehen links alle Kategorien.",
          "Dort legst du zum Beispiel fest, ob ein Datum als 12.03.2027, 12. März 2027 oder Freitag, 12. März 2027 erscheint.",
        ],
        hilfe: [
          "Rechtsklick auf die Zelle, dann „Zellen formatieren“. Dort findest du alle Datentypen.",
        ],
      },
      { art: "blatt", titel: "Alle Datentypen im Überblick", min: 9, loesung: "<p>Standard, Zahl, Währung, Buchhaltung, Datum, Uhrzeit, Prozent, Bruch, Wissenschaft, Text, Sonderformat, Benutzerdefiniert</p><p>Beispiele für 0,5: Prozent 50 %, Bruch 1/2, Uhrzeit 12:00.</p>", blatt: 3,
        text: [
          "Tippe in Excel in einige Zellen die Zahl 0,5. Öffne mit Rechtsklick „Zellen formatieren“.",
          "Schreib alle Datentypen auf dein Arbeitsblatt. Klicke jeden an, schau auf die Vorschau und notiere ein Beispiel.",
        ],
        hilfe: [
          "Die Liste steht im Fenster links. Klicke jede Zeile einmal an.",
          "Die Vorschau oben im Fenster zeigt dir gleich ein Beispiel.",
        ],
      },
      { art: "ordnen", titel: "Welcher Datentyp passt?", min: 3, gruppen: ["Zahl", "Währung", "Datum", "Text"],
        dinge: [
          ["Eintrittspreis", 1],
          ["Geburtstag", 2],
          ["Anzahl der Tore", 0],
          ["Telefonnummer", 3],
          ["Vorname", 3],
          ["Taschengeld", 1],
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["In der Zelle steht 0,25. Du wählst Prozent. Was siehst du?", "25 %~25", "0,25 ist dasselbe wie 25 Hundertstel, also 25 %."],
          ["Warum speichert man Telefonnummern als Text?", ["*Sonst verschwindet die Null am Anfang", "Text ist kleiner", "Zahlen kann man nicht drucken"], "Als Zahl würde aus 089 123 die 89 123."],
          ["Du änderst den Datentyp von Zahl auf Währung. Was passiert mit dem Wert?", ["Er wird gerundet", "*Er bleibt gleich", "Er wird gelöscht"], "Nur die Anzeige ändert sich."],
        ],
      },
      { art: "lies", titel: "Warum wird aus 3.5 der 3. Mai?", zusatz: "Für Schnelle",
        text: [
          "Bei uns trennt ein <b>Komma</b> die Nachkommastellen. Der Punkt gehört zum Datum. Tippst du 3.5, denkt Excel an den 3. Mai.",
          "Intern zählt Excel die Tage seit Anfang 1900. Tippe ein Datum ein und stell den Datentyp auf „Zahl“: Aus dem 1.1.2027 wird 46388. Deshalb kann Excel mit Tagen rechnen. Probier es aus: Wie viele Tage bist du alt?",
        ],
      },
      { art: "excel", titel: "Profi: Wie viele Tage noch?", info: "Excel kann mit einem Datum rechnen.", datei: "IT-1-6-06", loesung: "<ol><li>B3: <b>=B2-B1</b></li><li>B4: <b>=B3/7</b></li><li>Tippe das Datum mit Jahr ein, zum Beispiel 9.10.2027.</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B4?", "code": "15"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Wie viele Tage noch</b>.",
          "<ol><li>Schreib in B3 die Formel =B2-B1.</li><li>Teile in B4 die Tage durch 7.</li><li>Ändere B2 in das Datum deines Geburtstags. Wie viele Tage sind es?</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>B3: =B2-<i class=\"loch\"></i></li><li>B4: =<i class=\"loch\"></i>/7</li></ul>",
        ],
      },
    ],
  },

  // ---------- 7: Zellen formatieren ----------
  {
    titel: "Zellen formatieren", bild: "bilder/informatik/i16-7.svg", info: "Eigene Einheiten und saubere Zahlen",
    arbeitsblatt: "IT-1-6-07", material: "Computer mit Excel und Tablet mit Stift",
    start: "12 Stück, 3,50 kg, 80 km/h: Excel kennt diese Einheiten nicht. Du bringst sie ihm bei.",
    schritte: [
      { art: "memo", titel: "Datentypen wiederholen", min: 4,
        paare: [
          ["Währung", "4,20 €"],
          ["Prozent", "42 %"],
          ["Datum", "04.02.2027"],
          ["Uhrzeit", "04:20"],
          ["Bruch", "4 1/5"],
          ["Text", "042"],
        ],
      },
      { art: "lies", titel: "Eine eigene Einheit anhängen", min: 3,
        text: [
          "Schreibst du „12 Stück“ in eine Zelle, ist das für Excel ein <b>Text</b>. Damit kann es nicht rechnen.",
          "Besser: Schreib nur die Zahl 12 und lass Excel die Einheit anhängen. Rechtsklick, „Zellen formatieren“, <b>„Benutzerdefiniert“</b>. Bei „Typ“ gibst du einen Code ein:",
          "<div class=\"tabelle\"><table><thead><tr><th>Code</th><th>aus 12 wird</th></tr></thead><tbody><tr><td>0 \"Stück\"</td><td>12 Stück</td></tr><tr><td>0,00 \"kg\"</td><td>12,00 kg</td></tr></tbody></table></div>",
          "Die Nullen legen fest, wie viele Stellen erscheinen. Die Einheit steht in <b>Anführungszeichen</b>.",
        ],
        hilfe: [
          "Schreib nur die Zahl in die Zelle. Die Einheit hängt Excel an, wenn du ihm den Code gibst: 0 \"Stück\".",
        ],
      },
      { art: "paare", titel: "Welcher Code gehört dazu?", min: 3,
        paare: [
          ["5 Punkte", "0 \"Punkte\""],
          ["5,0 km", "0,0 \"km\""],
          ["5,00 Liter", "0,00 \"Liter\""],
          ["5 %", "0 %"],
          ["5,00 €", "0,00 €"],
        ],
      },
      { art: "excel", titel: "Einheiten anhängen", min: 5, info: "Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“. Gib den Code bei „Typ“ ein.", datei: "IT-1-6-07", loesung: "<ol><li>B2 bis B4 markieren. Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“, Typ: <b>0 \"Jahre\"</b></li><li>C2 bis C4 markieren. Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“, Typ: <b>0 \"kg\"</b></li><li>D2 bis D4 markieren. Rechtsklick, „Zellen formatieren“, „Benutzerdefiniert“, Typ: <b>0 \"km/h\"</b></li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Einheiten anhängen</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Hänge an das Alter die Einheit „Jahre“ an.</li><li>Hänge an das Gewicht „kg“ an.</li><li>Hänge an das Tempo „km/h“ an.</li></ol>",
        ],
        hilfe: [
          "Markiere B2 bis B4, dann Rechtsklick und „Zellen formatieren“.",
          "Links ganz unten steht „Benutzerdefiniert“. Lösche, was bei „Typ“ steht, und tippe 0 \"Jahre\".",
          "Die Anführungszeichen findest du über der Taste 2.",
        ],
      },
      { art: "excel", titel: "Übung: Tierheim", min: 10, datei: "IT-1-6-07", loesung: "<p>B: Datum. C: 0,0 \"kg\". D: Währung. E: 0 \"Portionen\". Bello kam am 17.03.2026, Rocky am 01.06.2026.</p>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Tierheim</b>.",
          "<ol><li>Zeige Spalte B als Datum an.</li><li>Hänge in Spalte C die Einheit „kg“ mit einer Nachkommastelle an.</li><li>Zeige Spalte D als Währung an.</li><li>Hänge in Spalte E „Portionen“ ohne Nachkommastelle an.</li><li>Verbinde den Titel A1 bis E1 und gestalte die Tabelle.</li></ol>",
        ],
        hilfe: [
          "Bearbeite immer nur eine Spalte und markiere nur die Zahlen, nicht die Überschrift.",
          "Eine Nachkommastelle heißt 0,0. Keine Nachkommastelle heißt 0.",
        ],
      },
      { art: "excel", titel: "Übung: Rekorde", min: 10, datei: "IT-1-6-07", loesung: "<p>B: 0,00 \"m\". C: 0,0 \"s\". D: 0 \"m\". E: Prozent. Der Durchschnitt bekommt dieselbe Einheit, also m.</p>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Rekorde</b>.",
          "<ol><li>Stell in Spalte B, C und D die Einheit aus der Überschrift ein und lösche sie dann aus der Überschrift.</li><li>In Spalte E steht ein Anteil. Zeige ihn in Prozent an.</li><li>Rechne in B8 den Durchschnitt nicht selbst aus. Schreib nur auf, welche Einheit er bekommt.</li></ol>",
        ],
        hilfe: [
          "Zähle bei den Weiten die Stellen hinter dem Komma: 4,62 braucht 0,00.",
          "Für den Anteil genügt der Datentyp „Prozent“.",
        ],
      },
      { art: "blatt", titel: "Fehler verstehen", min: 5, loesung: "<ul><li>######### : Die Spalte ist zu schmal für die Zahl. Zieh sie breiter.</li><li>03. Mai: Es wurde ein Punkt statt eines Kommas getippt. Format auf Standard stellen und 3,5 neu eintippen.</li><li>12 Stück links: Excel sieht einen Text. Nur 12 eintippen und die Einheit über das Format anhängen.</li><li>007: Die Zelle ist als Zahl formatiert. Erst den Datentyp Text wählen, dann tippen.</li></ul>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt stehen vier typische Pannen. Schreib zu jeder den Grund und die Lösung auf.",
        ],
        hilfe: [
          "Rauten bedeuten: Es ist zu wenig Platz.",
          "Ein Punkt gehört bei uns zum Datum, ein Komma zur Zahl.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["In B2 steht 8 mit dem Format 0 \"Punkte\". Welchen Wert hat die Zelle wirklich?", "8", "Die Einheit gehört nur zur Anzeige."],
          ["Welcher Code zeigt 3 als 3,0 Liter an?", ["0 \"Liter\"", "*0,0 \"Liter\"", "0,00 \"Liter\""], "Eine Null hinter dem Komma bedeutet eine Nachkommastelle."],
          ["Mit welchem Eintrag kann Excel weiterrechnen?", ["*250 mit dem Format 0 \"g\"", "250 g als Text getippt"], "Nur der erste Eintrag ist eine Zahl."],
          ["Eine Zelle zeigt lauter Rauten #####. Was hilft?", ["Zelle löschen", "*Spalte breiter machen", "Excel neu starten"], "Die Zahl passt nicht in die Spalte."],
        ],
      },
      { art: "auftrag", titel: "Eigene Formate erfinden", zusatz: "Für Schnelle",
        liste: [
          "Stell ein Format ein, das aus 7 „Klasse 7“ macht. Tipp: Der Text darf auch vor der Null stehen.",
          "Finde heraus, was der Code TTTT aus einem Datum macht.",
          "Probier #.##0 mit einer großen Zahl aus.",
        ],
      },
    ],
  },

  // ---------- 8: Formeln ----------
  {
    titel: "Formeln", bild: "bilder/informatik/i16-8.svg", info: "Excel rechnen lassen",
    arbeitsblatt: "IT-1-6-08", material: "Computer mit Excel und Tablet mit Stift",
    start: "Bis jetzt war Excel nur eine schöne Liste. Ab heute rechnet es für dich, und zwar schneller als jeder Taschenrechner.",
    schritte: [
      { art: "excel", titel: "Mit und ohne Gleichheitszeichen", min: 6, info: "Tippe alles genau so ein. Schreib auf dein Arbeitsblatt, was danach in den Zellen steht.", datei: "IT-1-6-08", loesung: "<ol><li>A1: <b>6</b></li><li>A2: <b>3</b></li><li>A3: <b>6+3</b></li><li>C1: <b>=6+3</b></li><li>C2: <b>=6*3</b></li><li>C3: <b>=A1+A2</b></li><li>C4: <b>=A1/A2</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in C4?", "code": "2"}, blatt: 1,
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Mit und ohne Gleichheitszeichen</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>A1: 6</li><li>A2: 3</li><li>A3: 6+3</li><li>C1: =6+3</li><li>C2: =6*3</li><li>C3: =A1+A2</li><li>C4: =A1/A2</li></ol>",
        ],
        hilfe: [
          "Tippe genau ab, auch das Gleichheitszeichen. Drücke nach jeder Eingabe Enter.",
          "Vergleiche A3 und C1. Welche Zelle rechnet?",
        ],
      },
      { art: "luecke", titel: "So funktionieren Formeln", min: 5, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "In Excel kann man [[Berechnungen]] durchführen lassen. Jede Formel beginnt mit einem [[Gleichheitszeichen]]. Statt fester Zahlen gibt man meist die [[Adressen]] der Zellen an. Das nennt man [[Zellbezug]]. Der Vorteil: Ändert man einen Wert, stimmt das [[Ergebnis]] sofort wieder.", stopp: "Besprecht den Lückentext in der Klasse.", blatt: 2 },
      { art: "paare", titel: "Rechenzeichen in Excel", min: 2,
        paare: [
          ["mal", "*"],
          ["geteilt durch", "/"],
          ["plus", "+"],
          ["minus", "-"],
          ["hoch", "^"],
        ],
      },
      { art: "blatt", titel: "Rechne wie Excel", min: 5, kontrolle: {"frage": "Kontrollzahl (Summe der vier Ergebnisse)", "code": "51"}, loesung: "<p>Fläche 20, Umfang 18, Rest 6, Hälfte 7. Zusammen 51. Kinokarten: =7*B1</p>", blatt: 3,
        text: [
          "Auf dem Arbeitsblatt stehen zwei kleine Tabellen mit Formeln. Trage ein, welche Werte Excel anzeigt.",
          "Zähle deine vier Ergebnisse zusammen. Das ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Ersetze jede Adresse durch die Zahl: B2 ist 5, B3 ist 4. Aus =B2*B3 wird 5 · 4.",
          "Rechne beim Umfang zuerst mal, dann plus.",
        ],
      },
      { art: "excel", titel: "Ändere die Werte", min: 4, info: "Gib zuerst die Formeln ein. Ändere danach Länge und Breite und beobachte.", datei: "IT-1-6-08", loesung: "<ol><li>B4: <b>=B2*B3</b></li><li>Der Umfang ist zweimal Länge plus zweimal Breite. B5: <b>=2*B2+2*B3</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B5?", "code": "18"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Ändere die Werte</b>.",
          "<ol><li>B4: Berechne die Fläche.</li><li>B5: Berechne den Umfang.</li></ol>",
        ],
        hilfe: [
          "Beginne mit =, klicke auf die Länge, tippe *, klicke auf die Breite, drücke Enter.",
          "So fangen die Formeln an:<ul><li>B4: =B2*<i class=\"loch\"></i></li><li>B5: =2*B2+2*<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "lies", titel: "Anklicken statt tippen", min: 2,
        text: [
          "Zellbezüge musst du nicht tippen. Schreib <b>=</b>, klicke auf die erste Zelle, tippe das <b>Rechenzeichen</b> und klicke auf die zweite Zelle. Mit <b>Enter</b> ist die Formel fertig.",
          "So vertippst du dich nicht. Excel färbt außerdem jede benutzte Zelle ein. Du siehst also sofort, ob du die richtige erwischt hast.",
          "Punkt vor Strich gilt auch hier. Klammern setzt du wie in Mathe.",
        ],
        hilfe: [
          "Tippe =, klicke eine Zelle an, tippe das Rechenzeichen, klicke die nächste Zelle an, drücke Enter.",
        ],
      },
      { art: "excel", titel: "Kiosk: Formeln durch Anklicken", min: 4, info: "Tippe nur =, * und +. Klicke die Zellen an.", datei: "IT-1-6-08", loesung: "<ol><li>D2: <b>=B2*C2</b></li><li>D3: <b>=B3*C3</b></li><li>D4: <b>=B4*C4</b></li><li>D5: <b>=D2+D3+D4</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D5?", "code": "33,8"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Kiosk Formeln durch Anklicken</b>.",
          "<ol><li>D2: Kosten der Brezeln</li><li>D3: Kosten für den Saft</li><li>D4: Kosten der Müslis</li><li>D5: alles zusammen</li></ol>",
        ],
        hilfe: [
          "Kosten sind Preis mal Anzahl.",
          "So geht D2: = tippen, B2 anklicken, * tippen, C2 anklicken, Enter.",
          "So fangen die Formeln an:<ul><li>D2: =B2*<i class=\"loch\"></i></li><li>D3: =B3*<i class=\"loch\"></i></li><li>D4: =B4*<i class=\"loch\"></i></li><li>D5: =D2+D3+<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "excel", titel: "In Excel: Kino und Taschengeld", min: 14, datei: "IT-1-6-08", loesung: "<ul><li>D4:D7: <b>=B4*C4</b> (nach unten oder rechts ziehen)</li><li>D9: <b>=D4+D5+D6+D7</b></li></ul><p>Taschengeld: E4 =B4+C4-D4. Garten: D4 =B4*C4 und E4 =2*B4+2*C4.</p>", kontrolle: {"frage": "Kontrollzahl: Was steht auf dem Blatt „Kino“ in D9? (ohne €)", "code": "220,3"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Kino</b>.",
          "<ol><li>Blatt „Kino“: Berechne in den gelben Zellen die Kosten jeder Zeile und die Summe. Richtige Zellen werden grün.</li><li>Blatt „Taschengeld“: Berechne für jeden Monat, was übrig bleibt.</li><li>Blatt „Garten“: Berechne Flächen und Umfänge.</li><li>Ändere danach einen Preis und beobachte, was passiert.</li></ol>",
        ],
        hilfe: [
          "Überlege zuerst mit echten Zahlen: 14 Karten zu 8,50 €. Welche Rechnung ist das?",
          "Schreib die Formel nur in die erste gelbe Zelle und zieh sie nach unten.",
          "So fangen die Formeln an:<ul><li>D4: =B4*<i class=\"loch\"></i></li><li>D9: =D4+D5+D6+<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Welche Eingabe rechnet Excel aus?", ["A1+A2", "*=A1+A2", "Summe A1 A2"], "Ohne Gleichheitszeichen ist es nur Text."],
          ["A1 ist 10, A2 ist 4. Was ergibt =A1-A2*2?", "2", "Punkt vor Strich: 4 · 2 = 8, dann 10 − 8 = 2."],
          ["Warum schreibt man =B2*C2 und nicht =0,9*12?", ["Es sieht besser aus", "*Bei neuen Werten stimmt das Ergebnis automatisch"], "Die Formel holt sich immer den aktuellen Inhalt der Zellen."],
        ],
      },
      { art: "excel", titel: "Der Kassenbon", info: "Hier brauchst du mehrere Rechenarten.", datei: "IT-1-6-08", loesung: "<ol><li>B4: <b>=B2-B3</b></li><li>B6: <b>=B5-B4</b></li><li>B7: <b>=B4/4</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B7?", "code": "3,35"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Der Kassenbon</b>.",
          "<ol><li>B4: Betrag nach Abzug des Gutscheins</li><li>B6: Rückgeld</li><li>B7: Betrag pro Person</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>B4: =B2-<i class=\"loch\"></i></li><li>B6: =B5-<i class=\"loch\"></i></li><li>B7: =<i class=\"loch\"></i>/4</li></ul>",
        ],
      },
    ],
  },

  // ---------- 9: Wiederholung ----------
  {
    titel: "Wiederholung", bild: "bilder/informatik/i16-9.svg", info: "Alles bis zu den Formeln",
    arbeitsblatt: "IT-1-6-09", material: "Computer mit Excel und Tablet mit Stift",
    start: "Halbzeit! Heute findest du heraus, was schon sitzt und was du noch einmal üben solltest.",
    schritte: [
      { art: "memo", titel: "Begriffe", min: 4,
        paare: [
          ["B7", "Adresse einer Zelle"],
          ["=A1*2", "Formel"],
          ["19,90 €", "Währung"],
          ["0 \"Stück\"", "eigenes Format"],
          ["Ausfüllkästchen", "setzt Reihen fort"],
          ["Namenfeld", "zeigt die Adresse"],
        ],
      },
      { art: "excel", titel: "Gestalten und ausfüllen", min: 6, datei: "IT-1-6-09", loesung: "<ol><li>A1 bis B1 markieren. Auf „Start“ wählst du „Verbinden und zentrieren“ und „Fett“ (F).</li><li>A3: Montag. Am Ausfüllkästchen bis A7 ziehen.</li><li>B3: 10, darunter 15. Beide Zellen markieren und am Ausfüllkästchen bis B7 ziehen.</li><li>A2 bis B7 markieren. Auf „Start“ wählst du „Alle Rahmenlinien“.</li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Gestalten und ausfüllen</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Titel verbinden und fett machen</li><li>A3 bis A7: Wochentage ausfüllen</li><li>B3 bis B7: jeden Tag 5 Bahnen mehr</li><li>Rahmen um A2 bis B7</li></ol>",
        ],
        hilfe: [
          "Für die Bahnen stehen schon zwei Startwerte da. Markiere beide und zieh.",
        ],
      },
      { art: "blatt", titel: "Dein Wiederholungsblatt", min: 11, loesung: "<ul><li>1: a) Namenfeld, b) Bearbeitungsleiste</li><li>2: a) automatisch ausfüllen, b) Spaltenbreite ändern</li><li>3: Währung, Prozent, Datum</li><li>4: =B1*C1, =B2*C2, =B2-B1, =C1+C2</li><li>5: 12, 16, 20 und Fr, Sa, So und 40, 35, 30</li></ul>", blatt: 1,
        text: [
          "Bearbeite das Arbeitsblatt alleine und ohne Hilfe.",
          "Vergleiche danach mit der Lösung und verbessere in einer anderen Farbe.",
        ],
        hilfe: [
          "Frage 1: Die Adresse steht links oben, die Formel rechts daneben.",
          "Frage 4: In B steht der Preis, in C die Anzahl. Kosten sind Preis mal Anzahl.",
          "Frage 5: Schau auf den Abstand zwischen den ersten zwei Werten.",
        ],
      },
      { art: "finde", titel: "Welche Eingaben sind falsch?", min: 4, info: "Die Preise stehen in B2 bis B4, die Mengen in C2 bis C4.",
        teile: [
          ["=B2*C2", ""],
          ["B3*C3", "Das Gleichheitszeichen fehlt."],
          ["=B4xC4", "Mal schreibt man in Excel mit einem Stern: *"],
          ["=(B2+B3)/2", ""],
          ["=2B+C3", "Eine Adresse beginnt mit dem Buchstaben: B2"],
          ["=B2:C2", "Der Doppelpunkt teilt nicht. Geteilt schreibt man mit /."],
          ["=C2+C3+C4", ""],
        ],
      },
      { art: "excel", titel: "Klassenkasse", min: 7, info: "Rechne mit Formeln. Klicke die Zellen an.", datei: "IT-1-6-09", loesung: "<ol><li>D2: <b>=B2*C2</b>, dann am Ausfüllkästchen bis D4 ziehen</li><li>D5: <b>=D2+D3+D4</b></li><li>D7: <b>=D5-D6</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D7?", "code": "86,5"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Klassenkasse</b>.",
          "<ol><li>D2 bis D4: Einnahme jeder Sorte</li><li>D5: alle Einnahmen</li><li>D7: Gewinn nach Abzug der Zutaten</li></ol>",
        ],
        hilfe: [
          "Einnahme ist Preis mal Anzahl. Gewinn ist Summe minus Zutaten.",
          "So fangen die Formeln an:<ul><li>D2: =B2*<i class=\"loch\"></i></li><li>D5: =D2+D3+<i class=\"loch\"></i></li><li>D7: =D5-<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Quiz", min: 5,
        aufgaben: [
          ["Welche Adresse hat die Zelle zwei Spalten rechts von B4?", "D4", "B, C, D: zwei Schritte nach rechts."],
          ["Welche Formel berechnet den Mittelwert von A1 und A2?", ["=A1+A2/2", "*=(A1+A2)/2"], "Ohne Klammer würde nur A2 geteilt."],
          ["Startwerte 12 und 9. Welche Zahl steht in der vierten Zelle?", "3", "12, 9, 6, 3."],
          ["In A1 steht 4, in B1 =A1*5. Du änderst A1 in 6. Was zeigt B1?", "30", "6 · 5 = 30, die Formel rechnet sofort neu."],
          ["Eine Zelle zeigt 40 %. Welcher Wert steckt darin?", "0,4", "40 % sind 40 Hundertstel."],
        ],
      },
      { art: "blatt", titel: "Wie sicher bist du?", min: 5, blatt: 2,
        text: [
          "Kreuze auf dem Arbeitsblatt an, wie sicher du dich fühlst.",
          "Geh dann zu dem Kapitel zurück, das du noch üben möchtest.",
        ],
        hilfe: [
          "Schau in deine Arbeitsblätter. Wo hast du viel verbessert? Das übst du noch einmal.",
        ],
      },
      { art: "excel", titel: "Knobelei: Sparschwein", info: "Finde eine Formel, die du nach unten ziehen kannst.", datei: "IT-1-6-09", loesung: "<ol><li>Rechne immer mit der Zelle darüber. B3: <b>=B2+4</b>, dann am Ausfüllkästchen bis B7 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B7?", "code": "28"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Knobelei Sparschwein</b>.",
          "<ol><li>Jede Woche kommen 4 Euro dazu. Fülle B3 bis B7.</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>B3: =<i class=\"loch\"></i>+4</li></ul>",
        ],
      },
    ],
  },

  // ---------- 10: Die Funktion SUMME ----------
  {
    titel: "Die Funktion SUMME", bild: "bilder/informatik/i16-10.svg", info: "Viele Zahlen auf einmal addieren",
    arbeitsblatt: "IT-1-6-10", material: "Computer mit Excel und Tablet mit Stift",
    start: "=B2+B3+B4+B5+B6+B7+B8 … Das geht auch kürzer. Viel kürzer.",
    schritte: [
      { art: "excel", titel: "Der mühsame Weg", min: 4, info: "Addiere die sechs Werte mit Pluszeichen.", datei: "IT-1-6-10", loesung: "<ol><li>B8: <b>=B2+B3+B4+B5+B6+B7</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B8?", "code": "319"},
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Der mühsame Weg</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>B8: Addiere alle Flaschen aus B2 bis B7.</li></ol>",
        ],
        hilfe: [
          "Beginne mit =, klicke B2 an, tippe +, klicke B3 an und so weiter bis B7.",
          "So fangen die Formeln an:<ul><li>B8: =B2+B3+B4+B5+B6+<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "lies", titel: "Funktionen sind fertige Helfer", min: 3,
        text: [
          "Für häufige Rechnungen hat Excel <b>Funktionen</b> eingebaut. Die bekannteste heißt <b>SUMME</b>. Statt vieler Pluszeichen schreibst du:",
          "<p class=\"gross-text\"><b>=SUMME(B2:B7)</b></p>",
          "Zuerst das Gleichheitszeichen, dann der Name, dann runde Klammern. In den Klammern stehen die <b>Argumente</b>: Damit soll die Funktion rechnen.",
          "Der <b>Doppelpunkt</b> bedeutet „bis“: alle Zellen von B2 bis B7. Das <b>Semikolon</b> trennt einzelne Zellen: =SUMME(B2;B5;B7) addiert nur diese drei.",
        ],
        hilfe: [
          "=SUMME(B2:B7) heißt: Zähle alles von B2 bis B7 zusammen. Der Doppelpunkt bedeutet „bis“.",
        ],
      },
      { art: "luecke", titel: "So ist eine Funktion aufgebaut", min: 5, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Eine Funktion beginnt wie jede Formel mit einem [[Gleichheitszeichen]]. Danach kommen der [[Name]] der Funktion und runde [[Klammern]]. Darin stehen die [[Argumente]]. Ein [[Doppelpunkt]] zwischen zwei Adressen bedeutet „bis“. Einzelne Zellen trennt man mit einem [[Semikolon]].", stopp: "Besprecht den Lückentext in der Klasse.", blatt: 1 },
      { art: "paare", titel: "Welche Zellen sind gemeint?", min: 3,
        paare: [
          ["=SUMME(A1:A4)", "A1, A2, A3 und A4"],
          ["=SUMME(A1;A4)", "nur A1 und A4"],
          ["=SUMME(A1:C1)", "A1, B1 und C1"],
          ["=SUMME(A1:B2)", "A1, B1, A2 und B2"],
        ],
      },
      { art: "excel", titel: "Kürzer geht es nicht", min: 5, info: "Tippe =SUMME( und zieh dann mit der Maus über die Zellen. Schließe mit einer Klammer.", datei: "IT-1-6-10", loesung: "<ol><li>B5: <b>=SUMME(B2:B4)</b>, dann am Ausfüllkästchen bis C5 ziehen</li><li>D2: <b>=SUMME(B2:C2)</b>, dann am Ausfüllkästchen bis D4 ziehen</li><li>D5: <b>=SUMME(D2:D4)</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D5?", "code": "45"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Kürzer geht es nicht</b>.",
          "<ol><li>B5 und C5: Tore jeder Runde</li><li>D2 bis D4: Tore jeder Person</li><li>D5: alle Tore</li></ol>",
        ],
        hilfe: [
          "Tippe =SUMME( und zieh mit gedrückter Maustaste über die Zahlen. Dann ) und Enter.",
          "Nimm nur die Zahlen, nicht die Überschrift.",
          "So fangen die Formeln an:<ul><li>B5: =SUMME(B2:<i class=\"loch\"></i>)</li><li>D2: =SUMME(B2:<i class=\"loch\"></i>)</li><li>D5: =SUMME(D2:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "blatt", titel: "Bereiche erkennen", min: 4, kontrolle: {"frage": "Kontrollzahl", "code": "40"}, loesung: "<p>A: 3 + 2 + 4 + 1 = 10. B: 2 + 4 + 1 + 3 = 10. C: 6 + 5 + 9 = 20. Zusammen 40.</p>", blatt: 2,
        text: [
          "Male die Bereiche auf dem Arbeitsblatt in drei Farben aus und berechne die Summen im Kopf.",
          "Addiere deine drei Ergebnisse. Das ist die Kontrollzahl.",
        ],
        hilfe: [
          "Doppelpunkt: alle Zellen dazwischen. Semikolon: nur die genannten Zellen.",
          "C1:D2 ist ein kleines Quadrat aus vier Zellen.",
        ],
      },
      { art: "excel", titel: "In Excel: Pausenverkauf", min: 15, datei: "IT-1-6-10", loesung: "<ul><li>F4:F8: <b>=SUMME(B4:E4)</b> (nach unten oder rechts ziehen)</li><li>B9:E9: <b>=SUMME(B4:B8)</b> (nach unten oder rechts ziehen)</li><li>F9: <b>=SUMME(F4:F8)</b></li></ul><p>Handykosten: D4 =B4*C4, D9 =SUMME(D4:D7), D10 =D9-B10.</p>", kontrolle: {"frage": "Kontrollzahl: Was steht in F9?", "code": "528"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Pausenverkauf</b>.",
          "<ol><li>Berechne die Summe jedes Tages (Spalte F) und jeder Ware (Zeile 9).</li><li>Berechne in F9 die Gesamtzahl.</li><li>Blatt „Handykosten“: Hier brauchst du Summe, Mal und Minus.</li><li>Tipp: Die Tastenkombination Alt und = fügt die Summe automatisch ein.</li></ol>",
        ],
        hilfe: [
          "Zeile 4: Addiere von Brezel bis Müsli, also B4 bis E4.",
          "Zieh die fertige Formel mit dem Ausfüllkästchen weiter.",
          "So fangen die Formeln an:<ul><li>F4: =SUMME(B4:<i class=\"loch\"></i>)</li><li>B9: =SUMME(B4:<i class=\"loch\"></i>)</li><li>F9: =SUMME(F4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Was ergibt =SUMME(3;4;5)?", "12", "3 + 4 + 5 = 12."],
          ["Wie viele Zellen addiert =SUMME(B2:B11)?", "10", "Von 2 bis 11 sind es 10 Zeilen."],
          ["Welche Schreibweise ist richtig?", ["*=SUMME(A1:A9)", "SUMME=(A1:A9)", "=SUMME A1:A9"], "Gleichheitszeichen, Name, Klammern."],
          ["A1 bis A3 enthalten 5, 0 und 7. Was ergibt =SUMME(A1:A3)*2?", "24", "5 + 0 + 7 = 12, mal 2 ist 24."],
        ],
      },
      { art: "excel", titel: "Haushaltsbuch", info: "Nutze SUMME mit mehreren Bereichen.", datei: "IT-1-6-10", loesung: "<ol><li>B5: <b>=SUMME(B2:B4)</b>, dann am Ausfüllkästchen bis D5 ziehen</li><li>B6: <b>=SUMME(B2;B4)</b>, dann am Ausfüllkästchen bis D6 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D6?", "code": "368"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Haushaltsbuch</b>.",
          "<ol><li>Zeile 5: Ausgaben jedes Monats</li><li>Zeile 6: Ausgaben ohne Miete, mit Semikolon</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>B5: =SUMME(B2:<i class=\"loch\"></i>)</li><li>B6: =SUMME(B2;<i class=\"loch\"></i>)</li></ul>",
        ],
      },
    ],
  },

  // ---------- 11: Weitere Funktionen ----------
  {
    titel: "Weitere Funktionen", bild: "bilder/informatik/i16-11.svg", info: "ANZAHL, MITTELWERT, MIN und MAX",
    arbeitsblatt: "IT-1-6-11", material: "Computer mit Excel und Tablet mit Stift",
    start: "Wer hat am weitesten geworfen? Wie viel Schlaf bekommst du im Durchschnitt? Vier kleine Funktionen kennen die Antwort.",
    schritte: [
      { art: "excel", titel: "Drei Funktionen im Vergleich", min: 5, info: "Achte darauf, was mit den leeren Zellen passiert.", datei: "IT-1-6-11", loesung: "<ol><li>D2: <b>=SUMME(B2:B6)</b></li><li>D3: <b>=ANZAHL(B2:B6)</b></li><li>D4: <b>=MITTELWERT(B2:B6)</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D4?", "code": "7,5"},
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Drei Funktionen im Vergleich</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>D2: Summe der Stunden</li><li>D3: =ANZAHL(B2:B6)</li><li>D4: =MITTELWERT(B2:B6)</li></ol>",
        ],
        hilfe: [
          "Alle drei Formeln haben denselben Bereich: B2:B6. Nur der Name ändert sich.",
          "So fangen die Formeln an:<ul><li>D2: =SUMME(B2:<i class=\"loch\"></i>)</li><li>D3: =ANZAHL(B2:<i class=\"loch\"></i>)</li><li>D4: =MITTELWERT(B2:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "luecke", titel: "Merke dir die Funktionen", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Die Funktion [[SUMME]] addiert alle Werte. [[ANZAHL]] zählt, in wie vielen Zellen eine Zahl steht. [[MITTELWERT]] berechnet den [[Durchschnitt]]. Leere Zellen werden dabei [[übersprungen]].", blatt: 1 },
      { art: "excel", titel: "Der kleinste und der größte Wert", min: 4, info: "Auch negative Zahlen sind dabei.", datei: "IT-1-6-11", loesung: "<ol><li>D2: <b>=MIN(B2:B8)</b></li><li>D3: <b>=MAX(B2:B8)</b></li><li>D4: <b>=D3-D2</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D4?", "code": "11"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Temperaturen</b>.",
          "<ol><li>D2: kleinster Wert mit MIN</li><li>D3: größter Wert mit MAX</li><li>D4: Unterschied zwischen beiden</li></ol>",
        ],
        hilfe: [
          "MIN ist die kleinste Zahl, MAX die größte. Bei Minusgraden ist die kälteste Temperatur die kleinste Zahl.",
          "So fangen die Formeln an:<ul><li>D2: =MIN(B2:<i class=\"loch\"></i>)</li><li>D3: =MAX(B2:<i class=\"loch\"></i>)</li><li>D4: =D3-<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "paare", titel: "Welche Funktion hilft?", min: 3,
        paare: [
          ["Wie viele haben abgegeben?", "ANZAHL"],
          ["Wie weit war der beste Wurf?", "MAX"],
          ["Welche Zeit war die schnellste?", "MIN"],
          ["Wie viel Geld ist es insgesamt?", "SUMME"],
          ["Welche Note ist der Durchschnitt?", "MITTELWERT"],
        ],
      },
      { art: "blatt", titel: "Rechne ohne Excel", min: 6, kontrolle: {"frage": "Kontrollzahl (Summe der fünf Ergebnisse)", "code": "29,2"}, loesung: "<p>Summe 16, Anzahl 5, Mittelwert 16 : 5 = 3,2, Minimum 0, Maximum 5. Zusammen 29,2.</p><p>Die leere Zelle zählt nicht mit, die 0 schon. Sie drückt den Durchschnitt nach unten.</p>", blatt: 2,
        text: [
          "Fülle die Tabelle auf dem Arbeitsblatt aus. Rechne im Kopf.",
          "Addiere die fünf Ergebnisse. Das ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Leere Felder lässt du weg, die 0 zählt mit.",
          "Mittelwert: Summe geteilt durch Anzahl.",
        ],
      },
      { art: "excel", titel: "In Excel: Sporttag", min: 16, datei: "IT-1-6-11", loesung: "<ul><li>B11:D11: <b>=ANZAHL(B4:B9)</b> (nach unten oder rechts ziehen)</li><li>B12:D12: <b>=SUMME(B4:B9)</b> (nach unten oder rechts ziehen)</li><li>B13:D13: <b>=MITTELWERT(B4:B9)</b> (nach unten oder rechts ziehen)</li><li>B14:D14: <b>=MIN(B4:B9)</b> (nach unten oder rechts ziehen)</li><li>B15:D15: <b>=MAX(B4:B9)</b> (nach unten oder rechts ziehen)</li></ul><p>Bücherei: B11 =MITTELWERT(B4:B9), B12 =MAX(B4:B9), B13 =MIN(B4:B9). Wetter: E4 =MIN(B4:D4), F4 =MAX(B4:D4), G4 =MITTELWERT(B4:D4).</p>", kontrolle: {"frage": "Kontrollzahl: Mittelwert der Liegestütze (D13)", "code": "21,8"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Sporttag</b>.",
          "<ol><li>Blatt „Sporttag“: Berechne für jede Disziplin die fünf Kennzahlen.</li><li>Blatt „Bücherei“: Finde den Mittelwert, das dickste und das dünnste Buch.</li><li>Blatt „Wetter“: Berechne die Werte für jeden Monat in Spalte E bis G.</li><li>Zieh fertige Formeln nach rechts oder unten weiter.</li></ol>",
        ],
        hilfe: [
          "Schreib nur Spalte B fertig. Markiere dann B11 bis B15 und zieh nach rechts.",
          "Der Bereich ist immer B4:B9.",
          "So fangen die Formeln an:<ul><li>B11: =ANZAHL(B4:<i class=\"loch\"></i>)</li><li>B12: =SUMME(B4:<i class=\"loch\"></i>)</li><li>B13: =MITTELWERT(B4:<i class=\"loch\"></i>)</li><li>B14: =MIN(B4:<i class=\"loch\"></i>)</li><li>B15: =MAX(B4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["In A1 bis A4 stehen 2, 4, nichts und 6. Was ergibt =ANZAHL(A1:A4)?", "3", "Die leere Zelle wird nicht gezählt."],
          ["Und was ergibt =MITTELWERT(A1:A4)?", "4", "(2 + 4 + 6) : 3 = 4."],
          ["Welche Funktion findet die schnellste Laufzeit?", ["*MIN", "MAX", "ANZAHL"], "Schnell bedeutet wenig Zeit, also der kleinste Wert."],
          ["Was ergibt =MAX(-8;-3;-12)?", "-3", "Auf dem Zahlenstrahl liegt −3 am weitesten rechts."],
        ],
      },
      { art: "excel", titel: "Punkte und Noten", info: "Verbinde Funktionen miteinander.", datei: "IT-1-6-11", loesung: "<ol><li>E2: <b>=MITTELWERT(B2:D2)</b>, dann am Ausfüllkästchen bis E4 ziehen</li><li>B5: <b>=MAX(B2:B4)</b>, dann am Ausfüllkästchen bis D5 ziehen</li><li>B6: <b>=MAX(B2:B4)-MIN(B2:B4)</b>, dann am Ausfüllkästchen bis D6 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D6?", "code": "6"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Punkte und Noten</b>.",
          "<ol><li>E2 bis E4: Durchschnitt jeder Person</li><li>Zeile 5: bestes Ergebnis jedes Tests</li><li>Zeile 6: Abstand zwischen bestem und schwächstem Ergebnis</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>E2: =MITTELWERT(B2:<i class=\"loch\"></i>)</li><li>B5: =MAX(B2:<i class=\"loch\"></i>)</li><li>B6: =MAX(B2:B4)-MIN(B2:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
    ],
  },

  // ---------- 12: Diagramme ----------
  {
    titel: "Diagramme", bild: "bilder/informatik/i16-12.svg", info: "Zahlen sichtbar machen",
    arbeitsblatt: "IT-1-6-12", material: "Computer mit Excel und Tablet mit Stift",
    start: "Eine Tabelle mit hundert Zahlen liest niemand gern. Ein gutes Diagramm versteht man in drei Sekunden.",
    schritte: [
      { art: "paare", titel: "Kennst du diese Diagramme?", min: 3, bilder: true,
        paare: [
          ["<img src=\"bilder/informatik/i16-dia-saeule.svg\" alt=\"\" style=\"width:100%;max-width:210px;display:block\">", "Säulendiagramm"],
          ["<img src=\"bilder/informatik/i16-dia-linie.svg\" alt=\"\" style=\"width:100%;max-width:210px;display:block\">", "Liniendiagramm"],
          ["<img src=\"bilder/informatik/i16-dia-kreis.svg\" alt=\"\" style=\"width:100%;max-width:210px;display:block\">", "Kreisdiagramm"],
          ["<img src=\"bilder/informatik/i16-dia-balken.svg\" alt=\"\" style=\"width:100%;max-width:210px;display:block\">", "Balkendiagramm"],
        ],
      },
      { art: "lies", titel: "Welches Diagramm wofür?", min: 2,
        text: [
          "<b>Säulen und Balken</b> vergleichen Werte miteinander. Balken passen gut, wenn die Beschriftungen lang sind.",
          "Eine <b>Linie</b> zeigt, wie sich etwas im Lauf der Zeit verändert.",
          "Ein <b>Kreis</b> zeigt Anteile an einem Ganzen. Er eignet sich nur, wenn alle Teile zusammen 100 % ergeben.",
        ],
        hilfe: [
          "Vergleichen: Säulen. Verlauf über die Zeit: Linie. Teile vom Ganzen: Kreis.",
        ],
      },
      { art: "ordnen", titel: "Such das passende Diagramm aus", min: 3, gruppen: ["Säulen", "Linie", "Kreis"],
        dinge: [
          ["Temperatur von Montag bis Sonntag", 1],
          ["Tore der fünf besten Spielerinnen", 0],
          ["So verbringst du 24 Stunden am Tag", 2],
          ["Einwohner von vier Städten", 0],
          ["Deine Schuhgröße in den letzten zehn Jahren", 1],
          ["Anteile der Stimmen bei der Klassensprecherwahl", 2],
        ],
      },
      { art: "blatt", titel: "Diagrammarten", min: 5, loesung: "<ul><li>Säulendiagramm: Werte vergleichen</li><li>Liniendiagramm: zeitlicher Verlauf</li><li>Kreisdiagramm: Anteile an einem Ganzen</li><li>Balkendiagramm: Werte vergleichen, vor allem bei langen Namen</li></ul>", blatt: 1,
        text: [
          "Schreib zu jedem der vier Diagramme den Namen auf und wofür man es einsetzt.",
          "Finde zu jeder Art ein eigenes Beispiel.",
        ],
        hilfe: [
          "Säulen stehen, Balken liegen.",
          "Frag dich: Wird verglichen, geht es um die Zeit oder um Anteile?",
        ],
      },
      { art: "paare", titel: "Die Teile eines Diagramms", min: 4, bild: "bilder/informatik/i16-dia-aufbau.svg", alt: "Säulendiagramm mit den Nummern 1 bis 6",
        paare: [
          ["1", "Diagrammtitel"],
          ["2", "Gitternetzlinie"],
          ["3", "Datenbeschriftung"],
          ["4", "Achsenbeschriftung"],
          ["5", "Achsentitel"],
          ["6", "Legende"],
        ],
      },
      { art: "excel", titel: "Dein erstes Diagramm", min: 4, info: "Markiere immer Beschriftungen und Zahlen zusammen.", datei: "IT-1-6-12", loesung: "<ol><li>A2 bis B6 markieren, „Einfügen“, Säulendiagramm.</li><li>Diagramm anklicken, Registerkarte „Diagrammentwurf“, „Diagrammtyp ändern“, „Kreis“.</li></ol><img src=\"bilder/informatik/i16-dia-tiere.svg\" alt=\"Haustiere in der 8a\" style=\"width:100%;max-width:320px;display:block\"><p>Beide sind möglich. Die Säulen zeigen Unterschiede genauer, der Kreis zeigt die Anteile an der Klasse.</p>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Dein erstes Diagramm</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Markiere A2 bis B6 und füge ein Säulendiagramm ein.</li><li>Klicke auf das Diagramm und wähle „Diagrammtyp ändern“: Kreisdiagramm. Welches ist hier besser?</li></ol>",
        ],
        hilfe: [
          "Markiere mit gedrückter Maustaste von A2 bis B6. Die Überschrift lässt du weg.",
          "Dann „Einfügen“ und auf das Symbol mit den Säulen klicken.",
        ],
      },
      { art: "excel", titel: "In Excel: Diagramm erstellen", min: 10, datei: "IT-1-6-12", loesung: "<p>So kann dein Diagramm aussehen:<img src=\"bilder/informatik/i16-dia-weg.svg\" alt=\"So kommen wir zur Schule\" style=\"width:100%;max-width:320px;display:block\"></p>", kontrolle: {"frage": "Kontrollzahl: Wie viele Kinder wurden insgesamt gefragt?", "code": "28"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Schulweg</b>.",
          "<ol><li>Markiere A3 bis B8 und wähle „Einfügen“, dann ein Säulendiagramm.</li><li>Ändere den Titel in „So kommen wir zur Schule“.</li><li>Klicke auf das Plus neben dem Diagramm und schalte die Datenbeschriftungen ein.</li><li>Lösche die Legende. Sie hilft hier nicht.</li></ol>",
        ],
        hilfe: [
          "Das Plus erscheint rechts neben dem Diagramm, sobald du es anklickst.",
          "Legende löschen: anklicken und Entf drücken.",
        ],
      },
      { art: "excel", titel: "In Excel: Linie und Kreis", min: 8, datei: "IT-1-6-12", loesung: "<p>Klima:<img src=\"bilder/informatik/i16-dia-klima.svg\" alt=\"Temperaturen in München\" style=\"width:100%;max-width:320px;display:block\"> Tag: Schlafen macht 38 % aus.</p>", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Klima</b>.",
          "<ol><li>Blatt „Klima“: Erstelle ein Liniendiagramm mit den Temperaturen von München.</li><li>Gib beiden Achsen einen Titel: „Monat“ und „Temperatur in °C“.</li><li>Blatt „Tag“: Erstelle ein Kreisdiagramm und zeige die Prozentwerte an.</li></ol>",
        ],
        hilfe: [
          "Achsentitel schaltest du über das Plus neben dem Diagramm ein.",
          "Prozent im Kreis: Plus, „Datenbeschriftungen“, „Weitere Optionen“, „Prozentsatz“.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Du willst zeigen, wie dein Taschengeld aufgeteilt ist. Welches Diagramm passt?", ["Liniendiagramm", "*Kreisdiagramm", "Säulendiagramm"], "Es geht um Anteile an einem Ganzen."],
          ["Welcher Teil erklärt, was die Farben bedeuten?", ["*Legende", "Achse", "Titel"], "Bei nur einer Farbe kann man die Legende weglassen."],
          ["Du änderst eine Zahl in der Tabelle. Was macht das Diagramm?", ["Nichts", "*Es passt sich sofort an", "Es verschwindet"], "Das Diagramm ist mit den Zellen verbunden."],
        ],
      },
      { art: "auftrag", titel: "Diagramme, die täuschen", zusatz: "Für Schnelle",
        liste: [
          "Klicke in Excel doppelt auf die senkrechte Achse und stell das Minimum auf 2.",
          "Wie wirken die Unterschiede jetzt?",
          "Suche im Internet ein Diagramm, dessen Achse nicht bei 0 beginnt. Was will es vermutlich zeigen?",
        ],
      },
      { art: "excel", titel: "Profi: Zwei Klassen vergleichen", info: "Ein Diagramm mit zwei Datenreihen", datei: "IT-1-6-12", loesung: "<ol><li>„Einfügen“, Säulendiagramm. Jede Klasse bekommt eine eigene Farbe.</li><li>Die Legende zeigt, welche Farbe zu welcher Klasse gehört. Hier brauchst du sie.</li><li>Registerkarte „Diagrammentwurf“. Vorher standen die Klassen nebeneinander, jetzt die Fächer einer Klasse.</li></ol>", zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Zwei Klassen vergleichen</b>.",
          "<ol><li>Markiere A1 bis C5 und füge ein Säulendiagramm ein.</li><li>Gib den Titel „Lieblingsfächer“ ein und prüfe die Legende.</li><li>Klicke auf „Zeile/Spalte wechseln“. Was vergleicht das Diagramm jetzt?</li></ol>",
        ],
      },
    ],
  },

  // ---------- 13: Gemischte Übungen ----------
  {
    titel: "Gemischte Übungen", bild: "bilder/informatik/i16-13.svg", info: "Formate, Formeln, Funktionen",
    arbeitsblatt: "IT-1-6-13", material: "Computer mit Excel und Tablet mit Stift",
    start: "Heute gibt es nichts Neues. Du zeigst, was du schon kannst, und findest sogar Fehler in fremden Tabellen.",
    schritte: [
      { art: "excel", titel: "Aufwärmen", min: 5, info: "Von allem etwas.", datei: "IT-1-6-13", loesung: "<ol><li>B6: <b>=SUMME(B2:B5)</b></li><li>B7: <b>=MITTELWERT(B2:B5)</b></li><li>B8: <b>=MAX(B2:B5)</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B8?", "code": "160"},
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Aufwärmen</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>B6: Summe</li><li>B7: Mittelwert</li><li>B8: bester Wert</li></ol>",
        ],
        hilfe: [
          "SUMME addiert, MITTELWERT ist der Durchschnitt, MAX ist der größte Wert. Der Bereich ist B2:B5.",
          "So fangen die Formeln an:<ul><li>B6: =SUMME(B2:<i class=\"loch\"></i>)</li><li>B7: =MITTELWERT(B2:<i class=\"loch\"></i>)</li><li>B8: =MAX(B2:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "Blatt 1: Radtour", min: 7, datei: "IT-1-6-13", loesung: "<ul><li>E4:E7: <b>=C4-B4</b> (nach unten oder rechts ziehen)</li><li>D9: <b>=SUMME(D4:D7)</b></li><li>D10: <b>=MITTELWERT(D4:D7)</b></li><li>D11: <b>=MAX(D4:D7)</b></li></ul>", kontrolle: {"frage": "Kontrollzahl: Mittelwert der Kilometer", "code": "50"}, blatt: 1, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Radtour</b>.",
          "<ol><li>Berechne die Fahrzeit jeder Etappe (Ankunft minus Abfahrt).</li><li>Berechne Summe und Mittelwert der Kilometer.</li><li>Finde die längste Etappe.</li><li>Hänge an die Kilometer die Einheit „km“ an.</li></ol>",
        ],
        hilfe: [
          "Fahrzeit ist Ankunft minus Abfahrt.",
          "Die Einheit km hängst du mit 0 \"km\" an.",
          "So fangen die Formeln an:<ul><li>E4: =C4-<i class=\"loch\"></i></li><li>D9: =SUMME(D4:<i class=\"loch\"></i>)</li><li>D10: =MITTELWERT(D4:<i class=\"loch\"></i>)</li><li>D11: =MAX(D4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "Blatt 2: Grillfest", min: 7, datei: "IT-1-6-13", loesung: "<ul><li>D4:D8: <b>=B4*C4</b> (nach unten oder rechts ziehen)</li><li>D10: <b>=SUMME(D4:D8)</b></li><li>D11: <b>=D10/C11</b></li></ul>", kontrolle: {"frage": "Kontrollzahl: Gesamtkosten in D10 (ohne €)", "code": "93,35"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Grillfest</b>.",
          "<ol><li>Berechne für jede Ware die Kosten.</li><li>Berechne die Gesamtkosten in D10.</li><li>Es kommen 24 Gäste. Berechne in D11 die Kosten pro Gast.</li><li>Zeige alle Beträge als Währung an.</li></ol>",
        ],
        hilfe: [
          "Kosten sind Preis mal Menge. Pro Gast heißt: durch 24 teilen. Die 24 steht in C11.",
          "So fangen die Formeln an:<ul><li>D4: =B4*<i class=\"loch\"></i></li><li>D10: =SUMME(D4:<i class=\"loch\"></i>)</li><li>D11: =D10/<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "excel", titel: "Blatt 3: Umfrage", min: 7, datei: "IT-1-6-13", loesung: "<ul><li>B9: <b>=SUMME(B4:B8)</b></li><li>C4: <b>=B4/B9</b></li><li>C5: <b>=B5/B9</b></li><li>C6: <b>=B6/B9</b></li><li>C7: <b>=B7/B9</b></li><li>C8: <b>=B8/B9</b></li></ul><p>Gut passt ein Kreisdiagramm, weil es um Anteile geht:<img src=\"bilder/informatik/i16-dia-fach.svg\" alt=\"Lieblingsfächer der 8b\" style=\"width:100%;max-width:360px;display:block\"></p>", kontrolle: {"frage": "Kontrollzahl: Summe der Stimmen in B9", "code": "25"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Umfrage</b>.",
          "<ol><li>Berechne die Summe aller Stimmen in B9.</li><li>Berechne den Anteil jeder Antwort: Stimmen geteilt durch alle Stimmen. Zeige ihn in Prozent.</li><li>Erstelle ein passendes Diagramm mit Titel.</li></ol>",
        ],
        hilfe: [
          "Anteil ist Stimmen geteilt durch alle Stimmen. Alle Stimmen stehen in B9.",
          "Zeig den Anteil danach mit dem Datentyp „Prozent“ an.",
          "So fangen die Formeln an:<ul><li>B9: =SUMME(B4:<i class=\"loch\"></i>)</li><li>C4: =B4/<i class=\"loch\"></i></li><li>C5: =B5/<i class=\"loch\"></i></li><li>C6: =B6/<i class=\"loch\"></i></li><li>C7: =B7/<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "excel", titel: "Blatt 4: Fehlersuche", min: 7, datei: "IT-1-6-13", loesung: "<ul><li>D4:D7: <b>=B4*C4</b> (nach unten oder rechts ziehen)</li><li>D9: <b>=SUMME(D4:D7)</b></li><li>D10: <b>=MITTELWERT(D4:D7)</b></li><li>D11: <b>=MAX(D4:D7)</b></li></ul><p>D4 war plus statt mal, D5 nahm die falsche Menge, D7 rechnete mit fester Zahl, die Summe vergaß Zeile 7, der Mittelwert teilte durch 3 statt 4, und statt MAX stand dort MIN.</p>", kontrolle: {"frage": "Kontrollzahl: verbesserte Summe in D9 (ohne €)", "code": "151,7"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Fehlersuche</b>.",
          "<ol><li>In den roten Zellen stehen Formeln mit Fehlern. Finde und verbessere sie. Richtige Zellen werden grün.</li><li>Tipp: Klicke die Zelle an und schau in die Bearbeitungsleiste.</li></ol>",
        ],
        hilfe: [
          "Vergleiche jede Formel mit der Zeile darüber. Eine Formel ist von Anfang an richtig.",
          "Schau genau hin: falsches Rechenzeichen? falsche Zeile? feste Zahl? falsche Funktion?",
          "So fangen die Formeln an:<ul><li>D4: =B4*<i class=\"loch\"></i></li><li>D9: =SUMME(D4:<i class=\"loch\"></i>)</li><li>D10: =MITTELWERT(D4:<i class=\"loch\"></i>)</li><li>D11: =MAX(D4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Fehlermeldungen und Formeln", min: 6,
        aufgaben: [
          ["Welche Formel zählt, wie viele Zellen in A1 bis A20 eine Zahl enthalten?", ["=SUMME(A1:A20)", "*=ANZAHL(A1:A20)", "=ZAHL(A1:A20)"], "ANZAHL zählt, SUMME addiert."],
          ["B1 enthält 80 und C1 enthält 200. Welcher Anteil in Prozent ist =B1/C1?", "40 %~40", "80 : 200 = 0,4 = 40 %."],
          ["Eine Zelle zeigt #DIV/0!. Was ist passiert?", ["*Es wurde durch 0 oder eine leere Zelle geteilt", "Die Spalte ist zu schmal", "Die Formel ist zu lang"], "Teilen durch 0 geht auch in Excel nicht."],
          ["Eine Zelle zeigt #NAME?. Woran liegt das meistens?", ["*Der Name der Funktion ist falsch geschrieben", "Die Datei hat keinen Namen"], "Zum Beispiel =SUME(A1:A5)."],
        ],
      },
      { art: "blatt", titel: "Das nehme ich mit", min: 4,
        text: [
          "Vervollständige dein Protokoll auf dem Arbeitsblatt.",
          "Such dir das Blatt mit den meisten Schwierigkeiten aus und erkläre es jemandem.",
        ],
        hilfe: [
          "Nimm das Blatt, bei dem du am längsten gebraucht hast.",
        ],
      },
      { art: "auftrag", titel: "Baue eine Fehlertabelle", zusatz: "Für Schnelle",
        liste: [
          "Erstelle eine kleine Tabelle mit fünf Formeln.",
          "Baue in drei davon absichtlich Fehler ein.",
          "Tausche mit jemandem, der auch schon fertig ist.",
        ],
      },
      { art: "excel", titel: "Profi: Lohnt die Monatskarte?", info: "Rechne nach, bevor du kaufst.", datei: "IT-1-6-13", loesung: "<ol><li>B4: <b>=B1*B3</b></li><li>B5: <b>=B4-B2</b></li><li>B6: <b>=B2/B1</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B6?", "code": "29"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Lohnt die Monatskarte</b>.",
          "<ol><li>B4: Kosten, wenn du jede Fahrt einzeln bezahlst</li><li>B5: So viel sparst du mit der Monatskarte</li><li>B6: Bei wie vielen Fahrten kostet beides gleich viel?</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>B4: =B1*<i class=\"loch\"></i></li><li>B5: =B4-<i class=\"loch\"></i></li><li>B6: =B2/<i class=\"loch\"></i></li></ul>",
        ],
      },
    ],
  },

  // ---------- 14: Relative Zellbezüge ----------
  {
    titel: "Relative Zellbezüge", bild: "bilder/informatik/i16-14.svg", info: "Formeln kopieren",
    arbeitsblatt: "IT-1-6-14", material: "Computer mit Excel und Tablet mit Stift",
    start: "Eine Formel schreiben, zwanzigmal benutzen: Heute lernst du den wichtigsten Trick der ganzen Tabellenkalkulation.",
    schritte: [
      { art: "excel", titel: "Was weißt du noch?", min: 4, info: "Verwende für jede Zelle eine andere Funktion.", datei: "IT-1-6-14", loesung: "<ol><li>B3: <b>=SUMME(A1:C1)</b></li><li>B4: <b>=MITTELWERT(A1:C1)</b></li><li>B5: <b>=ANZAHL(A1:C1)</b></li><li>B6: <b>=MIN(A1:C1)</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B6?", "code": "2"},
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Was weißt du noch</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>B3: Summe der drei Zahlen</li><li>B4: Durchschnitt</li><li>B5: Anzahl</li><li>B6: kleinster Wert</li></ol>",
        ],
        hilfe: [
          "Der Bereich ist immer A1:C1. Du brauchst SUMME, MITTELWERT, ANZAHL und MIN.",
          "So fangen die Formeln an:<ul><li>B3: =SUMME(A1:<i class=\"loch\"></i>)</li><li>B4: =MITTELWERT(A1:<i class=\"loch\"></i>)</li><li>B5: =ANZAHL(A1:<i class=\"loch\"></i>)</li><li>B6: =MIN(A1:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "Eine Formel für alle", min: 5, info: "Schreib die Formel nur in D2. Zieh dann am Ausfüllkästchen nach unten und klicke danach jede Zelle an.", datei: "IT-1-6-14", loesung: "<ol><li>D2: <b>=B2+C2</b>, dann am Ausfüllkästchen bis D5 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D5?", "code": "318"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Eine Formel für alle</b>.",
          "<ol><li>D2: Miete plus Heizung, dann bis D5 ziehen</li></ol>",
        ],
        hilfe: [
          "Schreib in D2: Miete plus Heizung. Dann unten rechts am Kästchen ziehen.",
          "Klicke danach D3 an und lies die Formel oben in der Bearbeitungsleiste.",
          "So fangen die Formeln an:<ul><li>D2: =B2+<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "blatt", titel: "Was ist mit der Formel passiert?", min: 5, loesung: "<p>a) =B3+C3, =B4+C4, =B5+C5</p><p>b) Die Zeilennummern werden jedes Mal um 1 größer. Die Buchstaben bleiben gleich.</p><p>c) Aus =B2+B3 wird =C2+C3. Jetzt ändern sich die Buchstaben.</p>", blatt: 1,
        text: [
          "Klicke in Excel nacheinander die Zellen D2 bis D5 an und schreib die Formeln auf.",
          "Beschreibe, was sich ändert.",
        ],
        hilfe: [
          "Vergleiche nur die Zahlen: D2 hat B2 und C2. Was hat D3?",
        ],
      },
      { art: "luecke", titel: "Relative Zellbezüge", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Kopiert man eine Formel nach unten, erhöht sich die [[Zeilennummer]] in jeder Adresse um eins. Kopiert man sie nach rechts, rückt der [[Spaltenbuchstabe]] weiter. Die Adressen [[wandern]] also mit. Man nennt sie deshalb [[relative]] Zellbezüge.", stopp: "Vergleicht den Lückentext in der Klasse.", blatt: 2 },
      { art: "tabelle", titel: "Welche Formel entsteht?", min: 4, info: "In C4 steht =A2+B3*2. Sie wird kopiert. Trage die neue Formel ein.", kopf: ["kopiert nach", "neue Formel"], breit: true,
        zeilen: [
          ["C5", "[[=A3+B4*2]]"],
          ["C6", "[[=A4+B5*2]]"],
          ["D4", "[[=B2+C3*2]]"],
          ["D5", "[[=B3+C4*2]]"],
        ],
      },
      { art: "excel", titel: "Nach rechts und nach unten", min: 5, info: "Zwei Formeln genügen für alle gelben Zellen.", datei: "IT-1-6-14", loesung: "<ol><li>E2: <b>=SUMME(B2:D2)</b>, dann am Ausfüllkästchen bis E5 ziehen</li><li>B5: <b>=SUMME(B2:B4)</b>, dann am Ausfüllkästchen bis D5 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D5?", "code": "11"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Nach rechts und nach unten</b>.",
          "<ol><li>E2: Tore von Lina, dann bis E5 ziehen</li><li>B5: Tore im September, dann bis D5 ziehen</li></ol>",
        ],
        hilfe: [
          "Eine Zeile zusammenzählen: B2 bis D2. Eine Spalte zusammenzählen: B2 bis B4.",
          "So fangen die Formeln an:<ul><li>E2: =SUMME(B2:<i class=\"loch\"></i>)</li><li>B5: =SUMME(B2:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "In Excel: Schmuckladen", min: 12, datei: "IT-1-6-14", loesung: "<ul><li>E4:E8: <b>=C4*D4</b> (nach unten oder rechts ziehen)</li><li>C10: <b>=SUMME(C4:C8)</b></li><li>E10: <b>=SUMME(E4:E8)</b></li></ul><p>Die Summe der Einzelpreise sagt nichts aus, weil jede Ware verschieden oft bestellt wurde. Kilometer: D4 =C4-B4 nach unten, B9 bis D9 mit SUMME.</p>", kontrolle: {"frage": "Kontrollzahl: Gesamtpreis in E10 (ohne €)", "code": "764,1"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Schmuckladen</b>.",
          "<ol><li>Berechne in E4 den Gesamtpreis und zieh die Formel nach unten.</li><li>Berechne in C10 die Summe und zieh sie nach rechts bis E10.</li><li>Lösche dann die Summe in D10 wieder. Warum ist sie sinnlos?</li><li>Blatt „Kilometer“: Berechne die gefahrenen Kilometer und die Summen mit so wenig Formeln wie möglich.</li></ol>",
        ],
        hilfe: [
          "Gesamtpreis ist Anzahl mal Einzelpreis.",
          "Kilometer: Stand am Abend minus Stand am Morgen.",
          "So fangen die Formeln an:<ul><li>E4: =C4*<i class=\"loch\"></i></li><li>C10: =SUMME(C4:<i class=\"loch\"></i>)</li><li>E10: =SUMME(E4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["In B5 steht =B3+B4. Du kopierst nach C5. Welche Formel steht dort?", "=C3+C4", "Nach rechts ändern sich die Buchstaben."],
          ["In E2 steht =C2*D2. Welche Formel steht nach dem Ziehen in E7?", "=C7*D7", "Fünf Zeilen weiter unten: Aus 2 wird 7."],
          ["Wie viele Formeln musst du selbst tippen, um 200 Zeilen mit =B2*C2 auszurechnen?", "1", "Eine Formel, dann ziehen oder doppelklicken."],
          ["Eine kopierte Formel zeigt #BEZUG!. Was ist los?", ["*Die Adresse ist aus der Tabelle hinausgewandert", "Die Zelle ist zu schmal"], "Wandert A1 nach links oder oben, gibt es die Zelle nicht mehr."],
        ],
      },
      { art: "excel", titel: "Kontostand", info: "Der neue Stand braucht den alten.", datei: "IT-1-6-14", loesung: "<ol><li>D3: <b>=D2+B3-C3</b>, dann am Ausfüllkästchen bis D6 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D6?", "code": "37"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Kontostand</b>.",
          "<ol><li>D3 bis D6: alter Stand plus Einnahme minus Ausgabe</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>D3: =D2+B3-<i class=\"loch\"></i></li></ul>",
        ],
      },
    ],
  },

  // ---------- 15: Training: Tabellen ----------
  {
    titel: "Training: Tabellen", bild: "bilder/informatik/i16-15.svg", info: "Vier Tabellen im Alltag",
    arbeitsblatt: "IT-1-6-15", material: "Computer mit Excel und Tablet mit Stift",
    start: "Übung macht schnell. Vier Tabellen warten auf dich, jede ein bisschen anders.",
    schritte: [
      { art: "memo", titel: "Fehlermeldungen und Zeichen", min: 4,
        paare: [
          ["#DIV/0!", "durch 0 geteilt"],
          ["#NAME?", "Funktion falsch geschrieben"],
          ["#####", "Spalte zu schmal"],
          ["#WERT!", "mit Text gerechnet"],
          ["#BEZUG!", "Zelle gibt es nicht mehr"],
          ["Alt und =", "Summe einfügen"],
        ],
      },
      { art: "excel", titel: "Blatt 1: Eisdiele", min: 8, datei: "IT-1-6-15", loesung: "<ul><li>D4:D8: <b>=B4*C4</b> (nach unten oder rechts ziehen)</li><li>D10: <b>=SUMME(D4:D8)</b></li><li>D11: <b>=MITTELWERT(D4:D8)</b></li><li>D12: <b>=MAX(D4:D8)</b></li></ul>", kontrolle: {"frage": "Kontrollzahl: Summe in D10 (ohne €)", "code": "1300,9"}, blatt: 1,
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Eisdiele</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Berechne die Einnahmen jeder Sorte.</li><li>Berechne Summe, Mittelwert und den besten Wert.</li><li>Schreib jede Formel nur einmal und zieh sie weiter.</li></ol>",
        ],
        hilfe: [
          "Einnahme ist Kugeln mal Preis. Unten brauchst du SUMME, MITTELWERT und MAX.",
          "So fangen die Formeln an:<ul><li>D4: =B4*<i class=\"loch\"></i></li><li>D10: =SUMME(D4:<i class=\"loch\"></i>)</li><li>D11: =MITTELWERT(D4:<i class=\"loch\"></i>)</li><li>D12: =MAX(D4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "Blatt 2: Fußballtabelle", min: 8, datei: "IT-1-6-15", loesung: "<ul><li>G4:G8: <b>=SUMME(B4:D4)</b> (nach unten oder rechts ziehen)</li><li>H4:H8: <b>=B4*3+C4</b> (nach unten oder rechts ziehen)</li><li>I4:I8: <b>=E4-F4</b> (nach unten oder rechts ziehen)</li></ul><p>Alle Klassen haben 8 Spiele. Die 8b führt mit 18 Punkten.</p>", kontrolle: {"frage": "Kontrollzahl: Punkte der 8b", "code": "18"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Fußball</b>.",
          "<ol><li>Punkte: 3 für jeden Sieg, 1 für jedes Unentschieden.</li><li>Tordifferenz: Tore minus Gegentore.</li><li>Spiele: Siege, Unentschieden und Niederlagen zusammen.</li></ol>",
        ],
        hilfe: [
          "Punkte: Siege mal 3 plus Unentschieden.",
          "Differenz: Tore minus Gegentore.",
          "So fangen die Formeln an:<ul><li>G4: =SUMME(B4:<i class=\"loch\"></i>)</li><li>H4: =B4*3+<i class=\"loch\"></i></li><li>I4: =E4-<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "excel", titel: "Blatt 3: Handyzeit", min: 8, datei: "IT-1-6-15", loesung: "<ul><li>F4:F10: <b>=SUMME(B4:E4)</b> (nach unten oder rechts ziehen)</li><li>G4:G10: <b>=F4/60</b> (nach unten oder rechts ziehen)</li><li>B11:F11: <b>=MITTELWERT(B4:B10)</b> (nach unten oder rechts ziehen)</li></ul>", kontrolle: {"frage": "Kontrollzahl: Summe am Samstag (F9)", "code": "213"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Handyzeit</b>.",
          "<ol><li>Berechne für jeden Tag die Summe der Minuten.</li><li>Berechne in Zeile 11 für jede App den Mittelwert.</li><li>Rechne in G4 bis G10 die Summe in Stunden um (geteilt durch 60, zwei Nachkommastellen).</li></ol>",
        ],
        hilfe: [
          "Summe von Chat bis Musik, also B4 bis E4. Eine Stunde hat 60 Minuten.",
          "So fangen die Formeln an:<ul><li>F4: =SUMME(B4:<i class=\"loch\"></i>)</li><li>G4: =<i class=\"loch\"></i>/60</li><li>B11: =MITTELWERT(B4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "Blatt 4: Kinderturnen", min: 8, datei: "IT-1-6-15", loesung: "<ul><li>B14: <b>=ANZAHL(C4:C12)</b></li><li>B15: <b>=SUMME(C4:C12)</b></li><li>B16: <b>=MITTELWERT(B4:B12)</b></li></ul>", kontrolle: {"frage": "Kontrollzahl: Einnahmen in B15 (ohne €)", "code": "72"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Kinderturnen</b>.",
          "<ol><li>Zähle in B14, wie viele Kinder bezahlt haben.</li><li>Berechne in B15 die Einnahmen.</li><li>Berechne in B16 das Durchschnittsalter mit einer Nachkommastelle.</li><li>Gestalte die Tabelle und setze Rahmen.</li></ol>",
        ],
        hilfe: [
          "Wer bezahlt hat, bei dem steht in Spalte C eine Zahl. ANZAHL zählt genau diese Zellen.",
          "So fangen die Formeln an:<ul><li>B14: =ANZAHL(C4:<i class=\"loch\"></i>)</li><li>B15: =SUMME(C4:<i class=\"loch\"></i>)</li><li>B16: =MITTELWERT(B4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Kurz geprüft", min: 4,
        aufgaben: [
          ["Welche Formel vergibt 3 Punkte pro Sieg (B4) und 1 Punkt pro Unentschieden (C4)?", ["=B4+C4*3", "*=B4*3+C4", "=(B4+C4)*3"], "Nur die Siege werden mal 3 genommen."],
          ["45 Minuten stehen in A1. Was ergibt =A1/60?", "0,75", "45 : 60 = 0,75 Stunden."],
          ["Warum zählt ANZAHL leere Zellen nicht mit?", ["*Weil dort keine Zahl steht", "Weil sie weiß sind"], "Praktisch, um zu sehen, wer schon bezahlt hat."],
        ],
      },
      { art: "blatt", titel: "Rückblick", min: 3,
        text: [
          "Fülle das Protokoll auf dem Arbeitsblatt fertig aus.",
          "Welche Tabelle ging am schnellsten? Woran lag das?",
        ],
        hilfe: [
          "Satzanfänge: „Am schnellsten ging …, weil …“, „Beim nächsten Mal achte ich auf …“",
        ],
      },
      { art: "auftrag", titel: "Sortieren", zusatz: "Für Schnelle",
        liste: [
          "Öffne noch einmal das Blatt „Fußball“ und markiere A3 bis I8.",
          "Wähle „Daten“, „Sortieren“ und sortiere nach Punkten, größte zuerst.",
          "Zwei Klassen mit gleichen Punkten? Füge die Tordifferenz als zweite Ebene hinzu.",
        ],
      },
      { art: "excel", titel: "Profi: Notenschnitt", info: "So rechnet deine Lehrkraft den Durchschnitt einer Arbeit aus.", datei: "IT-1-6-15", loesung: "<ol><li>C2: <b>=A2*B2</b>, dann am Ausfüllkästchen bis C7 ziehen</li><li>B8: <b>=SUMME(B2:B7)</b>, dann am Ausfüllkästchen bis C8 ziehen</li><li>B9: <b>=C8/B8</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in B9?", "code": "2,84"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Notenschnitt</b>.",
          "<ol><li>C2 bis C7: Note mal Anzahl</li><li>B8 und C8: Summen</li><li>B9: Durchschnitt der Arbeit</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>C2: =A2*<i class=\"loch\"></i></li><li>B8: =SUMME(B2:<i class=\"loch\"></i>)</li><li>B9: =C8/<i class=\"loch\"></i></li></ul>",
        ],
      },
    ],
  },

  // ---------- 16: Absolute Zellbezüge ----------
  {
    titel: "Absolute Zellbezüge", bild: "bilder/informatik/i16-16.svg", info: "Das Dollarzeichen",
    arbeitsblatt: "IT-1-6-16", material: "Computer mit Excel und Tablet mit Stift",
    start: "Manchmal soll eine Adresse beim Kopieren gerade nicht mitwandern. Dann nagelst du sie fest: mit einem Dollarzeichen.",
    schritte: [
      { art: "tabelle", titel: "Weißt du es noch?", min: 3, info: "Die Formel wird kopiert. Wie heißt sie dann?", kopf: ["Formel", "steht in", "kopiert nach", "neue Formel"], breit: true,
        zeilen: [
          ["=A2+B2", "C2", "C3", "[[=A3+B3]]"],
          ["=C5-C6", "C7", "D7", "[[=D5-D6]]"],
          ["=SUMME(B2:B8)", "B9", "C9", "[[=SUMME(C2:C8)]]"],
        ],
      },
      { art: "excel", titel: "Hier geht etwas schief", min: 4, info: "Eine Karte kostet 7 Euro. Schreib in C4 die Formel =B4*B1 und zieh sie bis C6. Schau dir die Ergebnisse an.", datei: "IT-1-6-16", loesung: "<ol><li>C4: <b>=B4*B1</b>, dann am Ausfüllkästchen bis C6 ziehen</li><li>In C5 steht <b>=B5*B2</b>, aber B2 ist leer. In C6 steht <b>=B6*B3</b>, und in B3 steht ein Text. Deshalb erscheint #WERT!.</li></ol>",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Hier geht etwas schief</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Schreib in C4 =B4*B1 und zieh die Formel bis C6.</li><li>Klicke auf C5 und C6. Welche Zellen benutzt die Formel dort?</li></ol>",
        ],
        hilfe: [
          "Mach alles genau wie beschrieben, auch wenn es falsch aussieht. Das ist Absicht.",
        ],
      },
      { art: "lies", titel: "Festnageln mit $", min: 3,
        text: [
          "Beim Ziehen wird aus =B4*B1 in der nächsten Zeile =B5*<b>B2</b>. In B2 steht aber nichts. Der Preis ist weg!",
          "Die Lösung: Ein <b>Dollarzeichen</b> vor Buchstabe und Zahl hält die Adresse fest. Aus B1 wird <b>$B$1</b>. Diese Adresse bleibt beim Kopieren immer gleich. Das ist ein <b>absoluter Zellbezug</b>.",
          "Tipp: Klicke in der Formel auf die Adresse und drücke <b>F4</b>. Excel setzt die Dollarzeichen für dich.",
        ],
        hilfe: [
          "Ein Dollarzeichen ist wie ein Nagel. $B$1 bleibt beim Ziehen immer B1.",
        ],
      },
      { art: "excel", titel: "Jetzt richtig", min: 5, info: "Der Preis steht in B1. Halte ihn mit $B$1 fest.", datei: "IT-1-6-16", loesung: "<ol><li>C4: <b>=B4*$B$1</b>, dann am Ausfüllkästchen bis C6 ziehen</li><li>Der ermäßigte Preis ist $B$1-$B$2. Setze eine Klammer. D4: <b>=B4*($B$1-$B$2)</b>, dann am Ausfüllkästchen bis D6 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D6?", "code": "132"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Jetzt richtig</b>.",
          "<ol><li>C4 bis C6: Karten mal Preis</li><li>D4 bis D6: Karten mal ermäßigter Preis</li></ol>",
        ],
        hilfe: [
          "Klicke in der Formel auf B1 und drücke F4. Dann erscheinen die Dollarzeichen.",
          "In der Mitte steht der Preis minus Rabatt in Klammern.",
          "So fangen die Formeln an:<ul><li>C4: =B4*<i class=\"loch\"></i></li><li>D4: =B4*($B$1-<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "luecke", titel: "Das bewirkt das Dollarzeichen", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Ein Dollarzeichen vor dem Buchstaben hält die [[Spalte]] fest. Ein Dollarzeichen vor der Zahl hält die [[Zeile]] fest. Stehen beide davor, zum Beispiel $B$6, ändert sich beim Kopieren [[nichts]]. Das nennt man [[absoluten]] Zellbezug.", stopp: "Vergleicht den Lückentext in der Klasse.", blatt: 1 },
      { art: "tabelle", titel: "Mit und ohne Dollar", min: 4, info: "Die Formel steht in D2. Wie heißt sie nach dem Kopieren?", kopf: ["Formel in D2", "nach D3", "nach E2"], breit: true,
        zeilen: [
          ["=A2*$B$1", "[[=A3*$B$1]]", "[[=B2*$B$1]]"],
          ["=$A2+B2", "[[=$A3+B3]]", "[[=$A2+C2]]"],
          ["=A$1+C2", "[[=A$1+C3]]", "[[=B$1+D2]]"],
        ],
      },
      { art: "blatt", titel: "Klassenfahrt planen", min: 5, kontrolle: {"frage": "Kontrollzahl: Ergebnis in C6 (ohne €)", "code": "156"}, loesung: "<p>a) =B4*$B$1</p><p>b) =B6*$B$1, also 6 · 26 = 156 €</p><p>c) In C5 stünde =B5*B2. B2 ist leer, das Ergebnis wäre 0.</p>", blatt: 2,
        text: [
          "Bearbeite die Aufgabe zur Klassenfahrt auf dem Arbeitsblatt.",
          "Die Kontrollzahl ist das Ergebnis in C6.",
        ],
        hilfe: [
          "Kosten für alle sind Preis pro Kind mal Anzahl der Kinder.",
          "Die Anzahl steht immer in B1. Diese Adresse darf nicht wandern.",
        ],
      },
      { art: "excel", titel: "In Excel: Umrechnen und Lohn", min: 13, datei: "IT-1-6-16", loesung: "<ul><li>B11:C11: <b>=SUMME(B6:B10)</b> (nach unten oder rechts ziehen)</li><li>C6:C10: <b>=B6*$B$3</b> (nach unten oder rechts ziehen)</li></ul><p>Ferienjob: B6 =B5*$B$3 nach rechts ziehen, B8 =SUMME(B6:F6). Anteile: C4 =B4/$B$9 nach unten ziehen.</p>", kontrolle: {"frage": "Kontrollzahl: Summe in C11 beim Kurs 0,95 (ohne CHF)", "code": "51,3"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Umrechnung</b>.",
          "<ol><li>Blatt „Umrechnung“: Rechne alle Preise in Schweizer Franken um. Der Kurs steht in B3. Benutze nur eine Formel und zieh sie.</li><li>Ändere den Kurs auf 1,10. Was passiert?</li><li>Blatt „Ferienjob“: Berechne den Tageslohn in Zeile 6 mit einer Formel nach rechts und den Wochenlohn in B8.</li><li>Blatt „Anteile“: Berechne, wie viel Prozent jede Ausgabe ausmacht.</li></ol>",
        ],
        hilfe: [
          "Frag dich bei jeder Formel: Welche Zahl gilt für alle Zeilen? Diese Adresse bekommt Dollarzeichen.",
          "Umrechnung: Preis mal Kurs. Lohn: Stunden mal Stundenlohn.",
          "So fangen die Formeln an:<ul><li>B11: =SUMME(B6:<i class=\"loch\"></i>)</li><li>C6: =B6*<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["In C2 steht =A2*$E$1. Welche Formel steht nach dem Ziehen in C5?", "=A5*$E$1", "Nur A2 wandert mit, $E$1 bleibt."],
          ["Welche Taste setzt die Dollarzeichen?", "F4", "F4 schaltet zwischen allen vier Varianten um."],
          ["Wann brauchst du einen absoluten Bezug?", ["Immer beim Addieren", "*Wenn alle Zeilen denselben Wert aus einer Zelle benutzen", "Wenn Geld vorkommt"], "Das Dollarzeichen hat nichts mit der Währung zu tun."],
        ],
      },
      { art: "excel", titel: "Das kleine Einmaleins", info: "Eine einzige Formel füllt die ganze Tabelle. Zieh sie erst nach rechts, dann nach unten.", datei: "IT-1-6-16", loesung: "<ol><li>Halte bei der ersten Zahl die Spalte fest und bei der zweiten die Zeile. B2: <b>=$A2*B$1</b>, dann erst nach rechts bis F2 und danach nach unten bis F6 ziehen</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in F6?", "code": "25"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Das kleine Einmaleins</b>.",
          "<ol><li>Schreib in B2 eine Formel, die du überallhin kopieren kannst.</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>B2: =$A2*<i class=\"loch\"></i></li></ul>",
        ],
      },
    ],
  },

  // ---------- 17: Großes Projekt: Sommerfest ----------
  {
    titel: "Großes Projekt: Sommerfest", bild: "bilder/informatik/i16-17.svg", info: "Alles in einer Tabelle",
    arbeitsblatt: "IT-1-6-17", material: "Computer mit Excel und Tablet mit Stift",
    start: "Das Sommerfest ist vorbei, die Kasse ist voll. Aber welcher Stand hat sich gelohnt? Die SMV braucht deine Auswertung.",
    schritte: [
      { art: "lies", titel: "Der Auftrag der SMV", min: 2,
        text: [
          "Sechs Stände haben beim Sommerfest Geld eingenommen. Die Zahlen liegen schon in einer Excel-Datei, aber niemand hat sie ausgewertet.",
          "Du gestaltest die Tabelle, rechnest aus, was übrig bleibt, und zeigst das Ergebnis in einem Diagramm.",
          "Arbeite die drei Teile <b>der Reihe nach</b> durch. Auf dem Arbeitsblatt kannst du abhaken. Speichere regelmäßig.",
        ],
        hilfe: [
          "Du sollst herausfinden, welcher Stand am meisten Gewinn gemacht hat, und es in einem Diagramm zeigen.",
        ],
      },
      { art: "excel", titel: "Teil 1: Gestalten", min: 10, datei: "IT-1-6-17", loesung: "<ul><li>E4:E9: <b>=C4-D4</b> (nach unten oder rechts ziehen)</li><li>F4:F9: <b>=E4/B4</b> (nach unten oder rechts ziehen)</li><li>G4:G9: <b>=E4/$E$11</b> (nach unten oder rechts ziehen)</li><li>B11:E11: <b>=SUMME(B4:B9)</b> (nach unten oder rechts ziehen)</li><li>B12:E12: <b>=MITTELWERT(B4:B9)</b> (nach unten oder rechts ziehen)</li><li>B13:E13: <b>=MAX(B4:B9)</b> (nach unten oder rechts ziehen)</li></ul><p>Benutzerdefiniertes Format für die Helfer: 0 \"Kinder\"</p>", blatt: 1,
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Sommerfest</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Verbinde A1 bis G1. Titel: Schriftgröße 18, fett, farbig.</li><li>Überschriften in Zeile 3: fett, zentriert, hellgraue Füllung.</li><li>Setze Rahmen um A3 bis G9.</li><li>Zeige alle Geldbeträge als Währung an.</li><li>Hänge an die Helfer die Einheit „Kinder“ an.</li><li>Stell alle Spalten auf die passende Breite.</li></ol>",
        ],
        hilfe: [
          "Eine Aufgabe nach der anderen, immer erst markieren.",
          "Geldbeträge stehen in C4 bis F9. Helfer stehen in B4 bis B9: 0 \"Kinder\".",
        ],
      },
      { art: "excel", titel: "Teil 2: Rechnen", min: 13, kontrolle: {"frage": "Kontrollzahl: Gesamtgewinn in E11 (ohne €)", "code": "1474,5"}, loesung: "<ul><li>E4: <b>=C4-D4</b></li><li>B11: <b>=SUMME(B4:B9)</b>, B12: <b>=MITTELWERT(B4:B9)</b>, B13: <b>=MAX(B4:B9)</b>, alle nach rechts bis E</li><li>F4: <b>=E4/B4</b></li><li>G4: <b>=E4/$E$11</b></li></ul>",
        text: [
          "<ol><li>Gewinn in E4 bis E9: Einnahmen minus Ausgaben.</li><li>Zeile 11 bis 13: Summe, Mittelwert und größter Wert für Spalte B bis E. Schreib jede Formel einmal und zieh nach rechts.</li><li>Gewinn pro Helfer in F4 bis F9.</li><li>Anteil am Gesamtgewinn in G4 bis G9. Nagle die Summe mit $ fest.</li></ol>",
        ],
        hilfe: [
          "Gewinn ist, was nach den Ausgaben übrig bleibt.",
          "Anteil: Gewinn des Stands geteilt durch den Gesamtgewinn in E11. E11 bleibt fest.",
          "So fangen die Formeln an:<ul><li>E4: =C4-<i class=\"loch\"></i></li><li>F4: =E4/<i class=\"loch\"></i></li><li>G4: =E4/<i class=\"loch\"></i></li><li>B11: =SUMME(B4:<i class=\"loch\"></i>)</li><li>B12: =MITTELWERT(B4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "Teil 3: Zeigen", min: 10, loesung: "<p>So ähnlich sieht dein Diagramm aus:</p><img src=\"bilder/informatik/i16-dia-fest.svg\" alt=\"Gewinn der Stände\" style=\"width:100%;max-width:320px;display:block\"><p>Der Kuchenstand bringt den größten Gewinn, obwohl der Grill mehr eingenommen hat.</p>",
        text: [
          "<ol><li>Markiere A4 bis A9, halte Strg und markiere E4 bis E9. Füge ein Säulendiagramm ein.</li><li>Titel: „Gewinn der Stände“. Schalte die Datenbeschriftung ein, lösche die Legende.</li><li>Benenne das Blatt in „Auswertung Sommerfest“ um.</li><li>Schreib auf das Arbeitsblatt, was du der SMV rätst. Speichere die Datei in deinem IT-Ordner.</li></ol>",
        ],
        hilfe: [
          "Halte Strg gedrückt, während du die zweite Spalte markierst.",
          "Blatt umbenennen: Doppelklick auf den Blattnamen unten.",
        ],
      },
      { art: "check", titel: "Bevor du abgibst", min: 3,
        liste: [
          "Alle gelben Zellen sind grün geworden.",
          "Das Diagramm hat einen Titel.",
          "Nichts ist abgeschnitten.",
          "Das Blatt ist umbenannt.",
          "Die Datei ist gespeichert.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Warum hat der Grill weniger Gewinn als der Kuchenstand?", ["*Er hatte viel höhere Ausgaben", "Er hatte weniger Helfer", "Er hat weniger eingenommen"], "642,50 € Einnahmen, aber 318 € Ausgaben."],
          ["Welche Formel darfst du nach unten ziehen, um Anteile zu berechnen?", ["=E4/E11", "*=E4/$E$11", "=$E$4/E11"], "Nur die Summe bleibt fest."],
          ["Welcher Wert entsteht, wenn du alle Anteile addierst?", "100 %~1~100", "Alle Teile zusammen sind das Ganze."],
        ],
      },
      { art: "auftrag", titel: "Verschönern", zusatz: "Für Schnelle",
        liste: [
          "Füge ein passendes Bild ein, das du benutzen darfst (denk an Kapitel 15 im Modul 1.4).",
          "Zeige zusätzlich den Gewinn pro Helfer in einem Balkendiagramm. Welcher Stand ist jetzt vorn?",
          "Sortiere die Tabelle nach Gewinn.",
        ],
      },
      { art: "excel", titel: "Profi: Das nächste Sommerfest", info: "Die SMV hofft auf mehr Einnahmen.", datei: "IT-1-6-17", loesung: "<ol><li>100 % plus 10 % sind 1 + B1. C4: <b>=B4*(1+$B$1)</b>, dann am Ausfüllkästchen bis C6 ziehen</li><li>B7: <b>=SUMME(B4:B6)</b>, dann am Ausfüllkästchen bis C7 ziehen</li><li>Nur B1 ändern. Alle Ergebnisse passen sich an.</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in C7?", "code": "1001"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Das nächste Sommerfest</b>.",
          "<ol><li>C4 bis C6: Gewinn mit der Steigerung aus B1</li><li>B7 und C7: Summen</li><li>Ändere die Steigerung auf 25 %.</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>C4: =B4*(1+<i class=\"loch\"></i>)</li><li>B7: =SUMME(B4:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
    ],
  },

  // ---------- 18: Diagramme üben ----------
  {
    titel: "Diagramme üben", bild: "bilder/informatik/i16-18.svg", info: "Lesen, erstellen, verbessern",
    arbeitsblatt: "IT-1-6-18", material: "Computer mit Excel und Tablet mit Stift",
    start: "Wer Diagramme lesen kann, lässt sich nicht so leicht täuschen. Wer sie bauen kann, überzeugt andere.",
    schritte: [
      { art: "aufgaben", titel: "Ein Diagramm lesen", min: 4,
        aufgaben: [
          ["An welchem Tag hat es am meisten geregnet?<img src=\"bilder/informatik/i16-dia-regen.svg\" alt=\"Regen in mm\" style=\"width:100%;max-width:360px;display:block\">", ["Dienstag", "*Freitag", "Donnerstag"], "Die höchste Säule steht bei Freitag: 15 mm."],
          ["Wie viel Millimeter Regen fielen von Montag bis Mittwoch zusammen?<img src=\"bilder/informatik/i16-dia-regen.svg\" alt=\"Regen in mm\" style=\"width:100%;max-width:360px;display:block\">", "16", "4 + 12 + 0 = 16."],
          ["An wie vielen Tagen blieb es trocken?<img src=\"bilder/informatik/i16-dia-regen.svg\" alt=\"Regen in mm\" style=\"width:100%;max-width:360px;display:block\">", "2", "Am Mittwoch und am Sonntag gibt es keine Säule."],
        ],
      },
      { art: "excel", titel: "Das passende Diagramm", min: 5, info: "Welche Art zeigt am besten, wie sich etwas entwickelt?", datei: "IT-1-6-18", loesung: "<ol><li>A2 bis B7 markieren, „Einfügen“, Liniendiagramm.</li><li>Klicke auf den Titel im Diagramm, markiere den Text und tippe den neuen.</li></ol><img src=\"bilder/informatik/i16-dia-blume.svg\" alt=\"So wächst die Sonnenblume\" style=\"width:100%;max-width:320px;display:block\">",
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Das passende Diagramm</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Zeige, wie die Sonnenblume wächst. Markiere A2 bis B7.</li><li>Gib dem Diagramm den Titel „So wächst die Sonnenblume“.</li></ol>",
        ],
        hilfe: [
          "Etwas entwickelt sich über Wochen. Welche Art passt zur Zeit? Schau in Kapitel 12 nach.",
        ],
      },
      { art: "excel", titel: "Blatt 1: Mensa", min: 8, datei: "IT-1-6-18", loesung: "<p>Die langen Namen haben neben Balken mehr Platz.<img src=\"bilder/informatik/i16-dia-mensa.svg\" alt=\"Lieblingsessen in der Mensa\" style=\"width:100%;max-width:320px;display:block\"></p>", kontrolle: {"frage": "Kontrollzahl: Wie viele Stimmen gab es insgesamt?", "code": "284"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Mensa</b>.",
          "<ol><li>Erstelle ein Balkendiagramm. Warum passt es hier besser als Säulen?</li><li>Gib ihm den Titel „Lieblingsessen in der Mensa“.</li><li>Zeige die Werte an den Balken an und ändere die Farbe.</li></ol>",
        ],
        hilfe: [
          "Balken findest du bei „Einfügen“ im selben Symbol wie die Säulen.",
          "Farbe ändern: Doppelklick auf einen Balken, dann „Füllung“.",
        ],
      },
      { art: "excel", titel: "Blatt 2: Zwei Linien", min: 8, datei: "IT-1-6-18", loesung: "<p>Bei zwei Linien erklärt nur die Legende, welche Farbe wozu gehört. Die Zahlen sind erfunden. Tipp: Zeigt Excel auch die Jahre als Linie, markiere nur B3 bis C9 und füge die Jahre über „Daten auswählen“ ein.</p>", kontrolle: {"frage": "Kontrollzahl: In welchem Jahr treffen sich die Linien?", "code": "2023"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Streaming</b>.",
          "<ol><li>Erstelle ein Liniendiagramm mit beiden Spalten.</li><li>Schalte die Legende ein. Warum ist sie hier nötig?</li><li>Ändere die Farben der Linien und gib der senkrechten Achse den Titel „Stunden“.</li></ol>",
        ],
        hilfe: [
          "Markiere zuerst nur B3 bis C9 und füge die Linien ein.",
          "Die Jahre ergänzt du über „Daten auswählen“, „Bearbeiten“, A4 bis A9.",
        ],
      },
      { art: "excel", titel: "Blatt 3: Taschengeld", min: 8, datei: "IT-1-6-18", loesung: "<ul><li>B9: <b>=SUMME(B4:B8)</b></li><li>C4:C8: <b>=B4/$B$9</b> (nach unten oder rechts ziehen)</li></ul><p><img src=\"bilder/informatik/i16-dia-geld.svg\" alt=\"Mein Taschengeld\" style=\"width:100%;max-width:320px;display:block\"></p>", kontrolle: {"frage": "Kontrollzahl: Summe in B9 (ohne €)", "code": "30"}, noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Taschengeld</b>.",
          "<ol><li>Berechne die Summe und die Anteile in Prozent.</li><li>Erstelle ein Kreisdiagramm aus A3 bis B8 und zeige die Prozentwerte.</li><li>Zieh das größte Stück mit der Maus ein wenig heraus.</li></ol>",
        ],
        hilfe: [
          "Anteil ist Betrag geteilt durch Summe. Die Summe in B9 bleibt fest.",
          "So fangen die Formeln an:<ul><li>B9: =SUMME(B4:<i class=\"loch\"></i>)</li><li>C4: =B4/<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "blatt", titel: "Diagramm-Doktor", min: 6, loesung: "<ul><li>Temperaturen sind keine Anteile. Besser: Liniendiagramm.</li><li>Niemand weiß, worum es geht. Titel und Einheiten ergänzen.</li><li>Die Unterschiede wirken riesig, obwohl sie winzig sind. Achse bei 0 beginnen lassen oder deutlich darauf hinweisen.</li><li>Zu unübersichtlich. Kleine Teile zu „Sonstiges“ zusammenfassen oder Balken nehmen.</li></ul>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt stehen vier misslungene Diagramme. Beschreibe das Problem und schlage eine Verbesserung vor.",
        ],
        hilfe: [
          "Frag dich: Passt die Art? Gibt es einen Titel? Beginnt die Achse bei 0? Sind es zu viele Teile?",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Welche Angabe gehört unbedingt zu einem Diagramm?", ["ein Bild im Hintergrund", "*ein Titel", "mindestens fünf Farben"], "Ohne Titel versteht man die Zahlen nicht."],
          ["In einem Kreisdiagramm ist ein Stück genau ein Viertel. Wie viel Prozent sind das?", "25 %~25", "Ein Viertel von 100 % sind 25 %."],
          ["Du willst zwei Klassen in vier Fächern vergleichen. Was passt?", ["*Säulendiagramm mit zwei Farben", "Kreisdiagramm", "Liniendiagramm"], "Je Fach stehen zwei Säulen nebeneinander."],
        ],
      },
      { art: "auftrag", titel: "Eigene Umfrage", zusatz: "Für Schnelle",
        liste: [
          "Denk dir eine Frage mit vier Antworten aus.",
          "Befrage leise mindestens zehn Personen und trage die Stimmen in Excel ein.",
          "Wähle ein passendes Diagramm und gestalte es.",
        ],
      },
    ],
  },

  // ---------- 19: Alles üben 1: Spendenlauf ----------
  {
    titel: "Alles üben 1: Spendenlauf", bild: "bilder/informatik/i16-19.svg", info: "Mit fester Datei",
    arbeitsblatt: "IT-1-6-19", material: "Computer mit Excel und Tablet mit Stift",
    start: "Acht Läuferinnen und Läufer, viele Runden, ein guter Zweck. Wie viel Geld kommt zusammen?",
    schritte: [
      { art: "lies", titel: "Darum geht es", min: 2,
        text: [
          "Die Schule läuft für ein Tierheim. Für jede Runde spenden die Familien einen festen Betrag. Der Betrag und die Länge der Runde stehen oben in der Tabelle.",
          "Nutze Formeln, die man kopieren kann. Überlege bei jeder Formel: Soll die Adresse mitwandern oder brauchst du ein Dollarzeichen?",
        ],
        hilfe: [
          "Jede Runde bringt Geld. Du rechnest aus, wie viel zusammenkommt.",
        ],
      },
      { art: "excel", titel: "Teil 1: Tabelle gestalten", min: 9, datei: "IT-1-6-19", loesung: "<ul><li>D7:D14: <b>=C7*$B$4</b> (nach unten oder rechts ziehen)</li><li>E7:E14: <b>=C7*$B$3</b> (nach unten oder rechts ziehen)</li><li>C16:E16: <b>=SUMME(C7:C14)</b> (nach unten oder rechts ziehen)</li><li>C17:E17: <b>=MITTELWERT(C7:C14)</b> (nach unten oder rechts ziehen)</li><li>C18:E18: <b>=MAX(C7:C14)</b> (nach unten oder rechts ziehen)</li></ul><p>Formate: 0,0 \"km\" und 0 \"Runden\"</p>", blatt: 1,
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Spendenlauf</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Verbinde A1 bis E1 und gestalte den Titel.</li><li>Überschriften in Zeile 6: fett, zentriert, farbig.</li><li>Rahmen um A6 bis E14.</li><li>B3 und Spalte E als Währung. Spalte D mit einer Nachkommastelle und der Einheit „km“.</li><li>Hänge an die Runden die Einheit „Runden“ an.</li></ol>",
        ],
        hilfe: [
          "Arbeite die Liste von oben nach unten ab und markiere immer zuerst.",
          "Einheiten: 0,0 \"km\" und 0 \"Runden\".",
        ],
      },
      { art: "excel", titel: "Teil 2: Rechnen", min: 13, kontrolle: {"frage": "Kontrollzahl: Summe der Spenden bei 1,50 € (ohne €)", "code": "246"}, loesung: "<ul><li>D7: <b>=C7*$B$4</b></li><li>E7: <b>=C7*$B$3</b></li><li>C16: <b>=SUMME(C7:C14)</b>, C17: <b>=MITTELWERT(C7:C14)</b>, C18: <b>=MAX(C7:C14)</b>, nach rechts bis E</li><li>Bei 2 € pro Runde kommen 328 € zusammen.</li></ul>",
        text: [
          "<ol><li>Kilometer: Runden mal Länge einer Runde. Eine Formel für alle Zeilen.</li><li>Spende: Runden mal Betrag pro Runde.</li><li>Summe, Mittelwert und Rekord für Runden, Kilometer und Spende.</li><li>Ändere den Betrag pro Runde auf 2 € und notiere die neue Summe. Stell danach wieder 1,50 € ein.</li></ol>",
        ],
        hilfe: [
          "Kilometer: Runden mal B4. Spende: Runden mal B3.",
          "B3 und B4 gelten für alle Zeilen. Also Dollarzeichen!",
          "So fangen die Formeln an:<ul><li>D7: =C7*<i class=\"loch\"></i></li><li>E7: =C7*<i class=\"loch\"></i></li><li>C16: =SUMME(C7:<i class=\"loch\"></i>)</li><li>C17: =MITTELWERT(C7:<i class=\"loch\"></i>)</li><li>C18: =MAX(C7:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
      { art: "excel", titel: "Teil 3: Diagramm und Bericht", min: 12, loesung: "<img src=\"bilder/informatik/i16-dia-lauf.svg\" alt=\"Runden beim Spendenlauf\" style=\"width:100%;max-width:320px;display:block\"><p>Zum Beispiel: Acht Kinder liefen zusammen 164 Runden. Im Schnitt schaffte jedes 20,5 Runden. Den Rekord hält Dario mit 27 Runden.</p>",
        text: [
          "<ol><li>Erstelle ein Säulendiagramm mit den Namen und den Runden.</li><li>Titel: „Runden beim Spendenlauf“, mit Datenbeschriftung, ohne Legende.</li><li>Schreib auf das Arbeitsblatt drei Sätze für die Schülerzeitung. Nenne Summe, Mittelwert und Rekord.</li><li>Speichere die Datei in deinem IT-Ordner.</li></ol>",
        ],
        hilfe: [
          "Markiere A7 bis A14, halte Strg und markiere C7 bis C14.",
          "Satzanfänge: „Beim Spendenlauf liefen …“, „Im Durchschnitt …“, „Den Rekord hält …“",
        ],
      },
      { art: "check", titel: "Kontrolle", min: 3,
        liste: [
          "Alle gelben Zellen sind grün.",
          "Jede Formel habe ich nur einmal getippt und dann gezogen.",
          "Alle Einheiten stimmen.",
          "Das Diagramm hat Titel und Werte.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["In E7 steht =C7*$B$3. Welche Formel steht in E14?", "=C14*$B$3", "Nur C7 wandert mit."],
          ["Darios Freund läuft auch 27 Runden. Wie viele Kilometer sind das?", "10,8", "27 · 0,4 = 10,8 km."],
          ["Der Betrag pro Runde ändert sich. Wie viele Zellen musst du ändern?", "1", "Nur B3. Alle Formeln benutzen diese Zelle."],
        ],
      },
      { art: "auftrag", titel: "Welche Klasse gewinnt?", zusatz: "Für Schnelle",
        liste: [
          "Sortiere die Tabelle nach der Klasse.",
          "Berechne für jede Klasse die Summe der Runden.",
          "Zeige das Ergebnis in einem Kreisdiagramm.",
        ],
      },
      { art: "excel", titel: "Profi: Wie schnell waren sie?", info: "Aus Kilometern und Minuten wird Tempo.", datei: "IT-1-6-19", loesung: "<ol><li>Teile durch die Minuten und nimm mal 60. D2: <b>=B2/C2*60</b>, dann am Ausfüllkästchen bis D4 ziehen</li><li>D5: <b>=MITTELWERT(D2:D4)</b></li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in D5?", "code": "9"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Wie schnell waren sie</b>.",
          "<ol><li>D2 bis D4: Tempo in km pro Stunde</li><li>D5: durchschnittliches Tempo</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>D2: =<i class=\"loch\"></i>/C2*60</li><li>D5: =MITTELWERT(D2:<i class=\"loch\"></i>)</li></ul>",
        ],
      },
    ],
  },

  // ---------- 20: Alles üben 2: Klassenfahrt ----------
  {
    titel: "Alles üben 2: Klassenfahrt", bild: "bilder/informatik/i16-20.svg", info: "Kosten planen",
    arbeitsblatt: "IT-1-6-20", material: "Computer mit Excel und Tablet mit Stift",
    start: "Regensburg ruft! Bevor es losgeht, will die Schulleitung wissen, was die Fahrt kostet.",
    schritte: [
      { art: "lies", titel: "Darum geht es", min: 2,
        text: [
          "Deine Klasse fährt zwei Tage nach Regensburg. Du planst die Kosten: pro Kind und für die ganze Klasse. Vom Förderverein gibt es einen Zuschuss.",
          "Die Zahl der Kinder und der Zuschuss stehen oben. Wenn jemand krank wird, änderst du nur eine Zelle.",
        ],
        hilfe: [
          "Du rechnest aus, was die Fahrt pro Kind und für die ganze Klasse kostet.",
        ],
      },
      { art: "excel", titel: "Teil 1: Tabelle gestalten", min: 9, datei: "IT-1-6-20", loesung: "<ul><li>C7:C12: <b>=B7*$B$3</b> (nach unten oder rechts ziehen)</li><li>D7:D12: <b>=B7/$B$14</b> (nach unten oder rechts ziehen)</li><li>B14: <b>=SUMME(B7:B12)</b></li><li>C14: <b>=SUMME(C7:C12)</b></li><li>B15: <b>=B14-B4</b></li><li>C15: <b>=B15*B3</b></li><li>B16: <b>=MAX(B7:B12)</b></li><li>B17: <b>=MIN(B7:B12)</b></li></ul><p>Format für B3: 0 \"Kinder\"</p>", blatt: 1,
        text: [
          "Lade die Datei herunter und öffne sie in Excel. Klicke auf „Bearbeitung aktivieren“, falls oben ein gelber Balken erscheint. Öffne dann das Blatt <b>Klassenfahrt</b>. Kommst du nicht weiter, hilft dir das gelbe Blatt „Hilfe“ ganz rechts.",
          "<ol><li>Titel A1 bis D1 verbinden, zentrieren, groß und farbig.</li><li>Überschriften in Zeile 6 gestalten, Rahmen um A6 bis D12.</li><li>Alle Preise und Kosten als Währung, Spalte D in Prozent.</li><li>Hänge an B3 die Einheit „Kinder“ an.</li></ol>",
        ],
        hilfe: [
          "Geldbeträge stehen in B7 bis C17 und in B4. Anteile stehen in D7 bis D12.",
        ],
      },
      { art: "excel", titel: "Teil 2: Rechnen", min: 13, kontrolle: {"frage": "Kontrollzahl: Preis pro Kind nach dem Zuschuss in B15 (ohne €)", "code": "78,6"}, loesung: "<ul><li>C7: <b>=B7*$B$3</b></li><li>B14: <b>=SUMME(B7:B12)</b></li><li>D7: <b>=B7/$B$14</b></li><li>B15: <b>=B14-B4</b>, C15: <b>=B15*B3</b></li><li>B16: <b>=MAX(B7:B12)</b>, B17: <b>=MIN(B7:B12)</b></li></ul>",
        text: [
          "<ol><li>Kosten der Klasse in C7 bis C12: Preis mal Anzahl der Kinder.</li><li>Summen in B14 und C14.</li><li>Anteil jedes Postens am Gesamtpreis pro Kind in D7 bis D12.</li><li>B15: Preis pro Kind nach dem Zuschuss. C15: Preis für die Klasse nach dem Zuschuss.</li><li>B16 und B17: teuerster und günstigster Posten.</li></ol>",
        ],
        hilfe: [
          "Kosten der Klasse: Preis mal Anzahl der Kinder in B3. Diese Adresse bleibt fest.",
          "Nach dem Zuschuss: Summe minus Zuschuss.",
          "So fangen die Formeln an:<ul><li>C7: =B7*<i class=\"loch\"></i></li><li>D7: =B7/<i class=\"loch\"></i></li><li>B14: =SUMME(B7:<i class=\"loch\"></i>)</li><li>C14: =SUMME(C7:<i class=\"loch\"></i>)</li><li>B15: =B14-<i class=\"loch\"></i></li></ul>",
        ],
      },
      { art: "excel", titel: "Teil 3: Diagramm und Elternbrief", min: 12, loesung: "<img src=\"bilder/informatik/i16-dia-fahrt.svg\" alt=\"Kosten pro Kind\" style=\"width:100%;max-width:320px;display:block\"><p>Nach dem Zuschuss: 27 Kinder 2122,20 €, 25 Kinder 1965,00 €, 30 Kinder 2358,00 €.</p>",
        text: [
          "<ol><li>Erstelle ein Kreisdiagramm mit den Preisen pro Kind. Zeige die Prozentwerte an.</li><li>Probiere aus, wie sich die Kosten bei 25 und bei 30 Kindern ändern. Trag die Werte auf dem Arbeitsblatt ein.</li><li>Schreib den kurzen Elternbrief auf das Arbeitsblatt.</li><li>Speichere die Datei in deinem IT-Ordner.</li></ol>",
        ],
        hilfe: [
          "Markiere A7 bis B12 für das Kreisdiagramm.",
          "Briefanfang: „Liebe Eltern, unsere Klassenfahrt nach Regensburg kostet …“",
        ],
      },
      { art: "check", titel: "Kontrolle", min: 3,
        liste: [
          "Alle gelben Zellen sind grün.",
          "Die Anteile ergeben zusammen 100 %.",
          "Mein Brief nennt Preis, Leistungen und Zuschuss.",
          "Die Datei ist gespeichert.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Ein Kind wird krank. Welche Zelle änderst du?", "B3", "Alle Kosten der Klasse rechnen mit dieser Zelle."],
          ["Warum steht in C7 =B7*$B$3 und nicht =B7*B3?", ["*Damit B3 beim Ziehen gleich bleibt", "Weil es um Geld geht"], "Ohne $ würde in C8 mit B4 gerechnet."],
          ["58,50 € von 93,60 € sind für die Jugendherberge. Wie viel Prozent sind das ungefähr?", ["*63 %", "36 %", "58 %"], "58,5 : 93,6 = 0,625, gerundet 63 %."],
        ],
      },
      { art: "auftrag", titel: "Ein zweites Angebot", zusatz: "Für Schnelle",
        liste: [
          "Kopiere das Blatt (Rechtsklick auf den Blattnamen).",
          "Recherchiere Preise für ein anderes Ziel und trage sie ein.",
          "Vergleiche beide Fahrten in einem Säulendiagramm.",
        ],
      },
      { art: "excel", titel: "Profi: Bus oder Bahn?", info: "Die Bahn kostet pro Kind, der Bus kostet immer gleich viel.", datei: "IT-1-6-20", loesung: "<ol><li>B5: <b>=A5*$B$1</b>, dann am Ausfüllkästchen bis B9 ziehen</li><li>C5: <b>=$B$2/A5</b>, dann am Ausfüllkästchen bis C9 ziehen</li><li>Bei 40 Kindern kostet beides 12 € pro Kind. Fahren mehr Kinder mit, ist der Bus günstiger.</li></ol>", kontrolle: {"frage": "Kontrollzahl: Was steht in C9?", "code": "8"}, zusatz: "Für Schnelle", noch: true,
        text: [
          "Wechsle in deiner Excel-Datei zum Blatt <b>Profi Bus oder Bahn</b>.",
          "<ol><li>B5 bis B9: Kosten der Bahn für alle Kinder</li><li>C5 bis C9: Kosten des Busses pro Kind</li><li>Ab wie vielen Kindern ist der Bus günstiger?</li></ol>",
        ],
        hilfe: [
          "So fangen die Formeln an:<ul><li>B5: =A5*<i class=\"loch\"></i></li><li>C5: =$B$2/<i class=\"loch\"></i></li></ul>",
        ],
      },
    ],
  },

  // ---------- 21: Alles üben 3: Deine Schülerfirma ----------
  {
    titel: "Alles üben 3: Deine Schülerfirma", bild: "bilder/informatik/i16-21.svg", info: "Vom leeren Blatt zur Auswertung",
    arbeitsblatt: "IT-1-6-21", material: "Computer mit Excel und Tablet mit Stift",
    start: "Zum Abschluss gibt es keine fertige Datei. Du gründest eine Schülerfirma und baust die Tabelle ganz allein.",
    schritte: [
      { art: "lies", titel: "Deine Firma", min: 2,
        text: [
          "Deine Schülerfirma verkauft einen Monat lang <b>fünf Produkte</b>, zum Beispiel selbst gemachte Kerzen, Lesezeichen oder Schlüsselanhänger. Du denkst dir alles aus: Name, Produkte, Preise und Verkaufszahlen.",
          "Am Ende soll man in deiner Tabelle sehen, welches Produkt sich lohnt.",
        ],
        hilfe: [
          "Du erfindest eine kleine Firma mit fünf Produkten und rechnest aus, welches sich lohnt.",
        ],
      },
      { art: "blatt", titel: "Skizze auf Papier", min: 6, blatt: 1,
        text: [
          "Gib deiner Firma einen Namen und denk dir fünf Produkte aus.",
          "Skizziere die Tabelle auf dem Arbeitsblatt und markiere, wo Formeln stehen sollen.",
        ],
        hilfe: [
          "Ideen für Produkte: Armbänder, Kekse, Karten, Schlüsselanhänger, Buttons.",
          "Diese Überschriften brauchst du mindestens: Produkt, Herstellung, Preis, Stück, Einnahmen, Gewinn.",
        ],
      },
      { art: "excel", titel: "Teil 1: Tabelle aufbauen", min: 12, loesung: "<p>Zum Beispiel stehen die Überschriften in Zeile 3 und die fünf Produkte in Zeile 4 bis 8.</p>",
        text: [
          "<ol><li>Leere Arbeitsmappe, Blatt „Verkauf“. Firmenname als Titel über die ganze Breite.</li><li>Spalten: Nr., Produkt, Herstellung, Verkaufspreis, verkaufte Stück, Einnahmen, Gewinn.</li><li>Die Nummern füllst du automatisch aus. Preise als Währung, Stück mit eigener Einheit.</li><li>Gestalte Titel, Überschriften und Rahmen.</li></ol>",
        ],
        hilfe: [
          "Titel in A1, Überschriften in Zeile 3, Produkte ab Zeile 4.",
          "Nummern: 1 und 2 tippen und ziehen.",
        ],
      },
      { art: "excel", titel: "Teil 2: Rechnen", min: 12, loesung: "<p>Mit Überschriften in Zeile 3 und Produkten in Zeile 4 bis 8:</p><ul><li>F4: <b>=D4*E4</b></li><li>G4: <b>=(D4-C4)*E4</b></li><li>G10: <b>=SUMME(G4:G8)</b>, dann MITTELWERT, MIN und MAX</li><li>Spende in H4, wenn der Prozentsatz in B2 steht: <b>=G4*$B$2</b></li></ul>",
        text: [
          "<ol><li>Einnahmen: Verkaufspreis mal Stück.</li><li>Gewinn: Verkaufspreis minus Herstellung, dann mal Stück.</li><li>Darunter: Summe, Mittelwert, kleinster und größter Gewinn.</li><li>Zusätzliche Zelle oben: „Spende in Prozent“, zum Beispiel 10 %. Berechne für jedes Produkt, wie viel vom Gewinn ihr spendet. Hier brauchst du ein Dollarzeichen.</li></ol>",
        ],
        hilfe: [
          "Einnahmen: Preis mal Stück. Probiere es zuerst mit einem Produkt im Kopf.",
          "Gewinn: Zuerst Preis minus Herstellung in Klammern, dann mal Stück.",
        ],
      },
      { art: "excel", titel: "Teil 3: Diagramm und Vorstellung", min: 7, loesung: "<p>Gut passt ein Säulendiagramm, weil du die Produkte miteinander vergleichst.</p>",
        text: [
          "<ol><li>Zeige den Gewinn der Produkte in einem passenden Diagramm mit Titel.</li><li>Speichere die Datei in deinem IT-Ordner.</li><li>Zeig deine Tabelle einer anderen Person. Sie ändert einen Preis. Stimmen alle Ergebnisse noch?</li></ol>",
        ],
        hilfe: [
          "Markiere die Produktnamen, halte Strg und markiere die Gewinne.",
        ],
      },
      { art: "check", titel: "Das kannst du jetzt", min: 3,
        liste: [
          "Ich finde jede Zelle über ihre Adresse.",
          "Ich gestalte übersichtliche Tabellen.",
          "Ich fülle Reihen automatisch aus.",
          "Ich rechne mit Formeln und Funktionen.",
          "Ich weiß, wann ich ein Dollarzeichen brauche.",
          "Ich wähle ein passendes Diagramm.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 2,
        aufgaben: [
          ["Ein Produkt kostet dich 2 € und du verkaufst es für 5 €. Wie viel Gewinn bringen 20 Stück?", "60", "(5 − 2) · 20 = 60 €."],
          ["Welche Formel berechnet das?", ["=5-2*20", "*=(5-2)*20"], "Die Klammer sorgt dafür, dass zuerst der Gewinn pro Stück berechnet wird."],
        ],
      },
      { art: "auftrag", titel: "Der zweite Monat", zusatz: "Für Schnelle",
        liste: [
          "Kopiere das Blatt und ändere die Verkaufszahlen für den nächsten Monat.",
          "Lege ein drittes Blatt an, das beide Monate addiert. Tipp: Tippe = und klicke auf das andere Blatt.",
          "Vergleiche beide Monate in einem Diagramm.",
        ],
      },
    ],
  },
];

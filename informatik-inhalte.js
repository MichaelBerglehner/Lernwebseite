/* Inhalte für Informatik. Diese Datei kannst du direkt auf GitHub bearbeiten.

   THEMEN: kürzel: { titel, info, zeichen, merke:[...], beispiel:[Aufgabe, Schritt, Schritt ...], aufgaben:[[Frage, Antwort, Lösungsweg], ...], videos:[[Titel, Link], ...] }
   zeichen            = das große Zeichen oben in der Kachel.
   Antwort als Text   = Eingabefeld. Mehrere richtige Antworten mit ~ trennen, zum Beispiel "1/2~0,5".
   Antwort als Liste  = Auswahl. Vor der richtigen Antwort steht ein *.
   Themen ohne "merke" werden als "kommt bald" angezeigt. */
const THEMEN = {
i11: { titel: "Texterfassung", info: "Zehnfingersystem und Arbeitsplatz", zeichen: "A S D F" },
i12: { titel: "Einführung in die Programmierung", info: "Anweisung, Wiederholung, Bedingung", zeichen: "<img src=\"bilder/scratch-logo.png\" alt=\"\">" },
i13: { titel: "Einführung in die Textverarbeitung", info: "Zeichen, Absätze, Seiten formatieren", zeichen: "Abc" },
i14: { titel: "Informationsaustausch", info: "E-Mail, Regeln, Datenschutz", zeichen: "@" },
i15: { titel: "Einführung in die Bildbearbeitung", info: "Pixel, Auflösung, Bildrechte", zeichen: "PNG" },
i16: { titel: "Einführung in die Tabellenkalkulation", info: "Zellen, Formeln, Diagramme", zeichen: "=SUMME(A1:A5)" },
i17: { titel: "Informationen finden und präsentieren", info: "Suchen, Quellen prüfen, Folien gestalten", zeichen: "www" },
i18: { titel: "Grundlagen der Datenverarbeitung", info: "EVA-Prinzip, Binärsystem, Speicher", zeichen: "01101" },
i19: { titel: "Digitale Medien", info: "Sicherheit, Rechte, bewusster Umgang", zeichen: "****" },
i21: { titel: "Textverarbeitung I und II", info: "Formatvorlagen, Geschäftsbrief, Serienbrief", zeichen: "„Text“" },
i22: { titel: "Tabellenkalkulation I und II", info: "Bezüge, WENN-Funktion, Auswertung", zeichen: "=WENN(…)" },
i23: { titel: "Datenbanksysteme I und II", info: "Tabellen, Schlüssel, Abfragen mit SQL", zeichen: "SQL" },
i24a: { titel: "Technisches Zeichnen", info: "Ansichten, Linienarten, Bemaßung", zeichen: "90 mm" },
i24b: { titel: "CAD und 3D-Konstruktion", info: "Vom Volumenkörper bis zur Produktentwicklung", zeichen: "3D" },
i25: { titel: "Datennetze I und II", info: "IP-Adresse, Router, Dienste", zeichen: "192.168.0.1" },
i26a: { titel: "Algorithmen modellieren und codieren", info: "Struktogramm, Variablen, Schleifen", zeichen: "<img class=\"weiss\" src=\"bilder/python-logo.png\" alt=\"\">" },
i26b: { titel: "Objektorientierte Softwareentwicklung", info: "Klasse, Objekt, Attribut, Methode", zeichen: "{ }" },
i27a: { titel: "Logische Schaltungen", info: "UND, ODER, NICHT, Wahrheitstabellen", zeichen: "1 0 1" },
i27b: { titel: "Robotik und eingebettete Systeme", info: "Sensor, Steuerung, Aktor", zeichen: "if … else" },
i27c: { titel: "Künstliche Intelligenz", info: "Maschinelles Lernen, Daten, Grenzen", zeichen: "KI" },
i281: { titel: "Computergrafik", info: "Farbmodelle, Raster und Vektor", zeichen: "RGB" },
i282: { titel: "Computeranimation", info: "Einzelbilder, Schlüsselbilder, Tweening", zeichen: "24 fps" },
i283: { titel: "Audio und Video", info: "Aufnehmen, schneiden, exportieren", zeichen: "MP3" },
i284: { titel: "Webdesign", info: "HTML für Inhalt, CSS für Aussehen", zeichen: "&lt;/&gt;" },
i285: { titel: "IT-Projekt", info: "Planen, umsetzen, präsentieren", zeichen: "1 → 2 → 3" },
};

/* KLASSEN: welche Themen in welcher Klasse stehen */
const KLASSEN = {
  "5": ["i11", "i15"],
  "6": ["i12", "i13", "i14"],
  "7": ["i16", "i17", "i18"],
  "8": ["i19", "i21", "i22", "i24a"],
  "9": ["i23", "i24b", "i25", "i26a", "i27a", "i281", "i282", "i283"],
  "10": ["i26b", "i27b", "i27c", "i284", "i285"],
};

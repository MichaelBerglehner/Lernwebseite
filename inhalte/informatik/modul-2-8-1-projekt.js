/* Modul 2.8.1 Computergrafik, Kachel 11 bis 14: Jede Person entwirft ein Motiv für den eigenen Abschluss, zum Beispiel für den Hoodie.
   Die Kacheln 1 bis 10 stehen in modul-2-8-1.js, dort wird auch erklärt, wer die Figuren sind.

   Abgegeben werden nach Stunde 14 die Vektorgrafik (SVG), das Motiv mit durchsichtigem Hintergrund (PNG) und die Ausstellungstafel
   (js/werkzeuge/tafel-2-8-1.js). kuhnst: "motiv" legt die Zeichnung auf Kuh 12, "fertig:13" und "fertig:14" auf die beiden letzten. */
{
const F = "bilder/figuren/";
const B = "bilder/kuhnst/";
const PC = "Computer (Maus ist am besten)";
const karten = (art, K) => `<div class="pq-karten ${art}">${K.map(([b, n, t]) => `<div>${b ? `<img src="${b}" alt="">` : ""}<b>${n}</b>${t}</div>`).join("")}</div>`;

THEMEN.i281.kapitel.push(
  // ---------- 11: Die Ideenmelkmaschine ----------
  {
    titel: "Die Ideenmelk\u00ADmaschine", bild: "bilder/informatik/i281-11.svg", figur: F + "genia.svg", info: "Projekt, Teil 1: Ideen und Skizzen",
    material: "Computer oder Tablet, Papier und Stift",
    start: "Bald habt ihr euren Abschluss. Und was kommt auf den Hoodie? „Bitte kein Faultier mit Doktorhut“, sagt Graf Ik. „Davon habe ich schon neun.“ Genia L. krempelt die Ärmel hoch und holt ihre Maschine.",
    schritte: [
      { art: "lies", titel: "Dein Auftrag", min: 3, figur: F + "graf.svg",
        text: [
          "Du entwirfst ein <b>Motiv für euren Abschluss</b>: für Hoodie, Aufkleber oder Abschlusszeitung. Jede Person gibt ein eigenes ab.",
          karten("weiss", [
            ["", "Stunde 11: Ideen", "Wörter sammeln, sechs Skizzen, eine Entscheidung"],
            ["", "Stunde 12: Zeichnen", "aus der Skizze wird eine Vektorgrafik"],
            ["", "Stunde 13: Polieren", "Schrift, Farbe, Anprobe, Rückmeldung"],
            ["", "Stunde 14: Ausstellen", "Tafel schreiben, abgeben, vorstellen"],
          ]),
          "<b>Abgeben:</b> die SVG-Datei, ein PNG mit durchsichtigem Hintergrund und deine Ausstellungstafel. Geachtet wird auf die Idee, auf saubere Technik, darauf, ob es auch klein funktioniert, und auf deine Begründung.",
        ],
      },
      { art: "finde", titel: "Was würde Graf Ik sagen?", min: 3, figur: F + "graf-oje.svg", info: "Zwei Motive für einen Abschluss. Klicke alles an, was am unteren misslungen ist.", bild: "bilder/informatik/i281-motivvergleich.svg", alt: "Oben eine goldene Glocke mit Doktorhut und der Zahl 2027, unten ein überladenes Quadrat mit vielen Hüten, Sternen und vier Zeilen Text",
        teile: [
          ["Es enthält viel zu viel Text.", "Klein gedruckt kann das niemand lesen."],
          ["Es zeigt Doktorhüte.", ""],
          ["Es hat mehr als acht verschiedene Farben.", "Jede Farbe kostet beim Druck auf Stoff extra. Zwei bis vier reichen."],
          ["Es benutzt drei verschiedene Schriften.", "Eine Schrift genügt, höchstens zwei."],
          ["Es besteht aus sehr vielen kleinen Einzelteilen.", "Auf einem Aufkleber bleibt davon nur ein Fleck."],
          ["Es hat eine viereckige Form.", ""],
        ],
        hilfe: [
          "Vier Dinge sind misslungen. Denk an Text, Farben, Schriften und Einzelteile.",
        ],
      },
      { art: "lies", titel: "Was macht ein Motiv gut?", min: 3,
        text: [
          "<ul><li><b>Einfach:</b> Man kann es nach fünf Sekunden aus dem Kopf nachzeichnen.</li><li><b>Einprägsam:</b> Es hat eine Besonderheit, die hängen bleibt.</li><li><b>Passend:</b> Es sagt etwas über euch und euer Jahr.</li><li><b>Vielseitig:</b> Es funktioniert riesig und winzig, farbig und schwarzweiß.</li><li><b>Eigenständig:</b> Es sieht keinem anderen zum Verwechseln ähnlich.</li></ul>",
          "Nur ein Bild heißt <b>Bildmarke</b>, nur Schrift <b>Wortmarke</b>, beides zusammen <b>Kombination</b>. Alles drei ist erlaubt.",
        ],
        hilfe: [
          "Der Kritzel-Test: Schau ein Motiv fünf Sekunden an, drehe dich um und zeichne es. Klappt das, ist es einfach und einprägsam.",
        ],
      },
      { art: "spiel", titel: "Genias Ideenmelk\u00ADmaschine", min: 7, wort: "Sammle", figur: " ", info: "Zwei Dinge, die nicht zusammengehören, ergeben oft die beste Idee.", name: "kuh-ideen",
        daten: {
          wenigstens: 8, behalte: 6,
          spalten: [
            ["Orte an eurer Schule", ["Pausenhof", "Aula", "Turnhalle", "Treppenhaus"]],
            ["Das war unser Jahr", ["Abschlussfahrt", "letzter Bus", "Prüfung", "Regentag"]],
            ["Dinge und Tiere", ["Turnschuh", "Rucksack", "Kaffeebecher", "Taube"]],
            ["Zahlen und Sprüche", ["2027", "10 IIIb", "Endlich!", "Fünf vor zwölf"]],
          ],
          kniffe: ["Nur aus Kreisen und Rechtecken.", "Mit einer versteckten Zahl.", "Wie ein Verkehrsschild.", "Als Tier mit Gesicht.", "Nur mit zwei Farben.", "Von oben gesehen.", "Als eine einzige Linie.", "Genau symmetrisch.", "Ein Buchstabe wird zum Ding.", "Das eine steckt im anderen."],
        },
      },
      { art: "spiel", titel: "Sechs Ideen in zwölf Minuten", min: 13, wort: "Zeichne", figur: " ", info: "Zwei Minuten je Skizze, auf Papier oder dem Skizzenblatt. Radieren ist verboten.", name: "kuh-skizzen", daten: { minuten: 2, blatt: "arbeitsblaetter/IT-2-8-1-skizzenblatt.pdf" } },
      { art: "auftrag", titel: "Lass andere raten", min: 5,
        liste: [
          "Zeig deine sechs Skizzen zwei anderen, <b>ohne etwas zu erklären</b>.",
          "Sie sagen dir zu jeder Skizze, was sie sehen und was ihnen zuerst auffällt.",
          "Jede Person malt einen Punkt neben ihre zwei Favoriten.",
          "Tauscht die Rollen.",
        ],
        hilfe: [
          "Sag wirklich nichts. Genau das ist der Test: Ein Motiv muss ohne Erklärung funktionieren.",
        ],
      },
      { art: "aufgaben", titel: "Darf das auf den Hoodie?", min: 4, figur: F + "geier.svg",
        aufgaben: [
          ["Jemand möchte eine bekannte Zeichentrickfigur mit Abschlusshut. Geht das?", ["ja, der Hut macht sie zu etwas Neuem", "*nein, die Figur ist geschützt", "ja, wenn ihr nichts verdient"], "Auch selbst nachgezeichnete Figuren bleiben geschützt. Erfindet eine eigene."],
          ["Ihr wollt das Logo eurer Schule verwenden. Was müsst ihr tun?", ["nichts, ihr geht ja dort hin", "es ein bisschen verändern", "*die Schulleitung fragen"], "Das Logo gehört der Schule. Ein freundlicher Brief genügt oft."],
          ["Eine KI hat ein Bild nach deiner Beschreibung erzeugt. Darfst du es als eigene Zeichnung abgeben?", ["ja, die Idee war von dir", "*nein, denn bewertet wird, was du selbst gezeichnet hast", "nur, wenn es niemand merkt"], "Für Ideen ist eine KI in Ordnung. Dann schreibst du es auf die Tafel. Zeichnen musst du selbst."],
          ["Auf dem Hoodie sollen alle Nachnamen der Klasse stehen. Wen müsst ihr fragen?", ["die Klassenleitung", "*alle, deren Name darauf steht", "niemanden, Namen sind frei"], "Wer das nicht möchte, bleibt weg. Vornamen oder Spitznamen sind oft die bessere Idee."],
        ],
      },
      { art: "spiel", titel: "Deine Entscheidung", min: 5, wort: "Schreib auf", figur: " ", info: "Diese Texte stehen später auf deiner Ausstellungstafel.", name: "kuh-tafel", daten: { teil: "wahl", tipps: ["Welche Skizze hatte die meisten Punkte? Welche könntest du sofort noch einmal zeichnen?", "Satzanfänge: „In der Mitte siehst du …“, „Das steht für …“, „Ich habe dieses Motiv gewählt, weil …“"] } },
      { art: "auftrag", titel: "Dieselbe Idee, neue Form", zusatz: "Für Schnelle",
        liste: [
          "Nimm deine beste Idee und zeichne sie noch dreimal: einmal nur mit Kreisen, einmal nur mit geraden Linien und einmal als eine einzige durchgehende Linie.",
          "Vergleiche: Welche Fassung erkennt man am schnellsten?",
          "Entscheide, ob du deine Vorlage für die nächste Stunde änderst.",
        ],
      },
      { art: "auftrag", titel: "Motive im Vorbeigehen", zusatz: "Hausaufgabe",
        liste: [
          "Achte auf dem Heimweg auf Zeichen an Geschäften, Autos und Kleidung.",
          "Merke dir das eine, an das du dich am Abend noch am besten erinnerst.",
          "Woran liegt das? Welche der fünf Merkmale erfüllt es?",
        ],
      },
    ],
  },

  // ---------- 12: Vom Strich zur Form ----------
  {
    titel: "Vom Strich zur Form", bild: "bilder/informatik/i281-12.svg", figur: F + "umrissa.svg", info: "Projekt, Teil 2: zeichnen",
    material: PC + ", deine Skizze aus Stunde 11",
    start: "Umrissa steht Modell und bewegt sich seit einer Stunde nicht. „Fang mit der größten Form an“, sagt V. Ektor. „Die Nasenlöcher kommen zum Schluss.“",
    schritte: [
      { art: "auftrag", titel: "Bring deine Skizze an den Computer", min: 4,
        liste: [
          "Fotografiere deine Skizze von oben, ohne Schatten. Es dürfen keine Gesichter und keine Namen darauf sein.",
          "Schicke sie dir über die Lernplattform oder das Schulnetz an den Computer.",
          "Klappt das nicht? Dann stell das Tablet mit der Skizze neben den Bildschirm und zeichne ab.",
        ],
        hilfe: [
          "Kein Foto zur Hand? Leg das Blatt neben die Tastatur und beginne direkt mit der größten Form.",
        ],
      },
      { art: "spiel", titel: "Zerlege deine Idee", min: 5, wort: "Plane", figur: F + "ektor-denkt.svg", info: "Was symmetrisch ist, zeichnest du nur halb.", name: "kuh-tafel", daten: { teil: "plan", tipps: ["Beispiel Glocke: Glocke, Kurve. Hut: Vieleck, Vereinigung. Jahr: Text.", "Frag bei jedem Teil: Ist das ein Kreis, ein Rechteck, ein Vieleck, oder brauche ich eine Kurve?"] } },
      { art: "vektor", titel: "Zeichne dein Motiv", min: 28, kuhnst: "motiv", info: "Speichere alle zehn Minuten. Diese Zeichnung brauchst du in den nächsten beiden Stunden.", bild: "bilder/informatik/i281-motivbau.svg", alt: "Vier Schritte von der grauen Glocke zum fertigen Motiv mit Hut und Jahreszahl", start: {"b": 600, "h": 600}, datei: "motiv", dateiname: "abschlussmotiv",
        auftraege: [
          {"k": "Skizze importieren", "t": "Hole deine Skizze mit <b>Datei</b>, <b>Bild importieren</b> auf das Blatt. Ohne Bild überspringst du diesen Auftrag.", "p": [{"typ": "bild", "auchzu": true}], "tipp": ["Du hast letzte Stunde schon begonnen? Mit „Datei“, „Öffnen“ machst du weiter."], "zeig": ["m-datei"]},
          {"k": "Ebenen einrichten", "t": "Mach die Skizze blasser, sperre ihre Ebene und lege eine neue Ebene „Motiv“ an.", "p": [{"ebenen": 2}], "zeig": ["r-ebenen", "e-neu"]},
          {"k": "Die größte Form", "t": "Zeichne zuerst die größte Form aus deinem Bauplan.", "p": [{"typ": "*", "n": 1}], "tipp": ["Arbeite ruhig zuerst nur mit Grautönen. Die Farben kommen nächste Stunde."]},
          {"k": "Alle Teile", "t": "Baue die anderen Teile aus Grundformen und Kurven. Verknüpfe, was zusammengehört.", "p": [{"tat": ["plus", "minus", "schnitt", "teilen"]}], "tipp": ["Wandern Teile auseinander? Gruppiere sie zwischendurch.", "Bei schwierigen Umrissen: erst wenige Ecken klicken, dann mit dem Knotenwerkzeug biegen."], "zeig": ["r-pfad"]},
          {"k": "Ausrichten", "t": "Richte die Teile sauber aus: an der Mitte, mit gleichen Abständen.", "p": [{"tat": ["ausrichten", "verteilen"]}], "zeig": ["r-anordnen"]},
          {"k": "Speichern", "t": "Speichere dein Motiv als <b>SVG</b>. Die Datei gehört in deinen Ordner für das Projekt.", "p": [{"tat": "speichern"}], "tipp": ["Wähle einen Namen, den du wiederfindest, zum Beispiel „motiv-1“."], "zeig": ["m-datei"]},
        ],
      },
      { art: "check", titel: "Kontrolliere deinen Stand", min: 3,
        liste: [
          "Mein Motiv ist auch ohne die Skizze zu erkennen.",
          "Alle Linien sind glatt, überflüssige Knoten sind weg.",
          "Was symmetrisch sein soll, ist wirklich symmetrisch.",
          "Die SVG-Datei liegt in meinem Ordner, und ich habe sie einmal testweise geöffnet.",
        ],
      },
      { art: "auftrag", titel: "Der Blick von außen", min: 3, stopp: "Speichert alle noch einmal, bevor ihr die Seite schließt.",
        liste: [
          "Dreh deinen Bildschirm zu jemandem, der dein Motiv noch nicht kennt.",
          "Frag: „Was siehst du?“ Erkläre nichts.",
          "Schreib auf, was du beim nächsten Mal ändern willst.",
        ],
        hilfe: [
          "Notiere nur zwei Dinge: Was wurde sofort erkannt? Was wurde falsch gedeutet?",
        ],
      },
      { art: "auftrag", titel: "Bau eine zweite Fassung", zusatz: "Für Schnelle",
        liste: [
          "Öffne deine SVG-Datei und speichere sie unter einem neuen Namen.",
          "Probiere das Gegenteil: helles Motiv auf dunklem Grund, Quadrat statt Kreis oder Linien statt Flächen.",
          "Entscheide in der nächsten Stunde, welche Fassung du weiterführst.",
        ],
      },
    ],
  },

  // ---------- 13: Polieren, bitte! ----------
  {
    titel: "Polieren, bitte!", bild: "bilder/informatik/i281-13.svg", figur: F + "polly.svg", info: "Projekt, Teil 3: Schrift, Farbe, Anprobe",
    material: PC + ", deine SVG-Datei aus Stunde 12",
    start: "Auf dem Bildschirm sieht dein Motiv gut aus. Und auf einem Knopf? Auf einem schwarzen Hoodie? Als Kopie aus dem Sekretariat? Polly Tur nimmt ihr Tuch und schaut ganz genau hin.",
    schritte: [
      { art: "lies", titel: "Schrift und Farbe", min: 3,
        text: [
          "<b>Schrift:</b> Nimm nur eine. Dicke Schriften ohne Schnörkel sind auch klein gut lesbar. Etwas mehr Abstand zwischen den Buchstaben wirkt ruhiger.",
          "<b>Farbe:</b> Zwei kräftige Farben und Weiß reichen fast immer. Achte auf starken Unterschied zwischen hell und dunkel.",
          "<b>Rundes Motiv:</b> Mit „Biegen“ läuft der Text im Bogen darum herum.",
        ],
        hilfe: [
          "Kneif die Augen zusammen: Erkennst du das Motiv dann noch, ist der Unterschied zwischen hell und dunkel groß genug.",
        ],
      },
      { art: "paare", titel: "Welche Schrift passt wozu?", min: 3, info: "Derselbe Text, vier Charaktere", bilder: true,
        paare: [
          ["<img src=\"bilder/informatik/i281-schrift-anton.svg\" alt=\"Text in der Schrift Anton\" width=\"210\" height=\"54\">", "Plakat für das Sportfest"],
          ["<img src=\"bilder/informatik/i281-schrift-crimson.svg\" alt=\"Text in der Schrift Crimson\" width=\"210\" height=\"54\">", "Urkunde oder Buch"],
          ["<img src=\"bilder/informatik/i281-schrift-comic.svg\" alt=\"Text in der Schrift Comic Relief\" width=\"210\" height=\"54\">", "Einladung zum Kindergeburtstag"],
          ["<img src=\"bilder/informatik/i281-schrift-montserrat.svg\" alt=\"Text in der Schrift Montserrat\" width=\"210\" height=\"54\">", "Modernes Firmenlogo"],
        ],
        hilfe: [
          "Schmal und laut, elegant mit kleinen Füßchen, handgeschrieben und fröhlich oder klar und modern?",
        ],
      },
      { art: "vektor", titel: "Der letzte Schliff", min: 17, kuhnst: ["fertig:13", "fertig:14"], bild: "bilder/informatik/i281-motivGut.svg", alt: "Beispiel: goldene Glocke mit Doktorhut und der Zahl 2027", start: {"b": 600, "h": 600}, datei: "motiv", dateiname: "abschlussmotiv",
        auftraege: [
          {"k": "Motiv öffnen", "t": "Öffne deine Datei aus der letzten Stunde mit <b>Datei</b>, <b>Öffnen</b>. Ist dein Motiv schon zu sehen, überspringst du diesen Auftrag.", "p": [{"typ": "*", "n": 2}], "zeig": ["m-datei"]},
          {"k": "Farben festlegen", "t": "Färbe dein Motiv mit höchstens <b>vier</b> Farben, Schwarz und Weiß mitgezählt.", "p": [{"farben": [2, 4]}, {"tat": "farbe"}], "tipp": ["Mit der Pipette nimmst du eine Farbe auf, die schon im Bild ist. So entstehen keine fast gleichen Farbtöne.", "Blende die Skizze aus, dann siehst du nur dein Motiv."], "zeig": ["r-farbe", "pipette"]},
          {"k": "Jahr, Klasse oder Spruch", "t": "Füge einen <b>kurzen</b> Text ein, zum Beispiel 2027. Höchstens drei Wörter.", "p": [{"typ": "text", "text": true}], "tipp": ["Der Text soll eine deiner Farben haben und zum Motiv passen, nicht die Hauptrolle spielen.", "Du willst gar keinen Text? Dann überspring diesen Auftrag und begründe es auf der Tafel."], "zeig": ["text"]},
          {"k": "Biegen und ausrichten", "t": "Biege den Text, wenn dein Motiv rund ist, oder stelle ihn gerade darunter. Richte alles mittig aus.", "p": [{"tat": ["form:bogen", "ausrichten"]}], "tipp": ["Biegen steht oben in der Leiste, wenn der Text ausgewählt ist. Ein guter Startwert sind 120°."], "zeig": ["bogen", "r-anordnen"]},
          {"k": "Außenhülle", "t": "Gib deinem Motiv einen Rand, damit es sich vom Hintergrund abhebt. Das ist kein Muss: Entscheide selbst.", "tipp": ["Umriss duplizieren, dicke Kontur, ganz nach unten. Das kennst du von Stiftanie."]},
          {"k": "Sichern und exportieren", "t": "Speichere als <b>SVG</b> und exportiere ein <b>PNG</b> mit 1000 px und durchsichtigem Hintergrund.", "p": [{"tat": "speichern"}, {"tat": "exportieren"}], "zeig": ["m-datei"]},
        ],
      },
      { art: "spiel", titel: "Die Anprobe", min: 6, wort: "Beurteile", figur: " ", name: "kuh-anprobe" },
      { art: "spiel", titel: "Drei Kuhratoren", min: 8, wort: "Zu viert", figur: " ", info: "Gebt euch gegenseitig Rückmeldung. Es geht um die Zeichnung, nicht um die Person.", name: "kuh-tafel", daten: { teil: "stimmen", tipps: ["Beginnt mit etwas, das euch wirklich gefällt, und sagt genau, was es ist: nicht „schön“, sondern „der Schwung in der Quaste“.", "Formuliert den Vorschlag als Idee: „Probier doch mal …“"] } },
      { art: "aufgaben", titel: "Fertig für die Druckerei?", min: 4, figur: F + "yak.svg",
        aufgaben: [
          ["C. M. Yak öffnet deine SVG-Datei. Plötzlich steht „2027“ in einer anderen Schrift da. Warum?", ["Die Datei ist kaputt", "*Ihr fehlt die Schrift, denn in der Datei steht nur ihr Name", "SVG kann keine Zahlen"], "Im Text steckt nur der Name der Schrift, nicht ihr Aussehen."],
          ["Was hättest du vorher tun sollen?", ["*den Text in einen Pfad umwandeln", "den Text größer machen", "das Motiv als JPG speichern"], "Danach besteht der Text aus Formen und sieht überall gleich aus. Ändern kannst du ihn dann nicht mehr. Heb deshalb beide Fassungen auf."],
          ["Die Druckerei fragt, wie viele Farben dein Motiv hat. Warum will sie das wissen?", ["Sie mag bunte Bilder", "*Beim Siebdruck braucht jede Farbe ein eigenes Sieb", "Mehr als drei Farben kann ein Computer nicht"], "Mehr Farben heißt: mehr Arbeit, höherer Preis."],
          ["Dein PNG ist 1000 Pixel breit. Auf dem Hoodie soll es 25,4 cm breit sein, also 10 Zoll. Wie viel ppi sind das?", "100", "1000 : 10 = 100 ppi. Auf Stoff geht das gerade noch. Besser ist die SVG-Datei."],
        ],
        hilfe: ["In der Vektorwerkstatt heißt der Befehl „In Pfad umwandeln“. Du findest ihn rechts bei „Pfad“."],
      },
      { art: "vektor", titel: "Dein Motiv in Schwarzweiß", info: "Profis liefern immer mehrere Fassungen.", zusatz: "Für Schnelle", start: {"b": 600, "h": 600}, datei: "motiv", dateiname: "abschlussmotiv-sw",
        auftraege: [
          {"k": "Nur Schwarz", "t": "Färbe dein Motiv nur mit Schwarz und Weiß. Ohne Grau!", "p": [{"farben": [1, 2]}], "tipp": ["Wo zwei dunkle Farben aneinanderstoßen, brauchst du eine weiße Linie dazwischen."], "zeig": ["r-farbe"]},
          {"k": "Umgekehrt", "t": "Mach daraus eine Fassung für dunklen Hintergrund: Weiß wird Schwarz, Schwarz wird Weiß."},
          {"k": "Exportieren", "t": "Exportiere beide Fassungen als PNG und teste sie bei der Anprobe.", "p": [{"tat": "exportieren", "n": 2}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 14: Das ist Kuhnst! ----------
  {
    titel: "Das ist Kuhnst!", bild: "bilder/informatik/i281-14.svg", figur: F + "fina.svg", info: "Projekt, Teil 4: Ausstellung und Almabtrieb",
    material: PC + ", deine fertigen Dateien",
    start: "Vierzehn Kühe, eine Ausstellung, ein Truthahn mit Monokel. Fina Le kommt wie immer als Letzte, und alle warten. Heute erklärst du dein Motiv, und dann geht es hinunter in die Stadt.",
    schritte: [
      { art: "spiel", titel: "Deine Ausstellungstafel", min: 12, wort: "Schreib auf", figur: " ", info: "Was du in Stunde 11 und 12 geschrieben hast, steht schon da. Zusammen sollen es mindestens 50 Wörter sein.", name: "kuh-tafel",
        daten: { teil: "tafel", tipps: ["Satzanfänge: „Die Farbe … habe ich gewählt, weil …“, „Die Schrift ist dick, damit …“, „Den Rand habe ich mit … gebaut.“", "Mit „Texte ändern“ kommst du an den Titel und die ersten beiden Fragen.", "Zum Abgeben als PDF: „Drucken“ und dann „Als PDF speichern“ wählen."] } },
      { art: "check", titel: "Gib alles ab", min: 4, info: "Hake ab, was fertig ist.",
        liste: [
          "Motiv als <b>SVG</b>-Datei, mit einem Namen ohne Leerzeichen",
          "Motiv als <b>PNG</b>-Datei mit durchsichtigem Hintergrund",
          "<b>Ausstellungstafel</b>, als Datei gespeichert oder ausgedruckt",
          "Alles liegt an der Stelle, die deine Lehrkraft genannt hat.",
        ],
      },
      { art: "auftrag", titel: "Die Vernissage", min: 11, figur: F + "graf-froh.svg", stopp: "Applaus für alle. Dann geht es weiter.",
        liste: [
          "Hängt eure Tafeln auf oder zeigt sie auf den Bildschirmen.",
          "Geht in Ruhe herum wie in einer Galerie. Schreibt zu mindestens <b>drei</b> Motiven einen Satz: „Mir gefällt …, weil …“",
          "Stellt euer Motiv in <b>30 Sekunden</b> vor: Was ist zu sehen? Was bedeutet es? Was war am schwierigsten?",
          "Wählt zum Schluss gemeinsam das Motiv, das wirklich auf den Hoodie kommt.",
        ],
        hilfe: [
          "Schreibt etwas Genaues: nicht „schön“, sondern „Der Hut als Buchstabe A ist schlau, weil man ihn zweimal lesen kann“.",
        ],
      },
      { art: "spiel", titel: "Kuhfladen-Bingo", min: 11, wort: "Zum Schluss", figur: " ", info: "Ein alter Brauch auf Dorffesten: Die Kuh entscheidet, wer gewinnt. Wissen hilft trotzdem.", name: "kuh-fladen",
        daten: {
          fragen: [
            ["Was wird beim Vergrößern unscharf?", ["*die Pixelgrafik", "die Vektorgrafik", "beide"], "Ihre Pixel werden nur größer, nicht mehr."],
            ["Ein Bild hat 200 × 100 Pixel und 24 Bit Farbtiefe. Wie groß ist es ohne Kompression?", ["20 kB", "*60 kB", "480 kB"], "200 · 100 · 24 : 8 = 60 000 Byte."],
            ["Ein Poster ist 100 cm breit, man steht einen Meter davor. Welche Dichte genügt?", ["30 ppi", "*100 ppi", "600 ppi"], "300 ppi braucht man nur in der Hand."],
            ["Rot 255, Grün 255, Blau 0 ergibt …", ["Violett", "Braun", "*Gelb"], "R. G. Bär hat keinen gelben Scheinwerfer und braucht auch keinen."],
            ["Wofür steht das K in CMYK?", ["Kontrast", "*Key, also Schwarz", "Klarlack"], "Key ist die Druckplatte, an der die anderen ausgerichtet werden."],
            ["Aufkleber mit durchsichtigem Hintergrund, als Pixelgrafik: Welches Format?", ["JPG", "*PNG", "TXT"], "JPG füllt das Durchsichtige mit Weiß."],
            ["Du malst mit Schwarz auf eine Ebenenmaske. Die Stelle wird …", ["schwarz", "*unsichtbar", "gelöscht"], "Schwarz versteckt, Weiß zeigt. Gelöscht ist nichts."],
            ["Woran erkennst du eine schlechte Montage?", ["an der Dateigröße", "*an Licht und Schatten, die nicht zusammenpassen", "am Dateinamen"], "Auch helle Ränder und gleiche Muster verraten viel."],
            ["Im SVG-Code steht circle cx=\"60\" cy=\"40\" r=\"20\". Wo ist der linke Rand?", ["bei x = 60", "*bei x = 40", "bei x = 20"], "60 − 20 = 40. cx ist die Mitte."],
            ["12 Blütenblätter liegen gleichmäßig im Kreis. Um wie viel Grad wird jedes gedreht?", ["12°", "*30°", "45°"], "360° : 12 = 30°."],
            ["An welchem Knoten darf die Linie einen Knick machen?", ["am runden", "am symmetrischen", "*an der Ecke"], "Dort bewegt sich jeder Griff für sich."],
            ["Zwei Kreise, der kleine liegt oben. Welcher Befehl macht einen Ring?", ["Vereinigung", "*Differenz", "Überschneidung"], "Der kleine wird aus dem großen ausgestochen."],
          ],
        },
      },
      { art: "check", titel: "Schätz dich selbst ein", min: 4, figur: F + "ixel-jubelt.svg", info: "Hake ab, was du jemandem erklären könntest. Der Rest steht auf dem Spickzettel.",
        liste: [
          "den Unterschied zwischen Pixelgrafik und Vektorgrafik",
          "Dateigröße und ppi berechnen",
          "RGB, CMYK und das passende Format wählen",
          "Ebenen und Masken benutzen",
          "mit Knoten, Griffen und Verknüpfungen zeichnen",
          "was ich mit fremden Bildern darf und was nicht",
        ],
      },
      { art: "auftrag", titel: "Weiter zu Hause", zusatz: "Für Schnelle",
        liste: [
          "Beide Programme gibt es auch ohne Aufträge: <a href=\"werkstatt.html\" target=\"_blank\" rel=\"noopener\">Werkstatt öffnen</a>.",
          "Gestalte ein Profilbild, einen Aufkleber für dein Heft oder die Einladung zu deinem Geburtstag.",
          "Möchtest du mit den Programmen der Profis arbeiten? Inkscape und GIMP sind kostenlos. Deine SVG- und ORA-Dateien lassen sich dort öffnen.",
        ],
      },
    ],
  },
);
}

/* Informatik, Modul 2.8.1: Computergrafik. 14 Kacheln.

   Jede Kachel dauert etwa 45 Minuten und besteht aus Schritten. Ein Schritt ist eine Bildschirmseite (oder mehrere, wenn er mehrere Aufgaben hat).
   Bei art steht, was für ein Schritt es ist, bei min die Zeit in Minuten, bei hilfe stehen die Tipps. zusatz: "Für Schnelle" zählt nicht zur Zeit.
   Alle Arten von Schritten sind in der Anleitung erklärt: README.md in diesem Ordner.
   Aufträge für die Vektorwerkstatt und die Pixelwerkstatt haben die art "vektor" oder "pixel". Startbilder und Ziele stehen in vorlagen-2-8-1.js. */
THEMEN.i281.kapitel = [
  // ---------- 1: Pixel oder Vektor? ----------
  {
    titel: "Pixel oder Vektor?", bild: "bilder/informatik/i281-1.svg", info: "Zwei Arten, ein Bild zu speichern",
    arbeitsblatt: "IT-2-8-1-01", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Zoome in ein Foto, bis nur noch bunte Kästchen übrig sind. Zoome dann in einen Buchstaben auf dieser Seite: Sein Rand bleibt glatt, egal wie nah du herangehst. Heute findest du heraus, warum.",
    schritte: [
      { art: "werkzeug", titel: "Zoom dich hinein", min: 3, info: "Zweimal dasselbe Boot. Schieb den Regler nach rechts und schau auf die Ränder.", name: "lupe",
        hilfe: [
          "Schieb den Regler ganz nach rechts. Schau dir den Rand des roten Segels an.",
          "Links bleibt die Zahl der Pixel immer gleich, sie werden nur größer. Rechts zeichnet der Computer das Boot neu.",
        ],
      },
      { art: "lies", titel: "Zwei Baupläne für ein Bild", min: 3,
        text: [
          "Eine <b>Pixelgrafik</b> besteht aus vielen kleinen Quadraten in einem Raster. Der Computer merkt sich für jedes <b>Pixel</b> eine Farbe. Fotos sind immer Pixelgrafiken.",
          "Eine <b>Vektorgrafik</b> besteht aus Formen, die mit Zahlen beschrieben sind: „Kreis, Mitte bei 200 | 150, Radius 80, Farbe Blau“. Der Computer zeichnet sie bei jeder Größe neu. Logos, Schriften und Verkehrsschilder sind meistens Vektorgrafiken.",
        ],
        hilfe: [
          "Stell dir ein Bild aus Bügelperlen vor: Das ist eine Pixelgrafik. Jede Perle hat eine Farbe. Eine Vektorgrafik ist wie eine Bastelanleitung: „Schneide einen roten Kreis aus und klebe ihn in die Mitte.“",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Eine Pixelgrafik besteht aus einem Raster von [[Quadraten]]. Vergrößerst du sie stark, siehst du [[Treppen]] am Rand. Eine Vektorgrafik beschreibt [[Formen]] mit Zahlen. Beim Vergrößern bleibt ihr Rand [[glatt]]. Ein Foto wird als [[Pixelgrafik]] gespeichert, ein Logo am besten als [[Vektorgrafik]].", blatt: 1 },
      { art: "pixel", titel: "Ein Herz aus Pixeln", min: 9, info: "Die Pixelwerkstatt läuft im Browser. Du musst nichts installieren.", bild: "bilder/informatik/i281-herzPixel.png", alt: "Rotes Herz aus Pixeln", start: "leer16", ziel: "herzPixel", werkzeug: "pixelstift", reiter: "farbe", mal: {"vorn": "#c8102e"}, dateiname: "pixelherz",
        text: [
          "Male das Herz auf ein Raster aus 16 mal 16 Pixeln.",
        ],
        auftraege: [
          {"k": "Male den Rand", "t": "Male zuerst nur den <b>Rand</b> des Herzens. Rechts oben siehst du, wie er aussehen soll. Ein Klick färbt ein Pixel.", "p": [{"pixel": "herzRand", "min": 0.84}], "tipp": ["Mit gedrückter Maustaste malst du mehrere Pixel hintereinander.", "Verklickt? Mit Strg+Z nimmst du den letzten Schritt zurück."], "zeig": ["pixelstift"], "ziel": "herzRand"},
          {"k": "Fülle das Herz", "t": "Nimm das Werkzeug <b>Füllen</b> und klicke in die Mitte des Herzens.", "p": [{"pixel": "herzPixel", "min": 0.9}], "tipp": ["Läuft die Farbe aus? Dann hat dein Rand eine Lücke. Drücke Strg+Z, schließe die Lücke und versuche es noch einmal."], "zeig": ["fuellen"]},
          {"k": "Sieh dir die echte Größe an", "t": "Verkleinere die Ansicht oben mit dem Minus, bis dort etwa <b>100 %</b> steht, oder drücke die Taste 1. So klein ist dein Bild wirklich.", "p": [{"zoom": [85, 118]}], "tipp": ["Die Taste 5 zeigt danach wieder das ganze Bild groß."], "zeig": ["kleiner"]},
        ],
      },
      { art: "vektor", titel: "Dasselbe Herz aus Formen", min: 10, info: "Jetzt mit der Vektorwerkstatt. Ein Quadrat und zwei Kreise genügen.", bild: "bilder/informatik/i281-herzVektor.svg", alt: "Rotes Herz mit glattem Rand", start: {"b": 400, "h": 400}, ziel: "herzVektor", stil: {"fuell": "#c8102e", "rand": null}, dateiname: "vektorherz",
        auftraege: [
          {"k": "Quadrat mit 160 px", "t": "Nimm das Werkzeug <b>Rechteck</b>, halte <b>Strg</b> gedrückt und ziehe ein Quadrat auf. Stelle oben <b>B</b> und <b>H</b> auf 160.", "p": [{"typ": "rechteck", "b": 160, "h": 160}], "tipp": ["Auf dem Tablet findest du Strg als Knopf unten links.", "Klicke in das Feld B, tippe 160 und drücke Enter. Danach dasselbe bei H."], "zeig": ["rechteck", "b", "h"]},
          {"k": "Um 45° drehen", "t": "Trage oben bei <b>Winkel</b> 45 ein. Das Quadrat steht jetzt auf der Spitze.", "p": [{"typ": "rechteck", "b": 160, "h": 160, "w": 45, "gleich": 90}], "tipp": ["Ist das Feld nicht zu sehen? Dann klicke das Quadrat zuerst an."], "zeig": ["w"]},
          {"k": "Kreis mit 160 px", "t": "Zeichne mit dem Werkzeug <b>Ellipse</b> einen Kreis. B und H sind wieder 160.", "p": [{"typ": "ellipse", "b": 160, "h": 160}], "tipp": ["Strg gedrückt halten macht aus der Ellipse einen Kreis."], "zeig": ["ellipse"]},
          {"k": "Kreis duplizieren", "t": "Drücke <b>Strg+D</b>. Die Kopie liegt genau auf dem Original. Zieh sie zur Seite.", "p": [{"typ": "ellipse", "b": 160, "h": 160, "n": 2}, {"tat": "verschieben"}], "tipp": ["Das Zeichen zum Duplizieren steht auch oben in der Leiste."], "zeig": ["doppelt"]},
          {"k": "Herz zusammenbauen", "t": "Schiebe die Kreise auf die beiden oberen Kanten des Quadrats, bis dein Bild wie das Ziel aussieht.", "p": [{"deckung": "herzVektor", "frei": true, "min": 0.93}], "tipp": ["Die Mitte jedes Kreises liegt genau in der Mitte einer Kante.", "Mit den Pfeiltasten verschiebst du ein Objekt Pixel für Pixel."]},
          {"k": "Bauplan lesen", "t": "Wähle alles aus (<b>Strg+A</b>) und klicke rechts auf <b>Code</b>. Drei Formen, wenige Zahlen: Mehr muss der Computer sich nicht merken.", "p": [{"tat": "reiter:code"}], "tipp": ["„rect“ ist das Quadrat, „circle“ sind die Kreise, „fill“ ist die Füllung."], "zeig": ["r-code"]},
        ],
      },
      { art: "blatt", titel: "Vergleiche die beiden", min: 5, loesung: "<ul><li><b>Besteht aus:</b> einzelnen Pixeln mit je einer Farbe | Formen, die mit Zahlen beschrieben sind</li><li><b>Beim Vergrößern:</b> Treppen, unscharf | bleibt glatt</li><li><b>Gut geeignet für:</b> Fotos, gemalte Bilder | Logos, Schriften, Symbole, Pläne</li><li><b>Schlecht geeignet für:</b> Logos, die groß gedruckt werden | Fotos mit vielen Einzelheiten</li></ul>", blatt: 2,
        text: [
          "Vergleiche auf dem Arbeitsblatt Pixelgrafik und Vektorgrafik. Denk dabei an deine beiden Herzen.",
        ],
        hilfe: [
          "Schau noch einmal auf deine beiden Herzen und zoome hinein.",
          "Pixelgrafik: Raster, Treppen, Foto. Vektorgrafik: Formen, glatt, Logo. Ordne diese Wörter den Zeilen zu.",
        ],
      },
      { art: "ordnen", titel: "Was passt besser?", min: 3, gruppen: ["Pixel", "Vektor"],
        dinge: [
          ["Foto vom Wandertag", 0],
          ["Logo auf dem Trikot und auf dem Bus", 1],
          ["Verkehrsschild", 1],
          ["Bildschirmfoto", 0],
          ["Buchstaben auf einer Webseite", 1],
          ["Eingescannte Zeichnung", 0],
        ],
        hilfe: [
          "Frage dich: Hat das Bild sehr viele Einzelheiten wie ein Foto? Dann Pixel. Besteht es aus wenigen klaren Formen? Dann Vektor.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Wie viele Pixel hat ein Bild mit 16 mal 16 Pixeln?", "256", "16 · 16 = 256."],
          ["Du willst ein Logo von 5 cm auf 5 m vergrößern. Was brauchst du?", ["ein Foto vom Logo", "*eine Vektorgrafik", "ein Bildschirmfoto"], "Die Vektorgrafik wird bei jeder Größe neu berechnet."],
          ["Was steht in der Datei einer Vektorgrafik?", ["die Farbe jedes Pixels", "*Formen mit Lage, Größe und Farbe", "nur der Name des Bildes"], "Genau das hast du unter „Code“ gesehen."],
          ["Eine Katze soll mit jedem Haar gut aussehen. Was passt?", ["*Pixelgrafik", "Vektorgrafik"], "Tausende feine Härchen lassen sich kaum als Formen beschreiben."],
        ],
        hilfe: [
          "Ein Raster aus 16 Spalten und 16 Zeilen: Rechne mal, nicht plus.",
        ],
      },
      { art: "pixel", titel: "Dein eigenes Pixelbild", info: "32 mal 32 Pixel, mehr hast du nicht.", zusatz: "Für Schnelle", start: "leer32", werkzeug: "pixelstift", reiter: "farbe", dateiname: "pixelbild",
        auftraege: [
          {"k": "Denk dir ein Motiv aus", "t": "Überlege dir ein einfaches Motiv: ein Gesicht, ein Tier, ein Gegenstand. Male zuerst den Umriss in einer dunklen Farbe."},
          {"k": "Gib ihm Farbe", "t": "Fülle die Flächen. Eine zweite, etwas dunklere Farbe an einer Seite sieht wie Schatten aus.", "tipp": ["Dunkler wird eine Farbe, wenn du R, G und B gleichmäßig verkleinerst."]},
          {"k": "Exportiere dein Bild", "t": "Wähle <b>Datei</b>, dann <b>Exportieren</b> und speichere es als PNG.", "p": [{"tat": "exportieren"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 2: Auflösung ----------
  {
    titel: "Auflösung", bild: "bilder/informatik/i281-2.svg", info: "Pixel, ppi und Kompression",
    arbeitsblatt: "IT-2-8-1-02", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt, Taschenrechner",
    start: "Ein Foto vom Handy hat 12 Millionen Pixel. Mit drei Farbwerten pro Pixel wären das 36 Megabyte. Trotzdem ist die Datei nur etwa 3 Megabyte groß. Wo ist der Rest geblieben?",
    schritte: [
      { art: "aufgaben", titel: "Wie viele Pixel sind das?", min: 3,
        aufgaben: [
          ["Ein Bildschirm hat 1920 mal 1080 Pixel. Wie viele sind das ungefähr?", ["200 000", "*2 Millionen", "20 Millionen"], "1920 · 1080 = 2 073 600."],
          ["Ein Handyfoto hat 4000 mal 3000 Pixel. Wie viele Millionen Pixel (Megapixel) sind das?", "12", "4000 · 3000 = 12 000 000."],
        ],
        hilfe: [
          "Breite mal Höhe ergibt die Zahl der Pixel. Eine Million Pixel heißt Megapixel.",
          "Rechne grob: 2000 · 1000 sind 2 Millionen.",
        ],
      },
      { art: "lies", titel: "Was heißt Auflösung?", min: 3,
        text: [
          "Bei einem Bild meint <b>Auflösung</b> oft die Pixelmaße, zum Beispiel 4000 × 3000.",
          "Beim Drucken zählt, wie dicht die Pixel liegen. Das misst man in <b>ppi</b>, „pixels per inch“, also Pixel pro Zoll. Ein Zoll sind 2,54 cm. Drucker geben <b>dpi</b> an, „dots per inch“, Druckpunkte pro Zoll.",
          "<b>300 ppi</b> gelten als scharf für alles, was man aus der Nähe ansieht. Bei einem großen Plakat reichen 100 ppi, denn man steht weiter weg.",
        ],
        hilfe: [
          "Zeichne in Gedanken einen Strich, der 2,54 cm lang ist. Wie viele Pixel passen darauf? Diese Zahl heißt ppi. Viele kleine Pixel sehen scharf aus, wenige große sehen pixelig aus.",
        ],
      },
      { art: "werkzeug", titel: "Wie groß darf das Foto werden?", min: 4, info: "Verändere beide Regler. Finde heraus: Wie breit kannst du ein Foto mit 3000 Pixeln drucken, damit es scharf bleibt?", name: "druck",
        hilfe: [
          "Stelle zuerst 3000 Pixel ein. Schieb dann nur den Regler für die Breite in Zentimetern.",
          "Suche die größte Breite, bei der noch mindestens 300 ppi angezeigt werden. Es sind rund 25 cm.",
        ],
      },
      { art: "aufgaben", titel: "Rechne wie eine Druckerei", min: 4,
        aufgaben: [
          ["Ein Foto ist 3000 Pixel breit und soll 300 ppi haben. Wie viele Zoll breit wird der Druck?", "10", "3000 : 300 = 10 Zoll, das sind 25,4 cm."],
          ["Ein Bild aus dem Internet ist 600 Pixel breit. Du druckst es 25,4 cm breit, also 10 Zoll. Wie viel ppi hat es dann?", "60", "600 : 10 = 60 ppi. Das wird unscharf."],
          ["Dein Plakat ist 40 Zoll breit und braucht 100 ppi. Wie viele Pixel muss das Bild breit sein?", "4000", "40 · 100 = 4000 Pixel."],
        ],
        hilfe: [
          "Pixel geteilt durch Zoll ergibt ppi. Pixel geteilt durch ppi ergibt Zoll. Zoll mal ppi ergibt Pixel.",
        ],
      },
      { art: "lies", titel: "Farbtiefe und Dateigröße", min: 3,
        text: [
          "Die <b>Farbtiefe</b> sagt, wie viele Bit für die Farbe eines Pixels gespeichert werden. Üblich sind <b>24 Bit</b>: 8 Bit für Rot, 8 für Grün, 8 für Blau. Damit gibt es rund 16,8 Millionen Farben.",
          "<b>So rechnest du die Größe ohne Kompression aus:</b> Breite mal Höhe mal Farbtiefe, dann durch 8. Das Ergebnis sind Byte.",
          "Beispiel: 100 × 100 Pixel mit 24 Bit sind 100 · 100 · 24 : 8 = 30 000 Byte, also 30 kB.",
        ],
        hilfe: [
          "Jedes Pixel braucht drei Zahlen: für Rot, Grün und Blau. Jede Zahl belegt 1 Byte. Ein Pixel braucht also 3 Byte. Zähle die Pixel und nimm mal 3.",
        ],
      },
      { art: "blatt", titel: "Rechne Dateigrößen aus", min: 7, kontrolle: {"frage": "Wie viele kB hat das Webbild?", "code": "1440"}, loesung: "<ul><li>Symbol: 32 · 32 · 24 : 8 = 3072 Byte, rund 3 kB</li><li>Webbild: 800 · 600 · 24 : 8 = 1 440 000 Byte = 1440 kB = 1,44 MB</li><li>Handyfoto: 4000 · 3000 · 24 : 8 = 36 000 000 Byte = 36 MB</li><li>Scan: 2000 · 3000 · 1 : 8 = 750 000 Byte = 750 kB</li></ul><p>3 MB von 36 MB sind nur noch ein Zwölftel.</p>", blatt: 1,
        text: [
          "Rechne auf dem Arbeitsblatt aus, wie groß vier Bilder ohne Kompression wären.",
          "Rechne mit 1 kB = 1000 Byte und 1 MB = 1000 kB.",
        ],
        hilfe: [
          "24 Bit sind 3 Byte. Du kannst also einfach Breite · Höhe · 3 rechnen.",
          "Für das Webbild: 800 · 600 = 480 000 Pixel. 480 000 · 3 = …",
          "Von Byte zu kB teilst du durch 1000, von kB zu MB noch einmal durch 1000.",
        ],
      },
      { art: "lies", titel: "Kompression: kleiner machen", min: 3,
        text: [
          "<b>Verlustfrei:</b> Gleiche Pixel hintereinander werden zusammengefasst, etwa „50-mal Weiß“. Beim Öffnen entsteht wieder genau dasselbe Bild. So arbeiten PNG und GIF.",
          "<b>Verlustbehaftet:</b> Einzelheiten, die das Auge kaum bemerkt, werden weggelassen. Das spart viel mehr, lässt sich aber nicht rückgängig machen. So arbeitet JPG.",
          "Jedes Mal, wenn du ein JPG änderst und neu speicherst, geht wieder etwas verloren.",
        ],
        hilfe: [
          "Verlustfrei ist wie Vakuumieren: Beim Auspacken ist alles wieder da. Verlustbehaftet ist wie eine Zusammenfassung: Sie ist viel kürzer, aber manche Einzelheiten fehlen für immer.",
        ],
      },
      { art: "werkzeug", titel: "Pixel zusammenfassen", min: 5, info: "So ähnlich funktioniert verlustfreie Kompression. Schaffst du beide Ziele?", name: "lauflaenge",
        hilfe: [
          "Zusammengefasst wird, was nebeneinander gleich ist. 24-mal Weiß wird zu „24W“, das sind nur drei Zeichen.",
          "Für das zweite Ziel: Wechsle die Farbe bei jedem Pixel. Aus „W“ wird dann „1W“, das ist länger als vorher.",
        ],
      },
      { art: "werkzeug", titel: "Wie weit geht es mit JPG?", min: 5, info: "Ziehe die Qualität langsam nach unten. Ab wann stört es dich? Vergleiche Foto und Schrift.", name: "kompression",
        hilfe: [
          "Schau beim Foto auf das Fell und bei der Schrift auf den Rand der Buchstaben.",
          "Vergleiche die Zeilen PNG und JPG einmal für das Foto und einmal für die Schrift. Bei welchem Bild lohnt sich JPG?",
        ],
      },
      { art: "paare", titel: "Welches Format passt?", min: 4,
        paare: [
          ["JPG", "Fotos für Webseiten, kleine Dateien"],
          ["PNG", "Bildschirmfotos und Bilder mit durchsichtigem Hintergrund"],
          ["GIF", "Kurze Animationen mit höchstens 256 Farben"],
          ["TIF", "Fotos für die Druckerei, ohne Verlust, sehr groß"],
          ["SVG", "Logos und Symbole als Vektorgrafik"],
        ],
        hilfe: [
          "GIF kennst du von kurzen, sich wiederholenden Bildern in Chats. SVG ist das einzige Vektorformat in der Liste.",
        ],
      },
      { art: "aufgaben", titel: "Speicherprofi", zusatz: "Für Schnelle",
        aufgaben: [
          ["Eine Speicherkarte hat 64 GB, ein Foto braucht 4 MB. Wie viele Fotos passen darauf? (1 GB = 1000 MB)", "16000~16 000~16.000", "64 000 : 4 = 16 000 Fotos."],
          ["Eine Sekunde Video besteht aus 25 Bildern mit je 1920 × 1080 Pixeln und 24 Bit. Wie groß wäre sie ohne Kompression ungefähr?", ["1,5 MB", "15 MB", "*155 MB"], "25 · 1920 · 1080 · 3 Byte sind rund 155 Millionen Byte."],
          ["Ein Röntgenbild soll verkleinert werden. Warum nimmt die Ärztin kein JPG?", ["JPG kann kein Grau", "*Beim Weglassen könnte ein feiner Riss verschwinden", "JPG-Dateien sind zu groß"], "Wo jede Einzelheit zählt, nimmt man verlustfreie Kompression."],
          ["Welches Bild wird als PNG besonders klein?", ["*ein einfarbiges Schild", "ein Foto von einer Wiese", "ein Foto von Konfetti"], "Große gleiche Flächen lassen sich gut zusammenfassen."],
        ],
      },
    ],
  },

  // ---------- 3: Farbe und Filter ----------
  {
    titel: "Farbe und Filter", bild: "bilder/informatik/i281-3.svg", info: "RGB, CMYK und ein erster Blick",
    arbeitsblatt: "IT-2-8-1-03", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Schau mit einer Lupe auf deinen Bildschirm. Dort gibt es kein Gelb, nur winzige Lämpchen in Rot, Grün und Blau. Und trotzdem siehst du eine gelbe Banane.",
    schritte: [
      { art: "werkzeug", titel: "Mische die Zielfarbe", min: 6, info: "Misch zuerst mit Licht (RGB). Wechsle danach zu Druckfarbe (CMYK) und versuche dieselben Farben.", name: "mischer",
        hilfe: [
          "Gelb im RGB-Modell: Rot und Grün ganz nach rechts, Blau auf 0.",
          "Orange ist Gelb mit weniger Grün. Rosa ist Rot mit viel Weiß, also alle drei Regler weit oben.",
          "Bei CMYK ist es umgekehrt: Wenig Farbe ergibt helle Töne.",
        ],
      },
      { art: "lies", titel: "Licht oder Druckfarbe?", min: 3,
        text: [
          "<b>RGB</b> steht für Rot, Grün, Blau. Bildschirme mischen <b>Licht</b>: Je mehr du dazugibst, desto heller wird es. Alle drei zusammen ergeben Weiß. Man nennt das <b>additiv</b>.",
          "<b>CMYK</b> steht für Cyan, Magenta, Yellow (Gelb) und Key (Schwarz). Drucker mischen <b>Farbe auf Papier</b>: Je mehr du dazugibst, desto dunkler wird es. Man nennt das <b>subtraktiv</b>.",
          "Werte: RGB geht von 0 bis 255, CMYK von 0 % bis 100 %.",
        ],
        hilfe: [
          "Bildschirm = Licht: Alles an ergibt Weiß, alles aus ergibt Schwarz. Papier = Farbe: Keine Farbe ergibt Weiß, viel Farbe wird dunkel.",
        ],
      },
      { art: "ordnen", titel: "RGB oder CMYK?", min: 3, gruppen: ["RGB", "CMYK"],
        dinge: [
          ["Handydisplay", 0],
          ["Gedruckte Schülerzeitung", 1],
          ["Beamer", 0],
          ["Plakat aus der Druckerei", 1],
          ["Alle Werte auf 0 ergeben Schwarz", 0],
          ["Alle Werte auf 0 ergeben Weiß", 1],
        ],
        hilfe: [
          "Leuchtet das Gerät? Dann RGB. Kommt Farbe auf Papier? Dann CMYK.",
        ],
      },
      { art: "tabelle", titel: "Lies die Farbwerte", min: 4, info: "Trage die Farbe ein. Eine Farbe ist schon gelöst.", kopf: ["Rot", "Grün", "Blau", "Farbe"],
        zeilen: [
          ["255", "0", "0", "Rot"],
          ["0", "0", "0", "[[Schwarz]]"],
          ["255", "255", "255", "[[Weiß~Weiss]]"],
          ["255", "255", "0", "[[Gelb]]"],
          ["0", "0", "255", "[[Blau]]"],
          ["128", "128", "128", "[[Grau]]"],
        ],
        hilfe: [
          "255 heißt: volles Licht. 0 heißt: aus.",
          "Sind alle drei Werte gleich, entsteht nie eine bunte Farbe, sondern Schwarz, Grau oder Weiß.",
        ],
      },
      { art: "lies", titel: "Warum der Druck anders aussieht", min: 2,
        text: [
          "Ein leuchtendes Neongrün vom Bildschirm kann ein normaler Drucker nicht treffen, denn seine Farben leuchten nicht. <b>Farbmanagement</b> sorgt dafür, dass Farben auf jedem Gerät möglichst ähnlich aussehen. Dazu gehört zu jedem Bild ein <b>Farbprofil</b>. Für das Internet nimmt man meistens „sRGB“.",
          "Wer etwas drucken lässt, macht deshalb vorher einen Probedruck.",
        ],
        hilfe: [
          "Dein Bildschirm leuchtet, Papier nicht. Darum wirken gedruckte Farben oft matter. Farbprofile sind wie Übersetzer zwischen den Geräten.",
        ],
      },
      { art: "pixel", titel: "Lerne die Pixelwerkstatt kennen", min: 13, info: "Heute wird nur ausprobiert. Kaputt machen kannst du nichts.", bild: "bilder/werkstatt/kaffee.jpg", alt: "Rote Kaffeetasse auf einem Holztisch", start: "kaffee", dateiname: "kaffee", mal: {"vorn": "#ffffff", "gr": 24, "haerte": 30},
        auftraege: [
          {"k": "Färbe das Foto um", "t": "Öffne oben das Menü <b>Farben</b>, dann <b>Farbton und Sättigung</b>. Schiebe den Farbton, bis die Untertasse blau ist. Klicke auf <b>Anwenden</b>.", "p": [{"tat": "farben:farbton"}], "tipp": ["Rechts erscheint ein Feld mit drei Reglern. Der oberste ist der Farbton."], "zeig": ["m-farben"]},
          {"k": "Mach es rückgängig", "t": "Drücke <b>Strg+Z</b> oder den gebogenen Pfeil oben. Das klappt bei jedem Schritt.", "p": [{"tat": "rueckgaengig"}], "zeig": ["rueck"]},
          {"k": "Probiere zwei Filter", "t": "Wende im Menü <b>Filter</b> zwei verschiedene Filter an. Mach sie danach wieder rückgängig.", "p": [{"tat": "filter", "n": 2}], "tipp": ["Ein Filter verändert alle Pixel nach einer Regel. „Bleistiftzeichnung“ und „Ölgemälde“ sind besonders deutlich."], "zeig": ["m-filter"]},
          {"k": "Verpixle nur die Tasse", "t": "Nimm <b>Ellipse</b> und ziehe sie über die Tasse. Wähle dann <b>Filter</b>, <b>Verpixeln</b>. Nur die Auswahl ändert sich.", "p": [{"tat": "filter:verpixeln"}, {"auswahl": [0.02, 0.7]}], "tipp": ["Die laufende gestrichelte Linie zeigt dir, was ausgewählt ist."], "zeig": ["ellipse", "m-filter"]},
          {"k": "Male auf eine neue Ebene", "t": "Drücke <b>Esc</b>, damit nichts mehr ausgewählt ist. Klicke rechts auf <b>Neue Ebene</b> und male mit dem <b>Pinsel</b> weißen Dampf über die Tasse.", "p": [{"ebenen": 2}, {"tat": "malen:pinsel"}], "tipp": ["Eine Ebene ist wie eine durchsichtige Folie über dem Foto."], "zeig": ["eneu", "pinsel"]},
          {"k": "Mach den Dampf durchsichtig", "t": "Stelle bei <b>Ebenen</b> die Deckkraft auf etwa 50 %.", "p": [{"ebene": {"deck": [0.3, 0.7]}}], "zeig": ["e-deck"]},
          {"k": "Klicke zweimal auf das Auge", "t": "Blende die Ebene mit dem <b>Auge</b> aus und wieder ein. Das Foto darunter hat sich nie verändert.", "p": [{"tat": "ebene:sicht", "n": 2}]},
        ],
      },
      { art: "blatt", titel: "Dein Lexikon", min: 6, loesung: "<ul><li><b>Filter:</b> verändert alle Pixel nach einer festen Regel, zum Beispiel weichzeichnen</li><li><b>Auswahl:</b> der Teil des Bildes, der gerade bearbeitet wird</li><li><b>Ebene:</b> durchsichtige Folie, die über anderen Folien liegt</li><li><b>Deckkraft:</b> sagt, wie durchsichtig etwas ist</li><li><b>RGB:</b> Farben aus rotem, grünem und blauem Licht, für Bildschirme</li><li><b>CMYK:</b> Farben aus Cyan, Magenta, Gelb und Schwarz, für den Druck</li><li><b>Farbmanagement:</b> sorgt dafür, dass Farben auf allen Geräten ähnlich aussehen</li></ul>", blatt: 1,
        text: [
          "Schreibe auf dem Arbeitsblatt dein eigenes kleines Lexikon: sieben Begriffe, je ein Satz. Du brauchst es im ganzen Modul.",
        ],
        hilfe: [
          "Beginne mit „Damit kann man …“ oder „Das ist …“.",
          "Ebene: Denk an die Folie mit dem weißen Dampf. Auswahl: Denk an die gestrichelte Linie um die Tasse.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Rot 255, Grün 255, Blau 0: Welche Farbe siehst du?", ["Orange", "*Gelb", "Braun"], "Rotes und grünes Licht ergeben zusammen Gelb."],
          ["Du gestaltest ein Plakat für die Druckerei. Welches Farbmodell verwendet sie?", ["RGB", "*CMYK"], "Druckfarben mischen sich subtraktiv."],
          ["Du malst einen Bart auf ein Foto. Warum legst du dafür eine neue Ebene an?", ["*Das Foto darunter bleibt unverändert", "Die Datei wird dadurch kleiner", "Nur so sind Farben möglich"], "Gefällt dir der Bart nicht mehr, löschst du einfach die Ebene."],
        ],
        hilfe: [
          "Schau noch einmal auf die Seite „Licht oder Druckfarbe?“: Bildschirme leuchten, Druckfarbe nicht.",
        ],
      },
      { art: "werkzeug", titel: "Farbmischer für Profis", info: "Fünf schwierige Farben. Schaffst du sie auch mit CMYK?", zusatz: "Für Schnelle", name: "mischer", daten: {"ziele": [["Olivgrün", "#6b7a1e"], ["Lachsrosa", "#fa8072"], ["Petrol", "#0b6e6e"], ["Flieder", "#c8a2e0"], ["Schokobraun", "#5a3217"]]} },
    ],
  },

  // ---------- 4: Fotos bearbeiten ----------
  {
    titel: "Fotos bearbeiten", bild: "bilder/informatik/i281-4.svg", info: "Zuschneiden, Licht, Ebenen, Masken",
    arbeitsblatt: "IT-2-8-1-04", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Die Katze schaut genau in die Kamera, und dann das: zu dunkel, blau und ein Finger vor der Linse. Löschen? Nein. Das Foto lässt sich retten.",
    schritte: [
      { art: "finde", titel: "Was stimmt hier nicht?", min: 3, info: "Klicke alles an, was an diesem Foto schiefgegangen ist.", bild: "bilder/werkstatt/katze-misslungen.jpg", alt: "Dunkles, bläuliches Foto einer Katze, links unten ein Finger",
        teile: [
          ["Das Foto ist zu dunkel.", "Dagegen helfen Tonwerte oder Helligkeit."],
          ["Die Katze schaut in die Kamera.", ""],
          ["Alles sieht bläulich aus.", "Das nennt man Farbstich. Die Farbtemperatur gleicht ihn aus."],
          ["Links unten ragt ein Finger ins Bild.", "Den schneidest du einfach weg."],
          ["Man erkennt die Augen gut.", ""],
        ],
        hilfe: [
          "Es sind drei Fehler. Schau auf die Helligkeit, auf die Farbe und auf die Ecke links unten.",
        ],
      },
      { art: "pixel", titel: "Rette das Foto", min: 10, bild: "bilder/werkstatt/katze-misslungen.jpg", alt: "Das misslungene Foto", start: "bilder/werkstatt/katze-misslungen.jpg", ziel: "katzeFertig", dateiname: "katze", werkzeug: "zuschneiden",
        text: [
          "Diese Schritte helfen bei fast jedem Foto.",
        ],
        auftraege: [
          {"k": "Zuschneiden", "t": "Nimm <b>Zuschneiden</b> und ziehe einen Rahmen, in dem der Finger nicht mehr vorkommt. Drücke dann <b>Enter</b>.", "p": [{"tat": "zuschneiden"}], "tipp": ["Du kannst den Rahmen an den Quadraten noch verändern.", "Lass die Augen nicht genau in der Mitte, sondern auf einer der dünnen Linien liegen. Das wirkt spannender."], "zeig": ["zuschneiden"]},
          {"k": "Aufhellen", "t": "Öffne <b>Farben</b>, dann <b>Tonwerte</b>. Schiebe <b>Weiß</b> nach links bis zum Ende der Säulen und <b>Mitte</b> etwas nach rechts.", "p": [{"hell": [88, 200]}], "tipp": ["Die Säulen zeigen, wie viele Pixel dunkel und wie viele hell sind. Rechts ist alles leer: Helle Pixel fehlen.", "Versuche Weiß bei etwa 150 und Mitte bei etwa 120 %."], "zeig": ["m-farben"]},
          {"k": "Farbstich entfernen", "t": "Öffne <b>Farben</b>, dann <b>Farbtemperatur</b>. Schiebe den Regler zu Warm, bis das helle Fell nicht mehr blau wirkt.", "p": [{"tat": "farben:waerme"}], "zeig": ["m-farben"]},
          {"k": "Schärfen", "t": "Öffne <b>Filter</b>, dann <b>Schärfen</b>. Übertreibe nicht: Zu viel erzeugt helle Ränder.", "p": [{"tat": "filter:scharf"}], "tipp": ["Zoome auf ein Auge, dann siehst du die Wirkung am besten."], "zeig": ["m-filter"]},
          {"k": "Exportieren", "t": "Wähle <b>Datei</b>, <b>Exportieren</b>, <b>JPG</b>. Vergleiche die Dateigröße mit PNG und speichere das Foto.", "p": [{"tat": "exportieren:jpg"}], "zeig": ["m-datei"]},
        ],
      },
      { art: "lies", titel: "Masken: verstecken statt löschen", min: 3,
        text: [
          "Radierst du etwas weg, ist es weg. Eine <b>Ebenenmaske</b> versteckt es nur. Sie gehört zu einer Ebene und besteht aus Grautönen:",
          "<ul><li><b>Weiß:</b> Hier ist die Ebene sichtbar.</li><li><b>Schwarz:</b> Hier ist sie unsichtbar, du siehst die Ebene darunter.</li><li><b>Grau:</b> Hier ist sie halb durchsichtig.</li></ul>",
          "Hast du zu viel versteckt, malst du mit Weiß darüber. Deshalb arbeiten Profis fast nur mit Masken.",
        ],
        hilfe: [
          "Stell dir vor, du legst ein Blatt Papier mit Löchern auf ein Foto. Wo ein Loch ist, siehst du das Foto darunter. Schwarz schneidet ein Loch, Weiß klebt es wieder zu.",
        ],
      },
      { art: "pixel", titel: "Farbe nur in den Augen", min: 11, info: "Dieser Effekt heißt Color Key. Du kennst ihn vielleicht von Postern.", bild: "bilder/informatik/i281-katzenauge.jpg", alt: "Schwarzweißes Katzenfoto mit farbigen Augen", start: "katzeFertig", ziel: "katzenaugeZiel", dateiname: "katzenauge", mal: {"vorn": "#000000", "gr": 26, "haerte": 70, "deck": 100},
        auftraege: [
          {"k": "Ebene duplizieren", "t": "Klicke rechts bei <b>Ebenen</b> auf <b>Duplizieren</b>. Jetzt liegt das Foto zweimal übereinander.", "p": [{"ebenen": 2}], "zeig": ["edoppelt"]},
          {"k": "Oben schwarzweiß", "t": "Die obere Ebene ist markiert. Wähle <b>Farben</b>, <b>Schwarzweiß</b>.", "p": [{"tat": "farben:sw"}], "tipp": ["Das kleine Vorschaubild zeigt dir, welche Ebene du bearbeitet hast."], "zeig": ["m-farben"]},
          {"k": "Maske hinzufügen", "t": "Klicke auf <b>Maske</b>. Neben dem Vorschaubild erscheint ein weißes Kästchen: Noch ist die ganze Ebene sichtbar.", "p": [{"ebene": {"maske": true}}], "zeig": ["maskeNeu"]},
          {"k": "Augen freimalen", "t": "Nimm den <b>Pinsel</b> und <b>Schwarz</b>. Male über beide Augen. Die Farbe von unten kommt zum Vorschein.", "p": [{"gleich": "katzeFertig", "bereich": [146, 96, 46, 40], "max": 9}, {"gleich": "katzeFertig", "bereich": [303, 118, 28, 36], "max": 9}], "tipp": ["Es passiert nichts? Klicke bei der oberen Ebene auf das Kästchen der Maske. Es muss rosa umrandet sein.", "Die Farbe Schwarz findest du rechts bei „Farbe“."], "zeig": ["pinsel", "maske", "schwarz"]},
          {"k": "Ränder verbessern", "t": "Bist du über das Auge hinausgekommen? Male dort mit <b>Weiß</b>. Das Schwarzweiß kommt zurück.", "tipp": ["Mach den Pinsel für die Ränder kleiner und zoome mit Strg und dem Mausrad heran."], "zeig": ["r-farbe", "weiss"]},
        ],
      },
      { art: "paare", titel: "Welches Werkzeug hilft?", min: 3,
        paare: [
          ["Am Rand steht ein Mülleimer", "Zuschneiden"],
          ["Das Foto ist zu dunkel", "Tonwerte"],
          ["Im Lampenlicht ist alles gelblich", "Farbtemperatur"],
          ["Das Bild wirkt etwas weich", "Schärfen"],
          ["Nur ein Teil einer Ebene soll zu sehen sein", "Maske"],
        ],
        hilfe: [
          "Zwei davon findest du im Menü „Farben“, eines im Menü „Filter“, eines links in der Werkzeugleiste und eines bei den Ebenen.",
        ],
      },
      { art: "blatt", titel: "Schreib ein Bearbeitungsprotokoll", min: 7, stopp: "Vergleicht zu zweit: Habt ihr dieselbe Reihenfolge gewählt?", blatt: 1,
        text: [
          "Profis schreiben auf, was sie an einem Bild verändert haben. Fülle auf dem Arbeitsblatt dein Protokoll für das Katzenfoto aus.",
          "Du weißt die Werte nicht mehr genau? Öffne das Foto noch einmal und schau nach.",
        ],
        hilfe: [
          "Schau auf die Liste der Aufträge bei „Rette das Foto“. Jeder Auftrag ist eine Zeile.",
          "Beispiel: Farben, Tonwerte ",
          " Weiß 150, Mitte 120 % ",
          " Das Foto ist heller und kräftiger.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Du malst mit Schwarz auf eine Ebenenmaske. Was passiert?", ["Die Ebene wird schwarz", "*Die Ebene wird an dieser Stelle unsichtbar", "Das Bild wird gelöscht"], "Schwarz versteckt, Weiß zeigt."],
          ["Warum ist eine Maske besser als der Radierer?", ["*Versteckte Stellen lassen sich zurückholen", "Sie macht die Datei kleiner", "Sie funktioniert ohne Ebenen"], "Mit Weiß malst du alles wieder sichtbar."],
          ["In den Tonwerten ist rechts alles leer. Was bedeutet das?", ["Dem Bild fehlen dunkle Pixel", "*Dem Bild fehlen helle Pixel", "Das Bild ist scharf"], "Rechts stehen die hellen Pixel."],
        ],
        hilfe: [
          "Denk an die Katze: Was hast du mit Schwarz auf der Maske sichtbar gemacht?",
        ],
      },
      { art: "pixel", titel: "Gestalte ein Filmplakat", info: "Aus dem Foto einer Falcon-9-Rakete wird ein Plakat für deinen erfundenen Film.", zusatz: "Für Schnelle", bild: "bilder/werkstatt/rakete.jpg", alt: "Rakete am Abend auf der Startrampe", start: "bilder/werkstatt/rakete.jpg", dateiname: "filmplakat", mal: {"vorn": "#ffe14d"},
        auftraege: [
          {"k": "Hochformat", "t": "Schneide das Foto auf das Format <b>9 : 16</b> zu. Die Rakete steht nicht genau in der Mitte.", "p": [{"tat": "zuschneiden"}], "zeig": ["zuschneiden"]},
          {"k": "Stimmung", "t": "Verändere Farbtemperatur, Kontrast oder nimm einen Filter. Soll der Film spannend, lustig oder traurig sein?", "p": [{"tat": ["farben", "filter"]}]},
          {"k": "Titel", "t": "Schreibe mit dem Werkzeug <b>Text</b> einen Filmtitel auf das Bild.", "p": [{"ebene": {"text": true}}], "zeig": ["text"]},
          {"k": "Exportieren", "t": "Exportiere dein Plakat als PNG oder JPG.", "p": [{"tat": "exportieren"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 5: Bildmanipulation ----------
  {
    titel: "Bildmanipulation", bild: "bilder/informatik/i281-5.svg", info: "Retusche, Montage und Recht",
    arbeitsblatt: "IT-2-8-1-05", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Um 1940 verschwand ein Mann von einem berühmten Foto. Er war bei Stalin in Ungnade gefallen, und so ließ man ihn wegretuschieren. Am Computer war das noch nicht möglich. Heute dauert es nur Sekunden.",
    schritte: [
      { art: "finde", titel: "Finde die Spuren", min: 4, info: "Dieses Bild wurde absichtlich schlecht gefälscht. Welche Beobachtungen beweisen das?", bild: "bilder/werkstatt/montage-spuren.jpg", alt: "Tasse auf einem Tisch, zwei gleiche Löffel und eine kleine Rakete",
        teile: [
          ["Beide Löffel haben genau dieselben Lichtflecken.", "Der zweite Löffel ist eine Kopie vom ersten."],
          ["Der Tisch ist aus Holz.", ""],
          ["Die Rakete hat einen hellen Rand.", "Sie wurde schlecht ausgeschnitten."],
          ["Die Rakete wirft keinen Schatten.", "Alles andere auf dem Tisch hat einen Schatten."],
          ["Die Tasse ist rot.", ""],
          ["Das Licht auf der Rakete ist kühl, auf dem Tisch ist es warm.", "Die Bilder wurden bei verschiedenem Licht aufgenommen."],
        ],
        hilfe: [
          "Vier Beobachtungen zeigen, dass etwas nicht stimmt. Die anderen beschreiben nur das Bild.",
        ],
      },
      { art: "lies", titel: "Retusche und Montage", min: 2,
        text: [
          "Bei der <b>Retusche</b> entfernt oder verbessert man kleine Stellen, etwa einen Fleck. Dafür gibt es den <b>Klonstempel</b>: Er kopiert Pixel von einer Stelle an eine andere.",
          "Bei der <b>Montage</b> setzt man Teile aus mehreren Bildern zusammen. Glaubwürdig wird sie, wenn Licht, Schatten, Schärfe und Größe zusammenpassen.",
        ],
        hilfe: [
          "Retusche: Du besserst eine kleine Stelle aus, so wie man ein Loch in der Wand zuspachtelt. Montage: Du klebst Teile aus verschiedenen Bildern zusammen, wie bei einer Collage.",
        ],
      },
      { art: "pixel", titel: "Der Aufkleber muss weg", min: 9, bild: "bilder/werkstatt/kaffee-aufkleber.jpg", alt: "Kaffeetasse, rechts unten klebt ein Aufkleber auf dem Holz", start: "bilder/werkstatt/kaffee-aufkleber.jpg", dateiname: "retusche", werkzeug: "klonen", mal: {"gr": 34, "haerte": 60, "deck": 100},
        auftraege: [
          {"k": "Quelle setzen", "t": "Nimm <b>Klonen</b>. Klicke oben auf <b>Quelle setzen</b> und dann auf sauberes Holz neben dem Aufkleber.", "p": [{"tat": "quelle"}], "tipp": ["Auch mit gedrückter Strg-Taste und einem Klick setzt du die Quelle.", "Wähle eine Stelle, an der die Maserung ähnlich verläuft und das Holz gleich hell ist."], "zeig": ["klonen", "quelle"]},
          {"k": "Aufkleber übermalen", "t": "Male über den Aufkleber. Das rosa Kreuz zeigt dir, woher die Pixel gerade kommen.", "p": [{"sauber": [508, 263, 74, 76]}], "tipp": ["Das Kreuz darf nicht auf den Aufkleber, auf die Untertasse oder aus dem Bild wandern. Setze die Quelle sonst neu.", "Male in kurzen Strichen und lass dazwischen die Maustaste los."], "zeig": ["quelle"]},
          {"k": "Spuren verwischen", "t": "Wiederholt sich ein Muster? Setze die Quelle an eine andere Stelle und tupfe mit niedriger Härte noch einmal darüber.", "zeig": ["quelle", "haerte"]},
          {"k": "Vorher und nachher", "t": "Drücke mehrmals <b>Strg+Z</b> und danach <b>Strg+Y</b>. So siehst du den Unterschied.", "p": [{"tat": "rueckgaengig"}, {"tat": "wiederholen"}], "zeig": ["rueck", "vor"]},
        ],
      },
      { art: "pixel", titel: "Ein Weltall in der Tasse", min: 12, info: "Das Weltraumbild stammt vom Hubble-Teleskop. Fast jeder Fleck darauf ist eine ganze Galaxie.", bild: "bilder/informatik/i281-tasse.jpg", alt: "Kaffeetasse, in der statt Kaffee ein Sternenhimmel zu sehen ist", start: "montage", ziel: "tasseZiel", dateiname: "weltalltasse", reiter: "ebenen", mal: {"vorn": "#000000", "gr": 20, "haerte": 40, "deck": 100, "modusA": "neu", "weich": 0},
        auftraege: [
          {"k": "Weltall ausblenden", "t": "Über dem Kaffeefoto liegt die Ebene „Weltall“. Blende sie mit dem <b>Auge</b> aus.", "p": [{"ebene": {"name": "weltall", "sicht": false}}]},
          {"k": "Kaffee auswählen", "t": "Nimm <b>Ellipse</b> und ziehe sie genau über die Kaffeefläche in der Tasse.", "p": [{"treffer": [203, 95, 167, 98], "min": 0.62}], "tipp": ["Beginne links oben neben der Fläche und ziehe nach rechts unten.", "Nicht getroffen? Zieh einfach noch einmal, die alte Auswahl verschwindet."], "zeig": ["ellipse"]},
          {"k": "Kante aufweichen", "t": "Öffne <b>Auswahl</b>, <b>Weiche Kante …</b> und nimm 4 px. So wirkt der Übergang nicht ausgeschnitten.", "p": [{"tat": "auswahl:weich"}], "zeig": ["m-auswahl"]},
          {"k": "Aus der Auswahl wird eine Maske", "t": "Blende „Weltall“ wieder ein und klicke auf den Namen der Ebene. Klicke dann auf <b>Maske</b>.", "p": [{"ebene": {"name": "weltall", "maske": true, "sicht": true}}], "tipp": ["Alles außerhalb der Auswahl wird versteckt. Ist die Auswahl weg? Dann wähle den Kaffee noch einmal aus."], "zeig": ["maskeNeu"]},
          {"k": "Rand verbessern", "t": "Male mit dem <b>Pinsel</b> auf der Maske: Schwarz versteckt, Weiß zeigt. Der helle Tassenrand soll frei bleiben.", "tipp": ["Die Farben findest du bei „Farbe“. Mit der Taste X tauschst du Schwarz und Weiß."], "zeig": ["pinsel", "r-farbe"]},
          {"k": "Modus ausprobieren", "t": "Wähle bei <b>Modus</b> „Bildschirm“ oder „Nur Aufhellen“. Was gefällt dir am besten?", "p": [{"tat": "ebene:modus"}], "zeig": ["e-modus"]},
        ],
      },
      { art: "lies", titel: "Was darfst du veröffentlichen?", min: 3,
        text: [
          "<b>Recht am eigenen Bild:</b> Fotos von Menschen darfst du in der Regel nur mit ihrer Einwilligung verbreiten. Bei Kindern entscheiden die Eltern mit. Das gilt auch für bearbeitete Bilder.",
          "<b>Urheberrecht:</b> Fremde Bilder gehören dem, der sie gemacht hat. Veröffentlichen darfst du sie nur mit Erlaubnis oder passender Lizenz, auch wenn du sie verändert hast.",
          "<b>Nicht täuschen, nicht bloßstellen:</b> Schreibe dazu, wenn ein Bild eine Montage ist. Bilder, die jemanden lächerlich machen oder ihm schaden, können strafbar sein.",
        ],
        hilfe: [
          "Drei Fragen vor jedem Hochladen: Sind Menschen zu sehen, und haben sie Ja gesagt? Gehört das Bild mir, oder darf ich es benutzen? Könnte es jemanden täuschen oder verletzen?",
        ],
      },
      { art: "ordnen", titel: "In Ordnung oder nicht?", min: 4, gruppen: ["In Ordnung", "Nicht in Ordnung"],
        dinge: [
          ["Du hellst dein eigenes Landschaftsfoto auf und stellst es online", 0],
          ["Du montierst das Gesicht eines Mitschülers auf einen Affen und schickst es in die Gruppe", 1],
          ["Du veränderst das Foto einer Fotografin und zeigst es ohne Erlaubnis auf deiner Webseite", 1],
          ["Du bastelst eine Montage aus Bildern mit freier Lizenz und nennst die Urheber", 0],
          ["Du veröffentlichst ein Gruppenfoto. Alle Abgebildeten haben zugestimmt", 0],
          ["Du verkaufst ein stark bearbeitetes Handyfoto als „unbearbeitet“", 1],
        ],
        hilfe: [
          "Achte auf die Wörter „eigenes“, „ohne Erlaubnis“, „zugestimmt“ und „freie Lizenz“.",
        ],
      },
      { art: "blatt", titel: "Begründe dein Urteil", min: 6, loesung: "<ul><li><b>Lena:</b> Nein. Alle Abgebildeten müssen zustimmen, und den Mitschüler verletzt es, so ausgeschlossen zu werden.</li><li><b>Tarik:</b> Nein. Das Plakat ist urheberrechtlich geschützt. Er braucht eine Erlaubnis oder ein eigenes Foto.</li><li><b>Mia:</b> Ja. Eigenes Foto, freies Bild, und niemand wird getäuscht.</li></ul><p>Spuren: gleiche Muster, fehlende oder falsche Schatten, unterschiedliches Licht, harte Ränder, falsche Größen, Fehler bei Händen und Schrift.</p>", blatt: 1,
        text: [
          "Beurteile auf dem Arbeitsblatt drei Fälle und begründe deine Entscheidung.",
          "Notiere danach drei Punkte, an denen du eine Fälschung erkennst.",
        ],
        hilfe: [
          "Prüfe bei jedem Fall zuerst: Wer ist zu sehen? Wem gehört das Bild? Wird jemand getäuscht oder verletzt?",
          "Lena: Recht am eigenen Bild. Tarik: Urheberrecht. Mia: Sie hat beides beachtet.",
          "Bei den Spuren hilft dir die erste Aufgabe dieses Kapitels.",
        ],
      },
      { art: "pixel", titel: "Raketenstart aus der Tasse", info: "Jetzt wird es knifflig: Schneide die Rakete frei.", zusatz: "Für Schnelle", start: "rakete", dateiname: "raketentasse", reiter: "ebenen", mal: {"vorn": "#000000", "gr": 16, "haerte": 60, "weich": 1, "modusA": "neu"},
        auftraege: [
          {"k": "Rakete umfahren", "t": "Zoome heran und fahre mit dem <b>Lasso</b> einmal um die Rakete herum.", "p": [{"tat": "auswahl:lasso"}], "tipp": ["Klappt es nicht in einem Zug? Mit gedrückter Umschalt-Taste nimmst du weitere Teile dazu."], "zeig": ["lasso"]},
          {"k": "Maske", "t": "Mach aus der Auswahl eine <b>Maske</b>. Der Himmel verschwindet.", "p": [{"ebene": {"name": "rakete", "maske": true}}], "zeig": ["maskeNeu"]},
          {"k": "Größe und Ort", "t": "Nimm <b>Skalieren</b>. Setze die Rakete über die Tasse und kippe sie ein wenig.", "p": [{"tat": ["form", "verschieben"]}], "zeig": ["form"]},
          {"k": "In die Tasse", "t": "Male auf der Maske mit Schwarz über den unteren Teil, bis die Rakete aus dem Kaffee zu kommen scheint.", "tipp": ["Klicke zuerst auf das Kästchen der Maske."], "zeig": ["maske"]},
          {"k": "Licht angleichen", "t": "Mach die Rakete mit <b>Farbtemperatur</b> wärmer, damit sie zum Licht auf dem Tisch passt.", "p": [{"tat": "farben:waerme"}], "tipp": ["Klicke vorher auf das Vorschaubild der Ebene, nicht auf die Maske."], "zeig": ["m-farben"]},
        ],
      },
    ],
  },

  // ---------- 6: Formen zeichnen ----------
  {
    titel: "Formen zeichnen", bild: "bilder/informatik/i281-6.svg", info: "Erste Schritte in der Vektorwerkstatt",
    arbeitsblatt: "IT-2-8-1-06", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Schau dir die Logos in deiner Umgebung an: Die meisten bestehen aus Kreisen, Rechtecken und ein paar Kurven. Wer diese Grundformen beherrscht, kann fast alles bauen.",
    schritte: [
      { art: "paare", titel: "Lerne die Werkzeuge kennen", min: 3, info: "Diese Zeichen findest du links in der Vektorwerkstatt.", bilder: true,
        paare: [
          ["<svg class=\"sy\" viewBox=\"0 0 32 32\" aria-label=\"Zeichen\"><path d=\"M8 3l16 14-8 .6 4.6 9-4 2-4.4-9.2L7 25z\"/></svg>", "Objekte auswählen und verschieben"],
          ["<svg class=\"sy\" viewBox=\"0 0 32 32\" aria-label=\"Zeichen\"><path d=\"M4 8h24v17H4z\"/></svg>", "Rechtecke und Quadrate zeichnen"],
          ["<svg class=\"sy\" viewBox=\"0 0 32 32\" aria-label=\"Zeichen\"><ellipse cx=\"16\" cy=\"16\" rx=\"13\" ry=\"10\"/></svg>", "Ellipsen und Kreise zeichnen"],
          ["<svg class=\"sy\" viewBox=\"0 0 32 32\" aria-label=\"Zeichen\"><path d=\"M16 3l3.9 8.7 9.5 1-7.1 6.4 2 9.3-8.3-4.7-8.3 4.7 2-9.3-7.1-6.4 9.5-1z\"/></svg>", "Sterne und Vielecke zeichnen"],
          ["<svg class=\"sy\" viewBox=\"0 0 32 32\" aria-label=\"Zeichen\"><path d=\"M6 25Q8 9 26 7\" fill=\"none\"/><path class=\"v\" d=\"M2.5 21.5h7v7h-7zM22.5 3.5h7v7h-7z\"/><circle cx=\"11\" cy=\"12\" r=\"3.2\"/></svg>", "Einzelne Punkte eines Pfads bewegen"],
          ["<svg class=\"sy\" viewBox=\"0 0 32 32\" aria-label=\"Zeichen\"><path d=\"M5 27l1.5-6L17 10.5l4.5 4.5L11 25.5z\"/><path class=\"v\" d=\"M15 8.5l8.5 8.5 2-2-2-2 3-3a3.5 3.5 0 0 0-5-5l-3 3-2-2z\"/></svg>", "Eine Farbe aus der Zeichnung übernehmen"],
        ],
        hilfe: [
          "Der Pfeil ist in fast allen Programmen zum Auswählen da. Die Pipette saugt etwas auf: eine Farbe.",
        ],
      },
      { art: "lies", titel: "Zwei Tasten, die du ständig brauchst", min: 2,
        text: [
          "<ul><li><b>Strg</b> macht gleichmäßig: Kreis statt Ellipse, Quadrat statt Rechteck. Beim Drehen geht es in 15°-Schritten, beim Verschieben genau waagrecht oder senkrecht.</li><li><b>Umschalt</b> zeichnet aus der Mitte heraus. Beim Auswählen nimmst du damit weitere Objekte dazu.</li></ul>",
          "Auf dem Tablet tippst du unten links auf die Knöpfe „Strg“ und „Umschalt“. Beide Tasten wirken auch in Inkscape und vielen anderen Programmen so.",
        ],
        hilfe: [
          "Merke dir: Strg macht es ordentlich, Umschalt beginnt in der Mitte oder nimmt etwas dazu. Probiere beides gleich beim Zeichnen aus.",
        ],
      },
      { art: "vektor", titel: "Deine ersten Formen", min: 12, info: "Lass dir Zeit und lies jeden Auftrag genau. Die Zahlenfelder stehen oben.", bild: "bilder/informatik/i281-formen.svg", alt: "Gelber Kreis mit schwarzer Kontur, blaues Quadrat und roter Stern", start: {"b": 600, "h": 400}, dateiname: "formen",
        auftraege: [
          {"k": "Kreis mit 200 px", "t": "Zeichne mit <b>Ellipse</b> und gedrückter Strg-Taste einen Kreis. Stelle B und H genau auf 200.", "p": [{"typ": "ellipse", "b": 200, "h": 200}], "tipp": ["Nach dem Zeichnen ist der Kreis ausgewählt. Dann stehen oben seine Zahlen."], "zeig": ["ellipse", "b", "h"]},
          {"k": "Füllung mit RGB-Werten", "t": "Stelle rechts bei <b>Füllung</b> die Werte R 255, G 184, B 28 ein.", "p": [{"typ": "ellipse", "b": 200, "fuell": "#ffb81c"}], "tipp": ["Klicke in das Kästchen hinter R, tippe 255 und springe mit der Tabulatortaste weiter."], "zeig": ["fuellung", "r", "g"]},
          {"k": "Schwarze Kontur, 10 px", "t": "Klicke auf <b>Kontur</b>. Wähle Schwarz und die Breite 10 px.", "p": [{"typ": "ellipse", "rand": "#000000", "dicke": 10}], "zeig": ["kontur", "dicke"]},
          {"k": "Genau platzieren", "t": "Gib oben X = 50 und Y = 50 ein. X zählt von links, Y von oben.", "p": [{"typ": "ellipse", "b": 200, "mx": 150, "my": 150}], "zeig": ["x", "y"]},
          {"k": "Quadrat ohne Kontur", "t": "Zeichne ein Quadrat mit 200 px. Es bekommt eine blaue Füllung und <b>keine</b> Kontur.", "p": [{"typ": "rechteck", "b": 200, "h": 200, "rand": false}], "tipp": ["Klicke auf „Kontur“ und dann auf den Knopf „Keine“."], "zeig": ["rechteck", "kontur", "keine"]},
          {"k": "Stern mit 6 Zacken", "t": "Nimm <b>Stern</b>, stelle oben 6 Zacken ein und ziehe ihn auf.", "p": [{"typ": "stern", "ecken": 6}], "zeig": ["stern", "ecken"]},
          {"k": "Reihenfolge ändern", "t": "Schiebe den Kreis halb über das Quadrat. Klicke bei <b>Anordnen</b> auf <b>Ganz nach oben</b>.", "p": [{"tat": "stapel:oben"}], "tipp": ["Was zuletzt gezeichnet wurde, liegt vorne."], "zeig": ["r-anordnen", "oben"]},
          {"k": "Gruppieren", "t": "Wähle mit <b>Strg+A</b> alles aus und gruppiere es mit <b>Strg+G</b>. Jetzt bewegt sich alles gemeinsam.", "p": [{"typ": "gruppe"}], "zeig": ["r-anordnen", "gruppe"]},
        ],
      },
      { art: "vektor", titel: "Baue eine Ampel", min: 12, info: "Hier zählt genaues Ausrichten. Schätzen reicht nicht.", bild: "bilder/informatik/i281-ampel.svg", alt: "Ampel aus einem abgerundeten Rechteck und drei Kreisen", start: {"b": 400, "h": 500}, ziel: "ampel", stil: {"fuell": "#4d4d4d", "rand": null}, dateiname: "ampel",
        auftraege: [
          {"k": "Gehäuse", "t": "Zeichne ein dunkelgraues Rechteck ohne Kontur: B 180, H 420, <b>Rundung</b> 40 px.", "p": [{"typ": "rechteck", "b": 180, "h": 420, "rund": [30, 50]}], "tipp": ["Das Feld „Rundung“ steht oben rechts neben dem Winkel."], "zeig": ["rechteck", "rundung"]},
          {"k": "Rotes Licht", "t": "Zeichne einen roten Kreis mit 110 px.", "p": [{"typ": "ellipse", "b": 110, "h": 110}], "zeig": ["ellipse"]},
          {"k": "Gelb und Grün", "t": "Dupliziere den Kreis zweimal mit <b>Strg+D</b>. Färbe die Kopien gelb und grün und schiebe sie nach unten.", "p": [{"typ": "ellipse", "b": 110, "h": 110, "n": 3}], "tipp": ["Hältst du beim Schieben Strg gedrückt, bleibt der Kreis genau senkrecht darunter."], "zeig": ["doppelt"]},
          {"k": "Mitten übereinander", "t": "Wähle alle vier Teile aus. Klicke bei <b>Anordnen</b> auf <b>Mitten übereinander</b>.", "p": [{"tat": "ausrichten:x"}], "tipp": ["Ziehe mit dem Auswahlwerkzeug einen Rahmen um alles."], "zeig": ["r-anordnen", "mitteh"]},
          {"k": "Gleiche Abstände", "t": "Wähle nur die drei Kreise aus und klicke auf <b>Gleiche Abstände übereinander</b>.", "p": [{"tat": "verteilen"}], "tipp": ["Klicke den ersten Kreis an und die anderen mit gedrückter Umschalt-Taste. Die Reihenfolge der Kreise ist egal."], "zeig": ["r-anordnen", "verteilv"]},
          {"k": "Vergleiche mit dem Ziel", "t": "Gruppiere alles und richte die Gruppe am <b>Blatt</b> mittig aus. Sieht deine Ampel aus wie das Ziel?", "p": [{"bild": "ampel", "min": 0.84}], "tipp": ["Eine einzelne Gruppe wird automatisch am Blatt ausgerichtet: „Mitten übereinander“ und „Mitten nebeneinander“.", "Passt es noch nicht? Hebe die Gruppe auf und schiebe das rote Licht etwas höher, das grüne etwas tiefer. Verteile dann neu."], "zeig": ["mitteh", "mittev"]},
        ],
      },
      { art: "blatt", titel: "Zeichne nach Plan", min: 7, loesung: "<img class=\"gross-bild\" src=\"bilder/informatik/i281-plan.svg\" alt=\"Koordinatensystem mit zwei Kreisen und zwei Rechtecken\"><p>Zum Beispiel für das Quadrat: &lt;rect x=\"110\" y=\"70\" width=\"20\" height=\"20\"/&gt;</p>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt stehen vier Formen als SVG-Code. Zeichne sie in das Koordinatensystem ein. Achtung: Der Nullpunkt liegt links oben, Y wächst nach unten.",
          "„cx“ und „cy“ sind die Mitte eines Kreises, „r“ ist der Radius. Beim Rechteck geben „x“ und „y“ die linke obere Ecke an.",
        ],
        hilfe: [
          "Der erste Kreis: Gehe 40 nach rechts und 40 nach unten. Dort ist die Mitte. Der Radius 20 sind zwei Kästchen.",
          "Beim Rechteck ist x, y die linke obere Ecke. Gehe von dort 60 nach rechts und 40 nach unten.",
          "Ein Quadrat hat width und height gleich.",
        ],
      },
      { art: "tabelle", titel: "Tasten, die Zeit sparen", min: 3, info: "Welche Taste hast du benutzt?", kopf: ["Befehl", "Tastenkürzel"],
        zeilen: [
          ["Rückgängig", "Strg+[[Z]]"],
          ["Duplizieren", "Strg+[[D]]"],
          ["Alles auswählen", "Strg+[[A]]"],
          ["Gruppieren", "Strg+[[G]]"],
        ],
        hilfe: [
          "Drei der vier Buchstaben sind Anfangsbuchstaben: Duplizieren, Alles, Gruppieren.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Du ziehst eine Ellipse auf. Welche Taste macht daraus einen Kreis?", ["Umschalt", "*Strg", "Alt"], "Strg hält Breite und Höhe gleich."],
          ["Ein Kreis hat X = 100, Y = 50 und den Durchmesser 80. Bei welchem X-Wert liegt sein rechter Rand?", "180", "X ist der linke Rand: 100 + 80 = 180."],
          ["Ein Kreis verdeckt ein Quadrat. Du willst das Quadrat sehen. Was tust du?", ["*Kreis absenken", "Kreis duplizieren", "Quadrat gruppieren"], "„Absenken“ schiebt ein Objekt nach hinten."],
        ],
        hilfe: [
          "Zeichne dir den Kreis als Skizze auf. X ist der linke Rand, nicht die Mitte.",
        ],
      },
      { art: "vektor", titel: "Flaggen bauen", info: "Beide Flaggen sind anderthalbmal so breit wie hoch.", zusatz: "Für Schnelle", bild: "bilder/informatik/i281-flaggen.svg", alt: "Flaggen von Japan und Tschechien", start: {"b": 300, "h": 200}, stil: {"fuell": "#c8102e", "rand": null}, dateiname: "flagge",
        auftraege: [
          {"k": "Japan", "t": "Weißes Rechteck, 300 × 200 px, darauf ein roter Kreis mit 120 px genau in der Mitte.", "p": [{"bild": "japan", "min": 0.93}], "tipp": ["„Anordnen“ hilft dir beim Zentrieren."], "ziel": "japan"},
          {"k": "Tschechien", "t": "Lösche alles mit Strg+A und Entf. Baue jetzt die Flagge von Tschechien: oben Weiß, unten Rot, links ein blaues Dreieck.", "p": [{"bild": "tschechien", "min": 0.92}], "tipp": ["Das Dreieck zeichnest du mit dem Werkzeug „Kurve“: drei Klicks auf die Ecken, dann ein Klick auf den ersten Punkt. Die Spitze liegt genau in der Mitte."], "ziel": "tschechien"},
          {"k": "Eure Klassenflagge", "t": "Entwirf eine Flagge für deine Klasse. Höchstens drei Farben, höchstens fünf Formen. Speichere sie als SVG.", "p": [{"tat": "speichern"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 7: Muster und Dekor ----------
  {
    titel: "Muster und Dekor", bild: "bilder/informatik/i281-7.svg", info: "Drehen, spiegeln, wiederholen",
    arbeitsblatt: "IT-2-8-1-07", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Eine einzelne Fliese sieht harmlos aus. Lege sechzehn davon aneinander, und plötzlich entstehen Kreise, die vorher gar nicht da waren. Heute entwirfst du solche Muster.",
    schritte: [
      { art: "aufgaben", titel: "Wie ist das Muster entstanden?", min: 3, info: "<img class=\"titelbild\" style=\"max-width:128px\" src=\"bilder/informatik/i281-fliese.svg\" alt=\"Blaue Fliese mit gelben Viertelkreisen in den Ecken\">",
        aufgaben: [
          ["Die Fliese hat vier gelbe Viertelkreise. Wie viele davon musst du wirklich zeichnen?", "1", "Einer genügt. Die anderen entstehen durch Kopieren und Spiegeln."],
          ["Vier Fliesen stoßen mit den Ecken aneinander. Was entsteht dort?", ["ein gelbes Quadrat", "*ein gelber Kreis", "nichts Neues"], "Vier Viertelkreise ergeben einen ganzen Kreis."],
        ],
        hilfe: [
          "Vergleiche die vier Ecken. Unterscheiden sie sich in Größe oder Farbe?",
          "Zeichne vier Fliesen nebeneinander und schau auf den Punkt, an dem sich alle vier treffen.",
        ],
      },
      { art: "vektor", titel: "Eine Blüte bauen", min: 9, bild: "bilder/informatik/i281-bluete.svg", alt: "Rosa Blüte mit acht Blättern und gelber Mitte", start: {"b": 500, "h": 500}, ziel: "bluete", stil: {"fuell": "#e868a2", "rand": "#11181b", "dicke": 4}, dateiname: "bluete",
        auftraege: [
          {"k": "Ein Blütenblatt", "t": "Zeichne eine rosa Ellipse: B 80, H 180, Kontur 4 px.", "p": [{"typ": "ellipse", "b": 80, "h": 180}], "zeig": ["ellipse", "b", "h"]},
          {"k": "An die richtige Stelle", "t": "Gib X = 210 und Y = 70 ein. Die untere Spitze liegt jetzt genau in der Mitte des Blatts.", "p": [{"typ": "ellipse", "b": 80, "h": 180, "mx": 250, "my": 160}], "tipp": ["Das Blatt ist 500 px breit und hoch. Die Mitte liegt bei 250 | 250."], "zeig": ["x", "y"]},
          {"k": "Im Kreis anordnen", "t": "Klicke bei <b>Anordnen</b> auf <b>Im Kreis anordnen</b>. Anzahl 8, Drehpunkt: Mitte des Blatts.", "p": [{"tat": "kranz"}, {"typ": "ellipse", "b": 80, "h": 180, "n": 8}], "tipp": ["360° geteilt durch 8 sind 45°. Um so viel wird jede Kopie weitergedreht."], "zeig": ["r-anordnen", "kranz"]},
          {"k": "Blütenmitte", "t": "Setze einen gelben Kreis mit 100 px genau in die Mitte.", "p": [{"typ": "ellipse", "b": 100, "h": 100, "mx": 250, "my": 250}], "tipp": ["X ist der linke Rand, nicht die Mitte.", "250 minus 50 ergibt 200. Also X = 200 und Y = 200."], "zeig": ["ellipse", "x"]},
          {"k": "Verändere sie", "t": "Mach aus der Blüte deine eigene: andere Farben, mehr Blätter, durchsichtige Blätter. Mit <b>Strg+Z</b> kommst du immer zurück.", "tipp": ["Halb durchsichtige Blätter (Deckkraft 60 %) ergeben an den Überschneidungen neue Farben."], "zeig": ["deck"]},
        ],
      },
      { art: "vektor", titel: "Eine Fliese", min: 11, bild: "bilder/informatik/i281-fliese.svg", alt: "Quadratische Fliese in Blau und Gelb", start: {"b": 400, "h": 400}, ziel: "fliese", stil: {"fuell": "#123a7a", "rand": null}, dateiname: "fliese",
        auftraege: [
          {"k": "Hintergrund", "t": "Zeichne ein dunkelblaues Quadrat ohne Kontur mit 400 px, das das ganze Blatt füllt: X = 0, Y = 0.", "p": [{"typ": "rechteck", "b": 400, "h": 400, "mx": 200, "my": 200}], "zeig": ["rechteck", "x"]},
          {"k": "Viertelkreis", "t": "Zeichne einen gelben Kreis mit 280 px. Stelle oben <b>Anfang</b> auf 0 und <b>Ende</b> auf 90.", "p": [{"typ": "ellipse", "b": 280, "h": 280, "bogenwinkel": 90}], "tipp": ["0° zeigt nach rechts, 90° nach unten.", "Zeichne zuerst den ganzen Kreis mit B und H 280. Danach stellst du Anfang und Ende ein."], "zeig": ["ellipse", "ende"]},
          {"k": "In die Ecke", "t": "Setze den Viertelkreis mit X = 0 und Y = 0 in die linke obere Ecke.", "p": [{"typ": "ellipse", "bogenwinkel": 90, "mx": 70, "my": 70}], "zeig": ["x", "y"]},
          {"k": "Kopieren und spiegeln", "t": "Dupliziere ihn, spiegle ihn mit <b>H</b> und schiebe ihn in die rechte Ecke. Wähle beide aus, dupliziere sie, spiegle mit <b>V</b> und schiebe sie nach unten.", "p": [{"typ": "ellipse", "bogenwinkel": 90, "n": 4}, {"tat": "spiegeln"}], "tipp": ["Drücke zuerst Strg+D, dann H. Danach ziehst du die Kopie nach rechts, bis sie einrastet.", "Beide auswählen: den ersten anklicken, den zweiten mit gedrückter Umschalt-Taste."], "zeig": ["doppelt", "spiegelh", "spiegelv"]},
          {"k": "Punkt in der Mitte", "t": "Setze einen hellblauen Kreis mit 120 px in die Mitte. Fertig ist die Fliese.", "p": [{"bild": "fliese", "min": 0.92}], "tipp": ["X und Y sind beide 140, denn 200 minus 60 ist 140."], "zeig": ["ellipse", "x"]},
        ],
      },
      { art: "vektor", titel: "Aus Fliesen wird ein Boden", min: 7, bild: "bilder/informatik/i281-boden.svg", alt: "Muster aus sechzehn Fliesen", start: "flieseStart", ziel: "boden", dateiname: "boden",
        text: [
          "Hier liegt schon eine kleine Fliese bereit.",
        ],
        auftraege: [
          {"k": "Gruppieren", "t": "Wähle die ganze Fliese aus und gruppiere sie mit <b>Strg+G</b>.", "p": [{"typ": "gruppe"}], "zeig": ["r-anordnen", "gruppe"]},
          {"k": "Eine Reihe", "t": "Dupliziere die Gruppe und schiebe sie rechts daneben, bis sie einrastet. Baue eine Reihe aus vier Fliesen.", "p": [{"typ": "gruppe", "n": 4}], "tipp": ["Eine rosa Linie zeigt dir, wann die Kanten genau aneinanderliegen."], "zeig": ["doppelt"]},
          {"k": "Der ganze Boden", "t": "Wähle die Reihe aus, dupliziere sie und schiebe sie nach unten. Fülle das ganze Blatt.", "p": [{"bild": "boden", "min": 0.94}], "tipp": ["Du kannst zwei Reihen auf einmal kopieren, dann bist du schneller fertig."]},
        ],
      },
      { art: "blatt", titel: "Achsensymmetrie", min: 6, loesung: "<img class=\"gross-bild\" src=\"bilder/informatik/i281-symmetrie.svg\" alt=\"Vollständiges achsensymmetrisches Muster\"><p>Der Befehl heißt „Horizontal spiegeln“. Bei 12 Blättern sind es 360° : 12 = 30°.</p>", blatt: 1,
        text: [
          "Ergänze auf dem Arbeitsblatt das Muster, sodass es achsensymmetrisch wird. Beantworte danach die beiden Fragen.",
        ],
        hilfe: [
          "Zähle bei jedem Kästchen, wie weit es von der roten Linie entfernt ist. Auf der anderen Seite ist es genauso weit weg.",
          "Arbeite Zeile für Zeile von oben nach unten.",
          "Ein voller Kreis hat 360°. Teile durch die Zahl der Blätter.",
        ],
      },
      { art: "ordnen", titel: "Drehen, spiegeln oder verschieben?", min: 3, info: "Wie entsteht das Muster am einfachsten?", gruppen: ["Drehen", "Spiegeln", "Verschieben"],
        dinge: [
          ["Schmetterling mit zwei gleichen Flügeln", 1],
          ["Reihe aus gleichen Zaunlatten", 2],
          ["Schneeflocke mit sechs Armen", 0],
          ["Gesicht mit zwei Augen", 1],
          ["Zahnrad mit zwölf Zähnen", 0],
          ["Kästchen auf Karopapier", 2],
        ],
        hilfe: [
          "Dreht sich alles um einen Punkt? Gibt es eine linke und eine rechte Hälfte? Oder liegt nur alles nebeneinander?",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Du ordnest 9 Kopien gleichmäßig im Kreis an. Um wie viel Grad wird jedes Mal gedreht?", "40~40°~40 Grad", "360° : 9 = 40°."],
          ["Warum gruppierst du die Fliese, bevor du sie kopierst?", ["Die Datei wird schöner", "*Alle Teile bewegen sich gemeinsam", "Nur Gruppen haben Farben"], "Sonst bleibt leicht ein Teil liegen."],
          ["Ein Halbkreis soll die untere Hälfte eines Kreises sein. Was stellst du ein?", ["*Anfang 0°, Ende 180°", "Anfang 180°, Ende 360°", "Anfang 90°, Ende 270°"], "0° liegt rechts, dann geht es im Uhrzeigersinn nach unten."],
        ],
        hilfe: [
          "Ein voller Kreis hat 360°.",
        ],
      },
      { art: "vektor", titel: "Dein Tassendekor", info: "Eine Tasse wird rundum bedruckt. Das Blatt hat genau dieses lange Format.", zusatz: "Für Schnelle", start: {"b": 900, "h": 360}, dateiname: "tassendekor",
        auftraege: [
          {"k": "Ein Grundmotiv", "t": "Baue aus höchstens fünf Formen ein kleines Motiv und gruppiere es.", "p": [{"typ": "gruppe"}]},
          {"k": "Wiederholen", "t": "Verteile Kopien gleichmäßig über das ganze Blatt. Benutze <b>Gleiche Abstände</b>.", "p": [{"tat": "verteilen"}], "zeig": ["r-anordnen", "verteilh"]},
          {"k": "Nahtlos machen", "t": "Rechts und links treffen sich auf der Tasse. Sorge dafür, dass man die Stelle nicht sieht."},
          {"k": "Speichern", "t": "Speichere dein Dekor als SVG.", "p": [{"tat": "speichern"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 8: Vektorpfade ----------
  {
    titel: "Vektorpfade", bild: "bilder/informatik/i281-8.svg", info: "Knoten, Griffe und Kurven",
    arbeitsblatt: "IT-2-8-1-08", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Um 1960 suchte der Ingenieur Pierre Bézier beim Autohersteller Renault nach einem Weg, runde Karosserien mit Zahlen zu beschreiben. Seine Idee steckt heute in fast jeder Computerschrift und in den meisten Logos.",
    schritte: [
      { art: "vektor", titel: "Kurven formen", min: 6, info: "Drei blaue Linien sollen auf den gestrichelten liegen. Verändere sie nur mit den runden Griffen.", bild: "bilder/informatik/i281-linien.svg", alt: "Drei Kurven: ein Bogen, eine Welle und eine Spitze", start: "linienStart", werkzeug: "knoten", dateiname: "linien", raster: 0,
        auftraege: [
          {"k": "Der Bogen", "t": "Klicke auf die Linie <b>links oben</b> und dann auf einen ihrer beiden Endpunkte. Es erscheinen blaue Kreise, die Griffe. Ziehe daran, bis die Linie auf der gestrichelten liegt.", "p": [{"nahe": "linie1", "max": 7}], "tipp": ["Beide Griffe müssen ein gutes Stück nach oben.", "Beim Bogen stehen beide Griffe genau senkrecht über den Enden."], "zeig": ["knoten"]},
          {"k": "Die Welle", "t": "Jetzt die Linie <b>rechts oben</b>. Ein Griff muss nach oben, der andere nach unten.", "p": [{"nahe": "linie2", "max": 7}], "tipp": ["Fahre langsam: Wo der Griff hinzeigt, dort läuft die Linie los."]},
          {"k": "Die Spitze", "t": "Zum Schluss die Linie <b>unten</b>. Die Griffe überkreuzen sich.", "p": [{"nahe": "linie3", "max": 8}], "tipp": ["Ziehe den linken Griff weit nach rechts oben und den rechten weit nach links oben."]},
        ],
      },
      { art: "lies", titel: "Knoten und Griffe", min: 3, bild: "bilder/informatik/i281-knoten.svg", alt: "Kurve mit drei Knoten. Rauten und Quadrate sind Knoten, Kreise sind Griffe",
        text: [
          "Ein <b>Pfad</b> ist eine Linie, die durch <b>Knoten</b> läuft. Jeder Knoten kann zwei <b>Griffe</b> haben. Ihre Richtung bestimmt, wohin die Linie losläuft, ihre Länge, wie weit sie sich ausbeult.",
          "<b>Knotenarten:</b> An einer <b>Ecke</b> (Raute) sind beide Griffe unabhängig. An einem <b>runden</b> Knoten (Quadrat) liegen sie auf einer Geraden. Bei <b>symmetrischen</b> Knoten sind sie auch noch gleich lang.",
        ],
        hilfe: [
          "Stell dir eine biegsame Schnur vor. Die Knoten sind Nägel, an denen sie befestigt ist. Die Griffe sind deine Finger, die an der Schnur ziehen und ihr die Richtung geben.",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 3, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Ein Pfad verläuft durch [[Knoten]]. In der Vektorwerkstatt sind sie als [[Quadrate]] oder Rauten zu sehen, die Griffe als [[Kreise]]. An einer [[Ecke]] ändert die Linie plötzlich ihre Richtung. Damit du bei einem Rechteck einzelne Punkte bewegen kannst, musst du es zuerst in einen Pfad [[umwandeln]].", blatt: 1 },
      { art: "vektor", titel: "Vom Kreis zum Tropfen", min: 7, info: "Ein Kreis hat vier Knoten. Einen davon zu verändern reicht.", bild: "bilder/informatik/i281-tropfen.svg", alt: "Blauer Tropfen", start: "tropfenStart", stil: {"fuell": "#1a6fb8", "rand": null, "deck": 0.75}, dateiname: "tropfen",
        auftraege: [
          {"k": "Kreis zeichnen", "t": "Zeichne einen Kreis mit 220 px. Mit X = 90 und Y = 210 liegt er genau auf der Rundung der Schablone.", "p": [{"typ": ["ellipse", "pfad"], "b": 220, "h": 220, "mx": 200, "my": 320}], "zeig": ["ellipse", "b", "x"]},
          {"k": "In einen Pfad umwandeln", "t": "Klicke bei <b>Pfad</b> auf <b>In Pfad umwandeln</b>. Nimm danach das Werkzeug <b>Knoten</b>.", "p": [{"typ": "pfad"}, {"tat": "werkzeug:knoten"}], "zeig": ["r-pfad", "inpfad", "knoten"]},
          {"k": "Den oberen Knoten ziehen", "t": "Ziehe den obersten Knoten mit gedrückter Strg-Taste nach oben bis zur Spitze der Schablone.", "p": [{"typ": "pfad", "h": [352, 392]}], "tipp": ["Strg sorgt dafür, dass der Knoten genau senkrecht wandert."]},
          {"k": "Eine Ecke daraus machen", "t": "Klicke oben auf <b>Knoten zur Ecke machen</b>. Ziehe die beiden Griffe nach unten, bis die Linie auf der Schablone liegt.", "p": [{"deckung": "tropfen", "min": 0.95}], "tipp": ["Der linke Griff gehört auf die linke gestrichelte Linie, der rechte auf die rechte.", "Solange der Knoten rund ist, bewegen sich beide Griffe gemeinsam."], "zeig": ["k-ecke"]},
        ],
      },
      { art: "vektor", titel: "Vom Kreis zum Herz", min: 12, info: "Jetzt werden alle vier Knoten gebraucht.", bild: "bilder/informatik/i281-herzPfad.svg", alt: "Rotes Herz", start: "herzStart", stil: {"fuell": "#c8102e", "rand": null, "deck": 0.75}, dateiname: "herz",
        auftraege: [
          {"k": "Kreis als Pfad", "t": "Zeichne einen Kreis mit 340 px bei X = 80 und Y = 90. Wandle ihn in einen Pfad um.", "p": [{"typ": "pfad", "b": 340, "h": 340}], "zeig": ["ellipse", "r-pfad", "inpfad"]},
          {"k": "Die Kerbe oben", "t": "Ziehe den obersten Knoten nach unten in die Kerbe. Mach ihn zur <b>Ecke</b> und ziehe seine Griffe schräg nach oben außen.", "p": [{"tat": "knoten:ecke"}, {"tat": "knoten:griff"}], "tipp": ["Denk an Strg beim Ziehen, damit der Knoten in der Mitte bleibt."], "zeig": ["knoten", "k-ecke"]},
          {"k": "Die Spitze unten", "t": "Mach auch den untersten Knoten zur Ecke. Ziehe seine Griffe nach oben, bis eine Spitze entsteht.", "p": [{"tat": "knoten:ecke"}, {"tat": "knoten:griff"}], "zeig": ["k-ecke"]},
          {"k": "Die Seiten", "t": "Schiebe die Knoten links und rechts nach oben. Passe die Griffe an, bis das Herz auf der Schablone liegt.", "p": [{"deckung": "herzPfad", "min": 0.95}], "tipp": ["Wähle den linken Knoten mit einem Klick und den rechten mit Umschalt und Klick aus. Dann wandern beide gemeinsam.", "Ist das Herz fast fertig? Zoome heran und verbessere eine Stelle nach der anderen."]},
        ],
      },
      { art: "blatt", titel: "Weniger ist mehr", min: 6, loesung: "<img class=\"gross-bild\" src=\"bilder/informatik/i281-umrisse-loesung.svg\" alt=\"Halbmond mit 2 Ecken und 2 runden Knoten, Blatt mit 2 Ecken, Kieselstein mit 4 runden Knoten\"><p>Die beschriftete Kurve siehst du bei Schritt 2. Wenige Knoten machen die Linie glatt und lassen sich leichter verändern. Die Datei wird kleiner.</p>", blatt: 2,
        text: [
          "Beschrifte auf dem Arbeitsblatt die Kurve. Zeichne danach in drei Umrisse ein, wo du Knoten setzen würdest. Nimm so wenige wie möglich.",
        ],
        hilfe: [
          "Setze zuerst alle Ecken. Danach fehlen nur noch die Stellen, an denen die Rundung am weitesten nach außen reicht.",
          "Der Kieselstein hat gar keine Ecke. Denk an den Kreis: Der kam mit vier runden Knoten aus.",
        ],
      },
      { art: "ordnen", titel: "Ecke oder rund?", min: 2, gruppen: ["Ecke", "Rund"],
        dinge: [
          ["Spitze eines Sterns", 0],
          ["Oberster Punkt einer Welle", 1],
          ["Kerbe oben im Herz", 0],
          ["Dachspitze eines Hauses", 0],
          ["Rand einer Münze", 1],
        ],
        hilfe: [
          "Fahre die Form mit dem Finger nach. Musst du plötzlich die Richtung ändern? Dann ist es eine Ecke.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Was passiert, wenn du an einem Griff ziehst?", ["Der Knoten wandert mit", "*Die Linie ändert ihre Krümmung", "Die Farbe ändert sich"], "Der Knoten selbst bleibt liegen."],
          ["Du willst nur eine Ecke eines Quadrats verschieben. Was machst du zuerst?", ["Quadrat duplizieren", "*Quadrat in einen Pfad umwandeln", "Quadrat gruppieren"], "Erst als Pfad hat das Quadrat einzelne Knoten."],
          ["Wie viele Knoten hat ein Kreis nach dem Umwandeln?", "4", "Rechts, unten, links und oben je einen."],
        ],
        hilfe: [
          "Erinnere dich, was zu sehen war, als du den Kreis in einen Pfad umgewandelt hast.",
        ],
      },
      { art: "vektor", titel: "Ein Blatt mit zwei Knoten", info: "Das ganze Blatt besteht aus nur zwei Ecken.", zusatz: "Für Schnelle", bild: "bilder/informatik/i281-blatt.svg", alt: "Grünes Blatt mit Mittelrippe", start: "blattStart", stil: {"fuell": "#4caf50", "rand": null, "deck": 0.75}, dateiname: "blatt",
        auftraege: [
          {"k": "Umriss", "t": "Zeichne den Umriss des Blatts. Zwei Ecken und vier Griffe genügen.", "p": [{"deckung": "blatt", "min": 0.93}], "tipp": ["Nimm die Kurve: Klicke auf die untere Ecke, klicke auf die obere, klicke wieder auf die untere.", "Mit dem Knotenwerkzeug kannst du auch direkt an der Linie ziehen, sie biegt sich dann."], "zeig": ["kurve"]},
          {"k": "Mittelrippe", "t": "Zeichne die Mittelrippe als offene Linie mit dunkelgrüner Kontur, 8 px, abgerundete Enden.", "p": [{"typ": "pfad", "offen": true}], "zeig": ["kurve", "kontur"]},
          {"k": "Zweig", "t": "Gruppiere das Blatt. Baue aus vielen Kopien einen Zweig.", "p": [{"typ": "gruppe", "n": 3}]},
        ],
      },
    ],
  },

  // ---------- 9: Formen verknüpfen ----------
  {
    titel: "Formen verknüpfen", bild: "bilder/informatik/i281-9.svg", info: "Vereinigung, Differenz, eigene Kurven",
    arbeitsblatt: "IT-2-8-1-09", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt",
    start: "Ein Halbmond ist nur ein Kreis, aus dem ein zweiter Kreis herausgeschnitten wurde. Mit diesem Trick entstehen die meisten Logos.",
    schritte: [
      { art: "paare", titel: "Was kommt heraus?", min: 3, info: "Du siehst jedes Mal nur das Ergebnis. Unten lag ein blauer Kreis, darüber ein gelber.", bilder: true,
        paare: [
          ["<img src=\"bilder/informatik/i281-op-plus.svg\" alt=\"Beide Kreise als eine Form\" width=\"180\" height=\"120\">", "Vereinigung"],
          ["<img src=\"bilder/informatik/i281-op-minus.svg\" alt=\"Blauer Kreis mit einer runden Lücke\" width=\"180\" height=\"120\">", "Differenz"],
          ["<img src=\"bilder/informatik/i281-op-schnitt.svg\" alt=\"Nur die Linse in der Mitte\" width=\"180\" height=\"120\">", "Überschneidung"],
          ["<img src=\"bilder/informatik/i281-op-teilen.svg\" alt=\"Blauer Kreis in zwei Teile zerlegt\" width=\"180\" height=\"120\">", "Division"],
        ],
        hilfe: [
          "Vereinigung ist wie Plus, Differenz wie Minus. Überschneidung behält nur, was doppelt bedeckt ist.",
        ],
      },
      { art: "vektor", titel: "Mond, Wolke und Halbkreis", min: 9, info: "Alle Befehle findest du rechts bei „Pfad“.", bild: "bilder/informatik/i281-mond.svg", alt: "Halbmond, Wolke und Halbkreis", start: {"b": 800, "h": 450}, stil: {"fuell": "#ffb81c", "rand": null}, dateiname: "formen2",
        auftraege: [
          {"k": "Ein Halbmond", "t": "Zeichne einen gelben Kreis mit 200 px. Zeichne einen etwas kleineren darüber, nach rechts oben versetzt. Wähle beide aus und klicke auf <b>Differenz</b>.", "p": [{"tat": "minus"}], "tipp": ["Der obere Kreis wird aus dem unteren ausgeschnitten. Liegt der falsche oben? Dann schiebe ihn mit „Absenken“ nach hinten."], "zeig": ["r-pfad", "minus"]},
          {"k": "Eine Wolke", "t": "Baue daneben aus drei Kreisen und einem abgerundeten Rechteck eine Wolke. Wähle die vier Teile aus und klicke auf <b>Vereinigung</b>.", "p": [{"tat": "plus"}], "tipp": ["Lass die Unterkante gerade: Das Rechteck liegt unten, die Kreise schauen oben heraus."], "zeig": ["r-pfad", "plus"]},
          {"k": "Knoten ansehen", "t": "Klicke doppelt auf die Wolke. Du siehst alle Knoten. Wo sich zwei Kreise trafen, ist jetzt eine Ecke.", "p": [{"tat": "werkzeug:knoten"}]},
          {"k": "Ein Halbkreis durch Schneiden", "t": "Zeichne einen Kreis und ein Rechteck, das die untere Hälfte verdeckt. Mach aus dem Kreis mit <b>einem</b> Befehl einen Halbkreis.", "p": [{"tat": ["minus", "schnitt"]}], "tipp": ["Differenz schneidet weg, was unter dem Rechteck liegt. Überschneidung behält genau diesen Teil."], "zeig": ["r-pfad", "minus", "schnitt"]},
        ],
      },
      { art: "vektor", titel: "Der Schlüssel", min: 7, bild: "bilder/informatik/i281-schluessel.svg", alt: "Goldener Schlüssel", start: "schluesselStart", ziel: "schluessel", stil: {"fuell": "#ffb81c", "rand": null, "deck": 0.8}, dateiname: "schluessel",
        auftraege: [
          {"k": "Der Ring", "t": "Zeichne auf die Schablone einen Kreis mit 200 px und einen mit 100 px. Richte beide mittig aus und bilde die <b>Differenz</b>.", "p": [{"tat": "minus"}, {"typ": "pfad", "b": 200, "h": 200}], "tipp": ["X und Y des großen Kreises: 70 und 100.", "Ausrichten: „Mitten übereinander“ und „Mitten nebeneinander“ bei „Anordnen“."], "zeig": ["ellipse", "r-pfad", "minus"]},
          {"k": "Stiel und Bart", "t": "Lege drei Rechtecke genau auf die Schablone. Sie müssen den Ring berühren, dürfen aber nicht in sein Loch ragen.", "p": [{"typ": "rechteck", "n": 3}], "zeig": ["rechteck"]},
          {"k": "Alles wird eins", "t": "Wähle alles aus und klicke auf <b>Vereinigung</b>. Aus vier Teilen wird eine einzige Form.", "p": [{"deckung": "schluessel", "min": 0.88}, {"objekte": 1}], "zeig": ["r-pfad", "plus"]},
        ],
      },
      { art: "lies", titel: "Das Kurvenwerkzeug", min: 2,
        text: [
          "Mit dem Werkzeug <b>Kurve</b> setzt du Knoten für Knoten:",
          "<ul><li><b>Klick:</b> Du bekommst eine Ecke.</li><li><b>Klick und Ziehen:</b> Du bekommst eine Rundung. Die Richtung, in die du ziehst, ist die Richtung der Linie.</li><li><b>Klick auf den ersten Punkt:</b> Die Form wird geschlossen.</li><li><b>Enter oder Doppelklick:</b> Die Linie bleibt offen.</li></ul>",
        ],
        hilfe: [
          "Klicken setzt einen Eckpunkt. Drücken, ziehen, loslassen setzt einen runden Punkt. Triffst du den ersten Punkt noch einmal, ist die Form geschlossen.",
        ],
      },
      { art: "vektor", titel: "Haus und Welle", min: 9, info: "Zuerst nur Ecken, dann nur Rundungen.", bild: "bilder/informatik/i281-hausWelle.svg", alt: "Orangefarbenes Haus und eine blaue Welle", start: "hausWelleStart", stil: {"fuell": "#f58220", "rand": null, "dicke": 8}, werkzeug: "kurve", dateiname: "kurven",
        auftraege: [
          {"k": "Das Haus", "t": "Nimm <b>Kurve</b>. Klicke nacheinander auf die fünf Ecken der Schablone und zum Schluss wieder auf die erste.", "p": [{"deckung": "haus", "min": 0.95}], "tipp": ["Nur klicken, nicht ziehen.", "Der erste Punkt wird gelb. Klickst du ihn an, ist das Haus fertig."], "zeig": ["kurve"]},
          {"k": "Die Welle", "t": "Beginne wieder mit <b>Kurve</b>, diesmal links an der Welle. Drücke auf den Anfang, <b>ziehe</b> nach rechts oben und lass los. Mach das an jeder Stelle, an der die Welle die Mitte kreuzt. Beende die Linie mit Enter.", "p": [{"nahe": "welle", "max": 14}], "tipp": ["Es sind vier Punkte: Anfang, zwei in der Mitte und das Ende. Ziehe abwechselnd nach rechts oben und nach rechts unten.", "Ist die Linie nicht genau getroffen? Verbessere sie mit dem Knotenwerkzeug."], "zeig": ["kurve"]},
          {"k": "Farbe für die Welle", "t": "Gib der Welle eine blaue Kontur mit 8 px und runde Enden.", "p": [{"typ": "pfad", "offen": true, "dicke": [6, 12], "rand": true}], "zeig": ["kontur", "dicke", "runde"]},
        ],
      },
      { art: "blatt", titel: "Formen-Rechnung", min: 7, loesung: "<img class=\"gross-bild\" src=\"bilder/informatik/i281-rechnung-loesung.svg\" alt=\"Ergebnisse von Vereinigung, Differenz in beiden Richtungen und Überschneidung\"><ul><li><b>Lupe:</b> großer Kreis minus kleiner Kreis, abgerundetes Rechteck drehen, Vereinigung</li><li><b>Schloss:</b> Ring für den Bügel, Rechteck für den Körper, Vereinigung. Das Schlüsselloch aus Kreis und Rechteck abziehen</li><li><b>Käse:</b> Dreieck oder Viertelkreis, mehrere Kreise abziehen</li></ul>", blatt: 1,
        text: [
          "Male auf dem Arbeitsblatt aus, was bei jeder Verknüpfung herauskommt. Achte darauf, welche Form oben liegt.",
          "Schreibe danach für drei Gegenstände einen kurzen Bauplan.",
        ],
        hilfe: [
          "Bei „A ohne B“ schneidest du den Kreis aus dem Quadrat. Bei „B ohne A“ bleibt nur ein Stück vom Kreis übrig.",
          "Lupe: Du brauchst einen Ring und einen Stiel. Wie du einen Ring baust, weißt du vom Schlüssel.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Bei der Differenz ist das falsche Teil übrig geblieben. Woran liegt das?", ["Die Farben waren falsch", "*Die Reihenfolge war falsch: Das untere Objekt bleibt übrig", "Es waren zu wenige Knoten"], "Das obere Objekt schneidet ein Loch in das untere."],
          ["Du willst einen Ring. Was brauchst du?", ["zwei Kreise und Vereinigung", "*zwei Kreise und Differenz", "zwei Kreise und Überschneidung"], "Der kleine Kreis wird aus dem großen herausgeschnitten."],
          ["Wie zeichnest du mit dem Kurvenwerkzeug eine Rundung?", ["doppelt klicken", "*klicken und ziehen", "mit der rechten Maustaste klicken"], "Beim Ziehen entstehen die beiden Griffe."],
          ["Nach einer Differenz besteht ein Objekt aus zwei Inseln. Welcher Befehl trennt sie?", ["Gruppieren", "*Zerlegen", "Duplizieren"], "Danach kannst du jede Insel einzeln bewegen."],
        ],
        hilfe: [
          "Denk an den Schlüssel: Aus wie vielen Kreisen entstand der Ring, und welcher lag oben?",
        ],
      },
      { art: "vektor", titel: "Zeichne den Wal", info: "Setze möglichst wenige Knoten. Der Zeichner der Vorlage hat neun gebraucht.", zusatz: "Für Schnelle", bild: "bilder/informatik/i281-wal.svg", alt: "Blauer Wal", start: "walStart", stil: {"fuell": "#1a6fb8", "rand": null, "deck": 0.8}, werkzeug: "kurve", dateiname: "wal",
        auftraege: [
          {"k": "Umriss", "t": "Zeichne den Umriss des Wals auf die Schablone.", "p": [{"deckung": "wal", "min": 0.93}], "tipp": ["Klicke zuerst alle Ecken und Wendepunkte an. Biege die Linien danach mit dem Knotenwerkzeug."], "zeig": ["kurve"]},
          {"k": "Knoten zählen", "t": "Wandle nichts um, sondern zähle: Schaffst du es mit höchstens zwölf Knoten?", "p": [{"typ": "pfad", "knoten": [5, 12]}], "tipp": ["Überflüssige Knoten löschst du mit Entf. Auch „Vereinfachen“ hilft."], "zeig": ["k-loeschen", "r-pfad"]},
          {"k": "Leben einhauchen", "t": "Gib dem Wal ein Auge, einen Bauch und eine Fontäne."},
        ],
      },
    ],
  },

  // ---------- 10: Skizze nachzeichnen ----------
  {
    titel: "Skizze nachzeichnen", bild: "bilder/informatik/i281-10.svg", info: "Ebenen, Import und Symmetrie",
    arbeitsblatt: "IT-2-8-1-10", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt, Bleistift",
    start: "Das Logo der Citibank, einer großen Bank aus den USA, begann als schnelle Skizze auf einer Serviette. Heute machst du aus einer Bleistiftskizze eine saubere Vektorgrafik.",
    schritte: [
      { art: "aufgaben", titel: "Der Weg zum Logo", min: 2,
        aufgaben: [
          ["Warum zeichnet man zuerst mit dem Bleistift?", ["Computer können keine Eulen", "*Ideen lassen sich auf Papier schneller ausprobieren", "Bleistift ist genauer"], "Zehn schlechte Skizzen kosten zehn Minuten. Eine davon ist vielleicht gut."],
          ["Was passiert, wenn man eine Skizze einscannt?", ["Es entsteht eine Vektorgrafik", "*Es entsteht eine Pixelgrafik"], "Der Scanner misst Punkt für Punkt die Farbe."],
        ],
        hilfe: [
          "Ein Scanner arbeitet wie eine Kamera: Er misst die Farbe an sehr vielen Punkten.",
        ],
      },
      { art: "lies", titel: "Ebenen in der Vektorgrafik", min: 2,
        text: [
          "Auch Vektorgrafiken haben <b>Ebenen</b>. Auf jeder können beliebig viele Objekte liegen.",
          "Zum Nachzeichnen brauchst du zwei: Unten liegt die <b>Skizze</b>, blass und <b>gesperrt</b>, damit sie nicht verrutscht. Darüber liegt die Ebene mit deiner <b>Zeichnung</b>. Am Ende blendest du die Skizze einfach aus.",
        ],
        hilfe: [
          "Denk an Transparentpapier: Unten liegt die Skizze, darauf das durchsichtige Papier, auf dem du zeichnest. Am Ende ziehst du die Skizze heraus.",
        ],
      },
      { art: "vektor", titel: "Bereite das Blatt vor", min: 5, info: "Die Skizze ist schon eingefügt. Eine eigene holst du später mit „Datei“, „Bild importieren“.", bild: "bilder/werkstatt/skizze-eule.png", alt: "Bleistiftskizze einer Eule", start: "skizze", datei: "eule", reiter: "ebenen", raster: 0, dateiname: "eule",
        auftraege: [
          {"k": "Ebene umbenennen", "t": "Öffne rechts <b>Ebenen</b>. Klicke auf den Stift und nenne die Ebene „Skizze“.", "p": [{"ebene": {"name": "skizze"}}], "zeig": ["r-ebenen"]},
          {"k": "Blasser machen", "t": "Stelle die Deckkraft der Ebene auf etwa 40 %.", "p": [{"ebene": {"name": "skizze", "deck": [0.2, 0.6]}}], "zeig": ["e-deck"]},
          {"k": "Sperren", "t": "Klicke auf das <b>Schloss</b>. Jetzt lässt sich die Skizze nicht mehr aus Versehen verschieben.", "p": [{"ebene": {"name": "skizze", "zu": true}}], "tipp": ["Das Schloss steht zwischen dem Auge und dem Namen."], "zeig": ["r-ebenen"]},
          {"k": "Neue Ebene", "t": "Lege eine neue Ebene an und nenne sie „Zeichnung“. Sie muss markiert sein, sonst kannst du nicht zeichnen.", "p": [{"ebenen": 2}, {"ebene": {"name": "zeichnung", "zu": false}}], "tipp": ["Klappt es nicht mit dem Namen? Ein Klick auf den Stift, tippen, Enter."], "zeig": ["e-neu"]},
        ],
      },
      { art: "vektor", titel: "Zeichne eine halbe Eule", min: 15, info: "Die Eule ist symmetrisch. Also genügt die linke Hälfte.", bild: "bilder/informatik/i281-halbe.svg", alt: "Linke Hälfte der Eule als braune Form", start: "euleStart", datei: "eule", raster: 0, stil: {"fuell": "#7a4a21", "rand": null, "deck": 0.75}, dateiname: "eule",
        auftraege: [
          {"k": "Vier Klicks", "t": "Nimm <b>Kurve</b>. Klicke auf die Mitte oben, die Spitze des linken Ohrs, die breiteste Stelle links, die Mitte ganz unten und wieder auf den ersten Punkt.", "p": [{"typ": "pfad", "offen": false, "knoten": [4, 7]}], "tipp": ["Nur klicken, nicht ziehen. Noch sieht es eckig aus, das ist richtig.", "Oben und unten sollen die Punkte genau auf der senkrechten Hilfslinie der Skizze liegen."], "zeig": ["kurve"]},
          {"k": "Linien biegen", "t": "Nimm <b>Knoten</b> und ziehe die Linien selbst in Form, bis sie auf der Skizze liegen. Die Linie in der Mitte bleibt gerade.", "p": [{"deckung": "euleHalb", "min": 0.92}], "tipp": ["Fasse eine Linie zwischen zwei Knoten an und ziehe. Du musst keinen Griff suchen.", "Links an der breitesten Stelle hilft „Knoten abrunden“."], "zeig": ["knoten", "k-rund"]},
          {"k": "Kopieren und spiegeln", "t": "Dupliziere die Hälfte mit <b>Strg+D</b> und spiegle sie mit <b>H</b>. Schiebe sie mit gedrückter Strg-Taste nach rechts, bis sie in der Mitte einrastet.", "p": [{"typ": "pfad", "n": 2}, {"tat": "spiegeln"}], "tipp": ["Wechsle vorher zum Werkzeug „Auswahl“."], "zeig": ["auswahl", "doppelt", "spiegelh"]},
          {"k": "Vereinigen", "t": "Wähle beide Hälften aus und klicke bei <b>Pfad</b> auf <b>Vereinigung</b>. Die Naht verschwindet. Stelle bei „Farbe“ die Deckkraft wieder auf 100 %.", "p": [{"deckung": "euleKoerper", "min": 0.9}, {"objekte": 1}, {"typ": "pfad", "deck": [0.98, 1]}], "tipp": ["Siehst du noch eine Naht? Mach die Vereinigung mit Strg+Z rückgängig und schiebe die Hälften ein kleines Stück übereinander."], "zeig": ["r-pfad", "plus", "deck"]},
        ],
      },
      { art: "vektor", titel: "Gesicht und Außenhülle", min: 11, bild: "bilder/informatik/i281-eule.svg", alt: "Fertige Eule mit Gesicht, Bauch und gelber Außenhülle", start: "euleFertig", datei: "eule", ziel: "eule", raster: 0, stil: {"fuell": "#ffffff", "rand": "#11181b", "dicke": 8, "deck": 1}, dateiname: "eule",
        auftraege: [
          {"k": "Ein Auge", "t": "Zeichne ein Auge aus zwei Kreisen: außen weiß mit schwarzer Kontur, innen schwarz.", "p": [{"typ": "ellipse", "kreis": true, "n": 2}], "zeig": ["ellipse"]},
          {"k": "Das zweite Auge", "t": "Gruppiere das Auge. Dupliziere und spiegle es, damit die Eule nach vorne schaut.", "p": [{"typ": "ellipse", "kreis": true, "n": 4}], "zeig": ["doppelt", "spiegelh"]},
          {"k": "Schnabel und Bauch", "t": "Zeichne den Schnabel als <b>Vieleck</b> mit 3 Ecken, die Spitze nach unten. Setze den Bauch als hellbraune Ellipse dahinter.", "p": [{"typ": "stern", "vieleck": true, "ecken": 3}, {"typ": "ellipse", "n": 5}], "tipp": ["Das Vieleck findest du beim Werkzeug „Stern“. Mit V drehst du die Spitze nach unten."], "zeig": ["stern", "sternart", "spiegelv"]},
          {"k": "Außenhülle", "t": "Dupliziere den Körper. Gib der Kopie eine gelbe Kontur mit 40 px und runden Ecken und schiebe sie <b>ganz nach unten</b>.", "p": [{"typ": "pfad", "dicke": [24, 64], "rand": true}, {"tat": "stapel:unten"}], "tipp": ["So sieht die Eule aus wie ein Aufkleber und hebt sich von jedem Hintergrund ab."], "zeig": ["kontur", "dicke", "r-anordnen", "unten"]},
          {"k": "Speichern", "t": "Blende die Skizze aus und speichere die Eule als <b>SVG</b>.", "p": [{"tat": "speichern"}], "zeig": ["r-ebenen", "m-datei"]},
        ],
      },
      { art: "blatt", titel: "Plane deine Knoten", min: 5, loesung: "<p>Vier Knoten reichen: Ecken in der Mitte oben, an der Ohrspitze und unten, ein runder Knoten an der breitesten Stelle.</p>", blatt: 1,
        text: [
          "Trage auf dem Arbeitsblatt ein, wo deine Knoten liegen. Skizziere danach die Hälfte eines eigenen symmetrischen Motivs.",
        ],
        hilfe: [
          "Schau in der Vektorwerkstatt nach: Klicke die Hälfte mit dem Knotenwerkzeug an. Rauten sind Ecken, Quadrate sind runde Knoten.",
          "Für dein eigenes Motiv: Zeichne zuerst eine senkrechte Linie. Alles, was du brauchst, liegt links davon.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Warum sperrst du die Ebene mit der Skizze?", ["Damit niemand sie kopiert", "*Damit du sie beim Zeichnen nicht verschiebst", "Damit sie blasser wird"], "Gesperrte Ebenen lassen sich nicht anklicken."],
          ["Du zeichnest, aber es passiert nichts. Woran kann das liegen?", ["*Die markierte Ebene ist gesperrt", "Die Maus ist zu langsam", "Es gibt zu viele Farben"], "Schau bei „Ebenen“ nach, welche Ebene markiert ist."],
          ["Was bringt die Außenhülle?", ["Die Datei wird kleiner", "*Das Motiv hebt sich von jedem Hintergrund ab", "Die Eule bekommt mehr Knoten"], "Sticker und viele Sportlogos arbeiten damit."],
        ],
        hilfe: [
          "Schau in der Vektorwerkstatt noch einmal auf die Liste der Ebenen.",
        ],
      },
      { art: "vektor", titel: "Deine eigene Skizze", info: "Nimm das Motiv von deinem Arbeitsblatt. Fotografiere es ohne Gesichter und ohne Namen.", zusatz: "Für Schnelle", start: {"b": 600, "h": 600}, dateiname: "eigene-skizze", reiter: "ebenen",
        auftraege: [
          {"k": "Foto importieren", "t": "Wähle <b>Datei</b>, <b>Bild importieren</b> und hole dein Foto auf das Blatt.", "p": [{"typ": "bild"}], "zeig": ["m-datei"]},
          {"k": "Vorbereiten", "t": "Mach die Ebene blasser, sperre sie und lege eine neue an.", "p": [{"ebenen": 2}, {"ebene": {"zu": true}}], "zeig": ["r-ebenen"]},
          {"k": "Nachzeichnen", "t": "Zeichne deine Hälfte nach, spiegle und vereinige sie.", "p": [{"tat": "plus"}], "zeig": ["kurve"]},
          {"k": "Speichern", "t": "Speichere dein Motiv als SVG.", "p": [{"tat": "speichern"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 11: Logo: Ideen ----------
  {
    titel: "Logo: Ideen", bild: "bilder/informatik/i281-11.svg", info: "Projekt Schullogo, Teil 1",
    arbeitsblatt: "IT-2-8-1-11", material: "Tablet mit Stift oder Papier und Bleistift",
    start: "Stell dir vor, deine Schule sucht ein neues Logo, und dein Entwurf hängt bald über dem Eingang. In vier Stunden entsteht er: heute die Idee, dann die Zeichnung, der Feinschliff und die Präsentation.",
    schritte: [
      { art: "finde", titel: "Welches Logo ist besser?", min: 4, info: "Zwei Logos für einen erfundenen Radverein in den Bergen. Klicke alles an, was am rechten Logo misslungen ist.", bild: "bilder/informatik/i281-logovergleich.svg", alt: "Links ein einfaches rundes Logo mit Berg und Sonne, rechts ein überladenes Logo mit viel Text und Sternen",
        teile: [
          ["Es enthält viel zu viel Text.", "Klein gedruckt kann das niemand lesen."],
          ["Es zeigt ein Fahrrad.", ""],
          ["Es hat mehr als acht verschiedene Farben.", "Zwei oder drei Farben reichen. Mehr wirkt unruhig und macht den Druck teuer."],
          ["Es benutzt drei verschiedene Schriften.", "Eine Schrift genügt, höchstens zwei."],
          ["Es besteht aus sehr vielen kleinen Einzelteilen.", "Auf einem Kugelschreiber bleibt davon nur ein Fleck."],
          ["Es hat eine viereckige Form.", ""],
        ],
        hilfe: [
          "Vier Dinge sind misslungen. Denk an Text, Farben, Schriften und Einzelteile.",
        ],
      },
      { art: "lies", titel: "Was macht ein Logo gut?", min: 3,
        text: [
          "<ul><li><b>Einfach:</b> Man kann es nach fünf Sekunden aus dem Kopf nachzeichnen.</li><li><b>Einprägsam:</b> Es hat eine Besonderheit, die hängen bleibt.</li><li><b>Passend:</b> Es sagt etwas über die Schule aus.</li><li><b>Vielseitig:</b> Es funktioniert riesig und winzig, farbig und schwarzweiß.</li><li><b>Eigenständig:</b> Es sieht keinem anderen Logo zum Verwechseln ähnlich.</li></ul>",
          "Fremde Logos sind geschützt. Lass dich anregen, aber kopiere nichts.",
        ],
        hilfe: [
          "Der Kritzel-Test: Schau ein Logo fünf Sekunden an, drehe dich um und zeichne es. Klappt das, ist es einfach und einprägsam.",
        ],
      },
      { art: "ordnen", titel: "Bildmarke, Wortmarke oder beides?", min: 2, gruppen: ["Bildmarke", "Wortmarke", "Kombination"],
        dinge: [
          ["Nur ein Tier als Zeichen", 0],
          ["Nur der Name in besonderer Schrift", 1],
          ["Ein Berg und darunter der Name", 2],
          ["Ein Kreis mit einem Baum darin", 0],
          ["Buchstaben, kunstvoll verbunden", 1],
        ],
        hilfe: [
          "Bild allein, Wort allein oder beides zusammen? Mehr musst du nicht prüfen.",
        ],
      },
      { art: "blatt", titel: "Was macht unsere Schule aus?", min: 7, stopp: "Tragt eure besten Stichpunkte in der Klasse zusammen.", blatt: 1,
        text: [
          "Sammle auf dem Arbeitsblatt Stichpunkte zu deiner Schule: Lage, Gebäude, Besonderheiten, Farben, Wirkung.",
          "Unterstreiche am Ende die zwei Punkte, die sich am besten zeichnen lassen.",
        ],
        hilfe: [
          "Geh in Gedanken einmal durch das Schulhaus: Was siehst du am Eingang, in der Aula, auf dem Pausenhof?",
          "Denk auch an Namen, Straße, Stadtteil, Wahlfächer, Feste und Projekte.",
        ],
      },
      { art: "blatt", titel: "Sechs schnelle Skizzen", min: 12, info: "Zwei Minuten pro Feld. Radieren ist verboten.", blatt: 2,
        text: [
          "Zeichne auf dem Arbeitsblatt sechs verschiedene Ideen, eine in jedes Feld. Es geht um viele Ideen, nicht um schöne Bilder.",
          "<b>Wenn dir nichts einfällt:</b> Verbinde zwei Stichpunkte. Setze ein Motiv in einen Kreis. Benutze nur Dreiecke. Verstecke einen Buchstaben im Bild.",
        ],
        hilfe: [
          "Stell einen Timer auf zwei Minuten. Wenn er klingelt, wechselst du das Feld, auch wenn die Skizze nicht fertig ist.",
          "Nimm einen deiner Stichpunkte und zeichne ihn als Umriss. Lass dann alles weg, was man nicht unbedingt braucht.",
        ],
      },
      { art: "auftrag", titel: "Lass andere raten", min: 6,
        liste: [
          "Zeig deine sechs Skizzen zwei Mitschülern, ohne etwas zu erklären.",
          "Sie sagen dir zu jeder Skizze, was sie sehen und was ihnen zuerst auffällt.",
          "Jeder klebt oder malt einen Punkt neben seine zwei Favoriten.",
          "Tauscht die Rollen.",
        ],
        hilfe: [
          "Sag wirklich nichts. Genau das ist der Test: Ein Logo muss ohne Erklärung funktionieren.",
        ],
      },
      { art: "blatt", titel: "Deine Entscheidung", min: 7, blatt: 3,
        text: [
          "Wähle eine Idee aus und zeichne sie auf dem Arbeitsblatt groß und sauber. Notiere die Farben, am besten als RGB-Wert oder Hexcode.",
          "Fotografiere oder speichere die Skizze. Du brauchst sie in der nächsten Stunde.",
        ],
        hilfe: [
          "Welche Skizze hatte die meisten Punkte? Welche könntest du sofort noch einmal zeichnen?",
          "Satzanfang: „… weil unsere Schule für … bekannt ist.“",
        ],
      },
      { art: "auftrag", titel: "Logos im Vorbeigehen", zusatz: "Hausaufgabe",
        liste: [
          "Achte auf dem Heimweg auf Logos an Geschäften, Autos und Kleidung.",
          "Merke dir das Logo, an das du dich am Abend noch am besten erinnerst.",
          "Schreibe auf, woran das liegt. Welche der fünf Merkmale erfüllt es?",
        ],
      },
      { art: "auftrag", titel: "Dieselbe Idee, neue Form", zusatz: "Für Schnelle",
        liste: [
          "Nimm deine beste Idee und zeichne sie noch dreimal: einmal nur mit Kreisen, einmal nur mit geraden Linien und einmal als eine einzige durchgehende Linie.",
          "Vergleiche: Welche Fassung erkennt man am schnellsten?",
          "Entscheide, ob du deine Vorlage für die nächste Stunde änderst.",
        ],
      },
    ],
  },

  // ---------- 12: Logo: Zeichnen ----------
  {
    titel: "Logo: Zeichnen", bild: "bilder/informatik/i281-12.svg", info: "Projekt Schullogo, Teil 2",
    arbeitsblatt: "IT-2-8-1-12", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt, deine Skizze aus Teil 1",
    start: "Heute wird aus deiner Skizze eine Vektorgrafik. Fang mit den großen Formen an. Einzelheiten kommen erst nächste Stunde.",
    schritte: [
      { art: "auftrag", titel: "Bring deine Skizze an den Computer", min: 4,
        liste: [
          "Fotografiere deine Skizze oder nimm die Datei vom Tablet. Es dürfen keine Gesichter und keine Namen darauf sein.",
          "Schicke sie dir über die Lernplattform oder das Schulnetz an den Computer.",
          "Klappt das nicht? Dann stelle das Tablet mit der Skizze neben den Bildschirm und zeichne ab.",
        ],
        hilfe: [
          "Kein Foto zur Hand? Leg das Arbeitsblatt neben die Tastatur und beginne direkt mit der größten Form.",
        ],
      },
      { art: "blatt", titel: "Zerlege deine Idee", min: 5, blatt: 1,
        text: [
          "Überlege auf dem Arbeitsblatt, aus welchen Formen dein Logo besteht und welche du verknüpfst. Was symmetrisch ist, zeichnest du nur halb.",
        ],
        hilfe: [
          "Beispiel Berg: Teil: Gipfel. Grundform: Dreieck. Verknüpfen: Vereinigung mit dem zweiten Gipfel. Farbe: Weiß.",
          "Frage bei jedem Teil: Ist das ein Kreis, ein Rechteck, ein Vieleck oder brauche ich eine Kurve?",
        ],
      },
      { art: "vektor", titel: "Zeichne dein Logo", min: 28, info: "Speichere alle zehn Minuten. Diese Zeichnung brauchst du in den nächsten beiden Stunden.", bild: "bilder/informatik/i281-logobau.svg", alt: "Vier Schritte vom Kreis zum fertigen Berglogo", start: {"b": 600, "h": 600}, datei: "logo", dateiname: "schullogo",
        auftraege: [
          {"k": "Skizze importieren", "t": "Hole deine Skizze mit <b>Datei</b>, <b>Bild importieren</b> auf das Blatt. Ohne Bild überspringst du diesen Auftrag.", "p": [{"typ": "bild", "auchzu": true}], "tipp": ["Du hast letzte Stunde schon begonnen? Mit „Datei“, „Öffnen“ machst du weiter."], "zeig": ["m-datei"]},
          {"k": "Ebenen einrichten", "t": "Mach die Skizze blasser, sperre ihre Ebene und lege eine neue Ebene „Logo“ an.", "p": [{"ebenen": 2}], "zeig": ["r-ebenen", "e-neu"]},
          {"k": "Die größte Form", "t": "Zeichne zuerst die größte Form: den Kreis, das Wappen oder den Umriss deines Motivs.", "p": [{"typ": "*", "n": 1}], "tipp": ["Arbeite in dieser Stunde ruhig nur mit Grautönen. Die Farben kommen später."]},
          {"k": "Das Motiv", "t": "Baue dein Motiv aus Grundformen und Kurven. Verknüpfe, was zusammengehört.", "p": [{"tat": ["plus", "minus", "schnitt", "teilen"]}], "tipp": ["Wandern Teile auseinander? Gruppiere sie zwischendurch.", "Bei schwierigen Umrissen: erst wenige Ecken klicken, dann mit dem Knotenwerkzeug biegen."], "zeig": ["r-pfad"]},
          {"k": "Ausrichten", "t": "Richte die Teile sauber aus: an der Mitte, mit gleichen Abständen.", "p": [{"tat": ["ausrichten", "verteilen"]}], "zeig": ["r-anordnen"]},
          {"k": "Speichern", "t": "Speichere dein Logo als <b>SVG</b>. Die Datei gehört in deinen Ordner für das Projekt.", "p": [{"tat": "speichern"}], "tipp": ["Wähle einen Namen, den du wiederfindest, zum Beispiel „schullogo-1“."], "zeig": ["m-datei"]},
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
          "Dreh deinen Bildschirm zu jemandem, der dein Logo noch nicht kennt.",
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

  // ---------- 13: Logo: Feinschliff ----------
  {
    titel: "Logo: Feinschliff", bild: "bilder/informatik/i281-13.svg", info: "Projekt Schullogo, Teil 3",
    arbeitsblatt: "IT-2-8-1-13", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt, deine SVG-Datei aus Teil 2",
    start: "Dein Logo ist gezeichnet. Aber funktioniert es auch auf einem Kugelschreiber, als schwarze Kopie und auf einem dunklen Pullover? Heute wird getestet.",
    schritte: [
      { art: "lies", titel: "Schrift und Farbe", min: 3,
        text: [
          "<b>Schrift:</b> Nimm nur eine. Dicke Schriften ohne Schnörkel sind auch klein gut lesbar. Etwas mehr Abstand zwischen den Buchstaben wirkt ruhiger.",
          "<b>Farbe:</b> Zwei kräftige Farben und Weiß reichen fast immer. Achte auf starken Unterschied zwischen hell und dunkel.",
          "<b>Rundes Logo:</b> Mit „Biegen“ läuft der Name im Bogen um dein Motiv.",
        ],
        hilfe: [
          "Weniger ist besser: eine Schrift, zwei Farben und Weiß. Kneif die Augen zusammen: Erkennst du das Logo dann noch, ist der Unterschied zwischen hell und dunkel groß genug.",
        ],
      },
      { art: "paare", titel: "Welche Schrift passt wozu?", min: 3, info: "Schriften haben einen Charakter.", bilder: true,
        paare: [
          ["<img src=\"bilder/informatik/i281-schrift-anton.svg\" alt=\"Wort in der Schrift Anton\" width=\"210\" height=\"54\">", "Plakat für das Sportfest"],
          ["<img src=\"bilder/informatik/i281-schrift-crimson.svg\" alt=\"Wort in der Schrift Crimson\" width=\"210\" height=\"54\">", "Urkunde oder Buch"],
          ["<img src=\"bilder/informatik/i281-schrift-comic.svg\" alt=\"Wort in der Schrift Comic Relief\" width=\"210\" height=\"54\">", "Einladung zum Kindergeburtstag"],
          ["<img src=\"bilder/informatik/i281-schrift-montserrat.svg\" alt=\"Wort in der Schrift Montserrat\" width=\"210\" height=\"54\">", "Modernes Firmenlogo"],
        ],
        hilfe: [
          "Schmal und laut, elegant mit kleinen Füßchen, handgeschrieben und fröhlich oder klar und modern?",
        ],
      },
      { art: "vektor", titel: "Der letzte Schliff", min: 20, bild: "bilder/informatik/i281-logoGut.svg", alt: "Rundes Beispiel-Logo mit Berg, Sonne und dem Wort BERGRAD", start: {"b": 600, "h": 600}, datei: "logo", dateiname: "schullogo",
        auftraege: [
          {"k": "Logo öffnen", "t": "Öffne deine Datei aus der letzten Stunde mit <b>Datei</b>, <b>Öffnen</b>. Ist dein Logo schon zu sehen, überspringst du diesen Auftrag.", "p": [{"typ": "*", "n": 2}], "zeig": ["m-datei"]},
          {"k": "Farben festlegen", "t": "Färbe dein Logo mit höchstens <b>vier</b> Farben, Schwarz und Weiß mitgezählt.", "p": [{"farben": [2, 4]}, {"tat": "farbe"}], "tipp": ["Mit der Pipette nimmst du eine Farbe auf, die schon im Bild ist. So entstehen keine fast gleichen Farbtöne.", "Blende die Skizze aus, dann siehst du nur dein Logo."], "zeig": ["r-farbe", "pipette"]},
          {"k": "Name der Schule", "t": "Füge den Namen oder die Abkürzung deiner Schule als <b>Text</b> ein.", "p": [{"typ": "text", "text": true}], "tipp": ["Der Text soll eine deiner Farben haben und zum Motiv passen, nicht die Hauptrolle spielen."], "zeig": ["text"]},
          {"k": "Biegen und ausrichten", "t": "Biege den Text, wenn dein Logo rund ist, oder stelle ihn gerade darunter. Richte alles mittig aus.", "p": [{"tat": ["form:bogen", "ausrichten"]}], "tipp": ["Biegen steht oben in der Leiste, wenn der Text ausgewählt ist. Ein guter Startwert sind 120°."], "zeig": ["bogen", "r-anordnen"]},
          {"k": "Außenhülle", "t": "Gib deinem Logo einen Rand, damit es sich vom Hintergrund abhebt. Das ist kein Muss: Entscheide selbst.", "tipp": ["Umriss duplizieren, dicke Kontur, ganz nach unten. Das kennst du von der Eule."]},
          {"k": "Sichern und exportieren", "t": "Speichere als <b>SVG</b> und exportiere ein <b>PNG</b> mit 1000 px und durchsichtigem Hintergrund.", "p": [{"tat": "speichern"}, {"tat": "exportieren"}], "zeig": ["m-datei"]},
        ],
      },
      { art: "werkzeug", titel: "Der Logo-Test", min: 6, info: "Lade dein PNG oder SVG. Du siehst sofort, wo es noch hakt.", name: "logotest",
        hilfe: [
          "Schau zuerst auf „Browser-Tab“. Was du dort nicht mehr erkennst, ist zu klein gezeichnet.",
          "Verschwindet dein Logo vor dem dunklen Hintergrund? Dann hilft eine helle Außenhülle.",
        ],
      },
      { art: "blatt", titel: "Gib und nimm Feedback", min: 8, stopp: "Bleibt freundlich: Es geht um die Zeichnung, nicht um die Person.", blatt: 1,
        text: [
          "Bewertet auf dem Arbeitsblatt zu dritt gegenseitig eure Logos. Schreibt zu jedem Logo auch ein Lob und einen Vorschlag.",
          "Notiere am Ende, was du an deinem eigenen Logo noch änderst.",
        ],
        hilfe: [
          "Beginne mit etwas, das dir wirklich gefällt. Formuliere deinen Vorschlag als Idee: „Probiere doch mal …“",
        ],
      },
      { art: "vektor", titel: "Dein Logo in Schwarzweiß", info: "Profis liefern immer mehrere Fassungen.", zusatz: "Für Schnelle", start: {"b": 600, "h": 600}, datei: "logo", dateiname: "schullogo-sw",
        auftraege: [
          {"k": "Nur Schwarz", "t": "Färbe dein Logo nur mit Schwarz und Weiß. Ohne Grau!", "p": [{"farben": [1, 2]}], "tipp": ["Wo zwei dunkle Farben aneinanderstoßen, brauchst du eine weiße Linie dazwischen."], "zeig": ["r-farbe"]},
          {"k": "Umgekehrt", "t": "Mach daraus eine Fassung für dunklen Hintergrund: Weiß wird Schwarz, Schwarz wird Weiß."},
          {"k": "Exportieren", "t": "Exportiere beide Fassungen als PNG und teste sie im Logo-Test.", "p": [{"tat": "exportieren", "n": 2}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 14: Logo: Präsentation ----------
  {
    titel: "Logo: Präsentation", bild: "bilder/informatik/i281-14.svg", info: "Projekt Schullogo, Teil 4",
    arbeitsblatt: "IT-2-8-1-14", material: "Computer (Maus ist am besten), Tablet für das Arbeitsblatt, deine fertigen Dateien",
    start: "Ein gutes Logo braucht eine gute Geschichte. Heute erklärst du deine Entscheidungen, zeigst dein Ergebnis und prüfst, was du im ganzen Modul gelernt hast.",
    schritte: [
      { art: "blatt", titel: "Erkläre dein Logo", min: 11, blatt: 1,
        text: [
          "Schreibe auf dem Arbeitsblatt oder in einem Textprogramm einen Begleittext mit etwa 100 Wörtern:",
          "<ul><li>Was ist zu sehen?</li><li>Was hat das mit deiner Schule zu tun?</li><li>Warum diese Farben und diese Schrift?</li><li>Welche Befehle hast du benutzt?</li></ul>",
          "<b>So kann es beginnen:</b> „Mein Logo zeigt … Ich habe dieses Motiv gewählt, weil …“",
        ],
        hilfe: [
          "Beantworte jede Frage mit zwei bis drei Sätzen. Dann hast du schon fast 100 Wörter.",
          "Satzanfänge: „In der Mitte siehst du …“, „Das steht für …“, „Die Farbe … habe ich gewählt, weil …“, „Den Rand habe ich mit … gebaut.“",
        ],
      },
      { art: "check", titel: "Stell deine Dateien zusammen", min: 4, info: "Hake ab, was fertig ist.",
        liste: [
          "Logo als SVG-Datei, mit einem Namen ohne Leerzeichen",
          "Logo als PNG-Datei mit durchsichtigem Hintergrund",
          "Begleittext als PDF oder auf dem Arbeitsblatt",
          "Alles ist an der Stelle gespeichert, die deine Lehrkraft genannt hat",
        ],
      },
      { art: "auftrag", titel: "Rundgang durch die Galerie", min: 9, stopp: "Applaus für alle. Dann geht es weiter.",
        liste: [
          "Zeigt eure Logos: am Bildschirm, ausgedruckt oder auf einer digitalen Pinnwand.",
          "Geht in Ruhe durch die Klasse. Schreibt zu mindestens drei Logos einen Satz: „Mir gefällt …, weil …“",
          "Fünf Freiwillige stellen ihr Logo vor, jeweils in 30 Sekunden.",
        ],
        hilfe: [
          "Schreibe etwas Genaues: nicht „schön“, sondern „Der Baum in Form eines Buchs passt gut zur Schule“.",
        ],
      },
      { art: "blatt", titel: "Schätze dich selbst ein", min: 5, blatt: 2,
        text: [
          "Kreuze auf dem Arbeitsblatt an, was du schon sicher kannst. Bei „noch nicht“ gehst du zu dem passenden Kapitel zurück.",
        ],
        hilfe: [
          "Bist du unsicher? Überlege, ob du es jemandem erklären könntest. Wenn ja, kreuzt du „sicher“ an.",
        ],
      },
      { art: "schloesser", titel: "Der Tresor des Grafikers", min: 11, info: "Fünf Schlösser, eins aus jedem Teil des Moduls.", ende: "Der Tresor ist offen! Darin liegt dein Titel: Grafik-Profi. Mit der Vektorwerkstatt und der Pixelwerkstatt kannst du zu Hause weitermachen.",
        aufgaben: [
          ["Schloss 1: Ein Bild hat 200 × 100 Pixel und 24 Bit Farbtiefe. Wie viele kB sind das ohne Kompression? (1 kB = 1000 Byte)", "60", "200 · 100 · 24 : 8 = 60 000 Byte = 60 kB."],
          ["Schloss 2: Welches Format hält ein Logo bei jeder Größe scharf?", ["JPG", "PNG", "GIF", "*SVG"], "SVG ist eine Vektorgrafik."],
          ["Schloss 3: Womit malst du auf einer Maske, um etwas zu verstecken?", ["*Schwarz", "Weiß", "Durchsichtig"], "Schwarz versteckt, Weiß zeigt."],
          ["Schloss 4: 12 Kopien liegen gleichmäßig im Kreis. Um wie viel Grad ist jede weitergedreht?", "30~30°~30 Grad", "360° : 12 = 30°."],
          ["Schloss 5: Zwei Kreise, der kleine liegt oben. Welcher Befehl macht einen Ring?", ["Vereinigung", "*Differenz", "Überschneidung", "Gruppieren"], "Das obere Objekt wird aus dem unteren ausgeschnitten."],
        ],
        hilfe: [
          "Schloss 1: 24 Bit sind 3 Byte.",
          "Schloss 4: Ein voller Kreis hat 360°.",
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
];

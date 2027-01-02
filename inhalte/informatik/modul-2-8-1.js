/* Informatik, Modul 2.8.1 Computergrafik, Klasse 10: „Das ist Kuhnst!“. 14 Kacheln, in den letzten vier entsteht ein eigenes Motiv.
   Grundlage: LehrplanPLUS Informationstechnologie, Realschule, Modul 2.8.1 (ca. 14 Stunden).

   Der Rahmen: Die neue Kuhwaschanlage auf der Pixelalm stand auf „Weißwäsche“, jetzt sind alle vierzehn Kühe weiß. In jeder Stunde
   bekommt eine ihr Muster zurück. Steht bei einem Schritt kuhnst: "herz", trägt sie das Bild, das dort gezeichnet wird
   (js/geschichten/kuhnst.js).
   Die Leute: P. Ixel (Pixel), Kuh mit eckigen Flecken · V. Ektor (Vektor), Stier mit glatten Flecken · R. G. Bär (RGB), macht Licht ·
   C. M. Yak (CMYK), druckt · J. P. Gams (JPG), springt über Kleinigkeiten · P. N. Gans (PNG), lässt Durchsichtiges durchsichtig ·
   G. I. Fink (GIF), macht immer dieselben Bewegungen · S. V. Geier (SVG), sieht aus jeder Höhe scharf · T. I. Fuchs (TIF),
   schleppt alles mit · Bea Zier (Bézier), Schwalbe · Graf Ik (Grafik), Galerist und Truthahn.
   Die Kühe: Karola, Gitti, Farbiola, Fotini, Mona Tage, Elli Pse, Orna Ment, Knotilde, Vera Inigung, Stiftanie, Genia L., Umrissa,
   Polly Tur, Fina Le.

   Jede Kachel dauert etwa 45 Minuten. Alle Arten von Schritten erklärt README.md in diesem Ordner.
   Aufträge für die Vektorwerkstatt und die Pixelwerkstatt haben die art "vektor" oder "pixel". Startbilder und Ziele stehen in
   vorlagen-2-8-1.js. Spiele: js/werkzeuge/werkzeuge-2-8-1.js und -teil-2.js. Bilder: erzeuger/bilder-2-8-1.py.
   Die Kacheln 11 bis 14 mit dem eigenen Motiv stehen in modul-2-8-1-projekt.js. */
{
const F = "bilder/figuren/";
const B = "bilder/kuhnst/";
const PC = "Computer (Maus ist am besten)";
// Karten mit Bild: [Bild, Überschrift, Text]
const karten = (art, K) => `<div class="pq-karten ${art}">${K.map(([b, n, t]) => `<div>${b ? `<img src="${b}" alt="">` : ""}<b>${n}</b>${t}</div>`).join("")}</div>`;

THEMEN.i281.kapitel = [
  // ---------- 1: Kästchen gegen Kurven ----------
  {
    titel: "Kästchen gegen Kurven", bild: "bilder/informatik/i281-1.svg", figur: F + "karola.svg", info: "Pixelgrafik und Vektorgrafik",
    material: PC,
    start: "Die neue Kuhwaschanlage auf der Pixelalm stand auf „Weißwäsche“. Jetzt sind alle vierzehn Kühe weiß, und niemand kann sie mehr auseinanderhalten. Bald ist Almabtrieb. Jemand muss malen.",
    schritte: [
      { art: "lies", titel: "Vierzehn weiße Kühe", min: 3, figur: " ",
        text: [
          karten("figuren", [
            [F + "ixel.svg", "P. Ixel", "malt nur mit Kästchen. Ihre Flecken sind eckig, und sie findet das schön."],
            [F + "ektor.svg", "V. Ektor", "beschreibt alles mit Zahlen. Seine Flecken sind glatt, auch ganz nah."],
            [F + "karola.svg", "Karola", "ist als Erste dran. Sie wünscht sich ein Herz."],
            [F + "graf.svg", "Graf Ik", "ist Galerist in München. Er stellt die Kühe aus, aber nur, wenn es Kuhnst ist."],
          ]),
          "In jeder Stunde zeichnest du ein Muster, und <b>eine Kuh trägt es dann wirklich</b>. In den Stunden 11 bis 14 entwirfst du ein <b>Motiv für euren eigenen Abschluss</b>: für den Hoodie, die Abschlusszeitung oder einen Aufkleber.",
        ],
        hilfe: ["Lies die Namen laut: P. Ixel ist das Pixel, V. Ektor der Vektor, Graf Ik die Grafik. So geht es das ganze Modul weiter."],
      },
      { art: "werkzeug", titel: "Fell unter der Lupe", min: 4, info: "Zweimal dasselbe Bild. Schieb den Regler nach rechts und schau auf die Ränder.", name: "lupe",
        hilfe: [
          "Schieb den Regler ganz nach rechts. Achte auf den Rand vom Auge.",
          "Links bleibt die Zahl der Pixel immer gleich, sie werden nur größer. Rechts zeichnet der Computer alles neu.",
        ],
      },
      { art: "lies", titel: "Zwei Baupläne für ein Bild", min: 3, figur: " ",
        text: [
          karten("weiss", [
            [B + "kopf-ixel.svg", "Pixelgrafik", "Ein Raster aus kleinen Quadraten. Der Computer merkt sich für jedes <b>Pixel</b> eine Farbe. Fotos sind immer Pixelgrafiken."],
            [B + "kopf-ektor.svg", "Vektorgrafik", "Eine Liste von Formen: „Kreis, Mitte 200 | 150, Radius 80, Braun“. Der Computer zeichnet sie bei jeder Größe neu. Logos, Schriften und Verkehrsschilder sind meistens Vektorgrafiken."],
          ]),
          "„Ich habe 7000 Kästchen“, sagt P. Ixel stolz. „Ich habe zwölf Formen“, sagt V. Ektor. „Und trotzdem bin ich schärfer.“",
        ],
        hilfe: [
          "Stell dir ein Bild aus Bügelperlen vor: Das ist eine Pixelgrafik. Jede Perle hat eine Farbe. Eine Vektorgrafik ist wie eine Bastelanleitung: „Schneide einen roten Kreis aus und klebe ihn in die Mitte.“",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 3, text: "Eine Pixelgrafik besteht aus einem Raster von [[Quadraten]]. Vergrößerst du sie stark, siehst du [[Treppen]] am Rand. Eine Vektorgrafik beschreibt [[Formen]] mit Zahlen. Beim Vergrößern bleibt ihr Rand [[glatt]]. Ein Foto wird als [[Pixelgrafik]] gespeichert, ein Logo am besten als [[Vektorgrafik]]." },
      { art: "pixel", titel: "P. Ixels Herz", min: 9, kuhnst: "pixel", figur: F + "ixel.svg", info: "Die Pixelwerkstatt läuft im Browser. Du musst nichts installieren.", bild: "bilder/informatik/i281-herzPixel.png", alt: "Rotes Herz aus Pixeln", start: "leer16", ziel: "herzPixel", werkzeug: "pixelstift", reiter: "farbe", mal: {"vorn": "#c8102e"}, dateiname: "pixelherz",
        text: [
          "„Ein Herz ist ganz einfach“, sagt P. Ixel. „Man muss nur wissen, welche Kästchen.“ Male es auf ein Raster aus 16 mal 16 Pixeln.",
        ],
        auftraege: [
          {"k": "Male den Rand", "t": "Male zuerst nur den <b>Rand</b> des Herzens. Rechts oben siehst du, wie er aussehen soll. Ein Klick färbt ein Pixel.", "p": [{"pixel": "herzRand", "min": 0.84}], "tipp": ["Mit gedrückter Maustaste malst du mehrere Pixel hintereinander.", "Verklickt? Mit Strg+Z nimmst du den letzten Schritt zurück."], "zeig": ["pixelstift"], "ziel": "herzRand"},
          {"k": "Fülle das Herz", "t": "Nimm das Werkzeug <b>Füllen</b> und klicke in die Mitte des Herzens.", "p": [{"pixel": "herzPixel", "min": 0.9}], "tipp": ["Läuft die Farbe aus? Dann hat dein Rand eine Lücke. Drücke Strg+Z, schließe die Lücke und versuche es noch einmal."], "zeig": ["fuellen"]},
          {"k": "Sieh dir die echte Größe an", "t": "Verkleinere die Ansicht oben mit dem Minus, bis dort etwa <b>100 %</b> steht, oder drücke die Taste 1. So klein ist dein Bild wirklich.", "p": [{"zoom": [85, 118]}], "tipp": ["Die Taste 5 zeigt danach wieder das ganze Bild groß."], "zeig": ["kleiner"]},
        ],
      },
      { art: "vektor", titel: "V. Ektors Herz", min: 10, kuhnst: "vektor", figur: F + "ektor.svg", info: "Ein Quadrat und zwei Kreise genügen.", bild: "bilder/informatik/i281-herzVektor.svg", alt: "Rotes Herz mit glattem Rand", start: {"b": 400, "h": 400}, ziel: "herzVektor", stil: {"fuell": "#c8102e", "rand": null}, dateiname: "vektorherz",
        auftraege: [
          {"k": "Quadrat mit 160 px", "t": "Nimm das Werkzeug <b>Rechteck</b>, halte <b>Strg</b> gedrückt und ziehe ein Quadrat auf. Stelle oben <b>B</b> und <b>H</b> auf 160.", "p": [{"typ": "rechteck", "b": 160, "h": 160}], "tipp": ["Auf dem Tablet findest du Strg als Knopf unten links.", "Klicke in das Feld B, tippe 160 und drücke Enter. Danach dasselbe bei H."], "zeig": ["rechteck", "b", "h"]},
          {"k": "Um 45° drehen", "t": "Trage oben bei <b>Winkel</b> 45 ein. Das Quadrat steht jetzt auf der Spitze.", "p": [{"typ": "rechteck", "b": 160, "h": 160, "w": 45, "gleich": 90}], "tipp": ["Ist das Feld nicht zu sehen? Dann klicke das Quadrat zuerst an."], "zeig": ["w"]},
          {"k": "Kreis mit 160 px", "t": "Zeichne mit dem Werkzeug <b>Ellipse</b> einen Kreis. B und H sind wieder 160.", "p": [{"typ": "ellipse", "b": 160, "h": 160}], "tipp": ["Strg gedrückt halten macht aus der Ellipse einen Kreis."], "zeig": ["ellipse"]},
          {"k": "Kreis duplizieren", "t": "Drücke <b>Strg+D</b>. Die Kopie liegt genau auf dem Original. Zieh sie zur Seite.", "p": [{"typ": "ellipse", "b": 160, "h": 160, "n": 2}, {"tat": "verschieben"}], "tipp": ["Das Zeichen zum Duplizieren steht auch oben in der Leiste."], "zeig": ["doppelt"]},
          {"k": "Herz zusammenbauen", "t": "Schiebe die Kreise auf die beiden oberen Kanten des Quadrats, bis dein Bild wie das Ziel aussieht.", "p": [{"deckung": "herzVektor", "frei": true, "min": 0.93}], "tipp": ["Die Mitte jedes Kreises liegt genau in der Mitte einer Kante.", "Mit den Pfeiltasten verschiebst du ein Objekt Pixel für Pixel."]},
          {"k": "Bauplan lesen", "t": "Wähle alles aus (<b>Strg+A</b>) und klicke rechts auf <b>Code</b>. Drei Formen, wenige Zahlen: Mehr muss der Computer sich nicht merken.", "p": [{"tat": "reiter:code"}], "tipp": ["„rect“ ist das Quadrat, „circle“ sind die Kreise, „fill“ ist die Füllung."], "zeig": ["r-code"]},
        ],
      },
      { art: "spiel", titel: "Wer hat das gesagt?", min: 5, wort: "Entscheide", figur: " ", name: "kuh-gatter",
        daten: {
          frage: "Von wem stammt der Satz?",
          falsch: "Die oder der war es nicht. Denk an Kästchen oder an Formen.",
          gatter: [["ixel", "P. Ixel"], ["ektor", "V. Ektor"], [["ixel", "ektor"], "beide"]],
          dinge: [
            ["„Ich merke mir für jeden Punkt eine Farbe.“", 0, "Ein Raster, und zu jedem Pixel gehört eine Farbe."],
            ["„Mittelpunkt, Radius, Farbe. Fertig.“", 1, "So beschreibt eine Vektorgrafik einen Kreis."],
            ["„Auf dem Lastwagen sehe ich genauso gut aus wie auf dem Kugelschreiber.“", 1, "Vektorgrafiken werden für jede Größe neu berechnet."],
            ["„Bei mir erkennst du jedes einzelne Haar.“", 0, "Viele feine Einzelheiten: Das können Fotos, also Pixelgrafiken."],
            ["„Vergrößere mich, und du siehst Treppen.“", 0, "Die Pixel werden größer, aber nicht mehr."],
            ["„Auf dem Bildschirm bestehe ich am Ende immer aus Pixeln.“", 2, "Jeder Bildschirm hat nur Pixel. Die Vektorgrafik wird dafür jedes Mal passend umgerechnet."],
            ["„Ein Bildschirmfoto von mir ist eine Pixelgrafik.“", 2, "Ein Screenshot fotografiert den Bildschirm. Danach sind alle Formen verloren."],
            ["„Scannst du eine Bleistiftzeichnung ein, kommst du zu mir.“", 0, "Der Scanner misst Punkt für Punkt die Farbe."],
          ],
          ende: "Die beiden reden trotzdem noch nicht wieder miteinander.",
        },
        hilfe: ["Kästchen, Foto, Treppen: P. Ixel. Formen, Zahlen, immer scharf: V. Ektor."],
      },
      { art: "aufgaben", titel: "Teste dich", min: 5,
        aufgaben: [
          ["Karolas Herz hat 16 mal 16 Pixel. Wie viele Pixel sind das insgesamt?", "256", "16 · 16 = 256."],
          ["Ein Motiv soll auf einen Anstecker (3 cm) und auf ein Banner (3 m). Was brauchst du?", ["ein Foto vom Motiv", "*eine Vektorgrafik", "ein Bildschirmfoto"], "Die Vektorgrafik wird bei jeder Größe neu berechnet."],
          ["Was steht in der Datei einer Vektorgrafik?", ["die Farbe jedes Pixels", "*Formen mit Lage, Größe und Farbe", "nur der Name des Bildes"], "Genau das hast du unter „Code“ gesehen."],
          ["Jemand schickt dir ein Logo als Foto und sagt: „Speicher es als SVG, dann ist es scharf.“ Stimmt das?", ["ja, SVG ist immer scharf", "*nein, aus Pixeln werden dadurch keine Formen", "nur, wenn das Foto groß genug ist"], "Die Endung ändert nichts am Inhalt. Man müsste das Logo neu zeichnen, und das lernst du in Stunde 10."],
        ],
        hilfe: [
          "Ein Raster aus 16 Spalten und 16 Zeilen: Rechne mal, nicht plus.",
        ],
      },
      { art: "pixel", titel: "Dein eigener Fleck", kuhnst: "pixel", figur: F + "ixel.svg", info: "32 mal 32 Pixel, mehr hast du nicht. Karola trägt danach dein Bild statt des Herzens.", zusatz: "Für Schnelle", start: "leer32", werkzeug: "pixelstift", reiter: "farbe", dateiname: "pixelbild",
        auftraege: [
          {"k": "Denk dir ein Motiv aus", "t": "Überlege dir ein einfaches Motiv: ein Gesicht, ein Tier, ein Gegenstand. Male zuerst den Umriss in einer dunklen Farbe."},
          {"k": "Gib ihm Farbe", "t": "Fülle die Flächen. Eine zweite, etwas dunklere Farbe an einer Seite sieht wie Schatten aus.", "tipp": ["Dunkler wird eine Farbe, wenn du R, G und B gleichmäßig verkleinerst."]},
          {"k": "Exportiere dein Bild", "t": "Wähle <b>Datei</b>, dann <b>Exportieren</b> und speichere es als PNG.", "p": [{"tat": "exportieren"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 2: Große Kuh, kleine Datei ----------
  {
    titel: "Große Kuh, kleine Datei", bild: "bilder/informatik/i281-2.svg", figur: F + "gitti.svg", info: "Auflösung, Dateigröße, Kompression",
    material: PC + ", Taschenrechner",
    start: "Graf Ik will Gitti auf einem Banner sehen, zehn Meter breit, mitten in München. Das Foto dazu ging leider durch drei Chats und ist jetzt noch 600 Pixel breit. „Sie sieht aus wie ein Pullover“, sagt Graf Ik.",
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
          "Beim Drucken zählt, wie dicht die Pixel liegen. Das misst man in <b>ppi</b>, „pixels per inch“, also Pixel pro Zoll. Ein Zoll sind <b>2,54 cm</b>. Drucker geben <b>dpi</b> an, „dots per inch“, Druckpunkte pro Zoll.",
          "Wie viel genügt, hängt vom Abstand ab: <b>300 ppi</b> in der Hand, <b>100 ppi</b> beim Plakat an der Wand, <b>30 ppi</b> beim Banner auf der anderen Straßenseite.",
        ],
        hilfe: [
          "Zeichne in Gedanken einen Strich, der 2,54 cm lang ist. Wie viele Pixel passen darauf? Diese Zahl heißt ppi. Viele kleine Pixel sehen scharf aus, wenige große sehen pixelig aus.",
        ],
      },
      { art: "spiel", titel: "Die Bilderbestellung", min: 6, wort: "Probier aus", figur: F + "yak.svg", info: "C. M. Yak hat die Druckerei. Wie breit muss das Bild in Pixeln sein?", name: "kuh-druck",
        daten: {
          auftraege: [
            { name: "Postkarte", cm: 15, ppi: 300, text: "Die nimmt man in die Hand." },
            { name: "Aufkleber", cm: 5, ppi: 300, text: "Den hält man sich vor die Nase." },
            { name: "Plakat", cm: 60, ppi: 100, text: "Es hängt an der Wand, man steht einen Meter davor." },
            { name: "Banner", cm: 1000, ppi: 30, text: "Es hängt am Haus gegenüber." },
          ],
          ende: "Gittis Foto mit 600 Pixeln reicht also gerade für den Aufkleber. Für das Banner braucht sie rund 12 000.",
        },
      },
      { art: "aufgaben", titel: "Rechne wie eine Druckerei", min: 4,
        aufgaben: [
          ["Ein Foto ist 3000 Pixel breit und soll 300 ppi haben. Wie viele Zoll breit wird der Druck?", "10", "3000 : 300 = 10 Zoll, das sind 25,4 cm."],
          ["Gittis Foto ist 600 Pixel breit. Du druckst es 25,4 cm breit, also 10 Zoll. Wie viel ppi hat es dann?", "60", "600 : 10 = 60 ppi. Das wird unscharf."],
          ["Kann man ein Foto mit 600 Pixeln einfach auf 6000 Pixel hochrechnen?", ["ja, danach ist es scharf", "*ja, aber die fehlenden Einzelheiten sind nur geraten", "nein, das verbietet der Computer"], "Der Computer erfindet Pixel dazwischen. Was nie auf dem Foto war, kann er nicht wissen, auch nicht mit KI."],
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
      { art: "aufgaben", titel: "Gitti auf der Waage", min: 6, info: "Rechne ohne Kompression. 1 kB = 1000 Byte, 1 MB = 1000 kB.",
        aufgaben: [
          ["Ein Symbol hat 32 × 32 Pixel und 24 Bit Farbtiefe. Wie viele Byte sind das?", "3072~3 072~3.072", "32 · 32 · 24 : 8 = 3072 Byte, rund 3 kB."],
          ["Ein Bild für eine Webseite hat 800 × 600 Pixel und 24 Bit. Wie viele kB sind das?", "1440~1 440~1.440", "800 · 600 · 3 = 1 440 000 Byte = 1440 kB."],
          ["Ein Handyfoto hat 4000 × 3000 Pixel und 24 Bit. Wie viele MB sind das?", "36", "4000 · 3000 · 3 = 36 000 000 Byte = 36 MB."],
          ["Dasselbe Handyfoto ist als Datei nur 3 MB groß. Auf den wievielten Teil ist es geschrumpft?", "12~1/12~zwölften~zwölfte~ein zwölftel~zwölftel", "36 : 3 = 12. Nur noch ein Zwölftel ist übrig. Wohin der Rest verschwindet, erfährst du jetzt."],
        ],
        hilfe: [
          "24 Bit sind 3 Byte. Du kannst also einfach Breite · Höhe · 3 rechnen.",
          "Von Byte zu kB teilst du durch 1000, von kB zu MB noch einmal durch 1000.",
        ],
      },
      { art: "lies", titel: "Kuhmpression", min: 3, figur: " ",
        text: [
          karten("weiss", [
            [B + "kopf-gans.svg", "Verlustfrei", "P. N. Gans fasst Gleiches zusammen: „50-mal Weiß“. Beim Öffnen ist jedes Pixel wieder da. So arbeiten <b>PNG</b> und <b>GIF</b>."],
            [B + "kopf-gams.svg", "Verlustbehaftet", "J. P. Gams springt über Kleinigkeiten hinweg, die das Auge kaum bemerkt. Das spart viel mehr, ist aber für immer weg. So arbeitet <b>JPG</b>."],
          ]),
          "Jedes Mal, wenn du ein JPG änderst und neu speicherst, geht wieder etwas verloren. Genau das ist Gittis Foto in den drei Chats passiert.",
          "Auf dem Handy heißen Fotos auch <b>HEIC</b> oder <b>WebP</b>. Beide machen es ähnlich wie JPG, nur sparsamer.",
        ],
        hilfe: [
          "Verlustfrei ist wie Vakuumieren: Beim Auspacken ist alles wieder da. Verlustbehaftet ist wie eine Zusammenfassung: viel kürzer, aber manche Einzelheiten fehlen für immer.",
        ],
      },
      { art: "spiel", titel: "Ein Muster für Gitti", min: 7, wort: "Zeichne", figur: " ", info: "Bunt, aber billig: Schaffst du alle drei Ziele?", name: "kuh-streifen", daten: { farben: 3, bemalt: 96, hoechstens: 64 } },
      { art: "werkzeug", titel: "Wie weit geht es mit JPG?", min: 4, info: "Zieh die Qualität langsam nach unten. Ab wann stört es dich? Vergleiche Foto und Schrift.", name: "kompression",
        hilfe: [
          "Schau beim Foto auf das Fell und bei der Schrift auf den Rand der Buchstaben.",
          "Vergleiche die Zeilen PNG und JPG einmal für das Foto und einmal für die Schrift. Bei welchem Bild lohnt sich JPG?",
        ],
      },
      { art: "spiel", titel: "Wer übernimmt den Auftrag?", min: 5, wort: "Entscheide", figur: " ", name: "kuh-gatter",
        daten: {
          frage: "Wer ist dafür am besten geeignet?",
          falsch: "Das ginge zur Not, aber jemand anderes kann es besser.",
          gatter: [["gams", "JPG"], ["gans", "PNG"], ["fink", "GIF"], ["geier", "SVG"], ["fuchs-tif", "TIF"]],
          dinge: [
            ["200 Urlaubsfotos sollen schnell auf einer Webseite laden.", 0, "JPG macht Fotos klein, und den Verlust sieht kaum jemand."],
            ["Ein Logo für Visitenkarte, Trikot und Lastwagen", 3, "SVG ist eine Vektorgrafik und bleibt bei jeder Größe scharf."],
            ["Karola winkt, drei Bilder in Endlosschleife.", 2, "GIF kann kurze Bewegungen zeigen, aber nur 256 Farben."],
            ["Ein freigestellter Aufkleber: Der Hintergrund soll durchsichtig sein.", 1, "PNG kennt durchsichtige Pixel, JPG füllt sie mit Weiß."],
            ["Ein Bildschirmfoto mit viel Text", 1, "PNG fasst gleiche Flächen zusammen und lässt Buchstaben scharf."],
            ["Die Druckerei will das Foto ohne jeden Verlust. Die Größe ist egal.", 4, "TIF schleppt jedes Pixel mit, oft sogar alle Ebenen."],
            ["Ein Symbol, das ein Programmierer als Code ändern möchte", 3, "SVG ist lesbarer Text: Formen, Zahlen, Farben."],
          ],
          ende: "T. I. Fuchs bräuchte jetzt trotzdem jemanden, der ihm beim Tragen hilft.",
        },
        hilfe: ["Foto fürs Netz: JPG. Durchsichtig oder Schrift: PNG. Bewegung: GIF. Formen: SVG. Druckerei: TIF."],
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

  // ---------- 3: Licht an, Farbe drauf ----------
  {
    titel: "Licht an, Farbe drauf", bild: "bilder/informatik/i281-3.svg", figur: F + "farbiola.svg", info: "RGB, CMYK und die Pixelwerkstatt",
    material: PC,
    start: "R. G. Bär hat drei Scheinwerfer: einen roten, einen grünen und einen blauen. Einen gelben hat er nicht. „Brauch ich nicht“, brummt er und schaltet zwei davon ein. Farbiola leuchtet gelb wie eine Zitrone.",
    schritte: [
      { art: "spiel", titel: "Misch Farbiolas Farbe", min: 8, wort: "Probier aus", figur: " ", info: "Vier Farben mit Licht, drei mit Druckfarbe", name: "kuh-licht",
        daten: {
          rgb: [["Gelb", "#ffff00"], ["Orange", "#ff8c00"], ["Violett", "#8c00ff"], ["Rosa", "#ffb4c8"]],
          cmyk: [["Grün", "#00b34a"], ["Rot", "#e6141e"], ["Himmelblau", "#a6dcf5"]],
          ende: "Licht macht heller, Druckfarbe macht dunkler.",
        },
      },
      { art: "lies", titel: "Licht oder Druckfarbe?", min: 3, figur: " ",
        text: [
          karten("weiss", [
            [B + "kopf-rgbaer.svg", "RGB: Rot, Grün, Blau", "Bildschirme mischen <b>Licht</b>. Je mehr du dazugibst, desto heller wird es, alle drei zusammen ergeben Weiß. Das heißt <b>additiv</b>. Werte: 0 bis 255."],
            [B + "kopf-yak.svg", "CMYK: Cyan, Magenta, Yellow, Key", "Drucker mischen <b>Farbe auf Papier</b>. Je mehr du dazugibst, desto dunkler wird es. Das heißt <b>subtraktiv</b>. „Key“ ist Schwarz. Werte: 0 % bis 100 %."],
          ]),
          "Auf deinem Bildschirm gibt es kein Gelb, nur winzige Lämpchen in Rot, Grün und Blau. Mit einer starken Lupe kannst du sie sehen.",
        ],
        hilfe: [
          "Bildschirm = Licht: Alles an ergibt Weiß, alles aus ergibt Schwarz. Papier = Farbe: Keine Farbe ergibt Weiß, viel Farbe wird dunkel.",
        ],
      },
      { art: "spiel", titel: "Bär oder Yak?", min: 3, wort: "Entscheide", figur: " ", name: "kuh-gatter",
        daten: {
          frage: "Wer ist zuständig?",
          falsch: "Leuchtet es, oder liegt Farbe auf Papier?",
          gatter: [["rgbaer", "RGB"], ["yak", "CMYK"]],
          dinge: [
            ["Der Beamer im Klassenzimmer", 0, "Er wirft Licht an die Wand."],
            ["Die gedruckte Abschlusszeitung", 1, "Hier liegt Farbe auf Papier."],
            ["Alle Werte auf 0 ergeben Schwarz.", 0, "Alle Lampen sind aus."],
            ["Alle Werte auf 0 ergeben Weiß.", 1, "Das Papier bleibt frei."],
            ["Ein Foto für euren Klassenchat", 0, "Es wird auf Bildschirmen angesehen."],
            ["Ein Plakat aus der Druckerei", 1, "Druckereien arbeiten mit vier Farben, manchmal noch mit Sonderfarben."],
          ],
        },
      },
      { art: "tabelle", titel: "Lies die Farbwerte", min: 3, info: "Trag die Farbe ein. Eine ist schon gelöst.", kopf: ["Rot", "Grün", "Blau", "Farbe"],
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
      { art: "pixel", titel: "Pop-Art für Farbiola", min: 13, kuhnst: "tasse", info: "Heute wird nur ausprobiert. Kaputt machen kannst du nichts. Dein Bild kommt viermal auf Farbiolas Fell, jedes Mal in anderen Farben.", bild: "bilder/werkstatt/kaffee.jpg", alt: "Rote Kaffeetasse auf einem Holztisch", start: "kaffee", dateiname: "kaffee", mal: {"vorn": "#ffffff", "gr": 24, "haerte": 30},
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
      { art: "lies", titel: "Warum der Druck anders aussieht", min: 2, figur: F + "yak.svg",
        text: [
          "„Neongrün? Gibt’s bei mir nicht“, sagt C. M. Yak. Druckfarben leuchten nicht, deshalb wirken gedruckte Farben oft matter als am Bildschirm.",
          "<b>Farbmanagement</b> sorgt dafür, dass Farben auf jedem Gerät möglichst ähnlich aussehen. Dazu gehört zu jedem Bild ein <b>Farbprofil</b>. Für das Internet nimmt man meistens „sRGB“.",
          "Wer etwas drucken lässt, macht deshalb vorher einen <b>Probedruck</b>.",
        ],
        hilfe: [
          "Farbprofile sind wie Übersetzer zwischen den Geräten.",
        ],
      },
      { art: "memo", titel: "Was bedeutet was?", min: 4, paare: [["Filter", "verändert alle Pixel nach einer Regel"], ["Auswahl", "nur dieser Teil wird bearbeitet"], ["Ebene", "durchsichtige Folie über dem Bild"], ["Deckkraft", "wie durchsichtig etwas ist"], ["Farbprofil", "Übersetzer zwischen Geräten"], ["additiv", "Licht mischen"]] },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Rot 255, Grün 255, Blau 0: Welche Farbe siehst du?", ["Orange", "*Gelb", "Braun"], "Rotes und grünes Licht ergeben zusammen Gelb."],
          ["Cyan 0 %, Magenta 100 %, Gelb 100 %, Schwarz 0 %: Welche Farbe druckt C. M. Yak?", ["*Rot", "Grün", "Orange"], "Magenta und Gelb übereinander ergeben Rot."],
          ["Warum gibt es beim Drucken zusätzlich Schwarz, obwohl C, M und Y zusammen auch dunkel werden?", ["Schwarz leuchtet besser", "*Aus C, M und Y wird nur ein matschiges Dunkelbraun, und es kostet dreimal Farbe", "Weil es vier Druckköpfe gibt"], "Text in echtem Schwarz ist schärfer, und das Papier wird nicht so nass."],
          ["Du malst Dampf auf ein Foto. Warum legst du dafür eine neue Ebene an?", ["*Das Foto darunter bleibt unverändert", "Die Datei wird dadurch kleiner", "Nur so sind Farben möglich"], "Gefällt dir der Dampf nicht mehr, löschst du einfach die Ebene."],
        ],
        hilfe: [
          "Schau noch einmal auf die Seite „Licht oder Druckfarbe?“: Bildschirme leuchten, Druckfarbe nicht.",
        ],
      },
      { art: "aufgaben", titel: "Hexcode", zusatz: "Für Schnelle", info: "Im Internet schreibt man Farben so: #FFB81C. Immer zwei Zeichen für Rot, Grün und Blau. Gezählt wird 0 bis 9, dann A bis F. FF ist 255.",
        aufgaben: [
          ["Welche Farbe ist #FF0000?", ["*Rot", "Grün", "Blau"], "FF für Rot, 00 für Grün und Blau."],
          ["Und #FFFFFF?", ["Schwarz", "*Weiß", "Grau"], "Alle drei Lampen leuchten mit voller Kraft."],
          ["A bedeutet 10, F bedeutet 15. Die erste Stelle zählt mal 16. Welche Zahl ist A0?", "160", "10 · 16 + 0 = 160."],
          ["Und welche Zahl ist 1C?", "28", "1 · 16 + 12 = 28. Das Gelb #FFB81C hat also 28 von 255 Teilen Blau."],
        ],
      },
      { art: "spiel", titel: "Farben für Profis", zusatz: "Für Schnelle", wort: "Probier aus", figur: " ", name: "kuh-licht", daten: { rgb: [["Olivgrün", "#6b7a1e"], ["Petrol", "#0b6e6e"], ["Lachsrosa", "#fa8072"]], cmyk: [["Flieder", "#c8a2e0"], ["Schokobraun", "#5a3217"]], ende: "R. G. Bär zieht kurz die Sonnenbrille ab. Das macht er sonst nie." } },
    ],
  },

  // ---------- 4: Bitte stillhalten! ----------
  {
    titel: "Bitte stillhalten!", bild: "bilder/informatik/i281-4.svg", figur: F + "fotini.svg", info: "Fotos retten, Ebenen, Masken",
    material: PC,
    start: "Fotini wollte nur ein Bild von der Hofkatze. Nach 42 Versuchen hat sie eines, auf dem die Katze in die Kamera schaut. Leider ist es zu dunkel, zu blau, und links unten ist ein Finger drauf. Fotini hat gar keine Finger. Niemand spricht darüber.",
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
          "Löschen? Niemals. Die Katze hält so schnell nicht wieder still. Diese fünf Schritte helfen bei fast jedem Foto.",
        ],
        auftraege: [
          {"k": "Zuschneiden", "t": "Nimm <b>Zuschneiden</b> und ziehe einen Rahmen, in dem der Finger nicht mehr vorkommt. Drücke dann <b>Enter</b>.", "p": [{"tat": "zuschneiden"}], "tipp": ["Du kannst den Rahmen an den Quadraten noch verändern.", "Lass die Augen nicht genau in der Mitte, sondern auf einer der dünnen Linien liegen. Das wirkt spannender."], "zeig": ["zuschneiden"]},
          {"k": "Aufhellen", "t": "Öffne <b>Farben</b>, dann <b>Tonwerte</b>. Schiebe <b>Weiß</b> nach links bis zum Ende der Säulen und <b>Mitte</b> etwas nach rechts.", "p": [{"hell": [88, 200]}], "tipp": ["Die Säulen zeigen, wie viele Pixel dunkel und wie viele hell sind. Rechts ist alles leer: Helle Pixel fehlen.", "Versuche Weiß bei etwa 150 und Mitte bei etwa 120 %."], "zeig": ["m-farben"]},
          {"k": "Farbstich entfernen", "t": "Öffne <b>Farben</b>, dann <b>Farbtemperatur</b>. Schiebe den Regler zu Warm, bis das helle Fell nicht mehr blau wirkt.", "p": [{"tat": "farben:waerme"}], "zeig": ["m-farben"]},
          {"k": "Schärfen", "t": "Öffne <b>Filter</b>, dann <b>Schärfen</b>. Übertreibe nicht: Zu viel erzeugt helle Ränder.", "p": [{"tat": "filter:scharf"}], "tipp": ["Zoome auf ein Auge, dann siehst du die Wirkung am besten."], "zeig": ["m-filter"]},
          {"k": "Exportieren", "t": "Wähle <b>Datei</b>, <b>Exportieren</b>, <b>JPG</b>. Vergleiche die Dateigröße mit PNG und speichere das Foto.", "p": [{"tat": "exportieren:jpg"}], "zeig": ["m-datei"]},
        ],
      },
      { art: "spiel", titel: "Ebenen stapeln", min: 6, wort: "Ordne", figur: " ", info: "Was oben in der Liste steht, liegt ganz vorne.", name: "kuh-ebenen",
        daten: {
          runden: [
            { text: "Karola ist weg! Bring die Ebenen mit den Pfeilen in die richtige Reihenfolge.", start: ["Kuh", "Zaun", "Himmel", "Wiese", "Berge"],
              ebenen: [{ n: "Himmel", b: "eb-himmel" }, { n: "Berge", b: "eb-berge" }, { n: "Wiese", b: "eb-wiese" }, { n: "Kuh", b: "eb-kuh" }, { n: "Zaun", b: "eb-zaun" }],
              tipp: "Von hinten nach vorne: Himmel, Berge, Wiese, Kuh, Zaun. Der Himmel gehört also ganz nach unten in die Liste.",
              gut: "Was weit weg ist, liegt unten. Was nah ist, liegt oben." },
            { text: "Nachts auf der Alm. Der Nebel ist zu dicht: Stell auch seine Deckkraft ein.", start: ["Nebel", "Mond", "Nacht", "Kuh", "Hügel"],
              ebenen: [{ n: "Nacht", b: "eb-nacht" }, { n: "Mond", b: "eb-mond" }, { n: "Hügel", b: "eb-huegel" }, { n: "Kuh", b: "eb-nachtkuh" }, { n: "Nebel", b: "eb-nebel", regler: true }],
              deck: { Nebel: [0.3, 0.65] },
              tipp: "Der Nebel liegt ganz oben. Seine Deckkraft ist ungefähr 50 %. Der Mond steht hinter dem Hügel.",
              gut: "Bei 100 % verdeckt eine Ebene alles, bei 0 % ist sie unsichtbar." },
            { text: "Stiftanie steht im Stall, aber die Wand ist zu. Gib der Wand die richtige Maske. Weiß zeigt, Schwarz versteckt.", start: ["Wand", "Blumen", "Innen", "Kuh"],
              ebenen: [{ n: "Innen", b: "eb-innen" }, { n: "Kuh", b: "eb-stallkuh" }, { n: "Wand", b: "eb-wand", masken: ["eb-m-weiss", "eb-m-schwarz", "eb-m-verkehrt", "eb-m-fenster"] }, { n: "Blumen", b: "eb-blumenkasten" }],
              maske: { Wand: 3 },
              tipp: "Die Wand soll überall zu sehen sein, nur nicht im Fenster. Gesucht ist also die weiße Maske mit dem schwarzen Viereck.",
              gut: "Das Glas ist nicht gelöscht, sondern nur versteckt. Genau dafür sind Masken da." },
          ],
        },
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
      { art: "pixel", titel: "Farbe nur in den Augen", min: 11, kuhnst: "auge", info: "Dieser Effekt heißt Color Key. Du kennst ihn vielleicht von Postern.", bild: "bilder/informatik/i281-katzenauge.jpg", alt: "Schwarzweißes Katzenfoto mit farbigen Augen", start: "katzeFertig", ziel: "katzenaugeZiel", dateiname: "katzenauge", mal: {"vorn": "#000000", "gr": 26, "haerte": 70, "deck": 100},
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
      { art: "aufgaben", titel: "Teste dich", min: 5,
        aufgaben: [
          ["Du malst mit Schwarz auf eine Ebenenmaske. Was passiert?", ["Die Ebene wird schwarz", "*Die Ebene wird an dieser Stelle unsichtbar", "Das Bild wird gelöscht"], "Schwarz versteckt, Weiß zeigt."],
          ["Warum ist eine Maske besser als der Radierer?", ["*Versteckte Stellen lassen sich zurückholen", "Sie macht die Datei kleiner", "Sie funktioniert ohne Ebenen"], "Mit Weiß malst du alles wieder sichtbar. Profis nennen das „zerstörungsfrei arbeiten“."],
          ["In den Tonwerten ist rechts alles leer. Was bedeutet das?", ["Dem Bild fehlen dunkle Pixel", "*Dem Bild fehlen helle Pixel", "Das Bild ist scharf"], "Rechts stehen die hellen Pixel."],
          ["Du hast ein Bild mit vier Ebenen und willst morgen weiterarbeiten. Wie speicherst du?", ["als JPG, das ist klein", "*in der Projektdatei, zum Beispiel ORA, PSD oder XCF", "als Bildschirmfoto"], "JPG kennt keine Ebenen. Danach ist alles zu einem einzigen Bild verschmolzen."],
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

  // ---------- 5: Milchstraße in der Tasse ----------
  {
    titel: "Milchstraße in der Tasse", bild: "bilder/informatik/i281-5.svg", figur: F + "mona.svg", info: "Ausschnitt, Retusche, Montage, Recht",
    material: PC,
    start: "Mona Tage wünscht sich die Milchstraße aufs Fell. „Die echte“, sagt sie und lächelt so, dass niemand weiß, ob das ein Witz war. Dafür muss man nicht ins All fliegen. Zwei Fotos und eine Maske genügen.",
    schritte: [
      { art: "spiel", titel: "Ein Foto, vier Schlagzeilen", min: 5, wort: "Probier aus", figur: " ", info: "Nichts wird gefälscht. Du lässt nur etwas weg.", name: "kuh-ausschnitt",
        daten: { bild: "kurier", b: 1080, h: 430, ende: "Vier Geschichten, ein Foto. Frag bei Bildern deshalb immer: Was ist außerhalb?",
          zeilen: [
            { t: "Tausende feiern auf dem Platz!", x: 168, y: 288, b: 300, tol: 32, toly: 60, tipp: "Du brauchst das Gedränge ganz links. Die leeren Stühle dürfen nicht zu sehen sein.", falsch: "Das sieht nicht nach Tausenden aus. Man darf nur Gedränge sehen.", danach: "Es sind acht Kühe. Wer nur das Gedränge zeigt, macht daraus eine Menschenmenge." },
            { t: "Niemand will die Kuhnst sehen: Galerist ganz allein", x: 452, y: 268, b: 206, h: 262, tol: 22, toly: 40, tipp: "Graf Ik und die leeren Stühle gehören ins Bild, sonst nichts.", falsch: "Man sieht noch andere Gäste. Graf Ik soll einsam wirken.", danach: "Zwei Meter daneben drängen sich die Gäste. Das Foto stimmt, die Geschichte nicht." },
            { t: "Wütender Stier geht auf kleine Schwalbe los!", x: 660, y: 290, b: 206, h: 206, tol: 20, toly: 34, tipp: "V. Ektor und Bea Zier, aber ohne die Tafel. Denn die verrät, was er wirklich tut.", falsch: "Auf der Tafel sieht man, dass er nur zeichnet. Lass sie weg.", danach: "In Wirklichkeit zeigt V. Ektor auf die Tafel. Er malt gerade Beas Flugbahn." },
            { t: "Hier findest du Ruhe: Urlaub auf dem Marktplatz", x: 970, y: 370, b: 140, h: 92, tol: 14, toly: 16, tipp: "Nur Orna Ment auf dem Boden. Die Lautsprecher links und rechts müssen ganz verschwinden.", falsch: "Mit diesen Lautsprechern glaubt dir das niemand.", danach: "Orna Ment trägt übrigens Ohrstöpsel." },
          ],
        },
      },
      { art: "finde", titel: "Finde die Spuren", min: 3, info: "Dieses Bild wurde absichtlich schlecht gefälscht. Welche Beobachtungen beweisen das?", bild: "bilder/werkstatt/montage-spuren.jpg", alt: "Tasse auf einem Tisch, zwei gleiche Löffel und eine kleine Rakete",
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
          "Beides ist viel älter als der Computer. Um 1940 verschwand ein Mann von einem berühmten Foto, weil er bei Stalin in Ungnade gefallen war. Damals brauchte man dafür Schere, Farbe und Stunden. Heute dauert es Sekunden.",
        ],
        hilfe: [
          "Retusche: Du besserst eine kleine Stelle aus, so wie man ein Loch in der Wand zuspachtelt. Montage: Du klebst Teile aus verschiedenen Bildern zusammen, wie bei einer Collage.",
        ],
      },
      { art: "pixel", titel: "Der Aufkleber muss weg", min: 8, bild: "bilder/werkstatt/kaffee-aufkleber.jpg", alt: "Kaffeetasse, rechts unten klebt ein Aufkleber auf dem Holz", start: "bilder/werkstatt/kaffee-aufkleber.jpg", dateiname: "retusche", werkzeug: "klonen", mal: {"gr": 34, "haerte": 60, "deck": 100},
        auftraege: [
          {"k": "Quelle setzen", "t": "Nimm <b>Klonen</b>. Klicke oben auf <b>Quelle setzen</b> und dann auf sauberes Holz neben dem Aufkleber.", "p": [{"tat": "quelle"}], "tipp": ["Auch mit gedrückter Strg-Taste und einem Klick setzt du die Quelle.", "Wähle eine Stelle, an der die Maserung ähnlich verläuft und das Holz gleich hell ist."], "zeig": ["klonen", "quelle"]},
          {"k": "Aufkleber übermalen", "t": "Male über den Aufkleber. Das rosa Kreuz zeigt dir, woher die Pixel gerade kommen.", "p": [{"sauber": [508, 263, 74, 76]}], "tipp": ["Das Kreuz darf nicht auf den Aufkleber, auf die Untertasse oder aus dem Bild wandern. Setze die Quelle sonst neu.", "Male in kurzen Strichen und lass dazwischen die Maustaste los."], "zeig": ["quelle"]},
          {"k": "Spuren verwischen", "t": "Wiederholt sich ein Muster? Setze die Quelle an eine andere Stelle und tupfe mit niedriger Härte noch einmal darüber.", "zeig": ["quelle", "haerte"]},
          {"k": "Vorher und nachher", "t": "Drücke mehrmals <b>Strg+Z</b> und danach <b>Strg+Y</b>. So siehst du den Unterschied.", "p": [{"tat": "rueckgaengig"}, {"tat": "wiederholen"}], "zeig": ["rueck", "vor"]},
        ],
      },
      { art: "pixel", titel: "Die Milchstraße in der Tasse", min: 11, kuhnst: "weltall", info: "Das Weltraumbild stammt vom Hubble-Teleskop. Fast jeder Fleck darauf ist eine ganze Galaxie.", bild: "bilder/informatik/i281-tasse.jpg", alt: "Kaffeetasse, in der statt Kaffee ein Sternenhimmel zu sehen ist", start: "montage", ziel: "tasseZiel", dateiname: "weltalltasse", reiter: "ebenen", mal: {"vorn": "#000000", "gr": 20, "haerte": 40, "deck": 100, "modusA": "neu", "weich": 0},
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
          "<b>Nicht täuschen, nicht bloßstellen:</b> Schreibe dazu, wenn ein Bild eine Montage ist oder von einer KI stammt. Bilder, die jemanden lächerlich machen oder ihm schaden, können strafbar sein.",
        ],
        hilfe: [
          "Drei Fragen vor jedem Hochladen: Sind Menschen zu sehen, und haben sie Ja gesagt? Gehört das Bild mir, oder darf ich es benutzen? Könnte es jemanden täuschen oder verletzen?",
        ],
      },
      { art: "spiel", titel: "Das Kuhnstgericht", min: 7, wort: "Entscheide", figur: " ", info: "Erst das Urteil, dann die Begründung", name: "kuh-gericht",
        daten: {
          figur: "geier",
          faelle: [
            { t: "Fotini hellt ihr eigenes Foto vom Sonnenaufgang auf und stellt es online.", urteil: 0, gruende: ["Landschaften gehören niemandem, also darf man jedes Foto davon nehmen", "*Es ist ihr eigenes Foto, und niemand ist darauf zu sehen", "Bearbeitete Fotos sind immer erlaubt"], mehr: "Eigenes Foto, keine Person, keine Täuschung." },
            { t: "Ein Schüler montiert den Kopf eines Mitschülers auf einen Affen und schickst das Bild in die Gruppe. „War doch nur Spaß!“", urteil: 1, gruende: ["Affenbilder sind geschützt", "*Es verletzt das Recht am eigenen Bild und macht jemanden lächerlich", "Gruppenchats sind privat, deshalb ist es egal"], mehr: "Solche Bilder können sogar strafbar sein, auch im Gruppenchat." },
            { t: "P. Ixel nimmt ein Foto aus dem Internet, ändert die Farben und zeigt es auf ihrer Webseite. „Jetzt ist es ja meins.“", urteil: 1, gruende: ["*Auch verändert bleibt es das Werk der Fotografin", "Sie hat zu wenig verändert, ab 50 % wäre es erlaubt", "Farben darf man nicht ändern"], mehr: "Eine Prozentgrenze gibt es nicht. Ohne Erlaubnis oder passende Lizenz geht nichts." },
            { t: "V. Ektor bastelt eine Montage aus zwei Bildern mit der Lizenz CC BY und nennt beide Urheber samt Lizenz.", urteil: 0, gruende: ["Alles im Internet ist frei", "*CC BY erlaubt das Bearbeiten, wenn die Namen dabeistehen", "Weil es nur für die Schule ist"], mehr: "Genau so ist CC BY gemeint. Die Änderung sollte auch dabeistehen." },
            { t: "Auf dem Klassenfoto sind 24 Leute. 23 haben Ja gesagt, es kommt auf den Hoodie.", urteil: 1, gruende: ["Ab zwanzig Personen zählt die Mehrheit", "Auf Kleidung sind Fotos verboten", "*Auch die eine Person muss einverstanden sein"], mehr: "Bei Minderjährigen müssen außerdem die Eltern zustimmen." },
            { t: "Graf Ik zeigt ein Bild, das eine KI erzeugt hat. Darunter steht: „Foto vom Almabtrieb 2026“.", urteil: 1, gruende: ["KI-Bilder darf man nie zeigen", "*Er täuscht: Es ist kein Foto, und das muss er dazuschreiben", "Der Almabtrieb ist geschützt"], mehr: "Erlaubt wäre: „Dieses Bild hat eine KI erzeugt.“" },
          ],
          ende: "S. V. Geier klappt das Gesetzbuch zu. Er hatte es von oben schon gelesen.",
        },
        hilfe: ["Drei Fragen helfen immer: Wer ist zu sehen? Wem gehört das Bild? Wird jemand getäuscht oder verletzt?"],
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
];
}

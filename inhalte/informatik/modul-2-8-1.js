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
          karten("weiss figuren", [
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
      { art: "lies", titel: "Farbtiefe und Dateigröße", min: 3, figur: F + "ixel-zeigt.svg",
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
          karten("weiss figuren", [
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
          karten("weiss figuren", [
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
      { art: "spiel", titel: "Ein Foto, vier Schlagzeilen", min: 6, wort: "Probier aus", figur: " ", info: "Nichts wird gefälscht. Du lässt nur etwas weg.", name: "kuh-ausschnitt",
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

  // ---------- 6: Kuhordinaten ----------
  {
    titel: "Kuhordinaten", bild: "bilder/informatik/i281-6.svg", figur: F + "elli.svg", info: "Formen zeichnen in der Vektorwerkstatt",
    material: PC,
    start: "„Elli, stell dich auf 150 | 150!“, ruft V. Ektor über die Wiese. Elli Pse schaut ihn an. Auf der Alm weiß niemand, wo das sein soll. Dabei ist es einfach, sobald man weiß, wo die Null wohnt.",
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
      { art: "lies", titel: "Zwei Tasten, die du ständig brauchst", min: 2, figur: F + "ektor-zeigt.svg",
        text: [
          "<ul><li><b>Strg</b> macht gleichmäßig: Kreis statt Ellipse, Quadrat statt Rechteck. Beim Drehen geht es in 15°-Schritten, beim Verschieben genau waagrecht oder senkrecht.</li><li><b>Umschalt</b> zeichnet aus der Mitte heraus. Beim Auswählen nimmst du damit weitere Objekte dazu.</li></ul>",
          "Auf dem Tablet tippst du unten links auf die Knöpfe „Strg“ und „Umschalt“. Beide Tasten wirken auch in Inkscape und vielen anderen Programmen so.",
        ],
        hilfe: [
          "Merke dir: Strg macht es ordentlich, Umschalt beginnt in der Mitte oder nimmt etwas dazu. Probiere beides gleich beim Zeichnen aus.",
        ],
      },
      { art: "vektor", titel: "Ellis erste Formen", min: 12, kuhnst: "formen", info: "Lies jeden Auftrag genau. Die Zahlenfelder stehen oben.", bild: "bilder/informatik/i281-formen.svg", alt: "Gelber Kreis mit schwarzer Kontur, blaues Quadrat und roter Stern", start: {"b": 600, "h": 400}, dateiname: "formen",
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
      { art: "spiel", titel: "Wo steht Elli?", min: 8, wort: "Probier aus", figur: " ", info: "So sieht eine Vektorgrafik von innen aus. Der Nullpunkt liegt oben links, y wächst nach unten.", name: "kuh-ordinaten",
        daten: {
          runden: [
            { art: "klick", code: 'circle cx="150" cy="100" r="30"', x: 150, y: 100, text: "Hier steht ein Kreis. <b>cx</b> und <b>cy</b> sind seine Mitte, <b>r</b> ist der Radius. Wo ist die Mitte?", zeig: '<circle cx="150" cy="100" r="30" fill="#ffb81c" fill-opacity=".8" stroke="#11181b" stroke-width="3"/>' },
            { art: "klick", code: 'rect x="250" y="50" width="100" height="150"', x: 250, y: 50, text: "Beim Rechteck ist <b>x | y</b> nicht die Mitte, sondern die <b>Ecke links oben</b>. Wo liegt sie?", zeig: '<rect x="250" y="50" width="100" height="150" fill="#1a6fb8" fill-opacity=".7" stroke="#11181b" stroke-width="3"/>' },
            { art: "code", form: "circle", a: { cx: 200, cy: 150, r: 50 }, offen: ["cx", "r"], farbe: "#ffb81c", text: "Lies ab: Wo liegt die Mitte, und wie groß ist der Radius?" },
            { art: "code", form: "rect", a: { x: 50, y: 100, width: 150, height: 100 }, offen: ["y", "width"], farbe: "#1a6fb8", text: "Ein Stall von oben. Zwei Zahlen fehlen." },
            { art: "code", form: "rect", a: { x: 250, y: 150, width: 100, height: 100 }, offen: ["x", "y", "width", "height"], farbe: "#3aa01e", text: "Jetzt ganz allein: ein Quadrat.", gut: "Ein Quadrat ist ein Rechteck mit gleicher Breite und Höhe." },
            { art: "code", form: "ellipse", a: { cx: 150, cy: 100, rx: 100, ry: 50 }, offen: ["cx", "rx", "ry"], farbe: "#c8102e", text: "Elli Pse hat <b>zwei</b> Radien: rx nach rechts und ry nach unten.", gut: "Sind rx und ry gleich, ist Elli ein Kreis. Das kommt aber selten vor." },
          ],
          ende: "Elli steht. Genau dort, wo sie soll.",
        },
      },
      { art: "vektor", titel: "Die Kuhampel", min: 11, info: "Vor der Alm kreuzt die Straße. Hier zählt genaues Ausrichten, Schätzen reicht nicht.", bild: "bilder/informatik/i281-ampel.svg", alt: "Ampel aus einem abgerundeten Rechteck und drei Kreisen", start: {"b": 400, "h": 500}, ziel: "ampel", stil: {"fuell": "#4d4d4d", "rand": null}, dateiname: "ampel",
        auftraege: [
          {"k": "Gehäuse", "t": "Zeichne ein dunkelgraues Rechteck ohne Kontur: B 180, H 420, <b>Rundung</b> 40 px.", "p": [{"typ": "rechteck", "b": 180, "h": 420, "rund": [30, 50]}], "tipp": ["Das Feld „Rundung“ steht oben rechts neben dem Winkel."], "zeig": ["rechteck", "rundung"]},
          {"k": "Rotes Licht", "t": "Zeichne einen roten Kreis mit 110 px.", "p": [{"typ": "ellipse", "b": 110, "h": 110}], "zeig": ["ellipse"]},
          {"k": "Gelb und Grün", "t": "Dupliziere den Kreis zweimal mit <b>Strg+D</b>. Färbe die Kopien gelb und grün und schiebe sie nach unten.", "p": [{"typ": "ellipse", "b": 110, "h": 110, "n": 3}], "tipp": ["Hältst du beim Schieben Strg gedrückt, bleibt der Kreis genau senkrecht darunter."], "zeig": ["doppelt"]},
          {"k": "Mitten übereinander", "t": "Wähle alle vier Teile aus. Klicke bei <b>Anordnen</b> auf <b>Mitten übereinander</b>.", "p": [{"tat": "ausrichten:x"}], "tipp": ["Ziehe mit dem Auswahlwerkzeug einen Rahmen um alles."], "zeig": ["r-anordnen", "mitteh"]},
          {"k": "Gleiche Abstände", "t": "Wähle nur die drei Kreise aus und klicke auf <b>Gleiche Abstände übereinander</b>.", "p": [{"tat": "verteilen"}], "tipp": ["Klicke den ersten Kreis an und die anderen mit gedrückter Umschalt-Taste. Die Reihenfolge der Kreise ist egal."], "zeig": ["r-anordnen", "verteilv"]},
          {"k": "Vergleiche mit dem Ziel", "t": "Gruppiere alles und richte die Gruppe am <b>Blatt</b> mittig aus. Sieht deine Ampel aus wie das Ziel?", "p": [{"bild": "ampel", "min": 0.84}], "tipp": ["Eine einzelne Gruppe wird automatisch am Blatt ausgerichtet: „Mitten übereinander“ und „Mitten nebeneinander“.", "Passt es noch nicht? Hebe die Gruppe auf und schiebe das rote Licht etwas höher, das grüne etwas tiefer. Verteile dann neu."], "zeig": ["mitteh", "mittev"]},
        ],
      },
      { art: "tabelle", titel: "Tasten, die Zeit sparen", min: 2, info: "Welche Taste hast du benutzt?", kopf: ["Befehl", "Tastenkürzel"],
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
          ["In der Vektorwerkstatt zählt das Feld X den linken Rand. Ein Kreis hat X = 100 und den Durchmesser 80. Bei welchem X-Wert liegt sein rechter Rand?", "180", "100 + 80 = 180."],
          ["Und welcher Wert steht im Code bei cx, wenn derselbe Kreis X = 100 und den Durchmesser 80 hat?", "140", "cx ist die Mitte: 100 + 40 = 140."],
          ["Ein Kreis verdeckt ein Quadrat. Du willst das Quadrat sehen. Was tust du?", ["*Kreis absenken", "Kreis duplizieren", "Quadrat gruppieren"], "„Absenken“ schiebt ein Objekt nach hinten."],
        ],
        hilfe: [
          "Zeichne dir den Kreis als Skizze auf. X ist der linke Rand, cx die Mitte.",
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

  // ---------- 7: Kuhriose Muster ----------
  {
    titel: "Kuhriose Muster", bild: "bilder/informatik/i281-7.svg", figur: F + "orna.svg", info: "Drehen, spiegeln, wiederholen",
    material: PC,
    start: "Orna Ment möchte Fliesen. Nicht im Stall, auf dem Fell. Eine einzelne Fliese sieht harmlos aus. Legst du sechzehn davon aneinander, entstehen plötzlich Kreise, die vorher gar nicht da waren.",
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
      { art: "vektor", titel: "Eine Blüte für den Kranz", min: 9, info: "Beim Almabtrieb tragen die Kühe Blumen auf dem Kopf.", bild: "bilder/informatik/i281-bluete.svg", alt: "Rosa Blüte mit acht Blättern und gelber Mitte", start: {"b": 500, "h": 500}, ziel: "bluete", stil: {"fuell": "#e868a2", "rand": "#11181b", "dicke": 4}, dateiname: "bluete",
        auftraege: [
          {"k": "Ein Blütenblatt", "t": "Zeichne eine rosa Ellipse: B 80, H 180, Kontur 4 px.", "p": [{"typ": "ellipse", "b": 80, "h": 180}], "zeig": ["ellipse", "b", "h"]},
          {"k": "An die richtige Stelle", "t": "Gib X = 210 und Y = 70 ein. Die untere Spitze liegt jetzt genau in der Mitte des Blatts.", "p": [{"typ": "ellipse", "b": 80, "h": 180, "mx": 250, "my": 160}], "tipp": ["Das Blatt ist 500 px breit und hoch. Die Mitte liegt bei 250 | 250."], "zeig": ["x", "y"]},
          {"k": "Im Kreis anordnen", "t": "Klicke bei <b>Anordnen</b> auf <b>Im Kreis anordnen</b>. Anzahl 8, Drehpunkt: Mitte des Blatts.", "p": [{"tat": "kranz"}, {"typ": "ellipse", "b": 80, "h": 180, "n": 8}], "tipp": ["360° geteilt durch 8 sind 45°. Um so viel wird jede Kopie weitergedreht."], "zeig": ["r-anordnen", "kranz"]},
          {"k": "Blütenmitte", "t": "Setze einen gelben Kreis mit 100 px genau in die Mitte.", "p": [{"typ": "ellipse", "b": 100, "h": 100, "mx": 250, "my": 250}], "tipp": ["X ist der linke Rand, nicht die Mitte.", "250 minus 50 ergibt 200. Also X = 200 und Y = 200."], "zeig": ["ellipse", "x"]},
          {"k": "Verändere sie", "t": "Mach aus der Blüte deine eigene: andere Farben, mehr Blätter, durchsichtige Blätter. Mit <b>Strg+Z</b> kommst du immer zurück.", "tipp": ["Halb durchsichtige Blätter (Deckkraft 60 %) ergeben an den Überschneidungen neue Farben."], "zeig": ["deck"]},
        ],
      },
      { art: "spiel", titel: "Die andere Hälfte", min: 8, wort: "Ergänze", figur: " ", info: "Ein Viertel genügt. Der Rest ergibt sich.", name: "kuh-spiegel",
        daten: {
          runden: [
            { art: "links", muster: ["...a....", "..ab....", ".aab....", "aaba....", ".aba....", "..aa....", ".a.a....", "a..a...."], text: "<b>Achsensymmetrie.</b> Die rote Linie ist der Spiegel. Was links ist, gibt es rechts noch einmal, nur andersherum.", gut: "In der Vektorwerkstatt macht das die Taste H: horizontal spiegeln." },
            { art: "beide", muster: ["a.b.....", ".ab.....", "bba.....", "...a....", "........", "........", "........", "........"], text: "<b>Zwei Spiegel</b> auf einmal. Gegeben ist nur das Viertel links oben.", gut: "Ein Viertel gezeichnet, drei Viertel geschenkt. So entstehen Fliesen." },
            { art: "drehen", muster: ["aaa.....", "..a.....", ".bab....", "..bb....", "........", "........", "........", "........"], text: "<b>Drehen statt spiegeln.</b> Jedes Viertel ist das vorige, um 90° nach rechts gedreht. Die Linien zeigen nur, wo die Viertel liegen.", gut: "Gedreht ergibt ein Windrad, gespiegelt ein Schmetterling. Der Unterschied ist groß." },
          ],
        },
      },
      { art: "vektor", titel: "Eine Fliese", min: 10, bild: "bilder/informatik/i281-fliese.svg", alt: "Quadratische Fliese in Blau und Gelb", start: {"b": 400, "h": 400}, ziel: "fliese", stil: {"fuell": "#123a7a", "rand": null}, dateiname: "fliese",
        auftraege: [
          {"k": "Hintergrund", "t": "Zeichne ein dunkelblaues Quadrat ohne Kontur mit 400 px, das das ganze Blatt füllt: X = 0, Y = 0.", "p": [{"typ": "rechteck", "b": 400, "h": 400, "mx": 200, "my": 200}], "zeig": ["rechteck", "x"]},
          {"k": "Viertelkreis", "t": "Zeichne einen gelben Kreis mit 280 px. Stelle oben <b>Anfang</b> auf 0 und <b>Ende</b> auf 90.", "p": [{"typ": "ellipse", "b": 280, "h": 280, "bogenwinkel": 90}], "tipp": ["0° zeigt nach rechts, 90° nach unten.", "Zeichne zuerst den ganzen Kreis mit B und H 280. Danach stellst du Anfang und Ende ein."], "zeig": ["ellipse", "ende"]},
          {"k": "In die Ecke", "t": "Setze den Viertelkreis mit X = 0 und Y = 0 in die linke obere Ecke.", "p": [{"typ": "ellipse", "bogenwinkel": 90, "mx": 70, "my": 70}], "zeig": ["x", "y"]},
          {"k": "Kopieren und spiegeln", "t": "Dupliziere ihn, spiegle ihn mit <b>H</b> und schiebe ihn in die rechte Ecke. Wähle beide aus, dupliziere sie, spiegle mit <b>V</b> und schiebe sie nach unten.", "p": [{"typ": "ellipse", "bogenwinkel": 90, "n": 4}, {"tat": "spiegeln"}], "tipp": ["Drücke zuerst Strg+D, dann H. Danach ziehst du die Kopie nach rechts, bis sie einrastet.", "Beide auswählen: den ersten anklicken, den zweiten mit gedrückter Umschalt-Taste."], "zeig": ["doppelt", "spiegelh", "spiegelv"]},
          {"k": "Punkt in der Mitte", "t": "Setze einen hellblauen Kreis mit 120 px in die Mitte. Fertig ist die Fliese.", "p": [{"bild": "fliese", "min": 0.92}], "tipp": ["X und Y sind beide 140, denn 200 minus 60 ist 140."], "zeig": ["ellipse", "x"]},
        ],
      },
      { art: "vektor", titel: "Aus Fliesen wird ein Fell", min: 7, kuhnst: "boden", bild: "bilder/informatik/i281-boden.svg", alt: "Muster aus sechzehn Fliesen", start: "flieseStart", ziel: "boden", dateiname: "boden",
        text: [
          "Hier liegt schon eine kleine Fliese bereit.",
        ],
        auftraege: [
          {"k": "Gruppieren", "t": "Wähle die ganze Fliese aus und gruppiere sie mit <b>Strg+G</b>.", "p": [{"typ": "gruppe"}], "zeig": ["r-anordnen", "gruppe"]},
          {"k": "Eine Reihe", "t": "Dupliziere die Gruppe und schiebe sie rechts daneben, bis sie einrastet. Baue eine Reihe aus vier Fliesen.", "p": [{"typ": "gruppe", "n": 4}], "tipp": ["Eine rosa Linie zeigt dir, wann die Kanten genau aneinanderliegen."], "zeig": ["doppelt"]},
          {"k": "Der ganze Boden", "t": "Wähle die Reihe aus, dupliziere sie und schiebe sie nach unten. Fülle das ganze Blatt.", "p": [{"bild": "boden", "min": 0.94}], "tipp": ["Du kannst zwei Reihen auf einmal kopieren, dann bist du schneller fertig."]},
        ],
      },
      { art: "ordnen", titel: "Drehen, spiegeln oder verschieben?", min: 2, info: "Wie entsteht das Muster am einfachsten?", gruppen: ["Drehen", "Spiegeln", "Verschieben"],
        dinge: [
          ["Kuhkopf von vorn", 1],
          ["Zaun mit gleichen Latten", 2],
          ["Schneeflocke mit sechs Armen", 0],
          ["Schmetterling", 1],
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
      { art: "vektor", titel: "Ein Band für die Glocke", info: "Die Kuhglocke hängt an einem bestickten Band. Das Blatt hat genau dieses lange Format.", zusatz: "Für Schnelle", start: {"b": 900, "h": 360}, dateiname: "glockenband",
        auftraege: [
          {"k": "Ein Grundmotiv", "t": "Baue aus höchstens fünf Formen ein kleines Motiv und gruppiere es.", "p": [{"typ": "gruppe"}]},
          {"k": "Wiederholen", "t": "Verteile Kopien gleichmäßig über das ganze Blatt. Benutze <b>Gleiche Abstände</b>.", "p": [{"tat": "verteilen"}], "zeig": ["r-anordnen", "verteilh"]},
          {"k": "Nahtlos machen", "t": "Am Hals treffen sich Anfang und Ende. Sorge dafür, dass man die Stelle nicht sieht."},
          {"k": "Speichern", "t": "Speichere dein Band als SVG.", "p": [{"tat": "speichern"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },

  // ---------- 8: Bea kriegt die Kurve ----------
  {
    titel: "Bea kriegt die Kurve", bild: "bilder/informatik/i281-8.svg", figur: F + "knotilde.svg", info: "Vektorpfade: Knoten und Griffe",
    material: PC,
    start: "Um 1960 suchte der Ingenieur Pierre Bézier beim Autohersteller Renault nach einem Weg, runde Karosserien mit Zahlen zu beschreiben. Die Schwalbe Bea Zier behauptet, sie sei mit ihm verwandt. Fliegen kann sie jedenfalls so.",
    schritte: [
      { art: "spiel", titel: "Beas Flugschule", min: 8, wort: "Probier aus", figur: " ", info: "Zieh die blauen Griffe, bis die Flugbahn durch alle Mücken läuft.", name: "kuh-flug",
        daten: {
          runden: [
            { k: [[80, 290], [520, 290]], soll: [[80, 60], [520, 60]], start: [[190, 250], [410, 250]], text: "Der Bogen.", tipp: "Zieh beide Griffe senkrecht nach oben, bis fast an den Rand.", gut: "Ein Griff zeigt, wohin die Linie losläuft. Seine Länge sagt, wie weit sie sich ausbeult." },
            { k: [[60, 180], [540, 180]], soll: [[220, 14], [380, 346]], start: [[200, 180], [400, 180]], text: "Die Welle.", tipp: "Der linke Griff muss nach oben, der rechte nach unten, beide ungefähr unter oder über die Stelle, an der du sie findest.", gut: "Ein Griff oben, einer unten: So kommt der Schwung hinein." },
            { k: [[120, 310], [480, 310]], soll: [[566, 30], [34, 30]], start: [[200, 200], [400, 200]], text: "Der Looping.", tipp: "Die Griffe überkreuzen sich: Zieh den linken weit nach rechts oben und den rechten weit nach links oben.", gut: "Wenn sich die Griffe überkreuzen, entsteht eine Schleife. Bea ist ein bisschen schwindlig." },
            { k: [[60, 230], [300, 180], [540, 130]], art: "r", soll: [[60, 60], [210, 60], [390, 300], [540, 300]], start: [[110, 200], [240, 180], [360, 180], [490, 160]], text: "Über den <b>runden Knoten</b> hinweg: Die zwei mittleren Griffe hängen zusammen.", tipp: "Zieh den zweiten Griff nach links oben, der dritte wandert von selbst nach rechts unten. Den ersten ziehst du nach oben, den letzten nach unten.", gut: "An einem runden Knoten liegen beide Griffe auf einer Geraden. Deshalb gibt es dort keinen Knick." },
            { k: [[60, 90], [300, 90], [540, 90]], art: "e", soll: [[60, 300], [270, 330], [330, 330], [540, 300]], start: [[120, 160], [240, 70], [360, 70], [480, 160]], text: "Am Pfahl abstoßen! An einer <b>Ecke</b> bewegt sich jeder Griff für sich.", tipp: "Alle vier Griffe gehören nach unten, die beiden mittleren dicht neben den Pfahl.", gut: "An einer Ecke darf die Linie plötzlich die Richtung ändern. Jeder Griff macht, was er will." },
          ],
          ende: "Flugschein bestanden!",
        },
      },
      { art: "lies", titel: "Knoten und Griffe", min: 3, bild: "bilder/informatik/i281-knoten.svg", alt: "Kurve mit drei Knoten. Rauten und Quadrate sind Knoten, Kreise sind Griffe",
        text: [
          "Was Bea geflogen ist, heißt in der Vektorwerkstatt <b>Pfad</b>: eine Linie, die durch <b>Knoten</b> läuft. Jeder Knoten kann zwei <b>Griffe</b> haben. Ihre Richtung bestimmt, wohin die Linie losläuft, ihre Länge, wie weit sie sich ausbeult.",
          "<b>Knotenarten:</b> An einer <b>Ecke</b> (Raute) sind beide Griffe unabhängig. An einem <b>runden</b> Knoten (Quadrat) liegen sie auf einer Geraden. Bei <b>symmetrischen</b> Knoten sind sie auch noch gleich lang.",
        ],
        hilfe: [
          "Stell dir eine biegsame Schnur vor. Die Knoten sind Nägel, an denen sie befestigt ist. Die Griffe sind deine Finger, die an der Schnur ziehen und ihr die Richtung geben.",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 3, text: "Ein Pfad verläuft durch [[Knoten]]. In der Vektorwerkstatt sind sie als [[Quadrate]] oder Rauten zu sehen, die Griffe als [[Kreise]]. An einer [[Ecke]] ändert die Linie plötzlich ihre Richtung. Damit du bei einem Rechteck einzelne Punkte bewegen kannst, musst du es zuerst in einen Pfad [[umwandeln]]." },
      { art: "vektor", titel: "Der Milchtropfen", min: 7, kuhnst: "tropfen", info: "Ein Kreis hat vier Knoten. Einen davon zu verändern reicht.", bild: "bilder/informatik/i281-tropfen.svg", alt: "Blauer Tropfen", start: "tropfenStart", stil: {"fuell": "#1a6fb8", "rand": null, "deck": 0.75}, dateiname: "tropfen",
        auftraege: [
          {"k": "Kreis zeichnen", "t": "Zeichne einen Kreis mit 220 px. Mit X = 90 und Y = 210 liegt er genau auf der Rundung der Schablone.", "p": [{"typ": ["ellipse", "pfad"], "b": 220, "h": 220, "mx": 200, "my": 320}], "zeig": ["ellipse", "b", "x"]},
          {"k": "In einen Pfad umwandeln", "t": "Klicke bei <b>Pfad</b> auf <b>In Pfad umwandeln</b>. Nimm danach das Werkzeug <b>Knoten</b>.", "p": [{"typ": "pfad"}, {"tat": "werkzeug:knoten"}], "zeig": ["r-pfad", "inpfad", "knoten"]},
          {"k": "Den oberen Knoten ziehen", "t": "Ziehe den obersten Knoten mit gedrückter Strg-Taste nach oben bis zur Spitze der Schablone.", "p": [{"typ": "pfad", "h": [352, 392]}], "tipp": ["Strg sorgt dafür, dass der Knoten genau senkrecht wandert."]},
          {"k": "Eine Ecke daraus machen", "t": "Klicke oben auf <b>Knoten zur Ecke machen</b>. Ziehe die beiden Griffe nach unten, bis die Linie auf der Schablone liegt.", "p": [{"deckung": "tropfen", "min": 0.95}], "tipp": ["Der linke Griff gehört auf die linke gestrichelte Linie, der rechte auf die rechte.", "Solange der Knoten rund ist, bewegen sich beide Griffe gemeinsam."], "zeig": ["k-ecke"]},
        ],
      },
      { art: "vektor", titel: "Ein Herz aus einem Stück", min: 12, kuhnst: "herz", info: "In Stunde 1 waren es drei Formen. Diesmal ist es nur ein einziger Kreis, der sich verbiegt.", bild: "bilder/informatik/i281-herzPfad.svg", alt: "Rotes Herz", start: "herzStart", stil: {"fuell": "#c8102e", "rand": null, "deck": 0.75}, dateiname: "herz",
        auftraege: [
          {"k": "Kreis als Pfad", "t": "Zeichne einen Kreis mit 340 px bei X = 80 und Y = 90. Wandle ihn in einen Pfad um.", "p": [{"typ": "pfad", "b": 340, "h": 340}], "zeig": ["ellipse", "r-pfad", "inpfad"]},
          {"k": "Die Kerbe oben", "t": "Ziehe den obersten Knoten nach unten in die Kerbe. Mach ihn zur <b>Ecke</b> und ziehe seine Griffe schräg nach oben außen.", "p": [{"tat": "knoten:ecke"}, {"tat": "knoten:griff"}], "tipp": ["Denk an Strg beim Ziehen, damit der Knoten in der Mitte bleibt."], "zeig": ["knoten", "k-ecke"]},
          {"k": "Die Spitze unten", "t": "Mach auch den untersten Knoten zur Ecke. Ziehe seine Griffe nach oben, bis eine Spitze entsteht.", "p": [{"tat": "knoten:ecke"}, {"tat": "knoten:griff"}], "zeig": ["k-ecke"]},
          {"k": "Die Seiten", "t": "Schiebe die Knoten links und rechts nach oben. Passe die Griffe an, bis das Herz auf der Schablone liegt.", "p": [{"deckung": "herzPfad", "min": 0.95}], "tipp": ["Wähle den linken Knoten mit einem Klick und den rechten mit Umschalt und Klick aus. Dann wandern beide gemeinsam.", "Ist das Herz fast fertig? Zoome heran und verbessere eine Stelle nach der anderen."]},
        ],
      },
      { art: "spiel", titel: "Weniger ist mehr", min: 6, wort: "Entscheide", figur: " ", info: "Wenige Knoten machen eine Linie glatt. Und sie lassen sich leichter verändern.", name: "kuh-knoten",
        daten: {
          formen: [
            { name: "Der Milchtropfen", d: "M150 20C170 90 230 130 230 175C230 219 194 250 150 250C106 250 70 219 70 175C70 130 130 90 150 20Z", n: [[150, 20, "e"], [230, 175, "r"], [150, 250, "r"], [70, 175, "r"]], mehr: [[193, 112], [209, 228], [91, 228], [107, 112]], tipp: "Eine Ecke oben, dazu die Stellen ganz rechts, ganz unten und ganz links.", gut: "Eine Ecke und drei runde. Genau so hast du den Tropfen gebaut." },
            { name: "Ein Blatt Almklee", d: "M40 230C30 110 120 30 260 30C270 150 180 240 40 230Z", n: [[40, 230, "e"], [260, 30, "e"]], mehr: [[72, 122], [140, 54], [229, 138], [160, 206]], tipp: "Nur zwei Ecken. Die Griffe machen den Rest.", gut: "Zwei Knoten für ein ganzes Blatt." },
            { name: "Das Horn", d: "M170 20C110 40 80 90 80 140C80 200 130 245 190 245C215 245 235 238 250 225C190 230 140 190 140 130C140 85 150 50 170 20Z", n: [[170, 20, "e"], [80, 140, "r"], [190, 245, "r"], [250, 225, "e"], [140, 130, "r"]], mehr: [[107, 64], [117, 215], [180, 207], [148, 72]], tipp: "Zwei Ecken an den Spitzen, drei runde Knoten an den weitesten Stellen.", gut: "Zwei Ecken, drei runde." },
            { name: "Ein Kuhfladen", d: "M40 140C40 80 90 50 150 50C220 50 265 85 265 140C265 195 215 220 150 220C85 220 40 195 40 140Z", n: [[40, 140, "r"], [150, 50, "r"], [265, 140, "r"], [150, 220, "r"]], mehr: [[72, 78], [228, 80], [225, 200], [75, 200]], tipp: "Gar keine Ecke. Denk an den Kreis, der hatte vier Knoten.", gut: "Kein einziger Knick. Auch ein Kreis kommt mit vier runden Knoten aus." },
          ],
          ende: "Knotilde nickt. Einen einzigen Knoten im Schwanz hält sie für ideal.",
        },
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

  // ---------- 9: Aus zwei mach eins ----------
  {
    titel: "Aus zwei mach eins", bild: "bilder/informatik/i281-9.svg", figur: F + "vera.svg", info: "Formen verknüpfen, das Kurvenwerkzeug",
    material: PC,
    start: "Vera Inigung umarmt alles, was sich nicht wehrt. „Zusammen sind wir eins“, sagt sie. Bei Formen stimmt das sogar. Und wer Plus kann, kann auch Minus: Ein Kreis minus ein Kreis ergibt einen Mond.",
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
      { art: "spiel", titel: "Der Formen-Rechner", min: 7, wort: "Probier aus", figur: " ", info: "Setz Plus, Minus oder Überschneidung ein, bis beide Bilder gleich sind.", name: "kuh-rechnen",
        daten: {
          runden: [
            { name: "Der Mond", formen: { A: "M60 100A70 70 0 1 0 200 100A70 70 0 1 0 60 100Z", B: "M112 76A62 62 0 1 0 236 76A62 62 0 1 0 112 76Z" }, start: ["B", "A"], ziel: ["A", "-", "B"], tipp: "Minus ist richtig. Aber welcher Kreis muss vorne stehen? Der große bleibt übrig.", gut: "Großer Kreis minus kleiner Kreis." },
            { name: "Die Kuhglocke", formen: { A: "M110 34H190C192 90 214 128 226 150H74C86 128 108 90 110 34Z", B: "M126 152A24 24 0 1 0 174 152A24 24 0 1 0 126 152Z" }, start: ["A", "B"], ziel: ["A", "+", "B"], tipp: "Beide Teile sollen zusammenwachsen.", gut: "Plus macht aus zwei Formen eine." },
            { name: "Das Kuhauge", formen: { A: "M60 145A100 100 0 1 1 240 145A100 100 0 1 1 60 145Z", B: "M60 55A100 100 0 1 0 240 55A100 100 0 1 0 60 55Z" }, start: ["A", "B"], ziel: ["A", "&", "B"], tipp: "Übrig bleibt nur, was unter beiden Kreisen liegt.", gut: "Die Überschneidung behält nur, was doppelt bedeckt ist." },
            { name: "Das Hufeisen", formen: { A: "M70 90A80 80 0 1 0 230 90A80 80 0 1 0 70 90Z", B: "M102 90A48 48 0 1 0 198 90A48 48 0 1 0 102 90Z", C: "M110 90H190V184H110Z" }, start: ["A", "B", "C"], ziel: ["A", "-", "B", "-", "C"], tipp: "Zweimal Minus: erst wird der Kreis zum Ring, dann schneidet das Rechteck unten eine Öffnung.", gut: "Zweimal ausstechen, fertig. Übrigens bringt es nur Glück, wenn die Öffnung oben ist. Sagt Vera." },
            { name: "Der Stallschlüssel", formen: { A: "M20 100A48 48 0 1 0 116 100A48 48 0 1 0 20 100Z", B: "M44 100A24 24 0 1 0 92 100A24 24 0 1 0 44 100Z", C: "M108 88H280V146H256V112H232V134H208V112H108Z" }, start: ["A", "B", "C"], ziel: ["A", "-", "B", "+", "C"], tipp: "Zuerst ein Loch in den Ring schneiden, dann den Bart anfügen.", gut: "Erst Minus für das Loch, dann Plus für den Bart. Andersherum wäre es schiefgegangen." },
          ],
        },
      },
      { art: "vektor", titel: "Mond, Wolke und Halbkreis", min: 9, kuhnst: "mond", info: "Alle Befehle findest du rechts bei „Pfad“.", bild: "bilder/informatik/i281-mond.svg", alt: "Halbmond, Wolke und Halbkreis", start: {"b": 800, "h": 450}, stil: {"fuell": "#ffb81c", "rand": null}, dateiname: "formen2",
        auftraege: [
          {"k": "Ein Halbmond", "t": "Zeichne einen gelben Kreis mit 200 px. Zeichne einen etwas kleineren darüber, nach rechts oben versetzt. Wähle beide aus und klicke auf <b>Differenz</b>.", "p": [{"tat": "minus"}], "tipp": ["Der obere Kreis wird aus dem unteren ausgeschnitten. Liegt der falsche oben? Dann schiebe ihn mit „Absenken“ nach hinten."], "zeig": ["r-pfad", "minus"]},
          {"k": "Eine Wolke", "t": "Baue daneben aus drei Kreisen und einem abgerundeten Rechteck eine Wolke. Wähle die vier Teile aus und klicke auf <b>Vereinigung</b>.", "p": [{"tat": "plus"}], "tipp": ["Lass die Unterkante gerade: Das Rechteck liegt unten, die Kreise schauen oben heraus."], "zeig": ["r-pfad", "plus"]},
          {"k": "Knoten ansehen", "t": "Klicke doppelt auf die Wolke. Du siehst alle Knoten. Wo sich zwei Kreise trafen, ist jetzt eine Ecke.", "p": [{"tat": "werkzeug:knoten"}]},
          {"k": "Ein Halbkreis durch Schneiden", "t": "Zeichne einen Kreis und ein Rechteck, das die untere Hälfte verdeckt. Mach aus dem Kreis mit <b>einem</b> Befehl einen Halbkreis.", "p": [{"tat": ["minus", "schnitt"]}], "tipp": ["Differenz schneidet weg, was unter dem Rechteck liegt. Überschneidung behält genau diesen Teil."], "zeig": ["r-pfad", "minus", "schnitt"]},
        ],
      },
      { art: "vektor", titel: "Der Stallschlüssel", min: 7, bild: "bilder/informatik/i281-schluessel.svg", alt: "Goldener Schlüssel", start: "schluesselStart", ziel: "schluessel", stil: {"fuell": "#ffb81c", "rand": null, "deck": 0.8}, dateiname: "schluessel",
        auftraege: [
          {"k": "Der Ring", "t": "Zeichne auf die Schablone einen Kreis mit 200 px und einen mit 100 px. Richte beide mittig aus und bilde die <b>Differenz</b>.", "p": [{"tat": "minus"}, {"typ": "pfad", "b": 200, "h": 200}], "tipp": ["X und Y des großen Kreises: 70 und 100.", "Ausrichten: „Mitten übereinander“ und „Mitten nebeneinander“ bei „Anordnen“."], "zeig": ["ellipse", "r-pfad", "minus"]},
          {"k": "Stiel und Bart", "t": "Lege drei Rechtecke genau auf die Schablone. Sie müssen den Ring berühren, dürfen aber nicht in sein Loch ragen.", "p": [{"typ": "rechteck", "n": 3}], "zeig": ["rechteck"]},
          {"k": "Alles wird eins", "t": "Wähle alles aus und klicke auf <b>Vereinigung</b>. Aus vier Teilen wird eine einzige Form.", "p": [{"deckung": "schluessel", "min": 0.88}, {"objekte": 1}], "zeig": ["r-pfad", "plus"]},
        ],
      },
      { art: "lies", titel: "Das Kurvenwerkzeug", min: 2, figur: F + "ektor-zeigt.svg",
        text: [
          "Mit dem Werkzeug <b>Kurve</b> setzt du Knoten für Knoten:",
          "<ul><li><b>Klick:</b> Du bekommst eine Ecke.</li><li><b>Klick und Ziehen:</b> Du bekommst eine Rundung. Die Richtung, in die du ziehst, ist die Richtung der Linie.</li><li><b>Klick auf den ersten Punkt:</b> Die Form wird geschlossen.</li><li><b>Enter oder Doppelklick:</b> Die Linie bleibt offen.</li></ul>",
        ],
        hilfe: [
          "Klicken setzt einen Eckpunkt. Drücken, ziehen, loslassen setzt einen runden Punkt. Triffst du den ersten Punkt noch einmal, ist die Form geschlossen.",
        ],
      },
      { art: "vektor", titel: "Stall und Hügel", min: 9, info: "Zuerst nur Ecken, dann nur Rundungen.", bild: "bilder/informatik/i281-hausWelle.svg", alt: "Orangefarbener Stall und eine blaue Hügellinie", start: "hausWelleStart", stil: {"fuell": "#f58220", "rand": null, "dicke": 8}, werkzeug: "kurve", dateiname: "kurven",
        auftraege: [
          {"k": "Der Stall", "t": "Nimm <b>Kurve</b>. Klicke nacheinander auf die fünf Ecken der Schablone und zum Schluss wieder auf die erste.", "p": [{"deckung": "haus", "min": 0.95}], "tipp": ["Nur klicken, nicht ziehen.", "Der erste Punkt wird gelb. Klickst du ihn an, ist der Stall fertig."], "zeig": ["kurve"]},
          {"k": "Die Hügel", "t": "Beginne wieder mit <b>Kurve</b>, diesmal links an der Hügellinie. Drücke auf den Anfang, <b>ziehe</b> nach rechts oben und lass los. Mach das an jeder Stelle, an der die Linie die Mitte kreuzt. Beende die Linie mit Enter.", "p": [{"nahe": "welle", "max": 14}], "tipp": ["Es sind vier Punkte: Anfang, zwei in der Mitte und das Ende. Ziehe abwechselnd nach rechts oben und nach rechts unten.", "Ist die Linie nicht genau getroffen? Verbessere sie mit dem Knotenwerkzeug."], "zeig": ["kurve"]},
          {"k": "Farbe für die Hügel", "t": "Gib der Hügellinie eine blaue Kontur mit 8 px und runde Enden.", "p": [{"typ": "pfad", "offen": true, "dicke": [6, 12], "rand": true}], "zeig": ["kontur", "dicke", "runde"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Bei der Differenz ist das falsche Teil übrig geblieben. Woran liegt das?", ["Die Farben waren falsch", "*Die Reihenfolge war falsch: Das untere Objekt bleibt übrig", "Es waren zu wenige Knoten"], "Das obere Objekt schneidet ein Loch in das untere."],
          ["Du willst eine Lupe bauen. Welcher Plan stimmt?", ["großer Kreis + kleiner Kreis − Stiel", "*großer Kreis − kleiner Kreis + Stiel", "kleiner Kreis − großer Kreis + Stiel"], "Erst der Ring, dann kommt der Stiel dazu. Kleiner minus großer Kreis ergibt gar nichts."],
          ["Wie zeichnest du mit dem Kurvenwerkzeug eine Rundung?", ["doppelt klicken", "*klicken und ziehen", "mit der rechten Maustaste klicken"], "Beim Ziehen entstehen die beiden Griffe."],
          ["Nach einer Differenz besteht ein Objekt aus zwei Inseln. Welcher Befehl trennt sie?", ["Gruppieren", "*Zerlegen", "Duplizieren"], "Danach kannst du jede Insel einzeln bewegen."],
        ],
        hilfe: [
          "Denk an den Schlüssel: Aus wie vielen Kreisen entstand der Ring, und welcher lag oben?",
        ],
      },
      { art: "vektor", titel: "Graf Ik will auch einen Wal", info: "Niemand weiß, warum. Setze möglichst wenige Knoten. Der Zeichner der Vorlage hat neun gebraucht.", zusatz: "Für Schnelle", bild: "bilder/informatik/i281-wal.svg", alt: "Blauer Wal", start: "walStart", stil: {"fuell": "#1a6fb8", "rand": null, "deck": 0.8}, werkzeug: "kurve", dateiname: "wal",
        auftraege: [
          {"k": "Umriss", "t": "Zeichne den Umriss des Wals auf die Schablone.", "p": [{"deckung": "wal", "min": 0.93}], "tipp": ["Klicke zuerst alle Ecken und Wendepunkte an. Biege die Linien danach mit dem Knotenwerkzeug."], "zeig": ["kurve"]},
          {"k": "Knoten zählen", "t": "Wandle nichts um, sondern zähle: Schaffst du es mit höchstens zwölf Knoten?", "p": [{"typ": "pfad", "knoten": [5, 12]}], "tipp": ["Überflüssige Knoten löschst du mit Entf. Auch „Vereinfachen“ hilft."], "zeig": ["k-loeschen", "r-pfad"]},
          {"k": "Leben einhauchen", "t": "Gib dem Wal ein Auge, einen Bauch und eine Fontäne."},
        ],
      },
    ],
  },

  // ---------- 10: Halbe Kuh, ganze Kuh ----------
  {
    titel: "Halbe Kuh, ganze Kuh", bild: "bilder/informatik/i281-10.svg", figur: F + "stiftanie.svg", info: "Skizze nachzeichnen, Ebenen, Symmetrie",
    material: PC,
    start: "Stiftanie hat sich selbst gezeichnet, mit Bleistift und im Stehen. „Aber nur die linke Hälfte ist mir gelungen“, sagt sie. „Das reicht“, sagt V. Ektor. „Den Rest spiegeln wir.“",
    schritte: [
      { art: "aufgaben", titel: "Vom Papier an den Computer", min: 2,
        aufgaben: [
          ["Warum zeichnet man zuerst mit dem Bleistift?", ["Computer können keine Kühe", "*Ideen lassen sich auf Papier schneller ausprobieren", "Bleistift ist genauer"], "Zehn schlechte Skizzen kosten zehn Minuten. Eine davon ist vielleicht gut."],
          ["Was entsteht, wenn du eine Skizze fotografierst oder einscannst?", ["eine Vektorgrafik", "*eine Pixelgrafik"], "Die Kamera misst Punkt für Punkt die Farbe. Die Formen musst du selbst zeichnen."],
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
      { art: "vektor", titel: "Bereite das Blatt vor", min: 5, info: "Die Skizze ist schon eingefügt. Eine eigene holst du später mit „Datei“, „Bild importieren“.", bild: "bilder/werkstatt/skizze-kuh.png", alt: "Bleistiftskizze von einem Kuhkopf", start: "kuhSkizze", datei: "kuh", reiter: "ebenen", raster: 0, dateiname: "kuh",
        auftraege: [
          {"k": "Ebene umbenennen", "t": "Öffne rechts <b>Ebenen</b>. Klicke auf den Stift und nenne die Ebene „Skizze“.", "p": [{"ebene": {"name": "skizze"}}], "zeig": ["r-ebenen"]},
          {"k": "Blasser machen", "t": "Stelle die Deckkraft der Ebene auf etwa 40 %.", "p": [{"ebene": {"name": "skizze", "deck": [0.2, 0.6]}}], "zeig": ["e-deck"]},
          {"k": "Sperren", "t": "Klicke auf das <b>Schloss</b>. Jetzt lässt sich die Skizze nicht mehr aus Versehen verschieben.", "p": [{"ebene": {"name": "skizze", "zu": true}}], "tipp": ["Das Schloss steht zwischen dem Auge und dem Namen."], "zeig": ["r-ebenen"]},
          {"k": "Neue Ebene", "t": "Lege eine neue Ebene an und nenne sie „Zeichnung“. Sie muss markiert sein, sonst kannst du nicht zeichnen.", "p": [{"ebenen": 2}, {"ebene": {"name": "zeichnung", "zu": false}}], "tipp": ["Klappt es nicht mit dem Namen? Ein Klick auf den Stift, tippen, Enter."], "zeig": ["e-neu"]},
        ],
      },
      { art: "vektor", titel: "Zeichne eine halbe Kuh", min: 15, info: "Die Kuh ist symmetrisch. Also genügt die linke Hälfte.", bild: "bilder/informatik/i281-halbe.svg", alt: "Linke Hälfte vom Kuhkopf als braune Form", start: "kuhStart", datei: "kuh", raster: 0, stil: {"fuell": "#b06a3b", "rand": null, "deck": 0.75}, dateiname: "kuh",
        auftraege: [
          {"k": "Fünf Klicks", "t": "Nimm <b>Kurve</b>. Klicke nacheinander auf die <b>Kreuze</b> der Skizze: Mitte oben, Ohrspitze, unter dem Ohr, breiteste Stelle am Maul, Mitte unten. Dann wieder auf den ersten Punkt.", "p": [{"typ": "pfad", "offen": false, "knoten": [5, 8]}], "tipp": ["Nur klicken, nicht ziehen. Noch sieht es eckig aus, das ist richtig.", "Oben und unten sollen die Punkte genau auf der senkrechten Hilfslinie liegen."], "zeig": ["kurve"]},
          {"k": "Linien biegen", "t": "Nimm <b>Knoten</b> und ziehe die Linien selbst in Form, bis sie auf der Skizze liegen. Die Linie in der Mitte bleibt gerade.", "p": [{"deckung": "kuhHalb", "min": 0.93}], "tipp": ["Fasse eine Linie zwischen zwei Knoten an und ziehe. Du musst keinen Griff suchen.", "An der breitesten Stelle hilft „Knoten abrunden“."], "zeig": ["knoten", "k-rund"]},
          {"k": "Kopieren und spiegeln", "t": "Dupliziere die Hälfte mit <b>Strg+D</b> und spiegle sie mit <b>H</b>. Schiebe sie mit gedrückter Strg-Taste nach rechts, bis sie in der Mitte einrastet.", "p": [{"typ": "pfad", "n": 2}, {"tat": "spiegeln"}], "tipp": ["Wechsle vorher zum Werkzeug „Auswahl“."], "zeig": ["auswahl", "doppelt", "spiegelh"]},
          {"k": "Vereinigen", "t": "Wähle beide Hälften aus und klicke bei <b>Pfad</b> auf <b>Vereinigung</b>. Die Naht verschwindet. Stelle bei „Farbe“ die Deckkraft wieder auf 100 %.", "p": [{"deckung": "kuhKoerper", "min": 0.9}, {"objekte": 1}, {"typ": "pfad", "deck": [0.98, 1]}], "tipp": ["Siehst du noch eine Naht? Mach die Vereinigung mit Strg+Z rückgängig und schiebe die Hälften ein kleines Stück übereinander."], "zeig": ["r-pfad", "plus", "deck"]},
        ],
      },
      { art: "vektor", titel: "Gesicht und Außenhülle", min: 12, kuhnst: "sticker", bild: "bilder/informatik/i281-kuh.svg", alt: "Fertiger Kuhkopf mit Augen, rosa Maul, Hörnern und gelber Außenhülle", start: "kuhFertig", datei: "kuh", ziel: "kuh", raster: 0, stil: {"fuell": "#ffffff", "rand": "#11181b", "dicke": 8, "deck": 1}, dateiname: "kuh",
        auftraege: [
          {"k": "Ein Auge", "t": "Zeichne ein Auge aus zwei Kreisen: außen weiß mit schwarzer Kontur, innen schwarz.", "p": [{"typ": "ellipse", "kreis": true, "n": 2}], "tipp": ["Strg gedrückt halten, dann wird es ein Kreis. Die Größe siehst du auf dem Ziel."], "zeig": ["ellipse"]},
          {"k": "Das zweite Auge", "t": "Gruppiere das Auge. Dupliziere und spiegle es, damit beide nach innen schauen.", "p": [{"typ": "ellipse", "kreis": true, "n": 4}], "zeig": ["doppelt", "spiegelh"]},
          {"k": "Maul und Nasenlöcher", "t": "Setze eine große rosa Ellipse als Maul unten auf das Gesicht, darauf zwei kleine dunklere als Nasenlöcher.", "p": [{"typ": "ellipse", "n": 7}], "tipp": ["Liegt das Maul auf den Augen? Dann schieb es ein Stück nach unten."], "zeig": ["ellipse"]},
          {"k": "Zwei Hörner", "t": "Zeichne ein Horn als <b>Vieleck</b> mit 3 Ecken. Dupliziere und spiegle es und schiebe beide Hörner <b>ganz nach unten</b>.", "p": [{"typ": "stern", "vieleck": true, "ecken": 3, "n": 2}, {"tat": "stapel:unten"}], "tipp": ["Das Vieleck findest du beim Werkzeug „Stern“.", "Ganz nach unten heißt: hinter den Kopf. Den Befehl findest du bei „Anordnen“."], "zeig": ["stern", "sternart", "r-anordnen", "unten"]},
          {"k": "Außenhülle", "t": "Dupliziere den Kopf. Gib der Kopie eine gelbe Kontur mit 40 px und runden Ecken und schiebe sie <b>ganz nach unten</b>.", "p": [{"typ": "pfad", "dicke": [24, 64], "rand": true}], "tipp": ["So sieht die Kuh aus wie ein Aufkleber und hebt sich von jedem Hintergrund ab."], "zeig": ["kontur", "dicke", "r-anordnen", "unten"]},
          {"k": "Speichern", "t": "Blende die Skizze aus und speichere die Kuh als <b>SVG</b>.", "p": [{"tat": "speichern"}], "zeig": ["r-ebenen", "m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "V. Ektors Erste Hilfe", min: 5, info: "Fünf Notfälle, die jedem passieren",
        aufgaben: [
          ["„Ich klicke, aber es wird nichts gezeichnet!“ Woran kann das liegen?", ["*Die markierte Ebene ist gesperrt", "Die Maus ist zu langsam", "Es gibt zu viele Farben"], "Schau bei „Ebenen“ nach, welche Ebene markiert ist."],
          ["„Beim Zeichnen verrutscht mir ständig die Skizze!“ Was hilft?", ["Skizze löschen", "*Ebene mit der Skizze sperren", "langsamer zeichnen"], "Gesperrte Ebenen lassen sich nicht anklicken."],
          ["„In der Mitte sieht man eine dünne helle Linie!“ Was ist passiert?", ["*Die Hälften berühren sich nicht ganz", "Die Kuh ist zu groß", "Die Skizze scheint durch"], "Schieb sie ein kleines Stück übereinander und vereinige sie dann."],
          ["„Auf dem dunklen Hoodie sieht man die Kuh kaum!“ Was hilft?", ["eine größere Datei", "mehr Knoten", "*eine helle Außenhülle"], "Aufkleber und viele Vereinslogos arbeiten damit."],
          ["„Meine Kurve hat 60 Knoten und sieht zittrig aus!“ Was rät V. Ektor?", ["*vereinfachen oder mit wenigen Knoten neu zeichnen", "noch mehr Knoten setzen", "die Farbe ändern"], "Wenige Knoten und gute Griffe ergeben glatte Linien."],
        ],
        hilfe: [
          "Schau in der Vektorwerkstatt noch einmal auf die Liste der Ebenen.",
        ],
      },
      { art: "vektor", titel: "Deine eigene Skizze", info: "Zeichne die Hälfte von etwas Symmetrischem auf Papier: einen Käfer, eine Krone, einen Pokal. Fotografiere es ohne Gesichter und ohne Namen.", zusatz: "Für Schnelle", start: {"b": 600, "h": 600}, dateiname: "eigene-skizze", reiter: "ebenen",
        auftraege: [
          {"k": "Foto importieren", "t": "Wähle <b>Datei</b>, <b>Bild importieren</b> und hole dein Foto auf das Blatt.", "p": [{"typ": "bild"}], "zeig": ["m-datei"]},
          {"k": "Vorbereiten", "t": "Mach die Ebene blasser, sperre sie und lege eine neue an.", "p": [{"ebenen": 2}, {"ebene": {"zu": true}}], "zeig": ["r-ebenen"]},
          {"k": "Nachzeichnen", "t": "Zeichne deine Hälfte nach, spiegle und vereinige sie.", "p": [{"tat": "plus"}], "zeig": ["kurve"]},
          {"k": "Speichern", "t": "Speichere dein Motiv als SVG.", "p": [{"tat": "speichern"}], "zeig": ["m-datei"]},
        ],
      },
    ],
  },
];
}

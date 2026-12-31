/* Modul 2.8.4 Webdesign, Klasse 9-I: „Justina will zum Mond“. 14 Kacheln und eine Probeprüfung.
   Grundlage: LehrplanPLUS Informationstechnologie, Realschule, Modul 2.8.4 (ca. 14 Stunden).
   Texte, Aufgaben und Bilder sind selbst erstellt.

   Der Rahmen: Hinter der Wand im Physiksaal trifft sich die Weltraum-AG der Mäuse. Obermaus Justina will zum Mond, denn sie ist
   sicher, dass er aus Käse ist. Ihre Rakete fliegt mit Käse, und den sollen Besucher auf einer Webseite spenden. Flitz ist die
   schnellste Maus, Klecks malt, Ohrlando ist blind und der beste Funker, Krümel ist der Kleinste. Kater Ex bringt die Prüfungen.
   Geübt wird an der Webseite der Weltraum-AG der Schule, ab Kapitel 4 auch an der eigenen.

   Jede Kachel dauert etwa 45 Minuten. Alle Arten von Schritten erklärt README.md in diesem Ordner.
   Aufträge für die Webwerkstatt haben die art "web", Startseiten und Ziele dazu stehen in vorlagen-2-8-4.js.
   Spiele: js/werkzeuge/werkzeuge-2-8-4.js, Übersicht: js/geschichten/justina.js, Bilder: erzeuger/bilder-2-8-4-maeuse.py,
   Arbeitsblätter: erzeuger/blaetter-2-8-4.py. Die Namen der Kapitel stehen auch auf den Blättern und im Leistungsnachweis. */
{
const FIG = "bilder/figuren/";
const M = "bilder/maeuse/";

THEMEN.i284.kapitel = [
  // ---------- 1: Blick hinter die Webseite ----------
  {
    titel: "Blick hinter die Webseite", bild: "bilder/informatik/i284-1.svg", figur: FIG + "justina-zeigt.svg", info: "HTML, CSS und der Browser",
    arbeitsblatt: "IT-2-8-4-01", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "Hinter der Wand im Physiksaal trifft sich die Weltraum-AG der Mäuse. Obermaus Justina will zum Mond, denn der ist aus Käse. Die Rakete fliegt mit Käse, der Tank ist leer, also braucht sie Spenden. Und eine Webseite! Aber was steckt eigentlich in so einer Seite?",
    schritte: [
      { art: "spiel", titel: "Drei Schichten", min: 3, name: "justina-schichten", wort: "Probier aus", info: "Eine Webseite besteht aus Schichten. Schalte sie nacheinander ein." },
      { art: "lies", titel: "Zwei Sprachen für eine Seite", min: 3, figur: " ",
        text: [
          `<div class="jw-tafel"><div><img src="${FIG}justina-zeigt.svg" alt=""><b>HTML</b> sagt, <b>was</b> etwas ist: eine Überschrift, ein Absatz, ein Bild. Das ist der Inhalt.</div><div><img src="${FIG}klecks.svg" alt=""><b>CSS</b> sagt, <b>wie</b> es aussieht: Farben, Schriften, Abstände und die Anordnung.</div><div><img src="${FIG}kruemel.svg" alt=""><b>Der Browser</b> liest beides und zeigt die fertige Seite. Er heißt zum Beispiel Firefox, Chrome, Edge oder Safari.</div></div>`,
          "HTML ist die Abkürzung für HyperText Markup Language, CSS für Cascading Style Sheets. Damit beides in jedem Browser klappt, gibt es gemeinsame Regeln, die <b>Webstandards</b>. An ihnen arbeitet das <b>W3C</b>, das World Wide Web Consortium. Tim Berners-Lee, der Erfinder des Web, hat es 1994 gegründet.",
        ],
        hilfe: [
          "Vergleiche es mit einem Haus: HTML ist der Bauplan mit Wänden, Türen und Fenstern. CSS ist die Farbe an der Wand und die Einrichtung. Der Browser ist die Baufirma, die beides umsetzt.",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Eine Webseite besteht aus Text. [[HTML]] beschreibt den Inhalt und den Aufbau. [[CSS]] legt das Aussehen fest, zum Beispiel Farben und Abstände. Der [[Browser]] liest den Code und zeigt die Seite an. Das [[W3C]] arbeitet an gemeinsamen Regeln, den [[Webstandards]].", blatt: 1 },
      { art: "web", titel: "Bau eine fertige Seite um", min: 11, info: "Links steht der Code, rechts die fertige Seite. Jede Änderung siehst du sofort.", start: "ag", stufe: 1, auto: false, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-ag.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Vor der Wand, im Physiksaal, gibt es auch eine Weltraum-AG. Die hat schon eine Webseite, aber manches stimmt nicht mehr. Du brauchst noch kein Vorwissen.",
        ],
        auftraege: [
          {"k": "Überschrift ändern", "t": "Die Weltraum-AG heißt ab heute <b>Raketen-AG</b>. Ändere den Text zwischen <code>&lt;h1&gt;</code> und <code>&lt;/h1&gt;</code>.", "p": [{"el": "h1", "ist": "Raketen-AG", "seite": "index.html", "m": "Die Überschrift heißt Raketen-AG."}, {"sauber": true}], "tipp": ["Klicke im Code in die Zeile mit <code>&lt;h1&gt;</code>. Lösche nur „Weltraum“ und schreibe „Raketen“.", "So muss die Zeile aussehen: <code>&lt;h1&gt;Raketen-AG&lt;/h1&gt;</code>"]},
          {"k": "Treffpunkt ändern", "t": "Das nächste Treffen ist <b>in der Sternwarte</b> statt im Physiksaal. Suche die Stelle im Code und ändere sie.", "p": [{"el": "p", "text": "Sternwarte", "seite": "index.html", "m": "Auf der Seite steht „Sternwarte“."}, {"el": "p", "text": "Physiksaal", "genau": 0, "seite": "index.html", "m": "„Physiksaal“ kommt nicht mehr vor."}, {"sauber": true}], "tipp": ["Der Text steht ziemlich weit unten, hinter „14 Uhr“.", "Ändere nur den Text. Die Teile in spitzen Klammern wie <code>&lt;/strong&gt;</code> bleiben stehen."]},
          {"k": "Mit der Lupe suchen", "t": "Klicke rechts oben auf die <b>Lupe</b> und dann in der Vorschau auf das Foto. Der Editor springt zur passenden Zeile.", "p": [{"tat": "lupe:img", "m": "Du hast das Foto mit der Lupe angeklickt."}], "tipp": ["Die Lupe steht in der Leiste über der Vorschau, rechts neben den drei Bildschirmen."], "zeig": ["lupe"]},
          {"k": "Eine andere Farbe", "t": "Öffne links die Datei <code>style.css</code>. Klicke auf den Farbwert <code>#123a7a</code> und dann oben auf <b>Farbe ändern</b>. Such eine neue Hintergrundfarbe aus.", "p": [{"stil": "body", "eig": "background-color", "anders": "#123a7a", "seite": "index.html", "m": "Der Hintergrund hat eine neue Farbe."}, {"sauber": true}], "tipp": ["Der Farbwert steht in der zweiten Zeile. Der Cursor muss mitten in der Zahl stehen, dann erscheint der Knopf.", "Nimm eine dunkle Farbe, damit man die weiße Schrift noch lesen kann."], "zeig": ["f-style.css", "farbe"]},
          {"k": "Auf dem Handy ansehen", "t": "Klicke über der Vorschau auf das <b>Handy</b>. So sieht die Seite auf einem Smartphone aus. Ein zweiter Klick bringt dich zurück.", "p": [{"tat": "geraet:handy"}], "zeig": ["g-handy"]},
        ],
      },
      { art: "web", titel: "Mach etwas kaputt", min: 9, info: "Auch Profis machen ständig Fehler. Wichtig ist, dass man sie findet. Das übst du jetzt.", start: "ag", stufe: 1, auto: false, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-ag.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Unter dem Code sitzt der <b>Prüfer</b>. Er liest mit und erklärt dir, was nicht stimmt.",
        ],
        auftraege: [
          {"k": "Ein Zeichen zu wenig", "t": "Lösche in <code>&lt;/h1&gt;</code> den <b>Schrägstrich</b>. Was passiert in der Vorschau?", "p": [{"tat": "fehler", "m": "Im Code steckt ein Fehler."}], "tipp": ["Aus <code>&lt;/h1&gt;</code> wird <code>&lt;h1&gt;</code>. Der Browser weiß jetzt nicht mehr, wo die Überschrift aufhört."]},
          {"k": "Repariere die Überschrift", "t": "Unter dem Code steht jetzt eine rote Meldung. <b>Klicke darauf</b>. Repariere die Stelle, bis alles grün ist.", "p": [{"sauber": true}], "tipp": ["Der Schrägstrich steht direkt hinter der spitzen Klammer.", "Richtig ist <code>&lt;h1&gt;Weltraum-AG&lt;/h1&gt;</code>"]},
          {"k": "Ein fehlendes Semikolon", "t": "Öffne <code>style.css</code> und lösche hinter <code>#ffe14d</code> das <b>Semikolon</b>. Schau dir die Überschrift an.", "p": [{"tat": "fehler", "m": "In style.css steckt ein Fehler."}], "tipp": ["In CSS endet jede Zeile zwischen den geschweiften Klammern mit einem Semikolon. Fehlt es, klebt die nächste Zeile daran fest."], "zeig": ["f-style.css"]},
          {"k": "Repariere die Farbe", "t": "Die Überschrift hat ihre Farbe und ihre Größe verloren. Klicke auf die rote Meldung und repariere die Stelle.", "p": [{"sauber": true}]},
          {"k": "Fehler tauschen", "t": "Baue einen eigenen Fehler ein. Tausche dann den Platz mit deiner Nachbarin oder deinem Nachbarn. Wer repariert schneller?"},
        ],
      },
      { art: "spiel", titel: "Wer macht was?", min: 3, name: "justina-paare", wort: "Verbinde",
        daten: { wer: "justina", sagt: "Wer macht was?", ende: "Jetzt weißt du, wer hinter den Kulissen arbeitet.",
          paare: [
            ["HTML", "Inhalt und Aufbau", "HTML sagt, was etwas ist."],
            ["CSS", "Farben, Schriften und Abstände", "CSS sagt, wie es aussieht."],
            ["Browser", "liest den Code und zeigt die Seite an", "Zum Beispiel Firefox, Chrome, Edge oder Safari."],
            ["W3C", "arbeitet an gemeinsamen Regeln", "Die Regeln heißen Webstandards."],
            ["Webserver", "Computer, auf dem die Dateien einer Webseite liegen", "Von dort holt der Browser die Seite."],
          ] },
      },
      { art: "blatt", titel: "Teile einer Webseite", min: 5, loesung: "<p>1 Titel im Tab, 2 Adresse, 3 Überschrift, 4 Navigation, 5 Bild, 6 Link, 7 Fußbereich</p>", blatt: 2,
        text: [
          "Beschrifte auf dem Arbeitsblatt die sieben Teile dieser Webseite.",
          "<figure class=\"skizze gross\"><img src=\"bilder/informatik/i284-teile.svg\" alt=\"Skizze einer Webseite mit den Nummern 1 bis 7\"></figure>",
        ],
        hilfe: [
          "Zwei Nummern gehören zum Browser, nicht zur Seite: der Tab ganz oben und die Zeile mit der Adresse.",
          "Ein Link ist unterstrichen. Die Navigation ist die Reihe mit den Menüpunkten.",
        ],
      },
      { art: "aufgaben", titel: "Der Code dieser Lernwebseite", min: 4, info: "Den HTML-Code jeder Webseite kannst du dir ansehen.",
        aufgaben: [
          ["Öffne die <a href=\"./\" target=\"_blank\" rel=\"noopener\">Titelseite dieser Lernwebseite</a> und drücke <b>Strg + U</b>. Suche mit <b>Strg + F</b> nach <code>&lt;h1</code>. Welche zwei Wörter stehen zwischen Start-Tag und End-Tag?", "Kostenlose Lernwebseite", "Im Code steht &lt;h1&gt;Kostenlose Lernwebseite&lt;/h1&gt;."],
          ["Suche im selben Code nach <code>&lt;title</code>. Wo siehst du diesen Text, wenn die Seite normal geöffnet ist?", ["*im Tab des Browsers", "ganz unten auf der Seite", "nirgends"], "Der Titel steht im Browser-Tab und in der Trefferliste von Suchmaschinen."],
        ],
        hilfe: [
          "Strg + U öffnet einen neuen Tab voller Code. Du musst nichts davon verstehen, nur suchen.",
          "Strg + U geht nicht? Dann schau auf die Titelseite: Der Text in der h1 ist die große Überschrift.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Du willst die Schriftfarbe einer Webseite ändern. Wo suchst du?", ["im HTML", "*im CSS", "in den Einstellungen des Browsers"], "CSS ist für das Aussehen zuständig."],
          ["Im Code steht <code>&lt;h1&gt;Hallo&lt;h1&gt;</code>. Was ist falsch?", ["*Im End-Tag fehlt der Schrägstrich.", "Das Wort Hallo muss klein sein.", "h1 gibt es nicht."], "Richtig ist &lt;h1&gt;Hallo&lt;/h1&gt;."],
          ["Wer hat das World Wide Web erfunden?", ["Bill Gates", "*Tim Berners-Lee", "Steve Jobs"], "Er entwickelte es um 1990 am Forschungszentrum CERN bei Genf."],
        ],
        hilfe: [
          "HTML ist der Inhalt, CSS das Aussehen. Mit diesem Satz schaffst du die erste Frage.",
        ],
      },
      { art: "web", titel: "Mach die Seite zu deiner", info: "Jetzt darfst du ausprobieren, was du willst.", zusatz: "Für Schnelle", start: "ag", stufe: 1, auto: false, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-ag.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Drei neue Farben", "t": "Ändere in <code>style.css</code> den Hintergrund, die Schriftfarbe und die Farbe der Überschrift. Man soll alles noch gut lesen können.", "p": [{"stil": "body", "eig": "background-color", "anders": "#123a7a", "seite": "index.html", "m": "Der Hintergrund ist neu."}, {"stil": "body", "eig": "color", "anders": "white", "seite": "index.html", "m": "Die Schriftfarbe ist neu."}, {"stil": "h1", "eig": "color", "anders": "#ffe14d", "seite": "index.html", "m": "Die Farbe der Überschrift ist neu."}, {"sauber": true}], "tipp": ["Farben kannst du auch mit englischen Namen schreiben, zum Beispiel <code>gold</code>, <code>navy</code> oder <code>tomato</code>."], "zeig": ["f-style.css"]},
          {"k": "Runde Sache", "t": "Suche <code>border-radius</code> und probiere nacheinander <code>0</code>, <code>40px</code> und <code>50%</code> aus. Was ändert sich am Foto?", "p": [{"stil": "img", "eig": "border-top-left-radius", "anders": "12px", "seite": "index.html", "m": "Das Foto hat andere Ecken."}]},
          {"k": "Ein eigener Absatz", "t": "Schreibe unter das Foto einen neuen Absatz: Was baut die AG als Nächstes? Ein Absatz steht zwischen <code>&lt;p&gt;</code> und <code>&lt;/p&gt;</code>.", "p": [{"el": "p", "n": 4, "text": 10, "seite": "index.html", "m": "Es gibt einen Absatz mehr."}, {"sauber": true}]},
        ],
      },
    ],
  },

  // ---------- 2: Das Grundgerüst ----------
  {
    titel: "Das Grundgerüst", bild: "bilder/informatik/i284-2.svg", figur: FIG + "ohrlando-funkt.svg", info: "Tags, Elemente und Attribute",
    arbeitsblatt: "IT-2-8-4-02", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "Die Mäuse haben losgetippt, einfach so. Nur steht da jetzt „KÃ¤semond“, und Ohrlandos Vorleseprogramm verschluckt sich daran. Der Seite fehlt das Grundgerüst. Heute tippst du eines, vom ersten bis zum letzten Zeichen.",
    schritte: [
      { art: "spiel", titel: "Tags sind Etiketten", min: 5, name: "justina-lupe", wort: "Untersuche", info: "HTML klebt an jeden Text ein Etikett. Es sagt dem Browser, was der Text ist.",
        daten: { wer: "ohrlando", tab: "Mission Käsemond",
          code: `«start|<h1>»«inhalt|Mission Käsemond»«ende|</h1>»

«start|<p» «attr|lang»=«wert|"en"»«start|>»
  «inhalt|Say cheese!»
«ende|</p>»`,
          seite: `<h1 data-k="inhalt">Mission Käsemond</h1><p lang="en" data-k="inhalt">Say cheese!</p>`,
          teile: {
            start: ["Start-Tag", "Hier beginnt etwas. In den spitzen Klammern steht, was es ist: <code>h1</code> ist die Überschrift, <code>p</code> ein Absatz. „Tag“ spricht man „täg“."],
            inhalt: ["Inhalt", "Nur das sieht man später auf der Seite."],
            ende: ["End-Tag", "Hier hört es wieder auf. Du erkennst das End-Tag am Schrägstrich."],
            attr: ["Attribut", "Eine Zusatzangabe im Start-Tag. Hier geht es um die Sprache des Textes."],
            wert: ["Attributwert", "Er steht in Anführungszeichen. <code>en</code> heißt Englisch. So spricht Ohrlandos Vorleseprogramm den Satz richtig aus."],
          },
          fragen: [["Wo hört ein Element auf?", "ende"], ["Was sieht man später auf der Seite?", "inhalt"], ["Wo steht das Attribut?", "attr"], ["Und wo steht sein Wert?", "wert"], ["Wo fängt ein Element an?", "start"]],
          ende: "Start-Tag, Inhalt und End-Tag zusammen heißen <b>Element</b>." },
      },
      { art: "spiel", titel: "Das Grundgerüst", min: 4, name: "justina-lupe", wort: "Untersuche", info: "Jede HTML-Datei ist gleich aufgebaut.",
        daten: { wer: "ohrlando-funkt", tab: "Mission Käsemond", tabteil: ["titel"],
          code: `«doctype|<!DOCTYPE html>»
«html|<html lang="de">»
«head|<head>»
  «utf|<meta charset="utf-8">»
  «titel|<title>Mission Käsemond</title>»
«head|</head>»
«body|<body>»
  «h1|<h1>Wir fliegen zum Mond</h1>»
«body|</body>»
«html|</html>»`,
          seite: `<h1 data-k="h1 body">Wir fliegen zum Mond</h1>`,
          teile: {
            doctype: ["Das ist HTML", "Steht immer in der ersten Zeile. Damit weiß der Browser, nach welchen Regeln er lesen soll."],
            html: ["Das html-Element", "Es umschließt die ganze Seite. <code>lang=\"de\"</code> sagt: Der Text ist deutsch."],
            head: ["Der Kopf", "Hier stehen Angaben für den Browser. Auf der Seite selbst sieht man sie nicht."],
            utf: ["Der Zeichensatz", "Damit kommen Ä, Ö, Ü und ß richtig an. Ohne diese Zeile wird aus Käse schnell „KÃ¤se“."],
            titel: ["Der Titel", "Er steht oben im Tab und in der Trefferliste von Suchmaschinen."],
            body: ["Der Körper", "Alles, was zwischen diesen beiden Tags steht, sieht man auf der Seite."],
            h1: ["Die Überschrift", "Sie steht im Körper. Also sieht man sie."],
          },
          fragen: [["Welche Zeile verhindert, dass aus Käse „KÃ¤se“ wird?", "utf"], ["Welcher Text steht oben im Tab?", "titel"], ["Welches Element enthält alles, was man auf der Seite sieht?", "body"], ["Und welches enthält die Angaben für den Browser?", "head"]],
          ende: "Merk dir zwei Teile: Der Kopf ist für den Browser, der Körper für die Besucher." },
      },
      { art: "web", titel: "Deine erste Seite", min: 15, info: "Tippe alles selbst. So merkst du es dir am besten.", start: "leer", ziel: "erste", stufe: 2, auto: false, dateiname: "erste-seite", bild: "bilder/informatik/i284-w-erste.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Du startest mit einer leeren Datei. Oben bei „So soll es aussehen“ siehst du ein Beispiel.",
        ],
        auftraege: [
          {"k": "Das ist HTML", "t": "Schreibe in die erste Zeile <code>&lt;!DOCTYPE html&gt;</code>. Damit weiß der Browser, nach welchen Regeln er lesen soll.", "p": [{"code": "^\\s*<!doctype html>", "m": "In der ersten Zeile steht <code>&lt;!DOCTYPE html&gt;</code>."}], "tipp": ["Die Taste mit &lt; liegt links neben dem Y. Für &gt; hältst du zusätzlich die Umschalttaste gedrückt. Auf dem Tablet stehen beide Zeichen unter dem Code."]},
          {"k": "Das html-Element", "t": "Schreibe darunter <code>&lt;html lang=\"de\"&gt;</code> und in die nächste Zeile <code>&lt;/html&gt;</code>. Alles Weitere kommt später dazwischen.", "p": [{"code": "<html[^>]*lang=\"de\"[^>]*>", "m": "Das Start-Tag <code>&lt;html lang=\"de\"&gt;</code> ist da."}, {"code": "</html>", "m": "Das End-Tag <code>&lt;/html&gt;</code> ist da."}], "tipp": ["<code>lang=\"de\"</code> ist ein Attribut. Es sagt, dass die Seite auf Deutsch ist."]},
          {"k": "Kopf und Körper", "t": "Schreibe zwischen die beiden html-Tags zuerst <code>&lt;head&gt;</code> und <code>&lt;/head&gt;</code>, darunter <code>&lt;body&gt;</code> und <code>&lt;/body&gt;</code>. Lass dazwischen jeweils eine Zeile frei.", "p": [{"code": "<head>[\\s\\S]*</head>\\s*<body>[\\s\\S]*</body>\\s*</html>", "m": "Erst kommt <code>head</code>, dann <code>body</code>, beide zwischen den html-Tags."}], "tipp": ["Es sind vier Zeilen: head auf, head zu, body auf, body zu.", "<pre class=\"code\">&lt;head&gt;\n\n&lt;/head&gt;\n&lt;body&gt;\n\n&lt;/body&gt;</pre>"]},
          {"k": "Zeichensatz und Titel", "t": "In den Kopf gehören <code>&lt;meta charset=\"utf-8\"&gt;</code> und darunter ein Titel mit <code>&lt;title&gt;</code>. Achte auf den Tab über der Vorschau, während du tippst.", "p": [{"el": "head meta[charset]", "m": "Der Zeichensatz steht im Kopf."}, {"el": "head title", "text": 3, "m": "Die Seite hat einen Titel."}, {"sauber": true}], "tipp": ["Der Titel steht zwischen <code>&lt;title&gt;</code> und <code>&lt;/title&gt;</code>.", "<code>meta</code> hat kein End-Tag, weil es keinen Inhalt hat."]},
          {"k": "Eine Überschrift", "t": "Jetzt kommt etwas Sichtbares: Schreibe in den Körper eine Hauptüberschrift mit <code>&lt;h1&gt;</code>, zum Beispiel <b>Hallo, ich bin Alex</b>.", "p": [{"el": "body h1", "text": 5, "m": "Im Körper steht eine Überschrift."}, {"sauber": true}], "tipp": ["Der Vorname genügt. So sieht es aus: <code>&lt;h1&gt;Hallo, ich bin Alex&lt;/h1&gt;</code>"]},
          {"k": "Zwei Absätze", "t": "Schreibe darunter zwei Absätze mit <code>&lt;p&gt;</code>. Erzähle, was du gerne machst.", "p": [{"el": "body p", "n": 2, "text": 15, "m": "Es gibt zwei Absätze mit je einem Satz."}, {"sauber": true}], "tipp": ["Jeder Absatz bekommt sein eigenes Start-Tag und sein eigenes End-Tag."]},
          {"k": "Eine Zwischenüberschrift", "t": "Setze zwischen die Absätze eine kleinere Überschrift mit <code>&lt;h2&gt;</code>.", "p": [{"el": "h2", "text": 3, "m": "Eine <code>h2</code> ist da."}, {"el": "p ~ h2 ~ p", "m": "Sie steht zwischen den Absätzen."}, {"sauber": true}]},
          {"k": "Eine Notiz im Code", "t": "Ein <b>Kommentar</b> steht nur im Code, nicht auf der Seite. Schreibe über die Überschrift: <code>&lt;!-- Meine erste Webseite --&gt;</code>", "p": [{"code": "<!--[\\s\\S]{5,}-->", "m": "Im Code steht ein Kommentar."}, {"sauber": true}], "tipp": ["Kommentare sind Notizen für dich und alle, die den Code später lesen."]},
        ],
      },
      { art: "spiel", titel: "Kopf oder Körper?", min: 3, name: "justina-sort", wort: "Entscheide", info: "Der Kopf ist für den Browser, der Körper für die Besucher.",
        daten: { wer: "ohrlando", frage: "Kopf oder Körper?", nein: "Überleg: Sieht man es auf der Seite selbst?", ende: "Sieht man es auf der Seite, gehört es in den Körper.",
          gruppen: [["Kopf", M + "kopf.svg", "<code>head</code>"], ["Körper", M + "koerper.svg", "<code>body</code>"]],
          karten: [
            ["Titel im Browser-Tab", 0, "Er steht nicht auf der Seite, sondern oben im Tab."],
            ["Überschrift", 1, "Man sieht sie auf der Seite."],
            ["Zeichensatz utf-8", 0, "Das ist eine Angabe nur für den Browser."],
            ["Absatz", 1, "Man liest ihn auf der Seite."],
            ["Bild der Crew", 1, "Man sieht es auf der Seite."],
            ["Verweis auf die CSS-Datei", 0, "Der Browser braucht ihn. Besucher sehen nur das Ergebnis."],
          ] },
      },
      { art: "blatt", titel: "Zeichne den Baum", min: 7, kontrolle: {"frage": "Wie viele Kästchen hat dein Baum?", "code": "10"}, loesung: "<p>Oben steht <b>html</b>. Darunter stehen <b>head</b> und <b>body</b>. Unter head: <b>meta</b>, <b>title</b>. Unter body: <b>h1</b>, <b>p</b>, <b>h2</b>, <b>p</b>, <b>p</b>. Zusammen sind das 10 Kästchen.</p>", blatt: 1,
        text: [
          "Elemente stecken ineinander wie Ordner. Das kann man als <b>Baum</b> zeichnen: Was in einem Element steckt, steht eine Ebene darunter.",
          "<figure class=\"skizze \"><img src=\"bilder/informatik/i284-baum.svg\" alt=\"Baum: html oben, darunter head und body, unter head der title, unter body h1 und p\"></figure>",
          "Auf dem Arbeitsblatt steht der Code einer anderen Seite. Zeichne den Baum dazu und zähle die Kästchen.",
        ],
        hilfe: [
          "Beginne oben mit einem Kästchen für html. Direkt darunter kommen zwei Kästchen: head und body.",
          "Suche dann alles, was zwischen &lt;body&gt; und &lt;/body&gt; steht. Jedes Start-Tag bekommt ein Kästchen unter body.",
          "End-Tags bekommen kein eigenes Kästchen.",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Ein Element beginnt mit dem [[Start-Tag]] und endet mit dem [[End-Tag]]. Zusatzangaben im Start-Tag heißen [[Attribute]]. Im [[head]] stehen Angaben für den Browser, im [[body]] alles, was man auf der Seite sieht. Ein [[Kommentar]] steht nur im Code.", blatt: 2 },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Woran erkennst du ein End-Tag?", ["*am Schrägstrich", "am Ausrufezeichen", "an den Anführungszeichen"], "Zum Beispiel &lt;/p&gt;."],
          ["Was ist in <code>&lt;p lang=\"en\"&gt;</code> das Attribut?", ["p", "*lang", "en"], "lang ist das Attribut, en der Attributwert."],
          ["Eine Seite zeigt statt „Grüße“ den Text „GrÃ¼ÃŸe“. Was fehlt vermutlich?", ["<h1>", "*<meta charset=\"utf-8\">", "ein Kommentar"], "Ohne Angabe rät der Browser den Zeichensatz, und das geht bei Umlauten oft schief."],
          ["Welches Element hat kein End-Tag?", ["*<meta>", "<title>", "<h2>"], "meta hat keinen Inhalt, deshalb gibt es nichts zu schließen."],
        ],
        hilfe: [
          "Schau noch einmal auf die Seite „Tags sind Etiketten“. Dort stehen ein End-Tag und ein Attribut.",
        ],
      },
      { art: "web", titel: "Erste Hilfe für eine Seite", info: "In dieser Seite stecken sechs Fehler.", zusatz: "Für Schnelle", start: "kaputt", ziel: "heil", stufe: 2, auto: false, dateiname: "erste-hilfe", bild: "bilder/informatik/i284-w-heil.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Repariere alle Fehler", "t": "Die Seite ist fast leer, weil ganz oben etwas schiefgeht. Repariere immer zuerst den <b>obersten</b> Fehler, bis die Seite wie das Ziel aussieht.", "p": [{"sauber": true}, {"el": "h1", "genau": 1, "m": "Es gibt genau eine Hauptüberschrift."}, {"el": "h2", "genau": 2, "m": "Es gibt zwei Zwischenüberschriften."}, {"el": "p", "genau": 3, "m": "Es gibt drei Absätze."}], "tipp": ["Der erste Fehler steckt in der Zeile mit <code>title</code>. Fehlt dort ein Zeichen?", "Achte auf Schrägstriche, spitze Klammern und darauf, dass Start-Tag und End-Tag gleich heißen."]},
          {"k": "Baue eine Fehlerseite", "t": "Baue selbst fünf Fehler ein und lass jemanden suchen, der auch schon fertig ist. Stoppt die Zeit."},
        ],
      },
    ],
  },

  // ---------- 3: Texte strukturieren ----------
  {
    titel: "Texte strukturieren", bild: "bilder/informatik/i284-3.svg", figur: FIG + "flitz.svg", info: "Listen, Hervorhebungen, Bereiche",
    arbeitsblatt: "IT-2-8-4-03", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "„Ein Klumpen Text? Dafür habe ich keine Zeit!“ Flitz ist die schnellste Maus der Schule, und länger als drei Sekunden sucht er nie. Den meisten Menschen geht es genauso. Heute lernst du, wie man auf einer Seite sofort findet, was man sucht.",
    schritte: [
      { art: "spiel", titel: "Such die Angabe", min: 3, name: "justina-suche", wort: "Auf Zeit", info: "Zweimal derselbe Inhalt, einmal als Textwüste, einmal mit Struktur. Wie schnell bist du?",
        hilfe: [
          "Klicke direkt auf die Uhrzeit oder den Preis im Text.",
          "Beim zweiten Mal: Suche zuerst die passende Zwischenüberschrift, dann die Zeile.",
        ],
      },
      { art: "spiel", titel: "Struktur mit HTML", min: 4, name: "justina-lupe", wort: "Untersuche", info: "Überschriften, Listen, wichtige Wörter: Für alles gibt es ein eigenes Element.",
        daten: { wer: "flitz-ruft", tab: "Packen für den Mond",
          code: `«h1|<h1>Packen für den Mond</h1>»
«h2|<h2>Das nehmen wir mit</h2>»
«ul|<ul>»
  «li|<li>Käse</li>»
  «li|<li>Helme</li>»
«ul|</ul>»
«ol|<ol>»
  «li|<li>Anschnallen</li>»
  «li|<li>Starten</li>»
«ol|</ol>»
<p>«strong|<strong>Nicht</strong>» naschen,
auch nicht «em|<em>heimlich</em>»!</p>`,
          seite: `<h1 data-k="h1">Packen für den Mond</h1><h2 data-k="h2">Das nehmen wir mit</h2><ul data-k="ul"><li data-k="li">Käse</li><li data-k="li">Helme</li></ul><ol data-k="ol"><li data-k="li">Anschnallen</li><li data-k="li">Starten</li></ol><p><strong data-k="strong">Nicht</strong> naschen, auch nicht <em data-k="em">heimlich</em>!</p>`,
          stil: "h1{font-size:26px}ul,ol{width:60%}",
          teile: {
            h1: ["Überschrift der Seite", "Davon gibt es genau eine. Sie nennt das Thema."],
            h2: ["Zwischenüberschrift", "Sie steht über einem Abschnitt. Noch kleinere heißen <code>h3</code> bis <code>h6</code>."],
            ul: ["Liste mit Punkten", "<code>ul</code> steht um alle Einträge herum. Die Reihenfolge ist egal."],
            ol: ["Liste mit Nummern", "Der Browser nummeriert von selbst. Nimm sie, wenn die Reihenfolge wichtig ist."],
            li: ["Eintrag einer Liste", "<code>li</code> kommt von list item. Jeder Eintrag bekommt sein eigenes Element."],
            strong: ["Wichtig", "<code>strong</code> macht Wichtiges fett."],
            em: ["Betont", "<code>em</code> betont ein Wort und stellt es schräg."],
          },
          fragen: [["Wo beginnt oder endet eine Liste mit Nummern?", "ol"], ["Wo steht ein einzelner Eintrag einer Liste?", "li"], ["Welches Element macht ein Wort fett?", "strong"], ["Wo steht das Thema der ganzen Seite?", "h1"], ["Was steht um die Liste mit Punkten herum?", "ul"]],
          ende: "Eine neue Zeile machst du mit <code>&lt;br&gt;</code>. Das brauchst du gleich." },
      },
      { art: "web", titel: "Die Sternennacht", min: 14, info: "Aus acht gleichen Absätzen wird eine übersichtliche Einladung.", start: "nacht0", ziel: "nacht1", stufe: 3, dateiname: "sternennacht", bild: "bilder/informatik/i284-w-nacht1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Ab heute hilft dir der Editor: Tippst du ein Start-Tag, ergänzt er das passende End-Tag.",
        ],
        auftraege: [
          {"k": "Überschriften", "t": "Mache aus der ersten Zeile eine <code>h1</code>. Mache aus <b>Das nimmst du mit</b> und <b>So läuft der Abend ab</b> jeweils eine <code>h2</code>.", "p": [{"el": "h1", "genau": 1, "text": "Sternennacht", "m": "Es gibt genau eine <code>h1</code>."}, {"el": "h2", "n": 2, "text": 5, "m": "Es gibt zwei <code>h2</code>."}, {"sauber": true}], "tipp": ["Ändere das Start-Tag und das End-Tag: aus <code>p</code> wird <code>h1</code>.", "<code>&lt;h1&gt;Sternennacht an der Schule&lt;/h1&gt;</code>"]},
          {"k": "Packliste", "t": "Taschenlampe, Decke und warme Jacke werden zu einer Liste mit Punkten. Baue eine <code>&lt;ul&gt;</code> mit drei <code>&lt;li&gt;</code>.", "p": [{"el": "ul > li", "n": 3, "text": 3, "m": "Die Liste hat drei Einträge."}, {"sauber": true}], "tipp": ["Lösche den alten Absatz. Tippe <code>&lt;ul&gt;</code>, drücke Enter und tippe <code>&lt;li&gt;</code>. Der Editor schreibt die End-Tags dazu.", "<pre class=\"code\">&lt;ul&gt;\n  &lt;li&gt;Taschenlampe&lt;/li&gt;\n  &lt;li&gt;Decke&lt;/li&gt;\n  &lt;li&gt;warme Jacke&lt;/li&gt;\n&lt;/ul&gt;</pre>"], "zeig": ["b-ul"]},
          {"k": "Ablauf", "t": "Beim Ablauf ist die Reihenfolge wichtig. Baue daraus eine <code>&lt;ol&gt;</code> mit vier Einträgen.", "p": [{"el": "ol > li", "n": 4, "text": 3, "m": "Die nummerierte Liste hat vier Einträge."}, {"sauber": true}], "tipp": ["Es geht genauso wie bei der Packliste, nur mit <code>ol</code> statt <code>ul</code>. Die Nummern macht der Browser."], "zeig": ["b-ol"]},
          {"k": "Das Wichtigste fett", "t": "Die Uhrzeit <b>19 Uhr</b> übersieht man leicht. Hebe sie mit <code>&lt;strong&gt;</code> hervor.", "p": [{"el": "strong", "text": "^19 Uhr$", "m": "„19 Uhr“ steht in <code>strong</code>."}, {"sauber": true}], "tipp": ["Markiere „19 Uhr“ im Code und klicke links auf den Baustein <code>strong</code>."], "zeig": ["b-strong"]},
          {"k": "Ein Wort betonen", "t": "Im Satz mit dem Wetter soll das Wort <b>nur</b> betont sein. Nimm <code>&lt;em&gt;</code>.", "p": [{"el": "em", "text": "^nur$", "m": "„nur“ steht in <code>em</code>."}, {"sauber": true}], "zeig": ["b-em"]},
          {"k": "Adresse in drei Zeilen", "t": "Schule, Straße und Ort sollen untereinander stehen. Setze dafür zwei <code>&lt;br&gt;</code> und lösche die Kommas.", "p": [{"el": "p br", "n": 2, "m": "In der Adresse stehen zwei <code>br</code>."}, {"sauber": true}], "tipp": ["<code>br</code> hat kein End-Tag. Es steht genau dort, wo die neue Zeile anfangen soll."], "zeig": ["b-br"]},
        ],
      },
      { art: "spiel", titel: "Punkte oder Nummern?", min: 3, name: "justina-sort", wort: "Entscheide", info: "Ist die Reihenfolge wichtig?",
        daten: { wer: "flitz", frage: "Punkte oder Nummern?", nein: "Tausche in Gedanken zwei Einträge. Stimmt die Liste dann noch?", ende: "Reihenfolge egal: <code>ul</code>. Reihenfolge wichtig: <code>ol</code>.",
          gruppen: [["Punkte", '<span class="jw-mal">•<br>•<br>•</span>', "<code>ul</code>, Reihenfolge egal"], ["Nummern", '<span class="jw-mal">1.<br>2.<br>3.</span>', "<code>ol</code>, Reihenfolge wichtig"]],
          karten: [
            ["Zutaten für Käsekuchen", 0, "Ob Quark oder Eier zuerst dastehen, ist egal."],
            ["Schritt für Schritt: So backst du ihn", 1, "Erst rühren, dann backen. Andersherum geht es schief."],
            ["Packliste für den Wandertag", 0, "Hauptsache, am Ende ist alles dabei."],
            ["Weg vom Physiksaal zur Turnhalle", 1, "Vertauschst du zwei Schritte, landest du im Heizungskeller."],
            ["Die Plätze 1 bis 3 beim Käserennen", 1, "Erster ist Erster. Darauf besteht Flitz."],
            ["Deine Hobbys", 0, "Kein Hobby muss vor dem anderen stehen."],
          ] },
      },
      { art: "spiel", titel: "Die Bereiche einer Seite", min: 4, name: "justina-lupe", wort: "Untersuche", info: "Fast alle Webseiten haben dieselben Bereiche. HTML hat dafür eigene Elemente.",
        daten: { wer: "ohrlando", tab: "Mission Käsemond",
          code: `«header|<header>»
  <h1>Mission Käsemond</h1>
  «nav|<nav>» Start Crew Tank «nav|</nav>»
«header|</header>»
«main|<main>»
  «section|<section>» Crew … «section|</section>»
  «section|<section>» Tank … «section|</section>»
«main|</main>»
«footer|<footer>» Weltraum-AG «footer|</footer>»`,
          seite: `<header data-k="header"><h1>Mission Käsemond</h1><nav data-k="nav"><u>Start</u> <u>Crew</u> <u>Tank</u></nav></header><main data-k="main"><section data-k="section"><h2>Crew</h2>Fünf Mäuse</section><section data-k="section"><h2>Tank</h2>Leider leer</section></main><footer data-k="footer">Weltraum-AG</footer>`,
          stil: ".b{display:grid;gap:9px;font:16px/1.4 Poppins,sans-serif}header,footer{padding:6px 12px;border-radius:8px;background:#1c2a5e;color:#fff}h1{font-size:21px;margin:0}nav{width:max-content;padding:0 6px;margin-top:3px}nav u{margin-right:12px}main{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:9px;border-radius:8px;background:#e4edf1}section{padding:6px 10px;border-radius:8px;background:#fff}h2{margin:0;font-size:18px}.an{color:#11181b;background:#ffe15c}",
          teile: {
            header: ["Kopfbereich", "Ganz oben: Name, Logo und oft das Menü."],
            nav: ["Menü", "<code>nav</code> kommt von Navigation. Hier stehen die Links zu den anderen Seiten."],
            main: ["Hauptinhalt", "Deswegen ist man gekommen. Ihn gibt es auf jeder Seite nur einmal."],
            section: ["Abschnitt", "Ein Thema mit eigener Überschrift, wie ein Kapitel."],
            footer: ["Fußbereich", "Ganz unten: Von wem ist die Seite, und wie erreicht man sie?"],
          },
          fragen: [["Wo steht das Menü?", "nav"], ["Welches Element enthält den Hauptinhalt?", "main"], ["Womit trennst du zwei Themen?", "section"], ["Welcher Bereich steht ganz unten?", "footer"]],
          ende: "Ohne CSS sieht man die Bereiche nicht. Aber mein Vorleseprogramm springt damit direkt zum Hauptinhalt!" },
      },
      { art: "web", titel: "Räume die Seite auf", min: 8, info: "Dieselbe Seite bekommt jetzt Bereiche.", start: "nacht1", ziel: "nacht2", stufe: 3, dateiname: "sternennacht", bild: "bilder/informatik/i284-w-nacht2.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Du änderst nicht den Text, sondern legst Elemente um das, was schon da ist.",
        ],
        auftraege: [
          {"k": "Kopfbereich", "t": "Setze <code>&lt;header&gt;</code> vor die <code>h1</code> und <code>&lt;/header&gt;</code> dahinter.", "p": [{"el": "header > h1", "m": "Die Überschrift steckt im <code>header</code>."}, {"sauber": true}], "tipp": ["Tippst du das Start-Tag, erscheint das End-Tag gleich daneben. Schneide es mit Strg+X aus und füge es an der richtigen Stelle mit Strg+V ein."]},
          {"k": "Hauptinhalt und Fuß", "t": "Alles bis zum Satz mit dem Wetter kommt in <code>&lt;main&gt;</code>. Die Adresse kommt danach in <code>&lt;footer&gt;</code>.", "p": [{"el": "main", "genau": 1, "m": "Es gibt genau ein <code>main</code>."}, {"el": "main ol", "m": "Packliste und Ablauf sind im <code>main</code>."}, {"el": "footer", "text": "Sternstraße", "m": "Die Adresse steht im <code>footer</code>."}, {"el": "main footer", "genau": 0, "m": "Der <code>footer</code> steht hinter <code>main</code>, nicht darin."}, {"sauber": true}]},
          {"k": "Zwei Abschnitte", "t": "Packliste und Ablauf sind zwei Themen. Umschließe jedes Thema mit seiner <code>h2</code> mit einem <code>&lt;section&gt;</code>.", "p": [{"el": "main section > h2", "n": 2, "m": "Zwei Abschnitte haben je eine <code>h2</code>."}, {"el": "section ul", "m": "Die Packliste steckt in einem Abschnitt."}, {"el": "section ol", "m": "Der Ablauf steckt in einem Abschnitt."}, {"sauber": true}]},
          {"k": "Ordentlich einrücken", "t": "Wähle <b>Bearbeiten, Code einrücken</b>. Jetzt siehst du auf einen Blick, was worin steckt.", "p": [{"tat": "aufraeumen", "m": "Der Code ist eingerückt."}], "zeig": ["m-bearbeiten"]},
          {"k": "Hör zu", "t": "Klicke über der Vorschau auf den <b>Lautsprecher</b>. Du siehst, was ein Vorleseprogramm einer blinden Person sagt. Wozu braucht sie die Überschriften?", "p": [{"tat": "vorlesen"}], "zeig": ["vorlesen"]},
        ],
      },
      { art: "blatt", titel: "Plane erst, tippe später", bild: "bilder/informatik/i284-ab-3-1.jpg", alt: "Auf dem Arbeitsblatt: Tabelle mit den Zeilen des Wandertags, daneben ist Platz für das Element", min: 5, loesung: "<ul><li>Wandertag zur Burg: h1</li><li>Wir treffen uns …: p, darin 8:15 Uhr mit strong</li><li>Das brauchst du: h2, darunter ul mit drei li</li><li>So kommen wir hin: h2, darunter ol mit drei li</li><li>Bei Fragen …: p, am besten im footer</li></ul><p>Beim Weg ist die Reihenfolge wichtig, beim Packen nicht.</p>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt steht der Text für einen Wandertag. Schreibe neben jede Zeile, welches Element passt.",
        ],
        hilfe: [
          "Der Name der ganzen Seite ist h1. Überschriften über einem Teil sind h2.",
          "Stehen mehrere Dinge in einer Zeile, getrennt durch einen Strich? Dann sind es Einträge einer Liste.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Wie viele <code>h1</code> soll eine Seite haben?", "1~eine~eins~genau eine", "Die h1 nennt das Thema der ganzen Seite."],
          ["Welches Element steht um jeden einzelnen Eintrag einer Liste?", "li~<li>", "li kommt von „list item“, also Listeneintrag."],
          ["Warum nimmt man <code>h2</code> statt einfach fetter Schrift?", ["weil fette Schrift verboten ist", "*weil Suchmaschinen und Vorleseprogramme die Überschrift dann erkennen", "weil die Seite sonst nicht lädt"], "Das Element sagt, was der Text ist. Fett ist nur ein Aussehen."],
        ],
        hilfe: [
          "Die Hauptüberschrift nennt das Thema der ganzen Seite. Wie viele Themen hat eine Seite?",
        ],
      },
      { art: "web", titel: "Dein Rezept", info: "Schreibe ein Rezept für etwas, das du kochen kannst. Ein Butterbrot zählt auch.", zusatz: "Für Schnelle", start: "geruest", stufe: 3, dateiname: "rezept",
        auftraege: [
          {"k": "Titel, Zutaten, Schritte", "t": "Baue eine Überschrift, eine Liste mit mindestens drei Zutaten und eine nummerierte Liste mit mindestens drei Schritten.", "p": [{"el": "h1", "neu": "Überschrift", "text": 3, "m": "Die Überschrift nennt dein Rezept."}, {"el": "ul > li", "n": 3, "text": 2, "m": "Die Zutatenliste hat drei Einträge."}, {"el": "ol > li", "n": 3, "text": 5, "m": "Die Anleitung hat drei Schritte."}, {"sauber": true}]},
          {"k": "Liste in der Liste", "t": "Eine Liste darf in einem <code>&lt;li&gt;</code> einer anderen Liste stecken. Teile einen Eintrag so in Unterpunkte auf.", "p": [{"el": "li > ul > li, li > ol > li", "n": 2, "text": 2, "m": "In einem Eintrag steckt eine zweite Liste."}, {"sauber": true}], "tipp": ["Die innere Liste steht vor dem <code>&lt;/li&gt;</code> des äußeren Eintrags.", "<pre class=\"code\">&lt;li&gt;Für den Belag\n  &lt;ul&gt;\n    &lt;li&gt;Käse&lt;/li&gt;\n    &lt;li&gt;Tomate&lt;/li&gt;\n  &lt;/ul&gt;\n&lt;/li&gt;</pre>"]},
        ],
      },
    ],
  },

  // ---------- 4: Deine Webseite planen ----------
  {
    titel: "Deine Webseite planen", bild: "bilder/informatik/i284-4.svg", figur: FIG + "justina.svg", info: "Ziele, Zielgruppe, Wireframe",
    arbeitsblatt: "IT-2-8-4-04", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "Justina will sofort loslegen. „Halt!“, rufen die anderen. Flitz will schnell ans Ziel, Klecks will es schön, und Ohrlando will es hören. Wer baut, braucht einen Plan. Heute planst du auch deine eigene Webseite. An ihr baust du bis zur letzten Stunde weiter.",
    schritte: [
      { art: "lies", titel: "Vier Ziele", min: 3, figur: " ", info: "Vier Mäuse, vier Wünsche. Jeder davon ist ein Ziel von gutem Webdesign.",
        text: [
          `<div class="jw-tafel quer"><div><img src="${FIG}justina-zeigt.svg" alt="Justina"><b>Inhalt vermitteln</b><span>„Man versteht das Wichtigste sofort.“</span></div><div><img src="${FIG}klecks.svg" alt="Klecks"><b>Corporate Identity</b><span>„Farben, Schrift und Logo passen zusammen. Man erkennt auf jeder Seite, von wem sie ist.“</span></div><div><img src="${FIG}flitz.svg" alt="Flitz"><b>Usability</b><span>„Ich komme ohne Nachdenken ans Ziel. Menü und Links sind dort, wo ich sie erwarte.“</span></div><div><img src="${FIG}ohrlando.svg" alt="Ohrlando"><b>Barrierefreiheit</b><span>„Alle können die Seite nutzen. Auch wer schlecht sieht, nichts hört oder ohne Computermaus arbeitet.“</span></div></div>`,
          "<b>Usability</b> heißt auf Deutsch Benutzerfreundlichkeit. <b>Corporate Identity</b> ist das einheitliche Auftreten einer Firma, einer Schule oder einer Weltraum-AG.",
        ],
        hilfe: [
          "Kurz gesagt: Verstehe ich es? (Inhalt) Erkenne ich es wieder? (Corporate Identity) Finde ich mich zurecht? (Usability) Können es alle nutzen? (Barrierefreiheit)",
        ],
      },
      { art: "spiel", titel: "Welches Ziel ist gemeint?", min: 3, name: "justina-sort", wort: "Entscheide", info: "Jede Maus steht für ihr Ziel. Wer freut sich am meisten?",
        daten: { wer: "kruemel", frage: "Wer freut sich darüber am meisten?", nein: "Der ist das nicht so wichtig. Denk an die vier Wünsche.", ende: "Eine gute Webseite macht alle vier glücklich.",
          gruppen: [["Inhalt", FIG + "justina.svg"], ["Corporate Identity", FIG + "klecks.svg"], ["Usability", FIG + "flitz.svg"], ["Barriere\u00adfreiheit", FIG + "ohrlando.svg"]],
          karten: [
            ["Das Menü ist auf jeder Seite an derselben Stelle.", 2, "Flitz findet es, ohne zu suchen."],
            ["Videos haben Untertitel.", 3, "So versteht sie auch, wer nichts hört."],
            ["Das Wichtigste steht ganz oben.", 0, "Man weiß sofort, worum es geht."],
            ["Alle Seiten benutzen das Blau aus dem Logo.", 1, "Man erkennt überall, von wem die Seite ist."],
            ["Zu jedem Bild gibt es einen Text zum Vorlesen.", 3, "So weiß Ohrlando, was darauf zu sehen ist."],
            ["Ein Klick auf das Logo führt zur Startseite.", 2, "Das erwartet man, denn fast überall ist es so."],
          ] },
      },
      { art: "finde", titel: "Was nervt hier?", min: 4, info: "Klicke auf jede Beschreibung, die ein Problem nennt.", bild: "bilder/informatik/i284-schlecht.svg", alt: "Unübersichtliche Webseite mit greller Farbe, winziger grauer Schrift und blinkender Werbung",
        teile: [
          ["Der Hintergrund ist knallgelb, die Schrift hellgrau.", "Zu wenig Kontrast. Viele können das nicht lesen (Barrierefreiheit)."],
          ["Oben steht der Name der Pizzeria.", ""],
          ["Pink, Gelb, Blau, Lila, Orange und Grün auf einer Seite.", "Nichts passt zusammen (Corporate Identity)."],
          ["Das Menü sitzt mitten im Text.", "Niemand sucht es dort (Usability)."],
          ["Es gibt ein Foto von einer Pizza.", ""],
          ["Die Öffnungszeiten stehen klein ganz unten.", "Das Wichtigste gehört nach oben (Inhalt)."],
          ["Ein Knopf heißt „Hier klicken“.", "Man weiß nicht, was passiert (Usability)."],
        ],
        hilfe: [
          "Fünf Beschreibungen nennen ein Problem, zwei sind ganz normal.",
        ],
      },
      { art: "spiel", titel: "Kannst du das lesen?", min: 5, name: "justina-kontrast", wort: "Probier aus", info: "Der Kontrast sagt, wie stark sich Schrift und Hintergrund unterscheiden. Schwarz auf Weiß hat 21 : 1.",
        hilfe: [
          "Sehr hell mit sehr dunkel ergibt viel Kontrast. Zwei mittlere Farben ergeben wenig.",
          "Zu Weiß passt Dunkelblau oder Dunkelgrün. Zu Gelb passt Schwarz oder Dunkelblau.",
        ],
      },
      { art: "lies", titel: "Was gehört auf deine Seite?", min: 2,
        text: [
          "<b>Thema:</b> etwas, womit du dich auskennst. Ein Hobby, ein Verein, ein Tier, ein Buch, eine Band, ein Reiseziel, Rezepte. Drei Seiten reichen: eine Startseite und zwei weitere.",
          "<b>Zielgruppe:</b> Für wen ist die Seite? Für Grundschulkinder schreibst du anders als für Fachleute.",
          "<b>Das gehört nicht darauf:</b> dein voller Name, deine Adresse, deine Telefonnummer und Fotos von anderen, die nicht zugestimmt haben.",
        ],
        hilfe: [
          "Beispiele: Mein Hund, Skaten in München, Backen für Anfänger, Die besten Brettspiele, Unser Handballverein.",
        ],
      },
      { art: "blatt", titel: "Steckbrief deiner Webseite", bild: "bilder/informatik/i284-ab-4-1.jpg", alt: "Auf dem Arbeitsblatt: Steckbrief mit den Zeilen Thema, Zielgruppe, Inhalt der Seiten, Farben und Schrift", min: 6, loesung: "<p>Beispiel: Thema: Backen. Für wen: alle, die noch nie gebacken haben. Ziel: Sie sollen ein Rezept ausprobieren. Startseite: Was man immer braucht. Seite 2: zwei Rezepte. Seite 3: eigenes Rezept einschicken. Farben: Rot und Creme.</p>", blatt: 1,
        text: [
          "Fülle auf dem Arbeitsblatt den Steckbrief für deine Webseite aus.",
          "Du brauchst ihn in den nächsten Stunden immer wieder. Speichere ihn gut ab.",
        ],
        hilfe: [
          "Schreibe zuerst nur Stichpunkte. Ganze Sätze kommen später auf die Seite.",
          "Keine Idee? Wovon könntest du fünf Minuten erzählen, ohne nachzusehen?",
        ],
      },
      { art: "blatt", titel: "Zeichne einen Wireframe", min: 6, blatt: 2,
        text: [
          "Ein <b>Wireframe</b> (Drahtgerüst) zeigt nur, was wo sitzt. Keine Farben, keine echten Texte, keine schönen Bilder. So kannst du schnell etwas ändern.",
          "<figure class=\"skizze \"><img src=\"bilder/informatik/i284-wireframe.svg\" alt=\"Wireframe einer Startseite für den Computer und daneben für das Handy\"></figure>",
          "Zeichne auf dem Arbeitsblatt deine Startseite, einmal für den Computer und einmal für das Handy.",
        ],
        hilfe: [
          "Ein Bild ist ein Kasten mit einem Kreuz darin, ein Text besteht aus ein paar Strichen.",
          "Auf dem Handy ist kaum Platz nebeneinander. Zeichne dort alles untereinander.",
        ],
      },
      { art: "web", titel: "Leg den Grundstein", min: 11, info: "Diese Webseite gehört dir. Ab jetzt baust du jede Stunde daran weiter.", datei: "meine-seite", start: "mein0", stufe: 4, dateiname: "meine-webseite", stopp: "Öffnen, weiterbauen, speichern: So läuft es ab jetzt in jeder Stunde. Ohne ZIP-Datei ist deine Arbeit weg.", bild: "bilder/informatik/i284-w-beispiel4.jpg", alt: "Beispiel für eine eigene Webseite",
        text: [
          "Schau beim Schreiben auf deinen Steckbrief.",
        ],
        auftraege: [
          {"k": "Titel und Überschrift", "t": "Ersetze <b>Titel deiner Webseite</b> durch dein Thema. Es steht an zwei Stellen: im <code>&lt;title&gt;</code> und in der <code>&lt;h1&gt;</code>.", "p": [{"el": "title", "neu": "Titel deiner Webseite", "text": 3, "seite": "index.html", "m": "Der Titel ist geändert."}, {"el": "h1", "neu": "Titel deiner Webseite", "text": 3, "seite": "index.html", "m": "Die Überschrift ist geändert."}, {"sauber": true}]},
          {"k": "Worum geht es?", "t": "Schreibe in den ersten Absatz ein oder zwei Sätze: Worum geht es, und für wen ist die Seite?", "p": [{"el": "main p", "text": 50, "seite": "index.html", "m": "Der Absatz hat mindestens 50 Zeichen."}, {"sauber": true}]},
          {"k": "Zwei Abschnitte", "t": "Baue im <code>&lt;main&gt;</code> zwei Abschnitte mit <code>&lt;section&gt;</code>. Jeder bekommt eine <code>&lt;h2&gt;</code> und einen Absatz.", "p": [{"el": "main section > h2", "n": 2, "text": 3, "seite": "index.html", "m": "Zwei Abschnitte haben eine Überschrift."}, {"el": "main section p", "n": 2, "text": 10, "seite": "index.html", "m": "In jedem Abschnitt steht ein Absatz."}, {"sauber": true}], "tipp": ["Links bei den Bausteinen gibt es einen fertigen Abschnitt."], "zeig": ["b-section"]},
          {"k": "Eine Liste", "t": "Füge in einem der Abschnitte eine passende Liste mit mindestens drei Einträgen ein.", "p": [{"el": "main li", "n": 3, "text": 2, "seite": "index.html", "m": "Die Liste hat drei Einträge."}, {"sauber": true}], "zeig": ["b-ul"]},
          {"k": "Fußbereich", "t": "Schreibe in den <code>&lt;footer&gt;</code>, von wem die Seite ist. Dein Vorname oder ein Spitzname genügt.", "p": [{"el": "footer p", "neu": "Eine Webseite von …", "text": 6, "seite": "index.html", "m": "Im Fußbereich steht, von wem die Seite ist."}, {"sauber": true}]},
          {"k": "Speichern", "t": "Drücke <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei. Lege sie dorthin, wo du sie nächste Stunde wiederfindest.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Gute Orte sind dein Laufwerk in der Schule, ein USB-Stick oder dein Ordner in der ByCS. Der Ordner Downloads wird auf Schulcomputern oft geleert."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Eine Seite hat hellgraue Schrift auf Weiß. Welches Ziel verfehlt sie vor allem?", ["Corporate Identity", "*Barrierefreiheit"], "Wer nicht gut sieht, kann sie nicht lesen."],
          ["Wie viel Kontrast braucht normaler Text mindestens?", ["2 : 1", "*4,5 : 1", "21 : 1"], "Das verlangen die internationalen Regeln für barrierefreie Webseiten. 21 : 1 ist Schwarz auf Weiß."],
          ["Wozu ist ein Wireframe gut?", ["*Man kann den Aufbau planen, bevor man Code schreibt.", "Er macht die Seite schneller.", "Er schützt vor Viren."], "Ein Strich auf Papier ist schneller geändert als fertiger Code."],
        ],
        hilfe: [
          "Barrierefreiheit heißt: Alle können die Seite benutzen.",
        ],
      },
      { art: "auftrag", titel: "Ein Logo für deine Seite", zusatz: "Für Schnelle",
        liste: [
          "Öffne die <a href=\"werkstatt.html#vektor\" target=\"_blank\" rel=\"noopener\">Vektorwerkstatt</a> und zeichne ein einfaches Logo für deine Webseite.",
          "Nimm höchstens drei Farben aus deinem Steckbrief. Man soll es auch ganz klein noch erkennen.",
          "Wähle <b>Datei, Exportieren</b> und speichere es als SVG. In Kapitel 6 baust du es ein.",
        ],
      },
    ],
  },

  // ---------- 5: Links und Navigation ----------
  {
    titel: "Links und Navigation", bild: "bilder/informatik/i284-5.svg", figur: FIG + "flitz-ruft.svg", info: "Pfade, Menü, gute Linktexte",
    arbeitsblatt: "IT-2-8-4-05", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Für Mäuse ist die Sache klar: Ein Link ist ein Mauseloch. Man schlüpft hinein und kommt woanders wieder heraus. Flitz liebt das! Nur hat die Seite der Mäuse noch kein einziges Loch. Heute verbindest du Seiten miteinander und baust ein Menü.",
    schritte: [
      { art: "spiel", titel: "So entsteht ein Link", min: 3, name: "justina-lupe", wort: "Untersuche", info: "Ein Link hat zwei Seiten: Den Text sieht man, das Ziel steht versteckt im Code.",
        daten: { wer: "flitz", tab: "Mission Käsemond",
          code: `«a|<a» «href|href="crew.html"»«a|>»
  «text|Unsere Crew»
«a|</a>»

<a «fremd|href="https://www.br.de"»>…
<a «sprung|href="#fragen"»>…
<a «mail|href="mailto:ag@example.org"»>…`,
          seite: `<p><a href="#" data-k="a text href">Unsere Crew</a></p><p><a href="#" data-k="fremd">Nachrichten</a> <a href="#" data-k="sprung">Häufige Fragen</a></p><p><a href="#" data-k="mail">Schreib uns</a></p>`,
          stil: "p{margin:14px 0}a{margin-right:14px}",
          teile: {
            a: ["Das Element a", "Damit wird aus einem Text ein Link. a kommt von anchor, auf Deutsch Anker."],
            href: ["Das Ziel", "Im Attribut <code>href</code> steht, wohin es geht. Hier zu einer Seite aus deinem eigenen Projekt."],
            text: ["Der Linktext", "Nur das sieht man, und darauf klickt man."],
            fremd: ["Eine fremde Webseite", "Dafür brauchst du die ganze Adresse mit https://"],
            sprung: ["Eine Stelle auf derselben Seite", "Der Link springt zu dem Element, das <code>id=\"fragen\"</code> hat."],
            mail: ["Eine E-Mail", "<code>mailto:</code> öffnet das E-Mail-Programm."],
          },
          fragen: [["Worauf klicken die Besucher?", "text"], ["Wo steht das Ziel des Links zur Crew?", "href"], ["Welches Ziel ist eine fremde Webseite?", "fremd"], ["Welcher Link bleibt auf derselben Seite?", "sprung"]],
          ende: "Vier Löcher, vier Ziele. Los, wir bauen ein Menü!" },
      },
      { art: "web", titel: "Drei Seiten, ein Menü", min: 13, info: "Die Weltraum-AG hat drei Seiten, aber noch keinen einzigen Link.", start: "links0", ziel: "links1", stufe: 5, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-links1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Links bei „Dateien“ siehst du alle Seiten des Projekts. Zwischen ihnen wechselst du mit einem Klick.",
        ],
        auftraege: [
          {"k": "Der erste Link", "t": "Mache auf der Startseite aus <b>Lerne unser Team kennen</b> einen Link zu <code>team.html</code>.", "p": [{"link": "team.html", "seite": "index.html"}, {"el": "a", "text": "Team kennen", "seite": "index.html", "m": "Der Linktext ist „Lerne unser Team kennen“."}, {"sauber": true}], "tipp": ["Setze das Start-Tag vor den Text und das End-Tag dahinter.", "<code>&lt;p&gt;&lt;a href=\"team.html\"&gt;Lerne unser Team kennen&lt;/a&gt;&lt;/p&gt;</code>"], "zeig": ["b-a"]},
          {"k": "Hin und zurück", "t": "Klicke in der Vorschau auf deinen Link. Baue auf der Seite Team einen Link zurück zu <code>index.html</code>.", "p": [{"tat": "seite:team.html", "m": "Du bist in der Vorschau auf team.html gegangen."}, {"link": "index.html", "seite": "team.html"}, {"sauber": true}], "tipp": ["Der Editor öffnet <code>team.html</code> von selbst, wenn du in der Vorschau auf den Link klickst."]},
          {"k": "Ein Menü für die Startseite", "t": "Baue im <code>&lt;header&gt;</code> der Startseite unter die <code>h1</code> ein <code>&lt;nav&gt;</code> mit einer Liste aus drei Links: Start, Team und Raketen (<code>raketen.html</code>).", "p": [{"el": "header nav a", "n": 3, "seite": "index.html", "m": "Im <code>nav</code> stehen drei Links."}, {"link": "raketen.html", "seite": "index.html"}, {"link": "team.html", "seite": "index.html"}, {"sauber": true}], "tipp": ["Der Baustein <code>nav</code> bringt schon zwei Links mit. Kopiere eine Zeile für den dritten.", "<pre class=\"code\">&lt;nav&gt;\n  &lt;ul&gt;\n    &lt;li&gt;&lt;a href=\"index.html\"&gt;Start&lt;/a&gt;&lt;/li&gt;\n    &lt;li&gt;&lt;a href=\"team.html\"&gt;Team&lt;/a&gt;&lt;/li&gt;\n    &lt;li&gt;&lt;a href=\"raketen.html\"&gt;Raketen&lt;/a&gt;&lt;/li&gt;\n  &lt;/ul&gt;\n&lt;/nav&gt;</pre>"], "zeig": ["b-nav"], "datei": "index.html"},
          {"k": "Dasselbe Menü überall", "t": "Kopiere das ganze <code>&lt;nav&gt;</code> und füge es auf den beiden anderen Seiten an derselben Stelle ein.", "p": [{"el": "header nav a", "n": 3, "alle": true, "m": "Jede Seite hat das Menü mit drei Links."}, {"sauber": true}], "tipp": ["Markiere im Code von <code>&lt;nav&gt;</code> bis <code>&lt;/nav&gt;</code>, dann Strg+C. Öffne links die andere Datei und drücke Strg+V."], "zeig": ["f-team.html", "f-raketen.html"]},
          {"k": "Eine fremde Webseite", "t": "Schreibe auf der Seite Raketen ganz unten im <code>&lt;main&gt;</code> einen Absatz mit einem Link zur Weltraumorganisation ESA: <code>https://www.esa.int</code>", "p": [{"el": "a[href^=\"https://www.esa.int\"]", "text": 6, "seite": "raketen.html", "m": "Der Link zur ESA hat einen Linktext, der das Ziel nennt."}, {"sauber": true}], "tipp": ["Klickst du darauf, bleibt die Vorschau hier und zeigt dir das Ziel an."], "datei": "raketen.html"},
          {"k": "Sprung zur Ariane", "t": "Die Seite Raketen ist lang. Gib der letzten <code>h2</code> das Attribut <code>id=\"ariane\"</code> und setze ganz oben einen Link mit <code>href=\"#ariane\"</code>. Probiere ihn aus.", "p": [{"el": "h2#ariane", "seite": "raketen.html", "m": "Die letzte Überschrift hat die <code>id</code>."}, {"el": "a[href=\"#ariane\"]", "text": 3, "seite": "raketen.html", "m": "Oben steht ein Link zu <code>#ariane</code>."}, {"tat": "anker:ariane", "m": "Du hast in der Vorschau darauf geklickt."}, {"sauber": true}], "tipp": ["Bei der <code>id</code> steht nur der Name, im Link kommt die Raute davor."]},
        ],
      },
      { art: "lies", titel: "Der Weg zur Datei", min: 3,
        text: [
          "Ein <b>relativer</b> Pfad beschreibt den Weg von der Seite, auf der du gerade bist:",
          "<ul><li>gleicher Ordner: <code>team.html</code></li><li>in einen Unterordner hinein: <code>bilder/logo.png</code></li><li>eine Ebene nach oben: <code>../index.html</code></li></ul>",
          "Ein <b>absoluter</b> Pfad nennt die ganze Adresse mit https://. Den brauchst du nur für fremde Seiten.",
          "Schreibe Dateinamen klein, ohne Leerzeichen und ohne Umlaute. Für viele Webserver sind <code>Bild.jpg</code> und <code>bild.jpg</code> zwei verschiedene Dateien.",
        ],
        hilfe: [
          "Stell dir Ordner wie Zimmer vor. ordner/ heißt: Geh in das Zimmer hinein. ../ heißt: Geh hinaus in den Gang.",
        ],
      },
      { art: "spiel", titel: "Finde den Weg", min: 4, name: "justina-wege", wort: "Baue Pfade", info: "Flitz läuft von Datei zu Datei. Sechsmal wartet am Ziel ein Stück Käse.",
        hilfe: [
          "Schau links im Baum: Liegt das Ziel im selben Ordner wie du? Dann genügt der Name.",
          "Bist du in einem Ordner und musst hinaus? Dann beginnt der Pfad mit zwei Punkten und einem Schrägstrich.",
        ],
      },
      { art: "spiel", titel: "Gute Linktexte", min: 2, name: "justina-sort", wort: "Entscheide", info: "Ohrlandos Vorleseprogramm liest auf Wunsch nur die Links einer Seite vor, einen nach dem anderen.",
        daten: { wer: "ohrlando-funkt", frage: "Ich höre nur den Link. Weiß ich, wohin er führt?", nein: "Halte den Rest der Seite in Gedanken zu. Was weißt du dann noch?", ende: "Ein guter Linktext sagt auch ohne den Rest, wohin es geht.",
          gruppen: [["Ja, klar!", FIG + "ohrlando.svg", "guter Linktext"], ["Keine Ahnung!", FIG + "justina-denkt.svg", "schlechter Linktext"]],
          karten: [
            ["Fahrplan der S-Bahn", 0, "Da weiß man genau, was kommt."],
            ["hier", 1, "Wo ist „hier“? Und was ist dort?"],
            ["Mehr", 1, "Mehr wovon? Käse?"],
            ["Anmeldung zum Skikurs", 0, "Ein Klick, und man kann sich anmelden."],
            ["Klick mich!", 1, "Warum? Und was passiert dann?"],
            ["Speiseplan der Mensa", 0, "Das Ziel ist klar."],
          ] },
      },
      { art: "web", titel: "Deine Webseite: drei Seiten", min: 12, info: "Aus einer Seite wird eine richtige Webseite.", datei: "meine-seite", start: "mein0", ersatz: "beispiel4", stufe: 5, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel5.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Zwei neue Seiten", "t": "Klicke bei <b>Dateien</b> auf das Plus und lege die beiden anderen Seiten aus deinem Steckbrief an. Nimm jeweils eine Kopie der Startseite.", "p": [{"gibt": "\\.html$", "n": 3, "m": "Es gibt drei HTML-Dateien."}], "tipp": ["Der Dateiname steht später in der Adresse. Gut sind kurze Namen wie <code>rezepte.html</code>."], "zeig": ["neu-seite"]},
          {"k": "Eigener Inhalt", "t": "Ändere auf beiden neuen Seiten den <code>&lt;title&gt;</code>, die <code>&lt;h1&gt;</code> und den Text im <code>&lt;main&gt;</code>.", "p": [{"verschieden": "title", "n": 3, "m": "Jede Seite hat einen eigenen Titel."}, {"verschieden": "h1", "n": 3, "m": "Jede Seite hat eine eigene Hauptüberschrift."}, {"verschieden": "main", "n": 3, "m": "Jede Seite hat einen eigenen Text."}, {"sauber": true}]},
          {"k": "Ein Menü auf jeder Seite", "t": "Baue in den <code>&lt;header&gt;</code> der Startseite ein <code>&lt;nav&gt;</code> mit Links zu allen drei Seiten. Kopiere es dann auf die anderen beiden.", "p": [{"el": "nav a", "n": 3, "alle": true, "m": "Jede Seite hat ein Menü mit drei Links."}, {"verlinkt": true, "n": 3}, {"sauber": true}], "tipp": ["Baue das Menü zuerst auf der Startseite fertig und probiere es aus. Kopiere es erst dann."], "zeig": ["b-nav"]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "blatt", titel: "Pfade und Seitenbaum", bild: "bilder/informatik/i284-ab-5-1.jpg", alt: "Auf dem Arbeitsblatt: Ordner mit Dateien und eine Tabelle, in die man vier Pfade einträgt", min: 5, loesung: "<ul><li>training.html</li><li>bilder/logo.png</li><li>../index.html</li><li>../bilder/team.jpg</li></ul>", blatt: 1,
        text: [
          "a) Schreibe zu vier Links den richtigen relativen Pfad auf.",
          "b) Zeichne den <b>Seitenbaum</b> deiner Webseite: drei Kästchen mit Dateinamen und Pfeile für die Links.",
        ],
        hilfe: [
          "a) Bist du in index.html, musst du nie nach oben. Bist du im Ordner seiten, brauchst du ../, um herauszukommen.",
          "b) Ein Menü auf jeder Seite bedeutet: Von jedem Kästchen führt ein Pfeil zu jedem anderen.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["In welchem Attribut steht das Ziel eines Links?", "href", "href kommt von „hypertext reference“."],
          ["Du bist in <code>seiten/team.html</code>. Wie kommst du zu <code>index.html</code> eine Ebene höher?", ["index.html", "*../index.html", "seiten/index.html"], "../ geht einen Ordner nach oben."],
          ["Welcher Linktext hilft am meisten?", ["Hier klicken", "Link", "*Trainingszeiten im Winter"], "Er sagt auch ohne den Satz davor, wohin es geht."],
        ],
        hilfe: [
          "../ bedeutet immer: eine Ebene nach oben.",
        ],
      },
      { art: "web", titel: "Ein Abenteuer aus Links", info: "Links können eine Geschichte erzählen, bei der die Leserin entscheidet.", zusatz: "Für Schnelle", start: "abenteuer", stufe: 5, dateiname: "abenteuer", bild: "bilder/informatik/i284-w-abenteuer.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Spiel es einmal durch", "t": "Klicke dich in der Vorschau durch die Geschichte, bis das Licht wieder angeht.", "p": [{"tat": "seite:maschine.html", "m": "Du bist im Maschinenraum angekommen."}]},
          {"k": "Eine neue Szene", "t": "Was kratzt hinter dem Schrank im Labor? Lege eine neue Seite an und verlinke sie vom Labor aus.", "p": [{"gibt": "\\.html$", "n": 5, "m": "Es gibt fünf Seiten."}, {"verlinkt": true, "n": 5}, {"sauber": true}], "tipp": ["Nimm beim Anlegen „Kopie von“. Dann passt das Aussehen schon."], "zeig": ["f-labor.html", "neu-seite"]},
          {"k": "Ein schlechtes Ende", "t": "Baue eine Entscheidung ein, die schiefgeht. Von jedem Ende soll es einen Link zurück zum Anfang geben.", "p": [{"gibt": "\\.html$", "n": 6, "m": "Es gibt sechs Seiten."}, {"verlinkt": true, "n": 6}, {"sauber": true}]},
        ],
      },
    ],
  },

  // ---------- 6: Bilder, Ton und Video ----------
  {
    titel: "Bilder, Ton und Video", bild: "bilder/informatik/i284-6.svg", figur: FIG + "ohrlando.svg", info: "Dateien einbinden, Bildrechte",
    arbeitsblatt: "IT-2-8-4-06", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei, Kopfhörer",
    start: "„Gibt es ein Bild von uns?“, fragt Ohrlando. Er ist blind und der beste Funker der Weltraum-AG. Sein Vorleseprogramm sagt nur: „Bild“. Sonst nichts! Heute bindest du Bilder, Ton und Film so ein, dass alle etwas davon haben. Und du klärst, wem ein Bild eigentlich gehört.",
    schritte: [
      { art: "spiel", titel: "Ein Bild einbinden", min: 4, name: "justina-lupe", wort: "Untersuche", info: "Bilder liegen als eigene Dateien im Projekt. Im HTML steht nur, wo sie sind.",
        daten: { wer: "ohrlando", tab: "Mission Käsemond",
          code: `«figure|<figure>»
  «img|<img»
    «src|src="bilder/crew.svg"»
    «alt|alt="Fünf lachende Mäuse"»«img|>»
  «cap|<figcaption>»
    «cap|Unsere Crew, Bild: Klecks»
  «cap|</figcaption>»
«figure|</figure>»`,
          seite: `<figure data-k="figure" style="margin:0"><img data-k="img src alt" src="${M}crew.svg" alt="Fünf lachende Mäuse" width="230"><figcaption data-k="cap">Unsere Crew, Bild: Klecks</figcaption></figure>`,
          teile: {
            figure: ["Das Element figure", "Es hält Bild und Unterschrift zusammen."],
            img: ["Das Element img", "img kommt von image, auf Deutsch Bild. Es hat kein End-Tag."],
            src: ["Der Weg zur Datei", "src kommt von source, auf Deutsch Quelle. Hier steht der Pfad zum Bild."],
            alt: ["Der Alternativtext", "Er sagt, was zu sehen ist. Mein Programm liest ihn mir vor. Er erscheint auch, wenn das Bild fehlt."],
            cap: ["Die Bildunterschrift", "Hier steht, was das Bild zeigt und von wem es ist."],
          },
          fragen: [["Was liest das Programm Ohrlando vor?", "alt"], ["Wo steht, in welcher Datei das Bild ist?", "src"], ["Was steht unter dem Bild?", "cap"], ["Was hält Bild und Unterschrift zusammen?", "figure"]],
          ende: "Ton und Film funktionieren fast genauso. Sie heißen <code>audio</code> und <code>video</code>." },
      },
      { art: "aufgaben", titel: "Der beste Alternativtext", min: 3,
        aufgaben: [
          ["<img class=\"fragebild\" src=\"bilder/werkstatt/rakete.jpg\" alt=\"Foto zur Aufgabe\">Welcher Alternativtext passt?", ["Bild", "rakete.jpg", "*Rakete steht nachts beleuchtet auf der Startrampe"], "Beschreibe in einem kurzen Satz, was man sieht."],
          ["<img class=\"fragebild\" src=\"bilder/werkstatt/katze.jpg\" alt=\"Foto zur Aufgabe\">Die Seite heißt „Tiere aus dem Tierheim“. Welcher Alternativtext passt?", ["Süß!", "*Getigerte Katze mit grünen Augen schaut nach rechts", "Ein Foto, das ich am Dienstag gemacht habe und das mir gut gefällt"], "Wichtig ist, was zu sehen ist, nicht wie du es findest."],
        ],
        hilfe: [
          "Stell dir vor, du beschreibst das Bild jemandem am Telefon, in einem kurzen Satz.",
        ],
      },
      { art: "web", titel: "Ein Raketenstart zum Anhören", min: 13, info: "Alle Dateien liegen schon im Projekt, sie sind nur noch nicht eingebunden.", start: "medien0", ziel: "medien1", stufe: 6, dateiname: "raketenstart", bild: "bilder/informatik/i284-w-medien1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Schau links in die Ordner <b>bilder</b> und <b>medien</b>.",
        ],
        auftraege: [
          {"k": "Das erste Bild", "t": "Füge im Abschnitt <b>Auf der Startrampe</b> das Bild <code>bilder/rakete.jpg</code> ein und schreibe einen guten Alternativtext.", "p": [{"el": "img[src=\"bilder/rakete.jpg\"]", "m": "Das Bild <code>rakete.jpg</code> ist eingebunden."}, {"bild": true, "m": "Der Alternativtext beschreibt das Bild."}, {"sauber": true}], "tipp": ["Klicke zwischen <code>src=\"\"</code> in die Anführungszeichen. Der Editor schlägt dir die Dateien vor.", "<code>&lt;img src=\"bilder/rakete.jpg\" alt=\"Rakete auf der Startrampe\"&gt;</code>"], "zeig": ["b-img"]},
          {"k": "Bild mit Unterschrift", "t": "Füge bei <b>Das Ziel</b> das Bild <code>bilder/weltall.jpg</code> als <code>&lt;figure&gt;</code> ein. In die <code>&lt;figcaption&gt;</code> kommt <b>Foto: NASA/ESA</b>.", "p": [{"el": "figure img[src=\"bilder/weltall.jpg\"]", "m": "Das Bild steckt in einer <code>figure</code>."}, {"el": "figure figcaption", "text": "NASA", "m": "Die Unterschrift nennt NASA/ESA."}, {"bild": true, "n": 2, "m": "Beide Bilder haben einen Alternativtext."}, {"sauber": true}], "zeig": ["b-figure"]},
          {"k": "Der Countdown als Ton", "t": "Binde bei <b>Der Countdown</b> die Datei <code>medien/countdown.mp3</code> mit <code>&lt;audio&gt;</code> ein. <code>controls</code> zeigt die Knöpfe zum Abspielen. Hör sie dir an.", "p": [{"el": "audio[controls][src=\"medien/countdown.mp3\"]", "m": "Der Ton ist mit <code>controls</code> eingebunden."}, {"tat": "abspielen:audio", "m": "Du hast den Ton abgespielt."}, {"sauber": true}], "tipp": ["<code>&lt;audio src=\"medien/countdown.mp3\" controls&gt;&lt;/audio&gt;</code>"], "zeig": ["b-audio"]},
          {"k": "Der Film", "t": "Binde ganz unten <code>medien/start.mp4</code> mit <code>&lt;video&gt;</code> ein, 480 Pixel breit und mit <code>controls</code>.", "p": [{"el": "video[controls][src=\"medien/start.mp4\"]", "m": "Das Video ist mit <code>controls</code> eingebunden."}, {"el": "video[width=\"480\"]", "m": "Das Video ist 480 Pixel breit."}, {"sauber": true}], "tipp": ["Die Breite steht als Attribut <code>width=\"480\"</code> im Start-Tag, ohne px."], "zeig": ["b-video"]},
          {"k": "Wenn das Bild fehlt", "t": "Schreibe beim ersten Bild absichtlich <code>rakette.jpg</code>. Was zeigt der Browser jetzt? Mach es danach wieder richtig.", "p": [{"tat": "fehler", "m": "Der Dateiname war falsch."}, {"sauber": true, "m": "Alles ist wieder richtig."}], "tipp": ["Statt des Bildes siehst du den Alternativtext. Genau dafür ist er auch da."]},
        ],
      },
      { art: "lies", titel: "Darf ich das Bild verwenden?", min: 3,
        text: [
          "Jedes Foto und jede Zeichnung gehört der Person, die sie gemacht hat. Das regelt das <b>Urheberrecht</b>. Ein Bild aus der Bildersuche darfst du deshalb nicht einfach auf deine Webseite stellen.",
          "<b>Das geht:</b> eigene Fotos und Zeichnungen und Bilder mit einer <b>Creative-Commons-Lizenz</b>. <b>CC0</b> heißt: ohne Bedingungen. Bei <b>CC BY</b> musst du Namen und Lizenz nennen. <b>SA</b> bedeutet: Dein Ergebnis braucht dieselbe Lizenz. <b>NC</b> bedeutet: nicht für Geschäfte.",
          "Sind Menschen zu erkennen, brauchst du außerdem ihre Erlaubnis. Das ist das <b>Recht am eigenen Bild</b>.",
        ],
        hilfe: [
          "Merksatz: Selbst gemacht ist erlaubt. Fremd ist nur mit Erlaubnis oder passender Lizenz erlaubt. Sind Menschen darauf, musst du immer fragen.",
        ],
      },
      { art: "spiel", titel: "Darfst du das?", min: 3, name: "justina-sort", wort: "Entscheide", info: "Darf dieses Bild auf deine Webseite?",
        daten: { wer: "justina-denkt", frage: "Darf das auf deine Webseite?", nein: "Zwei Fragen helfen: Wer hat es gemacht? Wer ist darauf zu sehen?", ende: "Wer es gemacht hat und wer darauf zu sehen ist: Beide müssen einverstanden sein.",
          gruppen: [["Erlaubt", FIG + "justina-jubelt.svg"], ["Nicht erlaubt", FIG + "justina-streng.svg"]],
          karten: [
            ["Dein eigenes Foto von einem Sonnenuntergang", 0, "Selbst gemacht, und niemand ist darauf zu sehen."],
            ["Ein Foto aus der Bildersuche ohne Angaben", 1, "Es gehört jemandem. Gefunden heißt nicht erlaubt."],
            ["Ein Bild mit der Lizenz CC0", 0, "CC0 heißt: ohne Bedingungen."],
            ["Ein CC-BY-Bild, du nennst Namen und Lizenz", 0, "Genau das verlangt die Lizenz."],
            ["Ein Foto deiner Freundin, die das nicht möchte", 1, "Sie hat ein Recht am eigenen Bild."],
            ["Ein Filmplakat, das du abfotografiert hast", 1, "Das Plakat hat jemand anderes gestaltet. Abfotografieren ändert daran nichts."],
          ] },
      },
      { art: "web", titel: "Deine Webseite: Bilder", min: 12, info: "Suche Bilder aus, die etwas zeigen und nicht nur Platz füllen.", datei: "meine-seite", start: "mein0", ersatz: "beispiel5", stufe: 6, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel6.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Bilder holen", "t": "Klicke bei <b>Dateien</b> auf das Bildzeichen. Nimm eigene Bilder oder suche dir welche aus der Sammlung aus. Du brauchst mindestens zwei.", "p": [{"gibt": "^bilder/", "n": 2, "m": "Im Ordner <code>bilder</code> liegen zwei Bilder."}], "tipp": ["Eigene Fotos werden automatisch verkleinert, damit deine Seite schnell lädt."], "zeig": ["neu-bild"]},
          {"k": "Bilder einbauen", "t": "Baue mindestens zwei Bilder ein. Jedes bekommt einen Alternativtext, der beschreibt, was man sieht.", "p": [{"bild": true, "n": 2, "m": "Zwei Bilder haben einen guten Alternativtext und eine passende Datei."}, {"sauber": true}], "tipp": ["Klicke links auf eine Bilddatei und dann auf „In den Code einfügen“."]},
          {"k": "Quelle nennen", "t": "Setze ein Bild in eine <code>&lt;figure&gt;</code>. Schreibe in die <code>&lt;figcaption&gt;</code>, was man sieht und von wem es ist.", "p": [{"el": "figure img", "m": "Ein Bild steckt in einer <code>figure</code>."}, {"el": "figure figcaption", "text": 12, "m": "Die Unterschrift nennt die Quelle."}, {"sauber": true}], "tipp": ["Klicke links auf die Bilddatei. Bei Bildern aus der Sammlung steht dort die Quelle."], "zeig": ["b-figure"]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "blatt", titel: "Bilder und ihre Quellen", bild: "bilder/informatik/i284-ab-6-1.jpg", alt: "Auf dem Arbeitsblatt: Tabelle mit den Spalten Dateiname, Alternativtext, Urheber und Lizenz", min: 4, loesung: "<p>Mögliche Antwort: Sichtbar heißt nicht erlaubt. Jedes Bild hat eine Urheberin oder einen Urheber. Verwenden darfst du es nur mit Erlaubnis oder wenn eine Lizenz es zulässt.</p>", blatt: 1,
        text: [
          "Trage auf dem Arbeitsblatt alle Bilder deiner Webseite ein. So hast du die Quellen immer zur Hand.",
        ],
        hilfe: [
          "Bei Bildern aus der Sammlung steht die Quelle im Fenster, das aufgeht, wenn du links auf die Bilddatei klickst.",
          "Eigene Bilder: Bei „Wer hat es gemacht?“ genügt dein Vorname.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Welches Attribut enthält den Alternativtext?", "alt", "alt steht für „alternative text“."],
          ["Was bewirkt <code>controls</code> bei <code>&lt;audio&gt;</code>?", ["Der Ton startet von selbst.", "*Man sieht die Knöpfe zum Abspielen.", "Der Ton wird lauter."], "Ohne controls ist der Ton auf der Seite nicht zu bedienen."],
          ["Du verwendest ein Bild mit CC BY. Was musst du tun?", ["nichts", "bezahlen", "*Name und Lizenz nennen"], "BY heißt auf Deutsch „von“: Du nennst, von wem es ist."],
        ],
        hilfe: [
          "Der Alternativtext heißt auf Englisch „alternative text“.",
        ],
      },
      { art: "web", titel: "Ein Symbol für den Tab", info: "Kleinigkeiten, an denen man Profis erkennt.", zusatz: "Für Schnelle", start: "medien1", ziel: "medien2", stufe: 6, dateiname: "raketenstart", bild: "bilder/informatik/i284-w-medien2.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Favicon", "t": "Das kleine Bild im Browser-Tab heißt <b>Favicon</b>. Schreibe in den <code>&lt;head&gt;</code>: <code>&lt;link rel=\"icon\" href=\"bilder/saturn.svg\"&gt;</code>", "p": [{"el": "head link[rel=\"icon\"][href=\"bilder/saturn.svg\"]", "m": "Das Favicon ist eingebunden."}, {"sauber": true}], "tipp": ["Schau auf den Tab über der Vorschau."]},
          {"k": "Startbild für den Film", "t": "Gib dem Video ein Startbild: <code>poster=\"bilder/rakete.jpg\"</code>", "p": [{"el": "video[poster=\"bilder/rakete.jpg\"]", "m": "Das Video hat ein Startbild."}, {"sauber": true}]},
          {"k": "Bau es in deine Seite ein", "t": "Öffne danach deine eigene Webseite und gib auch ihr ein Favicon. Das Logo aus der Vektorwerkstatt passt gut."},
        ],
      },
    ],
  },

  // ---------- 7: Tabellen ----------
  {
    titel: "Tabellen", bild: "bilder/informatik/i284-7.svg", figur: FIG + "justina-jubelt.svg", info: "Daten in Zeilen und Spalten",
    arbeitsblatt: "IT-2-8-4-07", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "„Der Mond ist gelb, rund und hat Löcher. Käse auch!“ Für Justina ist die Sache bewiesen. Aber wie zeigt man so einen Beweis auf einen Blick? In einer Tabelle! Heute baust du eine, Zeile für Zeile.",
    schritte: [
      { art: "spiel", titel: "So ist eine Tabelle gebaut", min: 3, name: "justina-lupe", wort: "Untersuche", info: "Eine Tabelle baust du immer Zeile für Zeile.",
        daten: { wer: "justina-jubelt", tab: "Der Beweis",
          code: `«table|<table>»
  «cap|<caption>Der Beweis</caption>»
  «tr|<tr>»
    «th|<th>Mond</th>»
    «th|<th>Käse</th>»
  «tr|</tr>»
  «tr|<tr>»
    «td|<td>gelb</td>»
    «td|<td>auch gelb</td>»
  «tr|</tr>»
«table|</table>»`,
          seite: `<table data-k="table"><caption data-k="cap">Der Beweis</caption><tr data-k="tr"><th data-k="th">Mond</th><th data-k="th">Käse</th></tr><tr data-k="tr"><td data-k="td">gelb</td><td data-k="td">auch gelb</td></tr></table>`,
          stil: "table{margin:14px auto;font-size:20px}td,th{border:2px solid #11181b;padding:8px 18px}caption{padding:4px}",
          teile: {
            table: ["Die ganze Tabelle", "Alles andere steht darin."],
            cap: ["Der Titel", "<code>caption</code> steht direkt hinter <code>&lt;table&gt;</code>."],
            tr: ["Eine Zeile", "<code>tr</code> kommt von table row. Jede Zeile fängt so an und hört so auf."],
            th: ["Eine Kopfzelle", "<code>th</code> kommt von table header. Der Browser macht sie fett."],
            td: ["Eine normale Zelle", "<code>td</code> kommt von table data. Hier stehen die Daten."],
          },
          fragen: [["Wo beginnt oder endet eine Zeile?", "tr"], ["Wo ist eine fette Kopfzelle?", "th"], ["Wo stehen die Daten?", "td"], ["Wo steht der Titel der Tabelle?", "cap"]],
          ende: "Denk an ein Regal: <code>table</code> ist das Regal, <code>tr</code> ein Brett, <code>th</code> und <code>td</code> sind die Fächer." },
      },
      { art: "luecke", titel: "Setze die Tags ein", min: 4, info: "Wähle die richtigen Tags aus.", code: true, text: "[[&lt;table&gt;]]\n  &lt;tr&gt;\n    [[&lt;th&gt;]]Sportart&lt;/th&gt;\n    &lt;th&gt;Spieler&lt;/th&gt;\n  [[&lt;/tr&gt;]]\n  &lt;tr&gt;\n    [[&lt;td&gt;]]Volleyball&lt;/td&gt;\n    &lt;td&gt;6[[&lt;/td&gt;]]\n  &lt;/tr&gt;\n[[&lt;/table&gt;]]",
        hilfe: [
          "Ganz außen steht table. Eine Zeile beginnt mit &lt;tr&gt; und endet mit &lt;/tr&gt;.",
          "Fette Überschriften in der ersten Zeile sind th, normale Zellen sind td.",
        ],
      },
      { art: "web", titel: "Planeten im Vergleich", min: 13, info: "Aus drei Sätzen wird eine Tabelle.", start: "planeten0", ziel: "planeten1", stufe: 7, dateiname: "planeten", bild: "bilder/informatik/i284-w-planeten1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Die Linien der Tabelle kommen aus der Datei <b>style.css</b>. Sie ist schon fertig, du schreibst nur HTML.",
        ],
        auftraege: [
          {"k": "Die Kopfzeile", "t": "Beginne unter den Sätzen eine <code>&lt;table&gt;</code> mit einer Zeile und drei Kopfzellen: <b>Planet</b>, <b>Durchmesser</b>, <b>Umlaufzeit</b>.", "p": [{"el": "table tr:first-child th", "n": 3, "text": 5, "m": "Die erste Zeile hat drei Kopfzellen."}, {"sauber": true}], "tipp": ["Eine Zeile ist <code>tr</code>, eine Kopfzelle ist <code>th</code>.", "<pre class=\"code\">&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Planet&lt;/th&gt;\n    &lt;th&gt;Durchmesser&lt;/th&gt;\n    &lt;th&gt;Umlaufzeit&lt;/th&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</pre>"]},
          {"k": "Drei Planeten", "t": "Ergänze drei Zeilen für Erde, Mars und Jupiter. Die Werte stehen in den Sätzen darüber. Normale Zellen sind <code>&lt;td&gt;</code>.", "p": [{"el": "table tr", "n": 4, "m": "Die Tabelle hat vier Zeilen."}, {"el": "table td, table th", "text": "12.?756", "m": "Der Durchmesser der Erde steht darin."}, {"el": "table td, table th", "text": "4.?331", "m": "Die Umlaufzeit des Jupiter steht darin."}, {"el": "table td, table th", "text": "687", "m": "Die Umlaufzeit des Mars steht darin."}, {"sauber": true}], "tipp": ["Kopiere eine fertige Zeile von <code>&lt;tr&gt;</code> bis <code>&lt;/tr&gt;</code> und ändere nur den Inhalt."], "zeig": ["b-tr"]},
          {"k": "Planetennamen als Kopf", "t": "Die Planetennamen sind die Überschriften ihrer Zeilen. Mache auch aus ihnen <code>&lt;th&gt;</code>.", "p": [{"el": "table tr:not(:first-child) > th:first-child", "n": 3, "m": "Drei Zeilen beginnen mit einer Kopfzelle."}, {"sauber": true}], "tipp": ["Ein Vorleseprogramm sagt dann bei jeder Zahl dazu, zu welchem Planeten sie gehört."]},
          {"k": "Ein Titel für die Tabelle", "t": "Schreibe direkt nach <code>&lt;table&gt;</code> eine <code>&lt;caption&gt;</code>: <b>Drei Planeten im Vergleich</b>.", "p": [{"el": "table > caption:first-child", "text": 8, "m": "Der Titel steht direkt nach <code>&lt;table&gt;</code>."}, {"sauber": true}], "zeig": ["b-caption"]},
          {"k": "Eine Zelle über alle Spalten", "t": "Füge unten eine letzte Zeile mit nur einer Zelle an: <b>Quelle: NASA</b>. Mit <code>colspan=\"3\"</code> reicht sie über drei Spalten.", "p": [{"el": "table tr:last-child > [colspan=\"3\"]", "text": "NASA", "m": "Die letzte Zelle reicht über drei Spalten."}, {"sauber": true}], "tipp": ["<code>&lt;td colspan=\"3\"&gt;Quelle: NASA&lt;/td&gt;</code>"]},
        ],
      },
      { art: "aufgaben", titel: "Lies den Code", min: 3, info: "Stell dir die fertige Tabelle vor.",
        aufgaben: [
          ["<pre class=\"code\">&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Tier&lt;/th&gt;\n    &lt;th&gt;Tempo&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Gepard&lt;/td&gt;\n    &lt;td&gt;110 km/h&lt;/td&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Hase&lt;/td&gt;\n    &lt;td&gt;70 km/h&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</pre>Wie viele Zeilen hat diese Tabelle?", "3~drei", "Zähle die tr: eine Kopfzeile und zwei Zeilen mit Tieren."],
          ["<pre class=\"code\">&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Tier&lt;/th&gt;\n    &lt;th&gt;Tempo&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Gepard&lt;/td&gt;\n    &lt;td&gt;110 km/h&lt;/td&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Hase&lt;/td&gt;\n    &lt;td&gt;70 km/h&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</pre>Welcher Text ist fett gedruckt?", ["*Tier und Tempo", "Gepard und Hase", "110 km/h und 70 km/h"], "Kopfzellen mit th zeigt der Browser fett."],
        ],
        hilfe: [
          "Jedes &lt;tr&gt; beginnt eine neue Zeile.",
        ],
      },
      { art: "spiel", titel: "Tabellen sind für Daten da", min: 3, name: "justina-sort", wort: "Entscheide", info: "Eine Tabelle ist für <b>Daten</b> da, die in Zeilen und Spalten gehören. Wo etwas auf der Seite steht, regelt CSS.",
        daten: { wer: "ohrlando-funkt", frage: "Tabelle oder CSS?", nein: "Könntest du es auch in Excel eintragen? Dann sind es Daten.", ende: "Früher bauten viele ganze Webseiten aus Tabellen. Auf dem Handy war das unlesbar, und mein Programm las alles durcheinander vor.",
          gruppen: [["Tabelle", '<span class="jw-mal gitter"><i></i><i></i><i></i><i></i><i></i><i></i></span>', "Daten in Zeilen und Spalten"], ["CSS", FIG + "klecks.svg", "nur Anordnung"]],
          karten: [
            ["Spielplan der Fußball-AG", 0, "Tag, Gegner, Uhrzeit: Das sind Daten."],
            ["Menü links, Text rechts", 1, "Das ist nur Anordnung."],
            ["Preise im Pausenverkauf", 0, "Ware und Preis, das sind zwei Spalten."],
            ["Drei Bilder nebeneinander", 1, "Das sind keine Daten. Wie es geht, lernst du in Kapitel 12."],
            ["Messwerte aus dem Physiksaal", 0, "Die könntest du genauso in Excel eintragen."],
            ["Logo neben der Überschrift", 1, "Das ist nur Anordnung."],
          ] },
      },
      { art: "blatt", titel: "Vom Papier zum Code", bild: "bilder/informatik/i284-ab-7-1.jpg", alt: "Auf dem Arbeitsblatt: Kleine Tabelle mit Tag und Beginn, darunter leere Zeilen für den Code", min: 5, kontrolle: {"frage": "Wie viele Tags hast du geschrieben? Zähle Start-Tags und End-Tags.", "code": "20"}, loesung: "<pre class=\"code\">&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Tag&lt;/th&gt;\n    &lt;th&gt;Beginn&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Dienstag&lt;/td&gt;\n    &lt;td&gt;16 Uhr&lt;/td&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Freitag&lt;/td&gt;\n    &lt;td&gt;15 Uhr&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</pre>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt siehst du eine kleine Tabelle. Schreibe den Code dazu von Hand auf, ohne Editor.",
        ],
        hilfe: [
          "Beginne mit &lt;table&gt; und schreibe ganz unten &lt;/table&gt;. Dazwischen kommen drei Zeilen (tr).",
          "In der ersten Zeile stehen zwei th, in den anderen je zwei td.",
          "Kontrolle: Zu jedem Start-Tag gehört ein End-Tag. Zähle beide.",
        ],
      },
      { art: "web", titel: "Deine Webseite: eine Tabelle", min: 11, info: "Welche Daten passen zu deinem Thema? Zeiten, Preise, Größen, Punkte, ein Vergleich?", datei: "meine-seite", start: "mein0", ersatz: "beispiel6", stufe: 7, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel7.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Die Tabelle bauen", "t": "Baue auf einer deiner Seiten eine Tabelle mit einer Kopfzeile und mindestens zwei weiteren Zeilen.", "p": [{"el": "table th", "n": 2, "text": 2, "m": "Die Tabelle hat mindestens zwei Kopfzellen."}, {"el": "table tr", "n": 3, "m": "Die Tabelle hat mindestens drei Zeilen."}, {"el": "table td", "n": 4, "text": 1, "m": "In den Zellen stehen Daten."}, {"sauber": true}], "tipp": ["Noch keine Idee? Vergleiche drei Dinge aus deinem Thema: Name, Größe, Preis."], "zeig": ["b-table"]},
          {"k": "Titel dazu", "t": "Gib deiner Tabelle mit <code>&lt;caption&gt;</code> einen Titel.", "p": [{"el": "table > caption", "text": 3, "m": "Die Tabelle hat einen Titel."}, {"sauber": true}], "zeig": ["b-caption"]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Welches Element steht für eine Tabellenzeile?", "tr~<tr>", "tr kommt von „table row“."],
          ["Was macht <code>colspan=\"2\"</code>?", ["*Die Zelle reicht über zwei Spalten.", "Die Tabelle bekommt zwei Spalten.", "Die Schrift wird doppelt so groß."], "col steht für Spalte (column), span für Spannweite."],
          ["Wofür solltest du keine Tabelle nehmen?", ["für einen Spielplan", "für Preise", "*um Menü und Text nebeneinanderzustellen"], "Die Anordnung einer Seite ist Aufgabe von CSS."],
        ],
        hilfe: [
          "tr steht für table row. Row heißt Zeile.",
        ],
      },
      { art: "web", titel: "Stundenplan mit Doppelstunde", info: "Zellen können auch über mehrere Zeilen reichen.", zusatz: "Für Schnelle", start: "stunden0", ziel: "stunden1", stufe: 7, dateiname: "stundenplan", bild: "bilder/informatik/i284-w-stunden1.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Die Doppelstunde", "t": "Sport steht am Montag zweimal da. Gib der ersten Zelle <code>rowspan=\"2\"</code> und lösche die zweite.", "p": [{"el": "td[rowspan=\"2\"]", "text": "Sport", "m": "Sport reicht über zwei Zeilen."}, {"el": "td", "text": "^Sport$", "genau": 1, "m": "Sport steht nur noch einmal da."}, {"sauber": true}], "tipp": ["Bleibt die zweite Zelle stehen, rutscht alles eine Spalte nach rechts."]},
          {"k": "Pause", "t": "Füge eine Zeile <b>Pause</b> ein, die mit <code>colspan</code> über alle vier Spalten reicht.", "p": [{"el": "[colspan=\"4\"]", "text": "Pause", "m": "Die Pause reicht über vier Spalten."}, {"sauber": true}]},
          {"k": "Dein echter Plan", "t": "Ergänze weitere Stunden und Tage, bis es dein eigener Stundenplan ist.", "p": [{"el": "table tr", "n": 5, "m": "Der Plan hat mindestens fünf Zeilen."}, {"sauber": true}]},
        ],
      },
    ],
  },

  // ---------- 8: Formulare ----------
  {
    titel: "Formulare", bild: "bilder/informatik/i284-8.svg", figur: FIG + "kruemel-kaese.svg", info: "Eingabefelder und Datensparsamkeit",
    arbeitsblatt: "IT-2-8-4-08", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "„Und wo kann man hier Käse spenden?“, fragt Krümel. „Ich frage für einen Freund.“ Dafür braucht die Seite ein Formular. Heute baust du eines und überlegst, welche Fragen es stellen darf. Kater Ex hat da nämlich ganz eigene Ideen …",
    schritte: [
      { art: "spiel", titel: "Fragen stellen mit HTML", min: 3, name: "justina-lupe", wort: "Untersuche", info: "Zu jedem Eingabefeld gehört eine Beschriftung.",
        daten: { wer: "kruemel", tab: "Käse spenden",
          code: `«form|<form>»
  «label|<label» «paar|for="sorte"»«label|>»
    «label|Welcher Käse?»
  «label|</label>»
  «input|<input» «type|type="text"»
    «paar|id="sorte"» «name|name="sorte"»«input|>»
  «knopf|<button>Spenden</button>»
«form|</form>»`,
          seite: `<div data-k="form" style="padding:8px"><label for="sorte" data-k="label paar">Welcher Käse?</label><br><input id="sorte" data-k="input type name paar"><br><button type="button" data-k="knopf">Spenden</button></div>`,
          stil: "label,input,button{font:18px/1.4 Poppins,sans-serif}input{width:90%;margin:6px 0 12px;padding:5px 10px}button{padding:5px 18px}",
          teile: {
            form: ["Das Formular", "Es steht um alle Felder und den Knopf herum."],
            label: ["Die Beschriftung", "Sie sagt, was man eintragen soll. Ohrlandos Programm liest sie vor."],
            paar: ["for und id", "Sie müssen gleich sein. Dann gehört die Beschriftung fest zum Feld, und ein Klick darauf setzt den Cursor hinein."],
            input: ["Das Eingabefeld", "input hat kein End-Tag."],
            type: ["Die Art des Feldes", "Was soll man eintragen? Es gibt text, email, number, date, checkbox und radio."],
            name: ["Der Name der Antwort", "Unter diesem Namen wird sie abgeschickt."],
            knopf: ["Der Knopf", "Ein Klick darauf schickt das Formular ab."],
          },
          fragen: [["Was verbindet Beschriftung und Feld?", "paar"], ["Wo stellst du ein, dass man nur eine Zahl eintippen kann?", "type"], ["Was liest man neben dem Feld?", "label"], ["Womit schickt man das Formular ab?", "knopf"]],
          ende: "Es gibt noch mehr Felder: <code>select</code> ist eine Auswahlliste, <code>textarea</code> ein großes Textfeld." },
      },
      { art: "web", titel: "Anmeldung zur Sternennacht", min: 14, info: "Die Weltraum-AG will wissen, wer kommt.", start: "form0", ziel: "form1", stufe: 8, dateiname: "anmeldung", bild: "bilder/informatik/i284-w-form1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Das Aussehen ist wieder fertig. Du ergänzt die Felder im Formular, immer <b>vor</b> dem Knopf „Anmelden“.",
        ],
        auftraege: [
          {"k": "Der Vorname", "t": "Baue ein Textfeld mit der Beschriftung <b>Vorname</b>. <code>for</code> und <code>id</code> bekommen beide den Wert <code>vorname</code>.", "p": [{"label": "form input[type=\"text\"]", "m": "Zum Textfeld gehört eine Beschriftung (<code>for</code> und <code>id</code> sind gleich)."}, {"el": "form input[type=\"text\"][name]", "m": "Das Feld hat ein Attribut <code>name</code>."}, {"sauber": true}], "tipp": ["Klicke im Code in die leere Stelle vor <code>&lt;button&gt;</code>. Der Baustein <code>input</code> bringt Beschriftung und Feld mit.", "<pre class=\"code\">&lt;label for=\"vorname\"&gt;Vorname&lt;/label&gt;\n&lt;input type=\"text\" id=\"vorname\" name=\"vorname\"&gt;</pre>"], "zeig": ["b-input"]},
          {"k": "E-Mail und Anzahl", "t": "Ergänze ein Feld für die <b>E-Mail</b> (<code>type=\"email\"</code>) und eines für die <b>Zahl der Gäste</b> (<code>type=\"number\"</code>, <code>min=\"1\"</code>, <code>max=\"5\"</code>).", "p": [{"label": "form input[type=\"email\"]", "m": "Das E-Mail-Feld ist beschriftet."}, {"label": "form input[type=\"number\"]", "m": "Das Zahlenfeld ist beschriftet."}, {"el": "input[type=\"number\"][min][max]", "m": "Das Zahlenfeld hat <code>min</code> und <code>max</code>."}, {"sauber": true}], "tipp": ["Kopiere die zwei Zeilen vom Vornamen. Ändere dann vier Dinge: for, id, name und type."]},
          {"k": "Auswahlliste", "t": "Was möchten die Gäste trinken? Baue eine <code>&lt;select&gt;</code> mit mindestens drei <code>&lt;option&gt;</code>.", "p": [{"label": "form select", "m": "Die Auswahlliste ist beschriftet."}, {"el": "form select > option", "n": 3, "text": 2, "m": "Es gibt drei Möglichkeiten."}, {"sauber": true}], "zeig": ["b-select"]},
          {"k": "Kästchen zum Ankreuzen", "t": "Ergänze ein Kästchen mit dem Text <b>Ich bringe ein Fernglas mit</b>.", "p": [{"label": "form input[type=\"checkbox\"]", "m": "Das Kästchen hat eine Beschriftung."}, {"sauber": true}], "tipp": ["Beim Kästchen steckt das Feld im <code>label</code>. Dann braucht man kein <code>for</code>."], "zeig": ["b-checkbox"]},
          {"k": "Pflichtfelder", "t": "Vorname und E-Mail müssen ausgefüllt sein. Schreibe in beide Start-Tags das Attribut <code>required</code>.", "p": [{"el": "input[required]", "n": 2, "m": "Zwei Felder haben <code>required</code>."}, {"sauber": true}], "tipp": ["<code>required</code> braucht keinen Wert. Es steht einfach im Start-Tag."]},
          {"k": "Ausprobieren", "t": "Klicke in der Vorschau auf <b>Anmelden</b>, ohne etwas auszufüllen. Fülle das Formular dann aus und schicke es ab. Was würde der Server bekommen?", "p": [{"tat": "absenden"}], "tipp": ["Verschickt wird hier nichts. Du siehst nur, was ankäme: links der <code>name</code>, rechts der Wert."]},
        ],
      },
      { art: "spiel", titel: "Welches Feld passt?", min: 3, name: "justina-paare", wort: "Verbinde", info: "Mit dem richtigen Typ hilft der Browser beim Ausfüllen: mit einem Kalender, einem Ziffernblock oder einem Kästchen.",
        daten: { wer: "kruemel", sagt: "Welches Feld passt zu welcher Frage?", ende: "Jetzt kann ich endlich Käse spenden lassen!",
          paare: [
            ["Geburtstag", '<code>type="date"</code>', "date heißt Datum. Der Browser zeigt einen Kalender."],
            ["E-Mail-Adresse", '<code>type="email"</code>', "Der Browser prüft, ob ein @ darin steht."],
            ["Zahl der Gäste", '<code>type="number"</code>', "number heißt Zahl."],
            ["„Ja, ich komme“", '<code>type="checkbox"</code>', "Ein Kästchen kann man an- und abhaken."],
            ["Eine von drei Antworten", '<code>type="radio"</code>', "Nur eine kann gewählt sein, wie bei den Sendertasten eines alten Radios."],
            ["Eine lange Nachricht", "<code>textarea</code>", "Darin hat viel Text Platz."],
          ] },
      },
      { art: "lies", titel: "Nur fragen, was du brauchst", min: 3,
        text: [
          "Name, Geburtstag, Adresse: Das sind <b>personenbezogene Daten</b>. Wer sie sammelt, muss sich an die Datenschutz-Grundverordnung (DSGVO) halten. Dazu gehört die <b>Datensparsamkeit</b>: Du darfst nur fragen, was du für deinen Zweck wirklich brauchst.",
          "Überlege bei jedem Feld: Wozu brauche ich das? Geht es auch ohne? Und sag dazu, was mit den Antworten passiert.",
          "Eine Seite, die nur aus HTML besteht, kann Antworten nicht selbst empfangen. Dafür braucht man ein Programm auf einem <b>Server</b>.",
        ],
        hilfe: [
          "Personenbezogen ist alles, woran man eine Person erkennt. Frage nur danach, wenn du ohne diese Angabe nicht weiterkommst.",
        ],
      },
      { art: "finde", titel: "Zu neugierig", min: 3, info: "Kater Ex verlost einen Käse-Gutschein. Der Gewinn kommt per E-Mail. Klicke jedes Feld an, das für die Verlosung nicht nötig ist.", bild: FIG + "kater-ex.svg", alt: "Kater Ex hält ein Blatt in den Pfoten und grinst",
        teile: [
          ["E-Mail-Adresse", ""],
          ["Wo ist dein Mauseloch?", "Der Gutschein kommt per E-Mail. Die Adresse braucht er dafür nicht."],
          ["Vorname", ""],
          ["Wann bist du allein zu Hause?", "Das geht ihn nichts an. Und es ist gefährlich, so etwas zu verraten!"],
          ["Welchen Käse magst du am liebsten?", ""],
          ["Geburtsdatum mit Uhrzeit", "Für eine Altersgrenze genügt ein Kästchen „Ich bin mindestens 12“."],
          ["Religion", "Das hat mit Käse nichts zu tun. Solche Daten sind besonders geschützt."],
        ],
        hilfe: [
          "Er muss den Gewinner nur erreichen und wissen, welchen Käse er mag. Alles andere ist zu viel. Es sind vier Felder.",
        ],
      },
      { art: "blatt", titel: "Entwirf ein Formular", bild: "bilder/informatik/i284-ab-8-1.jpg", alt: "Auf dem Arbeitsblatt: Tabelle mit den Spalten Frage, Art des Felds und Wozu brauchst du das?", min: 4, loesung: "<p>Beispiel Kuchenverkauf: Vorname (text, damit wir dich ansprechen können), Welcher Kuchen? (text, damit nicht alle dasselbe bringen), Ist Nuss drin? (checkbox, wegen Allergien). Weggelassen: Adresse, denn niemand kommt zu dir nach Hause.</p>", blatt: 1,
        text: [
          "Plane auf dem Arbeitsblatt ein Formular mit höchstens fünf Fragen. Begründe jede.",
        ],
        hilfe: [
          "Ideen: Kuchenverkauf, Turnier, Lesenacht, Filmabend, Ausflug.",
          "Kannst du die dritte Spalte nicht ausfüllen, streiche die Frage.",
        ],
      },
      { art: "web", titel: "Deine Webseite: Mitmachen", min: 11, info: "Ein Kontaktformular, eine Umfrage oder eine Bestellung: Was passt zu deinem Thema?", datei: "meine-seite", start: "mein0", ersatz: "beispiel7", stufe: 8, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel8.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Das Formular", "t": "Baue auf einer deiner Seiten ein <code>&lt;form&gt;</code> mit mindestens drei beschrifteten Feldern und einem Knopf.", "p": [{"label": "form input:not([type=\"submit\"]), form select, form textarea", "n": 3, "m": "Drei Felder haben eine Beschriftung."}, {"el": "form button, form input[type=\"submit\"]", "m": "Es gibt einen Knopf zum Abschicken."}, {"sauber": true}], "tipp": ["Nimm mindestens zwei verschiedene Arten von Feldern. So ist das Formular angenehmer auszufüllen."], "zeig": ["b-form"]},
          {"k": "Ein Pflichtfeld", "t": "Mache das wichtigste Feld mit <code>required</code> zum Pflichtfeld und probiere das Formular aus.", "p": [{"el": "form [required]", "m": "Ein Feld ist Pflicht."}, {"tat": "absenden"}, {"sauber": true}]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Ein Klick auf die Beschriftung setzt den Cursor ins Feld. Welche zwei Attribute müssen dafür gleich sein?", ["name und type", "*for und id", "min und max"], "for steht im label, id im Feld."],
          ["Was bewirkt <code>required</code>?", ["*Das Feld muss ausgefüllt werden.", "Das Feld wird rot.", "Das Feld ist gesperrt."], "Der Browser schickt das Formular sonst nicht ab."],
          ["Du willst wissen, wie viele Leute zum Grillen kommen. Welche Frage ist unnötig?", ["Wie viele kommt ihr?", "*Wo wohnst du?", "Isst du Fleisch?"], "Die Adresse brauchst du für die Planung nicht."],
        ],
        hilfe: [
          "for im label, id im Feld: Diese beiden bilden das Paar.",
        ],
      },
      { art: "web", titel: "Ein Planeten-Quiz", info: "Mit Auswahlknöpfen und aufklappbaren Lösungen.", zusatz: "Für Schnelle", start: "quiz0", stufe: 8, dateiname: "quiz", bild: "bilder/informatik/i284-w-quiz0.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Probier es aus", "t": "Klicke in der Vorschau auf eine Antwort und dann auf <b>Lösung</b>. Schau im Code nach, warum man nur eine Antwort wählen kann. Schicke das Quiz ab.", "p": [{"tat": "absenden"}], "tipp": ["Alle drei Knöpfe haben denselben <code>name</code>. Dadurch gehören sie zusammen."]},
          {"k": "Zwei weitere Fragen", "t": "Kopiere die erste Frage und mache daraus zwei neue. Jede Frage braucht einen eigenen <code>name</code>, zum Beispiel <code>frage2</code>.", "p": [{"el": "fieldset", "n": 3, "m": "Es gibt drei Fragen."}, {"el": "input[type=\"radio\"][name]", "n": 9, "m": "Neun Antworten sind da."}, {"el": "[name=\"frage2\"]", "n": 2, "m": "Die zweite Frage heißt <code>frage2</code>."}, {"el": "[name=\"frage3\"]", "n": 2, "m": "Die dritte Frage heißt <code>frage3</code>."}, {"sauber": true}]},
          {"k": "Lösungen zum Aufklappen", "t": "<code>&lt;details&gt;</code> klappt auf, <code>&lt;summary&gt;</code> ist der Text zum Anklicken. Gib auch den neuen Fragen eine Lösung.", "p": [{"el": "details > summary", "n": 3, "text": 3, "m": "Drei Lösungen lassen sich aufklappen."}, {"sauber": true}]},
        ],
      },
    ],
  },

  // ---------- 9: CSS: Farben und Schrift ----------
  {
    titel: "CSS: Farben und Schrift", bild: "bilder/informatik/i284-9.svg", figur: FIG + "klecks.svg", info: "Stilvorlagen und Regeln",
    arbeitsblatt: "IT-2-8-4-09", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "„Schwarz auf Weiß? Das ist keine Webseite, das ist eine graue Maus!“ Klecks hat den Pinsel schon in der Pfote. Und das Beste: Er muss nicht jede Seite einzeln anmalen. Mit CSS genügt eine einzige Datei für alle.",
    schritte: [
      { art: "spiel", titel: "Ein Inhalt, vier Gesichter", min: 3, name: "justina-schichten", wort: "Probier aus", info: "Dasselbe HTML mit vier verschiedenen Stilvorlagen.", daten: { art: "stile" } },
      { art: "spiel", titel: "So ist eine Regel gebaut", min: 5, name: "justina-lupe", wort: "Untersuche", info: "CSS besteht aus Regeln. Alle stehen zusammen in einer Datei, der Stilvorlage.",
        daten: { wer: "klecks", datei: "style.css", tab: "Mission Käsemond",
          code: `«kommentar|/* Hier streicht Klecks */»
«sel|h1» «klammer|{»
  «attr|color»«dp|:» «wert|crimson»«semi|;»
  «attr|font-size»«dp|:» «wert|40px»«semi|;»
«klammer|}»`,
          seite: `<h1 data-k="sel attr wert klammer">Mission Käsemond</h1><p>Der Mond ist aus Käse.</p>`,
          stil: "h1{color:crimson;font-size:33px}",
          teile: {
            sel: ["Selektor", "Er sagt, für welche Elemente die Regel gilt. Hier für alle <code>h1</code>."],
            klammer: ["Geschweifte Klammern", "Was dazwischen steht, gehört zu dieser Regel."],
            attr: ["Attribut", "Was soll sich ändern? Hier die Schriftfarbe und die Schriftgröße."],
            dp: ["Doppelpunkt", "Er steht zwischen Attribut und Wert."],
            wert: ["Attributwert", "Und wie soll es werden? <code>crimson</code> ist ein kräftiges Rot, <code>40px</code> sind 40 Pixel."],
            semi: ["Semikolon", "Damit endet jede Angabe. Fehlt es, klebt die nächste Zeile daran fest."],
            kommentar: ["Kommentar", "Den überspringt der Browser. Er ist nur für Menschen da. Und für Mäuse."],
          },
          fragen: [["Wo steht, für welche Elemente die Regel gilt?", "sel"], ["Womit endet jede Angabe?", "semi"], ["Wo ist ein Attribut?", "attr"], ["Wo ist ein Attributwert?", "wert"], ["Was überspringt der Browser?", "kommentar"]],
          ende: "Lies die Regel als Satz: Alle h1 bekommen die Farbe Crimson und die Schriftgröße 40 Pixel." },
      },
      { art: "web", titel: "Farbe für die Weltraum-AG", min: 13, info: "Du legst eine Stilvorlage an und verbindest sie mit den Seiten.", start: "css0", ziel: "css1", stufe: 9, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-css1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Drei Seiten, noch ohne Aussehen. Am Ende genügt eine Änderung, und alle drei sehen anders aus.",
        ],
        auftraege: [
          {"k": "Eine Stilvorlage anlegen", "t": "Wähle <b>Datei, Neue Stilvorlage (CSS)</b> und nenne sie <code>style.css</code>. Schreibe in die erste Zeile einen Kommentar: <code>/* Farben der Weltraum-AG */</code>", "p": [{"gibt": "style.css", "m": "Die Datei <code>style.css</code> gibt es."}, {"code": "/\\*[^*]*\\w[\\s\\S]*?\\*/", "css": true, "m": "In <code>style.css</code> steht ein Kommentar."}], "tipp": ["In CSS beginnt ein Kommentar mit <code>/*</code> und endet mit <code>*/</code>. Der Browser überspringt ihn."], "zeig": ["m-datei"]},
          {"k": "Verbinden", "t": "Schreibe in den <code>&lt;head&gt;</code> der Startseite: <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>", "p": [{"el": "head link[rel=\"stylesheet\"][href=\"style.css\"]", "seite": "index.html", "m": "Die Startseite ist mit <code>style.css</code> verbunden."}, {"sauber": true}], "tipp": ["Links bei „Dateien“ kommst du zurück zu <code>index.html</code>. Den Baustein <code>link</code> findest du darunter."], "zeig": ["f-index.html", "b-link"]},
          {"k": "Hintergrund und Schriftfarbe", "t": "Schreibe in <code>style.css</code> eine Regel für <code>body</code>: <code>background-color</code> ist <code>#123a7a</code>, <code>color</code> ist <code>white</code>.", "p": [{"stil": "body", "eig": "background-color", "ist": "#123a7a", "seite": "index.html", "m": "Der Hintergrund ist <code>#123a7a</code>."}, {"stil": "body", "eig": "color", "ist": "white", "seite": "index.html", "m": "Die Schrift ist weiß."}, {"sauber": true}], "tipp": ["Jede Angabe steht in einer eigenen Zeile und endet mit einem Semikolon.", "<pre class=\"code\">body {\n  background-color: #123a7a;\n  color: white;\n}</pre>"], "zeig": ["f-style.css", "b-{ }"]},
          {"k": "Die Überschrift", "t": "Gib der <code>h1</code> die Farbe <code>#ffe14d</code> und die Schriftgröße <code>44px</code>.", "p": [{"stil": "h1", "eig": "color", "ist": "#ffe14d", "seite": "index.html", "m": "Die Überschrift ist gelb."}, {"stil": "h1", "eig": "font-size", "ist": "44px", "seite": "index.html", "m": "Sie ist 44 Pixel groß."}, {"sauber": true}], "tipp": ["Schreibe eine neue Regel unter die erste, also hinter die geschlossene Klammer."]},
          {"k": "Eine andere Schrift", "t": "Ergänze in der Regel für <code>body</code>: <code>font-family: Verdana, sans-serif</code> und <code>line-height: 1.6</code>.", "p": [{"stil": "body", "eig": "font-family", "ist": "verdana, sans-serif", "seite": "index.html", "m": "Die Schrift ist Verdana, ersatzweise eine serifenlose."}, {"regel": "body", "eig": "line-height", "m": "Der Zeilenabstand ist eingestellt."}, {"sauber": true}], "tipp": ["Hat ein Gerät Verdana nicht, nimmt es die nächste Schrift in der Liste. <code>sans-serif</code> heißt: irgendeine Schrift ohne Füßchen (Serifen)."]},
          {"k": "Links, die man lesen kann", "t": "Blaue Links sieht man auf dunkelblauem Hintergrund kaum. Schreibe eine Regel für <code>a</code> mit der Farbe <code>skyblue</code>.", "p": [{"stil": "nav a", "eig": "color", "ist": "skyblue", "seite": "index.html", "m": "Die Links sind hellblau."}, {"sauber": true}]},
          {"k": "Alle Seiten auf einmal", "t": "Setze <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code> auch in <code>team.html</code> und <code>raketen.html</code>. Ändere dann eine Farbe und sieh auf allen Seiten nach.", "p": [{"el": "head link[rel=\"stylesheet\"][href=\"style.css\"]", "alle": true, "m": "Alle drei Seiten sind verbunden."}, {"sauber": true}]},
        ],
      },
      { art: "spiel", titel: "Farben als Code", min: 4, name: "justina-farben", wort: "Misch Farben", info: "Jede Farbe hat einen Code aus sechs Zeichen: je zwei für Rot, Grün und Blau.",
        hilfe: [
          "ff ist die größte Zahl, 00 die kleinste.",
          "Gelb entsteht aus viel Rot und viel Grün, ohne Blau.",
          "Sind alle drei gleich, wird es Schwarz, Grau oder Weiß.",
        ],
      },
      { art: "blatt", titel: "Regeln schreiben", bild: "bilder/informatik/i284-ab-9-1.jpg", alt: "Auf dem Arbeitsblatt: Drei Aufgaben: eine Regel schreiben, Farbcodes verbinden, zwei Fehler finden", min: 4, loesung: "<p>a) <code>h2 { color: green; font-size: 28px; }</code></p><p>b) #ff0000 Rot, #ffffff Weiß, #ffff00 Gelb, #000000 Schwarz</p><p>c) Statt = gehört ein Doppelpunkt hin, und am Ende fehlt die geschweifte Klammer.</p>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt schreibst du eine Regel von Hand, liest Farbcodes und findest zwei Fehler.",
        ],
        hilfe: [
          "a) Beginne mit h2 und einer geschweiften Klammer. Es kommen zwei Zeilen hinein: color und font-size.",
          "b) Das erste Paar ist Rot, das zweite Grün, das dritte Blau. Alles voll ergibt Weiß.",
          "c) Vergleiche Zeichen für Zeichen mit einer richtigen Regel.",
        ],
      },
      { art: "web", titel: "Deine Webseite: Stilvorlage", min: 12, info: "Schau auf deinen Steckbrief: Welche Farben und welche Schrift hast du geplant?", datei: "meine-seite", start: "mein0", ersatz: "beispiel8", stufe: 9, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel9.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Stilvorlage verbinden", "t": "Lege <code>style.css</code> an und verbinde alle deine Seiten damit.", "p": [{"gibt": "style.css", "m": "Die Datei <code>style.css</code> gibt es."}, {"el": "head link[rel=\"stylesheet\"][href=\"style.css\"]", "alle": true, "m": "Alle Seiten sind verbunden."}, {"sauber": true}], "zeig": ["m-datei"]},
          {"k": "Farben und Schrift", "t": "Schreibe eine Regel für <code>body</code> mit Hintergrundfarbe, Schriftfarbe und Schriftart.", "p": [{"regel": "body", "eig": ["background-color"], "m": "Die Hintergrundfarbe ist festgelegt."}, {"regel": "body", "eig": ["color"], "m": "Die Schriftfarbe ist festgelegt."}, {"regel": "body", "eig": ["font-family"], "m": "Die Schriftart ist festgelegt."}, {"sauber": true}]},
          {"k": "Überschriften", "t": "Gib <code>h1</code> und <code>h2</code> eine eigene Farbe. Achte auf genug Kontrast: Mit <b>Testen, Seite testen</b> kannst du ihn messen.", "p": [{"regel": "h1", "eig": "color", "m": "Die <code>h1</code> hat eine Farbe."}, {"regel": "h2", "eig": "color", "m": "Die <code>h2</code> hat eine Farbe."}, {"test": "kontrast", "m": "Überall ist der Kontrast groß genug."}, {"sauber": true}], "tipp": ["Zu wenig Kontrast? Mache die dunklere Farbe noch dunkler oder die hellere noch heller."], "zeig": ["m-testen"]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Womit endet jede Angabe in einer CSS-Regel?", ["mit einem Komma", "*mit einem Semikolon", "mit einem Punkt"], "Zum Beispiel color: red;"],
          ["Welche Farbe hat der Code #0000ff?", "Blau", "Rot 00, Grün 00, Blau ff: nur Blau leuchtet."],
          ["Warum schreibt man CSS in eine eigene Datei?", ["weil HTML keine Farben kennt", "*weil eine Änderung dann für alle Seiten gilt", "weil die Datei sonst zu groß wird"], "Das spart viel Arbeit und sorgt dafür, dass alle Seiten zusammenpassen."],
        ],
        hilfe: [
          "Bei #0000ff ist nur das letzte Paar voll. Welche Farbe war das?",
        ],
      },
      { art: "web", titel: "Zwei Gesichter", info: "Dieselbe Seite, ein ganz anderes Aussehen.", zusatz: "Für Schnelle", start: "css1", stufe: 9, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-css1.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Ein zweiter Stil", "t": "Lege eine zweite Stilvorlage <code>tag.css</code> an: heller Hintergrund, dunkle Schrift, eine andere Schriftart. Ändere kein Zeichen in <code>style.css</code>.", "p": [{"gibt": "tag.css", "m": "Die Datei <code>tag.css</code> gibt es."}, {"code": "body\\s*\\{[^}]*background-color[^}]*\\}", "seite": "tag.css", "m": "Sie enthält eine Regel für <code>body</code> mit Hintergrundfarbe."}, {"code": "font-family", "seite": "tag.css", "m": "Sie legt eine Schriftart fest."}, {"sauber": true}]},
          {"k": "Umschalten", "t": "Ersetze auf der Startseite im <code>&lt;link&gt;</code> die Datei <code>style.css</code> durch <code>tag.css</code>. Ein Wort genügt, und alles sieht anders aus.", "p": [{"el": "link[rel=\"stylesheet\"][href=\"tag.css\"]", "seite": "index.html", "m": "Die Startseite benutzt <code>tag.css</code>."}, {"test": "kontrast", "m": "Der Kontrast ist groß genug."}, {"sauber": true}]},
        ],
      },
    ],
  },

  // ---------- 10: Klassen und Selektoren ----------
  {
    titel: "Klassen und Selektoren", bild: "bilder/informatik/i284-10.svg", figur: FIG + "klecks-denkt.svg", info: "Genau treffen, einheitlich gestalten",
    arbeitsblatt: "IT-2-8-4-10", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Klecks hat alles angemalt. Wirklich alles! Jetzt ist sogar „Katzen haben keinen Zutritt!“ so hübsch wie der Rest, und keiner beachtet es. Heute lernst du, genau die Stellen zu treffen, die du meinst. Ohrlando funkt dir die Ziele.",
    schritte: [
      { art: "spiel", titel: "Genau treffen", min: 4, name: "justina-lupe", wort: "Untersuche", info: "Bisher galt eine Regel für alle Elemente einer Art. Es geht auch genauer.",
        daten: { wer: "klecks", datei: "style.css", tab: "Mission Käsemond",
          code: `«klasse|.wichtig» { color: crimson; }

«id|#justina» { color: teal; }

«bereich|nav a» { color: black; }

«mehrere|h1, h2» { color: navy; }

«hover|a:hover» { color: orange; }`,
          seite: `<nav><a href="#" data-k="bereich hover">Start</a> <a href="#" data-k="bereich hover">Crew</a></nav><h1 data-k="mehrere">Mission Käsemond</h1><p data-k="klasse" class="wichtig">Keine Katzen!</p><h2 data-k="mehrere">Die Crew</h2><ul><li data-k="id" class="j">Justina, Obermaus</li><li>Flitz</li></ul><p data-k="klasse" class="wichtig">Käse nicht naschen!</p><p>Mehr im <a href="#" data-k="hover">Logbuch</a>.</p>`,
          stil: ".b{font-size:16px}nav a{color:#000;margin-right:14px}h1,h2{color:navy}h1{font-size:24px;margin:4px 0}h2{font-size:19px;margin:4px 0}p,ul{margin:0 0 5px}.wichtig{color:crimson}.j{color:teal}p,li,h1,h2{width:max-content}",
          teile: {
            klasse: ["Klasse", "Im HTML steht <code>class=\"wichtig\"</code>, im CSS kommt ein Punkt davor. Eine Klasse ist wie ein Trikot: Viele können es tragen."],
            id: ["id", "Im HTML steht <code>id=\"justina\"</code>, im CSS kommt eine Raute davor. Jede id gibt es auf einer Seite nur einmal. Justina ja auch."],
            bereich: ["Element in einem Bereich", "Trifft nur Links, die in <code>nav</code> stecken. Der Link im Text bleibt, wie er ist."],
            mehrere: ["Mehrere auf einmal", "Das Komma heißt „und auch“. Die Regel gilt für <code>h1</code> und für <code>h2</code>."],
            hover: ["Wenn der Mauszeiger kommt", "<code>a:hover</code> gilt nur, solange der Zeiger auf einem Link steht."],
          },
          fragen: [["Welcher Selektor trifft genau ein Element?", "id"], ["Welcher trifft nur die Links im Menü?", "bereich"], ["Welcher trifft alles mit der Klasse „wichtig“?", "klasse"], ["Welcher trifft zwei Arten von Überschriften?", "mehrere"]],
          ende: "Punkt für Klasse, Raute für id, Leerzeichen für „darin“, Komma für „und auch“." },
      },
      { art: "spiel", titel: "Weltraum-Radar", min: 6, name: "justina-radar", wort: "Schreib Selektoren", info: "Schreibe einen Selektor, der genau die gestrichelten Elemente trifft.",
        hilfe: [
          "Punkt für Klasse, Raute für id, Leerzeichen für „irgendwo darin“, Komma für „und auch“.",
          "Der Knopf „Tipp“ hilft dir bei jedem Signal einzeln.",
        ],
      },
      { art: "web", titel: "Termine und ein Menü", min: 12, info: "Nicht alles soll gleich aussehen.", start: "klassen0", ziel: "klassen1", stufe: 10, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-klassen1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Du brauchst zwei Dateien: Die Klasse kommt ins HTML, die Regel in <b>style.css</b>.",
        ],
        auftraege: [
          {"k": "Eine Klasse vergeben", "t": "Auf der Startseite stehen zwei Absätze mit Terminen. Gib beiden <code>class=\"termin\"</code>.", "p": [{"el": "p.termin", "n": 2, "seite": "index.html", "m": "Zwei Absätze haben die Klasse <code>termin</code>."}, {"sauber": true}], "tipp": ["<code>&lt;p class=\"termin\"&gt;Mittwoch, 14 Uhr: …&lt;/p&gt;</code>"], "datei": "index.html"},
          {"k": "Die Klasse gestalten", "t": "Schreibe in <code>style.css</code> eine Regel für <code>.termin</code>: Hintergrund <code>#ffe14d</code>, Schrift <code>#123a7a</code>.", "p": [{"stil": ".termin", "eig": "background-color", "ist": "#ffe14d", "seite": "index.html", "m": "Die Termine haben einen gelben Hintergrund."}, {"stil": ".termin", "eig": "color", "ist": "#123a7a", "seite": "index.html", "m": "Ihre Schrift ist dunkelblau."}, {"sauber": true}], "tipp": ["Vergiss den Punkt vor <code>termin</code> nicht."], "zeig": ["f-style.css", "b-.klasse"]},
          {"k": "Nur die Links im Menü", "t": "Die Links im Menü sollen weiß und ohne Unterstreichung sein. Der Link im Text bleibt, wie er ist. Der Selektor heißt <code>nav a</code>.", "p": [{"stil": "nav a", "eig": "color", "ist": "white", "seite": "index.html", "m": "Die Links im Menü sind weiß."}, {"stil": "nav a", "eig": "text-decoration-line", "ist": "none", "seite": "index.html", "m": "Sie sind nicht unterstrichen."}, {"stil": "main a", "eig": "text-decoration-line", "ist": "underline", "seite": "index.html", "m": "Der Link im Text ist weiter unterstrichen."}, {"sauber": true}], "tipp": ["<pre class=\"code\">nav a {\n  color: white;\n  text-decoration: none;\n}</pre>"]},
          {"k": "Wenn die Maus kommt", "t": "Mit <code>nav a:hover</code> reagiert der Link auf die Maus. Gib ihm dafür eine andere Farbe und probiere es aus.", "p": [{"regel": "nav a:hover", "min": 1, "m": "Es gibt eine Regel für <code>nav a:hover</code>."}, {"sauber": true}], "zeig": ["b-:hover"]},
          {"k": "Zwei auf einmal", "t": "<code>h1</code> und <code>h2</code> sollen beide die Schrift <code>Georgia, serif</code> bekommen. Schreibe dafür nur eine einzige Regel.", "p": [{"regel": "h1, h2", "eig": "font-family", "m": "Eine Regel gilt für <code>h1, h2</code>."}, {"stil": "h2", "eig": "font-family", "ist": "georgia, serif", "seite": "index.html", "m": "Die <code>h2</code> hat die neue Schrift."}, {"sauber": true}]},
        ],
      },
      { art: "spiel", titel: "Wer gewinnt? Die Kaskade", min: 5, name: "justina-duell", wort: "Regel-Duell", info: "Die <b>Kaskade</b>, das C in CSS: Die genauere Regel gewinnt, also id vor Klasse vor Element. Sind beide gleich genau, gewinnt die untere.",
        daten: {
          stil: "p,h2{font-size:24px;font-weight:700;margin:12px 0}a{font-size:24px;font-weight:700}",
          runden: [
            ["<p>Der Tank ist leer.</p>", ["p", "color", "royalblue"], ["p", "color", "green"], 1, "Beide Selektoren sind gleich genau. Dann gilt die untere Regel."],
            ['<p class="wichtig">Keine Katzen!</p>', [".wichtig", "color", "crimson"], ["p", "color", "royalblue"], 0, "Eine Klasse ist genauer als ein Element. Da hilft es nichts, weiter unten zu stehen."],
            ['<p id="chefin" class="crew">Justina</p>', ["#chefin", "color", "purple"], [".crew", "color", "teal"], 0, "Eine id ist genauer als eine Klasse."],
            ['<nav><a href="crew.html">Crew</a></nav>', ["nav a", "color", "green"], ["a", "color", "orangered"], 0, "<code>nav a</code> sagt mehr als <code>a</code>. Also ist es genauer."],
            ["<h2>Neu: Testflug!</h2>", ["h1, h2", "color", "purple"], ["h2", "color", "teal"], 1, "Beide sind gleich genau, denn das Komma macht eine Regel nicht genauer. Also gilt die untere."],
            ["<p>Heute ab 20 Uhr</p>", ["p", "color", "crimson"], ["body", "color", "navy"], 0, "Der Absatz <b>erbt</b> die Farbe von <code>body</code> nur. Eine Regel für das Element selbst geht immer vor."],
          ],
          ende: "Erst zählt, wie genau ein Selektor ist. Bei Gleichstand gilt die untere Regel." },
      },
      { art: "blatt", titel: "Dein Style-Guide", bild: "bilder/informatik/i284-ab-10-1.jpg", alt: "Auf dem Arbeitsblatt: Tabelle für Farben und Schriften der eigenen Webseite", min: 4, loesung: "<p>Beispiel: Hauptfarbe #a3262a für Überschriften und Links, Hervorheben #ffe08a für Hinweise, Hintergrund #fff6e9, Schrift Verdana, sans-serif.</p>", blatt: 1,
        text: [
          "Lege auf dem Arbeitsblatt fest, welche Farben und Schriften auf <b>allen</b> deinen Seiten gelten. Danach hältst du dich daran.",
        ],
        hilfe: [
          "Öffne deine style.css. Dort stehen deine Farben und Schriften schon. Schreibe sie ab und überlege, ob sie zusammenpassen.",
          "Zwei Farben und eine Schrift reichen völlig.",
        ],
      },
      { art: "web", titel: "Deine Webseite: ein eigener Stil", min: 11, info: "Dein Style-Guide wird zu CSS.", datei: "meine-seite", start: "mein0", ersatz: "beispiel9", stufe: 10, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel10.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Eine Klasse für Wichtiges", "t": "Denk dir eine Klasse aus, zum Beispiel <code>wichtig</code>. Vergib sie an mindestens zwei Stellen und gestalte sie in <code>style.css</code>.", "p": [{"el": "[class]", "summe": 2, "m": "Mindestens zwei Elemente haben eine Klasse."}, {"regel": "^\\.[a-z][\\w-]*$", "muster": true, "min": 1, "m": "In <code>style.css</code> gibt es eine Regel für eine Klasse."}, {"sauber": true}], "tipp": ["Gute Namen sagen, was etwas ist, nicht wie es aussieht: <code>wichtig</code> statt <code>gelb</code>."], "zeig": ["b-class"]},
          {"k": "Das Menü", "t": "Gestalte die Links im Menü mit <code>nav a</code> und <code>nav a:hover</code>.", "p": [{"regel": "nav a", "min": 1, "m": "Es gibt eine Regel für <code>nav a</code>."}, {"regel": "nav a:hover", "min": 1, "m": "Es gibt eine Regel für <code>nav a:hover</code>."}, {"test": "kontrast", "m": "Der Kontrast ist überall groß genug."}, {"sauber": true}]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Wie heißt der Selektor für die Klasse „tipp“?", ".tipp", "Klassen beginnen im CSS mit einem Punkt."],
          ["Wie oft darf dieselbe id auf einer Seite vorkommen?", "1~einmal~ein Mal~nur einmal", "Sie bezeichnet genau ein Element."],
          ["Was trifft <code>main li</code>?", ["alle Elemente main und alle li", "*nur die li, die in main stecken", "nur das erste li"], "Das Leerzeichen bedeutet: irgendwo darin."],
        ],
        hilfe: [
          "Im HTML steht class=\"tipp\" ohne Punkt. Im CSS brauchst du den Punkt.",
        ],
      },
      { art: "web", titel: "Selektoren für Profis", info: "Tabellen mit Streifen, Links mit Köpfchen.", zusatz: "Für Schnelle", start: "profi0", ziel: "profi1", stufe: 10, dateiname: "startliste", bild: "bilder/informatik/i284-w-profi1.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Jede zweite Zeile", "t": "<code>tr:nth-child(even)</code> trifft jede gerade Zeile. Gib ihr einen hellblauen Hintergrund.", "p": [{"regel": "tr:nth-child(even)", "eig": ["background-color"], "m": "Die geraden Zeilen haben eine Hintergrundfarbe."}, {"sauber": true}], "zeig": ["f-style.css"]},
          {"k": "Die erste Spalte fett", "t": "<code>td:first-child</code> trifft jede Zelle, die als Erste in ihrer Zeile steht. Mache sie fett.", "p": [{"stil": "td:first-child", "eig": "font-weight", "min": 600, "m": "Die Platzierung ist fett."}, {"stil": "td:nth-child(2)", "eig": "font-weight", "max": 500, "m": "Die anderen Zellen sind es nicht."}, {"sauber": true}], "tipp": ["<code>font-weight: bold;</code>"]},
          {"k": "Fremde Links erkennen", "t": "<code>a[href^=\"https\"]</code> trifft alle Links, deren Adresse mit https beginnt. Gib ihnen eine eigene Farbe.", "p": [{"regel": "a[href^=\"https\"]", "eig": ["color"], "m": "Fremde Links haben eine eigene Farbe."}, {"sauber": true}]},
        ],
      },
    ],
  },

  // ---------- 11: Das Box-Modell ----------
  {
    titel: "Das Box-Modell", bild: "bilder/informatik/i284-11.svg", figur: FIG + "klecks.svg", info: "Innenabstand, Rahmen, Außenabstand",
    arbeitsblatt: "IT-2-8-4-11", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "„Alles klebt aneinander! Kann hier bitte jemand lüften?“ Klecks bekommt auf der Webseite keine Luft mehr. Für den Browser ist jedes Element eine rechteckige Box. Heute bestimmst du, wie viel Platz in ihr und um sie herum ist. Geübt wird an einer Käseschachtel.",
    schritte: [
      { art: "spiel", titel: "Eine Box zum Anfassen", min: 5, name: "justina-box", wort: "Probier aus", info: "Pack ein Stück Käse ein. Vier Regler bestimmen, wie die Schachtel aussieht.",
        hilfe: [
          "Lass den Regler los, dann wird geprüft. Feiner geht es mit den Pfeiltasten.",
          "Für 300 px: Breite + zweimal Polster + zweimal Karton. Zwei Polster und zwei Kartons sind zusammen schon 80 px.",
        ],
      },
      { art: "spiel", titel: "Alles ist eine Box", min: 3, name: "justina-lupe", wort: "Untersuche", info: "So steht die Käseschachtel in der Stilvorlage. Achte darauf, was in der Vorschau aufleuchtet.",
        daten: { wer: "klecks", datei: "style.css", tab: "Käseregal",
          code: `.schachtel {
  «breite|width: 150px;»
  «padding|padding: 20px;»
  «border|border: 6px solid brown;»
  «margin|margin-bottom: 24px;»
  «farbe|background: gold;»
}`,
          seite: `<div class="schachtel"><span>Emmentaler</span></div><div class="schachtel"><span>Gouda</span></div>`,
          stil: `.b{padding:14px 22px}.schachtel{box-sizing:content-box;width:150px;padding:20px;border:6px solid brown;margin-bottom:24px;background:gold}span{display:block;font:700 18px/1.4 Poppins,sans-serif}.b[data-an=breite] span{background:#7cc4ff}.b[data-an=padding] .schachtel{box-shadow:inset 0 0 0 20px #7ed06a}.b[data-an=border] .schachtel{border-color:#ff3b6b}.b[data-an=margin] .schachtel{box-shadow:0 24px 0 #ffa25e}.b[data-an=farbe] .schachtel{background:#ffb000}`,
          teile: {
            breite: ["Inhalt", "So breit ist nur der Inhalt, ohne Polster und Rahmen."],
            padding: ["Innenabstand", "Das Polster zwischen Inhalt und Rahmen, rundherum."],
            border: ["Rahmen", "Drei Angaben: Dicke, Art und Farbe. <code>solid</code> heißt durchgezogen."],
            margin: ["Außenabstand", "Der Platz bis zur nächsten Box, hier nur unten. Ohne <code>-bottom</code> gilt er rundherum."],
            farbe: ["Hintergrund", "Die Farbe füllt Inhalt und Innenabstand. Den Außenabstand füllt sie nicht."],
          },
          fragen: [["Welche Zeile macht Platz zwischen Text und Rahmen?", "padding"], ["Welche Zeile schiebt die nächste Box weg?", "margin"], ["In welcher Zeile stehen Dicke, Art und Farbe des Rahmens?", "border"]],
          ende: "padding ist Platz innen, margin ist Platz außen. Der Rahmen steht dazwischen." },
      },
      { art: "aufgaben", titel: "Rechne mit Boxen", min: 4, info: "Die Breite in CSS meint zunächst nur den Inhalt.",
        aufgaben: [
          ["Eine Box hat width 200 px, padding 20 px und border 5 px. Wie breit ist sie von Rahmen zu Rahmen?", "250~250 px", "200 + 2 · 20 + 2 · 5 = 250. Links und rechts zählen beide."],
          ["Dazu kommt margin 10 px. Wie viel Platz braucht die Box insgesamt in der Breite?", "270~270 px", "250 + 2 · 10 = 270."],
          ["Eine Box soll von Rahmen zu Rahmen 400 px breit sein. padding ist 30 px, border 10 px. Wie groß muss width sein?", "320~320 px", "400 − 2 · 30 − 2 · 10 = 320."],
        ],
        hilfe: [
          "Jeder Abstand kommt zweimal vor: links und rechts.",
          "Schreibe es untereinander: width, zweimal padding, zweimal border.",
        ],
      },
      { art: "web", titel: "Karten für drei Planeten", min: 13, info: "Aus drei Textblöcken werden drei Karten.", start: "box0", ziel: "box1", stufe: 11, zeig: "style.css", dateiname: "planeten", bild: "bilder/informatik/i284-w-box1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Das HTML ist fertig. Du arbeitest nur in <b>style.css</b>.",
        ],
        auftraege: [
          {"k": "Luft nach innen", "t": "Der Text klebt am Rand der weißen Karten. Gib <code>.karte</code> ein <code>padding</code> von <code>20px</code>.", "p": [{"stil": ".karte", "eig": "padding-left", "ist": "20px", "m": "Der Innenabstand ist 20 px."}, {"stil": ".karte", "eig": "padding-top", "ist": "20px", "m": "Er gilt auf allen Seiten."}, {"sauber": true}], "tipp": ["Die Regel für <code>.karte</code> gibt es schon. Schreibe eine neue Zeile hinein."], "zeig": ["b-padding"], "datei": "style.css"},
          {"k": "Ein Rahmen", "t": "Gib den Karten einen Rahmen, 4 Pixel dick, in Gelb: <code>border: 4px solid #ffe14d</code>.", "p": [{"stil": ".karte", "eig": "border-top-width", "ist": "4px", "m": "Der Rahmen ist 4 px dick."}, {"stil": ".karte", "eig": "border-top-color", "ist": "#ffe14d", "m": "Er ist gelb."}, {"sauber": true}], "tipp": ["Drei Angaben hintereinander: Dicke, Art der Linie, Farbe. <code>solid</code> heißt durchgezogen. Probiere auch <code>dashed</code> und <code>dotted</code>."], "zeig": ["b-border"]},
          {"k": "Runde Ecken und Abstand", "t": "Runde die Ecken mit <code>border-radius</code> ab und trenne die Karten mit <code>margin-bottom: 24px</code>.", "p": [{"stil": ".karte", "eig": "border-top-left-radius", "min": 6, "m": "Die Ecken sind rund."}, {"stil": ".karte", "eig": "margin-bottom", "ist": "24px", "m": "Unter jeder Karte sind 24 px Platz."}, {"sauber": true}], "zeig": ["b-border-radius", "b-margin"]},
          {"k": "Nicht zu breit", "t": "Lange Zeilen sind anstrengend zu lesen. Schreibe eine Regel für <code>main</code> mit <code>max-width: 700px</code>.", "p": [{"stil": "main", "eig": "max-width", "ist": "700px", "m": "<code>main</code> ist höchstens 700 px breit."}, {"sauber": true}], "tipp": ["Siehst du keinen Unterschied? Dann ist deine Vorschau schmaler. Klicke auf das Zeichen für den Computer."], "zeig": ["b-max-width", "g-monitor"]},
          {"k": "In die Mitte", "t": "Ergänze in der Regel für <code>main</code>: <code>margin: 0 auto</code>. Oben und unten kein Abstand, links und rechts gleich viel.", "p": [{"stil": "main", "eig": "margin-left", "min": 100, "breit": 1000, "m": "Links ist so viel Platz wie rechts."}, {"stil": "main", "eig": "margin-right", "min": 100, "breit": 1000, "m": "Die Seite sitzt in der Mitte."}, {"sauber": true}], "zeig": ["g-monitor"]},
        ],
      },
      { art: "blatt", titel: "Beschrifte und rechne", bild: "bilder/informatik/i284-ab-11-1.jpg", alt: "Auf dem Arbeitsblatt: Box mit vier farbigen Schichten, nummeriert von 1 bis 4", min: 5, kontrolle: {"frage": "Wie viel Platz braucht die Box aus b) insgesamt?", "code": "354"}, loesung: "<p>a) 1 margin, 2 border, 3 padding, 4 Inhalt</p><p>b) 300 + 2 · 15 + 2 · 2 = 334 px, mit Außenabstand 334 + 2 · 10 = 354 px</p><p>c) margin, zum Beispiel margin-bottom: 20px;</p>", blatt: 1,
        text: [
          "Beschrifte auf dem Arbeitsblatt die vier Schichten einer Box und rechne zwei Breiten aus.",
        ],
        hilfe: [
          "a) Von außen nach innen: margin, border, padding, Inhalt.",
          "b) 300 + zweimal 15 + zweimal 2. Für den ganzen Platz kommt noch zweimal 10 dazu.",
        ],
      },
      { art: "web", titel: "Deine Webseite: Luft und Ordnung", min: 11, info: "Mit genug Platz wirkt jede Seite gleich viel ruhiger.", datei: "meine-seite", start: "mein0", ersatz: "beispiel10", stufe: 11, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel11.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Seitenbreite und Mitte", "t": "Begrenze die Breite deiner Seite mit <code>max-width</code> und setze sie mit <code>margin: 0 auto</code> in die Mitte. Ein innerer Abstand links und rechts tut auch gut.", "p": [{"oder": [{"stil": "main", "eig": "max-width", "min": 300}, {"stil": "body", "eig": "max-width", "min": 300}], "m": "Die Seite hat eine größte Breite."}, {"oder": [{"stil": "main", "eig": "margin-left", "min": 20, "breit": 1200}, {"stil": "body", "eig": "margin-left", "min": 20, "breit": 1200}], "m": "Sie steht in der Mitte."}, {"sauber": true}], "zeig": ["b-max-width", "b-margin"]},
          {"k": "Ein Kasten mit Rahmen", "t": "Mache aus einer Klasse oder aus <code>section</code> einen Kasten: mit <code>padding</code>, <code>border</code> und runden Ecken.", "p": [{"code": "\\{[^}]*\\bpadding[^}]*\\}", "css": true, "m": "Eine Regel enthält <code>padding</code>."}, {"code": "\\{[^}]*\\bborder\\s*:[^}]*\\}", "css": true, "m": "Eine Regel enthält <code>border</code>."}, {"code": "\\{[^}]*\\bborder-radius\\s*:[^}]*\\}", "css": true, "m": "Eine Regel enthält <code>border-radius</code>."}, {"sauber": true}]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Welches Attribut macht Platz zwischen Text und Rahmen?", "padding", "padding ist der Innenabstand."],
          ["Welches Attribut schiebt zwei Boxen auseinander?", "margin", "margin ist der Außenabstand."],
          ["Was bedeutet <code>border: 2px dotted red</code>?", ["*ein gepunkteter roter Rahmen, 2 Pixel dick", "zwei rote Punkte", "ein roter Rahmen mit 2 Pixeln Abstand"], "Dicke, Art, Farbe."],
        ],
        hilfe: [
          "Innen heißt padding, außen heißt margin.",
        ],
      },
      { art: "web", titel: "Zeichnen mit Boxen", info: "Aus einer Box wird ein Planet.", zusatz: "Für Schnelle", start: "kunst0", ziel: "kunst1", stufe: 11, zeig: "style.css", dateiname: "kunst", bild: "bilder/informatik/i284-w-kunst1.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Vom Quadrat zum Kreis", "t": "Setze bei <code>.planet</code> den Wert <code>border-radius: 50%</code>.", "p": [{"stil": ".planet", "eig": "border-top-left-radius", "ist": "50%", "m": "Der Planet ist rund."}, {"sauber": true}], "datei": "style.css"},
          {"k": "Ring und Leuchten", "t": "Gib dem Planeten einen dicken Rahmen und einen Schein: <code>box-shadow: 0 0 40px orange</code>.", "p": [{"stil": ".planet", "eig": "border-top-width", "min": 3, "m": "Der Planet hat einen Rahmen."}, {"stil": ".planet", "eig": "box-shadow", "anders": "none", "m": "Er leuchtet."}, {"sauber": true}], "tipp": ["Die ersten beiden Nullen sind die Verschiebung, 40px ist die Weichheit."]},
          {"k": "Ein Mond", "t": "Ergänze im HTML <code>&lt;div class=\"mond\"&gt;&lt;/div&gt;</code> und gestalte ihn: klein, rund, hell und mit <code>margin-left</code> zur Seite geschoben.", "p": [{"el": ".mond", "m": "Es gibt einen Mond."}, {"stil": ".mond", "eig": "border-top-left-radius", "ist": "50%", "m": "Er ist rund."}, {"stil": ".mond", "eig": "margin-left", "min": 30, "m": "Er steht nicht ganz links."}, {"sauber": true}]},
          {"k": "Deine Erfindung", "t": "Baue etwas Eigenes: ein Gesicht, eine Rakete, ein Haus. Jede Box ist ein Bauteil."},
        ],
      },
    ],
  },

  // ---------- 12: Layout mit Flexbox und Grid ----------
  {
    titel: "Layout mit Flexbox und Grid", bild: "bilder/informatik/i284-12.svg", figur: FIG + "flitz.svg", info: "Nebeneinander statt untereinander",
    arbeitsblatt: "IT-2-8-4-12", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Flitz scrollt. Und scrollt. Und scrollt. „Geht das nicht nebeneinander?“ Doch! Ohne Hilfe stapelt der Browser alles untereinander. Heute lernst du zwei Werkzeuge kennen, mit denen du Menüs in eine Reihe und Karten in ein Raster bringst.",
    schritte: [
      { art: "spiel", titel: "Raketen parken", min: 6, name: "justina-parken", wort: "Probier aus", info: "Flexbox ordnet alles in einem Element an. Hier sind es Raketen auf dem Startplatz.",
        hilfe: [
          "justify-content verschiebt in Richtung der Reihe, align-items quer dazu.",
          "flex-start ist der Anfang, center die Mitte, flex-end das Ende.",
          "space-between: Die erste Rakete klebt am Anfang, die letzte am Ende.",
        ],
      },
      { art: "spiel", titel: "Flexbox und Grid", min: 4, name: "justina-lupe", wort: "Untersuche", info: "Flexbox ist gut für Menüs und Kopfzeilen, Grid für Karten und Bilder.",
        daten: { wer: "flitz-ruft", datei: "style.css", tab: "Mission Käsemond",
          code: `«ziel|nav ul» {
  «flex|display: flex;»
  «luecke|gap: 24px;»
}

«ziel|.karten» {
  «grid|display: grid;»
  «fr|grid-template-columns:»
    «fr|1fr 1fr 1fr;»
  «luecke|gap: 12px;»
}`,
          seite: `<nav><ul><li>Start</li><li>Crew</li><li>Tank</li></ul></nav><div class="karten"><i>Flitz</i><i>Klecks</i><i>Justina</i><i>Krümel</i><i>Ohrlando</i></div>`,
          stil: `.b{font:700 15px/1.4 Poppins,sans-serif}nav ul{display:flex;gap:24px;margin:0 0 18px;padding:0;list-style:none}li,i{font-style:normal;padding:8px 0;border-radius:8px;background:#1c2a5e;color:#fff;text-align:center}li{padding:6px 12px}.karten{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}i{padding:18px 0;background:#ffd23f;color:#11181b;font-size:13.5px}.b[data-an=flex] ul,.b[data-an=grid] .karten,.b[data-an=ziel] ul,.b[data-an=ziel] .karten{outline:4px solid #ff3b6b;outline-offset:3px;border-radius:6px}.b[data-an=luecke] ul,.b[data-an=luecke] .karten{background:#ff9fb8}.b[data-an=luecke] li,.b[data-an=luecke] i{border-radius:0}.b[data-an=fr] .karten{background:linear-gradient(90deg,#ff3b6b 0 calc(33.3% - 8px),#0000 0 calc(33.3% + 4px),#ff3b6b 0 calc(66.6% - 4px),#0000 0 calc(66.6% + 8px),#ff3b6b 0);outline:6px solid #0000}.b[data-an=fr] i{background:#ffd23fcc}`,
          teile: {
            ziel: ["Das äußere Element", "<code>display</code> schreibst du immer in das Element, das die anderen umschließt. Hier die Liste und der Kasten um die Karten."],
            flex: ["Flexbox", "Stellt alles in eine Reihe, wie in der Schlange an der Kasse."],
            grid: ["Grid", "Legt alles in ein Raster aus Spalten, wie in einen Setzkasten."],
            fr: ["Die Spalten", "<code>1fr</code> ist ein Teil vom freien Platz. Hier sind es drei gleiche Spalten. Bei <code>2fr 1fr</code> ist die erste doppelt so breit."],
            luecke: ["Die Lücke", "<code>gap</code> ist der Abstand zwischen den Kästen."],
          },
          fragen: [["Welche Zeile stellt das Menü in eine Reihe?", "flex"], ["Wo steht, wie viele Spalten das Raster hat?", "fr"], ["Was macht Platz zwischen den Kästen?", "luecke"], ["Welche Zeile macht aus den Karten ein Raster?", "grid"]],
          ende: "Flexbox für eine Reihe, Grid für ein Raster. Endlich weniger scrollen!" },
      },
      { art: "web", titel: "Menü in eine Reihe, Karten ins Raster", min: 12, info: "Eine Seite, die nach etwas aussieht.", start: "layout0", ziel: "layout1", stufe: 12, zeig: "style.css", geraet: "monitor", dateiname: "planeten", bild: "bilder/informatik/i284-w-layout1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Die Vorschau zeigt die Seite so breit wie auf einem Computer. Alles, was du brauchst, steht in <b>style.css</b>.",
        ],
        auftraege: [
          {"k": "Das Menü in eine Reihe", "t": "Schreibe eine Regel für <code>nav ul</code>: <code>display: flex</code>, <code>gap: 24px</code>, <code>list-style: none</code>.", "p": [{"stil": "nav ul", "eig": "display", "ist": "flex", "m": "Die Menüpunkte stehen nebeneinander."}, {"stil": "nav ul", "eig": "column-gap", "ist": "24px", "m": "Dazwischen sind 24 px Platz."}, {"stil": "nav ul", "eig": "list-style-type", "ist": "none", "m": "Die Punkte der Liste sind weg."}, {"sauber": true}], "tipp": ["Der Selektor trifft die Liste, nicht die einzelnen Links."], "zeig": ["b-display"], "datei": "style.css"},
          {"k": "Die Kopfzeile", "t": "Name links, Menü rechts: Gib <code>header</code> ebenfalls <code>display: flex</code> und dazu <code>justify-content: space-between</code> und <code>align-items: center</code>.", "p": [{"stil": "header", "eig": "display", "ist": "flex", "m": "Überschrift und Menü stehen nebeneinander."}, {"stil": "header", "eig": "justify-content", "ist": "space-between", "m": "Der freie Platz ist dazwischen."}, {"stil": "header", "eig": "align-items", "ist": "center", "m": "Beide stehen auf gleicher Höhe."}, {"sauber": true}], "zeig": ["b-justify-content", "b-align-items"]},
          {"k": "Drei Spalten", "t": "Die drei Planeten stecken in <code>&lt;div class=\"karten\"&gt;</code>. Mache daraus ein Raster mit drei gleich breiten Spalten und <code>20px</code> Abstand.", "p": [{"stil": ".karten", "eig": "display", "ist": "grid", "m": "Die Karten liegen in einem Raster."}, {"stil": ".karten", "eig": "grid-template-columns", "ist": "\\S+ \\S+ \\S+", "m": "Es sind drei Spalten."}, {"stil": ".karten", "eig": "column-gap", "ist": "20px", "m": "Der Abstand ist 20 px."}, {"sauber": true}], "tipp": ["Die Klasse heißt <code>karten</code>, nicht <code>karte</code>.", "<pre class=\"code\">.karten {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 20px;\n}</pre>"], "zeig": ["b-grid-template-columns"]},
          {"k": "Bilder passend machen", "t": "Die Bilder ragen über den Rand oder sind zu klein. Mit <code>.karte img</code> und <code>width: 100%</code> füllen sie genau ihre Karte.", "p": [{"regel": ".karte img", "eig": ["width"], "m": "Die Bilder richten sich nach der Karte."}, {"sauber": true}], "zeig": ["b-width"]},
          {"k": "Ausprobieren", "t": "Teste <code>2fr 1fr 1fr</code> und <code>1fr 1fr</code>. Was passiert mit der dritten Karte? Stelle danach deine Lieblingslösung ein."},
        ],
      },
      { art: "spiel", titel: "Was macht welches Attribut?", min: 3, name: "justina-paare", wort: "Verbinde",
        daten: { wer: "flitz", sagt: "Was macht welches Attribut?", ende: "Damit bringst du jede Seite in Form.",
          paare: [
            ["<code>display: flex</code>", "stellt Elemente in eine Reihe"],
            ["<code>display: grid</code>", "legt Elemente in ein Raster"],
            ["<code>gap</code>", "Abstand zwischen den Elementen", "gap heißt Lücke."],
            ["<code>justify-content</code>", "verteilt sie entlang der Reihe"],
            ["<code>align-items</code>", "richtet sie quer zur Reihe aus"],
            ["<code>grid-template-columns</code>", "Zahl und Breite der Spalten", "columns heißt Spalten."],
          ] },
      },
      { art: "blatt", titel: "Zeichne das Ergebnis", bild: "bilder/informatik/i284-ab-12-1.jpg", alt: "Auf dem Arbeitsblatt: Vier kurze CSS-Regeln, neben jeder steht ein leeres Kästchen zum Zeichnen", min: 4, loesung: "<ul><li>.a: A B C D in einer Reihe, dicht beieinander am linken Rand</li><li>.b: zwei Zeilen mit je zwei gleich breiten Boxen</li><li>.c: zwei Zeilen, die linke Box ist doppelt so breit wie die rechte</li><li>.d: eine Reihe, A ganz links, D ganz rechts, gleiche Lücken dazwischen</li></ul>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt stehen vier kurze Regeln. Zeichne jeweils ein, wie die Boxen A, B, C und D angeordnet sind.",
        ],
        hilfe: [
          "Bei grid zählst du die Werte hinter grid-template-columns: So viele Boxen passen in eine Zeile, der Rest rutscht darunter.",
          "space-between: Die erste Box klebt links, die letzte rechts.",
        ],
      },
      { art: "web", titel: "Deine Webseite: Layout", min: 12, info: "Schau auf deinen Wireframe. Wie nah kommst du heran?", datei: "meine-seite", start: "mein0", ersatz: "beispiel11", stufe: 12, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel12.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Das Menü", "t": "Bringe die Menüpunkte mit <code>display: flex</code> in eine Reihe und entferne die Listenpunkte.", "p": [{"stil": "nav ul", "eig": "display", "ist": "flex", "m": "Das Menü steht in einer Reihe."}, {"stil": "nav ul", "eig": "list-style-type", "ist": "none", "m": "Die Listenpunkte sind weg."}, {"sauber": true}], "tipp": ["Die Regel heißt <code>nav ul</code>. Mit <code>padding: 0</code> verschwindet auch der Einzug links."], "zeig": ["b-display"]},
          {"k": "Etwas nebeneinander", "t": "Lege Karten, Abschnitte oder Bilder in ein Raster mit mindestens zwei Spalten. Setze dafür ein <code>&lt;div&gt;</code> mit einer Klasse darum.", "p": [{"code": "display\\s*:\\s*grid", "css": true, "m": "Eine Regel enthält <code>display: grid</code>."}, {"raster": true, "m": "Mindestens zwei Dinge stehen dadurch nebeneinander."}, {"sauber": true}], "tipp": ["Was nebeneinander stehen soll, muss direkt in dem Element mit <code>display: grid</code> stecken."], "zeig": ["b-div", "b-grid-template-columns"]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Wie viele Spalten entstehen durch <code>grid-template-columns: 1fr 2fr 1fr</code>?", "3~drei", "Jeder Wert steht für eine Spalte. Die mittlere ist doppelt so breit."],
          ["Du willst drei Links nebeneinander. In welches Element gehört display: flex?", ["in jeden einzelnen Link", "*in das Element, das die Links umschließt", "in body"], "display: flex wirkt auf die direkten Kinder."],
          ["Welches Attribut macht den Abstand zwischen den Karten im Raster?", "gap", "gap heißt auf Deutsch Lücke."],
        ],
        hilfe: [
          "display: flex wirkt auf alles, was direkt in dem Element steckt.",
        ],
      },
      { art: "web", titel: "Eine Bildergalerie", info: "Ein Raster, das selbst entscheidet, wie viele Spalten es braucht.", zusatz: "Für Schnelle", start: "galerie0", ziel: "galerie1", stufe: 12, zeig: "style.css", dateiname: "galerie", bild: "bilder/informatik/i284-w-galerie1.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Automatische Spalten", "t": "Gib <code>.galerie</code> ein Raster mit <code>grid-template-columns: repeat(auto-fit, minmax(180px, 1fr))</code> und einem Abstand.", "p": [{"stil": ".galerie", "eig": "display", "ist": "grid", "m": "Die Galerie ist ein Raster."}, {"code": "auto-fi[tl]", "css": true, "m": "Die Zahl der Spalten ergibt sich von selbst."}, {"sauber": true}], "tipp": ["Übersetzt: so viele Spalten wie möglich, jede mindestens 180 Pixel breit."], "datei": "style.css"},
          {"k": "Bilder einpassen", "t": "Mache die Bilder mit <code>width: 100%</code> so breit wie ihre Spalte und runde die Ecken ab.", "p": [{"regel": ".galerie img", "eig": ["width"], "m": "Die Bilder füllen ihre Spalte."}, {"sauber": true}]},
          {"k": "Drei Geräte", "t": "Schau dir die Galerie auf dem Handy, dem Tablet und dem Computer an. Zähle die Spalten.", "p": [{"tat": "geraet:handy"}, {"tat": "geraet:tablet"}, {"tat": "geraet:monitor"}], "zeig": ["g-handy", "g-tablet", "g-monitor"]},
        ],
      },
    ],
  },

  // ---------- 13: Für jeden Bildschirm ----------
  {
    titel: "Für jeden Bildschirm", bild: "bilder/informatik/i284-13.svg", figur: FIG + "kruemel.svg", info: "Handy, Tablet, Computer",
    arbeitsblatt: "IT-2-8-4-13", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei, wenn möglich ein Handy oder Tablet",
    start: "Krümel ist die kleinste Maus und hat das kleinste Handy. „Darauf ist die Seite so klein wie ich“, sagt er. „Also winzig!“ Viele Menschen sehen sich Webseiten nur noch auf dem Handy an. Heute sorgst du dafür, dass deine Seite auf jeden Bildschirm passt.",
    schritte: [
      { art: "spiel", titel: "Zieh am Rand", min: 4, name: "justina-fenster", wort: "Probier aus", info: "Zweimal dieselbe Seite. Aber nur eine passt sich an.",
        hilfe: [
          "Schiebe den Regler langsam nach links und lass ihn los. Dann wird geprüft.",
        ],
      },
      { art: "spiel", titel: "Responsives Design", min: 3, name: "justina-lupe", wort: "Untersuche", info: "Eine <b>responsive</b> Seite passt sich dem Bildschirm an. Dafür brauchst du drei Dinge.",
        daten: { wer: "kruemel", datei: "index.html und style.css",
          code: `<!-- index.html, im Kopf -->
«view|<meta name="viewport" content="width=device-width, initial-scale=1">»

/* style.css */
«breite|img { max-width: 100%; }»

«media|@media (max-width: 600px) {»
  «regel|.karten { grid-template-columns: 1fr; }»
«media|}»`,
          teile: {
            view: ["1. Die Angabe für Handys", "Ohne sie tut das Handy so, als wäre es ein Computer, und zeigt alles winzig. Sie gehört in den Kopf jeder Seite."],
            breite: ["2. Flexible Breiten", "Prozent statt fester Pixel: Das Bild wird nie breiter als der Platz, den es hat."],
            media: ["3. Media Query", "Alles in diesen Klammern gilt nur, wenn das Fenster höchstens 600 Pixel breit ist."],
            regel: ["Die Regel für schmale Fenster", "Auf dem Handy stehen die Karten in einer einzigen Spalte, also untereinander."],
          },
          fragen: [["Was fehlt, wenn auf dem Handy die ganze Seite winzig ist?", "view"], ["Welche Zeile sagt: nur bis 600 Pixel Breite?", "media"], ["Was verhindert, dass ein Bild über den Rand ragt?", "breite"], ["Was passiert auf dem Handy mit den Karten?", "regel"]],
          ende: "Lies es als Satz: Wenn das Fenster höchstens 600 Pixel breit ist, haben die Karten nur eine Spalte." },
      },
      { art: "web", titel: "Die Seite lernt Handy", min: 12, info: "Auf dem Computer sieht die Planetenseite gut aus. Und auf dem Handy?", start: "handy0", ziel: "handy1", stufe: 13, dateiname: "planeten", bild: "bilder/informatik/i284-w-handy1.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Stelle die Vorschau auf <b>Handy</b> und lass sie so. Dann siehst du jede Verbesserung sofort.",
        ],
        auftraege: [
          {"k": "Sieh nach", "t": "Klicke über der Vorschau auf das <b>Handy</b>. Kannst du den Text lesen?", "p": [{"tat": "geraet:handy"}], "zeig": ["g-handy"]},
          {"k": "Die Angabe für Handys", "t": "Schreibe in den <code>&lt;head&gt;</code> von <code>index.html</code>: <code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;</code>", "p": [{"el": "head meta[name=\"viewport\"][content*=\"width=device-width\"]", "m": "Die Angabe steht im Kopf."}, {"sauber": true}], "tipp": ["Links gibt es dafür einen Baustein. Setze den Cursor vorher unter die Zeile mit <code>charset</code>."], "zeig": ["b-meta"], "datei": "index.html"},
          {"k": "Bilder begrenzen", "t": "Die Schrift ist jetzt groß genug, aber die Bilder ragen hinaus. Schreibe eine Regel für <code>img</code> mit <code>max-width: 100%</code>.", "p": [{"stil": "img", "eig": "max-width", "ist": "100%", "m": "Bilder sind nie breiter als ihr Platz."}, {"sauber": true}], "datei": "style.css"},
          {"k": "Eine Spalte genügt", "t": "Drei Spalten sind für ein Handy zu eng. Schreibe ganz unten eine Media Query für höchstens <code>600px</code>, in der <code>.karten</code> nur eine Spalte hat.", "p": [{"regel": ".karten", "eig": ["grid-template-columns"], "media": true, "m": "In einer Media Query steht eine Regel für <code>.karten</code>."}, {"stil": ".karten", "eig": "grid-template-columns", "ist": "\\S+", "breit": 375, "m": "Auf dem Handy ist es eine Spalte."}, {"stil": ".karten", "eig": "grid-template-columns", "ist": "\\S+ \\S+ \\S+", "breit": 1000, "m": "Auf dem Computer sind es weiter drei."}, {"sauber": true}], "tipp": ["Achte auf die Klammern: Eine Regel steckt in der anderen, deshalb stehen am Ende zwei schließende Klammern.", "<pre class=\"code\">@media (max-width: 600px) {\n  .karten {\n    grid-template-columns: 1fr;\n  }\n}</pre>"], "zeig": ["b-@media"]},
          {"k": "Die Kopfzeile", "t": "Auch Name und Menü brauchen mehr Platz. Setze <code>header</code> in derselben Media Query auf <code>display: block</code>.", "p": [{"stil": "header", "eig": "display", "ist": "block", "breit": 375, "m": "Auf dem Handy steht das Menü unter der Überschrift."}, {"stil": "header", "eig": "display", "ist": "flex", "breit": 1000, "m": "Auf dem Computer steht es weiter daneben."}, {"passt": 375}, {"sauber": true}]},
          {"k": "Alle drei Geräte", "t": "Prüfe die Seite noch einmal auf Tablet, Computer und Handy.", "p": [{"tat": "geraet:tablet"}, {"tat": "geraet:monitor"}, {"tat": "geraet:handy"}], "zeig": ["g-tablet", "g-monitor", "g-handy"]},
        ],
      },
      { art: "lies", titel: "Viele Geräte, viele Browser", min: 3,
        text: [
          "Webseiten laufen auf dem Handy, dem Tablet, dem Laptop, dem Fernseher und manchmal auf der Smartwatch. <b>Bildschirmgröße</b> und <b>Auflösung</b> sind überall anders.",
          "Auch die <b>Browser</b> unterscheiden sich ein wenig: Chrome, Edge, Firefox und Safari haben nicht alle dasselbe Innenleben. Wer sich an die Webstandards hält, bekommt überall fast das gleiche Ergebnis.",
          "Trotzdem gilt: <b>Testen, testen, testen.</b> Mindestens zwei Browser, ein großer und ein kleiner Bildschirm. Und schau auch einmal ohne Maus und mit stark vergrößerter Schrift (Strg und +).",
        ],
        hilfe: [
          "Ein Browser ist das Programm, mit dem du Webseiten ansiehst. Auf jedem Gerät kann ein anderer sein. Deshalb schaut man sich die Seite in mehreren an.",
        ],
      },
      { art: "spiel", titel: "Starr oder flexibel?", min: 3, name: "justina-sort", wort: "Entscheide", info: "Passt sich die Breite dem Bildschirm an?",
        daten: { wer: "kruemel", frage: "Passt das auch auf mein kleines Handy?", nein: "Feste Pixel bleiben, wie sie sind. Prozent, fr und max-width geben nach.", ende: "Prozent, fr und max-width lassen Platz zum Schrumpfen.",
          gruppen: [["Starr", FIG + "justina-streng.svg", "ragt über den Rand"], ["Flexibel", FIG + "kruemel-kaese.svg", "passt sich an"]],
          karten: [
            ["<code>width: 900px</code>", 0, "900 Pixel bleiben 900 Pixel, auch auf dem kleinsten Handy."],
            ["<code>width: 100%</code>", 1, "So breit wie der Platz, der da ist."],
            ["<code>grid-template-columns: 1fr 1fr</code>", 1, "fr teilt nur den Platz auf, der da ist."],
            ["<code>grid-template-columns: 400px 400px</code>", 0, "Zusammen 800 Pixel, egal wie schmal der Bildschirm ist."],
            ["<code>max-width: 700px</code>", 1, "Höchstens 700 Pixel. Schmaler darf es immer sein."],
            ["<code>min-width: 1000px</code>", 0, "Mindestens 1000 Pixel. Schmaler geht es nicht."],
          ] },
      },
      { art: "blatt", titel: "Testprotokoll", bild: "bilder/informatik/i284-ab-13-1.jpg", alt: "Auf dem Arbeitsblatt: Tabelle mit den Zeilen Handy, Tablet, Computer, zweiter Browser und große Schrift", min: 5, loesung: "<p>Typische Funde: Text zu klein (viewport fehlt), seitliches Scrollen (feste Breite oder zu großes Bild), Menü bricht hässlich um (Media Query), Tabelle zu breit.</p>", blatt: 1,
        text: [
          "Teste deine Webseite und schreibe ein Protokoll. Notiere auch, was noch nicht klappt. Du verbesserst es im nächsten Schritt.",
          "Einen zweiten Browser brauchst du auch: Entpacke deine ZIP-Datei und öffne darin <code>index.html</code> mit einem Doppelklick.",
        ],
        hilfe: [
          "ZIP-Datei entpacken: Rechtsklick darauf, dann „Alle extrahieren“ (Windows) oder doppelt darauf klicken (Mac).",
          "Schrift vergrößern: Strg und + mehrmals drücken, mit Strg und 0 zurück.",
        ],
      },
      { art: "web", titel: "Deine Webseite: Handy-Check", min: 12, info: "Jetzt verbesserst du, was im Protokoll steht.", datei: "meine-seite", start: "mein0", ersatz: "beispiel12", stufe: 13, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel13.jpg", alt: "Beispiel für eine eigene Webseite",
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Angabe für Handys", "t": "Schreibe <code>&lt;meta name=\"viewport\" …&gt;</code> in den Kopf <b>aller</b> deiner Seiten.", "p": [{"el": "head meta[name=\"viewport\"][content*=\"width=device-width\"]", "alle": true, "m": "Alle Seiten haben die Angabe für Handys."}, {"sauber": true}], "zeig": ["b-meta"]},
          {"k": "Nichts wird abgeschnitten", "t": "Stelle die Vorschau auf Handy und sieh dir jede Seite an. Keine darf breiter sein als der Bildschirm.", "p": [{"passt": 375}, {"tat": "geraet:handy"}, {"sauber": true}], "tipp": ["Oft ist ein Bild schuld: <code>img { max-width: 100%; }</code>", "Suche in deiner Stilvorlage nach festen Breiten in Pixeln."], "zeig": ["g-handy"]},
          {"k": "Eine Media Query", "t": "Ändere mit <code>@media (max-width: 600px)</code> mindestens eine Sache für schmale Bildschirme, zum Beispiel die Zahl der Spalten.", "p": [{"code": "@media[^{]*(max|min)-width[^{]*\\{[^}]*\\{[^}]*:[^}]*\\}", "css": true, "m": "Es gibt eine Media Query mit einer Regel darin."}, {"sauber": true}], "zeig": ["b-@media"]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Auf dem Handy ist die ganze Seite winzig. Was fehlt?", ["*die Angabe mit viewport im head", "eine größere Schrift im CSS", "ein zweites HTML-Dokument"], "Ohne sie rechnet das Handy mit einer Breite von rund 980 Pixeln."],
          ["Wann gilt eine Regel in <code>@media (max-width: 600px)</code>?", ["ab 600 Pixel Breite", "*bis 600 Pixel Breite", "nur auf Handys von einer Marke"], "max-width heißt: höchstens so breit."],
          ["Wie viele Browser solltest du mindestens testen?", ["einen", "*zwei"], "Fehler fallen oft erst im zweiten Browser auf."],
        ],
        hilfe: [
          "max-width heißt „höchstens so breit“.",
        ],
      },
      { art: "web", titel: "Stufe für Stufe", info: "Profis planen meistens drei Stufen: Handy, Tablet, Computer.", zusatz: "Für Schnelle", start: "handy1", ziel: "handy2", stufe: 13, zeig: "style.css", dateiname: "planeten", bild: "bilder/informatik/i284-w-handy2.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Zwei Spalten auf dem Tablet", "t": "Schreibe <b>vor</b> die vorhandene Media Query eine zweite für höchstens <code>900px</code>, in der <code>.karten</code> zwei Spalten hat.", "p": [{"stil": ".karten", "eig": "grid-template-columns", "ist": "\\S+ \\S+", "breit": 768, "m": "Bei 768 px sind es zwei Spalten."}, {"stil": ".karten", "eig": "grid-template-columns", "ist": "\\S+", "breit": 375, "m": "Bei 375 px bleibt es bei einer."}, {"stil": ".karten", "eig": "grid-template-columns", "ist": "\\S+ \\S+ \\S+", "breit": 1000, "m": "Bei 1000 px sind es drei."}, {"sauber": true}], "tipp": ["Die Reihenfolge ist wichtig: Bei gleicher Genauigkeit gewinnt die Regel weiter unten. Darum steht die kleinere Breite zuletzt."], "datei": "style.css"},
          {"k": "Zum Ausdrucken", "t": "<code>@media print</code> gilt nur auf Papier. Sorge dafür, dass beim Drucken der Hintergrund weiß und die Schrift schwarz ist.", "p": [{"code": "@media\\s+print\\s*\\{[\\s\\S]*body[\\s\\S]*background", "css": true, "m": "Für den Druck gibt es eine Regel mit Hintergrund."}, {"sauber": true}]},
        ],
      },
    ],
  },

  // ---------- 14: Testen und zeigen ----------
  {
    titel: "Testen und zeigen", bild: "bilder/informatik/i284-14.svg", figur: FIG + "justina-jubelt.svg", info: "Prüfen, verbessern, vorstellen",
    arbeitsblatt: "IT-2-8-4-14", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Großer Tag bei der Weltraum-AG! Die Seite soll online gehen. „Erst wird getestet“, sagt Justina. „Bei einer Rakete drückt auch keiner auf Start, bevor alles geprüft ist.“ Heute testest du deine eigene Webseite gründlich, holst dir Rückmeldungen und zeigst sie den anderen.",
    schritte: [
      { art: "web", titel: "Der Seitentest", min: 11, info: "Zwölf Punkte, an denen man eine gute Webseite erkennt.", datei: "meine-seite", start: "mein0", ersatz: "beispiel13", stufe: 14, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel14.jpg", alt: "Beispiel für eine eigene Webseite",
        text: [
          "Der Seitentest prüft alle deine Seiten auf einmal und sagt dir, was noch fehlt.",
        ],
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Starte den Test", "t": "Wähle oben <b>Testen, Seite testen</b>. Lies dir die roten Punkte durch.", "p": [{"tat": "testen"}], "zeig": ["m-testen"]},
          {"k": "Verbessere", "t": "Arbeite die roten Punkte nacheinander ab und teste immer wieder. Ziel: mindestens zehn grüne Punkte.", "p": [{"test": "punkte", "punkte": 10, "m": "Mindestens zehn Punkte sind grün."}], "tipp": ["Der Knopf „Zeigen“ springt zur richtigen Stelle im Code.", "Beginne mit den Fehlern im Code. Danach sind oft auch andere Punkte erledigt."], "zeig": ["m-testen"]},
          {"k": "Lass sie dir vorlesen", "t": "Klicke auf den <b>Lautsprecher</b>. Versteht man deine Seite auch, wenn man sie nur hört?", "p": [{"tat": "vorlesen"}], "zeig": ["vorlesen"]},
          {"k": "Speichern", "t": "Klicke dich in der Vorschau noch einmal durch. Drücke dann <b>Strg + S</b> und speichere deine Webseite als ZIP-Datei.", "p": [{"sauber": true}, {"tat": "speichern"}], "tipp": ["Oben im Menü geht es auch: Datei, Speichern.", "Meldet der Prüfer noch einen Fehler? Klicke auf die Meldung, dann springt der Editor hin."], "zeig": ["m-datei"]},
        ],
      },
      { art: "auftrag", titel: "Rundgang mit Rückmeldung", min: 11, stopp: "Drei von euch zeigen ihre Webseite vorne am Beamer.", blatt: 1,
        liste: [
          "Lass deine Webseite offen und geh zu einem anderen Platz.",
          "Stell dir vor, du siehst die Seite zum ersten Mal. Klicke dich überall durch, auch in der Handy-Ansicht.",
          "Fülle auf deinem Arbeitsblatt den Rückmeldebogen aus. Sei ehrlich und freundlich: Nenne immer etwas Gutes und einen Tipp.",
          "Schick den Bogen an die Person, der die Seite gehört. Lies danach, was andere zu deiner Seite geschrieben haben.",
        ],
        hilfe: [
          "Gute Rückmeldung sagt genau, was gemeint ist: nicht „schön“, sondern „Das Menü findet man sofort“.",
          "Formuliere den Tipp als Vorschlag: „Ich würde die Schrift größer machen, weil …“",
        ],
      },
      { art: "web", titel: "Letzter Schliff", min: 6, info: "Welcher Tipp aus dem Rundgang hilft deiner Seite am meisten?", datei: "meine-seite", start: "mein0", ersatz: "beispiel14", stufe: 14, dateiname: "meine-webseite", bild: "bilder/informatik/i284-w-beispiel14.jpg", alt: "Beispiel für eine eigene Webseite",
        text: [
          "Such dir eine oder zwei Rückmeldungen aus und setze sie um.",
        ],
        auftraege: [
          {"k": "Öffne deine Webseite", "t": "Wähle oben <b>Datei</b>, dann <b>Öffnen</b> und nimm deine ZIP-Datei aus der letzten Stunde.", "p": [{"oder": [{"tat": "oeffnen"}, {"el": "h1", "seite": "index.html", "neu": "Titel deiner Webseite"}], "m": "Deine Webseite ist geöffnet."}], "tipp": ["Nimm die Datei mit der höchsten Nummer. Sie liegt dort, wo du sie gespeichert hast, meistens im Ordner Downloads.", "ZIP-Datei nicht da? Wähle <b>Datei, Beispiel-Webseite laden</b> und arbeite damit weiter."], "zeig": ["m-datei"]},
          {"k": "Setze einen Tipp um", "t": "Verbessere deine Seite. Im Code soll es am Ende keinen Fehler geben."},
          {"k": "Die fertige Fassung", "t": "Speichere deine Webseite als ZIP-Datei. Das ist die Fassung, die du aufhebst.", "p": [{"sauber": true}, {"tat": "speichern"}], "zeig": ["m-datei"]},
        ],
      },
      { art: "lies", titel: "Ab ins Internet?", min: 3,
        text: [
          "Damit alle deine Seite sehen, brauchst du Speicherplatz auf einem <b>Webserver</b> und eine Adresse, die <b>Domain</b>. Dorthin lädst du die Dateien aus deiner ZIP-Datei hoch.",
          "Vorher gilt: Sprich mit deinen Eltern. Lösche alles Persönliche. Verwende nur Bilder, die du verwenden darfst. Außer bei einer rein privaten Seite für Familie und Freunde brauchst du ein <b>Impressum</b>: Es nennt Name und Anschrift der Person, die verantwortlich ist. Sammelst du Daten, kommt eine <b>Datenschutzerklärung</b> dazu.",
          "Ob dein Code den Webstandards entspricht, prüft das W3C kostenlos: <a href=\"https://validator.w3.org/#validate_by_input\" target=\"_blank\" rel=\"noopener\">validator.w3.org</a>",
        ],
        hilfe: [
          "Ein Webserver ist ein Computer, der immer läuft und deine Dateien an alle schickt, die sie aufrufen. Die Domain ist seine Adresse, zum Beispiel br.de.",
        ],
      },
      { art: "check", titel: "Das kannst du jetzt", min: 3, info: "Hake nur ab, was du ohne Hilfe schaffst. Der Rest ist dein Plan zum Üben.",
        liste: [
          "Ich kann eine Webseite planen und kenne vier Ziele für gutes Design.",
          "Ich kann das Grundgerüst einer HTML-Seite schreiben.",
          "Ich kann Texte mit Überschriften, Absätzen und Listen gliedern.",
          "Ich kann Bilder, Ton und Video einbinden und gute Alternativtexte schreiben.",
          "Ich kann Seiten mit Links verbinden und Pfade richtig schreiben.",
          "Ich kann Tabellen und Formulare bauen.",
          "Ich kann mit CSS Farben, Schriften und Abstände festlegen.",
          "Ich kann mit Klassen und Selektoren genau die richtigen Elemente treffen.",
          "Ich kann Elemente nebeneinanderstellen und eine Seite fürs Handy anpassen.",
        ],
      },
      { art: "schloesser", titel: "Fünf Schlösser", min: 7, info: "Hinter jedem Schloss wartet eine Frage aus dem ganzen Modul.", ende: "Alle Schlösser sind offen. Du kannst jetzt eine eigene Webseite bauen!",
        aufgaben: [
          ["Welches Element steht für den Teil der Seite, den man im Browserfenster sieht?", "body~<body>", "Der head enthält nur Angaben für den Browser."],
          ["<pre class=\"code\">&lt;img src=\"hund.jpg\"&gt;</pre>Was fehlt hier?", ["das End-Tag", "*der Alternativtext", "die Breite"], "alt gehört zu jedem Bild. img hat kein End-Tag."],
          ["Du bist in <code>seiten/team.html</code>. Das Bild liegt in <code>bilder/logo.png</code>, beide Ordner liegen nebeneinander. Wie lautet der Pfad?", "../bilder/logo.png", "Erst eine Ebene nach oben, dann in den Ordner bilder."],
          ["<pre class=\"code\">.karte {\n  width: 260px;\n  padding: 15px;\n  border: 5px solid black;\n}</pre>Wie viele Pixel breit ist die Karte von Rahmen zu Rahmen?", "300~300 px", "260 + 2 · 15 + 2 · 5 = 300."],
          ["Welcher Selektor trifft nur die Links im Menü?", ["a", "*nav a", ".nav", "#a"], "Erst der Bereich, dann das Element darin."],
        ],
        hilfe: [
          "Denk an die Kapitel 2, 6, 5, 11 und 10, in dieser Reihenfolge.",
          "Bei der Karte: Innenabstand und Rahmen zählen links und rechts.",
        ],
      },
      { art: "web", titel: "Probelauf: Bau die Seite nach", info: "Eine gute Übung für den Leistungsnachweis. Dort gibt es keine Bausteine und keine Tipps, versuche es also zuerst ohne. Wie weit kommst du in 30 Minuten?", zusatz: "Für Schnelle", start: "probe0", ziel: "probe", stufe: 14, dateiname: "probelauf", bild: "bilder/informatik/i284-w-probe.jpg", alt: "So sieht die Webseite aus",
        auftraege: [
          {"k": "Grundgerüst und Kopf", "t": "Schreibe das Grundgerüst mit Titel und verbinde <code>style.css</code>. In den <code>&lt;header&gt;</code> kommen die Überschrift und ein Absatz wie auf dem Zielbild.", "p": [{"code": "<!doctype html>[\\s\\S]*<html[^>]*lang=\"de\"", "m": "Das Grundgerüst ist da."}, {"el": "head meta[charset]", "m": "Der Zeichensatz ist angegeben."}, {"el": "head link[rel=\"stylesheet\"][href=\"style.css\"]", "m": "Die Stilvorlage ist verbunden."}, {"el": "header > h1", "text": 8, "m": "Die Überschrift steht im <code>header</code>."}, {"sauber": true}], "zeig": ["b-html"]},
          {"k": "Inhalt", "t": "Baue den Hauptteil: Bild mit Alternativtext, zwei Zwischenüberschriften, Liste und Tabelle.", "p": [{"bild": true, "m": "Das Bild hat einen Alternativtext."}, {"el": "main h2", "n": 2, "m": "Es gibt zwei Zwischenüberschriften."}, {"el": "main ul > li", "n": 3, "m": "Die Liste hat drei Einträge."}, {"el": "main table tr", "n": 3, "m": "Die Tabelle hat drei Zeilen."}, {"el": "main table th", "n": 2, "m": "Die Tabelle hat Kopfzellen."}, {"sauber": true}]},
          {"k": "Hinweis mit Link", "t": "Der letzte Absatz hat die Klasse <code>hinweis</code> und enthält einen Link zu <code>https://www.example.org</code>.", "p": [{"el": "p.hinweis a[href^=\"https://\"]", "m": "Der Hinweis enthält einen Link."}, {"sauber": true}]},
          {"k": "Aussehen", "t": "Schreibe jetzt das CSS: Hintergrund, Schriftfarbe und Schriftart, eine Farbe für die Überschrift, die Seite schmal und in der Mitte, ein Kasten für den Hinweis.", "p": [{"regel": "body", "eig": ["background-color"], "m": "Der Hintergrund ist festgelegt."}, {"regel": "body", "eig": ["font-family"], "m": "Die Schriftart ist festgelegt."}, {"regel": "h1", "eig": ["color"], "m": "Die Überschrift hat eine Farbe."}, {"oder": [{"stil": "body", "eig": "max-width", "min": 300}, {"stil": "main", "eig": "max-width", "min": 300}], "m": "Die Seite hat eine größte Breite."}, {"regel": ".hinweis", "eig": ["background-color"], "m": "Der Hinweis hat eine Hintergrundfarbe."}, {"regel": ".hinweis", "eig": ["padding"], "m": "Er hat einen Innenabstand."}, {"test": "kontrast", "m": "Der Kontrast ist groß genug."}, {"sauber": true}], "zeig": ["f-style.css"]},
        ],
      },
    ],
  },

  // ---------- Probeprüfung ----------
  {
    titel: "Probeprüfung", bild: "bilder/informatik/i284-15.svg", figur: FIG + "kater-ex.svg", info: "Übe den Leistungsnachweis",
    ohne: true, arbeitsblatt: "IT-2-8-4-15", blattname: "Angabe", blatttext: "Leg das Tablet mit der Angabe neben den Computer oder drucke sie aus.", material: "Computer mit Tastatur, Tablet für die Angabe",
    start: "Kater Ex ist da und hat eine Prüfung dabei. Zum Glück nur zum Üben! Gleich viel Zeit wie beim Leistungsnachweis, gleiche Regeln, anderes Thema. Am Ende siehst du sofort, was du schon kannst.",
    schritte: [
      { art: "check", titel: "Bist du bereit?", min: 3, info: "Hake ab, was du ohne Hilfe schaffst. Bei allem anderen schaust du noch einmal in das Kapitel.",
        liste: [
          "Überschriften, Absätze und Listen schreiben: <a href=\"#9-i-i284-2\" target=\"_blank\" rel=\"noopener\">Kapitel 2</a> und <a href=\"#9-i-i284-3\" target=\"_blank\" rel=\"noopener\">Kapitel 3</a>",
          "Ziele von gutem Webdesign nennen und erklären: <a href=\"#9-i-i284-4\" target=\"_blank\" rel=\"noopener\">Kapitel 4</a>",
          "Seiten verlinken und ein Menü bauen: <a href=\"#9-i-i284-5\" target=\"_blank\" rel=\"noopener\">Kapitel 5</a>",
          "Bilder mit Alternativtext und Bildunterschrift einbinden: <a href=\"#9-i-i284-6\" target=\"_blank\" rel=\"noopener\">Kapitel 6</a>",
          "Tabellen und Formulare bauen: <a href=\"#9-i-i284-7\" target=\"_blank\" rel=\"noopener\">Kapitel 7</a> und <a href=\"#9-i-i284-8\" target=\"_blank\" rel=\"noopener\">Kapitel 8</a>",
          "eine Stilvorlage verbinden, Farben und Schrift festlegen: <a href=\"#9-i-i284-9\" target=\"_blank\" rel=\"noopener\">Kapitel 9</a>",
          "Klassen vergeben und mit dem richtigen Selektor treffen: <a href=\"#9-i-i284-10\" target=\"_blank\" rel=\"noopener\">Kapitel 10</a>",
          "Abstände, Rahmen und Breite einstellen: <a href=\"#9-i-i284-11\" target=\"_blank\" rel=\"noopener\">Kapitel 11</a>",
          "Elemente nebeneinanderstellen und die Seite fürs Handy anpassen: <a href=\"#9-i-i284-12\" target=\"_blank\" rel=\"noopener\">Kapitel 12</a> und <a href=\"#9-i-i284-13\" target=\"_blank\" rel=\"noopener\">Kapitel 13</a>",
        ],
        hilfe: [
          "Unsicher bei mehreren Punkten? Öffne in jedem Kapitel „Teste dich“. Das dauert nur drei Minuten und zeigt dir schnell, was fehlt.",
        ],
      },
      { art: "lies", titel: "So läuft es ab", min: 3,
        text: [
          "Du bekommst eine ZIP-Datei mit einer halbfertigen Webseite. Der Text steht schon da, den Rest baust du ein. Was zu tun ist, steht auf der Angabe und unten in der Webwerkstatt.",
          "Du hast <b>35 Minuten</b> für <b>11 Aufgaben</b> und kannst <b>40 Punkte</b> holen. Erlaubt sind die Vorschläge beim Tippen und der Prüfer. Nicht erlaubt sind andere Webseiten, alte Dateien, KI und das Handy.",
          "<b>So gehst du am besten vor:</b>",
          "<ul><li>Lies zuerst alle Aufgaben. Die Reihenfolge ist dir überlassen.</li><li>Kommst du nicht weiter, nimm die nächste Aufgabe. Auch für einen Teil gibt es Punkte.</li><li>Speichere alle 10 Minuten mit <b>Strg + S</b>. Ohne ZIP-Datei ist deine Arbeit weg.</li></ul>",
        ],
        hilfe: [
          "Eine ZIP-Datei ist wie ein Karton: Darin liegen alle Dateien der Webseite. Du öffnest den ganzen Karton in der Webwerkstatt, auspacken musst du ihn nicht.",
          "Der Prüfer ist die Zeile unter dem Code. Er sagt dir, in welcher Zeile ein Fehler steckt. Klicke darauf, dann springst du hin.",
        ],
      },
      { art: "auftrag", titel: "Die Probeprüfung", min: 35, info: "Lass diese Seite offen. Die Webwerkstatt öffnet sich in einem neuen Tab.",
        liste: [
          "Leg die Angabe neben den Computer, auf dem Tablet oder ausgedruckt: <a href=\"arbeitsblaetter/IT-2-8-4-15.pdf\" target=\"_blank\" rel=\"noopener\">Angabe öffnen (PDF)</a>",
          "Lade die Prüfungsdatei herunter: <a class=\"laden\" href=\"uebung/probepruefung.zip\" download>Prüfungsdatei laden</a>",
          "Öffne die Webwerkstatt: <a class=\"laden\" href=\"werkstatt.html#web\" target=\"_blank\" rel=\"noopener\">Webwerkstatt öffnen</a>",
          "Wähle dort <b>Datei</b>, dann <b>Öffnen</b>, und nimm <code>probepruefung.zip</code> aus dem Ordner Downloads.",
          "Trag deinen Namen ein und leg los. Wenn die 35 Minuten um sind, bekommst du Bescheid.",
          "Speichere mit <b>Strg + S</b>. Klicke dann bei der letzten Aufgabe auf <b>Auswerten</b>.",
        ],
        hilfe: [
          "Datei nicht gefunden? Drücke im Browser Strg + J. Dort stehen alle Downloads.",
          "Öffne die ZIP-Datei nicht mit einem Doppelklick. Das übernimmt die Webwerkstatt: Datei, Öffnen.",
          "Die Zeit reicht nicht? Mach nach der Meldung einfach weiter und merke dir, wie weit du in 35 Minuten gekommen bist. Beim zweiten Mal geht es schneller.",
        ],
      },
      { art: "lies", titel: "Was heißt dein Ergebnis?", min: 4,
        text: [
          "Die Auswertung zeigt dir bei jeder Aufgabe, was noch fehlt, und nennt das Kapitel zum Üben. Deine Begründung in der letzten Aufgabe beurteilst du selbst. Im Leistungsnachweis gibt es auch halbe Punkte, wenn etwas fast stimmt.",
          "<table class=\"ergebnis\"><tr><th scope=\"row\">34 bis 40 Punkte</th><td>Du bist gut vorbereitet. Übe nur noch die Stellen mit ✗.</td></tr><tr><th scope=\"row\">22 bis 33 Punkte</th><td>Das meiste sitzt schon. Übe die genannten Kapitel und wiederhole die Probeprüfung in ein paar Tagen.</td></tr><tr><th scope=\"row\">0 bis 21 Punkte</th><td>Übe zuerst <a href=\"#9-i-i284-2\" target=\"_blank\" rel=\"noopener\">Kapitel 2</a>, <a href=\"#9-i-i284-3\" target=\"_blank\" rel=\"noopener\">Kapitel 3</a>, <a href=\"#9-i-i284-9\" target=\"_blank\" rel=\"noopener\">Kapitel 9</a> und <a href=\"#9-i-i284-10\" target=\"_blank\" rel=\"noopener\">Kapitel 10</a>. Frag nach, wenn du etwas nicht verstehst.</td></tr></table>",
          "Vergleiche zum Schluss deinen Code mit der <a href=\"uebung/probepruefung-loesung.pdf\" target=\"_blank\" rel=\"noopener\">Musterlösung (PDF)</a>. Dort stehen auch alle Punkte zum Abhaken.",
        ],
        hilfe: [
          "Ein ✗ heißt: Diese Stelle fehlt noch oder stimmt nicht genau. Klicke auf „Weiterarbeiten“, verbessere sie und werte noch einmal aus.",
          "Nimm dir nicht alles auf einmal vor. Ein Kapitel am Tag reicht.",
        ],
      },
      { art: "aufgaben", titel: "Fehler, die Punkte kosten", info: "Diese Fehler passieren in Prüfungen besonders oft. Findest du sie?", zusatz: "Für Schnelle",
        aufgaben: [
          ["<pre class=\"code\">&lt;a href=\"team.html\"&gt;Team&lt;a&gt;</pre>Was ist hier falsch?", ["*Im End-Tag fehlt der Schrägstrich.", "href muss src heißen.", "Der Link braucht ein alt."], "Das End-Tag heißt &lt;/a&gt;. Ohne Schrägstrich beginnt ein neuer Link."],
          ["<pre class=\"code\">.tipp {\n  background-color: #d9f0d0\n  padding: 14px;\n}</pre>Weder die Farbe noch der Abstand wirken. Warum?", ["*Hinter der Farbe fehlt das Semikolon.", "Der Punkt vor tipp ist zu viel.", "padding gibt es in CSS nicht."], "Ohne Semikolon klebt die nächste Zeile an der Farbe. Der Browser versteht dann beide nicht."],
          ["<pre class=\"code\">&lt;p class=\".tipp\"&gt;Nimm eine Jacke mit.&lt;/p&gt;</pre>In der Stilvorlage steht eine Regel für <code>.tipp</code>, aber sie wirkt nicht. Warum?", ["*In HTML steht die Klasse ohne Punkt.", "class muss id heißen.", "Ein Absatz darf keine Klasse haben."], "Der Punkt steht nur in CSS. In HTML heißt es class=\"tipp\"."],
          ["<pre class=\"code\">.tipp {\n  border: 2px #2f6b1f;\n}</pre>Man sieht keinen Rahmen. Was fehlt?", ["*die Art, zum Beispiel solid", "die Klasse", "der Innenabstand"], "Ein Rahmen braucht drei Angaben: Dicke, Art und Farbe."],
          ["<pre class=\"code\">&lt;img src=\"hund.svg\" alt=\"hund.svg\"&gt;</pre>Das Bild liegt im Ordner <code>bilder</code>. Wie viele Stellen musst du verbessern?", "2~zwei", "Der Pfad heißt bilder/hund.svg. Und der Alternativtext soll beschreiben, was man sieht."],
          ["<pre class=\"code\">probepruefung-lena-1.zip\nprobepruefung-lena-2.zip\nprobepruefung-lena-3.zip</pre>Lena hat dreimal gespeichert. Welche Nummer hat die Datei, die sie abgibt?", "3", "Bei jedem Speichern wird die Nummer um eins größer. Die höchste ist die neueste."],
        ],
      },
    ],
  },
];
}

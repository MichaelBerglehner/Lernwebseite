/* Informatik, Modul 2.8.4: Webdesign. 15 Kacheln.

   Jede Kachel dauert etwa 45 Minuten und besteht aus Schritten. Ein Schritt ist eine Bildschirmseite (oder mehrere, wenn er mehrere Aufgaben hat).
   Bei art steht, was für ein Schritt es ist, bei min die Zeit in Minuten, bei hilfe stehen die Tipps. zusatz: "Für Schnelle" zählt nicht zur Zeit.
   Alle Arten von Schritten sind in der Anleitung erklärt: README.md in diesem Ordner.
   Aufträge für die Webwerkstatt haben die art "web". Startseiten und Ziele stehen in vorlagen-2-8-4.js. */
THEMEN.i284.kapitel = [
  // ---------- 1: Blick hinter die Webseite ----------
  {
    titel: "Blick hinter die Webseite", bild: "bilder/informatik/i284-1.svg", info: "HTML, CSS und der Browser",
    arbeitsblatt: "IT-2-8-4-01", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "Jede Webseite besteht hinter den Kulissen aus Text. Auch diese hier. Heute schaust du dahinter, baust eine fertige Seite um und machst sie absichtlich kaputt.",
    schritte: [
      { art: "werkzeug", titel: "Drei Schichten", min: 3, info: "Schalte die Schichten nacheinander ein. Was kommt jeweils dazu?", name: "schichten",
        hilfe: [
          "Klicke von links nach rechts. Der Text bleibt immer gleich, nur seine Form ändert sich.",
          "Achte auf die Überschrift: In welcher Ansicht wird sie zum ersten Mal groß?",
        ],
      },
      { art: "lies", titel: "Zwei Sprachen für eine Seite", min: 3,
        text: [
          "<b>HTML</b> (HyperText Markup Language) beschreibt den <b>Inhalt</b> und seinen Aufbau: Das ist eine Überschrift, das ein Absatz, das ein Bild.",
          "<b>CSS</b> (Cascading Style Sheets) bestimmt das <b>Aussehen</b>: Farben, Schriften, Abstände und die Anordnung.",
          "Der <b>Browser</b>, zum Beispiel Firefox, Chrome, Edge oder Safari, liest beides und macht daraus die Seite. Damit das in jedem Browser gleich klappt, gibt es gemeinsame Regeln, die <b>Webstandards</b>. An ihnen arbeitet das <b>W3C</b>, das World Wide Web Consortium. Tim Berners-Lee, der Erfinder des Web, hat es 1994 gegründet.",
        ],
        hilfe: [
          "Vergleiche es mit einem Haus: HTML ist der Bauplan mit Wänden, Türen und Fenstern. CSS ist die Farbe an der Wand und die Einrichtung. Der Browser ist die Baufirma, die beides umsetzt.",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Eine Webseite besteht aus Text. [[HTML]] beschreibt den Inhalt und den Aufbau. [[CSS]] legt das Aussehen fest, zum Beispiel Farben und Abstände. Der [[Browser]] liest den Code und zeigt die Seite an. Das [[W3C]] arbeitet an gemeinsamen Regeln, den [[Webstandards]].", blatt: 1 },
      { art: "web", titel: "Bau eine fertige Seite um", min: 11, info: "Links steht der Code, rechts die fertige Seite. Jede Änderung siehst du sofort.", start: "ag", stufe: 1, auto: false, dateiname: "weltraum-ag", bild: "bilder/informatik/i284-w-ag.jpg", alt: "So sieht die Webseite aus",
        text: [
          "Die Weltraum-AG hat schon eine Webseite, aber manches stimmt nicht mehr. Du brauchst noch kein Vorwissen.",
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
      { art: "paare", titel: "Wer macht was?", min: 3,
        paare: [
          ["HTML", "Inhalt und Aufbau"],
          ["CSS", "Farben, Schriften und Abstände"],
          ["Browser", "liest den Code und zeigt die Seite an"],
          ["W3C", "arbeitet an gemeinsamen Regeln"],
          ["Webserver", "Computer, auf dem die Dateien einer Webseite liegen"],
        ],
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
    titel: "Das Grundgerüst", bild: "bilder/informatik/i284-2.svg", info: "Tags, Elemente und Attribute",
    arbeitsblatt: "IT-2-8-4-02", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "Heute fängst du mit einer leeren Datei an. Am Ende steht darin deine erste eigene Webseite, und jedes Zeichen davon hast du selbst getippt.",
    schritte: [
      { art: "lies", titel: "Tags sind Etiketten", min: 3,
        text: [
          "HTML besteht aus <b>Elementen</b>. Die meisten haben ein <b>Start-Tag</b> und ein <b>End-Tag</b> (gesprochen „täg“). Dazwischen steht der Inhalt. Das End-Tag erkennst du am Schrägstrich.",
          "<pre class=\"code\">&lt;h1&gt;Hallo Welt&lt;/h1&gt;</pre>",
          "Die Tags sagen dem Browser, was der Text ist. Auf der fertigen Seite sieht man sie nicht.",
          "Manche Elemente bekommen Zusatzangaben, die <b>Attribute</b>. Sie stehen im Start-Tag. Der <b>Attributwert</b> steht in Anführungszeichen, hier die Sprache Englisch:",
          "<pre class=\"code\">&lt;p lang=\"en\"&gt;Good morning&lt;/p&gt;</pre>",
        ],
        hilfe: [
          "Stell dir Klammern vor: Die erste geht auf, die zweite geht zu. &lt;h1&gt; heißt „Hier beginnt die Überschrift“, &lt;/h1&gt; heißt „Hier hört sie auf“.",
        ],
      },
      { art: "paare", titel: "Beschrifte das Element", min: 3, bild: "bilder/informatik/i284-element.svg", alt: "Element mit den Nummern 1 bis 5: 1 am Anfang, 2 und 3 im ersten Tag, 4 in der Mitte, 5 am Ende",
        paare: [
          ["1", "Start-Tag"],
          ["2", "Attribut"],
          ["3", "Attributwert"],
          ["4", "Inhalt"],
          ["5", "End-Tag"],
        ],
        hilfe: [
          "Ein Attribut hat immer zwei Teile: vor dem Gleichheitszeichen den Namen, dahinter den Wert in Anführungszeichen.",
        ],
      },
      { art: "lies", titel: "Das Grundgerüst", min: 3,
        text: [
          "Jede HTML-Datei ist gleich aufgebaut:",
          "<pre class=\"code\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"de\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;title&gt;Meine Seite&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;Willkommen&lt;/h1&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>",
          "Im Kopf (<code>head</code>) stehen Angaben für den Browser, zum Beispiel der Titel. Im Körper (<code>body</code>) steht alles, was man auf der Seite sieht. <code>utf-8</code> sorgt dafür, dass Ä, Ö, Ü und ß richtig ankommen.",
        ],
        hilfe: [
          "Du musst es nicht auswendig können. Merke dir zwei Teile: Der Kopf ist für den Browser, der Körper für die Besucher.",
        ],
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
      { art: "ordnen", titel: "Kopf oder Körper?", min: 3, gruppen: ["head", "body"],
        dinge: [
          ["Titel im Browser-Tab", 0],
          ["Überschrift", 1],
          ["Angabe des Zeichensatzes", 0],
          ["Absatz", 1],
          ["Bild", 1],
          ["Verweis auf die CSS-Datei", 0],
        ],
        hilfe: [
          "Frage dich: Sieht man es auf der Seite selbst? Dann gehört es in den Körper (body).",
        ],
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
    titel: "Texte strukturieren", bild: "bilder/informatik/i284-3.svg", info: "Listen, Hervorhebungen, Bereiche",
    arbeitsblatt: "IT-2-8-4-03", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "Stell dir ein Rezept ohne Absätze, ohne Überschrift und ohne Liste vor. Kaum jemand würde es lesen. Auch Webseiten überfliegen die meisten nur. Heute lernst du, wie man trotzdem sofort findet, was man sucht.",
    schritte: [
      { art: "werkzeug", titel: "Such die Angabe", min: 3, info: "Zweimal derselbe Inhalt, einmal als Textwüste, einmal mit Struktur. Wie schnell bist du?", name: "suchspiel",
        hilfe: [
          "Klicke direkt auf die Uhrzeit oder den Preis im Text.",
          "Beim zweiten Mal: Suche zuerst die passende Zwischenüberschrift, dann die Zeile.",
        ],
      },
      { art: "lies", titel: "Struktur mit HTML", min: 3,
        text: [
          "<b>Überschriften</b> gibt es in sechs Stufen: eine <code>h1</code> für das Thema, <code>h2</code> für jeden Abschnitt, <code>h3</code> für Unterpunkte.",
          "<b>Listen</b> bestehen aus Einträgen mit <code>li</code> (list item). Um alle Einträge herum steht <code>ul</code> für Punkte oder <code>ol</code> für Nummern:",
          "<pre class=\"code\">&lt;ul&gt;\n  &lt;li&gt;Taschenlampe&lt;/li&gt;\n  &lt;li&gt;Decke&lt;/li&gt;\n&lt;/ul&gt;</pre>",
          "<b>Hervorheben:</b> <code>strong</code> macht Wichtiges fett, <code>em</code> betont ein Wort und stellt es schräg. <code>&lt;br&gt;</code> beginnt eine neue Zeile.",
        ],
        hilfe: [
          "Denk an ein Schulbuch: Kapitelüberschrift (h1), Abschnitte (h2), Aufzählungen mit Punkten (ul) oder Nummern (ol).",
        ],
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
      { art: "ordnen", titel: "Punkte oder Nummern?", min: 2, gruppen: ["ul", "ol"],
        dinge: [
          ["Zutaten für Pfannkuchen", 0],
          ["Schritt für Schritt: So backst du sie", 1],
          ["Packliste für den Wandertag", 0],
          ["Wegbeschreibung zur Turnhalle", 1],
          ["Tabellenplätze 1 bis 3 der Bundesliga", 1],
          ["Deine Hobbys", 0],
        ],
        hilfe: [
          "Tausche in Gedanken zwei Einträge. Stimmt die Liste noch? Dann ul. Geht etwas schief? Dann ol.",
        ],
      },
      { art: "lies", titel: "Die Bereiche einer Seite", min: 3,
        text: [
          "Fast alle Webseiten haben dieselben Bereiche. HTML hat dafür eigene Elemente:",
          "<figure class=\"skizze \"><img src=\"bilder/informatik/i284-bereiche.svg\" alt=\"Seite mit header oben, nav darunter, main mit zwei section in der Mitte und footer unten\"></figure>",
          "<code>header</code> ist der Kopfbereich, <code>nav</code> das Menü, <code>main</code> der Hauptinhalt, <code>section</code> ein Abschnitt mit eigener Überschrift und <code>footer</code> der Fußbereich.",
          "Man sieht sie zunächst nicht. Aber Suchmaschinen und Vorleseprogramme finden sich damit zurecht, und später gestaltest du damit jeden Bereich.",
        ],
        hilfe: [
          "header ist der Kopf, main der Bauch, footer der Fuß. Ein section ist wie ein Kapitel im Bauch.",
        ],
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
      { art: "blatt", titel: "Plane erst, tippe später", min: 5, loesung: "<ul><li>Wandertag zur Burg: h1</li><li>Wir treffen uns …: p, darin 8:15 Uhr mit strong</li><li>Das brauchst du: h2, darunter ul mit drei li</li><li>So kommen wir hin: h2, darunter ol mit drei li</li><li>Bei Fragen …: p, am besten im footer</li></ul><p>Beim Weg ist die Reihenfolge wichtig, beim Packen nicht.</p>", blatt: 1,
        text: [
          "Auf dem Arbeitsblatt steht der Text für einen Wandertag. Schreibe neben jede Zeile, welches Element passt.",
        ],
        hilfe: [
          "Der Name der ganzen Seite ist h1. Überschriften über einem Teil sind h2.",
          "Mehrere Dinge mit einem Strich ",
          " dazwischen sind Einträge einer Liste.",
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
    titel: "Deine Webseite planen", bild: "bilder/informatik/i284-4.svg", info: "Ziele, Zielgruppe, Wireframe",
    arbeitsblatt: "IT-2-8-4-04", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt",
    start: "Bevor ein Haus gebaut wird, zeichnet jemand einen Plan. Heute planst du deine eigene Webseite und legst den Grundstein. An ihr baust du bis zur letzten Stunde weiter.",
    schritte: [
      { art: "lies", titel: "Vier Ziele", min: 3,
        text: [
          "Eine gute Webseite will vier Dinge erreichen:",
          "<ul><li><b>Inhalt vermitteln:</b> Die Besucher finden und verstehen das Wichtigste sofort.</li><li><b>Corporate Identity:</b> Farben, Schrift und Logo passen zusammen. Man erkennt auf jeder Seite, von wem sie ist.</li><li><b>Usability</b> (Benutzerfreundlichkeit): Man kommt ohne Nachdenken ans Ziel. Menü und Links sind dort, wo man sie erwartet.</li><li><b>Barrierefreiheit:</b> Alle können die Seite nutzen, auch wer schlecht sieht, nichts hört oder keine Maus bedienen kann.</li></ul>",
        ],
        hilfe: [
          "Kurz gesagt: Verstehe ich es? (Inhalt) Erkenne ich es wieder? (Corporate Identity) Finde ich mich zurecht? (Usability) Können es alle nutzen? (Barrierefreiheit)",
        ],
      },
      { art: "ordnen", titel: "Welches Ziel ist gemeint?", min: 3, gruppen: ["Inhalt", "Corporate Identity", "Usability", "Barrierefreiheit"],
        dinge: [
          ["Das Menü ist auf jeder Seite an derselben Stelle", 2],
          ["Videos haben Untertitel", 3],
          ["Das Wichtigste steht ganz oben", 0],
          ["Alle Seiten benutzen das Blau aus dem Logo", 1],
          ["Zu jedem Bild gibt es einen Text zum Vorlesen", 3],
        ],
        hilfe: [
          "Geht es um Farben und Logo? Corporate Identity. Um Menü und Klicks? Usability. Um Menschen, die nicht gut sehen oder hören? Barrierefreiheit.",
        ],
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
      { art: "werkzeug", titel: "Kannst du das lesen?", min: 5, info: "Der Kontrast sagt, wie stark sich Schrift und Hintergrund unterscheiden. Schaffst du alle drei Ziele?", name: "kontrast",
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
      { art: "blatt", titel: "Steckbrief deiner Webseite", min: 6, loesung: "<p>Beispiel: Thema: Backen. Für wen: alle, die noch nie gebacken haben. Ziel: Sie sollen ein Rezept ausprobieren. Startseite: Was man immer braucht. Seite 2: zwei Rezepte. Seite 3: eigenes Rezept einschicken. Farben: Rot und Creme.</p>", blatt: 1,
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
    titel: "Links und Navigation", bild: "bilder/informatik/i284-5.svg", info: "Pfade, Menü, gute Linktexte",
    arbeitsblatt: "IT-2-8-4-05", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Ohne Links wäre das Web kein Netz, sondern ein Stapel einzelner Seiten. Heute verbindest du deine Seiten und baust ein Menü.",
    schritte: [
      { art: "lies", titel: "So entsteht ein Link", min: 3,
        text: [
          "Ein Link ist ein Element <code>a</code> (von englisch „anchor“, Anker). Das Ziel steht im Attribut <code>href</code>:",
          "<pre class=\"code\">&lt;a href=\"training.html\"&gt;Unser Training&lt;/a&gt;</pre>",
          "<ul><li><code>training.html</code>: eine Seite aus deinem eigenen Projekt</li><li><code>https://www.br.de</code>: eine fremde Webseite, immer mit https://</li><li><code>#fragen</code>: eine Stelle auf derselben Seite, die <code>id=\"fragen\"</code> hat</li><li><code>mailto:ag@example.org</code>: öffnet das E-Mail-Programm</li></ul>",
        ],
        hilfe: [
          "Das Ziel steht versteckt im Attribut href. Der Text zwischen den Tags ist das, was man anklickt.",
        ],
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
      { art: "werkzeug", titel: "Finde den Weg", min: 4, info: "Setze den Pfad aus den Teilen zusammen. Es gibt sechs Wege.", name: "pfade",
        hilfe: [
          "Schau links im Baum: Liegt das Ziel im selben Ordner wie du? Dann genügt der Name.",
          "Bist du in einem Ordner und musst hinaus, beginnt der Pfad mit ../",
        ],
      },
      { art: "ordnen", titel: "Gute Linktexte", min: 2, info: "Vorleseprogramme lesen auf Wunsch nur die Links einer Seite vor. Versteht man sie auch ohne den Rest?", gruppen: ["gut", "schlecht"],
        dinge: [
          ["Fahrplan der S-Bahn", 0],
          ["hier", 1],
          ["Mehr", 1],
          ["Anmeldung zum Skikurs", 0],
          ["Klick mich!", 1],
          ["Speiseplan der Mensa", 0],
        ],
        hilfe: [
          "Lies nur den Linktext und halte den Rest zu. Weißt du, was dich nach dem Klick erwartet?",
        ],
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
      { art: "blatt", titel: "Pfade und Seitenbaum", min: 5, loesung: "<ul><li>training.html</li><li>bilder/logo.png</li><li>../index.html</li><li>../bilder/team.jpg</li></ul>", blatt: 1,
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
    titel: "Bilder, Ton und Video", bild: "bilder/informatik/i284-6.svg", info: "Dateien einbinden, Bildrechte",
    arbeitsblatt: "IT-2-8-4-06", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei, Kopfhörer",
    start: "Ein Foto sagt oft mehr als ein langer Absatz. Aber was sagt es jemandem, der es nicht sehen kann? Und wem gehört es überhaupt?",
    schritte: [
      { art: "lies", titel: "Ein Bild einbinden", min: 3,
        text: [
          "Bilder liegen als eigene Dateien im Projekt. Im HTML steht nur, wo sie sind:",
          "<pre class=\"code\">&lt;img src=\"bilder/rakete.jpg\" alt=\"Rakete auf der Startrampe\"&gt;</pre>",
          "<code>img</code> hat kein End-Tag. <code>src</code> (source, Quelle) ist der Pfad zur Datei. <code>alt</code> ist der <b>Alternativtext</b>: Er erscheint, wenn das Bild fehlt, und wird blinden Menschen vorgelesen.",
          "Mit <code>figure</code> und <code>figcaption</code> bekommt ein Bild eine Unterschrift. Dort nennst du auch, woher es ist.",
        ],
        hilfe: [
          "src sagt, wo das Bild liegt. alt sagt, was darauf zu sehen ist. Beides steht im selben Tag.",
        ],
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
      { art: "ordnen", titel: "Darfst du das?", min: 3, gruppen: ["ja", "nein"],
        dinge: [
          ["Dein eigenes Foto von einem Sonnenuntergang", 0],
          ["Ein Foto aus der Bildersuche ohne Angaben", 1],
          ["Ein Bild mit der Lizenz CC0", 0],
          ["Ein CC-BY-Bild, du nennst Namen und Lizenz", 0],
          ["Ein Foto deiner Freundin, die das nicht möchte", 1],
          ["Ein Film-Plakat, das du abfotografiert hast", 1],
        ],
        hilfe: [
          "Zwei Fragen: Wer hat es gemacht? Wer ist darauf zu sehen? Beide müssen einverstanden sein.",
        ],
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
      { art: "blatt", titel: "Bilder und ihre Quellen", min: 4, loesung: "<p>Mögliche Antwort: Sichtbar heißt nicht erlaubt. Jedes Bild hat eine Urheberin oder einen Urheber. Verwenden darfst du es nur mit Erlaubnis oder wenn eine Lizenz es zulässt.</p>", blatt: 1,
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
    titel: "Tabellen", bild: "bilder/informatik/i284-7.svg", info: "Daten in Zeilen und Spalten",
    arbeitsblatt: "IT-2-8-4-07", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Wie groß ist der Jupiter, wie lang ist ein Marsjahr? Drei Sätze voller Zahlen liest niemand gern. In einer Tabelle siehst du es auf einen Blick.",
    schritte: [
      { art: "lies", titel: "So ist eine Tabelle gebaut", min: 3,
        text: [
          "Eine Tabelle baust du Zeile für Zeile:",
          "<pre class=\"code\">&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Tier&lt;/th&gt;\n    &lt;th&gt;Tempo&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Gepard&lt;/td&gt;\n    &lt;td&gt;110 km/h&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</pre>",
          "<ul><li><code>table</code>: die ganze Tabelle</li><li><code>tr</code> (table row): eine Zeile</li><li><code>th</code> (table header): eine Kopfzelle, sie wird fett</li><li><code>td</code> (table data): eine normale Zelle</li><li><code>caption</code>: der Titel, er steht direkt nach <code>&lt;table&gt;</code></li></ul>",
        ],
        hilfe: [
          "Denk an ein Regal: table ist das ganze Regal, tr ein Regalbrett, th und td sind die Fächer auf dem Brett.",
        ],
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
      { art: "lies", titel: "Tabellen sind für Daten da", min: 2,
        text: [
          "Früher bauten viele ganze Webseiten aus unsichtbaren Tabellen: links das Menü, rechts der Text. Das macht heute niemand mehr. Auf dem Handy passt so eine Seite nicht auf den Bildschirm, und ein Vorleseprogramm liest alles durcheinander vor.",
          "Nimm <code>&lt;table&gt;</code> nur für <b>Daten</b>, die in Zeilen und Spalten gehören: Preise, Spielpläne, Messwerte. Für die Anordnung der Seite gibt es CSS. Das kommt in Kapitel 12.",
        ],
        hilfe: [
          "Faustregel: Könntest du es auch in Excel eintragen? Dann ist es eine Tabelle. Sonst nicht.",
        ],
      },
      { art: "blatt", titel: "Vom Papier zum Code", min: 5, kontrolle: {"frage": "Wie viele Tags hast du geschrieben? Zähle Start-Tags und End-Tags.", "code": "20"}, loesung: "<pre class=\"code\">&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Tag&lt;/th&gt;\n    &lt;th&gt;Beginn&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Dienstag&lt;/td&gt;\n    &lt;td&gt;16 Uhr&lt;/td&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Freitag&lt;/td&gt;\n    &lt;td&gt;15 Uhr&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;</pre>", blatt: 1,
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
    titel: "Formulare", bild: "bilder/informatik/i284-8.svg", info: "Eingabefelder und Datensparsamkeit",
    arbeitsblatt: "IT-2-8-4-08", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Anmelden, bestellen, suchen, abstimmen: Überall im Web füllst du Formulare aus. Heute baust du selbst eines. Und du fragst dich, welche Fragen es überhaupt stellen darf.",
    schritte: [
      { art: "lies", titel: "Fragen stellen mit HTML", min: 3,
        text: [
          "Ein Formular steckt in <code>&lt;form&gt;</code>. Zu jedem Feld gehört eine Beschriftung, das <code>&lt;label&gt;</code>:",
          "<pre class=\"code\">&lt;label for=\"mail\"&gt;E-Mail&lt;/label&gt;\n&lt;input type=\"email\" id=\"mail\" name=\"mail\"&gt;</pre>",
          "<ul><li><code>for</code> und <code>id</code> müssen <b>gleich</b> sein. Dann gehört die Beschriftung fest zum Feld, und ein Klick darauf setzt den Cursor hinein.</li><li><code>name</code> ist der Name, unter dem die Antwort abgeschickt wird.</li><li><code>type</code> sagt, was man eintragen soll: text, email, number, date, checkbox, radio.</li></ul>",
          "<code>input</code> hat kein End-Tag. <code>select</code> macht eine Auswahlliste, <code>textarea</code> ein großes Textfeld.",
        ],
        hilfe: [
          "label und input sind ein Paar. for und id sind wie zwei gleiche Aufkleber: Daran erkennt der Browser, was zusammengehört.",
        ],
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
      { art: "paare", titel: "Welches Feld passt?", min: 3,
        paare: [
          ["Geburtstag", "type=\"date\""],
          ["E-Mail-Adresse", "type=\"email\""],
          ["Zahl der Gäste", "type=\"number\""],
          ["„Ja, ich komme“", "type=\"checkbox\""],
          ["Eine von drei Antworten", "type=\"radio\""],
          ["Eine lange Nachricht", "textarea"],
        ],
        hilfe: [
          "Die Typen heißen auf Englisch so, wie man es vermutet: date ist das Datum, number die Zahl.",
          "Ein Kästchen kann man an- und abhaken. Bei radio kann nur eine Antwort gewählt sein, wie bei den Sendertasten eines alten Radios.",
        ],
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
      { art: "finde", titel: "Zu neugierig", min: 3, info: "Ein Kino verlost Freikarten. Klicke jedes Feld an, das für die Verlosung nicht nötig ist.",
        teile: [
          ["E-Mail-Adresse", ""],
          ["Geburtsdatum mit Uhrzeit", "Für die Altersgrenze genügt ein Kästchen „Ich bin mindestens 12“."],
          ["Vorname", ""],
          ["Telefonnummer der Eltern", "Der Gewinn kommt per E-Mail."],
          ["Religion", "Das geht das Kino nichts an. Solche Daten sind besonders geschützt."],
          ["Welchen Film möchtest du sehen?", ""],
          ["Name deiner Schule", "Für eine Verlosung spielt das keine Rolle."],
        ],
        hilfe: [
          "Das Kino muss dich nur erreichen und wissen, welchen Film du sehen willst. Alles andere ist zu viel. Es sind vier Felder.",
        ],
      },
      { art: "blatt", titel: "Entwirf ein Formular", min: 4, loesung: "<p>Beispiel Kuchenverkauf: Vorname (text, damit wir dich ansprechen können), Welcher Kuchen? (text, damit nicht alle dasselbe bringen), Ist Nuss drin? (checkbox, wegen Allergien). Weggelassen: Adresse, denn niemand kommt zu dir nach Hause.</p>", blatt: 1,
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
    titel: "CSS: Farben und Schrift", bild: "bilder/informatik/i284-9.svg", info: "Stilvorlagen und Regeln",
    arbeitsblatt: "IT-2-8-4-09", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Bis jetzt war deine Webseite schwarz auf weiß. Heute bekommt sie Farbe, und zwar alle drei Seiten auf einmal. Dafür brauchst du nur eine einzige Datei.",
    schritte: [
      { art: "werkzeug", titel: "Ein Inhalt, vier Gesichter", min: 3, info: "Dasselbe HTML mit vier verschiedenen Stilvorlagen. Welche passt am besten zu einer Sternwarte?", name: "schichten", daten: {"art": "stile"},
        hilfe: [
          "Achte auf Schrift, Farben und Anordnung. Der Text ist überall gleich.",
        ],
      },
      { art: "lies", titel: "So ist eine Regel gebaut", min: 3,
        text: [
          "CSS besteht aus <b>Regeln</b>:",
          "<pre class=\"code\">h1 {\n  color: gold;\n  font-size: 40px;\n}</pre>",
          "<ul><li>Der <b>Selektor</b> sagt, für welche Elemente die Regel gilt, hier für alle h1.</li><li>In den geschweiften Klammern stehen <b>Attribute</b> mit ihren <b>Werten</b>. Dazwischen steht ein Doppelpunkt, am Ende ein Semikolon.</li><li>Was zwischen <code>/*</code> und <code>*/</code> steht, ist ein <b>Kommentar</b>. Der Browser überspringt ihn.</li></ul>",
          "Alle Regeln stehen in einer eigenen Datei, der <b>Stilvorlage</b>. Im <code>&lt;head&gt;</code> jeder Seite sagst du, welche Datei gilt:",
          "<pre class=\"code\">&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</pre>",
        ],
        hilfe: [
          "Lies die Regel als Satz: „Alle h1 bekommen die Farbe Gold und die Schriftgröße 40 Pixel.“",
        ],
      },
      { art: "paare", titel: "Beschrifte die Regel", min: 2, bild: "bilder/informatik/i284-regel.svg", alt: "CSS-Regel mit den Nummern 1 bis 4: 1 vor der Klammer, 2 vor dem Doppelpunkt, 3 nach dem Doppelpunkt, 4 am Ende der Zeile",
        paare: [
          ["1", "Selektor"],
          ["2", "Attribut"],
          ["3", "Attributwert"],
          ["4", "Semikolon"],
        ],
        hilfe: [
          "Der Selektor steht ganz vorne, vor der geschweiften Klammer.",
        ],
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
      { art: "werkzeug", titel: "Farben als Code", min: 4, info: "Jede Farbe hat einen Code aus sechs Zeichen: je zwei für Rot, Grün und Blau. Mische die Zielfarben.", name: "hexfarbe",
        hilfe: [
          "ff ist die größte Zahl, 00 die kleinste.",
          "Gelb entsteht aus viel Rot und viel Grün, ohne Blau.",
          "Sind alle drei gleich, wird es Schwarz, Grau oder Weiß.",
        ],
      },
      { art: "blatt", titel: "Regeln schreiben", min: 4, loesung: "<p>a) <code>h2 { color: green; font-size: 28px; }</code></p><p>b) #ff0000 Rot, #ffffff Weiß, #ffff00 Gelb, #000000 Schwarz</p><p>c) Statt = gehört ein Doppelpunkt hin, und am Ende fehlt die geschweifte Klammer.</p>", blatt: 1,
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
    titel: "Klassen und Selektoren", bild: "bilder/informatik/i284-10.svg", info: "Genau treffen, einheitlich gestalten",
    arbeitsblatt: "IT-2-8-4-10", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Alle Absätze gelb zu machen ist einfach. Aber wie färbst du nur die zwei wichtigen? Heute lernst du, genau die Elemente zu treffen, die du meinst.",
    schritte: [
      { art: "lies", titel: "Genau treffen", min: 3,
        text: [
          "Bisher galt eine Regel für alle Elemente einer Art. So triffst du genauer:",
          "<ul><li><b>Klasse:</b> Im HTML steht <code>class=\"wichtig\"</code>, im CSS <code>.wichtig</code> mit einem Punkt. Eine Klasse darf beliebig oft vorkommen.</li><li><b>id:</b> Im HTML steht <code>id=\"kontakt\"</code>, im CSS <code>#kontakt</code> mit einer Raute. Jede id gibt es auf einer Seite nur einmal.</li><li><b>Bereich:</b> <code>nav a</code> trifft nur Links, die in <code>nav</code> stecken.</li><li><b>Mehrere:</b> <code>h1, h2</code> gilt für beide.</li></ul>",
          "<code>a:hover</code> gilt nur, solange die Maus auf dem Link steht.",
        ],
        hilfe: [
          "Eine Klasse ist wie ein Trikot: Viele können dasselbe tragen. Eine id ist wie ein Ausweis: Jeden gibt es nur einmal.",
        ],
      },
      { art: "werkzeug", titel: "Weltraum-Radar", min: 6, info: "Schreibe einen Selektor, der genau die gestrichelten Elemente trifft.", name: "selektor",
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
      { art: "lies", titel: "Wer gewinnt? Die Kaskade", min: 3,
        text: [
          "Was passiert, wenn zwei Regeln für dasselbe Element etwas Verschiedenes sagen? Das regelt die <b>Kaskade</b>, das C in CSS:",
          "<ul><li>Die <b>genauere</b> Regel gewinnt: eine id schlägt eine Klasse, eine Klasse schlägt ein Element.</li><li>Sind beide gleich genau, gewinnt die Regel, die <b>weiter unten</b> steht.</li></ul>",
          "<pre class=\"code\">p {\n  color: black;\n}\n\n.wichtig {\n  color: red;\n}</pre>",
          "Ein Absatz mit <code>class=\"wichtig\"</code> wird rot, denn die Klasse ist genauer. Manche Werte <b>vererben</b> sich: Die Schrift von <code>body</code> gilt auch für alles, was darin steckt.",
        ],
        hilfe: [
          "Denk an die Schule: Eine Regel für alle gilt nur, solange es keine genauere für deine Klasse gibt. Und wenn zwei gleich genau sind, gilt die neuere.",
        ],
      },
      { art: "aufgaben", titel: "Welche Farbe hat der Text?", min: 3,
        aufgaben: [
          ["<pre class=\"code\">p { color: blue; }\np { color: green; }</pre>Welche Farbe hat ein Absatz?", ["Blau", "*Grün"], "Beide Regeln sind gleich genau. Also gilt die untere."],
          ["<pre class=\"code\">.info { color: orange; }\np { color: blue; }</pre>Welche Farbe hat <code>&lt;p class=\"info\"&gt;</code>?", ["*Orange", "Blau"], "Die Klasse ist genauer als das Element, auch wenn sie weiter oben steht."],
          ["<pre class=\"code\">#start { color: red; }\n.info { color: green; }</pre>Welche Farbe hat <code>&lt;p id=\"start\" class=\"info\"&gt;</code>?", ["*Rot", "Grün"], "Eine id ist genauer als eine Klasse."],
        ],
        hilfe: [
          "Vergleiche zuerst, wie genau die Selektoren sind: id vor Klasse vor Element.",
          "Sind beide gleich genau? Dann gilt die Regel, die weiter unten steht.",
        ],
      },
      { art: "blatt", titel: "Dein Style-Guide", min: 4, loesung: "<p>Beispiel: Hauptfarbe #a3262a für Überschriften und Links, Hervorheben #ffe08a für Hinweise, Hintergrund #fff6e9, Schrift Verdana, sans-serif.</p>", blatt: 1,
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
    titel: "Das Box-Modell", bild: "bilder/informatik/i284-11.svg", info: "Innenabstand, Rahmen, Außenabstand",
    arbeitsblatt: "IT-2-8-4-11", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Klebt bei dir alles aneinander? Dann fehlt Luft. Für den Browser ist jedes Element eine rechteckige Box, und du bestimmst, wie viel Platz in ihr und um sie herum ist.",
    schritte: [
      { art: "werkzeug", titel: "Eine Box zum Anfassen", min: 4, info: "Verschiebe die vier Regler. Welcher macht die Box von innen größer, welcher schiebt nur andere weg?", name: "boxmodell",
        hilfe: [
          "Schiebe zuerst alle Regler außer width auf 0. Ziehe sie dann einzeln hoch.",
          "Für 300 px: Breite + zweimal Innenabstand + zweimal Rahmen muss 300 ergeben, zum Beispiel 220 + 2 · 30 + 2 · 10.",
        ],
      },
      { art: "lies", titel: "Alles ist eine Box", min: 3,
        text: [
          "Stell dir ein Paket vor. Von innen nach außen kommt:",
          "<ul><li>der <b>Inhalt</b>: das, was du verschickst</li><li><code>padding</code>, der <b>Innenabstand</b>: die Polsterung</li><li><code>border</code>, der <b>Rahmen</b>: der Karton</li><li><code>margin</code>, der <b>Außenabstand</b>: der Platz bis zum nächsten Paket</li></ul>",
          "<pre class=\"code\">.karte {\n  padding: 20px;\n  border: 4px solid gold;\n  margin-bottom: 24px;\n}</pre>",
          "Die Hintergrundfarbe füllt Inhalt und Innenabstand. Mit <code>margin-top</code>, <code>margin-left</code> und so weiter stellst du nur eine Seite ein.",
        ],
        hilfe: [
          "padding ist Platz innen, margin ist Platz außen. Der Rahmen steht dazwischen.",
        ],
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
      { art: "blatt", titel: "Beschrifte und rechne", min: 5, kontrolle: {"frage": "Wie viel Platz braucht die Box aus b) insgesamt?", "code": "354"}, loesung: "<p>a) 1 margin, 2 border, 3 padding, 4 Inhalt</p><p>b) 300 + 2 · 15 + 2 · 2 = 334 px, mit Außenabstand 334 + 2 · 10 = 354 px</p><p>c) margin, zum Beispiel margin-bottom: 20px;</p>", blatt: 1,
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
    titel: "Layout mit Flexbox und Grid", bild: "bilder/informatik/i284-12.svg", info: "Nebeneinander statt untereinander",
    arbeitsblatt: "IT-2-8-4-12", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Ohne Hilfe stapelt der Browser alles untereinander. Heute lernst du zwei Werkzeuge, mit denen du Menüs in eine Reihe und Karten in ein Raster bringst.",
    schritte: [
      { art: "werkzeug", titel: "Raketen parken", min: 6, info: "Wähle die richtigen Werte, bis alle Raketen auf den gelben Plätzen stehen. Es gibt sieben Flüge.", name: "flex",
        hilfe: [
          "justify-content verschiebt in Richtung der Reihe, align-items quer dazu.",
          "flex-start ist der Anfang, center die Mitte, flex-end das Ende.",
        ],
      },
      { art: "lies", titel: "Flexbox und Grid", min: 3,
        text: [
          "<b>Flexbox</b> stellt Dinge in eine Reihe. Gut für Menüs und Kopfzeilen:",
          "<pre class=\"code\">nav ul {\n  display: flex;\n  gap: 24px;\n}</pre>",
          "<b>Grid</b> legt Dinge in ein Raster aus Spalten. Gut für Karten und Bilder:",
          "<pre class=\"code\">.karten {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 20px;\n}</pre>",
          "<code>1fr</code> heißt: ein Teil vom freien Platz. <code>1fr 1fr 1fr</code> sind drei gleich breite Spalten, bei <code>2fr 1fr</code> ist die erste doppelt so breit. <code>display</code> schreibst du immer in das <b>äußere</b> Element, das die anderen umschließt.",
        ],
        hilfe: [
          "Flexbox ist wie eine Schlange an der Kasse: eine Reihe. Grid ist wie ein Setzkasten: Zeilen und Spalten.",
        ],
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
      { art: "paare", titel: "Was macht welches Attribut?", min: 3,
        paare: [
          ["display: flex", "stellt Elemente in eine Reihe"],
          ["display: grid", "legt Elemente in ein Raster"],
          ["gap", "Abstand zwischen den Elementen"],
          ["justify-content", "verteilt sie entlang der Reihe"],
          ["align-items", "richtet sie quer zur Reihe aus"],
          ["grid-template-columns", "Zahl und Breite der Spalten"],
        ],
        hilfe: [
          "gap heißt Lücke, columns heißt Spalten.",
        ],
      },
      { art: "blatt", titel: "Zeichne das Ergebnis", min: 4, loesung: "<ul><li>.a: A B C D in einer Reihe, dicht beieinander am linken Rand</li><li>.b: zwei Zeilen mit je zwei gleich breiten Boxen</li><li>.c: zwei Zeilen, die linke Box ist doppelt so breit wie die rechte</li><li>.d: eine Reihe, A ganz links, D ganz rechts, gleiche Lücken dazwischen</li></ul>", blatt: 1,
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
    titel: "Für jeden Bildschirm", bild: "bilder/informatik/i284-13.svg", info: "Handy, Tablet, Computer",
    arbeitsblatt: "IT-2-8-4-13", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei, wenn möglich ein Handy oder Tablet",
    start: "Viele Menschen sehen sich Webseiten nur noch auf dem Handy an. Deine sieht dort vermutlich winzig aus. Das ändern wir heute.",
    schritte: [
      { art: "werkzeug", titel: "Zieh am Rand", min: 3, info: "Mach das Fenster schmaler. Vergleiche die starre und die flexible Seite.", name: "breite",
        hilfe: [
          "Schiebe den Regler langsam nach links. Wann springt die flexible Seite auf zwei Spalten, wann auf eine?",
        ],
      },
      { art: "lies", titel: "Responsives Design", min: 3,
        text: [
          "Eine <b>responsive</b> Seite passt sich dem Bildschirm an. Dafür brauchst du drei Dinge:",
          "<b>1. Die Angabe für Handys</b> im <code>&lt;head&gt;</code>. Ohne sie tut das Handy so, als wäre es ein Computer, und zeigt alles winzig:",
          "<pre class=\"code\">&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;</pre>",
          "<b>2. Flexible Breiten</b> wie 100 % oder 1fr statt fester Pixel.",
          "<b>3. Media Queries:</b> Regeln, die nur bis zu einer bestimmten Breite gelten:",
          "<pre class=\"code\">@media (max-width: 600px) {\n  .karten {\n    grid-template-columns: 1fr;\n  }\n}</pre>",
        ],
        hilfe: [
          "Lies die Media Query als Satz: „Wenn das Fenster höchstens 600 Pixel breit ist, dann haben die Karten nur eine Spalte.“",
        ],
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
      { art: "ordnen", titel: "Starr oder flexibel?", min: 3, info: "Passt sich die Breite dem Bildschirm an?", gruppen: ["starr", "flexibel"],
        dinge: [
          ["width: 900px", 0],
          ["width: 100%", 1],
          ["grid-template-columns: 1fr 1fr", 1],
          ["grid-template-columns: 400px 400px", 0],
          ["max-width: 700px", 1],
          ["min-width: 1000px", 0],
        ],
        hilfe: [
          "Feste Pixel bei width oder min-width sind starr. Prozent, fr und max-width lassen Platz zum Schrumpfen.",
        ],
      },
      { art: "blatt", titel: "Testprotokoll", min: 5, loesung: "<p>Typische Funde: Text zu klein (viewport fehlt), seitliches Scrollen (feste Breite oder zu großes Bild), Menü bricht hässlich um (Media Query), Tabelle zu breit.</p>", blatt: 1,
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
    titel: "Testen und zeigen", bild: "bilder/informatik/i284-14.svg", info: "Prüfen, verbessern, vorstellen",
    arbeitsblatt: "IT-2-8-4-14", material: "Computer mit Tastatur, Tablet für das Arbeitsblatt, deine ZIP-Datei",
    start: "Heute wird deine Webseite fertig. Du testest sie gründlich, holst dir Rückmeldungen und zeigst sie den anderen.",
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
    titel: "Probeprüfung", bild: "bilder/informatik/i284-15.svg", info: "Übe den Leistungsnachweis",
    ohne: true, arbeitsblatt: "IT-2-8-4-15", blattname: "Angabe", blatttext: "Leg das Tablet mit der Angabe neben den Computer oder drucke sie aus.", material: "Computer mit Tastatur, Tablet für die Angabe",
    start: "Bald schreibst du den Leistungsnachweis. Hier übst du ihn einmal wie in echt: gleich viel Zeit, gleiche Regeln, anderes Thema. Am Ende siehst du sofort, was du schon kannst.",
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
          ["<pre class=\"code\">&lt;a href=\"kontakt.html\"&gt;Kontakt&lt;a&gt;</pre>Was ist hier falsch?", ["*Im End-Tag fehlt der Schrägstrich.", "href muss src heißen.", "Der Link braucht ein alt."], "Das End-Tag heißt &lt;/a&gt;. Ohne Schrägstrich beginnt ein neuer Link."],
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

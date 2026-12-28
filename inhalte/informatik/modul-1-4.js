/* Informatik, Modul 1.4: Informationsaustausch. 16 Kacheln.

   Jede Kachel dauert etwa 45 Minuten und besteht aus Schritten. Ein Schritt ist eine Bildschirmseite (oder mehrere, wenn er mehrere Aufgaben hat).
   Bei art steht, was für ein Schritt es ist, bei min die Zeit in Minuten, bei hilfe stehen die Tipps. zusatz: "Für Schnelle" zählt nicht zur Zeit.
   Alle Arten von Schritten sind in der Anleitung erklärt: README.md in diesem Ordner. */
THEMEN.i14.kapitel = [
  // ---------- 1: Nachricht, Information, Kommunikation ----------
  {
    titel: "Nachricht, Information, Kommunikation", bild: "bilder/informatik/i14-1.svg", info: "Sender, Kanal, Empfänger",
    arbeitsblatt: "IT-1-4-01", material: "Computer und Tablet mit Stift",
    start: "Dein Handy vibriert, die Ampel wird rot, jemand winkt dir zu. Überall bekommst du Nachrichten. Aber wann weißt du danach wirklich etwas Neues?",
    schritte: [
      { art: "paare", titel: "Was sagen dir diese Zeichen?", min: 3, gross: true,
        paare: [
          ["☔", "Nimm einen Schirm mit"],
          ["🚭", "Rauchen ist hier verboten"],
          ["🔕", "Das Handy ist stumm"],
          ["♻️", "Das kann man wiederverwerten"],
          ["🚻", "Hier sind die Toiletten"],
        ],
      },
      { art: "blatt", titel: "Zeichen sammeln", min: 6, loesung: "<p>Zum Beispiel das WLAN-Zeichen: Um 1800 gab es kein Funknetz. Der Mensch hätte das Bild gesehen, aber nicht gewusst, was es bedeutet.</p>", blatt: 1,
        text: [
          "Schau dich um oder denk an deinen Schulweg. Zeichne drei Zeichen auf dein Arbeitsblatt und schreib darunter, was sie dir mitteilen.",
          "Überlege dann: Welches davon hätte ein Mensch im Jahr 1800 nicht verstanden?",
        ],
        hilfe: [
          "Denk an Schilder im Schulhaus: Notausgang, Toilette, Rauchverbot, WLAN.",
          "Schreib unter jedes Zeichen einen Satz: „Das Zeichen sagt mir, dass …“",
        ],
      },
      { art: "lies", titel: "Nachricht oder Information?", min: 3,
        text: [
          "Eine <b>Nachricht</b> ist das, was bei dir ankommt: gesprochene Wörter, ein Text, ein Bild, ein Geräusch oder ein Zeichen. Du nimmst sie mit deinen Sinnen wahr, und man kann sie mit Technik speichern und verschicken.",
          "Zur <b>Information</b> wird sie erst, wenn du sie verstehst und dadurch etwas Neues weißt. Ein Brief auf Finnisch ist für dich nur eine Nachricht, wenn du kein Finnisch kannst.",
          "Auch eine Nachricht, die du schon kennst, bringt dir keine neue Information. Wenn dir zwei Leute nacheinander sagen, dass morgen Wandertag ist, erfährst du nur beim ersten Mal etwas.",
        ],
        hilfe: [
          "Eine Nachricht kommt bei dir an. Verstehst du sie und ist sie neu für dich, wird daraus eine Information.",
        ],
      },
      { art: "luecke", titel: "Halte das Wichtigste fest", min: 5, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Wörter, Bilder und Geräusche können eine [[Nachricht]] sein. Du nimmst sie mit deinen [[Sinnen]] wahr. Mit [[Technik]] kann man sie speichern und verschicken. Verstehst du die Nachricht und erfährst etwas [[Neues]], dann hast du eine [[Information]] bekommen.", stopp: "Besprecht den Lückentext in der Klasse, bevor es weitergeht.", blatt: 2 },
      { art: "blatt", titel: "Was gehört zu Kommunikation?", min: 4, blatt: 3,
        text: [
          "Sammle eine Minute lang alleine Begriffe rund um das Wort „Kommunikation“.",
          "Vergleiche dann zu zweit und kreist gemeinsam die drei wichtigsten ein.",
        ],
        hilfe: [
          "Frag dich: Wer spricht mit wem? Womit? Worüber?",
          "Beispiele: sprechen, Handy, Gesicht, Sprache, zuhören, Brief.",
        ],
      },
      { art: "lies", titel: "Das Kommunikationsmodell", min: 3,
        text: [
          "Wenn Menschen sich austauschen, spricht man von <b>Kommunikation</b>. Einer ist der <b>Sender</b>, der andere der <b>Empfänger</b>. Im Gespräch wechseln sie sich ab.",
          "Der Sender muss seinen Gedanken erst in eine Form bringen, die man übertragen kann, zum Beispiel in Sprache oder Funksignale. Das heißt <b>Codierung</b>. Die Nachricht läuft dann durch einen <b>Kanal</b>. Der Empfänger macht die Signale wieder verständlich. Das heißt <b>Decodierung</b>.",
        ],
        hilfe: [
          "Einer sendet, einer empfängt. Dazwischen liegt der Kanal, zum Beispiel die Luft. Der Sender verpackt seinen Gedanken (Codierung), der Empfänger packt ihn wieder aus (Decodierung).",
        ],
      },
      { art: "paare", titel: "Beschrifte das Modell", min: 3, info: "Zwei Kinder sprechen über Funkgeräte. Was gehört zu welcher Nummer?", bild: "bilder/informatik/i14-modell.svg", alt: "Zwei Kinder mit Funkgeräten. 1: Kind links, 2: Funkgerät links, 3: Funkwellen, 4: Funkgerät rechts, 5: Kind rechts",
        paare: [
          ["1", "Sender"],
          ["2", "Codierung"],
          ["3", "Kanal"],
          ["4", "Decodierung"],
          ["5", "Empfänger"],
        ],
      },
      { art: "blatt", titel: "Vier Kanäle und dein eigenes Modell", min: 7, loesung: "<ul><li>Schallwellen: Gespräch, Lautsprecherdurchsage</li><li>Lichtwellen: Ampel, Leuchtturm</li><li>Kabel: Festnetz, Netzwerkkabel</li><li>Funkwellen: WLAN, Radio</li><li>Anruf bei Oma: Sender bist du. Dein Telefon wandelt Sprache in Signale um (Codierung). Kanal ist das Telefonnetz. Omas Telefon macht daraus wieder Sprache (Decodierung). Empfängerin ist Oma.</li></ul>", blatt: 4,
        text: [
          "a) Finde zu jedem Kanal zwei Beispiele: Schallwellen, Lichtwellen, Kabel, Funkwellen.",
          "b) Du rufst deine Oma an und erzählst von deinem Tag. Fülle dafür die fünf Felder des Kommunikationsmodells aus.",
        ],
        hilfe: [
          "Schallwellen hörst du, Lichtwellen siehst du. Kabel kannst du anfassen, Funkwellen nicht.",
          "Beim Anruf bist du der Sender und Oma die Empfängerin. Was liegt dazwischen?",
        ],
      },
      { art: "ordnen", titel: "Wo steckt die Störung?", min: 3, gruppen: ["beim Sender", "im Kanal", "beim Empfänger"],
        dinge: [
          ["Lukas nuschelt so, dass man kein Wort versteht", 0],
          ["Auf dem Pausenhof ist es viel zu laut", 1],
          ["Das WLAN fällt mitten im Videoanruf aus", 1],
          ["Aylin schaut aufs Handy und hört nicht zu", 2],
          ["Tom kennt die Abkürzung „hdgdl“ nicht", 2],
          ["Die Durchsage enthält den falschen Raum", 0],
        ],
      },
      { art: "blatt", titel: "Wenn die Kommunikation gestört ist", min: 5, loesung: "<p>Beispiel: Ein ironischer Satz im Chat wird ernst genommen. Die Störung liegt in der Codierung, weil der Tonfall fehlt. Ein Smiley oder ein Anruf hätte geholfen.</p>", blatt: 5,
        text: [
          "Denk an drei Situationen, in denen etwas anderes angekommen ist, als gemeint war. Schreib auf, wo die Störung lag und wie es besser geklappt hätte.",
        ],
        hilfe: [
          "Denk an einen Streit in einer Chatgruppe oder an eine laute Pause.",
          "Überlege: Lag es am Sprechen, am Weg dazwischen oder am Zuhören?",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Du schreibst Emre eine Nachricht. Wer ist der Sender?", ["*du", "Emre", "das WLAN"], "Du schickst die Nachricht ab, Emre empfängt sie."],
          ["Du bekommst einen Brief auf Finnisch und kannst kein Finnisch. Was hast du bekommen?", ["*eine Nachricht, aber keine Information", "eine Information, aber keine Nachricht", "weder noch"], "Die Nachricht ist angekommen. Weil du sie nicht verstehst, erfährst du nichts Neues."],
          ["Im Schwimmbad ist es so laut, dass du deine Freundin nicht verstehst. Wo liegt das Problem?", ["beim Sender", "*im Kanal", "beim Alphabet"], "Der Lärm stört die Übertragung durch die Luft, also den Kanal."],
          ["Die Klassenleitung sagt zweimal hintereinander: „Morgen ist Wandertag.“ Was ist beim zweiten Mal neu für dich?", ["*nichts", "der Wandertag", "der Sender"], "Die Nachricht kommt zweimal an, neu ist die Information nur beim ersten Mal."],
        ],
      },
      { art: "aufgaben", titel: "Emoji-Rätsel", info: "Hier wurden Wörter mit Bildern codiert. Kannst du sie decodieren?", zusatz: "Für Schnelle",
        aufgaben: [
          ["☀️ + 🌸", "Sonnenblume", "Sonne + Blume"],
          ["🖐️ + 👟", "Handschuh", "Hand + Schuh"],
          ["🌧️ + 🏹", "Regenbogen", "Regen + Bogen"],
          ["📚 + 🪱", "Bücherwurm", "Bücher + Wurm"],
          ["❄️ + 👨", "Schneemann", "Schnee + Mann"],
        ],
      },
    ],
  },

  // ---------- 2: Analog und digital ----------
  {
    titel: "Analog und digital", bild: "bilder/informatik/i14-2.svg", info: "Anzeigen und Digitalisierung",
    arbeitsblatt: "IT-1-4-02", material: "Computer und Tablet mit Stift",
    start: "Am Lautstärkeregler einer alten Stereoanlage kannst du beliebig fein drehen. Am Handy springt die Lautstärke von Stufe zu Stufe. Genau das ist der Unterschied zwischen analog und digital.",
    schritte: [
      { art: "werkzeug", titel: "Zwei Uhren im Vergleich", min: 3, info: "Beobachte beide Uhren eine Minute lang ganz genau.", name: "uhren",
        hilfe: [
          "Schau nur auf den roten Zeiger. Bleibt er je stehen?",
          "Schau dann eine Minute auf die Digitaluhr. Wie oft ändert sie sich?",
        ],
      },
      { art: "blatt", titel: "Deine Beobachtung", min: 4, loesung: "<p>Auf der Zeigeruhr siehst du auch, wie weit die laufende Minute schon vorbei ist. Die Digitaluhr zeigt eine ganze Minute lang dieselbe Zahl.</p>", blatt: 1,
        text: [
          "Halte die Uhren dreimal an und lies beide ab. Schreib die Werte in die Tabelle.",
          "Was kannst du auf der einen Uhr sehen, auf der anderen aber nicht?",
        ],
        hilfe: [
          "Klicke auf „Anhalten“ und lies erst die Zeigeruhr ab, auch die Sekunden.",
          "Die Digitaluhr zeigt keine Sekunden. Genau das ist der Unterschied.",
        ],
      },
      { art: "lies", titel: "Analog und digital", min: 2,
        text: [
          "Viele Geräte zeigen dir Messwerte an: Uhren, Waagen, Thermometer. Es gibt dabei zwei Arten.",
          "<b>Analog:</b> Der Zeiger gleitet ohne Pause weiter. Zwischen zwei Strichen ist jeder Zwischenwert möglich.",
          "<b>Digital:</b> Die Anzeige springt. Zwischen 13:10 und 13:11 bleibt sie eine ganze Minute lang stehen. Was dazwischen liegt, siehst du nicht.",
        ],
        hilfe: [
          "Analog heißt: Der Zeiger gleitet, jeder Wert ist möglich. Digital heißt: Die Anzeige springt in festen Stufen.",
        ],
      },
      { art: "luecke", titel: "Analog und digital vergleichen", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Bei einer analogen Anzeige ändert sich der Wert [[stufenlos]]. Man kann jeden [[Zwischenwert]] ablesen. Eine digitale Anzeige kennt nur feste [[Stufen]]. Sie [[springt]] von einem Wert zum nächsten, dazwischen entsteht eine [[Lücke]].", stopp: "Besprecht den Lückentext in der Klasse.", blatt: 2 },
      { art: "ordnen", titel: "Wie zeigt das Gerät an?", min: 3, gruppen: ["analog", "digital"],
        dinge: [
          ["Flüssigkeitsthermometer am Fenster", 0],
          ["Küchenwaage mit Display", 1],
          ["Tacho mit Zeiger", 0],
          ["Punktestand auf der Anzeigetafel", 1],
          ["Fieberthermometer mit Ziffern", 1],
          ["Sanduhr", 0],
          ["Lineal", 0],
          ["Schrittzähler am Handgelenk", 1],
        ],
      },
      { art: "blatt", titel: "Geräte in deiner Umgebung", min: 4, loesung: "<p>Analog: Wasseruhr mit Zeigern, Luftdruckmesser am Fahrrad, Küchenwecker zum Drehen. Digital: Mikrowelle, Taschenrechner, Bushaltestellen-Anzeige.</p>", blatt: 3,
        text: [
          "Finde im Schulhaus oder zu Hause je drei Geräte mit analoger und mit digitaler Anzeige.",
        ],
        hilfe: [
          "Suche Geräte, die etwas messen: Zeit, Gewicht, Temperatur, Geschwindigkeit.",
          "Mit Zeiger ist es meist analog, mit Ziffern digital.",
        ],
      },
      { art: "lies", titel: "Was ist Digitalisierung?", min: 3,
        text: [
          "Beim <b>Digitalisieren</b> wird etwas Analoges gemessen und als Zahlen gespeichert. Das läuft in drei Schritten: in regelmäßigen Abständen <b>messen</b>, auf feste Stufen <b>runden</b>, als Zahl <b>speichern</b>. So arbeiten Scanner, Mikrofone und Kameras.",
          "Heute meint man mit Digitalisierung auch, dass Computer und Internet immer mehr Bereiche verändern: Du kaufst dein Ticket in der App, Roboter bauen Autos, und dein Stundenplan steht im Netz.",
        ],
        hilfe: [
          "Der Computer misst immer wieder, rundet jeden Messwert und speichert ihn als Zahl. Aus etwas Fließendem werden viele einzelne Zahlen.",
        ],
      },
      { art: "werkzeug", titel: "Eine Welle digitalisieren", min: 4, info: "Verändere beide Regler. Wann passt die blaue Treppe gut zur roten Welle? Was passiert dabei mit der Datenmenge?", name: "abtasten",
        hilfe: [
          "Schieb zuerst nur „Messungen“ ganz nach rechts. Was macht die Treppe?",
          "Schieb danach auch „Stufen“ nach rechts und lies die Bit-Zahl ab.",
        ],
      },
      { art: "blatt", titel: "Digitalisiere selbst eine Temperaturkurve", min: 7, kontrolle: {"frage": "Kontrollzahl (Summe aller Werte)", "code": "171"}, loesung: "<p>Gespeicherte Werte: 15, 16, 18, 19, 21, 22, 21, 20, 19 °C.</p><p>Verloren gehen die Werte zwischen den Messungen und die Stellen hinter dem Komma.</p>", blatt: 4,
        text: [
          "Auf deinem Arbeitsblatt siehst du, wie sich die Temperatur an einem Tag verändert hat. Miss zu jeder vollen Stunde, runde auf ganze Grad und trage die Zahlen in die Tabelle ein.",
          "Addiere am Ende alle neun gerundeten Werte. Das ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Geh von jeder Uhrzeit senkrecht nach oben bis zur Kurve und von dort waagrecht nach links.",
          "Runde auf die nächste ganze Zahl: 15,2 wird 15 und 17,8 wird 18.",
        ],
      },
      { art: "ordnen", titel: "Vorteil oder Nachteil der Digitalisierung?", min: 3, gruppen: ["Vorteil", "Nachteil"],
        dinge: [
          ["Kopien sind so gut wie das Original", 0],
          ["Ohne Strom geht nichts", 1],
          ["Daten sind in Sekunden verschickt", 0],
          ["Hacker können Daten stehlen", 1],
          ["Tausend Bücher passen auf ein Tablet", 0],
          ["Manche Berufe fallen weg", 1],
        ],
      },
      { art: "blatt", titel: "Digitalisierung in deinem Alltag", min: 4, loesung: "<p>Beispiel Musik-Streaming: Vorteil: Millionen Lieder sind sofort da. Nachteil: Ohne Internet oder Abo ist die Musik weg.</p>", blatt: 5,
        text: [
          "Nenne drei Beispiele, wo dir Digitalisierung begegnet, mit je einem Vorteil und einem Nachteil.",
        ],
        hilfe: [
          "Was war früher aus Papier und ist heute auf dem Handy?",
          "Beispiele: Fotoalbum, Stadtplan, Fahrkarte, Musik.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 2,
        aufgaben: [
          ["Eine Digitalwaage zeigt nur ganze Gramm. Etwas wiegt genau 12,7 g. Welche Zahl zeigt sie, wenn sie richtig rundet?", "13", "12,7 liegt näher an 13 als an 12."],
          ["Was passiert beim Digitalisieren eines Fotos auf Papier?", ["Das Papier wird dünner", "*Farben werden Punkt für Punkt gemessen und als Zahlen gespeichert", "Das Foto wird schärfer als vorher"], "Der Scanner misst viele einzelne Punkte."],
          ["Du misst eine Stunde lang jede Minute die Temperatur, das erste Mal nach einer Minute. Wie viele Messwerte speicherst du?", "60", "Eine Stunde hat 60 Minuten, also 60 Messungen."],
        ],
      },
      { art: "ordnen", titel: "Alte oder neue Bedeutung?", info: "Geht es um das Umwandeln in Zahlen oder um die Veränderung im Alltag?", zusatz: "Für Schnelle", gruppen: ["Umwandeln in Zahlen", "Veränderung im Alltag"],
        dinge: [
          ["Alte Dias werden eingescannt", 0],
          ["Arzttermine bucht man online", 1],
          ["Eine Schallplatte wird als Datei gespeichert", 0],
          ["Im Supermarkt gibt es Kassen zum Selbstscannen", 1],
        ],
      },
      { art: "auftrag", titel: "Pro und Contra", zusatz: "Hausaufgabe",
        liste: [
          "Suche drei weitere Vorteile und drei weitere Nachteile der Digitalisierung.",
          "Gestalte damit eine übersichtliche Seite in einem Textprogramm oder eine Folie.",
          "Gib deine Datei so ab, wie es mit deiner Lehrkraft vereinbart ist.",
        ],
      },
    ],
  },

  // ---------- 3: Codierung ----------
  {
    titel: "Codierung", bild: "bilder/informatik/i14-3.svg", info: "Morsen und andere Codes",
    arbeitsblatt: "IT-1-4-03", material: "Computer und Tablet mit Stift, Kopfhörer",
    start: "Vor dem Telefon schickten Menschen Nachrichten als kurze und lange Stromsignale durch ein Kabel. Aus nur zwei Zeichen wurden ganze Texte.",
    schritte: [
      { art: "werkzeug", titel: "Hör mal rein", min: 3, info: "Drücke auf „Anhören“. Verstehst du etwas? Tippe danach eigene Wörter ein.", name: "morse",
        hilfe: [
          "Tippe nur einen Buchstaben ein, zum Beispiel E. Wie klingt er?",
          "Öffne die Morse-Tabelle und vergleiche.",
        ],
      },
      { art: "lies", titel: "Was ist ein Code?", min: 3,
        text: [
          "Ein <b>Code</b> legt fest, durch welche Zeichen andere Zeichen ersetzt werden. So passt eine Nachricht zum Kanal: Ein Stromkabel kann keine Buchstaben übertragen, wohl aber kurze und lange Signale.",
          "1837 stellte Samuel Morse seinen Telegrafen vor. Der Morsecode kennt nur kurz (<b class=\"mo\">·</b>), lang (<b class=\"mo\">−</b>) und Pause. Häufige Buchstaben sind kurz: E ist nur ein Punkt.",
          "Sender und Empfänger brauchen denselben Code, sonst wird aus der Nachricht keine Information.",
        ],
        hilfe: [
          "Ein Code ist eine Abmachung: Dieses Zeichen steht für jenes. Beim Morsen steht jede Folge aus kurz und lang für einen Buchstaben.",
        ],
      },
      { art: "paare", titel: "Das Kommunikationsmodell beim Morsen", min: 3,
        paare: [
          ["Sender", "Person an der Morsetaste"],
          ["Codierung", "Buchstaben werden zu Punkten und Strichen"],
          ["Kanal", "Kabel zwischen den Orten"],
          ["Decodierung", "Punkte und Striche werden zu Buchstaben"],
          ["Empfänger", "Person, die am anderen Ende mitschreibt"],
        ],
      },
      { art: "blatt", titel: "Codiere", min: 6, loesung: "<ul><li>WLAN: <b class=\"mo\">·−−   ·−··   ·−   −·</b></li><li>PAUSE: <b class=\"mo\">·−−·   ·−   ··−   ···   ·</b></li><li>INFORMATIK: <b class=\"mo\">··   −·   ··−·   −−−   ·−·   −−   ·−   −   ··   −·−</b></li></ul>", blatt: 1,
        text: [
          "Schreib die drei Wörter und deinen Vornamen im Morsecode auf. Trenne die Buchstaben mit einem senkrechten Strich.",
          "Kontrolliere danach mit dem Übersetzer in Schritt 1.",
        ],
        hilfe: [
          "Such jeden Buchstaben einzeln in der Tabelle auf dem Arbeitsblatt.",
          "WLAN beginnt mit W, das ist kurz, lang, lang.",
        ],
      },
      { art: "blatt", titel: "Decodiere", min: 8, kontrolle: {"frage": "Kontrollzahl (Anzahl aller E)", "code": "9"}, loesung: "<ol><li>TABLET</li><li>HEUTE KEINE SCHULE</li><li>GUTEN MORGEN KLASSE ACHT</li></ol>", blatt: 2,
        text: [
          "Übersetze die drei Nachrichten auf deinem Arbeitsblatt. Der Strich | trennt Buchstaben, der Schrägstrich / trennt Wörter.",
          "Zähle in deinen drei Lösungen alle Buchstaben E. Das ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Nimm immer nur die Zeichen bis zum nächsten senkrechten Strich. Das ist ein Buchstabe.",
          "Kurze Codes zuerst: Ein einzelner Punkt ist E, ein einzelner Strich ist T.",
        ],
      },
      { art: "werkzeug", titel: "Morse selbst", min: 4, info: "Versuche zuerst SOS, dann deinen Vornamen.", name: "taste",
        hilfe: [
          "SOS geht so: dreimal kurz, dreimal lang, dreimal kurz.",
          "Warte nach jedem Buchstaben eine Sekunde.",
        ],
      },
      { art: "auftrag", titel: "Geheime Botschaft", min: 7, blatt: 3,
        liste: [
          "Arbeite mit jemandem zusammen, der nicht neben dir sitzt.",
          "Schreib eine kurze Nachricht mit höchstens 15 Buchstaben im Morsecode auf.",
          "Tauscht die Nachrichten aus und decodiert sie.",
          "Schreib eine Antwort, wieder im Morsecode.",
        ],
        hilfe: [
          "Nehmt ein kurzes Wort, zum Beispiel HALLO oder PAUSE.",
          "Schreibt nach jedem Buchstaben einen Strich, sonst ist der Code nicht lesbar.",
        ],
      },
      { art: "blatt", titel: "Codes sind überall", min: 7, loesung: "<ul><li>Strichcode: dicke und dünne Striche, Preise an der Kasse</li><li>Blindenschrift: fühlbare Punkte, Lesen mit den Fingern</li><li>QR-Code: schwarze und weiße Quadrate, Links öffnen</li><li>Flaggenalphabet: bunte Flaggen, Nachrichten zwischen Schiffen</li></ul>", stopp: "Sammelt eure Codes in der Klasse. Wer hat einen gefunden, den sonst niemand hat?", blatt: 4,
        text: [
          "Suche im Internet nach drei weiteren Codes. Schreib auf, welche Zeichen sie benutzen und wofür man sie braucht.",
        ],
        hilfe: [
          "Suche nach: Strichcode, QR-Code, Blindenschrift, Winkeralphabet.",
          "Frag dich bei jedem: Welche Zeichen gibt es, und wer benutzt sie?",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Wie heißt der Morsecode für A?", ["*·−", "−·", "··"], "A ist kurz lang, N ist lang kurz."],
          ["Warum sind die Pausen beim Morsen wichtig?", ["damit der Strom abkühlt", "*damit man die Buchstaben auseinanderhalten kann", "damit es besser klingt"], "Ohne Pause könnte <b class=\"mo\">··</b> ein I sein oder zweimal E."],
          ["Welcher Code besteht aus schwarzen und weißen Quadraten?", ["*QR-Code", "Morsecode", "Strichcode"], "Ein QR-Code speichert Daten in einem Muster aus Quadraten, der Strichcode in Strichen."],
        ],
      },
      { art: "werkzeug", titel: "Geheimschrift wie im alten Rom", info: "Julius Caesar soll Briefe verschlüsselt haben, indem er jeden Buchstaben um drei Stellen verschob.", zusatz: "Für Schnelle", name: "caesar" },
      { art: "aufgaben", titel: "Knacke den Code", zusatz: "Für Schnelle",
        aufgaben: [
          ["Das Wort wurde um 3 Stellen verschoben: SDXVH. Wie heißt es?", "PAUSE", "Du gehst jeweils 3 Buchstaben zurück: S wird P, D wird A, X wird U, V wird S, H wird E."],
          ["Wie viele verschiedene Verschiebungen gibt es, die das Wort wirklich verändern?", "25", "Bei 26 Buchstaben sind Verschiebungen um 1 bis 25 möglich. Bei 26 landest du wieder am Anfang."],
        ],
      },
    ],
  },

  // ---------- 4: Dezimal- und Dualsystem ----------
  {
    titel: "Dezimal- und Dualsystem", bild: "bilder/informatik/i14-4.svg", info: "Binär denken, Stellenwerte",
    arbeitsblatt: "IT-1-4-04", material: "Computer und Tablet mit Stift, drei Buntstifte",
    start: "In einem Computer gibt es nur zwei Zustände: Strom an oder Strom aus. Trotzdem kann er mit riesigen Zahlen rechnen. Ihm reichen dafür zwei Ziffern.",
    schritte: [
      { art: "ordnen", titel: "Binär oder nicht?", min: 3, info: "Binär heißt: Es gibt genau zwei Möglichkeiten.", gruppen: ["binär", "nicht binär"],
        dinge: [
          ["Lichtschalter", 0],
          ["Ampel mit drei Farben", 1],
          ["Münzwurf: Kopf oder Zahl", 0],
          ["Schulnoten", 1],
          ["Tür: offen oder zu", 0],
          ["Würfel", 1],
        ],
      },
      { art: "blatt", titel: "Was bedeutet binär?", min: 4, loesung: "<p>Binär bedeutet: Es gibt genau zwei mögliche Zustände. Beispiele: Steckdose (Stecker drin oder nicht), Tor im Fußball (drin oder nicht), Lampe am Router (an oder aus).</p>", blatt: 1,
        text: [
          "Erkläre in einem Satz, was „binär“ bedeutet. Finde dann drei eigene Beispiele mit ihren zwei Zuständen.",
        ],
        hilfe: [
          "„Bi“ kennst du vom Bi-cycle, dem Zweirad.",
          "Binär ist alles, was genau zwei Zustände hat, zum Beispiel an und aus.",
        ],
      },
      { art: "lies", titel: "Warum rechnet ein Computer mit 0 und 1?", min: 3,
        text: [
          "In einem Computer sitzen Milliarden winziger Schalter. Jeder kennt nur zwei Zustände: Strom fließt (1) oder Strom fließt nicht (0).",
          "Das hat vier Vorteile. Zwei Zustände lassen sich <b>leicht unterscheiden</b>, auch wenn eine Leitung etwas gestört ist. Die Bauteile sind <b>einfach und billig</b>. Man kann sie <b>sehr klein</b> bauen. Und sie schalten <b>sehr schnell</b>.",
          "Wir Menschen benutzen viele Zeichen. Damit der Computer sie versteht, müssen sie in 0 und 1 codiert werden.",
        ],
        hilfe: [
          "Im Computer fließt Strom oder es fließt keiner. Zwei Zustände, zwei Ziffern: 1 und 0.",
        ],
      },
      { art: "blatt", titel: "Vier Vorteile", min: 3, loesung: "<ul><li>leicht zu unterscheiden</li><li>einfache, billige Bauteile</li><li>sehr klein</li><li>sehr schnell</li></ul>", blatt: 2,
        text: [
          "Schreib die vier Vorteile aus dem Text in Stichpunkten auf. Versuche es zuerst ohne nachzusehen.",
        ],
        hilfe: [
          "Lies den Text im Schritt davor noch einmal. Dort stehen alle vier.",
          "Stichwörter: unterscheiden, Preis, Größe, Geschwindigkeit.",
        ],
      },
      { art: "luecke", titel: "Mensch und Computer", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Ein System mit genau zwei Zuständen heißt [[binär]]. Beim Computer sind das Strom an und Strom [[aus]]. Unser Dezimalsystem hat [[zehn]] Ziffern, das Dualsystem nur [[zwei]]. Texte und Zahlen müssen deshalb erst [[codiert]] werden.", blatt: 3 },
      { art: "lies", titel: "Stellenwertsysteme", min: 3,
        text: [
          "Bei 444 steht dreimal dieselbe Ziffer, aber jede ist unterschiedlich viel wert: 400, 40 und 4. Die Stelle entscheidet über den Wert.",
          "Im Dezimalsystem wird der Stellenwert nach links immer <b>10-mal</b> so groß: 1, 10, 100, 1000 … Im Dualsystem wird er immer <b>doppelt</b> so groß: 1, 2, 4, 8, 16 …",
        ],
        hilfe: [
          "Jede Stelle hat einen Wert. Im Zehnersystem sind das 1, 10, 100. Im Dualsystem sind es 1, 2, 4, 8 und so weiter, immer das Doppelte.",
        ],
      },
      { art: "tabelle", titel: "Die Dezimalzahl 4072", min: 3, kopf: ["Stellenwert", "1000", "100", "10", "1"],
        zeilen: [
          ["Ziffer", "4", "[[0]]", "[[7]]", "[[2]]"],
          ["Wert der Ziffer", "4000", "[[0]]", "[[70]]", "[[2]]"],
        ],
      },
      { art: "tabelle", titel: "Die Dualzahl 1101", min: 4, info: "Addiere am Ende alle Werte. Dann weißt du, welche Dezimalzahl es ist.", kopf: ["Stellenwert", "8", "4", "2", "1"], stopp: "Erklärt euch zu zweit: Warum ist die linke 1 mehr wert als die rechte 1?",
        zeilen: [
          ["Ziffer", "1", "[[1]]", "[[0]]", "[[1]]"],
          ["Wert der Ziffer", "8", "[[4]]", "[[0]]", "[[1]]"],
          ["Summe", "[[13]]", "", "", ""],
        ],
      },
      { art: "blatt", titel: "Zwei Tabellen", min: 6, kontrolle: {"frage": "Kontrollzahl", "code": "45"}, loesung: "<p>60 938 = 60 000 + 0 + 900 + 30 + 8</p><p>101101₂: Stellenwerte 32, 16, 8, 4, 2, 1. Also 32 + 8 + 4 + 1 = 45.</p>", blatt: 4,
        text: [
          "Fülle beide Tabellen aus: die Dezimalzahl 60&nbsp;938 und die Dualzahl 101101.",
          "Die Dezimalzahl zu 101101₂ ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Rechts steht immer die 1. Nach links geht es dezimal mal 10, dual mal 2.",
          "Multipliziere jede Ziffer mit dem Wert darüber und zähle alles zusammen.",
        ],
      },
      { art: "werkzeug", titel: "Zahlen einschalten", min: 4, info: "Löse mindestens fünf Aufgaben.", name: "schalter",
        hilfe: [
          "Beginne mit der größten Lampe, die noch in die Zahl passt.",
          "Zieh ihren Wert ab und such die nächste Lampe für den Rest.",
        ],
      },
      { art: "blatt", titel: "Lampenbilder", min: 4, loesung: "<ul><li>9 = 8 + 1, also 001001</li><li>20 = 16 + 4, also 010100</li><li>37 = 32 + 4 + 1, also 100101</li><li>63 = 32 + 16 + 8 + 4 + 2 + 1, also 111111</li></ul>", blatt: 5,
        text: [
          "Male auf dem Arbeitsblatt die Lampen aus, die für die Zahlen 9, 20, 37 und 63 leuchten müssen.",
        ],
        hilfe: [
          "Leuchtende Lampe heißt 1, dunkle Lampe heißt 0.",
          "Schreib die Stellenwerte 8, 4, 2, 1 unter die Lampen und addiere nur die leuchtenden.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Welche Ziffern gibt es im Dualsystem?", ["1 und 2", "*0 und 1", "0 bis 9"], "Zwei Ziffern genügen: 0 und 1."],
          ["Welcher Stellenwert kommt links neben der 16?", "32", "Die Stellenwerte verdoppeln sich: 16 · 2 = 32."],
          ["Wie heißt die größte Zahl mit vier Dualstellen im Dezimalsystem?", "15", "1111₂ = 8 + 4 + 2 + 1 = 15."],
          ["Welche Zahl kann keine Dualzahl sein?", ["1100", "*1201", "10000"], "Die Ziffer 2 gibt es im Dualsystem nicht."],
        ],
      },
      { art: "aufgaben", titel: "Andere Zahlensysteme", info: "Das Hexadezimalsystem hat 16 Ziffern: 0 bis 9 und dann A bis F. A steht für 10, F für 15. Programmierer benutzen es zum Beispiel für Farben.", zusatz: "Für Schnelle",
        aufgaben: [
          ["Welche Dezimalzahl steht hinter der Hexadezimalziffer C?", "12", "A = 10, B = 11, C = 12."],
          ["Der Stellenwert links von den Einern ist hier 16. Welche Dezimalzahl ist 1A?", "26", "1 · 16 + 10 = 26."],
        ],
      },
      { art: "tabelle", titel: "Die Dualzahl 11010", zusatz: "Hausaufgabe", kopf: ["Stellenwert", "[[16]]", "[[8]]", "4", "2", "1"],
        zeilen: [
          ["Ziffer", "1", "1", "[[0]]", "[[1]]", "[[0]]"],
          ["Wert der Ziffer", "[[16]]", "[[8]]", "[[0]]", "[[2]]", "[[0]]"],
          ["Summe", "[[26]]", "", "", "", ""],
        ],
      },
    ],
  },

  // ---------- 5: Von dezimal nach dual ----------
  {
    titel: "Von dezimal nach dual", bild: "bilder/informatik/i14-5.svg", info: "Teilen mit Rest",
    arbeitsblatt: "IT-1-4-05", material: "Computer und Tablet mit Stift",
    start: "Du tippst 13 in den Taschenrechner. Bevor er rechnet, macht er daraus 1101. Diesen Trick lernst du jetzt.",
    schritte: [
      { art: "aufgaben", titel: "Weißt du es noch?", min: 4,
        aufgaben: [
          ["Welche Dezimalzahl ist 1010₂?", "10", "8 + 2 = 10."],
          ["Welche Dezimalzahl ist 111₂?", "7", "4 + 2 + 1 = 7."],
          ["Welcher Stellenwert kommt links neben der 32?", "64", "Die Stellenwerte verdoppeln sich."],
        ],
      },
      { art: "lies", titel: "So wird aus 25 eine Dualzahl", min: 3,
        text: [
          "Teile immer wieder durch 2 und notiere den Rest. Mit dem Ergebnis rechnest du in der nächsten Zeile weiter, bis 0 herauskommt.",
          "<div class='tabelle'><table><thead><tr><th>Rechnung</th><th>Ergebnis</th><th>Rest</th></tr></thead><tbody><tr><td>25 : 2</td><td>12</td><td>1</td></tr><tr><td>12 : 2</td><td>6</td><td>0</td></tr><tr><td>6 : 2</td><td>3</td><td>0</td></tr><tr><td>3 : 2</td><td>1</td><td>1</td></tr><tr><td>1 : 2</td><td>0</td><td>1</td></tr></tbody></table></div>",
          "Lies die Reste <b>von unten nach oben</b>: 25₁₀ = 11001₂. Die kleine Zahl verrät das Zahlensystem.",
        ],
        hilfe: [
          "Teile immer durch 2 und schreib den Rest auf (0 oder 1). Bist du bei 0 angekommen, lies die Reste von unten nach oben.",
        ],
      },
      { art: "werkzeug", titel: "Rechne mit", min: 6, info: "Schreib jeden Schritt auf dein Arbeitsblatt, bevor du klickst.", name: "teilen", blatt: 1,
        hilfe: [
          "Gerade Zahlen haben Rest 0, ungerade Zahlen haben Rest 1.",
          "Rechne jede Zeile erst selbst, dann klicke auf „Nächster Schritt“.",
        ],
      },
      { art: "tabelle", titel: "Jetzt du: Wandle 22 um", min: 5, kopf: ["Rechnung", "Ergebnis", "Rest"],
        zeilen: [
          ["22 : 2", "[[11]]", "[[0]]"],
          ["[[11]] : 2", "[[5]]", "[[1]]"],
          ["[[5]] : 2", "[[2]]", "[[1]]"],
          ["2 : 2", "[[1]]", "[[0]]"],
          ["1 : 2", "[[0]]", "[[1]]"],
          ["Dualzahl", "[[10110]]", ""],
        ],
      },
      { art: "blatt", titel: "Drei Zahlen alleine", min: 10, kontrolle: {"frage": "Kontrollzahl (Anzahl aller Einsen)", "code": "12"}, loesung: "<ul><li>29₁₀ = 11101₂</li><li>54₁₀ = 110110₂</li><li>83₁₀ = 1010011₂</li></ul>", blatt: 2,
        text: [
          "Wandle 29, 54 und 83 ins Dualsystem um. Rechne auf dem Arbeitsblatt.",
          "Zähle in deinen drei Ergebnissen alle Einsen zusammen. Das ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Fang so an: Zahl : 2 = Ergebnis, Rest 0 oder 1. Schreib das Ergebnis in die nächste Zeile.",
          "Hör auf, wenn 0 herauskommt. Lies von unten nach oben.",
        ],
      },
      { art: "lies", titel: "Ein zweiter Weg: Stellenwerte abziehen", min: 3,
        text: [
          "Du kannst auch fragen: Welcher Stellenwert passt gerade noch hinein? Beispiel 45: 32 passt, Rest 13. 16 passt nicht. 8 passt, Rest 5. 4 passt, Rest 1. 2 passt nicht. 1 passt, Rest 0.",
          "Für „passt“ schreibst du 1, für „passt nicht“ 0. Ergebnis: 45₁₀ = 101101₂. Bei kleinen Zahlen geht das oft schneller.",
        ],
        hilfe: [
          "Such den größten Stellenwert, der hineinpasst, und zieh ihn ab. Dafür schreibst du eine 1. Passt ein Wert nicht, schreibst du eine 0.",
        ],
      },
      { art: "blatt", titel: "Teste beide Wege", min: 6, loesung: "<ul><li>42 = 32 + 8 + 2, also 101010₂</li><li>99 = 64 + 32 + 2 + 1, also 1100011₂</li></ul>", blatt: 3,
        text: [
          "Wandle 42 und 99 um, diesmal durch Abziehen. Entscheide dann, welcher Weg dir besser gefällt, und begründe es.",
        ],
        hilfe: [
          "Schreib dir zuerst die Stellenwerte auf: 32, 16, 8, 4, 2, 1.",
          "Beide Wege müssen dieselbe Dualzahl ergeben.",
        ],
      },
      { art: "werkzeug", titel: "Endlos-Training", min: 5, info: "Schaffst du acht richtige hintereinander?", name: "training", daten: "dual",
        hilfe: [
          "Schreib dir 32, 16, 8, 4, 2, 1 auf einen Zettel.",
          "Ist die Zahl ungerade, endet die Dualzahl auf 1.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Wandle 10₁₀ ins Dualsystem um.", "1010", "10 : 2 = 5 R 0, 5 : 2 = 2 R 1, 2 : 2 = 1 R 0, 1 : 2 = 0 R 1. Von unten gelesen: 1010."],
          ["Welche Zahl endet im Dualsystem mit einer 1?", ["28", "*37", "50"], "Nur ungerade Zahlen brauchen den Stellenwert 1."],
          ["Eine Zahl endet im Dualsystem mit einer 0. Was weißt du über sie?", ["Sie ist ungerade", "*Sie ist gerade", "Sie ist kleiner als 10"], "Ohne den Stellenwert 1 entstehen nur gerade Zahlen."],
        ],
      },
      { art: "aufgaben", titel: "Größere Zahlen", zusatz: "Für Schnelle",
        aufgaben: [
          ["Wandle 200₁₀ ins Dualsystem um.", "11001000", "128 + 64 + 8 = 200."],
          ["Wandle 255₁₀ ins Dualsystem um.", "11111111", "Alle acht Stellenwerte zusammen ergeben 255."],
          ["Wie viele Stellen hat 256 im Dualsystem?", "9", "256₁₀ = 100000000₂."],
        ],
      },
    ],
  },

  // ---------- 6: Von dual nach dezimal ----------
  {
    titel: "Von dual nach dezimal", bild: "bilder/informatik/i14-13.svg", info: "Stellenwerte addieren",
    arbeitsblatt: "IT-1-4-06", material: "Computer und Tablet mit Stift",
    start: "Dein Computer hat gerechnet, und heraus kam 11110. Was heißt das für uns Menschen? Heute gehst du den Weg zurück.",
    schritte: [
      { art: "memo", titel: "Zum Aufwärmen", min: 4,
        paare: [
          ["3₁₀", "11₂"],
          ["5₁₀", "101₂"],
          ["8₁₀", "1000₂"],
          ["10₁₀", "1010₂"],
          ["15₁₀", "1111₂"],
          ["16₁₀", "10000₂"],
        ],
      },
      { art: "lies", titel: "So wird aus 1011₂ eine Dezimalzahl", min: 3,
        text: [
          "<b>Schritt 1:</b> Schreib über jede Ziffer den Stellenwert. Beginne rechts mit 1 und verdopple nach links: 8, 4, 2, 1.",
          "<b>Schritt 2:</b> Addiere alle Stellenwerte, unter denen eine 1 steht: 8 + 2 + 1 = 11.",
          "<b>Schritt 3:</b> Schreib das Ergebnis auf: 1011₂ = 11₁₀.",
        ],
        hilfe: [
          "Schreib über jede Ziffer den Stellenwert, rechts beginnend mit 1, dann 2, 4, 8. Zähle nur die Werte zusammen, unter denen eine 1 steht.",
        ],
      },
      { art: "tabelle", titel: "Jetzt du: Wandle 10011₂ um", min: 4, kopf: ["Stellenwert", "[[16]]", "[[8]]", "[[4]]", "[[2]]", "[[1]]"],
        zeilen: [
          ["Ziffer", "1", "0", "0", "1", "1"],
          ["Wert", "[[16]]", "[[0]]", "[[0]]", "[[2]]", "[[1]]"],
          ["Summe", "[[19]]", "", "", "", ""],
        ],
      },
      { art: "blatt", titel: "Vier Zahlen alleine", min: 10, kontrolle: {"frage": "Kontrollzahl (größtes − kleinstes Ergebnis)", "code": "235"}, loesung: "<ul><li>101₂ = 4 + 1 = 5₁₀</li><li>110101₂ = 32 + 16 + 4 + 1 = 53₁₀</li><li>1001110₂ = 64 + 8 + 4 + 2 = 78₁₀</li><li>11110000₂ = 128 + 64 + 32 + 16 = 240₁₀</li></ul>", blatt: 1,
        text: [
          "Wandle die vier Dualzahlen auf dem Arbeitsblatt um.",
          "Ziehe das kleinste Ergebnis vom größten ab. Das ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Schreib über jede Ziffer von rechts nach links: 1, 2, 4, 8, 16.",
          "Addiere nur dort, wo eine 1 steht.",
        ],
      },
      { art: "ordnen", titel: "Größer oder kleiner?", min: 3, info: "Entscheide, ohne umzurechnen. Wie ist die linke Zahl?", gruppen: ["größer", "kleiner"], stopp: "Erklärt euch die Regel: Woran erkennt man die größere Dualzahl sofort?",
        dinge: [
          ["1000₂ als 111₂", 0],
          ["10110₂ als 11001₂", 1],
          ["100000₂ als 11111₂", 0],
          ["1011₂ als 1101₂", 1],
        ],
      },
      { art: "blatt", titel: "Forscherauftrag: Null anhängen", min: 6, loesung: "<p>3 wird 6, 5 wird 10, 14 wird 28: Die Zahl verdoppelt sich, weil jede Ziffer um eine Stelle nach links rutscht. Hängst du eine 1 an, kommt zusätzlich 1 dazu: doppelt plus 1.</p>", blatt: 2,
        text: [
          "Hänge an 11₂, 101₂ und 1110₂ rechts eine 0 an und vergleiche die Dezimalzahlen. Was fällt dir auf?",
          "Finde auch heraus, was beim Anhängen einer 1 passiert.",
        ],
        hilfe: [
          "Rechne zuerst 11₂ und dann 110₂ um. Vergleiche die beiden Ergebnisse.",
          "Im Zehnersystem macht eine angehängte 0 aus 7 eine 70. Was passiert hier?",
        ],
      },
      { art: "werkzeug", titel: "Endlos-Training", min: 5, info: "Schaffst du acht richtige hintereinander?", name: "training", daten: "dezimal",
        hilfe: [
          "Schreib über die Ziffern von rechts nach links: 1, 2, 4, 8, 16, 32.",
        ],
      },
      { art: "blatt", titel: "Gemischte Aufgaben", min: 5, loesung: "<ul><li>11011₂ = 27₁₀</li><li>33₁₀ = 100001₂</li><li>1000001₂ = 65₁₀</li><li>70₁₀ = 1000110₂</li></ul>", blatt: 3,
        text: [
          "Jetzt geht es in beide Richtungen. Ergänze die Tabelle auf dem Arbeitsblatt.",
        ],
        hilfe: [
          "Von dual nach dezimal: Stellenwerte addieren. Von dezimal nach dual: durch 2 teilen.",
          "Prüfe dich, indem du dein Ergebnis zurückrechnest.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Wandle 110₂ ins Dezimalsystem um.", "6", "4 + 2 + 0 = 6."],
          ["Wandle 10101₂ ins Dezimalsystem um.", "21", "16 + 4 + 1 = 21."],
          ["Wandle 100110₂ ins Dezimalsystem um.", "38", "32 + 4 + 2 = 38."],
          ["Welche Zahl ist gleich 12₁₀?", ["1010₂", "*1100₂", "1111₂"], "8 + 4 = 12."],
        ],
      },
      { art: "aufgaben", titel: "Knobelei", zusatz: "Für Schnelle",
        aufgaben: [
          ["Eine Dualzahl hat sechs Stellen und nur eine Eins. Wie groß ist sie im Dezimalsystem?", "32", "100000₂ = 32."],
          ["Welches ist die größte Dezimalzahl mit acht Dualstellen?", "255", "128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255."],
          ["Rechne im Dezimalsystem: 1101₂ + 110₂ = ?", "19", "13 + 6 = 19."],
        ],
      },
    ],
  },

  // ---------- 7: Rover-Mission 1: Text und Ton ----------
  {
    titel: "Rover-Mission 1: Text und Ton", bild: "bilder/informatik/i14-6.svg", info: "Nachrichten vom Mars entschlüsseln",
    arbeitsblatt: "IT-1-4-07", material: "Computer und Tablet mit Stift, Kopfhörer",
    start: "Der Rover „Rosti“ sendet vom Mars Nachrichten zur Erde. Angekommen sind nur 0 und 1. Hilf dem Kontrollzentrum: Was hat Rosti geschickt?",
    schritte: [
      { art: "luecke", titel: "Station 1: Was du schon weißt", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Computer arbeiten [[binär]], also nur mit zwei Zeichen: 0 und [[1]]. Auch der [[Morsecode]] kommt mit kurzen und langen Signalen aus. Wer eine Nachricht verstehen will, muss sie [[decodieren]]. Dafür muss er den [[Code]] kennen.", blatt: 1 },
      { art: "aufgaben", titel: "Station 2: Der erste Funkspruch", min: 3, info: "Rosti morst, um die Verbindung zu testen.",
        aufgaben: [
          ["Decodiere: <b class=\"mo\">·−·   −−−   ···−   ·   ·−·      −···   ·   ·−·   ·   ··   −</b>", "ROVER BEREIT", "Die Tabelle findest du im Kapitel „Codierung“."],
        ],
      },
      { art: "paare", titel: "Station 3: Welche Datei ist das?", min: 2, info: "An der Dateiendung erkennt man, was in einer Datei steckt.",
        paare: [
          ["krater.jpg", "Bild"],
          ["bericht.docx", "Text"],
          ["wind.mp3", "Ton"],
          ["landung.mp4", "Video"],
        ],
      },
      { art: "blatt", titel: "Dateiarten auf deinem Tablet", min: 4, loesung: "<ul><li>Bild: .jpg, .png, .gif</li><li>Text: .docx, .pdf, .txt</li><li>Ton: .mp3, .wav, .m4a</li><li>Video: .mp4, .mov</li></ul>", blatt: 2,
        text: [
          "Schau in die Dateien-App deines Tablets oder in einen Ordner am Computer. Trage zu jeder Dateiart passende Endungen und ein Programm ein.",
        ],
        hilfe: [
          "Öffne die Dateien-App und tippe lange auf eine Datei. Unter „Informationen“ steht die Art.",
          "Häufige Endungen: jpg, pdf, mp3, mp4, docx.",
        ],
      },
      { art: "lies", titel: "Station 4: So entschlüsselst du Texte", min: 3,
        text: [
          "Bei Rostis Nachrichten fehlt die Endung. Zum Glück wissen wir: Zuerst kommt ein Text im <b>ASCII-Code</b>. Dort hat jedes Zeichen eine Nummer, gespeichert in 8 Bit.",
          "<b>Schritt 1:</b> Teile die Nachricht in 8er-Blöcke. <b>Schritt 2:</b> Rechne jeden Block in eine Dezimalzahl um. <b>Schritt 3:</b> Sieh in der Tabelle nach.",
          "<ul class='tab'><li><b>A</b> 65</li><li><b>B</b> 66</li><li><b>C</b> 67</li><li><b>D</b> 68</li><li><b>E</b> 69</li><li><b>F</b> 70</li><li><b>G</b> 71</li><li><b>H</b> 72</li><li><b>I</b> 73</li><li><b>J</b> 74</li><li><b>K</b> 75</li><li><b>L</b> 76</li><li><b>M</b> 77</li><li><b>N</b> 78</li><li><b>O</b> 79</li><li><b>P</b> 80</li><li><b>Q</b> 81</li><li><b>R</b> 82</li><li><b>S</b> 83</li><li><b>T</b> 84</li><li><b>U</b> 85</li><li><b>V</b> 86</li><li><b>W</b> 87</li><li><b>X</b> 88</li><li><b>Y</b> 89</li><li><b>Z</b> 90</li></ul>",
          "Beispiel: 01000011 = 64 + 2 + 1 = 67. Das ist ein C. Tipp: Alle Großbuchstaben beginnen mit 010. Die 64 ist also immer dabei.",
        ],
        hilfe: [
          "Immer 8 Ziffern sind ein Zeichen. Rechne sie in eine Dezimalzahl um und such diese Zahl in der Tabelle.",
        ],
      },
      { art: "blatt", titel: "Rostis Textnachricht", min: 9, kontrolle: {"frage": "Kontrollzahl (Summe der fünf Zahlen)", "code": "383"}, loesung: "<p>83 = S, 84 = T, 65 = A, 85 = U, 66 = B. Rosti meldet: STAUB.</p>", blatt: 3,
        text: [
          "Übersetze die Nachricht auf deinem Arbeitsblatt. Sie besteht aus fünf Buchstaben.",
          "Addiere die fünf Dezimalzahlen. Das ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Zieh nach jeweils 8 Ziffern einen Strich.",
          "Große Buchstaben beginnen mit 010. Rechne: 64 plus der Rest.",
        ],
      },
      { art: "blatt", titel: "Schick eine Antwort", min: 5, loesung: "<p>Beispiel TEE: T = 84 = 01010100, E = 69 = 01000101, E = 69 = 01000101</p>", blatt: 4,
        text: [
          "Antworte Rosti mit einem Wort aus drei oder vier Buchstaben. Codiere jeden Buchstaben in 8 Bit.",
          "Lass deine Nachricht von jemandem in der Klasse entschlüsseln.",
        ],
        hilfe: [
          "Nimm ein kurzes Wort wie JA oder OK.",
          "Such die Zahl des Buchstabens. Zieh 64 ab und wandle den Rest in fünf Stellen um. Davor kommt 010.",
        ],
      },
      { art: "lies", titel: "Station 5: So entschlüsselst du Töne", min: 2,
        text: [
          "Für einfache Melodien braucht Rosti nur acht Töne. Drei Bit genügen, denn 2 · 2 · 2 = 8. Teile die Nachricht also in 3er-Blöcke und sieh in der Tontabelle nach.",
          "Echte Musikdateien speichern statt Tönen viele tausend Messwerte pro Sekunde. Deshalb sind sie viel größer.",
        ],
        hilfe: [
          "Immer 3 Ziffern sind ein Ton. Rechne sie um und schau in der Liste nach.",
        ],
      },
      { art: "werkzeug", titel: "Rostis Melodie", min: 6, info: "Schreib die Töne auch auf dein Arbeitsblatt.", name: "melodie", blatt: 5,
        hilfe: [
          "Die ersten drei Ziffern sind Ton 1, die nächsten drei Ton 2.",
          "Such den Dreierblock in der Liste mit den Tönen.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["A hat die Nummer 65. Welche Nummer hat E?", "69", "A 65, B 66, C 67, D 68, E 69."],
          ["Decodiere mit ASCII: 01000010", "B", "64 + 2 = 66, das ist B."],
          ["Was passiert, wenn man Ton pro Sekunde öfter misst?", ["Die Datei wird kleiner", "*Der Klang wird genauer, die Datei größer", "Das Lied wird schneller"], "Mehr Messwerte bilden die Schallwelle genauer ab, brauchen aber mehr Speicher."],
          ["Wie viele verschiedene Töne kann man mit 4 Bit unterscheiden?", "16", "2 · 2 · 2 · 2 = 16."],
        ],
      },
      { art: "frei", titel: "Eine eigene Melodie", zusatz: "Für Schnelle",
        felder: [
          ["Erfinde eine Melodie aus sechs Tönen und codiere sie mit 3 Bit pro Ton. Wer kann sie entschlüsseln?", ""],
        ],
      },
    ],
  },

  // ---------- 8: Rover-Mission 2: Bilder und Finale ----------
  {
    titel: "Rover-Mission 2: Bilder und Finale", bild: "bilder/informatik/i14-14.svg", info: "Pixel und drei geheime Nachrichten",
    arbeitsblatt: "IT-1-4-08", material: "Computer und Tablet mit Stift, Kopfhörer",
    start: "Rosti hat noch mehr geschickt: ein Bild, und am Ende drei Nachrichten, bei denen niemand weiß, ob es Text, Ton oder Bild ist. Jetzt bist du als Expertin oder Experte gefragt.",
    schritte: [
      { art: "lies", titel: "So entschlüsselst du Bilder", min: 2,
        text: [
          "Ein digitales Bild besteht aus lauter kleinen Quadraten, den <b>Pixeln</b>. Bei Schwarz-Weiß reicht ein Bit pro Pixel: 1 ist schwarz, 0 ist weiß.",
          "Rosti schickt nur quadratische Bilder. <b>Schritt 1:</b> Zähle die Ziffern. 36 Ziffern ergeben ein Quadrat mit 6 mal 6. <b>Schritt 2:</b> Schreib immer 6 Ziffern in eine Zeile. <b>Schritt 3:</b> Male jede 1 schwarz aus.",
        ],
        hilfe: [
          "Jede Ziffer ist ein Kästchen. 1 heißt schwarz, 0 heißt weiß.",
        ],
      },
      { art: "blatt", titel: "Dein erstes Bild", min: 5, loesung: "<p>Das Bild zeigt ein Haus mit zwei Fenstern und einer Tür:</p><pre>□ □ ■ ■ □ □ \n□ ■ ■ ■ ■ □ \n■ ■ ■ ■ ■ ■ \n■ □ ■ ■ □ ■ \n■ ■ ■ ■ ■ ■ \n■ ■ □ □ ■ ■ </pre>", blatt: 1,
        text: [
          "Übertrage die 36 Ziffern Zeile für Zeile in das Raster und male jede 1 schwarz aus. Was siehst du?",
        ],
        hilfe: [
          "Teile die 36 Ziffern in 6 Gruppen zu je 6. Jede Gruppe ist eine Zeile.",
          "Male nur die Kästchen mit einer 1 aus.",
        ],
      },
      { art: "werkzeug", titel: "Rostis Foto", min: 5, info: "Male das Bild Zeile für Zeile.", name: "bildcode",
        hilfe: [
          "Arbeite Zeile für Zeile. Decke die anderen Zeilen mit dem Finger ab.",
        ],
      },
      { art: "blatt", titel: "Zeichne und codiere selbst", min: 8, blatt: 2,
        text: [
          "Male ein eigenes Bild mit 8 mal 8 Pixeln und schreib zu jeder Zeile den Code.",
          "Gib nur den Code an eine andere Person weiter. Kommt bei ihr dasselbe Bild heraus?",
        ],
        hilfe: [
          "Einfache Formen gelingen am besten: Herz, Haus, Buchstabe.",
          "Schreib neben jede Zeile acht Ziffern. Zähle nach!",
        ],
      },
      { art: "lies", titel: "Und farbige Bilder?", min: 2,
        text: [
          "Mit einem Bit pro Pixel gibt es nur zwei Farben. Mit 2 Bit sind es schon 4 Farben, mit 8 Bit 256 und mit 24 Bit mehr als 16 Millionen. Wie viele Bit ein Pixel bekommt, nennt man <b>Farbtiefe</b>.",
          "Mehr Pixel und mehr Farben machen ein Bild schöner, aber die Datei größer.",
        ],
        hilfe: [
          "Je mehr Bit ein Pixel bekommt, desto mehr Farben sind möglich. Dafür wird die Datei größer.",
        ],
      },
      { art: "aufgaben", titel: "Rechne nach", min: 4,
        aufgaben: [
          ["Ein Schwarz-Weiß-Bild ist 10 Pixel breit und 8 Pixel hoch. Wie viele Bit braucht es?", "80", "10 · 8 = 80 Pixel mit je einem Bit."],
          ["Dasselbe Bild mit 10 mal 8 Pixeln soll 256 Farben haben, also 8 Bit pro Pixel. Wie viele Bit braucht es jetzt?", "640", "80 · 8 = 640 Bit."],
          ["Wie viele Byte sind das?", "80", "640 : 8 = 80 Byte."],
        ],
      },
      { art: "ordnen", titel: "Finale: Was ist was?", min: 4, info: "Drei Nachrichten ohne Dateiendung. Zähle die Ziffern: Text braucht 8er-Blöcke, Töne brauchen 3er-Blöcke, ein Bild ist ein Quadrat.", gruppen: ["Text", "Melodie", "Bild"],
        dinge: [
          ["Nachricht A: 40 Ziffern", 0],
          ["Nachricht B: 21 Ziffern", 1],
          ["Nachricht C: 49 Ziffern", 2],
        ],
      },
      { art: "blatt", titel: "Finale: Entschlüssle alle drei", min: 11, blatt: 3,
        text: [
          "Entschlüssle die drei Nachrichten auf deinem Arbeitsblatt. Die ASCII-Tabelle und die Töne stehen unten auf dem Blatt.",
          "Prüfe deine Ergebnisse im nächsten Schritt.",
        ],
        hilfe: [
          "Zähle zuerst die Ziffern. Lässt sich die Anzahl durch 8 teilen? Dann ist es wahrscheinlich Text.",
          "Bei 3er-Blöcken ist es eine Melodie, bei 49 Ziffern ein Bild mit 7 mal 7.",
        ],
      },
      { art: "aufgaben", titel: "Finale: Prüfe deine Lösungen", min: 3,
        aufgaben: [
          ["Was steht in Nachricht A?", "LEBEN", "76 = L, 69 = E, 66 = B, 69 = E, 78 = N"],
          ["Welche sieben Töne stehen in Nachricht B? Schreib sie hintereinander, zum Beispiel CDEF.", "EDCDEEE", "010 = E, 001 = D, 000 = C, 001 = D und dreimal 010 = E."],
          ["Was zeigt Nachricht C?", ["ein Haus", "*ein Gesicht", "einen Pfeil"], "Runder Rand, zwei Augen und ein Mund. Rosti freut sich: Er hat Leben gefunden!"],
        ],
      },
      { art: "werkzeug", titel: "Schick selbst eine Bildnachricht", zusatz: "Für Schnelle", name: "pixel" },
    ],
  },

  // ---------- 9: Das Rätsel im Serverraum ----------
  {
    titel: "Das Rätsel im Serverraum", bild: "bilder/informatik/i14-11.svg", info: "Zehn Schlösser, alles aus 1.4",
    arbeitsblatt: "IT-1-4-09", material: "Computer und Tablet mit Stift, Schmierpapier",
    start: "Freitag, 13 Uhr: Die Tür zum Serverraum ist zugefallen, und drinnen blinkt der Schulserver. Zehn Schlösser trennen dich vom Hauptschalter. Alles, was du brauchst, hast du in den letzten Stunden gelernt.",
    schritte: [
      { art: "lies", titel: "Dein Spickzettel", min: 2,
        text: [
          "Morse: C <b class=\"mo\">−·−·</b>, H <b class=\"mo\">····</b>, I <b class=\"mo\">··</b>, L <b class=\"mo\">·−··</b>, T <b class=\"mo\">−</b>",
          "Stellenwerte: 128, 64, 32, 16, 8, 4, 2, 1",
          "ASCII: A = 65, B = 66, C = 67 und so weiter",
          "Töne: C 000, D 001, E 010, F 011, G 100, A 101, H 110",
          "Bild: 1 = schwarz, 0 = weiß",
        ],
        hilfe: [
          "Text: immer 8 Ziffern. Ton: immer 3 Ziffern. Bild: 1 schwarz, 0 weiß. Stellenwerte: 1, 2, 4, 8, 16, 32.",
        ],
      },
      { art: "schloesser", titel: "Der Weg zum Hauptschalter", min: 28, info: "Ihr könnt zu zweit arbeiten. Notiert jede Lösung auf dem Arbeitsblatt, ihr braucht einige davon später wieder.", ende: "Geschafft! Der Hauptschalter klickt, der Server läuft wieder, und das Wochenende ist gerettet.", blatt: 1,
        aufgaben: [
          ["Schloss 1: Im Dunkeln blinkt eine Lampe: <b class=\"mo\">·−··   ··   −·−·   ····   −</b>. Welches Wort ist das?", "LICHT", "Sieh jeden Buchstaben auf dem Spickzettel nach."],
          ["Schloss 2: Es wird hell. An einem Schrank steht 10110₂. Welche Schranknummer ist das im Dezimalsystem?", "22", "16 + 4 + 2 = 22."],
          ["Schloss 3: Der Schlüssel liegt im nächsten Schrank, also in Nummer 23. Gib die Nummer dual ein.", "10111", "16 + 4 + 2 + 1 = 23, also 10111."],
          ["Schloss 4: Auf dem Bildschirm steht 01001111 01001011. Was heißt das im ASCII-Code?", "OK", "79 ist O, 75 ist K."],
          ["Schloss 5: Am Hauptkabel hängt ein Zettel: „Nimm den Stecker mit der kleinsten dreistelligen Dualzahl.“ Welche Nummer hat er im Dezimalsystem?", "4", "Die kleinste dreistellige Dualzahl ist 100₂, das ist 4."],
          ["Schloss 6: Ein Lautsprecher will drei Töne hören: 100 010 000. Gib die drei Buchstaben ein.", "GEC", "100 ist G, 010 ist E, 000 ist C."],
          ["Schloss 7: Ein Pixelbild mit 5 mal 5 Punkten zeigt einen Buchstaben: 11111 10000 11110 10000 11111. Welchen?", "E", "Male die Einsen schwarz aus, dann siehst du ein E."],
          ["Schloss 8: Die Temperatur im Raum ist 58 Grad. Das Bedienfeld versteht nur Dualzahlen. Was gibst du ein?", "111010", "32 + 16 + 8 + 2 = 58."],
          ["Schloss 9: Der Alarm wartet auf ein Wort: 01010011 01010100 01001111 01010000", "STOP", "83 = S, 84 = T, 79 = O, 80 = P."],
          ["Schloss 10: Addiere die Dezimalzahlen aus Schloss 2, Schloss 5 und Schloss 8 und gib die Summe dual ein.", "1010100", "22 + 4 + 58 = 84 = 64 + 16 + 4."],
        ],
      },
      { art: "blatt", titel: "Baue ein eigenes Schloss", min: 10, blatt: 2,
        text: [
          "Erfindet zu zweit zwei eigene Schlösser. Benutzt mindestens zwei verschiedene Codes, zum Beispiel Morse, Dualzahl, ASCII, Töne oder Pixel.",
          "Tauscht eure Schlösser mit einem anderen Team und knackt sie.",
        ],
        hilfe: [
          "Such dir zuerst das Lösungswort oder die Zahl aus. Verschlüssele sie dann.",
          "Einfacher Anfang: eine Zahl bis 31 als Dualzahl.",
        ],
      },
      { art: "frei", titel: "Rückblick", min: 3,
        felder: [
          ["Welches Schloss war am schwierigsten? Was willst du noch einmal üben?", ""],
        ],
        hilfe: [
          "Satzanfänge: „Leicht war für mich …“, „Schwierig war …“, „Beim nächsten Mal …“",
        ],
      },
      { art: "aufgaben", titel: "Drei Bonus-Schlösser", zusatz: "Für Schnelle",
        aufgaben: [
          ["An der Hintertür steht 01001110 01000101 01010100 01011010. Welches Wort ist das?", "NETZ", "01001110 ist 78, also N. 01000101 ist 69, also E. Dann folgen 84 (T) und 90 (Z)."],
          ["Welche Dezimalzahl ist die größte Dualzahl mit sieben Stellen?", "127", "64 + 32 + 16 + 8 + 4 + 2 + 1 = 127."],
          ["Addiere 1011₂ und 110₂. Gib das Ergebnis dual ein.", "10001", "11 + 6 = 17, und 17 = 16 + 1. Also 10001."],
        ],
      },
    ],
  },

  // ---------- 10: Zählen im Dualsystem ----------
  {
    titel: "Zählen im Dualsystem", bild: "bilder/informatik/i14-12.svg", info: "Weiterzählen und Fingertrick",
    arbeitsblatt: "IT-1-4-10", material: "Computer und Tablet mit Stift",
    start: "Mit zehn Fingern kannst du bis 10 zählen? Im Dualsystem kommst du mit denselben Fingern bis 1023.",
    schritte: [
      { art: "blatt", titel: "Wie zählen wir eigentlich?", min: 5, loesung: "<ul><li>8 → 9: Nur die letzte Ziffer wird um 1 größer.</li><li>9 → 10: Die Ziffern sind aus. Die Stelle springt auf 0, links kommt eine 1 dazu.</li><li>19 → 20: Die Einer springen auf 0, die Zehner werden um 1 größer.</li><li>99 → 100: Beide Stellen springen auf 0, eine dritte kommt dazu.</li></ul>", blatt: 1,
        text: [
          "Das Zählen im Dezimalsystem kannst du im Schlaf. Aber was passiert dabei genau? Beschreibe die vier Schritte auf dem Arbeitsblatt.",
        ],
        hilfe: [
          "Zähle laut von 7 bis 12. Was passiert nach der 9?",
          "Hinten kommt eine 0, und links wird die Zahl um 1 größer.",
        ],
      },
      { art: "lies", titel: "Im Dualsystem gehen die Ziffern schnell aus", min: 2,
        text: [
          "Im Dualsystem ist es genauso, nur viel früher: 0, 1, und schon sind die Ziffern aus. Die Stelle springt auf 0, links kommt eine 1 dazu: 10. Dann folgt 11, und wieder sind beide Stellen voll. Es geht weiter mit drei Stellen: 100.",
        ],
        hilfe: [
          "Es gibt nur 0 und 1. Nach der 1 ist Schluss: Die Stelle wird 0, und links kommt eine 1 dazu.",
        ],
      },
      { art: "werkzeug", titel: "Zählwerk", min: 4, info: "Zähle bis 16. Wie oft springt die Stelle ganz rechts um? Wie oft die daneben?", name: "zaehler",
        hilfe: [
          "Klicke langsam und schau nur auf die letzte Stelle. Dann schau auf die vorletzte.",
        ],
      },
      { art: "luecke", titel: "Die Zählregel", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Ist die größte [[Ziffer]] erreicht, springt die Stelle zurück auf [[0]]. Die Stelle links daneben wird um [[1]] größer. Weil es nur zwei Ziffern gibt, werden Dualzahlen schneller [[länger]] als Dezimalzahlen.", blatt: 2 },
      { art: "tabelle", titel: "Zähle weiter", min: 3, kopf: ["Dezimal", "4", "5", "6", "7", "8"],
        zeilen: [
          ["Dual", "100", "[[101]]", "[[110]]", "[[111]]", "[[1000]]"],
          ["Dezimal", "9", "10", "11", "12", "13"],
          ["Dual", "[[1001]]", "[[1010]]", "[[1011]]", "1100", "[[1101]]"],
        ],
      },
      { art: "blatt", titel: "Von 0 bis 20", min: 5, loesung: "<p>0, 1, 10, 11, 100, 101, 110, 111, 1000, 1001, 1010, 1011, 1100, 1101, 1110, 1111, 10000, 10001, 10010, 10011, 10100</p><p>Eine neue Stelle kommt bei 2, 4, 8 und 16 dazu. Das sind genau die Stellenwerte.</p>", blatt: 3,
        text: [
          "Schreib alle Zahlen von 0 bis 20 im Dualsystem auf. Markiere, wo eine neue Stelle dazukommt. Was haben diese Zahlen gemeinsam?",
        ],
        hilfe: [
          "Schau dir das Zählwerk noch einmal an, wenn du hängst.",
          "Die letzte Ziffer wechselt immer: 0, 1, 0, 1. Die vorletzte: 0, 0, 1, 1.",
        ],
      },
      { art: "werkzeug", titel: "Zählen mit einer Hand", min: 5, info: "Jeder Finger hat einen Stellenwert. Klicke auf die Finger, um sie auszustrecken. Zeige die Zahlen danach mit deiner echten Hand.", name: "finger",
        hilfe: [
          "Beginne mit dem größten Finger, der in die Zahl passt, und zieh ihn ab.",
        ],
      },
      { art: "blatt", titel: "Zahlen mit den Fingern", min: 6, loesung: "<ul><li>Rechte Hand: 1, 2, 4, 8, 16. Linke Hand: 32, 64, 128, 256, 512.</li><li>6 = 4 + 2, 13 = 8 + 4 + 1, 21 = 16 + 4 + 1</li><li>Eine Hand: 31, beide Hände: 1023</li></ul>", blatt: 4,
        text: [
          "Beschrifte die Finger beider Hände mit ihren Stellenwerten. Der rechte Daumen ist 1, der linke Daumen ist 32.",
          "Male dann ein, welche Finger du für 6, 13 und 21 ausstreckst, und finde die größten Zahlen.",
        ],
        hilfe: [
          "Der Daumen ist 1, dann verdoppelt sich jeder Finger: 2, 4, 8, 16.",
          "6 = 4 + 2. Welche zwei Finger sind das?",
        ],
      },
      { art: "tabelle", titel: "Vorgänger und Nachfolger", min: 5, kopf: ["Vorgänger", "Dualzahl", "Nachfolger"],
        zeilen: [
          ["[[11]]", "100", "[[101]]"],
          ["[[1010]]", "1011", "[[1100]]"],
          ["[[1110]]", "1111", "[[10000]]"],
          ["[[10011]]", "10100", "[[10101]]"],
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Welche Dualzahl folgt auf 111?", "1000", "111₂ ist 7. Die nächste Zahl ist 8 = 1000₂."],
          ["Nur Daumen (1) und Mittelfinger (4) sind ausgestreckt. Welche Zahl ist das?", "5", "1 + 4 = 5."],
          ["Bei welchem Schritt springen alle vier Stellen um?", ["*0111 → 1000", "1000 → 1001", "1010 → 1011"], "Drei Einsen werden zu 0, und links entsteht eine neue 1."],
          ["Wie viele verschiedene Zahlen kannst du mit einer Hand zeigen, die 0 mitgezählt?", "32", "0 bis 31 sind 32 Zahlen."],
        ],
      },
      { art: "lies", titel: "Addieren im Dualsystem", zusatz: "Für Schnelle",
        text: [
          "Beim Addieren gibt es nur vier Regeln: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 und 1 + 1 = 10. Bei 1 + 1 schreibst du 0 und merkst dir 1 für die nächste Stelle.",
        ],
        hilfe: [
          "Rechne wie schriftliches Addieren. Nur gilt: 1 + 1 ergibt 0 und 1 im Übertrag.",
        ],
      },
      { art: "aufgaben", titel: "Rechne wie ein Computer", info: "Rechne schriftlich und bleib im Dualsystem.", zusatz: "Für Schnelle",
        aufgaben: [
          ["101 + 10 = ?", "111", "5 + 2 = 7 = 111₂."],
          ["11 + 1 = ?", "100", "3 + 1 = 4 = 100₂."],
          ["1011 + 110 = ?", "10001", "11 + 6 = 17 = 10001₂."],
        ],
      },
    ],
  },

  // ---------- 11: Bit und Byte ----------
  {
    titel: "Bit und Byte", bild: "bilder/informatik/i14-7.svg", info: "Speichergrößen vergleichen",
    arbeitsblatt: "IT-1-4-11", material: "Computer und Tablet mit Stift (du schaust auch in die Einstellungen deines Geräts)",
    start: "„Speicher fast voll!“ Aber wie viele Fotos passen eigentlich auf 64 GB? Dafür musst du die Einheiten kennen.",
    schritte: [
      { art: "lies", titel: "Die kleinste Einheit", min: 2,
        text: [
          "Ein <b>Bit</b> ist eine einzige Stelle: 0 oder 1. Das Wort kommt vom englischen „binary digit“, auf Deutsch Dualziffer.",
          "Mit einem Bit kann man nur „ja“ oder „nein“ speichern. Für Buchstaben und größere Zahlen nimmt man deshalb 8 Bit zusammen. Das ist ein <b>Byte</b>. Damit sind 256 verschiedene Werte möglich.",
        ],
        hilfe: [
          "Ein Bit ist eine 0 oder eine 1. Acht Bit zusammen sind ein Byte, das reicht für einen Buchstaben.",
        ],
      },
      { art: "luecke", titel: "Bit und Byte", min: 5, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Ein [[Bit]] kann nur 0 oder 1 sein. Der Name kommt von „binary [[digit]]“. Acht davon ergeben ein [[Byte]]. Damit kann man [[256]] verschiedene Werte darstellen, zum Beispiel einen [[Buchstaben]].", stopp: "Besprecht den Lückentext in der Klasse.", blatt: 1 },
      { art: "lies", titel: "Große Datenmengen", min: 2,
        text: [
          "Niemand sagt: „Mein Foto hat 4 200 000 Byte.“ Mit Vorsilben geht es kürzer: 4,2 Megabyte. Von einer Einheit zur nächsten ist es immer der Faktor 1000.",
          "<div class='tabelle'><table><thead><tr><th>Einheit</th><th>kurz</th><th>Byte</th></tr></thead><tbody><tr><td>Kilobyte</td><td>KB</td><td>1000</td></tr><tr><td>Megabyte</td><td>MB</td><td>1 000 000</td></tr><tr><td>Gigabyte</td><td>GB</td><td>1 000 000 000</td></tr><tr><td>Terabyte</td><td>TB</td><td>1 000 000 000 000</td></tr></tbody></table></div>",
        ],
        hilfe: [
          "Kilo heißt tausend, Mega Million, Giga Milliarde. Jede Einheit ist tausendmal so groß wie die davor.",
        ],
      },
      { art: "blatt", titel: "Vorsilben im Alltag", min: 3, loesung: "<ul><li>Kilo = tausend: Kilogramm, Kilometer</li><li>Mega = Million: Megawatt bei einem Windrad</li><li>Giga = Milliarde: Gigawattstunden beim Stromverbrauch einer Stadt</li></ul>", blatt: 2,
        text: [
          "Kilo, Mega und Giga gibt es nicht nur beim Computer. Finde zu jeder Vorsilbe die Bedeutung und ein Beispiel.",
        ],
        hilfe: [
          "Kilo kennst du von Kilogramm und Kilometer.",
          "Kilo, Mega, Giga, Tera: Jede Stufe hat drei Nullen mehr.",
        ],
      },
      { art: "tabelle", titel: "Rechne um", min: 5,
        zeilen: [
          ["24 Bit", "= [[3]] Byte"],
          ["3 MB", "= [[3000]] KB"],
          ["2,5 GB", "= [[2500]] MB"],
          ["7000 KB", "= [[7]] MB"],
          ["0,5 TB", "= [[500]] GB"],
        ],
      },
      { art: "blatt", titel: "Vier Fragen aus dem Alltag", min: 9, kontrolle: {"frage": "Kontrollzahl (Lösung von c)", "code": "20"}, loesung: "<ul><li>a) 2 TB = 2000 GB = 2 000 000 MB</li><li>b) 3 MB = 3 000 000 Byte, mal 8 sind 24 000 000 Bit</li><li>c) 12 GB = 12 000 MB. 12 000 : 600 = 20 Folgen</li><li>d) 25 · 2 · 30 = 1500 KB = 1,5 MB</li></ul>", blatt: 3,
        text: [
          "Löse die vier Aufgaben auf deinem Arbeitsblatt. Schreib die Rechnung dazu.",
          "Die Lösung von Aufgabe c) ist deine Kontrollzahl.",
        ],
        hilfe: [
          "Wandle zuerst alles in dieselbe Einheit um. 1 GB sind 1000 MB.",
          "Dann teilen: Wie oft passt das Kleine in das Große?",
        ],
      },
      { art: "memo", titel: "Was braucht wie viel Platz?", min: 4, info: "Die Größen sind ungefähre Werte.",
        paare: [
          ["Ein Buchstabe", "1 Byte"],
          ["Kurze E-Mail", "20 KB"],
          ["Handyfoto", "3 MB"],
          ["Musik-CD", "700 MB"],
          ["Spielfilm in HD", "5 GB"],
          ["Externe Festplatte", "2 TB"],
        ],
      },
      { art: "blatt", titel: "Speicher-Check", min: 7, blatt: 4,
        text: [
          "Öffne auf deinem Tablet die Einstellungen und suche nach „Speicher“. Trage die Werte ein und rechne den freien Speicher in MB um.",
          "Vergleicht in der Klasse: Welche Apps brauchen am meisten Platz?",
        ],
        hilfe: [
          "iPad: Einstellungen, Allgemein, iPad-Speicher.",
          "Notiere zuerst den gesamten Speicher, dann den belegten.",
        ],
      },
      { art: "werkzeug", titel: "Speicher-Umrechner", min: 3, info: "Kontrolliere damit deine Ergebnisse. Wie viele Bit hat dein Tablet insgesamt?", name: "einheiten",
        hilfe: [
          "Gib 1 ein und stell „GB“ ein. Lies ab, wie viele MB das sind.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Was ist am größten?", ["900 MB", "*1 GB", "800 000 KB"], "1 GB = 1000 MB. 800 000 KB sind nur 800 MB."],
          ["Wie viele verschiedene Werte gibt es mit 4 Bit?", "16", "2 · 2 · 2 · 2 = 16, nämlich 0 bis 15."],
          ["Ein Lied hat 5 MB. Wie viele Lieder passen auf einen Stick mit 8 GB?", "1600", "8 GB = 8000 MB. 8000 : 5 = 1600."],
        ],
      },
      { art: "lies", titel: "Mbit pro Sekunde", zusatz: "Für Schnelle",
        text: [
          "Wie schnell Daten durch eine Leitung laufen, gibt man in <b>Bit pro Sekunde</b> an, nicht in Byte. In der Werbung steht zum Beispiel „100 Mbit/s“. Das sind 100 Millionen Bit in jeder Sekunde.",
          "Willst du wissen, wie lange ein Download dauert, rechnest du die Dateigröße erst in Bit um, also mal 8.",
        ],
        hilfe: [
          "8 Bit sind 1 Byte. Teile Mbit durch 8, dann weißt du, wie viele MB pro Sekunde kommen.",
        ],
      },
      { art: "aufgaben", titel: "Wie lange dauert der Download?", zusatz: "Für Schnelle",
        aufgaben: [
          ["Ein Spiel hat 500 MB. Wie viele Megabit sind das?", "4000", "500 · 8 = 4000."],
          ["Deine Leitung schafft 100 Mbit/s. Wie viele Sekunden dauert der Download?", "40", "4000 : 100 = 40 Sekunden."],
        ],
      },
      { art: "lies", titel: "Warum manchmal 1024?", zusatz: "Für Schnelle",
        text: [
          "Computer rechnen gern mit Zweierpotenzen. 2 · 2 · 2 … (zehnmal) ergibt 1024, also fast 1000. Manche Programme teilen deshalb durch 1024. Dann heißen die Einheiten genau genommen Kibibyte (KiB), Mebibyte (MiB) und Gibibyte (GiB).",
          "Darum zeigt der Computer bei einem Stick mit 64 GB oft nur knapp 60 GB an.",
        ],
        hilfe: [
          "Computer zählen in Zweierschritten. 2 hoch 10 ist 1024, das liegt nah an 1000.",
        ],
      },
    ],
  },

  // ---------- 12: Digitale Kommunikation 1: Dienste erforschen ----------
  {
    titel: "Digitale Kommunikation 1: Dienste erforschen", bild: "bilder/informatik/i14-8.svg", info: "E-Mail, Messenger und Co.",
    arbeitsblatt: "IT-1-4-12", material: "Computer und Tablet mit Stift, Internet für die Recherche",
    start: "Entschuldigung an die Schule, Treffpunkt mit Freunden, Frage im Online-Spiel: Nicht jeder Weg passt zu jeder Nachricht.",
    schritte: [
      { art: "paare", titel: "Wiederholung: Das Modell bei einer E-Mail", min: 3,
        paare: [
          ["Sender", "Du schreibst die E-Mail"],
          ["Codierung", "Der Text wird zu 0 und 1"],
          ["Kanal", "Internet"],
          ["Decodierung", "Aus 0 und 1 wird wieder Text"],
          ["Empfänger", "Deine Lehrerin liest die E-Mail"],
        ],
      },
      { art: "lies", titel: "Der Kanal wird digital", min: 2,
        text: [
          "Läuft eine Nachricht über ein Computernetz, spricht man von <b>digitaler Kommunikation</b>. Dazu gehören E-Mail, Messenger, soziale Netzwerke, Lernplattformen und Online-Spiele.",
          "Sender und Empfänger sehen sich dabei meist nicht. Mimik und Tonfall fehlen, und was einmal verschickt ist, kann weitergeleitet werden.",
        ],
        hilfe: [
          "Früher lief Kommunikation über Luft oder Papier. Heute läuft sie oft über das Internet. Sender und Empfänger bleiben gleich.",
        ],
      },
      { art: "blatt", titel: "Dein Kommunikationstagebuch", min: 6, blatt: 1,
        text: [
          "Denk an gestern: Welche digitalen Dienste hast du benutzt, mit wem und wofür? Schreib keine Namen, sondern nur zum Beispiel „Freund“ oder „Mama“.",
          "Vergleicht zu zweit: Was wäre ohne digitale Dienste anders gewesen?",
        ],
        hilfe: [
          "Geh deinen Tag durch: aufstehen, Schulweg, Pause, Nachmittag, Abend.",
          "Schreib jeden Dienst auf, mit dem du etwas gesendet oder empfangen hast.",
        ],
      },
      { art: "ordnen", titel: "Welcher Weg passt am besten?", min: 3, gruppen: ["E-Mail", "Messenger"],
        dinge: [
          ["Bewerbung für ein Praktikum", 0],
          ["„Bin in 5 Minuten da!“", 1],
          ["Anfrage an einen Verein mit Anhang", 0],
          ["Mit Freunden einen Film aussuchen", 1],
          ["Krankmeldung an die Schule", 0],
        ],
      },
      { art: "finde", titel: "Was ist an dieser E-Mail schiefgegangen?", min: 4, info: "Finn schreibt an seine Lehrerin. Klicke auf alles, was er verbessern sollte.",
        teile: [
          ["<b>Von:</b> gamer_king99@beispiel.de", "Für die Schule passt eine Adresse mit dem eigenen Namen besser."],
          ["<b>An:</b> yilmaz@beispiel-schule.de", ""],
          ["<b>Betreff:</b> (leer)", "Ohne Betreff weiß Frau Yilmaz nicht, worum es geht."],
          ["hey!!!", "Eine Lehrkraft spricht man mit „Sehr geehrte Frau …“ oder „Liebe Frau …“ an."],
          ["Ich war gestern krank und habe das Arbeitsblatt nicht bekommen.", ""],
          ["schicken sie mir das SOFORT", "Das klingt wie ein Befehl. Besser ist eine höfliche Bitte."],
          ["Finn", "Der volle Name, die Klasse und ein Gruß fehlen."],
        ],
      },
      { art: "blatt", titel: "Mach es besser", min: 6, loesung: "<p><b>Betreff:</b> Arbeitsblatt vom Montag, Klasse 8b</p><p>Sehr geehrte Frau Yilmaz,</p><p>ich war gestern krank und habe das Arbeitsblatt nicht bekommen. Könnten Sie es mir bitte schicken? Vielen Dank!</p><p>Mit freundlichen Grüßen<br>Finn Maurer, Klasse 8b</p>", blatt: 2,
        text: [
          "Schreib Finns E-Mail auf dem Arbeitsblatt so um, dass sie höflich und vollständig ist.",
        ],
        hilfe: [
          "Diese Teile braucht eine gute E-Mail: Betreff, Anrede, Anliegen, Gruß, voller Name.",
          "Beginne mit „Sehr geehrte Frau …“ oder „Sehr geehrter Herr …“.",
        ],
      },
      { art: "auftrag", titel: "Teamprojekt: Dienste-Mappe", min: 3, info: "Das Projekt läuft über drei Stunden. Heute wird geforscht, in der nächsten Stunde gestaltet, danach stellt ihr euer Ergebnis vor.",
        liste: [
          "Bildet Teams mit zwei oder drei Personen.",
          "Jedes Team bekommt einen Dienst: E-Mail, Messenger, soziale Netzwerke, Lernplattformen oder Online-Spiele.",
          "Verteilt die Fragen aus dem Steckbrief untereinander.",
        ],
        hilfe: [
          "Teilt euch auf: Wer schreibt, wer sucht, wer achtet auf die Zeit?",
          "Nehmt einen Dienst, den mindestens zwei von euch kennen.",
        ],
      },
      { art: "blatt", titel: "Steckbrief: Recherchiert euren Dienst", min: 15, stopp: "Speichert eure Arbeitsblätter gut. Ihr braucht sie in den nächsten beiden Stunden.", blatt: 3,
        text: [
          "Recherchiert zu euren Fragen und füllt den Steckbrief in Stichpunkten aus. Schreibt nicht ab, sondern formuliert selbst.",
          "Prüft jede Seite: Wer hat sie geschrieben? Wie alt ist sie? Schreibt die Quelle sofort auf.",
        ],
        hilfe: [
          "Suchwörter: Name des Dienstes und dazu „Mindestalter“, „Datenschutz“ oder „Vorteile“.",
          "Eine gute Seite für Jugendliche ist klicksafe.de.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["In welches Feld gehören Adressen, die die anderen nicht sehen sollen?", ["An", "Cc", "*Bcc"], "Bcc steht für „blind carbon copy“, also unsichtbare Kopie."],
          ["Was fehlt bei einer Textnachricht im Vergleich zum Gespräch?", ["*Tonfall und Mimik", "der Sender", "die Sprache"], "Deshalb wird Ironie in Textnachrichten oft falsch verstanden."],
          ["Welcher Betreff ist am besten?", ["Hallo", "WICHTIG!!!", "*Krankmeldung Ben Huber, 8a, 14. Januar"], "Man erkennt sofort, worum es geht und wen es betrifft."],
        ],
      },
      { art: "aufgaben", titel: "Profiwissen E-Mail", zusatz: "Für Schnelle",
        aufgaben: [
          ["Du setzt eine Adresse in das Feld „CC“. Was passiert?", ["*Diese Person bekommt eine Kopie", "Diese Person kann nicht antworten", "Die E-Mail wird verschlüsselt"], "CC kommt von „carbon copy“, dem Durchschlag mit Kohlepapier."],
          ["Du schickst eine Einladung an 30 Eltern, die ihre Adressen nicht gegenseitig sehen sollen. Welches Feld nimmst du?", ["An", "CC", "*BCC"], "Bei BCC bleiben die Adressen für die anderen unsichtbar."],
          ["Ein Anhang hat 24 MB, das Postfach erlaubt 20 MB. Was hilft?", ["*Die Datei in der Cloud ablegen und den Link schicken", "Die E-Mail zweimal schicken", "Den Betreff kürzen"], "Ein Link braucht fast keinen Platz."],
        ],
      },
    ],
  },

  // ---------- 13: Digitale Kommunikation 2: Mappe gestalten ----------
  {
    titel: "Digitale Kommunikation 2: Mappe gestalten", bild: "bilder/informatik/i14-15.svg", info: "Aus Stichpunkten wird ein Produkt",
    arbeitsblatt: "IT-1-4-13", material: "Steckbrief der letzten Stunde, Tablet oder Computer, für die Klappmappe Karton, Schere, Kleber und Stifte",
    start: "Ihr habt viel herausgefunden. Heute macht ihr daraus etwas, das andere gerne ansehen: eine Klappmappe zum Aufklappen, ein Plakat oder eine Präsentation.",
    schritte: [
      { art: "ordnen", titel: "Gut gestaltet oder nicht?", min: 3, gruppen: ["gut", "nicht gut"],
        dinge: [
          ["Große Überschrift, die man von weitem lesen kann", 0],
          ["Gelbe Schrift auf weißem Grund", 1],
          ["Stichpunkte statt langer Sätze", 0],
          ["Sechs verschiedene Schriftarten", 1],
          ["Bilder, die zum Text passen", 0],
          ["Ein ganzer Absatz, aus dem Netz kopiert", 1],
        ],
      },
      { art: "lies", titel: "Drei Regeln für die Gestaltung", min: 2,
        text: [
          "<b>Weniger ist mehr:</b> Pro Klappe oder Folie ein Gedanke, in Stichpunkten.",
          "<b>Lesbar:</b> Große Schrift, starker Kontrast, höchstens zwei Schriftarten und drei Farben.",
          "<b>Ehrlich:</b> Bilder und Informationen bekommen eine Quelle. Am sichersten sind eigene Zeichnungen und Fotos.",
        ],
        hilfe: [
          "Wenig Text, große Schrift, passende Bilder. Lass Platz zwischen den Teilen.",
        ],
      },
      { art: "blatt", titel: "Skizze", min: 7, stopp: "Zeigt eurer Lehrkraft die Skizze, bevor ihr anfangt.", blatt: 1,
        text: [
          "Einigt euch: Klappmappe, Plakat oder Präsentation? Zeichnet dann eine Skizze und legt fest, welcher Teil eures Steckbriefs wohin kommt.",
        ],
        hilfe: [
          "Zeichne nur Kästchen: eines für die Überschrift, eines für das Bild, zwei für Text.",
        ],
      },
      { art: "blatt", titel: "Wer macht was?", min: 3, blatt: 2,
        text: [
          "Verteilt die Aufgaben im Team und tragt die Namen ein. So wird jede und jeder fertig.",
        ],
        hilfe: [
          "Vier Aufgaben: Texte, Bilder, Gestaltung, Quellen. Jede Person nimmt eine.",
        ],
      },
      { art: "auftrag", titel: "Gestaltet euer Produkt", min: 24,
        liste: [
          "Schreibt zuerst alle Texte in Stichpunkten vor.",
          "Sucht oder zeichnet passende Bilder. Notiert bei fremden Bildern sofort Urheber, Lizenz und Link.",
          "Baut alles nach eurer Skizze zusammen.",
          "Schreibt die Quellen auf die Rückseite oder die letzte Folie.",
          "Tipp: Schaut nach 12 Minuten gemeinsam auf den Plan. Seid ihr in der Zeit?",
        ],
        hilfe: [
          "Beginnt mit der Überschrift und den Stichpunkten. Farben und Bilder kommen zum Schluss.",
          "Schreibt bei jedem Bild sofort die Quelle auf.",
        ],
      },
      { art: "check", titel: "Endkontrolle", min: 4,
        liste: [
          "Alle Punkte aus dem Steckbrief kommen vor.",
          "Die Überschrift ist groß und gut lesbar.",
          "Alles ist in eigenen Worten geschrieben.",
          "Jedes Bild und jede Information hat eine Quelle.",
          "Jemand anderes hat die Rechtschreibung geprüft.",
          "Alle Namen des Teams stehen darauf.",
        ],
      },
      { art: "frei", titel: "Zwischenstand", min: 2,
        felder: [
          ["Was müssen wir vor der nächsten Stunde noch fertig machen? Wer macht es?", ""],
        ],
        hilfe: [
          "Satzanfänge: „Fertig ist …“, „Uns fehlt noch …“, „Nächstes Mal beginnen wir mit …“",
        ],
      },
      { art: "auftrag", titel: "Der letzte Schliff", zusatz: "Für Schnelle",
        liste: [
          "Geh drei Schritte zurück: Kannst du die Überschrift noch lesen? Wenn nicht, mach sie größer oder dunkler.",
          "Prüfe alle Quellen: Steht bei jedem Bild Titel, Urheber und Lizenz?",
          "Erstelle einen QR-Code, der zu einer offiziellen Hilfeseite deines Dienstes führt.",
        ],
      },
    ],
  },

  // ---------- 14: Digitale Kommunikation 3: Vorstellen ----------
  {
    titel: "Digitale Kommunikation 3: Vorstellen", bild: "bilder/informatik/i14-16.svg", info: "Präsentieren und Wissen sichern",
    arbeitsblatt: "IT-1-4-14", material: "Euer fertiges Produkt, Tablet mit Arbeitsblatt",
    start: "Heute lernt ihr von den anderen Teams. Am Ende kennst du alle fünf Dienste und weißt, worauf du bei jedem achten musst.",
    schritte: [
      { art: "lies", titel: "So klappt der Vortrag", min: 2,
        text: [
          "Sprecht frei und schaut die Klasse an. Eine Karte mit fünf Stichwörtern reicht.",
          "Beginnt mit einer Frage oder einem Beispiel. Sagt am Ende einen Satz, den sich alle merken sollen.",
          "Drei Minuten sind schnell vorbei. Übt einmal mit der Uhr.",
        ],
        hilfe: [
          "Sprich langsam, schau die Klasse an und lies nicht ab. Stichwörter auf einer Karte helfen dir.",
        ],
      },
      { art: "blatt", titel: "Stichwortkarte", min: 5, blatt: 1,
        text: [
          "Schreibt zusammen eine Stichwortkarte und übt euren Vortrag einmal leise durch. Teilt auf, wer was sagt.",
        ],
        hilfe: [
          "Schreib höchstens fünf Wörter pro Zeile.",
          "Drei Punkte genügen: Was ist es? Was ist gut? Worauf muss man achten?",
        ],
      },
      { art: "blatt", titel: "Vorträge", min: 21, loesung: "<ul><li>E-Mail: Text und Dateien an eine Adresse. Gut für Offizielles. Risiko: Spam und Phishing.</li><li>Messenger: schnelle Nachrichten an Einzelne oder Gruppen. Risiko: Stress durch viele Gruppen, Kettenbriefe.</li><li>Soziale Netzwerke: Beiträge für viele. Risiko: Bloßstellen, Vergleiche, Datensammeln.</li><li>Lernplattformen: Material, Aufgaben und Abgaben für die Schule. Risiko: Ohne Internet kein Zugriff.</li><li>Online-Spiele: Chat und Sprache beim Spielen. Risiko: Fremde, Kaufdruck, viel Zeit.</li></ul>", blatt: 2,
        text: [
          "Jedes Team hat etwa drei Minuten. Fülle während der Vorträge deine Tabelle aus. Danach ist kurz Zeit für Fragen.",
        ],
        hilfe: [
          "Beim Zuhören reicht ein Stichwort pro Spalte.",
          "Achte auf den Namen des Dienstes, einen Vorteil und eine Gefahr.",
        ],
      },
      { art: "blatt", titel: "Rückmeldung", min: 4, blatt: 3,
        text: [
          "Gib einem anderen Team eine Rückmeldung: Was war besonders gut? Welchen Tipp hast du? Bleib freundlich und genau.",
        ],
        hilfe: [
          "Satzanfänge: „Mir hat gefallen, dass …“, „Beim nächsten Mal könntet ihr …“",
        ],
      },
      { art: "paare", titel: "Sicherung: Welcher Dienst ist gemeint?", min: 3,
        paare: [
          ["Betreff, Anrede, Anhang", "E-Mail"],
          ["Gruppenchat und zwei blaue Haken", "Messenger"],
          ["Beiträge, Likes und Follower", "Soziales Netzwerk"],
          ["Kurse, Abgaben und Tests", "Lernplattform"],
          ["Voice-Chat im Team gegen andere", "Online-Spiel"],
        ],
      },
      { art: "ordnen", titel: "Gute Idee oder keine gute Idee?", min: 3, gruppen: ["gute Idee", "keine gute Idee"],
        dinge: [
          ["Vor dem Abschicken noch einmal lesen", 0],
          ["Einen Screenshot vom Chat der Freundin herumschicken", 1],
          ["Einen Kettenbrief an zehn Leute weiterleiten", 1],
          ["Gruppen nachts stummschalten", 0],
          ["Bei einer Beleidigung Beweise sichern und Hilfe holen", 0],
          ["Dem neuen Mitspieler die Adresse geben", 1],
        ],
      },
      { art: "blatt", titel: "Meine Regeln", min: 3, blatt: 4,
        text: [
          "Schreib drei Regeln auf, an die du dich selbst halten willst.",
        ],
        hilfe: [
          "Beginne jede Regel mit „Ich“: „Ich schicke keine Fotos von anderen, ohne zu fragen.“",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 3,
        aufgaben: [
          ["Eine unbekannte Person im Online-Spiel fragt nach deiner Adresse. Was tust du?", ["*nicht antworten, blockieren und Erwachsenen Bescheid geben", "nur die Straße nennen", "erst nach ihrer Adresse fragen"], "Du weißt nicht, wer dahintersteckt. Private Daten gibst du nie heraus."],
          ["Du bekommst einen Anhang von einem unbekannten Absender. Was tust du?", ["öffnen und nachsehen", "*nicht öffnen", "an Freunde weiterleiten"], "In unbekannten Anhängen kann Schadsoftware stecken."],
          ["Was passiert mit einer Nachricht, die du nach dem Abschicken löschst?", ["Sie ist sicher überall weg", "*Andere können sie schon gelesen oder kopiert haben", "Der Empfänger bekommt eine Strafe"], "Löschen hilft nicht gegen Screenshots und Weiterleiten."],
        ],
      },
      { art: "auftrag", titel: "Quizmaster", zusatz: "Für Schnelle",
        liste: [
          "Schreib zu einem fremden Dienst drei Quizfragen mit je drei Antworten.",
          "Achte darauf, dass genau eine Antwort stimmt.",
          "Teste dein Quiz mit jemandem, der auch schon fertig ist.",
        ],
      },
    ],
  },

  // ---------- 15: Urheberrecht und Bildrechte ----------
  {
    titel: "Urheberrecht und Bildrechte", bild: "bilder/informatik/i14-9.svg", info: "Was darf ich benutzen?",
    arbeitsblatt: "IT-1-4-15", material: "Computer und Tablet mit Stift, Internet für die Recherche",
    start: "Jonas gestaltet eine öffentliche Seite für seine Band. Er nimmt ein Konzertfoto aus der Bildersuche, einen aktuellen Hit als Hintergrundmusik und ein Bild, auf dem Mia gerade stolpert. Was meinst du dazu?",
    schritte: [
      { art: "blatt", titel: "Der Fall Jonas", min: 5, blatt: 1,
        text: [
          "Schreib deine erste Einschätzung auf und vergleiche sie mit deinem Nachbarn. Am Ende der Stunde prüfst du, ob du recht hattest.",
        ],
        hilfe: [
          "Wer hat das Bild gemacht? Hat er zugestimmt?",
          "Überlege: Was hätte Jonas vorher tun können?",
        ],
      },
      { art: "lies", titel: "Das Urheberrecht", min: 3,
        text: [
          "Wer ein Bild malt, einen Text schreibt oder ein Lied komponiert, ist <b>Urheber</b>. Das Werk ist sofort geschützt, auch ohne Anmeldung und ohne ©. Der Schutz endet in Deutschland 70 Jahre nach dem Tod des Urhebers.",
          "Veröffentlichen darfst du fremde Werke nur mit Erlaubnis oder passender Lizenz. Oft musst du den Namen nennen, manchmal auch bezahlen. Kurze Zitate mit Quellenangabe sind erlaubt.",
          "Nur für dich privat darfst du einzelne Kopien machen, solange die Vorlage nicht offensichtlich illegal ist.",
        ],
        hilfe: [
          "Wer etwas selbst erschafft, darf bestimmen, was damit passiert. Willst du es benutzen, brauchst du eine Erlaubnis.",
        ],
      },
      { art: "luecke", titel: "Das Wichtigste zum Urheberrecht", min: 5, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Wer ein Werk schafft, ist der [[Urheber]]. Sein Werk ist [[automatisch]] geschützt. Willst du es veröffentlichen, brauchst du eine [[Erlaubnis]] oder eine passende [[Lizenz]]. Auch deine [[eigenen]] Bilder und Texte darf niemand einfach benutzen.", stopp: "Besprecht den Lückentext in der Klasse.", blatt: 2 },
      { art: "lies", titel: "Creative Commons: Benutzen erlaubt, mit Regeln", min: 2,
        text: [
          "Manche Urheber erlauben allen, ihr Werk zu benutzen. Dafür gibt es die <b>Creative-Commons-Lizenzen</b>. Die Kürzel sagen dir, woran du dich halten musst. CC BY-SA heißt zum Beispiel: Namen nennen und unter gleicher Lizenz weitergeben.",
        ],
        hilfe: [
          "Manche erlauben die Nutzung im Voraus. Die Kürzel sagen dir, welche Regeln gelten. BY heißt: Name nennen.",
        ],
      },
      { art: "paare", titel: "Was bedeuten die Kürzel?", min: 3,
        paare: [
          ["BY", "Namen des Urhebers nennen"],
          ["SA", "unter gleicher Lizenz weitergeben"],
          ["NC", "nicht für Werbung oder zum Geldverdienen"],
          ["ND", "nicht verändern"],
          ["CC0", "alles erlaubt, ohne Bedingungen"],
        ],
      },
      { art: "blatt", titel: "Finde ein Bild, das du benutzen darfst", min: 8, loesung: "<p>Muster: „Alpensee“ von Mia Berger, CC BY 4.0, Link zur Seite</p>", blatt: 3,
        text: [
          "Suche ein Bild von einem Berg mit einer Creative-Commons-Lizenz, zum Beispiel bei Wikimedia Commons oder mit dem Lizenz-Filter deiner Suchmaschine.",
          "Trage Titel, Urheber, Lizenz und Link ein und schreib daraus eine vollständige Quellenangabe.",
        ],
        hilfe: [
          "Gute Startseiten: pixabay.com oder commons.wikimedia.org.",
          "Notiere vier Dinge: Titel, Urheber, Quelle, Lizenz.",
        ],
      },
      { art: "lies", titel: "Das Recht am eigenen Bild", min: 2,
        text: [
          "Jeder Mensch darf grundsätzlich selbst entscheiden, ob ein Foto von ihm veröffentlicht wird. Das steht in § 22 des Kunsturhebergesetzes. Bei Jüngeren müssen in der Regel auch die Eltern zustimmen.",
          "Es gibt Ausnahmen, zum Beispiel wenn Personen auf einem Landschaftsbild nur zufällig und klein im Hintergrund zu sehen sind. Im Zweifel gilt: fragen!",
        ],
        hilfe: [
          "Ein Foto von dir gehört nicht einfach allen. Man muss dich fragen, bevor man es zeigt oder verschickt.",
        ],
      },
      { art: "ordnen", titel: "Darfst du das veröffentlichen?", min: 4, gruppen: ["erlaubt", "nicht erlaubt"],
        dinge: [
          ["Dein selbst gemaltes Fantasiebild", 0],
          ["Ein Foto deiner Freundin, die Nein gesagt hat", 1],
          ["Ein Bild mit der Lizenz CC BY, mit Namen des Urhebers und Lizenz", 0],
          ["Ein Poster-Motiv, das du aus dem Netz kopiert hast", 1],
          ["Dein eigenes Foto von einem leeren Strand", 0],
          ["Ein peinliches Bild vom Klassenausflug ohne zu fragen", 1],
          ["Ein Selfie mit deinem Bruder, der zugestimmt hat und dessen Eltern einverstanden sind", 0],
        ],
      },
      { art: "blatt", titel: "Erlaubt und nicht erlaubt", min: 5, blatt: 4,
        text: [
          "Schreib je drei eigene Beispiele auf, was du veröffentlichen darfst und was nicht.",
        ],
        hilfe: [
          "Selbst gemacht ist meist erlaubt. Sind andere Personen darauf, musst du fragen.",
        ],
      },
      { art: "frei", titel: "Um Erlaubnis fragen", min: 3,
        felder: [
          ["Du möchtest ein Gruppenfoto in der Schülerzeitung zeigen. Schreib eine kurze Nachricht, mit der du deine Freunde fragst.", "Hallo zusammen, ich würde gerne unser Gruppenfoto vom Wandertag in der Schülerzeitung abdrucken. Ist das für euch und eure Eltern in Ordnung? Wenn jemand nicht möchte, nehme ich ein anderes Bild."],
        ],
        hilfe: [
          "Drei Fragen soll dein Text klären: Welches Bild? Wo wird es gezeigt? Ist das in Ordnung?",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Du malst ein Bild. Wann ist es geschützt?", ["erst nach einer Anmeldung", "*sofort und automatisch", "erst mit ©-Zeichen"], "Das Urheberrecht entsteht, sobald du das Werk schaffst."],
          ["Was verlangt die Lizenz CC BY?", ["Geld bezahlen", "*den Urheber nennen", "nichts"], "BY steht für die Namensnennung."],
          ["Eine Malerin starb 1950. Nach wie vielen Jahren endet der Schutz ihrer Bilder?", "70", "In Deutschland gilt der Schutz 70 Jahre nach dem Tod, gerechnet bis zum Jahresende."],
          ["Welche Musik darfst du sicher für dein öffentliches Video nutzen?", ["einen aktuellen Hit, aber nur 10 Sekunden", "*ein Stück, das du selbst komponiert und aufgenommen hast", "ein Lied, das du gekauft hast"], "Eine „10-Sekunden-Regel“ gibt es nicht, und der Kauf erlaubt nur das private Anhören."],
        ],
      },
      { art: "aufgaben", titel: "Knifflige Fälle", zusatz: "Für Schnelle",
        aufgaben: [
          ["Du änderst die Farben eines fremden Bildes. Gehört es jetzt dir?", ["ja, es sieht ja anders aus", "*nein, es ist immer noch das Werk eines anderen"], "Auch bearbeitete Werke darfst du nur mit Erlaubnis veröffentlichen."],
          ["Du zitierst in deinem Referat einen Satz aus einem Buch. Was musst du tun?", ["nichts", "*Anführungszeichen setzen und die Quelle nennen", "den Verlag anrufen"], "Kurze Zitate sind erlaubt, wenn man die Quelle angibt."],
        ],
      },
    ],
  },

  // ---------- 16: Datenschutz ----------
  {
    titel: "Datenschutz", bild: "bilder/informatik/i14-10.svg", info: "Deine Daten gehören dir",
    arbeitsblatt: "IT-1-4-16", material: "Computer und Tablet mit Stift",
    start: "Name, Schule, Lieblingsplatz, Urlaubsfotos: Einzeln wirkt das harmlos. Zusammen verrät es, wer du bist, wo du bist und wann niemand zu Hause ist.",
    schritte: [
      { art: "lies", titel: "Was wird geschützt?", min: 2,
        text: [
          "Deine <b>Privatsphäre</b> ist alles, was nur dich etwas angeht. <b>Personenbezogene Daten</b> sind Angaben, mit denen man dich erkennen kann: Name, Adresse, Foto, Standort oder Handynummer.",
          "<b>Datenschutz</b> bedeutet: Du bestimmst mit, wer diese Daten bekommt und was damit passiert. Niemand darf sie ohne Grund sammeln oder weitergeben.",
        ],
        hilfe: [
          "Persönliche Daten sind alles, womit man dich finden oder erkennen kann: Name, Adresse, Foto, Handynummer.",
        ],
      },
      { art: "finde", titel: "Wo verrät Timo zu viel?", min: 4, info: "Timo hat ein öffentliches Profil. Klicke auf alles, was er besser ändern sollte.",
        teile: [
          ["<b>@timo.weber.2012</b>", "Voller Name und Geburtsjahr im Profilnamen: Ein Spitzname ist sicherer."],
          ["🎸 Ich mag Musik und Pizza", ""],
          ["🏠 Wohnt in der Lindenstraße 8, Musterstadt", "Die Adresse geht niemanden etwas an."],
          ["🏫 Realschule Musterstadt, Klasse 8c", "Mit Schule und Klasse kann man Timo leicht finden."],
          ["📷 „Mein neues Fahrrad! Steht immer unabgeschlossen im Hof.“", "Das ist eine Einladung für Diebe."],
          ["📷 „Unser Kater schläft schon wieder.“", ""],
          ["✈️ „Zwei Wochen weg, das ganze Haus ist leer!“", "Einbrecher wissen jetzt, dass niemand zu Hause ist."],
          ["📷 „Haha, Ben ist beim Vorlesen rot geworden!“", "Ben wurde sicher nicht gefragt. Er hat ein Recht am eigenen Bild."],
        ],
      },
      { art: "blatt", titel: "Ein sicheres Profil", min: 5, loesung: "<p>Zum Beispiel: Profilname „pizzagitarre“, über mich: „Musik, Pizza, Katzen“, erster Beitrag: das Bild vom Kater. Einstellungen: Profil privat, Standort aus, Nachrichten nur von Freunden.</p>", blatt: 1,
        text: [
          "Hilf Timo: Entwirf ein Profil, das zu ihm passt, aber nichts Wichtiges verrät. Schreib auch auf, welche Einstellungen er wählen soll.",
        ],
        hilfe: [
          "Nimm einen Spitznamen ohne Geburtsjahr.",
          "Schreib nur Dinge, die auch ein Fremder wissen darf: Hobbys ja, Schule und Wohnort nein.",
        ],
      },
      { art: "blatt", titel: "Deine Datenspur", min: 7, loesung: "<p>Beispiele: Wetter-App (Standort), Messenger (Kontakte, Uhrzeiten), Schulverpflegung mit Karte (was du isst), Suchmaschine (wonach du suchst).</p>", blatt: 2,
        text: [
          "Geh deinen Tag in Gedanken durch: Welche Apps, Geräte und Karten hast du benutzt? Welche Daten sind dabei angefallen?",
        ],
        hilfe: [
          "Denk an Handy, Bus-Abo, Suchmaschine, Spiele, Musik-App.",
          "Frag bei jedem: Wer erfährt was über mich?",
        ],
      },
      { art: "luecke", titel: "Schütze deine Daten", min: 4, info: "Setze hier die Wörter ein. Wenn alles stimmt, überträgst du sie auf dein Arbeitsblatt.", text: "Gib nur an, was wirklich [[nötig]] ist. Das heißt Datensparsamkeit. Stelle dein Profil auf [[privat]]. Benutze einen [[Spitznamen]] statt deines vollen Namens. Schütze jedes Konto mit einem eigenen, langen [[Passwort]].", blatt: 3 },
      { art: "werkzeug", titel: "Wie stark ist ein Passwort?", min: 4, info: "Vergleiche: ein kurzes Wort, ein Wort mit Zahlen und vier zufällige Wörter hintereinander.", name: "passwort",
        hilfe: [
          "Mach das Beispiel länger statt komplizierter. Was passiert mit dem Balken?",
          "Tipp: Nimm vier Wörter hintereinander, die nichts miteinander zu tun haben.",
        ],
      },
      { art: "finde", titel: "Echt oder Falle?", min: 4, info: "Diese Mail will an deine Daten. Klicke auf alles, was verdächtig ist.",
        teile: [
          ["<b>Von:</b> service@paket-zustell-info.beispiel.ru", "Die Adresse passt nicht zu einem bekannten Paketdienst."],
          ["<b>Betreff:</b> LETZTE WARNUNG!!!", "Betrüger machen Druck, damit du nicht nachdenkst."],
          ["Sehr geehrter Kunde,", "Ein echter Anbieter kennt meistens deinen Namen."],
          ["Ihr Paket kann nicht geliefert werden.", ""],
          ["Bestätigen Sie in 30 Minuten Ihr Passwort.", "Seriöse Anbieter fragen nie per Mail nach deinem Passwort."],
          ["Hier klicken: bit-link.beispiel/xy7", "Der Link zeigt nicht, wohin er wirklich führt."],
        ],
      },
      { art: "check", titel: "Privatsphäre-Check an deinem Tablet", min: 6, info: "Öffne die Einstellungen und prüfe eine App, die du oft benutzt.", blatt: 4,
        liste: [
          "Ich habe die Berechtigungen gefunden.",
          "Ich habe geprüft, ob die App meinen Standort braucht.",
          "Ich habe Kontakte, Fotos, Mikrofon und Kamera geprüft.",
          "Ich habe ausgeschaltet, was nicht nötig ist.",
          "Ich weiß, wie ich mein Profil auf privat stelle.",
        ],
        hilfe: [
          "iPad: Einstellungen, dann „Datenschutz & Sicherheit“. Android: Einstellungen, dann „Datenschutz“.",
        ],
      },
      { art: "aufgaben", titel: "Teste dich", min: 4,
        aufgaben: [
          ["Was sind personenbezogene Daten?", ["*deine Handynummer", "das Wetter von heute", "der Name deiner Stadtbücherei"], "Über deine Handynummer kann man dich erkennen und erreichen."],
          ["Eine Taschenlampen-App will auf deine Kontakte zugreifen. Was tust du?", ["zulassen", "*ablehnen", "die Kontakte vorher löschen"], "Für Licht braucht die App keine Kontakte."],
          ["Was bedeutet Datensparsamkeit?", ["wenig Datenvolumen verbrauchen", "*nur nötige Angaben machen", "Dateien verkleinern"], "Was du nicht angibst, kann auch niemand missbrauchen."],
          ["Eine Mail fordert dich auf, dein Passwort über einen Link zu bestätigen. Was tust du?", ["schnell bestätigen", "*nicht klicken und die Mail löschen oder melden", "ein falsches Passwort eingeben"], "Das ist typisch für Phishing. Seriöse Anbieter fragen nicht per Mail nach deinem Passwort."],
        ],
      },
      { art: "blatt", titel: "Das nehme ich aus Modul 1.4 mit", min: 4, blatt: 5,
        text: [
          "Du hast das ganze Modul geschafft! Blättere durch deine Arbeitsblätter und fülle den Rückblick aus.",
        ],
        hilfe: [
          "Blättere die Kapitel durch und such dir je eines aus: „Das konnte ich gut“, „Das übe ich noch“.",
        ],
      },
      { art: "aufgaben", titel: "Passwörter ausrechnen", zusatz: "Für Schnelle",
        aufgaben: [
          ["Eine PIN besteht aus vier Ziffern. Wie viele verschiedene PINs gibt es?", "10000~10.000", "10 · 10 · 10 · 10 = 10000."],
          ["Ein Passwort besteht aus genau zwei kleinen Buchstaben von a bis z. Wie viele Möglichkeiten gibt es?", "676", "26 · 26 = 676."],
          ["Wie viele Ziffern musst du an eine PIN anhängen, damit es hundertmal so viele Möglichkeiten gibt?", "2", "Jede Ziffer mehr verzehnfacht die Anzahl, und 10 · 10 = 100. Es sind also 2 Ziffern."],
        ],
      },
    ],
  },
];

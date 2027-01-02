/* Modul 2.8.3 Audio und Video, Klasse 10: „Sei kein Frosch!“. 14 Kacheln, der Film wird nach der 14. Stunde abgegeben.
   Grundlage: LehrplanPLUS Informationstechnologie, Realschule, Modul 2.8.3 (ca. 14 Stunden).
   Texte, Aufgaben, Programme, Bilder, Stimmen, Musik und Geräusche sind selbst erstellt. Die Geschichte vom Froschkönig haben die
   Brüder Grimm 1812 veröffentlicht, sie ist gemeinfrei. Einen Kuss gibt es dort nicht.

   Der Rahmen: Im Schilf am Kleinhesseloher See stehen die Tümpelstudios. Kaulquappe Paula Quappe will den „Froschkönig“ verfilmen, aber
   niemand will den Frosch spielen. Während der 14 Stunden wachsen ihr Beine und Arme, und am Ende spielt sie ihn selbst.
   Ihre Leute: Adebar (Klapperstorch, hält die Klappe) · Carmen Ra (Kamera), Eisvogel · Mick Rofon (Mikrofon), Wasserfledermaus ·
   Hartmut Schnitt (harter Schnitt), Flusskrebs · Blenda Weich (weiche Blende), Posthornschnecke · Axel Lotl (Axolotl), Stuntdouble ·
   Grazia Ös (graziös), Schwan · Gerd Äusch (Geräusch), Stör · Rob Kopie (Raubkopie), Hecht · Rike Wisit (Requisite),
   Köcherfliegenlarve · Terry Min (Termin), Wasserläufer · Rainer Schein (reiner Schein), Sonnenbarsch · Anke Unke (Filmkritik), Unke.

   Geschnitten wird mit CapCut auf dem eigenen Handy oder iPad. Wer das nicht darf oder kein Gerät hat, nimmt iMovie oder den
   Schneidetisch auf dieser Webseite. Die Angaben zu Recht, Technik und Nutzungsbedingungen: Stand Januar 2027.

   Jede Kachel dauert etwa 45 Minuten. Alle Arten von Schritten erklärt README.md in diesem Ordner.
   Aufgaben im Filmstudio haben art: "dreh". Was sie brauchen, steht in js/film/aufgabe.js, die daten der Programme stehen in der
   jeweiligen Datei daneben. Hat ein Schritt eine loesung, rechnet tests/modul-2-8-3.py damit nach, ob er lösbar ist.
   Spiele: js/werkzeuge/werkzeuge-2-8-3.js. Übersicht: js/geschichten/paula.js. Bilder: erzeuger/bilder-2-8-3.py.
   Die Kacheln 9 bis 14, also der eigene Film, stehen in modul-2-8-3-projekt.js. */
{
const F = "bilder/figuren/";
const B = "bilder/paula/";
const PC = "Computer oder Tablet";
const OHR = PC + ", Kopfhörer";
// Karten mit Bild: [Bild, Überschrift, Text]
const karten = (art, K) => `<div class="pq-karten ${art}">${K.map(([b, n, t]) => `<div>${b ? `<img src="${b}" alt="">` : ""}<b>${n}</b>${t}</div>`).join("")}</div>`;
const WETTER = "Quak und guten Abend,|hier ist Ihr Wetterfrosch.|Am Kleinhesseloher See|wird es morgen nass.|Richtig nass.|Brauchen Sie einen Schirm?|Ich nicht.";
const ALLES = ["brunnen", "kugel", "weint", "quak", "deal", "flucht", "tuer", "teller", "wurf"];

THEMEN.i283.kapitel = [
  // ---------- 1: Klappe, die erste! ----------
  {
    titel: "Klappe, die erste!", bild: "bilder/informatik/i283-1.svg", figur: F + "paula.svg", info: "Filmsprache: Einstellung, Szene, Größen",
    material: OHR,
    start: "Im Schilf am Kleinhesseloher See brennt noch Licht. In den Tümpelstudios soll ein Film gedreht werden. Die Regie hat eine Kaulquappe, und sie hat eine Mütze, ein Megafon und keine Ahnung.",
    schritte: [
      { art: "lies", titel: "Willkommen in den Tümpelstudios", min: 4, figur: " ",
        text: [
          karten("figuren", [
            [F + "paula.svg", "Paula Quappe", "führt Regie. Solange sie noch keine Beine hat, sitzt sie im Gurkenglas."],
            [F + "carmen.svg", "Carmen Ra", "steht hinter der Kamera. Eisvögel treffen alles, auch den Bildausschnitt."],
            [F + "mick.svg", "Mick Rofon", "nimmt den Ton auf. Er hört Dinge, die niemand hören will."],
            [F + "hartmut.svg", "Hartmut Schnitt", "schneidet alles. Auch Kabel, aber das war nur einmal."],
          ]),
          "Ihr Film heißt <b>„Der Froschkönig. Jetzt rede ich.“</b> In 14 Stunden beginnt das Festival „Die Goldene Seerose“. Fehlen tut nur noch eine Kleinigkeit: Niemand will den Frosch spielen.",
        ],
        hilfe: ["Lies die Namen laut, dann weißt du, was alle machen: Carmen Ra ist die Kamera, Mick Rofon das Mikrofon. So geht es das ganze Modul weiter."],
      },
      { art: "lies", titel: "Und dein Film?", min: 4,
        text: [
          "Auch du drehst einen Film: <b>1 bis 3 Minuten</b> lang, allein oder im Team mit <b>höchstens drei</b> Leuten. Nach Stunde 14 ist Abgabe.",
          karten("weiss", [
            ["", "Stunde 1 bis 5: Üben", "Kamera, Ton und Schnitt. Ihr helft Paula und lernt dabei alles, was ihr später braucht."],
            ["", "Stunde 6 bis 8: Vorbereiten", "Schneiden mit dem Handy oder iPad, Dateien klein bekommen, Rechte klären."],
            ["", "Stunde 9 und 10: Planen", "Idee, Drehbuch, Storyboard. Auf Papier sind Fehler noch billig."],
            ["", "Stunde 11 bis 14: Machen", "Drehen, schneiden, abgeben. Und dann: Licht aus, Film ab."],
          ]),
          "<b>Niemand muss vor die Kamera.</b> Hände, Gegenstände, Zeichnungen und eine Stimme erzählen genauso gut.",
        ],
      },
      { art: "dreh", titel: "Der Film in Paulas Kopf", min: 7, programm: "schnitt", text: "<p>Paula hat ihren Film schon im Kopf. Schau hinein.</p><p>Drück jedes Mal auf „Schnitt!“, wenn das Bild zu einem anderen springt.</p>",
        daten: { modus: "analyse", film: "fertig" },
        ziele: [
          { t: "Sieh dir den Film einmal <b>ganz</b> an.", wenn: w => w.gesehen },
          { t: "Finde mindestens <b>7 von 9</b> Schnitten.", wenn: w => w.treffer >= 7, woran: w => `Bisher ${w.treffer}.`, tipp: "Starte den Film noch einmal. Gefundene Schnitte bleiben markiert. Du darfst auch erst schauen und dann drücken." },
          { t: "Aus wie vielen Einstellungen besteht er also?", frage: ["8", "9", "*10"], falsch: "Schneide eine Gurke neunmal durch. Wie viele Stücke hast du dann?" },
        ],
        loesung: w => w.loeseAnalyse(),
        ende: "Die meisten Schnitte fallen gar nicht auf. Genau so soll es sein.",
      },
      { art: "lies", titel: "Einstellung, Szene, Sequenz", min: 4, figur: " ",
        text: [
          `<div><div class="pq-streifen">${["brunnen", "kugel", "weint", "quak", "deal", "flucht", "tuer", "teller", "wurf"].map(k => `<span><img src="${B}film-${k}.jpg" alt=""></span>`).join("")}</div><div class="pq-klammer"><div><span style="--n:6;--f:#d8eec9">Szene 1: am Brunnen</span><span style="--n:3;--f:#e9def3">Szene 2: im Schloss</span></div><div><span style="--f:#ffe9a3">eine Sequenz: Der Frosch bekommt, was ihm versprochen wurde</span></div></div></div>`,
          "Eine <b>Einstellung</b> ist alles, was zwischen zwei Schnitten liegt. Auf Englisch heißt sie <b>Shot</b>.",
          "Eine <b>Szene</b> besteht aus mehreren Einstellungen am <b>selben Ort</b> zur <b>selben Zeit</b>. Wechselt eines davon, beginnt eine neue.",
          "Mehrere Szenen, die zusammen ein Stück der Geschichte erzählen, sind eine <b>Sequenz</b>.",
        ],
      },
      { art: "aufgaben", titel: "Zähl noch einmal nach", min: 3, aufgaben: [
        ["Paula filmt ein Gespräch an einem Tisch. Sie schneidet sechsmal zwischen beiden Gesichtern hin und her. Wie viele Szenen sind das?", "1~eine~eins", "Ort und Zeit bleiben gleich. Es sind sieben Einstellungen, aber nur eine Szene."],
        ["Grazia schläft ein. Schnitt. Sie wacht im selben Bett auf, draußen scheint die Sonne. Beginnt eine neue Szene?", ["nein, der Ort ist derselbe", "*ja, es ist eine andere Zeit"], "Ort oder Zeit: Eines genügt."],
        ["Ein Film ist 90 Sekunden lang und hat 29 Schnitte. Wie viele Sekunden dauert eine Einstellung im Durchschnitt?", "3", "29 Schnitte ergeben 30 Einstellungen. 90 : 30 = 3"],
      ] },
      { art: "dreh", titel: "Sieben Größen", min: 7, programm: "kamera", text: "<p>Carmen sitzt am Kamerakran. Fahr näher heran und weiter weg, und drück jedes Mal auf den roten Knopf, wenn sich etwas ändert.</p>",
        daten: { modus: "groesse" },
        ziele: [
          { t: "Sammle alle <b>sieben Einstellungsgrößen</b>.", wenn: w => w.fotos.length >= 7, woran: w => `Bisher ${w.fotos.length}.`, tipp: "Ganz weit weg fängt es an, ganz nah hört es auf. Der leere Platz im Filmstreifen zeigt, was noch fehlt." },
          { t: "In welcher Größe erkennt man am besten, <b>wo</b> jemand ist?", frage: ["*Totale", "Nah", "Detail"] },
          { t: "Und in welcher, wie sich jemand <b>fühlt</b>?", frage: ["Weit", "Halbtotale", "*Groß"] },
        ],
        loesung: w => w.loese(),
      },
      { art: "dreh", titel: "Paula ruft, du stellst ein", min: 6, programm: "kamera", text: "<p>„Gib mir ein <b>Nah</b>!“, ruft Paula. Stell die Kamera richtig ein und drück ab.</p>",
        daten: { modus: "ansage", ansagen: [["totale"], ["nah"], ["detail"], ["halbtotale"], ["gross"], ["halbnah"]] },
        ziele: [{ t: "Liefere alle <b>sechs</b> Einstellungen ab.", wenn: w => w.richtig >= 6, woran: w => `Bisher ${w.richtig}.`, tipp: "Totale: ganze Figur mit viel Umgebung. Halbtotale: von Kopf bis Fuß. Halbnah: bis zur Hüfte. Nah: Kopf und Brust. Groß: das Gesicht." }],
        loesung: w => w.loese(),
        ende: "Ab jetzt redest du beim Film mit.",
      },
      { art: "paare", titel: "Wozu welche Größe?", min: 3, paare: [["Weit", "Landschaft, der Mensch ist ein Punkt"], ["Totale", "Wo sind wir? Wer ist da?"], ["Halbnah", "Was tun die Hände?"], ["Nah", "Was sagt sie, und wie schaut sie dabei?"], ["Groß", "Was fühlt sie wirklich?"], ["Detail", "Achtung, dieses kleine Ding wird noch wichtig!"]] },
      { art: "dreh", titel: "Das Filmprotokoll", min: 7, programm: "schnitt", text: "<p>Filme untersucht man mit einem <b>Filmprotokoll</b>: Einstellung für Einstellung wird notiert, was man sieht.</p>",
        daten: { modus: "analyse", film: "fertig", protokoll: [["brunnen", "Totale"], ["kugel", "Detail"], ["weint", "Nah"], ["quak", "Halbnah"], ["deal", "Halbtotale"], ["flucht", "Totale"]] },
        ziele: [
          { t: "Sieh dir den Film noch einmal an. Achte auf die <b>Größen</b>.", wenn: w => w.gesehen },
          { t: "Trag bei allen <b>sechs</b> Einstellungen die Größe ein.", wenn: w => w.genug() >= 6, woran: w => `${w.genug()} von 6 stimmen.`, tipp: "Klick auf das kleine Bild, dann siehst du die Stelle groß. Beim Handel sind beide von Kopf bis Fuß zu sehen und füllen das Bild." },
          { t: "Warum zeigt Paula die Kugel als <b>Detail</b>?", frage: ["Weil sie so klein ist", "*Weil sie für die Geschichte wichtig ist", "Weil Carmen zu nah dran war"], falsch: "Stell dir vor, man sähe die Kugel nur ganz klein in der Totalen. Was ginge verloren?" },
        ],
        loesung: w => w.loeseAnalyse(),
      },
      { art: "auftrag", titel: "Bis Stunde 6 erledigen", min: 10, zusatz: "Hausaufgabe", zeichen: "team", wort: "Zu Hause", dateien: [["Zettel für die Eltern (Vorlage, Word)", "arbeitsblaetter/IT-2-8-3-elternbrief.docx"]], liste: [
        "<b>Frag deine Eltern</b>, ob du für dieses Projekt die App <b>CapCut</b> benutzen darfst. Sie kostet nichts und gehört zu ByteDance, der Firma hinter TikTok. Wer unter 18 ist, braucht laut Nutzungsbedingungen das Einverständnis der Eltern.",
        "<b>Ja?</b> Dann lade sie zu Hause im WLAN. Ein Abo brauchst du nicht, auch kein Probeabo.",
        "<b>Nein, oder kein eigenes Gerät?</b> Kein Problem: Ein Gerät je Team genügt. Außerdem gibt es hier auf der Webseite einen Schneidetisch, der alles kann, was ihr braucht.",
        "<b>Schaff Platz.</b> Zwei bis drei Gigabyte sollten auf dem Gerät frei sein.",
      ] },
      { art: "auftrag", titel: "Wie schnell ist schnell?", min: 10, zusatz: "Für Schnelle", liste: [
        "Such dir einen Filmtrailer und ein ruhiges Erklärvideo aus.",
        "Zähl bei beiden eine Minute lang die Schnitte. Am leichtesten geht es mit Strichen auf Papier.",
        "Rechne aus, wie lange eine Einstellung im Durchschnitt dauert: 60 Sekunden geteilt durch die Zahl der Einstellungen.",
        "Warum ist der Unterschied so groß? Schreib einen Satz dazu. Er hilft dir, wenn du deinen eigenen Film planst.",
      ] },
    ],
  },

  // ---------- 2: Frosch oder Vogel? ----------
  {
    titel: "Frosch oder Vogel?", bild: "bilder/informatik/i283-2.svg", figur: F + "carmen.svg", info: "Perspektive, Bewegung, Filmen mit dem Handy",
    material: PC + ", ein Handy oder iPad je Team, ein Radiergummi",
    start: "Axel Lotl springt ein. Er ist Stuntdouble, und das Froschkostüm kneift nur ein bisschen. Grazia Ös will auf jeden Fall größer wirken als er. „Dafür braucht ihr keinen Schneider“, sagt Carmen. „Dafür braucht ihr mich.“",
    schritte: [
      { art: "lies", titel: "Drei Blicke", min: 3, figur: " ",
        text: [
          karten("bilder", [
            [B + "blick-vogel.jpg", "Vogelperspektive", "Die Kamera schaut von oben herab. Axel wirkt klein und verloren."],
            [B + "blick-normal.jpg", "Normalperspektive", "Die Kamera ist auf Augenhöhe. Das wirkt neutral und ehrlich."],
            [B + "blick-frosch.jpg", "Froschperspektive", "Die Kamera liegt am Boden. Axel wirkt mächtig, fast bedrohlich."],
          ]),
          "Es kommt auf die Augen der <b>Figur</b> an. Filmst du einen Dackel auf Augenhöhe, liegst du auf dem Bauch.",
        ],
      },
      { art: "dreh", titel: "Hoch hinaus, tief hinunter", min: 4, programm: "kamera", text: "<p>Jetzt geht es um die Höhe der Kamera. Fahr sie nach oben und nach unten.</p>",
        daten: { modus: "perspektive" },
        ziele: [
          { t: "Sammle alle <b>drei Perspektiven</b>.", wenn: w => w.fotos.length >= 3, woran: w => `Bisher ${w.fotos.length}.`, tipp: "Ganz steil von oben, genau auf Augenhöhe, ganz steil von unten. Ein bisschen schräg reicht nicht." },
          { t: "Grazia soll Angst machen. Welche nimmst du?", frage: ["Vogelperspektive", "Normalperspektive", "*Froschperspektive"] },
        ],
        loesung: w => w.loese(),
      },
      { art: "dreh", titel: "Beides auf einmal", min: 5, programm: "kamera", text: "<p>Paula will jetzt Größe <b>und</b> Perspektive.</p>",
        daten: { modus: "ansage", ansagen: [["halbtotale", "vogel"], ["nah", "frosch"], ["gross", "normal"], ["totale", "frosch"]] },
        ziele: [{ t: "Liefere alle <b>vier</b> Bilder ab.", wenn: w => w.richtig >= 4, woran: w => `Bisher ${w.richtig}.`, tipp: "Stell zuerst die Höhe ein, dann den Abstand." }],
        loesung: w => w.loese(),
      },
      { art: "dreh", titel: "Was macht die Kamera da?", min: 6, programm: "kamera", text: "<p><b>Schwenk:</b> Die Kamera dreht sich.<br><b>Fahrt:</b> Sie bewegt sich durch den Raum.<br><b>Zoom:</b> Nur das Objektiv arbeitet.</p>",
        daten: { modus: "bewegung", filme: ["schwenk", "fahrt", "zoom", "parallel", "neigen", "umkreisung"] },
        ziele: [
          { t: "Erkenne alle <b>sechs</b> Bewegungen.", wenn: w => w.richtig >= 6, woran: w => `Bisher ${w.richtig}.`, tipp: "Schau auf den Hintergrund. Verschiebt er sich gegen Axel, fährt die Kamera. Wächst alles gleich schnell, ist es ein Zoom." },
          { t: "Was sieht mit dem Handy meistens schlecht aus?", frage: ["ein langsamer Schwenk", "*ein Zoom", "ein ruhiges Standbild"], falsch: "Viele Handys vergrößern beim Zoomen nur die vorhandenen Pixel." },
        ],
        loesung: w => w.loese(),
      },
      { art: "dreh", titel: "Die unsichtbare Linie", min: 6, programm: "kamera", text: "<p>Axel und Grazia streiten. Zwischen ihnen läuft eine gedachte Linie, die <b>Handlungsachse</b>. Die Kamera bleibt immer auf einer Seite.</p>",
        daten: { modus: "achse" },
        ziele: [
          { t: "Nimm <b>Axel</b> und <b>Grazia</b> einzeln auf, beide von derselben Seite. Die Gesichter sollen zu sehen sein.", wenn: w => ["vorn", "hinten"].some(s => ["axel", "grazia"].every(p => w.fotos.some(f => f.seite == s && f.wen == p && f.gesicht))), tipp: "Zieh die Kamera auf der Karte schräg vor die Person, die du filmst. Oben wählst du, wen du aufnimmst." },
          { t: "Mach jetzt mit Absicht einen <b>Achsensprung</b>: ein Bild von der anderen Seite.", wenn: w => ["vorn", "hinten"].every(s => w.fotos.some(f => f.seite == s && f.gesicht)), tipp: "Zieh die Kamera über die gestrichelte Linie hinüber." },
          { t: "Lass die Bilder nacheinander laufen. Was stört?", frage: ["Das Licht wird dunkler", "*Plötzlich schauen beide in dieselbe Richtung", "Der Brunnen ist weg"], falsch: "Schau, wohin die Nasen zeigen." },
        ],
        loesung: w => { w.stellOrt(0.7, -3.4, "axel"); w.foto(); w.stellOrt(-0.7, -3.4, "grazia"); w.foto(); w.stellOrt(1.5, 0.2, "axel"); w.foto(); },
        ende: "Merk dir beim Drehen eine Wand im Hintergrund. Solange sie hinter beiden bleibt, stimmt die Seite.",
      },
      { art: "lies", titel: "Sechs Regeln fürs Handy", min: 4, figur: " ",
        text: [
          karten("tipps", [
            [B + "tipp-quer.svg", "Quer halten", "Leinwand und Beamer sind breit."],
            [B + "tipp-putzen.svg", "Linse putzen", "Fettfinger machen Nebel."],
            [B + "tipp-stuetzen.svg", "Abstützen", "Bücherstapel, Wand, Ellenbogen."],
            [B + "tipp-ran.svg", "Hingehen statt zoomen", "Zoom macht das Bild matschig."],
            [B + "tipp-licht.svg", "Licht von vorn", "Fenster im Rücken der Kamera, nicht der Figur."],
            [B + "tipp-drei.svg", "Drei Sekunden länger", "Davor und danach. Sonst fehlt beim Schneiden etwas."],
          ]),
        ],
      },
      { art: "dreh", titel: "Pannendreh", min: 6, programm: "pannen", text: "<p>Das hat Carmen gedreht, als sie Schnupfen hatte. Was ist jedes Mal schiefgegangen?</p>",
        ziele: [{ t: "Erkenne alle <b>zehn</b> Pannen.", wenn: w => w.richtig >= 10, woran: w => `Bisher ${w.richtig}.`, tipp: "Zwei Pannen sehen sich ähnlich: Bei „unscharf“ ist alles verschwommen, beim Zoomen siehst du eckige Pixel." }],
        loesung: w => w.loese(),
        ende: "Zehn Fehler, die dir beim Drehen nicht mehr passieren.",
      },
      { art: "auftrag", titel: "Der Radiergummi haut ab", min: 11, wort: "Zu zweit mit dem Handy", zeichen: "dreh", info: "Ihr habt genau <b>zehn Minuten</b>.<br><br>Nur Hände und Gegenstände, keine Gesichter, keine Stimmen.<br><br>Das Handy ist heute ausnahmsweise Werkzeug. Danach kommt es wieder weg.",
        text: ["Die Hauptrolle spielt ein Radiergummi. Er will vom Tisch fliehen. Dreht <b>fünf Einstellungen</b>, jede höchstens fünf Sekunden:"],
        liste: [
          "<b>Totale:</b> der Tisch. Ganz klein mittendrin: der Radiergummi.",
          "<b>Nah:</b> Er bewegt sich. Ein Ruck, noch ein Ruck.",
          "<b>Froschperspektive:</b> Ein riesiges Federmäppchen versperrt ihm den Weg.",
          "<b>Vogelperspektive:</b> Er steht an der Tischkante. Es geht tief hinunter.",
          "<b>Detail:</b> eine Hand, die zugreift. Oder zu spät kommt.",
        ],
        hilfe: ["Kein Handy dabei? Ein iPad geht genauso. Sonst filmen zwei Teams nacheinander mit einem Gerät.", "Nach jeder Einstellung kurz ansehen: scharf? gerade? lang genug?"],
        stopp: "Zeigt euch gegenseitig eure fünf Einstellungen. Versteht man die Geschichte ohne Ton?",
      },
      { art: "auftrag", titel: "Jetzt läuft er wirklich", min: 15, zusatz: "Für Schnelle", info: "<b>Stop-Motion:</b> Ein Film aus lauter Fotos. So wurden schon vor über hundert Jahren Puppen lebendig.", liste: [
        "Stell das Handy ganz fest auf, zum Beispiel zwischen zwei Bücher. Es darf sich nicht mehr bewegen.",
        "Mach ein Foto, schieb den Radiergummi einen halben Zentimeter weiter, mach das nächste Foto. Die Hand muss jedes Mal aus dem Bild.",
        "Für <b>vier Sekunden</b> mit sechs Bildern in der Sekunde brauchst du <b>24 Fotos</b>.",
        "In Stunde 6 setzt du die Fotos in der Schnitt-App zusammen. Jedes bleibt etwa 0,2 Sekunden stehen.",
      ] },
    ],
  },

  // ---------- 3: Frosch im Hals ----------
  {
    titel: "Frosch im Hals", bild: "bilder/informatik/i283-3.svg", figur: F + "mick.svg", info: "Mikrofon, Sprechtechnik, Pegel, Aufnahme",
    material: PC + ", Kopfhörer, Mikrofon oder Handy",
    start: "Im Film kommt ein Wetterfrosch vor, und Paula will ihn selbst sprechen. Vor dem Mikrofon klingt sie wie eine Gießkanne. Mick Rofon hängt an der Decke und hält sich die Ohren zu. Es sind sehr große Ohren.",
    schritte: [
      { art: "lies", titel: "Vom Quaken zur Datei", min: 4, bild: B + "mikro-weg.svg", alt: "Paula quakt. Der Schall bewegt im Mikrofon eine Membran mit Spule, daraus wird eine Spannung und daraus werden Zahlen.",
        text: [
          "Schall ist Luft, die zittert. Im Mikrofon zittert eine dünne Haut mit, die <b>Membran</b>. Eine Spule macht daraus eine schwankende <b>Spannung</b>.",
          "Der Computer misst diese Spannung viele Tausend Mal in der Sekunde und schreibt jedes Mal eine <b>Zahl</b> auf. Diese Zahlen sind die Tondatei.",
          "Mick sagt: „Was vorn als Matsch hineingeht, kommt hinten als Matsch heraus. Da hilft kein Computer.“",
        ],
      },
      { art: "dreh", titel: "Paula links, Chips rechts", min: 7, programm: "richtung", text: "<p>Paula spricht, und Gerd isst. Jedes Mikrofon hört in andere Richtungen. Die gelbe Fläche zeigt, wohin.</p>",
        ziele: [
          { t: "Nimm die <b>Niere</b>. Paula soll <b>20 dB</b> lauter sein als die Chips.", wenn: w => w.beste.niere >= 20, woran: w => `Am besten bisher: ${Math.max(0, Math.round(w.beste.niere))} dB.`, tipp: "Die Niere hört nach hinten fast nichts. Dreh also den Rücken zu Gerd. Und geh näher an Paula heran." },
          { t: "Schaff mit der <b>Kugel</b> wenigstens <b>15 dB</b>.", wenn: w => w.beste.kugel >= 15, woran: w => `Am besten bisher: ${Math.max(0, Math.round(w.beste.kugel))} dB.`, tipp: "Die Kugel hört überall gleich gut. Drehen bringt nichts, also bleibt nur eines: näher heran." },
          { t: "In deinem Handy steckt meist eine <b>Kugel</b>. Was hilft also am meisten?", frage: ["lauter sprechen", "*nah heran", "das Handy drehen"] },
        ],
        loesung: w => { w.stell({ art: "niere", dreh: 0, nah: 0.2 }); w.stell({ art: "kugel", dreh: 0, nah: 0.2 }); },
        ende: "Der beste Trick beim Ton kostet nichts: nah dran sein.",
      },
      { art: "dreh", titel: "Nicht zu laut, nicht zu leise", min: 6, programm: "ton", text: "<p>Beim <b>Aussteuern</b> stellt man ein, wie laut aufgenommen wird. Zu leise: Es rauscht. Zu laut: Es kratzt, und das lässt sich nicht mehr retten.</p>",
        daten: { modus: "aussteuern" },
        ziele: [
          { t: "Halte Paula mit dem Regler im <b>grünen Bereich</b>, mindestens <b>70 %</b> der Zeit.", wenn: w => w.fertig && w.bestes >= 0.7, woran: w => (w.fertig ? `Bisher ${KI.prozent(w.bestes)}.` : "Drück auf „Band ab“."), tipp: "Taucht sie ab, dreh auf. Schießt sie aus dem Wasser, dreh zu. Kleine Bewegungen genügen." },
          { t: "Wo liegen die lautesten Stellen einer guten Aufnahme?", frage: ["genau bei 0 dB", "*zwischen −12 und −6 dB", "bei −40 dB"], falsch: "0 dB ist die Decke. Ein Stück Luft braucht man, falls jemand plötzlich lacht." },
        ],
        loesung: w => w.schaff(0.9),
      },
      { art: "lies", titel: "So klingst du nach Radio", min: 4, figur: " ",
        text: [
          karten("", [
            ["", "Haltung", "Steh auf und lass die Schultern fallen. Im Sitzen ist der Bauch eingeklemmt, und da sitzt deine Stimme."],
            ["", "Abstand", "Eine Handbreit bis zum Mikrofon. Sprich leicht daran vorbei, sonst knallen P, B und T."],
            ["", "Tempo", "Sprich so langsam, dass es dir peinlich ist. Für die anderen klingt es dann genau richtig."],
            ["", "Gesicht", "Lächeln hört man. Stirnrunzeln leider auch."],
          ]),
          "Zum Warmwerden, erst langsam, dann schnell: <b>„Quirlige Quappen quaken quer durchs Quellwasser.“</b> Und: <b>„Störe stört es, wenn Störche störrisch stören.“</b>",
        ],
        hilfe: ["Flüstern macht die Stimme nicht schöner, nur leiser. Sprich so laut wie mit jemandem, der dir gegenübersitzt.", "Der Text raschelt? Leg das Blatt auf den Tisch oder lies vom Bildschirm ab."],
      },
      { art: "spiel", name: "paula-zeichen", wort: "Training", titel: "Ein Text mit Fahrplan", min: 6, daten: { saetze: [
        { t: "Quak und guten Abend, hier ist Ihr Wetterfrosch.", pausen: { 3: 1 }, darf: [0], betont: [[7]], ende: { 7: "runter" } },
        { t: "Am Kleinhesseloher See wird es morgen nass.", pausen: {}, darf: [2], betont: [[5, 6]], ende: { 6: "runter" } },
        { t: "Richtig nass.", pausen: { 1: 2 }, betont: [[0]], ende: { 1: "runter" } },
        { t: "Brauchen Sie einen Schirm?", pausen: { 3: 2 }, betont: [[3]], ende: { 3: "hoch" } },
        { t: "Ich nicht.", pausen: {}, betont: [[0]], ende: { 1: "runter" } },
      ], ende: "So markieren auch die Leute im Radio ihre Texte." } },
      { art: "dreh", titel: "Jetzt du", min: 5, programm: "ton", text: "<p>Lies den Wetterbericht ins Mikrofon. Deine Stimme hebt Paula hoch. Halt sie im Grünen.</p><p>Die Aufnahme bleibt auf diesem Gerät.</p>",
        daten: { modus: "pegel", sprich: WETTER },
        ziele: [{ t: "Bleib mindestens <b>60 %</b> der Zeit im Grünen.", wenn: w => w.fertig && w.bestes >= 0.6, woran: w => (w.fertig ? `Bisher ${KI.prozent(w.bestes)}.` : "Schalte zuerst das Mikrofon ein."), tipp: "Probier ein paar Wörter und stell zuerst die Verstärkung ein. Dann auf „Los“ drücken." }],
        loesung: w => w.schaff(0.8),
      },
      { art: "dreh", titel: "Der Wetterfrosch", min: 10, programm: "ton", text: "<p>Aufnahme! Verteilt euch: Nebenraum, Flur, Garderobe. Zwischen Jacken hallt es am wenigsten.</p><p>Kein Mikrofon am Computer? Nimm die Sprachmemos am Handy und öffne die Datei hier.</p>",
        daten: { werkzeuge: ["aufnahme", "schneiden", "speichern"], sprich: WETTER },
        ziele: [
          { t: "Nimm den ganzen Text auf. Verhaspelt? Mach eine Pause und lies den <b>Satz</b> noch einmal.", wenn: w => w.eigene, tipp: "Der rote Knopf startet und stoppt. Versprecher schneidest du nächste Stunde heraus." },
          { t: "<b>Hör</b> dich an, mit Kopfhörern. Ja, so klingst du für alle anderen.", wenn: w => w.eigene && w.gehoert },
          { t: "<b>Speichere</b> die Aufnahme. Du brauchst sie in der nächsten Stunde.", wenn: w => w.eigene && w.gespeichert, tipp: "Oben rechts: „Als WAV speichern“. Die Datei landet im Ordner „Downloads“." },
        ],
      },
      { art: "check", titel: "Vier Ohren hören mehr", min: 3, info: "Tauscht die Plätze und hört euch gegenseitig an. Sagt zuerst, was gut ist.", liste: [
        "Ich verstehe jedes Wort.", "Es hallt nicht, und im Hintergrund ist es still.", "Man hört die Pausen.", "Bei der Frage geht die Stimme hoch.", "Ich würde diesem Frosch einen Regenschirm abkaufen.",
      ] },
      { art: "auftrag", titel: "Regen aus Reis", min: 15, zusatz: "Für Schnelle", info: "Im Film ist fast kein Geräusch echt. Leute wie Gerd machen sie nachträglich. Der Beruf heißt <b>Foley Artist</b>.", liste: [
        "<b>Regen:</b> Reis langsam auf Backpapier rieseln lassen.",
        "<b>Lagerfeuer:</b> eine leere Chipstüte ganz sanft knistern lassen. Gerd hat noch welche.",
        "<b>Schritte im Schnee:</b> einen Beutel Speisestärke kneten.",
        "<b>Pferd:</b> zwei leere Joghurtbecher abwechselnd auf den Tisch.",
        "Nimm zwei Geräusche auf und lass jemanden mit geschlossenen Augen raten. Speichere, was funktioniert.",
      ] },
    ],
  },

  // ---------- 4: Gerd Äusch stört ----------
  {
    titel: "Gerd Äusch stört", bild: "bilder/informatik/i283-4.svg", figur: F + "gerd.svg", info: "Ton schneiden, filtern, mischen",
    material: OHR,
    start: "Die Aufnahmen sind im Kasten. Leider ist auch Gerd Äusch im Kasten: mit Chips, mit Schlürfen und mit etwas, das hoffentlich ein Frosch war. „Stör ich?“, fragt Gerd. Ja. Aber Mick hat ein Tonstudio.",
    schritte: [
      { art: "lies", titel: "Ton kann man sehen", min: 4, bild: B + "welle-lesen.svg", alt: "Eine Wellenform mit Beschriftung: Stille, gut gesprochen, zu leise, übersteuert, ein Knall.",
        text: [
          "Die <b>Wellenform</b> zeigt, wie laut es wann war. Ein schmaler Strich ist Stille, ein hoher Berg ist laut.",
          "Oben und unten abgeschnittene Berge sind ein schlechtes Zeichen: Hier war die Aufnahme zu laut, sie ist <b>übersteuert</b>.",
        ],
      },
      { art: "dreh", titel: "Äh, also, ähm", min: 7, programm: "ton", text: "<p>Paula begrüßt das Publikum. Sie war, äh, aufgeregt.</p><p>Markiere ein Stück, indem du darüber ziehst. Hör es dir an. Dann weg damit.</p>",
        daten: { datei: "ansage", werkzeuge: ["schneiden"] },
        ziele: [
          { t: "Schneide alle <b>drei Ähs</b> heraus.", wenn: w => w.weg("aeh"), tipp: "Unter der Welle stehen die Wörter. Mit „Nur Auswahl“ hörst du, ob du das Richtige markiert hast." },
          { t: "Alle anderen Wörter bleiben <b>ganz</b>.", wenn: w => w.weg("aeh") && w.heil(), woran: w => (w.kaputt().length ? `Angeschnitten: ${w.kaputt().join(", ")}. Geh mit „Rückgängig“ zurück.` : "Erst müssen die Ähs weg."), tipp: "Die Lupe macht kurze Lücken breit genug zum Treffen." },
          { t: "Hör dir das Ergebnis an. Was fällt auf, wenn man <b>alle</b> Pausen entfernt?", frage: ["Es klingt entspannt", "*Es klingt gehetzt", "Man hört keinen Unterschied"], falsch: "Probier es aus und mach es danach rückgängig." },
        ],
        loesung: w => w.alle("aeh", "schneiden"),
      },
      { art: "dreh", titel: "Chips, Schlürf, Rülps", min: 5, programm: "ton", text: "<p>Am Set hat Gerd dreimal gestört. Der Ton gehört zu einem <b>Bild</b>, das schon läuft.</p>",
        daten: { datei: "stoerung", werkzeuge: ["schneiden", "stumm"] },
        ziele: [
          { t: "Bring Gerd zum Schweigen, aber die Aufnahme muss <b>gleich lang</b> bleiben.", wenn: w => w.weg("stoer") && w.heil() && Math.abs(w.dauer() - w.original) < 0.1, woran: w => (Math.abs(w.dauer() - w.original) >= 0.1 ? "Jetzt ist sie kürzer. Nimm „Rückgängig“ und probier den anderen Knopf." : "Noch ist etwas von Gerd zu hören."), tipp: "„Herausschneiden“ macht die Aufnahme kürzer. „Stumm“ lässt an der Stelle Stille stehen." },
          { t: "Warum darf man hier nicht schneiden?", frage: ["Weil Gerd sonst beleidigt ist", "*Weil danach Ton und Bild nicht mehr zusammenpassen", "Weil die Datei zu groß wird"] },
        ],
        loesung: w => w.alle("stoer", "stumm"),
      },
      { art: "dreh", titel: "Sehr nass", min: 6, programm: "ton", text: "<p>Axel antwortet aus dem Brunnen. Viel zu leise.</p>",
        daten: { datei: "leise", werkzeuge: ["laut"] },
        ziele: [
          { t: "Mach Axel so laut wie Paula. Höchstens <b>3 dB</b> Unterschied.", wenn: w => Math.abs(w.unterschied()) <= 3, woran: w => `Unterschied: ${Math.round(Math.abs(w.unterschied()))} dB.`, tipp: "Markiere beide Antworten von Axel und drück mehrmals auf „Lauter“." },
          { t: "Nichts darf <b>übersteuern</b>.", wenn: w => Math.abs(w.unterschied()) <= 3 && !w.uebersteuert() },
          { t: "Was wird mit Axels Stimme auch noch lauter?", frage: ["nichts", "*das Rauschen im Hintergrund", "die Musik"], falsch: "Hör genau hin, wenn Axel gerade nichts sagt." },
        ],
        loesung: w => { for (let i = 0; i < 12 && w.unterschied() > 2; i++) { const z = w.worte.filter(o => o.art == "leise"); w.markiere(z[0].von - 0.05, z.at(-1).bis + 0.05); w.tu("lauter"); } },
      },
      { art: "paare", titel: "Wie hoch ist das?", min: 4, info: "Wie oft die Luft in einer Sekunde hin und her schwingt, misst man in <b>Hertz</b>. Viele Hertz klingen hoch, wenige tief.<br><br>Junge Menschen hören von etwa 20 bis 20 000 Hertz.",
        paare: [["50 Hertz", "das Brummen von einem Netzkabel"], ["100 bis 250 Hertz", "der Grundton beim Sprechen"], ["300 bis 3 400 Hertz", "das lässt ein altes Telefon durch"], ["5 000 bis 8 000 Hertz", "das Zischen bei S und Z"], ["über 20 000 Hertz", "hört nur noch Mick, der ist Fledermaus"]] },
      { art: "dreh", titel: "Brumm und Piep", min: 6, programm: "ton", text: "<p>Unten brummt ein Netzteil, oben pfeift ein Ladegerät. Filter lassen nur einen Teil der Töne durch.</p><p>Der <b>Hochpass</b> lässt hohe Töne passieren, der <b>Tiefpass</b> tiefe.</p>",
        daten: { datei: "brummen", werkzeuge: ["filter"] },
        ziele: [
          { t: "Nimm das <b>Brummen</b> weg.", wenn: w => w.gedaempft(100) >= 14, woran: w => `Bisher ${Math.round(Math.max(0, w.gedaempft(100)))} dB leiser.`, tipp: "Schieb den Hochpass nach rechts, bis das Brummen verschwindet. Ungefähr bei 200 Hertz." },
          { t: "Nimm das <b>Pfeifen</b> weg.", wenn: w => w.gedaempft(7600) >= 14, woran: w => `Bisher ${Math.round(Math.max(0, w.gedaempft(7600)))} dB leiser.`, tipp: "Schieb den Tiefpass nach links, auf ungefähr 4 000 Hertz." },
          { t: "Die <b>Stimme</b> soll dabei nicht dünn werden.", wenn: w => w.gedaempft(100) >= 14 && w.gedaempft(7600) >= 14 && w.gedaempft(450) <= 3 && w.gedaempft(2000) <= 3, woran: () => "Du nimmst zu viel weg. Geh mit beiden Reglern ein Stück zurück." },
        ],
        loesung: w => w.setzeSt({ filter: { hoch: 230, tief: 3800 } }),
        ende: "Filtern kann man nur, was neben der Stimme liegt. Chips liegen leider mittendrin.",
      },
      { art: "dreh", titel: "Wetter mit Musik", min: 9, programm: "ton", text: "<p>Jetzt wird gemischt: Musik unter die Stimme, aber so, dass man jedes Wort versteht.</p>",
        daten: { datei: "wetter", werkzeuge: ["blenden", "musik"] },
        ziele: [
          { t: "Leg eine <b>passende Musik</b> darunter und hör dir die Mischung an.", wenn: w => !!w.st.musik && w.gehoert },
          { t: "Die Stimme soll <b>12 bis 25 dB</b> lauter sein als die Musik.", wenn: w => w.st.musik && w.abstand() >= 12 && w.abstand() <= 25, woran: w => (w.st.musik ? `Abstand: ${Math.round(w.abstand())} dB.` : "Noch ist keine Musik dabei."), tipp: "Zu kleiner Abstand: Musik leiser. Zu großer Abstand: Man hört sie gar nicht mehr." },
          { t: "Lass alles am Ende <b>ausklingen</b>, mindestens eine Sekunde.", wenn: w => w.st.aus >= 1, tipp: "Der Regler heißt „Ausblenden“." },
          { t: "Probier das Häkchen. Im Studio heißt das <b>Ducking</b>. Was passiert?", frage: ["*Die Musik macht Platz, sobald jemand spricht", "Die Stimme wird tiefer", "Die Musik läuft schneller"] },
        ],
        loesung: w => w.setzeSt({ musik: { name: "nachricht", db: -14, ducken: false, aus: 1.5, nach: 1 }, aus: 1.5 }),
        ende: "Abendnachrichten aus dem Tümpel. Bitte bleiben Sie nass.",
      },
      { art: "ordnen", titel: "Rettbar oder Mülltonne?", min: 4, info: "Mick hat sechs Aufnahmen bekommen. Bei welchen hilft das Tonstudio, und welche müssen noch einmal gemacht werden?", gruppen: ["lässt sich retten", "neu aufnehmen"], dinge: [["Zwischen zwei Sätzen hustet jemand.", 0], ["Der ganze Text ist übersteuert und kratzt.", 1], ["Ein Gerät brummt ganz tief.", 0], ["Genau auf dem wichtigsten Wort knallt eine Tür.", 1], ["Eine Person ist etwas zu leise.", 0], ["Im Treppenhaus hallt alles.", 1]],
        hilfe: ["Frag dich: Liegt der Fehler <b>neben</b> der Stimme oder <b>in</b> ihr?"],
      },
      { art: "dreh", titel: "Deine Radiosendung", min: 15, zusatz: "Für Schnelle", programm: "ton", text: "<p>Öffne deinen Wetterfrosch aus der letzten Stunde und mach ihn sendefertig.</p>",
        daten: { werkzeuge: ["aufnahme", "schneiden", "stumm", "laut", "filter", "blenden", "musik", "speichern"] },
        ziele: [
          { t: "Schneide Versprecher und lange Pausen heraus.", wenn: w => w.eigene && w.dauer() < w.original - 0.3, tipp: "Datei öffnen, Stück markieren, herausschneiden." },
          { t: "Leg Musik darunter und blende sie am Ende aus.", wenn: w => w.eigene && !!w.st.musik && w.st.aus >= 0.8 },
          { t: "Speichere die fertige Sendung.", wenn: w => w.eigene && w.gespeichert },
        ],
      },
    ],
  },

  // ---------- 5: Hartmut will schneiden ----------
  {
    titel: "Hartmut will schneiden", bild: "bilder/informatik/i283-5.svg", figur: F + "hartmut.svg", info: "Montage: ordnen, kürzen, Übergänge, Musik",
    material: OHR,
    start: "Im Schneideraum liegen neun Klipps durcheinander. Hartmut Schnitt klappert schon mit den Scheren. Blenda Weich würde lieber alles ganz, ganz langsam überblenden. Die beiden reden seit Dienstag nicht mehr miteinander.",
    schritte: [
      { art: "lies", titel: "Drei Bilder, zwei Geschichten", min: 3, figur: " ",
        text: [
          `<div class="pq-zwei">${[["Erst die Kugel, dann die Tränen", ["kugel", "weint", "quak"], "Ihre Kugel ist weg. Ein Frosch will helfen."], ["Erst der Frosch, dann die Tränen", ["quak", "weint", "kugel"], "Ein Frosch hat sie erschreckt. Vor Schreck fällt die Kugel hinein."]].map(([n, L, t]) => `<div><b>${n}</b><div class="pq-streifen">${L.map(k => `<span><img src="${B}film-${k}.jpg" alt=""></span>`).join("")}</div><p>${t}</p></div>`).join("")}</div>`,
          "Beide Male dieselben drei Bilder, nur anders sortiert. Das Publikum denkt sich den Zusammenhang selbst dazu. Diese Kunst heißt <b>Montage</b>.",
        ],
      },
      { art: "dreh", titel: "Ordnung!", min: 5, programm: "schnitt", text: "<p>So liegt das Material auf der Zeitleiste. Verschieb die Klipps, bis die Geschichte stimmt.</p>",
        daten: { start: [["quak", 1.7, 5.7], ["weint", 1.4, 4.4], ["brunnen", 1.7, 7.4], ["kugel", 0.3, 3.6]], werkzeuge: ["ordnen"] },
        ziele: [
          { t: "Bring alle vier Klipps in die <b>richtige Reihenfolge</b>.", wenn: w => w.reihe().join() == "brunnen,kugel,weint,quak", tipp: "Zieh einen Klipp nach links oder rechts. Oder tippe ihn an und nimm die Pfeile. Zuerst sieht man, wo wir sind." },
          { t: "Spiel den Film <b>einmal ganz</b> ab.", wenn: w => w.gesehen && w.reihe().join() == "brunnen,kugel,weint,quak" },
        ],
        loesung: w => { w.setzeFilm({ bild: [["brunnen", 1.7, 7.4], ["kugel", 0.3, 3.6], ["weint", 1.4, 4.4], ["quak", 1.7, 5.7]] }); w.gesehen = true; },
      },
      { art: "dreh", titel: "Adebar muss raus", min: 5, programm: "schnitt", text: "<p>Am Anfang mancher Klipps hält Adebar die Klappe ins Bild. Im fertigen Film will ihn niemand sehen. Er weiß das.</p>",
        daten: { start: [["brunnen", 0, 8], ["weint", 0, 5], ["quak", 0, 6]], werkzeuge: ["kuerzen"] },
        ziele: [
          { t: "Kürze die Klipps, bis <b>keine Klappe</b> mehr zu sehen ist.", wenn: w => w.muell("Klappe") < 0.1, woran: w => `Noch ${w.muell("Klappe").toLocaleString("de-DE", { maximumFractionDigits: 1 })} Sekunden Klappe.`, tipp: "Tippe einen Klipp an. An seinen Enden erscheinen gelbe Ränder. Zieh den linken nach rechts." },
          { t: "Von der <b>Handlung</b> soll nichts fehlen.", wenn: w => w.muell("Klappe") < 0.1 && ["brunnen", "weint", "quak"].every(k => w.nutz(k) > 0.8), woran: () => "Ein Klipp ist zu kurz geworden. Zieh den Rand wieder ein Stück zurück, es ist nichts verloren." },
        ],
        loesung: w => w.setzeFilm({ bild: [["brunnen", 1.7, 7.9], ["weint", 1.4, 4.9], ["quak", 1.6, 5.9]] }),
      },
      { art: "dreh", titel: "Gerd läuft durchs Bild", min: 6, programm: "schnitt", text: "<p>Mitten im wichtigsten Gespräch sucht Gerd das Klo. Am Rand ziehen hilft da nicht, er ist ja in der Mitte.</p>",
        daten: { start: [["deal", 0, 10]], werkzeuge: ["kuerzen", "teilen", "loeschen"] },
        ziele: [
          { t: "<b>Teile</b> den Klipp vor Gerd und nach Gerd. Dann lösch das mittlere Stück.", wenn: w => w.muell("Gerd") < 0.1, woran: w => `Noch ${w.muell("Gerd").toLocaleString("de-DE", { maximumFractionDigits: 1 })} Sekunden Gerd.`, tipp: "Stell den weißen Strich genau dorthin, wo Gerd auftaucht. Dann „Teilen“. Dasselbe, wenn er weg ist." },
          { t: "Der Rest vom Gespräch bleibt drin.", wenn: w => w.muell("Gerd") < 0.1 && w.nutz("deal") > 0.8, woran: () => "Da fehlt zu viel. Mit „Rückgängig“ kommst du zurück." },
        ],
        loesung: w => w.setzeFilm({ bild: [["deal", 0.3, 3.9], ["deal", 6.5, 9.8]] }),
        ende: "Das war alles? Ja. Die meisten Schnitte bestehen aus Teilen, Löschen, Fertig.",
      },
      { art: "lies", titel: "Hart oder weich?", min: 3, figur: " ",
        text: [
          karten("figuren", [
            [F + "hartmut.svg", "Hartmut: harter Schnitt", "„Zack, nächstes Bild. Fällt keinem auf, und deshalb ist er fast immer richtig.“"],
            [F + "blenda.svg", "Blenda: Überblendung", "„Ein Bild fließt ins andere. Das sagt: Es ist Zeit vergangen. Oder: Jemand träumt.“"],
            [F + "rainer.svg", "Rainer: Schwarzblende", "„Ich mach das Licht aus und wieder an. Ein Kapitel ist zu Ende, ein neues fängt an.“"],
          ]),
          "Drehende Würfel, fliegende Seiten, platzende Sterne? Die App bietet Hunderte an. Nimm <b>keinen</b> davon.",
        ],
      },
      { art: "dreh", titel: "Vom Brunnen ins Schloss", min: 5, programm: "schnitt", text: "<p>Die ersten beiden Klipps spielen am Brunnen, die anderen Stunden später im Schloss.</p>",
        daten: { start: [["quak", 1.7, 5.7], ["flucht", 0.4, 5.2], ["tuer", 0.3, 5.8], ["teller", 0.3, 4.9]], werkzeuge: ["blende", "kuerzen"] },
        ziele: [
          { t: "Setz <b>einen</b> Übergang, und zwar dort, wo Zeit vergeht.", wenn: w => w.uebergang("flucht", "tuer") != "hart", tipp: "Tippe auf das kleine Quadrat zwischen zwei Klipps. Gesucht ist die Stelle, an der der Ort wechselt." },
          { t: "Alles andere bleibt <b>hart</b> geschnitten.", wenn: w => w.uebergang("flucht", "tuer") != "hart" && w.uebergang("quak", "flucht") == "hart" && w.uebergang("tuer", "teller") == "hart" },
        ],
        loesung: w => w.setzeFilm({ bild: [["quak", 1.7, 5.7], ["flucht", 0.4, 5.2], ["tuer", 0.3, 5.8, "schwarz"], ["teller", 0.3, 4.9]] }),
      },
      { art: "paare", titel: "Was der Schnitt alles kann", min: 4, paare: [["Ellipse", "Sie steigt in den Zug. Schnitt. Sie steigt in Hamburg aus."], ["Rückblende", "Opa lächelt. Schnitt. Opa ist sieben und hat Zahnlücken."], ["Parallelmontage", "Der Dieb knackt den Tresor. Schnitt. Die Besitzerin sucht den Hausschlüssel."], ["Schuss und Gegenschuss", "Er fragt etwas. Schnitt auf ihr Gesicht. Sie antwortet."], ["Zwischenschnitt", "Mitten im Gespräch sieht man kurz die Uhr an der Wand."]],
        hilfe: ["Ellipse heißt Auslassung: Was langweilig ist, lässt man weg.", "Bei der Parallelmontage passieren zwei Dinge gleichzeitig an verschiedenen Orten."] },
      { art: "dreh", titel: "Paulas Trailer", min: 11, programm: "schnitt", text: "<p>Das Festival will einen Trailer: höchstens <b>30 Sekunden</b>. Du hast alle Klipps und alle Werkzeuge.</p>",
        daten: { material: ALLES, start: [], werkzeuge: ["ordnen", "kuerzen", "teilen", "loeschen", "blende", "text", "musik"] },
        ziele: [
          { t: "Nimm mindestens <b>fünf</b> Klipps. Keine Klappe, kein Gerd.", wenn: w => new Set(w.reihe()).size >= 5 && w.muell() < 0.1, woran: w => (new Set(w.reihe()).size < 5 ? `Bisher ${new Set(w.reihe()).size} Klipps.` : "Irgendwo ist noch Adebar oder Gerd zu sehen."), tipp: "Tippe rechts auf einen Klipp, dann hängt er sich hinten an." },
          { t: "<b>10 bis 30 Sekunden</b> lang.", wenn: w => w.gesamt() >= 10 && w.gesamt() <= 30, woran: w => `Jetzt sind es ${Math.round(w.gesamt())} Sekunden.`, tipp: "Ein Trailer zeigt nicht alles. Zwei Sekunden je Klipp genügen oft." },
          { t: "Gib ihm einen <b>Titel</b> und <b>Musik</b>.", wenn: w => w.film.text.length > 0 && !!w.film.musik, tipp: "„+ Text“ und die Auswahl mit der Musik stehen über der Zeitleiste." },
          { t: "Sieh ihn dir <b>ganz</b> an.", wenn: w => w.gesehen && w.gesamt() >= 10 },
        ],
        loesung: w => { w.setzeFilm({ bild: [["brunnen", 2, 6], ["weint", 1.5, 4], ["quak", 2, 5], ["deal", 0.5, 3.5], ["tuer", 1, 4, "schwarz"], ["wurf", 2, 5]], text: [{ t: "Der Froschkönig", ab: 0.3, bis: 3.3, art: "titel" }], musik: { name: "swing", db: -14, ducken: false } }); w.gesehen = true; },
        stopp: "Zeigt euch die Trailer. Wie verschieden sind sie geworden?",
      },
      { art: "check", titel: "Das kann ich jetzt schon", min: 3, liste: ["Ich kann Klipps ordnen, kürzen und teilen.", "Ich weiß, wann ein harter Schnitt passt und wann eine Blende.", "Ich kann Musik und einen Titel einbauen.", "Ich erkenne, wenn in einem Film Zeit übersprungen wird."] },
      { art: "dreh", titel: "Der Froschkönig als Gruselfilm", min: 15, zusatz: "Für Schnelle", programm: "schnitt", text: "<p>Dieselben Klipps, aber jetzt soll man Angst bekommen. Die Farben kannst du bei jedem Klipp verändern.</p>",
        daten: { material: [...ALLES, "doch"], start: [], werkzeuge: ["ordnen", "kuerzen", "teilen", "loeschen", "blende", "text", "musik", "ton", "filter", "export"] },
        ziele: [
          { t: "Musik: „Nebel im Schilf“.", wenn: w => w.film.musik?.name == "nebel" },
          { t: "Mindestens <b>drei</b> Klipps mit verändertem Bild.", wenn: w => w.film.bild.filter(e => e.filter).length >= 3, tipp: "Tippe einen Klipp an und such nach „Filter“." },
          { t: "Zeig ihn jemandem. Gruselig oder eher lustig?", frage: ["*gezeigt", "noch nicht"] },
        ],
      },
    ],
  },

  // ---------- 6: CapCut: Probedreh ----------
  {
    titel: "Schneiden mit CapCut", bild: "bilder/informatik/i283-6.svg", figur: F + "axel-frosch.svg", info: "Videoschnitt auf Handy oder iPad, erster Export",
    material: "Computer, dazu ein Handy oder iPad je Team",
    start: "Der Schneideraum steht unter Wasser. Das tut er immer, aber heute will auch der Computer nicht mehr. Paula zuckt mit dem Schwanz: „Dann schneiden wir eben auf dem Handy.“",
    schritte: [
      { art: "lies", titel: "Dein Werkzeug", min: 3, figur: " ",
        text: [
          karten("weiss", [
            ["", "CapCut", "Handy oder iPad, kostenlos. Unter 18 nur, wenn deine <b>Eltern einverstanden</b> sind. Ein Konto brauchst du auf dem Handy meistens nicht."],
            ["", "iMovie", "Auf iPhone und iPad oft schon dabei. Weniger Spielereien, dafür ohne Werbung für ein Abo."],
            ["", "Schneidetisch", "Hier auf der Webseite, für alle. Läuft im Browser, und deine Videos bleiben auf dem Gerät: <a href=\"filmstudio.html#schnitt\" target=\"_blank\">öffnen</a>"],
          ]),
          "Ein Gerät je Team genügt. Wechselt euch nach jedem Auftrag ab.",
          "<b>Das Handy ist heute Werkzeug.</b> Schaltet „Nicht stören“ ein. Nachrichten haben Pause.",
        ],
      },
      { art: "auftrag", titel: "Hol dir das Material", min: 6, wort: "Mit dem Handy", zeichen: "dreh", bild: B + "qr-drehmaterial.svg", alt: "QR-Code zur Seite herrberglehner.de/drehmaterial.html", liste: [
        "Scanne den Code oder tippe ein: <b>herrberglehner.de/<wbr>drehmaterial.html</b>",
        "Tippe auf <b>Paket laden</b>. Es sind sechs kurze Videos, zusammen etwa 5 MB.",
        "iPhone und iPad: Danach auf <b>In Fotos sichern</b> und dann <b>Videos sichern</b> tippen. Android: Sie liegen bei den Downloads.",
        "Schau in deiner Fotosammlung nach: Sind alle sechs da?",
      ], hilfe: ["Der schwarze Streifen oben im Bild ist Absicht. Er sieht aus wie die Löcher in einem alten Filmstreifen, und daran erkennt der Film-Check später deinen Schnitt.", "Lädt nichts? Dann hilft ein anderes Gerät im Team, oder ihr nehmt den Schneidetisch auf der Webseite. Dort liegen alle Klipps schon im Regal."] },
      { art: "ordnen", titel: "Die App hat ein paar Fragen", min: 3, info: "Beim ersten Start will eine Schnitt-App einiges wissen und dürfen. Was braucht sie wirklich?", gruppen: ["erlauben", "ablehnen"], dinge: [["Zugriff auf die Videos, die du auswählst", 0], ["Mikrofon, wenn du einen Kommentar einsprichst", 0], ["deine Kontakte", 1], ["deinen genauen Standort", 1], ["dich in anderen Apps verfolgen", 1], ["sieben Tage Pro gratis, danach kostenpflichtig", 1]],
        hilfe: ["Ein Probeabo verlängert sich meistens von selbst und kostet dann Geld. Such nach dem kleinen Kreuz oder nach „Überspringen“."] },
      { art: "spiel", name: "zeigdrauf", wort: "Erst schauen, dann tippen", titel: "Wo ist was?", min: 5, info: "Die meisten Schnitt-Apps sind so aufgebaut wie diese Zeichnung. Deine kann ein wenig anders aussehen.", daten: {
        tipp: "Oben steht, was mit dem fertigen Film passiert. In der Mitte siehst du ihn, unten sind die Werkzeuge.",
        html: `<div class="pq-handy"><img src="${B}schnittapp.svg" alt="Zeichnung einer Schnitt-App: oben Auflösung und Export, darunter Vorschau und Zeitleiste, unten Werkzeuge"><span data-p="hd" style="left:67.9%;top:7.9%;width:20%;height:6%"></span><span data-p="export" style="left:86.3%;top:7.9%;width:13%;height:6%"></span><span data-p="spiel" style="left:50.5%;top:47.3%;width:12%;height:5.500%"></span><span data-p="zurueck" style="left:77.600%;top:47.600%;width:9%;height:5.500%"></span><span data-p="strich" style="left:35.700%;top:54.200%;width:8%;height:4.500%"></span><span data-p="blende" style="left:31%;top:60%;width:8%;height:6%"></span><span data-p="blende" style="left:48.600%;top:60%;width:8%;height:6%"></span><span data-p="plus" style="left:84.500%;top:60%;width:14%;height:8%"></span><span data-p="schere" style="left:13.800%;top:87%;width:17%;height:9%"></span><span data-p="audio" style="left:31.900%;top:87%;width:16%;height:9%"></span><span data-p="text" style="left:50%;top:87%;width:16%;height:9%"></span><span data-p="overlay" style="left:68.100%;top:87%;width:16%;height:9%"></span><span data-p="format" style="left:86.200%;top:87%;width:16%;height:9%"></span></div>`,
        namen: { hd: "die Auflösung für den Export", export: "der Export, hier kommt der fertige Film heraus", spiel: "Abspielen", zurueck: "Rückgängig", strich: "der Abspielkopf, er zeigt, wo du gerade bist", blende: "der Übergang zwischen zwei Klipps", plus: "das Plus, es holt neue Klipps", schere: "Bearbeiten, dort stecken Teilen und Löschen", audio: "Audio für Musik, Geräusche und Kommentar", text: "Text für Titel und Abspann", overlay: "Overlay für ein Bild über dem Bild", format: "Format für das Seitenverhältnis" },
        fragen: [
          ["Du willst einen <b>weiteren Klipp</b> dazuholen.", "plus", "Das Plus am Ende der Zeitleiste holt neue Videos."],
          ["Du willst einen Klipp <b>teilen</b>.", "schere", "Tippe zuerst den Klipp an, dann erscheinen unten „Teilen“ und „Löschen“."],
          ["Zwischen zwei Klipps soll ein <b>Übergang</b>.", "blende", "Das kleine weiße Quadrat zwischen den Klipps."],
          ["Hoppla. Mach das <b>rückgängig</b>!", "zurueck", "Der wichtigste Knopf von allen."],
          ["Der Film soll quer sein, also <b>16:9</b>.", "format", "Am besten gleich am Anfang einstellen."],
          ["Fertig! Der Film soll als <b>Datei</b> heraus.", "export", "Der Pfeil nach oben. Daneben steht die Auflösung."],
        ],
      } },
      { art: "auftrag", titel: "Der Rohschnitt", min: 9, wort: "In der Schnitt-App", zeichen: "dreh", info: "Erst alles in die richtige Reihenfolge, dann kürzen. Schön wird es später.",
        text: [`<div class="pq-streifen nr">${[["brunnen", "01"], ["kugel", "02"], ["quak", "04"], ["deal", "05"], ["flucht", "06"], ["tuer", "07"]].map(([k, n]) => `<span><img src="${B}film-${k}.jpg" alt=""><b>${n}</b></span>`).join("")}</div>`],
        liste: [
        "<b>Neues Projekt.</b> Tippe die sechs Klipps in dieser Reihenfolge an, dann auf <b>Hinzufügen</b>.",
        "<b>Format 16:9</b> einstellen.",
        "<b>Adebar muss raus:</b> Klipp 01 und 04 antippen und den linken Rand nach rechts ziehen, bis die Klappe weg ist.",
        "<b>Gerd muss raus:</b> In Klipp 05 vor und nach Gerd <b>teilen</b>, das mittlere Stück <b>löschen</b>.",
      ], hilfe: ["Zieh die Zeitleiste mit zwei Fingern auseinander, dann triffst du die Stelle genauer.", "Falscher Klipp an falscher Stelle? Lang drauf drücken, dann lässt er sich verschieben.", "In iMovie heißen die Knöpfe ähnlich. Auch dort tippst du zuerst den Klipp an, dann erscheinen die Werkzeuge."] },
      { art: "auftrag", titel: "Der Feinschliff", min: 6, wort: "In der Schnitt-App", zeichen: "dreh", liste: [
        "<b>Übergang:</b> Zwischen „Nix wie weg“ und „Klopf klopf“ vergeht Zeit. Setz dort eine ruhige Überblendung oder eine Schwarzblende. Sonst nirgends.",
        "<b>Titel:</b> Schreib „Der Froschkönig“ auf die ersten drei Sekunden.",
        "<b>Ton:</b> Ist ein Klipp viel lauter als die anderen? Antippen, „Lautstärke“, angleichen.",
        "<b>Aufräumen:</b> Viele Apps hängen hinten einen Abspann mit ihrem Logo an. Antippen, löschen.",
      ], hilfe: ["Musik brauchst du noch nicht. Falls du eine willst: Auf der Seite mit dem Drehmaterial gibt es sechs Stücke, die ihr verwenden dürft."] },
      { art: "lies", titel: "Exportieren ohne Falle", min: 3,
        text: [
          "Stell oben <b>1080p</b> und <b>30 Bilder</b> in der Sekunde ein. Dann auf den Pfeil.",
          "<b>Will die App plötzlich Geld?</b> Dann steckt in deinem Film etwas, das mit „Pro“ oder einer Krone markiert ist: eine Schrift, ein Effekt, ein Übergang. Tausch es gegen etwas Kostenloses aus. Bezahlen muss hier niemand etwas.",
          "<b>„Jetzt auf TikTok teilen!“</b> Nein. Der Film bleibt auf dem Gerät. Tippe auf „Fertig“, er liegt schon in deiner Fotosammlung.",
        ],
      },
      { art: "aufgaben", titel: "Hilfe, die App spinnt!", min: 3, aufgaben: [
        ["Beim Exportieren steht da plötzlich: „Jetzt Pro holen“. Was ist los?", ["Die App ist kaputt", "Der Film ist zu lang", "*Im Film steckt etwas, das nur mit Abo geht"], "Such nach einem Effekt, einer Schrift oder einem Übergang mit Krone und tausch ihn aus."],
        ["Ein Klipp liegt an der falschen Stelle. Was tust du?", ["Projekt löschen und neu anfangen", "*lange darauf drücken und verschieben", "den Film so lassen"], "Lange drücken, schieben, loslassen. In fast jeder Schnitt-App geht das so."],
        ["Mitten im Schneiden ist auf einmal ein ganzer Klipp weg.", ["*Rückgängig", "Handy neu starten", "den Klipp noch einmal drehen"], "Der gebogene Pfeil nach links. Er hilft auch, wenn du zehn Schritte zurückwillst."],
        ["Der Export bricht jedes Mal ab. Woran liegt es am ehesten?", ["am Wetter", "*Auf dem Gerät ist kein Platz mehr frei", "Der Film hat zu viele Schnitte"], "Alte Videos löschen oder woanders speichern, dann noch einmal exportieren."],
      ] },
      { art: "dreh", titel: "Was sagt Anke Unke?", min: 6, programm: "check", text: "<p>Anke ist Filmkritikerin. Meistens sagt sie: „Das wird nichts.“ Öffne deinen Film hier, und sie schaut ihn sich an.</p><p>Er wird nicht hochgeladen. Alles passiert auf deinem Gerät.</p>",
        daten: { modus: "uebung", reihe: ["brunnen", "kugel", "quak", "deal", "flucht", "tuer"], blende: ["flucht", "tuer"] },
        ziele: [
          { t: "Lass deinen Film prüfen.", wenn: w => !!w.punkte.length, tipp: "Öffne diese Seite auf dem Gerät, auf dem der Film liegt. Dann „Film öffnen“ und in der Fotosammlung auswählen." },
          { t: "Die <b>Reihenfolge</b> stimmt, <b>Klappe</b> und <b>Gerd</b> sind weg.", wenn: w => ["reihe", "klappe", "gerd"].every(k => w.ok(k)), tipp: "Bessere in der Schnitt-App nach und exportiere noch einmal. Dein Projekt ist dort gespeichert." },
          { t: "Hol <b>alle</b> Haken.", wenn: w => w.alles() },
        ],
        loesung: w => w.schaff(),
        ende: "Anke sagt: „Na ja. Ich habe Schlimmeres gesehen.“ Das ist ihr größtes Lob.",
      },
      { art: "check", titel: "Aufräumen", min: 1, liste: ["Der fertige Film heißt so, dass ich ihn wiederfinde.", "Ich habe nichts veröffentlicht.", "Das Handy ist wieder in der Tasche."] },
      { art: "auftrag", titel: "Anke redet drein", min: 15, zusatz: "Für Schnelle", wort: "In der Schnitt-App", zeichen: "dreh", info: "<b>Overlay</b> heißt: ein Bild über dem Bild. So sieht man in vielen Videos unten in der Ecke, wie jemand alles kommentiert.", liste: [
        "Filme deine <b>Hand</b> als sprechende Unke: Daumen und Finger sind das Maul. Sprich dazu zwei Sätze Filmkritik.",
        "Tippe auf <b>Overlay</b> und hol das Video dazu.",
        "Zieh es klein und schieb es in eine Ecke. Es darf nichts Wichtiges verdecken.",
        "Mach den Film leiser, solange die Unke spricht.",
      ] },
    ],
  },

  // ---------- 7: Platz da! ----------
  {
    titel: "Platz da!", bild: "bilder/informatik/i283-7.svg", figur: F + "terry.svg", info: "Auflösung, Kompression, Formate, Export",
    material: OHR,
    start: "Terry Min hat vier Uhren, einen Zeitplan und einen USB-Stick. Auf dem Stick sind noch 500 Megabyte frei. Paulas Film hat im Rohzustand neun Gigabyte. Je Minute. Terry zählt still bis zehn.",
    schritte: [
      { art: "aufgaben", titel: "Ein Film ohne Verpackung", min: 7, info: "Ein Bild in Full HD ist <b>1920 Pixel breit</b> und <b>1080 Pixel hoch</b>.<br><br>Für jeden Pixel braucht man <b>3 Byte</b>: Rot, Grün und Blau.<br><br>Nimm den Taschenrechner.",
        aufgaben: [
          ["Wie viele Pixel hat ein Bild?", "2073600~2 073 600", "1920 · 1080 = 2 073 600. Das sind gut zwei Millionen, also zwei Megapixel."],
          ["Wie viele Megabyte braucht ein Bild? Runde auf eine Stelle nach dem Komma.", "§≈6,2|MB", "2 073 600 · 3 Byte = 6 220 800 Byte ≈ 6,2 MB"],
          ["Ein Film zeigt 25 Bilder in der Sekunde. Wie viele Megabyte sind das je Sekunde?", "§≈155,5|MB", "6,22 MB · 25 ≈ 155,5 MB. Mit der gerundeten Zahl 6,2 kommst du auf 155."],
          ["Und eine Minute? Gib das Ergebnis in Gigabyte an.", "§≈9,33|GB", "155,5 MB · 60 ≈ 9330 MB ≈ 9,3 GB. So viel wie ein paar Tausend Fotos."],
        ],
        hilfe: ["1 Kilobyte sind 1000 Byte, 1 Megabyte sind 1 000 000 Byte, 1 Gigabyte sind 1000 Megabyte."],
      },
      { art: "dreh", titel: "Ton pressen", min: 6, programm: "presse", text: "<p>Ton wird gemessen: wie oft in der Sekunde und wie genau. Weniger Messungen, kleinere Datei. Aber wie klingt das?</p>",
        daten: { modus: "ton" },
        ziele: [
          { t: "Hör dir Paula in <b>CD-Qualität</b> an: 44 100 Messungen, 16 Bit.", wenn: w => w.gehoert.includes("44100/16") },
          { t: "Was hörst du, wenn die <b>Messungen</b> weniger werden?", frage: ["*Es wird dumpf, S und Z verschwinden", "Es wird lauter", "Es wird schneller"], tipp: "Bleib bei 16 Bit und stell die Messungen ganz nach links.", falsch: "Probier es aus: wenige Messungen, 16 Bit, Anhören." },
          { t: "Und wenn die <b>Genauigkeit</b> auf 4 Bit sinkt?", frage: ["Es wird höher", "*Es rauscht und kratzt", "Man hört keinen Unterschied"], falsch: "Stell die Messungen zurück auf 44 100 und nimm 4 Bit." },
        ],
        loesung: w => { w.stell({ rate: 44100, bit: 16 }); w.gehoert.push("44100/16"); w.stell({}); },
      },
      { art: "dreh", titel: "Bild pressen", min: 6, programm: "presse", text: "<p>JPEG wirft weg, was das Auge kaum vermisst. Rechts siehst du mit der Lupe, was dabei passiert.</p>",
        daten: { modus: "bild", klipp: "weint", t: 2.6 },
        ziele: [
          { t: "Full HD (<b>1920 × 1080</b>) in weniger als <b>100 kB</b>.", wenn: w => w.breite == 1920 && w.groesse > 0 && w.groesse < 100000, woran: w => `Jetzt: ${FILM.megabyte(w.groesse)}.`, tipp: "Erst die Auflösung wählen, dann die Qualität verringern, bis es passt." },
          { t: "Stell die Qualität auf <b>unter 5</b>. Was siehst du in der Lupe?", frage: ["ein feines Rauschen", "*lauter kleine Quadrate", "alles wird grau"], falsch: "Zieh den Regler ganz nach links und schau auf eine Kante." },
          { t: "Ungepresst hätte dieses Bild 6,2 MB. Was ist mit dem Rest passiert?", frage: ["Er ist versteckt und kommt beim Öffnen zurück", "*Er ist für immer weg"], falsch: "Mach das Bild klein und schlecht. Kann jemand daraus das scharfe Bild zurückholen?" },
        ],
        loesung: w => w.stell({ breite: 1920, guete: 30 }),
      },
      { art: "lies", titel: "Zwei Arten zu packen", min: 3, figur: " ",
        text: [
          karten("", [
            ["", "Verlustfrei", "Wie Luft aus der Luftmatratze lassen. Hinterher ist alles wieder da, Byte für Byte. Dafür wird die Datei nur etwas kleiner. Beispiele: <b>ZIP, PNG, FLAC</b>."],
            ["", "Verlustbehaftet", "Wie Orangen auspressen. Der Saft ist das Wichtigste, aber eine Orange wird daraus nie wieder. Dafür ist die Datei winzig. Beispiele: <b>JPEG, MP3, H.264</b>."],
          ]),
          "<b>Merke:</b> Arbeite immer mit dem Original und presse erst ganz zum Schluss. Jedes neue Pressen macht es schlechter.",
        ],
      },
      { art: "dreh", titel: "Der Trick beim Film", min: 7, programm: "presse", text: "<p>Ein Film besteht aus vielen Bildern, und die meisten sehen fast gleich aus. Also speichert man ab und zu ein <b>ganzes Bild</b> und dazwischen nur, was sich <b>ändert</b>.</p>",
        daten: { modus: "film", szenen: ["weint", "flucht"] },
        ziele: [
          { t: "Press die Szene <b>Tränen</b> auf weniger als <b>160 kB</b>.", wenn: w => w.messung.weint && Math.min(...Object.values(w.messung.weint)) < 160000, woran: w => `Jetzt: ${FILM.megabyte(w.summe)}.`, tipp: "Wähl unten, wie oft ein ganzes Bild kommen soll. Seltener heißt kleiner." },
          { t: "Mach dasselbe mit <b>Nix wie weg</b>.", wenn: w => w.messung.flucht && Object.keys(w.messung.flucht).some(a => a >= 12) },
          { t: "Warum bleibt diese Szene so groß?", frage: ["Weil mehr Farben darin sind", "*Weil sich fast das ganze Bild bewegt", "Weil sie länger ist"], falsch: "Schau rechts: Dort steht, was wirklich in der Datei ist." },
        ],
        loesung: async w => { await w.stell({ szene: "weint", abstand: 12 }); await w.stell({ szene: "flucht", abstand: 12 }); },
        ende: "Ruhige Bilder sparen also Platz. Noch ein Grund, das Handy abzustützen.",
      },
      { art: "aufgaben", titel: "Wie groß wird mein Film?", min: 5, info: "Die <b>Bitrate</b> sagt, wie viele Bit je Sekunde Film in der Datei landen.<br><br><b>Größe in Megabyte = Megabit je Sekunde · Sekunden : 8</b><br><br>Üblich bei Full HD: etwa 8 Megabit je Sekunde.",
        aufgaben: [
          ["Dein Film ist 2 Minuten lang, die Bitrate beträgt 8 Megabit je Sekunde. Wie groß wird die Datei?", "§120|MB", "8 · 120 : 8 = 120 MB. Ungepresst wären es fast 19 GB."],
          ["Die Abgabe nimmt nur 100 MB an. Was hilft am wenigsten?", ["eine niedrigere Bitrate", "720p statt 1080p", "*ein kürzerer Dateiname"], "Mit 720p reichen etwa 2,5 Megabit je Sekunde. Dann sind es nur noch rund 40 MB."],
          ["Ein Film hat 45 MB und dauert 90 Sekunden. Wie hoch ist die Bitrate?", "§4|Mbit/s", "45 · 8 : 90 = 4 Megabit je Sekunde"],
        ] },
      { art: "lies", titel: "Die Brotzeitdose", min: 3, bild: B + "brotzeitdose.svg", alt: "Eine offene Brotzeitdose mit dem Schild .MP4. Darin liegen ein Filmstreifen, gepackt mit H.264, eine Tonspur, gepackt mit AAC, und ein Zettel mit Länge und Datum.",
        text: [
          "<b>MP4</b> ist nur die Dose, der <b>Container</b>. Was darin liegt, sieht man von außen nicht.",
          "Bild und Ton hat ein <b>Codec</b> gepackt, zum Beispiel H.264 für das Bild und AAC für den Ton.",
          "Deshalb kann es passieren: Die Datei heißt .mp4, und trotzdem bleibt der Bildschirm schwarz. Dann fehlt dem Gerät der passende Codec zum Auspacken.",
        ] },
      { art: "ordnen", titel: "Bild oder nur Ton?", min: 2, gruppen: ["Video", "nur Ton"], dinge: [["MP4", 0], ["MP3", 1], ["MOV", 0], ["WAV", 1], ["AVI", 0], ["M4A", 1]], hilfe: ["MP4 und MP3 klingen verwandt. Das täuscht.", "MOV kommt von Movie. WAV kommt von Wave, der Welle."] },
      { art: "dreh", titel: "Am Exportschalter", min: 6, programm: "presse", text: "<p>Fünf Leute brauchen etwas von dir. Alle etwas anderes, und alle sofort.</p>",
        daten: { modus: "export" },
        ziele: [{ t: "Gib allen <b>fünf</b> die passende Datei.", wenn: w => w.richtig >= 5, woran: w => `Bisher ${w.richtig}.`, tipp: "Zwei Fragen helfen: Braucht die Person ein Bild oder nur Ton? Und wie groß darf die Datei sein?" }],
        loesung: w => w.loese(),
      },
      { art: "auftrag", titel: "Datei-Detektiv", min: 10, zusatz: "Für Schnelle", liste: [
        "Such auf deinem Gerät drei Videos: ein selbst gefilmtes, eines aus einem Chat und eines aus dem Drehmaterial.",
        "Öffne die Eigenschaften. Android: Video öffnen, nach oben wischen. iPhone: auf das kleine i tippen. Windows: Rechtsklick, Eigenschaften, Details.",
        "Schreib auf: Auflösung, Länge, Dateigröße. Rechne die Bitrate aus.",
        "Das Video aus dem Chat ist fast immer viel schlechter. Woran liegt das? Und was heißt das für euer Projekt, wenn ihr euch Videos schickt?",
      ], hilfe: ["Messenger pressen jedes Video noch einmal. Schickt euch Originale lieber über die ByCS-Drive, per AirDrop, Quick Share oder Kabel."] },
    ],
  },

  // ---------- 8: Rob Kopie ----------
  {
    titel: "Rob Kopie", bild: "bilder/informatik/i283-8.svg", figur: F + "rob.svg", info: "Urheberrecht, eigenes Bild, Lizenzen, KI",
    material: PC,
    start: "Rob Kopie ist Hecht und hilft gern. Heute kippt er einen ganzen Fang auf den Tisch: einen Hit aus den Charts, ein Logo, ein Foto von Rike im Bademantel. „Alles umsonst!“, strahlt er. Paula wird grün. Grüner.",
    schritte: [
      { art: "lies", titel: "Wem gehört das?", min: 4,
        text: [
          "Wer ein Lied schreibt, ein Foto macht oder einen Film dreht, ist <b>Urheberin</b> oder <b>Urheber</b>. Das passiert automatisch. Man muss nichts anmelden und kein © dazuschreiben.",
          "Nur diese Person entscheidet, wer das Werk <b>kopieren, verändern und veröffentlichen</b> darf. Der Schutz endet erst <b>70 Jahre nach ihrem Tod</b>. Danach ist das Werk <b>gemeinfrei</b>.",
          "Die Brüder Grimm sind seit über 160 Jahren tot. Den Froschkönig darf Paula also verfilmen. Und weißt du was? Dein eigener Film gehört dann <b>dir</b>.",
        ],
        hilfe: ["Im Netz gefunden heißt nicht kostenlos. Ein Fahrrad auf der Straße gehört ja auch jemandem.", "Haben mehrere zusammen einen Film gemacht, gehört er allen gemeinsam."],
      },
      { art: "spiel", name: "paula-netz", wort: "Robs Beute", titel: "Was darf in den Film?", min: 9, daten: {
        frage: "Entscheide bei jedem Fang, was damit passiert.",
        kisten: [["Darf rein", "#3aa01e"], ["Nur mit Namen", "#ffd21f"], ["Finger weg", "#e8604f"]],
        tipps: ["Frag immer zuerst: Hat das jemand anderer gemacht? Dann brauchst du eine Erlaubnis oder eine Lizenz.", "Bei Musik gibt es zwei Rechte: an den Noten und an der Aufnahme."],
        ende: "Rob wirft den Rest zurück ins Netz.",
        dinge: [
          ["hit", "Ein Hit aus den Charts als Filmmusik", 2, "An Text, Noten und Aufnahme haben Leute Rechte. Auch fünfzehn Sekunden gehören ihnen."],
          ["mozart", "Ein Stück von Mozart, selbst auf der Flöte gespielt", 0, "Mozart starb 1791, seine Noten sind frei. Und gespielt habt ihr selbst.", "Der Mozart, der hat doch nichts dagegen!"],
          ["aufnahme", "Dasselbe Stück von einer CD aus dem Jahr 2019", 2, "Mozart ist frei, diese Aufnahme nicht. Das Orchester hat eigene Rechte.", "Ist doch auch Mozart!"],
          ["ccby", "Ein Foto vom See mit dem Zeichen CC BY", 1, "BY heißt: Nenne den Namen. Lizenz und Link gehören auch dazu."],
          ["cc0", "Regengeräusch aus einer Sammlung mit CC0", 0, "CC0 heißt: Alle dürfen alles damit machen, auch ohne Namen."],
          ["logo", "Das Logo einer Limonade, groß im Hintergrund", 2, "Logos sind meist als Marke geschützt. Dreht die Flasche um oder erfindet selbst eine Limo.", "Das hängt doch überall!"],
          ["serie", "Zehn Sekunden aus einer Serie", 2, "Auch ein kurzer Ausschnitt gehört der Produktionsfirma. Spielt die Szene lieber nach, das ist sowieso lustiger.", "Merkt doch keiner!"],
          ["selbst", "Platschen, mit dem eigenen Handy aufgenommen", 0, "Selbst gemacht ist immer die einfachste Lösung.", "Das ist nicht aus dem Netz. Leider."],
          ["foto", "Ein Foto von Rike im Bademantel. Sie weiß nichts davon", 2, "Wer auf dem Bild ist, entscheidet mit. Und heimlich geht gar nichts.", "Ist ihr bestimmt egal!"],
          ["meme", "Ein Meme, das gerade alle teilen", 2, "Irgendwer hat das Bild gemacht, irgendwer ist darauf zu sehen. Dass alle es teilen, macht es nicht erlaubt.", "Aber das teilen doch alle!"],
          ["seerose", "Das Stück „Seerose“ aus dem Drehmaterial", 0, "Blenda hat es für dieses Modul gemacht und für alle Schulfilme freigegeben."],
        ],
      } },
      { art: "lies", titel: "Fünf Zeichen", min: 4, figur: " ",
        text: [
          "Viele Leute wollen, dass andere ihre Werke benutzen. Mit einer <b>Creative-Commons-Lizenz</b> sagen sie, was dabei gilt:",
          `<div class="pq-cc"><div><b>BY</b><span>Nenne meinen Namen.</span></div><div><b>SA</b><span>Gib dein neues Werk unter derselben Lizenz weiter.</span></div><div><b>NC</b><span>Verdiene damit kein Geld.</span></div><div><b>ND</b><span>Verändere nichts.</span></div><div><b>CC0</b><span>Mach damit, was du willst.</span></div></div>`,
          "Die Zeichen werden kombiniert: <b>CC BY-SA</b> heißt also, Name nennen <b>und</b> unter derselben Lizenz weitergeben.",
        ],
        hilfe: ["BY ist englisch für „von“. SA: Share Alike, genauso teilen. NC: Non-Commercial, nicht geschäftlich. ND: No Derivatives, keine Bearbeitungen."],
      },
      { art: "aufgaben", titel: "Passt die Lizenz?", min: 6, aufgaben: [
        ["Ein Foto hat die Lizenz CC BY-NC. Ihr wollt euren Film beim Sommerfest zeigen, der Eintritt ist frei.", ["*geht, wenn ihr den Namen nennt", "geht nicht"], "Ihr verdient kein Geld damit, also ist NC kein Problem."],
        ["Ein Musikstück hat die Lizenz CC BY-ND. Darf es unter euren Film?", ["ja, ihr verändert ja keinen Ton", "*nein, Musik unter einen Film zu legen gilt als Bearbeitung"], "So steht es ausdrücklich in den Lizenzen. Bei Musik also aufpassen: ND geht nicht."],
        ["Ihr baut ein Bild mit CC BY-SA in euer Filmplakat ein. Was gilt für das Plakat?", ["Es gehört jetzt euch allein", "*Andere dürfen es unter denselben Bedingungen weiterverwenden"], "Share Alike heißt: genauso weitergeben, wie man es bekommen hat."],
        ["Bei einem Bild steht gar nichts zur Lizenz. Darf es in den Film?", ["ja, sonst stünde es ja da", "*nein, ohne Erlaubnis ist alles geschützt"], "Kein Hinweis heißt nicht „frei“, sondern „fragen“."],
      ] },
      { art: "paare", titel: "So gehört es in den Abspann", min: 4, info: "Fünf Angaben, ein Merkwort: <b>TULLU</b>", paare: [["Titel", "Nebel am See"], ["Urheberin", "Carla Wolf"], ["Lizenz", "CC BY 4.0"], ["Link zur Lizenz", "creativecommons.org/licenses/by/4.0"], ["Ursprungsort", "die Adresse der Seite mit dem Foto"]] },
      { art: "aufgaben", titel: "Darf ich dich filmen?", min: 8, info: "Jeder Mensch hat das <b>Recht am eigenen Bild</b>. Ist jemand zu erkennen, braucht ihr vorher sein Ja. Bei Jugendlichen unter 18 entscheiden die Eltern mit.",
        aufgaben: [
          ["Du filmst Mia beim Skaten, man erkennt sie sofort. Das Video soll in deinen Status.", ["geht, du hast es ja gefilmt", "*nur, wenn Mia vorher Ja sagt", "geht, solange du nichts Böses dazuschreibst"], "Gefilmt werden ist das eine, gezeigt werden das andere. Frag nach beidem."],
          ["Ben hat zugesagt. Am Tag vor der Abgabe will er doch nicht mehr zu sehen sein.", ["Pech, zugesagt ist zugesagt", "ein Balken über den Augen genügt", "*Die Szene kommt heraus oder wird neu gedreht"], "Ein Ja darf man zurücknehmen. Deshalb fragt ihr früh und dreht lieber eine Einstellung mehr."],
          ["Ihr dreht im Park. Weit hinten radelt jemand vorbei, klein und verschwommen.", ["*erlaubt, niemand ist zu erkennen", "verboten, jede Person zählt"], "Es kommt darauf an, ob man jemanden erkennt. Auch eine auffällige Jacke kann dafür genügen."],
          ["Jemand nimmt heimlich auf, wie eine Lehrkraft schimpft. Nur für den Klassenchat.", ["erlaubt, es ist ja privat", "*schon das Aufnehmen ist verboten", "erlaubt, wenn es wirklich so war"], "Heimlich aufzunehmen, was jemand nicht öffentlich sagt, ist strafbar. Das Weiterschicken auch."],
          ["Die Umkleide der Turnhalle ist leer. Ein toller Drehort?", ["ja, es ist ja niemand da", "*nein, auf keinen Fall"], "Umkleiden und Toiletten sind tabu, immer. Es kann jederzeit jemand hereinkommen."],
        ] },
      { art: "lies", titel: "Täuschend echt", min: 4, figur: F + "anke.svg",
        text: [
          "Eine KI kann Gesichter, Stimmen und ganze Videos erfinden, die echt wirken. Das heißt <b>Deepfake</b>.",
          "Ein EU-Gesetz verlangt seit August 2026: Wer beruflich mit Deepfakes arbeitet, muss <b>dazuschreiben</b>, dass sie künstlich erzeugt sind. Anke Unke findet: „Endlich.“",
          "<b>Für euren Film gilt dasselbe:</b> Bilder, Musik oder Stimmen aus einer KI kommen mit Hinweis in den Abspann. Und echten Menschen legt ihr keine Worte in den Mund, auch nicht zum Spaß.",
        ] },
      { art: "lies", titel: "Vier Regeln für unseren Dreh", min: 6, figur: " ",
        text: [
          karten("weiss", [
            ["", "1. Nur im Auftrag", "Das Handy kommt heraus, wenn eure Lehrkraft es für diesen Film erlaubt. Und danach wieder weg."],
            ["", "2. Nur mit Ja", "Zu sehen oder zu hören ist nur, wer zugestimmt hat. Wer nicht will, macht Ton, Kamera oder Requisite und hat keinen Nachteil."],
            ["", "3. Nur hier", "Der Film läuft in der Klasse. Ins Netz, in Chats und in die Cloud der Schnitt-App kommt er nicht."],
            ["", "4. Danach weg", "Nach der Bewertung löscht ihr alle Aufnahmen, auf denen andere zu sehen oder zu hören sind."],
          ]),
          "Zu Regel 3: In den Bedingungen vieler Apps steht, dass die Firma hochgeladene Inhalte weitgehend benutzen darf. Was auf dem Gerät bleibt, betrifft das nicht.",
        ],
        stopp: "Seid ihr mit den vier Regeln einverstanden? Wo habt ihr noch Fragen?",
      },
      { art: "auftrag", titel: "Erlaubnis einholen", min: 10, zusatz: "Hausaufgabe", zeichen: "team", wort: "Zu Hause", dateien: [["Einwilligung zum Filmen (Vorlage, Word)", "arbeitsblaetter/IT-2-8-3-einwilligung.docx"]], liste: [
        "Überleg, ob du im Film zu sehen oder zu hören sein willst. Beides ist in Ordnung: Ja und Nein.",
        "Bei Ja: Lass den Zettel von deinen Eltern unterschreiben und unterschreib selbst.",
        "Willst du jemanden außerhalb der Klasse filmen, zum Beispiel für ein Interview? Dann braucht auch diese Person einen Zettel.",
        "Bring ihn <b>vor Stunde 11</b> mit. Ohne Zettel keine Aufnahme.",
      ] },
      { art: "auftrag", titel: "Noch mehr Recht", min: 20, zusatz: "Für Schnelle", info: "Der <b>Medienführerschein Bayern</b> hat dazu eigene Übungen. Die Links öffnen eine andere Webseite.", liste: [
        "<a href=\"https://www.medienfuehrerschein.bayern/externalContent/mf/index.html?topic=9\" target=\"_blank\" rel=\"noopener\">Darf ich dieses Video online stellen?</a>",
        "<a href=\"https://www.medienfuehrerschein.bayern/externalContent/mf/index.html?topic=14\" target=\"_blank\" rel=\"noopener\">Creative Commons</a>",
        "Such danach auf einer Seite deiner Wahl ein Geräusch oder ein Musikstück mit CC BY und schreib die fünf TULLU-Angaben dazu auf. Vielleicht passt es in euren Film.",
      ] },
    ],
  },
];
}

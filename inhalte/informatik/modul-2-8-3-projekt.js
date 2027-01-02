/* Modul 2.8.3 Audio und Video („Sei kein Frosch!“), Kacheln 9 bis 14: der eigene Film, von der Idee bis zur Abgabe.
   Die Kacheln 1 bis 8 stehen in modul-2-8-3.js, dort ist auch alles zum Rahmen und zu den Quellen erklärt.
   Die Filmmappe (art: "filmmappe") gehört zu js/film/mappe.js, ihre Blätter stehen in js/film/blaetter.js. */
{
const F = "bilder/figuren/";
const B = "bilder/paula/";
const PC = "Computer oder Tablet";
const GERAET = PC + ", Handy oder iPad";
const karten = (art, K) => `<div class="pq-karten ${art}">${K.map(([b, n, t]) => `<div>${b ? `<img src="${b}" alt="">` : ""}<b>${n}</b>${t}</div>`).join("")}</div>`;
const SICHERN = ["Drückt oben in der Mappe auf <b>Speichern</b>. Es entsteht eine Datei, die mit „Filmmappe“ anfängt.", "Legt sie dorthin, wo <b>alle</b> im Team sie finden, zum Beispiel in euren Ordner in der ByCS-Drive."];

THEMEN.i283.kapitel.push(
  // ---------- 9: Ideen fischen ----------
  {
    titel: "Ideen fischen", bild: "bilder/informatik/i283-9.svg", figur: F + "paula-3.svg", info: "Projekt: Team, Idee, Drehbuch",
    material: PC,
    start: "Paulas Film ist geplant. Und eurer? Sie leiht euch ihr Boot und ihre Angel. Die Ideen beißen heute gut, sagt sie. Man darf nur nicht gleich die erste nehmen.",
    schritte: [
      { art: "lies", titel: "Der Auftrag", min: 4, figur: " ",
        text: [
          "Dreht einen Film von <b>1 bis 3 Minuten</b>, allein, zu zweit oder zu dritt. Nach Stunde 14 gebt ihr zwei Dinge ab: den <b>Film</b> als MP4 und eure <b>Filmmappe</b>.",
          karten("weiss", [
            ["", "Idee und Aussage", "Man versteht, worum es geht, und behält etwas davon."],
            ["", "Bild", "Mehrere Größen, mindestens zwei Perspektiven, ruhig und gut beleuchtet."],
            ["", "Ton", "Jedes Wort ist zu verstehen. Musik und Geräusche passen."],
            ["", "Schnitt", "Nichts Überflüssiges, gute Übergänge, Titel und Abspann."],
            ["", "Recht", "Alles ist erlaubt, und im Abspann steht, von wem es ist."],
            ["", "Teamarbeit", "Jede Person führt bei gleich vielen Bildern <b>Regie</b> und hat einen <b>Schwerpunkt</b>: Bild, Ton oder Schnitt."],
          ]),
        ],
        hilfe: ["Darauf achtet eure Lehrkraft bei der Bewertung. Wie viel jeder Punkt zählt, sagt sie euch.", "<b>Regie:</b> Du zeichnest das Bild, sagst beim Dreh, wie es gespielt und gefilmt wird, und entscheidest, welcher Take der beste ist.", "<b>Schwerpunkt:</b> Darum kümmerst du dich im ganzen Film. Bild heißt Kamera und Licht. Ton heißt Stimmen, Geräusche und Musik. Schnitt heißt Tempo, Übergänge und Titel."],
      },
      { art: "spiel", name: "paula-angel", wort: "Im Team", titel: "Was beißt an?", min: 8, daten: { ideen: [
        ["erklaer", "Ein Algorithmus schmiert ein Pausenbrot. Leider nimmt er alles wörtlich.", "Eine Hand legt das Brot auf die Butterdose."],
        ["erklaer", "Wie findet eine Datenbank in einer Sekunde das Lieblingslied?", "Ein Berg aus hundert Zetteln auf einem Tisch."],
        ["erklaer", "Wie lernt eine KI, was eine Katze ist?", "Jemand hält nacheinander Katze, Hund und Kissen hoch."],
        ["erklaer", "Der Weg einer Nachricht von München nach Tokio.", "Ein Papierflieger startet am Fenster."],
        ["tutorial", "Einen Knopf annähen, in 60 Sekunden.", "Ein Knopf fällt in Zeitlupe zu Boden."],
        ["tutorial", "Ein Passwort, das sicher ist und trotzdem im Kopf bleibt.", "Ein gelber Zettel am Bildschirm: 123456."],
        ["tutorial", "Fahrradkette drauf, ohne schwarze Finger.", "Detail: eine Kette, die durchhängt."],
        ["tutorial", "Drei Tricks in Excel, die wirklich Zeit sparen.", "Jemand tippt Zahlen ab und schläft dabei ein."],
        ["sketch", "Ein Drucker druckt nur, wenn man nett zu ihm ist.", "Ein Blatt kommt heraus: „Wie heißt das Zauberwort?“"],
        ["sketch", "Das WLAN fällt aus. Eine Familie lernt sich kennen.", "Drei Leute starren auf drei schwarze Bildschirme."],
        ["sketch", "Jemand versucht, auf einem alten Tastentelefon zu wischen.", "Ein Finger wischt, nichts passiert. Er wischt fester."],
        ["sketch", "Dein Banknachbar bleibt hängen und braucht ein Update.", "Ein Junge sitzt reglos da, den Löffel vor dem Mund."],
        ["werbung", "Die App, die zu jeder Socke die zweite findet.", "Eine einzelne Socke, traurige Musik."],
        ["werbung", "Ein Wecker, der wie ein Fußballreporter kommentiert.", "Großaufnahme: Ein Auge geht auf."],
        ["werbung", "Ein Schulranzen mit Navi.", "Jemand steht im Gang und hat keine Ahnung, wo Raum 207 ist."],
        ["werbung", "„Später“: die App, die alles für dich aufschiebt.", "Ein Berg Hausaufgaben. Ein Finger drückt auf einen großen Knopf."],
        ["doku", "Ein Tag ohne Handy. Was passiert wirklich?", "Ein Handy verschwindet in einer Keksdose."],
        ["doku", "Woher weiß die App, was mir gefällt?", "Dreimal dasselbe Video auf drei Handys."],
        ["doku", "Die Reise einer Breze bis zum Pausenverkauf.", "Mehl staubt im Gegenlicht."],
        ["doku", "Mein Praktikum in einer Minute.", "Ein Wecker zeigt 5:45 Uhr."],
        ["interview", "Was macht eine Fachinformatikerin den ganzen Tag?", "Hände auf einer Tastatur, dann ein Lachen."],
        ["interview", "Wer kümmert sich an unserer Schule um die Computer?", "Ein Schlüsselbund öffnet den Serverraum."],
        ["interview", "Wie wird man Mediengestalterin?", "Ein Plakat hängt falsch herum."],
        ["interview", "Oma, wie war dein erster Computer?", "Eine alte Kiste wird vom Dachboden geholt."],
      ] } },
      { art: "filmmappe", titel: "Unsere Idee", min: 9, mappe: "idee", text: "<p>Füllt das Blatt gemeinsam aus. Zum Schluss teilt ihr die <b>Schwerpunkte</b> auf: Bild, Ton und Schnitt.</p>",
        hilfe: ["Die Filmmappe begleitet euch bis zur Abgabe. Eine Person legt sie an, die anderen schauen mit.", "Prüft eure Idee mit drei Fragen: Können wir das in der Schule drehen? Haben wir alles, was man dafür braucht? Passt es in drei Minuten?", "Das soll hängen bleiben: Ergänzt den Satz „Nach unserem Film weiß man, dass …“.", "Wer allein dreht, macht alles selbst und wählt als Schwerpunkt, was am besten werden soll. Fragt dann jemanden, ob man die Idee sofort versteht."],
      },
      { art: "lies", titel: "So sieht ein Drehbuch aus", min: 4, figur: " ",
        text: [
          `<div class="pq-zwei"><div class="pq-drehbuch"><p><b>1&nbsp; AUSSEN. BRUNNEN IM SCHLOSSPARK. TAG</b></p><p>Eine goldene Kugel rollt über den Rand. Platsch.</p><p class="rolle"><b>GRAZIA</b>Meine Kugel! Die war vergoldet!</p><p>Blasen steigen auf. Ein Frosch erscheint. Er hat die Kugel auf dem Kopf.</p><p class="rolle"><b>FROSCH</b>Finderlohn?</p></div><div><p><b>Die Kopfzeile</b> sagt: innen oder außen, wo, Tag oder Nacht.</p><p><b>Die Handlung</b> beschreibt nur, was man <b>sehen oder hören</b> kann. Gedanken kann niemand filmen.</p><p><b>Der Text</b> steht in der Mitte, darüber der Name.</p><p><b>Die Länge:</b> Eine volle Seite ergibt ungefähr eine Minute Film.</p></div></div>`,
        ],
      },
      { art: "paare", titel: "Zeigen statt sagen", min: 4, info: "„Mia ist traurig“ kann man nicht filmen. Man muss etwas finden, das man <b>sieht</b>.", paare: [["Mia ist traurig.", "Mia schiebt den Kuchen weg, ohne ihn anzusehen."], ["Can hat verschlafen.", "Can hat zwei verschiedene Schuhe an."], ["Es ist eiskalt.", "Sie haucht, und vor ihrem Mund steht eine Wolke."], ["Er wartet schon ewig.", "Neben ihm liegen elf leere Kaugummipapiere."], ["Die beiden hatten Streit.", "Zwischen ihnen auf der Bank ist Platz für vier Leute."]] },
      { art: "filmmappe", titel: "Unser Drehbuch", min: 14, mappe: "buch", daten: { szenen: 1 }, text: "<p>Schreibt auf, was man <b>sieht</b>, was jemand <b>sagt</b> und was man sonst <b>hört</b>. Die Zeit oben rechnet mit.</p>",
        hilfe: ["Fangt mitten in der Geschichte an. Niemand braucht eine Begrüßung.", "Lest jeden Satz laut. Klingt er wie aus einem Aufsatz? Dann sagt ihn so, wie ihr wirklich redet.", "Kein Dialog? Auch gut. Dann schreibt ihr den Kommentar auf, der später darüber gesprochen wird."],
      },
      { art: "auftrag", titel: "Mappe sichern", min: 2, wort: "Im Team", zeichen: "team", liste: SICHERN, hilfe: ["In der nächsten Stunde drückt ihr auf „Filmmappe öffnen“ und wählt diese Datei aus.", "Arbeitet jede Person an einem eigenen Gerät? Dann öffnen die anderen die Datei bei sich. So gilt die Stunde auch bei ihnen als geschafft."] },
      { art: "auftrag", titel: "Die Leseprobe", min: 10, zusatz: "Für Schnelle", wort: "Im Team", zeichen: "team", liste: [
        "Lest euer Drehbuch mit verteilten Rollen laut vor. Auch die Handlung liest jemand mit.",
        "Stoppt die Zeit. Passt sie zur geplanten Länge?",
        "Streicht jeden Satz, den man auch <b>zeigen</b> könnte.",
        "Lest noch einmal. Lacht jemand an der richtigen Stelle? Dann lasst sie genau so.",
      ] },
    ],
  },

  // ---------- 10: Der Film auf Papier ----------
  {
    titel: "Der Film auf Papier", bild: "bilder/informatik/i283-10.svg", figur: F + "rike.svg", info: "Storyboard, Drehplan, Erlaubnisse",
    material: PC + " mit Stift, oder Papier",
    start: "Rike Wisit baut schon. Aus zwei Joghurtbechern, einer Gurke und viel Liebe wird ein Schloss. „Was brauchst du noch?“, fragt sie. Paula weiß es nicht. Dann wird es Zeit für ein Storyboard.",
    schritte: [
      { art: "lies", titel: "Ein Comic vom Film", min: 4, figur: " ",
        text: [
          karten("bilder weiss", [
            [B + "skizze-totale.svg", "1: Totale, 4&nbsp;s", "Grazia am Brunnen. Vögel."],
            [B + "skizze-kugel.svg", "2: Detail, 2&nbsp;s", "Die Kugel sinkt. Blubbern."],
            [B + "skizze-nah.svg", "3: Nah, 3&nbsp;s", "Grazia starrt ins Wasser."],
            [B + "skizze-frosch.svg", "4: Groß, 2&nbsp;s", "Von unten: Der Frosch taucht auf."],
          ]),
          "Ein <b>Storyboard</b> zeigt jede Einstellung als Skizze. Strichmännchen reichen völlig. Wichtig sind <b>Größe, Perspektive, Dauer</b> und <b>Ton</b>.",
          "Was auf Papier nicht funktioniert, funktioniert auch beim Drehen nicht. Nur ist es auf Papier in zehn Sekunden geändert.",
        ],
      },
      { art: "filmmappe", titel: "Unser Storyboard", min: 20, mappe: "board", daten: { bilder: 6 }, text: "<p>Zeichnet mindestens <b>sechs</b> Bilder. Tippt zuerst auf die Einstellungsgröße, dann helfen euch die Schablonen. Im Team führt jede Person bei gleich vielen Bildern <b>Regie</b>.</p>",
        hilfe: ["Lieber auf Papier zeichnen? Druckt die <a href=\"arbeitsblaetter/IT-2-8-3-storyboard.pdf\" target=\"_blank\" rel=\"noopener\">Vorlage</a>, fotografiert eure Skizzen und ladet die Fotos in die Felder.", "Wer bei einem Bild Regie führt, zeichnet es auch. Zeichnet gleichzeitig auf Papier, das spart Zeit.", "Wechselt die Größe. Drei Totalen hintereinander sind wie drei Ansichtskarten.", "Denkt an die Handlungsachse: Wer links steht, bleibt links."],
      },
      { art: "filmmappe", titel: "Wann, wo, womit?", min: 9, mappe: "plan", text: "<p>Die Mappe sortiert eure Bilder nach dem <b>Drehort</b>. So müsst ihr nicht ständig umziehen.</p>",
        hilfe: ["Gedreht wird fast nie in der Reihenfolge des Films. Erst alles am Radständer, dann alles im Klassenzimmer.", "Im Nebenraum ist es leiser als auf dem Gang. Fragt früh, wer ihn wann benutzen darf."],
      },
      { art: "filmmappe", titel: "Dürfen wir das?", min: 6, mappe: "recht", daten: { nur: "personen" }, text: "<p>Wer ist zu sehen oder zu hören? Und wo dreht ihr?</p>",
        hilfe: ["Noch keine Einwilligung? Dann plant um: Hände, Rücken, Schatten, Stimme aus dem Off, Figuren aus Papier.", "Im Interview mit Erwachsenen fragt ihr die Person selbst. Auch sie unterschreibt."],
      },
      { art: "check", titel: "Bereit für die Klappe?", min: 4, wort: "Im Team", info: "Alles, was hier noch fehlt, erledigt ihr bis zur nächsten Stunde.", liste: [
        "Wir wissen, womit wir filmen, und auf dem Gerät sind drei Gigabyte frei.",
        "Jemand bringt ein Ladekabel mit. Jemand anderes auch.",
        "Alle Requisiten sind verteilt: Wer bringt was?",
        "Alle Einwilligungen sind unterschrieben.",
        "Wer sprechen muss, kann seinen Text.",
        "Die Filmmappe ist gespeichert, und alle finden sie.",
      ] },
      { art: "auftrag", titel: "Mappe sichern", min: 2, wort: "Im Team", zeichen: "team", liste: SICHERN },
      { art: "dreh", titel: "Carmens Probeaufnahme", min: 12, zusatz: "Für Schnelle", programm: "kamera", text: "<p>Ihr seid unsicher, wie eine Einstellung wirkt? Stellt sie im Studio nach. Tippt auf ein fertiges Bild, um es zu speichern, und ladet es ins Storyboard.</p>",
        daten: { modus: "frei" },
        ziele: [
          { t: "Nehmt eure <b>schwierigste</b> Einstellung auf.", wenn: w => w.fotos.length >= 1 },
          { t: "Probiert dieselbe Szene aus <b>zwei anderen</b> Blickwinkeln. Welcher ist besser?", wenn: w => w.fotos.length >= 3 },
        ],
      },
    ],
  },

  // ---------- 11: Ruhe bitte! Und bitte! ----------
  {
    titel: "Ruhe bitte! Und bitte!", bild: "bilder/informatik/i283-11.svg", figur: F + "adebar.svg", info: "Erster Drehtag: Kommandos, Klappe, Takes",
    material: GERAET + ", Requisiten, Einwilligungen",
    start: "Der große Tag. Axel schwitzt im Kostüm, Grazia ist in der Maske, Gerd hat versprochen, heute nichts zu essen. Adebar hält die Klappe. Zum ersten Mal in seinem Leben.",
    schritte: [
      { art: "spiel", name: "paula-kommandos", wort: "Im Team", titel: "Wer ruft was?", min: 5, info: "Am Set wird nicht geplaudert, da wird gerufen. Immer dasselbe, immer in derselben Reihenfolge." },
      { art: "check", titel: "Startklar?", min: 3, wort: "Im Team", info: "Der Flugzeug-Check. Lest ihn laut vor, jemand antwortet „Check!“.", liste: [
        "Akku über 50 Prozent, genug Speicher frei.",
        "„Nicht stören“ ist an. Ein Anruf bricht die Aufnahme ab.",
        "Linse geputzt, Handy quer.",
        "Kamera steht fest: Stativ, Bücher oder Wand.",
        "Licht von vorn, kein Fenster im Rücken.",
        "Alle im Bild haben zugestimmt, im Hintergrund ist niemand.",
      ] },
      { art: "paare", titel: "Erste Hilfe am Set", min: 3, info: "Irgendetwas geht immer schief. Was hilft?", paare: [["Jemand muss ständig lachen.", "Weiterdrehen und warten. Der dritte Take wird gut."], ["Der Text ist weg.", "Groß auf ein Blatt schreiben, neben die Linse halten."], ["Auf dem Gang ist es laut.", "Näher ran. Oder den Ton später im Nebenraum aufnehmen."], ["Jemand aus dem Team fehlt.", "Alles drehen, was ohne diese Person geht."], ["Die Zeit läuft davon.", "Ein Bild streichen, das niemand vermisst."], ["Es gibt Streit.", "Die Regie entscheidet. Beim nächsten Bild ist jemand anderes dran."]] },
      { art: "dreh", titel: "Klappe!", min: 24, programm: "klappe", text: `<p>Ein Gerät filmt, ein zweites zeigt die <b>Klappe</b>. Scannt dafür den Code. Dort könnt ihr auch eure Filmmappe öffnen.</p><p class="pq-qr"><img src="${B}qr-klappe.svg" alt="QR-Code zur Klappe: herrberglehner.de/filmstudio.html#klappe"></p>`,
        ziele: [
          { t: "Dreht den ersten Take und schaut ihn <b>sofort</b> an. Bild scharf? Ton da?", frage: ["*Passt, weiter!", "Noch nicht"] },
          { t: "Dreht jede Einstellung mindestens <b>zweimal</b>. Lasst die Kamera davor und danach drei Sekunden laufen.", frage: ["*Machen wir", "Später"], tipp: "Die Klappe zählt die Takes mit. Welcher der beste ist, sagt die Person, die bei diesem Bild <b>Regie</b> führt." },
          { t: "Mindestens <b>vier</b> Einstellungen sind im Kasten.", frage: ["*Ja, im Kasten", "Nein, noch nicht"], falsch: "Dann nichts wie weiter. Was ist das Wichtigste, das noch fehlt?" },
        ],
        ende: "Danke, das war’s für heute! Licht aus.",
      },
      { art: "filmmappe", titel: "Was ist im Kasten?", min: 5, mappe: "plan", daten: { kasten: 4 }, text: "<p>Hakt ab, was fertig ist. Steht die Mappe auf einem anderen Gerät als die Klappe, tragt ihr es hier nach.</p>" },
      { art: "auftrag", titel: "Sichern, sichern, sichern", min: 5, wort: "Im Team", zeichen: "team", info: "Jedes Jahr verschwindet irgendwo ein ganzer Film, weil genau ein Handy in die Isar gefallen ist.", liste: [
        "Löscht, was wirklich unbrauchbar ist. Im Zweifel behalten.",
        "Übertragt die guten Takes auf ein <b>zweites Gerät</b> im Team, im Original: per AirDrop, Quick Share, Kabel oder über die ByCS-Drive.",
        "Nicht über einen Messenger. Der presst die Videos klein.",
        "Filmmappe speichern.",
      ] },
      { art: "auftrag", titel: "Hinter den Kulissen", min: 10, zusatz: "Für Schnelle", liste: [
        "Filmt drei <b>Schnittbilder</b>: Hände, Füße, eine Uhr, den Ort ohne Menschen. Ihr braucht sie garantiert.",
        "Nehmt 20 Sekunden <b>Stille</b> am Drehort auf. Ja, wirklich. Nächste Stunde erfahrt ihr, wozu.",
        "Ist etwas Lustiges schiefgegangen? Hebt es auf. Pannen passen wunderbar in den Abspann.",
      ] },
    ],
  },

  // ---------- 12: Was noch fehlt ----------
  {
    titel: "Was noch fehlt", bild: "bilder/informatik/i283-12.svg", figur: F + "grazia-drama.svg", info: "Zweiter Drehtag: Anschlüsse, Kommentar",
    material: GERAET + ", Kopfhörer, Requisiten",
    start: "Zweiter Drehtag im Schloss. Rike hat alles wieder genauso aufgebaut wie am Dienstag. Fast genauso. Grazia merkt es sofort: „Wo ist meine Kugel?!“",
    schritte: [
      { art: "spiel", name: "paula-anschluss", wort: "Detektivarbeit", titel: "Das war am Dienstag anders", min: 5, daten: {
        links: B + "anschluss-1.svg", rechts: B + "anschluss-2.svg", b: 390, h: 251, alt: ["Axel im Froschkostüm und Grazia am Tisch", "Dieselbe Szene, sechs Dinge haben sich verändert"],
        stellen: [
          [52, 80, 32, "Am Dienstag schien die Sonne, jetzt steht der Mond am Himmel."],
          [128, 66, 30, "Das Bild hängt schief."],
          [202, 132, 22, "Die Kerze ist heruntergebrannt. Im Film vergeht aber nur eine Sekunde."],
          [163, 147, 20, "Der Becher ist umgekippt."],
          [252, 145, 26, "Grazias goldene Kugel ist weg."],
          [66, 176, 26, "Axel trägt einen roten Schal. Am Dienstag hatte er keinen."],
        ],
        ende: "Solche Sprünge heißen <b>Anschlussfehler</b>. Ein Foto vom Set am Ende jedes Drehtags hilft dagegen." } },
      { art: "lies", titel: "Zwei Dinge, die immer fehlen", min: 4, figur: " ",
        text: [
          karten("bilder", [
            [B + "film-kugel.jpg", "Schnittbilder", "Kurze Aufnahmen von Händen, Dingen oder dem Ort. Man legt sie über eine Stelle, an der man einen Versprecher herausgeschnitten hat. Niemand merkt es."],
            [B + "film-brunnen.jpg", "Atmo", "20 Sekunden vom Drehort, in denen niemand spricht. Jeder Raum klingt anders. Legt man die Atmo unter den ganzen Film, hört man die Schnitte nicht mehr."],
          ]),
          "Schaut kurz in euer Material: Wo fehlt etwas, damit man die Geschichte versteht?",
        ],
      },
      { art: "filmmappe", titel: "Alles in den Kasten", min: 20, mappe: "plan", daten: { kasten: "alle" }, text: "<p>Dreht, was noch offen ist. Die Klappe findet ihr wieder unter <a href=\"filmstudio.html#klappe\" target=\"_blank\">herrberglehner.de/filmstudio.html</a>.</p>",
        hilfe: ["Die Zeit reicht nicht? Ordnet: Was braucht die Geschichte unbedingt? Den Rest streicht ihr im Storyboard.", "Wer bei einem Bild Regie führt, steht direkt daneben."],
      },
      { art: "dreh", titel: "Der Kommentar", min: 11, programm: "ton", text: "<p>Braucht euer Film eine Stimme, die erzählt? Nehmt sie jetzt auf, im Nebenraum und dicht am Mikrofon.</p><p>Kein Kommentar? Dann nehmt ein Geräusch auf, das im Film fehlt.</p>",
        daten: { werkzeuge: ["aufnahme", "schneiden", "stumm", "laut", "filter", "speichern"] },
        ziele: [
          { t: "Nehmt auf, hier oder am Handy. Bei einem Versprecher: Pause, dann den <b>ganzen Satz</b> noch einmal.", frage: ["*Ist aufgenommen", "Noch nicht"], tipp: "Ihr habt die Aufnahme schon auf dem Handy? Dann „Tondatei öffnen“. Ihr könnt auch direkt in der Schnitt-App einsprechen, meistens unter „Audio“." },
          { t: "Schneidet Versprecher heraus und hört euch alles noch einmal an.", frage: ["*Klingt gut", "Noch nicht"] },
          { t: "<b>Speichert</b> die Datei und bringt sie auf das Gerät, auf dem ihr schneidet.", frage: ["*Ist drauf", "Noch nicht"] },
        ],
      },
      { art: "auftrag", titel: "Sichern und aufräumen", min: 5, wort: "Im Team", zeichen: "team", liste: [
        "Alle Aufnahmen liegen auf dem Gerät, mit dem ihr schneidet, und auf einem zweiten.",
        "Die Filmmappe ist gespeichert.",
        "Der Drehort sieht aus wie vorher. Rike kontrolliert das.",
      ] },
      { art: "auftrag", titel: "Das Plakat", min: 15, zusatz: "Für Schnelle", info: "Ein Film ohne Plakat ist wie ein Frosch ohne Teich.", liste: [
        "Sucht das stärkste Bild aus eurem Material, am besten eines ohne Gesichter.",
        "Gestaltet ein Plakat in <b>A3 hoch</b>: Bild, Titel, ein Satz, der neugierig macht, und eure Vornamen.",
        "Womit ihr wollt: PowerPoint, die Pixelwerkstatt aus der 7. Klasse oder Papier und Stifte.",
        "Für die Premiere hängt ihr es an die Tür.",
      ] },
    ],
  },

  // ---------- 13: Alles auf Anfang ----------
  {
    titel: "Alles auf Anfang", bild: "bilder/informatik/i283-13.svg", figur: F + "blenda.svg", info: "Rohschnitt, Feinschnitt, Ton, Abspann",
    material: GERAET + ", Kopfhörer",
    start: "Axel Lotl kündigt. „Axolotl bleiben immer Kinder“, sagt er. „Aber dieser Frosch muss erwachsen wirken.“ Alle schauen Paula an. Ihr Schwanz ist weg, ihre Beine sind lang. Und die letzte Szene ist noch nicht gedreht.",
    schritte: [
      { art: "auftrag", titel: "1. Rohschnitt", min: 13, wort: "In der Schnitt-App", zeichen: "dreh", info: "Es darf hässlich sein. Hauptsache, der Film läuft einmal von vorn bis hinten durch.", liste: [
        "Neues Projekt, Format <b>16:9</b>. Nur die guten Takes, in der Reihenfolge des Storyboards.",
        "Klappe, „Und bitte!“ und „Danke, aus!“ an beiden Enden wegschneiden.",
        "Einmal ganz ansehen. Versteht man die Geschichte? Fehlt etwas?",
        "Zu lang? Streicht zuerst, was niemand vermisst.",
      ], hilfe: ["Am Gerät sitzt, wer den Schwerpunkt hat: Schnitt bei Schritt 1 und 2, Ton bei Schritt 3. Die anderen suchen solange die besten Takes, die Geräusche und die Musik heraus.", "Schneidetisch auf der Webseite: <a href=\"filmstudio.html#schnitt\" target=\"_blank\">öffnen</a> und mit „Eigenes Video“ eure Aufnahmen holen. Mit „Projekt sichern“ hebt ihr euch den Schnitt für die nächste Stunde auf.", "iMovie: Neues Projekt, „Film“, dann eure Videos auswählen."] },
      { art: "auftrag", titel: "2. Feinschnitt", min: 11, wort: "In der Schnitt-App", zeichen: "dreh", liste: [
        "Schneidet <b>in der Bewegung</b>: Die Hand greift zur Tür. Schnitt. Die Tür geht auf.",
        "Jede Einstellung so kurz wie möglich. Wird es irgendwo langweilig, war sie zu lang.",
        "Versprecher herausgeschnitten? Legt ein <b>Schnittbild</b> als Overlay über die Stelle.",
        "Übergänge nur, wo Zeit vergeht oder der Ort wechselt.",
      ], hilfe: ["Schaut den Film einmal ohne Ton an. Erzählen die Bilder die Geschichte auch allein?"] },
      { art: "auftrag", titel: "3. Ton", min: 8, wort: "In der Schnitt-App, mit Kopfhörern", zeichen: "dreh", liste: [
        "Erst die <b>Stimmen</b>: Alle gleich laut? Nichts kratzt?",
        "Dann <b>Atmo</b> und <b>Geräusche</b>.",
        "Zum Schluss die <b>Musik</b>, und zwar so leise, dass man jedes Wort versteht. Am Ende ausblenden.",
        "Lasst jemanden zuhören, der das Drehbuch nicht kennt. Hat er jedes Wort verstanden?",
      ], hilfe: ["Sechs freie Musikstücke und neun Geräusche liegen auf <a href=\"drehmaterial.html\" target=\"_blank\">herrberglehner.de/drehmaterial.html</a>.", "Die Musik aus der Schnitt-App ist nur für private Videos freigegeben. Mit der aus dem Drehmaterial seid ihr auf der sicheren Seite."] },
      { art: "filmmappe", titel: "4. Von wem ist was?", min: 6, mappe: "recht", daten: { nur: "material" }, text: "<p>Tragt ein, was nicht von euch selbst ist. Rechts entsteht daraus der fertige <b>Abspann</b> zum Abschreiben.</p>" },
      { art: "auftrag", titel: "5. Titel und Abspann", min: 4, wort: "In der Schnitt-App", zeichen: "dreh", liste: [
        "<b>Titel:</b> ganz am Anfang oder nach der ersten kurzen Szene. Zwei bis drei Sekunden.",
        "<b>Abspann:</b> eure Vornamen und alles aus der Filmmappe. Man muss ihn in Ruhe lesen können.",
        "Gut lesbare Schrift, heller Text auf dunklem Grund. Eine Schrift für den ganzen Film.",
      ] },
      { art: "auftrag", titel: "Sichern", min: 3, wort: "Im Team", zeichen: "team", liste: ["Exportiert den Film, wie er jetzt ist, in <b>1080p</b>. Auch wenn er noch nicht fertig ist.", "Speichert die Filmmappe. Nächste Stunde ist Abgabe!"] },
      { art: "auftrag", titel: "Farben", min: 10, zusatz: "Für Schnelle", wort: "In der Schnitt-App", zeichen: "dreh", info: "Profis nennen das <b>Color Grading</b>.", liste: [
        "Sucht zwei Einstellungen aus derselben Szene, die verschieden hell oder verschieden farbig sind.",
        "Gleicht sie mit „Anpassen“ an: erst Helligkeit, dann Temperatur, dann Sättigung. Immer nur ein bisschen.",
        "Wählt für den ganzen Film höchstens <b>einen</b> Filter und stellt ihn auf die Hälfte.",
      ] },
    ],
  },

  // ---------- 14: Die Goldene Seerose ----------
  {
    titel: "Die Goldene Seerose", bild: "bilder/informatik/i283-14.svg", figur: F + "paula-5.svg", info: "Testpublikum, Export, Abgabe, Premiere",
    material: GERAET + ", Kopfhörer, Beamer",
    start: "Roter Teppich am Kleinhesseloher See. Es sind Algen, aber sie sind rot. Anke Unke sitzt in der ersten Reihe und hat ihren Block dabei. Paula steht hinter der Leinwand. Auf zwei Beinen.",
    schritte: [
      { art: "filmmappe", titel: "Das Testpublikum", min: 9, mappe: "test", text: "<p>Zeigt euren Film zwei Leuten, die ihn noch nicht kennen. <b>Erklärt nichts</b> und verteidigt euch nicht. Schreibt nur mit.</p>",
        hilfe: ["Gute Fragen: Worum ging es? Wo war dir langweilig? Was hast du nicht verstanden?", "Gute Rückmeldungen sind genau: nicht „cool“, sondern „Die Stelle mit der Keksdose war lustig“."],
      },
      { art: "auftrag", titel: "Feinschliff und Export", min: 9, wort: "In der Schnitt-App", zeichen: "dreh", liste: [
        "Ändert höchstens <b>drei</b> Dinge. Mehr schafft ihr nicht, und mehr braucht es nicht.",
        "Seht euch den Film danach noch einmal ganz an.",
        "Exportiert als <b>MP4 in 1080p</b> mit 30 Bildern in der Sekunde. Wird die Datei zu groß, nehmt 720p.",
        "Benennt die Datei um: <b>Filmtitel_Klasse.mp4</b>",
      ], hilfe: ["Will die App Geld? Dann steckt irgendwo ein Pro-Element. Austauschen, noch einmal exportieren.", "Auf dem iPhone heißt die Datei zuerst IMG und eine Nummer. Über „In Dateien sichern“ könnt ihr sie umbenennen."] },
      { art: "dreh", titel: "Anke Unke schaut genau hin", min: 5, programm: "check", text: "<p>Öffnet euren fertigen Film. Anke prüft alles, was man messen kann. Ob er gut ist, entscheidet das Publikum.</p>",
        daten: { modus: "film", laenge: [60, 180], hoehe: 720, mb: 250 },
        ziele: [
          { t: "Lasst den Film prüfen.", wenn: w => !!w.punkte.length },
          { t: "Kein rotes Kreuz mehr. Oder ihr wisst genau, warum eines bleibt.", wenn: w => w.alles(), tipp: "Unter jedem Kreuz steht, was hilft. Ein Film in Schwarz-Weiß oder ganz ohne Ton kann Absicht sein. Dann schreibt es in die Filmmappe." },
        ],
        loesung: w => w.schaff(),
        ende: "Das Ergebnis steht jetzt auch in eurer Filmmappe. Anke sagt: „Hm.“ Das ist ein sehr gutes Zeichen.",
      },
      { art: "filmmappe", titel: "Der Rückblick", min: 6, mappe: "ende", text: "<p>Wer hat was gemacht? Seid ehrlich und genau. „Alles zusammen“ glaubt euch niemand.</p>" },
      { art: "auftrag", titel: "Abgabe", min: 5, wort: "In der ByCS-Lernplattform", zeichen: "team", liste: [
        "Speichert die <b>Filmmappe</b> ein letztes Mal.",
        "Ladet zwei Dateien hoch: den <b>Film</b> (MP4) und die <b>Filmmappe</b>.",
        "Öffnet beide nach dem Hochladen noch einmal. Läuft der Film bis zum Ende?",
        "Der Film ist zu groß für den Upload? Exportiert ihn in 720p oder legt ihn in die ByCS-Drive und gebt den Link ab. Fragt eure Lehrkraft, was ihr lieber ist.",
      ] },
      { art: "dreh", titel: "Paulas Premiere", min: 2, programm: "schnitt", text: "<p>Licht aus! „Der Froschkönig. Jetzt rede ich.“</p><p>Die letzte Szene hat Paula selbst gespielt.</p>",
        daten: { modus: "kino", titel: "Der Froschkönig. Jetzt rede ich.", film: "premiere", text: [{ t: "Der Froschkönig", ab: 0.6, bis: 2.6, art: "titel" }, { t: "Jetzt rede ich.", ab: 2.8, bis: 4.8, art: "titel" }], musik: { name: "seerose", db: -20, ducken: true } },
        ziele: [{ t: "Sei kein Frosch? <b>Schau bis zum Schluss.</b>", wenn: w => w.gesehen }],
        loesung: w => { w.gesehen = true; },
        ende: "Anke Unke steht auf. Sie klatscht. Sie sagt: „Das … wurde was.“",
      },
      { art: "auftrag", titel: "Eure Premiere", min: 8, wort: "Alle zusammen", zeichen: "team", info: "Gibt es noch mehr Filme? Dann geht die Premiere nächste Stunde weiter.", liste: [
        "Jedes Team sagt den Titel an. Mehr nicht.",
        "Film ab, und zwar mit Ton über die Lautsprecher.",
        "Danach sagen zwei Leute aus dem Publikum, was ihnen besonders gefallen hat.",
        "Applaus. Immer.",
      ] },
      { art: "check", titel: "Danach: weg damit", min: 1, info: "Regel 4, erinnert ihr euch?", liste: ["Nach der Bewertung löschen wir alle Aufnahmen, auf denen andere zu sehen oder zu hören sind.", "Auch im Papierkorb und in der Schnitt-App.", "Wer seinen eigenen Auftritt behalten will, behält nur den."] },
      { art: "auftrag", titel: "Die Jury", min: 10, zusatz: "Für Schnelle", info: "Die Goldene Seerose wird in mehreren Kategorien vergeben.", liste: [
        "Denkt euch drei Preise aus, die es bei keinem echten Festival gibt. Zum Beispiel: beste Nebenrolle eines Gegenstands, längste Pause, schönster Anschlussfehler.",
        "Seht euch die Filme noch einmal an und entscheidet.",
        "Begründet jeden Preis mit einem Satz, in dem mindestens <b>ein Fachwort</b> aus diesem Modul vorkommt.",
      ] },
    ],
  },
);
}

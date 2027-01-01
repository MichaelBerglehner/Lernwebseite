/* Modul 2.7.3 Künstliche Intelligenz, Klasse 10: „Sitz, Platz, KI!“. 14 Kacheln.
   Grundlage: LehrplanPLUS Informationstechnologie, Realschule, Modul 2.7.3 (ca. 14 Stunden).
   Texte, Aufgaben, Daten, Programme und Bilder sind selbst erstellt.

   Der Rahmen: In der Hundeschule an der Isar lernt Kilian, ein Roboterdackel, in 14 Stunden alles, was eine KI können kann.
   Seine Lehrerinnen und Lehrer: Bello Nung (Belohnung), Bernhardiner · Dr. Inge Ferenz (Inferenz), Dogge · Professor Al Gorithmus
   (Algorithmus), Königspudel · Lea Bel (Label), Beagle · Astrid Zweig (Ast, Zweig), Foxterrier · August Wendig (auswendig), Mops ·
   Tobias (Bias), Husky · Klaus Ter (Cluster), Schäferhund · der neue Ron (Neuron), Welpe · Gepetta (GPT), Papagei · Madame Chat
   (Chat), Katze am Empfang.
   Die Angaben zu Technik, Geschichte und Gesetz stimmen (Stand Dezember 2026), die Schule und ihre Hunde sind ausgedacht.

   Jede Kachel dauert etwa 45 Minuten. Alle Arten von Schritten erklärt README.md in diesem Ordner.
   Aufgaben im KI-Labor haben art: "ki". Was sie brauchen, steht in js/ki/aufgabe.js, die daten der acht Programme stehen in der
   jeweiligen Datei daneben. Hat ein Schritt eine loesung, rechnet tests/modul-2-7-3.py damit nach, ob er lösbar ist. Die Partien beim
   Bauernschach spielt der Test selbst.
   Spiele: js/werkzeuge/werkzeuge-2-7-3.js. Übersicht: js/geschichten/kilian.js. Bilder: erzeuger/bilder-2-7-3.py.
   Die Kacheln 8 bis 14 stehen in modul-2-7-3-daten.js. */
{
const F = "bilder/figuren/";
const B = "bilder/hunde/";
const PC = "Computer oder Tablet";
// Kilians Zettel für ein Feld: vier Zahlen, für jede Richtung eine
const PFEIL = a => `<svg viewBox="-12 -12 24 24" style="transform:rotate(${a * 90}deg)" aria-hidden="true"><path d="M0 -9L8 1H3V9H-3V1H-8Z"/></svg>`;
const zettel = (...z) => `<span class="kg-zettel"><span class="ki-kreuz">${z.map((x, a) => `<span class="r${a}">${PFEIL(a)}<b>${x}</b></span>`).join("")}<img src="${B}kopf-kilian.svg" alt=""></span></span>`;
const baumbild = `<span class="kg-bild"><img src="${B}gassibaum.svg" alt="Entscheidungsbaum. Regnet es? Ja: Hast du einen Schirm? Ja: lange Runde mit Schirm, nein: kurze Runde. Regnet es nicht: Ist es heißer als 30 Grad? Ja: erst am Abend, nein: lange Runde."></span>`;

// Das Regelbuch von Dr. Ferenz
const REGELBUCH = [
  { wenn: ["Lampe blinkt rot", "bellt ganz leise"], dann: "Akku ist schwach" },
  { wenn: ["war in der Isar", "Pfote quietscht"], dann: "Wasser im Gelenk" },
  { wenn: ["Wasser im Gelenk"], dann: "Gelenk rostet bald" },
  { wenn: ["läuft im Kreis", "eine Pfote steht still"], dann: "Motor ist kaputt" },
  { wenn: ["Akku ist schwach"], dann: "Behandlung: drei Stunden laden" },
  { wenn: ["Gelenk rostet bald"], dann: "Behandlung: trocknen und ölen" },
  { wenn: ["Motor ist kaputt"], dann: "Behandlung: neuen Motor einbauen" },
];
const denke = w => { let n = 0; while (!w.fertig && n++ < 20) w.weiter(); };
const schliesse = w => {
  let n = 0;
  while (!w.fertig && n++ < 20) {
    const i = w.regeln.findIndex(r => KI.Regeln.passt(r, w.fakten));
    i < 0 ? w.beende() : w.waehle(i);
  }
};

THEMEN.i273.kapitel = [
  // ---------- 1: Kilian kann noch nichts ----------
  {
    titel: "Kilian kann noch nichts", bild: "bilder/informatik/i273-1.svg", figur: F + "kilian.svg", info: "Was ist KI? Merkmale, Anwendungen, Geschichte",
    material: PC,
    start: "Montag, 8 Uhr, Hundeschule an der Isar. Zwischen Pudeln und Möpsen steht ein Neuer. Er ist aus Blech, und auf „Sitz!“ antwortet er: „Fehler 404.“",
    schritte: [
      { art: "lies", titel: "Willkommen in der Hundeschule", min: 4, figur: " ",
        text: [
          `<div class="kg-team"><div><img src="${F}kilian.svg" alt=""><b>Kilian</b> ist ein Roboterdackel. Gebaut aus Blech, einem alten Staubsauger und viel Klebeband. Er kann genau nichts.</div><div><img src="${F}bello.svg" alt=""><b>Bello Nung</b> leitet die Hundeschule. In seinem Fass ist kein Schnaps, da sind Leckerli drin.</div><div><img src="${F}lea.svg" alt=""><b>Lea Bel</b> klebt auf alles ein Etikett. Das klingt verrückt, ist aber für Kilian sehr wichtig.</div></div>`,
          "<b>Der Plan:</b> In 14 Stunden lernt Kilian alles, was eine künstliche Intelligenz können kann. Und du schaust ihm dabei unter die Blechhaube.",
        ],
        hilfe: ["Lies die Namen laut: In Ki-lian steckt KI, Bello Nung ist die Belohnung, Lea Bel das Label, auf Deutsch Etikett. So geht es das ganze Modul weiter."],
      },
      { art: "spiel", name: "ki-sieb", wort: "Dein erster Eindruck", titel: "Steckt da KI drin?", min: 7, info: "Entscheide aus dem Bauch. Danach schauen wir genauer hin.",
        daten: { frage: "Steckt hier künstliche Intelligenz drin?", kisten: [["KI", "#3aa01e"], ["keine KI", "#8b979e"]], ende: "Kilian ist beeindruckt.",
          tipps: ["Frag dich: Muss das Ding etwas erkennen oder vorhersagen, was es so noch nie gesehen hat?", "Ein Sensor allein reicht nicht. Auch eine Zeitschaltuhr ist noch keine KI."],
          dinge: [
            ["bus", "Der selbstfahrende Bus 178", 0, "Er muss auf der Straße ständig Neues erkennen und entscheiden."],
            ["taschenrechner", "Ein Taschenrechner", 1, "Er folgt immer derselben Formel. Erkennen oder vorhersagen muss er nichts."],
            ["gesicht", "Das Handy erkennt dein Gesicht", 0, "Es hat an vielen Bildern gelernt, was Gesichter unterscheidet."],
            ["licht", "Licht im Treppenhaus, das bei Bewegung angeht", 1, "Ein Sensor, eine Lampe, ein Schalter. Mehr steckt nicht drin."],
            ["spam", "Der Spamfilter im Mailprogramm", 0, "Er sagt bei jeder neuen Mail vorher, ob sie Werbung ist. Gelernt hat er das aus Millionen Mails."],
            ["ampel", "Eine Ampel mit fester Schaltzeit", 1, "Sie schaltet nach der Uhr, egal ob jemand kommt."],
            ["sprachbox", "Ein Sprachassistent", 0, "Er muss Stimmen verstehen, die er noch nie gehört hat."],
            ["toaster", "Ein Toaster mit Drehknopf", 1, "Nach zwei Minuten springt das Brot heraus. Das war schon immer so."],
            ["uebersetzer", "Eine Übersetzer-App", 0, "Sie hat aus Millionen übersetzter Sätze gelernt."],
            ["empfehlung", "„Das könnte dir gefallen“ in der Video-App", 0, "Die App sagt vorher, was du als Nächstes ansiehst."],
          ] },
      },
      { art: "lies", titel: "Drei Merkmale", min: 4, bild: B + "bus-178.svg", alt: "Ein Bus der Linie 178 mit Sensoren auf dem Dach. Pfeile zeigen auf Sensoren, Rechner und Aktoren.",
        text: [
          `<div class="kg-drei"><div><b>1. Sie nimmt ihre Umwelt wahr.</b> Sensoren sammeln Daten: Kamera, Mikrofon, Radar. Manchmal kommen die Daten auch aus Dateien.</div><div><b>2. Sie entscheidet oder sagt etwas voraus.</b> Sie arbeitet auch in Lagen, die niemand vorher einzeln eingetippt hat.</div><div><b>3. Sie kann lernen.</b> Viele KI-Systeme finden Muster in Daten und werden dadurch besser.</div></div>`,
          "In München fährt seit Herbst 2026 ein Testbus der Linie 178 selbst. Er hat acht Kameras, sechs Radargeräte und fünf Laserscanner. Eine Fahrerin oder ein Fahrer sitzt zur Sicherheit immer dabei.",
        ],
        hilfe: ["Merkmal 3 trifft nicht auf jede KI zu. Nächste Stunde lernst du eine kennen, die nichts lernt und trotzdem klug wirkt.", "Die Zahlen zum Bus stammen von den Stadtwerken München, Stand November 2026."],
      },
      { art: "spiel", name: "zeigdrauf", wort: "Unter der Blechhaube", titel: "Was ist was an Kilian?", min: 5, daten: {
        tipp: "Ein Sensor nimmt etwas auf, ein Aktor tut etwas.",
        html: `<div class="kg-zeig"><img src="${B}kilian-teile.svg" alt="Kilian von der Seite"><span data-p="auge" style="left:77.500%;top:30.500%;width:15%;height:11%"></span><span data-p="ohr" style="left:67.300%;top:36%;width:5%;height:19%"></span><span data-p="ohr" style="left:87.800%;top:36%;width:5%;height:19%"></span><span data-p="nase" style="left:77.500%;top:43.500%;width:6%;height:7%"></span><span data-p="schnauze" style="left:77.500%;top:51%;width:10%;height:7%"></span><span data-p="bauch" style="left:47%;top:57%;width:34%;height:21%"></span><span data-p="bein" style="left:30%;top:82%;width:17%;height:22%"></span><span data-p="bein" style="left:69.500%;top:82%;width:17%;height:22%"></span><span data-p="schwanz" style="left:15%;top:32%;width:12%;height:28%"></span></div>`,
        namen: { auge: "das Auge, eine Kamera", ohr: "das Ohr, ein Mikrofon", nase: "die Nase, ein Geruchssensor", schnauze: "die Schnauze, ein Lautsprecher", bauch: "der Bauch, hier sitzt der Rechner", bein: "ein Bein mit Motor", schwanz: "der Schwanz, auch ein Aktor" },
        fragen: [
          ["Zeig auf den <b>Sensor</b>, mit dem Kilian <b>sieht</b>.", "auge", "Hinter dem Schirm sitzt eine Kamera."],
          ["Zeig auf einen <b>Sensor</b>, mit dem er <b>hört</b>.", "ohr", "In jedem Ohr steckt ein Mikrofon."],
          ["Zeig auf den <b>Aktor</b>, mit dem er <b>bellt</b>.", "schnauze", "Ein Lautsprecher gibt etwas aus, also ist er ein Aktor."],
          ["Zeig auf einen <b>Aktor</b>, der ihn <b>vorwärts</b> bringt.", "bein", "In den Beinen sitzen Motoren."],
          ["Wo steckt die <b>KI</b>?", "bauch", "Im Rechner. Von den Sensoren kommen Daten hinein, zu den Aktoren gehen Befehle hinaus."],
        ],
      } },
      { art: "film", titel: "Wenn Maschinen lernen lernen", min: 9, info: "Achtet darauf: Welche Beispiele für KI kommen vor? Bei welchem davon hättet ihr vorher gesagt, dass keine drinsteckt?", filme: [["Künstliche Intelligenz: Wenn Maschinen lernen lernen", "4NXPR_KSsEo", "7:48"]], von: "LOOKAUT, Wirtschaftskammer Österreich" },
      { art: "spiel", name: "ki-zeitstrahl", wort: "Geschichte", titel: "Was kam wann?", min: 6, info: "KI ist älter, als viele denken. Leg die Karten an die richtige Stelle.",
        daten: { start: [1997, "Deep Blue", "Ein Computer besiegt den Schachweltmeister."], karten: [
          [1950, "Turing-Test", "Alan Turing fragt: Können Maschinen denken?"],
          [1956, "Der Name", "Auf einer Tagung in den USA heißt es zum ersten Mal „künstliche Intelligenz“."],
          [1966, "ELIZA", "Ein Chatbot tut so, als würde er zuhören."],
          [2016, "AlphaGo", "Ein lernendes Programm schlägt einen der besten Go-Spieler."],
          [2022, "ChatGPT", "Ein Chatbot schreibt Texte zu fast jedem Thema."],
          [2024, "Zwei Nobelpreise", "In Physik und in Chemie geht es um KI."],
        ] },
      },
      { art: "paare", titel: "Fünf Gebiete", min: 3, paare: [["Sprachassistent", "„Stell den Wecker auf sechs!“"], ["Suchmaschine", "sortiert Milliarden Seiten nach deiner Frage"], ["Textgenerator", "entwirft eine Einladung zum Schulfest"], ["Bilderkennung", "findet auf einem Foto alle Dackel"], ["Data-Mining", "sucht in Kassenzetteln nach unbekannten Mustern"]],
        hilfe: ["Data-Mining heißt wörtlich: in Daten graben. Gesucht wird etwas, von dem man vorher nicht weiß, ob es da ist."],
      },
      { art: "ordnen", titel: "Wer setzt das ein?", min: 3, gruppen: ["Spiele", "Gesundheit", "Marktforschung"], dinge: [["Ein Gegner, der sich deinem Können anpasst", 0], ["Auffällige Stellen auf Röntgenbildern markieren", 1], ["Vorhersagen, welche Jacke im Herbst gefragt ist", 2], ["Eine Uhr, die vor Herzproblemen warnt", 1], ["Kundschaft in Gruppen einteilen", 2], ["Ein Programm, das jeden Schachprofi schlägt", 0]] },
      { art: "aufgaben", titel: "Schwach oder stark?", min: 4, info: "<b>Schwache KI</b> kann bestimmte Aufgaben, manche davon besser als jeder Mensch.<br><br><b>Starke KI</b> könnte alles lernen und verstehen, was ein Mensch kann. Es gibt sie bisher nicht.",
        aufgaben: [
          ["Ein Schachprogramm schlägt alle Menschen der Welt. Ist es eine starke KI?", ["ja, stärker geht es nicht", "*nein, es kann nur Schach"], "Stark heißt nicht, dass sie gut ist. Stark heißt, dass sie alles kann, was ein Mensch kann."],
          ["Ein Roboter im Kino verliebt sich, schmiedet Pläne und lernt nebenbei kochen. Was wäre das?", ["*eine starke KI, die es so nur im Film gibt", "eine schwache KI"], "Alles lernen und verstehen: Das wäre starke KI."],
          ["Welche Art von KI steckt in deinem Handy?", ["starke", "*schwache"], "Jede App kann ihre Aufgabe, mehr nicht."],
        ],
      },
      { art: "lies", titel: "Der falsche Schachautomat", min: 5, zusatz: "Für Schnelle", bild: B + "schachtuerke.svg", neben: true, alt: "Ein Schachautomat mit einer Puppe. Im Kasten darunter sitzt ein Mensch.",
        text: [
          "Im Jahr 1769 baute Wolfgang von Kempelen eine Puppe, die Schach spielte. Sie schlug fast alle und machte ganz Europa verrückt: eine denkende Maschine!",
          "Im Kasten saß ein Mensch. Erst hinter den Zahnrädern, dann bewegte er über Hebel den Arm der Puppe.",
          "Einer der Besitzer liegt in München begraben: Eugène de Beauharnais, der Stiefsohn Napoleons, in der Michaelskirche. 1854 verbrannte der Automat.",
          "<b>Und heute?</b> Auch hinter moderner KI steckt viel Handarbeit. Menschen beschriften Millionen von Bildern, damit ein Programm daraus lernen kann.",
        ],
      },
    ],
  },

  // ---------- 2: Dr. Ferenz weiß Bescheid ----------
  {
    titel: "Dr. Ferenz weiß Bescheid", bild: "bilder/informatik/i273-2.svg", figur: F + "inge.svg", info: "Wissensbasierte KI: Fakten, Regeln, Schlüsse",
    material: PC,
    start: "Kilian hustet Funken. Zum Glück hat Dr. Inge Ferenz heute Sprechstunde für Roboterhunde. Sie lernt nie etwas dazu, sie hat ein dickes Regelbuch.",
    schritte: [
      { art: "lies", titel: "Ein Buch voller Regeln", min: 4, bild: B + "expertensystem.svg", alt: "Fakten und Regeln führen zu einem Schluss. Aus Lampe blinkt rot und bellt leise folgt: Akku ist schwach, also drei Stunden laden.",
        text: [
          "Ein <b>Expertensystem</b> speichert, was Fachleute wissen: <b>Fakten</b> und <b>WENN-DANN-Regeln</b>. Daraus zieht es <b>Schlüsse</b>. Man nennt das <b>wissensbasierte KI</b>.",
          "Das berühmteste hieß MYCIN. Es entstand in den 1970er-Jahren in den USA und half mit rund 500 Regeln bei Infektionen. In einem Test war es so gut wie Fachleute. In einer Klinik eingesetzt wurde es trotzdem nie: Wer haftet, wenn es sich irrt?",
        ],
        hilfe: ["Dr. Inge Ferenz ist die Inferenz. So heißt das Fachwort für logisches Schließen."],
      },
      { art: "ki", titel: "In der Sprechstunde", min: 7, programm: "regeln", text: "<p>Drei Hunde warten. Sieh zu, wie Dr. Ferenz denkt: eine Regel nach der anderen.</p>",
        daten: { modus: "zeigen", regeln: REGELBUCH, patienten: [{ name: "Kilian", fakten: ["bellt ganz leise", "Lampe blinkt rot", "wedelt normal"] }, { name: "Schraubine", fakten: ["Pfote quietscht", "war in der Isar"] }, { name: "Lötlinde", fakten: ["ist verliebt", "bellt ganz leise"] }] },
        ziele: [
          { t: "Behandle <b>Kilian</b> und <b>Schraubine</b>.", wenn: w => w.behandelt.includes("Kilian") && w.behandelt.includes("Schraubine"), tipp: "Drück auf „Nachdenken“, bis unten eine Behandlung steht. Oben wechselst du den Hund." },
          { t: "Frag bei einem gelben oder grünen Kärtchen: <b>Warum?</b>", wenn: w => w.warum.length > 0, tipp: "Der Knopf steht neben jedem Schluss, den Dr. Ferenz selbst gezogen hat." },
          { t: "Was macht Dr. Ferenz bei <b>Lötlinde</b>?", frage: ["Sie rät einfach", "*Sie findet keine passende Regel", "Sie lernt eine neue Regel"], falsch: "Probier es aus: Lötlinde anklicken und nachdenken lassen." },
        ],
        loesung: w => { w.nimm(0); denke(w); w.fragWarum("Akku ist schwach"); w.nimm(1); denke(w); w.nimm(2); denke(w); },
        ende: "Ein Expertensystem kann jeden Schluss begründen. Das ist seine große Stärke.",
      },
      { art: "ki", titel: "Jetzt denkst du", min: 8, programm: "regeln", text: "<p>Dr. Ferenz macht Mittag. Du nimmst das Regelbuch.</p><p>Klick immer auf eine Regel, bei der <b>alle</b> Bedingungen links stehen.</p>",
        daten: { modus: "hand", regeln: REGELBUCH, patienten: [{ name: "Blechbert", fakten: ["eine Pfote steht still", "läuft im Kreis", "Lampe leuchtet grün"] }, { name: "Kabeline", fakten: ["Pfote quietscht", "Lampe blinkt rot", "war in der Isar", "bellt ganz leise"] }, { name: "Rostfried", fakten: ["Pfote quietscht", "Lampe blinkt rot"] }] },
        ziele: [
          { t: "Finde die Behandlung für <b>Blechbert</b>.", wenn: w => w.behandelt.includes("Blechbert"), tipp: "Zuerst Regel 4. Ihr Schluss steht dann links, und damit passt eine weitere Regel." },
          { t: "<b>Kabeline</b> braucht zwei Behandlungen.", wenn: w => w.behandelt.includes("Kabeline"), tipp: "Bei ihr passen fünf Regeln nacheinander. Erst wenn keine mehr passt, drückst du auf „Keine Regel passt mehr“." },
          { t: "Und <b>Rostfried</b>?", wenn: w => w.ohne.includes("Rostfried"), tipp: "UND heißt: Beide Bedingungen müssen stimmen. Schau, was bei ihm fehlt." },
        ],
        loesung: w => { [0, 1, 2].forEach(i => { w.nimm(i); schliesse(w); }); },
        ende: "Aus Schlüssen werden neue Fakten, und daraus folgt wieder etwas. So entstehen ganze Ketten.",
      },
      { art: "ordnen", titel: "Fakt, Regel oder Schluss?", min: 3, gruppen: ["Fakt", "Regel", "Schluss"], dinge: [["Kilian war heute in der Isar.", 0], ["Wenn es klingelt, bellt Bello.", 1], ["Also hat Kilian Wasser im Gelenk.", 2], ["Wenn der Akku schwach ist, muss Kilian laden.", 1], ["Die Lampe blinkt rot.", 0], ["Es hat geklingelt, also bellt Bello gleich.", 2]] },
      { art: "ki", titel: "Schreib ein Regelbuch", min: 12, programm: "regeln",
        text: "<p><b>Handbuch:</b> Sand in der Nase <b>und</b> niest Funken: Der Filter ist verstopft, aussaugen! Bellt Französisch: falsche Sprache, neu starten! Ohren hängen schief: Schraube ist locker, festziehen!</p>",
        daten: { modus: "bauen", patienten: [{ name: "Flocke", fakten: ["Sand in der Nase", "niest Funken"], soll: "Behandlung: aussaugen" }, { name: "Monsieur", fakten: ["bellt Französisch", "Sand in der Nase"], soll: "Behandlung: neu starten" }, { name: "Wackelohr", fakten: ["Ohren hängen schief"], soll: "Behandlung: Schraube festziehen" }, { name: "Sandy", fakten: ["Sand in der Nase"], soll: "" }],
          bausteine: { wenn: ["Sand in der Nase", "niest Funken", "bellt Französisch", "Ohren hängen schief"], dann: ["Filter ist verstopft", "falsche Sprache", "Schraube ist locker", "Behandlung: aussaugen", "Behandlung: neu starten", "Behandlung: Schraube festziehen"] } },
        ziele: [
          { t: "Übersetz das Handbuch in Regeln und drück auf <b>Testen</b>. Alle vier Hunde sollen stimmen.", wenn: w => w.getestet && w.richtig == 4, woran: w => (w.getestet ? `${w.richtig} von 4 Hunden stimmen.` : "Noch nicht getestet."), tipp: "Die erste Regel: WENN „Sand in der Nase“ UND „niest Funken“ DANN „Filter ist verstopft“. Die zweite fängt mit „Filter ist verstopft“ an." },
          { t: "Mindestens eine Regel knüpft an einen Schluss an.", wenn: w => w.regeln.some(r => r.wenn.some(x => w.regeln.some(y => y.dann == x))), tipp: "Wähl bei WENN etwas aus, das bei einer anderen Regel hinter DANN steht." },
        ],
        loesung: w => w.setzeRegeln([{ wenn: ["Sand in der Nase", "niest Funken"], dann: "Filter ist verstopft" }, { wenn: ["Filter ist verstopft"], dann: "Behandlung: aussaugen" }, { wenn: ["bellt Französisch"], dann: "falsche Sprache" }, { wenn: ["falsche Sprache"], dann: "Behandlung: neu starten" }, { wenn: ["Ohren hängen schief"], dann: "Schraube ist locker" }, { wenn: ["Schraube ist locker"], dann: "Behandlung: Schraube festziehen" }]),
        ende: "Sandy bekommt keine Behandlung. Genau richtig, denn Funken niest sie nicht.",
      },
      { art: "aufgaben", titel: "Logisch!", min: 6, info: "Das ganze Wissen:<br><br><b>Regel 1:</b> WENN es klingelt, DANN bellt Bello.<br><b>Regel 2:</b> WENN Bello bellt UND Kilian schläft, DANN wacht Kilian auf.<br><b>Regel 3:</b> WENN Kilian aufwacht, DANN sucht er sein Stöckchen.",
        aufgaben: [
          ["Es klingelt, und Kilian schläft. Was folgt am Ende?", ["nur: Bello bellt", "*Kilian sucht sein Stöckchen", "Das kann man nicht wissen"], "Regel 1, dann Regel 2, dann Regel 3: eine Kette aus drei Schlüssen."],
          ["Kilian ist wach, und es klingelt. Was folgt?", ["*Bello bellt, sonst nichts", "Kilian sucht sein Stöckchen", "Kilian wacht auf"], "Für Regel 2 müsste Kilian schlafen. Die Kette reißt nach Regel 1."],
          ["Bello bellt. Folgt daraus, dass es geklingelt hat?", ["ja", "*nein"], "Die Regel gilt nur in eine Richtung. Vielleicht kam auch die Katze vorbei."],
          ["Wie viele Regeln werden benutzt, wenn es klingelt und Kilian schläft?", "3|drei", "Alle drei, eine nach der anderen."],
        ],
      },
      { art: "ordnen", titel: "Stärke oder Schwäche?", min: 4, info: "Was spricht für ein Expertensystem, was dagegen?", gruppen: ["Stärke", "Schwäche"], dinge: [["Jeder Schluss lässt sich begründen.", 0], ["Jemand muss alle Regeln aufschreiben.", 1], ["Gleiche Fakten führen immer zum gleichen Schluss.", 0], ["Bei etwas Neuem fällt ihm nichts ein.", 1], ["Es braucht keine Trainingsdaten.", 0], ["Manches Wissen lässt sich kaum in Regeln fassen.", 1]],
        hilfe: ["Versuch einmal, eine Regel aufzuschreiben, woran man einen Dackel auf einem Foto erkennt. Dann weißt du, was mit der letzten Zeile gemeint ist."],
      },
      { art: "ki", titel: "Welche AG passt zu dir?", min: 15, zusatz: "Für Schnelle", programm: "regeln", frei: true, text: "<p>Bau ein eigenes Expertensystem, zum Beispiel: Welche AG passt zu wem? Welches Buch? Welche Pizza?</p><p>Tippe Bedingungen und Schlüsse selbst ein. Rechts probierst du es aus.</p>",
        daten: { modus: "bauen", frei: true, ziel: "", regeln: [{ wenn: ["mag Musik"], dann: "ist gern laut" }, { wenn: ["ist gern laut", "arbeitet gern im Team"], dann: "passt in die Schulband" }] },
        ziele: [{ t: "Dein System hat mindestens <b>fünf Regeln</b>.", wenn: w => w.regeln.filter(r => r.wenn.length && r.dann).length >= 5 }, { t: "Lass jemanden ankreuzen. Stimmt der Schluss?", frage: ["*ausprobiert", "noch nicht"] }],
        loesung: w => w.setzeRegeln([...w.regeln, { wenn: ["bewegt sich gern"], dann: "passt in die Sport-AG" }, { wenn: ["tüftelt gern"], dann: "mag Technik" }, { wenn: ["mag Technik", "arbeitet gern im Team"], dann: "passt in die Robotik-AG" }]),
      },
    ],
  },

  // ---------- 3: Professor Al Gorithmus rechnet voraus ----------
  {
    titel: "Der Professor rechnet voraus", bild: "bilder/informatik/i273-3.svg", figur: F + "gorithmus.svg", info: "Spielbaum, Suche, Rechentiefe",
    material: PC,
    start: "Im Hörsaal der Hundeschule steht ein Spielbrett mit neun Feldern. Professor Al Gorithmus, Königspudel, hat noch nie eine Partie verloren. Gelernt hat er das Spiel auch nie.",
    schritte: [
      { art: "lies", titel: "Bauernschach", min: 4, bild: B + "bauernschach.svg", alt: "Drei kleine Bretter. Ziehen geht ein Feld geradeaus, Schlagen schräg nach vorn. Gewonnen hat, wer die letzte Reihe erreicht.",
        text: [
          "Du spielst die Katzen und fängst an. <b>Gezogen</b> wird ein Feld geradeaus, wenn es frei ist. <b>Geschlagen</b> wird schräg nach vorn.",
          "<b>Gewonnen</b> hat, wer die letzte Reihe erreicht, alle Gegner schlägt oder dafür sorgt, dass der andere nicht mehr ziehen kann.",
          "Erfunden hat das Spiel 1962 Martin Gardner. Er wollte zeigen, dass auch ein Haufen Streichholzschachteln lernen kann. Mehr dazu nächste Stunde.",
        ],
      },
      { art: "ki", titel: "Gegen Kilian", min: 6, programm: "schach", text: "<p>Kilian hat noch nichts gelernt. Er zieht einfach irgendwas.</p>", daten: { gegner: "zufall" },
        ziele: [
          { t: "Gewinne <b>zwei</b> Partien.", wenn: w => w.siege >= 2, woran: w => `Bisher ${w.siege}.`, tipp: "Schlag, wann immer es geht. Und schau vor jedem Zug, ob Kilian dich danach schlagen kann." },
          { t: "Gewinne auf <b>zwei verschiedene Arten</b>.", wenn: w => w.arten.length >= 2, woran: w => `Geschafft: ${w.arten.map(a => ({ ziel: "letzte Reihe", alle: "alle geschlagen", fest: "eingesperrt" })[a]).join(", ") || "noch keine"}.`, tipp: "Die drei Arten stehen rechts neben dem Brett." },
        ],
        ende: "Ohne Plan hat Kilian keine Chance.",
      },
      { art: "ki", titel: "Gegen den Professor", min: 7, programm: "schach", text: "<p>Jetzt spielt Professor Al Gorithmus. Rechts siehst du in seinen Kopf.</p>", daten: { gegner: "professor", blick: true },
        ziele: [
          { t: "Spiel <b>drei</b> Partien gegen ihn.", wenn: w => w.gespielt >= 3, woran: w => `Bisher ${w.gespielt}.` },
          { t: "Warum gewinnst du nie?", frage: ["Er hat tausend Partien geübt", "*Er hat jeden möglichen Zug bis zum Ende durchgerechnet", "Er hat einfach Glück"], falsch: "Lies rechts die Karte „So denkt der Professor“." },
        ],
        ende: "Auf diesem kleinen Brett verliert immer, wer anfängt, wenn der andere keinen Fehler macht.",
      },
      { art: "lies", titel: "Der Spielbaum", min: 4, bild: B + "spielbaum.svg", alt: "Spielbaum: Der Hund hat drei Züge. Links gewinnt er bei jeder Antwort der Katze. In der Mitte und rechts findet die Katze einen Zug, mit dem sie gewinnt.",
        text: [
          "Jede Gabelung ist ein Zug. Ganz unten steht, wer gewinnt. Der Professor rechnet <b>von unten nach oben</b>:",
          "<b>Die Katze zieht:</b> Sie nimmt den Ast, auf dem sie gewinnt. In der Mitte und rechts gibt es so einen. <b>Der Hund zieht:</b> Er nimmt den Ast, auf dem die Katze nichts mehr retten kann. Das ist links.",
          "Diese Art zu denken heißt <b>Suche</b>. Der Professor hat kein Gefühl für das Spiel. Er schaut einfach alles nach.",
        ],
      },
      { art: "spiel", name: "ki-spielbaum", wort: "Training", titel: "Denk wie der Professor", min: 8, info: "Füll den Baum von unten nach oben aus. Beide spielen so gut wie möglich.",
        daten: { runden: [
          { baum: [["h", "k"], ["h", "h"]], satz: "Rechts kann die Katze machen, was sie will: Der Hund gewinnt." },
          { baum: [["k", "h"], ["h", "k"], ["k", "k"]], satz: "Auf jedem Ast findet die Katze einen Ausweg." },
          { baum: [[["h", "k"], ["k", "k"]], [["h", "k"], ["k", "h"]]], satz: "Drei Züge vorausgedacht. Der rechte Ast gewinnt sicher." },
        ] },
      },
      { art: "ki", titel: "Wie weit muss er schauen?", min: 9, programm: "schach", text: "<p>Das Brett ist jetzt eine Reihe länger. Mit dem Regler bestimmst du, wie viele Züge der Professor vorausrechnet.</p>", daten: { gegner: "professor", groesse: [3, 4], tiefe: 1, tiefeWahl: true, blick: true },
        ziele: [
          { t: "Besiege ihn, wenn er nur <b>1 oder 2 Züge</b> weit rechnet.", wenn: w => w.geschlagen[1] || w.geschlagen[2], tipp: "Steht rechts „noch unklar“, tappt er im Dunkeln. Bau eine Falle, die erst in ein paar Zügen zuschnappt." },
          { t: "Stell auf <b>bis zum Ende</b> und spiel eine Partie.", wenn: w => w.jeTiefe[0] > 0, tipp: "Den Regler ganz nach rechts schieben." },
          { t: "Was ändert sich, wenn er weiter vorausrechnet?", frage: ["Er spielt besser und hat weniger zu tun", "*Er spielt besser, muss aber viel mehr Stellungen ansehen", "Er spielt schlechter"], falsch: "Vergleich die Zahl der angesehenen Stellungen." },
        ],
      },
      { art: "aufgaben", titel: "Die Explosion", min: 7, info: "So viele Stellungen kann es geben:<br><br>3 × 3 Felder: <b>135</b><br>4 × 3 Felder: <b>1 128</b><br>4 × 4 Felder: <b>20 286</b><br>Schach: eine Zahl mit <b>45 Stellen</b>",
        stopp: "Sprecht kurz darüber: Ist der Professor intelligent? Oder rechnet er nur schnell?",
        aufgaben: [
          ["Von 3 × 3 auf 4 × 4 Felder: Wie viel mal so viele Stellungen sind das ungefähr?", ["etwa 15-mal", "*etwa 150-mal", "etwa 1500-mal"], "20 286 : 135 ≈ 150. Und das Brett hat nicht einmal doppelt so viele Felder."],
          ["1997 schlug der Computer Deep Blue den Schachweltmeister Garri Kasparow. Er prüfte 200 Millionen Stellungen in der Sekunde. Hätte er Schach damit bis zum Ende durchrechnen können?", ["ja, in etwa einem Jahr", "ja, in etwa 1000 Jahren", "*nein, dafür reicht nicht einmal das Alter des Universums"], "Eine Zahl mit 45 Stellen ist unvorstellbar groß. Deshalb rechnete auch Deep Blue nur einige Züge voraus und schätzte dann."],
          ["Was tut ein Schachprogramm, wenn es nicht bis zum Ende rechnen kann?", ["Es würfelt", "*Es rechnet einige Züge voraus und schätzt dann, wer besser steht", "Es gibt auf"], "Genau wie der Professor bei kleiner Rechentiefe, nur mit einer guten Schätzung statt „unklar“."],
          ["Lernt der Professor aus seinen Partien?", ["ja, er wird jedes Mal besser", "*nein, er rechnet jedes Mal neu"], "Alles, was er kann, steckt im Programm. Das ändert sich nächste Stunde."],
        ],
      },
      { art: "ki", titel: "Der Professor ist schlagbar", min: 10, zusatz: "Für Schnelle", programm: "schach", text: "<p>Auf einem Brett mit 4 × 3 Feldern gewinnt, wer anfängt. Also du, aber nur, wenn du <b>keinen einzigen Fehler</b> machst.</p>", daten: { gegner: "professor", groesse: [4, 3], blick: true },
        ziele: [{ t: "Besiege den Professor, obwohl er bis zum Ende rechnet.", wenn: w => w.siege >= 1, woran: w => `${w.gespielt} ${w.gespielt == 1 ? "Partie" : "Partien"} gespielt.`, tipp: "Nicht jeder erste Zug gewinnt. Schau rechts: Steht dort überall „verliert“, bist du auf dem richtigen Weg." }],
        ende: "Den Königspudel geschlagen! Das schafft in der Hundeschule sonst niemand.",
      },
    ],
  },

  // ---------- 4: Bello Nung hat Leckerli ----------
  {
    titel: "Bello Nung hat Leckerli", bild: "bilder/informatik/i273-4.svg", figur: F + "bello.svg", info: "Verstärkendes Lernen mit Belohnungen",
    material: PC,
    start: "Kilian hat kein Regelbuch und rechnet nichts voraus. Er hat Näpfe. Und Bello Nung hat ein Fass voller Leckerli. Mehr braucht man nicht, um den Professor zu schlagen.",
    schritte: [
      { art: "lies", titel: "Wie ein Hund lernt", min: 4, bild: B + "naepfe.svg", alt: "Drei Näpfe. Vorher liegen drei Leckerli in drei Farben darin. Nach einer Niederlage fehlt das blaue, nach einem Sieg liegt ein blaues mehr darin.",
        text: [
          "Zu jeder Stellung auf dem Brett hat Kilian einen Napf. Jede Farbe steht für einen Zug. Er greift <b>blind</b> hinein und macht den Zug, den er zieht.",
          "<b>Verloren?</b> Das letzte Leckerli kommt weg. <b>Gewonnen?</b> Es kommt eines dazu. Gute Züge werden so immer häufiger, schlechte verschwinden.",
          "Das heißt <b>verstärkendes Lernen</b>: Niemand sagt Kilian, welcher Zug richtig ist. Er merkt es nur am Ergebnis.",
        ],
      },
      { art: "ki", titel: "Erzieh ihn!", min: 14, programm: "schach", text: "<p>Spiel gegen Kilian. Nach jeder Partie nimmst du ihm ein Leckerli weg oder legst eines dazu.</p><p>Spiel ruhig so gut du kannst. Nur so lernt er.</p>", daten: { gegner: "naepfe", erziehen: "hand" },
        ziele: [
          { t: "Erzieh Kilian nach <b>acht</b> Partien.", wenn: w => w.erzogen >= 8, woran: w => `Bisher ${w.erzogen}.` },
          { t: "Kilian gewinnt <b>zweimal nacheinander</b>.", wenn: w => w.folge >= 2, tipp: "Nicht mit Absicht verlieren! Kilian soll lernen, echte Fehler zu vermeiden. Das dauert ungefähr zehn bis fünfzehn Partien." },
          { t: "Schau dir <b>alle Näpfe</b> an.", wenn: w => w.regal, tipp: "Der Knopf steht unten neben den bisherigen Partien." },
        ],
        ende: "Kein Regelbuch, keine Suche. Nur Näpfe und ein bisschen Geduld.",
      },
      { art: "aufgaben", titel: "Blick in den Napf", min: 5, aufgaben: [
        ["In einem Napf liegen 3 blaue und 1 orangefarbenes Leckerli. Mit welcher Wahrscheinlichkeit zieht Kilian Blau?", ["25 %", "50 %", "*75 %"], "3 von 4 Leckerli sind blau."],
        ["Kilian zieht Blau und verliert. Wie viele blaue liegen danach im Napf?", "2|zwei", "Eines kommt weg: 3 − 1 = 2"],
        ["Ein Napf ist ganz leer. Was bedeutet das?", ["Kilian hat Hunger", "*Jeder Zug in dieser Stellung hat zur Niederlage geführt", "Kilian war noch nie in dieser Stellung"], "Dann gibt er auf. Und der Zug, der ihn hierher gebracht hat, ist der nächste, der verschwindet."],
        ["Warum nimmt man das <b>letzte</b> Leckerli weg und nicht das erste?", ["*Der letzte Zug war am ehesten der Fehler", "Das letzte schmeckt am besten", "Das ist egal"], "Der Zug kurz vor der Niederlage war sicher schlecht. Ob es der erste auch war, weiß man noch nicht."],
      ] },
      { art: "ki", titel: "Nachttraining", min: 8, programm: "schach", text: "<p>Hunderte Partien von Hand? Viel zu langsam. Nachts träumt Kilian von Bauernschach, und da geht es schneller.</p>", daten: { gegner: "naepfe", training: true },
        ziele: [
          { t: "Lass ihn mindestens <b>200 Partien</b> üben.", wenn: w => w.trainiert >= 200, woran: w => `Bisher ${w.trainiert}.` },
          { t: "Warum steigt die Kurve zuerst schnell und später kaum noch?", frage: ["Kilian wird müde", "*Die schlechtesten Züge sind schnell aussortiert", "Die Katze wird schlechter"] },
          { t: "Spiel danach <b>zwei Partien</b> selbst gegen ihn.", wenn: w => w.trainiert >= 200 && w.gespielt >= 2, tipp: "Oben auf „Selbst gegen ihn spielen“ wechseln." },
        ],
        ende: "Falls du doch gewonnen hast: In dieser Stellung war er im Traum wohl selten.",
      },
      { art: "paare", titel: "So heißt das bei Profis", min: 3, paare: [["Agent", "Kilian, der etwas tut"], ["Umgebung", "das Spielbrett mit der Katze"], ["Zustand", "die Stellung, in der er gerade steckt"], ["Aktion", "ein Zug"], ["Belohnung", "das Leckerli am Ende"]] },
      { art: "lies", titel: "Vom Schuhkarton zum Weltmeister", min: 4,
        text: [
          `<div class="kg-drei"><div><b>1961: Streichhölzer.</b> Donald Michie in England hat keinen Computer zur Hand. Er nimmt 304 Streichholzschachteln mit bunten Perlen. Nach gut 200 Partien Tic-Tac-Toe ist der Schachtelturm kaum noch zu schlagen.</div><div><b>2016: AlphaGo.</b> Beim Brettspiel Go gibt es mehr Stellungen als Atome im Weltall. Durchrechnen geht nicht. AlphaGo lernt und schlägt den Profi Lee Sedol mit 4 zu 1.</div><div><b>2017: AlphaZero.</b> Dieses Programm kennt nur die Regeln. Es spielt gegen sich selbst und überholt nach wenigen Stunden das beste Schachprogramm seiner Zeit.</div></div>`,
          "Das Prinzip ist überall dasselbe wie bei Kilian: ausprobieren, Belohnung bekommen, besser werden.",
        ],
      },
      { art: "ordnen", titel: "Gelernt oder einprogrammiert?", min: 4, info: "Ganz ohne Programm geht auch das Lernen nicht.", gruppen: ["einprogrammiert", "gelernt"], dinge: [["welche Züge erlaubt sind", 0], ["welcher Zug in einer Stellung gut ist", 1], ["dass ein Sieg ein Leckerli bringt", 0], ["wie viele Leckerli gerade in einem Napf liegen", 1], ["dass er blind in den Napf greift", 0], ["dass er die Katze in der Mitte besser schlägt", 1]] },
      { art: "ki", titel: "Andere Erziehung", min: 10, zusatz: "Für Schnelle", programm: "schach", text: "<p>Muss man einen Hund auch bestrafen? Mach ein Experiment mit drei Kilians. Jeder wird anders erzogen.</p>", daten: { gegner: "naepfe", training: true, regelWahl: true },
        ziele: [
          { t: "Lass alle drei Kilians je <b>100 Partien</b> üben.", wenn: w => ["beides", "lob", "strafe"].every(r => (w.laeufe[r] || []).length >= 100), woran: w => `Geben und nehmen: ${(w.laeufe.beides || []).length}, nur geben: ${(w.laeufe.lob || []).length}, nur nehmen: ${(w.laeufe.strafe || []).length}` },
          { t: "Welcher lernt am <b>langsamsten</b>?", frage: ["geben und nehmen", "*nur geben", "nur nehmen"], falsch: "Vergleich die drei Kurven. Übe notfalls noch einmal 50 Partien." },
          { t: "Woran liegt das?", frage: ["*Schlechte Züge bleiben für immer im Napf", "Leckerli machen dick"] },
        ],
        loesung: w => ["beides", "lob", "strafe"].forEach(r => w.trainiere(100, "zufall", r)),
        ende: "Bei Näpfen stimmt das. Echte Hunde lernen mit Belohnung am besten und ohne Angst.",
      },
    ],
  },

  // ---------- 5: Hol das Stöckchen! ----------
  {
    titel: "Hol das Stöckchen!", bild: "bilder/informatik/i273-5.svg", figur: F + "bello.svg", info: "Belohnungen, Neugier und ihre Nebenwirkungen",
    material: PC,
    start: "Bello wirft das Stöckchen in den Garten. Kilian rennt los, in die Hecke, in die Pfütze, in die Hecke. Nach 80 Schritten ruft Bello ihn zurück. Morgen noch einmal.",
    schritte: [
      { art: "lies", titel: "Ein Kreislauf", min: 4, bild: B + "kreislauf.svg", alt: "Kilian, der Agent, macht einen Schritt in der Umgebung. Zurück kommen der neue Ort und eine Belohnung.",
        text: [
          "Kilian macht einen Schritt und bekommt Punkte: <b>+10</b> für das Stöckchen, <b>−3</b> für eine Pfütze und <b>−0,1</b> für jeden Schritt, denn Laufen kostet Kraft.",
          "Auf jedem Feld liegt ein <b>Zettel</b> mit vier Zahlen, für jede Richtung eine. Sie sagen, wie viele Punkte sich dort noch holen lassen. Nach jedem Schritt verbessert Kilian eine davon. Fachleute nennen das <b>Q-Lernen</b>.",
        ],
        hilfe: ["Zu Beginn steht auf allen Zetteln 0. Kilian weiß also nicht einmal, dass es ein Stöckchen gibt."],
      },
      { art: "ki", titel: "Der erste Ausflug", min: 9, programm: "garten", text: "<p>Schick Kilian los und sieh zu, wie sich der Garten verfärbt. Goldene Felder versprechen viele Punkte.</p>", daten: { karte: ["K..P..", ".#..#.", "...#..", ".P...S", "...#.."] },
        ziele: [
          { t: "Mach <b>einen</b> Ausflug und schau zu. Wie läuft er?", frage: ["auf dem kürzesten Weg", "*kreuz und quer, er probiert nur herum"], falsch: "Drück oben auf die 1 und schau ihm zu." },
          { t: "Lass ihn insgesamt mindestens <b>40</b> Ausflüge machen.", wenn: w => w.ausfluege >= 40, woran: w => `Bisher ${w.ausfluege}.` },
          { t: "Kilian zeigt den <b>kürzesten Weg</b>: 8 Schritte.", wenn: w => w.proben.some(p => p.ziel == "S" && p.schritte == 8), tipp: "Drück auf „Zeig, was du kannst!“. Ist der Weg noch zu lang, braucht er mehr Ausflüge." },
        ],
        loesung: w => { w.uebe(60); let n = 0; while (!(w.zeigeSofort().schritte == 8) && n++ < 10) w.uebe(20); },
        ende: "Zuerst lernt er die Felder neben dem Stöckchen. Von dort wandert das Wissen rückwärts bis zum Körbchen.",
      },
      { art: "aufgaben", titel: "Lies den Zettel", min: 6, aufgaben: [
        [`${zettel("1,2", "6,8", "−3", "0")}In welche Richtung geht Kilian, wenn er den besten Weg nimmt?`, ["nach oben", "*nach rechts", "nach unten", "nach links"], "6,8 ist die größte Zahl."],
        [`${zettel("1,2", "6,8", "−3", "0")}Was liegt wahrscheinlich direkt unter ihm?`, ["das Stöckchen", "*eine Pfütze", "eine Hecke"], "Die Zahl ist negativ. Dort hat er Punkte verloren."],
        [`${zettel("0", "0", "0", "0")}Was weiß Kilian über dieses Feld?`, ["Hier gibt es nichts zu holen", "*Gar nichts, er war noch nie hier", "Hier ist das Körbchen"], "Lauter Nullen heißt: noch nichts gelernt."],
        [`${zettel("5,1", "5,1", "2", "3,4")}Zwei Zahlen sind gleich groß. Was heißt das?`, ["Ein Fehler im Programm", "*Nach oben und nach rechts ist es gleich gut", "Kilian bleibt stehen"], "Oft führen zwei Wege gleich schnell zum Ziel."],
      ] },
      { art: "ki", titel: "Das Tor in der Hecke", min: 10, programm: "garten", text: "<p>Kilian muss um die lange Hecke herum. Dann öffnet der Gärtner ein Tor. Merkt Kilian das?</p><p><b>Neugier</b> heißt: So oft probiert er irgendeine Richtung, statt den besten Weg zu nehmen.</p>", daten: { karte: ["P.....", "K.....", "#T###.", "S.....", "...P.."], regler: ["neugier"] },
        ziele: [
          { t: "Üben, bis er den Weg außen herum kennt: <b>12 Schritte</b>.", wenn: w => w.proben.some(p => p.ziel == "S" && p.schritte == 12), tipp: "Etwa 60 Ausflüge, dann „Zeig, was du kannst!“." },
          { t: "Stell die Neugier auf <b>0 %</b>, öffne das Tor und übe <b>100</b> Ausflüge. Zeig, was er kann.", wenn: w => w.proben.some(p => p.offen && p.neugier == 0 && p.ausfluege >= 100), tipp: "Der Knopf mit dem Tor steht rechts." },
          { t: "Mit mehr Neugier findet er die <b>Abkürzung</b>: 4 Schritte.", wenn: w => w.proben.some(p => p.offen && p.schritte == 4 && p.ziel == "S"), tipp: "Stell die Neugier auf 30 bis 50 % und lass ihn noch einmal 100 Ausflüge machen." },
        ],
        loesung: w => { let n = 0; do w.uebe(60); while (w.zeigeSofort().schritte != 12 && n++ < 10); w.stell("neugier", 0); w.oeffne(); w.uebe(100); w.zeigeSofort(); w.stell("neugier", 0.5); n = 0; do w.uebe(100); while (w.zeigeSofort().schritte != 4 && n++ < 15); },
        ende: "Wer nie etwas Neues probiert, findet auch nie etwas Besseres. Wer nur probiert, kommt nie an. Die Mischung macht es.",
      },
      { art: "ki", titel: "Wurst statt Stöckchen", min: 8, programm: "garten", text: "<p>Bello meint es gut: Auf halbem Weg steht jetzt ein Napf mit Wurst, <b>3 Punkte</b> für jeden Besuch. Der Napf füllt sich sofort wieder.</p>", daten: { karte: ["K..#..", "..W...", ".#..#.", "....#.", "P.#..S"], lohn: { W: 3 }, lohnWahl: ["S", "W", "P"], kurve: false },
        ziele: [
          { t: "Übe <b>100</b> Ausflüge und lass es dir zeigen. Was macht Kilian?", frage: ["Er holt das Stöckchen", "*Er läuft um den Wurstnapf und holt das Stöckchen nie", "Er schläft ein"], falsch: "Erst üben, dann „Zeig, was du kannst!“." },
          { t: "Ändere die <b>Belohnungen</b>, bis er das Stöckchen holt.", wenn: w => w.proben.some(p => p.ziel == "S"), tipp: "Größere Belohnung für das Stöckchen hilft kaum: Er hat es ja nie gefunden. Was passiert, wenn die Wurst nichts mehr bringt? Danach wieder üben." },
        ],
        loesung: w => { w.uebe(100); w.zeigeSofort(); w.belohne("W", 0); let n = 0; do w.uebe(60); while (w.zeigeSofort().ziel != "S" && n++ < 10); },
        ende: "Kilian hat nichts falsch gemacht. Er hat genau das getan, was sich lohnt.",
      },
      { art: "lies", titel: "Das Boot, das nie ankam", min: 3,
        text: [
          "Im Jahr 2016 ließ die Firma OpenAI eine KI das Bootsrennen „CoastRunners“ spielen. Belohnt wurde sie für Punkte, nicht für das Ziel.",
          "Das Boot fand eine Bucht mit drei Zielen, die Punkte bringen und immer wieder auftauchen. Dort drehte es Kreise, rammte andere Boote und stand in Flammen. Das Rennen beendete es nie, und trotzdem holte es <b>20 Prozent mehr Punkte</b> als menschliche Spieler.",
          "<b>Merke:</b> Eine KI tut, was belohnt wird. Nicht das, was wir eigentlich meinen.",
        ],
      },
      { art: "aufgaben", titel: "Gut gemeint", min: 5, info: "Was könnte die KI lernen, wenn sie nur auf die Belohnung schaut?", stopp: "Sprecht darüber: Wofür wird der Algorithmus einer Video-App belohnt? Und was wäre euch lieber?",
        aufgaben: [
          ["Ein Putzroboter bekommt einen Punkt für jeden Krümel, den er aufsaugt.", ["Er saugt, bis alles sauber ist, und hört dann auf", "*Er kippt den Staub wieder aus und saugt ihn noch einmal auf"], "So gibt es unendlich viele Punkte. Besser wäre eine Belohnung für einen sauberen Boden."],
          ["Eine Video-App belohnt ihren Algorithmus für jede Minute, die du schaust.", ["*Er zeigt dir, was dich am längsten festhält", "Er zeigt dir, was für dich wichtig ist"], "Ob dir die Videos guttun, kommt in der Belohnung gar nicht vor."],
          ["Ein Nachhilfe-Programm bekommt einen Punkt für jede richtige Antwort.", ["*Es stellt nur noch ganz leichte Fragen", "Es erklärt besonders geduldig"], "Leichte Fragen bringen sicher Punkte. Gelernt hast du dabei nichts."],
        ],
      },
      { art: "ki", titel: "Dein Garten", min: 12, zusatz: "Für Schnelle", programm: "garten", frei: true, text: "<p>Bau einen Garten, der Kilian fordert: Umwege, Pfützen, eine Falle mit Wurst.</p><p>Probier auch <b>Lernrate</b> und <b>Weitblick</b>. Was passiert bei Weitblick 0?</p>", daten: { karte: ["K.....", "......", "......", "......", ".....S"], regler: ["neugier", "lernrate", "weitblick"], bauen: true, kurve: false },
        ziele: [{ t: "Kilian findet in deinem Garten zum Stöckchen.", wenn: w => w.proben.some(p => p.ziel == "S") }, { t: "Was heißt Weitblick 0 %?", frage: ["Kilian sieht nur noch große Belohnungen", "*Nur die nächste Belohnung zählt, das Stöckchen in der Ferne nicht"], falsch: "Stell ihn auf 0, lass Kilian alles neu lernen und schau dir die Felder an, die weit weg vom Stöckchen liegen." }],
        loesung: w => { let n = 0; do w.uebe(60); while (w.zeigeSofort().ziel != "S" && n++ < 10); },
      },
    ],
  },

  // ---------- 6: Wer klaut die Wurst? ----------
  {
    titel: "Wer klaut die Wurst?", bild: "bilder/informatik/i273-6.svg", figur: F + "lea.svg", info: "Überwachtes Lernen, Entscheidungsbaum",
    material: PC + ", Papier und Stift",
    start: "Am Grillplatz verschwinden Würste. Lea Bel hat acht Hunde beobachtet und jedem ein Etikett umgehängt: „klaut“ oder „brav“. Kilian soll daraus lernen, wem man nicht trauen darf.",
    schritte: [
      { art: "lies", titel: "Lernen mit Etikett", min: 4, bild: B + "lea-etiketten.svg", alt: "Lea Bel hängt drei Hunden Etiketten um: klaut, brav, brav.",
        text: [
          "Kilian bekommt <b>Beispiele</b>, bei denen die Antwort schon dabeisteht. Das Etikett heißt <b>Label</b>. Diese Art zu lernen heißt <b>überwachtes Lernen</b>.",
          "An jedem Hund sieht er <b>Merkmale</b>: Ohren, Schwanz, Fell, Beine, Flecken, Halsband. Gesucht ist ein Zusammenhang zwischen Merkmalen und Label, der auch bei <b>neuen</b> Hunden stimmt.",
        ],
      },
      { art: "lies", titel: "Ein Entscheidungsbaum", min: 4, bild: B + "gassibaum.svg", alt: "Entscheidungsbaum: Regnet es? Ja: Hast du einen Schirm? Nein: Ist es heißer als 30 Grad? Unten stehen die vier Ergebnisse.",
        text: [
          "Bei jedem Knoten steht eine Frage, unten an den <b>Blättern</b> die Antwort. Oben ist die <b>Wurzel</b>, denn in der Informatik wachsen Bäume nach unten.",
          "Man fängt oben an und folgt den Antworten, bis es nicht mehr weitergeht.",
        ],
      },
      { art: "aufgaben", titel: "Lies den Baum", min: 5, aufgaben: [
        [`${baumbild}Die Sonne scheint, es hat 33 Grad. Wann geht Kilian raus?`, ["lange Runde", "kurze Runde", "*erst am Abend"], "Regnet es? Nein. Heißer als 30 Grad? Ja."],
        [`${baumbild}Es regnet, und der Schirm ist weg. Was nun?`, ["lange Runde", "*kurze Runde", "erst am Abend"], "Regnet es? Ja. Schirm? Nein."],
        [`${baumbild}Es regnet bei 33 Grad. Welche Frage wird <b>nicht</b> gestellt?`, ["Regnet es?", "Hast du einen Schirm?", "*Ist es heißer als 30 Grad?"], "Nach „ja“ geht es links weiter. Die Temperatur kommt nur auf der rechten Seite vor."],
        [`${baumbild}Wie viele <b>Blätter</b> hat der Baum?`, "4|vier", "Ganz unten stehen vier Ergebnisse."],
      ] },
      { art: "ki", titel: "Bau einen Baum", min: 13, programm: "baum", text: "<p>Acht Hunde mit Label. Klick auf die Gruppe und stell ihr eine Frage. Dann teilt sie sich.</p><p>Ziel: In jeder Gruppe sind am Ende alle gleich.</p>", daten: { modus: "hand", testen: true },
        ziele: [
          { t: "Alle <b>acht</b> Hunde stehen richtig.", wenn: w => w.fragen > 0 && !w.falsch, woran: w => `${w.falsch} ${w.falsch == 1 ? "Hund steht" : "Hunde stehen"} noch falsch.`, tipp: "Eine Gruppe, die schon rein ist, brauchst du nicht weiter zu teilen. Mit × nimmst du eine Frage zurück." },
          { t: "<b>Teste</b> den Baum mit sechs neuen Hunden.", wenn: w => w.getestet > 0 },
          { t: "Mindestens <b>fünf</b> der neuen erkennt er richtig.", wenn: w => w.test && w.test.richtig >= 5, woran: w => (w.test ? `${w.test.richtig} von 6.` : "Noch nicht getestet."), tipp: "Überleg, was wirklich wichtig ist: Wer kommt überhaupt an den Grill? Und auf wen passt niemand auf?" },
        ],
        loesung: w => { w.teile("", "Lange Beine?"); w.teile("j", "Halsband?"); w.testen(); },
        ende: "Die neuen Hunde haben entschieden, ob dein Baum etwas taugt. Darum heißen sie Testdaten.",
      },
      { art: "paare", titel: "Fünf Fachwörter", min: 4, paare: [["Trainingsdaten", "die acht Hunde, aus denen du gelernt hast"], ["Testdaten", "sechs neue Hunde zum Überprüfen"], ["Merkmal", "etwas, das man messen oder sehen kann, zum Beispiel die Beine"], ["Label", "das Etikett mit der richtigen Antwort"], ["Vorhersage", "was der Baum bei einem neuen Hund sagt"]] },
      { art: "aufgaben", titel: "Kurz nachgedacht", min: 5, aufgaben: [
        ["Warum testet man nicht mit denselben acht Hunden?", ["Das dauert zu lang", "*Die kennt der Baum schon. Man wüsste nicht, ob er auch neue erkennt", "Die Hunde haben keine Zeit"], "Das wäre wie eine Schulaufgabe, bei der die Lösung vorher an der Tafel stand."],
        ["Zwei Hunde haben genau dieselben Merkmale. Einer klaut, einer ist brav. Kann ein Baum beide richtig einordnen?", ["ja, mit genug Fragen", "*nein, für den Baum sind sie gleich"], "Dann bräuchte man ein weiteres Merkmal, zum Beispiel, ob der Hund gerade Hunger hat."],
        ["Lea verschreibt sich und hängt einem braven Hund „klaut“ um. Was passiert?", ["Kilian merkt den Fehler", "*Kilian lernt den Fehler mit"], "Beim überwachten Lernen ist das Label die Wahrheit. Woher sollte Kilian wissen, dass es falsch ist?"],
      ] },
      { art: "auftrag", titel: "Baum aus Papier", min: 9, info: "Zu zweit, ganz ohne Computer.", liste: [
        "Sucht euch <b>acht Dinge</b> aus einem Thema aus, zum Beispiel Schulfächer, Sportarten oder Pausenbrote.",
        "Jede Person schreibt verdeckt auf, welche der acht sie <b>mag</b> und welche nicht. Das sind die Labels.",
        "Tauscht die Listen. Baut einen <b>Entscheidungsbaum</b> für den Geschmack der anderen Person, mit höchstens drei Fragen.",
        "<b>Testet:</b> Nennt zwei neue Dinge, die nicht auf der Liste stehen. Sagt euer Baum richtig voraus, ob sie gemocht werden?",
      ], hilfe: ["Gute Fragen teilen die Dinge in zwei Gruppen, zum Beispiel „Ist es draußen?“ oder „Braucht man dafür einen Ball?“.", "Beim Testen ruhig ehrlich sein. Wenn der Baum danebenliegt, habt ihr etwas gelernt."] },
      { art: "ki", titel: "Ein Baum, der durchfällt", min: 10, zusatz: "Für Schnelle", programm: "baum", text: "<p>Diesmal andersherum: Bau einen Baum, der bei den acht Trainingshunden <b>alles</b> richtig macht und beim Test trotzdem <b>durchfällt</b>.</p>", daten: { modus: "hand", testen: true },
        ziele: [{ t: "Training: 8 von 8. Test: höchstens 3 von 6.", wenn: w => !w.falsch && w.fragen > 0 && w.test && w.test.richtig <= 3, woran: w => `Im Training stehen ${w.falsch} falsch. ${w.test ? `Im Test stimmen ${w.test.richtig} von 6.` : "Noch nicht getestet."}`, tipp: "Fang mit einem Merkmal an, das mit Wurst nichts zu tun hat, zum Beispiel mit dem Fell oder den Ohren." }, { t: "Was lernst du daraus?", frage: ["*Mehrere Bäume passen zu den Trainingsdaten, aber nicht jeder hat etwas verstanden", "Der Test ist unfair"] }],
        loesung: w => { w.teile("", "Zotteliges Fell?"); w.teile("j", "Lange Beine?"); w.teile("n", "Halsband?"); w.testen(); },
        ende: "Zufällige Zusammenhänge sehen in kleinen Datenmengen schnell wie Regeln aus.",
      },
    ],
  },

  // ---------- 7: Astrid zieht Bäume groß ----------
  {
    titel: "Astrid zieht Bäume groß", bild: "bilder/informatik/i273-7.svg", figur: F + "astrid.svg", info: "Der Algorithmus für Entscheidungsbäume",
    material: PC,
    start: "Acht Hunde von Hand, das geht. Aber in München leben Zehntausende Hunde. Astrid Zweig, Foxterrierin und Baumgärtnerin, kennt ein Rezept, mit dem Bäume von allein wachsen.",
    schritte: [
      { art: "lies", titel: "Zählen statt raten", min: 4, 
        text: [
          "Kilian sieht einer Frage nicht an, ob sie klug ist. Aber er kann <b>zählen</b>. Das ist Astrids Rezept:",
          `<div class="kg-rezept"><div><b>1</b> Nimm eine Gruppe und probier <b>jede</b> mögliche Frage aus.</div><div><b>2</b> In jeder Teilgruppe gewinnt die Mehrheit. Zähl, wie viele Hunde dann falsch stehen: die <b>Fehler</b>.</div><div><b>3</b> Nimm die Frage mit den <b>wenigsten</b> Fehlern.</div><div><b>4</b> Mach mit jeder Teilgruppe genauso weiter.</div><div><b>5</b> Hör auf, wenn alle gleich sind oder der Baum tief genug ist.</div></div>`,
          "Kein Mensch muss dafür etwas über Hunde wissen. Das Rezept funktioniert genauso bei Wetterdaten oder Kreditkarten.",
        ],
        hilfe: ["Bei Gleichstand nimmt ein Computer die Frage, die am saubersten trennt. Dafür gibt es eigene Formeln, zum Beispiel den Gini-Wert."],
      },
      { art: "spiel", name: "ki-beste-frage", wort: "Training", titel: "Fehler zählen", min: 10, info: "Die Minderheit in jeder Gruppe sind die Fehler. Zähl sie aus beiden Gruppen zusammen.",
        daten: { runden: [{ hunde: ["Bazi", "Flori", "Resi", "Lumpi", "Zenta", "Mirl"], fragen: ["ohren", "halsband", "schwanz"] }, { hunde: ["Bazi", "Flori", "Resi", "Lumpi", "Zenta", "Schlawiner", "Mirl", "Gauner"], fragen: ["flecken", "beine", "halsband"] }] },
      },
      { art: "spiel", name: "reihe", wort: "Reihenfolge", titel: "Astrids Rezept", min: 3, daten: { dinge: ["Jede mögliche Frage ausprobieren", "Bei jeder Frage die Fehler zählen", "Die Frage mit den wenigsten Fehlern nehmen", "Die Gruppe teilen", "Mit jeder Teilgruppe von vorn beginnen"], fertig: "Ein Algorithmus wie aus dem Lehrbuch: Er ruft sich am Ende selbst wieder auf." } },
      { art: "ki", titel: "Du bist der Algorithmus", min: 7, programm: "baum", text: "<p>Halte dich stur an das Rezept: Nimm <b>immer</b> eine Frage mit den wenigsten Fehlern.</p>", daten: { modus: "zaehlen" },
        ziele: [
          { t: "Alle acht Hunde stehen richtig.", wenn: w => w.fragen > 0 && !w.falsch },
          { t: "Kein Umweg: Jede Frage war die beste.", halten: true, wenn: w => w.fragen > 0 && !w.falsch && !w.umwege, tipp: "War eine Frage nicht die beste, fang mit dem runden Pfeil oben rechts noch einmal an." },
        ],
        loesung: w => { w.teile("", "Halsband?"); w.teile("n", "Lange Beine?"); },
        ende: "Genau denselben Baum findet auch der Computer, nur in weniger als einer Tausendstelsekunde.",
      },
      { art: "ki", titel: "300 Hunde auf einen Streich", min: 8, programm: "baum", text: "<p>Jetzt arbeitet der Computer. Er kennt auch Alter und Gewicht und probiert dort jede Grenze aus.</p><p>Klick auf Fragen und Blätter, um mehr zu erfahren.</p>", daten: { modus: "automat", satz: "muenchen", training: 200, pruefung: 100, tiefe: 2, tiefeWahl: true },
        ziele: [
          { t: "Welche Frage steht an der <b>Wurzel</b>?", frage: ["Halsband?", "*Lange Beine?", "Alter?"], falsch: "Die Wurzel ist ganz oben." },
          { t: "Stell die Tiefe auf <b>3</b>.", wenn: w => w.probiert.includes(3) },
          { t: "Wie viel Prozent der <b>Testhunde</b> erkennt dieser Baum?", antwort: ["90"], falsch: "Tiefe 3 einstellen und rechts den Balken „Test“ ablesen." },
          { t: "Warum schafft er keine 100 %?", frage: ["Der Computer verrechnet sich", "*In echten Daten steckt auch Zufall: Mancher brave Hund klaut eben doch einmal"] },
        ],
        loesung: w => w.stellTiefe(3),
      },
      { art: "tabelle", titel: "Gibt es hitzefrei?", min: 6, info: "Sechs Tage an einer Schule. Zähl die Fehler, die nach jeder Frage übrig bleiben.",
        kopf: ["Tag", "über 27 Grad", "windig", "hitzefrei"],
        zeilen: [["Mo", "ja", "nein", "ja"], ["Di", "ja", "ja", "ja"], ["Mi", "nein", "nein", "nein"], ["Do", "ja", "nein", "ja"], ["Fr", "nein", "ja", "nein"], ["Mo", "ja", "ja", "nein"], ["<b>Fehler nach der Frage</b>", "[[1]]", "[[2]]", ""]],
        hilfe: ["Über 27 Grad, ja: Mo, Di, Do und noch einmal Mo. Dreimal hitzefrei, einmal nicht. Die Mehrheit gewinnt, also bleibt 1 Fehler. Bei „nein“ gab es nie hitzefrei, das ist kein Fehler.", "Windig, ja: Di hitzefrei, Fr und der zweite Mo nicht. Das ist 1 Fehler. Nicht windig: Mo und Do hitzefrei, Mi nicht. Noch 1 Fehler."],
      },
      { art: "luecke", titel: "In einem Satz", min: 4, text: "Der Algorithmus probiert alle möglichen [[Fragen]] aus und zählt bei jeder die [[Fehler]]. Er nimmt die mit den [[wenigsten]] und macht mit jeder [[Teilgruppe]] genauso weiter. Ob der Baum gut ist, zeigen erst die [[Testdaten]]." },
      { art: "ki", titel: "Dein eigener Baum", min: 15, zusatz: "Für Schnelle", programm: "baum", frei: true, text: "<p>Füttere Astrid mit eigenen Daten aus Excel. In die letzte Spalte gehört das Label.</p><p><b>Ideen:</b> Wetter und hitzefrei, Autos aus einem Quartett (schnell oder langsam), Tiere (Säugetier oder nicht).</p><p>Keine Namen und nichts Privates über andere!</p>", daten: { modus: "automat", satz: "muenchen", training: 200, pruefung: 100, tiefe: 3, tiefeWahl: true, eigene: true },
        ziele: [{ t: "Lies eine eigene Tabelle mit mindestens <b>zehn</b> Zeilen ein.", wenn: w => w.eigeneDaten >= 10, tipp: "Oben auf „Eigene Tabelle“. In Excel alles markieren, kopieren und hier einfügen." }, { t: "Ergibt die erste Frage für dich Sinn?", frage: ["*Ja", "*Nein, das war wohl Zufall"] }],
        loesung: w => w.einlesen("Beine\tFell\tkann fliegen\tGruppe\n4\tja\tnein\tSäugetier\n2\tnein\tja\tVogel\n4\tja\tnein\tSäugetier\n2\tnein\tja\tVogel\n2\tja\tja\tSäugetier\n0\tnein\tnein\tFisch\n0\tnein\tnein\tFisch\n2\tnein\tnein\tVogel\n4\tja\tnein\tSäugetier\n0\tnein\tnein\tFisch\n4\tja\tnein\tSäugetier"),
      },
    ],
  },
];
THEMEN.i273.hilfen = { F, B, PC };
}

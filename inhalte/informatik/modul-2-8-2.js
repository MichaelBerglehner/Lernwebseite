/* Informatik, Modul 2.8.2 Computeranimation, Klasse 10: „Filmpalast“. 14 Kacheln. In dieser Datei stehen die Kacheln 1 bis 8 zur
   Einzelbildanimation, die Kacheln 9 bis 14 mit den Schlüsselbildern stehen in modul-2-8-2-vektor.js.
   Grundlage: LehrplanPLUS Informationstechnologie, Realschule, Modul 2.8.2 (ca. 14 Stunden).

   Der Rahmen: Ein Baum voller Faultiere hat ein eigenes Kino. Der erste Film dauerte neunzig Minuten und zeigte ein Faultier, das ein
   Blatt kaut. Das Publikum dachte, der Projektor klemmt. In jeder Stunde kommt eines der vierzehn in Bewegung
   (js/geschichten/palast.js).
   Die Leute: Anni Mation (Animation), Regisseurin · Hek Tick (hektisch), Produzent und Kolibri · Stillfried · Flip Buch (Flipbook) ·
   Lou Ping (Looping) · Anne Halten (anhalten) · Cliff Hänger · Bühnhild (Bühne) · Tim Ing (Timing) · Tuschnelda (Tusch) ·
   Kay Frame (Keyframe) · Ela Stisch (elastisch) · Meta Morphose · Marion Ette (Marionette) · Intro Vert · Theo End (The End).

   Stunde 5 bis 8 sind das Projekt „Stop-Motion-Film“, es kann als praktischer Leistungsnachweis zählen. Thema und Bewertungsbogen
   liegen im privaten Repository „Leistungsnachweise“.

   Jede Kachel dauert etwa 45 Minuten. Alle Arten von Schritten erklärt README.md in diesem Ordner.
   Aufgaben im Trickstudio haben die art "trick", siehe js/trick/aufgabe.js. Kleine Animationen: werke-2-8-2.js.
   Spiele: js/werkzeuge/werkzeuge-2-8-2.js und -teil-2.js. Bilder: erzeuger/bilder-2-8-2.js. */
const TRICKHILFE = (() => {
  // Rechnen mit gezeichneten Blättern, damit die Ziele merken, ob etwas stimmt
  const voll = F => F.bilder.filter(b => b.s?.some(s => s.a != "weg")).length;
  const mitten = F => F.bilder.map(b => TRICK.kasten(b)).filter(Boolean);
  const weit = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  // der größte Sprung zwischen zwei Blättern, die nacheinander kommen
  const sprung = F => mitten(F).reduce((m, k, i, L) => (i ? Math.max(m, weit(k, L[i - 1])) : 0), 0);
  // Abstand vom letzten zum ersten Blatt, damit eine Schleife nicht ruckt
  const naht = F => (L => (L.length > 1 ? weit(L[0], L[L.length - 1]) : 999))(mitten(F));
  const fotos = F => F.bilder.filter(b => b.f).length;
  const pause = F => F.bilder.some(b => b.f && b.h >= 4);
  // Der Punkt eines Blatts, der am weitesten von der Schulter weg ist: die Hand
  const hand = (b, [x, y]) => {
    let [weitester, p] = [-1, null];
    for (const s of b?.s || [])
      for (let i = 0; i < s.p.length; i += 2) {
        const d = Math.hypot(s.p[i] - x, s.p[i + 1] - y);
        if (d > weitester) [weitester, p] = [d, [s.p[i], s.p[i + 1]]];
      }
    return p;
  };
  // Striche für die eingebauten Lösungen
  const arm = (x, y, w, lang) => ({ c: "#8a5a33", w: 22, a: "stift", p: [x, y, Math.round(x + Math.sin(w) * lang * 0.5 + 14), Math.round(y + Math.cos(w) * lang * 0.5), Math.round(x + Math.sin(w) * lang), Math.round(y + Math.cos(w) * lang)] }); // prettier-ignore
  const kreis = (x, y, b, h, c = "#d3261b") => ({ c, w: 5, a: "flaeche", p: Array.from({ length: 21 }, (_, i) => [Math.round(x + Math.cos(i / 3.18) * b), Math.round(y + Math.sin(i / 3.18) * h)]).flat() }); // prettier-ignore
  const blatt = (...s) => ({ f: "", h: 1, s });
  return { voll, mitten, sprung, naht, fotos, pause, hand, arm, kreis, blatt };
})();
{
const F = "bilder/figuren/";
const B = "bilder/palast/";
const TAB = "Tablet mit Stift oder Computer mit Maus";
const H = TRICKHILFE;
// Karten mit Bild: [Bild, Überschrift, Text]
const karten = (art, K) => `<div class="pq-karten ${art}">${K.map(([b, n, t]) => `<div>${b ? `<img src="${b}" alt="">` : ""}<b>${n}</b>${t}</div>`).join("")}</div>`;
const QR = `<details class="fw-handy"><summary>Lieber mit dem Handy?</summary><img src="${B}qr-trickstudio.svg" alt="QR-Code zum Trickstudio: herrberglehner.de/trickstudio.html#stopmotion"><p>Scannen, drehen, unter „Fertig“ das Projekt sichern und hier wieder öffnen.</p></details>`;

// Stunde 1: Stillfrieds Schulter auf dem Zeichenblatt
const SCHULTER = [486, 259];
// Stunde 2: Wo der Ball auf jedem der neun Blätter sein soll
const BALL = Array.from({ length: 9 }, (_, i) => [Math.round(110 + i * 92), Math.round(414 - 300 * 4 * (i / 8) * (1 - i / 8)), 44]);
const amZiel = (w, i) => (k => !!k && Math.hypot(k.x - BALL[i][0], k.y - BALL[i][1]) < 52)(TRICK.kasten(w.F.bilder[i]));

THEMEN.i282.kapitel = [
  // ---------- 1: Es bewegt sich was ----------
  {
    titel: "Es bewegt sich was", bild: "bilder/informatik/i282-1.svg", figur: F + "stillfried.svg", info: "Bildrate, Begriffe, erste Animation",
    material: TAB,
    start: "Im Filmpalast lief der erste Film. Er dauerte neunzig Minuten: Ein Faultier kaut ein Blatt. Nach einer Stunde ging jemand nach hinten und klopfte auf den Projektor. Er klemmte nicht.",
    schritte: [
      { art: "lies", titel: "Neunzig Minuten Blatt", min: 3, figur: " ",
        text: [
          karten("figuren fw-leute", [
            [F + "anni.svg", "Anni Mation", "ist die Regisseurin. Sie fand ihren Film spannend, vor allem das Ende: Da ist das Blatt weg."],
            [F + "hektick.svg", "Hek Tick", "zahlt alles. Seine Flügel schlagen achtzigmal in der Sekunde, und so stellt er sich auch Kino vor."],
            [F + "stillfried.svg", "Stillfried", "spielt die Hauptrolle. Er hat neunzig Minuten lang alles gegeben. Man hat es nur nicht gesehen."],
          ]),
          "Ab jetzt kommt Bewegung in den Baum. Du zeichnest ein <b>Daumenkino</b>, drehst in den Stunden 5 bis 8 einen eigenen <b>Stop-Motion-Film</b> und animierst danach mit <b>Schlüsselbildern</b>, so wie die Profis.",
        ],
        hilfe: ["Die Namen verraten, worum es in der Stunde geht: Flip Buch kommt von Flipbook, das ist Englisch für Daumenkino. Lies Lou Ping und Tim Ing laut."],
      },
      { art: "spiel", name: "pal-bildrate", wort: "Im Vorführraum", titel: "Hek Ticks Projektor", min: 8, info: "Ein Film besteht aus lauter stehenden Bildern. Wie schnell müssen sie wechseln, damit du Bewegung siehst?",
        daten: { werk: "testfilm", auftraege: [
          ["„Ein Spielfilm! Für die große Leinwand! Wie im echten <b>Kino</b>!“", 24, 24, "Genau 24. So laufen Kinofilme seit fast hundert Jahren."],
          ["„Und jetzt <b>Fernsehen</b>, wie bei uns in Europa. Da sind es ein kleines bisschen mehr als im Kino.“", 25, 25, "Richtig, 25 Bilder. Viele Sender zeigen heute sogar 50."],
          ["„Ein <b>Computerspiel</b>! Da muss es butterweich sein. Dreh auf, dreh auf!“", 50, 60, "Bei Spielen sind 60 Bilder üblich. Da merkt man sogar die Verzögerung, wenn es weniger sind."],
          ["„Und für dieses <b>Stop Motion</b>? Halb so viele wie im Kino, mehr schafft Anne nicht.“", 12, 12, "12 Bilder in der Sekunde. Es ruckelt ein wenig, und genau das gehört dazu."],
        ] },
      },
      { art: "lies", titel: "Warum man Bewegung sieht", min: 3, neben: true, bild: B + "leinwand-1.svg", alt: "Ein gezeichneter Ball hüpft auf einem Blatt Papier",
        text: [
          "Auf der Leinwand bewegt sich <b>nichts</b>. Da steht ein Bild, dann ein anderes, dann wieder eines. Die Bewegung entsteht erst in deinem <b>Gehirn</b>: Sind die Bilder ähnlich und wechseln sie schnell genug, setzt es sie zusammen.",
          "Ein einzelnes Bild heißt <b>Frame</b>. Die <b>Bildrate</b> sagt, wie viele davon in einer Sekunde kommen. Sie steht in <b>fps</b>, das heißt <i>frames per second</i>.",
          "<b>Animation</b> kommt vom lateinischen <i>animare</i>: beleben. Man macht lebendig, was sonst stillhält. Bei Stillfried ist das besonders viel Arbeit.",
        ],
        hilfe: ["Merke dir den Zusammenhang: mehr fps, also mehr Bilder in der Sekunde, heißt flüssiger. Aber auch mehr Arbeit und mehr Speicher."],
      },
      { art: "aufgaben", titel: "Wie viele Bilder?", min: 5, info: "Bilder = Bildrate × Sekunden",
        aufgaben: [
          ["Ein Trickfilm läuft mit 12 fps und dauert 20 Sekunden. Wie viele Bilder braucht er?", "240", "12 × 20 = 240 Bilder"],
          ["Flip hat 60 Blätter gezeichnet und blättert 12 davon in der Sekunde. Wie viele Sekunden dauert sein Daumenkino?", "5", "60 : 12 = 5 Sekunden"],
          ["Annis Film hatte 24 fps und dauerte 90 Minuten. Wie viele Bilder waren das?", "129600~129.600~129 600", "24 × 60 × 90 = 129 600 Bilder. Auf allen ist ein Blatt."],
          ["Du spielst 120 Bilder einmal mit 12 fps und einmal mit 24 fps ab. Was passiert?", ["Der Film wird heller", "*Mit 24 fps ist er schneller vorbei", "Mit 24 fps dauert er länger"], "120 : 12 = 10 Sekunden, aber 120 : 24 = nur 5 Sekunden."],
        ],
        hilfe: ["Stell dir die Bildrate als Päckchen vor: In jeder Sekunde wird ein Päckchen mit so vielen Bildern verbraucht.", "Minuten zuerst in Sekunden umrechnen: 90 Minuten sind 90 × 60 Sekunden."],
      },
      { art: "spiel", name: "pal-salat", wort: "Puzzle", titel: "Bildersalat", min: 6, info: "Hek Tick hat die Filmdose fallen lassen. Alle Bilder liegen durcheinander.",
        daten: { runden: [
          { werk: "huepf", zeiten: [0, 0.2, 0.4, 0.6, 0.8, 1], text: "Der Ball springt von <b>links nach rechts</b>.", gut: "Zack, drüben! Sechs Bilder, ein Sprung." },
          { werk: "winkt", zeiten: [0, 0.2, 0.4, 0.6, 0.8, 1], text: "Stillfried wacht auf und <b>hebt den Arm</b>.", gut: "Er hat gewunken. Im Baum spricht man noch wochenlang davon." },
          { werk: "ei", zeiten: [0, 0.2, 0.4, 0.8, 1, 1.2], fest: 1, text: "Aus dem Ei schlüpft jemand, mit dem <b>niemand rechnet</b>.", gut: "Ein Faultier mit Zylinder. Die Biologie hat Fragen." },
        ] },
      },
      { art: "lies", titel: "Zwei Wege zum Trickfilm", min: 4, figur: " ",
        text: [
          karten("bilder weiss", [
            [B + "leinwand-3.svg", "Einzelbildanimation", "Jemand macht <b>jedes Bild selbst</b>: zeichnen, fotografieren, hinlegen, fotografieren. Beispiele: Daumenkino, Stop Motion, GIF aus Fotos."],
            [B + "leinwand-4.svg", "Vektoranimation", "Jemand legt nur <b>wichtige Bilder</b> fest: Anfang, Mitte, Ende. Die Bilder dazwischen <b>rechnet der Computer</b>. Beispiele: Intros, Erklärfilme, Knöpfe in Apps."],
          ]),
          "Der erste Weg kann alles, was man fotografieren oder malen kann, kostet aber Zeit. Der zweite geht schneller, lässt sich leicht ändern und bleibt in jeder Größe scharf. Dafür sieht er glatter aus.",
        ],
        hilfe: ["Schau genau hin: Das linke Bild ruckelt, das rechte läuft weich. Auch daran erkennst du die beiden."],
      },
      { art: "ordnen", titel: "Welcher Weg war das?", min: 4, gruppen: ["Einzelbild", "Vektor"],
        dinge: [["Ein Film aus 300 Fotos von Knetfiguren", 0], ["Ein Logo fliegt herein und dreht sich dabei weich", 1], ["Ein Block mit 40 gezeichneten Blättern", 0], ["Zwei Schlüsselbilder, 48 berechnete Bilder", 1], ["Man kann die Farbe nachträglich für den ganzen Film ändern", 1], ["Wer eine Bewegung ändern will, muss neu fotografieren", 0], ["Die Datei beschreibt Formen mit Zahlen", 1], ["Jedes Bild darf völlig anders aussehen", 0]],
        hilfe: ["Frag dich: Hat ein Mensch jedes einzelne Bild gemacht? Dann ist es eine Einzelbildanimation."],
      },
      { art: "trick", titel: "Stillfried winkt", min: 11, programm: "daumenkino", text: "<p>Stillfrieds rechter Arm fehlt noch. Zeichne ihn, <b>auf jedem Blatt ein Stück höher</b>. Das vorige Blatt scheint durch.</p><p>Zu klein? Der Knopf mit den <b>vier Ecken</b> macht alles groß.</p>",
        daten: { film: "winken", vorlage: "winken", fps: 6, reiter: ["zeichnen", "film"] },
        ziele: [
          { t: "Zeichne auf <b>Blatt 1</b> einen Arm, der an der Schulter anfängt.", wenn: w => !!w.F.bilder[0]?.s?.some(s => s.p.some((x, i) => !(i % 2) && Math.hypot(x - SCHULTER[0], s.p[i + 1] - SCHULTER[1]) < 75)), tipp: "Nimm Braun und den dicken Stift. Die Schulter ist dort, wo auf der anderen Seite der Arm anfängt." },
          { t: "Drück auf <b>+ Leeres Blatt</b> und zeichne ihn noch dreimal, jedes Mal etwas höher.", woran: w => `${H.voll(w.F)} von 4 Blättern haben einen Arm.`,
            wenn: w => H.voll(w.F) >= 4 && w.F.bilder.filter(b => b.s?.length).every((b, i, L) => !i || (([p, q]) => p && q && Math.hypot(p[0] - q[0], p[1] - q[1]) > 18)([H.hand(b, SCHULTER), H.hand(L[i - 1], SCHULTER)])), tipp: "Der alte Arm scheint rot durch. Fang an derselben Schulter an und lass nur die Hand weiterwandern." },
          { t: "Drück auf <b>Abspielen</b>.", wenn: w => w.gespielt > 0 && H.voll(w.F) >= 4 },
          { t: "Stell unter dem Bild die <b>fps</b> höher, also die Bilder in der Sekunde. Was passiert?", frage: ["Stillfried bekommt mehr Arme", "*Er winkt schneller, und der Film ist kürzer", "Der Film wird länger"], falsch: "Es bleiben dieselben Blätter. Sie sind nur schneller vorbei." },
        ],
        loesung: w => { w.nimm({ fps: 6, vorlage: "winken", bilder: [0.5, 1.2, 1.9, 2.6].map(a => H.blatt(H.arm(...SCHULTER, a, 150))) }); w.gespielt = 1; },
        ende: "Stillfried hat gewunken. Der ganze Baum schaut ihn an. Er wird rot, glaubt man.",
      },
      { art: "trick", titel: "Was schlüpft da?", min: 15, zusatz: "Für Schnelle", programm: "daumenkino", text: "<p>Zwölf leere Blätter, ein Ei. Was kommt heraus? Je weniger man damit rechnet, desto besser.</p>",
        daten: { film: "ei" },
        ziele: [
          { t: "Zeichne mindestens <b>zehn</b> Blätter.", wenn: w => H.voll(w.F) >= 10, woran: w => `${H.voll(w.F)} von 10`, tipp: "Mit „+ Kopie“ musst du nicht jedes Mal das ganze Ei neu zeichnen." },
          { t: "Lass den Film einmal laufen.", wenn: w => w.gespielt > 0 && H.voll(w.F) >= 10 },
        ],
        loesung: w => { w.nimm({ bilder: Array.from({ length: 10 }, (_, i) => H.blatt(H.kreis(480, 330 - i * 9, 90, 120, "#ffc629"))) }); w.gespielt = 1; },
      },
    ],
  },

  // ---------- 2: Daumenkino ----------
  {
    titel: "Kino für Daumen", bild: "bilder/informatik/i282-2.svg", figur: F + "flip.svg", info: "Abstände, Zwiebelhaut, eigenes Daumenkino",
    material: TAB + ", auf Wunsch Papier und Klammer",
    start: "Flip Buch hat seine eigene Meinung zum Filmpalast. „Zu viel Technik“, sagt er und zieht einen kleinen Block aus der Tasche. „Hier. Kino. Passt in jede Achselhöhle.“",
    schritte: [
      { art: "lies", titel: "Kino ohne Steckdose", min: 3, neben: true, bild: B + "heft-bauen.svg", alt: "Aus gezeichneten Blättern wird ein Block mit Klammer",
        text: [
          "Ein Daumenkino ist ein kleiner Block. Auf jedem Blatt steht fast dasselbe Bild, nur ein winziges Stück weiter. Wer die Seiten mit dem Daumen durchlaufen lässt, sieht einen Film.",
          "Erfunden ist das schon lange: Am <b>18. März 1868</b> ließ der Drucker John Barnes Linnett aus Birmingham es patentieren. Er nannte es <b>Kineograph</b>, auf Deutsch ungefähr „Bewegungsschreiber“. Das erste richtige Kino kam fast dreißig Jahre später.",
          "Heute zeichnest du zuerst einen Ball, der springt. Danach dein eigenes Daumenkino, am Bildschirm oder auf Papier.",
        ],
      },
      { art: "spiel", name: "pal-abstand", wort: "Zieh die Bilder", titel: "Nah heißt langsam", min: 7, info: "Zwischen zwei Blättern vergeht immer gleich viel Zeit. Wie schnell etwas ist, steuerst du nur über den <b>Abstand</b>.",
        daten: { runden: [
          { art: "gleich", bild: "kiste", text: "Eine Kiste auf dem Fließband. Sie bewegt sich <b>immer gleich schnell</b>.", tipp: "Alle sechs Abstände müssen ungefähr gleich sein. Die Zahl liegt dann überall um 17.", gut: "So langweilig, so richtig. Gleiche Abstände, gleiches Tempo." },
          { art: "schneller", bild: "nuss", text: "Eine Kokosnuss fällt, hier von links nach rechts gezeichnet. Sie wird <b>immer schneller</b>.", tipp: "Am Anfang eng, am Ende weit. Jeder Abstand ist größer als der vorige.", gut: "Aua. Die Abstände wachsen, also wird sie schneller." },
          { art: "langsamer", bild: "ball", text: "Ein Ball rollt ins hohe Gras und <b>bleibt liegen</b>.", tipp: "Am Anfang weit, am Ende eng. Jeder Abstand ist kleiner als der vorige.", gut: "Er rollt aus. Gleiche Regel, nur andersherum." },
        ] },
      },
      { art: "lies", titel: "So arbeiten Profis", min: 3, neben: true, bild: B + "zwiebelhaut.svg", alt: "Auf dem Zeichenblatt scheinen die beiden vorigen Bälle blass durch",
        text: [
          "<b>Zwiebelhaut</b> (englisch <i>onion skin</i>): Das vorige Blatt scheint blass durch, wie bei dünnem Papier. So siehst du, wie weit du rücken musst.",
          "<b>Zwei Arten zu zeichnen:</b> Entweder Blatt für Blatt von vorn nach hinten. Oder du zeichnest zuerst <b>Anfang, Ende und die wichtigsten Stellen</b> und füllst dann die Lücken. So weißt du immer, wo du ankommst.",
          "<b>Nicht zu viel auf einmal:</b> Auf jedem Blatt soll sich nur wenig ändern. Springt etwas über die halbe Seite, kommt das Gehirn nicht mit.",
        ],
        hilfe: ["Im Programm stellst du die Zwiebelhaut unter „Durchscheinen“ ein. Rot ist das vorige Blatt, Blau das nächste."],
      },
      { art: "trick", titel: "Der springende Ball", min: 11, programm: "daumenkino", text: "<p>Die Übung, mit der fast alle Trickfilmleute anfangen: <b>neun Blätter, ein Sprung</b>. Der gestrichelte Kreis zeigt, wo der Ball auf diesem Blatt hingehört.</p>",
        daten: { film: "ball", vorlage: "boden", marken: BALL, reiter: ["zeichnen", "film"] },
        ziele: [
          { t: "Blatt 1: Der Ball ist gerade aufgeprallt. Zeichne ihn <b>platt</b>, breiter als hoch.", wenn: w => (k => !!k && amZiel(w, 0) && k.b > k.h * 1.2)(TRICK.kasten(w.F.bilder[0])), tipp: "Mit „Fläche“ wird aus deiner Linie eine gefüllte Form. Zeichne ein liegendes Ei in den Kreis." },
          { t: "Zeichne die Blätter <b>2 bis 9</b>. In der Luft ist der Ball rund.", wenn: w => BALL.every((_, i) => amZiel(w, i)), woran: w => (i => (i < 0 ? "" : `Blatt ${i + 1} fehlt noch oder liegt nicht im Kreis.`))(BALL.findIndex((_, i) => !amZiel(w, i))) },
          { t: "Spiel den Sprung ab.", wenn: w => w.gespielt > 0 && w.zahl() >= 9 },
          { t: "Wo liegen die Bälle am weitesten auseinander, wo ist er also am <b>schnellsten</b>?", frage: ["Ganz oben", "*Kurz über dem Boden", "Überall gleich"], falsch: "Schau auf die kleinen Punkte: Oben liegen sie dicht beieinander." },
        ],
        loesung: w => { w.nimm({ vorlage: "boden", bilder: BALL.map(([x, y], i) => H.blatt(i % 8 ? H.kreis(x, y, 42, 42) : H.kreis(x, y + 14, 54, 30))) }); w.gespielt = 1; },
        ende: "Oben hängt der Ball einen Moment in der Luft, unten rast er. Genau so macht es ein echter Ball.",
      },
      { art: "auftrag", titel: "Was wird es bei dir?", min: 3, info: "Entscheide dich schnell. Die beste Idee ist die, die in zwölf Blätter passt.", liste: [
        "<b>Verwandeln:</b> Aus einem Apfel wird ein Igel. Aus dem Igel wird eine Bürste.",
        "<b>Wachsen:</b> Ein Samen wird zur Blume. Die Blume niest.",
        "<b>Überraschen:</b> Ein Fisch schwimmt ruhig. Dann kommt ein größerer. Dann ein noch größerer.",
        "<b>Hüpfen:</b> Ein Strichmännchen springt über eine Kiste. Beim dritten Mal springt die Kiste.",
        "Oder etwas ganz Eigenes. Zeichne zuerst nur <b>Anfang</b> und <b>Ende</b> in Gedanken.",
      ] },
      { art: "trick", titel: "Dein Daumenkino", min: 15, programm: "daumenkino", text: "<p>Mindestens <b>zwölf Blätter</b>. Lieber auf Papier? Dann nimm 24 Zettel, rechts zeichnen, links klammern, und fotografiere sie nächste Stunde.</p>",
        daten: { projekt: "kino" },
        ziele: [
          { t: "<b>Zwölf Blätter</b> sind gezeichnet.", wenn: w => H.voll(w.F) >= 12, woran: w => `${H.voll(w.F)} von 12`, tipp: "„+ Kopie“ nimmt das letzte Blatt als Anfang. Dann änderst du nur, was sich bewegt." },
          { t: "Spiel es ab. Springt etwas? Dann zeichne dort ein Blatt <b>dazwischen</b>.", wenn: w => w.gespielt > 0 && H.voll(w.F) >= 12, tipp: "Geh auf das Blatt vor dem Sprung und drück auf „+ Kopie“. Stell „auch das nächste“ an, dann siehst du beide Nachbarn." },
          { t: "Sichere dein <b>Projekt</b> unter „Fertig“. Du brauchst es nächste Stunde.", wenn: w => !!w.fertig.projekt && H.voll(w.F) >= 12 },
        ],
        loesung: w => { w.nimm({ name: "Zwölf", bilder: Array.from({ length: 12 }, (_, i) => H.blatt(H.kreis(150 + i * 58, 300, 40, 40, "#1d7ca1"))) }); w.gespielt = 1; w.fertig.projekt = { groesse: 1 }; },
        ende: "Dein erster eigener Trickfilm! Unter „Fertig“ gibt es auch einen Druckbogen zum Ausschneiden.",
      },
      { art: "aufgaben", titel: "Was bleibt hängen?", min: 3,
        aufgaben: [
          ["Auf drei Blättern liegt eine Kugel ganz dicht nebeneinander, dann sehr weit auseinander. Was siehst du?", ["Sie wird größer", "*Erst kriecht sie, dann schießt sie los", "Sie bleibt stehen"], "Kleiner Abstand heißt langsam, großer Abstand heißt schnell."],
          ["Wozu ist die Zwiebelhaut gut?", ["*Man sieht beim Zeichnen das Blatt davor", "Sie macht die Datei kleiner", "Sie malt die Bilder dazwischen"], "Sie hilft nur beim Zeichnen. Im fertigen Film ist sie nicht zu sehen."],
        ] },
      { art: "auftrag", titel: "Zum Mitnehmen", min: 12, zusatz: "Für Schnelle", bild: B + "heft-bauen.svg", alt: "Blätter stapeln und klammern", liste: [
        "Öffne dein Daumenkino, geh auf „Fertig“ und drück auf <b>Zum Ausdrucken</b>.",
        "Druck den Bogen auf dickes Papier, am besten ab 120 Gramm.",
        "Schneide an den gestrichelten Linien, stapel nach den Nummern und klemm links eine Klammer fest.",
        "Lass jemanden blättern, der den Film noch nicht kennt. Versteht er die Geschichte?",
      ] },
    ],
  },

  // ---------- 3: Immer wieder von vorn ----------
  {
    titel: "Immer wieder von vorn", bild: "bilder/informatik/i282-3.svg", figur: F + "lou.svg", info: "Schleifen, GIF, Dateigröße, Rechte",
    material: TAB + ", dein Daumenkino",
    start: "Lou Ping dreht sich im Kreis. Seit Dienstag. „Wann hörst du auf?“, fragt Anni. Lou denkt nach. Sie dreht sich. Sie denkt nach. Sie dreht sich. Niemand weiß, ob sie die Frage gehört hat.",
    schritte: [
      { art: "spiel", name: "pal-schleife", wort: "Finde die Naht", titel: "Wo fängt ein Kreis an?", min: 8, info: "Eine <b>Endlosschleife</b> (englisch <i>loop</i>) läuft immer wieder von vorn. Perfekt ist sie, wenn niemand merkt, wo.",
        daten: { runden: [
          { werk: "pendel", bilder: 30, mind: 12, text: "Die Kugel soll <b>ewig pendeln</b>. Wo muss die Schleife aufhören?", gut: "Kein Ruck, nirgends. Nach 16 Bildern ist das Pendel wieder genau dort, wo es war." },
          { werk: "kreisel", bilder: 30, mind: 8, text: "Der Stern dreht sich. Achtung, er hat <b>fünf gleiche Zacken</b>. Da geht es viel kürzer als eine ganze Drehung.", gut: "Ein Fünftel Umdrehung genügt, weil danach alles wieder gleich aussieht. Das spart vier Fünftel der Datei." },
          { werk: "hebtwinkt", bilder: 34, mind: 7, text: "Lou hebt zuerst den Arm und winkt dann. In die Schleife gehört <b>nur das Winken</b>.", gut: "Das Heben wäre nur beim ersten Mal richtig gewesen. Deshalb fängt die Schleife später an." },
        ] },
      },
      { art: "lies", titel: "Der Dauerbrenner", min: 4, neben: true, bild: B + "leinwand-2.svg", alt: "Lou Ping dreht sich in einem gelben Reifen",
        text: [
          "Das bekannteste Format für kurze Schleifen ist das <b>GIF</b>. Die Firma CompuServe stellte es am 15. Juni <b>1987</b> vor, da gab es noch kein World Wide Web. Ewig im Kreis läuft es, seit ein Browser 1995 damit anfing.",
          karten("weiss", [
            ["", "Das kann es", "viele Bilder in einer Datei, läuft von selbst, geht überall auf, einzelne Flächen können durchsichtig sein"],
            ["", "Das kann es nicht", "höchstens <b>256 Farben</b> je Bild, <b>kein Ton</b>, schlecht für Fotos, schnell riesengroß"],
          ]),
          "Ein GIF merkt sich jedes Bild als Pixelgrafik. Es ist also immer das Ergebnis einer <b>Einzelbildanimation</b>, auch wenn vorher ein Computer gerechnet hat.",
        ],
        hilfe: ["GIF heißt Graphics Interchange Format, auf Deutsch ungefähr: Format zum Austauschen von Grafiken. Wie man es ausspricht, darüber streiten sich die Leute seit 1987."],
      },
      { art: "spiel", name: "pal-presse", wort: "Probier aus", titel: "Die GIF-Presse", min: 9, info: "Jede Einstellung wird <b>wirklich gerechnet</b>. Was macht die Datei klein, und was macht sie hässlich?",
        daten: { werk: "lousticker", auftraege: [
          { wer: "Hek Tick", text: "„Ein Sticker für den Chat! Höchstens <b>100 kB</b>, sonst lädt der ewig. Mindestens 160 Pixel breit, und ruckeln darf es ein bisschen.“", kb: 100, breite: 160, fps: 5, farben: 8, loesung: { b: 160, f: 32, t: 10 }, gut: "Winzig und sofort da. Hek Tick hat ihn schon elfmal verschickt." },
          { wer: "Anni Mation", text: "„Für unsere Webseite, bitte. Mindestens <b>320 Pixel</b> breit und 10 Bilder in der Sekunde, aber höchstens <b>300 kB</b>.“", kb: 300, breite: 320, fps: 10, farben: 16, loesung: { b: 320, f: 32, t: 10 }, gut: "Sieht gut aus und bremst die Seite nicht. Genau dieser Mittelweg ist die Kunst." },
          { wer: "Theo End", text: "„Für den Bildschirm in der Aula. <b>640 Pixel</b> breit, mindestens 20 Bilder und <b>64 Farben</b>. Die Größe ist fast egal, 3000 kB gehen.“", kb: 3000, breite: 640, fps: 20, farben: 64, loesung: { b: 640, f: 64, t: 20 }, gut: "Schön weich. Aber sieh dir die Zahl an: Ein paar Sekunden GIF können größer sein als ein ganzes Lied." },
        ] },
      },
      { art: "trick", titel: "Dein eigenes GIF", min: 10, programm: "daumenkino", text: "<p>Mach aus deinem Daumenkino eine <b>Endlosschleife</b>.</p>",
        daten: { projekt: "kino" },
        ziele: [
          { t: "Mindestens <b>sechs Blätter</b> sind da. Nicht mehr? Dann öffne unter „Fertig“ dein Projekt.", wenn: w => H.voll(w.F) >= 6, tipp: "Datei vergessen? Zeichne schnell sechs Blätter mit einem Ball, der hochfliegt." },
          { t: "Das letzte Blatt soll zum ersten passen. Markiere im Reiter „Film“ <b>alle</b> und drück auf <b>Hin und zurück</b>.", wenn: w => H.voll(w.F) >= 6 && H.naht(w.F) < 130, woran: () => "Vom letzten zum ersten Blatt springt es noch.", tipp: "Passt „Hin und zurück“ nicht zu deiner Geschichte? Dann zeichne ein paar Blätter, auf denen alles wieder an den Anfang wandert." },
          { t: "Speichere es unter „Fertig“ als <b>GIF</b>, höchstens 300 kB groß.", wenn: w => !!w.fertig.gif && w.fertig.gif.groesse < 300000, woran: w => (w.fertig.gif ? "Nimm eine kleinere Größe." : ""), tipp: "Neben dem Knopf „GIF“ stellst du die Größe ein." },
          { t: "Warum ist dein GIF so viel kleiner als Lous Sticker?", frage: ["Weil es langsamer läuft", "*Weil es weniger Farben hat und große Flächen gleich bleiben", "Weil es gezeichnet ist"], falsch: "Denk an die GIF-Presse: Welche drei Dinge machen ein GIF groß?" },
        ],
        loesung: w => { w.nimm({ bilder: [0, 1, 2, 3, 4, 5, 4, 3, 2, 1].map(i => H.blatt(H.kreis(200 + i * 100, 300, 40, 40, "#3aa01e"))) }); w.fertig.gif = { groesse: 20000, blob: new Blob([]) }; },
        ende: "Zieh die Datei in ein neues Browserfenster. Sie läuft. Und läuft. Und läuft.",
      },
      { art: "aufgaben", titel: "Darf ich das verschicken?", min: 7, info: "GIFs sind schnell gemacht und schnell geteilt. Für sie gelten dieselben Rechte wie für Fotos und Filme.",
        aufgaben: [
          ["Du machst aus deinem eigenen Daumenkino ein GIF und stellst es ins Netz.", ["*Erlaubt, es ist dein Werk", "Verboten, GIFs sind geschützt", "Nur mit Erlaubnis der Schule"], "Was du selbst gezeichnet hast, darfst du auch veröffentlichen."],
          ["Du filmst heimlich, wie Ben stolpert, und schickst es als GIF in die Klassengruppe.", ["Erlaubt, es ist ja lustig", "Erlaubt, wenn man ihn kaum erkennt", "*Verboten, Ben hat nicht zugestimmt"], "Jeder Mensch hat ein Recht am eigenen Bild. Ben entscheidet, nicht du. Auch in einer kleinen Gruppe."],
          ["Du schneidest drei Sekunden aus einem Kinofilm und lädst sie als GIF auf deine Seite.", ["*Ohne Erlaubnis meistens verboten", "Erlaubt, weil es unter zehn Sekunden sind", "Erlaubt, weil GIFs keinen Ton haben"], "Auch kurze Ausschnitte sind geschützt, eine Zehn-Sekunden-Regel gibt es nicht. Ausnahmen gelten zum Beispiel für Parodien, und darüber streiten sogar Gerichte."],
          ["Du baust ein GIF aus Fotos, bei denen „CC BY“ steht.", ["Verboten", "*Erlaubt, wenn du den Namen und die Lizenz nennst", "Erlaubt, ohne etwas dazuzuschreiben"], "CC BY heißt: benutzen und verändern ja, aber den Namen nennen."],
        ],
        hilfe: ["Zwei Fragen helfen fast immer: Wer hat es gemacht? Und wer ist darauf zu sehen? Beide müssen einverstanden sein."],
        stopp: "Sammelt gemeinsam: Was würdet ihr selbst nicht als GIF im Klassenchat sehen wollen?",
      },
      { art: "schloesser", titel: "Lous Rundenzähler", min: 5,
        aufgaben: [
          ["Wie heißt „Endlosschleife“ auf Englisch?", "loop~looping~der loop", "Der Loop. Davon hat Lou Ping ihren Namen."],
          ["Wie viele Farben kann ein Bild in einem GIF höchstens haben?", "256", "Das sind 8 Bit: 2⁸ = 256."],
          ["Ein Propeller hat drei gleiche Flügel. Um wie viel Grad muss er sich in der Schleife drehen?", "120~120°~120 grad", "360° : 3 = 120°. Danach sieht er wieder aus wie am Anfang."],
          ["Du halbierst Breite und Höhe eines GIFs. Auf welchen Bruchteil sinkt die Zahl der Pixel?", ["auf die Hälfte", "*auf ein Viertel", "auf ein Achtel"], "½ × ½ = ¼"],
        ], ende: "Vier Runden geschafft. Lou ist bei Runde 48 211." },
      { art: "trick", titel: "Sticker-Werkstatt", min: 12, zusatz: "Für Schnelle", programm: "daumenkino", text: "<p>Ein Sticker für die Klasse: ein Symbol, das <b>ohne Worte</b> etwas sagt. „Gut gemacht“, „Bin müde“, „Pause!“</p>",
        daten: { film: "sticker", fps: 8 },
        ziele: [
          { t: "Zeichne vier bis zehn Blätter mit <b>höchstens drei Farben</b>.", wenn: w => H.voll(w.F) >= 4 && new Set(w.F.bilder.flatMap(b => (b.s || []).filter(s => s.a != "weg").map(s => s.c))).size <= 3 },
          { t: "Mach eine saubere Schleife daraus und speichere das GIF.", wenn: w => !!w.fertig.gif && H.naht(w.F) < 130 },
        ],
        loesung: w => { w.nimm({ fps: 8, bilder: [0, 1, 2, 1].map(i => H.blatt(H.kreis(480, 300 - i * 50, 90, 90, "#ffc629"))) }); w.fertig.gif = { groesse: 9000, blob: new Blob([]) }; },
      },
    ],
  },

  // ---------- 4: Weiter. Stopp. Weiter. ----------
  {
    titel: "Weiter. Stopp. Weiter.", bild: "bilder/informatik/i282-4.svg", figur: F + "anne.svg", info: "Stop Motion: Technik, Planung, Testdreh",
    material: "Tablet oder Handy mit Kamera, kleine Gegenstände, Klebeband",
    start: "„Und … STOPP!“ Anne Halten hebt die Hand. Alle erstarren. Bei Faultieren sieht man den Unterschied kaum, aber Anne ist zufrieden. „Jetzt einen Zentimeter nach links. Und … STOPP!“",
    schritte: [
      { art: "lies", titel: "Lebendig durch Stillhalten", min: 4, figur: " ",
        text: [
          "Bei <b>Stop Motion</b> steht eine echte Sache vor der Kamera. Foto. Ein winziges Stück weiterschieben. Foto. Spielt man die Fotos schnell ab, bewegt sich das Ding von allein.",
          karten("bilder", [
            [B + "technik-knete.svg", "Knete", "verformt sich in alles. Dünne Beine brauchen innen einen Draht."],
            [B + "technik-lege.svg", "Legetrick", "Flache Teile aus Papier, Kamera von oben. Nichts fällt um."],
            [B + "technik-bau.svg", "Bausteine", "stehen von selbst und lassen sich genau versetzen."],
            [B + "technik-pixi.svg", "Pixilation", "Menschen sind die Puppen. So kann jemand im Sitzen über den Boden fahren."],
          ]),
          "Mit Legetrick aus schwarzem Papier entstand in Deutschland „Die Abenteuer des Prinzen Achmed“ von <b>Lotte Reiniger</b>. Drei Jahre hat sie daran gearbeitet, 1926 war Premiere in Berlin. Es ist der älteste Trickfilm in Spielfilmlänge, den es heute noch gibt.",
        ],
        hilfe: ["Stop Motion ist die Kurzform von stop-motion photography: Man hält die Bewegung an, um ein Foto zu machen."],
      },
      { art: "spiel", name: "pal-set", wort: "Such die Fehler", titel: "Pannen am Set", min: 6, info: "So sollte niemand drehen. <b>Sieben Dinge</b> verderben diesen Film.",
        daten: { bild: B + "set-pannen.svg", alt: "Eine Knetfigur vor einem Hintergrund, daneben ein Handy, eine Lampe und viel Durcheinander", stellen: [
          [112, 318, 62, "Wackelige Kamera", "Das Handy lehnt an einer Tasse. Beim ersten Tippen verrutscht das Bild."],
          [176, 268, 24, "Akku fast leer", "Mitten im Dreh geht das Gerät aus. Vorher laden und „Nicht stören“ einschalten."],
          [262, 318, 50, "Jemand stößt an den Tisch", "Hek Tick flattert auf der Tischkante. Jedes Wackeln sieht man später im Film."],
          [324, 220, 60, "Regal im Bild", "Der Hintergrund ist zu schmal. Man sieht, dass alles im Zimmer spielt."],
          [438, 110, 60, "Kabel hängt ins Bild", "Was nicht zur Geschichte gehört, muss weg. Schau vor dem ersten Foto an alle vier Ränder."],
          [570, 285, 66, "Hand im Foto", "Erst Hand weg, dann Foto. Am besten sagt jemand laut „frei!“."],
          [680, 92, 84, "Sonne am Fenster", "Das Tageslicht ändert sich ständig, dann flackert der Film. Vorhang zu, Lampe an."],
        ] },
      },
      { art: "aufgaben", titel: "Schaffen wir das?", min: 5, info: "Stop Motion ist Rechnen mit Geduld.",
        aufgaben: [
          ["Euer Film soll 20 Sekunden dauern, mit 8 Bildern in der Sekunde. Wie viele Fotos sind das?", "160", "20 × 8 = 160 Fotos"],
          ["Ihr schafft 4 Fotos in der Minute. Wie viele Minuten dreht ihr für 160 Fotos?", "40", "160 : 4 = 40 Minuten, fast eine ganze Schulstunde."],
          ["Profis nehmen 24 Bilder in der Sekunde, fotografieren aber oft „auf Zweier“: Jedes Foto steht zwei Bilder lang. Wie viele Fotos brauchen sie für eine Sekunde?", "12", "24 : 2 = 12 Fotos. Das spart die halbe Arbeit, und man merkt es kaum."],
          ["Wie viel fertigen Film schafft eine Person in einem großen Studio ungefähr an einem ganzen Tag?", ["*zwei bis drei Sekunden", "zwei bis drei Minuten", "eine halbe Stunde"], "Zwei bis drei Sekunden. Dafür ist jedes Haar am richtigen Platz."],
        ] },
      { art: "trick", titel: "Übung am Schneidetisch", min: 8, programm: "stopmotion", text: "<p>Bevor ihr selbst dreht, lernst du das Studio mit <b>zwölf Übungsfotos</b> kennen: Ein Radiergummi ist auf der Flucht.</p>",
        daten: { film: "gummi", probe: true, reiter: ["foto", "film"] },
        ziele: [
          { t: "Drück auf <b>Übungsfotos nehmen</b>.", wenn: w => w.zahl() >= 11 },
          { t: "Auf einem Foto ist eine <b>Hand</b>. Lösche es im Reiter „Film“.", wenn: w => w.zahl() >= 11 && !!TRICKSTAND.handfoto && !w.F.bilder.some(b => b.f == TRICKSTAND.handfoto), tipp: "Klick unten im Filmstreifen auf das Bild mit der Hand und dann auf „Löschen“." },
          { t: "Der Radiergummi soll am Ende <b>ausruhen</b>: Lass das letzte Bild mindestens 8 Takte stehen.", wenn: w => w.F.bilder[w.zahl() - 1]?.h >= 8, tipp: "Letztes Bild markieren, dann mehrmals auf „länger +“." },
          { t: "Spiel den Film ab.", wenn: w => w.gespielt > 0 && w.zahl() >= 11 },
          { t: "Was heißt „8×“ auf einem Bild im Filmstreifen?", frage: ["Es gibt acht Fotos davon", "*Dasselbe Foto steht acht Takte lang", "Es ist achtmal so groß"] },
        ],
        loesung: async w => { const L = await TRICKSTAND.probe(); w.nimm({ bilder: L.filter((_, i) => i != 5).map((f, i) => ({ f, h: i == 10 ? 8 : 1 })) }); w.gespielt = 1; },
        ende: "Mehr braucht es nicht: aufnehmen, aufräumen, Pausen setzen.",
      },
      { art: "trick", titel: "Testdreh", min: 16, programm: "stopmotion", text: `<p>Jetzt ihr, zu zweit oder zu dritt: Ein Gegenstand aus dem Mäppchen <b>wandert über den Tisch</b>. Eine Person bewegt, eine fotografiert, eine ruft „frei!“.</p>${QR}`,
        daten: { film: "test", fps: 8, probe: false },
        ziele: [
          { t: "Kamera befestigen, Rand mit <b>Klebeband</b> markieren, Licht an. Steht alles fest?", frage: ["*Steht und wackelt nicht", "Noch nicht"], tipp: "Ein Stapel Bücher mit dem Tablet in der Mitte hält gut. Für den Legetrick liegt es auf zwei Kisten und schaut nach unten." },
          { t: "Macht mindestens <b>16 Fotos</b>. Schaut auf die Uhr, wenn ihr anfangt!", wenn: w => H.fotos(w.F) >= 16, woran: w => `${H.fotos(w.F)} von 16`, tipp: "Auf einem anderen Gerät gedreht? Dort unter „Fertig“ das Projekt sichern und hier öffnen. Die Zwiebelhaut zeigt euch, wie weit ihr gerückt seid." },
          { t: "Abspielen. Und gleich noch einmal.", wenn: w => w.gespielt > 0 && H.fotos(w.F) >= 16 },
          { t: "Wie viele Fotos habt ihr <b>in der Minute</b> geschafft? Die Zahl braucht ihr nächste Stunde.", frage: ["*Ausgerechnet und aufgeschrieben", "Uhr vergessen"], falsch: "Macht schnell noch einmal acht Fotos und stoppt die Zeit." },
        ],
        loesung: async w => { const L = await TRICKSTAND.probe(); w.nimm({ fps: 8, bilder: [...L, ...L.slice(0, 4)].map(f => ({ f, h: 1 })) }); w.gespielt = 1; },
        ende: "Ab jetzt wisst ihr, wie viel Film in eine Stunde passt.",
      },
      { art: "frei", titel: "Was war los?", min: 5, zwei: true, wort: "Im Team", felder: [
        ["Das hat in unserem Film gewackelt oder geflackert:", "Das Tablet ist bei jedem Foto ein bisschen gekippt. Außerdem war einmal kurz die Sonne da."],
        ["Das machen wir beim richtigen Film anders:", "Wir klemmen das Tablet zwischen Bücher und benutzen den Selbstauslöser. Dann berührt es niemand."],
      ] },
      { art: "auftrag", titel: "Stopptrick", min: 12, zusatz: "Für Schnelle", info: "Der älteste Trick im Kino: Kamera anhalten, etwas ändern, weiterdrehen.", liste: [
        "Legt eine Münze auf den Tisch und deckt sie mit einem Becher zu. Foto.",
        "Becher hoch, Münze weg, Becher zurück. Kein Foto!",
        "Becher hochheben, Bild für Bild. Die Münze ist verschwunden.",
        "Was könnt ihr noch verschwinden oder auftauchen lassen? Denkt euch eine zweite Szene aus.",
      ] },
    ],
  },

  // ---------- 5: Und dann … ----------
  {
    titel: "Und dann …", bild: "bilder/informatik/i282-5.svg", figur: F + "cliff.svg", info: "Filmprojekt, Teil 1: Idee und Storyboard",
    material: "Tablet mit Stift oder Computer, zu zweit oder zu dritt",
    start: "Cliff Hänger hängt an einer Hand über dem Abgrund. Unter ihm: nichts. Über ihm: ein Ast, der knackt. Er holt tief Luft und sagt: … Ach so. Das steht im Storyboard. Hat jemand eines gemacht?",
    schritte: [
      { art: "lies", titel: "Euer Film", min: 4, figur: F + "anni-ruft.svg",
        text: [
          "In den nächsten vier Stunden dreht ihr zu zweit oder zu dritt einen <b>Stop-Motion-Film von 15 bis 30 Sekunden</b>. Mit Geschichte, Ton, Vorspann und Abspann.",
          karten("weiss", [
            ["", "Stunde 5: Planen", "Idee, Geschichte in sechs Bildern, Storyboard"],
            ["", "Stunde 6: Aufbauen", "Kulisse, Set-Check, erster Dreh"],
            ["", "Stunde 7: Drehen", "zweiter Dreh, schneiden, Pausen setzen"],
            ["", "Stunde 8: Vertonen", "Ton, Titel, Abgabe"],
          ]),
          "<b>Abgeben:</b> den Film, die Projektdatei und eure Trickmappe. Geachtet wird auf eine verständliche Geschichte, ruhige Kamera, gleichmäßige Bewegung, passenden Ton und darauf, ob Planung und Film zusammenpassen.",
        ],
        hilfe: ["Ob es ein vorgegebenes Thema gibt und was für die Note zählt, sagt euch eure Lehrkraft.", "Wer fehlt, kann von zu Hause am Storyboard oder am Ton mitarbeiten. Dafür braucht ihr nur die Dateien."],
      },
      { art: "spiel", name: "pal-ideen", wort: "Im Team", titel: "Der Ideenautomat", min: 5, info: "Gute Trickfilme brauchen nur drei Dinge: <b>jemanden</b>, der etwas <b>will</b>, und etwas, das <b>dazwischenkommt</b>.",
        daten: { namen: ["Wer?", "Will was?", "Aber dann …"], walzen: [
          ["ein Radiergummi", "eine Büroklammer", "ein Apfel", "ein Turnschuh", "ein Textmarker", "eine halbe Breze", "ein Schlüssel ohne Schloss", "eine Knetkugel", "ein einzelner Handschuh", "eine Zahnbürste"],
          ["will ans andere Ende des Tisches", "sucht jemanden zum Spielen", "möchte endlich fliegen", "will unbedingt allein sein", "möchte auf den Olympiaturm", "will berühmt werden", "sucht den anderen Handschuh", "möchte ans Meer", "will heute nicht arbeiten", "möchte tanzen lernen"],
          ["rollt ein Spitzer in den Weg", "kommt ein Windstoß", "wird es dunkel", "taucht ein Doppelgänger auf", "hat der Mülleimer Hunger", "klebt etwas fest", "fängt es an zu regnen", "ist plötzlich alles riesig", "hört die Musik nicht mehr auf", "klingelt der Wecker"],
        ] },
      },
      { art: "trickmappe", titel: "Eure Idee", min: 9, mappe: "idee", text: "<p>Eure <b>Trickmappe</b> begleitet euch bis zur Abgabe. Haltet fest, wer was will und was dazwischenkommt.</p>",
        hilfe: ["Prüft eure Idee: Haben wir alles, was man dafür braucht? Kommt sie mit zwei Figuren aus? Versteht man sie ohne Worte?", "Die Überraschung am Schluss findet ihr, wenn ihr euch fragt: Womit rechnet jetzt niemand?", "Nehmt lieber 8 Bilder in der Sekunde und dafür eine fertige Geschichte als 12 und einen halben Film."],
      },
      { art: "lies", titel: "Sechs Bilder reichen", min: 3, figur: " ",
        text: [
          `<div class="pq-karten bilder weiss fw-board">${[["Anfang", "Der Radiergummi lugt hinter dem Mäppchen hervor."], ["Wunsch", "Drüben steht der Papierkorb. Da will er hin."], ["Problem", "Ein Spitzer rollt ihm in den Weg."], ["Noch schlimmer", "Jetzt sitzt er in der Ecke fest."], ["Überraschung", "Der Spitzer stupst ihn an: Fang mich!"], ["Schluss", "Beide sausen davon."]].map(([n, t], i) => `<div><img src="${B}board-${i + 1}.svg" alt=""><b>${i + 1}: ${n}</b>${t}</div>`).join("")}</div>`,
          "Ein <b>Storyboard</b> zeigt jede Szene als Skizze, mit Dauer und Ton. Strichmännchen genügen. Aus den Sekunden rechnet die Trickmappe aus, wie viele <b>Fotos</b> ihr für jede Szene braucht.",
        ],
      },
      { art: "trickmappe", titel: "Euer Storyboard", min: 17, mappe: "board", text: "<p>Teilt euch die <b>Regie</b>: Wer sie bei einem Bild hat, zeichnet es, bewegt beim Dreh die Figuren und macht den Ton.</p>",
        hilfe: ["Lieber auf Papier? Fotografiert eure Skizzen und ladet sie mit „Foto“ in die Bilder.", "Zu dritt führt jede Person bei zwei Bildern Regie, zu zweit bei drei. Zeichnet gleichzeitig auf Papier, das spart Zeit.", "Bewegung braucht viele Fotos, Stillstand fast keine. Eine Pause von zwei Sekunden ist ein einziges Foto, das lange steht."],
      },
      { art: "auftrag", titel: "Zeigt es jemandem", min: 5, wort: "Zwei Teams zusammen", zeichen: "team", liste: [
        "Zeigt dem anderen Team eure sechs Bilder. <b>Erklärt nichts.</b>",
        "Das andere Team erzählt die Geschichte nach. Stimmt sie?",
        "Fragt: Wo war es unklar? Was war die beste Stelle?",
        "Speichert die Trickmappe. Nächste Stunde drückt ihr auf „Trickmappe öffnen“.",
        "Verteilt, wer was mitbringt: Figuren, Papier, Lampe, Klebeband.",
      ] },
      { art: "auftrag", titel: "Besetzungsbüro", min: 10, zusatz: "Für Schnelle", wort: "Im Team", zeichen: "team", liste: [
        "Zeichnet eure Hauptfigur in drei Stimmungen: froh, erschrocken, wütend.",
        "Überlegt, wie man das mit eurem Material zeigt. Austauschbare Augen aus Papier? Ein Mund zum Umstecken?",
        "Baut die Teile schon jetzt. Im Studio heißt das <b>Ersatzanimation</b>: Statt ein Gesicht zu verformen, tauscht man es aus.",
      ] },
    ],
  },

  // ---------- 6: Pappe, Licht, Klappe ----------
  {
    titel: "Pappe, Licht, Klappe", bild: "bilder/informatik/i282-6.svg", figur: F + "buehnhild.svg", info: "Filmprojekt, Teil 2: Kulisse und erster Dreh",
    material: "Gerät mit Kamera, Kulisse, Lampe, Klebeband, Trickmappe",
    start: "Bühnhild hämmert seit dem Morgengrauen. Vor ihr steht ein Wald aus Pappe, mitten im Wald. „Der echte hat immer so viel Bewegung“, sagt sie und haut noch einen Nagel in die Wolke.",
    schritte: [
      { art: "spiel", name: "pal-kulisse", wort: "Blick durch die Kamera", titel: "Vor welcher Wand?", min: 6, info: "Farbe, Licht und Abstand erzählen mit. Stell das Set für drei Szenen richtig ein.",
        daten: { auftraege: [
          { text: "<b>Der große Auftritt.</b> Der grüne Knetmann stellt sich vor. Man soll sein Gesicht gut sehen.", soll: { grund: ["gelb"], licht: ["vorn"], nah: ["nah"] },
            sagt: { grund: "Grün auf Grün, Muster auf Muster oder alles dunkel? Vor einer ruhigen, hellen Farbe hebt er sich am besten ab.", licht: "So liegt sein Gesicht im Schatten oder sieht gruselig aus. Die Lampe gehört nach vorn.", nah: "Von so weit weg erkennt niemand sein Gesicht." }, gut: "Ein Star! Heller, ruhiger Hintergrund, Licht von vorn, nah dran." },
          { text: "<b>Mitternacht im Museum.</b> Die Figur ist auf einmal ziemlich unheimlich.", soll: { grund: ["nacht"], licht: ["unten"], nah: ["nah"] },
            sagt: { grund: "Mitternacht ist selten gelb. Welche Farbe hat die Nacht?", licht: "Halte dir eine Taschenlampe unters Kinn. Merkst du etwas?", nah: "Gruselig wird es erst, wenn man ihm ins Gesicht schauen muss." }, gut: "Brrr. Licht von unten kennt man nicht, deshalb wirkt es unheimlich." },
          { text: "<b>Allein in der Wüste.</b> Man soll spüren, wie klein und verloren er ist.", soll: { grund: ["gelb"], licht: ["vorn", "hinten"], nah: ["weit"] },
            sagt: { grund: "Eine Wüste in dieser Farbe? Sand ist gelb.", licht: "In der Wüste kommt das Licht nicht aus dem Boden.", nah: "Verloren wirkt er, wenn um ihn herum ganz viel Nichts ist." }, gut: "Viel Platz, kleine Figur. Der Arme." },
        ] },
      },
      { art: "lies", titel: "So baut ihr auf", min: 3, figur: " ",
        text: [
          `<figure class="fw-plan"><img src="${B}set-gut.svg" alt="Ein Tablet auf einem Bücherstapel, eine Figur vor einem gebogenen Hintergrund, eine Lampe und Klebeband auf dem Tisch"></figure>`,
          karten("weiss fw-vier", [
            ["", "1 Kamera", "quer, zwischen Büchern festgeklemmt, auf Höhe der Figur"],
            ["", "2 Klebeband", "markiert Kamera, Kulisse und Tischkante"],
            ["", "3 Licht", "eine Lampe von schräg vorn, Vorhang zu"],
            ["", "4 Hintergrund", "ein großer Bogen, unten rund statt geknickt"],
          ]),
        ],
      },
      { art: "trickmappe", titel: "Schaffen wir das?", min: 7, mappe: "plan", text: "<p>Tragt ein, wie viele Fotos ihr beim <b>Testdreh</b> in der Minute geschafft habt. Hakt ab, was am Set stimmt.</p>",
        hilfe: ["Zu viele Fotos? Kürzt eine Szene im Storyboard oder nehmt weniger Bilder in der Sekunde. Das geht auf dem Blatt „Idee“.", "Dreht ihr in zwei Stunden, rechnet mit etwa 25 Minuten reiner Drehzeit je Stunde."],
      },
      { art: "trick", titel: "Erster Dreh", min: 24, programm: "stopmotion", text: `<p>Dreht Szene für Szene, in der Reihenfolge, die am wenigsten Umbau macht. <b>Hand weg, „frei!“, Foto.</b></p><p>Wer Regie hat, bewegt die Figuren. Die anderen lösen aus und achten auf Licht und Hände.</p>${QR}`,
        daten: { projekt: "film", fps: 8 },
        ziele: [
          { t: "Mindestens <b>40 Fotos</b> sind im Kasten.", wenn: w => H.fotos(w.F) >= 40, woran: w => `${H.fotos(w.F)} von 40`, tipp: "Schaut zwischendurch den Film an, nicht erst am Ende. Nach jeder Szene einmal abspielen." },
          { t: "Spielt ab, was ihr habt. Löscht Fotos mit Händen.", wenn: w => w.gespielt > 0 && H.fotos(w.F) >= 40 },
          { t: "Sichert unter „Fertig“ das <b>Projekt</b>. Ohne diese Datei fangt ihr nächste Stunde von vorn an.", wenn: w => !!w.fertig.projekt },
        ],
        loesung: async w => { const L = await TRICKSTAND.probe(); w.nimm({ name: "Flucht", fps: 8, bilder: Array.from({ length: 42 }, (_, i) => ({ f: L[i % 12], h: 1 })) }); w.gespielt = 1; w.fertig.projekt = { groesse: 1 }; },
        ende: "Gut gemacht! Bühnhild baut schon das nächste Bühnenbild.",
      },
      { art: "check", titel: "Licht aus, alles da?", min: 4, wort: "Im Team", info: "Jedes Jahr verschwindet irgendwo ein halber Film.", liste: [
        "Die Projektdatei (.trick) liegt auf dem Gerät <b>und</b> an einem zweiten Ort, zum Beispiel in der ByCS-Drive.",
        "Die Trickmappe ist gespeichert.",
        "Wir haben ein Foto vom ganzen Set gemacht, damit wir es genauso wieder aufbauen können.",
        "Die Klebebandstreifen bleiben auf dem Tisch oder sind auf dem Foto zu sehen.",
        "Alle Figuren sind in einer Kiste mit unseren Namen.",
      ] },
      { art: "auftrag", titel: "Das Geräusche-Archiv", min: 10, zusatz: "Für Schnelle", wort: "Im Team", zeichen: "team", liste: [
        "Geht euer Storyboard durch: Wo braucht ihr welches Geräusch?",
        "Sucht im Klassenzimmer nach Dingen, die so ähnlich klingen. Ein Regenschirm, den man schnell aufspannt, ist ein Vogel.",
        "Nehmt drei Geräusche mit dem Handy auf und legt sie zu eurem Projekt.",
      ] },
    ],
  },

  // ---------- 7: Die Kunst der Pause ----------
  {
    titel: "Die Kunst der Pause", bild: "bilder/informatik/i282-7.svg", figur: F + "tim.svg", info: "Filmprojekt, Teil 3: Timing, Dreh, Schnitt",
    material: "Gerät mit Kamera, Set, Projektdatei, Trickmappe",
    start: "Tim Ing erzählt einen Witz. Alle hören zu. Er macht eine Pause. Eine lange Pause. Die Sonne geht unter. Tim sagt: „Banane.“ Der ganze Baum biegt sich vor Lachen. Es war die Pause.",
    schritte: [
      { art: "spiel", name: "pal-pause", wort: "Vor Publikum", titel: "Wann lacht der Saal?", min: 7, info: "Fünf Bilder, ein Gag. Lustig wird er erst, wenn jedes Bild <b>richtig lange</b> steht. Zwölf Takte sind eine Sekunde.",
        daten: { start: [3, 2, 14, 12, 2], gut: "Der Saal tobt! Erst Zeit zum Entdecken, dann ein schneller Unfall, dann Zeit zum Lachen.", bilder: [
          { werk: "schale", t: 0, n: "Tim spaziert.", min: 6, max: 14, kurz: "Bild 1 ist sofort wieder weg. Man weiß noch gar nicht, wo man ist.", lang: "Bild 1 dauert zu lang. Da schläft sogar ein Faultier ein." },
          { werk: "schale", t: 1, n: "Er sieht sie.", min: 8, max: 20, kurz: "Bild 2 ist zu kurz. Der Saal hat die Schale noch gar nicht entdeckt.", lang: "Bild 2 steht zu lang. Jetzt denken alle, er geht außen herum." },
          { werk: "schale", t: 2, n: "Oh, oh …", min: 1, max: 4, kurz: "", lang: "Bild 3: Ausrutschen geht schnell! Ein paar Takte genügen." },
          { werk: "schale", t: 3, n: "Abflug", min: 1, max: 5, kurz: "", lang: "Bild 4: So lange schwebt niemand in der Luft." },
          { werk: "schale", t: 4, n: "Autsch.", min: 12, max: 30, kurz: "Bild 5 ist zu schnell weg. Der Saal braucht Zeit zum Lachen.", lang: "Bild 5 steht so lange, dass man sich Sorgen macht." },
        ] },
      },
      { art: "lies", titel: "Drei Regeln für die Zeit", min: 3,
        text: [
          karten("weiss tipps", [
            ["", "1 Ankündigen", "Bevor etwas Wichtiges passiert, kurz warten. So schauen alle an die richtige Stelle."],
            ["", "2 Zack!", "Zusammenstöße, Sprünge, Schrecken: wenige Bilder, große Abstände."],
            ["", "3 Wirken lassen", "Nach der Überraschung das Bild stehen lassen, mindestens eine Sekunde."],
          ]),
          "Das Beste daran: <b>Pausen kosten kein einziges Foto.</b> Ihr markiert ein Bild und drückt auf „länger“. Eine Sekunde Pause bei 8 Bildern in der Sekunde sind 8 Takte.",
        ],
        hilfe: ["Texte muss man zweimal langsam lesen können, so lange soll eine Tafel stehen."],
      },
      { art: "trick", titel: "Zweiter Dreh", min: 20, programm: "stopmotion", text: `<p>Baut das Set <b>genau so</b> wieder auf. Die Zwiebelhaut hilft: Wählt das letzte Foto und schiebt alles, bis es deckungsgleich ist.</p>`,
        daten: { projekt: "film", fps: 8 },
        ziele: [
          { t: "Euer Film ist da. Wenn nicht: unter „Fertig“ das <b>Projekt öffnen</b>.", wenn: w => H.fotos(w.F) >= 20 },
          { t: "Jede Szene aus dem Storyboard ist gedreht.", frage: ["*Alles im Kasten", "Da fehlt noch etwas"], falsch: "Reicht die Zeit nicht? Streicht das Bild, das am wenigsten fehlt, und fotografiert den Schluss zuerst." },
          { t: "Mindestens <b>60 Fotos</b> sind im Film.", wenn: w => H.fotos(w.F) >= 60, woran: w => `${H.fotos(w.F)} von 60` },
        ],
        loesung: async w => { const L = await TRICKSTAND.probe(); w.nimm({ name: "Flucht", fps: 8, bilder: Array.from({ length: 64 }, (_, i) => ({ f: L[i % 12], h: 1 })) }); },
      },
      { art: "trick", titel: "Rohschnitt", min: 11, programm: "stopmotion", text: "<p>Jetzt wird aufgeräumt: erst wegwerfen, dann ordnen, dann Pausen setzen.</p>",
        daten: { projekt: "film", fps: 8, auf: "film" },
        ziele: [
          { t: "Alle Fotos mit Händen, Wacklern oder falschem Licht sind <b>gelöscht</b>.", frage: ["*Sauber", "Noch nicht"] },
          { t: "Vor oder nach der wichtigsten Stelle steht ein Bild mindestens <b>vier Takte</b>.", wenn: w => H.pause(w.F), tipp: "Bild im Filmstreifen antippen, dann mehrmals „länger +“." },
          { t: "Der Film dauert mindestens <b>10 Sekunden</b>. Schaut ihn ganz an.", wenn: w => w.dauer() >= 10 && w.gespielt > 0, woran: w => `Gerade sind es ${FILM.sekunden(w.dauer())}.`, tipp: "Zu kurz? Pausen setzen. Oder bei „fps“ einen kleineren Wert wählen, dann läuft alles etwas langsamer." },
          { t: "<b>Projekt sichern</b>, wie immer.", wenn: w => !!w.fertig.projekt },
        ],
        loesung: w => { if (!w.zahl()) w.nimm({ fps: 8, bilder: Array.from({ length: 64 }, () => ({ f: "x", h: 1 })) }); w.aendere(F => { F.bilder[3].h = 6; F.bilder[F.bilder.length - 1].h = 24; }); w.gespielt = 1; w.fertig.projekt = { groesse: 1 }; },
      },
      { art: "auftrag", titel: "Probe-Publikum", min: 4, wort: "Zwei Teams zusammen", zeichen: "team", liste: [
        "Zeigt dem anderen Team euren Rohschnitt, noch ohne Ton.",
        "Fragt nur: <b>Was ist passiert?</b> Und: <b>Wo ging es zu schnell?</b>",
        "Stellt die Pausen nach. Mehr nicht, der Ton kommt nächste Stunde.",
      ] },
      { art: "auftrag", titel: "Auf Zweier, auf Dreier", min: 10, zusatz: "Für Schnelle", liste: [
        "Dupliziert euer Projekt: „Projekt sichern“, dann weiterarbeiten. Die alte Fassung bleibt als Datei.",
        "Markiert alle Bilder einer schnellen Szene und drückt einmal auf „länger“. Jetzt läuft sie „auf Zweier“.",
        "Vergleicht: Wo wirkt es ruhiger, wo schlechter? Entscheidet Szene für Szene.",
      ] },
    ],
  },

  // ---------- 8: Tsching! ----------
  {
    titel: "Tsching!", bild: "bilder/informatik/i282-8.svg", figur: F + "tuschnelda.svg", info: "Filmprojekt, Teil 4: Ton, Titel, Abgabe",
    material: "Gerät mit Kopfhörern, Projektdatei, Trickmappe",
    start: "Tuschnelda wartet seit sieben Stunden auf ihren Einsatz. Sie hält die Becken hoch, zählt leise mit, holt aus und … Anni hebt die Hand. „Noch nicht. Erst wenn er landet.“ Tuschnelda nickt. Ihr Arm zittert.",
    schritte: [
      { art: "trick", titel: "Ton aufs richtige Bild", min: 8, programm: "stopmotion", text: "<p>Ein Ball springt zweimal. Das „Boing“ muss genau dann kommen, wenn er <b>aufschlägt</b>. Ein Bild zu früh, und der Zauber ist weg.</p>",
        daten: { film: "boing", reiter: ["ton", "film"],
          start: F_ => Object.assign(F_, { name: "Boing", fps: 12, vorlage: "boden", bilder: Array.from({ length: 24 }, (_, i) => { const u = (i % 8) / 8; const t = i < 8 ? 0.5 + u / 2 : u; const y = i == 23 ? 400 : 414 - 300 * 4 * t * (1 - t) * (i > 15 ? 0.5 : 1); return H.blatt(H.kreis(130 + i * 30, y, i == 8 || i == 16 ? 54 : 42, i == 8 || i == 16 ? 30 : 42)); }) }) },
        ziele: [
          { t: "Such mit den Pfeilen das Bild, auf dem der Ball zum <b>ersten Mal</b> platt ist, und füg dort ein <b>Boing</b> ein.", wenn: w => w.F.ton.some(K => Math.abs(K.ab - 8 / 12) < 0.05 && K.spur < 2), tipp: "Mit den Knöpfen neben „Abspielen“ gehst du Bild für Bild. Es ist Bild 9. Dann „Geräusche“ und „Boing“." },
          { t: "Beim <b>zweiten</b> Aufprall noch eines.", wenn: w => w.F.ton.some(K => Math.abs(K.ab - 16 / 12) < 0.05 && K.spur < 2), tipp: "Das ist Bild 17. Liegt der Klang daneben, schieb ihn in der Spur oder drück auf „Hier beginnen“." },
          { t: "Hör es dir an.", wenn: w => w.gespielt > 0 && w.F.ton.length > 1 },
          { t: "Was passiert, wenn das Geräusch eine halbe Sekunde zu spät kommt?", frage: ["Man merkt es nicht", "*Es wirkt, als gehöre es zu etwas anderem", "Der Film wird lauter"] },
        ],
        loesung: w => { w.aendere(F_ => (F_.ton = [8, 16].map((b, i) => ({ id: i + 1, art: "regal", q: "t-boing", n: "Boing", ab: b / 12, von: 0, bis: 0.9, laut: 0.8, spur: 1 })))); w.gespielt = 1; },
      },
      { art: "trick", titel: "Euer Ton", min: 14, programm: "stopmotion", text: "<p>Erst <b>Geräusche</b>, dann <b>Stimmen</b>, ganz zum Schluss <b>Musik</b>. Und die so leise, dass man alles andere hört. Jede Person vertont ihre eigenen Szenen.</p>",
        daten: { projekt: "film", fps: 8, auf: "ton" },
        ziele: [
          { t: "Mindestens <b>zwei Geräusche</b> sitzen auf dem richtigen Bild.", wenn: w => w.F.ton.filter(K => K.spur == 1).length > 1, tipp: "Im Regal ist nichts Passendes? Nehmt es mit „Stimme aufnehmen“ selbst auf oder ladet eine Tondatei." },
          { t: "Nehmt etwas <b>selbst</b> auf: einen Seufzer, einen Satz, ein Klopfen.", wenn: w => w.F.ton.some(K => K.art == "lager"), tipp: "Der Film läuft beim Aufnehmen mit. Der Browser fragt einmal nach dem Mikrofon." },
          { t: "Spielt alles ab. Übertönt die Musik etwas? Dann <b>leiser</b>.", wenn: w => w.gespielt > 0 && w.F.ton.length > 2 && !w.F.ton.some(K => K.spur == 2 && K.laut > 0.6), woran: w => (w.F.ton.some(K => K.spur == 2 && K.laut > 0.6) ? "Die Musik ist noch zu laut." : "") },
        ],
        loesung: w => { if (!w.zahl()) w.nimm({ fps: 8, bilder: Array.from({ length: 80 }, () => ({ f: "x", h: 1 })) }); w.aendere(F_ => (F_.ton = [["regal", "t-wusch", 1], ["regal", "t-plopp", 1], ["lager", "x", 0]].map(([art, q, spur], i) => ({ id: i + 1, art, q, n: "Ton", ab: i, von: 0, bis: 0.5, laut: 0.5, spur })))); w.gespielt = 1; },
        ende: "Mit Ton ist es ein anderer Film, oder? Die Musik im Regal ist für Schulfilme frei, ihr müsst nichts bezahlen.",
      },
      { art: "trick", titel: "Vorhang auf, Vorhang zu", min: 9, programm: "stopmotion", text: "<p>Zum Schluss der Rahmen: Titel, Abspann und der <b>fertige Film</b> als Datei.</p>",
        daten: { projekt: "film", fps: 8, auf: "fertig" },
        ziele: [
          { t: "Gebt Titel und Vornamen ein und drückt auf <b>Vorspann</b> und <b>Abspann</b>.", wenn: w => !!w.F.bilder[0]?.k && !!w.F.bilder[w.zahl() - 1]?.k, tipp: "Nur Vornamen, keine Nachnamen. Den Text könnt ihr im Reiter „Film“ noch ändern." },
          { t: "<b>Film speichern.</b> Dabei läuft er einmal durch, lasst die Seite offen.", wenn: w => !!w.fertig.film, tipp: "Geht das auf eurem Gerät nicht? Sichert das Projekt und öffnet es an einem Computer." },
          { t: "Und ein letztes Mal: <b>Projekt sichern</b>.", wenn: w => !!w.fertig.projekt },
        ],
        loesung: w => { if (!w.zahl()) w.nimm({ fps: 8, bilder: Array.from({ length: 80 }, () => ({ f: "x", h: 1 })) }); w.aendere(F_ => { F_.bilder.unshift({ f: "", h: 20, k: { t: "Titel", c: "nacht" } }); F_.bilder.push({ f: "", h: 24, k: { t: "Ende", c: "nacht" } }); }); w.fertig.film = { groesse: 1 }; w.fertig.projekt = { groesse: 1 }; },
      },
      { art: "trickmappe", titel: "Ehrliche Kritik", min: 8, mappe: "ende", text: "<p>Seht euren Film einmal ganz an, als hätte ihn jemand anderes gemacht. Dann <b>kreuzt an</b>.</p>",
        hilfe: ["Ehrlich heißt auch: loben, was gelungen ist. „Die Pause vor dem Sprung sitzt“ ist besser als „ganz okay“."],
      },
      { art: "check", titel: "Abgabe", min: 4, wort: "In der ByCS-Lernplattform", info: "Drei Dateien gehören zusammen.", liste: [
        "Der <b>Film</b> als MP4 oder WebM. Wir haben ihn nach dem Hochladen noch einmal geöffnet.",
        "Die <b>Projektdatei</b>, sie endet auf .trick.",
        "Die <b>Trickmappe</b>, sie endet auf .html.",
        "Im Namen jeder Datei stehen Titel und Klasse, zum Beispiel Radierkrimi_10e.",
        "Auf keinem Bild ist jemand zu erkennen, der nicht gefragt wurde.",
      ] },
      { art: "lies", titel: "Halbzeit im Filmpalast", min: 2, figur: F + "anni.svg",
        text: [
          "Die halbe Mannschaft bewegt sich! Es ruckelt noch ein wenig, und genau das macht den Charme aus.",
          "Ab der nächsten Stunde wird es <b>weich</b>: Kay Frame zeigt dir, wie man mit zwei Bildern auskommt und den Rest rechnen lässt. Die Filme seht ihr gemeinsam in Stunde 14 an, bei der Premiere.",
        ],
      },
      { art: "auftrag", titel: "Das Filmplakat", min: 15, zusatz: "Für Schnelle", liste: [
        "Sucht im Reiter „Film“ euer stärkstes Bild und speichert unter „Fertig“ die Einzelbilder.",
        "Gestaltet ein Plakat in A4: Bild, Titel, ein Satz, der neugierig macht, eure Vornamen.",
        "Benutzt die <b>Pixelwerkstatt</b> oder die <b>Vektorwerkstatt</b> aus dem Modul Computergrafik.",
        "Hängt es bis zur Premiere an die Tür.",
      ] },
    ],
  },
];
}

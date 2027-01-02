/* Modul 2.8.2 Computeranimation (Filmpalast), Kachel 9 bis 14: Vektoranimation mit Schlüsselbildern, eigenes Intro, Formate, Premiere.
   Die Kacheln 1 bis 8 und die Erklärung der Figuren stehen in modul-2-8-2.js.

   Aufgaben im Keyframe-Studio: { art: "trick", programm: "keyframes" }. In den Zielen ist w der Zustand des Studios:
   w.K("Ball") sind die Schlüsselbilder der Ebene „Ball“, w.wert("Ball", 0.5) ihr Zustand nach einer halben Sekunde,
   w.nimm({ … }) setzt eine fertige Animation ein. Alles Weitere steht oben in js/trick/keyframes.js und tween.js. */
{
const F = "bilder/figuren/";
const B = "bilder/palast/";
const PC = "Computer mit Maus oder Tablet";
const karten = (art, K) => `<div class="pq-karten ${art}">${K.map(([b, n, t]) => `<div>${b ? `<img src="${b}" alt="">` : ""}<b>${n}</b>${t}</div>`).join("")}</div>`;
// Schlüsselbild nahe der Zeit t
const bei = (w, n, t, d = 0.16) => w.K(n).find(k => Math.abs(k.t - t) <= d);
const volumen = k => Math.abs(k.b * k.h - 1) <= 0.13;
const ebenen = w => w.werk.ebenen;
// Alle Übergänge, die wirklich vorkommen
const zuege = w => new Set(ebenen(w).flatMap(E => E.keys.slice(0, -1).map(k => k.z)));
const bewegt = E => E.keys.length > 1 && E.keys.some(k => ["x", "y", "b", "h", "w", "d", "c", "form"].some(a => k[a] != E.keys[0][a]) || JSON.stringify(k.pose) != JSON.stringify(E.keys[0].pose));
const ZEIT = { zuege: ["gleich", "los", "stopp", "weich", "halt"] };

THEMEN.i282.kapitel.push(
  // ---------- 9: Der Schlüssel zum Glück ----------
  {
    titel: "Schlüssel zum Glück", bild: "bilder/informatik/i282-9.svg", figur: F + "kay.svg", info: "Schlüsselbilder, Zwischenbilder, Zeitleiste",
    material: PC,
    start: "„Wie viele Fotos habt ihr gemacht? Zweihundert?“ Kay Frame gähnt. „Ich mache zwei. Anfang und Ende. Dann lege ich mich wieder hin.“ Anni schaut auf die Leinwand. Dort schwingt Kay am Ast, butterweich. Er schläft dabei.",
    schritte: [
      { art: "werkzeug", name: "pal-schau", titel: "Von Hand oder gerechnet?", min: 3, info: "Dieselbe Bewegung, zwei Arten. Schau dir beide auch in <b>Zeitlupe</b> an.",
        daten: { filme: [
          { werk: "testfilm", takt: 8, n: "Einzelbilder", text: "Jemand hat 20 Bilder gezeichnet. Mehr gibt es nicht, auch nicht in der Zeitlupe." },
          { werk: "testfilm", n: "Schlüsselbilder", text: "Jemand hat ein paar Stellen festgelegt. Für jeden Moment dazwischen kann der Computer ein neues Bild rechnen." },
        ] } },
      { art: "spiel", name: "pal-zwischen", wort: "Du bist der Computer", titel: "Rechnen wie der Computer", min: 8, info: "Zwei Schlüsselbilder sind da. Du bist der Computer: Was gehört <b>dazwischen</b>?",
        daten: { runden: [
          { art: "x", von: 100, bis: 500, n: 3, text: "Der Kasten fährt von <b>100</b> nach <b>500</b>. Dazwischen liegen <b>drei Bilder</b>. Wo steht er jeweils?", tipp: "500 − 100 = 400. Bis zum Ziel sind es vier Schritte, also 400 : 4 = 100 je Schritt.", gut: "200, 300, 400. Genau das rechnet der Computer, nur ein bisschen schneller." },
          { art: "b", von: 100, bis: 200, n: 4, text: "Er wird doppelt so groß: von <b>100 %</b> auf <b>200 %</b>, mit <b>vier</b> Zwischenbildern.", tipp: "Vier Zwischenbilder bedeuten fünf Schritte. 100 : 5 = 20 Prozent je Schritt.", gut: "Auch Größen lassen sich einfach ausrechnen." },
          { art: "w", von: 0, bis: 90, n: 2, text: "Eine Vierteldrehung: von <b>0°</b> auf <b>90°</b>, mit <b>zwei</b> Zwischenbildern.", tipp: "Zwei Zwischenbilder, drei Schritte. 90° : 3 = 30°.", gut: "30° und 60°. Drehungen gehen genauso." },
          { art: "d", von: 100, bis: 0, n: 3, text: "Er verschwindet langsam: Deckkraft von <b>100 %</b> auf <b>0 %</b>, mit <b>drei</b> Zwischenbildern.", tipp: "Diesmal wird es weniger: in vier Schritten von 100 auf 0, also jedes Mal 25 weniger.", gut: "Weg ist er. Auch rückwärts funktioniert dieselbe Rechnung." },
        ] },
      },
      { art: "lies", titel: "Die Fachwörter", min: 3, figur: " ",
        text: [
          `<figure class="fw-plan"><img src="${B}zeitleiste.svg" alt="Ein Ball fliegt von links nach rechts, darunter die Zeitleiste mit zwei Rauten"></figure>`,
          karten("weiss fw-vier", [
            ["", "1 Schlüsselbild", "(Keyframe) Hier legst <b>du</b> fest, wie es aussieht. In der Zeitleiste ist es eine Raute."],
            ["", "2 Zwischenbilder", "rechnet der Computer. Das heißt <b>Tweening</b>, von englisch <i>in between</i>."],
            ["", "3 Zeitleiste", "zeigt, wann was passiert. Von links nach rechts vergeht die Zeit."],
            ["", "4 Ebene", "Jedes Objekt hat seine eigene Zeile und seine eigenen Schlüsselbilder."],
          ]),
        ],
        hilfe: ["Das Ausrechnen von Werten zwischen zwei bekannten Werten heißt in der Mathematik <b>Interpolation</b>."],
      },
      { art: "trick", titel: "Von hier nach dort", min: 9, programm: "keyframes", text: "<p>Dein erstes Schlüsselbild ist schon da: Der Ball liegt links.</p>",
        daten: { start: { dauer: 2, ebenen: [{ n: "Ball", keys: [{ x: 130, y: 400, c: "#e2432f" }] }] }, neu: [], grund: false, fest: ["Ball"], zuege: ["gleich"], ausgabe: false },
        ziele: [
          { t: "Klick unten in der Zeitleiste auf <b>2 Sekunden</b>. Zieh den Ball dann nach <b>rechts</b>.", wenn: w => w.K("Ball").some(k => k.t >= 1.8 && k.x > 680), tipp: "Erst die Zeit, dann ziehen. Steht der rote Strich noch bei 0, verschiebst du den Anfang." },
          { t: "Drück auf <b>Abspielen</b>.", wenn: w => w.gespielt > 0 && w.K("Ball").length > 1 },
          { t: "Stell die Zeit auf <b>1 Sekunde</b> und zieh den Ball nach <b>oben</b>.", wenn: w => w.K("Ball").some(k => k.t > 0.75 && k.t < 1.25 && k.y < 230), tipp: "Sobald du ziehst, entsteht eine neue Raute. Mehr musst du nicht tun." },
          { t: "Der Film hat 25 Bilder in der Sekunde. Wie viele Bilder hat der <b>Computer</b> gemacht, wenn drei von dir sind?", antwort: ["47", "48"], falsch: "2 Sekunden mit 25 Bildern sind 50 Bilder. Drei davon sind deine Schlüsselbilder." },
        ],
        loesung: w => { w.nimm({ dauer: 2, ebenen: [{ n: "Ball", keys: [{ x: 130, y: 400, c: "#e2432f" }, { t: 1, x: 480, y: 120 }, { t: 2, x: 820, y: 400 }] }] }); w.gespielt = 1; },
        ende: "Drei von dir, 47 vom Computer. Kay nickt anerkennend. Ohne aufzuwachen.",
      },
      { art: "trick", titel: "Kay macht Pause", min: 9, programm: "keyframes", text: "<p>Kay geht zum Kühlschrank, <b>bleibt stehen</b>, weil er vergessen hat, was er wollte, und geht weiter.</p>",
        daten: { start: { dauer: 3, ebenen: [{ n: "Kay", art: "figur", f: "faultier", look: { dazu: ["schluessel", "haare"] }, keys: [{ x: 130, y: 330, b: 1.2, h: 1.2, c: "#6f8a8f", pose: { kx: 0.5, bx: 1 } }] }] }, neu: [], fest: ["Kay"], ausgabe: false, ...ZEIT },
        ziele: [
          { t: "Nach <b>1 Sekunde</b> steht Kay in der <b>Mitte</b>.", wenn: w => (k => !!k && Math.abs(k.x - 480) < 90)(bei(w, "Kay", 1)) },
          { t: "Bis <b>2 Sekunden</b> bleibt er genau dort stehen.", wenn: w => [1, 2].every(t => w.wert("Kay", t) && Math.abs(w.wert("Kay", t).x - w.wert("Kay", 1.5).x) < 6) && w.K("Kay").length > 1 && w.K("Kay").some(k => k.t > 2.3 || Math.abs(k.t - 2) < 0.16), tipp: "Stell die Zeit auf 2 und drück auf „◆ Schlüsselbild hier“, ohne zu ziehen. Zwei gleiche Schlüsselbilder hintereinander bedeuten: Stillstand." },
          { t: "Nach <b>3 Sekunden</b> ist er rechts <b>aus dem Bild</b>.", wenn: w => w.K("Kay").some(k => k.t >= 2.8 && k.x > 1010), tipp: "Du darfst ihn über den Rand der Bühne hinausziehen." },
          { t: "Spiel es ab. Was wäre ohne das Schlüsselbild bei 2 Sekunden?", frage: ["Kay bliebe für immer stehen", "*Kay würde von der Mitte an langsam weiterkriechen", "Der Film wäre kürzer"], falsch: "Der Computer füllt die Lücke zwischen zwei Schlüsselbildern immer gleichmäßig auf." },
        ],
        loesung: w => { w.nimm({ dauer: 3, ebenen: [{ n: "Kay", art: "figur", f: "faultier", look: { dazu: ["schluessel", "haare"] }, keys: [{ x: 130, y: 330, b: 1.2, h: 1.2, c: "#6f8a8f", pose: { kx: 0.5, bx: 1 } }, { t: 1, x: 480 }, { t: 2, x: 480 }, { t: 3, x: 1100 }] }] }); w.gespielt = 1; },
        ende: "Er hat sich erinnert. Es war gar nicht der Kühlschrank.",
      },
      { art: "trick", titel: "Drei auf einmal", min: 9, programm: "keyframes", text: "<p>Jetzt ohne Anleitung: <b>drei Objekte</b>, die sich gleichzeitig bewegen.</p>",
        daten: { werk: "probe", start: { dauer: 3, ebenen: [] } },
        ziele: [
          { t: "Drei Objekte, und jedes hat mindestens <b>zwei</b> Schlüsselbilder.", wenn: w => ebenen(w).filter(E => E.keys.length > 1 && bewegt(E)).length >= 3, woran: w => `${ebenen(w).filter(E => E.keys.length > 1 && bewegt(E)).length} von 3 bewegen sich.`, tipp: "Mit „+ Objekt“ kommt etwas Neues auf die Bühne. Tippe es an, stell die Zeit ein, zieh." },
          { t: "Etwas <b>dreht</b> sich oder wird <b>größer oder kleiner</b>.", wenn: w => ebenen(w).some(E => E.keys.some(k => Math.abs(k.w - E.keys[0].w) > 20 || Math.abs(k.b - E.keys[0].b) > 0.15)) },
          { t: "Schau es dir an.", wenn: w => w.gespielt > 0 && ebenen(w).length >= 3 },
        ],
        loesung: w => { w.nimm({ dauer: 3, ebenen: ["stern", "herz", "kreis"].map((form, i) => ({ n: form, keys: [{ x: 120, y: 120 + i * 140, form }, { t: 3, x: 840, w: 360 }] })) }); w.gespielt = 1; },
      },
      { art: "paare", titel: "Kays Wörterbuch", min: 4, paare: [["Keyframe", "ein Bild, das du selbst festlegst"], ["Tweening", "der Computer rechnet die Bilder dazwischen"], ["Zeitleiste", "zeigt, wann etwas passiert"], ["Ebene", "liegt vor oder hinter den anderen Objekten"], ["Frame", "irgendein einzelnes Bild des Films"]] },
      { art: "trick", titel: "Das große Rennen", min: 12, zusatz: "Für Schnelle", programm: "keyframes", text: "<p>Ein Wettrennen mit <b>unerwartetem Ende</b>. Alle starten links, alle wollen nach rechts.</p>",
        daten: { start: { dauer: 5, ebenen: [["Hase", "#e2432f"], ["Igel", "#1d7ca1"], ["Schnecke", "#3aa01e"]].map(([n, c], i) => ({ n, keys: [{ x: 100, y: 130 + i * 140, c, form: ["pfeil", "kreis", "tropfen"][i] }] })) }, neu: ["formen", "text"] },
        ziele: [
          { t: "Mindestens einmal <b>überholt</b> jemand einen anderen.", wenn: w => { const N = ["Hase", "Igel", "Schnecke"].filter(n => w.E(n)); const R = t => N.map(n => w.wert(n, t).x).map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).map(p => p[1]).join(""); return new Set([1.5, 2.5, 3.5, w.werk.dauer].map(R)).size > 1; }, tipp: "Gib dem Schnellen ein Schlüsselbild, an dem er einschläft." },
          { t: "Am Ende gewinnt, wer <b>am Anfang hinten</b> lag.", wenn: w => { const N = ["Hase", "Igel", "Schnecke"].filter(n => w.E(n)); const X = t => N.map(n => w.wert(n, t).x); const [a, e] = [X(1), X(w.werk.dauer)]; return N.length == 3 && e[a.indexOf(Math.min(...a))] == Math.max(...e) && Math.max(...e) > 700; } },
        ],
        loesung: w => w.nimm({ dauer: 5, ebenen: [["Hase", [600, 620, 640]], ["Igel", [300, 500, 800]], ["Schnecke", [150, 500, 900]]].map(([n, X], i) => ({ n, keys: [{ x: 100, y: 130 + i * 140, form: "kreis" }, { t: 1, x: X[0] }, { t: 3, x: X[1] }, { t: 5, x: X[2] }] })) }),
      },
    ],
  },

  // ---------- 10: Boing! ----------
  {
    titel: "Boing!", bild: "bilder/informatik/i282-10.svg", figur: F + "ela.svg", info: "Übergänge, Bogen, Stauchen und Strecken",
    material: PC,
    start: "Ela Stisch hüpft auf dem Ast. Beim Landen ist sie platt wie eine Pizza, beim Fliegen lang wie eine Gurke. „Tut das nicht weh?“, fragt Hek Tick. „Doch“, ruft Ela, „aber es sieht SUPER aus!“",
    schritte: [
      { art: "spiel", name: "pal-zuordnen", wort: "Schau genau", titel: "Welche Kurve gehört dazu?", min: 7, info: "Vier Bälle, dieselbe Strecke, dieselbe Zeit. Nur das <b>Tempo unterwegs</b> ist anders. In den Kurven geht die Zeit nach rechts und der Weg nach oben.",
        daten: { frage: "Welche Kurve gehört zu", filme: [
          { werk: "zuggleich", kurve: "gleich", warum: "Eine gerade Linie: In jedem Moment kommt er gleich weit." },
          { werk: "zuglos", kurve: "los", warum: "Unten fast flach, dann immer steiler: Er startet langsam und wird schneller." },
          { werk: "zugstopp", kurve: "stopp", warum: "Erst steil, dann flach: Er schießt los und bremst." },
          { werk: "zugweich", kurve: "weich", warum: "Ein S: sanft anfahren, sanft bremsen. So fährt eine gute Busfahrerin." },
        ] } },
      { art: "lies", titel: "Nichts bewegt sich gleichmäßig", min: 3, figur: " ",
        text: [
          "Rechnet der Computer stur <b>linear</b>, sieht alles nach Fließband aus. Echte Dinge haben Gewicht: Sie brauchen Zeit, um in Fahrt zu kommen, und Zeit, um zu bremsen. Dafür gibt es <b>Übergänge</b>, auf Englisch <i>easing</i>.",
          karten("weiss tipps", [
            ["", "wird schneller", "(ease in) für alles, was <b>fällt</b> oder losfährt"],
            ["", "wird langsamer", "(ease out) für alles, was <b>hochfliegt</b> oder ausrollt"],
            ["", "weich", "(ease in-out) für alles, was anfährt <b>und</b> anhält"],
          ]),
          "Dazu kommt der <b>Bogen</b>: Fast nichts in der Natur bewegt sich auf einer geraden Linie. Im Studio ziehst du dafür am orangen Punkt in der Mitte der Strecke.",
        ],
        hilfe: ["Ein Übergang gehört immer zu einem Stück zwischen zwei Rauten. In der Zeitleiste ist das ein blauer Balken. Klickst du ihn an, stehen rechts die Kurven.", "Der orange Punkt ist weg, wenn das Objekt gerade darauf steht. Stell die Zeit auf den Anfang der Strecke, dann siehst du ihn."],
      },
      { art: "trick", titel: "Ein Ball mit Gewicht", min: 13, programm: "keyframes", text: "<p>Der Ball soll <b>endlos springen</b>, und man soll glauben, dass er aus Gummi ist.</p>",
        daten: { start: { dauer: 1, ebenen: [{ n: "Ball", keys: [{ x: 480, y: 430, c: "#e2432f" }] }] }, neu: [], fest: ["Ball"], ausgabe: false, ...ZEIT },
        ziele: [
          { t: "Bei <b>0,5 s</b> ist er oben, bei <b>1 s</b> wieder genau unten.", wenn: w => (k => !!k && k.y < 210)(bei(w, "Ball", 0.5)) && (k => !!k && k.y > 395)(bei(w, "Ball", 1)), tipp: "Für unten: Geh auf 0, drück rechts auf „Kopieren“, geh auf 1 und drück auf „Einsetzen“." },
          { t: "Auf dem Weg nach oben wird er <b>langsamer</b>, auf dem Weg nach unten <b>schneller</b>.", wenn: w => w.K("Ball")[0].z == "stopp" && bei(w, "Ball", 0.5)?.z == "los", tipp: "Klick in der Zeitleiste auf den ersten blauen Balken. Rechts erscheinen die Übergänge: Nimm die Kurve, die oben flach ausläuft. Beim zweiten Balken nimmst du die andere." },
          { t: "Unten ist er <b>platt</b>: Setz das Häkchen „Volumen behalten“ und stell die Höhe auf etwa 70 %. Bei 0 <b>und</b> bei 1 Sekunde.", wenn: w => [w.K("Ball")[0], bei(w, "Ball", 1)].every(k => k && k.h <= 0.82 && volumen(k)), woran: w => ([w.K("Ball")[0], bei(w, "Ball", 1)].some(k => k && k.h <= 0.82 && !volumen(k)) ? "Wird er niedriger, muss er auch breiter werden." : ""), tipp: "Das Häkchen macht ihn von selbst breiter, wenn er niedriger wird." },
          { t: "Oben ist er <b>rund</b>, also 100 % breit und hoch.", wenn: w => (k => !!k && Math.abs(k.b - 1) < 0.08 && Math.abs(k.h - 1) < 0.08)(bei(w, "Ball", 0.5)) },
          { t: "Abspielen und genießen.", wenn: w => w.gespielt > 0 && w.K("Ball").length > 2 },
        ],
        loesung: w => { w.nimm({ dauer: 1, ebenen: [{ n: "Ball", keys: [{ x: 480, y: 430, b: 1.43, h: 0.7, c: "#e2432f", z: "stopp" }, { t: 0.5, y: 120, b: 1, h: 1, z: "los" }, { t: 1, y: 430, b: 1.43, h: 0.7 }] }] }); w.gespielt = 1; },
        ende: "Das ist die berühmteste Übung der ganzen Trickfilmwelt, und du hast sie geschafft.",
      },
      { art: "aufgaben", titel: "Immer gleich viel Ela", min: 6, info: "Beim Stauchen und Strecken bleibt das Volumen gleich: Breite × Höhe = 100 %. In Dezimalzahlen: <b>b · h = 1</b>",
        aufgaben: [
          ["Ela ist beim Landen nur noch 50 % hoch. Wie breit muss sie sein? (in Prozent)", "200~200 %", "1 : 0,5 = 2, also 200 %"],
          ["Der Ball ist 80 % hoch. Wie breit ist er? (in Prozent)", "125~125 %", "1 : 0,8 = 1,25, also 125 %"],
          ["Im Flug ist der Ball 125 % hoch. Wie breit ist er dann? (in Prozent)", "80~80 %", "1 : 1,25 = 0,8, also 80 %"],
          ["Was passiert, wenn man nur die Höhe ändert und die Breite nicht?", ["Nichts, das merkt niemand", "*Es wirkt, als würde der Ball schrumpfen und wachsen", "Der Ball wirkt schwerer"], "Unser Auge erwartet, dass nichts verschwindet."],
        ],
        hilfe: ["Rechne zuerst in Dezimalzahlen: 80 % = 0,8. Dann 1 durch diese Zahl teilen und wieder in Prozent umwandeln."],
      },
      { art: "trick", titel: "Schwer oder leicht?", min: 10, programm: "keyframes", text: "<p>Zwei Kreise. Nur durch ihre <b>Bewegung</b> soll man sehen: Der linke ist eine Bowlingkugel, der rechte ein Luftballon.</p>",
        daten: { start: { dauer: 3, ebenen: [{ n: "Kugel", keys: [{ x: 270, y: 90, c: "#4a5560" }] }, { n: "Ballon", keys: [{ x: 690, y: 90, c: "#ef8fb0" }] }] }, neu: [], fest: ["Kugel", "Ballon"], ausgabe: false, ...ZEIT },
        ziele: [
          { t: "Die <b>Kugel</b> kracht in weniger als einer Sekunde auf den Boden und wird dabei schneller.", wenn: w => w.K("Kugel")[0].z == "los" && w.K("Kugel").some(k => k.t > 0.1 && k.t <= 0.9 && k.y >= 395) },
          { t: "Danach hüpft sie höchstens <b>ein winziges Stück</b>.", wenn: w => { const a = w.K("Kugel").find(k => k.t > 0 && k.y >= 395); return !!a && [1.2, 1.6, 2, 2.4, 2.9].every(t => t < a.t || w.wert("Kugel", t).y > 330) && w.K("Kugel").some(k => k.t > 0.1 && k.t <= 0.9 && k.y >= 395); } },
          { t: "Der <b>Ballon</b> braucht mindestens zwei Sekunden und <b>schaukelt</b> dabei hin und her.", wenn: w => { const K = w.K("Ballon"); const u = K.find(k => k.y >= 380); const s = K.slice(1).map((k, i) => Math.sign(Math.round((k.x - K[i].x) / 25))).filter(Boolean); return !!u && u.t >= 2 && s.some((x, i) => i && x != s[i - 1]); }, tipp: "Setz bei 1 und bei 2 Sekunden Schlüsselbilder: einmal weiter links, einmal weiter rechts, jedes etwas tiefer. Übergang „weich“." },
          { t: "Spiel es jemandem vor. Erkennt man es ohne Erklärung?", frage: ["*Ja, sofort", "Noch nicht"], falsch: "Übertreib mehr! Die Kugel noch schneller, der Ballon noch träger." },
        ],
        loesung: w => { w.nimm({ dauer: 3, ebenen: [{ n: "Kugel", keys: [{ x: 270, y: 90, c: "#4a5560", z: "los" }, { t: 0.5, y: 430 }, { t: 0.6, y: 405 }, { t: 0.7, y: 430 }] }, { n: "Ballon", keys: [{ x: 690, y: 90, c: "#ef8fb0", z: "weich" }, { t: 1, x: 780, y: 200, z: "weich" }, { t: 2, x: 620, y: 320, z: "weich" }, { t: 2.8, x: 700, y: 430 }] }] }); w.gespielt = 1; },
      },
      { art: "werkzeug", name: "pal-schau", titel: "Mit und ohne Gummi", min: 3, info: "Gleicher Ball, gleiche Höhe, gleiche Zeit. Was ist anders, und wann würdest du welchen nehmen?", stopp: "Sprecht kurz darüber: Wozu passt der linke Ball besser, wozu der rechte?",
        daten: { filme: [{ werk: "stein", n: "Starr", text: "Richtiges Tempo, aber der Ball bleibt immer rund. Passt zu einem Tennisball oder Stein." }, { werk: "gummi", n: "Elastisch", text: "Platt beim Aufprall, lang im Flug. Passt zu Gummi, Wackelpudding und Ela." }] } },
      { art: "trick", titel: "Er wird müde", min: 10, zusatz: "Für Schnelle", programm: "keyframes", text: "<p>Kein Ball springt ewig. Jeder Sprung wird <b>niedriger und kürzer</b>, bis er liegen bleibt.</p>",
        daten: { start: { dauer: 3, ebenen: [{ n: "Ball", keys: [{ x: 100, y: 100, c: "#f0a01c", z: "los" }] }] }, neu: [], fest: ["Ball"], ...ZEIT },
        ziele: [
          { t: "Der Ball wandert nach rechts und berührt den Boden mindestens <b>dreimal</b>.", wenn: w => w.K("Ball").filter(k => k.y >= 395).length >= 3 && w.K("Ball").at(-1).x > 400 },
          { t: "Jeder Sprung ist höchstens halb so hoch wie der vorige.", wenn: w => { const H = w.K("Ball").filter((k, i, L) => i && L[i + 1] && k.y < L[i - 1].y && k.y < L[i + 1].y).map(k => 430 - k.y); return H.length >= 2 && H.every((h, i) => h <= (i ? H[i - 1] : 330) * 0.68); }, tipp: "Aus 330 Pixeln Höhe werden 165, dann 80, dann 40." },
        ],
        loesung: w => w.nimm({ dauer: 3, ebenen: [{ n: "Ball", keys: [{ x: 100, y: 100, c: "#f0a01c", z: "los" }, { t: 0.6, x: 250, y: 430, z: "stopp" }, { t: 1, x: 350, y: 265, z: "los" }, { t: 1.4, x: 450, y: 430, z: "stopp" }, { t: 1.7, x: 530, y: 350, z: "los" }, { t: 2, x: 610, y: 430, z: "stopp" }, { t: 2.2, x: 660, y: 390, z: "los" }, { t: 2.4, x: 710, y: 430 }] }] }),
      },
    ],
  },

  // ---------- 11: Alles wird anders ----------
  {
    titel: "Alles wird anders", bild: "bilder/informatik/i282-11.svg", figur: F + "meta.svg", info: "Formen, Farben, Ebenen und SVG-Code",
    material: PC,
    start: "Meta Morphose war heute schon ein Stern, ein Herz, ein Blatt und kurz eine Waschmaschine. „Entscheide dich endlich“, sagt Anni. Meta wird rot. Dann orange. Dann gelb.",
    schritte: [
      { art: "trick", titel: "Simsalabim", min: 9, programm: "keyframes", text: "<p>Mit Schlüsselbildern lässt sich nicht nur der Ort ändern, sondern <b>jede Eigenschaft</b>: Form, Farbe, Größe, Deckkraft.</p>",
        daten: { start: { dauer: 3, grund: "nacht", ebenen: [{ n: "Zauber", keys: [{ x: 480, y: 250, b: 2, h: 2, form: "stern", c: "#ffd21f" }] }] }, neu: [], fest: ["Zauber"], ausgabe: false, ...ZEIT },
        ziele: [
          { t: "Nach <b>1 Sekunde</b> ist aus dem Stern eine <b>andere Form</b> geworden.", wenn: w => (k => !!k && k.form != w.K("Zauber")[0].form)(bei(w, "Zauber", 1)) },
          { t: "Sie hat dort auch eine <b>andere Farbe</b>.", wenn: w => (k => !!k && k.c != w.K("Zauber")[0].c)(bei(w, "Zauber", 1)) },
          { t: "Nach <b>3 Sekunden</b> ist sie ganz <b>verschwunden</b>: Deckkraft 0 %.", wenn: w => w.K("Zauber").some(k => k.t >= 2.8 && k.d <= 0.03) },
          { t: "Schau in Ruhe zu. Was macht der Computer mit der Form dazwischen?", frage: ["Er blendet das eine Bild über das andere", "*Er schiebt die Punkte des Umrisses an ihren neuen Platz", "Er schneidet den Stern aus"], falsch: "Halte bei einer halben Sekunde an. Das ist weder Stern noch die neue Form, sondern etwas mit einem einzigen Umriss." },
        ],
        loesung: w => { w.nimm({ dauer: 3, grund: "nacht", ebenen: [{ n: "Zauber", keys: [{ x: 480, y: 250, b: 2, h: 2, form: "stern", c: "#ffd21f", z: "weich" }, { t: 1, form: "herz", c: "#e2432f", z: "weich" }, { t: 3, d: 0 }] }] }); w.gespielt = 1; },
        ende: "Fachleute unterscheiden: Ändert sich der Ort, heißt es <b>Bewegungstween</b>. Ändert sich der Umriss, heißt es <b>Formtween</b>.",
      },
      { art: "spiel", name: "pal-ebenen", wort: "Im Zug", titel: "Fensterplatz", min: 6, info: "Im Trickfilm fährt nicht der Zug, sondern die <b>Landschaft</b>. Jede Ebene zieht mit ihrem eigenen Tempo vorbei.",
        daten: { ende: "Gute Fahrt! Das Auge denkt: Was langsam vorbeizieht, ist weit weg. Dieser Trick heißt <b>Parallaxe</b> und macht aus flachen Bildern Tiefe." } },
      { art: "lies", titel: "Unter der Haube", min: 4, figur: F + "kay.svg",
        text: [
          "Eine Vektorgrafik ist Text, und eine <b>Vektoranimation</b> ist derselbe Text mit ein paar Zeilen mehr:",
          `<div class="fw-code"><pre class="fw-beispiel"><b>&lt;circle</b> cx="100" cy="120"
        r="40" fill="red"<b>&gt;</b>
  <b>&lt;animate</b> attributeName="cx"
           values="100;300"
           dur="2s"
           repeatCount="indefinite"<b>/&gt;</b>
<b>&lt;/circle&gt;</b></pre><div class="fw-ansicht"><svg viewBox="0 0 400 240" role="img" aria-label="Ein roter Kreis wandert nach rechts"><rect width="400" height="240" fill="#cfeaf8"/><circle cx="100" cy="120" r="40" fill="red"><animate attributeName="cx" values="100;300" dur="2s" repeatCount="indefinite"/></circle></svg></div></div>`,
          "<b>attributeName</b>: Welche Eigenschaft ändert sich? <b>values</b>: die Schlüsselbilder, mit Strichpunkt getrennt. <b>dur</b>: wie lange es dauert. <b>repeatCount</b>: wie oft, <i>indefinite</i> heißt endlos.",
          "Mehr steht nicht in der Datei. Deshalb sind SVG-Animationen so klein und in jeder Größe scharf.",
        ],
        hilfe: ["cx und cy sind die Mitte des Kreises: cx von links, cy von <b>oben</b> gemessen. r ist der Radius."],
      },
      { art: "spiel", name: "pal-code", titel: "Kays Werkstatt", min: 10, wort: "Im Code", info: "Ändere den Code links. Rechts siehst du sofort, was passiert.",
        daten: { runden: [
          { text: "Der Ball ist eingeschlafen. Er braucht <b>10 Sekunden</b>. Mach daraus <b>eine</b>.",
            code: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#cfeaf8"/>\n  <circle cx="60" cy="120" r="34"\n          fill="#e2432f">\n    <animate attributeName="cx"\n      values="60;340;60"\n      dur="10s"\n      repeatCount="indefinite"/>\n  </circle>\n</svg>`,
            loesung: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#cfeaf8"/>\n  <circle cx="60" cy="120" r="34"\n          fill="#e2432f">\n    <animate attributeName="cx"\n      values="60;340;60"\n      dur="1s"\n      repeatCount="indefinite"/>\n  </circle>\n</svg>`,
            tipp: "Die Dauer steht bei dur. Das s dahinter heißt Sekunden und muss bleiben.",
            pruef: d => { const a = d.querySelector("animate"); return !a ? "Das animate fehlt." : /^(1s|1000ms|1)$/.test((a.getAttribute("dur") || "").trim()) ? "" : "Noch stimmt die Dauer nicht. Gesucht ist dur=\"1s\"."; }, gut: "Hellwach! Eine Zahl geändert, der ganze Film ist anders." },
          { text: "Jetzt soll er <b>nach oben springen</b>, nicht zur Seite. Ändere die Eigenschaft und die Werte: von 190 hoch auf 60 und zurück.",
            code: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#cfeaf8"/>\n  <circle cx="200" cy="190" r="34"\n          fill="#f0a01c">\n    <animate attributeName="cx"\n      values="60;340;60"\n      dur="1s"\n      repeatCount="indefinite"/>\n  </circle>\n</svg>`,
            loesung: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#cfeaf8"/>\n  <circle cx="200" cy="190" r="34"\n          fill="#f0a01c">\n    <animate attributeName="cy"\n      values="190;60;190"\n      dur="1s"\n      repeatCount="indefinite"/>\n  </circle>\n</svg>`,
            tipp: "Für oben und unten ist cy zuständig. Die drei Werte heißen 190;60;190.",
            pruef: d => { const a = d.querySelector("animate"); if (!a) return "Das animate fehlt."; if (a.getAttribute("attributeName") != "cy") return "Er wandert noch nicht nach oben. Welche Eigenschaft ist für die Höhe zuständig?"; const v = (a.getAttribute("values") || "").split(";").map(x => +x.trim()); return v.length == 3 && Math.abs(v[0] - 190) < 12 && v[1] <= 75 && Math.abs(v[2] - 190) < 12 ? "" : "Prüf die Werte: unten 190, oben 60, unten 190."; }, gut: "Kleine Zahl heißt oben. Das ist in der Computergrafik fast überall so." },
          { text: "Der Ball springt schon. Ergänze ein <b>zweites</b> animate, das seine <b>Farbe</b> von Rot nach Blau und zurück ändert.",
            code: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#cfeaf8"/>\n  <circle cx="200" cy="190" r="34"\n          fill="red">\n    <animate attributeName="cy"\n      values="190;60;190"\n      dur="1s"\n      repeatCount="indefinite"/>\n\n  </circle>\n</svg>`,
            loesung: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#cfeaf8"/>\n  <circle cx="200" cy="190" r="34"\n          fill="red">\n    <animate attributeName="cy"\n      values="190;60;190"\n      dur="1s"\n      repeatCount="indefinite"/>\n    <animate attributeName="fill"\n      values="red;blue;red"\n      dur="1s"\n      repeatCount="indefinite"/>\n  </circle>\n</svg>`,
            tipp: "Kopiere die vier Zeilen von &lt;animate bis /&gt; und füge sie darunter noch einmal ein. Die Eigenschaft heißt jetzt fill, die Werte sind Farbnamen.",
            pruef: d => { const A = [...d.querySelectorAll("circle > animate")]; const f = A.find(a => a.getAttribute("attributeName") == "fill"); if (A.length < 2) return "Es fehlt noch das zweite animate, vor &lt;/circle&gt;."; if (!f) return "Das zweite animate muss die Eigenschaft fill ändern."; if (!A.some(a => a.getAttribute("attributeName") == "cy")) return "Springen soll er weiterhin. Lass das erste animate, wie es war."; return (f.getAttribute("values") || "").split(";").filter(x => x.trim()).length >= 2 && f.getAttribute("dur") ? "" : "Bei values gehören mindestens zwei Farben hin, mit Strichpunkt getrennt, und dur darf nicht fehlen."; }, gut: "Du hast gerade eine Animation programmiert. Meta ist ein bisschen neidisch." },
        ] },
      },
      { art: "trick", titel: "Metas Zauberbühne", min: 12, programm: "keyframes", text: "<p>Bau eine kleine Szene, in der sich <b>etwas verwandelt</b>. Zum Beispiel: Die Sonne geht unter und wird zum Mond. Ein Ei wird ein Stern. Ein Tropfen wird eine Blume.</p>",
        daten: { werk: "zauber", start: { dauer: 4, grund: "himmel", ebenen: [] } },
        ziele: [
          { t: "Mindestens <b>drei Ebenen</b>.", wenn: w => ebenen(w).length >= 3, woran: w => `${ebenen(w).length} von 3` },
          { t: "Eine Form <b>verwandelt</b> sich in eine andere.", wenn: w => ebenen(w).some(E => E.art == "form" && E.keys.some(k => k.form != E.keys[0].form)) },
          { t: "Etwas <b>taucht auf oder verschwindet</b> über die Deckkraft.", wenn: w => ebenen(w).some(E => E.keys.some(k => k.d < 0.1) && E.keys.some(k => k.d > 0.8)) },
          { t: "Du benutzt mindestens <b>zwei verschiedene</b> Übergänge.", wenn: w => zuege(w).size >= 2, woran: () => "Klick unten auf einen blauen Balken und wähl rechts eine andere Kurve." },
          { t: "Vorhang auf!", wenn: w => w.gespielt > 0 && ebenen(w).length >= 3 },
        ],
        loesung: w => { w.nimm({ dauer: 4, grund: "nacht", ebenen: [{ n: "Sonne", keys: [{ x: 200, y: 200, form: "kreis", c: "#ffd21f", z: "weich" }, { t: 3, x: 700, form: "mond" }] }, { n: "Stern", keys: [{ x: 400, y: 100, form: "stern", d: 0, z: "los" }, { t: 2, d: 1 }] }, { n: "Wolke", keys: [{ x: 300, y: 300, form: "wolke" }, { t: 4, x: 800 }] }] }); w.gespielt = 1; },
      },
      { art: "aufgaben", titel: "Was weiß Meta?", min: 3,
        aufgaben: [
          ["In einer Animation fährt ein Auto. Was bewegt sich bei der Parallaxe am schnellsten?", ["Der Mond", "Die Berge", "*Das Gras ganz vorn"], "Je näher, desto schneller."],
          ["Was bedeutet repeatCount=\"indefinite\"?", ["Die Animation läuft einmal", "*Die Animation läuft endlos", "Die Animation ist unsichtbar"], "Indefinite heißt unbestimmt, also ohne Ende."],
        ] },
      { art: "spiel", name: "pal-code", titel: "Kays geheime Schublade", min: 10, zusatz: "Für Schnelle", wort: "Im Code",
        daten: { runden: [
          { text: "Lass den Stern eine <b>ganze Umdrehung</b> machen. In <b>to</b> fehlt der letzte Winkel.",
            code: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#1d2b57"/>\n  <g>\n    <path fill="#ffd21f"\n      d="M200 40L222 98L284 100L236\n      138L252 198L200 164L148 198L164\n      138L116 100L178 98Z"/>\n    <animateTransform\n      attributeName="transform"\n      type="rotate"\n      from="0 200 126"\n      to="0 200 126"\n      dur="3s"\n      repeatCount="indefinite"/>\n  </g>\n</svg>`,
            loesung: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#1d2b57"/>\n  <g>\n    <path fill="#ffd21f"\n      d="M200 40L222 98L284 100L236\n      138L252 198L200 164L148 198L164\n      138L116 100L178 98Z"/>\n    <animateTransform\n      attributeName="transform"\n      type="rotate"\n      from="0 200 126"\n      to="360 200 126"\n      dur="3s"\n      repeatCount="indefinite"/>\n  </g>\n</svg>`,
            tipp: "Die erste Zahl ist der Winkel, die beiden anderen sind der Drehpunkt. Eine ganze Umdrehung hat 360 Grad.",
            pruef: d => { const v = (d.querySelector("animateTransform")?.getAttribute("to") || "").trim().split(/[\s,]+/).map(Number); return Math.abs(v[0]) == 360 && v[1] == 200 && v[2] == 126 ? "" : "In to gehören drei Zahlen: 360 und der Drehpunkt 200 126."; }, gut: "Und weil fünf Zacken gleich sind, würden sogar 72 Grad für eine perfekte Schleife reichen. Erinnerst du dich an Lou?" },
          { text: "Baue einen <b>Countdown-Balken</b>: Der gelbe Balken soll in 5 Sekunden von Breite 360 auf 0 schrumpfen.",
            code: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#23292d"/>\n  <rect x="20" y="100" width="360"\n        height="40" fill="#ffd21f">\n\n  </rect>\n</svg>`,
            loesung: `<svg viewBox="0 0 400 240">\n  <rect width="400" height="240"\n        fill="#23292d"/>\n  <rect x="20" y="100" width="360"\n        height="40" fill="#ffd21f">\n    <animate attributeName="width"\n      values="360;0"\n      dur="5s"\n      repeatCount="indefinite"/>\n  </rect>\n</svg>`,
            tipp: "Die Eigenschaft heißt width. Alles andere kennst du schon.",
            pruef: d => { const a = d.querySelector("rect > animate"); if (!a) return "In die leere Zeile gehört ein animate."; if (a.getAttribute("attributeName") != "width") return "Welche Eigenschaft wird kleiner?"; const v = (a.getAttribute("values") || `${a.getAttribute("from")};${a.getAttribute("to")}`).split(";").map(Number); return v[0] == 360 && v[v.length - 1] == 0 && /^5s?$/.test((a.getAttribute("dur") || "").trim()) ? "" : "Die Werte: von 360 bis 0, in 5 Sekunden."; }, gut: "Fertig ist der Countdown. So einen kannst du auf jede Webseite setzen." },
        ] },
      },
    ],
  },

  // ---------- 12: An der langen Leine ----------
  {
    titel: "An der langen Leine", bild: "bilder/informatik/i282-12.svg", figur: F + "marion.svg", info: "Gelenke, Laufzyklus, Animationsprinzipien",
    material: PC,
    start: "Marion Ette hängt an Fäden. „Praktisch“, sagt sie. „Wenn mich jemand aufweckt, zieht er einfach.“ Heute ziehst du. Erst am Arm, dann am Bein, und am Ende tanzt sie. Ob sie will oder nicht.",
    schritte: [
      { art: "lies", titel: "Wo man sich drehen kann", min: 3, neben: true, bild: B + "gelenke.svg", alt: "Marion mit gelben Punkten an Schultern, Hüfte und Hals, daneben ein Arm, der sich um seine Schulter dreht",
        text: [
          "Eine Figur besteht aus Teilen: Kopf, Rumpf, Arme, Beine. Jedes Teil dreht sich um einen <b>Drehpunkt</b>, das Gelenk. Beim Arm ist das die Schulter, nicht die Mitte des Arms.",
          "Die Teile hängen aneinander. Neigt sich der Rumpf, gehen Arme und Kopf mit. Profis nennen das Gerüst dahinter <b>Rig</b>.",
          "Ein Schlüsselbild speichert dann eine ganze <b>Haltung</b>, also alle Winkel auf einmal. Zwischen zwei Haltungen rechnet der Computer jeden Winkel einzeln.",
        ],
        hilfe: ["Im Studio sind die Hände, Füße, der Kopf und die Brust gelbe Punkte. Zieh daran, den Rest macht das Gerüst."],
      },
      { art: "trick", titel: "Wink mal!", min: 8, programm: "keyframes", text: "<p>Zieh Marion an der <b>rechten Hand</b>. Sie soll zweimal winken.</p>",
        daten: { start: { dauer: 2, grund: "buehne", ebenen: [{ n: "Marion", art: "figur", f: "faultier", look: { dazu: ["locken"], wimpern: 1 }, keys: [{ x: 480, y: 300, b: 1.6, h: 1.6, c: "#b5946b" }] }] }, neu: [], grund: false, fest: ["Marion"], ausgabe: false, ...ZEIT },
        ziele: [
          { t: "Bei <b>0,5 s</b> ist die Hand <b>oben</b>, über dem Kopf.", wenn: w => (k => !!k?.pose?.aR && k.pose.aR[0] > 140)(bei(w, "Marion", 0.5)), tipp: "Zeit einstellen, dann den gelben Punkt an der Hand auf der rechten Seite im Bogen nach oben ziehen." },
          { t: "Bei <b>1 s</b> zeigt sie zur <b>Seite</b>, bei <b>1,5 s</b> wieder nach oben.", wenn: w => { const [a, b, c] = [0.5, 1, 1.5].map(t => bei(w, "Marion", t)?.pose?.aR?.[0]); return a > 140 && b < a - 25 && c > b + 25; }, tipp: "Für oben genügen zwei Klicks: bei 0,5 s auf „Kopieren“, bei 1,5 s auf „Einsetzen“." },
          { t: "Abspielen! Fehlt etwas? Lass sie dabei <b>lächeln</b> oder den Kopf neigen.", wenn: w => w.gespielt > 0 && w.K("Marion").some(k => Math.abs(k.pose?.kopf || 0) > 4 || (k.pose?.mund ?? 0.8) > 0.9 || (k.pose?.zu ?? 0.38) < 0.25), tipp: "Der gelbe Punkt am Kopf neigt ihn. Die Regler „Laune“ und „Müde“ stehen rechts." },
        ],
        loesung: w => { const P = (a, kopf) => ({ aR: [a, 0.94, -1], kopf }); w.nimm({ dauer: 2, grund: "buehne", ebenen: [{ n: "Marion", art: "figur", f: "faultier", look: { dazu: ["locken"], wimpern: 1 }, keys: [{ x: 480, y: 300, b: 1.6, h: 1.6, c: "#b5946b", pose: P(20, 0), z: "weich" }, { t: 0.5, pose: P(165, 8), z: "weich" }, { t: 1, pose: P(115, 0), z: "weich" }, { t: 1.5, pose: P(165, 8), z: "weich" }, { t: 2, pose: P(20, 0) }] }] }); w.gespielt = 1; },
        ende: "Marion hat gewunken. Im Publikum winken siebzehn Leute zurück.",
      },
      { art: "spiel", name: "pal-salat", wort: "Puzzle", titel: "Acht Bilder für zwei Schritte", min: 7, info: "Gehen ist eine Schleife, der <b>Laufzyklus</b>. Das schwarze Bein ist das vordere, das graue das hintere.",
        daten: { runden: [
          { werk: "laufzyklus", zeiten: [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84], fest: 1, aus: [310, 70, 340, 450], text: "Bild 1 liegt schon da: Das <b>schwarze</b> Bein ist gerade vorn aufgetreten. Wie geht es weiter?", gut: "Er geht! Bild 5 sieht aus wie Bild 1, nur mit vertauschten Beinen. Deshalb muss man eigentlich nur vier Haltungen zeichnen." },
        ] },
      },
      { art: "trick", titel: "Ein Fuß nach dem anderen", min: 12, programm: "keyframes", text: "<p>Der erste Doppelschritt ist fertig. Lass die Figur <b>weitergehen</b>, bis sie rechts ankommt. Du brauchst dafür keine einzige neue Haltung.</p>",
        daten: { start: { dauer: 2.4, grund: "raster", ebenen: [{ n: "Läufer", art: "figur", f: "strich", keys: [["kontakt", 0], ["vorbei", 0.3], ["kontakt2", 0.6], ["vorbei2", 0.9]].map(([k, t], i) => ({ t, x: 110 + i * 90, y: 358, b: 1.35, h: 1.35, pose: WERKE282.SCHRITTE[k] })) }] }, neu: [], grund: false, fest: ["Läufer"], ausgabe: false, ...ZEIT },
        ziele: [
          { t: "Geh zum ersten Schlüsselbild und drück rechts auf <b>Kopieren</b>. Geh zu <b>1,2 s</b>, drück auf <b>Einsetzen</b> und schieb die Figur auf ihren <b>neuen Platz</b>.", wenn: w => (k => !!k && k.pose?.bR?.[0] > 20 && k.x > 400 && k.x < 540)(bei(w, "Läufer", 1.2, 0.07)), tipp: "Die Schritte sind 90 Pixel weit. Nach 110, 200, 290 und 380 kommt ungefähr 470." },
          { t: "Mach dasselbe mit den anderen drei Haltungen: bei <b>1,5</b>, <b>1,8</b> und <b>2,1 s</b>.", wenn: w => { const K = w.K("Läufer"); return K.length >= 8 && K.slice(1).every((k, i) => k.x > K[i].x + 20) && (bei(w, "Läufer", 1.8, 0.07)?.pose?.bR?.[0] ?? 0) < -20; }, woran: w => `${w.K("Läufer").length} von 8 Schlüsselbildern`, tipp: "Reihenfolge wie beim ersten Mal: Haltung 2 bei 1,5, Haltung 3 bei 1,8, Haltung 4 bei 2,1. Jedes Mal 90 Pixel weiter rechts." },
          { t: "Abspielen. Rutschen die Füße?", wenn: w => w.gespielt > 0 && w.K("Läufer").length >= 8 },
          { t: "Was siehst du, wenn die Figur <b>zu langsam</b> wandert, aber schnell strampelt?", frage: ["*Sie läuft wie auf glattem Eis", "Sie wird größer", "Sie geht rückwärts"], falsch: "Denk daran, wie es aussieht, wenn die Räder durchdrehen." },
        ],
        loesung: w => { const S = ["kontakt", "vorbei", "kontakt2", "vorbei2"]; w.nimm({ dauer: 2.4, grund: "raster", ebenen: [{ n: "Läufer", art: "figur", f: "strich", keys: Array.from({ length: 8 }, (_, i) => ({ t: +(i * 0.3).toFixed(1), x: 110 + i * 90, y: 358, b: 1.35, h: 1.35, pose: WERKE282.SCHRITTE[S[i % 4]] })) }] }); w.gespielt = 1; },
        ende: "Vier Haltungen, unendlich viele Schritte. Das mögen Faultiere: einmal arbeiten, immer wieder benutzen.",
      },
      { art: "spiel", name: "pal-zuordnen", wort: "Schau genau", titel: "Sechs Tricks der Profis", min: 7, info: "In den Trickfilmstudios der 1930er-Jahre entstanden <b>zwölf Prinzipien</b>, die Bewegungen lebendig machen. Sechs davon siehst du hier.",
        daten: { frage: "Welches Prinzip zeigt", falsch: "Schau, was an der Bewegung besonders ist.", filme: [
          { werk: "stauchen", karte: "Stauchen und Strecken", warum: "Platt beim Aufprall, lang im Flug: Er wirkt weich." },
          { werk: "ausholen", karte: "Ausholen", warum: "Erst ein kleines Stück zurück, dann los. So weiß das Auge: Gleich passiert etwas." },
          { werk: "nachziehen", karte: "Nachschwingen", warum: "Der Wagen steht schon, die Antenne wackelt noch. Lose Teile kommen immer später an." },
          { werk: "boegen", karte: "Bögen", warum: "Kein gerader Strich, sondern ein Schwung. So bewegen sich Arme, Köpfe und geworfene Dinge." },
          { werk: "bremsen", karte: "Anfahren und Bremsen", warum: "Langsam los, schnell in der Mitte, langsam ans Ziel." },
          { werk: "uebertreiben", karte: "Übertreiben", warum: "So springt niemand wegen einer Torte. Genau deshalb ist es lustig." },
        ] } },
      { art: "trick", titel: "Marions Auftritt", min: 8, programm: "keyframes", text: "<p>Musik! Lass Marion <b>tanzen</b>, als Endlosschleife.</p>",
        daten: { werk: "tanz", start: { dauer: 2, grund: "buehne", ebenen: [{ n: "Marion", art: "figur", f: "faultier", look: { dazu: ["locken"], wimpern: 1 }, keys: [{ x: 480, y: 310, b: 1.4, h: 1.4, c: "#b5946b" }] }] } },
        ziele: [
          { t: "Mindestens <b>vier verschiedene Haltungen</b>, und auch die Beine machen mit.", wenn: w => { const K = w.K("Marion"); return new Set(K.map(k => JSON.stringify(k.pose))).size >= 4 && K.some(k => ["bL", "bR"].some(b => k.pose?.[b] && Math.abs(k.pose[b][0] - 6) > 12)); }, woran: w => `${new Set(w.K("Marion").map(k => JSON.stringify(k.pose))).size} von 4 Haltungen` },
          { t: "Die letzte Haltung ist <b>dieselbe wie die erste</b>, damit nichts ruckt.", wenn: w => { const K = w.K("Marion"); const [a, e] = [K[0], K[K.length - 1]]; return K.length >= 4 && e.t >= w.werk.dauer - 0.15 && JSON.stringify(a.pose) == JSON.stringify(e.pose) && Math.hypot(a.x - e.x, a.y - e.y) < 8; }, tipp: "Geh auf 0 und drück rechts auf „Kopieren“. Geh ganz ans Ende und drück auf „Einsetzen“." },
          { t: "Applaus! Schau dir den Tanz an.", wenn: w => w.gespielt > 0 && w.K("Marion").length >= 4 },
        ],
        loesung: w => { const P = (a, b) => ({ aL: [a, 0.9, -1], aR: [200 - a, 0.9, -1], bL: [b, 0.9, 1], bR: [30 - b, 0.9, 1] }); w.nimm({ dauer: 2, grund: "buehne", ebenen: [{ n: "Marion", art: "figur", f: "faultier", look: { dazu: ["locken"], wimpern: 1 }, keys: [P(60, 4), P(140, 28), P(100, 10), P(40, 2), P(60, 4)].map((pose, i) => ({ t: i * 0.5, x: 480, y: 310, b: 1.4, h: 1.4, c: "#b5946b", pose, z: "weich" })) }] }); w.gespielt = 1; },
      },
      { art: "trick", titel: "Dein Gang", min: 12, zusatz: "Für Schnelle", programm: "keyframes", text: "<p>Jeder Mensch geht anders. Lass die Strichfigur <b>müde</b>, <b>stolz</b> oder <b>schleichend</b> gehen. Andere sollen raten, was es ist.</p>",
        daten: { werk: "gang", start: { dauer: 2.4, grund: "raster", ebenen: [{ n: "Läufer", art: "figur", f: "strich", keys: [["kontakt", 0], ["vorbei", 0.6], ["kontakt2", 1.2], ["vorbei2", 1.8], ["kontakt", 2.4]].map(([k, t]) => ({ t, x: 480, y: 340, b: 1.5, h: 1.5, pose: WERKE282.SCHRITTE[k] })) }] } },
        ziele: [
          { t: "Ändere den <b>Rumpf</b> und den <b>Kopf</b> in allen fünf Haltungen deutlich.", wenn: w => w.K("Läufer").length >= 5 && w.K("Läufer").every(k => Math.abs((k.pose?.rumpf ?? 6) - 6) + Math.abs(k.pose?.kopf ?? 0) > 9), tipp: "Müde: Rumpf und Kopf nach vorn. Stolz: Rumpf nach hinten, Kopf hoch." },
          { t: "Hat es jemand <b>erraten</b>?", frage: ["*Ja, beim ersten Mal", "Noch nicht"], falsch: "Übertreib! Das war Trick Nummer sechs." },
        ],
        loesung: w => w.nimm({ dauer: 2.4, grund: "raster", ebenen: [{ n: "Läufer", art: "figur", f: "strich", keys: ["kontakt", "vorbei", "kontakt2", "vorbei2", "kontakt"].map((k, i) => ({ t: +(i * 0.6).toFixed(1), x: 480, y: 340, b: 1.5, h: 1.5, pose: { ...WERKE282.SCHRITTE[k], rumpf: 22, kopf: 20 } })) }] }),
      },
    ],
  },

  // ---------- 13: Bitte nicht klatschen ----------
  {
    titel: "Bitte nicht klatschen", bild: "bilder/informatik/i282-13.svg", figur: F + "intro.svg", info: "Ein eigenes Intro entwerfen und animieren",
    material: PC + ", auf Wunsch das Motiv aus dem Modul Computergrafik",
    start: "Hinter dem großen Blatt raschelt es. „Muss ich wirklich vor die Leute?“, flüstert Intro Vert. „Kann nicht einfach jemand einen Vorspann zeigen, und ich bleibe hier?“ Kann man. Genau dafür gibt es Intros.",
    schritte: [
      { art: "werkzeug", name: "pal-schau", titel: "Drei Intros, ein Kino", min: 4, info: "Ein <b>Intro</b> ist ein kurzer Vorspann für einen Film, einen Kanal oder eine App. Welches gefällt dir?",
        daten: { schrift: true, filme: [{ werk: "introwild", n: "A" }, { werk: "introkurz", n: "B" }, { werk: "introgut", n: "C" }] } },
      { art: "aufgaben", titel: "Was stimmt da nicht?", min: 4, info: "Nicht mehr sicher, wie sie aussahen? Blättere einfach zurück.",
        aufgaben: [
          ["Was ist das größte Problem bei Intro A?", ["Es hat keine Farben", "*Alles bewegt sich gleichzeitig, man weiß nicht, wohin man schauen soll", "Es ist zu leise"], "Ein Blickfang genügt. Der Rest hält still oder kommt danach."],
          ["Was ist das größte Problem bei Intro B?", ["*Die Schrift ist schneller weg, als man sie lesen kann", "Der Hintergrund ist zu dunkel", "Es hat zwei Schriften"], "Eine Viertelsekunde reicht niemandem zum Lesen, schon gar nicht im Filmpalast."],
          ["Warum wirkt Intro C am besten?", ["Weil es am längsten dauert", "Weil der Mond gelb ist", "*Weil eins nach dem anderen kommt und der Schluss stehen bleibt"], "Erst der Mond, dann der Name, dann die Zeile darunter. Und am Ende Ruhe."],
        ] },
      { art: "lies", titel: "Das Rezept", min: 2, figur: " ",
        text: [
          karten("weiss", [
            ["", "1 Kurz", "3 bis 6 Sekunden. Danach will man den Film sehen."],
            ["", "2 Nacheinander", "Immer nur <b>ein</b> Ding zieht den Blick auf sich."],
            ["", "3 Lesbar", "Große Schrift, kräftiger Kontrast, lang genug zu sehen."],
            ["", "4 Ruhiger Schluss", "Die letzte Sekunde steht alles still."],
          ]),
          "Wofür ist deines? Für euren Trickfilm, eure Klasse, deinen Verein, einen erfundenen Kanal? Schreib keinen <b>echten Nachnamen</b> hinein, wenn du es später veröffentlichen willst.",
        ],
      },
      { art: "frei", titel: "Mini-Storyboard", min: 5, zwei: true, info: "Drei Sätze, bevor du loslegst. Es spart dir zwanzig Minuten.", felder: [
        ["Was sieht man zuerst?", "Ein leerer Nachthimmel. Von unten steigt langsam ein Mond auf."],
        ["Was kommt dann, und wie bewegt es sich?", "Der Name rutscht von links herein und bremst weich ab."],
        ["Wie sieht das letzte Bild aus?", "Mond oben, Name in der Mitte, darunter „Kino für Langsame“. Alles steht eine Sekunde."],
      ] },
      { art: "trick", titel: "Dein Intro", min: 20, programm: "keyframes", text: "<p>Bau es Schritt für Schritt. Erst das <b>letzte Bild</b>, in dem alles an seinem Platz ist, dann der Weg dorthin.</p>",
        daten: { werk: "intro", start: { dauer: 4, grund: "nacht", ebenen: [] } },
        ziele: [
          { t: "Mindestens <b>drei Ebenen</b>, eine davon ist <b>Text</b>.", wenn: w => ebenen(w).length >= 3 && ebenen(w).some(E => E.art == "text"), woran: w => `${ebenen(w).length} ${ebenen(w).length == 1 ? "Ebene" : "Ebenen"}${ebenen(w).some(E => E.art == "text") ? "" : ", noch ohne Text"}`, tipp: "Dein Motiv aus dem Modul Computergrafik holst du bei „+ Objekt“ mit „Bild laden“, als SVG oder PNG." },
          { t: "Mindestens zwei Ebenen <b>bewegen</b> sich, mit <b>zwei verschiedenen</b> Übergängen.", wenn: w => ebenen(w).filter(bewegt).length >= 2 && zuege(w).size >= 2, tipp: "So baust du rückwärts: Stell die Zeit auf 1,5 s und drück auf „◆ Schlüsselbild hier“. Geh dann auf 0 und zieh das Objekt aus dem Bild." },
          { t: "Es dauert <b>3 bis 6 Sekunden</b>.", wenn: w => w.werk.dauer >= 3 && w.werk.dauer <= 6 && ebenen(w).length >= 3 },
          { t: "In der <b>letzten Sekunde</b> steht alles still.", wenn: w => ebenen(w).length >= 3 && ebenen(w).every(E => { const [a, b] = [TWEEN.wert(E, w.werk.dauer - 0.85), TWEEN.wert(E, w.werk.dauer)]; return Math.hypot(a.x - b.x, a.y - b.y) < 3 && Math.abs(a.w - b.w) < 2 && Math.abs(a.d - b.d) < 0.05 && Math.abs(a.b - b.b) < 0.03; }), tipp: "Setz die letzten Schlüsselbilder mindestens eine Sekunde vor das Ende. Oder mach das Intro eine Sekunde länger." },
          { t: "Spiel es ab und sichere unter „Speichern“ die <b>Projektdatei</b>.", wenn: w => w.gespielt > 0 && !!w.fertig.datei },
        ],
        loesung: w => { w.nimm({ dauer: 4, grund: "nacht", ebenen: [{ n: "Mond", keys: [{ x: 480, y: 640, b: 2, h: 2, c: "#ffe38a", z: "stopp" }, { t: 1.2, y: 190 }] }, { n: "Titel", art: "text", text: "Hallo", keys: [{ x: -300, y: 340, c: "#ffffff", z: "stopp" }, { t: 1.5, x: 480 }] }, { n: "Stern", keys: [{ x: 200, y: 120, b: 0.4, h: 0.4, form: "stern", c: "#ffd21f", d: 0, z: "weich" }, { t: 2, d: 1 }] }] }); w.gespielt = 1; w.fertig.datei = { groesse: 1 }; },
      },
      { art: "auftrag", titel: "Zwei Sterne, ein Wunsch", min: 5, wort: "Zu zweit", zeichen: "team", liste: [
        "Tauscht die Plätze und schaut das Intro der anderen Person <b>dreimal</b> an.",
        "Sagt zwei Dinge, die euch gefallen. Genau, nicht nur „cool“.",
        "Sagt einen Wunsch: Was würdet ihr anders machen?",
        "Ändert eine Sache. Nur eine.",
      ] },
      { art: "check", titel: "Rezept-Check", min: 3, liste: [
        "Mein Intro dauert höchstens 6 Sekunden.",
        "Man kann den Text in Ruhe zweimal lesen.",
        "Es zappelt nie mehr als eine Sache auf einmal.",
        "Alle Bilder und Schriften darin darf ich benutzen.",
        "Die Projektdatei (.key) ist gespeichert, und ich weiß, wo.",
      ] },
      { art: "trick", titel: "Und der Abspann?", min: 12, zusatz: "Für Schnelle", programm: "keyframes", text: "<p>Was sich öffnet, muss sich auch schließen. Bau einen <b>Abspann</b>, der zu deinem Intro passt.</p>",
        daten: { werk: "outro", start: { dauer: 5, grund: "nacht", ebenen: [] } },
        ziele: [
          { t: "Mindestens <b>zwei Textzeilen</b> wandern nach oben.", wenn: w => ebenen(w).filter(E => E.art == "text" && E.keys.length > 1 && E.keys.at(-1).y < E.keys[0].y - 100).length >= 2 },
          { t: "Etwas aus deinem Intro kommt noch einmal vor, zum Beispiel eine Farbe oder Form.", frage: ["*Stimmt", "Noch nicht"] },
        ],
        loesung: w => w.nimm({ dauer: 5, grund: "nacht", ebenen: ["Regie: Mia", "Musik: Ben"].map((text, i) => ({ n: text, art: "text", text, keys: [{ x: 480, y: 640 + i * 100, b: 0.6, h: 0.6, c: "#ffffff" }, { t: 5, y: 200 + i * 100 }] })) }),
      },
    ],
  },

  // ---------- 14: Vorhang auf! ----------
  {
    titel: "Vorhang auf!", bild: "bilder/informatik/i282-14.svg", figur: F + "theo.svg", info: "Formate, Umwandeln, Premiere, Berufe",
    material: PC + ", Beamer und Lautsprecher",
    start: "Der rote Teppich liegt. Er ist aus Blättern, aber sie sind rot. Theo End poliert den Goldenen Ast. Hek Tick sitzt in der ersten Reihe und zappelt nicht. Fast nicht. Gleich geht das Licht aus.",
    schritte: [
      { art: "lies", titel: "Gleicher Film, andere Dose", min: 4, figur: " ",
        text: [
          karten("weiss", [
            ["", "SVG", "Vektor. Winzig, in jeder Größe scharf, aber ohne Ton. Für <b>Webseiten und Apps</b>."],
            ["", "GIF", "Pixel. Läuft überall von selbst, 256 Farben, kein Ton. Für <b>Chats und Mails</b>."],
            ["", "MP4", "Film mit <b>Ton</b> und Millionen Farben, gut verdichtet. Für <b>Kino, Handy, Präsentation</b>. Der kleine Bruder im Web heißt WebM."],
            ["", "Einzelbilder", "Ein Ordner voller PNG oder JPG. Groß, aber verlustfrei. Zum <b>Weiterbearbeiten und Drucken</b>."],
          ]),
          "Eine Datei in ein anderes Format umzuwandeln heißt <b>Konvertieren</b>. Das geht fast immer nur in eine Richtung gut: Aus <b>Vektor wird leicht Pixel</b>. Zurück geht es nicht mehr, denn Schlüsselbilder und Ebenen sind dann verloren. Heb deshalb immer die <b>Projektdatei</b> auf.",
        ],
        hilfe: ["Umwandeln kann das Studio selbst. Für fremde Videos gibt es freie Programme, zum Beispiel HandBrake. Lade nichts Persönliches auf irgendeine Umwandel-Webseite hoch."],
      },
      { art: "spiel", name: "pal-format", wort: "Berate die Kunden", titel: "Theos Filmverleih", min: 6, info: "Jeder will etwas anderes. Welches Format gibst du mit?",
        daten: { formate: { svg: ["SVG", "Vektor, ohne Ton"], gif: ["GIF", "Schleife, 256 Farben"], mp4: ["MP4", "Film mit Ton"], bilder: ["Einzelbilder", "ein Ordner PNG"] }, kunden: [
          { wer: "Hek Tick", bild: F + "hektick.svg", text: "Ein Sticker für meinen Chat! Muss sofort loslaufen, immer wieder, ohne dass jemand tippt!", gut: ["gif"], ja: "GIF! Läuft im Chat von selbst und ewig im Kreis. Wie Hek Tick.", nein: { svg: "Die meisten Messenger zeigen SVG gar nicht an.", mp4: "Ein Video muss man im Chat meistens erst antippen.", bilder: "Achtzig Dateien in den Chat? Bitte nicht." } },
          { wer: "Anni Mation", bild: F + "anni.svg", text: "Mein Trickfilm für die große Leinwand. Mit Musik und Applaus am Ende.", gut: ["mp4"], ja: "MP4: viele Farben, guter Ton, läuft auf jedem Beamer.", nein: { svg: "SVG kann keinen Ton, und Fotos werden darin riesig.", gif: "Ohne Ton und mit 256 Farben? Anni weint.", bilder: "Dann müsste jemand sehr schnell weiterklicken." } },
          { wer: "Ada aus der Web-AG", bild: F + "ada.svg", text: "Ein Logo, das sich auf unserer Webseite dreht. Auf dem Handy und auf dem Riesenbildschirm gestochen scharf.", gut: ["svg"], ja: "SVG wird für jede Größe neu gezeichnet und lädt in einem Augenblick.", nein: { gif: "Auf dem Riesenbildschirm sieht man jedes Pixel.", mp4: "Ein Film mit Abspielknopf als Logo? Und scharf ist er auch nur in einer Größe.", bilder: "Die Webseite will eine Datei, keinen Ordner." } },
          { wer: "Flip Buch", bild: F + "flip.svg", text: "Ich will jedes Bild ausdrucken, ausschneiden und daraus ein Daumenkino machen.", gut: ["bilder"], ja: "Jedes Bild als eigene Datei. Die Schere freut sich.", nein: { svg: "Ein bewegtes SVG ist eine einzige Datei. Ausdrucken kannst du nur einen Moment davon.", gif: "Da müsstest du die Bilder erst wieder herausholen, und Farben fehlen auch schon.", mp4: "Aus einem Film muss man jedes Bild mühsam herausfischen." } },
          { wer: "Karl", bild: F + "karl-bild.svg", text: "In meinem Referat soll auf Folie 3 ein Pfeil blinken. Ohne Ton, einfach immer weiter, auch auf dem alten Schulrechner.", gut: ["gif", "svg"], ja: "Ein kleines GIF klappt in jedem Präsentationsprogramm. Ein SVG wäre schärfer, blinkt aber nicht überall.", nein: { mp4: "Geht, aber für einen blinkenden Pfeil ist ein ganzer Film übertrieben, und er startet erst auf einen Klick.", bilder: "Dann blinkt nichts." } },
          { wer: "Kay Frame", bild: F + "kay.svg", text: "Ich will in einem Jahr noch die Farbe ändern können. Was soll ich aufheben?", gut: ["svg"], ja: "Am besten die Projektdatei. Aus dieser Liste ist SVG die richtige Wahl, da bleiben alle Formen einzeln erhalten.", nein: { gif: "Da sind nur noch Pixel drin. Farbe ändern heißt: jedes Bild neu anmalen.", mp4: "Im Film ist alles zu Pixeln zusammengebacken.", bilder: "Du könntest jedes Bild einzeln übermalen. Kay schläft schon beim Gedanken daran ein." } },
        ] },
      },
      { art: "trick", titel: "Einmal alles, bitte", min: 8, programm: "keyframes", text: "<p>Gib dein Intro in <b>drei Formaten</b> aus und vergleiche die Dateigrößen.</p>",
        daten: { werk: "intro", start: { dauer: 3, grund: "nacht", ebenen: [] } },
        ziele: [
          { t: "Dein Intro ist da. Wenn nicht: „Speichern“ und <b>Projektdatei öffnen</b>.", wenn: w => ebenen(w).length >= 1, tipp: "Datei verloren? Mit „+ Objekt“ ist in einer Minute etwas Neues gebaut, das sich bewegt." },
          { t: "Speichere es als <b>SVG</b>, als <b>GIF</b> und als <b>Film</b>.", wenn: w => !!w.fertig.svg && !!w.fertig.gif && !!w.fertig.film, woran: w => ["svg", "gif", "film"].filter(a => w.fertig[a]).map(a => `${a == "film" ? "Film" : a.toUpperCase()}: ${FILM.megabyte(w.fertig[a].groesse)}`).join(", ") },
          { t: "Welche Datei ist mit Abstand die <b>kleinste</b>?", frage: ["*Das SVG", "Das GIF", "Der Film"], falsch: "Die Größen stehen in der Meldung und bei deinen Downloads." },
          { t: "Warum?", frage: ["Weil SVG weniger Farben hat", "*Weil darin nur Formen und Schlüsselbilder stehen, nicht jedes einzelne Pixel", "Weil es kürzer dauert"] },
        ],
        loesung: w => { w.nimm({ dauer: 3, grund: "nacht", ebenen: [{ n: "Stern", keys: [{ x: 200, y: 200, form: "stern" }, { t: 2, x: 700 }] }] }); w.fertig = Object.assign(w.fertig, { svg: { groesse: 3000 }, gif: { groesse: 90000 }, film: { groesse: 500000 } }); },
      },
      { art: "schloesser", titel: "Die Kinokasse", min: 6, info: "Fünf Schlösser, dann geht das Licht aus.",
        aufgaben: [
          ["Ein Film hat 24 fps und dauert 15 Sekunden. Wie viele Bilder sind das?", "360", "24 × 15 = 360"],
          ["Wie heißt ein Bild, das du bei der Vektoranimation selbst festlegst?", "Schlüsselbild~Keyframe~Schluesselbild~ein Schlüsselbild", "Schlüsselbild oder Keyframe"],
          ["Zwei Schlüsselbilder: x = 200 und x = 600, dazwischen ein einziges Bild, gleichmäßig. Wo steht das Objekt?", "400", "Genau in der Mitte: (200 + 600) : 2 = 400"],
          ["Ein Gummiball ist beim Aufprall 62,5 % hoch. Wie breit ist er? (in Prozent)", "160~160 %", "1 : 0,625 = 1,6, also 160 %"],
          ["Du hast 200 Fotos von einer Knetfigur. Welche Art von Animation ist das?", ["*Einzelbildanimation", "Vektoranimation", "Parallaxe"], "Jedes Bild wurde von Hand gemacht."],
        ], ende: "Alle Türen sind offen. Popcorn gibt es links." },
      { art: "auftrag", titel: "Premiere!", min: 14, wort: "Alle zusammen", zeichen: "team", info: "Licht aus, Handys aus, Faultiere an.", liste: [
        "Jedes Team zeigt seinen <b>Stop-Motion-Film</b>. Ansage: nur der Titel.",
        "Danach laufen die <b>Intros</b>, wer mag.",
        "Jede Person hat drei Stimmen für den <b>Goldenen Ast</b>: beste Geschichte, schönste Bewegung, lustigste Pause.",
        "Nach jedem Film sagen zwei Leute, was ihnen besonders gefallen hat. Applaus. Immer.",
      ], hilfe: ["In der Übersicht des Moduls gibt es den Knopf „Film ab!“. Dort laufen auch eure eigenen Animationen, solange die Seite offen ist."] },
      { art: "lies", titel: "Kann man davon leben?", min: 3, figur: F + "theo.svg",
        text: [
          "Ja. Animation steckt in Spielen, Werbung, Apps, Erklärfilmen, Medizin und Architektur. Nach der Realschule führen mehrere Wege dorthin:",
          karten("weiss tipps", [
            ["", "Mediengestalter/-in", "Digital und Print oder Bild und Ton. Ausbildung in Betrieb und Berufsschule, drei Jahre."],
            ["", "Gestalter/-in für immersive Medien", "3D-Welten, VR und Animation. Den Ausbildungsberuf gibt es erst seit <b>August 2023</b>."],
            ["", "Fachoberschule Gestaltung", "Mit dem Fachabitur an eine Hochschule, zum Beispiel für Animation oder Game Design."],
          ]),
          "Bei allen dreien hilft eine <b>Mappe</b> mit eigenen Arbeiten. Die ersten beiden Stücke hast du schon: einen Film und ein Intro.",
        ],
      },
      { art: "check", titel: "Aufräumen", min: 2, liste: [
        "Mein Film, mein Intro und die Projektdateien liegen in meiner ByCS-Drive.",
        "Auf dem Schulgerät ist das Häkchen „Auf diesem Gerät merken“ wieder aus.",
        "Aufnahmen, auf denen andere zu hören oder zu sehen sind, habe ich gelöscht oder nachgefragt.",
      ] },
      { art: "trick", titel: "Beide Welten", min: 15, zusatz: "Für Schnelle", programm: "stopmotion", text: "<p>Setz dein weiches Intro vor euren geruckelten Film. Das Studio macht aus der Animation <b>Einzelbilder</b>.</p>",
        daten: { projekt: "film", fps: 8 },
        ziele: [
          { t: "Öffne unter „Fertig“ das <b>Projekt</b> eures Stop-Motion-Films.", wenn: w => w.zahl() >= 8 },
          { t: "Geh auf „Fotos“, drück auf <b>Bilder laden</b> und wähl die Projektdatei deines Intros. Sie endet auf <b>.key</b>.", wenn: w => w.animationen > 0, tipp: "Noch keine Datei? Im Keyframe-Studio heißt sie unter „Speichern“ Projektdatei." },
          { t: "Schau dir beides hintereinander an.", wenn: w => w.gespielt > 0 && w.animationen > 0 },
          { t: "Warum ruckelt dein Intro jetzt auch?", frage: ["Weil beim Umwandeln Farben verloren gehen", "*Weil der Film eine niedrige Bildrate hat und nur wenige Zwischenbilder übrig bleiben", "Weil die Schlüsselbilder zu weit auseinanderliegen"], falsch: "Wie viele Bilder zeigt euer Film in der Sekunde? Und wie viele zeigt das Keyframe-Studio?" },
        ],
        loesung: async w => { const L = await TRICKSTAND.probe(); w.nimm({ name: "Flucht", fps: 8, bilder: L.map(f => ({ f, h: 1 })) }); w.animationen = 1; w.gespielt = 1; },
        ende: "Ein Vektorfilm als Einzelbilder: Das war gerade <b>Konvertieren</b>.",
      },
    ],
  },
);
}

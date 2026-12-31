/* Modul 2.6.1 Modellieren und Codieren von Algorithmen, für alle Zweige in Klasse 9: „Pythia versteht dich“.
   Grundlage: LehrplanPLUS Informationstechnologie, Realschule, Modul 2.6.1 (ca. 14 Stunden).
   Texte, Aufgaben, Programme und Bilder sind selbst erstellt.

   Der Rahmen: Pythia, eine Python mit Headset, ist die Dolmetscherin der Reptilienstation „Schuppenglück“ in München. Sie
   versteht nur Python und nimmt alles wörtlich. Nach einem Stromausfall wird jede Stunde ein Terrarium neu programmiert.
   Programmiert wird in der eigenen Python-Werkstatt (js/python). Dort steht in aufgabe.js, was ein Schritt { art: "python" }
   und { art: "planer" } alles kann, und in pruefen.js, wie geprüft wird.
   Spiele: js/werkzeuge/werkzeuge-2-6-1.js, Geschichte: js/geschichten/pythia.js, Projekte: projekte-2-6-1.js,
   Bilder: erzeuger/bilder-2-6-1.py, Blätter: erzeuger/blaetter-2-6-1.py.
   tests/modul-2-6-1.py rechnet alle Musterlösungen nach. */
{
const FIG = "bilder/figuren/";
const B = "bilder/python/";
// Python-Text im Satz: Zeichen wie < werden umgewandelt und eingefärbt
const c = t => `<code class="pyc">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code>`;
const pre = t => `<pre class="code pyc">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>`;

THEMEN.i261.kapitel = [
  /* ================================================ 1 ================================================ */
  {
    titel: "Wörtlich genommen", bild: "bilder/informatik/i261-1.svg", figur: FIG + "pythia-stutzt.svg", info: "Was ein Algorithmus ist und warum Pythia alles genau so macht, wie du es sagst",
    material: "Papier und Bleistift, eine Partnerin oder einen Partner",
    start: "Stromausfall in der Münchner Reptilienstation „Schuppenglück“! Licht, Heizung, Futter: Die ganze Steuerung ist gelöscht. Zum Glück gibt es Pythia.",
    schritte: [
      { art: "lies", titel: "Pythia hat Nachtdienst", min: 4, bild: B + "szene-stromausfall.svg", alt: "Pythia, eine blaue Python mit Headset, leuchtet mit der Taschenlampe in eine dunkle Station. In den Terrarien sieht man nur Augen.", neben: true,
        text: [
          "Pythia ist die <b>Dolmetscherin</b> der Station. Sie übersetzt zwischen Menschen und Geräten.",
          "Zwei Dinge musst du über sie wissen:",
          "<ul><li>Sie versteht nur eine Sprache: <b>Python</b>.</li><li>Sie nimmt alles wörtlich. Was du meinst, ist ihr egal. Es zählt, was du sagst.</li></ul>",
        ],
        stopp: "Wann hat dich zuletzt jemand zu wörtlich genommen? Erzählt euch ein Beispiel.",
        hilfe: ["Computer raten nicht. Sie machen genau das, was im Programm steht: nicht mehr, nicht weniger und genau in dieser Reihenfolge."],
      },
      { art: "spiel", titel: "Wörtlich!", min: 8, name: "pythia-woertlich", wort: "Gib Anweisungen", info: "Sag Pythia Schritt für Schritt, was sie tun soll. Sie macht genau das, was in ihrer Liste steht. Mitdenken kann sie nicht." },
      { art: "ordnen", titel: "Algorithmus oder nicht?", min: 5, info: "Ein <b>Algorithmus</b> ist eine Anleitung, die Schritt für Schritt zum Ziel führt. Jeder Schritt ist eindeutig, und irgendwann ist Schluss.",
        gruppen: ["Algorithmus", "keiner"],
        dinge: [["Bauanleitung für ein Regal, Bild für Bild", 0], ["„Mach das Terrarium irgendwie schön.“", 1], ["U-Bahn: zwei Stationen fahren, dann umsteigen in die U3", 0], ["„Rühr um. Rühr um. Rühr um …“ ohne Ende", 1], ["Schriftlich dividieren", 0], ["„Gib so viel Futter, wie es sich richtig anfühlt.“", 1]],
        hilfe: ["Stell dir vor, Pythia bekommt den Zettel. Kann sie jeden Schritt ausführen, ohne nachzufragen? Und wird sie fertig?", "„Irgendwie“ und „richtig anfühlen“ sind für Pythia keine Anweisungen."],
      },
      { art: "spiel", titel: "Bildfunk", min: 9, name: "pythia-funk", wort: "Zu zweit", zeichen: "team", info: "Jetzt seid ihr selbst Mensch und Computer: Eine Person beschreibt ein geheimes Bild, die andere zeichnet es nach." },
      { art: "python", titel: "Dein erstes Programm", min: 11, stufen: [
        { text: `Happs, der Futterroboter, soll zur Ladestation mit dem Blitz. Drück auf <b>Start</b> und schau, wie weit er kommt. Dann schreib die fehlenden Befehle in das Programm, jeden in eine eigene Zeile: ${c("vor()")}, ${c("links()")} oder ${c("rechts()")}.`,
          sagt: "Das ist dein Programm. Drück auf Start, dann führe ich es aus, Zeile für Zeile.",
          buehne: "happs", karten: [["########", "#>...###", "####.###", "####..F#", "########"]],
          anfang: `from happs import *

vor()
vor()
`,
          loesung: `from happs import *

vor()
vor()
vor()
rechts()
vor()
vor()
links()
vor()
vor()`,
          hilfe: [`Klick im Programm unter das letzte ${c("vor()")} und tipp den nächsten Befehl. Nach jeder neuen Zeile kannst du wieder starten.`, `Rechts und links meint Happs aus seiner Sicht. Schau auf den gelben Schnabel. Bei ${c("rechts()")} dreht er sich nur, er fährt noch nicht.`],
        },
        { text: `Unterwegs hat jemand Hunger. Halt auf seinem Feld an und ruf ${c("fuettern()")} auf. Danach geht es zur Ladestation.`,
          buehne: "happs", karten: [["########", "#>.h####", "###..###", "####.F##", "########"]],
          anfang: `from happs import *

`,
          loesung: `from happs import *

vor()
vor()
fuettern()
rechts()
vor()
links()
vor()
rechts()
vor()
links()
vor()`,
          hilfe: ["Fahr mit dem Finger auf der Karte mit und sprich jeden Befehl laut aus.", `Geh mit dem Knopf „Schritt“ durch. So siehst du genau, bei welcher Zeile Happs falsch abbiegt.`],
        },
        { text: `Zwei haben Hunger, einer schläft. Wer schläft, wird nicht gefüttert! Mit ${c("vor(3)")} fährt Happs drei Felder auf einmal. Schaffst du es mit höchstens 10 Zeilen?`,
          buehne: "happs", karten: [["##########", "#>..h..###", "######.###", "#F.s..h###", "##########"]],
          anfang: `from happs import *

`,
          loesung: `from happs import *

vor(3)
fuettern()
vor(2)
rechts()
vor(2)
fuettern()
rechts()
vor(5)`, muss: ["zeilen:10"],
          hilfe: ["Zähl die Felder bis zum nächsten Halt. Diese Zahl kommt in die Klammer.", "Durch das Feld mit dem schlafenden Tier fährst du einfach hindurch."],
        },
      ] },
      { art: "aufgaben", titel: "Hat Pythia recht?", min: 4,
        aufgaben: [
          [`Happs steht direkt vor einem Stein. Im Programm steht ${c("vor()")}. Was passiert?`, ["Er fährt um den Stein herum.", "*Er fährt dagegen, das Programm bricht ab.", "Er überspringt die Zeile."], "Ausweichen hat ihm niemand gesagt. Er nimmt den Befehl wörtlich."],
          ["In welcher Reihenfolge führt Pythia die Zeilen aus?", ["*von oben nach unten", "die wichtigsten zuerst", "alle gleichzeitig"], "Immer eine Zeile nach der anderen, von oben nach unten."],
        ],
      },
      { art: "python", titel: "Rundgang", zusatz: "Für Schnelle", stufen: [
        { text: "Ein ganzer Gang voller Tiere. Schaffst du die Runde ohne eine einzige Beule?",
          buehne: "happs", karten: [["##########", "#>.h.#..F#", "#.##.#.###", "#h...h.###", "##########"]],
          anfang: `from happs import *

`,
          loesung: `from happs import *

vor(2)
fuettern()
vor()
rechts()
vor(2)
rechts()
vor(3)
fuettern()
rechts()
rechts()
vor(4)
fuettern()
vor()
links()
vor(2)
rechts()
vor(2)`,
          hilfe: ["Zuerst das Tier oben, dann das links unten. Danach musst du umdrehen.", "Umdrehen heißt: zweimal in dieselbe Richtung drehen."],
        },
      ] },
      { art: "lies", titel: "Woher kommt das Wort?", zusatz: "Für Schnelle",
        text: [
          "„Algorithmus“ klingt nach Computer, ist aber über 1000 Jahre alt. Das Wort kommt vom Namen eines Gelehrten: <b>al-Chwarizmi</b> schrieb im 9. Jahrhundert in Bagdad Bücher über das Rechnen.",
          "Als seine Bücher ins Lateinische übersetzt wurden, wurde aus seinem Namen „Algorismi“. Computer gab es da noch lange nicht. Gemeint waren Rechenwege, zum Beispiel für das schriftliche Teilen.",
          "Und die Sprache <b>Python</b>? Sie heißt nicht nach der Schlange, sondern nach der englischen Komikergruppe Monty Python. Pythia findet das bis heute nicht lustig.",
        ],
      },
    ],
  },

  /* ================================================ 2 ================================================ */
  {
    titel: "Hallo, Pythia!", bild: "bilder/informatik/i261-2.svg", figur: FIG + "pythia-redet.svg", info: "Pythia sprechen lassen, Fehlermeldungen lesen und die Werkstatt kennenlernen",
    start: `Die Lautsprecher der Station sind stumm. Mit ${c("print")} bringst du Pythia zum Reden. Aber wehe, es fehlt eine Klammer.`,
    schritte: [
      { art: "paare", titel: "Deine Werkstatt", min: 5, info: "Programme schreibt man in einer <b>Entwicklungsumgebung</b>. Unsere heißt Python-Werkstatt. Eine andere heißt IDLE, sie kommt mit dem echten Python mit.",
        paare: [["Editor", "Hier schreibst du dein Programm."], ["Farben im Text", "zeigen, was Pythia worin erkennt"], ["Start", "Pythia liest und führt aus, Zeile für Zeile."], ["Ausgabe", "Hier steht, was das Programm sagt."], ["Fehlermeldung", "sagt, in welcher Zeile es hakt und warum"]],
        hilfe: ["Du kennst alles schon aus der letzten Stunde. Denk an das Programm für Happs."],
      },
      { art: "python", titel: "Das Schild am Eingang", min: 9, stufen: [
        { text: `${c('print("Hallo")')} lässt Pythia „Hallo“ sagen. Der Text steht in Anführungszeichen. Bring diese drei Zeilen auf das Schild:<pre class="pyw-muster">Reptilienstation
Schuppenglück
Bitte leise!</pre>`,
          anfang: `print("Reptilienstation")
print("___")
___`,
          loesung: `print("Reptilienstation")
print("Schuppenglück")
print("Bitte leise!")`, was: "genau",
          hilfe: ["Schau dir die erste Zeile an. Die anderen sind genauso gebaut, nur der Text ist anders.", `Jede Zeile auf dem Schild braucht ein eigenes ${c("print(…)")}`],
        },
        { text: `Das Schild soll einen Rahmen aus Sternchen bekommen. Jedes Leerzeichen zählt!<pre class="pyw-muster">*****************
* Schuppenglück *
*   geöffnet    *
*****************</pre>`,
          anfang: `print("*****************")
`,
          loesung: `print("*****************")
print("* Schuppenglück *")
print("*   geöffnet    *")
print("*****************")`, was: "genau",
          hilfe: ["Vier Zeilen auf dem Schild, also viermal print.", "Zähl die Leerzeichen: Vor „geöffnet“ sind es drei, dahinter vier."],
        },
        { text: `Zeichne Pythia aus Zeichen! Mindestens fünf Zeilen, zum Beispiel mit ${c("~ ^ _ / ( ) o")}. Für eine leere Zeile reicht ${c("print()")}`,
          anfang: `print("   __")
print("  /o \\\\~")
`,
          loesung: `print("   __")
print("  /oo\\\\")
print("  \\\\  /~")
print("   ||")
print("  _||_")
print(" (____)")`, was: "keine", muss: [["ruf:print:5", "mindestens fünf Zeilen Kunst"]],
          hilfe: ["Fang mit dem Kopf an und arbeite dich nach unten vor.", `Der umgekehrte Schrägstrich ist ein Sonderfall: Schreib ihn doppelt, also ${c('"\\\\"')}`],
        },
      ] },
      { art: "python", titel: "Was sagt Pythia?", min: 6, modus: "vorhersage", stufen: [
        { text: `Mit Anführungszeichen ist es ein Text. Ohne rechnet Pythia.`, zeilen: 2,
          programm: `print("«a» + «b»")
print(«a» + «b»)`, werte: { a: [2, 5, 6], b: [3, 4, 7] },
          hilfe: ["Was zwischen Anführungszeichen steht, gibt Pythia genau so wieder. Sie denkt nicht darüber nach.", "In der zweiten Zeile sind keine Anführungszeichen. Dort wird gerechnet."],
        },
        { text: "Mehrere Dinge trennst du mit einem Komma. Pythia setzt dann jeweils ein Leerzeichen dazwischen.", zeilen: 3,
          programm: `print("Kai", "Ecki", "Otto")
print("Zusammen", «a» + 3, "Tiere")
print("«a» + 3 =", «a» + 3)`, werte: { a: [4, 7, 9] },
          hilfe: ["Das Komma selbst wird nicht ausgegeben, nur ein Leerzeichen.", "In Zeile 2 steht die Rechnung ohne Anführungszeichen, in Zeile 3 kommt beides vor."],
        },
      ] },
      { art: "python", titel: "Käfer im Programm", min: 10, stufen: [
        { text: "In diesem Programm stecken drei Fehler. Starte es, lies genau, was Pythia sagt, und verbessere <b>einen nach dem anderen</b>.",
          anfang: `print("Guten Abend!)
print("Ich bin Pythia."
Print("Ich habe Hunger.")`,
          loesung: `print("Guten Abend!")
print("Ich bin Pythia.")
print("Ich habe Hunger.")`,
          hilfe: ["Pythia nennt immer nur den ersten Fehler. Ist er weg, findet sie den nächsten.", "Zeile 1: Der Text hört nicht auf. Zeile 2: Eine Klammer bleibt offen. Zeile 3: Python unterscheidet Groß- und Kleinschreibung."],
        },
        { text: "Diesmal sind es fünf. Manchmal steckt der Fehler eine Zeile über der Stelle, die Pythia nennt.",
          anfang: `print("Fütterung")
print(Kai: 3 Fische)
prnt("Ecki:", 12, "Grillen")
print("Otto:" 1, "Maus")
  print("Hilde: Löwenzahn")
print("Leon:", 20 "Fliegen")`,
          loesung: `print("Fütterung")
print("Kai: 3 Fische")
print("Ecki:", 12, "Grillen")
print("Otto:", 1, "Maus")
print("Hilde: Löwenzahn")
print("Leon:", 20, "Fliegen")`,
          hilfe: ["Geh Zeile für Zeile vor: Anführungszeichen da? Kommas da? print richtig geschrieben? Zeile ganz links?", "In Zeile 2 fehlen die Anführungszeichen, in Zeile 3 ein Buchstabe, in Zeile 4 und 6 ein Komma, und Zeile 5 ist eingerückt."],
        },
        { text: "Hier meldet Pythia keinen einzigen Fehler, und trotzdem ist alles durcheinander. Die Durchsage soll so klingen:<pre class=\"pyw-muster\">Guten Abend!\n\nHeute im Angebot:\nFühren Sie eine Schlange spazieren.\nGute Nacht!</pre>",
          anfang: `print("Gute Nacht!")
print("Heute im Angebot:")
print("Guten Abend!")
print("Führen Sie eine", "Spazieren schlange.")
print()`,
          loesung: `print("Guten Abend!")
print()
print("Heute im Angebot:")
print("Führen Sie eine Schlange spazieren.")
print("Gute Nacht!")`, was: "genau",
          hilfe: ["Der Satzbau stimmt, aber der Sinn nicht. Bring die Zeilen in die richtige Reihenfolge.", `${c("print()")} gibt eine leere Zeile aus. Sie gehört an die zweite Stelle.`],
        },
      ] },
      { art: "ordnen", titel: "Satzbau oder Sinn?", min: 4, info: "Die <b>Syntax</b> ist der Satzbau. Stimmt er nicht, versteht Pythia kein Wort. Die <b>Semantik</b> ist der Sinn: Pythia versteht dich, aber heraus kommt Quatsch.",
        gruppen: ["Syntax", "Semantik"],
        dinge: [["Eine Klammer fehlt.", 0], ["Morgens sagt Pythia „Gute Nacht“.", 1], [`${c("pint")} statt ${c("print")}`, 0], ["Das Programm zählt Kai doppelt.", 1], ["Ein Anführungszeichen ist zu viel.", 0], [`Ausgegeben wird ${c("3 + 4")} statt 7.`, 1]],
        hilfe: ["Frag dich: Bricht Pythia ab? Dann ist es die Syntax. Läuft das Programm durch, stimmt aber das Ergebnis nicht? Dann ist es die Semantik."],
      },
      { art: "python", titel: "Zettel für Menschen", min: 7, stufen: [
        { text: `Was hinter ${c("#")} steht, liest Pythia nicht. So ein <b>Kommentar</b> ist eine Notiz für Menschen. Schreib in die ersten zwei Zeilen, was das Programm tut und wer es geschrieben hat.`,
          anfang: `print("Achtung, eine Durchsage!")
print("Kai ist entwischt.")`,
          loesung: `# Durchsage für die Station
# von Mia, Klasse 9b
print("Achtung, eine Durchsage!")
print("Kai ist entwischt.")`, muss: ["kommentar:2"],
          hilfe: ["Klick ganz an den Anfang und drück die Eingabetaste. Dann ist oben Platz.", `Ein Kommentar beginnt mit ${c("#")}. Das Zeichen liegt neben der Eingabetaste.`],
        },
        { text: `Falscher Alarm, Kai schläft unter dem Farn! Die zweite Durchsage soll weg, aber du willst sie nicht löschen. Mach mit ${c("#")} einen Kommentar daraus und füge an: <b>Alles in Ordnung.</b>`,
          loesung: `# Durchsage für die Station
# von Mia, Klasse 9b
print("Achtung, eine Durchsage!")
# print("Kai ist entwischt.")
print("Alles in Ordnung.")`, muss: ["kommentar:3"],
          hilfe: [`Ein ${c("#")} vor print genügt. Dann überspringt Pythia die Zeile.`, "Das nennt man auskommentieren. Profis machen das beim Fehlersuchen ständig."],
        },
      ] },
      { art: "aufgaben", titel: "Kurzer Funkcheck", min: 3,
        aufgaben: [
          [`Was gibt ${c('print("2 * 3")')} aus?`, ["6", "*2 * 3", "eine Fehlermeldung"], "In Anführungszeichen ist es Text. Pythia rechnet nicht, sie liest vor."],
          ["Pythia meldet einen Fehler in Zeile 7. Wo suchst du?", ["nur in Zeile 7", "*in Zeile 7 und in der Zeile darüber", "am Anfang des Programms"], "Eine offene Klammer fällt oft erst in der nächsten Zeile auf."],
        ],
      },
      { art: "python", titel: "Geheimzeichen", zusatz: "Für Schnelle", stufen: [
        { text: `In einem Text macht ${c("\\n")} eine neue Zeile. Schreib das ganze Schild mit nur <b>einem</b> print:<pre class="pyw-muster">Montag: zu
Dienstag: offen
Mittwoch: Fütterung</pre>`,
          anfang: `print("Montag: zu")
`,
          loesung: `print("Montag: zu\\nDienstag: offen\\nMittwoch: Fütterung")`, was: "genau", muss: ["zeilen:1"],
          hilfe: [`Vor und nach ${c("\\n")} kommt kein Leerzeichen.`, `Es geht los mit ${c('print("Montag: zu\\nDienstag')} …`],
        },
      ] },
    ],
  },

  /* ================================================ 3 ================================================ */
  {
    titel: "Pythias Gedächtnis", bild: "bilder/informatik/i261-3.svg", figur: FIG + "leon.svg", info: "Variablen, Datentypen und warum 12 nicht dasselbe ist wie „12“",
    start: "Pythia hat beim Stromausfall alles vergessen: wer hier wohnt, wie alt alle sind, wer schon satt ist. Heute bekommt sie ihr Gedächtnis zurück.",
    schritte: [
      { art: "lies", titel: "Schubladen mit Namen", min: 4, bild: B + "szene-schublade.svg", alt: "Pythia zeigt auf einen Schrank mit drei Schubladen: tier, alter und satt. Daneben stehen die Werte Leon, 4 und True.", neben: true,
        text: [
          `Eine <b>Variable</b> ist eine Schublade im Gedächtnis. Vorne steht der Name, drinnen liegt ein Wert.`,
          pre(`tier = "Leon"\nalter = 4\nsatt = True`),
          `Das ${c("=")} heißt hier nicht „ist gleich“, sondern: <b>Leg den Wert rechts in die Schublade links.</b>`,
        ],
        hilfe: ["Links vom = steht immer der Name der Schublade, rechts der Inhalt. Umgekehrt geht es nicht."],
      },
      { art: "python", titel: "Leons Steckbrief", min: 9, stufen: [
        { text: `Füll die Lücken. Drück danach mehrmals auf <b>Schritt</b> und schau unten zu, wie die Schubladen voll werden.`,
          anfang: `tier = "Leon"
alter = ___
gewicht = 0.2

print("Name:", ___)
print("Alter:", alter, "Jahre")
print("Gewicht:", ___, "kg")`,
          loesung: `tier = "Leon"
alter = 4
gewicht = 0.2

print("Name:", tier)
print("Alter:", alter, "Jahre")
print("Gewicht:", gewicht, "kg")`, tests: [{ t: "Name, Alter und Gewicht stehen da", f: p => { const r = p(); return /Leon/.test(r.aus) && /Alter: \d+ Jahre/.test(r.aus) && /0\.2 kg/.test(r.aus) || "Es fehlt noch eine Angabe. Vergleich die drei Zeilen der Ausgabe."; } }], was: "keine",
          hilfe: ["Klick auf die gelbe Lücke. Beim Alter darfst du dir eine Zahl ausdenken.", `Bei ${c("print")} kommt der Name der Variable hinein, ohne Anführungszeichen. Sonst steht da „tier“ statt „Leon“.`],
        },
        { text: `Leon wird heute ein Jahr älter! Rechne nach dem Steckbrief ${c("alter = alter + 1")} und gib aus: <b>Nächstes Jahr: 5</b> (oder was bei dir herauskommt).`,
          loesung: `tier = "Leon"
alter = 4
gewicht = 0.2

print("Name:", tier)
print("Alter:", alter, "Jahre")
print("Gewicht:", gewicht, "kg")
alter = alter + 1
print("Nächstes Jahr:", alter)`, was: "keine",
          tests: [{ t: "Das neue Alter stimmt", f: p => { const m = p().aus.match(/Alter: (\d+)[\s\S]*Nächstes Jahr:\s*(\d+)/); return m ? +m[2] == +m[1] + 1 || "Das neue Alter soll um eins größer sein als das alte." : "Es fehlt die Zeile „Nächstes Jahr: …“"; } }],
          hilfe: ["Rechts wird zuerst gerechnet: der alte Wert plus 1. Dann kommt das Ergebnis in dieselbe Schublade.", `Die letzte Zeile lautet: ${c('print("Nächstes Jahr:", alter)')}`],
        },
        { text: `Schreib alles in <b>einen</b> Satz: <b>Leon ist 5 Jahre alt und wiegt 0.2 kg.</b> Mit einem ${c("f")} vor den Anführungszeichen darfst du Variablen direkt in den Text setzen: ${c('f"Hallo {tier}!"')}`,
          anfang: `tier = "Leon"
alter = 5
gewicht = 0.2

print(f"{tier} ist ___")`,
          loesung: `tier = "Leon"
alter = 5
gewicht = 0.2

print(f"{tier} ist {alter} Jahre alt und wiegt {gewicht} kg.")`, muss: ["ftext"],
          hilfe: ["In den geschweiften Klammern steht der Name der Variable.", `${c("{alter}")} wird durch 5 ersetzt und ${c("{gewicht}")} durch 0.2.`],
        },
      ] },
      { art: "spiel", titel: "Leons Typenfarben", min: 7, name: "pythia-typen", wort: "Ordne zu", zeichen: "ordnen", info: "Jeder Wert hat einen <b>Datentyp</b>. Klick auf den richtigen, dann färbt sich Leon.",
        daten: { werte: [['12', "int"], ['"12"', "str", "Anführungszeichen heißt: Es ist ein Text, auch wenn eine Zahl drinsteht."], ['3.5', "float"], ['"Kai"', "str"], ['True', "bool"], ['"True"', "str", "Mit Anführungszeichen ist es nur ein Wort."], ['-7', "int"], ['4.0', "float", "Der Punkt macht es zur Kommazahl, auch wenn dahinter eine 0 steht."], ['False', "bool"], ['0', "int"], ['""', "str", "Ein leerer Text ist auch ein Text."], ['"3.5"', "str", "Die Anführungszeichen entscheiden."]] },
      },
      { art: "ordnen", titel: "Darf die Schublade so heißen?", min: 4, info: "Namen bestehen aus Buchstaben, Ziffern und Unterstrichen. Vorne steht keine Ziffer. Feste Python-Wörter sind tabu.",
        gruppen: ["erlaubt", "verboten"],
        dinge: [[c("futter_menge"), 0], [c("2tier"), 1], [c("tier2"), 0], [c("mein tier"), 1], [c("if"), 1], [c("x"), 0], [c("preis-neu"), 1], [c("Alter"), 0]],
        hilfe: ["Leerzeichen und Minus sind verboten. Pythia hält das Minus für eine Rechnung.", `${c("if")} hat in Python schon eine Bedeutung. Du siehst es daran, dass es sich im Editor einfärbt.`],
      },
      { art: "python", titel: "Was liegt am Ende drin?", min: 7, modus: "vorhersage", stufen: [
        { text: "Immer wenn ein neuer Wert in die Schublade kommt, ist der alte weg.", zeilen: 2,
          programm: `x = «a»
x = x + 1
x = x + 1
print(x)
x = 0
print(x)`, werte: { a: [3, 7, 12, 20] },
          hilfe: ["Zeichne eine Schublade x auf und schreib nach jeder Zeile den neuen Wert hinein.", "Zweimal kommt 1 dazu. Danach wird x überschrieben."],
        },
        { text: `Vorsicht: ${c("y = x")} legt eine Kopie des Werts in y. Was danach mit x passiert, ist y egal.`, zeilen: 2,
          programm: `x = «a»
y = x
x = x * 2
print(x)
print(y)`, werte: { a: [4, 6, 9, 15] },
          hilfe: ["In y liegt der Wert, den x in genau diesem Moment hatte.", "Die Zeile x = x * 2 ändert nur x."],
        },
        { text: "Jetzt mit drei Schubladen. Nimm dir einen Zettel!", zeilen: 2,
          programm: `a = «a»
b = «b»
c = a + b
a = c - 1
b = a
print(a, b)
print(c)`, werte: { a: [2, 5, 8], b: [3, 4, 6] },
          hilfe: ["Mach eine Tabelle mit den Spalten a, b und c. Jede Programmzeile ist eine Zeile darin.", "c wird nur einmal gesetzt und ändert sich danach nicht mehr."],
        },
      ] },
      { art: "python", titel: "Vertauscht!", min: 10, stufen: [
        { text: `Oje, die Schilder sind vertauscht: Links steht Kai, wohnen tut dort aber Ecki. Tausch die beiden Werte. Mit ${c("links = rechts")} allein geht Kai verloren. Deshalb wartet er kurz in einer dritten Schublade.`,
          anfang: `links = "Kai"
rechts = "Ecki"

wartet = links
links = ___
rechts = ___

print("Links:", links)
print("Rechts:", rechts)`,
          loesung: `links = "Kai"
rechts = "Ecki"

wartet = links
links = rechts
rechts = wartet

print("Links:", links)
print("Rechts:", rechts)`,
          hilfe: ["Geh mit „Schritt“ durch und schau in die Schubladen. Wo ist Kai gerade?", "Links kommt der Wert von rechts hinein. Und rechts der, der gewartet hat."],
        },
        { text: "Drei Terrarien, alle verrutscht: Jeder soll eins nach rechts, und der Letzte kommt nach vorn.",
          anfang: `a = "Kai"
b = "Ecki"
c = "Otto"



print(a, b, c)`,
          loesung: `a = "Kai"
b = "Ecki"
c = "Otto"

wartet = c
c = b
b = a
a = wartet

print(a, b, c)`, tests: [{ t: "ohne die Namen neu einzutippen", f: (p, { text }) => (text.match(/"Kai"|"Ecki"|"Otto"/g) || []).length <= 3 || "Schieb die Werte zwischen den Variablen hin und her, statt sie neu hinzuschreiben." }],
          hilfe: ["Am Ende soll „Otto Kai Ecki“ dastehen. Wer muss zuerst in die Warteschublade?", "Leg Otto beiseite. Dann rückt Ecki nach c, Kai nach b und Otto nach a."],
        },
        { text: `Python kann einen Trick, den viele Sprachen nicht können: ${c("a, b = b, a")} tauscht in einer Zeile. Schreib das Programm mit den drei Terrarien ganz ohne Warteschublade.`,
          anfang: `a = "Kai"
b = "Ecki"
c = "Otto"

a, b, c = ___

print(a, b, c)`,
          loesung: `a = "Kai"
b = "Ecki"
c = "Otto"

a, b, c = c, a, b

print(a, b, c)`, muss: ["zeilen:5"],
          hilfe: ["Rechts rechnet Pythia zuerst alles aus. Erst dann verteilt sie der Reihe nach.", "Nach a kommt der alte Wert von c."],
        },
      ] },
      { art: "aufgaben", titel: "Gedächtnistest", min: 3,
        aufgaben: [
          [`Welchen Typ hat ${c('preis = "4.50"')}?`, ["int", "float", "*str"], "Die Anführungszeichen machen einen Text daraus."],
          [`${c("punkte = 10")}, dann ${c("punkte = punkte - 3")}. Was liegt in punkte?`, "7", "10 − 3 = 7 wird neu in punkte gelegt."],
        ],
      },
      { art: "python", titel: "Typen verraten sich", zusatz: "Für Schnelle", stufen: [
        { text: `${c("type(x)")} verrät den Datentyp. Ändere die Werte so, dass genau diese Typen herauskommen: <b>float, str, int, bool</b>.`,
          anfang: `a = 7
b = 7
c = 7
d = 7

print(type(a))
print(type(b))
print(type(c))
print(type(d))`,
          loesung: `a = 7.0
b = "7"
c = 7
d = True

print(type(a))
print(type(b))
print(type(c))
print(type(d))`, hilfe: ["Eine Kommazahl braucht einen Punkt, ein Text Anführungszeichen.", `Bei bool gibt es nur zwei Werte: ${c("True")} und ${c("False")}`],
        },
      ] },
    ],
  },

  /* ================================================ 4 ================================================ */
  {
    titel: "Frag mich was!", bild: "bilder/informatik/i261-4.svg", figur: FIG + "leon.svg", info: "Eingaben, Umwandeln und Rechnen: So wird aus einem Programm ein Gespräch",
    start: `Bis jetzt hat nur Pythia geredet. Mit ${c("input")} hört sie endlich auch zu. Einen Haken hat das: Sie versteht erst einmal alles als Text.`,
    schritte: [
      { art: "lies", titel: "Eingabe, Verarbeitung, Ausgabe", min: 3, bild: B + "szene-eva.svg", alt: "Links eine Tastatur mit dem Wort Eingabe, in der Mitte Pythia mit dem Wort Verarbeitung, rechts ein Bildschirm mit dem Wort Ausgabe: 240 g Fisch", neben: true,
        text: [
          "Fast jedes Programm arbeitet nach dem <b>EVA-Prinzip</b>: Etwas kommt herein, wird verarbeitet, und ein Ergebnis kommt heraus.",
          pre(`kilo = int(input())\nfisch = kilo * 20\nprint(fisch, "Gramm")`),
          "Genau eine Zeile für jeden Buchstaben.",
        ],
        stopp: "Fahrkartenautomat, Taschenrechner, Handykamera: Was ist dort E, was V, was A?",
        hilfe: ["Beim Fahrkartenautomaten: Ziel und Geld sind die Eingabe, der Preis wird ausgerechnet, Fahrkarte und Wechselgeld sind die Ausgabe."],
      },
      { art: "python", titel: "Wer da?", min: 8, stufen: [
        { text: `Wer nachts klingelt, wird von Pythia begrüßt. ${c('input("Wer da? ")')} stellt die Frage und wartet auf die Antwort.`, beispiel: ["Mia"], proben: [["Mia"], ["Herr Huber"]],
          anfang: `name = input("Wer da? ")
print("Hallo", ___)`,
          loesung: `name = input("Wer da? ")
print("Hallo", name)`,
          hilfe: ["Die Antwort landet in der Variable links vom =.", "Klick unten ins schwarze Feld, tipp einen Namen und drück die Eingabetaste."],
        },
        { text: "Pythia soll auch fragen, zu welchem Tier der Besuch will.", beispiel: ["Mia", "Kai"], proben: [["Mia", "Kai"], ["Herr Huber", "Hilde"]],
          loesung: `name = input("Wer da? ")
print("Hallo", name)
tier = input("Zu wem willst du? ")
print(tier, "freut sich auf", name)`,
          hilfe: ["Du brauchst eine zweite Variable mit einem zweiten input.", `Die letzte Zeile lautet: ${c('print(tier, "freut sich auf", name)')}`],
        },
      ] },
      { art: "python", titel: "Fisch für Kai", min: 10, stufen: [
        { text: "Kai bekommt für jedes Kilo 20 Gramm Fisch. Starte das Programm und gib <b>12</b> ein. Was ist da passiert? Reparier es!", beispiel: ["12"], proben: [["12"], ["30"], ["7"]], was: "zahlen",
          anfang: `gewicht = input("Wie schwer ist Kai? ")
menge = gewicht * 20
print("Menge:", menge, "Gramm")`,
          loesung: `gewicht = int(input("Wie schwer ist Kai? "))
menge = gewicht * 20
print("Menge:", menge, "Gramm")`, muss: ["int"],
          hilfe: ["Schau ins Gedächtnis: In gewicht steht \"12\" mit Anführungszeichen, also ein Text. Text mal 20 heißt: 20-mal hintereinander.", `${c("int(…)")} macht aus dem Text eine ganze Zahl. Am Ende stehen dann zwei Klammern: ${c('int(input("…"))')}`],
        },
        { text: `Leon wiegt nur 0.2 Kilo. Das ist eine Kommazahl, da streikt ${c("int")}. Bau das Programm so um, dass es auch für Leon klappt.`, beispiel: ["0.2"], proben: [["0.2"], ["12"], ["3.5"]], was: "zahlen",
          loesung: `gewicht = float(input("Wie schwer ist das Tier? "))
menge = gewicht * 20
print("Menge:", menge, "Gramm")`, muss: ["float"],
          hilfe: [`Für Kommazahlen gibt es ${c("float(…)")}`, "Tipp beim Ausprobieren einen Punkt, kein Komma: 0.2"],
        },
        { text: "Ein Kilo Fisch kostet 14 Euro. Gib zusätzlich aus, was die Portion kostet, auf zwei Stellen gerundet. Bei 30 Kilo sind es 600 Gramm und 8.4 Euro.", beispiel: ["30"], proben: [["30"], ["12"], ["7.5"]], was: "zahlen",
          loesung: `gewicht = float(input("Wie schwer ist das Tier? "))
menge = gewicht * 20
kosten = round(menge / 1000 * 14, 2)
print("Menge:", menge, "Gramm")
print("Kosten:", kosten, "Euro")`, muss: [["ruf:round", "mit round()"]],
          hilfe: ["Rechne zuerst Gramm in Kilo um: durch 1000. Dann mal 14.", `${c("round(zahl, 2)")} rundet auf zwei Stellen.`],
        },
      ] },
      { art: "paare", titel: "Pythias Rechenzeichen", min: 4, info: "Drei davon kennst du aus Mathe nicht. Rate mit!",
        paare: [[c("7 * 2"), "14, mal"], [c("7 / 2"), "3.5, geteilt"], [c("7 // 2"), "3, geteilt ohne Rest"], [c("7 % 2"), "1, der Rest beim Teilen"], [c("7 ** 2"), "49, hoch 2"]],
        hilfe: ["Zwei Schrägstriche schneiden alles nach dem Komma ab.", "Das Prozentzeichen hat hier nichts mit Prozent zu tun: 7 geteilt durch 2 ist 3, Rest 1."],
      },
      { art: "python", titel: "Kopfrechnen mit Pythia", min: 5, modus: "vorhersage", stufen: [
        { text: "Punkt vor Strich gilt auch hier.", zeilen: 3,
          programm: `print(«a» + 2 * 3)
print((«a» + 2) * 3)
print(«a» ** 2)`, werte: { a: [3, 4, 5, 6] },
          hilfe: ["In Zeile 1 kommt zuerst 2 · 3 dran.", "Zwei Sterne heißen „hoch“."],
        },
        { text: `${c("//")} und ${c("%")} gehören zusammen: ganze Portionen und was übrig bleibt.`, zeilen: 3,
          programm: `grillen = «a»
print(grillen // 5)
print(grillen % 5)
print(grillen / 5)`, werte: { a: [17, 23, 32, 41] },
          hilfe: ["Wie oft passt die 5 ganz hinein? Und wie viele bleiben übrig?", "In der letzten Zeile steht die normale Division mit Punkt."],
        },
      ] },
      { art: "python", titel: "Grillen verpacken", min: 11, stufen: [
        { text: "In eine Box passen 12 Futtergrillen. Frag nach der Zahl der Grillen und gib aus, wie viele volle Boxen es gibt und wie viele Grillen übrig bleiben.", beispiel: ["40"], proben: [["40"], ["24"], ["7"], ["100"]], was: "zahlen",
          anfang: `grillen = int(input("Wie viele Grillen? "))
boxen = grillen ___ 12
rest = grillen ___ 12
print("Volle Boxen:", boxen)
print("Übrig:", rest)`,
          loesung: `grillen = int(input("Wie viele Grillen? "))
boxen = grillen // 12
rest = grillen % 12
print("Volle Boxen:", boxen)
print("Übrig:", rest)`, muss: ["rest"],
          hilfe: ["Rechne es einmal im Kopf: 40 Grillen sind 3 volle Boxen, 4 bleiben übrig.", `Für die vollen Boxen nimmst du ${c("//")}, für den Rest ${c("%")}`],
        },
        { text: "Hildes Winterstarre dauert viele Stunden. Frag nach den Stunden und gib aus, wie viele <b>Tage</b> und <b>Stunden</b> das sind.", beispiel: ["100"], proben: [["100"], ["48"], ["23"], ["3000"]], was: "zahlen",
          anfang: `stunden = int(input("Wie viele Stunden? "))
`,
          loesung: `stunden = int(input("Wie viele Stunden? "))
tage = stunden // 24
rest = stunden % 24
print("Tage:", tage)
print("Stunden:", rest)`, muss: ["rest"],
          hilfe: ["Ein Tag hat 24 Stunden. Sonst ist alles wie bei den Grillen.", "Gib zuerst die Tage aus, dann die übrigen Stunden."],
        },
        { text: "Die Kasse gibt Wechselgeld in Zehnern, Fünfern und Einern heraus, immer mit möglichst wenigen Scheinen und Münzen. Bei 38 Euro sind es 3, 1 und 3.", beispiel: ["38"], proben: [["38"], ["5"], ["99"], ["14"]], was: "zahlen",
          anfang: `geld = int(input("Wechselgeld in Euro? "))
`,
          loesung: `geld = int(input("Wechselgeld in Euro? "))
zehner = geld // 10
geld = geld % 10
fuenfer = geld // 5
einer = geld % 5
print("Zehner:", zehner)
print("Fünfer:", fuenfer)
print("Einer:", einer)`, muss: ["rest"],
          hilfe: ["Hol zuerst alle Zehner heraus. Mit dem, was übrig bleibt, rechnest du weiter.", `Nach ${c("geld = geld % 10")} liegt nur noch der Rest in der Schublade.`],
        },
      ] },
      { art: "ordnen", titel: "E, V oder A?", min: 3, gruppen: ["Eingabe", "Verarbeitung", "Ausgabe"],
        dinge: [[c("alter = int(input())"), 0], [c("summe = a + b"), 1], [c('print("Fertig")'), 2], [c("rest = zahl % 7"), 1], [c("print(rest)"), 2], [c('name = input("Name? ")'), 0]],
        hilfe: ["Eingabe erkennst du an input, Ausgabe an print. Was übrig bleibt, rechnet."],
      },
      { art: "python", titel: "Verrückte Durchsage", zusatz: "Für Schnelle", stufen: [
        { text: `Texte kann man mit ${c("+")} aneinanderhängen und mit ${c("*")} vervielfachen: ${c('"ha" * 3')} ist „hahaha“. Frag nach einem Namen und einer Zahl. Bei Kai und 3 soll herauskommen: <b>KaiKaiKai!!!</b>`, beispiel: ["Kai", "3"], proben: [["Kai", "3"], ["Ecki", "5"]], was: "genau",
          anfang: `name = input("Name? ")
`,
          loesung: `name = input("Name? ")
mal = int(input("Wie oft? "))
print(name * mal + "!" * mal)`,
          hilfe: ["Die Zahl muss ein int sein, der Name bleibt ein Text.", `Erst ${c("name * mal")}, dann ${c("+")} und die Ausrufezeichen genauso oft.`],
        },
      ] },
    ],
  },

  /* ================================================ 5 ================================================ */
  {
    titel: "Wenn es zu kalt wird", bild: "bilder/informatik/i261-5.svg", figur: FIG + "baerbel-kalt.svg", info: "Pläne zeichnen und Entscheidungen programmieren: Struktogramm, Ablaufplan, if und else",
    start: "Bärbel, die Bartagame, sitzt im Schal da und bibbert. Ihre Wärmelampe weiß nicht mehr, wann sie an sein soll. Bevor du das programmierst, machst du einen Plan.",
    schritte: [
      { art: "lies", titel: "Ein Plan, zwei Zeichnungen", min: 4,
        text: [
          "Bevor man losprogrammiert, zeichnet man den Algorithmus. Hier ist zweimal derselbe:",
          `<div class="g6-plaene"><figure><div class="py-plan" data-breite="330">temperatur = int(input())
if temperatur < 28:
    print("Lampe an")
else:
    print("Lampe aus")</div><figcaption><b>Struktogramm</b><br>Kästen von oben nach unten</figcaption></figure><figure><div class="py-plan" data-art="ablauf">temperatur = int(input())
if temperatur < 28:
    print("Lampe an")
else:
    print("Lampe aus")</div><figcaption><b>Programmablaufplan</b><br>Den Pfeilen nach</figcaption></figure></div>`,
        ],
        stopp: "Es hat 25 Grad. Fahrt in beiden Zeichnungen mit dem Finger mit. Und bei 31 Grad?",
        hilfe: ["25 ist kleiner als 28, also geht es zu „ja“: Lampe an. Bei 31 stimmt die Bedingung nicht: Lampe aus."],
      },
      { art: "paare", titel: "Zeichensprache", min: 4, info: "Im Programmablaufplan hat jede Form eine Bedeutung.",
        paare: [["Rechteck mit runden Enden", "Start oder Ende"], ["Schräges Viereck", "Eingabe oder Ausgabe"], ["Raute", "Entscheidung mit ja und nein"], ["Rechteck", "eine Anweisung"], ["Pfeil", "Hier geht es weiter."]],
        hilfe: ["Schau eine Seite zurück. Wo steht die Frage? Wo fängt es an?"],
      },
      { art: "planer", titel: "Bau den Plan", min: 8, wort: "Zeichne den Plan", zeichen: "plan", datei: "Bärbels Lampe",
        text: ["Zuerst wird gemessen. Ist es kälter als 28 Grad, geht die Lampe an und es kommt eine Meldung. Sonst geht sie aus. Am Ende steht immer „Fertig“.", "<p><b>Bau daraus ein Struktogramm!</b> Ein Baustein bleibt übrig.</p>"],
        loesung: `temperatur = int(input())
if temperatur < 28:
    lampe_an()
    print("Es wird warm.")
else:
    lampe_aus()
print("Fertig")`,
        falsch: [{ a: "wenn", t: "temperatur > 28" }],
        hilfe: ["Fang oben an: Was muss Pythia als Erstes wissen?", "Die Verzweigung hat zwei Fächer. Links steht, was bei „ja“ passiert, rechts bei „nein“. „Fertig“ kommt darunter, nicht hinein."],
      },
      { art: "python", titel: "Vom Plan zum Programm", min: 11, stufen: [
        { text: `Nach ${c("if")} kommen die Bedingung und ein <b>Doppelpunkt</b>. Was dazugehört, wird vier Leerzeichen eingerückt. Mach aus dem Plan ein Programm:`, plan: "struktogramm", proben: [["25"], ["31"], ["28"]],
          anfang: `temperatur = int(input("Wie warm ist es? "))
if temperatur ___ 28:
    print("Lampe an")
___
    print("Lampe aus")`,
          loesung: `temperatur = int(input("Wie warm ist es? "))
if temperatur < 28:
    print("Lampe an")
else:
    print("Lampe aus")`, muss: ["sonst"],
          hilfe: ["Für die erste Lücke: Bei 25 Grad soll die Lampe angehen. Ist 25 kleiner oder größer als 28?", `In die zweite Lücke kommt ${c("else:")}, ganz links und mit Doppelpunkt.`],
        },
        { text: "Am Eingang steht: Die Station hat Platz für 20 Leute. Programmiere diesen Plan:", plan: "ablauf", proben: [["12"], ["20"], ["21"]],
          anfang: `gruppe = int(input("Wie viele seid ihr? "))
`,
          loesung: `gruppe = int(input("Wie viele seid ihr? "))
if gruppe <= 20:
    print("Kommt herein!")
else:
    print("Das wird zu eng.")`, muss: ["sonst"],
          hilfe: [`Das Zeichen ≤ schreibt man ${c("<=")}, zuerst kleiner, dann gleich.`, "Nach dem Doppelpunkt rückt der Editor von selbst ein. Für else gehst du mit der Rücktaste wieder nach links."],
        },
        { text: "Erweitere das Programm: Ist die Gruppe zu groß, soll es ausrechnen, wie viele draußen warten müssen. Bei 23 Leuten: <b>Das wird zu eng. 3 müssen warten.</b> Und ganz am Ende soll immer <b>Bitte leise sein!</b> kommen.", proben: [["12"], ["20"], ["23"], ["50"]],
          loesung: `gruppe = int(input("Wie viele seid ihr? "))
if gruppe <= 20:
    print("Kommt herein!")
else:
    zu_viele = gruppe - 20
    print("Das wird zu eng.", zu_viele, "müssen warten.")
print("Bitte leise sein!")`, muss: ["sonst"],
          hilfe: ["Die Rechnung gehört in den else-Teil, also eingerückt.", "Was immer passieren soll, steht wieder ganz links."],
        },
      ] },
      { art: "aufgaben", titel: "Wahr oder falsch?", min: 4, info: `Eine Bedingung ist immer ${c("True")} oder ${c("False")}. Zum Vergleichen gibt es ${c("==")} (gleich), ${c("!=")} (ungleich), ${c("<")}, ${c(">")}, ${c("<=")} und ${c(">=")}.`,
        aufgaben: [
          [`${c("28 <= 28")}`, ["*True", "False"], "28 ist nicht kleiner als 28, aber gleich. Das reicht bei <=."],
          [`${c('"Kai" == "kai"')}`, ["True", "*False"], "Groß- und Kleinschreibung zählt."],
          [`In der Schublade alter liegt 14. Was passiert bei ${c("if alter = 15:")}?`, ["Aus 14 wird 15.", "Die Bedingung ist False.", "*Pythia meldet einen Fehler."], "Ein einzelnes = speichert, zum Vergleichen braucht es zwei."],
        ],
      },
      { art: "python", titel: "Bärbels Lampe", min: 11, stufen: [
        { text: `Jetzt wird es ernst. ${c("temperatur()")} misst, ${c("lampe_an()")} und ${c("lampe_aus()")} schalten. Halte Bärbel im grünen Bereich zwischen 28 und 34 Grad. Die Zeile mit ${c("for")} lässt den Tag vergehen. Wie sie funktioniert, lernst du in Stunde 7.`, buehne: "waerme",
          anfang: `from terrarium import *

for i in range(96):
    lampe_an()
    warten()`,
          loesung: `from terrarium import *

for i in range(96):
    if temperatur() < 30:
        lampe_an()
    else:
        lampe_aus()
    warten()`,
          hilfe: ["Starte erst einmal so, wie es dasteht. Was passiert mit Bärbel?", `Die Verzweigung steht in der Schleife, also schon einmal eingerückt: ${c("if temperatur() < 30:")} und darunter noch einmal eingerückt ${c("lampe_an()")}`],
        },
        { text: "Die Lampe geht ständig an und aus, das hält keine Glühbirne lange durch. Schalte sie <b>unter 29 Grad ein</b> und erst <b>über 32 Grad wieder aus</b>. Dazwischen bleibt sie, wie sie ist. Höchstens 40-mal schalten!", buehne: "waerme",
          loesung: `from terrarium import *

for i in range(96):
    if temperatur() < 29:
        lampe_an()
    if temperatur() > 32:
        lampe_aus()
    warten()`, tests: [{ t: "höchstens 40-mal geschaltet", f: p => { const K = p().L.lager.waerme?.K || []; const n = K.filter((x, i) => i && x[1] != K[i - 1][1]).length; return n <= 40 || `Die Lampe hat ${n}-mal geschaltet.`; } }],
          hilfe: ["Du brauchst zwei getrennte Verzweigungen ohne else.", "Zwischen 29 und 32 Grad stimmt keine der beiden Bedingungen. Dann passiert einfach nichts. Genau das willst du."],
        },
      ] },
      { art: "python", titel: "Gerade oder ungerade?", zusatz: "Für Schnelle", stufen: [
        { text: `Links wohnen die Tiere mit gerader Nummer, rechts die mit ungerader. Frag nach der Nummer und gib <b>links</b> oder <b>rechts</b> aus. Denk an ${c("%")}!`, beispiel: ["8"], proben: [["8"], ["7"], ["0"], ["13"]],
          anfang: `nummer = int(input("Terrarium Nummer? "))
`,
          loesung: `nummer = int(input("Terrarium Nummer? "))
if nummer % 2 == 0:
    print("links")
else:
    print("rechts")`, muss: ["rest"],
          hilfe: ["Gerade Zahlen lassen sich durch 2 teilen. Der Rest ist dann 0.", `Die Bedingung lautet ${c("nummer % 2 == 0")}`],
        },
      ] },
    ],
  },

  /* ================================================ 6 ================================================ */
  {
    titel: "Leons Farben", bild: "bilder/informatik/i261-6.svg", figur: FIG + "leon.svg", info: "Mehr als zwei Fälle mit elif, Bedingungen verknüpfen mit and, or und not",
    start: "Leon, das Chamäleon, ist farblos vor Schreck. Bei ihm reichen „ja“ und „nein“ nicht: Er braucht für jede Lage eine eigene Farbe.",
    schritte: [
      { art: "lies", titel: "Der Erste gewinnt", min: 4,
        text: [
          `Zwischen ${c("if")} und ${c("else")} passen beliebig viele weitere Fälle. Sie beginnen mit ${c("elif")}, kurz für „else if“:`,
          `<div class="g6-plaene">${pre(`if temperatur < 20:\n    farbe = "braun"\nelif temperatur < 28:\n    farbe = "grün"\nelse:\n    farbe = "gelb"`)}<figure><div class="py-plan" data-breite="400">if temperatur < 20:
    farbe = "braun"
elif temperatur < 28:
    farbe = "grün"
else:
    farbe = "gelb"</div></figure></div>`,
          "Pythia prüft von oben nach unten. Der <b>erste</b> Fall, der stimmt, wird ausgeführt. Den Rest liest sie gar nicht mehr.",
        ],
        hilfe: ["Übrigens machen echte Chamäleons das ähnlich: Ist ihnen kalt, werden viele dunkler. Dunkles nimmt mehr Wärme auf."],
      },
      { art: "python", titel: "Welcher Fall gewinnt?", min: 6, modus: "vorhersage", stufen: [
        { text: "Geh von oben nach unten. Beim ersten Treffer ist Schluss.", zeilen: 1,
          programm: `temperatur = «a»
if temperatur < 20:
    print("braun")
elif temperatur < 28:
    print("grün")
else:
    print("gelb")`, werte: { a: [12, 19, 20, 27, 28, 35] },
          hilfe: ["Setz die Zahl in die erste Bedingung ein. Stimmt sie?", "20 ist nicht kleiner als 20."],
        },
        { text: "Achtung, hier hat jemand die Fälle ungeschickt sortiert.", zeilen: 1,
          programm: `punkte = «a»
if punkte > 10:
    print("gut")
elif punkte > 50:
    print("sehr gut")
elif punkte > 90:
    print("sensationell")
else:
    print("ausbaufähig")`, werte: { a: [95, 60, 8, 99, 11] },
          hilfe: ["Der erste Fall, der stimmt, gewinnt. Auch wenn ein späterer besser passen würde.", "95 ist größer als 10. Weiter liest Pythia nicht."],
        },
        { text: `Hier steht zweimal ${c("if")} statt ${c("elif")}. Dann prüft Pythia beide.`, zeilen: 3,
          programm: `x = «a»
if x > 5:
    print("A")
if x > 8:
    print("B")
else:
    print("C")
print("D")`, werte: { a: [3, 7, 9, 12] },
          hilfe: ["Das else gehört nur zum zweiten if.", "Das letzte print ist nicht eingerückt. Es kommt immer dran."],
        },
      ] },
      { art: "python", titel: "Leon wechselt die Farbe", min: 11, stufen: [
        { text: "Unter 18 Grad ist Leon <b>dunkelbraun</b>, unter 25 Grad <b>grün</b>, unter 32 Grad <b>gelbgrün</b> und sonst <b>hellgelb</b>.", beispiel: ["21"], proben: [["10"], ["18"], ["24"], ["25"], ["40"]],
          anfang: `temperatur = int(input("Temperatur? "))

if temperatur < 18:
    print("dunkelbraun")
elif ___:
    print("grün")
___
    print("gelbgrün")
___
    print("hellgelb")`,
          loesung: `temperatur = int(input("Temperatur? "))

if temperatur < 18:
    print("dunkelbraun")
elif temperatur < 25:
    print("grün")
elif temperatur < 32:
    print("gelbgrün")
else:
    print("hellgelb")`, muss: ["elif", "sonst"],
          hilfe: ["Beim zweiten Fall musst du nicht prüfen, ob es mindestens 18 Grad sind. Sonst hätte schon der erste gewonnen.", `Die zweite Lücke: ${c("elif temperatur < 32:")}. Die dritte: ${c("else:")}`],
        },
        { text: `Streitet Leon, wird er knallrot, egal wie warm es ist. Frag zuerst nach der Laune. Bei <b>wütend</b> kommt <b>knallrot</b>, sonst entscheidet wie bisher die Temperatur.`, beispiel: ["wütend", "21"], proben: [["wütend", "21"], ["ruhig", "21"], ["ruhig", "10"], ["wütend", "40"]],
          loesung: `laune = input("Laune? ")
temperatur = int(input("Temperatur? "))

if laune == "wütend":
    print("knallrot")
elif temperatur < 18:
    print("dunkelbraun")
elif temperatur < 25:
    print("grün")
elif temperatur < 32:
    print("gelbgrün")
else:
    print("hellgelb")`, muss: ["elif", "sonst"],
          hilfe: ["Die Laune ist ein Text. Also ohne int, und beim Vergleichen mit Anführungszeichen.", "Der neue Fall muss ganz nach oben, sonst gewinnt die Temperatur. Aus dem alten if wird ein elif."],
        },
        { text: `Nachts ab 22 Uhr und vor 7 Uhr schläft Leon und ist <b>blass</b>. Auch das geht vor. Frag nach der Uhrzeit (0 bis 23), dann nach der Temperatur, ohne Laune.`, beispiel: ["23", "21"], proben: [["23", "21"], ["22", "30"], ["6", "10"], ["7", "10"], ["21", "28"], ["12", "35"]],
          anfang: `uhr = int(input("Wie viel Uhr? "))
temperatur = int(input("Temperatur? "))

`,
          loesung: `uhr = int(input("Wie viel Uhr? "))
temperatur = int(input("Temperatur? "))

if uhr >= 22 or uhr < 7:
    print("blass")
elif temperatur < 18:
    print("dunkelbraun")
elif temperatur < 25:
    print("grün")
elif temperatur < 32:
    print("gelbgrün")
else:
    print("hellgelb")`, muss: ["oder", "elif"],
          hilfe: [`„ab 22 Uhr oder vor 7 Uhr“: Das ist ein ${c("or")}`, `Nach or muss wieder ein ganzer Vergleich stehen: ${c("uhr >= 22 or uhr < 7")}`],
        },
      ] },
      { art: "tabelle", titel: "and, or, not", min: 4, info: `${c("and")}: Beide müssen stimmen. ${c("or")}: Mindestens einer muss stimmen. ${c("not")} dreht um.`, kopf: ["a", "b", c("a and b"), c("a or b"), c("not a")], genau: true,
        zeilen: [["True", "True", "[[True]]", "[[True]]", "[[False]]"], ["True", "False", "[[False]]", "[[True]]", "[[False]]"], ["False", "True", "[[False]]", "[[True]]", "[[True]]"], ["False", "False", "[[False]]", "[[False]]", "[[True]]"]],
        hilfe: ["Schreib True und False genau so, mit großem Anfangsbuchstaben.", "and ist streng: nur wahr, wenn wirklich beide wahr sind."],
      },
      { art: "spiel", titel: "Otto an der Tür", min: 6, name: "pythia-einlass", wort: "Entscheide", zeichen: "ordnen", info: "Otto, die Kreuzotter, bewacht die Tür. Er lässt nur durch, wenn seine Bedingung True ist.", daten: { stufe: 2 } },
      { art: "python", titel: "Ist gerade offen?", min: 10, stufen: [
        { text: "Die Station hat nur am Wochenende geöffnet, also am <b>Sa</b> und am <b>So</b>. Frag nach dem Tag und gib <b>offen</b> oder <b>geschlossen</b> aus.", beispiel: ["So"], proben: [["Sa"], ["So"], ["Mi"], ["Mo"]],
          anfang: `tag = input("Welcher Tag? ")

if tag == "Sa" ___ tag == "So":
    print("offen")
else:
    print("geschlossen")`,
          loesung: `tag = input("Welcher Tag? ")

if tag == "Sa" or tag == "So":
    print("offen")
else:
    print("geschlossen")`, muss: ["oder"],
          hilfe: ["Kann ein Tag gleichzeitig Samstag und Sonntag sein? Nein. Also reicht es, wenn eins davon stimmt.", `In die Lücke kommt ${c("or")}`],
        },
        { text: "Dazu kommt die Uhrzeit: Geöffnet ist von 10 bis 17 Uhr. Um 17 Uhr ist schon zu.", beispiel: ["Sa", "12"], proben: [["Sa", "12"], ["So", "10"], ["Sa", "17"], ["So", "9"], ["Mi", "12"]],
          loesung: `tag = input("Welcher Tag? ")
uhr = int(input("Wie viel Uhr? "))

if (tag == "Sa" or tag == "So") and uhr >= 10 and uhr < 17:
    print("offen")
else:
    print("geschlossen")`, muss: ["und"],
          hilfe: [`Der Tag muss stimmen <b>und</b> die Uhrzeit. Für „von 10 bis vor 17“ brauchst du zwei Vergleiche.`, "Setz um die beiden Tage Klammern. and wird sonst vor or ausgerechnet, so wie Punkt vor Strich."],
        },
        { text: "Schulklassen dürfen auch dienstags von 9 bis 13 Uhr. Frag zusätzlich: <b>Seid ihr eine Schulklasse?</b> (ja/nein)", beispiel: ["Di", "10", "ja"], proben: [["Di", "10", "ja"], ["Di", "10", "nein"], ["Di", "13", "ja"], ["Sa", "12", "nein"], ["Sa", "9", "ja"], ["Mi", "10", "ja"]],
          loesung: `tag = input("Welcher Tag? ")
uhr = int(input("Wie viel Uhr? "))
klasse = input("Seid ihr eine Schulklasse? ")

if (tag == "Sa" or tag == "So") and uhr >= 10 and uhr < 17:
    print("offen")
elif tag == "Di" and klasse == "ja" and uhr >= 9 and uhr < 13:
    print("offen")
else:
    print("geschlossen")`, muss: ["und"],
          hilfe: ["Ein eigener Fall mit elif macht es übersichtlich.", "Drei Dinge müssen zusammenkommen: Dienstag, Schulklasse und die richtige Uhrzeit."],
        },
      ] },
      { art: "aufgaben", titel: "Die Grenzen testen", min: 4, info: "Fehler sitzen am liebsten genau an der Grenze. Profis testen deshalb die Zahlen direkt davor, darauf und dahinter.",
        aufgaben: [
          [`Du willst ${c("if alter >= 12:")} testen. Welche Eingaben sind am besten?`, ["5, 30, 80", "*11, 12, 13", "12, 12, 12"], "Eine davor, eine genau darauf, eine dahinter."],
          [`Bei ${c("if uhr > 10 and uhr < 17:")} steht um Punkt 10 Uhr jemand vor verschlossener Tür. Was fehlt?`, [`*${c(">=")} statt ${c(">")}`, `${c("or")} statt ${c("and")}`, "eine Klammer"], "Bei > gehört die 10 selbst nicht dazu."],
        ],
      },
      { art: "python", titel: "Schaltjahr", zusatz: "Für Schnelle", stufen: [
        { text: "Hilde feiert am 29. Februar Geburtstag. Ein Schaltjahr ist durch 4 teilbar. Volle Hunderter zählen nur, wenn sie durch 400 teilbar sind. Gib <b>Schaltjahr</b> oder <b>kein Schaltjahr</b> aus.", beispiel: ["2028"], proben: [["2028"], ["2027"], ["2100"], ["2000"], ["1900"]],
          anfang: `jahr = int(input("Jahr? "))
`,
          loesung: `jahr = int(input("Jahr? "))
if jahr % 4 == 0 and jahr % 100 != 0 or jahr % 400 == 0:
    print("Schaltjahr")
else:
    print("kein Schaltjahr")`, muss: ["rest"],
          hilfe: [`„durch 4 teilbar“ heißt ${c("jahr % 4 == 0")}`, "2000 war eins, 1900 nicht. Du kannst auch drei Fälle mit elif nehmen: zuerst 400, dann 100, dann 4."],
        },
      ] },
    ],
  },

  /* ================================================ 7 ================================================ */
  {
    titel: "Hilde zeichnet", bild: "bilder/informatik/i261-7.svg", figur: FIG + "hilde.svg", info: "Wiederholen mit for und range: vom Quadrat zum Kunstwerk",
    start: "In Hildes Atelier steht alles still. Die Schildkröte malt, indem sie mit einem Stift am Bauch über das Papier läuft. Aber wer will schon 36-mal dasselbe tippen?",
    schritte: [
      { art: "python", titel: "Hilde kennenlernen", min: 6, stufen: [
        { text: `Hilde schaut nach rechts. ${c("forward(100)")} heißt: 100 Schritte vor. ${c("left(90)")} heißt: 90 Grad nach links drehen. Zeichne das Quadrat fertig! Die gestrichelte Linie zeigt, wie es aussehen soll.`, buehne: "hilde", gitter: true, bild: "form",
          anfang: `from turtle import *

pencolor("green")
pensize(4)
forward(100)
left(90)
forward(100)
`,
          loesung: `from turtle import *

pencolor("green")
pensize(4)
forward(100)
left(90)
forward(100)
left(90)
forward(100)
left(90)
forward(100)`,
          hilfe: ["Ein Quadrat hat vier Seiten. Zwei sind schon da.", "Zwischen zwei Seiten dreht sich Hilde jedes Mal um 90 Grad nach links."],
        },
        { text: `Zeichne eine Treppe mit drei Stufen, jede 50 hoch und 50 breit. Nach rechts drehen geht mit ${c("right(90)")}. Such dir eine Farbe aus: Sie heißen auf Englisch.`, buehne: "hilde", gitter: true,
          anfang: `from turtle import *

pencolor("blue")
pensize(4)
`,
          loesung: `from turtle import *

pencolor("blue")
pensize(4)
left(90)
forward(50)
right(90)
forward(50)
left(90)
forward(50)
right(90)
forward(50)
left(90)
forward(50)
right(90)
forward(50)`,
          hilfe: ["Zuerst dreht sich Hilde nach oben, denn sie schaut am Anfang nach rechts.", "Hoch 50, rechts drehen, vor 50, links drehen. Und das dreimal. Fällt dir etwas auf?"],
        },
      ] },
      { art: "lies", titel: "Sag es nur einmal", min: 3, bild: B + "szene-schleife.svg", alt: "Hilde läuft ein Quadrat. An den Ecken stehen die Zahlen 0, 1, 2 und 3. Darunter: for i in range(4)", neben: true,
        text: [
          `Eine <b>Zählschleife</b> wiederholt alles, was darunter eingerückt ist:`,
          pre(`for i in range(4):\n    forward(100)\n    left(90)`),
          `${c("i")} zählt mit: 0, 1, 2, 3. Das sind vier Runden. Pythia fängt bei 0 an und hört <b>vor</b> der 4 auf.`,
        ],
        hilfe: ["Wie bei if: Doppelpunkt am Ende, darunter vier Leerzeichen einrücken. Was wieder ganz links steht, kommt erst nach der Schleife."],
      },
      { art: "python", titel: "Aus acht Zeilen werden drei", min: 9, stufen: [
        { text: "Noch einmal das Quadrat, diesmal mit einer Schleife.", buehne: "hilde", gitter: true, bild: "form",
          anfang: `from turtle import *

pencolor("green")
pensize(4)

for i in range(___):
    forward(100)
    ___`,
          loesung: `from turtle import *

pencolor("green")
pensize(4)

for i in range(4):
    forward(100)
    left(90)`, muss: ["fuer"], tests: [{ t: "forward kommt nur einmal vor", f: (p, { text }) => (text.match(/\bforward\s*\(/g) || []).length == 1 || "Die Schleife wiederholt für dich. Ein forward reicht." }],
          hilfe: ["Wie viele Seiten hat ein Quadrat?", "Eine Runde besteht aus zwei Dingen: vorwärts und drehen."],
        },
        { text: "Aus dem Quadrat soll ein regelmäßiges <b>Sechseck</b> mit der Seitenlänge 70 werden. Eine ganze Umdrehung hat 360 Grad. Wie viel dreht sich Hilde an jeder Ecke?", buehne: "hilde", gitter: true,
          loesung: `from turtle import *

pencolor("green")
pensize(4)

for i in range(6):
    forward(70)
    left(60)`, muss: ["fuer"],
          hilfe: ["Am Ende hat sich Hilde einmal ganz herumgedreht. Teil 360 Grad gerecht auf sechs Ecken auf.", "360 / 6 = 60"],
        },
        { text: `Zeichne einen fünfzackigen <b>Stern</b> mit 150 langen Strahlen. Hilde dreht sich dabei nicht einmal, sondern <b>zweimal</b> ganz herum. Füll ihn mit ${c('fillcolor("gold")')}, ${c("begin_fill()")} vor und ${c("end_fill()")} nach der Schleife.`, buehne: "hilde",
          loesung: `from turtle import *

pencolor("green")
pensize(4)
fillcolor("gold")

begin_fill()
for i in range(5):
    forward(150)
    left(144)
end_fill()`, muss: ["fuer", ["ruf:end_fill", "gefüllt"]],
          hilfe: ["Zwei Umdrehungen sind 720 Grad, verteilt auf fünf Ecken.", "720 / 5 = 144"],
        },
      ] },
      { art: "spiel", titel: "Froschsteine", min: 6, name: "pythia-range", wort: "Stell ein", info: `In ${c("range")} stehen Anfang, Ende und Schritt. Gelb sind die Zahlen, die ${c("i")} damit gerade trifft. Achtung: Das Ende selbst gehört nie dazu.`, daten: { runden: [[0, 7, 1], [3, 9, 1], [0, 13, 2], [5, 21, 5], [1, 20, 3]] } },
      { art: "python", titel: "Pythia zählt", min: 9, stufen: [
        { text: "Pythia soll von 1 bis 10 zählen, jede Zahl in einer eigenen Zeile. Danach sagt sie einmal <b>Fertig!</b>",
          anfang: `for i in range(10):
    print(i)
`,
          loesung: `for i in range(1, 11):
    print(i)
print("Fertig!")`, muss: ["fuer"],
          hilfe: ["Starte das Programm zuerst so. Wo fängt es an, wo hört es auf?", `${c("range(1, 11)")} beginnt bei 1 und hört vor der 11 auf. „Fertig!“ steht nicht in der Schleife, also ganz links.`],
        },
        { text: "Frag nach einer Zahl und gib ihr Einmaleins aus. Bei 7 beginnt es mit <b>1 mal 7 ist 7</b> und endet mit <b>10 mal 7 ist 70</b>.", proben: [["7"], ["3"], ["12"]],
          anfang: `zahl = int(input("Welche Reihe? "))
`,
          loesung: `zahl = int(input("Welche Reihe? "))
for i in range(1, 11):
    print(i, "mal", zahl, "ist", i * zahl)`, muss: ["fuer"],
          hilfe: ["i läuft von 1 bis 10. In jeder Runde rechnest du i mal zahl.", `In die Schleife kommt: ${c('print(i, "mal", zahl, "ist", i * zahl)')}`],
        },
        { text: "Carl Friedrich Gauß soll als Kind blitzschnell alle Zahlen von 1 bis 100 zusammengezählt haben. Lass Pythia die Summe von 1 bis zu einer eingegebenen Zahl berechnen. Gib nur das Ergebnis aus.", beispiel: ["4"], proben: [["4"], ["100"], ["1"], ["1000"]], was: "zahlen",
          anfang: `bis = int(input("Bis zu welcher Zahl? "))
summe = 0
`,
          loesung: `bis = int(input("Bis zu welcher Zahl? "))
summe = 0
for i in range(1, bis + 1):
    summe = summe + i
print(summe)`, muss: ["fuer"],
          hilfe: ["In jeder Runde kommt i zur Summe dazu. Schau dir das mit „Schritt“ im Gedächtnis an.", `Damit die letzte Zahl dabei ist, muss range bis ${c("bis + 1")} gehen.`],
        },
      ] },
      { art: "python", titel: "Hildes Kunstwerk", min: 9, stufen: [
        { text: "Hilde zeichnet ein Quadrat, dreht sich ein kleines Stück, zeichnet wieder ein Quadrat … Setz die Zahlen ein, bis die Blume aus <b>12 Quadraten</b> vollständig ist.", buehne: "hilde", weite: 460,
          anfang: `from turtle import *

speed(0)
pencolor("purple")

for blatt in range(___):
    for seite in range(4):
        forward(100)
        left(90)
    left(___)`,
          loesung: `from turtle import *

speed(0)
pencolor("purple")

for blatt in range(12):
    for seite in range(4):
        forward(100)
        left(90)
    left(30)`, muss: ["fuer:2"],
          hilfe: ["Die innere Schleife zeichnet ein Quadrat, die äußere wiederholt das Ganze.", "Nach 12 kleinen Drehungen ist Hilde einmal ganz herum: 360 / 12."],
        },
        { text: "Jetzt eine <b>Spirale</b>: Hilde geht vor und dreht sich um 90 Grad. Bei jedem Strich geht sie 5 Schritte weiter als beim letzten Mal: 5, 10, 15 … 200. Das sind 40 Striche.", buehne: "hilde",
          anfang: `from turtle import *

speed(0)
pencolor("teal")
pensize(2)
`,
          loesung: `from turtle import *

speed(0)
pencolor("teal")
pensize(2)

for laenge in range(5, 205, 5):
    forward(laenge)
    left(90)`, muss: ["fuer"],
          hilfe: [`Die Zählvariable kann gleich die Länge sein: ${c("for laenge in range(5, 205, 5):")}`, `In der Schleife steht dann ${c("forward(laenge)")}`],
        },
        { text: `Freie Kunst! Zeichne etwas Eigenes mit mindestens zwei Schleifen und drei Farben. Nützlich: ${c("penup()")}, ${c("goto(x, y)")}, ${c("pendown()")}, ${c("circle(50)")} und ${c("dot(30)")}. Mit „Bild“ speicherst du dein Werk.`, buehne: "hilde", bild: false, was: "keine",
          anfang: `from turtle import *

speed(0)
`,
          loesung: `from turtle import *

speed(0)
bgcolor("midnightblue")
for farbe in ["gold", "tomato", "skyblue"]:
    pencolor(farbe)
    for i in range(12):
        circle(50)
        left(30)
    left(10)`, muss: ["fuer:2"], tests: [{ t: "mindestens drei Farben", f: p => new Set((p().L.lager.hilde?.D || []).map(d => d.farbe)).size > 2 || "Bisher sind es weniger als drei Farben." }],
          hilfe: ["Nimm die Blume und ändere sie: anderer Winkel, Kreise statt Quadrate, größere Schritte.", "Zahlen wie 144, 89 oder 121 als Winkel geben überraschende Muster."],
        },
      ] },
      { art: "aufgaben", titel: "Rundencheck", min: 3,
        aufgaben: [
          [`Wie oft läuft ${c("for i in range(3, 8):")}?`, "5", "i ist 3, 4, 5, 6 und 7. Das sind fünf Runden."],
          ["Um wie viel Grad dreht sich Hilde an jeder Ecke eines regelmäßigen Achtecks?", "45~45 Grad~45°", "360 / 8 = 45"],
        ],
      },
      { art: "lies", titel: "Die erste Schildkröte", zusatz: "Für Schnelle",
        text: [
          "Hilde hat berühmte Vorfahren. 1967 entstand in den USA die Programmiersprache <b>Logo</b>, mit der schon Kinder programmieren konnten. Einer der Erfinder war Seymour Papert.",
          "Dazu gab es bald einen echten kleinen Roboter mit Stift, der über den Boden fuhr und zeichnete. Er hieß „turtle“, Schildkröte.",
          `Deshalb heißt das Modul in Python noch heute ${c("turtle")}. Speichere eins deiner Programme als Datei: Es läuft genauso im echten Python.`,
        ],
      },
    ],
  },

  /* ================================================ 8 ================================================ */
  {
    titel: "Kai hat Hunger", bild: "bilder/informatik/i261-8.svg", figur: FIG + "kai-hunger.svg", info: "Wiederholen, solange etwas gilt: while, Zähler, Zufall und die gefürchtete Endlosschleife",
    start: "Kai, der Kaiman, hat seit dem Stromausfall nichts gefressen. Wie viele Fische er braucht? Weiß keiner. Man muss füttern, bis er satt ist. Und dann rechtzeitig aufhören.",
    schritte: [
      { art: "python", titel: "Bis Kai satt ist", min: 6, modus: "vorhersage", stufen: [
        { text: `${c("while")} heißt „solange“. Vor jeder Runde prüft Pythia die Bedingung.`, zeilen: 4,
          programm: `hunger = «a»
while hunger > 0:
    print("Happs!")
    hunger = hunger - 1
print("Satt.")`, werte: { a: [1, 2, 3] },
          hilfe: ["Schreib nach jeder Runde den neuen Wert von hunger auf.", "Ist hunger 0, stimmt 0 > 0 nicht mehr. Dann geht es unter der Schleife weiter."],
        },
        { text: "Ein Fisch macht diesmal mehr satt.", zeilen: 4,
          programm: `hunger = «a»
fische = 0
while hunger > 0:
    hunger = hunger - 3
    fische = fische + 1
print(fische)
print(hunger)`, werte: { a: [7, 8, 10, 11] },
          hilfe: ["Mach eine Tabelle: eine Spalte für hunger, eine für fische.", "hunger darf am Ende negativ sein. Geprüft wird nur, ob es noch größer als 0 ist."],
        },
        { text: `${c("while")} kann auch null Runden laufen.`, zeilen: 3,
          programm: `x = «a»
while x < 20:
    x = x * 2
    print(x)
print("Ende")`, werte: { a: [6, 25, 9, 20] },
          hilfe: ["Stimmt die Bedingung schon am Anfang nicht, überspringt Pythia die Schleife.", "In der Schleife wird zuerst verdoppelt und dann ausgegeben."],
        },
      ] },
      { art: "python", titel: "Fütterung", min: 10, stufen: [
        { text: "Kai hat am Anfang 10 Punkte Hunger. Frag in jeder Runde, wie groß der Fisch ist, und zieh das vom Hunger ab. Wenn er satt ist, sagt Pythia <b>Kai ist satt.</b>", beispiel: ["4", "4", "4"], proben: [["4", "4", "4"], ["10"], ["1", "2", "3", "4"]],
          anfang: `hunger = 10

while ___:
    fisch = int(input("Wie groß ist der Fisch? "))
    hunger = ___

print("Kai ist satt.")`,
          loesung: `hunger = 10

while hunger > 0:
    fisch = int(input("Wie groß ist der Fisch? "))
    hunger = hunger - fisch

print("Kai ist satt.")`, muss: ["solange"],
          hilfe: ["Wie lange soll gefüttert werden? Solange der Hunger größer als 0 ist.", `Der neue Hunger ist der alte minus der Fisch: ${c("hunger - fisch")}`],
        },
        { text: `Zähl mit, wie viele Fische es waren, und gib am Ende aus: <b>Kai ist satt. Fische: 3</b>. Kürzer als ${c("fische = fische + 1")} geht ${c("fische += 1")}`, beispiel: ["4", "4", "4"], proben: [["4", "4", "4"], ["10"], ["1", "2", "3", "4"]],
          loesung: `hunger = 10
fische = 0

while hunger > 0:
    fisch = int(input("Wie groß ist der Fisch? "))
    hunger -= fisch
    fische += 1

print("Kai ist satt. Fische:", fische)`, muss: ["solange", "aendere"],
          hilfe: ["Der Zähler braucht vor der Schleife einen Startwert: 0.", "In jeder Runde kommt eins dazu. Ausgegeben wird erst nach der Schleife."],
        },
        { text: `Niemand will Fische abmessen. Lass den Zufall entscheiden: ${c("randint(1, 5)")} liefert eine Zahl von 1 bis 5. Gib jeden Fisch aus und am Ende, wie viele es waren. Starte mehrmals!`, was: "keine",
          anfang: `from random import randint

hunger = 10
fische = 0

`,
          loesung: `from random import randint

hunger = 10
fische = 0

while hunger > 0:
    fisch = randint(1, 5)
    print("Fisch der Größe", fisch)
    hunger -= fisch
    fische += 1

print("Kai ist satt. Fische:", fische)`, muss: ["solange", "zufall"],
          tests: [{ t: "Die Zahl der Fische stimmt", f: p => {
            for (const w of [1, 2, 3, 4]) {
              const Z = (p([], { wuerfel: w }).aus.match(/\d+/g) || []).map(Number);
              const G = Z.slice(0, -1);
              if (Z.length < 3) return "Gib jeden Fisch und am Ende die Anzahl aus.";
              if (G.some(x => x < 1 || x > 5)) return "Gib in der Schleife nur die Größe des Fisches aus. Sie liegt zwischen 1 und 5.";
              if (G.length != Z.at(-1)) return `Es waren ${G.length} Fische, am Ende steht aber ${Z.at(-1)}.`;
              const s = G.reduce((a, b) => a + b, 0);
              if (s < 10 || s - G.at(-1) >= 10) return "Kai hat 10 Punkte Hunger. Danach muss sofort Schluss sein.";
            }
            return true;
          } }],
          hilfe: ["Statt input steht jetzt randint in der Schleife.", `${c("fisch = randint(1, 5)")} gehört in die Schleife. Davor würde nur einmal gewürfelt.`],
        },
      ] },
      { art: "ordnen", titel: "for oder while?", min: 4, info: `Weißt du vorher, wie oft? Dann ${c("for")}. Hängt es davon ab, was passiert? Dann ${c("while")}.`,
        gruppen: ["for", "while"],
        dinge: [["Zeichne ein Achteck.", 0], ["Frag so lange nach dem Passwort, bis es stimmt.", 1], ["Begrüße alle 28 Kinder einer Klasse.", 0], ["Würfle, bis eine 6 kommt.", 1], ["Zähl von 1 bis 50.", 0], ["Heize, bis es 30 Grad hat.", 1]],
        hilfe: ["Achte auf „bis“ und „so lange“. Dahinter steckt meistens while."],
      },
      { art: "python", titel: "Die Endlosraupe", min: 8, stufen: [
        { text: "Dieses Programm hört nie auf! Starte es, drück auf <b>Stopp</b>, und finde heraus, warum. Es soll von 5 bis 1 zählen und dann <b>Los!</b> rufen.",
          anfang: `zahl = 5
while zahl > 0:
    print(zahl)
print("Los!")`,
          loesung: `zahl = 5
while zahl > 0:
    print(zahl)
    zahl = zahl - 1
print("Los!")`, muss: ["solange"],
          hilfe: ["Schau ins Gedächtnis: Ändert sich zahl?", "In der Schleife muss sich etwas ändern, damit die Bedingung irgendwann falsch wird."],
        },
        { text: "Hier ändert sich etwas, und trotzdem hört es nicht auf. Das Programm soll die geraden Zahlen von 2 bis 10 ausgeben.",
          anfang: `zahl = 2
while zahl != 11:
    print(zahl)
    zahl = zahl + 2`,
          loesung: `zahl = 2
while zahl < 11:
    print(zahl)
    zahl = zahl + 2`, muss: ["solange"],
          hilfe: ["Welche Werte nimmt zahl an? 2, 4, 6, 8, 10, 12 … Kommt die 11 vor?", `Mit ${c("<")} oder ${c("<=")} bist du auf der sicheren Seite.`],
        },
        { text: "Otto zählt Schafe, bis er einschläft. In jeder Runde würfelt er. Bei einer 6 schläft er ein. Aber irgendwie bleibt er ewig wach. Woran liegt es?", was: "keine",
          anfang: `from random import randint

wurf = randint(1, 5)
schafe = 0
while wurf != 6:
    schafe += 1
    wurf = randint(1, 5)
print("Eingeschlafen nach", schafe, "Schafen")`,
          loesung: `from random import randint

wurf = randint(1, 6)
schafe = 0
while wurf != 6:
    schafe += 1
    wurf = randint(1, 6)
print("Eingeschlafen nach", schafe, "Schafen")`, muss: ["solange", "zufall"],
          tests: [{ t: "Otto schläft irgendwann ein", f: p => { for (const w of [1, 2, 3, 5, 8]) { const r = p([], { wuerfel: w }); if (r.fehler) return "Otto zählt immer noch."; } return true; } }],
          hilfe: ["Kann der Würfel überhaupt eine 6 zeigen?", "Bei randint gehören beide Grenzen dazu. Die Zeile kommt zweimal vor!"],
        },
      ] },
      { art: "planer", titel: "Ottos Tür", min: 6, wort: "Zeichne den Plan", zeichen: "plan", datei: "Ottos Tür",
        text: ["Otto fragt nach dem Passwort. Solange es falsch ist, sagt er „Falsch!“ und fragt noch einmal. Erst wenn es stimmt, geht die Tür auf.", "<p><b>Bau daraus ein Struktogramm!</b> Ein Baustein bleibt übrig.</p>"],
        loesung: `passwort = input()
while passwort != "Schuppe":
    print("Falsch!")
    passwort = input()
print("Tür auf")`,
        falsch: [{ a: "wenn", t: 'passwort ≠ "Schuppe"' }],
        hilfe: ["Ganz am Anfang wird einmal gefragt. Sonst gibt es nichts zu prüfen.", "In der Schleife stehen zwei Dinge: die Meldung und die neue Frage."],
      },
      { art: "python", titel: "Drei Versuche", min: 9, stufen: [
        { text: "Programmiere Ottos Tür nach deinem Plan. Das Passwort ist <b>Schuppe</b>.", plan: "struktogramm", beispiel: ["Panzer", "Schuppe"], proben: [["Schuppe"], ["Panzer", "Schuppe"], ["schuppe", "1234", "Schuppe"]],
          anfang: `passwort = input("Passwort? ")
`,
          loesung: `passwort = input("Passwort? ")
while passwort != "Schuppe":
    print("Falsch!")
    passwort = input("Passwort? ")
print("Tür auf")`, muss: ["solange"],
          hilfe: [`Ungleich schreibt man ${c("!=")}`, "In der Schleife brauchst du denselben input noch einmal. Sonst bleibt das Passwort für immer falsch."],
        },
        { text: "Nach dem dritten falschen Versuch ist Schluss: Dann kommt <b>Alarm!</b> statt „Tür auf“, und es wird nicht mehr gefragt.", beispiel: ["a", "b", "c"], proben: [["Schuppe"], ["a", "Schuppe"], ["a", "b", "Schuppe"], ["a", "b", "c"]],
          loesung: `passwort = input("Passwort? ")
versuche = 1
while passwort != "Schuppe" and versuche < 3:
    print("Falsch!")
    passwort = input("Passwort? ")
    versuche += 1
if passwort == "Schuppe":
    print("Tür auf")
else:
    print("Falsch!")
    print("Alarm!")`, muss: ["solange"],
          hilfe: ["Zähl die Versuche mit. Weiter geht es nur, solange das Passwort falsch ist <b>und</b> noch Versuche übrig sind.", "Nach der Schleife weißt du nicht, warum sie zu Ende ist. Prüf es mit if."],
        },
      ] },
      { art: "python", titel: "Zinsen für Schuppenglück", zusatz: "Für Schnelle", stufen: [
        { text: "Die Station hat 1000 Euro auf dem Konto und bekommt jedes Jahr 3 Prozent Zinsen dazu. Nach wie vielen Jahren sind es mehr als 1500 Euro? Gib nur die Zahl der Jahre aus.", was: "zahlen",
          anfang: `geld = 1000
jahre = 0
`,
          loesung: `geld = 1000
jahre = 0
while geld <= 1500:
    geld = geld * 1.03
    jahre += 1
print(jahre)`, muss: ["solange"],
          hilfe: ["3 Prozent mehr heißt: mal 1.03.", "Solange das Geld noch nicht mehr als 1500 ist, kommt ein Jahr dazu."],
        },
      ] },
    ],
  },

  /* ================================================ 9 ================================================ */
  {
    titel: "Nachtschicht", bild: "bilder/informatik/i261-9.svg", figur: FIG + "happs.svg", info: "Einen Roboter steuern, der selbst entscheidet: Sensoren, Schleifen und Verzweigungen zusammen",
    start: "Bisher hast du Happs jeden Schritt vorgesagt. Nachts ist aber niemand da. Er muss selbst merken, wo ein Stein liegt und wer Hunger hat.",
    schritte: [
      { art: "lies", titel: "Happs sieht etwas", min: 4, bild: FIG + "happs.svg", alt: "Happs, der Futterroboter mit Bildschirmgesicht, Greifarmen und einem Napf voller Futter", neben: true,
        text: [
          `Happs hat <b>Sensoren</b>. Du kannst ihn etwas fragen, und er antwortet mit ${c("True")} oder ${c("False")}:`,
          `<ul><li>${c("frei()")} Ist das Feld vor mir frei?</li><li>${c("hungrig()")} Hat hier jemand Hunger?</li><li>${c("am_ziel()")} Stehe ich auf der Ladestation?</li></ul>`,
          pre(`while not am_ziel():\n    vor()`),
        ],
        stopp: "Lest die zwei Zeilen laut auf Deutsch vor.",
        hilfe: [`${c("not")} dreht die Antwort um. Also: Solange Happs nicht am Ziel ist, fährt er ein Feld vor.`],
      },
      { art: "python", titel: "Drei Gänge, ein Programm", min: 10, stufen: [
        { text: "Dieses Programm passt nur auf Karte 1. Schreib es so um, dass Happs in <b>jedem</b> geraden Gang ankommt, egal wie lang er ist.",
          buehne: "happs", karten: [["#######", "#>...F#", "#######"], ["#########", "##>F#####", "#########"], ["##########", "#>......F#", "##########"]],
          anfang: `from happs import *

vor()
vor()
vor()
vor()`,
          loesung: `from happs import *

while not am_ziel():
    vor()`, muss: ["solange"],
          hilfe: ["Wann soll Happs weiterfahren? Solange er noch nicht am Ziel ist.", `Zwei Zeilen reichen: ${c("while not am_ziel():")} und darunter eingerückt ${c("vor()")}`],
        },
        { text: `Jetzt gibt es Kurven, aber nur nach links. Vor jedem Feld schaut Happs: Ist es frei, fährt er. Sonst dreht er sich.`,
          buehne: "happs", karten: [["######", "#F..##", "###.##", "#>..##", "######"], ["######", "#...##", "#.#.##", "#.#^##", "#...F#", "######"], ["########", "#.....##", "#F###.##", "#####.##", "#>....##", "########"]],
          loesung: `from happs import *

while not am_ziel():
    if frei():
        vor()
    else:
        links()`, muss: ["solange", "sonst"],
          hilfe: ["In die Schleife kommt eine Verzweigung mit zwei Fällen.", `${c("if frei():")} → vor, ${c("else:")} → links. Alles in der Schleife, also eingerückt.`],
        },
        { text: "Unterwegs wartet jemand auf Futter. Aber nicht jeder: Wer schläft, will seine Ruhe.",
          buehne: "happs", karten: [["#######", "#F.h###", "###.###", "#>.h###", "#######"], ["######", "#h.s##", "#.#.##", "#.#^##", "#h..F#", "######"], ["########", "#.h.s.##", "#F###h##", "#####.##", "#>s.h.##", "########"]],
          loesung: `from happs import *

while not am_ziel():
    if hungrig():
        fuettern()
    if frei():
        vor()
    else:
        links()`, muss: ["solange"],
          hilfe: ["Bevor Happs weiterfährt, schaut er auf seinem Feld nach.", "Füttern und Fahren sind zwei verschiedene Fragen. Also zwei einzelne if, nicht elif."],
        },
      ] },
      { art: "planer", titel: "Der Plan für die Nacht", min: 7, wort: "Zeichne den Plan", zeichen: "plan", datei: "Nachtschicht",
        text: ["Happs fährt durch einen Gang und füttert alle, die Hunger haben. Am Ziel meldet er: Schicht zu Ende.", "<p><b>Bau daraus ein Struktogramm!</b> Ein Baustein bleibt übrig.</p>"],
        loesung: `while not am_ziel():
    if hungrig():
        fuettern()
    vor()
print("Schicht zu Ende")`,
        falsch: [{ a: "tu", t: "Drehe dich nach links" }],
        hilfe: ["Der größte Baustein ist die Schleife. Fast alles andere steckt in ihr.", "Die Meldung kommt nur einmal, also unter die Schleife."],
      },
      { art: "aufgaben", titel: "Was macht Happs?", min: 4,
        aufgaben: [
          [`Vor Happs sind vier freie Felder, dann kommt ein Stein. Wo bleibt er stehen?${pre(`while frei():\n    vor()`)}`, ["*direkt vor dem Stein", "auf dem Startfeld", "Er rammt den Stein."], "Solange vorne frei ist, fährt er. Vor dem Stein ist die Antwort False."],
          [`Hier kommt Happs nie an. Warum?${pre(`while not am_ziel():\n    if hungrig():\n        fuettern()`)}`, ["Er füttert zu oft.", "*In der Schleife steht kein vor().", "not ist falsch."], "Er bewegt sich nicht vom Fleck. Eine Endlosraupe!"],
        ],
      },
      { art: "python", titel: "Um jede Ecke", min: 15, stufen: [
        { text: `Links und rechts, alles durcheinander. Zum Glück kann Happs auch zur Seite schauen: ${c("links_frei()")} und ${c("rechts_frei()")}.`,
          buehne: "happs", karten: [["########", "#>..####", "###.####", "###...##", "#####.##", "#####F##", "########"], ["########", "##...###", "##.#.###", "##^#..F#", "########"], ["########", "#...<###", "#.######", "#....###", "####.###", "####.F##", "########"]],
          anfang: `from happs import *

while not am_ziel():
    if frei():
        vor()
    elif ___:
        links()
    else:
        ___`,
          loesung: `from happs import *

while not am_ziel():
    if frei():
        vor()
    elif links_frei():
        links()
    else:
        rechts()`, muss: ["solange", "elif"],
          hilfe: ["Geht es vorne nicht weiter, schaut Happs zuerst nach links.", "Ist links auch zu, bleibt nur noch rechts."],
        },
        { text: "Happs füttert unterwegs und zählt mit. Am Ziel gibt er nur die Zahl der gefütterten Tiere aus.",
          buehne: "happs", karten: [["########", "#>.h####", "###s####", "###h.h##", "#####.##", "#####F##", "########"], ["########", "##.s.###", "##h#.###", "##^#.hF#", "########"], ["########", "#h.s<###", "#.######", "#.h.h###", "####.###", "####hF##", "########"]],
          loesung: `from happs import *

satt = 0
while not am_ziel():
    if hungrig():
        fuettern()
        satt += 1
    if frei():
        vor()
    elif links_frei():
        links()
    else:
        rechts()
print(satt)`, muss: ["solange"],
          tests: [{ t: "Die Zahl stimmt auf allen Karten", f: p => {
            const K = [["########", "#>.h####", "###s####", "###h.h##", "#####.##", "#####F##", "########"], ["########", "##.s.###", "##h#.###", "##^#.hF#", "########"], ["########", "#h.s<###", "#.######", "#.h.h###", "####.###", "####hF##", "########"]];
            for (const karte of K) {
              const soll = karte.join("").split("h").length - 1;
              const ist = p([], { karte }).aus.match(/\d+/g)?.at(-1);
              if (ist != soll) return ist ? `Auf Karte ${K.indexOf(karte) + 1} sind es ${soll} Tiere, Happs meldet ${ist}.` : "Gib am Ende die Zahl der gefütterten Tiere aus.";
            }
            return true;
          } }],
          hilfe: ["Du brauchst einen Zähler. Er startet vor der Schleife bei 0.", `Gezählt wird genau dann, wenn gefüttert wird. Also steht ${c("satt += 1")} mit in dem if.`],
        },
        { text: "Sackgassen! Ein uralter Trick hilft: Leg die <b>rechte</b> Hand an die Wand und lass sie nie los. Ist rechts frei, dreht sich Happs dorthin und fährt ein Feld. Sonst fährt er geradeaus. Geht auch das nicht, dreht er sich nach links.",
          buehne: "happs", karten: [["###########", "#>..#F....#", "###h#####.#", "#...#.h.#.#", "#.###s#.#.#", "#.....#...#", "###########"], ["###########", "#v#.......#", "#.#.#####.#", "#.#F#...#.#", "#.###.#h#.#", "#....h#.s.#", "###########"], ["###########", "#>....#...#", "#####.#.#.#", "#.....#.#h#", "#.#####s#.#", "#...h...#F#", "###########"]],
          anfang: `from happs import *

while not am_ziel():
    if hungrig():
        fuettern()
`,
          loesung: `from happs import *

while not am_ziel():
    if hungrig():
        fuettern()
    if rechts_frei():
        rechts()
        vor()
    elif frei():
        vor()
    else:
        links()`, muss: ["solange", "elif"],
          hilfe: ["Drei Fälle in dieser Reihenfolge: rechts frei, vorne frei, sonst.", `Im ersten Fall stehen zwei Befehle: ${c("rechts()")} und ${c("vor()")}. Fehlt vor(), dreht sich Happs im Kreis.`],
        },
      ] },
      { art: "python", titel: "Der große Saal", zusatz: "Für Schnelle", stufen: [
        { text: "Ein Saal ohne Wände, überall Tiere. Happs muss jedes Feld abfahren wie ein Rasenmäher. Schaffst du es mit Schleifen, statt jeden Schritt aufzuschreiben?",
          buehne: "happs", karten: [["########", "#>.h..h#", "#h..h..#", "#..h..h#", "#Fh...h#", "########"]],
          anfang: `from happs import *

`,
          loesung: `from happs import *

for reihe in range(4):
    for feld in range(5):
        if hungrig():
            fuettern()
        vor()
    if hungrig():
        fuettern()
    if reihe == 1:
        links()
        vor()
        links()
    elif reihe < 3:
        rechts()
        vor()
        rechts()`, muss: ["zeilen:20", ["fuer", "mit Schleifen"]],
          hilfe: ["Eine Reihe hat sechs Felder, also fünf Schritte. Danach muss Happs in die nächste Reihe wechseln: drehen, vor, drehen.", "Nach Reihe 1 und 3 dreht er sich rechtsherum, nach Reihe 2 linksherum. Die äußere Schleife weiß, in welcher Reihe er ist."],
        },
      ] },
      { art: "python", titel: "Bau einen Irrgarten", zusatz: "Für Schnelle", frei: true, stufen: [
        { text: [`Mit ${c("karte(…)")} baust du eigene Karten. ${c("#")} ist ein Stein, ${c(".")} ein Weg, ${c(">")} der Start, ${c("F")} die Ladestation, ${c("h")} ein hungriges und ${c("s")} ein schlafendes Tier.`, "Bau einen Irrgarten für deine Nachbarin oder deinen Nachbarn. Kommt Happs mit der rechten Hand an der Wand hindurch?"],
          anfang: `from happs import *

karte("""
#########
#>..#..F#
###.#.###
#.s...h.#
#########
""")

while not am_ziel():
    if hungrig():
        fuettern()
    if rechts_frei():
        rechts()
        vor()
    elif frei():
        vor()
    else:
        links()
`,
          hilfe: ["Jede Zeile sollte gleich lang sein. Außen herum gehören Steine.", "Mit > < ^ und v legst du fest, wohin Happs am Anfang schaut."],
        },
      ] },
    ],
  },

  /* ================================================ 10 ================================================ */
  {
    titel: "Eckis Käferjagd", bild: "bilder/informatik/i261-10.svg", figur: FIG + "ecki.svg", info: "Fehler finden wie ein Profi: testen, anhalten, ins Gedächtnis schauen, abfangen",
    start: "Ecki, der Leopardgecko, frisst am liebsten Käfer. Programmfehler sind für ihn ein Festessen. Heute lernst du, sie aufzuspüren, statt nur zu raten.",
    schritte: [
      { art: "lies", titel: "Der erste echte Käfer", min: 4, bild: B + "szene-motte.svg", alt: "Eine aufgeschlagene Seite mit dem Datum 9.9.1947. Eine Motte ist mit einem Klebestreifen festgeklebt, Ecki schaut hungrig zu.", neben: true,
        text: [
          "Programmfehler heißen auf Englisch <b>bugs</b>, Käfer. Das Wort benutzten Techniker schon lange für Pannen.",
          "Dann stockte am 9. September 1947 ein riesiger Rechner in Harvard. Der Grund saß in einem Schalter: eine Motte. Das Team klebte sie ins Logbuch, als ersten Käfer, der wirklich einer war.",
          "Fehler suchen heißt seitdem auf der ganzen Welt <b>debuggen</b>: entkäfern.",
        ],
        stopp: "Welcher Fehler hat dich bisher am längsten aufgehalten? Wie hast du ihn gefunden?",
      },
      { art: "ordnen", titel: "Drei Arten von Käfern", min: 4, info: "<b>Syntax:</b> Pythia versteht den Satz nicht und fängt gar nicht erst an.<br><b>Laufzeit:</b> Sie fängt an und bricht mittendrin ab.<br><b>Logik:</b> Alles läuft durch, nur das Ergebnis ist falsch.",
        gruppen: ["Syntax", "Laufzeit", "Logik"],
        dinge: [["Nach if fehlt der Doppelpunkt.", 0], ["Es wird durch 0 geteilt.", 1], ["Die Lampe geht bei Hitze an statt aus.", 2], [c('int("drei")'), 1], [c('print("Hallo)'), 0], ["Der Durchschnitt ist immer zu groß.", 2]],
        hilfe: ["Welche Käfer meldet Pythia selbst? Syntax und Laufzeit. Logikfehler musst du durch Testen finden."],
      },
      { art: "spiel", titel: "Käferjagd", min: 8, name: "pythia-kaefer", wort: "Finde", zeichen: "finde", info: "In jedem Programm sitzt genau ein Käfer. Klick auf die Zeile, dann bestimme die Art.",
        daten: { programme: [
          { soll: "Soll zusammenzählen, was Kai gefressen hat.", code: `a = 3\nb = 5\nsumme = a + b\nprint("Fische:" summe)`, zeile: 4, art: "syntax", kaefer: "syntaxschabe", t: "Zwischen Text und Variable fehlt ein Komma." },
          { soll: "Soll Futter gerecht aufteilen.", code: `futter = 200\ntiere = 4\nportion = futer / tiere\nprint(portion)`, zeile: 3, art: "laufzeit", kaefer: "namenswanze", t: "Ein Buchstabe fehlt. futer gibt es nicht, nur futter." },
          { soll: "Ab 14 Jahren darf man allein in die Station.", code: `alter = int(input("Alter? "))\nif alter > 14:\n    print("Komm herein.")\nelse:\n    print("Nur mit Begleitung.")`, zeile: 2, art: "logik", kaefer: "denkzecke", t: "Wer genau 14 ist, muss draußen bleiben. Richtig wäre >=." },
          { soll: "Soll drei Fische ankündigen.", code: `for i in range(3)\n    print("Fisch Nummer", i + 1)\nprint("Kai ist satt.")`, zeile: 1, art: "syntax", kaefer: "doppelpunktfloh", t: "Am Ende der Zeile fehlt der Doppelpunkt." },
          { soll: "Soll heizen, bis es 30 Grad hat.", code: `grad = 20\nwhile grad < 30:\n    print("Heizung an bei", grad)\n    grad = grad - 1\nprint("Schön warm.")`, zeile: 4, art: "logik", kaefer: "endlosraupe", t: "Es wird immer kälter. So hört die Schleife nie auf." },
          { soll: "Soll den Durchschnitt von zwei Gewichten berechnen.", code: `a = 4\nb = 6\nmittel = a + b / 2\nprint("Durchschnitt:", mittel)`, zeile: 3, art: "logik", kaefer: "denkzecke", t: "Punkt vor Strich: Geteilt wird nur b. Es fehlen Klammern." },
        ] },
      },
      { art: "python", titel: "Halt! Stehen bleiben!", min: 10, stufen: [
        { text: "Leon frisst jeden Tag ein bisschen mehr. In einer Woche sind es zusammen <b>98</b> Gramm, das Programm sagt aber 17. Klick links auf die Zeilennummer <b>5</b>. Der rote Punkt ist ein <b>Haltepunkt</b>: Dort bleibt Pythia jedes Mal stehen, und du siehst in ihr Gedächtnis.", was: "zahlen",
          anfang: `# Leons Futter in einer Woche
for tag in range(1, 8):
    summe = 0
    futter = 10 + tag
    summe = summe + futter
print("Zusammen:", summe, "Gramm")`,
          loesung: `# Leons Futter in einer Woche
summe = 0
for tag in range(1, 8):
    futter = 10 + tag
    summe = summe + futter
print("Zusammen:", summe, "Gramm")`, muss: ["fuer"],
          hilfe: ["Achte auf summe. Welchen Wert hat sie jedes Mal, wenn Pythia an Zeile 5 stehen bleibt?", "summe wird in jeder Runde wieder auf 0 gesetzt. Diese Zeile gehört vor die Schleife."],
        },
        { text: "Fünf Tiere werden gewogen, das Programm soll das <b>schwerste</b> Gewicht nennen. Zwei Logikfehler sitzen darin. Teste mit Zahlen, bei denen du das Ergebnis schon kennst.", beispiel: ["3", "9", "4", "7", "1"], proben: [["3", "9", "4", "7", "1"], ["5", "5", "5", "5", "5"], ["1", "2", "3", "4", "50"]], was: "zahlen",
          anfang: `schwer = 0
for i in range(4):
    gewicht = int(input("Gewicht? "))
    if gewicht < schwer:
        schwer = gewicht
print("Am schwersten:", schwer)`,
          loesung: `schwer = 0
for i in range(5):
    gewicht = int(input("Gewicht? "))
    if gewicht > schwer:
        schwer = gewicht
print("Am schwersten:", schwer)`, muss: ["fuer"],
          hilfe: ["Wie oft fragt das Programm? Und wann soll sich schwer ändern?", "Setz einen Haltepunkt auf Zeile 4 und lies die Bedingung mit den Werten aus dem Gedächtnis."],
        },
        { text: "Dieses Programm soll alle Teiler einer Zahl ausgeben. Bei 12 sind das 1, 2, 3, 4, 6 und 12. Drei Käfer, von jeder Sorte mindestens einer außer Syntax.", beispiel: ["12"], proben: [["12"], ["7"], ["1"], ["36"]], was: "genau",
          anfang: `zahl = int(input("Zahl? "))
for i in range(zahl):
    if zahl / i == 0:
        print(i)`,
          loesung: `zahl = int(input("Zahl? "))
for i in range(1, zahl + 1):
    if zahl % i == 0:
        print(i)`, muss: ["rest"],
          hilfe: ["Mit welcher Zahl fängt range an? Durch die darf man nicht teilen. Und kommt die Zahl selbst auch dran?", `Ein Teiler geht ohne Rest auf. Den Rest berechnet ${c("%")}, nicht ${c("/")}`],
        },
      ] },
      { art: "spiel", titel: "Die schwarze Kiste", min: 7, name: "pythia-kiste", wort: "Teste", zeichen: "finde", info: "In jeder Kiste steckt ein Programm mit einem Fehler. Den Code siehst du nicht. Tipp eine Zahl ein, wähl aus, was herauskommen <b>soll</b>, und teste, bis du den Fehler findest. So entsteht ein <b>Testprotokoll</b>.",
        daten: { runden: [
          { frage: "Alter", beispiel: 10, wahl: ["Streichelzoo", "Rallye", "Führung"], regel: "<ul><li>unter 6 Jahren: Streichelzoo</li><li>von 6 bis 14: Rallye</li><li>ab 15: Führung</li></ul>",
            programm: `alter = int(input())\nif alter < 6:\n    print("Streichelzoo")\nelif alter < 14:\n    print("Rallye")\nelse:\n    print("Führung")`,
            soll: `alter = int(input())\nif alter < 6:\n    print("Streichelzoo")\nelif alter < 15:\n    print("Rallye")\nelse:\n    print("Führung")`, zeile: 4, t: "Mit 14 darf man noch zur Rallye. Richtig wäre < 15." },
          { frage: "Grad", wahl: ["heizen", "warten", "lüften"], regel: "<ul><li>unter 28 Grad: heizen</li><li>28 bis 34 Grad: warten</li><li>über 34 Grad: lüften</li></ul>",
            programm: `grad = int(input())\nif grad <= 28:\n    print("heizen")\nelif grad <= 34:\n    print("warten")\nelse:\n    print("lüften")`,
            soll: `grad = int(input())\nif grad < 28:\n    print("heizen")\nelif grad <= 34:\n    print("warten")\nelse:\n    print("lüften")`, zeile: 2, t: "Bei genau 28 Grad soll noch nicht geheizt werden." },
          { frage: "Nummer", wahl: ["Büro", "links", "rechts"], regel: "<ul><li>Zimmer 0 ist das Büro.</li><li>Gerade Nummern liegen links.</li><li>Ungerade Nummern liegen rechts.</li></ul>",
            programm: `nr = int(input())\nif nr % 2 == 0:\n    print("links")\nelif nr == 0:\n    print("Büro")\nelse:\n    print("rechts")`,
            soll: `nr = int(input())\nif nr == 0:\n    print("Büro")\nelif nr % 2 == 0:\n    print("links")\nelse:\n    print("rechts")`, zeile: 2, t: "Auch 0 ist gerade. Der erste Fall gewinnt, und das Büro kommt nie dran." },
        ] },
      },
      { art: "python", titel: "Abstürze abfangen", min: 9, stufen: [
        { text: ["Starte und tipp statt einer Zahl <b>zwölf</b> ein. Absturz! So fängst du ihn auf:", pre(`try:\n    # das könnte schiefgehen\nexcept ValueError:\n    # dann kommt das hier dran`), "Bei Quatsch soll Pythia sagen: <b>Das war keine Zahl.</b>"], beispiel: ["zwölf"], proben: [["12"], ["zwölf"], ["3.5"]],
          anfang: `alter = int(input("Wie alt bist du? "))
print("Nächstes Jahr bist du", alter + 1)`,
          loesung: `try:
    alter = int(input("Wie alt bist du? "))
    print("Nächstes Jahr bist du", alter + 1)
except ValueError:
    print("Das war keine Zahl.")`, muss: ["versuche"],
          hilfe: [`Markiere die beiden Zeilen und drück die Tabulatortaste, dann rücken sie ein. Darüber kommt ${c("try:")}`, `${c("except ValueError:")} steht ganz links, das print darunter eingerückt.`],
        },
        { text: `Noch besser: Pythia fragt so lange, bis eine Zahl kommt. ${c("while True:")} läuft immer weiter, ${c("break")} springt aus der Schleife hinaus.`, beispiel: ["zwölf", "12"], proben: [["12"], ["zwölf", "12"], ["a", "b", "7"]],
          loesung: `while True:
    try:
        alter = int(input("Wie alt bist du? "))
        break
    except ValueError:
        print("Das war keine Zahl.")
print("Nächstes Jahr bist du", alter + 1)`, muss: ["versuche", "raus"],
          hilfe: ["Das ganze try mit except steckt in der Schleife. Es ist also noch einmal eingerückt.", `${c("break")} kommt direkt nach dem input. Geht dort etwas schief, wird break übersprungen, und es geht von vorne los.`],
        },
        { text: "Futter durch Tiere: Frag nach beidem und gib aus, wie viel jedes Tier bekommt. Bei Text kommt <b>Das war keine Zahl.</b>, bei null Tieren <b>Hier wohnt niemand.</b>", beispiel: ["12", "0"], proben: [["12", "4"], ["12", "0"], ["x"], ["9", "2"]],
          anfang: `futter = int(input("Wie viel Futter? "))
tiere = int(input("Wie viele Tiere? "))
print("Für jeden:", futter / tiere)`,
          loesung: `try:
    futter = int(input("Wie viel Futter? "))
    tiere = int(input("Wie viele Tiere? "))
    print("Für jeden:", futter / tiere)
except ValueError:
    print("Das war keine Zahl.")
except ZeroDivisionError:
    print("Hier wohnt niemand.")`, muss: ["versuche"],
          hilfe: ["Starte mit 12 und 0. In der letzten Zeile der Fehlermeldung steht, wie dieser Fehler auf Englisch heißt.", "Du darfst mehrere except untereinander schreiben, für jede Fehlerart eins."],
        },
      ] },
      { art: "aufgaben", titel: "Käferdiplom", min: 3,
        aufgaben: [
          ["Dein Programm läuft ohne Meldung durch, das Ergebnis stimmt aber nicht. Was hilft jetzt?", ["die Fehlermeldung genau lesen", "*Haltepunkt setzen und ins Gedächtnis schauen", "das Programm noch einmal starten"], "Bei Logikfehlern gibt es keine Meldung. Du musst selbst nachsehen, wo die Werte falsch werden."],
          [`Ein Programm prüft ${c("if alter >= 18:")}. Mit welchen drei Zahlen testest du?`, ["1, 50, 100", "*17, 18, 19", "18, 18, 18"], "Direkt vor der Grenze, auf der Grenze und dahinter."],
        ],
      },
      { art: "python", titel: "Käfer züchten", zusatz: "Für Schnelle", frei: true, speicher: "zucht", stufen: [
        { text: ["Schreib ein kurzes Programm, das funktioniert. Dann bau genau drei Käfer ein: einen Syntaxfehler, einen Laufzeitfehler und einen Logikfehler.", "Tauscht die Plätze. Wer findet alle drei zuerst?"],
          anfang: `# Zuerst muss es laufen. Dann kommen die Käfer.
`,
          hilfe: ["Nimm etwas, das du schon kannst: eine Eingabe, eine Rechnung, ein if.", "Der Syntaxfehler sollte weiter unten stehen. Pythia meldet ihn nämlich immer zuerst."],
        },
      ] },
    ],
  },

  /* ================================================ 11 ================================================ */
  {
    titel: "Ein eigener Befehl", bild: "bilder/informatik/i261-11.svg", figur: FIG + "pythia-freut.svg", info: "Eigene Funktionen schreiben: einmal erklären, hundertmal benutzen",
    start: "Zum zehnten Mal tippst du dieselben vier Zeilen, und Pythia gähnt. Dabei könnte sie ein neues Wort lernen. Du musst es ihr nur einmal erklären.",
    schritte: [
      { art: "lies", titel: "Oben hinein, Ergebnis heraus", min: 4, bild: B + "szene-automat.svg", alt: "Ein Automat mit der Aufschrift flaeche. Oben fallen die Zahlen 3 und 4 hinein, das sind die Parameter. Rechts kommt 12 heraus, die Rückgabe.", neben: true,
        text: [
          `Eine <b>Funktion</b> ist ein Befehl, den du selbst erfindest. ${c("def")} erklärt ihn, der <b>Aufruf</b> führt ihn aus:`,
          pre(`def flaeche(a, b):\n    return a * b\n\nprint(flaeche(3, 4))`),
          `In die Klammern kommen die <b>Parameter</b>. ${c("return")} gibt das Ergebnis zurück.`,
        ],
        stopp: "Welche Funktionen benutzt du längst, ohne sie selbst geschrieben zu haben?",
        hilfe: ["print, input, int, round, randint, forward: alles Funktionen. Jemand hat sie irgendwann mit def erklärt."],
      },
      { art: "python", titel: "Wann passiert was?", min: 5, modus: "vorhersage", stufen: [
        { text: `Pythia liest ${c("def")}, merkt sich den Befehl und tut erst einmal gar nichts. Losgelegt wird beim Aufruf.`, zeilen: 4,
          programm: `def gruss():
    print("«a»")

print("A")
gruss()
print("B")
gruss()`, werte: { a: ["Zisch!", "Servus!", "Psst!"] },
          hilfe: ["Die ersten beiden Zeilen geben noch nichts aus. Fang bei print(\"A\") an zu lesen.", "Bei jedem gruss() springt Pythia nach oben, führt den Befehl aus und kommt zurück."],
        },
        { text: "Der Wert aus der Klammer beim Aufruf landet im Parameter.", zeilen: 3,
          programm: `def futter(kilo):
    print(kilo * 20)

futter(«a»)
futter(«b»)
futter(«a» + «b»)`, werte: { a: [2, 3, 5], b: [4, 1, 2] },
          hilfe: ["Beim ersten Aufruf ist kilo die erste Zahl, beim zweiten die zweite.", "In der letzten Zeile wird zuerst die Klammer ausgerechnet."],
        },
        { text: `Mit ${c("return")} kommt ein Ergebnis zurück. Du siehst es erst, wenn jemand es ausgibt.`, zeilen: 2,
          programm: `def doppelt(x):
    return x * 2

a = doppelt(«a»)
b = doppelt(a)
doppelt(100)
print(a)
print(b)`, werte: { a: [3, 4, 6, 10] },
          hilfe: ["Setz für doppelt(…) in Gedanken das Ergebnis ein.", "doppelt(100) rechnet zwar, aber niemand hebt das Ergebnis auf. Es verschwindet."],
        },
      ] },
      { art: "python", titel: "Hilde lernt Vokabeln", min: 11, stufen: [
        { text: `Hilde kennt kein „Quadrat“. Erklär es ihr! Die Seiten sind 60 lang. Danach ruft das Programm ${c("quadrat()")} dreimal auf.`, buehne: "hilde", gitter: true,
          anfang: `from turtle import *

def quadrat():
    for i in range(___):
        ___
        ___

quadrat()
right(120)
quadrat()
right(120)
quadrat()`,
          loesung: `from turtle import *

def quadrat():
    for i in range(4):
        forward(60)
        left(90)

quadrat()
right(120)
quadrat()
right(120)
quadrat()`, muss: ["def:quadrat:0"],
          hilfe: ["Das Quadrat kennst du aus Stunde 7: viermal vor und drehen.", "Die Schleife steckt in der Funktion, ihre Befehle sind also zweimal eingerückt."],
        },
        { text: `Quadrate gibt es in allen Größen. Gib der Funktion einen Parameter: ${c("quadrat(laenge)")}. Zeichne damit vier Quadrate mit den Seiten 40, 80, 120 und 160, alle vom selben Punkt aus.`, buehne: "hilde", gitter: true,
          loesung: `from turtle import *

def quadrat(laenge):
    for i in range(4):
        forward(laenge)
        left(90)

quadrat(40)
quadrat(80)
quadrat(120)
quadrat(160)`, muss: ["def:quadrat:1"],
          hilfe: ["Überall, wo in der Funktion 60 steht, gehört jetzt laenge hin.", "Beim Aufruf steht die Zahl in der Klammer: quadrat(40). Drehen muss sich Hilde dazwischen nicht."],
        },
        { text: `Die Krönung: ${c("vieleck(ecken, laenge)")} zeichnet jedes regelmäßige Vieleck. Zeichne damit vom Dreieck bis zum Achteck alle sechs, jedes mit Seitenlänge 60 und vom selben Punkt aus.`, buehne: "hilde",
          anfang: `from turtle import *

def vieleck(ecken, laenge):
    ___

`,
          loesung: `from turtle import *

def vieleck(ecken, laenge):
    for i in range(ecken):
        forward(laenge)
        left(360 / ecken)

for n in range(3, 9):
    vieleck(n, 60)`, muss: ["def:vieleck:2"],
          hilfe: ["Eine ganze Drehung verteilt sich auf alle Ecken: 360 / ecken.", "Sechs Aufrufe oder eine Schleife, in der n von 3 bis 8 läuft. Beides ist richtig."],
        },
      ] },
      { art: "paare", titel: "Wie heißt was?", min: 4,
        paare: [[c("def"), "leitet die Erklärung eines neuen Befehls ein"], ["Parameter", "Platzhalter in der Klammer hinter dem Namen"], ["Aufruf", "Jetzt wird der Befehl wirklich ausgeführt."], [c("return"), "gibt das Ergebnis zurück und beendet die Funktion"], [c("()"), "Die Klammern gehören immer dazu, auch wenn nichts darin steht."]],
        hilfe: ["Schau dir den Automaten auf der ersten Seite noch einmal an."],
      },
      { art: "python", titel: "Rechnen lassen", min: 12, stufen: [
        { text: `Wie groß sind die Terrarien? ${c("flaeche(breite, tiefe)")} soll das Ergebnis mit ${c("return")} zurückgeben.`, was: "keine",
          anfang: `def flaeche(breite, tiefe):
    ___

print("Kais Teich:", flaeche(4, 3), "Quadratmeter")
print("Eckis Labor:", flaeche(2, 1.5), "Quadratmeter")`,
          loesung: `def flaeche(breite, tiefe):
    return breite * tiefe

print("Kais Teich:", flaeche(4, 3), "Quadratmeter")
print("Eckis Labor:", flaeche(2, 1.5), "Quadratmeter")`, ruf: [["flaeche(3, 4)", "12"], ["flaeche(10, 2.5)", "25.0"]], muss: ["def:flaeche:2", "gib"],
          hilfe: ["Rechne mit den Parametern, nicht mit den Zahlen aus dem Aufruf.", `Eine Zeile reicht: ${c("return breite * tiefe")}`],
        },
        { text: `Schreib ${c("befinden(grad)")} für Bärbel. Unter 28 Grad gibt sie <b>zu kalt</b> zurück, bis einschließlich 34 Grad <b>wohl</b> und darüber <b>zu heiß</b>.`, was: "keine",
          anfang: `def befinden(grad):
    ___

for t in [20, 28, 34, 35]:
    print(t, "Grad:", befinden(t))`,
          loesung: `def befinden(grad):
    if grad < 28:
        return "zu kalt"
    elif grad <= 34:
        return "wohl"
    else:
        return "zu heiß"

for t in [20, 28, 34, 35]:
    print(t, "Grad:", befinden(t))`, ruf: [["befinden(27)", '"zu kalt"'], ["befinden(28)", '"wohl"'], ["befinden(34)", '"wohl"'], ["befinden(35)", '"zu heiß"']], muss: ["def:befinden:1", "gib"],
          hilfe: ["Die Verzweigung kennst du aus Stunde 6. Statt print steht jetzt return.", "Der Text nach return braucht Anführungszeichen."],
        },
        { text: `${c("groesser(a, b)")} soll die größere von zwei Zahlen zurückgeben. Danach schreibst du ${c("groesste(a, b, c)")} für drei Zahlen. Sie soll dabei <b>groesser</b> benutzen, denn Funktionen dürfen sich gegenseitig rufen.`, was: "keine",
          anfang: `def groesser(a, b):
    ___


print(groesser(3, 9))
print(groesste(4, 8, 2))`,
          loesung: `def groesser(a, b):
    if a > b:
        return a
    return b

def groesste(a, b, c):
    return groesser(groesser(a, b), c)

print(groesser(3, 9))
print(groesste(4, 8, 2))`, ruf: [["groesser(9, 3)", "9"], ["groesste(1, 2, 3)", "3"], ["groesste(7, 2, 3)", "7"], ["groesste(4, 8, 2)", "8"]], muss: ["ohne:max", ["ruf:groesser:2", "groesste benutzt groesser"]],
          hilfe: ["Nach return ist die Funktion sofort zu Ende. Deshalb geht es oft auch ohne else.", `Such zuerst die größere von a und b. Die vergleichst du mit c: ${c("groesser(groesser(a, b), c)")}`],
        },
      ] },
      { art: "aufgaben", titel: "print oder return?", min: 3,
        aufgaben: [
          [`Was liegt danach in y?${pre(`def doppelt(x):\n    print(x * 2)\ny = doppelt(5)`)}`, ["10", "*nichts (None)", "5"], "print zeigt die 10 nur auf dem Bildschirm. Zurückgegeben wird nichts, weil return fehlt."],
          [`Oben steht ${c("def futter(tier, kilo):")}. Welcher Aufruf passt?`, [`*${c('futter("Kai", 30)')}`, c('futter("Kai")'), c("futter(30, Kai)")], "Zwei Parameter, zwei Werte, in derselben Reihenfolge. Und Kai ist ein Text."],
        ],
      },
      { art: "python", titel: "Aufräumen", min: 6, stufen: [
        { text: `Neun Zeilen, dreimal fast dasselbe. Wer so etwas ändern will, wird verrückt. Schreib eine Funktion ${c("schild(name)")}, damit es kürzer wird. Die Ausgabe bleibt gleich.`, was: "genau",
          anfang: `print("+----------+")
print("Kai")
print("+----------+")
print("+----------+")
print("Ecki")
print("+----------+")
print("+----------+")
print("Otto")
print("+----------+")`,
          loesung: `def schild(name):
    print("+----------+")
    print(name)
    print("+----------+")

schild("Kai")
schild("Ecki")
schild("Otto")`, muss: ["def:schild:1", ["ruf:schild:3", "schild wird dreimal aufgerufen"]],
          hilfe: ["Was ist bei allen drei Schildern gleich, was ist verschieden? Das Verschiedene wird der Parameter.", "In der Funktion stehen drei print. Darunter kommen drei Aufrufe."],
        },
        { text: `Jetzt zahlt sich das aus: Der Rand soll so breit sein wie der Name. ${c("len(name)")} zählt die Zeichen, ${c('"-" * 5')} ergibt fünf Striche.<pre class="pyw-muster">---
Kai
---</pre>`, was: "genau",
          loesung: `def schild(name):
    print("-" * len(name))
    print(name)
    print("-" * len(name))

schild("Kai")
schild("Ecki")
schild("Otto")`, muss: ["def:schild:1", ["ruf:schild:3", "schild wird dreimal aufgerufen"]],
          hilfe: [`Der Rand ist ${c('"-" * len(name)')}`, "Die drei Aufrufe unten bleiben, wie sie sind."],
        },
      ] },
      { art: "python", titel: "Ein Baum wächst", zusatz: "Für Schnelle", frei: true, stufen: [
        { text: ["Diese Funktion ruft <b>sich selbst</b> auf: Jeder Ast bekommt zwei kleinere Äste, und die bekommen wieder zwei. Das nennt man Rekursion.", "Starte und staune. Dann ändere Winkel, Längen und Farben. Was passiert mit 0.8 statt 0.7? (Vorsicht, das dauert.)"],
          anfang: `from turtle import *

def ast(laenge):
    if laenge < 8:
        return
    forward(laenge)
    left(25)
    ast(laenge * 0.7)
    right(50)
    ast(laenge * 0.7)
    left(25)
    backward(laenge)

speed(0)
penup()
goto(0, -120)
pendown()
pencolor("darkgreen")
left(90)
ast(80)
`,
          hilfe: ["Ohne die Zeile mit return würde es nie aufhören. Sie sagt: Ganz kleine Äste bekommen keine Kinder mehr.", "Lange Äste könnten braun und dick sein, kurze grün und dünn: Prüf in der Funktion, wie groß laenge ist."],
        },
      ] },
    ],
  },

  /* ================================================ 12 ================================================ */
  {
    titel: "Das Tierregister", bild: "bilder/informatik/i261-12.svg", figur: FIG + "otto.svg", info: "Viele Werte in einer Variable: Listen anlegen, durchgehen, ergänzen und auswerten",
    start: "Otto, die Kreuzotter, führt das Register der Station. 14 Tiere, 14 Variablen? Da sträuben sich ihm die Schuppen. Er nimmt lieber eine Liste.",
    schritte: [
      { art: "lies", titel: "Eine Schublade mit Fächern", min: 3, bild: B + "szene-liste.svg", alt: "Vier Bilder nebeneinander in eckigen Klammern: Gecko, Schlange, Frosch und Schildkröte. Darunter die Nummern 0, 1, 2 und 3.", neben: true,
        text: [
          `Eine <b>Liste</b> steht in eckigen Klammern. Jedes Fach hat eine Nummer, den <b>Index</b>. Gezählt wird ab 0:`,
          pre(`tiere = ["Kai", "Ecki"]\nprint(tiere[0])  # Kai\ntiere.append("Leon")\nprint(len(tiere))  # 3`),
          `${c("append")} hängt hinten ein Fach an. In anderen Sprachen heißt eine Liste „Feld“ oder „Array“.`,
        ],
        hilfe: ["Der Index sagt, wie viele Fächer du überspringst. Für das erste Tier überspringst du keins."],
      },
      { art: "python", titel: "Wer wohnt wo?", min: 9, stufen: [
        { text: "Gib das <b>erste</b> Tier aus, dann das <b>letzte</b> und dann, wie viele es sind.",
          anfang: `tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde"]

print(tiere[___])
print(tiere[___])
print(___)`,
          loesung: `tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde"]

print(tiere[0])
print(tiere[4])
print(len(tiere))`, muss: [["ruf:len", "gezählt wird mit len()"]],
          hilfe: ["Schreib unter jeden Namen seinen Index: 0, 1, 2 …", `Gezählt wird mit ${c("len(tiere)")}. Der letzte Index ist immer eins kleiner.`],
        },
        { text: `Ecki zieht aus, in sein Fach kommt <b>Bärbel</b>. Und <b>Happs</b> kommt ganz hinten dazu. Gib danach mit einer Schleife alle Tiere aus, jedes in einer eigenen Zeile. ${c("for tier in tiere:")} geht die Liste der Reihe nach durch.`,
          anfang: `tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde"]

`,
          loesung: `tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde"]

tiere[1] = "Bärbel"
tiere.append("Happs")

for tier in tiere:
    print(tier)`, muss: ["fuer", "append"],
          hilfe: [`Ein Fach überschreibt man wie eine Variable: ${c('tiere[1] = "Bärbel"')}`, `In der Schleife steht in tier jedes Mal der nächste Name. Also ${c("print(tier)")}`],
        },
        { text: "Otto will Hausnummern sehen. Die erste ist bei ihm die 1, nicht die 0:<pre class=\"pyw-muster\">1 Kai\n2 Bärbel\n3 Otto</pre>und so weiter bis zum letzten Tier.",
          loesung: `tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde"]

tiere[1] = "Bärbel"
tiere.append("Happs")

for i in range(len(tiere)):
    print(i + 1, tiere[i])`, muss: ["fuer"],
          hilfe: [`Diesmal brauchst du die Nummer: ${c("for i in range(len(tiere)):")}`, "Das Tier steht in tiere[i], die Hausnummer ist i + 1."],
        },
      ] },
      { art: "schloesser", titel: "Ottos Aktenschrank", min: 5, info: `Vier Schlösser. Ganz oben steht: ${c("z = [7, 3, 9, 1]")}`,
        aufgaben: [
          [`Was ist ${c("z[2]")}?`, "9", "Index 2 ist das dritte Fach."],
          [`Was ist ${c("len(z)")}?`, "4", "Vier Zahlen, also 4."],
          [`Was ist ${c("z[0] + z[3]")}?`, "8", "7 + 1 = 8"],
          [`Nach ${c("z.append(5)")}: Was ist ${c("z[len(z) - 1]")}?`, "5", "Jetzt sind es fünf Fächer. Das letzte hat den Index 4, darin steht die 5."],
        ],
        ende: "Der Schrank ist offen. Darin liegt … Ottos Pausenbrot. Und die Akte über Kai: „Sehr hungrig.“",
        hilfe: ["Schreib die Liste auf ein Blatt und darunter die Nummern, angefangen bei 0."],
      },
      { art: "python", titel: "Otto kontrolliert", min: 10, stufen: [
        { text: `Wer steht im Register? Frag nach einem Namen. Steht er in der Liste, sagt Otto <b>Darf hinein.</b> Sonst: <b>Kenne ich nicht.</b> Das Wörtchen ${c("in")} prüft das für dich.`, beispiel: ["Leon"], proben: [["Leon"], ["Kai"], ["Nessie"]],
          anfang: `register = ["Kai", "Ecki", "Otto", "Leon"]
name = input("Name? ")

if name ___ register:
    ___`,
          loesung: `register = ["Kai", "Ecki", "Otto", "Leon"]
name = input("Name? ")

if name in register:
    print("Darf hinein.")
else:
    print("Kenne ich nicht.")`, muss: ["sonst"],
          hilfe: [`Lies es wie einen Satz: ${c("if name in register:")}`, "Für den zweiten Fall brauchst du else."],
        },
        { text: "Neue Tiere sind angekommen! Frag so lange nach Namen, bis jemand <b>fertig</b> eintippt. Dann gib alle aus, alphabetisch und untereinander.", beispiel: ["Susi", "Anton", "fertig"], proben: [["Susi", "Anton", "fertig"], ["Mo", "Zoe", "Ali", "Bo", "fertig"], ["Uwe", "fertig"]],
          anfang: `neue = []
name = input("Name? ")
`,
          loesung: `neue = []
name = input("Name? ")
while name != "fertig":
    neue.append(name)
    name = input("Name? ")

neue.sort()
for tier in neue:
    print(tier)`, muss: ["solange", "append"],
          hilfe: ["Das Muster kennst du von Ottos Tür: einmal fragen, dann in der Schleife weiterfragen.", `${c("neue.sort()")} sortiert die Liste. Danach gehst du sie mit for durch.`],
        },
        { text: "Otto ist streng: Kein Name darf doppelt ins Register. Kommt einer zum zweiten Mal, sagt er <b>Schon da.</b> und nimmt ihn nicht auf.", beispiel: ["Mo", "Ali", "Mo", "fertig"], proben: [["Mo", "Ali", "Mo", "fertig"], ["Bo", "Bo", "Bo", "fertig"], ["Zoe", "Ali", "fertig"]],
          loesung: `neue = []
name = input("Name? ")
while name != "fertig":
    if name in neue:
        print("Schon da.")
    else:
        neue.append(name)
    name = input("Name? ")

neue.sort()
for tier in neue:
    print(tier)`, muss: ["solange", "append", "sonst"],
          hilfe: ["Prüf mit in, bevor du anhängst.", "Weitergefragt wird in jedem Fall. Der input gehört also nicht in das else."],
        },
      ] },
      { art: "python", titel: "Alle auf die Waage", min: 9, stufen: [
        { text: `Fünf Tiere, fünf Gewichte. Gib zuerst das <b>Gesamtgewicht</b> aus, dann den <b>Durchschnitt</b>. ${c("sum(gewichte)")} zählt alles zusammen.`, was: "zahlen",
          anfang: `gewichte = [30, 4, 1, 2, 18]

print("Zusammen:", ___)
print("Durchschnitt:", ___)`,
          loesung: `gewichte = [30, 4, 1, 2, 18]

print("Zusammen:", sum(gewichte))
print("Durchschnitt:", sum(gewichte) / len(gewichte))`,
          hilfe: ["Durchschnitt heißt: alles zusammen, geteilt durch die Anzahl.", `Die Anzahl liefert ${c("len(gewichte)")}. Rechne nicht mit einer festen 5, sonst stimmt es beim nächsten Tier nicht mehr.`],
        },
        { text: "Wer mehr als 10 Kilo wiegt, braucht die große Waage. Gib alle Gewichte über 10 aus und zum Schluss, wie viele es sind.", was: "zahlen",
          anfang: `gewichte = [30, 4, 11, 2, 18, 10]

`,
          loesung: `gewichte = [30, 4, 11, 2, 18, 10]

grosse = 0
for g in gewichte:
    if g > 10:
        print(g)
        grosse += 1
print("Große Waage:", grosse)`, muss: ["fuer", "wenn"],
          hilfe: ["Geh die Liste mit for durch und prüf jedes Gewicht mit if.", "Der Zähler startet vor der Schleife bei 0 und wächst nur im if."],
        },
        { text: `Wer ist am schwersten? Gib den <b>Namen</b> aus. Die beiden Listen gehören zusammen: Was in gewichte[2] steht, wiegt das Tier in tiere[2]. Und ${c("max")} ist diesmal verboten.`,
          anfang: `tiere = ["Leon", "Ecki", "Kai", "Otto", "Hilde"]
gewichte = [2, 1, 30, 4, 18]

`,
          loesung: `tiere = ["Leon", "Ecki", "Kai", "Otto", "Hilde"]
gewichte = [2, 1, 30, 4, 18]

schwer = 0
for i in range(len(gewichte)):
    if gewichte[i] > gewichte[schwer]:
        schwer = i
print(tiere[schwer])`, muss: ["fuer", "ohne:max"],
          tests: [{ t: "klappt auch mit anderen Gewichten", f: (p, { text, lauf }) => {
            for (const [L, n] of [["[50, 1, 30, 4, 18]", "Leon"], ["[2, 1, 30, 4, 99]", "Hilde"], ["[2, 1, 3, 40, 18]", "Otto"]]) {
              const r = lauf(text.replace(/gewichte\s*=\s*\[[^\]]*\]/, "gewichte = " + L));
              if (r.aus.trim().split(/\s+/).at(-1) != n) return `Bei ${L} müsste ${n} gewinnen.`;
            }
            return true;
          } }],
          hilfe: ["Merk dir nicht das Gewicht, sondern den Index des schwersten Tiers. Am Anfang ist das 0.", `Ist ${c("gewichte[i]")} größer als ${c("gewichte[schwer]")}, wird i der neue Merker.`],
        },
      ] },
      { art: "python", titel: "Tier des Tages", min: 5, stufen: [
        { text: `Jeden Morgen wird ein Tier des Tages gelost. ${c("choice(liste)")} zieht zufällig eins. Gib aus: <b>Tier des Tages: Leon</b> (oder wer eben dran ist). Starte ein paarmal.`, was: "keine",
          anfang: `from random import choice

tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde", "Bärbel"]
`,
          loesung: `from random import choice

tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde", "Bärbel"]
print("Tier des Tages:", choice(tiere))`, muss: ["zufall"],
          tests: [{ t: "Es ist jedes Mal ein Tier aus der Liste, aber nicht immer dasselbe", f: p => {
            const G = new Set();
            for (let w = 1; w < 13; w++) {
              const m = p([], { wuerfel: w }).aus.match(/Tier des Tages:?\s*([^\s.!]+)/i);
              if (!m) return "Die Ausgabe soll mit „Tier des Tages:“ anfangen. Dahinter steht der Name.";
              if (!["Kai", "Ecki", "Otto", "Leon", "Hilde", "Bärbel"].includes(m[1])) return `„${m[1]}“ steht nicht in der Liste.`;
              G.add(m[1]);
            }
            return G.size > 1 || "Es kommt immer dasselbe Tier.";
          } }],
          hilfe: ["choice braucht die Liste in der Klammer.", `In eine Zeile: ${c('print("Tier des Tages:", choice(tiere))')}`],
        },
        { text: `Drei Tiere kommen heute aufs Plakat, jedes in einer Zeile, natürlich drei <b>verschiedene</b>. ${c("tiere.remove(name)")} streicht einen Namen aus der Liste.`, was: "keine",
          anfang: `from random import choice

tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde", "Bärbel"]
`,
          loesung: `from random import choice

tiere = ["Kai", "Ecki", "Otto", "Leon", "Hilde", "Bärbel"]
for i in range(3):
    tier = choice(tiere)
    print(tier)
    tiere.remove(tier)`, muss: ["zufall"],
          tests: [{ t: "Es sind immer drei verschiedene Tiere", f: p => {
            for (let w = 1; w < 25; w++) {
              const L = p([], { wuerfel: w }).aus.match(/Kai|Ecki|Otto|Leon|Hilde|Bärbel/g) || [];
              if (L.length != 3) return `Es sollen drei Namen sein, bei dir ${L.length == 1 ? "ist es einer" : `sind es ${L.length}`}.`;
              if (new Set(L).size < 3) return "Manchmal kommt ein Tier doppelt vor.";
            }
            return true;
          } }],
          hilfe: ["Zieh ein Tier, merk es dir in einer Variable, gib es aus und streich es dann aus der Liste.", "Das Ganze dreimal, also mit for. Schreib nicht zweimal choice, sonst streichst du ein anderes Tier, als du gezogen hast."],
        },
      ] },
      { art: "aufgaben", titel: "Registerprüfung", min: 3,
        aufgaben: [
          [`Eine Liste hat 6 Einträge. Welchen Index hat der letzte?`, "5", "Gezählt wird ab 0, also 0 bis 5."],
          [`${c('tiere = ["Kai", "Otto"]')}, dann ${c("print(tiere[2])")}. Was passiert?`, ["Otto wird ausgegeben.", "Nichts wird ausgegeben.", "*Pythia meldet einen IndexError."], "Es gibt nur die Fächer 0 und 1. Fach 2 existiert nicht."],
        ],
      },
      { art: "python", titel: "Otto von hinten", zusatz: "Für Schnelle", stufen: [
        { text: `Otto ist stolz: Sein Name liest sich vorwärts und rückwärts gleich! So ein Wort heißt <b>Palindrom</b>. Auch ein Text hat Fächer: ${c("wort[0]")} ist das erste Zeichen. Frag nach einem Wort und gib <b>Palindrom</b> oder <b>kein Palindrom</b> aus. Groß und klein sollen egal sein, dabei hilft ${c("wort.lower()")}.`, beispiel: ["Otto"], proben: [["Otto"], ["Kai"], ["Reliefpfeiler"], ["Rentner"], ["Schuppe"]],
          anfang: `wort = input("Wort? ").lower()
rueckwaerts = ""
`,
          loesung: `wort = input("Wort? ").lower()
rueckwaerts = ""
for zeichen in wort:
    rueckwaerts = zeichen + rueckwaerts
if wort == rueckwaerts:
    print("Palindrom")
else:
    print("kein Palindrom")`, muss: ["wenn"],
          hilfe: ["Bau das Wort rückwärts zusammen: Jedes neue Zeichen kommt vorne dran.", `In der Schleife steht ${c("rueckwaerts = zeichen + rueckwaerts")}. Danach vergleichst du.`],
        },
      ] },
    ],
  },

  /* ================================================ 13 ================================================ */
  {
    titel: "Dein Projekt: planen", bild: "bilder/informatik/i261-13.svg", figur: FIG + "pythia.svg", info: "Projekt aussuchen, Idee festhalten, Struktogramm zeichnen und die erste Version zum Laufen bringen",
    arbeitsblatt: "IT-2-6-1-projekt", blattname: "Planungsblatt", blatttext: "Für alle, die lieber auf Papier planen: Platz für Idee, Struktogramm und Testprotokoll.",
    start: "In zwei Tagen kommen Gäste in die Station. Jetzt fehlt nur noch etwas, das staunen lässt: dein eigenes Programm. Zwei Stunden hast du dafür.",
    schritte: [
      { art: "spiel", titel: "Such dir ein Projekt aus", min: 7, name: "pythia-projekt", wort: "Entscheide dich", zeichen: "ordnen", info: "Mehr Sterne heißt: mehr zu tüfteln. Ihr dürft allein oder zu zweit arbeiten. Zu zweit tippt mal die eine, mal der andere." },
      { art: "spiel", titel: "Eingabe, Verarbeitung, Ausgabe", min: 7, name: "pythia-mappe", wort: "Plane dein Programm", zeichen: "plan", info: "Halte fest, was dein Programm können soll. Tipp: Die Hilfe zeigt Beispiele für dein Projekt.", daten: { teil: "idee" } },
      { art: "planer", titel: "Dein Struktogramm", min: 12, wort: "Zeichne den Plan", zeichen: "plan", frei: true, speicher: "projekt", weiter: "projekt", mindestens: 3, muss: [], datei: () => PROJEKT_261.titel(),
        text: ["Zieh Bausteine in den Plan und beschrifte sie: Eingabe, Verarbeitung, Ausgabe. Das Extra kommt erst später.", "Der Knopf unten macht aus deinem Plan ein Python-Gerüst."],
        hilfe: ["Fang mit dem an, was als Erstes passiert. Meistens ist das eine Eingabe.", "Kommt irgendwo „solange“ oder „bis“ vor? Dann brauchst du eine Schleife. Kommt „wenn“ vor? Dann eine Verzweigung."],
      },
      { art: "python", titel: "Die erste Version", min: 14, frei: true, speicher: "projekt", datei: () => PROJEKT_261.titel(), stufen: [
        { text: ["Jetzt wird aus dem Plan ein Programm. Schreib immer nur ein paar Zeilen und starte dann sofort. So findest du Fehler, bevor sie sich verstecken.", "Unter dem Reiter <b>Plan</b> zeichnet Pythia mit: So sieht dein Programm als Struktogramm aus. Passt das zu deinem Plan?"],
          anfang: "",
          starthilfe: () => (PROJEKT_261.hier() || PROJEKTE_261.eigen).start,
          hilfe: ["Schreib zuerst nur die Eingabe und gib sie gleich wieder aus. Klappt das, kommt der nächste Schritt.", "Du kommst nicht in Gang? Hier ist ein Startprogramm für dein Projekt. Es läuft schon, kann aber noch nicht viel."],
        },
      ] },
      { art: "check", titel: "Halbzeit!", min: 3, wort: "Halbzeit",
        liste: ["Mein Projekt steht fest.", "Ich weiß, was eingegeben und was ausgegeben wird.", "Das Struktogramm ist fertig oder fast fertig.", "Die ersten Zeilen laufen ohne Fehler.", "Ich habe mein Programm als .py-Datei gespeichert, damit nächste Stunde nichts fehlt."],
        hilfe: ["Speichern: in der Werkstatt oben rechts das Zeichen mit dem Pfeil nach unten. Der Pfeil nach oben daneben öffnet die Datei wieder."],
      },
    ],
  },

  /* ================================================ 14 ================================================ */
  {
    titel: "Dein Projekt: fertig!", bild: "bilder/informatik/i261-14.svg", figur: FIG + "pythia-freut.svg", info: "Fertig programmieren, von anderen testen lassen, aufräumen, abgeben und vorführen",
    start: "Der große Tag! Heute Abend öffnet Schuppenglück wieder. Vorher bekommt dein Programm den letzten Schliff, und jemand anderes versucht, es kaputt zu machen.",
    schritte: [
      { art: "python", titel: "Weiterbauen", min: 14, frei: true, speicher: "projekt", datei: () => PROJEKT_261.titel(), stufen: [
        { text: ["Hier geht es weiter, wo du aufgehört hast. Ist das Programm nicht da? Öffne deine .py-Datei mit dem Pfeil nach oben, das Zeichen steht rechts über dem Editor.", "Bring zuerst alles zum Laufen, was im Plan steht. Danach ist Zeit für dein Extra."],
          anfang: "",
          starthilfe: () => (PROJEKT_261.hier() || PROJEKTE_261.eigen).start,
          hilfe: [() => `Ideen, wenn schon alles läuft: ${(PROJEKT_261.hier() || PROJEKTE_261.eigen).mehr.join(" ")}`, "Klemmt es? Setz einen Haltepunkt vor die schwierige Stelle und schau ins Gedächtnis. Notfalls gibt es hier noch einmal das Startprogramm."],
        },
      ] },
      { art: "spiel", titel: "Testen lassen", min: 8, name: "pythia-mappe", wort: "Zu zweit", zeichen: "team", info: "Tauscht die Plätze. Testet das Programm der anderen: normale Eingaben, Grenzfälle und Quatsch. Die Ergebnisse kommen in das Protokoll.", daten: { teil: "tests" } },
      { art: "check", titel: "Schöner Code", min: 5, wort: "Räum auf", info: "Geh mit dem Pfeil zurück zu deinem Programm und räum auf. Guter Code liest sich fast wie ein Text.",
        liste: ["Die Käfer aus dem Test sind behoben.", "Oben steht ein Kommentar: Was kann das Programm, wer hat es geschrieben?", "Die Variablen haben sprechende Namen, also gewicht statt x.", "Nichts steht doppelt da. Wiederholungen stecken in Schleifen oder Funktionen.", "Wer es benutzt, versteht ohne Hilfe, was einzugeben ist."],
        hilfe: ["Lass jemanden eine Zeile aus deinem Programm vorlesen. Versteht er oder sie, was gemeint ist?"],
      },
      { art: "spiel", titel: "Abgeben", min: 5, name: "pythia-mappe", wort: "Gib dein Projekt ab", zeichen: "mappe", info: "Idee, Plan, Programm und Tests kommen zusammen auf ein Blatt.", daten: { teil: "abgabe" } },
      { art: "auftrag", titel: "Vorhang auf!", min: 10, name: "Zeig dein Programm", zeichen: "team",
        liste: ["Startet eure Programme und legt die Tablets auf die Tische.", "Geht herum und probiert mindestens drei Programme aus.", "Sagt jedes Mal einen Satz, der mit „Mir gefällt …“ anfängt, und einen mit „Wie hast du …?“"],
      },
      { art: "aufgaben", titel: "Das große Schlangenquiz", zusatz: "Für Schnelle",
        aufgaben: [
          [`Was gibt ${c('print("7" * 3)')} aus?`, ["21", "*777", "eine Fehlermeldung"], "Ein Text mal 3 ergibt dreimal denselben Text."],
          [`Wie oft läuft ${c("for i in range(2, 11, 3):")}?`, "3", "i ist 2, 5 und 8. Die 11 kommt nicht mehr dran."],
          [`${c("x = 5")}, dann ${c("x = x + x")}. Was ist x?`, "10", "Rechts wird zuerst gerechnet: 5 + 5."],
          [`${c("17 % 5")}`, "2", "17 = 3 · 5 + 2, der Rest ist 2."],
          ["Welches Zeichen im Ablaufplan steht für eine Entscheidung?", ["Rechteck", "*Raute", "Kreis"], "Aus der Raute führen zwei Wege heraus: ja und nein."],
          [`Eine Funktion hat kein ${c("return")}. Was gibt sie zurück?`, ["0", "einen leeren Text", "*None, also nichts"], "Ohne return kommt None heraus."],
          [`${c("not (True and False)")}`, ["*True", "False"], "True and False ist False, und not dreht es um."],
        ],
      },
      { art: "lies", titel: "Wie geht es weiter?", zusatz: "Für Schnelle", figur: FIG + "ecki.svg",
        text: [
          "Du hast Lust auf mehr? Deine Programme laufen genauso im echten Python, nur Happs und Bärbels Terrarium gibt es dort nicht. Python ist kostenlos und kommt von <b>python.org</b>. Der Editor <b>IDLE</b> ist gleich dabei.",
          "In der <a href=\"pythonwerkstatt.html\">freien Python-Werkstatt</a> kannst du jederzeit ohne Aufgabe weiterbasteln und deine Programme speichern.",
          "Pythia freut sich. Ecki auch: Wo programmiert wird, gibt es Käfer.",
        ],
      },
    ],
  },
];
}

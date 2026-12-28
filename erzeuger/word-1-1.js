// Word-Dateien fuer Modul 1.1 (Ordner word). Aufruf: node erzeuger/word-1-1.js   Braucht das Paket docx.
const fs = require("fs");
const path = require("path");
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require("docx");
const ORDNER = path.join(__dirname, "..", "word");

// Absatz mit eigener Schrift, groesse in Punkt
const absatz = (text, { font = "Times New Roman", groesse = 11, fett = false, nach = 8 } = {}) =>
  new Paragraph({
    spacing: { after: nach * 20, line: 300 },
    children: [new TextRun({ text, font, size: groesse * 2, bold: fett })],
  });

async function datei(name, titel, inhalt, standard = {}) {
  const doc = new Document({
    title: titel,
    creator: "Lernwebseite Herr Berglehner",
    description: "Übungsdatei zu Modul 1.1 Texterfassung",
    styles: {
      default: {
        document: {
          run: { font: standard.font || "Times New Roman", size: (standard.groesse || 11) * 2, language: { value: "de-DE" } },
        },
      },
    },
    sections: [
      {
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1417, right: 1417, bottom: 1134, left: 1417 } } },
        children: inhalt,
      },
    ],
  });
  fs.writeFileSync(path.join(ORDNER, name + ".docx"), await Packer.toBuffer(doc));
}

const REGELN = [
  "Willkommen auf der Berghütte! Damit sich alle wohlfühlen, gibt es ein paar einfache Regeln.",
  "Stellt nasse Schuhe vor der Tür ab.",
  "Um 22 Uhr ist Ruhe im Schlafsaal.",
  "Nehmt euren Müll wieder mit ins Tal.",
  "Tragt euch ins Hüttenbuch ein, damit wir wissen, wer unterwegs ist.",
  "Füttert keine Murmeltiere, auch wenn sie sehr lieb schauen.",
  "Wer Hunger hat, klingelt an der Küche.",
  "Viel Spaß bei uns wünscht euch das Hüttenteam.",
];

(async () => {
  const k = { font: "Calibri", groesse: 11 };
  await datei(
    "huettenbuch",
    "Hüttenbuch",
    [
      absatz("Hüttenbuch", k),
      absatz(
        "Wir heißen Frieda und Karl und sind heute vom Basislager heraufgewandert. Karl hat unterwegs zwei Käsebrote gegessen. Am besten gefällt uns der Blick ins Tal.",
        k,
      ),
    ],
    k,
  );
  // Zwoelf Woerter kennt Word nicht, eines davon ist ein Name. Dazu drei Fehler, die Word nicht rot markiert.
  await datei(
    "karls-bericht",
    "Karls Bericht",
    [
      absatz("Unser Ausflug zum Wasserfall", { ...k, groesse: 16, fett: true }),
      absatz(
        "Am Samstag sidn Frieda und ich mit der Seilban hinaufgefahren. Die Fahrt dauerte zehn Minutten. Oben wehte ein starker Wnid. Zum Frühstück tranken wir heißen Tee aus einer Tasche.",
        k,
      ),
      absatz(
        "Dann liefen wir über eine grüne Wiehse. Das Rauschen wurde immer lauter. Der Wasserfall war riesig und sehr laud. Das Wasser viel zwanzig Meter in die Tiefe. In der Sonne sahen wir einen Reegenbogen.",
        k,
      ),
      absatz(
        "Am Ufer trafen wir einen Biiber. Er hieß Brumbolo und zeigte uns seine Buhrg. Zum Mittagessen gab es Baumrinnde mit Senf. Danach warren wir satt und müde. Um fünf Ohr kamen wir wieder an der Hütte an.",
        k,
      ),
      absatz("Karl", k),
    ],
    k,
  );
  const alt = { font: "Times New Roman", groesse: 10, nach: 4 };
  await datei("huettenregeln", "Hüttenregeln", [absatz("Hüttenregeln", alt), ...REGELN.map(t => absatz(t, alt))], alt);
  const neu = { font: "Arial", groesse: 14, nach: 10 };
  await datei(
    "huettenregeln-2",
    "Hüttenregeln",
    [absatz("Hüttenregeln", { font: "Georgia", groesse: 28, nach: 14 }), ...REGELN.map(t => absatz(t, neu))],
    neu,
  );
})();

/* Zu Modul 2.4.6 (Edi erfindet): für wen die Firmen arbeiten, Edis eigenes Produkt und die Bauhilfen für Onshape.

   KUNDSCHAFT  Kürzel: { n: Name, t: Thema, bild, farbe, ruf: Satz auf der Karte, nervt: [Beispiele], tipp: Maße zum Nachmessen }
               Das Kürzel steht in den Produktakten. Bitte nicht ändern, sonst fehlt dort die Kundschaft.
   KLEMMAST    Bauplan von Edis Sitzplatz: v1 bricht, v2 hält. Aufbau siehe js/modell/bauen.js
   BAUHILFEN   Grundformen zum Abwandeln: { n: Name, t: wofür, plan, schritte, anders: [Ideen] }
               schritte: [[Schritt im Bauplan, "ebene" | "form" | "mass" | "fertig", Text, Zahl der Maße], …] */
const KUNDSCHAFT = {
  kabel: {
    n: "Heinz",
    t: "Kabel und Technik",
    bild: "bilder/figuren/heinz.svg",
    farbe: "#f0567c",
    ruf: "Acht Arme, neun Kabel, ein Knoten!",
    nervt: ["Das Ladekabel rutscht hinter den Tisch.", "Kopfhörer liegen immer im Weg.", "Beim Filmeschauen kippt das Tablet um."],
    tipp: "Dicke der Tischplatte, Durchmesser vom Kabel, Größe vom Gerät",
  },
  tisch: {
    n: "Frieda",
    t: "Schreibtisch und Ordnung",
    bild: "bilder/figuren/frieda.svg",
    farbe: "#c9551a",
    ruf: "Wo ist mein Stift? Wo ist mein Radiergummi? Wo ist mein Tisch?",
    nervt: ["Stifte rollen vom Tisch.", "Büroklammern verschwinden spurlos.", "Das Buch klappt immer zu."],
    tipp: "Dicke der Stifte, Dicke vom Buch, Breite der Karten",
  },
  unterwegs: {
    n: "Karl",
    t: "Rucksack, Rad und Berge",
    bild: "bilder/figuren/karl.svg",
    farbe: "#a97a4f",
    ruf: "Am Gipfel ist wieder alles nass. Außer meinem Fell.",
    nervt: ["Der Rucksack liegt im Dreck.", "Handschuhe gehen einzeln verloren.", "Schlüssel klappern bei jedem Schritt."],
    tipp: "Durchmesser vom Fahrradlenker (oft 22 oder 32 mm, nachmessen!), Breite vom Gurt",
  },
  spiel: {
    n: "Rosi",
    t: "Spieleabend",
    bild: "bilder/figuren/rosi.svg",
    farbe: "#5f86a0",
    ruf: "Mit Flossen kann man keine Karten halten!",
    nervt: ["Würfel rollen unter das Sofa.", "Kleine Kinder können ihre Karten nicht halten.", "Eine Spielfigur fehlt."],
    tipp: "Größe der Karten, Kantenlänge vom Würfel, Feldgröße vom Spielbrett",
  },
  pflanzen: {
    n: "Gerda",
    t: "Pflanzen und Fensterbank",
    bild: "bilder/figuren/gerda.svg",
    farbe: "#e0a21b",
    ruf: "Wer hat hier Basilikum und wer Petersilie gesät?",
    nervt: ["Niemand weiß mehr, was in welchem Topf wächst.", "Die Tomate knickt um.", "Der Untersetzer passt nicht zum Topf."],
    tipp: "Durchmesser vom Topf, Dicke vom Stab, Dicke vom Topfrand",
  },
  tasten: {
    n: "Mauritz",
    t: "Fühlen statt sehen",
    bild: "bilder/figuren/mauritz.svg",
    farbe: "#6b6f86",
    ruf: "Ich sehe fast nichts. Aber ich fühle alles!",
    nervt: ["Zwei Schlüssel fühlen sich gleich an.", "Auf Dosen steht der Inhalt nur gedruckt.", "Spiele haben Farben statt Formen."],
    tipp: "Größe der Fingerkuppe, Höhe der Punkte (ab 0,6 mm spürt man sie gut)",
  },
  schule: {
    n: "GBR",
    t: "Unsere Schule",
    bild: "bilder/edi/schule.svg",
    farbe: "#3aa01e",
    ruf: "Bazar, Sommerfest, Fahrradwerkstatt: Irgendwo fehlt immer etwas.",
    nervt: ["Für den Weihnachtsbazar fehlt eine neue Idee.", "Am Zeichenbrett verschwinden die Stifte.", "Tablets stehen beim Zeichnen nie gut."],
    tipp: "Dicke vom Tablet, Dicke der Tischplatte, Dicke der Stifte",
  },
  eigen: {
    n: "Edi",
    t: "eigene Kundschaft",
    bild: "bilder/figuren/edi.svg",
    farbe: "#0d8fa8",
    ruf: "Oma, Trainerin, kleiner Bruder: Wen kennt ihr gut?",
    nervt: ["Fragt nach: Was nervt dich jeden Tag?", "Schaut zu: Wobei braucht jemand drei Hände?", "Eure Lehrkraft muss zustimmen."],
    tipp: "alles, was euer Produkt berührt",
  },
};

const KLEMMAST = (() => {
  const ring = { tu: "austragen", auf: "vorn", form: { kreis: [0, 0, 25.5] }, loch: { kreis: [0, 0, 21.5] }, tiefe: 20 };
  const offen = { tu: "austragen", auf: "vorn", form: { rechteck: [-15, -40, 15, 0] }, tiefe: 20, was: "weg" };
  const ast = { tu: "austragen", auf: "vorn", form: { rechteck: [0, 22.5, 78, 29.5], rund: 1.2 }, tiefe: 20 };
  const nase = { tu: "austragen", auf: "vorn", form: { rechteck: [72, 26, 78, 35], rund: 2.2 }, tiefe: 20 };
  const strebe = { tu: "austragen", auf: "vorn", form: { punkte: [[10, 23], [50, 23], [24.2, 8]] }, tiefe: 20 };
  const rillen = [30, 38, 46, 54, 62].map(x => ({ tu: "austragen", auf: "vorn", form: { rechteck: [x, 28.4, x + 3, 32] }, tiefe: 20, was: "weg" }));
  return { v1: [ring, ast, nase, offen], v2: [ring, ast, nase, strebe, offen, ...rillen] };
})();

const BAUHILFEN = [
  {
    n: "Klammer",
    t: "hält sich an einer Kante fest",
    plan: [
      {
        tu: "austragen",
        auf: "vorn",
        form: { punkte: [[0, 0], [36, 0], [36, 4], [4, 4], [4, 29.5], [28, 29.5], [28, 33.5], [0, 33.5]] },
        tiefe: 20,
        mass: [[[0, 0], [36, 0], [0, -9], "36"], [[4, 4], [4, 29.5], [12, 0], "#platte"], [[0, 0], [4, 0], [0, 42], "#wand"]],
      },
      {
        tu: "austragen",
        auf: "vorn",
        form: { rechteck: [-12, 11, 0, 23], rund: 3 },
        tiefe: 20,
        mass: [[[-12, 11], [-12, 23], [-8, 0], "12"]],
      },
      {
        tu: "austragen",
        auf: "vorn",
        form: [{ kreis: [-6, 17, 2.4] }, { rechteck: [-14, 16, -6, 18] }],
        tiefe: 20,
        was: "weg",
        mass: [[[-8.4, 17], [-3.6, 17], [0, 14], "#kabel"]],
      },
    ],
    schritte: [
      [0, "ebene", "Leg zuerst zwei Variablen an: <b>platte</b> (Dicke der Tischplatte plus 0,5 mm) und <b>wand</b> (4 mm). Dann eine Skizze auf <b>Front</b>."],
      [0, "form", "Zeichne mit {Linie} einmal außen herum ein eckiges C."],
      [0, "mass", "Bemaße es. Bei der Öffnung tippst du <b>#platte</b>, bei den Wänden <b>#wand</b>. Alles schwarz?"],
      [0, "fertig", "{Linear austragen}, 20 mm. Die Klammer sitzt."],
      [1, "mass", "Neue Skizze auf derselben Fläche: ein Klotz am Rücken der Klammer. Hier kommt gleich das Kabel durch."],
      [1, "fertig", "Austragen, wieder 20 mm, <b>Hinzufügen</b>."],
      [2, "mass", "Ein Kreis für das Kabel und ein schmaler Schlitz nach außen, damit man es einklicken kann."],
      [2, "fertig", "Austragen mit <b>Entfernen</b>. Zum Schluss alle äußeren Kanten verrunden."],
    ],
    anders: ["Haken statt Kabelschlitz: Taschenhaken", "breiter bauen: hält ein Lineal", "am Fahrradlenker: runde Öffnung statt eckiger"],
  },
  {
    n: "Haken",
    t: "etwas aufhängen",
    plan: [
      { tu: "austragen", auf: "vorn", form: { rechteck: [0, 8, 5, 60], rund: 1 }, tiefe: 16, mass: [[[0, 8], [0, 60], [-9, 0], "52"], [[0, 60], [5, 60], [0, 7], "5"]] },
      { tu: "austragen", auf: "vorn", form: { kreis: [16, 10, 16] }, loch: { kreis: [16, 10, 11] }, tiefe: 16, mass: [[[5, 10], [27, 10], [0, 26], "Ø 22"]] },
      { tu: "austragen", auf: "vorn", form: { rechteck: [5.2, 12, 40, 40] }, tiefe: 16, was: "weg", mass: [] },
    ],
    schritte: [
      [0, "mass", "Skizze auf <b>Front</b>: ein schmales Rechteck, 5 mm dick. Das ist der Rücken."],
      [0, "fertig", "{Linear austragen}, 16 mm. Breit genug, damit nichts abknickt."],
      [1, "mass", "Zwei Kreise um denselben Mittelpunkt. Der innere richtet sich nach dem, was am Haken hängt."],
      [1, "fertig", "Austragen, <b>Hinzufügen</b>. Jetzt ist es noch ein Ring."],
      [2, "form", "Ein Rechteck über die obere Hälfte rechts vom Rücken."],
      [2, "fertig", "<b>Entfernen</b>, durch alles hindurch. Aus dem Ring wird ein Haken."],
    ],
    anders: ["oben eine Klammer dran: Haken für die Tischkante", "zwei Haken nebeneinander: für zwei Jacken", "zum Drucken flach hinlegen, dann hält er viel mehr"],
  },
  {
    n: "Ständer",
    t: "etwas schräg aufstellen",
    plan: [
      {
        tu: "austragen",
        auf: "vorn",
        form: { punkte: [[0, 0], [66, 0], [66, 15], [61, 15], [61, 5], [39, 5], [20, 56], [14.5, 54], [33, 5], [0, 5]] },
        tiefe: 55,
        mass: [[[0, 0], [66, 0], [0, -9], "66"], [[39, 5], [61, 5], [0, 22], "#geraet"], [[66, 0], [66, 15], [8, 0], "15"]],
      },
    ],
    schritte: [
      [0, "ebene", "Miss zuerst dein Gerät mit Hülle. Leg die Variable <b>geraet</b> an. Die Skizze kommt auf <b>Front</b>."],
      [0, "form", "Zeichne den Ständer von der Seite: Boden, vorne eine kleine Stufe, hinten eine schräge Lehne."],
      [0, "mass", "Bemaße Boden, Stufe und Platz für das Gerät. Die Lehne steht etwa 70° schräg."],
      [0, "fertig", "{Linear austragen}, 55 mm. Ein einziger Schritt!"],
    ],
    anders: ["vorne einen Schlitz für das Ladekabel entfernen", "schmaler: hält eine Spielkarte oder ein Rezept", "Löcher in die Lehne: spart Material"],
  },
  {
    n: "Becher",
    t: "etwas hineinstellen",
    plan: [
      { tu: "austragen", auf: "oben", form: { vieleck: [0, 0, 30, 6, 0] }, tiefe: 55, mass: [[[-30, 0], [30, 0], [0, -34], "60"]] },
      { tu: "austragen", auf: "oben", ab: 3, form: { vieleck: [0, 0, 27.4, 6, 0] }, tiefe: 60, was: "weg", mass: [[[-27.4, 0], [27.4, 0], [0, 34], "innen"]] },
    ],
    schritte: [
      [0, "mass", "Skizze auf <b>Top</b>: ein {Vieleck} mit sechs Ecken. Rund geht auch."],
      [0, "fertig", "{Linear austragen}, 55 mm hoch."],
      [1, "fertig", "Feature <b>Wandung</b>: Klick auf die obere Fläche und gib 2,5 mm ein. Schon ist er hohl."],
    ],
    anders: ["Trennwand hinein: Platz für zwei Sorten", "flacher und breiter: Schale für Würfel", "Deckel dazu: innen 0,3 mm Luft lassen"],
  },
  {
    n: "Drehteil",
    t: "alles, was rund ist",
    plan: [
      {
        tu: "rotieren",
        auf: "vorn",
        form: { punkte: [[0, 0], [14, 0], [14, 5], [8, 10], [5, 24.6], [9, 29], [9, 31], [5, 32.6], [9, 37], [9, 43], [5, 47], [0, 48]] },
        winkel: 360,
        mass: [[[0, 0], [0, 48], [-8, 0], "48"], [[0, 0], [14, 0], [0, -8], "14"]],
      },
    ],
    schritte: [
      [0, "ebene", "Skizze auf <b>Front</b>."],
      [0, "form", "Zeichne nur die <b>halbe</b> Figur. Die gerade Kante liegt auf der senkrechten Achse."],
      [0, "mass", "Höhe und Fuß bemaßen. Unten breit genug, sonst kippt sie um."],
      [0, "fertig", "{Rotieren}: Klick auf das Profil und auf die gerade Kante als Achse."],
    ],
    anders: ["Kreisel mit Spitze unten", "Griff mit Loch für eine Schraube", "Spielfigur mit eigenem Hut"],
  },
  {
    n: "Schild",
    t: "beschriften und markieren",
    plan: [
      { tu: "austragen", auf: "oben", form: { rechteck: [0, 0, 70, 28], rund: 5 }, tiefe: 3, mass: [[[0, 0], [70, 0], [0, -8], "70"], [[70, 0], [70, 28], [8, 0], "28"]] },
      { tu: "austragen", auf: "oben", form: { kreis: [8, 14, 3] }, tiefe: 3, was: "weg", mass: [[[5, 14], [11, 14], [0, 19], "6"]] },
      { tu: "austragen", auf: "oben", ab: 3, form: { punkte: [[22, 6], [42, 6], [32, 23]] }, tiefe: 1.2, mass: [] },
      { tu: "austragen", auf: "oben", ab: 3, form: { rechteck: [48, 7, 62, 21] }, tiefe: 1.2, mass: [] },
    ],
    schritte: [
      [0, "mass", "Skizze auf <b>Top</b>: ein Rechteck. Die Ecken rundest du in der Skizze oder später mit {Verrundung}."],
      [0, "fertig", "{Linear austragen}, 3 mm."],
      [1, "fertig", "Ein Loch zum Aufhängen: Kreis zeichnen, austragen, <b>Entfernen</b>."],
      [2, "form", "Neue Skizze <b>auf der Oberseite</b>: dein Zeichen oder {Text}. Linien mindestens 1 mm breit."],
      [2, "fertig", "1,2 mm austragen, <b>Hinzufügen</b>. Das fühlt man sogar mit geschlossenen Augen."],
    ],
    anders: ["unten eine Spitze dran: Pflanzenschild", "hinten eine Klammer dran: Buchzeichen", "Zeichen als eigenes Teil austragen: Druck in zwei Farben"],
  },
];

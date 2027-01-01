/* Word-Check, zweiter Teil: Regeln für Modul 2.1.1 (Tabstopps, Spalten, Umbrüche, Listen, Felder, Briefe nach DIN 5008).
   Die Regeln für Zeichen, Absätze, Tabellen und Bilder stehen in pruefen.js. Dort steht auch, wie das Ganze funktioniert.

   Der Briefaufbau folgt dem Merkblatt von Herrn Berglehner: Absender in der Kopfzeile, Anschriftfeld mit elf Zeilen
   (Rücksendeangabe in Zeile 5, Anschrift ab Zeile 6), Datum rechtsbündig in Zeile 14, vor und nach dem Betreff zwei leere
   Zeilen, nach der Anrede und vor dem Gruß eine, für die Unterschrift drei. */
{
  const { glatt, kurz, zahl, KOMMA, LEER, suche, fehlt, erste, liste, sichtbar, alleAbsaetze } =
    WORDCHECK.hilfen;
  const TABS = "{Start > Absatz > Tabstopps}";
  const ART = { links: "links", rechts: "rechts", mitte: "zentriert", dezimal: "dezimal" };
  const cm = n => `${KOMMA(Math.round(n * 10) / 10)} cm`;
  const nah = (a, b, tol = 0.25) => Math.abs(a - b) <= tol;

  /* ---------- Tabstopps ---------- */
  // Hat dieser Absatz genau die gewünschten Tabstopps? Sonst ein Hinweis
  const tabstopps = (a, soll) => {
    const wo = kurz(a.text.replace(/\t/g, " "));
    if (!a.text.includes("\t"))
      return `${wo}: Hier fehlt der Tabulator. Klicke zwischen Text und Zahl und drücke die Tab-Taste.`;
    if (/ {3,}/.test(a.text)) return `${wo}: Hier stehen noch viele Leerzeichen. Lösche sie.`;
    for (const s of soll) {
      const t = a.tabs.find(t => nah(t.pos, s.bei));
      if (!t)
        return a.tabs.length
          ? `${wo}: Der Tabstopp steht bei ${a.tabs.map(t => cm(t.pos)).join(" und ")}. Er soll bei ${cm(s.bei)} stehen.`
          : `${wo}: Hier ist noch kein Tabstopp gesetzt. Markiere die Zeile und öffne ${TABS}.`;
      if (s.art && t.art != s.art)
        return `${wo}: Der Tabstopp bei ${cm(s.bei)} ist ${ART[t.art]} ausgerichtet. Nimm „${ART[s.art][0].toUpperCase() + ART[s.art].slice(1)}“.`;
      if (s.fuell && !t.fuell)
        return `${wo}: Die Punkte fehlen noch. Wähle bei ${TABS} ein Füllzeichen und klicke auf „Festlegen“.`;
    }
    const mehr = a.tabs.find(t => !soll.some(s => nah(t.pos, s.bei)));
    return (
      !mehr ||
      `${wo}: Bei ${cm(mehr.pos)} steht ein Tabstopp zu viel. Zieh ihn im Lineal nach unten weg oder lösche ihn bei ${TABS}.`
    );
  };

  /* ---------- Umbrüche ---------- */
  const UMBRUCH = {
    seite: ["ein Seitenumbruch", "Strg + Enter"],
    spalte: ["ein Spaltenumbruch", "{Layout > Umbrüche > Spalte}"],
    abschnitt: ["ein Abschnittsumbruch", "{Layout > Umbrüche > Nächste Seite}"],
  };
  const ueberschrift = (d, w) => d.absaetze.find(a => glatt(a.text) == glatt(w)) || suche(d, w);

  /* ---------- Briefe ---------- */
  const MONAT =
    "Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Jan\\.|Feb\\.|Aug\\.|Sept\\.|Okt\\.|Nov\\.|Dez\\.";
  // Allein in einer Zeile, davor darf der Ort mit Komma stehen: „München, 10. Mai 2027“
  const DATUM = new RegExp(
    `^([A-ZÄÖÜ][^\\d,]*, ?(den |am )?)?(\\d{1,2}\\. ?(${MONAT}) ?\\d{4}|\\d{2}\\.\\d{2}\\.\\d{4}|\\d{4}-\\d{2}-\\d{2})$`,
  );
  const ORT = /^(\d{5}) \S/;
  const ANREDE = /^(Sehr geehrte|Guten Tag|Liebe)/;
  const GRUSS = /^(Mit freundlichen Gr|Freundliche Gr|Mit besten Gr|Beste Gr|Viele Gr)/;
  // Diese Wörter sind keine Nomen. Nach dem Komma der Anrede schreibt man sie klein
  const KLEIN = new Set(
    "ich in im mit hiermit am an auf wir mein meine meinen meiner seit bei durch vielen danke heute gestern vor nach wie als da weil leider gerne gern nun bitte für über von zu zum zur aus es das die der den dem ein eine einen diese dieser dieses unser unsere".split(
      " ",
    ),
  );
  // Zerlegt einen Brief in Zeilen. Umschalt + Enter zählt auch als neue Zeile. Gezählt wird ab 0
  function brief(d) {
    const Z = d.absaetze.flatMap(a =>
      a.text.split("\n").map(t => ({ t: t.replace(LEER, " ").replace(/\s+/g, " ").trim(), a })),
    );
    const voll = (von, schritt) => {
      let i = von;
      while (Z[i] && !Z[i].t) i += schritt;
      return Z[i] ? i : -1;
    };
    const anrede = Z.findIndex(z => ANREDE.test(z.t));
    const gruss = Z.findIndex((z, i) => i > anrede && GRUSS.test(z.t));
    const betreff = anrede > 0 ? voll(anrede - 1, -1) : -1;
    const datum = Z.findIndex((z, i) => (anrede < 0 || i < anrede) && DATUM.test(z.t));
    const ort = Z.findIndex(z => ORT.test(z.t));
    const anlage = Z.findIndex((z, i) => i > gruss && /^Anlagen?:?$/.test(z.t));
    const leerVor = i => {
      let n = 0;
      while (i - n - 1 >= 0 && !Z[i - n - 1].t) n++;
      return n;
    };
    return { Z, anrede, gruss, betreff, datum, ort, anlage, leerVor, voll };
  }
  const leere = n =>
    n == 1
      ? "eine leere Zeile"
      : n
        ? `${["", "", "zwei", "drei", "vier"][n] || n} leere Zeilen`
        : "keine leeren Zeilen";
  const abstand = (b, i, soll, wo) => {
    const n = b.leerVor(i);
    return (
      n == soll ||
      `Vor ${wo} ${n == 1 ? "steht" : "stehen"} ${leere(n)}. Es ${soll == 1 ? "soll eine" : `sollen ${["", "", "zwei", "drei"][soll]}`} sein.`
    );
  };
  const fett = a => sichtbar(a).every(z => z.fett);

  const BRIEF = {
    // Absender in der Kopfzeile: Name, Straße, Ort
    absender(b, d) {
      const P = d.kopf.absaetze.flatMap(a => a.text.split("\n")).filter(t => t.trim());
      if (!P.length)
        return "In der Kopfzeile steht noch nichts. Doppelklick ganz oben auf die Seite, dann Strg + V.";
      if (/Vorname Name|Straße Hausnummer/.test(P.join(" ")))
        return "In der Kopfzeile stehen noch die Wörter aus der Vorlage. Schreib dort die richtigen Angaben hin.";
      if (!P.some(t => /\d{5} /.test(t.replace(LEER, " "))))
        return "In der Kopfzeile fehlt deine Postleitzahl mit dem Ort.";
      return P.length >= 3 || "Schreib Name, Straße und Ort in der Kopfzeile untereinander.";
    },

    // Elf Zeilen: Rücksendeangabe in Zeile 5, Anschrift ab Zeile 6
    anschrift(b) {
      const { Z, ort } = b;
      const erste = b.voll(0, 1);
      if (erste < 0) return "Im Brief steht noch nichts.";
      if (ort < 0) return "In der Anschrift fehlt eine Zeile mit Postleitzahl und Ort.";
      const rueck = Z.findIndex((z, i) => i < ort && /\d{5}/.test(z.t) && z.t.includes(","));
      if (rueck < 0)
        return "In Zeile 5 fehlt noch die Rücksendeangabe: dein Name, deine Straße und dein Ort in einer Zeile, mit Kommas getrennt.";
      if (rueck != 4)
        return `Die Rücksendeangabe steht in Zeile ${rueck + 1}. Sie gehört in Zeile 5. Zähl die Absatzmarken ¶.`;
      if (Math.max(...sichtbar(Z[rueck].a).map(z => z.groesse)) > 8.5)
        return "Die Rücksendeangabe soll klein sein: 8 Punkt.";
      if (!Z[5]?.t) return "Die Anschrift beginnt in Zeile 6, direkt unter der Rücksendeangabe.";
      const luecke = Z.slice(5, ort).findIndex(z => !z.t);
      if (luecke >= 0)
        return "In der Anschrift ist eine leere Zeile. Lösche sie, leere Zeilen kommen erst danach.";
      return ort >= 7 || "In der Anschrift fehlt noch etwas: Name, Straße mit Hausnummer, Ort.";
    },

    // Zeile 14, rechtsbündig
    datum(b) {
      const { Z, datum } = b;
      if (datum < 0)
        return "Ich finde das Datum nicht. Es steht allein in einer Zeile, zum Beispiel 10. Mai 2027.";
      if (Z[datum].a.ausrichtung != "rechts") return "Das Datum soll rechtsbündig stehen: Strg + R";
      return (
        datum == 13 ||
        `Das Datum steht in Zeile ${datum + 1}. Es gehört in Zeile 14. Zähl die Absatzmarken ¶.`
      );
    },

    // zwei leere Zeilen davor und danach, fett, ohne Punkt. Im Geschäftsbrief steht das Datum im Infoblock, dann zählt
    // nur der Abstand danach
    betreff(b) {
      const { Z, betreff, anrede, datum } = b;
      if (anrede < 0) return "Ich finde keine Anrede. Sie beginnt mit „Sehr geehrte …“.";
      if (betreff < 0 || betreff == datum)
        return "Der Betreff fehlt noch. Er steht zwischen Datum und Anrede.";
      const t = Z[betreff].t;
      if (/^(Betreff|Betr\.)/.test(t))
        return "Das Wort „Betreff“ schreibt man nicht dazu. Nenn gleich das Thema.";
      if (/\.$/.test(t)) return "Am Ende des Betreffs steht kein Punkt.";
      if (!fett(Z[betreff].a)) return "Der Betreff soll fett sein: Strg + Umschalt + F";
      const vor = datum < 0 || abstand(b, betreff, 2, "dem Betreff");
      return vor === true ? abstand(b, anrede, 2, "der Anrede") : vor;
    },

    // Komma, eine leere Zeile, dann klein weiter
    anrede(b) {
      const { Z, anrede } = b;
      if (anrede < 0) return "Ich finde keine Anrede. Sie beginnt mit „Sehr geehrte …“.";
      if (!/,$/.test(Z[anrede].t)) return "Nach der Anrede steht ein Komma.";
      const text = b.voll(anrede + 1, 1);
      if (text < 0) return "Nach der Anrede fehlt noch der Text.";
      const e = abstand(b, text, 1, "dem Brieftext");
      if (e !== true) return e;
      const wort = Z[text].t.match(/^[A-ZÄÖÜ][a-zäöüß]*/)?.[0];
      return (
        !wort ||
        !KLEIN.has(wort.toLowerCase()) ||
        `Nach dem Komma geht es klein weiter: „${wort.toLowerCase()} …“`
      );
    },

    // eine leere Zeile davor, kein Komma, drei leere Zeilen für die Unterschrift. Dazwischen darf die Firma stehen
    gruss(b) {
      const { Z, gruss } = b;
      if (gruss < 0) return "Ich finde den Gruß nicht. Er heißt „Mit freundlichen Grüßen“.";
      if (/[,.!]$/.test(Z[gruss].t)) return "Nach „Mit freundlichen Grüßen“ steht kein Satzzeichen.";
      const e = abstand(b, gruss, 1, "dem Gruß");
      if (e !== true) return e;
      let name = b.voll(gruss + 1, 1);
      if (name < 0) return "Unter dem Gruß fehlt noch der Name.";
      if (b.leerVor(name) == 1 && b.voll(name + 1, 1) > 0 && !/^Anlage/.test(Z[b.voll(name + 1, 1)].t))
        name = b.voll(name + 1, 1);
      const n = b.leerVor(name);
      return (
        n == 3 ||
        `Für die Unterschrift brauchst du drei leere Zeilen über dem Namen. Du hast ${n == 1 ? "eine" : n || "keine"}.`
      );
    },

    anlage(b) {
      const { Z, anlage } = b;
      if (anlage < 0) return "Unter dem Namen fehlt noch „Anlage“ oder „Anlagen“ in einer eigenen Zeile.";
      if (!fett(Z[anlage].a)) return "Das Wort „Anlage“ soll fett sein.";
      if (!b.leerVor(anlage)) return "Zwischen Name und „Anlage“ gehört mindestens eine leere Zeile.";
      return b.voll(anlage + 1, 1) > 0 || "Schreib unter „Anlage“, was du mitschickst.";
    },
  };

  Object.assign(WORDCHECK.REGELN, {
    // tabs: [["Vanille", [{ bei: 14, art: "dezimal", fuell: true }]], …]    der Absatz hat genau diese Tabstopps
    tabs: (d, w) =>
      erste(liste(w), ([wo, soll]) => {
        const a = suche(d, wo);
        return a ? tabstopps(a, soll) : fehlt(wo);
      }),

    // tabReihe: { soll: [{ bei: 14, art: "dezimal", fuell: true }], n: 7, was: "Sorten" }   mindestens sieben solche Zeilen
    tabReihe: (d, { soll, n, was = "Zeilen" }) => {
      const P = d.absaetze.filter(a => a.text.includes("\t"));
      const gut = P.filter(a => tabstopps(a, soll) === true);
      if (gut.length >= n) return true;
      const fast = P.filter(a => !gut.includes(a)).find(a => a.tabs.some(t => nah(t.pos, soll[0].bei, 3)));
      return `Ich finde ${gut.length} von ${n} ${was} mit dem richtigen Tabstopp.${fast ? ` Schau dir ${kurz(fast.text.replace(/\t/g, " "))} an.` : ""}`;
    },

    // ohneLuecken: true       niemand schiebt Text mit Leerzeichen zurecht. "vorn" sieht nur auf den Anfang der Absätze
    ohneLuecken: (d, wo) => {
      const A = alleAbsaetze(d).filter(a => a.text.trim());
      const vorn = A.find(a => /^[ \u00a0]/.test(a.text));
      if (vorn) return `Vor ${kurz(vorn.text)} stehen noch Leerzeichen. Lösche sie.`;
      if (wo == "vorn") return true;
      const innen = A.find(a => / {2,}\S/.test(a.text));
      if (!innen) return true;
      const davor = innen.text
        .slice(0, innen.text.search(/ {2,}\S/))
        .split(" ")
        .pop();
      return `Nach „${davor}“ stehen mehrere Leerzeichen hintereinander. Mit Strg + H ersetzt du sie überall.`;
    },

    // blatt: { quer: true, oben: 1, unten: 1, links: 1, rechts: 1 }    Ausrichtung und Seitenränder in cm
    blatt: (d, w) => {
      const s = d.seite;
      if (w.quer !== undefined && s.quer != w.quer)
        return w.quer
          ? "Die Seite steht noch hochkant. {Layout > Ausrichtung > Querformat}"
          : "Die Seite liegt quer. {Layout > Ausrichtung > Hochformat}";
      const R = ["oben", "unten", "links", "rechts"].filter(
        k => w[k] !== undefined && !nah(s[k], w[k], 0.12),
      );
      return (
        !R.length ||
        `Der Rand ${R[0]} ist ${cm(s[R[0]])}. Er soll ${cm(w[R[0]])} sein. {Layout > Seitenränder > Benutzerdefinierte Seitenränder}`
      );
    },

    // spalten: { zahl: 3, abstand: 2, linie: true }
    spalten: (d, w) => {
      const s = d.seite;
      if (d.abschnitte.length > 1 && d.abschnitte.some(x => x.spalten == w.zahl) && s.spalten != w.zahl)
        return `Nur ein Teil des Textes hat ${w.zahl} Spalten. Nimm das mit Strg + Z zurück und klicke nur in den Text, ohne etwas zu markieren.`;
      if (s.spalten != w.zahl)
        return `Dein Text hat ${zahl(s.spalten, "Spalte", "Spalten")}, es sollen ${w.zahl} sein. {Layout > Spalten > Weitere Spalten}`;
      if (w.abstand && !nah(s.abstand, w.abstand, 0.12))
        return `Zwischen den Spalten sind ${cm(s.abstand)}. Es sollen ${cm(w.abstand)} sein. {Layout > Spalten > Weitere Spalten}`;
      return !w.linie || s.linie || "Die Zwischenlinie fehlt noch. {Layout > Spalten > Weitere Spalten}";
    },

    // umbruch: [["Unsere Sorten", "spalte"], …]   direkt vor dieser Überschrift steht so ein Umbruch. "spalte|seite" = egal
    umbruch: (d, w) =>
      erste(liste(w), ([wo, art]) => {
        const a = ueberschrift(d, wo);
        if (!a) return fehlt(wo);
        const A = art.split("|");
        if (A.some(x => a.davor.includes(x))) return true;
        const i = d.absaetze.indexOf(a);
        if (d.absaetze[i - 1]?.leer && d.absaetze[i - 2]?.leer)
          return `Vor ${kurz(wo)} stehen leere Absätze. Lösche sie. Dort gehört ${UMBRUCH[A[0]][0]} hin: ${UMBRUCH[A[0]][1]}`;
        return `Vor ${kurz(wo)} fehlt ${UMBRUCH[A[0]][0]}. Klicke direkt davor: ${UMBRUCH[A[0]][1]}`;
      }),

    // textfelder: 2            mindestens so viele Textfelder mit Text
    textfelder: (d, n) => {
      const F = d.formen.filter(f => f.text);
      return (
        F.length >= n ||
        `Ich finde ${zahl(F.length, "Textfeld", "Textfelder")} mit Text, es ${n == 1 ? "soll eines" : `sollen ${n}`} sein. {Einfügen > Textfeld}`
      );
    },

    // ebenen: [["Milcheis", 1, "punkt"], ["Vanille", 2, "punkt"]]
    ebenen: (d, w) =>
      erste(liste(w), ([wo, n, art]) => {
        const a = suche(d, wo);
        if (!a) return fehlt(wo);
        if (a.liste != art)
          return `${kurz(a.text)}: Hier fehlt ${art == "punkt" ? "das Aufzählungszeichen" : "die Nummer"}. {Start > ${art == "punkt" ? "Aufzählungszeichen" : "Nummerierung"}}`;
        if (a.ebene == n) return true;
        return a.ebene < n
          ? `${kurz(a.text)} soll eine Ebene tiefer stehen. Klicke an den Anfang der Zeile und drücke Tab.`
          : `${kurz(a.text)} steht zu tief. Klicke an den Anfang der Zeile und drücke Umschalt + Tab.`;
      }),

    // nummer: [["Stell die Eismaschine aus", 1]]   Word schreibt diese Zahl davor
    nummer: (d, w) =>
      erste(liste(w), ([wo, n]) => {
        const a = suche(d, wo);
        if (!a) return fehlt(wo);
        if (a.liste != "nummer") return `${kurz(a.text)}: Hier fehlt die Nummer. {Start > Nummerierung}`;
        return (
          a.nummer == n ||
          `${kurz(a.text)} hat die Nummer ${a.nummer}, es soll ${n} sein. Klicke mit rechts auf die Zahl und wähle „Neu beginnen mit ${n}“.`
        );
      }),

    // feld: [["fuss", "PAGE", "Hinweis"], ["kopf", "DATE|TIME", "Hinweis"]]    Word setzt den Wert selbst ein
    feld: (d, w) =>
      erste(liste(w), ([wo, art, rat]) => {
        const t = wo == "text" ? d.absaetze.map(a => a.felder).join(" ") : d[wo].felder;
        return new RegExp(`\\b(${art})\\b`).test(t) || rat;
      }),

    // ohneAbstand: true        alle Absätze haben die Formatvorlage „Kein Leerraum“ oder dieselben Werte
    ohneAbstand: d => {
      const a = d.absaetze.find(a => a.vor > 0.5 || a.nach > 0.5 || a.zeileFest || !nah(a.zeile, 1, 0.02));
      return (
        !a ||
        `${a.leer ? "Ein leerer Absatz" : kurz(a.text)} hat noch Abstand. Markiere alles mit Strg + A und wähle {Start > Kein Leerraum}.`
      );
    },

    // einheitlich: { schrift: ["Arial", "Times New Roman"], groesse: [11, 12] }   gilt für den ganzen Text, klein darf nur
    // die Rücksendeangabe sein
    einheitlich: (d, w) => {
      const A = [...d.absaetze, ...d.kopf.absaetze].filter(a => a.text.trim());
      const S = [...new Set(A.flatMap(a => sichtbar(a).map(z => z.schrift)))];
      if (w.schrift) {
        const falsch = S.find(s => !w.schrift.includes(s));
        if (falsch) {
          const a = A.find(a => sichtbar(a).some(z => z.schrift == falsch));
          return `${kurz(a.text)} hat die Schriftart ${falsch}. Nimm ${w.schrift.join(" oder ")}${d.kopf.absaetze.includes(a) ? ". Die Kopfzeile musst du extra markieren" : ""}.`;
        }
      }
      if (S.length > 1) return `Ich finde ${S.length} Schriftarten: ${S.join(", ")}. Nimm eine für alles.`;
      if (!w.groesse) return true;
      const a = A.find(a =>
        sichtbar(a).some(z => (z.groesse < w.groesse[0] && z.groesse > 8.5) || z.groesse > w.groesse[1]),
      );
      return (
        !a || `${kurz(a.text)}: Die Schrift soll ${[...new Set(w.groesse)].join(" bis ")} Punkt groß sein.`
      );
    },

    // nichtImText: ["Telefon"]     steht jetzt in der Kopfzeile und nicht mehr im Brief
    nichtImText: (d, W) =>
      erste(W, w => {
        const a = d.absaetze.find(a => glatt(a.text).startsWith(glatt(w)));
        return (
          !a ||
          `${kurz(a.text)} steht noch im Text. Schneide den Absender mit Strg + X aus und füge ihn in die Kopfzeile ein.`
        );
      }),

    // brief: ["absender", "anschrift", "datum", "betreff", "anrede", "gruss", "anlage"]
    brief: (d, W) => {
      const b = brief(d);
      return erste([].concat(W), w => BRIEF[w](b, d));
    },

    // briefzeile: [[6, "Georg-Büchner-Realschule", "Hinweis"]]    das steht in Zeile 6 des Briefs
    briefzeile: (d, w) => {
      const { Z } = brief(d);
      return erste(liste(w), ([n, t, rat]) => {
        if (glatt(Z[n - 1]?.t || "").includes(glatt(t))) return true;
        const i = Z.findIndex(z => glatt(z.t) == glatt(t));
        return i >= 0
          ? `${kurz(t)} steht in Zeile ${i + 1}, es gehört in Zeile ${n}. Zähl die Absatzmarken ¶.`
          : rat || `In Zeile ${n} soll ${kurz(t)} stehen.`;
      });
    },

    // imTextfeld: [["Ihre Nachricht vom", "31.05.2027"]]    in einem Textfeld steht das eine hinter dem anderen
    imTextfeld: (d, w) =>
      erste(liste(w), ([wo, t]) => {
        const a = d.formen.flatMap(f => f.absaetze).find(a => glatt(a.text).startsWith(glatt(wo)));
        if (!a) return `Im Textfeld fehlt die Zeile ${kurz(wo)}.`;
        return a.text.replace(LEER, " ").includes(t) || `Im Textfeld soll hinter ${kurz(wo)} „${t}“ stehen.`;
      }),

    // brieftext: { anschlaege: 400, absaetze: 2, muss: [["\\bbis\\b", "Hinweis"]] }    zwischen Anrede und Gruß
    brieftext: (d, w) => {
      const b = brief(d);
      if (b.anrede < 0 || b.gruss < 0)
        return "Ich suche den Text zwischen Anrede und Gruß. Eines davon fehlt noch.";
      const P = b.Z.slice(b.anrede + 1, b.gruss);
      const V = P.filter(z => z.t);
      const n = BEWERTEN.anschlaege(BEWERTEN.tippbar(V.map(z => z.t).join("\n")));
      if (n < w.anschlaege) return `Dein Brieftext hat ${n} Anschläge. Schreib mindestens ${w.anschlaege}.`;
      if (V.length < (w.absaetze || 1))
        return `Gliedere den Text in mindestens ${w.absaetze} Absätze, dazwischen eine leere Zeile.`;
      if (V.length > 1 && !P.slice(1, -1).some(z => !z.t))
        return "Zwischen den Absätzen fehlt noch eine leere Zeile.";
      const t = V.map(z => z.t).join(" ");
      return erste(w.muss || [], ([r, rat]) => new RegExp(r, "i").test(t) || rat);
    },

    // betreffMit: [["Bewerbung", "Hinweis"]]    das kommt im Betreff vor
    betreffMit: (d, w) => {
      const b = brief(d);
      if (b.betreff < 0) return "Ich finde den Betreff nicht. Er steht vor der Anrede.";
      return erste(liste(w), ([r, rat]) => new RegExp(r, "i").test(b.Z[b.betreff].t) || rat);
    },

    // abschnitte: 2            so viele Abschnitte hat das Dokument mindestens
    abschnitte: (d, n) =>
      d.abschnitte.length >= n ||
      "Ich finde noch keinen Abschnittsumbruch. {Layout > Umbrüche > Nächste Seite}, in der unteren Hälfte der Liste",

    // haengend: { cm: 5, n: 8 }     so viele Zeilen mit Tabulator haben einen hängenden Einzug
    haengend: (d, { cm: w, n }) => {
      const P = d.absaetze.filter(a => a.text.includes("\t"));
      const gut = P.filter(a => nah(a.links, w, 0.3) && nah(a.erste, -w, 0.3)).length;
      return (
        gut >= n ||
        `Ich finde ${gut} von ${n} Zeilen mit hängendem Einzug. Markiere sie und öffne {Start > Absatz}: Sondereinzug „Hängend“, ${cm(w)}.`
      );
    },

    // deckblatt: true          Der erste Abschnitt hat keine Fußzeile, der zweite schon
    deckblatt: d => {
      if (!d.fuss.text && !d.fuss.seitenzahl)
        return "Auf Seite 2 fehlt noch die Fußzeile mit deinem Namen und der Seitenzahl.";
      return (
        !(d.fussVorn.text || d.fussVorn.seitenzahl) ||
        "Auch auf dem Deckblatt steht eine Fußzeile. Klicke in die Fußzeile von Seite 2 und schalte oben {Mit vorheriger verknüpfen} aus. Lösche dann die Fußzeile auf Seite 1."
      );
    },

    // mindestens: 300          so viele Anschläge hat der ganze Text
    mindestens: (d, n) => {
      const m = BEWERTEN.anschlaege(BEWERTEN.tippbar(d.text));
      return m >= n || `Dein Text hat ${m} Anschläge. Es sollen mindestens ${n} sein.`;
    },
  });
  WORDCHECK.brief = brief;

  for (const m of ["i211", "i231"])
    if (THEMEN[m]?.kapitel) THEMEN[m].kapitel = THEMEN[m].kapitel.map(DATEICHECK.ueberall);
}

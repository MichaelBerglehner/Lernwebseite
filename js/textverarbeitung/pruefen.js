/* Word-Check: Was wird in den Word-Dateien der Schüler geprüft?

   Hier stehen die Regeln für Modul 1.3. Die Regeln für Tabstopps, Spalten, Listen und Briefe (Modul 2.1.1) stehen in briefe.js.

   In den Inhalten (inhalte/informatik/modul-1-3.js) steht zum Beispiel:
   { t: "Mach die Überschrift 48 Punkt groß und fett.", tipp: "{Start > Schriftgrad}",
     p: { zeichen: [["Einladung", { groesse: [48, 72], fett: true }]] } }

   Der Word-Check liest die gespeicherte .docx-Datei im Browser (docx.js). Sie wird nicht hochgeladen.
   Liste, Tipps und das Feld für die Datei baut js/lernen/dateicheck.js.

   Einen Absatz gibt man mit seinem Anfang an, zum Beispiel "Viele Grüße". In den Texten bei genau und zellen
   steht ° für ein geschütztes Leerzeichen, wie in der DIN 5008: "z.°B." Das Gradzeichen selbst heißt dort º: "7°ºC"
   Farben heißen rot, gruen und blau (die drei Schulfarben), weiss, oder sie stehen als Zahl da: "FFC000" */
{
  const glatt = t =>
    String(t)
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const kurz = t => {
    const s = t.replace(/\s+/g, " ").trim();
    return `„${s.length > 28 ? s.slice(0, 25).trim() + " …" : s}“`;
  };
  const zahl = (n, eins, viele) => `${n} ${n == 1 ? eins : viele}`;
  const KOMMA = n => String(Math.round(n * 10) / 10).replace(".", ",");
  const LEER = /[\u00a0\u202f]/g;

  /* ---------- Farben ---------- */
  const SCHULE = { rot: "860A05", gruen: "3AA01E", blau: "1D7CA1" };
  const NAME = { rot: "Rot", gruen: "Grün", blau: "Blau", weiss: "Weiß" };
  const teile = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
  const abstand = (a, b) => Math.max(...teile(a).map((w, i) => Math.abs(w - teile(b)[i])));
  const farbton = h => {
    const [r, g, b] = teile(h);
    const max = Math.max(r, g, b);
    if (max - Math.min(r, g, b) < 28) return max > 200 ? "weiss" : "grau";
    if (r == max) return g > r * 0.62 ? "gelb" : "rot";
    if (g == max) return "gruen";
    return "blau";
  };
  // true oder ein Hinweis, was an der Farbe nicht stimmt
  const farbe = (ist, soll, wo) => {
    if (!ist) return `${wo}: Hier fehlt noch die Farbe.`;
    if (soll === true) return true;
    if (soll == "weiss") return abstand(ist, "FFFFFF") < 12 || `${wo}: Die Schrift soll weiß sein.`;
    if (soll == "hell") {
      const s = teile(ist).reduce((a, b) => a + b) / 3;
      return (s > 185 && s < 253) || `${wo}: Nimm einen hellen Ton, damit man die Schrift gut lesen kann.`;
    }
    if (soll == "gelb") return farbton(ist) == "gelb" || `${wo}: Die Farbe soll Gelb oder Gold sein.`;
    const h = SCHULE[soll] || soll;
    if (abstand(ist, h) < 14) return true;
    return farbton(ist) == farbton(h)
      ? `${wo}: Das ist ein anderes ${NAME[soll] || "Gelb"}. Die Schulfarbe hat die Werte ${teile(h).join(", ")}.`
      : `${wo}: Hier fehlt noch die Schulfarbe ${NAME[soll] || ""} (${teile(h).join(", ")}).`;
  };

  /* ---------- Absätze finden ---------- */
  const alleAbsaetze = d => [
    ...d.absaetze,
    ...d.tabellen.flatMap(t => t.zeilen.flatMap(z => z.zellen.flatMap(c => c.absaetze))),
    ...d.formen.flatMap(f => f.absaetze),
  ];
  const suche = (d, wo) => {
    const g = glatt(wo);
    const A = alleAbsaetze(d);
    return A.find(a => glatt(a.text).startsWith(g)) || A.find(a => glatt(a.text).includes(g));
  };
  const fehlt = wo => `Ich finde keinen Absatz, der mit ${kurz(wo)} anfängt.`;
  // Gilt etwas für alle sichtbaren Zeichen eines Absatzes?
  const sichtbar = a => a.zeichen.filter(z => z.text.trim());
  const liste = w => (Array.isArray(w[0]) ? w : [w]);
  // Erste Regel melden, die nicht erfüllt ist
  const erste = (L, f) => {
    for (const x of L) {
      const e = f(x);
      if (e !== true) return e;
    }
    return true;
  };

  const ART = {
    fett: ["fett", "{Start > F}"],
    kursiv: ["kursiv", "{Start > K}"],
    unter: ["unterstrichen", "{Start > U}"],
  };
  const pruefeZeichen = (Z, w, wo) => {
    if (!Z.length) return `${wo}: Hier steht noch kein Text.`;
    if (w.groesse) {
      const [von, bis] = w.groesse;
      const klein = Math.min(...Z.map(z => z.groesse));
      const gross = Math.max(...Z.map(z => z.groesse));
      const soll = von == bis ? `${von}` : bis > 90 ? `mindestens ${von}` : `${von} bis ${bis}`;
      if (klein < von - 0.3)
        return `${wo}: Die Schrift ist ${KOMMA(klein)} Punkt groß. Es sollen ${soll} sein.`;
      if (gross > bis + 0.3) return `${wo}: ${KOMMA(gross)} Punkt sind zu groß. Es sollen ${soll} sein.`;
    }
    for (const [k, [name, weg]] of Object.entries(ART)) {
      if (w[k] === undefined) continue;
      const n = Z.filter(z => z[k]).length;
      if (w[k] && n < Z.length)
        return n
          ? `${wo}: Nur ein Teil ist ${name}. Markiere alles und klicke noch einmal.`
          : `${wo}: Das ist noch nicht ${name}. ${weg}`;
      if (!w[k] && n) return `${wo}: Das soll nicht ${name} sein.`;
    }
    if (w.schrift) {
      const S = [...new Set(Z.map(z => z.schrift))];
      if (S.length > 1) return `${wo}: Hier sind ${S.length} Schriftarten gemischt. Nimm eine für alles.`;
      if (w.schrift == "anders" && /^(calibri|aptos|cambria math)/i.test(S[0]))
        return `${wo}: Das ist noch die Standardschrift ${S[0]}. Such eine andere aus.`;
    }
    if (w.farbe) return erste(Z, z => farbe(z.farbe, w.farbe, wo));
    return true;
  };

  const SEITEN = { links: "linksbündig", rechts: "rechtsbündig", mitte: "zentriert", block: "Blocksatz" };
  const pruefeAbsatz = (a, w, wo) => {
    if (w.ausrichtung && a.ausrichtung != w.ausrichtung)
      return `${wo}: Der Absatz ist ${SEITEN[a.ausrichtung]}, er soll ${SEITEN[w.ausrichtung]} sein.`;
    for (const k of ["vor", "nach"]) {
      if (!w[k]) continue;
      const [von, bis] = w[k];
      if (a[k] < von - 0.5 || a[k] > bis + 0.5)
        return `${wo}: Der Abstand ${k} dem Absatz ist ${KOMMA(a[k])} Punkt. Stell bei {Layout > Abstand} ${von} Punkt ein.`;
    }
    if (w.zeile && (a.zeileFest || Math.abs(a.zeile - w.zeile) > 0.06))
      return `${wo}: Der Zeilenabstand soll ${KOMMA(w.zeile)} sein.${a.zeileFest ? "" : ` Er ist ${String(Math.round(a.zeile * 100) / 100).replace(".", ",")}.`}`;
    if (w.links && a.links < w.links - 0.05)
      return `${wo}: Der Absatz soll ${KOMMA(w.links)} cm eingerückt sein.`;
    if (w.liste && a.liste != w.liste)
      return `${wo}: Hier fehlt ${w.liste == "punkt" ? "das Aufzählungszeichen" : "die Nummer"}. Nimm {Start > ${w.liste == "punkt" ? "Aufzählungszeichen" : "Nummerierung"}}, tipp ${w.liste == "punkt" ? "es" : "sie"} nicht selbst.`;
    if (w.rahmen && !a.rahmen)
      return a.zeichen.some(z => z.rahmen)
        ? `${wo}: Der Rahmen gehört nur zum Text. Nimm ihn mit Strg + Z zurück, klicke in den Absatz, ohne etwas zu markieren, und setz ihn noch einmal.`
        : `${wo}: Hier fehlt noch der Rahmen auf allen vier Seiten.`;
    return true;
  };

  /* ---------- Tabellen ---------- */
  const tabelle = d => d.tabellen[0];
  const ohneTabelle = "Ich finde noch keine Tabelle.";
  const zeileMit = (t, wort) =>
    wort == "kopf"
      ? t.zeilen[0]
      : t.zeilen.find(z => z.zellen.some(c => glatt(c.text).startsWith(glatt(wort)))) ||
        t.zeilen.find(z => z.zellen.some(c => glatt(c.text).includes(glatt(wort))));
  const mitTabelle = (d, f) => (tabelle(d) ? f(tabelle(d)) : ohneTabelle);

  // Steht der Text genau so da? ° bedeutet geschütztes Leerzeichen. Wo ein normales steht, darf auch ein
  // geschütztes stehen.
  const genauText = (text, soll) => {
    const t = text.replace(LEER, "\u00a0").replace(/\u2011/g, "-");
    const da = schutz => {
      const m = soll
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/ /g, "[ \u00a0]")
        .replace(/°/g, schutz)
        .replace(/º/g, "°");
      return new RegExp(m).test(t);
    };
    return da("\u00a0") || (da("[ \u00a0]") && "schutz");
  };
  const zeigen = soll => `„${soll.replace(/°/g, " ").replace(/º/g, "°")}“`;
  const SCHUTZ = "Strg + Umschalt + Leertaste";

  /* ---------- Bilder ---------- */
  const breit = b => b.breite / b.hoehe / (b.verzerrt || 1) > 3;
  const bildVon = (d, welches) =>
    welches == "wimpel" ? d.bilder.find(breit) : d.bilder.find(b => !breit(b)) || null;
  const BILD = { wimpel: "Wimpelkette", torwand: "Bild von der Torwand" };

  /* Jede Regel bekommt die gelesene Datei d und die Angaben aus p. Sie gibt true zurück oder sagt, was fehlt. */
  const REGELN = {
    // datei: "Helfer"            dieses Wort kommt im Dateinamen vor
    datei: (d, w) =>
      glatt(d.name).includes(glatt(w)) ||
      `Die Datei heißt ${kurz(d.name)}. Speichere sie mit F12 unter einem Namen mit „${w}“.`,

    // anzahl: ["Name und Klasse", 8, 12]    so viele Absätze fangen so an
    anzahl: (d, [wo, von, bis]) => {
      const n = d.absaetze.filter(a => glatt(a.text).startsWith(glatt(wo))).length;
      if (n < von) return `${kurz(wo)} steht ${n == 1 ? "einmal" : n + "-mal"} da. Es soll ${von}-mal sein.`;
      return n <= bis || `${kurz(wo)} steht ${n}-mal da, das ist ${bis == 1 ? "doppelt" : "zu oft"}.`;
    },

    // reihe: ["Waffeln backen", "Meldet euch", "Eure SMV"]    in dieser Reihenfolge
    reihe: (d, W) => {
      const I = W.map(w => d.absaetze.findIndex(a => glatt(a.text).startsWith(glatt(w))));
      const f = I.indexOf(-1);
      if (f >= 0) return fehlt(W[f]);
      const i = I.findIndex((n, j) => j && n < I[j - 1]);
      return i < 0 || `${kurz(W[i])} soll erst nach ${kurz(W[i - 1])} kommen.`;
    },

    // beginnt: ["Liebe Eltern", "Tannenzapfen"]    hier fängt jeweils ein eigener Absatz an
    beginnt: (d, W) => {
      const f = W.filter(w => !d.absaetze.some(a => glatt(a.text).startsWith(glatt(w))));
      if (!f.length) return true;
      // Zeilenwechsel mit Umschalt + Enter sieht gleich aus, ist aber kein Absatz
      const weich = d.absaetze.some(a =>
        a.text
          .split("\n")
          .slice(1)
          .some(z => glatt(z).startsWith(glatt(f[0]))),
      );
      return weich
        ? `Vor ${kurz(f[0])} steht nur ein Zeilenwechsel ↵. Drücke Enter ohne Umschalttaste.`
        : `Vor ${kurz(f[0])} fehlt noch eine Absatzmarke ¶.${f.length > 1 ? ` Insgesamt fehlen ${f.length}.` : ""}`;
    },

    // zeichen: [["Einladung", { groesse: [48, 72], fett: true, kursiv: true, farbe: "rot", schrift: "anders" }]]
    zeichen: (d, w) =>
      erste(liste(w), ([wo, was]) => {
        const a = suche(d, wo);
        return a ? pruefeZeichen(sichtbar(a), was, kurz(a.text)) : fehlt(wo);
      }),

    // absatz: [["München", { ausrichtung: "rechts", vor: [24, 40], nach: [18, 30], zeile: 1.5, liste: "punkt", rahmen: true }]]
    absatz: (d, w) =>
      erste(liste(w), ([wo, was]) => {
        const a = suche(d, wo);
        if (!a) return fehlt(wo);
        // Klebt der Text noch am Absatz davor, gelten alle Einstellungen für beide
        if (!glatt(a.text).startsWith(glatt(wo))) return `Vor ${kurz(wo)} fehlt noch eine Absatzmarke ¶.`;
        return pruefeAbsatz(a, was, kurz(a.text));
      }),

    // leerzeilen: 0              höchstens so viele leere Absätze. Am Ende und neben Tabellen und Bildern zählen sie nicht.
    leerzeilen: (d, n) => {
      const F = d.folge;
      let ende = F.length;
      while (ende && F[ende - 1].leer) ende--;
      const L = F.slice(0, ende).filter(
        (a, i) => a.leer && !a.umbruch && !a.danach && !F[i - 1]?.zeilen && !F[i + 1]?.zeilen,
      ).length;
      return (
        L <= n ||
        `Ich finde ${zahl(L, "leeren Absatz", "leere Absätze")}. Lösche ihn und stell den Abstand mit {Layout > Abstand} ein.`.replace(
          "Lösche ihn",
          L == 1 ? "Lösche ihn" : "Lösche sie",
        )
      );
    },

    // schriften: 2               höchstens zwei Schriftarten im ganzen Dokument
    schriften: (d, n) => {
      const S = [...new Set(alleAbsaetze(d).flatMap(a => sichtbar(a).map(z => z.schrift)))];
      return (
        S.length <= n ||
        `Ich finde ${S.length} Schriftarten: ${S.slice(0, 5).join(", ")}. Nimm höchstens ${n}.`
      );
    },

    // farben: 2                  höchstens zwei bunte Schriftfarben, Schwarz, Grau und Weiß zählen nicht
    farben: (d, n) => {
      const S = [
        ...new Set(
          alleAbsaetze(d)
            .flatMap(a => sichtbar(a).map(z => z.farbe))
            .filter(f => !/^(weiss|grau)$/.test(farbton(f)) && f != "17212B"),
        ),
      ];
      return S.length <= n || `Ich finde ${S.length} bunte Schriftfarben. Nimm höchstens ${n}.`;
    },

    // lesbar: 14                 kein Text kleiner als 14 Punkt und keiner zu hell für weißes Papier
    lesbar: (d, n) =>
      erste(
        d.absaetze.filter(a => !a.leer),
        a => {
          const Z = sichtbar(a);
          const g = Math.min(...Z.map(z => z.groesse));
          if (g < n - 0.3) return `${kurz(a.text)}: ${KOMMA(g)} Punkt sind zu klein. Nimm mindestens ${n}.`;
          const hell = Z.find(z => {
            const [r, gg, b] = teile(z.farbe).map(w =>
              (w /= 255) <= 0.03928 ? w / 12.92 : ((w + 0.055) / 1.055) ** 2.4,
            );
            return 1.05 / (0.2126 * r + 0.7152 * gg + 0.0722 * b + 0.05) < 3;
          });
          return !hell || `${kurz(a.text)}: Diese Farbe ist auf weißem Papier kaum zu lesen.`;
        },
      ),

    // rang: ["Abschlussfest", "Freitag", "Wir verleihen"]     jede Angabe ist größer als die nächste
    rang: (d, W) => {
      const A = W.map(w => suche(d, w));
      const f = A.findIndex(a => !a);
      if (f >= 0) return fehlt(W[f]);
      const G = A.map(a => Math.max(0, ...sichtbar(a).map(z => z.groesse)));
      const i = G.findIndex((g, j) => j && g >= G[j - 1] - 1);
      return (
        i < 0 ||
        `${kurz(A[i].text)} (${KOMMA(G[i])} Punkt) soll deutlich kleiner sein als ${kurz(A[i - 1].text)} (${KOMMA(G[i - 1])} Punkt).`
      );
    },

    // grossbuchstaben: 1         höchstens ein Absatz mit mehr als drei Wörtern nur in Großbuchstaben
    grossbuchstaben: (d, n) => {
      const L = d.absaetze.filter(a => {
        const t = a.text.replace(/[^A-Za-zÄÖÜäöüß ]/g, "");
        const viele = t.trim().split(/\s+/).length > 3;
        return viele && (!/[a-zäöüß]/.test(t) || a.zeichen.some(z => z.gross));
      });
      return (
        L.length <= n ||
        `${kurz(L[0].text)}: Lange Texte in GROSSBUCHSTABEN liest niemand gern. Markiere den Absatz und drücke Umschalt + F3.`
      );
    },

    // nichtUnterstrichen: true   nichts ist unterstrichen
    nichtUnterstrichen: d => {
      const a = alleAbsaetze(d).find(a => sichtbar(a).some(z => z.unter));
      return (
        !a || `${kurz(a.text)} ist unterstrichen. Das macht die Schrift schlechter lesbar. Nimm lieber fett.`
      );
    },

    // genau: [["z.°B.", "Hinweis"], …]    dieser Text steht Zeichen für Zeichen da. ° = geschütztes Leerzeichen
    genau: (d, w) =>
      erste(liste(w), ([soll, rat]) => {
        const e = genauText(d.text, soll);
        if (e === true) return true;
        return e == "schutz"
          ? `Bei ${zeigen(soll)} fehlt ein geschütztes Leerzeichen: Lösche das normale und drücke ${SCHUTZ}.`
          : rat || `Ich finde ${zeigen(soll)} noch nicht. Vergleiche jedes Zeichen.`;
      }),

    // ohne: [["Abschlußfest", "Hinweis"]]      dieser Text kommt nicht mehr vor (regulärer Ausdruck)
    ohne: (d, w) =>
      erste(liste(w), ([r, rat]) => {
        const n = (d.text.match(new RegExp(r, "g")) || []).length;
        return !n || rat.replace("{n}", n == 1 ? "einmal" : n + "-mal");
      }),

    // fehlerfrei: "Vorlage"      Wort für Wort gleich, Formatierung und Leerzeichen am Rand sind egal
    fehlerfrei: (d, soll) => {
      const w = t =>
        t
          .replace(LEER, " ")
          .replace(/\u2011/g, "-")
          .replace(/\u00ad/g, "")
          .split(/\s+/)
          .filter(Boolean);
      const S = w(soll);
      const I = w(d.absaetze.map(a => a.text).join(" "));
      const zuviel = x => I.filter(y => y == x).length > S.filter(y => y == x).length;
      const F = I.filter((x, i) => zuviel(x) && I.indexOf(x) == i);
      if (F.length)
        return `${zahl(F.length, "Stelle stimmt", "Stellen stimmen")} noch nicht. Schau dir „${F[0]}“ genau an.`;
      return (
        I.length == S.length ||
        `Vergleiche den Text noch einmal: Es ${I.length < S.length ? "fehlen Wörter" : "sind Wörter zu viel"}.`
      );
    },

    // tabelle: { spalten: 4, zeilen: [7, 8], kopf: ["Stand", "Klasse"] }
    tabelle: (d, w) =>
      mitTabelle(d, t => {
        if (w.spalten && t.spalten != w.spalten)
          return `Deine Tabelle hat ${zahl(t.spalten, "Spalte", "Spalten")}, es sollen ${w.spalten} sein.`;
        const [von, bis] = [].concat(w.zeilen || [0, 99]);
        const n = t.zeilen.length;
        if (n < von || n > (bis || von))
          return `Deine Tabelle hat ${zahl(n, "Zeile", "Zeilen")}, es sollen ${von}${bis && bis != von ? " bis " + bis : ""} sein.`;
        const k = w.kopf?.find((x, i) => !glatt(t.zeilen[0].zellen[i]?.text || "").includes(glatt(x)));
        return !k || `In der ersten Zeile fehlt die Überschrift „${k}“ an der richtigen Stelle.`;
      }),

    // inhalt: [["1", "5a", "Dosenwerfen"], …]    Zeile für Zeile, ohne die Kopfzeile
    inhalt: (d, Z) =>
      mitTabelle(d, t => {
        const da = t.zeilen.slice(1).map(z => z.zellen.map(c => glatt(c.text)).join("|"));
        const soll = Z.map(z => z.map(glatt).join("|"));
        const i = soll.findIndex((s, j) => da[j] != s);
        if (i < 0)
          return da.length <= soll.length || `Nach ${kurz(Z[Z.length - 1].join(", "))} sind Zeilen zu viel.`;
        return `Zeile ${i + 2} stimmt noch nicht. Dort soll stehen: ${Z[i].join(", ")}`;
      }),

    // zellen: [["Kirschen", 2, "2,50°€"]]     in der Zeile mit „Kirschen“ steht in Spalte 2 genau dieser Text
    zellen: (d, w) =>
      mitTabelle(d, t =>
        erste(liste(w), ([wort, sp, soll]) => {
          const z = zeileMit(t, wort);
          if (!z) return `In der Tabelle fehlt noch „${wort}“.`;
          const c = z.zellen.find(c => sp - 1 >= c.spalte && sp - 1 < c.spalte + c.spannt);
          if (!c?.text) return `In der Zeile „${wort}“ ist ein Feld noch leer.`;
          const e = genauText(c.text, soll);
          if (e === true) return true;
          return e == "schutz"
            ? `„${wort}“: Zwischen Zahl und Einheit gehört ein geschütztes Leerzeichen: ${SCHUTZ}`
            : `„${wort}“: Hier steht ${kurz(c.text)}. Schreib ${zeigen(soll)}.`;
        }),
      ),

    // spalte: [2, { ausrichtung: "rechts" }]     gilt für alle gefüllten Zellen der Spalte ab der zweiten Zeile
    spalte: (d, [sp, w]) =>
      mitTabelle(d, t =>
        erste(
          t.zeilen
            .slice(1)
            .map(z => z.zellen.find(c => c.spalte == sp - 1))
            .filter(c => c?.text),
          c => {
            const a = c.absaetze.find(a => !a.leer);
            const e = pruefeAbsatz(a, w, kurz(c.text));
            return e === true ? pruefeZeichen(sichtbar(a), w, kurz(c.text)) : e;
          },
        ),
      ),

    // zeile: [["kopf", { fuellung: "gruen", farbe: "weiss", fett: true, ausrichtung: "mitte" }]]
    // „kopf“ ist die erste Zeile, sonst ein Wort aus der Zeile
    zeile: (d, w) =>
      mitTabelle(d, t =>
        erste(liste(w), ([wort, was]) => {
          const z = zeileMit(t, wort);
          if (!z) return `In der Tabelle fehlt noch „${wort}“.`;
          const name = wort == "kopf" ? "Erste Zeile" : `Zeile „${wort}“`;
          return erste(
            z.zellen.filter(c => c.text || was.fuellung),
            c => {
              const wo = c.text ? `${name}, ${kurz(c.text)}` : name;
              if (was.fuellung) {
                if (!c.fuellung || c.fuellung == "FFFFFF")
                  return c.absaetze.some(a => a.fuellung)
                    ? `${wo}: Gefärbt ist nur der Hintergrund des Textes. Markiere die ganze Zeile und nimm {Tabellenentwurf > Schattierung}.`
                    : `${wo}: Hier fehlt noch die Schattierung.`;
                const e = farbe(c.fuellung, was.fuellung, wo);
                if (e !== true) return e;
              }
              const a = c.absaetze.find(a => !a.leer);
              if (!a) return true;
              const { fuellung, ...rest } = was;
              const e = pruefeAbsatz(a, rest, wo);
              return e === true ? pruefeZeichen(sichtbar(a), rest, wo) : e;
            },
          );
        }),
      ),

    // verbunden: [["Pause", 3]]   die Zelle mit diesem Text geht über mindestens drei Spalten
    verbunden: (d, w) =>
      mitTabelle(d, t =>
        erste(liste(w), ([wort, n]) => {
          const c = t.zeilen.flatMap(z => z.zellen).find(c => glatt(c.text).includes(glatt(wort)));
          if (!c) return `In der Tabelle fehlt noch „${wort}“.`;
          return (
            c.spannt >= n ||
            `„${wort}“ geht über ${zahl(c.spannt, "Spalte", "Spalten")}, es sollen ${n} sein. Markiere die Zellen und wähle {Zellen verbinden}.`
          );
        }),
      ),

    // hoch: 1                     jede Zeile ist mindestens 1 cm hoch, der Text steht senkrecht in der Mitte
    hoch: (d, cm) =>
      mitTabelle(d, t => {
        const i = t.zeilen.findIndex(z => z.hoehe < cm - 0.02);
        if (i >= 0)
          return `Zeile ${i + 1} ist noch zu niedrig. Markiere die ganze Tabelle und stell bei {Tabellenlayout > Höhe} ${KOMMA(cm)} cm ein.`;
        const oben = t.zeilen.flatMap(z => z.zellen).find(c => c.text && c.vAus != "mitte");
        return (
          !oben ||
          `${kurz(oben.text)} klebt noch oben. Nimm bei {Tabellenlayout > Ausrichtung} die mittlere Reihe.`
        );
      }),

    // aussen: 2                   die Linie außen herum ist mindestens 2 Punkt dick
    aussen: (d, n) =>
      mitTabelle(
        d,
        t =>
          t.aussen >= n - 0.01 ||
          `Der Rahmen außen ist ${t.aussen ? KOMMA(t.aussen) + " Punkt dick" : "noch nicht da"}. Nimm 2 ¼ Punkt.`,
      ),

    // schmaler: [1, 3]            Spalte 1 ist schmaler als Spalte 3
    schmaler: (d, [a, b]) =>
      mitTabelle(d, t => {
        const B =
          t.breiten.length == t.spalten ? t.breiten : t.zeilen[t.zeilen.length - 1].zellen.map(c => c.breite);
        return (
          B[a - 1] < B[b - 1] - 0.3 ||
          `Spalte ${a} soll schmaler sein als Spalte ${b}. Zieh die Linie dazwischen mit der Maus.`
        );
      }),

    // bild: [["torwand", { breite: [8, 12], umbruch: "quadrat", geschnitten: true, alt: true }]]
    // wimpel ist ein sehr breites Bild, torwand jedes andere
    bild: (d, w) =>
      erste(liste(w), ([welches, was]) => {
        const b = bildVon(d, welches);
        const name = BILD[welches] || "Bild";
        if (!b)
          return `Ich finde noch kein Bild${welches == "wimpel" ? " mit der Wimpelkette" : ""}. {Einfügen > Bilder}`;
        if (b.verzerrt < 0.94 || b.verzerrt > 1.06)
          return `${name}: Das Bild ist ${b.verzerrt > 1 ? "in die Breite gezogen" : "zusammengedrückt"}. Mach es mit Strg + Z rückgängig und zieh nur an einer Ecke.`;
        if (was.geschnitten && !b.geschnitten)
          return `${name}: Der graue Rand ist noch dran. {Bildformat > Zuschneiden}`;
        if (was.breite && (b.breite < was.breite[0] - 0.05 || b.breite > was.breite[1] + 0.05))
          return `${name}: Es ist ${KOMMA(b.breite)} cm breit. Es sollen ${was.breite.join(" bis ")} cm sein.`;
        if (was.umbruch && b.umbruch != was.umbruch) {
          const U = {
            zeile: "Mit Text in Zeile",
            quadrat: "Quadrat",
            eng: "Eng",
            obenunten: "Oben und unten",
            hinter: "Hinter den Text",
            vor: "Vor den Text",
          };
          return `${name}: Der Textumbruch ist „${U[b.umbruch]}“, er soll „${U[was.umbruch]}“ sein.`;
        }
        if (
          was.alt &&
          (!b.alt || /automatisch generiert|KI-generiert|automatically generated|\.(png|jpe?g)$/i.test(b.alt))
        )
          return `${name}: Der Alternativtext fehlt. Klicke mit rechts auf das Bild und wähle „Alternativtext anzeigen“.`;
        return true;
      }),

    // bilder: 1                   mindestens so viele Bilder, keines verzerrt
    bilder: (d, n) => {
      if (d.bilder.length < n)
        return `Ich finde ${zahl(d.bilder.length, "Bild", "Bilder")}, es ${n == 1 ? "soll eines" : `sollen ${n}`} sein.`;
      const b = d.bilder.find(b => b.verzerrt < 0.94 || b.verzerrt > 1.06);
      return (
        !b ||
        `Ein Bild ist ${b.verzerrt > 1 ? "in die Breite gezogen" : "zusammengedrückt"}. Lösche es, füge es neu ein und zieh nur an einer Ecke.`
      );
    },

    // formen: [[{ art: "rect", text: "Bühne", farbe: "blau" }, 1, "das Rechteck für die Bühne"]]
    formen: (d, w) =>
      erste(liste(w), ([was, n, name]) => {
        const Name = name[0].toUpperCase() + name.slice(1); // am Anfang eines Satzes
        const F = d.formen.filter(
          f =>
            (!was.art || new RegExp(was.art, "i").test(f.art)) &&
            (!was.text || new RegExp(was.text, "i").test(f.text)) &&
            (!was.nicht || !new RegExp(was.nicht, "i").test(f.text)),
        );
        if (F.length < n)
          return n == 1 ? `Es fehlt noch ${name}.` : `Ich finde ${F.length} von ${n}: ${name}.`;
        if (was.farbe) {
          const E = F.map(f => farbe(f.farbe, was.farbe, Name));
          if (E.filter(e => e === true).length < n) return E.find(e => e !== true);
        }
        if (was.gleich) {
          const G = F.filter(
            f => Math.abs(f.breite - F[0].breite) < 0.06 && Math.abs(f.hoehe - F[0].hoehe) < 0.06,
          );
          if (G.length < n) return `${Name}: Sie sind verschieden groß. Zeichne eines und kopiere es dann.`;
        }
        if (was.zeilen && F[0].absaetze.filter(a => !a.leer).length < was.zeilen)
          return `${Name}: Schreib mindestens ${was.zeilen} Zeilen hinein.`;
        if (was.ohneLinie && F[0].linie)
          return `${Name}: Nimm die Linie weg. {Formformat > Formkontur > Keine Kontur}`;
        return true;
      }),

    // vorne: ["star", "Bühne"]    die erste Form liegt über der zweiten
    vorne: (d, [oben, unten]) => {
      const a = d.formen.find(f => new RegExp(oben, "i").test(f.art));
      const b = d.formen.find(f => new RegExp(unten, "i").test(f.text));
      if (!a || !b) return `Es fehlt noch ${a ? `„${unten}“` : "der Stern"}.`;
      return a.ebene > b.ebene || "Der Stern liegt hinter der Bühne. {Formformat > Ebene nach vorne}";
    },

    // kopf: "Sommerfest" und fuss: "Studio"      dieser Text steht in der Kopf- oder Fußzeile, true = irgendein Text
    kopf: (d, w) => {
      if (!d.kopf.text) return "Die Kopfzeile ist noch leer. {Einfügen > Kopfzeile}";
      return w === true || glatt(d.kopf.text).includes(glatt(w)) || `In der Kopfzeile soll „${w}“ stehen.`;
    },
    fuss: (d, w) => {
      if (!d.fuss.text) return "Die Fußzeile ist noch leer. {Einfügen > Fußzeile}";
      return w === true || glatt(d.fuss.text).includes(glatt(w)) || `In der Fußzeile soll „${w}“ stehen.`;
    },
    // kopfFormat: { groesse: [14, 40], fett: true, farbe: "blau", ausrichtung: "mitte" }
    kopfFormat: (d, w) => {
      const a = d.kopf.absaetze.find(a => !a.leer);
      if (!a) return "Die Kopfzeile ist noch leer. {Einfügen > Kopfzeile}";
      const e = pruefeAbsatz(a, w, "Kopfzeile");
      return e === true ? pruefeZeichen(sichtbar(a), w, "Kopfzeile") : e;
    },

    // seitenzahl: true            Word zählt die Seiten selbst, eine getippte Zahl reicht nicht
    seitenzahl: d =>
      d.fuss.seitenzahl ||
      d.kopf.seitenzahl ||
      (/\d/.test(d.fuss.text)
        ? "Die Seitenzahl ist nur getippt, dann steht auf jeder Seite dieselbe. {Einfügen > Seitenzahl}"
        : "Die Seitenzahl fehlt noch. {Einfügen > Seitenzahl}"),

    // ersteAnders: true           die Titelseite hat keine Kopf- und Fußzeile
    ersteAnders: d => {
      if (!d.ersteAnders) return "Setz bei {Kopf- und Fußzeile} das Häkchen „Erste Seite anders“.";
      return (
        !(d.kopf1.text || d.fuss1.text) || "Auf der ersten Seite steht noch etwas in der Kopf- oder Fußzeile."
      );
    },

    // neueSeite: ["Willkommen", "Auf der Bühne"]     davor steht ein Seitenumbruch
    neueSeite: (d, W) =>
      erste(W, w => {
        const i = d.absaetze.findIndex(a => glatt(a.text) == glatt(w));
        if (i < 0) return fehlt(w);
        if (d.absaetze[i].umbruch) return true;
        return d.absaetze[i - 1]?.leer && d.absaetze[i - 2]?.leer
          ? `Vor ${kurz(w)} stehen leere Absätze. Lösche sie und drücke Strg + Enter.`
          : `${kurz(w)} soll auf einer neuen Seite anfangen. Klicke davor und drücke Strg + Enter.`;
      }),

    // silben: true                automatische Silbentrennung
    silben: d => d.silben || "Die Silbentrennung ist noch aus. {Layout > Silbentrennung > Automatisch}",

    // raender: 2                  Seitenränder links und rechts in cm
    raender: (d, n) =>
      (Math.abs(d.seite.links - n) < 0.06 && Math.abs(d.seite.rechts - n) < 0.06) ||
      `Die Ränder sind links ${KOMMA(d.seite.links)} cm und rechts ${KOMMA(d.seite.rechts)} cm. Es sollen ${KOMMA(n)} cm sein.`,

    // seiten: 1                   höchstens so viele Seiten, Word zählt sie beim Speichern
    seiten: (d, n) =>
      d.seiten <= n || `Dein Dokument hat ${d.seiten} Seiten. Es soll auf ${n == 1 ? "eine" : n} passen.`,

    // abschrift: { vorlage: "buechner", anschlaege: 800, fehler: 10 }   die Vorlage steht oben in modul-1-3.js.
    // Mit thema: "i211" steht sie in der Datei eines anderen Moduls
    abschrift: (d, w) => {
      const t = d.absaetze
        .map(a => a.text)
        .filter(t => t.trim())
        .join("\n");
      if (!t) return "In deinem Dokument steht noch nichts.";
      const R = BEWERTEN.pruefe(
        BEWERTEN.tippbar(THEMEN[w.thema || "i13"].vorlagen[w.vorlage].join("\n")),
        BEWERTEN.tippbar(t),
      );
      if (R.anschlaege < w.anschlaege)
        return `Du hast ${R.anschlaege} Anschläge. Das Ziel sind ${w.anschlaege}.`;
      return (
        R.anzahl <= w.fehler ||
        `Ich zähle ${zahl(R.anzahl, "Fehler", "Fehler")}. Höchstens ${w.fehler} sollen es sein, der erste ist bei „${R.fehler.find(f => f.zaehlt)?.ist || R.fehler[0].text}“.`
      );
    },
  };

  if (THEMEN.i13?.kapitel) THEMEN.i13.kapitel = THEMEN.i13.kapitel.map(DATEICHECK.ueberall);

  DATEICHECK.art("word", {
    name: "Arbeite in Word",
    check: "Word-Check",
    programm: "Word",
    endung: "docx",
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    alt: /\.(doc|docm|dotx|odt|rtf|pages)$/i,
    altText: "Speichere die Datei zuerst als Word-Dokument (.docx): {Datei > Speichern unter}",
    unter: "So kann es aussehen.",
    lies: DOCX.lies,
    regeln: REGELN,
  });

  // Für die Regeln in briefe.js und für die Tests
  window.WORDCHECK = {
    REGELN,
    pruefe: (d, A) => DATEICHECK.pruefe(d, A, REGELN),
    farbton,
    hilfen: { glatt, kurz, zahl, KOMMA, LEER, suche, fehlt, erste, liste, sichtbar, alleAbsaetze },
  };
}

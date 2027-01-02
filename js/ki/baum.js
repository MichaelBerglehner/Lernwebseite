/* KI-Labor: Baumschule. Entscheidungsbäume aus Trainingsdaten, von Hand oder mit dem Algorithmus.

   Eine Tabelle: {
     merkmale: [{ id: "ohren", name: "Ohren", ja: "schlapp", frage: "Schlappohren?" },      zwei Werte, ja ist der für „ja“
                { id: "alter", name: "Alter", zahl: true, einheit: "Jahre" }],             Zahl, gefragt wird „Alter ≤ 3,5?“
     klassen: ["klaut", "brav"],    farben: ["#…", "#…"] (muss nicht sein)
     zeilen: [{ ohren: "steh", alter: 3, klasse: "klaut", name: "Bazi" }] }

   Der Algorithmus: Stell zu jeder Gruppe alle möglichen Fragen. Zähl, wie viele Fehler übrig bleiben, wenn in jedem Teil die
   Mehrheit gewinnt. Nimm die Frage mit den wenigsten Fehlern, bei Gleichstand die, die am saubersten trennt (Gini-Wert).
   Mach mit jedem Teil so weiter, bis alle gleich sind oder der Baum tief genug ist. */
KI.Baum = {
  zaehle(Z) {
    const n = {};
    Z.forEach(z => (n[z.klasse] = (n[z.klasse] || 0) + 1));
    return n;
  },
  mehrheit(Z, klassen) {
    const n = KI.Baum.zaehle(Z);
    return klassen.reduce((a, b) => ((n[b] || 0) > (n[a] || 0) ? b : a), klassen[0]);
  },
  fehler(Z) {
    return Z.length ? Z.length - Math.max(...Object.values(KI.Baum.zaehle(Z))) : 0;
  },
  gini(Z) {
    return 1 - KI.summe(Object.values(KI.Baum.zaehle(Z)).map(n => (n / Z.length) ** 2));
  },
  ja: (f, z) => (f.grenze != null ? z[f.m] <= f.grenze : z[f.m] == f.ja),
  text(f, T) {
    const m = T.merkmale.find(x => x.id == f.m);
    return f.grenze != null
      ? `${m.name} ≤ ${KI.zahl(f.grenze, 1)}${m.einheit ? " " + m.einheit : ""}?`
      : m.frage || `${m.name}: ${f.ja}?`;
  },
  // Alle Fragen, die diese Gruppe wirklich teilen, die beste zuerst
  fragen(Z, T, erlaubt) {
    const F = [];
    for (const m of T.merkmale) {
      if (erlaubt && !erlaubt.includes(m.id)) continue;
      if (m.zahl) {
        const W = [...new Set(Z.map(z => z[m.id]))].sort((a, b) => a - b);
        for (let i = 1; i < W.length; i++) F.push({ m: m.id, grenze: (W[i - 1] + W[i]) / 2 });
      } else for (const ja of m.werte || [m.ja]) F.push({ m: m.id, ja });
    }
    return F.map((f, nr) => {
      const ja = Z.filter(z => KI.Baum.ja(f, z));
      const nein = Z.filter(z => !KI.Baum.ja(f, z));
      return {
        f,
        nr,
        ja,
        nein,
        fehler: KI.Baum.fehler(ja) + KI.Baum.fehler(nein),
        gini:
          ja.length && nein.length
            ? (ja.length * KI.Baum.gini(ja) + nein.length * KI.Baum.gini(nein)) / Z.length
            : 1,
      };
    })
      .filter(x => x.ja.length && x.nein.length)
      .sort((a, b) => a.fehler - b.fehler || a.gini - b.gini || a.nr - b.nr);
  },
  wachse(Z, T, { tiefe = Infinity, erlaubt, min = 1 } = {}) {
    const k = { z: Z };
    if (!tiefe || Z.length <= min || !KI.Baum.fehler(Z)) return k;
    const b = KI.Baum.fragen(Z, T, erlaubt)[0];
    if (!b || b.gini >= KI.Baum.gini(Z) - 1e-9) return k;
    return {
      z: Z,
      f: b.f,
      ja: KI.Baum.wachse(b.ja, T, { tiefe: tiefe - 1, erlaubt, min }),
      nein: KI.Baum.wachse(b.nein, T, { tiefe: tiefe - 1, erlaubt, min }),
    };
  },
  // Einen Baum mit anderen Trainingsdaten füllen
  fuelle(k, Z) {
    k.z = Z;
    if (k.f) {
      KI.Baum.fuelle(
        k.ja,
        Z.filter(z => KI.Baum.ja(k.f, z)),
      );
      KI.Baum.fuelle(
        k.nein,
        Z.filter(z => !KI.Baum.ja(k.f, z)),
      );
    }
    return k;
  },
  blatt: (k, z) => (k.f ? KI.Baum.blatt(KI.Baum.ja(k.f, z) ? k.ja : k.nein, z) : k),
  // Ein leeres Blatt antwortet mit der Mehrheit eine Ebene höher
  sag(k, z, T, oben) {
    const w = k.z.length ? KI.Baum.mehrheit(k.z, T.klassen) : oben;
    return k.f ? KI.Baum.sag(KI.Baum.ja(k.f, z) ? k.ja : k.nein, z, T, w) : w;
  },
  // Güte an beliebigen Daten: richtig, n, quote, felder[echt][gesagt]
  pruefe(k, Z, T) {
    const felder = Object.fromEntries(
      T.klassen.map(a => [a, Object.fromEntries(T.klassen.map(b => [b, 0]))]),
    );
    Z.forEach(z => felder[z.klasse][KI.Baum.sag(k, z, T)]++);
    const richtig = KI.summe(T.klassen.map(a => felder[a][a]));
    return { richtig, n: Z.length, quote: Z.length ? richtig / Z.length : 0, felder };
  },
  tiefe: k => (k.f ? 1 + Math.max(KI.Baum.tiefe(k.ja), KI.Baum.tiefe(k.nein)) : 0),
  knoten: k => (k.f ? 1 + KI.Baum.knoten(k.ja) + KI.Baum.knoten(k.nein) : 0),
  benutzt: k => (k.f ? [...new Set([k.f.m, ...KI.Baum.benutzt(k.ja), ...KI.Baum.benutzt(k.nein)])] : []),
};

/* ---------- Die Datensätze ---------- */
KI.DATEN = {
  // Acht Hunde am Grillplatz, sechs zum Testen. Die Regel dahinter: lange Beine und kein Halsband
  wurst() {
    const H = (name, beine, halsband, ohren, schwanz, fell, flecken, klasse, farbe) => ({
      name,
      beine,
      halsband: halsband ? "ja" : "nein",
      ohren,
      schwanz,
      fell,
      flecken: flecken ? "ja" : "nein",
      klasse,
      farbe: KI.FELL?.[farbe],
    });
    return {
      merkmale: KI.HUNDEMERKMALE,
      klassen: ["klaut", "brav"],
      zeilen: [
        H("Bazi", "lang", 0, "steh", "ringel", "glatt", 1, "klaut", 0),
        H("Flori", "lang", 1, "steh", "gerade", "glatt", 0, "brav", 1),
        H("Resi", "kurz", 0, "schlapp", "gerade", "zottelig", 0, "brav", 2),
        H("Lumpi", "lang", 0, "schlapp", "gerade", "zottelig", 1, "klaut", 4),
        H("Zenta", "kurz", 1, "steh", "ringel", "glatt", 1, "brav", 5),
        H("Schlawiner", "lang", 0, "steh", "gerade", "zottelig", 0, "klaut", 3),
        H("Mirl", "lang", 1, "schlapp", "ringel", "glatt", 0, "brav", 6),
        H("Gauner", "lang", 0, "schlapp", "ringel", "glatt", 1, "klaut", 7),
      ],
      test: [
        H("Vroni", "kurz", 0, "steh", "ringel", "glatt", 1, "brav", 1),
        H("Räuber", "lang", 0, "schlapp", "gerade", "glatt", 0, "klaut", 2),
        H("Quirin", "lang", 1, "steh", "ringel", "zottelig", 1, "brav", 0),
        H("Lausbub", "lang", 0, "steh", "gerade", "glatt", 1, "klaut", 5),
        H("Urschl", "kurz", 1, "schlapp", "gerade", "zottelig", 0, "brav", 3),
        H("Hias", "kurz", 0, "schlapp", "gerade", "glatt", 1, "brav", 6),
      ],
    };
  },

  /* Viele Hunde vom Grillplatz. Wer klaut, hängt vor allem an Beinen, Halsband und Alter, ein Teil ist reiner Zufall.
     So ist es mit echten Daten auch: Eine perfekte Regel gibt es nicht */
  muenchen(n = 300, saat = 84) {
    const z = KI.wuerfel(saat);
    const zeilen = Array.from({ length: n }, (_, i) => {
      const lang = z() < 0.6;
      const gewicht = Math.round(lang ? 14 + z() * 30 : 4 + z() * 14);
      const alter = 1 + Math.floor(z() * 13);
      const halsband = z() < 0.55;
      const p = lang && !halsband ? 0.9 : lang && alter <= 3 ? 0.75 : 0.1;
      return {
        name: "Hund " + (i + 1),
        beine: lang ? "lang" : "kurz",
        halsband: halsband ? "ja" : "nein",
        ohren: z() < 0.5 ? "steh" : "schlapp",
        schwanz: z() < 0.4 ? "ringel" : "gerade",
        fell: z() < 0.4 ? "zottelig" : "glatt",
        flecken: z() < 0.45 ? "ja" : "nein",
        alter,
        gewicht,
        klasse: z() < p ? "klaut" : "brav",
        farbe: KI.FELL?.[Math.floor(z() * 8)],
      };
    });
    return {
      merkmale: [
        ...KI.HUNDEMERKMALE,
        { id: "alter", name: "Alter", zahl: true, einheit: "Jahre" },
        { id: "gewicht", name: "Gewicht", zahl: true, einheit: "kg" },
      ],
      klassen: ["klaut", "brav"],
      zeilen,
    };
  },

  /* Die Hundestaffel. Geeignet ist, wer gut riecht und mutig ist. Früher hat die Jury aber fast nie einen Hund mit kurzen Beinen
     genommen, und genau das steht in den alten Listen. Hunde mit kurzen Beinen schlafen in kleinen Körbchen.
     fair: eine neue Jury, die nur auf Nase und Mut achtet */
  staffel(fair = false, n = 400, saat = 12) {
    const z = KI.wuerfel(saat);
    const zeilen = Array.from({ length: n }, (_, i) => {
      const lang = z() < 0.5;
      const nase = 1 + Math.floor(z() * 10);
      const mut = 1 + Math.floor(z() * 10);
      const korb = z() < 0.93 ? (lang ? "gross" : "klein") : lang ? "klein" : "gross";
      const geeignet = nase >= 5 && mut >= 4;
      const genommen = geeignet && z() < (lang || fair ? 0.95 : 0.08);
      return {
        name: "Hund " + (i + 1),
        beine: lang ? "lang" : "kurz",
        korb,
        nase,
        mut,
        fell: z() < 0.5 ? "zottelig" : "glatt",
        ohren: z() < 0.5 ? "steh" : "schlapp",
        halsband: "ja",
        geeignet,
        klasse: genommen ? "genommen" : "abgelehnt",
        farbe: KI.FELL?.[Math.floor(z() * 8)],
      };
    });
    return {
      merkmale: [
        { id: "nase", name: "Nase", zahl: true },
        { id: "mut", name: "Mut", zahl: true },
        { id: "beine", name: "Beine", ja: "lang", frage: "Lange Beine?" },
        { id: "korb", name: "Körbchen", ja: "gross", frage: "Großes Körbchen?" },
        { id: "fell", name: "Fell", ja: "zottelig", frage: "Zotteliges Fell?" },
      ],
      klassen: ["genommen", "abgelehnt"],
      farben: ["#2b8a3e", "#8a4a3a"],
      zeilen,
    };
  },
};
KI.HUNDEMERKMALE = [
  { id: "ohren", name: "Ohren", ja: "schlapp", frage: "Schlappohren?" },
  { id: "flecken", name: "Flecken", ja: "ja", frage: "Flecken?" },
  { id: "halsband", name: "Halsband", ja: "ja", frage: "Halsband?" },
  { id: "schwanz", name: "Schwanz", ja: "ringel", frage: "Ringelschwanz?" },
  { id: "beine", name: "Beine", ja: "lang", frage: "Lange Beine?" },
  { id: "fell", name: "Fell", ja: "zottelig", frage: "Zotteliges Fell?" },
];

/* Eine Tabelle aus Excel: Spalten mit Tabulator, Strichpunkt oder Komma getrennt, oben die Überschriften, in der letzten Spalte
   das Ergebnis. Zahlen dürfen ein Komma haben. Zurück kommt die Tabelle oder { fehler: "…" } */
KI.Baum.lies = text => {
  const L = text
    .replace(/\r/g, "")
    .split("\n")
    .filter(z => z.trim());
  if (L.length < 5)
    return {
      fehler:
        "Es sind zu wenige Zeilen. Du brauchst eine Zeile mit Überschriften und mindestens vier mit Daten.",
    };
  const trenner = ["\t", ";", ","].find(x => L[0].includes(x));
  if (!trenner) return { fehler: "Ich finde nur eine Spalte. Kopiere die Zellen direkt aus Excel." };
  const R = L.slice(0, 1001).map(z => z.split(trenner).map(x => x.trim().replace(/^"|"$/g, "")));
  const n = R[0].length;
  if (n < 2 || n > 13) return { fehler: "Die Tabelle soll 2 bis 13 Spalten haben." };
  const D = R.slice(1).filter(z => z.length == n && z.every(x => x));
  if (D.length < 4) return { fehler: "Zu viele Zeilen haben Lücken. Jede Zelle braucht einen Wert." };
  const zahl = x => (/^-?\d+([.,]\d+)?$/.test(x) ? +x.replace(",", ".") : NaN);
  const klassen = [...new Set(D.map(z => z[n - 1]))];
  if (klassen.length < 2 || klassen.length > 6)
    return {
      fehler: `In der letzten Spalte stehen ${klassen.length} verschiedene Ergebnisse. Es sollen 2 bis 6 sein, zum Beispiel ja und nein.`,
    };
  const merkmale = R[0].slice(0, -1).map((name, i) => {
    const W = [...new Set(D.map(z => z[i]))];
    const alleZahlen = W.every(x => !isNaN(zahl(x)));
    return alleZahlen && W.length > 2
      ? { id: "s" + i, name, zahl: true }
      : { id: "s" + i, name, werte: W.slice(0, 12), ja: W[0] };
  });
  const zeilen = D.map((z, nr) => ({
    ...Object.fromEntries(merkmale.map((m, i) => [m.id, m.zahl ? zahl(z[i]) : z[i]])),
    klasse: z[n - 1],
    name: "Zeile " + (nr + 2),
  }));
  return { merkmale, klassen, zeilen };
};

/* Die Oberfläche. daten:
     satz: "wurst", "muenchen" oder "staffel", oder eine eigene tabelle: { … }
     modus: "hand"      Man klickt auf eine Gruppe und wählt eine Frage
            "zaehlen"   dazu steht bei jeder Frage, wie viele Fehler übrig bleiben
            "automat"   Der Algorithmus baut den Baum, tiefe legt fest, wie weit
     training: 200, pruefung: 100    so viele Zeilen zum Trainieren und zum Testen
     testen: true       Testhunde mit Knopf       matrix: true  Tabelle mit den vier Feldern
     tiefe: 3           Startwert, tiefeWahl: true Schieberegler      kurve: true  Güte je Tiefe
     mengeWahl: true    Zahl der Trainingsdaten   merkmalWahl: true  Merkmale abschalten
     jury: true         bei der Hundestaffel: alte Listen oder neue, faire Prüfung, mit Vergleich der Gruppen
     eigene: true       eigene Tabelle aus Excel
   Zustand: baum, fragen (Zahl der Fragen), stufen (Tiefe des Baums), falsch (Fehler im Training), training (Quote), test { richtig, n, quote,
   felder }, getestet (so oft), tiefe, probiert (Tiefen, die man sich angesehen hat), menge, mengen, merkmale (erlaubte), fair, versuche
   (bei der Staffel: { ohne: […], fair, lang, kurz }), umwege (schlechtere Fragen im Modus zaehlen), eigeneDaten (Zahl der Zeilen) */
KI.PROGRAMME.baum = {
  name: "Baumschule",
  bau(raum, d, W) {
    const FARBEN = ["#d9480f", "#2b8a3e", "#1864ab", "#862e9c", "#e67700", "#495057"];
    const modus = d.modus || "hand";
    let T, lehr, pruefung; // Tabelle, Zeilen zum Trainieren, Zeilen zum Testen
    const w = {
      baum: null,
      fragen: 0,
      stufen: 0,
      falsch: 0,
      training: 0,
      test: null,
      getestet: 0,
      tiefe: d.tiefe ?? 3,
      probiert: [],
      menge: d.training || 0,
      mengen: [],
      merkmale: [],
      fair: false,
      versuche: [],
      umwege: 0,
      eigeneDaten: 0,
      stand: () => ({
        ...KI.kopie({ ...w, baum: null }),
        muster: muster(w.baum),
        tabelle: w.eigeneDaten ? T : null,
        menge2: lehr.length,
      }),
      setze({ muster: m, tabelle, menge2, ...rest }) {
        Object.assign(w, rest);
        if (tabelle) nimm(tabelle, true);
        else lade(true);
        if (menge2) lehr = T.zeilen.slice(0, menge2);
        w.baum = KI.Baum.fuelle(KI.kopie(m), lehr);
        baue();
      },
    };
    const muster = k => (k.f ? { f: k.f, ja: muster(k.ja), nein: muster(k.nein) } : {});
    const q = x => raum.querySelector(x);
    let gewaehlt = null; // Pfad der angeklickten Gruppe, etwa "jn"
    const farbe = k => (T.farben || FARBEN)[T.klassen.indexOf(k)];
    const am = pfad => [...pfad].reduce((k, x) => (x == "j" ? k.ja : k.nein), w.baum);
    const gross = () => lehr.length > 20;
    const bilder = () => T.merkmale.some(m => m.id == "ohren") && T.merkmale.some(m => m.id == "beine");

    const lade = leise => {
      const S = d.tabelle || KI.DATEN[d.satz || "wurst"](...(d.satz == "staffel" ? [w.fair] : []));
      nimm(S, leise);
    };
    const nimm = (S, leise) => {
      T = S;
      const n = S.test ? S.zeilen.length : w.menge || Math.round(S.zeilen.length * 0.7);
      lehr = S.zeilen.slice(0, n);
      pruefung = S.test || S.zeilen.slice(-(d.pruefung || Math.max(1, S.zeilen.length - n)));
      if (!leise || !w.merkmale.length) w.merkmale = S.merkmale.map(m => m.id);
      gewaehlt = null;
      if (!leise) wachse();
    };
    const wachse = () => {
      w.baum =
        modus == "automat" ? KI.Baum.wachse(lehr, T, { tiefe: w.tiefe, erlaubt: w.merkmale }) : { z: lehr };
      miss();
    };
    const miss = () => {
      w.fragen = KI.Baum.knoten(w.baum);
      w.stufen = KI.Baum.tiefe(w.baum);
      const t = KI.Baum.pruefe(w.baum, lehr, T);
      w.falsch = t.n - t.richtig;
      w.training = t.quote;
      if (modus == "automat") w.test = KI.Baum.pruefe(w.baum, pruefung, T);
      else w.test = null;
      if (d.jury) {
        const quote = b => {
          const G = pruefung.filter(z => z.geeignet && z.beine == b);
          return G.filter(z => KI.Baum.sag(w.baum, z, T) == T.klassen[0]).length / G.length;
        };
        w.gruppen = { lang: quote("lang"), kurz: quote("kurz") };
        const ohne = T.merkmale.map(m => m.id).filter(m => !w.merkmale.includes(m));
        const alt = w.versuche.find(v => v.fair == w.fair && v.ohne.join() == ohne.join());
        if (!alt) w.versuche.push({ fair: w.fair, ohne, ...w.gruppen });
      }
    };

    /* ---------- Aufbau ---------- */
    const baue = () => {
      raum.innerHTML = `${W.kopf(
        modus == "automat"
          ? `<img src="${KISTAND.bild("kopf-astrid")}" alt=""><p><b>${T.zeilen.length} ${bilder() ? "Hunde" : "Zeilen"}:</b> ${lehr.length} zum Trainieren, ${pruefung.length} zum Testen</p>${d.eigene ? '<button type="button" data-tun="eigene">Eigene Tabelle</button>' : ""}`
          : `<img src="${KISTAND.bild("kopf-astrid")}" alt=""><p><b>Klick auf eine Gruppe</b> und stell ihr eine Frage.</p>${d.testen ? '<button type="button" class="ki-haupt" data-tun="testen">Testen</button>' : ""}`,
      )}<div class="ki-bau"><div class="ki-krone${gross() ? " gross" : ""}"></div><aside class="ki-neben"></aside></div>`;
      raum.onclick = klick;
      raum.oninput = regle;
      male();
    };
    const male = () => {
      // Steht daneben gerade die Liste mit den Fragen, kann der Baum weniger Platz haben. Deshalb zuerst die Klasse
      q(".ki-bau").classList.toggle("fragt", gewaehlt != null);
      q(".ki-krone").innerHTML = gross() ? "" : `<div class="ki-klein">${ast(w.baum, "")}</div>`;
      if (gross()) gestrueppe();
      else passe();
      neben();
    };

    /* ---------- Kleiner Baum mit Karten ---------- */
    const hund = (z, mehr = "") =>
      `<figure class="ki-hk" style="--f:${farbe(z.klasse)}" title="${z.name}">${bilder() ? KI.hundebild({ ...z, flecken: z.flecken == "ja", halsband: z.halsband == "ja" }) : ""}<figcaption><b>${z.name}</b>${mehr || `<span>${z.klasse}</span>`}</figcaption></figure>`;
    const ast = (k, pfad) => {
      const an = gewaehlt == pfad;
      if (k.f)
        return `<div class="bm"><div class="bm-frage">${KI.Baum.text(k.f, T)}<button type="button" data-weg="${pfad}" aria-label="Frage wieder wegnehmen">×</button></div><div class="bm-kinder"><div class="bm-ast"><i>ja</i>${ast(k.ja, pfad + "j")}</div><div class="bm-ast"><i>nein</i>${ast(k.nein, pfad + "n")}</div></div></div>`;
      const rein = !KI.Baum.fehler(k.z);
      return `<div class="bm"><div class="bm-blatt${an ? " an" : ""}${rein ? " rein" : ""}" ${rein ? "" : `data-gruppe="${pfad}" tabindex="0" role="button" aria-label="Gruppe mit ${k.z.length} Hunden: Frage stellen"`} style="--f:${farbe(KI.Baum.mehrheit(k.z, T.klassen))}"><div class="bm-hunde">${k.z.map(z => hund(z)).join("")}</div><p>${rein ? `<b>${k.z[0]?.klasse || ""}</b>` : an ? "Welche Frage?" : "Frage stellen"}</p></div></div>`;
    };
    // Passt der Baum nicht, wird er kleiner
    const passe = () => {
      const K = q(".ki-krone"),
        B = q(".ki-klein");
      if (!B) return;
      B.style.zoom = 1;
      const k = Math.min(
        1,
        (K.clientWidth - 8) / B.scrollWidth,
        K.clientHeight > 200 ? (K.clientHeight - 8) / B.scrollHeight : 1,
      );
      B.style.zoom = Math.max(0.5, k).toFixed(3);
    };

    /* ---------- Großer Baum als Zeichnung ---------- */
    const gestrueppe = () => {
      const K = q(".ki-krone");
      const B = Math.max(280, K.clientWidth),
        H = Math.max(240, Math.min(K.clientHeight || 420, 560));
      const blaetter = [];
      const geh = (k, t, pfad) => {
        const p = { k, t, pfad };
        if (k.f) {
          p.j = geh(k.ja, t + 1, pfad + "j");
          p.n = geh(k.nein, t + 1, pfad + "n");
          p.x = (p.j.x + p.n.x) / 2;
          p.b = p.j.b + p.n.b;
        } else {
          p.x = blaetter.length + 0.5;
          p.b = 1;
          blaetter.push(p);
        }
        return p;
      };
      const wurzel = geh(w.baum, 0, "");
      const tief = Math.max(1, KI.Baum.tiefe(w.baum));
      const sx = (B - 16) / blaetter.length,
        n0 = lehr.length;
      const groesse = p => KI.klemme(5 + 17 * Math.sqrt(p.k.z.length / n0), 4, Math.max(4, sx * 0.47));
      // Passt unter jedes Blatt ein Wort? Sonst erklärt eine Zeile darunter die Farben
      const beschriftet = sx > Math.max(...T.klassen.map(k => k.length)) * 8 + 6;
      const oben = 34,
        unten = beschriftet ? Math.max(...blaetter.map(groesse)) * 1.7 + 22 : 44,
        sy = (H - oben - unten) / tief;
      const ort = p => [8 + p.x * sx, oben + p.t * sy];
      let linien = "",
        knoten = "";
      const zeichne = p => {
        const [x, y] = ort(p);
        if (p.k.f) {
          for (const [c, wort] of [
            [p.j, "ja"],
            [p.n, "nein"],
          ]) {
            const [x2, y2] = ort(c);
            linien += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}C${x.toFixed(1)} ${(y + sy * 0.55).toFixed(1)} ${x2.toFixed(1)} ${(y2 - sy * 0.55).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" style="stroke-width:${(2.5 + 15 * Math.sqrt(c.k.z.length / n0)).toFixed(1)}"/>`;
            if (c.b * sx > 50 && sy > 46)
              knoten += `<text class="wort" x="${((x + x2) / 2 + (c == p.j ? -13 : 13)).toFixed(1)}" y="${((y + y2) / 2).toFixed(1)}">${wort}</text>`;
            zeichne(c);
          }
          const text = KI.Baum.text(p.k.f, T);
          const breit = text.length * 7.3 + 16;
          const platz = p.b * sx;
          knoten += `<g class="frage${gewaehlt == p.pfad ? " an" : ""}" data-knoten="${p.pfad}" tabindex="0" role="button" aria-label="${KI.esc(text)}">${
            platz > breit * 0.96 && sy > 38
              ? `<rect x="${KI.klemme(x - breit / 2, 1, B - breit - 1).toFixed(1)}" y="${(y - 14).toFixed(1)}" width="${breit.toFixed(1)}" height="28" rx="9"/><text x="${KI.klemme(x, breit / 2 + 1, B - breit / 2 - 1).toFixed(1)}" y="${(y + 5).toFixed(1)}">${KI.esc(text)}</text>`
              : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(4.5, Math.min(8, sx * 0.5)).toFixed(1)}"/>`
          }</g>`;
        } else {
          const kl = KI.Baum.mehrheit(p.k.z, T.klassen);
          const r = groesse(p);
          knoten += `<g class="blatt${gewaehlt == p.pfad ? " an" : ""}" data-knoten="${p.pfad}" tabindex="0" role="button" aria-label="${kl}, ${p.k.z.length} Trainingsdaten"><path style="fill:${farbe(kl)}" d="M0 ${-r}C${r} ${-r * 0.9} ${r * 1.05} ${r * 0.4} 0 ${r * 1.15}C${-r * 1.05} ${r * 0.4} ${-r} ${-r * 0.9} 0 ${-r}Z" transform="translate(${x.toFixed(1)} ${(y + r * 0.5).toFixed(1)})"/>${beschriftet ? `<text x="${x.toFixed(1)}" y="${(y + r * 1.7 + 15).toFixed(1)}">${kl}</text>` : ""}</g>`;
        }
      };
      zeichne(wurzel);
      const legende = beschriftet
        ? ""
        : `<text class="legende" x="${B / 2}" y="${H - 6}">${T.klassen.map(k => `<tspan style="fill:${farbe(k)}">●</tspan> ${KI.esc(k)}`).join("  ")}</text>`;
      K.innerHTML = `<svg viewBox="0 0 ${B} ${H}" style="height:${H}px" class="ki-gestruepp"><g class="aeste">${linien}</g>${knoten}${legende}</svg>`;
    };

    /* ---------- Rechte Spalte ---------- */
    const balken = (name, x, f) =>
      `<div class="ki-balken"><span>${name}</span><i><b style="width:${(x * 100).toFixed(1)}%;background:${f}"></b></i><em>${KI.prozent(x)}</em></div>`;
    const neben = () => {
      const N = q(".ki-neben");
      if (eigenesFenster) return (N.innerHTML = eigenesFenster());
      if (gewaehlt != null && modus != "automat") return (N.innerHTML = fragenliste());
      let h = "";
      if (modus == "automat") {
        if (gewaehlt != null) {
          const k = am(gewaehlt);
          const n = KI.Baum.zaehle(k.z);
          h += `<div class="ki-karte"><h3>${k.f ? KI.esc(KI.Baum.text(k.f, T)) : "Blatt: " + KI.esc(KI.Baum.mehrheit(k.z, T.klassen))}</h3><p>Hier landen ${k.z.length} Trainingsdaten: ${T.klassen.map(x => `<b style="color:${farbe(x)}">${n[x] || 0} ${KI.esc(x)}</b>`).join(", ")}.</p></div>`;
        }
        h += `<div class="ki-karte">${
          d.tiefeWahl
            ? `<label class="ki-regler"><span>Tiefe des Baums <b>${w.tiefe}</b></span><input type="range" min="0" max="10" value="${w.tiefe}" data-regler="tiefe" aria-label="Tiefe des Baums"></label>`
            : ""
        }${d.mengeWahl ? `<label class="ki-regler"><span>Trainingsdaten <b>${lehr.length}</b></span><input type="range" min="0" max="5" value="${STUFEN().indexOf(lehr.length)}" data-regler="menge" aria-label="Zahl der Trainingsdaten"></label>` : ""}${d.jury ? "" : balken("Training", w.training, "#1d7ca1")}${balken("Test", w.test.quote, "#e08a00")}<p class="ki-klein">${w.fragen} ${w.fragen == 1 ? "Frage" : "Fragen"} im Baum</p></div>`;
        if (d.jury)
          h += `<div class="ki-karte"><h3>Gelernt aus</h3><div class="ki-reiter"><button type="button" data-fair="0" aria-pressed="${!w.fair}">alten Listen</button><button type="button" data-fair="1" aria-pressed="${w.fair}">fairer Prüfung</button></div><h3>Von den geeigneten Hunden werden genommen:</h3>${balken("lange Beine", w.gruppen.lang, "#2b8a3e")}${balken("kurze Beine", w.gruppen.kurz, "#d9480f")}</div>`;
        if (d.merkmalWahl)
          h += `<div class="ki-karte"><h3>Merkmale, die zählen</h3><div class="ki-merkmale">${T.merkmale.map(m => `<label><input type="checkbox" data-m="${m.id}"${w.merkmale.includes(m.id) ? " checked" : ""}>${KI.esc(m.name)}</label>`).join("")}</div></div>`;
        if (d.matrix) h += matrix();
        if (d.kurve) h += kurve();
      } else if (w.test) {
        h = `<div class="ki-karte"><h3>Test: ${w.test.richtig} von ${w.test.n} richtig</h3><div class="ki-testhunde">${pruefung
          .map(z => {
            const s = KI.Baum.sag(w.baum, z, T);
            return hund(z, `<span>Baum: ${s}</span>`).replace(
              'class="ki-hk"',
              `class="ki-hk ${s == z.klasse ? "k-ja" : "k-nein"}"`,
            );
          })
          .join("")}</div></div>`;
      } else
        h = `<div class="ki-karte"><h3>Dein Baum</h3><p>${w.fragen} ${w.fragen == 1 ? "Frage" : "Fragen"}, <b>${w.falsch ? `${w.falsch} ${w.falsch == 1 ? "Hund steht" : "Hunde stehen"} falsch` : "alle Hunde richtig"}</b></p><p class="ki-klein">In jeder Gruppe gewinnt die Mehrheit.</p></div>`;
      N.innerHTML = h;
    };
    const fragenliste = () => {
      const Z = am(gewaehlt).z;
      const F = KI.Baum.fragen(Z, T);
      // Feste Reihenfolge, sonst stünde die beste immer oben
      F.sort((a, b) => a.nr - b.nr);
      const zahl = L =>
        T.klassen
          .map(k => `<b style="color:${farbe(k)}">${L.filter(z => z.klasse == k).length}</b>`)
          .join(" : ");
      return `<div class="ki-karte ki-fragenliste"><h3>Was willst du fragen?</h3>${
        modus == "zaehlen"
          ? `<p class="ki-klein">${T.klassen.map(k => `<b style="color:${farbe(k)}">${KI.esc(k)}</b>`).join(" : ")}</p>`
          : ""
      }${
        F.map(
          (x, i) =>
            `<button type="button" data-frage="${i}"><span>${KI.esc(KI.Baum.text(x.f, T))}</span>${modus == "zaehlen" ? `<em>${x.fehler} Fehler</em><small>ja ${zahl(x.ja)}, nein ${zahl(x.nein)}</small>` : ""}</button>`,
        ).join("") || "<p>Hier trennt keine Frage mehr.</p>"
      }<button type="button" data-tun="zu">Abbrechen</button></div>`;
    };
    const matrix = () => {
      const f = w.test.felder;
      const [a, b] = T.klassen;
      if (T.klassen.length != 2) return "";
      return `<div class="ki-karte ki-matrix"><h3>Die vier Felder im Test</h3><table><tr><td></td><th>Baum: ${KI.esc(a)}</th><th>Baum: ${KI.esc(b)}</th></tr><tr><th>ist: ${KI.esc(a)}</th><td class="gut">${f[a][a]}</td><td class="schlecht">${f[a][b]}</td></tr><tr><th>ist: ${KI.esc(b)}</th><td class="schlecht">${f[b][a]}</td><td class="gut">${f[b][b]}</td></tr></table></div>`;
    };
    const kurve = () => {
      const P = [...w.probiert].sort((a, b) => a - b);
      const werte = Array.from({ length: 11 }, (_, t) => {
        const k = KI.Baum.wachse(lehr, T, { tiefe: t, erlaubt: w.merkmale });
        return [KI.Baum.pruefe(k, lehr, T).quote, KI.Baum.pruefe(k, pruefung, T).quote];
      });
      const alle = P.length >= 6;
      return `<div class="ki-karte"><h3>Güte je Tiefe</h3>${
        alle
          ? KI.kurve({
              reihen: [
                { werte: werte.map(x => (x[0] - 0.5) * 2), farbe: "#1d7ca1", name: "Training" },
                { werte: werte.map(x => (x[1] - 0.5) * 2), farbe: "#e08a00", name: "Test" },
              ],
              von: "50 %",
              x: "Tiefe 0 bis 10",
              marken: [w.tiefe / 10],
            })
          : `<p>Stell mindestens sechs verschiedene Tiefen ein, dann erscheint die Kurve. Bisher: ${P.join(", ") || "keine"}</p>`
      }</div>`;
    };
    const STUFEN = () => [10, 20, 40, 80, 150, 200].filter(n => n <= T.zeilen.length - pruefung.length);

    /* ---------- Bedienen ---------- */
    w.teile = (pfad, text) => {
      const k = am(pfad);
      const F = KI.Baum.fragen(k.z, T);
      const x = F.find(x => KI.Baum.text(x.f, T) == text);
      if (!x) return false;
      const umweg = x.fehler > F[0].fehler;
      Object.assign(k, { f: x.f, ja: { z: x.ja }, nein: { z: x.nein } });
      gewaehlt = null;
      miss();
      male();
      if (modus == "zaehlen" && umweg) {
        w.umwege++;
        W.melde(`Das geht, aber bei einer anderen Frage bleiben nur ${F[0].fehler} Fehler übrig.`, "nein");
      } else W.melde("");
      W.pruefe();
      return true;
    };
    w.nimmWeg = pfad => {
      const k = am(pfad);
      ["f", "ja", "nein"].forEach(x => delete k[x]);
      gewaehlt = null;
      miss();
      male();
      W.pruefe();
    };
    w.testen = () => {
      w.test = KI.Baum.pruefe(w.baum, pruefung, T);
      w.getestet++;
      neben();
      W.pruefe();
    };
    w.stellTiefe = t => {
      w.tiefe = t;
      if (!w.probiert.includes(t)) w.probiert.push(t);
      gewaehlt = null;
      wachse();
      male();
      W.pruefe();
    };
    w.stellMenge = n => {
      lehr = T.zeilen.slice(0, n);
      w.menge = n;
      if (!w.mengen.includes(n)) w.mengen.push(n);
      gewaehlt = null;
      wachse();
      baue();
      W.pruefe();
    };
    w.stellMerkmal = (m, an) => {
      w.merkmale = T.merkmale.map(x => x.id).filter(x => (x == m ? an : w.merkmale.includes(x)));
      gewaehlt = null;
      wachse();
      male();
      W.pruefe();
    };
    w.nimmJury = fair => {
      w.fair = fair;
      const M = w.merkmale;
      lade(true);
      w.merkmale = M;
      wachse();
      baue();
      W.pruefe();
    };
    const regle = e => {
      const r = e.target.dataset.regler;
      if (r == "tiefe") {
        w.stellTiefe(+e.target.value);
        q('[data-regler="tiefe"]').focus();
      }
      if (r == "menge") {
        w.stellMenge(STUFEN()[+e.target.value] || STUFEN().at(-1));
        q('[data-regler="menge"]').focus();
      }
      if (e.target.dataset.m) w.stellMerkmal(e.target.dataset.m, e.target.checked);
    };
    const klick = e => {
      const k = e.target.closest("button, [data-gruppe], [data-knoten]");
      if (!k) return;
      const D = k.dataset;
      if (D.weg != null) w.nimmWeg(D.weg);
      else if (D.gruppe != null) {
        gewaehlt = gewaehlt == D.gruppe ? null : D.gruppe;
        w.test = null;
        male();
      } else if (D.knoten != null) {
        gewaehlt = gewaehlt == D.knoten ? null : D.knoten;
        gestrueppe();
        neben();
      } else if (D.frage != null) {
        const F = KI.Baum.fragen(am(gewaehlt).z, T).sort((a, b) => a.nr - b.nr);
        w.teile(gewaehlt, KI.Baum.text(F[+D.frage].f, T));
      } else if (D.fair != null) w.nimmJury(D.fair == "1");
      else if (D.tun == "zu") {
        gewaehlt = null;
        male();
      } else if (D.tun == "testen") w.testen();
      else if (D.tun == "eigene") {
        eigenesFenster = eingabe;
        neben();
        q("textarea").focus();
      } else if (D.tun == "zurueck") {
        eigenesFenster = null;
        neben();
      } else if (D.tun == "uebernehmen") w.einlesen(q("textarea").value);
    };
    raum.addEventListener("keydown", e => {
      if ((e.key == "Enter" || e.key == " ") && e.target.matches("[data-gruppe], [data-knoten]")) {
        e.preventDefault();
        klick(e);
      }
    });

    /* ---------- Eigene Tabelle ---------- */
    let eigenesFenster = null;
    const eingabe = () =>
      `<div class="ki-karte"><h3>Eigene Tabelle</h3><p>Markiere deine Tabelle in Excel, kopiere sie und füge sie hier ein. Oben stehen die Überschriften, ganz rechts das Ergebnis.</p><textarea rows="7" aria-label="Tabelle" placeholder="Alter&#9;Größe&#9;Ergebnis"></textarea><div class="ki-knoepfe"><button type="button" class="ki-haupt" data-tun="uebernehmen">Baum wachsen lassen</button><button type="button" data-tun="zurueck">Abbrechen</button></div></div>`;
    w.einlesen = text => {
      const S = KI.Baum.lies(text);
      if (S.fehler) return W.melde(S.fehler, "nein");
      // Gemischt, sonst stehen vielleicht alle gleichen Ergebnisse beieinander
      S.zeilen = KI.misch(S.zeilen, KI.wuerfel(3));
      eigenesFenster = null;
      w.menge = 0;
      w.merkmale = [];
      w.eigeneDaten = S.zeilen.length;
      nimm(S);
      baue();
      W.melde(`${S.zeilen.length} Zeilen gelesen. Ergebnisse: ${S.klassen.map(KI.esc).join(", ")}.`, "ja");
      W.pruefe();
    };

    lade();
    baue();
    if (modus == "automat" && d.tiefeWahl) w.probiert = [w.tiefe];
    if (typeof ResizeObserver != "undefined") {
      let b = 0;
      new ResizeObserver(() => {
        const K = q(".ki-krone");
        if (!K || !K.clientWidth || Math.abs(K.clientWidth - b) < 4) return;
        b = K.clientWidth;
        gross() ? gestrueppe() : passe();
      }).observe(raum);
    }
    return w;
  },
};

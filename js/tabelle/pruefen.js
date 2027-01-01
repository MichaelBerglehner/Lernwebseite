/* Rechnen wie Excel, Teil 3: der Excel-Check in den Modulen 2.2.1 und 2.2.2.

   In den Inhalten steht { art: "arbeitsmappe", titel, min, dateien, bild, alt, auftraege: [{ t, tipp, p: { … } }] }.
   Liste, Tipps und das Feld für die Datei baut js/lernen/dateicheck.js. Die Datei wird im Browser gelesen.

   Das prüft p, der Reihe nach:
   blatt        "Zeugen"                            Auf diesem Blatt geht es weiter (muss als Erstes stehen)
   formel       { z: "D4:D9", soll: "=B4*C4" }      In jeder Zelle steht eine Formel, und sie rechnet dasselbe wie soll.
                                                    soll gilt für die erste Zelle und wird wie in Excel kopiert.
                  muss: ["WENN"]                    diese Funktionen kommen vor
                  proben: [{ C4: 74 }, …]           Damit wird die erste Zelle zusätzlich nachgerechnet, zum Beispiel genau
                                                    an der Grenze. Auch „Blatt!B2“ geht.
                  fest: true                        keine Proben mit veränderten Zahlen
                  hinweis: "…"                      kommt dazu, wenn das Ergebnis nicht stimmt
                Mehrere auf einmal: formel: [{ … }, { … }]
                Die Formel muss nicht gleich aussehen. Jeder Weg, der mit allen Zahlen stimmt, zählt.
   werte        { B2: 74, B3: "Wiebke" }            eingetippte Werte
   zahlenformat { z: "C4:C9", so: [[2.5, "2,50 mg"]] }   So sieht 2,5 in diesen Zellen aus.
                                                    farbe: [[-2, "rot"]]: −2 erscheint in dieser Schriftfarbe
   stil         { z: "A3:F3", fett, fuellung, rahmen, mitte }   Farben als Wort, zum Beispiel "grün", oder true
   sortiert     { z: "A5:C12", nach: [["C", "ab"], ["A", "auf"]], zeilen: ["Hornisse|25|700", …] }
                                                    z: nur die Daten, die Überschriften stehen in der Zeile darüber.
                                                    zeilen: So gehören die Werte zusammen, in beliebiger Reihenfolge
   bedingt      { z: "B4:B9", wenn: "=B4>10", farbe: "rot" }   bedingte Formatierung, auch mehrere als Liste
                                                    Andere Farben aus weiteren Regeln stören nicht
                { z: "B4:M15", art: "farbskala" }   oder "balken", "symbole"
   blaetter     ["Deckblatt", "Zeugen"]             diese Blätter gibt es
   bezug        { z: "B4:B8", blatt: "Zeugen" }     in der Formel steht ein Bezug auf ein anderes Blatt
   diagramm     { art: "saeule", namen: "A4:A8", werte: "B4:B8", titel, x, y, null }   null: Die Achse beginnt bei 0
   gueltig      { z: "B4:B20", gut: [1, 50], schlecht: [0, 51], liste, meldung, fehler }   Datenüberprüfung
   filter       { z: "A5:F30", zeigt: "=C5=\"Falter\"" }   Nur diese Zeilen sind noch zu sehen (z ohne Überschriften)
   schutz       { frei: "B4:B9,D2", gesperrt: "D4:D9", versteckt: "D4:D9", kennwort: false }   Blattschutz ist an.
                                                    Mit blatt: false zählt nur, wie die Zellen eingestellt sind
   struktur     true                                Der Aufbau der Arbeitsmappe ist geschützt
   zufall       { z: "B5:B9", von: 1, bis: 200 }    Die Formel zieht ganze Zahlen aus diesem Bereich
   fest         { z: "C5:C9", von: 1, bis: 200 }    Dort stehen ganze Zahlen ohne Formel
   zellen       { B2: /^Wespe/i }                   Text passt zu einem Muster */
const EXCELCHECK = (() => {
  const T = TABELLE;
  const liste = x => (Array.isArray(x) ? x : [x]);
  const nice = v =>
    v instanceof T.Fehler
      ? v.code
      : v == null || v === ""
        ? "nichts"
        : typeof v == "string"
          ? `„${v}“`
          : T.text(typeof v == "number" ? +v.toPrecision(9) : v);
  const glatt = t =>
    String(t)
      .replace(/[\u00a0\u202f]/g, " ")
      .trim();

  const gleich = (a, b) => {
    if (a instanceof T.Fehler || b instanceof T.Fehler) return a?.code == b?.code;
    if (a == null) a = typeof b == "string" ? "" : 0;
    if (b == null) b = typeof a == "string" ? "" : 0;
    if (typeof a == "number" && typeof b == "number")
      return Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
    if (typeof a == "string" && typeof b == "string") return glatt(a).toLowerCase() == glatt(b).toLowerCase();
    return a === b;
  };

  // Zahl schön zeigen, so wie sie in der Zelle steht
  const alsZelle = (d, a, v) => {
    if (typeof v != "number") return nice(v);
    const s = EXCELDATEI.stil(d, d.B, a);
    const t = T.zeig(v, s.code, true);
    return !t.t || t.eng || t.falsch ? nice(v) : t.datum || /[€%a-z]/i.test(t.t) ? t.t : nice(v);
  };

  /* ---------- Formeln nachrechnen ---------- */
  const fremd = f => T.alle(f).some(k => (k.n == "fn" && !Object.hasOwn(T.FN, k.w)) || k.n == "name");

  // Alle eingetippten Zahlen, von denen eine Formel abhängt: [[Blatt, Adresse, Wert], …]
  function zutaten(d, f, blatt) {
    const L = new Map();
    const da = new Set();
    const geh = (e, b) => {
      for (const k of T.alle(e)) {
        if (k.n != "ref" && k.n != "bereich") continue;
        const B = EXCELDATEI.blatt(d, k.blatt || b);
        if (!B) continue;
        const [a, c] = k.n == "ref" ? [k, k] : [k.a, k.b];
        for (let z = Math.min(a.z, c.z); z <= Math.min(Math.max(a.z, c.z), 400); z++)
          for (let s = Math.min(a.s, c.s); s <= Math.max(a.s, c.s); s++) {
            const ad = T.name(s, z);
            const key = B.name + "!" + ad;
            if (da.has(key)) continue;
            da.add(key);
            const q = B.zellen.get(ad);
            if (!q) continue;
            if (q.f) geh(q.f, B.name);
            else if (typeof q.w == "number") L.set(key, [B.name, ad, q.w]);
          }
      }
    };
    geh(f, blatt);
    return [...L.values()];
  }
  // Andere Zahlen derselben Art: ganze Zahlen bleiben ganz, Uhrzeiten bleiben unter 1
  const anders = (v, n) => {
    const q = [1.37, 0.58, 1.9][n % 3];
    if (v > 20000 && v < 80000) return v + [3, -11, 40][n % 3];
    if (v === 0) return [2, 5, 1][n % 3];
    // Uhrzeiten ändern sich nur um ein paar Minuten, damit der Anfang vor dem Ende bleibt
    if (v > 0 && v < 1 && Math.abs(v * 1440 - Math.round(v * 1440)) < 1e-6)
      return Math.round(v * 1440 + [7, 13, 4][n % 3]) / 1440;
    if (v > 0 && v < 1) return +((v * q) % 1).toPrecision(4);
    const x = v * q;
    const nk = (String(v).split(".")[1] || "").length;
    const y = +x.toFixed(Math.min(nk, 4));
    return y == v ? v + 1 : y;
  };

  function rechne(d, e, blatt, a) {
    const o = T.ort(a);
    try {
      const v = d.werk.rechne(e, blatt, o.s, o.z);
      return Array.isArray(v) ? (v.length == 1 && v[0].length == 1 ? v[0][0] : new T.Fehler("#WERT!")) : v;
    } catch (f) {
      if (f instanceof T.Fehler) return f;
      throw f;
    }
  }

  function pruefeFormel(d, w) {
    const B = d.B;
    const Z = T.zellen(w.z);
    const erst = T.ort(Z[0]);
    const soll = T.lies(w.soll);
    const extra = w.hinweis ? " " + w.hinweis : "";
    const werk = d.werk;
    werk.neu();
    const F = [];
    for (const a of Z) {
      const q = B.zellen.get(a);
      const leer = !q || (!q.f && (q.w == null || q.w === ""));
      if (leer)
        return a == Z[0]
          ? `In ${a} fehlt noch die Formel.`
          : `In ${a} steht noch nichts. Zieh die Formel bis ${Z[Z.length - 1]}.`;
      if (!q.f) {
        if (typeof q.w == "string" && /^\s*'?=/.test(q.w))
          return `In ${a} steht die Formel als Text. Stell die Zelle auf {Start > Zahlenformat > Standard} und tippe die Formel neu.`;
        return `In ${a} steht ein fester Wert. Lass Excel rechnen: Jede Formel beginnt mit =.`;
      }
      const o = T.ort(a);
      F.push({ a, f: q.f, soll: T.schieb(soll, o.s - erst.s, o.z - erst.z), o });
    }
    const FN = new Set(
      T.alle(F[0].f)
        .filter(k => k.n == "fn")
        .map(k => k.w),
    );
    for (const m of w.muss || [])
      if (![].concat(m).some(x => FN.has(x)))
        return `Löse das in ${Z[0]} mit der Funktion ${[].concat(m)[0]}.`;
    const ist = x => werk.roh(B.name, x.o.s, x.o.z);

    // Welche Adressen sollen beim Kopieren stehen bleiben? Sie müssen in jeder Zeile gleich heißen
    const adressen = f =>
      T.alle(f)
        .filter(k => k.n == "ref" || k.n == "bereich")
        .map(k => T.deutsch(k));
    const ohneDollar = t => t.replace(/\$/g, "");
    const fest = [
      ...new Set(
        adressen(soll).filter(t =>
          t
            .replace(/^.*!/, "")
            .split(":")
            .every(p => /^\$[A-Z]+\$\d+$/.test(p)),
        ),
      ),
    ];
    const erste = adressen(F[0].f).map(ohneDollar);
    const wieoft = (L, t) => L.filter(x => x == ohneDollar(t)).length;
    const gewandert = x => fest.find(t => wieoft(adressen(x.f).map(ohneDollar), t) < wieoft(erste, t));
    const klebe = (x, t) =>
      `Beim Kopieren ist ${ohneDollar(t)} mitgewandert, in ${x.a} steht eine andere Adresse. Kleb sie in ${Z[0]} mit <b>F4</b> fest (${t}) und zieh die Formel noch einmal.`;

    for (const x of F) {
      const v = ist(x);
      const s = rechne(d, x.soll, B.name, x.a);
      if (gleich(v, s)) continue;
      if (x.a == Z[0]) {
        if (v instanceof T.Fehler) return `In ${x.a} steht ${v.code}. ${FEHLER[v.code] || ""}${extra}`;
        return `In ${x.a} kommt ${alsZelle(d, x.a, v)} heraus. Richtig ist ${alsZelle(d, x.a, s)}.${extra}`;
      }
      const anfang = `${Z[0]} stimmt, aber in ${x.a} kommt ${alsZelle(d, x.a, v)} heraus statt ${alsZelle(d, x.a, s)}.`;
      const weg = gewandert(x);
      if (weg) return `${anfang} ${klebe(x, weg)}`;
      const kopiert = T.muster(x.f, x.o.s, x.o.z) == T.muster(F[0].f, erst.s, erst.z);
      return `${anfang}${kopiert ? extra || " Prüfe die Formel mit den Zahlen aus dieser Zeile." : ` Kopiere die Formel aus ${Z[0]} mit dem Ausfüllkästchen.`}`;
    }
    // Zufällig richtig, aber beim nächsten Wert falsch
    for (const x of F.slice(1)) {
      const weg = gewandert(x);
      if (weg) return `Jetzt stimmen die Ergebnisse nur zufällig. ${klebe(x, weg)}`;
    }
    if (F.some(x => fremd(x.f))) return true;

    /* Stimmt die Formel auch mit anderen Zahlen? Zuerst die vorgegebenen Proben, dann jede Zutat einzeln */
    const probe = (L, x) => {
      werk.neu();
      for (const [b, a, v] of L) werk.setze(b, a, v);
      const v = ist(x);
      const s = rechne(d, x.soll, B.name, x.a);
      werk.neu();
      return gleich(v, s) ? null : [v, s];
    };
    for (const p of w.proben || []) {
      const L = Object.entries(p).map(([k, v]) => {
        const m = /^(?:(.+)!)?([A-Z]+\d+)$/.exec(k);
        return [m[1] || B.name, m[2], typeof v == "string" && v[0] == "=" ? { f: T.lies(v) } : { w: v }];
      });
      const r = probe(L, F[0]);
      if (r) {
        const zeigt = (k, v) => (/!/.test(k) ? nice(v) : alsZelle(d, k, v));
        const was = Object.entries(p)
          .map(([k, v]) => `in ${k} ${zeigt(k, v)}`)
          .join(" und ");
        return `Fast! Steht ${was}, kommt in ${Z[0]} ${nice(r[0])} heraus statt ${nice(r[1])}.${extra}`;
      }
    }
    if (w.fest) return true;
    for (const x of F.length > 2 ? [F[0], F[F.length - 1]] : F) {
      const L = [
        ...new Map(
          [...zutaten(d, x.soll, B.name), ...zutaten(d, x.f, B.name)].map(q => [q[0] + "!" + q[1], q]),
        ).values(),
      ];
      // Bei langen Listen genügen ein paar Zellen
      const M = L.length > 14 ? [...L.slice(0, 7), ...L.slice(-7)] : L;
      for (const [b, a, v] of M)
        for (const n of [0, 1]) {
          const neu = anders(v, n);
          const r = probe([[b, a, { w: neu }]], x);
          if (r)
            return `${x.a} stimmt nur mit den Zahlen von jetzt. Ändere ich ${b == B.name ? "" : b + "!"}${a} auf ${alsZelle(d, a, neu)}, kommt ${alsZelle(d, x.a, r[0])} heraus statt ${alsZelle(d, x.a, r[1])}. Steht in der Formel eine abgetippte Zahl oder eine falsche Zelle?`;
        }
      if (L.length > 1) {
        const r = probe(
          L.map(([b, a, v], i) => [b, a, { w: anders(v, i) }]),
          x,
        );
        if (r)
          return `${x.a} stimmt nur mit den Zahlen von jetzt. Mit anderen Werten kommt etwas Falsches heraus. Steht in der Formel eine abgetippte Zahl?`;
      }
    }
    return true;
  }
  const FEHLER = {
    "#NAME?": "Excel kennt ein Wort nicht: Fehlen Anführungszeichen oder ist der Name der Funktion vertippt?",
    "#DIV/0!": "Hier wird durch 0 oder durch eine leere Zelle geteilt.",
    "#WERT!": "Hier wird mit Text gerechnet.",
    "#BEZUG!": "Eine Zelle, die in der Formel vorkommt, gibt es nicht mehr.",
    "#NV": "Der gesuchte Wert kommt in der Liste nicht vor.",
    "#ZAHL!": "Mit dieser Zahl geht die Rechnung nicht.",
  };

  /* ---------- Bedingte Formatierung nachrechnen ---------- */
  const deckt = (bereiche, a) => {
    const o = T.ort(a);
    return bereiche.some(b => {
      const [p, q = p] = b
        .split(":")
        .map(
          x => T.ort(x) || { s: T.spalte(x.replace(/\d|\$/g, "") || "A"), z: +x.replace(/\D/g, "") || 1e6 },
        );
      return (
        o.s >= Math.min(p.s, q.s) &&
        o.s <= Math.max(p.s, q.s) &&
        o.z >= Math.min(p.z, q.z) &&
        o.z <= Math.max(p.z, q.z)
      );
    });
  };
  const OP = {
    greaterThan: ">",
    lessThan: "<",
    greaterThanOrEqual: ">=",
    lessThanOrEqual: "<=",
    equal: "=",
    notEqual: "<>",
  };
  function trifft(d, B, r, a) {
    const o = T.ort(a);
    const v = d.werk.roh(B.name, o.s, o.z);
    const anker = T.ort(r.bereiche[0].split(":")[0]) || { s: 1, z: 1 };
    const w = i => rechne(d, T.schieb(r.formeln[i], o.s - anker.s, o.z - anker.z), B.name, a);
    const wahr = x => x === true || (typeof x == "number" && x != 0);
    const alleWerte = () =>
      r.bereiche
        .flatMap(b => T.zellen(b))
        .map(x => {
          const q = T.ort(x);
          return d.werk.roh(B.name, q.s, q.z);
        });
    const Z = () => alleWerte().filter(x => typeof x == "number");
    const t = () => T.text(v).toLowerCase();
    if (v instanceof T.Fehler && r.art != "expression") return r.art == "containsErrors";
    switch (r.art) {
      case "cellIs": {
        if (v == null && r.op != "equal" && r.op != "notEqual")
          return r.op == "between" ? false : r.op == "notBetween";
        if (r.op == "between" || r.op == "notBetween") {
          const [x, y] = [w(0), w(1)];
          const u = T.vgl(">=", v, x) && T.vgl("<=", v, y);
          const h = T.vgl(">=", v, y) && T.vgl("<=", v, x);
          return r.op == "between" ? u || h : !(u || h);
        }
        return OP[r.op] ? T.vgl(OP[r.op], v, w(0)) : false;
      }
      case "expression":
        return wahr(w(0));
      case "containsText":
      case "notContainsText":
      case "beginsWith":
      case "endsWith": {
        if (r.text === undefined) return wahr(w(0));
        const s = r.text.toLowerCase();
        const e =
          r.art == "beginsWith" ? t().startsWith(s) : r.art == "endsWith" ? t().endsWith(s) : t().includes(s);
        return r.art == "notContainsText" ? !e : e;
      }
      case "containsBlanks":
        return v == null || String(v).trim() === "";
      case "notContainsBlanks":
        return v != null && String(v).trim() !== "";
      case "duplicateValues":
      case "uniqueValues": {
        if (v == null || v === "") return false;
        const n = alleWerte().filter(x => gleich(x, v) && typeof x == typeof v).length;
        return r.art == "uniqueValues" ? n == 1 : n > 1;
      }
      case "top10": {
        if (typeof v != "number") return false;
        const L = Z().sort((x, y) => (r.unten ? x - y : y - x));
        const n = r.prozent ? Math.max(1, Math.floor((L.length * r.rang) / 100)) : r.rang;
        return r.unten ? v <= L[Math.min(n, L.length) - 1] : v >= L[Math.min(n, L.length) - 1];
      }
      case "aboveAverage": {
        if (typeof v != "number") return false;
        const L = Z();
        const m = L.reduce((x, y) => x + y, 0) / L.length;
        return r.ueber ? (r.auch ? v >= m : v > m) : r.auch ? v <= m : v < m;
      }
    }
    return false;
  }
  // Welche Farbe bekommt die Zelle durch die Regeln?
  function gefaerbt(d, B, a) {
    for (const r of B.bedingt) {
      if (["colorScale", "dataBar", "iconSet"].includes(r.art) || !deckt(r.bereiche, a) || !r.stil) continue;
      if (!trifft(d, B, r, a)) continue;
      const f =
        r.stil.fuellung ||
        (r.stil.farbe && r.stil.farbe != "#000000" ? r.stil.farbe : "") ||
        (r.stil.fett || r.stil.kursiv || r.stil.unter || Object.keys(r.stil.rahmen || {}).length
          ? "anders"
          : "");
      if (f)
        return {
          farbe: f == "anders" ? "anders" : EXCELDATEI.farbe(f),
          auch: r.stil.farbe ? EXCELDATEI.farbe(r.stil.farbe) : "",
          regel: r,
        };
    }
    return null;
  }

  /* ---------- Datenüberprüfung nachrechnen: Lässt Excel diesen Wert zu? ---------- */
  function erlaubt(d, B, a, v) {
    const r = B.gueltig.find(g => deckt(g.bereiche, a) && g.art != "none");
    if (!r) return { frei: true, ok: true };
    const o = T.ort(a);
    const anker = T.ort(r.bereiche[0].split(":")[0]) || o;
    const w = i => rechne(d, T.schieb(r.formeln[i], o.s - anker.s, o.z - anker.z), B.name, a);
    if (v == null || v === "") return { r, ok: r.leerOk };
    d.werk.neu();
    d.werk.setze(B.name, a, { w: v });
    const x = (() => {
      if (r.art == "custom") {
        const e = w(0);
        return e === true || (typeof e == "number" && e != 0);
      }
      if (r.art == "list") {
        const L =
          r.liste ||
          (() => {
            const o2 = T.schieb(r.formeln[0], o.s - anker.s, o.z - anker.z);
            try {
              return [d.werk.rechne(o2, B.name, o.s, o.z)].flat(2).filter(q => q != null);
            } catch (e) {
              return [];
            }
          })();
        return L.some(q => T.text(q).trim() === T.text(v).trim());
      }
      const z = r.art == "textLength" ? T.text(v).length : v;
      if (typeof z != "number") return false;
      if (r.art == "whole" && !Number.isInteger(z)) return false;
      if (r.op == "between") return z >= w(0) && z <= w(1);
      if (r.op == "notBetween") return z < w(0) || z > w(1);
      return T.vgl(OP[r.op], z, w(0));
    })();
    d.werk.neu();
    return { r, ok: x };
  }

  const FARBWORT = {
    rosa: ["rot", "rosa"],
    rot: ["rot", "rosa"],
    orange: ["orange", "gelb", "braun"],
    gelb: ["gelb", "orange"],
    grün: ["grün"],
    blau: ["blau", "lila"],
    grau: ["grau", "schwarz"],
    lila: ["lila", "blau", "rosa"],
  };
  const passtFarbe = (f, soll) => soll === true || (FARBWORT[soll] || [soll]).includes(f);
  const ZAHLWORT = [
    "keine",
    "eine",
    "zwei",
    "drei",
    "vier",
    "fünf",
    "sechs",
    "sieben",
    "acht",
    "neun",
    "zehn",
  ];
  const ART = {
    saeule: "Säulendiagramm",
    balken: "Balkendiagramm",
    linie: "Liniendiagramm",
    kreis: "Kreisdiagramm",
    ring: "Ringdiagramm",
    flaeche: "Flächendiagramm",
    punkte: "Punktdiagramm",
    netz: "Netzdiagramm",
  };

  const REGELN = {
    blatt: (d, n) => {
      d.B = EXCELDATEI.blatt(d, n);
      return d.B ? true : `In deiner Datei gibt es kein Blatt „${n}“. Hast du die richtige Datei ausgewählt?`;
    },
    formel: (d, L) => {
      for (const w of liste(L)) {
        const e = pruefeFormel(d, w);
        if (e !== true) return e;
      }
      return true;
    },
    werte: (d, W) => {
      for (const [a, s] of Object.entries(W)) {
        const q = d.B.zellen.get(a);
        const o = T.ort(a);
        const v = d.werk.roh(d.B.name, o.s, o.z);
        if (v == null || v === "") return `${a} ist noch leer.`;
        if (!gleich(v, s)) {
          if (typeof s == "number" && typeof v == "string")
            return `In ${a} steht Text. Tippe nur die Zahl ein, ohne Einheit.`;
          return `In ${a} steht ${q?.f ? alsZelle(d, a, v) : nice(v)}. Dort soll ${nice(s)} stehen.`;
        }
      }
      return true;
    },
    zellen: (d, W) => {
      for (const [a, [m, h]] of Object.entries(W)) {
        const o = T.ort(a);
        const v = T.text(d.werk.roh(d.B.name, o.s, o.z));
        if (!v) return `${a} ist noch leer.`;
        if (!m.test(v)) return h || `Schau dir ${a} noch einmal an.`;
      }
      return true;
    },
    zahlenformat: (d, L) => {
      for (const w of liste(L))
        for (const a of T.zellen(w.z)) {
          const o = T.ort(a);
          const v = d.werk.roh(d.B.name, o.s, o.z);
          if (typeof v == "string" && typeof w.so[0][0] == "number" && /\d/.test(v))
            return `In ${a} steht Text. Tippe nur die Zahl ein, die Einheit kommt aus dem Zahlenformat.`;
          const code = EXCELDATEI.stil(d, d.B, a).code;
          for (const [x, s] of w.so) {
            const t = T.zeig(x, code, true);
            if (glatt(t.t) != glatt(s)) {
              const jetzt = typeof v == "number" ? glatt(T.zeig(v, code, true).t) : "";
              return `${a} zeigt ${jetzt ? `jetzt „${jetzt}“. Aus` : "die Zahl noch nicht richtig. Aus"} ${nice(x)} soll „${s}“ werden.${w.hinweis ? " " + w.hinweis : ""}`;
            }
            const f = w.farbe?.find(q => q[0] == x);
            if (f && !passtFarbe(EXCELDATEI.farbe(t.farbe), f[1]))
              return `Die Zahl ${nice(x)} soll in ${a} ${f[1]} erscheinen. Dafür steht vorne im Code die Farbe in eckigen Klammern.`;
          }
        }
      return true;
    },
    stil: (d, L) => {
      for (const w of liste(L)) {
        const Z = T.zellen(w.z);
        for (const a of Z) {
          const s = EXCELDATEI.stil(d, d.B, a);
          const wo = Z.length > 1 ? `${Z[0]} bis ${Z[Z.length - 1]}` : a;
          if (w.fett && !s.fett) return `Mach die Schrift in ${wo} fett.`;
          if (
            w.fuellung &&
            (!s.fuellung ||
              !passtFarbe(EXCELDATEI.farbe(s.fuellung), w.fuellung) ||
              EXCELDATEI.farbe(s.fuellung) == "weiß")
          )
            return `Gib ${wo} eine ${w.fuellung === true ? "" : w.fuellung + "e "}Füllfarbe.`;
          if (w.rahmen && Object.keys(s.rahmen).length < 2) return `In ${a} fehlen noch die Rahmenlinien.`;
          if (w.mitte && s.waag != "center") return `Zentriere ${wo}.`;
        }
      }
      return true;
    },
    sortiert: (d, w) => {
      const [a, e] = w.z.split(":").map(T.ort);
      const W = (s, z) => d.werk.roh(d.B.name, s, z);
      if (w.zeilen) {
        const ist = [];
        for (let z = a.z; z <= e.z; z++)
          ist.push(Array.from({ length: e.s - a.s + 1 }, (_, i) => glatt(T.text(W(a.s + i, z)))).join("|"));
        const fehlt = w.zeilen.find(r => !ist.includes(r));
        if (fehlt) {
          const n = fehlt.split("|")[0];
          return ist.some(r => r.split("|")[0] == n)
            ? `Bei „${n}“ stehen jetzt falsche Werte in der Zeile. Wurde nur eine Spalte sortiert? Mach es mit <b>Strg + Z</b> rückgängig und klicke vor dem Sortieren nur <b>eine</b> Zelle der Tabelle an.`
            : `Die Zeile mit „${n}“ steht nicht mehr in ${w.z}.`;
        }
      }
      const N = w.nach.map(([s, r]) => [T.spalte(s), r]);
      for (let z = a.z; z <= e.z; z++)
        if (W(N[0][0], z) == null)
          return `In ${T.name(N[0][0], z)} steht noch nichts. Sortieren kannst du erst, wenn die Spalte gefüllt ist.`;
      for (let z = a.z; z < e.z; z++) {
        for (let i = 0; i < N.length; i++) {
          const [s, r] = N[i];
          const [x, y] = [W(s, z), W(s, z + 1)];
          if (T.vgl("=", x, y)) continue;
          if (T.vgl(r == "ab" ? "<" : ">", x, y)) {
            const kopf = W(s, a.z - 1);
            return `${i ? `Bei gleicher ${W(N[i - 1][0], a.z - 1) || "ersten Spalte"} soll ` : "Zuerst soll "}„${kopf || T.buch(s)}“ ${r == "ab" ? "absteigend" : "aufsteigend"} sortiert sein. Zeile ${z} und ${z + 1} passen noch nicht.`;
          }
          break;
        }
      }
      return true;
    },
    bedingt: (d, L) => {
      const B = d.B;
      L = liste(L);
      const w0 = L[0];
      const Z = T.zellen(w0.z);
      if (w0.art) {
        const n = { farbskala: "colorScale", balken: "dataBar", symbole: "iconSet" }[w0.art];
        const r = B.bedingt.find(r => r.art == n && Z.every(a => deckt(r.bereiche, a)));
        if (r) return true;
        const halb = B.bedingt.find(r => r.art == n);
        return halb
          ? `Die Regel gilt nur für ${halb.bereiche.join(", ")}. Markiere vorher ${w0.z}.`
          : `Ich finde in ${w0.z} noch keine ${{ farbskala: "Farbskala", balken: "Datenbalken", symbole: "Symbole" }[w0.art]}. {Start > Bedingte Formatierung}`;
      }
      const regeln = B.bedingt.filter(r => r.stil && Z.some(a => deckt(r.bereiche, a)));
      if (!regeln.length) {
        const hand = Z.some(
          a =>
            EXCELDATEI.stil(d, B, a).fuellung &&
            passtFarbe(EXCELDATEI.farbe(EXCELDATEI.stil(d, B, a).fuellung), w0.farbe || true),
        );
        return hand
          ? "Hier sind Zellen von Hand gefärbt. Das merkt es nicht, wenn sich eine Zahl ändert. Nimm {Start > Bedingte Formatierung}."
          : `In ${w0.z} gibt es noch keine Regel. {Start > Bedingte Formatierung}`;
      }
      const P = L.map(w => ({ ...w, f: T.lies(w.wenn) }));
      const o0 = T.ort(Z[0]);
      const runde = variiert => {
        for (const a of Z) {
          const o = T.ort(a);
          const q = B.zellen.get(a);
          if (!variiert && (!q || (q.w == null && !q.f))) continue;
          const s = P.find(w => rechne(d, T.schieb(w.f, o.s - o0.s, o.z - o0.z), B.name, a) === true);
          const i = gefaerbt(d, B, a);
          const v = d.werk.roh(B.name, o.s, o.z);
          const wert = typeof v == "number" ? alsZelle(d, a, v) : nice(v);
          if (s && !i)
            return variiert
              ? `Steht in ${a} der Wert ${wert}, soll die Zelle farbig werden. Deine Regel macht das nicht.`
              : `${a} (${wert}) soll farbig sein, ist es aber nicht.`;
          // Eine andere Regel darf die Zelle in ihrer eigenen Farbe zeigen
          const fremd = i && P.every(w => w.farbe) && !P.some(w => passtFarbe(i.farbe, w.farbe));
          if (!s && i && !fremd)
            return variiert
              ? `Steht in ${a} der Wert ${wert}, soll die Zelle keine Farbe bekommen. Deine Regel färbt sie trotzdem.`
              : `${a} (${wert}) soll keine Farbe bekommen. Prüfe die Regel.`;
          if (s?.farbe && !(passtFarbe(i.farbe, s.farbe) || (i.auch && passtFarbe(i.auch, s.farbe))))
            return `${a} (${wert}) soll ${s.farbe} werden${i.farbe && i.farbe != "anders" ? `, ist aber ${i.farbe}` : ""}.`;
        }
        return true;
      };
      d.werk.neu();
      const e = runde(false);
      if (e !== true) return e;
      // Genau auf der Grenze prüfen: Werte aus proben in die erste Zelle setzen
      for (const p of w0.proben || []) {
        d.werk.neu();
        for (const [k, v] of Object.entries(p)) d.werk.setze(B.name, k, { w: v });
        const r = runde(true);
        d.werk.neu();
        if (r !== true) return r;
      }
      return true;
    },
    blaetter: (d, N) => {
      const f = N.find(n => !EXCELDATEI.blatt(d, n));
      return (
        !f ||
        `Das Blatt „${f}“ fehlt noch. Einen Namen änderst du mit einem Doppelklick auf das Register unten.`
      );
    },
    bezug: (d, L) => {
      for (const w of liste(L))
        for (const a of T.zellen(w.z)) {
          const f = d.B.zellen.get(a)?.f;
          if (!f) return `In ${a} fehlt noch die Formel.`;
          if (!T.alle(f).some(k => k.blatt && k.blatt.toLowerCase() == w.blatt.toLowerCase()))
            return `Hol dir den Wert für ${a} aus dem Blatt „${w.blatt}“: = tippen, unten auf das Blatt klicken, Zelle anklicken, Enter.`;
        }
      return true;
    },
    diagramm: (d, w) => {
      const alleD = d.blaetter.flatMap(b => b.diagramme.map(x => ({ ...x, b })));
      if (!alleD.length) return "In deiner Datei ist noch kein Diagramm.";
      const arten = liste(w.art);
      const nur = b => {
        const m = /^(?:(.+)!)?(.+)$/.exec(b.replace(/\$/g, ""));
        return {
          blatt: (m[1] || "").replace(/^'|'$/g, ""),
          z: new Set(m[2].split(",").flatMap(t => T.zellen(t.replace(/^.*!/, "")))),
        };
      };
      const same = (x, soll) => {
        if (!x) return false;
        try {
          const { blatt, z: i } = nur(x);
          if (blatt && d.B && blatt.toLowerCase() != d.B.name.toLowerCase()) return false;
          const s = new Set(T.zellen(soll));
          return [...s].every(a => i.has(a)) && i.size <= s.size;
        } catch (e) {
          return false;
        }
      };
      const richtig = alleD.filter(x => x.b == d.B || !w.hier);
      const mitWerten = richtig.filter(
        x =>
          liste(w.werte).every(v => x.reihen.some(r => same(r.werte, v))) &&
          x.reihen.length == liste(w.werte).length,
      );
      if (!mitWerten.length)
        return `Das Diagramm zeigt noch nicht genau die Werte aus ${liste(w.werte).join(" und ")}. Markiere vorher nur diese Zellen${w.namen ? ` und ${w.namen}` : ""}. Mit <b>Strg</b> markierst du getrennte Bereiche.`;
      const passend = mitWerten.filter(x => arten.includes(x.art));
      if (!passend.length)
        return `Das ist ein ${ART[mitWerten[0].art] || "anderes Diagramm"}. Nimm hier ein ${ART[arten[0]]}: {Diagrammentwurf > Diagrammtyp ändern}`;
      const x = passend[0];
      if (w.namen && !same(x.reihen[0].namen, w.namen))
        return `An der Achse fehlen die Namen aus ${w.namen}. Markiere sie zusammen mit den Werten.`;
      if (w.titel && (!x.titel || /^Diagrammtitel$/i.test(x.titel)))
        return "Gib dem Diagramm einen Titel, der sagt, worum es geht.";
      if (w.x && (!x.x || /^Achsentitel$/i.test(x.x)))
        return "Die waagrechte Achse braucht einen Titel: {Diagrammentwurf > Diagrammelement hinzufügen > Achsentitel}";
      if (w.y && (!x.y || /^Achsentitel$/i.test(x.y)))
        return "Die senkrechte Achse braucht einen Titel: {Diagrammentwurf > Diagrammelement hinzufügen > Achsentitel}";
      if (w.null && x.min != null && x.min > 0)
        return `Die Achse beginnt erst bei ${T.text(x.min)}. Stell das Minimum auf 0: Doppelklick auf die Zahlen an der Achse.`;
      return true;
    },
    gueltig: (d, L) => {
      for (const w of liste(L)) {
        const Z = T.zellen(w.z);
        for (const a of Z.length > 2 ? [Z[0], Z[Z.length - 1]] : Z) {
          const r = d.B.gueltig.find(g => deckt(g.bereiche, a) && g.art != "none");
          if (!r)
            return a == Z[0]
              ? `Für ${w.z} gibt es noch keine Datenüberprüfung. {Daten > Datenüberprüfung}`
              : `Die Datenüberprüfung gilt nicht für alle Zellen. Markiere vorher ${w.z}.`;
          if (w.liste && r.art != "list") return `Stell bei ${w.z} unter „Zulassen“ die Liste ein.`;
          for (const v of w.gut || [])
            if (!erlaubt(d, d.B, a, v).ok)
              return `${nice(typeof v == "number" ? v : v)} soll in ${a} erlaubt sein. Deine Regel lehnt es ab.`;
          for (const v of w.schlecht || [])
            if (erlaubt(d, d.B, a, v).ok)
              return `${nice(v)} darf in ${a} nicht durchkommen. Deine Regel lässt es durch.`;
          if (w.meldung && !r.meldung)
            return `Für ${w.z} fehlt noch die Eingabemeldung. Sie erklärt, was hier hineingehört.`;
          if (w.fehler && !r.fehler.text) return `Für ${w.z} fehlt noch eine eigene Fehlermeldung.`;
          if (w.stopp && (!r.fehler.an || r.fehler.art != "stop"))
            return `Die Fehlermeldung soll vom Typ „Stopp“ sein. Sonst lässt Excel den falschen Wert durch.`;
          if (w.warnung && r.fehler.art != "warning")
            return `Die Fehlermeldung soll hier vom Typ „Warnung“ sein.`;
        }
      }
      return true;
    },
    filter: (d, w) => {
      const [a, e] = w.z.split(":").map(T.ort);
      if (!d.B.filter) return "Auf diesem Blatt ist kein Filter eingeschaltet. {Daten > Filtern}";
      const f = T.lies(w.zeigt);
      let zuviel = 0;
      let fehlt = 0;
      let n = 0;
      for (let z = a.z; z <= e.z; z++) {
        const soll = rechne(d, T.schieb(f, 0, z - a.z), d.B.name, "A" + z) === true;
        const da = !d.B.zeilenAus.has(z);
        n += soll;
        if (da && !soll) zuviel++;
        if (!da && soll) fehlt++;
      }
      if (zuviel)
        return zuviel + n == e.z - a.z + 1
          ? "Es sind noch alle Zeilen zu sehen. Öffne den Pfeil in der Überschrift und wähle aus."
          : `Es sind noch ${zuviel} ${zuviel == 1 ? "Zeile" : "Zeilen"} zu viel zu sehen.`;
      if (fehlt)
        return `Es ${fehlt == 1 ? "fehlt eine Zeile" : `fehlen ${ZAHLWORT[fehlt] || fehlt} Zeilen`}. Ist noch ein anderer Filter aktiv?`;
      return true;
    },
    schutz: (d, w) => {
      const s = a => EXCELDATEI.stil(d, d.B, a);
      const Z = t => (t ? t.split(",").flatMap(x => T.zellen(x)) : []);
      for (const a of Z(w.frei))
        if (s(a).gesperrt)
          return `${a} ist noch gesperrt. Dort soll man tippen können: {Zellen formatieren > Schutz > Gesperrt} ausschalten.`;
      for (const a of Z(w.gesperrt))
        if (!s(a).gesperrt) return `${a} ist nicht gesperrt. Hier steht etwas, das niemand ändern soll.`;
      for (const a of Z(w.versteckt))
        if (!s(a).versteckt)
          return `Die Formel in ${a} ist noch zu sehen: {Zellen formatieren > Schutz > Ausgeblendet}`;
      if (w.blatt === false) return true;
      if (!d.B.schutz) return "Der Blattschutz ist noch nicht an. {Überprüfen > Blatt schützen}";
      if (w.kennwort === false && d.B.schutz.kennwort)
        return "Nimm hier bitte kein Kennwort, sonst kommt später niemand mehr hinein.";
      return true;
    },
    struktur: d =>
      d.strukturschutz ||
      "Der Aufbau der Arbeitsmappe ist noch nicht geschützt. {Überprüfen > Arbeitsmappe schützen}",
    zufall: (d, w) => {
      for (const a of T.zellen(w.z)) {
        const q = d.B.zellen.get(a);
        if (!q?.f) return `In ${a} fehlt noch die Formel.`;
        const o = T.ort(a);
        const L = [];
        for (let i = 0; i < 200; i++) {
          d.werk.neu();
          L.push(d.werk.roh(d.B.name, o.s, o.z));
        }
        d.werk.neu();
        const fehler = L.find(v => v instanceof T.Fehler);
        if (fehler) return `In ${a} steht ${fehler.code}. ${FEHLER[fehler.code] || ""}`;
        if (new Set(L).size < 2) return `In ${a} kommt immer dasselbe heraus. Nimm ZUFALLSBEREICH.`;
        if (L.some(v => !Number.isInteger(v)))
          return `In ${a} kommen Kommazahlen heraus. Es sollen ganze Zahlen sein.`;
        const [lo, hi] = [Math.min(...L), Math.max(...L)];
        const weite = w.bis - w.von;
        if (lo < w.von || hi > w.bis || lo > w.von + weite * 0.25 || hi < w.bis - weite * 0.25)
          return `${a} zieht Zahlen von ungefähr ${lo} bis ${hi}. Es sollen Zahlen von ${w.von} bis ${w.bis} sein.`;
      }
      return true;
    },
    fest: (d, w) => {
      for (const a of T.zellen(w.z)) {
        const q = d.B.zellen.get(a);
        if (q?.f)
          return `In ${a} steht noch eine Formel, die Zahl ändert sich also weiter. Füge nur die Werte ein.`;
        if (q?.w == null || q.w === "") return `${a} ist noch leer.`;
        if (!Number.isInteger(q.w) || q.w < w.von || q.w > w.bis)
          return `In ${a} soll eine ganze Zahl von ${w.von} bis ${w.bis} stehen.`;
      }
      return true;
    },
    verbunden: (d, b) =>
      d.B.verbunden.includes(b) || `Verbinde die Zellen ${b}: {Start > Verbinden und zentrieren}`,
  };

  DATEICHECK.art("arbeitsmappe", {
    name: "Arbeite in Excel",
    check: "Excel-Check",
    programm: "Excel",
    endung: "xlsx",
    mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    alt: /\.(xls|xlsm|xlsb|ods|csv|xltx|numbers)$/i,
    altText:
      "Diese Datei hat ein anderes Format. Speichere sie so: {Datei > Speichern unter > Excel-Arbeitsmappe (*.xlsx)}",
    unter: "So sieht es fertig aus.",
    lies: EXCELDATEI.lies,
    regeln: REGELN,
  });

  return { REGELN, trifft, gefaerbt, erlaubt, gleich, deckt };
})();

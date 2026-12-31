/* Die Produktakte in Modul 2.4.6 (Edi erfindet): Hier sammelt jede Person alles über ihr eigenes Produkt, vom Problem
   bis zum Rückblick. Dieser Teil kümmert sich um die Daten, ums Merken, Speichern und Öffnen. Die einzelnen Blätter
   stehen in blaetter.js, die fertige Datei zum Abgeben und das Plakat macht ausdruck.js.

   Nichts wird verschickt. Die Akte liegt im Arbeitsspeicher und auf Wunsch
     als Datei: eine HTML-Seite, die man lesen, drucken, abgeben und hier wieder öffnen kann
     im Browser: nur, wenn man das Häkchen „Auf diesem Gerät merken“ setzt

   AKTE.d              die Daten, Aufbau siehe leer()
   AKTE.aendere(f)     f(d) ändert etwas, danach wissen es alle, die mit AKTE.lausche(f) zuhören
   AKTE.speichern()    lädt die Datei herunter, AKTE.oeffnen() liest eine
   AKTE.modell("v1")   das gespeicherte 3D-Modell: Promise mit { flaechen } oder null
   AKTE.auf(blatt)     zeigt die ganze Akte in einem großen Fenster
   AKTE.zeig(el, blatt, o)   setzt ein einzelnes Blatt in eine Seite der Stunde */
const AKTE = (() => {
  const ORT = "akte246";
  const VERSION = 1;
  const { esc, frage, lade } = MAPPE;
  // Firmenfarben: Name, kräftig, hell, Schrift darauf
  const FARBEN = {
    tuerkis: ["Türkis", "#0d8fa8", "#cdeef4", "#fff"],
    orange: ["Orange", "#ee7a1a", "#fde3cb", "#11181b"],
    gruen: ["Grün", "#3aa01e", "#d8f3c6", "#fff"],
    rot: ["Rot", "#d3261b", "#f9d3cf", "#fff"],
    violett: ["Violett", "#7446b8", "#e4d6f6", "#fff"],
    gelb: ["Gelb", "#f5c400", "#fff3b0", "#11181b"],
  };
  // Firmenzeichen: So einfach, dass man sie in Onshape in zwei Minuten zeichnen kann. Fläche 48 × 48.
  const ZEICHEN = {
    ring: ["Ring", "M24 5a19 19 0 1 0 0 38a19 19 0 1 0 0-38zM24 15a9 9 0 1 1 0 18a9 9 0 1 1 0-18z"],
    dreieck: ["Dreieck", "M24 6L44 41H4z"],
    sechseck: ["Sechseck", "M24 4l17 10v20L24 44 7 34V14z"],
    pfeil: ["Pfeil", "M24 4l18 20H31v20H17V24H6z"],
    haus: ["Haus", "M24 5l20 18h-6v20H10V23H4z"],
    berg: ["Berg", "M3 42L18 12l8 14 6-8 13 24z"],
    blitz: ["Blitz", "M29 3L8 27h13l-4 18 23-27H26z"],
    tropfen: ["Tropfen", "M24 3C30 14 39 21 39 30a15 15 0 0 1-30 0C9 21 18 14 24 3z"],
    kreuz: ["Plus", "M17 5h14v12h12v14H31v12H17V31H5V17h12z"],
    fisch: ["Fisch", "M3 24C10 11 25 9 34 21l11-9v24l-11-9C25 39 10 37 3 24z"],
    mond: ["Mond", "M30 4a20 20 0 1 0 13 30A17 17 0 0 1 30 4z"],
    treppe: ["Treppe", "M5 43V33h10V23h10V13h10V5h8v38z"],
  };
  const WEGE = ["A", "B", "C"];
  const leeresModell = () => ({
    datei: "",
    netz: "", // gepacktes 3D-Modell, siehe packe()
    bild: "",
    masse: [],
    gramm: 0,
    minuten: 0,
    volumen: 0,
    nicht: [], // was der Drucker nicht kann
    tipp: "", // wie das Teil auf der Platte liegen soll
    farbe: "",
    fuellung: "15",
    bitte: "",
  });
  const leer = () => ({
    v: VERSION,
    da: false, // gibt es schon eine Akte?
    nr: "", // zufällige Nummer, damit man zwei Akten mit demselben Vornamen unterscheiden kann
    zeit: 0, // letzte Änderung
    name: "",
    klasse: "",
    firma: "",
    leute: "",
    farbe: "",
    zeichen: "",
    welt: "", // Kürzel der Kundschaft
    problem: "",
    wer: "",
    idee: "",
    produkt: "", // Name des Produkts
    grenzen: [], // Häkchen beim Ideen-Check
    muss: [], // { t: Anforderung, p: so wird geprüft, e: 0 bis 3 (Test), b: Beobachtung, z: 0 bis 3 (Abnahme) }
    kann: [],
    masse: [], // { t: was, w: mm }
    teile: [], // { t: Teilaufgabe, l: [drei Lösungen] }
    wege: [
      { n: "", t: "", bild: "" },
      { n: "", t: "", bild: "" },
      { n: "", t: "", bild: "" },
    ],
    papier: false, // Skizzen liegen auf Papier vor
    matrix: [], // { t: Kriterium, g: Gewicht 1 bis 3, p: [A, B, C] mit 0 bis 3 Punkten, leer: -1 }
    wahl: "", // "A", "B" oder "C"
    darum: "",
    dokument: "", // So heißt das Dokument in Onshape
    variablen: [], // { n: Name, w: Wert, t: wofür }
    schritte: [], // { f: Feature, t: Text, ok }
    bank: [], // Schritte aus Filomenas Werkbank, wenn jemand ohne Konto baut. Aufbau siehe js/modell/werkbank.js
    v1: leeresModell(),
    v2: leeresModell(),
    kosten: {
      material: "",
      maschine: "",
      arbeit: "",
      verpackung: "",
      selbst: "",
      gewinn: "",
      netto: "",
      brutto: "",
    },
    excel: false,
    foto1: "", // Prototyp
    fremd: { wer: "", gut: "", wunsch: "" },
    aendern: [], // { was, neu }
    zeichnung: "",
    pdf: false,
    werbung: [], // höchstens drei Bilder aus dem Fotostudio
    film: "",
    spruch: "",
    vorteile: ["", "", ""],
    ort: "",
    ende: "",
    plakat: { art: 1, bild: 0 },
    foto2: "", // fertiges Produkt
    taler: "",
    lob: "",
    tipp: "",
    stolz: "",
    schwer: "",
    naechstes: "",
  });

  const M = { d: leer(), FARBEN, ZEICHEN, WEGE, esc, lade, frage };
  const hoerer = new Set();
  let merkt = false;
  let offen = false; // gibt es Änderungen, die weder in einer Datei noch im Browser stehen?
  let warte = 0;

  /* ---------- Merken im Browser ---------- */
  const schreib = () => {
    try {
      localStorage.setItem(ORT, JSON.stringify(M.d));
      offen = false;
      return true;
    } catch (e) {
      return false; // gesperrt oder voll, zum Beispiel wegen vieler Fotos
    }
  };
  M.merkt = () => merkt;
  M.merken = ja => {
    if (ja) return (merkt = schreib());
    merkt = false;
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      // dann war auch nichts gespeichert
    }
    return false;
  };

  /* ---------- Einlesen: nur übernehmen, was zur Akte passt ---------- */
  const text = (t, n = 500) => (typeof t == "string" || typeof t == "number" ? String(t).slice(0, n) : "");
  const zahl = (x, a, b, sonst) => (Number.isFinite(+x) ? Math.min(b, Math.max(a, +x)) : sonst);
  const ganz = (x, a, b, sonst) => Math.round(zahl(x, a, b, sonst));
  const liste = (L, f, n = 12) => (Array.isArray(L) ? L.slice(0, n).map(f).filter(Boolean) : []);
  const objekt = o => (o && typeof o == "object" && !Array.isArray(o) ? o : {});
  const bild = b =>
    typeof b == "string" &&
    b.length < 4e6 &&
    /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(b)
      ? b
      : "";
  // Ein Schritt aus der Werkbank: nur bekannte Wörter, sonst Zahlen
  const BANK = {
    tu: ["austragen", "rotieren", "ausformung"],
    was: ["neu", "dazu", "weg"],
    auf: ["oben", "vorn", "rechts"],
    form: ["rechteck", "kreis", "vieleck", "punkte"],
  };
  function bankschritt(x) {
    const s = objekt(x);
    if (!Object.keys(BANK).every(k => BANK[k].includes(s[k]))) return null;
    const n = { p: text(s.p, 900).replace(/[^\d.,;|\n -]/g, ""), gegen: !!s.gegen, alles: !!s.alles };
    for (const k in BANK) n[k] = s[k];
    for (const k of ["ab", "x", "y", "b", "h", "r", "d", "n", "tiefe", "winkel", "ob"])
      n[k] = zahl(String(s[k] ?? 0).replace(",", "."), -999, 999, 0);
    return n;
  }
  const TEXTE =
    "name klasse firma leute problem wer idee produkt darum dokument spruch ort ende taler lob tipp stolz schwer naechstes";
  function sauber(x) {
    const q = objekt(x);
    const d = leer();
    d.da = true;
    d.nr = /^[a-z0-9]{8}$/.test(q.nr) ? q.nr : "";
    d.zeit = +q.zeit || 0;
    for (const k of TEXTE.split(" ")) d[k] = text(q[k]);
    for (const k of ["papier", "excel", "pdf"]) d[k] = !!q[k];
    for (const k of ["foto1", "foto2", "film", "zeichnung"]) d[k] = bild(q[k]);
    d.farbe = Object.hasOwn(FARBEN, q.farbe) ? q.farbe : "";
    d.zeichen = Object.hasOwn(ZEICHEN, q.zeichen) ? q.zeichen : "";
    d.welt = Object.hasOwn(KUNDSCHAFT, q.welt) ? q.welt : "";
    d.wahl = WEGE.includes(q.wahl) ? q.wahl : "";
    d.grenzen = liste(q.grenzen, g => ganz(g, 0, 9, 0) + 1).map(g => g - 1);
    for (const k of ["muss", "kann"])
      d[k] = liste(
        q[k],
        z =>
          z && {
            t: text(z.t, 200),
            p: text(z.p, 200),
            e: ganz(z.e, 0, 3, 0),
            b: text(z.b, 300),
            z: ganz(z.z, 0, 3, 0),
          },
      );
    d.masse = liste(q.masse, z => z && { t: text(z.t, 60), w: text(z.w, 12) });
    d.teile = liste(
      q.teile,
      z => z && { t: text(z.t, 80), l: [0, 1, 2].map(i => text(objekt({ ...z.l })[i], 80)) },
    );
    d.wege = [0, 1, 2].map(i => {
      const w = objekt(objekt({ ...q.wege })[i]);
      return { n: text(w.n, 40), t: text(w.t, 200), bild: bild(w.bild) };
    });
    d.matrix = liste(
      q.matrix,
      z =>
        z && {
          t: text(z.t, 80),
          g: ganz(z.g, 1, 3, 1),
          p: [0, 1, 2].map(i => ganz(objekt({ ...z.p })[i] ?? -1, -1, 3, -1)),
        },
    );
    d.variablen = liste(q.variablen, z => z && { n: text(z.n, 20), w: text(z.w, 14), t: text(z.t, 80) });
    d.schritte = liste(q.schritte, z => z && { f: text(z.f, 30), t: text(z.t, 120), ok: !!z.ok }, 20);
    d.bank = liste(q.bank, bankschritt, 40);
    for (const k of ["v1", "v2"]) {
      const m = objekt(q[k]);
      const n = d[k];
      for (const t of ["datei", "farbe", "fuellung", "bitte", "tipp"]) n[t] = text(m[t], 200);
      n.fuellung ||= "15";
      n.netz = typeof m.netz == "string" && /^[zr]:[A-Za-z0-9+/=]*$/.test(m.netz) ? m.netz : "";
      n.bild = bild(m.bild);
      n.masse = liste(m.masse, w => zahl(w, 0, 9999, 0) || 0, 3);
      n.nicht = liste(m.nicht, t => text(t, 300), 6);
      for (const t of ["gramm", "minuten", "volumen"]) n[t] = zahl(m[t], 0, 1e9, 0);
    }
    for (const k of Object.keys(d.kosten)) d.kosten[k] = text(objekt(q.kosten)[k], 12);
    for (const k of Object.keys(d.fremd)) d.fremd[k] = text(objekt(q.fremd)[k], 300);
    d.aendern = liste(q.aendern, z => z && { was: text(z.was, 300), neu: text(z.neu, 300) });
    d.werbung = liste(q.werbung, b => bild(b), 3);
    d.vorteile = [0, 1, 2].map(i => text(objekt({ ...q.vorteile })[i], 90));
    d.plakat = { art: ganz(objekt(q.plakat).art, 1, 3, 1), bild: ganz(objekt(q.plakat).bild, 0, 2, 0) };
    return d;
  }
  M.sauber = sauber;

  try {
    const alt = localStorage.getItem(ORT);
    if (alt) {
      M.d = sauber(JSON.parse(alt));
      merkt = true;
    }
  } catch (e) {
    merkt = false;
  }

  /* ---------- Ändern ---------- */
  M.lausche = f => (hoerer.add(f), () => hoerer.delete(f));
  const melde = art => hoerer.forEach(f => f(art));
  M.melde = melde;
  // art: "text", wenn nur in einem Feld getippt wurde. Dann muss sich das Blatt nicht neu aufbauen.
  M.aendere = (f, art = "") => {
    f(M.d);
    M.d.da = true;
    M.d.nr ||= Math.random().toString(36).slice(2, 10).padEnd(8, "0");
    // Immer später als vorher, auch wenn die Uhr dieses Geräts nachgeht
    M.d.zeit = Math.max(Date.now(), M.d.zeit + 1);
    offen = true;
    clearTimeout(warte);
    if (merkt)
      warte = setTimeout(() => {
        if (schreib()) return melde("gemerkt");
        merkt = false;
        melde("voll");
      }, 400);
    melde(art);
  };
  M.neu = () => {
    M.d = leer();
    M.aendere(() => {});
  };
  const inhalt = () => !!(M.d.name || M.d.problem || M.d.produkt || M.d.muss.some(z => z.t));
  M.ungesichert = () => M.d.da && offen;
  addEventListener("beforeunload", e => {
    if (M.ungesichert() && inhalt()) e.preventDefault();
  });

  /* ---------- Kleine Auskünfte ---------- */
  M.titel = (d = M.d) => d.produkt || (d.name ? `Das Produkt von ${d.name}` : "Dein Produkt");
  M.farbe = (d = M.d) => FARBEN[d.farbe] || ["", "#5d6b73", "#e3e9ec", "#fff"];
  // Firmenzeichen als kleines Bild
  M.logo = (d = M.d, groesse = 40) => {
    const [, f, , schrift] = M.farbe(d);
    const z = ZEICHEN[d.zeichen];
    return `<svg class="pa-logo" viewBox="0 0 64 64" width="${groesse}" height="${groesse}" role="img" aria-label="Firmenzeichen${z ? `: ${z[0]}` : ""}"><rect x="2" y="2" width="60" height="60" rx="14" fill="${f}" stroke="#11181b" stroke-width="3"/>${z ? `<path transform="translate(11 11) scale(.875)" fill="${schrift}" fill-rule="evenodd" d="${z[1]}"/>` : '<text x="32" y="43" text-anchor="middle" font-size="30" font-weight="700" fill="#fff">?</text>'}</svg>`;
  };
  M.zahl = t => {
    const m = /^\s*(-?\d{1,7}(?:[.,]\d+)?)\s*(?:€|mm|g|Euro|%)?\s*$/.exec(
      String(t ?? "").replace(/\s(?=\d{3}\b)/g, ""),
    );
    return m ? +m[1].replace(",", ".") : NaN;
  };
  M.euro = x => x.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  M.komma = (x, n = 1) => x.toLocaleString("de-DE", { maximumFractionDigits: n });
  // Punkte in der Bewertungsmatrix: [A, B, C]. Fehlt etwas, steht dort null.
  M.summen = (d = M.d) => {
    const Z = d.matrix.filter(z => z.t.trim());
    return [0, 1, 2].map(i =>
      Z.length && Z.every(z => z.p[i] >= 0) ? Z.reduce((s, z) => s + z.g * z.p[i], 0) : null,
    );
  };

  /* ---------- 3D-Modelle klein packen ----------
     Ecken auf Hundertstelmillimeter gerundet, danach die Nummern der Ecken je Dreieck. Dann packt der Browser alles
     zusammen ("z:"). Kann er das nicht, bleibt es, wie es ist ("r:"). */
  const HOECHSTENS = 90000; // Dreiecke
  const b64 = u8 => {
    let t = "";
    for (let i = 0; i < u8.length; i += 32768) t += String.fromCharCode(...u8.subarray(i, i + 32768));
    return btoa(t);
  };
  const durch = async (u8, strom) =>
    new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(strom)).arrayBuffer());
  async function packe(flaechen) {
    const D = [];
    for (const f of flaechen) for (let i = 2; i < f.p.length; i++) D.push([f.p[0], f.p[i - 1], f.p[i]]);
    if (D.length > HOECHSTENS) return "";
    const g = BAUEN.grenzen({ flaechen });
    const nr = new Map();
    const E = [];
    const T = [];
    for (const d of D)
      for (const p of d) {
        const q = p.map((x, j) => Math.min(65535, Math.round((x - g[j][0]) * 100)));
        const s = q.join();
        if (!nr.has(s)) nr.set(s, (E.push(q), E.length - 1));
        T.push(nr.get(s));
      }
    const puffer = new ArrayBuffer(20 + E.length * 6 + T.length * 4);
    const v = new DataView(puffer);
    v.setUint32(0, E.length, true);
    v.setUint32(4, T.length, true);
    g.forEach(([a], j) => v.setFloat32(8 + 4 * j, a, true));
    // Nur Unterschiede zur Nummer davor: Das lässt sich viel besser packen
    let o = 20;
    for (let j = 0; j < 3; j++) {
      let alt = 0;
      for (const e of E) {
        v.setUint16(o, (e[j] - alt) & 65535, true);
        alt = e[j];
        o += 2;
      }
    }
    let alt = 0;
    for (const t of T) {
      v.setInt32(o, t - alt, true);
      alt = t;
      o += 4;
    }
    const u8 = new Uint8Array(puffer);
    try {
      return "z:" + b64(await durch(u8, new CompressionStream("deflate-raw")));
    } catch (e) {
      return u8.length < 5e5 ? "r:" + b64(u8) : "";
    }
  }
  async function entpacke(t) {
    if (!t) return null;
    let u8 = Uint8Array.from(atob(t.slice(2)), c => c.charCodeAt(0));
    if (t[0] == "z") u8 = await durch(u8, new DecompressionStream("deflate-raw"));
    const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const [n, m] = [v.getUint32(0, true), v.getUint32(4, true)];
    if (20 + n * 6 + m * 4 > u8.length || m % 3) throw new Error("kaputt");
    const E = Array.from({ length: n }, () => [0, 0, 0]);
    let o = 20;
    for (let j = 0; j < 3; j++) {
      const ab = v.getFloat32(8 + 4 * j, true);
      let alt = 0;
      for (const e of E) {
        alt = (alt + v.getUint16(o, true)) & 65535;
        e[j] = ab + alt / 100;
        o += 2;
      }
    }
    const D = [];
    let alt = 0;
    for (let i = 0; i < m; i += 3) {
      const d = [];
      for (let j = 0; j < 3; j++) {
        alt += v.getInt32(o, true);
        if (!E[alt]) throw new Error("kaputt");
        d.push(E[alt]);
        o += 4;
      }
      D.push(d);
    }
    return { flaechen: STL.flaechen(D) };
  }
  const lager = {}; // zuletzt ausgepackt
  M.modell = async (k, d = M.d) => {
    const t = d[k]?.netz;
    if (!t) return null;
    if (lager[k]?.t != t) lager[k] = { t, m: await entpacke(t).catch(() => null) };
    return lager[k].m;
  };
  M.packe = packe;

  /* Druckzeit und Gewicht, grob geschätzt: Wände und Decken sind voll, innen ist nur das Füllmuster.
     Jede Schicht braucht mindestens ein paar Sekunden, damit sie fest wird. Genau weiß es erst das Druckprogramm. */
  M.schaetze = (m, fuellung = 15, hoehe = 0.2) => {
    const V = Math.abs(BAUEN.volumen(m)) / 1000; // cm³
    const O = BAUEN.oberflaeche(m) / 100; // cm²
    const schale = Math.min(V, O * 0.115);
    const gramm = (schale + (V - schale) * (fuellung / 100)) * 1.25;
    const [, , [z0, z1]] = BAUEN.grenzen(m);
    const schichten = (z1 - z0) / hoehe;
    return {
      gramm: Math.max(0.3, gramm),
      minuten: Math.round(6 + schichten * 0.11 + gramm * 2.1),
      schichten,
    };
  };

  /* ---------- Datei speichern und öffnen ---------- */
  const dateiname = (d = M.d) =>
    `Produktakte ${d.name || "ohne Namen"} ${d.produkt} ${d.klasse}`
      .replace(/[^\p{L}\p{N} _.-]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80) + ".html";
  M.dateiname = dateiname;
  M.speichern = () => {
    lade(AKTENDRUCK.datei(M.d), dateiname());
    offen = false;
    M.letzte = new Date();
    melde("gespeichert");
  };
  // Sucht in einer Datei die Daten der Akte. Ergebnis: Akte oder null
  M.lies = t => {
    const m = t.match(/<script type="application\/json" id="produktakte">([\s\S]*?)<\/script>/);
    if (!m) return null;
    try {
      const d = JSON.parse(m[1]);
      return d && typeof d == "object" && d.v ? sauber(d) : null;
    } catch (e) {
      return null;
    }
  };
  M.uebernimm = d => {
    M.d = d;
    offen = false;
    M.letzte = null;
    if (merkt) schreib();
    melde("");
  };
  /* Datei auswählen und öffnen. fertig(Text, gut) meldet das Ergebnis. */
  M.oeffnen = fertig => {
    const f = document.createElement("input");
    f.type = "file";
    f.accept = ".html,.htm,text/html";
    f.hidden = true;
    document.body.append(f);
    f.onchange = () => {
      const datei = f.files[0];
      f.remove();
      if (datei) M.nimm(datei, fertig);
    };
    f.oncancel = () => f.remove();
    f.click();
  };
  M.nimm = async (datei, fertig) => {
    const t = datei.size < 3e7 ? await datei.text().catch(() => "") : "";
    const d = M.lies(t);
    if (!d)
      return fertig?.(
        `„${esc(datei.name)}“ ist ${MAPPE.lies(t) ? "eine Projektmappe aus Modul 2.8.5" : "keine Produktakte"}. Such die Datei, die mit „Produktakte“ beginnt.`,
        false,
      );
    const los = () => {
      M.uebernimm(d);
      fertig?.(`Willkommen zurück, ${esc(d.name || "Erfinder")}! Deine Akte ist offen.`, true);
    };
    // Nachfragen, wenn etwas verloren gehen könnte: offene Akte nicht gespeichert oder neuer als die Datei
    const aelter = M.d.zeit > d.zeit + 1000;
    if (!(M.d.da && inhalt() && M.d.zeit != d.zeit && (aelter || M.ungesichert()))) return los();
    const wann = z =>
      z
        ? new Date(z).toLocaleString("de-DE", {
            day: "numeric",
            month: "long",
            hour: "2-digit",
            minute: "2-digit",
          }) + " Uhr"
        : "unbekannt";
    frage(
      `${aelter ? "Die Datei ist älter als die Akte, die hier gerade offen ist." : "Hier ist noch eine Akte offen, die nicht gespeichert ist."}<br>Datei: ${esc(d.name || "ohne Namen")}, ${wann(d.zeit)}<br>Offen: ${esc(M.d.name || "ohne Namen")}, ${wann(M.d.zeit)}`,
      [
        ["Offene Akte behalten", () => {}, true],
        ["Die Datei öffnen", los],
      ],
    );
  };
  return M;
})();

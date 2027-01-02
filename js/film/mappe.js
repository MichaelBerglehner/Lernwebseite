/* Die Filmmappe in Modul 2.8.3 (Sei kein Frosch!): Hier sammelt ein Team alles über seinen Film, von der Idee bis zum
   Rückblick. Dieser Teil kümmert sich um die Daten, ums Merken, Speichern und Öffnen. Die einzelnen Blätter stehen in
   blaetter.js, die fertige Datei zum Abgeben macht ausdruck.js.

   Nichts wird verschickt. Die Mappe liegt im Arbeitsspeicher und auf Wunsch
     als Datei: eine HTML-Seite, die man lesen, drucken, abgeben und hier wieder öffnen kann
     im Browser: nur, wenn man das Häkchen „Auf diesem Gerät merken“ setzt

   FILMMAPPE.d             die Daten, Aufbau siehe leer()
   FILMMAPPE.aendere(f)    f(d) ändert etwas, danach wissen es alle, die mit FILMMAPPE.lausche(f) zuhören
   FILMMAPPE.speichern()   lädt die Datei herunter, FILMMAPPE.oeffnen() liest eine
   FILMMAPPE.auf(blatt)    zeigt die ganze Mappe in einem großen Fenster
   FILMMAPPE.zeig(el, blatt, o)   setzt ein einzelnes Blatt in eine Seite der Stunde */
const FILMMAPPE = (() => {
  const ORT = "filmmappe283";
  const VERSION = 1;
  const { esc, frage, lade } = MAPPE;
  const ARTEN = {
    erklaer: ["Erklärfilm", "Zeig in kurzen Schritten, wie etwas funktioniert."],
    tutorial: ["Anleitung", "Mach etwas vor, das andere nachmachen können."],
    sketch: ["Sketch", "Eine kurze Geschichte mit Überraschung."],
    werbung: ["Werbefilm", "Wirb für etwas Erfundenes, zum Beispiel eine App."],
    doku: ["Reportage", "Geht einer Frage nach und zeigt, was ihr herausfindet."],
    interview: ["Interview", "Stellt gute Fragen, zum Beispiel zum Beruf."],
  };
  const GROESSEN = {
    weit: "Weit",
    totale: "Totale",
    halbtotale: "Halbtotale",
    halbnah: "Halbnah",
    nah: "Nah",
    gross: "Groß",
    detail: "Detail",
  };
  const BLICKE = { normal: "auf Augenhöhe", frosch: "von unten (Frosch)", vogel: "von oben (Vogel)" };
  const WEGE = {
    fest: "steht still",
    schwenk: "schwenkt",
    fahrt: "fährt",
    zoom: "zoomt",
    mit: "geht mit",
  };
  const MATERIAL = ["Musik", "Geräusch", "Bild", "Video", "Schrift", "Sticker"];
  const LIZENZEN = {
    selbst: ["selbst gemacht", ""],
    seite: ["aus dem Drehmaterial zu diesem Modul", "frei für alle Schulfilme"],
    cc0: ["CC0 oder gemeinfrei", "CC0"],
    by: ["CC BY", "CC BY"],
    bysa: ["CC BY-SA", "CC BY-SA"],
    bync: ["CC BY-NC", "CC BY-NC"],
    app: ["aus der Schnitt-App, nur für die Schule", "aus der Schnitt-App"],
    erlaubt: ["Erlaubnis liegt vor", "mit Erlaubnis"],
  };
  const WIE = { gesicht: "zu erkennen", stimme: "nur die Stimme", versteckt: "nicht zu erkennen" };
  // Schwerpunkt: Darum kümmert sich eine Person im ganzen Film. Regie (bilder[].wer) hat sie nur bei ihren Bildern.
  const ROLLEN = { bild: "Bild", ton: "Ton", schnitt: "Schnitt" };
  const TEAM = 4;

  const ZEILE = {
    zeile: k => ({ k, wer: "", t: "" }),
    szene: () => ({
      io: "innen",
      ort: "",
      tag: "Tag",
      zeilen: [
        { k: "h", wer: "", t: "" },
        { k: "t", wer: "", t: "" },
      ],
    }),
    bild: () => ({
      bild: "",
      g: "",
      p: "normal",
      b: "fest",
      was: "",
      ton: "",
      s: 4,
      szene: 0,
      wer: -1,
      takes: 0,
      gut: 0,
      ok: false,
    }),
    dinge: () => ({ t: "", wer: "", da: false }),
    personen: () => ({ n: "", wie: "gesicht", ok: false }),
    material: () => ({ art: "Musik", t: "", von: "", liz: "", ort: "" }),
    test: () => ({ wer: "", gut: "", wunsch: "" }),
  };
  const leer = () => ({
    v: VERSION,
    da: false, // gibt es schon eine Mappe?
    nr: "",
    zeit: 0, // letzte Änderung
    titel: "",
    klasse: "",
    team: ["", "", "", ""],
    rolle: ["", "", "", ""], // Schwerpunkt je Person, Kürzel aus ROLLEN
    art: "", // Kürzel aus ARTEN
    thema: "",
    botschaft: "",
    publikum: "",
    laenge: 90, // so lang soll der Film werden, in Sekunden
    szenen: [], // { io: innen oder aussen, ort, tag: Tag oder Nacht, zeilen: [{ k: h Handlung, t Text, g Geräusch, wer, t }] }
    bilder: [], // Storyboard: { bild, g: Größe, p: Blick, b: Bewegung, was, ton, s: Sekunden, szene, wer: Regie, Nummer im Team, takes, gut: bester Take, ok }
    dinge: [], // mitbringen: { t, wer, da }
    tage: [
      { wann: "", wo: "" },
      { wann: "", wo: "" },
    ],
    ortok: false, // Am Drehort dürfen wir filmen
    personen: [], // { n, wie: Kürzel aus WIE, ok: Einwilligung da }
    niemand: false, // kein Mensch ist zu sehen oder zu hören
    material: [], // Fremdes im Film: { art, t: Titel, von, liz: Kürzel aus LIZENZEN, ort: Fundstelle }
    selbst: false, // alles selbst gemacht
    ki: "", // "nein" oder "ja"
    kiwas: "",
    test: [], // Testpublikum: { wer, gut, wunsch }
    aendern: "",
    film: null, // aus dem Film-Check: { name, dauer, b, h, groesse, punkte, von }
    wer: ["", "", "", ""], // Wer hat was gemacht?
    stolz: "",
    schwer: "",
    naechstes: "",
  });

  const M = {
    d: leer(),
    ARTEN,
    GROESSEN,
    BLICKE,
    WEGE,
    MATERIAL,
    LIZENZEN,
    WIE,
    ROLLEN,
    TEAM,
    ZEILE,
    esc,
    lade,
    frage,
  };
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

  /* ---------- Einlesen: nur übernehmen, was zur Mappe passt ---------- */
  const text = (t, n = 400) => (typeof t == "string" || typeof t == "number" ? String(t).slice(0, n) : "");
  const ganz = (x, a, b, sonst) => (Number.isFinite(+x) ? Math.min(b, Math.max(a, Math.round(+x))) : sonst);
  const liste = (L, f, n = 12) => (Array.isArray(L) ? L.slice(0, n).map(f).filter(Boolean) : []);
  const objekt = o => (o && typeof o == "object" && !Array.isArray(o) ? o : {});
  const aus = (K, k, sonst = "") => (Object.hasOwn(K, k) ? k : sonst);
  const bild = b =>
    typeof b == "string" && b.length < 2e6 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b)
      ? b
      : "";
  const vier = (L, n) => Array.from({ length: TEAM }, (_, i) => text(objekt({ ...L })[i], n));
  function sauber(x) {
    const q = objekt(x);
    const d = leer();
    d.da = true;
    d.nr = /^[a-z0-9]{8}$/.test(q.nr) ? q.nr : "";
    d.zeit = +q.zeit || 0;
    for (const k of [
      "titel",
      "klasse",
      "thema",
      "botschaft",
      "publikum",
      "kiwas",
      "aendern",
      "stolz",
      "schwer",
      "naechstes",
    ])
      d[k] = text(q[k]);
    for (const k of ["ortok", "selbst", "niemand"]) d[k] = !!q[k];
    d.team = vier(q.team, 24);
    d.rolle = vier(q.rolle, 10).map(r => aus(ROLLEN, r));
    d.wer = vier(q.wer, 200);
    d.art = aus(ARTEN, q.art);
    d.ki = ["nein", "ja"].includes(q.ki) ? q.ki : "";
    d.laenge = ganz(q.laenge, 30, 600, 90);
    d.szenen = liste(
      q.szenen,
      s =>
        s && {
          io: s.io == "aussen" ? "aussen" : "innen",
          ort: text(s.ort, 60),
          tag: s.tag == "Nacht" ? "Nacht" : "Tag",
          zeilen: liste(
            s.zeilen,
            z => z && { k: "htg".includes(z.k) && z.k ? z.k : "h", wer: text(z.wer, 24), t: text(z.t, 400) },
            30,
          ),
        },
    );
    d.bilder = liste(
      q.bilder,
      b =>
        b && {
          bild: bild(b.bild),
          g: aus(GROESSEN, b.g),
          p: aus(BLICKE, b.p, "normal"),
          b: aus(WEGE, b.b, "fest"),
          was: text(b.was, 160),
          ton: text(b.ton, 160),
          s: ganz(b.s, 1, 99, 4),
          szene: ganz(b.szene, 0, Math.max(0, d.szenen.length - 1), 0),
          wer: ganz(b.wer ?? -1, -1, TEAM - 1, -1),
          takes: ganz(b.takes, 0, 99, 0),
          gut: ganz(b.gut, 0, 99, 0),
          ok: !!b.ok,
        },
      40,
    );
    d.dinge = liste(q.dinge, z => z && { t: text(z.t, 60), wer: text(z.wer, 24), da: !!z.da }, 15);
    d.tage = [0, 1].map(i => {
      const t = objekt(objekt({ ...q.tage })[i]);
      return { wann: text(t.wann, 40), wo: text(t.wo, 60) };
    });
    d.personen = liste(
      q.personen,
      z => z && { n: text(z.n, 40), wie: aus(WIE, z.wie, "gesicht"), ok: !!z.ok },
      20,
    );
    d.material = liste(
      q.material,
      z =>
        z && {
          art: MATERIAL.includes(z.art) ? z.art : "Musik",
          t: text(z.t, 80),
          von: text(z.von, 60),
          liz: aus(LIZENZEN, z.liz),
          ort: text(z.ort, 160),
        },
      20,
    );
    d.test = liste(
      q.test,
      z => z && { wer: text(z.wer, 40), gut: text(z.gut, 200), wunsch: text(z.wunsch, 200) },
      6,
    );
    if (q.film && typeof q.film == "object")
      d.film = {
        name: text(q.film.name, 120),
        dauer: +q.film.dauer || 0,
        b: ganz(q.film.b, 0, 9999, 0),
        h: ganz(q.film.h, 0, 9999, 0),
        groesse: +q.film.groesse || 0,
        gut: ganz(q.film.gut, 0, 20, 0),
        von: ganz(q.film.von, 0, 20, 0),
      };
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
  const inhalt = () =>
    !!(M.d.titel || M.d.thema || M.d.team.some(Boolean) || M.d.bilder.some(b => b.bild || b.was));
  M.ungesichert = () => M.d.da && offen;
  addEventListener("beforeunload", e => {
    if (M.ungesichert() && inhalt()) e.preventDefault();
  });

  /* ---------- Kleine Auskünfte ---------- */
  M.titel = (d = M.d) => d.titel || "Euer Film";
  M.leute = (d = M.d) => d.team.map(n => n.trim()).filter(Boolean);
  // Wer führt bei diesem Bild Regie? Allein braucht man das nicht, dann kommt ein leerer Text
  M.regie = (b, d = M.d) => (M.leute(d).length > 1 ? (d.team[b.wer] || "").trim() : "");
  // Schwerpunkt einer Person, zum Beispiel „Ton“
  M.rolle = (i, d = M.d) => ROLLEN[d.rolle[i]] || "";
  const worte = t => (t.match(/[\p{L}\p{N}]+/gu) || []).length;
  // Geschätzte Länge: gesprochen werden etwa 2,2 Wörter in der Sekunde, Handlung und Geräusche brauchen auch ihre Zeit
  M.dauer = z => {
    const n = worte(z.t);
    return !n ? 0 : z.k == "t" ? n / 2.2 : z.k == "g" ? 1 : Math.max(2.5, n * 0.4);
  };
  M.szenendauer = s => s.zeilen.reduce((a, z) => a + M.dauer(z), 0);
  M.buchdauer = (d = M.d) => d.szenen.reduce((a, s) => a + M.szenendauer(s), 0);
  M.boarddauer = (d = M.d) => d.bilder.reduce((a, b) => a + (b.bild || b.was ? b.s : 0), 0);
  M.uhr = s => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`;
  M.ortvon = (s, kurz) =>
    !s
      ? ""
      : kurz
        ? s.ort || "Ort fehlt"
        : `${s.io == "aussen" ? "Außen" : "Innen"}, ${s.ort || "Ort fehlt"}, ${s.tag}`;
  // Der Abspann entsteht von selbst
  M.abspann = (d = M.d) => {
    const L = [];
    const leute = M.leute(d);
    if (leute.length)
      L.push(
        `Ein Film von ${leute.length > 1 ? leute.slice(0, -1).join(", ") + " und " + leute.at(-1) : leute[0]}`,
      );
    const rollen = Object.entries(ROLLEN).map(([k, n]) => [
      n,
      d.team.filter((t, i) => t.trim() && d.rolle[i] == k).map(t => t.trim()),
    ]);
    if (leute.length > 1 && rollen.some(([, L]) => L.length))
      L.push(
        rollen
          .filter(([, L]) => L.length)
          .map(([n, L]) => `${n}: ${L.join(" und ")}`)
          .join(", "),
      );
    const spielen = d.personen.filter(p => p.n.trim() && p.wie != "versteckt").map(p => p.n.trim());
    if (!d.niemand && spielen.length) L.push(`Vor der Kamera und am Mikrofon: ${spielen.join(", ")}`);
    for (const m of d.material.filter(m => m.t.trim())) {
      const [n, kurz] = LIZENZEN[m.liz] || ["", ""];
      const von = m.von.trim();
      L.push(
        `${m.art}: „${m.t.trim()}“${von ? ` von ${von}` : ""}${kurz ? `, ${kurz}` : m.liz == "selbst" ? `, ${n}` : ""}${/^(by|bysa|bync)$/.test(m.liz) && m.ort.trim() ? `, ${m.ort.trim()}` : ""}`,
      );
    }
    if (d.ki == "ja" && d.kiwas.trim()) L.push(`Mit KI erzeugt: ${d.kiwas.trim()}`);
    L.push(`${d.klasse.trim() ? `Klasse ${d.klasse.trim()}, ` : ""}${new Date().getFullYear()}`);
    return L;
  };

  /* ---------- Datei speichern und öffnen ---------- */
  M.dateiname = (d = M.d) =>
    `Filmmappe ${d.titel || M.leute(d).join(" ") || "ohne Titel"} ${d.klasse}`
      .replace(/[^\p{L}\p{N} _.-]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80) + ".html";
  M.speichern = () => {
    lade(FILMDRUCK.datei(M.d), M.dateiname());
    offen = false;
    M.letzte = new Date();
    melde("gespeichert");
  };
  // Sucht in einer Datei die Daten der Mappe. Ergebnis: Mappe oder null
  M.lies = t => {
    const m = t.match(/<script type="application\/json" id="filmmappe">([\s\S]*?)<\/script>/);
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
    const d = M.lies(datei.size < 3e7 ? await datei.text().catch(() => "") : "");
    if (!d)
      return fertig?.(
        `„${esc(datei.name)}“ ist keine Filmmappe. Such die Datei, die mit „Filmmappe“ beginnt.`,
        false,
      );
    const los = () => {
      M.uebernimm(d);
      fertig?.(`Die Filmmappe „${esc(M.titel(d))}“ ist offen.`, true);
    };
    // Nachfragen, wenn etwas verloren gehen könnte: offene Mappe nicht gespeichert oder neuer als die Datei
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
      `${aelter ? "Die Datei ist älter als die Mappe, die hier gerade offen ist." : "Hier ist noch eine Mappe offen, die nicht gespeichert ist."}<br>Datei: ${esc(M.titel(d))}, ${wann(d.zeit)}<br>Offen: ${esc(M.titel())}, ${wann(M.d.zeit)}`,
      [
        ["Offene Mappe behalten", () => {}, true],
        ["Die Datei öffnen", los],
      ],
    );
  };
  return M;
})();

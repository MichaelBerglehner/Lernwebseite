/* Die Projektmappe in Modul 2.8.5 (Vier im Bau): Hier sammelt ein Team alles über sein Projekt, vom Auftrag bis zum
   Rückblick. Dieser Teil kümmert sich um die Daten, ums Merken, Speichern und Öffnen. Die einzelnen Blätter stehen in
   blaetter.js, die fertige Datei zum Abgeben macht ausdruck.js.

   Nichts wird verschickt. Die Mappe liegt im Arbeitsspeicher und auf Wunsch
     als Datei: eine HTML-Seite, die man lesen, drucken, abgeben und hier wieder öffnen kann
     im Browser: nur, wenn man das Häkchen „Auf diesem Gerät merken“ setzt

   MAPPE.d             die Daten, Aufbau siehe leer()
   MAPPE.aendere(f)    f(d) ändert etwas, danach wissen es alle, die mit MAPPE.lausche(f) zuhören
   MAPPE.speichern()   lädt die Datei herunter, MAPPE.oeffnen() liest eine
   MAPPE.auf(blatt)    zeigt die ganze Mappe in einem großen Fenster
   MAPPE.zeig(el, blatt, o)   setzt ein einzelnes Blatt in eine Seite der Stunde */
const MAPPE = (() => {
  const ORT = "mappe285";
  const VERSION = 1;
  // Fünf Farben für höchstens fünf Leute, die ersten vier sind die Halstücher der Erdmännchen
  const FARBEN = ["#3aa01e", "#1d7ca1", "#d3261b", "#ffd21f", "#8a4fc4"];
  const HELL = ["#d8f3c6", "#cfe8f4", "#f9d3cf", "#fff3b0", "#e4d6f6"];
  const LEUTE = 5;
  const leer = () => ({
    v: VERSION,
    da: false, // gibt es schon eine Mappe?
    zeit: 0, // letzte Änderung
    teamname: "",
    klasse: "",
    team: [], // { id: "a", n: Vorname, k: das kann ich gut }
    rollen: {}, // { sprechen: "a", planen: "b", bauen: "c", pruefen: "d" }
    regeln: [],
    favoriten: [], // Kürzel aus der Auftragsbörse
    projekt: "", // Kürzel des gewählten Auftrags
    name: "", // Projektname
    kunde: "",
    warum: "",
    ziel: "",
    muss: [], // { t: Text, e: kommt im Entwurf vor, ok: erfüllt }
    kann: [],
    idee: "",
    bilder: { entwurf: [], prototyp: [], produkt: [] },
    papier: false, // Entwurf liegt nur auf Papier vor
    pakete: [], // { id, t: Text, wer: "a", bis: Stunde, stand: 0 bis 3 }
    tagebuch: {}, // { 5: { tag: "2027-02-10", was: { a: Text }, fehlt: ["b"], gut: Text, hakt: Text } }
    tests: [], // { runde: "Prototyp" oder "Endtest", wer, aufgabe, gesehen, idee }
    druck: [], // { teil, datei, masse, gramm, farbe, zahl, stand }
    ohneDruck: false,
    quellen: [], // { was, woher, darf }
    selbst: false,
    ki: "", // "nein", "ja"
    kiwas: "",
    geht: "",
    besonders: "",
    weg: "",
    ohneBild: false,
    vortrag: {}, // { problem: { wer: "a", t: Stichwörter }, … }
    material: "",
    messe: [], // { stand, gut, tipp, sterne }
    rueck: {}, // { a: { stolz, gelernt, anders } }
    regelnote: 0,
  });

  const M = { d: leer(), FARBEN, HELL, LEUTE };
  const hoerer = new Set();
  let merkt = false;
  let offen = false; // gibt es Änderungen, die weder in einer Datei noch im Browser stehen?
  let warte = 0;

  const esc = t =>
    String(t ?? "").replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  M.esc = esc;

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
    if (ja) {
      merkt = schreib();
      return merkt;
    }
    merkt = false;
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      // dann war auch nichts gespeichert
    }
    return false;
  };

  /* ---------- Einlesen: nur übernehmen, was zur Mappe passt ---------- */
  const text = (t, n = 600) => (typeof t == "string" || typeof t == "number" ? String(t).slice(0, n) : "");
  const zahl = (x, a, b, sonst) => (Number.isFinite(+x) ? Math.min(b, Math.max(a, Math.round(+x))) : sonst);
  const liste = (L, f, n = 60) => (Array.isArray(L) ? L.slice(0, n).map(f).filter(Boolean) : []);
  const objekt = o => (o && typeof o == "object" && !Array.isArray(o) ? o : {});
  const bildchen = b =>
    typeof b == "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b) ? b : "";
  function sauber(x) {
    const q = objekt(x);
    const d = leer();
    const ids = "abcde";
    d.da = true;
    d.zeit = +q.zeit || 0;
    d.team = liste(
      q.team,
      p => ids.includes(p?.id) && p.id.length == 1 && { id: p.id, n: text(p.n, 24), k: text(p.k, 80) },
      LEUTE,
    ).filter((p, i, L) => L.findIndex(y => y.id == p.id) == i);
    const wer = i => (d.team.some(p => p.id == i) ? i : "");
    for (const k of [
      "teamname",
      "klasse",
      "projekt",
      "name",
      "kunde",
      "warum",
      "ziel",
      "idee",
      "ki",
      "kiwas",
      "geht",
      "besonders",
      "weg",
      "material",
    ])
      d[k] = text(q[k], 900);
    if (!Object.hasOwn(AUFTRAEGE, d.projekt)) d.projekt = "";
    for (const k of ["papier", "ohneDruck", "selbst", "ohneBild"]) d[k] = !!q[k];
    for (const [r, i] of Object.entries(objekt(q.rollen)))
      if (/^(sprechen|planen|bauen|pruefen)$/.test(r)) d.rollen[r] = wer(i);
    d.regeln = liste(q.regeln, t => text(t, 120), 8);
    d.favoriten = liste(q.favoriten, k => Object.hasOwn(AUFTRAEGE, k) && k, 3);
    for (const k of ["muss", "kann"])
      d[k] = liste(q[k], z => z && { t: text(z.t, 200), e: !!z.e, ok: !!z.ok }, 12);
    for (const k of Object.keys(d.bilder)) d.bilder[k] = liste(objekt(q.bilder)[k], bildchen, 3);
    d.pakete = liste(
      q.pakete,
      p =>
        p && {
          id: text(p.id, 12) || neueId(),
          t: text(p.t, 160),
          wer: wer(p.wer),
          bis: zahl(p.bis, 0, 14, 0),
          stand: zahl(p.stand, 0, 3, 0),
        },
      40,
    );
    for (const [n, e] of Object.entries(objekt(q.tagebuch)))
      if (/^([1-9]|1[0-4])$/.test(n)) {
        const was = {};
        for (const p of d.team) was[p.id] = text(objekt(objekt(e).was)[p.id]);
        d.tagebuch[n] = {
          tag: /^\d{4}-\d\d-\d\d$/.test(e.tag) ? e.tag : "",
          was,
          fehlt: liste(e.fehlt, wer, LEUTE),
          gut: text(e.gut),
          hakt: text(e.hakt),
        };
      }
    const zeile =
      (...K) =>
      z =>
        z && Object.fromEntries(K.map(k => [k, text(z[k], 500)]));
    d.tests = liste(q.tests, zeile("runde", "wer", "aufgabe", "gesehen", "idee"));
    d.druck = liste(q.druck, zeile("teil", "datei", "masse", "gramm", "farbe", "zahl", "stand"), 30);
    d.quellen = liste(q.quellen, zeile("was", "woher", "darf"));
    d.messe = liste(q.messe, zeile("stand", "gut", "tipp", "sterne"));
    for (const [k, v] of Object.entries(objekt(q.vortrag)))
      if (/^[a-z]{3,12}$/.test(k)) d.vortrag[k] = { wer: wer(objekt(v).wer), t: text(objekt(v).t) };
    for (const p of d.team) {
      const r = objekt(objekt(q.rueck)[p.id]);
      d.rueck[p.id] = { stolz: text(r.stolz), gelernt: text(r.gelernt), anders: text(r.anders) };
    }
    d.regelnote = zahl(q.regelnote, 0, 4, 0);
    return d;
  }
  M.sauber = sauber;

  let zaehler = 0;
  const neueId = () => "p" + Date.now().toString(36).slice(-5) + (zaehler++).toString(36);
  M.neueId = neueId;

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
  M.ungesichert = () => M.d.da && offen;
  addEventListener("beforeunload", e => {
    if (M.ungesichert() && inhalt()) e.preventDefault();
  });
  const inhalt = () => M.d.team.some(p => p.n) || !!M.d.projekt || !!M.d.name;

  /* ---------- Kleine Auskünfte ---------- */
  M.leute = () => M.d.team.filter(p => p.n.trim());
  M.person = id => M.d.team.find(p => p.id == id);
  M.nummer = id => "abcde".indexOf(id);
  M.farbe = id => FARBEN[M.nummer(id)] || "#c3ccd1";
  M.hell = id => HELL[M.nummer(id)] || "#eef2f4";
  M.auftrag = () => (Object.hasOwn(AUFTRAEGE, M.d.projekt) ? AUFTRAEGE[M.d.projekt] : null);
  M.titel = () => M.d.name || M.auftrag()?.titel || "Euer Projekt";
  // Kleines Schild mit dem Namen in der Farbe der Person
  M.schild = id => {
    const p = M.person(id);
    return p
      ? `<span class="pm-wer" style="--f:${M.farbe(id)};--h:${M.hell(id)}">${esc(p.n || "?")}</span>`
      : `<span class="pm-wer offen">offen</span>`;
  };

  /* ---------- Datei speichern und öffnen ---------- */
  const dateiname = () => {
    const t = `Projektmappe ${M.d.name || M.d.teamname || "ohne Namen"} ${M.d.klasse}`;
    return (
      t
        .replace(/[^\p{L}\p{N} _.-]+/gu, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 80) + ".html"
    );
  };
  M.dateiname = dateiname;
  M.lade = (inhalt, name, art = "text/html") => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([inhalt], { type: art }));
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 8000);
  };
  M.speichern = () => {
    M.lade(AUSDRUCK.datei(M.d), dateiname());
    offen = false;
    M.letzte = new Date();
    melde("gespeichert");
  };
  // Sucht in einer Datei die Daten der Mappe. Ergebnis: Mappe oder null
  M.lies = t => {
    const m = t.match(/<script type="application\/json" id="projektmappe">([\s\S]*?)<\/script>/);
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
    f.onchange = async () => {
      const datei = f.files[0];
      f.remove();
      if (datei) M.nimm(datei, fertig);
    };
    f.oncancel = () => f.remove();
    f.click();
  };
  M.nimm = async (datei, fertig) => {
    const d = datei.size < 3e7 ? M.lies(await datei.text().catch(() => "")) : null;
    if (!d)
      return fertig?.(
        `„${esc(datei.name)}“ ist keine Projektmappe. Sucht die Datei, die mit „Projektmappe“ beginnt.`,
        false,
      );
    // Nachfragen, wenn etwas verloren gehen könnte: offene Mappe nicht gespeichert oder neuer als die Datei
    const aelter = M.d.zeit > d.zeit + 1000;
    const alt = M.d.da && inhalt() && M.d.zeit != d.zeit && (aelter || M.ungesichert());
    const los = () => {
      M.uebernimm(d);
      fertig?.(`Willkommen zurück! ${esc(M.titel())} ist geöffnet.`, true);
    };
    if (!alt) return los();
    const uhr = z =>
      z
        ? new Date(z).toLocaleString("de-DE", {
            day: "numeric",
            month: "long",
            hour: "2-digit",
            minute: "2-digit",
          }) + " Uhr"
        : "unbekannt";
    M.frage(
      `${aelter ? "Die Datei ist älter als die Mappe, die hier gerade offen ist." : "Hier ist noch eine Mappe offen, die nicht gespeichert ist."}<br>Datei: ${esc(d.name || d.teamname || "ohne Namen")}, ${uhr(d.zeit)}<br>Offen: ${esc(M.d.name || M.d.teamname || "ohne Namen")}, ${uhr(M.d.zeit)}`,
      [
        ["Offene Mappe behalten", () => {}, true],
        ["Die Datei öffnen", los],
      ],
    );
  };

  /* ---------- Fenster ---------- */
  // Kurze Rückfrage mit Knöpfen: [[Text, Funktion, hervorgehoben], …]
  M.frage = (t, K) => {
    const d = document.createElement("dialog");
    d.className = "pm-frage inhalt";
    d.innerHTML = `<p>${t}</p><div class="knoepfe">${K.map(([n, , h]) => `<button type="button"${h ? "" : ' class="hell"'}>${n}</button>`).join("")}</div>`;
    document.body.append(d);
    d.addEventListener("close", () => d.remove());
    d.querySelectorAll("button").forEach(
      (b, i) =>
        (b.onclick = () => {
          d.close();
          K[i][1]();
        }),
    );
    d.showModal();
  };

  return M;
})();

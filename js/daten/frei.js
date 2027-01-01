/* Seite datenwerkstatt.html: die Datenwerkstatt ohne Aufgabe, mit Beispielen, Datenbanken als Datei und CSV zum Einlesen.

   datenwerkstatt.html#b=2   öffnet gleich das zweite Beispiel (inhalte/informatik/beispiele-2-3-1.js)
   Speichern legt eine .json-Datei auf dem Gerät ab. Beim Öffnen wird sie Feld für Feld geprüft und neu aufgebaut (einlesen.js).
   Nichts davon kommt auf einen Server. Gemerkt wird nur mit Häkchen, im Browser unter dem Namen „datenfrei“. */
{
  const ORT = "datenfrei";
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const q = x => document.querySelector(x);
  const el = q(".dw");
  let merkt = false;
  let gemerkt = null;
  let W = null; // die geöffnete Werkstatt

  /* ---------- Merken ---------- */
  try {
    gemerkt = JSON.parse(localStorage.getItem(ORT) || "null");
    merkt = !!gemerkt;
  } catch {
    // nichts gespeichert
  }
  const sichere = () => {
    if (!merkt || !W) return;
    try {
      localStorage.setItem(ORT, JSON.stringify(W.bank.json()));
    } catch {
      // Dann bleibt es nur bis zum Schließen der Seite da
    }
  };
  let uhr = 0;
  const merkeBald = () => {
    clearTimeout(uhr);
    uhr = setTimeout(sichere, 500);
  };
  addEventListener("pagehide", sichere);
  q("#merk").checked = merkt;
  q("#merk").onchange = e => {
    merkt = e.target.checked;
    if (merkt) return sichere();
    try {
      localStorage.removeItem(ORT);
    } catch {
      // dann war auch nichts gespeichert
    }
  };

  /* ---------- Datenbank laden. Mit „Rückgängig“ kommt die alte zurück ---------- */
  const lade = (j, satz) => {
    const alt = W.stand();
    W.setze({ j });
    W.rueck.push(alt);
    W.male();
    W.melde(satz, "ja");
    merkeBald();
  };
  const inhalt = b =>
    b.tabellen.length
      ? b.tabellen
          .map(t => `${t.name} (${t.zeilen.length == 1 ? "1 Datensatz" : t.zeilen.length + " Datensätze"})`)
          .join(", ")
      : "noch ohne Tabelle";

  /* ---------- Dateien ---------- */
  const waehle = (arten, f) => {
    const d = Object.assign(document.createElement("input"), { type: "file", accept: arten, hidden: true });
    document.body.append(d);
    d.onchange = () => {
      f(d.files[0]);
      d.value = "";
    };
    return d;
  };
  const oeffne = async f => {
    if (!f || !W) return;
    const D = DATEN;
    try {
      if (f.size > 12e6) throw new D.Fehler("Diese Datei ist zu groß.");
      if (/\.(xlsx?|ods|accdb|mdb)$/i.test(f.name))
        throw new D.Fehler(
          "Diese Datei kann ich nicht direkt lesen. Speichere sie zuerst in ihrem Programm als CSV-Datei.",
        );
      const T = D.textAus(await f.arrayBuffer());
      if (/^\s*\{/.test(T)) {
        const b = D.reinige(JSON.parse(T));
        return lade(b, `Geladen: ${inhalt(b)}`);
      }
      const t = D.liesCsv(
        T,
        f.name,
        W.bank.tabellen.map(x => x.name),
      );
      if (W.tu(() => W.bank.neueTabelle(t.name, t.felder, t.zeilen))) {
        W.oeffne("tabelle", s => Object.assign(s, { tabelle: t.name, sicht: "daten" }));
        W.melde(
          `Neue Tabelle ${t.name} mit ${t.zeilen.length} Datensätzen. ${t.hinweis || "Schau im Entwurf nach, ob die Datentypen stimmen."}`,
          "ja",
        );
      }
    } catch (e) {
      W.melde(
        e instanceof D.Fehler
          ? e.satz
          : "Diese Datei kann ich nicht lesen. Es muss eine Datenbank von dieser Seite sein oder eine CSV-Datei.",
        "nein",
      );
    }
  };
  const datenbank = waehle(".json,application/json", oeffne);
  const csv = waehle(".csv,.txt,.tsv,text/csv,text/plain", oeffne);
  addEventListener("dragover", e => e.dataTransfer?.types.includes("Files") && e.preventDefault());
  addEventListener("drop", e => {
    if (!e.dataTransfer?.files.length) return;
    e.preventDefault();
    oeffne(e.dataTransfer.files[0]);
  });

  /* ---------- Leiste ---------- */
  const BEISPIELE = BEISPIELE_231;
  const plan = i => {
    const [, , wo, nur] = BEISPIELE[i];
    const j = typeof wo == "string" ? DATENBANKEN[wo] : wo;
    return nur ? { ...j, tabellen: j.tabellen.filter(t => nur.includes(t.name)) } : j;
  };
  const wahl = q("#beispiel");
  wahl.insertAdjacentHTML(
    "beforeend",
    BEISPIELE.map(([n], i) => `<option value="${i}">${n}</option>`).join(""),
  );
  wahl.onchange = () => {
    if (wahl.value && W) lade(plan(+wahl.value), BEISPIELE[+wahl.value][1]);
    wahl.value = "";
  };
  q(".dw-fleiste").onclick = e => {
    const f = e.target.closest("button")?.dataset.fr;
    if (!f || !W) return;
    if (f == "neu") lade({ tabellen: [] }, "Eine leere Datenbank. Gib der ersten Tabelle einen Namen.");
    if (f == "auf") datenbank.click();
    if (f == "csv") csv.click();
    if (f == "sichern")
      DATEN.ladeHerunter(
        (W.bank.name || "Meine Datenbank").replace(/[^\wäöüÄÖÜß .-]/g, "") + ".json",
        JSON.stringify(W.bank.json()),
        "application/json",
      );
  };

  /* ---------- Los ---------- */
  const skript = f =>
    new Promise((ja, nein) =>
      document.head.append(
        Object.assign(document.createElement("script"), { src: f + VERSION, onload: ja, onerror: nein }),
      ),
    );
  DATENSTAND.lade()
    .then(() => skript("js/daten/einlesen.js"))
    .then(() => {
      const nr = +(location.hash.match(/^#b=(\d)$/)?.[1] || 0);
      let start = null;
      if (!BEISPIELE[nr - 1] && gemerkt) {
        try {
          start = DATEN.reinige(gemerkt);
        } catch {
          // unbrauchbar, dann eben von vorn
        }
      }
      const i = BEISPIELE[nr - 1] ? nr - 1 : 0;
      W = DATENWERKSTATT(
        el,
        {
          frei: true,
          teile: ["tabelle", "abfrage", "formular", "bericht", "brief"],
          bank: start || plan(i),
          befehle: [
            "SELECT",
            "*",
            ",",
            "FROM",
            "WHERE",
            "=",
            "<",
            ">",
            "LIKE",
            "''",
            "%",
            "AND",
            "OR",
            "ORDER BY",
            "DESC",
            "COUNT(*)",
            "GROUP BY",
            "JOIN",
            "ON",
          ],
        },
        { merke: merkeBald },
      );
      W.melde(start ? "Willkommen zurück! Hier ist deine Datenbank vom letzten Mal." : BEISPIELE[i][1], "ja");
    })
    .catch(e => {
      el.innerHTML =
        '<p class="dw-warten">Die Datenwerkstatt konnte nicht geladen werden. Bitte lade die Seite neu.</p>';
      console.error(e);
    });
}

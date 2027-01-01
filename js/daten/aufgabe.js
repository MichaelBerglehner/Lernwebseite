/* Schritte vom Typ "daten" in Modul 2.3.1: eine Aufgabe in der Datenwerkstatt.
   Diese kleine Datei kommt mit der Seite. Das Programm selbst (werkstatt.js und die Dateien daneben) wird erst geladen,
   wenn man eine Kachel öffnet.

   { art: "daten", titel, text, min, hilfe,
     bank: "fall"                  Name aus DATENBANKEN (inhalte/informatik/daten-2-3-1.js) oder selbst eine Datenbank, siehe kern.js
     nur: ["HINWEISE"]             nur diese Tabellen sind da
     teile: ["tabelle", "abfrage"]      was man sieht: tabelle, abfrage, formular, bericht, brief. Der erste Teil ist offen
     start: { … }                  Anfang der einzelnen Teile:
        tabelle: { tabelle: "SPUREN", sicht: "entwurf" }      sicht: "daten" oder "entwurf"
        abfrage: { sicht: "sql", sql: "SELECT …" } oder { sicht: "bau", bau: {…} }
        formular, bericht, brief: { … }      siehe die gleichnamigen Dateien
     fest: ["entwurf"]             gesperrt: "entwurf" (Aufbau der Tabelle), "daten" (Datensätze), "bau" (nur SQL), "sql" (nur Baukasten)
     befehle: ["SELECT", "FROM"]   Knöpfe unter dem SQL-Fenster
     ziele: [{ t: "…", tipp: "…", abfrage: "SELECT …" }]      siehe pruefen.js
     loesung: W => { … }           baut die Lösung ein. Die Tests rechnen damit jede Aufgabe nach, und der letzte Tipp benutzt sie
     ende: "…"                     Satz, wenn alles erledigt ist
     frei: true                    ohne Ziele, zum Ausprobieren
     pruefung: true }              für Leistungsnachweise: Debbie nennt nur den Fehler, ohne Tipp und ohne Hinweise. Die Knöpfe
                                   „Von vorn“ und „Drucken“ fehlen */
const DATENSTAND = {
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: schon gelöst
  arbeit: {}, // zuletzt bearbeitete Datenbank je Schritt, solange die Seite offen ist
  merken: () => {}, // setzt js/geschichten/abe.js ein
  bild: n => `bilder/daten/${n}.svg`, // in einem Leistungsnachweis stecken die Bilder in der Datei
};
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const DATEIEN = [
    "js/daten/kern",
    "js/daten/sql",
    "js/daten/bau",
    "js/daten/ausgabe",
    "js/daten/werkstatt",
    "js/daten/tabelle",
    "js/daten/abfrage",
    "js/daten/formular",
    "js/daten/bericht",
    "js/daten/brief",
    "js/daten/pruefen",
    "inhalte/informatik/daten-2-3-1",
  ];
  let geholt = false;
  DATENSTAND.hole = () => {
    if (geholt) return;
    geholt = true;
    DATEIEN.forEach(f =>
      document.head.append(
        Object.assign(document.createElement("link"), {
          rel: "preload",
          as: "script",
          href: f + ".js" + VERSION,
        }),
      ),
    );
  };
  let geladen = null;
  const da = new Set();
  DATENSTAND.lade = () =>
    (geladen =
      geladen ||
      (async () => {
        DATENSTAND.hole();
        for (const f of DATEIEN) {
          if (da.has(f)) continue;
          await new Promise((ja, nein) => {
            const s = document.createElement("script");
            s.src = f + ".js" + VERSION;
            s.onload = ja;
            s.onerror = () => nein(new Error(f));
            document.head.append(s);
          });
          da.add(f);
        }
      })().catch(e => {
        geladen = null;
        throw e;
      }));

  if (typeof STUNDE != "undefined") {
    const bau = (el, s, ort, gut) =>
      DATENSTAND.lade()
        .then(() => DATENWERKSTATT(el.querySelector(".dw"), s, { gut, ort, folie: el.closest(".folie") }))
        .catch(e => {
          const p = el.querySelector(".dw");
          p.innerHTML =
            '<p class="dw-warten">Die Datenwerkstatt konnte nicht geladen werden. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>';
          p.querySelector("button").onclick = () => bau(el, s, ort, gut);
          console.error(e);
        });
    STUNDE.neu("daten", {
      name: () => "In der Datenwerkstatt",
      folie: "daten",
      pruefbar: true,
      html: () => '<div class="dw"><p class="dw-warten">Die Datenwerkstatt wird geladen …</p></div>',
      tipps: s =>
        s.loesung
          ? [() => 'Soll ich es dir zeigen? <button type="button" data-dw-loese>Lösung einbauen</button>']
          : [],
      aktiv(el, s, h, gut, ort) {
        if (DATENSTAND.sterne[ort]) setTimeout(gut);
        // Erst aufbauen, wenn die Seite dran ist
        const folie = el.closest(".folie");
        let fertig = false;
        const los = () => {
          if (fertig || folie.hidden || !el.isConnected) return;
          fertig = true;
          removeEventListener("folie", los);
          bau(el, s, ort, gut);
        };
        addEventListener("folie", los);
        setTimeout(los);
      },
    });
    document.addEventListener("click", e => {
      const k = e.target.closest?.("[data-dw-loese]");
      if (k) k.closest(".folie")?.querySelector(".dw")?.loese?.();
    });
  }
}

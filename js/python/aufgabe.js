/* Schritte vom Typ "python" in Modul 2.6.1: eine Aufgabe in der Python-Werkstatt mit bis zu drei Stufen.
   Diese kleine Datei kommt mit der Seite. Das Programm selbst (werkstatt.js und die Dateien daneben) wird erst geladen,
   wenn man eine Kachel öffnet.

   { art: "python", titel, text, min,
     modus: "vorhersage"         Der Code steht schon da. Zuerst aufschreiben, was herauskommt, dann starten
            "puzzle"             Die Zeilen der Lösung liegen durcheinander
     stufen: [ { text, anfang, loesung, hilfe: ["Tipp 1", …], proben, was, buehne, karten, muss, ruf, tests }, … ]
       text      die Aufgabe. beispiel: ["Mia", "14"] zeigt dazu, wie das fertige Programm mit diesen Eingaben läuft
       anfang    Programm, das schon dasteht. Lücken sind ___. Ohne anfang geht es mit dem Programm der Stufe davor weiter
       loesung   Musterlösung. Sie prüft das Programm, steckt in der Hilfe und wird von den Tests nachgerechnet
       proben, was, buehne, karten, bild, muss, ruf, tests      siehe pruefen.js
       plan      "struktogramm" oder "ablauf": Der Plan der Musterlösung steht bei der Aufgabe
       werte     { a: [3, 4, 5] }: Beim Vorhersagen wird a im Programm durch eine dieser Zahlen ersetzt
       falsch    ["Zeile", …]: überzählige Zeilen beim Puzzle
     speicher: "projekt"         alle Schritte mit demselben Namen arbeiten am selben Programm weiter
     frei: true                  keine Prüfung, der Schritt gilt nach dem ersten Lauf ohne Fehler als gelöst.
                                 Tipps dürfen hier Funktionen sein, starthilfe: () => Python-Text gibt dazu einen Knopf
     spick: 5                    Spickzettel bis zu dieser Stunde. Sonst zählt die Nummer der Kachel

   Wer eine schwere Stufe löst, bekommt die leichteren dazu. Gelöst ist der Schritt ab der ersten Stufe. */
const PYSTAND = {
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: beste Stufe
  prog: {}, // zuletzt geschriebenes Programm je Stufe
  kaefer: {}, // gefundene Fehlerarten für Eckis Sammlung: Kürzel -> wie oft
  tempo: 4,
  schrift: 0,
  worte: true, // Pläne in Worten oder mit Python-Text
  merken: () => {}, // setzt js/geschichten/pythia.js ein
};
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const DATEIEN = [
    "lesen",
    "laufen",
    "wortschatz",
    "fahren",
    "pythia",
    "plan",
    "planer",
    "schreiben",
    "buehne",
    "pruefen",
    "spickzettel",
    "puzzle",
    "werkstatt",
  ].map(n => "js/python/" + n);
  // Alle Dateien gleichzeitig holen. Ausgeführt werden sie erst in lade(), der Reihe nach
  const geholt = new Set();
  PYSTAND.hole = (art = "preload") => {
    if (geholt.has(art)) return;
    geholt.add(art);
    DATEIEN.forEach(f =>
      document.head.append(
        Object.assign(document.createElement("link"), { rel: art, as: "script", href: f + ".js" + VERSION }),
      ),
    );
  };
  PYSTAND.bild = n => `bilder/python/${n}.svg${VERSION}`;
  let geladen = null;
  const da = new Set();
  PYSTAND.lade = () =>
    (geladen =
      geladen ||
      (async () => {
        PYSTAND.hole();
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

  /* In Texten und Fragen:
     <div class="py-plan">Python-Text</div> wird zum Struktogramm, mit data-art="ablauf" zum Ablaufplan,
     mit data-worte="nein" steht der Python-Text darin */
  const zeichne = () => {
    PYFARBEN.in(document);
    const L = [...document.querySelectorAll(".py-plan:not(.da)")].filter(d => d.offsetParent);
    if (!L.length) return;
    PYSTAND.lade().then(() =>
      L.forEach(d => {
        if (d.classList.contains("da")) return;
        d.classList.add("da");
        const text = d.textContent;
        const T = PLAN.ausPython(PY.lies(text), text, { worte: d.dataset.worte != "nein" });
        d.innerHTML =
          d.dataset.art == "ablauf"
            ? PLAN.ablauf(T)
            : PLAN.struktogramm(T, { breite: Math.min(+d.dataset.breite || 400, d.clientWidth - 6 || 400) });
        dispatchEvent(new Event("resize"));
      }),
    );
  };
  addEventListener("folie", () => setTimeout(zeichne));
  PYSTAND.zeichne = zeichne;

  if (typeof STUNDE != "undefined") {
    const bau = (el, s, ort, gut) =>
      PYSTAND.lade()
        .then(() => PYWERKSTATT.bau(el.querySelector(".pyw"), s, { gut, ort, folie: el.closest(".folie") }))
        .catch(e => {
          const p = el.querySelector(".pyw");
          p.innerHTML =
            '<p class="pyw-warten">Die Python-Werkstatt konnte nicht geladen werden. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>';
          p.querySelector("button").onclick = () => bau(el, s, ort, gut);
          console.error(e);
        });
    STUNDE.neu("python", {
      name: s => ({ vorhersage: "Sag voraus", puzzle: "Ordne die Zeilen" })[s.modus] || "Programmiere",
      folie: "pywerk",
      pruefbar: true,
      eigeneHilfe: true, // Jede Stufe hat ihre eigenen Tipps
      html: () => '<div class="pyw"><p class="pyw-warten">Die Python-Werkstatt wird geladen …</p></div>',
      tipps: s =>
        Array.from(
          { length: s.modus == "vorhersage" || s.frei ? 2 : 4 },
          (_, n) => el => el.querySelector(".pyw").tipp?.(n) || "",
        ),
      aktiv(el, s, h, gut, ort) {
        // Hat jemand hier schon einen Stern (gemerkt im Browser), ist der Schritt gelöst
        if (PYSTAND.sterne[ort]) setTimeout(gut);
        // Erst aufbauen, wenn die Seite dran ist. Sonst rechnen alle Aufgaben der Stunde auf einmal
        const folie = el.closest(".folie");
        let da = false;
        const los = () => {
          if (da || folie.hidden || !el.isConnected) return;
          da = true;
          removeEventListener("folie", los);
          bau(el, s, ort, gut);
        };
        addEventListener("folie", los);
        setTimeout(los);
      },
    });
    // Struktogramme selbst bauen, siehe planer.js
    STUNDE.neu("planer", {
      name: () => "Zeichne den Plan",
      folie: "pywerk",
      pruefbar: true,
      html: () => '<div class="pyp-bau"><p class="pyw-warten">Der Planer wird geladen …</p></div>',
      tipps: s => (s.loesung ? [el => el.querySelector(".pyp-bau").tipp?.() || ""] : []),
      aktiv(el, s, h, gut, ort) {
        if (PYSTAND.sterne[ort]) setTimeout(gut);
        const folie = el.closest(".folie");
        let da = false;
        const los = () => {
          if (da || folie.hidden || !el.isConnected) return;
          da = true;
          removeEventListener("folie", los);
          PYSTAND.lade().then(() => PLANER(el.querySelector(".pyp-bau"), s, { gut, ort, folie }));
        };
        addEventListener("folie", los);
        setTimeout(los);
      },
    });
  }
}

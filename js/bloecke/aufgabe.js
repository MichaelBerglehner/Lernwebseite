/* Schritte vom Typ "bloecke" in Modul 1.2: eine Aufgabe in der Blockwerkstatt mit bis zu drei Stufen.
   Diese kleine Datei kommt mit der Seite. Das Programm selbst (blockwerkstatt.js und die Dateien daneben) wird erst
   geladen, wenn man eine Kachel öffnet.

   { art: "bloecke", titel, text, min,
     welt: { art: "raster", thema: "park" },          siehe welt-raster.js, welt-spur.js, welt-buehne.js, welt-arena.js
     bloecke: ["vor", "links", ["mal", 4]],            Bausteine in der Palette, "vor*3" = nur dreimal da
     worte: { nimm: "nimm den Knochen" },              eigener Text für Bausteine
     modus: "vorhersage",                              nur beim Vorhersagen: Wo bleibt das Tier stehen?
     stufen: [ { text, karte, loesung, anfang, max, bloecke, hilfe: ["Tipp 1", "Tipp 2"] }, …, … ] }
       loesung   Musterlösung als Python-Text. Sie wird von den Tests nachgerechnet und in der Hilfe gezeigt.
       anfang    Programm, das am Anfang schon da ist, zum Beispiel mit einem Fehler
       max       höchstens so viele Bausteine, muss: ["mal"]: dieser Baustein muss vorkommen
     speicher: "spiel"      alle Schritte einer Stunde mit demselben Namen arbeiten am selben Programm weiter
     datei: "Mein Spiel"    Knöpfe zum Speichern und Öffnen

   Wer eine schwere Stufe löst, bekommt die leichteren dazu. Gelöst ist der Schritt ab der ersten Stufe.

   BLOCKSTAND.bild("nuss") ist die Adresse eines Bildes. Stecken Bilder in einer Datei, zum Beispiel in einer
   Prüfungsdatei, stehen sie in BLOCKSTAND.bilder. BLOCKSTAND.pruefung(Text) startet den Prüfungsmodus. */
const BLOCKSTAND = {
  // Dinge und Futter, die in den Aufgaben vorkommen, für die Auswahlfelder
  liste: {
    ding: [
      ["beere", "eine Beere"],
      ["pilz", "ein Pilz"],
      ["loewe", "ein Löwe"],
      ["elefant", "ein Elefant"],
      ["robbe", "eine Robbe"],
      ["giraffe", "eine Giraffe"],
    ],
    futter: [
      ["fleisch", "Fleisch"],
      ["heu", "Heu"],
      ["fisch", "Fisch"],
      ["blaetter", "Blätter"],
    ],
    figur: [
      ["rosi", "Rosi"],
      ["sand", "den Sand"],
      ["rand", "den Rand"],
      ["ball", "den Ball"],
    ],
  },
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: beste Stufe
  prog: {}, // zuletzt gebautes Programm je Stufe
  bilder: {}, // eigene Bilder: Name -> "data:image/svg+xml;base64,…"
  python: false,
  tempo: 2,
};
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const DATEIEN = [
    "js/pruefungen/python",
    "js/bloecke/sprache",
    "js/bloecke/klang",
    "js/bloecke/lauf",
    "js/bloecke/welt-raster",
    "js/bloecke/welt-spur",
    "js/bloecke/welt-buehne",
    "js/bloecke/welt-arena",
    "js/bloecke/ardubot",
    "js/bloecke/editor",
    "js/bloecke/blockwerkstatt",
  ];
  // Alle Dateien gleichzeitig holen. Ausgeführt werden sie erst in lade(), der Reihe nach. Die Übersicht holt sie
  // schon einmal mit "prefetch", dann ist die Werkstatt nach dem Klick auf eine Kachel sofort da.
  const geholt = new Set();
  BLOCKSTAND.hole = (art = "preload") => {
    if (geholt.has(art)) return;
    geholt.add(art);
    DATEIEN.forEach(f =>
      document.head.append(
        Object.assign(document.createElement("link"), { rel: art, as: "script", href: f + ".js" + VERSION }),
      ),
    );
  };
  BLOCKSTAND.bild = n => BLOCKSTAND.bilder[n] || `bilder/bloecke/${n}.svg${VERSION}`;
  let geladen = null;
  const da = new Set();
  // Auch die freie Werkstatt auf der Seite "Programme" lädt so
  BLOCKSTAND.lade = () =>
    (geladen =
      geladen ||
      (async () => {
        if (typeof BLOCKWERKSTATT != "undefined") return; // schon da, zum Beispiel in einer Prüfungsdatei
        BLOCKSTAND.hole();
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

  // Prüfungsmodus: Die Aufgaben stehen in einer Datei, die man in der Blockwerkstatt öffnet
  BLOCKSTAND.pruefung = async text => {
    if (typeof BLOCKPRUEFUNG == "undefined") {
      const dazu = (art, x) =>
        new Promise((ja, nein) =>
          document.head.append(
            Object.assign(document.createElement(art), x, {
              onload: ja,
              onerror: () => nein(new Error(art)),
            }),
          ),
        );
      await Promise.all([
        dazu("link", { rel: "stylesheet", href: "css/blockpruefung.css" + VERSION }),
        dazu("script", { src: "js/pruefungen/leistungsnachweis.js" + VERSION }),
      ]);
      await dazu("script", { src: "js/bloecke/pruefung.js" + VERSION });
    }
    return BLOCKPRUEFUNG.oeffne(text);
  };

  /* Kleine Programme in Fragen und Texten: <div class="bl-code" data-welt="raster">vorwaerts()</div> wird zu
     Bausteinen. Mit data-py steht dasselbe in Python daneben, data-worte sind eigene Texte wie in den Aufgaben. */
  const zeichne = () => {
    const L = [...document.querySelectorAll(".bl-code:not(.da)")].filter(d => d.offsetParent);
    if (!L.length) return;
    BLOCKSTAND.lade().then(() =>
      L.forEach(d => {
        if (d.classList.contains("da")) return;
        d.classList.add("da");
        const py = d.textContent;
        const S = SPRACHE.ausPython(py, d.dataset.welt || "raster", { liste: BLOCKSTAND.liste });
        const K = S.flatMap(x => (x.b == "start" ? x.k[0] : [x]));
        const bild = EDITOR.bild(K, {
          liste: BLOCKSTAND.liste,
          worte: d.dataset.worte ? JSON.parse(d.dataset.worte) : {},
        });
        d.replaceChildren(bild);
        if ("py" in d.dataset) {
          const p = document.createElement("pre");
          p.className = "bl-py";
          p.innerHTML = SPRACHE.python(S, BLOCKSTAND.liste)
            .map(z => "    ".repeat(z.e) + BLOCKWERKSTATT.farbig(z.t))
            .join("\n");
          d.append(p);
        }
        EDITOR.formen(bild);
        // Breite Bausteine werden etwas kleiner, damit sie neben die Frage passen
        for (let g = 15.5; bild.scrollWidth > d.clientWidth + 1 && g > 12; g -= 0.5) {
          d.style.fontSize = g + "px";
          EDITOR.formen(bild);
        }
        dispatchEvent(new Event("resize"));
      }),
    );
  };
  addEventListener("folie", () => setTimeout(zeichne));

  if (typeof STUNDE != "undefined") {
    STUNDE.neu("bloecke", {
      name: s => (s.modus == "vorhersage" ? "Sag voraus" : "Programmiere"),
      pruefbar: true,
      eigeneHilfe: true, // Jede Stufe hat ihre eigenen Tipps
      html: () => '<div class="bw"><p class="bw-warten">Die Blockwerkstatt wird geladen …</p></div>',
      tipps: s =>
        [0, 1, 2, 3]
          .slice(0, s.modus == "vorhersage" ? 2 : 4)
          .map(n => el => el.querySelector(".bw").tipp?.(n) || ""),
      aktiv(el, s, h, gut, ort) {
        // Hat jemand hier schon einen Stern (gemerkt im Browser), ist der Schritt gelöst. setTimeout: zuerst die Seiten bauen
        if (BLOCKSTAND.sterne[ort]) setTimeout(gut);
        const bau = () =>
          BLOCKSTAND.lade()
            .then(() =>
              BLOCKWERKSTATT.bau(el.querySelector(".bw"), s, { gut, ort, folie: el.closest(".folie") }),
            )
            .catch(e => {
              const p = el.querySelector(".bw");
              p.innerHTML =
                '<p class="bw-warten">Die Blockwerkstatt konnte nicht geladen werden. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>';
              p.querySelector("button").onclick = bau;
              console.error(e);
            });
        bau();
      },
    });
  }
}

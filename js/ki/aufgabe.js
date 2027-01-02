/* Schritte vom Typ "ki" in Modul 2.7.3: eine Aufgabe im KI-Labor.
   Diese kleine Datei kommt mit der Seite. Die Programme selbst werden erst geladen, wenn man eine Kachel öffnet.

   { art: "ki", titel, text, min, hilfe,
     programm: "schach"    Bauernschach        schach.js     verstärkendes Lernen mit Leckerli, Vorausrechnen
               "garten"    Stöckchen-Garten    garten.js     verstärkendes Lernen mit Belohnungen
               "regeln"    Sprechstunde        regeln.js     Expertensystem: Fakten, Regeln, Schlüsse
               "baum"      Baumschule          baum.js       Entscheidungsbäume
               "auge"      Bilderkenner        auge.js       Bilder unterscheiden: Kamera, malen, Album
               "rudel"     Rudelfinder         rudel.js      Gruppen finden
               "neuron"    Netzwerkstatt       neuron.js     ein Neuron und ein kleines Netz
               "sprache"   Plapperkasten       sprache.js    Gepetta (nächstes Wort) und Madame Chat (Regeln)
     daten: { … }          Einstellungen für das Programm, stehen oben in der jeweiligen Datei
     ziele: [{ t: "Gewinne einmal.", wenn: w => w.siege > 0, tipp: "…", woran: w => "…" },
             { t: "Wer gewinnt?", frage: ["*Der Professor", "Du"] },
             { t: "Wie viele?", antwort: ["6", "sechs"], falsch: "Zähl noch einmal." }]
                           wenn bekommt den Zustand des Programms. Was er enthält, steht in der jeweiligen Datei bei „Zustand“.
                           woran sagt, was noch fehlt. Es erscheint im geöffneten Tipp
     loesung: w => { … }   baut die Lösung ein. Der letzte Tipp benutzt sie, und der Test rechnet damit jede Aufgabe nach
     ende: "…"             Satz, wenn alles erledigt ist
     frei: true }          ohne Aufträge, zum Ausprobieren */
const KISTAND = {
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: schon gelöst
  arbeit: {}, // Zustand je Schritt, solange die Seite offen ist
  merken: () => {}, // setzt js/geschichten/kilian.js ein
  bild: n => `bilder/hunde/${n}.svg`,
};
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const PROGRAMME = ["schach", "garten", "regeln", "baum", "auge", "rudel", "neuron", "sprache"];
  const DATEIEN = p => [
    // Hat das Filmstudio (Modul 2.8.3) den Rahmen schon geladen, kommt er kein zweites Mal
    ...(typeof KILABOR == "undefined" || geladen.labor ? ["kern", "labor"] : []),
    ...(p == "auge" ? ["hunde"] : []),
    ...(p == "baum" ? ["hunde"] : []),
    p,
  ];
  const geladen = {};
  const hole = f =>
    (geladen[f] =
      geladen[f] ||
      new Promise((ja, nein) => {
        const s = document.createElement("script");
        s.src = `js/ki/${f}.js${VERSION}`;
        s.async = false; // der Reihe nach
        s.onload = ja;
        s.onerror = () => {
          delete geladen[f];
          nein(new Error(f));
        };
        document.head.append(s);
      }));
  KISTAND.lade = p => {
    if (!PROGRAMME.includes(p)) return Promise.reject(new Error(`Das Programm „${p}“ gibt es nicht.`));
    return Promise.all(DATEIEN(p).map(hole));
  };

  if (typeof STUNDE != "undefined") {
    const bau = (el, s, ort, gut) =>
      KISTAND.lade(s.programm)
        .then(() => el.isConnected && KILABOR(el.querySelector(".ki"), s, { gut, ort }))
        .catch(e => {
          const p = el.querySelector(".ki");
          p.innerHTML =
            '<p class="ki-warten">Das KI-Labor konnte nicht geladen werden. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>';
          p.querySelector("button").onclick = () => bau(el, s, ort, gut);
          console.error(e);
        });
    STUNDE.neu("ki", {
      name: () => "Im KI-Labor",
      folie: "ki",
      pruefbar: true,
      html: () => '<div class="ki"><p class="ki-warten">Das KI-Labor wird geladen …</p></div>',
      tipps: s =>
        s.loesung
          ? [() => 'Soll ich es dir zeigen? <button type="button" data-ki-loese>Lösung einbauen</button>']
          : [],
      aktiv(el, s, h, gut, ort) {
        if (KISTAND.sterne[ort]) setTimeout(gut);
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
      const k = e.target.closest?.("[data-ki-loese]");
      if (k) k.closest(".folie")?.querySelector(".ki")?.loese?.();
    });
  }
}

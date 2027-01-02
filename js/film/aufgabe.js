/* Schritte vom Typ "dreh" in Modul 2.8.3: eine Aufgabe im Filmstudio.
   Diese kleine Datei kommt mit der Seite. Die Programme selbst werden erst geladen, wenn man eine Kachel öffnet.
   Den Rahmen mit Auftrag, Zielen und Tipps stellt das KI-Labor (js/ki/labor.js), deshalb gelten dieselben Angaben:

   { art: "dreh", titel, text, min, hilfe,
     programm: "kamera"    Kamerakran            kamera.js    Einstellungsgrößen, Perspektive, Bewegung, Handlungsachse
               "ton"       Tonstudio             ton.js       Pegel, Aufnahme, Schneiden, Filter, Mischen
               "schnitt"   Schneidetisch         schnitt.js   Klipps ordnen, kürzen, teilen, Übergänge, Text, Musik
               "presse"    Filmpresse            presse.js    Abtastung, Auflösung, Kompression, Dateigröße
               "check"     Film-Check            check.js     prüft eine Videodatei
     daten: { … }          Einstellungen für das Programm, stehen oben in der jeweiligen Datei
     ziele, loesung, ende  genauso wie im KI-Labor, siehe js/ki/aufgabe.js */
const FILMSTAND = {
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: schon gelöst
  arbeit: {}, // Zustand je Schritt, solange die Seite offen ist
  merken: () => {}, // setzt js/geschichten/paula.js ein
};
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const SET = ["film/raum", "film/figuren", "film/klipps"];
  const PROGRAMME = {
    kamera: [...SET, "film/kamera"],
    ton: ["film/klang", "film/klangdaten", "film/ton"],
    schnitt: [...SET, "film/klang", "film/schnitt"],
    presse: [...SET, "film/klang", "film/presse"],
    check: ["film/check"],
  };
  const geladen = {};
  const hole = f =>
    (geladen[f] =
      geladen[f] ||
      new Promise((ja, nein) => {
        const s = document.createElement("script");
        s.src = `js/${f}.js${VERSION}`;
        s.async = false; // der Reihe nach
        s.onload = ja;
        s.onerror = () => {
          delete geladen[f];
          nein(new Error(f));
        };
        document.head.append(s);
      }));
  FILMSTAND.hole = dateien => Promise.all(dateien.map(hole));
  FILMSTAND.lade = p => {
    if (!Object.hasOwn(PROGRAMME, p))
      return Promise.reject(new Error(`Das Programm „${p}“ gibt es im Filmstudio nicht.`));
    // Hat die Seite das KI-Labor schon geladen, kommen seine Dateien kein zweites Mal
    const rahmen = typeof KILABOR == "undefined" ? ["ki/kern", "ki/labor"] : [];
    return Promise.all([...rahmen, "film/studio", ...PROGRAMME[p]].map(hole));
  };

  if (typeof STUNDE != "undefined") {
    const bau = (el, s, ort, gut) =>
      FILMSTAND.lade(s.programm)
        .then(() => el.isConnected && KILABOR(el.querySelector(".ki"), s, { gut, ort, stand: FILMSTAND }))
        .catch(e => {
          const p = el.querySelector(".ki");
          p.innerHTML =
            '<p class="ki-warten">Das Filmstudio konnte nicht geladen werden. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>';
          p.querySelector("button").onclick = () => bau(el, s, ort, gut);
          console.error(e);
        });
    STUNDE.neu("dreh", {
      name: () => "Im Filmstudio",
      folie: "ki", // dieselbe Aufteilung wie im KI-Labor
      zeichen: "dreh",
      pruefbar: true,
      html: () => '<div class="ki film"><p class="ki-warten">Das Filmstudio wird geladen …</p></div>',
      tipps: s =>
        s.loesung
          ? [() => 'Soll ich es dir zeigen? <button type="button" data-dreh-loese>Lösung einbauen</button>']
          : [],
      aktiv(el, s, h, gut, ort) {
        if (FILMSTAND.sterne[ort]) setTimeout(gut);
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
      const k = e.target.closest?.("[data-dreh-loese]");
      if (k) k.closest(".folie")?.querySelector(".ki")?.loese?.();
    });
  }
}

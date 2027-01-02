/* Schritte vom Typ "dreh" in Modul 2.8.3: eine Aufgabe im Filmstudio.
   Diese kleine Datei kommt mit der Seite. Die Programme selbst werden erst geladen, wenn man eine Kachel öffnet.
   Den Rahmen mit Auftrag, Zielen und Tipps stellt das KI-Labor (js/ki/labor.js), deshalb gelten dieselben Angaben:

   { art: "dreh", titel, text, min, hilfe,
     programm: "kamera"    Kamerakran            kamera.js    Einstellungsgrößen, Perspektive, Bewegung, Handlungsachse
               "ton"       Tonstudio             ton.js       Pegel, Aufnahme, Schneiden, Filter, Mischen
               "schnitt"   Schneidetisch         schnitt.js   Klipps ordnen, kürzen, teilen, Übergänge, Text, Musik
               "presse"    Filmpresse            presse.js    Abtastung, Auflösung, Kompression, Dateigröße
               "check"     Film-Check            check.js     prüft eine Videodatei
               "klappe"    digitale Filmklappe   klappe.js    führt durch die Kommandos am Set und zählt die Takes
               "pannen"    Pannendreh            pannen.js    typische Fehler beim Filmen erkennen
               "richtung"  Mikrofone             richtung.js  Kugel, Niere und Keule: Stimme laut, Chips leise
     daten: { … }          Einstellungen für das Programm, stehen oben in der jeweiligen Datei
     ziele, loesung, ende  genauso wie im KI-Labor, siehe js/ki/aufgabe.js }

   Schritte vom Typ "filmmappe": ein Blatt der Filmmappe auf der ganzen Breite (mappe.js, blaetter.js)
   { art: "filmmappe", titel, min, hilfe, text: "<p>ein Satz dazu</p>", mappe: "board", daten: { bilder: 6 } } */
const FILMSTAND = {
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: schon gelöst
  arbeit: {}, // Zustand je Schritt, solange die Seite offen ist
  merken: () => {}, // setzt js/geschichten/paula.js ein
};
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const SET = ["film/raum", "film/figuren", "film/klipps"];
  const MAPPENTEILE = ["film/studio", "film/stift", "film/mappe", "film/ausdruck", "film/blaetter"];
  const PROGRAMME = {
    kamera: [...SET, "film/kamera"],
    ton: ["film/klang", "film/klangdaten", "film/ton"],
    schnitt: [...SET, "film/klang", "film/schnitt"],
    presse: [...SET, "film/klang", "film/presse"],
    check: [...SET, "film/klang", ...MAPPENTEILE, "film/check"],
    klappe: [...MAPPENTEILE, "film/klappe"],
    pannen: [...SET, "film/pannen"],
    richtung: ["film/klang", "film/richtung"],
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
  const grund = () => (typeof MAPPE == "undefined" ? ["projekt/mappe"] : []); // Bausteine aus der Projektmappe von Modul 2.8.5
  FILMSTAND.mappe = () => FILMSTAND.hole([...grund(), ...MAPPENTEILE]);
  FILMSTAND.lade = p => {
    if (!Object.hasOwn(PROGRAMME, p))
      return Promise.reject(new Error(`Das Programm „${p}“ gibt es im Filmstudio nicht.`));
    // Hat die Seite das KI-Labor schon geladen, kommen seine Dateien kein zweites Mal
    const rahmen = typeof KILABOR == "undefined" ? ["ki/kern", "ki/labor"] : [];
    return Promise.all([...rahmen, ...grund(), "film/studio", ...PROGRAMME[p]].map(hole));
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
    // Erst aufbauen, wenn die Seite dran ist
    const wennDran = (el, f) => {
      const folie = el.closest(".folie");
      let fertig = false;
      const los = () => {
        if (fertig || folie.hidden || !el.isConnected) return;
        fertig = true;
        removeEventListener("folie", los);
        f();
      };
      addEventListener("folie", los);
      setTimeout(los);
    };
    STUNDE.neu("dreh", {
      name: () => "Im Filmstudio",
      folie: "ki", // dieselbe Aufteilung wie im KI-Labor
      zeichen: "dreh",
      pruefbar: true,
      html: () => '<div class="ki filmstudio"><p class="ki-warten">Das Filmstudio wird geladen …</p></div>',
      tipps: s =>
        s.loesung
          ? [() => 'Soll ich es dir zeigen? <button type="button" data-dreh-loese>Lösung einbauen</button>']
          : [],
      aktiv(el, s, h, gut, ort) {
        if (FILMSTAND.sterne[ort]) setTimeout(gut);
        wennDran(el, () => bau(el, s, ort, gut));
      },
    });
    STUNDE.neu("filmmappe", {
      name: () => "Filmmappe",
      folie: "breit",
      zeichen: "filmmappe",
      pruefbar: true,
      html: s =>
        `${s.text ? `<div class="fb-text">${s.text}</div>` : ""}<div class="fb-platz"><p>Die Filmmappe wird geladen …</p></div>`,
      aktiv(el, s, h, gut) {
        const platz = el.querySelector(".fb-platz");
        const los = () =>
          FILMSTAND.mappe()
            .then(() => el.isConnected && FILMMAPPE.zeig(platz, s.mappe, { ...s.daten, gut }))
            .catch(e => {
              console.error(e);
              platz.innerHTML =
                '<p>Die Filmmappe konnte nicht geladen werden. <button type="button">Noch einmal versuchen</button></p>';
              platz.querySelector("button").onclick = los;
            });
        wennDran(el, los);
      },
    });
    document.addEventListener("click", e => {
      const k = e.target.closest?.("[data-dreh-loese]");
      if (k) k.closest(".folie")?.querySelector(".ki")?.loese?.();
    });
  }
}

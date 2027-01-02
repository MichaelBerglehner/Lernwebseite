/* Schritte vom Typ "trick" in Modul 2.8.2: eine Aufgabe im Trickstudio.
   Diese kleine Datei kommt mit der Seite. Die Programme selbst werden erst geladen, wenn man eine Kachel öffnet.
   Den Rahmen mit Auftrag, Zielen und Tipps stellt das KI-Labor (js/ki/labor.js), deshalb gelten dieselben Angaben:

   { art: "trick", titel, text, min, hilfe,
     programm: "stopmotion"   Stop-Motion-Studio   Fotos aufnehmen oder laden, schneiden, Ton, Export
               "daumenkino"   Daumenkino           Blatt für Blatt zeichnen, GIF, Druckbogen
               "keyframes"    Keyframe-Studio      Vektoranimation mit Schlüsselbildern
     daten: { … }             Einstellungen, stehen oben in studio.js und keyframes.js
     ziele, loesung, ende     genauso wie im KI-Labor, siehe js/ki/aufgabe.js }

   Schritte vom Typ "trickmappe": ein Blatt der Trickmappe auf der ganzen Breite (mappe.js)
   { art: "trickmappe", titel, min, hilfe, text: "<p>ein Satz dazu</p>", mappe: "board", daten: { … } }

   Die Bausteine FILM (js/film/studio.js) und TONWERK (js/film/klang.js) kommen aus dem Filmstudio von Modul 2.8.3. */
const TRICKSTAND = {
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: schon gelöst
  arbeit: {}, // Zustand je Schritt, solange die Seite offen ist
  filme: {}, // Name → Film (kern.js), über mehrere Stunden hinweg
  werke: {}, // Name → Vektoranimation (tween.js)
  merken: () => {}, // setzt js/geschichten/palast.js ein
};
{
  const ORT = "trickstudio-merken";
  TRICKSTAND.merkt = () => {
    try {
      return localStorage.getItem(ORT) == "ja";
    } catch (e) {
      return false;
    }
  };
  // Filme auf diesem Gerät merken? Gibt zurück, ob es geklappt hat
  TRICKSTAND.merkeFilme = ja => {
    try {
      if (ja) localStorage.setItem(ORT, "ja");
      else {
        localStorage.removeItem(ORT);
        if (typeof TRICK != "undefined") TRICK.geraet.vergiss();
        else if (typeof indexedDB != "undefined") indexedDB.deleteDatabase("trickstudio");
      }
      return ja && !!globalThis.indexedDB;
    } catch (e) {
      return false;
    }
  };

  const KERN = ["trick/tween", "trick/puppen", "trick/gif", "trick/zip", "trick/kern"];
  const STUDIOS = ["film/klang", ...KERN, "trick/studio", "trick/foto", "trick/zeichnen", "trick/ton", "trick/fertig", "trick/vorlagen"]; // prettier-ignore
  const PROGRAMME = {
    stopmotion: STUDIOS,
    daumenkino: STUDIOS,
    keyframes: ["film/klang", ...KERN, "trick/buchstaben", "trick/keyframes"],
  };
  const hole = D => FILMSTAND.hole(D); // jede Datei nur einmal, auch wenn das Filmstudio sie schon geladen hat
  TRICKSTAND.hole = hole;
  TRICKSTAND.kern = () => hole(KERN);
  const grund = () => (typeof MAPPE == "undefined" ? ["projekt/mappe"] : []);
  TRICKSTAND.mappe = () => hole([...grund(), "film/studio", "film/stift", ...KERN, "trick/mappe"]);
  TRICKSTAND.lade = p => {
    if (!Object.hasOwn(PROGRAMME, p))
      return Promise.reject(new Error(`Das Programm „${p}“ gibt es im Trickstudio nicht.`));
    const rahmen = typeof KILABOR == "undefined" ? ["ki/kern", "ki/labor"] : [];
    return hole([...rahmen, "film/studio", ...PROGRAMME[p]]);
  };

  if (typeof STUNDE != "undefined") {
    const bau = (el, s, ort, gut) =>
      TRICKSTAND.lade(s.programm)
        .then(() => el.isConnected && KILABOR(el.querySelector(".ki"), s, { gut, ort, stand: TRICKSTAND }))
        .catch(e => {
          const p = el.querySelector(".ki");
          p.innerHTML =
            '<p class="ki-warten">Das Trickstudio konnte nicht geladen werden. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>';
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
    STUNDE.neu("trick", {
      name: s => ({ keyframes: "Im Keyframe-Studio", daumenkino: "Daumenkino" })[s.programm] || "Im Stop-Motion-Studio", // prettier-ignore
      folie: "ki", // dieselbe Aufteilung wie im KI-Labor
      zeichen: "trick",
      pruefbar: true,
      html: () =>
        '<div class="ki filmstudio trickstudio"><p class="ki-warten">Das Trickstudio wird geladen …</p></div>',
      tipps: s =>
        s.loesung && !s.ohneLoesung
          ? [() => 'Soll ich es dir zeigen? <button type="button" data-trick-loese>Lösung einbauen</button>']
          : [],
      aktiv(el, s, h, gut, ort) {
        if (TRICKSTAND.sterne[ort]) setTimeout(gut);
        wennDran(el, () => bau(el, s, ort, gut));
      },
    });
    STUNDE.neu("trickmappe", {
      name: () => "Trickmappe",
      folie: "breit",
      zeichen: "filmmappe",
      pruefbar: true,
      html: s =>
        `${s.text ? `<div class="fb-text">${s.text}</div>` : ""}<div class="tm-platz"><p>Die Trickmappe wird geladen …</p></div>`,
      aktiv(el, s, h, gut) {
        const platz = el.querySelector(".tm-platz");
        const los = () =>
          TRICKSTAND.mappe()
            .then(() => el.isConnected && TRICKMAPPE.zeig(platz, s.mappe, { ...s.daten, gut }))
            .catch(e => {
              console.error(e);
              platz.innerHTML =
                '<p>Die Trickmappe konnte nicht geladen werden. <button type="button">Noch einmal versuchen</button></p>';
              platz.querySelector("button").onclick = los;
            });
        wennDran(el, los);
      },
    });
    document.addEventListener("click", e => {
      const k = e.target.closest?.("[data-trick-loese]");
      if (k) k.closest(".folie")?.querySelector(".ki")?.loese?.();
    });
  }
}

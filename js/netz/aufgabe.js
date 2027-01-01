/* Schritte vom Typ "netz" in Modul 2.5.1: eine Aufgabe im Netzlabor.
   Diese kleine Datei kommt mit der Seite. Das Programm selbst (labor.js und die Dateien daneben) wird erst geladen,
   wenn man eine Kachel öffnet.

   { art: "netz", titel, text, min, hilfe,
     netz: { g: […], k: […] }      Startaufbau, siehe kern.js. wer: "ada" setzt ein Gesicht auf den Bildschirm
     zonen: [["Büro", x, y, b, h, "#fff3c4"]]      farbige Flächen hinter den Geräten
     bau: ["kabel", "weg", "switch"]      womit man bauen darf: "kabel" (Kabel stecken), "glas" (auch Glasfaser), "weg" (entfernen),
                                          "tausch" (kaputtes Kabel ersetzen), "strom" (ein- und ausschalten) und alle Gerätearten
     hoechstens: { switch: 1 }     so viele neue Geräte dieser Art gibt es
     reiter: ["adresse", "befehle"]       was sich im Gerätefenster öffnen lässt: ping, adresse, anschluss, wlan, befehle, browser,
                                          mail, dienste, tabelle, mitschrift
     felder: ["ip", "maske"]       welche Felder es bei adresse gibt, dazu "gateway", "dns", "dhcp"
     dienste: ["web"]              welche Dienste man am Server sieht: dhcp, dns, web, mail
     ohneAdressen: true            keine IP-Adressen auf der Zeichenfläche
     schichten: true               Die Paketlupe zeigt die Namen der Schichten
     auswahl: "Ada", zeigt: "befehle"      dieses Gerätefenster ist am Anfang offen
     vorschlag: ["ping 192.168.1.11"]      Knöpfe unter der Befehlszeile
     lesezeichen: ["www.watt.riff"]          Knöpfe im Browser
     ziele: [{ t: "…", tipp: "…", kabel: … }]      siehe pruefen.js
     loesung: n => { … }           baut die Lösung ein. Die Tests rechnen damit jede Aufgabe nach, und der letzte Tipp benutzt sie
     ende: "…"                     Satz, wenn alles erledigt ist
     frei: true                    ohne Ziele, zum Ausprobieren
     pruefung: true }              für Leistungsnachweise: ohne „Von vorn“ und ohne Erklärungen hinter den Befehlen */
const NETZSTAND = {
  sterne: {}, // "Titel der Stunde" + Nummer des Schritts: schon gelöst
  netz: {}, // zuletzt gebautes Netz je Schritt, solange die Seite offen ist
  tempo: 1,
  merken: () => {}, // setzt js/geschichten/annette.js ein
  bild: null, // in einem Leistungsnachweis stecken die Gesichter in der Datei: Name => Adresse
};
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const DATEIEN = ["kern", "paket", "befehle", "pruefen", "bilder", "fenster", "labor"].map(
    n => "js/netz/" + n,
  );
  let geholt = false;
  NETZSTAND.hole = () => {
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
  NETZSTAND.lade = () =>
    (geladen =
      geladen ||
      (async () => {
        NETZSTAND.hole();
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
      NETZSTAND.lade()
        .then(() => NETZLABOR(el.querySelector(".nl"), s, { gut, ort, folie: el.closest(".folie") }))
        .catch(e => {
          const p = el.querySelector(".nl");
          p.innerHTML =
            '<p class="nl-warten">Das Netzlabor konnte nicht geladen werden. Prüfe die Internetverbindung. <button type="button">Noch einmal versuchen</button></p>';
          p.querySelector("button").onclick = () => bau(el, s, ort, gut);
          console.error(e);
        });
    STUNDE.neu("netz", {
      name: () => "Im Netzlabor",
      folie: "netz",
      pruefbar: true,
      html: () => '<div class="nl"><p class="nl-warten">Das Netzlabor wird geladen …</p></div>',
      tipps: s =>
        s.loesung
          ? [() => 'Soll ich es dir zeigen? <button type="button" data-nl-loese>Lösung einbauen</button>']
          : [],
      aktiv(el, s, h, gut, ort) {
        if (NETZSTAND.sterne[ort]) setTimeout(gut);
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
      const k = e.target.closest?.("[data-nl-loese]");
      if (k) k.closest(".folie")?.querySelector(".nl")?.loese?.();
    });
  }
}

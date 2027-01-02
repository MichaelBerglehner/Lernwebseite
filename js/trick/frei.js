/* Seite trickstudio.html: die drei Programme des Trickstudios ohne Aufgaben, mit Ideen zum Ausprobieren.

   trickstudio.html#stopmotion, #daumenkino, #keyframes öffnet gleich das richtige Programm
   STUDIOS   je Programm { was, name, kopf (Bild im Reiter), text, ideen, daten: Einstellungen, siehe studio.js und keyframes.js } */
{
  const STUDIOS = [
    {
      was: "stopmotion",
      name: "Stop Motion",
      kopf: "anne",
      text: "Foto machen, Figur ein kleines Stück bewegen, nächstes Foto. Du arbeitest dich von links nach rechts durch die vier Reiter.",
      ideen: [
        "Lass einen Stift allein über das Blatt laufen.",
        "Zeig, wie ein Apfel von Geisterhand verschwindet.",
        "Nimm zwölf Fotos für jede Sekunde Film.",
      ],
      daten: { projekt: "film", probe: true },
    },
    {
      was: "daumenkino",
      name: "Daumenkino",
      kopf: "flip",
      text: "Zeichne Blatt für Blatt. Das vorige Blatt scheint rot durch.",
      ideen: [
        "Ein Ball springt und wird beim Aufprall platt.",
        "Ein Strichmännchen winkt.",
        "Aus einem Ei schlüpft etwas, mit dem niemand rechnet.",
      ],
      daten: { projekt: "kino" },
    },
    {
      was: "keyframes",
      name: "Keyframes",
      kopf: "kay",
      text: "Stell unten die Zeit ein und zieh das Objekt an seinen Platz. Die Bilder dazwischen rechnet das Studio.",
      ideen: [
        "Lass deinen Namen Buchstabe für Buchstabe hereinfallen.",
        "Ein Kreis wird zum Stern und wieder zurück.",
        "Zieh ein Faultier an Händen und Füßen und lass es tanzen.",
      ],
      daten: { werk: "frei" },
    },
  ];
  const q = x => document.querySelector(x);
  const feld = q(".ki-seite");
  const leiste = q(".kilab-wahl");
  leiste.innerHTML = STUDIOS.map(
    p =>
      `<button type="button" data-was="${p.was}"><img src="bilder/palast/kopf-${p.kopf}.svg" alt=""><span>${p.name}</span></button>`,
  ).join("");

  async function zeige(was) {
    const P = STUDIOS.find(p => p.was == was) || STUDIOS[0];
    leiste.querySelectorAll("button").forEach(k => k.setAttribute("aria-pressed", k.dataset.was == P.was));
    document.title = `${P.name} – Trickstudio, Lernwebseite Herr Berglehner`;
    document.body.dataset.was = P.was;
    history.replaceState(null, "", "#" + P.was);
    const el = document.createElement("div");
    el.className = "ki filmstudio trickstudio";
    el.innerHTML = '<p class="ki-warten">Das Trickstudio wird geladen …</p>';
    feld.replaceChildren(el);
    try {
      await TRICKSTAND.lade(P.was);
    } catch (e) {
      console.error(e);
      el.innerHTML =
        '<p class="ki-warten">Das Programm konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu.</p>';
      return;
    }
    if (!el.isConnected) return; // schon weitergeklickt
    KILABOR(
      el,
      { programm: P.was, daten: P.daten, text: `<p>${P.text}</p>`, frei: true },
      {
        ort: "frei/" + P.was,
        neben: `<h3>Probier aus</h3><ul class="kilab-ideen">${P.ideen.map(t => `<li>${t}</li>`).join("")}</ul><p class="tr-weg"><button type="button" aria-pressed="false">Ideen ausblenden</button></p>`,
        stand: TRICKSTAND,
      },
    );
    el.querySelector(".tr-weg button").onclick = () => el.classList.add("ki-ohne");
    // Am Handy kommt man meist mit dem QR-Code hierher: gleich groß, sonst liegt die Kamera weit unten
    if (Math.min(innerWidth, innerHeight) < 600) {
      el.querySelector(".sm-voll").click();
      el.labor.melde("Das Studio füllt jetzt den ganzen Bildschirm. Der gelbe Knopf oben bringt dich zurück zur Seite.");
    }
  }
  leiste.onclick = e => {
    const k = e.target.closest("[data-was]");
    if (k) zeige(k.dataset.was);
  };
  const ausAdresse = () => zeige(location.hash.slice(1));
  addEventListener("hashchange", ausAdresse);
  ausAdresse();

  // Wer Fotos gemacht hat, soll sie nicht aus Versehen verlieren
  addEventListener("beforeunload", e => {
    const voll = Object.values(TRICKSTAND.filme).some(F => F.bilder.some(x => x.f));
    if (voll && !TRICKSTAND.merkt()) e.preventDefault();
  });
}

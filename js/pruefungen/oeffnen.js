/* Öffnet einen Leistungsnachweis auf dem Tablet (test.html). Auf einem Computer genügt ein Doppelklick auf die Datei. Das
   iPad zeigt eine HTML-Datei aber nur an, die Programme darin laufen nicht. Hier wählt man die Datei aus. Dann tritt sie an
   die Stelle dieser Seite und läuft ganz normal im Browser. Es wird nichts hochgeladen. */
(() => {
  const q = s => document.querySelector(s);
  const feld = q("input");
  const TEST = '<script type="application/json" id="pruefung">';

  // Hat jemand die Seite mitten im Test neu geladen? Der Tab merkt sich die Antworten, es fehlt nur die Datei
  try {
    if (Object.keys(sessionStorage).some(k => k.endsWith("pruefung")))
      q(".bp-gross").textContent =
        "Du hast schon angefangen. Wähle dieselbe Datei noch einmal aus, dann geht es weiter.";
  } catch (e) {}

  q("button").onclick = () => feld.click();
  feld.onchange = async () => {
    const datei = feld.files[0];
    if (!datei) return;
    const text = await datei.text();
    feld.value = "";
    if (!text.includes(TEST)) {
      q(".falsch").textContent = datei.name.startsWith("Abgabe")
        ? "Das ist eine gespeicherte Abgabe. Öffne zuerst den Test. Dort gibt es „Gespeicherte Datei öffnen“."
        : `„${datei.name}“ ist kein Test. Nimm die Datei, die mit „Leistungsnachweis“ beginnt.`;
      return;
    }
    document.open();
    document.write(text);
    document.close();
  };
})();

/* Große Lernbereiche holen ihre Dateien erst, wenn sie jemand öffnet. So bleibt mathe.html für alle anderen klein.
   Bis dahin, und falls das Laden nicht klappt, gilt der kurze Inhalt aus inhalte/mathe/klasse-….js.

   PAKETE sagt zu jedem Kürzel, welche Dateien dazugehören, in der richtigen Reihenfolge. Die letzte ist die Datei mit den
   Inhalten, sie setzt THEMEN[Kürzel].kapitel. lernen.js ruft THEMEN[Kürzel].laden(danach), bevor es den Lernbereich zeigt. */
{
  const GEO = [
    "css/mathe-geo.css",
    "js/mathe/geo.js",
    "js/mathe/brett.js", // Zeichenbrett zum Konstruieren
    "js/mathe/szene.js", // Zeichnungen zum Ziehen und Schieben
    "js/mathe/gitter.js", // Ecken auf Gitterpunkte setzen
    "js/mathe/werkbank.js", // Helfer für die Werkstätten
  ];
  const PAKETE = {
    dv8: [
      ...GEO,
      "css/mathe-buehne.css",
      "js/mathe/buehne.js",
      "js/mathe/uebungen-8-dreiecke.js",
      "js/mathe/entdecken-8-dreiecke.js",
      "js/mathe/uebungen-8-vierecke.js",
      "js/mathe/entdecken-8-vierecke.js",
      "inhalte/mathe/klasse-8-dreiecke-vierecke.js",
    ],
  };

  const VERSION = (document.currentScript.src.match(/\?.*$/) || [""])[0];
  const geholt = new Map(); // jede Datei nur einmal
  const hole = datei => {
    if (!geholt.has(datei))
      geholt.set(
        datei,
        new Promise((ja, nein) => {
          const css = datei.endsWith(".css");
          const e = document.createElement(css ? "link" : "script");
          if (css) e.rel = "stylesheet";
          else e.async = false; // der Reihe nach ausführen, auch wenn eine spätere Datei schneller da ist
          e[css ? "href" : "src"] = datei + VERSION;
          e.onload = ja;
          e.onerror = () => nein(new Error(datei));
          document.head.append(e);
        }),
      );
    return geholt.get(datei);
  };

  for (const [k, dateien] of Object.entries(PAKETE)) {
    let lauf = null;
    THEMEN[k].laden = danach => {
      const ort = document.querySelector("#inhalt");
      if (!ort.children.length) ort.innerHTML = '<p class="leer">Einen Moment, gleich geht es los …</p>';
      lauf =
        lauf ||
        Promise.all(dateien.map(hole))
          .catch(e => console.error("Nicht geladen:", e.message))
          .then(() => delete THEMEN[k].laden);
      lauf.then(danach);
    };
  }
}

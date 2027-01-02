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
  const PLAN = ["css/mathe-bauplan.css", "js/mathe/bauplan.js"]; // Übersicht als Bild aus Teilen
  const PAKETE = {
    dv8: [
      ...GEO,
      ...PLAN,
      "js/mathe/buehne.js",
      "js/mathe/uebungen-8-dreiecke.js",
      "js/mathe/entdecken-8-dreiecke.js",
      "js/mathe/uebungen-8-vierecke.js",
      "js/mathe/entdecken-8-vierecke.js",
      "inhalte/mathe/klasse-8-dreiecke-vierecke.js",
    ],
    ter8b: [
      "css/mathe-geo.css",
      "js/mathe/geo.js",
      "js/mathe/szene.js",
      "js/mathe/werkbank.js",
      ...PLAN,
      "js/mathe/pausenhof.js",
      "css/mathe-term.css",
      "js/mathe/term.js", // rechnet mit Termen
      "js/mathe/term-felder.js", // Terme eintippen
      "js/mathe/platten.js", // Terme als Platten zeichnen
      "js/mathe/wertetabelle.js", // Werte als Tabelle und als Pfeile
      "js/mathe/gleichung-felder.js", // Gleichungen Zeile für Zeile lösen, Extremwerte eintippen
      "js/mathe/uebungen-8-terme.js",
      "js/mathe/uebungen-8-extrem.js",
      "js/mathe/uebungen-8-gleichungen.js",
      "js/mathe/entdecken-8-terme.js",
      "js/mathe/entdecken-8-extrem.js",
      "js/mathe/entdecken-8-gleichungen.js",
      "inhalte/mathe/klasse-8-terme-gleichungen.js",
    ],
  };

  // Alte Adressen gelten weiter: [Anfang der alten, neuer Anfang]
  const UMZUG = [[/^#8-ii-ter8(?!b)/, "#8-ii-ter8b"]];
  const ziehUm = () => {
    for (const [alt, neu] of UMZUG)
      if (alt.test(location.hash)) history.replaceState(null, "", location.hash.replace(alt, neu));
  };
  ziehUm();
  addEventListener("hashchange", ziehUm); // vor lernen.js angemeldet, also vorher dran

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

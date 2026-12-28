/* Webwerkstatt (Modul 2.8.4 Webdesign): HTML und CSS schreiben und die Seite sofort sehen.

   Links stehen Dateien und Bausteine, in der Mitte der Code, rechts die Vorschau wie in einem Browser.
   Der Prüfer (webcode.js) erklärt Fehler auf Deutsch.
   Ein Projekt ist eine Liste von Dateien: {n: Name mit Ordner, t: Text} oder
   {n, b: Bild, Ton oder Video, u: Adresse für die Vorschau}.
   Die Vorschau führt keine Skripte aus und lädt nichts aus dem Internet.
   Gespeichert wird als ZIP-Datei auf dem eigenen Gerät.

   Angaben beim Schritt:
   start      Name einer Vorlage aus inhalte/informatik/vorlagen-2-8-4.js, damit geht es los
   ersatz     Vorlage für alle, die ihre Datei nicht dabeihaben
   stufe      Nummer des Kapitels: So viele Bausteine sind schon freigeschaltet
   auto       false: End-Tags nicht selbst ergänzen
   datei      Name des Projekts, das mehrere Schritte gemeinsam benutzen
   zeig       diese Datei zuerst öffnen

   Bedingungen für Aufträge (p):
   {el: Selektor}           Das Element gibt es. Dazu n: Mindestzahl, genau: Zahl, ist: genauer Text,
                            text: Mindestlänge oder Suchmuster, seite: Datei, alle: true (auf jeder Seite).
   {stil: Selektor}         So sieht es wirklich aus. Dazu eig: Eigenschaft, ist oder anders: Wert,
                            min oder max: Zahl in px, seite, breit: Fensterbreite.
   {regel: Selektor}        Diese Regel steht in der CSS-Datei. Dazu eig: Eigenschaft.
   {code: Suchmuster}       Das steht im Code. Dazu seite.
   {gibt: Datei}            Diese Datei gibt es, auch als Suchmuster. Dazu n.
   {link: Ziel}             Ein Link führt dorthin. Dazu seite.
   {verlinkt: true}         Alle Seiten sind über Links zu erreichen. Dazu n: so viele Seiten mindestens.
   {bild: true}             Es gibt Bilder mit gutem Alternativtext. Dazu n.
   {verschieden: Selektor}  Der Text ist auf jeder Seite anders.
   {label: Selektor}        Die Felder sind beschriftet. Dazu n.
   {passt: Breite}          Die Seite passt in diese Breite.
   {raster: true}           Es gibt ein Grid mit mindestens zwei Spalten und zwei Elementen.
   {test: Name}             Dieser Punkt im Seitentest ist erfüllt.
   {sauber: true}           Der Prüfer findet keinen Fehler mehr, bei {fertig: true} auch keinen Tipp.
   {tat: Aktion}            Das wurde gemacht, zum Beispiel gespeichert.
   {oder: [Bedingungen]}, {und: [Bedingungen]}
   Dazu immer möglich: m (Text bei „Was fehlt?“) und nicht: true (darf nicht erfüllt sein).

   Leistungsnachweis: Steckt in der geöffneten ZIP-Datei eine pruefung.json, zeigt die Webwerkstatt unten die
   Aufgaben und rechts das Zielbild. Bausteine, Spickzettel, Tipps und Seitentest sind dann ausgeblendet.
   pruefung.json: {titel, gruppe, zeit: Minuten, punkte, erlaubt: Text, ordner: Name in der Adresszeile,
   zielbild: Dateiname, aufgaben: [{titel, punkte, text}]}. Im Text gehen **fett** und `Code`.

   Probeprüfung: Mit uebung: true kommt der Knopf „Auswerten“ dazu. Dafür braucht jede Aufgabe p: Bedingungen
   wie oben, dazu w (Punkte) und m (Text), oder {selbst: true, w, m} zum selbst Abhaken, und kapitel (Nummer
   zum Üben). Dazu im Ganzen: datei (Anfang des Dateinamens beim Speichern), probe (HTML mit Elementen zum
   Messen, falls sie auf der Seite fehlen), thema (Adresse des Moduls, zum Beispiel "9-i-i284"), loesung (PDF
   im Ordner uebung). */
const WEB = (() => {
  const { mach, sauber, knopf, speichere, groesse, zip, entzippe } = WERKSTATT;
  const K = WEBCODE;
  const c = K.c;
  const n = 'fill="none"';
  const v = 'class="v"';

  Object.assign(WERKSTATT.SYM, {
    handy: `<rect x="9" y="2.500" width="14" height="27" rx="3"/><path d="M14 25.500h4" ${n}/>`,
    tablet: `<rect x="5" y="3" width="22" height="26" rx="3"/><path d="M14 25.500h4" ${n}/>`,
    monitor: `<path d="M2.500 5h27v18h-27z"/><path d="M16 23v5M10 28.500h12" ${n}/>`,
    lupe: `<circle cx="13" cy="13" r="9"/><path d="M20 20l9 9" ${n} stroke-width="3.500"/>`,
    ohr: `<path d="M3 12h6l8-7v22l-8-7H3z"/><path d="M21 11q4 5 0 10M25 7q7 9 0 18" ${n}/>`,
    gross: `<path d="M3 11V3h8M21 3h8v8M29 21v8h-8M11 29H3v-8" ${n}/>`,
    neuladen: `<path d="M26 12A11 11 0 1 0 27 18M27 5v8h-8" ${n}/>`,
    fhtml: `<path d="M6 2h14l7 7v21H6z"/><path d="M13 14l-4 4 4 4M19 14l4 4-4 4" ${n}/>`,
    fcss: `<path d="M6 2h14l7 7v21H6z"/><path d="M12 24q5 1 5-3.500 0-5-1-9" ${n}/><path ${v} d="M20 18l3 3-3 3-3-3z"/>`,
    fbild: `<path d="M3 5h26v22H3z"/><path ${v} d="M5 25l7-10 5 6 4-5 6 9z"/><circle ${v} cx="22" cy="10.500" r="2.500"/>`,
    fton: `<path d="M12 24V6l14-3v18" ${n}/><ellipse ${v} cx="8.500" cy="24.500" rx="4" ry="3.500"/><ellipse ${v} cx="22.500" cy="21.500" rx="4" ry="3.500"/>`,
    ffilm: `<path d="M3 6h26v20H3z"/><path ${v} d="M13 11l8 5-8 5z"/>`,
    mond: `<path d="M26 20A12 12 0 1 1 13 5a9.500 9.500 0 0 0 13 15z"/>`,
    mehr: `<circle ${v} cx="7" cy="16" r="1.800"/><circle ${v} cx="16" cy="16" r="1.800"/><circle ${v} cx="25" cy="16" r="1.800"/>`,
    ordner: `<path d="M3 7h9l3 3h14v16H3z"/>`,
  });

  const sym = WERKSTATT.sym;

  /* ---------- Bausteine: [Knopf, Name, Code ($ = Cursor), ab Kapitel, Erklärung] ---------- */
  const HTMLTEILE = [
    [
      "html",
      "Grundgerüst",
      '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>$</title>\n</head>\n<body>\n  <h1></h1>\n</body>\n</html>\n',
      3,
      "Damit beginnt jede Seite.",
    ],
    ["h1", "Hauptüberschrift", "<h1>$</h1>", 2, "Einmal auf jeder Seite."],
    ["h2", "Überschrift", "<h2>$</h2>", 2, "Für jeden Abschnitt."],
    ["p", "Absatz", "<p>$</p>", 2, "Für normalen Text."],
    ["!--", "Kommentar", "<!-- $ -->", 2, "Notiz im Code. Der Browser zeigt sie nicht an."],
    ["ul", "Liste mit Punkten", "<ul>\n  <li>$</li>\n  <li></li>\n</ul>", 3, "Die Reihenfolge ist egal."],
    ["ol", "Nummerierte Liste", "<ol>\n  <li>$</li>\n  <li></li>\n</ol>", 3, "Die Reihenfolge ist wichtig."],
    ["li", "Listenpunkt", "<li>$</li>", 3, "Steht in <ul> oder <ol>."],
    ["strong", "Wichtig (fett)", "<strong>$</strong>", 3, "Hebt etwas Wichtiges hervor."],
    ["em", "Betont (kursiv)", "<em>$</em>", 3, "Betont ein Wort."],
    ["br", "Neue Zeile", "<br>", 3, "Zeilenumbruch, zum Beispiel in einer Adresse."],
    ["header", "Kopfbereich", "<header>\n  $\n</header>", 3, "Titel oder Logo der Seite."],
    ["main", "Hauptinhalt", "<main>\n  $\n</main>", 3, "Einmal pro Seite."],
    [
      "section",
      "Abschnitt",
      "<section>\n  <h2>$</h2>\n  <p></p>\n</section>",
      3,
      "Ein Thema mit Überschrift.",
    ],
    ["footer", "Fußbereich", "<footer>\n  <p>$</p>\n</footer>", 3, "Impressum, Kontakt, Stand."],
    ["a", "Link", '<a href="$">Linktext</a>', 5, "Führt zu einer anderen Seite oder Stelle."],
    [
      "nav",
      "Navigation",
      '<nav>\n  <ul>\n    <li><a href="index.html">Start</a></li>\n    <li><a href="$">Linktext</a></li>\n  </ul>\n</nav>',
      5,
      "Das Menü der Webseite.",
    ],
    ["img", "Bild", '<img src="$" alt="">', 6, "Zeigt ein Bild aus deinem Projekt."],
    [
      "figure",
      "Bild mit Unterschrift",
      '<figure>\n  <img src="$" alt="">\n  <figcaption>Unterschrift</figcaption>\n</figure>',
      6,
      "Bild und Text gehören zusammen.",
    ],
    ["audio", "Ton", '<audio src="$" controls></audio>', 6, "Musik oder Sprache zum Abspielen."],
    ["video", "Video", '<video src="$" controls width="480"></video>', 6, "Ein Film zum Abspielen."],
    [
      "table",
      "Tabelle",
      "<table>\n  <tr>\n    <th>$</th>\n    <th></th>\n  </tr>\n  <tr>\n    <td></td>\n    <td></td>\n  </tr>\n</table>",
      7,
      "Daten in Zeilen und Spalten.",
    ],
    ["tr", "Tabellenzeile", "<tr>\n  <td>$</td>\n  <td></td>\n</tr>", 7, "Eine neue Zeile."],
    ["td", "Zelle", "<td>$</td>", 7, "Eine Zelle in einer Zeile."],
    ["caption", "Tabellentitel", "<caption>$</caption>", 7, "Steht direkt nach <table>."],
    [
      "form",
      "Formular",
      "<form>\n  $\n  <button>Absenden</button>\n</form>",
      8,
      "Umgibt alle Eingabefelder.",
    ],
    [
      "input",
      "Eingabefeld",
      '<label for="name">$</label>\n<input type="text" id="name" name="name">',
      8,
      "Mit Beschriftung. for und id müssen gleich sein.",
    ],
    [
      "select",
      "Auswahlliste",
      '<label for="auswahl">$</label>\n<select id="auswahl" name="auswahl">\n  <option>eins</option>\n  <option>zwei</option>\n</select>',
      8,
      "Eine Antwort aus mehreren.",
    ],
    [
      "textarea",
      "Großes Textfeld",
      '<label for="text">$</label>\n<textarea id="text" name="text" rows="4"></textarea>',
      8,
      "Für längere Antworten.",
    ],
    ["checkbox", "Kästchen", '<label><input type="checkbox" name="ja"> $</label>', 8, "Zum Ankreuzen."],
    ["button", "Knopf", "<button>$</button>", 8, "Schickt das Formular ab."],
    ["link", "Stilvorlage einbinden", '<link rel="stylesheet" href="style.css">', 9, "Gehört in <head>."],
    ["div", "Kasten", '<div class="$">\n  \n</div>', 10, "Fasst Teile zusammen, um sie zu gestalten."],
    ["class", "Klasse", 'class="$"', 10, "Gehört in ein Start-Tag."],
    [
      "meta",
      "Für Handys",
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      13,
      "Gehört in <head>. Die Seite passt sich der Breite an.",
    ],
  ];

  const CSSTEILE = [
    ["{ }", "Neue Regel", "$ {\n  \n}", 9, "Selektor, dann in den Klammern die Attribute."],
    ["color", "Schriftfarbe", "color: $;", 9],
    ["background-color", "Hintergrundfarbe", "background-color: $;", 9],
    ["font-family", "Schriftart", "font-family: $;", 9],
    ["font-size", "Schriftgröße", "font-size: $;", 9],
    ["text-align", "Ausrichtung", "text-align: $;", 9],
    ["line-height", "Zeilenabstand", "line-height: $;", 9],
    [".klasse", "Regel für eine Klasse", ".$ {\n  \n}", 10, "Der Punkt steht für class."],
    [
      ":hover",
      "Wenn die Maus darauf zeigt",
      "a:hover {\n  $\n}",
      10,
      "Gilt nur, solange die Maus auf dem Element ist.",
    ],
    ["font-weight", "Schriftstärke", "font-weight: $;", 10],
    ["text-decoration", "Unterstreichung", "text-decoration: $;", 10],
    ["padding", "Innenabstand", "padding: $;", 11],
    ["margin", "Außenabstand", "margin: $;", 11],
    ["border", "Rahmen", "border: $;", 11],
    ["border-radius", "Runde Ecken", "border-radius: $;", 11],
    ["max-width", "Größte Breite", "max-width: $;", 11],
    ["width", "Breite", "width: $;", 11],
    ["box-shadow", "Schatten", "box-shadow: $;", 11],
    ["display", "Anordnung", "display: $;", 12],
    ["gap", "Abstand der Teile", "gap: $;", 12],
    ["justify-content", "Verteilung waagrecht", "justify-content: $;", 12],
    ["align-items", "Ausrichtung senkrecht", "align-items: $;", 12],
    ["grid-template-columns", "Spalten", "grid-template-columns: $;", 12],
    [
      "@media",
      "Nur für schmale Bildschirme",
      "@media (max-width: 600px) {\n  $\n}",
      13,
      "Diese Regeln gelten nur bis 600 px Breite.",
    ],
  ];

  const ERKLAER = {
    head: "Kopf mit Angaben für den Browser",
    body: "Alles, was man sieht",
    title: "Titel im Browser-Tab",
    meta: "Angabe für den Browser",
    th: "Kopfzelle",
    label: "Beschriftung eines Felds",
    option: "Ein Eintrag der Auswahlliste",
    figcaption: "Bildunterschrift",
    h3: "Kleinere Überschrift",
    article: "Eigenständiger Beitrag",
    aside: "Zusatzinfo am Rand",
    span: "Stück Text zum Gestalten",
    details: "Zum Auf- und Zuklappen",
    summary: "Titel zum Aufklappen",
    blockquote: "Zitat",
    source: "Datei für Ton oder Video",
    thead: "Kopf der Tabelle",
    tbody: "Inhalt der Tabelle",
    hr: "Trennlinie",
    b: "Fett ohne besondere Bedeutung",
    i: "Kursiv ohne besondere Bedeutung",
    mark: "Markiert wie mit einem Textmarker",
    code: "Programmcode",
    ...Object.fromEntries(HTMLTEILE.map(t => [t[0], t[1]])),
  };

  const ATTINFO = {
    href: "Ziel des Links",
    src: "Datei",
    alt: "Alternativtext",
    class: "Klasse für CSS",
    id: "Name, den es nur einmal gibt",
    width: "Breite in Pixeln",
    height: "Höhe in Pixeln",
    controls: "Knöpfe zum Abspielen",
    poster: "Bild vor dem Start",
    lang: "Sprache",
    for: "gehört zu dieser id",
    name: "Name beim Absenden",
    type: "Art",
    required: "muss ausgefüllt werden",
    placeholder: "Beispiel im leeren Feld",
    min: "kleinster Wert",
    max: "größter Wert",
    value: "Wert",
    colspan: "über mehrere Spalten",
    rowspan: "über mehrere Zeilen",
    rel: "Art der Datei",
    title: "Text beim Zeigen mit der Maus",
    target: "wo der Link aufgeht",
    rows: "Zahl der Zeilen",
    loading: "wann das Bild geladen wird",
    loop: "spielt immer wieder",
    checked: "schon angekreuzt",
    start: "erste Nummer",
  };

  let W, F, P, D, p0;
  let STUFE = 99;
  let AUTO = true; // Rahmen, geöffnetes Projekt, seine Dateien, Datei im Editor, Schritt
  let ta, pre, rolle, schirm, A, B;
  let seite = "index.html";
  let fehler = [];
  let verlauf = [];
  let geraet = "";
  let lupe = false;
  let modus = "seite";
  let zielName = null;
  let zielP = null;
  let MD = {};
  let uhr = {};
  let farbe = null;
  let vor = null;
  let tabFrei = false;
  const istHtml = x => /\.html?$/i.test(x);
  const istCss = x => /\.css$/i.test(x);
  const istBild = x => /\.(jpe?g|png|gif|svg|webp|ico)$/i.test(x);
  const istTon = x => /\.(mp3|wav|ogg|m4a)$/i.test(x);
  const istFilm = x => /\.(mp4|webm|m4v|mov)$/i.test(x);
  const datei = (x, L = P) => L.find(d => d.n == x);
  const text = (x, t) => ({ n: x, t, v: [{ t, a: 0, e: 0 }], vn: 0 });
  const medium = (x, b) => ({ n: x, b, u: URL.createObjectURL(b) });

  const zeichen = x =>
    istHtml(x)
      ? "fhtml"
      : istCss(x)
        ? "fcss"
        : istBild(x)
          ? "fbild"
          : istTon(x)
            ? "fton"
            : istFilm(x)
              ? "ffilm"
              : "fhtml";

  const q = s => W.e.querySelector(s);

  /* ---------- Projekt laden und speichern ---------- */
  const geholt = new Map();

  const hole = async u => {
    if (!geholt.has(u)) {
      const r = await fetch(u);
      if (!r.ok) throw new Error(u);
      geholt.set(u, await r.blob());
    }
    return geholt.get(u);
  };

  // Vorlage aus vorlagen-2-8-4.js. Ein Wert, der mit @ beginnt, ist der Ort einer Bild-, Ton- oder
  // Videodatei.
  async function ausVorlage(x) {
    const L = [];
    for (const [n, t] of Object.entries(WEBVORLAGEN[x] || WEBVORLAGEN.leer)) {
      if (t[0] == "@") {
        try {
          L.push(medium(n, await hole(t.slice(1))));
        } catch (e) {
          console.warn("Datei fehlt: " + t);
        }
      } else {
        const d = text(n, t);
        if (/^beispiel/.test(x) && istHtml(n)) {
          d.t = K.einruecken(d);
          d.v[0].t = d.t;
        }
        L.push(d);
      }
    }
    return L;
  }

  const erste = L => (datei("index.html", L) || L.find(d => istHtml(d.n)) || L.find(d => d.t != null))?.n;

  // Dateinamen fürs Web: klein, ohne Leerzeichen und Umlaute
  const netzname = x =>
    x
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^[-.]+|-+(?=\.)|-+$/g, "") || "datei";

  const freiName = x => {
    const m = /^(.*?)(\.[^.\/]+)?$/.exec(x);
    let i = 2;
    let y = x;
    while (datei(y)) y = m[1] + "-" + i++ + (m[2] || "");
    return y;
  };

  async function alsZip() {
    const E = new TextEncoder();
    const L = [];
    const b8 = async b => new Uint8Array(await b.arrayBuffer());
    const x = p0.pruefung;
    for (const d of P) L.push([d.n, d.t != null ? E.encode(d.t) : await b8(d.b)]);
    if (x) {
      L.push(["pruefung.json", E.encode(JSON.stringify(x.uebung ? { ...x, sek: dauer() } : x, null, 1))]);
      if (p0.zielbild) L.push([x.zielbild, await b8(p0.zielbild)]);
    }
    return zip(L);
  }

  // Vorschlag für den Dateinamen: Beim eigenen Projekt steht die Nummer des Kapitels dahinter, so findet man
  // den neuesten Stand
  const vorschlagName = () =>
    p0.pruefung
      ? netzname(
          `${p0.pruefung.datei || "leistungsnachweis"}-${p0.pruefung.gruppe || ""}-${p0.pruefung.name || ""}`,
        ) +
        "-" +
        p0.pruefung.nr
      : (F.name || p0.dateiname || "meine-webseite") +
        (p0.datei && STUFE < 99 ? "-" + String(STUFE).padStart(2, "0") : "");

  async function speichern() {
    const x0 = p0.pruefung;
    const nr = x0?.nr || 0;
    if (x0) x0.nr = nr + 1;
    const b = await alsZip();
    const f = mach(
      `<label class="wzahl breit"><span>Name</span><input type="text" value="${sauber(vorschlagName())}" spellcheck="false"></label>`,
    );
    const i = f.querySelector("input");
    let weg = false;
    const los = () => {
      const x = netzname(i.value.replace(/\.zip$/i, ""));
      weg = true;
      if (!x0) F.name = x.replace(/-\d+$/, "");
      speichere(b, x + ".zip");
      WERKSTATT.gespeichert();
      gesichert = Date.now();
      WERKSTATT.tat("speichern");
      W.melde(`„${x}.zip“ liegt jetzt bei deinen Downloads.`, true);
    };
    const g = W.dialog({
      titel: x0 ? wort() + " speichern" : "Projekt speichern",
      inhalt: [
        f,
        x0
          ? `<p>Du kannst danach weiterarbeiten und noch einmal speichern. ${x0?.uebung ? "Im Leistungsnachweis gibst du am Ende die Datei mit der höchsten Nummer ab." : "Gib am Ende die Datei mit der höchsten Nummer ab."}</p>`
          : `<p>${P.length} ${P.length == 1 ? "Datei" : "Dateien"}, ${groesse(b.size)}. Alles steckt in einer ZIP-Datei. Hebe sie gut auf: Damit machst du in der nächsten Stunde weiter.</p>`,
      ],
      knoepfe: [["Speichern", los, true], ["Abbrechen"]],
    });
    if (x0) {
      g.addEventListener("close", () => {
        if (!weg) x0.nr = nr;
      });
    }
    i.onkeydown = e => {
      if (e.key == "Enter") {
        e.preventDefault();
        los();
        g.close();
      }
    };
    i.select();
  }

  const bilderAus = menge =>
    menge.filter(([n]) => !/(^|\/)(__MACOSX|\.DS_Store|Thumbs\.db|desktop\.ini)/.test(n) && !n.endsWith("/"));

  // Öffnet ein gespeichertes Projekt (ZIP) oder mehrere einzelne Dateien
  async function lade(L) {
    let E = [];
    try {
      for (const f of L) {
        if (/\.zip$/i.test(f.name) || /zip/.test(f.type)) {
          E.push(...bilderAus(Object.entries(await entzippe(f))));
        } else {
          E.push([f.webkitRelativePath?.split("/").slice(1).join("/") || f.name, f]);
        }
      }
    } catch (e) {
      return W.melde(
        "Diese ZIP-Datei lässt sich nicht öffnen. Wähle die Datei, die du in der Webwerkstatt gespeichert hast.",
        true,
      );
    }
    // Liegt alles in einem gemeinsamen Ordner, wird er weggelassen
    const o = E[0]?.[0].split("/")[0];
    if (E.length && E.every(([n]) => n.startsWith(o + "/"))) {
      E = E.map(([n, b]) => [n.slice(o.length + 1), b]);
    }
    if (!E.length) return W.melde("Diese ZIP-Datei ist leer.", true);
    if (E.some(([n]) => n == "pruefung.json")) return pruefungAuf(E);
    if (p0.pruefung) {
      return W.melde(
        `Während ${p0.pruefung.uebung ? "der Probeprüfung" : "des Leistungsnachweises"} kannst du nur eine Prüfungsdatei öffnen.`,
        true,
      );
    }
    const { N, weg } = await zuDateien(E);
    if (!N.some(d => istHtml(d.n))) {
      return W.melde("In dieser Datei steckt keine Webseite. Es fehlt eine HTML-Datei.", true);
    }
    if (L.length == 1 && /\.zip$/i.test(L[0].name)) {
      F.name = netzname(L[0].name.replace(/\.zip$/i, "").replace(/ ?\(\d+\)$/, "")).replace(/-\d+$/, "");
    }
    ersetze(N);
    WERKSTATT.tat("oeffnen");
    W.melde(
      `Geöffnet: ${N.length} ${N.length == 1 ? "Datei" : "Dateien"}.` +
        (weg ? ` ${weg} andere wurden weggelassen.` : ""),
    );
  }

  // Macht aus [[Name, Inhalt], ...] die Dateien eines Projekts
  async function zuDateien(E) {
    const N = [];
    let weg = 0;
    for (const [n, b] of E) {
      if (istHtml(n) || istCss(n)) {
        N.push(text(n, (await b.text()).replace(/^\ufeff/, "").replace(/\r\n?/g, "\n")));
      } else if (istBild(n) || istTon(n) || istFilm(n)) {
        N.push(medium(n, new Blob([b], { type: TYP(n) })));
      } else {
        weg++;
      }
    }
    N.sort((a, b) => rang(a.n) - rang(b.n) || a.n.localeCompare(b.n));
    return { N, weg };
  }

  const rang = x => (x == "index.html" ? 0 : istHtml(x) ? 1 : istCss(x) ? 2 : 3);

  const TYP = x =>
    ({
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      gif: "image/gif",
      svg: "image/svg+xml",
      webp: "image/webp",
      ico: "image/x-icon",
      mp3: "audio/mpeg",
      wav: "audio/wav",
      ogg: "audio/ogg",
      m4a: "audio/mp4",
      mp4: "video/mp4",
      m4v: "video/mp4",
      webm: "video/webm",
      mov: "video/quicktime",
    })[x.split(".").pop().toLowerCase()] || "";

  function ersetze(N) {
    P.length = 0;
    P.push(...N);
    seite = F.seite = erste(P);
    verlauf = [];
    oeffneDatei(erste(P));
    vorschau();
    pruefen();
  }

  const frage = (t, ja) =>
    WERKSTATT.dateien[p0.schluessel]?.neu
      ? W.dialog({
          titel: "Deine Änderungen gehen verloren",
          inhalt: `<p>${t} Speichere vorher, wenn du deine jetzige Arbeit behalten willst.</p>`,
          knoepfe: [
            [
              "Trotzdem weiter",
              () => {
                setTimeout(ja);
              },
              true,
            ],
            [
              "Erst speichern",
              () => {
                setTimeout(speichern);
              },
            ],
            ["Abbrechen"],
          ],
        })
      : ja();

  function waehle(typen, mehrere, tu) {
    const f = mach(`<input type="file" accept="${typen}"${mehrere ? " multiple" : ""} hidden>`);
    document.body.append(f);
    f.onchange = () => {
      if (f.files.length) tu([...f.files]);
      f.remove();
    };
    f.addEventListener("cancel", () => f.remove());
    f.click();
  }

  const oeffnen = () =>
    frage("Das neue Projekt ersetzt das alte.", () =>
      waehle(".zip,.html,.htm,.css,image/*,audio/*,video/*", true, lade),
    );

  // Bilder werden für das Web verkleinert. Dabei verschwinden auch der Aufnahmeort und andere versteckte
  // Angaben.
  async function medienDazu(L) {
    const neu = [];
    for (const f of L) {
      let b = f;
      let x = netzname(f.name);
      let t = "";
      if (!(istBild(x) || istTon(x) || istFilm(x))) {
        if (/^image\//.test(f.type)) {
          x += ".jpg";
        } else {
          W.melde(
            `„${f.name}“ kann ich nicht verwenden. Nimm ein Bild (JPG, PNG, SVG), Ton (MP3) oder Video (MP4).`,
            true,
          );
          continue;
        }
      }
      if (istBild(x) && !/\.(svg|gif|ico)$/.test(x)) {
        try {
          const i = await WERKSTATT.ladeBild(f);
          const m = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight));
          const jpg = !/\.(png|webp)$/.test(x);
          if (m < 1 || jpg) {
            const k = document.createElement("canvas");
            k.width = Math.round(i.naturalWidth * m);
            k.height = Math.round(i.naturalHeight * m);
            const g = k.getContext("2d");
            g.imageSmoothingQuality = "high";
            g.drawImage(i, 0, 0, k.width, k.height);
            const r = await new Promise(z => k.toBlob(z, jpg ? "image/jpeg" : "image/png", 0.86));
            if (r && (jpg || r.size < f.size)) b = r;
            if (m < 1) {
              t = ` Es wurde verkleinert: von ${groesse(f.size)} auf ${groesse(b.size)}. So lädt deine Seite schneller.`;
            }
          }
        } catch (e) {
          W.melde(`„${f.name}“ lässt sich nicht öffnen.`, true);
          continue;
        }
      }
      if (b.size > 3e7) {
        W.melde(`„${f.name}“ ist mit ${groesse(b.size)} zu groß für eine Webseite.`, true);
        continue;
      }
      const d = medium(
        freiName((istBild(x) ? "bilder/" : "medien/") + x),
        new Blob([b], { type: TYP(x) || b.type }),
      );
      P.push(d);
      neu.push([d, t]);
    }
    if (!neu.length) return;
    zeigDateien();
    WERKSTATT.geaendert();
    vorschau();
    pruefen();
    bewerte("medium");
    W.melde(
      neu.length == 1
        ? `${neu[0][0].n} ist jetzt in deinem Projekt.` + neu[0][1]
        : `${neu.length} Dateien sind jetzt in deinem Projekt.`,
      true,
    );
    return neu.map(x => x[0]);
  }

  const eigeneMedien = () => waehle("image/*,audio/*,video/mp4,video/webm", true, medienDazu);

  // Fenster mit der Bildersammlung aus vorlagen-2-8-4.js und dem Knopf für eigene Dateien
  function medienWahl() {
    const e = mach(
      `<div class="wb-sammlung" role="group" aria-label="Bildersammlung">${WEBSAMMLUNG.map(([n, d], i) => `<button type="button" data-i="${i}" aria-pressed="false"><img src="${d}" alt="" loading="lazy"><span>${n}</span></button>`).join("")}</div>`,
    );
    const k = mach(
      '<button type="button" class="wk mit wb-eigene"><span>Eigene Dateien wählen</span></button>',
    );
    e.onclick = x => {
      const b = x.target.closest("button");
      if (b) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") != "true");
    };
    const g = W.dialog({
      titel: "Bild, Ton oder Video hinzufügen",
      inhalt: [
        k,
        "<p>Oder nimm Bilder aus der Sammlung. Du darfst sie auf deiner Webseite verwenden, wenn du die Quelle nennst.</p>",
        e,
      ],
      knoepfe: [
        [
          "Hinzufügen",
          async () => {
            const L = [...e.querySelectorAll("[aria-pressed=true]")].map(b => WEBSAMMLUNG[b.dataset.i]);
            if (!L.length) return;
            let n = 0;
            for (const [, u, quelle] of L) {
              const x = "bilder/" + u.split("/").pop();
              if (datei(x)) continue;
              try {
                const d = medium(x, await hole(u));
                d.quelle = quelle;
                P.push(d);
                n++;
              } catch (f) {
                W.melde("Das Bild konnte nicht geladen werden. Prüfe die Internetverbindung.", true);
              }
            }
            zeigDateien();
            if (n) {
              WERKSTATT.geaendert();
              vorschau();
              pruefen();
              bewerte("medium");
              W.melde(
                n == 1
                  ? "Das Bild liegt jetzt im Ordner bilder."
                  : `${n} Bilder liegen jetzt im Ordner bilder.`,
              );
            }
          },
          true,
        ],
        ["Abbrechen"],
      ],
    });
    g.classList.add("breit");
    k.onclick = () => {
      g.close();
      eigeneMedien();
    };
  }

  /* ---------- Leistungsnachweis: Aufgaben und Zielbild kommen aus der geöffneten ZIP-Datei ---------- */
  let gesichert = 0;
  let erinnert = 0;
  let ab = 0;
  const wort = () => (p0.pruefung.uebung ? "Probeprüfung" : "Leistungsnachweis");
  const dauer = () => (p0.pruefung.sek || 0) + Math.round((Date.now() - ab) / 1000); // Sekunden

  const satzbau = t =>
    sauber(t)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/`(.+?)`/g, "<code>$1</code>");

  const punkte = n => `${String(n).replace(".", ",")} ${n == 1 ? "Punkt" : "Punkte"}`;

  async function pruefungAuf(E) {
    let x;
    try {
      x = JSON.parse(await E.find(([n]) => n == "pruefung.json")[1].text());
      if (!x.aufgaben?.length) throw 0;
    } catch (e) {
      return W.melde("Diese Prüfungsdatei ist beschädigt. Lade sie noch einmal herunter.", true);
    }
    const rest = E.filter(([n]) => n != "pruefung.json" && n != x.zielbild);
    const bild = E.find(([n]) => n == x.zielbild)?.[1];
    if (!rest.some(([n]) => istHtml(n))) {
      return W.melde("In dieser Prüfungsdatei fehlt die Webseite. Lade sie noch einmal herunter.", true);
    }
    const id = "pruefung-" + netzname(x.titel + "-" + (x.gruppe || ""));
    delete WERKSTATT.dateien[id];
    await WERKSTATT.oeffne({
      art: "web",
      schluessel: id,
      pruefung: x,
      projekt: async () => (await zuDateien(rest)).N,
      zielbild: bild && new Blob([bild], { type: TYP(x.zielbild) }),
      dateiname: x.ordner,
      geraet: x.geraet || "",
      weg: "Beenden",
      ziel: bild ? "pruefung" : undefined,
      auftraege: x.aufgaben.map(a => ({
        t: `<b>${sauber(a.titel)}</b> (${punkte(a.punkte)})<br>${satzbau(a.text)}`,
      })),
    });
    gesichert = erinnert = ab = Date.now();
    if (x.name) {
      W.melde(`Weiter geht’s, ${x.name}.`);
    } else {
      pruefungStart(x);
    }
  }

  function pruefungStart(x) {
    const f = mach(
      `<label class="wzahl breit"><span>Vor- und Nachname</span><input type="text" autocomplete="off" spellcheck="false" maxlength="60"></label>`,
    );
    const i = f.querySelector("input");
    const fehlt = mach(`<p class="klein" role="alert"></p>`);
    const los = () => {
      const n = i.value.replace(/\s+/g, " ").trim();
      if (n.length < 3) {
        fehlt.textContent = "Schreibe zuerst deinen Vor- und Nachnamen in das Feld.";
        i.focus();
        return false;
      }
      x.name = n;
      ab = Date.now();
      titel();
      setTimeout(() => ta.focus({ preventScroll: true }));
    };
    const d = W.dialog({
      titel: x.titel + (x.gruppe ? `, Gruppe ${sauber(x.gruppe)}` : ""),
      inhalt: [
        `<p><b>${[x.zeit ? x.zeit + " Minuten" : "", x.punkte ? punkte(x.punkte) : ""].filter(Boolean).join(", ")}</b></p>`,
        f,
        fehlt,
        `<ul class="wb-regeln"><li>Unten stehen die Aufgaben. Die Reihenfolge ist dir überlassen.</li>${p0.zielbild ? "<li>Rechts bei „So soll es aussehen“ siehst du das Ziel.</li>" : ""}<li>Speichere alle 10 Minuten mit Strg + S.</li>${x.erlaubt ? `<li>${satzbau(x.erlaubt)}</li>` : ""}</ul>`,
      ],
      knoepfe: [["Los geht’s", los, true]],
    });
    d.addEventListener("cancel", e => e.preventDefault());
    d.addEventListener("close", () => {
      if (!x.name && p0?.pruefung == x) pruefungStart(x);
    });
    i.onkeydown = e => {
      if (e.key == "Enter") {
        e.preventDefault();
        if (los() !== false) d.close();
      }
    };
    i.focus();
  }

  const titel = () => {
    const x = p0.pruefung;
    W.e.querySelector(".ws-titel").textContent = x
      ? [x.gruppe ? "Gruppe " + x.gruppe : x.titel, x.name].filter(Boolean).join(": ")
      : "Webwerkstatt";
  };

  function alleAufgaben() {
    const x = p0.pruefung;
    const s = p0.stand;
    const e = mach(
      `<ol class="wb-aufgaben">${x.aufgaben.map((a, i) => `<li${i == s.n ? ' class="da"' : ""}><button type="button" data-i="${i}"><b>${i + 1}. ${sauber(a.titel)}</b><i>${punkte(a.punkte)}</i><span>${satzbau(a.text)}</span></button></li>`).join("")}</ol>`,
    );
    const d = W.dialog({
      titel: "Alle Aufgaben",
      inhalt: [e],
      knoepfe: [
        ...(x.uebung
          ? [
              [
                "Auswerten",
                () => {
                  setTimeout(auswerten);
                },
              ],
            ]
          : []),
        ["Schließen", null, true],
      ],
    });
    d.classList.add("breit");
    e.querySelectorAll("[data-i]").forEach(
      b =>
        (b.onclick = () => {
          s.n = +b.dataset.i;
          d.close();
          WERKSTATT.leiste();
        }),
    );
    e.querySelector(".da")?.scrollIntoView({ block: "nearest" });
  }

  // Wer beenden will oder im Browser auf Zurück geht, wird vorher gefragt
  function fragZu() {
    if (!p0?.pruefung || !W.e.isConnected) return false;
    if (W.e.querySelector("dialog[open]")) return true;
    const neu = WERKSTATT.dateien[p0.schluessel]?.neu;
    W.dialog({
      titel: wort() + " beenden?",
      inhalt: neu
        ? "<p>Du hast seit dem letzten Speichern etwas geändert. Ohne ZIP-Datei ist deine Arbeit weg.</p>"
        : p0.pruefung.uebung
          ? "<p>Deine Arbeit ist gespeichert.</p>"
          : "<p>Deine Arbeit ist gespeichert. Gib die ZIP-Datei mit der höchsten Nummer ab.</p>",
      knoepfe: [
        ...(neu
          ? [
              [
                "Speichern",
                () => {
                  setTimeout(speichern);
                },
                true,
              ],
            ]
          : []),
        ["Weiterarbeiten", null, !neu],
        [
          "Beenden",
          () => {
            setTimeout(() => WERKSTATT.schliesse());
          },
        ],
      ],
    });
    return true;
  }

  function erinnern() {
    const x = p0?.pruefung;
    if (!x || !W.e.isConnected) return;
    if (x.uebung && x.zeit && x.name && !x.um && dauer() >= x.zeit * 60) {
      x.um = true;
      WERKSTATT.leiste();
      return W.melde(
        `Die ${x.zeit} Minuten sind um. Speichere mit Strg + S und klicke dann unten auf „Auswerten“.`,
        2e4,
      );
    }
    if (!WERKSTATT.dateien[p0.schluessel]?.neu || Date.now() - Math.max(gesichert, erinnert) < 6e5) return;
    erinnert = Date.now();
    W.melde("Du hast seit 10 Minuten nicht gespeichert. Drücke Strg + S.", 15e3);
  }

  // Auswertung der Probeprüfung: Punkte je Aufgabe, was fehlt und welches Kapitel dazu passt
  async function auswerten() {
    const x = p0.pruefung;
    const I = datei("index.html") || P.find(d => istHtml(d.n));
    const css = P.find(d => istCss(d.n));
    const neu = () => WERKSTATT.dateien[p0.schluessel]?.neu;
    // Folgefehler zählen nicht doppelt: Fehlt die Verbindung zur Stilvorlage oder ein Element, werden die
    // Regeln trotzdem gemessen (probe: Elemente zum Messen)
    const lose =
      css &&
      ![...K.dok(I).querySelectorAll('link[rel~="stylesheet"][href]')].some(e =>
        istCss(datei(K.pfad(I.n, e.getAttribute("href")) || "")?.n || ""),
      );
    const ersatz = {
      [I.n]: {
        n: I.n,
        t:
          (lose ? I.t.replace(/<\/head>|$/i, m => `<link rel="stylesheet" href="${css.n}">` + m) : I.t) +
          (x.probe || ""),
      },
    };
    await vorbereiten(
      x.aufgaben.flatMap(a => a.p || []),
      ersatz,
    );
    const gut = b => {
      try {
        return pruefe(b, { taten: [] });
      } catch (e) {
        return false;
      }
    };
    const R = x.aufgaben.map(a =>
      (a.p || []).map(b => ({ b, ok: b.selbst ? !!x.selbst?.includes(b.m) : gut(b) })),
    );
    const summe = L => L.reduce((n, r) => n + (r.ok ? r.b.w || 1 : 0), 0);
    const e = mach(
      `<div class="wb-wertung"><p class="wert"><b></b> von ${punkte(x.punkte)}<i><u></u></i></p><p class="rat"></p><ol></ol></div>`,
    );
    const ol = e.querySelector("ol");
    const min = Math.max(1, Math.round(dauer() / 60));
    const code =
      fehler.some(f => f.l == "fehler") ||
      P.some(d => d.t != null && K.pruefe(d, P).some(f => f.l == "fehler"));
    const kap = a =>
      []
        .concat(a.kapitel || [])
        .filter(Number.isInteger)
        .map(n =>
          /^[\w-]+$/.test(x.thema || "")
            ? `<a href="informatik.html#${x.thema}-${n}" target="_blank" rel="noopener">Kapitel ${n}</a>`
            : `Kapitel ${n}`,
        )
        .join(" und ");
    const zeig = () => {
      const n = R.reduce((s, L) => s + summe(L), 0);
      const q = n / x.punkte;
      e.querySelector(".wert b").textContent = String(n).replace(".", ",");
      e.querySelector(".wert u").style.width = q * 100 + "%";
      e.querySelector(".rat").textContent =
        (q >= 0.85
          ? "Stark! Du bist gut vorbereitet."
          : q >= 0.55
            ? "Das meiste sitzt schon. Übe die Stellen mit ✗ und versuche es in ein paar Tagen noch einmal."
            : "Das wird schon. Fang mit den ersten Aufgaben an, die Kapitel dazu stehen darunter. Frag nach, wenn du etwas nicht verstehst.") +
        (min <= x.zeit * 3
          ? ` Bis hierher hast du etwa ${min} ${min == 1 ? "Minute" : "Minuten"} gebraucht.`
          : "") +
        (code ? " Im Code steckt noch ein Fehler. Verbessere ihn und werte dann noch einmal aus." : "");
      ol.replaceChildren(
        ...x.aufgaben.map((a, i) => {
          const L = R[i];
          const p = summe(L);
          const offen = L.filter(r => !r.ok || r.b.selbst);
          const l = mach(
            `<li class="${p == a.punkte ? "ja" : p ? "teil" : "nein"}"><p><b>${i + 1}. ${sauber(a.titel)}</b><span>${String(p).replace(".", ",")} von ${a.punkte}</span></p>${offen.length ? `<ul>${offen.map(r => `<li${r.b.selbst ? "" : ' class="fehlt"'}>${r.b.selbst ? `<label><input type="checkbox"${r.ok ? " checked" : ""}><span>${satzbau(r.b.m)}</span></label>` : satzbau(r.b.m || "")}</li>`).join("")}</ul>` : ""}${p < a.punkte && a.kapitel ? `<p class="ueb">Zum Üben: ${kap(a)}</p>` : ""}</li>`,
          );
          l.querySelectorAll("input").forEach(
            (c, j) =>
              (c.onchange = () => {
                const r = offen.filter(r => r.b.selbst)[j];
                r.ok = c.checked;
                x.selbst = R.flat()
                  .filter(r => r.b.selbst && r.ok)
                  .map(r => r.b.m);
                const y = ol.scrollTop;
                zeig();
                ol.scrollTop = y;
                ol.querySelectorAll("input")[0]?.focus({ preventScroll: true });
              }),
          );
          return l;
        }),
      );
    };
    zeig();
    const loes = /^uebung\/[\w.-]+\.pdf$/.test(x.loesung || "")
      ? mach(`<p><a href="${x.loesung}" target="_blank" rel="noopener">Musterlösung ansehen (PDF)</a></p>`)
      : null;
    const d = W.dialog({
      titel: "Deine Auswertung",
      inhalt: [
        ...(neu()
          ? [
              '<p class="warn">Du hast noch nicht gespeichert. Im Leistungsnachweis zählt nur, was in der ZIP-Datei steckt.</p>',
            ]
          : []),
        e,
        ...(loes ? [loes] : []),
      ],
      knoepfe: [
        ...(neu()
          ? [
              [
                "Speichern",
                () => {
                  setTimeout(speichern);
                },
              ],
            ]
          : []),
        ["Weiterarbeiten", null, true],
      ],
    });
    d.classList.add("breit");
    d.addEventListener("close", () => {
      if (!W.e.querySelector("dialog[open]")) ta.focus({ preventScroll: true });
    });
    WERKSTATT.tat("auswerten");
  }

  /* ---------- Dateiliste und Bausteine ---------- */
  function zeigDateien() {
    const u = q(".wb-dateien ul");
    let ordner = "";
    u.replaceChildren();
    for (const d of [...P].sort(
      (a, b) => a.n.includes("/") - b.n.includes("/") || rang(a.n) - rang(b.n) || a.n.localeCompare(b.n),
    )) {
      const T = d.n.split("/");
      const o = T.slice(0, -1).join("/");
      if (o != ordner) {
        ordner = o;
        u.append(mach(`<li class="ordner">${sym("ordner")}<span>${sauber(o)}</span></li>`));
      }
      const l = mach(
        `<li class="${o ? "tief" : ""}${d == D ? " da" : ""}"><button type="button" class="dn" data-k="f-${sauber(d.n)}" title="${sauber(d.n)}">${sym(zeichen(d.n))}<span>${sauber(T.at(-1))}</span></button><button type="button" class="dm" aria-label="${sauber(d.n)} umbenennen oder löschen">${sym("mehr")}</button></li>`,
      );
      l.firstElementChild.onclick = () => {
        if (d.t != null) {
          oeffneDatei(d.n);
          ta.focus();
        } else {
          dateiInfo(d);
        }
        W.e.classList.remove("links-auf");
      };
      if (d == D) l.firstElementChild.setAttribute("aria-current", "true");
      l.lastElementChild.onclick = () => dateiInfo(d);
      u.append(l);
    }
  }

  const neuerName = (x, endung) => {
    let y = x.trim().split("/").map(netzname).join("/");
    if (endung && !y.toLowerCase().endsWith(endung)) y = y.replace(/\.[a-z]*$/, "") + endung;
    return y;
  };

  function neueDatei(art) {
    const css = art == "css";
    const f = mach(
      `<label class="wzahl breit"><span>Dateiname</span><input type="text" value="${css ? "style.css" : ""}" placeholder="${css ? "style.css" : "kontakt.html"}" spellcheck="false" autocapitalize="off" autocomplete="off"></label>`,
    );
    const i = f.querySelector("input");
    const w = css
      ? null
      : mach(
          `<div class="wb-wahl"><label><input type="radio" name="wbneu" value="gleich" checked> Kopie von <code>${sauber(D && istHtml(D.n) ? D.n : erste(P) || "index.html")}</code></label><label><input type="radio" name="wbneu" value="geruest"> Nur das Grundgerüst</label><label><input type="radio" name="wbneu" value="leer"> Ganz leer</label></div>`,
        );
    if (w && STUFE < 5) w.querySelector("[value=geruest]").checked = true;
    const los = () => {
      if (!i.value.trim()) {
        W.melde("Gib der Datei zuerst einen Namen.");
        return false;
      }
      const x = neuerName(i.value, css ? ".css" : ".html");
      if (datei(x)) {
        W.melde(`„${x}“ gibt es schon.`);
        return false;
      }
      const m = w?.querySelector(":checked").value;
      const q0 = datei(D && istHtml(D.n) ? D.n : erste(P));
      P.push(
        text(x, css || m == "leer" ? "" : m == "gleich" && q0 ? q0.t : HTMLTEILE[0][2].replace("$", "")),
      );
      WERKSTATT.geaendert();
      oeffneDatei(x);
      if (!css) {
        seite = F.seite = x;
        verlauf = [];
      }
      vorschau();
      pruefen();
      bewerte("neu:" + x);
    };
    const g = W.dialog({
      titel: css ? "Neue Stilvorlage" : "Neue Seite",
      inhalt: [f, ...(w ? [w] : []), `<p class="klein">Klein geschrieben, ohne Leerzeichen und Umlaute.</p>`],
      knoepfe: [["Anlegen", los, true], ["Abbrechen"]],
    });
    i.onkeydown = e => {
      if (e.key == "Enter") {
        e.preventDefault();
        if (los() !== false) g.close();
      }
    };
    i.focus();
  }

  function dateiInfo(d) {
    const o = d.n.includes("/") ? d.n.slice(0, d.n.lastIndexOf("/") + 1) : "";
    const f = mach(
      `<label class="wzahl breit"><span>Name</span><input type="text" value="${sauber(d.n.slice(o.length))}" spellcheck="false" autocapitalize="off"></label>`,
    );
    const i = f.querySelector("input");
    const end = d.n.slice(d.n.lastIndexOf("."));
    const bild = d.b
      ? mach(
          istBild(d.n)
            ? `<img class="vorschau wb-bild" src="${d.u}" alt="">`
            : istTon(d.n)
              ? `<audio controls src="${d.u}"></audio>`
              : `<video class="wb-bild" controls src="${d.u}"></video>`,
        )
      : null;
    const info = mach(`<p>${d.b ? groesse(d.b.size) : groesse(new Blob([d.t]).size)}</p>`);
    if (bild?.tagName == "IMG") {
      bild.onload = () => {
        info.textContent = `${bild.naturalWidth} × ${bild.naturalHeight} Pixel, ${groesse(d.b.size)}`;
      };
    }
    const um = () => {
      const x = o + neuerName(i.value || d.n, end);
      if (x == d.n) return;
      if (datei(x)) {
        W.melde(`„${x}“ gibt es schon.`);
        return false;
      }
      const alt = d.n;
      d.n = x;
      if (seite == alt) seite = F.seite = x;
      verlauf = [];
      // Verweise in allen Dateien mit ändern
      let z = 0;
      for (const y of P) {
        if (y.t != null) {
          const von = K.weg(y.n, alt);
          const zu = K.weg(y.n, x);
          const t = y.t.replace(
            new RegExp(
              `((?:href|src|poster)\\s*=\\s*["']|url\\(["']?)${von.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=["'#?)])`,
              "g",
            ),
            (m, a) => {
              z++;
              return a + zu;
            },
          );
          if (t != y.t) {
            y.t = t;
            y.v.push({ t, a: 0, e: 0 });
            y.vn = y.v.length - 1;
          }
        }
      }
      WERKSTATT.geaendert();
      oeffneDatei(D.n, -1);
      vorschau();
      pruefen();
      bewerte("umbenennen");
      W.melde(`Umbenannt.` + (z ? ` ${z} ${z == 1 ? "Verweis wurde" : "Verweise wurden"} angepasst.` : ""));
    };
    const loesch = () => {
      if (P.filter(y => istHtml(y.n)).length == 1 && istHtml(d.n)) {
        W.melde("Eine Seite muss bleiben.");
        return false;
      }
      P.splice(P.indexOf(d), 1);
      if (seite == d.n) {
        seite = F.seite = erste(P);
        verlauf = [];
      }
      WERKSTATT.geaendert();
      oeffneDatei(D == d ? erste(P) : D.n, -1);
      vorschau();
      pruefen();
      bewerte("loeschen");
      W.melde(`„${d.n}“ ist gelöscht.`);
    };
    const ein = d.b
      ? [
          [
            "In den Code einfügen",
            () => {
              setTimeout(() => mediumEinfuegen(d));
            },
            true,
          ],
        ]
      : [];
    W.dialog({
      titel: d.n.split("/").pop(),
      inhalt: [
        ...(bild ? [bild] : []),
        info,
        f,
        `<p class="klein">Pfad: ${c(d.n)}${d.quelle ? `<br>Quelle für die Bildunterschrift: ${d.quelle}` : ""}</p>`,
      ],
      knoepfe: [...ein, ["Umbenennen", um, !d.b], ["Löschen", loesch], ["Schließen"]],
    });
  }

  function mediumEinfuegen(d) {
    if (!istHtml(D.n)) oeffneDatei(seite);
    const w = K.weg(D.n, d.n);
    bausteinRein(
      istBild(d.n)
        ? `<img src="${w}" alt="$">`
        : istTon(d.n)
          ? `<audio src="${w}" controls></audio>$`
          : `<video src="${w}" controls width="480"></video>$`,
      false,
    );
    if (istBild(d.n)) W.melde("Schreibe in alt, was auf dem Bild zu sehen ist.");
  }

  let teilArt = "";

  function zeigBausteine() {
    const css = istCss(D.n);
    const leer = !css && !D.t.trim();
    const art = (css ? "css" : "html") + STUFE + leer + !!p0.pruefung;
    if (art == teilArt) return;
    teilArt = art;
    const l = q(".wb-liste");
    l.replaceChildren();
    for (const [t, name, code, ab, info] of css ? CSSTEILE : HTMLTEILE) {
      if (ab > STUFE || (t == "html" && !leer)) continue;
      const b = mach(
        `<button type="button" data-k="b-${sauber(t)}"><code>${sauber(css || t == "class" ? t : t == "!--" ? "<!-- -->" : `<${t}>`)}</code><span>${name}</span></button>`,
      );
      b.title = (info ? info.replace(/[<>]/g, z => z) + "\n\n" : "") + code.replace("$", "…");
      b.onclick = () => {
        bausteinRein(code, css && /;$/.test(code));
        W.e.classList.remove("links-auf");
        WERKSTATT.tat("baustein:" + t);
      };
      l.append(b);
    }
    q(".wb-bausteine").hidden = !l.children.length || !!p0.pruefung;
  }

  // Fügt einen Baustein ein. dekl: Attribut für eine CSS-Regel
  function bausteinRein(code, dekl) {
    const s = ta.value;
    let a = ta.selectionStart;
    let e = ta.selectionEnd;
    const wahl = s.slice(a, e);
    const block =
      /\n/.test(code) ||
      /^<(h\d|p|li|section|header|main|footer|table|tr|td|caption|form|label|audio|video|meta|link|!--)/.test(code) ||
      dekl ||
      /\{/.test(code);
    if (dekl) {
      const r = K.lexCss(s).R.find(r => r.auf < a && a < r.zu) || null;
      if (!r) return W.melde("Klicke zuerst zwischen die geschweiften Klammern einer Regel.", true);
    } else if (!istCss(D.n)) {
      const t = K.lexHtml(s).find(t => t.a == "tag" && t.i < a && a < t.e);
      if (t && !/^class/.test(code)) {
        a = e = t.e;
      } else if (!t && /^class/.test(code)) {
        return W.melde("Klicke zuerst in ein Start-Tag, zum Beispiel hinter <p.", true);
      } else if (t) {
        const v = /\s/.test(s[a - 1]) ? "" : " ";
        const h = /[\s>]/.test(s[a]) ? "" : " ";
        return einf(v + code.replace("$", wahl) + h, a, e, a + v.length + code.indexOf("$"));
      }
    }
    const z0 = s.lastIndexOf("\n", a - 1) + 1;
    const zE = (s.indexOf("\n", e) + 1 || s.length + 1) - 1;
    const zl = s.slice(z0, zE);
    let ein = /^\s*/.exec(zl)[0];
    if (!block || (wahl && !/\n/.test(code))) {
      const t = code.replace("$", () => wahl);
      const p = a + code.indexOf("$");
      return einf(t, a, e, wahl ? a + t.length : p, wahl ? undefined : p);
    }
    let vorn = "";
    let hinten = "";
    if (zl.trim() && !wahl) {
      // Die Zeile ist schon benutzt: darunter weiterschreiben
      const auf =
        /[{>]\s*$/.test(zl) &&
        (istCss(D.n)
          ? /\{\s*$/.test(zl)
          : (() => {
              const m = /<([a-z][\w-]*)\b[^<>]*>\s*$/i.exec(zl);
              return m && !K.LEER.has(m[1].toLowerCase()) && !/^\s*(<!DOCTYPE)/i.test(zl);
            })());
      if (istCss(D.n) && !dekl) {
        const r = K.lexCss(s).R.find(r => r.auf < a && a < r.zu);
        const o = r && !/@media/.test(code) ? r.zu : zE;
        a = e = o;
        ein = "";
        vorn = s.slice(0, o).endsWith("\n\n") || !o ? "" : "\n\n";
      } else if (!istCss(D.n) && s.slice(z0, a).trim() == "" && a <= z0 + ein.length && zl.trim()) {
        a = e = z0;
        hinten = "\n";
        vorn = ein;
      } else {
        a = e = zE;
        if (auf) ein += "  ";
        vorn = "\n" + ein;
      }
    } else if (dekl && !zl.trim() && ein.length < 2) {
      ein = "  ";
      a = z0;
      e = zE;
      vorn = ein;
    }
    const t =
      vorn +
      code
        .replace("$", () => "\u0001" + wahl)
        .split("\n")
        .join("\n" + ein) +
      hinten;
    const p = t.indexOf("\u0001");
    const x = t.replace("\u0001", "");
    einf(x, a, e, p < 0 ? a + x.length : a + p + wahl.length);
  }

  /* ---------- Editor ---------- */
  function male() {
    pre.innerHTML = K.bunt(D, fehler);
    paar();
  }

  // Hebt die Zeile mit dem Cursor und das zugehörige zweite Tag hervor
  function paar() {
    const s = ta.value;
    const a = ta.selectionStart;
    const z = K.zeile(s, a) - 1;
    pre.querySelector(".da")?.classList.remove("da");
    pre.children[z]?.classList.add("da");
    farbeSuchen();
  }

  let zuletzt = "";

  function geaendert(art = "tippen") {
    const t = ta.value;
    const o = D.v[D.vn];
    const s = { t, a: ta.selectionStart, e: ta.selectionEnd, art, z: performance.now() };
    if (t == o.t) return;
    D.v.length = D.vn + 1;
    if (art == "tippen" && o.art == "tippen" && s.z - o.z < 900 && !/\s$/.test(t.slice(0, s.a))) {
      D.v[D.vn] = s;
    } else {
      D.v.push(s);
      if (D.v.length > 250) D.v.shift();
      D.vn = D.v.length - 1;
    }
    D.t = t;
    danach();
  }

  function danach() {
    WERKSTATT.geaendert();
    if (fehler.length) {
      fehler = [];
    }
    male();
    knoepfe();
    zeigBausteine();
    q(".ed-pruefer").classList.add("wartet");
    if (istHtml(D.n) && seite != D.n) {
      seite = F.seite = D.n;
      verlauf = [];
    }
    if (modus == "ziel" && !W.e.classList.contains("schmal")) zeigModus("seite");
    clearTimeout(uhr.v);
    clearTimeout(uhr.p);
    uhr.v = setTimeout(() => vorschau(), 320);
    uhr.p = setTimeout(() => {
      pruefen();
      bewerte("code");
    }, 900);
  }

  // Text ersetzen und Cursor setzen
  function einf(t, a, e, von, bis) {
    const s = ta.value;
    ta.value = s.slice(0, a) + t + s.slice(e);
    const x = von ?? a + t.length;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(x, bis ?? x);
    geaendert("einf");
    sichtbar();
  }

  function schritt(r) {
    const i = D.vn + r;
    if (!D.v[i]) return;
    const s = D.v[r < 0 ? D.vn : i];
    const z = D.v[i];
    D.vn = i;
    D.t = ta.value = z.t;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(z.a, z.e);
    danach();
    sichtbar();
    WERKSTATT.tat(r < 0 ? "rueckgaengig" : "wiederholen", true);
  }

  function knoepfe() {
    q("[data-k=zurueck]").disabled = !D.vn;
    q("[data-k=wieder]").disabled = D.vn >= D.v.length - 1;
  }

  function oeffneDatei(x, pos) {
    const d = datei(x) || P.find(y => y.t != null);
    if (D && D != d && D.v) {
      const o = D.v[D.vn];
      o.a = ta.selectionStart;
      o.e = ta.selectionEnd;
      D.roll = rolle.scrollTop;
    }
    D = d;
    F.offen = d.n;
    fehler = [];
    ta.value = d.t;
    const o = d.v[d.vn];
    if (pos !== -1 || document.activeElement == ta) ta.setSelectionRange(pos ?? o.a, pos ?? o.e);
    q(".ed-name").textContent = d.n;
    vZu();
    zeigDateien();
    zeigBausteine();
    knoepfe();
    fehler = hinweise();
    male();
    rolle.scrollTop = d.roll || 0;
    zeigPruefer();
    if (istHtml(d.n) && seite != d.n && F.geladen) {
      seite = F.seite = d.n;
      verlauf = [];
      vorschau();
    }
  }

  // Wo auf dem Bildschirm steht das Zeichen p?
  function stelle(p) {
    const s = ta.value;
    const z = pre.children[s.slice(0, p).split("\n").length - 1];
    let r = p - (s.lastIndexOf("\n", p - 1) + 1);
    const w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT);
    let k;
    while ((k = w.nextNode())) {
      if (r <= k.length) {
        const R = document.createRange();
        R.setStart(k, r);
        R.collapse(true);
        return R.getClientRects()[0] || z.getBoundingClientRect();
      }
      r -= k.length;
    }
    return z.getBoundingClientRect();
  }

  function sichtbar() {
    const b = stelle(ta.selectionStart);
    const r = rolle.getBoundingClientRect();
    if (b.top < r.top + 8) {
      rolle.scrollTop -= r.top + 30 - b.top;
    } else if (b.bottom > r.bottom - 24) {
      rolle.scrollTop += b.bottom - r.bottom + 50;
    }
  }

  function springe(x, i, e) {
    if (D.n != x) oeffneDatei(x);
    W.e.classList.remove("zeigt-seite");
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(i, e ?? i);
    paar();
    const b = stelle(i);
    const r = rolle.getBoundingClientRect();
    if (b.top < r.top + 20 || b.bottom > r.bottom - 40) rolle.scrollTop += b.top - r.top - r.height * 0.35;
  }

  function neueZeile() {
    const s = ta.value;
    const a = ta.selectionStart;
    const e = ta.selectionEnd;
    const vorn = s.slice(s.lastIndexOf("\n", a - 1) + 1, a);
    const ein = /^\s*/.exec(vorn)[0];
    const nach = s.slice(e);
    let mehr = false;
    let zu = false;
    if (istCss(D.n)) {
      mehr = /\{\s*$/.test(vorn);
      zu = /^[ \t]*\}/.test(nach);
    } else {
      const m = /<([a-z][\w-]*)\b[^<>]*>[ \t]*$/i.exec(vorn);
      if (
        (m &&
          !K.LEER.has(m[1].toLowerCase()) &&
          !/\/>\s*$/.test(vorn) &&
          !/^(html|body|head)$/i.test(m[1])) ||
        (m && /^(head|body)$/i.test(m[1]))
      ) {
        mehr = true;
        zu = new RegExp("^[ \\t]*</" + m[1] + "\\s*>", "i").test(nach);
      }
    }
    const t = "\n" + ein + (mehr ? "  " : "");
    einf(
      t + (mehr && zu ? "\n" + ein : ""),
      a,
      mehr && zu ? e + /^[ \t]*/.exec(nach)[0].length : e,
      a + t.length,
    );
  }

  function einrueck(zurueck) {
    const s = ta.value;
    const a = ta.selectionStart;
    const e = ta.selectionEnd;
    if (a == e && !zurueck) return einf("  ", a, e);
    const z0 = s.lastIndexOf("\n", a - 1) + 1;
    const zE = (s.indexOf("\n", e - (e > a && s[e - 1] == "\n" ? 1 : 0)) + 1 || s.length + 1) - 1;
    const L = s.slice(z0, zE).split("\n");
    const N = L.map(z => (zurueck ? z.replace(/^ {1,2}/, "") : z ? "  " + z : z));
    const t = N.join("\n");
    const d1 = N[0].length - L[0].length;
    einf(t, z0, zE, Math.max(z0, a + d1), Math.max(z0, e + t.length - (zE - z0)));
  }

  function kommentar() {
    const s = ta.value;
    const a = ta.selectionStart;
    const e = ta.selectionEnd;
    const z0 = s.lastIndexOf("\n", a - 1) + 1;
    const zE = (s.indexOf("\n", e) + 1 || s.length + 1) - 1;
    const z = s.slice(z0, zE);
    const [l, r] = istCss(D.n) ? ["/* ", " */"] : ["<!-- ", " -->"];
    const i = /^\s*/.exec(z)[0].length;
    const t = z.trim();
    einf(
      t.startsWith(l.trim()) && t.endsWith(r.trim())
        ? z.slice(0, i) + t.slice(l.trim().length, -r.trim().length).trim()
        : z.slice(0, i) + l + t + r,
      z0,
      zE,
    );
  }

  function aufraeumen() {
    const t = K.einruecken(D);
    WERKSTATT.tat("aufraeumen");
    if (t == ta.value) return W.melde("Der Code ist schon ordentlich eingerückt.");
    const z = K.zeile(ta.value, ta.selectionStart);
    ta.value = t;
    const p = t.split("\n").slice(0, z).join("\n").length;
    ta.setSelectionRange(p, p);
    geaendert("einf");
  }

  // Nach dem Tippen: End-Tag, zweites Anführungszeichen und Klammer ergänzen
  let nachtippen = 0; // Steht das End-Tag schon da, kann man es trotzdem tippen: Die Zeichen werden bis zu dieser Stelle überschrieben

  function ergaenze(z) {
    const s = ta.value;
    const a = ta.selectionStart;
    const css = istCss(D.n);
    const setz = (t, p = a) => {
      ta.value = s.slice(0, a) + t + s.slice(a);
      ta.setSelectionRange(p, p);
    };
    if (nachtippen) {
      if (s[a] == z && a <= nachtippen) {
        ta.value = s.slice(0, a) + s.slice(a + 1);
        ta.setSelectionRange(a, a);
        if (z == ">") nachtippen = 0;
        return;
      }
      nachtippen = 0;
    }
    if (!css && z == "/" && s[a - 2] == "<") {
      const m = /^\s*<\/[a-z][\w-]*>/i.exec(s.slice(a));
      if (m) {
        const l = m[0].indexOf("<") + 2;
        ta.value = s.slice(0, a - 2) + s.slice(a);
        ta.setSelectionRange(a - 2 + l, a - 2 + l);
        nachtippen = a - 2 + m[0].length;
        return;
      }
    }
    if (/[„“”‟]/.test(z) && (css || /<[a-z][^<>]*$/i.test(s.slice(0, a)))) {
      ta.value = s.slice(0, a - 1) + '"' + s.slice(a);
      ta.setSelectionRange(a, a);
      return;
    }
    if (!css && z == '"') {
      const tag = /<[a-z][^<>]*$/i.test(s.slice(0, a));
      if (!tag) return;
      if (s[a] == '"' && s[a - 2] != "=") {
        ta.value = s.slice(0, a) + s.slice(a + 1);
        ta.setSelectionRange(a, a);
      } else if (s[a - 2] == "=" && /^([\s>]|$)/.test(s.slice(a))) {
        setz('"');
      }
    }
    if (!AUTO) return;
    if (css && z == "{" && !/^\s*\}/.test(s.slice(a)) && /^\s*(\n|$)/.test(s.slice(a))) setz("}");
    if (css && z == "}" && s[a] == "}") {
      ta.value = s.slice(0, a) + s.slice(a + 1);
      ta.setSelectionRange(a, a);
    }
    if (!css && z == ">") {
      const t = K.lexHtml(s.slice(0, a)).at(-1);
      if (
        t?.a != "tag" ||
        t.zu ||
        t.selbst ||
        t.f.length ||
        t.e != a ||
        K.LEER.has(t.n) ||
        !K.ELEMENTE.has(t.n)
      ) {
        return;
      }
      const T = K.lexHtml(s);
      const zahl = x => T.filter(y => y.a == "tag" && y.n == t.n && !!y.zu == x).length;
      if (zahl(false) > zahl(true)) setz(`</${t.roh}>`);
    }
    if (!css && z == "/" && s[a - 2] == "<" && !/^\s*[a-z>]/i.test(s.slice(a).split("\n")[0])) {
      const S = [];
      for (const t of K.lexHtml(s.slice(0, a - 2))) {
        if (t.a == "tag" && !K.LEER.has(t.n) && !t.selbst) {
          if (!t.zu) {
            S.push(t.roh);
          } else {
            const k = S.lastIndexOf(t.n);
            if (k >= 0) S.length = k;
          }
        }
      }
      if (S.length) {
        const t = S.at(-1) + ">";
        setz(t, a + t.length);
      }
    }
  }

  /* ---------- Vorschläge beim Tippen ---------- */
  function vZu() {
    vor = null;
    q(".ed-vor").hidden = true;
  }

  function vorschlaege() {
    const s = ta.value;
    const p = ta.selectionStart;
    if (p != ta.selectionEnd) return vZu();
    const davor = s.slice(Math.max(0, p - 600), p);
    let L = [];
    let w = "";
    let m;
    const treffer = (X, w) => X.filter(x => x[0].toLowerCase().startsWith(w.toLowerCase()));
    const dahin = (t, i, ein, cur) => ({ t, i, ein: ein ?? t, cur });
    if (istCss(D.n) || /<style[^>]*>[^<]*$/i.test(davor)) {
      const k = davor.replace(/\/\*[\s\S]*?(\*\/|$)/g, x => " ".repeat(x.length));
      const auf = k.lastIndexOf("{");
      if (auf > k.lastIndexOf("}") && !/@media[^{]*$/.test(k.slice(0, auf))) {
        const teil = k.slice(Math.max(auf, k.lastIndexOf(";")) + 1);
        if ((m = /([a-z-]+)\s*:\s*([^:\n]*)$/i.exec(teil))) {
          w = /[\w#."-]*$/.exec(m[2])[0];
          const e = K.EIGENSCHAFTEN[m[1].toLowerCase()];
          if (e?.[1] && (w || !m[2].trim()) && w[0] != "#") {
            L = e[1]
              .filter(x =>
                x
                  .toLowerCase()
                  .startsWith((w && !m[2].trim().includes(" ") ? m[2].trimStart() : w).toLowerCase()),
              )
              .slice(0, 7)
              .map(x => dahin(x, "", x));
          }
          if (L.length && w && m[2].trimStart() != w && !/ /.test(m[2].trim())) w = m[2].trimStart();
        } else if ((m = /(?:^|\s)([a-z][a-z-]*)$/i.exec(teil))) {
          w = m[1];
          const E = Object.entries(K.EIGENSCHAFTEN);
          L = [
            ...treffer(E, w),
            ...(w.length > 2 ? E.filter(([x]) => !x.startsWith(w) && x.includes(w)) : []),
          ]
            .slice(0, 7)
            .map(([x, e]) =>
              dahin(x, e[0], /^\s*:/.test(s.slice(p)) ? x : x + ": ;", /^\s*:/.test(s.slice(p)) ? 0 : -1),
            );
        }
      } else if ((m = /(?:^|[\s,}>])([.#]?[a-z][\w-]*|[.#])$/i.exec(k))) {
        w = m[1];
        const X = new Map();
        for (const d of K.seiten(P)) {
          K.dok(d)
            .querySelectorAll("body,body *")
            .forEach(e => {
              const nimm = (x, i) => X.set(x, i);
              nimm(e.localName, "Element");
              [...e.classList].forEach(x => nimm("." + x, "Klasse"));
              if (e.id) nimm("#" + e.id, "id");
            });
        }
        L = treffer([...X], w)
          .slice(0, 7)
          .map(([x, i]) => dahin(x, i));
      }
    } else if ((m = /<([a-z][a-z0-9]*)$/i.exec(davor))) {
      w = m[1];
      const kennt = x => ((HTMLTEILE.find(t => t[0] == x)?.[3] ?? 50) <= STUFE ? 0 : 1);
      const stellung = x => (HTMLTEILE.findIndex(t => t[0] == x) + 99) % 99 || 99;
      L = [...K.ELEMENTE]
        .filter(x => x.startsWith(w.toLowerCase()) && (ERKLAER[x] || x == w))
        .sort((a, b) => kennt(a) - kennt(b) || stellung(a) - stellung(b) || a.localeCompare(b))
        .slice(0, 7)
        .map(x => dahin(x, ERKLAER[x] || ""));
    } else if ((m = /<([a-z][\w-]*)((?:[^<>"']|"[^"]*"|'[^']*')*)$/i.exec(davor))) {
      const a = /\s([a-z-]+)$/i.exec(m[2]);
      if (a) {
        w = a[1];
        const da = [...m[2].matchAll(/([a-z-]+)\s*=/gi)].map(x => x[1]);
        const X = [...(K.ATTRIBUTE[m[1].toLowerCase()] || []), "class", "id", "title"].filter(x => !da.includes(x) && ATTINFO[x]);
        L = X.filter(x => x.startsWith(w.toLowerCase()))
          .slice(0, 7)
          .map(x =>
            K.SCHALTER.has(x)
              ? dahin(x, ATTINFO[x])
              : dahin(
                  x,
                  ATTINFO[x],
                  /^\s*=/.test(s.slice(p)) ? x : x + '=""',
                  /^\s*=/.test(s.slice(p)) ? 0 : -1,
                ),
          );
      }
    } else if ((m = /<([a-z][\w-]*)\b[^<>]*?\s([a-z-]+)="([^"<>]*)$/i.exec(davor))) {
      w = m[3];
      const a = m[2].toLowerCase();
      const e = m[1].toLowerCase();
      if (/^(href|src|poster)$/.test(a)) {
        const passt =
          e == "img" || a == "poster"
            ? istBild
            : e == "audio"
              ? istTon
              : e == "video"
                ? istFilm
                : e == "source"
                  ? x => istTon(x) || istFilm(x)
                  : e == "link"
                    ? x => istCss(x) || istBild(x)
                    : istHtml;
        L = P.filter(d => passt(d.n) && d.n != D.n)
          .map(d => K.weg(D.n, d.n))
          .filter(x => x.startsWith(w))
          .slice(0, 7)
          .map(x => dahin(x, ""));
        if (e == "a" && !w) {
          L.push(
            ...[
              ["https://", "fremde Seite"],
              ["mailto:", "E-Mail schreiben"],
            ].map(([x, i]) => dahin(x, i)),
          );
        }
      } else if (a == "type" && e == "input") {
        L = [
          ["text", "ein Wort"],
          ["email", "E-Mail-Adresse"],
          ["number", "Zahl"],
          ["date", "Datum"],
          ["checkbox", "Kästchen"],
          ["radio", "eine von mehreren"],
          ["tel", "Telefonnummer"],
          ["range", "Schieberegler"],
          ["color", "Farbe"],
        ]
          .filter(x => x[0].startsWith(w))
          .map(([x, i]) => dahin(x, i));
      } else if (a == "rel") {
        L = ["stylesheet", "icon"].filter(x => x.startsWith(w)).map(x => dahin(x, ""));
      } else if (a == "class") {
        w = /\S*$/.exec(w)[0];
        const X = new Set();
        P.filter(d => istCss(d.n)).forEach(d =>
          (d.t.match(/\.[a-z][\w-]*(?=[^{}]*\{)/gi) || []).forEach(x => X.add(x.slice(1))),
        );
        L = [...X]
          .filter(x => x.startsWith(w))
          .slice(0, 7)
          .map(x => dahin(x, "Klasse aus deiner CSS-Datei"));
      }
    }
    if (
      !L.length ||
      (L.some(x => x.t == w) && L.length == 1) ||
      (L[0].t == w && (L[0].ein == w || L[0].ein == L[0].t))
    ) {
      return vZu();
    }
    vor = { L, n: 0, von: p - w.length, bis: p };
    zeigVor();
  }

  function zeigVor() {
    const u = q(".ed-vor");
    u.replaceChildren(
      ...vor.L.map((x, i) => {
        const l = mach(
          `<li role="option" aria-selected="${i == vor.n}"><code>${sauber(x.t)}</code><span>${x.i || ""}</span></li>`,
        );
        l.onpointerdown = e => {
          e.preventDefault();
          vor.n = i;
          nimm();
        };
        return l;
      }),
    );
    u.hidden = false;
    const b = stelle(vor.von);
    const r = W.buehne.getBoundingClientRect();
    const h = u.offsetHeight;
    const unten = b.bottom + h + 8 < r.bottom;
    u.style.left = Math.max(4, Math.min(b.left - r.left - 8, r.width - u.offsetWidth - 6)) + "px";
    u.style.top = (unten ? b.bottom - r.top + 3 : b.top - r.top - h - 3) + "px";
  }

  function nimm() {
    const x = vor.L[vor.n];
    const a = vor.von;
    const e = ta.selectionStart;
    vZu();
    const s = ta.value;
    ta.value = s.slice(0, a) + x.ein + s.slice(e);
    const p = a + x.ein.length + (x.cur || 0);
    ta.setSelectionRange(p, p);
    geaendert("einf");
    if (x.cur == -1 || /\/$|:$/.test(x.ein)) setTimeout(vorschlaege);
  }

  /* ---------- Farbe unter dem Cursor ändern ---------- */
  function farbeSuchen() {
    const k = q(".ed-farbe");
    farbe = null;
    if (istCss(D.n) || /style="/.test(D.t)) {
      const p = ta.selectionStart;
      const z0 = ta.value.lastIndexOf("\n", p - 1) + 1;
      const z = ta.value.slice(z0).split("\n")[0];
      if ((istCss(D.n) && /:/.test(z)) || /style="/.test(z)) {
        for (const m of z.matchAll(K.FARBWORT)) {
          if (
            z0 + m.index <= p &&
            p <= z0 + m.index + m[0].length &&
            CSS.supports("color", m[0]) &&
            (istCss(D.n) ? m.index > z.indexOf(":") : true)
          ) {
            farbe = { i: z0 + m.index, w: m[0] };
            break;
          }
        }
      }
    }
    k.hidden = !farbe;
    if (farbe) k.querySelector("i").style.background = farbe.w;
    if (!farbe) farbZu();
  }

  const alsHex = w => {
    const e = document.createElement("i");
    e.style.color = w;
    document.body.append(e);
    const r = getComputedStyle(e)
      .color.match(/[\d.]+/g)
      .map(Number);
    e.remove();
    return WERKSTATT.hex(r.slice(0, 3));
  };

  let farbFeld = null;

  const farbZu = () => {
    farbFeld?.remove();
    farbFeld = null;
  };

  function farbAuf() {
    if (farbFeld) return farbZu();
    const f0 = farbe;
    farbFeld = mach(`<div class="ed-farbfeld"></div>`);
    const w = WERKSTATT.farbwahl({}, (f, fertig) => {
      const s = ta.value;
      ta.value = s.slice(0, f0.i) + f + s.slice(f0.i + f0.w.length);
      f0.w = f;
      ta.setSelectionRange(f0.i + 1, f0.i + 1);
      D.t = ta.value;
      farbe = f0;
      q(".ed-farbe i").style.background = f;
      pre.innerHTML = K.bunt(D, []);
      clearTimeout(uhr.v);
      uhr.v = setTimeout(vorschau, 60);
      if (fertig) {
        geaendert("farbe");
      }
    });
    w.setze(alsHex(f0.w));
    farbFeld.append(w);
    W.buehne.append(farbFeld);
  }

  /* ---------- Prüfer ---------- */
  let pruefAuf = false;
  // Im Leistungsnachweis meldet der Prüfer nur Fehler im Code, keine Tipps
  const hinweise = () => K.pruefe(D, P).filter(x => !p0.pruefung || x.l == "fehler");

  function pruefen() {
    fehler = hinweise();
    male();
    zeigPruefer();
  }

  function zeigPruefer() {
    const e = q(".ed-pruefer");
    const f = fehler.filter(x => x.l == "fehler").length;
    const leer = !D.t.trim();
    const andere = P.filter(d => d != D && d.t?.trim()).flatMap(d =>
      K.pruefe(d, P)
        .filter(x => x.l == "fehler")
        .map(x => [d, x]),
    );
    e.className = "ed-pruefer " + (f ? "rot" : fehler.length ? "gelb" : leer ? "" : "gruen");
    if (!fehler.length) {
      pruefAuf = false;
      e.innerHTML = `<p>${leer ? "Schreib los. Der Prüfer liest mit." : andere.length ? `Hier ist alles in Ordnung. Aber in <button type="button" class="pl">${sauber(andere[0][0].n)}</button> steckt noch ein Fehler.` : p0.pruefung ? "✓ Kein Fehler im Code" : "✓ Alles in Ordnung"}</p>`;
      const b = e.querySelector(".pl");
      if (b) b.onclick = () => springe(andere[0][0].n, andere[0][1].i, andere[0][1].e);
      return;
    }
    const L = pruefAuf ? fehler.slice(0, 30) : fehler.slice(0, 1);
    e.innerHTML = `<ul>${L.map((x, i) => `<li class="${x.l}"><button type="button" data-i="${i}"><b>Zeile ${K.zeile(D.t, x.i)}</b><span>${x.t}</span></button></li>`).join("")}</ul>${fehler.length > 1 ? `<button type="button" class="mehr" aria-expanded="${pruefAuf}">${pruefAuf ? "Weniger" : `+ ${fehler.length - 1} weitere`}</button>` : ""}`;
    e.querySelectorAll("[data-i]").forEach(
      b =>
        (b.onclick = () => {
          const x = fehler[b.dataset.i];
          springe(D.n, x.i, Math.min(x.e, D.t.length));
        }),
    );
    const m = e.querySelector(".mehr");
    if (m) {
      m.onclick = () => {
        pruefAuf = !pruefAuf;
        zeigPruefer();
      };
    }
  }

  /* ---------- Vorschau ---------- */
  const REGELN =
    "default-src 'none'; style-src 'unsafe-inline'; img-src blob: data:; media-src blob: data:; font-src data:; form-action 'none'; base-uri 'none'; frame-src 'none'";
  const NICHTDA = "data:image/gif;base64,";

  // Baut aus einer Datei die fertige Seite: Stilvorlagen, Bilder, Ton und Video aus dem Projekt werden
  // eingesetzt
  function bauen(d, L = P) {
    let s = "";
    let o = 0;
    for (const t of K.lexHtml(d.t)) {
      if (t.a == "tag" && !t.zu && t.n) {
        s += d.t.slice(o, t.ne) + ` data-z="${t.i}"`;
        o = t.ne;
      }
    }
    s += d.t.slice(o);
    const X = new DOMParser().parseFromString(s, "text/html");
    const such = (von, z) => {
      const y = K.pfad(von, z || "");
      return y != null && datei(y, L);
    };
    const bilder = (t, von) =>
      t.replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/g, (m, a, u) =>
        K.besonders(u) ? m : `url("${such(von, u)?.u || NICHTDA}")`,
      );
    X.querySelectorAll("script,base,object,embed,iframe,meta[http-equiv]").forEach(e => e.remove());
    let zeichen = "";
    X.querySelectorAll("link[href]").forEach(e => {
      const y = such(d.n, e.getAttribute("href"));
      if (/stylesheet/i.test(e.rel) && y?.t != null) {
        const st = X.createElement("style");
        st.textContent = bilder(y.t, y.n).replace(/<\/style/gi, "");
        if (e.media) st.media = e.media;
        e.replaceWith(st);
      } else {
        if (/icon/i.test(e.rel) && y?.u) zeichen = y.u;
        e.remove();
      }
    });
    X.querySelectorAll("style").forEach(e => {
      e.textContent = bilder(e.textContent, d.n);
    });
    X.querySelectorAll("*").forEach(e => {
      for (const a of [...e.attributes]) {
        if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) e.removeAttribute(a.name);
      }
      for (const a of ["src", "poster"]) {
        if (e.hasAttribute(a) && !/^data:image/i.test(e.getAttribute(a))) {
          e.setAttribute(a, such(d.n, e.getAttribute(a))?.u || NICHTDA);
        }
      }
      e.removeAttribute("srcset");
      if (e.hasAttribute("style")) e.setAttribute("style", bilder(e.getAttribute("style"), d.n));
    });
    const m = X.createElement("meta");
    m.httpEquiv = "Content-Security-Policy";
    m.content = REGELN;
    X.head.prepend(m);
    return {
      html: (X.doctype ? "<!DOCTYPE html>" : "") + X.documentElement.outerHTML,
      titel: X.title.trim(),
      zeichen,
      mobil: !!X.querySelector("meta[name=viewport]"),
    };
  }

  const nichtGefunden = x => ({
    html: `<!DOCTYPE html><body style="font:18px sans-serif;padding:40px;color:#333"><h1 style="font-size:60px;margin:0">404</h1><p>Die Seite <b>${sauber(x)}</b> gibt es nicht.</p><p>Lege die Datei an oder verbessere den Link.</p>`,
    titel: "404 Nicht gefunden",
    zeichen: "",
    mobil: true,
  });

  let lauf = 0;

  function vorschau(oben) {
    if (!W.e.isConnected) return;
    const L = modus == "ziel" ? zielP : P;
    const x = modus == "ziel" ? datei(F.zielSeite, L)?.n || erste(L) : seite;
    const d = L && datei(x, L);
    const b = d ? bauen(d, L) : nichtGefunden(x);
    const ich = ++lauf;
    if (modus != "ziel" || !p0.pruefung) {
      q(".br-titel").textContent = b.titel || x;
      q(".br-tab").classList.toggle("ohne", !b.titel);
      const ic = q(".br-icon");
      ic.innerHTML = b.zeichen ? `<img src="${b.zeichen}" alt="">` : sym("fhtml");
    }
    q(".br-adresse").textContent = `${F.name || p0.dateiname || "meine-webseite"}/${x}`;
    q("[data-k=v-zurueck]").disabled = !verlauf.length;
    messen(b);
    const neu = B;
    const alt = A;
    neu.onload = () => {
      if (ich != lauf) return;
      const Dn = neu.contentDocument;
      const Da = alt.contentDocument;
      if (!Dn) return;
      const y = oben ? 0 : Da?.scrollingElement?.scrollTop || 0;
      ereignisse(Dn);
      neu.classList.add("da");
      alt.classList.remove("da");
      A = neu;
      B = alt;
      if (typeof oben == "string" && oben) {
        Dn.getElementById(oben)?.scrollIntoView();
      } else if (y) {
        Dn.scrollingElement.scrollTop = y;
      }
      alt.srcdoc = "";
      alt.onload = null;
      lupeWeg();
      if (vorlesenAn) zeigVorlesen();
      F.geladen = true;
    };
    neu.srcdoc = b.html;
  }

  // Größe des Fensters: frei, Handy, Tablet oder Computer
  const GERAETE = {
    handy: [375, 667, "Handy"],
    tablet: [768, 1024, "Tablet"],
    monitor: [1280, 800, "Computer"],
  };

  let mobil = true;

  function messen(b) {
    if (b) mobil = b.mobil;
    const r = q(".br-rahmen");
    const w = schirm.clientWidth;
    const h = schirm.clientHeight;
    r.className = "br-rahmen " + geraet;
    if (!w) return;
    let B0 = w;
    let H0 = h;
    let k = 1;
    if (geraet) {
      const [gb, gh] = GERAETE[geraet];
      const platz = w - 28;
      k = Math.min(1, platz / gb);
      B0 = gb;
      H0 = geraet == "handy" ? Math.min(gh, (h - 30) / k) : (h - 30) / k;
      r.style.width = gb * k + "px";
      r.style.height = H0 * k + "px";
      // Ohne Angabe für Handys tut ein Handy so, als wäre es 980 Pixel breit
      if (geraet == "handy" && !mobil) {
        H0 = (H0 * 980) / 375;
        k = (k * 375) / 980;
        B0 = 980;
      }
    } else {
      r.style.width = "100%";
      r.style.height = "100%";
    }
    for (const f of [A, B]) {
      f.style.width = B0 + "px";
      f.style.height = H0 + "px";
      f.style.transform = k == 1 ? "" : `scale(${k})`;
    }
    r.dataset.k = k;
    q(".br-breite").textContent = geraet ? `${GERAETE[geraet][0]} px breit` : `${Math.round(w)} px breit`;
  }

  function gehe(ziel, ohneVerlauf) {
    const [x, an] = ziel.split("#");
    if (modus != "ziel") {
      if (!ohneVerlauf) verlauf.push(seite);
      seite = F.seite = x;
      const d = datei(x);
      if (d && D != d && istHtml(D.n)) oeffneDatei(x, -1);
    } else {
      F.zielSeite = x;
    }
    vorschau(an || true);
    bewerte("seite:" + x);
  }

  function ereignisse(X) {
    const info = t => {
      const e = q(".br-info");
      e.innerHTML = t;
      e.hidden = false;
      e.querySelector(".zu")?.addEventListener("click", () => (e.hidden = true));
    };
    const zuKnopf = '<button type="button" class="wk mit zu"><span>Schließen</span></button>';
    X.addEventListener(
      "click",
      e => {
        if (lupe && modus != "ziel") {
          e.preventDefault();
          e.stopPropagation();
          const z = e.target.closest?.("[data-z]");
          if (z) {
            const i = +z.dataset.z;
            const t = K.lexHtml(datei(seite).t).find(t => t.i == i);
            springe(seite, i, t?.e);
            WERKSTATT.tat("lupe:" + z.localName);
          }
          return;
        }
        const a = e.target.closest?.("a[href]");
        if (!a) return;
        e.preventDefault();
        const h = a.getAttribute("href").trim();
        q(".br-info").hidden = true;
        if (!h || h == "#") {
          X.scrollingElement.scrollTop = 0;
          return;
        }
        if (h[0] == "#") {
          const z = X.getElementById(decodeURIComponent(h.slice(1)));
          if (z || h == "#top") {
            if (z) {
              z.scrollIntoView({ behavior: "smooth" });
            } else {
              X.scrollingElement.scrollTo({ top: 0 });
            }
            WERKSTATT.tat("anker:" + h.slice(1));
          } else {
            info(`<p>Auf dieser Seite gibt es kein Element mit ${c(`id="${h.slice(1)}"`)}.</p>${zuKnopf}`);
          }
          return;
        }
        if (/^mailto:/i.test(h)) {
          info(
            `<p>Dieser Link öffnet das E-Mail-Programm und schreibt an <b>${sauber(h.slice(7))}</b>.</p>${zuKnopf}`,
          );
          WERKSTATT.tat("mail");
          return;
        }
        if (/^tel:/i.test(h)) {
          info(`<p>Auf dem Handy ruft dieser Link <b>${sauber(h.slice(4))}</b> an.</p>${zuKnopf}`);
          return;
        }
        if (K.extern(h)) {
          let gut = null;
          try {
            gut = new URL(h.startsWith("//") ? "https:" + h : h);
          } catch (x) {}
          info(
            `<p>Dieser Link verlässt deine Webseite: <b>${sauber(h)}</b></p>${gut ? `<a class="wk mit" href="${sauber(gut.href)}" target="_blank" rel="noopener noreferrer"><span>In neuem Tab öffnen</span></a>` : ""}${zuKnopf}`,
          );
          WERKSTATT.tat("fremd");
          return;
        }
        if (K.besonders(h)) return;
        const L = modus == "ziel" ? zielP : P;
        const z = K.pfad(modus == "ziel" ? F.zielSeite || erste(L) : seite, h);
        if (z == null) return info(`<p>Diesen Ordner gibt es nicht: ${c(h)}</p>${zuKnopf}`);
        const d = datei(z, L);
        if (d && d.t == null) {
          info(
            `<p>Dieser Link öffnet die Datei ${c(z)}.</p>${istBild(z) ? `<img src="${d.u}" alt="">` : ""}${zuKnopf}`,
          );
          return;
        }
        gehe(z + (h.includes("#") ? "#" + h.split("#")[1] : ""));
      },
      true,
    );
    X.addEventListener(
      "submit",
      e => {
        e.preventDefault();
        const f = e.target;
        const N = [...new FormData(f, e.submitter || undefined)].map(([n, w]) => [
          n,
          typeof w == "object" ? w.name || "(keine Datei)" : w,
        ]);
        const ohne = [...f.elements].filter(
          x =>
            /^(INPUT|SELECT|TEXTAREA)$/.test(x.tagName) && !x.name && !/^(submit|button|reset)$/.test(x.type),
        ).length;
        info(
          `<p><b>Das würde an den Server geschickt:</b></p>${N.length ? `<table><tr><th>name</th><th>Wert</th></tr>${N.map(([n, w]) => `<tr><td>${sauber(n)}</td><td>${sauber(w)}</td></tr>`).join("")}</table>` : "<p>Nichts. Kein Feld hat ein Attribut " + c("name") + ".</p>"}${ohne && N.length ? `<p>${ohne == 1 ? "Ein Feld wird" : ohne + " Felder werden"} nicht geschickt, weil ${c("name")} fehlt.</p>` : ""}<p class="klein">Hier wird nichts verschickt.</p>${zuKnopf}`,
        );
        WERKSTATT.tat("absenden");
      },
      true,
    );
    X.addEventListener("mousemove", e => {
      if (lupe) lupeZeig(e.target.closest?.("[data-z]"));
    });
    X.addEventListener("mouseleave", lupeWeg);
    X.addEventListener("scroll", lupeWeg, true);
    X.addEventListener("play", e => WERKSTATT.tat("abspielen:" + e.target.localName), true);
    X.addEventListener("pointerdown", () => {
      W.menuesZu();
      vZu();
    });
    X.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && /^[so]$/i.test(e.key)) {
        e.preventDefault();
        if (e.key.toLowerCase() == "s") {
          speichern();
        } else {
          oeffnen();
        }
      }
    });
  }

  // Lupe: zeigt, welches Element unter der Maus liegt
  function lupeWeg() {
    q(".br-lupe").hidden = true;
  }

  function lupeZeig(z) {
    const l = q(".br-lupe");
    if (!z || /^(html|body)$/.test(z.localName)) return lupeWeg();
    const b = z.getBoundingClientRect();
    const k = +q(".br-rahmen").dataset.k || 1;
    l.hidden = false;
    Object.assign(l.style, {
      left: b.left * k + "px",
      top: b.top * k + "px",
      width: b.width * k + "px",
      height: b.height * k + "px",
    });
    l.firstElementChild.textContent = `<${z.localName}${z.id ? ` id="${z.id}"` : ""}${z.className ? ` class="${z.className}"` : ""}>`;
    l.classList.toggle("unten", b.top * k < 24);
  }

  function zeigModus(m) {
    if (modus == m) return;
    modus = m;
    q(".br-tab").setAttribute("aria-selected", m == "seite");
    q(".br-ziel").setAttribute("aria-selected", m == "ziel");
    W.e.classList.toggle("ist-ziel", m == "ziel");
    vorschau(true);
  }

  /* Vorlesen: So hört sich die Seite für jemanden an, der sie nicht sehen kann */
  let vorlesenAn = false;

  function vorlesen(X, L = P) {
    const R = [];
    const sag = (t, s, k) => R.push([t, s, k]);
    const rein = e => (e.textContent || "").replace(/\s+/g, " ").trim();
    sag("Seitentitel", X.title.trim() || "fehlt", X.title.trim() ? "" : "schlecht");
    const BER = {
      header: "Kopfbereich",
      nav: "Navigation",
      main: "Hauptinhalt",
      footer: "Fußbereich",
      form: "Formular",
      aside: "Zusatzinfo",
    };
    const lauf = e => {
      for (const k of e.childNodes) {
        if (k.nodeType == 3) {
          const t = k.textContent.replace(/\s+/g, " ").trim();
          if (t) sag("", t);
          continue;
        }
        if (
          k.nodeType != 1 ||
          /^(STYLE|SCRIPT|TEMPLATE)$/.test(k.tagName) ||
          X.defaultView.getComputedStyle(k).display == "none"
        ) {
          continue;
        }
        const n = k.localName;
        if (/^h[1-6]$/.test(n)) {
          sag("Überschrift Ebene " + n[1], rein(k));
        } else if (n == "img") {
          const a = k.getAttribute("alt");
          if (a == null) {
            sag(
              "Grafik ohne Beschreibung",
              K.lexHtml(datei(seite, L)?.t || "")
                .find(t => t.i == k.dataset.z)
                ?.at.find(a => a.n == "src")?.w || "",
              "schlecht",
            );
          } else if (a.trim()) {
            sag("Grafik", a.trim());
          }
        } else if (n == "a") {
          const i = k.querySelector("img");
          const t = rein(k) || i?.getAttribute("alt") || "";
          sag(
            "Link",
            t || "ohne Text",
            t && !/^(hier|klick|hier klicken|link|mehr)\.?$/i.test(t) ? "" : "schlecht",
          );
        } else if (n == "ul" || n == "ol") {
          sag("Liste", `${[...k.children].filter(x => x.localName == "li").length} Einträge`);
          lauf(k);
        } else if (n == "table") {
          sag(
            "Tabelle",
            (k.caption ? rein(k.caption) + ", " : "") +
              `${k.rows.length} Zeilen, ${Math.max(0, ...[...k.rows].map(r => r.cells.length))} Spalten` +
              (k.querySelector("th") ? "" : ", ohne Kopfzellen"),
            k.querySelector("th") ? "" : "schlecht",
          );
          for (const r of k.rows) sag("", [...r.cells].map(rein).join(" | "));
        } else if (/^(input|select|textarea)$/.test(n)) {
          if (k.type == "hidden") continue;
          const t = [...(k.labels || [])].map(rein).join(" ") || k.getAttribute("aria-label");
          sag(
            { checkbox: "Kästchen", radio: "Auswahlknopf", submit: "Schalter", range: "Schieberegler" }[
              k.type
            ] || (n == "select" ? "Auswahlliste" : "Eingabefeld"),
            t || (k.type == "submit" ? k.value || "Absenden" : "ohne Beschriftung"),
            t || k.type == "submit" ? "" : "schlecht",
          );
        } else if (n == "button") {
          sag("Schalter", rein(k) || "ohne Text", rein(k) ? "" : "schlecht");
        } else if (n == "audio" || n == "video") {
          sag(
            n == "audio" ? "Ton" : "Video",
            k.controls ? "mit Knöpfen zum Abspielen" : "ohne Knöpfe",
            k.controls ? "" : "schlecht",
          );
        } else if (n == "label" && k.control && !k.contains(k.control)) {
          continue;
        } else if (BER[n]) {
          sag("Bereich", BER[n], "ber");
          lauf(k);
        } else if (
          /^(p|li|figcaption|blockquote|summary|dt|dd|caption|td|th|label)$/.test(n) &&
          !k.querySelector("a,img,ul,ol,table,input,select,textarea,audio,video,p,h1,h2,h3")
        ) {
          sag(n == "li" ? "Punkt" : "", rein(k));
        } else {
          lauf(k);
        }
      }
    };
    if (X.body) lauf(X.body);
    return R.filter(r => r[1] || r[0]);
  }

  function zeigVorlesen() {
    const e = q(".br-vorlesen");
    e.hidden = !vorlesenAn;
    q("[data-k=vorlesen]").setAttribute("aria-pressed", vorlesenAn);
    if (!vorlesenAn || !A.contentDocument) return;
    const R = vorlesen(A.contentDocument);
    e.innerHTML = `<p class="klein">So hört jemand deine Seite, der ein Vorleseprogramm benutzt. Rot heißt: Damit kann man nichts anfangen.</p><ol>${R.map(([t, s, k]) => `<li class="${k || ""}">${t ? `<b>${t}${s ? ":" : ""}</b> ` : ""}${sauber(s)}</li>`).join("")}</ol>`;
  }

  /* ---------- Messen für Aufträge und Seitentest: Seiten unsichtbar in einer festen Breite aufbauen ----------
     */
  const gemessen = new Map();

  function messe(x, breit = 1000, d = datei(x)) {
    if (!d) return Promise.resolve(null);
    const b = bauen(d);
    const k = breit + "|" + b.html;
    if (gemessen.has(k)) return gemessen.get(k);
    if (gemessen.size > 14) {
      gemessen.clear();
      q(".wb-messen").replaceChildren();
    }
    const f = mach(
      '<iframe sandbox="allow-same-origin allow-scripts" tabindex="-1" title="Messung" aria-hidden="true"></iframe>',
    );
    f.style.cssText = `width:${breit < 600 && !b.mobil ? 980 : breit}px;height:800px`;
    const r = new Promise(ja => {
      f.onload = () => ja(f.contentDocument);
      setTimeout(() => ja(f.contentDocument), 2500);
    });
    f.srcdoc = b.html;
    q(".wb-messen").append(f);
    gemessen.set(k, r);
    return r;
  }

  const html = () => P.filter(d => istHtml(d.n)).map(d => d.n);

  async function bewerte(name) {
    const S = WERKSTATT.p();
    const a = aktAuftrag();
    if (a?.p) await vorbereiten(a.p);
    if (WERKSTATT.p() != S) return;
    if (fehler.some(f => f.l == "fehler")) WERKSTATT.tat("fehler");
    WERKSTATT.tat(name || "code");
  }

  let aktAuftrag = () => null;

  async function vorbereiten(L, ersatz = {}) {
    const N = {};
    const sam = b => {
      (b.oder || b.und)?.forEach(sam);
      if (b.stil || b.passt || b.test || b.raster) {
        for (const x of b.seite && !/[*\\]/.test(b.seite) ? [b.seite] : html()) {
          for (const w of b.test ? [1000, 375] : [b.passt || b.breit || 1000]) N[w + "|" + x] = [x, w];
        }
      }
    };
    L.forEach(sam);
    const E = await Promise.all(
      Object.entries(N).map(async ([k, [x, w]]) => [k, await messe(x, w, ersatz[x])]),
    );
    MD = Object.fromEntries(E);
    if (L.some(b => b.test || b.oder?.some(o => o.test))) TEST = await testen();
  }

  let TEST = [];
  const px = x => parseFloat(x);

  const farbgleich = (a, b) => {
    const e = document.createElement("i");
    document.body.append(e);
    e.style.color = a;
    const x = getComputedStyle(e).color;
    e.style.color = "";
    e.style.color = b;
    const y = getComputedStyle(e).color;
    e.remove();
    return x == y;
  };

  function pruefe(b, s) {
    const r = pruefe1(b, s);
    return b.nicht === true ? !r : r;
  }

  function pruefe1(b, s) {
    if (b.oder) return b.oder.some(x => (x.tat ? tatOk(x, s) : pruefe(x, s)));
    if (b.und) return b.und.every(x => (x.tat ? tatOk(x, s) : pruefe(x, s)));
    const S = b.seite ? html().filter(x => x == b.seite) : html();
    const D0 = S.map(x => K.dok(datei(x)));
    if (b.el) {
      const passt = X => {
        const L = [...X.querySelectorAll(b.el)].filter(e => {
          const t = (e.textContent || "").replace(/\s+/g, " ").trim();
          return (
            (b.text == null ||
              (typeof b.text == "number" ? t.length >= b.text : new RegExp(b.text, "i").test(t))) &&
            (b.ist == null || t == b.ist) &&
            (b.neu == null || t != b.neu)
          );
        }).length;
        return b.genau != null ? L == b.genau : L >= (b.n || 1);
      };
      if (!D0.length) return false;
      if (b.summe) return D0.reduce((n, X) => n + X.querySelectorAll(b.el).length, 0) >= b.summe;
      return b.alle ? D0.every(passt) : D0.some(passt);
    }
    if (b.stil) {
      const w = b.breit || 1000;
      const ok = S.map(x => {
        const X = MD[w + "|" + x];
        if (!X?.defaultView) return null;
        const L = [...X.querySelectorAll(b.stil)];
        if (!L.length) return null;
        const g = e => {
          const y = X.defaultView.getComputedStyle(e, b.pseudo || null).getPropertyValue(b.eig);
          const f = /color/.test(b.eig);
          return (
            (b.ist == null ||
              []
                .concat(b.ist)
                .some(z => (f ? farbgleich(z, y) : new RegExp("^(?:" + z + ")$", "i").test(y)))) &&
            (b.anders == null || [].concat(b.anders).every(z => (f ? !farbgleich(z, y) : y != z))) &&
            (b.min == null || px(y) >= b.min - 0.5) &&
            (b.max == null || px(y) <= b.max + 0.5)
          );
        };
        return b.eins ? L.some(g) : L.every(g);
      }).filter(x => x != null);
      return ok.length > 0 && (b.alle ? ok.length == S.length && ok.every(Boolean) : ok.some(Boolean));
    }
    if (b.raster) {
      return S.some(x => {
        const X = MD["1000|" + x];
        return (
          X?.body &&
          [...X.body.querySelectorAll("*")].some(e => {
            const g = X.defaultView.getComputedStyle(e);
            return (
              /grid/.test(g.display) && e.children.length > 1 && g.gridTemplateColumns.split(" ").length > 1
            );
          })
        );
      });
    }
    if (b.regel) {
      const w = x =>
        x
          .replace(/\s*([,>+~])\s*/g, "$1")
          .replace(/\s+/g, " ")
          .trim();
      return P.filter(d => istCss(d.n)).some(d =>
        K.lexCss(d.t).R.some(
          r =>
            (b.muster
              ? new RegExp(b.regel).test(r.sel)
              : r.sel.split(",").some(t => w(t) == w(b.regel)) || w(r.sel) == w(b.regel)) &&
            (!b.media || /max-width|min-width/.test(r.at)) &&
            []
              .concat(b.eig || [])
              .every(e =>
                r.D.some(
                  y =>
                    y.n.toLowerCase() == e &&
                    y.w &&
                    (b.wert == null || new RegExp(b.wert, "i").test(y.w)) &&
                    CSS.supports(y.n, y.w.replace(/!\s*important/i, "")),
                ),
              ) &&
            (b.min == null || r.D.length >= b.min),
        ),
      );
    }
    if (b.code) {
      const r = new RegExp(b.code, b.gross ? "" : "i");
      const L = P.filter(d => d.t != null && (b.seite ? d.n == b.seite : b.css ? istCss(d.n) : istHtml(d.n)));
      return b.alle ? L.length > 0 && L.every(d => r.test(d.t)) : L.some(d => r.test(d.t));
    }
    if (b.gibt) {
      const r = typeof b.gibt == "string" && /[\\^$*]/.test(b.gibt) ? new RegExp(b.gibt, "i") : null;
      return P.filter(d => (r ? r.test(d.n) : d.n == b.gibt)).length >= (b.n || 1);
    }
    if (b.link) {
      return S.some(x =>
        [...K.dok(datei(x)).querySelectorAll("a[href]")].some(a => K.pfad(x, a.getAttribute("href")) == b.link),
      );
    }
    if (b.verlinkt) {
      const H = html();
      const da = new Set([erste(P)]);
      for (const x of da) {
        K.dok(datei(x))
          .querySelectorAll("a[href]")
          .forEach(a => {
            const h = a.getAttribute("href");
            if (K.extern(h) || K.besonders(h) || h[0] == "#") return;
            const z = K.pfad(x, h);
            if (H.includes(z)) da.add(z);
          });
      }
      return H.length >= (b.n || 2) && H.every(x => da.has(x));
    }
    if (b.bild) {
      return (
        S.flatMap(x =>
          [...K.dok(datei(x)).querySelectorAll("img[src][alt]")].filter(
            i =>
              i.alt.trim().length >= (b.alt || 8) &&
              istBild(i.getAttribute("src")) &&
              datei(K.pfad(x, i.getAttribute("src")) || ""),
          ),
        ).length >= (b.n || 1)
      );
    }
    if (b.verschieden) {
      const T = D0.map(X => X.querySelector(b.verschieden)?.textContent.trim());
      return T.length >= (b.n || 2) && T.every(Boolean) && new Set(T).size == T.length;
    }
    if (b.label) {
      return (
        D0.flatMap(X => [...X.querySelectorAll(b.label)]).filter(
          e => e.labels?.length && e.labels[0].textContent.trim().length > 1,
        ).length >= (b.n || 1)
      );
    }
    if (b.passt) {
      return (
        S.length > 0 &&
        S.every(x => {
          const X = MD[b.passt + "|" + x];
          return X?.scrollingElement && X.scrollingElement.scrollWidth <= b.passt + 2;
        })
      );
    }
    if (b.test) {
      return b.test == "alles"
        ? TEST.length > 0 && TEST.every(t => t.ok !== false)
        : b.punkte
          ? TEST.filter(t => t.ok).length >= b.punkte
          : TEST.find(t => t.k == b.test)?.ok === true;
    }
    if (b.sauber) {
      return P.every(
        d => d.t == null || (b.seite && d.n != b.seite) || !K.pruefe(d, P).some(f => f.l == "fehler"),
      );
    }
    if (b.fertig) return !P.some(d => d.t != null && K.pruefe(d, P).length);
    return false;
  }

  const tatOk = (b, s) =>
    [].concat(b.tat).some(t => s.taten.filter(x => x == t || x.startsWith(t + ":")).length >= (b.n || 1));

  const TATEN = {
    speichern: "Das Projekt ist gespeichert.",
    oeffnen: "Dein Projekt ist geöffnet.",
    absenden: "Du hast das Formular abgeschickt.",
    vorlesen: "Du hast dir die Seite vorlesen lassen.",
    fehler: "Du hast einen Fehler eingebaut.",
    medium: "Eine Datei ist dazugekommen.",
    testen: "Du hast die Seite getestet.",
  };

  function satz(b) {
    if (b.m) return b.m;
    const e = x => c(/^[a-z]+[1-6]?$/.test(x) ? `<${x}>` : x);
    if (b.sauber) {
      return (
        "Der Prüfer findet keinen Fehler mehr." +
        (P.find(d => d.t != null && K.pruefe(d, P).some(f => f.l == "fehler"))
          ? ` Schau in ${c(P.find(d => d.t != null && K.pruefe(d, P).some(f => f.l == "fehler")).n)}.`
          : "")
      );
    }
    if (b.tat) {
      const t = [].concat(b.tat)[0];
      const [a, x] = t.split(":");
      return (
        TATEN[a] ||
        (a == "geraet"
          ? `Du hast dir die Seite auf dem ${GERAETE[x]?.[2] || "Gerät"} angesehen.`
          : a == "seite"
            ? `Du bist in der Vorschau${x ? " auf " + c(x) : " mit einem Link auf eine andere Seite"} gegangen.`
            : a == "lupe"
              ? "Du hast in der Vorschau etwas mit der Lupe angeklickt."
              : a == "neu"
                ? "Du hast eine neue Datei angelegt."
                : "Du hast den Schritt ausgeführt.")
      );
    }
    if (b.el) {
      return (
        (b.n > 1 ? `Mindestens ${b.n}-mal ` : "") +
        e(b.el) +
        (b.seite ? ` in ${c(b.seite)}` : b.alle ? " auf jeder Seite" : "") +
        (typeof b.text == "number" ? " mit Text" : "") +
        " ist da."
      );
    }
    if (b.stil) return `${c(b.eig)} bei ${e(b.stil)} ist eingestellt.`;
    if (b.regel) {
      return `Die Regel für ${c(b.regel)} legt ${
        []
          .concat(b.eig || [])
          .map(c)
          .join(" und ") || "etwas"
      } fest.`;
    }
    if (b.gibt) {
      return b.n > 1
        ? `Es gibt mindestens ${b.n} solche Dateien.`
        : `Die Datei ${c(b.gibt.replace(/[\\^$]/g, ""))} ist da.`;
    }
    if (b.link) return `Ein Link${b.seite ? ` in ${c(b.seite)}` : ""} führt zu ${c(b.link)}.`;
    if (b.verlinkt) return "Alle Seiten sind über Links zu erreichen.";
    if (b.bild) {
      return (
        (b.n > 1 ? b.n + " Bilder haben" : "Ein Bild hat") +
        " einen guten Alternativtext und eine passende Datei."
      );
    }
    if (b.verschieden) return `${e(b.verschieden)} ist auf jeder Seite anders.`;
    if (b.label) return "Die Felder haben eine Beschriftung.";
    if (b.raster) return "In einem Raster liegen mindestens zwei Elemente nebeneinander.";
    if (b.passt) return "Die Seite passt ohne seitliches Scrollen auf das Handy.";
    if (b.oder) return b.oder.map(satz).join(" oder ");
    if (b.test) {
      const t = TEST.find(t => t.k == b.test);
      return t
        ? t.t
        : b.test == "alles"
          ? "Im Seitentest ist alles grün."
          : `Mindestens ${b.punkte} Punkte im Seitentest.`;
    }
    return "Der Auftrag ist noch nicht ganz erfüllt.";
  }

  /* ---------- Seitentest: zwölf Punkte für eine gute Webseite ---------- */
  const hell = ([r, g, b]) => {
    const f = x => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };

  const kontrast = (a, b) => {
    const [x, y] = [hell(a), hell(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };

  const rgba = t => {
    const z = t.match(/[\d.]+/g)?.map(Number) || [0, 0, 0, 0];
    return [z[0], z[1], z[2], z[3] ?? 1];
  };

  // Schwächster Kontrast zwischen Schrift und Hintergrund auf einer Seite
  function schwaechster(X) {
    let s = null;
    const w = X.createTreeWalker(X.body, NodeFilter.SHOW_TEXT);
    let k;
    while ((k = w.nextNode())) {
      const t = k.textContent.trim();
      if (!t) continue;
      const e = k.parentElement;
      if (!e || /^(STYLE|SCRIPT|OPTION)$/.test(e.tagName) || !e.getClientRects().length) continue;
      const st = X.defaultView.getComputedStyle(e);
      if (st.visibility == "hidden") continue;
      let g = null;
      let p = e;
      while (p) {
        const q = X.defaultView.getComputedStyle(p);
        if (q.backgroundImage != "none") {
          g = "bild";
          break;
        }
        const f = rgba(q.backgroundColor);
        if (f[3] > 0.98) {
          g = f;
          break;
        }
        if (f[3] > 0) {
          g = "bild";
          break;
        }
        p = p.parentElement;
      }
      if (g == "bild") continue;
      const v = kontrast(rgba(st.color), g || [255, 255, 255]);
      const gr = px(st.fontSize);
      const soll = gr >= 24 || (gr >= 18.66 && +st.fontWeight >= 700) ? 3 : 4.5;
      if (v < soll && (!s || v / soll < s.v / s.soll)) {
        s = { v, soll, t: t.slice(0, 30), z: e.closest("[data-z]")?.dataset.z };
      }
    }
    return s;
  }

  async function testen() {
    const H = html();
    const T = [];
    const dazu = (k, t, ok, mehr, sprung) => T.push({ k, t, ok, mehr: mehr || "", sprung });
    const X = H.map(x => [x, K.dok(datei(x))]);
    const finde = f => {
      for (const [x, y] of X) {
        const r = f(y, x);
        if (r) return [x, r];
      }
      return null;
    };
    const ff = P.filter(d => d.t != null)
      .map(d => [d, K.pruefe(d, P).find(f => f.l == "fehler")])
      .find(x => x[1]);
    dazu(
      "fehler",
      "Der Code hat keine Fehler.",
      !ff,
      ff && `${c(ff[0].n)}, Zeile ${K.zeile(ff[0].t, ff[1].i)}: ${ff[1].t}`,
      ff && [ff[0].n, ff[1].i, ff[1].e],
    );
    let r = finde(y => !y.title.trim() && "x");
    let t2 = X.map(([, y]) => y.title.trim());
    let dop = t2.length > 1 && new Set(t2).size < t2.length;
    dazu(
      "titel",
      "Jede Seite hat einen eigenen Titel.",
      !r && !dop,
      r ? `In ${c(r[0])} fehlt der Titel.` : dop ? "Zwei Seiten haben denselben Titel." : "",
    );
    r = finde(
      (y, x) =>
        (!/<!doctype html>/i.test(datei(x).t) && c("<!DOCTYPE html>")) ||
        (!y.documentElement.lang && c('lang="de"')) ||
        (!y.querySelector("meta[charset]") && c('<meta charset="utf-8">')),
    );
    dazu("geruest", "Das Grundgerüst ist vollständig.", !r, r && `In ${c(r[0])} fehlt ${r[1]}.`);
    r = finde(y => {
      const L = [...y.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(e => +e.localName[1]);
      if (L.filter(x => x == 1).length != 1) {
        return `${c("<h1>")} kommt ${L.filter(x => x == 1).length}-mal vor.`;
      }
      for (let i = 1; i < L.length; i++) {
        if (L[i] > L[i - 1] + 1) {
          return `Nach ${c("<h" + L[i - 1] + ">")} kommt gleich ${c("<h" + L[i] + ">")}.`;
        }
      }
    });
    dazu(
      "ueberschriften",
      "Jede Seite hat genau eine h1, danach geht es Ebene für Ebene weiter.",
      !r,
      r && `${c(r[0])}: ${r[1]}`,
    );
    const bi = X.flatMap(([x, y]) => [...y.images].map(i => [x, i]));
    r = bi.find(
      ([, i]) =>
        !i.hasAttribute("alt") ||
        /^(bild|foto|image|img)\d*$|\.(jpe?g|png|gif|svg|webp)$/i.test(i.alt.trim()),
    );
    dazu(
      "alt",
      "Alle Bilder haben einen Alternativtext.",
      bi.length ? !r : null,
      r
        ? `${c(r[0])}: ${c(r[1].getAttribute("src") || "Bild")}`
        : bi.length
          ? ""
          : "Auf deinen Seiten gibt es noch kein Bild.",
    );
    r = null;
    for (const [x, y] of X) {
      for (const e of y.querySelectorAll("a[href],img[src],audio[src],video[src],source[src],link[href]")) {
        const a = e.getAttribute("href") ?? e.getAttribute("src");
        if (!a.trim() || (K.extern(a) && e.localName == "a") || K.besonders(a)) continue;
        if (a[0] == "#") {
          if (a.length > 1 && a != "#top" && !y.getElementById(a.slice(1))) r = [x, a];
          continue;
        }
        if (K.extern(a) || !datei(K.pfad(x, a) || "")) r = [x, a];
        if (r) break;
      }
      if (r) break;
    }
    dazu(
      "wege",
      "Alle Links und Bilder führen zum Ziel.",
      !r,
      r && `${c(r[0])}: ${c(r[1])} führt ins Leere.`,
    );
    dazu(
      "erreichbar",
      "Jede Seite ist über Links erreichbar.",
      H.length > 1 ? pruefe({ verlinkt: true }, { taten: [] }) : false,
      H.length > 1 ? "" : "Deine Webseite hat erst eine Seite.",
    );
    r = finde(y => ![...y.querySelectorAll("link[rel=stylesheet]")].length && "x");
    dazu("stil", "Alle Seiten benutzen eine Stilvorlage (CSS-Datei).", !r, r && `${c(r[0])} hat keine.`);
    const G = await Promise.all(H.map(async x => [x, await messe(x, 1000), await messe(x, 375)]));
    r = null;
    for (const [x, y] of G) {
      const s = y?.body && schwaechster(y);
      if (s && (!r || s.v / s.soll < r[1].v / r[1].soll)) r = [x, s];
    }
    dazu(
      "kontrast",
      "Die Schrift hebt sich gut vom Hintergrund ab.",
      !r,
      r &&
        `${c(r[0])}: „${sauber(r[1].t)}“ hat nur einen Kontrast von ${r[1].v.toFixed(1).replace(".", ",")} : 1. Nötig sind ${String(r[1].soll).replace(".", ",")} : 1.`,
      r && r[1].z && [r[0], +r[1].z],
    );
    r = G.find(([x, , m]) => !K.dok(datei(x)).querySelector("meta[name=viewport]"))?.[0];
    let q0 = null;
    if (!r) q0 = G.find(([, , m]) => m?.scrollingElement?.scrollWidth > 377);
    dazu(
      "handy",
      "Alle Seiten passen auf das Handy.",
      !r && !q0,
      r
        ? `In ${c(r)} fehlt ${c('<meta name="viewport" …>')}.`
        : q0
          ? `${c(q0[0])} ist zu breit. Man muss seitlich scrollen.`
          : "",
    );
    const fe = X.flatMap(([x, y]) =>
      [...y.querySelectorAll("input,select,textarea")]
        .filter(e => !/^(hidden|submit|button|reset|image)$/.test(e.type))
        .map(e => [x, e]),
    );
    r = fe.find(([, e]) => !(e.labels?.length || e.closest("label") || e.getAttribute("aria-label")));
    dazu(
      "label",
      "Alle Eingabefelder sind beschriftet.",
      fe.length ? !r : null,
      r
        ? `In ${c(r[0])} fehlt ein ${c("<label>")}.`
        : fe.length
          ? ""
          : "Auf deinen Seiten gibt es kein Formular.",
    );
    const me = P.filter(d => d.b).sort((a, b) => b.b.size - a.b.size)[0];
    const mb = P.filter(d => istBild(d.n)).sort((a, b) => (b.b?.size || 0) - (a.b?.size || 0))[0];
    dazu(
      "groesse",
      "Die Bilder sind klein genug, um schnell zu laden.",
      mb ? mb.b.size <= 6e5 : null,
      mb && mb.b.size > 6e5
        ? `${c(mb.n)} hat ${groesse(mb.b.size)}.`
        : mb
          ? ""
          : "Du hast noch keine Bilder.",
    );
    return T;
  }

  async function seitentest() {
    TEST = await testen();
    const gut = TEST.filter(t => t.ok).length;
    const nun = TEST.filter(t => t.ok != null).length;
    const stufe = t => (t.ok === false ? 0 : t.ok ? 1 : 2);
    const e = mach(
      `<ul class="wb-test">${TEST.map((t, i) => [t, i])
        .sort((x, y) => stufe(x[0]) - stufe(y[0]))
        .map(
          ([t, i]) =>
            `<li class="${t.ok == null ? "egal" : t.ok ? "ja" : "nein"}"><span>${t.t}${t.mehr ? `<small>${t.mehr}</small>` : ""}</span>${t.sprung ? `<button type="button" class="wk mit" data-i="${i}"><span>Zeigen</span></button>` : ""}</li>`,
        )
        .join("")}</ul>`,
    );
    const d = W.dialog({
      titel: gut == nun ? "Alles bestanden!" : `${gut} von ${nun} Punkten geschafft`,
      inhalt: [e],
      knoepfe: [["Schließen", null, true]],
    });
    d.classList.add("breit");
    e.querySelectorAll("[data-i]").forEach(
      b =>
        (b.onclick = () => {
          const s = TEST[b.dataset.i].sprung;
          d.close();
          springe(...s);
        }),
    );
    WERKSTATT.tat("testen");
    bewerte("test");
  }

  /* ---------- Nachschlagen ---------- */
  function spickzettel(css) {
    const T = (css ? CSSTEILE : HTMLTEILE).filter(t => t[3] <= STUFE);
    const e = mach(
      `<div class="wb-spick"><div class="wahl2" role="group" aria-label="Sprache"><button type="button" aria-pressed="${!css}">HTML</button><button type="button" aria-pressed="${!!css}"${STUFE < 9 ? " disabled" : ""}>CSS</button></div><table>${T.map(t => `<tr><td><pre>${sauber(t[2].replace("$", "…"))}</pre></td><td><b>${t[1]}</b>${t[4] ? "<br>" + sauber(t[4]) : K.EIGENSCHAFTEN[t[0]]?.[1] ? "<br>zum Beispiel " + K.EIGENSCHAFTEN[t[0]][1].slice(0, 2).map(c).join(" oder ") : ""}</td></tr>`).join("")}</table></div>`,
    );
    const d = W.dialog({ titel: "Spickzettel", inhalt: [e], knoepfe: [["Schließen", null, true]] });
    d.classList.add("breit");
    const [h, s] = e.querySelectorAll(".wahl2 button");
    h.onclick = () => {
      d.close();
      spickzettel(false);
    };
    s.onclick = () => {
      d.close();
      spickzettel(true);
    };
  }

  const tastenhilfe = () =>
    W.dialog({
      titel: "Tasten",
      inhalt: `<table class="wb-tast">${[
        ["Strg + S", "Projekt speichern"],
        ["Strg + Z", "rückgängig"],
        ["Strg + Y", "wiederholen"],
        ["Tab", "einrücken oder Vorschlag übernehmen"],
        ["Umschalt + Tab", "Einrückung verkleinern"],
        ["Strg + Umschalt + 7", "Zeile in einen Kommentar verwandeln"],
        ["Esc, dann Tab", "den Editor mit der Tastatur verlassen"],
        ["AltGr + <", "das Zeichen |"],
        ["AltGr + 7 und AltGr + 0", "die Klammern { und }"],
      ]
        .map(([a, b]) => `<tr><td><kbd>${a}</kbd></td><td>${b}</td></tr>`)
        .join("")}</table>`,
      knoepfe: [["Schließen", null, true]],
    });

  /* ---------- Aufbau des Fensters ---------- */
  let grad = 15;

  function bau(w) {
    W = w;
    W.tasten.remove();
    W.ziel.remove();
    W.opt.remove();
    W.reiter.remove();
    W.tafel.remove();
    W.werkzeuge.classList.add("wb-links");
    W.werkzeuge.setAttribute("aria-label", "Dateien und Bausteine");
    W.werkzeuge.innerHTML =
      '<section class="wb-dateien"><div class="wb-kopf"><h3>Dateien</h3></div><ul></ul></section><section class="wb-bausteine"><div class="wb-kopf"><h3>Bausteine</h3></div><div class="wb-liste"></div></section>';
    const dk = q(".wb-dateien .wb-kopf");
    const b1 = knopf({ k: "neu-seite", s: "plus", name: "Neue Seite" });
    const b2 = knopf({ k: "neu-bild", s: "fbild", name: "Bild, Ton oder Video hinzufügen" });
    b1.onclick = () => neueDatei();
    b2.onclick = medienWahl;
    const b3 = mach(
      '<button type="button" class="wk wb-zu" aria-label="Schließen" title="Schließen">✕</button>',
    );
    b3.onclick = () => W.e.classList.remove("links-auf");
    dk.append(b1, b2, b3);
    W.buehne.innerHTML = `<div class="ed-kopf"><button type="button" class="wk mit ed-links" data-k="links"><span>Dateien</span></button><b class="ed-name"></b><button type="button" class="wk mit ed-farbe" data-k="farbe" hidden><i></i><span>Farbe ändern</span></button><div class="ed-rechts"></div></div>
  <div class="ed-rolle"><div class="ed-blatt"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Code" data-k="code"></textarea></div></div><ul class="ed-vor" role="listbox" hidden></ul><div class="ed-zeichen" aria-label="Zeichen einfügen"></div><div class="ed-pruefer" role="status"></div>`;
    ta = q("textarea");
    pre = q(".ed-blatt pre");
    rolle = q(".ed-rolle");
    const kl = mach(
      '<button type="button" class="wk" data-k="kleiner" aria-label="Schrift kleiner" title="Schrift kleiner"><small>A</small></button>',
    );
    const gr = mach(
      '<button type="button" class="wk" data-k="groesser" aria-label="Schrift größer" title="Schrift größer">A</button>',
    );
    const du = knopf({ k: "dunkel", s: "mond", name: "Dunkler Editor" });
    const zoom = x => {
      grad = Math.min(26, Math.max(11, grad + x));
      W.e.style.setProperty("--grad", grad + "px");
    };
    zoom(0);
    kl.onclick = () => zoom(-1);
    gr.onclick = () => zoom(1);
    du.onclick = () => du.setAttribute("aria-pressed", W.e.classList.toggle("dunkel"));
    q(".ed-rechts").append(kl, gr, du);
    q(".ed-links").onclick = () => W.e.classList.toggle("links-auf");
    W.buehne.addEventListener("pointerdown", e => {
      if (W.e.classList.contains("links-auf") && !e.target.closest(".ed-links")) {
        e.preventDefault();
        W.e.classList.remove("links-auf");
      }
    });
    q(".ed-farbe").onclick = farbAuf;
    for (const z of ["<", ">", "/", "=", '"', "{", "}", ":", ";", "#", "."]) {
      const b = mach(`<button type="button" tabindex="-1">${sauber(z)}</button>`);
      b.onpointerdown = e => e.preventDefault();
      b.onclick = () => {
        const a = ta.selectionStart;
        ta.value = ta.value.slice(0, a) + z + ta.value.slice(ta.selectionEnd);
        ta.setSelectionRange(a + 1, a + 1);
        ergaenze(z);
        geaendert();
        ta.focus({ preventScroll: true });
        vorschlaege();
      };
      q(".ed-zeichen").append(b);
    }
    // Vorschau
    const s = q(".ws-seite");
    s.setAttribute("aria-label", "Vorschau");
    s.innerHTML = `<div class="br-kopf"><div class="br-tabs" role="tablist"><button type="button" role="tab" class="br-tab" aria-selected="true" data-k="tab-seite"><i class="br-icon"></i><span class="br-titel"></span></button><button type="button" role="tab" class="br-ziel" aria-selected="false" data-k="ziel" hidden>So soll es aussehen</button></div><button type="button" class="wk mit br-code" data-k="zum-code"><span>Zum Code</span></button></div>
  <div class="br-zeile"></div><div class="br-schirm"><div class="br-rahmen"><iframe sandbox="allow-same-origin allow-scripts allow-forms" title="Vorschau"></iframe><iframe sandbox="allow-same-origin allow-scripts allow-forms" title="Vorschau"></iframe><div class="br-lupe" hidden><b></b></div></div><div class="br-vorlesen" hidden></div><div class="br-info" role="status" hidden></div></div>`;
    schirm = q(".br-schirm");
    [A, B] = s.querySelectorAll("iframe");
    const z = q(".br-zeile");
    const kn = (k, sy, name, tu) => {
      const b = knopf({ k, s: sy, name });
      b.onclick = () => tu(b);
      z.append(b);
      return b;
    };
    kn("v-zurueck", "rueck", "Zurück zur vorigen Seite", () => {
      const x = verlauf.pop();
      if (x) gehe(x, true);
    });
    z.append(mach('<span class="br-adresse"></span>'));
    const g = mach('<div class="wahl2 br-geraete" role="group" aria-label="Bildschirmgröße"></div>');
    for (const k in GERAETE) {
      const b = mach(
        `<button type="button" aria-pressed="false" data-k="g-${k}" title="${GERAETE[k][2]}: ${GERAETE[k][0]} Pixel breit" aria-label="${GERAETE[k][2]}">${sym(k)}</button>`,
      );
      b.onclick = () => {
        geraet = geraet == k ? "" : k;
        g.querySelectorAll("button").forEach(x =>
          x.setAttribute("aria-pressed", x.dataset.k == "g-" + geraet),
        );
        messen();
        WERKSTATT.tat("geraet:" + (geraet || "frei"));
      };
      g.append(b);
    }
    z.append(g);
    kn("lupe", "lupe", "Lupe: Element im Code zeigen", b => {
      lupe = !lupe;
      b.setAttribute("aria-pressed", lupe);
      W.e.classList.toggle("lupt", lupe);
      lupeWeg();
      if (lupe) W.melde("Klicke in der Vorschau auf ein Element. Du siehst dann seinen Code.");
    });
    kn("vorlesen", "ohr", "Vorlesen: So hört sich die Seite an", () => {
      vorlesenAn = !vorlesenAn;
      zeigVorlesen();
      if (vorlesenAn) WERKSTATT.tat("vorlesen");
    });
    kn("gross", "gross", "Große Vorschau", b => {
      b.setAttribute("aria-pressed", W.e.classList.toggle("vorschau-gross"));
      messen();
    });
    s.append(mach('<p class="br-breite" aria-hidden="true"></p>'));
    W.e.append(mach('<div class="wb-messen" aria-hidden="true" inert></div>'));
    q(".br-tab").onclick = () => zeigModus("seite");
    q(".br-ziel").onclick = () => {
      zeigModus("ziel");
      WERKSTATT.tat("ziel");
    };
    q(".br-code").onclick = () => W.e.classList.remove("zeigt-seite");
    const vs = mach(
      '<button type="button" class="wk mit ed-seite" data-k="zur-vorschau"><span>Vorschau</span></button>',
    );
    vs.onclick = () => {
      W.e.classList.add("zeigt-seite");
      messen();
    };
    q(".ed-rechts").append(vs);
    new ResizeObserver(() => {
      const b = W.e.clientWidth;
      W.e.classList.toggle("schmal", b <= 900);
      messen();
    }).observe(schirm);
    // Menüs
    W.neuesMenue("Datei", () => [
      ["Öffnen …", "Strg O", oeffnen, "d-oeffnen"],
      ["Speichern …", "Strg S", speichern, "d-speichern"],
      "-",
      ["Neue Seite …", "", () => neueDatei(), "d-seite"],
      ["Neue Stilvorlage (CSS) …", "", () => neueDatei("css"), "d-css"],
      ...(p0.pruefung ? [] : [["Bild, Ton oder Video hinzufügen …", "", medienWahl, "d-medien"]]),
      "-",
      ...(p0.ersatz
        ? [
            [
              "Beispiel-Webseite laden",
              "",
              () =>
                frage("Die Beispiel-Webseite ersetzt dein Projekt.", async () => {
                  ersetze(await ausVorlage(p0.ersatz));
                  WERKSTATT.tat("oeffnen");
                  W.melde("Das ist eine Beispiel-Webseite. Damit kannst du weiterarbeiten.");
                }),
              "d-ersatz",
            ],
          ]
        : []),
      [
        "Von vorne anfangen",
        "",
        () => frage("Du beginnst wieder mit dem ersten Stand.", WERKSTATT.neuAnfangen),
        "d-neu",
      ],
    ]);
    W.neuesMenue("Bearbeiten", () => [
      ["Rückgängig", "Strg Z", D.vn ? () => schritt(-1) : null, "b-zurueck"],
      ["Wiederholen", "Strg Y", D.vn < D.v.length - 1 ? () => schritt(1) : null, "b-wieder"],
      "-",
      ["Code einrücken", "", aufraeumen, "b-ordnen"],
      ["Kommentar an oder aus", "", kommentar, "b-kommentar"],
    ]);
    W.neuesMenue("Testen", () => [
      ["Seite testen", "", seitentest, "t-test"],
      ["Seite vorlesen", "", () => q("[data-k=vorlesen]").click(), "t-vorlesen"],
    ]);
    W.neuesMenue("Hilfe", () => [
      ...(p0.pruefung ? [] : [["Spickzettel", "", () => spickzettel(istCss(D.n)), "h-spick"]]),
      ["Tasten", "", tastenhilfe, "h-tasten"],
    ]);
    const r1 = knopf({ k: "zurueck", s: "rueck", name: "Rückgängig", taste: "Strg + Z" });
    const r2 = knopf({ k: "wieder", s: "vor", name: "Wiederholen", taste: "Strg + Y" });
    r1.onclick = () => schritt(-1);
    r2.onclick = () => schritt(1);
    W.menue.append(r1, r2);
    // Tippen
    ta.addEventListener("input", e => {
      if (e.inputType == "insertText" && e.data?.length == 1 && !e.isComposing) ergaenze(e.data);
      geaendert(
        /^(insertText|deleteContentBackward|insertCompositionText)$/.test(e.inputType || "")
          ? "tippen"
          : "einf",
      );
      if (/^(insertText|deleteContentBackward|insertCompositionText)$/.test(e.inputType || "")) {
        vorschlaege();
      } else {
        vZu();
      }
    });
    ta.addEventListener("beforeinput", e => {
      if (e.inputType == "insertLineBreak" || e.inputType == "insertParagraph") {
        e.preventDefault();
        neueZeile();
      }
      if (e.inputType == "historyUndo") {
        e.preventDefault();
        schritt(-1);
      }
      if (e.inputType == "historyRedo") {
        e.preventDefault();
        schritt(1);
      }
    });
    ta.addEventListener("keydown", e => {
      const strg = (e.ctrlKey || e.metaKey) && !e.altKey;
      if (vor && !strg) {
        if (e.key == "ArrowDown" || e.key == "ArrowUp") {
          e.preventDefault();
          vor.n = (vor.n + (e.key == "ArrowDown" ? 1 : -1) + vor.L.length) % vor.L.length;
          zeigVor();
          return;
        }
        if (e.key == "Tab" || (e.key == "Enter" && (vor.n > 0 || !vor.leise))) {
          e.preventDefault();
          nimm();
          return;
        }
        if (e.key == "Escape") {
          e.stopPropagation();
          vZu();
          return;
        }
        if (/^(Arrow|Home|End|Page)/.test(e.key)) vZu();
      }
      if (e.key == "Escape") {
        tabFrei = true;
        farbZu();
        return;
      }
      if (e.key == "Tab") {
        if (tabFrei) {
          tabFrei = false;
          return;
        }
        e.preventDefault();
        return einrueck(e.shiftKey);
      }
      if (e.key != "Shift") tabFrei = false;
      if (strg && (e.key == "/" || (e.shiftKey && e.code == "Digit7"))) {
        e.preventDefault();
        return kommentar();
      }
      if (strg) befehl(e);
    });
    document.addEventListener("selectionchange", () => {
      if (document.activeElement == ta && W.e.isConnected) {
        paar();
        if (vor && ta.selectionStart != vor.bis && ta.selectionStart < vor.von) vZu();
      }
    });
    ta.addEventListener("pointerdown", () => {
      vZu();
    });
    ta.addEventListener("blur", () =>
      setTimeout(() => {
        if (document.activeElement != ta) vZu();
      }, 150),
    );
    // Dateien in das Fenster ziehen
    W.e.addEventListener("dragover", e => {
      if ([...e.dataTransfer.types].includes("Files")) e.preventDefault();
    });
    W.e.addEventListener("drop", e => {
      const L = [...e.dataTransfer.files];
      if (!L.length) return;
      e.preventDefault();
      if (L.some(f => /\.(zip|html?|css)$/i.test(f.name))) {
        frage("Das neue Projekt ersetzt das alte.", () => lade(L));
      } else if (!p0.pruefung) {
        medienDazu(L);
      }
    });
    aktAuftrag = () => {
      const p = WERKSTATT.p();
      return p?.auftraege?.[p.stand?.n ?? 0];
    };
  }

  function befehl(e) {
    const k = e.key.toLowerCase();
    if (k == "z") {
      e.preventDefault();
      schritt(e.shiftKey ? 1 : -1);
    } else if (k == "y") {
      e.preventDefault();
      schritt(1);
    } else if (k == "s") {
      e.preventDefault();
      speichern();
    } else if (k == "o") {
      e.preventDefault();
      oeffnen();
    }
  }

  return WERKSTATT.programm({
    art: "web",
    titel: "Webwerkstatt",
    bau,
    async neu(start, p) {
      const L = p?.projekt ? await p.projekt() : await ausVorlage(start || "geruest");
      return { P: L, offen: erste(L), seite: erste(L), name: "" };
    },
    async oeffne(f, p) {
      F = f;
      P = F.P;
      p0 = p;
      D = null;
      W.e.classList.toggle("pruefung", !!p.pruefung);
      titel();
      clearInterval(uhr.merk);
      if (p.pruefung) uhr.merk = setInterval(erinnern, 2e4);
      STUFE = p.stufe || 99;
      AUTO = p.auto !== false;
      teilArt = "";
      F.geladen = false;
      seite = datei(F.seite) ? F.seite : erste(P);
      verlauf = [];
      modus = "seite";
      W.e.classList.remove("ist-ziel", "links-auf", "zeigt-seite", "vorschau-gross", "lupt");
      q("[data-k=gross]").setAttribute("aria-pressed", false);
      lupe = false;
      q("[data-k=lupe]").setAttribute("aria-pressed", false);
      vorlesenAn = false;
      zeigVorlesen();
      q(".br-info").hidden = true;
      geraet = p.geraet || "";
      q(".br-geraete")
        .querySelectorAll("button")
        .forEach(x => x.setAttribute("aria-pressed", x.dataset.k == "g-" + geraet));
      pruefAuf = false;
      oeffneDatei(p.zeig && datei(p.zeig) && !F.war ? p.zeig : F.offen || erste(P));
      F.war = true;
      vorschau(true);
      setTimeout(() => {
        if (WERKSTATT.p() == p) bewerte("start");
      }, 500);
    },
    schliesse() {
      Object.values(uhr).forEach(clearTimeout);
      farbZu();
      vZu();
      if (D) {
        const o = D.v[D.vn];
        o.a = ta.selectionStart;
        o.e = ta.selectionEnd;
        D.roll = rolle.scrollTop;
      }
      gemessen.clear();
      q(".wb-messen").replaceChildren();
      lauf++;
    },
    auftragBeginnt(a) {
      MD = {};
      if (a?.datei && datei(a.datei)) oeffneDatei(a.datei);
      setTimeout(() => {
        if (W.e.isConnected) {
          ta.focus({ preventScroll: true });
          bewerte("start");
        }
      }, 60);
    },
    async zeigZiel(z) {
      const b = q(".br-ziel");
      b.hidden = !z;
      if (!z) {
        if (modus == "ziel") zeigModus("seite");
        return;
      }
      if (z == "pruefung") {
        if (zielP?.von == p0.zielbild) return;
        zielName = z;
        zielP = [
          text(
            "index.html",
            '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>So soll es aussehen</title><style>body{margin:0;background:#c9d2d8}img{display:block;width:100%}</style></head><body><img src="ziel.png" alt="So soll die Seite am Ende aussehen"></body></html>',
          ),
          medium("ziel.png", p0.zielbild),
        ];
        zielP.von = p0.zielbild;
        F.zielSeite = "index.html";
        if (modus == "ziel") vorschau(true);
        return;
      }
      if (z == zielName) return;
      zielName = z;
      const [v, s] = z.split("/");
      zielP = await ausVorlage(v);
      F.zielSeite = s || erste(zielP);
      if (modus == "ziel") vorschau(true);
    },
    // Eigene Leiste für den Leistungsnachweis: ohne Tipps und ohne Rückmeldung, ob etwas stimmt
    leiste(el, p, s) {
      if (!p.pruefung) return false;
      const L = p.auftraege;
      const letzte = s.n == L.length - 1;
      const pfeil = d => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg>`;
      el.classList.remove("geloest");
      el.innerHTML = `<button type="button" class="zr" aria-label="Vorige Aufgabe"${s.n ? "" : " disabled"}>${pfeil("M20 6L10 16l10 10")}</button><p class="nr"><b>${s.n + 1}</b> von ${L.length}</p><p class="at" tabindex="-1"><span>${L[s.n].t}</span></p><div class="wreihe"><button type="button" class="wk mit al"><span>Alle Aufgaben</span></button>${p.pruefung.uebung && (letzte || p.pruefung.um) ? `<button type="button" class="wk mit aw"><span>Auswerten</span></button>` : ""}<button type="button" class="wk mit haupt we reif"><span>${letzte ? "Speichern" : "Weiter"}</span></button></div>`;
      const geh = n => {
        s.n = n;
        WERKSTATT.leiste();
        el.querySelector(".at").focus({ preventScroll: true });
      };
      el.querySelector(".zr").onclick = () => geh(s.n - 1);
      el.querySelector(".al").onclick = alleAufgaben;
      const aw = el.querySelector(".aw");
      if (aw) aw.onclick = auswerten;
      el.querySelector(".we").onclick = () => (letzte ? speichern() : geh(s.n + 1));
      return true;
    },
    fragZu,
    async wasFehlt(a, s) {
      await vorbereiten(a.p);
      pruefen();
      WERKSTATT.tat("code");
      return a.p.map(b => [satz(b), b.tat ? tatOk(b, s) : pruefe(b, s)]);
    },
    // Was blinken soll, muss zu sehen sein: auf schmalen Bildschirmen zuerst den richtigen Teil öffnen
    vorPuls(L) {
      const l = [].concat(L)[0] || "";
      if (!W.e.classList.contains("schmal")) return;
      W.e.classList.toggle("links-auf", /^(b-|f-|neu-)/.test(l));
      W.e.classList.toggle("zeigt-seite", /^(g-|lupe|vorlesen|gross|tab-|ziel|v-)/.test(l));
    },
    pruefe,
    taste(e) {
      if ((e.ctrlKey || e.metaKey) && !e.altKey) befehl(e);
    },
    reiter() {},
    innen: () => ({ P, D, F, seite, fehler, MD, TEST, A }),
    setze(x, t) {
      const d = datei(x);
      oeffneDatei(x);
      ta.value = t;
      geaendert("einf");
    },
    bauen,
    pruefe1: pruefe,
    messe,
    testen,
    vorlesen,
    alsZip,
    lade,
    satz,
    HTMLTEILE,
    CSSTEILE,
    kontrast,
  });
})();

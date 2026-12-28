/* Versteht HTML und CSS für die Webwerkstatt (web.js): Wörterbuch, Zerlegen in Bausteine, Farben im Editor
   und der Prüfer mit Hinweisen auf Deutsch.
   WEBCODE.lexHtml(text) und WEBCODE.lexCss(text) zerlegen den Code. WEBCODE.pruefe(datei, dateien) liefert
   Hinweise: {i, e: Stelle im Text, l: "fehler" oder "tipp", t: Text}.
   Ein Fehler ist falsch geschriebener Code. Ein Tipp ist erlaubter Code, der noch besser geht. */
const WEBCODE = (() => {
  /* ---------- Wörterbuch ---------- */
  const menge = t => new Set(t.split(" "));
  const ELEMENTE = menge(
    "a abbr address area article aside audio b base bdi bdo blockquote body br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe img input ins kbd label legend li link main map mark menu meta meter nav noscript object ol optgroup option output p picture pre progress q rp rt ruby s samp script search section select slot small source span strong style sub summary sup svg table tbody td template textarea tfoot th thead time title tr track u ul var video wbr",
  );
  const LEER = menge("area base br col embed hr img input link meta source track wbr"); // Elemente ohne End-Tag

  const ALT = {
    center: "text-align: center",
    font: "color, font-size und font-family",
    big: "font-size",
    marquee: "",
    strike: "text-decoration: line-through",
    tt: "font-family: monospace",
    blink: "",
  };

  const KOPF = menge("title meta link base style script noscript template");
  const BLOCK = menge(
    "address article aside blockquote details div dl fieldset figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre section table ul",
  );
  const NICHT_IN_SICH = menge(
    "h1 h2 h3 h4 h5 h6 p a title button td th tr option label strong em b i li figcaption caption",
  );

  const ELTERN = {
    li: ["ul", "ol", "menu"],
    tr: ["table", "thead", "tbody", "tfoot"],
    td: ["tr"],
    th: ["tr"],
    dt: ["dl", "div"],
    dd: ["dl", "div"],
    caption: ["table"],
    thead: ["table"],
    tbody: ["table"],
    tfoot: ["table"],
    figcaption: ["figure"],
    summary: ["details"],
    legend: ["fieldset"],
    option: ["select", "datalist", "optgroup"],
    source: ["audio", "video", "picture"],
    track: ["audio", "video"],
  };

  const KINDER = {
    ul: ["li"],
    ol: ["li"],
    tr: ["td", "th"],
    table: ["caption", "colgroup", "thead", "tbody", "tfoot", "tr"],
    thead: ["tr"],
    tbody: ["tr"],
    tfoot: ["tr"],
  };

  const GLOBAL = menge(
    "id class lang title style hidden dir tabindex role translate contenteditable draggable spellcheck accesskey autofocus",
  );
  const SCHALTER = menge(
    "controls loop muted autoplay required checked disabled readonly selected multiple open hidden default async defer novalidate reversed playsinline autofocus",
  );

  const ATTRIBUTE = Object.fromEntries(
    Object.entries({
      a: "href target rel download type hreflang",
      img: "src alt width height loading srcset sizes decoding",
      audio: "src controls loop muted autoplay preload",
      video: "src controls loop muted autoplay preload poster width height playsinline",
      source: "src type media srcset sizes width height",
      track: "src kind srclang label default",
      link: "rel href type media sizes as crossorigin",
      meta: "charset name content http-equiv property media",
      html: "xmlns",
      script: "src type async defer",
      style: "media",
      body: "",
      table: "",
      td: "colspan rowspan headers",
      th: "colspan rowspan headers scope",
      col: "span",
      colgroup: "span",
      ol: "start type reversed",
      li: "value",
      form: "action method autocomplete novalidate name enctype target",
      label: "for",
      input:
        "type name value placeholder required min max step maxlength minlength pattern checked disabled readonly autocomplete size list multiple accept inputmode",
      textarea: "name rows cols placeholder required maxlength minlength disabled readonly wrap",
      select: "name required multiple size disabled autocomplete",
      option: "value selected disabled label",
      optgroup: "label disabled",
      button: "type name value disabled",
      fieldset: "name disabled",
      output: "for name",
      meter: "value min max low high optimum",
      progress: "value max",
      details: "open name",
      time: "datetime",
      q: "cite",
      blockquote: "cite",
      iframe: "src width height allow loading",
      base: "href target",
      data: "value",
    }).map(([k, t]) => [k, menge(t)]),
  );

  const EINGABEN = menge(
    "text email password number date time datetime-local month week tel url search color range checkbox radio file submit reset button hidden image",
  );

  // Attribute in CSS mit Erklärung und Vorschlägen für den Wert
  const FARBEN =
    "black white gray silver red darkred orange gold yellow green darkgreen lightgreen blue navy lightblue skyblue teal turquoise purple violet pink brown beige tomato coral crimson indigo lavender khaki salmon transparent".split(" ");

  const EIGENSCHAFTEN = {
    color: ["Schriftfarbe", FARBEN],
    "background-color": ["Hintergrundfarbe", FARBEN],
    background: ["Hintergrund: Farbe, Verlauf oder Bild", ["linear-gradient(navy, skyblue)", ...FARBEN]],
    "background-image": ["Hintergrundbild", ["url(bilder/)", "linear-gradient(navy, skyblue)"]],
    "background-size": ["Größe des Hintergrundbilds", ["cover", "contain"]],
    "background-position": ["Lage des Hintergrundbilds", ["center"]],
    "background-repeat": ["Hintergrundbild wiederholen", ["no-repeat", "repeat-x"]],

    "font-family": [
      "Schriftart",
      [
        "Arial, sans-serif",
        "Verdana, sans-serif",
        '"Trebuchet MS", sans-serif',
        "Georgia, serif",
        '"Courier New", monospace',
      ],
    ],

    "font-size": ["Schriftgröße", ["18px", "1.2rem", "2rem"]],
    "font-weight": ["Schriftstärke", ["bold", "normal"]],
    "font-style": ["Schriftlage", ["italic", "normal"]],
    "text-align": ["Ausrichtung des Textes", ["left", "center", "right", "justify"]],
    "text-decoration": ["Unterstreichung", ["none", "underline", "line-through"]],
    "text-transform": ["Groß- und Kleinschreibung", ["uppercase", "lowercase", "none"]],
    "text-shadow": ["Schatten der Schrift", ["2px 2px 4px gray"]],
    "line-height": ["Zeilenabstand", ["1.5"]],
    "letter-spacing": ["Abstand der Buchstaben", ["2px"]],
    margin: ["Außenabstand", ["20px", "0 auto"]],
    "margin-top": ["Außenabstand oben"],
    "margin-right": ["Außenabstand rechts"],
    "margin-bottom": ["Außenabstand unten"],
    "margin-left": ["Außenabstand links"],
    padding: ["Innenabstand", ["20px"]],
    "padding-top": ["Innenabstand oben"],
    "padding-right": ["Innenabstand rechts"],
    "padding-bottom": ["Innenabstand unten"],
    "padding-left": ["Innenabstand links"],
    border: ["Rahmen", ["2px solid black", "none"]],
    "border-top": ["Rahmen oben", ["4px solid black"]],
    "border-bottom": ["Rahmen unten", ["2px solid black"]],
    "border-left": ["Rahmen links", ["6px solid black"]],
    "border-right": ["Rahmen rechts", ["2px solid black"]],
    "border-color": ["Farbe des Rahmens", FARBEN],
    "border-width": ["Dicke des Rahmens", ["2px"]],
    "border-style": ["Art des Rahmens", ["solid", "dashed", "dotted", "double", "none"]],
    "border-radius": ["Runde Ecken", ["12px", "50%"]],
    "border-collapse": ["Tabellenlinien zusammenfassen", ["collapse"]],
    "border-spacing": ["Abstand der Tabellenzellen"],
    width: ["Breite", ["100%", "300px"]],
    "max-width": ["Größte Breite", ["800px", "100%"]],
    "min-width": ["Kleinste Breite", ["200px"]],
    height: ["Höhe", ["auto", "200px"]],
    "max-height": ["Größte Höhe"],
    "min-height": ["Kleinste Höhe"],
    "box-sizing": ["Breite mit oder ohne Rand", ["border-box", "content-box"]],
    "box-shadow": ["Schatten", ["0 4px 10px gray"]],
    opacity: ["Deckkraft", ["0.8"]],
    overflow: ["Was tun, wenn der Inhalt zu groß ist?", ["auto", "hidden"]],
    "object-fit": ["Bild einpassen", ["cover", "contain"]],
    "aspect-ratio": ["Seitenverhältnis", ["16 / 9", "1"]],
    display: ["Anordnung", ["flex", "grid", "block", "inline-block", "none"]],
    "flex-direction": ["Richtung bei flex", ["row", "column"]],
    "flex-wrap": ["Umbruch bei flex", ["wrap", "nowrap"]],
    "justify-content": [
      "Verteilung waagrecht",
      ["center", "space-between", "space-around", "flex-start", "flex-end"],
    ],
    "align-items": ["Ausrichtung senkrecht", ["center", "flex-start", "flex-end", "stretch"]],
    gap: ["Abstand zwischen den Teilen", ["20px"]],
    flex: ["Anteil am Platz", ["1"]],
    "grid-template-columns": [
      "Spalten bei grid",
      ["1fr 1fr", "repeat(3, 1fr)", "repeat(auto-fit, minmax(220px, 1fr))"],
    ],
    "grid-template-rows": ["Zeilen bei grid"],
    "grid-column": ["Spalten eines Teils", ["span 2", "1 / 3"]],
    "grid-row": ["Zeilen eines Teils", ["span 2"]],
    "place-items": ["Ausrichtung im Raster", ["center"]],
    position: ["Art der Platzierung", ["sticky", "relative", "absolute", "fixed"]],
    top: ["Abstand von oben", ["0"]],
    bottom: ["Abstand von unten", ["0"]],
    left: ["Abstand von links", ["0"]],
    right: ["Abstand von rechts", ["0"]],
    "z-index": ["Reihenfolge nach vorne", ["1"]],
    "list-style": ["Aufzählungszeichen", ["none", "square"]],
    "list-style-type": ["Art der Aufzählungszeichen", ["none", "disc", "circle", "square", "decimal"]],
    "vertical-align": ["Ausrichtung in der Zeile", ["middle", "top"]],
    cursor: ["Mauszeiger", ["pointer", "help"]],
    transition: ["Übergang", ["0.3s"]],
    transform: ["Drehen, vergrößern", ["scale(1.1)", "rotate(5deg)"]],
    "accent-color": ["Farbe von Häkchen und Reglern", FARBEN],
    "scroll-behavior": ["Sanftes Scrollen", ["smooth"]],
    "white-space": ["Umgang mit Leerzeichen", ["nowrap"]],
    "hyphens": ["Silbentrennung", ["auto"]],
    content: ["Eingefügter Text", ['"★ "']],
    "column-count": ["Textspalten", ["2"]],
    outline: ["Umrandung", ["2px solid black"]],
    visibility: ["Sichtbarkeit", ["hidden"]],
    filter: ["Bildeffekt", ["grayscale(1)", "brightness(1.2)"]],
    float: ["Text umfließt das Bild", ["left", "right"]],
    clear: ["Umfließen beenden", ["both"]],
    "font": ["Schrift in Kurzform"],
    "animation": ["Animation"],
    "columns": ["Textspalten"],
    "inset": ["Abstand von allen Seiten"],
    "row-gap": ["Abstand der Zeilen"],
    "column-gap": ["Abstand der Spalten"],
    "align-self": ["Ausrichtung eines Teils"],
    "justify-items": ["Ausrichtung im Raster"],
    "align-content": ["Verteilung der Zeilen"],
    "order": ["Reihenfolge"],
    "flex-grow": ["Wachsen"],
    "flex-basis": ["Grundbreite"],
    "border-image": ["Rahmen aus einem Bild"],
    "text-indent": ["Einzug"],
    "word-spacing": ["Wortabstand"],
    "background-attachment": ["Hintergrund festhalten", ["fixed"]],
    "caption-side": ["Lage der Tabellenbeschriftung", ["bottom", "top"]],
  };

  const DEUTSCH = {
    rot: "red",
    blau: "blue",
    "grün": "green",
    gelb: "yellow",
    schwarz: "black",
    "weiß": "white",
    weiss: "white",
    grau: "gray",
    lila: "purple",
    rosa: "pink",
    braun: "brown",
    "türkis": "turquoise",
    hellblau: "lightblue",
    dunkelblau: "navy",
    "hellgrün": "lightgreen",
    "dunkelgrün": "darkgreen",
    dunkelrot: "darkred",
    silber: "silver",
  };

  /* ---------- Helfer ---------- */
  const sauber = t =>
    String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  const c = t => `<code>${sauber(t)}</code>`;

  const zeile = (s, i) => {
    let n = 1;
    for (let k = s.indexOf("\n"); k >= 0 && k < i; k = s.indexOf("\n", k + 1)) n++;
    return n;
  };

  // Wie viele Tippfehler liegen zwischen zwei Wörtern?
  function abstand(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    let v = [...Array(b.length + 1).keys()];
    let vv = v;
    for (let i = 1; i <= a.length; i++) {
      const w = [i];
      for (let j = 1; j <= b.length; j++) {
        w[j] = Math.min(v[j] + 1, w[j - 1] + 1, v[j - 1] + (a[i - 1] != b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] == b[j - 2] && a[i - 2] == b[j - 1]) {
          w[j] = Math.min(w[j], vv[j - 2] + 1);
        }
      }
      vv = v;
      v = w;
    }
    return v[b.length];
  }

  function aehnlich(w, L) {
    w = w.toLowerCase();
    let best = null;
    let m = w.length < 3 ? 1 : w.length < 6 ? 1.5 : 2.5;
    for (const x of L) {
      const d = abstand(w, x) - (x[0] == w[0] ? 0.1 : 0);
      if (d < m) {
        m = d;
        best = x;
      }
    }
    return best;
  }

  const extern = z => /^(https?:)?\/\//i.test(z);
  const besonders = z => /^(mailto|tel|data|blob|javascript|sms):/i.test(z);

  // Rechnet einen Dateipfad aus: von der Datei "von" zum Ziel. null = Ordner gibt es nicht
  function pfad(von, ziel) {
    let z = ziel.split(/[?#]/)[0];
    try {
      z = decodeURIComponent(z);
    } catch (e) {}
    if (!z) return von;
    const T = z.startsWith("/") ? [] : von.split("/").slice(0, -1);
    for (const t of z.split("/")) {
      if (t == "..") {
        if (!T.length) return null;
        T.pop();
      } else if (t && t != ".") {
        T.push(t);
      }
    }
    return T.join("/");
  }

  // Der umgekehrte Weg: Wie heißt der Pfad von einer Datei zur anderen?
  function weg(von, zu) {
    const a = von.split("/").slice(0, -1);
    const b = zu.split("/");
    while (a.length && b.length > 1 && a[0] == b[0]) {
      a.shift();
      b.shift();
    }
    return "../".repeat(a.length) + b.join("/");
  }

  /* ---------- HTML zerlegen ---------- */
  // Bausteine: {a: "tag", n: Name, zu: End-Tag, at: Attribute, f: Schreibfehler}, "text", "kom" (Kommentar),
  // "doc", "css" und "roh" (Inhalt von style, title …)
  function lexHtml(s) {
    const T = [];
    const n = s.length;
    let i = 0;
    let a = 0;
    const text = e => {
      if (e > a) T.push({ a: "text", i: a, e });
    };
    while (i < n) {
      const k = s.indexOf("<", i);
      if (k < 0) break;
      if (s.startsWith("<!--", k)) {
        text(k);
        const z = s.indexOf("-->", k + 4);
        const e = z < 0 ? n : z + 3;
        T.push({ a: "kom", i: k, e, auf: z < 0 });
        i = a = e;
        continue;
      }
      if (s[k + 1] == "!") {
        text(k);
        const z = s.indexOf(">", k);
        const e = z < 0 ? n : z + 1;
        T.push({ a: "doc", i: k, e, auf: z < 0 });
        i = a = e;
        continue;
      }
      if (!/[A-Za-z\/\\]/.test(s[k + 1] || "")) {
        i = k + 1;
        continue;
      }
      text(k);
      const t = lexTag(s, k);
      T.push(t);
      i = a = t.e;
      if (!t.zu && /^(style|script|title|textarea)$/.test(t.n) && !t.f.length) {
        const m = new RegExp("</" + t.n + "\\s*>", "i").exec(s.slice(i));
        const e = m ? i + m.index : n;
        if (e > i) T.push({ a: t.n == "style" ? "css" : "roh", i, e, in: t.n });
        t.ohneEnde = !m;
        i = a = e;
      }
    }
    text(n);
    return T;
  }

  function lexTag(s, i) {
    const n = s.length;
    const t = { a: "tag", i, at: [], f: [] };
    let j = i + 1;
    if (s[j] == "\\") {
      t.f.push(["schraeg", j]);
      t.zu = true;
      j++;
    } else if (s[j] == "/") {
      t.zu = true;
      j++;
    }
    while (s[j] == " ") j++;
    const m = /^[A-Za-z][\w:-]*/.exec(s.slice(j, j + 60));
    t.roh = m ? m[0] : "";
    t.n = t.roh.toLowerCase();
    t.ni = j;
    j += t.roh.length;
    t.ne = j;
    for (;;) {
      while (j < n && /\s/.test(s[j])) j++;
      if (j >= n || s[j] == "<") {
        t.f.push(["offen", j]);
        break;
      }
      if (s[j] == ">") {
        j++;
        break;
      }
      if (s[j] == "/") {
        if (s[j + 1] == ">") {
          t.selbst = true;
          j += 2;
          break;
        }
        j++;
        continue;
      }
      const q = /^[^\s=>\/"'<]+/.exec(s.slice(j, j + 300));
      if (!q) {
        if (s[j] != "=") t.f.push(["zeichen", j]);
        j++;
        continue;
      }
      const a = { i: j, roh: q[0], n: q[0].toLowerCase(), w: null };
      j += q[0].length;
      a.ne = j;
      let k = j;
      while (k < n && /\s/.test(s[k])) k++;
      if (s[k] == "=") {
        k++;
        while (k < n && /[ \t]/.test(s[k])) k++;
        const z = s[k];
        if (z == '"' || z == "'") {
          const x = s.indexOf(z, k + 1);
          const teil = s.slice(k + 1, x < 0 ? n : x);
          const bruch = /[>\n]/.exec(teil);
          // Fehlt das Anführungszeichen am Ende? Dann läuft der Wert über ein > oder eine Zeile hinaus.
          if (x < 0 || (bruch && /<|\n/.test(teil))) {
            a.f = "offen";
            a.wi = k + 1;
            a.we = bruch ? k + 1 + bruch.index : n;
            j = a.we;
          } else {
            a.wi = k + 1;
            a.we = x;
            a.q = z;
            j = x + 1;
          }
        } else {
          const v = /^[^\s>]*/.exec(s.slice(k))[0];
          a.wi = k;
          a.we = k + v.length;
          j = a.we;
          if (/^[„“”‚‘’»«]/.test(v)) {
            a.f = "krumm";
            const g = /^[^>\n]*?[“”’»](?=[\s>\/])/.exec(s.slice(k + 1));
            if (g) {
              a.we = k + 1 + g[0].length;
              j = a.we;
            }
          } else {
            a.ohne = true;
          }
        }
        a.w = s.slice(a.wi, a.we);
      }
      a.e = j;
      t.at.push(a);
    }
    t.e = j;
    return t;
  }

  /* ---------- CSS zerlegen ---------- */
  // R: Regeln {sel, i, e, at: zugehöriges @media, D: [{n: Attribut, w: Wert, ...}]}, T: Stücke zum Färben, F:
  // Fehler. o = Anfang im ganzen Text
  function lexCss(s, o = 0) {
    const T = [];
    const R = [];
    const F = [];
    const n = s.length;
    let i = 0;
    let ohneAuf = 0;
    const f = (a, e, t) => F.push({ i: o + a, e: o + Math.max(a + 1, e), l: "fehler", t });
    const t = (a, i1, e) => {
      if (e > i1) T.push({ a, i: o + i1, e: o + e });
    };
    const komm = () => {
      const z = s.indexOf("*/", i + 2);
      const e = z < 0 ? n : z + 2;
      t("kom", i, e);
      if (z < 0) f(i, i + 2, `Dieser Kommentar hat kein Ende. Schreibe ${c("*/")} dahinter.`);
      i = e;
    };
    const raum = () => {
      for (;;) {
        while (i < n && /\s/.test(s[i])) i++;
        if (s.startsWith("/*", i)) {
          komm();
          continue;
        }
        if (s.startsWith("//", i) || s.startsWith("<!--", i)) {
          const z = s.indexOf("\n", i);
          f(i, z < 0 ? n : z, `Kommentare schreibst du in CSS so: ${c("/* Text */")}`);
          i = z < 0 ? n : z;
          continue;
        }
        return;
      }
    };
    const bis = ende => {
      const a = i;
      let kl = 0;
      while (i < n) {
        const z = s[i];
        if (z == '"' || z == "'") {
          const x = s.indexOf(z, i + 1);
          const nl = s.indexOf("\n", i + 1);
          if (x < 0 || (nl >= 0 && nl < x)) {
            f(i, nl < 0 ? n : nl, "Hier fehlt das zweite Anführungszeichen.");
            i = nl < 0 ? n : nl;
            continue;
          }
          i = x + 1;
          continue;
        }
        if (s.startsWith("/*", i)) {
          komm();
          continue;
        }
        if (z == "(") {
          kl++;
        } else if (z == ")") {
          kl = Math.max(0, kl - 1);
        } else if (ende.includes(z) && !(kl && (z == ";" || z == ":"))) {
          break;
        }
        i++;
      }
      return [a, i];
    };
    const kurz = x => {
      x = x.trim().replace(/\s+/g, " ");
      return x.length > 34 ? x.slice(0, 32) + " …" : x;
    };
    const ohneKomm = x => x.replace(/\/\*[\s\S]*?\*\//g, "");
    function dekl(r) {
      for (;;) {
        raum();
        if (i >= n) return false;
        if (s[i] == "}") {
          i++;
          return true;
        }
        if (s[i] == ";") {
          i++;
          continue;
        }
        const start = i;
        const [a] = bis(":;{}\n");
        const kopf = s.slice(a, i);
        const z = s[i];
        // Kommt vor dem nächsten ; oder } eine {, beginnt hier schon die nächste Regel
        const neu = /^[^;{}]*\{/.exec(s.slice(start));
        if (neu && !/^[^{]*\n[^{]*:[^{]*$/.test(neu[0].slice(0, -1) + "")) {
          f(
            start,
            start + neu[0].length,
            `Hier beginnt eine neue Regel. Davor fehlt die Klammer ${c("}")} für ${c(kurz(r.sel))}.`,
          );
          i = start;
          r.bruch = true;
          return true;
        }
        const name = ohneKomm(kopf).trim();
        if (z != ":") {
          const m = /^\s*([\w-]+)\s*=\s*(.*)$/.exec(name);
          t("name", start, i);
          if (m) {
            f(
              start,
              i,
              `In CSS steht zwischen Attribut und Wert ein Doppelpunkt: ${c(m[1] + ": " + m[2] + ";")}`,
            );
          } else if (/^<\/?\w/.test(name)) {
            f(start, i, "HTML-Tags gehören nicht in eine CSS-Datei.");
          } else if (name) {
            f(start, i, `Nach ${c(kurz(name.split(/\s/)[0]))} fehlt der Doppelpunkt.`);
          }
          if (z == ";") i++;
          continue;
        }
        const ne = a + kopf.trimEnd().length;
        t("name", a, ne);
        i++;
        const [wa] = bis(";{}");
        let we = i;
        let w = s.slice(wa, we);
        // Steht in der nächsten Zeile schon das nächste Attribut, fehlt der Strichpunkt
        const m = /\n\s*[a-zA-Z-]+\s*:/.exec(ohneKomm(w).length == w.length ? w : "");
        let fehlt = false;
        if (m) {
          const zl = wa + m.index;
          f(Math.max(wa, zl - 1), zl, `Am Ende dieser Zeile fehlt der Strichpunkt ${c(";")}`);
          we = zl;
          w = s.slice(wa, we);
          i = zl;
          fehlt = true;
        }
        const vor = w.length - w.trimStart().length;
        const wi = wa + vor;
        const wz = wa + w.trimEnd().length;
        t("wert", wi, Math.max(wi, wz));
        r.D.push({
          n: name,
          ni: o + a,
          ne: o + ne,
          w: ohneKomm(w).trim(),
          wi: o + wi,
          we: o + Math.max(wi, wz),
          fehlt,
        });
        if (!fehlt && s[i] == ";") i++;
      }
    }
    function regeln(at) {
      for (;;) {
        raum();
        if (i >= n) return false;
        const tagda = /^<\/?[a-z!][^>]*>?/i.exec(s.slice(i, i + 200));
        if (tagda) {
          t("sel", i, i + tagda[0].length);
          f(
            i,
            i + tagda[0].length,
            "HTML-Tags gehören nicht in eine CSS-Datei. In CSS schreibst du Selektoren ohne spitze Klammern.",
          );
          i += tagda[0].length;
          const x = /^\s*\{/.exec(s.slice(i));
          if (x) {
            i += x[0].length;
            dekl({ sel: tagda[0], D: [] });
          }
          continue;
        }
        if (s[i] == "}") {
          if (at) {
            i++;
            return true;
          }
          if (ohneAuf > 0) {
            ohneAuf--;
          } else {
            f(i, i + 1, `Diese Klammer ${c("}")} ist zu viel.`);
          }
          i++;
          continue;
        }
        if (s[i] == ";") {
          i++;
          continue;
        }
        const [a] = bis("{};");
        const kopf = s.slice(a, i);
        const e = a + kopf.trimEnd().length;
        const text = ohneKomm(kopf).trim();
        if (i >= n || s[i] != "{") {
          if (text[0] == "@") {
            t("at", a, e);
            if (s[i] == ";") i++;
            continue;
          }
          t("sel", a, e);
          if (/^[\w-]+\s*:/.test(text) && !/\n/.test(text)) {
            f(
              a,
              e,
              `${c(kurz(text))} steht außerhalb einer Regel. Es gehört zwischen ${c("{")} und ${c("}")}.`,
            );
          } else {
            f(
              a,
              Math.min(e, a + (kopf.indexOf("\n") < 0 ? 1e9 : kopf.indexOf("\n"))),
              `Nach ${c(kurz(text.split(/\n/)[0]))} fehlt die geschweifte Klammer ${c("{")}.`,
            );
            ohneAuf = +(s[i] == ";");
          }
          if (s[i] == ";") i++;
          continue;
        }
        i++;
        if (/^@(media|supports|layer|container)\b/.test(text)) {
          t("at", a, e);
          if (!regeln(text)) f(a, e, `Zu ${c(kurz(text))} fehlt am Ende die Klammer ${c("}")}.`);
          continue;
        }
        if (/^@(-webkit-)?keyframes/.test(text)) {
          t("at", a, e);
          if (!regeln("@keyframes")) f(a, e, `Zu ${c(kurz(text))} fehlt am Ende die Klammer ${c("}")}.`);
          continue;
        }
        const r = { sel: text, i: o + a, e: o + e, at: at || "", D: [] };
        R.push(r);
        t(text[0] == "@" ? "at" : "sel", a, e);
        r.auf = o + i - 1;
        const vorher = F.length;
        const ok = dekl(r);
        if (F.length > vorher) r.bruch = true;
        r.zu = o + i;
        if (!ok) f(a, e, `Zu ${c(kurz(text) + " {")} fehlt am Ende die Klammer ${c("}")}.`);
      }
    }
    regeln("");
    return { T, R, F };
  }

  /* ---------- Der Prüfer ---------- */
  const gueltig = sel => {
    try {
      document.createDocumentFragment().querySelector(sel);
      return true;
    } catch (e) {
      return false;
    }
  };

  function pruefWert(n, w) {
    const o = w.replace(/!\s*important\s*$/i, "").trim();
    if (!o) return `Nach dem Doppelpunkt fehlt der Wert für ${c(n)}.`;
    if (/^--/.test(n) || /var\(/.test(o) || CSS.supports(n, o)) return null;
    const farbe = /color|background|border|shadow|outline/.test(n);
    for (const x of o.toLowerCase().split(/[\s,()]+/)) {
      if (DEUTSCH[x]) return `Farbnamen sind englisch: ${c(DEUTSCH[x])} statt ${c(x)}.`;
    }
    if (/#[0-9a-z]+/i.test(o) && farbe) {
      const h = /#([0-9a-z]+)/i.exec(o)[1];
      if (![3, 4, 6, 8].includes(h.length)) {
        return `Ein Farbcode hat nach ${c("#")} sechs Stellen (oder drei). Hier sind es ${h.length}.`;
      }
      if (/[^0-9a-f]/i.test(h)) {
        return `In einem Farbcode stehen nur die Ziffern 0 bis 9 und die Buchstaben a bis f.`;
      }
    }
    if (/^[0-9a-f]{6}$/i.test(o) && farbe) return `Vor den Farbcode gehört eine Raute: ${c("#" + o)}`;
    if (/\d,\d/.test(o) && CSS.supports(n, o.replace(/(\d),(\d)/g, "$1.$2"))) {
      return `Kommazahlen schreibst du im Code mit Punkt: ${c(o.replace(/(\d),(\d)/g, "$1.$2"))}`;
    }
    const eng = o.replace(/(\d)\s+(px|em|rem|vw|vh|pt|cm|fr|s|deg|%)(?![a-z])/gi, "$1$2");
    if (eng != o && CSS.supports(n, eng)) {
      return `Zwischen Zahl und Einheit steht kein Leerzeichen: ${c(eng)}`;
    }
    const mit = o.replace(/(^|\s)(-?\d*\.?\d+)(?=\s|$)/g, (m, a, z) => (+z ? a + z + "px" : m));
    if (mit != o && CSS.supports(n, mit)) return `Nach der Zahl fehlt die Einheit: ${c(mit)}`;
    if (CSS.supports(n, o.replace(/^["'](.*)["']$/, "$1")) && /^["']/.test(o)) {
      return `Dieser Wert steht ohne Anführungszeichen: ${c(o.slice(1, -1))}`;
    }
    const v = EIGENSCHAFTEN[n]?.[1];
    const W = [...(v || []).filter(x => /^[a-z-]+$/.test(x)), ...(farbe ? FARBEN : [])];
    const a =
      /^[a-z-]+$/i.test(o) &&
      aehnlich(
        o,
        W.filter(x => x != o),
      );
    return `Den Wert ${c(o)} kennt der Browser bei ${c(n)} nicht.` + (a ? ` Meinst du ${c(a)}?` : "");
  }

  function pruefDekl(D, F) {
    for (const d of D) {
      if (!d.n) continue;
      if (/^--/.test(d.n)) continue;
      if (!/^-?[a-zA-Z][\w-]*$/.test(d.n)) {
        F.push({
          i: d.ni,
          e: d.ne,
          l: "fehler",
          t:
            `${c(d.n)} ist kein Attribut.` +
            (/\s/.test(d.n) && CSS.supports(d.n.trim().replace(/\s+/g, "-"), "initial")
              ? ` Mit Bindestrich: ${c(d.n.trim().replace(/\s+/g, "-"))}`
              : ""),
        });
        continue;
      }
      const n = d.n.toLowerCase();
      if (!CSS.supports(n, "initial")) {
        if (/^-(webkit|moz|ms|o)-/.test(n)) continue;
        const a = aehnlich(n, Object.keys(EIGENSCHAFTEN));
        F.push({
          i: d.ni,
          e: d.ne,
          l: "fehler",
          t: `Das Attribut ${c(d.n)} gibt es in CSS nicht.` + (a ? ` Meinst du ${c(a)}?` : ""),
        });
        continue;
      }
      const m = pruefWert(n, d.w);
      if (m) F.push({ i: d.w ? d.wi : d.ni, e: d.w ? d.we : d.ne, l: "fehler", t: m });
    }
  }

  // Alle Seiten eines Projekts als Dokument (zum Nachsehen, ob ein Selektor etwas trifft)
  const doks = new Map();

  function dok(d) {
    let x = doks.get(d.t);
    if (!x) {
      x = new DOMParser().parseFromString(d.t, "text/html");
      if (doks.size > 60) doks.clear();
      doks.set(d.t, x);
    }
    return x;
  }

  const seiten = P => P.filter(d => /\.html?$/i.test(d.n));

  function pruefCss(s, o, P, F) {
    const L = lexCss(s, o);
    F.push(...L.F);
    for (const r of L.R) {
      pruefDekl(r.D, F);
      if (r.sel[0] == "@" || r.at == "@keyframes") continue;
      if (!gueltig(r.sel)) {
        const m = /^\.?\s*<?(\w+)>?$/.exec(r.sel);
        F.push({
          i: r.i,
          e: r.e,
          l: "fehler",
          t:
            `Der Selektor ${c(r.sel)} ist nicht richtig geschrieben.` +
            (/<\w+>/.test(r.sel)
              ? ` In CSS schreibst du ihn ohne spitze Klammern: ${c(r.sel.replace(/[<>]/g, ""))}`
              : /,\s*$/.test(r.sel)
                ? " Das Komma am Ende ist zu viel."
                : /^\.\s|\.$/.test(r.sel)
                  ? " Zwischen Punkt und Name steht kein Leerzeichen."
                  : ""),
        });
        continue;
      }
      if (!r.D.length && !r.bruch) {
        F.push({ i: r.i, e: r.e, l: "tipp", t: `Die Regel ${c(r.sel)} ist noch leer.` });
      }
      for (const teil of r.sel.split(",")) {
        const x =
          teil
            .trim()
            .replace(/::?[a-z-]+(\([^)]*\))?/g, "")
            .replace(/^$|([>+~\s])$/, "$1*")
            .trim() || "*";
        if (!gueltig(x) || !P) continue;
        if (seiten(P).some(d => dok(d).querySelector(x))) continue;
        let rat = "";
        const m = /^([.#]?)([\w-]+)$/.exec(x);
        if (m) {
          const D = seiten(P).map(dok);
          const kl = D.some(d => d.querySelector("." + CSS.escape(m[2])));
          const idd = D.some(d => d.querySelector("#" + CSS.escape(m[2])));
          rat =
            m[1] != "." && kl
              ? ` Für eine Klasse schreibst du einen Punkt davor: ${c("." + m[2])}`
              : m[1] != "#" && idd
                ? ` Für eine id schreibst du eine Raute davor: ${c("#" + m[2])}`
                : m[1] && D.some(d => d.querySelector(CSS.escape(m[2])))
                  ? ` Für das Element schreibst du nur ${c(m[2])}.`
                  : (() => {
                      const N = [
                        ...new Set(
                          D.flatMap(d =>
                            [...d.querySelectorAll("*")].flatMap(e =>
                              m[1] == "." ? [...e.classList] : m[1] == "#" ? [e.id] : [e.localName],
                            ),
                          ),
                        ),
                      ].filter(Boolean);
                      const a = aehnlich(m[2], N);
                      return a ? ` Meinst du ${c(m[1] + a)}?` : "";
                    })();
        }
        if (!/^\/\* Diese Datei ist schon fertig/.test(s)) {
          F.push({
            i: r.i,
            e: r.e,
            l: "tipp",
            t: `Für ${c(teil.trim())} gibt es auf deinen Seiten noch kein passendes Element.` + rat,
          });
        }
      }
    }
  }

  // Zeigt ein Link, ein Bild oder eine Stilvorlage auf eine Datei, die es gibt?
  function pruefPfad(a, art, d, P, F) {
    const w = (a.w || "").trim();
    const f = t => F.push({ i: a.wi ?? a.i, e: Math.max(a.we ?? a.e, (a.wi ?? a.i) + 1), l: "fehler", t });
    const h = t => F.push({ i: a.wi ?? a.i, e: a.we ?? a.e, l: "tipp", t });
    if (!w) {
      return art == "link"
        ? h(`Das Ziel in ${c(a.n)} ist noch leer.`)
        : f(`In ${c(a.n)} fehlt der Dateiname.`);
    }
    if (/^[a-z]:[\\/]|^file:/i.test(w)) {
      return f(
        "Dieser Pfad gilt nur auf deinem Computer. Hole die Datei in dein Projekt und schreibe zum Beispiel " +
          c("bilder/name.jpg") +
          ".",
      );
    }
    if (w.includes("\\")) return f(`Im Web trennt man Ordner mit ${c("/")}: ${c(w.replace(/\\/g, "/"))}`);
    if (besonders(w)) return;
    if (extern(w)) {
      if (art != "link") {
        h(
          "Das liegt auf einer fremden Seite und wird hier nicht geladen. Hole die Datei in dein Projekt, wenn du sie verwenden darfst.",
        );
      }
      return;
    }
    if (art == "link" && /^www\./i.test(w)) {
      return f(`Bei einer fremden Seite gehört ${c("https://")} davor: ${c("https://" + w)}`);
    }
    if (art == "link" && /^[^\/]+@[^\/]+\.\w+$/.test(w)) {
      return f(`Für eine E-Mail-Adresse schreibst du ${c("mailto:" + w)}`);
    }
    if (w[0] == "#") {
      const z = w.slice(1);
      if (z && z != "top" && !dok(d).getElementById(z)) {
        f(`Auf dieser Seite gibt es kein Element mit ${c(`id="${z}"`)}.`);
      }
      return;
    }
    const z = pfad(d.n, w);
    const ziel = z != null && P.find(x => x.n == z);
    if (ziel) {
      const an = w.split("#")[1];
      if (an && ziel.t != null && !dok(ziel).getElementById(an)) {
        h(`Auf ${c(ziel.n)} gibt es kein Element mit ${c(`id="${an}"`)}.`);
      }
      return;
    }
    const gross = z && P.find(x => x.n.toLowerCase() == z.toLowerCase());
    if (gross) return f(`Achte auf Groß- und Kleinschreibung. Die Datei heißt ${c(weg(d.n, gross.n))}.`);
    const nur = w.split("/").pop();
    const da = P.find(x => x.n.split("/").pop() == nur);
    const nah =
      da ||
      (() => {
        const a = aehnlich(
          nur,
          P.map(x => x.n.split("/").pop()),
        );
        return a && P.find(x => x.n.split("/").pop() == a);
      })();
    f(
      `Die Datei ${c(w)} gibt es in deinem Projekt nicht.` +
        (nah ? ` Meinst du ${c(weg(d.n, nah.n))}?` : art == "link" ? " Lege sie bei „Dateien“ an." : ""),
    );
  }

  function pruefHtml(d, P) {
    const s = d.t;
    const T = lexHtml(s);
    const F = [];
    const S = [];
    const weg0 = {};
    const ids = {};
    const FUER = [];
    const EIN = [];
    if (!s.trim()) return F;
    const f = (i, e, t) => F.push({ i, e: Math.max(e, i + 1), l: "fehler", t });
    const h = (i, e, t) => F.push({ i, e: Math.max(e, i + 1), l: "tipp", t });
    const tg = n => c(`<${n}>`);
    const zt = n => c(`</${n}>`);
    const nichtZu = (o, vor) => {
      weg0[o.n] = (weg0[o.n] || 0) + 1;
      if (o.stumm) return;
      f(
        o.i,
        o.e,
        `${tg(o.n)} wird nicht geschlossen. Es fehlt ${zt(o.n)}` +
          (vor ? ` vor ${vor.zu ? zt(vor.n) : tg(vor.n)} in Zeile ${zeile(s, vor.i)}.` : "."),
      );
    };
    let svg = 0;
    let h1 = 0;
    let ebene = 0;
    let titel = null;
    let zeichensatz = false;
    let html = null;
    let body = null;
    let head = null;
    let doc = null;
    let inhalt = false;
    let verschluckt = false;
    const ganz = T.find(t => t.ohneEnde);
    if (ganz) {
      f(
        ganz.i,
        ganz.e,
        `${tg(ganz.n)} wird nicht geschlossen. Es fehlt ${zt(ganz.n)}. Deshalb zeigt der Browser alles danach nicht an.`,
      );
      return F;
    }
    T.forEach((t, k) => {
      if (t.a == "kom") {
        if (t.auf) verschluckt = true;
        if (t.auf) f(t.i, t.i + 4, `Dieser Kommentar hat kein Ende. Schreibe ${c("-->")} dahinter.`);
        return;
      }
      if (t.a == "doc") {
        const x = s.slice(t.i, t.e);
        if (/^<!doctype/i.test(x)) {
          doc = t;
          if (!/^<!doctype\s+html\s*>$/i.test(x)) {
            f(t.i, t.e, `Die erste Zeile heißt genau ${c("<!DOCTYPE html>")}.`);
          } else if (s.slice(0, t.i).trim() && !/^\s*<!--[\s\S]*-->\s*$/.test(s.slice(0, t.i))) {
            f(t.i, t.e, `${c("<!DOCTYPE html>")} muss ganz oben stehen.`);
          }
        } else {
          f(t.i, t.e, `Das versteht der Browser nicht. Ein Kommentar beginnt mit ${c("<!--")}.`);
        }
        return;
      }
      if (t.a == "css") {
        pruefCss(s.slice(t.i, t.e), t.i, P, F);
        return;
      }
      if (t.a == "roh") {
        if (t.in == "title") titel = s.slice(t.i, t.e).trim();
        return;
      }
      const oben = S.at(-1);
      if (t.a == "text") {
        const x = s.slice(t.i, t.e);
        const r = x.trim();
        if (!r) return;
        const i0 = t.i + x.search(/\S/);
        const m =
          /(^|\s)(\/?(?:h[1-6]|p|li|ul|ol|a|strong|em|title|body|head|html|div|section|header|footer|nav|main|table|tr|td|th))>/.exec(x);
        if (m) {
          f(
            t.i + m.index + m[1].length,
            t.i + m.index + m[0].length,
            `Vor ${c(m[2] + ">")} fehlt die spitze Klammer ${c("<")}.`,
          );
          if (m[2][0] != "/") weg0[m[2]] = (weg0[m[2]] || 0) + 1;
        } else if (oben?.n == "head") {
          f(i0, i0 + r.length, `Text gehört in ${tg("body")}, nicht in ${tg("head")}.`);
        } else if (KINDER[oben?.n]) {
          f(
            i0,
            i0 + r.length,
            `Text in ${tg(oben.n)} muss in ein ${tg(KINDER[oben.n].at(oben.n == "tr" ? 0 : oben.n == "table" ? -1 : 0))} eingepackt sein.`,
          );
        } else {
          const kl = /<(?=[\s\d=])/.exec(x);
          if (kl) {
            h(
              t.i + kl.index,
              t.i + kl.index + 1,
              `Für das Zeichen ${c("<")} im Text schreibst du ${c("&lt;")}.`,
            );
          }
        }
        if (S.some(o => o.n == "body")) inhalt = true;
        return;
      }
      // Schreibfehler im Tag
      let kaputt = false;
      const name = t.roh || "";
      for (const [w, j] of t.f) {
        if (w == "offen") {
          kaputt = true;
          f(
            t.i,
            Math.min(t.e, t.i + 1 + name.length + (t.zu ? 1 : 0) + 1),
            `Bei ${c("<" + (t.zu ? "/" : "") + name)} fehlt die schließende Klammer ${c(">")}.`,
          );
        }
        if (w == "schraeg") f(t.i, t.e, `Der Schrägstrich steht falsch herum: ${zt(t.n)}`);
        if (w == "zeichen" && !t.at.some(a => a.f)) {
          f(j, j + 1, `Das Zeichen ${c(s[j])} steht hier an der falschen Stelle.`);
        }
      }
      if (!t.n) {
        if (!kaputt) f(t.i, t.e, "Hier fehlt der Name des Elements.");
        return;
      }
      if (t.n == "svg" && !t.selbst) svg += t.zu ? -1 : 1;
      if (svg > 0 || t.n == "svg") {
        if (t.n == "svg") {
          if (t.zu) {
            const k = S.map(o => o.n).lastIndexOf("svg");
            if (k >= 0) S.length = k;
          } else {
            S.push(t);
          }
        }
        return;
      }
      if (!ELEMENTE.has(t.n)) {
        if (t.n in ALT) {
          if (!t.zu) {
            h(t.i, t.e, `${tg(t.n)} ist veraltet.` + (ALT[t.n] ? ` Nimm dafür CSS: ${c(ALT[t.n])}` : ""));
          }
        } else {
          const a = aehnlich(t.n, ELEMENTE);
          if (!t.zu || !weg0["?" + t.n]) {
            f(
              t.i,
              t.ne + (s[t.ne] == ">" ? 1 : 0),
              `Das Element ${tg(t.roh)} gibt es nicht.` + (a ? ` Meinst du ${tg(a)}?` : ""),
            );
          }
          if (!t.zu) weg0["?" + t.n] = 1;
        }
      } else if (t.roh != t.n) {
        h(t.i, t.e, `Schreibe Elemente klein: ${t.zu ? zt(t.n) : tg(t.n)}`);
      }
      // End-Tag
      if (t.zu) {
        if (LEER.has(t.n)) return f(t.i, t.e, `${tg(t.n)} hat kein End-Tag. Lösche ${zt(t.n)}.`);
        if (t.at.length && !kaputt) f(t.i, t.e, `In ein End-Tag gehören keine Attribute.`);
        let j = S.length - 1;
        while (j >= 0 && S[j].n != t.n) j--;
        if (j < 0) {
          if (weg0[t.n] > 0) {
            weg0[t.n]--;
            return;
          }
          return f(t.i, t.e, `Zu ${zt(t.n)} fehlt vorher das Start-Tag ${tg(t.n)}.`);
        }
        while (S.length - 1 > j) nichtZu(S.pop(), t);
        const o = S.pop();
        o.bis = t;
        t.von = o;
        return;
      }
      // Start-Tag: Passt es an diese Stelle?
      if (oben && oben.n == t.n && NICHT_IN_SICH.has(t.n)) {
        const nach = T[k + 1];
        const leer =
          !nach ||
          nach.a != "text" ||
          !s.slice(nach.i, nach.e).trim() ||
          /^\s*\n/.test(s.slice(nach.i, nach.e));
        const vorher = s.slice(oben.e, t.i).trim();
        if (vorher && leer && !t.at.length) {
          f(t.i, t.e, `Das soll wohl das End-Tag sein: Schreibe ${zt(t.n)} statt ${tg(t.n)}.`);
          S.pop();
          return;
        }
        f(
          oben.i,
          oben.e,
          `${tg(t.n)} wird nicht geschlossen. Vor dem nächsten ${tg(t.n)} in Zeile ${zeile(s, t.i)} fehlt ${zt(t.n)}.`,
        );
        S.pop();
      }
      const el = S.at(-1);
      const in_ = n => S.some(o => o.n == n);
      if (t.n == "html") html = t;
      if (t.n == "head") head = t;
      if (t.n == "body") {
        body = t;
        while (S.length && S.at(-1).n != "html") nichtZu(S.pop(), t);
      }
      if (ELTERN[t.n] && !ELTERN[t.n].includes(el?.n) && !in_("template")) {
        f(
          t.i,
          t.e,
          `${tg(t.n)} gehört direkt in ${ELTERN[t.n]
            .filter(x => !["menu", "div", "datalist", "optgroup"].includes(x))
            .map(tg)
            .join(" oder ")}.`,
        );
      } else if (
        KINDER[el?.n] &&
        !KINDER[el.n].includes(t.n) &&
        !/^(script|template)$/.test(t.n) &&
        ELEMENTE.has(t.n)
      ) {
        f(
          t.i,
          t.e,
          `In ${tg(el.n)} stehen direkt nur ${KINDER[el.n].slice(0, 2).map(tg).join(" und ")}. Setze ${tg(t.n)} in ein ${tg(el.n == "table" ? "td" : KINDER[el.n][0])}.`,
        );
      } else if (BLOCK.has(t.n) && in_("p")) {
        // Kommt noch ein </p>, steckt der Block im Absatz. Sonst wurde das </p> davor vergessen.
        let innen = false;
        for (let q = k + 1; q < T.length; q++) {
          const x = T[q];
          if (x.a != "tag") continue;
          if (x.n == "p") {
            innen = !!x.zu;
            break;
          }
          if (x.n == "body") break;
        }
        const j = S.map(o => o.n).lastIndexOf("p");
        const ab = S[j];
        S.length = j;
        if (innen) {
          weg0.p = (weg0.p || 0) + 1;
          f(
            t.i,
            t.e,
            `In einem Absatz ${tg("p")} darf kein ${tg(t.n)} stehen. Schließe den Absatz vorher mit ${zt("p")}.`,
          );
        } else {
          f(
            ab.i,
            ab.e,
            `${tg("p")} wird nicht geschlossen. Vor ${tg(t.n)} in Zeile ${zeile(s, t.i)} fehlt ${zt("p")}.`,
          );
        }
      } else if (el?.n == "head" && !KOPF.has(t.n) && ELEMENTE.has(t.n) && t.n != "body") {
        f(t.i, t.e, `${tg(t.n)} ist sichtbar und gehört in ${tg("body")}, nicht in ${tg("head")}.`);
      } else if ((in_("body") && /^(title|base)$/.test(t.n)) || (in_("body") && t.n == "meta")) {
        f(t.i, t.e, `${tg(t.n)} gehört in ${tg("head")}.`);
      } else if (t.n == "a" && in_("a")) {
        f(t.i, t.e, "Ein Link darf nicht in einem anderen Link stehen.");
      }
      if (/^h[1-6]$/.test(t.n)) {
        const e = +t.n[1];
        if (e == 1 && ++h1 == 2) {
          h(t.i, t.e, `Eine Seite hat am besten nur eine ${tg("h1")}. Nimm ${tg("h2")} für die Abschnitte.`);
        }
        if (ebene && e > ebene + 1) {
          h(t.i, t.e, `Nach ${tg("h" + ebene)} kommt ${tg("h" + (ebene + 1))}. Lass keine Ebene aus.`);
        }
        ebene = e;
      }
      if (body && t != body) inhalt = true;
      // Attribute
      const da = {};
      if (!kaputt) {
        t.at.forEach(a => {
          if (a.f) {
            da[a.n] = da[a.n] || a;
          }
          if (a.f == "offen") {
            f(a.i, a.we, `Bei ${c(a.roh)} fehlt am Ende das Anführungszeichen ${c('"')}.`);
            return;
          }
          if (a.f == "krumm") {
            f(a.wi, a.we, `Im Code brauchst du gerade Anführungszeichen: ${c('"')}`);
            return;
          }
          if (da[a.n]) {
            f(a.i, a.e, `Das Attribut ${c(a.n)} steht doppelt. Der Browser beachtet nur das erste.`);
          }
          da[a.n] = a;
          if (a.q && /[^\s>\/]/.test(s[a.e] || "")) {
            f(a.e - 1, a.e + 1, "Zwischen zwei Attributen fehlt ein Leerzeichen.");
          }
          const E = ATTRIBUTE[t.n];
          if (!GLOBAL.has(a.n) && !E?.has(a.n) && !/^(data-|aria-|on)/.test(a.n) && ELEMENTE.has(t.n)) {
            const v = aehnlich(a.n, [...(E || []), "id", "class", "style", "title", "lang"]);
            if (/^(align|bgcolor|border|color|size|width|height|cellpadding|cellspacing|valign)$/.test(a.n)) {
              h(a.i, a.e, `${c(a.n)} legst du heute mit CSS fest.`);
            } else {
              f(
                a.i,
                a.ne,
                `Das Attribut ${c(a.roh)} gibt es bei ${tg(t.n)} nicht.` + (v ? ` Meinst du ${c(v)}?` : ""),
              );
            }
          }
          if (
            a.w == null &&
            !SCHALTER.has(a.n) &&
            (GLOBAL.has(a.n) || E?.has(a.n)) &&
            !/^(alt|value)$/.test(a.n)
          ) {
            f(a.i, a.e, `Bei ${c(a.n)} fehlt der Wert: ${c(a.n + '="…"')}`);
          }
          if (a.ohne && a.w && !SCHALTER.has(a.n)) {
            h(a.i, a.e, `Setze den Wert in Anführungszeichen: ${c(`${a.n}="${a.w}"`)}`);
          }
        });
      }
      const w = n => da[n]?.w;
      if (da.id) {
        const x = (w("id") || "").trim();
        if (/\s/.test(x)) {
          f(da.id.i, da.id.e, "Eine id darf kein Leerzeichen enthalten.");
        } else if (x[0] == "#") {
          f(da.id.i, da.id.e, `Im HTML schreibst du die id ohne Raute: ${c(`id="${x.slice(1)}"`)}`);
        } else if (ids[x]) {
          f(
            da.id.i,
            da.id.e,
            `Die id ${c(x)} gibt es schon in Zeile ${zeile(s, ids[x].i)}. Jede id kommt nur einmal vor. Für mehrere Elemente nimmst du ${c("class")}.`,
          );
        } else if (x) {
          ids[x] = t;
        }
      }
      if (/(^|\s)\./.test(w("class") || "")) {
        f(
          da.class.i,
          da.class.e,
          `Im HTML schreibst du die Klasse ohne Punkt: ${c(`class="${w("class").replace(/(^|\s)\./g, "$1")}"`)}`,
        );
      }
      if (da.style?.w) {
        const L = lexCss("*{" + da.style.w + "}", da.style.wi - 2);
        L.R.forEach(r => pruefDekl(r.D, F));
      }
      if (!kaputt) {
        if (t.n == "img") {
          if (!da.src) {
            f(t.i, t.e, `Dem Bild fehlt ${c("src")} mit dem Dateinamen.`);
          } else if (!da.src.f) {
            pruefPfad(da.src, "bild", d, P, F);
          }
          if (!da.alt) {
            h(
              t.i,
              t.e,
              `Dem Bild fehlt ein Alternativtext: ${c('alt="…"')}. Er wird vorgelesen, wenn jemand das Bild nicht sehen kann.`,
            );
          } else if (
            /^(bild|foto|image|img)\d*$|\.(jpe?g|png|gif|svg|webp)$/i.test((w("alt") || "").trim())
          ) {
            h(da.alt.i, da.alt.e, "Beschreibe im Alternativtext, was auf dem Bild zu sehen ist.");
          }
        }
        if (t.n == "a") {
          if (!da.href && !da.id) {
            h(t.i, t.e, `Diesem Link fehlt das Ziel: ${c('href="…"')}`);
          } else if (da.href && !da.href.f) {
            pruefPfad(da.href, "link", d, P, F);
          }
        }
        if (/^(audio|video|source|track)$/.test(t.n)) {
          if (da.src && !da.src.f) pruefPfad(da.src, "medien", d, P, F);
          if (da.poster && !da.poster.f) pruefPfad(da.poster, "bild", d, P, F);
          if (/^(audio|video)$/.test(t.n) && !da.controls && !da.autoplay) {
            h(t.i, t.e, `Ohne ${c("controls")} fehlen die Knöpfe zum Abspielen.`);
          }
        }
        if (t.n == "link") {
          if (!da.rel) {
            h(
              t.i,
              t.e,
              `Es fehlt ${c('rel="stylesheet"')}. Sonst weiß der Browser nicht, was er mit der Datei tun soll.`,
            );
          } else if (/style/.test(w("rel")) && w("rel") != "stylesheet") {
            f(da.rel.i, da.rel.e, `Es heißt genau ${c('rel="stylesheet"')}.`);
          }
          if (!da.href) {
            f(t.i, t.e, `Es fehlt ${c('href="style.css"')}.`);
          } else if (!da.href.f) {
            pruefPfad(da.href, "stil", d, P, F);
          }
        }
        if (t.n == "meta" && da.charset) {
          zeichensatz = true;
          if (!/^utf-?8$/i.test(w("charset") || "")) {
            f(da.charset.i, da.charset.e, `Nimm ${c('charset="utf-8"')}, damit alle Umlaute stimmen.`);
          }
        }
        if (t.n == "html" && !da.lang) {
          h(t.i, t.e, `Gib die Sprache an: ${c('<html lang="de">')}. Vorleseprogramme brauchen das.`);
        }
        if (t.n == "label" && da.for) FUER.push([da.for, t]);
        if (/^(input|select|textarea)$/.test(t.n)) {
          const ty = (w("type") || "text").toLowerCase();
          if (t.n == "input" && da.type && !EINGABEN.has(ty)) {
            const a = aehnlich(ty, EINGABEN);
            f(da.type.i, da.type.e, `Den Typ ${c(ty)} gibt es nicht.` + (a ? ` Meinst du ${c(a)}?` : ""));
          }
          if (!/^(hidden|submit|button|reset|image)$/.test(ty) || t.n != "input") {
            EIN.push([t, w("id"), in_("label") || da["aria-label"] || da.title]);
          }
        }
      }
      if (LEER.has(t.n) || (kaputt && !t.n)) return;
      if (t.selbst) f(t.e - 2, t.e, `${c("/>")} gibt es hier nicht. Schreibe ${tg(t.n)} und ${zt(t.n)}.`);
      if (!ELEMENTE.has(t.n)) t.stumm = true;
      S.push(t);
    });
    while (S.length && !verschluckt) nichtZu(S.pop(), null);
    for (const [a, t] of FUER) {
      if (a.w && !ids[a.w.trim()]) {
        f(
          a.i,
          a.e,
          `Es gibt kein Eingabefeld mit ${c(`id="${a.w}"`)}. ${c("for")} und ${c("id")} müssen gleich sein.`,
        );
      }
    }
    for (const [t, i, ok] of EIN) {
      if (!ok && !(i && FUER.some(([a]) => a.w?.trim() == i.trim()))) {
        h(
          t.i,
          t.e,
          `Diesem Feld fehlt eine Beschriftung mit ${tg("label")}. Verbinde beide mit ${c("for")} und ${c("id")}.`,
        );
      }
    }
    // Fehlt etwas am Grundgerüst?
    if (!doc) h(0, 1, `Ganz oben fehlt ${c("<!DOCTYPE html>")}.`);
    if (!html) h(0, 1, `Das Element ${c('<html lang="de">')} fehlt.`);
    if (html && !head) h(html.i, html.e, `Der Kopf ${tg("head")} fehlt.`);
    if (head && titel == null) {
      h(head.i, head.e, `Im Kopf fehlt der Titel: ${c("<title>…</title>")}`);
    } else if (titel == "") {
      h(head?.i || 0, head?.e || 1, "Der Titel der Seite ist noch leer.");
    }
    if (head && !zeichensatz) {
      h(
        head.i,
        head.e,
        `Im Kopf fehlt ${c('<meta charset="utf-8">')}. Sonst können Umlaute falsch aussehen.`,
      );
    }
    if (html && !body) h(html.i, html.e, `Das Element ${tg("body")} für den sichtbaren Inhalt fehlt.`);
    if (body && inhalt && !h1) h(body.i, body.e, `Die Seite hat noch keine Hauptüberschrift ${tg("h1")}.`);
    return F;
  }

  function pruefe(d, P) {
    const F = /\.css$/i.test(d.n)
      ? (() => {
          const F = [];
          pruefCss(d.t, 0, P, F);
          return F;
        })()
      : /\.html?$/i.test(d.n)
        ? pruefHtml(d, P)
        : [];
    // Pro Stelle nur ein Hinweis, Fehler zuerst
    const da = new Set();
    return F.sort((a, b) => (a.l == "tipp") - (b.l == "tipp") || a.i - b.i).filter(x => {
      const k = x.i + "|" + x.t;
      if (da.has(k)) return false;
      da.add(k);
      return true;
    });
  }

  /* ---------- Farben im Editor ---------- */
  const FARBWORT = new RegExp(
    "#[0-9a-fA-F]{3,8}\\b|\\b(?:rgb|hsl)a?\\([^)]*\\)|\\b(?:" +
      FARBEN.filter(x => x != "transparent").join("|") +
      ")\\b",
    "g",
  );

  // Teilt den Text in Stücke mit Klasse: t Tag oder Selektor, a Attribut, w Wert, k Kommentar, d doctype und
  // @media
  function stuecke(d) {
    const s = d.t;
    const L = [];
    const cssT = T =>
      T.forEach(x => L.push([x.i, x.e, { kom: "k", sel: "t", name: "a", wert: "w", at: "d" }[x.a]]));
    if (/\.css$/i.test(d.n)) {
      cssT(lexCss(s).T);
    } else {
      for (const t of lexHtml(s)) {
        if (t.a == "kom") {
          L.push([t.i, t.e, "k"]);
        } else if (t.a == "doc") {
          L.push([t.i, t.e, "d"]);
        } else if (t.a == "css") {
          cssT(lexCss(s.slice(t.i, t.e), t.i).T);
        } else if (t.a == "tag") {
          let o = t.i;
          const bis = (e, k) => {
            if (e > o) L.push([o, e, k]);
            o = Math.max(o, e);
          };
          bis(t.ne, "t");
          for (const a of t.at) {
            bis(a.i, "t");
            bis(a.ne, "a");
            if (a.w != null) {
              const wi = a.q || a.f == "offen" ? a.wi - 1 : a.wi;
              bis(wi, "t");
              bis(a.e, "w");
            }
          }
          bis(t.e, "t");
        }
      }
    }
    return L.sort((a, b) => a[0] - b[0]);
  }

  // Fertiges HTML für den Editor, eine Zeile = ein div
  function bunt(d, F = []) {
    const s = d.t;
    let h = "";
    let o = 0;
    const fehl = (a, e) => {
      const x = F.find(f => f.i < e && f.e > a);
      return x ? (x.l == "fehler" ? " ff" : " fh") : "";
    };
    const teil = (x, k) =>
      x
        .split("\n")
        .map(z =>
          z
            ? k
              ? `<span class="${k}">${k[0] == "w" ? sauber(z).replace(FARBWORT, m => (CSS.supports("color", m) ? `<i style="--f:${m}">${m}</i>` : m)) : sauber(z)}</span>`
              : sauber(z)
            : "",
        )
        .join("\n");
    for (const [a, e, k] of stuecke(d)) {
      if (a < o) continue;
      h += teil(s.slice(o, a), fehl(o, a).trim());
      h += teil(s.slice(a, e), k + fehl(a, e));
      o = e;
    }
    h += teil(s.slice(o), fehl(o, s.length).trim());
    const Z = new Map();
    F.forEach(f => {
      const n = zeile(s, f.i);
      if (!Z.has(n) || f.l == "fehler") Z.set(n, f.l);
    });
    return h
      .split("\n")
      .map((z, i) => `<div class="z${Z.has(i + 1) ? " z-" + Z.get(i + 1) : ""}">${z || "<br>"}</div>`)
      .join("");
  }

  // Rückt den Code nach der Schachtelung ein
  // Rückt den Code ein: zwei Leerzeichen für jede Stufe. html zählt nicht mit, head und body stehen ganz
  // links.
  function einruecken(d) {
    const s = d.t;
    const Z = s.split("\n");
    const css = /\.css$/i.test(d.n);
    let p = 0;
    let tiefe = 0;
    const T = css ? null : lexHtml(s);
    const E = [];
    if (css) {
      return Z.map(z => {
        const r = z.trim();
        const zu = /^}/.test(r) ? 1 : 0;
        const v = Math.max(0, tiefe - zu);
        tiefe = Math.max(
          0,
          tiefe +
            (r.replace(/\/\*.*?\*\//g, "").match(/{/g) || []).length -
            (r.replace(/\/\*.*?\*\//g, "").match(/}/g) || []).length,
        );
        return r ? "  ".repeat(v) + r : "";
      }).join("\n");
    }
    const roh = [];
    T.forEach(t => {
      if ((t.a == "roh" && t.in == "textarea") || t.a == "kom") roh.push([t.i, t.e]);
    });
    let pre = 0;
    let preAn = 0;
    T.forEach(t => {
      if (t.a == "tag" && t.n == "pre") {
        if (!t.zu) {
          preAn = t.e;
        } else {
          roh.push([preAn, t.i]);
        }
      }
    });
    return Z.map(z => {
      const i = p;
      const e = p + z.length;
      p = e + 1;
      const r = z.trim();
      const fest = roh.some(([a, b]) => a < i && b > i);
      let v = E.length;
      let vorn = true;
      for (const t of T) {
        if (t.a != "tag" || t.i < i || t.i >= e + 1) continue;
        if (LEER.has(t.n) || t.selbst) {
          vorn = false;
          continue;
        }
        if (t.zu) {
          const k = E.lastIndexOf(t.n);
          if (k >= 0) {
            E.length = k;
            if (vorn && !s.slice(i, t.i).trim()) v = k;
          }
        } else {
          if (t.n != "html") E.push(t.n);
          vorn = false;
        }
      }
      return fest ? z : r ? "  ".repeat(v) + r : "";
    }).join("\n");
  }

  return {
    ELEMENTE,
    LEER,
    ATTRIBUTE,
    SCHALTER,
    EINGABEN,
    EIGENSCHAFTEN,
    FARBEN,
    FARBWORT,
    lexHtml,
    lexCss,
    pruefe,
    bunt,
    einruecken,
    sauber,
    zeile,
    pfad,
    weg,
    extern,
    besonders,
    seiten,
    dok,
    aehnlich,
    c,
  };
})();

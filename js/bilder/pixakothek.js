/* Die Pixakothek: die Übersicht von Modul 1.5 mit Museumssaal, Ermittlungsakte und Code. Aussehen: css/pixakothek.css

   Jemand verändert nachts die Bilder in einem Comic-Museum. In jeder Stunde rettet man ein Bild und sichert eine
   Spur. Wer 70 Prozent der Aufgaben löst, dessen Bild hängt danach im Saal: das eigene, wenn es in der Pixelwerkstatt
   oder in der Vektorwerkstatt entstanden ist, sonst ein Beispiel (bilder/pixakothek/r-….jpg).

   LEUTE    die acht Verdächtigen mit allem, was auf ihrer Karte steht
   SPUREN   was nach jeder Stunde in der Akte steht. raus: Wer damit ausscheidet

   Der Code hat sieben Zeichen. Er enthält fertige Stunden und Spuren, aber keine Bilder. Gespeichert wird nur, wenn
   man das Häkchen setzt. Die eigenen Bilder bleiben dann auf diesem Gerät.

   In den Inhalten: rahmen: true bei einem Schritt heißt, dass dieses Bild in den Saal kommt. spur: 5 in den daten
   eines Werkzeugs heißt, dass es Spur 5 liefert (js/werkzeuge/werkzeuge-1-5.js). */
const PIXAKOTHEK = (() => {
  const LEUTE = {
    wastl: {
      name: "Wastl",
      tier: "Dackel",
      bild: "bilder/bloecke/seite-wastl.svg",
      info: "Bewacht nachts das Museum. Meistens schläft er dabei ein.",
      breite: "20 cm breit",
      programm: "nur Pixelgrafik",
      kamera: "12 Megapixel",
      drucker: "alles voll",
      stick: "64 MB",
      april: "hatte Dienst",
    },
    fiona: {
      name: "Fiona",
      tier: "Fledermaus",
      bild: "bilder/bloecke/seite-fiona.svg",
      info: "Ist nur nachts unterwegs. Findet sich auch im Dunkeln zurecht.",
      breite: "5 cm breit",
      programm: "Vektorgrafik",
      kamera: "12 Megapixel",
      drucker: "alles voll",
      stick: "16 MB",
      april: "war wach",
    },
    fritz: {
      name: "Fritz",
      tier: "Fuchs",
      bild: "bilder/bloecke/seite-fuchs.svg",
      info: "Gilt als besonders schlau und kennt jeden Schleichweg.",
      breite: "22 cm breit",
      programm: "beides",
      kamera: "50 Megapixel",
      drucker: "Magenta leer",
      stick: "64 MB",
      april: "war wach",
    },
    rosi: {
      name: "Rosi",
      tier: "Robbe",
      bild: "bilder/bloecke/rosi.svg",
      info: "Kommt jeden Tag ins Museum. Balanciert dort heimlich Bälle.",
      breite: "60 cm breit",
      programm: "Vektorgrafik",
      kamera: "12 Megapixel",
      drucker: "Cyan leer",
      stick: "32 MB",
      april: "war wach",
    },
    susi: {
      name: "Susi",
      tier: "Schnecke",
      bild: "bilder/bloecke/seite-schnecke.svg",
      info: "Malt selbst Bilder. Zu Hause stapeln sie sich schon.",
      breite: "3 cm breit",
      programm: "beides",
      kamera: "12 Megapixel",
      drucker: "Cyan leer",
      stick: "16 MB",
      april: "war wach",
    },
    frieda: {
      name: "Frieda",
      tier: "Eichhörnchen",
      bild: "bilder/tippen/frieda-sitzt.svg",
      info: "Klettert auf alles, auch auf Bilder&shy;rahmen.",
      breite: "9 cm breit",
      programm: "beides",
      kamera: "16 Megapixel",
      drucker: "alles voll",
      stick: "8 MB",
      april: "war wach",
    },
    karl: {
      name: "Karl",
      tier: "Murmeltier",
      bild: "bilder/studio/karl.svg",
      info: "Verkauft im Museum die Eintritts&shy;karten. Schläft von Oktober bis Ende April.",
      breite: "21 cm breit",
      programm: "Vektorgrafik",
      kamera: "12 Megapixel",
      drucker: "Schwarz leer",
      stick: "32 MB",
      april: "Winterschlaf",
    },
    heinz: {
      name: "Heinz",
      tier: "Oktopus",
      bild: "bilder/bloecke/heinz.svg",
      info: "Hat acht Arme und immer genug Tinte dabei.",
      breite: "27 cm breit",
      programm: "Vektorgrafik",
      kamera: "5 Megapixel",
      drucker: "alles voll",
      stick: "64 MB",
      april: "war wach",
    },
  };
  const SPUREN = {
    1: {
      kurz: "Nichts fehlt",
      t: "Gestohlen wurde nichts. Jemand hat fünf Dinge verändert, und zwar mit Humor.",
    },
    2: { kurz: "Unterschrift", t: "Auf jeder Fälschung steht dasselbe Zeichen: eine Spirale." },
    3: { kurz: "Die Klappe", t: "Der Weg ins Museum führt durch eine Klappe, 30 cm breit.", raus: "rosi" },
    4: { kurz: "Glatter Rand", t: "Die Fälschung wurde mit einem Vektorprogramm gezeichnet.", raus: "wastl" },
    5: { kurz: "Die Kamera", t: "Das Foto des Täters hat 12 Megapixel.", raus: "heinz" },
    6: {
      kurz: "Der Farbklecks",
      t: "Am Rahmen klebt Orange. Dafür braucht ein Drucker Magenta und Gelb.",
      raus: "fritz",
    },
    7: {
      kurz: "Der Stick",
      t: "Die Datei ist 9 MB groß und musste auf einen USB-Stick passen.",
      raus: "frieda",
    },
    8: {
      kurz: "Die Uhrzeit",
      t: "Gespeichert am 12. April um 02:14 Uhr. Wer da schlief, war es nicht.",
      raus: "karl",
    },
    9: { kurz: "Der Brief", t: "In Spiegelschrift steht da: „Warum hängt hier nie ein Bild von mir?“" },
    10: { kurz: "Der Boden", t: "Auf dem dunklen Foto glänzt eine Spur. Sie führt quer durch den Saal." },
    11: { kurz: "Der Schatten", t: "Auf dem Kopf sind zwei Spitzen zu sehen: Ohren oder Fühler." },
    12: { kurz: "Das Tempo", t: "Der Täter schafft nur etwa 4 Meter in der Stunde." },
    14: {
      kurz: "Das Alibi",
      t: "Fionas Foto ist echt. Um 02:14 Uhr war sie an der Frauenkirche.",
      raus: "fiona",
    },
  };
  const NUMMERN = Object.keys(SPUREN).map(Number);
  const N = 14;
  const GENUG = 0.7; // so viele Aufgaben braucht man, damit das Bild im Saal hängt
  const URKUNDE = 12; // ab so vielen Bildern gibt es die Urkunde
  const ORT = "pixakothek15"; // unter diesem Namen merkt sich der Browser den Stand

  const leer = () => ({ fertig: Array(N).fill(false), spuren: {}, bilder: {} });
  let S = leer();
  let merkt = false;
  const K = () => THEMEN.i15.kapitel;

  /* ---------- Merken im Browser ---------- */
  function schreib() {
    try {
      localStorage.setItem(ORT, JSON.stringify(S));
      return true;
    } catch (e) {
      return false;
    }
  }
  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    if (d) {
      S.fertig = S.fertig.map((_, i) => !!d.fertig?.[i]);
      NUMMERN.forEach(n => d.spuren?.[n] && (S.spuren[n] = true));
      Object.entries(d.bilder || {}).forEach(([n, b]) => {
        if (n >= 1 && n <= N && /^data:image\/(png|jpeg);base64,[\w+/=]+$/.test(b)) S.bilder[n] = b;
      });
      merkt = true;
    }
  } catch (e) {
    merkt = false;
  }
  const merken = ja => {
    if (ja) return (merkt = schreib());
    merkt = false;
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      // dann war auch nichts gespeichert
    }
    return false;
  };
  const geaendert = () => merkt && schreib();
  const zaehl = () => S.fertig.filter(Boolean).length;
  const spurenzahl = () => Object.keys(S.spuren).length;
  const angefangen = () => zaehl() > 0 || spurenzahl() > 0;

  /* ---------- Eigene Bilder für den Saal ---------- */
  // c ist die Leinwand aus der Werkstatt. Kleine Pixelbilder bleiben, wie sie sind, große werden verkleinert.
  function haenge(n, c) {
    if (!c?.width) return;
    const k = document.createElement("canvas");
    const klein = c.width <= 128;
    const m = klein ? 1 : Math.min(1, 264 / c.width, 200 / c.height);
    k.width = Math.max(1, Math.round(c.width * m));
    k.height = Math.max(1, Math.round(c.height * m));
    const g = k.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, k.width, k.height);
    g.imageSmoothingQuality = "high";
    g.drawImage(c, 0, 0, k.width, k.height);
    S.bilder[n] = klein ? k.toDataURL("image/png") : k.toDataURL("image/jpeg", 0.85);
    geaendert();
  }
  K().forEach((k, i) => {
    k.schritte.forEach(s => {
      if (s.rahmen) s.bildFertig = c => haenge(i + 1, c);
    });
  });
  const gemaelde = n => {
    const b = S.bilder[n];
    return `<img${b?.startsWith("data:image/png") ? ' class="px"' : ""} src="${b || `bilder/pixakothek/r-${n}.jpg`}" alt="">`;
  };

  /* ---------- Akte ---------- */
  const raus = () => NUMMERN.filter(n => S.spuren[n] && SPUREN[n].raus).map(n => SPUREN[n].raus);
  const spur = n => {
    if (!SPUREN[n]) return;
    S.spuren[n] = true;
    geaendert();
  };
  // Der Zettel, der erscheint, sobald eine Spur gesichert ist
  const zettel = n => {
    const s = SPUREN[n];
    const wer = s.raus && LEUTE[s.raus];
    return `<div class="pk-zettel"><b>Spur ${n}: ${s.kurz}</b><p>${s.t}</p>${wer ? `<p class="raus"><img src="${wer.bild}" alt=""><span>${wer.name} scheidet aus.</span></p>` : ""}</div>`;
  };
  // Eine Karte. merkmal: nur diese Zeile zeigen, zum Beispiel "kamera"
  const MERKMALE = {
    breite: "Breite",
    programm: "Programm",
    kamera: "Kamera",
    drucker: "Drucker",
    stick: "Stick",
    april: "12. April",
  };
  const karte = (id, merkmal) => {
    const p = LEUTE[id];
    return `<img src="${p.bild}" alt=""><b>${p.name}</b><small>${merkmal ? (merkmal == "info" ? p.info : p[merkmal]) : p.tier}</small>`;
  };
  function akte() {
    const R = raus();
    let d = document.querySelector(".pk-akte");
    if (!d) {
      d = document.createElement("dialog");
      d.className = "li-dialog pk-akte";
      d.setAttribute("aria-label", "Ermittlungsakte");
      document.body.append(d);
      d.addEventListener("click", e => e.target == d && d.close());
    }
    const da = NUMMERN.filter(n => S.spuren[n]);
    d.innerHTML = `<h2>Ermittlungsakte</h2><div class="pk-aktenteile"><section><h3>Die Verdächtigen</h3><div class="pk-tafel"><table><thead><tr><th scope="col">Name</th>${Object.values(
      MERKMALE,
    )
      .map(m => `<th scope="col">${m}</th>`)
      .join("")}</tr></thead><tbody>${Object.entries(LEUTE)
      .map(
        ([id, p]) =>
          `<tr class="${R.includes(id) ? "weg" : ""}"><th scope="row"><img src="${p.bild}" alt="">${p.name}</th>${Object.keys(
            MERKMALE,
          )
            .map(m => `<td>${p[m].replace(" breit", "").replace("Megapixel", "MP")}</td>`)
            .join("")}</tr>`,
      )
      .join(
        "",
      )}</tbody></table></div></section><section><h3>Die Spuren</h3>${da.length ? `<ol class="pk-spuren">${da.map(n => `<li value="${n}"><b>${SPUREN[n].kurz}:</b> ${SPUREN[n].t}</li>`).join("")}</ol>` : "<p>Noch keine. Die erste Spur sicherst du in Stunde 1.</p>"}</section></div><p class="ziele"><button type="button" class="laden zu">Schließen</button></p>`;
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
  }

  /* ---------- Code zum Weitermachen: sieben Zeichen ohne Selbstlaute, damit keine Wörter entstehen ---------- */
  const ZEICHEN = "BCDFGHJKLMNPQRSTVWXYZ23456789";
  const B = BigInt(ZEICHEN.length);
  const LANG = 7;
  const ALLE = B ** BigInt(LANG);
  const MAL = 9184627043n;
  const DAZU = 7315846209n;
  const PROBE = 127n;
  const umkehr = (() => {
    let [a, b, x, y] = [MAL, ALLE, 1n, 0n];
    while (b) [a, b, x, y] = [b, a % b, y, x - (a / b) * y];
    return ((x % ALLE) + ALLE) % ALLE;
  })();
  const FELDER = N + NUMMERN.length; // 27 Ja-Nein-Felder
  function code() {
    let x = 0n;
    S.fertig.forEach(f => (x = x * 2n + BigInt(f)));
    NUMMERN.forEach(n => (x = x * 2n + BigInt(!!S.spuren[n])));
    x = ((x * PROBE + ((x * 41n + 23n) % PROBE)) * MAL + DAZU) % ALLE;
    let t = "";
    for (let i = 0; i < LANG; i++) {
      t = ZEICHEN[Number(x % B)] + t;
      x /= B;
    }
    return t.slice(0, 3) + "-" + t.slice(3);
  }
  // Ergebnis: true, wenn der Code stimmt. Was heute schon geschafft wurde, bleibt erhalten.
  function lies(t) {
    const z = t.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (z.length != LANG || [...z].some(c => !ZEICHEN.includes(c))) return false;
    let x = [...z].reduce((n, c) => n * B + BigInt(ZEICHEN.indexOf(c)), 0n);
    x = (((((x - DAZU) % ALLE) + ALLE) % ALLE) * umkehr) % ALLE;
    const p = x % PROBE;
    x /= PROBE;
    if ((x * 41n + 23n) % PROBE != p || x >= 2n ** BigInt(FELDER)) return false;
    for (const n of [...NUMMERN].reverse()) {
      if (x % 2n) S.spuren[n] = true;
      x /= 2n;
    }
    for (let i = N - 1; i >= 0; i--) {
      S.fertig[i] = S.fertig[i] || x % 2n == 1n;
      x /= 2n;
    }
    geaendert();
    return true;
  }

  /* ---------- Der Saal ---------- */
  const rahmen = (n, p) => {
    const da = S.fertig[n - 1];
    const innen = da ? gemaelde(n) : `<b>${n}</b>`;
    const t = `${n}: ${K()[n - 1].titel}, ${da ? "gerettet" : "noch offen"}`;
    return `<li class="${da ? "da" : ""}">${p ? `<a href="#${p}-i15-${n}" aria-label="${t}">${innen}</a>` : `<span>${innen}</span>`}</li>`;
  };
  const eingabe = () =>
    `<form class="pk-code"><label for="pk-ein">${angefangen() ? `Dein Code: <b>${code()}</b>` : "Schon angefangen? Gib deinen Code ein:"}</label><div><input id="pk-ein" type="text" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC-DEFG"${angefangen() ? ' aria-label="Anderen Code eingeben"' : ""}><button>Laden</button></div></form><label class="li-merk pk-merk"><input type="checkbox"${merkt ? " checked" : ""}> Auf meinem eigenen Gerät merken</label><p class="pk-meldung" role="status"></p>`;

  function oben(p) {
    const n = zaehl();
    const R = raus();
    const uebrig = Object.keys(LEUTE).length - R.length;
    return `<section class="pk"><div class="pk-saal"><div class="pk-oben"><div><h3>Die Pixakothek</h3><p>${n ? `<b>${n} von ${N}</b> Bildern sind gerettet.` : "In diesem Museum verändert jemand nachts die Bilder. Rette in jeder Stunde eines, dann hängt es hier. Am Ende weißt du, wer es war."}</p></div><img src="bilder/pixakothek/dachs.svg" alt="Frau Dr. Dachs, die Direktorin"></div><div class="pk-wand"><ol>${Array.from({ length: N }, (_, i) => rahmen(i + 1, p)).join("")}</ol><img src="bilder/pixakothek/wastl-schlaeft.svg" alt=""></div></div>
  <div class="pk-buero"><h3>Die Ermittlungsakte</h3><ul class="pk-koepfe">${Object.entries(LEUTE)
    .map(
      ([id, q]) =>
        `<li class="${R.includes(id) ? "weg" : ""}"><img src="${q.bild}" alt="${q.name}${R.includes(id) ? ", scheidet aus" : ""}"></li>`,
    )
    .join(
      "",
    )}</ul><p>${spurenzahl() ? `${spurenzahl() == 1 ? "Eine Spur" : `<b>${spurenzahl()} Spuren</b>`} gesichert, ${uebrig == 1 ? "ein Verdächtiger bleibt übrig" : `noch ${uebrig} Verdächtige`}.` : "Acht Verdächtige, und jeder sagt: Ich war es nicht."}</p><p class="ziele"><button type="button" class="laden hell pk-auf">Akte öffnen</button> <a class="laden hell" href="arbeitsblaetter/IT-1-5-ermittlungsakte.pdf" target="_blank" rel="noopener">Akte als PDF</a>${n >= URKUNDE ? ' <button type="button" class="laden pk-druck">Urkunde drucken</button>' : ""}</p>${eingabe()}</div></section>`;
  }

  const kachel = n => (S.fertig[n - 1] ? "Gerettet" : "");

  // stand: { geloest, von } zählt die Aufgaben der Stunde ohne „Für Schnelle“
  function schluss(n, stand) {
    const soll = Math.ceil(stand.von * GENUG);
    if (stand.geloest >= soll) S.fertig[n - 1] = true;
    geaendert();
    if (!S.fertig[n - 1]) {
      const f = soll - stand.geloest;
      return `<div class="pk-ende"><p>Damit dein Bild in die Pixakothek kommt, ${f == 1 ? "fehlt noch <b>eine Aufgabe</b>" : `fehlen noch <b>${f} Aufgaben</b>`}.</p></div>`;
    }
    const fehlt = SPUREN[n] && !S.spuren[n];
    return `<div class="pk-ende"><ol class="pk-einzeln">${rahmen(n)}</ol><div><p><b>${S.bilder[n] ? "Dein Bild" : `Bild ${n}`} hängt in der Pixakothek.</b>${fehlt ? " Die Spur aus dieser Stunde fehlt noch in deiner Akte." : ""}</p><p>Dein Code: <b class="pk-zeichen">${code()}</b><br>Schreib ihn auf. Damit machst du an jedem Computer weiter.</p><p class="ziele"><button type="button" class="laden hell pk-auf">Akte öffnen</button>${zaehl() >= URKUNDE ? '<button type="button" class="laden pk-druck">Urkunde drucken</button>' : ""}</p></div></div>`;
  }

  /* ---------- Urkunde zum Drucken. Der Name wird nicht gespeichert. ---------- */
  function drucken() {
    let d = document.querySelector(".pk-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.className = "li-dialog pk-dialog";
      d.setAttribute("aria-label", "Urkunde");
      document.body.append(d);
    }
    const heute = new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
    const geloest = S.spuren[14];
    d.innerHTML = `<div class="pk-urkunde"><p>Die Pixakothek, das Museum für digitale Bilder</p><h2>Urkunde</h2><p class="pk-name"><input type="text" placeholder="Dein Name" aria-label="Dein Name" maxlength="40" autocomplete="off"></p><p>hat <b>${zaehl()} von ${N} Bildern</b> gerettet${geloest ? " und den Fall des nächtlichen Bilderfälschers <b>gelöst</b>" : ""}.</p><ul><li>Pixelgrafik und Vektorgrafik unterscheiden</li><li>Auflösung, Farbtiefe und Dateigröße berechnen</li><li>Farben mit RGB und CMYK mischen</li><li>das passende Dateiformat wählen</li><li>zuschneiden, retuschieren und freistellen</li><li>gefälschte Bilder und Diagramme erkennen</li></ul><img class="pk-bildchen" src="bilder/pixakothek/urkunde.svg" alt=""><p class="pk-datum"><span>München, ${heute}</span><span>Unterschrift der Lehrkraft</span></p></div><p class="ziele"><button type="button" class="laden druck">Drucken</button><button type="button" class="laden hell zu">Schließen</button></p>`;
    d.querySelector(".druck").onclick = () => print();
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
  }

  function an(el, neu) {
    const q = s => el.querySelector(s);
    q(".pk-druck")?.addEventListener("click", drucken);
    q(".pk-auf")?.addEventListener("click", akte);
    q(".pk-merk input")?.addEventListener("change", e => {
      if (e.target.checked && !merken(true)) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent =
          " Dieser Browser erlaubt das Merken nicht. Nimm den Code.";
      }
      if (!e.target.checked) merken(false);
    });
    q(".pk-code")?.addEventListener("submit", e => {
      e.preventDefault();
      if (lies(q("#pk-ein").value))
        return neu?.(`Willkommen zurück! ${zaehl()} von ${N} Bildern sind gerettet.`);
      const m = q(".pk-meldung");
      m.className = "pk-meldung nein";
      m.textContent =
        "Dieser Code stimmt nicht. Er hat sieben Zeichen. Vergleiche ihn genau mit deinem Zettel.";
      q("#pk-ein").select();
    });
  }

  const fertig = n => S.fertig[n - 1];
  THEMEN.i15.extras = { oben, kachel, schluss, an, fertig, merkt: () => merkt };
  return { LEUTE, SPUREN, karte, zettel, spur, raus, akte, haenge, code, lies, stand: () => S, drucken };
})();

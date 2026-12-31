/* Café Kabelsalat: die Übersicht von Modul 1.8 mit Werkbank, eigenem PC und Code. Aussehen: css/kabelsalat.css

   Man ist Azubi bei Meister Heinz im Repair-Café. Wer 70 Prozent der Aufgaben einer Stunde löst, bekommt von der
   Kundschaft ein Teil für den eigenen PC. Nach Stunde 8 ist die Hardware komplett, danach kommt die Software dazu.
   Am Ende lässt sich der PC einschalten.

   TEILE    was es in jeder Stunde gibt: [Name, wer damit bezahlt, Bild]
   PLATZ    wo die Teile im Gehäuse sitzen. Dieselben Stellen stehen in erzeuger/bilder-1-8.py
   Die Zeichnungen der Teile stehen in bauteile.js.

   Der Code hat sieben Zeichen. Er enthält die fertigen Stunden, die Farbe, das Licht und das Hintergrundbild.
   Gespeichert wird nur, wenn man das Häkchen setzt. */
const KABELSALAT = (() => {
  const TEILE = [
    ["Gehäuse", "Karl bezahlt mit einem gebrauchten Gehäuse. Damit fängt jeder Computer an.", "t-gehaeuse"],
    ["Bildschirm", "Rosi schenkt dir ihren alten Bildschirm, dazu Tastatur und Maus.", "monitor"],
    ["Mainboard", "Frieda hat noch ein Mainboard im Baum gefunden. Ohne Nüsse.", "t-mainboard"],
    ["SSD", "Wastl gibt dir eine SSD. Dort liegt später deine ganze Software.", "t-ssd"],
    [
      "Grafikkarte",
      "Willi braucht seine zweite Grafikkarte nicht mehr. Jetzt gehört sie dir.",
      "t-grafikkarte",
    ],
    ["Prozessor", "Ella hat einen Prozessor samt Kühler dabei. Sie vergisst eben nie etwas.", "t-cpu"],
    ["Arbeitsspeicher", "Susi bringt zwei Riegel Arbeitsspeicher. Langsam, aber sicher.", "t-ram"],
    ["Netzteil", "Frau Dr. Dachs bezahlt mit einem sparsamen Netzteil.", "t-netzteil"],
    ["Betriebssystem", "Fritz hat ein Betriebssystem mit gültiger Lizenz für dich. Ehrlich!", "s-system"],
    ["Ordner", "Fiona hat dir ordentliche Ordner angelegt. Alle richtig herum.", "ordner"],
    ["Programme", "Gerda installiert dir Programme für jede Dateiart.", "s-text"],
    ["Virenschutz", "Wastl hat dazugelernt und richtet dir Virenschutz und Firewall ein.", "s-schutz"],
    ["Backup", "Frieda schenkt dir eine Platte für Sicherungskopien.", "externe-platte"],
    ["Startknopf", "Heinz schraubt die Seitenwand an. Jetzt darfst du einschalten.", "startknopf"],
  ];
  const PLATZ = {
    mainboard: [40, 44, 204, 236],
    cpu: [117, 87, 60, 60],
    kuehler: [97, 69, 96, 96],
    ram1: [192, 67, 16, 130],
    ram2: [212, 67, 16, 130],
    grafikkarte: [30, 200, 232, 72],
    netzteil: [32, 305, 156, 90],
    ssd: [246, 312, 84, 56],
  };
  // Name, Farbe, dieselbe Farbe in dunkel. Grün, Blau und Rot sind die Farben aus dem Schullogo.
  const FARBEN = [
    ["Grün", "#3aa01e", "#2a7714"],
    ["Blau", "#1d7ca1", "#125a77"],
    ["Rot", "#a5140d", "#7a0f0a"],
    ["Gelb", "#ffc933", "#d9a114"],
    ["Lila", "#7a55b8", "#5a3c8e"],
    ["Rosa", "#f07ba8", "#c9557f"],
    ["Weiß", "#f1f3f4", "#c9d1d5"],
    ["Schwarz", "#3a444b", "#262e33"],
  ];
  const LICHTER = [
    ["Warmweiß", "#fff3c4"],
    ["Grün", "#4ade5a"],
    ["Blau", "#4fb6ff"],
    ["Rot", "#ff5a4a"],
    ["Lila", "#b98cff"],
    ["Orange", "#ffa02e"],
    ["Türkis", "#2fe0c8"],
    ["Rosa", "#ff8fc4"],
  ];
  // Hintergrundbilder, 176 mal 110
  const BILDER = [
    [
      "Berge",
      '<path fill="#8ed6f8" d="M0 0h176v110H0z"/><circle cx="140" cy="24" r="11" fill="#ffd21f"/><path fill="#9aa7b0" d="M-6 96 44 30l34 42 22-26 82 60z"/><path fill="#fff" d="m44 30 14 18-8-2-7 7-7-6-6 2zM100 46l12 10-9-1-5 4-5-5z"/><path fill="#4f9e45" d="M0 84q50-18 92-4t84-6v36H0z"/>',
    ],
    [
      "Nacht",
      '<path fill="#1d2b4f" d="M0 0h176v110H0z"/><circle cx="134" cy="26" r="12" fill="#fff3c4"/><circle cx="140" cy="22" r="11" fill="#1d2b4f"/><g fill="#fff3c4"><circle cx="24" cy="18" r="1.6"/><circle cx="58" cy="34" r="1.3"/><circle cx="86" cy="14" r="1.8"/><circle cx="108" cy="42" r="1.2"/><circle cx="160" cy="52" r="1.5"/><circle cx="36" cy="50" r="1.3"/></g><path fill="#0f1830" d="M0 110V84h14V70h16v14h12V60q0-8 7-8t7 8v24h3V60q0-8 7-8t7 8v24h34V74h20v10h16V66h18v18h15v26z"/>',
    ],
    [
      "Meer",
      '<path fill="#bfe7f9" d="M0 0h176v110H0z"/><circle cx="40" cy="28" r="12" fill="#ffc933"/><path fill="#1d7ca1" d="M0 58h176v52H0z"/><path fill="#4fa8c9" d="M0 66q11-6 22 0t22 0 22 0 22 0 22 0 22 0 22 0 22 0v6H0zM0 86q11-6 22 0t22 0 22 0 22 0 22 0 22 0 22 0 22 0v6H0z"/><path fill="#a5140d" d="M96 58h44l-8 14h-28z"/><path fill="#fff" d="M116 56V22l24 32z"/>',
    ],
    [
      "Rauten",
      `<path fill="#fff" d="M0 0h176v110H0z"/><path fill="#4fa8e0" d="${Array.from({ length: 40 }, (_, i) => `M${(i % 8) * 24 - 4} ${Math.floor(i / 8) * 24 - 2}l12 12-12 12-12-12z`).join("")}"/>`,
    ],
  ];
  const N = TEILE.length;
  const GENUG = 0.7; // so viele Aufgaben braucht man für das Teil
  const URKUNDE = 12; // ab so vielen Teilen gibt es den Gesellenbrief
  const ORT = "kabelsalat18"; // unter diesem Namen merkt sich der Browser den Stand

  const S = { fertig: Array(N).fill(false), farbe: 0, licht: 2, bild: 0 };
  let merkt = false;
  const K = () => THEMEN.i18.kapitel;
  const zwischen = (x, n) => (Number.isInteger(x) && x >= 0 && x < n ? x : 0);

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
      S.farbe = zwischen(d.farbe, FARBEN.length);
      S.licht = zwischen(d.licht, LICHTER.length);
      S.bild = zwischen(d.bild, BILDER.length);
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

  /* ---------- Den PC zeichnen ---------- */
  const an = (x, y, t, k = 1) =>
    `<g transform="translate(${x} ${y})${k != 1 ? ` scale(${k})` : ""}">${t}</g>`;
  const male = (n, farbe = S.farbe) =>
    BAUTEILE[n][2].replaceAll("{F}", FARBEN[farbe][1]).replaceAll("{D}", FARBEN[farbe][2]);
  const setz = (n, art = n) => an(PLATZ[n][0], PLATZ[n][1], male(art));

  // da: Funktion, die sagt, ob Teil 1 bis 14 schon da ist. Ergebnis: Zeichnung in den Maßen 380 mal 430
  function tower(da, zu = false) {
    let t = da(1) ? male("gehaeuse") : "";
    if (da(3)) t += setz("mainboard");
    if (da(6)) t += setz("cpu") + setz("kuehler");
    if (da(7)) t += setz("ram1", "ram") + setz("ram2", "ram");
    if (da(5)) t += setz("grafikkarte");
    if (da(8)) t += setz("netzteil");
    if (da(4)) t += setz("ssd");
    if (da(8) && da(3)) t += male("kabel");
    if (zu) t += male("seitenwand");
    return t;
  }

  const FEHLT =
    '<text x="88" y="50" text-anchor="middle">Kein Betriebssystem</text><text x="88" y="66" text-anchor="middle">gefunden</text>';
  // Inhalt des Bildschirms, 176 mal 110
  function desktop(da) {
    const bild = (n, x, y, b = 24) =>
      `<image href="bilder/kabelsalat/${n}.svg" x="${x}" y="${y}" width="${b}" height="${b}"/>`;
    let t = BILDER[S.bild][1];
    if (da(10)) t += bild("ordner", 8, 6) + bild("ordner", 8, 32) + bild("ordner", 8, 58);
    if (da(11))
      t +=
        bild("s-text", 40, 6) +
        bild("s-tabelle", 40, 32) +
        bild("s-folien", 40, 58) +
        bild("s-bild", 72, 6) +
        bild("s-musik", 72, 32);
    t += '<path fill="#11181b" opacity=".82" d="M0 94h176v16H0z"/><path fill="#fff" d="M6 98h7v7H6z"/>';
    if (da(12)) t += bild("s-schutz", 142, 95, 14);
    if (da(13))
      t +=
        '<path d="M162 102v-2.500a3 3 0 0 1 6 0v2.500" fill="none" stroke="#fff" stroke-width="1.600"/><path fill="#ffc933" d="M160.500 101.500h9v6.500h-9z"/>';
    return t;
  }
  const HARDWARE = [1, 2, 3, 4, 6, 7, 8]; // ohne diese Teile bleibt der Bildschirm dunkel
  const laeuft = da => HARDWARE.every(da);
  const schirm = da =>
    male("bildschirm") +
    an(12, 12, laeuft(da) ? (da(9) ? desktop(da) : `<g class="ks-text">${FEHLT}</g>`) : "");

  const da = n => S.fertig[n - 1];
  // Die Seitenwand kommt erst dran, wenn innen nichts mehr fehlt
  const zu = () => da(14) && da(5) && HARDWARE.every(da);
  // Gestrichelter Umriss mit der Nummer der Stunde, in der es das Teil gibt
  const luecke = (n, x, y, b, h, p, nx = x + b / 2, ny = y + h / 2) =>
    da(n)
      ? ""
      : `<a href="#${p}-i18-${n}" class="ks-luecke" aria-label="${TEILE[n - 1][0]}, gibt es in Stunde ${n}">${b ? `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="9"/>` : ""}<circle cx="${nx}" cy="${ny}" r="15"/><text x="${nx}" y="${ny + 6}" text-anchor="middle">${n}</text></a>`;

  function bank(p) {
    const P = PLATZ;
    const k = 0.775;
    const pc =
      (da(1) ? "" : '<rect class="ks-hinten" x="3" y="3" width="374" height="408" rx="16"/>') +
      tower(da, zu()) +
      (zu()
        ? ""
        : luecke(1, 3, 3, 374, 408, p, 356, 384) +
          luecke(3, ...P.mainboard, p, 62, 250) +
          luecke(5, ...P.grafikkarte, p, 236, 236) +
          luecke(6, ...P.kuehler, p) +
          luecke(7, 188, 63, 44, 138, p, 210, 90) +
          luecke(8, ...P.netzteil, p) +
          luecke(4, ...P.ssd, p) +
          luecke(14, 0, 0, 0, 0, p, 359, 44));
    const rechts = da(2)
      ? schirm(da) +
        (laeuft(da)
          ? luecke(9, 0, 0, 0, 0, p, 170, 104) +
            (da(9)
              ? luecke(10, 0, 0, 0, 0, p, 32, 46) +
                luecke(11, 0, 0, 0, 0, p, 72, 46) +
                luecke(12, 0, 0, 0, 0, p, 140, 46)
              : "")
          : "")
      : luecke(2, 3, 3, 194, 128, p);
    return `<svg class="ks-bank" viewBox="0 0 1000 400" role="group" aria-label="Werkbank mit deinem PC, ${zaehl()} von ${N} Teilen sind da"><image href="bilder/kabelsalat/werkbank.svg" width="1000" height="400"/>${an(166, 48, pc, k)}${an(474, 156, rechts, 1.2)}${da(2) ? an(484, 353, male("eingabe"), 0.96) : ""}${da(13) ? an(708, 350, male("platte"), 0.86) : luecke(13, 706, 350, 70, 34, p)}<image href="bilder/kabelsalat/heinz.svg" x="792" y="176" width="200" height="203"/></svg>`;
  }

  /* ---------- Code zum Weitermachen: sieben Zeichen ohne Selbstlaute, damit keine Wörter entstehen ---------- */
  const ZEICHEN = "BCDFGHJKLMNPQRSTVWXYZ23456789";
  const B = BigInt(ZEICHEN.length);
  const LANG = 7;
  const ALLE = B ** BigInt(LANG);
  const MAL = 8245190377n;
  const DAZU = 5613907721n;
  const PROBE = 251n;
  const umkehr = (() => {
    let [a, b, x, y] = [MAL, ALLE, 1n, 0n];
    while (b) [a, b, x, y] = [b, a % b, y, x - (a / b) * y];
    return ((x % ALLE) + ALLE) % ALLE;
  })();
  // Reihenfolge im Code: 14 Stunden (je 2 Möglichkeiten), Farbe 8, Licht 8, Bild 4
  const MASSE = [...Array(N).fill(2), 8, 8, 4].map(BigInt);
  const GROESSE = MASSE.reduce((a, b) => a * b, 1n);
  function code() {
    const W = [...S.fertig.map(Number), S.farbe, S.licht, S.bild];
    let x = W.reduce((n, w, i) => n * MASSE[i] + BigInt(w), 0n);
    x = ((x * PROBE + ((x * 41n + 57n) % PROBE)) * MAL + DAZU) % ALLE;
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
    if ((x * 41n + 57n) % PROBE != p || x >= GROESSE) return false;
    const W = MASSE.map(() => 0);
    for (let i = MASSE.length - 1; i >= 0; i--) {
      W[i] = Number(x % MASSE[i]);
      x /= MASSE[i];
    }
    S.fertig = S.fertig.map((f, i) => f || W[i] == 1);
    [S.farbe, S.licht, S.bild] = W.slice(N);
    geaendert();
    return true;
  }

  /* ---------- Übersicht ---------- */
  const eingabe = () =>
    `<form class="ks-code"><label for="ks-ein">${zaehl() ? `Dein Code: <b>${code()}</b>` : "Schon angefangen? Gib deinen Code ein:"}</label><div><input id="ks-ein" type="text" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC-DEFG"${zaehl() ? ' aria-label="Anderen Code eingeben"' : ""}><button>Laden</button></div></form><label class="li-merk ks-merk"><input type="checkbox"${merkt ? " checked" : ""}> Auf meinem eigenen Gerät merken</label><p class="ks-meldung" role="status"></p>`;

  const punkte = (wort, L, was) =>
    `<div class="ks-punkte" role="group" aria-label="${wort}"><span>${wort}</span>${L.map(([n, c], i) => `<button type="button" data-was="${was}" data-n="${i}" aria-pressed="${S[was] == i}" aria-label="${n}" title="${n}"${was == "bild" ? "" : ` style="--c:${c}"`}>${was == "bild" ? `<svg viewBox="0 0 176 110" aria-hidden="true">${c}</svg>` : ""}</button>`).join("")}</div>`;
  const wahl = () => {
    const t =
      (da(1) ? punkte("Gehäuse", FARBEN, "farbe") : "") +
      (da(14) ? punkte("Licht", LICHTER, "licht") : "") +
      (da(9) && da(2) ? punkte("Hintergrund", BILDER, "bild") : "");
    return t ? `<div class="ks-wahl">${t}</div>` : "";
  };

  let adresse = "";
  function oben(p) {
    adresse = p;
    const n = zaehl();
    const text = n
      ? laeuft(da) && !da(9)
        ? "Die Hardware ist fertig, und trotzdem geht nichts. Es fehlt noch die Software."
        : n == N
          ? "Dein PC ist fertig. Drück auf den Startknopf!"
          : `<b>${n} von ${N}</b> Teilen sind da. Die Nummern zeigen dir, wo es das nächste gibt.`
      : "In diesem Repair-Café bist du Azubi bei Meister Heinz. Hilf in jeder Stunde jemandem mit seinem Computer. Bezahlt wirst du mit Teilen, und daraus wird dein eigener PC.";
    return `<section class="ks" style="--licht:${LICHTER[S.licht][1]}"><div class="ks-links"><h3>Das Café Kabelsalat</h3><p>${text}</p><div class="ks-szene">${bank(p)}</div>${wahl()}</div><div class="ks-rechts"><h3>Dein eigener PC</h3><ol class="ks-liste">${TEILE.map(([t], i) => `<li class="${S.fertig[i] ? "da" : ""}"><a href="#${p}-i18-${i + 1}">${t}</a></li>`).join("")}</ol><p class="ziele">${laeuft(da) ? '<button type="button" class="laden ks-an">Einschalten</button>' : ""}${n >= URKUNDE ? '<button type="button" class="laden hell ks-druck">Gesellenbrief drucken</button>' : ""}</p>${eingabe()}</div></section>`;
  }

  const kachel = n => (S.fertig[n - 1] ? `✓ ${TEILE[n - 1][0]}` : "");

  // stand: { geloest, von } zählt die Aufgaben der Stunde ohne „Für Schnelle“
  function schluss(n, stand) {
    const soll = Math.ceil(stand.von * GENUG);
    if (stand.geloest >= soll) S.fertig[n - 1] = true;
    geaendert();
    const [name, text, bild] = TEILE[n - 1];
    if (!da(n)) {
      const f = soll - stand.geloest;
      return `<div class="ks-ende"><p>Für das Teil aus dieser Stunde (<b>${name}</b>) ${f == 1 ? "fehlt noch <b>eine Aufgabe</b>" : `fehlen noch <b>${f} Aufgaben</b>`}.</p></div>`;
    }
    return `<div class="ks-ende"><figure><img src="bilder/kabelsalat/${bild}.svg" alt=""><figcaption>${name}</figcaption></figure><div><p>${text} Damit hat dein PC <b>${zaehl()} von ${N}</b> Teilen.</p><p>Dein Code: <b class="ks-zeichen">${code()}</b><br>Schreib ihn auf. Damit machst du an jedem Computer weiter.</p>${n == N || zaehl() >= URKUNDE ? `<p class="ziele">${laeuft(da) ? '<button type="button" class="laden ks-an">PC einschalten</button>' : ""}${zaehl() >= URKUNDE ? '<button type="button" class="laden hell ks-druck">Gesellenbrief drucken</button>' : ""}</p>` : ""}</div></div>`;
  }

  /* ---------- Einschalten ---------- */
  // Zeichnet Computer und Bildschirm in el und startet nach dem Klick auf den Knopf. alles: Fehlende Teile leiht Heinz.
  function startplatz(el, alles, fertig) {
    const leih = TEILE.filter((_, i) => !S.fertig[i]).map(t => t[0]);
    const hat = n => alles || da(n);
    const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
    el.innerHTML = `<div class="ks-start" style="--licht:${LICHTER[S.licht][1]}"><svg viewBox="0 0 760 330" role="img" aria-label="Dein PC mit Bildschirm">${an(14, 8, tower(hat, alles || zu()), 0.74)}${an(330, 10, male("bildschirm"), 1.7)}<g class="ks-inhalt" transform="translate(350.400 30.400) scale(1.7)"></g>${an(378, 288, male("eingabe"), 0.98)}</svg><p class="satz" role="status">${alles && leih.length ? `Dir ${leih.length == 1 ? "fehlt noch ein Teil" : `fehlen noch ${leih.length} Teile`}. Heinz leiht dir heute, was du brauchst.` : "Alles ist angeschlossen."}</p><p class="knoepfe"><button type="button" class="laden an">Einschalten</button></p></div>`;
    const q = s => el.querySelector(s);
    const inhalt = q(".ks-inhalt");
    const zeilen = [
      "Strom ist da.",
      "Prozessor gefunden.",
      "Arbeitsspeicher gefunden: 16 GB",
      hat(5) ? "Grafikkarte gefunden." : "Grafik kommt vom Prozessor.",
      "Tastatur und Maus gefunden.",
      "SSD gefunden: 1 TB",
      hat(9) ? "Betriebssystem wird geladen …" : "Betriebssystem wird gesucht …",
    ];
    const knopf = q("button.an");
    // Der gezeichnete Knopf am Gehäuse geht auch
    q("svg").onclick = e => e.target.closest(".knopf") && !knopf.hidden && knopf.click();
    knopf.onclick = () => {
      knopf.hidden = true;
      q(".ks-start").classList.add("an");
      q(".satz").textContent = "Der Computer wacht auf und prüft sich selbst.";
      const zeig = i => {
        if (!el.isConnected) return;
        if (i < zeilen.length) {
          inhalt.innerHTML = `<g class="ks-text">${zeilen
            .slice(0, i + 1)
            .map((z, j) => `<text x="8" y="${15 + j * 14}" class="klein">${z}</text>`)
            .join("")}</g>`;
          return setTimeout(zeig, ruhig ? 60 : i == zeilen.length - 1 ? 1500 : 620, i + 1);
        }
        if (!hat(9)) {
          inhalt.innerHTML = `<g class="ks-text">${FEHLT}</g>`;
          q(".satz").innerHTML = "Die Hardware läuft. Ein <b>Betriebssystem</b> gibt es in Stunde 9.";
          return;
        }
        inhalt.innerHTML = desktop(hat);
        q(".satz").innerHTML =
          alles || da(14)
            ? "<b>Er läuft!</b> Gebaut aus alten Teilen und mit viel neuem Wissen."
            : "<b>Er läuft!</b> Ein paar Teile fehlen noch.";
        fertig?.();
        dispatchEvent(new Event("resize"));
      };
      setTimeout(zeig, ruhig ? 0 : 500, 0);
    };
  }

  function dialog(klasse, name) {
    let d = document.querySelector("." + klasse);
    if (!d) {
      d = document.createElement("dialog");
      d.className = "li-dialog " + klasse;
      d.setAttribute("aria-label", name);
      document.body.append(d);
      d.addEventListener("click", e => e.target == d && d.close());
    }
    return d;
  }
  function einschalten() {
    const d = dialog("ks-schalter", "Dein PC");
    d.innerHTML =
      '<div></div><p class="ziele"><button type="button" class="laden hell zu">Schließen</button></p>';
    startplatz(d.firstElementChild, false);
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
  }

  /* ---------- Gesellenbrief zum Drucken. Der Name wird nicht gespeichert. ---------- */
  function drucken() {
    const d = dialog("ks-brief", "Gesellenbrief");
    const heute = new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
    d.innerHTML = `<div class="ks-urkunde"><p>Café Kabelsalat, das Repair-Café für Computer</p><h2>Gesellenbrief</h2><p class="ks-name"><input type="text" placeholder="Dein Name" aria-label="Dein Name" maxlength="40" autocomplete="off"></p><p>hat <b>${zaehl()} von ${N} Aufträgen</b> erledigt und einen eigenen PC gebaut.</p><ul><li>Computer nach dem EVA-Prinzip erklären</li><li>Geräte anschließen und Bauteile einbauen</li><li>Aufgaben von Hardware und Software zuordnen</li><li>einfache Computerprobleme lösen</li><li>Lizenzen beachten</li><li>Dateien ordnen und Daten schützen</li></ul><img class="ks-bildchen" src="bilder/kabelsalat/gesellenbrief.svg" alt=""><p class="ks-datum"><span>München, ${heute}</span><span>Unterschrift der Lehrkraft</span></p></div><p class="ziele"><button type="button" class="laden druck">Drucken</button><button type="button" class="laden hell zu">Schließen</button></p>`;
    d.querySelector(".druck").onclick = () => print();
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
  }

  function aktiv(el, neu) {
    const q = s => el.querySelector(s);
    q(".ks-druck")?.addEventListener("click", drucken);
    q(".ks-an")?.addEventListener("click", einschalten);
    q(".ks-links")?.addEventListener("click", e => {
      if (zu() && e.target.closest(".knopf")) return einschalten();
      const b = e.target.closest("[data-was]");
      if (!b) return;
      S[b.dataset.was] = +b.dataset.n;
      geaendert();
      b.parentElement.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x == b));
      q(".ks").style.setProperty("--licht", LICHTER[S.licht][1]);
      q(".ks-szene").innerHTML = bank(adresse);
      q(".ks-code b").textContent = code();
    });
    q(".ks-merk input")?.addEventListener("change", e => {
      if (e.target.checked && !merken(true)) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent =
          " Dieser Browser erlaubt das Merken nicht. Nimm den Code.";
      }
      if (!e.target.checked) merken(false);
    });
    q(".ks-code")?.addEventListener("submit", e => {
      e.preventDefault();
      if (lies(q("#ks-ein").value)) return neu?.(`Willkommen zurück! ${zaehl()} von ${N} Teilen sind da.`);
      const m = q(".ks-meldung");
      m.className = "ks-meldung nein";
      m.textContent =
        "Dieser Code stimmt nicht. Er hat sieben Zeichen. Vergleiche ihn genau mit deinem Zettel.";
      q("#ks-ein").select();
    });
  }

  const fertig = n => S.fertig[n - 1];
  THEMEN.i18.extras = { oben, kachel, schluss, an: aktiv, fertig, merkt: () => merkt };
  // Klickwege wie {Datei > Konto} werden zu kleinen Knöpfen
  THEMEN.i18.kapitel = THEMEN.i18.kapitel.map(DATEICHECK.ueberall);
  return { TEILE, PLATZ, FARBEN, tower, male, code, lies, startplatz, drucken, stand: () => S };
})();

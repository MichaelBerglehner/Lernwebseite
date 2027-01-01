/* Studio GBR: die Übersicht von Modul 1.3 mit Schaukasten, Tempokurve und Code. Aussehen: css/studio.css

   Jede Kachel ist ein Auftrag. Wer 70 Prozent der Aufgaben löst, dessen Druckstück hängt danach im Schaukasten.
   Es gibt drei Schaukästen, einen für jedes Fest: Weihnachtsbazar (Rot), Sommerfest (Grün), Abschlussfest (Blau).
   Die sieben Tempo-Checks ergeben eine Kurve, das Ziel sind 80 Anschläge pro Minute.

   Der Code hat zwölf Zeichen. Er enthält die fertigen Aufträge und die Punkte der Kurve, mehr nicht. Damit geht es
   an jedem Computer weiter. Gespeichert wird nur, wenn man das Häkchen setzt.

   Die Übersicht holt sich alles über THEMEN.i13.extras, wie beim Ardubot-Führerschein (js/bloecke/fuehrerschein.js).
   STUDIO.tippen ist der Spielstand für die Level. Sie bekommen ihn mit der Tempokurve als halter (js/tippen/level.js). */
const STUDIO = (() => {
  const FESTE = [
    { farbe: "rot", name: "Weihnachtsbazar", von: 1, bis: 5 },
    { farbe: "gruen", name: "Sommerfest", von: 6, bis: 10 },
    { farbe: "blau", name: "Abschlussfest", von: 11, bis: 14 },
  ];
  // So heißen die Druckstücke im Schaukasten
  const STUECKE = [
    "Aushang",
    "Einladung",
    "Elternbrief",
    "Bastelanleitung",
    "Speisekarte",
    "Standplan",
    "Schichtplan",
    "Plakat",
    "Lageplan",
    "Programmheft",
    "Plakat",
    "Festschrift",
    "Festprogramm, Teil 1",
    "Festprogramm",
  ];
  const N = STUECKE.length;
  const CHECKS = 7;
  const ZIEL = 80;
  const GENUG = 0.7; // so viele Aufgaben braucht man für einen fertigen Auftrag
  const URKUNDE = 12; // ab so vielen Aufträgen gibt es die Urkunde
  const ORT = "studio13"; // unter diesem Namen merkt sich der Browser den Stand

  const leer = () => ({ fertig: Array(N).fill(false), tempo: Array(CHECKS).fill(0), level: {} });
  let S = leer();
  let merkt = false;
  const zahl = (x, max) => Math.min(max, Math.max(0, Math.round(+x) || 0));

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
      S.tempo = S.tempo.map((_, i) => zahl(d.tempo?.[i], 400));
      Object.entries(d.level || {}).forEach(([k, v]) => {
        if (/^\d{1,2}-x?\d$/.test(k) && v)
          S.level[k] = {
            sterne: zahl(v.sterne, 3),
            tempo: zahl(v.tempo, 999),
            genau: zahl(v.genau, 100),
            blitz: !!v.blitz,
          };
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
  const angefangen = () => zaehl() > 0 || S.tempo.some(Boolean);

  /* ---------- Spielstand für die Level ---------- */
  const tippen = {
    level: k => S.level[k],
    setze(k, e) {
      const a = S.level[k];
      S.level[k] = {
        sterne: Math.max(a?.sterne || 0, e.sterne),
        tempo: Math.max(a?.tempo || 0, e.tempo),
        genau: Math.max(a?.genau || 0, e.genau),
        blitz: a?.blitz || !!e.blitz,
      };
      geaendert();
    },
    fehler: () => ({}),
  };

  /* ---------- Tempokurve ---------- */
  // tempo(3) liefert das Ergebnis von Check 3, tempo(3, 74) trägt es ein. Das bessere bleibt.
  function tempo(n, t) {
    if (t) {
      S.tempo[n - 1] = Math.max(S.tempo[n - 1], Math.min(400, t));
      geaendert();
    }
    return S.tempo[n - 1];
  }
  function lob(n, t) {
    const vor = S.tempo.slice(0, n - 1).filter(Boolean);
    const erster = vor[0];
    if (t >= ZIEL)
      return `<b>Ziel erreicht!</b> ${erster && t > erster ? `Das sind ${t - erster} mehr als beim ersten Mal.` : "Ab jetzt zählt: halten und genauer werden."}`;
    if (!erster)
      return `Dein erster Punkt. Bis zum Ziel fehlen noch <b>${ZIEL - t}</b> Anschläge pro Minute.`;
    if (t > Math.max(...vor)) return `<b>Dein bestes Ergebnis!</b> Noch ${ZIEL - t} bis zum Ziel.`;
    return `Nicht jeder Tag ist gleich. Bis zum Ziel fehlen noch <b>${ZIEL - t}</b>.`;
  }

  function kurve(gross) {
    const [B, H] = [420, gross ? 210 : 190];
    const [L, U, O] = [34, 26, 14];
    const max = Math.max(120, Math.ceil((Math.max(...S.tempo) + 10) / 40) * 40);
    const x = i => L + 22 + ((B - L - 40) / (CHECKS - 1)) * i;
    const y = t => H - U - (t / max) * (H - U - O);
    const P = S.tempo.map((t, i) => [x(i), y(t), t]).filter(p => p[2]);
    const linien = [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400].filter(
      t => t <= max && (max <= 160 || t % 80 == 0),
    );
    return `<svg class="st-kurve" viewBox="0 0 ${B} ${H}" role="img" aria-label="Tempokurve: ${P.length ? P.map(p => p[2]).join(", ") + " Anschläge pro Minute" : "noch keine Werte"}, Ziel ${ZIEL}">${linien
      .map(
        t =>
          `<path class="${t == ZIEL ? "ziel" : "netz"}" d="M${L} ${y(t).toFixed(1)}H${B - 6}"/><text x="${L - 7}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end">${t}</text>`,
      )
      .join(
        "",
      )}<text class="zieltext" x="${B - 8}" y="${(y(ZIEL) - 6).toFixed(1)}" text-anchor="end">Ziel</text>${S.tempo.map((_, i) => `<text x="${x(i).toFixed(1)}" y="${H - 7}" text-anchor="middle">${i + 1}</text>`).join("")}${P.length > 1 ? ["", "innen"].map(k => `<polyline class="${k}" points="${P.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")}"/>`).join("") : ""}${P.map(
      p =>
        `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7"/><text class="wert" x="${p[0].toFixed(1)}" y="${(p[1] - 12).toFixed(1)}" text-anchor="middle">${p[2]}</text>`,
    ).join("")}</svg>`;
  }

  // Bei allen Leveln dieses Moduls liegt der Spielstand hier (js/tippen/level.js)
  const halter = { stand: tippen, tempo, kurve: () => kurve(), lob };
  THEMEN.i13.kapitel.forEach(k => k.schritte.forEach(s => s.art == "tippen" && (s.halter = halter)));

  /* ---------- Code zum Weitermachen: zwölf Zeichen ohne Selbstlaute, damit keine Wörter entstehen ---------- */
  const ZEICHEN = "BCDFGHJKLMNPQRSTVWXYZ23456789";
  const B = BigInt(ZEICHEN.length);
  const LANG = 12;
  const ALLE = B ** BigInt(LANG);
  const MAL = 48271000003n;
  const DAZU = 97531864201357n;
  const STUFEN = 40n; // Tempo in Fünferschritten bis 195
  const PROBE = 127n;
  const umkehr = (() => {
    let [a, b, x, y] = [MAL, ALLE, 1n, 0n];
    while (b) [a, b, x, y] = [b, a % b, y, x - (a / b) * y];
    return ((x % ALLE) + ALLE) % ALLE;
  })();
  function code() {
    let x = 0n;
    S.fertig.forEach(f => (x = x * 2n + BigInt(f)));
    S.tempo.forEach(t => (x = x * STUFEN + BigInt(t ? Math.min(39, Math.max(1, Math.round(t / 5))) : 0)));
    x = ((x * PROBE + ((x * 37n + 11n) % PROBE)) * MAL + DAZU) % ALLE;
    let t = "";
    for (let i = 0; i < LANG; i++) {
      t = ZEICHEN[Number(x % B)] + t;
      x /= B;
    }
    return t.match(/.{4}/g).join("-");
  }
  // Ergebnis: true, wenn der Code stimmt. Was heute schon geschafft wurde, bleibt erhalten.
  function lies(t) {
    const z = t.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (z.length != LANG || [...z].some(c => !ZEICHEN.includes(c))) return false;
    let x = [...z].reduce((n, c) => n * B + BigInt(ZEICHEN.indexOf(c)), 0n);
    x = (((((x - DAZU) % ALLE) + ALLE) % ALLE) * umkehr) % ALLE;
    const p = x % PROBE;
    x /= PROBE;
    if ((x * 37n + 11n) % PROBE != p || x >= 2n ** BigInt(N) * STUFEN ** BigInt(CHECKS)) return false;
    for (let i = CHECKS - 1; i >= 0; i--) {
      const w = Number(x % STUFEN) * 5;
      // Der genaue Wert von heute geht vor, wenn er zum gerundeten passt
      if (w > S.tempo[i] + 2) S.tempo[i] = w;
      x /= STUFEN;
    }
    for (let i = N - 1; i >= 0; i--) {
      S.fertig[i] = S.fertig[i] || x % 2n == 1n;
      x /= 2n;
    }
    geaendert();
    return true;
  }

  /* ---------- Schaukasten ---------- */
  const stueck = (n, p) => {
    const da = S.fertig[n - 1];
    const t = `${n}: ${STUECKE[n - 1]}`;
    const innen = da
      ? `<img src="bilder/studio/s-${n}.jpg" alt=""><span>${STUECKE[n - 1]}</span>`
      : `<b>${n}</b><span>${STUECKE[n - 1]}</span>`;
    return `<li class="${da ? "da" : ""}${[9, 10].includes(n) ? " quer" : ""}">${p ? `<a href="#${p}-i13-${n}" aria-label="${t}, ${da ? "fertig" : "noch offen"}">${innen}</a>` : `<span>${innen}</span>`}</li>`;
  };
  const DACH =
    '<svg class="st-dach" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M.3 24.5L4 1.5h92l3.7 23z"/></svg>';
  const kasten = p =>
    `${DACH}<div class="st-kasten">${FESTE.map(
      f =>
        `<section class="${f.farbe}"><h4>${f.name}</h4><ol>${Array.from({ length: f.bis - f.von + 1 }, (_, i) => stueck(f.von + i, p)).join("")}</ol>${f.farbe == "blau" ? '<img src="bilder/studio/karl.svg" alt="">' : ""}</section>`,
    ).join("")}</div>`;

  const eingabe = () =>
    `<form class="st-code"><label for="st-ein">${angefangen() ? `Dein Code: <b>${code()}</b>` : "Schon angefangen? Gib deinen Code ein:"}</label><div><input id="st-ein" type="text" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-1234"${angefangen() ? ' aria-label="Anderen Code eingeben"' : ""}><button>Laden</button></div></form><label class="li-merk st-merk"><input type="checkbox"${merkt ? " checked" : ""}> Auf meinem eigenen Gerät merken</label><p class="st-meldung" role="status"></p>`;

  function oben(p) {
    const n = zaehl();
    return `<section class="st"><div class="st-links"><div class="st-oben"><div><h3>Der Schaukasten vor dem Sekretariat</h3><p>${n ? `<b>${n} von ${N}</b> Aufträgen sind fertig.` : "Noch ist er leer. Das Studio GBR gestaltet alles für unsere drei Feste: Frieda nimmt die Aufträge an, Karl druckt sie. Dazwischen kommst du!"}</p></div><img src="bilder/studio/frieda.svg" alt=""></div>${kasten(p)}</div>
  <div class="st-rechts"><h3>Deine Tempokurve</h3>${kurve()}${S.tempo.some(Boolean) ? "" : "<p>In sieben Stunden gibt es einen Tempo-Check. Ziel sind 80 Anschläge pro Minute.</p>"}${eingabe()}<p class="ziele"><a class="laden hell" href="arbeitsblaetter/IT-1-3-auftragsmappe.pdf" target="_blank" rel="noopener">Auftragsmappe (PDF)</a>${n >= URKUNDE ? '<button type="button" class="laden st-druck">Urkunde drucken</button>' : ""}</p></div></section>`;
  }

  const kachel = n => (S.fertig[n - 1] ? "Fertig" : "");

  // stand: { geloest, von } zählt die Aufgaben der Stunde ohne „Für Schnelle“
  function schluss(n, stand) {
    const soll = Math.ceil(stand.von * GENUG);
    if (stand.geloest >= soll) S.fertig[n - 1] = true;
    geaendert();
    if (!S.fertig[n - 1]) {
      const f = soll - stand.geloest;
      return `<div class="st-ende"><p>Damit dein Auftrag in den Schaukasten kommt, ${f == 1 ? "fehlt noch <b>eine Aufgabe</b>" : `fehlen noch <b>${f} Aufgaben</b>`}.</p></div>`;
    }
    const f = FESTE.find(f => n >= f.von && n <= f.bis);
    const komplett = S.fertig.slice(f.von - 1, f.bis).every(Boolean);
    return `<div class="st-ende"><ol class="st-einzeln ${f.farbe}">${stueck(n)}</ol><div><p><b>Auftrag ${n} ist freigegeben!</b> Karl hat ihn gedruckt und in den Schaukasten gehängt.${komplett ? ` Damit ist für das Fest <b>${f.name}</b> alles gedruckt!` : ""}</p><p>Dein Code: <b class="st-zeichen">${code()}</b><br>Schreib ihn in deine Auftragsmappe. Damit machst du an jedem Computer weiter.</p>${zaehl() >= URKUNDE ? '<p class="ziele"><button type="button" class="laden st-druck">Urkunde drucken</button></p>' : ""}</div></div>`;
  }

  /* ---------- Urkunde zum Drucken. Der Name wird nicht gespeichert. ---------- */
  function drucken() {
    let d = document.querySelector(".st-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.className = "li-dialog st-dialog";
      d.setAttribute("aria-label", "Urkunde");
      document.body.append(d);
    }
    const best = Math.max(...S.tempo);
    const heute = new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
    d.innerHTML = `<div class="st-urkunde"><img class="st-wimpel" src="bilder/studio/wimpel.png" alt=""><p>Studio GBR an der Georg-Büchner-Realschule München</p><h2>Urkunde</h2><p class="st-name"><input type="text" placeholder="Dein Name" aria-label="Dein Name" maxlength="40" autocomplete="off"></p><p>hat <b>${zaehl()} von ${N} Aufträgen</b> für den Weihnachtsbazar, das Sommerfest und das Abschlussfest gestaltet.</p><ul><li>Zeichen und Absätze formatieren</li><li>Tabellen anlegen und gestalten</li><li>Bilder und Formen einfügen</li><li>Kopf- und Fußzeilen einsetzen</li><li>Schreibregeln der DIN 5008 anwenden</li><li>${best ? `mit zehn Fingern <b>${best} Anschläge</b> pro Minute tippen` : "mit zehn Fingern tippen"}</li></ul><p class="st-datum"><span>München, ${heute}</span><img src="bilder/studio/fertig.svg" alt=""><span>Unterschrift der Lehrkraft</span></p></div><p class="ziele"><button type="button" class="laden druck">Drucken</button><button type="button" class="laden hell zu">Schließen</button></p>`;
    d.querySelector(".druck").onclick = () => print();
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
  }

  function an(el, neu) {
    const q = s => el.querySelector(s);
    q(".st-druck")?.addEventListener("click", drucken);
    q(".st-merk input")?.addEventListener("change", e => {
      if (e.target.checked && !merken(true)) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent =
          " Dieser Browser erlaubt das Merken nicht. Nimm den Code.";
      }
      if (!e.target.checked) merken(false);
    });
    q(".st-code")?.addEventListener("submit", e => {
      e.preventDefault();
      if (lies(q("#st-ein").value))
        return neu?.(`Willkommen zurück! ${zaehl()} von ${N} Aufträgen sind fertig.`);
      const m = q(".st-meldung");
      m.className = "st-meldung nein";
      m.textContent =
        "Dieser Code stimmt nicht. Er hat zwölf Zeichen. Vergleiche ihn genau mit deiner Mappe.";
      q("#st-ein").select();
    });
  }

  const unten = () =>
    '<p class="tk-lehrkraft">Für Lehrkräfte: <a href="tipptest.html">Tipptest erstellen und auswerten</a>, im Browser oder in Word</p>';

  const fertig = n => S.fertig[n - 1];
  THEMEN.i13.extras = { oben, unten, kachel, schluss, an, fertig, merkt: () => merkt };
  return { tippen, tempo, lob, kurve, code, lies, stand: () => S, drucken, ZIEL };
})();

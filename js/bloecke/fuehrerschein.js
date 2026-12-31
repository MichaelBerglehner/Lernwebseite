/* Der Ardubot-Führerschein: Übersicht und Spielstand von Modul 1.2.

   Jede Kachel ist ein Feld im Führerschein: zehn Theoriestunden mit Tieren, vier Fahrstunden mit dem Ardubot.
   Ein Feld füllt sich, wenn 70 Prozent der Aufgaben gelöst sind. Mit 80 Prozent der Sterne wird es golden.
   Mit jedem Feld gibt es neue Ohren für den virtuellen Ardubot. Ab zehn Feldern kann man den Führerschein drucken.

   Der Code hat sieben Zeichen und enthält die Felder, die Ohren und die Farbe. Damit geht es an jedem Computer
   weiter. Gespeichert wird nur, wenn man das Häkchen setzt. Dann merkt sich der Browser auch die Programme.

   Die Übersicht holt sich alles über THEMEN.i12.extras, wie bei der Linie 1.7 (js/praesentation/linie.js). */
const FUEHRERSCHEIN = (() => {
  // Bild im Feld, aus bilder/bloecke
  const FELDER = [
    "igel",
    "seite-wastl",
    "heinz",
    "seite-schnecke",
    "seite-fiona",
    "seite-rad",
    "ball",
    "seite-fuchs",
    "loewe",
    "rosi-spielt",
    "lenkrad",
    "mauer",
    "strecke",
    "flagge",
  ];
  const N = FELDER.length;
  const THEORIE = 10;
  const GENUG = 0.7; // so viele Aufgaben braucht man für ein Feld
  const GOLD = 0.8; // so viele Sterne braucht man für Gold
  const DRUCK = 10; // ab so vielen Feldern gibt es den Führerschein zum Drucken
  const ORT = "ardubot12"; // unter diesem Namen merkt sich der Browser den Spielstand

  // Ohren in der Reihenfolge, in der man sie bekommt: Kürzel, nötige Felder, Name
  const OHREN = [
    ["keine", 0, "ohne"],
    ["hase", 1, "Hasenohren"],
    ["igel", 2, "Igelstacheln"],
    ["hahn", 4, "Hahnenkamm"],
    ["baer", 6, "Bärenohren"],
    ["fuchs", 8, "Fuchsohren"],
    ["hirsch", 10, "Geweih"],
    ["einhorn", 14, "Einhorn"],
  ];
  const FARBEN = ARDUBOT_BILD.FARBEN;

  const K = () => THEMEN.i12.kapitel;
  let S = { feld: Array(N).fill(0), ohren: 0, farbe: 0 }; // feld: 0 leer, 1 geschafft, 2 Gold
  let merkt = false;

  const geschafft = () => S.feld.filter(Boolean).length;
  const gold = () => S.feld.filter(f => f == 2).length;
  const zeigAussehen = () => {
    ARDUBOT_BILD.wahl.ohren = OHREN[S.ohren][0];
    ARDUBOT_BILD.wahl.farbe = FARBEN[S.farbe];
  };

  /* ---------- Sterne einer Stunde ---------- */
  function sterne(n) {
    let hat = 0;
    let alle = 0;
    let pflicht = 0;
    K()[n - 1].schritte.forEach((s, i) => {
      if (s.art != "bloecke") return;
      hat += Math.min(s.stufen.length, BLOCKSTAND.sterne[K()[n - 1].titel + i] || 0);
      alle += s.stufen.length;
      if (!s.zusatz) pflicht += s.stufen.length;
    });
    return { hat, alle, gold: Math.ceil(pflicht * GOLD) };
  }

  /* ---------- Merken im Browser ---------- */
  function schreib() {
    try {
      localStorage.setItem(ORT, JSON.stringify({ ...S, sterne: BLOCKSTAND.sterne, prog: BLOCKSTAND.prog }));
      return true;
    } catch (e) {
      return false;
    }
  }
  const zahl = (x, max) => Math.min(max, Math.max(0, Math.round(+x) || 0));
  try {
    const d = JSON.parse(localStorage.getItem(ORT) || "null");
    if (d) {
      S = {
        feld: S.feld.map((_, i) => zahl(d.feld?.[i], 2)),
        ohren: zahl(d.ohren, OHREN.length - 1),
        farbe: zahl(d.farbe, FARBEN.length - 1),
      };
      Object.entries(d.sterne || {}).forEach(([k, v]) => (BLOCKSTAND.sterne[k] = zahl(v, 3)));
      Object.entries(d.prog || {}).forEach(([k, v]) => typeof v == "string" && (BLOCKSTAND.prog[k] = v));
      merkt = true;
    }
  } catch (e) {
    merkt = false;
  }
  zeigAussehen();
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
  addEventListener("blocksterne", () => {
    // Wer nach der Stunde noch Sterne sammelt, bekommt das Gold nachträglich
    S.feld.forEach((f, i) => {
      const s = f == 1 && sterne(i + 1);
      if (s && s.hat >= s.gold) S.feld[i] = 2;
    });
    geaendert();
  });
  addEventListener("pagehide", geaendert);

  /* ---------- Code zum Weitermachen: sieben Zeichen ohne Selbstlaute, damit keine Wörter entstehen ---------- */
  const ZEICHEN = "BCDFGHJKLMNPQRSTVWXYZ23456789";
  const B = BigInt(ZEICHEN.length);
  const LANG = 7;
  const ALLE = B ** BigInt(LANG);
  const MAL = 7919317n;
  const DAZU = 1357924680n;
  const PROBE = 53n;
  const umkehr = (() => {
    // Zahl, mit der man das Malnehmen wieder rückgängig macht
    let [a, b, x, y] = [MAL, ALLE, 1n, 0n];
    while (b) [a, b, x, y] = [b, a % b, y, x - (a / b) * y];
    return ((x % ALLE) + ALLE) % ALLE;
  })();
  function code() {
    let x = 0n;
    S.feld.forEach(f => (x = x * 3n + BigInt(f)));
    x = (x * BigInt(OHREN.length) + BigInt(S.ohren)) * BigInt(FARBEN.length) + BigInt(S.farbe);
    x = ((x * PROBE + ((x * 31n + 7n) % PROBE)) * MAL + DAZU) % ALLE;
    let t = "";
    for (let i = 0; i < LANG; i++) {
      t = ZEICHEN[Number(x % B)] + t;
      x /= B;
    }
    return t.slice(0, 3) + "-" + t.slice(3);
  }
  // Ergebnis: true, wenn der Code stimmt. Schon gefüllte Felder bleiben erhalten.
  function lies(t) {
    const z = t.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (z.length != LANG || [...z].some(c => !ZEICHEN.includes(c))) return false;
    let x = [...z].reduce((n, c) => n * B + BigInt(ZEICHEN.indexOf(c)), 0n);
    x = (((((x - DAZU) % ALLE) + ALLE) % ALLE) * umkehr) % ALLE;
    const p = x % PROBE;
    x /= PROBE;
    if ((x * 31n + 7n) % PROBE != p) return false;
    const farbe = Number(x % BigInt(FARBEN.length));
    x /= BigInt(FARBEN.length);
    const ohren = Number(x % BigInt(OHREN.length));
    x /= BigInt(OHREN.length);
    if (x >= 3n ** BigInt(N)) return false;
    for (let i = N - 1; i >= 0; i--) {
      S.feld[i] = Math.max(S.feld[i], Number(x % 3n));
      x /= 3n;
    }
    Object.assign(S, { ohren, farbe });
    zeigAussehen();
    geaendert();
    return true;
  }

  /* ---------- Bilder ---------- */
  // Am Anfang schläft der Ardubot. Sobald er gefahren wird, leuchten seine LEDs.
  const bild = (o = {}) =>
    `<svg class="fs-robo" viewBox="-116 -166 232 272" role="img" aria-label="Dein Ardubot">${ARDUBOT_BILD.vorne({ augen: geschafft() > 0, rot: S.feld.slice(THEORIE).some(Boolean), gruen: S.feld.slice(THEORIE).some(Boolean), ...o })}</svg>`;
  const zustand = f => ["leer", "silber", "gold"][f];
  const feld = (n, p) => {
    const f = S.feld[n - 1];
    const t = `${n}: ${K()[n - 1].titel}, ${["noch offen", "geschafft", "geschafft mit Gold"][f]}`;
    const innen = `<img src="bilder/bloecke/${FELDER[n - 1]}.svg" alt=""><b>${n}</b>`;
    return `<li class="${zustand(f)}">${p ? `<a href="#${p}-i12-${n}" title="${K()[n - 1].titel}" aria-label="${t}">${innen}</a>` : `<span>${innen}</span>`}</li>`;
  };
  const reihe = (von, bis, p) =>
    `<ol>${Array.from({ length: bis - von + 1 }, (_, i) => feld(von + i, p)).join("")}</ol>`;
  const karte = (p, mitte = "") =>
    `<div class="fs-karte"><p class="fs-titel"><b>Ardubot-Führerschein</b><span>Klasse 1.2</span></p><div class="fs-bild">${bild()}</div><div class="fs-felder">${mitte}<h4>Theorie</h4>${reihe(1, THEORIE, p)}<h4>Fahrstunden</h4>${reihe(THEORIE + 1, N, p)}</div></div>`;

  /* ---------- Über den Kacheln ---------- */
  const knoepfe = () =>
    `<div class="fs-wahl"><p>So sieht dein Ardubot aus. Neue Ohren bekommst du ab 1, 2, 4 und mehr Feldern.</p><div role="group" aria-label="Ohren">${OHREN.map(
      ([k, ab, name], i) => {
        const zu = geschafft() < ab;
        return `<button type="button" data-ohren="${i}" aria-pressed="${i == S.ohren}"${zu ? " disabled" : ""} title="${zu ? `${name}: ab ${ab} Feldern` : name}" aria-label="${name}${zu ? `, ab ${ab} Feldern` : ""}">${zu ? `<b>${ab}</b>` : `<svg viewBox="${i ? "-88 -158 176 176" : "-72 -100 144 144"}" aria-hidden="true">${ARDUBOT_BILD.vorne({ ohren: k })}</svg>`}</button>`;
      },
    ).join(
      "",
    )}</div><div role="group" aria-label="Farbe">${FARBEN.map((f, i) => `<button type="button" class="farbe" data-farbe="${i}" style="background:${f}" aria-pressed="${i == S.farbe}" aria-label="Farbe ${i + 1}"></button>`).join("")}</div></div>`;

  function oben(p) {
    BLOCKSTAND.hole("prefetch");
    const n = geschafft();
    return `<section class="fs">${karte(p)}<div class="fs-tafel"><h3>Mach den Ardubot-Führerschein!</h3>
  <p>${n ? `Du hast <b>${n} von ${N}</b> Feldern${gold() ? `, davon ${gold()} in Gold` : ""}.` : "Der Ardubot ist fertig gebaut. Ihm fehlt nur jemand, der ihn programmiert: du! In zehn Theoriestunden mit Tieren lernst du, wie das geht. Danach folgen vier Fahrstunden."} Jede geschaffte Stunde füllt ein Feld, viele Sterne machen es golden.</p>
  ${knoepfe()}
  <form class="fs-code"><label for="fs-ein">${n ? `Dein Code: <b>${code()}</b>` : "Schon angefangen? Gib deinen Code ein:"}</label><div><input id="fs-ein" type="text" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC-DEFG"${n ? ' aria-label="Anderen Code eingeben"' : ""}><button>Laden</button></div></form>
  <label class="li-merk fs-merk"><input type="checkbox"${merkt ? " checked" : ""}> Auf meinem eigenen Gerät merken</label>
  <p class="fs-meldung" role="status"></p>${n >= DRUCK ? '<p class="ziele"><button type="button" class="laden fs-druck">Führerschein drucken</button></p>' : ""}</div></section>`;
  }
  const unten = () =>
    '<p class="fs-lehrkraft">Für Lehrkräfte: <a href="ardubot.html">Ardubots für die Fahrstunden vorbereiten</a></p>';

  /* ---------- Auf der Kachel und am Ende einer Stunde ---------- */
  function kachel(n) {
    const f = S.feld[n - 1];
    const s = sterne(n);
    return [["", "Geschafft", "Gold"][f], s.hat ? `${s.hat} von ${s.alle} Sternen` : ""]
      .filter(Boolean)
      .join(", ");
  }

  // stand: { geloest, von } zählt die Aufgaben der Stunde ohne „Für Schnelle“
  function schluss(n, stand) {
    const s = sterne(n);
    const vorher = geschafft();
    const soll = Math.ceil(stand.von * GENUG);
    if (stand.geloest >= soll) S.feld[n - 1] = Math.max(S.feld[n - 1], s.hat >= s.gold ? 2 : 1);
    const f = S.feld[n - 1];
    const jetzt = geschafft();
    const neu = OHREN.filter(([, ab]) => ab > vorher && ab <= jetzt);
    geaendert();
    const kreis = `<ol class="fs-gross">${feld(n)}</ol>`;
    if (!f) {
      const fehlt = soll - stand.geloest;
      return `<div class="fs-ende">${kreis}<p>Für dieses Feld im Führerschein ${fehlt == 1 ? "fehlt dir noch <b>eine Aufgabe</b>" : `fehlen dir noch <b>${fehlt} Aufgaben</b>`}.</p></div>`;
    }
    const mehr = s.gold - s.hat;
    return `<div class="fs-ende">${kreis}<div><p><b>${f == 2 ? "Feld " + n + " ist golden!" : "Feld " + n + " ist geschafft!"}</b>${s.hat ? ` Du hast ${s.hat} von ${s.alle} Sternen gesammelt.` : ""}${f == 1 && mehr > 0 ? ` Mit ${mehr == 1 ? "einem Stern" : mehr + " Sternen"} mehr wird es golden.` : ""}</p>${
      neu.length
        ? `<p>Neu für deinen Ardubot: <b>${neu.map(x => x[2]).join(", ")}</b>! Auswählen kannst du das bei „Alle Kapitel“.</p>`
        : ""
    }<p>Dein Code: <b class="fs-zeichen">${code()}</b>. Schreib ihn auf, dann kannst du an jedem Computer weitermachen.</p>${
      jetzt >= DRUCK
        ? '<p class="ziele"><button type="button" class="laden fs-druck">Führerschein drucken</button></p>'
        : ""
    }</div></div>`;
  }

  /* ---------- Führerschein zum Drucken. Der Name wird nicht gespeichert. ---------- */
  function drucken() {
    let d = document.querySelector(".fs-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.className = "li-dialog fs-dialog";
      d.setAttribute("aria-label", "Ardubot-Führerschein");
      document.body.append(d);
    }
    const n = geschafft();
    const heute = new Date().toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
    const satz =
      n < N
        ? `hat ${n} von ${N} Prüfungen bestanden und darf den Ardubot programmieren.`
        : `hat alle Theorie- und Fahrstunden bestanden${gold() == N ? ", und zwar <b>mit Auszeichnung</b>," : ""} und darf den Ardubot programmieren und fahren.`;
    d.innerHTML = `${karte("", `<p class="fs-name"><input type="text" placeholder="Dein Name" aria-label="Dein Name" maxlength="40" autocomplete="off"><span>${satz}</span><small>München, ${heute}</small></p>`)}<p class="ziele"><button type="button" class="laden druck">Drucken</button><button type="button" class="laden hell zu">Schließen</button></p>`;
    d.querySelector(".druck").onclick = () => print();
    d.querySelector(".zu").onclick = () => d.close();
    d.showModal();
  }

  function an(el, neu) {
    const q = s => el.querySelector(s);
    q(".fs-druck")?.addEventListener("click", drucken);
    q(".fs-merk input")?.addEventListener("change", e => {
      if (e.target.checked && !merken(true)) {
        e.target.checked = false;
        e.target.parentElement.lastChild.textContent =
          " Dieser Browser erlaubt das Merken nicht. Nimm den Code.";
      }
      if (!e.target.checked) merken(false);
    });
    q(".fs-code")?.addEventListener("submit", e => {
      e.preventDefault();
      if (lies(q("#fs-ein").value))
        return neu?.(`Willkommen zurück! Du hast ${geschafft()} von ${N} Feldern.`);
      const m = q(".fs-meldung");
      m.className = "fs-meldung nein";
      m.textContent = "Dieser Code stimmt nicht. Er hat sieben Zeichen, zum Beispiel BCD-2FGH.";
      q("#fs-ein").select();
    });
    // Am Kasten außen herum, denn die Knöpfe werden nach jeder Wahl neu gezeichnet
    q(".fs-tafel")?.addEventListener("click", e => {
      const b = e.target.closest(".fs-wahl button");
      if (!b || b.disabled) return;
      if (b.dataset.ohren) S.ohren = +b.dataset.ohren;
      if (b.dataset.farbe) S.farbe = +b.dataset.farbe;
      zeigAussehen();
      geaendert();
      q(".fs-bild").innerHTML = bild();
      q(".fs-wahl").outerHTML = knoepfe();
      q(`[data-${b.dataset.ohren ? "ohren" : "farbe"}="${b.dataset.ohren || b.dataset.farbe}"]`)?.focus();
      const c = q(".fs-code label b");
      if (c) c.textContent = code();
    });
  }

  const fertig = n => S.feld[n - 1] > 0;
  THEMEN.i12.extras = { oben, unten, kachel, schluss, an, fertig, merkt: () => merkt };
  return { code, lies, stand: () => S, sterne, drucken };
})();

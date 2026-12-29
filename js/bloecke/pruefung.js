/* Prüfungsmodus der Blockwerkstatt, zum Beispiel für einen Leistungsnachweis.

   Hier steht nur das Programm. Die Aufgaben stecken in einer Datei, die man in der Blockwerkstatt öffnet (Pfeil nach
   oben), oder das Programm und die Aufgaben stecken zusammen in einer HTML-Datei. Dann läuft alles ohne Internet.

   Die Werkstatt sagt im Prüfungsmodus nicht, ob etwas richtig ist: keine Sterne, keine Tipps, keine Haken. Jeder darf
   sein Programm so oft laufen lassen, wie er will, und schaut selbst, was passiert. „Abgeben“ speichert eine Datei mit
   dem Namen und allen Antworten. Diese Datei kann man wieder öffnen und weiterarbeiten.

   Eine Prüfungsdatei (JSON):
     { art: "Blockprüfung", titel, gruppe: "A", fassung: "3f2a", zeit: Minuten, abgabe: "Lade sie in ByCS hoch.",
       regeln: ["…"], bild: "hamster", bilder: { hamster: "data:image/svg+xml;base64,…" }, aufgaben: [ … ] }
   Eine Aufgabe hat immer titel, punkte, text und art. In Texten macht **so** etwas fett. Dazu kommt bei
     art: "bloecke"   welt, bloecke, karten, varianten, worte, variablen, anfang wie in aufgabe.js, aber keine Lösung
     art: "feld"      welt, karte, programm: Auf welchem Feld endet der Weg?
     art: "fragen"    gruppen: [{ programm, welt: "raster", worte, fragen: [ … ] }]
                      Eine Frage ist { f: "Text", wahl: ["…", "…"] } zum Anklicken, mit liste: true als Auswahlliste,
                      { f: "Text", zahl: true } für eine Zahl oder { satz: "Python ist eine {}.", wahl: ["…"] }
   Beim Speichern kommen dazu: name, nr, sek (Arbeitszeit), kennung und antworten, je Aufgabe eine:
     bloecke { p: { ich: [Skripte] }, v: [Variablen] }, feld [Spalte, Reihe], fragen [Antwort, …], null = nichts */
const BLOCKPRUEFUNG = (() => {
  const { B, ausPython, pythonText, zaehle } = SPRACHE;
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const MERK = "blockpruefung"; // Name im Speicher des Tabs
  const pfeil =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500"/></svg>';
  const punkte = n => `${String(n).replace(".", ",")} ${n == 1 ? "Punkt" : "Punkte"}`;

  /* ---------- Dateien lesen ---------- */
  // Texte aus der Datei werden nur als Text gezeigt, **fett** ist erlaubt. Karten und Programme bleiben, wie sie sind
  const ROH = new Set([
    "karte",
    "karten",
    "programm",
    "anfang",
    "bloecke",
    "worte",
    "variablen",
    "bilder",
    "wahl",
  ]);
  const sicher = (v, k) =>
    ROH.has(k) || ["antworten", "name"].includes(k)
      ? v
      : typeof v == "string"
        ? esc(v).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
        : Array.isArray(v)
          ? v.map(w => sicher(w, k))
          : v && typeof v == "object"
            ? Object.fromEntries(Object.entries(v).map(([n, w]) => [n, sicher(w, n)]))
            : v;

  // Ein Programm aus einer Datei: nur bekannte Bausteine mit den richtigen Feldern
  const stein = x =>
    !!x &&
    typeof x == "object" &&
    Object.hasOwn(B, x.b) &&
    /^b\d+$/.test(x.id) &&
    Array.isArray(x.w) &&
    x.w.length == B[x.b].felder.length &&
    x.w.every(w => w === null || ["string", "number"].includes(typeof w) || stein(w)) &&
    (B[x.b].innen
      ? Array.isArray(x.k) && x.k.length == B[x.b].innen && x.k.every(k => Array.isArray(k) && k.every(stein))
      : !x.k);
  const programmOk = a =>
    !!a?.p &&
    Object.values(a.p).every(
      S => Array.isArray(S) && S.length && S.every(x => stein(x) && B[x.b].form == "hut"),
    ) &&
    Array.isArray(a.v) &&
    a.v.every(n => typeof n == "string" && SPRACHE.gueltig(n));

  const fragen = s => s.gruppen.flatMap(g => g.fragen);
  // Eine Antwort aus einer Datei: Passt sie nicht zur Aufgabe, zählt sie als leer
  function antwortOk(s, a) {
    if (!a) return null;
    if (s.art == "bloecke") return programmOk(a) ? { p: a.p, v: a.v } : null;
    if (s.art == "feld") return Array.isArray(a) && a.length == 2 && a.every(Number.isInteger) ? a : null;
    return Array.isArray(a)
      ? fragen(s).map((f, i) =>
          f.zahl ? (typeof a[i] == "string" ? a[i].slice(0, 8) : null) : f.wahl.includes(a[i]) ? a[i] : null,
        )
      : null;
  }

  // Text einer JSON-Datei oder einer HTML-Datei, in der die Prüfung steckt
  function lies(text) {
    const m = /<script type="application\/json" id="pruefung">([\s\S]*?)<\/script>/.exec(text);
    const x = JSON.parse(m ? m[1] : text);
    if (x.art != "Blockprüfung" || !x.aufgaben?.length) throw new Error("Das ist keine Prüfungsdatei.");
    return x;
  }

  /* ---------- Eine Aufgabe zeichnen ---------- */
  const programmBild = (code, welt, o) => {
    const K = ausPython(code, welt, o).flatMap(x => (x.b == "start" ? x.k[0] : [x]));
    return EDITOR.bild(K, o);
  };

  /* aufgabe(Element, Aufgabe, { ort, antwort, geaendert(Antwort), fest })
     ort ist ein Name für den Speicher der Werkstatt. fest: nur ansehen, zum Beispiel beim Korrigieren */
  function aufgabe(el, s, { ort, antwort, geaendert = () => {}, fest }) {
    const o = { liste: BLOCKSTAND.liste, worte: s.worte, variablen: s.variablen || [] };
    if (s.art == "bloecke") {
      const platz = ort + "/0";
      if (antwort) BLOCKSTAND.prog[platz] = JSON.stringify(antwort);
      else delete BLOCKSTAND.prog[platz];
      el.innerHTML = '<div class="bw"></div>';
      const { titel, ...rest } = s;
      BLOCKWERKSTATT.bau(
        el.firstChild,
        { ...rest, titel, stufen: [{}] },
        { ort, folie: el, pruefung: { geaendert: () => geaendert(JSON.parse(BLOCKSTAND.prog[platz])) } },
      );
      return;
    }
    if (s.art == "feld") {
      el.innerHTML = `<div class="bw vorhersage w-raster bp-feld"><div class="bw-links"><div class="bw-text"><p>${s.text}</p></div><div class="bw-tafel"><div class="bw-welt"></div></div></div><div class="bw-rechts"><div class="bp-programm"></div></div></div>`;
      const W = WELTEN.raster({ ...s.welt, ...s }, {}, 0);
      W.ansicht(el.querySelector(".bw-welt"));
      W.sicht.felder(f => !fest && geaendert(f));
      const F = el.querySelector(".bw-felder");
      if (antwort) F.querySelector(`[data-x="${antwort[0]}"][data-y="${antwort[1]}"]`)?.classList.add("an");
      if (fest) F.style.pointerEvents = "none";
      el.querySelector(".bp-programm").append(programmBild(s.programm, "raster", o));
      return;
    }
    // Fragen, auf Wunsch mit einem Programm daneben oder darüber
    const A = fragen(s).map((_, i) => antwort?.[i] ?? null);
    let nr = 0;
    const eine = f => {
      const i = nr++;
      const aus = fest ? " disabled" : "";
      const w = f.wahl?.map(t => [t, A[i] === t]);
      const liste = w =>
        `<select data-i="${i}"${aus} aria-label="${esc((f.f || f.satz).replace(/<[^>]*>|\{\}/g, " "))}"><option value="">auswählen</option>${w.map(([t, an]) => `<option${an ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
      if (f.satz) return `<p class="bp-satz">${f.satz.replace("{}", liste(w))}</p>`;
      if (f.zahl)
        return `<label class="bp-zahl"><span>${f.f}</span><input type="text" inputmode="decimal" maxlength="8" autocomplete="off" data-i="${i}" value="${esc(A[i] || "")}"${aus}></label>`;
      if (f.liste) return `<label class="bp-liste"><span>${f.f}</span>${liste(w)}</label>`;
      return `<fieldset><legend>${f.f}</legend><div>${w.map(([t, an]) => `<label><input type="radio" name="${ort}-${i}" data-i="${i}" value="${esc(t)}"${an ? " checked" : ""}${aus}><span>${esc(t)}</span></label>`).join("")}</div></fieldset>`;
    };
    const mit = s.gruppen.filter(g => g.programm).length;
    el.innerHTML = `<div class="bp-fragen g${mit}"><p class="bp-text">${s.text}</p>${s.gruppen
      .map(
        g =>
          `<section class="${g.programm ? "mit" : "ohne"}">${g.programm ? '<div class="bp-programm"></div>' : ""}<div class="bp-antworten">${g.fragen.map(eine).join("")}</div></section>`,
      )
      .join("")}</div>`;
    const P = [...el.querySelectorAll(".bp-programm")];
    s.gruppen
      .filter(g => g.programm)
      .forEach((g, i) => P[i].append(programmBild(g.programm, g.welt || "raster", { ...o, ...g })));
    el.oninput = el.onchange = e => {
      const f = e.target.closest("[data-i]");
      if (!f || fest) return;
      A[+f.dataset.i] = f.value.trim() || null;
      geaendert([...A]);
    };
  }

  /* ---------- Die Prüfung ---------- */
  let x = null; // so, wie sie in der Datei steht
  let S = []; // Aufgaben zum Anzeigen
  let A = []; // Antworten
  let wurzel = null;
  let da = 0; // aktuelle Aufgabe, nach der letzten kommt die Abgabe
  let ab = 0; // seit wann läuft die Uhr
  let gesichert = 0;
  let offen = false; // Gibt es etwas, das noch in keiner Datei steht?
  let gesagt = new Set();
  const q = s => wurzel.querySelector(s);
  const sekunden = () => (x.sek || 0) + (ab ? Math.round((Date.now() - ab) / 1000) : 0);
  const kennung = () => [...crypto.getRandomValues(new Uint8Array(6))].map(b => b.toString(36)).join("");

  // Wie weit ist eine Aufgabe? [erledigt, von]
  function stand(i) {
    const [s, a] = [S[i], A[i]];
    if (s.art == "feld") return [a ? 1 : 0, 1];
    if (s.art == "fragen") return [fragen(s).filter((_, j) => a?.[j]).length, fragen(s).length];
    const text = P =>
      Object.values(P)
        .map(K => pythonText(K, BLOCKSTAND.liste))
        .join("|");
    const leer = !a || !Object.values(a.p).some(zaehle);
    return [leer || (s.anfang && text(a.p) == text({ ich: ausPython(s.anfang, s.welt.art) })) ? 0 : 1, 1];
  }

  /* Der Tab merkt sich Name und Antworten, damit nach einem versehentlichen Neuladen nichts weg ist. Schließt man ihn,
     löscht der Browser sie. */
  let merkUhr = 0;
  const jetztMerken = () => {
    try {
      const { bilder, ...ohne } = x;
      sessionStorage.setItem(MERK, JSON.stringify({ ...ohne, sek: sekunden(), antworten: A, da, offen }));
    } catch (e) {} // Ohne Speicher geht es auch, dann hilft nur Speichern
  };
  const merke = () => {
    offen = true;
    clearTimeout(merkUhr);
    merkUhr = setTimeout(jetztMerken, 250);
  };
  const gemerkt = () => {
    try {
      const g = JSON.parse(sessionStorage.getItem(MERK));
      return g && ["titel", "gruppe", "fassung"].every(k => g[k] == x[k]) && g.name ? g : null;
    } catch (e) {
      return null;
    }
  };

  async function oeffne(text) {
    x = lies(text);
    await BLOCKSTAND.lade();
    BLOCKSTAND.bilder = Object.fromEntries(
      Object.entries(x.bilder || {}).filter(([, b]) =>
        /^data:image\/(svg\+xml|png);base64,[\w+/=]+$/.test(b),
      ),
    );
    KLANG.aus = true; // Im Klassenzimmer soll nichts hupen
    const g = x.name ? null : gemerkt();
    if (g)
      Object.assign(x, { name: g.name, nr: g.nr, sek: g.sek, kennung: g.kennung, antworten: g.antworten });
    S = x.aufgaben.map(a => sicher(a));
    A = S.map((s, i) => antwortOk(s, x.antworten?.[i]));
    da = g ? Math.min(S.length, Math.max(0, g.da | 0)) : 0;
    offen = g?.offen || false;
    gesagt = new Set();
    wurzel?.remove();
    wurzel = document.createElement("div");
    wurzel.className = "bp informatik";
    document.body.classList.add("in-pruefung");
    document.body.append(wurzel);
    document.title = `${x.titel}${x.gruppe ? ", Gruppe " + x.gruppe : ""}`;
    if (x.name) {
      los();
      hinweis(`Weiter geht’s, ${esc(x.name)}.`);
    } else {
      willkommen();
    }
  }

  function willkommen() {
    const y = sicher(x);
    ab = 0;
    wurzel.innerHTML = `<main class="bp-start"><form><h1>${y.titel}</h1><p class="bp-gross">${[y.gruppe && "Gruppe " + y.gruppe, y.zeit && y.zeit + " Minuten", punkte(x.aufgaben.reduce((n, a) => n + a.punkte, 0))].filter(Boolean).join(", ")}</p>${x.bild ? `<img src="${esc(BLOCKSTAND.bild(x.bild))}" alt="">` : ""}<label for="bp-name">Vor- und Nachname</label><input id="bp-name" type="text" maxlength="60" autocomplete="off" spellcheck="false"><p class="falsch" role="alert"></p><ul>${(y.regeln || []).map(r => `<li>${r}</li>`).join("")}</ul><div class="bp-knoepfe"><button class="bp-k haupt">Los geht’s</button><button type="button" class="bp-k weiter">Gespeicherte Datei öffnen</button></div></form></main>`;
    const f = q("input");
    q("form").onsubmit = e => {
      e.preventDefault();
      const n = f.value.replace(/\s+/g, " ").trim();
      if (n.length < 3) {
        q(".falsch").textContent = "Schreibe zuerst deinen Vor- und Nachnamen in das Feld.";
        return f.focus();
      }
      Object.assign(x, { name: n, kennung: kennung(), nr: 0, sek: 0 });
      los();
      merke();
    };
    q(".weiter").onclick = () => {
      const d = Object.assign(document.createElement("input"), { type: "file", accept: ".json,.html" });
      d.onchange = async () => {
        try {
          await oeffne(await d.files[0].text());
        } catch (e) {
          q(".falsch").textContent = "Diese Datei passt nicht. Nimm die Datei, die mit „Abgabe“ beginnt.";
        }
      };
      d.click();
    };
    f.focus();
  }

  function los() {
    ab = gesichert = Date.now();
    wurzel.innerHTML = `<header><p class="bp-wer"><b>${esc(x.name)}</b>${x.gruppe ? `<span>Gruppe ${esc(x.gruppe)}</span>` : ""}</p><nav aria-label="Aufgaben">${S.map((s, i) => `<button type="button" data-n="${i}">${i + 1}</button>`).join("")}</nav><p class="bp-zeit" role="timer"></p><button type="button" class="bp-k bp-ab">Abgeben</button></header>
<main><button type="button" class="bp-pfeil rueck"><span>${pfeil}</span>Zurück</button><div class="bp-karte"><div class="bp-titel"><h2 tabindex="-1"></h2><p></p></div><div class="bp-stapel"></div></div><button type="button" class="bp-pfeil vor"><span>${pfeil}</span><b>Weiter</b></button></main><p class="bp-hinweis" role="status" hidden></p>`;
    q("nav").onclick = e => {
      const n = e.target.closest("button")?.dataset.n;
      if (n) zeige(+n);
    };
    q(".bp-ab").onclick = () => zeige(S.length);
    q(".rueck").onclick = () => zeige(da - 1);
    q(".vor").onclick = () => (da < S.length ? zeige(da + 1) : speichere());
    zeige(da);
    uhr();
  }

  function zeige(n) {
    da = n;
    const stapel = q(".bp-stapel");
    const id = n < S.length ? "a" + n : "ende";
    let el = stapel.querySelector(`[data-id="${id}"]`);
    [...stapel.children].forEach(e => (e.hidden = e != el));
    if (!el) {
      el = document.createElement("div");
      el.className = "bp-blatt inhalt";
      el.dataset.id = id;
      stapel.append(el);
      if (n < S.length)
        aufgabe(el, S[n], {
          ort: "pruefung-" + n,
          antwort: A[n],
          geaendert: a => {
            A[n] = a;
            merke();
            nummern();
          },
        });
    }
    if (n == S.length) abgabe(el);
    const s = S[n];
    q(".bp-titel h2").textContent = "";
    q(".bp-titel h2").insertAdjacentHTML("beforeend", s ? `Aufgabe ${n + 1}: ${s.titel}` : "Abgeben");
    q(".bp-titel p").textContent = s ? punkte(s.punkte) : "";
    q(".rueck").disabled = !n;
    q(".vor").hidden = !s;
    nummern();
    dispatchEvent(new Event("folie")); // Die Werkstatt hält an und misst ihre Bausteine neu
    q(".bp-titel h2").focus({ preventScroll: true });
    if (offen) merke();
  }

  function nummern() {
    wurzel.querySelectorAll("nav button").forEach((b, i) => {
      const [m, v] = stand(i);
      b.className = m == v ? "voll" : m ? "teil" : "";
      b.setAttribute(
        "aria-label",
        `Aufgabe ${i + 1}, ${m == v ? "bearbeitet" : m ? "angefangen" : "noch leer"}`,
      );
      if (i == da) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
  }

  /* ---------- Abgeben ---------- */
  function abgabe(el, datei) {
    const L = S.map((s, i) => {
      const [m, v] = stand(i);
      const t = m == v ? "bearbeitet" : m ? `${m} von ${v} beantwortet` : "noch leer";
      return `<li class="${m == v ? "voll" : m ? "teil" : ""}"><button type="button" data-n="${i}"><b>${i + 1}</b><span>${s.titel}</span><i>${t}</i></button></li>`;
    }).join("");
    el.innerHTML = `<div class="bp-ende"><ol>${L}</ol><div class="bp-rechts">${
      datei
        ? `<h3>Gespeichert</h3><p>Deine Datei heißt <b>${esc(datei)}</b> und liegt bei den Downloads.</p><p>${sicher(x.abgabe || "Gib sie jetzt ab.")}</p><p>Willst du noch etwas ändern, dann speichere danach noch einmal und gib die Datei mit der höchsten Nummer ab.</p><button type="button" class="bp-k">Noch einmal speichern</button>`
        : `<h3>Bist du fertig?</h3><p>Links siehst du, was noch fehlt. Tippe auf eine Aufgabe, dann kommst du dorthin zurück.</p><p>Bist du fertig, dann speichere deine Arbeit.</p><button type="button" class="bp-k haupt">Speichern und abgeben</button>`
    }</div></div>`;
    el.querySelector("ol").onclick = e => {
      const n = e.target.closest("button")?.dataset.n;
      if (n) zeige(+n);
    };
    el.querySelector(".bp-k").onclick = speichere;
  }

  function speichere() {
    x.nr = (x.nr || 0) + 1;
    const inhalt = { ...x, sek: sekunden(), antworten: A };
    const name = x.name.replace(/[^\p{L}\p{N} .-]/gu, "").trim();
    const datei = `Abgabe ${x.gruppe ? x.gruppe + " " : ""}${name} ${x.nr}.json`;
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(new Blob([JSON.stringify(inhalt)], { type: "application/json" })),
      download: datei,
    });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    gesichert = Date.now();
    offen = false;
    jetztMerken();
    if (da == S.length) abgabe(q('[data-id="ende"]'), datei);
    else hinweis(`Gespeichert als <b>${esc(datei)}</b>. Du kannst weiterarbeiten.`);
  }

  /* ---------- Uhr und Hinweise ---------- */
  let hinweisUhr = 0;
  function hinweis(t, lang = 7000) {
    const h = q(".bp-hinweis");
    h.innerHTML = `${t} <button type="button" aria-label="Schließen">×</button>`;
    h.hidden = false;
    h.querySelector("button").onclick = () => (h.hidden = true);
    clearTimeout(hinweisUhr);
    hinweisUhr = setTimeout(() => (h.hidden = true), lang);
  }
  function uhr() {
    if (!wurzel?.isConnected || !ab) return;
    const rest = x.zeit ? x.zeit * 60 - sekunden() : Infinity;
    const m = Math.ceil(rest / 60);
    const z = q(".bp-zeit");
    if (x.zeit) {
      const t = rest > 0 ? `noch ${m} ${m == 1 ? "Minute" : "Minuten"}` : "Zeit ist um";
      if (z.textContent != t) z.textContent = t;
      z.classList.toggle("knapp", m <= 5);
    }
    const sag = (was, t) => {
      if (gesagt.has(was)) return;
      gesagt.add(was);
      hinweis(t, 20000);
    };
    if (rest <= 0) sag("um", "Die Zeit ist um. Klicke auf „Abgeben“ und speichere deine Arbeit.");
    else if (m <= 5) sag("fuenf", "Noch 5 Minuten. Klicke rechtzeitig auf „Abgeben“.");
    else if (offen && Date.now() - gesichert > 9e5) {
      gesichert = Date.now();
      hinweis("Speichere zwischendurch einmal: Drücke Strg + S.", 15000);
    }
  }
  setInterval(uhr, 5000);
  setInterval(() => ab && offen && jetztMerken(), 20000);

  addEventListener("keydown", e => {
    if (!ab || !wurzel?.isConnected || !(e.ctrlKey || e.metaKey) || e.altKey || e.key.toLowerCase() != "s")
      return;
    e.preventDefault();
    speichere();
  });
  addEventListener("beforeunload", e => {
    if (ab && offen && wurzel?.isConnected) e.preventDefault();
  });

  return { oeffne, aufgabe, sicher, antwortOk, fragen };
})();

/* Dateimanager und Eingabeaufforderung in Modul 1.8. Beide arbeiten auf einem erfundenen Laufwerk im Browser, am echten
   Computer passiert nichts. Aussehen: css/kabelsalat-rechner.css

   { art: "spiel", name: "dateimanager", daten: {...} } oder name: "terminal"

   baum        { "C:": { Schule: { Mathe: {}, "referat.docx": [24, "2026-11-12", "Text beim Öffnen", "jpg"] } }, "E:": {} }
               { } ist ein Ordner, [ ] ist eine Datei: Größe in KB, geändert am, Inhalt, wahre Dateiart (nur wenn die
               Endung nicht stimmt)
   namen       { "C:": "Festplatte", "E:": "USB-Stick" } Namen der Laufwerke
   ort         Ordner, der am Anfang offen ist, zum Beispiel "C:/Schule"
   auftraege   Liste, die nacheinander erscheint. Bei jedem Auftrag:
                 t         was zu tun ist
                 gut       Satz, wenn es geklappt hat
                 offen     dieser Ordner muss offen sein
                 da        diese Pfade muss es geben, * am Ende heißt: Der Ordner darf nicht leer sein
                 weg       diese Pfade darf es nicht mehr geben
                 korb      diese Namen müssen im Papierkorb liegen
                 korbleer  true: Der Papierkorb muss leer sein
                 auf       diese Datei muss geöffnet worden sein
                 versuch   diese Datei sollte sich nicht öffnen lassen, jemand muss es aber versucht haben
                 wahl      diese Datei muss angeklickt sein
                 suche     danach muss gesucht worden sein
                 nach      danach muss die Liste sortiert sein: name, art, kb oder datum
                 leer      true: In diesem Ordner darf nichts mehr übrig sein (zusammen mit pfad)
                 tipp      Tipp zu genau diesem Auftrag
   Pfade schreibt man in den Inhalten mit /, auf der Seite erscheinen sie wie in Windows mit \.

   Ohne auftraege ist es ein Dateimanager, der nichts prüft. So benutzen ihn die Leistungsnachweise:
   geaendert   Funktion, bekommt nach jedem Schritt den Stand { laufwerke, korb }. Darin ist [Name, [Inhalt]] ein Ordner
               und [Name, Nummer] eine Datei. Die Nummern gehören zu den Dateien in baum, von oben nach unten gezählt
   stand       so ein Stand, um später weiterzumachen */
{
  const VERBOTEN = /[\\/:*?"<>|]/;
  const ARTEN = {
    docx: ["Textdokument", "#1d7ca1", "Textprogramm"],
    odt: ["Textdokument", "#1d7ca1", "Textprogramm"],
    txt: ["Einfacher Text", "#7b868b", "Editor"],
    xlsx: ["Tabelle", "#3aa01e", "Tabellenprogramm"],
    pptx: ["Präsentation", "#e07b16", "Präsentationsprogramm"],
    pdf: ["PDF-Dokument", "#a5140d", "PDF-Anzeige"],
    jpg: ["Bild", "#7a55b8", "Bildanzeige"],
    png: ["Bild", "#7a55b8", "Bildanzeige"],
    gif: ["Bild", "#7a55b8", "Bildanzeige"],
    svg: ["Vektorgrafik", "#7a55b8", "Bildanzeige"],
    mp3: ["Musik", "#c9557f", "Musikplayer"],
    mp4: ["Video", "#2c363c", "Videoplayer"],
    html: ["Webseite", "#1d9c8c", "Browser"],
    exe: ["Programm", "#11181b", "Betriebssystem"],
    zip: ["Archiv", "#b58a1c", "Dateimanager"],
  };
  const endung = n => (n.includes(".") ? n.split(".").pop().toLowerCase() : "");
  const artVon = k => (k.kinder ? "Ordner" : ARTEN[endung(k.name)]?.[0] || "Unbekannt");
  const sicher = t =>
    String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  const gross = kb =>
    kb >= 1e6
      ? (kb / 1e6).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " GB"
      : kb >= 1000
        ? (kb / 1000).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " MB"
        : kb + " KB";
  const tag = d => (d ? d.split("-").reverse().join(".") : "");
  const HEUTE = () => new Date().toISOString().slice(0, 10);

  /* ---------- Das Laufwerk ---------- */
  const baue = (name, b, vater) => {
    const k = { name, vater };
    if (Array.isArray(b)) [k.kb, k.datum, k.inhalt, k.echt] = b;
    else k.kinder = Object.entries(b).map(([n, x]) => baue(n, x, k));
    return k;
  };
  function laufwerk(d) {
    const wurzel = { name: "", vater: null, kinder: [] };
    wurzel.kinder = Object.entries(d.baum).map(([n, b]) => baue(n, b, wurzel));
    const korb = { name: "Papierkorb", kinder: [], vater: null };
    const D = [];
    const zaehle = k => (k.kinder ? k.kinder.forEach(zaehle) : (k.nr = D.push(k) - 1));
    zaehle(wurzel);
    if (d.stand) {
      const hole =
        vater =>
        ([name, x, herkunft]) => {
          const k = Array.isArray(x) ? { name, vater } : { ...D[x], name, vater };
          if (Array.isArray(x)) k.kinder = x.map(hole(k));
          if (herkunft) k.herkunft = herkunft;
          return k;
        };
      wurzel.kinder = d.stand.laufwerke.map(hole(wurzel));
      korb.kinder = d.stand.korb.map(hole(korb));
    }
    const S = {
      wurzel,
      korb,
      ort: null,
      geoeffnet: "",
      versuch: "",
      wahl: new Set(),
      suche: "",
      nach: "name",
      auf: true,
    };
    S.ort = finde(S, d.ort) || wurzel.kinder[0];
    return S;
  }
  const abbild = S => {
    const kurz = k => [k.name, k.kinder ? k.kinder.map(kurz) : k.nr, ...(k.herkunft ? [k.herkunft] : [])];
    return { laufwerke: S.wurzel.kinder.map(kurz), korb: S.korb.kinder.map(kurz) };
  };
  const kind = (k, n) => k.kinder?.find(x => x.name.toLowerCase() == n.toLowerCase());
  // Pfad mit / von oben nach unten durchgehen
  function finde(S, p) {
    let k = S.wurzel;
    for (const n of String(p || "")
      .split("/")
      .filter(Boolean)) {
      k = kind(k, n);
      if (!k) return null;
    }
    return k == S.wurzel ? null : k;
  }
  const pfad = k => (k.vater?.name ? pfad(k.vater) + "/" + k.name : k.name);
  const zeigPfad = k => {
    const p = pfad(k).replace(/\//g, "\\");
    return p.endsWith(":") ? p + "\\" : p;
  };
  const steckt = (k, in_) => k == in_ || (k.vater ? steckt(k.vater, in_) : false);
  const kopie = (k, vater) => {
    const n = { ...k, vater };
    if (k.kinder) n.kinder = k.kinder.map(x => kopie(x, n));
    return n;
  };
  const loese = k => (k.vater.kinder = k.vater.kinder.filter(x => x != k));
  const haenge = (k, o) => {
    k.vater = o;
    o.kinder.push(k);
  };
  // "Notizen (2).txt", wenn es den Namen schon gibt
  const freierName = (o, n) => {
    if (!kind(o, n)) return n;
    const e = endung(n);
    const s = e ? n.slice(0, -e.length - 1) : n;
    let i = 2;
    while (kind(o, `${s} (${i})${e ? "." + e : ""}`)) i++;
    return `${s} (${i})${e ? "." + e : ""}`;
  };
  // Stand merken und zurückholen (Rückgängig)
  const merke = S => {
    const w = kopie(S.wurzel, null);
    const korb = kopie(S.korb, null);
    const o = S.ort == S.korb ? null : pfad(S.ort);
    return () => {
      S.wurzel = w;
      S.korb = korb;
      S.ort = o ? finde(S, o) || w.kinder[0] : korb;
      S.wahl = new Set();
    };
  };
  const erfuellt = (S, a) =>
    (!a.offen || (S.ort != S.korb && pfad(S.ort).toLowerCase() == a.offen.toLowerCase())) &&
    (!a.da ||
      a.da.every(p => {
        if (!p.endsWith("/*")) return finde(S, p);
        return finde(S, p.slice(0, -2))?.kinder?.length;
      })) &&
    (!a.weg || a.weg.every(p => !finde(S, p))) &&
    (!a.korb || a.korb.every(n => S.korb.kinder.some(k => k.name.toLowerCase() == n.toLowerCase()))) &&
    (!a.korbleer || !S.korb.kinder.length) &&
    (!a.auf || S.geoeffnet.toLowerCase() == a.auf.toLowerCase()) &&
    (!a.versuch || S.versuch.toLowerCase() == a.versuch.toLowerCase()) &&
    (!a.wahl || (S.wahl.size == 1 && pfad([...S.wahl][0]).toLowerCase() == a.wahl.toLowerCase())) &&
    (!a.suche || S.suche.toLowerCase().includes(a.suche)) &&
    (!a.nach || S.nach == a.nach);

  const melde = (el, t, art = "") => {
    const m = el.querySelector(".satz");
    m.className = "satz " + art;
    m.innerHTML = t;
    dispatchEvent(new Event("resize"));
  };
  const punkte = (n, da) =>
    `<span class="w18-stand" role="img" aria-label="${da} von ${n} geschafft">${Array.from({ length: n }, (_, i) => `<i class="${i < da ? "ja" : ""}"></i>`).join("")}</span>`;
  // Ablauf der Aufträge, für Dateimanager und Eingabeaufforderung gleich
  function ablauf(el, d, S, gut) {
    let nr = 0;
    const A = d.auftraege;
    const kopf = el.querySelector(".dm-auftrag");
    const zeig = () => {
      kopf.innerHTML = `${punkte(A.length, nr)}<p>${nr < A.length ? A[nr].t : `<b>${d.ende || "Alles erledigt!"}</b>`}</p>`;
      kopf.dataset.nr = nr;
      dispatchEvent(new Event("resize"));
    };
    zeig();
    return () => {
      const vorher = nr;
      let satz = "";
      while (nr < A.length && erfuellt(S, A[nr])) {
        satz = A[nr].gut || "Geschafft!";
        nr++;
        S.geoeffnet = S.versuch = "";
      }
      if (nr == vorher) return false;
      zeig();
      melde(el, satz, "ja");
      if (nr == A.length) gut?.();
      return true;
    };
  }
  const tipps = d => [
    ...(d.hilfen || []),
    el => {
      const a = d.auftraege[el.querySelector(".dm-auftrag").dataset.nr];
      return a
        ? a.tipp || "Lies den Auftrag noch einmal Wort für Wort. Stimmen Ordner und Name genau?"
        : "Alle Aufträge sind erledigt.";
    },
  ];

  /* ---------- Symbole ---------- */
  const ORDNER =
    '<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M2 5q0-2 2-2h6l3 3h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z" fill="#ffc933" stroke="#11181b" stroke-width="2.2" stroke-linejoin="round"/><path d="M3 9h20" stroke="#11181b" stroke-width="1.6"/></svg>';
  const PLATTE =
    '<svg viewBox="0 0 26 22" aria-hidden="true"><rect x="2" y="5" width="22" height="13" rx="3" fill="#c3ccd1" stroke="#11181b" stroke-width="2.2"/><circle cx="19" cy="14" r="1.8" fill="#3aa01e"/><path d="M6 14h7" stroke="#11181b" stroke-width="2"/></svg>';
  const STICK =
    '<svg viewBox="0 0 26 22" aria-hidden="true"><rect x="2" y="7" width="15" height="9" rx="2" fill="#1d7ca1" stroke="#11181b" stroke-width="2.2"/><rect x="17" y="8.6" width="7" height="6" fill="#dfe5e8" stroke="#11181b" stroke-width="2"/></svg>';
  const KORB =
    '<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M6 6h14l-1.6 14H7.6z" fill="#dfe5e8" stroke="#11181b" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 6h18M10 3h6M11 10l.5 6M15 10l-.5 6" stroke="#11181b" stroke-width="2" stroke-linecap="round"/></svg>';
  const BLATT = n => {
    const c = ARTEN[endung(n)]?.[1] || "#c3ccd1";
    return `<svg viewBox="0 0 26 22" aria-hidden="true"><path d="M6 1h9l5 5v15H6z" fill="#fff" stroke="#11181b" stroke-width="2" stroke-linejoin="round"/><path d="M15 1v5h5" fill="none" stroke="#11181b" stroke-width="1.6"/><rect x="6" y="11" width="14" height="6" fill="${c}"/></svg>`;
  };
  const symbol = k =>
    k.kinder ? (k.name.endsWith(":") ? (k.name == "C:" ? PLATTE : STICK) : ORDNER) : BLATT(k.name);

  /* ---------- Dateimanager ---------- */
  const SPALTEN = [
    ["name", "Name"],
    ["datum", "Geändert"],
    ["art", "Typ"],
    ["kb", "Größe"],
  ];
  WERKZEUGE.dateimanager = {
    titel: "Dateimanager",
    klasse: "w18",
    tipps,
    bau(el, d, gut) {
      const S = laufwerk(d);
      const offen = new Set([S.wurzel.kinder[0].name]);
      const zurueck = []; // besuchte Ordner
      const undo = [];
      let ablage = null; // { art: "kopieren" oder "ausschneiden", namen: [Knoten] }
      let umbenennen = null;
      let anker = null;
      let faellt = 1; // 1 aufsteigend, -1 absteigend
      const KNOEPFE = [
        ["neu", "Neuer Ordner", ""],
        ["name", "Umbenennen", "F2"],
        ["aus", "Ausschneiden", "Strg + X"],
        ["kop", "Kopieren", "Strg + C"],
        ["ein", "Einfügen", "Strg + V"],
        ["weg", "Löschen", "Entf"],
      ];
      el.innerHTML = `${d.auftraege ? '<div class="dm-auftrag" data-nr="0"></div>' : ""}<div class="dm" tabindex="-1"><div class="dm-oben"><button type="button" data-k="zurueck" aria-label="Zurück" title="Zurück">←</button><button type="button" data-k="hoch" aria-label="Ein Ordner nach oben" title="Ein Ordner nach oben">↑</button><button type="button" data-k="undo" aria-label="Rückgängig" title="Rückgängig (Strg + Z)">↶</button><div class="dm-pfad" role="navigation" aria-label="Pfad"></div><input type="search" class="dm-suche" placeholder="Suchen" aria-label="In diesem Ordner suchen"></div><div class="dm-leiste">${KNOEPFE.map(([k, t, s]) => `<button type="button" data-k="${k}"${s ? ` title="${s}"` : ""}>${t}</button>`).join("")}</div><div class="dm-teile"><div class="dm-baum" role="tree" aria-label="Ordner"></div><div class="dm-liste"></div></div><p class="dm-status"></p><div class="dm-datei" hidden></div><div class="dm-menue" hidden role="menu"></div></div><div class="w18-fuss"><p class="satz" role="status">Doppelklick öffnet einen Ordner oder eine Datei.</p></div>`;
      const q = s => el.querySelector(s);
      const pruef = d.auftraege ? ablauf(el, d, S, gut) : () => false;
      let sichtbar = [];
      const imKorb = () => S.ort == S.korb;

      const sortiert = L => {
        const w = k =>
          S.nach == "kb"
            ? k.kinder
              ? -1
              : k.kb
            : S.nach == "datum"
              ? k.datum || ""
              : S.nach == "art"
                ? artVon(k)
                : "";
        return [...L].sort(
          (a, b) =>
            !!b.kinder - !!a.kinder ||
            (w(a) < w(b) ? -faellt : w(a) > w(b) ? faellt : 0) ||
            a.name.localeCompare(b.name, "de", { numeric: true }) * (S.nach == "name" ? faellt : 1),
        );
      };
      const alleIn = k => k.kinder.flatMap(x => (x.kinder ? [x, ...alleIn(x)] : [x]));
      // Nach jedem Klick wird neu gezeichnet. Der Tastaturfokus bleibt dabei im Dateimanager,
      // sonst kämen Strg + V und die Pfeiltasten nach einem Klick in den Baum nicht mehr an.
      const halte = zeichne => {
        const a = document.activeElement;
        const drin = q(".dm").contains(a);
        const p = drin && a.closest(".dm-ast")?.dataset.p;
        zeichne();
        const jetzt = document.activeElement;
        if (!drin || (jetzt != document.body && !jetzt.disabled)) return;
        const ast = p && [...el.querySelectorAll(".dm-ast")].find(x => x.dataset.p == p);
        const b = ast?.querySelector(a.classList.contains("dreh") ? ".dreh:not(.leer)" : ".ast");
        (b || q(".dm")).focus({ preventScroll: true });
      };
      const zeigBaum = () => {
        const ast = (k, tiefe) => {
          const auf = offen.has(pfad(k)) || (!imKorb() && steckt(S.ort, k) && S.ort != k);
          const O = k.kinder
            .filter(x => x.kinder)
            .sort((a, b) => a.name.localeCompare(b.name, "de", { numeric: true }));
          return `<div role="treeitem" aria-expanded="${O.length ? auf : ""}" aria-selected="${k == S.ort}" class="dm-ast" data-p="${sicher(pfad(k))}" style="--t:${tiefe}"><button type="button" class="dreh${O.length ? "" : " leer"}" aria-label="Unterordner zeigen">${auf ? "▾" : "▸"}</button><button type="button" class="ast">${symbol(k)}<span>${sicher(k.name)}${tiefe ? "" : ` <small>${d.namen?.[k.name] || ""}</small>`}</span></button></div>${auf ? O.map(x => ast(x, tiefe + 1)).join("") : ""}`;
        };
        q(".dm-baum").innerHTML =
          S.wurzel.kinder.map(k => ast(k, 0)).join("") +
          `<div role="treeitem" aria-selected="${imKorb()}" class="dm-ast korb" data-p="korb" style="--t:0"><button type="button" class="dreh leer" aria-label="Unterordner zeigen"></button><button type="button" class="ast">${KORB}<span>Papierkorb${S.korb.kinder.length ? ` (${S.korb.kinder.length})` : ""}</span></button></div>`;
      };
      // Ist die Liste zu breit, fallen Spalten weg: zuerst der Typ, dann das Datum. Was ein Auftrag braucht, bleibt.
      const schmal = () => {
        const L = q(".dm-liste");
        L.classList.remove("ohne-art", "ohne-datum", "ohne-kb");
        for (const k of ["art", "datum", "kb"]) {
          if (L.scrollWidth <= L.clientWidth + 1) break;
          if (!d.auftraege?.some(a => a.nach == k)) L.classList.add("ohne-" + k);
        }
      };
      const zeig = () => {
        halte(zeichne);
        schmal();
        d.geaendert?.(abbild(S));
      };
      const zeichne = () => {
        zeigBaum();
        // Pfadleiste: jeder Teil lässt sich anklicken
        const T = [];
        if (!imKorb()) for (let k = S.ort; k.name; k = k.vater) T.unshift(k);
        q(".dm-pfad").innerHTML = imKorb()
          ? "<b>Papierkorb</b>"
          : T.map(k => `<button type="button" data-p="${sicher(pfad(k))}">${sicher(k.name)}</button>`).join(
              "<i>\\</i>",
            ) + (T.length == 1 ? "<i>\\</i>" : "");
        sichtbar = sortiert(
          S.suche
            ? alleIn(S.ort).filter(k => k.name.toLowerCase().includes(S.suche.toLowerCase()))
            : S.ort.kinder,
        );
        q(".dm-liste").innerHTML =
          `<table><thead><tr>${SPALTEN.map(([k, t]) => `<th scope="col" class="${k}"><button type="button" data-n="${k}">${t}${S.nach == k ? (faellt > 0 ? " ▴" : " ▾") : ""}</button></th>`).join("")}</tr></thead><tbody>${sichtbar
            .map(
              (k, i) =>
                `<tr data-i="${i}"${k.kinder ? ' class="ordner"' : ""} aria-selected="${S.wahl.has(k)}"><td class="name">${symbol(k)}${umbenennen == k ? `<input type="text" value="${sicher(k.name)}" spellcheck="false" autocomplete="off" aria-label="Neuer Name">` : `<span>${sicher(k.name)}</span>${S.suche && k.vater != S.ort ? `<small>in ${sicher(zeigPfad(k.vater))}</small>` : ""}`}</td><td class="datum">${tag(k.datum)}</td><td class="art">${artVon(k)}</td><td class="kb">${k.kinder ? "" : gross(k.kb)}</td></tr>`,
            )
            .join(
              "",
            )}</tbody></table>${sichtbar.length ? "" : `<p class="dm-nichts">${S.suche ? "Nichts gefunden" : imKorb() ? "Der Papierkorb ist leer." : "Dieser Ordner ist leer."}</p>`}`;
        const n = sichtbar.length;
        q(".dm-status").textContent =
          `${n} ${n == 1 ? "Element" : "Elemente"}${S.wahl.size ? `, ${S.wahl.size} ausgewählt` : ""}${ablage ? `. ${ablage.art == "kopieren" ? "Kopiert" : "Ausgeschnitten"}: ${ablage.namen.map(k => k.name).join(", ")}` : ""}`;
        const w = S.wahl.size;
        const an = {
          zurueck: zurueck.length,
          hoch: !imKorb() && S.ort.vater?.name,
          neu: !imKorb() && !S.suche,
          name: w == 1 && !imKorb(),
          aus: w && !imKorb(),
          kop: w && !imKorb(),
          ein: ablage && !imKorb(),
          weg: w || (imKorb() && S.korb.kinder.length),
          undo: undo.length,
        };
        el.querySelectorAll("[data-k]").forEach(b => (b.disabled = !an[b.dataset.k]));
        q('[data-k="weg"]').textContent = imKorb() ? (w ? "Zurückholen" : "Papierkorb leeren") : "Löschen";
        const f = q(".dm-liste input");
        if (f) {
          f.focus({ preventScroll: true });
          const e = endung(umbenennen.name);
          f.setSelectionRange(0, umbenennen.kinder || !e ? f.value.length : f.value.length - e.length - 1);
        }
      };
      const fertig = (t, art) => {
        zeig();
        if (!pruef() && t) melde(el, t, art);
      };
      const geh = (k, merk = true) => {
        if (merk && k != S.ort) zurueck.push(S.ort);
        S.ort = k;
        S.wahl = new Set();
        S.suche = "";
        umbenennen = null;
        anker = null;
        q(".dm-suche").value = "";
        if (k != S.korb) offen.add(pfad(k));
        fertig();
      };
      const vorher = () => {
        undo.push(merke(S));
        if (undo.length > 40) undo.shift();
      };
      const oeffne = k => {
        if (imKorb())
          return melde(el, "Im Papierkorb lässt sich nichts öffnen. Hol die Datei zuerst zurück.", "nein");
        if (k.kinder) return geh(k);
        const e = endung(k.name);
        const [, farbe, prog] = ARTEN[e] || ["", "#7b868b", ""];
        const falsch = !prog || (k.echt && k.echt != e);
        S.geoeffnet = falsch ? "" : pfad(k);
        S.versuch = falsch ? pfad(k) : "";
        const F = q(".dm-datei");
        F.hidden = false;
        F.innerHTML = `<div class="blatt" style="--k:${farbe}"><p class="titel"><b>${sicher(k.name)}</b><span>${prog || "?"}</span><button type="button" aria-label="Schließen">✕</button></p><div class="innen">${
          falsch
            ? prog
              ? `<p class="kaputt"><b>Die Datei lässt sich nicht öffnen.</b><br>Das Programm „${prog}“ kann mit dem Inhalt nichts anfangen. Vielleicht stimmt die Endung nicht.</p>`
              : `<p class="kaputt"><b>Womit soll diese Datei geöffnet werden?</b><br>Das Betriebssystem kennt die Endung „${e ? "." + sicher(e) : "(keine)"}“ nicht.</p>`
            : k.inhalt || "<p>Hier steht noch nichts.</p>"
        }</div></div>`;
        F.querySelector("button").focus({ preventScroll: true });
        if (!pruef())
          melde(el, falsch ? "Oje, eine Fehlermeldung." : `„${k.name}“ ist offen.`, falsch ? "nein" : "");
      };
      const loesche = () => {
        vorher();
        if (imKorb()) {
          const L = S.wahl.size ? [...S.wahl] : null;
          if (!L) {
            S.korb.kinder = [];
            S.wahl = new Set();
            return fertig("Der Papierkorb ist leer. Jetzt sind die Dateien wirklich weg.");
          }
          L.forEach(k => {
            loese(k);
            const ziel = finde(S, k.herkunft) || S.wurzel.kinder[0];
            k.name = freierName(ziel, k.name);
            haenge(k, ziel);
          });
          S.wahl = new Set();
          return fertig(
            `${L.map(k => `„${sicher(k.name)}“`).join(", ")} ${L.length == 1 ? "liegt" : "liegen"} wieder am alten Platz.`,
          );
        }
        const L = [...S.wahl];
        L.forEach(k => {
          k.herkunft = pfad(k.vater);
          loese(k);
          haenge(k, S.korb);
        });
        S.wahl = new Set();
        if (ablage?.namen.some(k => L.includes(k))) ablage = null;
        fertig(
          `${L.length == 1 ? `„${sicher(L[0].name)}“ liegt` : L.length + " Elemente liegen"} jetzt im Papierkorb.`,
        );
      };
      // Verschieben oder kopieren, gibt false zurück, wenn es nicht geht
      const lege = (L, ziel, kopieren) => {
        const drin = L.find(k => k.kinder && steckt(ziel, k));
        if (drin) {
          melde(el, "Ein Ordner kann nicht in sich selbst liegen.", "nein");
          return false;
        }
        if (!kopieren && L.every(k => k.vater == ziel)) return false;
        const doppelt = !kopieren && L.find(k => k.vater != ziel && kind(ziel, k.name));
        if (doppelt) {
          melde(
            el,
            `In „${sicher(ziel.name)}“ gibt es schon „${sicher(doppelt.name)}“. Zwei gleiche Namen in einem Ordner gehen nicht.`,
            "nein",
          );
          return false;
        }
        vorher();
        L.forEach(k => {
          if (kopieren) {
            const n = kopie(k, ziel);
            n.name = freierName(ziel, k.name);
            haenge(n, ziel);
          } else if (k.vater != ziel) {
            loese(k);
            haenge(k, ziel);
          }
        });
        S.wahl = new Set();
        fertig(
          `${L.length == 1 ? `„${sicher(L[0].name)}“` : L.length + " Elemente"} ${kopieren ? "kopiert nach" : "verschoben nach"} <b>${sicher(zeigPfad(ziel))}</b>`,
        );
        return true;
      };
      const benenne = f => {
        const k = umbenennen;
        if (!k) return;
        const n = f.value.trim();
        const abbruch = t => {
          melde(el, t, "nein");
          f.focus();
        };
        if (!n) return abbruch("Ein Name darf nicht leer sein.");
        const v = n.match(VERBOTEN);
        if (v)
          return abbruch(
            `Das Zeichen <b>${sicher(v[0])}</b> ist in Namen verboten. Es hat eine eigene Bedeutung.`,
          );
        const da = kind(k.vater, n);
        if (da && da != k) return abbruch(`Den Namen „${sicher(n)}“ gibt es in diesem Ordner schon.`);
        umbenennen = null;
        if (n == k.name) return zeig();
        vorher();
        const alt = k.name;
        // vorher() hat eine Kopie gemerkt, k ist noch der Knoten im Baum
        k.name = n;
        if (!k.kinder && endung(alt) != endung(n))
          return fertig(
            `Achtung, die Endung ist jetzt eine andere. Vorher: ${sicher(endung(alt)) || "keine"}, jetzt: ${sicher(endung(n)) || "keine"}.`,
          );
        fertig(`Heißt jetzt „${sicher(n)}“.`);
      };
      const TAT = {
        zurueck: () => {
          let k = zurueck.pop();
          if (k && k != S.korb) k = finde(S, pfad(k));
          if (k) geh(k, false);
        },
        hoch: () => S.ort.vater?.name && geh(S.ort.vater),
        neu: () => {
          vorher();
          const k = { name: freierName(S.ort, "Neuer Ordner"), kinder: [], datum: HEUTE() };
          haenge(k, S.ort);
          S.wahl = new Set([k]);
          umbenennen = k;
          zeig();
          melde(el, "Tippe den Namen ein und drücke Enter.");
        },
        name: () => {
          if (S.wahl.size != 1) return;
          umbenennen = [...S.wahl][0];
          if (umbenennen.vater == S.wurzel) return (umbenennen = null);
          zeig();
          melde(
            el,
            umbenennen.kinder
              ? "Tippe den neuen Namen ein und drücke Enter."
              : "Tippe den neuen Namen ein und drücke Enter. Die Endung nach dem Punkt lässt du stehen.",
          );
        },
        aus: () => {
          ablage = { art: "ausschneiden", namen: [...S.wahl] };
          zeig();
          melde(el, "Ausgeschnitten. Öffne jetzt den Zielordner und klicke auf „Einfügen“.");
        },
        kop: () => {
          ablage = { art: "kopieren", namen: [...S.wahl] };
          zeig();
          melde(el, "Kopiert. Öffne jetzt den Zielordner und klicke auf „Einfügen“.");
        },
        ein: () => {
          if (!ablage || imKorb()) return;
          const L = ablage.namen.filter(k => k.vater);
          if (lege(L, S.ort, ablage.art == "kopieren") && ablage?.art == "ausschneiden") {
            ablage = null;
            zeig();
          }
        },
        weg: loesche,
        undo: () => {
          const u = undo.pop();
          if (!u) return;
          u();
          ablage = null;
          umbenennen = null;
          fertig("Der letzte Schritt ist rückgängig gemacht.");
        },
        oeffnen: () => S.wahl.size == 1 && oeffne([...S.wahl][0]),
      };
      const waehle = (i, e) => {
        const k = sichtbar[i];
        if (e.ctrlKey || e.metaKey) {
          if (S.wahl.has(k)) S.wahl.delete(k);
          else S.wahl.add(k);
        } else if (e.shiftKey && anker !== null) {
          S.wahl = new Set(sichtbar.slice(Math.min(anker, i), Math.max(anker, i) + 1));
          return;
        } else S.wahl = new Set([k]);
        anker = i;
      };
      const menue = q(".dm-menue");
      const menueZu = () => (menue.hidden = true);

      el.addEventListener("click", e => {
        if (!e.target.closest(".dm-menue")) menueZu();
        const F = e.target.closest(".dm-datei");
        if (F) {
          if (e.target == F || e.target.closest("button")) {
            F.hidden = true;
            q(".dm").focus({ preventScroll: true });
          }
          return;
        }
        const t = e.target.closest("[data-k]");
        if (t) {
          menueZu();
          return TAT[t.dataset.k]?.();
        }
        const n = e.target.closest("[data-n]");
        if (n) {
          faellt = S.nach == n.dataset.n ? -faellt : n.dataset.n == "kb" || n.dataset.n == "datum" ? -1 : 1;
          S.nach = n.dataset.n;
          return fertig();
        }
        const a = e.target.closest(".dm-ast");
        if (a) {
          const k = a.dataset.p == "korb" ? S.korb : finde(S, a.dataset.p);
          if (e.target.closest(".dreh")) {
            if (offen.has(a.dataset.p)) offen.delete(a.dataset.p);
            else offen.add(a.dataset.p);
            return halte(zeigBaum);
          }
          return geh(k);
        }
        const p = e.target.closest(".dm-pfad [data-p]");
        if (p) return geh(finde(S, p.dataset.p));
        if (e.target.closest(".dm-liste input")) return;
        const z = e.target.closest("tr[data-i]");
        if (z) {
          waehle(+z.dataset.i, e);
          return fertig();
        }
        if (e.target.closest(".dm-liste") && S.wahl.size) {
          S.wahl = new Set();
          zeig();
        }
      });
      // Der erste Klick baut die Liste neu auf. Deshalb zählt hier, ob die Zeile dieselbe ist, nicht das Element.
      let letzter = { i: -1, z: 0 };
      el.addEventListener("pointerup", e => {
        const z = e.target.closest("tr[data-i]");
        if (!z || e.button || e.ctrlKey || e.shiftKey || e.target.closest("input")) return;
        const jetzt = e.timeStamp;
        if (letzter.i == z.dataset.i && jetzt - letzter.z < 520) {
          const k = sichtbar[z.dataset.i];
          letzter = { i: -1, z: 0 };
          return setTimeout(() => k && oeffne(k));
        }
        letzter = { i: z.dataset.i, z: jetzt };
      });
      el.addEventListener("contextmenu", e => {
        if (!e.target.closest(".dm-teile") || e.target.closest("input")) return;
        e.preventDefault();
        const z = e.target.closest("tr[data-i]");
        if (z && !S.wahl.has(sichtbar[z.dataset.i])) {
          S.wahl = new Set([sichtbar[z.dataset.i]]);
          anker = +z.dataset.i;
        }
        if (!z && e.target.closest(".dm-liste")) S.wahl = new Set();
        fertig();
        const L = S.wahl.size
          ? imKorb()
            ? [["weg", "Zurückholen"]]
            : [
                ["oeffnen", "Öffnen"],
                ["aus", "Ausschneiden"],
                ["kop", "Kopieren"],
                ["name", "Umbenennen"],
                ["weg", "Löschen"],
              ]
          : imKorb()
            ? [["weg", "Papierkorb leeren"]]
            : [
                ["neu", "Neuer Ordner"],
                ["ein", "Einfügen"],
              ];
        menue.innerHTML = L.map(
          ([k, t]) =>
            `<button type="button" role="menuitem" data-k="${k}"${(k == "ein" && !ablage) || (k == "oeffnen" && S.wahl.size > 1) || (k == "name" && S.wahl.size > 1) ? " disabled" : ""}>${t}</button>`,
        ).join("");
        menue.hidden = false;
        const r = q(".dm").getBoundingClientRect();
        const f = r.width / q(".dm").offsetWidth || 1;
        menue.style.left =
          Math.min((e.clientX - r.left) / f, q(".dm").offsetWidth - menue.offsetWidth - 8) + "px";
        menue.style.top =
          Math.min((e.clientY - r.top) / f, q(".dm").offsetHeight - menue.offsetHeight - 8) + "px";
      });
      el.addEventListener("keydown", e => {
        const f = e.target.closest(".dm-liste input");
        if (f) {
          e.stopPropagation();
          if (e.key == "Enter") {
            e.preventDefault();
            benenne(f);
          }
          if (e.key == "Escape") {
            umbenennen = null;
            zeig();
          }
          return;
        }
        if (e.target.closest(".dm-suche")) return e.stopPropagation();
        if (!e.target.closest(".dm")) return;
        if (!q(".dm-datei").hidden) {
          if (e.key == "Escape") {
            q(".dm-datei").hidden = true;
            q(".dm").focus({ preventScroll: true });
          }
          return;
        }
        const s = e.ctrlKey || e.metaKey;
        const k = e.key.toLowerCase();
        const t = s
          ? { x: "aus", c: "kop", v: "ein", z: "undo" }[k]
          : {
              f2: "name",
              delete: "weg",
              backspace: "hoch",
              enter: S.wahl.size && !e.target.closest("button") ? "oeffnen" : "",
            }[k];
        if (t && (["ein", "undo", "hoch"].includes(t) || S.wahl.size)) {
          e.preventDefault();
          return TAT[t]();
        }
        if (s && k == "a") {
          e.preventDefault();
          S.wahl = new Set(sichtbar);
          return fertig();
        }
        if (k == "arrowright" || k == "arrowleft") {
          // klappt im Baum auf und zu und blättert hier nie die Seite um
          e.preventDefault();
          e.stopPropagation();
          const a = e.target.closest(".dm-ast");
          if (!a || a.querySelector(".dreh.leer")) return;
          if (k == "arrowright") offen.add(a.dataset.p);
          else offen.delete(a.dataset.p);
          return halte(zeigBaum);
        }
        if (k == "arrowdown" || k == "arrowup") {
          e.preventDefault();
          e.stopPropagation();
          if (!sichtbar.length) return;
          const i = Math.max(0, Math.min(sichtbar.length - 1, (anker ?? -1) + (k == "arrowdown" ? 1 : -1)));
          waehle(i, { shiftKey: e.shiftKey });
          if (!e.shiftKey) anker = i;
          fertig();
          q(".dm").focus({ preventScroll: true });
        }
      });
      el.addEventListener("focusout", e => {
        const f = e.target.closest?.(".dm-liste input");
        // Klick daneben übernimmt den Namen, wie im echten Dateimanager
        if (f && umbenennen && f.isConnected)
          setTimeout(() => umbenennen && f.isConnected && document.activeElement != f && benenne(f));
      });
      q(".dm-suche").oninput = e => {
        S.suche = e.target.value.trim();
        S.wahl = new Set();
        fertig();
      };
      // Ziehen: auf einen Ordner in der Liste, im Baum, in der Pfadleiste oder auf den Papierkorb
      const zielVon = t =>
        t.dataset.i !== undefined
          ? sichtbar[t.dataset.i]
          : t.dataset.p == "korb"
            ? S.korb
            : finde(S, t.dataset.p);
      let zug = [];
      ziehbar(
        q(".dm"),
        "tr[data-i]",
        "tr.ordner, .dm-ast, .dm-pfad [data-p]",
        (g, t, e) => {
          const ziel = zielVon(t);
          const L = zug;
          if (ziel == S.korb) {
            S.wahl = new Set(L);
            return loesche();
          }
          // Auf ein anderes Laufwerk wird kopiert, im selben Laufwerk verschoben. Strg kopiert immer.
          const wo = k => (k.vater?.name ? wo(k.vater) : k.name);
          lege(L, ziel, e.ctrlKey || wo(ziel) != wo(L[0]));
        },
        {
          geist: g => {
            const k = sichtbar[g.dataset.i];
            zug = S.wahl.has(k) ? [...S.wahl] : [k];
            return zug.length > 1 ? `${zug.length} Elemente` : sicher(k.name);
          },
          erlaubt: (g, t) => {
            const z = zielVon(t);
            return !imKorb() && !zug.includes(z);
          },
        },
      );
      zeig();
      new ResizeObserver(schmal).observe(q(".dm-liste"));
      if (d.satz) melde(el, d.satz);
    },
  };

  /* ---------- Eingabeaufforderung ---------- */
  const HILFE = [
    ["dir", "zeigt, was im Ordner liegt"],
    ["cd Ordner", "geht in einen Ordner, cd .. geht nach oben"],
    ["mkdir Name", "legt einen Ordner an"],
    ["ren alt neu", "benennt um"],
    ["copy Datei Ordner", "kopiert"],
    ["move Datei Ordner", "verschiebt"],
    ["del Datei", "löscht eine Datei"],
    ["type Datei", "zeigt den Text"],
    ["tree", "zeigt den Baum"],
  ];
  WERKZEUGE.terminal = {
    titel: "Eingabeaufforderung",
    klasse: "w18",
    tipps,
    bau(el, d, gut) {
      const S = laufwerk(d);
      const alt = [];
      let nr = 0;
      el.innerHTML = `<div class="dm-auftrag" data-nr="0"></div><div class="dm-konsole"><div class="aus" aria-live="polite"></div><form><label for="dm-befehl"></label><input id="dm-befehl" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div><div class="w18-fuss"><p class="satz" role="status">Tippe einen Befehl und drücke Enter. <b>help</b> zeigt alle Befehle, die Tabulatortaste ergänzt Namen.</p></div>`;
      const q = s => el.querySelector(s);
      const pruef = ablauf(el, d, S, gut);
      const schreib = t => {
        q(".aus").insertAdjacentHTML("beforeend", `<pre>${t}</pre>`);
        q(".aus").scrollTop = 1e6;
      };
      // Pfad auflösen: relativ, mit .., mit \ oder / und mit Laufwerk
      const geh = p => {
        let k = S.ort;
        let t = p.replace(/\//g, "\\");
        if (/^[a-z]:/i.test(t)) {
          k = kind(S.wurzel, t.slice(0, 2));
          t = t.slice(2);
        } else if (t.startsWith("\\")) while (k.vater?.name) k = k.vater;
        for (const n of t.split("\\").filter(Boolean)) {
          if (n == ".") continue;
          k = n == ".." ? (k?.vater?.name ? k.vater : k) : k && kind(k, n);
          if (!k) return null;
        }
        return k;
      };
      const teile = z => [...z.matchAll(/"([^"]*)"|(\S+)/g)].map(m => m[1] ?? m[2]);
      const fehlt = n => `Das System kann „${sicher(n)}“ nicht finden.`;
      const BEFEHL = {
        help: () => HILFE.map(([b, t]) => `${b.padEnd(20)}${t}`).join("\n"),
        cls: () => {
          q(".aus").innerHTML = "";
          return "";
        },
        dir: ([p]) => {
          const o = p ? geh(p) : S.ort;
          if (!o?.kinder) return fehlt(p);
          const L = [...o.kinder].sort(
            (a, b) => !!b.kinder - !!a.kinder || a.name.localeCompare(b.name, "de"),
          );
          return `Verzeichnis von ${sicher(zeigPfad(o))}\n${L.map(k => `${tag(k.datum).padEnd(12)}${(k.kinder ? "&lt;DIR&gt;" : gross(k.kb)).padEnd(k.kinder ? 18 : 12)}${sicher(k.name)}`).join("\n") || "(leer)"}`;
        },
        cd: ([p]) => {
          if (!p) return sicher(zeigPfad(S.ort));
          const o = geh(p);
          if (!o?.kinder) return fehlt(p);
          S.ort = o;
          return "";
        },
        mkdir: ([n]) => {
          if (!n) return "Wie soll der Ordner heißen? Beispiel: mkdir Mathe";
          if (VERBOTEN.test(n)) return "Dieser Name enthält ein verbotenes Zeichen.";
          if (kind(S.ort, n)) return `„${sicher(n)}“ gibt es schon.`;
          haenge({ name: n, kinder: [], datum: HEUTE() }, S.ort);
          return "";
        },
        ren: ([a, b]) => {
          if (!a || !b) return "So geht es: ren alterName neuerName";
          const k = kind(S.ort, a);
          if (!k) return fehlt(a);
          if (VERBOTEN.test(b)) return "Der neue Name enthält ein verbotenes Zeichen.";
          if (kind(S.ort, b)) return `„${sicher(b)}“ gibt es schon.`;
          k.name = b;
          return "";
        },
        copy: ([a, b]) => trage(a, b, true),
        move: ([a, b]) => trage(a, b, false),
        del: ([a]) => {
          if (!a) return "Welche Datei? Beispiel: del alt.txt";
          const k = geh(a);
          if (!k) return fehlt(a);
          if (k.kinder) return "Das ist ein Ordner. Ordner löscht man mit rmdir.";
          loese(k);
          return "";
        },
        rmdir: ([a]) => {
          const k = a && geh(a);
          if (!k?.kinder) return fehlt(a || "");
          if (k.kinder.length) return "Der Ordner ist nicht leer.";
          if (steckt(S.ort, k)) return "In diesem Ordner bist du gerade.";
          loese(k);
          return "";
        },
        type: ([a]) => {
          const k = a && geh(a);
          if (!k || k.kinder) return fehlt(a || "");
          S.geoeffnet = pfad(k);
          return /^(txt|html)$/.test(endung(k.name))
            ? sicher((k.inhalt || "").replace(/<[^>]*>/g, "")) || "(leer)"
            : "PK♥♦¶◘☺§÷ø¤… Das ist keine Textdatei. So sieht ihr Inhalt für Menschen aus.";
        },
        tree: () => {
          const ast = (k, v) =>
            k.kinder
              .filter(x => x.kinder)
              .map(
                (x, i, L) =>
                  `${v}${i == L.length - 1 ? "└───" : "├───"}${sicher(x.name)}\n${ast(x, v + (i == L.length - 1 ? "    " : "│   "))}`,
              )
              .join("");
          return `${sicher(zeigPfad(S.ort))}\n${ast(S.ort, "")}`.trimEnd();
        },
      };
      BEFEHL.md = BEFEHL.mkdir;
      BEFEHL.rename = BEFEHL.ren;
      BEFEHL.rd = BEFEHL.rmdir;
      BEFEHL.chdir = BEFEHL.cd;
      function trage(a, b, kopieren) {
        if (!a || !b) return `So geht es: ${kopieren ? "copy" : "move"} Datei Zielordner`;
        const k = geh(a);
        if (!k) return fehlt(a);
        const z = geh(b);
        if (!z?.kinder) return `Der Zielordner „${sicher(b)}“ existiert nicht.`;
        if (kind(z, k.name)) return `Dort gibt es „${sicher(k.name)}“ schon.`;
        if (k.kinder && steckt(z, k)) return "Ein Ordner kann nicht in sich selbst liegen.";
        if (kopieren) haenge(kopie(k, z), z);
        else {
          loese(k);
          haenge(k, z);
        }
        return `        1 ${k.kinder ? "Ordner" : "Datei"} ${kopieren ? "kopiert" : "verschoben"}.`;
      }
      const prompt = () => (q("label").textContent = zeigPfad(S.ort) + ">");
      q("form").onsubmit = e => {
        e.preventDefault();
        const f = q("input");
        const z = f.value.trim();
        schreib(`${sicher(zeigPfad(S.ort))}&gt;${sicher(z)}`);
        f.value = "";
        if (!z) return;
        alt.push(z);
        nr = alt.length;
        // Auch „cd..“ und „C:“ versteht die echte Eingabeaufforderung
        const w = teile(z.replace(/^cd(\.\.|\\)/i, "cd $1"));
        const b = w.shift().toLowerCase();
        const t = /^[a-z]:$/.test(b)
          ? BEFEHL.cd([b])
          : BEFEHL[b]
            ? BEFEHL[b](w)
            : `Der Befehl „${sicher(b)}“ ist falsch geschrieben oder unbekannt. help zeigt alle Befehle.`;
        if (t) schreib(t);
        prompt();
        pruef();
      };
      q("input").onkeydown = e => {
        e.stopPropagation();
        const f = e.target;
        if (e.key == "ArrowUp" || e.key == "ArrowDown") {
          e.preventDefault();
          nr = Math.max(0, Math.min(alt.length, nr + (e.key == "ArrowUp" ? -1 : 1)));
          f.value = alt[nr] || "";
        }
        if (e.key == "Tab" && !e.shiftKey && /\s\S+$/.test(f.value)) {
          const w = f.value.match(/\S+$/)[0].replace(/"/g, "");
          const i = w.replace(/\//g, "\\").lastIndexOf("\\");
          const o = i < 0 ? S.ort : geh(w.slice(0, i + 1));
          const k = o?.kinder?.find(x => x.name.toLowerCase().startsWith(w.slice(i + 1).toLowerCase()));
          if (!k) return;
          e.preventDefault();
          const n = w.slice(0, i + 1) + k.name;
          f.value = f.value.slice(0, -f.value.match(/\S+$/)[0].length) + (n.includes(" ") ? `"${n}"` : n);
        }
      };
      q(".dm-konsole").onclick = () =>
        getSelection().isCollapsed && q("input").focus({ preventScroll: true });
      prompt();
    },
  };
}

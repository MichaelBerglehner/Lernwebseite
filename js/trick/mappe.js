/* Die Trickmappe in Modul 2.8.2 (Filmpalast): vom Einfall bis zum Rückblick, vier Blätter für ein Team.
   Aussehen: css/projektmappe.css (pm-), css/film.css (fb-) und css/trick.css (tm-).

   Nichts wird verschickt. Die Mappe liegt im Arbeitsspeicher und auf Wunsch als Datei (eine HTML-Seite zum Lesen, Drucken, Abgeben
   und Wiederöffnen) oder mit Häkchen im Browser dieses Geräts.

   TRICKMAPPE.d                  die Daten, Aufbau siehe leer()
   TRICKMAPPE.zeig(el, blatt, o) setzt ein Blatt in eine Seite der Stunde: "idee", "board", "plan" oder "ende"
                                 o.gut wird aufgerufen, sobald alles Wichtige dasteht
   TRICKMAPPE.datei(d)           die fertige HTML-Seite, TRICKMAPPE.lies(text) liest sie wieder */
const TRICKMAPPE = (() => {
  const ORT = "trickmappe282";
  const { esc, frage, lade } = MAPPE;
  const TECHNIK = {
    knete: ["Knete", "Figuren verformen sich. Nehmt ein Drahtgerüst für dünne Beine."],
    lege: ["Legetrick", "Flache Teile aus Papier, Kamera von oben."],
    bau: ["Bausteine", "Stehen von selbst und lassen sich genau versetzen."],
    ding: ["Dinge", "Stifte, Büroklammern oder Obst werden lebendig."],
    pixi: ["Menschen", "Ihr selbst seid die Puppen. Das heißt Pixilation."],
  };
  const AKTE = ["Anfang", "Wunsch", "Problem", "Noch schlimmer", "Überraschung", "Schluss"];
  const SET = {
    fest: "Die Kamera steht fest und lässt sich nicht verschieben.",
    marke: "Klebeband zeigt, wo Kamera und Kulisse stehen.",
    licht: "Nur Lampen, kein Sonnenlicht vom Fenster. Sonst flackert der Film.",
    grund: "Der Hintergrund füllt das ganze Bild, und die Figur hebt sich davon ab.",
    akku: "Das Gerät ist geladen und steht auf „Nicht stören“.",
    hand: "Vor jedem Foto: Hände weg!",
  };
  const PRUEF = {
    story: "Man versteht die Geschichte, auch ohne Erklärung.",
    fluss: "Die Bewegungen laufen gleichmäßig, nichts springt.",
    bild: "Kamera und Licht bleiben gleich, keine Hand ist zu sehen.",
    ton: "Ton, Geräusche oder Musik passen zum Bild.",
    titel: "Es gibt einen Vorspann und einen Abspann mit unseren Vornamen.",
  };
  const URTEIL = ["", "noch nicht", "geht so", "gut", "sehr gut"];
  const TEMPO = 4; // so viele Fotos schafft ein Team in der Minute, wenn es nichts anderes weiß

  const leer = () => ({
    v: 1,
    da: false,
    zeit: 0,
    team: ["", "", ""],
    klasse: "",
    titel: "",
    technik: "",
    wer: "", // Hauptfigur
    will: "",
    aber: "", // Was kommt dazwischen?
    schluss: "",
    sek: 20,
    fps: 8,
    bilder: AKTE.map(() => ({ bild: "", was: "", ton: "", s: 0, wer: -1 })), // wer: Regie, Nummer im Team
    tempo: 0, // Fotos je Minute aus dem Testdreh
    minuten: 50, // so lange kann das Team drehen
    set: {},
    dinge: [
      { t: "", wer: "" },
      { t: "", wer: "" },
      { t: "", wer: "" },
    ],
    pruef: {}, // Selbsteinschätzung 1 bis 4
    film: null, // { zahl, dauer, ton, name } aus dem Studio
    arbeit: ["", "", ""],
    gut: "",
    schwer: "",
    naechstes: "",
  });

  const M = { d: leer(), esc, TECHNIK, AKTE, SET, PRUEF, URTEIL };
  const hoerer = new Set();
  let merkt = false;
  let offen = false;
  let uhr = 0;

  /* ---------- Einlesen: nur übernehmen, was in eine Trickmappe gehört ---------- */
  const text = (t, n = 300) => (typeof t == "string" || typeof t == "number" ? String(t).slice(0, n) : "");
  const zahl = (x, a, b, sonst) => (Number.isFinite(+x) ? Math.min(b, Math.max(a, Math.round(+x))) : sonst);
  const bildOk = b => (typeof b == "string" && b.length < 2e6 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b) ? b : ""); // prettier-ignore
  const drei = L => [0, 1, 2].map(i => text((Array.isArray(L) ? L : [])[i], 200));
  function sauber(q) {
    const d = { ...leer(), da: true, zeit: +q?.zeit || 0 };
    for (const k of ["klasse", "titel", "wer", "will", "aber", "schluss", "gut", "schwer", "naechstes"]) d[k] = text(q?.[k]); // prettier-ignore
    d.team = drei(q?.team).map(n => n.slice(0, 24));
    d.arbeit = drei(q?.arbeit);
    d.technik = Object.hasOwn(TECHNIK, q?.technik) ? q.technik : "";
    d.sek = zahl(q?.sek, 5, 120, 20);
    d.fps = zahl(q?.fps, 4, 24, 8);
    d.tempo = zahl(q?.tempo, 0, 60, 0);
    d.minuten = zahl(q?.minuten, 5, 600, 50);
    const B = (Array.isArray(q?.bilder) ? q.bilder : []).slice(0, 20).map(b => ({ bild: bildOk(b?.bild), was: text(b?.was, 160), ton: text(b?.ton, 100), s: zahl(b?.s, 0, 60, 0), wer: zahl(b?.wer, -1, 2, -1) })); // prettier-ignore
    if (B.length) d.bilder = B;
    for (const k in SET) if (q?.set?.[k] === true) d.set[k] = true;
    for (const k in PRUEF) if (q?.pruef?.[k]) d.pruef[k] = zahl(q.pruef[k], 1, 4, 1);
    d.dinge = (Array.isArray(q?.dinge) ? q.dinge : []).slice(0, 12).map(z => ({ t: text(z?.t, 60), wer: text(z?.wer, 24) })); // prettier-ignore
    while (d.dinge.length < 3) d.dinge.push({ t: "", wer: "" });
    if (q?.film) d.film = { zahl: zahl(q.film.zahl, 0, 9999, 0), dauer: Math.max(0, +q.film.dauer || 0), ton: zahl(q.film.ton, 0, 99, 0), name: text(q.film.name, 80) }; // prettier-ignore
    return d;
  }
  M.sauber = sauber;

  /* ---------- Merken, sichern, öffnen ---------- */
  const schreib = () => {
    try {
      localStorage.setItem(ORT, JSON.stringify(M.d));
      offen = false;
      return true;
    } catch (e) {
      return false; // gesperrt oder voll
    }
  };
  try {
    const alt = localStorage.getItem(ORT);
    if (alt) {
      M.d = sauber(JSON.parse(alt));
      merkt = true;
    }
  } catch (e) {
    merkt = false;
  }
  M.merkt = () => merkt;
  M.merken = ja => {
    if (ja) return (merkt = schreib());
    try {
      localStorage.removeItem(ORT);
    } catch (e) {
      // dann war auch nichts gespeichert
    }
    return (merkt = false);
  };
  M.lausche = f => (hoerer.add(f), () => hoerer.delete(f));
  const melde = art => hoerer.forEach(f => f(art));
  M.aendere = (f, art = "") => {
    f(M.d);
    M.d.da = true;
    M.d.zeit = Math.max(Date.now(), M.d.zeit + 1);
    offen = true;
    clearTimeout(uhr);
    if (merkt)
      uhr = setTimeout(() => {
        merkt = schreib();
        melde(merkt ? "gemerkt" : "voll");
      }, 400);
    melde(art);
  };
  const inhalt = () =>
    !!(M.d.wer || M.d.titel || M.d.team.some(Boolean) || M.d.bilder.some(b => b.bild || b.was));
  addEventListener("beforeunload", e => M.d.da && offen && inhalt() && e.preventDefault());

  M.leute = (d = M.d) => d.team.map(n => n.trim()).filter(Boolean);
  M.fotos = (d = M.d) => Math.round(sekunden(d) * d.fps);
  const sekunden = d => d.bilder.reduce((a, b) => a + b.s, 0) || d.sek;
  M.sekunden = sekunden;
  M.drehzeit = (d = M.d) => Math.ceil(M.fotos(d) / (d.tempo || TEMPO));
  M.dateiname = (d = M.d) =>
    `Trickmappe ${d.titel || M.leute(d).join(" ") || "ohne Titel"} ${d.klasse}`
      .replace(/[^\p{L}\p{N} _.-]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, 80) + ".html"; // prettier-ignore
  M.speichern = () => {
    lade(M.datei(M.d), M.dateiname());
    offen = false;
    M.letzte = new Date();
    melde("gespeichert");
  };
  M.lies = t => {
    const m = t.match(/<script type="application\/json" id="trickmappe">([\s\S]*?)<\/script>/);
    try {
      const d = m && JSON.parse(m[1]);
      return d?.v ? sauber(d) : null;
    } catch (e) {
      return null;
    }
  };
  M.nimm = async (datei, fertig) => {
    const d = M.lies(datei.size < 3e7 ? await datei.text().catch(() => "") : "");
    if (!d) return fertig?.(`„${esc(datei.name)}“ ist keine Trickmappe. Such die Datei, die mit „Trickmappe“ beginnt.`, false); // prettier-ignore
    const los = () => {
      M.d = d;
      offen = false;
      M.letzte = null;
      if (merkt) schreib();
      melde("");
      fertig?.(`Die Trickmappe „${esc(d.titel || M.leute(d).join(", ") || "ohne Titel")}“ ist offen.`, true);
    };
    if (!(M.d.da && inhalt() && M.d.zeit != d.zeit && (offen || M.d.zeit > d.zeit + 1000))) return los();
    frage(M.d.zeit > d.zeit ? "Die Datei ist älter als die Mappe, die hier offen ist. Trotzdem öffnen?" : "Hier ist noch eine Mappe offen, die nicht gespeichert ist. Trotzdem öffnen?", [["Offene Mappe behalten", () => {}, true], ["Die Datei öffnen", los]]); // prettier-ignore
  };
  M.oeffnen = fertig => {
    const f = document.createElement("input");
    f.type = "file";
    f.accept = ".html,.htm,text/html";
    f.hidden = true;
    document.body.append(f);
    f.onchange = () => {
      const datei = f.files[0];
      f.remove();
      if (datei) M.nimm(datei, fertig);
    };
    f.oncancel = () => f.remove();
    f.click();
  };

  /* ---------- Bausteine der Blätter ---------- */
  const D = () => M.d;
  const voll = (t, n = 3) => String(t || "").trim().length >= n;
  const hol = p => p.split(".").reduce((o, k) => o?.[k], D());
  const setz = (p, w) =>
    M.aendere(d => {
      const L = p.split(".");
      const k = L.pop();
      const o = L.reduce((a, j) => a[j], d);
      o[k] = typeof o[k] == "number" ? +w || 0 : w;
    }, "text");
  // o: { n: Beschriftung, p: Beispiel, z: Zeilen, m: höchstens so viele Zeichen, b: für den Screenreader }
  const feld = (pfad, o = {}) => {
    const a = `data-f="${pfad}" maxlength="${o.m || 200}" placeholder="${esc(o.p || "")}"${o.b ? ` aria-label="${esc(o.b)}"` : ""} autocomplete="off"`; // prettier-ignore
    const w = esc(hol(pfad) ?? "");
    const f = o.z ? `<textarea rows="${o.z}" ${a}>${w}</textarea>` : `<input type="text" ${a} value="${w}">`;
    return o.n ? `<label class="pm-l">${o.n}${f}</label>` : f;
  };
  const wahl = (pfad, K, n) => `<label class="pm-l">${n}<select data-f="${pfad}">${K.map(([k, t]) => `<option value="${k}"${hol(pfad) == k ? " selected" : ""}>${t}</option>`).join("")}</select></label>`; // prettier-ignore
  const haken = (k, t) => `<label class="pm-haken"><input type="checkbox" data-set="${k}"${D().set[k] ? " checked" : ""}><span>${t}</span></label>`; // prettier-ignore
  const minuten = n => (n == 1 ? "1 Minute" : `${n} Minuten`);

  const S = {};
  S.idee = {
    fertig: d =>
      M.leute(d).length > 0 && !!d.technik && [d.wer, d.will, d.aber, d.schluss].every(t => voll(t, 6)),
    fehlt: d =>
      !M.leute(d).length
        ? "Wer ist im Team? Vornamen genügen."
        : !d.technik
          ? "Womit dreht ihr? Tippt auf eine Karte."
          : !voll(d.wer, 6)
            ? "Wer ist die Hauptfigur?"
            : !voll(d.will, 6)
              ? "Was will sie?"
              : !voll(d.aber, 6)
                ? "Was kommt dazwischen?"
                : "Wie endet der Film? Am besten anders, als man denkt.",
    html: d => `<div class="pm-zwei"><div>${feld("wer", { n: "Hauptfigur", p: "ein Radiergummi, der Angst vor Bleistiften hat", m: 90 })}${feld("will", { n: "Sie will …", p: "ans andere Ende des Schreibtischs", m: 110 })}${feld("aber", { n: "Aber dann …", p: "rollt ihm ein Spitzer in den Weg", m: 110 })}${feld("schluss", { n: "Überraschung am Schluss", p: "Der Spitzer wollte nur spielen.", m: 110 })}</div>
      <div><fieldset class="fb-arten tm-technik"><legend>Damit drehen wir</legend>${Object.entries(TECHNIK).map(([k, [n, t]]) => `<label title="${t}"><input type="radio" name="tm-technik" value="${k}"${d.technik == k ? " checked" : ""}><span><b>${n}</b></span></label>`).join("")}</fieldset><p class="tm-tipp">${d.technik ? TECHNIK[d.technik][1] : ""}</p>
      <div class="tm-drei">${feld("titel", { n: "Filmtitel", p: "Radierkrimi", m: 40 })}${feld("klasse", { n: "Klasse", p: "10e", m: 8 })}</div><div class="fb-team tm-team"><b>Team <small>nur Vornamen</small></b>${d.team.map((_, i) => feld(`team.${i}`, { b: `Vorname ${i + 1}`, p: ["Mia", "Ben", "Elif"][i], m: 24 })).join("")}</div>
      <div class="tm-drei">${wahl("sek", [10, 15, 20, 25, 30, 40].map(s => [s, `${s} Sekunden`]), "Länge")}${wahl("fps", [[6, "6, ruckelt etwas"], [8, "8, guter Anfang"], [10, "10, schön flüssig"], [12, "12, viel Arbeit"]], "Bilder in der Sekunde")}</div><p class="tm-summe"></p></div></div>`, // prettier-ignore
    an(el) {
      el.querySelectorAll("[type=radio]").forEach(r => (r.onchange = () => {
        M.aendere(d => (d.technik = r.value), "text");
        el.querySelector(".tm-tipp").textContent = TECHNIK[r.value][1];
      })); // prettier-ignore
      S.idee.tipp(el, D());
    },
    tipp: (el, d) => (el.querySelector(".tm-summe").innerHTML = `${d.sek} s × ${d.fps} Bilder je Sekunde = <b>${d.sek * d.fps} Fotos</b>`), // prettier-ignore
  };

  const gutesBild = b => (b.bild || voll(b.was, 12)) && voll(b.was, 4) && b.s > 0;
  // Regie: Wer sie bei einer Szene hat, zeichnet sie, bewegt die Figuren und macht den Ton. Allein braucht man das nicht
  const regie = (d, b) => (M.leute(d).length > 1 ? (d.team[b.wer] || "").trim() : " ");
  // Der erste Buchstabe vom Namen, in der Ecke des kleinen Bilds
  const schildchen = (d, b) => {
    const r = regie(d, b).trim();
    return r ? `<em title="Regie: ${esc(r)}">${esc([...r][0].toUpperCase())}</em>` : "";
  };
  const summe = d => {
    const s = d.bilder.reduce((a, b) => a + b.s, 0);
    const w = Math.min(100, (s / d.sek) * 80);
    return `<div class="fb-zeit${s > d.sek * 1.25 ? " viel" : s >= d.sek * 0.75 ? " gut" : ""}"><span>zusammen</span><i style="--w:${w}%"></i><b>${s} von ${d.sek} s, ${s * d.fps} Fotos</b></div>`; // prettier-ignore
  };
  S.board = {
    nr: 0,
    fertig(d, o) {
      const s = sekunden(d);
      const B = d.bilder.filter(gutesBild);
      return (
        B.length >= (o?.bilder || 6) && B.every(b => regie(d, b)) && s >= d.sek * 0.6 && s <= d.sek * 1.4
      );
    },
    fehlt(d, o) {
      const soll = o?.bilder || 6;
      const n = d.bilder.filter(gutesBild).length;
      const b = d.bilder[S.board.nr];
      return b && (b.bild || b.was || b.s) && !gutesBild(b)
        ? `Bild ${S.board.nr + 1}: ${!voll(b.was, 4) ? "Was passiert hier?" : !b.s ? "Wie viele Sekunden dauert das?" : "Zeichne eine Skizze. Strichmännchen genügen."}`
        : b && gutesBild(b) && !regie(d, b)
          ? `Bild ${S.board.nr + 1}: Wer führt hier Regie?`
          : n < soll
            ? `${n} von ${soll} Bildern sind fertig.`
            : d.bilder.some(b => gutesBild(b) && !regie(d, b))
              ? "Bei jedem Bild soll stehen, wer Regie führt."
              : sekunden(d) < d.sek
                ? "Der Film wird viel kürzer als geplant. Gebt den Bildern mehr Zeit."
                : "Der Film wird viel länger als geplant. Kürzt ein paar Bilder.";
    },
    html(d) {
      const i = (S.board.nr = Math.min(S.board.nr, d.bilder.length - 1));
      const name = j => (d.bilder.length == 6 ? AKTE[j] : "");
      const B = d.bilder[i];
      return `<div class="fb-board"><div class="fb-stift"></div><div class="fb-felder"><h4>Bild ${i + 1}${name(i) ? `: ${name(i)}` : ""}</h4>${feld(`bilder.${i}.was`, { n: "Das passiert", p: ["Der Radiergummi lugt hinter dem Mäppchen hervor.", "Er sieht am anderen Ende den Papierkorb.", "Der Spitzer rollt ihm in den Weg.", "Der Radiergummi sitzt in der Ecke.", "Der Spitzer stupst ihn an und rollt davon.", "Beide spielen Fangen."][i] || "", z: 2, m: 160 })}${feld(`bilder.${i}.ton`, { n: "Das hört man", p: ["Rascheln", "", "Rollen, dann Stille", "", "Boing", "Musik"][i] || "", m: 100 })}
        <div class="fb-zwei">${M.leute(d).length > 1 ? wahl(`bilder.${i}.wer`, [[-1, "wer?"], ...d.team.map((n, j) => [j, esc(n.trim())]).filter(([, n]) => n)], "Regie") : ""}<p class="tm-summe"></p><label class="pm-l">Dauer<span class="fb-dauer"><button type="button" class="hell" data-dauer="-1" aria-label="kürzer">−</button><b>${B.s} s</b><button type="button" class="hell" data-dauer="1" aria-label="länger">+</button></span></label></div></div></div>
      <div class="fb-streifen"><ol>${d.bilder.map((b, j) => `<li><button type="button" data-bild="${j}"${j == i ? ' aria-current="true"' : ""} aria-label="Bild ${j + 1}">${b.bild ? `<img src="${b.bild}" alt="">` : "<i></i>"}<span>${j + 1} ${name(j)}</span>${schildchen(d, b)}</button></li>`).join("")}${d.bilder.length < 16 ? '<li><button type="button" class="neu" data-bild="neu"><i>+</i><span>Bild dazu</span></button></li>' : ""}</ol></div>
      <div class="fb-unten"><button type="button" class="hell" data-schieb="-1"${i ? "" : " disabled"}>← nach vorn</button><button type="button" class="hell" data-schieb="1"${i < d.bilder.length - 1 ? "" : " disabled"}>nach hinten →</button><button type="button" class="hell" data-raus${d.bilder.length > 4 ? "" : " disabled"}>Löschen</button>${summe(d)}</div>`; // prettier-ignore
    },
    an(el, neu) {
      const i = S.board.nr;
      STIFT(el.querySelector(".fb-stift"), {
        bild: D().bilder[i].bild,
        groesse: () => "halbnah",
        blick: () => "normal",
        fertig(adresse) {
          setz(`bilder.${i}.bild`, adresse);
          const k = el.querySelector(`[data-bild="${i}"]`);
          if (k) k.firstElementChild.outerHTML = adresse ? `<img src="${adresse}" alt="">` : "<i></i>";
        },
      });
      const hin = j => {
        S.board.nr = j;
        neu();
      };
      el.querySelectorAll("[data-bild]").forEach(b => (b.onclick = () => {
        if (b.dataset.bild != "neu") return hin(+b.dataset.bild);
        M.aendere(d => d.bilder.push({ bild: "", was: "", ton: "", s: 0, wer: -1 }), "text");
        hin(D().bilder.length - 1);
      })); // prettier-ignore
      el.querySelectorAll("[data-schieb]").forEach(b => (b.onclick = () => {
        const j = i + +b.dataset.schieb;
        M.aendere(d => d.bilder.splice(j, 0, d.bilder.splice(i, 1)[0]), "text");
        hin(j);
      })); // prettier-ignore
      el.querySelector("[data-raus]").onclick = () => {
        M.aendere(d => d.bilder.splice(i, 1), "text");
        hin(Math.max(0, i - 1));
      };
      el.querySelectorAll("[data-dauer]").forEach(b => (b.onclick = () => {
        setz(`bilder.${i}.s`, Math.max(0, Math.min(30, D().bilder[i].s + +b.dataset.dauer)));
        el.querySelector(".fb-dauer b").textContent = `${D().bilder[i].s} s`;
        S.board.tipp(el, D());
      })); // prettier-ignore
      S.board.tipp(el, D());
    },
    tipp(el, d) {
      el.querySelector(".fb-zeit").outerHTML = summe(d);
      const k = el.querySelector(`[data-bild="${S.board.nr}"]`);
      k.querySelector("em")?.remove();
      k.insertAdjacentHTML("beforeend", schildchen(d, d.bilder[S.board.nr]));
      const s = d.bilder[S.board.nr].s;
      el.querySelector(".tm-summe").innerHTML = s ? `${s} s × ${d.fps} = <b>${s * d.fps} Fotos</b>` : "";
    },
  };

  const ampel = d => {
    const [z, m] = [M.drehzeit(d), d.minuten];
    return z <= m ? ["gut", "Das passt. Es bleibt sogar Luft für Pannen."] : z <= m * 1.35 ? ["knapp", "Das wird knapp. Kürzt ein Bild oder nehmt weniger Bilder in der Sekunde."] : ["viel", "Das schafft ihr nicht. Macht den Film kürzer oder nehmt weniger Bilder in der Sekunde."]; // prettier-ignore
  };
  S.plan = {
    fertig: d => Object.keys(SET).every(k => d.set[k]) && d.dinge.filter(z => voll(z.t, 2) && voll(z.wer, 2)).length > 1 && ampel(d)[0] != "viel", // prettier-ignore
    fehlt: d =>
      ampel(d)[0] == "viel"
        ? ampel(d)[1]
        : d.dinge.filter(z => voll(z.t, 2) && voll(z.wer, 2)).length < 2
          ? "Was braucht ihr, und wer bringt es mit? Mindestens zwei Sachen."
          : `${Object.keys(SET).filter(k => d.set[k]).length} von ${Object.keys(SET).length} Haken sitzen.`,
    html: d => `<div class="pm-zwei"><div><h4>Schaffen wir das?</h4><div class="tm-rechnung"><div class="tm-drei">${wahl("tempo", [[0, "weiß nicht, etwa 4"], ...[2, 3, 4, 5, 6, 8, 10, 12].map(n => [n, String(n)])], "Fotos in der Minute")}${wahl("minuten", [20, 30, 40, 50, 60, 70, 80, 100].map(n => [n, minuten(n)]), "So lange drehen wir")}</div><p class="tm-ergebnis"></p></div>
      <h4 class="pm-mitknopf">Das brauchen wir ${d.dinge.length < 8 ? '<button type="button" class="hell" data-dazu>Zeile dazu</button>' : ""}</h4><ul class="tm-dinge">${d.dinge.map((_, i) => `<li>${feld(`dinge.${i}.t`, { p: ["Knete in drei Farben", "Schreibtischlampe", "blauer Karton"][i] || "", b: `Sache ${i + 1}`, m: 60 })}${feld(`dinge.${i}.wer`, { p: ["Mia", "Ben", "Elif"][i] || "", b: "Wer bringt es mit?", m: 24 })}</li>`).join("")}</ul></div>
      <div><h4>Vor dem ersten Foto</h4><div class="tm-set">${Object.entries(SET).map(([k, t]) => haken(k, t)).join("")}</div></div></div>`, // prettier-ignore
    an(el, neu) {
      el.querySelectorAll("[data-set]").forEach(h => (h.onchange = () => M.aendere(d => (d.set[h.dataset.set] = h.checked), "text"))); // prettier-ignore
      const k = el.querySelector("[data-dazu]");
      if (k) k.onclick = () => (M.aendere(d => d.dinge.push({ t: "", wer: "" }), "text"), neu());
      S.plan.tipp(el, D());
    },
    tipp(el, d) {
      const [art, satz] = ampel(d);
      const p = el.querySelector(".tm-ergebnis");
      p.className = "tm-ergebnis " + art;
      p.innerHTML = `${M.fotos(d)} Fotos : ${d.tempo || TEMPO} = <b>${minuten(M.drehzeit(d))}</b> Drehzeit<br>${satz}`;
    },
  };

  S.ende = {
    fertig: d => Object.keys(PRUEF).every(k => d.pruef[k]) && voll(d.gut, 8) && voll(d.schwer, 8) && d.team.every((n, i) => !n.trim() || voll(d.arbeit[i], 6)), // prettier-ignore
    fehlt: d => {
      const n = d.team.findIndex((t, i) => t.trim() && !voll(d.arbeit[i], 6));
      return !Object.keys(PRUEF).every(k => d.pruef[k])
        ? "Schätzt euren Film ehrlich ein. Zu jedem Satz gehört ein Kreuz."
        : n >= 0
          ? `Was hat ${esc(d.team[n])} gemacht?`
          : !voll(d.gut, 8)
            ? "Was ist gut geworden?"
            : "Was war schwer?";
    },
    vor(d) {
      // Der Film aus dem Studio, falls er gerade offen ist
      const F = TRICKSTAND.filme.film;
      if (F?.bilder.length) d.film = { zahl: F.bilder.length, dauer: TRICK.dauer(F), ton: F.ton.length, name: F.name || "" }; // prettier-ignore
    },
    html: d => `<div class="pm-zwei"><div><h4>So schätzen wir unseren Film ein</h4><table class="tm-pruef"><thead><tr><th></th>${URTEIL.slice(1).map(u => `<th>${u}</th>`).join("")}</tr></thead><tbody>${Object.entries(PRUEF).map(([k, t]) => `<tr><th>${t}</th>${[1, 2, 3, 4].map(n => `<td><label><input type="radio" name="tm-p-${k}" value="${n}" data-p="${k}" aria-label="${URTEIL[n]}"${d.pruef[k] == n ? " checked" : ""}></label></td>`).join("")}</tr>`).join("")}</tbody></table>${d.film ? `<p class="pm-hinweis">Euer Film im Studio: <b>${d.film.zahl} Bilder, ${FILM.sekunden(d.film.dauer)}</b>, ${d.film.ton ? `${d.film.ton} ${d.film.ton == 1 ? "Klang" : "Klänge"}` : "noch ohne Ton"}</p>` : ""}</div>
      <div>${d.team.map((n, i) => (n.trim() ? feld(`arbeit.${i}`, { n: `${esc(n)} hat …`, p: ["Figuren geknetet und bewegt", "fotografiert, Ton aufgenommen", "Kulisse gebaut, geschnitten"][i], m: 160 }) : "")).join("")}${feld("gut", { n: "Das ist uns gelungen", z: 2 })}${feld("schwer", { n: "Das war schwer. So haben wir es gelöst", z: 2 })}${feld("naechstes", { n: "Beim nächsten Film …", m: 200 })}</div></div>`, // prettier-ignore
    an(el) {
      el.querySelectorAll("[data-p]").forEach(r => (r.onchange = () => M.aendere(d => (d.pruef[r.dataset.p] = +r.value), "text"))); // prettier-ignore
    },
  };

  /* ---------- Ein Blatt anzeigen ---------- */
  let nummer = 0;
  function zeig(el, k, o = {}) {
    const s = S[k];
    el.classList.add("pm", "fb", "tm", "tm-x-" + k);
    el.innerHTML =
      '<div class="pm-leiste"></div><div class="pm-blatt"></div><p class="pm-satz" role="status"></p>';
    const [kopf, blatt, satz] = el.children;
    const nr = ++nummer;
    let alt = false;
    const pruef = () => {
      if (!D().da) return (satz.innerHTML = "");
      const f = s.fertig(D(), o);
      satz.className = "pm-satz" + (f ? " ja" : "");
      satz.innerHTML = f ? o.lob || "Dieses Blatt ist fertig." : s.fehlt(D(), o);
      if (f) o.gut?.();
    };
    function male() {
      alt = false;
      if (!D().da) {
        const W = [
          ["auf", "Trickmappe öffnen", "die Datei „Trickmappe …“ von euch"],
          ["neu", "Neue Trickmappe", "Ihr habt noch keine? Dann fangt hier an."],
        ];
        // Auf dem ersten Blatt hat noch niemand eine Mappe, deshalb steht dort die neue vorn
        if (k == "idee") W.reverse();
        blatt.innerHTML = `<div class="pm-wahl">${W.map(([w, n, t]) => `<button type="button" class="hell" data-w="${w}"><img src="bilder/palast/mappe-${w}.svg" alt=""><b>${n}</b><small>${t}</small></button>`).join("")}</div>`; // prettier-ignore
        blatt.querySelector("[data-w=neu]").onclick = () => M.aendere(() => {});
        blatt.querySelector("[data-w=auf]").onclick = () =>
          M.oeffnen((t, gut) => gut || ((satz.className = "pm-satz nein"), (satz.innerHTML = t)));
        return;
      }
      s.vor?.(D());
      blatt.innerHTML = s.html(D(), o);
      blatt.querySelectorAll("[type=radio]").forEach(r => (r.name += nr));
      blatt.querySelectorAll("[data-f]").forEach(f => (f.oninput = () => {
        setz(f.dataset.f, f.value);
        s.tipp?.(blatt, D());
      })); // prettier-ignore
      s.an?.(blatt, male, o);
      pruef();
      dispatchEvent(new Event("resize"));
    }
    const leiste = art => {
      kopf.hidden = !D().da;
      if (!kopf.children.length) {
        kopf.innerHTML = `<b></b><span class="pm-status" role="status"></span><label class="pm-merk"><input type="checkbox"> Auf diesem Gerät merken</label><button type="button" class="hell" data-l="oeffnen">Öffnen</button><button type="button" class="hell" data-l="speichern">Speichern</button>`;
        kopf.querySelector("[data-l=speichern]").onclick = M.speichern;
        kopf.querySelector("[data-l=oeffnen]").onclick = () =>
          M.oeffnen(
            (t, gut) => ((satz.className = "pm-satz " + (gut ? "ja" : "nein")), (satz.innerHTML = t)),
          );
        kopf.querySelector("input").onchange = e => {
          e.target.checked = M.merken(e.target.checked);
          leiste();
        };
      }
      kopf.querySelector("b").textContent = D().titel ? `„${D().titel}“` : "Eure Trickmappe";
      kopf.querySelector("input").checked = merkt;
      const st = kopf.querySelector(".pm-status");
      st.className = "pm-status" + (offen && !merkt ? " offen" : "");
      st.textContent = art == "voll" ? "Der Browser hat keinen Platz mehr. Speichert als Datei!" : merkt ? "wird hier gemerkt" : offen ? "noch nicht gespeichert" : M.letzte ? `gespeichert um ${M.letzte.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}` : ""; // prettier-ignore
    };
    const sichtbar = () => el.isConnected && !!el.offsetParent;
    // Andere Blätter haben etwas geändert: neu zeichnen, sobald man dieses wieder sieht
    const ab = M.lausche(art => {
      if (!el.isConnected) return ab();
      leiste(art);
      if (art == "gemerkt" || art == "voll" || art == "gespeichert") return;
      if (art == "text") {
        if (!sichtbar()) alt = true;
      } else if (sichtbar()) return male();
      else alt = true;
      pruef();
    });
    const beiFolie = () => {
      if (!el.isConnected) return removeEventListener("folie", beiFolie);
      if ((alt || s.vor) && sichtbar()) male();
    };
    addEventListener("folie", beiFolie);
    leiste();
    male();
  }

  /* ---------- Die Datei zum Abgeben, Lesen und Wiederöffnen ---------- */
  const STIL = `*{box-sizing:border-box}body{margin:0;background:#efe6da;color:#11181b;font:500 16px/1.5 Poppins,"Segoe UI",Verdana,sans-serif}main{max-width:960px;margin:0 auto;padding:0 44px 40px;background:#fff}header{margin:0 -44px 26px;padding:28px 44px 24px;background:#8c130d;color:#fff}h1{margin:0;font-size:38px;line-height:1.15}header p{margin:6px 0 0;font-size:18px}h2{margin:34px 0 12px;padding-bottom:5px;border-bottom:3px solid #11181b;font-size:24px}p{margin:0 0 9px}table{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:15px}th,td{padding:6px 9px;border:1.5px solid #b9c3c8;text-align:left;vertical-align:top}.board{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}figure{margin:0;break-inside:avoid}figure img,figure i{display:block;width:100%;aspect-ratio:16/9;border:2px solid #11181b;background:#fff}figcaption{padding-top:5px;font-size:14px;line-height:1.4}footer{margin-top:36px;padding-top:12px;border-top:1.5px solid #b9c3c8;color:#59656b;font-size:13px}@media(max-width:640px){main{padding:0 18px 24px}header{margin:0 -18px 20px;padding:22px 18px}.board{grid-template-columns:1fr 1fr}}@media print{@page{margin:15mm 13mm}body{background:#fff;font-size:11pt}main{max-width:none;padding:0}header{margin:0 0 18px;-webkit-print-color-adjust:exact;print-color-adjust:exact}h2{break-after:avoid}}`; // prettier-ignore
  M.datei = d => {
    const e = t => esc(t).replace(/\n/g, "<br>");
    const zeile = (n, t) => (voll(t, 1) ? `<p><b>${n}:</b> ${e(t)}</p>` : "");
    const tab = Z => (Z.length ? `<table>${Z.map(z => `<tr>${z.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join("")}</tr>`).join("")}</table>` : ""); // prettier-ignore
    const B = d.bilder.map((b, i) => [b, i]).filter(([b]) => b.bild || b.was);
    return `<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Trickmappe ${esc(d.titel)}</title><style>${STIL}</style><main><header><h1>${e(d.titel || "Unser Trickfilm")}</h1><p>${[d.technik && TECHNIK[d.technik][0], M.leute(d).join(", "), d.klasse && `Klasse ${d.klasse}`].filter(Boolean).map(e).join(" | ")}</p></header>
<h2>Idee</h2>${zeile("Hauptfigur", d.wer)}${zeile("Sie will", d.will)}${zeile("Aber dann", d.aber)}${zeile("Überraschung am Schluss", d.schluss)}<p><b>Geplant:</b> ${d.sek} Sekunden mit ${d.fps} Bildern in der Sekunde, also ${d.sek * d.fps} Fotos</p>
<h2>Storyboard</h2>${B.length ? `<div class="board">${B.map(([b, i]) => `<figure>${b.bild ? `<img src="${b.bild}" alt="Bild ${i + 1}">` : "<i></i>"}<figcaption><b>${i + 1}${d.bilder.length == 6 ? ` ${AKTE[i]}` : ""}</b>, ${b.s} s, ${b.s * d.fps} Fotos${regie(d, b).trim() ? `, Regie: ${e(regie(d, b))}` : ""}<br>${e(b.was)}${b.ton ? `<br>Ton: ${e(b.ton)}` : ""}</figcaption></figure>`).join("")}</div>` : "<p>nichts eingetragen</p>"}
<h2>Drehplan</h2><p>${M.fotos(d)} Fotos, ungefähr ${minuten(M.drehzeit(d))} Drehzeit</p>${tab(d.dinge.filter(z => z.t).map(z => [e(z.t), e(z.wer)]))}${tab(Object.entries(SET).map(([k, t]) => [d.set[k] ? "✓" : "offen", t]))}
<h2>Rückblick</h2>${d.film ? `<p><b>Film im Studio:</b> ${d.film.zahl} Bilder, ${FILM.sekunden(d.film.dauer)}, ${d.film.ton} Klänge</p>` : ""}${tab(Object.entries(PRUEF).map(([k, t]) => [URTEIL[d.pruef[k] || 0] || "offen", t]))}${tab(d.team.map((n, i) => [e(n), e(d.arbeit[i])]).filter(z => z[0]))}${zeile("Gelungen", d.gut)}${zeile("Schwer", d.schwer)}${zeile("Beim nächsten Film", d.naechstes)}
<footer>Trickmappe von herrberglehner.de, gespeichert am ${new Date().toLocaleString("de-DE", { dateStyle: "long", timeStyle: "short" })} Uhr. Auf der Lernwebseite lässt sich diese Datei wieder öffnen.</footer></main><script type="application/json" id="trickmappe">${JSON.stringify(d).replace(/</g, "\\u003c")}<\/script></html>`; // prettier-ignore
  };
  return Object.assign(M, { zeig, blaetter: S });
})();

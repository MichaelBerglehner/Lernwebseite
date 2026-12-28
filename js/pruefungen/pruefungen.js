/* Seite "Abschlussprüfungen": Auswahl der Prüfung, Termin, Ablauf, Training, echte Prüfungen und
   Lösungsvideos.
   Die Inhalte stehen im Ordner inhalte/pruefungen: Termine und Links in termine.js, die Videos in videos.js,
   die Kacheln zum Üben in den Ordnern mathe-1 und mathe-2-3 und in training-it.js.
   Die Kacheln in Mathematik zeigt auswahl.js, die in IT laufen wie die Stunden in Informatik mit stunde.js
   und folien.js.
   Adressen zum Verlinken: #m2 = Prüfung, #m2-3 = Kachel 3, #m2-3-7 = Aufgabe 7 darin, #m2/2025 = Jahrgang,
   #m2/2025-h-b3 = Video zu B 3 im Haupttermin (n statt h: Nachtermin) */
{
  const $ = s => document.querySelector(s);
  const haupt = $("#inhalt");
  const TAG = 864e5;

  const heute = () => {
    const d = new Date();
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  };

  const tag = t => Date.UTC(...t.split("-").map((x, i) => (i == 1 ? x - 1 : +x)));
  const wort = (t, o) => new Date(tag(t)).toLocaleDateString("de-DE", { timeZone: "UTC", ...o });
  const symbol = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M20 6h22v22M42 6L20 28M34 28v14H6V14h14"/></svg>`;

  function termin(P) {
    const t = P.termine.find(t => tag(t) >= heute()) || P.termine.at(-1);
    const n = Math.round((tag(t) - heute()) / TAG);
    const zaehler =
      n > 1
        ? `<b class="tage">Noch ${n} Tage</b>`
        : n == 1
          ? `<b class="tage">Morgen ist es so weit</b>`
          : n == 0
            ? `<b class="tage">Heute ist Prüfung</b>`
            : `<b class="tage">Schon vorbei</b><span>Der nächste Termin steht noch nicht hier.</span>`;
    return `<div class="termin"><div class="kalender" aria-hidden="true"><i>${wort(t, { month: "long" })}</i><b>${wort(t, { day: "numeric" })}</b><span>${wort(t, { year: "numeric" })}</span></div><p>${zaehler}<span>${wort(t, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(/ (\d{4})$/, "\u00A0$1")}</span><span>${P.zeit}</span></p></div>`;
  }

  const TRAINING = {
    m1: typeof PRUEFUNG_M1 == "undefined" ? [] : PRUEFUNG_M1,
    m2: typeof PRUEFUNG_M2 == "undefined" ? [] : PRUEFUNG_M2,
    it: typeof PRUEFUNG_IT == "undefined" ? [] : PRUEFUNG_IT,
  };

  const geloest = {}; // Fortschritt gilt nur, solange die Seite offen ist
  const { esc } = FRAGEN;

  const kacheln = (P, L) =>
    `<h2 class="zwischen">Üben</h2><p>${P.ueben}</p><ul class="themen">${L.map((t, i) => {
      const n = t.reihen ? AUSWAHL.fahnen(P, i, t) : geloest[P.id + "-" + (i + 1)]?.size;
      const stand = t.reihen
        ? `${n} von ${t.reihen.length} geschafft`
        : `${n} von ${n && STUNDE.anzahl(t)} gelöst`;
      return `<li><a href="#${P.id}-${i + 1}"><img class="foto" src="${esc(t.bild)}" alt="" loading="lazy"><h3><span>${i + 1}: ${t.titel}</span></h3>${/^Modul/.test(t.info) ? `<small class="modul">${t.info}</small>` : ""}${n ? `<small>${stand}</small>` : ""}</a></li>`;
    }).join("")}</ul>`;

  function thema(P, L, i, anker) {
    const t = L[i];
    const key = P.id + "-" + (i + 1);
    const F = [
      { art: "start", g: "start", anker: "start", titel: t.titel, bild: t.bild, html: STUNDE.start(t) },
      ...STUNDE.folien(t, FRAGEN),
    ];
    const e = { art: "ende", g: "ende", anker: "ende", titel: "Geschafft!" };
    const z = F.findIndex(f => f.zusatz);
    if (z < 0) {
      F.push(e);
    } else {
      F.splice(z, 0, e);
    }
    FOLIEN.bau(
      {
        basis: "#" + key,
        titel: `${i + 1}: ${t.titel}`,
        zur: ["#" + P.id, P.titel],
        folien: F,
        danach: L[i + 1] && [`#${P.id}-${i + 2}`, L[i + 1].titel, "Nächstes Thema"],
        fertig: (geloest[key] = geloest[key] || new Set()),
      },
      anker,
    );
  }

  /* ---------- Echte Prüfungen in Mathematik: ein Knopf je Jahrgang ---------- */
  const TERMIN = { h: "Haupttermin", n: "Nachtermin" };
  const play = `<svg class="play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z"/></svg>`;
  const buch = `<svg class="buch" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 12C18 7 10 7 5 9v29c5-2 13-2 19 3 6-5 14-5 19-3V9c-5-2-13-2-19 3zM24 12v29"/></svg>`;
  const teile = j => (j > 2022 ? ["A", "B1", "B2", "B3", "B4"] : ["A1", "A2", "A3", "B1", "B2"]); // bis 2022 gab es keinen Teil ohne Taschenrechner
  const kurz = k => (k.length > 1 ? k[0] + "\u00A0" + k.slice(1).replace("-", " bis ") : "Teil\u00A0" + k);
  const lang = k => (k.length > 1 ? "Aufgabe " : "") + kurz(k);

  const damals = (P, j) =>
    j > 2023
      ? "Zeit: 170 Minuten, davon 35 Minuten für Teil A ohne Taschenrechner."
      : j == 2023
        ? "Zeit: 150 Minuten, davon 30 Minuten für Teil A ohne Taschenrechner."
        : `Zeit: 150 Minuten. Bis 2022 war die Prüfung anders aufgebaut: drei kurze Aufgaben (A\u00A01 bis A\u00A03) und zwei lange (B\u00A01 und B\u00A02), alles mit Taschenrechner. Aufgaben mit Wahrscheinlichkeiten gibt es erst seit 2023.${P.id == "m1" ? " Kommt eine orthogonale Affinität vor, kannst du sie auslassen. Sie steht nicht mehr im Lehrplan der 10.\u00A0Klasse." : ""}`;

  const extern = (u, t, name) =>
    `<a href="${u}" target="_blank" rel="noopener"${name ? ` aria-label="${name}"` : ""}>${t}${symbol}</a>`;
  const jahre = P => Object.keys(VIDEOS[P.id]).sort().reverse();
  const termine = (P, j) => ["h", "n"].filter(t => VIDEOS[P.id][j][t.toUpperCase()]);
  const videos = (P, j, t) => VIDEOS[P.id][j][t.toUpperCase()];

  // Adresse beim ISB, l = "_l" für die Lösungen
  const pdf = (P, j, t, l = "") => {
    const alt = ALTE_DATEIEN[P.id]?.[j];
    const name = Array.isArray(alt) ? alt[(t == "n" ? 2 : 0) + (l ? 1 : 0)] : alt;
    return `${ISB_AP}Mathematik/${name || `${j}/${j}_${P.kuerzel}_${t}t${l}.pdf`}`;
  };

  const zusammen = (P, j) => typeof ALTE_DATEIEN[P.id]?.[j] == "string"; // Aufgaben und Lösungen in einer Datei

  const lesen = (P, j, t, k) => {
    const n = SERLO[P.id]?.[j]?.[(t == "n" ? 2 : 0) + (k[0] == "B" ? 1 : 0)];
    return n && `https://de.serlo.org/mathe/${n}/${t == "n" ? "nachtermin-" : ""}teil-${k[0].toLowerCase()}`;
  };

  const sek = t => t.split(":").reduce((a, x) => a * 60 + +x, 0);

  const lies = (x, kanal = "h") => {
    const [, k, id, ab, dauer] = /^(?:(\w):)?([\w-]{11})(?:@([\d:]+))?(?: ([\d:]+))?$/.exec(x);
    return {
      von: KANAELE[k || kanal],
      id,
      ab: ab ? sek(ab) : 0,
      min: dauer ? Math.max(1, Math.round(sek(dauer) / 60)) : 0,
    };
  };

  const youtube = v => `https://www.youtube.com/watch?v=${v.id}${v.ab ? `&t=${v.ab}s` : ""}`;

  /* Alle Erklärungen zu einem Teil: ganz (mehrere Kanäle) und die kurzen Videos zu einzelnen Teilaufgaben */
  function erklaert(V, k) {
    const E = Object.entries(typeof V.einzeln == "string" ? { h: V.einzeln } : V.einzeln || {})
      .flatMap(([kanal, text]) => {
        const T = text.split(" ");
        return T.flatMap((nr, i) => (i % 2 || !T[i + 1] ? [] : [{ nr, ...lies(T[i + 1], kanal) }]));
      })
      .filter(e => (k.length > 1 ? e.nr.split(".")[0] == k : e.nr[0] == k));
    return {
      ganz: [...(V[k] || []).map(x => lies(x)), ...E.filter(e => e.nr == k)],
      teil: E.filter(e => e.nr != k),
    };
  }

  const alleVideos = (V, k) => Object.values(erklaert(V, k)).flat();
  const gibt = (V, k) => alleVideos(V, k).length > 0;

  const imFenster = VIDEO_AUF_DER_SEITE && !!window.HTMLDialogElement; // sehr alte Browser bekommen einen Link zu YouTube

  const videoLink = (P, j, t, k) =>
    imFenster
      ? `href="#${P.id}/${j}-${t}-${k.toLowerCase()}"`
      : `href="${youtube(alleVideos(videos(P, j, t), k)[0])}" target="_blank" rel="noopener"`;

  function jahrgang(P, j) {
    return `<p>${damals(P, +j)}</p><div class="p-termine">${termine(P, j)
      .map(t => {
        const V = videos(P, j, t);
        const name = TERMIN[t] + " " + j;
        const da = teile(+j).filter(k => gibt(V, k)).length;
        const neu = j == jahre(P)[0] ? "noch " : "";
        const knopf = k =>
          gibt(V, k)
            ? `<a ${videoLink(P, j, t, k)} aria-label="${name}: Video zu ${lang(k)}">${play}${kurz(k)}</a>`
            : lesen(P, j, t, k)
              ? `<a class="p-text" href="${lesen(P, j, t, k)}" target="_blank" rel="noopener" aria-label="${name}: Lösungsweg zu ${lang(k)} lesen">${buch}${kurz(k)}</a>`
              : "";
        const text = ["A", "B"]
          .filter(k => lesen(P, j, t, k))
          .map(k => extern(lesen(P, j, t, k), "Teil\u00A0" + k, `${name}: Lösungsweg zu Teil ${k} lesen`))
          .join(" ");
        const isb = zusammen(P, j)
          ? `<li><b>Rechnen</b><p>${extern(pdf(P, j, t), "Aufgaben und Lösungen", name + ": Aufgaben und Lösungen")}</p></li><li><b>Vergleichen</b><small>2010 steht beides in derselben Datei: zuerst die Aufgaben, weiter hinten die Lösungen.</small></li>`
          : `<li><b>Rechnen</b><p>${extern(pdf(P, j, t), "Aufgaben", name + ": Aufgaben")}</p></li><li><b>Vergleichen</b><p>${extern(pdf(P, j, t, "_l"), "Lösungen", name + ": Lösungen")}</p></li>`;
        const fehlt = `Zu den anderen Teilen gibt es ${neu}kein Video.`;
        const nichts = `Zu dieser Prüfung gibt es ${neu}keine Videos${text ? ", aber jeden Schritt zum Lesen" : ". Verstehst du in den Lösungen einen Schritt nicht, frag deine Lehrkraft"}.`;
        return `<section><h3>${name}</h3><ol class="p-weg">${isb}
    <li><b>Erklären lassen</b><p class="p-filme">${(da ? teile(+j) : ["A", "B"]).map(knopf).join("")}</p>${da < 5 ? `<small>${!da ? nichts : text ? `Mit Buch: Hier gibt es ${neu}kein Video, aber jeden Schritt zum Lesen.` : fehlt}</small>` : text ? `<small>Lieber lesen? Hier steht jeder Schritt: ${text}</small>` : ""}</li></ol></section>`;
      })
      .join("")}</div>`;
  }

  /* ---------- Fenster mit dem Lösungsvideo. YouTube wird erst geladen, wenn jemand auf "Video abspielen"
     tippt. ---------- */
  let kino = null;
  let erlaubt = false;
  let geklickt = false; // die Erlaubnis gilt, solange die Seite offen ist

  function fenster(P, j, t, k) {
    if (!kino) {
      kino = document.createElement("dialog");
      kino.className = "kino";
      kino.setAttribute("aria-labelledby", "kinotitel");
      document.body.append(kino);
      kino.addEventListener("close", () => {
        // Adresse ohne Video, damit der Zurück-Knopf wie erwartet funktioniert
        const { weg, tief } = kino;
        kino.weg = "";
        kino.innerHTML = "";
        if (!weg) return;
        const h = location.hash;
        const sauber = () => {
          if (!kino.open && location.hash == h) history.replaceState(null, "", weg);
        };
        if (tief) {
          history.back();
          setTimeout(sauber, 400);
        } else {
          sauber();
        }
      });
      kino.addEventListener("click", e => {
        if (e.target == kino || e.target.closest(".k-zu")) kino.close();
      });
    }
    const V = videos(P, j, t);
    const { ganz, teil } = erklaert(V, k);
    const da = teile(+j).filter(x => gibt(V, x));
    const i = da.indexOf(k);
    const alle = [...ganz, ...teil];
    let wahl = 0;
    const knopf = (v, n, text) =>
      `<button type="button" data-n="${n}" aria-pressed="${n == wahl}">${text}</button>`;
    const weiter = (x, text) => (x ? `<a ${videoLink(P, j, t, x)}>${text}</a>` : "<span></span>");
    const spiele = () => {
      const v = alle[wahl];
      const bild = kino.querySelector(".k-bild");
      bild.classList.add("k-an");
      bild.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1&hl=de${v.ab ? "&start=" + v.ab : ""}" title="Lösungsvideo von ${v.von}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    };
    const zeig = () => {
      const v = alle[wahl];
      kino.querySelector("h2").textContent = lang(v.nr || k);
      kino.querySelector(".k-direkt").href = youtube(v);
      kino.querySelectorAll("[data-n]").forEach(b => b.setAttribute("aria-pressed", b.dataset.n == wahl));
      if (erlaubt) return spiele();
      kino.querySelector(".k-bild").innerHTML =
        `<div class="k-tafel"><button type="button" class="k-los">${play}Video abspielen</button><p>${v.min ? v.min + (v.min > 1 ? " Minuten" : " Minute") + ", erklärt" : "Erklärt"} von ${v.von}</p><small>Das Video kommt von YouTube. Erst wenn du es startest, bekommt YouTube (Google) Daten von dir, zum Beispiel deine IP-Adresse. <a href="datenschutz.html#videos" target="_blank">Mehr dazu</a></small></div>`;
      kino.querySelector(".k-los").onclick = () => {
        erlaubt = true;
        spiele();
      };
    };
    const text = lesen(P, j, t, k);
    kino.innerHTML = `<div class="k-kopf"><div><h2 id="kinotitel"></h2><p>${TERMIN[t]} ${j}, ${P.titel.replace(" / ", "\u00A0/\u00A0")}</p></div><button type="button" class="k-zu" aria-label="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg></button></div>
  <div class="k-saal${alle.length < 2 ? " k-ohne" : ""}"><div class="k-film"><div class="k-bild"></div><nav class="k-weiter" aria-label="Weitere Aufgaben">${weiter(da[i - 1], "← " + kurz(da[i - 1] || ""))}${weiter(da[i + 1], kurz(da[i + 1] || "") + " →")}</nav><p class="k-hilf">Das Video startet nicht? <a class="k-direkt" target="_blank" rel="noopener">Direkt bei YouTube öffnen</a></p></div>
  ${
    alle.length < 2
      ? ""
      : `<div class="k-wahl">${!ganz.length ? "" : ganz.length > 1 ? `<h3>Wer soll es erklären?</h3><div class="k-wer">${ganz.map((v, n) => knopf(v, n, `<span>${v.von}</span>${v.min ? `<small>${v.min}\u00A0min</small>` : ""}`)).join("")}</div>` : `<div class="k-wer">${knopf(ganz[0], 0, `<span>${k.length > 1 ? "Ganze Aufgabe" : "Ganzer Teil A"}</span>${ganz[0].min ? `<small>${ganz[0].min}\u00A0min</small>` : ""}`)}</div>`}
  ${teil.length ? `<h3>${ganz.length ? "Nur eine Teilaufgabe" : "Welche Teilaufgabe?"}</h3><div class="k-einzeln">${teil.map((v, n) => knopf(v, n + ganz.length, kurz(v.nr))).join("")}</div>` : ""}</div>`
  }
  <p class="k-dazu">${zusammen(P, j) ? extern(pdf(P, j, t), "Aufgaben und Lösungen") : extern(pdf(P, j, t), "Aufgaben") + extern(pdf(P, j, t, "_l"), "Lösungen")}${text ? extern(text, "Lösungsweg zum Lesen") : ""}</p></div>`;
    kino.querySelector(".k-saal").onclick = e => {
      const b = e.target.closest("[data-n]");
      if (b) {
        wahl = +b.dataset.n;
        zeig();
      }
    };
    kino.querySelector(".k-weiter").onclick = e => {
      const a = e.target.closest("a[href^='#']");
      if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        e.preventDefault();
        history.replaceState(null, "", a.hash);
        zeige();
      }
    };
    kino.weg = `#${P.id}/${j}`;
    if (!kino.open) {
      kino.tief = geklickt;
      kino.showModal();
    }
    kino.scrollTop = 0;
    zeig();
    kino.querySelector(".k-los")?.focus({ preventScroll: true });
  }

  /* Jahrgang und, wenn verlangt, das Video zeigen. ort = Teil der Adresse hinter dem Schrägstrich, zum Beispiel
     "2025-h-b3" */
  function echte(P, ort = "") {
    const [a, t, k] = ort.toLowerCase().split("-");
    const J = jahre(P);
    const j = J.includes(a) ? a : J[0];
    const K = k?.toUpperCase();
    const feld = $("#jahrgang");
    if (feld.dataset.jahr != j) {
      feld.dataset.jahr = j;
      feld.innerHTML = jahrgang(P, j);
      document
        .querySelectorAll(".p-jahre a")
        .forEach(x =>
          x.textContent == j ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current"),
        );
    }
    if (
      TERMIN[t] &&
      termine(P, j).includes(t) &&
      teile(+j).includes(K) &&
      gibt(videos(P, j, t), K) &&
      imFenster
    ) {
      fenster(P, j, t, K);
    } else if (kino?.open) {
      kino.weg = "";
      kino.close();
    }
  }

  let offen = ""; // welche Prüfung gerade als Übersicht zu sehen ist

  function zeige() {
    const [adresse, anker] = location.hash.slice(1).split("/");
    const [id, nr, auf] = adresse.split("-");
    const P = PRUEFUNGEN.find(p => p.id == id) || PRUEFUNGEN[0];
    const L = TRAINING[P.id];
    if (offen == P.id && !L[nr - 1]) return P.kuerzel && echte(P, anker);
    FOLIEN.weg();
    document.body.classList.remove("auswahl");
    document.querySelector(".merkwissen")?.close();
    if (kino?.open) {
      kino.weg = "";
      kino.close();
    }
    $("#pruefwahl").innerHTML = PRUEFUNGEN.map(
      p =>
        `<a href="#${p.id}"${p == P ? ' aria-current="page"' : ""}>${p.titel.replace("onstech", "ons\u00ADtech").replace("II / III", "II\u00A0/\u00A0III")}</a>`,
    ).join("");
    scrollTo(0, 0);
    offen = L[nr - 1] ? "" : P.id;
    if (!offen) {
      const R = L[nr - 1].reihen;
      if (!R) return thema(P, L, nr - 1, anker);
      return R[auf - 1] ? AUSWAHL.aufgabe(P, L, nr - 1, auf - 1, anker) : AUSWAHL.zeige(P, L, nr - 1);
    }
    haupt.innerHTML = `<section class="ablauf">${termin(P)}<div class="plan"><p>${P.wer}</p><h2>So läuft die Prüfung</h2>
  <div class="zeitband" role="img" aria-label="${P.dauer} Minuten: ${P.teile.map(t => `${t[0]} ${t[1]} Minuten, ${t[2]}`).join("; ")}">${P.teile.map(([n, m, x]) => `<div style="flex:${m}"><b>${n}</b><span>${m} min</span><small>${x}</small></div>`).join("")}</div>
  <ul>${P.punkte
    .filter(x => !Array.isArray(x) || tag(x[0]) >= heute())
    .map(x => `<li>${Array.isArray(x) ? x[1] : x}</li>`)
    .join("")}</ul></div></section>${L.length ? kacheln(P, L) : ""}
  <h2 class="zwischen" id="echte">Echte Prüfungen${P.kuerzel ? " seit " + jahre(P).at(-1) : " der letzten Jahre"}</h2><p>${P.echtText}</p>
  ${
    P.kuerzel
      ? `<nav class="p-jahre" aria-label="Jahrgang">${[
          ["Aufgebaut wie heute", j => j > 2022],
          ["Früherer Aufbau", j => j < 2023],
        ]
          .map(
            ([wort, passt]) =>
              `<div><b>${wort}</b><p>${jahre(P)
                .filter(passt)
                .map(j => `<a href="#${P.id}/${j}">${j}</a>`)
                .join("")}</p></div>`,
          )
          .join("")}</nav><div id="jahrgang"></div>`
      : ""
  }
  <ul class="echte">${P.echte.map(([n, l]) => `<li><h3>${n}</h3><p>${l.map(([a, u]) => extern(u, a, `${n}: ${a}`)).join("")}</p></li>`).join("")}</ul>`;
    if (!P.kuerzel) return;
    $(".p-jahre").onclick = e => {
      const a = e.target.closest("a");
      if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        e.preventDefault();
        history.replaceState(null, "", a.hash);
        echte(P, a.textContent);
      }
    };
    echte(P, anker);
    if (anker) $("#echte").scrollIntoView();
  }

  addEventListener("hashchange", () => {
    geklickt = true;
    zeige();
  });

  zeige();
}

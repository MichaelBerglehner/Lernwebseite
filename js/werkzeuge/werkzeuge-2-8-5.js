/* Werkzeuge und Spiele: Modul 2.8.5 IT-Projekt (Vier im Bau). Alles läuft nur im Browser.

   Schritt { art: "spiel", name: "projekt-boerse", daten: {...} }. Ein Spiel zählt als Aufgabe, wenn alles erledigt ist.

   projekt-mappe      ein Blatt der Projektmappe. blatt: "team", "ziele" …, siehe js/projekt/blaetter.js. Dazu
                      stunde (Tagebuch und Plan), runde: "Prototyp" oder "Endtest", zahl, anfang: true legt eine Mappe an
   projekt-boerse     das Brett mit den neun Aufträgen aus auftraege-2-8-5.js
   projekt-punkte     Punktabfrage: Jeder verteilt drei Punkte auf die gemerkten Aufträge
   projekt-zuteilen   Karten nacheinander zuordnen. frage, ziele: [{ n, bild, farbe }], karten: [[Text, Nummer, Grund]], ende
   projekt-gespraech  Kundengespräch mit begrenzter Zahl an Fragen. kunde, figur, auftrag, fragen: [{ t, a, art, fakt }],
                      fakten: [Namen], hoechstens
   projekt-grabung    Arbeitspakete in einen Zeitplan legen. runden: [{ leute, stunden, karten: [{ k, t, l, nach, nur }], zu, danach }]
   projekt-uhr        Uhr mit Abschnitten. abschnitte: [[Name, Minuten, Text]], feld: { frage, einheit }, bild, ende
   projekt-runde      Teamrunde: Wer fehlt? Dann hat jeder 40 Sekunden für drei Fragen. stunde
   projekt-bauzeit    Bauzeit mit Uhr, Rollentausch, Paketen von heute und Bauhilfe. stunde, minuten
   projekt-hilfe      Anleitung zum gewählten Auftrag. was: "prototyp" oder "bau", minuten
   projekt-chef       Entscheidungen treffen. werte, lagen: [{ t, bild, wahl: [[Text, [Zeit, Qualität, Stimmung], Folge]] }]
   projekt-suchbild   Fehler in einem Bild anklicken. bild, b, h, stellen: [[x, y, Radius, Erklärung]]
   projekt-testlabor  fehlerhafte App testen. faelle: [[Aufgabe, erwartet, klappt?, Erklärung]]
   projekt-pitch      Sätze für die Vorstellung wählen, das Publikum wacht auf. runden: [{ t, wahl: [[Satz, gut?, Grund]] }]
   projekt-messe      Uhr für die Messe mit Wechsel in der Mitte. minuten
   projekt-abgabe     Was fehlt noch? Speichern, Standschild drucken, abgeben

   Die Bausteine kommen aus spielkasten.js, das Aussehen steht in css/bau-werkzeuge.css. */
const W85 = (() => {
  const esc = MAPPE.esc;
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const FIG = "bilder/figuren/";
  // Ohne eingetragenes Team geht es mit „Person 1“ weiter
  const leute = () => {
    const L = MAPPE.leute();
    return L.length > 1 ? L : ["a", "b", "c"].map((id, i) => ({ id, n: `Person ${i + 1}`, k: "" }));
  };
  const da = n => {
    const f = MAPPE.d.tagebuch[n]?.fehlt || [];
    const L = leute().filter(p => !f.includes(p.id));
    return L.length ? L : leute();
  };
  const name = p =>
    `<span class="pm-wer" style="--f:${MAPPE.farbe(p.id)};--h:${MAPPE.hell(p.id)}">${esc(p.n)}</span>`;

  /* Uhr: zählt rückwärts, auch wenn der Tab im Hintergrund liegt. o: { sek, tick(rest), ende } */
  function uhr(o) {
    let rest = o.sek;
    let bis = 0;
    let lauf = 0;
    const U = {
      get rest() {
        return bis ? Math.max(0, (bis - Date.now()) / 1000) : rest;
      },
      get an() {
        return !!bis;
      },
      start() {
        if (bis || rest <= 0) return;
        bis = Date.now() + rest * 1000;
        lauf = setInterval(schritt, 250);
        o.tick(U.rest);
      },
      halt() {
        rest = U.rest;
        bis = 0;
        clearInterval(lauf);
        o.tick(rest);
      },
      stell(s) {
        const lief = !!bis;
        if (lief) U.halt();
        rest = Math.max(0, s);
        o.tick(rest);
        if (lief) U.start();
      },
    };
    const schritt = () => {
      if (o.el && !o.el.isConnected) return clearInterval(lauf);
      const r = U.rest;
      o.tick(r);
      if (r <= 0) {
        U.halt();
        o.ende?.();
      }
    };
    return U;
  }
  // Zifferblatt als Ring. anteil: so viel ist noch übrig
  const ring = (s, ganz, klein = "") => {
    const a = Math.max(0, Math.min(1, s / ganz));
    return `<svg class="b5-ring" viewBox="0 0 200 200" role="timer" aria-label="Noch ${mmss(Math.ceil(s))}"><circle cx="100" cy="100" r="82"/><circle class="v${a < 0.12 ? " knapp" : ""}" cx="100" cy="100" r="82" pathLength="100" stroke-dasharray="${(a * 100).toFixed(2)} 100" transform="rotate(-90 100 100)"/><text x="100" y="${klein ? 108 : 117}">${mmss(Math.ceil(s))}</text>${klein ? `<text class="k" x="100" y="136">${klein}</text>` : ""}</svg>`;
  };

  /* Bauhilfe zum gewählten Auftrag: Überschriften zum Aufklappen */
  function hilfe(el, L) {
    el.innerHTML = `<div class="b5-klapp">${L.map(
      ([t, x, W]) =>
        `<details name="bauhilfe"><summary>${t}</summary><div><p>${x}</p>${
          W == "3d"
            ? `<p class="b5-wege">${WEGE3D.map(([n, s, w]) => (/^https/.test(w) ? `<a class="laden hell" href="${w}" target="_blank" rel="noopener" title="${s}">${n}</a>` : `<button type="button" class="hell" data-weg3="${w}" title="${s}">${n}</button>`)).join("")}</p>`
            : W
              ? `<p class="b5-wege">${W.map(([n, u]) => `<a class="laden hell" href="${u}"${/\.(docx|xlsx|pptx)$/.test(u) ? " download" : ' target="_blank" rel="noopener"'}>${n}</a>`).join("")}</p>`
              : ""
        }</div></details>`,
    ).join("")}</div>`;
    el.querySelectorAll("[data-weg3]").forEach(b => (b.onclick = () => weg3d(b.dataset.weg3)));
    el.querySelectorAll("details").forEach(d =>
      d.addEventListener("toggle", () => dispatchEvent(new Event("resize"))),
    );
  }
  const weg3d = w =>
    w == "praegewerk"
      ? PRAEGEWERK.auf()
      : WERKBANK.auf({
          satz: "Links wählt ihr, was dazukommt, rechts gebt ihr die Maße ein. Am Ende speichert ihr das Teil als STL.",
        });

  // Zuhören, solange das Spiel auf der Seite steht. Danach meldet es sich von selbst ab.
  const hoer = (el, f) => {
    const ab = MAPPE.lausche(art => (el.isConnected ? f(art) : ab()));
  };

  return { esc, mmss, FIG, leute, da, name, uhr, ring, hilfe, weg3d, hoer };
})();

/* ---------- Ein Blatt der Projektmappe ---------- */
SPIELKASTEN("b85", "projekt-mappe", {
  titel: "Projektmappe",
  bau(el, d, gut) {
    el.innerHTML = "<div></div>";
    MAPPE.zeig(el.firstChild, d.blatt, { ...d, gut });
  },
});

/* ---------- Karten nacheinander zuordnen ---------- */
SPIELKASTEN("b85", "projekt-zuteilen", {
  titel: "Zuordnen",
  tipps: d => [
    el => {
      const i = +el.querySelector(".b5-zuteilen").dataset.i;
      const z = d.karten[i]?.[1];
      const falsch = d.ziele.map((_, j) => j).filter(j => j != z);
      el.querySelectorAll("[data-z]")[falsch[(i * 7) % falsch.length]].disabled = true;
      return "Eine falsche Möglichkeit ist weg.";
    },
  ],
  bau(el, d, gut, k) {
    let [i, richtig, patzer] = [0, 0, false];
    el.innerHTML = `<div class="b5-zuteilen" data-i="0"><p class="b5-karte" aria-live="polite"></p><div class="b5-ziele n${d.ziele.length}">${d.ziele
      .map(
        (z, j) =>
          `<button type="button" data-z="${j}" style="--f:${z.farbe || "#cfd9de"}">${z.bild ? `<img src="${z.bild}" alt="">` : ""}<b>${z.n}</b>${z.t ? `<small>${z.t}</small>` : ""}</button>`,
      )
      .join("")}</div></div>${k.fuss(d.karten.length, d.frage || "Klick auf das, was passt.")}`;
    const karte = el.querySelector(".b5-karte");
    const Z = [...el.querySelectorAll("[data-z]")];
    const runde = () => {
      el.querySelector(".b5-zuteilen").dataset.i = i;
      karte.innerHTML = d.karten[i][0];
      karte.className = "b5-karte neu";
      patzer = false;
      Z.forEach(b => {
        b.disabled = false;
        b.className = "";
      });
      k.passt();
    };
    Z.forEach(
      (b, j) =>
        (b.onclick = () => {
          const [, z, grund] = d.karten[i];
          if (j != z) {
            b.className = "nein wackel";
            b.disabled = true;
            patzer = true;
            return k.melde(d.nein || "Das passt nicht. Schau dir die anderen an.", "nein");
          }
          b.className = "ja";
          Z.forEach(x => (x.disabled = true));
          richtig += !patzer;
          k.stand(i + 1);
          k.melde(grund || "Passt!", "ja");
          i++;
          if (i < d.karten.length) return k.weiter("Weiter", () => (k.melde(d.frage || ""), runde()));
          k.weiter("Fertig", () => {
            karte.innerHTML = d.ende || "Alles richtig zugeordnet.";
            karte.className = "b5-karte geschafft";
            k.melde(
              `${k.sterne(richtig / d.karten.length)} ${richtig} von ${d.karten.length} beim ersten Versuch.`,
              "ja",
            );
          });
          gut();
        }),
    );
    runde();
  },
});

/* ---------- Auftragsbörse ---------- */
SPIELKASTEN("b85", "projekt-boerse", {
  titel: "Auftragsbörse",
  bau(el, d, gut, k) {
    const K = Object.keys(AUFTRAEGE);
    const offen = new Set();
    const merk = () => MAPPE.d.favoriten;
    const stufe = n =>
      `<span class="b5-stufe" role="img" aria-label="${["", "leicht", "mittel", "knifflig"][n]}">${[1, 2, 3].map(i => `<i${i <= n ? ' class="v"' : ""}></i>`).join("")}</span>`;
    const wuerfel = a =>
      a.druck == "nein"
        ? ""
        : `<span class="b5-3d ${a.druck}" title="${a.druck == "ja" ? "mit 3D-Drucker" : "3D-Drucker, wenn ihr wollt"}">3D</span>`;
    const pruef = () => {
      const n = merk().length;
      if (offen.size >= 3 && n >= 2) {
        k.melde(`${n} Aufträge stehen auf eurer Merkliste. Gleich stimmt ihr ab.`, "ja");
        gut();
      } else
        k.melde(
          offen.size < 3
            ? "Teilt euch auf: Jeder liest zwei oder drei Aufträge und erzählt den anderen davon."
            : "Merkt euch zwei oder drei Aufträge, die alle gut finden.",
        );
    };
    const stern = (x, gross) => {
      const an = merk().includes(x);
      return `<button type="button" class="b5-stern${an ? " an" : ""}" data-stern="${x}" aria-pressed="${an}" aria-label="${an ? "Von der Merkliste nehmen" : "Auf die Merkliste"}">★${gross ? ` <span>${an ? "gemerkt" : "Merken"}</span>` : ""}</button>`;
    };
    function brett() {
      el.innerHTML = `<div class="b5-brett">${K.map(
        x =>
          `<article class="${offen.has(x) ? "gelesen" : ""}"><button type="button" data-k="${x}"><img src="${AUFTRAEGE[x].bild}" alt=""><b>${AUFTRAEGE[x].titel}</b></button><p>${stufe(AUFTRAEGE[x].stufe)}${wuerfel(AUFTRAEGE[x])}</p>${stern(x)}</article>`,
      ).join("")}</div>${k.fuss(0)}`;
      el.querySelectorAll("[data-k]").forEach(
        b => (b.onclick = () => (offen.add(b.dataset.k), karte(b.dataset.k))),
      );
      sterne(brett);
      pruef();
    }
    function sterne(danach) {
      el.querySelectorAll("[data-stern]").forEach(
        b =>
          (b.onclick = () => {
            const x = b.dataset.stern;
            const L = merk();
            if (!L.includes(x) && L.length > 2)
              return k.melde("Drei sind genug. Nehmt zuerst einen anderen von der Liste.", "nein");
            MAPPE.aendere(m => (m.favoriten = L.includes(x) ? L.filter(y => y != x) : [...L, x]));
            danach();
          }),
      );
    }
    function karte(x) {
      const a = AUFTRAEGE[x];
      el.innerHTML = `<div class="b5-auftrag"><section class="b5-brief"><img src="${a.bild}" alt=""><div><p>${a.brief}</p><p class="b5-von"><img src="${a.figur}" alt=""> ${a.kunde}</p></div></section><section><h3>${a.titel} ${stufe(a.stufe)}${wuerfel(a)}</h3><p><b>Das kommt heraus:</b> ${a.ergebnis}.</p><div class="b5-mk"><div><h4>Das muss sein</h4><ul>${a.muss.map(t => `<li>${t}</li>`).join("")}</ul></div><div><h4>Das wäre schön</h4><ul class="kann">${a.kann.map(t => `<li>${t}</li>`).join("")}</ul></div></div><p><b>Damit arbeitet ihr:</b> ${a.mit.join(", ")}.</p><p class="b5-klein"><b>Kleine Fassung:</b> ${a.klein}</p></section></div><div class="b5-knopfzeile"><button type="button" class="zurueck">← Zurück zum Brett</button>${stern(x, true)}</div>${k.fuss(0)}`;
      el.querySelector(".zurueck").onclick = brett;
      sterne(() => karte(x));
      pruef();
      k.passt();
    }
    brett();
    W85.hoer(el, art => !art && el.querySelector(".b5-brett") && brett());
  },
});

/* ---------- Punktabfrage: Jeder verteilt drei Punkte ---------- */
SPIELKASTEN("b85", "projekt-punkte", {
  titel: "Punktabfrage",
  bau(el, d, gut, k) {
    const N = 3;
    let P = {}; // Punkte: { Auftrag: [Personen] }
    let i = 0;
    const auswahl = () => (MAPPE.d.favoriten.length > 1 ? MAPPE.d.favoriten : []);
    const punkte = x => (P[x] || []).map(id => `<i style="--f:${MAPPE.farbe(id)}"></i>`).join("");
    function start() {
      const L = auswahl();
      if (!L.length) {
        el.innerHTML = `<p class="pm-hinweis">Auf eurer Merkliste stehen noch keine zwei Aufträge. Geht zurück zur Auftragsbörse und tippt auf die Sterne.</p>${k.fuss(0)}`;
        return;
      }
      P = Object.fromEntries(L.map(x => [x, []]));
      i = 0;
      male();
    }
    function male() {
      const L = auswahl();
      const T = W85.leute();
      const p = T[i];
      const fertig = i >= T.length;
      const meine = p ? L.reduce((n, x) => n + P[x].filter(y => y == p.id).length, 0) : 0;
      const viel = Math.max(...L.map(x => P[x].length));
      const sieger = L.filter(x => P[x].length == viel);
      el.innerHTML = `<div class="b5-abstimmung">${fertig ? "" : `<p class="b5-dran">${W85.name(p)} verteilt ${N} Punkte. Alle anderen schauen weg.</p>`}<div class="b5-urnen">${L.map(
        x =>
          `<button type="button" data-x="${x}" class="${fertig && sieger.includes(x) ? "sieger" : ""}"><img src="${AUFTRAEGE[x].bild}" alt=""><b>${AUFTRAEGE[x].titel}</b><span class="b5-punkte">${punkte(x)}</span>${fertig ? `<small>${P[x].length} ${P[x].length == 1 ? "Punkt" : "Punkte"}</small>` : ""}</button>`,
      ).join("")}</div></div>${k.fuss(0)}`;
      el.querySelectorAll("[data-x]").forEach(
        b =>
          (b.onclick = () => {
            const x = b.dataset.x;
            if (fertig) return nimm(x);
            if (meine >= N) {
              const j = P[x].lastIndexOf(p.id);
              if (j < 0)
                return k.melde(
                  "Alle Punkte sind verteilt. Tipp auf einen Auftrag, um einen Punkt zurückzunehmen.",
                );
              P[x].splice(j, 1);
            } else P[x].push(p.id);
            male();
          }),
      );
      if (fertig) {
        k.melde(
          sieger.length > 1
            ? "Gleichstand! Mit welchem Projekt können alle leben? Redet kurz darüber und tippt es an."
            : `„${AUFTRAEGE[sieger[0]].titel}“ liegt vorn. Sind alle einverstanden? Dann tippt darauf.`,
        );
        k.weiter("Noch einmal abstimmen", start);
      } else if (meine == N)
        k.weiter(i + 1 < T.length ? "Fertig, weitergeben" : "Ergebnis zeigen", () => (i++, male()));
      else
        k.melde(
          `Noch ${N - meine} ${N - meine == 1 ? "Punkt" : "Punkte"}. Du darfst auch mehrere auf einen Auftrag setzen.`,
        );
      k.passt();
    }
    function nimm(x) {
      MAPPE.aendere(m => (m.projekt = x));
      el.querySelectorAll("[data-x]").forEach(b => (b.className = b.dataset.x == x ? "gewaehlt" : "raus"));
      k.melde(
        `Euer Auftrag: <b>${AUFTRAEGE[x].titel}</b>. Wer etwas anderes wollte, sagt jetzt, was ihm daran trotzdem gefällt.`,
        "ja",
      );
      gut();
    }
    start();
    W85.hoer(el, art => {
      if (!art && !el.querySelector(".gewaehlt, .b5-punkte i")) start();
    });
  },
});

/* ---------- Kundengespräch ---------- */
SPIELKASTEN("b85", "projekt-gespraech", {
  titel: "Kundengespräch",
  tipps: d => [
    "Fragen mit Wer, Was, Wann, Wie und Warum bringen am meisten. Auf „Soll es gut werden?“ sagt jeder nur Ja.",
  ],
  bau(el, d, gut, k) {
    const ART = {
      offen: ["Offene Frage", "Darauf antwortet man mit einem ganzen Satz."],
      zu: ["Ja-Nein-Frage", "Mehr als ein Wort kommt selten zurück."],
      schieb: ["Geschobene Frage", "Die Antwort steckt schon darin. Das hilft euch nicht."],
    };
    let rest = d.hoechstens;
    let F = new Set();
    let versuch = 1;
    const start = () => {
      rest = d.hoechstens;
      F = new Set();
      el.innerHTML = `<div class="b5-gespraech"><section class="b5-kunde"><p class="b5-blase">${d.auftrag}</p><img src="${d.figur}" alt="${d.kunde}"></section><section><p class="b5-rest"></p><div class="b5-fragen">${k
        .misch(d.fragen.map((_, i) => i))
        .map(i => `<button type="button" data-i="${i}">${d.fragen[i].t}</button>`)
        .join(
          "",
        )}</div></section><section class="b5-merkzettel"><h4>Merkzettel</h4><ul>${d.fakten.map(f => `<li><b>${f}</b><span>?</span></li>`).join("")}</ul></section></div>${k.fuss(0, "Was müsst ihr wissen, bevor ihr anfangt? Fragt nach!")}`;
      zaehl();
      el.querySelectorAll("[data-i]").forEach(b => (b.onclick = () => frag(b, d.fragen[b.dataset.i])));
    };
    const zaehl = () =>
      (el.querySelector(".b5-rest").innerHTML = rest
        ? `${d.kunde} hat noch Zeit für <b>${rest} ${rest == 1 ? "Frage" : "Fragen"}</b>.`
        : `${d.kunde} muss weiter.`);
    function frag(b, f) {
      if (!rest) return;
      rest--;
      b.disabled = true;
      b.classList.add(f.art);
      el.querySelector(".b5-blase").innerHTML = f.a;
      const [n, t] = ART[f.art];
      if (f.fakt != null) {
        F.add(f.fakt);
        const li = el.querySelectorAll(".b5-merkzettel li")[f.fakt];
        li.className = "da";
        li.querySelector("span").innerHTML = f.kurz;
      }
      k.melde(`<b>${n}.</b> ${t}`, f.art == "offen" ? "ja" : "nein");
      zaehl();
      if (F.size == d.fakten.length) {
        el.querySelectorAll("[data-i]").forEach(x => (x.disabled = true));
        k.melde(`${k.sterne(versuch == 1 ? (rest ? 1 : 0.8) : 0.5)} ${d.ende}`, "ja");
        return gut();
      }
      if (rest) return;
      versuch++;
      const n2 = d.fakten.length - F.size;
      k.melde(
        `Die Zeit ist um, und auf dem Merkzettel ${n2 == 1 ? "fehlt noch etwas" : `fehlen noch ${n2} Dinge`}.`,
        "nein",
      );
      k.weiter("Neues Gespräch", start);
    }
    start();
  },
});

/* ---------- Zeitplan legen ---------- */
SPIELKASTEN("b85", "projekt-grabung", {
  titel: "Zeitplan",
  tipps: d => [
    "Fang mit den Karten an, die auf niemanden warten müssen.",
    el => el.zeigTipp?.() || "Leg zuerst eine Karte in die erste Stunde.",
  ],
  bau(el, d, gut, k) {
    let [i, L, wahl, zuege] = [0, {}, null, 0]; // L: { Karte: [Zeile, Spalte] }
    const R = () => d.runden[i];
    const karte = x => R().karten.find(c => c.k == x);
    const frei = (x, z, s) => {
      const r = R();
      const c = karte(x);
      if (c.nur != null && c.nur != z) return `Das kann nur ${r.leute[c.nur].n}.`;
      if (r.leute[z].nur && c.nur != z) return `${r.leute[z].n} kann nur drucken.`;
      if (s + c.l > r.stunden) return "So lange ist keine Zeit mehr.";
      for (const [zz, ss] of r.zu || [])
        if (zz == z && ss >= s && ss < s + c.l) return r.zuText || "Da ist niemand da.";
      for (const [y, [zz, ss]] of Object.entries(L))
        if (y != x && zz == z && ss < s + c.l && s < ss + karte(y).l) return "Hier liegt schon eine Karte.";
      return "";
    };
    const zufrueh = x => {
      const [, s] = L[x];
      for (const v of karte(x).nach || []) {
        if (!L[v]) return `Erst muss „${karte(v).t}“ in den Plan.`;
        const ende = L[v][1] + karte(v).l;
        if (ende > s) return `„${karte(v).t}“ ist erst nach Stunde ${ende} fertig.`;
      }
      return "";
    };
    const block = c =>
      `<button type="button" class="b5-stein${wahl == c.k ? " wahl" : ""}${L[c.k] && zufrueh(c.k) ? " nein" : ""}" data-k="${c.k}" style="--l:${c.l}"><b>${c.t}</b>${c.nach?.length ? `<small>nach ${c.nach.map(v => karte(v).t).join(" und ")}</small>` : ""}${c.l > 1 ? `<i>${c.l} Stunden</i>` : ""}</button>`;
    function male() {
      const r = R();
      const los = r.karten.filter(c => !L[c.k]);
      el.innerHTML = `<div class="b5-plan" style="--n:${r.stunden}"><div class="b5-kopf"><span></span>${Array.from({ length: r.stunden }, (_, s) => `<span>${s + 1}. Stunde</span>`).join("")}</div>${r.leute
        .map(
          (p, z) =>
            `<div class="b5-zeile"><span class="b5-wer"><img src="${p.bild}" alt="">${p.n}</span>${Array.from(
              { length: r.stunden },
              (_, s) =>
                `<button type="button" class="b5-zelle${(r.zu || []).some(([a, b]) => a == z && b == s) ? " zu" : ""}" data-z="${z}" data-s="${s}" style="grid-column:${s + 2}" aria-label="${p.n}, ${s + 1}. Stunde"></button>`,
            ).join("")}${r.karten
              .filter(c => L[c.k]?.[0] == z)
              .map(
                c =>
                  `<div class="b5-liegt" style="grid-column:${L[c.k][1] + 2} / span ${c.l}">${block(c)}</div>`,
              )
              .join("")}</div>`,
        )
        .join(
          "",
        )}</div><div class="b5-vorrat">${los.map(block).join("") || "<span>Alle Karten liegen im Plan.</span>"}</div>${k.fuss(d.runden.length)}`;
      k.stand(i);
      el.querySelectorAll("[data-k]").forEach(
        b =>
          (b.onclick = () => {
            const x = b.dataset.k;
            if (L[x]) {
              delete L[x];
              wahl = x;
            } else wahl = wahl == x ? null : x;
            male();
            k.melde(wahl ? "Und jetzt auf das Feld, in dem es losgeht." : "");
          }),
      );
      el.querySelectorAll("[data-z]").forEach(
        b =>
          (b.onclick = () => {
            if (!wahl) return k.melde("Tipp zuerst unten auf eine Karte.");
            leg(wahl, +b.dataset.z, +b.dataset.s);
          }),
      );
      k.passt();
    }
    function leg(x, z, s) {
      const nein = frei(x, z, s);
      if (nein) return k.melde(nein, "nein");
      L[x] = [z, s];
      wahl = null;
      zuege++;
      male();
      const f = zufrueh(x);
      const alle = R().karten;
      if (f) return k.melde(`Zu früh! ${f}`, "nein");
      const spaeter = alle.find(c => L[c.k] && zufrueh(c.k));
      if (spaeter) return k.melde(`„${spaeter.t}“ liegt jetzt zu früh. ${zufrueh(spaeter.k)}`, "nein");
      if (alle.some(c => !L[c.k])) return k.melde("Passt. Weiter mit der nächsten Karte.");
      k.stand(i + 1);
      el.querySelectorAll(".b5-plan button").forEach(b => (b.disabled = true));
      if (i + 1 < d.runden.length) {
        k.melde(R().danach, "ja");
        return k.weiter("Nächster Plan", () => {
          i++;
          L = {};
          wahl = null;
          male();
          k.melde(R().vorher || "");
        });
      }
      const wenig = d.runden.reduce((n, r) => n + r.karten.length, 0);
      k.melde(`${k.sterne(wenig / zuege)} ${R().danach}`, "ja");
      gut();
    }
    // Hilfe: nennt eine Karte, deren Vorgänger schon liegen
    el.zeigTipp = () => {
      const c = R().karten.find(c => !L[c.k] && (c.nach || []).every(v => L[v] && !zufrueh(v)));
      return c
        ? `„${c.t}“ kann jetzt in den Plan${c.nach?.length ? `, frühestens in Stunde ${Math.max(...c.nach.map(v => L[v][1] + karte(v).l)) + 1}` : ", am besten gleich in Stunde 1"}.`
        : "Eine rote Karte liegt zu früh. Tipp sie an und leg sie weiter nach rechts.";
    };
    if (typeof ziehbar == "function")
      ziehbar(el, ".b5-stein", ".b5-zelle", (g, z) => {
        const x = g.dataset.k;
        delete L[x];
        leg(x, +z.dataset.z, +z.dataset.s);
        if (!L[x]) {
          const t = el.querySelector(".satz").innerHTML;
          male();
          k.melde(t, "nein");
        }
      });
    male();
    k.melde(R().vorher || "Tipp auf eine Karte und dann auf ein Feld, oder zieh sie dorthin.");
  },
});

/* ---------- Uhr mit Abschnitten ---------- */
SPIELKASTEN("b85", "projekt-uhr", {
  titel: "Uhr",
  bau(el, d, gut, k) {
    const A = d.abschnitte;
    let i = 0;
    let u = null;
    el.innerHTML = `<div class="b5-uhrplatz"><div><div class="b5-blatt"></div>${d.bild ? `<img class="b5-dazu" src="${d.bild}" alt="">` : ""}</div><div class="b5-schritte"><ol>${A.map(([n, m]) => `<li><b>${n}</b> <small>${String(m).replace(".", ",")} min</small></li>`).join("")}</ol><p class="b5-text"></p><div class="b5-knopfzeile"><button type="button" class="los">Start</button><button type="button" class="hell mehr">+1 min</button><button type="button" class="hell naechst">Weiter</button></div>${
      d.feld
        ? `<form class="b5-ergebnis" hidden><label>${d.feld.frage}<span><input type="text" inputmode="numeric" maxlength="4" autocomplete="off"> ${d.feld.einheit}</span></label></form>`
        : ""
    }</div></div>${k.fuss(0)}`;
    const q = s => el.querySelector(s);
    const setze = () => {
      const [, m, t] = A[i];
      u?.halt();
      u = W85.uhr({
        el,
        sek: m * 60,
        tick: r => (q(".b5-blatt").innerHTML = W85.ring(r, m * 60)),
        ende: () => {
          q(".b5-uhrplatz").classList.add("um");
          k.melde(i + 1 < A.length ? `Zeit ist um! Jetzt kommt: ${A[i + 1][0]}.` : "Zeit ist um!", "ja");
          q(".los").textContent = "Start";
        },
      });
      q(".b5-uhrplatz").classList.remove("um");
      q(".b5-text").innerHTML = t;
      q(".los").textContent = "Start";
      q(".naechst").textContent = i + 1 < A.length ? `Weiter: ${A[i + 1][0]}` : d.schluss || "Fertig";
      el.querySelectorAll(".b5-schritte li").forEach(
        (li, j) => (li.className = j == i ? "da" : j < i ? "ok" : ""),
      );
      u.stell(m * 60);
      k.passt();
    };
    q(".los").onclick = () => {
      if (u.an) u.halt();
      else {
        if (u.rest <= 0) u.stell(60);
        q(".b5-uhrplatz").classList.remove("um");
        u.start();
        k.melde("");
      }
      q(".los").textContent = u.an ? "Pause" : "Start";
    };
    q(".mehr").onclick = () => u.stell(u.rest + 60);
    q(".naechst").onclick = () => {
      if (++i < A.length) {
        k.melde("");
        return setze();
      }
      u.halt();
      el.querySelectorAll(".b5-schritte li").forEach(li => (li.className = "ok"));
      el.querySelectorAll(".b5-knopfzeile button").forEach(b => (b.disabled = true));
      if (!d.feld) {
        k.melde(d.ende || "Geschafft!", "ja");
        return gut();
      }
      q(".b5-ergebnis").hidden = false;
      k.melde("Tragt noch euer Ergebnis ein.");
      q(".b5-ergebnis input").focus();
      k.passt();
    };
    q(".b5-ergebnis")?.addEventListener("submit", e => e.preventDefault());
    q(".b5-ergebnis input")?.addEventListener("input", e => {
      if (!/^\d+$/.test(e.target.value.trim())) return;
      k.melde(d.ende || "Geschafft!", "ja");
      gut();
    });
    setze();
  },
});

/* ---------- Teamrunde ---------- */
SPIELKASTEN("b85", "projekt-runde", {
  titel: "Teamrunde",
  bau(el, d, gut, k) {
    const SEK = 40;
    let i = -1;
    let u = null;
    const eintrag = m => (m.tagebuch[d.stunde] ??= { tag: "", was: {}, fehlt: [], gut: "", hakt: "" });
    function wer() {
      const F = MAPPE.d.tagebuch[d.stunde]?.fehlt || [];
      el.innerHTML = `<div class="b5-runde"><h3>Wer ist heute da?</h3><div class="b5-anwesend">${W85.leute()
        .map(
          p =>
            `<button type="button" data-p="${p.id}" aria-pressed="${!F.includes(p.id)}" style="--f:${MAPPE.farbe(p.id)};--h:${MAPPE.hell(p.id)}">${W85.esc(p.n)}<small>${F.includes(p.id) ? "fehlt" : "ist da"}</small></button>`,
        )
        .join(
          "",
        )}</div><p>Stellt euch im Kreis auf. Jeder hat ${SEK} Sekunden, die anderen hören zu.</p></div>${k.fuss(0)}`;
      el.querySelectorAll("[data-p]").forEach(
        b =>
          (b.onclick = () => {
            const p = b.dataset.p;
            MAPPE.aendere(m => {
              const e = eintrag(m);
              e.fehlt = e.fehlt.includes(p) ? e.fehlt.filter(x => x != p) : [...e.fehlt, p];
            });
            wer();
          }),
      );
      k.weiter("Runde starten", () => ((i = 0), person()));
    }
    function person() {
      const L = W85.da(d.stunde);
      const p = L[i];
      u?.halt();
      if (!p) return schluss();
      el.innerHTML = `<div class="b5-runde reden" style="--f:${MAPPE.farbe(p.id)};--h:${MAPPE.hell(p.id)}"><div class="b5-blatt"></div><div><h3>${W85.esc(p.n)}</h3><ol><li>Was habe ich seit dem letzten Mal geschafft?</li><li>Was mache ich heute?</li><li>Was hält mich auf?</li></ol></div></div>${k.fuss(L.length, "")}`;
      k.stand(i);
      u = W85.uhr({
        el,
        sek: SEK,
        tick: r => {
          const b = el.querySelector(".b5-blatt");
          if (b) b.innerHTML = W85.ring(r, SEK);
        },
        ende: () => k.melde("Danke! Der Nächste ist dran."),
      });
      u.start();
      k.weiter(i + 1 < L.length ? `Weiter: ${W85.esc(L[i + 1].n)}` : "Runde beenden", () => (i++, person()));
    }
    function schluss() {
      const a = BLAETTER.ampel(MAPPE.d, d.stunde);
      const L = [...(a.spaet || []), ...(a.heute || [])];
      el.innerHTML = `<div class="b5-runde"><h3>${BLAETTER.ampelbild(a.farbe)} ${a.t}</h3>${
        L.length
          ? `<p>Das steht heute an:</p><ul class="b5-heute">${L.map(p => `<li>${W85.esc(p.t)} ${MAPPE.schild(p.wer)}${p.bis < d.stunde ? " <small>überfällig</small>" : ""}</li>`).join("")}</ul>`
          : "<p>Für heute steht kein offenes Paket im Plan. Schaut, was ihr vorziehen könnt.</p>"
      }<p>Hält jemanden etwas auf? Klärt jetzt, wer hilft.</p></div>${k.fuss(0, "Die Runde ist vorbei. Los geht’s!")}`;
      el.querySelector(".satz").className = "satz ja";
      gut();
      k.passt();
    }
    wer();
    W85.hoer(el, art => !art && i < 0 && !el.contains(document.activeElement) && wer());
  },
});

/* ---------- Bauzeit ---------- */
SPIELKASTEN("b85", "projekt-bauzeit", {
  titel: "Bauzeit",
  bau(el, d, gut, k) {
    const GANZ = d.minuten * 60;
    let ganz = GANZ;
    let getauscht = false;
    let P = null; // Paare
    let fertig = false;
    el.innerHTML = `<div class="b5-bau"><section class="b5-links"><div class="b5-blatt"></div><div class="b5-knopfzeile"><button type="button" class="los">Start</button><button type="button" class="hell" data-m="-300" aria-label="5 Minuten weniger">−5</button><button type="button" class="hell" data-m="300" aria-label="5 Minuten mehr">+5</button></div><div class="b5-paare"></div></section><section class="b5-mitte"><h4>Heute dran</h4><div class="b5-pakete"></div></section><section class="b5-rechts"><h4>Bauhilfe</h4><div class="b5-hilfe"></div></section></div><div class="b5-wechsel" hidden><b>Wechsel!</b><span>Wer angesagt hat, setzt jetzt um.</span><button type="button">Weiter bauen</button></div><div class="b5-sichern" hidden><label class="pm-haken"><input type="checkbox"><span>Unsere Dateien sind gespeichert.</span></label><label class="pm-haken"><input type="checkbox"><span>Eine Kopie liegt an einem zweiten Ort.</span></label></div>${k.fuss(0, d.satz || "Speichert alle zehn Minuten.")}`;
    const q = s => el.querySelector(s);
    const u = W85.uhr({
      el,
      sek: GANZ,
      tick: r => {
        q(".b5-blatt").innerHTML = W85.ring(r, ganz, "Bauzeit");
        if (!getauscht && r > 0 && r <= ganz / 2 && u?.an) {
          getauscht = true;
          paare();
          q(".b5-wechsel").hidden = false;
        }
      },
      ende: () => {
        q(".los").textContent = "Start";
        k.melde("Die Bauzeit ist um. Speichert, was ihr habt.", "ja");
        sichern();
      },
    });
    function mische() {
      const L = STUNDE.misch(W85.da(d.stunde));
      P = [];
      while (L.length) P.push(L.splice(0, L.length == 3 ? 3 : 2));
    }
    function paare() {
      if (!P) mische();
      q(".b5-paare").innerHTML = `${P.map(x => {
        const [a, b, c] = getauscht ? [x[1], x[0], x[2]] : x;
        return a && b
          ? `<p>${W85.name(a)} sagt an, ${W85.name(b)} setzt um${c ? `, ${W85.name(c)} prüft mit` : ""}</p>`
          : `<p>${W85.name(a || b)} arbeitet allein</p>`;
      }).join("")}<button type="button" class="hell">Neu mischen</button>`;
      q(".b5-paare button").onclick = () => (mische(), paare(), k.passt());
    }
    function pakete() {
      const A = MAPPE.d.pakete
        .filter(p => p.t.trim() && (p.bis <= d.stunde || p.stand == 1 || p.stand == 2 || !p.bis))
        .filter(p => p.stand < 3 || p.bis == d.stunde)
        .sort((a, b) => (a.bis || 99) - (b.bis || 99));
      q(".b5-pakete").innerHTML =
        `${A.length ? `<ul>${A.map(p => `<li class="s${p.stand}"><button type="button" class="pm-stand s${p.stand}" data-id="${p.id}" aria-label="${BLAETTER.STAND[p.stand]}, weiterschalten">${BLAETTER.standbild(p.stand)}</button><span>${W85.esc(p.t)}<br>${MAPPE.schild(p.wer)}${p.bis && p.bis < d.stunde && p.stand < 3 ? " <small>überfällig</small>" : ""}</span></li>`).join("")}</ul>` : `<p>${MAPPE.d.da ? "Kein offenes Paket für heute." : "Öffnet zuerst eure Mappe."}</p>`}<button type="button" class="hell plan">${MAPPE.d.da ? "Zum ganzen Plan" : "Mappe öffnen"}</button>`;
      q(".b5-pakete .plan").onclick = () => MAPPE.auf(MAPPE.d.da ? "plan" : "blick");
      el.querySelectorAll("[data-id]").forEach(
        b =>
          (b.onclick = () => {
            MAPPE.aendere(m => {
              const p = m.pakete.find(x => x.id == b.dataset.id);
              p.stand = (p.stand + 1) % 4;
            });
          }),
      );
    }
    const zurhilfe = () => {
      const a = MAPPE.auftrag();
      W85.hilfe(q(".b5-hilfe"), (a || AUFTRAEGE.eigene).bau);
    };
    q(".b5-wechsel button").onclick = () => (q(".b5-wechsel").hidden = true);
    q(".los").onclick = () => {
      if (u.an) u.halt();
      else u.start();
      q(".los").textContent = u.an ? "Pause" : "Weiter";
      if (!u.an) return;
      q(".b5-bau").classList.remove("zuende");
      if (!fertig) {
        q(".b5-sichern").hidden = true;
        k.weiter("Bauzeit beenden", sichern);
      }
    };
    el.querySelectorAll("[data-m]").forEach(
      b =>
        (b.onclick = () => {
          const r = Math.max(60, u.rest + +b.dataset.m);
          ganz = Math.max(ganz, r);
          if (!u.an && r > ganz - 300) ganz = r;
          u.stell(r);
        }),
    );
    function sichern() {
      u.halt();
      q(".los").textContent = "Weiter";
      el.querySelector(".sp-fuss .weiter")?.remove();
      q(".b5-sichern").hidden = false;
      q(".b5-bau").classList.add("zuende");
      k.melde("Bevor ihr aufhört:");
      k.passt();
    }
    const H = [...el.querySelectorAll(".b5-sichern input")];
    H.forEach(
      h =>
        (h.onchange = () => {
          if (!H.every(x => x.checked)) return;
          fertig = true;
          k.melde("Gut gebaut! Jetzt noch das Tagebuch.", "ja");
          gut();
        }),
    );
    u.stell(GANZ);
    paare();
    pakete();
    zurhilfe();
    let projekt = MAPPE.d.projekt;
    W85.hoer(el, art => {
      if (art) return;
      pakete();
      if (projekt != MAPPE.d.projekt) zurhilfe();
      projekt = MAPPE.d.projekt;
      if (!u.an && !getauscht) {
        P = null;
        paare();
      }
      k.passt();
    });
  },
});

/* ---------- Anleitung zum gewählten Auftrag ---------- */
SPIELKASTEN("b85", "projekt-hilfe", {
  titel: "Anleitung",
  bau(el, d, gut, k) {
    let u = null;
    function male() {
      const a = MAPPE.auftrag() || AUFTRAEGE.eigene;
      u?.halt();
      if (d.was == "bau") {
        el.innerHTML = `<div class="b5-hilfe allein"></div>${k.fuss(0, "")}`;
        W85.hilfe(el.querySelector(".b5-hilfe"), a.bau);
        k.weiter("Haben wir gelesen", () => (k.melde("Dann kann es losgehen.", "ja"), gut()));
        return;
      }
      const G = d.minuten * 60;
      el.innerHTML = `<div class="b5-proto"><section><img src="${a.bild}" alt=""><h3>${W85.esc(MAPPE.titel())}</h3></section><section><ol>${a.prototyp.map(t => `<li>${t}</li>`).join("")}</ol><div class="b5-kurzuhr"><div class="b5-blatt"></div><div class="b5-knopfzeile"><button type="button" class="los">Start</button><button type="button" class="hell mehr">+2 min</button></div></div></section></div>${k.fuss(0, "Schnell und hässlich ist erlaubt.")}`;
      const q = s => el.querySelector(s);
      u = W85.uhr({
        el,
        sek: G,
        tick: r => (q(".b5-blatt").innerHTML = W85.ring(r, G)),
        ende: () => (
          k.melde("Zeit ist um! Was fertig ist, wird getestet.", "ja"),
          (q(".los").textContent = "Start"),
          gut()
        ),
      });
      u.stell(G);
      q(".mehr").onclick = () => u.stell(u.rest + 120);
      q(".los").onclick = () => {
        if (u.an) u.halt();
        else u.start();
        q(".los").textContent = u.an ? "Pause" : "Weiter";
        if (u.an)
          k.weiter(
            "Prototyp ist fertig",
            () => (u.halt(), k.melde("Dann sucht euch ein anderes Team zum Testen.", "ja"), gut()),
          );
      };
    }
    male();
    let projekt = MAPPE.d.projekt;
    W85.hoer(el, art => {
      if (art || projekt == MAPPE.d.projekt) return;
      projekt = MAPPE.d.projekt;
      male();
    });
  },
});

/* ---------- Entscheidungen treffen ---------- */
SPIELKASTEN("b85", "projekt-chef", {
  titel: "Projektleitung",
  tipps: () => [
    "Frag dich bei jeder Wahl: Ist das Muss-Ziel in Gefahr? Muss-Ziele gehen immer vor.",
    "Reden kostet fünf Minuten. Streit kostet eine ganze Stunde.",
  ],
  bau(el, d, gut, k) {
    const N = ["Zeit", "Qualität", "Stimmung"];
    const GUT = 4;
    let [i, W] = [0, [...d.werte]];
    const balken = (vor = W) =>
      `<div class="b5-werte">${N.map((n, j) => `<div><b>${n}</b><span class="${W[j] < GUT ? "rot" : W[j] < 6 ? "gelb" : ""}"><i style="width:${W[j] * 10}%"></i></span>${W[j] != vor[j] ? `<small class="${W[j] > vor[j] ? "hoch" : "tief"}">${W[j] > vor[j] ? "+" : "−"}${Math.abs(W[j] - vor[j])}</small>` : "<small></small>"}</div>`).join("")}</div>`;
    function lage() {
      const l = d.lagen[i];
      el.innerHTML = `<div class="b5-chef">${balken()}<div class="b5-lage"><img src="${l.bild}" alt=""><p class="b5-blase">${l.t}</p></div><div class="b5-wahl">${k
        .misch(l.wahl.map((_, j) => j))
        .map(j => `<button type="button" data-j="${j}">${l.wahl[j][0]}</button>`)
        .join("")}</div></div>${k.fuss(d.lagen.length, "Was macht ihr?")}`;
      k.stand(i);
      el.querySelectorAll("[data-j]").forEach(
        b =>
          (b.onclick = () => {
            const [, w, folge] = l.wahl[b.dataset.j];
            const vor = [...W];
            W = W.map((x, j) => Math.max(0, Math.min(10, x + w[j])));
            const summe = w.reduce((a, c) => a + c, 0);
            el.querySelectorAll("[data-j]").forEach(x => {
              x.disabled = true;
              x.className = x == b ? (summe > 0 ? "ja" : "nein") : "";
            });
            el.querySelector(".b5-werte").outerHTML = balken(vor);
            k.stand(i + 1);
            k.melde(folge, summe > 0 ? "ja" : "nein");
            k.weiter(i + 1 < d.lagen.length ? "Weiter" : "Wie ist es ausgegangen?", () =>
              ++i < d.lagen.length ? lage() : ende(),
            );
          }),
      );
      k.passt();
    }
    function ende() {
      const ok = W.every(x => x >= GUT);
      el.innerHTML = `<div class="b5-chef">${balken()}<div class="b5-lage"><img src="${ok ? d.gut[0] : d.schlecht[0]}" alt=""><p class="b5-blase">${ok ? d.gut[1] : `${d.schlecht[1]} Schuld ist: ${N.filter((_, j) => W[j] < GUT).join(" und ")}.`}</p></div></div>${k.fuss(0)}`;
      if (!ok) {
        k.melde("Versucht es noch einmal. Diesmal wisst ihr, was kommt.", "nein");
        return k.weiter("Noch einmal", () => {
          i = 0;
          W = [...d.werte];
          lage();
        });
      }
      k.melde(
        `${k.sterne(W.reduce((a, b) => a + b, 0) / 26)} ${W.reduce((a, b) => a + b, 0)} von 30 Punkten.`,
        "ja",
      );
      gut();
      k.passt();
    }
    lage();
  },
});

/* ---------- Fehler im Bild anklicken ---------- */
SPIELKASTEN("b85", "projekt-suchbild", {
  titel: "Suchbild",
  tipps: d => [
    ...(d.hinweise || []),
    el => {
      const f = el.fehlt?.()[0];
      return f ? `Schau hier genau hin: ${f[4] || "links oder rechts?"}` : "Du hast schon alles gefunden.";
    },
  ],
  bau(el, d, gut, k) {
    const da = new Set();
    let daneben = 0;
    el.innerHTML = `<div class="b5-suchbild"><img src="${d.bild}" alt="${d.alt}"><svg viewBox="0 0 ${d.b} ${d.h}" aria-hidden="true"></svg></div>${k.fuss(d.stellen.length, d.frage || "Klick auf jede Stelle, die nicht passt.")}`;
    el.fehlt = () => d.stellen.filter((_, i) => !da.has(i));
    const svg = el.querySelector("svg");
    el.querySelector(".b5-suchbild").onclick = e => {
      const r = svg.getBoundingClientRect();
      const [x, y] = [((e.clientX - r.left) / r.width) * d.b, ((e.clientY - r.top) / r.height) * d.h];
      const i = d.stellen.findIndex(([a, b, q], j) => !da.has(j) && Math.hypot(x - a, y - b) <= q);
      if (i < 0) {
        if (d.stellen.some(([a, b, q]) => Math.hypot(x - a, y - b) <= q)) return;
        daneben++;
        svg.insertAdjacentHTML(
          "beforeend",
          `<path class="daneben" d="M${x - 9} ${y - 9}l18 18M${x + 9} ${y - 9}l-18 18"/>`,
        );
        const p = svg.lastChild;
        setTimeout(() => p.remove(), 700);
        return k.melde("Hier ist alles in Ordnung.");
      }
      da.add(i);
      const [a, b, q, t] = d.stellen[i];
      svg.insertAdjacentHTML("beforeend", `<circle cx="${a}" cy="${b}" r="${q}"/>`);
      k.stand(da.size);
      if (da.size < d.stellen.length) return k.melde(t, "ja");
      k.melde(`${k.sterne(d.stellen.length / (d.stellen.length + daneben))} ${t} ${d.ende}`, "ja");
      gut();
    };
  },
});

/* ---------- Testlabor: eine App voller Fehler ---------- */
SPIELKASTEN("b85", "projekt-testlabor", {
  titel: "Testlabor",
  tipps: () => [
    "Mach genau das, was im Testfall steht. Vergleich dann das Ergebnis mit dem, was erwartet wird.",
    "Schau auch auf die Zahl der Sekunden und auf das Bild.",
  ],
  bau(el, d, gut, k) {
    const U = d.uebungen;
    let seite = "start";
    let n = 0;
    const urteil = Array(d.faelle.length).fill(null);
    let versuche = 0;
    el.innerHTML = `<div class="b5-labor"><section class="b5-geraet"><div class="b5-app"></div></section><section class="b5-faelle"><h4>Testfälle</h4><ol>${d.faelle.map(([a, e], i) => `<li><p>${a} <small>Erwartet: ${e}</small></p><span role="group" aria-label="Testfall ${i + 1}"><button type="button" data-f="${i}" data-u="1" aria-pressed="false">klappt</button><button type="button" data-f="${i}" data-u="0" aria-pressed="false">Fehler</button></span></li>`).join("")}</ol></section></div>${k.fuss(0, "Probier die App aus und prüf jeden Fall.")}`;
    const app = el.querySelector(".b5-app");
    const geh = (s, x) => {
      seite = s;
      if (x != null) n = x;
      zeig();
    };
    function zeig(extra = "") {
      const x = U[n];
      app.innerHTML =
        seite == "start"
          ? `<h5>Zappelwürfel</h5><img src="${d.wuerfel}" alt="Würfel"><button type="button" data-a="wurf">Würfeln</button><button type="button" data-a="anleitung">Anleitung</button>`
          : seite == "anleitung"
            ? `<h5>Anleitung</h5><ol>${d.anleitung.map(t => `<li>${t}</li>`).join("")}</ol><button type="button" data-a="start">Zurück</button>`
            : seite == "fertig"
              ? `<h5>Geschafft!</h5><img src="${d.froh}" alt=""><button type="button" data-a="wurf">Noch einmal</button><button type="button" data-a="start">Startseite</button>`
              : `<h5>${n + 1}: ${x.t}</h5><img src="${x.bild}" alt="${x.alt}"><p class="b5-sek">${x.sek} Sekunden</p>${extra}<div><button type="button" data-a="ton">Ton</button><button type="button" data-a="fertig">Fertig</button><button type="button" data-a="zurueck">Zurück</button></div>`;
      app.querySelectorAll("[data-a]").forEach(b => (b.onclick = () => tu(b.dataset.a)));
    }
    let naechste = 0;
    const tu = a => {
      if (a == "wurf") return geh("uebung", naechste++ % U.length);
      if (a == "ton") return zeig(`<p class="b5-laut">${d.ton}</p>`);
      if (a == "zurueck") return geh(U[n].zurueck || "start");
      geh(a);
    };
    zeig();
    el.querySelectorAll("[data-f]").forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.f;
          urteil[i] = b.dataset.u == "1";
          const li = b.closest("li");
          li.className = "";
          li.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x == b));
          if (urteil.some(u => u == null)) return;
          k.weiter("Protokoll prüfen", pruef);
        }),
    );
    function pruef() {
      versuche++;
      const L = [...el.querySelectorAll(".b5-faelle li")];
      let falsch = 0;
      d.faelle.forEach(([, , ok, grund], i) => {
        const r = urteil[i] == ok;
        L[i].className = r ? "ja" : "nein";
        falsch += !r;
        if (r && !ok && !L[i].querySelector(".b5-grund"))
          L[i].querySelector("p").insertAdjacentHTML("beforeend", `<em class="b5-grund">${grund}</em>`);
      });
      if (falsch) {
        k.melde(
          `${falsch == 1 ? "Ein Urteil stimmt" : `${falsch} Urteile stimmen`} noch nicht. Wiederhol die roten Testfälle.`,
          "nein",
        );
        return k.passt();
      }
      el.querySelectorAll("[data-f]").forEach(b => (b.disabled = true));
      el.querySelector(".b5-labor").classList.add("geschafft");
      k.melde(`${k.sterne(versuche == 1 ? 1 : versuche == 2 ? 0.7 : 0.4)} ${d.ende}`, "ja");
      gut();
      k.passt();
    }
  },
});

/* ---------- Pitch: das Publikum wecken ---------- */
SPIELKASTEN("b85", "projekt-pitch", {
  titel: "Vorstellung",
  tipps: () => [
    "Stell dir vor, du gehst an dem Stand vorbei. Bei welchem Satz bleibst du stehen?",
    "Gut sind Fragen, Bilder im Kopf und alles, was man gleich ausprobieren darf.",
  ],
  bau(el, d, gut, k) {
    let i = 0;
    let wach = 1;
    let punkte = 0;
    const reihe = () =>
      `<div class="b5-publikum" role="img" aria-label="${wach} von ${d.publikum.length} hören zu">${d.publikum.map((f, j) => `<span class="${j < wach ? "wach" : ""}"><img src="${f}" alt=""></span>`).join("")}</div>`;
    const gesagt = [];
    function runde() {
      const r = d.runden[i];
      el.innerHTML = `<div class="b5-pitch">${reihe()}<div class="b5-buehne"><img src="${d.redner}" alt=""><p class="b5-blase">${gesagt.at(-1) || "…"}</p></div><h4>${i + 1}. ${r.t}</h4><div class="b5-wahl">${k
        .misch(r.wahl.map((_, j) => j))
        .map(j => `<button type="button" data-j="${j}">${r.wahl[j][0]}</button>`)
        .join("")}</div></div>${k.fuss(d.runden.length, "Welcher Satz weckt die Leute auf?")}`;
      k.stand(i);
      el.querySelectorAll("[data-j]").forEach(
        b =>
          (b.onclick = () => {
            const [satz, ok, grund] = r.wahl[b.dataset.j];
            wach = Math.max(0, Math.min(d.publikum.length, wach + (ok ? 1 : -1)));
            punkte += !!ok;
            el.querySelector(".b5-publikum").outerHTML = reihe();
            el.querySelector(".b5-blase").innerHTML = satz;
            el.querySelectorAll("[data-j]").forEach(x => {
              x.disabled = true;
              if (r.wahl[x.dataset.j][1]) x.className = "ja";
            });
            if (!ok) b.className = "nein";
            gesagt.push(r.wahl.find(w => w[1])[0]);
            k.stand(i + 1);
            k.melde(grund, ok ? "ja" : "nein");
            k.weiter(i + 1 < d.runden.length ? "Weiter" : "Applaus!", () =>
              ++i < d.runden.length ? runde() : ende(),
            );
          }),
      );
      k.passt();
    }
    function ende() {
      wach = punkte >= d.runden.length - 1 ? d.publikum.length : wach;
      el.innerHTML = `<div class="b5-pitch">${reihe()}<div class="b5-buehne"><img src="${d.redner}" alt=""><ol class="b5-rede">${d.runden.map(r => `<li>${r.wahl.find(w => w[1])[0]}</li>`).join("")}</ol></div></div>${k.fuss(0)}`;
      k.melde(`${k.sterne(punkte / d.runden.length)} ${d.ende}`, "ja");
      gut();
      k.passt();
    }
    runde();
  },
});

/* ---------- Messe: erst die einen am Stand, dann die anderen ---------- */
SPIELKASTEN("b85", "projekt-messe", {
  titel: "Messe",
  bau(el, d, gut, k) {
    const G = d.minuten * 60;
    let r = 0;
    let u = null;
    const gruppen = () => {
      const L = W85.leute();
      const h = Math.ceil(L.length / 2);
      return [L.slice(0, h), L.slice(h)];
    };
    function male() {
      const [a, b] = gruppen();
      const [stand, los] = r ? [b, a] : [a, b];
      el.innerHTML = `<div class="b5-messe"><div class="b5-blatt"></div><div><h3>Runde ${r + 1} von 2</h3><p><b>Am Stand:</b> ${stand.map(W85.name).join(" ")}</p><p><b>Unterwegs:</b> ${los.map(W85.name).join(" ")}</p><ul><li>Am Stand: jeden begrüßen, zeigen, ausprobieren lassen.</li><li>Unterwegs: mindestens drei Stände besuchen und an jedem etwas Gutes finden.</li></ul><div class="b5-knopfzeile"><button type="button" class="los">Start</button><button type="button" class="hell mehr">+1 min</button></div></div></div>${k.fuss(0, "")}`;
      u?.halt();
      u = W85.uhr({
        el,
        sek: G,
        tick: x => (el.querySelector(".b5-blatt").innerHTML = W85.ring(x, G, `Runde ${r + 1}`)),
        ende: naechst,
      });
      u.stell(G);
      el.querySelector(".mehr").onclick = () => u.stell(u.rest + 60);
      el.querySelector(".los").onclick = e => {
        if (u.an) u.halt();
        else u.start();
        e.target.textContent = u.an ? "Pause" : "Weiter";
        if (u.an) k.weiter(r ? "Messe beenden" : "Wechsel", naechst);
      };
    }
    function naechst() {
      u.halt();
      if (!r) {
        r = 1;
        male();
        return k.melde("Wechsel! Übergabe am Stand in einer Minute.", "ja");
      }
      el.querySelectorAll(".b5-messe button, .sp-fuss .weiter").forEach(b => (b.disabled = true));
      k.melde("Die Messe ist vorbei. Applaus für alle!", "ja");
      gut();
    }
    male();
    W85.hoer(el, art => !art && !u.an && !r && male());
  },
});

/* ---------- Abgabe ---------- */
SPIELKASTEN("b85", "projekt-abgabe", {
  titel: "Abgabe",
  bau(el, d, gut, k) {
    let gespeichert = false;
    function male(art) {
      if (art == "text") return;
      const m = MAPPE.d;
      if (!m.da) {
        el.innerHTML = "<div></div>";
        return MAPPE.waehle(el.firstChild, () => male());
      }
      const L = BLAETTER.lage(m);
      const offen = BLAETTER.REIHE.filter(x => !L[x][0]);
      if (art == "gespeichert") gespeichert = true;
      el.innerHTML = `<div class="b5-abgabe"><section><h4>${offen.length ? "Das ist noch offen" : "Alles ist vollständig!"}</h4>${
        offen.length
          ? `<ul${offen.length > 6 ? ' class="kurz"' : ""}>${offen.map(x => `<li><button type="button" class="hell" data-b="${x}">${BLAETTER[x].n}</button> <span>${L[x][1]}</span></li>`).join("")}</ul><p>Ihr dürft auch so abgeben. Schreibt dann auf das Blatt „Ergebnis“, warum etwas fehlt.</p>`
          : "<p>Vom Team bis zum Rückblick ist jedes Blatt ausgefüllt.</p>"
      }</section><section><h4>So gebt ihr ab</h4><ol><li><button type="button" class="speichern">Mappe speichern</button>${gespeichert ? ' <b class="gut">✓ gespeichert</b>' : ""}</li><li>Legt diese Datei zu euren anderen Dateien in den Abgabeordner, den eure Lehrkraft nennt.</li><li><label class="pm-haken"><input type="checkbox"${gespeichert ? "" : " disabled"}><span>Mappe und Projekt sind abgegeben.</span></label></li></ol></section></div>${k.fuss(0)}`;
      el.querySelectorAll("[data-b]").forEach(b => (b.onclick = () => MAPPE.auf(b.dataset.b)));
      el.querySelector(".speichern").onclick = MAPPE.speichern;
      el.querySelector("input").onchange = e => {
        if (!e.target.checked) return;
        k.melde("Abgegeben! Vierzehn Stunden, ein Projekt. Darauf könnt ihr stolz sein.", "ja");
        gut();
      };
      k.passt();
    }
    male();
    W85.hoer(el, art => !el.querySelector("input:checked") && male(art));
  },
});

/* ---------- Standschild drucken ---------- */
SPIELKASTEN("b85", "projekt-schild", {
  titel: "Standschild",
  bau(el, d, gut, k) {
    const male = () => {
      const m = MAPPE.d;
      const a = MAPPE.auftrag();
      el.innerHTML = `<div class="b5-schild"><div><h3>${W85.esc(MAPPE.titel())}</h3><p>${W85.esc(m.ziel || "Hier erscheint euer Ziel in einem Satz.")}</p><p>${W85.leute().map(W85.name).join(" ")}</p></div>${m.bilder.produkt[0] || a ? `<img src="${m.bilder.produkt[0] || a.bild}" alt="">` : ""}</div>${k.fuss(0, "Name, Satz und Bild kommen aus eurer Mappe.")}`;
      k.weiter("Schild drucken (A4 quer)", () => {
        AUSDRUCK.schild(m);
        k.melde("Das Schild ist in einem neuen Tab aufgegangen.", "ja");
        gut();
      });
    };
    male();
    W85.hoer(el, art => !art && male());
  },
});

/* ---------- Prägewerk als Schritt in der Stunde ---------- */
SPIELKASTEN("b85", "projekt-praegewerk", {
  titel: "Prägewerk",
  bau(el, d, gut) {
    el.innerHTML = "<div></div>";
    PRAEGEWERK(el.firstChild, { ...d, fertig: gut });
  },
});

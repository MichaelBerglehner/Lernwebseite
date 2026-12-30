/* Werkzeuge für Modul 1.8 (Grundlagen elektronischer Datenverarbeitung):
   fliessband     Karten kommen nacheinander aufs Band und gehören in die richtige Kiste
   bord           Karten in eine Tabelle legen
   automat        Getränkeautomat zum Bedienen, auf Wunsch mit einem Fehler bei Eingabe, Verarbeitung oder Ausgabe
   stecker        Geräte an der Rückseite des Computers anschließen
   pcbau          Einen Computer aus Teilen zusammenbauen
   gedaechtnis    Arbeitsspeicher und SSD: Was ist nach einem Stromausfall noch da?
   wunschpc       Teile aussuchen, die zu Wunsch, Budget und Netzteil passen
   stationen      Den Weg durch Hardware, Betriebssystem und Programm anklicken
   zentrale       Das Betriebssystem spielen und Anfragen verteilen
   ramplatz       Platz im Arbeitsspeicher schaffen
   jongleur       Dem Prozessor zeigen, welches Programm als Nächstes drankommt
   taskmanager    Das Programm finden, das alles bremst
   wettrechnen    Kopfrechnen gegen die Z3
   schaetzen      Zahlen mit dem Regler schätzen
   stromrechner   Was kostet ein Gerät im Jahr?
   datenbloecke   Wo liegt eine Datei auf der SSD?
   postfach       Nachrichten prüfen: echt oder Falle?
   wurm           Computer updaten, bevor der Wurm da ist
   backup         Orte für Sicherungskopien aussuchen und auf die Probe stellen
   knacker        Ein Passwort wirklich ausprobieren lassen
   merksatz       Aus einem Satz wird ein Passwort
   passwortspiel  Das verrückte Passwort mit immer neuen Regeln
   einschalten    Den eigenen PC starten

   In den Inhalten heißt der Schritt { art: "spiel", name: "fliessband", daten: {...} }. Er zählt als Aufgabe, sobald
   alles gelöst ist. Modellrechner und Dateimanager stehen in js/rechner, ebenso die Zeichnungen (bauteile.js) und das
   Ziehen mit der Maus (ziehen.js). */
{
  const ORT = "bilder/kabelsalat/";
  const melde = (el, t, art = "") => {
    const m = el.querySelector(".satz");
    m.className = "satz " + art;
    m.innerHTML = t;
    dispatchEvent(new Event("resize"));
  };
  const neu = (name, o) =>
    (WERKZEUGE[name] = {
      klasse: "w18",
      ...o,
      bau(el, d, gut) {
        let da = false;
        o.bau(el, d || {}, () => {
          if (da) return;
          da = true;
          gut?.();
          dispatchEvent(new Event("resize"));
        });
      },
    });
  const punkte = (n, da) =>
    `<span class="w18-stand" role="img" aria-label="${da} von ${n} geschafft">${Array.from({ length: n }, (_, i) => `<i class="${i < da ? "ja" : ""}"></i>`).join("")}</span>`;
  const fuss = (n, t) =>
    `<div class="w18-fuss">${n ? punkte(n, 0) : ""}<p class="satz" role="status">${t}</p></div>`;
  const zaehlt = (el, n, da) => (el.querySelector(".w18-stand").outerHTML = punkte(n, da));
  // Knopf rechts unten: Nach dem Klick verschwindet er, und f() macht weiter
  const weiterMit = (el, t, f) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "weiter";
    b.textContent = t;
    b.onclick = () => {
      b.remove();
      f();
    };
    el.querySelector(".w18-fuss").append(b);
    dispatchEvent(new Event("resize"));
  };
  const misch = a => STUNDE.misch(a);
  const ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const wartet = (el, ms, f) => setTimeout(() => el.isConnected && f(), ruhig() ? Math.min(ms, 60) : ms);
  const euro = z => z.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  const zahl = (z, n = 0) => z.toLocaleString("de-DE", { maximumFractionDigits: n });
  // Lange Wörter dürfen in schmalen Kästen getrennt werden, aber nur an diesen Stellen
  const TRENNEN =
    "Laut-sprecher Text-programm Tabellen-programm Bild-schirm Bild-anzeige Kauf-software Test-version Mittel-klasse Ober-klasse Grafik-karte Arbeits-speicher Betriebs-system ange-schlossen ange-steckt Schul-ranzen Schub-lade Wasch-maschine Spiele-konsole Sprach-hilfe Ver-arbeitung Main-board Strom-kabel Seiten-wand".split(
      " ",
    );
  const trenn = t => TRENNEN.reduce((s, w) => s.replaceAll(w.replace("-", ""), w.replace("-", "&shy;")), t);
  const bild = (n, t = "") => `<img src="${ORT}${n}.svg" alt="${t}" draggable="false">`;
  const sterne = quote => {
    const n = quote >= 0.9 ? 3 : quote >= 0.65 ? 2 : 1;
    return `<span class="w18-sterne" role="img" aria-label="${n} von 3 Sternen">${"★".repeat(n)}<i>${"★".repeat(3 - n)}</i></span>`;
  };

  /* ---------- Fließband ---------- */
  // kisten: ["Eingabe", …], dinge: [[Text, Nummer der Kiste, Bild, Begründung], …]. mix: false behält die Reihenfolge.
  neu("fliessband", {
    titel: "Fließband",
    tipps: d => [
      el => {
        const i = el.querySelector(".w18-band")?.dataset.jetzt;
        return i === undefined || i === ""
          ? "Das Band ist leer. Alles ist verpackt."
          : `„${d.dinge[i][0]}“ gehört in die Kiste „${d.kisten[d.dinge[i][1]]}“.`;
      },
    ],
    bau(el, d, gut) {
      let schlange, sofort, da, patzer;
      const n = d.dinge.length;
      el.innerHTML = `<div class="w18-fb"><p class="w18-frage">${d.frage || "In welche Kiste gehört die Karte?"}</p><div class="w18-band" aria-live="polite"><div class="w18-karten"></div></div><div class="w18-kisten" role="group" aria-label="Kisten">${d.kisten.map((k, i) => `<button type="button" data-k="${i}"${d.farben ? ` style="--k:${d.farben[i]}"` : ""}><kbd>${i + 1}</kbd><b>${trenn(k)}</b><small></small></button>`).join("")}</div>${fuss(n, "")}</div>`;
      const q = s => el.querySelector(s);
      const karte = (i, k) =>
        `<div class="w18-karte ${k}">${d.dinge[i][2] ? bild(d.dinge[i][2]) : ""}<b>${d.dinge[i][0]}</b></div>`;
      const zeig = () => {
        q(".w18-band").dataset.jetzt = schlange[0] ?? "";
        q(".w18-karten").innerHTML = schlange
          .slice(0, 4)
          .map((i, j) => karte(i, j ? "" : "vorn"))
          .join("");
      };
      const los = () => {
        schlange = d.mix === false ? d.dinge.map((_, i) => i) : misch(d.dinge.map((_, i) => i));
        sofort = 0;
        da = 0;
        patzer = new Set();
        el.querySelectorAll(".w18-kisten small").forEach(s => (s.textContent = ""));
        q(".w18-kisten").classList.remove("fertig");
        zaehlt(el, n, 0);
        zeig();
        melde(el, `Klicke auf die passende Kiste. Es geht auch mit den Tasten 1 bis ${d.kisten.length}.`);
      };
      const wirf = k => {
        if (!schlange.length) return;
        const i = schlange[0];
        const [t, r, , warum] = d.dinge[i];
        const b = q(`[data-k="${k}"]`);
        if (k != r) {
          patzer.add(i);
          schlange.push(schlange.shift());
          b.classList.remove("nein");
          void b.offsetWidth;
          b.classList.add("nein");
          zeig();
          return melde(
            el,
            `„${t}“ passt nicht in „${d.kisten[k]}“. Die Karte kommt später noch einmal.`,
            "nein",
          );
        }
        schlange.shift();
        da++;
        if (!patzer.has(i)) sofort++;
        const s = b.querySelector("small");
        s.textContent = +s.textContent + 1;
        b.classList.remove("ja");
        void b.offsetWidth;
        b.classList.add("ja");
        zaehlt(el, n, da);
        zeig();
        if (schlange.length) return melde(el, `<b>Richtig!</b> ${warum || ""}`, "ja");
        q(".w18-kisten").classList.add("fertig");
        q(".w18-karten").innerHTML =
          `<p class="w18-leer">${sterne(sofort / n)}<b>${sofort} von ${n}</b> beim ersten Versuch<button type="button" class="hell">Noch einmal</button></p>`;
        q(".w18-leer button").onclick = los;
        melde(el, `${warum ? warum + " " : ""}${d.ende || "Alles ist verpackt."}`, "ja");
        gut();
      };
      q(".w18-kisten").onclick = e => {
        const b = e.target.closest("button");
        if (b) wirf(+b.dataset.k);
      };
      addEventListener("keydown", function taste(e) {
        if (!el.isConnected) return removeEventListener("keydown", taste);
        if (el.closest(".folie")?.hidden || e.ctrlKey || e.altKey || e.metaKey) return;
        const k = +e.key - 1;
        if (k >= 0 && k < d.kisten.length && schlange.length && !e.target.closest?.("input,textarea,select"))
          wirf(k);
      });
      ziehbar(q(".w18-fb"), ".w18-karte.vorn", "[data-k]", (_, k) => wirf(+k.dataset.k));
      los();
    },
  });

  /* ---------- Karten in eine Tabelle legen ---------- */
  // kopf: ["Eingabe", …], zeilen: [[Name, Bild], …], karten: [[Text, Zeile, Spalte], …]
  neu("bord", {
    titel: "Ordne die Karten",
    tipps: d => [
      el => {
        const b = el.querySelector(".w18-vorrat button:not([hidden])");
        if (!b) return "Alle Karten liegen richtig.";
        const [t, z, s] = d.karten[b.dataset.i];
        return `„${t}“ gehört zu <b>${d.zeilen[z][0]}</b>, Spalte <b>${d.kopf[s]}</b>.`;
      },
    ],
    bau(el, d, gut) {
      let wahl = null;
      let da = 0;
      let patzer = 0;
      const n = d.karten.length;
      el.innerHTML = `<div class="w18-bo" style="--s:${d.kopf.length}"><div class="w18-tafel" role="table"><div class="w18-zeile kopf" role="row"><span role="columnheader">${d.ecke || ""}</span>${d.kopf.map((k, i) => `<b role="columnheader"${d.farben ? ` style="--k:${d.farben[i]}"` : ""}>${trenn(k)}</b>`).join("")}</div>${d.zeilen
        .map(
          ([t, b], z) =>
            `<div class="w18-zeile" role="row"><span role="rowheader">${b ? bild(b) : ""}${trenn(t)}</span>${d.kopf.map((k, s) => `<div role="cell"><button type="button" class="feld" data-z="${z}" data-s="${s}" aria-label="${t}, ${k}"></button></div>`).join("")}</div>`,
        )
        .join("")}</div><div class="w18-vorrat">${misch(d.karten.map((_, i) => i))
        .map(
          i =>
            `<button type="button" class="karte" data-i="${i}" aria-pressed="false">${d.karten[i][0]}</button>`,
        )
        .join(
          "",
        )}</div>${fuss(n, d.frage || "Zieh jede Karte in ihr Feld. Oder klicke zuerst die Karte an und dann das Feld.")}</div>`;
      const q = s => el.querySelector(s);
      const waehle = b => {
        wahl = b;
        el.querySelectorAll(".karte").forEach(x => x.setAttribute("aria-pressed", x == b));
        q(".w18-tafel").classList.toggle("wartet", !!b);
      };
      const leg = (k, f) => {
        const [t, z, s, warum] = d.karten[k.dataset.i];
        if (f.disabled) return;
        if (+f.dataset.z != z || +f.dataset.s != s) {
          patzer++;
          f.classList.remove("nein");
          void f.offsetWidth;
          f.classList.add("nein");
          const richtig = +f.dataset.z == z;
          return melde(
            el,
            richtig
              ? `Die Zeile stimmt. Aber ist „${t}“ wirklich „${d.kopf[f.dataset.s]}“?`
              : `„${t}“ passt nicht zu „${d.zeilen[f.dataset.z][0]}“.`,
            "nein",
          );
        }
        f.textContent = t;
        f.classList.remove("nein");
        f.classList.add("ja");
        f.disabled = true;
        k.hidden = true;
        waehle(null);
        da++;
        zaehlt(el, n, da);
        if (da < n) return melde(el, warum || "Passt!", "ja");
        melde(el, `${sterne(1 - patzer / n)} ${d.ende || "Die Tabelle ist voll."}`, "ja");
        gut();
      };
      el.onclick = e => {
        const k = e.target.closest(".karte");
        if (k) return waehle(wahl == k ? null : k);
        const f = e.target.closest(".feld");
        if (!f) return;
        if (wahl) return leg(wahl, f);
        melde(el, "Klicke zuerst unten eine Karte an.");
      };
      ziehbar(q(".w18-bo"), ".karte", ".feld", leg);
    },
  });

  /* ---------- Getränkeautomat ---------- */
  // fehler: ["A", "E", "V"] = drei kaputte Automaten nacheinander. Ohne fehler: ansehen und drei Ziele schaffen.
  const SORTEN = [
    ["Wasser", 1, "#4fa8e0"],
    ["Limo", 2, "#ff9a2e"],
    ["Saft", 3, "#a5140d"],
  ];
  const DOSE = (x, y, c, k = 1) =>
    `<g transform="translate(${x} ${y}) scale(${k})" stroke="#111" stroke-width="3.4"><rect x="-13" y="-42" width="26" height="42" rx="4" fill="${c}"/><ellipse cx="0" cy="-42" rx="13" ry="4" fill="#dfe5e8"/><path d="M-8-28H8M-8-20H8" stroke="#fff"/></g>`;
  neu("automat", {
    titel: "Karls Automat",
    tipps: d =>
      d.fehler
        ? [
            "Mach bei jedem Automaten dasselbe: 2 € einwerfen, dann eine Taste drücken, dann ins Ausgabefach schauen.",
            "Kommt die Münze auf der Anzeige an? Stimmt die Rechnung? Fällt etwas heraus? Beim ersten Nein hast du den Fehler gefunden.",
          ]
        : ["Klicke zuerst auf eine Münze, danach auf eine Taste. Unten im Fach liegt dein Getränk."],
    bau(el, d, gut) {
      const F = d.fehler || [];
      const ZIELE = [
        ["Kauf ein <b>Wasser</b> für 1 €.", x => x.kauf == "Wasser"],
        ["Versuch, einen <b>Saft</b> zu bekommen, obwohl das Geld nicht reicht.", x => x.zuwenig],
        ["Kauf etwas und bekomme <b>Wechselgeld</b>.", x => x.rest > 0],
      ];
      let nr = 0;
      let geld = 0;
      let getan = { muenze: false, taste: false };
      let arbeitet = false;
      el.innerHTML = `<div class="w18-au"><svg viewBox="0 0 330 420" role="group" aria-label="Getränkeautomat"><g stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><rect x="10" y="8" width="300" height="396" rx="16" fill="#1d7ca1" stroke-width="6"/><rect x="28" y="28" width="160" height="250" rx="8" fill="#dff3fd"/>${SORTEN.map(([, , c], j) => `${[0, 1, 2, 3].map(i => DOSE(50 + i * 38, 88 + j * 80, c)).join("")}<path d="M28 ${92 + j * 80}H188" stroke-width="4"/>`).join("")}<rect x="204" y="28" width="90" height="62" rx="6" fill="#11181b"/><rect x="28" y="300" width="160" height="82" rx="8" fill="#11181b"/><rect x="204" y="236" width="90" height="70" rx="8" fill="#125a77"/><rect class="schlitz" x="244" y="250" width="10" height="34" rx="4" fill="#11181b"/><rect x="214" y="324" width="70" height="52" rx="8" fill="#11181b"/></g><foreignObject x="206" y="30" width="86" height="58"><p class="w18-anzeige"></p></foreignObject>${SORTEN.map(([n, p], j) => `<g class="w18-taste" data-t="${j}" tabindex="0" role="button" aria-label="${n}, ${p} €"><rect x="204" y="${100 + j * 44}" width="90" height="37" rx="8" fill="#fff" stroke="#111" stroke-width="4"/><text x="249" y="${124 + j * 44}" text-anchor="middle">${n} ${p} €</text></g>`).join("")}<g class="w18-fach"></g><g class="w18-rueck"></g></svg><div class="w18-neben">${F.length ? "" : '<ol class="w18-log" aria-label="Was gerade passiert"><li class="leer">Hier steht gleich, was im Automaten passiert.</li></ol>'}<p class="w18-geld"><span>Dein Geld:</span> <button type="button" data-m="1">1 €</button><button type="button" data-m="2">2 €</button></p>${F.length ? '<div class="w18-wahl eva" role="group" aria-label="Wo steckt der Fehler?"><button type="button" data-w="E">Eingabe</button><button type="button" data-w="V">Verarbeitung</button><button type="button" data-w="A">Ausgabe</button></div>' : ""}${fuss(F.length || ZIELE.length, "")}</div></div>`;
      const q = s => el.querySelector(s);
      const log = (art, t) => {
        const l = q(".w18-log");
        if (!l) return;
        l.querySelector(".leer")?.remove();
        l.insertAdjacentHTML("beforeend", `<li class="${art}"><b>${art}</b>${t}</li>`);
        while (l.children.length > 6) l.firstElementChild.remove();
      };
      const zeige = t => (q(".w18-anzeige").innerHTML = t);
      const kaputt = () => F[nr];
      const frage = () => {
        geld = 0;
        getan = { muenze: false, taste: false };
        q(".w18-fach").innerHTML = "";
        q(".w18-rueck").innerHTML = "";
        zeige("Bitte Geld<br>einwerfen");
        if (F.length)
          melde(
            el,
            `<b>Automat ${nr + 1} von ${F.length}:</b> Teste ihn. Wo steckt der Fehler: Eingabe, Verarbeitung oder Ausgabe?`,
          );
        else melde(el, ZIELE[nr][0]);
      };
      const pruefe = x => {
        if (F.length || nr >= ZIELE.length || !ZIELE[nr][1](x)) return;
        nr++;
        zaehlt(el, ZIELE.length, nr);
        if (nr < ZIELE.length) return melde(el, `<span class="gut">Geschafft!</span> ${ZIELE[nr][0]}`);
        melde(
          el,
          d.ende || "Eingabe, Verarbeitung, Ausgabe: So arbeitet jeder Automat und jeder Computer.",
          "ja",
        );
        gut();
      };
      const muenzen = (n, wo) =>
        Array.from(
          { length: Math.min(n, 5) },
          (_, i) =>
            `<g class="${wo}"><circle cx="${232 + (i % 3) * 17}" cy="${360 - Math.floor(i / 3) * 14}" r="11" fill="#ffd21f" stroke="#111" stroke-width="3"/><text x="${232 + (i % 3) * 17}" y="${364 - Math.floor(i / 3) * 14}" text-anchor="middle" class="klein">1</text></g>`,
        ).join("");
      const wirf = m => {
        if (arbeitet) return;
        getan.muenze = true;
        q(".w18-rueck").innerHTML = "";
        q(".schlitz").classList.remove("an");
        void q(".schlitz").getBoundingClientRect();
        q(".schlitz").classList.add("an");
        if (kaputt() == "E") {
          q(".w18-rueck").innerHTML = muenzen(m, "faellt");
          return melde(el, "Die Münze fällt unten wieder heraus. Auf der Anzeige passiert nichts.");
        }
        log("E", `Münze: ${m} €`);
        geld += m;
        log("V", `Guthaben = ${geld - m} + ${m} = ${geld} €`);
        zeige(`Guthaben<br>${geld} €`);
        log("A", `Anzeige: ${geld} €`);
        if (F.length) melde(el, `Der Automat zeigt ${geld} € an.`);
      };
      const taste = j => {
        if (arbeitet) return;
        const [n, p, c] = SORTEN[j];
        getan.taste = true;
        q(".w18-fach").innerHTML = "";
        log("E", `Taste: ${n}`);
        if (geld < p) {
          log("V", `Reicht das Geld? ${geld} € sind weniger als ${p} €.`);
          zeige(`${n}: ${p} €<br>Es fehlen ${p - geld} €`);
          log("A", `Anzeige: Es fehlen ${p - geld} €`);
          if (F.length) melde(el, "Die Taste wird erkannt. Der Automat will aber noch Geld.");
          return pruefe({ zuwenig: n == "Saft" && geld > 0 });
        }
        const rest = kaputt() == "V" ? geld + 5 : geld - p;
        log("V", `Reicht das Geld? Ja. Rest = ${geld} − ${p} = ${rest} €`);
        zeige(
          kaputt() == "V" ? `${geld} − ${p} = ${rest}<br>Rest: ${rest} €` : `Bitte sehr!<br>Rest: ${rest} €`,
        );
        log("A", `Anzeige: Bitte sehr!`);
        geld = 0;
        arbeitet = true;
        wartet(el, 500, () => {
          arbeitet = false;
          if (kaputt() == "A") {
            return melde(
              el,
              "Der Motor brummt, auf der Anzeige steht „Bitte sehr!“. Im Fach liegt aber nichts.",
            );
          }
          q(".w18-fach").innerHTML = `<g class="faellt">${DOSE(108, 372, c, 1.35)}</g>`;
          log("A", `${n} fällt ins Fach`);
          if (rest > 0) {
            q(".w18-rueck").innerHTML = muenzen(rest, "faellt");
            log("A", `Wechselgeld: ${rest} €`);
          }
          if (F.length) melde(el, `${n} liegt im Fach. Als Wechselgeld kommen ${rest} €.`);
          pruefe({ kauf: n, rest });
        });
      };
      q(".w18-geld").onclick = e => e.target.dataset.m && wirf(+e.target.dataset.m);
      el.querySelectorAll(".w18-taste").forEach(b => {
        b.onclick = () => taste(+b.dataset.t);
        b.onkeydown = e => {
          if (e.key != "Enter" && e.key != " ") return;
          e.preventDefault();
          taste(+b.dataset.t);
        };
      });
      q(".eva")?.addEventListener("click", e => {
        const w = e.target.dataset.w;
        if (!w || nr >= F.length) return;
        if (!getan.muenze || !getan.taste)
          return melde(el, "Nicht raten! Wirf zuerst Geld ein und drück eine Taste.", "nein");
        if (w != F[nr])
          return melde(
            el,
            {
              E: "Die Eingabe klappt doch: Der Automat erkennt Münzen und Tasten.",
              V: "Gerechnet hat er richtig, soweit er konnte. Schau noch einmal genau hin.",
              A: "Anzeige und Fach haben getan, was ihnen gesagt wurde. Wer hat ihnen das Falsche gesagt?",
            }[w],
            "nein",
          );
        const G = {
          E: "<b>Eingabe!</b> Der Münzprüfer erkennt kein Geld. Einmal putzen, und er geht wieder.",
          V: "<b>Verarbeitung!</b> Der Automat rechnet falsch. Hier hilft nur ein neues Programm.",
          A: "<b>Ausgabe!</b> Gerechnet hat er richtig, aber die Klappe klemmt.",
        }[w];
        nr++;
        zaehlt(el, F.length, nr);
        if (nr == F.length) {
          melde(el, `${G} ${d.ende || ""}`, "ja");
          return gut();
        }
        melde(el, G, "ja");
        weiterMit(el, "Nächster Automat", frage);
      });
      frage();
    },
  });

  /* ---------- Kabel anschließen ---------- */
  // Stelle der Buchsen auf bilder/kabelsalat/rueckseite.svg, dieselben Zahlen wie bei RUECK in erzeuger/bilder-1-8.py
  const BUCHSEN = {
    strom: [92, 386],
    usb1: [92, 62],
    usb2: [92, 88],
    usb3: [150, 62],
    usb4: [150, 88],
    usbc: [92, 118],
    lan: [150, 124],
    hdmi1: [92, 156],
    dp1: [150, 160],
    gruen: [74, 194],
    rosa: [112, 194],
    blau: [150, 194],
    hdmi2: [210, 252],
    dp2: [120, 252],
  };
  const BNAME = {
    strom: "Stromanschluss",
    usb: "USB-Buchse",
    usbc: "USB-C-Buchse",
    lan: "Netzwerkbuchse",
    hdmi: "HDMI-Buchse",
    dp: "DisplayPort-Buchse",
    gruen: "grüne Buchse",
    rosa: "rosa Buchse",
    blau: "blaue Buchse",
  };
  // Name, Bild, Stecker, Farbe des Kabels, Satz nach dem Anschließen
  const GERAETE = {
    strom: ["Stromkabel", "t-netzteil", "strom", "#4a555c", "Strom ist da."],
    monitor: [
      "Bildschirm",
      "monitor",
      "hdmi",
      "#1d7ca1",
      "Der Bildschirm steckt an der Grafikkarte. Er zeigt ein Bild.",
    ],
    monitor2: [
      "2. Bildschirm",
      "monitor",
      "dp",
      "#7a55b8",
      "Zwei Bildschirme! Einer zum Spielen, einer für den Chat.",
    ],
    tastatur: ["Tastatur", "tastatur", "usb", "#3aa01e", "Die Tastatur leuchtet kurz auf."],
    maus: ["Maus", "maus", "usb", "#a5140d", "Der Mauszeiger bewegt sich."],
    kopfhoerer: ["Lautsprecher", "lautsprecher", "gruen", "#6fd06a", "Es ertönt Möwengeschrei."],
    mikrofon: ["Mikrofon", "mikrofon", "rosa", "#ff8fc0", "Jetzt kann man Rosi hören."],
    webcam: ["Webcam", "webcam", "usb", "#ff9a2e", "Die Kamera erkennt eine Robbe."],
    lan: ["Router", "router", "lan", "#ffc933", "Das Internet ist da."],
    headset: ["Headset", "headset", "usb", "#a5140d", "Ein Headset mit USB braucht nur ein einziges Kabel."],
    drucker: ["Drucker", "drucker", "usb", "#1d7ca1", "Der Drucker rattert los."],
    platte: ["Externe Platte", "externe-platte", "usbc", "#3aa01e", "Die Platte ist verbunden."],
    tablett: ["Grafiktablett", "grafiktablett", "usb", "#ff9a2e", "Der Stift wird erkannt."],
  };
  // geraete: Liste von Namen aus GERAETE
  neu("stecker", {
    titel: "Entwirre den Kabelsalat",
    tipps: d => [
      "Schau dir die Form des Steckers an. Er passt nur in eine Buchse mit derselben Form.",
      el => {
        const g = d.geraete.find(n => !el.querySelector(`[data-g="${n}"]`).classList.contains("fest"));
        if (!g) return "Alles ist angeschlossen.";
        const s = GERAETE[g][2];
        return `${GERAETE[g][0]}: Das ist die <b>${BNAME[s]}</b>${s == "hdmi" || s == "dp" ? " ganz unten, an der Grafikkarte" : s == "strom" ? " ganz unten am Netzteil" : ""}.`;
      },
    ],
    bau(el, d, gut) {
      const L = d.geraete;
      const zwei = L.length > 5;
      const reihen = zwei ? Math.ceil(L.length / 2) : L.length;
      const H = Math.max(440, reihen * 100 + 20);
      const ort = i =>
        zwei
          ? [14 + (i % 2) * 268, 12 + Math.floor(i / 2) * ((H - 16) / reihen)]
          : [80, 12 + i * ((H - 16) / reihen)];
      const RX = 590;
      const belegt = {};
      let da = 0;
      let wahl = null;
      el.innerHTML = `<div class="w18-ks"><svg viewBox="0 0 890 ${H}" role="group" aria-label="Geräte links, Rückseite des Computers rechts"><image href="${ORT}rueckseite.svg" x="${RX}" y="0" width="300" height="440"/>${Object.entries(
        BUCHSEN,
      )
        .map(
          ([n, [x, y]]) =>
            `<circle class="w18-buchse" data-b="${n}" cx="${RX + x}" cy="${y}" r="${n == "strom" ? 34 : 19}" tabindex="-1" role="button" aria-label="${BNAME[n.replace(/\d$/, "")]}"/>`,
        )
        .join("")}<g class="w18-kabel"></g>${L.map((g, i) => {
        const [x, y] = ort(i);
        const [n, b, s] = GERAETE[g];
        return `<g class="w18-geraet" data-g="${g}"><rect x="${x}" y="${y}" width="112" height="86" rx="12"/><image href="${ORT}${b}.svg" x="${x + 25}" y="${y + 4}" width="62" height="58"/><text x="${x + 56}" y="${y + 78}" text-anchor="middle">${n}</text></g><g class="w18-stecker" data-g="${g}" tabindex="0" role="button" aria-label="Stecker von ${n}: ${BNAME[s]}"><circle r="30" fill="transparent"/>${BAUTEILE["st-" + s][2]}<rect class="huelle" x="${s == "strom" ? -30 : -21}" y="${s == "strom" ? -21 : -12}" width="${s == "strom" ? 60 : 42}" height="${s == "strom" ? 42 : 24}" rx="7" fill="${GERAETE[g][3]}" stroke="#111" stroke-width="3.4"/></g>`;
      }).join("")}</svg>${fuss(L.length, d.frage || "Zieh jeden Stecker in die passende Buchse.")}</div>`;
      const q = s => el.querySelector(s);
      const svg = q("svg");
      const S = {};
      // S enthält die Mitte jedes Steckers, das Kabel führt von dort zurück zum Gerät
      const zeig = () => {
        q(".w18-kabel").innerHTML = L.map((g, i) => {
          const [ax, ay] = ort(i);
          const s = S[g];
          const [x0, y0] = [ax + 112, ay + 40];
          const x1 = s.x - 14;
          const h = Math.max(20, Math.abs(x1 - x0) / 2.4);
          const p = `M${x0} ${y0}C${x0 + h} ${y0 + (s.fest ? 26 : 8)} ${x1 - h} ${s.y + (s.fest ? 34 : 8)} ${x1} ${s.y}`;
          return `<path d="${p}" stroke="#111" stroke-width="10"/><path d="${p}" stroke="${GERAETE[g][3]}" stroke-width="5"/>`;
        }).join("");
        L.forEach(g =>
          q(`.w18-stecker[data-g="${g}"]`).setAttribute("transform", `translate(${S[g].x} ${S[g].y})`),
        );
      };
      const zurueck = g => {
        const [x, y] = ort(L.indexOf(g));
        S[g] = { x: x + 190, y: y + 42 };
      };
      L.forEach(zurueck);
      const waehle = g => {
        wahl = g;
        el.querySelectorAll(".w18-stecker").forEach(s => s.classList.toggle("wahl", s.dataset.g == g));
        el.querySelectorAll(".w18-buchse").forEach(b => b.setAttribute("tabindex", g ? 0 : -1));
      };
      const steck = (g, b) => {
        const [n, , s, , satz] = GERAETE[g];
        const art = b.replace(/\d$/, "");
        waehle(null);
        const nein = t => {
          zurueck(g);
          zeig();
          melde(el, t, "nein");
        };
        if (belegt[b]) return nein("Diese Buchse ist schon belegt.");
        if (art != s) {
          return nein(
            {
              hdmi:
                s == "dp" ? "Fast gleich, aber DisplayPort hat nur eine schräge Ecke, HDMI hat zwei." : "",
              dp: s == "hdmi" ? "Fast gleich, aber HDMI hat zwei schräge Ecken, DisplayPort nur eine." : "",
              rosa: s == "gruen" ? "Rosa ist für Mikrofone. Grün ist für Töne, die herauskommen." : "",
              gruen: s == "rosa" ? "Grün ist für Lautsprecher. Ein Mikrofon gehört in die rosa Buchse." : "",
              usbc:
                s == "usb"
                  ? "USB-C ist kleiner und an beiden Enden rund. Hier brauchst du die eckige USB-Buchse."
                  : "",
            }[art] || `${n}: Dieser Stecker passt nicht in die ${BNAME[art]}. Vergleiche die Form.`,
          );
        }
        if (b == "hdmi1" || b == "dp1")
          return nein(
            "Der Stecker passt, aber der Bildschirm bleibt schwarz. Dieser PC hat eine Grafikkarte: Ihre Buchsen sitzen weiter unten.",
          );
        belegt[b] = g;
        S[g] = { x: RX + BUCHSEN[b][0], y: BUCHSEN[b][1], fest: true };
        el.querySelectorAll(`[data-g="${g}"]`).forEach(x => x.classList.add("fest"));
        q(`.w18-stecker[data-g="${g}"]`).setAttribute("tabindex", -1);
        zeig();
        da++;
        zaehlt(el, L.length, da);
        if (da < L.length) return melde(el, satz, "ja");
        melde(el, `${satz} ${d.ende || "Alles steckt richtig!"}`, "ja");
        gut();
      };
      const punkt = e => {
        const m = svg.getScreenCTM().inverse();
        return [e.clientX * m.a + e.clientY * m.c + m.e, e.clientX * m.b + e.clientY * m.d + m.f];
      };
      let zieht = null;
      svg.addEventListener("pointerdown", e => {
        const s = e.target.closest(".w18-stecker");
        if (!s || s.classList.contains("fest")) return;
        e.preventDefault();
        const [x, y] = punkt(e);
        zieht = { g: s.dataset.g, dx: S[s.dataset.g].x - x, dy: S[s.dataset.g].y - y, x, y, los: false };
        svg.setPointerCapture(e.pointerId);
      });
      svg.addEventListener("pointermove", e => {
        if (!zieht) return;
        const [x, y] = punkt(e);
        if (!zieht.los && Math.hypot(x - zieht.x, y - zieht.y) < 6) return;
        zieht.los = true;
        S[zieht.g] = { x: x + zieht.dx, y: y + zieht.dy };
        zeig();
      });
      const nahe = (x, y, r) =>
        Object.entries(BUCHSEN)
          .map(([n, [a, b]]) => [Math.hypot(RX + a - x, b - y) / (n == "strom" ? 1.7 : 1), n])
          .filter(z => z[0] < r)
          .sort((a, b) => a[0] - b[0])[0]?.[1];
      svg.addEventListener("pointerup", e => {
        if (zieht) {
          const { g, los } = zieht;
          zieht = null;
          if (!los) return waehle(wahl == g ? null : g);
          const b = nahe(S[g].x, S[g].y, 30) || nahe(...punkt(e), 24);
          if (b) return steck(g, b);
          zurueck(g);
          return zeig();
        }
        const b = nahe(...punkt(e), 26);
        if (b && wahl) steck(wahl, b);
        else if (b) melde(el, `Das ist: ${BNAME[b.replace(/\d$/, "")]}.`);
      });
      svg.addEventListener("keydown", e => {
        if (e.key != "Enter" && e.key != " ") return;
        const s = e.target.closest(".w18-stecker:not(.fest)");
        const b = e.target.closest(".w18-buchse");
        if (!s && !b) return;
        e.preventDefault();
        if (s) return waehle(s.dataset.g);
        if (wahl) steck(wahl, b.dataset.b);
      });
      zeig();
    },
  });

  /* ---------- PC zusammenbauen ---------- */
  // Teil, Name, Bild, Zone, Hinweis von Heinz, Satz nach dem Einbauen
  const BAU = [
    [
      "cpu",
      "Prozessor",
      "t-cpu",
      "sockel",
      "Wir fangen auf dem Tisch an. Zuerst kommt das Gehirn, das <b>rechnet und steuert</b>. Es gehört in den goldenen Sockel.",
      "Die goldene Ecke zeigt, wie herum er gehört. Nie mit Gewalt drücken!",
    ],
    [
      "kuehler",
      "Kühler",
      "t-kuehler",
      "sockel",
      "Das Gehirn wird heiß wie eine Herdplatte. Setz etwas darauf, das die <b>Wärme wegbläst</b>.",
      "Ohne Kühler schaltet sich ein PC nach wenigen Sekunden ab.",
    ],
    [
      "ram",
      "Arbeitsspeicher",
      "t-ram",
      "speicher",
      "Jetzt das <b>Kurzzeitgedächtnis</b>: zwei schmale Riegel. Sie rasten rechts neben dem Kühler ein.",
      "Klack! Erst wenn beide Klammern zuschnappen, sitzt er richtig.",
    ],
    [
      "mainboard",
      "Mainboard",
      "t-mainboard",
      "gehaeuse",
      "Die <b>große Platine</b> verbindet alles miteinander. Schraub sie mit allem, was darauf sitzt, ins Gehäuse.",
      "Passt! Die Anschlüsse schauen hinten heraus.",
    ],
    [
      "netzteil",
      "Netzteil",
      "t-netzteil",
      "unten",
      "Alles hier braucht <b>Strom</b>. Dieses Teil kommt unten links ins Gehäuse.",
      "Das Netzteil macht aus 230 Volt aus der Steckdose ungefährliche 12 Volt.",
    ],
    [
      "ssd",
      "SSD",
      "t-ssd",
      "schacht",
      "Wo bleiben Fotos und Programme, wenn der PC <b>aus</b> ist? Dieses Teil kommt in den Schacht unten rechts.",
      "Das ist das Langzeitgedächtnis.",
    ],
    [
      "grafikkarte",
      "Grafikkarte",
      "t-grafikkarte",
      "steckplatz",
      "Für schnelle Spiele braucht der Bildschirm einen eigenen <b>Maler</b>. Er kommt in den langen schwarzen Steckplatz.",
      "Die Buchsen für den Bildschirm schauen hinten heraus.",
    ],
    [
      "kabel",
      "Stromkabel",
      "k-strom",
      "gehaeuse",
      "Noch leuchtet nichts. <b>Verbinde</b> das Netzteil mit allen anderen Teilen.",
      "Vier Kabel, und kein Salat.",
    ],
    ["seitenwand", "Seitenwand", "t-gehaeuse", "gehaeuse", "Fast fertig! Mach das Gehäuse <b>zu</b>.", ""],
  ];
  // Plätze für die Teile. Die großen zuerst, damit die kleinen darüber liegen.
  const ZONEN = {
    gehaeuse: "offenes Gehäuse",
    steckplatz: "langer schwarzer Steckplatz",
    sockel: "goldener Sockel",
    speicher: "schmale Steckplätze",
    unten: "Platz unten links im Gehäuse",
    schacht: "Schacht unten rechts im Gehäuse",
  };
  // pruefung: true zeigt keine Hinweise und stoppt die Zeit
  neu("pcbau", {
    titel: "Bau den PC zusammen",
    tipps: () => [
      el => {
        const i = +el.querySelector(".w18-pc").dataset.i;
        if (i >= BAU.length) return "Der PC ist fertig.";
        const wo = {
          sockel: "in den goldenen Sockel auf dem Mainboard",
          speicher: "in die schmalen Steckplätze rechts neben dem Sockel",
          gehaeuse: "ins offene Gehäuse",
          unten: "ganz unten links ins Gehäuse",
          schacht: "in den hellen Schacht unten rechts",
          steckplatz: "in den langen schwarzen Steckplatz im unteren Teil des Mainboards",
        }[BAU[i][3]];
        return `Jetzt ist dieses Teil dran: <b>${BAU[i][1]}</b>. Es gehört ${wo}.`;
      },
    ],
    bau(el, d, gut) {
      const P = KABELSALAT.PLATZ;
      const T = [40, 150]; // Mainboard auf dem Tisch
      const C = [430, 6]; // Gehäuse
      let i = 0;
      let wahl = null;
      let patzer = 0;
      let start = 0;
      const da = new Set();
      el.innerHTML = `<div class="w18-pc" data-i="0"><svg viewBox="0 0 830 440" role="group" aria-label="Werkbank mit Mainboard, daneben das offene Gehäuse"><g class="ks-tower"></g><g class="w18-zonen"></g></svg><div class="w18-regal" role="group" aria-label="Teile">${misch(
        BAU.map((_, j) => j),
      )
        .map(
          j =>
            `<button type="button" class="teil" data-t="${BAU[j][0]}" aria-pressed="false">${bild(BAU[j][2])}<b>${trenn(BAU[j][1])}</b></button>`,
        )
        .join("")}</div>${fuss(BAU.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const m = n => KABELSALAT.male(n);
      const setz = (x, y, t) => `<g transform="translate(${x} ${y})">${t}</g>`;
      const zeig = () => {
        const inC = da.has("mainboard");
        const auf = n =>
          setz(P[n][0] - P.mainboard[0], P[n][1] - P.mainboard[1], m(n.startsWith("ram") ? "ram" : n));
        const brett =
          m("mainboard") +
          (da.has("cpu") ? auf("cpu") : "") +
          (da.has("kuehler") ? auf("kuehler") : "") +
          (da.has("ram") ? auf("ram1") + auf("ram2") : "");
        const innen =
          m("gehaeuse") +
          (inC ? setz(...P.mainboard.slice(0, 2), brett) : "") +
          ["grafikkarte", "netzteil", "ssd"]
            .map(n => (da.has(n) ? setz(...P[n].slice(0, 2), m(n)) : ""))
            .join("") +
          (da.has("kabel") ? m("kabel") : "") +
          (da.has("seitenwand") ? m("seitenwand") : "");
        q(".ks-tower").innerHTML =
          `<path d="M0 ${T[1] + 226}H404V${T[1] + 250}H0Z" fill="#c98a4b" stroke="#111" stroke-width="4"/>${inC ? `<text x="200" y="250" text-anchor="middle" class="w18-leise">Der Tisch ist frei.</text>` : setz(...T, brett)}${setz(...C, innen)}`;
        const b = inC ? [C[0] + P.mainboard[0], C[1] + P.mainboard[1]] : T;
        const Z = {
          sockel: [b[0] + 48, b[1] + 16, 116, 112],
          speicher: [b[0] + 142, b[1] + 14, 60, 142],
          steckplatz: [b[0] - 4, b[1] + 156, 226, 74],
          unten: [C[0] + 26, C[1] + 298, 186, 96],
          schacht: [C[0] + 226, C[1] + 300, 110, 90],
          gehaeuse: [C[0], C[1], 380, 412],
        };
        q(".w18-zonen").innerHTML = Object.keys(ZONEN)
          .map(
            n =>
              `<rect class="zone" data-z="${n}" x="${Z[n][0]}" y="${Z[n][1]}" width="${Z[n][2]}" height="${Z[n][3]}" rx="10" tabindex="${wahl ? 0 : -1}" role="button" aria-label="${ZONEN[n]}"/>`,
          )
          .join("");
      };
      const sag = vor => {
        if (d.pruefung)
          return melde(
            el,
            `${vor || ""} ${i ? "Und weiter?" : "Welches Teil kommt zuerst? Die Uhr läuft, sobald du anfängst."}`,
            vor ? "ja" : "",
          );
        melde(el, `${vor ? `<span class="gut">${vor}</span> ` : ""}${BAU[i][4]}`);
      };
      const waehle = b => {
        wahl = b;
        el.querySelectorAll(".teil").forEach(x => x.setAttribute("aria-pressed", x == b));
        q("svg").classList.toggle("wartet", !!b);
        el.querySelectorAll(".zone").forEach(z => z.setAttribute("tabindex", b ? 0 : -1));
      };
      const setze = (b, z) => {
        if (i >= BAU.length) return;
        start = start || Date.now();
        const t = BAU.find(x => x[0] == b.dataset.t);
        const soll = BAU[i];
        const zone = z.dataset.z;
        if (t != soll) {
          patzer++;
          const spaeter = BAU.indexOf(t) > i;
          return melde(
            el,
            `${t[1]} ${spaeter ? "kommt später dran" : "ist schon eingebaut"}. ${d.pruefung ? "" : soll[4]}`,
            "nein",
          );
        }
        // Auf dem Gehäuse liegen kleine Zonen. Für große Teile zählt das ganze Gehäuse.
        const imGehaeuse =
          ["gehaeuse", "unten", "schacht"].includes(zone) || (da.has("mainboard") && zone != "gehaeuse");
        if (zone != soll[3] && !(soll[3] == "gehaeuse" && imGehaeuse)) {
          patzer++;
          return melde(
            el,
            `Das richtige Teil, aber nicht der richtige Platz. ${d.pruefung ? "" : soll[4]}`,
            "nein",
          );
        }
        da.add(t[0]);
        b.hidden = true;
        waehle(null);
        i++;
        q(".w18-pc").dataset.i = i;
        zaehlt(el, BAU.length, i);
        zeig();
        if (i < BAU.length) return sag(soll[5]);
        q("svg").classList.add("laeuft");
        const s = Math.max(1, Math.round((Date.now() - start) / 1000));
        melde(
          el,
          `${sterne(1 - patzer / 9)} <b>Er läuft!</b> ${d.pruefung ? `Du hast ${s < 60 ? s + " Sekunden" : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} Minuten`} gebraucht.` : d.ende || "Alle Lüfter drehen sich."}`,
          "ja",
        );
        gut();
      };
      el.addEventListener("click", e => {
        const b = e.target.closest(".teil");
        if (b) return waehle(wahl == b ? null : b);
        const z = e.target.closest(".zone");
        if (z && wahl) return setze(wahl, z);
        if (z) melde(el, "Nimm zuerst unten ein Teil aus dem Regal.");
      });
      el.addEventListener("keydown", e => {
        const z = e.target.closest(".zone");
        if (!z || !wahl || (e.key != "Enter" && e.key != " ")) return;
        e.preventDefault();
        setze(wahl, z);
      });
      ziehbar(q(".w18-pc"), ".teil", ".zone", setze);
      zeig();
      sag();
    },
  });

  /* ---------- Arbeitsspeicher und SSD ---------- */
  neu("gedaechtnis", {
    titel: "Zieh den Stecker",
    tipps: () => [
      "Alles, was du siehst und tippst, liegt im Arbeitsspeicher. Auf die SSD kommt es erst, wenn du speicherst.",
      "Geh der Reihe nach vor: öffnen, tippen, speichern, Stecker ziehen, einschalten, wieder öffnen.",
    ],
    bau(el, d, gut) {
      const ANFANG = "Eichhörnchen verstecken jeden Herbst Tausende Nüsse.";
      let ssd = ANFANG;
      let ram = null;
      let an_ = true;
      let ziel = 0;
      const ZIELE = [
        "Klicke auf <b>Öffnen</b>. Der Computer holt Friedas Referat von der SSD.",
        "Schreib im Arbeitsspeicher <b>einen Satz dazu</b>.",
        "Speichere nicht! Zieh einfach den <b>Stecker</b>.",
        "<b>Schalte ein</b> und öffne das Referat noch einmal. Was ist mit deinem Satz?",
        "Weg! Schreib noch einmal einen Satz, aber klicke dieses Mal auf <b>Speichern</b>.",
        "Jetzt noch einmal: Zieh den <b>Stecker</b>.",
        "<b>Schalte ein</b> und öffne das Referat.",
      ];
      el.innerHTML = `<div class="w18-ge"><div class="w18-orte"><section class="ram"><h3>${bild("t-ram")}Arbeitsspeicher</h3><div class="blatt"></div></section><div class="mitte"><button type="button" class="oeffnen">← Öffnen</button><button type="button" class="speichern">Speichern →</button></div><section class="ssd"><h3>${bild("t-ssd")}SSD</h3><div class="blatt"></div></section></div><p class="knoepfe"><button type="button" class="hell strom">Stecker ziehen</button></p>${fuss(ZIELE.length, ZIELE[0])}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        q(".w18-ge").classList.toggle("aus", !an_);
        const r = q(".ram .blatt");
        r.innerHTML = !an_
          ? "<p>Kein Strom, alles leer.</p>"
          : ram === null
            ? "<p>leer</p>"
            : '<b>referat.docx</b><textarea rows="5" aria-label="Referat im Arbeitsspeicher"></textarea>';
        const t = r.querySelector("textarea");
        if (t) {
          t.value = ram;
          t.oninput = () => {
            ram = t.value;
            pruef();
          };
        }
        q(".ssd .blatt").innerHTML = `<b>referat.docx</b><p>${ssd.replace(/</g, "&lt;")}</p>`;
        q(".strom").textContent = an_ ? "Stecker ziehen" : "Einschalten";
        q(".oeffnen").disabled = !an_;
        q(".speichern").disabled = !an_ || ram === null;
      };
      const mehr = () => ram !== null && ram.trim().length >= ssd.trim().length + 8;
      const pruef = tat => {
        if (ziel >= ZIELE.length) return;
        const ok = [
          () => ram !== null,
          () => mehr(),
          () => tat == "aus",
          () => an_ && ram !== null,
          () => tat == "speichern" && ssd.length >= ANFANG.length + 8,
          () => tat == "aus",
          () => an_ && ram !== null,
        ][ziel];
        if (!ok()) {
          // Zu früh gespeichert: Der Versuch funktioniert dann nicht, also von vorne
          if (tat != "speichern" || ziel > 3) return;
          ssd = ANFANG;
          ram = null;
          ziel = 0;
          zaehlt(el, ZIELE.length, 0);
          zeig();
          return melde(
            el,
            "Du hast schon gespeichert. Für diesen Versuch fangen wir neu an: Öffne das Referat.",
            "nein",
          );
        }
        ziel++;
        zaehlt(el, ZIELE.length, ziel);
        if (ziel == ZIELE.length) {
          melde(el, d.ende || "Dein Satz ist noch da. Gespeichert heißt: Er liegt auf der SSD.", "ja");
          return gut();
        }
        melde(el, ZIELE[ziel], ziel == 4 ? "nein" : "");
      };
      q(".oeffnen").onclick = () => {
        ram = ssd;
        zeig();
        pruef("oeffnen");
      };
      q(".speichern").onclick = () => {
        ssd = ram;
        zeig();
        pruef("speichern");
      };
      q(".strom").onclick = () => {
        an_ = !an_;
        if (!an_) ram = null;
        zeig();
        pruef(an_ ? "an" : "aus");
        if (!an_ && ziel < 2) melde(el, `Ups, Strom weg. Schalte wieder ein. ${ZIELE[(ziel = 0)]}`, "nein");
      };
      zeig();
    },
  });

  /* ---------- Wunsch-PC ---------- */
  // Je Teil: Name, Preis, Watt, kurze Angabe. Alle Preise sind Beispiele.
  const REGAL = [
    [
      "Prozessor",
      "t-cpu",
      [
        ["4 Kerne", 80, 60],
        ["8 Kerne", 190, 110],
        ["16 Kerne", 430, 170],
      ],
    ],
    [
      "Arbeitsspeicher",
      "t-ram",
      [
        ["8 GB", 30, 5],
        ["16 GB", 60, 5],
        ["32 GB", 120, 10],
      ],
    ],
    [
      "SSD",
      "t-ssd",
      [
        ["250 GB", 30, 5],
        ["1 TB", 70, 5],
        ["4 TB", 240, 10],
      ],
    ],
    [
      "Grafikkarte",
      "t-grafikkarte",
      [
        ["keine", 0, 0],
        ["Mittelklasse", 280, 150],
        ["Oberklasse", 620, 300],
      ],
    ],
    [
      "Netzteil",
      "t-netzteil",
      [
        ["300 Watt", 40, 0, 300],
        ["550 Watt", 70, 0, 550],
        ["850 Watt", 120, 0, 850],
      ],
    ],
  ];
  const GRUND = 150; // Gehäuse, Mainboard und Kühler
  // kunden: { name, bild, t, geld, mind: [0, 1, 1, 0], warum: ["", "Text, wenn zu wenig Arbeitsspeicher", …], gut }
  neu("wunschpc", {
    titel: "Der Wunsch-PC",
    tipps: () => [
      "Lies den Wunsch genau: Was muss der PC können? Jedes „viel“ oder „schnell“ gehört zu einem bestimmten Teil.",
      "Zähle bei der Grafikkarte die Watt dazu. Das Netzteil muss mehr schaffen, als alle Teile zusammen brauchen.",
      el => {
        const m = el.querySelector(".w18-wp").dataset.mind.split(",");
        return `Mindestens nötig: ${REGAL.slice(0, 4)
          .map(([n, , W], i) => `${n} ${W[m[i]][0]}`)
          .join(", ")}.`;
      },
    ],
    bau(el, d, gut) {
      let nr = 0;
      let V;
      el.innerHTML = `<div class="w18-wp"><div class="w18-kunde"></div><div class="w18-regale">${REGAL.map(([n, b, W], i) => `<fieldset><legend>${bild(b)}${trenn(n)}</legend>${W.map((w, j) => `<button type="button" data-i="${i}" data-j="${j}" aria-pressed="false"><b>${trenn(w[0])}</b><small>${w[1] ? w[1] + " €" : "0 €"}${w[2] > 20 ? `, ${w[2]} W` : ""}</small></button>`).join("")}</fieldset>`).join("")}</div><div class="w18-kasse"><p class="w18-messer preis"><span>Preis</span><i><u></u></i><b></b></p><p class="w18-messer watt"><span>Strom</span><i><u></u></i><b></b></p><button type="button" class="fertig">Vorschlag zeigen</button></div>${fuss(d.kunden.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const K = () => d.kunden[nr];
      const summe = () => GRUND + V.reduce((s, j, i) => s + REGAL[i][2][j][1], 0);
      const watt = () => 40 + V.reduce((s, j, i) => s + REGAL[i][2][j][2], 0);
      const zeig = () => {
        el.querySelectorAll("fieldset button").forEach(b =>
          b.setAttribute("aria-pressed", V[b.dataset.i] == b.dataset.j),
        );
        const s = summe();
        const w = watt();
        const max = REGAL[4][2][V[4]][3];
        const m = (k, x, y, t) => {
          q(`.${k} u`).style.width = Math.min(100, (x / y) * 100) + "%";
          q(`.${k}`).classList.toggle("zuviel", x > y);
          q(`.${k} b`).textContent = t;
        };
        m("preis", s, K().geld, `${s} von ${K().geld} €`);
        m("watt", w, max, `${w} von ${max} W`);
      };
      const kunde = () => {
        V = [0, 0, 0, 0, 0];
        q(".w18-wp").dataset.mind = K().mind.join(",");
        q(".w18-kunde").innerHTML =
          `<img src="${K().bild}" alt=""><blockquote><b>${K().name}:</b> ${K().t}</blockquote>`;
        q(".fertig").textContent = "Vorschlag zeigen";
        q(".fertig").onclick = pruef;
        zeig();
        melde(el, "Such für jedes Teil etwas aus. Achte auf Preis und Strom.");
      };
      const pruef = () => {
        const s = summe();
        const w = watt();
        const i = K().mind.findIndex((m, i) => V[i] < m);
        if (i >= 0) return melde(el, K().warum[i], "nein");
        if (w > REGAL[4][2][V[4]][3])
          return melde(
            el,
            `Das Netzteil ist zu schwach: Die Teile brauchen ${w} Watt. Der PC würde mitten im Spiel ausgehen.`,
            "nein",
          );
        if (s > K().geld)
          return melde(
            el,
            `Das kostet ${s - K().geld} € zu viel. Was braucht ${K().name} nicht unbedingt?`,
            "nein",
          );
        nr++;
        zaehlt(el, d.kunden.length, nr);
        const t = d.kunden[nr - 1].gut;
        if (nr == d.kunden.length) {
          q(".fertig").hidden = true;
          melde(el, `${t} ${d.ende || ""}`, "ja");
          return gut();
        }
        melde(el, t, "ja");
        q(".fertig").textContent = "Der Nächste, bitte!";
        q(".fertig").onclick = kunde;
      };
      q(".w18-regale").onclick = e => {
        const b = e.target.closest("button");
        if (!b || nr >= d.kunden.length) return;
        V[b.dataset.i] = +b.dataset.j;
        zeig();
      };
      kunde();
    },
  });

  /* ---------- Stationen: der Weg durch die Schichten ---------- */
  const SCHICHTEN = [
    [
      "Programme",
      [
        ["text", "Textprogramm", "s-text"],
        ["musik", "Musik", "s-musik"],
        ["browser", "Browser", "s-browser"],
      ],
    ],
    ["Betriebssystem", [["system", "Betriebssystem", "s-system"]]],
    [
      "Hardware",
      [
        ["tastatur", "Tastatur", "tastatur"],
        ["maus", "Maus", "maus"],
        ["ssd", "SSD", "t-ssd"],
        ["ton", "Lautsprecher", "lautsprecher"],
        ["schirm", "Bildschirm", "monitor"],
      ],
    ],
  ];
  // wege: { t: "Du drückst die Taste A.", weg: [["tastatur", "Text nach dem Klick"], …] }
  neu("stationen", {
    titel: "Der Weg durch den Computer",
    tipps: d => [
      "Programme sprechen nie direkt mit der Hardware. Dazwischen sitzt immer das Betriebssystem.",
      el => {
        const { w, s } = el.querySelector(".w18-sc").dataset;
        const z = d.wege[w]?.weg[s];
        if (!z) return "Alle Wege sind gefunden.";
        return `Als Nächstes kommt: <b>${SCHICHTEN.flatMap(x => x[1]).find(x => x[0] == z[0])[1]}</b>.`;
      },
    ],
    bau(el, d, gut) {
      let w = 0;
      let s = 0;
      let patzer = 0;
      el.innerHTML = `<div class="w18-sc" data-w="0" data-s="0"><div class="w18-schichten">${SCHICHTEN.map(([n, L], i) => `<div class="s${i}"><span>${n}</span>${L.map(([id, t, b]) => `<button type="button" data-id="${id}">${bild(b)}<b>${trenn(t)}</b><i></i></button>`).join("")}</div>`).join("")}</div>${fuss(d.wege.length, "")}</div>`;
      const q = x => el.querySelector(x);
      const frage = t => {
        el.querySelectorAll(".w18-schichten i").forEach(i => (i.textContent = ""));
        el.querySelectorAll(".w18-schichten button").forEach(b => (b.className = ""));
        melde(
          el,
          `${t ? `<span class="gut">${t}</span> ` : ""}<b>${d.wege[w].t}</b> Klicke die Stationen in der richtigen Reihenfolge an.`,
        );
      };
      q(".w18-schichten").onclick = e => {
        const b = e.target.closest("button");
        if (!b || w >= d.wege.length) return;
        const W = d.wege[w].weg;
        if (b.dataset.id != W[s][0]) {
          patzer++;
          b.classList.remove("nein");
          void b.offsetWidth;
          b.classList.add("nein");
          const vor = s ? SCHICHTEN.findIndex(x => x[1].some(y => y[0] == W[s - 1][0])) : -1;
          const hier = SCHICHTEN.findIndex(x => x[1].some(y => y[0] == b.dataset.id));
          return melde(
            el,
            Math.abs(hier - vor) == 2 && s
              ? "Halt, da fehlt jemand dazwischen! Programm und Hardware reden nicht direkt miteinander."
              : `Noch nicht. ${s ? W[s - 1][1] : d.wege[w].t} Wer ist jetzt dran?`,
            "nein",
          );
        }
        s++;
        q(".w18-sc").dataset.s = s;
        b.className = "an";
        const i = b.querySelector("i");
        i.textContent = i.textContent ? `${i.textContent}, ${s}` : s;
        if (s < W.length) return melde(el, W[s - 1][1], "ja");
        const t = W[s - 1][1];
        w++;
        s = 0;
        q(".w18-sc").dataset.w = w;
        q(".w18-sc").dataset.s = 0;
        zaehlt(el, d.wege.length, w);
        if (w == d.wege.length) {
          melde(el, `${t} ${sterne(1 - patzer / 10)} ${d.ende || ""}`, "ja");
          return gut();
        }
        melde(el, t, "ja");
        weiterMit(el, "Nächster Weg", frage);
      };
      frage();
    },
  });

  /* ---------- Zentrale: Du bist das Betriebssystem ---------- */
  const ABTEILUNGEN = [
    ["Programme", "s-system", "startet und beendet Programme"],
    ["Speicher", "t-ram", "verteilt den Arbeitsspeicher"],
    ["Dateien", "ordner", "findet und speichert Dateien"],
    ["Geräte", "s-treiber", "steuert alles, was angeschlossen ist"],
    ["Benutzer", "s-schutz", "prüft, wer was darf"],
  ];
  // anfragen: [Wer, Satz, Nummer der Abteilung, Bild, Antwort]. zeit: Sekunden je Anfrage (für Schnelle)
  neu("zentrale", {
    titel: "Du bist das Betriebssystem",
    tipps: d => [
      "Lies unter jeder Abteilung, was sie macht. Geht es um Platz, um eine Datei, um ein Gerät, um ein Programm oder um Rechte?",
      el => {
        const i = el.querySelector(".w18-ze").dataset.jetzt;
        return i === ""
          ? "Alle Anfragen sind erledigt."
          : `Diese Anfrage gehört zu <b>${ABTEILUNGEN[d.anfragen[i][2]][0]}</b>.`;
      },
    ],
    bau(el, d, gut) {
      const n = d.anfragen.length;
      let schlange, sofort, da, patzer, stress, uhr;
      el.innerHTML = `<div class="w18-ze" data-jetzt=""><div class="w18-anfrage"><figure><img src="bilder/bloecke/willi.svg" alt="Willi, der Kugelfisch"></figure><div class="w18-blase" aria-live="polite"></div></div>${d.zeit ? '<p class="w18-uhr"><i></i></p>' : ""}<div class="w18-abteilungen" role="group" aria-label="Abteilungen">${ABTEILUNGEN.map(([t, b, s], i) => `<button type="button" data-a="${i}">${bild(b)}<b>${t}</b><small>${trenn(s)}</small></button>`).join("")}</div>${fuss(n, "")}</div>`;
      const q = s => el.querySelector(s);
      const dick = () => (q("figure img").style.transform = `scale(${0.72 + stress * 0.09})`);
      const zeig = () => {
        clearInterval(uhr);
        const i = schlange[0];
        q(".w18-ze").dataset.jetzt = i ?? "";
        if (i === undefined) return;
        const [wer, t, , b] = d.anfragen[i];
        q(".w18-blase").innerHTML = `${b ? bild(b) : ""}<p><b>${wer}</b>${t}</p>`;
        if (!d.zeit) return;
        let rest = d.zeit * 10;
        uhr = setInterval(() => {
          if (!el.isConnected) return clearInterval(uhr);
          if (el.closest(".folie")?.hidden || !el.classList.contains("los")) return;
          q(".w18-uhr i").style.width = (rest / (d.zeit * 10)) * 100 + "%";
          if (--rest < 0) falsch("Zu langsam!");
        }, 100);
      };
      const falsch = t => {
        patzer.add(schlange[0]);
        schlange.push(schlange.shift());
        stress = Math.min(4, stress + 1);
        dick();
        melde(el, `${t} Die Anfrage kommt noch einmal. Willi bläht sich auf.`, "nein");
        zeig();
      };
      const los = () => {
        schlange = misch(d.anfragen.map((_, i) => i));
        sofort = da = 0;
        stress = d.zeit ? 1 : 3;
        patzer = new Set();
        zaehlt(el, n, 0);
        dick();
        zeig();
        melde(
          el,
          d.zeit
            ? `Du hast für jede Anfrage ${d.zeit} Sekunden. Die Uhr läuft ab dem ersten Klick.`
            : "Welche Abteilung ist zuständig?",
        );
      };
      q(".w18-abteilungen").onclick = e => {
        const b = e.target.closest("button");
        if (!b || !schlange.length) return;
        el.classList.add("los");
        const i = schlange[0];
        const [, , r, , antwort] = d.anfragen[i];
        if (+b.dataset.a != r)
          return falsch(`Die Abteilung „${ABTEILUNGEN[b.dataset.a][0]}“ ${ABTEILUNGEN[b.dataset.a][2]}.`);
        b.classList.remove("ja");
        void b.offsetWidth;
        b.classList.add("ja");
        schlange.shift();
        da++;
        if (!patzer.has(i)) sofort++;
        stress = Math.max(0, stress - 1);
        dick();
        zaehlt(el, n, da);
        zeig();
        if (schlange.length) return melde(el, antwort, "ja");
        clearInterval(uhr);
        el.classList.remove("los");
        q(".w18-blase").innerHTML =
          `<p class="w18-leer">${sterne(sofort / n)}<b>${sofort} von ${n}</b> sofort richtig<button type="button" class="hell">Noch einmal</button></p>`;
        q(".w18-leer button").onclick = los;
        melde(el, `${antwort} ${d.ende || "Willi atmet auf."}`, "ja");
        gut();
      };
      los();
    },
  });

  /* ---------- Platz im Arbeitsspeicher ---------- */
  // runden: { wunsch: [Name, Blöcke, Farbe], da: [[Name, Blöcke, Farbe, Text oder ""], …], t }. Text steht da, wenn man
  // das Programm nicht schließen soll.
  neu("ramplatz", {
    titel: "Platz im Arbeitsspeicher",
    tipps: () => [
      "Zähle die freien Blöcke. Wie viele fehlen noch für das neue Programm?",
      "Schließe nur, was gerade niemand braucht. Lies dafür noch einmal, was Willi vorhat.",
    ],
    bau(el, d, gut) {
      const N = d.bloecke || 16;
      let nr = 0;
      let L;
      el.innerHTML = `<div class="w18-ra"><div class="w18-riegel" style="--n:${N / 2}"></div><div class="w18-offen"></div>${fuss(d.runden.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const frei = () => N - L.reduce((s, p) => s + p[1], 0);
      const zeig = () => {
        const B = L.flatMap(p => Array(p[1]).fill(p));
        q(".w18-riegel").innerHTML = Array.from(
          { length: N },
          (_, i) => `<i style="${B[i] ? `background:${B[i][2]}` : ""}" class="${B[i] ? "" : "frei"}"></i>`,
        ).join("");
        q(".w18-offen").innerHTML =
          L.map(
            (p, i) =>
              `<button type="button" data-i="${i}" style="--k:${p[2]}"><b>${p[0]}</b><small>${p[1]} GB</small><span>✕</span></button>`,
          ).join("") +
          `<button type="button" class="neu" style="--k:${d.runden[nr].wunsch[2]}"><b>${d.runden[nr].wunsch[0]} öffnen</b><small>${d.runden[nr].wunsch[1]} GB</small></button>`;
      };
      const runde = t => {
        L = d.runden[nr].da.map(p => [...p]);
        zeig();
        melde(el, `${t ? `<span class="gut">${t}</span> ` : ""}${d.runden[nr].t} Frei sind ${frei()} GB.`);
      };
      q(".w18-offen").onclick = e => {
        const b = e.target.closest("button");
        if (!b || nr >= d.runden.length) return;
        const [name, gb] = d.runden[nr].wunsch;
        if (b.classList.contains("neu")) {
          if (frei() < gb)
            return melde(
              el,
              `Kein Platz! ${name} braucht ${gb} GB, frei sind nur ${frei()} GB. Der Computer würde furchtbar langsam.`,
              "nein",
            );
          L.push(d.runden[nr].wunsch);
          const t = d.runden[nr].gut || `${name} läuft.`;
          nr++;
          zaehlt(el, d.runden.length, nr);
          if (nr == d.runden.length) {
            nr--;
            zeig();
            nr++;
            q(".w18-offen .neu").remove();
            melde(el, `${t} ${d.ende || ""}`, "ja");
            return gut();
          }
          return runde(t);
        }
        const p = L[b.dataset.i];
        if (p[3]) return melde(el, p[3], "nein");
        L.splice(b.dataset.i, 1);
        zeig();
        melde(el, `${p[0]} ist geschlossen. Frei sind jetzt ${frei()} GB.`);
      };
      runde();
    },
  });

  /* ---------- Jongleur: Der Prozessor springt hin und her ---------- */
  // programme: [[Name, Bild], …], sekunden: so lange muss man durchhalten
  neu("jongleur", {
    titel: "Alles gleichzeitig?",
    tipps: () => [
      "Schau immer auf den kürzesten Balken. Das Programm mit der wenigsten Zeit ist als Nächstes dran.",
      "Mit den Tasten 1 bis 5 geht es schneller als mit der Maus.",
    ],
    bau(el, d, gut) {
      const P = d.programme;
      const T = d.sekunden || 25;
      let V, t, uhr, tempo;
      el.innerHTML = `<div class="w18-jo"><div class="w18-prozesse">${P.map(([n, b], i) => `<button type="button" data-i="${i}">${bild(b)}<b>${n}</b><span class="balken"><i></i></span><kbd>${i + 1}</kbd></button>`).join("")}</div><p class="w18-zeit"><span>Durchgehalten</span><i><u></u></i><b></b></p><p class="knoepfe"><button type="button" class="los">Los geht’s</button><button type="button" class="hell auto" hidden>Betriebssystem übernimmt</button></p>${fuss(0, `Fünf Programme wollen gleichzeitig laufen, aber dieser Prozessor kann immer nur <b>eines</b> bedienen. Klicke reihum, damit keines stehen bleibt. Schaffst du ${T} Sekunden?`)}</div>`;
      const q = s => el.querySelector(s);
      const B = [...el.querySelectorAll(".w18-prozesse button")];
      const zeig = () => {
        B.forEach((b, i) => {
          b.querySelector("i").style.width = Math.max(0, V[i]) + "%";
          b.classList.toggle("knapp", V[i] < 30);
        });
        q(".w18-zeit u").style.width = Math.min(100, (t / T) * 100) + "%";
        q(".w18-zeit b").textContent = `${Math.min(T, Math.floor(t))} s`;
      };
      const halt = () => {
        clearInterval(uhr);
        uhr = 0;
        q(".los").hidden = false;
      };
      const gib = i => {
        if (!uhr || q(".w18-jo").classList.contains("system")) return;
        V[i] = Math.min(100, V[i] + 46);
        B.forEach((b, j) => b.classList.toggle("an", j == i));
        zeig();
      };
      const los = () => {
        V = P.map(() => 100);
        t = 0;
        tempo = P.map((_, i) => 11 + ((i * 7) % 5));
        q(".w18-jo").classList.remove("system");
        q(".los").hidden = true;
        q(".auto").hidden = true;
        melde(el, "Klick, klick, klick! Gib immer dem Programm mit dem kürzesten Balken Zeit.");
        let letzte = performance.now();
        clearInterval(uhr);
        uhr = setInterval(() => {
          const jetzt = performance.now();
          const dt = Math.min(0.2, (jetzt - letzte) / 1000);
          letzte = jetzt;
          if (!el.isConnected || el.closest(".folie")?.hidden) return halt();
          t += dt;
          V = V.map((v, i) => v - tempo[i] * (1 + t / 40) * dt);
          zeig();
          const tot = V.findIndex(v => v <= 0);
          if (tot >= 0) {
            halt();
            q(".los").textContent = "Noch einmal";
            q(".auto").hidden = false;
            return melde(
              el,
              `„${P[tot][0]}“ ist stehen geblieben: Keine Rückmeldung. Du hast ${Math.floor(t)} Sekunden geschafft.`,
              "nein",
            );
          }
          if (t >= T) {
            halt();
            q(".los").textContent = "Noch einmal";
            q(".auto").hidden = false;
            melde(
              el,
              `Geschafft, alle laufen noch! Ein echter Prozessor wechselt mehrere hundert Mal in der Sekunde. Schau dir an, wie das <b>Betriebssystem</b> das macht.`,
              "ja",
            );
          }
        }, 50);
      };
      q(".auto").onclick = () => {
        V = P.map(() => 90);
        t = T;
        let i = 0;
        q(".w18-jo").classList.add("system");
        q(".auto").hidden = true;
        clearInterval(uhr);
        const bis = performance.now() + 5000;
        uhr = setInterval(() => {
          if (!el.isConnected || performance.now() > bis) {
            clearInterval(uhr);
            uhr = 0;
            B.forEach(b => b.classList.remove("an"));
            return;
          }
          i = (i + 1) % P.length;
          V = P.map(() => 86 + Math.random() * 14);
          B.forEach((b, j) => b.classList.toggle("an", j == i));
          zeig();
        }, 60);
        melde(
          el,
          d.ende ||
            "So schnell, dass du den Wechsel nicht mehr siehst. Deshalb sieht es für dich so aus, als liefe alles gleichzeitig.",
          "ja",
        );
        gut();
      };
      q(".los").onclick = los;
      q(".w18-prozesse").onpointerdown = e => {
        const b = e.target.closest("button");
        if (b) gib(+b.dataset.i);
      };
      q(".w18-prozesse").onkeydown = e => {
        if (e.key == "Enter" || e.key == " ") gib(+e.target.closest("button").dataset.i);
      };
      addEventListener("keydown", function taste(e) {
        if (!el.isConnected) return removeEventListener("keydown", taste);
        const i = +e.key - 1;
        if (uhr && !e.repeat && i >= 0 && i < P.length) gib(i);
      });
      V = P.map(() => 100);
      t = 0;
      zeig();
    },
  });

  /* ---------- Task-Manager ---------- */
  // faelle: { t, prozesse: [[Name, Status, CPU, RAM in MB, System?], …], ziel: Name, gut }
  neu("taskmanager", {
    titel: "Task-Manager",
    tipps: d => [
      "Klicke auf eine Überschrift, dann steht der größte Wert oben.",
      el => {
        const f = d.faelle[el.querySelector(".w18-tm").dataset.f];
        return f ? `Das gesuchte Programm heißt „${f.ziel}“.` : "Alle Fälle sind gelöst.";
      },
    ],
    bau(el, d, gut) {
      let nr = 0;
      let wahl = "";
      let nach = 0;
      el.innerHTML = `<div class="w18-tm" data-f="0"><div class="w18-fenster"><p class="w18-titel"><b>Task-Manager</b></p><div class="w18-liste"></div><p class="w18-unten"><button type="button" class="ende" disabled>Task beenden</button></p></div>${fuss(d.faelle.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const heiz = (x, max) => `style="--h:${Math.min(1, x / max).toFixed(2)}"`;
      const zeig = () => {
        const P = [...d.faelle[nr].prozesse];
        if (nach) P.sort((a, b) => (nach == 1 ? String(b[1]).localeCompare(a[1]) : b[nach] - a[nach]));
        const sum = i => P.reduce((s, p) => s + p[i], 0);
        q(".w18-liste").innerHTML =
          `<table><thead><tr>${["Name", "Status", "Prozessor", "Arbeitsspeicher"].map((k, i) => `<th scope="col"><button type="button" data-n="${i}" aria-pressed="${nach == i && i > 0}">${k}${i == 2 ? `<small>${sum(2)} %</small>` : i == 3 ? `<small>${zahl(sum(3) / 1000, 1)} GB</small>` : ""}</button></th>`).join("")}</tr></thead><tbody>${P.map(p => `<tr data-p="${p[0]}" aria-selected="${wahl == p[0]}" tabindex="0"><td>${p[0]}</td><td>${p[1]}</td><td ${heiz(p[2], 60)}>${p[2]} %</td><td ${heiz(p[3], 6000)}>${zahl(p[3])} MB</td></tr>`).join("")}</tbody></table>`;
        q(".ende").disabled = !wahl;
      };
      const fall = t => {
        wahl = "";
        nach = 0;
        q(".w18-tm").dataset.f = nr;
        zeig();
        melde(el, `${t ? `<span class="gut">${t}</span> ` : ""}${d.faelle[nr].t}`);
      };
      const nimm = e => {
        const k = e.target.closest("[data-n]");
        if (k) {
          nach = +k.dataset.n;
          return zeig();
        }
        const z = e.target.closest("[data-p]");
        if (!z) return;
        wahl = z.dataset.p;
        zeig();
      };
      q(".w18-liste").onclick = nimm;
      q(".w18-liste").onkeydown = e => {
        if (e.key != "Enter" || !e.target.dataset.p) return;
        nimm(e);
        q(`[data-p="${wahl}"]`).focus();
      };
      q(".ende").onclick = () => {
        if (nr >= d.faelle.length) return;
        const f = d.faelle[nr];
        const p = f.prozesse.find(x => x[0] == wahl);
        if (p[4])
          return melde(
            el,
            `Halt! „${p[0]}“ gehört zum Betriebssystem. Wer das beendet, legt den ganzen Computer lahm.`,
            "nein",
          );
        if (wahl != f.ziel)
          return melde(
            el,
            `„${wahl}“ ist beendet, aber das Problem ist noch da. ${f.nein || "Schau dir die Zahlen genauer an."}`,
            "nein",
          );
        nr++;
        zaehlt(el, d.faelle.length, nr);
        if (nr == d.faelle.length) {
          q(".ende").disabled = true;
          q(".w18-tm").dataset.f = nr;
          melde(el, `${f.gut} ${d.ende || ""}`, "ja");
          return gut();
        }
        fall(f.gut);
      };
      fall();
    },
  });

  /* ---------- Wettrechnen gegen die Z3 ---------- */
  neu("wettrechnen", {
    titel: "Du gegen die Z3",
    tipps: () => [
      "Die Z3 braucht für jede Malaufgabe rund drei Sekunden. Tippe die Zahl und drück sofort Enter.",
    ],
    bau(el, d, gut) {
      const N = d.runden || 6;
      const DAUER = 3000;
      let r, du, sie, uhr, anfang, A;
      el.innerHTML = `<div class="w18-we"><div class="w18-gegner"><figure class="z3"><svg viewBox="0 0 260 170" role="img" aria-label="Die Z3 mit blinkenden Relais"><g stroke="#111" stroke-width="4" stroke-linejoin="round"><rect x="6" y="10" width="78" height="152" rx="5" fill="#4a555c"/><rect x="92" y="10" width="78" height="152" rx="5" fill="#4a555c"/><rect x="184" y="70" width="70" height="92" rx="5" fill="#b9773f"/></g><g class="relais"></g><rect x="194" y="82" width="50" height="26" rx="3" fill="#11181b"/><text class="z3-zahl" x="219" y="101" text-anchor="middle"></text></svg><figcaption>Z3, Baujahr 1941</figcaption><p class="w18-tempo"><i></i></p></figure><b class="w18-punkte">0 : 0</b><div class="du"><p class="aufgabe">bereit?</p><form><input type="text" inputmode="numeric" autocomplete="off" aria-label="Ergebnis" disabled><button disabled>Fertig</button></form></div></div><p class="knoepfe"><button type="button" class="los">Start</button></p>${fuss(0, `Konrad Zuses Z3 brauchte für eine Malaufgabe rund drei Sekunden. Bist du schneller? ${N} Runden.`)}</div>`;
      const q = s => el.querySelector(s);
      q(".relais").innerHTML = Array.from({ length: 84 }, (_, i) => {
        const l = i < 42;
        const j = l ? i : i - 42;
        return `<rect x="${(l ? 14 : 100) + (j % 6) * 11}" y="${20 + Math.floor(j / 6) * 19}" width="7" height="12"/>`;
      }).join("");
      const R = [...el.querySelectorAll(".relais rect")];
      const klack = an_ => R.forEach(x => x.classList.toggle("an", an_ && Math.random() < 0.3));
      const ergebnis = wer => {
        clearInterval(uhr);
        klack(false);
        if (wer == "du") du++;
        else sie++;
        q(".w18-punkte").textContent = `${du} : ${sie}`;
        q("input").disabled = q("form button").disabled = true;
        q(".z3-zahl").textContent = wer == "du" ? "…" : A[0] * A[1];
        q(".aufgabe").innerHTML = `${A[0]} · ${A[1]} = <b>${A[0] * A[1]}</b>`;
        const t = wer == "du" ? "Schneller als die Z3!" : "Klack, klack, klack: Die Z3 war schneller.";
        r++;
        q(".los").hidden = false;
        if (r < N) {
          q(".los").textContent = "Nächste Runde";
          q(".los").focus({ preventScroll: true });
          return melde(el, t, wer == "du" ? "ja" : "nein");
        }
        q(".los").textContent = "Noch einmal";
        melde(
          el,
          `${du > sie ? "Du gewinnst!" : du == sie ? "Unentschieden!" : "Die Z3 gewinnt."} ${d.ende || "Ein heutiger Prozessor schafft in drei Sekunden mehrere Milliarden Malaufgaben."}`,
          "ja",
        );
        gut();
      };
      const los = () => {
        if (r === undefined || r >= N) r = du = sie = 0;
        q(".w18-punkte").textContent = `${du} : ${sie}`;
        // Es fängt leicht an und wird schwerer
        const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
        A = [z(3 + Math.floor(r / 2), 7 + Math.floor(r / 2)), z(3, 9)];
        q(".aufgabe").innerHTML = `${A[0]} · ${A[1]} = ?`;
        q(".z3-zahl").textContent = "";
        q(".los").hidden = true;
        const f = q("input");
        f.disabled = q("form button").disabled = false;
        f.value = "";
        f.focus({ preventScroll: true });
        melde(el, "Rechne!");
        anfang = performance.now();
        clearInterval(uhr);
        uhr = setInterval(() => {
          if (!el.isConnected) return clearInterval(uhr);
          const t = performance.now() - anfang;
          klack(!ruhig());
          q(".w18-tempo i").style.width = Math.min(100, (t / DAUER) * 100) + "%";
          if (t >= DAUER) ergebnis("z3");
        }, 110);
      };
      q(".los").onclick = los;
      q("form").onsubmit = e => {
        e.preventDefault();
        if (+q("input").value == A[0] * A[1]) return ergebnis("du");
        q("input").select();
        melde(el, "Stimmt nicht, schnell noch einmal!", "nein");
      };
    },
  });

  /* ---------- Schätzen ---------- */
  // fragen: { t, von, bis, schritt, einheit, wert, tol, gut, bild }. tol: So weit daneben ist noch gut geschätzt.
  neu("schaetzen", {
    titel: "Schätz mal",
    bau(el, d, gut) {
      let nr = 0;
      let nah = 0;
      el.innerHTML = `<div class="w18-sa"><div class="w18-schaetz"><figure></figure><div><p class="w18-frage"></p><p class="w18-wert"></p><div class="w18-skala"><input type="range" aria-label="Deine Schätzung"><i></i></div><p class="w18-enden"><span></span><span></span></p></div></div><p class="knoepfe"><button type="button" class="ok">Das schätze ich</button></p>${fuss(d.fragen.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const f = () => d.fragen[nr];
      const schoen = z => `${zahl(z, 1)} ${f().einheit}`;
      const frage = () => {
        const i = q("input");
        Object.assign(i, { min: f().von, max: f().bis, step: f().schritt || 1 });
        i.value = f().von + Math.round(((f().bis - f().von) * 0.5) / (f().schritt || 1)) * (f().schritt || 1);
        i.disabled = false;
        q("figure").innerHTML = f().bild ? bild(f().bild) : "";
        q(".w18-frage").innerHTML = f().t;
        q(".w18-wert").textContent = schoen(+i.value);
        q(".w18-enden").innerHTML = `<span>${schoen(f().von)}</span><span>${schoen(f().bis)}</span>`;
        q(".w18-skala i").hidden = true;
        q(".ok").textContent = "Das schätze ich";
        q(".ok").onclick = pruef;
        melde(el, "Zieh den Regler. Hier gibt es kein Falsch, nur nah dran oder weit weg.");
      };
      const pruef = () => {
        const i = q("input");
        const w = f().wert;
        const ok = Math.abs(+i.value - w) <= f().tol;
        nah += ok;
        i.disabled = true;
        const m = q(".w18-skala i");
        m.hidden = false;
        m.style.left = ((w - f().von) / (f().bis - f().von)) * 100 + "%";
        q(".w18-wert").innerHTML = `Es sind <b>${schoen(w)}</b>. Du: ${schoen(+i.value)}`;
        const t = `${ok ? "<b>Gut geschätzt!</b> " : ""}${f().gut}`;
        nr++;
        zaehlt(el, d.fragen.length, nr);
        if (nr == d.fragen.length) {
          q(".ok").hidden = true;
          melde(el, `${t} <b>${nah} von ${nr}</b> Mal warst du nah dran.`, "ja");
          return gut();
        }
        melde(el, t, ok ? "ja" : "");
        q(".ok").textContent = "Nächste Schätzung";
        q(".ok").onclick = frage;
      };
      q("input").oninput = e => (q(".w18-wert").textContent = schoen(+e.target.value));
      q("input").addEventListener("keydown", e => e.key.startsWith("Arrow") && e.stopPropagation());
      frage();
    },
  });

  /* ---------- Stromrechner ---------- */
  const GERAET = [
    ["Laptop", 30, "laptop"],
    ["Büro-PC", 70, "o-pc"],
    ["Bildschirm", 25, "monitor"],
    ["Konsole", 200, "gamepad"],
    ["Gaming-PC", 350, "t-grafikkarte"],
  ];
  // auftraege: { t, frage: Einheit, wert(kwh, euro) … } siehe unten: geraet, stunden, ergebnis, einheit oder hoechstens
  neu("stromrechner", {
    titel: "Stromrechner",
    tipps: () => [
      "Stell zuerst das Gerät ein, dann die Stunden pro Tag. Unten steht die ganze Rechnung.",
      "Eine Kilowattstunde (kWh) sind 1000 Wattstunden. Deshalb wird durch 1000 geteilt.",
    ],
    bau(el, d, gut) {
      const CT = d.preis || 37;
      let g = 0;
      let nr = 0;
      el.innerHTML = `<div class="w18-st"><div class="w18-geraete" role="group" aria-label="Gerät">${GERAET.map(([n, w, b], i) => `<button type="button" data-g="${i}" aria-pressed="${!i}">${bild(b)}<b>${trenn(n)}</b><small>${w} Watt</small></button>`).join("")}</div><label class="w18-regler"><span>Stunden am Tag</span><input type="range" min="0" max="24" step="1" value="2"><output>2</output></label><div class="w18-rechnung"></div><form class="w18-eingabe"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Antwort"><span></span><button>Prüfen</button></form>${fuss(d.auftraege.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const h = () => +q("input[type=range]").value;
      const kwh = (i = g, s = h()) => (GERAET[i][1] * s * 365) / 1000;
      const zeig = () => {
        el.querySelectorAll("[data-g]").forEach(b => b.setAttribute("aria-pressed", b.dataset.g == g));
        q("output").textContent = h();
        const k = kwh();
        q(".w18-rechnung").innerHTML =
          `<p><b>${GERAET[g][1]}</b> W · <b>${h()}</b> h · <b>365</b> Tage : 1000 = <b class="gross">${zahl(k, 1)} kWh</b> im Jahr</p><p><b>${zahl(k, 1)}</b> kWh · <b>${zahl(CT / 100, 2)}</b> € = <b class="gross">${euro((k * CT) / 100)}</b> im Jahr</p>`;
      };
      const frage = t => {
        const a = d.auftraege[nr];
        q(".w18-eingabe input").value = "";
        q(".w18-eingabe span").textContent = a.einheit;
        melde(el, `${t ? `<span class="gut">${t}</span> ` : ""}${a.t}`);
      };
      q(".w18-geraete").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        g = +b.dataset.g;
        zeig();
      };
      q("input[type=range]").oninput = zeig;
      q("input[type=range]").addEventListener(
        "keydown",
        e => e.key.startsWith("Arrow") && e.stopPropagation(),
      );
      q("form").onsubmit = e => {
        e.preventDefault();
        if (nr >= d.auftraege.length) return;
        const a = d.auftraege[nr];
        const w = parseFloat(
          q(".w18-eingabe input")
            .value.replace(/[^\d,.-]/g, "")
            .replace(",", "."),
        );
        if (isNaN(w)) return melde(el, `Schreib eine Zahl in das Feld. ${a.t}`, "nein");
        if (Math.abs(w - a.wert) > (a.tol ?? 0.5))
          return melde(el, `${a.nein || "Das passt noch nicht."} ${a.t}`, "nein");
        nr++;
        zaehlt(el, d.auftraege.length, nr);
        if (nr == d.auftraege.length) {
          q("form").hidden = true;
          melde(el, `${a.gut} ${d.ende || ""}`, "ja");
          return gut();
        }
        frage(a.gut);
      };
      zeig();
      frage();
    },
  });

  /* ---------- Datenblöcke auf der SSD ---------- */
  neu("datenbloecke", {
    titel: "Wo liegt die Datei?",
    tipps: () => [
      "Die Tabelle links ist das Inhaltsverzeichnis. Die Zahlen sagen dir, welche Blöcke du nacheinander anklicken musst.",
      "Die Blöcke zählen links oben mit 1 los und gehen dann Zeile für Zeile weiter.",
    ],
    bau(el, d, gut) {
      const N = 24;
      // Dateien: Name, Blöcke, Inhalt je Block
      const D = [
        { n: "wort.txt", b: [3, 9, 10, 18], t: ["PLA", "TI", "NE", "!"], c: "#ffe14d" },
        { n: "foto.jpg", b: [1, 2, 5, 6, 13], t: [], c: "#8ed6f8" },
        { n: "lied.mp3", b: [7, 8, 14, 15, 20], t: [], c: "#f7b6c2" },
      ];
      let stufe = 0;
      let klicks = [];
      el.innerHTML = `<div class="w18-db"><div class="w18-verz"></div><div class="w18-platte" role="group" aria-label="24 Blöcke der SSD">${Array.from({ length: N }, (_, i) => `<button type="button" data-b="${i + 1}"><small>${i + 1}</small><b></b></button>`).join("")}</div>${fuss(4, "")}</div>`;
      const q = s => el.querySelector(s);
      const F = b => D.find(x => !x.frei && x.b.includes(b));
      const zeig = () => {
        q(".w18-verz").innerHTML =
          `<table><thead><tr><th scope="col">Datei</th><th scope="col">Blöcke</th></tr></thead><tbody>${D.filter(
            x => !x.weg,
          )
            .map(
              x =>
                `<tr><th scope="row"><i style="background:${x.c}"></i>${x.n}</th><td>${x.b.length ? x.b.join(", ") : "?"}</td></tr>`,
            )
            .join("")}</tbody></table>`;
        el.querySelectorAll("[data-b]").forEach(k => {
          const f = F(+k.dataset.b);
          k.style.background = f ? (f.weg ? "" : f.c) : "";
          k.classList.toggle("frei", !f);
          k.classList.toggle("geloescht", !!f?.weg);
        });
      };
      const T = [
        "In <b>wort.txt</b> steckt ein Wort. Klicke die Blöcke in der Reihenfolge an, die in der Tabelle steht.",
        "Speichere <b>brief.docx</b>. Sie braucht 4 Blöcke. Klicke vier freie Blöcke an.",
        "Lösche jetzt <b>lied.mp3</b> und achte auf die Blöcke.",
        "Hoppla, das Lied war wichtig! <b>Rette</b> es, bevor dort etwas Neues steht.",
      ];
      const weiter = t => {
        stufe++;
        klicks = [];
        zaehlt(el, 4, stufe);
        zeig();
        if (stufe == 4) {
          melde(el, `${t} ${d.ende || ""}`, "ja");
          return gut();
        }
        melde(el, `<span class="gut">${t}</span> ${T[stufe]}`);
        if (stufe == 2)
          weiterMit(el, "Papierkorb leeren", () => {
            D[2].weg = true;
            weiter("Aus der Tabelle ist die Datei verschwunden. In den Blöcken steht aber noch alles!");
          });
        if (stufe == 3)
          weiterMit(el, "Retten", () => {
            D[2].weg = false;
            weiter(
              "Glück gehabt! Gelöschtes lässt sich oft retten, solange nichts Neues in den Blöcken steht.",
            );
          });
      };
      q(".w18-platte").onclick = e => {
        const k = e.target.closest("[data-b]");
        if (!k || stufe > 1) return;
        const b = +k.dataset.b;
        if (stufe == 0) {
          const f = D[0];
          if (b != f.b[klicks.length]) {
            const da = F(b);
            return melde(
              el,
              `${da ? `Dieser Block gehört zu ${da.n}. ` : "Dieser Block ist leer. "}Als Nächstes kommt Block ${f.b[klicks.length]}.`,
              "nein",
            );
          }
          k.querySelector("b").textContent = f.t[klicks.length];
          klicks.push(b);
          if (klicks.length == f.b.length)
            return weiter("„PLATINE!“ Eine Datei muss nicht an einem Stück liegen.");
          return melde(el, "Gefunden! Und weiter.", "ja");
        }
        if (F(b)) return melde(el, `Block ${b} gehört schon zu ${F(b).n}. Such einen freien.`, "nein");
        klicks.push(b);
        const neu_ =
          D.find(x => x.n == "brief.docx") ||
          (D.push({ n: "brief.docx", b: [], t: [], c: "#a9d977" }), D.at(-1));
        neu_.b.push(b);
        zeig();
        if (klicks.length == 4) return weiter("Gespeichert. Die vier Blöcke stehen jetzt in der Tabelle.");
        melde(el, `Noch ${4 - klicks.length}.`, "ja");
      };
      zeig();
      melde(el, T[0]);
    },
  });

  /* ---------- Postfach ---------- */
  // mails: { von, adresse, betreff, text (HTML), falle: true, stellen: { Kürzel: Erklärung } }. Verdächtige Stellen
  // stehen im Text als <mark data-s="kürzel">…</mark>, auch in adresse und betreff.
  neu("postfach", {
    titel: "Wastls Postfach",
    tipps: d => [
      "Schau zuerst auf die Adresse hinter dem Namen. Passt sie wirklich zu dem, der schreibt?",
      "Misstrauisch machen: große Versprechen, Zeitdruck, Drohungen, Fragen nach dem Passwort, seltsame Anhänge.",
      el => {
        const m = d.mails[el.querySelector(".w18-po").dataset.m];
        return m
          ? `„${m.betreff.replace(/<[^>]+>/g, "")}“ ist ${m.falle ? "eine Falle" : "harmlos"}.`
          : "Alles ist sortiert.";
      },
    ],
    bau(el, d, gut) {
      const n = d.mails.length;
      const fertig = new Set();
      let i = 0;
      let sofort = 0;
      let patzer = false;
      let sucht = null;
      el.innerHTML = `<div class="w18-po" data-m="0"><ol class="w18-eingang">${d.mails.map((m, j) => `<li><button type="button" data-j="${j}"><b>${m.von}</b><span>${m.betreff.replace(/<[^>]+>/g, "")}</span></button></li>`).join("")}</ol><article class="w18-mail"></article>${fuss(n, "")}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        const m = d.mails[i];
        q(".w18-po").dataset.m = i;
        el.querySelectorAll("[data-j]").forEach((b, j) => {
          b.setAttribute("aria-current", j == i);
          b.className = fertig.has(j) ? (d.mails[j].falle ? "falle" : "echt") : "";
        });
        q(".w18-mail").innerHTML =
          `<div class="kopf"><p><b>${m.von}</b> &lt;${m.adresse}&gt;</p><h3>${m.betreff}</h3></div><div class="w18-text">${m.text}</div><div class="unten">${fertig.has(i) ? `<b>${m.falle ? "Falle erkannt" : "Harmlos"}</b>` : '<button type="button" data-u="0">Harmlos</button><button type="button" data-u="1">Das ist eine Falle</button>'}</div>`;
      };
      const oeffne = j => {
        i = j;
        sucht = null;
        patzer = false;
        q(".w18-mail").classList.remove("sucht");
        zeig();
        melde(
          el,
          fertig.has(j) ? "Diese Nachricht ist schon geprüft." : "Lies die Nachricht. Harmlos oder Falle?",
        );
      };
      const erledigt = t => {
        fertig.add(i);
        sofort += !patzer;
        sucht = null;
        q(".w18-mail").classList.remove("sucht");
        zeig();
        zaehlt(el, n, fertig.size);
        if (fertig.size == n) {
          melde(el, `${t} ${sterne(sofort / n)} ${d.ende || ""}`, "ja");
          return gut();
        }
        melde(el, `${t} Öffne die nächste Nachricht.`, "ja");
      };
      q(".w18-eingang").onclick = e => {
        const b = e.target.closest("[data-j]");
        if (b) oeffne(+b.dataset.j);
      };
      q(".w18-mail").onclick = e => {
        const m = d.mails[i];
        const u = e.target.closest("[data-u]");
        if (u) {
          if (!!+u.dataset.u != !!m.falle) {
            patzer = true;
            return melde(
              el,
              m.nein ||
                (m.falle
                  ? "Vorsicht! Lies noch einmal ganz genau, auch die Adresse."
                  : "Hier ist nichts Verdächtiges. Nicht jede Nachricht ist eine Falle."),
              "nein",
            );
          }
          if (!m.falle) return erledigt(m.gut || "Richtig, alles in Ordnung.");
          const soll = Object.keys(m.stellen);
          sucht = new Set(soll);
          q(".w18-mail").classList.add("sucht");
          q(".w18-mail .unten").innerHTML = `<b>Such die ${soll.length} verdächtigen Stellen</b>`;
          return melde(
            el,
            `Richtig, eine Falle! Woran erkennt man das? Klicke ${soll.length} verdächtige Stellen an.`,
            "ja",
          );
        }
        if (!sucht) return;
        const s = e.target.closest("mark");
        if (!s) return melde(el, "Diese Stelle ist unverdächtig.", "");
        if (!sucht.has(s.dataset.s)) return;
        sucht.delete(s.dataset.s);
        q(".w18-mail")
          .querySelectorAll(`[data-s="${s.dataset.s}"]`)
          .forEach(x => x.classList.add("da"));
        const t = m.stellen[s.dataset.s];
        if (sucht.size) return melde(el, `${t} Noch ${sucht.size}.`, "ja");
        erledigt(t);
      };
      oeffne(0);
    },
  });

  /* ---------- Der Wurm im Netz ---------- */
  // karten: { t, punkte: [[x, y], …], kanten: [[0, 1], …], start: 0, je: 1, retten: 8, loesung: [3, 5, …] }
  // je: So viele Updates schafft man, bevor der Wurm weiterkriecht. loesung: ein bester Weg, damit der Tipp stimmt
  neu("wurm", {
    titel: "Stoppe den Wurm",
    tipps: d => [
      "Der Wurm kriecht in jeder Runde zu allen Nachbarn ohne Update. Schütze Computer, an denen er vorbei muss.",
      el => {
        const { k, r } = el.querySelector(".w18-wu").dataset;
        const L = d.karten[k]?.loesung;
        return L?.[r] === undefined
          ? "Fang die Karte noch einmal an. Dann zeige ich dir einen guten ersten Zug."
          : `Ein guter Zug: Computer <b>${L[r] + 1}</b>. Das gilt, wenn du bisher den Tipps gefolgt bist.`;
      },
    ],
    bau(el, d, gut) {
      let k = 0;
      let Z, runde, vorbei;
      el.innerHTML = `<div class="w18-wu" data-k="0" data-r="0"><svg viewBox="0 0 720 330" role="group" aria-label="Netz aus Computern"></svg><p class="w18-legende"><span class="frei">ungeschützt</span><span class="sicher">Update gemacht</span><span class="krank">befallen</span><button type="button" class="hell neu">Karte neu starten</button></p>${fuss(d.karten.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const K = () => d.karten[k];
      const nachbarn = i => K().kanten.flatMap(([a, b]) => (a == i ? [b] : b == i ? [a] : []));
      const zeig = () => {
        const P = K().punkte;
        q("svg").innerHTML =
          K()
            .kanten.map(
              ([a, b]) =>
                `<path class="${Z[a] == "krank" && Z[b] == "krank" ? "krank" : ""}" d="M${P[a]}L${P[b]}"/>`,
            )
            .join("") +
          P.map(
            ([x, y], i) =>
              `<g class="pc ${Z[i]}" data-i="${i}" transform="translate(${x} ${y})" tabindex="${Z[i] == "frei" ? 0 : -1}" role="button" aria-label="Computer ${i + 1}, ${{ frei: "ungeschützt", sicher: "geschützt", krank: "befallen" }[Z[i]]}"><rect class="fuss" x="-14" y="17" width="28" height="7" rx="3"/><rect x="-27" y="-22" width="54" height="39" rx="6"/>${Z[i] == "krank" ? `<image href="${ORT}m-wurm.svg" x="-19" y="-22" width="38" height="38"/>` : Z[i] == "sicher" ? '<path class="haken" d="M-10-3l7 8 14-16"/>' : `<text y="4" text-anchor="middle">${i + 1}</text>`}</g>`,
          ).join("");
      };
      const los = t => {
        Z = K().punkte.map((_, i) => (i == K().start ? "krank" : "frei"));
        runde = 0;
        vorbei = false;
        q(".w18-wu").dataset.k = k;
        q(".w18-wu").dataset.r = 0;
        zeig();
        melde(
          el,
          `${t ? `<span class="gut">${t}</span> ` : ""}${K().t || "Klicke einen Computer an, dann bekommt er ein Update. Danach kriecht der Wurm weiter."} Rette mindestens <b>${K().retten}</b> Computer.`,
        );
      };
      const zug = i => {
        if (vorbei || Z[i] != "frei") return;
        Z[i] = "sicher";
        runde++;
        q(".w18-wu").dataset.r = runde;
        const neu_ = [];
        if (runde % (K().je || 1) == 0) {
          Z.forEach((z, a) => z == "krank" && nachbarn(a).forEach(b => Z[b] == "frei" && neu_.push(b)));
          neu_.forEach(b => (Z[b] = "krank"));
        }
        zeig();
        // Vorbei ist es, wenn der Wurm niemanden mehr erreicht
        const offen = Z.some((z, a) => z == "krank" && nachbarn(a).some(b => Z[b] == "frei"));
        if (offen)
          return melde(
            el,
            neu_.length
              ? `Der Wurm hat ${new Set(neu_).size} ${new Set(neu_).size == 1 ? "Computer" : "weitere Computer"} erwischt. Wen schützt du als Nächstes?`
              : "Und noch ein Update, bevor der Wurm dran ist.",
          );
        vorbei = true;
        const heil = Z.filter(z => z != "krank").length;
        if (heil < K().retten) {
          return melde(
            el,
            `Der Wurm steckt fest, aber nur ${heil} Computer sind sauber. Du brauchst ${K().retten}. Starte die Karte neu.`,
            "nein",
          );
        }
        k++;
        zaehlt(el, d.karten.length, k);
        const t_ = `Gestoppt! ${heil} Computer sind sauber.`;
        if (k == d.karten.length) {
          k--;
          q(".w18-wu").dataset.k = d.karten.length;
          q(".neu").hidden = true;
          melde(el, `${t_} ${d.ende || ""}`, "ja");
          return gut();
        }
        melde(el, t_, "ja");
        weiterMit(el, "Nächstes Netz", los);
      };
      q("svg").onclick = e => {
        const g = e.target.closest(".pc");
        if (g) zug(+g.dataset.i);
      };
      q("svg").onkeydown = e => {
        const g = e.target.closest(".pc");
        if (!g || (e.key != "Enter" && e.key != " ")) return;
        e.preventDefault();
        zug(+g.dataset.i);
      };
      q(".neu").onclick = () => {
        q(".weiter")?.remove();
        los();
      };
      los();
    },
  });

  /* ---------- Sicherungskopien ---------- */
  // Name, Bild, Text, dazu die Unglücke, die eine Kopie an diesem Ort nicht übersteht
  const ORTE = [
    ["Derselbe PC, anderer Ordner", "o-pc", ["platte", "wasser", "trojaner", "diebstahl"]],
    ["Externe Platte, immer angesteckt", "externe-platte", ["wasser", "trojaner", "diebstahl"]],
    ["Externe Platte in der Schublade", "t-ssd", ["wasser"]],
    ["USB-Stick im Schulranzen", "o-ranzen", ["verloren"]],
    ["Externe Platte bei Oma", "o-oma", []],
    ["Cloud", "cloud", ["konto"]],
  ];
  const UNGLUECKE = {
    platte: ["Die SSD im PC geht kaputt.", "u-defekt"],
    trojaner: ["Ein Erpressungstrojaner sperrt den PC und alles, was angesteckt ist.", "m-erpresser"],
    wasser: ["Wasserrohrbruch! Die ganze Wohnung steht unter Wasser.", "u-wasser"],
    diebstahl: ["Einbrecher nehmen den PC mit und alles, was daran hängt.", "m-spion"],
    verloren: ["Der Schulranzen bleibt in der S-Bahn liegen.", "u-weg"],
    konto: ["Frieda vergisst das Passwort für die Cloud.", "cloud"],
  };
  // plaetze: So viele Kopien darf man machen. runden: Listen von Unglücken, die in einer Runde alle passieren
  neu("backup", {
    titel: "Wohin mit den Kopien?",
    tipps: () => [
      "Überleg bei jedem Ort: Was müsste passieren, damit diese Kopie weg ist? Und wäre dann auch das Original weg?",
      "Nimm Orte, die weit auseinander liegen. Alles in einer Wohnung ist wie alle Nüsse in einem Loch.",
      "Diese Mischung hält alles aus: eine Platte bei Oma und eine in der Schublade oder die Cloud.",
    ],
    bau(el, d, gut) {
      const M = d.plaetze || 2;
      let wahl = new Set();
      el.innerHTML = `<div class="w18-ba"><div class="w18-orte">${ORTE.map(([t, b], i) => `<button type="button" data-o="${i}" aria-pressed="false">${bild(b)}<b>${trenn(t)}</b><i></i></button>`).join("")}</div><div class="w18-probe" hidden></div><p class="knoepfe"><button type="button" class="los" disabled>Auf die Probe stellen</button></p>${fuss(0, `Das Original liegt auf Friedas PC. Du darfst <b>${M} Sicherungskopien</b> machen. Wohin damit?`)}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        el.querySelectorAll("[data-o]").forEach(b => b.setAttribute("aria-pressed", wahl.has(+b.dataset.o)));
        q(".los").disabled = wahl.size != M;
      };
      q(".w18-orte").onclick = e => {
        const b = e.target.closest("[data-o]");
        if (!b) return;
        const o = +b.dataset.o;
        q(".w18-probe").hidden = true;
        el.querySelectorAll("[data-o]").forEach(x => x.classList.remove("weg", "heil"));
        if (wahl.has(o)) wahl.delete(o);
        else if (wahl.size < M) wahl.add(o);
        else return melde(el, `Mehr als ${M} Kopien schafft Frieda nicht. Nimm zuerst eine zurück.`, "nein");
        zeig();
        melde(el, wahl.size < M ? `Noch ${M - wahl.size}.` : "Mal sehen, ob das hält.");
      };
      q(".los").onclick = () => {
        const P = q(".w18-probe");
        P.hidden = false;
        P.innerHTML = "";
        q(".los").disabled = true;
        q(".w18-orte").classList.add("test");
        let i = 0;
        const O = [...wahl];
        const naechstes = () => {
          if (i == d.ungluecke.length) {
            q(".w18-orte").classList.remove("test");
            melde(
              el,
              d.ende || "Egal, was passiert: Mindestens eine Kopie ist immer da. Genau darum geht es.",
              "ja",
            );
            return gut();
          }
          const u = d.ungluecke[i++];
          const [t, b] = UNGLUECKE[u];
          const heil = O.filter(o => !ORTE[o][2].includes(u));
          // Das Original auf dem PC übersteht nur, was nicht den PC trifft
          const original = ["verloren", "konto"].includes(u);
          const ok = heil.length || original;
          P.insertAdjacentHTML(
            "beforeend",
            `<p class="${ok ? "ja" : "nein"}">${bild(b)}<span>${t}<b>${heil.length ? `${heil.length == 1 ? "Eine Kopie" : heil.length + " Kopien"} ${heil.length == 1 ? "ist" : "sind"} noch da` : original ? "Das Original ist noch da" : "Alle Fotos sind weg!"}</b></span></p>`,
          );
          dispatchEvent(new Event("resize"));
          if (!ok) {
            q(".w18-orte").classList.remove("test");
            return melde(el, `${t} Und beide Kopien auch. Tausche einen Ort aus.`, "nein");
          }
          wartet(el, 1100, naechstes);
        };
        melde(el, "Was kann alles passieren?");
        wartet(el, 400, naechstes);
      };
      zeig();
    },
  });

  /* ---------- Passwort-Knacker: probiert wirklich alles durch ---------- */
  // versuche: { t, art: "ziffern" | "klein", n: Länge, gut }, danach fragen zum Regler: { t, jahre: 1 }
  const ART = {
    ziffern: ["0123456789", "Ziffern"],
    klein: ["abcdefghijklmnopqrstuvwxyz", "Kleinbuchstaben"],
  };
  neu("knacker", {
    titel: "Der Passwort-Knacker",
    tipps: () => [
      "Der Knacker probiert stur alles der Reihe nach: 0000, 0001, 0002 …",
      "Probiere beim Regler zuerst nur die Länge aus, dann nur die Zeichenarten. Was bringt mehr?",
    ],
    bau(el, d, gut) {
      const n = d.versuche.length + 1;
      let i = 0;
      let tempo = 50e6; // Versuche pro Sekunde, wird gemessen
      const zeitraum = s => {
        const J = 31557600;
        if (s < 1) return "weniger als eine Sekunde";
        if (s < 120) return `${zahl(s)} Sekunden`;
        if (s < 7200) return `${zahl(s / 60)} Minuten`;
        if (s < 172800) return `${zahl(s / 3600)} Stunden`;
        if (s < J * 2) return `${zahl(s / 86400)} Tage`;
        if (s < J * 1e6) return `${zahl(s / J)} Jahre`;
        if (s < J * 2e9) return `${zahl(s / J / 1e6)} Millionen Jahre`;
        if (s < J * 14e9) return `${zahl(s / J / 1e9)} Milliarden Jahre`;
        return "länger, als es das Weltall gibt";
      };
      const knack = () => {
        const v = d.versuche[i];
        const [Z, name] = ART[v.art];
        el.innerHTML = `<div class="w18-kn"><p class="w18-frage">${v.t}</p><form><input type="text" maxlength="${v.n}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Erfundenes Passwort"${v.art == "ziffern" ? ' inputmode="numeric"' : ""}><button>Knacken</button></form><p class="w18-schloss" aria-live="off"><b>${"•".repeat(v.n)}</b><span></span></p>${fuss(n, `Denk dir ${v.n} ${name} aus. Nimm nie ein echtes Passwort!`)}</div>`;
        zaehlt(el, n, i);
        const q = s => el.querySelector(s);
        q("form").onsubmit = e => {
          e.preventDefault();
          const w = q("input").value.toLowerCase();
          if (w.length != v.n || [...w].some(c => !Z.includes(c)))
            return melde(el, `Es müssen genau ${v.n} ${name} sein.`, "nein");
          q("input").disabled = q("form button").disabled = true;
          const ziel = [...w].reduce((s, c) => s * Z.length + Z.indexOf(c), 0);
          const alle = Z.length ** v.n;
          let x = 0;
          const start = performance.now();
          let gerechnet = 0;
          const wort_ = y => {
            let t = "";
            for (let j = 0; j < v.n; j++) {
              t = Z[y % Z.length] + t;
              y = Math.floor(y / Z.length);
            }
            return t;
          };
          const lauf = () => {
            if (!el.isConnected) return;
            const t0 = performance.now();
            // In kleinen Portionen, damit die Seite nicht hängt
            while (performance.now() - t0 < 24) {
              const bis = Math.min(alle, x + 200000);
              while (x < bis && x !== ziel) x++;
              if (x === ziel) break;
            }
            gerechnet += performance.now() - t0;
            q(".w18-schloss b").textContent = wort_(Math.min(x, alle - 1));
            q(".w18-schloss span").textContent = `${zahl(x + 1)} Versuche`;
            if (x !== ziel) return requestAnimationFrame(lauf);
            if (x > 2e6) tempo = Math.max(5e6, x / (gerechnet / 1000));
            const s = (performance.now() - start) / 1000;
            q(".w18-schloss").classList.add("offen");
            i++;
            zaehlt(el, n, i);
            melde(
              el,
              `Geknackt nach ${zahl(x + 1)} Versuchen in ${s < 0.1 ? "weniger als einer Zehntelsekunde" : zahl(s, 1) + " Sekunden"}. ${v.gut || ""}`,
              "ja",
            );
            weiterMit(el, "Weiter", () => (i < d.versuche.length ? knack() : regler()));
          };
          melde(el, "Der Knacker probiert alles durch …");
          lauf();
        };
        dispatchEvent(new Event("resize"));
      };
      const regler = () => {
        const SCHNELL = 1e11; // 100 Milliarden Versuche pro Sekunde, so schnell sind Rechner mit starken Grafikkarten
        const TEILE = [
          ["Ziffern", 10],
          ["kleine Buchstaben", 26],
          ["große Buchstaben", 26],
          ["Sonderzeichen", 32],
        ];
        const an_ = new Set([0]);
        el.innerHTML = `<div class="w18-kn"><p class="w18-frage">Dieser Computer hat etwa ${zahl(tempo / 1e6)} Millionen Passwörter pro Sekunde probiert. Rechner mit starken Grafikkarten schaffen <b>100 Milliarden</b>.</p><div class="w18-regler2"><label class="w18-regler"><span>Länge</span><input type="range" min="4" max="24" value="6"><output>6</output></label><p class="w18-arten" role="group" aria-label="Zeichenarten">${TEILE.map(([t], j) => `<button type="button" data-t="${j}" aria-pressed="${!j}">${t}</button>`).join("")}</p></div><p class="w18-dauer"></p>${fuss(n, "")}</div>`;
        zaehlt(el, n, i);
        const q = s => el.querySelector(s);
        const J = 31557600;
        let gross = false;
        let lang = false;
        const zeig = () => {
          const l = +q("input").value;
          const z = [...an_].reduce((s, j) => s + TEILE[j][1], 0);
          q("output").textContent = l;
          el.querySelectorAll("[data-t]").forEach(b => b.setAttribute("aria-pressed", an_.has(+b.dataset.t)));
          const s = z ** l / 2 / SCHNELL;
          q(".w18-dauer").innerHTML =
            `<b>${z}</b> mögliche Zeichen, <b>${l}</b> Stellen. Im Schnitt dauert es:<b class="gross">${zeitraum(s)}</b>`;
          q(".w18-dauer").classList.toggle("sicher", s > 100 * J);
          if (s > 100 * J) {
            if (an_.size == 4) gross = true;
            if (an_.size == 1 && an_.has(1)) lang = true;
          }
          if (gross && lang && i < n) {
            i = n;
            zaehlt(el, n, n);
            melde(
              el,
              d.ende ||
                "Beide Wege sind sicher: kurz mit allen Zeichenarten oder sehr lang mit einfachen Buchstaben.",
              "ja",
            );
            return gut();
          }
          if (i == n) return;
          melde(
            el,
            gross
              ? "Weg 1 hast du. Schaffst du mehr als 100 Jahre auch <b>nur mit kleinen Buchstaben</b>?"
              : lang
                ? "Weg 2 hast du. Schaffst du mehr als 100 Jahre auch mit <b>allen vier Zeichenarten</b> und möglichst wenig Stellen?"
                : "Finde zwei Wege zu mehr als <b>100 Jahren</b>: einmal mit allen vier Zeichenarten, einmal nur mit kleinen Buchstaben.",
          );
        };
        q("input").oninput = zeig;
        q("input").addEventListener("keydown", e => e.key.startsWith("Arrow") && e.stopPropagation());
        q(".w18-arten").onclick = e => {
          const b = e.target.closest("button");
          if (!b) return;
          const j = +b.dataset.t;
          if (an_.has(j)) an_.delete(j);
          else an_.add(j);
          if (!an_.size) an_.add(j);
          zeig();
        };
        zeig();
      };
      knack();
    },
  });

  /* ---------- Merksatz ---------- */
  const pruefliste = p => [
    ["mindestens 8 Zeichen", p.length >= 8],
    ["kleine Buchstaben", /[a-zäöüß]/.test(p)],
    ["große Buchstaben", /[A-ZÄÖÜ]/.test(p)],
    ["Ziffern", /\d/.test(p)],
    ["Sonderzeichen", /[^A-Za-zÄÖÜäöüß\d]/.test(p)],
  ];
  // beispiele: [[Satz, Passwort], …]. Danach baut man einen eigenen Satz.
  neu("merksatz", {
    titel: "Vom Satz zum Passwort",
    tipps: d => [
      "Nimm von jedem Wort nur den ersten Buchstaben. Groß bleibt groß, klein bleibt klein. Zahlen und Satzzeichen bleiben stehen.",
      `Der erste Satz ergibt: <b>${d.beispiele[0][1]}</b>`,
    ],
    bau(el, d, gut) {
      let i = 0;
      const kurz = s =>
        (s.match(/\d+|[A-Za-zÄÖÜäöüß]+|[^\sA-Za-zÄÖÜäöüß\d]/g) || [])
          .map(w => (/^[A-Za-zÄÖÜäöüß]/.test(w) ? w[0] : w))
          .join("");
      const liste = p =>
        `<ul class="w18-regeln">${pruefliste(p)
          .map(([t, ok]) => `<li class="${ok ? "ja" : ""}">${t}</li>`)
          .join("")}</ul>`;
      const n = d.beispiele.length + 1;
      const zeig = t => {
        const eigen = i == d.beispiele.length;
        el.innerHTML = `<div class="w18-me"><p class="w18-frage">${eigen ? "Jetzt du! Schreib einen <b>lustigen Satz</b>, den nur du kennst. Er braucht eine Zahl und ein Satzzeichen." : `„${d.beispiele[i][0]}“`}</p><form><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="${eigen ? 140 : 40}" aria-label="${eigen ? "Dein Satz" : "Passwort"}" placeholder="${eigen ? "Dein Satz" : "Passwort"}">${eigen ? "" : "<button>Prüfen</button>"}</form>${eigen ? `<p class="w18-ergebnis">Passwort: <b></b></p>${liste("")}` : ""}${fuss(n, t || "Bau aus den Anfangsbuchstaben ein Passwort.")}</div>`;
        zaehlt(el, n, i);
        const q = s => el.querySelector(s);
        if (!eigen) {
          q("form").onsubmit = e => {
            e.preventDefault();
            const w = q("input").value.trim();
            const soll = d.beispiele[i][1];
            if (w == soll) {
              i++;
              return zeig(
                `<span class="gut">Genau: ${soll}</span>${i == d.beispiele.length ? " Nimm hier keinen Satz, den du wirklich benutzt." : ""}`,
              );
            }
            melde(
              el,
              w.toLowerCase() == soll.toLowerCase()
                ? "Fast! Achte auf große und kleine Buchstaben."
                : "Noch nicht ganz. Vergiss Zahl und Satzzeichen nicht.",
              "nein",
            );
          };
        } else {
          q("form").onsubmit = e => e.preventDefault();
          q("input").oninput = () => {
            const p = kurz(q("input").value);
            q(".w18-ergebnis b").textContent = p;
            q(".w18-regeln").outerHTML = liste(p);
            if (pruefliste(p).every(x => x[1]) && i < n) {
              i = n;
              zaehlt(el, n, n);
              melde(el, d.ende || "Stark! Und merken musst du dir nur den Satz.", "ja");
              gut();
            }
          };
        }
        dispatchEvent(new Event("resize"));
      };
      zeig();
    },
  });

  /* ---------- Das verrückte Passwort ---------- */
  // Jede Regel: [Text, Prüfung]. Eine neue Regel erscheint, sobald alle bisherigen erfüllt sind.
  const quer = p => (p.match(/\d/g) || []).reduce((s, z) => s + +z, 0);
  const REGELN = [
    ["mindestens 8 Zeichen", p => p.length >= 8],
    ["ein großer und ein kleiner Buchstabe", p => /[A-ZÄÖÜ]/.test(p) && /[a-zäöüß]/.test(p)],
    ["eine Ziffer", p => /\d/.test(p)],
    ["ein Sonderzeichen", p => /[^A-Za-zÄÖÜäöüß\d]/.test(p)],
    [
      "der Name eines Eingabegeräts",
      p => /maus|tastatur|mikrofon|webcam|kamera|scanner|touchscreen|gamepad|joystick/i.test(p),
    ],
    ["die drei Buchstaben für Eingabe, Verarbeitung, Ausgabe", p => /eva/i.test(p)],
    ["alle Ziffern zusammengezählt ergeben 15", p => quer(p) == 15],
    ["die Endung einer Bilddatei, mit Punkt", p => /\.(jpe?g|png|gif|bmp|svg|tiff?)/i.test(p)],
    ["der Name des Computers, den Konrad Zuse 1941 vorgestellt hat", p => /z3/i.test(p)],
    [
      "ein Tier aus dem Café Kabelsalat",
      p => /heinz|karl|rosi|frieda|wastl|willi|ella|susi|dachs|fritz|fiona|gisela/i.test(p),
    ],
    ["die Zahl aus der Backup-Regel, mit Strichen", p => /3-2-1/.test(p)],
    ["nicht mehr als 45 Zeichen", p => p.length <= 45],
  ];
  neu("passwortspiel", {
    titel: "Das verrückte Passwort",
    tipps: () => [
      "Lies die oberste rote Regel. Die anderen warten so lange.",
      "Ziffern lassen sich tauschen: Passt die Summe nicht, ändere eine Ziffer, die sonst nichts zu tun hat.",
      "Ein Beispiel, das alles erfüllt: Maus-EVA-Z3-Heinz.png-3-2-1-6",
    ],
    bau(el, d, gut) {
      let sichtbar = 1;
      el.innerHTML = `<div class="w18-pw"><textarea rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80" aria-label="Das verrückte Passwort" placeholder="Fang einfach an"></textarea><ol class="w18-regeln"></ol>${fuss(0, "Dein Passwort muss alle Regeln erfüllen. Leider kommen immer neue dazu.")}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        const p = q("textarea").value;
        while (sichtbar < REGELN.length && p && REGELN.slice(0, sichtbar).every(r => r[1](p))) sichtbar++;
        const L = REGELN.slice(0, sichtbar).map(([t, f], i) => [t, !!p && f(p), i + 1]);
        q(".w18-regeln").innerHTML = [...L.filter(x => !x[1]), ...L.filter(x => x[1]).reverse()]
          .map(
            ([t, ok, i]) =>
              `<li value="${i}" class="${ok ? "ja" : "nein"}">${t}${i == 7 ? `, jetzt ${quer(p)}` : ""}</li>`,
          )
          .join("");
        if (sichtbar == REGELN.length && L.every(x => x[1])) {
          melde(
            el,
            `<b>Unfassbar, alle ${REGELN.length} Regeln!</b> Merken kann sich das niemand. Für echte Konten nimmst du einen Merksatz oder einen Passwort-Manager.`,
            "ja",
          );
          gut();
        } else {
          melde(el, `Regel ${L.find(x => !x[1])?.[2] ?? 1} von ${REGELN.length}`);
        }
      };
      q("textarea").oninput = zeig;
    },
  });

  /* ---------- Den eigenen PC einschalten ---------- */
  neu("einschalten", {
    titel: "Schalte ihn ein",
    bau(el, d, gut) {
      KABELSALAT.startplatz(el, true, gut);
    },
  });
}

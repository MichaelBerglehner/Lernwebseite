/* Werkzeuge für Modul 1.3 (Einführung in die Textverarbeitung):
   kuerzel        Tastenkombinationen drücken, bis alle sitzen
   markieren      Wörter und Absätze genau markieren
   zeichenlabor   Zeichen nach einer Objektkarte einstellen
   absatzlabor    Absatz so einstellen wie die Vorlage
   schutz         Geschützte Leerzeichen setzen und die Zeile schmaler machen
   tabellenlabor  Tabelle einfügen, dann Zeile, Spalte und Zelle finden
   zellen         Zellen verbinden wie in der Vorlage
   textumbruch    Wie fließt der Text um ein Bild?
   ebenen         Formen in die richtige Reihenfolge stapeln
   kopfzeile      Kopf- und Fußzeile auf vier Seiten
   blicktest      Plakat drei Sekunden lang ansehen, danach eine Frage
   layoutlabor    Plakat mit fünf Schaltern verbessern
   abschrift      Vorlage und Uhr für die 10-Minuten-Abschrift. Mit thema: "i211" steht die Vorlage in einem anderen Modul

   In den Inhalten heißt der Schritt { art: "spiel", name: "kuerzel", daten: {...} }. Er zählt als Aufgabe, sobald
   alles gelöst ist. tipps(daten) liefert zusätzliche Hilfen. */
{
  const melde = (el, t, art = "") => {
    const m = el.querySelector(".satz");
    m.className = "satz " + art;
    m.innerHTML = t;
    dispatchEvent(new Event("resize"));
  };
  const neu = (name, o) => (WERKZEUGE[name] = { klasse: "w13", ...o });
  const punkte = (n, da) =>
    `<span class="w13-stand" role="img" aria-label="${da} von ${n} geschafft">${Array.from({ length: n }, (_, i) => `<i class="${i < da ? "ja" : ""}"></i>`).join("")}</span>`;

  /* ---------- Tastenkombinationen ---------- */
  // "Strg+Umschalt+F" als Liste, wie sie der Browser meldet
  const NAMEN = { " ": "Leertaste", Enter: "Enter", Home: "Pos1", End: "Ende", Delete: "Entf" };
  const HALTEN = ["Control", "Meta", "Shift", "Alt", "AltGraph", "CapsLock"];
  neu("kuerzel", {
    titel: "Tastenkombinationen",
    bau(el, d, gut) {
      const L = STUNDE.misch(d.liste).map(([was, tasten, merk]) => ({ was, tasten, merk, ok: 0 }));
      let i = 0;
      let patzer = 0;
      let warte = false;
      el.innerHTML = `<div class="kz"><p class="kz-stand"></p><p class="kz-was"></p><p class="kz-tasten" aria-live="polite"></p><p class="satz" role="status">Drücke die passende Tastenkombination.</p><div class="kz-wahl"></div></div>`;
      const q = s => el.querySelector(s);
      const kappen = t =>
        t
          .split("+")
          .map(k => `<kbd>${k}</kbd>`)
          .join("<i>+</i>");
      const offen = () => L.filter(x => !x.ok);
      const zeig = () => {
        q(".kz-stand").innerHTML = punkte(L.length, L.length - offen().length);
        q(".kz-was").textContent = L[i].was;
        q(".kz-tasten").innerHTML = kappen(
          L[i].tasten
            .split("+")
            .map((t, j) => (j ? "?" : t))
            .join("+"),
        );
        q(".kz-tasten").className = "kz-tasten";
        patzer = 0;
        // Ohne Tastatur (zum Beispiel am Tablet) tippt man die Lösung an
        const falsch = STUNDE.misch(L.filter(x => x != L[i])).slice(0, 2);
        q(".kz-wahl").innerHTML = STUNDE.misch([L[i], ...falsch])
          .map(
            x =>
              `<button type="button" class="hell" data-t="${x.tasten}">${x.tasten.replace(/\+/g, " + ")}</button>`,
          )
          .join("");
      };
      const weiter = () => {
        const O = offen();
        if (!O.length) {
          q(".kz-stand").innerHTML = punkte(L.length, L.length);
          q(".kz-was").textContent = "Alle sitzen!";
          q(".kz-tasten").innerHTML = "";
          q(".kz-wahl").innerHTML = "";
          melde(
            el,
            "Benutze sie ab jetzt in Word. Nach ein paar Tagen denkst du nicht mehr darüber nach.",
            "gut",
          );
          return gut();
        }
        do i = (i + 1) % L.length;
        while (L[i].ok);
        zeig();
      };
      const pruefe = t => {
        if (warte || !offen().length) return;
        q(".kz-tasten").innerHTML = kappen(t);
        if (t == L[i].tasten) {
          L[i].ok = patzer ? 0 : 1;
          q(".kz-tasten").classList.add("ja");
          q(".kz-tasten").classList.remove("nein");
          melde(
            el,
            patzer
              ? `Richtig. Merkhilfe: ${L[i].merk}. Das kommt gleich noch einmal.`
              : `Richtig! ${L[i].merk[0].toUpperCase() + L[i].merk.slice(1)}.`,
            "gut",
          );
          warte = true;
          setTimeout(() => {
            warte = false;
            if (el.isConnected) weiter();
          }, 1100);
        } else {
          patzer++;
          q(".kz-tasten").classList.add("nein");
          melde(
            el,
            patzer > 1
              ? `Gesucht ist <b>${L[i].tasten.replace(/\+/g, " + ")}</b>. Merkhilfe: ${L[i].merk}.`
              : `${t.replace(/\+/g, " + ")} ist etwas anderes: ${L.find(x => x.tasten == t)?.was || "nicht gesucht"}.`,
            "falsch",
          );
        }
      };
      q(".kz-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (b) pruefe(b.dataset.t);
      };
      const taste = e => {
        if (!el.isConnected) return document.removeEventListener("keydown", taste, true);
        if (el.closest(".folie").hidden || !(e.ctrlKey || e.metaKey) || e.altKey) return;
        if (e.target.closest?.("input,textarea")) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.repeat || HALTEN.includes(e.key)) return;
        const k = NAMEN[e.key] || e.key.toUpperCase();
        pruefe(["Strg", e.shiftKey ? "Umschalt" : "", k].filter(Boolean).join("+"));
      };
      document.addEventListener("keydown", taste, true);
      zeig();
    },
  });

  /* ---------- Markieren ---------- */
  neu("markieren", {
    titel: "Markieren",
    bau(el, d, gut) {
      let n = 0;
      let fehl = 0;
      el.innerHTML = `<div class="mk"><p class="mk-auftrag"></p><div class="mk-text" contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true" aria-label="Text zum Markieren">${d.text.map(t => `<p>${t}</p>`).join("")}</div><p class="satz" role="status">Markiere mit der Maus oder mit Umschalt und den Pfeiltasten.</p></div>`;
      const feld = el.querySelector(".mk-text");
      const glatt = t => t.replace(/\s+/g, " ").trim();
      const alles = glatt(d.text.join(" "));
      const zeig = () => {
        el.querySelector(".mk-auftrag").innerHTML =
          `${punkte(d.aufgaben.length, n)} ${n < d.aufgaben.length ? d.aufgaben[n][0] : "Alles richtig markiert!"}`;
      };
      const pruefe = () => {
        if (n >= d.aufgaben.length) return;
        const S = getSelection();
        if (!S.rangeCount || !feld.contains(S.anchorNode) || S.isCollapsed) return;
        const t = glatt(S.toString());
        const [, soll, tipp] = d.aufgaben[n];
        if (t == (soll == "*" ? alles : glatt(soll))) {
          n++;
          fehl = 0;
          zeig();
          if (n == d.aufgaben.length) {
            melde(
              el,
              "Doppelklick, Dreifachklick, Umschalttaste und Strg + A: Mehr brauchst du nicht.",
              "gut",
            );
            gut();
          } else melde(el, "Genau! Und jetzt das Nächste.", "gut");
          return;
        }
        if (++fehl > 1) melde(el, `Noch nicht ganz. Tipp: ${tipp}.`, "falsch");
        else
          melde(
            el,
            t.length > (soll == "*" ? alles : soll).length
              ? "Das ist zu viel."
              : "Das passt noch nicht genau.",
            "falsch",
          );
      };
      // Der Text lässt sich markieren, aber nicht ändern
      ["beforeinput", "paste", "drop", "dragstart", "cut"].forEach(x =>
        feld.addEventListener(x, e => e.preventDefault()),
      );
      let uhr = 0;
      const spaeter = () => {
        clearTimeout(uhr);
        uhr = setTimeout(pruefe, 650);
      };
      feld.addEventListener("mouseup", spaeter);
      feld.addEventListener("touchend", spaeter);
      feld.addEventListener("keyup", spaeter);
      feld.addEventListener("keydown", e => e.stopPropagation());
      zeig();
    },
  });

  /* ---------- Zeichenlabor ---------- */
  const FARBEN = { Schwarz: "#17212b", Rot: "#860a05", Grün: "#3aa01e", Blau: "#1d7ca1" };
  const SCHNITT = ["normal", "fett", "kursiv", "fett und kursiv"];
  neu("zeichenlabor", {
    titel: "Zeichenlabor",
    bau(el, d, gut) {
      let n = 0;
      let W;
      let warte = false; // kurze Pause, bis die nächste Karte kommt
      const GROSS = [12, 20, 28, 36, 48, 60];
      const start = () => (W = { schrift: "Calibri", groesse: 20, farbe: "Schwarz", schnitt: "normal" });
      const knoepfe = (k, liste, zeig = x => x) =>
        `<div role="group" aria-label="${k}">${liste.map(x => `<button type="button" data-k="${k}" data-w="${x}">${zeig(x)}</button>`).join("")}</div>`;
      el.innerHTML = `<div class="zl"><div class="zl-karte"></div><div class="zl-blatt"><span></span></div><div class="zl-werte"><b>Schriftart</b>${knoepfe("schrift", ["Calibri", "Georgia"], x => `<span class="s-${x.toLowerCase()}">${x}</span>`)}<b>Schriftgröße</b>${knoepfe("groesse", GROSS)}<b>Schriftfarbe</b>${knoepfe("farbe", Object.keys(FARBEN), x => `<i style="background:${FARBEN[x]}"></i>${x}`)}<b>Schriftschnitt</b>${knoepfe("schnitt", SCHNITT)}</div><p class="satz" role="status"></p></div>`;
      const ATT = {
        schrift: "Schriftart",
        groesse: "Schriftgröße",
        farbe: "Schriftfarbe",
        schnitt: "Schriftschnitt",
      };
      const zeig = () => {
        const k = d.karten[n];
        const s = el.querySelector(".zl-blatt span");
        s.textContent = k.wort;
        s.className = "s-" + W.schrift.toLowerCase();
        s.style.cssText = `font-size:${W.groesse}px;color:${FARBEN[W.farbe]};font-weight:${/fett/.test(W.schnitt) ? 700 : 400};font-style:${/kursiv/.test(W.schnitt) ? "italic" : "normal"}`;
        el.querySelector(".zl-karte").innerHTML = `<h4>Zeichen in „${k.wort}“</h4><dl>${Object.entries(ATT)
          .map(
            ([a, name]) =>
              `<div class="${W[a] == k[a] ? "ja" : ""}"><dt>${name}</dt><dd>${k[a]}${a == "groesse" ? " Punkt" : ""}</dd></div>`,
          )
          .join("")}</dl>${punkte(d.karten.length, n)}`;
        el.querySelectorAll("button").forEach(b =>
          b.setAttribute("aria-pressed", String(W[b.dataset.k]) == b.dataset.w),
        );
      };
      el.onclick = e => {
        const b = e.target.closest("[data-k]");
        if (!b || warte || n >= d.karten.length) return;
        W[b.dataset.k] = b.dataset.k == "groesse" ? +b.dataset.w : b.dataset.w;
        const k = d.karten[n];
        const offen = Object.keys(ATT).filter(a => W[a] != k[a]);
        if (offen.length) {
          zeig();
          return melde(
            el,
            `Noch ${offen.length == 1 ? "ein Wert" : offen.length + " Werte"}: ${offen.map(a => ATT[a]).join(", ")}`,
          );
        }
        zeig();
        if (n == d.karten.length - 1) {
          n = d.karten.length;
          el.querySelector(".w13-stand").outerHTML = punkte(n, n);
          melde(
            el,
            "Alle Karten geschafft. Der Text blieb immer gleich, nur die Werte haben sich geändert.",
            "gut",
          );
          return gut();
        }
        melde(el, "Passt! Weiter mit der nächsten Karte.", "gut");
        warte = true;
        setTimeout(() => {
          warte = false;
          if (!el.isConnected) return;
          n++;
          start();
          zeig();
          melde(el, "Stell die vier Werte ein.");
        }, 1300);
      };
      start();
      zeig();
      melde(el, "Stell die vier Werte ein.");
    },
  });

  /* ---------- Absatzlabor ---------- */
  const TEXT = [
    "Beim Bazar gibt es viel zu sehen.",
    "Die 5. Klassen verkaufen Sterne, Kerzen und Karten. Alles ist selbst gemacht, und kein Stück gleicht dem anderen.",
    "Die SMV backt Waffeln.",
  ];
  neu("absatzlabor", {
    titel: "Absatzlabor",
    bau(el, d, gut) {
      let n = 0;
      let W;
      let warte = false;
      const start = () => (W = { ausrichtung: "links", abstand: 0, zeile: 1, einzug: 0 });
      const A = {
        ausrichtung: [
          "Ausrichtung",
          ["links", "mitte", "rechts", "block"],
          { links: "links", mitte: "zentriert", rechts: "rechts", block: "Blocksatz" },
        ],
        abstand: ["Abstand nach", [0, 12, 24], { 0: "0 Pt.", 12: "12 Pt.", 24: "24 Pt." }],
        zeile: ["Zeilenabstand", [1, 1.5, 2], { 1: "1,0", 1.5: "1,5", 2: "2,0" }],
        einzug: ["Einzug links", [0, 1], { 0: "0 cm", 1: "1 cm" }],
      };
      const seite = w =>
        `<div class="al-seite"><p>${TEXT[0]}</p><p class="ich" style="text-align:${{ links: "left", mitte: "center", rechts: "right", block: "justify" }[w.ausrichtung]};line-height:${1.2 * w.zeile};margin-bottom:${w.abstand * 0.8}px;padding-left:${w.einzug * 24}px">${TEXT[1]}</p><p>${TEXT[2]}</p></div>`;
      el.innerHTML = `<div class="al"><figure><figcaption>Vorlage</figcaption><div class="al-soll"></div></figure><figure><figcaption>Dein Absatz</figcaption><div class="al-ist"></div></figure><div class="al-werte">${Object.entries(
        A,
      )
        .map(
          ([k, [name, werte, zeig]]) =>
            `<b>${name}</b><div role="group" aria-label="${name}">${werte.map(w => `<button type="button" data-k="${k}" data-w="${w}">${zeig[w]}</button>`).join("")}</div>`,
        )
        .join("")}<p class="al-stand"></p></div><p class="satz" role="status"></p></div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        q(".al-soll").innerHTML = seite(d.karten[Math.min(n, d.karten.length - 1)]);
        q(".al-ist").innerHTML = seite(W);
        q(".al-stand").innerHTML = punkte(d.karten.length, n);
        el.querySelectorAll("button").forEach(b =>
          b.setAttribute("aria-pressed", String(W[b.dataset.k]) == b.dataset.w),
        );
      };
      el.onclick = e => {
        const b = e.target.closest("[data-k]");
        if (!b || warte || n >= d.karten.length) return;
        const k = b.dataset.k;
        W[k] = k == "ausrichtung" ? b.dataset.w : +b.dataset.w;
        const S = d.karten[n];
        const offen = Object.keys(A).filter(a => W[a] != S[a]);
        zeig();
        if (offen.length) return melde(el, `${Object.keys(A).length - offen.length} von 4 Werten stimmen.`);
        if (n == d.karten.length - 1) {
          n++;
          zeig();
          melde(el, "Alle vier Vorlagen nachgebaut!", "gut");
          return gut();
        }
        melde(el, "Beide Seiten sind gleich. Weiter geht es mit der nächsten Vorlage.", "gut");
        warte = true;
        setTimeout(() => {
          warte = false;
          if (!el.isConnected) return;
          n++;
          start();
          zeig();
        }, 1400);
      };
      start();
      zeig();
      melde(el, "Vergleiche den mittleren Absatz mit der Vorlage.");
    },
  });

  /* ---------- Geschütztes Leerzeichen ---------- */
  neu("schutz", {
    titel: "Das geschützte Leerzeichen",
    bau(el, d, gut) {
      // ° im Text steht für die Stellen, die zusammenbleiben sollen
      const T = d.text.split(/(°)/);
      const alle = T.filter(t => t == "°").length;
      let nr = 0;
      el.innerHTML = `<div class="gs"><div class="gs-blatt"><p>${T.map(t => (t == "°" ? `<button type="button" data-i="${nr++}" aria-pressed="false" aria-label="Leerzeichen schützen"> </button>` : t)).join("")}</p></div><label class="gs-breite">Breite der Zeile<input type="range" min="0" max="100" value="100"></label><p class="satz" role="status"></p></div>`;
      const blatt = el.querySelector(".gs-blatt");
      const regler = el.querySelector("input");
      const K = [...el.querySelectorAll("button")];
      let gesehen = false;
      let fertig = false;
      const pruefe = () => {
        blatt.style.width = `${44 + (56 * regler.value) / 100}%`;
        // Ein Teil ist zerrissen, wenn davor und danach auf verschiedener Höhe steht
        let kaputt = 0;
        K.forEach(k => {
          const frei = k.getAttribute("aria-pressed") != "true";
          const r = document.createRange();
          const vor = k.previousSibling;
          const nach = k.nextSibling;
          r.setStart(vor, vor.length - 1);
          r.setEnd(vor, vor.length);
          const a = r.getBoundingClientRect().bottom;
          r.setStart(nach, 0);
          r.setEnd(nach, 1);
          const b = r.getBoundingClientRect().bottom;
          const riss = frei && Math.abs(a - b) > 6;
          k.classList.toggle("riss", riss);
          kaputt += riss;
        });
        if (kaputt) gesehen = true;
        const n = K.filter(k => k.getAttribute("aria-pressed") == "true").length;
        if (n == alle) {
          if (!fertig) {
            fertig = true;
            melde(
              el,
              "Alle vier Stellen sind geschützt. Schieb den Regler: Jetzt reißt nichts mehr auseinander.",
              "gut",
            );
            gut();
          }
          return;
        }
        fertig = false;
        melde(
          el,
          kaputt
            ? `<b>${kaputt == 1 ? "Eine Stelle ist" : kaputt + " Stellen sind"} zerrissen.</b> Klicke auf die roten Lücken.`
            : gesehen
              ? `${n} von ${alle} Stellen sind geschützt. Schieb den Regler weiter und such die nächste.`
              : "Schieb den Regler nach links. Was gehört zusammen und wird trotzdem getrennt?",
          kaputt ? "falsch" : "",
        );
      };
      K.forEach(
        k =>
          (k.onclick = () => {
            const an = k.getAttribute("aria-pressed") != "true";
            k.setAttribute("aria-pressed", an);
            k.textContent = an ? "\u00a0" : " ";
            pruefe();
          }),
      );
      regler.oninput = pruefe;
      addEventListener("folie", () => el.isConnected && !el.closest(".folie").hidden && pruefe());
      setTimeout(pruefe);
    },
  });

  /* ---------- Tabelle einfügen, Zeile, Spalte und Zelle finden ---------- */
  neu("tabellenlabor", {
    titel: "Tabellenlabor",
    bau(el, d, gut) {
      let n = 0;
      const zeig = () => {
        const a = d.aufgaben[n];
        const kopf = `<p class="tl-auftrag">${punkte(d.aufgaben.length, n)} `;
        if (!a) {
          el.innerHTML = `${kopf}Alles gefunden!</p>${tabelle()}<p class="satz gut">Zeilen zählt man von oben nach unten, Spalten von links nach rechts.</p>`;
          return gut();
        }
        if (a.gitter) {
          const [s, z] = a.gitter;
          el.innerHTML = `${kopf}Füge eine Tabelle mit <b>${s} Spalten</b> und <b>${z} Zeilen</b> ein.</p><div class="tl-gitter"><p>Tabelle einfügen</p><div role="group">${Array.from({ length: 48 }, (_, i) => `<button type="button" data-s="${(i % 8) + 1}" data-z="${Math.floor(i / 8) + 1}" aria-label="${(i % 8) + 1} Spalten, ${Math.floor(i / 8) + 1} Zeilen"></button>`).join("")}</div></div><p class="satz" role="status">Fahr mit der Maus über die Kästchen. In Word steht die Größe darüber.</p>`;
          const K = [...el.querySelectorAll(".tl-gitter button")];
          const male = (s, z) => {
            K.forEach(k => k.classList.toggle("an", k.dataset.s <= s && k.dataset.z <= z));
            el.querySelector(".tl-gitter p").textContent = s ? `${s}x${z}-Tabelle` : "Tabelle einfügen";
          };
          K.forEach(k => {
            k.onmouseenter = k.onfocus = () => male(+k.dataset.s, +k.dataset.z);
            k.onclick = () => {
              const [x, y] = [+k.dataset.s, +k.dataset.z];
              male(x, y);
              if (x == s && y == z)
                return richtig("Passt! Die erste Zahl sind die Spalten, die zweite die Zeilen.");
              melde(
                el,
                x == z && y == s
                  ? "Vertauscht: Spalten gehen nach unten, Zeilen gehen nach rechts."
                  : `Das wären ${x} ${x == 1 ? "Spalte" : "Spalten"} und ${y} ${y == 1 ? "Zeile" : "Zeilen"}.`,
                "falsch",
              );
            };
          });
          el.querySelector(".tl-gitter").onmouseleave = () => male(0, 0);
          return;
        }
        const wo =
          a.klick == "zelle"
            ? `die Zelle in <b>Zeile ${a.zeile}, Spalte ${a.spalte}</b>`
            : a.klick == "zeile"
              ? `die <b>${a.zeile}. Zeile</b>`
              : `die <b>${a.spalte}. Spalte</b>`;
        el.innerHTML = `${kopf}Klicke ${a.klick == "zelle" ? "auf" : "in"} ${wo}.</p>${tabelle(a.klick)}<p class="satz" role="status">${a.klick == "zelle" ? "Zähle auch die Kopfzeile mit." : "Ein Klick auf irgendein Feld darin genügt."}</p>`;
        const Z = [...el.querySelectorAll("[data-z]")];
        const treffer = (k, x) =>
          a.klick == "zelle"
            ? k == x
            : a.klick == "zeile"
              ? k.dataset.z == x.dataset.z
              : k.dataset.s == x.dataset.s;
        Z.forEach(x => {
          x.onmouseenter = () => Z.forEach(k => k.classList.toggle("ueber", treffer(k, x)));
          x.onclick = () => {
            const ja = (!a.zeile || +x.dataset.z == a.zeile) && (!a.spalte || +x.dataset.s == a.spalte);
            Z.forEach(k => k.classList.toggle("wahl", treffer(k, x)));
            if (ja) return richtig("Richtig!");
            melde(el, `Das ist Zeile ${x.dataset.z}, Spalte ${x.dataset.s}.`, "falsch");
          };
        });
      };
      const tabelle = () => {
        const R = [d.kopf, ...d.zeilen];
        return `<table class="tl-tabelle"><tbody>${R.map((z, i) => `<tr>${z.map((c, j) => `<td><button type="button" data-z="${i + 1}" data-s="${j + 1}"${i ? "" : ' class="kopf"'}>${c}</button></td>`).join("")}</tr>`).join("")}</tbody></table>`;
      };
      let warte = false;
      const richtig = t => {
        if (warte) return;
        warte = true;
        melde(el, t, "gut");
        setTimeout(() => {
          warte = false;
          if (!el.isConnected) return;
          n++;
          zeig();
          dispatchEvent(new Event("resize"));
        }, 1200);
      };
      zeig();
    },
  });

  /* ---------- Zellen verbinden ---------- */
  neu("zellen", {
    titel: "Zellen verbinden",
    bau(el, d, gut) {
      let n = 0;
      let V = []; // verbundene Bereiche [Zeile von, Spalte von, Zeile bis, Spalte bis]
      let von = null;
      let bis = null;
      let warte = false;
      const gleich = (a, b) => a.join() == b.join();
      // Tabelle zeichnen: Jeder verbundene Bereich ist eine einzige Zelle
      const male = (r, B, knopf) => {
        const wahl = von && bis ? bereich(von, bis) : null;
        let t = "";
        for (let z = 1; z <= r.zeilen; z++) {
          for (let s = 1; s <= r.spalten; s++) {
            const b = B.find(b => z >= b[0] && z <= b[2] && s >= b[1] && s <= b[3]);
            if (b && (b[0] != z || b[1] != s)) continue;
            const [zz, ss] = b ? [b[2], b[3]] : [z, s];
            const an = knopf && wahl && z >= wahl[0] && zz <= wahl[2] && s >= wahl[1] && ss <= wahl[3];
            const wo = `style="grid-area:${z}/${s}/${zz + 1}/${ss + 1}"`;
            t += knopf
              ? `<button type="button" ${wo} data-z="${z}" data-s="${s}" class="${an ? "an" : ""}${b ? " eins" : ""}" aria-label="Zeile ${z}, Spalte ${s}${b ? ", verbunden" : ""}"></button>`
              : `<i ${wo} class="${b ? "eins" : ""}"></i>`;
          }
        }
        return `<div class="zv-tab" style="grid-template-columns:repeat(${r.spalten},1fr);grid-template-rows:repeat(${r.zeilen},1fr)">${t}</div>`;
      };
      // Rechteck aus zwei Zellen, verbundene Zellen kommen ganz hinein
      const bereich = (a, b) => {
        let R = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
        for (let i = 0; i < 4; i++)
          V.forEach(v => {
            if (v[0] <= R[2] && v[2] >= R[0] && v[1] <= R[3] && v[3] >= R[1])
              R = [Math.min(R[0], v[0]), Math.min(R[1], v[1]), Math.max(R[2], v[2]), Math.max(R[3], v[3])];
          });
        return R;
      };
      el.innerHTML = `<div class="zv"><figure><figcaption>Vorlage</figcaption><div class="zv-soll"></div></figure><figure><figcaption>Deine Tabelle</figcaption><div class="zv-ist"></div></figure><div class="zv-knoepfe"><button type="button" class="ver">Zellen verbinden</button><button type="button" class="hell weg">Zellen teilen</button><span></span></div><p class="satz" role="status"></p></div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        const r = d.runden[Math.min(n, d.runden.length - 1)];
        q(".zv-soll").innerHTML = male(r, r.ziel);
        q(".zv-ist").innerHTML = male(r, V, true);
        q(".zv-knoepfe span").innerHTML = punkte(d.runden.length, n);
        const w = von && bis && bereich(von, bis);
        q(".ver").disabled = !w || gleich(w.slice(0, 2), w.slice(2)) || V.some(v => gleich(v, w));
        q(".weg").disabled = !w || !V.some(v => gleich(v, w));
        q(".zv-ist")
          .querySelectorAll("button")
          .forEach(
            b =>
              (b.onclick = () => {
                if (warte) return;
                const p = [+b.dataset.z, +b.dataset.s];
                // Erster Klick setzt den Anfang, der zweite das Ende
                if (!von || !gleich(von, bis)) von = bis = p;
                else bis = p;
                zeig();
              }),
          );
      };
      const pruefe = () => {
        const Z = d.runden[n].ziel;
        if (V.length == Z.length && Z.every(z => V.some(v => gleich(v, z)))) {
          n++;
          if (n == d.runden.length) {
            zeig();
            melde(el, "Alle drei Tabellen stimmen. In Word geht es genauso.", "gut");
            return gut();
          }
          melde(el, "Stimmt! Weiter geht es mit der nächsten Vorlage.", "gut");
          warte = true;
          return setTimeout(() => {
            warte = false;
            if (!el.isConnected) return;
            V = [];
            von = bis = null;
            zeig();
          }, 1200);
        }
        const falsch = V.find(v => !Z.some(z => gleich(v, z)));
        melde(
          el,
          falsch
            ? "Eine verbundene Zelle passt nicht zur Vorlage. Klicke sie an und teile sie wieder."
            : `Gut. Es ${Z.length - V.length == 1 ? "fehlt noch eine Stelle" : `fehlen noch ${Z.length - V.length} Stellen`}.`,
          falsch ? "falsch" : "",
        );
      };
      q(".ver").onclick = () => {
        const w = bereich(von, bis);
        V = V.filter(v => !(v[0] >= w[0] && v[2] <= w[2] && v[1] >= w[1] && v[3] <= w[3]));
        V.push(w);
        von = bis = null;
        zeig();
        pruefe();
      };
      q(".weg").onclick = () => {
        const w = bereich(von, bis);
        V = V.filter(v => !gleich(v, w));
        von = bis = null;
        zeig();
        pruefe();
      };
      zeig();
      melde(el, "Welche Zellen sind in der Vorlage zu einer verbunden?");
    },
  });

  /* ---------- Textumbruch ---------- */
  const UMBRUCH = {
    zeile: "Mit Text in Zeile",
    quadrat: "Quadrat",
    obenunten: "Oben und unten",
    hinter: "Hinter den Text",
    vor: "Vor den Text",
  };
  neu("textumbruch", {
    titel: "Textumbruch",
    bau(el, d, gut) {
      let jetzt = "zeile";
      let n = -1; // -1: erst alle ausprobieren
      const war = new Set(["zeile"]);
      const t =
        "Beim Sommerfest steht auf der Wiese eine Torwand. Sie hat zwei Löcher, eines oben und eines unten. ";
      const u =
        "Wer mitmachen will, stellt sich in die Schlange. Jeder hat sechs Schüsse, drei auf jedes Loch. Ab zwei Treffern gibt es einen Preis. Die Klasse 7c zählt genau mit und feuert alle an. Am Ende des Tages wird bekannt gegeben, wer am besten getroffen hat. Letztes Jahr war es eine Lehrerin.";
      el.innerHTML = `<div class="tu"><div class="tu-seite"></div><div class="tu-wahl"><p class="tu-fall"></p><div role="group" aria-label="Textumbruch">${Object.entries(
        UMBRUCH,
      )
        .map(([k, name]) => `<button type="button" data-u="${k}"><i class="u-${k}"></i>${name}</button>`)
        .join("")}</div><p class="satz" role="status"></p></div></div>`;
      const q = s => el.querySelector(s);
      const bild = `<img src="${d.bild}" alt="">`;
      const zeig = () => {
        q(".tu-seite").className = "tu-seite u-" + jetzt;
        q(".tu-seite").innerHTML =
          `<p>${jetzt == "obenunten" ? `${t}</p>${bild}<p>${u}` : jetzt == "zeile" ? `${t}${bild}${u}` : `${bild}${t}${u}`}</p>`;
        el.querySelectorAll("[data-u]").forEach(b => b.setAttribute("aria-pressed", b.dataset.u == jetzt));
        q(".tu-fall").innerHTML =
          n < 0
            ? `Probiere alle fünf aus. ${punkte(5, war.size)}`
            : n < d.faelle.length
              ? `<b>Fall ${n + 1} von ${d.faelle.length}:</b> ${d.faelle[n][0]}`
              : "Alle Fälle gelöst!";
      };
      el.onclick = e => {
        const b = e.target.closest("[data-u]");
        if (!b) return;
        jetzt = b.dataset.u;
        if (n < 0) {
          war.add(jetzt);
          if (war.size == 5) {
            n = 0;
            melde(el, "Du kennst jetzt alle. Welcher Umbruch passt?");
          } else melde(el, "");
          return zeig();
        }
        const f = d.faelle[n];
        if (!f) return zeig();
        if (jetzt == f[1]) {
          n++;
          melde(el, f[2], "gut");
          if (n == d.faelle.length) gut();
        } else melde(el, "Schau auf die Seite links: Macht der Text, was er soll?", "falsch");
        zeig();
      };
      zeig();
      melde(el, "Achte darauf, was der Text macht, wenn du den Umbruch änderst.");
    },
  });

  /* ---------- Ebenen ---------- */
  const FORM = {
    wiese: ["Wiese", '<path d="M10 150Q160 96 310 150V213H10Z" fill="#a9d977"/>'],
    buehne: [
      "Bühne",
      '<path d="M50 90H270V190H50Z" fill="#c98a4b"/><path d="M50 170H270V190H50Z" fill="#8a5a35"/>',
    ],
    vorhang: [
      "Vorhang",
      '<path d="M62 76H258V114Q242 130 226 114T193 114T160 114T127 114T94 114T62 114Z" fill="#d8342a"/><path d="M94 90V112M127 90V112M160 90V112M193 90V112M226 90V112" stroke-width="3"/><path d="M62 74H258V86H62Z" fill="#a5140d"/>',
    ],
    stern: ["Stern", '<path d="M160 88l13 27 30 4-22 21 5 29-26-14-26 14 5-29-22-21 30-4z" fill="#ffd21f"/>'],
    mikro: [
      "Mikrofon",
      '<path d="M157 122h6v62h-6zM140 184h40v8h-40z" fill="#5a666c"/><rect x="147" y="90" width="26" height="38" rx="13" fill="#e9edef"/><path d="M147 110h26"/>',
    ],
  };
  neu("ebenen", {
    titel: "Ebenen",
    bau(el, d, gut) {
      let n = 0;
      let S; // Reihenfolge von hinten nach vorne
      let wahl;
      let warte = false;
      const bild = F =>
        `<svg viewBox="0 0 320 225" aria-hidden="true"><rect width="320" height="225" fill="#cfeefc"/><g stroke="#11181b" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${F.map(f => FORM[f][1]).join("")}</g></svg>`;
      el.innerHTML = `<div class="eb"><figure><figcaption>Vorlage</figcaption><div class="eb-soll"></div></figure><figure><figcaption>Deine Zeichnung</figcaption><div class="eb-ist"></div></figure><div class="eb-stapel"><p>Vorne</p><ol></ol><p>Hinten</p></div><div class="eb-knoepfe"><button type="button" data-t="1">Ebene nach vorne</button><button type="button" data-t="-1">Ebene nach hinten</button><button type="button" class="hell" data-t="9">In den Vordergrund</button><button type="button" class="hell" data-t="-9">In den Hintergrund</button><span></span></div><p class="satz" role="status"></p></div>`;
      const q = s => el.querySelector(s);
      const start = () => {
        S = [...d.runden[n].start];
        wahl = S[0];
      };
      const zeig = () => {
        q(".eb-soll").innerHTML = bild(d.runden[Math.min(n, d.runden.length - 1)].formen);
        q(".eb-ist").innerHTML = bild(S);
        q(".eb-knoepfe span").innerHTML = punkte(d.runden.length, n);
        q(".eb-stapel ol").innerHTML = [...S]
          .reverse()
          .map(
            f =>
              `<li><button type="button" data-f="${f}" aria-pressed="${f == wahl}">${FORM[f][0]}</button></li>`,
          )
          .join("");
      };
      el.onclick = e => {
        const f = e.target.closest("[data-f]");
        const t = e.target.closest("[data-t]");
        if (warte || n >= d.runden.length) return;
        if (f) {
          wahl = f.dataset.f;
          return zeig();
        }
        if (!t) return;
        const i = S.indexOf(wahl);
        const ziel = Math.min(S.length - 1, Math.max(0, i + +t.dataset.t));
        S.splice(i, 1);
        S.splice(ziel, 0, wahl);
        zeig();
        if (S.join() != d.runden[n].formen.join())
          return melde(
            el,
            `${FORM[wahl][0]} liegt jetzt ${ziel == S.length - 1 ? "ganz vorne" : ziel ? "in der Mitte" : "ganz hinten"}.`,
          );
        n++;
        if (n == d.runden.length) {
          zeig();
          melde(el, "Alle Bilder stimmen. In Word heißen die Befehle genauso.", "gut");
          return gut();
        }
        melde(el, "Stimmt genau! Weiter geht es mit der nächsten Vorlage.", "gut");
        warte = true;
        setTimeout(() => {
          warte = false;
          if (!el.isConnected) return;
          start();
          zeig();
        }, 1300);
      };
      start();
      zeig();
      melde(el, "Wähle rechts eine Form aus und verschieb sie nach vorne oder nach hinten.");
    },
  });

  /* ---------- Kopf- und Fußzeile ---------- */
  neu("kopfzeile", {
    titel: "Kopf- und Fußzeile",
    bau(el, d, gut) {
      const Z = [
        ["kopf", `Schreib in die Kopfzeile: <b>${d.kopf}</b>`],
        ["zahl", "Schalte die <b>Seitenzahl</b> ein."],
        ["erste", "Auf der Titelseite stört das. Schalte <b>Erste Seite anders</b> ein."],
      ];
      el.innerHTML = `<div class="kf"><div class="kf-seiten">${d.seiten.map((t, i) => `<div class="kf-seite"><p class="kf-kopf"></p><div class="${i ? "" : "titel"}"><b>${t}</b>${i ? "<i></i><i></i><i></i><i></i>" : "<em></em>"}</div><p class="kf-fuss"></p></div>`).join("")}</div><div class="kf-werte"><label>Kopfzeile <input type="text" maxlength="28" autocomplete="off" spellcheck="false"></label><label><input type="checkbox" data-k="zahl"> Seitenzahl in der Fußzeile</label><label><input type="checkbox" data-k="erste"> Erste Seite anders</label></div><ol class="kf-liste">${Z.map(([, t]) => `<li>${t}</li>`).join("")}</ol><p class="satz" role="status">Schau beim Tippen auf die vier Seiten.</p></div>`;
      const q = s => el.querySelector(s);
      const feld = q("[type=text]");
      let fertig = false;
      const zeig = () => {
        const zahl = q("[data-k=zahl]").checked;
        const erste = q("[data-k=erste]").checked;
        el.querySelectorAll(".kf-seite").forEach((s, i) => {
          const ohne = erste && !i;
          s.querySelector(".kf-kopf").textContent = ohne ? "" : feld.value;
          s.querySelector(".kf-fuss").textContent = zahl && !ohne ? `Seite ${i + 1}` : "";
        });
        const kopf = feld.value.trim().toLowerCase() == d.kopf.toLowerCase();
        const W = [kopf, zahl, erste];
        el.querySelectorAll(".kf-liste li").forEach((l, i) => l.classList.toggle("ok", W[i]));
        if (W.every(Boolean)) {
          if (fertig) return;
          fertig = true;
          melde(el, "Einmal geschrieben, dreimal gedruckt. Und die Titelseite bleibt frei.", "gut");
          return gut();
        }
        if (kopf && !zahl) melde(el, "Du hast einmal getippt, und es steht auf allen vier Seiten.");
      };
      feld.oninput = zeig;
      feld.onkeydown = e => e.stopPropagation();
      el.querySelectorAll("[data-k]").forEach(k => (k.onchange = zeig));
      zeig();
    },
  });

  /* ---------- Drei-Sekunden-Test ---------- */
  neu("blicktest", {
    titel: "Drei-Sekunden-Test",
    bau(el, d, gut) {
      let n = 0;
      const E = [];
      d.plakate.forEach(p => (new Image().src = p[0]));
      const bereit = () => {
        el.innerHTML = `<div class="bt"><p>Plakat ${n + 1} von ${d.plakate.length}. Bereit? Schau genau hin, es geht schnell.</p><button type="button" class="los">Plakat zeigen</button></div>`;
        el.querySelector(".los").onclick = blick;
      };
      const blick = () => {
        el.innerHTML = `<div class="bt"><div class="bt-plakat"><img src="${d.plakate[n][0]}" alt="Plakat, das nach drei Sekunden verschwindet"><i></i></div></div>`;
        dispatchEvent(new Event("resize"));
        setTimeout(() => el.isConnected && frage(), 3000);
      };
      const frage = () => {
        const [, f, A] = d.plakate[n];
        const M = [...STUNDE.misch(A.slice(0, -1)), A[A.length - 1]];
        el.innerHTML = `<div class="bt"><p><b>${f}</b></p><div class="bt-wahl">${M.map(a => `<button type="button" class="hell" data-ja="${a[0] == "*" ? 1 : ""}">${a.replace("*", "")}</button>`).join("")}</div></div>`;
        el.querySelectorAll("[data-ja]").forEach(
          b =>
            (b.onclick = () => {
              E.push(!!b.dataset.ja);
              n++;
              if (n < d.plakate.length) bereit();
              else schluss();
              dispatchEvent(new Event("resize"));
            }),
        );
        dispatchEvent(new Event("resize"));
      };
      const schluss = () => {
        el.innerHTML = `<div class="bt"><div class="bt-beide">${d.plakate.map((p, i) => `<figure><img src="${p[0]}" alt="Plakat ${i + 1}"><figcaption class="${E[i] ? "ja" : "nein"}">${E[i] ? "gewusst" : "nicht gewusst"}</figcaption></figure>`).join("")}</div><p class="satz ${E[1] ? "gut" : ""}">${E[0] == E[1] ? (E[0] ? "Du hast gute Augen! Bei welchem ging es leichter?" : "Drei Sekunden sind kurz. Vergleiche jetzt in Ruhe: Wo hättest du den Termin schneller gefunden?") : E[1] ? "Beim zweiten Plakat ging es. Auf beiden stehen gleich viele Angaben. Den Unterschied macht das Layout." : "Beim ersten hattest du Glück. Vergleiche in Ruhe: Wo springt der Termin ins Auge?"}</p></div>`;
        dispatchEvent(new Event("resize"));
        gut();
      };
      bereit();
    },
  });

  /* ---------- Layoutlabor: fünf Schalter ---------- */
  const SCHALTER = [
    [
      "schrift",
      "Schriftarten",
      ["fünf verschiedene", "zwei, die zusammenpassen"],
      "Zwei Schriftarten wirken wie aus einem Guss.",
    ],
    [
      "rang",
      "Schriftgrößen",
      ["alles gleich groß", "Wichtiges viel größer"],
      "Das Auge landet zuerst beim Größten. Dort muss stehen, worum es geht und wann.",
    ],
    [
      "farbe",
      "Farben",
      ["möglichst bunt", "Schulblau und Schwarz"],
      "Eine kräftige Farbe fällt auf. Fünf kräftige Farben heben sich gegenseitig auf.",
    ],
    [
      "platz",
      "Abstände",
      ["überall gleich", "Zusammengehöriges beisammen"],
      "Tag, Uhrzeit und Ort bilden jetzt eine Gruppe. Man findet sie mit einem Blick.",
    ],
    [
      "linie",
      "Ausrichtung",
      ["jede Zeile anders", "alle an einer Linie"],
      "Eine gemeinsame Kante gibt Ruhe.",
    ],
  ];
  neu("layoutlabor", {
    titel: "Layoutlabor",
    bau(el, d, gut) {
      const W = Object.fromEntries(SCHALTER.map(([k]) => [k, 0]));
      const war = new Set();
      el.innerHTML = `<div class="ll"><div class="ll-plakat"><p class="l1">Abschlussfest</p><p class="l2">der 10. Klassen</p><p class="l3">Freitag, 23. Juli</p><p class="l4">17:00 Uhr</p><p class="l5">Aula</p><p class="l6">Danach gibt es Sekt und Snacks im Pausenhof.</p></div><div class="ll-wahl">${SCHALTER.map(([k, name, [a, b]]) => `<b>${name}</b><div role="group" aria-label="${name}"><button type="button" data-k="${k}" data-w="0">${a}</button><button type="button" data-k="${k}" data-w="1">${b}</button></div>`).join("")}</div><p class="satz" role="status">Stell zuerst nur einen Schalter um und wieder zurück. Siehst du den Unterschied?</p></div>`;
      const p = el.querySelector(".ll-plakat");
      const zeig = () => {
        p.className = "ll-plakat " + SCHALTER.map(([k]) => (W[k] ? k : "ohne-" + k)).join(" ");
        el.querySelectorAll("[data-k]").forEach(b =>
          b.setAttribute("aria-pressed", W[b.dataset.k] == b.dataset.w),
        );
      };
      el.onclick = e => {
        const b = e.target.closest("[data-k]");
        if (!b) return;
        const k = b.dataset.k;
        W[k] = +b.dataset.w;
        zeig();
        const n = Object.values(W).filter(Boolean).length;
        if (W[k]) war.add(k);
        if (n == SCHALTER.length) {
          melde(
            el,
            "Dieselben Wörter, dieselbe Seite, eine ganz andere Wirkung. Genau so rettest du gleich das echte Plakat.",
            "gut",
          );
          return gut();
        }
        melde(
          el,
          W[k] ? SCHALTER.find(s => s[0] == k)[3] : "Zurück zum Durcheinander. Was hat dir besser gefallen?",
        );
      };
      zeig();
    },
  });

  /* ---------- 10-Minuten-Abschrift: Vorlage und Uhr ---------- */
  neu("abschrift", {
    titel: "10-Minuten-Abschrift",
    bau(el, d, gut) {
      const T = THEMEN[d.thema || "i13"].vorlagen[d.vorlage];
      const uhr = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
      let ende = 0;
      let takt = 0;
      let rest = d.minuten * 60;
      el.innerHTML = `<div class="ab"><div class="ab-leiste"><b class="ab-uhr">${uhr(rest)}</b><button type="button" class="ab-los">Uhr starten</button><button type="button" class="hell ab-hand">Schon fertig</button><p class="satz" role="status">Öffne in Word ein leeres Dokument, wähle die Schriftart <b>Consolas</b> und stell beide Fenster nebeneinander.</p></div><div class="ab-text"><h4>${T[0]}</h4>${T.slice(
        1,
      )
        .map(t => `<p>${t}</p>`)
        .join("")}</div></div>`;
      const q = s => el.querySelector(s);
      const halt = () => {
        clearInterval(takt);
        takt = 0;
      };
      const fertig = t => {
        halt();
        q(".ab-los").disabled = true;
        melde(el, t, "gut");
        gut();
      };
      q(".ab-los").onclick = () => {
        if (takt) {
          rest = (ende - Date.now()) / 1000;
          halt();
          q(".ab-los").textContent = "Weiter";
          return;
        }
        ende = Date.now() + rest * 1000;
        q(".ab-los").textContent = "Pause";
        melde(el, "Los geht’s! Tippe in Word, schau nur auf die Vorlage.");
        takt = setInterval(() => {
          if (!el.isConnected) return halt();
          rest = (ende - Date.now()) / 1000;
          q(".ab-uhr").textContent = uhr(Math.max(0, Math.ceil(rest)));
          q(".ab-uhr").classList.toggle("knapp", rest < 60);
          if (rest <= 0) fertig("Zehn Minuten sind um. Speichere mit Strg + S und blättere weiter.");
        }, 250);
      };
      q(".ab-hand").onclick = () =>
        fertig("Prima! Lies den Text noch einmal durch. Speichere dann und blättere weiter.");
    },
  });
}

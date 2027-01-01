/* Spiele für Modul 2.1.1 (Textverarbeitung I: Pola bleibt cool), zweiter Teil: Briefe, E-Mails, Bewerbung.
   Die übrigen Spiele und die gemeinsamen Helfer (POLASPIEL) stehen in werkzeuge-2-1-1.js.

   pola-brief      Brief nach DIN 5008. modus: "teile" legt die Teile an ihren Platz: teile: [{ ort, name, text, warum }]
                   modus: "zeilen" fragt nach den leeren Zeilen: luecken: [{ vor, nach, zahl, warum }]. brief: Zeilen dazwischen
   pola-ton        Zu kalt, genau richtig oder zu heiß? saetze: [[Satz, 0 bis 2, Grund], …]
   pola-wahl       Aus drei Möglichkeiten die beste wählen. art: "brief" baut daraus ein Anschreiben, "gespraech" ein Gespräch.
                   runden: [{ t, frage, wahl: [[Text, 0 bis 2, Reaktion], …] }], 2 ist die beste
   pola-post       E-Mails schreiben. ich, kontakte: { kürzel: [Name, Adresse] }, dateien: [[Name, Größe], …],
                   auftraege: [{ t, eingang: { von, betreff, text }, vorlage: { betreff, text }, an, cc, bcc, anhang,
                   betreff: [[Muster, Hinweis]], text: { woerter, muss: [[Muster, Hinweis]] }, antwort: { von, text } }]
                   Nichts davon wird verschickt oder gespeichert.

   In den Inhalten heißt der Schritt { art: "spiel", name: "pola-brief", daten: {...} }.
   Das Aussehen steht in css/pola-werkzeuge.css. */

/* ---------- Brief nach DIN 5008 ---------- */
POLASPIEL.neu("pola-brief", {
  titel: "Brief nach Plan",
  tipps: d => [
    d.modus == "zeilen"
      ? "Merk dir die Nummer <b>222 113</b>. So viele leere Zeilen stehen im Brief, von oben nach unten."
      : "Stell dir vor, der Brief steckt in einem Umschlag mit Fenster. Was muss man durch das Fenster sehen?",
  ],
  bau(el, d, gut, k) {
    d.modus == "zeilen" ? zeilen() : teile();

    function teile() {
      const T = d.teile;
      const offen = k.misch(T.map((_, i) => i));
      const da = new Set();
      let hand = null;
      let patzer = 0;
      el.innerHTML = `<div class="po-brief po-weit"><div class="po-din">${T.map((t, i) => `<button type="button" class="po-ort o-${t.ort}" data-o="${i}" aria-label="Platz ${i + 1} von oben"></button>`).join("")}<div class="po-umschlag" aria-hidden="true"><i></i></div></div><div class="po-stapelchen"><p class="po-hin">Klicke auf einen Teil und dann auf seinen Platz im Brief.</p><div class="po-kaertchen"></div></div></div>${k.fuss(T.length, "")}`;
      const q = s => el.querySelector(s);
      const zeig = () =>
        (q(".po-kaertchen").innerHTML = offen
          .map(
            i =>
              `<button type="button" data-i="${i}" aria-pressed="${hand == i}"><b>${T[i].name}</b><span>${T[i].text}</span></button>`,
          )
          .join(""));
      zeig();
      q(".po-kaertchen").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        hand = +b.dataset.i;
        zeig();
        k.melde(`„${T[hand].name}“: Wo gehört das hin?`);
      };
      q(".po-din").onclick = e => {
        const o = e.target.closest(".po-ort");
        if (!o || o.classList.contains("voll")) return;
        if (hand === null) return k.melde("Nimm zuerst rechts einen Teil.");
        const i = +o.dataset.o;
        if (T[i].ort != T[hand].ort) {
          patzer++;
          o.classList.remove("wackel");
          o.getBoundingClientRect();
          o.classList.add("wackel");
          return k.melde(T[hand].hilfe || "Dort gehört etwas anderes hin.", "nein");
        }
        o.classList.add("voll");
        o.innerHTML = T[hand].text;
        o.disabled = true;
        da.add(hand);
        offen.splice(offen.indexOf(hand), 1);
        k.stand(da.size);
        const t = T[hand];
        hand = null;
        zeig();
        if (da.size < T.length) return k.melde(`<b>${t.name}.</b> ${t.warum}`, "ja");
        q(".po-din").classList.add("fertig");
        q(".po-hin").outerHTML = POLASPIEL.ruf(
          "pola-jubelt",
          "Passt! Durch das Fenster sieht man genau die Anschrift und ganz klein darüber, wer geschrieben hat.",
        );
        k.melde(`${k.sterne(1 - patzer / (T.length * 1.3))} ${d.ende}`, "ja");
        gut();
      };
    }

    function zeilen() {
      const L = d.luecken;
      const W = L.map(() => 0);
      let n = 0;
      let patzer = 0;
      let zu = false;
      el.innerHTML = `<div class="po-zeilen po-weit"><div class="po-din lang"></div><div class="po-frager">${POLASPIEL.ruf("pola-schreibt", "")}<div class="sp-wahl" role="group" aria-label="Leere Zeilen">${[0, 1, 2, 3, 4].map(z => `<button type="button" data-z="${z}">${z}</button>`).join("")}</div><p class="po-merk" aria-label="Merkzahl"></p></div></div>${k.fuss(L.length, "")}`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        let nr = 11; // Das Anschriftfeld hat immer elf Zeilen
        const marke = i =>
          Array.from({ length: W[i] }, () => `<p class="po-leer"><small>${++nr}</small>¶</p>`).join("") ||
          (i == n ? '<p class="po-spalt"></p>' : "");
        q(".po-din").innerHTML =
          `<div class="po-feld11"><small>1–11</small>${d.anschrift}</div>` +
          L.map((l, i) => {
            const leer = `<div class="po-luecke${i == n ? " jetzt" : ""}">${marke(i)}</div>`;
            nr++;
            const text = `<p class="${l.art || ""}"><small>${nr}</small>${l.text}</p>`;
            nr += (l.zeilen || 1) - 1;
            return leer + text;
          }).join("");
        q(".po-merk").innerHTML = L.map(
          (l, i) => `<b class="${i < n ? "da" : ""}">${i < n ? l.zahl : "?"}</b>`,
        ).join("");
        if (L[n])
          POLASPIEL.sag(
            el,
            `Wie viele leere Zeilen stehen zwischen <b>${L[n].vor}</b> und <b>${L[n].nach}</b>?`,
            "pola-schreibt",
          );
      };
      zeig();
      k.melde("Ein Klick auf eine Zahl setzt so viele Absatzmarken ¶.");
      el.querySelector(".sp-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b || zu || n >= L.length) return;
        const z = +b.dataset.z;
        W[n] = z;
        zeig();
        if (z != L[n].zahl) {
          patzer++;
          return k.melde(
            z < L[n].zahl ? "Das klebt noch zu eng aufeinander." : "So viel Luft braucht es nicht.",
            "nein",
          );
        }
        zu = true;
        k.melde(L[n].warum, "ja");
        k.warte(900, () => {
          n++;
          zu = false;
          k.stand(n);
          zeig();
          if (n < L.length) return;
          POLASPIEL.sag(el, d.fertig, "pola-jubelt");
          k.melde(`${k.sterne(1 - patzer / 9)} ${d.ende}`, "ja");
          gut();
        });
      };
    }
  },
});

/* ---------- Der richtige Ton ---------- */
POLASPIEL.neu("pola-ton", {
  titel: "Der richtige Ton",
  tipps: () => [
    "Lies den Satz so, als würde ihn jemand zu dir sagen. Bist du beleidigt? Dann ist er zu kalt. Ist er dir peinlich? Dann ist er zu heiß.",
  ],
  bau(el, d, gut, k) {
    const TON = [
      ["Zu kalt", "unhöflich oder frech"],
      ["Genau richtig", "freundlich und klar"],
      ["Zu heiß", "übertrieben oder zu viel Gefühl"],
    ];
    const S = k.misch(d.saetze);
    let n = 0;
    let erst = 0;
    let falsch = false;
    el.innerHTML = `<div class="po-ton"><div class="po-skala2" data-t="1" aria-hidden="true"><i></i><b></b></div><div class="po-satz"><p></p></div><div class="sp-wahl" role="group" aria-label="Welcher Ton?">${TON.map(([t, u], i) => `<button type="button" data-t="${i}" class="t${i}">${t}<small>${u}</small></button>`).join("")}</div></div>${k.fuss(S.length, "")}`;
    const q = s => el.querySelector(s);
    const neu = () => {
      falsch = false;
      q(".po-skala2").dataset.t = "";
      q(".po-satz p").textContent = S[n][0];
      el.querySelectorAll(".sp-wahl button").forEach(b => {
        b.disabled = false;
        b.classList.remove("ja", "nein");
      });
      k.melde("Wie klingt das in einem Brief an eine Firma?");
    };
    el.querySelector(".sp-wahl").onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const t = +b.dataset.t;
      if (t != S[n][1]) {
        falsch = true;
        b.disabled = true;
        b.classList.add("nein");
        return k.melde(d.nein?.[t] || "Lies ihn noch einmal laut.", "nein");
      }
      q(".po-skala2").dataset.t = t;
      b.classList.add("ja");
      el.querySelectorAll(".sp-wahl button").forEach(x => (x.disabled = true));
      erst += !falsch;
      const grund = S[n][2];
      n++;
      k.stand(n);
      if (n == S.length) {
        k.melde(`${k.sterne(erst / n)} ${grund} ${d.ende}`, "ja");
        return gut();
      }
      k.melde(grund, "ja");
      k.weiter("Weiter", neu);
    };
    neu();
  },
});

/* ---------- Die beste Möglichkeit wählen ---------- */
POLASPIEL.neu("pola-wahl", {
  titel: "Was passt am besten?",
  tipps: d => [
    d.art == "brief"
      ? "Streich in Gedanken alles, was jeder schreiben könnte. Was bleibt übrig? Je mehr übrig bleibt, desto besser."
      : "Eine gute Antwort hat zwei Teile: eine klare Aussage und ein Beispiel, das sie beweist.",
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    const brief = d.art == "brief";
    let n = 0;
    let patzer = 0;
    el.innerHTML = `<div class="po-wahlen ${d.art} po-weit"><div class="po-vorn">${POLASPIEL.ruf("pola-denkt", "")}<p class="po-schritt"></p><div class="po-moeglich"></div></div><div class="po-ergebnis">${brief ? `<div class="po-anschreiben"><small>${d.kopf}</small></div>` : '<div class="po-chat"></div>'}</div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const blatt = q(brief ? ".po-anschreiben" : ".po-chat");
    const neu = () => {
      const r = R[n];
      POLASPIEL.sag(el, brief ? d.warten : r.frage, "pola-denkt");
      q(".po-schritt").innerHTML = brief ? `<b>${r.t}</b> ${r.frage}` : "Was antwortest du?";
      q(".po-moeglich").innerHTML = k
        .misch(r.wahl)
        .map(w => `<button type="button" data-i="${r.wahl.indexOf(w)}">${w[0]}</button>`)
        .join("");
      k.passt();
    };
    q(".po-moeglich").onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const r = R[n];
      const [text, wert, sagt] = r.wahl[b.dataset.i];
      POLASPIEL.sag(el, `„${sagt}“`, ["pola-streng", "pola-denkt", "pola-jubelt"][wert]);
      if (wert < 2) {
        patzer++;
        b.disabled = true;
        b.classList.add("nein");
        return k.melde(
          wert ? "Ganz gut, aber es geht noch besser." : "Das war nichts. Versuch eine andere.",
          "nein",
        );
      }
      b.classList.add("ja");
      q(".po-moeglich")
        .querySelectorAll("button")
        .forEach(x => (x.disabled = true));
      blatt.insertAdjacentHTML(
        "beforeend",
        brief ? `<p class="po-frisch">${text}</p>` : `<p class="sie">${r.frage}</p><p class="du">${text}</p>`,
      );
      blatt.scrollTop = blatt.scrollHeight;
      n++;
      k.stand(n);
      if (n == R.length) {
        if (brief && d.schluss)
          blatt.insertAdjacentHTML("beforeend", `<p class="po-frisch">${d.schluss}</p>`);
        k.melde(`${k.sterne(1 - patzer / (R.length * 1.6))} ${d.ende}`, "ja");
        return gut();
      }
      k.melde("Gute Wahl!", "ja");
      k.weiter("Weiter", neu);
    };
    neu();
    k.melde(d.los || "");
  },
});

/* ---------- Flossenpost: ein E-Mail-Programm zum Üben ---------- */
POLASPIEL.neu("pola-post", {
  titel: "Flossenpost",
  tipps: () => [
    "<b>An:</b> Diese Person soll etwas tun. <b>Cc:</b> Sie soll es nur wissen, und alle sehen das. <b>Bcc:</b> Sie bekommt es auch, aber niemand sieht ihre Adresse.",
    "Eine E-Mail an eine Firma beginnt wie ein Brief: Anrede mit Komma, leere Zeile, Text, leere Zeile, Gruß, Name.",
  ],
  bau(el, d, gut, k) {
    const esc = t =>
      String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const K = d.kontakte;
    const FELDER = { an: "An", cc: "Cc", bcc: "Bcc" };
    let n = 0;
    let patzer = 0;
    let M = null;
    const A = () => d.auftraege[n];
    el.innerHTML = `<div class="po-post po-weit"><div class="po-auftrag"></div><form class="po-mail" autocomplete="off"></form></div>${k.fuss(d.auftraege.length, "")}`;
    const q = s => el.querySelector(s);

    const zettel = (f, x) =>
      `<span class="po-chip" title="${esc(K[x][1])}">${esc(K[x][0])}<button type="button" data-weg="${f}" data-x="${x}" aria-label="${esc(K[x][0])} entfernen">×</button></span>`;
    function koepfe() {
      const schon = Object.keys(FELDER).flatMap(f => M[f]);
      Object.entries(FELDER).forEach(([f, t]) => {
        q(`[data-zeile="${f}"]`).innerHTML =
          `<b>${t}</b><div>${M[f].map(x => zettel(f, x)).join("")}<select data-dazu="${f}" aria-label="${t}: Adresse hinzufügen"><option value="">+ Adresse</option>${Object.entries(
            K,
          )
            .filter(([x]) => !schon.includes(x))
            .map(([x, [name]]) => `<option value="${x}">${esc(name)}</option>`)
            .join("")}</select></div>`;
      });
      q('[data-zeile="anhang"]').innerHTML =
        `<b>Anhang</b><div>${M.anhang.map(x => `<span class="po-chip datei">${esc(x)}<button type="button" data-weg="anhang" data-x="${esc(x)}" aria-label="${esc(x)} entfernen">×</button></span>`).join("")}<select data-dazu="anhang" aria-label="Datei anhängen"><option value="">+ Datei</option>${d.dateien
          .filter(([x]) => !M.anhang.includes(x))
          .map(([x, g]) => `<option value="${esc(x)}">${esc(x)} (${g})</option>`)
          .join("")}</select></div>`;
    }
    const post = (m, art = "") =>
      `<article class="po-brieflein ${art}"><p><b>${K[m.von][0]}</b><small>${K[m.von][1]}</small></p>${m.betreff ? `<h5>${m.betreff}</h5>` : ""}<div>${m.text}</div></article>`;

    function neu() {
      const a = A();
      M = { an: [], cc: [], bcc: [], anhang: [] };
      q(".po-auftrag").innerHTML =
        `<p class="po-was"><small>E-Mail ${n + 1} von ${d.auftraege.length}</small>${a.t}</p>${a.eingang ? post(a.eingang) : ""}`;
      q(".po-mail").innerHTML = `${Object.keys(FELDER)
        .map(f => `<div class="po-zeile" data-zeile="${f}"></div>`)
        .join(
          "",
        )}<label class="po-zeile"><b>Betreff</b><input type="text" name="betreff" maxlength="120" spellcheck="true"></label><div class="po-zeile" data-zeile="anhang"></div><textarea name="text" aria-label="Text der E-Mail" spellcheck="true"${a.vorlage?.text ? " readonly" : ""} placeholder="Schreib hier deine E-Mail."></textarea><div class="po-signatur">${d.signatur}</div><div class="po-senden"><button type="submit">Senden</button><span>Nur zur Übung. Hier wird nichts verschickt.</span></div>`;
      const f = q(".po-mail");
      if (a.vorlage) {
        f.betreff.value = a.vorlage.betreff || "";
        f.text.value = a.vorlage.text || "";
      }
      koepfe();
      k.melde(a.hinweis || "");
      k.passt();
    }

    const gleich = (a, b) => a.length == b.length && a.every(x => b.includes(x));
    const namen = L => L.map(x => K[x][0]).join(" und ");
    // Gibt den ersten Fehler zurück, sonst nichts
    function fehler() {
      const a = A();
      const f = q(".po-mail");
      if (!M.an.length && !a.nurBcc) return "An wen soll die E-Mail gehen? Füll das Feld „An“ aus.";
      for (const [feld, t] of Object.entries(FELDER)) {
        const soll = a[feld] || [];
        if (gleich(M[feld], soll)) continue;
        const zuviel = M[feld].find(x => !soll.includes(x));
        if (zuviel) return a.falsch?.[feld] || `${namen([zuviel])} gehört nicht ins Feld „${t}“.`;
        return a.fehlt?.[feld] || `Im Feld „${t}“ fehlt noch jemand.`;
      }
      const b = f.betreff.value.trim();
      if (!b) return "Ohne Betreff landet die E-Mail schnell im Papierkorb. Worum geht es?";
      if (b.length < 8) return "Der Betreff ist zu kurz. Man soll sofort wissen, worum es geht.";
      if (b == b.toUpperCase() || /!!/.test(b))
        return "Großbuchstaben und viele Ausrufezeichen wirken, als würdest du schreien.";
      for (const [r, rat] of a.betreff || []) if (!new RegExp(r, "i").test(b)) return rat;
      const soll = a.anhang || [];
      if (!gleich(M.anhang, soll)) {
        const zuviel = M.anhang.find(x => !soll.includes(x));
        return zuviel
          ? a.falsch?.anhang || `„${zuviel}“ ist die falsche Datei.`
          : "Der Anhang fehlt noch. Das passiert den Besten.";
      }
      if (a.vorlage?.text) return "";
      const t = f.text.value.replace(/\r/g, "").trim();
      const Z = t.split("\n").map(z => z.trim());
      if (!t) return "Deine E-Mail ist noch leer.";
      if (!/^(Sehr geehrte|Guten Tag|Liebe|Hallo)/.test(Z[0]))
        return "Beginne mit einer Anrede, zum Beispiel „Sehr geehrte Damen und Herren,“.";
      if (!/,$/.test(Z[0])) return "Nach der Anrede kommt ein Komma.";
      if (Z[1]) return "Lass nach der Anrede eine Zeile frei.";
      const gruss = Z.findIndex(z =>
        /^(Mit freundlichen Grüßen|Freundliche Grüße|Viele Grüße|Mit besten Grüßen|Beste Grüße)/i.test(z),
      );
      if (gruss < 0) return "Am Ende fehlt ein Gruß, zum Beispiel „Mit freundlichen Grüßen“.";
      if (!Z.slice(gruss + 1).some(Boolean)) return "Unter dem Gruß fehlt noch dein Name.";
      const mitte = Z.slice(1, gruss).join(" ").trim();
      const w = mitte.split(/\s+/).filter(Boolean).length;
      if (w < a.text.woerter)
        return `Zwischen Anrede und Gruß stehen erst ${w} Wörter. Schreib mindestens ${a.text.woerter}.`;
      for (const [r, rat] of a.text.muss || []) if (!new RegExp(r, "i").test(mitte)) return rat;
      if (/!!|\?\?/.test(t)) return "Ein Satzzeichen genügt. „!!!“ wirkt, als würdest du schreien.";
      return "";
    }

    const form = q(".po-mail");
    form.onchange = e => {
      const s = e.target.closest("[data-dazu]");
      if (!s || !s.value) return;
      M[s.dataset.dazu].push(s.value);
      const f = s.dataset.dazu;
      koepfe();
      q(`[data-dazu="${f}"]`).focus({ preventScroll: true });
    };
    form.onclick = e => {
      const b = e.target.closest("[data-weg]");
      if (!b) return;
      M[b.dataset.weg] = M[b.dataset.weg].filter(x => x != b.dataset.x);
      koepfe();
    };
    form.onsubmit = e => {
      e.preventDefault();
      if (form.classList.contains("po-fort")) return;
      const f = fehler();
      if (f) {
        patzer++;
        return k.melde(f, "nein");
      }
      const a = A();
      n++;
      k.stand(n);
      form.classList.add("po-fort");
      k.warte(650, () => {
        q(".po-auftrag").innerHTML =
          `<p class="po-was"><small>Antwort</small>Eine neue Nachricht ist da!</p>${post(a.antwort, "po-frisch")}`;
        k.passt();
      });
      if (n == d.auftraege.length) {
        k.melde(`${k.sterne(1 - patzer / (n * 5))} ${d.ende}`, "ja");
        return gut();
      }
      k.melde(a.gut || "Abgeschickt!", "ja");
      k.weiter("Nächste E-Mail", () => {
        form.classList.remove("po-fort");
        neu();
      });
    };
    neu();
  },
});

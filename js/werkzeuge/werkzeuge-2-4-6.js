/* Werkzeuge und Spiele: Modul 2.4.6 Produktentwicklung (Edi erfindet). Alles läuft nur im Browser.

   Schritt { art: "spiel", name: "edi-boerse", daten: {...} }. Ein Spiel zählt als Aufgabe, wenn alles erledigt ist.

   edi-akte         ein Blatt der Produktakte. blatt: "firma", "idee" …, siehe js/produkt/blaetter.js. Dazu
                    anfang: true legt eine Akte an, haken: true zeigt beim Bauplan Häkchen
   edi-kundschaft   Für wen arbeitet die Firma? Die Karten stehen in kundschaft-2-4-6.js
   edi-automat      drei Walzen würfeln eine Idee. walzen: [[Wörter], [Wörter], [Wörter]]
   edi-messschieber Messschieber ablesen. runden: [{ w: mm, n: Name, art: "rund" | "platte", innen: true }]
   edi-kasten       morphologischer Kasten mit Bild. zeilen: [{ n, l: [[Name, Bild, { M1: Grund, … }], …] }], muss: [[Kürzel, Text]]
                    ebenen: Bilder, die immer zu sehen sind. zahl: Frage am Ende
   edi-kurve        Kosten oder Gewinn am Schieberegler. art: "stueck" | "preis", fragen: [{ t, soll: [von, bis] | Text, wahl, gut }]
   edi-passung      Wie viel Luft braucht ein Loch? auftraege: [{ t, von, bis, gut }]
   edi-bauhilfen    Grundformen Schritt für Schritt, siehe BAUHILFEN in kundschaft-2-4-6.js
   edi-bauzeit      Bauzeit mit Uhr, eigenem Bauplan und Bauhilfen. minuten. aus: "aendern" zeigt die Verbesserungen, kopf: Überschrift
   edi-lage         Wie legt man das Teil auf die Druckplatte? runden: [{ n, plan, kraft, lagen: [[Drehung, gut?, Grund]] }]
   edi-slicer       Schichthöhe, Wände und Füllung einstellen. auftraege: [{ t, p: Bedingung als Funktion, gut }]
   edi-diagnose     Druckfehler erkennen. faelle: [{ bild, n, ursache: [[Text, gut?]], hilft: [[Text, gut?]], gut }]
   edi-studio       Fotostudio. film: true zeigt den Rundum-Film
   edi-plakat       Plakat aus der Akte
   edi-messe        Uhr für die Messe und 100 Edi-Taler zum Verteilen. minuten
   edi-abgabe       Was fehlt noch? Speichern und abgeben. liste: [Sätze]

   Die Bausteine kommen aus spielkasten.js, Uhr und Ring aus werkzeuge-2-8-5.js, die 3D-Fenster aus js/modell/.
   Das Aussehen steht in css/edi-werkzeuge.css. */
const W46 = (() => {
  const { komma } = PRUEFEN;
  const hoer = (el, f) => {
    const ab = AKTE.lausche(art => (el.isConnected ? f(art) : ab()));
  };
  // Das neueste eigene Modell. Ohne Akte: Edis Klemmast
  const modell = async () => {
    for (const k of ["v2", "v1"]) {
      const m = await AKTE.modell(k);
      if (m) return { m, k, n: AKTE.titel() };
    }
    return { m: FENSTER.hol(KLEMMAST.v2), k: "", n: "Edis Klemmast" };
  };
  /* Modell mit sichtbaren Druckschichten: Alle Flächen werden in waagrechte Streifen geschnitten.
     netz.C sagt danach, ob ein Streifen hell oder dunkel ist. */
  function schichten(flaechen, h) {
    const z0 = Math.min(...flaechen.flatMap(f => f.p.map(p => p[2])));
    const teile = (P, z, oben) => {
      const L = [];
      P.forEach((a, i) => {
        const b = P[(i + 1) % P.length];
        const [da, db] = [a[2] - z, b[2] - z].map(d => (oben ? d : -d));
        if (da >= 0) L.push(a);
        if (da > 0 != db > 0 && Math.abs(da - db) > 1e-9) {
          const t = da / (da - db);
          L.push(a.map((x, j) => x + (b[j] - x) * t));
        }
      });
      return L;
    };
    const F = [];
    for (const f of flaechen) {
      const Z = f.p.map(p => p[2]);
      const [von, bis] = [
        Math.floor((Math.min(...Z) - z0) / h + 1e-6),
        Math.ceil((Math.max(...Z) - z0) / h - 1e-6),
      ];
      if (bis - von < 2) {
        F.push({ ...f, streifen: von & 1 });
        continue;
      }
      for (let k = von; k < bis; k++) {
        const p = teile(teile(f.p, z0 + k * h, true), z0 + (k + 1) * h, false);
        if (p.length > 2) F.push({ ...f, p, N: f.N ? p.map(() => f.n) : f.N, streifen: k & 1 });
      }
    }
    return F;
  }
  // Drehung um x, y, z in Grad
  const dreh = (flaechen, [a, b, c]) => {
    const [x, y, z] = [a, b, c].map(w => (w * Math.PI) / 180);
    const um = p => {
      let [u, v, w] = p;
      [v, w] = [v * Math.cos(x) - w * Math.sin(x), v * Math.sin(x) + w * Math.cos(x)];
      [u, w] = [u * Math.cos(y) + w * Math.sin(y), -u * Math.sin(y) + w * Math.cos(y)];
      return [u * Math.cos(z) - v * Math.sin(z), u * Math.sin(z) + v * Math.cos(z), w];
    };
    return { um, F: flaechen.map(f => ({ ...f, p: f.p.map(um), n: um(f.n), N: f.N ? f.N.map(um) : f.N })) };
  };
  /* Filomenas Werkbank für alle ohne Konto bei Onshape. Die Schritte merkt sich die Akte, deshalb geht es in der nächsten
     Stunde genau dort weiter. Das fertige Teil holt der Modell-Check, siehe blaetter.js. */
  const bank = () => {
    let alt = JSON.stringify(AKTE.d.bank);
    return WERKBANK.auf({
      liste: AKTE.d.bank,
      satz: "Hier baust du ohne Konto. Deine Schritte stehen in der Akte. Im Modell-Check holst du das fertige Teil ab.",
      geaendert: L => {
        const neu = JSON.stringify(L);
        if (neu == alt) return;
        alt = neu;
        AKTE.aendere(a => (a.bank = JSON.parse(neu)), "text");
      },
    });
  };
  const zahlvon = t => {
    const m = /^\s*(\d{1,7}(?:[.,]\d+)?)\s*(?:€|mm|Stück|St\.|Euro)?\s*$/.exec(
      t.replace(/\s(?=\d{3}\b)/g, ""),
    );
    return m ? +m[1].replace(",", ".") : NaN;
  };
  return { komma, hoer, modell, schichten, dreh, bank, zahlvon };
})();

/* ---------- Ein Blatt der Produktakte ---------- */
SPIELKASTEN("e46", "edi-akte", {
  titel: "Produktakte",
  bau(el, d, gut) {
    AKTE.zeig(el, d.blatt, { ...d, gut });
  },
});

/* ---------- Kundschaft wählen ---------- */
SPIELKASTEN("e46", "edi-kundschaft", {
  titel: "Kundschaft",
  bau(el, d, gut, k) {
    const esc = AKTE.esc;
    el.innerHTML = `<div class="e6-kunden" role="group" aria-label="Kundschaft">${Object.entries(KUNDSCHAFT)
      .map(
        ([x, w]) =>
          `<button type="button" data-w="${x}" style="--f:${w.farbe}"><img src="${w.bild}" alt=""><b>${w.n}</b><small>${w.t}</small></button>`,
      )
      .join(
        "",
      )}</div><div class="e6-kunde" hidden></div>${k.fuss(0, "Klick auf eine Karte und entscheidet gemeinsam.")}`;
    const q = s => el.querySelector(s);
    const zeig = x => {
      const w = KUNDSCHAFT[x];
      el.querySelectorAll("[data-w]").forEach(b => b.setAttribute("aria-pressed", b.dataset.w == x));
      q(".e6-kunde").hidden = false;
      q(".e6-kunde").innerHTML =
        `<p class="e6-blase">„${esc(w.ruf)}“</p><div><h4>Das nervt zum Beispiel</h4><ul>${w.nervt.map(t => `<li>${t}</li>`).join("")}</ul></div><div><h4>Zum Nachmessen</h4><p>${w.tipp}</p><button type="button" class="nimm">${AKTE.d.welt == x ? "Gewählt" : "Für die arbeiten wir"}</button></div>`;
      q(".nimm").onclick = () => {
        if (!AKTE.d.da) AKTE.neu();
        AKTE.aendere(a => (a.welt = x), "text");
        q(".nimm").textContent = "Gewählt";
        k.melde(
          `${w.n} freut sich. Euer Thema: <b>${w.t}</b>. Jetzt denkt sich jeder ein eigenes Produkt dazu aus.`,
          "ja",
        );
        gut();
      };
      k.passt();
    };
    el.querySelectorAll("[data-w]").forEach(b => (b.onclick = () => zeig(b.dataset.w)));
    if (AKTE.d.welt) {
      zeig(AKTE.d.welt);
      gut();
    }
  },
});

/* ---------- Ideenautomat ---------- */
SPIELKASTEN("e46", "edi-automat", {
  titel: "Ideenautomat",
  bau(el, d, gut, k) {
    const wahl = d.walzen.map(() => 0);
    const fest = d.walzen.map(() => false);
    const merk = [];
    let zuege = 0;
    el.innerHTML = `<div class="e6-automat"><div class="e6-walzen">${d.walzen
      .map(
        (_, i) =>
          `<div><p aria-live="polite">?</p><label><input type="checkbox" data-fest="${i}"> festhalten</label></div>`,
      )
      .join(
        "",
      )}</div><button type="button" class="hebel">Hebel ziehen</button></div><ol class="e6-gemerkt"></ol>${k.fuss(0, "Zieh den Hebel. Gefällt dir ein Teil, halte es fest und zieh noch einmal.")}`;
    const q = s => el.querySelector(s);
    const P = [...el.querySelectorAll(".e6-walzen p")];
    const zeig = () => P.forEach((p, i) => (p.textContent = d.walzen[i][wahl[i]]));
    const satz = () => wahl.map((w, i) => d.walzen[i][w]).join(" ");
    el.querySelectorAll("[data-fest]").forEach(h => (h.onchange = () => (fest[h.dataset.fest] = h.checked)));
    q(".hebel").onclick = () => {
      zuege++;
      const lauf = n => {
        wahl.forEach((_, i) => !fest[i] && (wahl[i] = Math.floor(Math.random() * d.walzen[i].length)));
        zeig();
        q(".e6-automat").classList.toggle("dreht", n > 0);
        if (n) return k.warte(70, () => lauf(n - 1));
        q(".hebel").disabled = false;
        k.melde(zuege > 2 ? "Verrückt? Gut so. Aus verrückten Ideen werden oft die besten." : "");
        k.weiter("Merken", () => {
          if (merk.length > 3) merk.shift();
          merk.push(satz());
          q(".e6-gemerkt").innerHTML = merk.map(t => `<li>${t}</li>`).join("");
          k.melde("Gemerkt. Schreib auf deinen Zettel, was dir dazu einfällt.", "ja");
          gut();
        });
      };
      q(".hebel").disabled = true;
      lauf(k.ruhig() ? 0 : 9);
    };
  },
});

/* ---------- Messschieber ---------- */
SPIELKASTEN("e46", "edi-messschieber", {
  titel: "Messschieber",
  tipps: () => [
    "<b>Erst die ganzen Millimeter:</b> Schau, wo die <b>Null</b> des Schiebers steht. Der letzte Strich links davon zählt.",
    "<b>Dann die Zehntel:</b> Such auf dem Schieber den Strich, der genau mit einem Strich darüber eine Linie bildet. Seine Nummer ist das Zehntel.",
    el => el.querySelector(".e6-schieber").zeig(),
  ],
  bau(el, d, gut, k) {
    const R = d.runden;
    let [i, patzer, treffer] = [0, 0, 0];
    let da = false; // liegt der Schieber an?
    let x = 60; // Öffnung in mm
    const [S, G] = [9, 21]; // Bildpunkte pro mm im Überblick und in der Lupe
    el.innerHTML = `<div class="e6-schieber"><svg class="ganz" viewBox="0 0 760 170" role="img" aria-label="Messschieber mit einem Gegenstand zwischen den Schenkeln"></svg><label class="zug">Schieber <input type="range" min="0" max="600" step="1" value="0" aria-label="Schieber zudrücken"></label>
      <div class="e6-lupe"><svg class="nah" viewBox="0 0 760 150" role="img" aria-label="Skala vergrößert"></svg><form class="sp-ein"><label><span class="was"></span> <input inputmode="decimal" autocomplete="off" aria-label="Ablesung in Millimetern"> mm</label><button>Prüfen</button></form></div></div>${k.fuss(R.length, "Schieb den Messschieber zu, bis er anliegt.")}`;
    const q = s => el.querySelector(s);
    const strich = (a, o, u, w = 1.4, c = "") =>
      `<path d="M${a.toFixed(2)} ${o}V${u}" stroke-width="${w}"${c ? ` class="${c}"` : ""}/>`;
    function male() {
      const r = R[i];
      // Überblick: Schiene, feste Backe links, bewegliche rechts
      const n0 = 120;
      const X = n0 + x * S;
      const w = r.w * S;
      const teil = r.innen
        ? `<rect x="${n0 - 26}" y="8" width="${w + 52}" height="34" rx="4" class="ding"/><rect x="${n0}" y="4" width="${w}" height="42" fill="#fff"/>`
        : r.art == "platte"
          ? `<rect x="${n0}" y="104" width="${w}" height="54" rx="3" class="ding"/>`
          : `<ellipse cx="${n0 + w / 2}" cy="${Math.max(118, 104 + Math.min(w, 60) / 2)}" rx="${w / 2}" ry="${Math.min(w / 2, 40)}" class="ding"/>`;
      const skala = Array.from(
        { length: 66 },
        (_, m) =>
          strich(n0 + m * S, 84, m % 10 ? (m % 5 ? 76 : 71) : 64, 1.2) +
          (m % 10 ? "" : `<text x="${n0 + m * S}" y="60">${m / 10 || 0}</text>`),
      ).join("");
      q(".ganz").innerHTML =
        `${teil}<path class="metall" d="M${n0 - 60} 48H${n0 + 600}V86H${n0}V150Q${n0} 160 ${n0 - 12} 156L${n0 - 60} 90Z"/><path class="metall" d="M${n0 - 34} 48V30L${n0} 10V48Z"/><g class="skala">${skala}</g><path class="schieb" d="M${X} 84H${X + 200}V104H${X + 60}L${X + 12} 156Q${X} 160 ${X} 150Z"/><path class="schieb" d="M${X} 48V10L${X + 34} 30V44H${X + 200}V52H${X}Z"/><rect class="schieb" x="${X}" y="84" width="200" height="20"/><g class="skala">${Array.from({ length: 11 }, (_, m) => strich(X + m * 1.9 * S, 84, m % 5 ? 93 : 98, 1.2)).join("")}</g>`;
      // Lupe: oben Millimeter, unten der Zehntelnonius (19 mm in 10 Teile)
      const mitte = x + 9.5;
      const P = m => 380 + (m - mitte) * G;
      const [von, bis] = [Math.max(0, Math.floor(mitte - 18)), Math.ceil(mitte + 18)];
      let o = "";
      for (let m = von; m <= bis; m++)
        o +=
          strich(P(m), 78, m % 10 ? (m % 5 ? 56 : 48) : 40, m % 10 ? 2 : 2.8) +
          (m % 10 ? "" : `<text x="${P(m)}" y="32">${m}</text>`);
      let u = "";
      for (let m = 0; m <= 10; m++)
        u +=
          strich(
            P(x + m * 1.9),
            78,
            m % 5 ? 100 : 110,
            m % 5 ? 2 : 2.8,
            el.hell && m == Math.round((x % 1) * 10) ? "hell" : "",
          ) + `<text x="${P(x + m * 1.9)}" y="130">${m == 10 ? 0 : m}</text>`;
      q(".nah").innerHTML =
        `<rect class="metall" x="0" y="0" width="760" height="78"/><rect class="schieb" x="${P(x) - 34}" y="78" width="${19 * G + 68}" height="66"/><g class="skala">${o}${u}</g>${el.hell ? `<path class="null" d="M${P(x)} 78V6"/>` : ""}`;
    }
    const zug = q("input[type=range]");
    zug.oninput = () => {
      const r = R[i];
      // Bei Innenmaßen öffnet sich der Schieber, bis er innen anliegt
      const ziel = r.innen ? 0 + (r.w * zug.value) / 600 : 60 - ((60 - r.w) * zug.value) / 600;
      x = zug.value >= 585 ? r.w : ziel;
      const an = x == r.w;
      if (an && !da) k.melde("Er liegt an. Lies jetzt unten die Skala ab.");
      da = an;
      male();
    };
    function runde() {
      const r = R[i];
      [da, el.hell, patzer] = [false, false, 0];
      x = r.innen ? 0 : 60;
      zug.value = 0;
      q(".was").textContent = `${r.n}:`;
      q("form input").value = "";
      q("form button").disabled = false;
      male();
    }
    q(".e6-schieber").zeig = () => {
      if (i >= R.length) return "Du hast schon alles gemessen.";
      [el.hell, da, x, zug.value] = [true, true, R[i].w, 600];
      male();
      k.melde("Er liegt an. Lies jetzt unten die Skala ab.");
      const [g, z] = [Math.floor(R[i].w), Math.round((R[i].w % 1) * 10)];
      return z
        ? `Die Null steht hinter dem Strich für <b>${g} mm</b>. Der Strich, der genau passt, ist jetzt rot: Nummer <b>${z}</b>.`
        : `Die Null steht genau auf dem Strich für <b>${g} mm</b>. Das sind null Zehntel, du schreibst also einfach ${g}.`;
    };
    q("form").onsubmit = e => {
      e.preventDefault();
      const [r, v] = [R[i], W46.zahlvon(q("form input").value)];
      if (!da) return k.melde("Schieb zuerst den Messschieber ganz zu.", "nein");
      if (Number.isNaN(v)) return k.melde("Schreib eine Zahl mit Komma, zum Beispiel 23,4.", "nein");
      if (Math.abs(v - r.w) < 0.02) {
        treffer += !patzer;
        k.stand(++i);
        k.melde(`Genau, ${r.w.toFixed(1).replace(".", ",")} mm! ${r.gut || ""}`, "ja");
        q("form button").disabled = true;
        if (i < R.length)
          return k.weiter(
            "Nächster Gegenstand",
            () => (
              runde(),
              k.melde(
                R[i].innen
                  ? "Jetzt innen messen: Die kleinen Schenkel oben kommen ins Loch."
                  : "Schieb den Messschieber zu, bis er anliegt.",
              )
            ),
          );
        k.melde(
          `${k.sterne(treffer / R.length)} ${treffer} von ${R.length} beim ersten Mal. ${d.ende || ""}`,
          "ja",
        );
        return gut();
      }
      patzer++;
      const g = Math.floor(r.w + 1e-9);
      k.melde(
        Math.floor(v) == g
          ? "Die ganzen Millimeter stimmen. Welcher Strich auf dem Schieber passt genau zu einem Strich darüber?"
          : Math.abs(v - r.w * 10) < 1 || Math.abs(v - r.w / 10) < 1
            ? "Achte auf die Einheit: Die Zahlen auf dieser Skala sind Millimeter."
            : "Schau auf die Null des Schiebers. Der Strich links davon zeigt die ganzen Millimeter.",
        "nein",
      );
    };
    runde();
  },
});

/* ---------- Morphologischer Kasten ---------- */
SPIELKASTEN("e46", "edi-kasten", {
  titel: "Lösungskasten",
  bau(el, d, gut, k) {
    const Z = d.zeilen;
    const wahl = Z.map(() => -1);
    const da = new Set();
    const alle = Z.reduce((s, z) => s * z.l.length, 1);
    el.innerHTML = `<div class="e6-kasten"><table><tbody>${Z.map((z, i) => `<tr><th scope="row">${z.n}</th>${z.l.map((l, j) => `<td><button type="button" data-z="${i}-${j}" aria-pressed="false"><img src="${l[1]}" alt=""><span>${l[0]}</span></button></td>`).join("")}</tr>`).join("")}</tbody></table>
      <div class="e6-ergebnis"><div class="e6-bild">${(d.ebenen || []).map(b => `<img src="${b}" alt="">`).join("")}<span></span></div><ul>${d.muss.map(([m, t]) => `<li data-m="${m}"><b>${m}</b> ${t}</li>`).join("")}</ul></div></div>${k.fuss(d.soll, `Wähl in jeder Zeile eine Lösung. ${d.soll} Mischungen erfüllen alles.`)}`;
    const q = s => el.querySelector(s);
    const pruef = () => {
      q(".e6-bild span").innerHTML = Z.map((z, i) =>
        wahl[i] < 0 ? "" : `<img src="${z.l[wahl[i]][2]}" alt="">`,
      ).join("");
      const F = {};
      Z.forEach(
        (z, i) => wahl[i] >= 0 && Object.entries(z.l[wahl[i]][3] || {}).forEach(([m, t]) => (F[m] ||= t)),
      );
      const voll = !wahl.includes(-1);
      d.muss.forEach(([m]) => (q(`[data-m=${m}]`).className = F[m] ? "nein" : voll ? "ja" : ""));
      if (!voll) return;
      const nicht = Object.values(F);
      if (nicht.length) return k.melde(nicht[0], "nein");
      const s = wahl.join();
      if (da.has(s))
        return k.melde(`Diese Mischung hast du schon.${da.size < d.soll ? " Es gibt noch eine." : ""}`, "ja");
      da.add(s);
      k.stand(da.size);
      if (da.size < d.soll)
        return k.melde("Erfüllt alles! Es gibt aber noch eine zweite Mischung, die passt.", "ja");
      k.melde("Beide gefunden! Letzte Frage:", "ja");
      if (q(".e6-zahl")) return;
      q(".e6-kasten").insertAdjacentHTML(
        "afterend",
        `<form class="sp-ein e6-zahl"><label>${d.zahl} <input inputmode="numeric" autocomplete="off" maxlength="4"></label><button>Prüfen</button></form>`,
      );
      q(".e6-zahl").onsubmit = e => {
        e.preventDefault();
        if (W46.zahlvon(q(".e6-zahl input").value) != alle)
          return k.melde(
            "Zu jeder Lösung der ersten Zeile passt jede aus der zweiten und jede aus der dritten. Rechne mal, nicht plus.",
            "nein",
          );
        k.melde(`Stimmt: ${Z.map(z => z.l.length).join(" · ")} = ${alle}. ${d.ende}`, "ja");
        gut();
      };
      k.passt();
      q(".e6-zahl input").focus({ preventScroll: true });
    };
    el.querySelectorAll("[data-z]").forEach(
      b =>
        (b.onclick = () => {
          const [i, j] = b.dataset.z.split("-").map(Number);
          wahl[i] = j;
          el.querySelectorAll(`[data-z^="${i}-"]`).forEach(x => x.setAttribute("aria-pressed", x == b));
          pruef();
          k.passt();
        }),
    );
  },
});

/* ---------- Kosten und Gewinn als Kurve ---------- */
SPIELKASTEN("e46", "edi-kurve", {
  titel: "Schieberegler",
  bau(el, d, gut, k) {
    const euro = (x, n = 2) =>
      x.toLocaleString("de-DE", { minimumFractionDigits: n, maximumFractionDigits: n });
    const ganz = x => Math.round(x).toLocaleString("de-DE");
    const st = d.art == "stueck";
    // Zwei Verfahren im Vergleich oder ein Preis und seine Folgen
    const K = st
      ? {
          x: [0, 6000],
          y: [0, 10],
          sx: 1000,
          sy: 2,
          start: 500,
          xt: "Stückzahl",
          yt: "Kosten je Stück in €",
          f: [n => 2.4, n => 6000 / Math.max(1, n) + 0.3],
          c: ["#0d8fa8", "#d3261b"],
          n: ["3D-Druck", "Spritzguss"],
        }
      : {
          x: [2, 12],
          y: [-400, 400],
          sx: 2,
          sy: 200,
          start: 3,
          xt: "Verkaufspreis in €",
          yt: "Gewinn in €",
          f: [p => (p - 4) * (240 - 20 * p)],
          c: ["#3aa01e"],
          n: ["Gewinn"],
        };
    const [B, H, l, r, o, u] = [560, 380, 62, 26, 16, 48];
    const X = x => l + ((x - K.x[0]) / (K.x[1] - K.x[0])) * (B - l - r);
    const Y = y =>
      H -
      u -
      ((Math.min(K.y[1] * 1.04, Math.max(K.y[0] * 1.04, y)) - K.y[0]) / (K.y[1] - K.y[0])) * (H - o - u);
    let [i, patzer, treffer] = [0, 0, 0];
    const netz = [];
    for (let x = K.x[0]; x <= K.x[1]; x += K.sx)
      netz.push(`<path d="M${X(x)} ${o}V${H - u}"/><text x="${X(x)}" y="${H - u + 20}">${ganz(x)}</text>`);
    for (let y = K.y[0]; y <= K.y[1]; y += K.sy)
      netz.push(
        `<path d="M${l} ${Y(y)}H${B - r}"/><text class="y" x="${l - 8}" y="${Y(y) + 5}">${ganz(y)}</text>`,
      );
    const linie = f => {
      const P = [];
      for (let j = 0; j <= 240; j++) {
        const x = K.x[0] + ((K.x[1] - K.x[0]) * j) / 240;
        P.push(`${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`);
      }
      return "M" + P.join("L");
    };
    el.innerHTML = `<div class="e6-kurve"><div><svg viewBox="0 0 ${B} ${H}" role="img" aria-label="Diagramm: ${K.yt} über ${K.xt}"><g class="netz">${netz.join("")}</g><g class="achse"><path d="M${l} ${o}V${H - u}H${B - r}"/>${st ? "" : `<path d="M${l} ${Y(0)}H${B - r}"/>`}<text x="${(l + B - r) / 2}" y="${H - 6}">${K.xt}</text><text transform="translate(15 ${(H - u + o) / 2}) rotate(-90)">${K.yt}</text></g>${K.f.map((f, j) => `<path class="linie" d="${linie(f)}" stroke="${K.c[j]}"/>`).join("")}<g class="stelle"></g></svg><input type="range" min="${st ? 10 : 2}" max="${K.x[1]}" step="${st ? 10 : 0.5}" value="${K.start}" aria-label="${K.xt}"></div>
      <div><dl></dl><form class="sp-ein"><p class="frage"></p><span class="e6-antwort"></span></form></div></div>${k.fuss(d.fragen.length)}`;
    const q = s => el.querySelector(s);
    const regler = q("input[type=range]");
    const male = () => {
      const x = +regler.value;
      q(".stelle").innerHTML =
        `<path d="M${X(x)} ${o}V${H - u}"/>${K.f.map((f, j) => `<circle cx="${X(x)}" cy="${Y(f(x))}" r="7" fill="${K.c[j]}"/>`).join("")}`;
      q("dl").innerHTML = st
        ? `<div><dt>Stückzahl</dt><dd>${ganz(x)}</dd></div>${K.f.map((f, j) => `<div style="--f:${K.c[j]}"><dt>${K.n[j]}</dt><dd>${euro(f(x))} €<small>je Stück</small></dd></div>`).join("")}`
        : `<div><dt>Preis</dt><dd>${euro(x)} €</dd></div><div><dt>Verkauft</dt><dd>${ganz(240 - 20 * x)}<small>Stück</small></dd></div><div style="--f:#3aa01e"><dt>Gewinn</dt><dd>${ganz(K.f[0](x))} €</dd></div>`;
    };
    regler.oninput = male;
    const frage = () => {
      const f = d.fragen[i];
      patzer = 0;
      q(".frage").innerHTML = f.t;
      q(".e6-antwort").innerHTML = f.wahl
        ? `<span class="sp-wahl">${f.wahl.map((w, j) => `<button type="button" data-w="${j}">${w}</button>`).join("")}</span>`
        : `<input inputmode="decimal" autocomplete="off" aria-label="Antwort"> ${f.e || ""} <button>Prüfen</button>`;
      el.querySelectorAll("[data-w]").forEach(b => (b.onclick = () => antwort(+b.dataset.w == f.soll, b)));
      k.passt();
    };
    const antwort = (ok, b) => {
      const f = d.fragen[i];
      if (!ok) {
        patzer++;
        if (b) b.disabled = true;
        return k.melde(f.tipp || "Schieb den Regler und lies noch einmal ab.", "nein");
      }
      treffer += !patzer;
      k.stand(++i);
      k.melde(f.gut, "ja");
      el.querySelectorAll(".e6-antwort button, .e6-antwort input").forEach(x => (x.disabled = true));
      if (i < d.fragen.length) return k.weiter("Nächste Frage", () => (k.melde(""), frage()));
      k.melde(`${k.sterne(treffer / d.fragen.length)} ${f.gut}`, "ja");
      gut();
    };
    q("form").onsubmit = e => {
      e.preventDefault();
      const [f, x] = [d.fragen[i], q(".e6-antwort input")];
      if (!x || x.disabled) return;
      const v = W46.zahlvon(x.value);
      if (Number.isNaN(v)) return k.melde("Hier gehört eine Zahl hin.", "nein");
      antwort(v >= f.soll[0] && v <= f.soll[1]);
    };
    male();
    frage();
  },
});

/* ---------- Passungen ---------- */
SPIELKASTEN("e46", "edi-passung", {
  titel: "Passungen",
  bau(el, d, gut, k) {
    let [i, luft, patzer, treffer, steckt] = [0, 0, 0, 0, 0];
    const D = 10; // Bolzen in mm
    const ART = x =>
      x < 0.15
        ? ["zu", "Geht nicht hinein. Gedruckte Löcher werden immer etwas enger."]
        : x < 0.25
          ? ["fest", "Sitzt fest. Hinein nur mit Kraft, heraus fast nicht mehr."]
          : x < 0.45
            ? ["passt", "Lässt sich stecken und wieder lösen. Wackelt nicht."]
            : x < 0.75
              ? ["leicht", "Gleitet und dreht sich leicht."]
              : ["klappert", "Fällt fast heraus und klappert."];
    el.innerHTML = `<div class="e6-passung"><svg viewBox="0 0 460 300" role="img" aria-label="Schnitt durch ein Loch mit Bolzen"></svg><div><p class="e6-auftrag"></p><label class="zug">Luft: <b></b><input type="range" min="0" max="10" step="1" value="0" aria-label="Luft in Zehntelmillimetern"></label><p class="rechnung"></p><button type="button" class="stecken">Einstecken</button></div></div>${k.fuss(d.auftraege.length)}`;
    const q = s => el.querySelector(s);
    const male = () => {
      const s = 15;
      const spalt = luft * s * 1.6; // übertrieben, damit man ihn sieht
      const [m, b] = [230, D * s];
      const [li, re] = [m - b / 2 - spalt / 2, m + b / 2 + spalt / 2];
      const tief = steckt * 150;
      q("svg").innerHTML =
        `<path class="platte" d="M40 150H${li}V270H40ZM${re} 150H420V270H${re}Z"/><path class="schraff" d="${Array.from({ length: 40 }, (_, j) => `M${j * 14 - 100} 270l120 -120`).join("")}" clip-path="url(#e6-platte)"/><clipPath id="e6-platte"><path d="M40 150H${li}V270H40ZM${re} 150H420V270H${re}Z"/></clipPath><g transform="translate(${steckt == 1 && luft >= 0.75 ? 5 : 0} ${tief - 16})${steckt == 1 && luft >= 0.75 ? " rotate(3 230 100)" : ""}"><rect class="bolzen" x="${m - b / 2}" y="22" width="${b}" height="118" rx="5"/><text x="${m}" y="88">Ø 10,0</text></g><text x="${m}" y="294">Loch Ø ${W46.komma(D + luft)}</text>`;
      q(".zug b").textContent = `${W46.komma(luft)} mm`;
      q(".rechnung").innerHTML =
        `Loch = Bolzen + Luft = 10,0 + ${W46.komma(luft)} = <b>${W46.komma(D + luft)} mm</b>`;
    };
    const auftrag = () => {
      patzer = 0;
      q(".e6-auftrag").innerHTML = d.auftraege[i].t;
    };
    q("input").oninput = e => {
      [luft, steckt] = [e.target.value / 10, 0];
      male();
    };
    q(".stecken").onclick = () => {
      const [art, t] = ART(luft);
      const ziel = art == "zu" ? 0.1 : 1;
      const los = performance.now();
      q(".stecken").disabled = true;
      const lauf = () => {
        if (!el.isConnected) return;
        const u = k.ruhig() ? 1 : Math.min(1, (performance.now() - los) / (art == "fest" ? 900 : 420));
        steckt = ziel * u * (2 - u);
        male();
        if (u < 1) return requestAnimationFrame(lauf);
        steckt = ziel;
        male();
        fertig(t);
      };
      lauf();
    };
    const fertig = t => {
      const a = d.auftraege[i];
      q(".stecken").disabled = false;
      if (luft < a.von - 0.01 || luft > a.bis + 0.01) {
        patzer++;
        return k.melde(
          `${t} ${luft < a.von ? "Hier braucht es mehr Luft." : "Das ist zu viel Luft."}`,
          "nein",
        );
      }
      treffer += !patzer;
      k.stand(++i);
      k.melde(`${t} ${a.gut}`, "ja");
      q(".stecken").disabled = true;
      const weiter = () => {
        auftrag();
        [luft, steckt, q("input").value] = [0, 0, 0];
        q(".stecken").disabled = false;
        male();
      };
      if (i < d.auftraege.length) return k.weiter("Nächster Auftrag", () => (k.melde(""), weiter()));
      k.melde(`${k.sterne(treffer / i)} ${a.gut} ${d.ende || ""}`, "ja");
      gut();
    };
    auftrag();
    male();
  },
});

/* ---------- Bauhilfen: Grundformen Schritt für Schritt ---------- */
const EDIBAU = {
  zeig(el, wahl = 0) {
    el.innerHTML = `<div class="e6-hilfe"><nav aria-label="Grundformen">${BAUHILFEN.map((b, i) => `<button type="button" class="hell" data-b="${i}"><img src="${W42.modellbild(b.plan, { b: 92, h: 70, farbe: "#35a7d8" })}" alt=""><span>${b.n}</span></button>`).join("")}</nav><div class="e6-3d"></div><div class="e6-weg"></div></div>`;
    const q = s => el.querySelector(s);
    let [b, n] = [BAUHILFEN[wahl], -1];
    const f = FENSTER(q(".e6-3d"), { plan: b.plan, spinne: false, name: b.n });
    const zeig = () => {
      const s = b.schritte[n];
      if (n < 0) f.zeig({ ...W42.stand(b.plan, b.plan.length - 1, "fertig"), bunt: false, raum: null });
      else f.zeig({ ...W42.stand(b.plan, s[0], s[1], s[3]) });
      q(".e6-weg").innerHTML =
        n < 0
          ? `<h4>${b.n}</h4><p>${b.t}</p><p><b>So wird deines daraus:</b></p><ul>${b.anders.map(t => `<li>${t}</li>`).join("")}</ul><p class="e6-knoepfe"><button type="button" data-n="0">Schritt für Schritt</button></p>`
          : `<p class="f42-zaehler">Schritt ${n + 1} von ${b.schritte.length}</p><p class="f42-text">${THEMEN.i242.satz(s[2])}</p><p class="e6-knoepfe"><button type="button" class="hell" data-n="${n - 1}">Zurück</button><button type="button" data-n="${n + 1 < b.schritte.length ? n + 1 : -1}">${n + 1 < b.schritte.length ? "Weiter" : "Fertig"}</button></p>`;
      el.querySelectorAll("[data-n]").forEach(x => (x.onclick = () => ((n = +x.dataset.n), zeig())));
      el.querySelectorAll("[data-b]").forEach(x =>
        x.setAttribute("aria-pressed", BAUHILFEN[x.dataset.b] == b),
      );
      dispatchEvent(new Event("resize"));
    };
    el.querySelectorAll("[data-b]").forEach(
      x => (x.onclick = () => (([b, n] = [BAUHILFEN[x.dataset.b], -1]), zeig())),
    );
    zeig();
  },
  auf() {
    const d = document.createElement("dialog");
    d.className = "e6-dialog inhalt";
    d.setAttribute("aria-label", "Bauhilfen für Onshape");
    d.innerHTML =
      '<header><h3>Bauhilfen für Onshape</h3><button type="button" class="zu" aria-label="Schließen">×</button></header><div class="spk e46"></div>';
    document.body.append(d);
    d.querySelector(".zu").onclick = () => d.close();
    d.addEventListener("close", () => d.remove());
    d.showModal();
    EDIBAU.zeig(d.querySelector(".spk"));
    return d;
  },
};
SPIELKASTEN("e46", "edi-bauhilfen", {
  titel: "Bauhilfen",
  bau: el => EDIBAU.zeig(el),
});

/* ---------- Bauzeit ---------- */
SPIELKASTEN("e46", "edi-bauzeit", {
  titel: "Bauzeit",
  bau(el, d, gut, k) {
    const ganz = d.minuten * 60;
    const esc = AKTE.esc;
    el.innerHTML = `<div class="e6-bauzeit"><div><div class="e6-ring"></div><div class="e6-knoepfe"><button type="button" class="los">Start</button><button type="button" class="hell mehr">+ 1 min</button></div></div><div class="e6-liste"></div></div>${k.fuss(0, d.satz || "Starte die Uhr und leg los.")}`;
    const q = s => el.querySelector(s);
    let begonnen = false;
    const u = W85.uhr({
      el,
      sek: ganz,
      tick: r => (q(".e6-ring").innerHTML = W85.ring(r, ganz)),
      ende: () => {
        k.melde("Zeit ist um. Onshape speichert von selbst. Hak ab, was fertig ist.", "ja");
        q(".los").textContent = "Start";
      },
    });
    u.stell(ganz);
    q(".los").onclick = () => {
      if (u.an) u.halt();
      else {
        if (u.rest <= 0) u.stell(120);
        u.start();
        begonnen = true;
        k.melde("Die Uhr läuft. Wechsle zu Onshape und bau.");
        if (!q(".sp-fuss .weiter"))
          k.weiter("Für heute fertig", () => {
            u.halt();
            q(".los").textContent = "Start";
            k.melde(d.ende || "Gut gemacht! Nächstes Mal geht es genau hier weiter.", "ja");
            gut();
          });
      }
      q(".los").textContent = u.an ? "Pause" : "Start";
    };
    q(".mehr").onclick = () => u.stell(u.rest + 60);
    const male = () => {
      const L = AKTE.d.schritte.map((s, i) => [s, i]).filter(([s]) => s.t.trim() || s.f);
      const liste = d.aus ? AKTE.d.aendern.filter(z => z.neu.trim()).map(z => esc(z.neu)) : null;
      q(".e6-liste").innerHTML = `${
        liste?.length
          ? `<h4>${d.kopf}</h4><ul class="e6-haken">${liste.map(t => `<li><label class="pm-haken"><input type="checkbox"><span>${t}</span></label></li>`).join("")}</ul>`
          : L.length
            ? `<h4>Dein Bauplan</h4><ul class="e6-haken">${L.map(([s, i]) => `<li><label class="pm-haken"><input type="checkbox" data-s="${i}"${s.ok ? " checked" : ""}><span>${s.f ? `<b>${esc(s.f)}:</b> ` : ""}${esc(s.t)}</span></label></li>`).join("")}</ul>`
            : `<h4>Dein Bauplan</h4><p>In deiner Akte steht noch kein Bauplan. Öffne deine Akte oder fang mit der Grundform an.</p><p><button type="button" class="hell oeffne">Akte öffnen</button></p>`
      }<div class="e6-knoepfe"><button type="button" class="hell hilfen">Bauhilfen</button><a class="laden hell" href="https://cad.onshape.com" target="_blank" rel="noopener">Onshape öffnen</a></div><details><summary>Etwas klappt nicht?</summary><ul><li>Kein Konto? <button type="button" class="hell bank">Ohne Konto bauen</button></li><li>Austragen geht nicht: Ist die Skizze ringsum geschlossen?</li><li>Maß wird rot: Es ist eins zu viel. Lösch das letzte.</li><li>Ein Schritt ist rot: Doppelklick darauf und lies die Meldung.</li><li>Sonst: erst die Firma fragen, dann die Lehrkraft.</li></ul></details>`;
      el.querySelectorAll("[data-s]").forEach(
        h => (h.onchange = () => AKTE.aendere(a => (a.schritte[h.dataset.s].ok = h.checked), "text")),
      );
      q(".hilfen").onclick = EDIBAU.auf;
      q(".bank").onclick = W46.bank;
      q(".oeffne")?.addEventListener("click", () => AKTE.oeffnen((t, ok) => !ok && k.melde(t, "nein")));
      q("details").addEventListener("toggle", k.passt);
      k.passt();
    };
    W46.hoer(el, art => !art && male());
    male();
    return begonnen;
  },
});

/* ---------- Lage auf der Druckplatte ---------- */
SPIELKASTEN("e46", "edi-lage", {
  titel: "Auf der Druckplatte",
  bau(el, d, gut, k) {
    let [i, patzer, treffer] = [0, 0, 0];
    el.innerHTML = `<p class="e6-auftrag"></p><div class="e6-lagen"></div>${k.fuss(d.runden.length, "Welche Lage ist die beste?")}`;
    const q = s => el.querySelector(s);
    function bild(plan, w, kraft) {
      const m = FENSTER.hol(plan);
      const { F, um } = W46.dreh(m.flaechen, w);
      const S = W46.schichten(F, d.dicke || 2.4);
      const c = document.createElement("canvas");
      const [b, h] = [(c.width = 640), (c.height = 500)];
      const x = c.getContext("2d");
      const g = BAUEN.grenzen({ flaechen: F });
      const blick = { dreh: 28, kipp: 22 };
      const { r, u, c: v } = MALER.kamera(blick);
      const mitte = g.map(([a, e]) => (a + e) / 2);
      const s = 3.75;
      const ort = [b / 2, h * 0.88 - (s * (u[2] * (g[2][1] - g[2][0]))) / 2 - 30];
      const P = p => {
        const e = p.map((y, j) => y - mitte[j]);
        const mal = a => a[0] * e[0] + a[1] * e[1] + a[2] * e[2];
        return [ort[0] + s * mal(r), ort[1] - s * mal(u)];
      };
      // Druckplatte
      const R = 62;
      const E = [
        [-R, -R],
        [R, -R],
        [R, R],
        [-R, R],
      ].map(([a, e]) => P([mitte[0] + a, mitte[1] + e, g[2][0]]));
      x.beginPath();
      E.forEach((p, j) => (j ? x.lineTo(...p) : x.moveTo(...p)));
      x.closePath();
      x.fillStyle = "#4b565c";
      x.fill();
      x.lineWidth = 5;
      x.strokeStyle = "#11181b";
      x.lineJoin = "round";
      x.stroke();
      const nr = new Map(S.map(f => [f, f.streifen]));
      MALER.male(
        x,
        BAUEN.netz({ flaechen: S }, f => nr.get(f)),
        { b, h, blick, mitte, s, ort, farben: ["#ffab4a", "#f4871b"], boden: null, dick: 4.4 },
      );
      if (kraft) {
        const [a, e] = kraft.map(p => P(um(p)));
        const l = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1;
        const [dx, dy] = [(e[0] - a[0]) / l, (e[1] - a[1]) / l];
        for (const [f, w2] of [
          ["#11181b", 19],
          ["#d3261b", 10],
        ]) {
          x.strokeStyle = x.fillStyle = f;
          x.lineWidth = w2;
          x.lineCap = "round";
          x.beginPath();
          x.moveTo(...a);
          x.lineTo(e[0] - dx * 16, e[1] - dy * 16);
          x.stroke();
          x.beginPath();
          x.moveTo(e[0], e[1]);
          x.lineTo(e[0] - dx * 28 - dy * 18, e[1] - dy * 28 + dx * 18);
          x.lineTo(e[0] - dx * 28 + dy * 18, e[1] - dy * 28 - dx * 18);
          x.closePath();
          x.lineWidth = f == "#11181b" ? 9 : 0.1;
          x.stroke();
          x.fill();
        }
      }
      return v && c;
    }
    const runde = () => {
      const r = d.runden[i];
      patzer = 0;
      q(".e6-auftrag").innerHTML = r.n;
      q(".e6-lagen").replaceChildren(
        ...r.lagen.map(([w, ok, t], j) => {
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", `Lage ${"ABC"[j]}`);
          b.append(
            bild(r.plan, w, r.kraft),
            Object.assign(document.createElement("b"), { textContent: "ABC"[j] }),
          );
          b.onclick = () => {
            if (!ok) {
              patzer++;
              b.className = "nein";
              b.disabled = true;
              return k.melde(t, "nein");
            }
            treffer += !patzer;
            b.className = "ja";
            el.querySelectorAll(".e6-lagen button").forEach(x => (x.disabled = true));
            k.stand(++i);
            k.melde(t, "ja");
            if (i < d.runden.length)
              return k.weiter("Nächstes Teil", () => (k.melde("Welche Lage ist die beste?"), runde()));
            k.melde(`${k.sterne(treffer / i)} ${t} ${d.ende || ""}`, "ja");
            gut();
          };
          return b;
        }),
      );
      k.passt();
    };
    runde();
  },
});

/* ---------- Druckeinstellungen ---------- */
SPIELKASTEN("e46", "edi-slicer", {
  titel: "Druckprogramm",
  bau(el, d, gut, k) {
    const W = { h: 0.2, w: 2, f: 15 };
    const da = new Set();
    const HOEHE = [0.08, 0.12, 0.16, 0.2, 0.24, 0.28];
    let m = null;
    el.innerHTML = `<div class="e6-slicer"><svg viewBox="0 0 300 240" role="img" aria-label="Blick auf eine Schicht"></svg><div class="e6-regler"><label>Schichthöhe <b data-a="h"></b><input type="range" min="0" max="5" step="1" value="3" data-r="h"></label><label>Wände <b data-a="w"></b><input type="range" min="1" max="6" step="1" value="2" data-r="w"></label><label>Füllung <b data-a="f"></b><input type="range" min="0" max="100" step="5" value="15" data-r="f"></label></div><dl></dl></div><ul class="e6-auftraege">${d.auftraege.map((a, i) => `<li data-i="${i}">${a.t}</li>`).join("")}</ul>${k.fuss(d.auftraege.length)}`;
    const q = s => el.querySelector(s);
    function rechne() {
      const V = Math.abs(BAUEN.volumen(m)) / 1000;
      const O = BAUEN.oberflaeche(m) / 100;
      // Es liegt flach, also zählt die kleinste Seite als Höhe
      const hoch = Math.min(...BAUEN.grenzen(m).map(([a, b]) => b - a));
      const schale = Math.min(V, O * 0.0575 * W.w);
      const gramm = (schale + (V - schale) * (W.f / 100)) * 1.25;
      const schichten = Math.round(hoch / W.h);
      const min = Math.round(6 + schichten * 0.11 + gramm * 2.1 * Math.pow(0.2 / W.h, 0.75));
      const kraft = Math.round(180 * W.w * (1 + W.f / 45) * (1 + (0.2 - W.h) * 0.4));
      return { gramm, schichten, min, kraft, fein: Math.round(6 - (W.h - 0.08) * 22) };
    }
    function male() {
      W.h = HOEHE[q("[data-r=h]").value];
      W.w = +q("[data-r=w]").value;
      W.f = +q("[data-r=f]").value;
      const e = rechne();
      q("[data-a=h]").textContent = `${W46.komma(W.h, 2)} mm`;
      q("[data-a=w]").textContent = W.w == 1 ? "1 Linie" : `${W.w} Linien`;
      q("[data-a=f]").textContent = `${W.f} %`;
      const rand = Array.from(
        { length: W.w },
        (_, j) =>
          `<rect x="${14 + j * 8}" y="${14 + j * 8}" width="${272 - j * 16}" height="${212 - j * 16}" rx="${Math.max(4, 22 - j * 3)}"/>`,
      ).join("");
      const a = W.f ? 1000 / W.f : 0;
      const i0 = 14 + W.w * 8 - 3;
      const F = a
        ? Array.from({ length: 90 }, (_, j) => j * a - 300)
            .filter(x => x < 620)
            .map(x => `M${x} -10l260 260M${x} 250l260 -260`)
            .join("")
        : "";
      q("svg").innerHTML =
        `<rect class="grund" x="10" y="10" width="280" height="220" rx="24"/><clipPath id="e6-innen"><rect x="${i0}" y="${i0}" width="${300 - 2 * i0}" height="${240 - 2 * i0}" rx="${Math.max(4, 20 - W.w * 3)}"/></clipPath><path class="fuell" clip-path="url(#e6-innen)" d="${F}"/><g class="wand">${rand}</g>`;
      q("dl").innerHTML = [
        ["Zeit", `${e.min} min`],
        ["Gewicht", `${W46.komma(e.gramm, 0)} g`],
        ["Schichten", e.schichten],
        ["Hält etwa", `${W46.komma(e.kraft / 100, 1)} kg`],
        ["Oberfläche", "●".repeat(e.fein) + "○".repeat(6 - e.fein)],
      ]
        .map(([t, w]) => `<div><dt>${t}</dt><dd>${w}</dd></div>`)
        .join("");
      return e;
    }
    const pruef = () => {
      const e = male();
      let neu = "";
      d.auftraege.forEach((a, i) => {
        if (da.has(i) || !a.p({ ...e, ...W })) return;
        da.add(i);
        q(`[data-i="${i}"]`).className = "ja";
        neu = a.gut;
      });
      if (!neu) return;
      k.stand(da.size);
      k.melde(neu, "ja");
      if (da.size == d.auftraege.length) gut();
    };
    el.querySelectorAll("[data-r]").forEach(r => {
      r.oninput = male;
      r.onchange = pruef;
    });
    m = FENSTER.hol(d.plan || KLEMMAST.v2);
    male();
    k.melde(d.satz || "Stell die drei Regler ein. Alle Werte sind geschätzt.");
  },
});

/* ---------- Druckfehler ---------- */
SPIELKASTEN("e46", "edi-diagnose", {
  titel: "Druckfehler",
  bau(el, d, gut, k) {
    let [i, teil, patzer, treffer] = [0, 0, false, 0];
    el.innerHTML = `<div class="e6-fall"><figure><img alt=""><figcaption></figcaption></figure><div><h4></h4><div class="sp-wahl senkrecht"></div></div></div>${k.fuss(d.faelle.length)}`;
    const q = s => el.querySelector(s);
    const zeig = () => {
      const f = d.faelle[i];
      q("img").src = f.bild;
      q("figcaption").textContent = f.n;
      q("h4").textContent = teil ? "Was hilft?" : "Woran liegt es?";
      const L = k.misch(teil ? f.hilft : f.ursache);
      q(".sp-wahl").innerHTML = L.map((w, j) => `<button type="button" data-w="${j}">${w[0]}</button>`).join(
        "",
      );
      el.querySelectorAll("[data-w]").forEach(
        (b, j) =>
          (b.onclick = () => {
            if (!L[j][1]) {
              patzer = true;
              b.disabled = true;
              return k.melde("Schau dir das Bild noch einmal genau an.", "nein");
            }
            b.className = "ja";
            el.querySelectorAll("[data-w]").forEach(x => (x.disabled = true));
            if (!teil) {
              teil = 1;
              k.melde("Genau daran liegt es.", "ja");
              return k.warte(650, () => (k.melde(""), zeig()));
            }
            treffer += !patzer;
            k.stand(++i);
            k.melde(f.gut, "ja");
            [teil, patzer] = [0, false];
            if (i < d.faelle.length) return k.weiter("Nächster Fall", () => (k.melde(""), zeig()));
            k.melde(`${k.sterne(treffer / i)} ${f.gut} ${d.ende || ""}`, "ja");
            gut();
          }),
      );
      k.passt();
    };
    zeig();
  },
});

/* ---------- Fotostudio ---------- */
SPIELKASTEN("e46", "edi-studio", {
  titel: "Fotostudio",
  bau(el, d, gut, k) {
    const film = !!d.film;
    const O = {
      blick: { dreh: 35, kipp: 22 },
      lupe: 1,
      farbe: "",
      stoff: "matt",
      licht: "studio",
      seite: false,
      grund: "weiss",
      boden: false,
      schichten: false,
    };
    const TOENE = ["#1696b5", "#ee7a1a", "#3aa01e", "#d3261b", "#7446b8", "#f5c400", "#f4f4f4", "#3b444a"];
    O.farbe = AKTE.d.farbe ? AKTE.farbe()[1] : TOENE[0];
    if (!TOENE.includes(O.farbe)) TOENE.unshift(O.farbe);
    let [m, lauf, fertig, n] = [null, null, null, 0];
    const gruppe = (t, x, L, wert) =>
      `<fieldset data-g="${x}"><legend>${t}</legend>${L.map(([w, name, farbe]) => `<button type="button" data-w="${w}" aria-pressed="${w == wert}"${farbe ? ` class="farbe" style="--f:${farbe}" aria-label="${name}" title="${name}"` : ""}>${farbe ? "" : name}</button>`).join("")}</fieldset>`;
    const namen = o => Object.entries(o).map(([w, [t]]) => [w, t]);
    el.innerHTML = `<div class="e6-studio${film ? " ist-film" : ""}"><div><div class="e6-buehne"><div class="e6-3d"></div><canvas hidden></canvas><img alt="" hidden><p class="lauf" hidden><i></i></p></div><div class="e6-knoepfe unter"><button type="button" class="los">${film ? "Film drehen" : "Foto machen"}</button><button type="button" class="hell neu" hidden>${film ? "Noch einmal" : "Anderes Foto"}</button><button type="button" class="hell sichern" hidden>${film ? "Als GIF speichern" : "Als Bild speichern"}</button><button type="button" class="akte" hidden>In die Akte</button></div>${film ? "" : `<label class="zug">Abstand<input type="range" min="60" max="220" value="100" aria-label="Wie nah ist die Kamera?"></label>`}<div class="datei"></div></div>
      <div class="e6-wahl">${gruppe("Material", "stoff", namen(FOTOSTUDIO.STOFFE), O.stoff)}${gruppe(
        "Farbe",
        "farbe",
        TOENE.map((f, i) => [f, `Farbe ${i + 1}`, f]),
        O.farbe,
      )}${gruppe(
        "Hintergrund",
        "grund",
        Object.entries(FOTOSTUDIO.GRUENDE).map(([w, [t, f]]) => [w, t, f]),
        O.grund,
      )}${gruppe("Licht", "licht", namen(FOTOSTUDIO.LICHTER), O.licht)}<fieldset data-g="extra"><legend>Extras</legend><button type="button" data-w="seite" aria-pressed="false">Licht von rechts</button><button type="button" data-w="boden" aria-pressed="false">Spiegelboden</button><button type="button" data-w="schichten" aria-pressed="false">Druckschichten</button></fieldset></div></div>${k.fuss(film ? 0 : 2, "Dreh das Modell mit der Maus, bis es gut aussieht.")}`;
    const q = s => el.querySelector(s);
    let gemacht = film ? 0 : Math.min(2, AKTE.d.werbung.length);
    const f = FENSTER(q(".e6-3d"), {
      plan: null,
      modell: { flaechen: [] },
      spinne: false,
      platte: false,
      knoepfe: false,
      wuerfel: false,
      blick: O.blick,
      farbe: O.farbe,
      name: "Vorschau",
    });
    const vorschau = () => {
      lauf?.halt();
      lauf = null;
      q(".lauf").hidden = q("canvas:not([tabindex])").hidden = q(".e6-buehne > img").hidden = true;
      q(".e6-3d").hidden = false;
      for (const b of [".neu", ".sichern", ".akte"]) q(b).hidden = true;
      q(".los").hidden = false;
      q(".los").textContent = film ? "Film drehen" : "Foto machen";
      f.zeig({ modell: m, raum: null, farbe: O.stoff == "holz" ? "#d9a566" : O.farbe });
      k.passt();
    };
    // FENSTER hat selbst ein canvas mit tabindex. Das Foto kommt in das zweite.
    const cv = q(".e6-buehne > canvas");
    const nimm = (x, t) => {
      m = x;
      vorschau();
      k.melde(t);
    };
    W46.modell().then(({ m: x, k: v, n: t }) => {
      if (!el.isConnected || m) return;
      nimm(
        x,
        v
          ? `Das ist ${AKTE.esc(t)}. Dreh es mit der Maus, bis es gut aussieht.`
          : "Noch kein eigenes Modell in der Akte. Übe mit Edis Klemmast.",
      );
    });
    W42.dateifeld(
      q(".datei"),
      (x, name, fehler) =>
        fehler ? k.melde(fehler, "nein") : nimm(x, `„${AKTE.esc(name)}“ steht auf der Bühne.`),
      "STL-Datei öffnen",
    );
    el.querySelectorAll("[data-g] button").forEach(
      b =>
        (b.onclick = () => {
          const g = b.parentNode.dataset.g;
          if (g == "extra") {
            O[b.dataset.w] = !O[b.dataset.w];
            b.setAttribute("aria-pressed", O[b.dataset.w]);
          } else {
            O[g] = b.dataset.w;
            b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x == b));
          }
          vorschau();
        }),
    );
    q(".zug input")?.addEventListener("input", e => {
      if (!cv.hidden) vorschau();
      f.lupe(e.target.value / 100);
    });
    const balken = a => {
      q(".lauf").hidden = false;
      q(".lauf i").style.width = `${a * 100}%`;
    };
    q(".los").onclick = () => {
      if (!m) return;
      if (lauf) return vorschau();
      const [b, h] = film ? [360, 270] : [800, 600];
      const blick = f.blick;
      O.lupe = f.lupe();
      q(".los").textContent = "Abbrechen";
      [cv.width, cv.height] = [b, h];
      balken(0);
      const x = cv.getContext("2d");
      const zeig = I => {
        q(".e6-3d").hidden = true;
        cv.hidden = false;
        if (I instanceof ImageData) x.putImageData(I, 0, 0);
        else x.drawImage(I, 0, 0);
      };
      const t0 = performance.now();
      const danach = () => {
        lauf = null;
        q(".lauf").hidden = q(".los").hidden = true;
        for (const b of [".neu", ".sichern", ".akte"]) q(b).hidden = false;
        k.melde(
          `${film ? "Der Film ist fertig" : "Das Foto ist entwickelt"}. Rechenzeit: ${W46.komma((performance.now() - t0) / 1000, 0)} Sekunden.`,
          "ja",
        );
        k.passt();
      };
      if (film) {
        const bilder = 24;
        k.melde(`Der Computer rechnet ${bilder} Bilder, eins nach dem anderen.`);
        lauf = FOTOSTUDIO.film({
          ...O,
          modell: m,
          b,
          h,
          blick,
          bilder,
          schritt: (i, I) => (zeig(I), balken(i / bilder)),
          fertig: L => {
            fertig = FOTOSTUDIO.gif(L, 90);
            const r = new FileReader();
            r.onload = () => {
              fertig.adresse = r.result;
              cv.hidden = true;
              Object.assign(q(".e6-buehne > img"), { src: r.result, hidden: false });
              danach();
            };
            r.readAsDataURL(fertig);
          },
        });
      } else {
        const gaenge = 40;
        k.melde("Am Anfang rauscht es. Mit jedem Durchgang kommen neue Lichtstrahlen dazu.");
        lauf = FOTOSTUDIO.foto({
          ...O,
          modell: m,
          b,
          h,
          blick,
          gaenge,
          bild: (c, i) => (zeig(c), balken(i / gaenge)),
          fertig: danach,
        });
      }
    };
    q(".neu").onclick = vorschau;
    q(".sichern").onclick = () => {
      const t = AKTE.titel().replace(/[^\p{L}\p{N} _-]+/gu, " ");
      if (film) return AKTE.lade(fertig, `Rundum-Film ${t}.gif`, "image/gif");
      cv.toBlob(b => AKTE.lade(b, `Werbefoto ${t} ${++n}.png`, "image/png"));
    };
    q(".akte").onclick = () => {
      if (film) {
        if (fertig.size > 1.3e6) {
          k.melde("Der Film ist zu groß für die Akte. Speichere ihn als GIF und gib ihn extra ab.", "ja");
          return gut();
        }
        AKTE.aendere(a => (a.film = fertig.adresse));
        k.melde("Der Film ist in deiner Akte.", "ja");
        q(".akte").hidden = true;
        return gut();
      }
      const bild = cv.toDataURL("image/jpeg", 0.86);
      const voll = AKTE.d.werbung.length > 2;
      AKTE.aendere(a => {
        if (a.werbung.length > 2) a.werbung.shift();
        a.werbung.push(bild);
      });
      gemacht = Math.min(2, AKTE.d.werbung.length);
      k.stand(gemacht);
      q(".akte").hidden = true;
      k.melde(
        voll
          ? "Drei Bilder passen in die Akte. Das älteste ist dafür verschwunden."
          : gemacht < 2
            ? "Das erste Bild ist in der Akte. Mach noch eines mit anderem Licht oder von einer anderen Seite."
            : "Zwei Bilder sind in der Akte. Mehr geht auch.",
        "ja",
      );
      if (gemacht == 2) gut();
    };
    if (!film) {
      k.stand(gemacht);
      if (gemacht == 2) gut();
    }
  },
});

/* ---------- Plakat ---------- */
SPIELKASTEN("e46", "edi-plakat", {
  titel: "Plakat",
  bau(el, d, gut, k) {
    el.innerHTML = `<div class="e6-plakat"><div><div class="e6-blatt"><iframe title="Vorschau des Plakats" tabindex="-1"></iframe></div><div class="e6-knoepfe unter"><button type="button" class="druck">Drucken oder als PDF</button></div></div><div class="e6-wahl"><fieldset data-p="art"><legend>Vorlage</legend>${AKTENDRUCK.PLAKATE.map((t, i) => `<button type="button" data-w="${i + 1}">${t}</button>`).join("")}</fieldset><fieldset data-p="bild"><legend>Bild</legend><span></span></fieldset><label class="pm-l">Name<input type="text" data-t="produkt" maxlength="26" autocomplete="off"></label><label class="pm-l">Werbespruch<input type="text" data-t="spruch" maxlength="40" autocomplete="off"></label><fieldset class="drei"><legend>Drei Vorteile</legend>${[0, 1, 2].map(i => `<input type="text" data-t="vorteile.${i}" maxlength="48" autocomplete="off" aria-label="Vorteil ${i + 1}">`).join("")}</fieldset></div></div>${k.fuss(0, "Alles kommt aus deiner Akte. Änderst du hier etwas, steht es auch dort.")}`;
    const q = s => el.querySelector(s);
    const r = q("iframe");
    let warte = 0;
    const passe = () => {
      const w = q(".e6-blatt").clientWidth;
      r.style.transform = `scale(${w / 793.7})`; // A4 bei 96 dpi: 793,7 × 1122,5 Bildpunkte
    };
    const male = () => {
      const a = AKTE.d;
      r.srcdoc = AKTENDRUCK.plakat(a);
      el.querySelectorAll("[data-p=art] button").forEach(b =>
        b.setAttribute("aria-pressed", a.plakat.art == b.dataset.w),
      );
      const L = a.werbung.length ? a.werbung : [];
      q("[data-p=bild] span").innerHTML = L.length
        ? L.map(
            (b, i) =>
              `<button type="button" class="bild" data-b="${i}" aria-pressed="${a.plakat.bild == i}" aria-label="Bild ${i + 1}"><img src="${b}" alt=""></button>`,
          ).join("")
        : "<small>Mach zuerst Fotos im Fotostudio aus Stunde 12.</small>";
      el.querySelectorAll("[data-b]").forEach(
        b => (b.onclick = () => (AKTE.aendere(x => (x.plakat.bild = +b.dataset.b), "text"), male())),
      );
      el.querySelectorAll("[data-t]").forEach(f => {
        if (f != document.activeElement) f.value = f.dataset.t.split(".").reduce((o, s) => o?.[s], a) || "";
      });
      passe();
    };
    el.querySelectorAll("[data-p=art] button").forEach(
      b => (b.onclick = () => (AKTE.aendere(x => (x.plakat.art = +b.dataset.w), "text"), male())),
    );
    el.querySelectorAll("[data-t]").forEach(
      f =>
        (f.oninput = () => {
          AKTE.aendere(x => {
            const L = f.dataset.t.split(".");
            const z = L.pop();
            L.reduce((o, s) => o[s], x)[z] = f.value;
          }, "text");
          clearTimeout(warte);
          warte = setTimeout(() => el.isConnected && (r.srcdoc = AKTENDRUCK.plakat(AKTE.d)), 350);
        }),
    );
    q(".druck").onclick = () => {
      AKTENDRUCK.plakatDruck(AKTE.d);
      k.melde("Im Druckfenster kannst du auch „Als PDF speichern“ wählen. Ränder: keine.", "ja");
      gut();
    };
    new ResizeObserver(passe).observe(q(".e6-blatt"));
    W46.hoer(el, art => !art && male());
    male();
  },
});

/* ---------- Messe ---------- */
SPIELKASTEN("e46", "edi-messe", {
  titel: "Erfindermesse",
  bau(el, d, gut, k) {
    const halb = (d.minuten * 60) / 2;
    const L = [0, 1, 2].map(() => ({ n: "", w: "", t: "" }));
    let teil = 0;
    el.innerHTML = `<div class="e6-messe"><div><div class="e6-ring"></div><p class="e6-dran"></p><div class="e6-knoepfe"><button type="button" class="los">Start</button><button type="button" class="hell wechsel">Wechsel</button></div></div><section><h4>Deine 100 Edi-Taler</h4><p>In welche Erfindungen steckst du dein Geld? Die eigene Firma zählt nicht.</p><ol>${L.map((_, i) => `<li><input type="text" data-n="${i}" maxlength="40" placeholder="Produkt" aria-label="Produkt ${i + 1}" autocomplete="off"><input type="text" data-w="${i}" inputmode="numeric" maxlength="3" placeholder="Taler" aria-label="Taler für Produkt ${i + 1}" autocomplete="off"><input type="text" data-t="${i}" maxlength="90" placeholder="Weil …" aria-label="Grund ${i + 1}" autocomplete="off"></li>`).join("")}</ol><p class="summe" role="status"></p></section></div>${k.fuss(0)}`;
    const q = s => el.querySelector(s);
    const u = W85.uhr({
      el,
      sek: halb,
      tick: r => (q(".e6-ring").innerHTML = W85.ring(r, halb)),
      ende: () => wechsel(),
    });
    const sag = () => {
      q(".e6-dran").innerHTML = teil
        ? "<b>Halbzeit 2:</b> Wer besucht hat, steht jetzt am Stand."
        : "<b>Halbzeit 1:</b> Eine Hälfte der Firma bleibt am Stand, die andere besucht.";
      q(".wechsel").hidden = teil > 0;
      q(".los").textContent = "Start";
    };
    const wechsel = () => {
      u.halt();
      if (teil) {
        q(".los").textContent = "Start";
        return k.melde(
          "Die Messe ist vorbei. Trag deine Taler ein und gib die Zettel bei den Firmen ab.",
          "ja",
        );
      }
      teil = 1;
      u.stell(halb);
      sag();
      k.melde("Wechsel! Tauscht die Plätze.", "ja");
    };
    q(".wechsel").onclick = wechsel;
    q(".los").onclick = () => {
      if (u.an) u.halt();
      else u.start();
      q(".los").textContent = u.an ? "Pause" : "Start";
    };
    const pruef = () => {
      const S = L.reduce((s, x) => s + (+x.w || 0), 0);
      const zwei = L.filter(x => x.n.trim() && +x.w > 0).length;
      const grund = L.filter(x => +x.w > 0).every(x => x.t.trim().length > 4);
      q(".summe").className = "summe " + (S == 100 ? "ja" : S > 100 ? "nein" : "");
      q(".summe").textContent =
        S > 100
          ? `Das sind ${S - 100} Taler zu viel.`
          : S < 100
            ? `Noch ${100 - S} Taler übrig.`
            : zwei < 2
              ? "Verteile sie auf mindestens zwei Produkte."
              : grund
                ? "Alle Taler verteilt. Sag den Firmen, warum!"
                : "Schreib zu jedem Produkt einen Grund.";
      if (S == 100 && zwei > 1 && grund) gut();
    };
    for (const f of ["n", "w", "t"])
      el.querySelectorAll(`[data-${f}]`).forEach(
        x => (x.oninput = () => ((L[x.dataset[f]][f] = x.value), pruef())),
      );
    u.stell(halb);
    sag();
    pruef();
  },
});

/* ---------- Abgabe ---------- */
SPIELKASTEN("e46", "edi-abgabe", {
  titel: "Abgabe",
  bau(el, d, gut, k) {
    let gesichert = false;
    el.innerHTML = `<div class="e6-abgabe"><section class="e6-stand"></section><section><h4>Das gibst du ab</h4><ul class="e6-haken">${d.liste.map(t => `<li><label class="pm-haken"><input type="checkbox"><span>${t}</span></label></li>`).join("")}</ul><p class="e6-knoepfe"><button type="button" class="sichern">Akte speichern</button></p></section></div>${k.fuss(0)}`;
    const q = s => el.querySelector(s);
    const pruef = () => {
      const offen = [...el.querySelectorAll(".e6-haken input")].filter(h => !h.checked).length;
      if (!gesichert) return k.melde("Speichere deine Akte ein letztes Mal.");
      if (offen) return k.melde(offen == 1 ? "Noch ein Häkchen." : `Noch ${offen} Häkchen.`);
      k.melde("Alles abgegeben. Edi zieht vor dir die Mütze.", "ja");
      gut();
    };
    const male = () => {
      const a = AKTE.d;
      const B = AKTENBLAETTER;
      const S = B.lage(a);
      const offen = B.REIHE.filter(x => !S[x][0]);
      q(".e6-stand").innerHTML = !a.da
        ? '<h4>Deine Akte</h4><p>Es ist keine Akte offen.</p><p><button type="button" class="hell oeffne">Akte öffnen</button></p>'
        : `<h4>Deine Akte</h4><div class="pm-balken" role="img" aria-label="${B.REIHE.length - offen.length} von ${B.REIHE.length} Blättern"><i style="width:${(100 * (B.REIHE.length - offen.length)) / B.REIHE.length}%"></i></div>${
            offen.length
              ? `<p>Hier fehlt noch etwas:</p><ul class="fehlt">${offen
                  .slice(0, 4)
                  .map(
                    x =>
                      `<li><button type="button" class="hell" data-auf="${x}">${B[x].n}</button><small>${S[x][1]}</small></li>`,
                  )
                  .join(
                    "",
                  )}</ul>${offen.length > 4 ? `<p><small>und ${offen.length - 4} weitere</small></p>` : ""}`
              : "<p><b>Alle Blätter sind vollständig.</b> Respekt!</p>"
          }`;
      q(".oeffne")?.addEventListener("click", () => AKTE.oeffnen((t, ok) => !ok && k.melde(t, "nein")));
      el.querySelectorAll("[data-auf]").forEach(b => (b.onclick = () => AKTE.auf(b.dataset.auf)));
      k.passt();
    };
    q(".sichern").onclick = () => {
      if (!AKTE.d.da) return k.melde("Öffne zuerst deine Akte.", "nein");
      AKTE.speichern();
      gesichert = true;
      pruef();
    };
    el.querySelectorAll(".e6-haken input").forEach(h => (h.onchange = pruef));
    W46.hoer(el, art => {
      if (!art || art == "text") male();
      if (!art || art == "text") gesichert = false;
    });
    male();
    pruef();
  },
});

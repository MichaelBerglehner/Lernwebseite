/* Spiele für Modul 2.2.1 (Tabellenkalkulation I: Wiebke ist unschuldig), erster Teil: Formeln lesen, planen und bauen.
   Der zweite Teil (Uhrzeiten, Sortieren, Farben, Formate, Blätter) steht in werkzeuge-2-2-1-daten.js.
   TABSPIEL hilft auch den Spielen von Modul 2.2.2.

   Eine kleine Tabelle gibt man in allen Spielen gleich an:
     blatt: { zellen: { A1: "Speise", B2: 80, D2: "=B2-C2" }, kopf: [1], format: { F: "0,00 €" }, breit: { A: 9 }, name }
     kopf: Zeilen, die wie eine Überschrift aussehen. format: Zahlenformat je Spalte ("F") oder Zelle ("F2"), deutsch
     geschrieben. breit: Breite einer Spalte in Zeichen

   luegendetektor  Eine Zelle behauptet etwas. Stimmt das? runden: [{ z: "D2", sagt: "12", wahl: ["8", "9"], warum }]
                   sagt ist die Behauptung, der wahre Wert wird ausgerechnet. wahl: weitere falsche Antworten, wenn gelogen ist
   datenfluss      Datenflussdiagramm zusammensetzen: aufgaben: [{ t, f: "=AUFRUNDEN(B1/B2;0)", namen: { B1: "Schinken" },
                   aus: "Flüge", werte: { B1: 35 }, falsch: [["konst", "100"]], danach }]
                   oder die Formel dazu finden: { art: "formel", t, f, namen, aus, werte, wahl: ["falsch", "falsch"], danach }
   anzeige         Anzeige und gespeicherter Wert. Alles steht fest
   zaehlenwenn     ZÄHLENWENN und SUMMEWENN Zeile für Zeile. runden: [{ t, fn, teile: [[Name, richtig, falsch, …], …], danach }]
   stempel         Bedingungen anwenden. faelle: [{ f: "B1<=74", feld: "Gewicht in mg", ja, nein, werte: [20, 74, 75] }]
   planfeld        Struktogramm füllen: runden: [{ t, f: '=WENN(B1<=74;"tragbar";"zu schwer")', namen: { B1: "Gewicht" },
                   falsch: ["B1>74"], werte: [20, 74, 75], danach }]  Jede Lösung, die mit allen werten stimmt, zählt
   wennbau         Formel aus Teilen bauen: blatt, runden: [{ t, z: "C2:C5", geruest: "=WENN(□;□;□)", teile: [richtig der
                   Reihe nach], falsch: [], danach, plan: false }]
   tippformel      Formel selbst tippen: blatt, runden: [{ t, z: "D2:D5", soll: "=B2*C2", muss, tipp, danach }]

   In den Inhalten heißt der Schritt { art: "spiel", name: "luegendetektor", daten: {...} }. {Start > Sortieren} wird in allen
   Texten zum Klickweg. Die Bausteine kommen aus spielkasten.js, das Aussehen steht in css/tabelle.css (Tabellen, Pläne,
   Formeln) und css/wiebke-werkzeuge.css. */
const TABSPIEL = (() => {
  const T = TABELLE;
  const FIG = "bilder/figuren/";
  const esc = t =>
    String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Figur mit Sprechblase über einem Spiel
  const ruf = (wer, text) =>
    `<div class="xt-ruf"><img src="${FIG}${wer}.svg" alt=""><p class="xt-blase">${text}</p></div>`;
  const sag = (el, text, wer) => {
    el.querySelector(".xt-blase").innerHTML = text;
    if (wer) el.querySelector(".xt-ruf img").src = `${FIG}${wer}.svg`;
  };

  /* Formel farbig schreiben. farben sammelt, welche Adresse welche Farbe hat, wie in Excel beim Bearbeiten */
  const bunt = (f, farben) =>
    String(f).replace(
      /("[^"]*"?)|((?:'[^']+'!|[A-Za-zÄÖÜäöü][\wÄÖÜäöüß]*!)?\$?[A-Z]{1,2}\$?\d+(?::\$?[A-Z]{1,2}\$?\d+)?(?![\w(]))|([A-ZÄÖÜ][A-ZÄÖÜ0-9.]+)(?=\()|([<>=&]+|[^"<>&])/g,
      (m, text, ref, fn) => {
        if (text) return `<i class="f-t">${esc(text)}</i>`;
        if (fn) return `<b class="f-f">${fn}</b>`;
        if (ref) {
          const k = ref.replace(/\$/g, "");
          const n = farben ? (farben[k] ??= (Object.keys(farben).length % 5) + 1) : 0;
          return `<i class="f-r${n ? " r" + n : ""}">${esc(ref)}</i>`;
        }
        // Lange Formeln brechen hinter einem Strichpunkt um
        return m == ";" ? ";<wbr>" : esc(m);
      },
    );
  const formel = (f, farben) => `<code class="xt-formel">${bunt(f, farben)}</code>`;

  /* ---------- Kleine Tabelle ---------- */
  const code = (b, a) => b.format?.[a] || b.format?.[a.replace(/\d+/, "")] || "Standard";
  const zeig = (werk, b, a, blatt = "Blatt") => T.zeig(werk.wert(blatt, a), code(b, a)).t;
  const masse = b => {
    const O = Object.keys(b.zellen).map(T.ort);
    return [b.sp || Math.max(...O.map(o => o.s)), b.ze || Math.max(...O.map(o => o.z))];
  };
  const werkAus = b => new T.Werk({ Blatt: b.zellen });
  /* o: { werk, blatt, klasse(Adresse) → CSS-Klassen, inhalt(Adresse) → HTML oder undefined, knopf: true (Zellen sind
     Knöpfe), leiste: HTML der Bearbeitungsleiste } */
  function tabelle(b, o = {}) {
    const werk = o.werk || werkAus(b);
    const [S, Z] = masse(b);
    const sp = Array.from({ length: S }, (_, i) => T.buch(i + 1));
    const zelle = a => {
      const eigen = o.inhalt?.(a);
      const v = werk.wert(o.blatt || "Blatt", a);
      const t = eigen ?? esc(zeig(werk, b, a, o.blatt));
      const art = typeof v == "number" || v instanceof T.Fehler ? "n" : "";
      const k = [art, (b.kopf || []).includes(T.ort(a).z) ? "k" : "", o.klasse?.(a) || ""]
        .filter(Boolean)
        .join(" ");
      return o.knopf
        ? `<td class="${k}"><button type="button" data-z="${a}" aria-label="${a}: ${esc(zeig(werk, b, a, o.blatt)) || "leer"}">${t}</button></td>`
        : `<td class="${k}" data-z="${a}">${t}</td>`;
    };
    return `<div class="xt-blatt"${o.extra || ""}>${o.leiste ? `<div class="xt-leiste">${o.leiste}</div>` : ""}<table><colgroup><col class="xt-nr">${sp.map(x => `<col${b.breit?.[x] ? ` style="width:${b.breit[x]}ch"` : ""}>`).join("")}</colgroup><thead><tr><th></th>${sp.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${Array.from({ length: Z }, (_, z) => `<tr data-zeile="${z + 1}"><th scope="row">${z + 1}</th>${sp.map(x => zelle(x + (z + 1))).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  // Welche Farbe hat eine Zelle, wenn die Formel gerade bearbeitet wird?
  const farbklasse = farben => a => {
    for (const [r, n] of Object.entries(farben))
      if (!r.includes("!") && T.zellen(r).includes(a)) return "r" + n;
    return "";
  };

  /* ---------- Eine getippte Formel prüfen, mit denselben Regeln wie beim Excel-Check ---------- */
  // 0,00 "mg" wird zu 0.00 "mg", so steht es in der Datei
  const dateicode = c =>
    c
      .replace(/"[^"]*"|[.,TJ]/g, m => (m[0] == '"' ? m : { ".": ",", ",": ".", T: "d", J: "y" }[m]))
      .replace(/Standard/, "General");
  function mappe(blaetter) {
    const stile = [{ code: "General", fuellung: "", rahmen: {}, gesperrt: true }];
    const nr = c => {
      const i = stile.findIndex(s => s.code == c);
      return i < 0 ? stile.push({ ...stile[0], code: c }) - 1 : i;
    };
    const B = Object.entries(blaetter).map(([name, b]) => ({
      name,
      zellen: new Map(
        Object.entries(b.zellen).map(([a, v]) => [
          a,
          {
            ...(typeof v == "string" && v[0] == "=" ? { f: T.lies(v) } : { w: v }),
            stil: nr(dateicode(code(b, a))),
          },
        ]),
      ),
      bedingt: [],
      gueltig: [],
      verbunden: [],
      zeilenAus: new Set(),
      diagramme: [],
    }));
    const d = { blaetter: B, stile, B: B[0] };
    d.werk = new T.Werk(
      Object.fromEntries(B.map(x => [x.name, { hol: (s, z) => x.zellen.get(T.name(s, z)) }])),
    );
    return d;
  }
  /* Ergebnis: { ok, m: Hinweis, d: Mappe mit der eingetragenen Formel } */
  function pruefe(blaetter, z, ein, soll, regel = {}) {
    let f;
    try {
      f = T.lies(ein);
    } catch (e) {
      if (!(e instanceof T.Fehler)) throw e;
      return { ok: false, m: e.message, syntax: true };
    }
    const d = mappe(blaetter);
    const Z = T.zellen(z);
    const o = T.ort(Z[0]);
    for (const a of Z) {
      const p = T.ort(a);
      const alt = d.B.zellen.get(a);
      d.B.zellen.set(a, { f: T.schieb(f, p.s - o.s, p.z - o.z), stil: alt?.stil || 0 });
    }
    const m = EXCELCHECK.REGELN.formel(d, { z, soll, ...regel });
    d.werk.neu();
    return { ok: m === true, m: m === true ? "" : DATEICHECK.weg(m), d };
  }

  // {Start > Sortieren} wird in allen Texten zum Klickweg
  const neu = (name, o, klasse = "w22") =>
    SPIELKASTEN(klasse, name, {
      ...o,
      tipps: o.tipps && (d => o.tipps(d || {}).map(t => (typeof t == "string" ? DATEICHECK.weg(t) : t))),
      bau: (el, d, gut, k) => o.bau(el, d, gut, { ...k, melde: (t, a) => k.melde(DATEICHECK.weg(t), a) }),
    });
  // Klick, Enter und Leertaste auf Teilen einer Zeichnung
  const waehlbar = (el, wahl, f) => {
    el.addEventListener("click", e => {
      const t = e.target.closest(wahl);
      if (t && el.contains(t)) f(t, e);
    });
    el.addEventListener("keydown", e => {
      if (e.key != "Enter" && e.key != " ") return;
      const t = e.target.closest(wahl);
      if (!t || t.tagName == "BUTTON") return;
      e.preventDefault();
      e.stopPropagation();
      f(t, e);
    });
  };
  const wackel = (x, k) => {
    x.classList.add("wackel");
    k.warte(350, () => x.classList.remove("wackel"));
  };
  return {
    T,
    FIG,
    esc,
    ruf,
    sag,
    bunt,
    formel,
    tabelle,
    zeig,
    code,
    masse,
    werkAus,
    farbklasse,
    mappe,
    pruefe,
    neu,
    waehlbar,
    wackel,
  };
})();

/* ---------- Lügendetektor: Stimmt, was die Zelle sagt? ---------- */
TABSPIEL.neu("luegendetektor", {
  titel: "Lügendetektor",
  tipps: d => [
    "Rechne selbst nach: Lies die Formel von links nach rechts und such dir zu jeder Adresse die Zahl in der Tabelle. Die Farben helfen dir dabei.",
    el => {
      const r = d.runden[+el.querySelector(".wi-lueg")?.dataset.i || 0];
      return r.tipp || `Schau dir ${r.z} genau an. ${r.warum}`;
    },
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const werk = S.werkAus(d.blatt);
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-lueg"><div class="wi-lueg-links"></div><div class="wi-geraet"><svg viewBox="0 0 240 128" aria-hidden="true"><path class="wi-skala" d="M22 116A98 98 0 0 1 218 116"/><path class="wi-gruen" d="M22 116A98 98 0 0 1 82 26"/><path class="wi-rot" d="M158 26A98 98 0 0 1 218 116"/><g class="wi-nadel"><path d="M120 116L116 40h8z"/></g><circle cx="120" cy="116" r="10"/></svg><p class="wi-aussage"></p><div class="wi-unten"></div></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const nadel = w => (q(".wi-nadel").style.transform = `rotate(${w}deg)`);
    function runde() {
      const r = R[i];
      const f = d.blatt.zellen[r.z];
      const wahr = S.zeig(werk, d.blatt, r.z);
      const luegt = wahr != r.sagt;
      const farben = {};
      const text = S.bunt(f, farben);
      const klasse = S.farbklasse(farben);
      let patzer = false;
      q(".wi-lueg").dataset.i = i;
      q(".wi-lueg-links").innerHTML = S.tabelle(d.blatt, {
        werk,
        klasse: a => (a == r.z ? "ziel" : klasse(a)),
        // Formeln, die noch drankommen, verraten ihr Ergebnis nicht
        inhalt: a => (a == r.z || R.slice(i).some(x => x.z == a) ? "?" : undefined),
        leiste: `<b>${r.z}</b><span class="fx">fx</span><code class="xt-formel">${text}</code>`,
      });
      q(".wi-aussage").innerHTML = `<b>${r.z}</b> sagt: „In mir steht <b>${S.esc(r.sagt)}</b>.“`;
      nadel(0);
      q(".wi-unten").innerHTML =
        `<div class="sp-wahl"><button type="button" data-w="0">Stimmt</button><button type="button" data-w="1">Gelogen!</button></div>`;
      k.melde(i ? "Und die nächste Zelle?" : "Rechne nach. Stimmt die Aussage?");
      q(".wi-unten").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (b.dataset.w !== undefined) {
          if (!!+b.dataset.w != luegt) {
            patzer = true;
            b.disabled = true;
            S.wackel(q(".wi-geraet"), k);
            return k.melde(`Noch einmal rechnen! ${r.tipp || "Schau dir die farbigen Zellen an."}`, "nein");
          }
          nadel(luegt ? 52 : -52);
          if (!luegt) return fertig(`Die Wahrheit! ${r.warum}`);
          const W = k.misch([wahr, ...(r.wahl || [])]);
          q(".wi-unten").innerHTML =
            `<p class="wi-frage">Erwischt! Was steht wirklich in ${r.z}?</p><div class="sp-wahl">${W.map(w => `<button type="button" data-t="${S.esc(w)}">${S.esc(w) || "nichts"}</button>`).join("")}</div>`;
          k.melde("");
          return;
        }
        if (b.dataset.t != wahr) {
          patzer = true;
          b.disabled = true;
          return k.melde("Das steht dort auch nicht.", "nein");
        }
        fertig(r.warum);
      };
      function fertig(t) {
        if (patzer) fehler++;
        i++;
        k.stand(i);
        q(".wi-unten").innerHTML = "";
        const z = q(`[data-z="${r.z}"]`);
        z.textContent = wahr || "leer";
        z.classList.add("richtig");
        if (i == R.length) {
          k.melde(
            `${k.sterne(1 - fehler / R.length)} ${t} ${d.ende || "Alle Aussagen sind überprüft."}`,
            "ja",
          );
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Nächste Zelle", runde);
      }
    }
    runde();
  },
});

/* ---------- Datenflussdiagramme bauen ---------- */
TABSPIEL.neu("datenfluss", {
  titel: "Datenfluss",
  tipps: () => [
    "Fang oben an: Oben fließen die Angaben hinein (blaue Kästen), unten kommt das Ergebnis heraus (grüner Kasten).",
    "Was rechnest du zuerst? Dieser Schritt steht ganz oben. Sein Ergebnis fließt in den nächsten.",
    el => el.querySelector(".wi-fluss")?.dataset.tipp || "Lies die Aufgabe noch einmal Satz für Satz.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const T = S.T;
    const A = d.aufgaben;
    let n = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-fluss"><div class="wi-fluss-bild"></div><div class="wi-fluss-rechts"><p class="wi-auftrag"></p><div class="wi-teile"></div><div class="wi-danach"></div></div></div>${k.fuss(A.length, "")}`;
    const q = s => el.querySelector(s);
    const weiter = t => {
      n++;
      k.stand(n);
      if (n == A.length) {
        k.melde(`${k.sterne(1 - fehler / (A.length * 2))} ${t}`, "ja");
        return gut();
      }
      k.melde(t, "ja");
      k.weiter("Nächste Aufgabe", runde);
    };
    function runde() {
      const a = A[n];
      q(".wi-auftrag").innerHTML = `<b>${n + 1}.</b> ${a.t}`;
      q(".wi-danach").innerHTML = "";
      q(".wi-fluss").dataset.tipp = a.tipp || "";
      (a.art == "formel" ? suche : baue)(a);
    }
    // Zum fertigen Diagramm die passende Formel finden
    function suche(a) {
      q(".wi-fluss-bild").innerHTML = PLAENE.fluss(a.f, { namen: a.namen, aus: a.aus, werte: a.werte });
      q(".wi-teile").innerHTML = `<div class="wi-formeln">${k
        .misch([a.f, ...a.wahl])
        .map(f => `<button type="button" data-f="${S.esc(f)}">${S.formel(f)}</button>`)
        .join("")}</div>`;
      k.melde("Welche Formel gehört zu diesem Diagramm?");
      q(".wi-teile").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (b.dataset.f != a.f) {
          fehler++;
          b.disabled = true;
          return k.melde(
            "Geh das Diagramm von oben nach unten durch: Was wird zuerst gerechnet? Und was kommt zuletzt?",
            "nein",
          );
        }
        q(".wi-teile").onclick = null;
        q(".wi-teile")
          .querySelectorAll("button")
          .forEach(x => (x == b ? b.classList.add("ja") : x.remove()));
        weiter(a.danach || "Passt genau!");
      };
    }
    // Teile in die leeren Plätze setzen
    function baue(a) {
      const P = PLAENE.knoten(a.f, { namen: a.namen, aus: a.aus });
      const C = k.misch([
        ...P.N.map(x => ({ t: x.t, art: x.art, e: x.e })),
        ...(a.falsch || []).map(([art, t]) => ({
          art,
          t,
          e:
            art == "konst"
              ? { n: "zahl", w: +t.replace(",", ".") }
              : art == "fn"
                ? /^[A-ZÄÖÜ]/.test(t)
                  ? { n: "fn", w: t }
                  : { n: "op", o: t }
                : { n: "ref", s: 99, z: 1 },
        })),
      ]);
      const sitzt = {}; // Nummer des Platzes → Nummer des Teils
      let hand = null;
      k.melde("Tippe auf ein Teil und dann auf seinen Platz im Diagramm.");
      const NAME = { ein: "Eingabe", konst: "feste Zahl", fn: "Rechenschritt", aus: "Ausgabe" };
      const male = () => {
        const voll = Object.fromEntries(Object.entries(sitzt).map(([p, c]) => [p, C[c].t]));
        q(".wi-fluss-bild").innerHTML = PLAENE.fluss(a.f, {
          namen: a.namen,
          aus: a.aus,
          luecken: true,
          voll,
        });
        if (hand != null)
          q(".wi-fluss-bild")
            .querySelectorAll(".pl-k")
            .forEach(g =>
              g.classList.toggle("pl-passt", P.N[g.dataset.k].art == C[hand].art && !(g.dataset.k in sitzt)),
            );
        const belegt = new Set(Object.values(sitzt));
        q(".wi-teile").innerHTML =
          `<div class="wi-chips">${C.map((c, i) => `<button type="button" class="wi-chip pl-c-${c.art}" data-c="${i}" aria-pressed="${hand == i}"${belegt.has(i) ? " disabled" : ""} title="${NAME[c.art]}">${S.esc(c.t)}</button>`).join("")}</div>`;
        k.passt();
      };
      // Aus den eingesetzten Teilen wieder eine Formel machen und mit mehreren Zahlen vergleichen
      const rechne = (p, w) => {
        const c = C[sitzt[p.i]].e;
        const K = p.k.map(x => rechne(x, w));
        if (p.art == "aus") return K[0];
        if (c.n == "op") return { ...c, a: { n: "kl", a: K[0] }, b: { n: "kl", a: K[1] } };
        if (c.n == "fn") return { ...c, A: K };
        return c;
      };
      const pruefe = () => {
        if (C[sitzt[P.A.i]].t != P.A.t) return false;
        const baum = rechne(P.A);
        return [1, 1.31, 0.47].every((m, j) => {
          const z = Object.fromEntries(
            Object.entries(a.werte).map(([ad, v]) => [ad, +(v * m + j).toFixed(3)]),
          );
          const werk = new T.Werk({ Blatt: z });
          const r = f => {
            try {
              return werk.rechne(f, "Blatt");
            } catch (e) {
              return e;
            }
          };
          return EXCELCHECK.gleich(r(baum), r(T.lies(a.f)));
        });
      };
      q(".wi-teile").onclick = e => {
        const b = e.target.closest("[data-c]");
        if (!b || b.disabled) return;
        hand = hand == b.dataset.c ? null : +b.dataset.c;
        male();
        q(`[data-c="${b.dataset.c}"]`).focus({ preventScroll: true });
      };
      const platz = g => {
        const p = +g.dataset.k;
        if (p in sitzt) {
          delete sitzt[p];
          k.melde("Zurückgelegt.");
          return male();
        }
        if (hand == null) return k.melde("Nimm zuerst rechts ein Teil.", "nein");
        if (C[hand].art != P.N[p].art)
          return k.melde(
            `Hier gehört ${{ ein: "ein blauer Kasten hin: eine Angabe", konst: "ein graues Schild hin: eine feste Zahl", fn: "ein orangefarbenes Oval hin: ein Rechenschritt", aus: "der grüne Kasten hin: das Ergebnis" }[P.N[p].art]}.`,
            "nein",
          );
        sitzt[p] = hand;
        hand = null;
        male();
        if (Object.keys(sitzt).length < P.N.length) return k.melde("");
        if (!pruefe()) {
          fehler++;
          const f = P.N.filter(x => C[sitzt[x.i]].t != x.t);
          f.forEach(x => q(`.wi-fluss-bild [data-k="${x.i}"]`).classList.add("pl-falsch"));
          return k.melde(
            `${a.nein || "So kommt etwas anderes heraus. Die roten Teile sitzen noch falsch."} Tippe sie an, dann kommen sie zurück.`,
            "nein",
          );
        }
        q(".wi-fluss-bild").onclick = null;
        q(".wi-fluss-bild").innerHTML = PLAENE.fluss(a.f, { namen: a.namen, aus: a.aus, werte: a.werte });
        q(".wi-fluss-bild").classList.add("fliesst");
        q(".wi-teile").innerHTML = "";
        q(".wi-danach").innerHTML =
          `<p class="wi-klein">So fließen die Zahlen. Und so sieht es in Excel aus:</p>${S.formel(a.f)}`;
        weiter(a.danach || "Das Diagramm stimmt!");
      };
      const bild = q(".wi-fluss-bild");
      bild.classList.remove("fliesst");
      bild.onclick = e => {
        const g = e.target.closest("[data-k]");
        if (g) platz(g);
      };
      bild.onkeydown = e => {
        const g = e.target.closest("[data-k]");
        if (g && (e.key == "Enter" || e.key == " ")) {
          e.preventDefault();
          e.stopPropagation();
          platz(g);
        }
      };
      male();
    }
    runde();
  },
});

/* ---------- Die Lupe: Was steht wirklich in der Zelle? ---------- */
TABSPIEL.neu("anzeige", {
  titel: "Anzeige oder Wert?",
  tipps: () => [
    "Jede Zelle hat zwei Seiten: Was du siehst, ist die Anzeige. Was Excel gespeichert hat, ist der Wert. Gerechnet wird immer mit dem Wert.",
    "Ein Format ist wie eine Brille: Es ändert, was du siehst, aber nicht die Zelle. Eine Formel oder eine neue Eingabe ändert den Wert.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const F = [
      [
        "Du klickst zweimal auf „Dezimalstelle löschen“.",
        0,
        "Es sieht nur kürzer aus. Der Wert ist noch da.",
      ],
      [
        "Du schreibst <b>=RUNDEN(B2;0)</b> in eine Zelle.",
        1,
        "RUNDEN liefert eine neue Zahl, und mit ihr rechnet Excel weiter.",
      ],
      ["Du stellst das Format „Währung“ ein.", 0, "Ein € und zwei Kommastellen, mehr ändert sich nicht."],
      ["Du löschst 2,4 und tippst 2 ein.", 1, "Jetzt steht wirklich eine andere Zahl in der Zelle."],
    ];
    el.innerHTML = `<div class="wi-lupe"><div class="wi-lupe-links"></div><div class="wi-lupe-rechts"></div></div>${k.fuss(3, "")}`;
    const q = s => el.querySelector(s);
    const male = (z, offen, stellen) => {
      const b = { zellen: z, kopf: [1], breit: { A: 11, B: 9 } };
      const werk = S.werkAus(b);
      q(".wi-lupe-links").innerHTML = S.tabelle(b, {
        werk,
        inhalt: a => {
          if (!/^B[234]$/.test(a)) return;
          const v = werk.wert("Blatt", a);
          const t = S.T.zeig(v, stellen ? "0,0" : "0").t;
          return `<button type="button" class="wi-glas${offen.has(a) ? " an" : ""}" data-l="${a}" aria-label="${a} unter die Lupe">${offen.has(a) ? `<small>gespeichert:</small> ${S.T.text(v)}` : t}</button>`;
        },
      });
    };
    const eins = {
      A1: "Krümel",
      B1: "in mg",
      A2: "links",
      B2: 2.4,
      A3: "rechts",
      B3: 2.4,
      A4: "zusammen",
      B4: "=B2+B3",
    };
    const zwei = { ...eins, B2: "=RUNDEN(2,4;0)", B3: "=RUNDEN(2,4;0)" };
    const offen = new Set();
    let stufe = 0;
    male(eins, offen, 1);
    q(".wi-lupe-rechts").innerHTML =
      `<p>Zwei Krümel wiegen je 2,4 mg. Dr. Brummer mag keine Kommas: „Weg damit!“</p><p><button type="button" class="laden wi-weg">,0 Dezimalstelle löschen</button></p>`;
    k.melde("Klicke auf den Knopf und schau, was mit der Summe passiert.");
    q(".wi-weg").onclick = () => {
      stufe = 1;
      male(eins, offen, 0);
      q(".wi-lupe-rechts").innerHTML =
        `<p><b>2 + 2 = 5?</b> Dr. Brummer freut sich: „Die Verteidigung kann nicht rechnen!“</p><p>Nimm die Lupe. Tippe auf alle drei Zahlen und lies, was wirklich gespeichert ist.</p>`;
      k.melde("");
    };
    q(".wi-lupe-links").onclick = e => {
      const b = e.target.closest("[data-l]");
      if (!b || !stufe) return;
      offen.add(b.dataset.l);
      male(stufe == 1 ? eins : zwei, offen, 0);
      if (offen.size < 3) return;
      if (stufe == 1) {
        k.stand(1);
        k.melde(
          "Excel hat richtig gerechnet: 2,4 + 2,4 = 4,8. Angezeigt wird 5. Nur die Anzeige lügt.",
          "ja",
        );
        k.weiter("Und mit RUNDEN?", () => {
          stufe = 2;
          offen.clear();
          male(zwei, offen, 0);
          q(".wi-lupe-rechts").innerHTML =
            `<p>Jetzt steht in B2 und B3 die Formel ${S.formel("=RUNDEN(2,4;0)")}</p><p>Schau wieder mit der Lupe nach.</p>`;
          k.melde("Tippe auf alle drei Zahlen.");
        });
      } else {
        k.stand(2);
        k.melde(
          "RUNDEN macht aus 2,4 wirklich eine 2. Jetzt stimmt die Summe mit der Anzeige überein.",
          "ja",
        );
        k.weiter("Jetzt du", fragen);
        stufe = 0;
      }
    };
    function fragen() {
      let i = 0;
      let fehler = 0;
      const zeig = () => {
        q(".wi-lupe-rechts").innerHTML =
          `<p class="wi-frage"><b>${i + 1}.</b> ${F[i][0]}</p><div class="sp-wahl"><button type="button" data-w="0">Nur die Anzeige ändert sich</button><button type="button" data-w="1">Der Wert ändert sich</button></div>`;
        k.passt();
      };
      k.melde("Was ändert sich?");
      zeig();
      q(".wi-lupe-rechts").onclick = e => {
        const b = e.target.closest("[data-w]");
        if (!b || b.disabled) return;
        if (+b.dataset.w != F[i][1]) {
          fehler++;
          b.disabled = true;
          return k.melde("Überleg noch einmal: Womit rechnet Excel danach weiter?", "nein");
        }
        const t = F[i][2];
        i++;
        if (i < F.length) {
          k.melde(t, "ja");
          return zeig();
        }
        q(".wi-lupe-rechts").innerHTML =
          `<p class="wi-merk"><b>Merke:</b> Ein Format ändert nur, was du siehst. RUNDEN ändert den Wert.</p>`;
        k.stand(3);
        k.melde(`${k.sterne(1 - fehler / F.length)} ${t}`, "ja");
        gut();
      };
    }
  },
});

/* ---------- Zählwerk: ZÄHLENWENN und SUMMEWENN Zeile für Zeile ---------- */
TABSPIEL.neu("zaehlenwenn", {
  titel: "Zählwerk",
  tipps: () => [
    "ZÄHLENWENN braucht zwei Dinge: Wo soll gesucht werden? Und wonach? SUMMEWENN braucht noch einen dritten Bereich: Was wird zusammengezählt?",
    'Ein Wort als Suchkriterium steht in Anführungszeichen. Ein Vergleich auch: ">4".',
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const R = d.runden;
    const werk = S.werkAus(d.blatt);
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-zaehl"><div class="wi-zaehl-links"></div><div class="wi-zaehl-rechts"><p class="wi-auftrag"></p><div class="wi-bau"></div><div class="wi-zaehler" hidden><span>0</span></div></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    function runde() {
      const r = R[i];
      const wahl = r.teile.map(() => null);
      const M = r.teile.map(([, ...w]) => k.misch(w));
      let laeuft = false;
      const f = () => `=${r.fn}(${wahl.map((w, j) => w ?? r.teile[j][0]).join(";")})`;
      const male = () => {
        const farben = {};
        wahl.forEach((w, j) => w && /^\$?[A-Z]{1,2}\$?\d/.test(w) && (farben[w.replace(/\$/g, "")] = j + 1));
        q(".wi-zaehl-links").innerHTML = S.tabelle(d.blatt, { werk, klasse: S.farbklasse(farben) });
        q(".wi-bau").innerHTML =
          `<code class="xt-formel">=<b class="f-f">${r.fn}</b>(${wahl.map((w, j) => `<span class="wi-loch${w ? " voll r" + (j + 1) : ""}">${w ? S.esc(w) : r.teile[j][0]}</span>`).join(";")})</code>${M.map((W, j) => `<div class="wi-reihe"><span>${r.teile[j][0]}</span>${W.map(w => `<button type="button" data-j="${j}" data-w="${S.esc(w)}" aria-pressed="${wahl[j] == w}">${S.esc(w)}</button>`).join("")}</div>`).join("")}<p><button type="button" class="laden wi-los"${wahl.includes(null) ? " disabled" : ""}>Zähl los!</button></p>`;
        k.passt();
      };
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
      q(".wi-zaehler").hidden = true;
      k.melde("Stell die Formel zusammen.");
      male();
      q(".wi-bau").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled || laeuft) return;
        if (b.dataset.j) {
          wahl[b.dataset.j] = b.dataset.w;
          male();
          return q(`[data-j="${b.dataset.j}"][data-w="${CSS.escape(b.dataset.w)}"]`).focus({
            preventScroll: true,
          });
        }
        lauf();
      };
      function lauf() {
        let baum;
        try {
          baum = S.T.lies(f());
        } catch (x) {
          fehler++;
          return k.melde(x.message, "nein");
        }
        const [b0, k0, s0 = b0] = baum.A;
        const kr = S.T.krit(k0.n == "ref" ? werk.rechne(k0, "Blatt") : k0.w);
        const Z = S.T.zellen(S.T.deutsch(b0).replace(/\$/g, ""));
        const SZ = S.T.zellen(S.T.deutsch(s0).replace(/\$/g, ""));
        const sum = r.fn == "SUMMEWENN";
        const aus = q(".wi-zaehler");
        aus.hidden = false;
        aus.firstChild.textContent = "0";
        laeuft = true;
        let stand = 0;
        const schritt = j => {
          if (j == Z.length) {
            laeuft = false;
            return ende();
          }
          const z = q(`.wi-zaehl-links [data-z="${Z[j]}"]`);
          const ja = kr(werk.wert("Blatt", Z[j]));
          z?.classList.add(ja ? "treffer" : "daneben");
          if (ja) {
            const w = sum ? werk.wert("Blatt", SZ[j]) : 1;
            stand += typeof w == "number" ? w : 0;
            if (sum) q(`.wi-zaehl-links [data-z="${SZ[j]}"]`)?.classList.add("treffer");
            aus.firstChild.textContent = S.T.text(stand);
            aus.classList.remove("hopp");
            aus.getBoundingClientRect();
            aus.classList.add("hopp");
          }
          k.warte(d.tempo || 170, () => schritt(j + 1));
        };
        schritt(0);
        function ende() {
          const falsch = wahl.findIndex((w, j) => w != r.teile[j][1]);
          if (falsch >= 0) {
            fehler++;
            return k.melde(
              `Heraus kommt ${S.T.text(stand)}. ${r.nein?.[wahl[falsch]] || `Schau dir „${r.teile[falsch][0]}“ noch einmal an.`}`,
              "nein",
            );
          }
          i++;
          k.stand(i);
          q(".wi-bau").onclick = null;
          q(".wi-bau").innerHTML = S.formel(f());
          const t = r.danach || `Richtig, es sind ${S.T.text(stand)}.`;
          if (i == R.length) {
            k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${t}`, "ja");
            return gut();
          }
          k.melde(t, "ja");
          k.weiter("Weiter", runde);
        }
      }
    }
    runde();
  },
});

/* ---------- Der Stempel: eine Bedingung anwenden ---------- */
TABSPIEL.neu("stempel", {
  titel: "Richter Zwick stempelt",
  tipps: () => [
    "Lies das Vergleichszeichen laut: ≤ heißt „kleiner oder gleich“, < heißt „kleiner, aber nicht gleich“.",
    "Setz den Wert in die Frage ein. Kannst du mit Ja antworten? Dann gilt die linke Seite, sonst die rechte.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const L = d.faelle.flatMap((f, n) => f.werte.map(w => ({ ...f, w, n })));
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-stempel"><div class="wi-st-plan"></div><div class="wi-st-tisch"><div class="wi-st-karte"></div><div class="wi-st-knoepfe"></div></div></div>${k.fuss(L.length, "")}`;
    const q = s => el.querySelector(s);
    const wert = w => (typeof w == "string" ? `„${w}“` : S.T.text(w));
    function runde(neu) {
      const x = L[i];
      const ja = S.T.lies("=" + x.f);
      const stimmt = new S.T.Werk({ Blatt: { B1: x.w } }).rechne(ja, "Blatt");
      if (neu)
        q(".wi-st-plan").innerHTML = PLAENE.struktogramm(`=WENN(${x.f};"${x.ja}";"${x.nein}")`, {
          namen: { B1: x.feld },
          breite: 430,
        });
      q(".wi-st-karte").innerHTML = `<small>${x.feld}</small><b>${wert(x.w)}</b>`;
      q(".wi-st-karte").className = "wi-st-karte";
      q(".wi-st-knoepfe").innerHTML =
        `<button type="button" data-w="1"><small>ja</small>${x.ja}</button><button type="button" data-w="0"><small>nein</small>${x.nein}</button>`;
      let patzer = false;
      q(".wi-st-knoepfe").onclick = e => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (!!+b.dataset.w != stimmt) {
          if (!patzer) fehler++;
          patzer = true;
          b.disabled = true;
          S.wackel(q(".wi-st-karte"), k);
          return k.melde(
            `Setz ein: ${PLAENE.worte(ja, { B1: wert(x.w) })}? ${stimmt ? "Das stimmt." : "Das stimmt nicht."}`,
            "nein",
          );
        }
        q(".wi-st-knoepfe").onclick = null;
        q(".wi-st-karte").insertAdjacentHTML(
          "beforeend",
          `<span class="wi-abdruck ${stimmt ? "ja" : "nein"}">${stimmt ? x.ja : x.nein}</span>`,
        );
        i++;
        k.stand(i);
        if (i == L.length) {
          k.melde(`${k.sterne(1 - fehler / L.length)} ${d.ende || "Alle Fälle sind entschieden."}`, "ja");
          return gut();
        }
        const grenze = x.grenze !== undefined && x.w === x.grenze;
        k.melde(
          grenze
            ? `Genau auf der Grenze: ${PLAENE.worte(ja, { B1: wert(x.w) })} ${stimmt ? "stimmt, weil „gleich“ dazugehört." : "stimmt nicht, denn „gleich“ gehört hier nicht dazu."}`
            : "Gestempelt!",
          "ja",
        );
        k.warte(grenze ? 2600 : 900, () => runde(L[i].n != x.n));
      };
    }
    k.melde("Lies die Frage im Struktogramm und entscheide.");
    runde(true);
  },
});

/* ---------- Ein Struktogramm füllen ---------- */
TABSPIEL.neu("planfeld", {
  titel: "Struktogramm",
  tipps: () => [
    "Oben im Dreieck steht die Frage. Man muss sie mit Ja oder Nein beantworten können.",
    "Links steht, was bei Ja passiert, rechts, was bei Nein passiert. Probier es mit einer Zahl aus der Aufgabe.",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const T = S.T;
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-plan"><p class="wi-auftrag"></p><div class="wi-plan-zwei"><div class="wi-plan-bild"></div><div class="wi-plan-teile"></div></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const PLATZ = ["frage", "ja", "nein"];
    function runde() {
      const r = R[i];
      const soll = T.lies(r.f);
      const C = k.misch([...soll.A.map(e => T.deutsch(e)), ...(r.falsch || [])]);
      const L = { frage: null, ja: null, nein: null };
      let hand = null;
      const text = () => `=WENN(${PLATZ.map((p, n) => L[p] ?? T.deutsch(soll.A[n])).join(";")})`;
      const zeigt = c => PLAENE.worte(T.lies("=" + c), r.namen) + (/[<>=]/.test(c) ? "?" : "");
      const male = fertig => {
        q(".wi-plan-bild").innerHTML = PLAENE.struktogramm(text(), {
          namen: r.namen,
          breite: 480,
          luecken: PLATZ.filter(p => !L[p]),
        });
        q(".wi-plan-bild")
          .querySelectorAll("rect[data-st]")
          .forEach(x => {
            if (fertig) return;
            x.setAttribute("role", "button");
            x.setAttribute("tabindex", "0");
            x.setAttribute(
              "aria-label",
              { frage: "Platz für die Frage", ja: "Platz bei Ja", nein: "Platz bei Nein" }[x.dataset.st],
            );
            x.classList.toggle("st-frei", hand != null && !L[x.dataset.st]);
          });
        const da = Object.values(L);
        q(".wi-plan-teile").innerHTML = fertig
          ? `<p class="wi-klein">In Excel heißt das:</p>${S.formel(r.zeig || r.f)}`
          : `<div class="wi-chips wi-chips-hoch">${C.map((c, n) => `<button type="button" class="wi-chip" data-c="${n}" aria-pressed="${hand == n}"${da.includes(c) ? " disabled" : ""}>${S.esc(zeigt(c))}</button>`).join("")}</div>`;
        k.passt();
      };
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
      k.melde("Tippe auf ein Teil und dann auf seinen Platz.");
      male();
      q(".wi-plan-teile").onclick = e => {
        const b = e.target.closest("[data-c]");
        if (!b || b.disabled) return;
        hand = hand == b.dataset.c ? null : +b.dataset.c;
        male();
      };
      const platz = x => {
        const p = x.dataset.st;
        if (!(p in L) || i >= R.length) return;
        if (L[p]) {
          L[p] = null;
          k.melde("Zurückgelegt.");
          if (hand == null) return male();
        }
        if (hand == null) return k.melde("Nimm zuerst rechts ein Teil.", "nein");
        const istFrage = /[<>=]/.test(C[hand]);
        if (istFrage != (p == "frage"))
          return k.melde(
            p == "frage"
              ? "Oben muss eine Frage stehen, die man mit Ja oder Nein beantwortet."
              : "Hier steht, was herauskommen soll. Die Frage gehört nach oben.",
            "nein",
          );
        L[p] = C[hand];
        hand = null;
        male();
        if (Object.values(L).includes(null)) return k.melde("");
        // Mit Zahlen prüfen: Umgedreht ist auch richtig
        const a = Object.keys(r.namen)[0];
        const rechne = (f, w) => new T.Werk({ Blatt: { [a]: w } }).rechne(T.lies(f), "Blatt");
        const w = r.werte.find(w => rechne(text(), w) !== rechne(r.f, w));
        if (w !== undefined) {
          fehler++;
          return k.melde(
            `Probier es mit ${typeof w == "number" ? T.text(w) : `„${w}“`}: Dein Struktogramm sagt „${rechne(text(), w)}“, richtig wäre „${rechne(r.f, w)}“. Tippe auf ein Feld, dann kommt das Teil zurück.`,
            "nein",
          );
        }
        i++;
        k.stand(i);
        male(true);
        const t = r.danach || "Das Struktogramm stimmt!";
        if (i == R.length) {
          k.melde(`${k.sterne(1 - fehler / (R.length * 1.5))} ${t}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Nächstes Struktogramm", runde);
      };
      const bild = q(".wi-plan-bild");
      bild.onclick = e => e.target.closest("rect[role]") && platz(e.target.closest("rect[role]"));
      bild.onkeydown = e => {
        const x = e.target.closest("rect[role]");
        if (!x || (e.key != "Enter" && e.key != " ")) return;
        e.preventDefault();
        e.stopPropagation();
        platz(x);
      };
    }
    runde();
  },
});

/* ---------- Eine Formel aus Teilen bauen ---------- */
TABSPIEL.neu("wennbau", {
  titel: "Formel bauen",
  tipps: () => [
    "WENN fragt zuerst (Prüfung), dann kommt, was bei Ja passiert, zuletzt, was bei Nein passiert.",
    "Texte stehen in Anführungszeichen, Zahlen und Rechnungen nicht.",
    el =>
      el.querySelector(".wi-wenn")?.dataset.tipp ||
      "Probier die Formel an der ersten Zeile aus: Was soll dort herauskommen?",
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    el.innerHTML = `<div class="wi-wenn"><div class="wi-wenn-links"></div><div class="wi-wenn-rechts"><p class="wi-auftrag"></p><div class="wi-wenn-bau"></div></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    function runde() {
      const r = R[i];
      const C = k.misch([...r.teile, ...(r.falsch || [])].map((t, n) => ({ t, n })));
      const L = r.teile.map(() => null);
      const B = r.blatt || d.blatt;
      const N =
        r.namen ||
        (/^=WENN\(□;□;□\)$/.test(r.geruest)
          ? ["Prüfung", "Dann", "Sonst"]
          : r.teile.map((_, n) => `Teil ${n + 1}`));
      let hand = null;
      const Z = S.T.zellen(r.z);
      q(".wi-wenn").dataset.tipp = r.tipp || "";
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
      const text = () => {
        let n = 0;
        return r.geruest.replace(/□/g, () => L[n++]?.t ?? "□");
      };
      const male = (d2, ok) => {
        const farben = {};
        if (L.every(Boolean)) S.bunt(text(), farben);
        const kl = S.farbklasse(farben);
        q(".wi-wenn-links").innerHTML = S.tabelle(B, {
          werk: d2 ? d2.werk : undefined,
          klasse: a => (Z.includes(a) ? "ziel" + (ok ? " richtig" : "") : kl(a)),
          inhalt: a => (Z.includes(a) && !d2 ? "?" : undefined),
        });
        let n = 0;
        const g = S.esc(r.geruest).replace(/□/g, () => {
          const x = L[n];
          const h = `<button type="button" class="wi-loch${x ? " voll" : ""}${hand != null && !x ? " frei" : ""}" data-l="${n}"${ok ? " disabled" : ""}>${x ? S.bunt(x.t) : N[n]}</button>`;
          n++;
          return h;
        });
        q(".wi-wenn-bau").innerHTML =
          `<code class="xt-formel wi-geruest">${g.replace(/([A-ZÄÖÜ]{2,})(?=\()/g, '<b class="f-f">$1</b>')}</code>${ok ? (r.plan === false ? "" : `<div class="wi-wenn-plan">${PLAENE.struktogramm(text(), { namen: r.worte || d.worte, breite: 470 })}</div>`) : `<div class="wi-chips">${C.map((c, j) => `<button type="button" class="wi-chip" data-c="${j}" aria-pressed="${hand == j}"${L.includes(c) ? " disabled" : ""}>${S.bunt(c.t)}</button>`).join("")}</div>`}`;
        k.passt();
      };
      k.melde("Tippe auf ein Teil und dann auf seinen Platz in der Formel.");
      male();
      q(".wi-wenn-bau").onclick = e => {
        const c = e.target.closest("[data-c]");
        const l = e.target.closest("[data-l]");
        if (c && !c.disabled) {
          hand = hand == c.dataset.c ? null : +c.dataset.c;
          // Ist nur noch ein Platz frei, springt das Teil gleich hinein
          const frei = L.map((x, n) => (x ? -1 : n)).filter(n => n >= 0);
          if (hand != null && frei.length == 1) return setze(frei[0]);
          return male();
        }
        if (!l || l.disabled) return;
        const n = +l.dataset.l;
        if (L[n]) {
          L[n] = null;
          if (hand == null) {
            k.melde("");
            return male();
          }
        }
        if (hand == null) return k.melde("Nimm zuerst unten ein Teil.", "nein");
        setze(n);
      };
      function setze(n) {
        L[n] = C[hand];
        hand = null;
        if (L.includes(null)) {
          k.melde("");
          return male();
        }
        const soll = (() => {
          let m = 0;
          return r.geruest.replace(/□/g, () => r.teile[m++]);
        })();
        const e = S.pruefe({ Blatt: B }, r.z, text(), soll, { proben: r.proben });
        if (!e.ok) {
          fehler++;
          male(e.syntax ? undefined : e.d);
          return k.melde(`${e.m} Tippe auf ein Teil in der Formel, dann kommt es zurück.`, "nein");
        }
        i++;
        k.stand(i);
        q(".wi-wenn-bau").onclick = null;
        male(e.d, true);
        const t = r.danach || "Die Formel stimmt, in jeder Zeile.";
        if (i == R.length) {
          k.melde(`${k.sterne(1 - fehler / (R.length * 1.5))} ${t}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Nächste Formel", runde);
      }
    }
    runde();
  },
});

/* ---------- Eine Formel selbst tippen ---------- */
TABSPIEL.neu("tippformel", {
  titel: "Tippe die Formel",
  tipps: d => [
    "Beginne mit =. Statt Adressen zu tippen, darfst du auf die Zellen klicken, genau wie in Excel.",
    el =>
      d.runden[+el.querySelector(".wi-tipp")?.dataset.i || 0]?.tipp ||
      "Sag dir zuerst in Worten, was gerechnet wird. Dann ersetze jedes Wort durch eine Zelle.",
    el => {
      const r = d.runden[+el.querySelector(".wi-tipp")?.dataset.i || 0];
      return r ? `So kann die Formel aussehen: <code>${TABSPIEL.esc(r.soll)}</code>` : "Alles geschafft!";
    },
  ],
  bau(el, d, gut, k) {
    const S = TABSPIEL;
    const R = d.runden;
    let i = 0;
    let fehler = 0;
    const fest = {}; // schon gelöste Formeln bleiben stehen
    el.innerHTML = `<div class="wi-tipp"><p class="wi-auftrag"></p><form class="xt-eingabe"><b></b><span class="fx">fx</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Formel"><button class="laden">Enter</button></form><div class="wi-tipp-blatt"></div></div>${k.fuss(R.length, "")}`;
    const q = s => el.querySelector(s);
    const ein = q("input");
    const male = (Z, d2, ok) => {
      const B = { ...d.blatt, zellen: { ...d.blatt.zellen, ...fest } };
      const farben = {};
      S.bunt(ein.value, farben);
      const kl = S.farbklasse(farben);
      q(".wi-tipp-blatt").innerHTML = S.tabelle(B, {
        werk: d2?.werk,
        knopf: true,
        klasse: a => [Z.includes(a) ? "ziel" + (ok ? " richtig" : "") : "", kl(a)].join(" "),
        inhalt: a =>
          Z.includes(a) && !d2
            ? a == Z[0]
              ? S.esc(ein.value).slice(0, 14) || "&nbsp;"
              : "&nbsp;"
            : undefined,
      });
    };
    function runde() {
      const r = R[i];
      const Z = S.T.zellen(r.z);
      q(".wi-tipp").dataset.i = i;
      q(".wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${DATEICHECK.weg(r.t)}`;
      q(".xt-eingabe b").textContent = Z[0];
      ein.value = "";
      ein.disabled = false;
      q(".xt-eingabe button").disabled = false;
      male(Z);
      k.melde(
        Z.length > 1
          ? `Schreib die Formel für ${Z[0]}. Sie wird bis ${Z[Z.length - 1]} kopiert.`
          : `Schreib die Formel für ${Z[0]}.`,
      );
      ein.oninput = () => male(Z);
      // Zellen anklicken statt tippen: Die Adresse kommt an die Stelle, wo der Strich blinkt
      q(".wi-tipp-blatt").onclick = e => {
        const b = e.target.closest("[data-z]");
        if (!b || ein.disabled || Z.includes(b.dataset.z)) return;
        if (!ein.value) ein.value = "=";
        const p = ein.selectionStart ?? ein.value.length;
        const vor = ein.value.slice(0, p);
        // Direkt hinter einer Adresse ersetzt der Klick die alte, wie in Excel
        const alt = /(?:^|[^A-Z$\d])(\$?[A-Z]{1,2}\$?\d+)$/.exec(vor);
        const a = alt ? vor.slice(0, -alt[1].length) : vor;
        ein.value = a + b.dataset.z + ein.value.slice(p);
        ein.focus();
        ein.setSelectionRange(a.length + b.dataset.z.length, a.length + b.dataset.z.length);
        male(Z);
      };
      q("form").onsubmit = e => {
        e.preventDefault();
        if (!ein.value.trim()) return k.melde("Tippe zuerst eine Formel.", "nein");
        const B = { ...d.blatt, zellen: { ...d.blatt.zellen, ...fest } };
        const e2 = S.pruefe({ Blatt: B, ...(d.blaetter || {}) }, r.z, ein.value, r.soll, {
          muss: r.muss,
          proben: r.proben,
        });
        if (!e2.ok) {
          fehler++;
          male(Z, e2.syntax ? undefined : e2.d);
          ein.focus();
          return k.melde(e2.m, "nein");
        }
        const f = S.T.lies(ein.value);
        const o = S.T.ort(Z[0]);
        Z.forEach(a => {
          const p = S.T.ort(a);
          fest[a] = S.T.deutsch(S.T.schieb(f, p.s - o.s, p.z - o.z)).replace(/^/, "=");
        });
        ein.disabled = true;
        q(".xt-eingabe button").disabled = true;
        male(Z, e2.d, true);
        i++;
        k.stand(i);
        const t = r.danach || "Stimmt, auch mit anderen Zahlen.";
        if (i == R.length) {
          k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${t}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Nächste Formel", runde);
      };
    }
    runde();
  },
});

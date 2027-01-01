/* Spiele für Modul 2.2.2 (Tabellenkalkulation II: Hulda passt auf), erster Teil: Entscheidungen und Nachschlagen.
   Der zweite Teil (Eingaben prüfen, schützen, filtern, Zeit, Statistik) steht in werkzeuge-2-2-2-daten.js.
   Dazu kommen Spiele aus Modul 2.2.1: luegendetektor, wennbau, tippformel. Die Helfer heißen dort TABSPIEL.

   wachen       Wahrheitstabelle mit zwei Türsteherinnen. runden: [{ t, f: "=UND(A1;B1)", a: "Karte", b: "Unterschrift", danach }]
                Ohne b gibt es nur eine Wache (NICHT)
   tuersteher   Eine Regel auf Gäste anwenden. regeln: [{ t, f: '=UND(B1="ja";B2="ja")', felder: ["Karte", "unterschrieben"],
                gaeste: [{ name, bild, w: ["ja", "nein"], ruf }], ja: "rein", nein: "draußen", danach }]
                felder stehen auf der Karte des Gastes in A1, A2 …, die Werte in B1, B2 …
   leuchtwand   Bedingungen als Lichtmuster, 10 Spalten und 6 Zeilen.
                runden: [{ t, soll: ["UND", ["S", ">", 6], ["Z", ">", 3]], danach }]  S ist die Spalte, Z die Zeile
   tuerkette    Mehrstufige Auswahl als Kette von Türsteherinnen. teile: [
                  { art: "schicken", t, feld: "Alter", tueren: [["<", 10, "gelb"], ["<", 25, "orange"], ["grün"]], gaeste: [[name, bild, 9], …] },
                  { art: "ordnen", t, feld, tueren: [… falsche Reihenfolge], soll: [… richtige], gaeste, danach }]
   theke        Mehrseitige Auswahl als Struktogramm. runden: [
                  { t, frage: "Art", faelle: [["Falter", "Nektar"], …], sonst: "Wasser", falsch: ["Blut"], zettel: [...], danach },
                  { art: "formel", t, frage, faelle, sonst, zelle: "B2", wahl: ["falsche Formel", …], danach }]
   suchlauf     SVERWEIS Schritt für Schritt: blatt, runden: [{ t, f: "=SVERWEIS(103;A2:D8;2;FALSCH)", danach }]

   Die Bausteine kommen aus spielkasten.js, das Aussehen steht in css/hulda-werkzeuge.css. Alle Klassen beginnen mit hu-. */

/* ---------- Zwei Wachen: UND, ODER und NICHT als Wahrheitstabelle ---------- */
TABSPIEL.neu(
  "wachen",
  {
    titel: "Zwei Wachen",
    tipps: () => [
      "UND ist streng: Das Tor geht nur auf, wenn <b>beide</b> WAHR sagen.",
      "ODER ist großzügig: Es genügt, wenn <b>eine</b> von beiden WAHR sagt. Beide dürfen auch.",
      "NICHT dreht um: Aus WAHR wird FALSCH, aus FALSCH wird WAHR.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const R = d.runden;
      const wort = w => (w ? "WAHR" : "FALSCH");
      let i = 0;
      let fehler = 0;
      const anzahl = R.reduce((n, r) => n + (r.b ? 4 : 2), 0);
      let fertig = 0;
      el.innerHTML = `<div class="hu-wachen"><div class="hu-tor"><div class="hu-wache"><img alt=""><p></p></div><svg class="hu-torbild" viewBox="0 0 150 190" aria-hidden="true"><path class="hu-weg" d="M52 186L66 60H84L98 186Z"/><g class="hu-fluegel l"><path d="M14 30H73V178H14Z"/><path d="M14 64H73M14 142H73M29 30V178M44 30V178M59 30V178"/></g><g class="hu-fluegel r"><path d="M77 30H136V178H77Z"/><path d="M77 64H136M77 142H136M91 30V178M106 30V178M121 30V178"/></g><path class="hu-pfosten" d="M4 16H17V186H4ZM133 16H146V186H133ZM1 8H149V22H1Z"/></svg><div class="hu-wache"><img alt=""><p></p></div></div><div class="hu-wtafel"></div></div>${k.fuss(anzahl, "")}`;
      const q = s => el.querySelector(s);
      const W = [...el.querySelectorAll(".hu-wache")];
      function runde() {
        const r = R[i];
        const Z = r.b
          ? [
              [true, true],
              [true, false],
              [false, true],
              [false, false],
            ]
          : [[true], [false]];
        const soll = Z.map(z =>
          new S.T.Werk({ Blatt: { A1: z[0], B1: z[1] ?? false } }).rechne(S.T.lies(r.f), "Blatt"),
        );
        const da = Z.map(() => null);
        W[1].hidden = !r.b;
        q(".hu-tor").classList.toggle("eine", !r.b);
        const zeig = (n, offen) => {
          [r.a, r.b].forEach((name, j) => {
            if (!name) return;
            W[j].querySelector("img").src =
              `${S.FIG}${j ? "hedwig" : "hulda"}-${Z[n][j] ? "ja" : "nein"}.svg`;
            W[j].querySelector("p").innerHTML =
              `<small>${name}</small><b class="${Z[n][j] ? "ja" : "nein"}">${wort(Z[n][j])}</b>`;
          });
          q(".hu-tor").classList.toggle("auf222", !!offen);
        };
        q(".hu-wtafel").innerHTML =
          `<p class="wi-auftrag">${r.t}</p><p>${S.formel(r.zeig || r.f.replace("A1", r.a).replace("B1", r.b || ""))}</p><table class="hu-wahr"><thead><tr><th>${r.a}</th>${r.b ? `<th>${r.b}</th>` : ""}<th>Tor auf?</th></tr></thead><tbody>${Z.map(
            (z, n) =>
              `<tr data-n="${n}">${z.map(w => `<td class="${w ? "ja" : "nein"}">${wort(w)}</td>`).join("")}<td class="hu-wer"><button type="button" data-w="1">WAHR</button><button type="button" data-w="0">FALSCH</button></td></tr>`,
          ).join("")}</tbody></table>`;
        zeig(0, false);
        const markiere = n =>
          el
            .querySelectorAll(".hu-wahr tbody tr")
            .forEach(t => t.classList.toggle("hier", +t.dataset.n == n));
        markiere(0);
        k.melde("Geht das Tor auf? Entscheide für jede Zeile.");
        q(".hu-wahr").onclick = e => {
          const t = e.target.closest("tbody tr");
          if (!t) return;
          const n = +t.dataset.n;
          markiere(n);
          const b = e.target.closest("button");
          if (!b || b.disabled || da[n] != null) return zeig(n, da[n]);
          const w = b.dataset.w == "1";
          if (w != soll[n]) {
            fehler++;
            b.disabled = true;
            zeig(n, false);
            S.wackel(q(".hu-tor"), k);
            return k.melde(
              r.nein ||
                (soll[n]
                  ? "Doch, hier geht das Tor auf. Lies die Regel noch einmal."
                  : "Nein, hier bleibt das Tor zu. Lies die Regel noch einmal."),
              "nein",
            );
          }
          da[n] = w;
          fertig++;
          k.stand(fertig);
          t.querySelector(".hu-wer").innerHTML = `<b class="${w ? "ja" : "nein"}">${wort(w)}</b>`;
          zeig(n, w);
          const offen = da.indexOf(null);
          if (offen >= 0) {
            k.melde(w ? "Richtig, das Tor geht auf." : "Richtig, das Tor bleibt zu.", "ja");
            return;
          }
          i++;
          if (i == R.length) {
            k.melde(`${k.sterne(1 - fehler / anzahl)} ${r.danach}`, "ja");
            return gut();
          }
          k.melde(r.danach, "ja");
          k.weiter("Nächste Regel", runde);
        };
      }
      runde();
    },
  },
  "w22 w222",
);

/* ---------- Türsteher: eine Regel auf Gäste anwenden ---------- */
TABSPIEL.neu(
  "tuersteher",
  {
    titel: "Am Tor",
    tipps: () => [
      "Nimm dir die Regel Stück für Stück vor: Was ergibt der erste Vergleich, WAHR oder FALSCH? Und der zweite?",
      "UND: Alle Teile müssen WAHR sein. ODER: Ein Teil genügt. NICHT: umdrehen.",
      "Die Adressen stehen auf der Karte des Gastes: B1 ist die oberste Zeile, B2 die zweite.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const T = S.T;
      const L = d.regeln.flatMap((r, n) =>
        r.gaeste.map((g, j) => ({ r, g, n, erst: !j, letzt: j == r.gaeste.length - 1 })),
      );
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-einlass"><div class="hu-gast"></div><div class="hu-regel"><p class="wi-auftrag"></p><div class="hu-rechnung"></div><div class="wi-st-knoepfe"></div></div></div>${k.fuss(L.length, "")}`;
      const q = s => el.querySelector(s);
      // Zeigt, wie Excel die Regel ausrechnet: zuerst die Vergleiche, dann die Klammern von innen nach außen
      const stufen = (f, werk) => {
        const wahr = w => ({ n: "wahr", w });
        const fertig = e => e.n == "wahr";
        const schritt = e => {
          if (e.n == "op" && ["=", "<", ">", "<=", ">=", "<>"].includes(e.o))
            return [wahr(werk.rechne(e, "Blatt") === true), true];
          if (e.n == "kl") return schritt(e.a);
          if (e.n != "fn") return [e, false];
          if (e.A.every(fertig)) return [wahr(werk.rechne(e, "Blatt") === true), true];
          const A = e.A.map(x => (fertig(x) ? [x, false] : schritt(x)));
          return [{ ...e, A: A.map(x => x[0]) }, A.some(x => x[1])];
        };
        const aus = [];
        let e = T.lies(f);
        for (let n = 0; n < 6 && !fertig(e); n++) {
          e = schritt(e)[0];
          aus.push("=" + T.deutsch(e));
        }
        return aus;
      };
      const farbig = t =>
        S.bunt(t).replace(/WAHR|FALSCH/g, m => `<b class="${m == "WAHR" ? "ja" : "nein"}">${m}</b>`);
      function runde() {
        const { r, g, erst } = L[i];
        const werte = Object.fromEntries(
          r.felder.flatMap((f, n) => [
            ["A" + (n + 1), f],
            ["B" + (n + 1), g.w[n]],
          ]),
        );
        const werk = new T.Werk({ Blatt: werte });
        const soll = werk.rechne(T.lies(r.f), "Blatt") === true;
        const farben = {};
        S.bunt(r.f, farben);
        q(".hu-gast").className = "hu-gast";
        q(".hu-gast").innerHTML =
          `${g.ruf ? `<p class="hu-ruf">„${g.ruf}“</p>` : ""}<img src="${/\//.test(g.bild) ? g.bild : S.FIG + g.bild}.svg" alt=""><b class="hu-name">${g.name}</b>${S.tabelle({ zellen: werte, breit: { A: 16 } }, { werk, klasse: a => (a[0] == "B" ? S.farbklasse(farben)(a) : "") })}`;
        q(".hu-regel .wi-auftrag").innerHTML = r.t;
        q(".hu-rechnung").innerHTML = `<p>${S.formel(r.f, {})}</p>`;
        q(".hu-regel .wi-st-knoepfe").innerHTML =
          `<button type="button" data-w="1"><small>WAHR</small>${r.ja || "darf rein"}</button><button type="button" data-w="0"><small>FALSCH</small>${r.nein || "bleibt draußen"}</button>`;
        if (erst) k.melde("Was liefert die Formel für diesen Gast?");
        let patzer = false;
        q(".hu-regel .wi-st-knoepfe").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          const w = b.dataset.w == "1";
          const St = stufen(r.f, werk);
          if (w != soll) {
            if (!patzer) fehler++;
            patzer = true;
            b.disabled = true;
            S.wackel(q(".hu-gast img"), k);
            // Nur der erste Rechenschritt, den Rest schafft man selbst
            q(".hu-rechnung").innerHTML =
              `<p>${S.formel(r.f, {})}</p><p class="hu-schritt"><code class="xt-formel">${farbig(St[0])}</code></p>`;
            return k.melde("Schau dir den ersten Schritt an: So sieht Excel die Regel. Und jetzt?", "nein");
          }
          q(".hu-regel .wi-st-knoepfe").onclick = null;
          q(".hu-regel .wi-st-knoepfe").innerHTML = "";
          q(".hu-rechnung").innerHTML =
            `<p>${S.formel(r.f, {})}</p>${St.map((t, n) => `<p class="hu-schritt" style="--n:${n}"><code class="xt-formel">${farbig(t)}</code></p>`).join("")}`;
          q(".hu-gast").classList.add(soll ? "rein" : "raus");
          const { letzt } = L[i];
          i++;
          k.stand(i);
          const t =
            letzt && r.danach
              ? r.danach
              : `${g.name}: ${soll ? r.ja || "darf rein" : r.nein || "bleibt draußen"}.`;
          if (i == L.length) {
            k.melde(`${k.sterne(1 - fehler / L.length)} ${t}`, "ja");
            return gut();
          }
          k.melde(t, "ja");
          k.weiter(letzt ? "Nächste Regel" : "Der Nächste, bitte!", runde);
        };
      }
      runde();
    },
  },
  "w22 w222",
);

/* ---------- Leuchtwand: Bedingungen mit UND und ODER als Muster ---------- */
TABSPIEL.neu(
  "leuchtwand",
  {
    titel: "Leuchtwand",
    tipps: () => [
      "Sag zuerst in Worten, welche Lichter an sein sollen: Ab welcher Spalte? Ab welcher Zeile?",
      "Müssen <b>beide</b> Bedingungen stimmen, nimm UND. Das Muster ist dann kleiner. Reicht <b>eine</b>, nimm ODER. Dann ist es größer.",
      el => {
        const w = el.querySelector(".hu-lw")?.dataset.tipp;
        return w || "Probier eine Bedingung allein aus: Stell bei der zweiten etwas ein, das nie stimmt.";
      },
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const R = d.runden;
      const SP = 10;
      const ZE = 6;
      const ZEICHEN = ["<", "<=", "=", ">=", ">", "<>"];
      const schoen = { "<=": "≤", ">=": "≥", "<>": "≠" };
      const gilt = ([was, o, n], s, z) => {
        const v = was == "S" ? s : z;
        return o == "<"
          ? v < n
          : o == "<="
            ? v <= n
            : o == "="
              ? v == n
              : o == ">="
                ? v >= n
                : o == ">"
                  ? v > n
                  : v != n;
      };
      const an = ([art, a, b], s, z) =>
        art == "UND" ? gilt(a, s, z) && gilt(b, s, z) : gilt(a, s, z) || gilt(b, s, z);
      const alle = [];
      for (let z = 1; z <= ZE; z++) for (let s = 1; s <= SP; s++) alle.push([s, z]);
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-lw"><div class="hu-wand" role="img"></div><div class="hu-lwrechts"><p class="wi-auftrag"></p><div class="hu-lwform"></div><p class="hu-lwf"></p><button type="button" class="laden hu-an">Licht an!</button></div></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      function runde() {
        const r = R[i];
        // Startwerte, die noch nicht stimmen
        let W = [r.soll[0] == "UND" ? "ODER" : "UND", ["S", "<", 5], ["Z", "<", 3]];
        let gezeigt = false;
        q(".hu-lw").dataset.tipp = r.tipp || "";
        q(".hu-lwrechts .wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
        const wand = () => {
          q(".hu-wand").innerHTML =
            `<i></i>${Array.from({ length: SP }, (_, s) => `<b>${s + 1}</b>`).join("")}${Array.from(
              { length: ZE },
              (_, z) =>
                `<b>${z + 1}</b>${Array.from({ length: SP }, (_, s) => {
                  const soll = an(r.soll, s + 1, z + 1);
                  const ist = gezeigt && an(W, s + 1, z + 1);
                  return `<span class="${soll ? "soll" : ""}${ist ? " an" : ""}"></span>`;
                }).join("")}`,
            ).join("")}`;
          q(".hu-wand").setAttribute(
            "aria-label",
            `Leuchtwand. Leuchten sollen: ${alle
              .filter(([s, z]) => an(r.soll, s, z))
              .map(([s, z]) => `Spalte ${s} Zeile ${z}`)
              .join(", ")}`,
          );
        };
        const f = () =>
          `=${W[0]}(${W.slice(1)
            .map(([w, o, n]) => `${w == "S" ? "Spalte" : "Zeile"}${o}${n}`)
            .join(";")})`;
        const form = () => {
          const wahl = (name, L, w, t = x => x) =>
            `<select data-k="${name}" aria-label="${{ art: "UND oder ODER", w: "Spalte oder Zeile", o: "Vergleich", n: "Zahl" }[name.replace(/\d/, "")]}">${L.map(x => `<option value="${x}"${x == w ? " selected" : ""}>${t(x)}</option>`).join("")}</select>`;
          const teil = n =>
            `<div class="hu-lwteil">${wahl("w" + n, ["S", "Z"], W[n][0], x => (x == "S" ? "Spalte" : "Zeile"))}${wahl("o" + n, ZEICHEN, W[n][1], x => schoen[x] || x)}${wahl(
              "n" + n,
              Array.from({ length: SP }, (_, x) => x + 1),
              W[n][2],
            )}</div>`;
          q(".hu-lwform").innerHTML =
            `<p>Ein Licht ist an, wenn gilt:</p>${teil(1)}<div class="hu-lwart">${wahl("art", ["UND", "ODER"], W[0])}</div>${teil(2)}`;
          q(".hu-lwf").innerHTML = S.formel(f());
        };
        wand();
        form();
        q(".hu-an").hidden = false;
        k.melde("Die Kreise zeigen, welche Lichter an sein sollen.");
        q(".hu-lwform").onchange = e => {
          const s = e.target.closest("select");
          const n = +s.dataset.k.slice(1);
          if (s.dataset.k == "art") W[0] = s.value;
          else W[n][{ w: 0, o: 1, n: 2 }[s.dataset.k[0]]] = s.dataset.k[0] == "n" ? +s.value : s.value;
          gezeigt = false;
          wand();
          q(".hu-lwf").innerHTML = S.formel(f());
        };
        q(".hu-an").onclick = () => {
          gezeigt = true;
          wand();
          const viel = alle.filter(([s, z]) => an(W, s, z) && !an(r.soll, s, z)).length;
          const fehlt = alle.filter(([s, z]) => !an(W, s, z) && an(r.soll, s, z)).length;
          if (viel || fehlt) {
            fehler++;
            const t = [
              viel && `${viel} ${viel == 1 ? "Licht leuchtet" : "Lichter leuchten"} zu viel (rot)`,
              fehlt && `${fehlt} ${fehlt == 1 ? "fehlt" : "fehlen"} noch`,
            ].filter(Boolean);
            const art =
              W[0] != r.soll[0]
                ? viel > fehlt
                  ? " Sollen beide Bedingungen stimmen? Dann UND."
                  : " Reicht eine der beiden Bedingungen? Dann ODER."
                : "";
            return k.melde(`${t.join(", ")}.${art}`, "nein");
          }
          i++;
          k.stand(i);
          q(".hu-lwform").onchange = null;
          q(".hu-lwform")
            .querySelectorAll("select")
            .forEach(s => (s.disabled = true));
          q(".hu-an").hidden = true;
          if (i == R.length) {
            k.melde(`${k.sterne(1 - fehler / (R.length * 2.5))} ${r.danach}`, "ja");
            return gut();
          }
          k.melde(r.danach, "ja");
          k.weiter("Nächstes Muster", runde);
        };
      }
      runde();
    },
  },
  "w22 w222",
);

/* ---------- Türkette: mehrstufige Auswahl ---------- */
TABSPIEL.neu(
  "tuerkette",
  {
    titel: "Die Türkette",
    tipps: () => [
      "Jeder Gast geht von links nach rechts. Die erste Wache, die Ja sagt, gibt ihm sein Bändchen. Danach fragt ihn niemand mehr.",
      "Bei „unter 10“ gehört die 10 nicht mehr dazu.",
      "Beim Ordnen: Die strengste Frage mit der kleinsten Zahl kommt zuerst. Sonst schnappt sich eine andere Wache den Gast.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const L = d.teile;
      const anzahl = L.reduce((n, t) => n + (t.art == "ordnen" ? 1 : t.gaeste.length), 0);
      const WACHEN = ["hedwig", "hertha", "hulda", "hannes"];
      let n = 0;
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-kette"><p class="wi-auftrag"></p><div class="hu-tueren"></div><div class="hu-wartet"></div></div>${k.fuss(anzahl, "")}`;
      const q = s => el.querySelector(s);
      const ja = (t, v) =>
        t.length == 1 ||
        (t[0] == "<" ? v < t[1] : t[0] == "<=" ? v <= t[1] : t[0] == ">=" ? v >= t[1] : v > t[1]);
      const was = (T, v) => T.findIndex(t => ja(t, v));
      const frage = (t, feld) =>
        t.length == 1
          ? "alle anderen"
          : `${feld} ${{ "<": "unter", "<=": "höchstens", ">=": "mindestens", ">": "über" }[t[0]]} ${t[1]}?`;
      const tuer = (t, j, feld, extra = "", knopf) =>
        `${j ? `<span class="hu-nein">nein</span>` : ""}<${knopf ? 'button type="button"' : "div"} class="hu-tuer b-${t[t.length - 1]}" data-j="${j}"><img src="${S.FIG}${WACHEN[j]}.svg" alt=""><span class="hu-frage">${frage(t, feld)}</span><span class="hu-band">${t[t.length - 1]}</span>${extra}</${knopf ? "button" : "div"}>`;
      const ende = (t, was2) => {
        i++;
        if (i == L.length) {
          k.melde(`${k.sterne(1 - fehler / anzahl)} ${t}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter(was2 || "Weiter", teil);
      };
      // Den Weg eines Gastes erzählen
      const weg = (T, v, feld) => {
        const z = was(T, v);
        return T.slice(0, z + 1)
          .map((t, j) =>
            t.length == 1
              ? "Übrig bleibt die letzte Tür."
              : `${S.T.text(v)} ${t[0].replace("<=", "≤").replace(">=", "≥")} ${t[1]}? ${j == z ? "Ja!" : "Nein, weiter."}`,
          )
          .join(" ");
      };
      function teil() {
        const t = L[i];
        q(".wi-auftrag").innerHTML = t.t;
        (t.art == "ordnen" ? ordnen : schicken)(t);
      }
      function schicken(t) {
        let g = 0;
        q(".hu-tueren").innerHTML = t.tueren.map((x, j) => tuer(x, j, t.feld, "", true)).join("");
        const gast = () => {
          const [name, bild, v] = t.gaeste[g];
          q(".hu-wartet").innerHTML =
            `<div class="hu-token"><img src="${/\//.test(bild) ? bild : S.FIG + bild}.svg" alt=""><p><b>${name}</b><br>${t.feld}: <b>${S.T.text(v)}</b></p></div>`;
        };
        gast();
        k.melde("Klicke auf die richtige Tür.");
        let patzer = false;
        q(".hu-tueren").onclick = e => {
          const b = e.target.closest("button");
          if (!b || g >= t.gaeste.length || el.querySelector(".sp-fuss .weiter")) return;
          const [name, , v] = t.gaeste[g];
          const z = was(t.tueren, v);
          if (+b.dataset.j != z) {
            if (!patzer) fehler++;
            patzer = true;
            S.wackel(b, k);
            return k.melde(
              +b.dataset.j > z
                ? "So weit kommt der Gast gar nicht. Eine Wache davor hat schon Ja gesagt."
                : `${frage(t.tueren[b.dataset.j], t.feld)} Hier heißt es Nein. Weiter zur nächsten Tür!`,
              "nein",
            );
          }
          patzer = false;
          n++;
          g++;
          k.stand(n);
          b.classList.add("da");
          k.warte(700, () => b.classList.remove("da"));
          const satz = `${name}: ${weg(t.tueren, v, t.feld)} Bändchen: <b>${t.tueren[z][t.tueren[z].length - 1]}</b>.`;
          if (g == t.gaeste.length) {
            q(".hu-wartet").innerHTML = "";
            return ende(t.danach ? `${satz} ${t.danach}` : satz);
          }
          k.melde(satz, "ja");
          gast();
        };
      }
      function ordnen(t) {
        const T = t.tueren.slice();
        const male = () => {
          q(".hu-tueren").innerHTML = T.map((x, j) =>
            tuer(
              x,
              j,
              t.feld,
              x.length == 1
                ? ""
                : `<span class="hu-schieb"><button type="button" data-hin="-1" aria-label="nach links"${j ? "" : " disabled"}>◀</button><button type="button" data-hin="1" aria-label="nach rechts"${j < T.length - 2 ? "" : " disabled"}>▶</button></span>`,
            ),
          ).join("");
        };
        const tab = zeigt =>
          (q(".hu-wartet").innerHTML =
            `<table class="hu-proben"><tbody><tr><th>${t.feld}</th>${t.gaeste.map(v => `<td>${S.T.text(v)}</td>`).join("")}</tr><tr><th>soll</th>${t.gaeste.map(v => band(t.soll, v)).join("")}</tr><tr><th>bekommt</th>${t.gaeste
              .map(v => (zeigt ? band(T, v, band2(t.soll, v)) : "<td>?</td>"))
              .join(
                "",
              )}</tr></tbody></table><button type="button" class="laden hu-test">Gäste durchschicken</button>`);
        const band2 = (X, v) => X[was(X, v)].at(-1);
        const band = (X, v, soll) => {
          const b = band2(X, v);
          return `<td class="b-${b}${soll && soll != b ? " falsch" : ""}">${b}</td>`;
        };
        male();
        tab(false);
        k.melde("Schieb die Türen mit den Pfeilen in die richtige Reihenfolge.");
        q(".hu-tueren").onclick = e => {
          const b = e.target.closest("[data-hin]");
          if (!b || b.disabled) return;
          const j = +b.closest(".hu-tuer").dataset.j;
          const z = j + +b.dataset.hin;
          [T[j], T[z]] = [T[z], T[j]];
          male();
          tab(false);
          k.melde("");
          q(`.hu-tuer[data-j="${z}"] [data-hin="${b.dataset.hin}"]:not(:disabled)`)?.focus({
            preventScroll: true,
          });
        };
        q(".hu-wartet").onclick = e => {
          if (!e.target.closest(".hu-test")) return;
          tab(true);
          const f = t.gaeste.find(v => band2(T, v) != band2(t.soll, v));
          if (f !== undefined) {
            fehler++;
            return k.melde(
              `${t.feld} ${S.T.text(f)}: Hier gibt es ${band2(T, f)} statt ${band2(t.soll, f)}. Denn: ${weg(T, f, t.feld)}`,
              "nein",
            );
          }
          q(".hu-tueren").onclick = null;
          q(".hu-wartet").onclick = null;
          q(".hu-test").remove();
          q(".hu-tueren")
            .querySelectorAll(".hu-schieb")
            .forEach(x => x.remove());
          n++;
          k.stand(n);
          ende(t.danach || "Jetzt stimmt die Reihenfolge.");
        };
      }
      teil();
    },
  },
  "w22 w222",
);

/* ---------- Die Theke: mehrseitige Auswahl ---------- */
TABSPIEL.neu(
  "theke",
  {
    titel: "An der Theke",
    tipps: () => [
      "Eine mehrseitige Auswahl stellt nur <b>eine</b> Frage, hat aber viele mögliche Antworten. Jede Antwort hat ihre eigene Spalte.",
      "„Sonst“ fängt alle auf, die in keiner anderen Spalte vorkommen.",
      "Bei der Formel: Zähl die Klammern. So viele WENN( wie aufgehen, so viele Klammern müssen am Ende zugehen.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const R = d.runden;
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-theke"><p class="wi-auftrag"></p><div class="hu-theke-bild"></div><div class="hu-theke-teile"></div></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      const fertig = t => {
        i++;
        k.stand(i);
        if (i == R.length) {
          k.melde(`${k.sterne(1 - fehler / (R.length * 2))} ${t}`, "ja");
          return gut();
        }
        k.melde(t, "ja");
        k.weiter("Weiter", runde);
      };
      const plan = (r, voll, hand) => {
        // Am Handy schmaler zeichnen, sonst wird die Schrift winzig
        const b = el.clientWidth || (innerWidth < 560 ? innerWidth - 70 : 760);
        return PLAENE.fallauswahl(r.frage, r.faelle, r.sonst, {
          voll,
          frei: hand != null,
          breite: Math.max(330, Math.min(760, b)),
          schrift: b < 420 ? 13 : b < 560 ? 15 : 17,
        });
      };
      function runde() {
        const r = R[i];
        q(".hu-theke > .wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
        (r.art == "formel" ? suche : fuelle)(r);
      }
      function fuelle(r) {
        const n = r.faelle.length;
        const soll = [...r.faelle.map(f => f[1]), r.sonst];
        const C = k.misch([...new Set([...soll, ...(r.falsch || [])])]);
        const L = soll.map(() => null);
        let hand = null;
        const male = () => {
          q(".hu-theke-bild").innerHTML = plan(r, L, hand);
          q(".hu-theke-teile").innerHTML =
            `${r.zettel ? `<div class="hu-zettel">${r.zettel}</div>` : ""}<div class="wi-chips">${C.map((c, j) => `<button type="button" class="wi-chip" data-c="${j}" aria-pressed="${hand == j}">${c}</button>`).join("")}</div>`;
          k.passt();
        };
        male();
        k.melde("Tippe auf ein Essen und dann auf das richtige Feld im Struktogramm.");
        q(".hu-theke-teile").onclick = e => {
          const b = e.target.closest("[data-c]");
          if (!b) return;
          hand = hand == b.dataset.c ? null : +b.dataset.c;
          male();
        };
        const platz = x => {
          const j = +x.dataset.f;
          if (hand == null) return k.melde("Nimm zuerst unten ein Essen.", "nein");
          if (C[hand] != soll[j]) {
            fehler++;
            const wer = j < n ? r.faelle[j][0] : "alle anderen";
            return k.melde(`${C[hand]} für „${wer}“? Lies noch einmal nach.`, "nein");
          }
          L[j] = C[hand];
          hand = null;
          male();
          if (L.includes(null)) return k.melde("Passt!", "ja");
          q(".hu-theke-teile").onclick = null;
          q(".hu-theke-bild").onclick = null;
          const zelle = r.zelle || "B2";
          const kette = r.faelle.reduceRight(
            (rest, [a, b]) => `WENN(${zelle}="${a}";"${b}";${rest})`,
            `"${r.sonst}"`,
          );
          q(".hu-theke-teile").innerHTML =
            `<p class="wi-klein">In Excel heißt das:</p><p>${S.formel("=" + kette)}</p>`;
          fertig(r.danach || "Das Struktogramm ist fertig.");
        };
        const bild = q(".hu-theke-bild");
        bild.onclick = e => e.target.closest("rect[data-f]") && platz(e.target.closest("rect[data-f]"));
        bild.onkeydown = e => {
          const x = e.target.closest("rect[data-f]");
          if (!x || (e.key != "Enter" && e.key != " ")) return;
          e.preventDefault();
          e.stopPropagation();
          platz(x);
        };
      }
      function suche(r) {
        q(".hu-theke-bild").innerHTML = plan(r, [...r.faelle.map(f => f[1]), r.sonst]);
        q(".hu-theke-bild").onclick = null;
        q(".hu-theke-bild").onkeydown = null;
        q(".hu-theke-teile").innerHTML = `<div class="wi-formeln">${k
          .misch([[r.f, ""], ...r.wahl])
          .map(([f, w]) => `<button type="button" data-w="${S.esc(w)}">${S.formel(f)}</button>`)
          .join("")}</div>`;
        k.passt();
        k.melde("Welche Formel macht genau das?");
        q(".hu-theke-teile").onclick = e => {
          const b = e.target.closest("button");
          if (!b || b.disabled) return;
          if (b.dataset.w) {
            fehler++;
            b.disabled = true;
            return k.melde(b.dataset.w, "nein");
          }
          b.classList.add("ja");
          q(".hu-theke-teile").onclick = null;
          fertig(r.danach || "Genau die!");
        };
      }
      runde();
    },
  },
  "w22 w222",
);

/* ---------- Suchlauf: So arbeitet SVERWEIS ---------- */
TABSPIEL.neu(
  "suchlauf",
  {
    titel: "Suchlauf",
    tipps: () => [
      "SVERWEIS sucht immer in der <b>ersten</b> Spalte des Bereichs, von oben nach unten.",
      "Hat es die Zeile gefunden, zählt es nach rechts. Die Suchspalte selbst ist Nummer 1.",
      "Mit FALSCH muss der Wert genau vorkommen, sonst erscheint #NV. Mit WAHR nimmt es die letzte Zeile, die nicht größer ist.",
    ],
    bau(el, d, gut, k) {
      const S = TABSPIEL;
      const T = S.T;
      const R = d.runden;
      let i = 0;
      let fehler = 0;
      el.innerHTML = `<div class="hu-such"><div class="hu-such-blatt"></div><div class="hu-such-rechts"><p class="wi-auftrag"></p><p class="hu-such-f"></p><div class="hu-such-teile"></div></div></div>${k.fuss(R.length, "")}`;
      const q = s => el.querySelector(s);
      function runde() {
        const r = R[i];
        const B = r.blatt || d.blatt;
        const werk = S.werkAus(B);
        const e = T.lies(r.f);
        const [such, bereich, spalte, art] = e.A;
        const wert = such.n == "ref" ? werk.rechne(such, "Blatt") : such.w;
        const Z = T.zellen(T.deutsch(bereich).replace(/\$/g, ""));
        const a = T.ort(Z[0]);
        const b = T.ort(Z[Z.length - 1]);
        const nr = spalte.w;
        const genau = !art || (art.n == "wahr" ? !art.w : art.w === 0);
        // Welche Zeile findet Excel?
        let fund = 0;
        const schau = []; // diese Zeilen sieht sich Excel an
        for (let z = a.z; z <= b.z; z++) {
          const v = werk.wert("Blatt", T.name(a.s, z));
          if (genau) {
            schau.push(z);
            if (T.vgl("=", v, wert)) {
              fund = z;
              break;
            }
          } else {
            if (T.vgl(">", v, wert)) break;
            schau.push(z);
            fund = z;
          }
        }
        const ziel = fund ? T.name(a.s + nr - 1, fund) : "#NV";
        const farben = {};
        const text = S.bunt(r.f, farben);
        let laeuft = false;
        q(".hu-such .wi-auftrag").innerHTML = `<b>${i + 1}.</b> ${r.t}`;
        q(".hu-such-f").innerHTML = `<code class="xt-formel">${text}</code>`;
        q(".hu-such-teile").innerHTML =
          `<dl class="hu-teile"><dt>${S.esc(T.deutsch(such))}</dt><dd>danach wird gesucht</dd><dt>${T.deutsch(bereich)}</dt><dd>hier steht die Liste</dd><dt>${nr}</dt><dd>aus dieser Spalte kommt die Antwort</dd><dt>${genau ? "FALSCH" : "WAHR"}</dt><dd>${genau ? "nur ein genauer Treffer zählt" : "die passende Stufe genügt"}</dd></dl><button type="button" class="hu-nv" data-z="#NV">Steht nicht in der Liste: <b>#NV</b></button>`;
        q(".hu-such-blatt").innerHTML = S.tabelle(B, {
          werk,
          knopf: true,
          klasse: x => (such.n == "ref" && x == T.deutsch(such).replace(/\$/g, "") ? "r1" : ""),
        });
        k.melde("Klicke auf die Zelle, die SVERWEIS als Antwort liefert.");
        const zelle = x => q(`.hu-such-blatt [data-z="${x}"]`)?.closest("td");
        el.querySelector(".hu-such").onclick = ev => {
          const x = ev.target.closest("[data-z]");
          if (!x || laeuft || el.querySelector(".sp-fuss .weiter")) return;
          laeuft = true;
          el.querySelectorAll(".hu-such-blatt td").forEach(t =>
            t.classList.remove("treffer", "ziel", "anders", "hu-licht"),
          );
          const meins = x.dataset.z;
          const gang = j => {
            if (j > 0) zelle(T.name(a.s, schau[j - 1]))?.classList.remove("hu-licht");
            if (j < schau.length) {
              zelle(T.name(a.s, schau[j]))?.classList.add("hu-licht");
              return k.warte(d.tempo || 230, () => gang(j + 1));
            }
            if (!fund) return ende();
            zelle(T.name(a.s, fund)).classList.add("treffer");
            const rechts = s => {
              if (s > a.s + nr - 1) return ende();
              zelle(T.name(s, fund)).classList.add("treffer");
              k.warte(d.tempo || 230, () => rechts(s + 1));
            };
            k.warte(200, () => rechts(a.s + 1));
          };
          k.melde("Excel sucht …");
          gang(0);
          function ende() {
            laeuft = false;
            if (fund) {
              zelle(ziel).classList.remove("treffer");
              zelle(ziel).classList.add("richtig");
            }
            if (meins != ziel) {
              fehler++;
              const o = meins == "#NV" ? null : T.ort(meins);
              if (o) zelle(meins)?.classList.add("anders");
              const grund = !fund
                ? `${S.T.text(wert)} kommt in der ersten Spalte gar nicht vor. Dann zeigt Excel #NV.`
                : !o
                  ? `Doch, Excel findet etwas: ${genau ? "" : "die letzte Stufe, die nicht größer ist, "}in Zeile ${fund}.`
                  : o.z != fund
                    ? genau
                      ? `Excel findet die ${S.T.text(wert)} in Zeile ${fund}. Von dort geht es nach rechts bis zur Spalte Nummer ${nr}.`
                      : `Excel landet in Zeile ${fund}. Es nimmt die letzte Stufe, die nicht größer ist.`
                    : `Die Zeile stimmt. Beim Zählen ist die Suchspalte schon Nummer 1, Nummer ${nr} ist also Spalte ${T.buch(a.s + nr - 1)}.`;
              k.melde(grund, "nein");
              return k.weiter("Noch einmal", () => {
                runde();
              });
            }
            i++;
            k.stand(i);
            const t = r.danach || `Richtig, die Antwort ist „${S.zeig(werk, B, ziel)}“.`;
            if (i == R.length) {
              k.melde(`${k.sterne(1 - fehler / R.length)} ${t}`, "ja");
              return gut();
            }
            k.melde(t, "ja");
            k.weiter("Nächste Suche", runde);
          }
        };
      }
      runde();
    },
  },
  "w22 w222",
);

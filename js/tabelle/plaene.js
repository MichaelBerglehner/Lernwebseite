/* Rechnen wie Excel, Teil 4: aus einer Formel werden Pläne. Gebraucht in den Modulen 2.2.1 und 2.2.2.

   PLAENE.fluss("=AUFRUNDEN(B5*1000/B6;0)", { namen: { B5: "Schinken", B6: "Last" }, aus: "Flüge" })   Datenflussdiagramm
     werte     { B5: 35, B6: 74 }   dann stehen die Zwischenergebnisse an den Pfeilen
     luecken   Liste mit Nummern der Knoten, die leer bleiben, oder true für alle (Spiel „datenfluss“)
     voll      { Nummer: Text }     was in den Lücken schon steht
   PLAENE.struktogramm("=WENN(B5<=74;\"ja\";\"nein\")", { namen, breite })   Struktogramm, auch für verschachteltes WENN
     luecken   ["frage", "ja", "nein"] zeigt Fragezeichen
   PLAENE.ablauf(Formel, { namen })   Programmablaufplan mit Rauten
   PLAENE.fallauswahl("Art", [["Falter", "Nektar"], …], "Wasser", { breite, voll })   Struktogramm für die mehrseitige Auswahl
     voll      Liste mit den Ausgaben, null bleibt eine Lücke zum Anklicken. Ohne voll steht alles da
   Alle liefern SVG-Text. PLAENE.knoten(Formel, o) liefert die Knoten des Diagramms mit ihren Plätzen. */
const PLAENE = (() => {
  const T = TABELLE;
  const esc = t =>
    String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const baum = f => (typeof f == "string" ? T.lies(f) : f);
  const ohneKlammer = e => (e.n == "kl" ? ohneKlammer(e.a) : e);
  const breit = (t, g = 10.4) =>
    [...String(t)].reduce(
      (s, c) =>
        s +
        (/[iljtfr.,:;!'"()| ]/.test(c)
          ? g * 0.55
          : /[mwMW%]/.test(c)
            ? g * 1.35
            : /[A-ZÄÖÜ]/.test(c)
              ? g * 1.15
              : g),
      0,
    );
  const zeigwert = v =>
    v instanceof T.Fehler ? v.code : typeof v == "number" ? T.text(+v.toPrecision(7)) : T.text(v);

  /* ---------- Datenflussdiagramm ---------- */
  function knoten(f, o = {}) {
    const N = [];
    const namen = o.namen || {};
    const neu = (e, art, t, k = []) => {
      const q = { i: N.length, art, t, k, e };
      N.push(q);
      return q;
    };
    const geh = e0 => {
      const e = ohneKlammer(e0);
      if (e.n == "ref" || e.n == "bereich") {
        const a = T.deutsch(e).replace(/\$/g, "");
        return neu(e, "ein", namen[a] || a);
      }
      if (e.n == "op") return neu(e, "fn", e.o, [geh(e.a), geh(e.b)]);
      if (e.n == "fn") return neu(e, "fn", e.w, e.A.filter(x => x.n != "leer").map(geh));
      if (e.n == "pz") return neu(e, "konst", T.deutsch(e));
      if (e.n == "vz") return e.a.n == "zahl" ? neu(e, "konst", T.deutsch(e)) : neu(e, "fn", e.o, [geh(e.a)]);
      if (e.n == "text") return neu(e, "konst", e.w === "" ? "leer" : `„${e.w}“`);
      return neu(e, "konst", T.deutsch(e));
    };
    const W = geh(baum(f));
    const A = neu(null, "aus", o.aus || "Ergebnis", [W]);
    // Plätze: Jeder Knoten steht mittig unter seinen Zutaten
    const H = 44;
    const V = o.eng ? 74 : 88;
    for (const q of N)
      q.b = Math.max(
        q.art == "fn" ? 78 : q.art == "konst" ? 46 : 84,
        breit(q.t) + (q.art == "fn" ? 46 : q.art == "konst" ? 20 : 30),
      );
    // Mit Lücken soll die Größe nichts verraten
    if (o.luecken)
      for (const q of N)
        q.b = Math.max(...N.filter(p => p.art == q.art).map(p => p.b), q.art == "konst" ? 60 : 96);
    const weite = q =>
      (q.w = Math.max(
        q.b + 18,
        q.k.reduce((s, k) => s + weite(k), 0),
      ));
    weite(A);
    const tief = q => (q.k.length ? 1 + Math.max(...q.k.map(tief)) : 0);
    const D = tief(A);
    const setz = (q, x, d) => {
      q.x = x + q.w / 2;
      q.y = (D - d) * V + H / 2 + 6;
      const s = q.k.reduce((n, k) => n + k.w, 0);
      let l = x + (q.w - s) / 2;
      for (const k of q.k) {
        setz(k, l, d + 1);
        l += k.w;
      }
      if (q.k.length == 1) q.x = q.k[0].x;
      else if (q.k.length) q.x = (q.k[0].x + q.k[q.k.length - 1].x) / 2;
    };
    setz(A, 4, 0);
    return { N, A, breite: A.w + 8, hoehe: D * V + H + 14, H };
  }

  function fluss(f, o = {}) {
    const P = knoten(f, o);
    const leer = i => (o.luecken === true || o.luecken?.includes(i)) && o.voll?.[i] === undefined;
    const werte = new Map();
    if (o.werte) {
      const werk = new T.Werk({ Blatt: o.werte });
      for (const q of P.N) {
        if (!q.e) continue;
        try {
          werte.set(q.i, werk.rechne(q.e, "Blatt"));
        } catch (e) {
          werte.set(q.i, e);
        }
      }
      werte.set(P.A.i, werte.get(P.A.k[0].i));
    }
    const S = [];
    const links = new Set(); // Hier biegt der Pfeil nach rechts ab, die Zahl steht deshalb links davon
    for (const q of P.N)
      q.k.forEach((k, i) => {
        const n = q.k.length;
        const spanne = Math.min(q.b * 0.56, 34 * (n - 1));
        const x = n > 1 ? q.x - spanne / 2 + (spanne * i) / (n - 1) : q.x;
        const y0 = k.y + P.H / 2;
        const y1 = q.y - P.H / 2 - 3;
        const m = (y0 + y1) / 2;
        if (x > k.x + 3) links.add(k.i);
        S.push(
          `<path class="pl-pfeil" style="--n:${k.y / 88}" d="M${k.x.toFixed(1)} ${y0}C${k.x.toFixed(1)} ${m + 6} ${x.toFixed(1)} ${m - 8} ${x.toFixed(1)} ${y1 - 6}"/><path class="pl-spitze" d="M${(x - 6).toFixed(1)} ${y1 - 8}h12l-6 10z"/>`,
        );
      });
    for (const q of P.N) {
      const t = o.voll?.[q.i] ?? q.t;
      const l = leer(q.i);
      const k = `pl-k pl-${q.art}${/^[^\w]{1,2}$/.test(t) && q.art == "fn" ? " pl-op" : ""}${l ? " pl-leer" : ""}${o.voll?.[q.i] !== undefined ? " pl-voll" : ""}`;
      const form =
        q.art == "fn"
          ? `<ellipse cx="${q.x.toFixed(1)}" cy="${q.y}" rx="${(q.b / 2).toFixed(1)}" ry="${P.H / 2}"/>`
          : `<rect x="${(q.x - q.b / 2).toFixed(1)}" y="${q.y - P.H / 2 + (q.art == "konst" ? 5 : 0)}" width="${q.b.toFixed(1)}" height="${P.H - (q.art == "konst" ? 10 : 0)}" rx="${q.art == "konst" ? 17 : 5}"/>`;
      const frei = o.luecken === true || o.luecken?.includes(q.i);
      S.push(
        `<g class="${k}"${frei ? ` data-k="${q.i}" role="button" tabindex="0" aria-label="${l ? "leerer Platz" : esc(t)}"` : ""}>${form}<text x="${q.x.toFixed(1)}" y="${q.y + (t == "*" && !l ? 13 : /pl-op/.test(k) && !l ? 9 : 6.5)}">${l ? "?" : esc(t)}</text></g>`,
      );
      if (werte.has(q.i) && q.art != "konst") {
        const w = zeigwert(werte.get(q.i));
        const b = breit(w, 8.6) + 16;
        const unten = q.art != "aus";
        const x = !unten ? q.x + q.b / 2 + 8 : links.has(q.i) ? q.x - 6 - b : q.x + 6;
        const y = unten ? q.y + P.H / 2 + 3 : q.y - 12;
        S.push(
          `<g class="pl-wert"><rect x="${x.toFixed(1)}" y="${y}" width="${b.toFixed(1)}" height="23" rx="11"/><text x="${(x + b / 2).toFixed(1)}" y="${y + 16.5}">${esc(w)}</text></g>`,
        );
      }
    }
    const extra = o.werte ? 70 : 0;
    return `<svg class="pl-fluss" viewBox="0 0 ${Math.ceil(P.breite + extra)} ${P.hoehe + 4}" style="--b:${Math.ceil(P.breite + extra)}px" role="img" aria-label="Datenflussdiagramm: ${esc(o.aus || "Ergebnis")} = ${esc(T.deutsch(baum(f)))}">${S.join("")}</svg>`;
  }

  /* ---------- Bedingungen und Ausgaben in Worten ---------- */
  const ZEICHEN = { "<=": "≤", ">=": "≥", "<>": "≠" };
  const worte = (e0, namen = {}) => {
    const e = ohneKlammer(e0);
    const W = x => worte(x, namen);
    switch (e.n) {
      case "ref":
      case "bereich": {
        const a = T.deutsch(e).replace(/\$/g, "");
        return namen[a] || a;
      }
      case "text":
        return e.w === "" ? "nichts" : `„${e.w}“`;
      case "op": {
        // Klammern um eine Rechnung bleiben stehen: (Beute − Soll) · 0,5
        const K = x => (x.n == "kl" && ohneKlammer(x).n == "op" ? `(${W(x)})` : W(x));
        return `${K(e.a)} ${ZEICHEN[e.o] || { "*": "·", "/": ":", "-": "−" }[e.o] || e.o} ${K(e.b)}`;
      }
      case "fn":
        if (e.w == "UND") return e.A.map(W).join(" und ");
        if (e.w == "ODER") return e.A.map(W).join(" oder ");
        if (e.w == "NICHT") return `nicht (${W(e.A[0])})`;
        return `${e.w}(${e.A.map(W).join("; ")})`;
      case "vz":
        return e.o + W(e.a);
      case "pz":
        return W(e.a) + " %";
      default:
        return T.deutsch(e);
    }
  };
  const istWenn = e => ohneKlammer(e).n == "fn" && ohneKlammer(e).w == "WENN";
  // Text auf mehrere Zeilen verteilen
  const umbruch = (t, platz, g) => {
    const L = [""];
    for (const w of t.split(" ")) {
      const neu = L[L.length - 1] ? L[L.length - 1] + " " + w : w;
      if (breit(neu, g) <= platz || !L[L.length - 1]) L[L.length - 1] = neu;
      else L.push(w);
    }
    return L;
  };

  /* ---------- Struktogramm ---------- */
  function struktogramm(f, o = {}) {
    const g = o.schrift || 17;
    const cw = g * 0.56;
    const Z = g * 1.35;
    const namen = o.namen || {};
    const e = baum(f);
    const blaetter = x =>
      istWenn(x) ? blaetter(ohneKlammer(x).A[1]) + blaetter(ohneKlammer(x).A[2] || { n: "text", w: "" }) : 1;
    const B = o.breite || Math.max(360, blaetter(e) * 170);
    const S = [];
    const frei = o.luecken || [];
    const zeile = (t, x, y, anker = "middle", k = "") =>
      `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anker}" class="${k}">${esc(t)}</text>`;
    // zeichnet und liefert die Höhe
    const male = (x0, y, b, x, wo) => {
      const q = ohneKlammer(x);
      if (!istWenn(q)) {
        const l = frei.includes(wo);
        const L = l ? ["?"] : umbruch((o.ausgabe ?? "Ausgabe: ") + worte(q, namen), b - 16, cw);
        const h = Math.max(46, L.length * Z + 20);
        S.push({
          y,
          h: 0,
          t: H =>
            `<rect x="${x0.toFixed(1)}" y="${y.toFixed(1)}" width="${b.toFixed(1)}" height="${H.toFixed(1)}" class="st-aus${l ? " st-leer" : ""}" data-st="${wo}"/>${L.map((t, i) => zeile(t, x0 + b / 2, y + H / 2 + (i - (L.length - 1) / 2) * Z + g * 0.35)).join("")}`,
        });
        const ich = S[S.length - 1];
        return [h, H => (ich.h = H)];
      }
      const [c, j, n = { n: "text", w: "" }] = q.A;
      const wj = blaetter(j);
      const wn = blaetter(n);
      const bj = (b * wj) / (wj + wn);
      const l = frei.includes("frage") && wo == "";
      const L = l ? ["?"] : umbruch(worte(c, namen) + (/[<>=]/.test(T.deutsch(c)) ? "?" : ""), b * 0.62, cw);
      const hk = L.length * Z + 40;
      const nr = S.length;
      S.push(null);
      const [hj, sj] = male(x0, y + hk, bj, j, wo + "ja");
      const [hn, sn] = male(x0 + bj, y + hk, b - bj, n, wo + "nein");
      const hu = Math.max(hj, hn);
      S[nr] = {
        h: hk,
        t: () =>
          `<rect x="${x0.toFixed(1)}" y="${y.toFixed(1)}" width="${b.toFixed(1)}" height="${hk.toFixed(1)}" class="st-frage${l ? " st-leer" : ""}" data-st="${wo || "frage"}"/><path class="st-linie" d="M${x0.toFixed(1)} ${y.toFixed(1)}L${(x0 + bj).toFixed(1)} ${(y + hk).toFixed(1)}L${(x0 + b).toFixed(1)} ${y.toFixed(1)}"/>${L.map((t, i) => zeile(t, x0 + bj + (b / 2 - bj) * (1 - (i + 1) / (L.length + 2)), y + (i + 1) * Z + 3)).join("")}${zeile("ja", x0 + 10, y + hk - 8, "start", "st-ja")}${zeile("nein", x0 + b - 10, y + hk - 8, "end", "st-nein")}`,
      };
      sj(hu);
      sn(hu);
      return [hk + hu, H => (sj(H - hk), sn(H - hk))];
    };
    const [h, strecke] = male(2, 2, B - 4, e, "");
    strecke(h);
    return `<svg class="pl-struktogramm" viewBox="0 0 ${B} ${(h + 4).toFixed(0)}" style="--b:${B}px" font-size="${g}" role="img" aria-label="Struktogramm: ${esc(worte(e, namen))}">${S.map(s => s.t(s.h)).join("")}</svg>`;
  }

  /* ---------- Struktogramm für die mehrseitige Auswahl ---------- */
  function fallauswahl(frage, faelle, sonst, o = {}) {
    const g = o.schrift || 17;
    const L = [...faelle, ["sonst", sonst]];
    const n = L.length;
    const B = o.breite || Math.max(360, n * 130);
    const b = (B - 4) / n;
    const HK = 58;
    const HF = 36;
    const Z = g * 1.35;
    const ecke = 2 + b * (n - 1);
    const t = (x, y, s, k = "") =>
      `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" class="${k}">${esc(s)}</text>`;
    const texte = L.map((f, j) => {
      const leer = o.voll && o.voll[j] == null;
      return leer ? ["?"] : umbruch((o.ausgabe ?? "") + (o.voll ? o.voll[j] : f[1]), b - 12, g * 0.56);
    });
    const HA = Math.max(50, Math.max(...texte.map(x => x.length)) * Z + 22);
    const H = HK + HF + HA;
    const S = [
      `<rect x="2" y="2" width="${B - 4}" height="${HK}" class="st-frage"/><path class="st-linie" d="M2 2L${ecke.toFixed(1)} ${HK + 2}L${B - 2} 2"/>${t(2 + (B - 4) * 0.52, 2 + g * 1.25, frage + "?")}`,
    ];
    L.forEach((f, j) => {
      const x = 2 + b * j;
      const leer = o.voll && o.voll[j] == null;
      S.push(
        `<rect x="${x.toFixed(1)}" y="${HK + 2}" width="${b.toFixed(1)}" height="${HF}" class="st-fall"/>${t(x + b / 2, HK + 2 + HF / 2 + g * 0.35, f[0], j == n - 1 ? "st-nein" : "st-ja")}`,
        `<rect x="${x.toFixed(1)}" y="${HK + HF + 2}" width="${b.toFixed(1)}" height="${HA.toFixed(1)}" class="st-aus${leer ? " st-leer" : ""}${leer && o.frei ? " st-frei" : ""}"${leer ? ` data-f="${j}" role="button" tabindex="0" aria-label="Platz für ${esc(f[0])}"` : ""}/>${texte[j].map((s, i) => t(x + b / 2, HK + HF + 2 + HA / 2 + (i - (texte[j].length - 1) / 2) * Z + g * 0.35, s)).join("")}`,
      );
    });
    return `<svg class="pl-struktogramm pl-faelle" viewBox="0 0 ${B} ${(H + 4).toFixed(0)}" style="--b:${B}px" font-size="${g}" role="img" aria-label="Struktogramm mit mehreren Fällen: ${esc(frage)}">${S.join("")}</svg>`;
  }

  /* ---------- Programmablaufplan ---------- */
  function ablauf(f, o = {}) {
    const g = o.schrift || 16;
    const cw = g * 0.56;
    const namen = o.namen || {};
    const S = [];
    const e = baum(f);
    const kette = [];
    let r = e;
    while (istWenn(r)) {
      const q = ohneKlammer(r);
      kette.push(q);
      r = q.A[2] || { n: "text", w: "" };
    }
    // Rauten untereinander, „ja“ geht nach rechts zur Ausgabe
    const RB = 250;
    const RH = 84;
    const AB = Math.max(
      150,
      ...kette.map(q => breit((o.ausgabe ?? "") + worte(q.A[1], namen), cw) + 46),
      breit(worte(r, namen), cw) + 46,
    );
    const x = RB / 2 + 6;
    const xa = RB + 84;
    const B = xa + AB + 8;
    let y = 24;
    S.push(
      `<rect x="${x - 48}" y="4" width="96" height="36" rx="18" class="ab-start"/><text x="${x}" y="28" text-anchor="middle">Start</text>`,
    );
    y = 40;
    const pfeil = (d, sx, sy, w) =>
      `<path class="pl-pfeil" d="${d}"/><path class="pl-spitze" d="M${sx - 6} ${sy - 9}h12l-6 10z"${w ? ` transform="rotate(${w} ${sx} ${sy})"` : ""}/>`;
    for (const q of kette) {
      const m = y + 26 + RH / 2;
      S.push(pfeil(`M${x} ${y}V${m - RH / 2 - 8}`, x, m - RH / 2));
      S.push(
        `<path class="ab-raute" d="M${x - RB / 2} ${m}L${x} ${m - RH / 2}L${x + RB / 2} ${m}L${x} ${m + RH / 2}Z"/>`,
      );
      const L = umbruch(worte(q.A[0], namen) + "?", RB * 0.66, cw);
      L.forEach((t, i) =>
        S.push(
          `<text x="${x}" y="${m + (i - (L.length - 1) / 2) * g * 1.25 + g * 0.35}" text-anchor="middle">${esc(t)}</text>`,
        ),
      );
      S.push(
        pfeil(`M${x + RB / 2} ${m}H${xa - 10}`, xa, m, -90) +
          `<text x="${x + RB / 2 + 14}" y="${m - 9}" class="st-ja">ja</text><text x="${x + 12}" y="${m + RH / 2 + 18}" class="st-nein">nein</text>`,
      );
      S.push(
        `<path class="ab-aus" d="M${xa + 14} ${m - 22}H${xa + AB}L${xa + AB - 14} ${m + 22}H${xa}Z"/><text x="${xa + AB / 2}" y="${m + 6}" text-anchor="middle">${esc(worte(q.A[1], namen))}</text>`,
      );
      y = m + RH / 2;
    }
    S.push(pfeil(`M${x} ${y}V${y + 22}`, x, y + 31));
    S.push(
      `<path class="ab-aus" d="M${x - AB / 2 + 14} ${y + 32}H${x + AB / 2}L${x + AB / 2 - 14} ${y + 76}H${x - AB / 2}Z"/><text x="${x}" y="${y + 60}" text-anchor="middle">${esc(worte(r, namen))}</text>`,
    );
    return `<svg class="pl-ablauf" viewBox="0 0 ${Math.ceil(B)} ${Math.ceil(y + 82)}" style="--b:${Math.ceil(B)}px" font-size="${g}" role="img" aria-label="Programmablaufplan">${S.join("")}</svg>`;
  }

  return { fluss, knoten, struktogramm, fallauswahl, ablauf, worte, breit };
})();

// Klickwege wie {Start > Sortieren} in allen Texten der beiden Module zeigen
for (const m of ["i221", "i222"])
  if (typeof THEMEN != "undefined" && THEMEN[m]?.kapitel)
    THEMEN[m].kapitel = THEMEN[m].kapitel.map(DATEICHECK.ueberall);

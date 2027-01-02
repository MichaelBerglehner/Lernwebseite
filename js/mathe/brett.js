/* Zeichenbrett: Dreiecke und Vierecke Schritt für Schritt konstruieren wie mit Zirkel und Geodreieck.

   Man tippt zuerst auf ein Maß und dann auf den Punkt, in dem es beginnt. Aus einer Seite wird ein Kreis, aus einem Winkel
   ein freier Schenkel. Wo sich zwei Linien treffen, liegt die nächste Ecke. Rechts schreibt das Brett die
   Konstruktionsbeschreibung mit.

   BRETT.bau(el, auftrag, { fehler, fertig })
     auftrag.stuecke   { c: 6, α: 50, b: 4 }, die Reihenfolge ist die Reihenfolge der Knöpfe. Bei Vierecken auch d, e, f, δ
     auftrag.E         Eckpunkte der Lösung { A, B, C } oder { A, B, C, D }. Bei Dreiecken darf E fehlen.
     auftrag.dazu      besondere Linien beim Viereck:
                       { k: "∥", art: "parallel", text: "c ∥ a", zu: "AB", neu: "CD" }        Parallele zu AB durch C oder D
                       { k: "s", art: "spiegel", text: "Achse AC", achse: "AC", neu: "BD" }   Spiegelbild von B oder D
                       { k: "m", art: "spiegel", text: "Achse m", mitte: "AB", neu: "CD" }    Achse ist die Mittelsenkrechte
     auftrag.skizze    false: keine Skizze neben dem Brett
     auftrag.text      andere Aufschriften für die Knöpfe: { c: "|AB| = 6 cm" }
     auftrag.frage     { γ: { f: "Wie groß ist γ?", tipp: "…", alle: ["a", "b"] } }: Auf dem Knopf steht „γ = ?“. Wer es
                       braucht, rechnet es zuerst aus. alle sind Maße, die man damit auch kennt.
     auftrag.gleich    gleich lange Seiten, in der Skizze mit Strichen markiert: ["a", "b"]
     auftrag.namen     andere Buchstaben für die Ecken, zum Beispiel "PQR"
     fehler(Text)      wird bei jedem falschen Schritt gerufen
     fertig()          wenn die Figur steht
   Zurück kommt { tipp(), loese(), fest() }: nächster Schritt in Worten, von selbst fertig zeichnen, sperren.

   BRETT.skizze(auftrag)   Planfigur mit den gegebenen Stücken in Farbe
   BRETT.bildchen(auftrag) fertige Zeichnung mit allen Linien
   BRETT.muster(auftrag)   dasselbe mit der Beschreibung dazu */
const BRETT = (() => {
  const { ab, richtung, weit, kreise, kreisGerade, geraden, spiegel, mitte, winkel } = GEO;
  const ENDEN = { a: "AB", b: "BC", c: "CD", d: "DA", e: "AC", f: "BD" }; // beim Viereck
  const de = x => String(Math.round(x * 10) / 10).replace(".", ",");
  const passt = () => dispatchEvent(new Event("resize")); // folien.js passt die Größe neu an
  const ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

  const ZIRKEL =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5L6 20M12 5L18 18M12 2v3M18 18l1 3"/><circle cx="12" cy="5" r="2"/></svg>';
  const WINKEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19H22L12 6Z M9 15.500h6"/></svg>';
  const LINEAL =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9H22V16H2ZM6 9v3M10 9v4M14 9v3M18 9v4"/></svg>';
  const ACHSE =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2V22M9 7L3 17H9ZM15 7L21 17H15Z"/></svg>';

  /* ---------- Was hängt wo? ---------- */
  function figur(o) {
    const vier = !!(o.E?.D || o.dazu);
    const R = vier ? ["A", "B", "C", "D"] : ["A", "B", "C"];
    const enden = vier ? ENDEN : GEO.ENDEN;
    const E = o.E || GEO.ecken(GEO.dreiecke(o.stuecke).D[0]);
    const n = R.length;
    const nach = X => R[(R.indexOf(X) + 1) % n];
    const vor = X => R[(R.indexOf(X) + n - 1) % n];
    return { vier, R, enden, E, nach, vor, name: X => (o.namen ? o.namen[R.indexOf(X)] : X) };
  }
  const istWinkel = k => k in GEO.ECKE;
  const maß = (k, w) => `${k}\u00a0=\u00a0${de(w)}` + (istWinkel(k) ? "°" : "\u00a0cm");

  // Maße, die man erst ausrechnen muss: Maß -> Frage
  const offene = o =>
    new Map(
      Object.entries(o.frage || {}).flatMap(([k, q]) => [k, ...(q.alle || [])].map(x => [x, { ...q, k }])),
    );

  // Planfigur mit den gegebenen Stücken in Farbe
  function skizze(o, { breite = 200, hoehe = 130 } = {}) {
    const F = figur(o);
    const P = F.R.map(X => F.E[X]);
    const M = mitte(...P);
    return GEO.bild(
      { breite, hoehe, rand: 24, size: 17 },
      f => {
        f.flaeche(P);
        const offen = offene(o);
        const gegeben = k => o.stuecke[k] != null && !offen.has(k);
        for (const [w, X] of Object.entries(GEO.ECKE))
          if (gegeben(w)) f.winkel(F.E[X], F.E[F.nach(X)], F.E[F.vor(X)], w, "geg");
        f.vieleck(P, "ohne", "duenn");
        for (const [s, [X, Y]] of Object.entries(F.enden)) {
          if (gegeben(s)) {
            f.strecke(F.E[X], F.E[Y], "gelb");
            f.mass(F.E[X], F.E[Y], s, "ef".includes(s) ? [M[0] - 1, M[1] - 1] : M, "gelb");
          }
          if (o.gleich?.includes(s)) f.gleich(F.E[X], F.E[Y], 1);
        }
        F.R.forEach(X => f.ecke(F.E[X], F.name(X), M));
      },
      "Planfigur. Gegeben sind " +
        Object.keys(o.stuecke)
          .filter(k => !offene(o).has(k))
          .join(", "),
    );
  }

  function bau(el, o, { fehler = () => {}, fertig = () => {} } = {}) {
    const F = figur(o);
    const { R, enden, E, nach, vor, name } = F;
    const S = o.stuecke;
    const D = Object.fromEntries((o.dazu || []).map(d => [d.k, d]));
    const offen = offene(o);
    const auf = k => (offen.has(k) ? `${k}\u00a0=\u00a0?` : o.text?.[k] || maß(k, S[k]));
    const strecke = k => GEO.strecke(name(enden[k][0]) + name(enden[k][1]));
    let Z = null; // Lösung, gedreht auf die gezeichnete Grundseite
    let P = {}; // schon gezeichnete Ecken
    let L = []; // Kreise, Schenkel und Parallelen: { fuer, art, ... }
    let wahl = null; // angetipptes Maß
    let weg = []; // Schritte für die Beschreibung
    let da = new Set(); // verwendete Maße
    let alt = []; // für „Schritt zurück“
    let zu = false;
    let neu = false; // letzte Linie mit Bewegung zeichnen
    let uhr = null;

    // Die Zeichnung nutzt den Platz aus: neben Planfigur und Text in der Breite, und in der Höhe so viel, dass auf einem
    // niedrigen Bildschirm noch alles ohne Scrollen zu sehen ist. folien.js verkleinert volle Seiten, im Mittel auf 85 %
    const groesse = () => {
      const px = el.clientWidth ? MZ.rahmen(el).width : 0;
      if (!px) return [440, 310]; // fertige Zeichnung für den Hefteintrag
      const quer = innerWidth >= 900;
      const z = quer ? 0.85 : 1;
      const platz = px / z;
      const breit = platz - (platz >= 700 ? 252 : platz >= 540 ? 208 : 0);
      const oben = el.closest(".ma-aufgabe")?.querySelector(".ma-frage");
      const sagt = el.closest(".ma-ent")?.querySelector(".ma-sprech");
      const kopf = el.closest(".ma-training")?.querySelector(".ma-kopf"); // Stufen, im Selbsttest das Thema und die Lampen
      const rest = sagt
        ? sagt.offsetHeight + 210
        : (oben?.offsetHeight || 60) + (kopf?.offsetHeight || 44) + 138;
      const hoch = Math.max(250, Math.min(breit * 0.74, quer ? (innerHeight - 140) / z - rest : 900));
      const k = Math.max(1, Math.min(1.25, breit / 420));
      return [breit / k, hoch / k].map(Math.round);
    };
    let [W, H] = groesse();
    const art = k => (D[k] ? (D[k].art == "spiegel" ? ACHSE : LINEAL) : istWinkel(k) ? WINKEL : ZIRKEL);
    const masse = [...Object.keys(S), ...Object.keys(D)]
      .map(
        k =>
          `<button type="button" data-k="${k}" aria-pressed="false">${art(k)}<span>${D[k] ? D[k].text : auf(k)}</span></button>`,
      )
      .join("");
    el.innerHTML = `<div class="mg-brett"><div class="mg-oben"><div class="mg-echo" data-echo></div><div class="mg-masse" role="group" aria-label="Gegebene Maße">${masse}</div><div class="mg-sagt" role="status"></div></div><div class="mg-flaeche"><svg viewBox="0 0 ${W} ${H}" class="mg mg-zeichnung" role="group" aria-label="Zeichenbrett"></svg></div><div class="mg-rechts"><p class="mg-gemessen" hidden></p>${o.skizze === false ? "" : `<div class="mg-skizze"><b>Planfigur</b>${skizze(o)}</div>`}<div class="mg-text"><b>Beschreibung:</b><ol></ol></div><p class="mg-knoepfe"><button type="button" class="hell" data-zurueck>Schritt zurück</button></p></div></div>`;
    const svg = el.querySelector("svg.mg-zeichnung");
    const sagt = el.querySelector(".mg-sagt");
    const liste = el.querySelector("ol");
    const knopf = k => el.querySelector(`[data-k="${k}"]`);
    const sag = (t, art = "") => {
      sagt.innerHTML = t;
      sagt.className = "mg-sagt " + art;
    };

    /* ---------- Rechnen ---------- */
    const unbekannt = () => R.filter(X => !P[X]);
    // Linie, die ein Maß im Punkt X ergibt, oder ein Grund, warum es dort nicht geht
    function linie(k, X) {
      const d = D[k];
      if (d) {
        if (!d.neu.includes(X))
          return {
            grund:
              d.art == "parallel"
                ? `Die Parallele geht durch ${name(d.neu[0])} oder ${name(d.neu[1])}.`
                : `Spiegle ${name(d.neu[0])} oder ${name(d.neu[1])}.`,
          };
        const fuer = d.neu.replace(X, "");
        if (P[fuer]) return { grund: "Diese Ecke steht schon." };
        const [U, V] = d.art == "parallel" ? d.zu : d.achse || d.mitte;
        if (!P[U] || !P[V]) return { grund: "Dafür fehlt noch ein Punkt." };
        if (d.art == "spiegel") {
          const a = d.achse
            ? [P[U], P[V]]
            : [mitte(P[U], P[V]), ab(mitte(P[U], P[V]), richtung(P[U], P[V]) + 90, 1)];
          return { fuer, art: "spiegel", von: X, bild: spiegel(P[X], ...a), achse: a, k };
        }
        // Die Parallele läuft von X aus in die Richtung, in der die Figur liegt
        return { fuer, art: "schenkel", S: X, grad: richtung(Z[X], Z[fuer]), k, parallel: true };
      }
      if (istWinkel(k)) {
        const V = GEO.ECKE[k];
        if (X != V) return { grund: `${k} ist der Winkel bei ${name(V)}.` };
        const n = nach(V);
        const v = vor(V);
        if (P[n] && P[v]) return { grund: "Dieser Winkel liegt schon fest." };
        if (!P[n] && !P[v]) return { grund: "Hier fehlt noch ein Schenkel." };
        return P[n]
          ? { fuer: v, art: "schenkel", S: V, grad: richtung(P[V], P[n]) + S[k], k }
          : { fuer: n, art: "schenkel", S: V, grad: richtung(P[V], P[v]) - S[k], k };
      }
      const [U, V] = enden[k];
      if (X != U && X != V) {
        const gegen = !F.vier && GEO.ECKE[{ a: "α", b: "β", c: "γ" }[k]] == X;
        return {
          grund: gegen
            ? `Die Seite ${k} liegt ${name(X)} gegenüber. Sie beginnt in ${name(U)} oder in ${name(V)}.`
            : `${k} ist die Strecke ${strecke(k)}. Sie beginnt nicht in ${name(X)}.`,
        };
      }
      const fuer = X == U ? V : U;
      if (P[fuer]) return { grund: "Diese Strecke liegt schon fest." };
      return { fuer, art: "kreis", M: X, r: S[k], k };
    }
    const frei = () => [...Object.keys(S), ...Object.keys(D)].filter(k => !da.has(k));
    // Alle Linien für die Ecke X, die mit den übrigen Maßen noch möglich sind
    const moeglich = (X, K = frei()) =>
      K.flatMap(k =>
        R.filter(Y => P[Y])
          .map(Y => linie(k, Y))
          .filter(l => l.fuer == X),
      );

    function schnitte(X) {
      const M = L.filter(l => l.fuer == X);
      if (M.length < 2) return [];
      const [l, m] = M;
      const g = x => [P[x.S], ab(P[x.S], x.grad, 1)];
      const vorne = (x, Q) =>
        x.art != "schenkel" || Math.abs(GEO.modulo(richtung(P[x.S], Q) - x.grad + 180) - 180) < 1;
      let Q;
      if (l.art == "kreis" && m.art == "kreis") Q = kreise(P[l.M], l.r, P[m.M], m.r);
      else if (l.art == "kreis") Q = kreisGerade(P[l.M], l.r, ...g(m));
      else if (m.art == "kreis") Q = kreisGerade(P[m.M], m.r, ...g(l));
      else Q = [geraden(...g(l), ...g(m))].filter(Boolean);
      // Nur auf der Seite der Grundlinie, auf der die Figur liegt
      const oben = Math.sign(Z[X][1]);
      return Q.filter(q => vorne(l, q) && vorne(m, q) && Math.sign(Math.round(q[1] * 1e6)) == oben);
    }

    // Kommt man von diesen Ecken aus mit den übrigen Maßen weiter?
    const gehtWeiter = () =>
      !unbekannt().length ||
      unbekannt().some(
        X =>
          L.filter(l => l.fuer == X).length + moeglich(X).length >= 2 ||
          moeglich(X).some(l => l.art == "spiegel"),
      );

    /* ---------- Zeichnen ---------- */
    let u = 1;
    let fx = 0;
    let fy = 0;
    const px = Q => [fx + Q[0] * u, fy - Q[1] * u];
    const r1 = x => Math.round(x * 10) / 10;
    const z = Q => px(Q).map(r1).join(" ");

    function einpassen(grund) {
      const [U, V] = enden[grund];
      const g = richtung(E[U], E[V]);
      Z = Object.fromEntries(R.map(X => [X, ab([0, 0], richtung(E[U], E[X]) - g, weit(E[U], E[X]))]));
      Z[U] = [0, 0];
      const X = R.map(k => Z[k][0]);
      const Y = R.map(k => Z[k][1]);
      const [x0, x1, y0, y1] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)];
      u = Math.min((W - 90) / (x1 - x0), (H - 78) / (y1 - y0), 62);
      fx = W / 2 - ((x0 + x1) / 2) * u;
      fy = H / 2 + ((y0 + y1) / 2) * u;
    }

    function zeichne() {
      const T = [];
      const kasten = u < 24 ? 1 : 0.5;
      if (Z) {
        const g = [];
        for (let x = Math.ceil(-fx / u / kasten) * kasten; fx + x * u < W; x += kasten)
          g.push(`M${r1(fx + x * u)} 0V${H}`);
        for (let y = Math.ceil((fy - H) / u / kasten) * kasten; fy - y * u > 0; y += kasten)
          g.push(`M0 ${r1(fy - y * u)}H${W}`);
        T.push(`<path d="${g.join("")}" class="mg-karo"/>`);
      } else
        T.push(
          `<text x="${W / 2}" y="${H / 2}" class="mg-t mg-leer" font-size="19">Hier entsteht deine Zeichnung.</text>`,
        );
      const ganz = !unbekannt().length;
      if (ganz) T.push(`<path d="M${R.map(X => z(P[X])).join("L")}Z" class="mg-f f-hell"/>`);
      L.forEach((l, i) => {
        const letzte = neu && i == L.length - 1 && !ruhig();
        if (l.art == "kreis") {
          const [x, y] = px(P[l.M]);
          const r = l.r * u;
          T.push(
            `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" pathLength="100" class="mg-l l-bau${letzte ? " mg-malt" : ""}"/>`,
          );
          if (letzte)
            T.push(
              `<g class="mg-zirkel" style="transform-origin:${r1(x)}px ${r1(y)}px"><path d="M${r1(x)} ${r1(y)}L${r1(x + r / 2)} ${r1(y - Math.max(60, r * 0.7))}L${r1(x + r)} ${r1(y)}"/><circle cx="${r1(x + r / 2)}" cy="${r1(y - Math.max(60, r * 0.7))}" r="6"/></g>`,
            );
        } else if (l.art == "schenkel") {
          const Q = ab(P[l.S], l.grad, 40);
          T.push(
            `<path d="M${z(P[l.S])}L${z(Q)}" pathLength="100" class="mg-l l-bau${letzte ? " mg-malt" : ""}"/>`,
          );
        }
      });
      // Winkel an fertigen und freien Schenkeln
      Object.keys(S)
        .filter(k => istWinkel(k) && da.has(k))
        .forEach(k => {
          const V = GEO.ECKE[k];
          const l = L.find(x => x.k == k);
          const n = P[nach(V)] || (l && ab(P[V], l.grad, 9));
          const v = P[vor(V)] || (l && ab(P[V], l.grad, 9));
          if (!n || !v) return;
          const R0 = 30;
          const g = richtung(P[V], n);
          const w = winkel(P[V], n, v);
          const [x, y] = px(P[V]);
          const A = ab([0, 0], g, R0);
          const B = ab([0, 0], g + w, R0);
          const M = ab([0, 0], g + w / 2, w < 48 ? R0 + 13 : R0 * 0.62);
          T.push(
            `<path d="M${r1(x)} ${r1(y)}l${r1(A[0])} ${r1(-A[1])}A${R0} ${R0} 0 0 0 ${r1(x + B[0])} ${r1(y - B[1])}Z" class="mg-w w-geg"/><text x="${r1(x + M[0])}" y="${r1(y - M[1] + 6)}" font-size="17" class="mg-t t-winkel">${k}</text>`,
          );
        });
      // Seiten, die schon fest liegen
      const seiten = Object.entries(enden).filter(
        ([k, [U, V]]) => P[U] && P[V] && ("ef".includes(k) && F.vier ? da.has(k) : ganz || da.has(k)),
      );
      seiten.forEach(([k, [U, V]]) =>
        T.push(
          `<path d="M${z(P[U])}L${z(P[V])}" class="mg-l${"ef".includes(k) && F.vier ? " l-duenn" : ""}"/>`,
        ),
      );
      const M = ganz ? mitte(...R.map(X => P[X])) : Z ? mitte(...R.map(X => Z[X])) : [0, 0];
      R.filter(X => P[X]).forEach(X => {
        const [x, y] = px(P[X]);
        const m = px(M);
        const n = Math.hypot(x - m[0], y - m[1]) || 1;
        const an = wahl && !zu;
        T.push(
          `<g class="mg-punkt${an ? " an" : ""}" data-p="${X}"${zu ? "" : ` tabindex="0" role="button" aria-label="Punkt ${name(X)}"`}><circle cx="${r1(x)}" cy="${r1(y)}" r="24" class="mg-treff"/><circle cx="${r1(x)}" cy="${r1(y)}" r="6" class="mg-p"/><text x="${r1(x + ((x - m[0]) / n) * 19)}" y="${r1(y + ((y - m[1]) / n) * 19 + 7)}" font-size="20" class="mg-t t-ecke">${name(X)}</text></g>`,
        );
      });
      if (!zu)
        unbekannt().forEach(X =>
          schnitte(X).forEach((Q, i) => {
            const [x, y] = px(Q);
            T.push(
              `<g class="mg-frei" data-x="${X}" data-i="${i}" tabindex="0" role="button" aria-label="Schnittpunkt${i ? " " + (i + 1) : ""}, hier liegt ${name(X)}"><circle cx="${r1(x)}" cy="${r1(y)}" r="26" class="mg-treff"/><circle cx="${r1(x)}" cy="${r1(y)}" r="9" class="mg-ring"/></g>`,
            );
          }),
        );
      svg.innerHTML = T.join("");
      el.querySelectorAll("[data-k]").forEach(b => {
        b.setAttribute("aria-pressed", b.dataset.k == wahl);
        b.disabled = zu || da.has(b.dataset.k);
        b.classList.toggle("fertig", da.has(b.dataset.k));
      });
      el.querySelector("[data-zurueck]").disabled = zu || !alt.length;
      el.querySelector(".mg-knoepfe").hidden = zu;
      liste.innerHTML = weg.map(t => `<li>${t}</li>`).join("");
      neu = false;
      // Wird die Beschreibung länger als die Zeichnung, muss die Seite vielleicht kleiner werden
      if (el.querySelector(".mg-rechts").offsetHeight > el.querySelector(".mg-flaeche").offsetHeight) passt();
    }

    /* ---------- Schritte ---------- */
    const merke = () => alt.push({ P: { ...P }, L: [...L], da: new Set(da), weg: [...weg], Z, u, fx, fy });
    function falsch(text) {
      sag(text, "falsch");
      knopf(wahl)?.classList.add("wackel");
      const w = wahl;
      setTimeout(() => knopf(w)?.classList.remove("wackel"), 500);
      fehler(text);
    }

    // Ein Maß fehlt noch: zuerst ausrechnen
    function rechne(k) {
      const q = offen.get(k);
      wahl = null;
      zeichne();
      sagt.className = "mg-sagt";
      sagt.innerHTML = `<form class="mg-rechne"><label>${q.f} <input type="text" inputmode="decimal" autocomplete="off"></label><span>${istWinkel(k) ? "°" : "cm"}</span><button type="submit">Prüfen</button><p></p></form>`;
      const i = sagt.querySelector("input");
      i.oninput = () => i.classList.remove("nein");
      if (matchMedia("(hover:hover)").matches) i.focus({ preventScroll: true });
      sagt.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const n = parseFloat(i.value.replace(",", "."));
        if (isNaN(n)) return i.focus();
        if (Math.abs(n - S[k]) > 0.001) {
          i.classList.add("nein");
          i.select();
          sagt.querySelector("p").innerHTML = q.tipp;
          passt();
          return fehler(q.tipp);
        }
        weiss(k);
        sag(`Genau: ${maß(k, S[k])}. Jetzt kannst du damit zeichnen.`, "gut");
      };
      passt();
    }
    // Ab jetzt ist das Maß bekannt
    function weiss(k) {
      const q = offen.get(k);
      [...offen].forEach(([x, y]) => y.k == q.k && offen.delete(x));
      Object.keys(S).forEach(x => (knopf(x).querySelector("span").innerHTML = auf(x)));
    }

    function nimmMass(k) {
      if (zu || da.has(k)) return;
      if (offen.has(k)) return rechne(k);
      if (!Z) {
        if (D[k]) return falsch("Zeichne zuerst eine Seite.");
        if (istWinkel(k)) return falsch("Ein Winkel braucht einen Schenkel. Fang mit einer Seite an.");
        merke();
        einpassen(k);
        const [U, V] = enden[k];
        P = { [U]: Z[U], [V]: Z[V] };
        da.add(k);
        if (!gehtWeiter()) {
          zurueck();
          const w = Object.keys(S).find(istWinkel);
          return falsch(
            w && !F.vier
              ? `${w} liegt bei ${name(GEO.ECKE[w])}. Dort endet die Seite ${k} nicht. Fang mit einer anderen Seite an.`
              : "Mit dieser Seite kommst du nicht weiter. Fang mit einer anderen an.",
          );
        }
        weg.push(`Zeichne ${strecke(k)} mit ${maß(k, S[k])}.`);
        zeichne();
        return frag();
      }
      wahl = wahl == k ? null : k;
      zeichne();
      if (!wahl) return frag();
      sag(
        D[k]
          ? D[k].art == "parallel"
            ? "Durch welchen Punkt geht die Parallele?"
            : "Welchen Punkt spiegelst du?"
          : istWinkel(k)
            ? "In welchem Punkt trägst du den Winkel an?"
            : "In welchem Punkt stichst du mit dem Zirkel ein?",
      );
    }

    function nimmPunkt(X) {
      if (zu) return;
      if (!wahl) return sag("Tippe zuerst oben auf ein Maß.");
      const l = linie(wahl, X);
      if (l.grund) return falsch(l.grund);
      merke();
      da.add(wahl);
      const k = wahl;
      wahl = null;
      if (l.art == "spiegel") {
        weg.push(
          `Spiegle ${name(X)} an der Achse${D[k].achse ? ` ${name(D[k].achse[0])}${name(D[k].achse[1])}` : ""}. Das Spiegelbild ist ${name(l.fuer)}.`,
        );
        return setze(l.fuer, l.bild);
      }
      L.push(l);
      neu = true;
      weg.push(
        l.art == "kreis"
          ? `Zeichne um ${name(X)} den Kreis mit dem Radius ${maß(k, S[k])}.`
          : l.parallel
            ? `Zeichne durch ${name(X)} die Parallele zu ${GEO.strecke(name(D[k].zu[0]) + name(D[k].zu[1]))}.`
            : `Trage in ${name(X)} den Winkel ${maß(k, S[k])} an.`,
      );
      if (!gehtWeiter()) {
        zurueck();
        return falsch("Mit dieser Linie kommst du nicht weiter. Such ein Maß, das zur selben Ecke führt.");
      }
      zeichne();
      frag();
    }

    function setze(X, Q) {
      P[X] = Q;
      // Linien, die zu dieser Ecke geführt haben, stehen in der Beschreibung bei ihrem Schnittpunkt
      const M = L.filter(l => l.fuer == X);
      if (M.length > 1) {
        const wort = l =>
          l.art == "kreis"
            ? `der Kreis um ${name(l.M)}`
            : l.parallel
              ? "die Parallele"
              : `der Schenkel von ${l.k}`;
        const satz = M.every(l => l.art == "kreis")
          ? `die Kreise um ${M.map(l => name(l.M)).join(" und ")}`
          : M.every(l => l.parallel)
            ? "die beiden Parallelen"
            : M.map(wort).join(" und ");
        weg.push(`${satz[0].toUpperCase()}${satz.slice(1)} schneiden sich in ${name(X)}.`);
      }
      // Hat sich dadurch ein Maß schon erfüllt, bleibt es zum Vergleichen übrig
      if (!unbekannt().length) return schluss();
      zeichne();
      frag();
    }

    function nimmSchnitt(X, i) {
      if (zu) return;
      merke();
      setze(X, schnitte(X)[i]);
    }

    function schluss() {
      zu = true;
      wahl = null;
      weg.push(`Verbinde die Ecken zum ${F.vier ? "Viereck" : "Dreieck"} ${R.map(name).join("")}.`);
      // Gemessene Werte zum Vergleichen mit dem Heft
      const rest = [
        ...Object.entries(enden)
          .filter(([k]) => S[k] == null && !(F.vier && "ef".includes(k)))
          .map(([k, [U, V]]) => `${k}\u00a0≈\u00a0${de(weit(P[U], P[V]))}\u00a0cm`),
        ...Object.entries(GEO.ECKE)
          .filter(([k, X]) => S[k] == null && P[X])
          .map(([k, X]) => `${k}\u00a0≈\u00a0${Math.round(winkel(P[X], P[nach(X)], P[vor(X)]))}°`),
      ];
      sag("Fertig!", "gut");
      const g = el.querySelector(".mg-gemessen");
      g.innerHTML = `<b>Nachgemessen:</b> ${rest.join(", ")}`;
      g.hidden = !rest.length;
      zeichne();
      fertig();
      passt();
    }

    function frag() {
      const X = unbekannt().find(X => schnitte(X).length);
      if (X)
        return sag(
          schnitte(X).length > 1
            ? `Es gibt zwei Schnittpunkte. Beide passen. Wähle einen für ${name(X)}.`
            : `Die Linien treffen sich. Tippe auf den Punkt ${name(X)}.`,
        );
      sag(Z ? "Welches Maß hilft dir jetzt weiter?" : "Womit fängst du an? Tippe auf ein Maß.");
    }

    function zurueck() {
      const s = alt.pop();
      if (!s) return;
      ({ P, L, da, weg, Z, u, fx, fy } = s);
      wahl = null;
      zeichne();
      frag();
    }

    /* ---------- Nächster Schritt ---------- */
    function plan() {
      if (!Z) {
        for (const k of Object.keys(S).filter(k => !istWinkel(k))) {
          merke();
          einpassen(k);
          P = { [enden[k][0]]: Z[enden[k][0]], [enden[k][1]]: Z[enden[k][1]] };
          da.add(k);
          const ok = gehtWeiter();
          ({ P, L, da, weg, Z, u, fx, fy } = alt.pop());
          if (ok) return { k, rechne: offen.has(k) };
        }
      }
      for (const X of unbekannt()) {
        const Q = schnitte(X);
        // Bei zwei Schnittpunkten den, der zur Lösung gehört
        if (Q.length) return { X, i: Q.reduce((b, q, i) => (weit(q, Z[X]) < weit(Q[b], Z[X]) ? i : b), 0) };
      }
      for (const X of unbekannt()) {
        const M = moeglich(X);
        const sp = M.find(l => l.art == "spiegel");
        if (sp) return { k: sp.k, Y: sp.von };
        if (L.filter(l => l.fuer == X).length + M.length >= 2) {
          const m = M.find(l => !offen.has(l.k)) || M[0];
          return { k: m.k, Y: m.M || m.S, rechne: offen.has(m.k) };
        }
      }
      return null;
    }

    function tipp() {
      if (zu) return "Die Figur steht. Zeichne sie jetzt auch in dein Heft.";
      const p = plan();
      if (!p) return "Geh einen Schritt zurück und such ein anderes Maß.";
      if (p.rechne) return `${offen.get(p.k).f} ${offen.get(p.k).tipp}`;
      if (p.X) return `Tippe auf den Kreis, in dem sich die beiden Linien treffen. Dort liegt ${name(p.X)}.`;
      if (!p.Y) return `Fang mit der Seite ${p.k} an. An ihr hängen die anderen Maße.`;
      const d = D[p.k];
      return d
        ? `Nimm „${d.text}“ und tippe auf ${name(p.Y)}.`
        : istWinkel(p.k)
          ? `Nimm ${maß(p.k, S[p.k])}. Der Winkel liegt bei ${name(p.Y)}.`
          : `Nimm ${maß(p.k, S[p.k])}. Die Strecke ${strecke(p.k)} beginnt in ${name(p.Y)}.`;
    }

    // Den nächsten Schritt machen. false: Es gibt keinen mehr
    function schritt() {
      if (zu) return false;
      const p = plan();
      if (!p) return false;
      if (p.rechne) weiss(p.k);
      if (p.X) nimmSchnitt(p.X, p.i);
      else if (!p.Y) nimmMass(p.k);
      else {
        if (wahl != p.k) nimmMass(p.k);
        nimmPunkt(p.Y);
      }
      return true;
    }

    function loese(sofort) {
      el.querySelector(".mg-brett").classList.add("selbst");
      wahl = null;
      if (sofort) {
        while (schritt());
        return;
      }
      const geh = () => {
        if (schritt()) uhr = setTimeout(geh, ruhig() ? 60 : 850);
      };
      geh();
    }

    /* ---------- Antippen ---------- */
    el.querySelectorAll("[data-k]").forEach(b => (b.onclick = () => nimmMass(b.dataset.k)));
    el.querySelector("[data-zurueck]").onclick = zurueck;
    const tippe = e => {
      const g = e.target.closest("[data-p], [data-x]");
      if (!g) return;
      if (g.dataset.x) nimmSchnitt(g.dataset.x, +g.dataset.i);
      else nimmPunkt(g.dataset.p);
    };
    svg.addEventListener("click", tippe);
    svg.addEventListener("keydown", e => {
      if (e.key != "Enter" && e.key != " ") return;
      e.preventDefault();
      tippe(e);
    });

    zeichne();
    frag();
    // Wird das Brett gebaut, bevor seine Seite zu sehen ist, steht die Größe erst danach fest
    if (!el.clientWidth && typeof ResizeObserver != "undefined") {
      const auge = new ResizeObserver(() => {
        if (!el.clientWidth) return;
        auge.disconnect();
        if (alt.length) return;
        [W, H] = groesse();
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
        zeichne();
        passt();
      });
      auge.observe(el);
    }
    return {
      tipp,
      loese,
      weiss, // für die Tests
      plan,
      fest() {
        clearTimeout(uhr);
        zu = true;
        zeichne();
      },
      zu: () => zu,
    };
  }

  const geloest = o => {
    const el = document.createElement("div");
    bau(el, { ...o, skizze: false }).loese(true);
    return el;
  };
  // Nur die fertige Zeichnung, zum Beispiel für den Hefteintrag
  const bildchen = o => geloest(o).querySelector("svg.mg-zeichnung").outerHTML;
  // Zeichnung und Beschreibung, zum Beispiel für ein Beispiel neben einer Übung
  function muster(o) {
    const el = geloest(o);
    return `${el.querySelector("svg.mg-zeichnung").outerHTML}<ol class="mg-liste">${el.querySelector("ol").innerHTML}</ol>`;
  }

  /* ---------- Antwortfeld für training.js ----------
     { art: "brett", brett: Auftrag, f, l } */
  if (typeof TRAINING != "undefined")
    TRAINING.FELDER.brett = {
      html: () => '<div class="mg-platz"></div>',
      an(el, t, pruef) {
        el.brett = bau(el.querySelector(".mg-platz"), t.brett, {
          fehler: text => pruef(false, text),
          fertig: () => pruef(true),
        });
      },
      zeig() {},
      still: true, // der Grund steht schon auf dem Brett
      hilfe: el => el.brett.tipp(),
      loese(el) {
        if (!el.brett.zu()) el.brett.loese();
      },
      // Beispiel hinter dem Hilfe-Knopf: Maße, fertige Zeichnung, Beschreibung
      muster: t =>
        `${Object.entries(t.brett.stuecke)
          .map(([k, w]) => maß(k, w))
          .join(", ")}${muster(t.brett)}`,
    };

  return { bau, skizze, muster, bildchen };
})();

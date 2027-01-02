/* Zeichenbrett: Dreiecke und Vierecke Schritt für Schritt konstruieren wie mit Zirkel und Geodreieck.

   Man tippt zuerst auf ein Maß und dann auf den Punkt, in dem es beginnt. Aus einer Seite wird ein Kreis, aus einem Winkel
   ein freier Schenkel. Wo sich zwei Linien treffen, liegt die nächste Ecke. Rechts schreibt das Brett die
   Konstruktionsbeschreibung mit.

   BRETT.bau(el, auftrag, { fehler, fertig })
     auftrag.stuecke   { c: 6, α: 50, b: 4 }, die Reihenfolge ist die Reihenfolge der Knöpfe. Bei Vierecken auch d, e, f, δ
     auftrag.E         Eckpunkte der Lösung { A, B, C } oder { A, B, C, D }. E darf fehlen, wenn die Stücke schon reichen.
     auftrag.vier      true: Es ist ein Viereck (nur nötig, wenn E und dazu fehlen)
     auftrag.dazu      weitere Knöpfe beim Viereck. k ist ihr Kürzel, neu nennt die Ecken, um die es geht:
                       { k: "p", art: "parallel", text: "c ∥ a", zu: "AB", neu: "CD" }        Parallele zu AB durch C oder D
                       { k: "s", art: "spiegel", text: "Achse AC", achse: "AC", neu: "BD" }   Spiegelbild von B oder D
                       { k: "s", art: "spiegel", text: "Achse m", mitte: "AB", neu: "CD" }    Achse ist die Mittelsenkrechte
                       { k: "l", art: "lot", text: "Überstand", wert: 1.5, von: "A", zu: "B", neu: "D" }
                                                                  Senkrechte zu AB, 1,5 cm von A entfernt. D liegt darauf
                       { k: "h", art: "halb", text: "α : 2", wert: 40, von: "A", zu: "C", neu: "B" }
                                                                  halber Winkel an AC angetragen. B liegt auf dem Schenkel
                       { k: "x", art: "strecke", text: "|AM|", wert: 4.5, von: "A", neu: "M" }    Kreis um A für den Punkt M
                       { k: "y", art: "punkt", text: "an M spiegeln", an: "M", neu: "CD" }        aus A wird C, aus B wird D
     auftrag.hilf      "M": Punkt zum Konstruieren, der nicht zum Viereck gehört. Seine Lage steht auch in E
     auftrag.gegeben   Stücke, die in der Planfigur farbig sind, sonst alle aus stuecke: ["a", "e", "f"]
     auftrag.diagonalen   true: am Schluss auch e und f zeichnen und messen
     auftrag.skizze    false: keine Skizze neben dem Brett
     auftrag.text      andere Aufschriften für die Knöpfe: { c: "|AB| = 6 cm" }
     auftrag.frage     { γ: { f: "Wie groß ist γ?", tipp: "…", alle: ["a", "b"] } }: Auf dem Knopf steht „γ = ?“. Wer es
                       braucht, rechnet es zuerst aus. alle sind Maße, die man damit auch kennt.
     auftrag.gleich    gleich lange Seiten, in der Skizze mit Strichen markiert: ["a", "b"]
     auftrag.namen     andere Buchstaben für die Ecken, zum Beispiel "PQR"
     Beim Viereck zählt nur die konvexe Lösung.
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
    const vier = !!(o.vier || o.E?.D || o.dazu);
    const V = vier ? ["A", "B", "C", "D"] : ["A", "B", "C"]; // Ecken der Figur
    const R = [...V, ...(o.hilf || "")]; // alle Punkte, die es zu finden gibt
    const enden = vier ? ENDEN : GEO.ENDEN;
    const E = o.E || (vier ? GEO.vierecke(o.stuecke).V[0] : GEO.ecken(GEO.dreiecke(o.stuecke).D[0]));
    const n = V.length;
    const nach = X => V[(V.indexOf(X) + 1) % n];
    const vor = X => V[(V.indexOf(X) + n - 1) % n];
    return { vier, V, R, enden, E, nach, vor, name: X => o.namen?.[V.indexOf(X)] || X };
  }
  const istWinkel = k => k in GEO.ECKE;
  const maß = (k, w) => `${k}\u00a0=\u00a0${de(w)}` + (istWinkel(k) ? "°" : "\u00a0cm");

  // Maße, die man erst ausrechnen muss: Maß -> Frage
  const offene = o =>
    new Map(
      Object.entries(o.frage || {}).flatMap(([k, q]) => [k, ...(q.alle || [])].map(x => [x, { ...q, k }])),
    );

  // Zusätzliche Knöpfe beim Viereck: Zeichen, Frage nach dem Punkt und was entsteht. X ist der angetippte Punkt, P sind die
  // gezeichneten Ecken, Z ist die Lösung in derselben Lage
  const GEGEN = { A: "C", B: "D", C: "A", D: "B" };
  const EXTRA = {
    parallel: {
      bild: LINEAL,
      frag: "Durch welchen Punkt geht die Parallele?",
      linie({ zu, neu }, X, P, Z, name) {
        if (!neu.includes(X))
          return { grund: `Die Parallele geht durch ${name(neu[0])} oder ${name(neu[1])}.` };
        const fuer = neu.replace(X, "");
        if (!P[zu[0]] || !P[zu[1]]) return { grund: "Dafür fehlt noch ein Punkt." };
        return {
          fuer,
          art: "schenkel",
          start: P[X],
          grad: richtung(Z[X], Z[fuer]), // in die Richtung, in der die Figur liegt
          satz: `Parallele zu ${GEO.strecke(name(zu[0]) + name(zu[1]))} durch ${name(X)}.`,
        };
      },
    },
    spiegel: {
      bild: ACHSE,
      frag: "Welchen Punkt spiegelst du?",
      linie({ achse, mitte: m, neu }, X, P, Z, name) {
        if (!neu.includes(X)) return { grund: `Spiegle ${name(neu[0])} oder ${name(neu[1])}.` };
        const [U, V] = achse || m;
        if (!P[U] || !P[V]) return { grund: "Dafür fehlt noch ein Punkt." };
        const a = achse
          ? [P[U], P[V]]
          : [mitte(P[U], P[V]), ab(mitte(P[U], P[V]), richtung(P[U], P[V]) + 90, 1)];
        const fuer = neu.replace(X, "");
        return {
          fuer,
          art: "spiegel",
          von: X,
          bild: spiegel(P[X], ...a),
          achse: a,
          satz: `${name(X)} an der Achse${achse ? ` ${name(U)}${name(V)}` : ""} spiegeln. Spiegelbild: ${name(fuer)}`,
        };
      },
    },
    lot: {
      bild: WINKEL,
      frag: "Von welcher Ecke aus misst du?",
      linie({ von, zu, neu, wert }, X, P, Z, name) {
        if (X != von) return { grund: `Miss von ${name(von)} aus.` };
        if (!P[zu]) return { grund: "Dafür fehlt noch ein Punkt." };
        const start = ab(P[von], richtung(P[von], P[zu]), wert);
        return {
          fuer: neu,
          art: "schenkel",
          start,
          lot: true,
          grad: richtung(GEO.fuss(Z[neu], Z[von], Z[zu]), Z[neu]),
          satz: `Senkrechte auf ${GEO.strecke(name(von) + name(zu))}, ${de(wert)}\u00a0cm von ${name(von)} entfernt.`,
        };
      },
    },
    halb: {
      bild: WINKEL,
      frag: "In welchem Punkt trägst du den Winkel an?",
      linie({ text, von, zu, neu, wert }, X, P, Z, name) {
        if (X != von) return { grund: `Dieser Winkel liegt bei ${name(von)}.` };
        if (!P[zu]) return { grund: "Dafür fehlt noch ein Punkt." };
        return {
          fuer: neu,
          art: "schenkel",
          start: P[von],
          ecke: von,
          grad: richtung(Z[von], Z[neu]),
          satz: `Halben Winkel ${text}\u00a0=\u00a0${de(wert)}° in ${name(von)} an ${GEO.strecke(name(von) + name(zu))} antragen.`,
        };
      },
    },
    strecke: {
      bild: ZIRKEL,
      frag: "In welchem Punkt stichst du mit dem Zirkel ein?",
      linie: ({ text, von, neu, wert }, X, P, Z, name) =>
        X != von
          ? { grund: `Diese Strecke beginnt in ${name(von)}.` }
          : {
              fuer: neu,
              art: "kreis",
              M: X,
              start: P[X],
              r: wert,
              satz: `Kreis um ${name(X)} mit ${text}\u00a0=\u00a0${de(wert)}\u00a0cm.`,
            },
    },
    punkt: {
      bild: LINEAL,
      frag: "Welche Strecke verlängerst du? Tippe auf ihren Anfang.",
      mehrmals: true,
      linie({ an }, X, P, Z, name) {
        if (!GEGEN[X]) return { grund: "Tippe auf eine Ecke des Vierecks." };
        if (!P[an]) return { grund: `Dafür brauchst du zuerst den Punkt ${an}.` };
        return {
          fuer: GEGEN[X],
          art: "spiegel",
          von: X,
          bild: [2 * P[an][0] - P[X][0], 2 * P[an][1] - P[X][1]],
          satz: `${GEO.strecke(name(X) + an)} über ${an} hinaus verdoppeln. Endpunkt: ${name(GEGEN[X])}`,
        };
      },
    },
  };

  // Planfigur mit den gegebenen Stücken in Farbe
  function skizze(o, { breite = 200, hoehe = 130 } = {}) {
    const F = figur(o);
    const P = F.V.map(X => F.E[X]);
    const M = mitte(...P);
    return GEO.bild(
      { breite, hoehe, rand: 24, size: 17 },
      f => {
        f.flaeche(P);
        const offen = offene(o);
        const gegeben = k => (o.gegeben ? o.gegeben.includes(k) : o.stuecke[k] != null && !offen.has(k));
        for (const [w, X] of Object.entries(GEO.ECKE))
          if (gegeben(w)) f.winkel(F.E[X], F.E[F.nach(X)], F.E[F.vor(X)], w, "geg");
        f.vieleck(P, "ohne", "duenn");
        for (const [s, [X, Y]] of Object.entries(F.enden)) {
          const diagonale = F.vier && "ef".includes(s);
          if (gegeben(s)) {
            f.strecke(F.E[X], F.E[Y], "gelb");
            // Bei den Diagonalen steht der Name nahe am Anfang, sonst lägen zwei Namen in der Mitte aufeinander
            if (diagonale)
              f.mass(
                F.E[X],
                GEO.ab(F.E[X], richtung(F.E[X], F.E[Y]), weit(F.E[X], F.E[Y]) * 0.64),
                s,
                [M[0], M[1] - 9],
                "gelb",
              );
            else f.mass(F.E[X], F.E[Y], s, M, "gelb");
          }
          if (o.gleich?.includes(s)) f.gleich(F.E[X], F.E[Y], 1);
        }
        for (const H of o.hilf || "") {
          f.punkt(F.E[H]);
          f.text(GEO.schieb(F.E[H], [0, -0.62]), H);
        }
        F.V.forEach(X => f.ecke(F.E[X], F.name(X), M));
      },
      "Planfigur. Gegeben sind " +
        (o.gegeben || Object.keys(o.stuecke).filter(k => !offene(o).has(k))).join(", "),
    );
  }

  function bau(el, o, { fehler = () => {}, fertig = () => {} } = {}) {
    const F = figur(o);
    const { V: ECKEN, R, enden, E, nach, vor, name } = F;
    const S = o.stuecke;
    const D = Object.fromEntries((o.dazu || []).map(d => [d.k, d]));
    const offen = offene(o);
    const wert = k => S[k] ?? D[k]?.wert; // Zahl zu einem Knopf, Parallele und Achse haben keine
    const grad = k => istWinkel(k) || D[k]?.art == "halb";
    const auf = k => {
      const n = D[k]?.text || k;
      if (wert(k) == null) return n;
      if (offen.has(k)) return `${n}\u00a0=\u00a0?`;
      return o.text?.[k] || `${n}\u00a0=\u00a0${de(wert(k))}${grad(k) ? "°" : "\u00a0cm"}`;
    };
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
    const art = k => (D[k] ? EXTRA[D[k].art].bild : istWinkel(k) ? WINKEL : ZIRKEL);
    const masse = [...Object.keys(S), ...Object.keys(D)]
      .map(
        k =>
          `<button type="button" data-k="${k}" aria-pressed="false">${art(k)}<span>${auf(k)}</span></button>`,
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
      if (D[k]) {
        const l = EXTRA[D[k].art].linie(D[k], X, P, Z, name);
        return l.fuer && P[l.fuer] ? { grund: "Diese Ecke steht schon." } : { ...l, k };
      }
      if (istWinkel(k)) {
        const V = GEO.ECKE[k];
        if (X != V) return { grund: `${k} ist der Winkel bei ${name(V)}.` };
        const n = nach(V);
        const v = vor(V);
        if (P[n] && P[v]) return { grund: "Dieser Winkel liegt schon fest." };
        if (!P[n] && !P[v]) return { grund: "Hier fehlt noch ein Schenkel." };
        return P[n]
          ? { fuer: v, art: "schenkel", ecke: V, start: P[V], grad: richtung(P[V], P[n]) + S[k], k }
          : { fuer: n, art: "schenkel", ecke: V, start: P[V], grad: richtung(P[V], P[v]) - S[k], k };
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
      return { fuer, art: "kreis", M: X, start: P[X], r: S[k], k };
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
      const g = x => [x.start, ab(x.start, x.grad, 1)];
      const vorne = (x, Q) =>
        x.art != "schenkel" || Math.abs(GEO.modulo(richtung(x.start, Q) - x.grad + 180) - 180) < 1;
      let Q;
      if (l.art == "kreis" && m.art == "kreis") Q = kreise(l.start, l.r, m.start, m.r);
      else if (l.art == "kreis") Q = kreisGerade(l.start, l.r, ...g(m));
      else if (m.art == "kreis") Q = kreisGerade(m.start, m.r, ...g(l));
      else Q = [geraden(...g(l), ...g(m))].filter(Boolean);
      // Nur auf der Seite der Grundlinie, auf der die Figur liegt
      const oben = Math.sign(Z[X][1]);
      // Die letzte Ecke eines Vierecks: Es darf sich nicht überschneiden und keine Ecke nach innen haben
      const letzte = F.vier && ECKEN.includes(X) && ECKEN.every(Y => Y == X || P[Y]);
      return Q.filter(
        q =>
          vorne(l, q) &&
          vorne(m, q) &&
          Math.sign(Math.round(q[1] * 1e6)) == oben &&
          (!letzte || GEO.konvex(ECKEN.map(Y => (Y == X ? q : P[Y])))),
      );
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
      if (ganz) T.push(`<path d="M${ECKEN.map(X => z(P[X])).join("L")}Z" class="mg-f f-hell"/>`);
      L.forEach((l, i) => {
        const letzte = neu && i == L.length - 1 && !ruhig();
        if (l.art == "achse") {
          const g = richtung(...l.A);
          T.push(`<path d="M${z(ab(l.A[0], g, -30))}L${z(ab(l.A[0], g, 30))}" class="mg-l l-achse"/>`);
        } else if (l.art == "kreis") {
          const [x, y] = px(l.start);
          const r = l.r * u;
          T.push(
            `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" pathLength="100" class="mg-l l-bau${letzte ? " mg-malt" : ""}"/>`,
          );
          if (letzte)
            T.push(
              `<g class="mg-zirkel" style="transform-origin:${r1(x)}px ${r1(y)}px"><path d="M${r1(x)} ${r1(y)}L${r1(x + r / 2)} ${r1(y - Math.max(60, r * 0.7))}L${r1(x + r)} ${r1(y)}"/><circle cx="${r1(x + r / 2)}" cy="${r1(y - Math.max(60, r * 0.7))}" r="6"/></g>`,
            );
        } else if (l.art == "schenkel") {
          const Q = ab(l.start, l.grad, 40);
          T.push(
            `<path d="M${z(l.start)}L${z(Q)}" pathLength="100" class="mg-l l-bau${letzte ? " mg-malt" : ""}"/>`,
          );
          if (l.lot) {
            // rechter Winkel am Fuß der Senkrechten
            const [x, y] = px(l.start);
            const s = l.grad > 0 && l.grad < 180 ? -1 : 1;
            T.push(
              `<path d="M${r1(x - 13)} ${r1(y)}V${r1(y + 13 * s)}H${r1(x)}" class="mg-l l-bau"/><circle cx="${r1(x)}" cy="${r1(y)}" r="4" class="mg-p"/>`,
            );
          }
        }
      });
      // Winkel an fertigen und freien Schenkeln, von Grad g aus w Grad weit gegen den Uhrzeigersinn
      const bogen = (Q, g, w, name) => {
        const R0 = 30;
        const [x, y] = px(Q);
        const A = ab([0, 0], g, R0);
        const B = ab([0, 0], g + w, R0);
        const M = ab([0, 0], g + w / 2, w < 48 ? R0 + 13 : R0 * 0.62);
        T.push(
          `<path d="M${r1(x)} ${r1(y)}l${r1(A[0])} ${r1(-A[1])}A${R0} ${R0} 0 0 0 ${r1(x + B[0])} ${r1(y - B[1])}Z" class="mg-w w-geg"/>${name ? `<text x="${r1(x + M[0])}" y="${r1(y - M[1] + 6)}" font-size="17" class="mg-t t-winkel">${name}</text>` : ""}`,
        );
      };
      Object.keys(S)
        .filter(k => istWinkel(k) && da.has(k))
        .forEach(k => {
          const V = GEO.ECKE[k];
          const l = L.find(x => x.k == k);
          const n = P[nach(V)] || (l && ab(P[V], l.grad, 9));
          const v = P[vor(V)] || (l && ab(P[V], l.grad, 9));
          if (n && v) bogen(P[V], richtung(P[V], n), winkel(P[V], n, v), k);
        });
      L.filter(l => D[l.k]?.art == "halb").forEach(l => {
        const g = richtung(l.start, P[D[l.k].zu]);
        const w = D[l.k].wert;
        bogen(l.start, GEO.modulo(l.grad - g) < 180 ? g : l.grad, w, "");
      });
      // Seiten, die schon fest liegen
      const seiten = Object.entries(enden).filter(
        ([k, [U, V]]) =>
          P[U] && P[V] && (da.has(k) || (ganz && (!("ef".includes(k) && F.vier) || o.diagonalen))),
      );
      seiten.forEach(([k, [U, V]]) =>
        T.push(
          `<path d="M${z(P[U])}L${z(P[V])}" class="mg-l${"ef".includes(k) && F.vier ? " l-duenn" : ""}"/>`,
        ),
      );
      const M = ganz ? mitte(...ECKEN.map(X => P[X])) : Z ? mitte(...ECKEN.map(X => Z[X])) : [0, 0];
      R.filter(X => P[X]).forEach(X => {
        const [x, y] = px(P[X]);
        const m = px(M);
        const n = Math.hypot(x - m[0], y - m[1]) || 1;
        // Der Name steht außen, bei einem Hilfspunkt in der Mitte darunter, auf einer Symmetrieachse schräg daneben
        const g = L.some(l => l.art == "achse" && weit(GEO.fuss(P[X], ...l.A), P[X]) < 1e-6) ? 0.9 : 0;
        const [vx, vy] = ECKEN.includes(X) ? [(x - m[0]) / n, (y - m[1]) / n] : [0, 1];
        const [dx, dy] = [vx * Math.cos(g) - vy * Math.sin(g), vx * Math.sin(g) + vy * Math.cos(g)];
        const an = wahl && !zu;
        T.push(
          `<g class="mg-punkt${an ? " an" : ""}" data-p="${X}"${zu ? "" : ` tabindex="0" role="button" aria-label="Punkt ${name(X)}"`}><circle cx="${r1(x)}" cy="${r1(y)}" r="24" class="mg-treff"/><circle cx="${r1(x)}" cy="${r1(y)}" r="6" class="mg-p"/><text x="${r1(x + dx * 19)}" y="${r1(y + dy * 19 + 7)}" font-size="20" class="mg-t t-ecke">${name(X)}</text></g>`,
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
      sagt.innerHTML = `<form class="mg-rechne"><label>${q.f} <input type="text" inputmode="decimal" autocomplete="off"></label><span>${grad(k) ? "°" : "cm"}</span><button type="submit">Prüfen</button><p></p></form>`;
      const i = sagt.querySelector("input");
      i.oninput = () => i.classList.remove("nein");
      if (matchMedia("(hover:hover)").matches) i.focus({ preventScroll: true });
      sagt.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const n = parseFloat(i.value.replace(",", "."));
        if (isNaN(n)) return i.focus();
        if (Math.abs(n - wert(k)) > 0.001) {
          i.classList.add("nein");
          i.select();
          sagt.querySelector("p").innerHTML = q.tipp;
          passt();
          return fehler(q.tipp);
        }
        weiss(k);
        sag(`Genau: ${auf(k)}. Jetzt kannst du damit zeichnen.`, "gut");
      };
      passt();
    }
    // Ab jetzt ist das Maß bekannt
    function weiss(k) {
      const q = offen.get(k);
      [...offen].forEach(([x, y]) => y.k == q.k && offen.delete(x));
      [...Object.keys(S), ...Object.keys(D)].forEach(
        x => (knopf(x).querySelector("span").innerHTML = auf(x)),
      );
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
          ? EXTRA[D[k].art].frag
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
      if (!EXTRA[D[wahl]?.art]?.mehrmals) da.add(wahl);
      const k = wahl;
      wahl = null;
      if (l.art == "spiegel") {
        weg.push(l.satz);
        if (l.achse) L.push({ art: "achse", A: l.achse });
        return setze(l.fuer, l.bild);
      }
      L.push({ ...l, nr: weg.length });
      neu = true;
      // Beim Viereck kommen viele Schritte zusammen, dort steht jeder in Kurzform
      weg.push(
        l.satz ||
          (l.art == "kreis"
            ? F.vier
              ? `Kreis um ${name(X)} mit ${maß(k, S[k])}.`
              : `Zeichne um ${name(X)} den Kreis mit dem Radius ${maß(k, S[k])}.`
            : F.vier
              ? `Winkel ${maß(k, S[k])} in ${name(X)} antragen.`
              : `Trage in ${name(X)} den Winkel ${maß(k, S[k])} an.`),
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
      if (M.length > 1 && F.vier) weg[Math.max(...M.map(l => l.nr))] += ` Schnittpunkt: ${name(X)}`;
      else if (M.length > 1) {
        const wort = l => (l.art == "kreis" ? `der Kreis um ${name(l.M)}` : `der Schenkel von ${l.k}`);
        const satz = M.every(l => l.art == "kreis")
          ? `die Kreise um ${M.map(l => name(l.M)).join(" und ")}`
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
      weg.push(`Verbinde die Ecken zum ${F.vier ? "Viereck" : "Dreieck"} ${ECKEN.map(name).join("")}.`);
      // Gemessene Werte zum Vergleichen mit dem Heft
      const neu = k => S[k] == null && !o.gegeben?.includes(k);
      const rest = [
        ...Object.entries(enden)
          .filter(([k]) => neu(k) && (!(F.vier && "ef".includes(k)) || o.diagonalen))
          .map(([k, [U, V]]) => `${k}\u00a0≈\u00a0${de(weit(P[U], P[V]))}\u00a0cm`),
        ...Object.entries(GEO.ECKE)
          .filter(([k, X]) => neu(k) && P[X])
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
          return { k: m.k, Y: R.find(Y => P[Y] && linie(m.k, Y).fuer == X), rechne: offen.has(m.k) };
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
        ? `Nimm „${auf(p.k)}“ und tippe auf ${name(p.Y)}.`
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
          .filter(([k]) => !offene(t.brett).has(k))
          .map(([k, w]) => maß(k, w))
          .join(", ")}${muster(t.brett)}`,
    };

  return { bau, skizze, muster, bildchen };
})();

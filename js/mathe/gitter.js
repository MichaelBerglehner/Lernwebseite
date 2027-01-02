/* Gitter: Ecken einer Figur auf Gitterpunkte ziehen oder tippen. Die Figur ändert sich dabei mit.

   Antwortfeld für training.js und entdecken.js:
     { art: "gitter", f, h, l,
       um: [[-5.4, -4.4], [5.9, 5.9]]   Ausschnitt in Kästchen, oben und rechts mit Platz für die Pfeilspitzen
       achsen: true                Koordinatensystem, sonst nur Kästchen
       E: { A: [-3, 1], ... }      alle Ecken, auch die beweglichen mit ihrer Lage am Anfang
       zieh: "D"                   diese Ecken darf man bewegen, zum Beispiel "D" oder "ABCD"
       frei: "M"                   Punkte, die nicht zur Figur gehören
       a: { D: [2, 4] }            eine richtige Lösung, ohne ok gilt nur diese
       ok: E => true               passt die Figur?
       tipp: E => "…"              Tipp zu einer falschen Lage, sonst x und h. In x ist die Antwort E
       dazu(f, E) }                weitere Linien, zum Beispiel eine Symmetrieachse
   Getippt wird immer für die zuletzt bewegte Ecke. */
TRAINING.FELDER.gitter = (() => {
  const RAND = 12;
  const kasten = ([[x0, y0], [x1, y1]]) => {
    const u = Math.min(56, 560 / (x1 - x0), 400 / (y1 - y0));
    return [Math.round((x1 - x0) * u + 2 * RAND), Math.round((y1 - y0) * u + 2 * RAND)];
  };
  return {
    html: () =>
      '<div class="mg-gitter"><div></div><p><button type="button" data-pruef>Prüfen</button></p></div>',
    an(el, t, pruef) {
      const [[x0, y0], [x1, y1]] = t.um;
      const E = Object.fromEntries(Object.entries(t.E).map(([k, P]) => [k, [...P]]));
      const R = Object.keys(E);
      const V = R.filter(X => !t.frei?.includes(X)); // Ecken der Figur
      const Z = [...t.zieh];
      let dran = Z[0];
      let art = "gelb";
      let zu = false;
      const setze = (X, P) => {
        if (zu) return;
        dran = X;
        art = "gelb";
        E[X] = [
          Math.max(Math.ceil(x0), Math.min(Math.floor(x1), Math.round(P[0]))),
          Math.max(Math.ceil(y0), Math.min(Math.floor(y1), Math.round(P[1]))),
        ];
      };
      const [breite, hoehe] = kasten(t.um);
      // So breit, dass die Zeichnung höchstens den halben Bildschirm hoch wird. Der Knopf steht gleich daneben
      const k = innerWidth < 900 ? 1 : Math.min(1, (innerHeight * 0.5) / hoehe);
      el.querySelector(".mg-gitter > div").style.flexBasis = `${Math.round(breite * k)}px`;
      const s = SZENE(
        el.querySelector(".mg-gitter > div"),
        {
          breite,
          hoehe,
          um: t.um,
          rand: RAND,
          rast: 1,
          text: `Gitter mit der Figur ${V.join("")}. Beweglich: ${Z.join(", ")}`,
          zieh: Object.fromEntries(Z.map(X => [X, P => setze(X, P)])),
          tippe(P) {
            setze(dran, P);
            s.neu();
          },
        },
        f => {
          if (t.achsen) GEO.koordinaten(f, Math.ceil(x0), Math.floor(x1), Math.ceil(y0), Math.floor(y1));
          else GEO.koordinaten(f, Math.ceil(x0), Math.floor(x1), Math.ceil(y0), Math.floor(y1), "gitter");
          const M = GEO.mitte(...V.map(X => E[X]));
          f.vieleck(
            V.map(X => E[X]),
            art,
          );
          t.dazu?.(f, E);
          R.forEach(X => {
            if (Z.includes(X) && !zu) f.griff(E[X], X, "Ecke " + X);
            else f.punkt(E[X]);
          });
          R.forEach(X =>
            f.ecke(E[X], X, V.includes(X) ? M : [E[X][0], E[X][1] - 1], "", Z.includes(X) && !zu ? 25 : 17),
          );
        },
      );
      // Ausschnitt für die Tests: So liegen die Kästchen in der Zeichnung
      s.box.dataset.um = [x0, y0, x1, y1, RAND].join();
      el.gitter = {
        E,
        tipp: t.tipp,
        faerbe(a) {
          art = a;
          s.neu();
        },
        fest() {
          zu = true;
          s.neu();
        },
        lege(A) {
          Object.entries(A).forEach(([X, P]) => (E[X] = [...P]));
        },
      };
      el.querySelector("[data-pruef]").onclick = () => {
        const gut = t.ok ? t.ok(E) : Object.entries(t.a).every(([X, P]) => E[X].join() == P.join());
        pruef(gut, E);
      };
    },
    zeig: el => el.gitter.faerbe("rot"),
    tipp: (el, E) => el.gitter.tipp?.(E),
    loese(el, t) {
      const g = el.gitter;
      if (!(t.ok ? t.ok(g.E) : Object.entries(t.a).every(([X, P]) => g.E[X].join() == P.join()))) g.lege(t.a);
      g.faerbe("gruen");
      g.fest();
    },
  };
})();

/* Werkbank: gemeinsame Helfer für die Werkstätten in Geometrie.

   WERKBANK.buehne(el, phasen, gut)     wie ENTDECKEN.buehne, lange Antworten kommen aber jedes Mal in anderer Reihenfolge
   WERKBANK.vermute(ort, L, danach)     Vermutung zum Antippen, jede Antwort ist in Ordnung
   WERKBANK.werk(ort, rechts)           Platz links für die Zeichnung, rechts für Knöpfe und Ergebnisse, darunter mehr
   WERKBANK.stange(f, P, Q, "3 m", M)   Stange mit Rand, die Aufschrift steht weg von M
   WERKBANK.gelenk(f, P)                Schraube an einem Ende
   WERKBANK.nurEinmal(f)                ruft f beim ersten Mal, danach nicht mehr */
const WERKBANK = (() => {
  const { misch } = MZ;

  // Lange Antworten stehen jedes Mal in einer anderen Reihenfolge, kurze wie a, b, c bleiben geordnet
  const gemischt = t => {
    if (!t.w || t.x || Array.isArray(t.a) || t.w.every(w => w.length < 15)) return t;
    const w = misch(t.w);
    return { ...t, w, a: w.indexOf(t.w[t.a]) };
  };
  const buehne = (el, phasen, gut) =>
    ENTDECKEN.buehne(
      el,
      phasen.map(f => (ort, B) => f(ort, { ...B, frage: (t, o) => B.frage(gemischt(t), o) })),
      gut,
    );

  // Vermutung: Jede Antwort ist in Ordnung
  const vermute = (ort, L, danach) => {
    ort.innerHTML = `<div class="ma-wahl">${L.map(w => `<button type="button" aria-pressed="false">${w}</button>`).join("")}</div>`;
    const B = [...ort.querySelectorAll("button")];
    B.forEach(
      (b, i) =>
        (b.onclick = () => {
          B.forEach(x => {
            x.disabled = true;
            x.setAttribute("aria-pressed", x == b);
          });
          danach(i);
        }),
    );
  };
  // Platz links für die Zeichnung, rechts für Knöpfe und Ergebnisse
  const werk = (ort, rechts = "") => {
    ort.innerHTML = `<div class="mg-werk"><div></div><div>${rechts}</div></div><div class="ma-zweit"></div>`;
    const [links, seite] = ort.querySelector(".mg-werk").children;
    return { links, seite, unten: ort.querySelector(".ma-zweit") };
  };
  // Stange mit Rand, an den Enden ein Gelenk
  const stange = (f, P, Q, text, M, art = "") => {
    f.strecke(P, Q, "stange");
    f.strecke(P, Q, "stange-" + (art || "hell"));
    if (text) f.mass(P, Q, text, M, "fett", 15);
  };
  const gelenk = (f, P) => f.roh(`<circle cx="${f.p(P)[0]}" cy="${f.p(P)[1]}" r="7" class="mg-gelenk"/>`);
  const nurEinmal = f => {
    let war = false;
    return (...a) => {
      if (war) return;
      war = true;
      f(...a);
    };
  };

  return { buehne, vermute, werk, stange, gelenk, nurEinmal };
})();

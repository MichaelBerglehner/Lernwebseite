/* Daumenkino, Reiter „Zeichnen“: Blatt für Blatt zeichnen. Die Nachbarblätter scheinen durch, rot das vorige, blau das nächste. */
{
  const { knopf, symbol } = STUDIO;
  const { BB, HH } = TRICK;
  const FARBEN = [["#11181b", "Schwarz"], ["#d3261b", "Rot"], ["#1d7ca1", "Blau"], ["#3aa01e", "Grün"], ["#ffc629", "Gelb"], ["#8a5a33", "Braun"], ["#ef8fb0", "Rosa"], ["#ffffff", "Weiß"]]; // prettier-ignore
  const DICK = [5, 10, 22];
  const HAUT = [["#d3261b", 0.34], ["#d3261b", 0.16]]; // prettier-ignore

  const haut = (w, g, b, h) => {
    const Z = w.zeichnen;
    const L = w.F.bilder;
    const zeig = (i, c, deck) =>
      L[i]?.s?.length && TRICK.maleStriche(g, b, h, L[i].s.map(s => ({ ...s, c })), deck); // prettier-ignore
    if (Z.zurueck > 1) zeig(w.i - 2, ...HAUT[1]);
    if (Z.zurueck) zeig(w.i - 1, ...HAUT[0]);
    if (Z.voraus) zeig(w.i + 1, "#1d7ca1", 0.26);
  };
  function male(w) {
    const c = w.q(".sm-bild");
    const g = c.getContext("2d");
    const [b, h] = [c.width, c.height];
    const X = w.F.bilder[w.i] || { f: "", s: [] };
    TRICK.maleBild(g, b, h, { ...X, s: [] }, { vorlage: w.F.vorlage });
    if (!w.laeuft()) {
      haut(w, g, b, h);
      marken(w, g, b);
    }
    const s = w.zeichnen.strich;
    TRICK.maleStriche(g, b, h, s ? [...(X.s || []), s] : X.s);
  }
  // Zielpunkte aus der Aufgabe: Hier soll der Ball auf diesem Blatt sein
  function marken(w, g, b) {
    const M = w.d.marken;
    if (!M) return;
    g.save();
    g.scale(b / BB, b / BB);
    M.forEach(([x, y, r = 40], i) => {
      const hier = i == w.i;
      g.beginPath();
      g.arc(x, y, hier ? r : 5, 0, 7);
      g.strokeStyle = "#e08a00";
      g.fillStyle = "#e08a00";
      g.lineWidth = 3;
      g.setLineDash(hier ? [9, 7] : []);
      if (hier) g.stroke();
      else g.fill();
      g.font = "700 20px Poppins, sans-serif";
      g.textAlign = "center";
      if (!hier) g.fillText(i + 1, x, y - 12);
    });
    g.restore();
  }

  STUDIO.reiter.zeichnen = {
    n: "Zeichnen",
    an(w, el) {
      const Z = (w.zeichnen ||= {
        c: FARBEN[0][0],
        w: DICK[1],
        a: "stift",
        zurueck: 2,
        voraus: false,
        strich: null,
      });
      el.innerHTML = `<div class="sm-gruppe"><div class="sm-reihe sm-farben" role="group" aria-label="Farbe">${FARBEN.map(([f, n]) => `<button type="button" data-tat="farbe" data-c="${f}" aria-label="${n}" title="${n}"><i style="background:${f}"></i></button>`).join("")}</div><div class="sm-reihe" role="group" aria-label="Strich">${DICK.map((d, i) => `<button type="button" data-tat="dick" data-w="${d}" aria-label="${["dünn", "mittel", "dick"][i]}" title="${["dünn", "mittel", "dick"][i]}"><i class="sm-punkt" style="--d:${d}px"></i></button>`).join("")}${knopf("flaeche", "", "Fläche")}${knopf("weg", "", "Radierer")}</div></div>
        <div class="sm-gruppe"><h4>Blätter</h4><div class="sm-reihe">${knopf("neu", "", "+ Leeres Blatt", "ki-haupt")}${knopf("gleich", "", "+ Kopie")}</div><div class="sm-reihe">${knopf("leeren", "", "Blatt leeren")}${knopf("loeschen", "weg", "Löschen")}</div></div>
        <div class="sm-gruppe"><h4>Durchscheinen</h4><div class="sm-reihe"><button type="button" data-tat="haut" data-n="0">aus</button><button type="button" data-tat="haut" data-n="1">1 Blatt</button><button type="button" data-tat="haut" data-n="2">2 Blätter</button></div><label class="sm-hin"><input type="checkbox" data-e="voraus"${Z.voraus ? " checked" : ""}> auch das nächste (blau)</label></div>`;
      el.onchange = e => {
        if (e.target.dataset.e == "voraus") Z.voraus = e.target.checked;
        w.alles();
      };
      const c = w.q(".sm-bild");
      const ort = e => {
        const r = c.getBoundingClientRect();
        return [Math.round(((e.clientX - r.left) / r.width) * BB), Math.round(((e.clientY - r.top) / r.height) * HH)]; // prettier-ignore
      };
      if (!Z.da) {
        Z.da = true;
        FILM.ziehe(c, {
          ab(e) {
            if (w.reiter != "zeichnen") return false;
            w.halt();
            if (!w.zahl()) w.F.bilder.push({ f: "", h: 1, s: [] });
            Z.strich = { c: Z.c, w: Z.a == "flaeche" ? 5 : Z.a == "weg" ? Math.max(26, Z.w * 3) : Z.w, a: Z.a, p: ort(e) }; // prettier-ignore
            male(w);
          },
          zug(dx, dy, e) {
            const P = Z.strich.p;
            for (const f of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
              const [x, y] = ort(f);
              if (Math.hypot(x - P[P.length - 2], y - P[P.length - 1]) > 3) P.push(x, y);
            }
            male(w);
          },
          ende() {
            const s = Z.strich;
            Z.strich = null;
            w.aendere(F => (F.bilder[w.i].s ||= []).push(s));
          },
        });
      }
    },
    weg() {},
    frisch(w) {
      const Z = w.zeichnen;
      if (!w.laeuft()) male(w);
      w.q(".sm-werk")
        .querySelectorAll("button")
        .forEach(k => {
          const d = k.dataset;
          const an = { farbe: d.c == Z.c && Z.a != "weg", dick: +d.w == Z.w, flaeche: Z.a == "flaeche", weg: Z.a == "weg", haut: +d.n == Z.zurueck }[d.tat]; // prettier-ignore
          if (an != null) k.setAttribute("aria-pressed", an);
        });
      w.sm.style.setProperty("--stift", Z.a == "weg" ? "#9aa7ad" : Z.c);
    },
    taten: {
      farbe: (w, k) => (Object.assign(w.zeichnen, { c: k.dataset.c, a: w.zeichnen.a == "weg" ? "stift" : w.zeichnen.a }), w.alles()), // prettier-ignore
      dick: (w, k) => (Object.assign(w.zeichnen, { w: +k.dataset.w, a: w.zeichnen.a == "flaeche" ? "stift" : w.zeichnen.a }), w.alles()), // prettier-ignore
      flaeche: w => ((w.zeichnen.a = w.zeichnen.a == "flaeche" ? "stift" : "flaeche"), w.alles()),
      weg: w => ((w.zeichnen.a = w.zeichnen.a == "weg" ? "stift" : "weg"), w.alles()),
      haut: (w, k) => ((w.zeichnen.zurueck = +k.dataset.n), w.alles()),
      neu: w => dazu(w, () => ({ f: "", h: 1, s: [] })),
      gleich: w => dazu(w, x => ({ f: "", h: 1, s: TRICK.kopie(x?.s || []) })),
      leeren: w => w.aendere(F => F.bilder[w.i] && (F.bilder[w.i].s = [])),
      loeschen: w => w.schneide("loeschen"),
    },
  };
  function dazu(w, f) {
    w.halt();
    w.aendere(F => {
      F.bilder.splice(w.i + 1, 0, f(F.bilder[w.i]));
      w.markiere(F.bilder.length > 1 ? w.i + 1 : 0);
    });
  }
  // Mitte und Größe von allem, was auf einem Blatt gezeichnet ist. Damit prüfen die Aufgaben, ob der Ball am Ziel ist
  TRICK.kasten = X => {
    const P = (X?.s || []).filter(s => s.a != "weg").flatMap(s => s.p);
    if (!P.length) return null;
    const [xs, ys] = [P.filter((_, i) => !(i % 2)), P.filter((_, i) => i % 2)];
    const [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    return { x: (a + b) / 2, y: (c + d) / 2, b: b - a, h: d - c };
  };
}

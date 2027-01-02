/* Bewegliche Zeichnungen für die Werkstätten in Geometrie: Punkte zum Ziehen, Schieberegler, kurze Bewegungen.
   Gezeichnet wird mit GEO.bild (geo.js), also mit Punkten in Zentimetern.

   const s = SZENE(ort, { breite, hoehe, um: [P, Q], text: "Beschreibung", zieh, tippe }, f => { ... })
     um       zwei Ecken des Ausschnitts, er bleibt immer gleich
     zieh     { B: P => { ... } }: was passiert, wenn jemand den Griff B an die Stelle P zieht
     tippe    P => { ... }: was passiert, wenn jemand auf die Zeichnung tippt
     losgelassen   wird nach dem Ziehen gerufen
   f kann alles, was GEO.bild kann, und dazu
     griff(P, "B", "Ecke B")    Griff zum Ziehen. Mit den Pfeiltasten geht es auch.
   s.neu()                      neu zeichnen
   s.lauf(dauer, t => { ... }, danach)   Bewegung: t läuft von 0 bis 1, nach jedem Schritt wird neu gezeichnet

   SZENE.regler(ort, { name: "Winkel", von, bis, schritt, wert, text: v => v + "°", los }, v => { ... })
                                Schieberegler mit Knöpfen für einen Schritt zurück und vor. Zurück kommt { wert(), setze(v), fest() }
     los                        wird nach dem Loslassen gerufen. Fragen erst dort stellen, sonst rutscht der Regler weg */
const SZENE = (() => {
  const ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

  function szene(ort, o, malen) {
    const { breite = 560, hoehe = 300 } = o;
    const box = document.createElement("div");
    box.className = "mg-szene";
    ort.append(box);
    let T = null; // Umrechnung von Zentimetern in Bildpunkte
    let griffe = {};
    let zieht = null;
    let uhr = 0;

    const griff = f => (P, name, text) => {
      griffe[name] = P;
      const [x, y] = f.p(P).map(Math.round);
      f.roh(
        `<g class="mg-griff${zieht == name ? " an" : ""}" data-g="${name}" tabindex="0" role="button" aria-label="${text}, mit den Pfeiltasten verschieben"><circle cx="${x}" cy="${y}" r="27" class="mg-treff"/><circle cx="${x}" cy="${y}" r="11" class="mg-knopf"/></g>`,
      );
    };

    const s = {
      box,
      neu() {
        const da = document.activeElement?.closest?.(".mg-griff")?.dataset.g;
        griffe = {};
        box.innerHTML = GEO.bild(
          { rand: 24, ...o, breite, hoehe, fest: true, merke: t => (T = t) },
          f => malen({ ...f, griff: griff(f) }),
          o.text || "",
        );
        if (da && box.contains(document.querySelector(`[data-g="${da}"]`)))
          box.querySelector(`[data-g="${da}"]`).focus({ preventScroll: true });
      },
      lauf(dauer, schritt, danach = () => {}) {
        cancelAnimationFrame(uhr);
        const los = performance.now();
        const geh = jetzt => {
          if (!box.isConnected) return;
          const t = ruhig() ? 1 : Math.min(1, (jetzt - los) / dauer);
          schritt(t);
          s.neu();
          if (t < 1) uhr = requestAnimationFrame(geh);
          else danach();
        };
        uhr = requestAnimationFrame(geh);
      },
    };

    // Stelle auf dem Bildschirm in Zentimetern. Ist die Zeichnung niedriger als üblich, bleibt links und rechts ein Rand
    const wo = e => {
      const r = MZ.rahmen(box.querySelector("svg"));
      const k = Math.min(r.width / breite, r.height / hoehe);
      const x = (e.clientX - r.left - (r.width - breite * k) / 2) / k;
      const y = (e.clientY - r.top - (r.height - hoehe * k) / 2) / k;
      return [(x - T.fx) / T.u, (T.fy - y) / T.u];
    };
    box.addEventListener("pointerdown", e => {
      const g = e.target.closest(".mg-griff");
      if (g && o.zieh?.[g.dataset.g]) {
        zieht = g.dataset.g;
        box.setPointerCapture(e.pointerId);
        e.preventDefault();
      }
    });
    box.addEventListener("pointermove", e => {
      if (!zieht) return;
      o.zieh[zieht](wo(e));
      s.neu();
    });
    const los = () => {
      if (!zieht) return;
      zieht = null;
      s.neu();
      o.losgelassen?.();
    };
    box.addEventListener("pointerup", los);
    box.addEventListener("pointercancel", los);
    if (o.tippe)
      box.addEventListener("click", e => {
        if (!e.target.closest(".mg-griff")) o.tippe(wo(e));
      });
    box.addEventListener("keydown", e => {
      const g = e.target.closest?.(".mg-griff")?.dataset.g;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (!g || !d || !o.zieh?.[g]) return;
      e.preventDefault();
      e.stopPropagation(); // sonst blättert folien.js weiter
      const w = o.rast || 0.25;
      o.zieh[g](GEO.schieb(griffe[g], [d[0] * w, d[1] * w]));
      s.neu();
      o.losgelassen?.();
    });
    s.neu();
    return s;
  }

  function regler(ort, { name, von, bis, schritt = 1, wert, text = v => GEO.de(v), los = () => {} }, neu) {
    const el = document.createElement("div");
    el.className = "mg-regler";
    el.innerHTML = `<span>${name}</span><button type="button" data-d="-1" aria-label="${name} kleiner">−</button><input type="range" min="${von}" max="${bis}" step="${schritt}" value="${wert}" aria-label="${name}"><button type="button" data-d="1" aria-label="${name} größer">+</button><output></output>`;
    ort.append(el);
    const i = el.querySelector("input");
    const zeig = () => {
      const v = +i.value;
      el.querySelector("output").innerHTML = text(v);
      i.setAttribute("aria-valuetext", String(text(v)).replace(/<[^>]*>/g, ""));
      el.querySelector('[data-d="-1"]').disabled = i.disabled || v <= von;
      el.querySelector('[data-d="1"]').disabled = i.disabled || v >= bis;
    };
    const geh = v => {
      i.value = v;
      zeig();
      neu(+i.value);
    };
    i.oninput = () => geh(i.value);
    i.onchange = () => los(+i.value);
    i.onkeydown = e => e.stopPropagation();
    el.querySelectorAll("[data-d]").forEach(
      b =>
        (b.onclick = () => {
          geh(+i.value + b.dataset.d * schritt);
          los(+i.value);
        }),
    );
    zeig();
    return {
      el,
      wert: () => +i.value,
      setze(v) {
        i.value = v;
        zeig();
      },
      fest(an = true) {
        i.disabled = an;
        zeig();
      },
    };
  }

  szene.regler = regler;
  return szene;
})();

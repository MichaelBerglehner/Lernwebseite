/* Werkzeuge und Spiele: Modul 2.4.2 Grundlagen des Computer Aided Design (Filomena spinnt). Alles läuft nur im
   Browser. Auch Modelle, die man hier öffnet, werden nirgends hochgeladen.

   Schritt { art: "spiel", name: "onshape", daten: {...} }. Ein Spiel zählt als Aufgabe, wenn alles gelöst ist.
   Bei plan steht immer ein Bauplan, so wie er oben in js/modell/bauen.js erklärt ist.

   onshape      Aufgabe in Onshape mit Modell-Check. plan, masse (Maße am Modell), auftrag: [Sätze], volumen (genauer
                Wert bei runden Teilen), fallen: [[Volumen oder Bauplan, Rat]], blick
                schritte: [[Schritt im Bauplan, "ebene" | "form" | "mass" | "fertig", Text, Zahl der Maße], …] für „Schritt für Schritt“,
                          bei der Ausformung auch "ebene2" und "form2". Im Bauplan: mass (Maße der Skizze), skizze (statt form)
                frei: true prüft nur, ob man das Modell drucken kann. regeln: siehe PRUEFEN.druck
   fliege       Modell drehen und die Fliegen darauf finden. runden: [{ plan, fliegen: [[x, y, z, Richtung], …], t }]
   bedienfeld   Wo ist was in Onshape? fragen: [["liste", "Frage", "Erklärung"], …], Stellen siehe STELLEN
   skizzenprofi Skizze bemaßen, bis alle Linien schwarz sind. runden: [{ x: [Lagen], y: [Lagen], zug: [[i, j], …], fest, t }]
   profilwahl   Zu einem Körper Ebene, Profil und Tiefe finden. runden: [{ plan, ebenen, profile, tiefen, soll, danach }]
   varianten    An den Reglern drehen, bis das Modell passt. regler: [{ n, k, von, bis, schritt }], plan: Funktion als Text
   bauliste     Schritte einer Feature-Liste ordnen und Hinzufügen oder Entfernen wählen. runden: [{ plan, start, danach }]
   drehprofil   Welches Profil ergibt den Körper? runden: [{ soll, wahl: [Punkte, …], danach }]
   drehbank     Eigenes Profil ziehen, das Modell dreht sich mit. start: Punkte, auftraege: [{ t, p }], ablage: Name
   panne        Was ist schiefgegangen? runden: [{ soll, ist, wahl: [Texte], gut, danach }]
   materialwaage Aus welchem Material ist das Teil? runden: [{ plan, material, wahl }]
   druckplatte  Das Modell so auf die Platte legen, dass nichts in der Luft hängt. runden: [{ plan, lagen, danach }]
   testlauf     Die Murmel rollt über das eigene Bahnteil. rohling: Bauplan

   Die Bausteine kommen aus spielkasten.js, das Aussehen steht in css/filomena-werkzeuge.css. */
const W42 = (() => {
  const { komma } = PRUEFEN;
  const klemm = (x, a, b) => Math.min(b, Math.max(a, x));
  const grenzen = plan => BAUEN.grenzen(FENSTER.hol(plan));
  const BLICK = {
    oben: { dreh: 0, kipp: 90 },
    vorn: { dreh: 0, kipp: 0 },
    rechts: { dreh: 90, kipp: 0 },
    iso: { dreh: 45, kipp: 35.264 },
  };

  /* Was sieht man im Fenster nach einem Teilschritt? i: Schritt im Bauplan, n: so viele Maße sind schon da
     z: "ebene"  Ebene auswählen          "form"  Skizze ohne Maße, blau       "mass"  Skizze mit Maßen
        "ebene2" zweite Ebene darüber     "form2" Punkt oder Skizze darauf     "fertig" */
  function stand(plan, i, z, n, raum = grenzen(plan)) {
    const s = plan[i];
    const ab = s.ab || 0;
    const E = BAUEN.EBENEN[s.auf];
    const m = raum.map(([a, b]) => (a + b) / 2);
    // Die Ebene wird dort gezeigt, wo sie wirklich ist
    const lage = h => {
      const d = h - (m[0] * E.n[0] + m[1] * E.n[1] + m[2] * E.n[2]);
      return m.map((x, j) => x + E.n[j] * d);
    };
    const M = s.mass || [];
    const zahl = n ?? M.length;
    const sk = {
      auf: s.auf,
      ab,
      form: s.skizze || s.form,
      loch: s.loch,
      achse:
        s.tu == "rotieren"
          ? [
              [s.bei || 0, raum[2][0] - 6],
              [s.bei || 0, raum[2][1] + 6],
            ]
          : null,
    };
    const o = {
      masse: [],
      skizze: null,
      ebene: null,
      raum,
      plan,
      bunt: false,
      bis: i,
      malfarbe: null,
      modell: null,
    };
    // Am Anfang ist noch kein Körper da. Dann füllen Ebene und Skizze das ganze Fenster.
    const h = Math.max(...raum.map(([a, b]) => b - a)) / 2;
    const nah = () => {
      if (i) return raum;
      const P = BAUEN.skizze(sk).flatMap(q => q.aussen.map(e => BAUEN.ort(E, e.a[0], e.a[1], ab)));
      if (s.tu == "rotieren") P.push(BAUEN.ort(E, s.bei || 0, 0, ab));
      return [0, 1, 2].map(j => [Math.min(...P.map(p => p[j])), Math.max(...P.map(p => p[j]))]);
    };
    const fertig = { ...sk, art: "schwarz" };
    const schraeg = { dreh: 35, kipp: 24 };
    if (z == "ebene")
      return {
        ...o,
        ebene: s.auf,
        mitte0: lage(ab),
        blick: BLICK.iso,
        ...(i ? {} : { raum: lage(ab).map(x => [x - h, x + h]) }),
      };
    if (z == "form") return { ...o, raum: nah(), skizze: { ...sk, art: "blau" }, blick: BLICK[s.auf] };
    if (z == "mass")
      return {
        ...o,
        raum: nah(),
        skizze: { ...sk, art: zahl < M.length ? "blau" : "schwarz", masse: M.slice(0, zahl) },
        blick: BLICK[s.auf],
      };
    const hoch = ab + (s.tiefe || 0);
    if (z == "ebene2")
      return { ...o, skizze: fertig, ebene: s.auf, mitte0: lage(hoch), masse: s.hoch || [], blick: schraeg };
    if (z == "form2")
      return {
        ...o,
        skizze: [
          fertig,
          s.oben
            ? { auf: s.auf, ab: hoch, form: s.oben, art: "schwarz", masse: s.mass2 }
            : { auf: s.auf, ab: hoch, punkt: s.spitze },
        ],
        ebene: s.auf,
        mitte0: lage(hoch),
        blick: schraeg,
      };
    return { ...o, bis: i + 1, bunt: true, blick: BLICK.iso };
  }

  /* ---------- Knopf und Ablagefeld für eine Datei aus Onshape ---------- */
  function dateifeld(el, nimm, text = "Dein Modell öffnen") {
    el.classList.add("f42-datei");
    el.innerHTML = `<label><input type="file" aria-label="${text}"><b>${text}</b><small>oder ${/Datei/.test(text) ? "" : "STL-Datei "}hierher ziehen</small></label>`;
    const ein = el.querySelector("input");
    const lies = async d => {
      if (!d) return;
      try {
        if (d.size > 40e6) throw new Error("groß");
        nimm(await STL.lies(await d.arrayBuffer()), d.name);
      } catch (e) {
        const n = d.name.toLowerCase();
        nimm(
          null,
          d.name,
          /\.(step|stp|x_t|obj|iges|pdf|png|jpe?g)$/.test(n)
            ? `„${d.name}“ kann ich nicht lesen. Wähle beim Exportieren das Format <b>STL</b>.`
            : "Diese Datei kann ich nicht lesen. Exportiere das Bauteil noch einmal als <b>STL</b>.",
        );
      }
      ein.value = "";
    };
    ein.onchange = () => lies(ein.files[0]);
    for (const [e, an] of [
      ["dragenter", true],
      ["dragover", true],
      ["dragleave", false],
      ["drop", false],
    ])
      el.addEventListener(e, x => {
        x.preventDefault();
        el.classList.toggle("drauf", an);
        if (e == "drop") lies(x.dataTransfer.files[0]);
      });
  }
  // Prüfpunkte als Liste. Stimmt etwas nicht, zählt nur das. Sonst stehen alle hintereinander.
  const punkte = A => {
    const nicht = A.filter(x => !x.ok);
    return `<ul class="f42-punkte${nicht.length ? "" : " kurz"}">${(nicht.length ? nicht : A).map(x => `<li class="${x.ok ? "ok" : "nicht"}">${x.text}</li>`).join("")}</ul>`;
  };
  const offen = A =>
    (n =>
      n == 1 ? "Ein Punkt fehlt noch, alles andere stimmt:" : `${n} von ${A.length} Punkten fehlen noch:`)(
      A.filter(x => !x.ok).length,
    );
  const fadenlaenge = V => {
    const { gramm, meter } = PRUEFEN.faden(V);
    return `Ganz voll gedruckt sind das <b>${komma(meter)}&nbsp;m Faden</b> und ${komma(gramm)}&nbsp;g.`;
  };

  /* ---------- Skizze als kleines Bild ----------
     o: { achse: true (rote Drehachse bei 0), raster: 10, b: Breite, h: Höhe in Bildpunkten, masse: [[von, bis, Versatz, Text]] } */
  function profilbild(form, o = {}) {
    const Z = BAUEN.skizze({ form, loch: o.loch }).flatMap(z =>
      [z.aussen, ...z.innen].map(s => s.map(e => e.a)),
    );
    const P = o.rahmen || Z.flat();
    let [x0, x1, y0, y1] = [0, 0, 1, 1].map((i, j) => Math[j % 2 ? "max" : "min"](...P.map(p => p[i])));
    if (o.achse) x0 = Math.min(x0, 0);
    const [b, h] = [o.b || 190, o.h || 150];
    const rand = o.masse ? 30 : 14;
    const s = Math.min((b - 2 * rand) / (x1 - x0), (h - 2 * rand) / (y1 - y0));
    const [mx, my] = [(x0 + x1) / 2, (y0 + y1) / 2];
    const q = ([x, y]) => [(b / 2 + (x - mx) * s).toFixed(1), (h / 2 - (y - my) * s).toFixed(1)];
    const weg = L => "M" + L.map(p => q(p).join(" ")).join("L") + "Z";
    const M = (o.masse || []).map(([a, e, v, text]) => {
      const [A, E, C, D] = [q(a), q(e), q([a[0] + v[0], a[1] + v[1]]), q([e[0] + v[0], e[1] + v[1]])].map(p =>
        p.map(Number),
      );
      const w = Math.atan2(D[1] - C[1], D[0] - C[0]);
      const steil = Math.abs(D[0] - C[0]) < 1;
      const g = ((w * 180) / Math.PI).toFixed(1);
      return `<g class="mass"><path d="M${A}L${C}M${E}L${D}M${C}L${D}"/><path class="spitz" transform="translate(${D})rotate(${g})" d="M0 0L-8 2.8V-2.8Z"/><path class="spitz" transform="translate(${C})rotate(${g})" d="M0 0L8 2.8V-2.8Z"/><text transform="translate(${(C[0] + D[0]) / 2} ${(C[1] + D[1]) / 2})${steil ? "rotate(-90)" : ""}" y="${v[1] < 0 ? 15 : -5}">${text ?? komma(Math.hypot(a[0] - e[0], a[1] - e[1]))}</text></g>`;
    });
    const a = o.achse ? [q([0, y0]), q([0, y1])] : null;
    return `<svg class="f42-profil" viewBox="0 0 ${b} ${h}" role="img" aria-label="${o.name || "Profil"}"><path class="flaeche" fill-rule="evenodd" d="${Z.map(weg).join("")}"/>${a ? `<path class="achse" d="M${a[0][0]} ${+a[0][1] + 11}V${+a[1][1] - 11}"/>` : ""}${M.join("")}</svg>`;
  }

  /* ---------- Der letzte Schritt wächst: aus der Skizze wird ein Körper ---------- */
  function wachse(f, plan, fertig, dauer = 900) {
    const raum = grenzen(plan);
    const P = plan.slice(0, -1);
    const s = plan[plan.length - 1];
    const t0 = performance.now();
    const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const id = (f.lauf = (f.lauf || 0) + 1);
    f.zeig({ masse: [], skizze: null, ebene: null, raum });
    (function bild() {
      if (id != f.lauf || !f.canvas.isConnected) return;
      const t = ruhig ? 1 : Math.min(1, (performance.now() - t0) / dauer);
      const g = t * (2 - t);
      if (t >= 1) {
        f.zeig({ plan, modell: null, raum });
        return fertig?.();
      }
      const n = { ...s };
      if (s.tu == "rotieren") n.winkel = Math.max(12, (s.winkel || 360) * g);
      else if (s.tu == "ausformung")
        return ((s.anteil = 1), f.zeig({ plan, modell: null, raum }), fertig?.());
      else n.tiefe = Math.max(0.5, s.tiefe * g);
      f.zeig({ plan: null, modell: BAUEN.baue([...P, n], { fein: 32 }), raum });
      requestAnimationFrame(bild);
    })();
  }

  /* ---------- Modell als fertiges Bild, zum Beispiel für die Waage ---------- */
  const bilder = new Map();
  function modellbild(plan, o = {}) {
    const key = JSON.stringify([plan, o]);
    if (bilder.has(key)) return bilder.get(key);
    const m = FENSTER.hol(plan);
    const c = document.createElement("canvas");
    [c.width, c.height] = [o.b * 2, o.h * 2];
    const g = BAUEN.grenzen(m);
    const blick = o.blick || BLICK.iso;
    const { r, u } = MALER.kamera(blick);
    const halb = v => g.reduce((s, [a, b], i) => s + (Math.abs(v[i]) * (b - a)) / 2, 0);
    MALER.male(
      c.getContext("2d"),
      BAUEN.netz(m, () => 0),
      {
        b: c.width,
        h: c.height,
        blick,
        mitte: g.map(([a, b]) => (a + b) / 2),
        s: Math.min((c.width * 0.46) / halb(r), (c.height * 0.46) / halb(u)),
        ort: [c.width / 2, c.height / 2],
        farben: [o.farbe || FENSTER.FARBEN[0]],
        boden: null,
        dick: 5,
      },
    );
    bilder.set(key, c.toDataURL());
    return bilder.get(key);
  }
  return {
    komma,
    klemm,
    grenzen,
    BLICK,
    stand,
    dateifeld,
    punkte,
    offen,
    fadenlaenge,
    profilbild,
    wachse,
    modellbild,
  };
})();

/* ---------- Aufgabe in Onshape: links das Modell mit Maßen, rechts Auftrag, Hilfe und Modell-Check ---------- */
SPIELKASTEN("f42", "onshape", {
  titel: "In Onshape",
  tipps: d =>
    d.frei
      ? []
      : [
          "Die Zahl stimmt nicht, und du findest den Fehler nicht? Klick in der Teileliste mit der rechten Maustaste auf <b>Part 1</b>, dann auf <b>Exportieren</b>. Wähle <b>STL</b> und <b>Millimeter</b>. Zieh die Datei hierher: Rot ist zu viel, Grün fehlt.",
        ],
  bau(el, D, gut, k) {
    const { stand, dateifeld, punkte, offen, fadenlaenge, BLICK } = W42;
    const T = D.folge ? D.folge.map(x => ({ ...D, folge: null, ...x })) : [D];
    let [t, d, n, S] = [0, T[0], -1, []];
    let fertig = false;
    let bild = null;
    el.innerHTML = `<div class="f42-zwei"><div class="f42-auftragsbild"></div><div class="f42-rechts">
      <div class="f42-teil auftrag"><ul class="f42-liste"></ul>
        <div class="f42-knoepfe"><button type="button" class="hell zeig">Schritt für Schritt</button><button type="button" class="hell ohne">Ohne Konto bauen</button></div></div>
      <div class="f42-teil anleitung" hidden><p class="f42-zaehler"></p><p class="f42-text"></p><div class="f42-knoepfe"><button type="button" class="hell f42-zurueck">Zurück</button><button type="button" class="weiter f42-vor">Weiter</button></div></div>
      <div class="f42-check${D.frei ? " frei" : ""}"><h4>Modell-Check</h4>${
        D.frei
          ? ""
          : `<form><label>Volumen in Onshape <span><input inputmode="decimal" autocomplete="off" aria-label="Volumen in Kubikmillimetern"> mm³</span></label><button>Prüfen</button></form>`
      }<div class="datei"></div></div></div></div>
      <div class="f42-ergebnis" role="status" hidden></div>${T.length > 1 ? k.fuss(T.length) : ""}`;
    const q = s => el.querySelector(s);
    let f = null;
    const zeig = () => {
      const s = S[n];
      q(".auftrag").hidden = n >= 0;
      q(".anleitung").hidden = n < 0;
      if (n < 0) f.zeig(bild);
      else {
        f.zeig(stand(d.plan, s[0], s[1], s[3]));
        q(".f42-zaehler").innerHTML = `Schritt ${n + 1} von ${S.length}`;
        q(".f42-text").innerHTML = s[2];
        q(".f42-vor").textContent = n + 1 < S.length ? "Weiter" : "Fertig, zum Auftrag";
      }
      k.passt();
    };
    function aufgabe() {
      d = T[t];
      S = d.schritte || [];
      n = -1;
      fertig = false;
      bild = {
        plan: d.plan,
        masse: d.masse || [],
        blick: d.blick || BLICK.iso,
        skizze: null,
        ebene: null,
        bunt: false,
        bis: null,
        modell: null,
        malfarbe: null,
        raum: d.raum || null,
        platte: false,
      };
      f ||= FENSTER(q(".f42-auftragsbild"), {
        ...bild,
        name: d.name || "Das Teil aus dem Auftrag mit seinen Maßen",
        farbe: d.farbe,
      });
      q(".f42-liste").innerHTML = d.auftrag.map(x => `<li>${x}</li>`).join("");
      q(".zeig").hidden = !S.length;
      q(".ohne").hidden = d.werkbank === false;
      q(".f42-ergebnis").hidden = true;
      if (q(".f42-check input[inputmode]")) q(".f42-check input[inputmode]").value = "";
      zeig();
    }
    q(".zeig").onclick = () => ((n = 0), zeig());
    q(".f42-zurueck").onclick = () => (n--, zeig());
    q(".f42-vor").onclick = () => ((n = n + 1 < S.length ? n + 1 : -1), zeig());

    const melde = (art, x) => {
      const m = q(".f42-ergebnis");
      m.hidden = false;
      m.className = "f42-ergebnis " + art;
      m.innerHTML = x;
      k.passt();
    };
    const geschafft = (modell, V, extra = "") => {
      n = -1;
      zeig();
      f.zeig({ ...bild, ...(modell ? { plan: null, modell } : {}), masse: [], platte: true });
      f.film();
      melde(
        "ja",
        `<b>Passt genau!</b> Filomena druckt schon. ${fadenlaenge(V)}${extra}${d.danach ? " " + d.danach : ""}`,
      );
      if (fertig) return;
      fertig = true;
      if (T.length > 1) {
        k.stand(t + 1);
        if (t + 1 < T.length) return k.weiter("Nächstes Teil", () => (t++, aufgabe()));
      }
      gut();
    };
    q(".f42-check form")?.addEventListener("submit", e => {
      e.preventDefault();
      const r = PRUEFEN.volumen(q(".f42-check input").value, d);
      if (r.gut)
        return geschafft(null, d.volumen ?? PRUEFEN.wert(d.plan), r.text.length > 20 ? ` ${r.text}` : "");
      if (!fertig && n < 0) f.zeig(bild);
      melde("nein", r.text);
    });
    q(".ohne").onclick = () => {
      const w = WERKBANK.auf({
        ...(d.frei ? { pruefe: m => freiPruefen(m, false) } : { ziel: d.plan }),
        start: d.start,
        satz: d.kurz || d.auftrag.join(" "),
        geschafft: m => geschafft({ flaechen: m.flaechen }, Math.abs(BAUEN.volumen(m))),
      });
      return w;
    };
    dateifeld(q(".datei"), (m, name, fehler) => {
      if (fehler) return melde("nein", fehler);
      n = -1;
      zeig();
      if (d.frei) return freiPruefen(m, true);
      melde("", "Filomena schaut genau hin …");
      // Erst zeichnen, dann rechnen
      setTimeout(() => {
        const r = PRUEFEN.vergleich(FENSTER.hol(d.plan), m, d);
        if (r.gut) return geschafft(m, r.volumen);
        if (!WERKBANK.zeigUnterschied(f, r)) f.zeig({ ...bild, plan: null, modell: m, masse: [] });
        melde("nein", r.text.join(" "));
      }, 60);
    });

    // Eigenes Modell: Nur prüfen, ob man es drucken kann und ob es zu den Regeln passt
    function freiPruefen(m, datei) {
      const r = PRUEFEN.druck(m, d.regeln || {});
      const A = [...(d.bahn ? BAHNTEIL.pruefe(m.flaechen) : []), ...r];
      const ok = A.every(x => x.ok);
      if (!datei && !ok)
        return {
          ok,
          text: A.filter(x => !x.ok)
            .map(x => x.text)
            .join(" "),
        };
      const U = new Set(r.ueberhang);
      f.zeig({ ...bild, plan: null, modell: m, masse: [], platte: true, malfarbe: a => (U.has(a) ? 2 : 0) });
      melde(
        ok ? "ja" : "nein",
        `<b>${ok ? "Das kann in Druck gehen!" : "Noch nicht ganz."}</b> ${ok ? fadenlaenge(r.volumen) : offen(A)}${punkte(A)}`,
      );
      if (ok) {
        f.film();
        if (d.ablage) W42ABLAGE.merke(d.ablage, m);
        gut();
      }
      return { ok, text: "" };
    }
    aufgabe();
  },
});

// Eigene Modelle für später merken, zum Beispiel das Bahnteil für das Rennen. Nur bis die Seite neu geladen wird.
const W42ABLAGE = (() => {
  const L = {};
  return { merke: (n, m) => (L[n] = m), hol: n => L[n] };
})();

/* ---------- Drehen üben: Filomena sucht Fliegen ---------- */
SPIELKASTEN("f42", "fliege", {
  titel: "Fliegen fangen",
  bau(el, d, gut, k) {
    const R = d.runden;
    const alle = R.reduce((n, r) => n + r.fliegen.length, 0);
    // Richtung: Normale, nach rechts und nach oben auf der Fläche, Name
    const SEITE = {
      vorn: [[0, -1, 0], [1, 0, 0], [0, 0, 1], "vorn"],
      hinten: [[0, 1, 0], [-1, 0, 0], [0, 0, 1], "hinten"],
      rechts: [[1, 0, 0], [0, 1, 0], [0, 0, 1], "rechts"],
      links: [[-1, 0, 0], [0, -1, 0], [0, 0, 1], "links"],
      oben: [[0, 0, 1], [1, 0, 0], [0, 1, 0], "oben"],
      unten: [[0, 0, -1], [1, 0, 0], [0, -1, 0], "unten"],
    };
    let [i, da] = [0, 0];
    let F = [];
    el.innerHTML = `<div class="f42-gross"></div>${k.fuss(alle)}`;
    const f = FENSTER(el.querySelector(".f42-gross"), {
      plan: R[0].plan,
      farbe: R[0].farbe,
      name: "Modell mit versteckten Fliegen. Dreh es mit den Pfeiltasten und fang mit der Eingabetaste, was du siehst",
      danach: (x, P) => F.forEach(q => male(x, P, q)),
      tipp: p => fang(p),
    });
    const plus = (a, b, s = 1) => a.map((v, j) => v + b[j] * s);
    const mal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    // Sieht man die Fliege? Ihre Fläche muss zu uns zeigen, und nichts darf davor sein.
    function sichtbar(q) {
      const { c } = MALER.kamera(f.blick);
      const [n] = SEITE[q.w];
      if (mal(n, c) < 0.14) return false;
      const o = plus(q.p, n, 0.05);
      const T = f.modell.netz.P;
      for (let j = 0; j < T.length; j += 9) {
        const [a, b, e] = [0, 3, 6].map(m => [T[j + m], T[j + m + 1], T[j + m + 2]]);
        const [e1, e2] = [plus(b, a, -1), plus(e, a, -1)];
        const h = kreuz(c, e2);
        const det = mal(e1, h);
        if (Math.abs(det) < 1e-9) continue;
        const s = plus(o, a, -1);
        const u = mal(s, h) / det;
        const w = kreuz(s, e1);
        const v = mal(c, w) / det;
        if (u >= 0 && v >= 0 && u + v <= 1 && mal(e2, w) / det > 1e-3) return false;
      }
      return true;
    }
    function male(x, P, q) {
      if (!sichtbar(q)) return;
      const [, u, v] = SEITE[q.w];
      const [a, b, c] = [P(q.p), P(plus(q.p, u)), P(plus(q.p, v))];
      x.save();
      x.transform(b[0] - a[0], b[1] - a[1], c[0] - a[0], c[1] - a[1], a[0], a[1]);
      x.scale(1.15, 1.15);
      x.lineWidth = 0.45;
      x.strokeStyle = "#11181b";
      const oval = (mx, my, rx, ry, w, farbe) => {
        x.beginPath();
        x.ellipse(mx, my, rx, ry, w, 0, 7);
        x.fillStyle = farbe;
        x.fill();
        x.stroke();
      };
      if (q.weg) {
        // Schon gefangen: ein eingesponnenes Päckchen
        oval(0, 0, 2, 3.2, 0, "#fff");
        for (const y of [-1.8, -0.6, 0.6, 1.8])
          (x.beginPath(), x.moveTo(-1.7, y - 0.5), x.lineTo(1.7, y + 0.5), x.stroke());
      } else {
        for (const s of [-1, 1])
          for (const y of [-1.2, 0.2, 1.6])
            (x.beginPath(), x.moveTo(0, y), x.lineTo(s * 3.1, y + (y - 0.2) * 0.9), x.stroke());
        oval(-1.9, -1.4, 1.25, 2.8, -0.55, "#e4f3fb");
        oval(1.9, -1.4, 1.25, 2.8, 0.55, "#e4f3fb");
        oval(0, -0.4, 1.35, 2.5, 0, "#4b565c");
        oval(0, 2.5, 1.5, 1.15, 0, "#4b565c");
        oval(-0.95, 2.7, 0.75, 0.85, 0, "#d3261b");
        oval(0.95, 2.7, 0.75, 0.85, 0, "#d3261b");
      }
      x.restore();
    }
    function fang(p) {
      const Z = F.filter(q => !q.weg && sichtbar(q)).map(q => ({ q, b: f.punkt(q.p) }));
      const m = p || [f.canvas.clientWidth / 2, f.canvas.clientHeight / 2];
      Z.sort((a, b) => Math.hypot(a.b[0] - m[0], a.b[1] - m[1]) - Math.hypot(b.b[0] - m[0], b.b[1] - m[1]));
      const n = Z[0];
      if (!n || (p && Math.hypot(n.b[0] - p[0], n.b[1] - p[1]) > 30))
        return k.melde("Da sitzt keine. Dreh das Modell weiter und schau auch unten und innen nach.");
      n.q.weg = true;
      da++;
      k.stand(da);
      f.neu();
      const rest = F.filter(q => !q.weg).length;
      const wo = n.q.t || `Sie saß <b>${SEITE[n.q.w][3]}</b>.`;
      if (rest) return k.melde(`Erwischt! ${wo} Noch ${rest}.`, "ja");
      if (i + 1 < R.length) {
        k.melde(`Erwischt! ${wo} ${R[i].danach || ""}`, "ja");
        return k.weiter("Weiter", () => (i++, runde()));
      }
      k.melde(`Erwischt! ${wo} ${R[i].danach || "Alle Fliegen sind eingesponnen."}`, "ja");
      gut();
    }
    function runde() {
      const r = R[i];
      F = r.fliegen.map(([x, y, z, w, t]) => ({ p: [x, y, z], w, t }));
      f.zeig({ plan: r.plan, farbe: r.farbe || FENSTER.FARBEN[0], blick: W42.BLICK.iso });
      k.melde(r.t);
    }
    runde();
  },
});

/* ---------- Wo ist was in Onshape? Das Fenster ist nur nachgebaut, die Zeichen sind eigene ---------- */
SPIELKASTEN("f42", "bedienfeld", {
  titel: "Wo ist was?",
  bau(el, d, gut, k) {
    const STELLEN = {
      name: ["der Name des Dokuments", "Ein Klick darauf, und du kannst ihn ändern."],
      skizze: ["Skizze", "Damit zeichnest du auf eine Ebene."],
      austragen: ["Linear austragen", "Damit gibst du einer Skizze eine Tiefe."],
      rotieren: ["Rotieren", "Damit drehst du ein Profil um eine Achse."],
      ausformung: ["Ausformung", "Damit verbindest du zwei Skizzen."],
      liste: ["die Feature-Liste", "Hier steht jeder Schritt, den du gemacht hast."],
      ebenen: ["die Standardgeometrie", "Ursprung und drei Ebenen: Top, Front und Right."],
      teile: ["die Teileliste", "Hier stehen die fertigen Bauteile."],
      wuerfel: ["der Ansichtswürfel", "Ein Klick auf eine Seite dreht das Modell dorthin."],
      feld: ["die Zeichenfläche", "Hier siehst du dein Modell."],
      reiter: ["die Registerkarten", "Hier wechselst du zwischen Part Studio und Zeichnung."],
      waage: ["die Waage", "Sie zeigt Volumen und Masse."],
    };
    const B = "bilder/filomena/befehle/";
    const bild = n => `<img src="${B}${n}.svg" alt="">`;
    const F = d.fragen;
    let [i, erste] = [0, true];
    let treffer = 0;
    const knopf = (o, inhalt, name = "") =>
      `<button type="button" data-o="${o}" class="${name}" aria-label="${STELLEN[o][0]}">${inhalt}</button>`;
    el.innerHTML = `<p class="f42-frage"></p><div class="obf">
      <div class="obf-kopf">${knopf("name", d.name || "Startklotz")}</div>
      <div class="obf-leiste">${knopf("skizze", bild("skizze") + "Skizze")}<i></i>${knopf("austragen", bild("austragen"))}${knopf("rotieren", bild("rotieren"))}${knopf("ausformung", bild("ausformung"))}<i></i><span>${bild("verrunden")}${bild("fase")}${bild("muster")}${bild("spiegeln")}${bild("ebene")}</span></div>
      <div class="obf-liste"><div class="obf-stelle" data-o="liste" role="button" tabindex="0" aria-label="${STELLEN.liste[0]}"><b>Features</b><div class="obf-stelle" data-o="ebenen" role="button" tabindex="0" aria-label="${STELLEN.ebenen[0]}">Standardgeometrie<br><small>Origin</small><small>${bild("ebene")}Top</small><small>${bild("ebene")}Front</small><small>${bild("ebene")}Right</small></div><small>${bild("skizze")}Skizze 1</small><small>${bild("austragen")}Linear austragen 1</small></div>${knopf("teile", `<b>Teile</b><small>${bild("wuerfel")}Part 1</small>`)}</div>
      <div class="obf-feld"><div class="obf-modell"></div>${knopf("wuerfel", "", "obf-wuerfel")}${knopf("waage", bild("waage"), "obf-waage")}</div>
      <div class="obf-reiter">${knopf("reiter", "<b>Part Studio 1</b><span>Assembly 1</span>")}</div></div>${k.fuss(F.length, "Klick auf die richtige Stelle.")}`;
    const f = FENSTER(el.querySelector(".obf-modell"), {
      plan: d.plan,
      fest: true,
      knoepfe: false,
      name: "Beispielmodell",
    });
    const frage = () => {
      erste = true;
      el.querySelector(".f42-frage").innerHTML = `<b>${i + 1}.</b> ${F[i][1]}`;
      el.querySelectorAll(".obf [data-o]").forEach(b => b.classList.remove("ja", "nein"));
      f.neu();
    };
    const nimm = o => {
      if (i >= F.length || el.querySelector(".sp-fuss .weiter")) return;
      const b = el.querySelector(`.obf [data-o="${o}"]`);
      if (o != F[i][0]) {
        erste = false;
        b?.classList.add("nein");
        const [n, was] = STELLEN[o];
        return k.melde(
          `Das ${n == "die Registerkarten" ? "sind" : "ist"} ${/^[A-Z]/.test(n) ? "der Befehl " : ""}<b>${n}</b>. ${was}`,
          "nein",
        );
      }
      b?.classList.add("ja");
      if (erste) treffer++;
      k.stand(i + 1);
      k.melde(`Richtig: ${STELLEN[o][0]}. ${F[i][2] || STELLEN[o][1]}`, "ja");
      if (i + 1 < F.length)
        return k.weiter("Weiter", () => (i++, frage(), k.melde("Klick auf die richtige Stelle.")));
      i++;
      k.melde(`${k.sterne(treffer / F.length)} Du kennst dich aus. Auf in die echte Werkstatt!`, "ja");
      gut();
    };
    el.querySelector(".obf").addEventListener("click", e => {
      const s = e.target.closest("[data-o]");
      nimm(s ? s.dataset.o : "feld");
    });
    el.querySelector(".obf").addEventListener("keydown", e => {
      if ((e.key == "Enter" || e.key == " ") && e.target.classList.contains("obf-stelle"))
        (e.preventDefault(), e.stopPropagation(), nimm(e.target.dataset.o));
    });
    frage();
  },
});

/* ---------- Skizze bemaßen: Blau wackelt, Schwarz sitzt fest ---------- */
SPIELKASTEN("f42", "skizzenprofi", {
  titel: "Mach alles schwarz",
  bau(el, d, gut, k) {
    const R = d.runden;
    const { klemm, komma } = W42;
    // Auf dem Handy ist die Zeichenfläche schmaler, damit die Zahlen lesbar bleiben
    const [BR, HO] = matchMedia("(max-width: 540px)").matches ? [410, 320] : [640, 306];
    let i = 0;
    let [X, Y, M] = [[], [], []];
    let zuviel = 0;
    let patzer = 0;
    let gezogen = false;
    el.innerHTML = `<p class="f42-frage"></p><svg class="sk" viewBox="0 0 ${BR} ${HO}" role="group" aria-label="Skizze mit Maßen zum Anklicken"></svg>${k.fuss(R.length)}`;
    const svg = el.querySelector(".sk");
    // Jede Lage gehört zu einer Gruppe. Lagen, die durch Maße verbunden sind, bewegen sich gemeinsam.
    const wurzel = (L, a) => (L[a].v == a ? a : wurzel(L, L[a].v));
    const fest = (L, a) => wurzel(L, a) == wurzel(L, L.fest);
    const frei = L => new Set(L.map((_, a) => wurzel(L, a))).size - 1;
    let [s, ox, oy] = [1, 0, 0];
    const p = (a, b) => [ox + s * X[a].ist, oy - s * Y[b].ist];

    function start() {
      const r = R[i];
      const wackel = (S, f) =>
        Object.assign(
          S.map((soll, a) => ({
            soll,
            ist:
              a == f
                ? soll
                : soll +
                  ((a % 2 ? 1 : -1) * (Math.max(...S) - Math.min(...S)) * (0.07 + 0.03 * (a % 3))) / 1.4,
            v: a,
          })),
          { fest: f },
        );
      X = wackel(r.x, r.fest?.[0] ?? 0);
      Y = wackel(r.y, r.fest?.[1] ?? 0);
      M = r.masse.map(([achse, a, b, an, ab]) => ({ achse, a, b, an, ab, da: false }));
      zuviel = 0;
      const [bx, by] = [Math.max(...r.x) - Math.min(...r.x), Math.max(...r.y) - Math.min(...r.y)];
      s = Math.min((BR - (BR < 500 ? 170 : 210)) / bx, (HO - 130) / by);
      ox = BR / 2 - (s * (Math.max(...r.x) + Math.min(...r.x))) / 2;
      oy = HO / 2 + (s * (Math.max(...r.y) + Math.min(...r.y))) / 2;
      el.querySelector(".f42-frage").innerHTML = r.t;
      male();
      k.melde(
        gezogen
          ? "Setze die Maße."
          : "Zieh zuerst an einer blauen Linie. Sie gibt nach, denn es fehlt noch etwas.",
      );
    }
    function male() {
      const r = R[i];
      const n = r.zug.length;
      const linien = r.zug.map((a, j) => {
        const b = r.zug[(j + 1) % n];
        const zu = fest(X, a[0]) && fest(Y, a[1]) && fest(X, b[0]) && fest(Y, b[1]);
        const [A, B] = [p(...a), p(...b)];
        return `<path class="${zu ? "fest" : "frei"}" data-l="${j}" d="M${A}L${B}"/>`;
      });
      const ecken = r.zug.map(a => {
        const [x, y] = p(...a);
        return `<circle class="${fest(X, a[0]) && fest(Y, a[1]) ? "fest" : "frei"}" cx="${x}" cy="${y}" r="5"/>`;
      });
      const masse = M.map((m, j) => {
        const quer = m.achse == "x";
        const L = quer ? X : Y;
        const [A, B] = quer ? [p(m.a, m.an), p(m.b, m.an)] : [p(m.an, m.a), p(m.an, m.b)];
        const v = quer ? [0, -m.ab] : [m.ab, 0];
        const [C, D] = [A, B].map(q => [q[0] + v[0], q[1] + v[1]]);
        const mitte = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2];
        const w = (Math.atan2(D[1] - C[1], D[0] - C[0]) * 180) / Math.PI;
        const zahl = komma(Math.abs(L[m.b].soll - L[m.a].soll));
        return `<g class="mass ${m.da ? "da" : "soll"}${m.rot ? " rot" : ""}" data-m="${j}" role="button" tabindex="0" aria-label="${m.da ? `Maß ${zahl} wieder entfernen` : `Maß ${zahl} setzen`}"><path d="M${A}L${C}M${B}L${D}M${C}L${D}"/><path class="spitz" transform="translate(${D})rotate(${w})" d="M0 0L-9 3.200V-3.200Z"/><path class="spitz" transform="translate(${C})rotate(${w})" d="M0 0L9 3.200V-3.200Z"/><g transform="translate(${mitte})"><rect x="-21" y="-14" width="42" height="28" rx="8"/><text y="6">${m.da || m.rot ? zahl : "?"}</text></g></g>`;
      });
      const [nx, ny] = [ox, oy];
      const ganz = !frei(X) && !frei(Y);
      svg.innerHTML = `<path class="achsen" d="M${nx} 0V${HO}M0 ${ny}H${BR}"/>${`<path class="flaeche" d="M${r.zug.map(a => p(...a).join(" ")).join("L")}Z"/>`}${linien.join("")}${ecken.join("")}<circle class="null" cx="${nx}" cy="${ny}" r="7"/>${masse.join("")}`;
      svg.classList.toggle("ganz", ganz);
      return ganz;
    }
    function setz(j) {
      const m = M[j];
      const r = R[i];
      const L = m.achse == "x" ? X : Y;
      if (m.da) {
        // Maß wieder weg: Gruppen neu aufbauen
        m.da = false;
        for (const [L2, art] of [
          [X, "x"],
          [Y, "y"],
        ]) {
          L2.forEach((l, a) => (l.v = a));
          for (const q of M) if (q.da && q.achse == art) L2[wurzel(L2, q.b)].v = wurzel(L2, q.a);
        }
        male();
        return k.melde("Maß entfernt.");
      }
      const [a, b] = [wurzel(L, m.a), wurzel(L, m.b)];
      if (a == b) {
        zuviel++;
        patzer++;
        m.rot = true;
        male();
        k.melde(
          `<b>Zu viel!</b> ${m.rat || "Diese Länge steht schon fest."} Onshape färbt so etwas rot.`,
          "nein",
        );
        return k.warte(1400, () => ((m.rot = false), male()));
      }
      const unten = wurzel(L, L.fest);
      const [bleibt, geht] = b == unten ? [m.b, m.a] : [m.a, m.b];
      const schub = L[bleibt].ist + (L[geht].soll - L[bleibt].soll) - L[geht].ist;
      const g = wurzel(L, geht);
      L.forEach((l, x) => wurzel(L, x) == g && (l.ist += schub));
      L[g].v = wurzel(L, bleibt);
      m.da = true;
      if (male()) {
        k.stand(i + 1);
        k.melde(r.danach || "Alles schwarz. Diese Skizze ist fertig.", "ja");
        if (i + 1 < R.length) return k.weiter("Weiter", () => (i++, start()));
        k.melde(`${k.sterne(1 - patzer / 6)} ${r.danach || "Alles schwarz!"}`, "ja");
        return gut();
      }
      const n = frei(X) + frei(Y);
      k.melde(n == 1 ? "Jetzt fehlt nur noch ein Maß." : `Es fehlen noch ${n} Maße.`);
    }
    svg.addEventListener("click", e => {
      const g = e.target.closest("[data-m]");
      if (g && !el.querySelector(".sp-fuss .weiter")) setz(+g.dataset.m);
    });
    svg.addEventListener("keydown", e => {
      const g = e.target.closest("[data-m]");
      if (g && (e.key == "Enter" || e.key == " ")) {
        e.preventDefault();
        e.stopPropagation();
        const j = +g.dataset.m;
        setz(j);
        svg.querySelector(`[data-m="${j}"]`)?.focus();
      }
    });
    // An blauen Linien ziehen
    let zug = null;
    svg.addEventListener("pointerdown", e => {
      const l = e.target.closest("[data-l]");
      if (!l || el.querySelector(".sp-fuss .weiter")) return;
      const r = R[i];
      const j = +l.dataset.l;
      const [a, b] = [r.zug[j], r.zug[(j + 1) % r.zug.length]];
      const los = (L, n) => [...new Set([a[n], b[n]].filter(q => !fest(L, q)).map(q => wurzel(L, q)))];
      zug = { gx: los(X, 0), gy: los(Y, 1), x: e.clientX, y: e.clientY };
      if (!zug.gx.length && !zug.gy.length) {
        zug = null;
        return k.melde("Diese Linie ist <b>schwarz</b>. Sie sitzt fest.");
      }
      svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener("pointermove", e => {
      if (!zug) return;
      const f = BR / svg.getBoundingClientRect().width / s;
      const [dx, dy] = [(e.clientX - zug.x) * f, -(e.clientY - zug.y) * f];
      [zug.x, zug.y] = [e.clientX, e.clientY];
      const schieb = (L, G, w) => {
        if (!G.length) return;
        const alt = L.map(l => l.ist);
        L.forEach((l, a) => G.includes(wurzel(L, a)) && (l.ist += w));
        const [lo, hi] = [Math.min(...L.map(l => l.soll)), Math.max(...L.map(l => l.soll))];
        const rand = (hi - lo) * 0.22;
        const ok = L.every(
          (l, a) =>
            l.ist >= lo - rand &&
            l.ist <= hi + rand &&
            L.every((q, b) => q.soll <= l.soll || q.ist > l.ist + 1.5),
        );
        if (!ok) L.forEach((l, a) => (l.ist = alt[a]));
      };
      schieb(X, zug.gx, dx);
      schieb(Y, zug.gy, dy);
      gezogen = true;
      male();
    });
    const los = () => {
      if (zug) k.melde("Blau gibt nach. Klick auf ein Fragezeichen, dann bekommt die Skizze ein <b>Maß</b>.");
      zug = null;
    };
    svg.addEventListener("pointerup", los);
    svg.addEventListener("pointercancel", los);
    start();
  },
});

/* ---------- Ebene, Profil und Tiefe zu einem Körper finden ---------- */
SPIELKASTEN("f42", "profilwahl", {
  titel: "Welche Skizze war das?",
  bau(el, d, gut, k) {
    const { profilbild, wachse, komma } = W42;
    const R = d.runden;
    let [i, teil, patzer] = [0, 0, 0];
    const EB = { oben: "Top", vorn: "Front", rechts: "Right" };
    const WO = { oben: "von oben", vorn: "von vorn", rechts: "von rechts" };
    el.innerHTML = `<div class="f42-zwei"><div class="f42-links"></div><div class="f42-rechts"><ol class="f42-weg"></ol><div class="f42-wahl"></div></div></div>${k.fuss(R.length)}`;
    const f = FENSTER(el.querySelector(".f42-links"), { plan: R[0].plan, masse: R[0].masse });
    const wahl = el.querySelector(".f42-wahl");
    const weg = L =>
      (el.querySelector(".f42-weg").innerHTML = ["Ebene", "Skizze", "Tiefe"]
        .map(
          (t, j) =>
            `<li class="${j < teil ? "ja" : j == teil ? "da" : ""}">${t}${L[j] ? `: <b>${L[j]}</b>` : ""}</li>`,
        )
        .join(""));
    let L = [];
    function frage() {
      const r = R[i];
      const s = r.plan[0];
      weg(L);
      if (teil == 0) {
        k.melde("Auf welche Ebene kommt die Skizze?");
        wahl.className = "f42-wahl ebenen";
        wahl.innerHTML = Object.keys(EB)
          .map(
            e =>
              `<button type="button" data-w="${e}" class="e-${e}"><i></i><b>${EB[e]}</b><small>${WO[e]}</small></button>`,
          )
          .join("");
      } else if (teil == 1) {
        k.melde(`Welche Skizze gehört auf die Ebene ${EB[s.auf]}?`);
        wahl.className = "f42-wahl profile";
        const P = k.misch([[s.form, "ja"], ...r.falsch.map(x => [x[0], x[1]])]);
        const alle = P.flatMap(([x]) => BAUEN.skizze({ form: x }).flatMap(z => z.aussen.map(q => q.a)));
        wahl.innerHTML = P.map(
          ([x, t], j) =>
            `<button type="button" data-w="${t == "ja" ? "ja" : j}" aria-label="Skizze ${j + 1}">${profilbild(x, { b: 180, h: 118, rahmen: alle })}</button>`,
        ).join("");
        wahl.rat = P.map(x => x[1]);
      } else {
        k.melde("Wie tief wird ausgetragen?");
        wahl.className = "f42-wahl sp-wahl";
        wahl.innerHTML = k
          .misch([s.tiefe, ...r.tiefen])
          .map(t => `<button type="button" data-w="${t}">${komma(t)} mm</button>`)
          .join("");
      }
    }
    wahl.onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      const r = R[i];
      const s = r.plan[0];
      const w = b.dataset.w;
      const ok = teil == 0 ? w == s.auf : teil == 1 ? w == "ja" : +w == s.tiefe;
      if (!ok) {
        patzer++;
        b.classList.add("nein");
        b.disabled = true;
        const rat =
          teil == 0
            ? r.ebenen?.[w] ||
              `Dreh das Modell auf <b>${{ oben: "Oben", vorn: "Vorn", rechts: "Rechts" }[w]}</b>. Siehst du dort die besondere Form?`
            : teil == 1
              ? wahl.rat[+w] || "Vergleiche die Form noch einmal genau."
              : "Lies die Maße am Modell. Die Tiefe steht nicht in der Skizze.";
        return k.melde(rat, "nein");
      }
      L[teil] = teil == 0 ? EB[w] : teil == 1 ? "gefunden" : `${komma(s.tiefe)} mm`;
      teil++;
      weg(L);
      if (teil < 3) return frage();
      wahl.innerHTML = "";
      wahl.className = "f42-wahl";
      f.zeig({ blick: W42.BLICK.iso });
      wachse(f, r.plan, () => {
        k.stand(i + 1);
        k.melde(r.danach || "Genau so entsteht der Körper.", "ja");
        if (i + 1 < R.length)
          return k.weiter("Weiter", () => {
            i++;
            teil = 0;
            L = [];
            f.zeig({
              plan: R[i].plan,
              modell: null,
              raum: null,
              masse: R[i].masse || [],
              blick: W42.BLICK.iso,
            });
            frage();
          });
        k.melde(`${k.sterne(1 - patzer / (R.length * 3))} ${r.danach || ""}`, "ja");
        gut();
      });
    };
    frage();
  },
});

/* ---------- Regler: eine Zahl ändern, und das ganze Modell ändert sich ---------- */
SPIELKASTEN("f42", "varianten", {
  titel: "Eine Zahl, neues Teil",
  bau(el, d, gut, k) {
    const { komma } = W42;
    const A = d.auftraege;
    const w = Object.fromEntries(d.regler.map(r => [r.k, r.start ?? r.von]));
    let i = 0;
    el.innerHTML = `<div class="f42-zwei"><div class="f42-links"></div><div class="f42-rechts"><p class="f42-frage"></p><div class="f42-regler">${d.regler
      .map(
        r =>
          `<label><span>${r.n}</span><input type="range" name="${r.k}" min="${r.von}" max="${r.bis}" step="${r.schritt || 1}" value="${w[r.k]}"><output></output></label>`,
      )
      .join(
        "",
      )}</div><p class="f42-werte" role="status"></p><div class="f42-knoepfe"><button type="button" class="weiter fertig">So passt es</button></div></div></div>${k.fuss(A.length)}`;
    const f = FENSTER(el.querySelector(".f42-links"), {
      plan: d.plan(w),
      raum: d.raum,
      masse: d.masse?.(w) || [],
      farbe: d.farbe,
    });
    const rechne = () => {
      const plan = d.plan(w);
      f.zeig({ plan, masse: d.masse?.(w) || [], raum: d.raum || null });
      d.regler.forEach(
        r =>
          (el.querySelector(`[name="${r.k}"]`).nextElementSibling.textContent =
            `${komma(w[r.k])} ${r.e ?? "mm"}`),
      );
      const V = BAUEN.volumen(FENSTER.hol(plan));
      const { meter } = PRUEFEN.faden(V);
      el.querySelector(".f42-werte").innerHTML = d.werte
        ? d.werte(w, V, meter)
        : `Volumen: <b>${komma(V, 0)} mm³</b><br>Faden: <b>${komma(meter, 2)} m</b>`;
      return { V, meter };
    };
    const frage = () => {
      el.querySelector(".f42-frage").innerHTML = `<b>${i + 1}.</b> ${A[i].t}`;
      el.querySelector(".fertig").hidden = false;
      rechne();
      k.melde("");
    };
    let warte = 0;
    el.querySelector(".f42-regler").addEventListener("input", e => {
      w[e.target.name] = +e.target.value;
      cancelAnimationFrame(warte);
      warte = requestAnimationFrame(rechne);
    });
    el.querySelector(".fertig").onclick = () => {
      const { V, meter } = rechne();
      const a = A[i];
      if (!a.gut(w, V, meter))
        return k.melde(a.rat?.(w, V, meter) || "Noch nicht. Lies den Auftrag noch einmal genau.", "nein");
      k.stand(i + 1);
      k.melde(a.danach || "Passt!", "ja");
      el.querySelector(".fertig").hidden = true;
      if (i + 1 < A.length) return k.weiter("Weiter", () => (i++, frage()));
      f.film();
      gut();
    };
    frage();
  },
});

/* ---------- Feature-Liste: Reihenfolge und Hinzufügen oder Entfernen ---------- */
SPIELKASTEN("f42", "bauliste", {
  titel: "Bring Ordnung in die Liste",
  bau(el, d, gut, k) {
    const R = d.runden;
    let i = 0;
    let L = [];
    let zu = false;
    el.innerHTML = `<div class="f42-drei"><figure><div class="ziel"></div><figcaption>So soll es werden</figcaption></figure><figure><div class="jetzt"></div><figcaption>Das kommt gerade heraus</figcaption></figure><div class="f42-rechts"><p class="f42-frage"></p><ol class="f42-bauliste"></ol></div></div>${k.fuss(R.length)}`;
    const ziel = FENSTER(el.querySelector(".ziel"), {
      plan: R[0].plan,
      knoepfe: false,
      wuerfel: false,
      name: "So soll es werden",
    });
    const jetzt = FENSTER(el.querySelector(".jetzt"), {
      plan: R[0].plan,
      knoepfe: false,
      wuerfel: false,
      bunt: false,
      name: "Das kommt gerade heraus",
    });
    // Beim Umschalten auf Hinzufügen gibt es kein „durch alles“. Die Werte dafür stehen im Bauplan bei dazu.
    const plan = () =>
      L.map((s, j) => ({
        ...R[i].plan[s.nr],
        ...(s.was == "dazu" ? R[i].plan[s.nr].dazu : {}),
        was: j ? s.was : "neu",
      }));
    const gleich = (a, b) => {
      if (Math.abs(BAUEN.volumen(a) - BAUEN.volumen(b)) > 2) return false;
      return [BAUEN.weg(a.flaechen, b.flaechen), BAUEN.weg(b.flaechen, a.flaechen)].every(
        F => Math.abs(BAUEN.volumen({ flaechen: F })) < 2,
      );
    };
    function liste() {
      const P = R[i].plan;
      el.querySelector(".f42-bauliste").innerHTML = L.map((s, j) => {
        const p = P[s.nr];
        return `<li><img src="bilder/filomena/befehle/${p.tu}.svg" alt=""><div><b>${p.name}</b>${
          j
            ? `<button type="button" class="was ${s.was}" data-was="${j}" aria-label="${p.name}: ${s.was == "weg" ? "Entfernen" : "Hinzufügen"}, zum Umschalten klicken">${s.was == "weg" ? "− Entfernen" : "+ Hinzufügen"}</button>`
            : `<span class="was neu">Neu</span>`
        }</div><span class="f42-hr"><button type="button" data-hoch="${j}" ${j ? "" : "disabled"} aria-label="${p.name} nach oben">▲</button><button type="button" data-runter="${j}" ${j < L.length - 1 ? "" : "disabled"} aria-label="${p.name} nach unten">▼</button></span></li>`;
      }).join("");
    }
    function rechne(erst) {
      liste();
      const r = R[i];
      const raum = W42.grenzen(r.plan);
      const m = BAUEN.baue(plan());
      jetzt.zeig({ plan: null, modell: m, raum });
      if (gleich(m, FENSTER.hol(r.plan))) {
        zu = true;
        k.stand(i + 1);
        k.melde(r.danach || "Genau richtig!", "ja");
        if (i + 1 < R.length) return k.weiter("Weiter", () => (i++, runde()));
        return gut();
      }
      if (!erst)
        k.melde(
          m.flaechen.length
            ? "Noch nicht gleich. Vergleiche die beiden Bilder."
            : "Jetzt ist gar nichts mehr übrig!",
        );
    }
    function runde() {
      zu = false;
      const r = R[i];
      L = r.start.map(([nr, was]) => ({ nr, was }));
      el.querySelector(".f42-frage").innerHTML = r.t;
      ziel.zeig({ plan: r.plan, blick: r.blick || W42.BLICK.iso });
      jetzt.zeig({ blick: r.blick || W42.BLICK.iso });
      k.melde("Ändere die Liste, bis beide Bilder gleich sind.");
      rechne(true);
    }
    el.querySelector(".f42-bauliste").onclick = e => {
      const b = e.target.closest("button");
      if (!b || zu) return;
      const { was, hoch, runter } = b.dataset;
      if (was) L[was].was = L[was].was == "weg" ? "dazu" : "weg";
      else {
        const j = +(hoch ?? runter);
        const n = hoch != null ? j - 1 : j + 1;
        [L[j], L[n]] = [L[n], L[j]];
      }
      const merk = was ? `[data-was="${was}"]` : null;
      rechne();
      if (merk) el.querySelector(merk)?.focus();
    };
    runde();
  },
});

/* ---------- Welches Profil ergibt den Drehkörper? ---------- */
SPIELKASTEN("f42", "drehprofil", {
  titel: "Welches Profil dreht sich?",
  bau(el, d, gut, k) {
    const { profilbild, wachse } = W42;
    const R = d.runden;
    let [i, patzer, laeuft] = [0, 0, false];
    const plan = p => [{ tu: "rotieren", auf: "vorn", form: { punkte: p } }];
    el.innerHTML = `<div class="f42-zwei"><div class="f42-links"></div><div class="f42-rechts"><p class="f42-frage"></p><div class="f42-wahl profile"></div></div></div>${k.fuss(R.length)}`;
    const f = FENSTER(el.querySelector(".f42-links"), { plan: plan(R[0].soll) });
    const wahl = el.querySelector(".f42-wahl");
    function runde() {
      const r = R[i];
      el.querySelector(".f42-frage").innerHTML =
        r.t || "Welches Profil gehört dazu? Es dreht sich um die rote Achse.";
      f.zeig({ plan: plan(r.soll), modell: null, raum: null, blick: r.blick || { dreh: 30, kipp: 24 } });
      const P = k.misch([r.soll, ...r.falsch]);
      const alle = [...P.flat().map(p => p.slice(0, 2)), [0, 0]];
      wahl.innerHTML = P.map(
        p =>
          `<button type="button" data-w="${P.indexOf(p)}" aria-label="Profil ${P.indexOf(p) + 1}">${profilbild({ punkte: p }, { achse: true, b: 176, h: 156, rahmen: alle })}</button>`,
      ).join("");
      wahl.P = P;
      k.melde("");
      laeuft = false;
    }
    wahl.onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled || laeuft) return;
      const r = R[i];
      const p = wahl.P[+b.dataset.w];
      const ok = p == r.soll;
      laeuft = true;
      b.classList.add(ok ? "ja" : "nein");
      k.melde(ok ? "Achtung, es dreht sich …" : "Schau, was daraus wird …");
      wachse(
        f,
        plan(p),
        () => {
          if (ok) {
            k.stand(i + 1);
            k.melde(r.danach || "Das ist es!", "ja");
            if (i + 1 < R.length) return k.weiter("Weiter", () => (i++, runde()));
            k.melde(`${k.sterne(1 - patzer / (R.length * 2))} ${r.danach || ""}`, "ja");
            return gut();
          }
          patzer++;
          b.disabled = true;
          k.melde("Das wird ein anderer Körper.", "nein");
          k.weiter("Den gesuchten Körper zeigen", () => {
            f.zeig({ plan: plan(r.soll), modell: null, raum: null });
            k.melde("");
            laeuft = false;
          });
        },
        1100,
      );
    };
    runde();
  },
});

/* ---------- Drehbank: Profil ziehen, das Modell dreht sich mit ---------- */
SPIELKASTEN("f42", "drehbank", {
  titel: "Deine Drehbank",
  bau(el, d, gut, k) {
    const { klemm, komma } = W42;
    const [RMAX, HMAX] = d.feld || [30, 70];
    const S = 4.6;
    const [BR, HO] = [RMAX * S + 58, HMAX * S + 44];
    const q = ([r, z]) => [34 + r * S, HO - 24 - z * S];
    let P = d.start.map(p => [...p]);
    let wahl = 1;
    let gut0 = false;
    const A = d.auftraege || [];
    el.innerHTML = `<div class="f42-bank"><svg class="bank" viewBox="0 0 ${BR} ${HO}" role="group" aria-label="Profil zum Ziehen"></svg><div class="f42-links"></div><div class="f42-rechts"><ul class="f42-punkte eins"></ul><div class="f42-knoepfe"><button type="button" class="hell dazu">Punkt dazu</button><button type="button" class="hell pkt-weg">Punkt weg</button></div></div><p class="f42-tabelle"></p></div>${k.fuss(0, "Zieh an den gelben Punkten.")}`;
    const svg = el.querySelector(".bank");
    const f = FENSTER(el.querySelector(".f42-links"), {
      plan: null,
      knoepfe: false,
      farbe: d.farbe || "#ffd21f",
      blick: { dreh: 30, kipp: 24 },
      raum: [
        [-RMAX, RMAX],
        [-RMAX, RMAX],
        [0, HMAX],
      ],
      name: "Dein gedrehtes Modell",
    });
    // Kreuzen sich zwei Linien des Profils?
    const kreuzt = () => {
      const w = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      const n = P.length;
      for (let a = 0; a < n; a++)
        for (let b = a + 2; b < n; b++) {
          if (!a && b == n - 1) continue;
          const [p1, p2, p3, p4] = [P[a], P[a + 1], P[b], P[(b + 1) % n]];
          if (w(p1, p2, p3) * w(p1, p2, p4) < 0 && w(p3, p4, p1) * w(p3, p4, p2) < 0) return true;
        }
      return P.some((p, a) => P.some((z, b) => b > a && Math.hypot(p[0] - z[0], p[1] - z[1]) < 0.5));
    };
    let modell = null;
    function male(genau = true) {
      const gitter = [];
      for (let r = 0; r <= RMAX; r += 5) gitter.push(`M${q([r, 0])}L${q([r, HMAX])}`);
      for (let z = 0; z <= HMAX; z += 5) gitter.push(`M${q([0, z])}L${q([RMAX, z])}`);
      const zahlen = [];
      for (let r = 10; r <= RMAX; r += 10) zahlen.push(`<text x="${q([r, 0])[0]}" y="${HO - 6}">${r}</text>`);
      for (let z = 0; z <= HMAX; z += 10) zahlen.push(`<text x="17" y="${q([0, z])[1] + 5}">${z}</text>`);
      const kaputt = kreuzt();
      svg.innerHTML = `<path class="gitter" d="${gitter.join("")}"/>${zahlen.join("")}<path class="flaeche${kaputt ? " rot" : ""}" d="M${P.map(p => q(p).join(" ")).join("L")}Z"/><path class="achse" d="M${q([0, 0])[0]} ${HO - 16}V6"/>${P.map(
        (p, j) => {
          const [x, y] = q(p);
          return `<circle data-p="${j}" class="${j == wahl ? "da" : ""}" cx="${x}" cy="${y}" r="8.5" tabindex="0" role="slider" aria-valuenow="${p[0]}" aria-label="Punkt ${j + 1}: ${komma(p[0])} mm von der Achse, ${komma(p[1])} mm hoch"/>`;
        },
      ).join("")}`;
      if (!kaputt) {
        modell = BAUEN.baue([{ tu: "rotieren", auf: "vorn", form: { punkte: P } }], {
          fein: genau ? 48 : 28,
        });
        f.zeig({ plan: null, modell });
      }
      pruefe(kaputt);
    }
    function pruefe(kaputt) {
      const E = A.map(a => !kaputt && !!a.p(P, modell));
      el.querySelector(".f42-punkte").innerHTML = A.map(
        (a, j) => `<li class="${E[j] ? "ok" : "nicht"}">${a.t}</li>`,
      ).join("");
      el.querySelector(".f42-tabelle").innerHTML =
        `<b>Punkte für Onshape:</b> ${P.map(p => `<span>(${komma(p[0])} | ${komma(p[1])})</span>`).join(" ")}`;
      el.querySelector(".pkt-weg").disabled = P.length < 4 || !wahl || wahl == P.length - 1;
      if (kaputt) return k.melde("Die Linien kreuzen sich. Das kann sich nicht drehen.", "nein");
      const alles = E.every(Boolean);
      if (alles != gut0)
        k.melde(
          alles
            ? d.danach || "Alle Punkte erfüllt. Dieses Profil baust du gleich in Onshape nach."
            : "Zieh an den gelben Punkten.",
          alles ? "ja" : "",
        );
      gut0 = alles;
      if (alles) gut();
    }
    const setz = (j, r, z) => {
      const rand = !j || j == P.length - 1;
      P[j] = [rand ? 0 : klemm(Math.round(r), 0, RMAX), j ? klemm(Math.round(z), 0, HMAX) : 0];
    };
    let zieht = -1;
    svg.addEventListener("pointerdown", e => {
      const c = e.target.closest("[data-p]");
      if (!c) return;
      zieht = wahl = +c.dataset.p;
      svg.setPointerCapture(e.pointerId);
      male(false);
    });
    svg.addEventListener("pointermove", e => {
      if (zieht < 0) return;
      const k2 = svg.getBoundingClientRect();
      const x = ((e.clientX - k2.left) * BR) / k2.width;
      const y = ((e.clientY - k2.top) * HO) / k2.height;
      const alt = P[zieht].join();
      setz(zieht, (x - 34) / S, (HO - 24 - y) / S);
      if (P[zieht].join() != alt) male(false);
    });
    const los = () => zieht >= 0 && ((zieht = -1), male());
    svg.addEventListener("pointerup", los);
    svg.addEventListener("pointercancel", los);
    svg.addEventListener("keydown", e => {
      const c = e.target.closest("[data-p]");
      const w = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (!c || !w) return;
      e.preventDefault();
      e.stopPropagation();
      wahl = +c.dataset.p;
      setz(wahl, P[wahl][0] + w[0], P[wahl][1] + w[1]);
      male();
      svg.querySelector(`[data-p="${wahl}"]`).focus();
    });
    el.querySelector(".dazu").onclick = () => {
      if (P.length > 15) return k.melde("Mehr Punkte brauchst du nicht.");
      const j = klemm(wahl, 0, P.length - 2);
      const [a, b] = [P[j], P[j + 1]];
      P.splice(j + 1, 0, [Math.round((a[0] + b[0]) / 2), Math.round((a[1] + b[1]) / 2)]);
      wahl = j + 1;
      male();
    };
    el.querySelector(".pkt-weg").onclick = () => {
      if (P.length < 4 || !wahl || wahl == P.length - 1) return;
      P.splice(wahl, 1);
      wahl = Math.max(1, wahl - 1);
      male();
    };
    male();
  },
});

/* ---------- Was ist schiefgegangen? ---------- */
SPIELKASTEN("f42", "panne", {
  titel: "Was ging schief?",
  bau(el, d, gut, k) {
    const R = d.runden;
    let [i, patzer] = [0, 0];
    const bild = b => (Array.isArray(b) ? { plan: b } : b);
    el.innerHTML = `<div class="f42-zwei panne"><div class="f42-paar"><figure><div class="ziel"></div><figcaption>So war es geplant</figcaption></figure><figure><div class="jetzt"></div><figcaption>Das kam heraus</figcaption></figure></div><div class="f42-rechts"><p class="f42-frage"></p><div class="sp-wahl hoch"></div></div></div>${k.fuss(R.length)}`;
    const leer = {
      plan: null,
      modell: null,
      skizze: null,
      masse: [],
      ebene: null,
      raum: null,
      malfarbe: null,
    };
    const [A, B] = ["ziel", "jetzt"].map((c, j) =>
      FENSTER(el.querySelector("." + c), {
        knoepfe: false,
        wuerfel: false,
        ...bild(j ? R[0].ist : R[0].soll),
        name: j ? "Das kam heraus" : "So war es geplant",
      }),
    );
    const wahl = el.querySelector(".sp-wahl");
    function runde() {
      const r = R[i];
      A.zeig({ ...leer, blick: W42.BLICK.iso, ...bild(r.soll) });
      B.zeig({ ...leer, blick: W42.BLICK.iso, farbe: "#f0a03c", ...bild(r.ist) });
      el.querySelector(".f42-frage").innerHTML = r.t || "Was ist schiefgegangen?";
      wahl.innerHTML = k
        .misch(r.wahl)
        .map(t => `<button type="button" ${t[0] == "*" ? 'data-ja="1"' : ""}>${t.replace("*", "")}</button>`)
        .join("");
      k.melde("");
    }
    wahl.onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled || wahl.querySelector(".ja")) return;
      const r = R[i];
      if (!b.dataset.ja) {
        patzer++;
        b.disabled = true;
        b.classList.add("nein");
        return k.melde(r.rat || "Das würde anders aussehen. Vergleiche die beiden Bilder.", "nein");
      }
      b.classList.add("ja");
      k.stand(i + 1);
      k.melde(r.danach, "ja");
      if (i + 1 < R.length) return k.weiter("Weiter", () => (i++, runde()));
      k.melde(`${k.sterne(1 - patzer / (R.length * 2))} ${r.danach}`, "ja");
      gut();
    };
    runde();
  },
});

/* ---------- Aus welchem Material ist das Teil? ---------- */
SPIELKASTEN("f42", "materialwaage", {
  titel: "Was steckt dahinter?",
  bau(el, d, gut, k) {
    const { komma } = W42;
    const R = d.runden;
    const M = d.materialien;
    let [i, patzer, zu] = [0, 0, false];
    el.innerHTML = `<div class="f42-zwei"><div><svg class="waage" viewBox="0 0 420 262" role="img" aria-label="Balkenwaage"></svg><p class="f42-werte" role="status"></p></div><div class="f42-rechts"><p class="f42-frage"></p><div class="f42-material">${M.map(([n, r, f], j) => `<button type="button" data-j="${j}"><i style="background:${f}"></i><b>${n}</b><small>${komma(r, 2)} g je cm³</small></button>`).join("")}</div></div></div>${k.fuss(R.length)}`;
    const bild = (plan, farbe) => W42.modellbild(plan, { farbe, b: 230, h: 200 });
    function male(rechts) {
      const r = R[i];
      const V = BAUEN.volumen(FENSTER.hol(r.plan)) / 1000;
      const m = V * M.find(x => x[0] == r.material)[1];
      const m2 = rechts ? V * rechts[1] : 0;
      const w = Math.max(-13, Math.min(13, rechts ? Math.log(m2 / m) * 9 : -9));
      const schale = (x, b, t) =>
        `<g transform="translate(${x} 0)"><path d="M0 0L-46 96M0 0L46 96" class="seil"/>${b ? `<image href="${b}" x="-46" y="16" width="92" height="80"/>` : ""}<path d="M-62 94H62Q50 122 0 122Q-50 122 -62 94Z" class="schale"/><text y="146">${t}</text></g>`;
      const s = Math.sin((w * Math.PI) / 180) * 128;
      el.querySelector(".waage").innerHTML =
        `<path class="fuss" d="M150 256H270L252 238H168ZM202 238V54H218V238Z"/><g transform="translate(82 ${54 - s})">${schale(0, bild(r.plan, zu ? M.find(x => x[0] == r.material)[2] : "#aeb9bf"), `${komma(m, m < 100 ? 1 : 0)} g`)}</g><g transform="translate(338 ${54 + s})">${schale(0, rechts && bild(r.plan, rechts[2]), rechts ? `${komma(m2, m2 < 100 ? 1 : 0)} g` : "?")}</g><path class="balken" d="M82 ${54 - s}L338 ${54 + s}"/><circle cx="210" cy="54" r="10" class="knopf"/>`;
      el.querySelector(".f42-werte").innerHTML =
        `Volumen: <b>${komma(V, 1)} cm³</b>. Masse: <b>${komma(m, m < 100 ? 1 : 0)} g</b>.`;
    }
    function runde() {
      zu = false;
      el.querySelector(".f42-frage").innerHTML = R[i].t;
      el.querySelectorAll(".f42-material button").forEach(b => ((b.className = ""), (b.disabled = false)));
      male(null);
      k.melde("Rechne: Masse geteilt durch Volumen. Dann weißt du, was 1 cm³ wiegt.");
    }
    el.querySelector(".f42-material").onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled || zu) return;
      const m = M[+b.dataset.j];
      const r = R[i];
      zu = m[0] == r.material;
      male(m);
      b.classList.add(zu ? "ja" : "nein");
      if (!zu) {
        patzer++;
        b.disabled = true;
        return k.melde(
          `${m[0]} ist ${m[1] > M.find(x => x[0] == r.material)[1] ? "zu schwer" : "zu leicht"}.`,
          "nein",
        );
      }
      k.stand(i + 1);
      k.melde(r.danach || "Die Waage steht gerade. Das ist es!", "ja");
      if (i + 1 < R.length) return k.weiter("Weiter", () => (i++, runde()));
      k.melde(`${k.sterne(1 - patzer / (R.length * 2))} ${r.danach || ""}`, "ja");
      gut();
    };
    runde();
  },
});

/* ---------- Wie liegt das Modell am besten auf der Druckplatte? ---------- */
SPIELKASTEN("f42", "druckplatte", {
  titel: "Auf die Druckplatte",
  bau(el, d, gut, k) {
    const { komma } = W42;
    const R = d.runden;
    let [i, F, patzer, zu] = [0, [], 0, false];
    el.innerHTML = `<div class="f42-zwei platte"><div class="f42-links"></div><div class="f42-rechts"><p class="f42-frage"></p><p class="f42-werte" role="status"></p><div class="f42-knoepfe"><button type="button" class="hell" data-a="0">Nach hinten kippen</button><button type="button" class="hell" data-a="1">Nach rechts kippen</button></div><div class="f42-knoepfe"><button type="button" class="weiter druck">Drucken</button></div></div></div>${k.fuss(R.length)}`;
    let rot = [];
    // Flächen, die in der Luft hängen, scheinen durch das Modell hindurch. Gestrichelte Linien zeigen, wie tief es darunter ist.
    const luftbild = (x, P) => {
      if (zu) return;
      for (const q of rot) {
        x.beginPath();
        q.p.forEach((v, j) => (j ? x.lineTo(...P(v).slice(0, 2)) : x.moveTo(...P(v).slice(0, 2))));
        x.closePath();
        x.fillStyle = "rgba(216,40,30,.55)";
        x.fill();
      }
      x.setLineDash([4, 5]);
      x.lineWidth = 2;
      x.strokeStyle = "#b3211a";
      for (const [a, b] of rand)
        (x.beginPath(), x.moveTo(...P(a).slice(0, 2)), x.lineTo(...P(b).slice(0, 2)), x.stroke());
      x.setLineDash([]);
    };
    let rand = [];
    const f = FENSTER(el.querySelector(".f42-links"), {
      plan: R[0].plan,
      platte: true,
      wuerfel: false,
      danach: luftbild,
      name: "Modell auf der Druckplatte",
    });
    // Um 90 Grad kippen und wieder auf die Platte stellen
    const kipp = (F, a) => {
      const w = a ? ([x, y, z]) => [z, y, -x] : ([x, y, z]) => [x, -z, y];
      const G = F.map(q => ({ ...q, p: q.p.map(w), n: w(q.n), N: q.N && q.N.map(w) }));
      const g = BAUEN.grenzen({ flaechen: G }).map(x => x[0]);
      return G.map(q => {
        const p = q.p.map(v => v.map((x, j) => x - g[j]));
        return { ...q, p, w: q.n[0] * p[0][0] + q.n[1] * p[0][1] + q.n[2] * p[0][2] };
      });
    };
    const messen = () => {
      const U = PRUEFEN.ueberhang(F);
      const z0 = Math.min(...F.flatMap(q => q.p.map(p => p[2])));
      const S = F.filter(q => q.n[2] < -0.999 && Math.max(...q.p.map(p => p[2])) < z0 + 0.05);
      const a = X => (X.length ? BAUEN.oberflaeche({ flaechen: X }) : 0);
      return { U: new Set(U), luft: a(U), steht: a(S) };
    };
    function zeig(neu) {
      const m = messen();
      rot = [...m.U];
      // Von den Ecken der roten Fläche geht es senkrecht nach unten bis zur Platte
      rand = [];
      if (rot.length) {
        const P = rot.flatMap(q => q.p);
        const [x0, x1, y0, y1] = [0, 0, 1, 1].map((a, j) => Math[j % 2 ? "max" : "min"](...P.map(p => p[a])));
        const z = (x, y) =>
          P.filter(p => Math.abs(p[0] - x) < 0.3 && Math.abs(p[1] - y) < 0.3).map(p => p[2])[0];
        for (const x of [x0, x1])
          for (const y of [y0, y1])
            if (z(x, y) != null)
              rand.push([
                [x, y, z(x, y)],
                [x, y, 0],
              ]);
      }
      f.zeig({
        plan: null,
        modell: { flaechen: F },
        malfarbe: q => (m.U.has(q) ? 2 : 0),
        ...(neu ? { blick: R[i].blick || { dreh: 38, kipp: 24 } } : {}),
      });
      el.querySelector(".f42-werte").innerHTML =
        `Steht auf: <b>${komma(m.steht / 100)} cm²</b><br>In der Luft: <b class="${m.luft > 12 ? "rot" : "gruen"}">${komma(m.luft / 100)} cm²</b>`;
      return m;
    }
    function runde() {
      const r = R[i];
      zu = false;
      F = FENSTER.hol(r.plan).flaechen;
      for (const a of r.start || []) F = kipp(F, a);
      el.querySelector(".f42-frage").innerHTML = r.t;
      zeig(true);
      k.melde("Rote Flächen hängen in der Luft. Kippe das Modell, bis nichts mehr rot ist.");
    }
    el.querySelectorAll("[data-a]").forEach(
      b => (b.onclick = () => !zu && ((F = kipp(F, +b.dataset.a)), zeig(), k.melde(""))),
    );
    el.querySelector(".druck").onclick = () => {
      if (zu) return;
      const m = messen();
      const r = R[i];
      if (m.luft > 12) {
        patzer++;
        return k.melde(
          "Die roten Flächen hätten nichts unter sich. Der heiße Faden würde herunterhängen.",
          "nein",
        );
      }
      if (m.steht < 60) {
        patzer++;
        return k.melde("Es steht nur auf einer winzigen Fläche und würde beim Drucken umfallen.", "nein");
      }
      zu = true;
      k.melde("Filomena legt los …");
      f.film(() => {
        k.stand(i + 1);
        k.melde(r.danach || "Sauber gedruckt!", "ja");
        if (i + 1 < R.length) return k.weiter("Weiter", () => (i++, runde()));
        k.melde(`${k.sterne(1 - patzer / (R.length * 2))} ${r.danach || ""}`, "ja");
        gut();
      }, 2600);
    };
    runde();
  },
});

/* ---------- Passt das Bahnteil zu den anderen? ----------
   Jedes Teil ist 60 × 60 mm groß, hat eine 4 mm dicke Platte und ringsum eine Bande. Oben und unten ist in der Mitte ein 20 mm breiter Durchlass. */
const BAHNTEIL = {
  SEITE: 60,
  MURMEL: 16,
  DURCHLASS: 20,
  // Höhenkarte: Höhe über der Platte, −9 bedeutet Loch
  karte(F, n = 150) {
    const g = BAUEN.grenzen({ flaechen: F });
    const H = PRUEFEN.hoehen(F, n, g[0][0], g[1][0], 60);
    // Am häufigsten ist die Höhe der Platte
    const Z = new Map();
    for (const h of H) if (h > 0) Z.set(h.toFixed(1), (Z.get(h.toFixed(1)) || 0) + 1);
    const boden = +([...Z].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0);
    return { H: H.map(h => (h < 0 ? -9 : h - boden)), boden, n, x0: g[0][0], y0: g[1][0], g };
  },
  pruefe(F) {
    const A = [];
    const { komma } = PRUEFEN;
    const sag = (ok, text) => A.push({ ok, text });
    const m = BAUEN.grenzen({ flaechen: F }).map(([a, b]) => b - a);
    const gross = Math.abs(m[0] - 60) < 0.25 && Math.abs(m[1] - 60) < 0.25;
    sag(
      gross,
      gross
        ? "60 × 60 mm groß"
        : `Von oben gesehen muss dein Teil genau 60 × 60 mm groß sein. Bei dir sind es ${komma(m[0])} × ${komma(m[1])} mm.`,
    );
    if (!gross) return A;
    const { H, boden, n } = this.karte(F);
    const an = (x, y) =>
      H[Math.min(n - 1, Math.floor((y / 60) * n)) * n + Math.min(n - 1, Math.floor((x / 60) * n))];
    const reihe = (von, bis, f) => Array.from({ length: Math.round(bis - von) + 1 }, (_, i) => f(von + i));
    sag(
      Math.abs(boden - 4) < 0.15,
      Math.abs(boden - 4) < 0.15
        ? "Platte 4 mm dick"
        : `Die Platte muss 4 mm dick sein. Bei dir sind es ${komma(boden)} mm.`,
    );
    for (const [y, name] of [
      [58.5, "oben"],
      [1.5, "unten"],
    ]) {
      const offen = reihe(21, 39, x => an(x, y)).every(h => Math.abs(h) < 0.4);
      const zu = [...reihe(3, 18, x => an(x, y)), ...reihe(42, 57, x => an(x, y))].every(h => h > 5.5);
      sag(
        offen && zu,
        offen && zu
          ? `Durchlass ${name} frei`
          : offen
            ? `Die Bande ${name} hat eine Lücke zu viel oder ist zu niedrig.`
            : `Der Durchlass ${name} ist versperrt oder sitzt nicht in der Mitte.`,
      );
    }
    const seite = [1.5, 58.5].every(x => reihe(3, 57, y => an(x, y)).every(h => h > 5.5));
    sag(
      seite,
      seite
        ? "Banden links und rechts geschlossen"
        : "Links oder rechts fehlt die Bande. Da rollt die Murmel hinaus.",
    );
    const loch = H.some(h => h < -5);
    sag(!loch, loch ? "In der Platte ist ein Loch. Die Murmel fällt durch." : "keine Löcher in der Platte");
    const hoch = m[2] <= 24.05;
    sag(
      hoch,
      hoch ? `${komma(m[2])} mm hoch` : `Mit ${komma(m[2])} mm ist dein Teil zu hoch. Erlaubt sind 24 mm.`,
    );
    return A;
  },
};

/* ---------- Testlauf: Rollt die Murmel über dein Bahnteil? ---------- */
SPIELKASTEN("f42", "testlauf", {
  titel: "Testlauf",
  bau(el, d, gut, k) {
    const { komma, dateifeld } = W42;
    const r = BAHNTEIL.MURMEL / 2;
    let [T, F, lauf] = [null, null, 0];
    el.innerHTML = `<div class="f42-zwei lauf"><div class="f42-links"><div class="bahn"></div></div><div class="f42-rechts"><div class="datei"></div><div class="f42-knoepfe"><button type="button" class="hell beispiel">Beispiel ansehen</button></div><label class="f42-neigung"><span>Neigung</span><input type="range" min="5" max="20" value="${d.neigung || 10}"><output></output></label><div class="f42-knoepfe"><button type="button" class="weiter los" disabled>Murmel los!</button></div><ol class="f42-laeufe"></ol></div></div><div class="f42-ergebnis" role="status" hidden></div>`;
    const q = s => el.querySelector(s);
    const f = FENSTER(q(".bahn"), {
      plan: d.rohling,
      fest: true,
      knoepfe: false,
      wuerfel: false,
      blick: { dreh: 0, kipp: 62 },
      schatten: false,
      raum: [
        [0, 60],
        [0, 60],
        [0, 12],
      ],
      name: "Dein Bahnteil von schräg oben",
    });
    const cv = document.createElement("canvas");
    cv.className = "murmel";
    f.canvas.parentElement.append(cv);
    const neig = q(".f42-neigung input");
    const zeigN = () => (q(".f42-neigung output").textContent = `${neig.value}°`);
    neig.oninput = zeigN;
    zeigN();
    const melde = (art, t) => {
      const m = q(".f42-ergebnis");
      m.hidden = false;
      m.className = "f42-ergebnis " + art;
      m.innerHTML = t;
      k.passt();
    };
    function nimm(m, eigenes) {
      lauf++;
      const A = BAHNTEIL.pruefe(m.flaechen);
      const g = BAUEN.grenzen(m);
      F = m.flaechen;
      f.zeig({ plan: null, modell: m, raum: [g[0], g[1], [g[2][0], g[2][0] + 12]] });
      male(null);
      q(".f42-laeufe").innerHTML = "";
      T = null;
      const ok = A.every(x => x.ok);
      q(".los").disabled = !ok;
      if (!ok)
        return melde(
          "nein",
          `<b>Dieses Teil passt noch nicht in die Bahn.</b> ${W42.offen(A)}${W42.punkte(A)}`,
        );
      T = { ...BAHNTEIL.karte(F), eigenes };
      // Hindernisse: Nur Felder am Rand eines Hindernisses können die Murmel berühren
      const { H, n } = T;
      const W = [];
      const s = 60 / n;
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const h = H[y * n + x];
          if (h < 0.35) continue;
          const am = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ].some(([a, b]) => {
            const [u, v] = [x + a, y + b];
            return u < 0 || v < 0 || u >= n || v >= n || H[v * n + u] < h - 0.3;
          });
          if (am) W.push([(x + 0.5) * s, (y + 0.5) * s, h >= r ? r : Math.sqrt(r * r - (r - h) ** 2)]);
        }
      T.W = W;
      melde(
        "",
        `<b>${eigenes ? "Dein Teil passt in die Bahn." : "Das ist nur ein Beispiel."}</b> Lass die Murmel rollen.`,
      );
    }
    // Ein Lauf: Weg der Murmel im Voraus ausrechnen, danach in Zeitlupe zeigen
    function rechne(start, grad) {
      const { W, H, n } = T;
      const a = 9810 * Math.sin((grad * Math.PI) / 180) * (5 / 7);
      const dt = 1 / 2000;
      let [x, y, vx, vy] = [start, 60, 0, -90];
      const weg = [];
      let ruhe = 0;
      for (let i = 0; i < 2000 * 8; i++) {
        vy -= a * dt;
        const v = Math.hypot(vx, vy);
        // Rollwiderstand
        const b = Math.max(0, 1 - (0.25 + 18 / (v + 20)) * dt);
        [vx, vy] = [vx * b, vy * b];
        [x, y] = [x + vx * dt, y + vy * dt];
        for (const [wx, wy, e] of W) {
          const [dx, dy] = [x - wx, y - wy];
          const l2 = dx * dx + dy * dy;
          if (l2 >= e * e || l2 < 1e-9) continue;
          const l = Math.sqrt(l2);
          const [nx, ny] = [dx / l, dy / l];
          [x, y] = [wx + nx * e, wy + ny * e];
          const s = vx * nx + vy * ny;
          if (s < 0) [vx, vy] = [vx - 1.38 * s * nx, vy - 1.38 * s * ny];
        }
        if (i % 8 == 0) weg.push([x, y]);
        if (y < -6) return { weg, t: i * dt, da: true };
        if (x < -4 || x > 64 || y > 72) return { weg, t: i * dt, raus: true };
        const feld = H[Math.floor((y / 60) * n) * n + Math.floor((x / 60) * n)];
        if (feld < -5) return { weg, t: i * dt, loch: true };
        ruhe = Math.hypot(vx, vy) < 3 ? ruhe + dt : 0;
        if (ruhe > 0.12) return { weg, t: i * dt, haengt: true };
      }
      return { weg, t: 8, haengt: true };
    }
    function male(p, spur = [], dreh = 0) {
      const [b, h] = [f.canvas.clientWidth, f.canvas.clientHeight];
      const e = Math.min(2, devicePixelRatio);
      if (cv.width != Math.round(b * e) || cv.height != Math.round(h * e))
        [cv.width, cv.height] = [Math.round(b * e), Math.round(h * e)];
      const x = cv.getContext("2d");
      x.setTransform(e, 0, 0, e, 0, 0);
      x.clearRect(0, 0, b, h);
      if (!p || !T) return;
      const wo = (u, v, z) => f.punkt([T.x0 + u, T.y0 + v, T.g[2][0] + T.boden + z]);
      x.beginPath();
      spur.forEach(([u, v], i) => {
        const [a, c] = wo(u, v, 0);
        i ? x.lineTo(a, c) : x.moveTo(a, c);
      });
      x.lineWidth = 3;
      x.lineJoin = x.lineCap = "round";
      x.setLineDash([2, 7]);
      x.strokeStyle = "#e06a00";
      x.stroke();
      x.setLineDash([]);
      const [a, c] = wo(p[0], p[1], r);
      const R = Math.abs(wo(p[0] + r, p[1], r)[0] - a);
      const [sa, sc] = wo(p[0] + 1.5, p[1] - 1, 0);
      x.beginPath();
      x.ellipse(sa, sc, R, R * 0.8, 0, 0, 7);
      x.fillStyle = "rgba(20,30,40,.28)";
      x.fill();
      x.save();
      x.beginPath();
      x.arc(a, c, R, 0, 7);
      x.fillStyle = "#a5140d";
      x.fill();
      x.clip();
      // Der helle Streifen läuft mit, so sieht man das Rollen
      x.translate(a, c);
      x.lineWidth = R * 0.34;
      x.strokeStyle = "#ffd21f";
      for (const w of [0, Math.PI]) {
        const y = Math.cos(dreh + w);
        if (Math.sin(dreh + w) < 0) continue;
        x.beginPath();
        x.ellipse(0, 0, R * 1.05, Math.abs(y) * R, 0, y > 0 ? 0 : Math.PI, y > 0 ? Math.PI : 2 * Math.PI);
        x.stroke();
      }
      x.restore();
      x.beginPath();
      x.arc(a, c, R, 0, 7);
      x.lineWidth = 2.6;
      x.strokeStyle = "#11181b";
      x.stroke();
      x.beginPath();
      x.ellipse(a - R * 0.35, c - R * 0.42, R * 0.24, R * 0.15, -0.6, 0, 7);
      x.fillStyle = "rgba(255,255,255,.9)";
      x.fill();
    }
    const spiele = (L, fertig) => {
      const id = ++lauf;
      const t0 = performance.now();
      const n = L.weg.length;
      // 250 Punkte je Sekunde, gezeigt wird mit einem Viertel der Geschwindigkeit
      const lang = k.ruhig() ? 60 : (n / 250) * 1000 * 4;
      let [dreh, vor] = [0, 0];
      (function bild() {
        if (id != lauf || !cv.isConnected) return;
        const i = Math.min(n - 1, Math.floor(((performance.now() - t0) / lang) * n));
        for (let j = vor; j < i; j++)
          dreh += Math.hypot(L.weg[j + 1][0] - L.weg[j][0], L.weg[j + 1][1] - L.weg[j][1]) / r;
        vor = i;
        male(L.weg[i], L.weg.slice(0, i + 1), dreh);
        if (i < n - 1) return requestAnimationFrame(bild);
        fertig();
      })();
    };
    q(".los").onclick = () => {
      if (!T) return;
      q(".los").disabled = true;
      q(".f42-laeufe").innerHTML = "";
      const E = [29.6, 28.3, 31.5].map(x => rechne(x, +neig.value));
      const dran = i => {
        if (i == 3) return aus(E);
        spiele(E[i], () => {
          const e = E[i];
          q(".f42-laeufe").insertAdjacentHTML(
            "beforeend",
            `<li class="${e.da ? "ok" : "nicht"}">${e.da ? `unten nach ${komma(e.t, 2)} s` : e.loch ? "fällt durch ein Loch" : e.raus ? "springt aus der Bahn" : "bleibt hängen"}</li>`,
          );
          k.passt();
          k.warte(450, () => dran(i + 1));
        });
      };
      dran(0);
    };
    function aus(E) {
      q(".los").disabled = false;
      const da = E.filter(e => e.da).length;
      if (da < 3)
        return melde(
          "nein",
          `<b>${da} von 3 Murmeln sind unten angekommen.</b> Schau, wo sie hängen bleibt. Eine Lücke muss breiter als 16 mm sein, am besten 18 mm oder mehr. Schräge Hindernisse bremsen weniger.`,
        );
      const zeit = E.reduce((s, e) => s + e.t, 0) / 3;
      if (!T.eigenes)
        return melde(
          "ja",
          `Das Beispiel klappt: im Schnitt ${komma(zeit, 2)} s. Jetzt kommt dein eigenes Teil dran.`,
        );
      melde(
        "ja",
        `<b>3 von 3!</b> Im Schnitt braucht die Murmel <b>${komma(zeit, 2)} s</b>. ${d.danach || "Dein Teil darf in die Bahn."}`,
      );
      gut();
    }
    dateifeld(
      q(".datei"),
      (m, name, fehler) => (fehler ? melde("nein", fehler) : nimm(m, true)),
      "Dein Bahnteil öffnen",
    );
    q(".beispiel").onclick = () => nimm(FENSTER.hol(d.beispiel), false);
    const da = d.ablage && W42ABLAGE.hol(d.ablage);
    if (da) nimm(da, true);
  },
});

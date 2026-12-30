/* Prüfungsmodus für Vektorwerkstatt und Pixelwerkstatt, zum Beispiel für einen Leistungsnachweis zur Bildbearbeitung.

   Startseite, Uhr, Fragen, Speichern und Abgeben macht js/pruefungen/leistungsnachweis.js, dort steht auch, wie eine
   Prüfungsdatei aussieht. Hier steht nur das Programm, die Aufgaben kommen aus einer Datei.

   Die Werkstätten sagen im Prüfungsmodus nicht, ob etwas richtig ist: keine Tipps, keine Haken. Die Schritte kann man
   sich selbst abhaken. Fremde Bilder lassen sich nicht öffnen. Gespeichert wird nach jeder Änderung.

   Zu den Fragen kommen zwei Arten von Aufgaben dazu:
     art: "pixel"    start: "foto" oder { b, h, ebenen: [{ name, bild: "foto", x, y }] }, bild ist ein Name aus bilder
     art: "vektor"   start: Vorlage (sonst ein leeres Blatt mit 800 mal 600), ziel: Name des Zielbildes
     bei beiden      schritte: [["Text", Punkte], …], nur, werkzeug, reiter, mal, stil, raster wie in den Inhalten
   Neben den Fragen darf stehen: bilder: [["stern", "Bild 1"], …] oder datei: [["Name", "foto.bmp"], …]
   Antwort: { v: Bild oder Zeichnung mit allen Ebenen, haken: [selbst abgehakt?] } */
const BILDPRUEFUNG = (() => {
  const { esc } = LEISTUNGSNACHWEIS;
  const PROGRAMM = { pixel: PIXEL, vektor: VEKTOR };
  const punkte = n => `${String(n).replace(".", ",")} ${n == 1 ? "Punkt" : "Punkte"}`;
  let bilder = {};
  const bild = n => bilder[n] || "";

  /* ---------- Antworten aus einer Datei: nur, was in ein Bild oder eine Zeichnung gehört ---------- */
  const zahlOk = (z, von = -1e5, bis = 1e5) => typeof z == "number" && z >= von && z <= bis;
  const PNG = /^data:image\/png;base64,[\w+/=]+$/;

  const ebeneOk = e => !!e && PNG.test(e.bild) && zahlOk(e.x) && zahlOk(e.y) && zahlOk(e.deck, 0, 1);
  function pixelOk(v) {
    if (!v || !zahlOk(v.b, 1, 4000) || !zahlOk(v.h, 1, 4000) || !Array.isArray(v.ebenen)) return null;
    if (!v.ebenen.length || v.ebenen.length > 40 || !v.ebenen.every(ebeneOk)) return null;
    return {
      b: Math.round(v.b),
      h: Math.round(v.h),
      akt: v.ebenen[v.akt] ? v.akt : -1,
      ebenen: v.ebenen.map(e => ({
        name: String(e.name || "Ebene").slice(0, 40),
        x: e.x,
        y: e.y,
        deck: e.deck,
        sicht: e.sicht !== false,
        modus: /^[a-z-]{3,20}$/.test(e.modus) ? e.modus : "source-over",
        bild: e.bild,
      })),
    };
  }

  const FORMEN = ["rechteck", "ellipse", "stern", "text", "pfad", "gruppe"];
  const farbe = f => (/^#[0-9a-f]{6}$/i.test(f) ? f.toLowerCase() : null);
  const knoten = k =>
    !!k &&
    zahlOk(k.x) &&
    zahlOk(k.y) &&
    [k.a, k.e].every(h => !h || (Array.isArray(h) && h.every(z => zahlOk(z))));
  // Zahlen und Ja/Nein bleiben, Texte nur dort, wo sie hingehören
  function objekt(o, tief = 0) {
    if (!o || !FORMEN.includes(o.art) || tief > 12) return null;
    const n = { art: o.art };
    for (const [k, w] of Object.entries(o)) if (typeof w == "boolean" || zahlOk(w)) n[k] = w;
    n.fuell = farbe(o.fuell);
    n.rand = farbe(o.rand);
    if (o.art == "text")
      Object.assign(n, { text: String(o.text || "").slice(0, 200), schrift: String(o.schrift) });
    if (o.art == "pfad") {
      if (!Array.isArray(o.T) || !o.T.every(t => Array.isArray(t?.k) && t.k.every(knoten))) return null;
      n.T = o.T;
    }
    if (o.art == "gruppe") {
      if (!Array.isArray(o.o)) return null;
      n.o = o.o.map(x => objekt(x, tief + 1)).filter(Boolean);
    }
    return n;
  }
  function vektorOk(v) {
    if (!v || !zahlOk(v.b, 1, 5000) || !zahlOk(v.h, 1, 5000) || !Array.isArray(v.ebenen)) return null;
    if (!v.ebenen.length || !v.ebenen.every(e => Array.isArray(e?.o))) return null;
    return {
      b: v.b,
      h: v.h,
      ebenen: v.ebenen.slice(0, 40).map(e => ({
        name: String(e.name || "Ebene").slice(0, 40),
        sichtbar: e.sichtbar !== false,
        zu: !!e.zu,
        deck: zahlOk(e.deck, 0, 1) ? e.deck : 1,
        o: e.o.map(o => objekt(o)).filter(Boolean),
      })),
    };
  }

  /* ---------- Bilder zeigen ---------- */
  function startVon(s) {
    if (s.art == "vektor") return s.start || { b: 800, h: 600 };
    if (typeof s.start == "string") return { bild: bild(s.start) };
    return { ...s.start, ebenen: s.start.ebenen.map(e => ({ ...e, bild: bild(e.bild) })) };
  }
  // Das fertige Bild zu einer Antwort, ohne Antwort das Startbild
  const leinwand = (s, v) =>
    s.art == "vektor"
      ? VEKTOR.leinwand(VEKTOR.einlesen(v || startVon(s)), 800, { weiss: true })
      : PIXEL.zusammen(v || startVon(s));

  async function zeigBild(platz, s, v) {
    const c = await leinwand(s, v);
    platz.querySelector("canvas")?.remove();
    platz.prepend(c);
  }

  /* ---------- Eine Aufgabe in der Werkstatt ---------- */
  const wartend = new Map(); // ort: Funktion, die das offene Bild gleich sichert
  let zeitJetzt = ["", false];

  const zeichne = (el, s, { ort, nr, antwort, geaendert, fest }) => {
    let v = antwort?.v || null;
    if (fest) {
      el.innerHTML = '<div class="bi-fest"></div>';
      zeigBild(el.firstChild, s, v);
      return;
    }
    const haken = s.schritte.map((_, i) => !!antwort?.haken?.[i]);
    const name = s.art == "vektor" ? "Vektorwerkstatt" : "Pixelwerkstatt";
    el.innerHTML = `<div class="bi-blatt"><div class="bi-text"><p class="bp-text">${s.text}</p><ol>${s.schritte.map(([t, p]) => `<li><span>${t}</span><i>${punkte(p)}</i></li>`).join("")}</ol><button type="button" class="bp-k haupt">${name} öffnen</button></div><div class="bi-bilder${s.ziel ? " mit" : ""}"><figure class="bi-eigen"><figcaption></figcaption></figure>${s.ziel ? `<figure><img src="${esc(bild(s.ziel))}" alt="So soll das Ziel aussehen"><figcaption>Ziel</figcaption></figure>` : ""}</div></div>`;
    const eigen = el.querySelector(".bi-eigen");
    const text = el.querySelector(".bi-eigen figcaption");
    const zeig = () => {
      text.textContent = v
        ? "So sieht dein Bild gerade aus"
        : s.art == "vektor"
          ? "Dein Blatt ist noch leer"
          : "Das Startbild";
      return zeigBild(eigen, s, v);
    };
    const melde = () => geaendert(v ? { v, haken: [...haken] } : null);
    let uhr = 0;
    const sichere = () => {
      if (!wartend.delete(ort)) return;
      clearTimeout(uhr);
      v = PROGRAMM[s.art].alsVorlage();
      melde();
    };
    const knopf = el.querySelector(".bp-k");
    knopf.onclick = async () => {
      knopf.disabled = true;
      const start = startVon(s);
      if (v && !WERKSTATT.dateien[ort])
        WERKSTATT.dateien[ort] = { staende: {}, inhalt: await PROGRAMM[s.art].neu(v), name };
      await WERKSTATT.oeffne({
        art: s.art,
        schluessel: ort,
        start,
        nur: s.nur,
        werkzeug: s.werkzeug,
        reiter: s.reiter,
        mal: s.mal,
        stil: s.stil,
        raster: s.raster,
        zielbild: s.ziel && bild(s.ziel),
        weg: "Zurück zur Prüfung",
        geaendert() {
          wartend.set(ort, sichere);
          clearTimeout(uhr);
          uhr = setTimeout(sichere, 1200);
        },
        pruefung: {
          nr,
          schritte: s.schritte.map(([t]) => t),
          haken,
          speichern: () => PRUEFUNG.speichere(),
          uhr: () => zeigZeit(...zeitJetzt),
          leer() {
            wartend.delete(ort);
            clearTimeout(uhr);
            v = null;
            geaendert(null);
          },
        },
        zu() {
          sichere();
          if (v) melde(); // auch die Haken
          zeig();
        },
      });
      knopf.disabled = false;
    };
    zeig();
  };

  // Die Uhr der Prüfung steht auch unten in der Werkstatt
  function zeigZeit(t, knapp) {
    zeitJetzt = [t, knapp];
    const z = document.querySelector(".ws-auftrag .pl-zeit");
    if (!z) return;
    if (z.textContent != t) z.textContent = t;
    z.classList.toggle("knapp", knapp);
  }

  const art = ok => ({
    zeichne,
    ok(s, a) {
      const v = ok(a?.v);
      return v ? { v, haken: s.schritte.map((_, i) => !!a.haken?.[i]) } : null;
    },
    fertig: (s, a) => !!a?.v,
  });

  const PRUEFUNG = LEISTUNGSNACHWEIS.neu({
    art: "Bildprüfung",
    merk: "bildpruefung",
    roh: ["start", "nur", "mal", "stil", "datei"],
    arten: { pixel: art(pixelOk), vektor: art(vektorOk) },
    beilagen: {
      bilder: [
        "bi-paar",
        (el, g) =>
          (el.innerHTML = g.bilder
            .map(
              ([n, t]) =>
                `<figure><img src="${esc(bild(n))}" alt="${esc(t)}"><figcaption>${esc(t)}</figcaption></figure>`,
            )
            .join("")),
      ],
      datei: [
        "bi-datei",
        (el, g) =>
          (el.innerHTML = `<h3>Eigenschaften</h3><dl>${g.datei.map(([n, t]) => `<div><dt>${esc(n)}</dt><dd>${esc(t)}</dd></div>`).join("")}</dl>`),
      ],
    },
    vorher(x, B) {
      bilder = B;
      for (const k of Object.keys(WERKSTATT.dateien))
        if (k.startsWith("pruefung-")) delete WERKSTATT.dateien[k];
      wartend.clear();
    },
    warte: () => [...wartend.values()].forEach(f => f()),
    melde: (t, lang) => WERKSTATT.melde(t, lang),
    zeit: zeigZeit,
  });

  return {
    ...PRUEFUNG,
    leinwand,
    startVon,
    setzeBilder(B) {
      PRUEFUNG.setzeBilder(B);
      bilder = B;
    },
  };
})();

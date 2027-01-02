/* Keyframe-Studio: Vektoranimation mit Schlüsselbildern. Zeit wählen, Objekt ziehen, fertig: Das Studio setzt an dieser Stelle von
   selbst ein Schlüsselbild und rechnet alle Bilder dazwischen. Das Rechnen steht in tween.js, die Puppen in puppen.js.

   daten: {
     werk: "intro"       unter diesem Namen merkt sich die Seite die Animation (TRICKSTAND.werke). Ohne Namen gilt sie nur hier
     start: { … }        Werk am Anfang, Aufbau siehe tween.js. Bei Schlüsselbildern genügt, was vom Üblichen abweicht
     neu: [...]          was man hinzufügen darf: "formen", "text", "figur", "bild". Ohne Angabe alles, [] nichts
     grund: true         Kulisse wählen
     zuege: [...]        nur diese Übergänge anbieten, siehe ZUEGE in tween.js
     fest: ["Ball"]      diese Ebenen kann man nicht löschen
     ausgabe: false      ohne Speichern
     still: true         Dateien nicht herunterladen (für Tests)
   }
   Zustand w: werk, t (Zeit), wahl (Nummer der Ebene), E(name) Ebene nach Name oder Nummer, K(name) ihre Schlüsselbilder,
              wert(name, t), gespielt, fertig { svg, gif, film, datei } */
{
  const { B, H, ZUEGE, FORMEN } = TWEEN;
  const { symbol } = FILM;
  const knopf = (tat, sym, text, art = "") =>
    `<button type="button" data-tat="${tat}"${art ? ` class="${art}"` : ""}>${sym ? symbol(sym) : ""}<span>${text}</span></button>`;
  const FARBEN = ["#e2432f", "#f0a01c", "#ffd21f", "#3aa01e", "#1d7ca1", "#6a4fc4", "#ef8fb0", "#8a5a33", "#ffffff", "#11181b"]; // prettier-ignore
  const SCHRITT = 0.1;
  const rund = t => +(Math.round(t / SCHRITT) * SCHRITT).toFixed(2);
  const esc = t => TRICK.esc(t);

  // Kleines Bild der Kurve: Zeit nach rechts, Weg nach oben
  const kurve = z =>
    `<svg viewBox="-3 -9 46 52" aria-hidden="true"><path d="M0 40H40M0 40V0" class="achse"/><path d="M${Array.from({ length: 25 }, (_, i) => `${((i / 24) * 40).toFixed(1)} ${(40 - TWEEN.zug(z, i / 24) * 40).toFixed(1)}`).join("L")}"/></svg>`;
  const formbild = f => `<svg viewBox="-70 -70 140 140" aria-hidden="true"><path d="${FORMEN[f][1]}"/></svg>`;

  // Kasten um eine Ebene, in ihren eigenen Koordinaten
  function kasten(E, k) {
    if (E.art == "bild") return [-E.b / 2, -E.h / 2, E.b / 2, E.h / 2];
    if (E.art == "figur") return E.f == "strich" ? [-45, -110, 45, 98] : [-62, -122, 62, 96];
    let [a, b, c, d] = [1e9, 1e9, -1e9, -1e9];
    for (const q of TWEEN.teile(E, k))
      for (const z of q.p)
        for (let i = 1; i < z.length; i += 2) {
          a = Math.min(a, z[i]);
          b = Math.min(b, z[i + 1]);
          c = Math.max(c, z[i]);
          d = Math.max(d, z[i + 1]);
        }
    return a > c ? [-40, -40, 40, 40] : [a, b, c, d];
  }
  const { werk: voll, textpfad } = TWEEN;

  /* ---------- Fremde Dateien: nur übernehmen, was in ein Werk gehört ---------- */
  const zahl = (x, a, b, sonst) => (Number.isFinite(+x) ? Math.max(a, Math.min(b, +x)) : sonst);
  const farbe = (c, sonst = "#e2432f") => (/^#[0-9a-f]{6}$/i.test(c) ? c : sonst);
  function sauber(q) {
    const V = TWEEN.werk({
      dauer: zahl(q?.dauer, 0.5, 30, 3),
      fps: 25,
      grund: Object.hasOwn(TWEEN.kulissen, q?.grund) ? q.grund : "weiss",
    });
    const pose = p => Object.fromEntries(Object.entries(p && typeof p == "object" ? p : {}).filter(([k]) => /^[a-zA-Z]{1,5}$/.test(k)).map(([k, v]) => [k, Array.isArray(v) ? v.slice(0, 3).map(x => zahl(x, -3600, 3600, 0)) : zahl(v, -360, 360, 0)])); // prettier-ignore
    V.ebenen = (Array.isArray(q?.ebenen) ? q.ebenen : []).slice(0, 20).map((E, i) => {
      const art = ["form", "text", "figur", "bild"].includes(E?.art) ? E.art : "form";
      const e = { id: i + 1, n: String(E?.n || "Objekt").slice(0, 24), art };
      if (E.u === false) e.u = false;
      if (E.aus) e.aus = true;
      if (art == "text") {
        e.text = String(E.text || "Text").slice(0, 40);
        e.schrift = Object.hasOwn(TWEEN.schriften, E.schrift) ? E.schrift : "poppins";
        e.pfad = textpfad(e.text, e.schrift);
      }
      if (art == "figur") {
        e.f = Object.hasOwn(TWEEN.puppen, E.f) ? E.f : "faultier";
        e.look = { dazu: (Array.isArray(E.look?.dazu) ? E.look.dazu : []).filter(n => TWEEN.puppen[e.f].kleider.includes(n)).slice(0, 5), ...(E.look?.wimpern ? { wimpern: 1 } : {}) }; // prettier-ignore
      }
      if (art == "bild") {
        if (!/^data:image\/(png|jpeg|svg\+xml)[;,]/.test(E.daten || "")) return null;
        Object.assign(e, { daten: E.daten, b: zahl(E.b, 4, 960, 200), h: zahl(E.h, 4, 960, 200) });
      }
      e.keys = (Array.isArray(E.keys) ? E.keys : []).slice(0, 120).map(k => ({
        t: zahl(k?.t, 0, V.dauer, 0),
        x: zahl(k?.x, -2000, 3000, 480),
        y: zahl(k?.y, -2000, 3000, 270),
        b: zahl(k?.b, -20, 20, 1),
        h: zahl(k?.h, -20, 20, 1),
        w: zahl(k?.w, -7200, 7200, 0),
        d: zahl(k?.d, 0, 1, 1),
        c: farbe(k?.c),
        form: Object.hasOwn(FORMEN, k?.form) ? k.form : "kreis",
        z: Object.hasOwn(ZUEGE, k?.z) ? k.z : "gleich",
        ...(Array.isArray(k?.g) ? { g: [zahl(k.g[0], -2000, 2000, 0), zahl(k.g[1], -2000, 2000, 0)] } : {}),
        ...(art == "figur" ? { pose: pose(k?.pose) } : {}),
      })); // prettier-ignore
      e.keys.sort((a, b) => a.t - b.t);
      if (!e.keys.length) e.keys.push(TWEEN.neu({}));
      return e;
    }).filter(Boolean); // prettier-ignore
    return V;
  }
  TRICK.werk = { voll, sauber, textpfad, kasten };

  function bau(raum, d, W) {
    const V = (d.werk && TRICKSTAND.werke[d.werk]) || voll(d.start);
    if (d.werk) {
      TRICKSTAND.werke[d.werk] = V;
      raum.addEventListener(
        "click",
        e => {
          if (!e.target.closest(".ki-vorn")) return;
          if (V.ebenen.length && !confirm("Diese Animation wirklich löschen und neu anfangen?")) return e.stopPropagation(); // prettier-ignore
          delete TRICKSTAND.werke[d.werk];
        },
        true,
      );
    }
    const darf = d.neu || ["formen", "text", "figur", "bild"];
    const w = { werk: V, t: 0, wahl: 0, key: -1, gespielt: 0, fertig: {}, schleife: true, geister: false, fest: false, kopie: null }; // prettier-ignore
    w.E = n => V.ebenen.find(E => E.n == n || E.id == n);
    w.K = n => w.E(n)?.keys || [];
    w.wert = (n, t) => (w.E(n) ? TWEEN.wert(w.E(n), t) : null);

    raum.innerHTML = `${W.kopf(
      `<div class="ky-dazu">${darf.length ? knopf("dazu", "", "+ Objekt", "ki-haupt") : ""}<div class="ky-menue" hidden></div></div>${
        d.grund === false
          ? ""
          : `<label class="ky-grund" title="Kulisse"><span>Kulisse</span> <select data-e="grund" aria-label="Kulisse">${Object.entries(
              TWEEN.kulissen,
            )
              .map(([k, x]) => `<option value="${k}">${x.n}</option>`)
              .join("")}</select></label>`
      }<label class="ky-dauer">Länge <input type="number" data-e="dauer" min="1" max="20" step="0.5"> s</label><button type="button" class="ky-geister" data-tat="geister" aria-pressed="false" title="Zwiebelhaut: zeigt, wo das Objekt vorher und nachher ist" aria-label="Zwiebelhaut"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4A8 8 0 1 0 8 20A8 8 0 1 0 8 4ZM8 6.500A5.500 5.500 0 1 1 8 17.500A5.500 5.500 0 1 1 8 6.500Z" opacity=".45"/><path d="M15 4A8 8 0 1 0 15 20A8 8 0 1 0 15 4Z"/></svg><span>Zwiebelhaut</span></button>${d.ausgabe === false ? "" : `<div class="ky-dazu">${knopf("raus", "laden", "Speichern")}<div class="ky-menue ky-raus" hidden></div></div>`}<span class="sm-rueck">${knopf("undo", "zurueck", "")}${knopf("redo", "vorwaerts", "")}${TRICK.gleichgross}</span>`,
    )}<div class="ky"><div class="ky-platz"><svg class="ky-buehne" viewBox="0 0 ${B} ${H}" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="Bühne"><defs></defs><g class="ky-bild"></g><g class="ky-spur"></g><g class="ky-griffe"></g></svg></div><div class="ky-werk"></div>
      <div class="ky-zeit"><div class="ky-oben">${knopf("spiel", "spiel", "Abspielen", "ki-haupt")}${TRICK.schleife}<output class="ky-uhr"></output><span class="ki-luft"></span>${knopf("setzen", "", "◆ Schlüsselbild hier")}${knopf("weg", "", "◆ löschen")}</div><div class="ky-zeilen"></div></div></div>`;
    const q = x => raum.querySelector(x);
    const [bild, spur, griffe, buehne, zeilen, feld] = [".ky-bild", ".ky-spur", ".ky-griffe", ".ky-buehne", ".ky-zeilen", ".ky-werk"].map(q); // prettier-ignore
    TRICK.voll(raum, W);
    // Damit Meldungen nur über der Bühne stehen, siehe trick.css
    new ResizeObserver(() => W.el.style.setProperty("--werk", feld.offsetWidth + "px")).observe(feld);

    /* ---------- Ändern und Rückgängig ---------- */
    const zurueck = [];
    const vor = [];
    const setze = t => {
      const N = JSON.parse(t);
      for (const k of Object.keys(V)) delete V[k];
      Object.assign(V, N);
      if (!w.E(w.wahl)) w.wahl = 0;
      w.t = Math.min(w.t, V.dauer);
      alles();
    };
    let [letzte, wann] = ["", 0];
    const merkStand = (art = "") => {
      const t = Date.now();
      if (!art || art != letzte || t - wann > 1500) {
        zurueck.push(JSON.stringify(V));
        if (zurueck.length > 80) zurueck.shift();
      }
      [letzte, wann] = [art, t];
      vor.length = 0;
    };
    const aendere = (f, art) => {
      merkStand(art);
      f(V);
      alles();
      TRICKSTAND.merken();
    };
    w.aendere = aendere;
    const gewaehlt = () => w.E(w.wahl);
    const nah = (E, t = w.t) => E.keys.findIndex(k => Math.abs(k.t - t) < SCHRITT / 2);

    /* Eine Eigenschaft zur eingestellten Zeit ändern. Gibt es dort noch kein Schlüsselbild, entsteht eines */
    function hierher(E, o, t = w.t) {
      let i = nah(E, t);
      if (i < 0) i = neuerKey(E, t);
      Object.assign(E.keys[i], o);
      w.key = i;
      return E.keys[i];
    }
    function neuerKey(E, t) {
      const [j, u] = TWEEN.wo(E, t);
      const k = TWEEN.wert(E, t);
      const p = E.keys[j];
      if (Array.isArray(k.form)) k.form = k.form[2] > 0.5 ? k.form[1] : k.form[0];
      k.t = rund(t);
      delete k.g;
      k.z = p.z;
      // Ein Bogen wird in zwei kleinere Bögen geteilt, der Weg bleibt derselbe
      if (p.g && u) {
        const e = TWEEN.zug(p.z, u);
        k.g = p.g.map(x => x * (1 - e) ** 2);
        p.g = p.g.map(x => x * e * e);
      }
      if (k.pose) k.pose = TRICK.kopie(k.pose);
      E.keys.push(k);
      E.keys.sort((a, b) => a.t - b.t);
      return E.keys.indexOf(k);
    }
    w.hierher = hierher;

    /* ---------- Zeichnen ---------- */
    const punkte = (E, k) => {
      const [a, b, c, e] = kasten(E, k);
      const m = TWEEN.lage(k.x, k.y, k.w, k.b, k.h);
      const P = (x, y) => TWEEN.punkt(m, x, y);
      return { ecken: [P(a, b), P(c, b), P(c, e), P(a, e)], oben: P((a + c) / 2, b), rechts: P(c, (b + e) / 2), eck: P(c, e), dreh: P((a + c) / 2, b), m, kasten: [a, b, c, e] }; // prettier-ignore
    };
    // Ein Punkt der Bühne in den Maßen des Objekts
    const innen = (m, x, y) => {
      const det = m[0] * m[3] - m[1] * m[2] || 1;
      const [u, v] = [x - m[4], y - m[5]];
      return [(m[3] * u - m[2] * v) / det, (m[0] * v - m[1] * u) / det];
    };
    const teilSvg = L => (L.bild ? `<g data-e="${L.id}" opacity="${L.d}" transform="matrix(${L.m.map(x => x.toFixed(3)).join(" ")})"><use href="#kyb${L.id}"/></g>` : TWEEN.gruppe(L)); // prettier-ignore
    const ring = (x, y, art, dazu = "", r = 11) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" data-griff="${art}" class="${dazu}"/>`; // prettier-ignore
    function male() {
      const E = gewaehlt();
      let x = "";
      if (w.geister && E && !P) {
        const grund = TWEEN.liste(V, w.t, { nur: [] }).map(teilSvg).join("");
        const s = V.dauer / Math.max(8, Math.min(20, V.dauer * 5));
        for (let t = 0; t <= V.dauer + 0.001; t += s)
          if (Math.abs(t - w.t) > s / 3) x += `<g opacity="${(0.34 - Math.min(0.24, Math.abs(t - w.t) * 0.12)).toFixed(2)}" pointer-events="none">${teilSvg(TWEEN.eintrag(E, TWEEN.wert(E, t)))}</g>`; // prettier-ignore
        x = grund + x + TWEEN.liste(V, w.t, { ohneGrund: true }).map(teilSvg).join("");
      } else x = TWEEN.liste(V, w.t).map(teilSvg).join("");
      bild.innerHTML = x;
      if (P || !E) return (spur.innerHTML = griffe.innerHTML = "");
      const k = TWEEN.wert(E, w.t);
      const Q = punkte(E, k);
      // Liegt das Objekt über diesem Punkt? Dort soll man das Objekt fassen und nichts, was zum Weg gehört
      const verdeckt = (px, py, rand) => {
        const [x, y] = innen(Q.m, px, py);
        const [l, o, r, u] = Q.kasten;
        return x > l - rand / k.b && x < r + rand / k.b && y > o - rand / k.h && y < u + rand / k.h;
      };
      // Der Weg: eine Linie, dazu für jede Zwölftelsekunde ein Punkt. Enge Punkte heißen langsam
      let weg = "";
      if (E.keys.length > 1) {
        const [a, b] = [E.keys[0].t, E.keys[E.keys.length - 1].t];
        const n = Math.max(2, Math.round((b - a) * 50));
        const L = Array.from({ length: n + 1 }, (_, i) => TWEEN.wert(E, a + ((b - a) * i) / n));
        if (Math.max(...L.map(k => Math.hypot(k.x - L[0].x, k.y - L[0].y))) > 4) {
          weg = `<path d="M${L.map(k => `${k.x.toFixed(1)} ${k.y.toFixed(1)}`).join("L")}"/>`;
          for (let t = a; t <= b + 0.001; t += 1 / 12) {
            const k = TWEEN.wert(E, t);
            weg += `<circle cx="${k.x.toFixed(1)}" cy="${k.y.toFixed(1)}" r="3.4"/>`;
          }
          weg += E.keys.map((k, i) => `<path class="raute${i == w.key ? " an" : ""}"${verdeckt(k.x, k.y, 6) ? "" : ` data-raute="${i}"`} d="M${k.x} ${k.y - 9}l9 9l-9 9l-9 -9z"/>`).join(""); // prettier-ignore
        }
      }
      spur.innerHTML = weg;
      const [ox, oy] = Q.oben;
      const l = Math.hypot(ox - k.x, oy - k.y) || 1;
      const dr = [ox + ((ox - k.x) / l) * 34, oy + ((oy - k.y) / l) * 34];
      let g = `<path class="rahmen" d="M${Q.ecken.map(p => p.map(z => z.toFixed(1)).join(" ")).join("L")}Z"/><path class="rahmen" d="M${ox} ${oy}L${dr}"/>${ring(...dr, "dreh", "dreh")}${ring(...Q.oben, "hoch", "", 9)}${ring(...Q.rechts, "breit", "", 9)}${ring(...Q.eck, "gross", "gross")}`;
      if (E.art == "figur") {
        const G = TWEEN.griffe(E.f, k.pose);
        g += Object.entries(G).map(([n, p]) => ring(...TWEEN.punkt(Q.m, ...p), "glied:" + n, "glied", 12)).join(""); // prettier-ignore
      }
      const [i] = TWEEN.wo(E, w.t);
      const [p, n] = [E.keys[i], E.keys[i + 1]];
      if (n && p.z != "halt" && Math.hypot(n.x - p.x, n.y - p.y) > 30) {
        // Der Griff, der den Weg verbiegt
        const b = [(p.x + n.x) / 2 + (p.g?.[0] || 0), (p.y + n.y) / 2 + (p.g?.[1] || 0)];
        if (!verdeckt(...b, 16)) g += ring(...b, "bogen:" + i, "bogen", 10);
      }
      griffe.innerHTML = g;
    }

    /* ---------- Zeitleiste ---------- */
    const pro = t => ((t / V.dauer) * 100).toFixed(3) + "%";
    function leiste() {
      const s = V.dauer > 10 ? 1 : 0.5;
      const zeilenHtml = [...V.ebenen].reverse().map(E => { // vorn liegt oben, wie bei Ebenen üblich
        const K = E.keys;
        const stuecke = K.slice(0, -1).map((k, i) => `<i class="z-${k.z}" data-stueck="${i}" style="left:${pro(k.t)};width:${pro(K[i + 1].t - k.t)}" title="${ZUEGE[k.z][0]}"></i>`).join(""); // prettier-ignore
        return `<div class="ky-zeile${E.id == w.wahl ? " an" : ""}${E.aus ? " aus" : ""}" data-zeile="${E.id}"><button type="button" class="ky-name" data-name="${E.id}"><span>${esc(E.n)}</span></button><div class="ky-bahn">${stuecke}${K.map((k, i) => `<button type="button" class="ky-raute${E.id == w.wahl && i == w.key ? " an" : ""}" data-key="${E.id}.${i}" style="left:${pro(k.t)}" aria-label="Schlüsselbild von ${esc(E.n)} bei ${k.t.toLocaleString("de-DE")} Sekunden"></button>`).join("")}</div></div>`;
      }).join(""); // prettier-ignore
      const hoch = zeilen.scrollTop;
      zeilen.innerHTML = `<div class="ky-zeile ky-lineal"><span class="ky-name">Sekunden</span><div class="ky-bahn">${Array.from({ length: Math.floor(V.dauer / s) + 1 }, (_, i) => `<b style="left:${pro(i * s)}">${(i * s).toLocaleString("de-DE")}</b>`).join("")}</div></div>${zeilenHtml || '<p class="ky-nichts">Noch keine Objekte. Drück oben auf „+ Objekt“.</p>'}<div class="ky-zeiger"><div></div></div>`;
      zeilen.scrollTop = hoch;
      zeiger();
    }
    const zeiger = () => {
      zeilen.querySelector(".ky-zeiger").hidden = !V.ebenen.length;
      zeilen.querySelector(".ky-zeiger > div").style.left = pro(w.t);
      q(".ky-uhr").innerHTML =
        `<b>${w.t.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s</b> von ${V.dauer.toLocaleString("de-DE")} s`;
    };

    /* ---------- Rechte Spalte: das gewählte Objekt, auf drei Blättern ---------- */
    const regler = (e, name, a, b, s, x, wie) => `<label class="ky-regler"><span>${name}</span><input type="range" data-e="${e}" min="${a}" max="${b}" step="${s}" value="${x}"><output>${wie(x)}</output></label>`; // prettier-ignore
    const PROZENT = x => Math.round(x * 100) + "\u00a0%";
    const GRAD = x => Math.round(x) + "°";
    const ZUG = d.zuege || Object.keys(ZUEGE);
    const BLAETTER = { aussehen: "Aussehen", ...(ZUG.length > 1 && { zug: "Übergang" }), ebene: "Ebene" };
    w.blatt = "aussehen";
    const blatt = {
      aussehen: (E, k, f) => `${E.art == "bild" ? "" : `<div class="ky-farben">${FARBEN.map(c => `<button type="button" data-farbe="${c}" aria-pressed="${k.c == c}" aria-label="Farbe ${c}" style="--c:${c}"></button>`).join("")}<label title="Andere Farbe"><input type="color" data-e="c" value="${k.c}" aria-label="Andere Farbe"></label></div>`}
        ${E.art == "form" ? `<div class="ky-formen">${Object.keys(FORMEN).map(x => `<button type="button" data-form="${x}" aria-pressed="${f == x}" title="${FORMEN[x][0]}" aria-label="${FORMEN[x][0]}">${formbild(x)}</button>`).join("")}</div>` : ""}
        ${regler("b", "Breite", 0.1, 3, 0.01, k.b, PROZENT)}${regler("h", "Höhe", 0.1, 3, 0.01, k.h, PROZENT)}<label class="sm-hin"><input type="checkbox" data-e="fest"${w.fest ? " checked" : ""}> Volumen behalten</label>${regler("w", "Drehung", -360, 360, 1, k.w, GRAD)}${regler("d", "Deckkraft", 0, 1, 0.01, k.d, PROZENT)}
        ${E.art == "figur" && E.f == "faultier" ? regler("mund", "Laune", -1, 1, 0.05, k.pose?.mund ?? 0.8, PROZENT) + regler("zu", "Müde", 0, 1, 0.05, k.pose?.zu ?? 0.38, PROZENT) : ""}`, // prettier-ignore
      zug: (E, k, f, p, n) =>
        n
          ? `<p class="ky-sagt">Von ${p.t.toLocaleString("de-DE")} s bis ${n.t.toLocaleString("de-DE")} s:</p><div class="ky-zuege">${ZUG.map(z => `<button type="button" data-zug="${z}" aria-pressed="${p.z == z}">${kurve(z)}<span>${ZUEGE[z][0]}</span></button>`).join("")}</div>${p.g ? knopf("gerade", "", "Bogen gerade ziehen") : ""}` // prettier-ignore
          : `<p class="ky-sagt">${E.keys.length > 1 ? "Nach dem letzten Schlüsselbild gibt es keinen Übergang mehr. Klick unten auf einen blauen Balken." : "Ein Übergang braucht zwei Schlüsselbilder. Stell eine andere Zeit ein und zieh das Objekt."}</p>`, // prettier-ignore
      ebene: E => `<div class="sm-gruppe"><div class="sm-reihe">${knopf("hoeher", "", "nach vorn")}${knopf("tiefer", "", "nach hinten")}</div><div class="sm-reihe">${knopf("doppelt", "", "Verdoppeln")}${d.fest?.includes(E.n) ? "" : knopf("objektweg", "weg", "Löschen")}</div></div>`, // prettier-ignore
    };
    function spalte() {
      const E = gewaehlt();
      if (!E) {
        feld.innerHTML = `<p>${V.ebenen.length ? "Tippe auf ein Objekt. Dann kannst du es ziehen, drehen und färben." : "Die Bühne ist leer. Drück auf „+ Objekt“."}</p>`;
        feld.dataset.k = "";
        return;
      }
      const k = TWEEN.wert(E, w.t);
      const [i] = TWEEN.wo(E, w.t);
      const [p, n] = [E.keys[i], E.keys[i + 1]];
      const hier = nah(E);
      const f = Array.isArray(k.form) ? k.form[k.form[2] > 0.5 ? 1 : 0] : k.form;
      const marke = [w.blatt, E.id, hier, i, E.keys.length, p.z, p.t, n?.t, !!p.g, f, k.c, E.f, E.art, !!w.kopie].join("|"); // prettier-ignore
      const sagt = hier >= 0 ? `<b>◆ Schlüsselbild ${hier + 1}</b> bei ${E.keys[hier].t.toLocaleString("de-DE")} s` : `${n ? "Zwischenbild, gerechnet." : "Hier bleibt alles, wie es ist."} Ziehen macht ein Schlüsselbild daraus.`; // prettier-ignore
      if (feld.dataset.k == marke || w.schiebt) {
        // Nur die Zahlen ändern, damit ein Regler beim Ziehen nicht verschwindet
        if (w.schiebt) feld.querySelector(".ky-sagt").innerHTML = sagt;
        const W_ = { b: k.b, h: k.h, w: k.w, d: k.d, mund: k.pose?.mund ?? 0.8, zu: k.pose?.zu ?? 0.38 };
        feld.querySelectorAll(".ky-regler input").forEach(r => {
          if (document.activeElement != r) r.value = W_[r.dataset.e];
          r.nextElementSibling.textContent = (r.dataset.e == "w" ? GRAD : PROZENT)(W_[r.dataset.e]);
        });
        return;
      }
      feld.dataset.k = marke;
      const aktiv = feld.contains(document.activeElement) && document.activeElement.dataset.e;
      if (!BLAETTER[w.blatt]) w.blatt = "aussehen";
      feld.innerHTML = `<div class="ky-wer"><div><h4>${esc(E.n)}</h4><p class="ky-sagt">${sagt}</p></div><div class="sm-reihe ky-kopie">${knopf("nimm", "", "Kopieren")}${knopf("gib", "", "Einsetzen")}</div></div>
        <nav class="ky-blaetter" aria-label="Eigenschaften">${Object.entries(BLAETTER).map(([b, t]) => `<button type="button" data-blatt="${b}" aria-pressed="${w.blatt == b}">${t}</button>`).join("")}</nav><div class="ky-blatt">${blatt[w.blatt](E, k, f, p, n)}</div>`; // prettier-ignore
      const gib = feld.querySelector('[data-tat="gib"]');
      gib.disabled = !w.kopie;
      gib.title = "Setzt den kopierten Zustand zur eingestellten Zeit ein";
      feld.querySelector('[data-tat="nimm"]').title = "Merkt sich Ort, Größe, Farbe und Haltung";
      if (aktiv) feld.querySelector(`[data-e="${aktiv}"]`)?.focus({ preventScroll: true });
    }

    function alles() {
      // Geladene Bilder einmal ablegen, sonst wandern sie in jedem Bild neu durch den Browser
      q(".ky-buehne defs").innerHTML = V.ebenen.filter(E => E.art == "bild").map(E => `<image id="kyb${E.id}" href="${esc(E.daten)}" x="${-E.b / 2}" y="${-E.h / 2}" width="${E.b}" height="${E.h}"/>`).join(""); // prettier-ignore
      const E = gewaehlt();
      w.key = E ? nah(E) : -1;
      male();
      leiste();
      spalte();
      q('[data-e="dauer"]').value = V.dauer;
      if (q('[data-e="grund"]')) q('[data-e="grund"]').value = V.grund;
      q('[data-tat="undo"]').disabled = !zurueck.length;
      q('[data-tat="redo"]').disabled = !vor.length;
      q('[data-tat="setzen"]').disabled = !E || w.key >= 0;
      q('[data-tat="weg"]').disabled = !E || w.key < 0 || E.keys.length < 2;
      q('[data-tat="spiel"]').disabled = !V.ebenen.length;
      W.pruefe();
    }
    w.alles = alles;
    // Nur die Zeit hat sich geändert
    const zeitNeu = t => {
      w.t = Math.max(0, Math.min(V.dauer, t));
      const E = gewaehlt();
      w.key = E ? nah(E) : -1;
      male();
      zeiger();
      if (!P) {
        spalte();
        zeilen.querySelectorAll(".ky-raute").forEach(k => k.classList.toggle("an", k.dataset.key == `${w.wahl}.${w.key}`)); // prettier-ignore
        q('[data-tat="setzen"]').disabled = !E || w.key >= 0;
        q('[data-tat="weg"]').disabled = !E || w.key < 0 || E.keys.length < 2;
      }
    };
    w.zeit = zeitNeu;

    /* ---------- Abspielen ---------- */
    let P = null;
    const symSpiel = () => (q('[data-tat="spiel"]').innerHTML = `${symbol(P ? "pause" : "spiel")}<span>${P ? "Anhalten" : "Abspielen"}</span>`); // prettier-ignore
    const halt = () => {
      if (!P) return;
      P = null;
      symSpiel();
      zeitNeu(rund(w.t));
      alles();
    };
    w.halt = halt;
    w.spiele = () => {
      const ab = w.t >= V.dauer - 0.05 ? 0 : w.t;
      const p = (P = { t0: performance.now() - ab * 1000 });
      symSpiel();
      W.takt(() => {
        if (P != p) return false;
        let t = (performance.now() - p.t0) / 1000;
        if (t >= V.dauer) {
          w.gespielt++;
          W.pruefe();
          if (!w.schleife) {
            w.t = V.dauer;
            halt();
            return false;
          }
          p.t0 += V.dauer * 1000;
          t -= V.dauer;
          if (t > V.dauer) t = 0;
        }
        zeitNeu(t);
      });
    };
    FILM.wennWeg(raum, halt);

    /* ---------- Ziehen auf der Bühne ---------- */
    const ort = e => {
      const r = buehne.getBoundingClientRect();
      const k = Math.min(r.width / B, r.height / H);
      return [
        (e.clientX - r.left - (r.width - B * k) / 2) / k,
        (e.clientY - r.top - (r.height - H * k) / 2) / k,
      ];
    };
    let Z = null;
    FILM.ziehe(buehne, {
      ab(e) {
        halt();
        menuesZu();
        const griff = e.target.closest?.("[data-griff]")?.dataset.griff;
        const raute = e.target.closest?.("[data-raute]");
        if (raute) {
          zeitNeu(gewaehlt().keys[+raute.dataset.raute].t);
          alles();
          return false;
        }
        const id = griff ? w.wahl : +(e.target.closest?.("[data-e]")?.dataset.e || 0);
        if (!id) {
          w.wahl = 0;
          alles();
          return false;
        }
        if (id != w.wahl) {
          w.wahl = id;
          alles();
        }
        const E = gewaehlt();
        const k = TWEEN.wert(E, w.t);
        Z = { E, k, p: ort(e), art: griff || "ort", t: JSON.stringify(V), da: false, Q: punkte(E, k) };
      },
      zug(dx, dy, e) {
        if (!Z) return;
        const { E, k, art, Q } = Z;
        const [x, y] = ort(e);
        if (!Z.da) {
          if (Math.hypot(dx, dy) < 3) return;
          Z.da = true;
          zurueck.push(Z.t);
          vor.length = 0;
          letzte = "";
        }
        if (art == "ort") hierher(E, { x: Math.round(k.x + x - Z.p[0]), y: Math.round(k.y + y - Z.p[1]) });
        else if (art == "dreh") {
          const wi = (a, b) => (Math.atan2(a - k.x, k.y - b) * 180) / Math.PI;
          let d_ = wi(x, y) - wi(...Z.p);
          // Auch mehrere Umdrehungen am Stück zulassen
          if (Z.war != null) while (d_ - Z.war > 180) d_ -= 360;
          if (Z.war != null) while (d_ - Z.war < -180) d_ += 360;
          Z.war = d_;
          hierher(E, { w: Math.round(k.w + d_) });
        } else if (art == "gross") {
          const f = Math.hypot(x - k.x, y - k.y) / Math.max(5, Math.hypot(Z.p[0] - k.x, Z.p[1] - k.y));
          hierher(E, { b: grenze(k.b * f), h: grenze(k.h * f) });
        } else if (art == "hoch" || art == "breit") {
          // Weg des Fingers in den Achsen des Objekts
          const r = (k.w * Math.PI) / 180;
          const [a, b, c, u] = Q.kasten;
          const [qx, qy] = [x - Z.p[0], y - Z.p[1]];
          const lx = qx * Math.cos(r) + qy * Math.sin(r);
          const ly = -qx * Math.sin(r) + qy * Math.cos(r);
          if (art == "breit") {
            const nb = grenze(k.b + (lx * 2) / (c - a));
            hierher(E, { b: nb, ...(w.fest ? { h: grenze((k.b * k.h) / nb) } : {}) });
          } else {
            // Die untere Kante bleibt stehen, damit ein gestauchter Ball auf dem Boden liegen bleibt
            const nh = grenze(k.h - ly / (u - b));
            const s = (k.h - nh) * u;
            hierher(E, { h: nh, x: Math.round(k.x - Math.sin(r) * s), y: Math.round(k.y + Math.cos(r) * s), ...(w.fest ? { b: grenze((k.b * k.h) / nh) } : {}) }); // prettier-ignore
          }
        } else if (art.startsWith("glied:")) {
          const pose = TWEEN.greife(E.f, Z.pose || k.pose, art.slice(6), innen(Q.m, x, y));
          Z.pose = pose;
          hierher(E, { pose });
        } else if (art.startsWith("bogen:")) {
          const i = +art.slice(6);
          const [p, n] = [E.keys[i], E.keys[i + 1]];
          const g = [Math.round(x - (p.x + n.x) / 2), Math.round(y - (p.y + n.y) / 2)];
          if (Math.hypot(...g) < 12) delete p.g;
          else p.g = g;
        }
        alles();
      },
      ende() {
        if (Z?.da) TRICKSTAND.merken();
        Z = null;
        alles();
      },
    });
    const grenze = x => Math.max(0.05, Math.min(6, +x.toFixed(3)));

    /* ---------- Zeitleiste: Zeit wählen, Rauten schieben ---------- */
    let Y = null;
    FILM.ziehe(zeilen, {
      ab(e) {
        halt();
        menuesZu();
        // Auch ein Klick knapp neben das Ende zählt, sonst trifft man die letzte Sekunde kaum
        const bahn = e.target.closest(".ky-zeile")?.querySelector(".ky-bahn");
        const name = e.target.closest("[data-name]");
        if (name) {
          w.wahl = +name.dataset.name;
          alles();
          return false;
        }
        if (!bahn) return false;
        const r = bahn.getBoundingClientRect();
        const zeit = x => Math.max(0, Math.min(V.dauer, ((x - r.left) / r.width) * V.dauer));
        const raute = e.target.closest("[data-key]");
        const zeile = +(bahn.parentElement.dataset.zeile || 0);
        if (raute) {
          const [id, i] = raute.dataset.key.split(".").map(Number);
          w.wahl = id;
          const E = gewaehlt();
          Y = { zeit, E, k: E.keys[i], i, t: JSON.stringify(V), da: false };
          zeitNeu(E.keys[i].t);
          alles();
          return;
        }
        if (zeile && zeile != w.wahl) w.wahl = zeile;
        // Auf den blauen Balken geklickt: Rechts stehen die Übergänge
        if (e.target.closest("[data-stueck]") && BLAETTER.zug) w.blatt = "zug";
        Y = { zeit };
        zeitNeu(rund(zeit(e.clientX)));
        alles();
      },
      zug(dx, dy, e) {
        if (!Y) return;
        const t = rund(Y.zeit(e.clientX));
        if (Y.k) {
          if (!Y.da && Math.abs(dx) < 4) return;
          if (!Y.da) {
            zurueck.push(Y.t);
            vor.length = 0;
            letzte = "";
            Y.da = true;
          }
          const K = Y.E.keys;
          const i = K.indexOf(Y.k);
          const [a, b] = [i ? K[i - 1].t + SCHRITT : 0, i < K.length - 1 ? K[i + 1].t - SCHRITT : V.dauer];
          Y.k.t = rund(Math.max(a, Math.min(b, t)));
          zeitNeu(Y.k.t);
          leiste();
        } else zeitNeu(t);
      },
      ende() {
        if (Y?.da) TRICKSTAND.merken();
        Y = null;
        alles();
      },
    });

    /* ---------- Menüs ---------- */
    const menuesZu = () => raum.querySelectorAll(".ky-menue").forEach(m => (m.hidden = true));
    function menue(k, html) {
      const m = k.parentElement.querySelector(".ky-menue");
      const auf = m.hidden;
      menuesZu();
      m.hidden = !auf;
      m.innerHTML = html;
    }
    const nummer = () => Math.max(0, ...V.ebenen.map(E => E.id)) + 1;
    function dazu(E, k = {}) {
      halt();
      const id = nummer();
      // Zwei Kreise heißen Kreis und Kreis 2
      let n = E.n;
      for (let i = 2; V.ebenen.some(x => x.n == n); i++) n = `${E.n} ${i}`;
      aendere(() => {
        V.ebenen.push({ id, ...E, n, keys: [TWEEN.neu({ x: 480, y: 270, ...k, t: 0 })] });
        w.wahl = id;
      });
      menuesZu();
    }
    const MENUE = () =>
      [
        darf.includes("formen") && `<h4>Formen</h4><div class="ky-formen">${Object.keys(FORMEN).map(f => `<button type="button" data-neu="form.${f}" title="${FORMEN[f][0]}" aria-label="${FORMEN[f][0]}">${formbild(f)}</button>`).join("")}</div>`, // prettier-ignore
        darf.includes("text") && `<h4>Text</h4><form class="ky-text"><input type="text" maxlength="30" placeholder="Dein Text" aria-label="Text"><select aria-label="Schrift">${Object.entries(TWEEN.schriften).map(([k, s]) => `<option value="${k}">${s.name}</option>`).join("")}</select><button>Einfügen</button><label class="sm-hin"><input type="checkbox"> jeden Buchstaben einzeln</label></form>`, // prettier-ignore
        darf.includes("figur") && `<h4>Figuren mit Gelenken</h4><div class="sm-reihe"><button type="button" data-neu="figur.faultier">Faultier</button><button type="button" data-neu="figur.strich">Strichfigur</button></div>`, // prettier-ignore
        darf.includes("bild") && `<h4>Eigenes Bild</h4><label class="sm-datei"><input type="file" accept="image/svg+xml,image/png,image/jpeg,.svg"><span>SVG, PNG oder JPG laden</span></label>${typeof TAFEL != "undefined" && TAFEL.motiv?.() ? '<button type="button" data-neu="motiv">Mein Motiv aus Modul 2.8.1</button>' : ""}`, // prettier-ignore
      ]
        .filter(Boolean)
        .join("");
    async function ladeBild(datei) {
      try {
        const svg = /svg/.test(datei.type) || /\.svg$/i.test(datei.name);
        const roh = svg ? new Blob([await datei.text()], { type: "image/svg+xml" }) : datei;
        const url = URL.createObjectURL(roh);
        const b = await TRICK.bildAus(url);
        let [bb, hh] = [b.naturalWidth || 300, b.naturalHeight || 300];
        const k = Math.min(1, 320 / Math.max(bb, hh));
        let daten;
        if (svg && roh.size < 300000)
          daten = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(await roh.text()); // prettier-ignore
        else {
          const f = Math.min(1, 640 / Math.max(bb, hh));
          const c = TRICK.leinwand(bb * f, hh * f);
          c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
          daten = datei.type == "image/jpeg" ? c.toDataURL("image/jpeg", 0.85) : c.toDataURL("image/png");
        }
        URL.revokeObjectURL(url);
        dazu({ n: datei.name.replace(/\.\w+$/, "").slice(0, 18) || "Bild", art: "bild", daten, b: Math.round(bb * k), h: Math.round(hh * k) }); // prettier-ignore
        w.eigenesBild = true;
        W.pruefe();
      } catch (e) {
        W.melde("Dieses Bild kann der Browser nicht lesen. SVG, PNG und JPG gehen.", "nein");
      }
    }
    function text(f) {
      const t = f.querySelector("input").value.trim();
      if (!t) return f.querySelector("input").focus();
      const schrift = f.querySelector("select").value;
      if (!f.querySelector("[type=checkbox]").checked)
        return dazu(
          { n: t.slice(0, 18), art: "text", text: t, schrift, pfad: textpfad(t, schrift) },
          { c: "#1d7ca1" },
        );
      // Jeder Buchstabe wird eine eigene Ebene, zusammen stehen sie wie das Wort
      const S_ = TWEEN.schriften[schrift].z;
      const breit = c => (S_[c] || S_[" "])[0] * 0.13;
      const ganz = [...t].reduce((s, c) => s + breit(c), 0);
      const g = Math.min(1, 860 / ganz);
      let x = 480 - (ganz * g) / 2;
      halt();
      aendere(() => {
        for (const c of t) {
          const b = breit(c) * g;
          if (c != " ") {
            const id = nummer();
            V.ebenen.push({ id, n: c, art: "text", text: c, schrift, pfad: textpfad(c, schrift), keys: [TWEEN.neu({ x: Math.round(x + b / 2), y: 270, b: g, h: g, c: "#1d7ca1" })] }); // prettier-ignore
            w.wahl = id;
          }
          x += b;
        }
        w.buchstaben = (w.buchstaben || 0) + t.length;
      });
      menuesZu();
    }

    /* ---------- Speichern ---------- */
    const name = () => "Animation";
    const gib = (blob, n) => !d.still && FILM.lade(blob, n);
    const AUSGABE = [
      ["svg", "SVG-Datei", "nur die Schlüsselbilder, immer scharf"],
      ["gif", "GIF", "jedes Bild einzeln, höchstens 256 Farben"],
      ["film", "Film", "für Präsentation und Handy"],
      ["datei", "Projektdatei", "später hier weitermachen"],
    ];
    const ladeBilder = async () =>
      Object.fromEntries(await Promise.all(V.ebenen.filter(E => E.art == "bild").map(async E => [E.daten, await TRICK.bildAus(E.daten)]))); // prettier-ignore
    async function speichere(art) {
      if (w.arbeitet) return;
      halt();
      menuesZu();
      w.arbeitet = true;
      let blob;
      const dazu_ = {};
      try {
        if (art == "svg")
          blob = new Blob([TWEEN.film(V, { kasten: `width="${B}" height="${H}"`, dazu: "<!-- gemacht im Keyframe-Studio auf herrberglehner.de -->" })], { type: "image/svg+xml" }); // prettier-ignore
        else if (art == "datei")
          blob = new Blob([JSON.stringify({ art: "keyframes", v: 1, V }, null, 1)], { type: "application/json" }); // prettier-ignore
        else {
          const bilder = await ladeBilder();
          W.melde(art == "gif" ? "Das GIF wird gerechnet …" : "Die Animation läuft einmal durch. Lass die Seite offen."); // prettier-ignore
          if (art == "gif") {
            const fps = V.dauer > 6 ? 10 : 12.5;
            const n = Math.round(V.dauer * fps);
            const r = await TRICK.gifAus({ b: 480, h: 270, zeiten: Array.from({ length: n }, (_, i) => ({ t: i / fps, cs: 100 / fps })), male: (g, t) => TWEEN.male(g, V, t, { b: 480, h: 270, bilder }), farben: 128, streuen: V.ebenen.some(E => E.art == "bild" && E.daten.includes("jpeg")) }); // prettier-ignore
            blob = r.blob;
            dazu_.zahl = n;
          } else {
            const r = await TRICK.filme({ b: 1280, h: 720, dauer: V.dauer, male: (g, t) => TWEEN.male(g, V, t, { b: 1280, h: 720, bilder }), da: () => raum.isConnected }); // prettier-ignore
            blob = r.blob;
            dazu_.endung = r.endung;
          }
        }
        const endung = { svg: "svg", gif: "gif", film: dazu_.endung, datei: "key" }[art];
        w.fertig[art] = { groesse: blob.size, blob, ...dazu_ };
        gib(blob, `${name()}.${endung}`);
        W.melde(`Gespeichert: ${endung.toUpperCase()}, ${FILM.megabyte(blob.size)}${dazu_.zahl ? `, ${dazu_.zahl} Bilder` : ""}.`, "ja"); // prettier-ignore
      } catch (e) {
        console.error(e);
        W.melde(e.message == "kein Filmformat" ? "Dieser Browser kann keine Filme bauen. Nimm Chrome, Edge, Firefox oder einen neueren Safari." : "Das hat nicht geklappt. Versuche es noch einmal.", "nein"); // prettier-ignore
      }
      w.arbeitet = false;
      W.pruefe();
    }
    w.speichere = speichere;
    async function oeffne(datei) {
      try {
        const j = JSON.parse(await datei.text());
        if (j.art != "keyframes") throw new Error("fremd");
        const N = sauber(j.V);
        aendere(() => {
          for (const k of Object.keys(V)) delete V[k];
          Object.assign(V, N);
          w.wahl = 0;
        });
        menuesZu();
        W.melde("Willkommen zurück! Deine Animation ist wieder da.", "ja");
      } catch (e) {
        W.melde("Das ist keine Projektdatei aus diesem Studio. Sie endet auf .key.", "nein");
      }
    }

    /* ---------- Knöpfe ---------- */
    const TAT = {
      undo: () => zurueck.length && (vor.push(JSON.stringify(V)), (letzte = ""), setze(zurueck.pop())),
      redo: () => vor.length && (zurueck.push(JSON.stringify(V)), setze(vor.pop())),
      spiel: () => (P ? halt() : w.spiele()),
      schleife: k => k.setAttribute("aria-pressed", (w.schleife = !w.schleife)),
      geister: k => {
        w.geister = !w.geister;
        k.setAttribute("aria-pressed", w.geister);
        male();
      },
      setzen: () => aendere(() => hierher(gewaehlt(), {})),
      weg: () => aendere(() => gewaehlt().keys.splice(w.key, 1)),
      dazu: k => menue(k, MENUE()),
      raus: k => menue(k, `${AUSGABE.map(([a, n, t]) => `<button type="button" data-raus="${a}"><b>${n}</b><small>${t}</small></button>`).join("")}<label class="sm-datei"><input type="file" data-oeffne><span>Projektdatei öffnen</span></label>`), // prettier-ignore
      hoeher: () => schieb(1),
      tiefer: () => schieb(-1),
      doppelt: () => {
        const E = TRICK.kopie(gewaehlt());
        E.keys.forEach(k => ((k.x += 40), (k.y += 30)));
        const { id, keys, n, ...rest } = E;
        dazu({ n: n.replace(/ \d+$/, ""), ...rest });
        aendere(() => (gewaehlt().keys = keys), "doppelt");
      },
      objektweg: () => aendere(() => ((V.ebenen = V.ebenen.filter(E => E.id != w.wahl)), (w.wahl = 0))),
      nimm: () => {
        const { t, z, g, ...k } = TWEEN.wert(gewaehlt(), w.t);
        w.kopie = TRICK.kopie(k);
        feld.dataset.k = "";
        W.melde("Gemerkt. Stell eine andere Zeit ein und drück auf „Einsetzen“.");
        spalte();
      },
      gib: () => aendere(() => hierher(gewaehlt(), { ...TRICK.kopie(w.kopie), ...(Array.isArray(w.kopie.form) ? { form: w.kopie.form[0] } : {}) })), // prettier-ignore
      gerade: () => aendere(() => delete gewaehlt().keys[TWEEN.wo(gewaehlt(), w.t)[0]].g),
    };
    const schieb = r =>
      aendere(() => {
        const i = V.ebenen.findIndex(E => E.id == w.wahl);
        const j = Math.max(0, Math.min(V.ebenen.length - 1, i + r));
        const [E] = V.ebenen.splice(i, 1);
        V.ebenen.splice(j, 0, E);
      });
    raum.addEventListener("click", e => {
      const k = e.target.closest("button");
      if (!k || k.disabled) return;
      const D = k.dataset;
      if (D.tat) return TAT[D.tat]?.(k);
      if (D.raus) return speichere(D.raus);
      if (D.blatt) {
        w.blatt = D.blatt;
        return spalte();
      }
      if (D.farbe) return aendere(() => hierher(gewaehlt(), { c: D.farbe }));
      if (D.form) return aendere(() => hierher(gewaehlt(), { form: D.form }));
      if (D.zug) return aendere(() => (gewaehlt().keys[TWEEN.wo(gewaehlt(), w.t)[0]].z = D.zug));
      if (D.neu == "motiv") {
        const m = TAFEL.motiv();
        return fetch(m).then(r => r.blob()).then(b => ladeBild(new File([b], "Motiv.svg", { type: b.type }))); // prettier-ignore
      }
      if (D.neu) {
        const [art, x] = D.neu.split(".");
        if (art == "form") dazu({ n: FORMEN[x][0], art: "form" }, { form: x, c: FARBEN[V.ebenen.length % 6] });
        else dazu({ n: TWEEN.puppen[x].n, art: "figur", f: x, look: {} }, { c: TWEEN.puppen[x].farbe, pose: {}, y: x == "strich" ? 350 : 340 }); // prettier-ignore
      }
    });
    raum.addEventListener("input", e => {
      const r = e.target;
      const a = r.dataset.e;
      if (a == "c") aendere(() => hierher(gewaehlt(), { c: r.value }), "c");
      if (r.type != "range") return;
      const x = +r.value;
      w.schiebt = true; // bis zum Loslassen bleibt der Regler derselbe
      aendere(() => {
        const E = gewaehlt();
        const k = TWEEN.wert(E, w.t);
        if (a == "mund" || a == "zu") hierher(E, { pose: { ...k.pose, [a]: x } });
        else if (w.fest && a == "b") hierher(E, { b: x, h: grenze((k.b * k.h) / x) });
        else if (w.fest && a == "h") {
          // Wie am Griff: Die Unterkante bleibt stehen, damit ein platter Ball auf dem Boden liegt
          const s = (k.h - x) * kasten(E, k)[3];
          const r = (k.w * Math.PI) / 180;
          hierher(E, { h: x, b: grenze((k.b * k.h) / x), x: +(k.x - Math.sin(r) * s).toFixed(2), y: +(k.y + Math.cos(r) * s).toFixed(2) }); // prettier-ignore
        }
        else hierher(E, { [a]: x });
      }, a + w.wahl);
    });
    raum.addEventListener("change", e => {
      const r = e.target;
      const a = r.dataset.e;
      if (r.type == "range") {
        w.schiebt = false;
        return spalte();
      }
      if (r.type == "file") {
        const [f] = r.files;
        r.value = "";
        if (!f) return;
        return r.dataset.oeffne != null ? oeffne(f) : ladeBild(f);
      }
      if (a == "fest") w.fest = r.checked;
      if (a == "grund") aendere(() => (V.grund = r.value));
      if (a == "dauer") {
        const n = Math.max(1, Math.min(20, +r.value || V.dauer));
        halt();
        aendere(() => {
          V.dauer = n;
          // Was hinter dem Ende liegt, rückt ans Ende
          V.ebenen.forEach(E => {
            E.keys = E.keys.filter((k, i) => k.t <= n || !i || E.keys[i - 1].t < n);
            E.keys.forEach(k => (k.t = Math.min(k.t, n)));
          });
          w.t = Math.min(w.t, n);
        });
      }
    });
    raum.addEventListener("submit", e => {
      e.preventDefault();
      if (e.target.matches(".ky-text")) text(e.target);
    });
    raum.addEventListener("keydown", e => {
      if (e.target.matches("input:not([type=checkbox], [type=range]), textarea, select")) return;
      const mit = e.ctrlKey || e.metaKey;
      const T = {
        ArrowLeft: () => (halt(), zeitNeu(rund(w.t - SCHRITT)), alles()),
        ArrowRight: () => (halt(), zeitNeu(rund(w.t + SCHRITT)), alles()),
        Delete: () => (gewaehlt() && w.key >= 0 && gewaehlt().keys.length > 1 ? TAT.weg() : null),
        ...(mit && { z: e.shiftKey ? TAT.redo : TAT.undo, y: TAT.redo }),
      }[e.key];
      if (T && !(e.target.type == "range" && e.key.startsWith("Arrow"))) {
        e.preventDefault();
        T();
      }
      // Auch am Regler sollen die Pfeiltasten nicht die Seite umblättern
      if (e.key.startsWith("Arrow")) e.stopPropagation();
    });

    w.stand = () => (d.werk ? null : TRICK.kopie(V));
    w.setze = s => {
      if (!s) return;
      for (const k of Object.keys(V)) delete V[k];
      Object.assign(V, s);
      alles();
    };
    // Lösungen bauen ein ganzes Werk ein
    w.nimm = s => {
      for (const k of Object.keys(V)) delete V[k];
      Object.assign(V, voll(s));
      w.wahl = V.ebenen[0]?.id || 0;
      w.t = 0;
      alles();
    };
    if (V.ebenen.length) w.wahl = V.ebenen[V.ebenen.length - 1].id;
    setTimeout(alles);
    return w;
  }
  KI.PROGRAMME.keyframes = { name: "Keyframe-Studio", bau };
}

/* Werkzeuge und Spiele: Modul 2.4.1 Grundlagen des Technischen Zeichnens (Die Murmelbahn). Alles läuft nur im
   Browser, nichts wird gespeichert oder verschickt.

   Schritt { art: "spiel", name: "saege", daten: {...} }. Ein Spiel zählt als Aufgabe, wenn alles gelöst ist.
   Bei k steht immer ein Körper, so wie es oben in js/zeichnen/koerper.js erklärt ist.

   vormachen    Schritt für Schritt zeichnen. raum: { k, blick } oder tafel: { k } oder schritte: [{ t, neu }],
                bild: true zeigt das fertige Teil daneben. Als art "werkzeug" zählt es nicht.
   raster       Rasterskizze auf Karopapier oder Isometriepapier, siehe js/zeichnen/raster.js
   drehteller   Körper mit der Maus drehen. teile: [{ name, k, t }], danach quiz: [{ k, soll: 0, danach }]
   freihand     Linien ohne Lineal ziehen, das Programm misst nach. runden: [[x1, y1, x2, y2], "murmel"]
   augenmass    Mitte, Drittel, Winkel und Längen schätzen. runden: [{ art: "mitte" | "drittel" | "winkel" | "laenge", … }]
   linien       In einer Zeichnung zu jeder Linie die Linienart nennen. bild: { flach } oder { tafel }, folge: [Nummern]
   passend      Bilder aussuchen. runden: [{ t, vor, bilder: [{ k, … } | { flach } | { tafel }], soll: [0, 2], danach }]
   zaehlwerk    Stufen, Nuten, Durchbrüche und Abschrägungen zählen. runden: [{ k, soll: [1, 0, 0, 2], danach }]
   saege        Ein Teil aus einem Quader aussägen. runden: [{ masse: [B, H, T], soll: [{ art: "nut", … }], mass, danach }]
   koerperpass  Name, Ecken, Kanten und Flächen eines Körpers. runden: [{ k, name, danach }], namen: […]
   diktat       Geheimkarten für zwei: Eine Person beschreibt, die andere zeichnet. karten: [{ name, flach }]
   kontrollmass Eine Strecke auf der eigenen Zeichnung nachmessen. k, blick, a, b (Punkte im Raum) oder flach, a, b
                fallen: [{ blick, voll, … } oder [Wert, Text]] typische Fehler mit einem Rat
   klappkiste   Ansichten an die Wände werfen und die Wände aufklappen
   ansichten    Drei Ansichten zu einem Körper aussuchen. runden: [{ k, falsch: [[Körper, "va"], …], danach }]
   fehler       Die falsche Linie finden. runden: [{ k, blick | tafel, falsch: [{ l, art, warum }] }]
   wuerfelbau   Aus drei Ansichten ein Gebäude aus Würfeln bauen. runden: [{ plan: [[1, 2], [0, 1]], max: 3 }]

   Die Bausteine kommen aus spielkasten.js, das Aussehen steht in css/murmelbahn-werkzeuge.css. */
const W24 = (() => {
  const { hol, groesse } = BLATT;
  const klemm = (x, a, b) => Math.min(b, Math.max(a, x));
  const komma = (x, n = 1) => String(+x.toFixed(n)).replace(".", ",");

  /* ---------- Körper zum Drehen ----------
     o: { farbe, verdeckt, links, oben, knoepfe }. links = 45 und oben = 35 ist ungefähr die Isometrie. */
  function drehbar(el, koerper, o = {}) {
    let k = null;
    let m = null;
    let R = 1;
    let [links, oben] = [o.links ?? 42, o.oben ?? 28];
    let bild = 0;
    el.classList.add("w24-dreh");
    el.innerHTML = `<div class="w24-dreh-bild" tabindex="0" role="application" aria-label="Körper zum Drehen. Mit den Pfeiltasten drehst du ihn."></div>${
      o.knoepfe === false
        ? ""
        : `<div class="w24-blicke" role="group" aria-label="Blickrichtung">${[
            ["vorne", 0, 0],
            ["links", 90, 0],
            ["oben", 0, 90],
            ["schräg", 42, 28],
          ]
            .map(([t, l, h]) => `<button type="button" data-l="${l}" data-h="${h}">${t}</button>`)
            .join("")}</div>`
    }`;
    const feld = el.firstElementChild;
    const zeichne = () => {
      bild = 0;
      const b = KOERPER.dreh(links, oben);
      const p = KOERPER.papier(b, m);
      const Z = BLATT.zeichnung();
      BLATT.male(Z, k, { blick: b, farbe: o.farbe, verdeckt: o.verdeckt, ort: [-p[0], -p[1]], dick: 1.1 });
      feld.innerHTML = Z.svg({ box: [-R, -R * 0.86, R, R * 0.86], rand: 0.5 });
    };
    const neu = () => (bild = bild || requestAnimationFrame(zeichne));
    const nimm = x => {
      k = hol(x);
      const g = groesse(k);
      m = g.map(([a, b]) => (a + b) / 2);
      R = Math.hypot(...g.map(([a, b]) => (b - a) / 2)) * 1.03;
      zeichne();
    };
    let lauf = 0;
    const hin = (l, h) => {
      const [a, b, t0] = [links, oben, performance.now()];
      const id = ++lauf;
      const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
      (function schritt() {
        if (id != lauf || !el.isConnected) return;
        const t = ruhig ? 1 : Math.min(1, (performance.now() - t0) / 450);
        const w = t * t * (3 - 2 * t);
        [links, oben] = [a + (l - a) * w, b + (h - b) * w];
        zeichne();
        if (t < 1) requestAnimationFrame(schritt);
      })();
    };
    let griff = null;
    feld.onpointerdown = e => {
      griff = [e.clientX, e.clientY];
      lauf++;
      feld.setPointerCapture(e.pointerId);
    };
    feld.onpointermove = e => {
      if (!griff) return;
      links += (e.clientX - griff[0]) * 0.6;
      oben = klemm(oben + (e.clientY - griff[1]) * 0.6, -35, 90);
      griff = [e.clientX, e.clientY];
      neu();
      o.gedreht?.();
    };
    feld.onpointerup = feld.onpointercancel = () => (griff = null);
    feld.onkeydown = e => {
      const w = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] }[e.key];
      if (!w) return;
      e.preventDefault();
      e.stopPropagation();
      hin(links + w[0], klemm(oben + w[1], -35, 90));
      o.gedreht?.();
    };
    el.querySelectorAll("[data-l]").forEach(
      b =>
        (b.onclick = () => {
          links = ((((links + 180) % 360) + 360) % 360) - 180;
          hin(+b.dataset.l, +b.dataset.h);
          o.gedreht?.();
        }),
    );
    nimm(koerper);
    return { nimm, hin };
  }

  // Ein Bild aus den Inhalten: Körper, flaches Werkstück, Dreitafelbild oder fertige SVG
  function bild(b, o = {}) {
    if (typeof b == "string") return b;
    if (b.svg) return b.svg;
    if (b.flach) return BLATT.flach({ ...b.flach, ...o });
    if (b.tafel) return BLATT.dreitafel(b.tafel, { dick: 1, gross: 7, ...b, ...o });
    return BLATT.bild(b.k, { dick: 1.15, gross: 6.6, ...b, ...o });
  }
  return { drehbar, bild, klemm, komma };
})();

/* ---------- Schritt für Schritt zeichnen ---------- */
SPIELKASTEN("w24", "vormachen", {
  titel: "Schritt für Schritt",
  bau(el, d, gut, k) {
    const L =
      d.schritte || (d.raum ? SCHRITTE.raum(d.raum.k, d.raum) : SCHRITTE.dreitafel(d.tafel.k, d.tafel));
    let n = 0;
    const teil = d.raum?.k || d.tafel?.k;
    const muster =
      d.bild &&
      (d.bild === true ? BLATT.bild(teil, { blick: d.raum?.blick, farbe: d.farbe }) : W24.bild(d.bild));
    el.innerHTML = `<div class="w24-bp"><figure></figure><div class="w24-bp-text">${muster ? `<div class="w24-bp-teil">${muster}</div>` : ""}<p class="w24-nr"></p><p class="w24-t" role="status"></p><p class="knoepfe"><button type="button" class="hell rueckw" aria-label="Schritt zurück">◀</button><button type="button" class="vorw"></button></p></div></div>`;
    const q = s => el.querySelector(s);
    const zeig = () => {
      q("figure").innerHTML = SCHRITTE.bild(L, n, { alt: `Zeichnung nach Schritt ${n + 1}` });
      q(".w24-nr").innerHTML = `<b>Schritt ${n + 1}</b> von ${L.length}`;
      q(".w24-t").innerHTML = L[n].t;
      q(".rueckw").disabled = !n;
      q(".vorw").textContent = n + 1 < L.length ? "Nächster Schritt" : "Noch einmal ansehen";
      if (n + 1 == L.length) gut();
      k.passt();
    };
    q(".vorw").onclick = () => {
      n = (n + 1) % L.length;
      zeig();
    };
    q(".rueckw").onclick = () => {
      n--;
      zeig();
    };
    zeig();
  },
});

/* ---------- Körper drehen, danach erkennen ---------- */
SPIELKASTEN("w24", "drehteller", {
  titel: "Drehteller",
  bau(el, d, gut, k) {
    const gesehen = new Set();
    let n = -1; // Frage im Quiz, -1 beim Ansehen
    let fehler = 0;
    el.innerHTML = `<div class="w24-dt"><div class="w24-dt-wahl" role="group" aria-label="Auswahl">${d.teile.map((t, i) => `<button type="button" data-i="${i}">${t.name}</button>`).join("")}</div><div class="w24-dt-bild"></div></div>${k.fuss(d.quiz ? d.quiz.length : 0, "")}`;
    const T = W24.drehbar(el.querySelector(".w24-dt-bild"), d.teile[0].k, {
      farbe: d.farbe,
      verdeckt: d.verdeckt,
    });
    const K = [...el.querySelectorAll(".w24-dt-wahl button")];
    const zeig = i => {
      gesehen.add(i);
      K.forEach((b, j) => {
        b.className = j == i ? "an" : gesehen.has(j) ? "da" : "";
        b.setAttribute("aria-pressed", j == i);
      });
      T.nimm(d.teile[i].k);
      k.melde(`<b>${d.teile[i].name}:</b> ${d.teile[i].t}`);
      if (gesehen.size == d.teile.length) {
        if (!d.quiz) gut();
        else if (!el.querySelector(".sp-fuss .weiter")) k.weiter("Teste dich", () => ((n = 0), frage()));
      }
    };
    const frage = () => {
      K.forEach(b => {
        b.className = "";
        b.disabled = false;
        b.setAttribute("aria-pressed", false);
      });
      T.nimm(d.quiz[n].k);
      T.hin(42, 28);
      k.melde(d.quiz[n].t || d.frage || "Was siehst du hier?");
    };
    K.forEach((b, i) => {
      b.onclick = () => {
        if (n < 0) return zeig(i);
        const f = d.quiz[n];
        if (i != f.soll) {
          fehler++;
          b.disabled = true;
          return k.melde(
            `Das ist es nicht. ${d.teile[i].nein || "Dreh das Teil und schau es dir von allen Seiten an."}`,
            "nein",
          );
        }
        b.className = "ja";
        K.forEach(x => (x.disabled = true));
        k.stand(n + 1);
        const letzte = n + 1 == d.quiz.length;
        k.melde(
          `<b class="gut">Richtig!</b> ${f.danach || ""} ${letzte ? k.sterne(1 - fehler / d.quiz.length / 2) : ""}`,
          "ja",
        );
        if (letzte) return gut();
        k.weiter("Weiter", () => (n++, frage()));
      };
    });
    zeig(0);
  },
  tipps: d => [
    el => {
      const an = el.querySelector(".w24-dt-wahl .an");
      return an
        ? "Schau dir zuerst alle Teile an. Klicke dafür links auf die Namen und dreh jedes Teil einmal herum."
        : "Dreh das Teil langsam. Schau von vorne: Welche Form hat der Rand? Vergleiche sie mit den Sätzen, die du vorher gelesen hast.";
    },
  ],
});

/* ---------- Ohne Lineal ---------- */
SPIELKASTEN("w24", "freihand", {
  titel: "Ohne Lineal",
  bau(el, d, gut, k) {
    const R = d.runden;
    const [B, H] = [600, 300];
    const werte = [];
    let n = 0;
    el.innerHTML = `<div class="w24-fh"><svg viewBox="0 0 ${B} ${H}" role="img" aria-label="Zeichenfläche"></svg></div>${k.fuss(R.length)}`;
    const svg = el.querySelector("svg");
    const spruch = w =>
      w >= 92
        ? "Wie mit dem Lineal!"
        : w >= 80
          ? "Sehr ruhige Hand."
          : w >= 65
            ? "Das wird was!"
            : "Ein bisschen wie ein Wanderweg.";
    function runde() {
      const r = R[n];
      const rund = r == "murmel";
      let P = [];
      let zieht = false;
      let zu = false;
      let probe = 0;
      const ziel = rund
        ? `<circle cx="300" cy="150" r="7" class="m"/><text x="300" y="186">Mitte</text>`
        : `<circle cx="${r[0]}" cy="${r[1]}" r="13" class="a"/><circle cx="${r[2]}" cy="${r[3]}" r="13" class="b"/>`;
      const male = (extra = "") =>
        (svg.innerHTML = `${ziel}${extra}${P.length ? `<path class="strich" d="M${P.map(p => p.map(x => x.toFixed(1)).join(" ")).join("L")}"/>` : ""}`);
      k.melde(
        rund
          ? "Und jetzt eine Murmel: Zieh einen Kreis um den Punkt, so rund du kannst."
          : n
            ? "Von Punkt zu Punkt, in einem Zug."
            : "Zieh mit Finger, Stift oder Maus eine Linie vom grünen zum roten Punkt. Schau dabei auf den roten Punkt, nicht auf die Spitze.",
      );
      male();
      const ort = e => {
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        return [p.x, p.y];
      };
      svg.onpointerdown = e => {
        if (zu) return;
        e.preventDefault();
        svg.setPointerCapture(e.pointerId);
        P = [ort(e)];
        zieht = true;
      };
      svg.onpointermove = e => {
        if (!zieht) return;
        (e.getCoalescedEvents?.() || [e]).forEach(x => P.push(ort(x)));
        male();
      };
      svg.onpointerup = svg.onpointercancel = () => {
        if (!zieht) return;
        zieht = false;
        const [wert, extra, grund] = rund ? kreis() : strecke();
        if (wert == null) {
          k.melde(grund, "nein");
          return;
        }
        male(extra);
        probe++;
        if (wert < 50 && probe < 3) {
          return k.melde(
            `<b>${wert} %</b>. ${spruch(wert)} Versuch es gleich noch einmal, etwas schneller und aus dem Arm heraus.`,
            "nein",
          );
        }
        zu = true;
        werte[n] = wert;
        k.stand(n + 1);
        const letzte = n + 1 == R.length;
        const schnitt = Math.round(werte.reduce((a, b) => a + b, 0) / werte.length);
        k.melde(
          `<b class="gut">${wert} %</b> ${rund ? "rund" : "gerade"}. ${spruch(wert)}${letzte ? ` Im Schnitt: <b>${schnitt} %</b> ${k.sterne(schnitt / 92)}` : ""}`,
          "ja",
        );
        if (letzte) return gut();
        k.weiter("Weiter", () => (n++, runde()));
      };
      // Wie weit weicht der Strich von der geraden Linie ab?
      function strecke() {
        let [a, b] = [
          [r[0], r[1]],
          [r[2], r[3]],
        ];
        const weit = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
        if (weit(P[0], a) > weit(P[0], b)) [a, b] = [b, a];
        const l = weit(a, b);
        if (P.length < 4 || weit(P[0], a) > 34 || weit(P.at(-1), b) > 34) {
          return [null, "", "Die Linie muss von Punkt zu Punkt gehen. Versuch es noch einmal."];
        }
        const [p, q] = [P[0], P.at(-1)];
        const s = weit(p, q);
        const ab = P.map(x => ((q[0] - p[0]) * (x[1] - p[1]) - (q[1] - p[1]) * (x[0] - p[0])) / s);
        const rms = Math.sqrt(ab.reduce((t, x) => t + x * x, 0) / ab.length);
        const ende = (weit(p, a) + weit(q, b)) / 2;
        return [
          Math.round(W24.klemm(100 - (rms / l) * 1500 - Math.max(0, ende - 10) * 0.6, 5, 100)),
          `<path class="gut" d="M${a.join(" ")}L${b.join(" ")}"/>`,
        ];
      }
      function kreis() {
        const m = [0, 1].map(i => (Math.min(...P.map(p => p[i])) + Math.max(...P.map(p => p[i]))) / 2);
        const W = P.map(p => Math.hypot(p[0] - m[0], p[1] - m[1]));
        const r0 = W.reduce((a, b) => a + b, 0) / W.length;
        const zuEng = r0 < 30;
        let drehung = 0;
        P.forEach((p, i) => {
          if (!i) return;
          const [a, b] = [P[i - 1], p].map(x => Math.atan2(x[1] - m[1], x[0] - m[0]));
          let u = b - a;
          while (u > Math.PI) u -= 2 * Math.PI;
          while (u < -Math.PI) u += 2 * Math.PI;
          drehung += u;
        });
        if (zuEng || Math.abs(drehung) < 5.4) {
          return [
            null,
            "",
            zuEng
              ? "Diese Murmel ist zu klein. Mach sie größer."
              : "Die Murmel ist noch offen. Zieh den Kreis ganz herum.",
          ];
        }
        const rms = Math.sqrt(W.reduce((t, x) => t + (x - r0) ** 2, 0) / W.length);
        return [
          Math.round(W24.klemm(100 - (rms / r0) * 420, 5, 100)),
          `<circle class="gut" cx="${m[0]}" cy="${m[1]}" r="${r0}"/>`,
        ];
      }
    }
    runde();
  },
});

/* ---------- Augenmaß ---------- */
SPIELKASTEN("w24", "augenmass", {
  titel: "Augenmaß",
  bau(el, d, gut, k) {
    const R = d.runden;
    let n = 0;
    const werte = [];
    el.innerHTML = `<p class="w24-t"></p><div class="w24-am"><svg viewBox="0 0 600 260" role="img" aria-label="Zeichnung zum Schätzen"></svg></div>${k.fuss(R.length)}`;
    const svg = el.querySelector("svg");
    const L = (a, b, c, e, x = "") => `<path d="M${a} ${b}L${c} ${e}" ${x}/>`;
    function runde() {
      const r = R[n];
      let zu = false;
      let griffe = []; // [Wert, Richtwert] je Griff
      el.querySelector(".w24-t").innerHTML = r.t;
      k.melde("Schieb den gelben Griff. Wenn du zufrieden bist, klickst du auf „Fertig“.");
      const w = r.dreh || 0;
      const male = () => {
        let t = "";
        if (r.art == "mitte" || r.art == "drittel") {
          t = `<g transform="rotate(${w} 300 130)">${L(50, 130, 550, 130, 'class="l"')}${L(50, 112, 50, 148, 'class="l"')}${L(550, 112, 550, 148, 'class="l"')}`;
          if (zu) t += griffe.map(g => L(50 + g[1] * 500, 98, 50 + g[1] * 500, 162, 'class="soll"')).join("");
          t += `${griffe.map((g, i) => `<g class="griff" data-i="${i}">${L(50 + g[0] * 500, 106, 50 + g[0] * 500, 154, 'class="g"')}<circle cx="${50 + g[0] * 500}" cy="172" r="17"/></g>`).join("")}</g>`;
        } else if (r.art == "winkel") {
          const p = (g, q) => [
            230 + q * Math.cos((g * Math.PI) / 180),
            205 - q * Math.sin((g * Math.PI) / 180),
          ];
          t = `<g transform="rotate(${-w} 230 205)">${L(230, 205, 470, 205, 'class="l"')}`;
          if (zu) t += L(230, 205, ...p(griffe[0][1], 200), 'class="soll"');
          const q = p(griffe[0][0], 180);
          t += `<g class="griff" data-i="0">${L(230, 205, ...q, 'class="g"')}<circle cx="${q[0]}" cy="${q[1]}" r="17"/></g></g>`;
        } else {
          // Länge: oben fest, unten zum Ziehen. pfeile: Spitzen an den Enden täuschen das Auge
          const spitz = (x, y, s, v) =>
            r.pfeile
              ? `<path class="l" d="M${x + 20 * s * v} ${y - 16}L${x} ${y}L${x + 20 * s * v} ${y + 16}"/>`
              : "";
          const l = r.lang;
          if (r.senkrecht) {
            t = L(180, 40, 180, 40 + l, 'class="l"');
            if (zu) t += L(260 + griffe[0][1], 100, 260 + griffe[0][1], 160, 'class="soll"');
            t += `${L(260, 130, 260 + griffe[0][0], 130, 'class="l"')}<g class="griff" data-i="0"><circle cx="${260 + griffe[0][0]}" cy="130" r="17"/></g>`;
          } else {
            t = `${L(90, 70, 90 + l, 70, 'class="l"')}${spitz(90, 70, 1, 1)}${spitz(90 + l, 70, -1, 1)}`;
            if (zu) t += L(90 + griffe[0][1], 160, 90 + griffe[0][1], 220, 'class="soll"');
            t += `${L(90, 190, 90 + griffe[0][0], 190, 'class="l"')}${spitz(90, 190, 1, -1)}${spitz(90 + griffe[0][0], 190, -1, -1)}<g class="griff" data-i="0"><circle cx="${90 + griffe[0][0]}" cy="190" r="17"/></g>`;
          }
        }
        svg.innerHTML = t;
      };
      const zufall = (a, b) => a + Math.random() * (b - a);
      if (r.art == "mitte") griffe = [[Math.random() < 0.5 ? zufall(0.2, 0.38) : zufall(0.62, 0.8), 0.5]];
      if (r.art == "drittel") {
        griffe = [
          [zufall(0.1, 0.22), 1 / 3],
          [zufall(0.78, 0.9), 2 / 3],
        ];
      }
      if (r.art == "winkel") griffe = [[r.grad > 60 ? zufall(30, 55) : zufall(65, 80), r.grad]];
      if (r.art == "laenge") griffe = [[r.senkrecht ? 60 : 160, r.lang]];
      male();
      let zieht = null;
      const setze = e => {
        const s = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        const mitte = r.art == "winkel" ? [230, 205] : [300, 130];
        const g = ((r.art == "winkel" ? w : -w) * Math.PI) / 180;
        const [x, y] = [s.x - mitte[0], s.y - mitte[1]];
        const q = [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g)];
        const G = griffe[zieht];
        if (r.art == "winkel") G[0] = W24.klemm((Math.atan2(-q[1], q[0]) * 180) / Math.PI, 3, 177);
        else if (r.art == "laenge")
          G[0] = W24.klemm(s.x - (r.senkrecht ? 260 : 90), 20, r.senkrecht ? 320 : 480);
        else G[0] = W24.klemm((q[0] + 250) / 500, 0.02, 0.98);
        male();
      };
      svg.onpointerdown = e => {
        if (zu) return;
        const g = e.target.closest(".griff");
        const s = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        zieht = g ? +g.dataset.i : griffe.length > 1 ? +(s.x > 300) : 0;
        svg.setPointerCapture(e.pointerId);
        setze(e);
      };
      svg.onpointermove = e => zieht != null && setze(e);
      svg.onpointerup = svg.onpointercancel = () => (zieht = null);
      k.weiter("Fertig", () => {
        zu = true;
        male();
        const A = griffe.map(([a, b]) =>
          r.art == "winkel"
            ? Math.abs(a - b)
            : r.art == "laenge"
              ? (Math.abs(a - b) / b) * 100
              : Math.abs(a - b) * 100,
        );
        const ab = Math.max(...A);
        const einheit = r.art == "winkel" ? "°" : " %";
        werte[n] = W24.klemm(1 - ab / (r.art == "winkel" ? 20 : 15), 0, 1);
        k.stand(n + 1);
        const letzte = n + 1 == R.length;
        const schnitt = werte.reduce((a, b) => a + b, 0) / werte.length;
        k.melde(
          `${ab < 1.5 ? '<b class="gut">Volltreffer!</b>' : `Du liegst <b>${W24.komma(ab)}${einheit}</b> daneben.`} ${r.danach || (ab < 5 ? "Gutes Auge!" : "Die blaue Linie zeigt, wo es richtig wäre.")} ${letzte ? k.sterne(schnitt + 0.1) : ""}`,
          ab < 5 ? "ja" : "",
        );
        if (letzte) return gut();
        k.weiter("Weiter", () => (n++, runde()));
      });
    }
    runde();
  },
});

/* ---------- Welche Linienart ist das? ---------- */
SPIELKASTEN("w24", "linien", {
  titel: "Linien lesen",
  bau(el, d, gut, k) {
    const ARTEN = [
      ["voll", "Breite Volllinie"],
      ["duenn", "Schmale Volllinie"],
      ["strich", "Strichlinie"],
      ["punkt", "Strichpunktlinie"],
    ];
    let n = 0;
    let fehler = 0;
    el.innerHTML = `<div class="w24-li"><figure></figure><div><p class="w24-t"></p><div class="sp-wahl">${ARTEN.map(([a, t]) => `<button type="button" data-a="${a}"><svg viewBox="0 0 90 12" aria-hidden="true"><path d="M3 6H87" fill="none" stroke="currentColor" stroke-width="${a == "voll" ? 5 : 2.4}"${a == "strich" ? ' stroke-dasharray="14 5"' : a == "punkt" ? ' stroke-dasharray="24 5 3 5"' : ""}/></svg>${t}</button>`).join("")}</div></div></div>${k.fuss(d.fragen.length)}`;
    const zeig = () => {
      const f = d.fragen[n];
      const Z = BLATT.zeichnung();
      // Die gesuchte Linie leuchtet unter der Zeichnung gelb
      const leucht = z => z.linie(...f.l, "voll", { farbe: "#ffd21f", breite: 4.6 });
      const b = d.bilder[f.bild || 0];
      el.querySelector("figure").innerHTML = W24.bild(b, {
        unter: leucht,
        alt: "Zeichnung, eine Linie leuchtet gelb",
      });
      el.querySelector(".w24-t").innerHTML = "Welche Linienart leuchtet gelb?";
      el.querySelectorAll("[data-a]").forEach(x => {
        x.className = "";
        x.disabled = false;
      });
      k.melde(n ? "" : "Schau genau hin: Wie breit ist die Linie? Ist sie unterbrochen?");
      return Z;
    };
    el.querySelectorAll("[data-a]").forEach(
      b =>
        (b.onclick = () => {
          const f = d.fragen[n];
          if (b.dataset.a != f.soll) {
            fehler++;
            b.disabled = true;
            return k.melde("Vergleiche noch einmal: Breite und Muster.", "nein");
          }
          b.className = "ja";
          el.querySelectorAll("[data-a]").forEach(x => (x.disabled = true));
          k.stand(n + 1);
          const letzte = n + 1 == d.fragen.length;
          k.melde(
            `<b class="gut">Richtig.</b> ${f.danach} ${letzte ? k.sterne(1 - fehler / d.fragen.length) : ""}`,
            "ja",
          );
          if (letzte) return gut();
          k.weiter("Weiter", () => (n++, zeig()));
        }),
    );
    zeig();
  },
  tipps: () => [
    "Breit und durchgezogen: sichtbare Kante. Schmal und durchgezogen: Maß- oder Hilfslinie. Nur Striche: verdeckte Kante. Strich und Punkt im Wechsel: Symmetrielinie.",
  ],
});

/* ---------- Welche Bilder passen? ---------- */
SPIELKASTEN("w24", "passend", {
  titel: "Was passt?",
  bau(el, d, gut, k) {
    let n = 0;
    let fehler = 0;
    function runde() {
      const r = d.runden[n];
      const O = r.bilder.map((_, i) => i);
      const wahl = r.fest ? O : k.misch(O);
      const eins = r.soll.length == 1 && !r.mehrere;
      const an = new Set();
      el.innerHTML = `<div class="w24-pa${r.vor ? " mitvor" : ""}">${r.vor ? `<div class="w24-pa-vor">${r.vor.drehbar ? "" : W24.bild(r.vor)}</div>` : ""}<div><p class="w24-t">${r.t}</p><div class="w24-pa-bilder n${r.bilder.length}${r.breit ? " breit" : ""}">${wahl.map((i, j) => `<button type="button" data-i="${i}" aria-pressed="false" aria-label="Bild ${"ABCDEF"[j]}"><b>${"ABCDEF"[j]}</b>${typeof r.bilder[i] == "string" && !/^\s*</.test(r.bilder[i]) ? `<span>${r.bilder[i]}</span>` : W24.bild(r.bilder[i])}</button>`).join("")}</div></div></div>${k.fuss(d.runden.length, eins ? "Klicke das richtige Bild an." : "Klicke alle passenden Bilder an und dann auf „Prüfen“.")}`;
      if (r.vor?.drehbar) W24.drehbar(el.querySelector(".w24-pa-vor"), r.vor.drehbar, r.vor);
      k.stand(n);
      const B = [...el.querySelectorAll("[data-i]")];
      const richtig = () => {
        B.forEach(b => {
          b.disabled = true;
          b.className = r.soll.includes(+b.dataset.i) ? "ja" : "";
        });
        k.stand(n + 1);
        const letzte = n + 1 == d.runden.length;
        k.melde(
          `<b class="gut">Richtig!</b> ${r.danach || ""} ${letzte ? k.sterne(1 - fehler / d.runden.length / 1.5) : ""}`,
          "ja",
        );
        if (letzte) return gut();
        k.weiter("Weiter", () => (n++, runde()));
      };
      B.forEach(
        b =>
          (b.onclick = () => {
            const i = +b.dataset.i;
            if (eins) {
              if (r.soll.includes(i)) return richtig();
              fehler++;
              b.className = "nein";
              b.disabled = true;
              return k.melde(r.nein?.[i] || "Dieses Bild passt nicht. Vergleiche Stück für Stück.", "nein");
            }
            if (an.has(i)) an.delete(i);
            else an.add(i);
            b.className = an.has(i) ? "an" : "";
            b.setAttribute("aria-pressed", an.has(i));
          }),
      );
      if (!eins) {
        const p = document.createElement("button");
        p.type = "button";
        p.className = "pr";
        p.textContent = "Prüfen";
        el.querySelector(".sp-fuss").append(p);
        p.onclick = () => {
          const ok = an.size == r.soll.length && r.soll.every(i => an.has(i));
          if (ok) {
            p.remove();
            return richtig();
          }
          fehler++;
          const zuviel = [...an].some(i => !r.soll.includes(i));
          k.melde(
            !an.size
              ? "Klicke zuerst Bilder an."
              : zuviel
                ? "Mindestens ein Bild passt nicht zum Text. Lies noch einmal Satz für Satz."
                : "Die passen. Aber es gibt noch mehr!",
            "nein",
          );
        };
      }
      k.passt();
    }
    runde();
  },
});

/* ---------- Veränderungen zählen ---------- */
SPIELKASTEN("w24", "zaehlwerk", {
  titel: "Zählwerk",
  bau(el, d, gut, k) {
    const N = ["Stufen", "Nuten", "Durchbrüche", "Abschrägungen"];
    let n = 0;
    let fehler = 0;
    let W = [0, 0, 0, 0];
    el.innerHTML = `<div class="w24-zw"><div class="w24-zw-bild"></div><div class="w24-zw-liste">${N.map((t, i) => `<div data-i="${i}"><span>${t}</span><button type="button" data-v="-1" aria-label="${t}: eine weniger">−</button><output aria-label="${t}">0</output><button type="button" data-v="1" aria-label="${t}: eine mehr">+</button></div>`).join("")}<button type="button" class="pr">Prüfen</button></div></div>${k.fuss(d.runden.length)}`;
    const T = W24.drehbar(el.querySelector(".w24-zw-bild"), d.runden[0].k);
    const Z = [...el.querySelectorAll(".w24-zw-liste>div")];
    const zeig = () => Z.forEach((z, i) => (z.querySelector("output").textContent = W[i]));
    const runde = () => {
      W = [0, 0, 0, 0];
      Z.forEach(z => (z.className = ""));
      el.querySelector(".pr").disabled = false;
      T.nimm(d.runden[n].k);
      T.hin(42, 28);
      zeig();
      k.melde("Dreh das Teil und zähle alle Veränderungen.");
    };
    Z.forEach((z, i) =>
      z.querySelectorAll("button").forEach(
        b =>
          (b.onclick = () => {
            if (el.querySelector(".pr").disabled) return;
            W[i] = W24.klemm(W[i] + +b.dataset.v, 0, 6);
            z.className = "";
            zeig();
          }),
      ),
    );
    el.querySelector(".pr").onclick = () => {
      const r = d.runden[n];
      const falsch = W.map((w, i) => w != r.soll[i]);
      Z.forEach((z, i) => (z.className = falsch[i] ? "nein" : "ja"));
      if (falsch.includes(true)) {
        fehler++;
        return k.melde(
          `${falsch.filter(x => !x).length} von 4 Zahlen stimmen. Die rot markierten noch nicht.`,
          "nein",
        );
      }
      el.querySelector(".pr").disabled = true;
      k.stand(n + 1);
      const letzte = n + 1 == d.runden.length;
      k.melde(
        `<b class="gut">Genau!</b> ${r.danach || ""} ${letzte ? k.sterne(1 - fehler / d.runden.length / 1.6) : ""}`,
        "ja",
      );
      if (letzte) return gut();
      k.weiter("Weiter", () => (n++, runde()));
    };
    runde();
  },
  tipps: () => [
    "Stufe: Eine Ecke fehlt, an der Seite offen. Nut: ein Graben, oben oder unten offen, links und rechts steht noch Holz.",
    "Durchbruch: ein Loch, rundherum steht Holz. Abschrägung: Eine Kante ist schräg abgeschnitten.",
  ],
});

/* ---------- Burgis Säge: Ein Teil aus einem Quader aussägen ---------- */
SPIELKASTEN("w24", "saege", {
  titel: "Burgis Säge",
  bau(el, d, gut, k) {
    // Jeder Schnitt geht von vorne bis hinten durch. felder: was man einstellen kann
    const ART = {
      stufe: {
        name: "Stufe",
        felder: ["seite", "breite", "tief"],
        neu: { seite: "rechts", breite: 10, tief: 10 },
      },
      nut: { name: "Nut", felder: ["ab", "breite", "tief"], neu: { ab: 10, breite: 10, tief: 10 } },
      durchbruch: {
        name: "Durchbruch",
        felder: ["ab", "unten", "breite", "hoch"],
        neu: { ab: 10, unten: 10, breite: 10, hoch: 10 },
      },
      schraege: {
        name: "Abschrägung",
        felder: ["seite", "breite", "tief"],
        neu: { seite: "rechts", breite: 10, tief: 10 },
      },
    };
    const FELD = {
      seite: "Seite",
      ab: "Abstand von links",
      unten: "Abstand von unten",
      breite: "Breite",
      tief: "Tiefe",
      hoch: "Höhe",
    };
    const weg = (s, [B, H, T]) => {
      const l = s.seite == "links";
      if (s.art == "stufe") return ["q", l ? 0 : B - s.breite, l ? s.breite : B, 0, T, H - s.tief, H];
      if (s.art == "nut") return ["q", s.ab, s.ab + s.breite, 0, T, H - s.tief, H];
      if (s.art == "durchbruch") return ["q", s.ab, s.ab + s.breite, 0, T, s.unten, s.unten + s.hoch];
      const x = l ? 0 : B;
      return [
        "v",
        [
          [x, H],
          [x, H - s.tief],
          [l ? s.breite : B - s.breite, H],
        ],
        0,
        T,
      ];
    };
    const koerper = (L, m) => ({ da: [["q", 0, m[0], 0, m[2], 0, m[1]]], weg: L.map(s => weg(s, m)) });
    const abdruck = o => {
      const b = KOERPER.baue(o);
      return KOERPER.linien(b, KOERPER.BLICK.va)
        .map(l => l.map(x => (typeof x == "number" ? Math.round(x) : x)).join())
        .sort()
        .join("|");
    };
    let n = 0;
    function runde() {
      const r = d.runden[n];
      const m = r.masse;
      const L = [];
      let an = -1;
      let fertig = false;
      el.innerHTML = `<div class="w24-sg"><figure><figcaption>So soll es werden</figcaption>${BLATT.bild(koerper(r.soll, m), { mass: r.mass, gross: 6, dick: 1, alt: "Vorlage mit Maßen" })}</figure><div><p><b>Dein Teil:</b> ${m[0]} × ${m[1]} × ${m[2]}</p><div class="w24-sg-teil"></div><div class="w24-sg-werk" role="group" aria-label="Neuer Schnitt">${Object.entries(
        ART,
      )
        .map(([a, x]) => `<button type="button" class="hell" data-neu="${a}">+ ${x.name}</button>`)
        .join(
          "",
        )}</div><div class="w24-sg-liste"></div></div></div>${k.fuss(d.runden.length, r.t || "Welche Veränderung siehst du links? Säge sie aus.")}`;
      const knopf = document.createElement("button");
      knopf.type = "button";
      knopf.className = "pr";
      knopf.textContent = "Prüfen";
      el.querySelector(".sp-fuss").append(knopf);
      k.stand(n);
      const T = W24.drehbar(el.querySelector(".w24-sg-teil"), koerper(L, m), {
        knoepfe: false,
        links: 45,
        oben: 35,
      });
      const liste = el.querySelector(".w24-sg-liste");
      const grenze = (s, f) => (f == "seite" ? 0 : f == "ab" || f == "breite" ? m[0] : m[1]);
      function zeig() {
        T.nimm(koerper(L, m));
        liste.innerHTML = L.length
          ? `<div class="w24-sg-chips" role="group" aria-label="Deine Schnitte">${L.map((s, i) => `<span class="${i == an ? "an" : ""}"><button type="button" data-an="${i}" aria-pressed="${i == an}">${ART[s.art].name}</button><button type="button" data-weg="${i}" aria-label="${ART[s.art].name} löschen">×</button></span>`).join("")}</div>${
              an < 0
                ? ""
                : `<div class="w24-sg-felder">${ART[L[an].art].felder
                    .map(f =>
                      f == "seite"
                        ? `<div><span>${FELD[f]}</span><button type="button" data-f="seite" data-v="links" aria-pressed="${L[an].seite == "links"}">links</button><button type="button" data-f="seite" data-v="rechts" aria-pressed="${L[an].seite == "rechts"}">rechts</button></div>`
                        : `<div><span>${FELD[f]}</span><button type="button" data-f="${f}" data-v="-5" aria-label="${FELD[f]} kleiner">−</button><output>${L[an][f]}</output><button type="button" data-f="${f}" data-v="5" aria-label="${FELD[f]} größer">+</button></div>`,
                    )
                    .join("")}</div>`
            }`
          : "";
        k.passt();
      }
      el.querySelectorAll("[data-neu]").forEach(
        b =>
          (b.onclick = () => {
            if (fertig || L.length > 5) return;
            L.push({ art: b.dataset.neu, ...ART[b.dataset.neu].neu });
            an = L.length - 1;
            k.melde("Stell jetzt die Maße ein. Lies sie auf dem linken Bild ab.");
            zeig();
          }),
      );
      liste.onclick = e => {
        const b = e.target.closest("button");
        if (!b || fertig) return;
        if (b.dataset.an) an = +b.dataset.an;
        else if (b.dataset.weg) {
          L.splice(+b.dataset.weg, 1);
          an = L.length - 1;
        } else if (b.dataset.f == "seite") L[an].seite = b.dataset.v;
        else {
          const f = b.dataset.f;
          const s = L[an];
          s[f] = W24.klemm(s[f] + +b.dataset.v, f == "ab" || f == "unten" ? 0 : 5, grenze(s, f));
          // Der Schnitt bleibt im Holz
          if (s.ab != null) s.ab = Math.min(s.ab, m[0] - s.breite);
          if (s.unten != null) s.unten = Math.min(s.unten, m[1] - s.hoch);
        }
        zeig();
      };
      el.querySelector(".pr").onclick = () => {
        if (fertig) return;
        if (!L.length)
          return k.melde("Noch ist dein Teil ein Quader. Klicke zuerst auf eine Veränderung.", "nein");
        if (abdruck(koerper(L, m)) == abdruck(koerper(r.soll, m))) {
          fertig = true;
          el.querySelector(".w24-sg-werk").hidden = true;
          liste.hidden = true;
          knopf.remove();
          k.stand(n + 1);
          k.melde(`<b class="gut">Passt wie angegossen!</b> ${r.danach || ""}`, "ja");
          if (n + 1 == d.runden.length) return gut();
          return k.weiter("Weiter", () => (n++, runde()));
        }
        k.melde(rat(), "nein");
      };
      // Sagt möglichst genau, was noch nicht stimmt
      function rat() {
        const zahl = A => Object.keys(ART).map(a => A.filter(s => s.art == a).length);
        const [ist, soll] = [zahl(L), zahl(r.soll)];
        const a = Object.keys(ART).findIndex((_, i) => ist[i] != soll[i]);
        if (a >= 0) {
          const N = Object.values(ART)[a].name;
          return ist[a] > soll[a]
            ? `So viele Schnitte der Art „${N}“ hat die Vorlage nicht.`
            : `Es fehlt noch etwas. Such auf dem linken Bild ${a == 2 ? "einen" : "eine"} <b>${N}</b>.`;
        }
        const frei = [...r.soll];
        for (const s of L) {
          const F = ART[s.art].felder;
          const gleich = x => F.filter(f => x[f] == s[f]).length;
          const P = frei.filter(x => x.art == s.art).sort((x, y) => gleich(y) - gleich(x))[0];
          const f = F.find(x => P[x] != s[x]);
          if (f) return `${ART[s.art].name}: ${FELD[f]} stimmt noch nicht.`;
          frei.splice(frei.indexOf(P), 1);
        }
        return "Fast! Vergleiche die Vorderseite Stück für Stück.";
      }
      el.w24rat = () =>
        fertig
          ? "Dieses Teil ist fertig."
          : L.length
            ? rat()
            : `Beginne mit: <b>${ART[r.soll[0].art].name}</b>.`;
      zeig();
    }
    runde();
  },
  tipps: () => [
    "Schau dir die Vorderseite an. Jede Ecke, die fehlt, ist ein Schnitt.",
    el => el.querySelector(".wz")?.w24rat?.() || el.w24rat?.() || "Vergleiche beide Bilder.",
    el => el.querySelector(".wz")?.w24rat?.() || el.w24rat?.() || "Vergleiche beide Bilder.",
  ],
});

/* ---------- Körperpass ---------- */
SPIELKASTEN("w24", "koerperpass", {
  titel: "Körperpass",
  bau(el, d, gut, k) {
    let n = 0;
    let fehler = 0;
    const F = [
      ["ecken", "Ecken"],
      ["kanten", "Kanten"],
      ["flaechen", "Flächen"],
    ];
    el.innerHTML = `<div class="w24-kp"><div class="w24-kp-bild"></div><form class="w24-kp-pass"><p>Körperpass</p><label>Name<select><option value="">…</option>${d.namen.map(x => `<option>${x}</option>`).join("")}</select></label>${F.map(([f, t]) => `<label>${t}<input type="number" min="0" max="40" inputmode="numeric" data-f="${f}"></label>`).join("")}<button class="pr">Stempeln</button></form></div>${k.fuss(d.runden.length)}`;
    const T = W24.drehbar(el.querySelector(".w24-kp-bild"), d.runden[0].k, {
      verdeckt: true,
      farbe: d.farbe,
    });
    const wahl = el.querySelector("select");
    const I = [...el.querySelectorAll("input")];
    const alle = [wahl, ...I];
    const runde = () => {
      T.nimm(d.runden[n].k);
      T.hin(42, 28);
      alle.forEach(x => {
        x.value = "";
        x.className = "";
        x.disabled = false;
      });
      el.querySelector(".pr").disabled = false;
      k.melde("Dreh den Körper und zähle. Die gestrichelten Kanten liegen hinten.");
    };
    el.querySelector("form").onsubmit = e => {
      e.preventDefault();
      const r = d.runden[n];
      const z = KOERPER.zaehle(BLATT.hol(r.k));
      const ok = [wahl.value == r.name, ...F.map(([f], i) => +I[i].value == z[f] && I[i].value != "")];
      alle.forEach((x, i) => (x.className = ok[i] ? "ja" : x.value ? "nein" : ""));
      if (ok.includes(false)) {
        if (alle.every(x => x.value)) fehler++;
        return k.melde(
          alle.some(x => !x.value)
            ? "Fülle alle vier Felder aus."
            : "Rot markierte Felder stimmen noch nicht. Zähle erst unten, dann oben, dann dazwischen.",
          "nein",
        );
      }
      alle.forEach(x => (x.disabled = true));
      el.querySelector(".pr").disabled = true;
      k.stand(n + 1);
      const letzte = n + 1 == d.runden.length;
      k.melde(
        `<b class="gut">Gestempelt!</b> ${r.danach || ""} ${letzte ? k.sterne(1 - fehler / d.runden.length / 1.6) : ""}`,
        "ja",
      );
      if (letzte) return gut();
      k.weiter("Weiter", () => (n++, runde()));
    };
    runde();
  },
  tipps: () => [
    "Zähle in drei Durchgängen: zuerst alles, was unten liegt, dann alles, was oben liegt, zum Schluss alles dazwischen.",
    "Ein Prisma hat unten und oben die gleiche Fläche. Seinen Namen bekommt es von der Zahl der Ecken dieser Fläche. Eine Pyramide läuft oben in einer Spitze zusammen.",
  ],
});

/* ---------- Zeichendiktat ---------- */
SPIELKASTEN("w24", "diktat", {
  titel: "Geheimkarten",
  bau(el, d) {
    let an = -1;
    let offen = false;
    const zeig = () => {
      const c = d.karten[an];
      el.innerHTML = `<div class="w24-di"><div class="w24-di-wahl" role="group" aria-label="Karte aussuchen">${d.karten.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i == an}">${x.name}<small>${x.stufe}</small></button>`).join("")}</div><div class="w24-di-karte${offen ? " offen" : ""}">${
        an < 0
          ? "<p>Sucht euch eine Karte aus.</p>"
          : offen
            ? `${W24.bild(c, { alt: "Geheimes Teil mit Maßen" })}<button type="button" class="hell zu">Zudecken</button>`
            : '<p><b>Geheim!</b><br>Nur die Person, die beschreibt, darf jetzt hinschauen.</p><button type="button" class="auf">Aufdecken</button>'
      }</div></div>`;
      el.querySelectorAll("[data-i]").forEach(
        b =>
          (b.onclick = () => {
            an = +b.dataset.i;
            offen = false;
            zeig();
          }),
      );
      const w = el.querySelector(".auf,.zu");
      if (w) {
        w.onclick = () => {
          offen = !offen;
          zeig();
        };
      }
      dispatchEvent(new Event("resize"));
    };
    zeig();
  },
});

/* ---------- Kontrollmaß: die eigene Zeichnung nachmessen ---------- */
SPIELKASTEN("w24", "kontrollmass", {
  titel: "Kontrollmaß",
  bau(el, d, gut, k) {
    const { BLICK, papier, blick } = KOERPER;
    const G = Math.PI / 180;
    const schief = (a, b, t) =>
      blick([Math.cos(a * G), -Math.cos(b * G) * t, 0], [Math.sin(a * G), Math.sin(b * G) * t, 1]);
    const weit = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const teil = d.k && BLATT.hol(d.k);
    const L = d.tafel && BLATT.lage(teil);
    const ort = (p, b) => {
      if (d.flach) return p;
      if (L) {
        const [x, y] = papier(BLICK[p[0]], p[1]);
        return [x + L[p[0]][0], y + L[p[0]][1]];
      }
      return papier(b, p);
    };
    const mass = b => weit(ort(d.a, b), ort(d.b, b));
    const soll = mass(BLICK[d.blick]);
    // Typische Fehler: Passt die gemessene Zahl dazu, gibt es den passenden Rat
    const FALLEN = {
      iso: [
        [
          () => schief(30, 30, 0.5),
          "Hast du die Tiefe halbiert? In der Isometrie bleibt sie in voller Länge.",
        ],
        [() => schief(45, 45, 1), "Das sieht nach 45° aus. In der Isometrie sind es links und rechts 30°."],
        [
          () => schief(60, 60, 1),
          "Deine Linien sind zu steil. Der Winkel zur Waagrechten ist 30°, nicht 60°.",
        ],
      ],
      dim: [
        [() => schief(7, 42, 1), "Hast du vergessen, die Tiefe zu halbieren?"],
        [() => schief(42, 7, 0.5), "Hast du 7° und 42° vertauscht? Die Breite bekommt 7°, die Tiefe 42°."],
        [() => schief(0, 42, 0.5), "Die Breite steigt leicht an, im Winkel von 7°."],
      ],
      kab: [
        [
          () => blick([1, Math.cos(45 * G), 0], [0, Math.sin(45 * G), 1]),
          "Hast du vergessen, die Tiefe zu halbieren?",
        ],
        [
          () => blick([1, Math.cos(30 * G) / 2, 0], [0, Math.sin(30 * G) / 2, 1]),
          "Die Tiefe bekommt einen Winkel von 45°, nicht 30°.",
        ],
      ],
    };
    const fallen = [
      ...(FALLEN[d.blick] || []).map(([b, t]) => [mass(b()), t]),
      ...(d.fallen || []),
      [soll / 10, "Das ist die Länge in Zentimetern. Gib sie in <b>Millimetern</b> an."],
    ].filter(([w]) => Math.abs(w - soll) > 3);
    const punkte = Z => {
      const [a, b] = [ort(d.a, BLICK[d.blick]), ort(d.b, BLICK[d.blick])];
      Z.linie(...a, ...b, "strich", { farbe: "#d8342a", breite: 0.7 });
      const l = weit(a, b);
      [
        [a, "A", -1],
        [b, "B", 1],
      ].forEach(([p, t, v]) => {
        Z.kreis(...p, 1.7, { fuell: "#d8342a", farbe: "#fff", breite: 0.4 });
        Z.text(p[0] + ((b[0] - a[0]) / l) * 5.5 * v, p[1] + ((b[1] - a[1]) / l) * 5.5 * v - 2.1, t, {
          gross: 6,
          fett: true,
          farbe: "#d8342a",
        });
      });
    };
    const o = { dazu: punkte, alt: "Deine Zeichnung mit den Punkten A und B" };
    const svg = d.flach
      ? BLATT.flach({ ...d.flach, mass: [], ...o })
      : d.tafel
        ? BLATT.dreitafel(teil, { ...o, namen: false })
        : BLATT.bild(teil, { blick: d.blick, verdeckt: d.verdeckt, farbe: "weiss", ...o });
    let n = 0;
    el.innerHTML = `<div class="w24-km"><figure>${svg}</figure><div><p class="w24-t">Nimm das Lineal und miss auf <b>deinem Blatt</b>, wie weit A und B voneinander entfernt sind. Miss auf den Millimeter genau.</p><form class="sp-ein"><label>A bis B: <input type="text" inputmode="decimal" autocomplete="off" aria-label="Abstand von A nach B in Millimetern"></label> mm <button>Prüfen</button></form></div></div>${k.fuss(0, "Stimmt dieses eine Maß, dann stimmen fast immer auch die anderen.")}`;
    const I = el.querySelector("input");
    el.querySelector("form").onsubmit = e => {
      e.preventDefault();
      const w = parseFloat(I.value.replace(",", ".").replace(/[^\d.]/g, ""));
      if (!w) return k.melde("Schreib eine Zahl in das Feld, zum Beispiel 47.", "nein");
      const ab = Math.abs(w - soll);
      if (ab <= 2.2) {
        I.disabled = true;
        el.querySelector("form button").disabled = true;
        k.melde(
          `<b class="gut">${ab <= 1 ? "Meisterhaft genau!" : "Gut gezeichnet!"}</b> Richtig sind ${W24.komma(soll)} mm. ${d.danach || ""}`,
          "ja",
        );
        return gut();
      }
      n++;
      const f = fallen.find(([x]) => Math.abs(x - w) <= 1.6);
      k.melde(
        `${f ? f[1] : ab < 6 ? "Knapp daneben. Prüfe zuerst die Winkel und dann alle Längen vom Startpunkt aus." : "Das passt noch nicht. Miss deine Zeichnung Schritt für Schritt nach."}${n > 2 ? ` Richtig wären ${W24.komma(soll, 0)} mm. Findest du die Stelle, an der es schiefging?` : ""}`,
        "nein",
      );
      I.select();
    };
  },
  tipps: () => [
    "Leg das Lineal so an, dass die Null genau auf A liegt. Lies bei B ab.",
    "Stimmt das Maß nicht? Miss zuerst Breite, Höhe und Tiefe nach und danach die Winkel.",
  ],
});

/* ---------- Klappkiste: So entsteht das Dreitafelbild ----------
   Der Körper steht vor drei Wänden: hinten (Vorderansicht), rechts (Seitenansicht von links), unten (Draufsicht).
   Der Regler wirft zuerst die Ansichten an die Wände und klappt dann rechte Wand und Boden auf. */
SPIELKASTEN("w24", "klappkiste", {
  titel: "Klappkiste",
  bau(el, d, gut, k) {
    const teil = BLATT.hol(d.k);
    const [B, T, H] = BLATT.groesse(teil).map(x => x[1]);
    const g = d.abstand || 14;
    const O = [B + g, T + g, -g]; // Ecke, in der sich die drei Wände treffen
    const rand = 8;
    let t = 0; // 0 Körper, 1 Ansichten an den Wänden, 2 alles aufgeklappt
    const { linien, papier, BLICK, dreh } = KOERPER;
    const L = Object.fromEntries(["va", "sa", "ds"].map(a => [a, linien(teil, BLICK[a])]));
    // Punkt einer Ansicht → Punkt im Raum, w ist der Winkel, um den schon aufgeklappt ist (0 bis 90 Grad)
    const wand = {
      va: ([x, z]) => [x, O[1], z],
      // Die Seitenansicht zählt die Tiefe rückwärts: x = −y
      sa: ([x, z], w) => {
        const q = O[1] + x; // Abstand vom Scharnier
        return [O[0] + q * Math.sin(w), O[1] - q * Math.cos(w), z];
      },
      ds: ([x, y], w) => {
        const q = O[1] - y;
        return [x, O[1] - q * Math.cos(w), O[2] - q * Math.sin(w)];
      },
    };
    const ecken = {
      va: [
        [-rand, O[2]],
        [O[0], O[2]],
        [O[0], H + rand],
        [-rand, H + rand],
      ],
      sa: [
        [-O[1], O[2]],
        [rand, O[2]],
        [rand, H + rand],
        [-O[1], H + rand],
      ],
      ds: [
        [-rand, -rand],
        [O[0], -rand],
        [O[0], O[1]],
        [-rand, O[1]],
      ],
    };
    const TEXT = [
      "Das Teil steht in einer Ecke mit drei Wänden. Schieb den Regler nach rechts.",
      "Jede Wand bekommt eine Ansicht. Hinten: So sieht das Teil <b>von vorne</b> aus. Rechts: So sieht es <b>von links</b> aus. Unten: So sieht es <b>von oben</b> aus.",
      "Jetzt werden der Boden und die rechte Wand aufgeklappt, wie bei einem Karton.",
      "Fertig ist das <b>Dreitafelbild</b>. Deshalb steht die Seitenansicht von links rechts daneben und die Draufsicht unter der Vorderansicht.",
    ];
    el.innerHTML = `<div class="w24-kk"><div class="w24-kk-bild"></div><div class="w24-kk-regler"><button type="button" class="hell" data-t="0">Teil</button><button type="button" class="hell" data-t="1">Ansichten</button><button type="button" class="hell" data-t="2">Aufklappen</button><input type="range" min="0" max="200" value="0" aria-label="Vom Teil zum Dreitafelbild"></div></div>${k.fuss(0, TEXT[0])}`;
    const feld = el.querySelector(".w24-kk-bild");
    const R = el.querySelector("input");
    let stufe = 0;
    const glatt = x => x * x * (3 - 2 * x);
    function zeichne() {
      const a = Math.min(1, t); // Ansichten erscheinen
      const u = glatt(Math.max(0, t - 1)); // aufklappen
      const w = (u * Math.PI) / 2;
      const b = dreh(40 * (1 - u), 26 * (1 - u));
      const Z = BLATT.zeichnung();
      const mitte = [
        (O[0] - rand) / 2 + (u * O[1]) / 2,
        O[1] / 2 + (u * O[1]) / 2,
        (H - g) / 2 - (u * O[1]) / 2 - 2,
      ];
      const m = papier(b, mitte);
      const p = q => {
        const [x, y] = papier(b, q);
        return [x - m[0], y - m[1]];
      };
      ["ds", "va", "sa"].forEach(s => {
        Z.flaeche(
          ecken[s].map(q => p(wand[s](q, w))),
          BLATT.SEITE[s].hell + "66",
          { rand: BLATT.SEITE[s].farbe, breite: 0.9 },
        );
        const da = W24.klemm(a * 1.25 - 0.25, 0, 1);
        if (!da) return;
        Z.roh(`<g opacity="${da.toFixed(2)}">`);
        L[s].forEach(l =>
          Z.linie(...p(wand[s]([l[0], l[1]], w)), ...p(wand[s]([l[2], l[3]], w)), l[4] ? "voll" : "strich", {
            breite: l[4] ? 1.2 : 0.7,
          }),
        );
        Z.roh("</g>");
      });
      // Lichtstrahlen von den Ecken zu den Wänden
      if (a > 0 && u == 0) {
        Z.roh(`<g opacity="${(a < 1 ? a : 0.55).toFixed(2)}">`);
        teil.E.forEach(([x, y, z]) => {
          Z.linie(...p([x, y, z]), ...p([x, y + (O[1] - y) * a, z]), "duenn", {
            farbe: BLATT.SEITE.va.farbe,
            breite: 0.3,
          });
          Z.linie(...p([x, y, z]), ...p([x + (O[0] - x) * a, y, z]), "duenn", {
            farbe: BLATT.SEITE.sa.farbe,
            breite: 0.3,
          });
          Z.linie(...p([x, y, z]), ...p([x, y, z + (O[2] - z) * a]), "duenn", {
            farbe: BLATT.SEITE.ds.farbe,
            breite: 0.3,
          });
        });
        Z.roh("</g>");
      }
      if (u < 0.6) {
        Z.roh(`<g opacity="${(1 - u / 0.6).toFixed(2)}">`);
        BLATT.male(Z, teil, { blick: b, farbe: "seiten", ort: [-m[0], -m[1]], dick: 1 });
        Z.roh("</g>");
      }
      if (u > 0.85) {
        ["va", "sa", "ds"].forEach(s => {
          const q = p(
            wand[s](s == "va" ? [B / 2, H + 1.5] : s == "sa" ? [-T / 2, H + 1.5] : [B / 2, -rand + 1], w),
          );
          Z.text(q[0], q[1], BLATT.SEITE[s].name, { gross: 4.6, fett: true, farbe: BLATT.SEITE[s].farbe });
        });
      }
      const q = Math.max(O[0] + rand, H + g + rand) * 0.98 + 8;
      feld.innerHTML = Z.svg({ box: [-q * 1.18, -q * 0.84, q * 1.18, q * 0.84], rand: 0 });
      const s = t < 0.15 ? 0 : t <= 1.02 ? 1 : t < 1.97 ? 2 : 3;
      if (s != stufe) {
        stufe = s;
        k.melde(TEXT[s], s == 3 ? "ja" : "");
        if (s == 3) gut();
      }
    }
    let lauf = 0;
    R.oninput = () => {
      lauf++;
      t = R.value / 100;
      zeichne();
    };
    el.querySelectorAll("[data-t]").forEach(
      b =>
        (b.onclick = () => {
          const [von, nach, t0, id] = [t, +b.dataset.t, performance.now(), ++lauf];
          const zeit = k.ruhig() ? 1 : 900 * Math.max(0.4, Math.abs(nach - von));
          (function schritt() {
            if (id != lauf || !el.isConnected) return;
            const x = Math.min(1, (performance.now() - t0) / zeit);
            t = von + (nach - von) * x;
            R.value = t * 100;
            zeichne();
            if (x < 1) requestAnimationFrame(schritt);
          })();
        }),
    );
    zeichne();
  },
});

/* ---------- Welche Ansicht gehört wohin? ---------- */
SPIELKASTEN("w24", "ansichten", {
  titel: "Drei Ansichten",
  bau(el, d, gut, k) {
    const S = BLATT.SEITE;
    let n = 0;
    let fehler = 0;
    function runde() {
      const r = d.runden[n];
      const teil = BLATT.hol(r.k);
      const karte = (x, a) => BLATT.bild(x, { blick: a, verdeckt: true, farbe: "weiss", dick: 1.1 });
      const K = k.misch([
        ...["va", "sa", "ds"].map(a => ({ a, svg: karte(teil, a) })),
        ...r.falsch.map(([x, a]) => ({ a: "", svg: karte(x || teil, a) })),
      ]);
      const lage = { va: null, sa: null, ds: null };
      let an = null;
      el.innerHTML = `<div class="w24-an"><figure>${BLATT.bild(teil, { farbe: r.farbe || "holz", pfeile: true, alt: "Raumbild mit Pfeilen für die Blickrichtungen" })}</figure><div><div class="w24-an-tafel">${["va", "sa", "ds"].map(a => `<button type="button" class="${a}" data-platz="${a}" style="--f:${S[a].farbe}"><b>${S[a].name}</b><span></span></button>`).join("")}</div><div class="w24-an-karten">${K.map((c, i) => `<button type="button" data-i="${i}" aria-label="Karte ${i + 1}">${c.svg}</button>`).join("")}</div></div></div>${k.fuss(d.runden.length, n ? "" : "Klicke eine Karte an und dann den Platz, an den sie gehört.")}`;
      k.stand(n);
      const karten = [...el.querySelectorAll("[data-i]")];
      const plaetze = [...el.querySelectorAll("[data-platz]")];
      const zeig = () => {
        karten.forEach((b, i) => {
          b.classList.toggle("an", an === i);
          b.classList.toggle("weg", Object.values(lage).includes(i));
        });
        plaetze.forEach(p => {
          const i = lage[p.dataset.platz];
          p.lastElementChild.innerHTML = i == null ? "" : K[i].svg;
          p.classList.remove("nein", "ja");
          p.classList.toggle("wartet", an != null && i == null);
        });
      };
      const pruef = () => {
        if (Object.values(lage).includes(null)) return;
        const falsch = plaetze.filter(p => K[lage[p.dataset.platz]].svg != karte(teil, p.dataset.platz));
        plaetze.forEach(p => p.classList.add(falsch.includes(p) ? "nein" : "ja"));
        if (falsch.length) {
          fehler++;
          k.melde(
            `${falsch.length == 1 ? `Die <b>${S[falsch[0].dataset.platz].name}</b> stimmt` : `${falsch.length} Ansichten stimmen`} noch nicht. Klicke ${falsch.length == 1 ? "sie" : "sie nacheinander"} an, um die Karte zurückzulegen.`,
            "nein",
          );
          return;
        }
        [...karten, ...plaetze].forEach(b => (b.disabled = true));
        k.stand(n + 1);
        const letzte = n + 1 == d.runden.length;
        k.melde(
          `<b class="gut">Alle drei richtig!</b> ${r.danach || ""} ${letzte ? k.sterne(1 - fehler / d.runden.length / 2) : ""}`,
          "ja",
        );
        if (letzte) return gut();
        k.weiter("Weiter", () => (n++, runde()));
      };
      karten.forEach(
        (b, i) =>
          (b.onclick = () => {
            if (Object.values(lage).includes(i)) return;
            an = an === i ? null : i;
            zeig();
          }),
      );
      plaetze.forEach(
        p =>
          (p.onclick = () => {
            const a = p.dataset.platz;
            if (an != null) {
              lage[a] = an;
              an = null;
              zeig();
              return pruef();
            }
            if (lage[a] != null) {
              an = lage[a];
              lage[a] = null;
              return zeig();
            }
            k.melde("Klicke zuerst eine Karte an.");
          }),
      );
      el.w24zeig = () => {
        const a = ["va", "sa", "ds"].find(x => lage[x] == null || K[lage[x]].svg != karte(teil, x));
        if (!a) return "Alle drei Ansichten stimmen.";
        const i = K.findIndex(c => c.a == a);
        ["va", "sa", "ds"].forEach(x => lage[x] === i && (lage[x] = null));
        lage[a] = i;
        an = null;
        zeig();
        setTimeout(pruef, 400);
        return `Die <b>${S[a].name}</b> liegt jetzt richtig.`;
      };
      zeig();
      k.passt();
    }
    runde();
  },
  tipps: () => [
    "Stell dir vor, du stehst genau dort, wo der Pfeil anfängt. Was in dieser Richtung hintereinander liegt, siehst du als eine Linie.",
    "Prüfe zuerst den Umriss: Ist er ein Rechteck, oder fehlt eine Ecke? Danach zählst du die Linien im Inneren.",
    el => el.querySelector(".wz")?.w24zeig?.() || "Vergleiche Umriss und Linien.",
  ],
});

/* ---------- Fehler in der Zeichnung ---------- */
SPIELKASTEN("w24", "fehler", {
  titel: "Prüfzeichnung",
  bau(el, d, gut, k) {
    let n = 0;
    let daneben = 0;
    function runde() {
      const r = d.runden[n];
      const teil = BLATT.hol(r.k);
      // Alle Linien der richtigen Zeichnung, danach werden die Fehler eingebaut
      let L;
      if (r.tafel) {
        const lage = BLATT.lage(teil);
        L = ["va", "sa", "ds"].flatMap(a =>
          KOERPER.linien(teil, KOERPER.BLICK[a]).map(([a1, b1, a2, b2, s]) => [
            a1 + lage[a][0],
            b1 + lage[a][1],
            a2 + lage[a][0],
            b2 + lage[a][1],
            s ? "voll" : "strich",
          ]),
        );
      } else {
        L = KOERPER.linien(teil, KOERPER.BLICK[r.blick || "iso"])
          .filter(l => l[4] || r.verdeckt)
          .map(l => [...l.slice(0, 4), l[4] ? "voll" : "strich"]);
      }
      const nah = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.6;
      const selbe = (a, b) =>
        (nah([a[0], a[1]], [b[0], b[1]]) && nah([a[2], a[3]], [b[2], b[3]])) ||
        (nah([a[0], a[1]], [b[2], b[3]]) && nah([a[2], a[3]], [b[0], b[1]]));
      const punkt = p => {
        if (!Array.isArray(p[1])) return p;
        const [a, q] = p; // ["va", [x, y, z]]
        const [x, y] = KOERPER.papier(KOERPER.BLICK[a], q);
        const o = r.tafel ? BLATT.lage(teil)[a] : [0, 0];
        return [x + o[0], y + o[1]];
      };
      const F = r.falsch.map(f => ({ ...f, l: [...punkt(f.l[0]), ...punkt(f.l[1])], da: false }));
      F.forEach(f => (L = L.filter(l => !selbe(l, f.l))));
      const alle = [...L.map(l => ({ l })), ...F.map(f => ({ l: [...f.l, f.art], f }))];
      el.innerHTML = `<div class="w24-fe">${r.vor === false ? "" : `<figure class="w24-fe-vor">${BLATT.bild(teil, { farbe: "holz", pfeile: r.tafel ? true : undefined })}<figcaption>So sieht das Teil aus</figcaption></figure>`}<div class="w24-fe-blatt"></div></div>${k.fuss(d.runden.length, r.t || "In der Zeichnung steckt ein Fehler. Klicke auf die Linie, die nicht stimmt, oder auf die Stelle, an der eine Linie fehlt.")}`;
      k.stand(n);
      const feld = el.querySelector(".w24-fe-blatt");
      let zu = false;
      let blink = null;
      const zeichne = () => {
        const Z = BLATT.zeichnung();
        if (r.tafel) BLATT.kreuz(Z, teil, { weit: 6 });
        if (blink) Z.linie(...blink.l.slice(0, 4), "voll", { farbe: "#ffd21f", breite: 3.6 });
        alle.forEach(({ l, f }) => {
          if (f?.da) {
            // verbessert: so gehört es
            Z.linie(...l.slice(0, 4), "voll", { farbe: "#bfe8a8", breite: 3.6 });
            if (f.soll) Z.linie(...l.slice(0, 4), f.soll);
          } else if (l[4]) Z.linie(...l);
        });
        feld.innerHTML = Z.svg({ rand: 4 });
      };
      zeichne();
      feld.onclick = e => {
        if (zu) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
          feld.querySelector("svg").getScreenCTM().inverse(),
        );
        const [x, y] = [p.x, -p.y];
        const weit = ({ l: [a, b, c, g] }) => {
          const v = [c - a, g - b];
          const t = W24.klemm(((x - a) * v[0] + (y - b) * v[1]) / (v[0] ** 2 + v[1] ** 2), 0, 1);
          return Math.hypot(x - a - v[0] * t, y - b - v[1] * t);
        };
        const treffer = alle
          .filter(a => !a.f?.da)
          .map(a => [weit(a), a])
          .sort((a, b) => a[0] - b[0]);
        // Liegen Linien dicht beieinander, zählt der Fehler
        const f = treffer.find(([w, a]) => a.f && w < 5 && w < treffer[0][0] + 1.6);
        blink = null;
        if (f) {
          f[1].f.da = true;
          const rest = F.filter(q => !q.da).length;
          if (rest)
            k.melde(
              `<b class="gut">Gefunden!</b> ${f[1].f.warum} Es gibt noch ${rest == 1 ? "einen Fehler" : `${rest} Fehler`}.`,
              "ja",
            );
          else {
            zu = true;
            k.stand(n + 1);
            const letzte = n + 1 == d.runden.length;
            k.melde(
              `<b class="gut">Gefunden!</b> ${f[1].f.warum} ${letzte ? k.sterne(1 - daneben / d.runden.length / 2.5) : ""}`,
              "ja",
            );
            if (letzte) gut();
            else k.weiter("Weiter", () => (n++, runde()));
          }
        } else if (treffer[0][0] < 5) {
          daneben++;
          blink = treffer[0][1];
          k.melde("Diese Linie ist in Ordnung. Such weiter.", "nein");
        }
        zeichne();
      };
      el.w24zeig = () => {
        const f = alle.find(a => a.f && !a.f.da);
        if (!f) return "Alle Fehler sind gefunden.";
        blink = f;
        zeichne();
        return "Schau dir die gelbe Stelle an und klicke darauf.";
      };
      k.passt();
    }
    runde();
  },
  tipps: () => [
    "Geh Kante für Kante durch: Ist sie da? Sieht man sie, oder liegt sie hinten? Passt die Linienart?",
    el => el.querySelector(".wz")?.w24zeig?.() || "Geh Kante für Kante durch.",
  ],
});

/* ---------- Würfelbau: vom Plan zum Körper ----------
   plan: Zeilen von hinten nach vorne, jede Ziffer ist die Höhe eines Turms, zum Beispiel ["21", "10"] */
SPIELKASTEN("w24", "wuerfelbau", {
  titel: "Vom Plan zum Körper",
  bau(el, d, gut, k) {
    const E = 10;
    const S = BLATT.SEITE;
    let n = 0;
    const koerper = P => {
      const T = P.length;
      const da = P.flatMap((z, i) =>
        [...z]
          .map((h, x) => +h && ["q", x * E, (x + 1) * E, (T - 1 - i) * E, (T - i) * E, 0, h * E])
          .filter(Boolean),
      );
      return da.length ? { da } : null;
    };
    const ansicht = (o, a) =>
      o &&
      KOERPER.linien(BLATT.hol(o), KOERPER.BLICK[a])
        .map(l => l.map(x => (typeof x == "number" ? Math.round(x) : x)).join())
        .sort()
        .join("|");
    function runde() {
      const r = d.runden[n];
      const ziel = koerper(r.plan);
      const soll = Object.fromEntries(["va", "sa", "ds"].map(a => [a, ansicht(ziel, a)]));
      const [T, B] = [r.plan.length, r.plan[0].length];
      const max = r.max || 3;
      let P = Array.from({ length: T }, () => Array(B).fill(0));
      let fertig = false;
      el.innerHTML = `<div class="w24-wb"><div class="w24-wb-plan">${["va", "sa", "ds"].map(a => `<figure class="${a}" style="--f:${S[a].farbe}"><figcaption>${S[a].name}</figcaption>${BLATT.bild(ziel, { blick: a, verdeckt: true, farbe: "weiss", dick: 1 })}</figure>`).join("")}</div><div class="w24-wb-bau"><div class="w24-wb-bild"></div><div class="w24-wb-grund" style="--n:${B}" role="group" aria-label="Grundriss von oben, unten ist vorne">${P.flatMap((z, i) => z.map((_, x) => `<button type="button" data-z="${i}" data-x="${x}"></button>`)).join("")}</div><small>vorne</small></div></div>${k.fuss(d.runden.length, n ? "Nächster Plan. Am besten fängst du wieder mit der Draufsicht an." : `Klicke im Grundriss auf ein Feld: Jeder Klick stapelt einen Würfel dazu. Nach ${max} geht es wieder bei 0 los.`)}`;
      k.stand(n);
      const zeig = () => {
        const z = P.map(x => x.join(""));
        const o = koerper(z);
        const boden = Z => {
          // Der Boden bleibt immer gleich groß, damit das Bild nicht springt
          const q = p =>
            KOERPER.papier(
              KOERPER.BLICK.iso,
              p.map(x => x * E),
            );
          Z.flaeche(
            [
              [0, 0, 0],
              [B, 0, 0],
              [B, T, 0],
              [0, T, 0],
            ].map(q),
            "#e6eef2",
            { rand: "#9fb2bd", breite: 0.5 },
          );
          for (let x = 1; x < B; x++)
            Z.linie(...q([x, 0, 0]), ...q([x, T, 0]), "duenn", { farbe: "#9fb2bd" });
          for (let y = 1; y < T; y++)
            Z.linie(...q([0, y, 0]), ...q([B, y, 0]), "duenn", { farbe: "#9fb2bd" });
          [
            [0, 0, max],
            [0, T, max],
            [B, 0, max],
            [B, T, max],
          ].forEach(p => Z.nimm(...q(p)));
        };
        if (o) el.querySelector(".w24-wb-bild").innerHTML = BLATT.bild(o, { unter: boden, farbe: "holz" });
        else {
          const Z = BLATT.zeichnung();
          boden(Z);
          el.querySelector(".w24-wb-bild").innerHTML = Z.svg();
        }
        el.querySelectorAll(".w24-wb-grund button").forEach(b => {
          const h = P[b.dataset.z][b.dataset.x];
          b.textContent = h || "";
          b.className = "h" + h;
          b.setAttribute(
            "aria-label",
            `Reihe ${+b.dataset.z + 1} von hinten, Spalte ${+b.dataset.x + 1}: ${h} Würfel`,
          );
        });
        const ok = ["va", "sa", "ds"].filter(a => {
          const j = !!o && ansicht(o, a) == soll[a];
          el.querySelector(`.w24-wb-plan .${a}`).classList.toggle("ja", j);
          return j;
        });
        if (ok.length == 3 && !fertig) {
          fertig = true;
          el.querySelectorAll(".w24-wb-grund button").forEach(b => (b.disabled = true));
          k.stand(n + 1);
          k.melde(`<b class="gut">Der Plan ist gebaut!</b> ${r.danach || ""}`, "ja");
          if (n + 1 == d.runden.length) return gut();
          k.weiter("Weiter", () => (n++, runde()));
        } else if (!fertig && o) {
          k.melde(
            ok.length
              ? `${ok.map(a => S[a].name).join(" und ")} ${ok.length > 1 ? "stimmen" : "stimmt"} schon.`
              : "Noch stimmt keine Ansicht ganz. Bau weiter!",
          );
        }
      };
      el.querySelectorAll(".w24-wb-grund button").forEach(
        b =>
          (b.onclick = () => {
            const [z, x] = [+b.dataset.z, +b.dataset.x];
            P[z][x] = (P[z][x] + 1) % (max + 1);
            zeig();
          }),
      );
      el.w24zeig = () => {
        for (let z = 0; z < T; z++) {
          for (let x = 0; x < B; x++) {
            if (P[z][x] != +r.plan[z][x]) {
              P[z][x] = +r.plan[z][x];
              zeig();
              return `Ein Turm steht jetzt richtig: Reihe ${z + 1} von hinten, Spalte ${x + 1}, Höhe ${r.plan[z][x]}.`;
            }
          }
        }
        return "Alle Türme stehen richtig.";
      };
      zeig();
      k.passt();
    }
    runde();
  },
  tipps: () => [
    "Fang mit der <b>Draufsicht</b> an. Sie zeigt dir, auf welchen Feldern überhaupt etwas steht.",
    "Die <b>Vorderansicht</b> verrät für jede Spalte, wie hoch der höchste Turm ist. Die <b>Seitenansicht</b> verrät dasselbe für jede Reihe.",
    el => el.querySelector(".wz")?.w24zeig?.() || "Vergleiche die drei Ansichten.",
  ],
});

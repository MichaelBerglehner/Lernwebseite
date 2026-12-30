/* Werkzeuge für Modul 1.5 (Einführung in die Bildbearbeitung):
   bildstellen    Stellen in einem Bild finden, auf Wunsch mit Regler zwischen vorher und heute
   bildausschnitt Einen Rahmen über ein Bild schieben, bis der Ausschnitt zur Überschrift passt
   pixellupe      Mit der Lupe einzelne Pixel und ihre Farbwerte ansehen
   pixelcode      Ein Raster nach Code ausmalen
   bauplan        Zahlen in einer Vektorgrafik ändern
   gross          Dasselbe Bild als Pixelgrafik und als Vektorgrafik vergrößern
   beratung       Kundinnen und Kunden beraten: erst entscheiden, dann begründen
   bilderraten    Motive mit so wenigen Pixeln wie möglich erkennen
   zoll           Wie dicht liegen die Pixel beim Drucken?
   lampen         Rotes, grünes und blaues Licht mischen
   patronen       Druckfarben mischen
   farbtiefe      Dasselbe Bild mit 2 bis 16,7 Millionen Farben
   durchsichtig   Ausgeschnittene Figur als JPG, GIF und PNG
   formate        Dateigrößen echter Bilder in vier Formaten vergleichen
   spiegelbrief   Einen Brief drehen und spiegeln, bis man ihn lesen kann
   dunkelkammer   Ein dunkles Foto aufhellen und etwas darin finden
   achse          Ein Säulendiagramm mit verschobener Achse
   spur           Beweisstück ansehen, Fragen beantworten, Verdächtige ausschließen

   In den Inhalten heißt der Schritt { art: "spiel", name: "pixelcode", daten: {...} }. Er zählt als Aufgabe, sobald
   alles gelöst ist. daten.spur ist die Nummer der Spur, die es dafür gibt (js/bilder/pixakothek.js). */
{
  const melde = (el, t, art = "") => {
    const m = el.querySelector(".satz");
    m.className = "satz " + art;
    m.innerHTML = t;
    dispatchEvent(new Event("resize"));
  };
  const neu = (name, o) =>
    (WERKZEUGE[name] = {
      klasse: "w15",
      ...o,
      bau(el, d, gut) {
        let da = false;
        o.bau(el, d || {}, () => {
          if (da) return;
          da = true;
          if (d?.spur) {
            PIXAKOTHEK.spur(d.spur);
            const z = el.querySelector(".w15-zettel");
            z.innerHTML = PIXAKOTHEK.zettel(d.spur);
            z.hidden = false;
          }
          gut?.();
          dispatchEvent(new Event("resize"));
        });
      },
    });
  const punkte = (n, da) =>
    `<span class="w15-stand" role="img" aria-label="${da} von ${n} geschafft">${Array.from({ length: n }, (_, i) => `<i class="${i < da ? "ja" : ""}"></i>`).join("")}</span>`;
  const fuss = (n, t) =>
    `<div class="w15-fuss">${n ? punkte(n, 0) : ""}<p class="satz" role="status">${t}</p></div><div class="w15-zettel" hidden></div>`;
  const zaehlt = (el, n, da) => (el.querySelector(".w15-stand").outerHTML = punkte(n, da));
  const zwischen = (x, a, b) => Math.min(b, Math.max(a, x));
  const gross = z => z.toLocaleString("de-DE").replace(/\./g, " ");
  const leinwand = (b, h) => {
    const c = document.createElement("canvas");
    c.width = b;
    c.height = h;
    return c;
  };
  const lade = src =>
    new Promise((ja, nein) => {
      const b = new Image();
      b.onload = () => ja(b);
      b.onerror = nein;
      b.src = src;
    });
  const lies = (c, g = c.getContext("2d")) => g.getImageData(0, 0, c.width, c.height);
  // Bild auf eine Leinwand mit höchstens b Pixeln Breite, vor weißem Grund
  const alsLeinwand = (bild, b, grund = "#fff") => {
    const m = Math.min(1, b / bild.naturalWidth);
    const c = leinwand(Math.round(bild.naturalWidth * m), Math.round(bild.naturalHeight * m));
    const g = c.getContext("2d");
    if (grund) {
      g.fillStyle = grund;
      g.fillRect(0, 0, c.width, c.height);
    }
    g.imageSmoothingQuality = "high";
    g.drawImage(bild, 0, 0, c.width, c.height);
    return c;
  };
  const rgbVon = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const knoepfe = (L, name = "w") =>
    L.map((t, i) => `<button type="button" data-${name}="${i}">${t}</button>`).join("");

  /* ---------- Stellen in einem Bild finden ---------- */
  // stellen: [x, y, r, Text], alles in Prozent. x und r beziehen sich auf die Breite, y auf die Höhe.
  // Zwei gleichwertige Orte: { o: [[x, y, r], [x, y, r]], t: Text }. Bei z stehen Orte, die auch zählen, aber keinen
  // Ring bekommen, zum Beispiel bei einem hohen Turm. geheim ist eine Stelle, die nicht mitzählt.
  neu("bildstellen", {
    titel: "Genau hinsehen",
    bau(el, d, gut) {
      const S = d.stellen.map(s => (s.o ? s : { o: [s], t: s[3] }));
      const da = new Set();
      el.innerHTML = `<div class="w15-st${d.hoch ? " hoch" : ""}"><div class="w15-bild${d.vorher ? " zwei" : ""}" style="--x:50%"><img src="${d.bild}" alt="${d.alt || ""}">${d.vorher ? `<img class="vorher" src="${d.vorher}" alt="">` : ""}<div class="w15-ringe"></div>${d.vorher ? '<i class="w15-griff"></i><b class="li">Vorher</b><b class="re">Heute</b>' : ""}</div>${d.vorher ? '<input type="range" class="w15-schieb" min="0" max="100" value="50" aria-label="Vorher und heute vergleichen">' : ""}${fuss(S.length, d.frage)}</div>`;
      const bild = el.querySelector(".w15-bild");
      el.querySelector(".w15-schieb")?.addEventListener("input", e =>
        bild.style.setProperty("--x", e.target.value + "%"),
      );
      bild.addEventListener("click", e => {
        const k = bild.getBoundingClientRect();
        const x = ((e.clientX - k.left) / k.width) * 100;
        const y = ((e.clientY - k.top) / k.height) * 100;
        const trifft = o => Math.hypot(x - o[0], ((y - o[1]) * k.height) / k.width) <= o[2];
        if (d.geheim && trifft(d.geheim)) {
          el.querySelector(".w15-ringe").insertAdjacentHTML(
            "beforeend",
            `<span class="geheim" style="left:${d.geheim[0]}%;top:${d.geheim[1]}%;width:${2 * d.geheim[2]}%"></span>`,
          );
          return melde(el, d.geheim[3], "ja");
        }
        const i = S.findIndex(s => [...s.o, ...(s.z || [])].some(trifft));
        if (i < 0) return melde(el, d.leer || "Hier hat sich nichts verändert. Such weiter.", "");
        if (da.has(i)) return melde(el, "Diese Stelle hast du schon.", "");
        da.add(i);
        el.querySelector(".w15-ringe").insertAdjacentHTML(
          "beforeend",
          S[i].o.map(o => `<span style="left:${o[0]}%;top:${o[1]}%;width:${2 * o[2]}%"></span>`).join(""),
        );
        zaehlt(el, S.length, da.size);
        const fertig = da.size == S.length;
        melde(el, S[i].t + (fertig && d.ende ? " " + d.ende : ""), "ja");
        if (fertig) gut();
      });
    },
  });

  /* ---------- Ausschnitt wählen ---------- */
  // rahmen: [Breite, Höhe] in Prozent des Bildes. ziele: { titel, x, y, tol, gut, sonst }, x und y sind die Mitte
  neu("bildausschnitt", {
    titel: "Ausschnitt wählen",
    bau(el, d, gut) {
      const [B, H] = d.rahmen;
      let x = 50 - B / 2;
      let y = 50 - H / 2;
      let i = 0;
      el.innerHTML = `<div class="w15-as"><div class="w15-gross"><img src="${d.bild}" alt="${d.alt || ""}" draggable="false"><div class="w15-rahmen" tabindex="0" role="slider" aria-label="Ausschnitt, mit den Pfeiltasten verschieben" aria-valuetext="" style="width:${B}%;height:${H}%"></div></div><div class="w15-blatt"><div class="w15-zeitung"><small>${d.zeitung || "Münchner Tierblatt"}</small><h4></h4><div class="w15-druck" style="aspect-ratio:${d.verhaeltnis}"></div></div><div>${fuss(d.ziele.length, d.frage || "Schieb den Rahmen über das große Bild, bis das Foto zur Überschrift passt.")}<p class="knoepfe"><button type="button" class="los">Abdrucken</button></p></div></div></div>`;
      const q = s => el.querySelector(s);
      const r = q(".w15-rahmen");
      const druck = q(".w15-druck");
      druck.style.backgroundImage = `url("${d.bild}")`;
      druck.style.backgroundSize = `${10000 / B}% ${10000 / H}%`;
      const zeig = () => {
        x = zwischen(x, 0, 100 - B);
        y = zwischen(y, 0, 100 - H);
        r.style.left = x + "%";
        r.style.top = y + "%";
        r.setAttribute("aria-valuetext", `${Math.round(x)} Prozent von links`);
        druck.style.backgroundPosition = `${(x / (100 - B)) * 100}% ${H < 100 ? (y / (100 - H)) * 100 : 0}%`;
      };
      const ziel = () => (q("h4").textContent = d.ziele[i].titel);
      let start = null;
      const bild = q(".w15-gross");
      bild.addEventListener("pointerdown", e => {
        const k = bild.getBoundingClientRect();
        const px = ((e.clientX - k.left) / k.width) * 100;
        const py = ((e.clientY - k.top) / k.height) * 100;
        if (px < x || px > x + B || py < y || py > y + H) {
          x = px - B / 2;
          y = py - H / 2;
          zeig();
        }
        start = { px, py, x, y, k };
        bild.setPointerCapture(e.pointerId);
      });
      bild.addEventListener("pointermove", e => {
        if (!start) return;
        x = start.x + ((e.clientX - start.k.left) / start.k.width) * 100 - start.px;
        y = start.y + ((e.clientY - start.k.top) / start.k.height) * 100 - start.py;
        zeig();
      });
      for (const n of ["pointerup", "pointercancel"]) bild.addEventListener(n, () => (start = null));
      r.addEventListener("keydown", e => {
        const s = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
        if (!s) return;
        e.preventDefault();
        e.stopPropagation();
        x += s[0];
        y += s[1];
        zeig();
      });
      q(".los").onclick = () => {
        const z = d.ziele[i];
        const t = z.tol || 7;
        if (Math.abs(x + B / 2 - z.x) > t || (z.y != null && Math.abs(y + H / 2 - z.y) > t * 1.6))
          return melde(el, z.sonst || "Das Foto passt noch nicht zu dieser Überschrift.", "nein");
        i++;
        zaehlt(el, d.ziele.length, i);
        if (i == d.ziele.length) {
          q(".los").hidden = true;
          melde(el, `${z.gut || "Passt!"} ${d.ende || ""}`, "ja");
          return gut();
        }
        melde(el, `${z.gut || "Passt!"} Jetzt die nächste Überschrift.`, "ja");
        ziel();
      };
      ziel();
      zeig();
    },
  });

  /* ---------- Pixellupe ---------- */
  // ziele: [[Text, "#farbe", Toleranz], …]
  neu("pixellupe", {
    titel: "Pixellupe",
    bau(el, d, gut) {
      const n = d.ziele.length;
      let i = 0;
      let p = [0, 0];
      let c, D;
      const FELD = 13;
      el.innerHTML = `<div class="w15-pl"><div class="w15-bild" tabindex="0" role="application" aria-label="Bild. Mit den Pfeiltasten bewegst du die Lupe, mit Enter wählst du ein Pixel."><img src="${d.bild}" alt="${d.alt || ""}" draggable="false"><i class="w15-punkt"></i></div><div class="w15-lupe"><canvas width="${FELD * 18}" height="${FELD * 18}"></canvas><p class="w15-werte"><i></i><span></span></p></div>${fuss(n, "")}</div>`;
      const q = s => el.querySelector(s);
      const bild = q(".w15-bild");
      const z = q("canvas").getContext("2d");
      const aufgabe = () => `Klicke auf ${d.ziele[i][0]}.`;
      const farbe = (x, y) => {
        const k = (zwischen(y, 0, c.height - 1) * c.width + zwischen(x, 0, c.width - 1)) * 4;
        return [D[k], D[k + 1], D[k + 2]];
      };
      const zeig = () => {
        const h = (FELD - 1) / 2;
        for (let a = 0; a < FELD; a++) {
          for (let b = 0; b < FELD; b++) {
            const x = p[0] + a - h;
            const y = p[1] + b - h;
            z.fillStyle = x < 0 || y < 0 || x >= c.width || y >= c.height ? "#c9c3b6" : `rgb(${farbe(x, y)})`;
            z.fillRect(a * 18, b * 18, 18, 18);
            z.strokeStyle = "rgba(17,24,27,.16)";
            z.strokeRect(a * 18 + 0.5, b * 18 + 0.5, 18, 18);
          }
        }
        z.lineWidth = 5;
        z.strokeStyle = "#fff";
        z.strokeRect(h * 18, h * 18, 18, 18);
        z.lineWidth = 2.5;
        z.strokeStyle = "#11181b";
        z.strokeRect(h * 18, h * 18, 18, 18);
        z.lineWidth = 1;
        const f = farbe(...p);
        q(".w15-werte i").style.background = `rgb(${f})`;
        q(".w15-werte span").innerHTML =
          `Spalte ${p[0] + 1}, Zeile ${p[1] + 1}<br>Rot ${f[0]}, Grün ${f[1]}, Blau ${f[2]}`;
        const t = q(".w15-punkt").style;
        t.left = ((p[0] + 0.5) / c.width) * 100 + "%";
        t.top = ((p[1] + 0.5) / c.height) * 100 + "%";
      };
      const nimm = () => {
        if (i >= n) return;
        const f = farbe(...p);
        const s = rgbVon(d.ziele[i][1]);
        if (f.some((v, j) => Math.abs(v - s[j]) > (d.ziele[i][2] || 40)))
          return melde(el, `Das ist es noch nicht. ${aufgabe()}`, "nein");
        i++;
        zaehlt(el, n, i);
        if (i < n) return melde(el, "Gefunden! " + aufgabe(), "ja");
        melde(el, d.ende || "Alle gefunden!", "ja");
        gut();
      };
      lade(d.bild).then(b => {
        c = alsLeinwand(b, d.breite || 300);
        D = lies(c).data;
        p = [Math.round(c.width * 0.5), Math.round(c.height * 0.5)];
        zeig();
        melde(el, aufgabe());
        const ort = e => {
          const k = bild.getBoundingClientRect();
          p = [
            zwischen(Math.floor(((e.clientX - k.left) / k.width) * c.width), 0, c.width - 1),
            zwischen(Math.floor(((e.clientY - k.top) / k.height) * c.height), 0, c.height - 1),
          ];
          zeig();
        };
        bild.addEventListener("pointermove", ort);
        bild.addEventListener("click", e => {
          ort(e);
          nimm();
        });
        bild.addEventListener("keydown", e => {
          const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
          if (s) {
            e.preventDefault();
            e.stopPropagation();
            const w = e.shiftKey ? 10 : 1;
            p = [zwischen(p[0] + s[0] * w, 0, c.width - 1), zwischen(p[1] + s[1] * w, 0, c.height - 1)];
            zeig();
          }
          if (e.key == "Enter") nimm();
        });
      });
    },
  });

  /* ---------- Raster nach Code ausmalen ---------- */
  // bilder: { name, farben: { 0: ["#fff", "weiß"], 1: ["#111", "schwarz"] }, zeilen: ["0110", …] }, die erste Farbe ist leer
  neu("pixelcode", {
    titel: "Male nach Code",
    bau(el, d, gut) {
      let nr = 0;
      const n = d.bilder.length;
      const los = () => {
        const { name, farben, zeilen } = d.bilder[nr];
        const F = Object.keys(farben);
        const [B, H] = [zeilen[0].length, zeilen.length];
        const G = zeilen.map(() => Array(B).fill(F[0]));
        let stift = F[1];
        let malt = null;
        el.innerHTML = `<div class="w15-pc" style="--b:${B};--h:${H}"><div class="w15-raster">${zeilen
          .map(
            (z, y) =>
              `<code data-y="${y}">${[...z].map(k => `<i data-f="${k}">${k}</i>`).join("")}</code><div class="w15-zeile" data-y="${y}">${[...z].map((_, x) => `<button type="button" data-x="${x}" data-y="${y}" aria-label="Zeile ${y + 1}, Spalte ${x + 1}"${x || y ? ' tabindex="-1"' : ""}></button>`).join("")}</div><b class="ok" aria-hidden="true"></b>`,
          )
          .join(
            "",
          )}</div><div class="w15-neben"><p class="w15-farben" role="group" aria-label="Farbe wählen">${F.map((k, i) => `<button type="button" data-k="${k}" aria-pressed="${i == 1}"><i style="background:${farben[k][0]}"></i>${k} = ${farben[k][1]}</button>`).join("")}</p>${fuss(n > 1 ? n : 0, d.frage || "Lies den Code Zeile für Zeile und male die Kästchen aus. Mit gedrückter Maustaste geht es schneller.")}</div></div>`;
        if (n > 1) zaehlt(el, n, nr);
        const q = s => el.querySelector(s);
        const raster = q(".w15-raster");
        const zeile = y => G[y].join("") == zeilen[y];
        const male = (b, f) => {
          const [x, y] = [+b.dataset.x, +b.dataset.y];
          if (G[y][x] == f) return;
          G[y][x] = f;
          b.style.background = f == F[0] ? "" : farben[f][0];
          raster.querySelectorAll(".ok")[y].classList.toggle("ja", zeile(y));
          raster.querySelectorAll("code")[y].classList.toggle("ja", zeile(y));
          if (zeilen.every((_, i) => zeile(i))) fertig();
        };
        const fertig = () => {
          raster.classList.add("fertig");
          nr++;
          if (n > 1) zaehlt(el, n, nr);
          if (nr < n) {
            melde(el, `Stimmt! Das ist ${name}.`, "ja");
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = "Nächstes Bild";
            b.onclick = los;
            q(".w15-fuss").append(b);
            return;
          }
          melde(el, d.ende || `Stimmt! Das ist ${name}.`, "ja");
          gut();
        };
        // Zeilen ohne Farbe stimmen von Anfang an
        zeilen.forEach((_, y) => {
          if (!zeile(y)) return;
          raster.querySelectorAll(".ok")[y].classList.add("ja");
          raster.querySelectorAll("code")[y].classList.add("ja");
        });
        q(".w15-farben").onclick = e => {
          const b = e.target.closest("button");
          if (!b) return;
          stift = b.dataset.k;
          q(".w15-farben")
            .querySelectorAll("button")
            .forEach(x => x.setAttribute("aria-pressed", x == b));
        };
        const zu = e => document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".w15-zeile button");
        raster.addEventListener("pointerdown", e => {
          const b = e.target.closest(".w15-zeile button");
          if (!b || raster.classList.contains("fertig")) return;
          e.preventDefault();
          b.focus({ preventScroll: true });
          malt = G[b.dataset.y][b.dataset.x] == stift ? F[0] : stift;
          male(b, malt);
          raster.setPointerCapture(e.pointerId);
        });
        raster.addEventListener("pointermove", e => {
          if (malt == null) return;
          const b = zu(e);
          if (b && raster.contains(b)) male(b, malt);
        });
        for (const k of ["pointerup", "pointercancel"]) raster.addEventListener(k, () => (malt = null));
        raster.addEventListener("keydown", e => {
          const b = e.target.closest(".w15-zeile button");
          const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
          if (!b) return;
          if (s) {
            e.preventDefault();
            e.stopPropagation();
            const [x, y] = [zwischen(+b.dataset.x + s[0], 0, B - 1), zwischen(+b.dataset.y + s[1], 0, H - 1)];
            raster.querySelector(`[data-x="${x}"][data-y="${y}"]`).focus();
          }
          if (e.key == " " || e.key == "Enter") {
            e.preventDefault();
            if (!raster.classList.contains("fertig"))
              male(b, G[b.dataset.y][b.dataset.x] == stift ? F[0] : stift);
          }
        });
        dispatchEvent(new Event("resize"));
      };
      los();
    },
  });

  /* ---------- Bauplan: Zahlen einer Vektorgrafik ändern ---------- */
  // formen: { id, name, art: "kreis" | "rechteck" | "dreieck", x, y, r | b, h, farbe }
  // ziele: [Text, [[id, Wert, von, bis] oder [id, "farbe", "rot"], …]]
  const FARBNAMEN = {
    gelb: "#ffd21f",
    rot: "#e8483b",
    orange: "#f58a2c",
    grün: "#4f9e45",
    blau: "#1a6fb8",
    hellblau: "#8ed6f8",
    braun: "#8a5a33",
    weiß: "#ffffff",
    grau: "#9aa7b0",
  };
  const zeichneForm = o => {
    const f = `fill="${FARBNAMEN[o.farbe]}" data-id="${o.id}"`;
    if (o.art == "kreis") return `<circle cx="${o.x}" cy="${o.y}" r="${Math.max(0, o.r)}" ${f}/>`;
    if (o.art == "rechteck")
      return `<rect x="${o.x}" y="${o.y}" width="${Math.max(0, o.b)}" height="${Math.max(0, o.h)}" ${f}/>`;
    return `<path d="M${o.x} ${o.y + o.h}h${o.b}l${-o.b / 2} ${-o.h}z" ${f}/>`;
  };
  const gitter = (B, H, w) =>
    `<g class="gitter">${Array.from({ length: Math.floor(B / w) + 1 }, (_, i) => `<path d="M${i * w} 0V${H}"/>${i && i * w < B ? `<text x="${i * w}" y="13">${i * w}</text>` : ""}`).join("")}${Array.from({ length: Math.floor(H / w) + 1 }, (_, i) => `<path d="M0 ${i * w}H${B}"/>${i && i * w < H ? `<text x="4" y="${i * w + 4}" class="l">${i * w}</text>` : ""}`).join("")}<text x="4" y="13" class="l">0</text></g>`;
  neu("bauplan", {
    titel: "Bauplan",
    bau(el, d, gut) {
      const F = d.formen.map(o => ({ ...o }));
      const ok = new Set();
      const W = { kreis: ["x", "y", "r"], rechteck: ["x", "y", "b", "h"], dreieck: ["x", "y", "b", "h"] };
      el.innerHTML = `<div class="w15-bp"><div class="w15-plan" role="group" aria-label="Bauplan">${F.map(
        (o, i) =>
          `<p data-i="${i}"><b>${o.name}</b><span>${o.art}</span>${W[o.art].map(w => `<label>${w} <input type="number" step="10" value="${o[w]}" data-w="${w}" aria-label="${o.name}: ${w}"></label>`).join("")}<select data-w="farbe" aria-label="${o.name}: Farbe">${Object.keys(
            FARBNAMEN,
          )
            .map(f => `<option${f == o.farbe ? " selected" : ""}>${f}</option>`)
            .join("")}</select></p>`,
      ).join(
        "",
      )}</div><svg viewBox="0 0 ${d.b} ${d.h}" role="img" aria-label="Die Zeichnung zum Bauplan"></svg>${fuss(d.ziele.length, d.ziele[0][0])}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        q("svg").innerHTML = (d.grund || "") + gitter(d.b, d.h, 50) + F.map(zeichneForm).join("");
      };
      const pruefe = () => {
        d.ziele.forEach(([, L], i) => {
          const da = L.every(([id, w, a, b]) => {
            const o = F.find(x => x.id == id);
            return b == null ? o[w] == a : o[w] >= a && o[w] <= b;
          });
          if (!da || ok.has(i)) return;
          ok.add(i);
          zaehlt(el, d.ziele.length, ok.size);
          const offen = d.ziele.find((_, j) => !ok.has(j));
          melde(el, offen ? "Geschafft! " + offen[0] : d.ende || "Alles gebaut wie bestellt!", "ja");
          if (!offen) gut();
        });
      };
      q(".w15-plan").addEventListener("input", e => {
        const o = F[e.target.closest("p").dataset.i];
        const w = e.target.dataset.w;
        const v = w == "farbe" ? e.target.value : parseFloat(e.target.value);
        if (v !== v) return;
        o[w] = v;
        zeig();
        pruefe();
      });
      q(".w15-plan").addEventListener("keydown", e => e.key.startsWith("Arrow") && e.stopPropagation());
      // Zeile und Form leuchten zusammen
      const leucht = id => {
        el.querySelectorAll("svg [data-id]").forEach(x => x.classList.toggle("an", x.dataset.id == id));
        el.querySelectorAll(".w15-plan p").forEach((p, i) => p.classList.toggle("an", F[i].id == id));
      };
      q(".w15-plan").addEventListener("pointerover", e => {
        const p = e.target.closest("p");
        if (p) leucht(F[p.dataset.i].id);
      });
      q(".w15-plan").addEventListener("focusin", e => leucht(F[e.target.closest("p").dataset.i].id));
      q("svg").addEventListener("pointerover", e => leucht(e.target.dataset?.id));
      zeig();
    },
  });

  /* ---------- Pixelgrafik und Vektorgrafik vergrößern ---------- */
  // pixel und vektor: Bilddateien, px: Breite des Pixelbildes, mitte: [x, y] in Prozent, dorthin wird vergrößert
  neu("gross", {
    titel: "Vergrößerungslabor",
    bau(el, d, gut) {
      const seite = (t, src, art) =>
        `<figure><figcaption>${t}</figcaption><div class="w15-fenster ${art}"><img src="${src}" alt=""></div><p></p></figure>`;
      el.innerHTML = `<div class="w15-gr"><div class="w15-paar">${seite("Bild A", d.pixel, "px")}${seite("Bild B", d.vektor, "")}</div><label class="w15-regler"><span>Vergrößerung</span><input type="range" min="1" max="20" value="1" step="1"><output>1-fach</output></label>${fuss(d.fragen.length, "Schieb den Regler nach rechts und beobachte die Ränder.")}<div class="w15-wahl" role="group"></div></div>`;
      const q = s => el.querySelector(s);
      const r = q("input");
      let max = 1;
      let i = -1;
      const zeig = () => {
        const v = +r.value;
        max = Math.max(max, v);
        q("output").textContent = v + "-fach";
        el.querySelectorAll(".w15-fenster img").forEach(b => {
          b.style.transform = `scale(${v})`;
          b.style.transformOrigin = `${d.mitte[0]}% ${d.mitte[1]}%`;
        });
        if (max >= 12 && i < 0) frage();
      };
      const frage = () => {
        i++;
        if (i == d.fragen.length) {
          q(".w15-wahl").innerHTML = "";
          return gut();
        }
        melde(el, d.fragen[i][0]);
        q(".w15-wahl").innerHTML = knoepfe(d.fragen[i][1]);
      };
      q(".w15-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        const [, , r1, t] = d.fragen[i];
        if (+b.dataset.w != r1) {
          b.disabled = true;
          return melde(el, `Nicht ganz. ${d.fragen[i][0]}`, "nein");
        }
        zaehlt(el, d.fragen.length, i + 1);
        frage();
        const n = q(".satz");
        n.className = "satz ja";
        n.innerHTML = `${t}${i < d.fragen.length ? " " + d.fragen[i][0] : ""}`;
      };
      r.oninput = zeig;
      zeig();
    },
  });

  /* ---------- Beratung ---------- */
  // kunden: { bild, name, t, wahl: [...], richtig, gruende: [...], grund, warum }
  neu("beratung", {
    titel: "Beratung",
    bau(el, d, gut) {
      let i = 0;
      let zufrieden = 0;
      let patzer = 0;
      el.innerHTML = `<div class="w15-be"><div class="w15-kunde"></div><div class="w15-wahl" role="group"></div>${fuss(d.kunden.length, "")}</div>`;
      const q = s => el.querySelector(s);
      let teil = 0;
      const zeig = () => {
        const k = d.kunden[i];
        patzer = 0;
        teil = 0;
        q(".w15-kunde").innerHTML =
          `<figure><img src="${k.bild}" alt=""><figcaption>${k.name}</figcaption></figure><blockquote>${k.t}</blockquote>`;
        q(".w15-wahl").className = "w15-wahl gross";
        q(".w15-wahl").innerHTML = knoepfe(k.wahl || d.wahl);
        melde(el, d.frage);
      };
      const weiter = () => {
        zufrieden += !patzer;
        i++;
        zaehlt(el, d.kunden.length, i);
        const k = d.kunden[i - 1];
        if (i == d.kunden.length) {
          q(".w15-wahl").innerHTML = "";
          melde(el, `${k.warum} <b>${zufrieden} von ${i}</b> waren sofort zufrieden.`, "ja");
          return gut();
        }
        q(".w15-wahl").className = "w15-wahl";
        q(".w15-wahl").innerHTML = '<button type="button" class="weiter">Der Nächste, bitte!</button>';
        melde(el, k.warum, "ja");
      };
      q(".w15-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.classList.contains("weiter")) return zeig();
        const k = d.kunden[i];
        const r = teil ? k.grund : k.richtig;
        if (+b.dataset.w != r) {
          patzer++;
          b.disabled = true;
          return melde(
            el,
            (teil ? k.nein2 : k.nein) || "Das hilft hier nicht weiter. Überleg noch einmal.",
            "nein",
          );
        }
        if (teil || !k.gruende) return weiter();
        teil = 1;
        q(".w15-wahl").className = "w15-wahl liste";
        q(".w15-wahl").innerHTML = knoepfe(k.gruende);
        melde(el, `Richtig: ${(k.wahl || d.wahl)[r]}. Und warum?`, "ja");
      };
      zeig();
    },
  });

  /* ---------- Bilder raten ---------- */
  // bilder: [Datei, Name, falsch, falsch, falsch]
  neu("bilderraten", {
    titel: "Pixel-Raten",
    bau(el, d, gut) {
      const STUFEN = [6, 12, 24, 48, 96, 240];
      let i = 0;
      let s = 0;
      let summe = 0;
      let bild;
      el.innerHTML = `<div class="w15-ra"><div class="w15-schirm"><canvas width="480" height="320"></canvas><p></p></div><div class="w15-neben"><div class="w15-wahl liste" role="group"></div><p class="knoepfe"><button type="button" class="hell mehr">Mehr Pixel</button></p>${fuss(d.bilder.length, "Erkennst du es schon? Je weniger Pixel du brauchst, desto mehr Punkte gibt es.")}</div></div>`;
      const q = x => el.querySelector(x);
      const c = q("canvas");
      const g = c.getContext("2d");
      const zeig = () => {
        const b = STUFEN[s];
        const h = Math.round((b * 2) / 3);
        // in Halbschritten verkleinern, damit jedes Pixel der Mittelwert seiner Fläche ist
        let q1 = alsLeinwand(bild, 960);
        while (q1.width / 2 > b) {
          const n = leinwand(Math.ceil(q1.width / 2), Math.ceil(q1.height / 2));
          n.getContext("2d").drawImage(q1, 0, 0, n.width, n.height);
          q1 = n;
        }
        const k = leinwand(b, h);
        k.getContext("2d").drawImage(q1, 0, 0, b, h);
        g.imageSmoothingEnabled = false;
        g.drawImage(k, 0, 0, c.width, c.height);
        q(".w15-schirm p").innerHTML = `${b} × ${h} = <b>${gross(b * h)} Pixel</b>`;
        q(".mehr").disabled = s == STUFEN.length - 1;
      };
      const neues = async () => {
        s = 0;
        const [src, ...namen] = d.bilder[i];
        q(".w15-wahl").innerHTML = STUNDE.misch(namen)
          .map(t => `<button type="button" data-t="${t}">${t}</button>`)
          .join("");
        q(".mehr").hidden = false;
        bild = await lade(src);
        zeig();
      };
      q(".mehr").onclick = () => {
        s++;
        zeig();
      };
      q(".w15-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.classList.contains("weiter")) {
          melde(el, "Und das hier?");
          return neues();
        }
        if (b.dataset.t != d.bilder[i][1]) {
          b.disabled = true;
          if (s < STUFEN.length - 1) s++;
          zeig();
          return melde(el, "Leider nein. Hier sind mehr Pixel.", "nein");
        }
        const p = STUFEN.length - s;
        summe += p;
        const n = STUFEN[s];
        s = STUFEN.length - 1;
        zeig();
        i++;
        zaehlt(el, d.bilder.length, i);
        q(".mehr").hidden = true;
        const t = `Richtig, mit nur ${gross(n * Math.round((n * 2) / 3))} Pixeln! ${p} ${p == 1 ? "Punkt" : "Punkte"}.`;
        if (i < d.bilder.length) {
          q(".w15-wahl").innerHTML = '<button type="button" class="weiter">Nächstes Bild</button>';
          return melde(el, t, "ja");
        }
        q(".w15-wahl").innerHTML = "";
        melde(
          el,
          `${t} Zusammen hast du <b>${summe} von ${d.bilder.length * STUFEN.length}</b> Punkten. ${d.ende || ""}`,
          "ja",
        );
        gut();
      };
      neues();
    },
  });

  /* ---------- Pixel pro Zoll ---------- */
  neu("zoll", {
    titel: "Druckvorschau",
    bau(el, d, gut) {
      const PPI = [10, 20, 30, 50, 72, 100, 150, 200, 300];
      let i = 0;
      let k = 2;
      el.innerHTML = `<div class="w15-zo"><figure><figcaption>Lupe auf 1 Zoll (2,54 cm)</figcaption><canvas width="300" height="300"></canvas></figure><figure><figcaption>So groß auf einem Blatt DIN A3</figcaption><div class="w15-a3"><img src="${d.bild}" alt=""></div></figure><label class="w15-regler"><span>Pixel pro Zoll</span><input type="range" min="0" max="${PPI.length - 1}" value="${k}"><output></output></label><p class="w15-rechnung"></p>${fuss(d.ziele.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const g = q("canvas").getContext("2d");
      let quelle;
      const zeig = () => {
        k = +q("input").value;
        const p = PPI[k];
        const zoll = d.px / p;
        const zahl = x => (Math.round(x * 10) / 10).toLocaleString("de-DE");
        q("output").textContent = p + " ppi";
        q(".w15-rechnung").innerHTML =
          `${gross(d.px)} Pixel : ${p} ppi = <b>${zahl(zoll)} Zoll</b> breit, das sind <b>${zahl(zoll * 2.54)} cm</b>.`;
        const b = q(".w15-a3 img").style;
        b.width = Math.min(100, ((zoll * 2.54) / 42) * 100) + "%";
        q(".w15-a3").classList.toggle("voll", zoll * 2.54 > 42);
        if (!quelle) return;
        g.imageSmoothingEnabled = false;
        const [mx, my] = [quelle.width * d.mitte[0], quelle.height * d.mitte[1]];
        const w = (p / d.px) * quelle.width;
        g.fillStyle = "#fff";
        g.fillRect(0, 0, 300, 300);
        g.drawImage(quelle, mx - w / 2, my - w / 2, w, w, 0, 0, 300, 300);
      };
      const frage = () => melde(el, d.ziele[i][0]);
      q("input").oninput = zeig;
      const pruef = document.createElement("button");
      pruef.type = "button";
      pruef.textContent = "So ist es richtig";
      q(".w15-fuss").append(pruef);
      pruef.onclick = () => {
        const [, a, b, t] = d.ziele[i];
        const p = PPI[k];
        if (p < a || p > b) return melde(el, `Noch nicht. ${d.ziele[i][0]}`, "nein");
        i++;
        zaehlt(el, d.ziele.length, i);
        if (i == d.ziele.length) {
          pruef.hidden = true;
          melde(el, t, "ja");
          return gut();
        }
        melde(el, `${t} ${d.ziele[i][0]}`, "ja");
      };
      frage();
      lade(d.bild).then(b => {
        quelle = alsLeinwand(b, d.px);
        zeig();
      });
      zeig();
    },
  });

  /* ---------- Farben mischen: Licht (lampen) und Druckfarbe (patronen) ---------- */
  // ziele: [Name, "#farbe", [Werte]]
  const mischen = (el, d, gut, licht) => {
    const T = licht
      ? [
          ["R", "Rot", "#ff0000"],
          ["G", "Grün", "#00ff00"],
          ["B", "Blau", "#0000ff"],
        ]
      : [
          ["C", "Cyan", "#00aeef"],
          ["M", "Magenta", "#ec008c"],
          ["Y", "Gelb", "#fff200"],
          ["K", "Schwarz", "#111111"],
        ];
    const max = licht ? 255 : 100;
    const V = T.map(() => 0);
    const ok = new Set();
    el.innerHTML = `<div class="w15-mi ${licht ? "licht" : "druck"}"><div class="w15-kreise">${T.slice(0, 3)
      .map((_, i) => `<i data-i="${i}"></i>`)
      .join("")}<span></span></div><div class="w15-schieber">${T.map(
      ([k, n, f], i) =>
        `<label style="--f:${f}"><b>${k}</b><span>${n}</span><input type="range" min="0" max="${max}" step="5" value="0" data-i="${i}"><output>0</output></label>`,
    ).join(
      "",
    )}<p class="w15-ergebnis"><i></i><span></span></p></div><ul class="w15-farbziele">${d.ziele.map(z => `<li><i style="background:${z[1]}"></i>${z[0]}</li>`).join("")}</ul>${fuss(0, d.frage)}</div>`;
    const q = s => el.querySelector(s);
    const farbe = W =>
      licht ? W : [0, 1, 2].map(i => Math.round(255 * (1 - W[i] / 100) * (1 - W[3] / 100)));
    const allein = i => {
      const W = T.map(() => 0);
      W[i] = V[i];
      if (!licht) W[3] = V[3];
      return farbe(W);
    };
    const zeig = () => {
      el.querySelectorAll(".w15-kreise i").forEach((c, i) => (c.style.background = `rgb(${allein(i)})`));
      const f = farbe(V);
      q(".w15-ergebnis i").style.background = `rgb(${f})`;
      q(".w15-kreise span").style.background = `rgb(${f})`;
      q(".w15-ergebnis span").textContent = licht
        ? `R ${V[0]}  G ${V[1]}  B ${V[2]}`
        : `C ${V[0]} %  M ${V[1]} %  Y ${V[2]} %  K ${V[3]} %`;
    };
    q(".w15-schieber").addEventListener("input", e => {
      const i = +e.target.dataset.i;
      V[i] = +e.target.value;
      e.target.nextElementSibling.textContent = V[i];
      zeig();
      d.ziele.forEach(([name, , W, t], j) => {
        const tol = licht ? 26 : 12;
        if (ok.has(j) || !W.every((w, k) => Math.abs(w - V[k]) <= tol)) return;
        ok.add(j);
        el.querySelectorAll(".w15-farbziele li")[j].classList.add("ja");
        melde(el, `<b>${name}:</b> ${t}${ok.size == d.ziele.length ? " " + (d.ende || "") : ""}`, "ja");
        if (ok.size == d.ziele.length) gut();
      });
    });
    q(".w15-schieber").addEventListener("keydown", e => e.key.startsWith("Arrow") && e.stopPropagation());
    zeig();
  };
  neu("lampen", { titel: "Drei Lampen", bau: (el, d, gut) => mischen(el, d, gut, true) });
  neu("patronen", { titel: "Vier Patronen", bau: (el, d, gut) => mischen(el, d, gut, false) });

  /* ---------- Farbtiefe ---------- */
  // Farben eines Bildes auf k Stück verringern (jede Farbe wird zum nächsten von k Mittelpunkten)
  function palette(D, k) {
    const P = [];
    const schritt = Math.max(4, Math.floor(D.length / 4 / 4000) * 4);
    for (let i = 0; i < D.length; i += schritt) P.push([D[i], D[i + 1], D[i + 2]]);
    // Startwerte: immer der Punkt, der am weitesten von allen bisherigen entfernt ist
    const M = [P[Math.floor(P.length / 2)].slice()];
    const weit = P.map(() => 1e9);
    while (M.length < k) {
      const m = M.at(-1);
      let best = 0;
      P.forEach((p, i) => {
        weit[i] = Math.min(weit[i], (p[0] - m[0]) ** 2 + (p[1] - m[1]) ** 2 + (p[2] - m[2]) ** 2);
        if (weit[i] > weit[best]) best = i;
      });
      M.push(P[best].slice());
    }
    for (let r = 0; r < 8; r++) {
      const S = M.map(() => [0, 0, 0, 0]);
      for (const p of P) {
        const s = S[naechste(M, p[0], p[1], p[2])];
        s[0] += p[0];
        s[1] += p[1];
        s[2] += p[2];
        s[3]++;
      }
      S.forEach((s, i) => s[3] && (M[i] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]));
    }
    return M.map(m => m.map(Math.round));
  }
  function naechste(M, r, g, b) {
    let best = 0;
    let w = 1e9;
    for (let i = 0; i < M.length; i++) {
      const d = (M[i][0] - r) ** 2 + (M[i][1] - g) ** 2 + (M[i][2] - b) ** 2;
      if (d < w) {
        w = d;
        best = i;
      }
    }
    return best;
  }
  // Fassung eines Bildes mit bit Farbtiefe, dazu die Palette (bei bis zu 16 Farben)
  function mitBit(c, bit) {
    if (bit >= 24) return { c, M: null };
    const n = leinwand(c.width, c.height);
    const B = lies(c);
    const D = B.data;
    let M = null;
    if (bit == 1) {
      M = [
        [0, 0, 0],
        [255, 255, 255],
      ];
      let s = 0;
      for (let i = 0; i < D.length; i += 4) s += D[i] * 0.3 + D[i + 1] * 0.59 + D[i + 2] * 0.11;
      s /= D.length / 4;
      for (let i = 0; i < D.length; i += 4)
        D[i] = D[i + 1] = D[i + 2] = D[i] * 0.3 + D[i + 1] * 0.59 + D[i + 2] * 0.11 > s * 0.92 ? 255 : 0;
    } else {
      M = palette(D, 2 ** bit);
      const merk = new Map();
      for (let i = 0; i < D.length; i += 4) {
        const k = ((D[i] >> 2) << 12) | ((D[i + 1] >> 2) << 6) | (D[i + 2] >> 2);
        let j = merk.get(k);
        if (j == null) merk.set(k, (j = naechste(M, D[i], D[i + 1], D[i + 2])));
        [D[i], D[i + 1], D[i + 2]] = M[j];
      }
    }
    n.getContext("2d").putImageData(B, 0, 0);
    return { c: n, M: bit <= 4 ? M : null };
  }
  const byte = n =>
    n < 1000
      ? `${n} Byte`
      : n < 1e6
        ? `${(Math.round(n / 100) / 10).toLocaleString("de-DE")} kB`
        : `${(Math.round(n / 1e5) / 10).toLocaleString("de-DE")} MB`;
  neu("farbtiefe", {
    titel: "Farbtiefe",
    bau(el, d, gut) {
      const BIT = [1, 2, 3, 4, 8, 24];
      const n = d.ziele.length;
      let i = 0;
      let k = 5;
      let c;
      const merk = {};
      el.innerHTML = `<div class="w15-ft"><div class="w15-schirm"><canvas></canvas></div><div class="w15-neben"><div class="w15-bit" role="group" aria-label="Farbtiefe">${BIT.map((b, j) => `<button type="button" data-j="${j}" aria-pressed="${j == k}">${b} Bit</button>`).join("")}</div><p class="w15-anzahl"></p><div class="w15-palette"></div><p class="w15-byte"></p></div>${fuss(n, "")}</div>`;
      const q = s => el.querySelector(s);
      const zeig = () => {
        const b = BIT[k];
        el.querySelectorAll(".w15-bit button").forEach((x, j) => x.setAttribute("aria-pressed", j == k));
        q(".w15-anzahl").innerHTML = `<b>${b == 24 ? "16,7 Millionen" : 2 ** b}</b> Farben möglich`;
        if (!c) return;
        const f = (merk[b] = merk[b] || mitBit(c, b));
        const z = q("canvas");
        z.width = c.width;
        z.height = c.height;
        z.getContext("2d").drawImage(f.c, 0, 0);
        q(".w15-palette").innerHTML = f.M
          ? f.M.map(m => `<i style="background:rgb(${m})"></i>`).join("")
          : "";
        q(".w15-byte").innerHTML = `Ohne Kompression: <b>${byte((c.width * c.height * b) / 8)}</b>`;
      };
      const frage = () => d.ziele[i][0];
      q(".w15-bit").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        k = +b.dataset.j;
        zeig();
        if (i >= n || BIT[k] != d.ziele[i][1]) return;
        const t = d.ziele[i][2];
        i++;
        zaehlt(el, n, i);
        melde(el, `${t} ${i < n ? frage() : d.ende || ""}`, "ja");
        if (i == n) gut();
      };
      melde(el, frage());
      zeig();
      lade(d.bild).then(b => {
        c = alsLeinwand(b, 480);
        zeig();
      });
    },
  });

  /* ---------- Durchsichtig oder nicht? ---------- */
  neu("durchsichtig", {
    titel: "Drei Dateien, ein Plakat",
    bau(el, d, gut) {
      const A = ["JPG", "GIF", "PNG"];
      let k = 0;
      const gesehen = new Set([0]);
      let i = -1;
      const F = [];
      let p = [d.x, d.y];
      el.innerHTML = `<div class="w15-du"><div class="w15-bild"><img src="${d.grund}" alt=""><canvas aria-label="${d.alt}" role="img"></canvas></div><div class="w15-neben"><div class="w15-bit" role="group" aria-label="Dateiformat">${A.map((a, j) => `<button type="button" data-j="${j}" aria-pressed="${!j}">${a}</button>`).join("")}</div>${fuss(d.fragen.length, "Klicke alle drei Formate an. Du kannst die Figur auch verschieben.")}<div class="w15-wahl liste" role="group"></div></div></div>`;
      const q = s => el.querySelector(s);
      const c = q("canvas");
      const zeig = () => {
        el.querySelectorAll(".w15-bit button").forEach((x, j) => x.setAttribute("aria-pressed", j == k));
        c.style.left = p[0] + "%";
        c.style.top = p[1] + "%";
        c.style.width = d.breite + "%";
        if (!F[k]) return;
        c.width = F[k].width;
        c.height = F[k].height;
        c.getContext("2d").drawImage(F[k], 0, 0);
      };
      lade(d.figur).then(async b => {
        const png = alsLeinwand(b, 420, null);
        F[2] = png;
        const jpg = alsLeinwand(b, 420);
        F[0] = await lade(jpg.toDataURL("image/jpeg", 0.6)).then(x => alsLeinwand(x, 420));
        // GIF kennt nur ganz durchsichtig oder ganz deckend, deshalb wird der Rand zackig und hell
        const klein = alsLeinwand(b, 210, null);
        const D = lies(klein);
        for (let j = 0; j < D.data.length; j += 4) {
          const a = D.data[j + 3] / 255;
          for (let m = 0; m < 3; m++) D.data[j + m] = D.data[j + m] * a + 255 * (1 - a);
          D.data[j + 3] = a > 0.12 ? 255 : 0;
        }
        klein.getContext("2d").putImageData(D, 0, 0);
        const gif = leinwand(png.width, png.height);
        const g = gif.getContext("2d");
        g.imageSmoothingEnabled = false;
        g.drawImage(klein, 0, 0, gif.width, gif.height);
        F[1] = gif;
        zeig();
      });
      const frage = () => {
        i++;
        if (i == d.fragen.length) {
          q(".w15-wahl").innerHTML = "";
          return false;
        }
        q(".w15-wahl").innerHTML = knoepfe(d.fragen[i][1]);
        return true;
      };
      q(".w15-bit").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        k = +b.dataset.j;
        gesehen.add(k);
        zeig();
        if (gesehen.size == 3 && i < 0) {
          frage();
          melde(el, d.fragen[0][0]);
        }
      };
      q(".w15-wahl").onclick = e => {
        const b = e.target.closest("button");
        if (!b) return;
        const [f, , r, t] = d.fragen[i];
        if (+b.dataset.w != r) {
          b.disabled = true;
          return melde(el, `Leider nein. ${f}`, "nein");
        }
        zaehlt(el, d.fragen.length, i + 1);
        const mehr = frage();
        melde(el, t + (mehr ? " " + d.fragen[i][0] : ""), "ja");
        if (!mehr) gut();
      };
      let start = null;
      c.addEventListener("pointerdown", e => {
        const r = c.parentElement.getBoundingClientRect();
        start = { x: e.clientX, y: e.clientY, p: [...p], r };
        c.setPointerCapture(e.pointerId);
      });
      c.addEventListener("pointermove", e => {
        if (!start) return;
        p = [
          zwischen(start.p[0] + ((e.clientX - start.x) / start.r.width) * 100, 0, 100 - d.breite),
          zwischen(start.p[1] + ((e.clientY - start.y) / start.r.height) * 100, 0, 60),
        ];
        zeig();
      });
      for (const n of ["pointerup", "pointercancel"]) c.addEventListener(n, () => (start = null));
      zeig();
    },
  });

  /* ---------- Dateiformate vergleichen ---------- */
  // Größe einer GIF-Datei: Farben auf 256 verringern und nach dem LZW-Verfahren zählen
  function gifGroesse(c) {
    const D = lies(c).data;
    const M = palette(D, 64);
    const merk = new Map();
    const tab = new Map();
    let codes = 258;
    let bit = 9;
    let bits = 9;
    let vor = -1;
    for (let i = 0; i < D.length; i += 4) {
      const k = ((D[i] >> 3) << 10) | ((D[i + 1] >> 3) << 5) | (D[i + 2] >> 3);
      let f = merk.get(k);
      if (f == null) merk.set(k, (f = naechste(M, D[i], D[i + 1], D[i + 2])));
      if (vor < 0) {
        vor = f;
        continue;
      }
      const s = vor * 256 + f;
      const t = tab.get(s);
      if (t != null) {
        vor = t;
        continue;
      }
      bits += bit;
      if (codes < 4096) {
        tab.set(s, codes++);
        if (codes > 2 ** bit && bit < 12) bit++;
      } else {
        tab.clear();
        codes = 258;
        bits += bit;
        bit = 9;
      }
      vor = f;
    }
    return Math.round((bits + bit * 2) / 8 + 800);
  }
  const datei = (c, typ, q) => new Promise(ja => c.toBlob(ja, typ, q));
  neu("formate", {
    titel: "Dateien vergleichen",
    bau(el, d, gut) {
      const A = ["BMP", "PNG", "GIF", "JPG, Qualität 80 %", "JPG, Qualität 5 %"];
      let b = 0;
      let f = 1;
      let i = 0;
      const merk = [];
      el.innerHTML = `<div class="w15-fo"><div class="w15-bit" role="group" aria-label="Bild">${d.bilder.map((x, j) => `<button type="button" data-j="${j}" aria-pressed="${!j}">${x[0]}</button>`).join("")}</div><div class="w15-schirm"><canvas width="360" height="240"></canvas><p>Ausschnitt, vergrößert</p></div><div class="w15-balken" role="group" aria-label="Dateiformat">${A.map((a, j) => `<button type="button" data-f="${j}" aria-pressed="${j == f}"><span>${a}</span><i><b></b></i><output></output></button>`).join("")}</div>${fuss(d.fragen.length, "")}</div>`;
      const q = s => el.querySelector(s);
      const zeig = async () => {
        el.querySelectorAll(".w15-fo > .w15-bit button").forEach((x, j) =>
          x.setAttribute("aria-pressed", j == b),
        );
        el.querySelectorAll(".w15-balken button").forEach((x, j) => x.setAttribute("aria-pressed", j == f));
        const m = await (merk[b] = merk[b] || rechne(d.bilder[b][1]));
        if (m.nr != b) return;
        const max = Math.max(...m.g);
        el.querySelectorAll(".w15-balken button").forEach((x, j) => {
          x.querySelector("b").style.width = Math.max(1.5, (m.g[j] / max) * 100) + "%";
          x.querySelector("output").textContent = byte(m.g[j]);
        });
        const c = q("canvas");
        const g = c.getContext("2d");
        const B = m.b[f];
        const [mx, my, zoom] = d.bilder[b][2];
        const w = 360 / zoom;
        const h = 240 / zoom;
        g.imageSmoothingEnabled = false;
        g.drawImage(B, B.width * mx - w / 2, B.height * my - h / 2, w, h, 0, 0, 360, 240);
      };
      const rechne = async src => {
        const nr = b;
        const c = alsLeinwand(await lade(src), 900);
        const j80 = await datei(c, "image/jpeg", 0.8);
        const j5 = await datei(c, "image/jpeg", 0.05);
        const png = await datei(c, "image/png");
        const ausBlob = async x => {
          const u = URL.createObjectURL(x);
          const y = alsLeinwand(await lade(u), 900);
          URL.revokeObjectURL(u);
          return y;
        };
        return {
          nr,
          g: [c.width * c.height * 3 + 54, png.size, gifGroesse(c), j80.size, j5.size],
          b: [c, c, mitBit(c, 6).c, await ausBlob(j80), await ausBlob(j5)],
        };
      };
      q(".w15-bit").onclick = e => {
        const x = e.target.closest("button");
        if (!x) return;
        b = +x.dataset.j;
        zeig();
      };
      q(".w15-balken").onclick = async e => {
        const x = e.target.closest("button");
        if (!x) return;
        f = +x.dataset.f;
        zeig();
        if (i >= d.fragen.length) return;
        const F = d.fragen[i];
        if (F.bild != b) return melde(el, `Schau dir dafür oben „${d.bilder[F.bild][0]}“ an. ${F.t}`, "");
        if (F.richtig != f) return melde(el, `Vergleiche genau. ${F.t}`, "nein");
        i++;
        zaehlt(el, d.fragen.length, i);
        melde(el, F.gut + (i < d.fragen.length ? " " + d.fragen[i].t : ""), "ja");
        if (i == d.fragen.length) gut();
      };
      melde(el, d.fragen[0].t);
      zeig();
    },
  });

  /* ---------- Brief in Spiegelschrift ---------- */
  neu("spiegelbrief", {
    titel: "Ein rätselhafter Brief",
    bau(el, d, gut) {
      let w = d.dreh;
      let sx = -1;
      let sy = 1;
      let fertig = false;
      el.innerHTML = `<div class="w15-sb"><div class="w15-tisch"><div class="w15-brief">${d.text}</div></div><p class="knoepfe"><button type="button" class="hell" data-t="l">90° nach links</button><button type="button" class="hell" data-t="r">90° nach rechts</button><button type="button" class="hell" data-t="h">horizontal spiegeln</button><button type="button" class="hell" data-t="v">vertikal spiegeln</button></p>${fuss(0, d.frage)}</div>`;
      const b = el.querySelector(".w15-brief");
      // M sammelt alle Schritte als Matrix [a, b, c, d]
      let M = [sx, 0, 0, sy];
      const mal = (P, Q) => [
        P[0] * Q[0] + P[1] * Q[2],
        P[0] * Q[1] + P[1] * Q[3],
        P[2] * Q[0] + P[3] * Q[2],
        P[2] * Q[1] + P[3] * Q[3],
      ];
      const T = { l: [0, 1, -1, 0], r: [0, -1, 1, 0], h: [-1, 0, 0, 1], v: [1, 0, 0, -1] };
      for (; w > 0; w -= 90) M = mal(T.r, M);
      const zeig = () => (b.style.transform = `matrix(${M[0]},${M[2]},${M[1]},${M[3]},0,0)`);
      el.querySelector(".knoepfe").onclick = e => {
        const k = e.target.closest("button")?.dataset.t;
        if (!k || fertig) return;
        M = mal(T[k], M).map(x => Math.round(x) + 0);
        zeig();
        if (M[0] == 1 && M[3] == 1) {
          fertig = true;
          melde(el, d.ende, "ja");
          return gut();
        }
        const verkehrt = M[0] * M[3] - M[1] * M[2] < 0;
        melde(
          el,
          verkehrt
            ? "Die Buchstaben sind noch spiegelverkehrt."
            : "Nicht mehr spiegelverkehrt. Jetzt muss der Brief nur noch richtig herum liegen.",
          "",
        );
      };
      zeig();
    },
  });

  /* ---------- Dunkelkammer ---------- */
  // ort: [x, y, r] in Prozent oder mehrere davon
  neu("dunkelkammer", {
    titel: "Dunkelkammer",
    bau(el, d, gut) {
      el.innerHTML = `<div class="w15-dk"><div class="w15-bild"><img src="${d.bild}" alt="${d.alt || ""}"><div class="w15-ringe"></div></div><div class="w15-schieber"><label><span>Helligkeit</span><input type="range" min="0" max="100" value="0" data-w="h"><output>0</output></label><label><span>Kontrast</span><input type="range" min="0" max="100" value="0" data-w="k"><output>0</output></label></div>${fuss(0, d.frage)}</div>`;
      const q = s => el.querySelector(s);
      const V = { h: 0, k: 0 };
      const zeig = () =>
        (q("img").style.filter = `brightness(${1 + (V.h / 100) * 7}) contrast(${1 + (V.k / 100) * 1.6})`);
      q(".w15-schieber").addEventListener("input", e => {
        V[e.target.dataset.w] = +e.target.value;
        e.target.nextElementSibling.textContent = e.target.value;
        zeig();
      });
      q(".w15-schieber").addEventListener("keydown", e => e.key.startsWith("Arrow") && e.stopPropagation());
      q(".w15-bild").onclick = e => {
        if (V.h < 25) return melde(el, "So dunkel erkennt man nichts. Mach das Bild zuerst heller.", "nein");
        const k = q(".w15-bild").getBoundingClientRect();
        const x = ((e.clientX - k.left) / k.width) * 100;
        const y = ((e.clientY - k.top) / k.height) * 100;
        const o = d.orte.find(o => Math.hypot(x - o[0], ((y - o[1]) * k.height) / k.width) <= o[2]);
        if (!o) return melde(el, d.leer || "Da ist nichts Auffälliges.", "");
        q(".w15-ringe").innerHTML = `<span style="left:${o[0]}%;top:${o[1]}%;width:${2 * o[2]}%"></span>`;
        melde(el, d.ende, "ja");
        gut();
      };
      zeig();
    },
  });

  /* ---------- Diagramm mit verschobener Achse ---------- */
  // werte: [[Name, Zahl], …], ziele: [Text, von, bis, Antwort] für den Anfang der Achse
  neu("achse", {
    titel: "Diagramm-Labor",
    bau(el, d, gut) {
      const max = d.max;
      let a = 0;
      let i = 0;
      el.innerHTML = `<div class="w15-ac"><svg viewBox="0 0 460 300" role="img" aria-label="Säulendiagramm"></svg><div class="w15-neben"><p class="w15-schlag"></p><label class="w15-regler"><span>Die Achse beginnt bei</span><input type="range" min="0" max="${d.bis}" step="${d.schritt}" value="0"><output>0</output></label><p class="w15-rechnung"></p>${fuss(d.ziele.length, d.ziele[0][0])}</div></div>`;
      const q = s => el.querySelector(s);
      const pruef = document.createElement("button");
      pruef.type = "button";
      pruef.textContent = "Fertig";
      q(".w15-fuss").append(pruef);
      const zeig = () => {
        a = +q("input").value;
        q("output").textContent = a;
        const y = v => 262 - (Math.max(0, v - a) / (max - a)) * 226;
        // Schrittweite so wählen, dass höchstens sechs runde Zahlen an der Achse stehen
        const teil = [5, 10, 20, 50, 100, 200, 500].find(s => (max - a) / s <= 5.3) || 1000;
        const marken = [];
        for (let v = Math.ceil(a / teil) * teil; v <= max; v += teil) marken.push(v);
        q("svg").innerHTML =
          `${marken.map(v => `<path class="netz" d="M62 ${y(v)}H446"/><text x="54" y="${y(v) + 5}" text-anchor="end">${v}</text>`).join("")}${d.werte.map(([n, v], j) => `<rect x="${96 + j * 118}" y="${y(v)}" width="78" height="${262 - y(v)}" class="s${j}"/><text x="${135 + j * 118}" y="${y(v) - 8}" text-anchor="middle" class="w">${v}</text><text x="${135 + j * 118}" y="286" text-anchor="middle">${n}</text>`).join("")}<path class="achse" d="M62 20V262H450"/>`;
        const [e, l] = [d.werte[0][1], d.werte.at(-1)[1]];
        const f = (l - a) / (e - a);
        q(".w15-schlag").innerHTML =
          f < 1.15
            ? "Die letzte Säule sieht <b>fast gleich hoch</b> aus wie die erste."
            : `Die letzte Säule sieht <b>${(Math.round(f * 10) / 10).toLocaleString("de-DE")}-mal</b> so hoch aus wie die erste.`;
        q(".w15-rechnung").innerHTML =
          `In Wahrheit sind es ${l - e} ${d.einheit} mehr, also <b>${Math.round(((l - e) / e) * 100)} %</b>.`;
      };
      q("input").oninput = zeig;
      pruef.onclick = () => {
        const [t, von, bis, gutT] = d.ziele[i];
        if (a < von || a > bis) return melde(el, `Noch nicht. ${t}`, "nein");
        i++;
        zaehlt(el, d.ziele.length, i);
        if (i == d.ziele.length) {
          pruef.hidden = true;
          melde(el, gutT, "ja");
          return gut();
        }
        melde(el, `${gutT} ${d.ziele[i][0]}`, "ja");
      };
      zeig();
    },
  });

  /* ---------- Spur sichern ---------- */
  /* beweis: HTML oder bild: Datei. fragen nacheinander:
     { t, wahl: ["…"], richtig: 0, gut }            Knöpfe
     { t, zahl: "30", einheit: "cm", gut }          Eingabe
     { t, wer: ["heinz"], merkmal: "kamera", gut }  Karten der Verdächtigen, bei mehreren alle anklicken
     schluss: HTML, das nach der letzten Frage zu sehen ist */
  neu("spur", {
    titel: "Spur sichern",
    bau(el, d, gut) {
      let i = 0;
      const n = d.fragen.length;
      el.innerHTML = `<div class="w15-sp${d.beweis || d.bild ? "" : " ohne"}${d.gross ? " breit" : ""}">${d.beweis || d.bild ? `<div class="w15-beweis">${d.beweis || `<img src="${d.bild}" alt="${d.alt || ""}">`}</div>` : ""}<div class="w15-frage">${fuss(n > 1 ? n : 0, "")}<div class="w15-antwort"></div>${d.akte ? '<p class="knoepfe"><button type="button" class="hell w15-akte">Akte öffnen</button></p>' : ""}</div></div>`;
      const q = s => el.querySelector(s);
      q(".w15-akte")?.addEventListener("click", () => PIXAKOTHEK.akte());
      const weiter = t => {
        i++;
        if (n > 1) zaehlt(el, n, i);
        if (i == n) {
          // Die Karten bleiben stehen, wenn kein Zettel kommt
          q(".w15-antwort").onclick = null;
          if (d.schluss || d.spur) q(".w15-antwort").innerHTML = d.schluss || "";
          melde(el, [t, d.ende].filter(Boolean).join(" "), "ja");
          return gut();
        }
        zeig(t);
      };
      const zeig = t => {
        const f = d.fragen[i];
        const a = q(".w15-antwort");
        melde(el, (t ? `<span class="gut">${t}</span> ` : "") + f.t, "");
        if (f.wahl) {
          a.innerHTML = `<div class="w15-wahl liste" role="group">${knoepfe(f.wahl)}</div>`;
          a.onclick = e => {
            const b = e.target.closest("button");
            if (!b) return;
            if (+b.dataset.w == f.richtig) return weiter(f.gut || "Richtig!");
            b.disabled = true;
            melde(el, `${f.nein || "Das passt nicht."} ${f.t}`, "nein");
          };
        } else if (f.zahl) {
          a.onclick = null;
          a.innerHTML = `<form><input type="text" inputmode="decimal" autocomplete="off" aria-label="Antwort"><span>${f.einheit || ""}</span><button>Prüfen</button></form>`;
          a.firstElementChild.onsubmit = e => {
            e.preventDefault();
            const w = a
              .querySelector("input")
              .value.replace(/[^\d,.-]/g, "")
              .replace(",", ".");
            if (w && parseFloat(w) == parseFloat(f.zahl)) return weiter(f.gut || "Richtig!");
            melde(el, `${f.nein || "Das stimmt noch nicht."} ${f.t}`, "nein");
            a.querySelector("input").select();
          };
        } else {
          const raus = PIXAKOTHEK.raus();
          const da = new Set();
          a.innerHTML = `<div class="w15-karten">${Object.keys(PIXAKOTHEK.LEUTE)
            .map(
              id =>
                `<button type="button" data-id="${id}"${raus.includes(id) && !f.wer.includes(id) ? ' class="weg"' : ""}>${PIXAKOTHEK.karte(id, f.merkmal)}</button>`,
            )
            .join("")}</div>`;
          a.onclick = e => {
            const b = e.target.closest("[data-id]");
            if (!b) return;
            const id = b.dataset.id;
            if (!f.wer.includes(id)) {
              b.classList.add("nein");
              return melde(el, `${f.nein || "Bei dieser Karte passt es nicht."} ${f.t}`, "nein");
            }
            b.classList.add("ja");
            da.add(id);
            if (da.size < f.wer.length) return melde(el, "Stimmt! Es gibt noch jemanden.", "ja");
            weiter(f.gut || "Richtig!");
          };
        }
        dispatchEvent(new Event("resize"));
      };
      zeig();
    },
  });
}
